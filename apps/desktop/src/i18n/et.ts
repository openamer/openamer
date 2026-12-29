import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/et'

// et — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const et = defineLocale({
  common: {
    apply: 'Rakenda',
    back: 'Tagasi',
    save: 'Salvesta',
    saving: 'Salvestan…',
    cancel: 'Tühista',
    change: 'Muuda',
    choose: 'Vali',
    clear: 'Tühjenda',
    close: 'Sulge',
    collapse: 'Ahenda',
    confirm: 'Kinnita',
    connect: 'Ühenda',
    connecting: 'Ühendan',
    continue: 'Jätka',
    copied: 'Kopeeritud',
    copy: 'Kopeeri',
    copyFailed: 'Kopeerimine ebaõnnestus',
    delete: 'Kustuta',
    docs: 'Dokumentatsioon',
    done: 'Valmis',
    error: 'Viga',
    expand: 'Laienda',
    failed: 'Ebaõnnestus',
    formatJson: 'Vorminda JSON',
    free: 'Tasuta',
    loading: 'Laadin…',
    notSet: 'Määramata',
    refresh: 'Värskenda',
    remove: 'Eemalda',
    replace: 'Asenda',
    retry: 'Proovi uuesti',
    run: 'Käivita',
    send: 'Saada',
    set: 'Määra',
    skip: 'Jäta vahele',
    update: 'Värskenda',
    tryHint: term => `Proovi „${term}“`,
    on: 'Sisse lülitatud',
    off: 'Välja lülitatud'
  },
  fileMenu: {
    revealFinder: 'Näita Finderis',
    revealExplorer: 'Näita File Exploreris',
    revealFileManager: 'Ava sisaldav kaust',
    revealInSidebar: 'Näita failipuus',
    copyPath: 'Kopeeri tee',
    copyRelativePath: 'Kopeeri suhteline tee',
    rename: 'Nimeta ümber…',
    delete: 'Kustuta',
    renameTitle: 'Nimeta ümber',
    renameLabel: 'Uus nimi',
    deleteTitle: name => `Kustutada ${name}?`,
    deleteBody: 'See liigutatakse prügikasti — sealt saad selle taastada.',
    pathCopied: 'Tee kopeeritud'
  },
  boot: {
    ready: 'OpenAmer Desktop on valmis',
    desktopBootFailedWithMessage: message => `Töölauakeskkonna käivitamine ebaõnnestus: ${message}`,
    steps: {
      connectingGateway: 'Ühendan töölaua lüüsiga',
      loadingSettings: 'Laadin OpenAmeri seadistusi',
      loadingSessions: 'Laadin hiljutisi sessioone',
      startingDesktopConnection: 'Käivitan töölaua ühendust',
      startingOpenAmerDesktop: 'Käivitan OpenAmer Desktopi…'
    },
    errors: {
      backgroundExited: 'OpenAmeri taustaprotsess lõpetas töö.',
      backgroundExitedDuringStartup: 'OpenAmeri taustaprotsess lõpetas töö käivitamise ajal.',
      backendStopped: 'Taustateenus peatus',
      desktopBootFailed: 'Töölauakeskkonna käivitamine ebaõnnestus',
      gatewayConnectionLost: 'Ühendus lüüsiga kadus',
      gatewaySignInRequired: 'Vajalik on lüüsi sisselogimine',
      ipcBridgeUnavailable: 'Töölaua IPC-sild ei ole saadaval.'
    },
    failure: {
      title: 'OpenAmer ei suutnud käivituda',
      description:
        'Taustal lüüs ei käivitunud. Proovi allpool mõnda taastamisvõimalust. Ükski siin olev toiming ei kustuta su vestlusi ega seadistusi.',
      remoteTitle: 'Vajalik on kauglüüsi sisselogimine',
      remoteDescription:
        'Sinu kauglüüsi sessioon on aegunud. Logi uuesti sisse, et uuesti ühenduda. Ükski siin olev toiming ei kustuta su vestlusi ega seadistusi.',
      retry: 'Proovi uuesti',
      repairInstall: 'Paranda paigaldus',
      useLocalGateway: 'Kasuta kohalikku lüüsi',
      gatewaySettings: 'Lüüsi seadistused',
      back: 'Tagasi',
      openLogs: 'Ava logid',
      repairHint: 'Parandus käivitab paigaldaja uuesti ja võib uuel masinal võtta mõne minuti.',
      remoteSignInHint: signInLabel =>
        `Lõpetab salvestatud kaugsessiooni brauseris ja avab seejärel ${signInLabel}. Kasuta „Kasuta kohalikku lüüsi“, et lülituda kaasasolevale taustateenusele.`,
      signOutAndSignIn: 'Logi välja ja sisse',
      remoteFailureHint: 'Kontrolli lüüsi seadistustes URL-i ja sisselogimist, või lülita kohaliku lüüsi peale.',
      hideRecentLogs: 'Peida hiljutised logid',
      showRecentLogs: 'Näita hiljutisi logisid',
      signedInTitle: 'Sisse logitud',
      signedInMessage: 'Ühendan uuesti kauglüüsiga…',
      signInIncompleteTitle: 'Sisselogimine pooleli jäänud',
      signInIncompleteMessage: 'Sisselogimisaken sulgus enne autentimise lõppu.',
      signInFailed: 'Sisselogimine ebaõnnestus',
      signInToRemoteGateway: 'Logi sisse kauglüüsi',
      signInWithProvider: provider => `Logi sisse teenusega ${provider}`,
      identityProvider: 'oma identiteedipakkuja'
    }
  },
  notifications: {
    region: 'Teavitused',
    hide: 'Peida',
    show: 'Näita',
    more: count => `${count} veel ${count === 1 ? 'teavitus' : 'teavitused'}`,
    clearAll: 'Tühjenda kõik',
    dismiss: 'Sulge teavitus',
    details: 'Üksikasjad',
    copyDetail: 'Kopeeri üksikasjad',
    copyDetailFailed: 'Teavituse üksikasjade kopeerimine ebaõnnestus',
    backendOutOfDateTitle: 'Taustateenus on aegunud',
    backendOutOfDateMessage:
      'Sinu OpenAmeri taustateenus on vanem kui see töölauaversioon ja võib korralikult ei töötada. Värskenda, et need vastaksid.',
    installMethodUnsupportedTitle: 'Paigaldusmeetod ei ole toetatud',
    updateOpenAmer: 'Värskenda OpenAmerit',
    updateReadyTitle: 'Värskendus on valmis',
    updateReadyMessage: count => `${count} uus ${count === 1 ? 'muudatus' : 'muudatused'} saadaval.`,
    seeWhatsNew: 'Vaata uudiseid',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vajab muutujat ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs lükkas API-võtme tagasi (401).',
      gatewayAuthFailed: 'Lüüsi autentimine ebaõnnestus — kontrolli oma API_SERVER_KEY.',
      methodNotAllowed:
        'Töölaua taustateenus lükkas selle päringu tagasi (405 Method Not Allowed). Proovi OpenAmer Desktop uuesti käivitada.',
      microphonePermission: 'Mikrofoni luba keelduti.',
      openaiRejectedApiKey: 'OpenAI lükkas API-võtme tagasi.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI lükkas API-võtme tagasi (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS vajab muutujat VOICE_TOOLS_OPENAI_KEY või OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Seadista kõnest tekstiks, et kasutada häälrežiimi.',
      couldNotStartSession: 'Häälsessiooni ei saanud käivitada',
      microphoneAccessDenied: 'Mikrofoni juurdepääs keelduti.',
      microphoneConstraintsUnsupported: 'Mikrofoni piirangud ei ole selles seadmes toetatud.',
      microphoneFailed: 'Mikrofonil oli viga',
      microphoneInUse: 'Mikrofoni kasutab juba teine rakendus.',
      microphonePermissionDenied: 'Mikrofoni luba keelduti.',
      microphoneStartFailed: 'Mikrofoni salvestamist ei saanud alustada.',
      microphoneUnsupported: 'See keskkond ei toeta mikrofoni salvestamist.',
      noMicrophone: 'Mikrofoni ei leitud.',
      noSpeechDetected: 'Kõne ei tuvastatud',
      playbackFailed: 'Hääle taasesitus ebaõnnestus',
      recordingFailed: 'Hääle salvestamine ebaõnnestus',
      transcriptionFailed: 'Kõne transkribeerimine ebaõnnestus',
      transcriptionUnavailable: 'Kõne transkribeerimine ei ole veel saadaval.',
      tryRecordingAgain: 'Proovi uuesti salvestada.',
      unavailable: 'Hääl ei ole saadaval'
    },
    native: {
      approvalTitle: 'Vajalik on heakskiit',
      approveAction: 'Kiida heaks',
      rejectAction: 'Lükka tagasi',
      inputTitle: 'Vajalik on sisend',
      inputBody: 'OpenAmer ootab su vastust.',
      turnDoneTitle: 'OpenAmer on valmis',
      turnDoneBody: 'Vastus on valmis.',
      turnErrorTitle: 'Voor ebaõnnestus',
      backgroundDoneTitle: 'Taustaülesanne on lõpetatud',
      backgroundFailedTitle: 'Taustaülesanne ebaõnnestus',
      creditsTitle: 'Krediidid'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Tarkvaraline renderdamine aktiivne — tuvastati kaugkuva (${reason}). GPU kiirendus on välja lülitatud, et vältida virvendamist.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmeri krediidid on otsas',
    titleProvider: provider => `Krediidid on otsas — ${provider}`,
    fallbackMessage: 'Sinu kontol ei ole krediidide. Jätka jätkamiseks lisa krediidide.',
    openBilling: 'Ava arveldus',
    addCredits: 'Lisa krediidid',
    dismiss: 'Sulge'
  },
  titlebar: {
    hideSidebar: 'Peida külgriba',
    showSidebar: 'Näita külgriba',
    search: 'Otsi',
    searchTitle: 'Otsi sessioone, vaateid ja toiminguid',
    swapSidebarSides: 'Vaheta külgriba poolt',
    swapSidebarSidesTitle: 'Vaheta sessioonide ja failibrauseri poolt',
    hideRightSidebar: 'Peida parem külgriba',
    showRightSidebar: 'Näita paremat külgriba',
    muteHaptics: 'Vaigista hapeka',
    unmuteHaptics: 'Lülita hapeka sisse',
    openSettings: 'Ava seadistused',
    openStarmap: 'Ava mälugraaf',
    openKeybinds: 'Kiirklahvid',
    layoutEditor: 'Paigutustoimetaja',
    layoutEditorTitle: 'Paigutuse redaktor — ⌘-klõps nullib paigutuse',
    minimize: 'Minimeeri',
    maximize: 'Maksimeeri',
    closeWindow: 'Sulge'
  },
  keybinds: {
    title: 'Klaviatuuri kiirklahvid',
    subtitle: open => `Klõpsa kiirklahvil, et see ümber määrata · ${open} avab selle paneeli uuesti.`,
    search: 'Otsi kiirklahve…',
    rebind: 'Määra ümber',
    reset: 'Lähtesta vaikeväärtusele',
    resetAll: 'Lähtesta kõik',
    pressKey: 'Vajuta klahvi…',
    set: 'määratud',
    conflictWith: label => `Samuti seotud: “${label}”`,
    categories: {
      composer: 'Koostaja',
      profiles: 'Profiilid',
      session: 'Seanss',
      navigation: 'Navigeerimine',
      view: 'Vaade'
    },
    actions: {
      'keybinds.openPanel': 'Ava klaviatuuri kiirklahvid',
      'nav.commandPalette': 'Ava käsupalett',
      'nav.commandCenter': 'Ava käsukeskus',
      'nav.settings': 'Ava seaded',
      'nav.profiles': 'Ava profiilid',
      'nav.skills': 'Ava oskused',
      'nav.messaging': 'Ava sõnumside',
      'nav.artifacts': 'Ava artefaktid',
      'nav.cron': 'Ava ajastatud tööd',
      'nav.agents': 'Ava agendid',
      'session.new': 'Uus sessioon',
      'session.newTab': 'Uus sessioonivahekaart',
      'session.newWindow': 'Uus aken',
      'session.next': 'Järgmine sessioon',
      'session.prev': 'Eelmine sessioon',
      'session.slot.1': 'Lülitu hiljutisele sessioonile 1',
      'session.slot.2': 'Lülitu hiljutisele sessioonile 2',
      'session.slot.3': 'Lülitu hiljutisele sessioonile 3',
      'session.slot.4': 'Lülitu hiljutisele sessioonile 4',
      'session.slot.5': 'Lülitu hiljutisele sessioonile 5',
      'session.slot.6': 'Lülitu hiljutisele sessioonile 6',
      'session.slot.7': 'Lülitu hiljutisele sessioonile 7',
      'session.slot.8': 'Lülitu hiljutisele sessioonile 8',
      'session.slot.9': 'Lülitu hiljutisele sessioonile 9',
      'session.focusSearch': 'Otsi sessioone',
      'session.togglePin': 'Kinnita / eemalda kinnitus praeguselt sessioonilt',
      'workspace.newWorktree': 'Uus tööpuu',
      'composer.focus': 'Fookusta sisestusväli',
      'composer.modelPicker': 'Ava mudelivalija',
      'composer.voice': 'Alusta / lõpeta häälvestlus',
      'view.toggleSidebar': 'Lülita sessioonide külgriba',
      'view.toggleRightSidebar': 'Lülita failibrauser',
      'view.toggleReview': 'Lülita ülevaatepaneel',
      'view.showFiles': 'Kuva faililehitseja',
      'view.showTerminal': 'Lülita terminal sisse/välja',
      'view.newTerminal': 'Uus terminal',
      'view.nextTerminal': 'Järgmine terminal',
      'view.prevTerminal': 'Eelmine terminal',
      'view.closeTerminal': 'Sulge terminal',
      'view.terminalSelection': 'Saada terminali valik koostajale',
      'view.closeTab': 'Sulge vaheleht',
      'view.reopenTab': 'Ava suletud vaheleht uuesti',
      'view.flipPanes': 'Vaheta külgriba pooled',
      'appearance.toggleMode': 'Lülita hele / tume',
      'profile.default': 'Lülitu vaikekasutajaprofiilile',
      'profile.switch.1': 'Lülitu profiilile 1',
      'profile.switch.2': 'Lülitu profiilile 2',
      'profile.switch.3': 'Lülitu profiilile 3',
      'profile.switch.4': 'Lülitu profiilile 4',
      'profile.switch.5': 'Lülitu profiilile 5',
      'profile.switch.6': 'Lülitu profiilile 6',
      'profile.switch.7': 'Lülitu profiilile 7',
      'profile.switch.8': 'Lülitu profiilile 8',
      'profile.switch.9': 'Lülitu profiilile 9',
      'profile.switch.10': 'Lülitu profiilile 10',
      'profile.switch.11': 'Lülitu profiilile 11',
      'profile.switch.12': 'Lülitu profiilile 12',
      'profile.switch.13': 'Lülitu profiilile 13',
      'profile.switch.14': 'Lülitu profiilile 14',
      'profile.switch.15': 'Lülitu profiilile 15',
      'profile.switch.16': 'Lülitu profiilile 16',
      'profile.switch.17': 'Lülitu profiilile 17',
      'profile.switch.18': 'Lülitu profiilile 18',
      'profile.next': 'Järgmine profiil',
      'profile.prev': 'Eelmine profiil',
      'profile.toggleAll': 'Lülita kõigi profiilide vaade',
      'profile.create': 'Loo profiil',
      'composer.send': 'Saada sõnum',
      'composer.newline': 'Sisesta reavahetus',
      'composer.steer': 'Suuna käimasolevat vooru',
      'composer.queue': 'Pane sõnum järjekorda',
      'composer.sendQueued': 'Saada järgmine järjekorras olev voor',
      'composer.mention': 'Viita failidele, kaustadele, URL-idele',
      'composer.slash': 'Kaldkriipsukäskude palett',
      'composer.help': 'Kiire abi',
      'composer.history': 'Vaheta hüpikakent / ajalugu',
      'composer.cancel': 'Sulge hüpikaken · tühista käivitus'
    }
  },
  language: {
    label: 'Keel',
    description: 'Vali töölaua liideses keel.',
    saving: 'Salvestan keelt…',
    saveError: 'Keelen värskendamine ebaõnnestus',
    switchTo: 'Vaheta keelt',
    searchPlaceholder: 'Otsi keeli…',
    noResults: 'Keeli ei leitud'
  },
  settings: {
    closeSettings: 'Sulge seadistused',
    exportConfig: 'Ekspordi seadistused',
    importConfig: 'Impordi seadistused',
    resetToDefaults: 'Taasta vaikeseadistused',
    resetConfirm: 'Taasta kõik seadistused OpenAmeri vaikeväärtustele?',
    exportFailed: 'Eksport ebaõnnestus',
    resetFailed: 'Lähtestamine ebaõnnestus',
    nav: {
      providers: 'Pakkujad',
      providerAccounts: 'Kontod',
      providerApiKeys: 'API-võtmed',
      providerCustomEndpoints: 'Kohandatud lõpp-punktid',
      gateway: 'Lüüs',
      apiKeys: 'Tööriistad ja võtmed',
      keybinds: 'Kiirklahvid',
      keysTools: 'Tööriistad',
      keysSettings: 'Seadistused',
      mcp: 'MCP',
      archivedChats: 'Arhiveeritud vestlused',
      about: 'Teave',
      billing: 'Arveldus',
      notifications: 'Teavitused',
      plugins: 'Pluginad',
      groups: {
        chat: 'Vestlus ja vastused',
        connect: 'Juurdepääs ja võtmed',
        behavior: 'Käitumine',
        surface: 'Liides',
        system: 'Süsteem'
      },
      appearanceViews: {
        display: 'Kuvamine',
        language: 'Keel',
        pet: 'Kaaslane',
        theme: 'Teema'
      },
      modelViews: {
        main: 'Põhimudel',
        fallback: 'Varumudelid',
        auxiliary: 'Abimudelid',
        subagents: 'Alamagendid',
        moa: 'Agendite segu'
      }
    },
    plugins: {
      title: 'Töölaua pluginad',
      blurb:
        'Sellesse rakendusse laaditud kasutajaliidese laiendused — koos ehitusega pakendatud või desktop-plugins kausta lisatud (sealhulgas need, mille OpenAmer kirjutab). Keelamine eemaldab plugina kohe ja keeld jääb kehtima ka taaskäivitustel.',
      count: n => `${n} paigaldatud`,
      openFolder: 'Ava pluginakaust',
      rescan: 'Skanni uuesti',
      reveal: 'Kuva failihalduris',
      enable: 'Luba',
      disable: 'Keela',
      failed: 'ebaõnnestus',
      empty: 'Töölaua pistikprogramme pole veel paigaldatud.',
      kinds: {
        bundled: 'kaasas',
        disk: 'kettal',
        runtime: 'käitusaeg'
      },
      manage: 'Halda agendi plugineid'
    },
    notifications: {
      title: 'Teavitused',
      intro:
        'Natiivsed töölauateavitused, eraldi rakendusesisestest teavitustest. Need on seadmepõhised — igal arvutil on omad seaded.',
      enableAll: 'Luba teavitused',
      enableAllDesc: 'Pealüliti. Selle väljalülitamisel vaigistatakse kõik allolevad teavitused.',
      focusedHint: 'Lõpetamisteated edastatakse ainult siis, kui OpenAmer on taustal.',
      kinds: {
        approval: {
          label: 'Vajab kinnitust',
          description: 'Käsk ootab kinnitamist või tagasilükkamist.'
        },
        input: {
          label: 'Vajab sisendit',
          description: 'OpenAmer esitas küsimuse või vajab parooli või saladust.'
        },
        turnDone: {
          label: 'Vastus valmis',
          description: 'Voor lõppes, kui OpenAmer oli taustal.'
        },
        turnError: {
          label: 'Voor ebaõnnestus',
          description: 'Voor lõppes veaga.'
        },
        backgroundDone: {
          label: 'Taustülesanne valmis',
          description: 'Taustal käivitatud terminalikäsk lõppes.'
        },
        credits: {
          label: 'Krediiditeavitused',
          description: 'Krediidide kasutamine on peatatud või taastatud.'
        }
      },
      test: 'Saada testteade',
      testTitle: 'OpenAmer',
      testBody: 'Teated töötavad.',
      testSent:
        'Test saadetud. Kui midagi ei ilmne, kontrolli oma operatsioonisüsteemi teateõigusi ning Focus/Do Not Disturb seadeid.',
      testUnsupported: 'See süsteem ei toeta natiivseid teateid.',
      completionSoundTitle: 'Lõpetuse heli',
      completionSoundDesc: 'Kordub, kui agendi käik lõpeb. Vali preset ja kuula eelvaadet siin.',
      completionSoundPreview: 'Eelvaade'
    },
    sections: {
      model: 'Mudel',
      chat: 'Vestlus',
      appearance: 'Välimus',
      workspace: 'Tööruum',
      safety: 'Ohutus',
      memory: 'Mälu ja kontekst',
      voice: 'Hääl',
      advanced: 'Täpsemad'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop kohta',
      config: 'Otsi seadusi...',
      gateway: 'Gateway ühendus...',
      keys: 'Otsi API võtmeid...',
      mcp: 'Otsi MCP servereid...',
      sessions: 'Otsi arhiveeritud sessioone...'
    },
    modeOptions: {
      light: {
        label: 'Hele',
        description: 'Heledad pinnad'
      },
      dark: {
        label: 'Tume',
        description: 'Vähese säraga ruum'
      },
      system: {
        label: 'Süsteem',
        description: 'Järgi süsteemi välimust'
      }
    },
    appearance: {
      title: 'Välimus',
      intro:
        'Need on ainult töölauale kuuluvad kuvaeelistused. Režiim juhib heledust; teema juhib aktsentide paletti ja vestluse stiili.',
      colorMode: 'Värvirežiim',
      colorModeDesc: 'Vali fikseeritud režiim või lase OpenAmeril järgida süsteemi seadistust.',
      toolViewTitle: 'Tööriistakutse esitlus',
      toolViewDesc: 'Toode peidab tööriistade toorandmed; Tehniline näitab täielikke sisendeid/väljundeid.',
      uiScaleTitle: 'Liidese skaala',
      uiScaleDesc: (percent: number) =>
        `Skaalab teksti ja juhtelemente kogu rakenduses. Töötab ka Cmd/Ctrl koos +, - ja 0. Praegu: ${percent}%.`,
      translucencyTitle: 'Akna läbipaistvus',
      translucencyDesc: 'Näe oma töölauda akna kaudu. Ainult macOS ja Windows.',
      backdropTitle: 'Vestluse taust',
      backdropDesc: 'Vestluse taga olev suur statuu-pilt.',
      embedsTitle: 'Manussisud',
      embedsDesc:
        'Eelvaated laadivad kolmandate osapoolte saitidelt (YouTube, X, …). Küsi näitab kohatäitjat, kuni igaühe lubad; Alati laadib need automaatselt; Väljas jätab ainult lingid.',
      embedsAsk: 'Küsi',
      embedsAlways: 'Alati',
      embedsOff: 'Väljas',
      embedsReset: (count: number) => `Lä resetting ${count} lubatud ${count === 1 ? 'teenus' : 'teenused'}`,
      product: 'Toode',
      productDesc: 'Sõbralik tööriistategevus koos lühikeste kokkuvõtetega.',
      technical: 'Tehniline',
      technicalDesc: 'Sisaldab toorargumente/tulemusi ja madala taseme üksikasju.',
      themeTitle: 'Teema',
      themeDesc: 'Ainult töölaua paletid. Valitud režiim rakendatakse peale.',
      themeProfileNote: profile => `Salvestatud profiili ${profile} jaoks — igal profiilil on oma teema.`,
      installTitle: 'Paigalda VS Code’ist',
      installDesc:
        'Kleep Marketplace’i laienduse ID (nt dracula-theme.theme-dracula), et teisendada oma värviteema töölaua paletiks.',
      installPlaceholder: 'väljaandja.laiendus',
      installButton: 'Paigalda',
      installing: 'Paigaldan…',
      installError: 'Seda teemat ei saanud paigaldada.',
      installed: name => `„${name}“ on paigaldatud.`,
      removeTheme: 'Eemalda teema',
      importedBadge: 'Imporditud',
      pet: {
        title: 'Loom',
        intro:
          'Võta vastu animatsiooniga petdex-maskott, mis hõljub rakenduse kohal ja reageerib sellele, mida OpenAmer teeb — liigub tööriistade täitmisel, tähistab edu ja muutub tõsiseks vigade korral.',
        restartHint:
          'Loomad vajavad kiiret taaskäivitust — töötav rakendus käivitus enne selle funktsiooni lisamist. Sulge ja ava OpenAmer uuesti ning tule siia tagasi.',
        on: 'Sees',
        off: 'Väljas',
        scaleTitle: 'Suurus',
        scaleDesc: 'Muuda hõljuva maskoti suurust. Rakendub kohe kõikjal.',
        roamTitle: 'Vabalt liikuma',
        roamDesc: 'Lase lemmikul jõudeajal aknas iseseisvalt ringi liikuda.',
        chooseTitle: 'Vali lemmik',
        chooseDesc: 'Valimine paigaldab selle (vajadusel) ja aktiveerib.',
        searchPlaceholder: 'Otsi lemmikuid…',
        unreachable: 'petdex galeriile ei õnnestunud ligi pääseda. Kontrolli ühendust ja ava see leht uuesti.',
        noMatch: query => `Ükski lemmik ei vasta otsingule "${query}".`,
        installedTag: 'paigaldatud',
        generatedTag: 'Loodud',
        countCapped: (cap, total) => `Kuvatakse ${cap} / ${total} — kitsenda trükkides.`,
        count: n => `${n} ${n === 1 ? 'lemmikloom' : 'lemmikloomad'}.`,
        uninstall: name => `Eemalda ${name}`,
        delete: name => `Kustuta ${name}`,
        deleteTitle: name => `Kustuta ${name}?`,
        deleteBody: 'See kustutab lemmiku jäädavalt — seda ei saa uuesti paigaldada.',
        deleteConfirm: 'Kustuta',
        rename: name => `Nimeta ${name} ümber`,
        renameTitle: 'Nimeta lemmik ümber',
        renamePlaceholder: 'Anna lemmikule nimi',
        renameSave: 'Salvesta',
        exportPet: name => `Ekspordi ${name}`,
        adoptFailed: slug => `Ei saanud ${slug} omaks võtta`,
        uninstallFailed: slug => `Ei saanud ${slug} eemaldada`,
        renameFailed: slug => `Ei saanud ${slug} ümber nimetada`,
        exportFailed: slug => `Ei saanud ${slug} eksportida`,
        noneAvailable: 'Praegu pole ühtegi lemmikut, mille saaks sisse lülitada.',
        turnOnFailed: 'Lemmiklooma ei õnnestunud sisse lülitada.',
        turnOffFailed: 'Lemmiklooma ei õnnestunud välja lülitada.'
      },
      themeDescriptions: {
        cyberpunk: 'Neoonroheline mustal — maatriksiterminal',
        ember: 'Soe karmiin ja pronks — sepahõõng',
        midnight: 'Sügav sinine-violetne jahedate aktsentidega',
        mono: 'Puhas hallkaala — minimaalne ja keskendatud',
        openamer: 'Klaasneutraalsed toonid OpenAmeri siniste aktsentidega',
        'openamer-2026': 'Neutraalsed hallid, peaaegu mustad tegevused, pillkoostaja — 2026. aasta standard',
        slate: 'Jahe kivimisinine — keskendatud arendajateema',
        'openamer-2027': 'Kihiline paberlõuend, obsidiaanmust, üks sinine signaal — 2027. aasta standard'
      },
      themeSearchPlaceholder: "Otsi oma teemasid või VS Code Marketplace'ist…",
      themeMarketplaceTag: "VS Code Marketplace'ist"
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer töölaud',
      version: value => `Versioon ${value}`,
      versionUnavailable: 'Versioon ei ole saadaval',
      updates: 'Värskendused',
      checkNow: 'Kontrolli kohe',
      checking: 'Kontrollin…',
      seeWhatsNew: 'Vaata uudiseid',
      updateNow: 'Värskenda kohe',
      releaseNotes: 'Väljalasemärkmed',
      onLatest: 'Oled uusimal versioonil.',
      installing: 'Värskendust paigaldatakse.',
      cantUpdate: 'Seda järgu ei saa rakenduse seest värskendada.',
      cantReach: 'Värskendusserveriga ei saanud ühendust.',
      tapCheck: 'Puuduta „Kontrolli kohe“, et otsida värskendusi.',
      updateReady: count =>
        `Uus uuendus on valmis (sisaldab ${count} ${count === 1 ? 'muudatus' : 'muudatused'}).`,
      lastChecked: age => `Viimati kontrollitud ${age}`,
      justNowSuffix: ' · kohe praegu',
      automaticUpdates: 'Automaatsed värskendused',
      automaticUpdatesDesc: 'OpenAmer kontrollib taustal automaatselt värskendusi ja hoiatab, kui üks on valmis.',
      branchCommit: (branch, commit) => `Haru ${branch} · Püsistus ${commit}`,
      never: 'mitte kunagi',
      justNow: 'kohe praegu',
      minAgo: count => `${count} min tagasi`,
      hoursAgo: count => `${count} tundi tagasi`,
      daysAgo: count => `${count} päeva tagasi`
    },
    config: {
      none: 'Puudub',
      noneParen: '(puudub)',
      builtinOnly: 'Ainult sisseehitatud',
      notSet: 'Pole määratud',
      commaSeparated: 'komaga eraldatud väärtused',
      loading: 'OpenAmeri konfiguratsiooni laadimine...',
      emptyTitle: 'Pole midagi seadistada',
      emptyDesc: 'Selles jaotises pole reguleeritavaid seadeid.',
      failedLoad: 'Seadete laadimine ebaõnnestus',
      autosaveFailed: 'Automaatsalvestus ebaõnnestus',
      imported: 'Konfiguratsioon imporditud',
      invalidJson: 'Vigane konfiguratsiooni JSON',
      keepAwakeTitle: 'Hoia arvuti ärkvel',
      keepAwakeDesc:
        'Takista sellel masinal magama minemast, et pikad või üleöö kestvad tööd jätkuksid. Ekraan võib siiski hämarduda.'
    },
    credentials: {
      pasteKey: 'Kleebi võti',
      pasteLabelKey: label => `Kleebi ${label} võti`,
      optional: 'Valikuline',
      enterValueFirst: 'Sisesta esmalt väärtus.',
      couldNotSave: 'Tunnust ei õnnestunud salvestada.',
      remove: 'Eemalda',
      getKey: 'Hangi võti',
      saving: 'Salvestamine'
    },
    envActions: {
      actionsFor: label => `Toimingud: ${label}`,
      credentialActions: 'Tunnistuse toimingud',
      manageInKeys: 'Halda API-võtmetes',
      docs: 'Dokumentatsioon',
      hideValue: 'Peida väärtus',
      revealValue: 'Näita väärtust',
      replace: 'Asenda',
      set: 'Määra',
      clear: 'Tühjenda'
    },
    gateway: {
      loading: 'Lüüsi seadete laadimine...',
      unavailableTitle: 'Lüüsi seaded pole saadaval',
      unavailableDesc: 'Töölaua IPC-sild ei avalda lüüsi seadeid.',
      title: 'Lüüsi ühendus',
      envOverride: 'Keskkonnamuutuja alistus',
      intro:
        'OpenAmer Desktop käivitab vaikimisi oma kohaliku lüüsi. Kasuta kauglüüsi, kui soovid, et see rakendus juhiks juba töötavat OpenAmer taustarakendust teises masinas või usaldusväärse puhverserveri taga. Vali allpool profiil, et anda sellele oma kaughost.',
      appliesTo: 'Kehtib',
      allProfiles: 'Kõik profiilid',
      defaultConnection: 'Vaikeühendus igale profiilile, millel pole oma alistust.',
      profileConnection: profile =>
        `Ühendus, mida kasutatakse ainult siis, kui aktiivne profiil on „${profile}”. Vali „Kasuta vaikelüüsi”, et selle alistus eemaldada.`,
      envOverrideTitle: 'Seda töölauaseanssi juhivad keskkonnamuutujad.',
      envOverrideDesc:
        'Tühista OPENAMER_DESKTOP_REMOTE_URL ja OPENAMER_DESKTOP_REMOTE_TOKEN, et kasutada allpool salvestatud seadet.',
      modeTitle: 'Ühendusrežiim',
      localTitle: 'Kohalik lüüs',
      localDesc: 'Käivita privaatne OpenAmer-i backend localhostis. See on vaikimisi valik ja töötab võrguühenduseta.',
      inheritTitle: 'Kasuta vaikelüüsi',
      inheritDesc: 'Eemalda selle profiili ülekirjutus ja kasuta vaikeühendust.',
      remoteTitle: 'Kauglüüs',
      remoteDesc: 'Ühenda see töölauakest kaugema OpenAmeri taustarakendusega.',
      remoteAuthHint:
        'Majutatud lüüsid kasutavad OAuthi või kasutajanime ja parooli; isemajutatud lüüsid võivad kasutada sessiooniluba.',
      cloudTitle: 'OpenAmer pilv',
      cloudDesc: 'Logi üks kord OpenAmer Cloudi sisse ja vali oma konto agendid — URL-i pole vaja kleepida.',
      cloudSignInTitle: 'OpenAmer pilv',
      cloudSignIn: 'Logi OpenAmer Cloudi sisse',
      cloudSignedIn: 'OpenAmer Cloudi sisse logitud',
      cloudNeedsSignIn: 'Logi OpenAmer Cloudi sisse, et näha oma konto agente.',
      cloudSignedInDesc: 'Oled sisse logitud. Vali allpool agent; sessioon värskendub automaatselt.',
      cloudAgentsTitle: 'Sinu agendid',
      cloudOrgPickerTitle: 'Vali organisatsioon',
      cloudOrgSelect: 'Vali',
      cloudOrgChange: 'Vaheta org',
      cloudOrgRole: role => `Roll: ${role}`,
      cloudLoadingAgents: 'Agentide laadimine…',
      cloudNoAgents: {
        before: 'Sellel kontol agente ei leitud. Loo üks ',
        linkText: 'OpenAmer portaal',
        after: ', seejärel värskenda.'
      },
      cloudRefresh: 'Värskenda',
      cloudConnect: 'Ühenda',
      cloudConnecting: 'Ühendamine…',
      cloudDiscoverFailed: 'OpenAmer Cloudi agente ei õnnestunud laadida',
      cloudConnectFailed: 'Selle agendiga ei õnnestunud ühendust luua',
      cloudSignInFailed: 'OpenAmer Cloud-i sisselogimine ebaõnnestus',
      cloudSignedOutTitle: 'Logitud OpenAmer Cloudist välja',
      cloudSignedOutMessage: 'OpenAmer Cloudi sessioon kustutati.',
      cloudConnectedTitle: 'Ühendatud',
      cloudConnectedPill: 'Ühendatud',
      cloudConnectedTo: name => `Ühendatud ${name}-ga.`,
      cloudAgentProvisioning: 'Seadistamine…',
      cloudStatusLabel: status => `Olek: ${status}`,
      remoteUrlTitle: 'Kaugserveri URL',
      remoteUrlDesc: 'Kauge juhtpaneeli backendi baas-URL. Toetatud on teeprefiksid, näiteks /openamer.',
      probing: 'Kontrollitakse, kuidas see lüüs autentib…',
      probeError:
        'Selle lüüsi pole veel võimalik kätte saada. Kontrolli URL-i — autentimisviis kuvatakse, kui lüüs vastab.',
      signedIn: 'Sisse logitud',
      signIn: 'Logi sisse',
      signOut: 'Logi välja',
      signInWith: provider => `Logi sisse ${provider}-ga`,
      authTitle: 'Autentimine',
      authSignedInPassword:
        'See lüüs kasutab kasutajanime ja parooli. Oled sisse logitud; sessioon uuendatakse automaatselt.',
      authSignedInOauth: 'See lüüs kasutab OAuth-i. Oled sisse logitud; sessioon uuendatakse automaatselt.',
      authNeedsPassword:
        'See lüüs kasutab kasutajanime ja parooli. Logi sisse, et anda sellele töölaua rakendusele luba.',
      authNeedsOauth: provider =>
        `See lüüs kasutab OAuthi. Selle töölauarakenduse autoriseerimiseks logi sisse ${provider} abil.`,
      tokenTitle: 'Sessioonitoken',
      tokenDesc:
        'Armatuurlaua sessioonitoken REST- ja WebSocketi juurdepääsuks. Jäta tühjaks, et salvestatud token alles jääks.',
      existingToken: value => `Olemasolev token ${value}`,
      savedToken: 'salvestatud',
      pasteSessionToken: 'Kleebi sessioonitoken',
      testRemote: 'Testi kauglüüsi',
      saveForRestart: 'Salvesta järgmiseks taaskäivituseks',
      saveAndReconnect: 'Salvesta ja ühenda uuesti',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Näita desktop.log failihalduris — kasulik, kui lüüsi käivitamine ebaõnnestub.',
      openLogs: 'Ava logid',
      incompleteTitle: 'Kauglüüs on puudulik',
      incompleteSignIn: 'Enne kaugrežiimile lülitumist sisesta kaug-URL ja logi sisse.',
      incompleteToken: 'Enne kaugrežiimile lülitumist sisesta kaug-URL ja sessioonitoken.',
      incompleteSignInTest: 'Enne testimist sisesta kaug-URL ja logi sisse.',
      incompleteTokenTest: 'Enne testimist sisesta kaug-URL ja sessioonitoken.',
      enterUrlFirst: 'Sisesta esmalt kaug-URL.',
      restartingTitle: 'Lüüsiühendus taaskäivitub',
      savedTitle: 'Lüüsi seaded salvestatud',
      restartingMessage: 'OpenAmer Desktop loob salvestatud seadetega uuesti ühenduse — kest jääb avatuks.',
      savedMessage: 'Salvestatud järgmiseks taaskäivituseks.',
      connectedTo: (baseUrl, version) => `Ühendatud ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Kauglüüs on kättesaadav',
      signedOutTitle: 'Välja logitud',
      signedOutMessage: 'Kaugvärava seanss tühjendatud.',
      failedLoad: 'Värava seadete laadimine ebaõnnestus',
      signInFailed: 'Sisselogimine ebaõnnestus',
      signOutFailed: 'Väljalogimine ebaõnnestus',
      testFailed: 'Kaugvärava test ebaõnnestus',
      applyFailed: 'Värava seadeid ei saanud rakendada',
      saveFailed: 'Värava seadeid ei saanud salvestada',
      sshTitle: 'Ühenda SSH kaudu',
      sshDesc:
        'OpenAmer käivitatakse kaugmasinas SSH kaudu ja tunnelitakse sellesse rakendusse — midagi ei pea ise käivitama ega avalikustama. Nõuab töötavat võtmepõhist SSH-juurdepääsu hostile.',
      sshTrustHint: 'Esimene esitatud hostivõti usaldatakse ja kinnitatakse; hilisemad muudatused lükatakse tagasi.',
      sshHostTitle: 'Server',
      sshHostDesc: 'user@host või Host-alias failist ~/.ssh/config.',
      sshHostPick: 'Vali host…',
      sshHostPickTitle: 'Server',
      sshHostPickDesc: 'Host-alias failist ~/.ssh/config või „Kohandatud“, et sisestada käsitsi.',
      sshHostCustom: 'Kohandatud (sisesta käsitsi)…',
      sshUserTitle: 'Kasutaja',
      sshUserDesc: 'Tühi = ~/.ssh/config või praegune kasutaja.',
      sshUserPlaceholder: 'failist ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tühi = 22 või ~/.ssh/config port.',
      sshKeyTitle: 'Identiteedifail',
      sshKeyDesc: 'Privaatvõtme tee. Tühi = ssh-agent või ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer tee (valikuline)',
      sshOpenAmerPathDesc: 'Kaugmasinas asuva openamer binaarifaili täistee. Tühi = automaatne tuvastus.',
      sshOpenAmerPathPlaceholder: 'automaattuvastus',
      sshTestConnection: 'Testi SSH',
      sshConnect: 'Ühenda',
      sshButtonsHint: 'Salvestus rakendub järgmisel käivitamisel. Ühenda loob ühenduse kohe uuesti.',
      sshReachable: (host, platform) => `Kättesaadav: ${host} (${platform}) — OpenAmer leitud`,
      sshIncompleteHost: 'Sisesta enne ühendamist SSH-host.',
      sshErrUnreachable: 'SSH kaudu ei õnnestunud selle hostini jõuda. Kontrolli hosti, porti ja võrku.',
      sshErrAuth:
        'SSH autentimine ebaõnnestus. Laadi oma võti ssh-agenti (ssh-add) või määra ~/.ssh/config failis IdentityFile — OpenAmer käivitab ssh-d mitteinteraktiivselt.',
      sshErrHostKey:
        'Hosti võti on pärast viimast ühendust MUUTUNUD. Kontrolli, kas see on ootuspärane, seejärel käivita ssh-keygen -R <host> ja ühenda uuesti.',
      sshErrNotInstalled:
        'OpenAmer ei ole kaughostis installitud. Installi see sinna (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) või määra OpenAmeri tee.',
      sshErrPlatform:
        'Toetamata kaugplatvorm. OpenAmeri töölaua-SSH režiim toetab Linuxi, macOS-i ja Windowsi kaughoste.',
      sshErrTimeout: 'SSH-ühendus aegus. Host võib olla kättesaamatu või unerežiimis.',
      sshErrUpdateRequired: 'Enne töölaua-SSH-ga ühendamist uuenda OpenAmerit kaughostis.',
      sshErrUnknown: 'SSH-ühendus ebaõnnestus.'
    },
    keys: {
      loading: 'Laadin API-võtmeid ja mandaate...',
      failedLoad: 'API-võtmete laadimine ebaõnnestus',
      empty: 'Selles kategoorias pole veel midagi seadistatud.'
    },
    mcp: {
      loading: 'MCP-serverite laadimine...',
      failedLoad: 'MCP konfiguratsiooni laadimine ebaõnnestus',
      nameRequiredTitle: 'Nimi on nõutav',
      nameRequiredMessage: 'Anna sellele MCP-serverile konfiguratsioonivõti.',
      objectRequired: 'Serveri konfiguratsioon peab olema JSON-objekt',
      invalidJson: 'Vigane MCP JSON',
      saveFailed: 'Salvestamine ebaõnnestus',
      removeFailed: 'Eemaldamine ebaõnnestus',
      gatewayUnavailableTitle: 'Lüüs pole saadaval',
      gatewayUnavailableMessage: 'Enne MCP uuesti laadimist ühenda lüüs uuesti.',
      reloadedTitle: 'MCP tööriistad uuesti laaditud',
      reloadedMessage: 'Uued tööriistaskeemid kehtivad uutele pöördumistele.',
      reloadFailed: 'MCP uuesti laadimine ebaõnnestus',
      savedTitle: 'MCP server salvestatud',
      savedMessage: name => `${name} rakendub pärast MCP uuesti laadimist.`,
      newServer: 'Uus server',
      reload: 'Laadi MCP uuesti',
      reloading: 'Uuesti laadimine...',
      emptyTitle: 'MCP servereid pole',
      emptyDesc: 'Lisa stdio- või HTTP-server MCP tööriistade avamiseks.',
      disabled: 'keelatud',
      editServer: 'Muuda serverit',
      name: 'Nimi',
      serverJson: 'Serveri JSON',
      remove: 'Eemalda',
      saveServer: 'Salvesta server',
      test: 'Testi ühendust',
      testing: 'Testimine...',
      testOk: count => `Ühendatud — ${count} ${count === 1 ? 'tööriist' : 'tööriistad'} saadaval`,
      testFailed: 'Ühendus ebaõnnestus',
      enableServer: name => `Luba ${name}`,
      disableServer: name => `Keela ${name}`,
      serverEnabled: name => `${name} lubatud — kehtib uutele sessioonidele.`,
      serverDisabled: name => `${name} keelatud — kehtib uutele sessioonidele.`,
      toggleFailed: name => `${name} ümberlülitamine ebaõnnestus`,
      tabServers: 'Serverid',
      tabCatalog: 'Kataloog',
      catalogLoading: 'MCP kataloogi laadimine...',
      catalogLoadFailed: 'MCP kataloogi laadimine ebaõnnestus',
      catalogEmpty: 'Kataloogis pole kirjeid.',
      catalogInstalled: 'Paigaldatud',
      catalogEnabled: 'Lubatud',
      catalogNeedsInstall: 'Vajab koostamist',
      catalogInstall: 'Paigalda',
      catalogInstalling: 'Paigaldamine...',
      catalogInstallStarted: name => `${name} paigaldamine... rakendub uutele sessioonidele pärast valmimist.`,
      catalogInstallFailed: name => `${name} paigaldamine ebaõnnestus`,
      catalogEnvPrompt: name => `${name} vajab tunnusandmeid`,
      catalogEnvRequired: 'Täitke enne paigaldamist nõutud väärtused.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} lubatud`,
      statusConnecting: 'Ühendamine…',
      statusNeedsAuth: 'Vajab autentimist',
      statusError: 'Viga',
      statusOff: 'Väljas',
      allServers: 'Kõik serverid',
      authenticatedTitle: 'Autenditud',
      authenticatedMessage: (server, count) => `${server}: ${count} tööriista`,
      waitingForBrowser: 'Ootan brauserit…',
      authenticate: 'Autendi',
      unsavedConnect: 'Salvestamata — ühendamiseks salvesta mcp.json.',
      enableTool: tool => `Luba ${tool}`,
      disableTool: tool => `Keela ${tool}`,
      noOutput: 'Väljundit veel pole.'
    },
    model: {
      loading: 'Mudeli konfiguratsiooni laadimine...',
      appliesDesc: 'Kehtib uutele seanssidele. Aktiivse vestluse kiireks vahetamiseks kasuta koostaja mudelivalijat.',
      provider: 'Pakkuja',
      model: 'Mudel',
      applying: 'Rakendamine...',
      defaultsLabel: 'Vaikeväärtused',
      reasoning: 'Mõtlemine',
      reasoningOff: 'Väljas',
      defaultsFailed: 'Mudeli vaikeväärtuste salvestamine ebaõnnestus',
      auxiliaryTitle: 'Abimudelid',
      resetAllToMain: 'Lähtesta kõik põhimudelile',
      auxiliaryDesc: 'Abiülesanded kasutavad vaikimisi põhimudelit. Alistamiseks määra ülesandele eraldi mudel.',
      setToMain: 'Määra põhimudeliks',
      change: 'Muuda',
      autoUseMain: 'automaat · kasuta põhimudelit',
      providerDefault: '(pakkuja vaikeväärtus)',
      fallbackAdd: 'Lisa varumudel',
      fallbackEmpty: 'Varumudeleid pole — vaikemudelit kasutatakse, kui see just ei ebaõnnestu.',
      notInCatalog: 'ei ole selle pakkuja mudeliloendis — kutsed võivad minna varumudelile.',
      tasks: {
        vision: {
          label: 'Visioon',
          hint: 'Pildianalüüs'
        },
        web_extract: {
          label: 'Veebi väljavõte',
          hint: 'Lehe kokkuvõte'
        },
        compression: {
          label: 'Pakkimine',
          hint: 'Konteksti tihendamine'
        },
        skills_hub: {
          label: 'Oskuste keskus',
          hint: 'Oskuste otsing'
        },
        approval: {
          label: 'Kinnitus',
          hint: 'Nutikas automaatne kinnitus'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP tööriistade suunamine'
        },
        title_generation: {
          label: 'Pealkirjade loomine',
          hint: 'Sessioonide pealkirjad'
        },
        curator: {
          label: 'Kuraator',
          hint: 'Oskuste kasutuse ülevaade'
        }
      },
      moaDesc:
        'Konfigureeri nimega eelnevaid seadistusi, mis kuvatakse mudelitena Mixture of Agents pakkuja all. Agregaator on tegutsev mudel – see käivitab tööriista tsükli iga sammu ja suurem osa käivituse maksumusest laetakse selle pakkuja arvele.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'ülesanne' : 'ülesanded'} (${names}) töötab endiselt ${provider} peal, mitte sinu peamisel mudelil.`,
      otherProviders: 'muud pakkujad',
      setDefault: 'Määra vaikeväärtuseks',
      addPreset: 'Lisa eelnev seadistus',
      addReference: 'Lisa võrdlusmudel',
      aggregator: 'Agregaator'
    },
    providers: {
      connectAccount: 'Ühenda konto',
      haveApiKey: 'Kas teil on hoopis API võti?',
      intro:
        'Logi sisse tellimusega — API võtit pole vaja kopeerida. OpenAmer käivitab brauseris sisselogimise sinu eest, otse rakenduses.',
      connected: 'Ühendatud',
      collapse: 'Ahenda',
      connectAnother: 'Ühenda veel teenusepakkuja',
      otherProviders: 'Muud teenusepakkujad',
      disconnect: 'Ühenda lahti',
      disconnectInTerminal: 'Ühenda lahti (käivitab eemalduskäsu terminalis)',
      removeConfirm: provider => `Eemalda ${provider}?`,
      removeExternalGeneric: provider => `${provider} hallatakse eraldi CLI kaudu — eemalda see sealt.`,
      removeKeyManaged: provider => `${provider} on seadistatud API võtme abil. Eemalda see API võtmetest.`,
      removeTerminalConfirm: (provider, command) =>
        `Ühenda lahti ${provider}? See käivitab terminalis käsu "${command}", et eemaldada volimendus.`,
      removeTerminalRunning: provider => `Käivitatakse ${provider} lahtiühendamine terminalis…`,
      removedTitle: 'Konto eemaldatud',
      removedMessage: provider => `${provider} eemaldati.`,
      failedRemove: provider => `${provider} eemaldamine ebaõnnestus`,
      noProviderKeys: 'Teenusepakkujate API-võtmeid pole saadaval.',
      searchKeys: 'Otsi teenusepakkujaid…',
      noKeysMatch: 'Otsinguga ei ühti ükski teenusepakkuj.',
      localEndpoint: {
        title: 'Kohalik / kohandatud lõpp-punkt',
        description: 'Suunake OpenAmer mis tahes OpenAI-ga ühilduva lõpp-punkti (Zyphra, vLLM, llama.cpp, Ollama jne).'
      },
      loading: 'Teenusepakkujate laadimine...'
    },
    sessions: {
      loading: 'Arhiveeritud sessioonide laadimine…',
      archivedTitle: 'Arhiveeritud sessioonid',
      archivedIntro:
        'Arhiveeritud vestlused on külgribalt peidetud, kuid nende kõik sõnumid säilivad. Arhiveerimiseks klõpsake külgribal olevat vestlust Ctrl/⌘-klõpsuga.',
      emptyArchivedTitle: 'Midagi pole arhiveeritud',
      emptyArchivedDesc: 'Arhiveerige vestlus, et see siin peidetud oleks.',
      unarchive: 'Taasta arhiivist',
      deletePermanently: 'Kustuta jäädavalt',
      messages: count => `${count} ${count === 1 ? 'sõnum' : 'sõnumid'}`,
      restored: 'Taastatud',
      deleteConfirm: title => `Kustutada "${title}" jäädavalt? Seda ei saa tagasi võtta.`,
      autoArchiveTitle: 'Vananenud vestluste automaatne arhiveerimine',
      autoArchiveDesc:
        'Arhiveerige automaatselt vestlused, mida te pole piksti puudutanud. Kleitud vestlusi ei arhiveerita ja midagi ei kustutata — arhiveeritud vestlused liiguvad lihtsalt siia.',
      autoArchiveDaysLabel: 'Arhiveeri pärast',
      autoArchiveDaysUnit: 'päeva tegevusetust',
      autoArchiveFailed: 'Automaatarhiveerimise uuendamine ebaõnnestus',
      defaultDirTitle: 'Projekti vaikekataloog',
      defaultDirDesc:
        'Uued seansid algavad selles kaustas, kui te ei vali teist. Jätke see määramata, et kasutada kodukataloogi.',
      defaultDirUpdated: 'Projekti vaikekataloog uuendatud — jõustumiseks alustage uut vestlust (Ctrl/⌘+N)',
      defaultsTo: label => `Vaikeväärtus on ${label}.`,
      change: 'Muuda',
      choose: 'Vali',
      clear: 'Tühjenda',
      notSet: 'Määramata',
      failedLoad: 'Arhiveeritud seansside laadimine ebaõnnestus',
      unarchiveFailed: 'Arhiivist eemaldamine ebaõnnestus',
      deleteFailed: 'Kustutamine ebaõnnestus',
      updateDirFailed: 'Vaikekataloogi uuendamine ebaõnnestus',
      clearDirFailed: 'Vaikekataloogi tühjendamine ebaõnnestus'
    },
    toolsets: {
      loadingConfig: 'Konfiguratsiooni laadimine',
      savedTitle: 'Tunnus salvestatud',
      savedMessage: key => `${key} uuendatud.`,
      removedTitle: 'Tunnus eemaldatud',
      removedMessage: key => `${key} eemaldatud.`,
      failedSave: key => `${key} salvestamine ebaõnnestus`,
      failedRemove: key => `${key} eemaldamine ebaõnnestus`,
      failedReveal: key => `${key} näitamine ebaõnnestus`,
      removeConfirm: key => `Eemaldada ${key} failist .env?`,
      set: 'Määratud',
      notSet: 'Määramata',
      selectedTitle: 'Pakkuja valitud',
      selectedMessage: provider => `${provider} on nüüd aktiivne.`,
      failedSelect: provider => `${provider} valimine ebaõnnestus`,
      failedLoad: 'Tööriistade seadistuse laadimine ebaõnnestus',
      noProviderOptions:
        'Sellel tööriistakomplektil pole pakkuja valikuid — lubage see ja see töötab teie praeguse seadistusega.',
      noProviders: 'Selle tööriistakomplekti jaoks pole praegu ühtegi pakkujat saadaval.',
      ready: 'Valmis',
      needsSignIn: 'Vajab sisselogimist',
      needsSetup: 'Vajab seadistamist',
      openamerIncluded: 'Sisaldub OpenAmeri tellimusega — aktiveerimiseks logige sisse OpenAmer Portalis.',
      openamerAuthNeededTitle: 'Logige sisse OpenAmer Portalis',
      openamerAuthNeededMessage: provider =>
        `${provider} on salvestatud, kuid ei aktiveeru enne, kui logite sisse OpenAmer Portalis.`,
      openamerAuthSignIn: 'Logi sisse',
      openamerAuthDoneTitle: 'OpenAmer Portal ühendatud',
      openamerAuthDoneMessage: 'Teie tellimuse taustarakendused on nüüd aktiivsed.',
      openamerAuthFailed: 'OpenAmer Portalisse sisselogimine ei lõppenud',
      noApiKeyRequired: 'API-võtit pole vaja.',
      postSetupHint: step =>
        `See taustarakendus vajab ühekordset paigaldust (${step}). Töötab selles arvutis — võib võtta paar minutit.`,
      postSetupInstalledHint: 'Paigaldatud. Käivitage seadistamine uuesti ainult siis, kui midagi on katki.',
      postSetupRun: 'Käivita seadistamine',
      postSetupRerun: 'Käivita seadistamine uuesti',
      postSetupInstalled: 'Paigaldatud',
      postSetupRunning: 'Paigaldamine…',
      postSetupStarting: 'Käivitamine…',
      postSetupCompleteTitle: 'Seadistus valmis',
      postSetupCompleteMessage: step => `${step} on paigaldatud.`,
      postSetupErrorTitle: 'Seadistus lõppes vigadega',
      postSetupErrorMessage: step => `Kontrolli ${step} logi.`,
      postSetupFailed: step => `${step} seadistuse käivitamine ebaõnnestus`,
      webSearchActive: backend => `Otsing: ${backend}`,
      webExtractActive: backend => `Ekstraktimine: ${backend}`,
      webCapabilityUnset: 'pole määratud',
      webUseForSearch: 'Kasuta otsinguks',
      webUseForExtract: 'Kasuta ekstraktimiseks',
      webUsedForSearch: 'Otsingu taustaprogramm',
      webUsedForExtract: 'Ekstraktimise taustaprogramm',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} haldab nüüd veebi ${capability}.`,
      failedSelectCapability: provider => `${provider} määramine ebaõnnestus`,
      loadingModels: 'Mudelikataloogi laadimine…',
      modelSectionTitle: 'Mudel',
      modelCount: count => `${count} ${count === 1 ? 'mudel' : 'mudelid'}`,
      modelInUse: 'Kasutusel',
      modelDefault: 'vaikimisi',
      modelInactiveHint: 'Mudeli muutmiseks vali esmalt see taustaprogramm.',
      modelSelectedTitle: 'Mudel valitud',
      modelSelectedMessage: model => `${model} kehtib uutele sessioonidele.`,
      failedSelectModel: model => `${model} valimine ebaõnnestus`,
      terminalBackend: {
        sectionTitle: 'Täitmise taustaprogramm',
        loading: 'Täitmise taustaprogrammide kontrollimine…',
        failedLoad: 'Terminali taustarakendusi ei õnnestunud laadida',
        ready: 'Valmis',
        needsSetup: 'Vajab seadistamist',
        unavailable: 'Pole saadaval',
        inUse: 'Kasutusel',
        selectedTitle: 'Taustarakendus valitud',
        selectedMessage: backend => `Terminalikäsud käivitatakse nüüd ${backend} kaudu. Kehtib uutele sessioonidele.`,
        failedSelect: backend => `${backend} valimine ebaõnnestus`,
        needsSetupHint: 'Saad selle taustarakenduse kohe valida — käsud ebaõnnestuvad, kuni seadistamine on lõpetatud.'
      }
    },
    customEndpoints: {
      title: 'Kohandatud lõpp-punktid',
      delete: 'Kustuta lõpp-punkt',
      emptyTitle: 'Kohandatud lõpp-punkte pole',
      emptyDesc: 'Lisa allpool OpenAI-ga ühilduv lõpp-punkt.',
      providerId: 'Pakkuja ID',
      endpointUrl: 'Lõpp-punkti URL',
      defaultModel: 'Vaikimisi mudel',
      apiKey: 'API-võti',
      useForNewChats: 'Kasuta uutes vestlustes',
      discover: 'Avasta mudelid',
      newEndpoint: 'Uus lõpp-punkt'
    },
    computerUse: {
      checking: 'Arvuti kasutamise oleku kontrollimine…',
      installHint: 'Paigaldage allpool cua-driveri taustaprogramm, et seda masinat juhtida.',
      screenRecording: 'Ekraanisalvestus',
      driverHealth: 'Draiveri seisund',
      ready: 'Arvuti kasutamine on valmis. Paluge agendil rakendus jäädvustada ja selles klõpsata.'
    },
    uninstall: {
      dangerZone: 'Ohtlik tsoon',
      confirm: 'Kinnita desinstallimine',
      action: 'Desinstalli OpenAmer',
      guiTitle: 'Desinstalli ainult vestlus-GUI',
      guiDesc: 'Eemalda see töölauarakendus. OpenAmer agent, teie konfiguratsioon ja vestlused jäävad alles.',
      guiConsequence: 'töölaua vestlus-GUI (see rakendus ja selle andmed)',
      liteTitle: 'Desinstalli GUI + agent, jäta minu andmed alles',
      liteDesc:
        'Eemalda rakendus ja OpenAmer agent, kuid jäta konfiguratsioon, vestlused ja saladused tulevaseks uuesti installimiseks alles.',
      liteConsequence: 'vestlus-GUI ja OpenAmer agent (konfiguratsioon, vestlused ja saladused jäävad alles)',
      fullTitle: 'Desinstalli kõik',
      fullDesc:
        'Eemalda rakendus, agent ja kõik kasutajaandmed – konfiguratsioon, vestlused, ajastatud tööd, saladused, logid.',
      fullConsequence:
        'KÕIK – vestlus-GUI, OpenAmer agent ning kogu teie konfiguratsioon, vestlused, saladused ja logid'
    },
    billingUi: {
      threshold: 'Lävend',
      thresholdAria: 'Automaatse täitmise lävend',
      reloadTo: 'Laadi uuesti, et',
      reloadToAria: 'Automaatse täienduse sihtsumma',
      turnOffQuestion: 'Kas lülitada automaatne täiendamine välja?',
      turnOff: 'Lülita välja',
      disable: 'Keela',
      openVerification: 'Ava kinnitusleht',
      dismiss: 'Sulge',
      waiting: 'Kinnituslingi ootamine…',
      verifyToContinue: 'Kinnita jätkamiseks',
      openPortal: 'Ava portaal',
      currentPlan: 'Praegune plaan',
      scheduled: 'Ajastatud',
      downgrade: 'Alanda',
      backToBilling: 'Tagasi arveldamise juurde',
      plans: 'Plaanid',
      noPlans: 'Praegu pole ühtegi vahetatavat plaani saadaval.',
      tryAgain: 'Proovi uuesti'
    },
    memoryProvider: {
      loadFailed: error => `Mäluteenuse pakkuja seadete laadimine ebaõnnestus: ${error}`,
      retry: 'Proovi uuesti',
      loading: 'Mäluteenuse pakkuja seadete laadimine...',
      settingsTitle: label => `${label} seaded`,
      pillSet: label => `${label} seatud`,
      pillUnset: label => `${label} pole seatud`,
      fullConfig: 'Täielik konfiguratsioon…'
    }
  },
  skills: {
    tabSkills: 'Oskused',
    tabToolsets: 'Tööriistad',
    tabMcp: 'MCP',
    tabHub: 'Sirvi Hubi',
    all: 'Kõik',
    searchSkills: 'Otsi oskusi...',
    searchToolsets: 'Otsi tööriistu...',
    refresh: 'Värskenda oskusi',
    refreshing: 'Oskuste värskendamine',
    loading: 'Võimaluste laadimine...',
    noSkillsTitle: 'Oskusi ei leitud',
    noSkillsDesc: 'Proovi laiemat otsingut või teist kategooriat.',
    noToolsetsTitle: 'Tööriistakomplekte ei leitud',
    noToolsetsDesc: 'Proovi laiemat otsingupäringut.',
    noDescription: 'Kirjeldus puudub.',
    configured: 'Seadistatud',
    needsKeys: 'Vajab võtmeid',
    visionModelHint:
      'Vision kasutab sinu abimudeli konfiguratsiooni — pilditõimeline mudel valitakse seal, mitte siin teenusepakkaja kohta.',
    visionModelLink: 'Valige nägemismudel Seaded → Mudelid',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} tööriistekompletid aktiveeritud`,
    configureToolset: label => `Konfigureeri ${label}`,
    toggleToolset: label => `Lülita ${label} tööriistekompletti`,
    skillsLoadFailed: 'Õpetuste laadimine ebaõnnestus',
    toolsetsRefreshFailed: 'Tööriistekomplettide värskendamine ebaõnnestus',
    skillEnabled: 'Õpetus aktiveeritud',
    skillDisabled: 'Õpetus deaktiveeritud',
    toolsetEnabled: 'Tööriistekomplekt aktiveeritud',
    toolsetDisabled: 'Tööriistekomplekt deaktiveeritud',
    appliesToNewSessions: name => `${name} kehtib uutete sessionide kohta.`,
    failedToUpdate: name => `${name} uuendamine ebaõnnestus`,
    sortMostUsed: 'Kõige kasutatiamd',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Kõige kasutatiamd',
    sortLeastUsedAsc: '↑ Vähem kasutatiamd',
    enableAll: 'Aktiveeri kõik',
    disableAll: 'Deaktiveeri kõik',
    disableUnused: 'Deaktiveeri kasutamata',
    bulkUpdated: count => `Uuendatud ${count} ${count === 1 ? 'üksus' : 'üksused'} uuteteks seansiideks.`,
    bulkNoChange: 'Midagi muuta ei ole.',
    usageCount: count => `kasutatud ${count}×`,
    provenance: {
      agent: 'Õpitud',
      bundled: 'Sisseehitatud',
      hub: 'Keskus'
    },
    emptyNoneFound: noun => `${noun} ei leitud`,
    emptyNothingMatches: query => `Midagi ei vasta „${query}“.`,
    emptyNoneAvailable: noun => `${noun} pole veel saadaval.`,
    changesApplyNewSessions: 'Muudatused rakenduvad uutele sessioonidele.',
    skillUpdated: 'Oskus uuendatud',
    edit: 'Muuda',
    archive: 'Arhiveeri',
    skillArchivedTitle: 'Oskus arhiveeritud',
    skillArchivedMessage: 'Taastatav openamer curator restore kaudu.',
    hub: {
      searchPlaceholder: 'Otsi oskuste keskusest',
      search: 'Otsi',
      searching: 'Otsitakse...',
      connectingHubs: 'Ühendatakse oskuste keskustega...',
      connectedHubs: 'Ühendatud keskused:',
      featured: 'Esiletõstetud oskused',
      landingHint:
        'Otsi keskusest, et vaadata installitavaid oskusi ametlikust indeksist, GitHubist ja kogukonna allikatest.',
      noResults: 'Keskuses ei leitud sobivaid oskuseid.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'tulemus' : 'tulemused'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Aegunud: ${sources}`,
      installed: 'Paigaldatud',
      install: 'Paigalda',
      installing: 'Paigaldatakse...',
      uninstall: 'Desinstalli',
      uninstalling: 'Desinstallimine...',
      updateAll: 'Uuendus paigaldatud',
      updating: 'Uuendamine...',
      preview: 'Eelvaade',
      scan: 'Skaneeri',
      scanning: 'Skaneerimine...',
      close: 'Sulge',
      files: 'Failid',
      noReadme: 'Sellel oskusel ei ole SKILL.md eelvaadet.',
      trust: {
        builtin: 'sisseehitatud',
        trusted: 'usaldusväärne',
        community: 'kogukond'
      },
      verdictSafe: 'Ohutu',
      verdictCaution: 'Ettevaatust',
      verdictDangerous: 'Ohtlik',
      policyAllow: 'Paigaldamine lubatud',
      policyAsk: 'Vaata enne paigaldamist üle',
      policyBlock: 'Paigaldamine on poliitikaga blokeeritud',
      findings: count => `${count} ${count === 1 ? 'leid' : 'leiud'}`,
      noFindings: 'Turvaprobleeme ei leitud.',
      installStarted: name => `Paigaldamine ${name}...`,
      uninstallStarted: name => `Desinstallimine ${name}...`,
      updateStarted: 'Paigaldatud oskuste uuendamine...',
      actionFailed: 'Oskuse toiming ebaõnnestus',
      actionLog: 'Toimingute logi',
      loadFailed: 'Oskuste keskuse laadimine ebaõnnestus',
      previewFailed: 'Oskuste eelvaate laadimine ebaõnnestus',
      scanFailed: 'Turvaskaneerimine ebaõnnestus',
      searchFailed: 'Keskuse otsing ebaõnnestus'
    },
    tabPlugins: 'Plugid',
    searchPlugins: 'Otsi pluginaid...',
    pluginsCount: n => `${n} pluginat`,
    pluginsEmptyTitle: 'Pluginaid ei leitud',
    pluginsEmptyDesc:
      'Installi üksne Git-repositooriumist ülal — agendi plugid jäävad inaktiivseks, kuni need on aktiveeritud.',
    pluginsNoMatch: 'Ükski plugin ei vasta otsingule',
    pluginsLoadFailed: 'Pluginaid ei õnnestunud laadida',
    pluginsInstall: 'Paigalda',
    pluginsInstallOk: name => `Plugin "${name}" on installitud`,
    pluginsInstallFailed: 'Installimine ebaõnnestus',
    pluginsInstallPlaceholder: 'omanik/repo või https://github.com/omanik/repo',
    pluginsRescan: 'Skanni uuesti',
    pluginsRescanFailed: 'Uue skanneerimise katse ebaõnnestus',
    pluginsStatusDisabled: 'väljalülitatud',
    pluginsStatusEnabled: 'sisse lülitatud',
    pluginsSearchFailed: 'GitHubi otsing ebaõnnestus',
    pluginsDiscoverAction: query => `Otsi GitHubist "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin märgisega hoidlat "${query}" jaoks`,
    pluginsDiscoverEmpty: query =>
      `GitHubist ei leitud midagi "${query}" kohta — otsing leiab ainult repositooriumid, millel on teema openamer-plugin, ning autentimata GitHubi otsingul on kiirusepiirangud. Installi selle asemel täpne omanik/repo ülal.`,
    pluginsStatusInactive: 'inaktiivne',
    pluginsToggleFailed: 'Plugina olekku ei õnnestunud muuta'
  },
  starmap: {
    title: 'Mälugraaf',
    subtitle: (nodes, clusters) => `${nodes} oskust ${clusters} kategoorias`,
    close: 'Sulge mälugraaf',
    refresh: 'Värskenda',
    memory: 'Mälu',
    filterAll: 'Kõik',
    filterUsed: 'Kasutatud',
    filterLearned: 'Õpitud',
    viewGraph: 'Graaf',
    loadFailed: 'Mälugraafi ei saanud laadida',
    loading: 'Laadimine…',
    emptyTitle: 'Veel pole midagi õpitud',
    emptyDesc: 'Kui OpenAmer loob sinu töö jaoks oskusi ja mälestusi, ilmuvad need siia.',
    share: 'Jaga kaarti',
    shareHint:
      'Kopeeri kood selle kaardi jagamiseks või kleebi kood laadimiseks. See sisaldab ainult paigutust, mitte sinu mälu- ega oskuseteksti.',
    shareTitle: 'Impordi / ekspordi kaart',
    sharePlaceholder: 'Kleebi kaardikood…',
    copy: 'Kopeeri kaardikood',
    copied: 'Kopeeritud!',
    importMap: 'Impordi kaart',
    importBtn: 'Laadi',
    importEmpty: 'Kleebi kaardikood selle laadimiseks.',
    importSuccess: nodes => `Laaditud kaart koos ${nodes} ${nodes === 1 ? 'sõlm' : 'sõlmed'}.`,
    importedBadge: 'imporditud kaart',
    resetToMine: 'Tagasi minu kaardile'
  },
  agents: {
    close: 'Sulge agendid',
    title: 'Loo puu',
    subtitle: 'Praeguse käigu alamagentide reaalajas tegevus.',
    emptyTitle: 'Reaalajas alamagente pole',
    emptyDesc: 'Kui käik delegeerib töö, edastavad alamagendid oma edenemise siia.',
    running: 'Töötab',
    failed: 'Ebaõnnestus',
    done: 'Valmis',
    streaming: 'Voogedastus',
    files: 'Failid',
    moreFiles: count => `+${count} faili veel`,
    delegation: index => `Delegeerimine ${index}`,
    workers: count => `${count} töötajat`,
    workersActive: count => `${count} aktiivset`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agendid'}`,
    activeCount: count => `${count} aktiivset`,
    failedCount: count => `${count} ebaõnnestunud`,
    toolsCount: count => `${count} tööriista`,
    filesCount: count => `${count} faili`,
    updatedAgo: age => `uuendatud ${age}`,
    ageNow: 'praegu',
    ageSeconds: seconds => `${seconds}s tagasi`,
    ageMinutes: minutes => `${minutes}min tagasi`,
    ageHours: hours => `${hours}t tagasi`,
    ageDays: days => `${days}p tagasi`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokenit`
  },
  commandCenter: {
    close: 'Sulge käsukeskus',
    paletteTitle: 'Käsupalett',
    back: 'Tagasi',
    searchPlaceholder: 'Otsi sessioone, vaateid ja toiminguid',
    goTo: 'Mine',
    goToSession: 'Mine sessiooni',
    branches: 'Harud',
    commands: 'Käsud',
    startInBranch: branch => `Uus vestlus asukohas ${branch}`,
    commandCenter: 'Käsukeskus',
    appearance: 'Välimus',
    settings: 'Seaded',
    changeTheme: 'Muuda teemat',
    changeColorMode: 'Muuda värvirežiimi…',
    pets: {
      title: 'Lemmikloomad',
      placeholder: 'Otsi lemmikloomi…',
      loading: 'Laadin petdex galeriid…',
      error: 'Ei õnnestunud jõuda petdex galeriini.',
      staleBackend:
        'Lemmikloomade kasutamiseks taaskäivita OpenAmer — taustaprogramm on sellest funktsioonist varasem.',
      empty: 'Sobivaid lemmikloomi pole.',
      turnOff: 'Lülita välja',
      turnOn: 'Lülita sisse',
      installed: 'Paigaldatud',
      generatedTag: 'Genereeritud',
      adoptFailed: 'Seda lemmiklooma ei õnnestunud adopteerida.',
      toggleFailed: 'Lemmiklooma ei õnnestunud ümber lülitada.',
      noneAvailable: 'Ühtegi lemmiklooma pole saadaval — vali allpool üks, et paigaldada.'
    },
    generatePet: {
      title: 'Genereeri lemmikloom',
      placeholder: 'Kirjelda genereeritavat lemmiklooma…',
      promptHint: 'Sisesta kirjeldus ja vajuta Enter, et koostada neli välimust.',
      readyHint: 'Vajuta Enter, et koostada kirjelduse põhjal neli välimust.',
      generate: 'Genereeri',
      generating: 'Genereerimine…',
      retry: 'Proovi uuesti',
      hatch: 'Kooru',
      spawning: 'Sündimas…',
      hatching: 'Sinu lemmikloom koorub…',
      hatchingSub: 'Äratame selle ellu…',
      hatched: 'Koorus!',
      hatchRow: (_state, done, total) => `Visandan kaadrit ${done} / ${total}…`,
      hatchComposing: 'Paneme selle kokku…',
      hatchSaving: 'Peaaegu valmis…',
      namePlaceholder: 'Anna lemmikloomale nimi',
      staleBackend: 'Uuenda OpenAmer, et lemmikloomi genereerida.',
      backgroundHint: 'Võid selle sulgeda — OpenAmer teavitab, kui valmis saab.',
      slowProviderHint: 'See võib võtta mitu minutit',
      remix: 'Remiks',
      remixConfirmTitle: 'Kas remiksida seda välimust?',
      remixConfirmBody: 'See loob selle põhjal uue mustandikogumi. See võib võtta mitu minutit.',
      genericError: 'Genereerimine ebaõnnestus — proovi uuesti või vali soovitus.',
      referenceImageTooLarge: 'Viitepilt on liiga suur. Kasuta pilti, mis on alla 16 MB.',
      referenceImageInvalid: 'Seda viitepilti ei õnnestunud lugeda. Proovi PNG-, JPG-, WebP- või GIF-faili.',
      adopt: 'Võta kasutusele',
      startOver: 'Alusta uuesti'
    },
    installTheme: {
      title: 'Paigalda teema…',
      pageTitle: 'Paigalda teema',
      placeholder: "Otsi VS Code Marketplace'ist...",
      loading: "Marketplace'i otsimine...",
      error: "Marketplace'iga ei õnnestunud ühendust saada.",
      empty: 'Sobivaid teemasid ei leitud.',
      install: 'Paigalda',
      installing: 'Paigaldamine...',
      installed: 'Paigaldatud',
      installs: count => `${count} paigaldust`
    },
    settingsFields: 'Seadete väljad',
    mcpServers: 'MCP serverid',
    archivedChats: 'Arhiveeritud vestlused',
    sections: {
      maintenance: 'Hooldus',
      sessions: 'Seansid',
      system: 'Süsteem',
      usage: 'Kasutus'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, varukoopiad, kuraator ja mäluandmed',
      sessions: 'Otsi ja halda sessioone',
      system: 'Olek, logid ja süsteemitoimingud',
      usage: 'Tokenite, kulude ja oskuste aktiivsus ajas'
    },
    nav: {
      newChat: {
        title: 'Uus sessioon',
        detail: 'Alusta uut sessiooni'
      },
      settings: {
        title: 'Seaded',
        detail: 'Seadista OpenAmeri töölauarakendus'
      },
      skills: {
        title: 'Võimalused',
        detail: 'Oskused, tööriistad ja MCP-serverid'
      },
      messaging: {
        title: 'Sõnumside',
        detail: 'Seadista Telegram, Slack, Discord ja muu'
      },
      artifacts: {
        title: 'Artefaktid',
        detail: 'Sirvi loodud väljundeid'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessioonide paneel',
        detail: 'Otsi, kinnita ja halda sessioone'
      },
      system: {
        title: 'Süsteemipaneel',
        detail: 'Lüüsi olek, logid, taaskäivitus/värskendus'
      },
      usage: {
        title: 'Kasutusepaneel',
        detail: 'Tokenite, kulude ja oskuste aktiivsus'
      }
    },
    providerNavigate: 'Navigeeri',
    providerSessions: 'Sessioonid',
    refresh: 'Värskenda',
    refreshing: 'Värskendamine...',
    noResults: 'Sobivaid tulemusi ei leitud.',
    pinSession: 'Kinnita sessioon',
    unpinSession: 'Tühista sessiooni kinnitamine',
    exportSession: 'Ekspordi sessioon',
    deleteSession: 'Kustuta sessioon',
    noSessions: 'Sessioone veel pole.',
    gatewayRunning: 'Sõnumilüüs töötab',
    gatewayStopped: 'Sõnumilüüs peatatud',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiivsed sessioonid ${count}`,
    restartGateway: 'Taaskäivita lüüs',
    gatewayRestartFailed: 'Lüüsi taaskäivitamine ebaõnnestus.',
    updateOpenAmer: 'Uuenda OpenAmer',
    actionRunning: 'töötab',
    actionDone: 'valmis',
    actionFailed: 'ebaõnnestus',
    actionStartedWaiting: 'Toiming alustatud, ootan olekut...',
    loadingStatus: 'Laadin olekut...',
    recentLogs: 'Viimased logid',
    noLogs: 'Logisid pole veel laaditud.',
    days: count => `${count} p`,
    statSessions: 'Sessioonid',
    statApiCalls: 'API-kutsed',
    statTokens: 'Tokenid sisse/välja',
    statCost: 'Hinnanguline kulu',
    actualCost: cost => `tegelik ${cost}`,
    loadingUsage: 'Laadin kasutust...',
    noUsage: period => `Viimase ${period} päeva jooksul kasutust pole.`,
    retry: 'Proovi uuesti',
    dailyTokens: 'Päevased tokenid',
    input: 'sisend',
    output: 'väljund',
    noDailyActivity: 'Päevast aktiivsust pole.',
    topModels: 'Parimad mudelid',
    noModelUsage: 'Mudelite kasutust veel pole.',
    topSkills: 'Parimad oskused',
    noSkillActivity: 'Oskuste aktiivsust veel pole.',
    actions: count => `${count} toimingut`,
    logFile: 'Logifail',
    logLevel: 'Tase',
    logSearchPlaceholder: 'Filtreeri logiridu...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Käivita doctor',
      doctorDesc: 'Kontrolli paigaldust, seadistust ja teenusepakkujaid',
      securityAudit: 'Turvaaudit',
      securityAuditDesc: 'Skaneeri seadistust ja oskusi riskantsete sätete suhtes',
      backup: 'Loo varukoopia',
      backupDesc: 'Pakenda seadistus, mälud, oskused ja sessioonid ZIP-i',
      debugShare: 'Jaga silumisinfot',
      debugShareDesc:
        'Laadi üles redigeeritud raport + logid, saa jagatavad lingid (kustub automaatselt 6 tunni pärast)',
      debugShareRunning: 'Laadin silumisraportit üles...',
      debugShareLinks: 'Jagamislingid',
      debugShareFailed: 'Jagamise tõrkeotsing ebaõnnestus',
      copyLink: 'Kopeeri link',
      linkCopied: 'Link kopeeritud',
      curator: 'Oskuste kuraator',
      curatorDesc: 'Taustakontroll, mis arhiveerib agendi loodud vananenud oskused',
      curatorPaused: 'Peatatud',
      curatorActive: 'Aktiivne',
      curatorDisabled: 'Keelatud',
      curatorLastRun: when => `Viimane käivitus ${when}`,
      curatorNeverRan: 'Pole kunagi käivitunud',
      pause: 'Peata',
      resume: 'Jätka',
      runNow: 'Käivita kohe',
      memoryData: 'Mäluandmed',
      memoryDataDesc: 'Sisseehitatud mälufailid, mis sisestatakse igasse sessiooni',
      memoryProvider: name => `Aktiivne pakkuja: ${name}`,
      builtinMemory: 'sisseehitatud',
      memoryFile: 'Agendi mälu (MEMORY.md)',
      userFile: 'Kasutajaprofiil (USER.md)',
      bytes: size => size,
      empty: 'tühi',
      resetMemory: 'Lähtesta mälu',
      resetUser: 'Lähtesta profiil',
      resetAll: 'Lähtesta mõlemad',
      resetConfirm: target => `Kustutada ${target}? Seda ei saa tagasi võtta.`,
      resetDone: files => `Kustutati ${files}.`,
      resetFailed: 'Mälu lähtestamine ebaõnnestus',
      actionStarted: name => `${name} käivitus — logi jälgimine...`,
      actionFailed: name => `${name} käivitamine ebaõnnestus`,
      running: 'Töötab...',
      viewLog: 'Toimingute logi'
    }
  },
  messaging: {
    search: 'Otsi sõnumside platvorme...',
    loading: 'Sõnumside platvormide laadimine...',
    loadFailed: 'Sõnumside platvormide laadimine ebaõnnestus',
    states: {
      connected: 'Ühendatud',
      connecting: 'Ühendamine',
      disabled: 'Keelatud',
      fatal: 'Viga',
      gateway_stopped: 'Sõnumside lüüs peatatud',
      not_configured: 'Vajab seadistamist',
      pending_restart: 'Vajab taaskäivitust',
      retrying: 'Proovin uuesti',
      startup_failed: 'Käivitamine ebaõnnestus'
    },
    unknown: 'Teadmata',
    hintPendingRestart: 'Selle muudatuse rakendamiseks taaskäivitage lüüs olekuribalt.',
    hintGatewayStopped: 'Ühendamiseks käivitage lüüs olekuribalt.',
    credentialsSet: 'Mandaadid seatud',
    needsSetup: 'Vajab seadistamist',
    gatewayStopped: 'Sõnumside lüüs peatatud',
    getCredentials: 'Hangi oma mandaadid',
    openSetupGuide: 'Ava seadistusjuhend',
    required: 'Nõutud',
    recommended: 'Soovitatav',
    advanced: count => `Täpsemad (${count})`,
    noTokenNeeded:
      'See platvorm ei vaja siin tokenit. Järgi ülalolevat seadistusjuhendit ja luba see seejärel allpool.',
    enabled: 'Lubatud',
    disabled: 'Keelatud',
    unsavedChanges: 'Salvestamata muudatused',
    saving: 'Salvestamine...',
    saveChanges: 'Salvesta muudatused',
    saved: 'Salvestatud',
    replaceValue: 'Asenda praegune väärtus',
    openDocs: 'Ava dokumentatsioon',
    clearField: key => `Tühjenda ${key}`,
    enableAria: name => `Luba ${name}`,
    disableAria: name => `Keela ${name}`,
    platformEnabled: name => `${name} lubatud`,
    platformDisabled: name => `${name} keelatud`,
    restartToApply: 'See muudatus jõustub pärast lüüsi taaskäivitamist.',
    setupSaved: name => `${name} seadistus salvestatud`,
    restartToReconnect: 'Uued mandaadid jõustuvad pärast lüüsi taaskäivitamist.',
    keyCleared: key => `${key} tühjendatud`,
    setupUpdated: name => `${name} seadistust värskendati.`,
    failedUpdate: name => `${name} värskendamine ebaõnnestus`,
    failedSave: name => `${name} salvestamine ebaõnnestus`,
    failedClear: key => `${key} tühjendamine ebaõnnestus`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Boti märgis',
        help: 'Loo bot @BotFatheri abil ja kleebi seejärel selle antud token.',
        placeholder: 'Kleebi Telegrami boti token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Lubatud Telegrami kasutaja ID-d',
        help: 'Soovitatav. Komaga eraldatud numbrilised ID-d @userinfobotist. Ilma selleta saab igaüks sinu botile DM-i saata.'
      },
      TELEGRAM_PROXY: {
        label: 'Puhverserveri URL',
        help: 'Vajalik ainult võrkudes, kus Telegram on blokeeritud.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Boti märgis',
        help: "Loo Discord Developer Portal'is rakendus, lisa bot ja kleebi seejärel selle token."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Lubatud Discordi kasutaja ID-d',
        help: 'Soovitatav. Komaga eraldatud Discordi kasutaja ID-d.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Vastuse stiil',
        help: 'esimene, kõik või väljas.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Luba kõigil Discordi kasutajatel',
        help: 'Ainult arenduseks. Kui true, võib igaüks botile DM-i saata ilma lubatud nimekirjata.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Kodukanali ID',
        help: 'Kanal, kuhu bot saadab proaktiivseid sõnumeid (cron-väljund, meeldetuletused).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Kodukanali nimi',
        help: 'Kodukanali kuvatav nimi logides ja olekuväljundis.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Luba kõigil iMessage'i kasutajatel",
        help: 'Kui true, jäta BlueBubblesi lubatud nimekiri vahele.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Luba kõigil Mattermosti kasutajatel'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kodukanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Luba kõigil QQ kasutajatel'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ kodukanal',
        help: 'Vaikekanal või -grupp croni saatmiseks.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ kodukanali nimi'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slacki boti märgis',
        help: 'Kasuta pärast Slacki rakenduse installimist boti tokenit jaotisest OAuth & Permissions.',
        placeholder: 'Kleebi Slacki boti token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slacki rakenduse token',
        help: "Kasuta Socket Mode'i jaoks nõutavat rakenduse taseme tokenit.",
        placeholder: 'Kleebi Slacki rakenduse token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Lubatud Slacki kasutaja-ID-d',
        help: 'Soovitatav. Slacki kasutaja-ID-d komadega eraldatult.'
      },
      MATTERMOST_URL: {
        label: 'Serveri URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Boti märgis'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Lubatud kasutaja-ID-d',
        help: 'Soovitatav. Mattermosti kasutaja-ID-d komadega eraldatult.'
      },
      MATRIX_HOMESERVER: {
        label: 'Koduserveri URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Juurdepääsutoken'
      },
      MATRIX_USER_ID: {
        label: 'Boti kasutaja-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Lubatud Matrixi kasutaja-ID-d',
        help: 'Soovitatav. Kasutaja-ID-d komadega eraldatult vormingus @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signali silla URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Töötava signal-cli REST-silla URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefoninumber',
        help: 'Sinu signal-cli sillaga registreeritud number.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Lubatud Signali kasutajad',
        help: 'Soovitatav. Komadega eraldatud Signali identifikaatorid.'
      },
      WHATSAPP_ENABLED: {
        label: 'Luba WhatsAppi sild',
        help: 'Määratakse automaatselt alloleva lülitiga. Ära muuda, kui sa ei tea, et seda vajad.'
      },
      WHATSAPP_MODE: {
        label: 'Silla režiim'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Lubatud WhatsAppi kasutajad',
        help: 'Soovitatav. Komadega eraldatud telefoninumbrid või WhatsAppi ID-d.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Otsi veebikonksusid...',
    loading: 'Veebikonksude laadimine...',
    loadFailed: 'Veebikonksude laadimine ebaõnnestus',
    subscriptions: (count: number) => `Tellimused (${count})`,
    hint: 'Tellimuste muudatused laaditakse kuumalt uuesti, kui vastuvõtja töötab. Keelatud tellimused lükkavad sissetulevad sündmused tagasi.',
    empty: 'Veebikonksu tellimusi veel pole.',
    disabledTitle: 'Veebikonksu vastuvõtja on keelatud',
    disabledBody:
      'Veebikonksud on omaette lüüsplatvorm. Luba need siin, et vastu võtta sissetulevaid HTTP-sündmusi; vestluskanalid on vajalikud ainult siis, kui tellimus edastab Telegrami, Discordi, Slacki või muusse kanalisse.',
    enable: 'Luba veebikonksud',
    enabling: 'Lubamine...',
    enabled: (name: string) => `Lubatud: "${name}"`,
    disabled: (name: string) => `Keelatud: "${name}"`,
    enableRow: 'Luba',
    disableRow: 'Keela',
    delete: 'Kustuta',
    deleting: 'Kustutan...',
    deleted: 'Webhook kustutatud',
    deleteTitle: 'Kustuta webhook',
    deleteDescPrefix: 'See eemaldab jäädavalt ',
    deleteDescSuffix: '. Seda ei saa tagasi võtta.',
    deleteFailed: (name: string) => `${name} kustutamine ebaõnnestus`,
    toggleFailed: (name: string) => `${name} uuendamine ebaõnnestus`,
    newSubscription: 'Uus tellimus',
    restarting: 'Lüüs taaskäivitub...',
    restartNeeded: 'Webhookid on lubatud, kuid lüüs tuleb enne vastuvõtja tööle hakkamist taaskäivitada.',
    restartGateway: 'Taaskäivita lüüs',
    restartingGateway: 'Taaskäivitan...',
    restartFailed: (detail: string) => `Lüüsi taaskäivitamine ebaõnnestus${detail}`,
    enabledRestarting: 'Webhookid lubatud; lüüs taaskäivitub...',
    all: '(kõik)',
    deliverOnly: 'ainult edastamine',
    createdTitle: 'Tellimus loodud',
    createdSecretHint: 'Kopeeri saladus kohe — seda näidatakse ainult üks kord.',
    webhookUrl: 'Veebikonksu URL',
    secretOnce: 'Saladus (näidatakse üks kord)',
    done: 'Valmis',
    fieldName: 'Nimi',
    fieldNamePlaceholder: 'nt github-push',
    fieldDescription: 'Kirjeldus',
    fieldDescriptionPlaceholder: 'Mida see webhook teeb (valikuline)',
    fieldEvents: 'Sündmused',
    fieldEventsPlaceholder: 'komadega eraldatud, jäta tühjaks kõigi jaoks',
    fieldSkills: 'Oskused',
    fieldSkillsPlaceholder: 'komadega eraldatud oskuste nimed (valikuline)',
    fieldDeliver: 'Sihtkoht',
    fieldDeliverOnly: 'Saada ainult andmed',
    fieldPrompt: 'Käsklus',
    fieldPromptPlaceholder: 'Juhised agendile, kui see webhook käivitub (valikuline)',
    nameRequired: 'Nimi on nõutav',
    create: 'Loo',
    creating: 'Loomine...',
    created: 'Loodud',
    createFailed: (detail: string) => `Loomine ebaõnnestus: ${detail}`,
    copy: 'Kopeeri',
    deliverOptions: {
      log: 'Logi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post',
      github_comment: 'GitHubi kommentaar'
    }
  },
  profiles: {
    close: 'Sulge profiilid',
    nameHint: 'Väiketähed, numbrid, sidekriipsud ja alakriipsud. Peab algama tähe või numbriga.',
    title: 'Profiilid',
    count: count => `${count} ${count === 1 ? 'profiil' : 'profiilid'}`,
    search: 'Otsi profiile...',
    loading: 'Profiilide laadimine...',
    newProfile: 'Uus profiil',
    allProfiles: 'Kõik profiilid',
    showAllProfiles: 'Näita kõiki profiile',
    switchToProfile: name => `Lülitu profiilile ${name}`,
    manageProfiles: 'Halda profiile…',
    actionsFor: name => `Toimingud: ${name}`,
    color: 'Värv…',
    colorFor: name => `Värv: ${name}`,
    setColor: color => `Määra värv: ${color}`,
    autoColor: 'Automaatne',
    noProfiles: 'Profiile veel pole.',
    selectPrompt: 'Vali profiil, et näha selle üksikasju.',
    refresh: 'Värskenda profiile',
    refreshing: 'Profiilide värskendamine',
    default: 'vaikimisi',
    skills: count => `${count} ${count === 1 ? 'oskus' : 'oskused'}`,
    env: 'keskkond',
    defaultBadge: 'Vaikimisi',
    rename: 'Nimeta ümber',
    renameMenu: 'Nimeta ümber…',
    editSoul: 'Muuda SOUL.md…',
    copySetup: 'Kopeeri seadistus',
    copying: 'Kopeerimine...',
    modelLabel: 'Mudel',
    skillsLabel: 'Oskused',
    notSet: 'Määramata',
    soulDesc: 'Selles profiilis sisalduvad süsteemiprompt ja persona juhised.',
    soulOptional: 'valikuline',
    soulPlaceholder: mode => `Selle profiili süsteemiprompt / persona.
Jäta tühjaks, et säilitada ${mode} vaikeväärtus.`,
    soulPlaceholderCloned: 'kloonitud',
    soulPlaceholderEmpty: 'tühi',
    unsavedChanges: 'Salvestamata muudatused',
    loadingSoul: 'SOUL.md laadimine...',
    emptySoul: 'Tühi SOUL.md — alusta persona kirjutamist...',
    saving: 'Salvestamine...',
    saveSoul: 'Salvesta SOUL.md',
    deleteTitle: 'Kas kustutada profiil?',
    deleteDescPrefix: 'See kustutab ',
    deleteDescMid: ' ja eemaldab selle ',
    deleteDescSuffix: ' kausta. Seda ei saa tagasi pöörata.',
    deleting: 'Kustutamine...',
    createDesc: 'Profiilid on sõltumatud OpenAmer keskkonnad: eraldi konfiguratsioon, oskused ja SOUL.md.',
    nameLabel: 'Nimi',
    cloneFrom: 'Kloonida alates',
    cloneFromNone: 'Puudub (tühi)',
    cloneFromDesc: 'Kopeerib konfiguratsiooni, oskused ja SOUL.md valitud lähteprofiilist.',
    cloneFromDefault: 'Kloonida vaikeprofiilist',
    cloneFromDefaultDesc: 'Kopeerib konfiguratsiooni, oskused ja SOUL.md sinu vaikeprofiilist.',
    invalidName: hint => `Vale nimi. ${hint}`,
    nameRequired: 'Nimi on nõutud.',
    creating: 'Loomine...',
    createAction: 'Loo profiil',
    renameTitle: 'Nimeta profiil ümber',
    renameDescPrefix: 'Ümbernimetamine uuendab profiili kataloogi ja kõiki wrapper-skripte asukohas ',
    renameDescSuffix: '.',
    newNameLabel: 'Uus nimi',
    renaming: 'Ümbernimetamine...',
    created: 'Profiil loodud',
    renamed: 'Profiil ümber nimetatud',
    deleted: 'Profiil kustutatud',
    setupCopied: 'Seadistuskäsk kopeeritud',
    soulSaved: 'SOUL.md salvestatud',
    failedLoad: 'Profiilide laadimine ebaõnnestus',
    failedDelete: 'Profiili kustutamine ebaõnnestus',
    failedCopy: 'Seadistuskäsu kopeerimine ebaõnnestus',
    failedLoadSoul: 'SOUL.md laadimine ebaõnnestus',
    failedSaveSoul: 'SOUL.md salvestamine ebaõnnestus',
    failedCreate: 'Profiili loomine ebaõnnestus',
    failedRename: 'Profiili ümbernimetamine ebaõnnestus'
  },
  cron: {
    close: 'Sulge cron',
    title: 'Ajastatud tööd',
    count: count => `${count} ${count === 1 ? 'töö' : 'tööd'}`,
    search: 'Otsi cron-töid...',
    loading: 'Cron-tööde laadimine...',
    states: {
      enabled: 'lubatud',
      scheduled: 'ajastatud',
      running: 'käib',
      paused: 'peatatud',
      disabled: 'välja lülitatud',
      error: 'viga',
      completed: 'lõpetatud'
    },
    deliveryLabels: {
      local: 'See arvuti',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post'
    },
    scheduleLabels: {
      daily: 'Igal päeval',
      weekdays: 'Tööpäevad',
      weekly: 'Igal nädalal',
      monthly: 'Igal kuul',
      hourly: 'Igal tunnil',
      'every-15-minutes': 'Iga 15 minutit',
      custom: 'Kohandatud'
    },
    scheduleHints: {
      daily: 'Igal päeval kell 9:00',
      weekdays: 'Esmaspäevast reidani kell 9:00',
      weekly: 'Igal esmaspäeval kell 9:00',
      monthly: 'Iga kuu esimesel päeval kell 9:00',
      hourly: 'Iga tunni alguses',
      'every-15-minutes': 'Iga 15 minutit',
      custom: 'Cron-sintaks või loomulik keel'
    },
    days: {
      '0': 'Pühapäev',
      '1': 'Esmaspäev',
      '2': 'Teisipäev',
      '3': 'Kolmapäev',
      '4': 'Neljapäev',
      '5': 'Reede',
      '6': 'Laupäev',
      '7': 'Pühapäev'
    },
    dayFallback: value => `päev ${value}`,
    everyDayAt: time => `Iga päev kell ${time}`,
    weekdaysAt: time => `Argipäeviti kell ${time}`,
    everyDayOfWeekAt: (day, time) => `Iga ${day} kell ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kord kuus ${dayOfMonth}. kuupäeval kell ${time}`,
    topOfHour: 'Iga tunni alguses',
    everyHourAt: minute => `Iga tund kell :${minute}`,
    newCron: 'Uus cron',
    emptyDescNew:
      'Ajasta viip käivituma cron-avaldise järgi. OpenAmer käivitab selle ja toimetab tulemused sinu valitud sihtkohta.',
    emptyDescSearch: 'Proovi laiemat otsingupäringut.',
    emptyTitleNew: 'Ajastatud töid veel pole',
    emptyTitleSearch: 'Vasteid pole',
    last: 'Viimane:',
    next: 'Järgmine:',
    noRuns: 'Käivitusi veel pole',
    manage: 'Halda',
    showRuns: 'Näita käivitusi',
    hideRuns: 'Peida käivitused',
    runHistory: 'Käivituste ajalugu',
    actionsFor: title => `${title} toimingud`,
    actionsTitle: 'Cron-töö toimingud',
    resume: 'Jätka croni',
    pause: 'Peata cron',
    resumeTitle: 'Jätka',
    pauseTitle: 'Peata',
    triggerNow: 'Käivita kohe',
    edit: 'Muuda croni',
    deleteTitle: 'Kustutada cron-töö?',
    deleteDescPrefix: 'See eemaldab ',
    deleteDescSuffix: ' jäädavalt. See lõpetab käivitumise kohe.',
    deleting: 'Kustutan...',
    resumed: 'Cron jätkatud',
    paused: 'Cron peatatud',
    triggered: 'Cron käivitatud',
    deleted: 'Cron kustutatud',
    created: 'Cron loodud',
    updated: 'Cron uuendatud',
    failedLoad: 'Cron-tööde laadimine ebaõnnestus',
    failedUpdate: 'Cron-töö uuendamine ebaõnnestus',
    failedTrigger: 'Cron-töö käivitamine ebaõnnestus',
    failedDelete: 'Cron-töö kustutamine ebaõnnestus',
    failedSave: 'Cron-töö salvestamine ebaõnnestus',
    editTitle: 'Muuda cron-tööd',
    createTitle: 'Uus cron-töö',
    editDesc: 'Uuenda ajakava, viipa või tarne sihtkohta. Muudatused rakenduvad järgmisel käivitamisel.',
    createDesc:
      'Ajasta viip automaatselt käivituma. Kasuta cron-süntaksit või loomulikku väljendit nagu "iga 15 minuti järel".',
    nameLabel: 'Nimi',
    namePlaceholder: 'Hommikune ülevaade',
    promptLabel: 'Viip',
    promptPlaceholder: 'Tee kokkuvõte minu lugemata Slacki lõimedest ja saada e-postiga 5 parimat...',
    frequencyLabel: 'Sagedus',
    deliverLabel: 'Saada sihtkohta',
    deliverNeedsHomeChannel: 'määra esmalt kodukanal',
    modelLabel: 'Mudel',
    modelDefault: 'Vaikimisi (globaalne mudel)',
    customScheduleLabel: 'Kohandatud ajakava',
    customPlaceholder: '0 9 * * * või tööpäeviti kell 9',
    customHint: 'Cron-avaldis või väljendid nagu "iga tund" või "tööpäeviti kell 9".',
    optional: 'Valikuline',
    promptRequired: 'Viip on nõutav.',
    promptScheduleRequired: 'Viip ja ajakava on nõutavad.',
    scheduleRequired: 'Ajakava on nõutav.',
    scriptOnlyEditHint: 'Ainult skriptiga töö (AI viipa pole). Töö ID:',
    saveChanges: 'Salvesta muudatused',
    createAction: 'Loo cron',
    tabs: {
      jobs: 'Tööd',
      blueprints: 'Mallid'
    },
    blueprints: {
      tab: 'Mallid',
      startFrom: 'Alusta alust',
      custom: 'Kohandatud',
      subtitle: 'Valmisautomatsioonid',
      dialogDesc: 'Täitke üksikasjad ja ajastage see.',
      scheduleIt: 'Ajasta',
      scheduling: 'Ajastamine...',
      scheduled: 'Mall ajastatud',
      loading: 'Mallide laadimine...',
      failedLoad: 'Mallide laadimine ebaõnnestus',
      emptyTitle: 'Malle pole saadaval',
      emptyDesc: 'Sellel backendil pole automatsioonimalle saadaval.'
    },
    runOk: 'OK',
    runFailed: 'Ebaõnnestus'
  },
  artifacts: {
    search: 'Otsi artefakte...',
    refresh: 'Uuenda artefakte',
    refreshing: 'Artefaktide uuendamine',
    indexing: 'Hiljutute sessioonide artefaktide indekseerimine',
    tabAll: 'Kõik',
    tabImages: 'Pildid',
    tabFiles: 'Failid',
    tabLinks: 'Lingid',
    noArtifactsTitle: 'Artefakte ei leitud',
    noArtifactsDesc: 'Genereeritud pildid ja failide väljundid kuvatakse siin, kui sessioonid neid loovad.',
    failedLoad: 'Artefaktide laadimine ebaõnnestus',
    openFailed: 'Avamine ebaõnnestus',
    itemsImage: 'pildid',
    itemsLink: 'lingid',
    itemsFile: 'failid',
    itemsGeneric: 'üksused',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Mine ${itemLabel} lehele ${page}`,
    colTitleLink: 'Lingi pealkiri',
    colTitleFile: 'Nimi',
    colTitleDefault: 'Pealkiri / nimi',
    colLocationLink: 'URL',
    colLocationFile: 'Tee',
    colLocationDefault: 'Asukoht',
    colSession: 'Sessioon',
    kindImage: 'pilt',
    kindFile: 'fail',
    kindLink: 'viide',
    chat: 'Vestlus',
    copyUrl: 'Kopeeri URL',
    copyPath: 'Kopeeri tee'
  },
  sidebar: {
    nav: {
      'new-session': 'Uus sessioon',
      skills: 'Võimalused',
      messaging: 'Sõnumid',
      artifacts: 'Artefaktid'
    },
    searchAria: 'Otsi sessioone',
    searchPlaceholder: 'Otsi sessioone…',
    clearSearch: 'Tühjenda otsing',
    noMatch: query => `Ei lekitud istundele “${query}”.`,
    results: 'Tulemused',
    pinned: 'Kinnitatud',
    sessions: 'Istud',
    cronJobs: 'Cron-tööd',
    groupAriaGrouped: 'Kuva istundid ühe listina',
    groupAriaUngrouped: 'Grupeer istundid tööruumi järgi',
    showProjects: 'Kuva projektid',
    showSessions: 'Kuva istundid',
    groupTitleGrouped: 'Lõpeta istundite grupeerimist',
    groupTitleUngrouped: 'Grupeer tööruumi järgi',
    allPinned: 'Kõik on kinnitatud. Lõpeta vestluse kinnitus, et näha seda viimasekordsetes.',
    shiftClickHint: 'Kinnita vestlus Shift-klõpsuga',
    noWorkspace: 'Kõigele puudub tööruum',
    noProject: 'Kõigele puudub projekt',
    projectEmpty: 'Istundeid veel pole',
    noSessions: 'Istundeid veel pole',
    projects: {
      sectionLabel: 'Projektid',
      newButton: 'Uus projekt',
      createTitle: 'Uus projekt',
      createDesc: 'Nimega tööruum ja lisa üks või mitu kausta.',
      renameTitle: 'Nime own projekti',
      addFolderTitle: 'Lisa kaust',
      namePlaceholder: 'nt Skunkworks',
      foldersLabel: 'Kaustad',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Millest see projekt räägib? (salvestatakse faili IDEA.md)',
      ideaGenerate: 'Loo idee',
      ideaGenerating: 'Genereerin…',
      ideaShuffle: 'Sega malle',
      noFolders: 'Kaustu pole veel lisatud.',
      addFolder: 'Lisa kaust',
      primaryBadge: 'peamine',
      removeFolder: 'Eemalda',
      create: 'Loo',
      menu: 'Projekti toimingud',
      menuRename: 'Nimeta ümber',
      menuAppearance: 'Välimus',
      noColor: 'Värvi pole',
      menuAddFolder: 'Lisa kaust',
      menuSetActive: 'Määra aktiivseks',
      menuDelete: 'Kustuta',
      reveal: 'Näita kaustas',
      copyPath: 'Kopeeri tee',
      removeFromSidebar: 'Peida külgribalt',
      createFailed: 'Projekti loomine ebaõnnestus',
      staleBackend:
        'Projektide loomiseks uuenda OpenAmeri taustaprogrammi — sinu taustaprogramm on sellest töölauarakendusest vanem (Seaded → Uuendused → Taustaprogramm).',
      deleteConfirm: 'See eemaldab salvestatud projekti OpenAmerist. Failid, git-hoidlad ja tööpuud jäävad puutumata.',
      startWork: 'Uus tööpuu',
      newWorktreeTitle: 'Uus tööpuu',
      newWorktreeDesc: 'Nimeta selle tööpuu haru.',
      branchPlaceholder: 'nt minu-funktsioon',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Otsi harusid…',
      baseBranchNone: 'Harusid ei leitud',
      startWorkFailed: 'Tööpuu loomine ebaõnnestus',
      convertBranch: 'Teisenda haru…',
      convertBranchTitle: 'Teisenda haru',
      convertBranchDesc: 'Ava juba väljaregistreeritud harud või loo vabale harule tööpuu.',
      convertBranchPlaceholder: 'Otsi harusid…',
      convertBranchInstead: 'Teisenda olemasolev haru',
      branchOpenExisting: 'ava',
      branchSwitchHome: 'vaheta avalehele',
      branchCreateWorktree: 'uus tööpuu',
      branchesLoading: 'Harude laadimine…',
      noBranches: 'Harusid ei leitud',
      removeWorktree: 'Eemalda tööpuu',
      removeWorktreeFailed: 'Tööpuu eemaldamine ebaõnnestus (kinnitamata muudatused?)',
      removeWorktreeConfirm:
        'Eemalda see gitist (kustutab tööpuu kataloogi; haru jääb alles) või peida rada külgribalt ja jäta tööpuu kettale.',
      removeWorktreeDirty:
        'Sellel tööpuul on kinnitamata muudatused. Eemalda see jõuga (hülgab need muudatused) või peida rada ja jäta see kettale.',
      forceRemove: 'Eemalda jõuga',
      enter: label => `Ava ${label}`,
      reorder: label => `Järjesta ümber ${label}`,
      toggle: label => `Lülita ${label} sessioonid`,
      back: 'Kõik projektid'
    },
    newSessionIn: label => `Uus sessioon ${label} sees`,
    showMoreIn: (count, label) => `Näita veel ${count} jaotises ${label}`,
    loading: 'Laadimine…',
    loadMore: 'Laadi rohkem',
    loadCount: step => `Laadi ${step} rohkem`,
    row: {
      pin: 'Kinnita',
      unpin: 'Eemalda kinnitus',
      copyId: 'Kopeeri ID',
      export: 'Ekspordi',
      branchFrom: 'Haru',
      rename: 'Nimeta ümber',
      archive: 'Arhiveeri',
      newWindow: 'Uus aken',
      hideTabBar: 'Peida vahekaardiriba',
      openInNewTab: 'Ava uuel vahekaardil',
      openInSplit: 'Ava lõhestatud vaates',
      copyIdFailed: 'Sessiooni ID kopeerimine ebaõnnestus',
      actionsFor: title => `Toimingud ${title} jaoks`,
      sessionActions: 'Sessiooni toimingud',
      sessionRunning: 'Sessioon töötab',
      needsInput: 'Vajab sinu sisendit',
      waitingForAnswer: 'Ootan sinu vastust',
      finishedUnread: 'Valmis — lugemata',
      backgroundRunning: 'Taustatöö käib',
      handoffOrigin: platform => `Edasi antud: ${platform}`,
      ownedByProfile: profile => `Profiil: ${profile}`,
      renamed: 'Ümber nimetatud',
      renameFailed: 'Ümbernimetamine ebaõnnestus',
      renameTitle: 'Nimeta sessioon ümber',
      renameDesc: 'Anna sellele vestlusele meeldejääv pealkiri. Tühjendamiseks jäta tühjaks.',
      untitledPlaceholder: 'Pealkirjata sessioon',
      untitledChat: id => `Vestlus ${id}`,
      ageNow: 'praegu',
      ageDay: 'p',
      ageHour: 't',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Täna varem',
      yesterday: 'Eile',
      thisWeek: 'Sel nädalal varem',
      lastWeek: 'Eelmisel nädalal',
      thisMonth: 'Sel kuul varem'
    }
  },
  composer: {
    message: 'Sõnum',
    wakingProfile: profile => `Äratan üles ${profile}…`,
    placeholderStarting: 'OpenAmer käivitub...',
    placeholderReconnecting: 'Ühendun uuesti OpenAmeriga…',
    placeholderFollowUp: 'Saada järelpärimine',
    newSessionPlaceholders: [
      'Mida me ehitame?',
      'Anna OpenAmerile ülesanne',
      'Mis sul mõttes on?',
      'Kirjelda, mida vajad',
      'Millega tegeleme?',
      'Küsi ükskõik mida',
      'Alusta eesmärgist'
    ],
    followUpPlaceholders: [
      'Saada järelküsimus',
      'Lisa rohkem konteksti',
      'Täpsusta päringut',
      'Mis järgmiseks?',
      'Jätka',
      'Mine kaugemale',
      'Kohanda või jätka'
    ],
    startVoice: 'Alusta häälvestlust',
    queueMessage: 'Pane sõnum järjekorda',
    steer: 'Suuna praegust käivitust',
    stop: 'Peata',
    send: 'Saada',
    speaking: 'Räägin',
    transcribing: 'Transkribeerin',
    thinking: 'Mõtlen',
    muted: 'Vaigistatud',
    listening: 'Kuulan',
    muteMic: 'Vaigista mikrofon',
    unmuteMic: 'Lülita mikrofon sisse',
    stopListening: 'Lõpeta kuulamine ja saada',
    stopShort: 'Peata',
    endConversation: 'Lõpeta häälvestlus',
    endShort: 'Lõpeta',
    stopDictation: 'Lõpeta dikteerimine',
    transcribingDictation: 'Dikteeringu transkribeerimine',
    voiceDictation: 'Häälne dikteerimine',
    speakReplies: 'Loe vastused häälega ette',
    stopSpeakingReplies: 'Lõpeta vastuste häälega ettelugemine',
    lookupLoading: 'Otsin…',
    lookupNoMatches: 'Vasteid pole.',
    lookupTry: 'Proovi',
    lookupOr: 'või',
    commonCommands: 'Levinud käsud',
    hotkeys: 'Kiirklahvid',
    helpFooter: 'avab täispaneeli · Backspace sulgeb',
    commandDescs: {
      '/help': 'kõigi käskude ja kiirklahvide loend',
      '/clear': 'alusta uut seanssi',
      '/resume': 'jätka varasemat seanssi',
      '/details': 'halda transkriptsiooni detailsustaset',
      '/copy': 'kopeeri valik või viimane assistendi sõnum',
      '/quit': 'välju openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'viita failidele, kaustadele, URL-idele, gitile',
      'composer.slash': 'kaldkriipsukäskude palett',
      'composer.help': 'see kiirspikker (kustuta sulgemiseks)',
      'composer.sendNewline': 'saada · Shift+Enter uue rea jaoks',
      'composer.sendQueued': 'saada järgmine järjekorras olev voor',
      'keybinds.openPanel': 'kõik kiirklahvid',
      'composer.cancel': 'sulge hüpikaken · tühista käivitamine',
      'composer.history': 'vaheta hüpikakent / ajalugu'
    },
    attachUrlTitle: 'Lisa URL',
    attachUrlDesc: 'OpenAmer laadib lehe ja lisab selle käesoleva vooru kontekstiks.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Lisa täielik URL, nt ',
    attach: 'Lisa',
    queued: count => `${count} Järjekorras`,
    queuedPaused: count => `${count} Järjekorras — peatatud`,
    attachmentOnly: 'Ainult manusega voor',
    emptyTurn: 'Tühi voor',
    attachments: count => `${count} ${count === 1 ? 'manus' : 'manused'}`,
    editingInComposer: 'Muutmine koostajas',
    editingQueuedInComposer: 'Järjekorras oleva vooru muutmine koostajas',
    queueEdit: 'Muuda',
    queueSendNext: 'Järgmine',
    queueSend: 'Saada',
    queueDelete: 'Kustuta',
    queueResume: 'Jätka',
    queueResumeTip: 'Peatatud nupuga Peata — jätka järjekorras olevate voorude saatmist',
    queueStuckTitle: 'Järjekorras olev sõnum jäi saatmata',
    queueStuckBody:
      'Järjekorras oleva vooru saatmine ebaõnnestus korduvalt. See on endiselt järjekorras — proovi uuesti saata.',
    previewUnavailable: 'Eelvaade pole saadaval',
    previewLabel: label => `Eelvaade ${label}`,
    couldNotPreview: label => `Ei saa ${label} eelvaadata`,
    removeAttachment: label => `Eemalda ${label}`,
    dictating: 'Dikteerimine',
    preparingAudio: 'Heli ettevalmistamine',
    speakingResponse: 'Vastuse lugemine',
    readingAloud: 'Valjusti lugemine',
    themeSuggestions: 'Töölaua teemasoovitused',
    noMatchingThemes: 'Sobivaid teemasid pole.',
    themeTryPre: 'Proovi ',
    themeTryPost: '.',
    attachLabel: 'Manusta',
    files: 'Failid…',
    folder: 'Kaust…',
    images: 'Pildid…',
    pasteImage: 'Kleebi pilt',
    url: 'URL…',
    promptSnippets: 'Viipade katked…',
    tipPre: 'Vihje: kirjuta ',
    tipPost: ' failidele reas viitamiseks.',
    snippetsTitle: 'Viipade katked',
    snippetsDesc: 'Vali algviip, et see koostajasse lisada.',
    dropFiles: 'Lohista failid manustamiseks',
    dropSession: 'Lohista, et see vestlus linkida',
    snippets: {
      codeReview: {
        label: 'Koodiülevaatus',
        description:
          'Auditeeri praegust muudatust regressioonide, välja jäänud erijuhtude ja puuduvate testide suhtes.',
        text: 'Palun kontrolli seda vigade, regressioonide ja puuduvate testide suhtes.'
      },
      implementationPlan: {
        label: 'Rakenduskava',
        description: 'Kirjelda lähenemist enne koodi muutmist, et muudatuste vaade püsiks fokuseeritud.',
        text: 'Palun tee enne koodi muutmist lühike rakenduskava.'
      },
      explainThis: {
        label: 'Selgita seda',
        description: 'Selgita, kuidas valitud kood töötab, ja viita võtmefailidele.',
        text: 'Palun selgita, kuidas see töötab, ja osuta võtmefailidele.'
      }
    },
    promptLab: {
      title: 'Viipade labor',
      description: 'Otsi, sirvi teemade kaupa või salvesta oma viibid.',
      searchPlaceholder: 'Leia viibid',
      saved: 'Salvestatud viibid',
      savedEmpty: 'Salvestatud viipu veel pole',
      topicsTitle: 'Teemad',
      showLess: 'Näita vähem',
      showMore: 'Näita rohkem',
      filterAll: 'Kõik',
      filterCore: 'OpenAmer',
      filterOwn: 'Minu omad',
      empty: 'Sobivaid viipu pole',
      emptyHint: 'Vali teine teema või tühjenda otsing.',
      newPrompt: 'Uus viip',
      newPromptTitle: 'Pealkiri',
      newPromptBody: 'Viiba tekst [kohatäidetega]',
      savePrompt: 'Salvesta viip',
      cancelPrompt: 'Tühista',
      bookmark: 'Lisa viip järjehoidjatesse',
      unsavePrompt: 'Eemalda järjehoidja',
      removePrompt: 'Kustuta viip',
      suggestedByCore: 'Soovitas OpenAmer',
      createdByYou: 'Sinu loodud',
      insertHint: 'viibal klõpsamine lisab selle sisestusväljale',
      topics: {
        analyze: 'Analüüsi',
        ask: 'Küsi',
        assist: 'Abista',
        followUp: 'Järelkontroll',
        code: 'Kood',
        create: 'Loo',
        edit: 'Muuda',
        learn: 'Õpi',
        optimize: 'Optimeeri',
        personalize: 'Personaliseeri',
        prepare: 'Valmista ette',
        troubleshoot: 'Tõrkeotsing'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Võrdle [purpose] puhul AI-abi analüüsi käsitsi analüüsiga: tugevused, pimedad punktid ja kumb meetod sobib millisele juhule.',
          title: 'Võrdle AI-d käsitsi analüüsiga'
        },
        'compare-options': {
          body: 'Võrdle [Option A] ja [Option B] eeliseid ning puudusi [project] puhul samade kriteeriumide järgi, seejärel soovita üks koos põhjendusega.',
          title: 'Kaalu varianti A ja B'
        },
        'compare-history': {
          body: 'Võrdle, kuidas [projects or approaches] sooritasid [time range] jooksul, ning välja õppetunnid, mis endiselt kehtivad.',
          title: 'Võrdle varasemat tulemuslikkust'
        },
        'summarize-differences': {
          body: 'Koonda [tool 1] ja [tool 2] peamised erinevused [use case] jaoks tabelisse: võimekus, maksumus, pingutus, risk.',
          title: 'Koonda tööriistade erinevused'
        },
        'root-cause': {
          body: 'Analüüsi [symptom] ning erista põhjus ja kõrvalmõju. Iga hüpoteesi puhul nimeti kontroll, mis selle ümber lükkaks.',
          title: 'Erista põhjus sümptomist'
        },
        'measure-claim': {
          body: ' minu väide on [claim]. Määra täpne mõõtmine, mis selle tõestaks või ümber lükkaks, seejärel käivita see ja esita arv.',
          title: 'Muuda väide mõõtmiseks'
        },
        'clarify-scope': {
          body: 'Enne [task] rakendamist küsi minult viis küsimust, mille vastused muudaksid kujundust kõige rohkem.',
          title: 'Täpsusta enne ehitamist'
        },
        'challenge-assumptions': {
          body: 'Loetle kõik eeldused, mida see plaan [area] kohta teeb. Märgi, millised on kontrollitud ja millised on oletused.',
          title: 'Paljasta varjatud eeldused'
        },
        'whats-missing': {
          body: 'Mis on puudu, et [goal] saaks lugeda tehtuks? Nimetage puudujäägid tõendites, testides, dokumentatsioonis ja veakäitluses eraldi.',
          title: 'Mis on veel puudu'
        },
        'decision-record': {
          body: 'Kirjuta lühike otsuse kohtik [decision] kohta: kontekst, kaalutud variandid, valik, tagajärjed ja mis selle ümber pööraks.',
          title: 'Kirjuta otsuse kohtik'
        },
        'second-opinion': {
          body: 'Esine skeptilise kriitikuna [plan or code] puhul. Kus panustaksid, et see esimesena katki mineb, ja mis on odavaim kaitse selle vastu?',
          title: 'Hangi teine arvamus'
        },
        'plan-my-day': {
          body: 'Järjesta selle projekti avatud tööd mõju järgi ja vali kolm asja, mida ma peaks täna tegema, koos põhjendusega igaühe jaoks.',
          title: 'Planeeri minu päev'
        },
        'summarize-thread': {
          body: 'Kokkuvõta see vestlus: tehtud otsused, avatud küsimused ja mis toimub edasi. Hoia alla 150 sõna.',
          title: 'Kokkuvõta see lõik'
        },
        'draft-reply': {
          body: 'Koosta vastus [message] kohta minu hääles: lühike, faktipõhine, ilma täiteta. Nimetage üks asi, mida ma neilt endiselt vajan.',
          title: 'Koosta vastus'
        },
        checklist: {
          body: 'Muuda [goal] järjestatud kontrollnimekirjaks, iga punkti kohta kinnitussammuga, et midagi ei saaks tõendita märgitud tehtuks.',
          title: 'Muuda see kontrollnimekirjaks'
        },
        'meeting-notes': {
          body: 'Muuda need märkmed tegevusülesanneteks koos vastutava ja järgmise sammuga, seejärel loetle, mis on veel otsustamata.',
          title: 'Märkmed tegevusteks'
        },
        'resume-work': {
          body: 'Loe selle projekti praegune seis ja ütle täpselt, kus me peatunesime, mis on kontrollitud ja mis on järgmine üksik samm.',
          title: 'Jätka, kus me peatunesime'
        },
        'find-open-todos': {
          body: 'Otsi selles projektis TODO, FIXME ja poolikud koodirajad ning järjestusta need riski järgi, kui neile ei puututa.',
          title: 'Leia pooleli jäetud kohad'
        },
        'recap-session': {
          body: 'Võta kokku viimane sessioon [topic] kohta: mis muutus kettal, mis oli ainult väidetud ja mis vajab endiselt tõendit.',
          title: 'Võta kokku viimane sessioon'
        },
        'catch-up-changes': {
          body: 'Näita, mis on selles repos muutunud alates [date or commit] ning eralda käitumise muutused refaktorimisest ja vormindamisest.',
          title: 'Tagaotsi muudatused'
        },
        'restore-context': {
          body: 'Taasta minu kontekst [task] jaoks repos ja märkmetest: mida see teeb, kuidas seda testitakse ja kus see tavaliselt katki läheb.',
          title: 'Taasta minu kontekst'
        },
        'code-review': {
          body: 'Vaata praegune muutus üle tagasilanguste, välja jäänud erijuhtude ja puuduvate testide suhtes. Esita leiud raskusastme järgi koos faili ja reaga.',
          title: 'Koodiülevaatus'
        },
        'implementation-plan': {
          body: 'Kirjuta enne koodi muutmist lühike teostusplaan: failid, muudatuste järjekord, riskid ja kuidas iga samm verifitseeritakse.',
          title: 'Teostusplaan'
        },
        'explain-this': {
          body: 'Selgita, kuidas see töötab, ja osuta võtmefailidele: sisestuspunkt, andmevoog ja mitterahuldav osa.',
          title: 'Selgita seda koodi'
        },
        'write-tests': {
          body: 'Kirjuta testid, mis sellest muutusest puuduvad, sealhulgas üks, mis enne parandust ebaõnnestub. Käivita need ja näita väljundit.',
          title: 'Kirjuta puuduvad testid'
        },
        'find-bug': {
          body: 'Leia, miks [symptom] toimub. Sõnastage üks hüpotees korraga, tõesta või kummuta see mõõtmisega ning muuda koodi alles siis.',
          title: 'Leia viga'
        },
        'tighten-diff': {
          body: 'Taanda see muutus väikseimaks diffiks, mis probleemi lahendab. Loetelu, mida sa välja jätaksid, ja põhjused.',
          title: 'Hoia diff väike'
        },
        'scaffold-feature': {
          body: 'Koosta [feature] skelett otsast lõpuni: andmemudel, sisestuspunkt, testid ja dokumentatsioon. Nimeta iga loodud fail.',
          title: 'Koosta funktsiooni skelett'
        },
        'write-readme': {
          body: 'Kirjuta sellele projektile README: mida see teeb, kuidas seda käivitada, kuidas töökindlust kontrollida ja millised on teadaolevad piirangud.',
          title: 'Kirjuta README'
        },
        'api-endpoint': {
          body: 'Lisa [resource] jaoks lõpp-punkt: marsruut, valideerimine, veajuhtumid ja iga juhtumi kohta test. Järgi olemasolevaid mustreid.',
          title: 'Lisa lõpp-punkt'
        },
        'ui-component': {
          body: 'Ehita [component] olemasolevate primitiividega: laadimise, tühja, vea ja täisoleku seisundid ning klaviatuuriga kättesaadavus.',
          title: 'Ehita UI-komponent'
        },
        'sample-data': {
          body: 'Genereeri [entity] jaoks realistlikud näidisandmed: 20 rida, mis toovad välja servajuhtumid, millest UI peab vastu pidama.',
          title: 'Genereeri näidisandmed'
        },
        'rename-across': {
          body: 'Nimeta [old name] ümber [new name]-ks kõikjal, kus seda kasutatakse, sealhulgas testides, dokumentatsioonis ja konfiguratsioonis. Näita loendit enne muutmist.',
          title: 'Nimeta ümber kogu koodibaasis'
        },
        'extract-function': {
          body: 'Eralda [block] nimetatud funktsiooniks koos testiga. Säilita käitumine ja põhjenda, miks see nimi on õige.',
          title: 'Eralda funktsioon'
        },
        'migrate-api': {
          body: 'Migreeri [call site] uuele API-le [new API]. Loetle iga käitumiserinevus ja katta igaüks testiga.',
          title: 'Migreeri uuele API-le'
        },
        'update-deps': {
          body: 'Uuenda [dependency] uusima sobiva versioonini, käivita kontrollid ja raporteeri, mis läks katki, koos paranduse diffiga.',
          title: 'Uuenda sõltuvusi'
        },
        'format-pass': {
          body: 'Käivita vormindaja [path] juures eraldi commitina, et järgmine päris muutus oleks loetav. Tõesta, et diff on ainult vormindus.',
          title: 'Ainult vorminduse läbimine'
        },
        'tour-codebase': {
          body: 'Anna mulle lugemistuur sellest koodibaasist: viis faili, mis seda kõige paremini selgitavad, õiges järjekorras, igaühe kohta üks lause.',
          title: 'Tuur koodibaasi'
        },
        'teach-concept': {
          body: 'Õpeta mulle [concept], alustades sellest, mida ma juba tean [related thing] kohta, ühe läbitöötatud näite ja ühe lollusega.',
          title: 'Õpeta kontsepti'
        },
        'trace-dataflow': {
          body: 'Jälgi [value] teekonda süsteemi sisenemisest kuni salvestamise ja kuvamiseni. Nimetage iga hüpe faili ja funktsiooni järgi.',
          title: 'Jälgi andmevoogu'
        },
        'quiz-me': {
          body: 'Küsi minult [topic] kohta viis küsimust, mis muutuvad järjest keerulisemaks, ja seejärel selgita need, milles eksisin.',
          title: 'Küsi minult'
        },
        'reading-list': {
          body: 'Anna mulle lühike lugemislista [topic] kohta: esmalt esmased allikad, igaühe puhul, millele see vastab ja millele mitte.',
          title: 'Koosta lugemislista'
        },
        'profile-hotpath': {
          body: 'Profileeri [path or function] ja nimeta arvudega kolm suurimat kulu. Ära muuda midagi, kuni mõõtmist ei korrata.',
          title: 'Profileeri kuuma raja'
        },
        'reduce-tokens': {
          body: 'Lahenda [prompt or request] tokenikulu poole võrra, kaotamata neid osi, mis vastust mõjutavad. Näita enne ja pärast.',
          title: 'Vähenda tokenikulu'
        },
        'cache-plan': {
          body: 'Kujunda [call] vahemälu: võti, aegumine, vananenud andmete risk ja test, mis tõestab, et vananenud lugemine pole võimalik.',
          title: 'Lisa puhver'
        },
        'query-tuning': {
          body: 'Muuda [query] kiiremaks ja näita plaani enne ja pärast. Kui plaan ei muutu, ütle seda ja peatu.',
          title: 'Seadista päring'
        },
        'bundle-size': {
          body: 'Selgita, mis põhjustas [bundle] kasvu [size] võrra, ja eemalda see käitumist muutmata. Tõesta suuruse erinevus.',
          title: "Vähenda bundle'i suurust"
        },
        'set-tone': {
          body: 'Alates nüüdest vasta stiilis [tone, e.g. blunt and short]. Hoia kood ja commitid inglise keeles.',
          title: 'Määra toon'
        },
        'set-format': {
          body: 'Vasta esmalt tulemusega, seejärel kõige rohkem kolme toetava reaga. Eelisseadistust ei ole, lõpus kokkuvõtet ei ole.',
          title: 'Määra vastuse vorming'
        },
        'define-boundaries': {
          body: 'Mälesta need reeglid selle projekti jaoks: alati [do this], mitte kunagi [do that]. Rakenda neid ilma uuesti küsides.',
          title: 'Määra, mida teha ja mida mitte'
        },
        'remember-context': {
          body: 'Salvesta see püsiva kontekstina: [fact]. Kasuta seda tulevates sessioonides küsimata.',
          title: 'Mälesta see kontekst'
        },
        'explain-my-style': {
          body: 'Loe minu viimased sõnumid ja kirjelda minu tööviisi viies punktis, seejärel ütle, mida peaksid muutma, et sellele vastata.',
          title: 'Loe minu stiil'
        },
        'release-checklist': {
          body: 'Kirjuta väljalaske kontrollnimekiri versiooni [version] jaoks: mis on kontrollitud, mis läheb välja, mis kuulutatakse ja mis käivitab tagasipööramise.',
          title: 'Väljalaske kontrollnimekiri'
        },
        'migration-plan': {
          body: 'Kirjuta migratsiooniplan muudatuse [change] jaoks: sammude järjekord, mis töötab turvaliselt kaks korda ja kuidas iga etappi kontrollida.',
          title: 'Migratsiooniplan'
        },
        'test-plan': {
          body: 'Kirjuta testiplaan funktsiooni [feature] jaoks: olulised juhud, igaühe jaoks üks test, ja millise testi kirjutaksid esimesena.',
          title: 'Testiplaan'
        },
        'risk-register': {
          body: 'Loetelu plaani [plan] riskid koos tõenäosuse, mõju ja odavama varase signaaliga igaühe kohta.',
          title: 'Riskide register'
        },
        'rollback-plan': {
          body: 'Kirjuta tagasipööramise plan muudatuse [change] jaoks: täpsed tagasipööramise sammud, millised andmed tuleb säilitada ja kuidas tõestada, et tagasipööramine õnnestus.',
          title: 'Tagasipööramise plan'
        },
        'debug-repro': {
          body: 'Koosta [bug] väikseim taasesitus ja näita selle ebaõnnestumist. Ära paranda enne, kui taasesitus on usaldusväärne.',
          title: 'Koosta taasesitus'
        },
        'read-stacktrace': {
          body: 'Loe see pinu jälg, nimeta esimene meile kuuluv kaader ja ütle, mis olekus kood selles punktis oli.',
          title: 'Loe pinu jälg'
        },
        'flaky-test': {
          body: 'Selgita välja, miks [test] on ebastabiilne: kas ajastus, jagatud olek või keskkond? Esita tõendid ja paranda seejärel põhjus.',
          title: 'Taltsuta ebastabiilne test'
        },
        'env-diff': {
          body: 'Võrdle keskkonda, kus [thing] töötab, keskkonnaga, kus see ebaõnnestub: versioonid, teed, keskkonnamuutujad, õigused.',
          title: 'Võrdle keskkondi'
        },
        'recover-state': {
          body: 'See olek on rikkis: [symptom]. Tee kindlaks, mis on veel terve, varunda see, seejärel paranda ühe kontrollitava sammu kaupa.',
          title: 'Taasta rikutud olek'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agendid',
    background: count => `${count} Taust`,
    subagents: count => `${count} ${count === 1 ? 'Alamagent' : 'Alamagendid'}`,
    todos: (done, total) => `Ülesanded ${done}/${total}`,
    running: 'Töötab',
    stop: 'Peata',
    dismiss: 'Hülga',
    exit: code => `välju ${code}`,
    coding: {
      title: 'Tööpuu',
      noBranch: 'Haru puudub',
      detached: 'eraldatud',
      clean: 'Puhas',
      changed: count => `${count} muudetud`,
      ahead: count => `${count} ees`,
      behind: count => `${count} maas`,
      review: 'Vaata üle',
      close: 'Sulge',
      openChanges: 'Ava muutused',
      openFile: 'Ava fail',
      stage: 'Lisa indeksisse',
      unstage: 'Eemalda indeksist',
      stageAll: 'Lisa kõik indeksisse',
      viewAsTree: 'Kuva puuna',
      viewAsList: 'Kuva loendina',
      revert: 'Pööra tagasi',
      revertAll: 'Pööra kõik tagasi',
      revertConfirm:
        'Kas soovid hüljata selle faili muutused ja taastada selle commititud olek? Seda ei saa tagasi pöörata.',
      revertAllConfirm:
        'Kas soovid hüljata kõik muutused ja taastada failid commititud olekusse? Seda ei saa tagasi pöörata.',
      staged: 'Indeksis',
      noChanges: 'Muutused puuduvad',
      notRepo: 'Ei ole gitihoidla',
      noDiff: 'Erinevusi pole näha',
      scopeUncommitted: 'Commitimata',
      scopeBranch: 'Haru',
      scopeLastTurn: 'Viimane voor',
      commit: 'Commiti',
      commitAndPush: 'Commiti ja tõuka',
      commitPlaceholder: 'Sõnum (⌘↵ commitimiseks)',
      generateCommitMessage: 'Genera commiti sõnum',
      stopGenerating: 'Peata genereerimine',
      createPr: 'Loo PR',
      openPr: 'Ava PR',
      ghMissing: 'Paigalda GitHub CLI (gh) ja logi sisse, et avada PR-e',
      agentShip: 'Palu OpenAmeril avada PR',
      agentShipPrompt:
        "Vaada praegused muudatused üle, commit'i need selge conventional-commit sõnumiga, push'i haru ja ava pull request.",
      newBranch: 'Uus haru',
      branchOffFrom: base => `Uus haru alates ${base}`,
      switchTo: branch => `Lülitu ${branch}`,
      switchFailed: branch => `Üleminek ${branch} ebaõnnestus`,
      worktrees: 'Tööpuud'
    }
  },
  updates: {
    stages: {
      idle: 'Valmistan…',
      prepare: 'Valmistan…',
      fetch: 'Laadin alla…',
      pull: 'Peaaegu valmis…',
      pydeps: 'Lõpetan…',
      update: 'Uuendan OpenAmerit…',
      rebuild: 'Ehitan töölaua rakendust uuesti…',
      restart: 'Taaskäivitan OpenAmeri…',
      done: 'Uuendus valmis',
      manual: 'Uuenda terminalist',
      guiSkew: 'Uuenda töölaua rakendust',
      error: 'Uuendus peatatud'
    },
    checking: 'Otsin uuendusi…',
    checkFailedTitle: 'Uuenduste kontrollimine ebaõnnestus',
    tryAgain: 'Proovi uuesti',
    notAvailableTitle: 'Uuendust pole saadaval',
    unsupportedMessage: 'See OpenAmeri versioon ei saa end rakenduse sees uuendada.',
    connectionRetry: 'Kontrolli oma ühendust ja proovi uuesti.',
    latestBody: 'Kasutad uusimat versiooni.',
    latestBodyBackend: 'Taustserver kasutab uusimat versiooni.',
    allSetTitle: 'Kõik on korras',
    availableTitle: 'Saadaval on uus värskendus',
    availableBody: 'OpenAmer uus versioon on paigaldamiseks valmis.',
    availableTitleBackend: 'Saadaval on taustserveri värskendus',
    availableBodyBackend: 'Ühendatud OpenAmer taustserveri uuem versioon on paigaldamiseks valmis.',
    availableBodyNoChangelog: 'Uuem versioon on valmis. Väljalaskemärkmed pole selle paigaldustüübi jaoks saadaval.',
    updateNow: 'Värskenda kohe',
    maybeLater: 'Võib hiljem',
    moreChanges: count => `+ ${count} lisamuudatust${count === 1 ? 'muudatus' : 'muudatused'} sisaldatud.`,
    manualTitle: 'Värskenda oma terminalis',
    manualBody: 'Paigaldasid OpenAmeri käsurealt, seega käivituvad värskendused seal. Kopeeri see oma terminali:',
    manualPickedUp: 'OpenAmer võtab uue versiooni kasutusele järgmisel käivitamisel.',
    guiSkewTitle: 'Värskenda töölaurea',
    guiSkewBody:
      'Taustserver värskendati, kuid seda töölaurea paketti ei muudetud. Värskenda või paigalda OpenAmeri töölaurea uuesti (oma AppImage / .deb / .rpm), et see vastaks.',
    copy: 'Kopeeri',
    copied: 'Kopeeritud',
    done: 'Valmis',
    applyingBody:
      'OpenAmeri värskendaja võtab üle omaette aknas ja avab OpenAmeri automaatselt uuesti, kui valmis. Ära ava OpenAmer ise uuesti, kui see värskendub.',
    applyingBodyBackend:
      'Kauge taustserver rakendab värskenduse ja käivitub uuesti. OpenAmer ühendub automaatselt uuesti, kui see on tagasi.',
    applyingClose: 'See aken sulgub värskenduse ajal ning OpenAmer avaneb seejärel ise uuesti.',
    errorTitle: 'Värskendus ei lõpetnud',
    errorBody: 'Ära muretse — midagi ei läinud kaotsi. Võid kohe uuesti proovida.',
    notNow: 'Mitte praegu',
    applyStatus: {
      preparing: 'Backendi uuendamine…',
      pulling: 'Backendi uuendamine…',
      restarting: 'Backendi taaskäivitamine uuenduse laadimiseks…',
      notAvailable: 'Selle backendi jaoks ei ole uuendust saadaval.',
      failed: 'Backendi uuendamine ebaõnnestus.',
      noReturn: 'Backend ei tulnud tagasi võrku. Uuendus ei pruugi olla lõpetatud — kontrolli backendi hosti.'
    },
    appErrors: {
      updateLocked:
        'Uuendus tühistati: teine OpenAmeri aknas või terminal, milles töötab openamer, hoiab seda paigaldust avatuna. Sulge see ja proovi uuesti.',
      updateFailed: 'Uuendus ei lõpetunud. Mitte murelik — midagi ei läinud kaotsi. Võid nüüd uuesti proovida.'
    }
  },
  install: {
    stageStates: {
      pending: 'Ootel',
      running: 'Paigaldamine',
      succeeded: 'Valmis',
      skipped: 'Jäetud vahele',
      failed: 'Ebaõnnestus'
    },
    oneTimeTitle: 'OpenAmer vajab ühekordset paigaldust',
    unsupportedDesc: platform =>
      `Automatiseeritud paigaldus esimesel käivitamisel ei ole veel ${platform} puhul saadaval. Ava terminal ja käivita allolev käsk, seejärel käivita see rakendus uuesti. Järgmistel käivitamisel see etapp vahetatakse ära.`,
    installCommand: 'Paigalduskäsk',
    copyCommand: 'Kopeeri käsk',
    viewDocs: 'Vaata paigaldusjuhiseid',
    installTo: 'Paigalduskoht',
    retryAfterRun: 'Olen käivitanud — proovi uuesti',
    setupChoiceTitle: 'Seadista OpenAmer Desktop',
    setupChoiceDesc:
      'Ühenda see rakendus juba töötava OpenAmeri lüüsiga või paigalda OpenAmer sellele arvutile lokaalselt.',
    connectExistingTitle: 'Ühenda olemasoleva OpenAmeriga',
    connectExistingShort: 'Ühenda olemasolev',
    connectExistingDesc:
      'Kasuta kaugset taustserverit sessioonitokeni või brauseris sisselogimisega. Kohalik paigaldus ei käivitu.',
    installLocalTitle: 'Paigalda OpenAmer kohapeal',
    installLocalDesc: 'Laadi OpenAmer alla, loo selle Pythoni keskkond ja käivita backend selles arvutis.',
    localStartUnavailable:
      'Kohalik installimine ei saanud alustada. Käivitage OpenAmer Desktop uuesti ja proovige veel kord.',
    remoteSetupTitle: 'Ühendu olemasoleva OpenAmeriga',
    remoteSetupDesc:
      'Sisestage oma väravateeladress (URL). OpenAmer Desktop tuvastab, kas on vaja tokent või brauseri sisselogimist.',
    remoteUrlTitle: 'Väravateeladress',
    remoteUrlDesc: 'Kasutage OpenAmeri värava põhisteeladressi, lisades kaugeldasjuletakse https://',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Tuvastatakse värava autentimist...',
    probeError: 'Selle OpenAmeri väravaga ei õnnestunud ühendust saada.',
    identityProvider: 'teie identiteedipakkuja',
    authTitle: 'Autentimine',
    authNeedsOauth: provider => `Enne selle värava testimist logige sisse ${provider} abil.`,
    authSignedIn: 'Brauseri sisselogimine lõpetatud.',
    connected: 'Ühendatud',
    signIn: 'Logi sisse',
    signInWith: provider => `Logi sisse ${provider} abil`,
    enterUrlFirst: 'Sisestage esmalt väravateeladress.',
    signInIncomplete: 'Sisselogimise aken suleti enne autentimise lõpuleviimist.',
    tokenTitle: 'Seansi token',
    tokenDesc: 'Kleepige seansi token kaugelise värava .env failist.',
    pasteSessionToken: 'Kleepige seansi token',
    incompleteSignInTest: 'Enne selle OAuth-ga piiratud värava testimist logige sisse.',
    incompleteTokenTest: 'Enne selle värava testimist sisestage seansi token.',
    testConnection: 'Testi ühendust',
    testSucceeded: (baseUrl, version) => `Ühendatud ${baseUrl}${version ? ` (${version})` : ''} own.`,
    applyRemote: 'Rakenda ja ühendu uuesti',
    backToSetup: 'Tagasi',
    failedTitle: 'Paigaldamine ebaõnnestus',
    settingUpTitle: 'OpenAmer Agendi seadistamine',
    finishingTitle: 'Viimaste sammude lõpetamine',
    failedDesc:
      'Üks paigaldussammudest ebaõnnestus. Windowsis võib see juhtuda, kui töötab mõni muu OpenAmer CLI või töölaua instants. Peatage kõik töötavad OpenAmeri instantsid ja proovi uuesti. Täieliku logi leidmiseks vaadake allolevaid üksikasju või töölaua logi.',
    activeDesc:
      'See on ühekordne seadistus. OpenAmeri paigaldaja laadib sõltuvused ja seadistab teie arvuti. Järgnevad käivitused jätavad selle sammu vahele.',
    progress: (completed, total) => `${completed} / ${total} sammu lõpetatud`,
    currentStage: stage => ` -- nüüd: ${stage}`,
    fetchingManifest: 'Paigaldaja manifesti laadimine...',
    error: 'Viga',
    hideOutput: 'Peida paigaldaja väljund',
    showOutput: 'Näita paigaldaja väljundit',
    lines: count => `${count} ${count === 1 ? 'rida' : 'read'}`,
    noOutput: 'Väljund puudub veel.',
    cancelling: 'Tühistamine...',
    cancelInstall: 'Tühista paigaldamine',
    transcriptSaved: 'Täielik logi salvestatud asukohasse',
    copiedOutput: 'Kopeeritud!',
    copyOutput: 'Kopeeri väljund',
    reloadRetry: 'Laadi uuesti ja proovi uuesti'
  },
  onboarding: {
    headerTitle: 'Seadistame OpenAmer Agendi kasutuseks',
    headerDesc: 'Ühenda mudelipakkuja, et alustada vestlust. Enamik valikuid on ühe klõpsuga.',
    preparingInstall: 'OpenAmer lõpetab paigaldamise. Esimesel käivitamisel võtab see tavaliselt alla minuti.',
    starting: 'OpenAmer käivitub…',
    lookingUpProviders: 'Pakkujate otsimine...',
    collapse: 'Ahenda',
    otherProviders: 'Muud pakkujad',
    haveApiKey: 'Mul on API-võti',
    chooseLater: 'Valin pakkuja hiljem',
    recommended: 'Soovitatav',
    connected: 'Ühendatud',
    featuredPitch: 'Üks tellimus, 300+ tipptasemel mudelit — soovitatav viis OpenAmeri käitamiseks',
    fireworksPitch: 'Otsene mudeli-API — Fireworksi majutatud tipptasemel mudelid',
    openRouterPitch: 'Üks võti, sadu mudeleid — kindel vaikevalik',
    apiKeyOptions: {
      fireworks: {
        short: 'otsene mudeli-API',
        description: 'Otsene juurdepääs Fireworks AI majutatud mudelitele.'
      },
      openrouter: {
        short: 'üks võti, palju mudeleid',
        description: 'Sadad mudeleid ühe võtme taga. Hea vaikevalik uutele paigaldustele.'
      },
      openai: {
        short: 'GPT-klassi mudelid',
        description: 'Otsene juurdepääs OpenAI mudelitele.'
      },
      gemini: {
        short: 'Gemini mudelid',
        description: 'Otsene juurdepääs Google Gemini mudelitele.'
      },
      xai: {
        short: 'Grok mudelid',
        description: 'Otsene juurdepääs xAI Groki mudelitele.'
      },
      local: {
        short: 'isemajutatud',
        description:
          'Suuna OpenAmer kohalikule või isemajutatud OpenAI-ga ühilduvale lõpp-punktile (vLLM, llama.cpp, Ollama jne).'
      }
    },
    backToSignIn: 'Tagasi sisselogimise juurde',
    getKey: 'Hangi võti',
    replaceCurrent: 'Asenda praegune väärtus',
    pasteApiKey: 'Kleebi API-võti',
    localApiKeyPlaceholder: 'API-võti (valikuline — ainult siis, kui sinu otspunkt seda nõuab)',
    couldNotSave: 'Mandaati ei saanud salvestada.',
    connecting: 'Ühendamine',
    update: 'Uuenda',
    flowSubtitles: {
      pkce: 'Avab brauseri sisselogimiseks, seejärel jätkab siin',
      device_code: 'Avab brauseris kinnituslehe — OpenAmer ühendub automaatselt',
      external: 'Logi üks kord terminalis sisse ja tule seejärel vestlusesse tagasi'
    },
    startingSignIn: provider => `Alustan sisselogimist: ${provider}...`,
    verifyingCode: provider => `Kontrollin sinu koodi: ${provider}...`,
    connectedProvider: provider => `${provider} on ühendatud`,
    connectedPicking: provider => `${provider} on ühendatud. Valin vaikemudeli...`,
    signInFailed: 'Sisselogimine ebaõnnestus. Proovi uuesti.',
    pickDifferentProvider: 'Vali teine teenusepakkuja',
    signInWith: provider => `Logi sisse ${provider} kaudu`,
    openedBrowser: provider => `Avasime ${provider} sinu brauseris.`,
    authorizeThere: 'Autoriseeri OpenAmer seal.',
    copyAuthCode: 'Kopeeri autoriseerimiskood ja kleebi see allpool.',
    pasteAuthCode: 'Kleebi autoriseerimiskood',
    reopenAuthPage: 'Ava autoriseerimisleht uuesti',
    autoBrowser: provider =>
      `Avasime ${provider} sinu brauseris. Autoriseeri OpenAmer seal ja ühendus luuakse automaatselt — midagi ei pea kopeerima ega kleepima.`,
    reopenSignInPage: 'Ava sisselogimisleht uuesti',
    waitingAuthorize: 'Ootan sinu autoriseerimist...',
    externalPending: provider =>
      `${provider} logib sisse oma CLI kaudu. Käivita see käsk terminalis, seejärel tule tagasi ja vali „Olen sisse loginud”:`,
    signedIn: 'Olen sisse logitud',
    deviceCodeOpened: provider => `Avasime ${provider} sinu brauseris. Sisesta see kood sinna:`,
    reopenVerification: 'Ava kinnitusside uuesti',
    copy: 'Kopeeri',
    defaultModel: 'Vaikimudell',
    freeTier: 'Tasuta tasem',
    pro: 'Pro',
    free: 'Tasuta',
    price: (input, output) => `${input} sisse / ${output} välja Mtoki kohta`,
    change: 'Muuda',
    startChatting: 'Alusta',
    docs: provider => `${provider} dokumenti`
  },
  modelPicker: {
    title: 'Vaheta mudelit',
    current: 'praegune:',
    unknown: '(tundmatu)',
    search: 'Filtreeri pakkujaid ja mudeleid...',
    noModels: 'Mudeleid ei leitud.',
    addProvider: 'Lisa pakkuja',
    loadFailed: 'Mudeleid ei õnnestunud laadida',
    noAuthenticatedProviders: 'Autentiseeritud pakkujad puuduvad.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro mudelid nõuavad tasulist OpenAmer tellimust.',
    free: 'Tasuta',
    freeTier: 'Tasuta tasem',
    priceTitle: 'Sisendi / väljundi hind miljoni tokeni kohta',
    wasPrice: 'oli'
  },
  modelVisibility: {
    title: 'Mudelid',
    search: 'Otsi mudeleid',
    noAuthenticatedProviders: 'Autenditud pakkujaid pole.',
    addProvider: 'Lisa pakkuja…'
  },
  shell: {
    windowControls: 'Akna juhtnupud',
    paneControls: 'Paani juhtnupud',
    appControls: 'Rakenduse juhtnupud',
    modelMenu: {
      search: 'Otsi mudeleid',
      noModels: 'Mudeleid ei leitud',
      editModels: 'Muuda mudeleid…',
      refreshModels: 'Värskenda mudeleid',
      fast: 'Kiire'
    },
    modelOptions: {
      noOptions: 'Selle mudeli jaoks pole valikuid',
      options: 'Valikud',
      thinking: 'Mõtlemine',
      fast: 'Kiire',
      effort: 'Pingutus',
      minimal: 'Minimaalne',
      low: 'Madal',
      medium: 'Keskmine',
      high: 'Kõrge',
      xhigh: 'Väga kõrge',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Mudeli valiku uuendamine ebaõnnestus',
      fastFailed: 'Kiirrežiimi uuendamine ebaõnnestus'
    },
    gatewayMenu: {
      gateway: 'Lüüs',
      connected: 'Ühendatud',
      connecting: 'Ühendamine',
      offline: 'Võrguühenduseta',
      inferenceReady: 'Järeldamine valmis',
      inferenceNotReady: 'Järeldamine pole valmis',
      checkingInference: 'Järeldamise kontrollimine',
      disconnected: 'Lahti ühendatud',
      openSystem: 'Ava süsteemipaneel',
      connection: label => `Ühendus: ${label}`,
      recentActivity: 'Hiljutine tegevus',
      viewAllLogs: 'Vaata kõiki logisid →',
      messagingPlatforms: 'Sõnumiplatvormid'
    },
    approvalMode: {
      title: 'Kinnitusrežiim',
      ariaLabel: mode => `Kinnitusrežiim: ${mode}`,
      manual: 'Käsitsi',
      manualDescription: 'Küsi enne toiminguid, mis vajavad kinnitust',
      smart: 'Nutikas',
      smartDescription: 'Hinda toiminguid automaatselt ja küsi vajadusel',
      off: 'Väljas',
      offDescription: 'Käivita ilma kinnitusküsimusteta'
    },
    statusbar: {
      unknown: 'teadmata',
      restart: 'taaskäivita',
      update: 'uuenda',
      updateInProgress: 'Uuendus käib',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'kinnitus' : 'kinnitused'} jääku ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Taustaprogramm v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kaug: ${host}`,
      connectionCloud: host => `Pilv: ${host}`,
      connectionCloudTooltip: host => `Ühendatud OpenAmer Cloudiga aadressil ${host} · haldamiseks kliki`,
      connectionSshTooltip: host => `Ühendatud SSH kaudu ${host} · haldamiseks kliki`,
      connectionRemoteTooltip: host => `Ühendatud kaugsüsteemiga ${host} · haldamiseks kliki`,
      backendLabel: version => `taustaprogramm v${version}`,
      commit: sha => `püsistus ${sha}`,
      branch: branch => `haru ${branch}`,
      closeCommandCenter: 'Sulge käskukeskus',
      openCommandCenter: 'Ava käskukeskus',
      showTerminal: 'Näita terminali',
      hideTerminal: 'Peida terminali',
      gateway: 'Lüüs',
      gatewayReady: 'valmis',
      gatewayNeedsSetup: 'vajab seadistamist',
      gatewayChecking: 'kontrollib',
      gatewayConnecting: 'ühendub',
      gatewayOffline: 'võrguühenduseta',
      gatewayRestarting: 'taaskäivitatakse…',
      gatewayTitle: 'OpenAmer inference värava staatus',
      agents: 'Agendid',
      closeAgents: 'Sulge agendid',
      openAgents: 'Ava agendid',
      subagents: count => `${count} ${count === 1 ? 'alamagent' : 'alamagendid'}`,
      failed: count => `${count} ebaõnnestus`,
      running: count => `${count} töötab`,
      cron: 'Ajastaja',
      openCron: 'Ava cron-tööd',
      webhooks: 'Veebihaagid',
      openWebhooks: 'Ava veebihaagid',
      starmap: 'Mälugraaf',
      openStarmap: 'Ava mälugraaf',
      turnRunning: 'Töötab',
      currentTurnElapsed: 'Praeguse vooru aeg',
      contextUsage: 'Konteksti kasutus',
      contextUsagePanel: {
        categories: {
          conversation: 'Vestlus',
          mcp: 'MCP',
          memory: 'Mälu',
          rules: 'Reeglid',
          skills: 'Oskused',
          subagent_definitions: 'Alamagentide definitsioonid',
          system_prompt: 'Süsteemi viip',
          tool_definitions: 'Tööriistade definitsioonid'
        },
        empty: 'Kontekstiandmeid veel pole',
        loading: 'Jaotuse laadimine…',
        percentFull: percent => `${percent}% täis`,
        title: 'Konteksti kasutus',
        tokenSummary: (used, max) => `${used} / ${max} tokenit`
      },
      openContextUsage: 'Ava konteksti kasutuse jaotus',
      session: 'Seanss',
      runtimeSessionElapsed: 'Seansi kulunud aeg',
      yoloOn:
        'YOLO sees — ohtlikud käsud kinnitatakse automaatselt. Klõpsa väljalülitamiseks. Shift+klõps lülitab selle globaalselt.',
      yoloOff: 'YOLO väljas — klõpsa, et ohtlikud käsud automaatselt kinnitada. Shift+klõps lülitab selle globaalselt.',
      modelNone: 'puudub',
      noModel: 'mudel puudub',
      switchModel: 'Vaheta mudelit',
      openModelPicker: 'Ava mudelivalija',
      modelPinned: 'sinu kinnitatud; uued vestlused kasutavad seda seadete vaikeväärtuse asemel',
      modelTitle: (provider, model) => `Mudel · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Parempoolne külgriba',
    panelsAria: 'Parempoolse külgriba paneelid',
    files: 'Failisüsteem',
    terminal: 'Konsool',
    noFolderSelected: 'Kaust pole valitud',
    changeCwdTitle: 'Muuda töökausta',
    remotePickerTitle: 'Vali kaugkaust',
    remotePickerDescription: 'Sirvi ühendatud taustsüsteemi kaustu.',
    remotePickerSelect: 'Vali kaust',
    folderTip: cwd => `${cwd} — klõpsa kausta muutmiseks`,
    openFolder: 'Ava kaust',
    refreshTree: 'Värskenda puud',
    collapseAll: 'Ahenda kõik kaustad',
    previewUnavailable: 'Eelvaade pole saadaval',
    couldNotPreview: path => `Eelvaadet ei saanud näidata ${path}`,
    noProjectTitle: 'Projekt puudub',
    noProjectBody: 'Ava projekt, et selle faile sirvida ja muudatusi üle vaadata.',
    noProjectOpen: 'Projekt pole avatud',
    noDiffs: 'Erinevusi pole',
    unreadableTitle: 'Loetamatu',
    unreadableBody: error => `Seda kausta ei saanud lugeda (${error}).`,
    emptyTitle: 'Tühi',
    emptyBody: 'See kaust on tühi.',
    treeErrorTitle: 'Puu tõrge',
    treeErrorBody: 'Failipuu kuvamisel tekkis selle kausta juures viga.',
    tryAgain: 'Proovi uuesti',
    loadingTree: 'Failipuu laadimine',
    loadingFiles: 'Failide laadimine',
    terminalHide: 'Peida terminal',
    terminalsAria: 'Terminalid',
    terminalNew: 'Uus terminal',
    terminalCloseOthers: 'Sulge teised',
    terminalCloseAll: 'Sulge kõik',
    addToChat: 'Lisa vestlusse'
  },
  preview: {
    tab: 'Eelvaade',
    closeTab: label => `Sulge ${label}`,
    closeOthers: 'Sulge teised',
    closeToRight: 'Sulge parempoolsed',
    closeAll: 'Sulge kõik',
    closePane: 'Sulge eelvaatepaneel',
    loading: 'Eelvaate laadimine',
    unavailable: 'Eelvaade pole saadaval',
    opening: 'Avamine...',
    hide: 'Peida',
    openPreview: 'Ava eelvaade',
    openInBrowser: 'Ava brauseris',
    linkHint: '⌘/Ctrl-klõps eelvaatepaneeli jaoks',
    sourceLineTitle: 'Klõpsa valimiseks · Shift-klõps laiendamiseks · lohista koostajasse',
    source: 'ALLIKAS',
    renderedPreview: 'EELVAADE',
    diff: 'ERINEVUS',
    unknownSize: 'teadmata suurus',
    binaryTitle: 'See tundub olevat binaarfail',
    binaryBody: label => `${label} eelvaatamine võib näidata loetamatut teksti.`,
    largeTitle: 'See fail on suur',
    largeBody: (label, size) => `${label} on ${size}. OpenAmer näitab ainult esimest 512 KB.`,
    previewAnyway: 'Eelvaata siiski',
    truncated: 'Kuvatakse esimest 512 KB.',
    noInlineTitle: 'Sisemist eelvaadet pole',
    noInlineBody: mimeType => `${mimeType || 'This file type'} saab siiski kontekstina lisada.`,
    edit: 'Redigeeri',
    editing: 'Redigeerimine',
    unsavedChanges: 'Salvestamata muudatused',
    saveFailed: message => `Salvestamine ebaõnnestus: ${message}`,
    diskChangedTitle: 'Fail on kettal muutunud',
    diskChangedBody:
      'See fail on pärast avamist muutunud. Kas kirjutada see oma versiooniga üle või loobuda muudatustest ja laadida uuesti?',
    overwrite: 'Kirjuta üle',
    discardReload: 'Loobu ja laadi uuesti',
    console: {
      deselect: 'Tühista kirje valik',
      select: 'Vali kirje',
      copyFailed: 'Konsooli väljundi kopeerimine ebaõnnestus',
      copyEntry: 'Kopeeri see kirje',
      sendEntry: 'Saada see kirje vestlusesse',
      messages: count => `${count} konsoolisõnumit`,
      resize: 'Muuda eelvaate konsooli suurust',
      title: 'Eelvaate konsool',
      selected: count => `${count} valitud`,
      sendToChat: 'Saada vestlusesse',
      copySelected: 'Kopeeri valitud lõikelauale',
      copyAll: 'Kopeeri kõik lõikelauale',
      copy: 'Kopeeri',
      clear: 'Tühjenda',
      empty: 'Konsoolisõnumeid veel pole.',
      promptHeader: 'Eelvaate konsool:',
      sentTitle: 'Saadetud vestlusesse',
      sentMessage: count => `${count} logisõnum ${count === 1 ? 'y' : 'ies'} lisatud koostajale`
    },
    web: {
      appFailedToBoot: 'Eelvaate rakenduse käivitamine ebaõnnestus',
      serverNotFound: 'Serverit ei leitud',
      failedToLoad: 'Eelvaate laadimine ebaõnnestus',
      tryAgain: 'Proovi uuesti',
      restarting: 'OpenAmer taaskäivitub...',
      askRestart: 'Palu OpenAmeril server taaskäivitada',
      lookingRestart: taskId => `OpenAmer otsib taaskäivitamiseks eelvaateserverit (${taskId})`,
      restartingTitle: 'Eelvaateserveri taaskäivitamine',
      restartingMessage: 'OpenAmer töötab taustal. Edusammude jälgimiseks vaata eelvaate konsooli.',
      startRestartFailed: message => `Serveri taaskäivitust ei saanud alustada: ${message}`,
      restartFailed: 'Serveri taaskäivitamine ebaõnnestus',
      hideConsole: 'Peida eelvaate konsool',
      showConsole: 'Näita eelvaate konsooli',
      hideDevTools: 'Peida eelvaate arendustööriistad',
      openDevTools: 'Ava eelvaate arendustööriistad',
      finishedRestarting: message => `OpenAmer lõpetas eelvaateserveri taaskäivitamise${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serveri taaskäivitamine ebaõnnestus: ${message}`,
      unknownError: 'tundmatu viga',
      restartedTitle: 'Eelvaateserver taaskäivitati',
      reloadingNow: 'Eelvaade laaditakse uuesti.',
      restartFailedTitle: 'Eelvaate taaskäivitamine ebaõnnestus',
      restartFailedMessage: 'OpenAmer ei saanud serverit taaskäivitada.',
      stillWorking:
        'OpenAmer töötab endiselt, kuid taaskäivituse tulemus pole veel saabunud. Serveri käsk võib töötada esiplaanil.',
      workspaceReloading: 'Tööruum muutus, eelvaade laaditakse uuesti',
      fileChanged: url => `Fail muutus, eelvaade laaditakse uuesti: ${url}`,
      filesChanged: (count, url) => `${count} failimuudatust, eelvaade laaditakse uuesti: ${url}`,
      watchFailed: message => `Eelvaatefaili jälgimine ebaõnnestus: ${message}`,
      moduleMimeDescription:
        'Mooduliskripte serveeritakse vale MIME-tüübiga. See tähendab tavaliselt, et staatiliste failide server serveerib Vite/Reacti rakendust, mitte projekti arendusserverit.',
      loadFailedConsole: (code, message) => `Laadimine ebaõnnestus${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Eelvaatelehele ei saanud ligi.',
      openTarget: url => `Ava ${url}`,
      fallbackTitle: 'Eelvaade'
    }
  },
  zones: {
    showHeader: 'Kuva päis',
    hideHeader: 'Peida päis',
    minimize: 'Minimeeri',
    restore: 'Taasta',
    closeRunningTitle: 'Sulgeda töötav vahekaart?',
    closeRunningBody:
      'See vestlus töötab endiselt (või ootab sinu sisendit). Vahekaardi sulgemine peidab selle — sessioon säilitab oma edenemise ja selle saab külgribalt uuesti avada.',
    closeRunningConfirm: 'Sulge vahekaart',
    closeOthers: 'Sulge teised',
    closeToRight: 'Sulge parempoolsed',
    closeAll: 'Sulge kõik',
    newSessionTab: 'Uus sessioonivahekaart',
    split: dir => `Jaga ${dir}`,
    move: dir => `Liiguta ${dir}`,
    dirUp: 'üles',
    dirDown: 'alla',
    dirLeft: 'vasakule',
    dirRight: 'paremale',
    pluginDisabled: pluginId => `Plugin "${pluginId}" on välja lülitatud`,
    pluginDisabledBody: 'Lülita see jaotises Seaded → Pluginad uuesti sisse, et paneel tagasi tuua.',
    missingPane: paneId => `puuduv paneel: ${paneId}`,
    editTitle: 'Paigutused',
    editHint: 'Vali paigutus või lohista paneele tsoonide vahel. Tsooni jagamiseks tee tsoonile paremklõps.',
    reset: 'Lähtesta',
    templates: 'Mallid',
    custom: 'Kohandatud',
    newGridLayout: 'Uus ruudustikupaigutus',
    saveCurrentAs: 'Salvesta praegune paigutus mallina',
    nameLayoutPlaceholder: 'Nimeta see paigutus…',
    deletePreset: name => `Kustuta ${name}`,
    zoneEditorTitle: 'Tsooniredaktor',
    editorHintPre: 'klõpsa jagamiseks · ',
    editorHintPost:
      ' pöörab joone · tsoonide ühendamiseks lohista üle tsoonide · suuruse muutmiseks lohista ühiseid servi',
    templateColumns: 'Veerud',
    templateRows: 'Read',
    templateGrid: 'Ruudustik',
    templatePriority: 'Prioriteet',
    zoneTag: index => `tsoon ${index}`,
    mergeZones: count => `Ühenda ${count} tsooni`,
    customZoneName: count => `Kohandatud ${count}-tsoon`,
    layoutNamePlaceholder: fallback => `Paigutuse nimi (${fallback})`,
    saveApply: 'Salvesta ja rakenda',
    notExpressible: 'see paigutus põimub (tuulik) — seda ei saa veel pesastatud jaotustena esitada',
    zoneCount: count => `${count} tsooni`
  },
  assistant: {
    thread: {
      loadingSession: 'Seansi laadimine',
      showEarlier: 'Kuva varasemad sõnumid',
      loadingResponse: 'OpenAmer laadib vastust',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Mõtleb',
      today: time => `Täna, ${time}`,
      yesterday: time => `Eile, ${time}`,
      copy: 'Kopeeri',
      refresh: 'Värskenda',
      moreActions: 'Rohkem toiminguid',
      branchNewChat: 'Loo haru uues vestluses',
      dismissError: 'Sulge viga',
      readAloudFailed: 'Ettelugemine ebaõnnestus',
      preparingAudio: 'Heli ettevalmistamine...',
      stopReading: 'Peata ettelugemine',
      readAloud: 'Loe ette',
      editMessage: 'Muuda sõnumit',
      expandMessage: 'Laienda sõnumit',
      scrollToBottom: 'Keri alla',
      stop: 'Peata',
      restorePrevious: 'Taasta eelmine kontrollpunkt',
      restoreCheckpoint: 'Taasta kontrollpunkt',
      restoreFromHere: 'Taasta kontrollpunkt — käivita sellest viipast uuesti',
      restoreTitle: 'Kas taastada see kontrollpunkt?',
      restoreBody: 'Kõik pärast seda viipa eemaldatakse vestlusest ja viip käivitatakse siit uuesti.',
      restoreConfirm: 'Taasta ja käivita uuesti',
      restoreNext: 'Taasta järgmine kontrollpunkt',
      goForward: 'Mine edasi',
      sendEdited: 'Saada muudetud sõnum',
      attachingFile: 'Manustamine…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmeri lüüs ei ole ühendatud',
      sendFailed: 'Kinnitusvastust ei saanud saata',
      run: 'Käivita',
      command: 'Käsk',
      moreOptions: 'Rohkem kinnitusvalikuid',
      allowSession: 'Luba selleks seansiks',
      alwaysAllowMenu: 'Luba alati…',
      jumpToApproval: 'Vajab kinnitust',
      reject: 'Lükka tagasi',
      alwaysTitle: 'Kas lubada seda käsku alati?',
      alwaysDescription: pattern =>
        `See lisab mustri “${pattern}” sinu püsivasse lubatud loendisse (~/.openamer/config.yaml). OpenAmer ei küsi selliste käskude puhul enam uuesti — ei selles ega üheski tulevases seansis.`,
      alwaysAllow: 'Luba alati'
    },
    clarify: {
      notReady: 'Täpsustustaotlus ei ole veel valmis',
      gatewayDisconnected: 'OpenAmeri lüüs ei ole ühendatud',
      sendFailed: 'Täpsustusvastust ei saanud saata',
      loadingQuestion: 'Küsimuse laadimine…',
      other: 'Muu (sisesta oma vastus)',
      placeholder: 'Sisesta oma vastus…',
      skip: 'Jäta vahele',
      skipped: 'Vahele jäetud',
      continueLabel: 'Jätka',
      lateAnswer: (question, choice) => `Vastuseks: "${question}" — minu vastus: ${choice}`,
      lateAnswerTip: 'Koosta see vastus järelteatena',
      lateAnswerHint: 'See viip ei oota enam. Vali suvand, et koostada see järelteatena.'
    },
    tool: {
      code: 'Kood',
      copyCode: 'Kopeeri kood',
      renderingImage: 'Pildi renderdamine',
      copyOutput: 'Kopeeri väljund',
      copyCommand: 'Kopeeri käsk',
      copyContent: 'Kopeeri sisu',
      copyUrl: 'Kopeeri URL',
      copyResults: 'Kopeeri tulemused',
      copyQuery: 'Kopeeri päring',
      copyFile: 'Kopeeri fail',
      copyPath: 'Kopeeri tee',
      outputAlt: 'Tööriista väljund',
      rawResponse: 'Toores vastus',
      copyActivity: 'Kopeeri tegevus',
      recoveredOne: 'Taastus pärast 1 ebaõnnestunud sammu',
      recoveredMany: count => `Taastus pärast ${count} ebaõnnestunud sammu`,
      failedOne: '1 samm ebaõnnestus',
      failedMany: count => `${count} sammu ebaõnnestus`,
      statusRunning: 'Töötab',
      statusError: 'Viga',
      statusRecovered: 'Taastus',
      statusDone: 'Valmis',
      actions: {
        read: 'Loetud',
        reading: 'Lugemine',
        opened: 'Avatud',
        opening: 'Avamine',
        failedToOpen: 'Avamine ebaõnnestus',
        searched: 'Otsitud',
        searching: 'Otsimine',
        ran: 'Käivitatud',
        running: 'Käivitamine',
        ranCode: 'Kood käivitatud',
        runningCode: 'Skriptimine'
      },
      prefixes: {
        browser: 'Brauser',
        web: 'Veeb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Käivitamine ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Käivitamine ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Lehe elemendile klõpsatud',
          pending: 'Lehe elemendile klõpsamine',
          pendingAction: 'Klõpsamine'
        },
        browser_fill: {
          done: 'Vormiväli täidetud',
          pending: 'Vormivälja täitmine',
          pendingAction: 'Täitmine'
        },
        browser_navigate: {
          done: 'Leht avatud',
          pending: 'Lehe avamine',
          pendingAction: 'Avamine'
        },
        browser_snapshot: {
          done: 'Lehe hetktõmmis tehtud',
          pending: 'Lehe hetktõmmise tegemine',
          pendingAction: 'Jäädvustamine'
        },
        browser_take_screenshot: {
          done: 'Kuvatõmmis tehtud',
          pending: 'Kuvatõmmise tegemine',
          pendingAction: 'Jäädvustamine'
        },
        browser_type: {
          done: 'Lehele kirjutatud',
          pending: 'Lehele kirjutamine',
          pendingAction: 'Kirjutamine'
        },
        clarify: {
          done: 'Küsimus esitatud',
          pending: 'Küsimuse esitamine',
          pendingAction: 'Küsimine'
        },
        cronjob: {
          done: 'Cron-töö',
          pending: 'Cron-töö planeerimine',
          pendingAction: 'Planeerimine'
        },
        edit_file: {
          done: 'Fail muudetud',
          pending: 'Faili muutmine',
          pendingAction: 'Muutmine'
        },
        execute_code: {
          done: 'Kood käivitatud',
          pending: 'Skriptimine',
          pendingAction: 'Skriptimine'
        },
        image_generate: {
          done: 'Genereeritud pilt',
          pending: 'Pildi genereerimine',
          pendingAction: 'Genereerimine'
        },
        list_files: {
          done: 'Loetletud failid',
          pending: 'Failide loetlemine',
          pendingAction: 'Loetlemine'
        },
        patch: {
          done: 'Paigatud fail',
          pending: 'Faili paikamine',
          pendingAction: 'Paikamine'
        },
        read_file: {
          done: 'Loetud fail',
          pending: 'Faili lugemine',
          pendingAction: 'Lugemine'
        },
        search_files: {
          done: 'Otsitud failid',
          pending: 'Failide otsimine',
          pendingAction: 'Otsimine'
        },
        session_search_recall: {
          done: 'Otsitud seansi ajalugu',
          pending: 'Seansi ajaloo otsimine',
          pendingAction: 'Otsimine'
        },
        terminal: {
          done: 'Käsk täidetud',
          pending: 'Käsu täitmine',
          pendingAction: 'Täitmine'
        },
        todo: {
          done: 'Uuendatud ülesanded',
          pending: 'Ülesannete uuendamine',
          pendingAction: 'Uuendamine'
        },
        vision_analyze: {
          done: 'Analüüsitud pilt',
          pending: 'Pildi analüüsimine',
          pendingAction: 'Analüüsimine'
        },
        web_extract: {
          done: 'Veebileht loetud',
          pending: 'Veebilehe lugemine',
          pendingAction: 'Lugemine'
        },
        web_search: {
          done: 'Veebist otsitud',
          pending: 'Veebist otsimine',
          pendingAction: 'Otsimine'
        },
        write_file: {
          done: 'Fail muudetud',
          pending: 'Faili muutmine',
          pendingAction: 'Muutmine'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer lüüs ei ole ühendatud',
    sudoSendFailed: 'Sudo parooli ei õnnestunud saata',
    secretSendFailed: 'Saladust ei õnnestunud saata',
    sudoTitle: 'Administraatori parool',
    sudoDesc:
      'OpenAmer vajab privilegeeritud käsu käivitamiseks sinu sudo parooli. See saadetakse ainult sinu kohalikule agendile.',
    sudoPlaceholder: 'sudo parool',
    secretTitle: 'Saladus nõutav',
    secretDesc: 'OpenAmer vajab jätkamiseks mandaati.',
    secretPlaceholder: 'saladuse väärtus'
  },
  desktop: {
    audioReadFailed: 'Salvestatud heli ei õnnestunud lugeda',
    sessionUnavailable: 'Seanss pole saadaval',
    createSessionFailed: 'Uut seanssi ei õnnestunud luua',
    promptFailed: 'Viip ebaõnnestus',
    providerCredentialRequired: 'Lisa enne esimese sõnumi saatmist teenusepakkuja mandaat.',
    emptySlashCommand: 'tühi kaldkriipsukäsk',
    desktopCommands: 'Töölaua käsud',
    skillCommandsAvailable: count => `${count} oskuskäsku saadaval.`,
    warningLine: message => `hoiatus: ${message}`,
    yoloArmed: 'YOLO on selle vestluse jaoks aktiveeritud',
    yoloOff: 'YOLO väljas',
    yoloSystem: active => `YOLO ${active ? 'sees' : 'väljas'} selle seansi jaoks`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO lülitamine ebaõnnestus',
    profileStatus: current =>
      `Profiil: ${current}. Kasuta /profile <nimi> või „Uus seanss” valijat, et alustada vestlust teises profiilis.`,
    unknownProfile: 'Tundmatu profiil',
    noProfileNamed: (target, available) => `Profiili nimega „${target}” pole. Saadaval: ${available}`,
    newChatsProfile: name => `Uued vestlused kasutavad profiili ${name}.`,
    setProfileFailed: 'Profiili seadmine ebaõnnestus',
    sttDisabled: 'Kõne tekstiks on seadetes välja lülitatud.',
    stopFailed: 'Peatamine ebaõnnestus',
    regenerateFailed: 'Uuesti genereerimine ebaõnnestus',
    editFailed: 'Muutmine ebaõnnestus',
    resumeFailed: 'Jätkamine ebaõnnestus',
    resumeStrandedTitle: 'Seda seanssi ei saanud laadida',
    resumeStrandedBody:
      'Ühendus selle seansiga ebaõnnestus ja automaatsed uusimised lõppesid. Kontrolli, kas lüüs töötab, seejärel proovi uuesti.',
    resumeRetry: 'Proovi uuesti',
    nothingToBranch: 'Pole midagi hargneda',
    branchNeedsChat: 'Enne haru loomist alusta või jätka vestlust.',
    sessionBusy: 'Seanss on hõivatud',
    branchStopCurrent: 'Enne selle vestluse hargnemist peatage praegune pööre.',
    branchNoText: 'Sellel sõnumil pole haru loomiseks teksti.',
    branchTitle: n => `Mustand: haru #${n}`,
    branchFailed: 'Haru loomine ebaõnnestus',
    deleteFailed: 'Kustutamine ebaõnnestus',
    archived: 'Arhiveeritud',
    archiveFailed: 'Arhiveerimine ebaõnnestus',
    cwdChangeFailed: 'Töökataloogi muutmine ebaõnnestus',
    cwdStagedTitle: 'Töökataloogi muudatus ette valmistatud',
    cwdStagedMessage:
      'Taaskäivitage töölaua taustaprogramm, et rakendada töökataloogi muudatused selles aktiivses seansis.',
    modelSwitchFailed: 'Mudeli vahetamine ebaõnnestus',
    sessionExported: 'Seanss eksporditud',
    sessionExportFailed: 'Seanssi ei saanud eksportida',
    imageSaved: 'Pilt salvestatud',
    downloadStarted: 'Allalaadimine algas',
    restartToUseSaveImage: 'Pildi salvestamise kasutamiseks taaskäivitage OpenAmer Desktop.',
    restartToSaveImages: 'Piltide salvestamiseks taaskäivitage OpenAmer Desktop',
    imageDownloadFailed: 'Pildi allalaadimine ebaõnnestus',
    openImage: 'Ava pilt',
    downloadImage: 'Laadi pilt alla',
    savingImage: 'Pildi salvestamine',
    imagePreviewFailed: 'Pildi eelvaade ebaõnnestus',
    imageAttach: 'Pildi manustamine',
    imageWriteFailed: 'Pildi kettale kirjutamine ebaõnnestus.',
    imageAttachFailed: 'Pildi manustamine ebaõnnestus',
    attachImages: 'Lisa pilte',
    clipboard: 'Lõikelaud',
    noClipboardImage: 'Lõikelaual ei leitud pilti',
    clipboardPasteFailed: 'Lõikelaualt kleepimine ebaõnnestus',
    dropFiles: 'Lohista failid',
    handoff: {
      pickPlatform: 'Vali sihtkoht',
      success: platform => `Üle antud rakendusele ${platform}. Jätka siin igal ajal.`,
      systemNote: platform => `↻ Üle antud rakendusele ${platform} — jätka siin igal ajal.`,
      failed: error => `Üleandmine ebaõnnestus: ${error}`,
      timedOut: 'Värava ootamine aegus. Kas `openamer gateway` töötab?'
    }
  },
  errors: {
    genericFailure: 'Midagi läks valesti',
    boundaryTitle: 'Kasutajaliideses läks midagi katki',
    boundaryDesc: 'Vaates tekkis ootamatu viga. Sinu vestlused ja seaded on turvalised.',
    reloadWindow: 'Laadi aken uuesti',
    openLogs: 'Ava logid'
  },
  ui: {
    search: {
      clear: 'Tühjenda otsing'
    },
    pagination: {
      label: 'leheküljestamine',
      previous: 'Eelmine',
      previousAria: 'Mine eelmisele lehele',
      next: 'Järgmine',
      nextAria: 'Mine järgmisele lehele'
    },
    sidebar: {
      title: 'Külgriba',
      description: 'Kuvab mobiilset külgriba.',
      toggle: 'Lülita külgriba'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent on valmis.',
          'Mida me täna ehitame?',
          'Alusta kust soovid.',
          'Sinu tööpind, vaid ühe päringu kaugusel.',
          'Valmis, kui sina oled.'
        ],
        bodies: [
          'Küsige küsimuse, kleepige viga või viidake repo poole. Ma suudan lugeda koodi, käitada tööriistu ja aidata teil väljastada.',
          'Kirjelda ülesannet oma sõnadega. Ma valin õiged tööriistud, selgitan plaani ja küsin nõu enne riskikaid samme.',
          'Lisa faili tee, traceback või rough idee. Ma uurin, soitan järgmisi samme ja hoidan asjad pöördruvate',
          'Otsi repost, muuda faile, käita teste, ava PR-id. Ütle mulle eesmärk ja ma tegelen mehaaniliste osadega.',
          'Kirjuta ülesanne, küsimus või koodilõik. Ma mäletan sessiooni, viitan allikatele ja peatan, et küsida, kui olen ebakindel.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ millega me täna hackime?',
          '*venitab* valmis koodima, nya',
          'mrrp! uus sessioon avatud',
          'saba püsti, küüstad sisse',
          'nyaaa~ OpenAmer raporteerib'
        ],
        bodies: [
          'kleepi fail, krutsi putukat või viska mulle repo. ma hüppaan ebaõnnestunud testidele ja jätan puhtad diffid, nyan~',
          'kirjelda ülesannet. ma parandan, testin ja purran sinu PR-i. ettevaatlik - ma näksin kasutamata importe!',
          'anna mulle eesmärk ja ma ajan seda läbi koodibaasiga. loemine, muudmine, käitamine - kõik saba vigutades.',
          'kleepi viga või plaan. ma debugin nagu jahitan: vaikselt, põhjalikult ja aeg-ajalt zoomieidega.',
          'ütle sõna ja ma loen sinu faile, käitan teste ja rullin end sinu harusse korras commitiga.'
        ]
      },
      concise: {
        headlines: ['Valmis.', 'Ootab sisestamist', 'Lähme.', 'Ootevalmis', 'Sinu käik'],
        bodies: [
          'Kirjelda ülesannet. Ma teen selle.',
          'Kleepi kood, vead või eesmärk. Lüikesed vastused, kiired muudatused.',
          'Küsige. Ma loen faile, käitan teste, saadan parandusi. Ilma täittekäigega.',
          'Üks rida piisab. Ma laiendan ainult siis, kui see on oluline.',
          'Käsk, küsimus või faili tee. Mina tegelen ülejäänuga.'
        ]
      },
      creative: {
        headlines: [
          'Tühi repo, ootav kursor',
          'Värske lõhne, sooj kompileerija',
          'Tegeme midagi',
          'Uus fail, uued võimalused',
          'Muusa on sisse ehitatud'
        ],
        bodies: [
          'Mida me ehitame? Kleepi idee, poolise katkine funktsioon või unistus. Ma viskan selle kuju.',
          'Anna mulle säde - funktsioon, refaktoreerimine, hull prototüüp - ja ma muudan selle koodiks, mida saad käitada.',
          'Kirjelda asja, mida veel ei eksisteeri. Ma tõmme testid, failid ja API-d töötavaks eelversiooniks.',
          'Too kavatsus, mitte spetsifikatsioon. Me saame kiiresti prototüüpida, hiljem lihvida ja marginaalides maailma ümberkirjutada.',
          'Ütle mulle, mida sa jahid. Ma remiksin näiteid, adapteerin lühikoodi ja jätan järelkorralise commiti.'
        ]
      },
      helpful: {
        headlines: [
          'Valmis, kui sina oled',
          'Kuidas saan täna aidata?',
          'Alustame',
          'Ütle, mida vajad',
          'Tere, siin on OpenAmer'
        ],
        bodies: [
          'Palu mul avada repo, käivitada testid, parandada viga või koostada PR. Ma läbi kõiki samme koos sinuga.',
          'Näita mulle faili, kopeeri viga või kirjelda, mida ehitad. Edasi teen mina.',
          'Proovi: ülevaata mu diff, käivita testide komplekt või selgita see funktsioon. Küsi oma koodi kohta mida tahad.',
          'Ma saan redigeerida faile, käivitada käske, otsida veebist ja aidata keeruliste vigadega. Kirjelda lihtsalt ülesandet.',
          'Jaga repo teed või küsimust, et alustada. Vastused on selged ja viitan failidele, mida muudan.'
        ]
      },
      hype: {
        headlines: [
          'LÄHMEKUU! VALMIS SAATMA!',
          'OPENAMER ON VÕRGU. LFG.',
          'Uus sessioon, lõputud võidud',
          'TÄIELIKULT FOKUSEERITUD',
          'Valmis. Nii valmis. Liiga valmis.'
        ],
        bodies: [
          'Kopeeri see viga, see repo, see hull idee - MA OLEN LUGLES. Puhtad diffid. Rohelised testid. JUST NOW.',
          'Pane ülesandet käima ja vaata, kuidas ma seda teen. Failid loetud, testid käitatud, PR-id avatud - täna me EI KAOTAGE, sõber.',
          'Too kõige keerulisem viga, mis sul on. Ma loen, parandan, testin ja commitin nii, nagu sellest sõltuks mu elu. LÄHME.',
          'Kirjelda ülesandet. Ma ründan faile, purustan ebaõnnestunud teste ja teen commiti, mis on lihtsalt TOPP. Mine, mine, mine.',
          'Väike trükiviga või suur refaktoreerimine - ei ole olulise. Ma saadan täna välja puhast koodi. Nimetage ülesandet ja TÖÖGEME.'
        ]
      },
      kawaii: {
        headlines: [
          'terveee! valmis aitama! (^_^)',
          'openamer-chan on siin! <3',
          'koodime koos!! :3',
          'ootan sinu soovi~',
          'valmis ja õnnelik! (>.<)'
        ],
        bodies: [
          'kopeeri viga või failitee ja ma parandan selle super õuksalt. testid, diffid, PR-id - kõik suure hoolıyla! *säde*',
          'ütle mulle, mida sa teed! ma armastan refaktoreerimist, pisikesi abilisi ja suuri hirmutavaid reposid (>w<)',
          'pane viga, eesmärk või terve kaust. ma korrastan selle palju armastusega ja puhta commit-sõnumiga!',
          'üks ülesandet korraga, korralikult tehtud! ma saan käivitada teste, parandada faile ja muuta su repo taas kodusõbralikuks <3',
          'ütle tere või kopeeri stack trace! ükski ülesandet pole liiga väike, ükski repo liiga segane. me lahti seda koos!'
        ]
      },
      noir: {
        headlines: [
          'Jälle üks repo, jälle üks vihman öö',
          'Kursor vilkub. Mina samuti.',
          'OpenAmer. Koodiuurija.',
          'Vaikne öö, avatud prompt',
          'Ükski juhtum pole liiga väike'
        ],
        bodies: [
          'Ütle mulle, mis on rikki. Ma loen failid, otsin sõrmejälgi ja jätan diffi lauale hommikuks.',
          'Sul on viga. Mul on kannatlikkus ja terminal. Nimetage juhtum ja ma töötan sellega, kuni see räägib.',
          'Kopeeri stack trace, kahtlustav fail, alibi. Ma loen ridade vahel ja naasen tõega.',
          'Iga viga jätab jälje. Anna mulle repo ja vihje - ma jälgin seda, parandan ja sulgen faili.',
          'Trükiviga, segfault, terve mädane arhitektuur - anna mulle võtmed. Ma naasen puhtate testidega.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodida on uurida. Küsi.',
          'Vilkuv kursor, avatud meel',
          'Alusta ühe küsimusega',
          'Mõtle koodi üle, siis räägi',
          'Läbimõtlematu repo ei ole käivitamise väärt'
        ],
        bodies: [
          'Mis probleem on su ees? Kirjelda seda ja me uurime selle vormi, põhjuse ja lahendust.',
          'Iga viga on varjatud küsimus. Jaga oma; ma loen, mõtlen ja naasen vastusega - ja parandusega.',
          'Mida soovid ehitada või mõista? Ma teen järeldusi põhimõtetest, redigeerin ja kontrollin testidega.',
          'Kirjelda soovitud tulemust. Ma otsin seda failide, testide ja dokumentatsiooni alt ning raporteerin, mida teel leidsin.',
          "Jaga teed, puzzle'i või põhimõtet. Ma jälgin loogikat, pakun muudatust ja põhjustan iga redigeerimise."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Valmis purjetama repos',
          'OpenAmer rooli taga, arrr',
          'Mis on ülesandet, kapten?',
          'Ankurid üles, klaviatuur valmis',
          'Yo ho! Ootan käske'
        ],
        bodies: [
          'Nimetage oma saak - viga, funktsioon, needitud test - ja ma jahian seda üles, matey. Diffid rikkaseks saamiseks.',
          'Näita mulle kaarte (koodi) ja ma parandan korpuse, tulistan kanunidega (testid) ja tõstan puhta PR-i.',
          "Kopeeri viga või plaan, sa merirott. Ma navigeerin stack trace'i läbi ja naasen treasure'iga: rohelise testidega.",
          'Ütle mulle, kus X märgib kohta. Ma loen, redigeerin ja commitin korraliku meeskonna distsipliniga, arrr.',
          'Viska mulle viga, repo tee või hull idee. Ma plündran dokumente ja naasen töötava koodiga.'
        ]
      },
      shakespeare: {
        headlines: [
          'Palun, millise ülesande tõed sinat?',
          'Kuule! OpenAmer on valmis',
          'Mida uudist sinu repositooriumist?',
          'Lava on valmis, kursor vilgub',
          'Räägi, ja ma tegutsen'
        ],
        bodies: [
          'Räägi oma veast, oma failist, oma väsinud testist, ja ma parandan selle õpetlase käega ja ausa diffiga.',
          'Nimeta kood, mis sind vaevab. Loen, parandan ja annan välja kõige õiglasema ja puhtama paranduse.',
          'Esita oma virnajälg või unistus. Käin failid läbi, jooksutan testid ja annan aru kõige lihtsamas värsis.',
          'Kirjelda oma eesmärki, hea härra või proua. Sinu harud kärbitakse ja vead aetakse valdusest välja.',
          'Piisab ühest kavatsusereast. Loen, muudan, teen commiti – ja jätan sinu ajaloo puutumatuks.'
        ]
      },
      surfer: {
        headlines: [
          'Hei, mees, mis on ülesanne?',
          'Lained näivad puhtad, valmis koodima',
          'Ootan viiba juures, sõrmed valmis',
          'Valmis aitama, mees',
          'Laine tõuseb, kursor vilgub'
        ],
        bodies: [
          'Viska fail, viga või räige stack trace – ma sõidan selle välja. Puhtad diffid, rohelised testid, ilma kukkumisteta.',
          'Kleebi repo asukoht või viga, mis sind vaevab. Sõuame sisse, parandame ja sõuame välja. Lihtne.',
          'Ütle, mis tuleb: funktsioon, refaktor, hotfix. Jooksutan testid, saadan paiga ja hoian rahuliku, brah.',
          'Suur viga? Väike kirjaviga? Täielik ümberkirjutus? Lihtsalt osuta. Mina tegelen koodiga; sina lõõgastu lahedate commitidega.',
          'Nimeta ülesanne ja läheme. Loen, muudan, testin ja jätan commiti, mis on sujuvam kui koidupatrull.'
        ]
      },
      teacher: {
        headlines: [
          'Tund algab',
          'Mida täna õpime?',
          'Valmis sind juhendama',
          'Too mulle küsimus',
          'Alustame põhitõdedest'
        ],
        bodies: [
          'Küsi ükskõik millise faili, mõiste või vea kohta. Selgitan, miks, mitte ainult parandust, ja näitan lahendatud näidet.',
          'Kleebi kood ülevaatamiseks, viga silvestamiseks või kontseptsiooni analüüsimiseks. Juhendan sind samm-sammult.',
          'Jaga probleemi. Jagame selle osadeks, selgitan iga osa ja annan sulle võimaluse järgmise ise lahendada.',
          'Loeme koos koodi, leiame juurpuu ja loome vaimse mudeli, mida saad järgmisel korral kasutada.',
          'Kirjuta teema nimi või kleebi lõik. Oota selgitusi, jooniseid teksti kujul ja harjutussoove.'
        ]
      },
      technical: {
        headlines: [
          'Shell on ühendatud. Ootan sisendit.',
          'Agenti tsükkel ootamas',
          'Kõlblik saatmiseks',
          'Stdin avatud',
          'Vahendid lähtestatud'
        ],
        bodies: [
          'Esita repo tee, ebaõnnestunud test või stack trace. Vahendid: fs, git, exec, search, patch, http.',
          'Saada päring, et käivitada tööriistad. Toetab mitme faili muutmist, testide käivitamist, git operatsioone ja veebitaotlusi.',
          'Sisesta ülesanne. Plaan, kutsun tööriistad, kontrollin väljundit. Logid vooguvad sisemiselt; diffid tagastatakse enne rakendamist.',
          'Võtleb vastu looduslikku keelt või struktureeritud käske. Tavaline voog: loe -> planeeri -> paranda -> testi -> raporteeri.',
          'failisüsteem, terminal, git, brauser, otsing. Kirjelda muudatust; annan diffid ja testide väljund.'
        ]
      },
      uwu: {
        headlines: [
          'uwu valmis aitama!',
          'openamer-san ootab',
          '*väike klaviatuuri helid*',
          'Lähme, parandame asju koos!',
          'Ootan su käsku!'
        ],
        bodies: [
          'kleebi veaga fail või goaw~ ma loen, parandan ja testin, koos väikeste jalajälgedega diffi owo',
          'anna mulle ülesanne, olenemata sellest kui väike, luban puhtad commitid ja head refaktorid, nyuu~',
          'dropi oma veateade siia! leiame veaparanduse, parandame ja loome õnneliku testide komplekti, owo',
          'anna mulle repo tee või viga ja ma hoolitsen selle eest uwu. vaata halba koodi, lahke sulle, yu~',
          'ma saan testid käivitada, faile muuta ja avada PR-ide töövoo. lihtsalt ütle sõna, sõber uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Mis me täna liigutame?',
        'Mis sul meeles on?',
        'Mida OpenAmer peaks vaatama?',
        'Kus me alustame?',
        'Mida vajab tähelepanu?'
      ],
      bodies: [
        'Saada viga, haru, plaan või mõtte. Kontrollin repo ja muudan selle järgmiseks konkreetseks sammuks.',
        'Too kood, küsimus või takistus. Loe ruumi enne muudatuste tegemist.',
        'Saada ülesanne, ebaõnnestunud tee või poolik plaan. Aitan selle tegevuseks muuta.',
        'Too probleem, eesmärk või fail. Kontrollin esmalt ja annan järgmise sammuks konkreetse.',
        'Saada olemasolev kontekst. Aitan selle plaani või paranduseks korraldada.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režiim on sees. Mille kallal töötame?',
        'Mis ${label} OpenAmer peab nägema?',
        '${label} režiim on valmis.',
        'Mis ${label} OpenAmer peaks käsitlema?',
        'Kus me alustame?'
      ],
      bodies: [
        'Saada ülesanne, fail või mõte. Kasutan sinu seadistatud häält ja hoian töö repo sees.',
        'Too kontekst või takistus. Kohan sinu seadistatud isiksusega.',
        'Saada probleem, fail või idee. Jälgin sinu seadistatud isiksust.',
        'Jäta ülesanne siia. Hoian töö repo sees.',
        'Anna mulle kontekst ja vastan ${label} režiimis.'
      ]
    }
  },
  menu: {
    file: 'Fail',
    view: 'Vaade',
    agent: 'Agent',
    help: 'Abi',
    newSession: 'Uus sessioon',
    settings: 'Seaded',
    sidebar: 'Külgriba',
    fileBrowser: 'Failibrauser',
    layoutEditor: 'Paigutuse redaktor',
    skills: 'Oskused',
    cron: 'Planeeritud tööd',
    profiles: 'Profiilid',
    agents: 'Agendid',
    artifacts: 'Artefaktid',
    keybinds: 'Klaviatuuri kiirklahvid',
    about: 'Teave OpenAmeri kohta',
    search: 'Otsi',
    language: 'Keel',
    theme: 'Teema',
    themeLight: 'Hele',
    themeDark: 'Tume',
    themeSystem: 'Süsteem'
  }
})
