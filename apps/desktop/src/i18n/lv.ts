import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// lv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lv = defineLocale({
  common: {
    apply: 'Piemērot',
    back: 'Atpakaļ',
    save: 'Saglabāt',
    saving: 'Saglabā…',
    cancel: 'Atcelt',
    change: 'Mainīt',
    choose: 'Izvēlēties',
    clear: 'Notīrīt',
    close: 'Aizvērt',
    collapse: 'Sakļaut',
    confirm: 'Apstiprināt',
    connect: 'Izveidot savienojumu',
    connecting: 'Savienošanās',
    continue: 'Turpināt',
    copied: 'Nokopēts',
    copy: 'Kopēt',
    copyFailed: 'Kopēšana neizdevās',
    delete: 'Dzēst',
    docs: 'Dokumentācija',
    done: 'Pabeigts',
    error: 'Kļūda',
    expand: 'Izvērst',
    failed: 'Neizdevās',
    formatJson: 'Formatēt JSON',
    free: 'Bez maksas',
    loading: 'Notiek ielāde…',
    notSet: 'Nav iestatīts',
    refresh: 'Atsvaidzināt',
    remove: 'Noņemt',
    replace: 'Aizstāt',
    retry: 'Mēģināt vēlreiz',
    run: 'Palaist',
    send: 'Sūtīt',
    set: 'Iestatīt',
    skip: 'Izlaist',
    update: 'Atjaunināt',
    tryHint: term => `Mēģiniet “${term}”`,
    on: 'Ieslēgts',
    off: 'Izslēgts'
  },
  fileMenu: {
    revealFinder: 'Rādīt Finder',
    revealExplorer: 'Rādīt File Explorer',
    revealFileManager: 'Atvērt mapē',
    revealInSidebar: 'Rādīt failu kokā',
    copyPath: 'Kopēt ceļu',
    copyRelativePath: 'Kopēt relatīvo ceļu',
    rename: 'Pārsaukt…',
    delete: 'Dzēst',
    renameTitle: 'Pārsaukt',
    renameLabel: 'Jauns nosaukums',
    deleteTitle: name => `Dzēst ${name}?`,
    deleteBody: 'Tas tiks pārcelts uz Miskasti — no turienes varat to atjaunot.',
    pathCopied: 'Ceļs nokopēts'
  },
  boot: {
    ready: 'OpenAmer Desktop ir gatavs',
    desktopBootFailedWithMessage: message => `Neizdevās palaist darbvirsmu: ${message}`,
    steps: {
      connectingGateway: 'Notiek savienojuma izveide ar darbvirsmas vārteju',
      loadingSettings: 'Notiek OpenAmer iestatījumu ielāde',
      loadingSessions: 'Notiek neseno sesiju ielāde',
      startingDesktopConnection: 'Notiek darbvirsmas savienojuma palaišana',
      startingOpenAmerDesktop: 'Notiek OpenAmer Desktop palaišana…'
    },
    errors: {
      backgroundExited: 'OpenAmer fona process ir beidzis darbu.',
      backgroundExitedDuringStartup: 'OpenAmer fona process beidza darbu startēšanas laikā.',
      backendStopped: 'Aizmugures sistēma apstājās',
      desktopBootFailed: 'Neizdevās palaist darbvirsmu',
      gatewayConnectionLost: 'Savienojums ar vārteju zaudēts',
      gatewaySignInRequired: 'Nepieciešama pieteikšanās vārtejā',
      ipcBridgeUnavailable: 'Darbvirsmas IPC tilts nav pieejams.'
    },
    failure: {
      title: 'OpenAmer neizdevās palaist',
      description:
        'Fona vārteja nestartējās. Pamēģiniet kādu no atkopšanas darbībām zemāk. Šeit nekas nedzēš jūsu sarunas vai iestatījumus.',
      remoteTitle: 'Nepieciešama pieteikšanās attālinātajā vārtejā',
      remoteDescription:
        'Jūsu attālinātās vārtejas sesija ir beigusies. Piesakieties vēlreiz, lai atkārtoti izveidotu savienojumu. Šeit nekas nedzēš jūsu sarunas vai iestatījumus.',
      retry: 'Mēģināt vēlreiz',
      repairInstall: 'Labot instalāciju',
      useLocalGateway: 'Izmantot vietējo vārteju',
      gatewaySettings: 'Vārtejas iestatījumi',
      back: 'Atpakaļ',
      openLogs: 'Atvērt žurnālus',
      repairHint: 'Labošana vēlreiz palaiž instalēšanas programu un jaunā datorā var aizņemt dažas minūtes.',
      remoteSignInHint: signInLabel =>
        `Atteikšanās no saglabātās attālinātā pārlūka sesijas un pēc tam atver ${signInLabel}. Izmantojiet “Izmantot vietējo vārteju”, lai pārslēgtos uz iebūvēto aizmugures sistēmu.`,
      signOutAndSignIn: 'Izrakstīties un pieteikties',
      remoteFailureHint: 'Pārbaudiet URL un pieteikšanos vārtejas iestatījumos vai pārslēdzieties uz vietējo vārteju.',
      hideRecentLogs: 'Paslēpt nesenos žurnālus',
      showRecentLogs: 'Rādīt nesenos žurnālus',
      signedInTitle: 'Esat pieteicies',
      signedInMessage: 'Notiek atkārtota savienošanās ar attālināto vārteju…',
      signInIncompleteTitle: 'Nepilnīga pieteikšanās',
      signInIncompleteMessage: 'Pieteikšanās logs aizvērās pirms autentifikācijas pabeigšanas.',
      signInFailed: 'Pieteikšanās neizdevās',
      signInToRemoteGateway: 'Pieteikties attālinātajā vārtejā',
      signInWithProvider: provider => `Pieteikties ar ${provider}`,
      identityProvider: 'savu identitātes nodrošinātāju'
    }
  },
  notifications: {
    region: 'Paziņojumi',
    hide: 'Paslēpt',
    show: 'Rādīt',
    more: count => `${count} vēl ${count === 1 ? 'paziņojums' : 'paziņojumi'}`,
    clearAll: 'Notīrīt visus',
    dismiss: 'Noraidīt paziņojumu',
    details: 'Detaļas',
    copyDetail: 'Kopēt detaļu',
    copyDetailFailed: 'Nevarēja nokopēt paziņojuma detaļu',
    backendOutOfDateTitle: 'Aizmugures sistēma ir novecojusi',
    backendOutOfDateMessage:
      'Jūsu OpenAmer aizmugures sistēma ir vecāka par šo darbvirsmas versiju un var nedarboties pareizi. Atjauniniet, lai tos saskaņotu.',
    installMethodUnsupportedTitle: 'Instalēšanas veids netiek atbalstīts',
    updateOpenAmer: 'Atjaunināt OpenAmer',
    updateReadyTitle: 'Atjauninājums ir gatavs',
    updateReadyMessage: count => `${count} jauna${count === 1 ? 'izmaiņa' : 'izmaiņas'} izmaiņa pieejama.`,
    seeWhatsNew: 'Skatīt jaunumus',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nepieciešama ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs noraidīja API atslēgu (401).',
      gatewayAuthFailed: 'Vārtejas autentifikācija neizdevās — pārbaudiet savu API_SERVER_KEY.',
      methodNotAllowed:
        'Darbvirsmas aizmugures sistēma noraidīja šo pieprasījumu (405 Method Not Allowed). Pamēģiniet restartēt OpenAmer Desktop.',
      microphonePermission: 'Mikrofona atļauja tika noraidīta.',
      openaiRejectedApiKey: 'OpenAI noraidīja API atslēgu.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI noraidīja API atslēgu (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS nepieciešama VOICE_TOOLS_OPENAI_KEY vai OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurējiet runas pārvēršanu tekstā, lai izmantotu balss režīmu.',
      couldNotStartSession: 'Nevarēja palaist balss sesiju',
      microphoneAccessDenied: 'Piekļuve mikrofonam tika noraidīta.',
      microphoneConstraintsUnsupported: 'Mikrofona ierobežojumi šajā ierīcē netiek atbalstīti.',
      microphoneFailed: 'Mikrofona kļūda',
      microphoneInUse: 'Mikrofonu jau izmanto cita lietotne.',
      microphonePermissionDenied: 'Mikrofona atļauja tika noraidīta.',
      microphoneStartFailed: 'Nevarēja sākt mikrofona ierakstīšanu.',
      microphoneUnsupported: 'Šī vide neatbalsta mikrofona ierakstīšanu.',
      noMicrophone: 'Mikrofons nav atrasts.',
      noSpeechDetected: 'Runa nav konstatēta',
      playbackFailed: 'Balss atskaņošana neizdevās',
      recordingFailed: 'Balss ierakstīšana neizdevās',
      transcriptionFailed: 'Balss transkribēšana neizdevās',
      transcriptionUnavailable: 'Balss transkribēšana vēl nav pieejama.',
      tryRecordingAgain: 'Pamēģiniet ierakstīt vēlreiz.',
      unavailable: 'Balss nav pieejama'
    },
    native: {
      approvalTitle: 'Nepieciešams apstiprinājums',
      approveAction: 'Apstiprināt',
      rejectAction: 'Noraidīt',
      inputTitle: 'Nepieciešama ievade',
      inputBody: 'OpenAmer gaida jūsu atbildi.',
      turnDoneTitle: 'OpenAmer pabeidza',
      turnDoneBody: 'Atbilde ir gatava.',
      turnErrorTitle: 'Gājiens neizdevās',
      backgroundDoneTitle: 'Fona uzdevums pabeigts',
      backgroundFailedTitle: 'Fona uzdevums neizdevās',
      creditsTitle: 'Kredīti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programmatūras renderēšana ir aktīva — konstatēts attālināts displejs (${reason}). GPU paātrinājums ir atspējots, lai novērstu mirgošanu.`
  },
  billingBlock: {
    titleOpenamer: 'Nav OpenAmer kredītu',
    titleProvider: provider => `Nav kredītu — ${provider}`,
    fallbackMessage: 'Jūsu kontā nav kredītu. Pievienojiet kredītus, lai turpinātu.',
    openBilling: 'Atvērt norēķinus',
    addCredits: 'Pievienot kredītus',
    dismiss: 'Noraidīt'
  },
  titlebar: {
    hideSidebar: 'Paslēpt sānu joslu',
    showSidebar: 'Rādīt sānu joslu',
    search: 'Meklēt',
    searchTitle: 'Meklēt sesijas, skatus un darbības',
    swapSidebarSides: 'Mainīt sānu joslas pusi',
    swapSidebarSidesTitle: 'Mainīt sesiju un failu pārlūka puses',
    hideRightSidebar: 'Paslēpt labo sānu joslu',
    showRightSidebar: 'Rādīt labo sānu joslu',
    muteHaptics: 'Izslēgt haptiku',
    unmuteHaptics: 'Ieslēgt haptiku',
    openSettings: 'Atvērt iestatījumus',
    openStarmap: 'Atvērt atmiņas grafu',
    openKeybinds: 'Tastatūras saīsnes',
    layoutEditor: 'Izkārtojuma redaktors',
    layoutEditorTitle: 'Izklājuma redaktors — ⌘-klikšķis atiestata izklājumu',
    minimize: 'Minimizēt',
    maximize: 'Maksimizēt',
    closeWindow: 'Aizvērt'
  },
  keybinds: {
    title: 'Tastatūras saīsnes',
    subtitle: open => `Noklikšķiniet uz saīsnes, lai to pārpiešķirtu · ${open} atver šo paneli vēlreiz.`,
    search: 'Meklēt saīsnes…',
    rebind: 'Pārpiešķirt',
    reset: 'Atiestatīt uz noklusējumu',
    resetAll: 'Atiestatīt visu',
    pressKey: 'Nospiediet taustiņu…',
    set: 'iestatīts',
    conflictWith: label => `Piesaistīts arī “${label}”`,
    categories: {
      composer: 'Komponēšana',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigācija',
      view: 'Skats'
    },
    actions: {
      'keybinds.openPanel': 'Atvērt tastatūras saīsnes',
      'nav.commandPalette': 'Atvērt komandu paleti',
      'nav.commandCenter': 'Atvērt komandu centru',
      'nav.settings': 'Atvērt iestatījumus',
      'nav.profiles': 'Atvērt profilus',
      'nav.skills': 'Atvērt prasmes',
      'nav.messaging': 'Atvērt saziņu',
      'nav.artifacts': 'Atvērt artefaktus',
      'nav.cron': 'Atvērt ieplānotos darbus',
      'nav.agents': 'Atvērt aģentus',
      'session.new': 'Jauna sesija',
      'session.newTab': 'Jaunas sesijas cilne',
      'session.newWindow': 'Jauns logs',
      'session.next': 'Nākamā sesija',
      'session.prev': 'Iepriekšējā sesija',
      'session.slot.1': 'Pārslēgties uz neseno sesiju 1',
      'session.slot.2': 'Pārslēgties uz neseno sesiju 2',
      'session.slot.3': 'Pārslēgties uz neseno sesiju 3',
      'session.slot.4': 'Pārslēgties uz neseno sesiju 4',
      'session.slot.5': 'Pārslēgties uz neseno sesiju 5',
      'session.slot.6': 'Pārslēgties uz neseno sesiju 6',
      'session.slot.7': 'Pārslēgties uz neseno sesiju 7',
      'session.slot.8': 'Pārslēgties uz neseno sesiju 8',
      'session.slot.9': 'Pārslēgties uz neseno sesiju 9',
      'session.focusSearch': 'Meklēt sesijas',
      'session.togglePin': 'Piespraust / atspraust pašreizējo sesiju',
      'workspace.newWorktree': 'Jauns darba koks',
      'composer.focus': 'Fokusēt ievades lauku',
      'composer.modelPicker': 'Atvērt modeļa izvēlni',
      'composer.voice': 'Sākt / pārtraukt balss sarunu',
      'view.toggleSidebar': 'Pārslēgt sesiju sānjoslu',
      'view.toggleRightSidebar': 'Pārslēgt failu pārlūku',
      'view.toggleReview': 'Pārslēgt pārskata rūti',
      'view.showFiles': 'Rādīt failu pārlūku',
      'view.showTerminal': 'Pārslēgt termināli',
      'view.newTerminal': 'Jauns terminālis',
      'view.nextTerminal': 'Nākamais terminālis',
      'view.prevTerminal': 'Iepriekšējais terminālis',
      'view.closeTerminal': 'Aizvērt termināli',
      'view.terminalSelection': 'Sūtīt termināļa atlasi uz komponētāju',
      'view.closeTab': 'Aizvērt cilni',
      'view.reopenTab': 'Atkārtoti atvērt aizvērto cilni',
      'view.flipPanes': 'Mainīt sānjoslas pusi',
      'appearance.toggleMode': 'Pārslēgt gaišo / tumšo',
      'profile.default': 'Pārslēgties uz noklusējuma profilu',
      'profile.switch.1': 'Pārslēgties uz profilu 1',
      'profile.switch.2': 'Pārslēgties uz profilu 2',
      'profile.switch.3': 'Pārslēgties uz profilu 3',
      'profile.switch.4': 'Pārslēgties uz profilu 4',
      'profile.switch.5': 'Pārslēgties uz profilu 5',
      'profile.switch.6': 'Pārslēgties uz profilu 6',
      'profile.switch.7': 'Pārslēgties uz profilu 7',
      'profile.switch.8': 'Pārslēgties uz profilu 8',
      'profile.switch.9': 'Pārslēgties uz profilu 9',
      'profile.switch.10': 'Pārslēgties uz profilu 10',
      'profile.switch.11': 'Pārslēgties uz profilu 11',
      'profile.switch.12': 'Pārslēgties uz profilu 12',
      'profile.switch.13': 'Pārslēgties uz profilu 13',
      'profile.switch.14': 'Pārslēgt uz profilu 14',
      'profile.switch.15': 'Pārslēgt uz profilu 15',
      'profile.switch.16': 'Pārslēgt uz profilu 16',
      'profile.switch.17': 'Pārslēgt uz profilu 17',
      'profile.switch.18': 'Pārslēgt uz profilu 18',
      'profile.next': 'Nākamais profils',
      'profile.prev': 'Iepriekšējais profils',
      'profile.toggleAll': 'Pārslēgt visu profilu skatu',
      'profile.create': 'Izveidot profilu',
      'composer.send': 'Sūtīt ziņojumu',
      'composer.newline': 'Ievietot rindas pārtraukumu',
      'composer.steer': 'Vadīt notiekošo gājienu',
      'composer.queue': 'Ievietot ziņojumu rindā',
      'composer.sendQueued': 'Sūtīt nākamo rindā esošo gājienu',
      'composer.mention': 'Atsaukties uz failiem, mapēm, URL',
      'composer.slash': 'Slīpsvītras komandu palete',
      'composer.help': 'Ātrā palīdzība',
      'composer.history': 'Pārslēgt uzlecošo logu / vēsturi',
      'composer.cancel': 'Aizvērt uzlecošo logu · atcelt izpildi'
    }
  },
  language: {
    label: 'Valoda',
    description: 'Izvēlieties darbvirsmas saskarnes valodu.',
    saving: 'Notiek valodas saglabāšana…',
    saveError: 'Neizdevās atjaunināt valodu',
    switchTo: 'Mainīt valodu',
    searchPlaceholder: 'Meklēt valodas…',
    noResults: 'Valoda nav atrasta'
  },
  settings: {
    closeSettings: 'Aizvērt iestatījumus',
    exportConfig: 'Eksportēt konfigurāciju',
    importConfig: 'Importēt konfigurāciju',
    resetToDefaults: 'Atjaunot noklusējumus',
    resetConfirm: 'Atjaunot visus iestatījumus uz OpenAmer noklusējuma vērtībām?',
    exportFailed: 'Eksports neizdevās',
    resetFailed: 'Atiestatīšana neizdevās',
    nav: {
      providers: 'Nodrošinātāji',
      providerAccounts: 'Konti',
      providerApiKeys: 'API atslēgas',
      providerCustomEndpoints: 'Pielāgotie galapunkti',
      gateway: 'Vārteja',
      apiKeys: 'Rīki un atslēgas',
      keybinds: 'Tastatūras saīsnes',
      keysTools: 'Rīki',
      keysSettings: 'Iestatījumi',
      mcp: 'MCP',
      archivedChats: 'Arhivētās sarunas',
      about: 'Par',
      billing: 'Norēķini',
      notifications: 'Paziņojumi',
      plugins: 'Spraudņi',
      groups: {
        chat: 'Tērzēšana un atbildes',
        connect: 'Piekļuve un atslēgas',
        behavior: 'Uzvedība',
        surface: 'Saskarne',
        system: 'Sistēma'
      },
      appearanceViews: {
        display: 'Attēlojums',
        language: 'Valoda',
        pet: 'Pavadonis',
        theme: 'Tēma'
      },
      modelViews: {
        main: 'Galvenais modelis',
        fallback: 'Rezerves modeļi',
        auxiliary: 'Palīgmodeļi',
        subagents: 'Apakšagenti',
        moa: 'Aģentu sajaukums'
      }
    },
    plugins: {
      title: 'Darbvirsmas spraudņi',
      blurb:
        'UI paplašinājumi, kas ielādēti šajā lietotnē — iekļauti būvējumā vai ievietoti darbvirsmas spraudņu mapē (tostarp tie, ko raksta OpenAmer). Atspējošana izkrauj spraudni uzreiz, un izmaiņa saglabājas pēc restartiem.',
      count: n => `${n} instalēti`,
      openFolder: 'Atvērt spraudņu mapi',
      rescan: 'Pārskenēt',
      reveal: 'Rādīt failu pārvaldniekā',
      enable: 'Iespējot',
      disable: 'Atspējot',
      failed: 'neizdevās',
      empty: 'Vēl nav instalēts neviens darbvirsmas spraudnis.',
      kinds: {
        bundled: 'iekļauts',
        disk: 'diskā',
        runtime: 'izpildlaiks'
      },
      manage: 'Pārvaldīt aģenta papildinājumus'
    },
    notifications: {
      title: 'Paziņojumi',
      intro:
        'Vietējie darbvirsmas paziņojumi, atsevišķi no paziņojumiem lietotnē. Tie ir lokāli ierīcē — katrs dators saglabā savus iestatījumus.',
      enableAll: 'Ieslēgt paziņojumus',
      enableAllDesc: 'Galvenais slēdzis. Izslēdziet to, lai izslēgtu visus zemāk esošos paziņojumus.',
      focusedHint: 'Pabeigšanas brīdinājumi parādās tikai tad, kad OpenAmer darbojas fonā.',
      kinds: {
        approval: {
          label: 'Nepieciešams apstiprinājums',
          description: 'Kā komanda gaida, lai jūs to apstiprinātu vai noraidītu.'
        },
        input: {
          label: 'Nepieciešama ievade',
          description: 'OpenAmer uzdevis jautājumu vai pieprasa paroli vai noslēpumu.'
        },
        turnDone: {
          label: 'Atbilde gatava',
          description: 'Kārtika beidzās, kamēr OpenAmer darbojās fonā.'
        },
        turnError: {
          label: 'Kārtika neizdevās',
          description: 'Kārtika beidzās ar kļūdu.'
        },
        backgroundDone: {
          label: 'Fona uzdevums pabeigts',
          description: 'Fonā izpildīta termināļa komanda pabeidzās.'
        },
        credits: {
          label: 'Kredītu brīdinājumi',
          description: 'Kredītu piekļuve ir pauzēta vai atjaunota.'
        }
      },
      test: 'Sūtīt testa paziņojumu',
      testTitle: 'OpenAmer',
      testBody: 'Paziņojumi darbojas.',
      testSent:
        'Tests nosūtīts. Ja nekas neparādās, pārbaudiet savas OS paziņojumu atļaujas un Fokusa/Disturbēt režīmu.',
      testUnsupported: 'Šī sistēma neatbalsta vietējos paziņojumus.',
      completionSoundTitle: 'Pabeigšanas skaņa',
      completionSoundDesc: 'Skaņē, kad agenta kārta beidzas. Izvēlieties presetu un noklausīto šeit.',
      completionSoundPreview: 'Priekšskatīt'
    },
    sections: {
      model: 'Modelis',
      chat: 'Tērzēšana',
      appearance: 'Izskats',
      workspace: 'Darbvietā',
      safety: 'Drošība',
      memory: 'Atmiņa un konteksts',
      voice: 'Balss',
      advanced: 'Papildu'
    },
    searchPlaceholder: {
      about: 'Par OpenAmer Desktop',
      config: 'Meklēt iestatījumus...',
      gateway: 'Vārtu savienojums...',
      keys: 'Meklēt API atslēgas...',
      mcp: 'Meklēt MCP serverus...',
      sessions: 'Meklēt arhivētās sesijas...'
    },
    modeOptions: {
      light: {
        label: 'Gaišs',
        description: 'Spilgtas virsmas'
      },
      dark: {
        label: 'Tumšs',
        description: 'Telpa ar vāju gaismu'
      },
      system: {
        label: 'Sistēma',
        description: 'Sekot sistēmas izskatam'
      }
    },
    appearance: {
      title: 'Izskats',
      intro:
        'Šie ir tikai darbvirsmas attēlošanas iestatījumi. Režīms nosaka spilgtumu; motīvs nosaka akcentu paleti un sarunas stilu.',
      colorMode: 'Krāsu režīms',
      colorModeDesc: 'Izvēlieties fiksētu režīmu vai ļaujiet OpenAmer sekot jūsu sistēmas iestatījumiem.',
      toolViewTitle: 'Rīku izsaukumu attēlojums',
      toolViewDesc: 'Produkts paslēpj rīku neapstrādātos datus; Tehniskais rāda pilnus ievadus/izvadus.',
      uiScaleTitle: 'Saskarnes mērogs',
      uiScaleDesc: (percent: number) =>
        `Mērogo tekstu un vadīklas visā lietotnē. Darbojas arī Cmd/Ctrl ar +, - un 0. Pašlaik: ${percent}%.`,
      translucencyTitle: 'Loga caurspīdīgums',
      translucencyDesc: 'Skatiet savu darbvirsmu caur logu. Tikai macOS un Windows.',
      backdropTitle: 'Sarunas fons',
      backdropDesc: 'Nemanāms statujas attēls aiz sarunas.',
      embedsTitle: 'Iegultie saturs',
      embedsDesc:
        'Priekšskatījumi tiek ielādēti no trešo pušu vietnēm (YouTube, X, …). Vaicāt rāda marķieri, līdz apstiprināt katru; Vienmēr ielādē automātiski; Izslēgts patur tikai saites.',
      embedsAsk: 'Vaicāt',
      embedsAlways: 'Vienmēr',
      embedsOff: 'Izslēgts',
      embedsReset: (count: number) => `Atiestatīt ${count} atļauts${count === 1 ? 'pakalpojums' : 'pakalpojumi'}`,
      product: 'Produkts',
      productDesc: 'Draudzīgs rīku darbību attēlojums ar kodolīgiem kopsavilkumiem.',
      technical: 'Tehniskais',
      technicalDesc: 'Ietver neapstrādātus argumentus/rezultātus un zema līmeņa detaļas.',
      themeTitle: 'Motīvs',
      themeDesc: 'Tikai darbvirsmas paletes. Izvēlētais režīms tiek lietots virs tām.',
      themeProfileNote: profile => `Saglabāts profilam ${profile} — katram profilam ir savs motīvs.`,
      installTitle: 'Instalēt no VS Code',
      installDesc:
        'Ielīmējiet Marketplace paplašinājuma id (piem. dracula-theme.theme-dracula), lai pārvērstu savu krāsu motīvu darbvirsmas paletē.',
      installPlaceholder: 'izdevējs.paplašinājums',
      installButton: 'Instalēt',
      installing: 'Notiek instalēšana…',
      installError: 'Šo motīvu nevarēja instalēt.',
      installed: name => `“${name}” instalēts.`,
      removeTheme: 'Noņemt motīvu',
      importedBadge: 'Importēts',
      pet: {
        title: 'Mājdzīvnieks',
        intro:
          'Pievienojiet animētu petdex talismanu, kas peld pāri lietotnei un reaģē uz to, ko OpenAmer dara — skrien, kamēr tiek izpildīti rīki, svin panākumu gadījumā, ūnoras kļūdu gadījumā.',
        restartHint:
          'Mājdzīvniekiem nepieciešams ātrs restartēšana — pašreizējā lietotne sākās pirms šīs funkcijas pievienošanas. Aizvērt un atvērt OpenAmer no jauna, tad atgriezieties šeit.',
        on: 'Ieslēgts',
        off: 'Izslēgts',
        scaleTitle: 'Izmērs',
        scaleDesc: 'Mainiet peldošā talismana izmēru. Piemērojas visur uzreiz.',
        roamTitle: 'Klaiņot',
        roamDesc: 'Ļaujiet mājdzīvniekam brīvā laikā pa vienam klaiņot pa logu.',
        chooseTitle: 'Izvēlies mīluli',
        chooseDesc: 'Izvēloties vienu, tas tiek instalēts (ja nepieciešams) un kļūst aktīvs.',
        searchPlaceholder: 'Meklēt mīluļus…',
        unreachable: 'Nevarēja sasniegt petdex galeriju. Pārbaudi savienojumu un atver šo lapu no jauna.',
        noMatch: query => `Neviens mīlulis neatbilst "${query}".`,
        installedTag: 'instalēts',
        generatedTag: 'Ģenerēts',
        countCapped: (cap, total) => `Rāda ${cap} no ${total} — raksti, lai sašaurinātu.`,
        count: n => `${n} mājdzīvnieks${n === 1 ? 'mīlulis' : 'mīluļi'}.`,
        uninstall: name => `Atinstalēt ${name}`,
        delete: name => `Dzēst ${name}`,
        deleteTitle: name => `Dzēst ${name}?`,
        deleteBody: 'Tas neatgriezeniski dzēsīs mīluli — to nevarēs instalēt no jauna.',
        deleteConfirm: 'Dzēst',
        rename: name => `Pārdēvēt ${name}`,
        renameTitle: 'Pārdēvēt mīluli',
        renamePlaceholder: 'Nosauc mīluli',
        renameSave: 'Saglabāt',
        exportPet: name => `Eksportēt ${name}`,
        adoptFailed: slug => `Neizdevās adoptēt ${slug}`,
        uninstallFailed: slug => `Neizdevās atinstalēt ${slug}`,
        renameFailed: slug => `Neizdevās pārdēvēt ${slug}`,
        exportFailed: slug => `Neizdevās eksportēt ${slug}`,
        noneAvailable: 'Pašlaik nav pieejamu mīluļu, ko ieslēgt.',
        turnOnFailed: 'Neizdevās ieslēgt mīluli.',
        turnOffFailed: 'Neizdevās izslēgt mīluli.'
      },
      themeDescriptions: {
        cyberpunk: 'Neons zaļš uz melna — matrica terminālis',
        ember: 'Silto krāsā sarkans un bronza — kalvīšanas noskaņojums',
        midnight: 'Dziļš zili-violets ar vēsiem akcentiem',
        mono: 'Tīrs pelēktoņu — minimāls un koncentrēts',
        openamer: 'Stikla neitralie toņi ar OpenAmer ziliem akcentiem',
        'openamer-2026': 'Neitralie pelēkie, gandrīz melnās darbības, kapsuļveida redaktors — 2026. gada standarts',
        slate: 'Vēsi tīķļa zilā — koncentrēta izstrādātāju tēma',
        'openamer-2027': 'Slāņots papīra audekls, obsidiāna melnums, viens zils signāls — 2027. gada standarts'
      },
      themeSearchPlaceholder: 'Meklējiet savas tēmas vai VS Code Marketplace…',
      themeMarketplaceTag: 'No VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer darbvirsma',
      version: value => `Versija ${value}`,
      versionUnavailable: 'Versija nav pieejama',
      updates: 'Atjauninājumi',
      checkNow: 'Pārbaudīt tagad',
      checking: 'Notiek pārbaude…',
      seeWhatsNew: 'Skatīt jaunumus',
      updateNow: 'Atjaunināt tagad',
      releaseNotes: 'Izlaiduma piezīmes',
      onLatest: 'Jūs izmantojat jaunāko versiju.',
      installing: 'Notiek atjauninājuma instalēšana.',
      cantUpdate: 'Šo versiju nevar atjaunināt no lietotnes iekšpuses.',
      cantReach: 'Nevarējām sasniegt atjauninājumu serveri.',
      tapCheck: 'Pieskarieties “Pārbaudīt tagad”, lai meklētu atjauninājumus.',
      updateReady: count =>
        `Jauns atjauninājums ir gatavs (${count} ${count === 1 ? 'izmaiņa' : 'izmaiņas'} iekļauta).`,
      lastChecked: age => `Pēdējoreiz pārbaudīts ${age}`,
      justNowSuffix: ' · tikko',
      automaticUpdates: 'Automātiskie atjauninājumi',
      automaticUpdatesDesc: 'OpenAmer automātiski meklē atjauninājumus fonā un brīdina, kad tie ir gatavi.',
      branchCommit: (branch, commit) => `Zara ${branch} · Komits ${commit}`,
      never: 'nekad',
      justNow: 'tikko',
      minAgo: count => `pirms ${count} min`,
      hoursAgo: count => `pirms ${count} h`,
      daysAgo: count => `pirms ${count} dienām`
    },
    config: {
      none: 'Neviens',
      noneParen: '(nav)',
      builtinOnly: 'Tikai iebūvētie',
      notSet: 'Nav iestatīts',
      commaSeparated: 'ar komatu atdalītas vērtības',
      loading: 'Ielādē OpenAmer konfigurāciju...',
      emptyTitle: 'Nav ko konfigurēt',
      emptyDesc: 'Šajā sadaļā nav regulējamu iestatījumu.',
      failedLoad: 'Iestatījumus neizdevās ielādēt',
      autosaveFailed: 'Automātiskā saglabāšana neizdevās',
      imported: 'Konfigurācija importēta',
      invalidJson: 'Nederīgs konfigurācijas JSON',
      keepAwakeTitle: 'Neļaut datoram aizmigt',
      keepAwakeDesc:
        'Neļauj šai ierīcei aizmigt, lai ilgi vai pa nakti notiekošie darbi turpinātos. Displejs joprojām var aptumšoties.'
    },
    credentials: {
      pasteKey: 'Ielīmēt atslēgu',
      pasteLabelKey: label => `Ielīmēt ${label} atslēgu`,
      optional: 'Neobligāts',
      enterValueFirst: 'Vispirms ievadiet vērtību.',
      couldNotSave: 'Neizdevās saglabāt akreditācijas datus.',
      remove: 'Noņemt',
      getKey: 'Iegūt atslēgu',
      saving: 'Saglabā...'
    },
    envActions: {
      actionsFor: label => `Darbības ${label}`,
      credentialActions: 'Akreditācijas datu darbības',
      manageInKeys: 'Pārvaldīt sadaļā API atslēgas',
      docs: 'Dokumentācija',
      hideValue: 'Paslēpt vērtību',
      revealValue: 'Parādīt vērtību',
      replace: 'Aizstāt',
      set: 'Iestatīt',
      clear: 'Notīrīt'
    },
    gateway: {
      loading: 'Ielādē vārtejas iestatījumus...',
      unavailableTitle: 'Vārtejas iestatījumi nav pieejami',
      unavailableDesc: 'Darbvirsmas IPC tilts neatklāj vārtejas iestatījumus.',
      title: 'Vārtejas savienojums',
      envOverride: 'vides mainīgā pārraksts',
      intro:
        'OpenAmer Desktop pēc noklusējuma palaiž savu vietējo vārteju. Izmantojiet attālinātu vārteju, ja vēlaties, lai šī lietotne kontrolētu jau darbojošos OpenAmer aizmugurējo daļu citā datorā vai aiz uzticama starpniekservera. Tālāk izvēlieties profilu, lai tam būtu savs attālinātais resursdators.',
      appliesTo: 'Attiecas uz',
      allProfiles: 'Visi profili',
      defaultConnection: 'Noklusējuma savienojums katram profilam, kuram nav sava pārraksta.',
      profileConnection: profile =>
        `Savienojums tiek izmantots tikai tad, kad aktīvais profils ir “${profile}”. Izvēlieties “Izmantot noklusējuma vārteju”, lai noņemtu tā pārrakstu.`,
      envOverrideTitle: 'Šo darbvirsmas sesiju kontrolē vides mainīgie.',
      envOverrideDesc:
        'Noņemiet OPENAMER_DESKTOP_REMOTE_URL un OPENAMER_DESKTOP_REMOTE_TOKEN, lai izmantotu zemāk saglabāto iestatījumu.',
      modeTitle: 'Savienojuma režīms',
      localTitle: 'Vietējā vārteja',
      localDesc:
        'Palaidiet privātu OpenAmer aizmugures pakalpojumu uz localhost. Tas ir noklusējums un darbojas bezsaistē.',
      inheritTitle: 'Izmantot noklusējuma vārteju',
      inheritDesc: 'Noņemiet šī profila pārrakstu un izmantojiet noklusējuma savienojumu.',
      remoteTitle: 'Attālā vārteja',
      remoteDesc: 'Savienojiet šo darbvirsmas apvalku ar attālu OpenAmer aizmugures pakalpojumu.',
      remoteAuthHint:
        'Hostētās vārtejas izmanto OAuth vai lietotājvārdu un paroli; pašhostētās var izmantot sesijas tokenu.',
      cloudTitle: 'OpenAmer māknesis',
      cloudDesc: 'Piesakieties vienreiz OpenAmer Cloud un izvēlieties aģentus savā kontā — nav jāielīmē URL.',
      cloudSignInTitle: 'OpenAmer māknesis',
      cloudSignIn: 'Pieteikties OpenAmer Cloud',
      cloudSignedIn: 'Pieteicies OpenAmer Cloud',
      cloudNeedsSignIn: 'Pieteicieties OpenAmer Cloud, lai atklātu sava konta aģentus.',
      cloudSignedInDesc: 'Jūs esat pierakstījies. Tālāk izvēlieties aģentu; sesija atjauninās automātiski.',
      cloudAgentsTitle: 'Jūsu aģenti',
      cloudOrgPickerTitle: 'Izvēlieties organizāciju',
      cloudOrgSelect: 'Izvēlēties',
      cloudOrgChange: 'Mainīt organizāciju',
      cloudOrgRole: role => `Loma: ${role}`,
      cloudLoadingAgents: 'Ielādē jūsu aģentus…',
      cloudNoAgents: {
        before: 'Šajā kontā nav atrasts neviens aģents. Izveidojiet vienu ',
        linkText: 'OpenAmer portāls',
        after: ', pēc tam atjauniniet.'
      },
      cloudRefresh: 'Atjaunināt',
      cloudConnect: 'Savienot',
      cloudConnecting: 'Savieno…',
      cloudDiscoverFailed: 'Neizdevās ielādēt jūsu OpenAmer Cloud aģentus',
      cloudConnectFailed: 'Neizdevās savienoties ar šo aģentu',
      cloudSignInFailed: 'OpenAmer Cloud pierakstīšanās neizdevās',
      cloudSignedOutTitle: 'Izrakstījāties no OpenAmer Cloud',
      cloudSignedOutMessage: 'Notīrīta OpenAmer Cloud sesija.',
      cloudConnectedTitle: 'Savienots',
      cloudConnectedPill: 'Savienots',
      cloudConnectedTo: name => `Savienots ar ${name}.`,
      cloudAgentProvisioning: 'Notiek nodrošināšana…',
      cloudStatusLabel: status => `Statuss: ${status}`,
      remoteUrlTitle: 'Attālais URL',
      remoteUrlDesc:
        'Pamata URL attālajai vadības paneļa aizmugursistēmai. Tiek atbalstīti ceļa prefiksi, piemēram, /openamer.',
      probing: 'Pārbauda, kā šī vārteja autentificē…',
      probeError:
        'Vēl nevar sasniegt šo vārteju. Pārbaudiet URL — autentifikācijas metode parādīsies, tiklīdz tā atbildēs.',
      signedIn: 'Esat pierakstījies',
      signIn: 'Pierakstīties',
      signOut: 'Izrakstīties',
      signInWith: provider => `Pierakstīties ar ${provider}`,
      authTitle: 'Autentifikācija',
      authSignedInPassword:
        'Šī vārteja izmanto lietotājvārdu un paroli. Esat pierakstījies; sesija tiek atjaunināta automātiski.',
      authSignedInOauth: 'Šī vārteja izmanto OAuth. Esat pierakstījies; sesija tiek atjaunināta automātiski.',
      authNeedsPassword:
        'Šī vārteja izmanto lietotājvārdu un paroli. Pierakstieties, lai autorizētu šo darbvirsmas lietotni.',
      authNeedsOauth: provider =>
        `Šī vārteja izmanto OAuth. Pierakstieties ar ${provider}, lai autorizētu šo darbvirsmas lietotni.`,
      tokenTitle: 'Sesijas marķieris',
      tokenDesc:
        'Vadības paneļa sesijas marķieris, ko izmanto REST un WebSocket piekļuvei. Atstājiet tukšu, lai paturētu saglabāto marķieri.',
      existingToken: value => `Esošais marķieris ${value}`,
      savedToken: 'saglabāts',
      pasteSessionToken: 'Ielīmēt sesijas tokenu',
      testRemote: 'Pārbaudīt attālināto vārteju',
      saveForRestart: 'Saglabāt nākamajai pārstartēšanai',
      saveAndReconnect: 'Saglabāt un atkārtoti savienot',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Parādīt desktop.log failu pārvaldniekā — noder, ja vārteja netiek palaista.',
      openLogs: 'Atvērt žurnālus',
      incompleteTitle: 'Attālinātā vārteja nav pilnīga',
      incompleteSignIn: 'Ievadiet attālināto URL un piesakieties pirms pārslēgšanās uz attālināto.',
      incompleteToken: 'Ievadiet attālināto URL un sesijas tokenu pirms pārslēgšanās uz attālināto.',
      incompleteSignInTest: 'Ievadiet attālināto URL un piesakieties pirms pārbaudes.',
      incompleteTokenTest: 'Ievadiet attālināto URL un sesijas tokenu pirms pārbaudes.',
      enterUrlFirst: 'Vispirms ievadiet attālināto URL.',
      restartingTitle: 'Vārtejas savienojums tiek pārstartēts',
      savedTitle: 'Vārtejas iestatījumi saglabāti',
      restartingMessage:
        'OpenAmer Desktop atkārtoti savienosies, izmantojot saglabātos iestatījumus — čaula paliks atvērta.',
      savedMessage: 'Saglabāts nākamajai pārstartēšanai.',
      connectedTo: (baseUrl, version) => `Savienots ar ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Attālinātā vārteja sasniedzama',
      signedOutTitle: 'Izrakstīts',
      signedOutMessage: 'Attālās vārtejas sesija notīrīta.',
      failedLoad: 'Neizdevās ielādēt vārtejas iestatījumus',
      signInFailed: 'Neizdevās pierakstīties',
      signOutFailed: 'Neizdevās izrakstīties',
      testFailed: 'Attālās vārtejas tests neizdevās',
      applyFailed: 'Neizdevās piemērot vārtejas iestatījumus',
      saveFailed: 'Neizdevās saglabāt vārtejas iestatījumus',
      sshTitle: 'Savienot caur SSH',
      sshDesc:
        'OpenAmer tiek palaists attālajā resursdatorā pa SSH un tunelēts uz šo lietotni — nekas nav jāpalaiž vai jāatver pašam. Nepieciešama darbojoša uz atslēgām balstīta SSH piekļuve resursdatoram.',
      sshTrustHint:
        'Pirmā uzrādītā resursdatora atslēga tiek uzticēta un piesprausta; vēlākas izmaiņas tiek droši noraidītas.',
      sshHostTitle: 'Resursdators',
      sshHostDesc: 'lietotājs@resursdators vai resursdatora aizstājvārds no ~/.ssh/config.',
      sshHostPick: 'Atlasīt resursdatoru…',
      sshHostPickTitle: 'Resursdators',
      sshHostPickDesc: 'Resursdatora aizstājvārds no ~/.ssh/config vai Pielāgots, lai to ievadītu.',
      sshHostCustom: 'Pielāgots (ievadīt manuāli)…',
      sshUserTitle: 'Lietotājs',
      sshUserDesc: 'Tukšs = ~/.ssh/config vai pašreizējais lietotājs.',
      sshUserPlaceholder: 'no ~/.ssh/config',
      sshPortTitle: 'Ports',
      sshPortDesc: 'Tukšs = 22 vai ports, kas norādīts ~/.ssh/config.',
      sshKeyTitle: 'Identitātes fails',
      sshKeyDesc: 'Privātās atslēgas ceļš. Tukšs = ssh-agent vai ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer ceļš (neobligāts)',
      sshOpenAmerPathDesc: 'Pilnīgais ceļš uz attālinātā openamer izpildāmo failu. Tukšs = automātiska noteikšana.',
      sshOpenAmerPathPlaceholder: 'automātiska noteikšana',
      sshTestConnection: 'Pārbaudīt SSH',
      sshConnect: 'Savienoties',
      sshButtonsHint: 'Saglabāšana tiks piemērota nākamajā palaišanā. Savienoties pārveido savienojumu tūlīt.',
      sshReachable: (host, platform) => `Sasniedzams: ${host} (${platform}) — OpenAmer atrasts`,
      sshIncompleteHost: 'Pirms savienošanās ievadiet SSH resursdatoru.',
      sshErrUnreachable: 'Neizdevās sasniegt šo resursdatoru pēc SSH. Pārbaudiet resursdatoru, portu un tīklu.',
      sshErrAuth:
        'SSH autentifikācija neizdevās. Ielādējiet atslēgu ssh-agent (ssh-add) vai iestatiet IdentityFile failā ~/.ssh/config — OpenAmer palaiž ssh neinteraktīvā režīmā.',
      sshErrHostKey:
        'Resursdatora atslēga ir MAINĪJUSIES, kopš pēdējās savienošanās. Pārliecinieties, ka tas ir gaidīts, pēc tam izpildiet ssh-keygen -R <host> un savienojieties no jauna.',
      sshErrNotInstalled:
        'OpenAmer nav instalēts attālinātajā resursdatorā. Instalējiet to tur (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) vai iestatiet OpenAmer ceļu.',
      sshErrPlatform:
        'Neatbalstīta attālinātā platforma. OpenAmer datora SSH režīms atbalsta attālinātos resursdatorus ar Linux, macOS un Windows.',
      sshErrTimeout: 'SSH savienojuma laika limits beidzās. Resursdators var būt nesasniedzams vai miega režīmā.',
      sshErrUpdateRequired: 'Atjauniniet OpenAmer attālinātajā resursdatorā pirms savienošanās ar datora SSH režīmu.',
      sshErrUnknown: 'SSH savienojums neizdevās.'
    },
    keys: {
      loading: 'Notiek API atslēgu un akreditācijas datu ielādēšana...',
      failedLoad: 'API atslēgu ielāde neizdevās',
      empty: 'Šajā kategorijā vēl nekas nav konfigurēts.'
    },
    mcp: {
      loading: 'Ielādē MCP serverus...',
      failedLoad: 'MCP konfigurācijas ielāde neizdevās',
      nameRequiredTitle: 'Nepieciešams nosaukums',
      nameRequiredMessage: 'Piešķiriet šim MCP serverim konfigurācijas atslēgu.',
      objectRequired: 'Servera konfigurācijai jābūt JSON objektam',
      invalidJson: 'Nederīgs MCP JSON',
      saveFailed: 'Saglabāšana neizdevās',
      removeFailed: 'Noņemšana neizdevās',
      gatewayUnavailableTitle: 'Vārteja nav pieejama',
      gatewayUnavailableMessage: 'Pirms MCP pārlādes atkārtoti izveidojiet savienojumu ar vārteju.',
      reloadedTitle: 'MCP rīki pārlādēti',
      reloadedMessage: 'Jaunās rīku shēmas tiek piemērotas jaunām sarunām.',
      reloadFailed: 'MCP pārlāde neizdevās',
      savedTitle: 'MCP serveris saglabāts',
      savedMessage: name => `${name} tiek piemērots pēc MCP pārlādes.`,
      newServer: 'Jauns serveris',
      reload: 'Pārlādēt MCP',
      reloading: 'Pārlādē...',
      emptyTitle: 'Nav MCP serveru',
      emptyDesc: 'Pievienojiet stdio vai HTTP serveri, lai darītu pieejamus MCP rīkus.',
      disabled: 'atspējots',
      editServer: 'Rediģēt serveri',
      name: 'Nosaukums',
      serverJson: 'Servera JSON',
      remove: 'Noņemt',
      saveServer: 'Saglabāt serveri',
      test: 'Pārbaudīt savienojumu',
      testing: 'Pārbauda...',
      testOk: count => `Savienots — pieejams ${count} ${count === 1 ? 'rīks' : 'rīki'}`,
      testFailed: 'Savienojums neizdevās',
      enableServer: name => `Iespējot ${name}`,
      disableServer: name => `Atspējot ${name}`,
      serverEnabled: name => `${name} iespējots — attiecas uz jaunām sesijām.`,
      serverDisabled: name => `${name} atspējots — attiecas uz jaunām sesijām.`,
      toggleFailed: name => `Neizdevās pārslēgt ${name}`,
      tabServers: 'Serveri',
      tabCatalog: 'Katalogs',
      catalogLoading: 'Ielādē MCP katalogu...',
      catalogLoadFailed: 'MCP kataloga ielāde neizdevās',
      catalogEmpty: 'Nav pieejamu kataloga ierakstu.',
      catalogInstalled: 'Instalēts',
      catalogEnabled: 'Iespējots',
      catalogNeedsInstall: 'Jābūvē',
      catalogInstall: 'Instalēt',
      catalogInstalling: 'Notiek instalēšana...',
      catalogInstallStarted: name => `Notiek ${name} instalēšana... pēc pabeigšanas tiks piemērots jaunām sesijām.`,
      catalogInstallFailed: name => `Neizdevās instalēt ${name}`,
      catalogEnvPrompt: name => `${name} nepieciešami akreditācijas dati`,
      catalogEnvRequired: 'Pirms instalēšanas aizpildiet nepieciešamās vērtības.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} iespējots`,
      statusConnecting: 'Savieno…',
      statusNeedsAuth: 'Nepieciešama autentifikācija',
      statusError: 'Kļūda',
      statusOff: 'Izslēgts',
      allServers: 'Visi serveri',
      authenticatedTitle: 'Autentificēts',
      authenticatedMessage: (server, count) => `${server}: ${count} rīki`,
      waitingForBrowser: 'Gaida pārlūku…',
      authenticate: 'Autentificēt',
      unsavedConnect: 'Nav saglabāts — saglabājiet mcp.json, lai savienotos.',
      enableTool: tool => `Iespējot ${tool}`,
      disableTool: tool => `Atspējot ${tool}`,
      noOutput: 'Vēl nav izvades.'
    },
    model: {
      loading: 'Ielādē modeļa konfigurāciju...',
      appliesDesc:
        'Attiecas uz jaunām sesijām. Izmantojiet modeļa atlasītāju ievades laukā, lai nekavējoties nomainītu aktīvo tērzēšanu.',
      provider: 'Sniedzējs',
      model: 'Modelis',
      applying: 'Piemēro...',
      defaultsLabel: 'Noklusējumi',
      reasoning: 'Spriešana',
      reasoningOff: 'Izslēgts',
      defaultsFailed: 'Neizdevās saglabāt modeļa noklusējumus',
      auxiliaryTitle: 'Palīgmodeļi',
      resetAllToMain: 'Atiestatīt visus uz galveno',
      auxiliaryDesc:
        'Palīguzdevumi pēc noklusējuma darbojas ar galveno modeli. Lai mainītu, piešķiriet jebkuram uzdevumam atsevišķu modeli.',
      setToMain: 'Iestatīt uz galveno',
      change: 'Mainīt',
      autoUseMain: 'auto · izmantot galveno modeli',
      providerDefault: '(sniedzēja noklusējums)',
      fallbackAdd: 'Pievienot rezerves modeli',
      fallbackEmpty: 'Nav rezerves modeļu — tiek izmantots noklusējuma modelis, ja vien tas neizdodas.',
      notInCatalog: 'nav šī nodrošinātāja modeļu sarakstā — izsaukumi var pāriet uz rezerves modeli.',
      tasks: {
        vision: {
          label: 'Redze',
          hint: 'Attēlu analīze'
        },
        web_extract: {
          label: 'Tīmekļa izgūšana',
          hint: 'Lapas rezumēšana'
        },
        compression: {
          label: 'Saspiešana',
          hint: 'Konteksta saspiešana'
        },
        skills_hub: {
          label: 'Prasmju centrs',
          hint: 'Prasmju meklēšana'
        },
        approval: {
          label: 'Apstiprināšana',
          hint: 'Viedā autoapstiprināšana'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP rīku maršrutēšana'
        },
        title_generation: {
          label: 'Virsrakstu ģenerēšana',
          hint: 'Sesiju virsraksti'
        },
        curator: {
          label: 'Kurators',
          hint: 'Prasmju lietojuma pārskats'
        }
      },
      moaDesc:
        'Konfigurējiet nosauktos priekšstatījumus, kas parādās kā modeļi sadaļā Mixture of Agents. Agregators ir darbīgais modelis — tas izpilda katru rīku cikla posmu, un lielākā daļa izmaksas tiek rēķināta tā pakalpojuma sniedzējam.',
      staleAux: (count, names, provider) =>
        `${count} palīguzdevums${count === 1 ? '' : 's'} (${names}) joprojām darbojas uz ${provider}, nevis uz jūsu galvenā modeļa.`,
      otherProviders: 'citi pakalpojumu sniedzēji',
      setDefault: 'Iestatīt noklusējumu',
      addPreset: 'Pievienot priekšstatījumu',
      addReference: 'Pievienot atsauces modeli',
      aggregator: 'Agregators'
    },
    providers: {
      connectAccount: 'Savienot kontu',
      haveApiKey: 'Vai ir API atslēga?',
      intro:
        'Pierakstieties ar abonementu — nav jākopē API atslēga. OpenAmer palaiž pārlūka pierakstīšanos jūsu vietā, tepat lietotnē.',
      connected: 'Savienots',
      collapse: 'Sakļaut',
      connectAnother: 'Savienot citu pakalpojumu sniedzēju',
      otherProviders: 'Citi pakalpojumu sniedzēji',
      disconnect: 'Atvienot',
      disconnectInTerminal: 'Atvienot (terminālī izpilda noņemšanas komandu)',
      removeConfirm: provider => `Noņemt ${provider}?`,
      removeExternalGeneric: provider => `${provider} pārvalda tā pati CLI — noņemiet to tur.`,
      removeKeyManaged: provider => `${provider} tiek konfigurēts ar API atslēgu. Noņemiet to sadaļā API atslēgas.`,
      removeTerminalConfirm: (provider, command) =>
        `Atvienot ${provider}? Tas terminālī izpilda "${command}", lai notīrītu akreditācijas datus.`,
      removeTerminalRunning: provider => `Terminālī izpilda ${provider} atvienošanu…`,
      removedTitle: 'Konts noņemts',
      removedMessage: provider => `${provider} tika noņemts.`,
      failedRemove: provider => `Neizdevās noņemt ${provider}`,
      noProviderKeys: 'Nav pieejamu pakalpojumu sniedzēju API atslēgu.',
      searchKeys: 'Meklēt pakalpojumu sniedzējus…',
      noKeysMatch: 'Neviens pakalpojumu sniedzējs neatbilst meklējumam.',
      localEndpoint: {
        title: 'Vietējais / pielāgots galapunkts',
        description: 'Norādiet OpenAmer uz jebkuru OpenAI saderīgu galapunktu (Zyphra, vLLM, llama.cpp, Ollama u.c.).'
      },
      loading: 'Ielādē pakalpojumu sniedzējus...'
    },
    sessions: {
      loading: 'Ielādē arhivētās sesijas…',
      archivedTitle: 'Arhivētās sesijas',
      archivedIntro:
        'Arhivētās tērzēšanas ir paslēptas sānjoslā, bet saglabā visas ziņas. Noklikšķiniet uz tērzēšanas sānjoslā ar Ctrl/⌘, lai to arhivētu.',
      emptyArchivedTitle: 'Nekas nav arhivēts',
      emptyArchivedDesc: 'Arhivējiet tērzēšanu, lai to paslēptu šeit.',
      unarchive: 'Atarhivēt',
      deletePermanently: 'Dzēst neatgriezeniski',
      messages: count => `${count} ${count === 1 ? 'ziņa' : 'ziņas'}`,
      restored: 'Atjaunots',
      deleteConfirm: title => `Neatgriezeniski dzēst "${title}"? To nevar atsaukt.`,
      autoArchiveTitle: 'Automātiski arhivēt novecojušas tērzēšanas',
      autoArchiveDesc:
        'Automātiski arhivēt tērzēšanas, kuras kādu laiku neesat lietojis. Piespraustās tērzēšanas nekad netiek arhivētas, un nekas netiek dzēsts — arhivētās tērzēšanas vienkārši pārvietojas šeit.',
      autoArchiveDaysLabel: 'Arhivēt pēc',
      autoArchiveDaysUnit: 'dienām bez darbības',
      autoArchiveFailed: 'Neizdevās atjaunināt automātisko arhivēšanu',
      defaultDirTitle: 'Noklusējuma projekta direktorija',
      defaultDirDesc:
        'Jaunas sesijas sākas šajā mapē, ja vien neizvēlaties citu. Atstājiet neiestatītu, lai izmantotu mājas direktoriju.',
      defaultDirUpdated:
        'Noklusējuma projekta direktorija atjaunināta — sāciet jaunu tērzēšanu (Ctrl/⌘+N), lai tā stātos spēkā',
      defaultsTo: label => `Pēc noklusējuma ${label}.`,
      change: 'Mainīt',
      choose: 'Izvēlēties',
      clear: 'Notīrīt',
      notSet: 'Nav iestatīts',
      failedLoad: 'Nevarēja ielādēt arhivētās sesijas',
      unarchiveFailed: 'Neizdevās atarhivēt',
      deleteFailed: 'Neizdevās dzēst',
      updateDirFailed: 'Nevarēja atjaunināt noklusējuma mapi',
      clearDirFailed: 'Nevarēja notīrīt noklusējuma mapi'
    },
    toolsets: {
      loadingConfig: 'Ielādē konfigurāciju',
      savedTitle: 'Akreditācijas dati saglabāti',
      savedMessage: key => `${key} atjaunināts.`,
      removedTitle: 'Akreditācijas dati noņemti',
      removedMessage: key => `${key} noņemts.`,
      failedSave: key => `Neizdevās saglabāt ${key}`,
      failedRemove: key => `Neizdevās noņemt ${key}`,
      failedReveal: key => `Neizdevās parādīt ${key}`,
      removeConfirm: key => `Noņemt ${key} no .env?`,
      set: 'Iestatīt',
      notSet: 'Nav iestatīts',
      selectedTitle: 'Sniedzējs atlasīts',
      selectedMessage: provider => `${provider} tagad ir aktīvs.`,
      failedSelect: provider => `Neizdevās atlasīt ${provider}`,
      failedLoad: 'Rīku konfigurāciju neizdevās ielādēt',
      noProviderOptions:
        'Šim rīku kopumam nav sniedzēja opciju — iespējojiet to, un tas darbosies ar pašreizējo iestatījumu.',
      noProviders: 'Šim rīku kopumam pašlaik nav pieejamu sniedzēju.',
      ready: 'Gatavs',
      needsSignIn: 'Nepieciešama pieteikšanās',
      needsSetup: 'Nepieciešama iestatīšana',
      openamerIncluded: 'Iekļauts OpenAmer abonementā — pieteikties OpenAmer Portal, lai aktivizētu.',
      openamerAuthNeededTitle: 'Pieteikties OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} ir saglabāts, bet netiks aktivizēts, līdz pieteiksieties OpenAmer Portal.`,
      openamerAuthSignIn: 'Pieteikties',
      openamerAuthDoneTitle: 'OpenAmer Portal savienots',
      openamerAuthDoneMessage: 'Jūsu abonementa aizmugursistēmas tagad ir aktīvas.',
      openamerAuthFailed: 'OpenAmer Portal pieteikšanās netika pabeigta',
      noApiKeyRequired: 'API atslēga nav nepieciešama.',
      postSetupHint: step =>
        `Šai aizmugursistēmai nepieciešama vienreizēja instalēšana (${step}). Tā darbojas šajā datorā — var aizņemt dažas minūtes.`,
      postSetupInstalledHint: 'Instalēts. Iestatīšanu atkārtojiet tikai tad, ja kaut kas nedarbojas.',
      postSetupRun: 'Palaist iestatīšanu',
      postSetupRerun: 'Atkārtoti palaist iestatīšanu',
      postSetupInstalled: 'Instalēts',
      postSetupRunning: 'Instalē…',
      postSetupStarting: 'Palaiž…',
      postSetupCompleteTitle: 'Iestatīšana pabeigta',
      postSetupCompleteMessage: step => `${step} instalēts.`,
      postSetupErrorTitle: 'Iestatīšana pabeigta ar kļūdām',
      postSetupErrorMessage: step => `Pārbaudiet ${step} žurnālu.`,
      postSetupFailed: step => `Neizdevās palaist ${step} iestatīšanu`,
      webSearchActive: backend => `Meklēšana: ${backend}`,
      webExtractActive: backend => `Izgūšana: ${backend}`,
      webCapabilityUnset: 'nav iestatīts',
      webUseForSearch: 'Izmantot meklēšanai',
      webUseForExtract: 'Izmantot izgūšanai',
      webUsedForSearch: 'Meklēšanas aizmugursistēma',
      webUsedForExtract: 'Izgūšanas aizmugursistēma',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} tagad apstrādā tīmekļa ${capability}.`,
      failedSelectCapability: provider => `Neizdevās iestatīt ${provider}`,
      loadingModels: 'Ielādē modeļu katalogu…',
      modelSectionTitle: 'Modelis',
      modelCount: count => `${count} ${count === 1 ? 'modelis' : 'modeļi'}`,
      modelInUse: 'Tiek izmantots',
      modelDefault: 'noklusējums',
      modelInactiveHint: 'Lai mainītu modeli, vispirms izvēlieties šo backendu.',
      modelSelectedTitle: 'Modelis izvēlēts',
      modelSelectedMessage: model => `${model} attiecas uz jaunām sesijām.`,
      failedSelectModel: model => `Neizdevās izvēlēties ${model}`,
      terminalBackend: {
        sectionTitle: 'Izpildes backends',
        loading: 'Pārbauda izpildes backendus…',
        failedLoad: 'Neizdevās ielādēt termināļa backendus',
        ready: 'Gatavs',
        needsSetup: 'Nepieciešama iestatīšana',
        unavailable: 'Nav pieejams',
        inUse: 'Tiek izmantots',
        selectedTitle: 'Backends izvēlēts',
        selectedMessage: backend =>
          `Termināļa komandas tagad tiek izpildītas ar ${backend}. Attiecas uz jaunām sesijām.`,
        failedSelect: backend => `Neizdevās izvēlēties ${backend}`,
        needsSetupHint: 'Varat izvēlēties šo backendu tagad — komandas neizdosies, līdz iestatīšana būs pabeigta.'
      }
    },
    customEndpoints: {
      title: 'Pielāgoti galapunkti',
      delete: 'Dzēst galapunktu',
      emptyTitle: 'Nav pielāgotu galapunktu',
      emptyDesc: 'Zemāk pievienojiet OpenAI saderīgu galapunktu.',
      providerId: 'Nodrošinātāja ID',
      endpointUrl: 'Galapunkta URL',
      defaultModel: 'Noklusējuma modelis',
      apiKey: 'API atslēga',
      useForNewChats: 'Izmantot jauniem tērzējumiem',
      discover: 'Atklāt modeļus',
      newEndpoint: 'Jauns galapunkts'
    },
    computerUse: {
      checking: 'Pārbauda datora lietošanas statusu…',
      installHint: 'Instalējiet zemāk cua-driver aizmugures daļu, lai vadītu šo datoru.',
      screenRecording: 'Ekrāna ierakstīšana',
      driverHealth: 'Draivera stāvoklis',
      ready: 'Datora lietošana ir gatava. Lūdziet aģentam uzņemt lietotni un veikt klikšķus.'
    },
    uninstall: {
      dangerZone: 'Bīstamā zona',
      confirm: 'Apstiprināt atinstalēšanu',
      action: 'Atinstalēt OpenAmer',
      guiTitle: 'Atinstalēt tikai tērzēšanas GUI',
      guiDesc: 'Noņemt šo darbvirsmas lietotni. OpenAmer aģents, jūsu konfigurācija un tērzējumi paliek.',
      guiConsequence: 'darbvirsmas tērzēšanas GUI (šī lietotne un tās dati)',
      liteTitle: 'Atinstalēt GUI + aģentu, saglabāt manus datus',
      liteDesc:
        'Noņemt lietotni un OpenAmer aģentu, bet saglabāt konfigurāciju, tērzējumus un noslēpumus turpmākai atkārtotai instalēšanai.',
      liteConsequence: 'tērzēšanas GUI un OpenAmer aģents (konfigurācija, tērzējumi un noslēpumi tiek saglabāti)',
      fullTitle: 'Atinstalēt visu',
      fullDesc:
        'Noņemt lietotni, aģentu un visus lietotāja datus — konfigurāciju, tērzējumus, ieplānotos darbus, noslēpumus, žurnālus.',
      fullConsequence:
        'VISS — tērzēšanas GUI, OpenAmer aģents un visa jūsu konfigurācija, tērzējumi, noslēpumi un žurnāli'
    },
    billingUi: {
      threshold: 'Slieksnis',
      thresholdAria: 'Automātiskās papildināšanas slieksnis',
      reloadTo: 'Pārlādēt līdz',
      reloadToAria: 'Automātiskās papildināšanas mērķa apjoms',
      turnOffQuestion: 'Izslēgt automātisko papildināšanu?',
      turnOff: 'Izslēgt',
      disable: 'Atspējot',
      openVerification: 'Atvērt verifikācijas lapu',
      dismiss: 'Noraidīt',
      waiting: 'Gaida verifikācijas saite…',
      verifyToContinue: 'Verificē, lai turpinātu',
      openPortal: 'Atvērt portālu',
      currentPlan: 'Pašreizējais plāns',
      scheduled: 'Plānots',
      downgrade: 'Pāreiz uz zemāku',
      backToBilling: 'Atpakaļ uz norēķināšanu',
      plans: 'Plāni',
      noPlans: 'Pašlaik nav pieejamu plānu, uz kuriem pāreigt.',
      tryAgain: 'Mēģināt vēlreiz'
    },
    memoryProvider: {
      loadFailed: error => `Neizdevās ielādēt atmiņas nodrošinātāja iestatījumus: ${error}`,
      retry: 'Mēģināt vēlreiz',
      loading: 'Ielādē atmiņas nodrošinātāja iestatījumus...',
      settingsTitle: label => `${label} iestatījumi`,
      pillSet: label => `${label} iestatīts`,
      pillUnset: label => `${label} nav iestatīts`,
      fullConfig: 'Pilnā konfigurācija…'
    }
  },
  skills: {
    tabSkills: 'Prasmes',
    tabToolsets: 'Rīki',
    tabMcp: 'MCP',
    tabHub: 'Pārlūkot centru',
    all: 'Visi',
    searchSkills: 'Meklēt prasmes...',
    searchToolsets: 'Meklēt rīkus...',
    refresh: 'Atjaunināt prasmes',
    refreshing: 'Atjaunina prasmes',
    loading: 'Ielādē iespējas...',
    noSkillsTitle: 'Prasmes nav atrastas',
    noSkillsDesc: 'Mēģiniet plašāku meklēšanu vai citu kategoriju.',
    noToolsetsTitle: 'Rīku kopas nav atrastas',
    noToolsetsDesc: 'Mēģiniet plašāku meklēšanas vaicājumu.',
    noDescription: 'Nav apraksta.',
    configured: 'Konfigurēts',
    needsKeys: 'Nepieciešamas atslēgas',
    visionModelHint:
      'Redze izmanto jūsu papildu modeļa konfigurāciju — attēlu atbalstošais modelis tiek izvēlēts tur, nevis katram nodrošinātājam šeit.',
    visionModelLink: 'Izvēlieties redzes modeli sadaļā Iestatījumi → Modeļi',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} rīku kopas iespējotas`,
    configureToolset: label => `Konfigurēt ${label}`,
    toggleToolset: label => `Pārslēgt ${label} rīku kopu`,
    skillsLoadFailed: 'Neizdevās ielādēt prasmes',
    toolsetsRefreshFailed: 'Neizdevās atjaunināt rīku kopas',
    skillEnabled: 'Prasme iespējota',
    skillDisabled: 'Prasme atspējota',
    toolsetEnabled: 'Rīku kopa iespējota',
    toolsetDisabled: 'Rīku kopa atspējota',
    appliesToNewSessions: name => `${name} attiecas uz jaunām sesijām.`,
    failedToUpdate: name => `Neizdevās atjaunināt ${name}`,
    sortMostUsed: 'Visbiežāk izmantotās',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Visbiežāk izmantotās',
    sortLeastUsedAsc: '↑ Vismazāk izmantotās',
    enableAll: 'Iespējot visas',
    disableAll: 'Atspējot visas',
    disableUnused: 'Atspējot neizmantotās',
    bulkUpdated: count => `Atjaunināts ${count} ${count === 1 ? 'vienums' : 'vienumi'} jaunām sesijām.`,
    bulkNoChange: 'Nav ko mainīt.',
    usageCount: count => `izmantota ${count}×`,
    provenance: {
      agent: 'Apgūta',
      bundled: 'Iebūvēta',
      hub: 'Centrs'
    },
    emptyNoneFound: noun => `Neviena ${noun} nav atrasta`,
    emptyNothingMatches: query => `Nav nekas, kas atbilst “${query}”.`,
    emptyNoneAvailable: noun => `${noun} vēl nav pieejams.`,
    changesApplyNewSessions: 'Izmaiņas attiecas uz jaunām sesijām.',
    skillUpdated: 'Prasme atjaunināta',
    edit: 'Rediģēt',
    archive: 'Arhivēt',
    skillArchivedTitle: 'Prasme arhivēta',
    skillArchivedMessage: 'Atjaunojama ar openamer curator restore.',
    hub: {
      searchPlaceholder: 'Meklēt prasmju centrā',
      search: 'Meklēt',
      searching: 'Meklē...',
      connectingHubs: 'Savienojas ar prasmju centriem...',
      connectedHubs: 'Savienotie centri:',
      featured: 'Ieteiktās prasmes',
      landingHint:
        'Meklējiet centrā, lai pārlūkotu instalējamās prasmes no oficiālā indeksa, GitHub un kopienas avotiem.',
      noResults: 'Centrā nav atrastas atbilstošas prasmes.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultāts' : 'rezultāti'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Laika limits iztecēja: ${sources}`,
      installed: 'Instalēta',
      install: 'Instalēt',
      installing: 'Instalē...',
      uninstall: 'Atinstalēt',
      uninstalling: 'Atinstalē...',
      updateAll: 'Atjauninājums instalēts',
      updating: 'Atjaunina...',
      preview: 'Priekšskatījums',
      scan: 'Skenēt',
      scanning: 'Skenē...',
      close: 'Aizvērt',
      files: 'Faili',
      noReadme: 'Šai prasmei nav SKILL.md priekšskatījuma.',
      trust: {
        builtin: 'iebūvēts',
        trusted: 'uzticams',
        community: 'kopiena'
      },
      verdictSafe: 'Droši',
      verdictCaution: 'Uzmanību',
      verdictDangerous: 'Bīstami',
      policyAllow: 'Instalēšana atļauta',
      policyAsk: 'Pārskatiet pirms instalēšanas',
      policyBlock: 'Instalēšana bloķēta ar politiku',
      findings: count => `${count} atradums${count === 1 ? 'konstatējums' : 'konstatējumi'}`,
      noFindings: 'Nav drošības atradumu.',
      installStarted: name => `Instalē ${name}...`,
      uninstallStarted: name => `Atinstalē ${name}...`,
      updateStarted: 'Atjaunina instalētās prasmes...',
      actionFailed: 'Prasmes darbība neizdevās',
      actionLog: 'Darbību žurnāls',
      loadFailed: 'Prasmju centra ielāde neizdevās',
      previewFailed: 'Prasmes priekšskatījums neizdevās',
      scanFailed: 'Drošības skenēšana neizdevās',
      searchFailed: 'Centra meklēšana neizdevās'
    },
    tabPlugins: 'Papildinājumi',
    searchPlugins: 'Meklēt papildinājumus...',
    pluginsCount: n => `${n} spraudņi`,
    pluginsEmptyTitle: 'Nekādi papildinājumi netika atrasti',
    pluginsEmptyDesc:
      'Instalējiet kādu no Git repozitorija augstāk — aģenta papildinājumi paliek neaktīvi, līdz tie tiek iespējoti.',
    pluginsNoMatch: 'Nekāds papildinājums neatbilst šai meklēšanai',
    pluginsLoadFailed: 'Neizdevās ielādēt papildinājumus',
    pluginsInstall: 'Instalēt',
    pluginsInstallOk: name => `Papildinājums "${name}" instalēts`,
    pluginsInstallFailed: 'Instalēšana neizdevās',
    pluginsInstallPlaceholder: 'īpašnieks/repo vai https://github.com/īpašnieks/repo',
    pluginsRescan: 'Atjaunot',
    pluginsRescanFailed: 'Atjaunināšana neizdevās',
    pluginsStatusDisabled: 'izslēgts',
    pluginsStatusEnabled: 'ieslēgts',
    pluginsSearchFailed: 'GitHub meklēšana neizdevās',
    pluginsDiscoverAction: query => `Meklēt GitHub vietnē "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitoriji ar atzīmi openamer-plugin "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub vietnē nekas netika atrasts "${query}" — meklēšana atrod tikai repozitorijus ar openamer-plugin tēmu, un neautentificēta GitHub meklēšana ir ierobežota. Tā vietā augstāk ievadiet precīzu īpašnieku/repo.`,
    pluginsStatusInactive: 'neaktīvs',
    pluginsToggleFailed: 'Neizdevās mainīt papildinājuma stāvokli'
  },
  starmap: {
    title: 'Atmiņas grafiks',
    subtitle: (nodes, clusters) => `${nodes} prasmes ${clusters} kategorijās`,
    close: 'Aizvērt atmiņas grafiku',
    refresh: 'Atjaunināt',
    memory: 'Atmiņa',
    filterAll: 'Visas',
    filterUsed: 'Izmantotās',
    filterLearned: 'Apgūtās',
    viewGraph: 'Grafiks',
    loadFailed: 'Nevarēja ielādēt atmiņu grafu',
    loading: 'Ielādē…',
    emptyTitle: 'Vēl nekas nav iemācīts',
    emptyDesc: 'Kad OpenAmer veido jūsu darbam prasmes un atmiņas, tās parādās šeit.',
    share: 'Dalīties ar karti',
    shareHint:
      'Kopējiet kodu, lai dalītos ar šo karti, vai ielīmējiet kodu, lai to ielādētu. Tas ietver tikai izkārtojumu, nevis jūsu atmiņu vai prasmju tekstu.',
    shareTitle: 'Importēt / eksportēt karti',
    sharePlaceholder: 'Ielīmējiet kartes kodu…',
    copy: 'Kopēt kartes kodu',
    copied: 'Nokopēts!',
    importMap: 'Importēt karti',
    importBtn: 'Ielādēt',
    importEmpty: 'Ielīmējiet kartes kodu, lai to ielādētu.',
    importSuccess: nodes => `Ielādēta karte ar ${nodes} ${nodes === 1 ? 'mezgls' : 'mezgli'}.`,
    importedBadge: 'importēta karte',
    resetToMine: 'Atpakaļ uz manu karti'
  },
  agents: {
    close: 'Aizvērt aģentus',
    title: 'Izveidot koku',
    subtitle: 'Dzīva apakšaģentu darbība pašreizējā kārtā.',
    emptyTitle: 'Nav dzīvu apakšaģentu',
    emptyDesc: 'Kad gājiens deleģē darbu, apakšagenti šeit straumē savu progresu.',
    running: 'Notiek',
    failed: 'Neizdevās',
    done: 'Pabeigts',
    streaming: 'Straumēšana',
    files: 'Faili',
    moreFiles: count => `+ vēl ${count} failu`,
    delegation: index => `Delegācija ${index}`,
    workers: count => `${count} darbinieku`,
    workersActive: count => `${count} aktīvi`,
    agentsCount: count => `${count} ${count === 1 ? 'agents' : 'agenti'}`,
    activeCount: count => `${count} aktīvi`,
    failedCount: count => `${count} neizdevušies`,
    toolsCount: count => `${count} rīku`,
    filesCount: count => `${count} failu`,
    updatedAgo: age => `atjaunināts ${age}`,
    ageNow: 'tagad',
    ageSeconds: seconds => `pirms ${seconds}s`,
    ageMinutes: minutes => `pirms ${minutes}m`,
    ageHours: hours => `pirms ${hours}h`,
    ageDays: days => `pirms ${days} d`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} tokeni`
  },
  commandCenter: {
    close: 'Aizvērt komandu centru',
    paletteTitle: 'Komandu palete',
    back: 'Atpakaļ',
    searchPlaceholder: 'Meklēt sesijas, skatus un darbības',
    goTo: 'Doties uz',
    goToSession: 'Doties uz sesiju',
    branches: 'Zari',
    commands: 'Komandas',
    startInBranch: branch => `Jauna saruna ${branch}`,
    commandCenter: 'Komandu centrs',
    appearance: 'Izskats',
    settings: 'Iestatījumi',
    changeTheme: 'Mainīt tēmu',
    changeColorMode: 'Mainīt krāsu režīmu…',
    pets: {
      title: 'Mājdzīvnieki',
      placeholder: 'Meklēt mājdzīvniekus…',
      loading: 'Ielādē petdex galeriju…',
      error: 'Neizdevās sasniegt petdex galeriju.',
      staleBackend: 'Restartējiet OpenAmer, lai izmantotu mājdzīvniekus — backends ir vecāks par šo funkciju.',
      empty: 'Nav atbilstošu mājdzīvnieku.',
      turnOff: 'Izslēgt',
      turnOn: 'Ieslēgt',
      installed: 'Instalēts',
      generatedTag: 'Ģenerēts',
      adoptFailed: 'Neizdevās adoptēt šo mājdzīvnieku.',
      toggleFailed: 'Neizdevās pārslēgt mājdzīvnieku.',
      noneAvailable: 'Nav pieejamu mājdzīvnieku — izvēlieties kādu zemāk, lai instalētu.'
    },
    generatePet: {
      title: 'Ģenerēt mājdzīvnieku',
      placeholder: 'Aprakstiet mājdzīvnieku, ko ģenerēt…',
      promptHint: 'Ievadiet aprakstu, pēc tam nospiediet Enter, lai izveidotu četrus izskatus.',
      readyHint: 'Nospiediet Enter, lai no jūsu apraksta izveidotu četrus izskatus.',
      generate: 'Ģenerēt',
      generating: 'Ģenerē…',
      retry: 'Mēģināt vēlreiz',
      hatch: 'Izšķilt',
      spawning: 'Radīšana…',
      hatching: 'Jūsu mājdzīvnieks šķiļas…',
      hatchingSub: 'Piešķiram tam dzīvību…',
      hatched: 'Tas izšķīlās!',
      hatchRow: (_state, done, total) => `Skicēju kadru ${done} no ${total}…`,
      hatchComposing: 'Salieku to kopā…',
      hatchSaving: 'Gandrīz gatavs…',
      namePlaceholder: 'Nosauciet mājdzīvnieku',
      staleBackend: 'Atjauniniet OpenAmer, lai ģenerētu mājdzīvniekus.',
      backgroundHint: 'Varat to aizvērt — OpenAmer paziņos, kad tas būs pabeigts.',
      slowProviderHint: 'Tas var aizņemt vairākas minūtes',
      remix: 'Remikss',
      remixConfirmTitle: 'Remiksēt šo izskatu?',
      remixConfirmBody:
        'Tas ģenerē jaunu melnrakstu kopu, izmantojot šo kā sākumpunktu. Tas var aizņemt vairākas minūtes.',
      genericError: 'Ģenerēšana neizdevās — mēģiniet vēlreiz vai izvēlieties ieteikumu.',
      referenceImageTooLarge: 'Atsauces attēls ir pārāk liels. Izmantojiet attēlu, kas ir mazāks par 16 MB.',
      referenceImageInvalid: 'Nevarēja nolasīt šo atsauces attēlu. Mēģiniet ar PNG, JPG, WebP vai GIF.',
      adopt: 'Adoptēt',
      startOver: 'Sākt no jauna'
    },
    installTheme: {
      title: 'Instalēt tēmu…',
      pageTitle: 'Instalēt tēmu',
      placeholder: 'Meklēt VS Code Marketplace...',
      loading: 'Meklēju tirgū...',
      error: 'Nevarēja sasniegt tirgu.',
      empty: 'Nav atbilstošu tēmu.',
      install: 'Instalēt',
      installing: 'Instalē...',
      installed: 'Instalēts',
      installs: count => `${count} instalāciju`
    },
    settingsFields: 'Iestatījumu lauki',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivētās sarunas',
    sections: {
      maintenance: 'Apkope',
      sessions: 'Sesijas',
      system: 'Sistēma',
      usage: 'Lietojums'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, dublējumi, kurators un atmiņas dati',
      sessions: 'Meklēt un pārvaldīt sesijas',
      system: 'Statuss, žurnāli un sistēmas darbības',
      usage: 'Tokenu, izmaksu un prasmju aktivitāte laika gaitā'
    },
    nav: {
      newChat: {
        title: 'Jauna sesija',
        detail: 'Sākt jaunu sesiju'
      },
      settings: {
        title: 'Iestatījumi',
        detail: 'Konfigurēt OpenAmer darbvirsmu'
      },
      skills: {
        title: 'Iespējas',
        detail: 'Prasmes, rīki un MCP serveri'
      },
      messaging: {
        title: 'Ziņojumapmaiņa',
        detail: 'Iestatīt Telegram, Slack, Discord un citas'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pārlūkot ģenerētos rezultātus'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sesiju panelis',
        detail: 'Meklēt, piespraust un pārvaldīt sesijas'
      },
      system: {
        title: 'Sistēmas panelis',
        detail: 'Vārtejas statuss, žurnāli, restartēšana/atjaunināšana'
      },
      usage: {
        title: 'Lietojuma panelis',
        detail: 'Tokenu, izmaksu un prasmju aktivitāte'
      }
    },
    providerNavigate: 'Navigēt',
    providerSessions: 'Sesijas',
    refresh: 'Atsvaidzināt',
    refreshing: 'Atsvaidzina...',
    noResults: 'Nav atrasts neviens atbilstošs rezultāts.',
    pinSession: 'Piespraust sesiju',
    unpinSession: 'Atspraust sesiju',
    exportSession: 'Eksportēt sesiju',
    deleteSession: 'Dzēst sesiju',
    noSessions: 'Vēl nav sesiju.',
    gatewayRunning: 'Ziņojumapmaiņas vārteja darbojas',
    gatewayStopped: 'Ziņojumapmaiņas vārteja apturēta',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktīvās sesijas ${count}`,
    restartGateway: 'Restartēt vārteju',
    gatewayRestartFailed: 'Vārteja restartēšana neizdevās.',
    updateOpenAmer: 'Atjaunināt OpenAmer',
    actionRunning: 'notiek',
    actionDone: 'pabeigts',
    actionFailed: 'neizdevās',
    actionStartedWaiting: 'Darbība sākta, tiek gaidīts statuss...',
    loadingStatus: 'Ielādē statuss...',
    recentLogs: 'Nesenie žurnāli',
    noLogs: 'Žurnāli vēl nav ielādēti.',
    days: count => `${count} d.`,
    statSessions: 'Sesijas',
    statApiCalls: 'API izsaukumi',
    statTokens: 'Ievadētie/izvadītie tokeni',
    statCost: 'Paredētās izmaksas',
    actualCost: cost => `Faktiskais ${cost}`,
    loadingUsage: 'Ielādē lietojumu...',
    noUsage: period => `Nav lietojuma pēdējās ${period} dienās.`,
    retry: 'Mēģināt vēlreiz',
    dailyTokens: 'Dienas tokeni',
    input: 'ievade',
    output: 'izvade',
    noDailyActivity: 'Nav dienas aktivitātes.',
    topModels: 'Populārākie modeļi',
    noModelUsage: 'Vēl nav modeļu lietojuma.',
    topSkills: 'Populārākās prasmes',
    noSkillActivity: 'Vēl nav prasmju aktivitātes.',
    actions: count => `${count} darbības`,
    logFile: 'Žurnālfails',
    logLevel: 'Līmenis',
    logSearchPlaceholder: 'Filtrēt žurnāla rindas...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Palaist diagnostiku',
      doctorDesc: 'Pārbaudīt instalāciju, konfigurāciju un pakalpojumu sniedzējus',
      securityAudit: 'Drošības audits',
      securityAuditDesc: 'Skenēt konfigurāciju un prasmes riskantiem iestatījumiem',
      backup: 'Izveidot dublējumu',
      backupDesc: 'Arhivēt konfigurāciju, atmiņas, prasmes un sesijas',
      debugShare: 'Atkļūdošanas koplietošana',
      debugShareDesc:
        'Augšupielādēt rediģētu atskaiti un žurnālus, iegūt koplietojamas saites (automātiski dzēš pēc 6 h)',
      debugShareRunning: 'Augšupielādē atkļūdošanas atskaiti...',
      debugShareLinks: 'Koplietošanas saites',
      debugShareFailed: 'Atkļūdošanas koplietošana neizdevās',
      copyLink: 'Kopēt saiti',
      linkCopied: 'Saite nokopēta',
      curator: 'Prasmju kurators',
      curatorDesc: 'Fona pārskats, kas arhivē novecojušas aģenta izveidotās prasmes',
      curatorPaused: 'Pauzēts',
      curatorActive: 'Aktīvs',
      curatorDisabled: 'Atspējots',
      curatorLastRun: when => `Pēdējā palaišana ${when}`,
      curatorNeverRan: 'Nekad nav palaists',
      pause: 'Pauzēt',
      resume: 'Atsākt',
      runNow: 'Palaist tagad',
      memoryData: 'Atmiņas dati',
      memoryDataDesc: 'Iebūvētie atmiņas faili, kas tiek ievadīti katrā sesijā',
      memoryProvider: name => `Aktīvais nodrošinātājs: ${name}`,
      builtinMemory: 'iebūvēts',
      memoryFile: 'Aģenta atmiņa (MEMORY.md)',
      userFile: 'Lietotāja profils (USER.md)',
      bytes: size => size,
      empty: 'tukšs',
      resetMemory: 'Atiestatīt atmiņu',
      resetUser: 'Atiestatīt profilu',
      resetAll: 'Atiestatīt abus',
      resetConfirm: target => `Dzēst ${target}? To nevar atsaukt.`,
      resetDone: files => `Dzēsts ${files}.`,
      resetFailed: 'Atmiņas atiestatīšana neizdevās',
      actionStarted: name => `${name} palaists — sekoju žurnālam...`,
      actionFailed: name => `${name} neizdevās palaist`,
      running: 'Darbojas...',
      viewLog: 'Darbību žurnāls'
    }
  },
  messaging: {
    search: 'Meklēt ziņojumapmaiņā...',
    loading: 'Ielādē ziņojumapmaiņas platformas...',
    loadFailed: 'Ziņojumapmaiņas platformas neizdevās ielādēt',
    states: {
      connected: 'Savienots',
      connecting: 'Savienojas',
      disabled: 'Atspējots',
      fatal: 'Kļūda',
      gateway_stopped: 'Ziņojumapmaiņas vārteja apturēta',
      not_configured: 'Jāiestata',
      pending_restart: 'Jārestartē',
      retrying: 'Mēģina vēlreiz',
      startup_failed: 'Palaišana neizdevās'
    },
    unknown: 'Nezināms',
    hintPendingRestart: 'Restartējiet vārteju no statusa joslas, lai piemērotu šo izmaiņu.',
    hintGatewayStopped: 'Palaidiet vārteju no statusa joslas, lai savienotos.',
    credentialsSet: 'Akreditācijas dati iestatīti',
    needsSetup: 'Jāiestata',
    gatewayStopped: 'Ziņojumapmaiņas vārteja apturēta',
    getCredentials: 'Iegūt akreditācijas datus',
    openSetupGuide: 'Atvērt iestatīšanas ceļvedi',
    required: 'Nepieciešams',
    recommended: 'Ieteicams',
    advanced: count => `Papildu (${count})`,
    noTokenNeeded:
      'Šai platformai šeit nav nepieciešams tokens. Izmantojiet augstāk esošo iestatīšanas pamācību, pēc tam iespējojiet to zemāk.',
    enabled: 'Iespējots',
    disabled: 'Atspējots',
    unsavedChanges: 'Nesaglabātas izmaiņas',
    saving: 'Saglabā...',
    saveChanges: 'Saglabāt izmaiņas',
    saved: 'Saglabāts',
    replaceValue: 'Aizstāt pašreizējo vērtību',
    openDocs: 'Atvērt dokumentāciju',
    clearField: key => `Notīrīt ${key}`,
    enableAria: name => `Iespējot ${name}`,
    disableAria: name => `Atspējot ${name}`,
    platformEnabled: name => `${name} iespējots`,
    platformDisabled: name => `${name} atspējots`,
    restartToApply: 'Šīs izmaiņas stāsies spēkā pēc vārtejas pārstartēšanas.',
    setupSaved: name => `${name} iestatīšana saglabāta`,
    restartToReconnect: 'Jaunie akreditācijas dati stāsies spēkā pēc vārtejas pārstartēšanas.',
    keyCleared: key => `${key} notīrīts`,
    setupUpdated: name => `${name} iestatīšana tika atjaunināta.`,
    failedUpdate: name => `Neizdevās atjaunināt ${name}`,
    failedSave: name => `Neizdevās saglabāt ${name}`,
    failedClear: key => `Neizdevās notīrīt ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bota tokens',
        help: 'Izveido botu ar @BotFather un ielīmē saņemto tokenu.',
        placeholder: 'Ielīmē Telegram bota tokenu'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Atļautie Telegram lietotāju ID',
        help: 'Ieteicams. Ar komatu atdalīti skaitliski ID no @userinfobot. Bez tā ikviens var sūtīt tavam botam tiešziņas.'
      },
      TELEGRAM_PROXY: {
        label: 'Prokšijas URL',
        help: 'Nepieciešams tikai tīklos, kuros Telegram ir bloķēts.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bota tokens',
        help: 'Izveido lietotni Discord Developer Portal, pievieno botu un ielīmē tā tokenu.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Atļautie Discord lietotāju ID',
        help: 'Ieteicams. Ar komatu atdalīti Discord lietotāju ID.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Atbildes stils',
        help: 'Pirmais, visi vai izslēgts.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Atļaut visus Discord lietotājus',
        help: 'Tikai izstrādei. Ja iespējots, ikviens var sūtīt botam tiešziņas bez atļauju saraksta.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Mājas kanāla ID',
        help: 'Kanāls, kurā bots sūta proaktīvas ziņas (cron izvade, atgādinājumi).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Mājas kanāla nosaukums',
        help: 'Mājas kanāla parādāmais nosaukums žurnālos un statusa izvadē.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Atļaut visus iMessage lietotājus',
        help: 'Kad patiess, izlaist BlueBubbles atļauto sarakstu.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Atļaut visus Mattermost lietotājus'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Mājas kanāls'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Atļaut visus QQ lietotājus'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ mājas kanāls',
        help: 'Noklusējuma kanāls vai grupa cron piegādei.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ mājas kanāla nosaukums'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bota tokens',
        help: 'Pēc Slack lietotnes instalēšanas izmantojiet bot tokenu no OAuth & Permissions.',
        placeholder: 'Ielīmējiet Slack bot tokenu'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack lietotnes tokens',
        help: 'Izmantojiet lietotnes līmeņa tokenu, kas nepieciešams Socket Mode režīmam.',
        placeholder: 'Ielīmējiet Slack lietotnes tokenu'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Atļautie Slack lietotāju ID',
        help: 'Ieteicams. Ar komatām atdalīti Slack lietotāju ID.'
      },
      MATTERMOST_URL: {
        label: 'Servera URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bota tokens'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Atļautie lietotāju ID',
        help: 'Ieteicams. Ar komatām atdalīti Mattermost lietotāju ID.'
      },
      MATRIX_HOMESERVER: {
        label: 'Mājas servera URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Piekļuves tokens'
      },
      MATRIX_USER_ID: {
        label: 'Bot lietotāja ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Atļautie Matrix lietotāju ID',
        help: 'Ieteicams. Ar komatām atdalīti lietotāju ID @user:server formātā.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal tilta URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Darbojošās signal-cli REST tilta URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefona numurs',
        help: 'Jūsu signal-cli tiltā reģistrētais numurs.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Atļautie Signal lietotāji',
        help: 'Ieteicams. Ar komatu atdalīti Signal identifikatori.'
      },
      WHATSAPP_ENABLED: {
        label: 'Iespējot WhatsApp tiltu',
        help: 'Automātiski iestata zemāk esošais pārslēgs. Atstājiet bez izmaiņām, ja vien nezināt, ka tas jums nepieciešams.'
      },
      WHATSAPP_MODE: {
        label: 'Tilta režīms'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Atļautie WhatsApp lietotāji',
        help: 'Ieteicams. Ar komatu atdalīti tālruņu numuri vai WhatsApp ID.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Meklēt webhookus...',
    loading: 'Ielādē webhookus...',
    loadFailed: 'Neizdevās ielādēt webhookus',
    subscriptions: (count: number) => `Abonementi (${count})`,
    hint: 'Abonementu izmaiņas tiek automātiski pārlādētas, tiklīdz uztvērējs darbojas. Atspējoti abonementi noraida ienākošos notikumus.',
    empty: 'Vēl nav webhook abonementu.',
    disabledTitle: 'Webhook uztvērējs atspējots',
    disabledBody:
      'Webhooki ir atsevišķa vārtejas platforma. Iespējojiet tos šeit, lai pieņemtu ienākošos HTTP notikumus; tērzēšanas kanāli ir nepieciešami tikai tad, kad abonements piegādā uz Telegram, Discord, Slack vai citu kanālu.',
    enable: 'Iespējot webhookus',
    enabling: 'Iespējo...',
    enabled: (name: string) => `Iespējots: "${name}"`,
    disabled: (name: string) => `Atspējots: "${name}"`,
    enableRow: 'Iespējot',
    disableRow: 'Atspējot',
    delete: 'Dzēst',
    deleting: 'Dzēš...',
    deleted: 'Webhook izdzēsts',
    deleteTitle: 'Dzēst webhooku',
    deleteDescPrefix: 'Tas neatgriezeniski noņems ',
    deleteDescSuffix: '. To nevar atsaukt.',
    deleteFailed: (name: string) => `Neizdevās dzēst "${name}"`,
    toggleFailed: (name: string) => `Neizdevās atjaunināt "${name}"`,
    newSubscription: 'Jauns abonements',
    restarting: 'Vārteja pārstartējas...',
    restartNeeded: 'Tīmekļa āķi ir iespējoti, bet vārteja vēl ir jāpārstartē, pirms uztvērējs var sākt darboties.',
    restartGateway: 'Pārstartēt vārteju',
    restartingGateway: 'Pārstartēšana...',
    restartFailed: (detail: string) => `Vārtejas pārstartēšana neizdevās${detail}`,
    enabledRestarting: 'Tīmekļa āķi iespējoti; vārteja pārstartējas...',
    all: '(visi)',
    deliverOnly: 'tikai piegādāt',
    createdTitle: 'Abonements izveidots',
    createdSecretHint: 'Kopējiet noslēpumu tagad — tas tiek parādīts tikai vienreiz.',
    webhookUrl: 'Tīmekļa āķa URL',
    secretOnce: 'Noslēpums (parādīts vienreiz)',
    done: 'Gatavs',
    fieldName: 'Nosaukums',
    fieldNamePlaceholder: 'piem., github-push',
    fieldDescription: 'Apraksts',
    fieldDescriptionPlaceholder: 'Ko šis tīmekļa āķis dara (nav obligāti)',
    fieldEvents: 'Notikumi',
    fieldEventsPlaceholder: 'atdalīti ar komatu, tukšs — visi',
    fieldSkills: 'Prasmes',
    fieldSkillsPlaceholder: 'ar komatu atdalīti prasmju nosaukumi (neobligāti)',
    fieldDeliver: 'Piegādāt uz',
    fieldDeliverOnly: 'Piegādāt tikai datus',
    fieldPrompt: 'Uzvedne',
    fieldPromptPlaceholder: 'Norādījumi aģentam, kad šis webhook tiek izsaukts (neobligāti)',
    nameRequired: 'Nosaukums ir obligāts',
    create: 'Izveidot',
    creating: 'Izveido...',
    created: 'Izveidots',
    createFailed: (detail: string) => `Neizdevās izveidot: ${detail}`,
    copy: 'Kopēt',
    deliverOptions: {
      log: 'Žurnāls',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pasts',
      github_comment: 'GitHub komentārs'
    }
  },
  profiles: {
    close: 'Aizvērt profilus',
    nameHint: 'Mazie burti, cipari, defises un pasvītrojumi. Jāsākas ar burtu vai ciparu.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profils' : 'profili'}`,
    search: 'Meklēt profilus...',
    loading: 'Ielādē profilus...',
    newProfile: 'Jauns profils',
    allProfiles: 'Visi profili',
    showAllProfiles: 'Rādīt visus profilus',
    switchToProfile: name => `Pārslēgt uz ${name}`,
    manageProfiles: 'Pārvaldīt profilus…',
    actionsFor: name => `Darbības ${name}`,
    color: 'Krāsa…',
    colorFor: name => `Krāsa ${name}`,
    setColor: color => `Iestatīt krāsu ${color}`,
    autoColor: 'Automātiski',
    noProfiles: 'Vēl nav profilu.',
    selectPrompt: 'Atlasiet profilu, lai skatītu tā detaļas.',
    refresh: 'Atjaunināt profilus',
    refreshing: 'Atjaunina profilus',
    default: 'noklusējums',
    skills: count => `${count} ${count === 1 ? 'prasme' : 'prasmes'}`,
    env: 'vide',
    defaultBadge: 'Noklusējums',
    rename: 'Pārdēvēt',
    renameMenu: 'Pārdēvēt…',
    editSoul: 'Rediģēt SOUL.md…',
    copySetup: 'Kopēt iestatījumu',
    copying: 'Kopē...',
    modelLabel: 'Modelis',
    skillsLabel: 'Prasmes',
    notSet: 'Nav iestatīts',
    soulDesc: 'Šajā profilā iebūvētā sistēmas uzvedne un personas instrukcijas.',
    soulOptional: 'neobligāts',
    soulPlaceholder: mode => `Šī profila sistēmas uzvedne / persona.
Atstājiet tukšu, lai saglabātu ${mode} noklusējumu.`,
    soulPlaceholderCloned: 'klonēts',
    soulPlaceholderEmpty: 'tukšs',
    unsavedChanges: 'Nesaglabātas izmaiņas',
    loadingSoul: 'Ielādē SOUL.md...',
    emptySoul: 'Tukšs SOUL.md — sāciet rakstīt personību...',
    saving: 'Saglabā...',
    saveSoul: 'Saglabāt SOUL.md',
    deleteTitle: 'Dzēst profilu?',
    deleteDescPrefix: 'Tas dzēsīs ',
    deleteDescMid: ' un noņems tā ',
    deleteDescSuffix: ' direktoriju. To nevar atsaukt.',
    deleting: 'Dzēš...',
    createDesc: 'Profili ir neatkarīgas OpenAmer vides: atsevišķa konfigurācija, prasmes un SOUL.md.',
    nameLabel: 'Nosaukums',
    cloneFrom: 'Klonēt no',
    cloneFromNone: 'Nav (tukšs)',
    cloneFromDesc: 'Kopē konfigurāciju, prasmes un SOUL.md no atlasītā avota profila.',
    cloneFromDefault: 'Klonēt no noklusējuma',
    cloneFromDefaultDesc: 'Kopē konfigurāciju, prasmes un SOUL.md no sava noklusējuma profila.',
    invalidName: hint => `Nederīgs nosaukums. ${hint}`,
    nameRequired: 'Nosaukums ir obligāts.',
    creating: 'Veido...',
    createAction: 'Izveidot profilu',
    renameTitle: 'Pārdēvēt profilu',
    renameDescPrefix: 'Pārdēvēšana atjaunina profila direktoriju un visus iesaiņojuma skriptus ',
    renameDescSuffix: '.',
    newNameLabel: 'Jauns nosaukums',
    renaming: 'Pārdēvēšana...',
    created: 'Profils izveidots',
    renamed: 'Profils pārdēvēts',
    deleted: 'Profils dzēsts',
    setupCopied: 'Iestatīšanas komanda kopēta',
    soulSaved: 'SOUL.md saglabāts',
    failedLoad: 'Neizdevās ielādēt profilus',
    failedDelete: 'Neizdevās dzēst profilu',
    failedCopy: 'Neizdevās kopēt iestatīšanas komandu',
    failedLoadSoul: 'Neizdevās ielādēt SOUL.md',
    failedSaveSoul: 'Neizdevās saglabāt SOUL.md',
    failedCreate: 'Neizdevās izveidot profilu',
    failedRename: 'Neizdevās pārdēvēt profilu'
  },
  cron: {
    close: 'Aizvērt cron',
    title: 'Plānotie darbi',
    count: count => `${count} ${count === 1 ? 'darbs' : 'darbi'}`,
    search: 'Meklēt cron darbus...',
    loading: 'Ielādē cron darbus...',
    states: {
      enabled: 'Iespējots',
      scheduled: 'Ieplānots',
      running: 'Darbojas',
      paused: 'Pauzēts',
      disabled: 'Atspējots',
      error: 'kļūda',
      completed: 'Pabeigts'
    },
    deliveryLabels: {
      local: 'Šis dators',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pasts'
    },
    scheduleLabels: {
      daily: 'Katru dienu',
      weekdays: 'Darbdienās',
      weekly: 'Katru nedēļu',
      monthly: 'Katru mēnesi',
      hourly: 'Katru stundu',
      'every-15-minutes': 'Ik pēc 15 minūtēm',
      custom: 'Pielāgots'
    },
    scheduleHints: {
      daily: 'Katru dienu plkst. 9:00',
      weekdays: 'No pirmdienas līdz piektdienai plkst. 9:00',
      weekly: 'Katru pirmdienu plkst. 9:00',
      monthly: 'Katra mēneša pirmajā dienā plkst. 9:00',
      hourly: 'Katras stundas sākumā',
      'every-15-minutes': 'Ik pēc 15 minūtēm',
      custom: 'Cron sintakse vai dabiskā valoda'
    },
    days: {
      '0': 'Svētdiena',
      '1': 'Pirmdiena',
      '2': 'Otrdiena',
      '3': 'Trešdiena',
      '4': 'Ceturtdiena',
      '5': 'Piektdiena',
      '6': 'Sestdiena',
      '7': 'Svētdiena'
    },
    dayFallback: value => `diena ${value}`,
    everyDayAt: time => `Katru dienu plkst. ${time}`,
    weekdaysAt: time => `Darbdienās plkst. ${time}`,
    everyDayOfWeekAt: (day, time) => `Katru ${day} plkst. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Katra mēneša ${dayOfMonth}. dienā plkst. ${time}`,
    topOfHour: 'Katras stundas sākumā',
    everyHourAt: minute => `Katru stundu plkst. :${minute}`,
    newCron: 'Jauns cron',
    emptyDescNew:
      'Ieplāno uzvedni, kas darbosies pēc cron izteiksmes. OpenAmer to izpildīs un nogādās rezultātus izvēlētajā galamērķī.',
    emptyDescSearch: 'Mēģiniet plašāku meklēšanas vaicājumu.',
    emptyTitleNew: 'Vēl nav ieplānotu darbu',
    emptyTitleSearch: 'Nav atbilstību',
    last: 'Pēdējais:',
    next: 'Nākamais:',
    noRuns: 'Vēl nav izpildījumu',
    manage: 'Pārvaldīt',
    showRuns: 'Rādīt izpildījumus',
    hideRuns: 'Slēpt izpildījumus',
    runHistory: 'Izpildes vēsture',
    actionsFor: title => `Darbības ${title}`,
    actionsTitle: 'Cron darba darbības',
    resume: 'Atsākt cron',
    pause: 'Pauzēt cron',
    resumeTitle: 'Atsākt',
    pauseTitle: 'Pauzēt',
    triggerNow: 'Palaist tagad',
    edit: 'Rediģēt cron',
    deleteTitle: 'Dzēst cron uzdevumu?',
    deleteDescPrefix: 'Tas noņems ',
    deleteDescSuffix: ' neatgriezeniski. Tas nekavējoties pārtrauks palaišanu.',
    deleting: 'Dzēš...',
    resumed: 'Cron atsākts',
    paused: 'Cron apturēts',
    triggered: 'Cron iedarbināts',
    deleted: 'Cron dzēsts',
    created: 'Cron izveidots',
    updated: 'Cron atjaunināts',
    failedLoad: 'Neizdevās ielādēt cron uzdevumus',
    failedUpdate: 'Neizdevās atjaunināt cron uzdevumu',
    failedTrigger: 'Neizdevās iedarbināt cron uzdevumu',
    failedDelete: 'Neizdevās dzēst cron uzdevumu',
    failedSave: 'Neizdevās saglabāt cron uzdevumu',
    editTitle: 'Rediģēt cron uzdevumu',
    createTitle: 'Jauns cron uzdevums',
    editDesc: 'Atjauniniet grafiku, uzvedni vai piegādes mērķi. Izmaiņas tiks piemērotas nākamajā palaišanā.',
    createDesc:
      'Ieplānojiet uzvednes automātisku palaišanu. Izmantojiet cron sintaksi vai dabisku frāzi, piemēram, "ik pēc 15 minūtēm".',
    nameLabel: 'Nosaukums',
    namePlaceholder: 'Rīta kopsavilkums',
    promptLabel: 'Uzvedne',
    promptPlaceholder: 'Apkopo manus nelasītos Slack pavedienus un nosūti man e-pastā 5 labākos...',
    frequencyLabel: 'Biežums',
    deliverLabel: 'Nosūtīt uz',
    deliverNeedsHomeChannel: 'vispirms iestatiet sākumkanālu',
    modelLabel: 'Modelis',
    modelDefault: 'Noklusējums (globālais modelis)',
    customScheduleLabel: 'Pielāgots grafiks',
    customPlaceholder: '0 9 * * * vai darbdienās plkst. 9:00',
    customHint: 'Cron izteiksme vai frāzes, piemēram, "ik stundu" vai "darbdienās plkst. 9:00".',
    optional: 'Neobligāts',
    promptRequired: 'Uzvedne ir obligāta.',
    promptScheduleRequired: 'Uzvedne un grafiks ir obligāti.',
    scheduleRequired: 'Grafiks ir obligāts.',
    scriptOnlyEditHint: 'Tikai skripta uzdevums (bez AI uzvednes). Uzdevuma ID:',
    saveChanges: 'Saglabāt izmaiņas',
    createAction: 'Izveidot cron',
    tabs: {
      jobs: 'Uzdevumi',
      blueprints: 'Zīmējumi'
    },
    blueprints: {
      tab: 'Zīmējumi',
      startFrom: 'Sākt no',
      custom: 'Pielāgots',
      subtitle: 'Gatavas automatizācijas',
      dialogDesc: 'Aizpildiet detaļas un ieplānojiet.',
      scheduleIt: 'Ieplānot',
      scheduling: 'Ieplāno...',
      scheduled: 'Blueprints ieplānots',
      loading: 'Ielādē blueprints...',
      failedLoad: 'Neizdevās ielādēt blueprints',
      emptyTitle: 'Nav pieejamu blueprints',
      emptyDesc: 'Šajā aizmugurē nav pieejamu automatizācijas blueprints.'
    },
    runOk: 'Labi',
    runFailed: 'Neizdevās'
  },
  artifacts: {
    search: 'Meklēt artefaktus...',
    refresh: 'Atsvaidzināt artefaktus',
    refreshing: 'Atsvaidzina artefaktus',
    indexing: 'Indeksē jaunākos sesijas artefaktus',
    tabAll: 'Visi',
    tabImages: 'Attēli',
    tabFiles: 'Faili',
    tabLinks: 'Saites',
    noArtifactsTitle: 'Artefakti nav atrasti',
    noArtifactsDesc: 'Ģenerētie attēli un failu izvades parādīsies šeit, tiklīdz sesijas tos radīs.',
    failedLoad: 'Neizdevās ielādēt artefaktus',
    openFailed: 'Neizdevās atvērt',
    itemsImage: 'attēli',
    itemsLink: 'saites',
    itemsFile: 'faili',
    itemsGeneric: 'vienumi',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} no ${total}`,
    goToPage: (itemLabel, page) => `Doties uz ${itemLabel} lapu ${page}`,
    colTitleLink: 'Saites nosaukums',
    colTitleFile: 'Nosaukums',
    colTitleDefault: 'Virsraksts / nosaukums',
    colLocationLink: 'URL',
    colLocationFile: 'Ceļš',
    colLocationDefault: 'Atrašanās vieta',
    colSession: 'Sesija',
    kindImage: 'attēls',
    kindFile: 'fails',
    kindLink: 'saite',
    chat: 'Tērzēšana',
    copyUrl: 'Kopēt URL',
    copyPath: 'Kopēt ceļu'
  },
  sidebar: {
    nav: {
      'new-session': 'Jauna sesija',
      skills: 'Iespējas',
      messaging: 'Ziņojumapmaiņa',
      artifacts: 'Artefakti'
    },
    searchAria: 'Meklēt sesijas',
    searchPlaceholder: 'Meklēt sesijas…',
    clearSearch: 'Notīrīt meklēšanu',
    noMatch: query => `Neviena sesija neatbilst “${query}”.`,
    results: 'Rezultāti',
    pinned: 'Piespraustās',
    sessions: 'Sesijas',
    cronJobs: 'Cron uzdevumi',
    groupAriaGrouped: 'Rādīt sesijas vienā sarakstā',
    groupAriaUngrouped: 'Grupēt sesijas pēc darbvietas',
    showProjects: 'Rādīt projektus',
    showSessions: 'Rādīt sesijas',
    groupTitleGrouped: 'Atgrupēt sesijas',
    groupTitleUngrouped: 'Grupēt pēc darbvietas',
    allPinned: 'Šeit viss ir piesprausts. Atsprausti čatu, lai tas parādītos nesenajos.',
    shiftClickHint: 'Shift+klikšķis uz čata, lai piespraustu',
    noWorkspace: 'Nav darbvietas',
    noProject: 'Nav projekta',
    projectEmpty: 'Vēl nav sesiju',
    noSessions: 'Vēl nav sesiju',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Jauns projekts',
      createTitle: 'Jauns projekts',
      createDesc: 'Nosauciet darbvietu un pievienojiet vienu vai vairākas mapes.',
      renameTitle: 'Pārdēvēt projektu',
      addFolderTitle: 'Pievienot mapi',
      namePlaceholder: 'piem., Skunkworks',
      foldersLabel: 'Mapes',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'Par ko ir šis projekts? (saglabāts IDEA.md)',
      ideaGenerate: 'Ģenerēt ideju',
      ideaGenerating: 'Ģenerē…',
      ideaShuffle: 'Sajaukt veidnes',
      noFolders: 'Vēl nav pievienota neviena mape.',
      addFolder: 'Pievienot mapi',
      primaryBadge: 'primārais',
      removeFolder: 'Noņemt',
      create: 'Izveidot',
      menu: 'Projekta darbības',
      menuRename: 'Pārdēvēt',
      menuAppearance: 'Izskats',
      noColor: 'Nav krāsas',
      menuAddFolder: 'Pievienot mapi',
      menuSetActive: 'Padarīt aktīvu',
      menuDelete: 'Dzēst',
      reveal: 'Parādīt mapē',
      copyPath: 'Kopēt ceļu',
      removeFromSidebar: 'Slēpt no sānjoslas',
      createFailed: 'Neizdevās izveidot projektu',
      staleBackend:
        'Atjauniniet OpenAmer aizmugursistēmu, lai izveidotu projektus — jūsu aizmugursistēma ir vecāka nekā šī darbvirsmas lietotne (Iestatījumi → Atjauninājumi → Aizmugursistēma).',
      deleteConfirm: 'Tas noņem saglabāto projektu no OpenAmer. Faili, git repozitoriji un darba koki paliek neskarti.',
      startWork: 'Jauna darba koksne',
      newWorktreeTitle: 'Jauna darba koksne',
      newWorktreeDesc: 'Nosauciet zaru šai darba koksnei.',
      branchPlaceholder: 'piem., mana-funkcija',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Meklēt zarus…',
      baseBranchNone: 'Zari nav atrasti',
      startWorkFailed: 'Nevarēja izveidot darba koksni',
      convertBranch: 'Konvertēt zaru…',
      convertBranchTitle: 'Konvertēt zaru',
      convertBranchDesc: 'Atveriet izsauktos zarus vai izveidojiet darba koksni brīvam zaram.',
      convertBranchPlaceholder: 'Meklēt zarus…',
      convertBranchInstead: 'Konvertēt esošu zaru',
      branchOpenExisting: 'atvērt',
      branchSwitchHome: 'pārslēgt uz sākumu',
      branchCreateWorktree: 'jauna darba koksne',
      branchesLoading: 'Ielādē zarus…',
      noBranches: 'Zari nav atrasti',
      removeWorktree: 'Noņemt darba koksni',
      removeWorktreeFailed: 'Nevarēja noņemt darba koksni (nefiksētas izmaiņas?)',
      removeWorktreeConfirm:
        'Noņemiet to no git (izdzēš darba koksnes direktoriju; zars paliek), vai vienkārši paslēpiet joslu sānjoslā un atstājiet darba koksni diskā.',
      removeWorktreeDirty:
        'Šim darba kokam ir neapstiprinātas izmaiņas. Noņemt to piespiedu kārtā (izmetīs šīs izmaiņas) vai vienkārši paslēpt joslu un paturēt to diskā.',
      forceRemove: 'Noņemt piespiedu kārtā',
      enter: label => `Atvērt ${label}`,
      reorder: label => `Pārkārtot ${label}`,
      toggle: label => `Pārslēgt ${label} sesijas`,
      back: 'Visi projekti'
    },
    newSessionIn: label => `Jauna sesija ${label}`,
    showMoreIn: (count, label) => `Rādīt ${count} vairāk ${label}`,
    loading: 'Ielādē…',
    loadMore: 'Ielādēt vairāk',
    loadCount: step => `Ielādēt vēl ${step}`,
    row: {
      pin: 'Piespraust',
      unpin: 'Atvienot',
      copyId: 'Kopēt ID',
      export: 'Eksportēt',
      branchFrom: 'Zari',
      rename: 'Pārsaukt',
      archive: 'Arhivēt',
      newWindow: 'Jauns logs',
      hideTabBar: 'Slēpt cilņu joslu',
      openInNewTab: 'Atvērt jaunā cilnē',
      openInSplit: 'Atvērt dalīti',
      copyIdFailed: 'Neizdevās kopēt sesijas ID',
      actionsFor: title => `Darbības: ${title}`,
      sessionActions: 'Sesijas darbības',
      sessionRunning: 'Sesija darbojas',
      needsInput: 'Nepieciešama jūsu ievade',
      waitingForAnswer: 'Gaida jūsu atbildi',
      finishedUnread: 'Pabeigts — nelasīts',
      backgroundRunning: 'Fona uzdevums darbojas',
      handoffOrigin: platform => `Nodots no ${platform}`,
      ownedByProfile: profile => `Profils: ${profile}`,
      renamed: 'Pārsaukts',
      renameFailed: 'Pārsaukšana neizdevās',
      renameTitle: 'Pārsaukt sesiju',
      renameDesc: 'Piešķiriet šai tērzēšanai atmiņā paliekošu nosaukumu. Atstājiet tukšu, lai notīrītu.',
      untitledPlaceholder: 'Sesija bez nosaukuma',
      untitledChat: id => `Saruna ${id}`,
      ageNow: 'tagad',
      ageDay: 'd.',
      ageHour: 'st',
      ageMin: 'mēn.'
    },
    dateDivider: {
      today: 'Šodien agrāk',
      yesterday: 'Vakar',
      thisWeek: 'Šonedēļ agrāk',
      lastWeek: 'Pagājušajā nedēļā',
      thisMonth: 'Agrāk šomēnes'
    }
  },
  composer: {
    message: 'Ziņojums',
    wakingProfile: profile => `Mostas ${profile}…`,
    placeholderStarting: 'Palaiž OpenAmer...',
    placeholderReconnecting: 'Atkal pieslēdzas OpenAmer…',
    placeholderFollowUp: 'Sūtīt papildu ziņu',
    newSessionPlaceholders: [
      'Ko veidojam?',
      'Uzdod OpenAmer uzdevumu',
      'Kas tev prātā?',
      'Apraksti, kas tev vajadzīgs',
      'Ko risināsim?',
      'Jautā jebko',
      'Sāc ar mērķi'
    ],
    followUpPlaceholders: [
      'Nosūti papildu ziņu',
      'Pievieno vairāk konteksta',
      'Precizē pieprasījumu',
      'Kas tālāk?',
      'Turpini',
      'Ej vēl tālāk',
      'Pielāgot vai turpināt'
    ],
    startVoice: 'Sākt balss sarunu',
    queueMessage: 'Ievietot ziņojumu rindā',
    steer: 'Vadīt pašreizējo izpildi',
    stop: 'Apturēt',
    send: 'Sūtīt',
    speaking: 'Runā',
    transcribing: 'Transkribē',
    thinking: 'Domā',
    muted: 'Noklusināts',
    listening: 'Klausās',
    muteMic: 'Noklusināt mikrofonu',
    unmuteMic: 'Ieslēgt mikrofonu',
    stopListening: 'Pārtraukt klausīšanos un sūtīt',
    stopShort: 'Apturēt',
    endConversation: 'Beigt balss sarunu',
    endShort: 'Beigt',
    stopDictation: 'Pārtraukt diktēšanu',
    transcribingDictation: 'Diktējuma pārrakstīšana',
    voiceDictation: 'Balss diktēšana',
    speakReplies: 'Lasīt atbildes skaļi',
    stopSpeakingReplies: 'Pārtraukt atbilžu lasīšanu skaļi',
    lookupLoading: 'Meklē…',
    lookupNoMatches: 'Nav atbilstību.',
    lookupTry: 'Mēģiniet',
    lookupOr: 'vai',
    commonCommands: 'Biežākās komandas',
    hotkeys: 'Ātrie taustiņi',
    helpFooter: 'atver pilnu paneli · aizver ar backspace',
    commandDescs: {
      '/help': 'pilns komandu un ātro taustiņu saraksts',
      '/clear': 'sākt jaunu sesiju',
      '/resume': 'atsākt iepriekšēju sesiju',
      '/details': 'kontrolēt transkripta detalitātes līmeni',
      '/copy': 'kopēt atlasi vai pēdējo asistenta ziņu',
      '/quit': 'iziet no openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'atsauces uz failiem, mapēm, URL, git',
      'composer.slash': 'slīpsvītras komandu palete',
      'composer.help': 'šī īsā palīdzība (aizver ar delete)',
      'composer.sendNewline': 'sūtīt · Shift+Enter jaunai rindai',
      'composer.sendQueued': 'sūtīt nākamo rindā esošo',
      'keybinds.openPanel': 'visas tastatūras saīsnes',
      'composer.cancel': 'aizvērt uznirstošo logu · atcelt izpildi',
      'composer.history': 'pārcyklosiet uznirstošo logu / vēsturi'
    },
    attachUrlTitle: 'Pievienot URL',
    attachUrlDesc: 'OpenAmer ielādīs lapu un iekļaus to kā kontekstu šai rindai.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Iekļaujiet pilno URL, piemēram, ',
    attach: 'Pievienot',
    queued: count => `${count} Rindā`,
    queuedPaused: count => `${count} Rindā — pauzēts`,
    attachmentOnly: 'Rinda tikai ar pielikumu',
    emptyTurn: 'Tukša rinda',
    attachments: count => `${count} ${count === 1 ? 'pielikums' : 'pielikumi'}`,
    editingInComposer: 'Rediģēšana redaktorā',
    editingQueuedInComposer: 'Rediģēšana rindā esošā ziņojuma redaktorā',
    queueEdit: 'Rediģēt',
    queueSendNext: 'Nākamā',
    queueSend: 'Sūtīt',
    queueDelete: 'Dzēst',
    queueResume: 'Atsākt',
    queueResumeTip: 'Pauzēts ar Stop — atsākiet rindā esošo ziņojumu sūtīšanu',
    queueStuckTitle: 'Rindā esošais ziņojums nav nosūtīts',
    queueStuckBody: 'Rindā esošā ziņojuma sūtīšana neizdevās. Tas joprojām ir rindā — mēģiniet to nosūtīt vēlreiz.',
    previewUnavailable: 'Priekšskatījums nav pieejams',
    previewLabel: label => `Priekšskatījums ${label}`,
    couldNotPreview: label => `Nevarēja priekšskatīt ${label}`,
    removeAttachment: label => `Noņemt ${label}`,
    dictating: 'Diktēšana',
    preparingAudio: 'Sagatavo audio',
    speakingResponse: 'Nolasa atbildi',
    readingAloud: 'Nolasa skaļi',
    themeSuggestions: 'Darbvirsmas tēmu ieteikumi',
    noMatchingThemes: 'Nav atbilstošu tēmu.',
    themeTryPre: 'Mēģiniet ',
    themeTryPost: '.',
    attachLabel: 'Pievienot',
    files: 'Faili…',
    folder: 'Mape…',
    images: 'Attēli…',
    pasteImage: 'Ielīmēt attēlu',
    url: 'URL…',
    promptSnippets: 'Uzvedņu fragmenti…',
    tipPre: 'Padoms: ierakstiet ',
    tipPost: ' lai tekstā atsauktos uz failiem.',
    snippetsTitle: 'Uzvedņu fragmenti',
    snippetsDesc: 'Izvēlieties sākuma uzvedni, ko ievietot ievades laukā.',
    dropFiles: 'Nometiet failus, lai pievienotu',
    dropSession: 'Nomet, lai piesaistītu šo tērzēšanu',
    snippets: {
      codeReview: {
        label: 'Koda pārskats',
        description:
          'Auditē pašreizējās izmaiņas, lai atrastu regresijas, izlaistas malas situācijas un trūkstošus testus.',
        text: 'Lūdzu, pārskati šo, vai nav kļūdu, regresiju un trūkstošu testu.'
      },
      implementationPlan: {
        label: 'Ieviešanas plāns',
        description: 'Ieskicē pieeju pirms ķeries pie koda, lai izmaiņu kopums paliktu fokusēts.',
        text: 'Lūdzu, pirms koda maiņas izveido kodolīgu ieviešanas plānu.'
      },
      explainThis: {
        label: 'Paskaidro šo',
        description: 'Izstāsti, kā darbojas atlasītais kods, un pievieno saites uz galvenajiem failiem.',
        text: 'Lūdzu, paskaidro, kā tas darbojas, un norādi uz galvenajiem failiem.'
      }
    },
    promptLab: {
      title: 'Uzvedņu laboratorija',
      description: 'Meklē, pārlūko pēc tēmas vai saglabā savas uzvednes.',
      searchPlaceholder: 'Meklēt uzvednes',
      saved: 'Saglabātās uzvednes',
      savedEmpty: 'Vēl nav saglabātu uzvedņu',
      topicsTitle: 'Tēmas',
      showLess: 'Rādīt mazāk',
      showMore: 'Rādīt vairāk',
      filterAll: 'Visas',
      filterCore: 'OpenAmer',
      filterOwn: 'Manas',
      empty: 'Neviena uzvedne neatbilst',
      emptyHint: 'Izvēlies citu tēmu vai notīri meklēšanu.',
      newPrompt: 'Jauna uzvedne',
      newPromptTitle: 'Nosaukums',
      newPromptBody: 'Uzvednes teksts ar [vietturiem]',
      savePrompt: 'Saglabāt uzvedni',
      cancelPrompt: 'Atcelt',
      bookmark: 'Pievienot uzvedni grāmatzīmēm',
      unsavePrompt: 'Noņemt grāmatzīmi',
      removePrompt: 'Dzēst uzvedni',
      suggestedByCore: 'Ieteica OpenAmer',
      createdByYou: 'Tava izveidotā',
      insertHint: 'uzvedne tiek ievietota ievades laukā',
      topics: {
        analyze: 'Analizēt',
        ask: 'Jautāt',
        assist: 'Palīdzēt',
        followUp: 'Papildjautājums',
        code: 'Kodēt',
        create: 'Veidot',
        edit: 'Rediģēt',
        learn: 'Mācīties',
        optimize: 'Optimizēt',
        personalize: 'Personalizēt',
        prepare: 'Sagatavot',
        troubleshoot: 'Novērst problēmas'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Salīdziniet AI atbalstītu analīzi ar manuālu analīzi [purpose]: stiprās puses, aklās zonas un kura metode uzvar kurā gadījumā.',
          title: 'Salīdzināt AI ar manuālu analīzi'
        },
        'compare-options': {
          body: 'Uzskaitiet [Option A] un [Option B] priekšrocības un trūkumus [project] gadījumā pēc vieniem un tiem pašiem kritērijiem, pēc tam iesakiet vienu ar pamatojumu.',
          title: 'Izsvērt A un B variantus'
        },
        'compare-history': {
          body: 'Salīdziniet, kā [projects or approaches] darbojās [time range] laikā, un izvelciet mācības, kas joprojām ir aktuālas.',
          title: 'Salīdzināt iepriekšējo sniegumu'
        },
        'summarize-differences': {
          body: 'Apkopojiet galvenās atšķirības starp [tool 1] un [tool 2] [use case] vajadzībām tabulā: iespējas, izmaksas, piepūle, risks.',
          title: 'Apkopot rīku atšķirības'
        },
        'root-cause': {
          body: 'Analizējiet [symptom] un atdaliet pamatcēloni no blakusefekta. Katrai hipotēzei nosauciet pārbaudi, kas to atspēkotu.',
          title: 'Atdalīt cēloni no simptoma'
        },
        'measure-claim': {
          body: 'Mans apgalvojums ir [claim]. Definējiet precīzu mērījumu, kas to pierādītu vai atspēkotu, pēc tam veiciet to un ziņojiet skaitli.',
          title: 'Pārvērst apgalvojumu mērījumā'
        },
        'clarify-scope': {
          body: 'Pirms ieviešat [task], uzdodiet man piecus jautājumus, kuru atbildes visvairāk mainītu dizainu.',
          title: 'Noskaidrot pirms būvēšanas'
        },
        'challenge-assumptions': {
          body: 'Uzskaiti visus pieņēmumus, ko šis plāns izdara par [area]. Atzīmē, kuri ir pārbaudīti un kuri ir minējumi.',
          title: 'Atklāj slēptos pieņēmumus'
        },
        'whats-missing': {
          body: 'Kas šeit trūkst, lai [goal] varētu uzskatīt par pabeigtu? Atsevišķi nosauc robus pierādījumos, testos, dokumentācijā un kļūdu apstrādē.',
          title: 'Kas vēl trūkst'
        },
        'decision-record': {
          body: 'Uzraksti īsu lēmuma ierakstu par [decision]: konteksts, apsvērtās iespējas, izvēle, sekas un kas to varētu mainīt pretējā virzienā.',
          title: 'Uzraksti lēmuma ierakstu'
        },
        'second-opinion': {
          body: 'Darbojies kā skeptisks [plan or code] recenzents. Kur tu liktu likmi, ka tas vispirms salūzīs, un kāds ir lētākais aizsargs pret to?',
          title: 'Iegūsti otru viedokli'
        },
        'plan-my-day': {
          body: 'Sakārto šī projekta atvērtos darbus pēc ietekmes un izvēlies trīs lietas, kas man šodien jādara, ar pamatojumu katrai.',
          title: 'Ieplāno manu dienu'
        },
        'summarize-thread': {
          body: 'Apkopo šo sarunu: pieņemtie lēmumi, atvērtie jautājumi un kas notiks tālāk. Turi to zem 150 vārdiem.',
          title: 'Apkopo šo pavedienu'
        },
        'draft-reply': {
          body: 'Sagatavo atbildi uz [message] manā balsī: īsi, faktiski, bez liekvārdības. Nosauc vienu lietu, kas man no viņiem vēl jāsaņem.',
          title: 'Sagatavo atbildi'
        },
        checklist: {
          body: 'Pārvērt [goal] sakārtotā kontrolsarakstā ar pārbaudes soli katram punktam, lai neko nevarētu atzīmēt kā pabeigtu bez pierādījumiem.',
          title: 'Pārvērt to kontrolsarakstā'
        },
        'meeting-notes': {
          body: 'Pārvērt šīs piezīmes darbības punktos ar atbildīgo un nākamo soli, pēc tam uzskaiti, kas vēl nav izlemts.',
          title: 'Piezīmes darbībās'
        },
        'resume-work': {
          body: 'Izlasi šī projekta pašreizējo stāvokli un precīzi pasaki, kur mēs apstājāmies, kas ir pārbaudīts un kāds ir vienīgais nākamais solis.',
          title: 'Turpini no vietas, kur apstājāmies'
        },
        'find-open-todos': {
          body: 'Meklē šajā projektā TODO, FIXME un puspabeigtus koda ceļus, pēc tam sarindo tos pēc riska, ja tos atstāj bez ievērības.',
          title: 'Atrodi atvērtos galus'
        },
        'recap-session': {
          body: 'Apkopo pēdējo sesiju par [topic]: kas mainījās diskā, kas tika tikai apgalvots un kam vēl vajadzīgs pierādījums.',
          title: 'Apkopo pēdējo sesiju'
        },
        'catch-up-changes': {
          body: 'Parādi, kas šajā repozitorijā mainījās kopš [date or commit], un atdali uzvedības izmaiņas no pārstrukturēšanas un formatējuma.',
          title: 'Aizpildīt izmaiņas'
        },
        'restore-context': {
          body: 'Atjaunot manu kontekstu [task] no repozitorija un piezīmēm: ko tas dara, kā tas tiek testēts un kur parasti tas kļūst.',
          title: 'Atjaunot manu kontekstu'
        },
        'code-review': {
          body: 'Pārskatīt pašreizējo izmaiņu par regresijām, izlaistām robežsituācijām un trūkstošiem testiem. Ziņot rezultātus pēc smaguma, ar failu un rindu.',
          title: 'Koda pārskats'
        },
        'implementation-plan': {
          body: 'Rakstīt īsu īstenošanas plānu pirms koda izmaiņām: faili, izmaiņu secība, riski un kā katrs solis tiek pārbaudīts.',
          title: 'Ieviešanas plāns'
        },
        'explain-this': {
          body: 'Izskaidrot, kā tas darbojas, un norādīt uz galvenajiem failiem: ieejas punktu, datu plūsmu un neparasto daļu.',
          title: 'Izskaidrot šo kodu'
        },
        'write-tests': {
          body: 'Rakstīt trūkstošos testus, ieskaitot vienu, kas neizdodas pirms labojuma. Izpildīt tos un parādīt rezultātus.',
          title: 'Rakstīt trūkstošos testus'
        },
        'find-bug': {
          body: 'Atrast, kāpēc [symptom] notiek. Veidot vienu hipotēzi vienlaikus, pierādīt vai iznīcināt to ar mērījumu, un tikai tad mainīt kodu.',
          title: 'Atrast kļūdu'
        },
        'tighten-diff': {
          body: 'Samazināt šo izmaiņu uz mazāko diff, kas atrisinās problēmu. Uzskaitīt, ko izlaistu un kāpēc.',
          title: 'Paturēt diff mazāku'
        },
        'scaffold-feature': {
          body: 'Izveidot [feature] no sākuma līdz beigām: datu modeli, ieejas punktu, testus un dokumentāciju. Nosaukt katru izveidoto failu',
          title: 'Izveidot funkciju'
        },
        'write-readme': {
          body: 'Rakstīt README šim projektam: ko tas dara, kā to palaist, kā pārbaudīt, ka tas darbojas, un zināmās ierobežojumus.',
          title: 'Rakstīt README'
        },
        'api-endpoint': {
          body: 'Pievienot galamērķi [resource]: maršrutu, validāciju, kļūdu gadījumus un testu katram gadījumam. Sekot esošajām paraugiem.',
          title: 'Pievienot galamērķi'
        },
        'ui-component': {
          body: 'Izveidot [component] ar esošajām primitīvām: stāvokļus uzlādei, tukšumam, kļūmai un pilnam, kā arī tastatūras piekļuvi',
          title: 'Izveidot UI komponentu'
        },
        'sample-data': {
          body: 'Ģenerēt reālistiskus parauga datus [entity]: 20 rindas, kas atklāj robežsituācijas, kuras UI jāiztur',
          title: 'Ģenerēt parauga datus'
        },
        'rename-across': {
          body: 'Pārdēvēt [old name] uz [new name] visur, kur to lieto, ieskaitot testus, dokumentāciju un konfigurāciju. Pirms rediģēšanas parādi sarakstu.',
          title: 'Pārdēvēšana visā kodā'
        },
        'extract-function': {
          body: 'Iegūst [block] atsevišķā nosaukta funkcijā ar testu. Saglabā uzvedību identisku un paskaidro, kāpēc nosaukums ir piemērots.',
          title: 'Funkcijas izveide'
        },
        'migrate-api': {
          body: 'Pārcelt [call site] uz [new API]. Saraksti visas uzvedības atšķirības un aptver katru ar testu.',
          title: 'Pārcelšana uz jauno API'
        },
        'update-deps': {
          body: 'Atjaunināt [dependency] uz jaunāko saderīgo versiju, palaist pārbaudes un ziņot, kas sabruka, ar labojuma diffu.',
          title: 'Atjaunināt atkarības'
        },
        'format-pass': {
          body: 'Palaist formatētāju uz [path] kā atsevišķu commitu, lai nākamā reālā izmaiņa būtu lasāma. Pierādi, ka diffs ir tikai formatēšana.',
          title: 'Tikai formatēšanas cauriens'
        },
        'tour-codebase': {
          body: 'Dod man lasīšanas ekskursiju pa šo kodu: piecus failus, kas to visvairāk paskaidro, pareizā secībā, pa vienam teikumam katram.',
          title: 'Ekskursija pa kodu'
        },
        'teach-concept': {
          body: 'Iemāci man [concept], sākot no tā, ko jau zinu par [related thing], ar vienu izstrādātu piemēru un vienu slazdījumu.',
          title: 'Iemācīt konceptu'
        },
        'trace-dataflow': {
          body: 'Izseko [value] no tā, kur tas nonāk sistēmā, līdz tam, kur tiek glabāts un attēlots. Nosauc katru posmu ar failu un funkciju.',
          title: 'Datu plūsmas izsekošana'
        },
        'quiz-me': {
          body: 'Uzdod man jautājumus par [topic] ar pieciem jautājumiem, kas kļūst grūtāki, tad paskaidro tos, kurus nezinu.',
          title: 'Jautājumu viktorīna'
        },
        'reading-list': {
          body: 'Dod man īsu lasīšanas sarakstu par [topic]: vispirms primārie avoti, katram — ko tas atbild un ko tas neatbild.',
          title: 'Lasīšanas saraksta sagatavošana'
        },
        'profile-hotpath': {
          body: 'Veic profilēšanu [path or function] un nosauc trīs lielākās izmaksas ar skaitļiem. Nemaini neko, kamēr mērījums netiek atkārtots.',
          title: 'Karstā ceļa profilēšana'
        },
        'reduce-tokens': {
          body: 'Samazini [prompt or request] tokenu izmaksas par pusi, nezaudējot daļas, kas maina atbildi. Parādi pirms un pēc.',
          title: 'Tokenu izmaksu samazināšana'
        },
        'cache-plan': {
          body: 'Projektē kešatmiņu [call]: atslēga, atlīdzināšana, vecuma risks un tests, kas pierāda, ka vecāku datu nolasīšana nevar notikt.',
          title: 'Pievienot kešatmiņu'
        },
        'query-tuning': {
          body: 'Padarīt [query] ātrāku un rādīt plānu pirms un pēc. Ja plāns nemainās, tā arī norunāt un apturēties.',
          title: 'Pielāgot vaicājumu'
        },
        'bundle-size': {
          body: 'Paskaidrot, kas lika [bundle] izaugt par [size], un noņemt to, nemainot uzvedību. Pierādīt izmēru atšķirību.',
          title: 'Samazināt bundle'
        },
        'set-tone': {
          body: 'No šī brīža atbildēt [tone, e.g. blunt and short] veidā. Kods un commiti angļu valodā.',
          title: 'Iestatīt toni'
        },
        'set-format': {
          body: 'Vispirms atbildēt ar rezultātu, tad ne vairāk par trim atbalsta rindām. Bez ievada, bez kopsavilkuma beigās.',
          title: 'Iestatīt atbildes formātu'
        },
        'define-boundaries': {
          body: 'Atcerēties šos noteikumus šim projektam: vienmēr [do this], nekad [do that]. Piemērot tos, vairs nevaicājot.',
          title: 'Definēt, ko darīt un ko nedarīt'
        },
        'remember-context': {
          body: 'Saglabāt to kā ilgtermiņa kontekstu: [fact]. Izmantot nākamajās sesijās, nevaicājot.',
          title: 'Atcerēties šo kontekstu'
        },
        'explain-my-style': {
          body: 'Nolasīt manas pēdējās ziņas un aprakstīt manu darba stila punktos, tad norunāt, ko man vajagētu mainīt, lai atbilstu tam.',
          title: 'Nolasīt manu stila'
        },
        'release-checklist': {
          body: 'Rakstīt izlaišanas kontrolsarakstu [version]: kas ir pārbaudīts, kas izplatās, kas tiek paziņots un kas ir atkārtotās izlaišanas punkts.',
          title: 'Izlaišanas kontrolraksts'
        },
        'migration-plan': {
          body: 'Rakstīt migrācijas plānu [change]: soļu secība, ko var droši palaist divreiz un kā pārbaudīt katru posmu.',
          title: 'Migrācijas plāns'
        },
        'test-plan': {
          body: 'Rakstīt testēšanas plānu [feature]: svarīgie gadījumi, pa vienam testam katram, un kuru tu rakstītu vispirms.',
          title: 'Testēšanas plāns'
        },
        'risk-register': {
          body: 'Uzskaitīt [plan] riskus ar iespējamību, ietekmi un lētāko agrīno signālu katram.',
          title: 'Risku reģistrs'
        },
        'rollback-plan': {
          body: 'Rakstīt atkārtotās izlaišanas plānu [change]: precīzi soļi atpakaļ, kādi dati jāsaglabā un kā pierādīt, ka atkārtotā izlaišana izdevās.',
          title: 'Atkārtotās izlaišanas plāns'
        },
        'debug-repro': {
          body: 'Izveido mazāko [bug] reproducēšanas piemēru un parādi, ka tas neizdodas. Nekādu labojumu, pirms reproducēšana ir uzticama.',
          title: 'Izveido reprodukciju'
        },
        'read-stacktrace': {
          body: 'Izlasi šo izsaukumu steku, nosauc pirmo kadru, kas pieder mums, un pasaki, kādā stāvoklī kods tajā brīdī bija.',
          title: 'Izlasi izsaukumu steku'
        },
        'flaky-test': {
          body: 'Noskaidro, kāpēc [test] ir nestabils: vai vaina ir laika noteikšanā, koplietotā stāvoklī vai vidē? Ziņo pierādījumus, pēc tam novērs cēloni.',
          title: 'Savaldī nestabilu testu'
        },
        'env-diff': {
          body: 'Salīdzini vidi, kurā [thing] darbojas, ar vidi, kurā tas neizdodas: versijas, ceļi, vides mainīgie, atļaujas.',
          title: 'Salīdzini vides'
        },
        'recover-state': {
          body: 'Šis stāvoklis ir bojāts: [symptom]. Nosaki, kas vēl ir neskarts, dublē to, pēc tam labo pa vienam pārbaudāmam solim.',
          title: 'Atjauno bojātu stāvokli'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aģenti',
    background: count => `${count} Fonā`,
    subagents: count => `${count} ${count === 1 ? 'Apakšagents' : 'Apakšagenti'}`,
    todos: (done, total) => `Uzdevumi ${done}/${total}`,
    running: 'Darbojas',
    stop: 'Apturēt',
    dismiss: 'Aizvērt',
    exit: code => `iziet ${code}`,
    coding: {
      title: 'Darba koks',
      noBranch: 'Nav zara',
      detached: 'atdalīts',
      clean: 'Tīrs',
      changed: count => `${count} mainīti`,
      ahead: count => `${count} priekšā`,
      behind: count => `${count} atpalikuši`,
      review: 'Pārskatīt',
      close: 'Aizvērt',
      openChanges: 'Atvērt izmaiņas',
      openFile: 'Atvērt failu',
      stage: 'Sagatavot',
      unstage: 'Atcelt sagatavošanu',
      stageAll: 'Sagatavot visu',
      viewAsTree: 'Rādīt kā koku',
      viewAsList: 'Rādīt kā sarakstu',
      revert: 'Atgriezt',
      revertAll: 'Atgriezt visu',
      revertConfirm: 'Atmest šī faila izmaiņas un atjaunot to komitētajā stāvoklī? To nevar atsaukt.',
      revertAllConfirm: 'Atmest visas izmaiņas un atjaunot failus komitētajā stāvoklī? To nevar atsaukt.',
      staged: 'Sagatavotie',
      noChanges: 'Nav izmaiņu',
      notRepo: 'Šis nav git repozitorijs',
      noDiff: 'Nav atšķirību, ko rādīt',
      scopeUncommitted: 'Necommitēts',
      scopeBranch: 'Atzars',
      scopeLastTurn: 'Pēdējā kārta',
      commit: 'Commitēt',
      commitAndPush: 'Commitēt un nosūtīt',
      commitPlaceholder: 'Ziņojums (⌘↵, lai commitētu)',
      generateCommitMessage: 'Ģenerēt commit ziņojumu',
      stopGenerating: 'Pārtraukt ģenerēšanu',
      createPr: 'Izveidot PR',
      openPr: 'Atvērt PR',
      ghMissing: 'Instalējiet GitHub CLI (gh) un piesakieties, lai atvērtu PR',
      agentShip: 'Lūgt OpenAmer atvērt PR',
      agentShipPrompt:
        'Pārskatiet pašreizējās izmaiņas, commitējiet tās ar skaidru conventional-commit ziņojumu, nosūtiet atzaru un atveriet izmaiņu pieprasījumu.',
      newBranch: 'Jauns atzars',
      branchOffFrom: base => `Jauns atzars no ${base}`,
      switchTo: branch => `Pārslēgties uz ${branch}`,
      switchFailed: branch => `Neizdevās pārslēgties uz ${branch}`,
      worktrees: 'Darba koki'
    }
  },
  updates: {
    stages: {
      idle: 'Gatavojas…',
      prepare: 'Gatavojamies…',
      fetch: 'Lejupielādē…',
      pull: 'Gandrīz gatavs…',
      pydeps: 'Pabeidzam…',
      update: 'Atjauninām OpenAmer…',
      rebuild: 'Pārbūvējam darbvirsmas lietotni…',
      restart: 'Restartējam OpenAmer…',
      done: 'Atjaunināšana pabeigta',
      manual: 'Atjauniniet no termināļa',
      guiSkew: 'Atjauniniet darbvirsmas lietotni',
      error: 'Atjaunināšana apturēta'
    },
    checking: 'Meklējam atjauninājumus…',
    checkFailedTitle: 'Nevarēja pārbaudīt atjauninājumus',
    tryAgain: 'Mēģiniet vēlreiz',
    notAvailableTitle: 'Atjauninājums nav pieejams',
    unsupportedMessage: 'Šī OpenAmer versija nevar sevi atjaunināt no lietotnes iekšienes.',
    connectionRetry: 'Pārbaudiet savienojumu un mēģiniet vēlreiz.',
    latestBody: 'Jūs izmantojat jaunāko versiju.',
    latestBodyBackend: 'Aizmugursistēmā darbojas jaunākā versija.',
    allSetTitle: 'Viss gatavs',
    availableTitle: 'Pieejams jauns atjauninājums',
    availableBody: 'Jauna OpenAmer versija ir gatava instalēšanai.',
    availableTitleBackend: 'Pieejams aizmugursistēmas atjauninājums',
    availableBodyBackend: 'Jaunāka pievienotās OpenAmer aizmugursistēmas versija ir gatava instalēšanai.',
    availableBodyNoChangelog: 'Jaunāka versija ir gatava. Šim instalācijas veidam nav pieejamas laidiena piezīmes.',
    updateNow: 'Atjaunināt tagad',
    maybeLater: 'Varbūt vēlāk',
    moreChanges: count => `+ ${count} papildus${count === 1 ? 'izmaiņa' : 'izmaiņas'} izmaiņa iekļauta.`,
    manualTitle: 'Atjauniniet no termināļa',
    manualBody: 'Jūs instalējāt OpenAmer no komandrindas, tāpēc atjauninājumi notiek arī tur. Ielīmējiet šo terminālī:',
    manualPickedUp: 'OpenAmer pārņems jauno versiju nākamreiz, kad to palaidīsiet.',
    guiSkewTitle: 'Atjauniniet darbvirsmas lietotni',
    guiSkewBody:
      'Aizmugursistēma tika atjaunināta, bet šī darbvirsmas lietotnes pakotne netika mainīta. Atjauniniet vai pārinstalējiet OpenAmer darbvirsmas lietotni (jūsu AppImage / .deb / .rpm), lai tā atbilstu.',
    copy: 'Kopēt',
    copied: 'Kopēts',
    done: 'Gatavs',
    applyingBody:
      'OpenAmer atjauninātājs pārņem vadību savā logā un automātiski atkārtoti atver OpenAmer, kad tas ir pabeigts. Lūdzu, atjaunināšanas laikā neatveriet OpenAmer vēlreiz.',
    applyingBodyBackend:
      'Attālā aizmugursistēma instalē atjauninājumu un tiks restartēta. OpenAmer automātiski izveidos savienojumu no jauna, kad tā būs pieejama.',
    applyingClose: 'Šis logs aizvērsies atjaunināšanas laikā, pēc tam OpenAmer atvērsies pats no jauna.',
    errorTitle: 'Atjaunināšana netika pabeigta',
    errorBody: 'Nav ko uztraukties — nekas netika zaudēts. Varat mēģināt vēlreiz tagad.',
    notNow: 'Ne tagad',
    applyStatus: {
      preparing: 'Atjaunina aizmuguri…',
      pulling: 'Aizmugure atjauninās…',
      restarting: 'Aizmugure pārstartējas, lai ielādētu atjauninājumu…',
      notAvailable: 'Atjauninājums šai aizmugurei nav pieejams.',
      failed: 'Neizdevās atjaunināt backendu.',
      noReturn:
        'Backends neatgriezās tiešsaistē. Atjaunināšana, iespējams, netika pabeigta — pārbaudiet backenda resursdatoru.'
    },
    appErrors: {
      updateLocked:
        'Atjaunināšana atcelta: šo instalāciju tur atvērts cits OpenAmer logs vai terminālis, kurā darbojas openamer. Aizvērt to un mēģiniet vēlreiz.',
      updateFailed: 'Atjaunināšana netika pabeigta. Nav problēmu — nekas netika zaudēts. Varat mēģināt vēlreiz tagad.'
    }
  },
  install: {
    stageStates: {
      pending: 'Gaida',
      running: 'Instalē',
      succeeded: 'Pabeigts',
      skipped: 'Izlaista',
      failed: 'Neizdevās'
    },
    oneTimeTitle: 'OpenAmer vajag vienreizēju instalēšanu',
    unsupportedDesc: platform =>
      `Automātiska instalēšana pirmajā palaišanā vēl nav pieejama ${platform}. Atveriet termināli un palaidiet zemāk esošo komandu, pēc tam palaidiet šo lietotni no jauna. Nākamajās palaišanās šis posms tiks izlaists.`,
    installCommand: 'Instalēšanas komanda',
    copyCommand: 'Kopēt komandu',
    viewDocs: 'Skatīt instalēšanas dokumentāciju',
    installTo: 'Instalēs uz',
    retryAfterRun: 'Izpildīts — mēģināt vēlreiz',
    setupChoiceTitle: 'Iestatiet OpenAmer Desktop',
    setupChoiceDesc:
      'Savienojiet šo lietotni ar OpenAmer vārtu, ko jau izmantojat, vai instalējiet OpenAmer lokāli šajā datorā.',
    connectExistingTitle: 'Savienot ar esošo OpenAmer',
    connectExistingShort: 'Savienot esošo',
    connectExistingDesc:
      'Izmantojiet attālināto backendu ar sesijas pilnīgu vai pierakstīšanos pārlūkā. Lokālā instalēšana netiks sākta.',
    installLocalTitle: 'Instalēt OpenAmer lokāli',
    installLocalDesc: 'Lejupielādējiet OpenAmer, izveidojiet tā Python vidi un palaidiet backendu šajā datorā.',
    localStartUnavailable: 'Lokālo instalēšanu nevarēja sākt. Restartējiet OpenAmer Desktop un mēģiniet vēlreiz.',
    remoteSetupTitle: 'Savienot ar esošo OpenAmer',
    remoteSetupDesc:
      'Ievadiet vārtejas URL. OpenAmer Desktop noteiks, vai nepieciešams tokens vai pierakstīšanās pārlūkā.',
    remoteUrlTitle: 'Vārtejas URL',
    remoteUrlDesc: 'Izmantojiet OpenAmer vārtejas bāzes URL, iekļaujot https://, ja piekļūstat attālināti.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Nosaka vārtejas autentifikāciju...',
    probeError: 'Nevarēja sasniegt šo OpenAmer vārteju.',
    identityProvider: 'jūsu identitātes nodrošinātājs',
    authTitle: 'Autentifikācija',
    authNeedsOauth: provider => `Pierakstieties ar ${provider}, pirms testējat šo vārteju.`,
    authSignedIn: 'Pierakstīšanās pārlūkā pabeigta.',
    connected: 'Savienots',
    signIn: 'Pierakstīties',
    signInWith: provider => `Pierakstīties ar ${provider}`,
    enterUrlFirst: 'Vispirms ievadiet vārtejas URL.',
    signInIncomplete: 'Pierakstīšanās logs tika aizvērts pirms autentifikācijas pabeigšanas.',
    tokenTitle: 'Sesijas tokens',
    tokenDesc: 'Ielīmējiet sesijas tokenu no attālās vārtejas .env faila.',
    pasteSessionToken: 'Ielīmēt sesijas tokenu',
    incompleteSignInTest: 'Pirms šīs OAuth aizsargātās vārtejas testēšanas pierakstieties.',
    incompleteTokenTest: 'Pirms šīs vārtejas testēšanas ievadiet sesijas tokenu.',
    testConnection: 'Testēt savienojumu',
    testSucceeded: (baseUrl, version) => `Savienots ar ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Lietot un savienot no jauna',
    backToSetup: 'Atpakaļ',
    failedTitle: 'Instalēšana neizdevās',
    settingUpTitle: 'OpenAmer Agent iestatīšana',
    finishingTitle: 'Pabeigšana',
    failedDesc:
      'Viens no instalēšanas sobiem neizdevās. Windows tas var notikt, ja darbojas cita OpenAmer CLI vai datora lietojumuma instance. Apturiet visas darbojošās OpenAmer instances un tad mēģiniet vēlreiz. Pilnu transkriptu skatiet detaļās zemāk vai datora žurnālā.',
    activeDesc:
      'Šis ir vienreizējs iestatījums. OpenAmer instalētājs lejupielādē atkarības un konfigurē jūsu ierīci. Turpmākās palaišanas šo soli izlaist.',
    progress: (completed, total) => `${completed} no ${total} sobas pabeigti`,
    currentStage: stage => ` -- tagad: ${stage}`,
    fetchingManifest: 'Instalētāja manifesta iegūšana...',
    error: 'Kļūda',
    hideOutput: 'Slēpt instalētāja izvadi',
    showOutput: 'Rādīt instalētāja izvadi',
    lines: count => `${count} ${count === 1 ? 'rinda' : 'rindas'}`,
    noOutput: 'Izvades vēl nav.',
    cancelling: 'Atcelšana...',
    cancelInstall: 'Atcelt instalēšanu',
    transcriptSaved: 'Pilns transkripts saglabāts',
    copiedOutput: 'Nokopēts!',
    copyOutput: 'Kopēt izvadi',
    reloadRetry: 'Pārlādēt un mēģināt vēlreiz'
  },
  onboarding: {
    headerTitle: 'Iestatīsim OpenAmer Agent',
    headerDesc:
      'Pievienojiet modeļa pakalpojumu, lai sāktu sarunu. Lielākajai daļai opciju nepieciešams viens klikšķis.',
    preparingInstall: 'OpenAmer pabeidz instalēšanu. Parasti tas aizņem mazāk par minūti pirmajā palaišanā.',
    starting: 'OpenAmer palaižana…',
    lookingUpProviders: 'Pakalpojumu meklēšana...',
    collapse: 'Sakļaut',
    otherProviders: 'Citi pakalpojumi',
    haveApiKey: 'Man ir API atslēga',
    chooseLater: 'Pakalpojumu sniedzēju izvēlēšos vēlāk',
    recommended: 'Ieteicams',
    connected: 'Savienots',
    featuredPitch: 'Viens abonements, 300+ vadošie modeļi — ieteicamais veids, kā darbināt OpenAmer',
    fireworksPitch: 'Tiešs modeļa API — Fireworks mitinātie vadošie modeļi',
    openRouterPitch: 'Viena atslēga, simtiem modeļu — droša noklusējuma izvēle',
    apiKeyOptions: {
      fireworks: {
        short: 'tiešs modeļa API',
        description: 'Tieša piekļuve Fireworks AI mitinātajiem modeļiem.'
      },
      openrouter: {
        short: 'viena atslēga, daudzi modeļi',
        description: 'Simtiem modeļu aiz vienas atslēgas. Labs noklusējums jaunām instalācijām.'
      },
      openai: {
        short: 'GPT klases modeļi',
        description: 'Tieša piekļuve OpenAI modeļiem.'
      },
      gemini: {
        short: 'Gemini modeļi',
        description: 'Tieša piekļuve Google Gemini modeļiem.'
      },
      xai: {
        short: 'Grok modeļi',
        description: 'Tieša piekļuve xAI Grok modeļiem.'
      },
      local: {
        short: 'pašmitināts',
        description:
          'Norādiet OpenAmer uz lokālu vai pašmitinātu OpenAI saderīgu galapunktu (vLLM, llama.cpp, Ollama u.c.).'
      }
    },
    backToSignIn: 'Atpakaļ uz pierakstīšanos',
    getKey: 'Iegūt atslēgu',
    replaceCurrent: 'Aizstāt pašreizējo vērtību',
    pasteApiKey: 'Ielīmēt API atslēgu',
    localApiKeyPlaceholder: 'API atslēga (neobligāta — tikai tad, ja jūsu galapunktam tā ir nepieciešama)',
    couldNotSave: 'Neizdevās saglabāt akreditācijas datus.',
    connecting: 'Notiek savienošana',
    update: 'Atjaunināt',
    flowSubtitles: {
      pkce: 'Atver pārlūku, lai pierakstītos, un pēc tam turpina šeit',
      device_code: 'Atver pārbaudes lapu pārlūkā — OpenAmer savienojas automātiski',
      external: 'Pierakstieties vienreiz terminālī, pēc tam atgriezieties tērzēšanā'
    },
    startingSignIn: provider => `Sāk pierakstīšanos ar ${provider}...`,
    verifyingCode: provider => `Pārbaudām jūsu kodu ar ${provider}...`,
    connectedProvider: provider => `${provider} savienots`,
    connectedPicking: provider => `${provider} savienots. Izvēlamies noklusējuma modeli...`,
    signInFailed: 'Pieteikšanās neizdevās. Mēģiniet vēlreiz.',
    pickDifferentProvider: 'Izvēlieties citu pakalpojumu sniedzēju',
    signInWith: provider => `Pieteikties ar ${provider}`,
    openedBrowser: provider => `Mēs atvērām ${provider} jūsu pārlūkā.`,
    authorizeThere: 'Autorizējiet OpenAmer tur.',
    copyAuthCode: 'Kopējiet autorizācijas kodu un ielīmējiet to zemāk.',
    pasteAuthCode: 'Ielīmējiet autorizācijas kodu',
    reopenAuthPage: 'Vēlreiz atvērt autorizācijas lapu',
    autoBrowser: provider =>
      `Mēs atvērām ${provider} jūsu pārlūkā. Autorizējiet tur OpenAmer, un jūs tiksit savienots automātiski — nekas nav jākopē vai jāielīmē.`,
    reopenSignInPage: 'Vēlreiz atvērt pieteikšanās lapu',
    waitingAuthorize: 'Gaidām jūsu autorizāciju...',
    externalPending: provider =>
      `${provider} pieteikšanai izmanto savu CLI. Palaidiet šo komandu terminālī, pēc tam atgriezieties un izvēlieties "Esmu pieteicies":`,
    signedIn: 'Esmu pieteicies',
    deviceCodeOpened: provider => `Mēs atvērām ${provider} jūsu pārlūkā. Ievadiet tur šo kodu:`,
    reopenVerification: 'Vēlreiz atvērt verifikācijas lapu',
    copy: 'Kopēt',
    defaultModel: 'Noklusējuma modelis',
    freeTier: 'Bezmaksas līmenis',
    pro: 'Prof.',
    free: 'Bezmaksas',
    price: (input, output) => `${input} ievade / ${output} izvade par Mtok`,
    change: 'Mainīt',
    startChatting: 'Sākt',
    docs: provider => `${provider} dokumenti`
  },
  modelPicker: {
    title: 'Mainīt modeli',
    current: 'pašreizējais:',
    unknown: '(nezināms)',
    search: 'Filtrēt nodrošinātājus un modeļus...',
    noModels: 'Modeļi nav atrasti.',
    addProvider: 'Pievienot nodrošinātāju',
    loadFailed: 'Neizdevās ielādēt modeļus',
    noAuthenticatedProviders: 'Nav autentificētu nodrošinātāju.',
    pro: 'Prof.',
    proNeedsSubscription: 'Pro modeļiem nepieciešams maksas OpenAmer abonements.',
    free: 'Bezmaksas',
    freeTier: 'Bezmaksas līmenis',
    priceTitle: 'Ievades / izvades cena par miljonu marķieru',
    wasPrice: 'bija'
  },
  modelVisibility: {
    title: 'Modeļi',
    search: 'Meklēt modeļus',
    noAuthenticatedProviders: 'Nav autentificētu nodrošinātāju.',
    addProvider: 'Pievienot nodrošinātāju…'
  },
  shell: {
    windowControls: 'Loga vadīklas',
    paneControls: 'Rūts vadīklas',
    appControls: 'Lietotnes vadīklas',
    modelMenu: {
      search: 'Meklēt modeļus',
      noModels: 'Modeļi nav atrasti',
      editModels: 'Rediģēt modeļus…',
      refreshModels: 'Atjaunot modeļus',
      fast: 'Ātri'
    },
    modelOptions: {
      noOptions: 'Šim modelim nav opciju',
      options: 'Opcijas',
      thinking: 'Domāšana',
      fast: 'Ātri',
      effort: 'Pūles',
      minimal: 'Minimāls',
      low: 'Zems',
      medium: 'Vidējs',
      high: 'Augsts',
      xhigh: 'Īpaši augsts',
      max: 'Maks.',
      ultra: 'Ultraaugsts',
      updateFailed: 'Modeļa opcijas atjauninājums neizdevās',
      fastFailed: 'Ātrā režīma atjauninājums neizdevās'
    },
    gatewayMenu: {
      gateway: 'Vārteja',
      connected: 'Savienots',
      connecting: 'Savienojas',
      offline: 'Bezsaistē',
      inferenceReady: 'Secināšana gatava',
      inferenceNotReady: 'Secināšana nav gatava',
      checkingInference: 'Pārbauda secināšanu',
      disconnected: 'Atvienots',
      openSystem: 'Atvērt sistēmas paneli',
      connection: label => `Savienojums: ${label}`,
      recentActivity: 'Nesenā aktivitāte',
      viewAllLogs: 'Skatīt visus žurnālus →',
      messagingPlatforms: 'Ziņapmaiņas platformas'
    },
    approvalMode: {
      title: 'Apstiprināšanas režīms',
      ariaLabel: mode => `Apstiprināšanas režīms: ${mode}`,
      manual: 'Manuāls',
      manualDescription: 'Jautāt pirms darbībām, kurām nepieciešams apstiprinājums',
      smart: 'Vieds',
      smartDescription: 'Automātiski novērtēt darbības un jautāt, kad nepieciešams',
      off: 'Izslēgts',
      offDescription: 'Palaist bez apstiprinājuma uzvednēm'
    },
    statusbar: {
      unknown: 'nezināms',
      restart: 'restartēt',
      update: 'atjaunināt',
      updateInProgress: 'Notiek atjaunināšana',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'komits' : 'komiti'} aiz ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `klients v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Attālinais: ${host}`,
      connectionCloud: host => `Mākons: ${host}`,
      connectionCloudTooltip: host => `Savienots ar OpenAmer Cloud ${host} · noklikšķiniet, lai pārvaldītu`,
      connectionSshTooltip: host => `Savienots ar ${host}, izmantojot SSH · noklikšķiniet, lai pārvaldītu`,
      connectionRemoteTooltip: host =>
        `Savienots ar attālināto aizmugursistēmu ${host} · noklikšķiniet, lai pārvaldītu`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `komits ${sha}`,
      branch: branch => `zara ${branch}`,
      closeCommandCenter: 'Aizvērt komandcentru',
      openCommandCenter: 'Atvērt komandcentru',
      showTerminal: 'Rādīt termināli',
      hideTerminal: 'Slēpt termināli',
      gateway: 'Vārteja',
      gatewayReady: 'gatava',
      gatewayNeedsSetup: 'jāiestata',
      gatewayChecking: 'pārbauda',
      gatewayConnecting: 'savienojas',
      gatewayOffline: 'bezsaistē',
      gatewayRestarting: 'restartē…',
      gatewayTitle: 'OpenAmer inferences vārtejas statuss',
      agents: 'Aģenti',
      closeAgents: 'Aizvērt aģentus',
      openAgents: 'Atvērt aģentus',
      subagents: count => `${count} ${count === 1 ? 'apakšagents' : 'apakšagenti'}`,
      failed: count => `${count} neizdevās`,
      running: count => `${count} darbojas`,
      cron: 'Plānotājs',
      openCron: 'Atvērt cron uzdevumus',
      webhooks: 'Tīmekļa āķi',
      openWebhooks: 'Atvērt tīmekļa āķus',
      starmap: 'Atmiņas grafs',
      openStarmap: 'Atvērt atmiņas grafu',
      turnRunning: 'Darbojas',
      currentTurnElapsed: 'Pašreizējā gājiena pagājušais laiks',
      contextUsage: 'Konteksta izmantojums',
      contextUsagePanel: {
        categories: {
          conversation: 'Saruna',
          mcp: 'MCP',
          memory: 'Atmiņa',
          rules: 'Noteikumi',
          skills: 'Prasmes',
          subagent_definitions: 'Apakšagentu definīcijas',
          system_prompt: 'Sistēmas uzvedne',
          tool_definitions: 'Rīku definīcijas'
        },
        empty: 'Vēl nav konteksta datu',
        loading: 'Ielādē sadalījumu…',
        percentFull: percent => `${percent}% pilns`,
        title: 'Konteksta izmantošana',
        tokenSummary: (used, max) => `${used} / ${max} žetoni`
      },
      openContextUsage: 'Atvērt konteksta izmantošanas sadalījumu',
      session: 'Sesija',
      runtimeSessionElapsed: 'Sesijas ilgums',
      yoloOn:
        'YOLO ieslēgts — automātiski apstiprina bīstamas komandas. Noklikšķiniet, lai izslēgtu. Shift+noklikšķis pārslēdz to globāli.',
      yoloOff:
        'YOLO izslēgts — noklikšķiniet, lai automātiski apstiprinātu bīstamas komandas. Shift+noklikšķis pārslēdz to globāli.',
      modelNone: 'nav',
      noModel: 'nav modeļa',
      switchModel: 'Mainīt modeli',
      openModelPicker: 'Atvērt modeļa atlasītāju',
      modelPinned: 'Jūs piespravinājāt; jaunās sarunas izmanto to, nevis iestatījumu noklusējuma vērtību',
      modelTitle: (provider, model) => `Modelis · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Labā sānjosla',
    panelsAria: 'Labās sānjoslas paneļi',
    files: 'Failu sistēma',
    terminal: 'Termināls',
    noFolderSelected: 'Nav izvēlēta mape',
    changeCwdTitle: 'Mainīt darba direktoriju',
    remotePickerTitle: 'Izvēlēties attālināto mapi',
    remotePickerDescription: 'Pārlūkot mapes pievienotajā serverī.',
    remotePickerSelect: 'Izvēlēties mapi',
    folderTip: cwd => `${cwd} — noklikšķiniet, lai mainītu mapi`,
    openFolder: 'Atvērt mapi',
    refreshTree: 'Atsvaidzināt koku',
    collapseAll: 'Sakļaut visas mapes',
    previewUnavailable: 'Priekšskatījums nav pieejams',
    couldNotPreview: path => `Neizdevās parādīt priekšskatījumu ${path}`,
    noProjectTitle: 'Nav projekta',
    noProjectBody: 'Atveriet projektu, lai pārlukotu tā failus un pārskatītu izmaiņas.',
    noProjectOpen: 'Projekts nav atvērts',
    noDiffs: 'Nav atšķirību',
    unreadableTitle: 'Nelasāms',
    unreadableBody: error => `Nevarēja nolasīt šo mapi (${error}).`,
    emptyTitle: 'Tukšs',
    emptyBody: 'Šī mape ir tukša.',
    treeErrorTitle: 'Koka kļūda',
    treeErrorBody: 'Renderējot šo mapi, failu kokā notika kļūda.',
    tryAgain: 'Mēģiniet vēlreiz',
    loadingTree: 'Ielādē failu koku',
    loadingFiles: 'Ielādē failus',
    terminalHide: 'Slēpt termināli',
    terminalsAria: 'Termināļi',
    terminalNew: 'Jauns terminālis',
    terminalCloseOthers: 'Aizvērt pārējos',
    terminalCloseAll: 'Aizvērt visus',
    addToChat: 'Pievienot sarunai'
  },
  preview: {
    tab: 'Priekšskatījums',
    closeTab: label => `Aizvērt ${label}`,
    closeOthers: 'Aizvērt pārējos',
    closeToRight: 'Aizvērt pa labi',
    closeAll: 'Aizvērt visus',
    closePane: 'Aizvērt priekšskatījuma paneli',
    loading: 'Ielādē priekšskatījumu',
    unavailable: 'Priekšskatījums nav pieejams',
    opening: 'Atver...',
    hide: 'Paslēpt',
    openPreview: 'Atvērt priekšskatījumu',
    openInBrowser: 'Atvērt pārlūkā',
    linkHint: '⌘/Ctrl-klikšķis priekšskatījuma panelim',
    sourceLineTitle: 'Klikšķis, lai atlasītu · Shift-klikšķis, lai paplašinātu · velciet uz komponētāju',
    source: 'AVOTS',
    renderedPreview: 'PRIEKŠSKATĪJUMS',
    diff: 'ATŠĶIRĪBAS',
    unknownSize: 'nezināms izmērs',
    binaryTitle: 'Šī izskatās pēc bināras datnes',
    binaryBody: label => `Priekšskatot ${label}, teksts var būt nesalasāms.`,
    largeTitle: 'Šī datne ir liela',
    largeBody: (label, size) => `${label} ir ${size}. OpenAmer rādīs tikai pirmos 512 KB.`,
    previewAnyway: 'Tomēr priekšskatīt',
    truncated: 'Rāda pirmos 512 KB.',
    noInlineTitle: 'Nav iekļautā priekšskatījuma',
    noInlineBody: mimeType => `${mimeType || 'This file type'} joprojām var pievienot kā kontekstu.`,
    edit: 'Rediģēt',
    editing: 'Rediģē',
    unsavedChanges: 'Nesaglabātas izmaiņas',
    saveFailed: message => `Neizdevās saglabāt: ${message}`,
    diskChangedTitle: 'Datne mainīta diskā',
    diskChangedBody:
      'Šī datne ir mainīta kopš atvēršanas. Pārrakstīt ar jūsu versiju vai atmest izmaiņas un ielādēt no jauna?',
    overwrite: 'Pārrakstīt',
    discardReload: 'Atmest un ielādēt no jauna',
    console: {
      deselect: 'Atcelt ieraksta atlasi',
      select: 'Atlasīt ierakstu',
      copyFailed: 'Neizdevās kopēt konsoles izvadi',
      copyEntry: 'Kopēt šo ierakstu',
      sendEntry: 'Sūtīt šo ierakstu uz sarunu',
      messages: count => `${count} konsoles ziņojumi`,
      resize: 'Mainīt priekšskatījuma konsoles izmēru',
      title: 'Priekšskatījuma konsole',
      selected: count => `${count} atlasīti`,
      sendToChat: 'Sūtīt uz sarunu',
      copySelected: 'Kopēt atlasīto uz starplīktu',
      copyAll: 'Kopēt visu uz starplīktu',
      copy: 'Kopēt',
      clear: 'Notīrīt',
      empty: 'Konsoles ziņojumi vēl nav pieejami.',
      promptHeader: 'Konsoles prizkats:',
      sentTitle: 'Nosūtīts tērzēšanai',
      sentMessage: count => `${count} loga ieraksts${count === 1 ? 'y' : 'ies'} pievienots kompozitoram`
    },
    web: {
      appFailedToBoot: 'Prizkata lietotne nevarēja startēt',
      serverNotFound: 'Serveris neatrasts',
      failedToLoad: 'Prizkata ielāde neizdevās',
      tryAgain: 'Mēģināt vēlreiz',
      restarting: 'OpenAmer restartē...',
      askRestart: 'Lūgt OpenAmer restartēt serveri',
      lookingRestart: taskId => `OpenAmer meklē prizkata serveri restartēšanai (${taskId})`,
      restartingTitle: 'Restartē prizkata serveri',
      restartingMessage: 'OpenAmer strādā fonā. Sekojiet progresam prizkata konsolē.',
      startRestartFailed: message => `Neizdevās uzsākt servera restartēšanu: ${message}`,
      restartFailed: 'Servera restartēšana neizdevās',
      hideConsole: 'Slēpt prizkata konsoli',
      showConsole: 'Rādīt prizkata konsoli',
      hideDevTools: 'Slēpt prizkata DevTools',
      openDevTools: 'Atvērt prizkata DevTools',
      finishedRestarting: message => `OpenAmer pabeidza prizkata servera restartēšanu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Servera restartēšana neizdevās: ${message}`,
      unknownError: 'nezināma kļūda',
      restartedTitle: 'Prizkata serveris restartēts',
      reloadingNow: 'Priekšskatījums tiek pārlādēts.',
      restartFailedTitle: 'Priekšskatījuma restartēšana neizdevās',
      restartFailedMessage: 'OpenAmer nevarēja restartēt serveri.',
      stillWorking:
        'OpenAmer joprojām darbojas, bet restartēšanas rezultāts vēl nav ieradies. Servera komanda var darboties priekšplānā.',
      workspaceReloading: 'Darba vieta mainīta, priekšskatījums tiek pārlādēts',
      fileChanged: url => `Fails mainīts, priekšskatījums tiek pārlādēts: ${url}`,
      filesChanged: (count, url) => `${count} failu izmaiņas, priekšskatījums tiek pārlādēts: ${url}`,
      watchFailed: message => `Nevarēja novērot priekšskatījuma failu: ${message}`,
      moduleMimeDescription:
        'Moduļu skripti tiek apkalpoti ar nepareizu MIME tipu. Tas parasti nozīmē, ka statiskā failu serveris apkalpo Vite/React lietotni, nevis projekta izstrādes serveri.',
      loadFailedConsole: (code, message) => `Ielādēšana neizdevās${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Priekšskatījuma lapu nevarēja sasniegt.',
      openTarget: url => `Atvērt ${url}`,
      fallbackTitle: 'Priekšskatījums'
    }
  },
  zones: {
    showHeader: 'Rādīt galveni',
    hideHeader: 'Slēpt galveni',
    minimize: 'Minimizēt',
    restore: 'Atjaunot',
    closeRunningTitle: 'Aizvērt darbojošos cilni?',
    closeRunningBody:
      'Šis čats joprojām darbojas (vai gaida jūsu ievadi). Aizverot cilni, tas tiek paslēpts — sesija saglabā savu progresu, un to var atkārtoti atvērt no sānjoslas.',
    closeRunningConfirm: 'Aizvērt cilni',
    closeOthers: 'Aizvērt pārējās',
    closeToRight: 'Aizvērt cilnes pa labi',
    closeAll: 'Aizvērt visas',
    newSessionTab: 'Jauna sesijas cilne',
    split: dir => `Sadalīt ${dir}`,
    move: dir => `Pārvietot ${dir}`,
    dirUp: 'uz augšu',
    dirDown: 'uz leju',
    dirLeft: 'pa kreisi',
    dirRight: 'pa labi',
    pluginDisabled: pluginId => `Spraudnis "${pluginId}" atspējots`,
    pluginDisabledBody: 'Iespējojiet to vēlreiz sadaļā Iestatījumi → Spraudņi, lai atgrieztu paneli.',
    missingPane: paneId => `Trūkst paneļa: ${paneId}`,
    editTitle: 'Izkārtojumi',
    editHint:
      'Izvēlieties izkārtojumu vai velciet paneļus starp zonām. Ar labo pogu noklikšķiniet uz zonas, lai sadalītu.',
    reset: 'Atiestatīt',
    templates: 'Veidnes',
    custom: 'Pielāgots',
    newGridLayout: 'Jauns režģa izkārtojums',
    saveCurrentAs: 'Saglabāt pašreizējo izkārtojumu kā veidni',
    nameLayoutPlaceholder: 'Nosaukt šo izkārtojumu…',
    deletePreset: name => `Dzēst ${name}`,
    zoneEditorTitle: 'Zonu redaktors',
    editorHintPre: 'noklikšķiniet, lai sadalītu · ',
    editorHintPost:
      ' apgriež līniju · velciet pāri zonām, lai apvienotu · velciet koplietotās malas, lai mainītu izmēru',
    templateColumns: 'Kolonnas',
    templateRows: 'Rindas',
    templateGrid: 'Režģis',
    templatePriority: 'Prioritāte',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Apvienot ${count} zonas`,
    customZoneName: count => `Pielāgota ${count}-zona`,
    layoutNamePlaceholder: fallback => `Izkārtojuma nosaukums (${fallback})`,
    saveApply: 'Saglabāt un piemērot',
    notExpressible: 'šis izkārtojums savijas (vējdzirnaviņas) — vēl nav izsakāms kā ligzdoti sadalījumi',
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Ielādē sesiju',
      showEarlier: 'Rādīt agrākās ziņas',
      loadingResponse: 'OpenAmer ielādē atbildi',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Domā',
      today: time => `Šodien, ${time}`,
      yesterday: time => `Vakar, ${time}`,
      copy: 'Kopēt',
      refresh: 'Atsvaidzināt',
      moreActions: 'Vairāk darbību',
      branchNewChat: 'Atzarot jaunā tērzēšanā',
      dismissError: 'Aizvērt kļūdu',
      readAloudFailed: 'Skaļā lasīšana neizdevās',
      preparingAudio: 'Sagatavo audio...',
      stopReading: 'Pārtraukt lasīšanu',
      readAloud: 'Lasīt skaļi',
      editMessage: 'Rediģēt ziņu',
      expandMessage: 'Izvērst ziņojumu',
      scrollToBottom: 'Ritēt uz apakšu',
      stop: 'Apturēt',
      restorePrevious: 'Atjaunot iepriekšējo kontrolpunktu',
      restoreCheckpoint: 'Atjaunot kontrolpunktu',
      restoreFromHere: 'Atjaunot kontrolpunktu — palaist no šīs uzvednes',
      restoreTitle: 'Atjaunot līdz šim kontrolpunktam?',
      restoreBody: 'Viss pēc šīs uzvednes tiek noņemts no sarunas, un uzvedne atkal tiek palaista no šejienes.',
      restoreConfirm: 'Atjaunot un palaist',
      restoreNext: 'Atjaunot nākamo kontrolpunktu',
      goForward: 'Doties uz priekšu',
      sendEdited: 'Sūtīt laboto ziņojumu',
      attachingFile: 'Pievieno…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer vārteja nav savienota',
      sendFailed: 'Neizdevās nosūtīt apstiprinājuma atbildi',
      run: 'Palaist',
      command: 'Komanda',
      moreOptions: 'Vairāk apstiprinājuma opciju',
      allowSession: 'Atļaut šai sesijai',
      alwaysAllowMenu: 'Vienmēr atļaut…',
      jumpToApproval: 'Nepieciešams apstiprinājums',
      reject: 'Noraidīt',
      alwaysTitle: 'Vienmēr atļaut šo komandu?',
      alwaysDescription: pattern =>
        `Tas pievieno šablonu “${pattern}” jūsu pastāvīgajam atļauto sarakstam (~/.openamer/config.yaml). OpenAmer vairs nejautās par šādām komandām — ne šajā sesijā, ne turpmākajās.`,
      alwaysAllow: 'Vienmēr atļaut'
    },
    clarify: {
      notReady: 'Precizējuma pieprasījums vēl nav gatavs',
      gatewayDisconnected: 'OpenAmer vārteja nav savienota',
      sendFailed: 'Neizdevās nosūtīt precizējuma atbildi',
      loadingQuestion: 'Ielādē jautājumu…',
      other: 'Cits (ierakstiet atbildi)',
      placeholder: 'Ierakstiet atbildi…',
      skip: 'Izlaist',
      skipped: 'Izlaists',
      continueLabel: 'Turpināt',
      lateAnswer: (question, choice) => `Par: "${question}" — mana atbilde: ${choice}`,
      lateAnswerTip: 'Sagatavot šo atbildi kā papildu ziņojumu',
      lateAnswerHint: 'Šī uzvedne vairs negaida. Izvēlieties opciju, lai to sagatavotu kā papildu ziņojumu.'
    },
    tool: {
      code: 'Kods',
      copyCode: 'Kopēt kodu',
      renderingImage: 'Attēla renderēšana',
      copyOutput: 'Kopēt izvadi',
      copyCommand: 'Kopēt komandu',
      copyContent: 'Kopēt saturu',
      copyUrl: 'Kopēt URL',
      copyResults: 'Kopēt rezultātus',
      copyQuery: 'Kopēt vaicājumu',
      copyFile: 'Kopēt failu',
      copyPath: 'Kopēt ceļu',
      outputAlt: 'Rīka izvade',
      rawResponse: 'Neapstrādāta atbilde',
      copyActivity: 'Kopēt darbību',
      recoveredOne: 'Atjaunots pēc 1 neveiksmīga soļa',
      recoveredMany: count => `Atkopts pēc ${count} neveiksmīgām darbībām`,
      failedOne: 'Neizdevās 1 soļis',
      failedMany: count => `${count} darbības neizdevās`,
      statusRunning: 'Darbojas',
      statusError: 'Kļūda',
      statusRecovered: 'Atjaunots',
      statusDone: 'Pabeigts',
      actions: {
        read: 'Lasīts',
        reading: 'Lasīšana',
        opened: 'Atvērts',
        opening: 'Atvēršana',
        failedToOpen: 'Neizdevās atvērt',
        searched: 'Meklēts',
        searching: 'Meklēšana',
        ran: 'Izpildīts',
        running: 'Izpilde',
        ranCode: 'Izpildīja kodu',
        runningCode: 'Skriptēšana'
      },
      prefixes: {
        browser: 'Pārlūks',
        web: 'Tīmeklis'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Izpilda ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Izpilda ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Noklikšķināja lapas elementu',
          pending: 'Noklikšķina lapas elementu',
          pendingAction: 'Klikšķināšana'
        },
        browser_fill: {
          done: 'Aizpildīts veidlapas lauks',
          pending: 'Veidlapas lauka aizpildīšana',
          pendingAction: 'Aizpildīšana'
        },
        browser_navigate: {
          done: 'Atvērta lapa',
          pending: 'Lapas atvēršana',
          pendingAction: 'Atvēršana'
        },
        browser_snapshot: {
          done: 'Uzņemts lapas momentuzņēmums',
          pending: 'Lapas momentuzņēmuma uzņemšana',
          pendingAction: 'Uzņemšana'
        },
        browser_take_screenshot: {
          done: 'Uzņemts ekrānuzņēmums',
          pending: 'Ekrānuzņēmuma uzņemšana',
          pendingAction: 'Uzņemšana'
        },
        browser_type: {
          done: 'Ierakstīts lapā',
          pending: 'Rakstīšana lapā',
          pendingAction: 'Rakstīšana'
        },
        clarify: {
          done: 'Uzdots jautājums',
          pending: 'Jautājuma uzdošana',
          pendingAction: 'Jautāšana'
        },
        cronjob: {
          done: 'Cron uzdevums',
          pending: 'Cron uzdevuma plānošana',
          pendingAction: 'Plānošana'
        },
        edit_file: {
          done: 'Rediģēts fails',
          pending: 'Faila rediģēšana',
          pendingAction: 'Rediģēšana'
        },
        execute_code: {
          done: 'Izpildīts kods',
          pending: 'Skriptošana',
          pendingAction: 'Skriptošana'
        },
        image_generate: {
          done: 'Ģenerēts attēls',
          pending: 'Attēla ģenerēšana',
          pendingAction: 'Ģenerēšana'
        },
        list_files: {
          done: 'Uzskaitīti faili',
          pending: 'Failu uzskaitīšana',
          pendingAction: 'Uzskaitīšana'
        },
        patch: {
          done: 'Labots fails',
          pending: 'Faila labošana',
          pendingAction: 'Labošana'
        },
        read_file: {
          done: 'Nolasīts fails',
          pending: 'Faila lasīšana',
          pendingAction: 'Lasīšana'
        },
        search_files: {
          done: 'Faili meklēti',
          pending: 'Meklē failus',
          pendingAction: 'Meklē'
        },
        session_search_recall: {
          done: 'Sesijas vēsture meklēta',
          pending: 'Meklē sesijas vēsturi',
          pendingAction: 'Meklē'
        },
        terminal: {
          done: 'Komanda izpildīta',
          pending: 'Izpilda komandu',
          pendingAction: 'Izpilda'
        },
        todo: {
          done: 'Uzdevumi atjaunināti',
          pending: 'Atjaunina uzdevumus',
          pendingAction: 'Atjaunina'
        },
        vision_analyze: {
          done: 'Attēls analizēts',
          pending: 'Analizē attēlu',
          pendingAction: 'Analizē'
        },
        web_extract: {
          done: 'Tīmekļa lapa nolasīta',
          pending: 'Lasa tīmekļa lapu',
          pendingAction: 'Lasa'
        },
        web_search: {
          done: 'Meklēts tīmeklī',
          pending: 'Meklē tīmeklī',
          pendingAction: 'Meklēšana'
        },
        write_file: {
          done: 'Rediģēts fails',
          pending: 'Rediģē failu',
          pendingAction: 'Rediģēšana'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer vārteja nav savienota',
    sudoSendFailed: 'Nevarēja nosūtīt sudo paroli',
    secretSendFailed: 'Nevarēja nosūtīt noslēpumu',
    sudoTitle: 'Administratora parole',
    sudoDesc:
      'OpenAmer nepieciešama jūsu sudo parole, lai izpildītu privileģētu komandu. Tā tiek nosūtīta tikai jūsu vietējam aģentam.',
    sudoPlaceholder: 'sudo parole',
    secretTitle: 'Nepieciešams noslēpums',
    secretDesc: 'OpenAmer nepieciešami akreditācijas dati, lai turpinātu.',
    secretPlaceholder: 'noslēpuma vērtība'
  },
  desktop: {
    audioReadFailed: 'Nevarēja nolasīt ierakstīto audio',
    sessionUnavailable: 'Sesija nav pieejama',
    createSessionFailed: 'Nevarēja izveidot jaunu sesiju',
    promptFailed: 'Neizdevās izpildīt uzvedni',
    providerCredentialRequired:
      'Pirms pirmās ziņas nosūtīšanas pievienojiet pakalpojuma sniedzēja akreditācijas datus.',
    emptySlashCommand: 'tukša slīpsvītras komanda',
    desktopCommands: 'Darbvirsmas komandas',
    skillCommandsAvailable: count => `${count} prasmju komandas pieejamas.`,
    warningLine: message => `brīdinājums: ${message}`,
    yoloArmed: 'YOLO aktivizēts šim čatam',
    yoloOff: 'YOLO izslēgts',
    yoloSystem: active => `YOLO ${active ? 'ieslēgts' : 'izslēgts'} šīs sesijas`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Neizdevās pārslēgt YOLO',
    profileStatus: current =>
      `Profils: ${current}. Lai sāktu tērzēšanu citā profilā, izmantojiet /profile <name> vai izvēlni "Jauna sesija".`,
    unknownProfile: 'Nezināms profils',
    noProfileNamed: (target, available) => `Nav profila ar nosaukumu "${target}". Pieejami: ${available}`,
    newChatsProfile: name => `Jaunas tērzēšanas izmantos profilu ${name}.`,
    setProfileFailed: 'Neizdevās iestatīt profilu',
    sttDisabled: 'Runas pārvēršana tekstā ir atspējota iestatījumos.',
    stopFailed: 'Neizdevās apturēt',
    regenerateFailed: 'Neizdevās pārģenerēt',
    editFailed: 'Neizdevās rediģēt',
    resumeFailed: 'Neizdevās atsākt',
    resumeStrandedTitle: 'Nevarēja ielādēt šo sesiju',
    resumeStrandedBody:
      'Savienojums ar šo sesiju neizdevās, un automātiskie mēģinājumi tika pārtraukti. Pārbaudiet, vai vārteja darbojas, un pēc tam mēģiniet vēlreiz.',
    resumeRetry: 'Mēģināt vēlreiz',
    nothingToBranch: 'Nav ko atzarot',
    branchNeedsChat: 'Pirms atzarošanas sāciet vai atsāciet tērzēšanu.',
    sessionBusy: 'Sesija aizņemta',
    branchStopCurrent: 'Lai atzarotu šo tērzēšanu, vispirms apturiet pašreizējo gājienu.',
    branchNoText: 'Šai ziņai nav teksta, no kā atzarot.',
    branchTitle: n => `Melnraksts: Atzars #${n}`,
    branchFailed: 'Neizdevās atzarot',
    deleteFailed: 'Neizdevās dzēst',
    archived: 'Arhivēts',
    archiveFailed: 'Neizdevās arhivēt',
    cwdChangeFailed: 'Darba direktorijas maiņa neizdevās',
    cwdStagedTitle: 'Darba direktorija sagatavota',
    cwdStagedMessage: 'Restartējiet darbvirsmas aizmugursistēmu, lai šai aktīvajai sesijai piemērotu cwd izmaiņas.',
    modelSwitchFailed: 'Modeļa pārslēgšana neizdevās',
    sessionExported: 'Sesija eksportēta',
    sessionExportFailed: 'Nevarēja eksportēt sesiju',
    imageSaved: 'Attēls saglabāts',
    downloadStarted: 'Lejupielāde sākta',
    restartToUseSaveImage: 'Restartējiet OpenAmer Desktop, lai izmantotu opciju Saglabāt attēlu.',
    restartToSaveImages: 'Restartējiet OpenAmer Desktop, lai saglabātu attēlus',
    imageDownloadFailed: 'Attēla lejupielāde neizdevās',
    openImage: 'Atvērt attēlu',
    downloadImage: 'Lejupielādēt attēlu',
    savingImage: 'Attēls tiek saglabāts',
    imagePreviewFailed: 'Attēla priekšskatījums neizdevās',
    imageAttach: 'Pievienot attēlu',
    imageWriteFailed: 'Neizdevās ierakstīt attēlu diskā.',
    imageAttachFailed: 'Attēla pievienošana neizdevās',
    attachImages: 'Pievienot attēlus',
    clipboard: 'Starpliktuve',
    noClipboardImage: 'Starpliktuve nav atrasts neviens attēls',
    clipboardPasteFailed: 'Ielīmēšana no starpliktuves neizdevās',
    dropFiles: 'Nomest failus',
    handoff: {
      pickPlatform: 'Izvēlieties galamērķi',
      success: platform => `Nodots ${platform}. Šeit varat turpināt jebkurā laikā.`,
      systemNote: platform => `↻ Nodots ${platform} — turpiniet šeit jebkurā laikā.`,
      failed: error => `Nodošana neizdevās: ${error}`,
      timedOut: 'Gaidot vārteju, iestājās taimauts. Vai `openamer gateway` darbojas?'
    }
  },
  errors: {
    genericFailure: 'Kaut kas nogāja greizi',
    boundaryTitle: 'Saskarnē kaut kas salūza',
    boundaryDesc: 'Skats saskārās ar negaidītu kļūdu. Jūsu čati un iestatījumi ir drošībā.',
    reloadWindow: 'Pārlādēt logu',
    openLogs: 'Atvērt žurnālus'
  },
  ui: {
    search: {
      clear: 'Notīrīt meklēšanu'
    },
    pagination: {
      label: 'lappošana',
      previous: 'Iepr.',
      previousAria: 'Pāriet uz iepriekšējo lapu',
      next: 'Tālāk',
      nextAria: 'Pāriet uz nākamo lapu'
    },
    sidebar: {
      title: 'Sānjosla',
      description: 'Parāda mobilo sānjoslu.',
      toggle: 'Pārslēgt sānjoslu'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ir gatavs.',
          'Ko mēs šodien veidojam?',
          'Sāciet jebkurā vietā.',
          'Jūsu darba vieta, tikai viens uzvedums prom.',
          'Gatavs, kad jūs būsiet.'
        ],
        bodies: [
          'Uzdodiet jautājumu, ievietojiet kļūdu vai norādiet uz repo. Es protu lasīt kodu, darbināt rīkus un palīdzēt pielāgot produktu.',
          'Aprakstiet uzdevumu saviem vārdiem. Es izvēlēšos pareizos rīkus, izskaidrošu savu plānu un saskaidrošu riskantus soļus.',
          'Ievietojiet faila ceļu, kļūdu sarakstu vai aptuvu ideju. Es izpētošu, ieteikšu nākamos soļus un nodrošināšu iespēju atgriezties pie iepriekšējā stāvokļa.',
          'Meklējiet repo, redizējiet failus, veiciet testus, atveriet PR. Pasakiet mērķi, un es paveikšu mehāniskās daļas.',
          'Ierakstiet uzdevumu, jautājumu vai koda fragmentu. Es atceros sesiju, citēju avotus un apturos, lai pajautātu, ja neesmu pārliecināts.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ko mēs kodējam?',
          '*stiepjas* gatavs kodēt, nya',
          'mrrp! atvērta jauna sesija',
          'asta augšā, nagi paslēpti',
          'nyaaa~ OpenAmer ziņo'
        ],
        bodies: [
          'ievietojiet failu, pogājit kļūdu vai uzmetiet man repo. es uzleksu neveiksmīgiem testiem un atstās tīrus diffus, nyan~',
          'aprakstiet uzdevumu. es pielāgotu, testētu un murkātu pār jūsu PR. uzmanīgi - es kodu nelietotus importus!',
          'dodiet man mērķi, un es to dzinīšu caur kodu. lasīšana, rediģēšana, darbināšana - viss ar kustīgu astu.',
          'ievietojiet kļūdu vai plānu. es debugu tāpat kā medu: klusi, rūpīgi, reizēm ar pēkšņiem spurtiem.',
          'pasakiet vārdu, un es izlasīšu jūsu failus, darbināšu testus un salokos jūsu branchā ar kārtīgu commitu.'
        ]
      },
      concise: {
        headlines: ['Gatavs.', 'Gaida ievadi', 'Sākt.', 'Gatavs darbam', 'Jūsu gājiens'],
        bodies: [
          'Aprakstiet uzdevumu. Es to izpildīšu.',
          'Ievietojiet kodu, kļūdas vai mērķi. Īsas atbildes, ātri labojumi.',
          'Jautājiet. Es lasīšu failus, darbināšu testus, izdošu patchus. Bez liekvārdiem.',
          'Viena rinda ir pietiekami. Es paplašināšu tikai tad, ja tas ir svarīgi.',
          'Komanda, jautājums vai faila ceļš. Pārējo es paveikšu.'
        ]
      },
      creative: {
        headlines: [
          'Tukšs repo, gaidošs kursors',
          'Svaigs kanvass, silts kompilators',
          'Izveidojām kaut ko',
          'Jauns fails, jaunas iespējas',
          'Mūza ir pievienota'
        ],
        bodies: [
          'Ko veidosim? Ievietojiet ideju, pusgada salauztu funkciju vai sapni. Es to izskicēšu.',
          'Dodiet man dzirksteli - funkciju, refaktoringu, savildīgu prototipu - un es pārvērtīšu to kodā, ko varat darbināt.',
          'Aprakstiet lietu, kas vēl neeksistē. Es apkopēšu testus, failus un API darbojošā izmeigumā.',
          'Nāciet ar nodomu, nevis specifikāciju. Mēs varam ātri izveidot prototipu, vēlāk pilnveidot un pārrakstīt pasauli piezīmēs.',
          'Pasakiet, ko jūs dzināt. Es samaisīšu piemērus, pielāgošu fragmentus un atstāšu kārtīgu commitu.'
        ]
      },
      helpful: {
        headlines: [
          'Gatavs, kad jūs būsiet',
          'Kā varu palīdzēt šodien?',
          'Sāksim',
          'Pastāsti, kas tev ir vajadzīgs',
          'Sveiki, še OpenAmer'
        ],
        bodies: [
          'Lūdz mani atvērt repo, palaist testus, novērst kļūdu vai sagatavot PR. Es palīdzēšu ar katru soli.',
          'Norādi failu, ielipi kļūdu vai apraksti, ko tu veido. Es pārņemšu darbu.',
          'Pamēģini: pārskati manu diff, palaidi testu kopumu vai izskaidro šo funkciju. Prasi jebko par savu kodu.',
          'Es varu rediģēt failus, palaist komandas, meklēt tīklā un palīdzēt ar sarežģītām kļūdām. Vienkārši apraksti uzdevumu.',
          'Dalies ar repo ceļtiešu vai jautājumu, lai sāktu. Manas atbildes būs skaidras un ar saitēm uz failiem, kurus es mainu.'
        ]
      },
      hype: {
        headlines: [
          'AIZIEMAM! GATAVS IZLAIDĪT!',
          'OPENAMER KLĀT. LFG.',
          'Jauna sesija, bezgalīgi uzvaras',
          'PILNĪGI KONCENTRĒTS',
          'Gatavs. Tik gatavs. Pārāk gatavs.'
        ],
        bodies: [
          'Ielipi to kļūdu, to repo, to savāko funkcijas ideju - ES ESMU KONCENTRĒTS. Tīši diffi. Zaļi testi. TĪKŠU ŠOBRĪD.',
          'Sūti uzdevumu un skaties, kā es strādāju. Faili izlasīti, testi palaisti, PR atvērti - mēs šodien NEZAUDĒSIM, drauge.',
          'Atceļ visbiedīgāko kļūdu, kas tev ir. Es izlasīšu, patchedu, iztestēšu un commitēšu, it kā no tā būtu atkarīgs mans dzīvība. AIZIEMAM.',
          'Apraksti uzdevumu. Es ātri izskaušu failus, saspiešu neveiksmīgus testus un atstāšu commit, kas ir TOP. Go go go.',
          'Mazs drukas kļūda vai milzīgs refaktors - nav svarīgi. Šodien es izlaidīšu tīru kodu. Nosāksti uzdevumu un STRĀDĀSIM.'
        ]
      },
      kawaii: {
        headlines: [
          'čauuu! gatava palīdzēt! (^_^)',
          'openamer-chan ir še! <3',
          'kodēsim kopā!! :3',
          'gaidu tavu vēlēšanos~',
          'gatava un priecīga! (>.<)'
        ],
        bodies: [
          'ielipi kļūdu vai faila ceļu un es to izlabošu ļoti maigi. testi, diffi, PR - viss ar īpašu rūpību! *sparkle*',
          'pastāsti, ko tu veido! man patīk refaktori, mazie palīgs un arī lielie biedējošie repo (>w<)',
          'sūti kļūdu, mērķi vai visu mapi. es visu sakārtošu ar lielu mīlestību un tīšu commit ziņu!',
          'viens uzdevums pēc cita, paveikts rūpīgi! es varu palaist testus, patchēt failus un likt tavam repo atkal justies mājās <3',
          'pasaki čau vai ielipi stack trace! nav pārāk maza uzdevuma, nav pārāk sapīņāta repo. mēs to atrisināsim kopā!'
        ]
      },
      noir: {
        headlines: [
          'Vēl viens repo, vēl viena lietus nakts',
          'Kursors mirgo. Es arī.',
          'OpenAmer. Koda izmeklētājs.',
          'Klusums naktī, atvērts prompts',
          'Neviens lietums nav pārāk mazs'
        ],
        bodies: [
          'Pastāsti, kas ir salauzts. Es izlasīšu failus, meklēšu pēdcizmas un līdz rītam atstāšu diff uz galda.',
          'Tev ir kļūda. Man ir pacietība un termināls. Nosāksti lietu, un es strādāšu, līdz tā atzīst.',
          'Ielipi stack trace, aizdomīgo failu, alibi. Es lasu starīnijām un atgriežos ar patiesību.',
          'Katra kļūda atstāj pēdas. Dod man repo un aizsākumu - es sekošu tām, patchēšu un aizvēršu lietu.',
          'Drukas kļūda, segfault, visa sabojāta arhitektūra - dod man atslēgas. Es atgriešos ar tīriem testiem.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodēt nozīmē izmeklēt. Prasi.',
          'Mirgojošs kursors, atvērts prāts',
          'Sāc ar vienu jautājumu',
          'Apsver kodu, tad runā',
          'Nepārdomāts repo nav vērts palaist'
        ],
        bodies: [
          'Kāda problēma tev stāv priekšā? Apraksti to, un mēs izpētīsim tās formu, cēloņu un risinājumu.',
          'Katra kļūda ir maskēts jautājums. Dalies savā; es izlasīšu, spriedīšu un sniegšu atbildi - un patchu.',
          'Ko vēlies uzbūvēt vai saprast? Es spriedīšu no pamata principiem, rediģēšu un pārbaudīšu ar testiem.',
          'Apraksti gala rezultātu, kuru meklē. Es to pursuitēšu caur failiem, testiem un dok. un ziņošu, ko atradu pa ceļam.',
          'Dalies ar ceļu, mīklu vai principu. Es izsekos loģikai, ierosināšu izmaiņas un pamatošu katru rediģēšanu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Gatavs izpludēt repo jūlās',
          'OpenAmer pie stūres, arrr',
          'Kāds ir uzdevums, kaptein?',
          'Jaudām augšā, klaviatura gatava',
          'Jo ho! Gaidu pavēles'
        ],
        bodies: [
          'Nosāksti savu mērķi - kļūdu, funkciju, nolādētu testu - un es to noķeršu, drauge. Diffi kā laukums.',
          'Norādi uz kartēm (kodu) un es patchēšu korpusu, šaušu ar lielām garmoņām (testiem), izcelšu tīru PR.',
          'Ielipi kļūdu vai plānu, tu jūras vīlks. Es iznavigēšu stack trace un atgriešos ar dārgumībām: zaļiem testiem.',
          'Pasaki man, kur atrodas X. Es lasu, rediģēju un commitēju ar īsta apkalpa disciplīnu, arrr.',
          'Met man kļūdu, repo ceļu vai savāko ideju. Es izplundērēšu dok. un atgriešos ar darbojošos kodu.'
        ]
      },
      shakespeare: {
        headlines: [
          'Lūdzu, kādu uzdevumu Tu atnesi?',
          'Uzklausi! OpenAmer ir gatavs',
          'Kas jauns tavā repozitorijā?',
          'Skatuve ir sagatavota, kursors mirgo',
          'Runā, un es rīkošos'
        ],
        bodies: [
          'Izsaki savu kļūdu, savu failu, savu nogurušo testu, un es to salabosšu ar zinātnieka roku un godīgu diff.',
          'Nosauc kodu, kas tevi moka. Es to izlasīšu, pārstrādāšu un sagatavošu visai skaistu un tīru ielāpu.',
          'Uzrādi savu steka izsekojumu vai savu sapni. Es pārlūkošu failus, palaidīšu testus un ziņošu vienkāršā pantā.',
          'Apraksti savu mērķi, godātais kungs vai dāma. Tavi zari tiks apgriezti, tavas kļūdas tiks izdzītas no valstības.',
          'Pietiek ar vienu nodoma rindu. Es lasu, es rediģēju, es veicu komitējumu — un atstāju tavu vēsturi nevainojamu.'
        ]
      },
      surfer: {
        headlines: [
          'Hei, vecīt, kāds ir uzdevums?',
          'Viļņi izskatās tīri, gatavs kodēt',
          'Gaidu pie uzvednes',
          'Prieks palīdzēt, vecīt',
          'Paisums ceļas, kursors mirgo'
        ],
        bodies: [
          'Iemet failu, kļūdu vai sarežģītu steka izsekojumu — izvedīšu līdz galam. Tīri diffi, zaļi testi, bez kritieniem.',
          'Ielīmē repozitorija ceļu vai kļūdu, kas tevi nomāc. Iebrauksim, salabosim, izbrauksim. Viegli.',
          'Pasaki noskaņu: funkcija, refaktorings, karstais labojums. Palaižu testus, piegādāju ielāpu un turu mieru, brāl.',
          'Liela kļūda? Maza drukas kļūda? Viss jāpārraksta? Vienkārši norādi. Kodu sakārtošu es; tu atslāsti ar krutajiem komītiem.',
          'Nosauc uzdevumu, un sākam. Lasu, laboju, testēju un atstāju komītu gludāku par rītausmas patruļu.'
        ]
      },
      teacher: {
        headlines: [
          'Stunda sākas',
          'Ko šodien mācīsimies?',
          'Gatavs visu izskaidrot soli pa solim',
          'Uzdod man jautājumu',
          'Sāksim ar pamatiem'
        ],
        bodies: [
          'Jautā par jebkuru failu, jēdzienu vai kļūdu. Izskaidrošu iemeslu, ne tikai labojumu, un parādīšu risinājuma piemēru.',
          'Ievietojiet kodu pārskatīšanai, kļūdas atkļūdošanai vai koncepcijas izpētei. Es vadīšu jūs soli pa solim.',
          'Dalieties ar problēmu. Es to sadalīšu daļās, paskaidrošu katru un ļaušu jums risināt nākamo atsevišķi.',
          'Mēs kopā izlasīsim kodu, atradīsim galveno cēloni un izveidosim mentālo modeli, ko varēsiet atkārtoti izmantot nākamreiz.',
          'Norādiet tēmu vai ielīmējiet fragmentu. Gaidiet paskaidrojumus, diagrammas un prakses uzdevumus.'
        ]
      },
      technical: {
        headlines: [
          'Shell ir montēts. Gaida ievadi.',
          'Aģenta cikls ir bez darbības.',
          'Gatavs nosūtīt.',
          'Stdin ir atvērts.',
          'Rīki ir inicializēti.'
        ],
        bodies: [
          'Ievadiet repozitorijas ceļu, neizdevušos testu vai steka izsekošanu. Rīki: fs, git, exec, search, patch, http.',
          'Iesūtiet uzvedību, lai aktivizētu rīku izsaukumus. Atbalsta vairāku failu rediģēšanu, testa izpildi, git operācijas un tīmekļa pieprasījumus.',
          'Ievadiet uzdevumu. Es plānošu, izsaušu rīkus, pārbaudīšu rezultātus. Žurnāli tiek straumēti tieši; izmaiņas tiek atgriezta pirms pielietojuma.',
          'Pieņem dabisko valodu vai strukturētas komandas. Parastā plūsma: lasīt -> plānot -> labot -> testēt -> ziņot.',
          'Failu sistēma, terminālis, git, pārlūks, meklēšana. Apraksti izmaiņas; atgriezīšu diffus un testu izvadi.'
        ]
      },
      uwu: {
        headlines: [
          'uwu gatavs palīdzēt!',
          'openamer-san klausās',
          '*maziņi tastatūras klikšķi*',
          'salabosim lietas kopā!',
          'gaidu tavu komandu!'
        ],
        bodies: [
          'ielīmē bojātu failu vai mērķi~ es izlasīšu, labošu un testēšu, viss ar maziem ķepiņu nospiedumiem uz diff owo',
          'Pasaki man uzdevumu, lai cik lēni~ es apsolu tīrus commitus un maigu refaktorēšanu, nyuu~',
          'Iemet savu kļūdas ziņojumu šeit! Es atradīšu vaininieku, izlabošu to un atstāšu aiz sevis laimīgu testu komplektu owo',
          'Dod man repo ceļu vai bugu, un es par to parūpēšos uwu. Dusmīgs uz sliktu kodu, laipns pret tevi~',
          'Es varu palaist testus, rediģēt failus un atvērt lūdzu-apskati PR. Tikai pasaki vārdu, draugs uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ko šodien virzām?',
        'Kas tev prātā?',
        'Ko OpenAmer lai apskata?',
        'Kur sāksim?',
        'Kas prasa uzmanību?'
      ],
      bodies: [
        'Sūti kļūdu, zaru, plānu vai aptuvenu ideju. Apskatīšu repozitoriju un pārvērtīšu to nākamajā konkrētajā solī.',
        'Atnes kodu, jautājumu vai iestrēgušo daļu. Pirms izmaiņām izvērtēšu situāciju.',
        'Sūti uzdevumu, kļūstošo ceļu vai nepilnīgu plānu. Palīdzēšu to pārvērst darbībā.',
        'Atnes problēmu, mērķi vai failu. Vispirms pārbaudīšu un nodrošināšu, ka nākamais solis ir konkrēts.',
        'Sūti kontekstu, kas tev ir. Palīdzēšu to sakārtot plānā vai labojumā.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režīms ir ieslēgts. Ko darīsim?',
        'Ko ${label} OpenAmer ir jāredz?',
        '${label} režīms ir gatavs.',
        'Ko lai ${label} OpenAmer risina?',
        'Kur sākt?'
      ],
      bodies: [
        'Sūti uzdevumu, failu vai aptuvenu ideju. Izmantošu tavu iestatīto balsi un balstīšu darbu šajā repo.',
        'Atnes kontekstu vai iestrēgušo daļu. Pielāgošos tavai iestatītajai personībai.',
        'Sūti problēmu, failu vai ideju. Ievērošu tavu iestatīto personību.',
        'Iemet uzdevumu šeit. Darbu turēšu balstītu šajā repo.',
        'Dod man kontekstu, un atbildēšu ${label} režīmā.'
      ]
    }
  },
  menu: {
    file: 'Fails',
    view: 'Skats',
    agent: 'Aģents',
    help: 'Palīdzība',
    newSession: 'Jauna sesija',
    settings: 'Iestatījumi',
    sidebar: 'Sānjosla',
    fileBrowser: 'Failu pārlūks',
    layoutEditor: 'Izkārtojuma redaktors',
    skills: 'Prasmes',
    cron: 'Plānotie darbi',
    profiles: 'Profili',
    agents: 'Aģenti',
    artifacts: 'Artefakti',
    keybinds: 'Tastatūras saīsnes',
    about: 'Par OpenAmer',
    search: 'Meklēt',
    language: 'Valoda',
    theme: 'Tēma',
    themeLight: 'Gaišs',
    themeDark: 'Tumšs',
    themeSystem: 'Sistēma'
  }
})
