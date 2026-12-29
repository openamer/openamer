import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// torbeski-mk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const torbeskiMk = defineLocale({
  menu: {
    file: 'Datoteka',
    view: 'Prikaz',
    agent: 'Agent',
    help: 'Pomoš',
    newSession: 'Nova sesija',
    settings: 'Postavki',
    sidebar: 'Stranična lenta',
    fileBrowser: 'Pregleduvač na datoteki',
    layoutEditor: 'Ureduvač na raspored',
    skills: 'Veštini',
    cron: 'Zakažani zadači',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Kratenki na tastatura',
    about: 'Za OpenAmer',
    search: 'Prebaruvanje',
    language: 'Jazik',
    theme: 'Tema',
    themeLight: 'Svetla',
    themeDark: 'Temna',
    themeSystem: 'Sistem'
  },
  common: {
    apply: 'Primeni',
    back: 'Nazad',
    save: 'Začuvaj',
    saving: 'Se začuvuva…',
    cancel: 'Otkaži',
    change: 'Smeni',
    choose: 'Izberi',
    clear: 'Isčisti',
    close: 'Zatvori',
    collapse: 'Soberi',
    confirm: 'Potvrdi',
    connect: 'Povrzi',
    connecting: 'Se povrzuva…',
    continue: 'Prodolži',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Kopiranjeto ne uspea',
    delete: 'Izbriši',
    docs: 'Dokumenti',
    done: 'Gotovo',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Ne uspea',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Se včituva…',
    notSet: 'Ne e postaveno',
    refresh: 'Osveži',
    remove: 'Otstrani',
    replace: 'Zameni',
    retry: 'Probaj pak',
    run: 'Pušti',
    send: 'Prati',
    set: 'Postavi',
    skip: 'Preskokni',
    update: 'Ažuriraj',
    tryHint: term => `Probaj „${term}“`,
    on: 'Vklučeno',
    off: 'Isklučeno'
  },
  fileMenu: {
    revealFinder: 'Pokaži vo Finder',
    revealExplorer: 'Pokaži vo File Explorer',
    revealFileManager: 'Otvori papka',
    revealInSidebar: 'Pokaži vo drvoto na datoteki',
    copyPath: 'Kopiraj pateka',
    copyRelativePath: 'Kopiraj relativna pateka',
    rename: 'Preimenuvaj…',
    delete: 'Izbriši',
    renameTitle: 'Preimenuvaj',
    renameLabel: 'Novo ime',
    deleteTitle: name => `Da se izbriše ${name}?`,
    deleteBody: 'Ќe se prefrli vo korpa — možeš da go vratiš od tamu.',
    pathCopied: 'Patekata e kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop e spremen',
    desktopBootFailedWithMessage: message => `Desktopot ne se pokrena: ${message}`,
    steps: {
      connectingGateway: 'Se povrzuva so živiot desktop gejtvej',
      loadingSettings: 'Se včituvaat postavkite za OpenAmer',
      loadingSessions: 'Se včituvaat skorešnite sesii',
      startingDesktopConnection: 'Se pokrenuva desktop vrskata',
      startingOpenAmerDesktop: 'Se pokrenuva OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Pozadinskiot proces na OpenAmer izleze.',
      backgroundExitedDuringStartup: 'Pozadinskiot proces na OpenAmer izleze za vreme na pokrenuvanjeto.',
      backendStopped: 'Bekendot e zapren',
      desktopBootFailed: 'Desktopot ne se pokrena',
      gatewayConnectionLost: 'Vrskata so gejtvejot se izgubi',
      gatewaySignInRequired: 'Trebe najava na gejtvejot',
      ipcBridgeUnavailable: 'Desktop IPC mostot ne e dostapen.'
    },
    failure: {
      title: 'OpenAmer ne možeše da se pokrene',
      description:
        'Pozadinskiot gejtvej ne se javi. Probaj eden od koracite za popravka podolu. Ništo tuka ne gi briše tvoite razgovori ni postavki.',
      remoteTitle: 'Trebe najava na oddalečeniot gejtvej',
      remoteDescription:
        'Tvojata sesija na oddalečeniot gejtvej isteče. Najavi se pak za da se povrziš. Ništo tuka ne gi briše tvoite razgovori ni postavki.',
      retry: 'Probaj pak',
      repairInstall: 'Popravi instalacija',
      useLocalGateway: 'Koristi lokalen gejtvej',
      gatewaySettings: 'Postavki za gejtvej',
      back: 'Nazad',
      openLogs: 'Otvori logovi',
      repairHint: 'Popravkata pak go pokrenuva instalerot i može da trae nekolku minuti na sveža mašina.',
      remoteSignInHint: signInLabel =>
        `Odjavuva od začuvanata oddalečena brauzer sesija, pa otvora ${signInLabel}. Koristi lokalen gejtvej za da se prefrliš na vgradeniot bekend.`,
      signOutAndSignIn: 'Odjavi se i najavi se',
      remoteFailureHint:
        'Proveri go URL-to na gejtvejot i najavata vo postavkite za gejtvej, ili prefrli se na lokalen gejtvej.',
      hideRecentLogs: 'Skrij skorešni logovi',
      showRecentLogs: 'Pokaži skorešni logovi',
      signedInTitle: 'Najaven',
      signedInMessage: 'Pak se povrzuva so oddalečeniot gejtvej…',
      signInIncompleteTitle: 'Najavuvanjeto ne završi',
      signInIncompleteMessage: 'Prozorecot za najava se zatvori pred da završi avtentikacijata.',
      signInFailed: 'Najavuvanjeto ne uspea',
      signInToRemoteGateway: 'Najavi se na oddalečen gejtvej',
      signInWithProvider: provider => `Najavi se so ${provider}`,
      identityProvider: 'tvojot dobavuvač na identitet'
    }
  },
  notifications: {
    region: 'Izvestuvanja',
    hide: 'Skrij',
    show: 'Pokaži',
    more: count => `Ušte ${count} ${count === 1 ? 'izvestuvanje' : 'izvestuvanja'}`,
    clearAll: 'Isčisti sè',
    dismiss: 'Otfrli izvestuvanje',
    details: 'Detali',
    copyDetail: 'Kopiraj detal',
    copyDetailFailed: 'Ne možeše da se kopira detalot na izvestuvanjeto',
    backendOutOfDateTitle: 'Bekendot e zastaren',
    backendOutOfDateMessage:
      'Tvojot OpenAmer bekend e postar od ovaa desktop verzija i može da ne raboti ispravno. Ažuriraj za da se usoglasat.',
    installMethodUnsupportedTitle: 'Nepoddržan način na instalacija',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Ažuriranjeto e spremno',
    updateReadyMessage: count => `${count} ${count === 1 ? 'nova promena e dostapna' : 'novi promeni se dostapni'}.`,
    seeWhatsNew: 'Vidi što e novo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT trebe ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs go odbi API klučot (401).',
      gatewayAuthFailed: 'Avtentikacijata na gejtvejot ne uspea — proveri go tvojot API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop pozadinata go odbi toj zahtev (405 Method Not Allowed). Probaj pak da go pokreneš OpenAmer Desktop.',
      microphonePermission: 'Pristapot do mikrofonot e odbien.',
      openaiRejectedApiKey: 'OpenAI go odbi API klučot.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI go odbi API klučot (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS trebe VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Postavi prepoznavanje na govor za da koristiš glasoven režim.',
      couldNotStartSession: 'Ne možeše da se pokrene glasovna sesija',
      microphoneAccessDenied: 'Pristapot do mikrofonot e odbien.',
      microphoneConstraintsUnsupported: 'Ovoj ured ne gi poddržuva ograničuvanjata na mikrofonot.',
      microphoneFailed: 'Mikrofonot ne uspea',
      microphoneInUse: 'Mikrofonot veće go koristi druga aplikacija.',
      microphonePermissionDenied: 'Pristapot do mikrofonot e odbien.',
      microphoneStartFailed: 'Ne možeše da se pokrene snimanjeto so mikrofon.',
      microphoneUnsupported: 'Ovoj runtime ne poddržuva snimanje so mikrofon.',
      noMicrophone: 'Ne e najden mikrofon.',
      noSpeechDetected: 'Ne e detektiran govor',
      playbackFailed: 'Reprodukcijata na glasot ne uspea',
      recordingFailed: 'Snimanjeto na glasot ne uspea',
      transcriptionFailed: 'Prepisot na glasot ne uspea',
      transcriptionUnavailable: 'Glasovniot prepis ušte ne e dostapen.',
      tryRecordingAgain: 'Probaj pak da snimiš.',
      unavailable: 'Glasot e nedostapen'
    },
    native: {
      approvalTitle: 'Trebe odobruvanje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Trebe vnes',
      inputBody: 'OpenAmer čeka tvoj odgovor.',
      turnDoneTitle: 'OpenAmer završi',
      turnDoneBody: 'Odgovorot e gotov.',
      turnErrorTitle: 'Obratot ne uspea',
      backgroundDoneTitle: 'Pozadinskata zadača završi',
      backgroundFailedTitle: 'Pozadinskata zadača ne uspea',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko iscrtuvanje e aktivno — detektiran e oddalečen ekran (${reason}). GPU zabrzuvanjeto e isklučeno za da se spreči treperenje.`
  },
  billingBlock: {
    titleOpenamer: 'Nema poveće krediti vo OpenAmer',
    titleProvider: provider => `Nema poveće krediti — ${provider}`,
    fallbackMessage: 'Tvojata smetka nema poveće krediti. Dodaj krediti za da prodolžiš.',
    openBilling: 'Otvori naplata',
    addCredits: 'Dodaj krediti',
    dismiss: 'Otfrli'
  },
  titlebar: {
    minimize: 'Minimiziraj',
    maximize: 'Maksimiziraj',
    closeWindow: 'Zatvori',
    hideSidebar: 'Skrij stranična lenta',
    showSidebar: 'Pokaži stranična lenta',
    search: 'Baraj',
    searchTitle: 'Baraj sesii, prikazi i dejstva',
    swapSidebarSides: 'Zameni gi stranite na straničnata lenta',
    swapSidebarSidesTitle: 'Zameni gi stranite na sesiite i prelistuvačot na datoteki',
    hideRightSidebar: 'Skrij desna stranična lenta',
    showRightSidebar: 'Pokaži desna stranična lenta',
    muteHaptics: 'Iskluči haptika',
    unmuteHaptics: 'Vkluči haptika',
    openSettings: 'Otvori postavki',
    openStarmap: 'Otvori graf na memorija',
    openKeybinds: 'Kratenki na tastatura',
    layoutEditor: 'Ureduvač na raspored',
    layoutEditorTitle: 'Ureduvač na raspored — ⌘-klik go vraća rasporedot'
  },
  keybinds: {
    title: 'Kratenki na tastatura',
    subtitle: open => `Klikni kratenka za da ja prenaznačiš · ${open} povtorno go otvora ovoj panel.`,
    search: 'Baraj kratenki…',
    rebind: 'Prenaznači',
    reset: 'Vrati na standardno',
    resetAll: 'Vrati sè',
    pressKey: 'Pritisni kopče…',
    set: 'postavi',
    conflictWith: label => `Isto taka vrzano za „${label}“`,
    categories: {
      composer: 'Sostavuvač',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Prikaz'
    },
    actions: {
      'keybinds.openPanel': 'Otvori kratenki na tastatura',
      'nav.commandPalette': 'Otvori paleta na komandi',
      'nav.commandCenter': 'Otvori komanden centar',
      'nav.settings': 'Otvori postavki',
      'nav.profiles': 'Otvori profili',
      'nav.skills': 'Otvori veštini',
      'nav.messaging': 'Otvori abere',
      'nav.artifacts': 'Otvori artefakti',
      'nav.cron': 'Otvori zakažani raboti',
      'nav.agents': 'Otvori agenti',
      'session.new': 'Nova sesija',
      'session.newTab': 'Nov tab so sesija',
      'session.newWindow': 'Nov prozorec',
      'session.next': 'Sledna sesija',
      'session.prev': 'Prethodna sesija',
      'session.slot.1': 'Prefrli na skorešna sesija 1',
      'session.slot.2': 'Prefrli na skorešna sesija 2',
      'session.slot.3': 'Prefrli na skorešna sesija 3',
      'session.slot.4': 'Prefrli na skorešna sesija 4',
      'session.slot.5': 'Prefrli na skorešna sesija 5',
      'session.slot.6': 'Prefrli na skorešna sesija 6',
      'session.slot.7': 'Prefrli na skorešna sesija 7',
      'session.slot.8': 'Prefrli na skorešna sesija 8',
      'session.slot.9': 'Prefrli na skorešna sesija 9',
      'session.focusSearch': 'Baraj sesii',
      'session.togglePin': 'Zakači / otkači tekovna sesija',
      'workspace.newWorktree': 'Novo rabotno drvo',
      'composer.focus': 'Fokusiraj pole za pišuvanje',
      'composer.modelPicker': 'Otvori izbor na model',
      'composer.voice': 'Počni / zapri glasoven razgovor',
      'view.toggleSidebar': 'Pokaži / skrij lenta so sesii',
      'view.toggleRightSidebar': 'Pokaži / skrij prelistuvač na datoteki',
      'view.toggleReview': 'Pokaži / skrij panel za pregled',
      'view.showFiles': 'Pokaži prelistuvač na datoteki',
      'view.showTerminal': 'Pokaži / skrij terminal',
      'view.newTerminal': 'Nov terminal',
      'view.nextTerminal': 'Sleden terminal',
      'view.prevTerminal': 'Prethoden terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Prati izbor od terminal vo sostavuvač',
      'view.closeTab': 'Zatvori tab',
      'view.reopenTab': 'Otvori pak zatvoren tab',
      'view.flipPanes': 'Zameni gi stranite na lentite',
      'appearance.toggleMode': 'Prefrli svetlo / temno',
      'profile.default': 'Prefrli na osnoven profil',
      'profile.switch.1': 'Prefrli na profil 1',
      'profile.switch.2': 'Prefrli na profil 2',
      'profile.switch.3': 'Prefrli na profil 3',
      'profile.switch.4': 'Prefrli na profil 4',
      'profile.switch.5': 'Prefrli na profil 5',
      'profile.switch.6': 'Prefrli na profil 6',
      'profile.switch.7': 'Prefrli na profil 7',
      'profile.switch.8': 'Prefrli na profil 8',
      'profile.switch.9': 'Prefrli na profil 9',
      'profile.switch.10': 'Prefrli na profil 10',
      'profile.switch.11': 'Prefrli na profil 11',
      'profile.switch.12': 'Prefrli na profil 12',
      'profile.switch.13': 'Prefrli na profil 13',
      'profile.switch.14': 'Prefrli na profil 14',
      'profile.switch.15': 'Prefrli na profil 15',
      'profile.switch.16': 'Prefrli na profil 16',
      'profile.switch.17': 'Prefrli na profil 17',
      'profile.switch.18': 'Prefrli na profil 18',
      'profile.next': 'Sleden profil',
      'profile.prev': 'Prethoden profil',
      'profile.toggleAll': 'Prefrli prikaz na site profili',
      'profile.create': 'Napravi profil',
      'composer.send': 'Prati aber',
      'composer.newline': 'Vnesi nov red',
      'composer.steer': 'Nasoci go tekovniot obrat',
      'composer.queue': 'Stavi aber vo red',
      'composer.sendQueued': 'Prati sleden zakažan obrat',
      'composer.mention': 'Referentni datoteki, papki, URL-a',
      'composer.slash': 'Paleta so kosi komandi',
      'composer.help': 'Brza pomoš',
      'composer.history': 'Vrti popap / istorija',
      'composer.cancel': 'Zatvori popap · otkaži izvršuvanje'
    }
  },
  language: {
    label: 'Jazik',
    description: 'Izberi jazik za interfejsot na desktopot.',
    saving: 'Se začuvuva jazikot…',
    saveError: 'Smenata na jazikot ne uspea',
    switchTo: 'Smeni jazik',
    searchPlaceholder: 'Baraj jazici…',
    noResults: 'Nema najdeno jazici'
  },
  settings: {
    closeSettings: 'Zatvori postavki',
    exportConfig: 'Izvezi konfiguracija',
    importConfig: 'Uvezi konfiguracija',
    resetToDefaults: 'Vrati na osnovno',
    resetConfirm: 'Da gi vratam site postavki na osnovnite za OpenAmer?',
    exportFailed: 'Izvozot ne uspea',
    resetFailed: 'Vraćanjeto ne uspea',
    nav: {
      groups: {
        chat: 'Razgovor i odgovori',
        connect: 'Pristap i klučevi',
        behavior: 'Odnesuvanje',
        surface: 'Interfejs',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jazik',
        pet: 'Milenik',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Glaven model',
        fallback: 'Rezervni modeli',
        auxiliary: 'Pomošni modeli',
        subagents: 'Podagenti',
        moa: 'Mešavina od agenti'
      },
      providers: 'Dobavuvači',
      providerAccounts: 'Smetki',
      providerApiKeys: 'API klučevi',
      providerCustomEndpoints: 'Svoi krajni točki',
      gateway: 'Gejtvej',
      apiKeys: 'Alatki i klučevi',
      keybinds: 'Kratenki na tastatura',
      keysTools: 'Alatki',
      keysSettings: 'Postavki',
      mcp: 'MCP',
      archivedChats: 'Arhivirani razgovori',
      about: 'Za',
      billing: 'Naplata',
      notifications: 'Izvestuvanja',
      plugins: 'Dodatoci'
    },
    plugins: {
      title: 'Desktop dodatoci',
      blurb:
        'UI proširuvanja včitani vo ovaa aplikacija — vklučeni vo verzijata, ili staveni vo papkata za desktop dodatoci (vklučitelno i tie što gi pišuva OpenAmer). Isklučuvanjeto go istovaruva dodatokot vednaš i ostanuva i po restart.',
      count: n => `${n} ${n === 1 ? 'instaliran' : 'instalirani'}`,
      openFolder: 'Otvori papka so dodatoci',
      manage: 'Upravuvaj dodatoci na agentot',
      rescan: 'Skerniraj pak',
      reveal: 'Pokaži vo upravitel na datoteki',
      enable: 'Vkluči',
      disable: 'Iskluči',
      failed: 'neuspešno',
      empty: 'Ušte nema instalirani desktop dodatoci.',
      kinds: {
        bundled: 'vgradeni',
        disk: 'na disk',
        runtime: 'vreme na izvršuvanje'
      }
    },
    notifications: {
      title: 'Izvestuvanja',
      intro:
        'Domašni desktop izvestuvanja, oddeleni od toastovite vo aplikacijata. Ovie se lokalni za uredot — sekoj kompjuter si gi čuva svoite postavki.',
      enableAll: 'Vkluči izvestuvanja',
      enableAllDesc: 'Glaven prekinuvač. Iskluči go za da gi utišaš site izvestuvanja podolu.',
      focusedHint: 'Izvestuvanjata za završuvanje se pokažuvaat samo dodeka OpenAmer e vo pozadina.',
      kinds: {
        approval: {
          label: 'Trebe odobruvanje',
          description: 'Komanda čeka da ja odobriš ili odbieš.'
        },
        input: {
          label: 'Trebe vnes',
          description: 'OpenAmer postavi prašanje ili trebe lozinka ili tajna.'
        },
        turnDone: {
          label: 'Odgovorot e spremen',
          description: 'Obratot završi dodeka OpenAmer beše vo pozadina.'
        },
        turnError: {
          label: 'Obratot propadna',
          description: 'Obratot završi so greška.'
        },
        backgroundDone: {
          label: 'Pozadinskata zadača završi',
          description: 'Komanda vo pozadinskiot terminal završi.'
        },
        credits: {
          label: 'Predupreduvanja za krediti',
          description: 'Pristapot do kreditite e pauziran ili vraten.'
        }
      },
      test: 'Prati probno izvestuvanje',
      testTitle: 'OpenAmer',
      testBody: 'Izvestuvanjata rabotat.',
      testSent:
        'Probata e pratena. Ako ništo ne se pokaže, proveri gi dozvolite za izvestuvanja vo sistemot i Fokus/Ne voznemiruvaj.',
      testUnsupported: 'Ovoj sistem ne poddržuva domašni izvestuvanja.',
      completionSoundTitle: 'Zvuk za završuvanje',
      completionSoundDesc: 'Sviri koga agentot će završi. Izberi gotov zvuk i slušni go tuka.',
      completionSoundPreview: 'Slušni'
    },
    sections: {
      model: 'Model',
      chat: 'Razgovor',
      appearance: 'Izgled',
      workspace: 'Raboten prostor',
      safety: 'Bezbednost',
      memory: 'Memorija i kontekst',
      voice: 'Glas',
      advanced: 'Napredno'
    },
    searchPlaceholder: {
      about: 'Za OpenAmer Desktop',
      config: 'Baraj postavki...',
      gateway: 'Povrzuvanje so gejtvej...',
      keys: 'Baraj API klučevi...',
      mcp: 'Baraj MCP serveri...',
      sessions: 'Baraj arhivirani sesii...'
    },
    modeOptions: {
      light: {
        label: 'Svetlo',
        description: 'Svetli rabotni površini'
      },
      dark: {
        label: 'Temno',
        description: 'Raboten prostor so namalen sjaj'
      },
      system: {
        label: 'Sistem',
        description: 'Go sledi izgledot na sistemot'
      }
    },
    customEndpoints: {
      title: 'Svoi krajni točki',
      delete: 'Izbriši krajna točka',
      emptyTitle: 'Nema svoi krajni točki',
      emptyDesc: 'Dodaj OpenAI-kompatibilna krajna točka podolu.',
      providerId: 'ID na dobavuvač',
      endpointUrl: 'URL na krajna točka',
      defaultModel: 'Osnoven model',
      apiKey: 'API kluč',
      useForNewChats: 'Koristi za novi razgovori',
      discover: 'Otkrij modeli',
      newEndpoint: 'Nova krajna točka'
    },
    computerUse: {
      checking: 'Se proveruva sostojbata na Computer Use…',
      installHint: 'Instaliraj ja cua-driver pozadinata podolu za da upravuvaš so ovaa mašina.',
      screenRecording: 'Snimanje ekran',
      driverHealth: 'Sostojba na drajverot',
      ready: 'Computer Use e spremen. Kaži mu na agentot da snimi aplikacija i da klikne naokolu.'
    },
    uninstall: {
      dangerZone: 'Opasna zona',
      confirm: 'Potvrdi otstranuvanje',
      action: 'Otstrani OpenAmer',
      guiTitle: 'Otstrani samo Čat GUI',
      guiDesc: 'Otstrani ja ovaa desktop aplikacija. OpenAmer agentot, tvojot konfig i razgovorite ostanuvaat.',
      guiConsequence: 'desktop Čat GUI (ovaa aplikacija i nejzinite podatoci)',
      liteTitle: 'Otstrani GUI + agent, začuvaj moi podatoci',
      liteDesc:
        'Otstrani ja aplikacijata i OpenAmer agentot, no začuvaj gi konfigot, razgovorite i tajnite za idno instaliranje.',
      liteConsequence: 'Čat GUI i OpenAmer agentot (konfigot, razgovorite i tajnite se čuvaat)',
      fullTitle: 'Otstrani sè',
      fullDesc:
        'Otstrani ja aplikacijata, agentot i site podatoci na korisnikot — konfig, razgovori, zakažani raboti, tajni, logovi.',
      fullConsequence: 'SÈ — Čat GUI, OpenAmer agentot i site tvoi konfig, razgovori, tajni i logovi'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag za avtomatsko dopolnuvanje',
      reloadTo: 'Dopolni do',
      reloadToAria: 'Iznos za avtomatsko dopolnuvanje do',
      turnOffQuestion: 'Iskluči avtomatsko dopolnuvanje?',
      turnOff: 'Iskluči',
      disable: 'Onemogući',
      openVerification: 'Otvori stranica za proverka',
      dismiss: 'Otfrli',
      waiting: 'Se čeka link za proverka…',
      verifyToContinue: 'Proveri za da prodolžiš',
      openPortal: 'Otvori portal',
      currentPlan: 'Segašen plan',
      scheduled: 'Zakažano',
      downgrade: 'Namali',
      backToBilling: 'Nazad na naplata',
      plans: 'Planovi',
      noPlans: 'Momentno nema planovi za smena.',
      tryAgain: 'Probaj pak'
    },
    memoryProvider: {
      loadFailed: error => `Postavkite na dobavuvačot za memorija ne se včitaa: ${error}`,
      retry: 'Probaj pak',
      loading: 'Se včituvaat postavkite na dobavuvačot za memorija...',
      settingsTitle: label => `Postavki za ${label}`,
      pillSet: label => `${label} e postaveno`,
      pillUnset: label => `${label} ne e postaveno`,
      fullConfig: 'Celosna konfiguracija…'
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ova se postavki za prikaz samo za desktop. Režimot upravuva so svetlinata; temata upravuva so paletata na akcenti i stilot na površinata za razgovor.',
      colorMode: 'Režim na boi',
      colorModeDesc: 'Izberi fiksen režim ili ostavi OpenAmer da ja sledi postavkata na tvojot sistem.',
      toolViewTitle: 'Prikaz na povici na alatki',
      toolViewDesc: 'Proizvod gi krie sirovite podatoci na alatkite; Tehnički go pokažuva celiot vlez/izlez.',
      uiScaleTitle: 'Razmer na interfejsot',
      uiScaleDesc: (percent: number) =>
        `Go zgolemuva ili namaluva tekstot i kontrolite niz celata aplikacija. Raboti i Cmd/Ctrl so +, - i 0. Segašno: ${percent}%.`,
      translucencyTitle: 'Prozirnost na prozorecot',
      translucencyDesc: 'Gledaj go tvojot desktop niz celiot prozorec. Samo na macOS i Windows.',
      backdropTitle: 'Pozadina na razgovorot',
      backdropDesc: 'Bleda slika na statua zad razgovorot.',
      embedsTitle: 'Vgradeni prikazi',
      embedsDesc:
        'Bogati pregledi se včituvaat od sajti na treti strani (YouTube, X, …). „Prašaj“ pokažuva zamenska slika dodeka ne dozvoliš sekoj; „Sekogaš“ gi včituva avtomatski; „Isklučeno“ čuva obični linkovi.',
      embedsAsk: 'Prašaj',
      embedsAlways: 'Sekogaš',
      embedsOff: 'Isklučeno',
      embedsReset: (count: number) => `Resetiraj ${count} ${count === 1 ? 'dozvolen servis' : 'dozvoleni servisi'}`,
      product: 'Proizvod',
      productDesc: 'Razbirliva aktivnost na alatkite so kratki rezimea.',
      technical: 'Tehnički',
      technicalDesc: 'Vkluči sirovi argumenti i rezultati od alatkite i detali od ponisko nivo.',
      themeTitle: 'Tema',
      themeDescriptions: {
        cyberpunk: 'Neon zelena na crna — matričen terminal',
        ember: 'Topla karmina i bronza — kovački duh',
        midnight: 'Dlaboka sino-violetova so ladni akcenti',
        mono: 'Čista siva — minimalna i fokusirana',
        openamer: 'Stakleni neutralni boi so sini akcenti na OpenAmer',
        'openamer-2026': 'Neutralni sivi, skoro crni akcii, pil sostavuvač — standard od 2026',
        slate: 'Ladna škriljasta sina — tema za programeri',
        'openamer-2027': 'Layered paper canvas, obsidian dark, one blue signal — the 2027 standard'
      },
      themeDesc: 'Paleti samo za desktop. Izbraniot režim se primenuva vrz nea.',
      themeSearchPlaceholder: 'Baraj tvoi temi ili vo VS Code Marketplace…',
      themeMarketplaceTag: 'Od VS Code Marketplace',
      themeProfileNote: profile => `Začuvano za profilot ${profile} — sekoj profil si ja čuva svojata tema.`,
      installTitle: 'Instaliraj od VS Code',
      installDesc:
        'Zalepi go ID-to na ekstenzijata od Marketplace (na pr. dracula-theme.theme-dracula) za da ja pretvoriš nejzinata tema vo desktop paleta.',
      installPlaceholder: 'izdavač.ekstenzija',
      installButton: 'Instaliraj',
      installing: 'Se instalira…',
      installError: 'Ne možeše da se instalira taa tema.',
      installed: name => `Instalirana e „${name}“.`,
      removeTheme: 'Otstrani tema',
      importedBadge: 'Uvezeno',
      pet: {
        title: 'Milenik',
        intro:
          'Posvoj animiran petdex maskot koj lebdi nad aplikacijata i reagira na toa što raboti OpenAmer — trča dodeka rabotat alatkite, slavi koga će uspee, se luti koga ima greška.',
        restartHint:
          'Milenicite trebaat brz restart — aplikacijata što raboti počna pred da bide dodadena ovaa možnost. Zatvori go i pak otvori go OpenAmer, pa vrati se tuka.',
        on: 'Vklučeno',
        off: 'Isklučeno',
        scaleTitle: 'Golemina',
        scaleDesc: 'Smeni ja goleminata na lebdečkiot maskot. Se primenuva sekade vednaš.',
        roamTitle: 'Šetanje',
        roamDesc: 'Ostavi go milenikot sam da šeta po prozorecot dodeka miruva.',
        chooseTitle: 'Izberi milenik',
        chooseDesc: 'So izbor go instaliraš (ako trebe) i go praviš aktiven.',
        searchPlaceholder: 'Baraj milenici…',
        unreachable: 'Ne možeše da se stigne do petdex galerijata. Proveri ja vrskata i pak otvori ja ovaa stranica.',
        noMatch: query => `Nema milenici što odgovaraat na „${query}“.`,
        installedTag: 'instalirano',
        generatedTag: 'Generirano',
        countCapped: (cap, total) => `Se pokažuvaat ${cap} od ${total} — pišuvaj za da stesniš.`,
        count: n => `${n} ${n === 1 ? 'milenik' : 'milenici'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Izbriši ${name}`,
        deleteTitle: name => `Da se izbriše ${name}?`,
        deleteBody: 'Ova zasvagda go briše milenikot — ne može pak da se instalira.',
        deleteConfirm: 'Izbriši',
        rename: name => `Preimenuvaj ${name}`,
        renameTitle: 'Preimenuvaj go milenikot',
        renamePlaceholder: 'Daj mu ime na milenikot',
        renameSave: 'Začuvaj',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Ne možeše da se posvoi ${slug}`,
        uninstallFailed: slug => `Ne možeše da se deinstalira ${slug}`,
        renameFailed: slug => `Ne možeše da se preimenuva ${slug}`,
        exportFailed: slug => `Ne možeše da se izveze ${slug}`,
        noneAvailable: 'Sega nema milenici za vklučuvanje.',
        turnOnFailed: 'Ne možeše da se vkluči milenikot.',
        turnOffFailed: 'Ne možeše da se iskluči milenikot.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Verzijata ne e dostapna',
      updates: 'Ažuriranja',
      checkNow: 'Proveri sega',
      checking: 'Se proveruva…',
      seeWhatsNew: 'Vidi što e novo',
      updateNow: 'Ažuriraj sega',
      releaseNotes: 'Beleški za izdanieto',
      onLatest: 'Ja imaš najnovata verzija.',
      installing: 'Sega se instalira ažuriranje.',
      cantUpdate: 'Ovaa verzija ne može da se ažurira od vnatre vo aplikacijata.',
      cantReach: 'Ne možeše da se pristapi do serverot za ažuriranja.',
      tapCheck: 'Klikni „Proveri sega“ za da baraš ažuriranja.',
      updateReady: count =>
        `Novo ažuriranje e spremno (${count} ${count === 1 ? 'promena e vklučena' : 'promeni se vklučeni'}).`,
      lastChecked: age => `Posleden pat provereno ${age}`,
      justNowSuffix: ' · tukšto',
      automaticUpdates: 'Avtomatski ažuriranja',
      automaticUpdatesDesc: 'OpenAmer avtomatski proveruva ažuriranja vo pozadina i ti javuva koga ima spremno.',
      branchCommit: (branch, commit) => `Granka ${branch} · Komit ${commit}`,
      never: 'nikogaš',
      justNow: 'tukšto',
      minAgo: count => `pred ${count} ${count === 1 ? 'minuta' : 'minuti'}`,
      hoursAgo: count => `pred ${count} ${count === 1 ? 'saat' : 'saati'}`,
      daysAgo: count => `pred ${count} ${count === 1 ? 'den' : 'dena'}`
    },
    config: {
      none: 'Ništo',
      noneParen: '(ništo)',
      builtinOnly: 'Samo vgradeno',
      notSet: 'Ne e postaveno',
      commaSeparated: 'vrednosti oddeleni so zapirka',
      loading: 'Se včituva OpenAmer konfiguracijata...',
      emptyTitle: 'Nema što da se postavi',
      emptyDesc: 'Ovoj del nema nikakvi postavki.',
      failedLoad: 'Postavkite ne uspeaja da se včitaat',
      autosaveFailed: 'Avtomatskoto začuvuvanje ne uspea',
      imported: 'Konfiguracijata e uvezena',
      invalidJson: 'Nevaliden konfig JSON',
      keepAwakeTitle: 'Drži go kompjuterot buden',
      keepAwakeDesc:
        'Spreči ja ovaa mašina da zaspie pri dolgi ili preku noćni raboti. Ekranot može sepak da se zatemni.'
    },
    credentials: {
      pasteKey: 'Zalepi kluč',
      pasteLabelKey: label => `Zalepi ${label} kluč`,
      optional: 'Po želba',
      enterValueFirst: 'Prvo vnesi vrednost.',
      couldNotSave: 'Ne možeše da se začuva akreditivot.',
      remove: 'Otstrani',
      getKey: 'Zemi kluč',
      saving: 'Se začuvuva'
    },
    envActions: {
      actionsFor: label => `Dejstva za ${label}`,
      credentialActions: 'Dejstva so akreditiv',
      manageInKeys: 'Uredi vo API klučevi',
      docs: 'Dokumenti',
      hideValue: 'Skrij vrednost',
      revealValue: 'Pokaži vrednost',
      replace: 'Zameni',
      set: 'Postavi',
      clear: 'Isčisti'
    },
    gateway: {
      loading: 'Se včituvaat postavkite za gejtvej...',
      unavailableTitle: 'Postavkite za gejtvej ne se dostapni',
      unavailableDesc: 'Desktop IPC mostot ne gi izložuva postavkite za gejtvej.',
      title: 'Vrska so gejtvej',
      envOverride: 'nadjačuvanje od env',
      intro:
        'OpenAmer Desktop po osnovno startuva svoj lokalen gejtvej. Koristi oddalečen gejtvej koga sakaš ovaa aplikacija da upravuva so OpenAmer bekend što veće raboti na druga mašina ili zad doverliv proksi. Izberi profil podolu za da mu dadeš svoj oddalečen host.',
      appliesTo: 'Se primenuva na',
      allProfiles: 'Site profili',
      defaultConnection: 'Osnovna vrska za sekoj profil što nema svoj isklučok.',
      profileConnection: profile =>
        `Vrska što se koristi samo koga „${profile}“ e aktiven profil. Izberi Koristi osnoven gejtvej za da go otstraniš isklučokot.`,
      envOverrideTitle: 'Promenlivite na okolinata ja kontroliraat ovaa desktop sesija.',
      envOverrideDesc:
        'Poništi gi OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN za da ja koristiš začuvanata postavka podolu.',
      modeTitle: 'Način na vrska',
      localTitle: 'Lokalen gejtvej',
      localDesc: 'Pokreni privaten OpenAmer bekend na localhost. Ova e osnovnoto i raboti bez mreža.',
      inheritTitle: 'Koristi osnoven gejtvej',
      inheritDesc: 'Otstrani go isklučokot na ovoj profil i koristi ja osnovnata vrska.',
      remoteTitle: 'Oddalečen gejtvej',
      remoteDesc: 'Povrzi ja ovaa desktop školka so oddalečen OpenAmer bekend.',
      remoteAuthHint:
        'Hostovanite gejtvei koristat OAuth ili korisničko ime i lozinka; samohostovanite možat da koristat token na sesija.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Najavi se ednaš vo OpenAmer Cloud i biraj od agentite na tvojata smetka — nema URL za lepenje.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Najavi se vo OpenAmer Cloud',
      cloudSignedIn: 'Najaven vo OpenAmer Cloud',
      cloudNeedsSignIn: 'Najavi se vo OpenAmer Cloud za da gi otkrieš agentite na tvojata smetka.',
      cloudSignedInDesc: 'Najaven si. Izberi agent podolu; sesijata sama se osvežuva.',
      cloudAgentsTitle: 'Tvoite agenti',
      cloudOrgPickerTitle: 'Izberi organizacija',
      cloudOrgSelect: 'Izberi',
      cloudOrgChange: 'Smeni organizacija',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudLoadingAgents: 'Se včituvaat agenti…',
      cloudNoAgents: {
        before: 'Nema agenti na ovaa smetka. Napravi eden vo ',
        linkText: 'OpenAmer portal',
        after: ', pa osveži.'
      },
      cloudRefresh: 'Osveži',
      cloudConnect: 'Povrzi',
      cloudConnecting: 'Se povrzuva…',
      cloudDiscoverFailed: 'Ne može da se včitaat tvoite OpenAmer Cloud agenti',
      cloudConnectFailed: 'Ne može da se povrzi so toj agent',
      cloudSignInFailed: 'Najavata vo OpenAmer Cloud ne uspea',
      cloudSignedOutTitle: 'Odjaven si od OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesijata na OpenAmer Cloud e izbrišana.',
      cloudConnectedTitle: 'Povrzano',
      cloudConnectedPill: 'Povrzano',
      cloudConnectedTo: name => `Povrzano so ${name}.`,
      cloudAgentProvisioning: 'Se opremuva…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Oddalečen URL',
      remoteUrlDesc:
        'Osnoven URL za oddalečeniot bekend na kontrolnata tabla. Poddržani se i prefiksi na pateka, na primer /openamer.',
      probing: 'Se proveruva kako se avtenticira ovoj gejtvej…',
      probeError:
        'Do ovoj gejtvej ušte ne može da se stigne. Proveri go URL-to — načinot na avtentikacija će se pokaže koga će odgovori.',
      signedIn: 'Najaven',
      signIn: 'Najavi se',
      signOut: 'Odjavi se',
      signInWith: provider => `Najavi se so ${provider}`,
      authTitle: 'Avtentikacija',
      authSignedInPassword: 'Ovoj gejtvej koristi korisničko ime i lozinka. Najaven si; sesijata sama se osvežuva.',
      authSignedInOauth: 'Ovoj gejtvej koristi OAuth. Najaven si; sesijata sama se osvežuva.',
      authNeedsPassword:
        'Ovoj gejtvej koristi korisničko ime i lozinka. Najavi se za da ja odobriš ovaa desktop aplikacija.',
      authNeedsOauth: provider =>
        `Ovoj gejtvej koristi OAuth. Najavi se so ${provider} za da ja odobriš ovaa desktop aplikacija.`,
      tokenTitle: 'Token na sesija',
      tokenDesc:
        'Token na sesija za kontrolnata tabla, se koristi za REST i WebSocket pristap. Ostavi prazno za da se zadrži začuvaniot token.',
      existingToken: value => `Postoečki token ${value}`,
      savedToken: 'začuvano',
      pasteSessionToken: 'Zalepi token na sesija',
      testRemote: 'Testiraj oddalečena vrska',
      saveForRestart: 'Začuvaj za sledno pokrenuvanje',
      saveAndReconnect: 'Začuvaj i pak povrzi se',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Pokaži desktop.log vo upravitelot na datoteki — korisno e koga gejtvejot ne se pokrenuva.',
      openLogs: 'Otvori logovi',
      incompleteTitle: 'Nepotpoln oddalečen gejtvej',
      incompleteSignIn: 'Vnesi oddalečen URL i najavi se pred da premineš na oddalečen.',
      incompleteToken: 'Vnesi oddalečen URL i token na sesija pred da premineš na oddalečen.',
      incompleteSignInTest: 'Vnesi oddalečen URL i najavi se pred testiranje.',
      incompleteTokenTest: 'Vnesi oddalečen URL i token na sesija pred testiranje.',
      enterUrlFirst: 'Prvo vnesi oddalečen URL.',
      restartingTitle: 'Vrskata so gejtvejot se obnovuva',
      savedTitle: 'Postavkite za gejtvej se začuvani',
      restartingMessage: 'OpenAmer Desktop pak će se prikluči so začuvanite postavki — školkata ostanuva otvorena.',
      savedMessage: 'Začuvano za sleden restart.',
      connectedTo: (baseUrl, version) => `Povrzano na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Oddalečeniot gejtvej e dostapen',
      signedOutTitle: 'Odjaven',
      signedOutMessage: 'Sesijata na oddalečeniot gejtvej e isčistena.',
      failedLoad: 'Postavkite za gejtvej ne možeja da se včitaat',
      signInFailed: 'Najavata ne uspea',
      signOutFailed: 'Odjavata ne uspea',
      testFailed: 'Testot na oddalečeniot gejtvej ne uspea',
      applyFailed: 'Postavkite za gejtvej ne možeja da se primenat',
      saveFailed: 'Postavkite za gejtvej ne možeja da se začuvaat',
      sshTitle: 'Povrzi se preku SSH',
      sshDesc:
        'OpenAmer se pokrenuva na oddalečena mašina preku SSH i se tunelira do ovaa aplikacija — ništo ne trebe da se pokrenuva ni da se izlaga. Trebe gotov pristap do hostot so kluč.',
      sshTrustHint: 'Prviot pokažan kluč na hostot e doverliv i fiksen; podocnežnite promeni ne minuvaat.',
      sshHostTitle: 'Host',
      sshHostDesc: 'user@host, ili alias na host od ~/.ssh/config.',
      sshHostPick: 'Izberi host…',
      sshHostPickTitle: 'Host',
      sshHostPickDesc: 'Alias na host od ~/.ssh/config, ili Svoje za da vpišeš eden.',
      sshHostCustom: 'Svoje (račno vpiši)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili tvojot segašen korisnik.',
      sshUserPlaceholder: 'od ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Prazno = 22 ili portot vo ~/.ssh/config.',
      sshKeyTitle: 'Datoteka so identitet',
      sshKeyDesc: 'Pateka do privaten kluč. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Pateka do OpenAmer (po želba)',
      sshOpenAmerPathDesc: 'Celosna pateka do openamer binarniot na oddalečeniot host. Prazno = samodetekcija.',
      sshOpenAmerPathPlaceholder: 'samodetekcija',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Povrzi se',
      sshButtonsHint: 'Čuvanjeto važi za slednoto pokrenuvanje. „Povrzi se“ povrzuva sega.',
      sshReachable: (host, platform) => `Dostapen: ${host} (${platform}) — OpenAmer e najden`,
      sshIncompleteHost: 'Vnesi SSH host pred povrzuvanje.',
      sshErrUnreachable: 'Ne može da se stigne do toj host preku SSH. Proveri go hostot, portot i mrežata.',
      sshErrAuth:
        'SSH avtentikacijata ne uspea. Stavi go klučot vo ssh-agent (ssh-add) ili postavi IdentityFile vo ~/.ssh/config — OpenAmer izvršuva ssh bez interakcija.',
      sshErrHostKey:
        'Klučot na hostot se SMENI otkako se povrza posleden pat. Proveri dali e toa očekuvano, pa izvrši ssh-keygen -R <host> i povrzi se pak.',
      sshErrNotInstalled:
        'OpenAmer ne e instaliran na oddalečeniot host. Instaliraj go tamu (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavi ja patekata do OpenAmer.',
      sshErrPlatform:
        'Nepoddržana oddalečena platforma. OpenAmer Desktop SSH režimot poddržuva Linux, macOS i Windows oddalečeni hostovi.',
      sshErrTimeout: 'SSH povrzuvanjeto isteče vreme. Hostot može da e nedostapen ili zaspal.',
      sshErrUpdateRequired: 'Ažuriraj go OpenAmer na oddalečeniot host pred povrzuvanje so Desktop SSH.',
      sshErrUnknown: 'SSH povrzuvanjeto ne uspea.'
    },
    keys: {
      loading: 'Se včituvaat API klučevi i akreditivi...',
      failedLoad: 'API klučevite ne se včitaa',
      empty: 'Vo ovaa kategorija ušte ništo ne e postaveno.'
    },
    mcp: {
      loading: 'Se včituvaat MCP serveri...',
      failedLoad: 'MCP konfiguracijata ne se včita',
      nameRequiredTitle: 'Trebe ime',
      nameRequiredMessage: 'Daj mu kluč za konfig na ovoj MCP server.',
      objectRequired: 'Konfigot na serverot trebe da e JSON objekt',
      invalidJson: 'Nevaliden MCP JSON',
      saveFailed: 'Začuvanjeto ne uspea',
      removeFailed: 'Brišenjeto ne uspea',
      gatewayUnavailableTitle: 'Gejtvejot e nedostapen',
      gatewayUnavailableMessage: 'Povrzi go gejtvejot pak pred da go osvežiš MCP.',
      reloadedTitle: 'MCP alatkite se osveženi',
      reloadedMessage: 'Novite šemi na alatkite važat za novi razgovori.',
      reloadFailed: 'Osvežuvanjeto na MCP ne uspea',
      savedTitle: 'MCP serverot e začuvan',
      savedMessage: name => `${name} se primenuva po osvežuvanje na MCP.`,
      newServer: 'Nov server',
      reload: 'Osveži MCP',
      reloading: 'Se osvežuva...',
      emptyTitle: 'Nema MCP serveri',
      emptyDesc: 'Dodaj stdio ili HTTP server za da gi izložiš MCP alatkite.',
      disabled: 'isklučen',
      editServer: 'Izmeni server',
      name: 'Ime',
      serverJson: 'Server JSON',
      remove: 'Izbriši',
      saveServer: 'Začuvaj server',
      test: 'Testiraj vrska',
      testing: 'Se testira...',
      testOk: count => `Povrzano — ${count} ${count === 1 ? 'alatka dostapna' : 'alatki dostapni'}`,
      testFailed: 'Vrskata ne uspea',
      enableServer: name => `Vkluči ${name}`,
      disableServer: name => `Iskluči ${name}`,
      serverEnabled: name => `${name} e vklučeno — važi za novi sesii.`,
      serverDisabled: name => `${name} e isklučeno — važi za novi sesii.`,
      toggleFailed: name => `Ne uspea da se smeni ${name}`,
      tabServers: 'Serveri',
      tabCatalog: 'Katalog',
      catalogLoading: 'Se včituva MCP katalog...',
      catalogLoadFailed: 'MCP katalogot ne uspea da se včita',
      catalogEmpty: 'Nema dostapni zapisi vo katalogot.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Vklučeno',
      catalogNeedsInstall: 'Trebe izgradba',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Se instalira...',
      catalogInstallStarted: name => `Se instalira ${name}... važi za novi sesii koga će završi.`,
      catalogInstallFailed: name => `Ne uspea da se instalira ${name}`,
      catalogEnvPrompt: name => `${name} trebe akreditivi`,
      catalogEnvRequired: 'Popolni gi potrebnite vrednosti pred instaliranje.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[
          `${tools} ${tools === 1 ? 'alatka' : 'alatki'}`,
          ...(prompts ? [`${prompts} ${prompts === 1 ? 'prompt' : 'prompti'}`] : []),
          ...(resources ? [`${resources} ${resources === 1 ? 'resurs' : 'resursi'}`] : [])
        ].join(', ')} e vklučeno`,
      statusConnecting: 'Se povrzuva…',
      statusNeedsAuth: 'Trebe avtentikacija',
      statusError: 'Greška',
      statusOff: 'Isklučeno',
      allServers: 'Site serveri',
      authenticatedTitle: 'Avtenticirano',
      authenticatedMessage: (server, count) => `${server}: ${count} ${count === 1 ? 'alatka' : 'alatki'}`,
      waitingForBrowser: 'Go čekame brauzerot…',
      authenticate: 'Avtenticiraj',
      unsavedConnect: 'Ne e začuvano — začuvaj mcp.json za da se povrzi.',
      enableTool: tool => `Vkluči ${tool}`,
      disableTool: tool => `Iskluči ${tool}`,
      noOutput: 'Ušte nema izlez.'
    },
    model: {
      loading: 'Se včituva konfiguracijata na modelot...',
      appliesDesc:
        'Se primenuva na novi sesii. Koristi go biračot na modeli vo sostavuvačot za da go smeniš aktivniot razgovor.',
      provider: 'Dobavuvač',
      model: 'Model',
      applying: 'Se primenuva...',
      defaultsLabel: 'Osnovno',
      reasoning: 'Razmisluvanje',
      reasoningOff: 'Isklučeno',
      defaultsFailed: 'Ne uspea da se začuvaat osnovnite postavki na modelot',
      auxiliaryTitle: 'Pomošni modeli',
      resetAllToMain: 'Vrati sè na glaven',
      moaDesc:
        'Postavi iminja na gotovi postavki što se pokažuvaat kako modeli pod dobavuvačot Mixture of Agents. Agregatorot e aktivniot model — toj go pokrenuva sekoj korak od petlata na alatkite, a pogolemiot del od trošokot za izvršuvanje se naplaća kaj negoviot dobavuvač.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'pomošna zadača' : 'pomošni zadači'} (${names}) ušte raboti na ${provider}, a ne na tvojot glaven model.`,
      otherProviders: 'drugi dobavuvači',
      setDefault: 'Postavi osnovno',
      addPreset: 'Dodaj gotova postavka',
      addReference: 'Dodaj referenten model',
      aggregator: 'Agregator',
      auxiliaryDesc:
        'Pomošni zadači po osnovno rabotat na glavniot model. Za sekoja zadača naznači poseben model za zamena.',
      setToMain: 'Postavi na glaven',
      change: 'Smeni',
      autoUseMain: 'avto · koristi glaven model',
      providerDefault: '(osnovno od dobavuvač)',
      fallbackAdd: 'Dodaj rezerva',
      fallbackEmpty: 'Nema rezervni modeli — se koristi osnovniot model osven ako ne otkaže.',
      notInCatalog: 'ne e vo listata na modeli na ovoj dobavuvač — povicite možat da se prefrlat na rezerva.',
      tasks: {
        vision: {
          label: 'Vizija',
          hint: 'Analiza na slika'
        },
        web_extract: {
          label: 'Veb izvadok',
          hint: 'Rezime na stranica'
        },
        compression: {
          label: 'Kompresija',
          hint: 'Zbivanje na kontekst'
        },
        skills_hub: {
          label: 'Centar za veštini',
          hint: 'Prebaruvanje veštini'
        },
        approval: {
          label: 'Odobruvanje',
          hint: 'Pametno avto-odobruvanje'
        },
        mcp: {
          label: 'MCP',
          hint: 'Nasočuvanje MCP alatki'
        },
        title_generation: {
          label: 'Generiranje naslov',
          hint: 'Naslovi na sesii'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pregled na upotreba na veštini'
        }
      }
    },
    providers: {
      connectAccount: 'Povrzi smetka',
      haveApiKey: 'Imaš API kluč namesto toa?',
      intro:
        'Najavi se so pretplata — bez API kluč za kopiranje. OpenAmer ja odrazuva najavata vo brauzer za tebe, tuka vo aplikacijata.',
      connected: 'Povrzano',
      collapse: 'Soberi',
      connectAnother: 'Povrzi drug dobavuvač',
      otherProviders: 'Drugi dobavuvači',
      disconnect: 'Otkini',
      disconnectInTerminal: 'Otkini (izvršuva komanda za otstranuvanje vo terminal)',
      removeConfirm: provider => `Da se otstrani ${provider}?`,
      removeExternalGeneric: provider => `So ${provider} upravuva negoviot sopstven CLI — otstrani go tamu.`,
      removeKeyManaged: provider => `${provider} e postaven so API kluč. Otstrani go od API klučevi.`,
      removeTerminalConfirm: (provider, command) =>
        `Da se otkine ${provider}? Ova izvršuva „${command}“ vo terminalot za da go isčisti akreditivot.`,
      removeTerminalRunning: provider => `Se izvršuva otkinuvanje na ${provider} vo terminalot…`,
      removedTitle: 'Smetkata e otstraneta',
      removedMessage: provider => `${provider} beše otstranet.`,
      failedRemove: provider => `Ne možeše da se otstrani ${provider}`,
      noProviderKeys: 'Nema dostapni API klučevi za dobavuvači.',
      searchKeys: 'Baraj dobavuvači…',
      noKeysMatch: 'Nieden dobavuvač ne odgovara na tvoeto baranje.',
      localEndpoint: {
        title: 'Lokalna / svoja krajna točka',
        description:
          'Nasoči go OpenAmer kon koja bilo OpenAI-kompatibilna krajna točka (Zyphra, vLLM, llama.cpp, Ollama, itn.).'
      },
      loading: 'Se včituvaat dobavuvači...'
    },
    sessions: {
      loading: 'Se včituvaat arhivirani sesii…',
      archivedTitle: 'Arhivirani sesii',
      archivedIntro:
        'Arhiviranite razgovori se skrieni od straničnata lenta, no gi čuvaat site abere. Ctrl/⌘-klik na razgovor vo lentata za da go arhiviraš.',
      emptyArchivedTitle: 'Ništo ne e arhivirano',
      emptyArchivedDesc: 'Arhiviraj razgovor za da go skrieš tuka.',
      unarchive: 'Vrati od arhiva',
      deletePermanently: 'Izbriši zasekogaš',
      messages: count => `${count} ${count === 1 ? 'aber' : 'abere'}`,
      restored: 'Vrateno',
      deleteConfirm: title => `Da se izbriše zasekogaš „${title}“? Ova ne može da se vrati.`,
      autoArchiveTitle: 'Avtomatsko arhiviranje stari razgovori',
      autoArchiveDesc:
        'Avtomatski arhiviraj razgovori što ne si gi doprel odamna. Zakačenite razgovori nikogaš ne se arhiviraat, i ništo ne se briše — arhiviranite razgovori samo se selat tuka.',
      autoArchiveDaysLabel: 'Arhiviraj po',
      autoArchiveDaysUnit: 'dena neaktivnost',
      autoArchiveFailed: 'Ne može da se ažurira avtomatskoto arhiviranje',
      defaultDirTitle: 'Osnoven direktorium na proektot',
      defaultDirDesc:
        'Novite sesii počnuvaat vo ovaa papka osven ako izbereš druga. Ostavi prazno za da se koristi tvojot domašen direktorium.',
      defaultDirUpdated:
        'Osnovniot direktorium na proektot e ažuriran — započni nov razgovor (Ctrl/⌘+N) za da ima efekt',
      defaultsTo: label => `Po osnovno e ${label}.`,
      change: 'Smeni',
      choose: 'Izberi',
      clear: 'Isčisti',
      notSet: 'Ne e postaveno',
      failedLoad: 'Ne možeja da se včitaat arhiviranite sesii',
      unarchiveFailed: 'Vraćanjeto od arhiva ne uspea',
      deleteFailed: 'Brišenjeto ne uspea',
      updateDirFailed: 'Ažuriranjeto na osnovniot direktorium ne uspea',
      clearDirFailed: 'Čistenjeto na osnovniot direktorium ne uspea'
    },
    toolsets: {
      loadingConfig: 'Se včituva konfiguracija',
      savedTitle: 'Akreditivot e začuvan',
      savedMessage: key => `${key} e ažurirano.`,
      removedTitle: 'Akreditivot e otstranet',
      removedMessage: key => `${key} e otstraneto.`,
      failedSave: key => `Ne uspea da se začuva ${key}`,
      failedRemove: key => `Ne uspea da se otstrani ${key}`,
      failedReveal: key => `Ne uspea da se pokaže ${key}`,
      removeConfirm: key => `Da se otstrani ${key} od .env?`,
      set: 'Postaveno',
      notSet: 'Ne e postaveno',
      selectedTitle: 'Dobavuvačot e izbran',
      selectedMessage: provider => `${provider} e aktiven sega.`,
      failedSelect: provider => `Ne uspea da se izbere ${provider}`,
      failedLoad: 'Včituvanjeto na konfiguracijata na alatkite ne uspea',
      noProviderOptions:
        'Ovoj komplet alatki nema opcii za dobavuvači — vkluči go i raboti so tvojata segašna konfiguracija.',
      noProviders: 'Momentno nema dostapni dobavuvači za ovoj komplet alatki.',
      ready: 'Spremno',
      needsSignIn: 'Trebe najava',
      needsSetup: 'Trebe postavuvanje',
      openamerIncluded: 'Vklučeno vo OpenAmer pretplatata — najavi se na OpenAmer Portal za da aktiviraš.',
      openamerAuthNeededTitle: 'Najavi se na OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} e začuvan, no nema da se aktivira dodeka ne se najaviš na OpenAmer Portal.`,
      openamerAuthSignIn: 'Najavi se',
      openamerAuthDoneTitle: 'OpenAmer Portal e povrzan',
      openamerAuthDoneMessage: 'Tvoite pretplatnički bekendi se aktivni sega.',
      openamerAuthFailed: 'Najavata na OpenAmer Portal ne završi',
      noApiKeyRequired: 'Ne e potreben API kluč.',
      postSetupHint: step =>
        `Ovoj bekend trebe ednokratna instalacija (${step}). Raboti na ovaa mašina — može da trae nekolku minuti.`,
      postSetupInstalledHint: 'Instalirano. Pak pokreni go postavuvanjeto samo ako nešto ne e vo red.',
      postSetupRun: 'Pokreni postavuvanje',
      postSetupRerun: 'Pak pokreni postavuvanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Se instalira…',
      postSetupStarting: 'Se pokrenuva…',
      postSetupCompleteTitle: 'Postavuvanjeto završi',
      postSetupCompleteMessage: step => `${step} e instalirano.`,
      postSetupErrorTitle: 'Postavuvanjeto završi so greški',
      postSetupErrorMessage: step => `Proveri go logot za ${step}.`,
      postSetupFailed: step => `Ne uspea da se pokrene postavuvanjeto za ${step}`,
      webSearchActive: backend => `Baranje: ${backend}`,
      webExtractActive: backend => `Izvadok: ${backend}`,
      webCapabilityUnset: 'ne e postaveno',
      webUseForSearch: 'Koristi za baranje',
      webUseForExtract: 'Koristi za vadenje',
      webUsedForSearch: 'Bekend za baranje',
      webUsedForExtract: 'Bekend za vadenje',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sega obrabotuva veb ${capability}.`,
      failedSelectCapability: provider => `Ne uspea da se postavi ${provider}`,
      loadingModels: 'Se včituva katalogot na modeli...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeli'}`,
      modelInUse: 'Vo upotreba',
      modelDefault: 'osnovno',
      modelInactiveHint: 'Prvo izberi go ovoj bekend za da go smeniš negoviot model.',
      modelSelectedTitle: 'Modelot e izbran',
      modelSelectedMessage: model => `${model} važi za novi sesii.`,
      failedSelectModel: model => `Ne uspea da se izbere ${model}`,
      terminalBackend: {
        sectionTitle: 'Bekend za izvršuvanje',
        loading: 'Se proveruva bekendot za izvršuvanje…',
        failedLoad: 'Ne može da se včitaat bekendite na terminalot',
        ready: 'Spremno',
        needsSetup: 'Trebe postavuvanje',
        unavailable: 'Nedostapno',
        inUse: 'Vo upotreba',
        selectedTitle: 'Bekendot e izbran',
        selectedMessage: backend => `Komandite vo terminalot sega se izvršuvaat preku ${backend}. Važi za novi sesii.`,
        failedSelect: backend => `Ne uspea da se izbere ${backend}`,
        needsSetupHint:
          'Možeš sega da go izbereš ovoj bekend — komandite nema da rabotat dodeka ne završi postavuvanjeto.'
      }
    }
  },
  skills: {
    tabSkills: 'Veštini',
    tabToolsets: 'Alatki',
    tabPlugins: 'Dodatoci',
    tabMcp: 'MCP',
    tabHub: 'Razgledaj hab',
    all: 'Site',
    searchSkills: 'Baraj veštini...',
    searchToolsets: 'Baraj alatki...',
    searchPlugins: 'Baraj dodatoci...',
    pluginsCount: n => `${n} ${n === 1 ? 'dodatok' : 'dodatoci'}`,
    pluginsEmptyTitle: 'Nema najdeno dodatoci',
    pluginsEmptyDesc:
      'Instaliraj eden od Git repozitorium gore — dodatocite za agent ostanuvaat neaktivni dodeka ne se vklučat.',
    pluginsNoMatch: 'Nieden dodatok ne odgovara na ova baranje',
    pluginsLoadFailed: 'Ne možat da se včitaat dodatocite',
    pluginsInstall: 'Instaliraj',
    pluginsInstallOk: name => `Dodatokot „${name}“ e instaliran`,
    pluginsInstallFailed: 'Instalacijata ne uspea',
    pluginsInstallPlaceholder: 'owner/repo ili https://github.com/owner/repo',
    pluginsRescan: 'Skeniraj pak',
    pluginsRescanFailed: 'Povtornoto skeniranje ne uspea',
    pluginsStatusDisabled: 'isklučeno',
    pluginsStatusEnabled: 'vklučeno',
    pluginsSearchFailed: 'Baranjeto na GitHub ne uspea',
    pluginsDiscoverAction: query => `Baraj na GitHub za „${query}“`,
    pluginsDiscoverResults: (n, query) =>
      `${n} ${n === 1 ? 'repozitorium označen' : 'repozitoriumi označeni'} so openamer-plugin za „${query}“`,
    pluginsDiscoverEmpty: query =>
      `Ništo na GitHub za „${query}“ — baranjeto naođa samo repozitoriumi koi ja nosat temata openamer-plugin, a neavtenticiranoto baranje na GitHub e ograničeno po broj na baranja. Instaliraj točen owner/repo gore namesto toa.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Ne možeše da se smeni sostojbata na dodatokot',
    refresh: 'Osveži veštini',
    refreshing: 'Se osvežuvaat veštinite',
    loading: 'Se včituvaat možnosti...',
    noSkillsTitle: 'Ne e najdena niedna veština',
    noSkillsDesc: 'Probaj so poširoko baranje ili druga kategorija.',
    noToolsetsTitle: 'Ne e najden nieden komplet alatki',
    noToolsetsDesc: 'Probaj so poširoko baranje.',
    noDescription: 'Nema opis.',
    configured: 'Postaveno',
    needsKeys: 'Trebe klučevi',
    visionModelHint:
      'Vidot ja koristi tvojata konfiguracija na pomošen model — modelot sposoben za sliki se bira tamu, a ne tuka po dobavuvač.',
    visionModelLink: 'Izberi model za vid vo Postavki → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} kompleti alatki se vklučeni`,
    configureToolset: label => `Postavi ${label}`,
    toggleToolset: label => `Prekluči komplet alatki ${label}`,
    skillsLoadFailed: 'Veštinite ne se včitaa',
    toolsetsRefreshFailed: 'Kompletite alatki ne se osvežija',
    skillEnabled: 'Veštinata e vklučena',
    skillDisabled: 'Veštinata e isklučena',
    toolsetEnabled: 'Kompletot alatki e vklučen',
    toolsetDisabled: 'Kompletot alatki e isklučen',
    appliesToNewSessions: name => `${name} važi za novi sesii.`,
    failedToUpdate: name => `Ne uspea da se ažurira ${name}`,
    sortMostUsed: 'Najčesto koristeno',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najupotrebeni',
    sortLeastUsedAsc: '↑ Najmalku upotrebeni',
    enableAll: 'Vkluči sè',
    disableAll: 'Iskluči sè',
    disableUnused: 'Iskluči neupotrebeni',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'stavka' : 'stavki'} za novi sesii.`,
    bulkNoChange: 'Nema što da se smeni.',
    usageCount: count => `upotrebeno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Vgradeno',
      hub: 'Hab'
    },
    emptyNoneFound: noun => `Ne e najdeno ${noun}`,
    emptyNothingMatches: query => `Ništo ne odgovara na „${query}“.`,
    emptyNoneAvailable: noun => `Ušte nema ${noun}.`,
    changesApplyNewSessions: 'Promenite važat za novi sesii.',
    skillUpdated: 'Veštinata e ažurirana',
    edit: 'Izmeni',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Veštinata e arhivirana',
    skillArchivedMessage: 'Može da se vrati preku openamer curator restore.',
    hub: {
      searchPlaceholder: 'Baraj vo habot za veštini',
      search: 'Baraj',
      searching: 'Se bara...',
      connectingHubs: 'Se povrzuva so habovite za veštini...',
      connectedHubs: 'Povrzani habovi:',
      featured: 'Izdvoeni veštini',
      landingHint:
        'Prebaraj go habot za da razgledaš veštini što možat da se instaliraat od oficijalniot indeks, GitHub i izvori od zaednicata.',
      noResults: 'Nema najdeno soodvetni veštini vo habot.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultati'}${ms !== null ? ` za ${ms}ms` : ''}`,
      timedOut: sources => `Vremeto isteče: ${sources}`,
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Se instalira...',
      uninstall: 'Otstrani',
      uninstalling: 'Se otstranuva...',
      updateAll: 'Ažuriraj go instaliranoto',
      updating: 'Se ažurira...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Se skenira...',
      close: 'Zatvori',
      files: 'Datoteki',
      noReadme: 'Ovaa veština nema pregled na SKILL.md.',
      trust: {
        builtin: 'vgradeno',
        trusted: 'doverlivo',
        community: 'zaednica'
      },
      verdictSafe: 'Bezbedno',
      verdictCaution: 'Vnimanie',
      verdictDangerous: 'Opasno',
      policyAllow: 'Dozvolena instalacija',
      policyAsk: 'Pregled pred instalacija',
      policyBlock: 'Instalacijata e blokirana od politikata',
      findings: count => `${count} ${count === 1 ? 'naod' : 'naodi'}`,
      noFindings: 'Nema bezbednosni naodi.',
      installStarted: name => `Se instalira ${name}...`,
      uninstallStarted: name => `Se deinstalira ${name}...`,
      updateStarted: 'Se ažuriraat instaliranite veštini...',
      actionFailed: 'Akcijata na veštinata ne uspea',
      actionLog: 'Zapis na akcija',
      loadFailed: 'Habot za veštini ne se včita',
      previewFailed: 'Pregledot na veštinata ne uspea',
      scanFailed: 'Bezbednosnoto skeniranje ne uspea',
      searchFailed: 'Baranjeto vo habot ne uspea'
    }
  },
  starmap: {
    title: 'Graf na memorija',
    subtitle: (nodes, clusters) => `${nodes} veštini vo ${clusters} kategorii`,
    close: 'Zatvori graf na memorija',
    refresh: 'Osveži',
    memory: 'Memorija',
    filterAll: 'Site',
    filterUsed: 'Korišteno',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Ne može da se včita grafot na memorija',
    loading: 'Se včituva…',
    emptyTitle: 'Ušte ništo ne e naučeno',
    emptyDesc: 'Kako OpenAmer gradi veštini i spomeni za tvojata rabota, tie se pokažuvaat tuka.',
    share: 'Spodeli mapa',
    shareHint:
      'Kopiraj go kodot za da ja spodeleš ovaa mapa, ili zalepi eden za da ja včitaš. Vklučuva samo raspored, a ne tekstot na tvoite spomeni ili veštini.',
    shareTitle: 'Uvezi / izvezi mapa',
    sharePlaceholder: 'Zalepi kod na mapa…',
    copy: 'Kopiraj kod na mapa',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapa',
    importBtn: 'Včitaj',
    importEmpty: 'Zalepi kod na mapa za da ja včitaš.',
    importSuccess: nodes => `Včitana mapa so ${nodes} ${nodes === 1 ? 'jazol' : 'jazli'}.`,
    importedBadge: 'uvezena mapa',
    resetToMine: 'Nazad na mojata mapa'
  },
  agents: {
    close: 'Zatvori agenti',
    title: 'Drvo na agenti',
    subtitle: 'Aktivnost na podagentite vo živo za ovoj obrat.',
    emptyTitle: 'Nema podagenti vo živo',
    emptyDesc: 'Koga obratot delegira rabota, podagentite go praćaat svojot napredok tuka.',
    running: 'Raboti',
    failed: 'Ne uspea',
    done: 'Gotovo',
    streaming: 'Strimuva',
    files: 'Datoteki',
    moreFiles: count => `+${count} ušte datoteki`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} ${count === 1 ? 'rabotnik' : 'rabotnici'}`,
    workersActive: count => `${count} aktivni`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktivni`,
    failedCount: count => `${count} ne uspeaja`,
    toolsCount: count => `${count} ${count === 1 ? 'alatka' : 'alatki'}`,
    filesCount: count => `${count} ${count === 1 ? 'datoteka' : 'datoteki'}`,
    updatedAgo: age => `obnoveno ${age}`,
    ageNow: 'sega',
    ageSeconds: seconds => `pred ${seconds}s`,
    ageMinutes: minutes => `pred ${minutes}m`,
    ageHours: hours => `pred ${hours}č`,
    ageDays: days => `pred ${days}d`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} tok`
  },
  commandCenter: {
    close: 'Zatvori komanden centar',
    paletteTitle: 'Komandna paleta',
    back: 'Nazad',
    searchPlaceholder: 'Baraj sesii, prikazi i akcii',
    goTo: 'Odi na',
    goToSession: 'Odi na sesija',
    branches: 'Granki',
    commands: 'Komandi',
    startInBranch: branch => `Nov razgovor vo ${branch}`,
    commandCenter: 'Komanden centar',
    appearance: 'Izgled',
    settings: 'Postavki',
    changeTheme: 'Smeni tema',
    changeColorMode: 'Smeni režim na boi…',
    pets: {
      title: 'Milenici',
      placeholder: 'Baraj milenici…',
      loading: 'Se včituva galerijata so petdex…',
      error: 'Ne se stigna do galerijata so petdex.',
      staleBackend: 'Restartiraj go OpenAmer za da koristiš milenici — bekendot e pred ovaa funkcija.',
      empty: 'Nema soodvetni milenici.',
      turnOff: 'Iskluči',
      turnOn: 'Vkluči',
      installed: 'Instalirani',
      generatedTag: 'Generirani',
      adoptFailed: 'Ne uspea da se posvoi toj milenik.',
      toggleFailed: 'Ne uspea da se prekluči milenikot.',
      noneAvailable: 'Nema milenici — izberi eden dolu za da postaviš.'
    },
    generatePet: {
      title: 'Generiraj milenik',
      placeholder: 'Opiši milenik za generiranje…',
      promptHint: 'Vpiši opis, pa pritisni Enter za da napraviš četiri izgleda.',
      readyHint: 'Pritisni Enter za da napraviš četiri izgleda od tvojot opis.',
      generate: 'Generiraj',
      generating: 'Se generira…',
      retry: 'Probaj pak',
      hatch: 'Izlupi',
      spawning: 'Se sozdava…',
      hatching: 'Se izlupuva tvojot milenik…',
      hatchingSub: 'Go oživuvam…',
      hatched: 'Se izlupi!',
      hatchRow: (_state, done, total) => `Crtam kadar ${done} od ${total}…`,
      hatchComposing: 'Go sklopuvam…',
      hatchSaving: 'Ušte malku…',
      namePlaceholder: 'Daj mu ime na milenikot',
      staleBackend: 'Ažuriraj go OpenAmer za da pravi milenici.',
      backgroundHint: 'Možeš da go zatvoriš ova — OpenAmer će te izvesti koga će bide gotovo.',
      slowProviderHint: 'Ova može da trae nekolku minuti',
      remix: 'Preradi',
      remixConfirmTitle: 'Da se preradi ovoj izgled?',
      remixConfirmBody: 'Ova sozdava nov komplet nacrti so ova kako početna točka. Može da trae nekolku minuti.',
      genericError: 'Sozdavanjeto ne uspea — probaj pak ili izberi predlog.',
      referenceImageTooLarge: 'Slikata za primer e pregolema. Koristi edna pod 16 MB.',
      referenceImageInvalid: 'Ne možeše da se pročita taa slika za primer. Probaj PNG, JPG, WebP ili GIF.',
      adopt: 'Posvoj',
      startOver: 'Počni od početok'
    },
    installTheme: {
      title: 'Instaliraj tema…',
      pageTitle: 'Instaliraj tema',
      placeholder: 'Baraj vo VS Code Marketplace...',
      loading: 'Se prebaruva Marketplace...',
      error: 'Ne može da se stigne do Marketplace.',
      empty: 'Nema temi što odgovaraat.',
      install: 'Instaliraj',
      installing: 'Se instalira...',
      installed: 'Instalirano',
      installs: count => `${count} ${Number(count) === 1 ? 'instalacija' : 'instalacii'}`
    },
    settingsFields: 'Polinja za postavki',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivirani razgovori',
    sections: {
      maintenance: 'Održuvanje',
      sessions: 'Sesii',
      system: 'Sistem',
      usage: 'Koristenje'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, rezervni kopii, kurator i podatoci za memorija',
      sessions: 'Prebaruvaj i upravuvaj so sesii',
      system: 'Status, logovi i sistemski akcii',
      usage: 'Tokeni, trošok i aktivnost na veštini niz vreme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Započni nova sesija'
      },
      settings: {
        title: 'Postavki',
        detail: 'Postavi go OpenAmer desktop'
      },
      skills: {
        title: 'Možnosti',
        detail: 'Veštini, alatki i MCP serveri'
      },
      messaging: {
        title: 'Abere',
        detail: 'Postavi Telegram, Slack, Discord i drugi'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj napraveni izlezi'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel za sesii',
        detail: 'Baraj, zakači i upravuvaj so sesii'
      },
      system: {
        title: 'Sistemski panel',
        detail: 'Status na gejtvejot, logovi, restart/ažuriranje'
      },
      usage: {
        title: 'Panel za koristenje',
        detail: 'Tokeni, trošok i aktivnost na veštini'
      }
    },
    providerNavigate: 'Navigiraj',
    providerSessions: 'Sesii',
    refresh: 'Osveži',
    refreshing: 'Se osvežuva...',
    noResults: 'Nema najdeno rezultati.',
    pinSession: 'Zakači sesija',
    unpinSession: 'Otkači sesija',
    exportSession: 'Izvezi sesija',
    deleteSession: 'Izbriši sesija',
    noSessions: 'Ušte nema sesii.',
    gatewayRunning: 'Gejtvejot za abere raboti',
    gatewayStopped: 'Gejtvejot za abere e zapren',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivni sesii ${count}`,
    restartGateway: 'Restartiraj gejtvej',
    gatewayRestartFailed: 'Restartot na gejtvejot ne uspea.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'raboti',
    actionDone: 'gotovo',
    actionFailed: 'ne uspea',
    actionStartedWaiting: 'Akcijata počna, čekame status...',
    loadingStatus: 'Se včituva status...',
    recentLogs: 'Skorešni logovi',
    noLogs: 'Ušte nema včitani logovi.',
    days: count => `${count}d`,
    statSessions: 'Sesii',
    statApiCalls: 'API povici',
    statTokens: 'Tokeni vlez/izlez',
    statCost: 'Proc. cena',
    actualCost: cost => `stvarno ${cost}`,
    loadingUsage: 'Se včituva koristenje...',
    noUsage: period => `Nema koristenje vo poslednite ${period} dena.`,
    retry: 'Probaj pak',
    dailyTokens: 'Dnevni tokeni',
    input: 'vlez',
    output: 'izlez',
    noDailyActivity: 'Nema dnevna aktivnost.',
    topModels: 'Top modeli',
    noModelUsage: 'Ušte nema koristenje na modeli.',
    topSkills: 'Top veštini',
    noSkillActivity: 'Ušte nema aktivnost na veštini.',
    actions: count => `${count} ${Number(count) === 1 ? 'akcija' : 'akcii'}`,
    logFile: 'Log datoteka',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filtriraj redovi od logot...',
    maintenance: {
      runOps: 'Dijagnostika',
      doctor: 'Pušti doktor',
      doctorDesc: 'Proveri zdravje na instalacijata, konfiguracijata i dobavuvačite',
      securityAudit: 'Bezbednosna revizija',
      securityAuditDesc: 'Skeniraj konfiguracija i veštini za rizični postavki',
      backup: 'Napravi rezervna kopija',
      backupDesc: 'Zipuvaj konfiguracija, spomeni, veštini i sesii',
      debugShare: 'Spodeluvanje debag',
      debugShareDesc: 'Prati skrien izveštaj + logovi, zemi linkovi za spodeluvanje (avtomatski se briše za 6č)',
      debugShareRunning: 'Se praća debag izveštaj...',
      debugShareLinks: 'Linkovi za spodeluvanje',
      debugShareFailed: 'Spodeluvanjeto debag ne uspea',
      copyLink: 'Kopiraj link',
      linkCopied: 'Linkot e kopiran',
      curator: 'Kurator na veštini',
      curatorDesc: 'Pozadinska revizija što arhivira stari veštini napraveni od agentot',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Isklučeno',
      curatorLastRun: when => `Posledno pokrenuvanje ${when}`,
      curatorNeverRan: 'Nikogaš ne e pokrenato',
      pause: 'Pauziraj',
      resume: 'Prodolži',
      runNow: 'Pokreni sega',
      memoryData: 'Memoriski podatoci',
      memoryDataDesc: 'Vgradeni memoriski datoteki što se vmetnuvaat vo sekoja sesija',
      memoryProvider: name => `Aktiven dobavuvač: ${name}`,
      builtinMemory: 'vgraden',
      memoryFile: 'Memorija na agentot (MEMORY.md)',
      userFile: 'Korisnički profil (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Resetiraj memorija',
      resetUser: 'Resetiraj profil',
      resetAll: 'Resetiraj gi dvata',
      resetConfirm: target => `Da se izbriše ${target}? Ova ne može da se vrati.`,
      resetDone: files => `Izbrišano ${files}.`,
      resetFailed: 'Resetiranjeto na memorijata ne uspea',
      actionStarted: name => `${name} počna — go sledam logot...`,
      actionFailed: name => `${name} ne uspea da počne`,
      running: 'Raboti...',
      viewLog: 'Log na akcii'
    }
  },
  messaging: {
    search: 'Baraj abere...',
    loading: 'Se včituvaat platformi za abere...',
    loadFailed: 'Včituvanjeto na platformite za abere ne uspea',
    states: {
      connected: 'Povrzano',
      connecting: 'Se povrzuva',
      disabled: 'Isklučeno',
      fatal: 'Greška',
      gateway_stopped: 'Gejtvejot za abere e zapren',
      not_configured: 'Trebe postavuvanje',
      pending_restart: 'Trebe restart',
      retrying: 'Probuva pak',
      startup_failed: 'Pokrenuvanjeto ne uspea'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Restartiraj go gejtvejot za abere od statusnata lenta za da se primeni ovaa promena.',
    hintGatewayStopped: 'Pokreni go gejtvejot za abere od statusnata lenta za da se povrziš.',
    credentialsSet: 'Akreditivite se postaveni',
    needsSetup: 'Trebe postavuvanje',
    gatewayStopped: 'Gejtvejot za abere e zapren',
    getCredentials: 'Zemi gi svoite akreditivi',
    openSetupGuide: 'Otvori vodič za postavuvanje',
    required: 'Zadolžitelno',
    recommended: 'Preporačano',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded: 'Ovaa platforma ne trebe token tuka. Koristi go vodičot za postavuvanje gore, pa vkluči ja dolu.',
    enabled: 'Vklučeno',
    disabled: 'Isklučeno',
    unsavedChanges: 'Nezačuvani promeni',
    saving: 'Se začuvuva...',
    saveChanges: 'Začuvaj promeni',
    saved: 'Začuvano',
    replaceValue: 'Zameni ja tekovnata vrednost',
    openDocs: 'Otvori dokumentacija',
    clearField: key => `Isčisti ${key}`,
    enableAria: name => `Vkluči ${name}`,
    disableAria: name => `Iskluči ${name}`,
    platformEnabled: name => `${name} e vklučen`,
    platformDisabled: name => `${name} e isklučen`,
    restartToApply: 'Ovaa promena stapuva na sila po restart na gejtvejot.',
    setupSaved: name => `Postavuvanjeto za ${name} e začuvano`,
    restartToReconnect: 'Novite akreditivi stapuvaat na sila po restart na gejtvejot.',
    keyCleared: key => `${key} e isčisteno`,
    setupUpdated: name => `Postavuvanjeto za ${name} e ažurirano.`,
    failedUpdate: name => `Ažuriranjeto na ${name} ne uspea`,
    failedSave: name => `Začuvanjeto na ${name} ne uspea`,
    failedClear: key => `Čistenjeto na ${key} ne uspea`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token na botot',
        help: 'Napravi bot preku @BotFather, pa zalepi go tokenot što će ti go dade.',
        placeholder: 'Zalepi token na Telegram bot'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozvoleni ID-ovi na korisnici na Telegram',
        help: 'Preporačano. Numerički ID-ovi oddeleni so zapirka od @userinfobot. Bez ova, sekoj može da ti pišuva direktno.'
      },
      TELEGRAM_PROXY: {
        label: 'URL na proksi',
        help: 'Trebe samo na mreži kade što Telegram e blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token na botot',
        help: 'Napravi aplikacija vo Discord Developer Portal, dodaj bot, pa zalepi go negoviot token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozvoleni ID-ovi na korisnici na Discord',
        help: 'Preporačano. ID-ovi na korisnici na Discord oddeleni so zapirka.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil na odgovor',
        help: 'prvo, site ili isklučeno.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dozvoli na site na Discord',
        help: 'Samo za razvoj. Koga e vklučeno, sekoj može da mu praća abere na botot bez spisok na dozvoleni.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID na domašen kanal',
        help: 'Kanal kade što botot praća abere odnapred (izlez od kron, potsetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ime na domašen kanal',
        help: 'Pokažano ime na domašniot kanal vo zapisite i izlezot za status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dozvoli na site na iMessage',
        help: 'Koga e vklučeno, go preskoknuva spisokot na dozvoleni za BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dozvoli na site na Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Domašen kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dozvoli na site na QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Domašen kanal za QQ',
        help: 'Osnoven kanal ili grupa za praćanje kron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ime na domašen kanal za QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token na bot za Slack',
        help: 'Koristi go tokenot na botot od OAuth & Permissions po instaliranjeto na Slack aplikacijata.',
        placeholder: 'Zalepi token na bot za Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token na aplikacija za Slack',
        help: 'Koristi go tokenot na aplikacijata potreben za Socket Mode.',
        placeholder: 'Zalepi token na aplikacija za Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dozvoleni ID-ovi na korisnici za Slack',
        help: 'Preporačano. ID-ovi na korisnici za Slack oddeleni so zapirka.'
      },
      MATTERMOST_URL: {
        label: 'URL na serverot',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token za botot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozvoleni ID na korisnici',
        help: 'Preporačano. ID na korisnici na Mattermost, oddeleni so zapirka.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL na domašniot server',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token za pristap'
      },
      MATRIX_USER_ID: {
        label: 'ID na korisnik na botot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozvoleni ID na korisnici na Matrix',
        help: 'Preporačano. ID na korisnici vo format @korisnik:server, oddeleni so zapirka.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL na mostot za Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL od pokrenatiot signal-cli REST most.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Broj na telefon',
        help: 'Broj registriran so signal-cli mostot.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoleni korisnici na Signal',
        help: 'Preporačano. Identifikatori na Signal, oddeleni so zapirka.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vkluči most za WhatsApp',
        help: 'Se postavuva avtomatski so prekinuvačot podolu. Ne čepkaj, osven ako znaeš deka ti trebe.'
      },
      WHATSAPP_MODE: {
        label: 'Režim na mostot'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoleni korisnici na WhatsApp',
        help: 'Preporačano. Broevi na telefon ili ID-ovi na WhatsApp, oddeleni so zapirka.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Baraj vebhukovi...',
    loading: 'Se včituvaat vebhukovi...',
    loadFailed: 'Vebhukovite ne se včitaa',
    subscriptions: (count: number) => `Pretplati (${count})`,
    hint: 'Promenite na pretplatite se primenuvaat vednaš koga priemnikot raboti. Isklučenite pretplati gi otfrlaat doajdovnite nastani.',
    empty: 'Ušte nema vebhuk pretplati.',
    disabledTitle: 'Vebhuk priemnikot e isklučen',
    disabledBody:
      'Vebhukovite imaat svoja platforma na gejtvejot. Vkluči gi tuka za da se primaat doajdovni HTTP nastani; kanalite za razgovor trebat samo koga pretplatata se praća vo Telegram, Discord, Slack ili drug kanal.',
    enable: 'Vkluči vebhukovi',
    enabling: 'Se vklučuva...',
    enabled: (name: string) => `Vklučeno: „${name}“`,
    disabled: (name: string) => `Isklučeno: „${name}“`,
    enableRow: 'Vkluči',
    disableRow: 'Iskluči',
    delete: 'Izbriši',
    deleting: 'Se briše...',
    deleted: 'Vebhukot e izbrišan',
    deleteTitle: 'Izbriši vebhuk',
    deleteDescPrefix: 'Ova zasekogaš će go izbriše ',
    deleteDescSuffix: '. Ova ne može da se vrati.',
    deleteFailed: (name: string) => `Ne uspea da se izbriše „${name}“`,
    toggleFailed: (name: string) => `Ne uspea da se ažurira „${name}“`,
    newSubscription: 'Nova pretplata',
    restarting: 'Gejtvejot se restartira...',
    restartNeeded: 'Vebhukovite se vklučeni, no gejtvejot ušte trebe restart pred priemnikot da dojde na mreža.',
    restartGateway: 'Restartiraj gejtvej',
    restartingGateway: 'Se restartira...',
    restartFailed: (detail: string) => `Restartot na gejtvejot ne uspea${detail}`,
    enabledRestarting: 'Vebhukovite se vklučeni; gejtvejot se restartira...',
    all: '(site)',
    deliverOnly: 'samo da isporača',
    createdTitle: 'Pretplatata e napravena',
    createdSecretHint: 'Kopiraj ja tajnata sega — se pokažuva samo ednaš.',
    webhookUrl: 'Adresa na vebhuk',
    secretOnce: 'Tajna (se pokažuva samo ednaš)',
    done: 'Gotovo',
    fieldName: 'Ime',
    fieldNamePlaceholder: 'na pr. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Što pravi ovoj vebhuk (po želba)',
    fieldEvents: 'Nastani',
    fieldEventsPlaceholder: 'oddeleno so zapirka, ostavi prazno za site',
    fieldSkills: 'Veštini',
    fieldSkillsPlaceholder: 'iminja na veštini oddeleni so zapirka (po želba)',
    fieldDeliver: 'Isporačaj kon',
    fieldDeliverOnly: 'Samo isporačaj sodržina',
    fieldPrompt: 'Upatstvo',
    fieldPromptPlaceholder: 'Instrukcii za agentot koga ovoj vebhuk će se aktivira (po želba)',
    nameRequired: 'Trebe ime',
    create: 'Napravi',
    creating: 'Se pravi...',
    created: 'Napraveno',
    createFailed: (detail: string) => `Ne uspea da se napravi: ${detail}`,
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Zapis',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta',
      github_comment: 'Komentar na GitHub'
    }
  },
  profiles: {
    close: 'Zatvori profili',
    nameHint: 'Mali bukvi, cifri, crtki i dolni crti. Trebe da počne so bukva ili cifra.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profil' : 'profili'}`,
    search: 'Baraj profili...',
    loading: 'Se včituvaat profili...',
    newProfile: 'Nov profil',
    allProfiles: 'Site profili',
    showAllProfiles: 'Pokaži gi site profili',
    switchToProfile: name => `Prefrli na ${name}`,
    manageProfiles: 'Upravuvaj so profili…',
    actionsFor: name => `Dejstva za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boja ${color}`,
    autoColor: 'Avto',
    noProfiles: 'Ušte nema profili.',
    selectPrompt: 'Izberi profil za da gi vidiš negovite detali.',
    refresh: 'Osveži profili',
    refreshing: 'Se osvežuvaat profilite',
    default: 'osnovno',
    skills: count => `${count} ${count === 1 ? 'veština' : 'veštini'}`,
    env: 'okolina',
    defaultBadge: 'Osnovno',
    rename: 'Preimenuvaj',
    renameMenu: 'Preimenuvaj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavuvanje',
    copying: 'Se kopira...',
    modelLabel: 'Model',
    skillsLabel: 'Veštini',
    notSet: 'Ne e postaveno',
    soulDesc: 'Sistemskiot prompt i instrukciite za personata vgradeni vo ovoj profil.',
    soulOptional: 'po želba',
    soulPlaceholder: mode => `Sistemskiot prompt / personata za ovoj profil.
Ostavi prazno za da se zadrži osnovnoto ${mode}.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nezačuvani promeni',
    loadingSoul: 'Se včituva SOUL.md...',
    emptySoul: 'Prazno SOUL.md — počni da ja pišuvaš personata...',
    saving: 'Se začuvuva...',
    saveSoul: 'Začuvaj SOUL.md',
    deleteTitle: 'Da se izbriše profilot?',
    deleteDescPrefix: 'Ova će go izbriše ',
    deleteDescMid: ' i će go otstrani negoviot ',
    deleteDescSuffix: ' direktorium. Ova ne može da se vrati.',
    deleting: 'Se briše...',
    createDesc: 'Profilite se nezavisni OpenAmer okolini: oddelena konfiguracija, veštini i SOUL.md.',
    nameLabel: 'Ime',
    cloneFrom: 'Kloniraj od',
    cloneFromNone: 'Ništo (prazno)',
    cloneFromDesc: 'Kopira konfiguracija, veštini i SOUL.md od izbraniot izvoren profil.',
    cloneFromDefault: 'Kloniraj od osnovniot',
    cloneFromDefaultDesc: 'Kopira konfiguracija, veštini i SOUL.md od tvojot osnoven profil.',
    invalidName: hint => `Nevalidno ime. ${hint}`,
    nameRequired: 'Imeto e zadolžitelno.',
    creating: 'Se pravi...',
    createAction: 'Napravi profil',
    renameTitle: 'Preimenuvaj profil',
    renameDescPrefix: 'Preimenuvanjeto go menuva direktoriumot na profilot i site skripti za obvivka vo ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Se preimenuva...',
    created: 'Profilot e napraven',
    renamed: 'Profilot e preimenuvan',
    deleted: 'Profilot e izbrišan',
    setupCopied: 'Komandata za postavuvanje e kopirana',
    soulSaved: 'SOUL.md e začuvano',
    failedLoad: 'Ne uspea da se včitaat profilite',
    failedDelete: 'Ne uspea da se izbriše profilot',
    failedCopy: 'Ne uspea da se kopira komandata za postavuvanje',
    failedLoadSoul: 'Ne uspea da se včita SOUL.md',
    failedSaveSoul: 'Ne uspea da se začuva SOUL.md',
    failedCreate: 'Ne uspea da se napravi profilot',
    failedRename: 'Ne uspea da se preimenuva profilot'
  },
  cron: {
    close: 'Zatvori kron',
    title: 'Zakažani zadači',
    count: count => `${count} ${count === 1 ? 'zadača' : 'zadači'}`,
    search: 'Baraj kron zadači...',
    loading: 'Se včituvaat kron zadači...',
    states: {
      enabled: 'vklučeno',
      scheduled: 'zakažano',
      running: 'raboti',
      paused: 'pauzirano',
      disabled: 'isklučeno',
      error: 'greška',
      completed: 'završeno'
    },
    deliveryLabels: {
      local: 'Ovoj desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta'
    },
    scheduleLabels: {
      daily: 'Dnevno',
      weekdays: 'Rabotni dni',
      weekly: 'Nedelno',
      monthly: 'Mesečno',
      hourly: 'Saatno',
      'every-15-minutes': 'Na sekoi 15 minuti',
      custom: 'Prilagodeno'
    },
    scheduleHints: {
      daily: 'Sekoj den vo 9:00 pretpladne',
      weekdays: 'Od ponedelnik do petok vo 9:00 pretpladne',
      weekly: 'Sekoj ponedelnik vo 9:00 pretpladne',
      monthly: 'Prviot den od sekoj mesec vo 9:00 pretpladne',
      hourly: 'Na početokot na sekoj saat',
      'every-15-minutes': 'Na sekoi 15 minuti',
      custom: 'Kron sintaksa ili priroden jazik'
    },
    days: {
      '0': 'Nedela',
      '1': 'Ponedelnik',
      '2': 'Vtornik',
      '3': 'Sreda',
      '4': 'Četvrtok',
      '5': 'Petok',
      '6': 'Sabota',
      '7': 'Nedela'
    },
    dayFallback: value => `den ${value}`,
    everyDayAt: time => `Sekoj den vo ${time}`,
    weekdaysAt: time => `Rabotni dni vo ${time}`,
    everyDayOfWeekAt: (day, time) => `Sekoj ${day} vo ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mesečno na den ${dayOfMonth} vo ${time}`,
    topOfHour: 'Na početokot na sekoj saat',
    everyHourAt: minute => `Sekoj saat vo :${minute}`,
    newCron: 'Nov kron',
    emptyDescNew:
      'Zakaži prompt da se izvrši po kron izraz. OpenAmer će go izvrši i će gi dostavi rezultatite na celta što će ja izbereš.',
    emptyDescSearch: 'Probaj so poširoko baranje.',
    emptyTitleNew: 'Ušte nema zakažani zadači',
    emptyTitleSearch: 'Nema poklopuvanja',
    last: 'Posledno:',
    next: 'Sledno:',
    noRuns: 'Ušte nema izvršuvanja',
    manage: 'Upravuvaj',
    showRuns: 'Pokaži izvršuvanja',
    hideRuns: 'Skrij izvršuvanja',
    runHistory: 'Istorija na izvršuvanja',
    actionsFor: title => `Dejstva za ${title}`,
    actionsTitle: 'Dejstva na kron zadača',
    resume: 'Prodolži kron',
    pause: 'Pauziraj kron',
    resumeTitle: 'Prodolži',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni sega',
    edit: 'Izmeni kron',
    deleteTitle: 'Da se izbriše kron zadačata?',
    deleteDescPrefix: 'Ova će go otstrani ',
    deleteDescSuffix: ' zasekogaš. Ќe prestane da se aktivira vednaš.',
    deleting: 'Se briše...',
    resumed: 'Kronot e prodolžen',
    paused: 'Kronot e pauziran',
    triggered: 'Kronot e aktiviran',
    deleted: 'Kronot e izbrišan',
    created: 'Kronot e napraven',
    updated: 'Kronot e obnoven',
    failedLoad: 'Ne uspea da se včitaat kron zadačite.',
    failedUpdate: 'Ne uspea da se obnovi kron zadačata.',
    failedTrigger: 'Ne uspea da se aktivira kron zadačata.',
    failedDelete: 'Ne uspea da se izbriše kron zadačata.',
    failedSave: 'Ne uspea da se začuva kron zadačata.',
    editTitle: 'Uredi kron zadača',
    createTitle: 'Nova kron zadača',
    editDesc: 'Obnovi go rasporedot, promptot ili celta za dostava. Promenite važat pri slednoto puštanje.',
    createDesc:
      'Zakaži prompt da se izvršuva avtomatski. Koristi kron sintaksa ili prirodna fraza kako „na sekoi 15 minuti“.',
    nameLabel: 'Ime',
    namePlaceholder: 'Utrinski pregled',
    promptLabel: 'Prompt',
    promptPlaceholder: 'Sumiraj gi moite nepročitani Slack niški i prati mi gi najdobrite 5 po e-pošta...',
    frequencyLabel: 'Čestota',
    deliverLabel: 'Dostavi do',
    deliverNeedsHomeChannel: 'prvo postavi domašen kanal',
    modelLabel: 'Model',
    modelDefault: 'Osnovno (globalen model)',
    customScheduleLabel: 'Svoj raspored',
    customPlaceholder: '0 9 * * * ili rabotni dni vo 9 sabajle',
    customHint: 'Kron izraz, ili frazi kako „sekoj saat“ ili „rabotni dni vo 9 sabajle“.',
    optional: 'Po želba',
    promptRequired: 'Trebe prompt.',
    promptScheduleRequired: 'Trebe prompt i raspored.',
    scheduleRequired: 'Trebe raspored.',
    scriptOnlyEditHint: 'Zadača samo so skripta (bez AI prompt). ID na zadača:',
    saveChanges: 'Začuvaj promeni',
    createAction: 'Napravi kron',
    tabs: {
      jobs: 'Zadači',
      blueprints: 'Šabloni'
    },
    blueprints: {
      tab: 'Šabloni',
      startFrom: 'Počni od',
      custom: 'Svoj',
      subtitle: 'Gotovi avtomatizacii',
      dialogDesc: 'Popolni detali i zakaži go.',
      scheduleIt: 'Zakaži go',
      scheduling: 'Se zakažuva...',
      scheduled: 'Šablonot e zakažan',
      loading: 'Se včituvaat šabloni...',
      failedLoad: 'Včituvanjeto na šablonite ne uspea',
      emptyTitle: 'Nema dostapni šabloni',
      emptyDesc: 'Na ovoj bekend nema dostapni šabloni za avtomatizacija.'
    }
  },
  artifacts: {
    search: 'Baraj artefakti...',
    refresh: 'Osveži artefakti',
    refreshing: 'Se osvežuvaat artefaktite',
    indexing: 'Se indeksiraat skorešnite artefakti od sesija',
    tabAll: 'Site',
    tabImages: 'Sliki',
    tabFiles: 'Datoteki',
    tabLinks: 'Linkovi',
    noArtifactsTitle: 'Nema najdeno artefakti',
    noArtifactsDesc: 'Generiranite sliki i izlezite na datoteki će se pojavat tuka koga sesiite će gi sozdadat.',
    failedLoad: 'Včituvanjeto na artefaktite ne uspea',
    openFailed: 'Otvoranjeto ne uspea',
    itemsImage: 'sliki',
    itemsLink: 'linkovi',
    itemsFile: 'datoteki',
    itemsGeneric: 'stavki',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Odi na ${itemLabel} stranica ${page}`,
    colTitleLink: 'Naslov na link',
    colTitleFile: 'Ime',
    colTitleDefault: 'Naslov / ime',
    colLocationLink: 'URL',
    colLocationFile: 'Pateka',
    colLocationDefault: 'Mesto',
    colSession: 'Sesija',
    kindImage: 'slika',
    kindFile: 'datoteka',
    kindLink: 'link',
    chat: 'Razgovor',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj pateka'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesija',
      skills: 'Možnosti',
      messaging: 'Abere',
      artifacts: 'Artefakti'
    },
    searchAria: 'Baraj sesii',
    searchPlaceholder: 'Baraj sesii…',
    clearSearch: 'Isčisti baranje',
    noMatch: query => `Nema sesija što odgovara na „${query}“.`,
    results: 'Rezultati',
    pinned: 'Zakačeni',
    sessions: 'Sesii',
    cronJobs: 'Kron zadači',
    groupAriaGrouped: 'Pokaži sesii kako eden spisok',
    groupAriaUngrouped: 'Grupiraj sesii spored raboten prostor',
    showProjects: 'Pokaži proekti',
    showSessions: 'Pokaži sesii',
    groupTitleGrouped: 'Razgrupiraj sesii',
    groupTitleUngrouped: 'Grupiraj spored raboten prostor',
    allPinned: 'Tuka sè e zakačeno. Otkači razgovor za da se pokaže vo skorešni.',
    shiftClickHint: 'Shift-klikni na razgovor za da go zakačiš',
    noWorkspace: 'Nema raboten prostor',
    noProject: 'Nema proekt',
    projectEmpty: 'Ušte nema sesii',
    noSessions: 'Ušte nema sesii',
    projects: {
      sectionLabel: 'Proekti',
      newButton: 'Nov proekt',
      createTitle: 'Nov proekt',
      createDesc: 'Daj mu ime na rabotniot prostor i dodaj edna ili poveće papki.',
      renameTitle: 'Preimenuvaj proekt',
      addFolderTitle: 'Dodaj papka',
      namePlaceholder: 'na pr. Skunkworks',
      foldersLabel: 'Papki',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'Za što e ovoj proekt? (se začuvuva vo IDEA.md)',
      ideaGenerate: 'Napravi ideja',
      ideaGenerating: 'Se generira…',
      ideaShuffle: 'Izmešaj šabloni',
      noFolders: 'Ušte nema dodadeno papki.',
      addFolder: 'Dodaj papka',
      primaryBadge: 'glavna',
      removeFolder: 'Otstrani',
      create: 'Napravi',
      menu: 'Dejstva na proektot',
      menuRename: 'Preimenuvaj',
      menuAppearance: 'Izgled',
      noColor: 'Bez boja',
      menuAddFolder: 'Dodaj papka',
      menuSetActive: 'Postavi kako aktiven',
      menuDelete: 'Izbriši',
      reveal: 'Pokaži vo papka',
      copyPath: 'Kopiraj pateka',
      removeFromSidebar: 'Skrij od stranična lenta',
      createFailed: 'Ne može da se napravi proektot',
      staleBackend:
        'Ažuriraj go OpenAmer bekendot za da praviš proekti — tvojot bekend e postar od ovaa desktop aplikacija (Postavki → Ažuriranja → Bekend).',
      deleteConfirm:
        'Ova go briše začuvaniot proekt od OpenAmer. Datotekite, git repozitoriumite i rabotnite drva ostanuvaat nedopreni.',
      startWork: 'Novo rabotno drvo',
      newWorktreeTitle: 'Novo rabotno drvo',
      newWorktreeDesc: 'Imenuvaj ja grankata za ova rabotno drvo.',
      branchPlaceholder: 'na pr. moja-funkcija',
      branchOff: () => ({ after: '', before: 'od granka ' }),
      baseBranchPlaceholder: 'Baraj granki…',
      baseBranchNone: 'Ne se najdeni granki',
      startWorkFailed: 'Ne može da se napravi rabotno drvo',
      convertBranch: 'Pretvori granka…',
      convertBranchTitle: 'Pretvori granka',
      convertBranchDesc: 'Otvori izvlečeni granki ili napravi rabotno drvo za slobodna granka.',
      convertBranchPlaceholder: 'Baraj granki…',
      convertBranchInstead: 'Pretvori postoečka granka',
      branchOpenExisting: 'otvorena',
      branchSwitchHome: 'smeni doma',
      branchCreateWorktree: 'novo rabotno drvo',
      branchesLoading: 'Se včituvaat granki…',
      noBranches: 'Ne se najdeni granki',
      removeWorktree: 'Otstrani rabotno drvo',
      removeWorktreeFailed: 'Ne može da se otstrani rabotnoto drvo (nezakomitirani promeni?)',
      removeWorktreeConfirm:
        'Otstrani go od git (go briše direktoriumot na rabotnoto drvo; grankata ostanuva), ili samo skrij ja lentata od straničniot panel i ostavi go rabotnoto drvo na disk.',
      removeWorktreeDirty:
        'Ova rabotno drvo ima nezakomitirani promeni. Otstrani go nasila (gi otfrla tie promeni), ili samo skrij ja lentata i zadrži go na disk.',
      forceRemove: 'Otstrani nasila',
      enter: label => `Otvori ${label}`,
      reorder: label => `Prenaredi ${label}`,
      toggle: label => `Prekluči sesii za ${label}`,
      back: 'Site proekti'
    },
    newSessionIn: label => `Nova sesija vo ${label}`,
    showMoreIn: (count, label) => `Pokaži ušte ${count} vo ${label}`,
    loading: 'Se včituva…',
    loadMore: 'Včitaj poveće',
    loadCount: step => `Včitaj ušte ${step}`,
    row: {
      pin: 'Zakači',
      unpin: 'Otkači',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Granka',
      rename: 'Preimenuvaj',
      archive: 'Arhiviraj',
      newWindow: 'Nov prozorec',
      hideTabBar: 'Skrij lenta so tabovi',
      openInNewTab: 'Otvori vo nov tab',
      openInSplit: 'Otvori podeleno',
      copyIdFailed: 'Ne možeše da se kopira ID na sesijata',
      actionsFor: title => `Dejstva za ${title}`,
      sessionActions: 'Dejstva na sesija',
      sessionRunning: 'Sesijata raboti',
      needsInput: 'Trebe tvoj vnes',
      waitingForAnswer: 'Čeka tvoj odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinska zadača raboti',
      handoffOrigin: platform => `Predadeno od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenuvano',
      renameFailed: 'Preimenuvanjeto ne uspea',
      renameTitle: 'Preimenuvaj sesija',
      renameDesc: 'Daj mu na ovoj razgovor naslov za pamtenje. Ostavi prazno za da se isčisti.',
      untitledPlaceholder: 'Sesija bez naslov',
      untitledChat: id => `Razgovor ${id}`,
      ageNow: 'sega',
      ageDay: 'd',
      ageHour: 'č',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Porano deneska',
      yesterday: 'Včera',
      thisWeek: 'Porano ovaa nedela',
      lastWeek: 'Minatata nedela',
      thisMonth: 'Porano ovoj mesec'
    }
  },
  composer: {
    message: 'Aber',
    wakingProfile: profile => `Se budi ${profile}…`,
    placeholderStarting: 'Se pokrenuva OpenAmer...',
    placeholderReconnecting: 'Pak se povrzuva so OpenAmer…',
    placeholderFollowUp: 'Prati prodolženie',
    newSessionPlaceholders: [
      'Što gradime?',
      'Daj mu zadača na OpenAmer',
      'Što ti e na um?',
      'Opiši što ti trebe',
      'Što da rešime?',
      'Prašaj što bilo',
      'Počni so cel'
    ],
    followUpPlaceholders: [
      'Prati prodolženie',
      'Dodaj poveće kontekst',
      'Doteraj go baranjeto',
      'Što ponatamu?',
      'Teraj natamu',
      'Turni go ponatamu',
      'Doteraj ili prodolži'
    ],
    startVoice: 'Počni glasoven razgovor',
    queueMessage: 'Stavi aber vo red',
    steer: 'Nasoci go tekovnoto izvršuvanje',
    stop: 'Zapri',
    send: 'Prati',
    speaking: 'Zboruva',
    transcribing: 'Prepišuva',
    thinking: 'Misli',
    muted: 'Utišano',
    listening: 'Sluša',
    muteMic: 'Utišaj mikrofon',
    unmuteMic: 'Odmutiraj mikrofon',
    stopListening: 'Zapri slušanje i prati',
    stopShort: 'Zapri',
    endConversation: 'Završi glasoven razgovor',
    endShort: 'Završi',
    stopDictation: 'Zapri diktiranje',
    transcribingDictation: 'Prepišuva diktiranje',
    voiceDictation: 'Glasovno diktiranje',
    speakReplies: 'Čitaj odgovori na glas',
    stopSpeakingReplies: 'Zapri čitanje odgovori na glas',
    lookupLoading: 'Se prebaruva…',
    lookupNoMatches: 'Nema rezultati.',
    lookupTry: 'Probaj',
    lookupOr: 'ili',
    commonCommands: 'Česti komandi',
    hotkeys: 'Kratenki',
    helpFooter: 'otvora cel panel · backspace zatvora',
    commandDescs: {
      '/help': 'cel spisok na komandi + kratenki',
      '/clear': 'započni nova sesija',
      '/resume': 'prodolži prethodna sesija',
      '/details': 'kontrola na nivoto na detali na transkriptot',
      '/copy': 'kopiraj izbor ili posleden aber od asistentot',
      '/quit': 'izlezi od OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj datoteki, papki, URL-a, git',
      'composer.slash': 'paleta na komandi so kosa crta',
      'composer.help': 'ova brzo pomagalo (izbriši za zatvoranje)',
      'composer.sendNewline': 'prati · Shift+Enter za nov red',
      'composer.sendQueued': 'prati sleden zakažan obrat',
      'keybinds.openPanel': 'site kratenki na tastaturata',
      'composer.cancel': 'zatvori popap · otkaži izvršuvanje',
      'composer.history': 'vrti popap / istorija'
    },
    attachUrlTitle: 'Prikači URL',
    attachUrlDesc: 'OpenAmer će ja donese stranicata i će ja vkluči kako kontekst za ovoj obrat.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Vkluči cel URL, na pr. ',
    attach: 'Prikači',
    queued: count => `${count} Zakažano`,
    queuedPaused: count => `${count} Zakažano — pauzirano`,
    attachmentOnly: 'Obrat samo so prilog',
    emptyTurn: 'Prazen obrat',
    attachments: count => `${count} ${count === 1 ? 'prilog' : 'prilozi'}`,
    editingInComposer: 'Ureduvanje vo sostavuvač',
    editingQueuedInComposer: 'Ureduvanje na čekaniot obrat vo sostavuvač',
    queueEdit: 'Uredi',
    queueSendNext: 'Sledno',
    queueSend: 'Prati',
    queueDelete: 'Izbriši',
    queueResume: 'Prodolži',
    queueResumeTip: 'Zapreno so Stop — prodolži da gi praćaš čekanite obrati',
    queueStuckTitle: 'Čekaniot aber ne e praten',
    queueStuckBody: 'Čekaniot obrat sepak ne se prati. Ušte e vo redicata — probaj da go pratiš pak.',
    previewUnavailable: 'Pregledot ne e dostapen',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Ne može da se pregleda ${label}`,
    removeAttachment: label => `Otstrani ${label}`,
    dictating: 'Diktiram',
    preparingAudio: 'Spremam audio',
    speakingResponse: 'Go zboruvam odgovorot',
    readingAloud: 'Čitam na glas',
    themeSuggestions: 'Predlozi za temi na desktopot',
    noMatchingThemes: 'Nema soodvetni temi.',
    themeTryPre: 'Probaj ',
    themeTryPost: '.',
    attachLabel: 'Prikači',
    files: 'Datoteki…',
    folder: 'Papka…',
    images: 'Sliki…',
    pasteImage: 'Zalepi slika',
    url: 'URL…',
    promptSnippets: 'Laboratorija za prompti…',
    tipPre: 'Sovet: vnesi ',
    tipPost: ' za da spomneš datoteki vo tekstot.',
    snippetsTitle: 'Isečoci na prompt',
    snippetsDesc: 'Izberi početen prompt za da go vmetneš vo poleto za pišuvanje.',
    dropFiles: 'Ispusti datoteki za da gi priložiš',
    dropSession: 'Ispusti za da go povrzeš ovoj razgovor',
    snippets: {
      codeReview: {
        label: 'Pregled na kod',
        description: 'Proveri ja tekovnata promena za regresii, propušteni rubni slučai i nedostasuvani testovi.',
        text: 'Te molam, pregledaj go ova za greški, regresii i nedostasuvani testovi.'
      },
      implementationPlan: {
        label: 'Plan za implementacija',
        description: 'Skiciraj go pristapot pred da go dopreš kodot, za promenata da ostane jasna.',
        text: 'Te molam, napravi kratok plan za implementacija pred da go smeniš kodot.'
      },
      explainThis: {
        label: 'Objasni go ova',
        description: 'Pomini čekor po čekor kako raboti izbraniot kod i daj linkovi do ključnite datoteki.',
        text: 'Te molam, objasni kako raboti ova i pokaži mi gi ključnite datoteki.'
      }
    },
    promptLab: {
      title: 'Laboratorija za prompti',
      description: 'Baraj, razgleduvaj po temi, ili začuvaj svoi prompti.',
      searchPlaceholder: 'Najdi prompti',
      saved: 'Začuvani prompti',
      savedEmpty: 'Ušte nema začuvani prompti',
      topicsTitle: 'Temi',
      showLess: 'Pokaži pomalku',
      showMore: 'Pokaži poveće',
      filterAll: 'Site',
      filterCore: 'OpenAmer',
      filterOwn: 'Moi',
      empty: 'Nema najden prompt',
      emptyHint: 'Izberi druga tema ili isčisti go baranjeto.',
      newPrompt: 'Nov prompt',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Tekst na promptot so [mesta za zamena]',
      savePrompt: 'Začuvaj prompt',
      cancelPrompt: 'Otkaži',
      bookmark: 'Obeleži prompt',
      unsavePrompt: 'Otstrani obeležuvač',
      removePrompt: 'Izbriši prompt',
      suggestedByCore: 'Predloženo od OpenAmer',
      createdByYou: 'Napraveno od tebe',
      insertHint: 'na prompt go vnesuva vo sostavuvačot',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Prašaj',
        assist: 'Pomogni',
        followUp: 'Prodolženie',
        code: 'Kod',
        create: 'Napravi',
        edit: 'Uredi',
        learn: 'Nauči',
        optimize: 'Optimiziraj',
        personalize: 'Prilagodi',
        prepare: 'Spremi',
        troubleshoot: 'Rešavaj problemi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Sporedi analiza so pomoš na AI so račna analiza za [cel]: prednosti, slabi točki i koja metoda pobeduva vo koj slučaj.',
          title: 'Sporedi AI so račna analiza'
        },
        'compare-options': {
          body: 'Napiši prednosti i nedostatoci za [Opcija A] i [Opcija B] za [proekt] spored isti kriteriumi, pa preporačaj edna so pričina.',
          title: 'Odmeri gi opciite A i B'
        },
        'compare-history': {
          body: 'Sporedi kako [proekti ili pristapi] rabotele vo [vremenski opseg] i izvleči pouki što ušte važat.',
          title: 'Sporedi minati rezultati'
        },
        'summarize-differences': {
          body: 'Sumiraj gi ključnite razliki pomeđu [alatka 1] i [alatka 2] za [slučaj na upotreba] vo tabela: sposobnost, trošok, trud, rizik.',
          title: 'Sumiraj razliki pomeđu alatki'
        },
        'root-cause': {
          body: 'Analiziraj [simptom] i odvoj ja korenitata pričina od nuspojavata. Za sekoja hipoteza navedi proverka što bi ja oborila.',
          title: 'Odvoj pričina od simptom'
        },
        'measure-claim': {
          body: 'Mojoto tvrdenje e [tvrdenje]. Odredi točno merenje što bi go dokažalo ili oborilo, pa izvrši go i javi go brojot.',
          title: 'Pretvori tvrdenje vo merenje'
        },
        'clarify-scope': {
          body: 'Pred da ja implementiraš [zadača], prašaj me pet prašanja čii odgovori najmnogu bi go smenile dizajnot.',
          title: 'Razjasni pred gradenje'
        },
        'challenge-assumptions': {
          body: 'Napiši gi site pretpostavki što gi ima ovoj plan za [oblast]. Označi koi se provereni, a koi se nagađanja.',
          title: 'Otkrij skrieni pretpostavki'
        },
        'whats-missing': {
          body: 'Što fali tuka za [cel] da bide gotovo? Posebno navedi praznini vo dokazi, testovi, dokumentacija i rešavanje greški.',
          title: 'Što ušte fali'
        },
        'decision-record': {
          body: 'Napiši kratok zapis na odluka za [odluka]: kontekst, razgledani opcii, izbor, posledici i što bi go smenilo.',
          title: 'Napiši zapis na odluka'
        },
        'second-opinion': {
          body: 'Odnesuvaj se kako skeptičen pregleduvač na [plan ili kod]. Kade bi se kladel deka prvo će pukne, i koja e najeftinata zaštita od toa?',
          title: 'Zemi vtoro mislenje'
        },
        'plan-my-day': {
          body: 'Sortiraj gi otvorenite raboti vo ovoj proekt spored vlijanie i izberi tri raboti što trebe da gi napravam deneska, so pričina za sekoe.',
          title: 'Planiraj mi go denot'
        },
        'summarize-thread': {
          body: 'Sumiraj go ovoj razgovor: doneseni odluki, otvoreni prašanja i što sledno se sluči. Drži go pod 150 zborovi.',
          title: 'Sumiraj ja ovaa niška'
        },
        'draft-reply': {
          body: 'Napiši odgovor na [aber] so mojot glas: kratko, faktično, bez prazni zborovi. Imenuvaj edna rabota što ušte ja baram od niv.',
          title: 'Napiši odgovor'
        },
        checklist: {
          body: 'Pretvori go [cel] vo podreden spisok so čekor za proverka za sekoja stavka, za ništo da ne može da se označi gotovo bez dokaz.',
          title: 'Pretvori go ova vo spisok'
        },
        'meeting-notes': {
          body: 'Pretvori gi ovie beleški vo akcii so sopstvenik i sleden čekor, pa izlistaj što e ušte neodlučeno.',
          title: 'Beleški vo akcii'
        },
        'resume-work': {
          body: 'Pročitaj ja tekovnata sostojba na ovoj proekt i kaži mi točno kade zastanavme, što e provereno, i koj e ediniot sleden čekor.',
          title: 'Prodolži kade što zastanavme'
        },
        'find-open-todos': {
          body: 'Prebaraj go ovoj proekt za TODO, FIXME i nedovršeni kodni pateki, pa rangiraj gi spored rizik ako ostanat taka.',
          title: 'Najdi otvoreni raboti'
        },
        'recap-session': {
          body: 'Sumiraj ja minatata sesija za [tema]: što se smeni na diskot, što beše samo tvrdeno, i što ušte trebe dokaz.',
          title: 'Sumiraj minata sesija'
        },
        'catch-up-changes': {
          body: 'Pokaži mi što se smeni vo ovoj repozitorium od [datum ili komit], i odvoj gi promenite vo odnesuvanjeto od refaktoriranje i formatiranje.',
          title: 'Fati gi promenite'
        },
        'restore-context': {
          body: 'Obnovi go mojot kontekst za [zadača] od repozitoriumot i beleškite: što raboti, kako se testira, i kade obično puka.',
          title: 'Obnovi go mojot kontekst'
        },
        'code-review': {
          body: 'Pregledaj ja tekovnata promena za regresii, ispušteni rubni slučai i nedostasuvani testovi. Prijavi naodi po serioznost, so datoteka i linija.',
          title: 'Pregled na kod'
        },
        'implementation-plan': {
          body: 'Napiši kratok plan za implementacija pred da go dopreš kodot: datoteki, redosled na promeni, rizici, i kako se proveruva sekoj čekor.',
          title: 'Plan za izrabotka'
        },
        'explain-this': {
          body: 'Objasni kako raboti ova i pokaži mi gi glavnite datoteki: vlezna točka, tek na podatoci i delot što ne e očigleden.',
          title: 'Objasni go ovoj kod'
        },
        'write-tests': {
          body: 'Napiši gi testovite što ѝ falat na ovaa promena, vkluči i eden što pađa pred popravkata. Pušti gi i pokaži go izlezot.',
          title: 'Napiši gi testovite što falat'
        },
        'find-bug': {
          body: 'Najdi zašto se slučuva [simptom]. Stavi edna hipoteza po ednaš, dokaži ja ili obori ja so merenje, i duri potoa menuvaj kod.',
          title: 'Najdi ja greškata'
        },
        'tighten-diff': {
          body: 'Svedi ja ovaa promena na najmalata razlika što go rešava problemot. Nabroj što bi ostavil nastrana i zašto.',
          title: 'Drži ja razlikata mala'
        },
        'scaffold-feature': {
          body: 'Napravi [funkcionalnost] od početok do kraj: model na podatoci, vlezna točka, testovi i dokumentacija. Kaži ja sekoja datoteka što ja praviš.',
          title: 'Napravi funkcionalnost'
        },
        'write-readme': {
          body: 'Napiši README za ovoj proekt: što pravi, kako se pušta, kako se proveruva deka raboti i koi se poznatite granici.',
          title: 'Napiši README'
        },
        'api-endpoint': {
          body: 'Dodaj krajna točka za [resurs]: ruta, proverka, slučai na greška i test za sekoj slučaj. Sledi gi postoečkite šabloni.',
          title: 'Dodaj krajna točka'
        },
        'ui-component': {
          body: 'Napravi [komponenta] so postoečkite primitivi: sostojbi za včituvanje, prazno, greška i polno, plus pristap so tastatura.',
          title: 'Napravi komponenta za interfejs'
        },
        'sample-data': {
          body: 'Generiraj realistični primerni podatoci za [entitet]: 20 reda što gi pokažuvaat graničnite slučai što interfejsot mora da gi preživee.',
          title: 'Generiraj primerni podatoci'
        },
        'rename-across': {
          body: 'Preimenuvaj [staro ime] vo [novo ime] sekade kade što se koristi, vkluči i testovi, dokumentacija i konfiguracija. Pokaži go spisokot pred da menuvaš.',
          title: 'Preimenuvaj niz celiot kod'
        },
        'extract-function': {
          body: 'Izvleči [blok] vo imenuvana funkcija so test. Zadrži go odnesuvanjeto isto i kaži zašto imeto e točno.',
          title: 'Izvleči funkcija'
        },
        'migrate-api': {
          body: 'Preseli [mesto na povik] na [nov API]. Nabroj ja sekoja razlika vo odnesuvanjeto i pokrij ja sekoja so test.',
          title: 'Preseli se na noviot API'
        },
        'update-deps': {
          body: 'Ažuriraj [zavisnost] na najnovata kompatibilna verzija, pušti proverki i kaži što se rasipa, so diff što go popravi toa.',
          title: 'Ažuriraj zavisnosti'
        },
        'format-pass': {
          body: 'Pušti go formaterot na [pateka] kako poseben komit, za slednata vistinska izmena da bide čitliva. Dokaži deka razlikata e samo formatiranje.',
          title: 'Samo formatiranje'
        },
        'tour-codebase': {
          body: 'Daj mi čitliv obilazok na ovoj kod: pet datoteki što go objasnuvaat najmnogu, po prav red, po edna rečenica za sekoja.',
          title: 'Obilazok na kodot'
        },
        'teach-concept': {
          body: 'Nauči me [poim] pojdovajki od ona što veće go znam za [srodna rabota], so eden obraboten primer i edna zamka.',
          title: 'Nauči me poim'
        },
        'trace-dataflow': {
          body: 'Sledi go [vrednost] otkade vleguva vo sistemot dodeka se čuva i pokažuva. Imenuvaj go sekoj skok po datoteka i funkcija.',
          title: 'Sledi tek na podatoci'
        },
        'quiz-me': {
          body: 'Ispitaj me za [tema] so pet prašanja što stanuvaat poteški, pa objasni gi onie što će gi promašam.',
          title: 'Ispitaj me'
        },
        'reading-list': {
          body: 'Daj mi kratok spisok za čitanje za [tema]: prvo izvornite izvori, za sekoj što pokriva i što ne pokriva.',
          title: 'Sostavi spisok za čitanje'
        },
        'profile-hotpath': {
          body: 'Profiliraj go [pateka ili funkcija] i imenuvaj gi trite najgolemi trošoci so brojki. Ne menuvaj ništo dodeka merenjeto ne se povtori.',
          title: 'Profiliraj žeška pateka'
        },
        'reduce-tokens': {
          body: 'Namali go trošokot na tokeni za [prompt ili baranje] na polovina, bez gubenje na delovite što go menuvaat odgovorot. Pokaži pred i potoa.',
          title: 'Namali trošok na tokeni'
        },
        'cache-plan': {
          body: 'Dizajniraj keš za [povik]: kluč, poništuvanje, rizik od zastarenost i test što dokažuva deka zastareno čitanje ne može da se sluči.',
          title: 'Dodaj keš'
        },
        'query-tuning': {
          body: 'Zabrzaj go [prasalnik] i pokaži go planot pred i potoa. Ako planot ne se menuva, kaži taka i zapri.',
          title: 'Doteraj prasalnik'
        },
        'bundle-size': {
          body: 'Objasni što go natera [paket] da porasne za [golemina] i otstrani go toa bez menuvanje na odnesuvanjeto. Dokaži ja razlikata vo goleminata.',
          title: 'Namali paket'
        },
        'set-tone': {
          body: 'Od sega odgovaraj vo [ton, na pr. direkno i kratko]. Drži gi kodot i komitite na angliski.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Odgovori najprvo so rezultatot, potoa najmnogu tri potporni redovi. Bez predgovor, bez završen rezime.',
          title: 'Postavi format na odgovorot'
        },
        'define-boundaries': {
          body: 'Zapamti gi ovie pravila za ovoj proekt: sekogaš [ova], nikogaš [ona]. Primenuj gi bez da prašuvaš ušte.',
          title: 'Odredi što da i što ne'
        },
        'remember-context': {
          body: 'Čuvaj go ovoj traen kontekst: [fakt]. Koristi go vo idni sesii bez da prašuvaš.',
          title: 'Zapamti go ovoj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj gi moite posledni abere i opiši go mojot stil na rabota vo pet točki, potoa kaži mi što trebe da smeniš za da se prilagodiš.',
          title: 'Pročitaj go mojot stil'
        },
        'release-checklist': {
          body: 'Napiši go kontrolniot spisok za [verzija]: što e provereno, što izleguva, što se objavuva i koja e prilikata za vraćanje nazad.',
          title: 'Spisok za izdanie'
        },
        'migration-plan': {
          body: 'Napiši go planot za migracija za [promena]: redosledot na čekorite, što može bezbedno da se izvrši dva pati i kako da se proveri sekoja etapa.',
          title: 'Plan za migracija'
        },
        'test-plan': {
          body: 'Napiši go planot za testovi za [funkcija]: slučaite što imaat značenje, po eden test za sekoj, i koj bi go napisal prvo.',
          title: 'Plan za testovi'
        },
        'risk-register': {
          body: 'Izlistaj gi rizicite na [plan] so verojatnost, vlijanie i najeftiniot ran signal za sekoj.',
          title: 'Registar na rizici'
        },
        'rollback-plan': {
          body: 'Napiši go planot za vraćanje nazad za [promena]: točni čekori nazad, koi podatoci mora da se čuvaat i kako da se dokaže deka vraćanjeto uspea.',
          title: 'Plan za vraćanje nazad'
        },
        'debug-repro': {
          body: 'Napravi najmalo reprodukcija na [greška] i pokaži deka pađa. Bez popravka pred reprodukcijata da bide sigurna.',
          title: 'Napravi reprodukcija'
        },
        'read-stacktrace': {
          body: 'Pročitaj go ovoj stack trace, imenuvaj go prviot kadar što e naš, i kaži kakva sostojba ima kodot vo toa vreme.',
          title: 'Pročitaj stack trace'
        },
        'flaky-test': {
          body: 'Otkrij zašto [test] e nestabilen: dali e vreme, delena sostojba ili sredinata? Prijavi gi dokazite, potoa popravi ja pričinata.',
          title: 'Smiri nestabilen test'
        },
        'env-diff': {
          body: 'Sporedi ja okolinata kade što raboti [rabota] so onaa kade što ne raboti: verzii, pateki, promenlivi na okolinata, dozvoli.',
          title: 'Sporedi okolini'
        },
        'recover-state': {
          body: 'Ovaa sostojba e rasipana: [simptom]. Odredi što e ušte čitlivo, začuvaj rezervna kopija, pa popravaj po eden proverliv čekor.',
          title: 'Oporavi rasipana sostojba'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} vo pozadina`,
    subagents: count => `${count} ${count === 1 ? 'podagent' : 'podagenti'}`,
    todos: (done, total) => `Zadači ${done}/${total}`,
    running: 'Raboti',
    stop: 'Zapri',
    dismiss: 'Otfrli',
    exit: code => `izlez ${code}`,
    coding: {
      title: 'Rabotno drvo',
      noBranch: 'Nema granka',
      detached: 'odvoeno',
      clean: 'Čisto',
      changed: count => `${count} ${count === 1 ? 'smeneta' : 'smeneti'}`,
      ahead: count => `${count} napred`,
      behind: count => `${count} nazad`,
      review: 'Pregled',
      close: 'Zatvori',
      openChanges: 'Otvori promeni',
      openFile: 'Otvori datoteka',
      stage: 'Stavi vo scenu',
      unstage: 'Trgni od scenu',
      stageAll: 'Stavi sè vo scenu',
      viewAsTree: 'Pokaži kako drvo',
      viewAsList: 'Pokaži kako spisok',
      revert: 'Vrati nazad',
      revertAll: 'Vrati sè nazad',
      revertConfirm:
        'Da se otfrlat promenite vo ovaa datoteka i da se vrati vo sostojba kako što beše zakomitirana? Ova ne može da se vrati.',
      revertAllConfirm:
        'Da se otfrlat site promeni i da se vratat datotekite vo sostojba kako što bea zakomitirani? Ova ne može da se vrati.',
      staged: 'Vo scenu',
      noChanges: 'Nema promeni',
      notRepo: 'Ne e git repozitorium',
      noDiff: 'Nema razliki za prikaz',
      scopeUncommitted: 'Nezakomitirano',
      scopeBranch: 'Granka',
      scopeLastTurn: 'Posleden obrat',
      commit: 'Zakomitiraj',
      commitAndPush: 'Zakomitiraj i turni',
      commitPlaceholder: 'Aber (⌘↵ za komit)',
      generateCommitMessage: 'Generiraj aber za komit',
      stopGenerating: 'Zapri generiranje',
      createPr: 'Napravi PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i najavi se za da otvoriš PR',
      agentShip: 'Pobaraj od OpenAmer da otvori PR',
      agentShipPrompt:
        'Pregledaj gi tekovnite promeni, zakomitiraj gi so jasen konvencionalen aber, turni ja grankata i otvori pull request.',
      newBranch: 'Nova granka',
      branchOffFrom: base => `Nova granka od ${base}`,
      switchTo: branch => `Prefrli na ${branch}`,
      switchFailed: branch => `Ne možeše da se prefrli na ${branch}`,
      worktrees: 'Rabotni drva'
    }
  },
  updates: {
    stages: {
      idle: 'Se sprema…',
      prepare: 'Se sprema…',
      fetch: 'Se simnuva…',
      pull: 'Ušte malku…',
      pydeps: 'Se dovršuva…',
      update: 'Se obnovuva OpenAmer…',
      rebuild: 'Pak se gradi desktop aplikacijata…',
      restart: 'Se restartira OpenAmer…',
      done: 'Ažuriranjeto e gotovo',
      manual: 'Ažuriraj od tvojot terminal',
      guiSkew: 'Ažuriraj ja desktop aplikacijata',
      error: 'Ažuriranjeto e pauzirano'
    },
    checking: 'Se baraat ažuriranja…',
    checkFailedTitle: 'Ne može da se proverat ažuriranja',
    tryAgain: 'Probaj pak',
    notAvailableTitle: 'Ažuriranjeto ne e dostapno',
    unsupportedMessage: 'Ovaa verzija na OpenAmer ne može sama da se ažurira od vnatre vo aplikacijata.',
    connectionRetry: 'Proveri ja vrskata i probaj pak.',
    latestBody: 'Ja imaš najnovata verzija.',
    latestBodyBackend: 'Bekendot raboti so najnovata verzija.',
    allSetTitle: 'Gotovo si',
    availableTitle: 'Ima novo ažuriranje',
    availableBody: 'Nova verzija na OpenAmer e gotova za instalacija.',
    availableTitleBackend: 'Ima ažuriranje za bekend',
    availableBodyBackend: 'Ponova verzija od povrzaniot OpenAmer bekend e gotova za instalacija.',
    availableBodyNoChangelog:
      'Ponova verzija e gotova. Beleški za izdanieto ne se dostapni za ovoj tip na instalacija.',
    updateNow: 'Ažuriraj sega',
    maybeLater: 'Možebi podocna',
    moreChanges: count => `+${count} ušte ${count === 1 ? 'promena e vklučena' : 'promeni se vklučeni'}.`,
    manualTitle: 'Ažuriraj od tvojot terminal',
    manualBody:
      'Si go instaliral OpenAmer od komandna linija, zatoa ažuriranjeto odi i od tamu. Zalepi go ova vo tvojot terminal:',
    manualPickedUp: 'OpenAmer će ja zeme novata verzija koga sleden pat će go puštiš.',
    guiSkewTitle: 'Ažuriraj ja desktop aplikacijata',
    guiSkewBody:
      'Bekendot se ažurira, no ovoj paket na desktop aplikacija ne se smeni. Ažuriraj ja ili pak instaliraj ja OpenAmer desktop aplikacijata (tvojot AppImage / .deb / .rpm) za da se poklopi.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažurirerot prevzema vo svoj prozorec i sam će go otvori OpenAmer koga će završi. Nemoj sam da go otvoraš OpenAmer dodeka se ažurira.',
    applyingBodyBackend:
      'Oddalečeniot bekend go primenuva ažuriranjeto i će se restartira. OpenAmer se povrzuva sam koga će se vrati.',
    applyingClose: 'Ovoj prozorec će se zatvori dodeka teče ažuriranjeto, pa OpenAmer sam će se otvori.',
    errorTitle: 'Ažuriranjeto ne završi',
    errorBody: 'Bez griža — ništo ne se izgubi. Možeš da probaš pak sega.',
    notNow: 'Ne sega',
    applyStatus: {
      preparing: 'Se ažurira bekendot…',
      pulling: 'Bekendot se ažurira…',
      restarting: 'Bekendot se restartira za da go včita ažuriranjeto…',
      notAvailable: 'Nema ažuriranje za ovoj bekend.',
      failed: 'Ažuriranjeto na bekendot ne uspea.',
      noReturn: 'Bekendot ne se vrati onlajn. Ažuriranjeto može da ne završi — proveri go hostot na bekendot.'
    },
    appErrors: {
      updateLocked:
        'Ažuriranjeto e prekinato: drug prozorec na OpenAmer ili terminal što raboti openamer ja drži ovaa instalacija otvorena. Zatvori go i probaj pak.',
      updateFailed: 'Ažuriranjeto ne završi. Bez strav — ništo ne e izgubeno. Možeš da probaš pak sega.'
    }
  },
  install: {
    stageStates: {
      pending: 'Čeka',
      running: 'Se instalira',
      succeeded: 'Gotovo',
      skipped: 'Preskoknato',
      failed: 'Ne uspea'
    },
    oneTimeTitle: 'OpenAmer trebe ednokratna instalacija',
    unsupportedDesc: platform =>
      `Avtomatska instalacija pri prvo pokrenuvanje ušte ne e dostapna na ${platform}. Otvori Terminal i izvrši ja komandata podolu, pa pak pokreni ja ovaa aplikacija. Slednite pokrenuvanja će go preskoknat ovoj čekor.`,
    installCommand: 'Komanda za instalacija',
    copyCommand: 'Kopiraj komanda',
    viewDocs: 'Vidi dokumentacija za instalacija',
    installTo: 'Ќe se instalira vo',
    retryAfterRun: 'Ja pokrenav — probaj pak',
    setupChoiceTitle: 'Postavi go OpenAmer Desktop',
    setupChoiceDesc:
      'Povrzi ja ovaa aplikacija so OpenAmer gejtvej što veće go imaš, ili instaliraj go OpenAmer lokalno na ovoj kompjuter.',
    connectExistingTitle: 'Povrzi se na postoečki OpenAmer',
    connectExistingShort: 'Povrzi postoečki',
    connectExistingDesc:
      'Koristi oddalečen bekend so sesiski token ili najava vo brauzer. Lokalna instalacija nema da se pokrene.',
    installLocalTitle: 'Instaliraj go OpenAmer lokalno',
    installLocalDesc: 'Preuzmi go OpenAmer, napravi negovo Python opkružuvanje i pokreni bekend na ovoj kompjuter.',
    localStartUnavailable:
      'Lokalnata instalacija ne možeše da se pokrene. Pak pokreni go OpenAmer Desktop i probaj pak.',
    remoteSetupTitle: 'Povrzi se so postoečki OpenAmer',
    remoteSetupDesc: 'Vnesi go tvojot gejtvej URL. OpenAmer Desktop će otkrie dali trebe token ili najava so brauzer.',
    remoteUrlTitle: 'Adresa na gejtvej',
    remoteUrlDesc: 'Koristi bazniot URL na OpenAmer gejtvejot, so https:// koga e oddalečen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Se otkriva avtentikacijata na gejtvejot...',
    probeError: 'Do toj OpenAmer gejtvej ne može da se stigne.',
    identityProvider: 'tvojot dobavuvač na identitet',
    authTitle: 'Avtentikacija',
    authNeedsOauth: provider => `Najavi se so ${provider} pred da go testiraš ovoj gejtvej.`,
    authSignedIn: 'Najavata so brauzer završi.',
    connected: 'Povrzano',
    signIn: 'Najavi se',
    signInWith: provider => `Najavi se so ${provider}`,
    enterUrlFirst: 'Prvo vnesi gejtvej URL.',
    signInIncomplete: 'Prozorecot za najava se zatvori pred da završi avtentikacijata.',
    tokenTitle: 'Token na sesija',
    tokenDesc: 'Zalepi token na sesija od .env datotekata na oddalečeniot gejtvej.',
    pasteSessionToken: 'Zalepi token na sesija',
    incompleteSignInTest: 'Najavi se pred da go testiraš ovoj OAuth-zaštiten gejtvej.',
    incompleteTokenTest: 'Vnesi token na sesija pred da go testiraš ovoj gejtvej.',
    testConnection: 'Testiraj povrzanost',
    testSucceeded: (baseUrl, version) => `Povrzano so ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primeni i pak povrzi se',
    backToSetup: 'Nazad',
    failedTitle: 'Instalacijata ne uspea',
    settingUpTitle: 'Go postavuvame OpenAmer Agent',
    finishingTitle: 'Završuvame',
    failedDesc:
      'Eden od koracite na instalacijata ne uspea. Na Windows toa može da se sluči ako raboti ušte nekoj OpenAmer CLI ili desktop primerok. Zapri gi site pokrenati OpenAmer instanci, pa probaj pak. Vidi gi detalite podolu ili desktop logot za celiot zapis.',
    activeDesc:
      'Ova e ednokratno postavuvanje. OpenAmer instalerot preuzima zavisnosti i go postavuva tvojot kompjuter. Slednite pokrenuvanja go preskoknuvaat ovoj čekor.',
    progress: (completed, total) => `${completed} od ${total} čekori završeni`,
    currentStage: stage => ` — sega: ${stage}`,
    fetchingManifest: 'Go preuzimame manifestot na instalerot...',
    error: 'Greška',
    hideOutput: 'Skrij izlez na instalerot',
    showOutput: 'Pokaži izlez na instalerot',
    lines: count => `${count} ${count === 1 ? 'red' : 'redovi'}`,
    noOutput: 'Ušte nema izlez.',
    cancelling: 'Otkazuvame...',
    cancelInstall: 'Otkaži instalacija',
    transcriptSaved: 'Celiot zapis e začuvan vo',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlez',
    reloadRetry: 'Včitaj pak i probaj'
  },
  onboarding: {
    headerTitle: 'Ajde da te postavime so OpenAmer Agent',
    headerDesc: 'Povrzi dobavuvač na modeli za da počneš da zboruvaš. Povećeto opcii se eden klik.',
    preparingInstall: 'OpenAmer ja završuva instalacijata. Obično trae pomalku od minuta pri prvo pokrenuvanje.',
    starting: 'Go pokrenuvame OpenAmer…',
    lookingUpProviders: 'Barame dobavuvači...',
    collapse: 'Soberi',
    otherProviders: 'Drugi dobavuvači',
    haveApiKey: 'Imam API kluč',
    chooseLater: 'Ќe izberam dobavuvač podocna',
    recommended: 'Preporačano',
    connected: 'Povrzano',
    featuredPitch: 'Edna pretplata, 300+ vrvni modeli — preporačaniot način za pokrenuvanje na OpenAmer',
    fireworksPitch: 'Direkten API za modeli — vrvni modeli hostovani od Fireworks',
    openRouterPitch: 'Eden kluč, stotici modeli — siguren osnoven izbor',
    apiKeyOptions: {
      fireworks: {
        short: 'direkten API za modeli',
        description: 'Direkten pristap do modeli što gi hostova Fireworks AI.'
      },
      openrouter: {
        short: 'eden kluč, mnogu modeli',
        description: 'Hostova stotici modeli zad eden kluč. Dobar osnoven izbor za novi instalacii.'
      },
      openai: {
        short: 'Modeli od klasa GPT',
        description: 'Direkten pristap do OpenAI modeli.'
      },
      gemini: {
        short: 'Gemini modeli',
        description: 'Direkten pristap do Google Gemini modeli.'
      },
      xai: {
        short: 'Grok modeli',
        description: 'Direkten pristap do xAI Grok modeli.'
      },
      local: {
        short: 'samohostovano',
        description:
          'Nasoči go OpenAmer kon lokalna ili samohostovana krajna točka kompatibilna so OpenAI (vLLM, llama.cpp, Ollama, itn.).'
      }
    },
    backToSignIn: 'Nazad na najava',
    getKey: 'Zemi kluč',
    replaceCurrent: 'Zameni ja tekovnata vrednost',
    pasteApiKey: 'Zalepi API kluč',
    localApiKeyPlaceholder: 'API kluč (po želba — samo ako tvojata krajna točka bara kluč)',
    couldNotSave: 'Ne možeše da se začuva akreditivot.',
    connecting: 'Se povrzuva',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Go otvora tvojot brauzer za da se najaviš, pa prodolžuva tuka',
      device_code: 'Otvora stranica za proverka vo tvojot brauzer — OpenAmer se povrzuva avtomatski',
      external: 'Najavi se ednaš vo tvojot terminal, pa vrati se vo razgovorot'
    },
    startingSignIn: provider => `Se pokrenuva najava za ${provider}...`,
    verifyingCode: provider => `Se proveruva tvojot kod so ${provider}...`,
    connectedProvider: provider => `${provider} e povrzan`,
    connectedPicking: provider => `${provider} e povrzan. Se bira osnoven model...`,
    signInFailed: 'Najavata ne uspea. Probaj pak.',
    pickDifferentProvider: 'Izberi drug dobavuvač',
    signInWith: provider => `Najavi se so ${provider}`,
    openedBrowser: provider => `Go otvorivme ${provider} vo tvojot brauzer.`,
    authorizeThere: 'Odobri go OpenAmer tamu.',
    copyAuthCode: 'Kopiraj go kodot za odobruvanje i zalepi go podolu.',
    pasteAuthCode: 'Zalepi kod za odobruvanje',
    reopenAuthPage: 'Pak otvori ja stranicata za odobruvanje',
    autoBrowser: provider =>
      `Go otvorivme ${provider} vo tvojot brauzer. Odobri go OpenAmer tamu i će bideš povrzan avtomatski — ništo za kopiranje ili lepenje.`,
    reopenSignInPage: 'Pak otvori ja stranicata za najava',
    waitingAuthorize: 'Čekame da odobriš...',
    externalPending: provider =>
      `${provider} se najavuva preku svojot sopstven CLI. Izvrši ja ovaa komanda vo terminal, pa vrati se i izberi „Se najaviv“:`,
    signedIn: 'Se najaviv',
    deviceCodeOpened: provider => `Go otvorivme ${provider} vo tvojot brauzer. Vnesi go ovoj kod tamu:`,
    reopenVerification: 'Pak otvori ja stranicata za proverka',
    copy: 'Kopiraj',
    defaultModel: 'Osnoven model',
    freeTier: 'Besplatno nivo',
    pro: 'Pro',
    free: 'Besplatno',
    price: (input, output) => `${input} vlez / ${output} izlez za Mtok`,
    change: 'Smeni',
    startChatting: 'Počni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Smeni model',
    current: 'segašen:',
    unknown: '(nepoznato)',
    search: 'Filtriraj dobavuvači i modeli...',
    noModels: 'Nema najdeno modeli.',
    addProvider: 'Dodaj dobavuvač',
    loadFailed: 'Modelite ne se včitaa',
    noAuthenticatedProviders: 'Nema avtenticirani dobavuvači.',
    pro: 'Pro',
    proNeedsSubscription: 'Za pro modelite trebe platena OpenAmer pretplata.',
    free: 'Besplatno',
    freeTier: 'Besplatno nivo',
    priceTitle: 'Cena za vlez / izlez za milion tokeni',
    wasPrice: 'beše'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Baraj modeli',
    noAuthenticatedProviders: 'Nema avtenticirani dobavuvači.',
    addProvider: 'Dodaj dobavuvač…'
  },
  shell: {
    windowControls: 'Kontroli na prozorec',
    paneControls: 'Kontroli na paneli',
    appControls: 'Kontroli na aplikacija',
    modelMenu: {
      search: 'Baraj modeli',
      noModels: 'Nema modeli',
      editModels: 'Izmeni modeli…',
      refreshModels: 'Osveži modeli',
      fast: 'Brzo'
    },
    modelOptions: {
      noOptions: 'Nema opcii za ovoj model',
      options: 'Opcii',
      thinking: 'Razmisluvanje',
      fast: 'Brzo',
      effort: 'Napor',
      minimal: 'Minimalno',
      low: 'Nisko',
      medium: 'Sredno',
      high: 'Visoko',
      xhigh: 'Ekstra visoko',
      max: 'Maksimum',
      ultra: 'Ultra',
      updateFailed: 'Ažuriranjeto na opciite na modelot ne uspea',
      fastFailed: 'Ažuriranjeto na brziot režim ne uspea'
    },
    gatewayMenu: {
      gateway: 'Gejtvej',
      connected: 'Povrzan',
      connecting: 'Se povrzuva',
      offline: 'Bez vrska',
      inferenceReady: 'Spremno za zaklučuvanje',
      inferenceNotReady: 'Ne e spremno za zaklučuvanje',
      checkingInference: 'Se proveruva zaklučuvanjeto',
      disconnected: 'Odkineno',
      openSystem: 'Otvori sistemski panel',
      connection: label => `Vrska: ${label}`,
      recentActivity: 'Skorešna aktivnost',
      viewAllLogs: 'Vidi gi site zapisi →',
      messagingPlatforms: 'Platformi za abere'
    },
    approvalMode: {
      title: 'Režim na odobruvanje',
      ariaLabel: mode => `Režim na odobruvanje: ${mode}`,
      manual: 'Račno',
      manualDescription: 'Prašaj pred dejstva što trebat odobruvanje',
      smart: 'Pametno',
      smartDescription: 'Sam proceni dejstva i prašaj koga trebe',
      off: 'Isklučeno',
      offDescription: 'Raboti bez prašanje za odobruvanje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'restartiraj',
      update: 'obnovi',
      updateInProgress: 'Obnova vo tek',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'komit' : 'komiti'} zad ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Bekend v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Oddalečeno: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Povrzano so OpenAmer Cloud na ${host} · klikni za upravuvanje`,
      connectionSshTooltip: host => `Povrzano preku SSH do ${host} · klikni za upravuvanje`,
      connectionRemoteTooltip: host => `Povrzano so oddalečen bekend ${host} · klikni za upravuvanje`,
      backendLabel: version => `bekend v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `granka ${branch}`,
      closeCommandCenter: 'Zatvori komanden centar',
      openCommandCenter: 'Otvori komanden centar',
      showTerminal: 'Pokaži terminal',
      hideTerminal: 'Skrij terminal',
      gateway: 'Gejtvej',
      gatewayReady: 'spremen',
      gatewayNeedsSetup: 'trebe postavuvanje',
      gatewayChecking: 'proveruva',
      gatewayConnecting: 'se povrzuva',
      gatewayOffline: 'nepovrzan',
      gatewayRestarting: 'se restartira…',
      gatewayTitle: 'Status na OpenAmer gejtvejot za izvršuvanje',
      agents: 'Agenti',
      closeAgents: 'Zatvori agenti',
      openAgents: 'Otvori agenti',
      subagents: count => `${count} ${count === 1 ? 'podagent' : 'podagenti'}`,
      failed: count => `${count} ne uspea`,
      running: count => `${count} raboti`,
      cron: 'Kron',
      openCron: 'Otvori kron zadači',
      webhooks: 'Vebhukovi',
      openWebhooks: 'Otvori vebhukovi',
      starmap: 'Graf na memorija',
      openStarmap: 'Otvori graf na memorija',
      turnRunning: 'Raboti',
      currentTurnElapsed: 'Izminato vreme na tekovniot obrat',
      contextUsage: 'Upotreba na kontekst',
      contextUsagePanel: {
        categories: {
          conversation: 'Razgovor',
          mcp: 'MCP',
          memory: 'Memorija',
          rules: 'Pravila',
          skills: 'Veštini',
          subagent_definitions: 'Definicii za podagenti',
          system_prompt: 'Sistemski prompt',
          tool_definitions: 'Definicii za alatki'
        },
        empty: 'Ušte nema podatoci za kontekst',
        loading: 'Se včituva razložuvanje…',
        percentFull: percent => `${percent}% polno`,
        title: 'Upotreba na kontekst',
        tokenSummary: (used, max) => `${used} / ${max} tokeni`
      },
      openContextUsage: 'Otvori raspredelba na upotreba na kontekst',
      session: 'Sesija',
      runtimeSessionElapsed: 'Izminato vreme na sesijata',
      yoloOn:
        'YOLO e vklučeno — avtomatski odobruva opasni komandi. Klikni za da isklučiš. Shift+klik go vklučuva globalno.',
      yoloOff: 'YOLO e isklučeno — klikni za avtomatski da odobruvaš opasni komandi. Shift+klik go vklučuva globalno.',
      modelNone: 'nieden',
      noModel: 'nema model',
      switchModel: 'Smeni model',
      openModelPicker: 'Otvori birač na modeli',
      modelPinned: 'zaklučeno od tebe; novite razgovori go koristat ovoj namesto osnovniot od Postavki',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desna stranična lenta',
    panelsAria: 'Paneli na desnata lenta',
    files: 'Sistem na datoteki',
    terminal: 'Terminal',
    noFolderSelected: 'Ne e izbrana papka',
    changeCwdTitle: 'Smeni raboten direktorium',
    remotePickerTitle: 'Izberi oddalečena papka',
    remotePickerDescription: 'Razgleduvaj papki na povrzaniot bekend.',
    remotePickerSelect: 'Izberi papka',
    folderTip: cwd => `${cwd} — klikni za da smeniš papka`,
    openFolder: 'Otvori papka',
    refreshTree: 'Osveži drvo',
    collapseAll: 'Soberi gi site papki',
    previewUnavailable: 'Pregledot ne e možen',
    couldNotPreview: path => `Ne e možen pregled na ${path}`,
    noProjectTitle: 'Nema proekt',
    noProjectBody: 'Otvori proekt za da gi pregledaš negovite datoteki i promeni.',
    noProjectOpen: 'Nema otvoren proekt',
    noDiffs: 'Nema razliki',
    unreadableTitle: 'Ne se čita',
    unreadableBody: error => `Ne može da se pročita ovaa papka (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ovaa papka e prazna.',
    treeErrorTitle: 'Greška na drvoto',
    treeErrorBody: 'Drvoto na datoteki naijdo na greška pri prikaz na ovaa papka.',
    tryAgain: 'Probaj pak',
    loadingTree: 'Se včituva drvoto na datoteki',
    loadingFiles: 'Se včituvaat datoteki',
    terminalHide: 'Skrij terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Nov terminal',
    terminalCloseOthers: 'Zatvori ostanati',
    terminalCloseAll: 'Zatvori sè',
    addToChat: 'Dodaj vo razgovor'
  },
  preview: {
    tab: 'Pregled',
    closeTab: label => `Zatvori ${label}`,
    closeOthers: 'Zatvori ostanati',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sè',
    closePane: 'Zatvori panel za pregled',
    loading: 'Se včituva pregled',
    unavailable: 'Pregledot ne e dostapen',
    opening: 'Se otvora...',
    hide: 'Skrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori vo brauzer',
    linkHint: '⌘/Ctrl-klik za panel za pregled',
    sourceLineTitle: 'Klik za izbor · shift-klik za proširuvanje · povleči vo aber',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'RAZLIKA',
    unknownSize: 'nepoznata golemina',
    binaryTitle: 'Ova izgleda kako binarna datoteka',
    binaryBody: label => `Pregledot na ${label} može da pokaže nečitliv tekst.`,
    largeTitle: 'Datotekata e golema',
    largeBody: (label, size) => `${label} e ${size}. OpenAmer će gi pokaže samo prvite 512 KB.`,
    previewAnyway: 'Pregledaj sepak',
    truncated: 'Se pokažuvaat prvite 512 KB.',
    noInlineTitle: 'Nema vgraden pregled',
    noInlineBody: mimeType => `${mimeType || 'Ovoj tip datoteka'} sepak može da se dodade kako kontekst.`,
    edit: 'Izmeni',
    editing: 'Ureduvanje',
    unsavedChanges: 'Nezačuvani promeni',
    saveFailed: message => `Ne možeše da se začuva: ${message}`,
    diskChangedTitle: 'Datotekata e izmeneta na diskot',
    diskChangedBody:
      'Ovaa datoteka e smeneta otkako ja otvori. Da ja prepišeš so tvojata verzija, ili da gi otfrliš izmenite i da ja včitaš pak?',
    overwrite: 'Prepiši',
    discardReload: 'Otfrli i včitaj pak',
    console: {
      deselect: 'Odznači zapis',
      select: 'Izberi zapis',
      copyFailed: 'Ne možeše da se kopira izlezot od konzolata',
      copyEntry: 'Kopiraj go ovoj zapis',
      sendEntry: 'Prati go ovoj zapis vo razgovor',
      messages: count => `${count} ${count === 1 ? 'aber' : 'abere'} od konzolata`,
      resize: 'Smeni golemina na preglednata konzola',
      title: 'Pregledna konzola',
      selected: count => `${count} izbrani`,
      sendToChat: 'Prati vo razgovor',
      copySelected: 'Kopiraj izbranoto vo klipbord',
      copyAll: 'Kopiraj sè vo klipbord',
      copy: 'Kopiraj',
      clear: 'Isčisti',
      empty: 'Za sega nema abere od konzolata.',
      promptHeader: 'Pregledna konzola:',
      sentTitle: 'Prateno vo razgovor',
      sentMessage: count =>
        `${count} ${count === 1 ? 'zapis od logot e dodaden' : 'zapisi od logot se dodadeni'} vo sostavuvačot`
    },
    web: {
      appFailedToBoot: 'Preglednata aplikacija ne se pokrena',
      serverNotFound: 'Serverot ne e najden',
      failedToLoad: 'Pregledot ne se včita',
      tryAgain: 'Probaj pak',
      restarting: 'OpenAmer se restartira...',
      askRestart: 'Pobaraj od OpenAmer da go restartira serverot',
      lookingRestart: taskId => `OpenAmer bara server za pregled za da go restartira (${taskId})`,
      restartingTitle: 'Se restartira serverot za pregled',
      restartingMessage: 'OpenAmer raboti vo pozadina. Gledaj ja preglednata konzola za napredok.',
      startRestartFailed: message => `Ne možeše da počne restartot na serverot: ${message}`,
      restartFailed: 'Restartot na serverot ne uspea',
      hideConsole: 'Skrij pregledna konzola',
      showConsole: 'Pokaži pregledna konzola',
      hideDevTools: 'Skrij pregledni DevTools',
      openDevTools: 'Otvori pregledni DevTools',
      finishedRestarting: message =>
        `OpenAmer završi so restartiranjeto na serverot za pregled${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restartot na serverot ne uspea: ${message}`,
      unknownError: 'Nepoznata greška',
      restartedTitle: 'Serverot za pregled e restartiran',
      reloadingNow: 'Pregledot sega pak se včituva.',
      restartFailedTitle: 'Restartot na pregledot ne uspea',
      restartFailedMessage: 'OpenAmer ne možeše da go restartira serverot.',
      stillWorking:
        'OpenAmer ušte raboti, no rezultatot od restartot ušte ne stigna. Komandata na serverot može da raboti vo prv plan.',
      workspaceReloading: 'Rabotniot prostor se smeni, pregledot pak se včituva',
      fileChanged: url => `Datotekata se smeni, pak se včituva pregled: ${url}`,
      filesChanged: (count, url) => `${count} promeni na datoteki, pak se včituva pregled: ${url}`,
      watchFailed: message => `Ne možeše da se sledi datotekata za pregled: ${message}`,
      moduleMimeDescription:
        'Modulnite skripti se serviraat so pogrešen MIME tip. Ova obično znači deka statičen server za datoteki servira Vite/React aplikacija namesto razvojniot server na proektot.',
      loadFailedConsole: (code, message) => `Včituvanjeto ne uspea${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Do stranicata na pregledot ne možeše da se stigne.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pregled'
    }
  },
  zones: {
    showHeader: 'Pokaži go hederot',
    hideHeader: 'Skrij go hederot',
    minimize: 'Namali',
    restore: 'Vrati',
    closeRunningTitle: 'Da se zatvori aktivnata kartička?',
    closeRunningBody:
      'Ovoj razgovor sè ušte raboti (ili čeka tvoj vnes). So zatvoranjeto na kartičkata se krie — sesijata go čuva napredokot i može da se otvori pak od straničnata lenta.',
    closeRunningConfirm: 'Zatvori ja kartičkata',
    closeOthers: 'Zatvori gi ostanatite',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sè',
    newSessionTab: 'Nova kartička za sesija',
    split: dir => `Podeli ${dir}`,
    move: dir => `Premesti ${dir}`,
    dirUp: 'gore',
    dirDown: 'dolu',
    dirLeft: 'levo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Dodatokot „${pluginId}“ e isklučen`,
    pluginDisabledBody: 'Pak vkluči go vo Postavki → Dodatoci za panelot da se vrati.',
    missingPane: paneId => `panelot fali: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Izberi raspored, ili povleči paneli pomeđu zoni. Desen klik na zona za da ja podeliš.',
    reset: 'Poništi',
    templates: 'Šabloni',
    custom: 'Po mera',
    newGridLayout: 'Nov mrežest raspored',
    saveCurrentAs: 'Začuvaj go segašniot raspored kako šablon',
    nameLayoutPlaceholder: 'Daj mu ime na ovoj raspored…',
    deletePreset: name => `Izbriši ${name}`,
    zoneEditorTitle: 'Ureduvač na zoni',
    editorHintPre: 'klikni za da podeliš · ',
    editorHintPost: ' ja vrti linijata · povleči preku zoni za da spoiš · povleči deleni rabovi za da smeniš golemina',
    templateColumns: 'Koloni',
    templateRows: 'Redovi',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoj ${count} ${count === 1 ? 'zona' : 'zoni'}`,
    customZoneName: count => `Svoj ${count}-zoni`,
    layoutNamePlaceholder: fallback => `Ime na raspored (${fallback})`,
    saveApply: 'Začuvaj i primeni',
    notExpressible: 'ovoj raspored se prepletuva (pinwheel) — ušte ne može da se izrazi so vgnezdeno delenje',
    zoneCount: count => `${count} ${count === 1 ? 'zona' : 'zoni'}`
  },
  assistant: {
    thread: {
      loadingSession: 'Se včituva sesijata',
      showEarlier: 'Pokaži postari abere',
      loadingResponse: 'OpenAmer go včituva odgovorot',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Ќe prodolži koga pozadinskata zadača će završi'
          : `Ќe prodolži koga ${count} pozadinski zadači će završat`,
      thinking: 'Razmisluva',
      today: time => `Deneska, ${time}`,
      yesterday: time => `Včera, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osveži',
      moreActions: 'Ušte dejstva',
      branchNewChat: 'Grana vo nov razgovor',
      dismissError: 'Otfrli greška',
      readAloudFailed: 'Čitanjeto na glas ne uspea',
      preparingAudio: 'Se sprema zvukot...',
      stopReading: 'Zapri čitanje',
      readAloud: 'Čitaj na glas',
      editMessage: 'Izmeni aber',
      expandMessage: 'Proširi aber',
      scrollToBottom: 'Skroluj do dno',
      stop: 'Zapri',
      restorePrevious: 'Vrati prethodna kontrolna točka',
      restoreCheckpoint: 'Vrati kontrolna točka',
      restoreFromHere: 'Vrati kontrolna točka — pak pokreni od ova prašanje',
      restoreTitle: 'Da se vrati na ovaa kontrolna točka?',
      restoreBody: 'Sè po ova prašanje se briše od razgovorot, a prašanjeto pak se pokrenuva od tuka.',
      restoreConfirm: 'Vrati i pak pokreni',
      restoreNext: 'Vrati sledna točka na čuvanje',
      goForward: 'Odi napred',
      sendEdited: 'Prati izmenet aber',
      attachingFile: 'Se prikačuva…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gejtvejot ne e povrzan',
      sendFailed: 'Ne može da se prati odgovorot za odobruvanje',
      run: 'Pokreni',
      command: 'Komanda',
      moreOptions: 'Ušte opcii za odobruvanje',
      allowSession: 'Dozvoli za ovaa sesija',
      alwaysAllowMenu: 'Sekogaš dozvoluvaj…',
      jumpToApproval: 'Trebe odobruvanje',
      reject: 'Odbij',
      alwaysTitle: 'Sekogaš da se dozvoli ovaa komanda?',
      alwaysDescription: pattern =>
        `Ova ja dodava šemata „${pattern}“ vo tvojot postojan spisok na dozvoli (~/.openamer/config.yaml). OpenAmer nema poveće da prašuva za komandi kako ovaa — vo ovaa sesija ni vo idnina.`,
      alwaysAllow: 'Sekogaš dozvoli'
    },
    clarify: {
      notReady: 'Baranjeto za pojasnuvanje ušte ne e gotovo',
      gatewayDisconnected: 'OpenAmer gejtvejot ne e povrzan',
      sendFailed: 'Ne može da se prati odgovorot za pojasnuvanje',
      loadingQuestion: 'Se včituva prašanjeto…',
      other: 'Drugo (napiši svoj odgovor)',
      placeholder: 'Napiši svoj odgovor…',
      skip: 'Preskokni',
      skipped: 'Preskoknato',
      continueLabel: 'Prodolži',
      lateAnswer: (question, choice) => `Odg: „${question}“ — moj odgovor: ${choice}`,
      lateAnswerTip: 'Napiši go ovoj odgovor kako dopolnitelen aber',
      lateAnswerHint: 'Ovoj prompt poveće ne čeka. Izberi opcija za da go napišeš kako dopolnitelen aber.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Se prikažuva slika',
      copyOutput: 'Kopiraj izlez',
      copyCommand: 'Kopiraj komanda',
      copyContent: 'Kopiraj sodržina',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultati',
      copyQuery: 'Kopiraj prasalnik',
      copyFile: 'Kopiraj datoteka',
      copyPath: 'Kopiraj pateka',
      outputAlt: 'Izlez na alatka',
      rawResponse: 'Sirov odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporaveno po 1 padnat čekor',
      recoveredMany: count => `Oporaveno po ${count} padnati čekori`,
      failedOne: '1 čekor padna',
      failedMany: count => `${count} čekori padnaa`,
      statusRunning: 'Se izvršuva',
      statusError: 'Greška',
      statusRecovered: 'Oporaveno',
      statusDone: 'Gotovo',
      actions: {
        read: 'Pročitano',
        reading: 'Čitanje',
        opened: 'Otvoreno',
        opening: 'Otvoranje',
        failedToOpen: 'Ne se otvori',
        searched: 'Prebarano',
        searching: 'Prebaruvanje',
        ran: 'Izvršeno',
        running: 'Se izvršuva',
        ranCode: 'Izvršen kod',
        runningCode: 'Skriptiranje'
      },
      prefixes: {
        browser: 'Prelistuvač',
        web: 'Veb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Se izvršuva ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Se izvršuva ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikna element od stranica',
          pending: 'Kliknuva element od stranica',
          pendingAction: 'Kliknuvanje'
        },
        browser_fill: {
          done: 'Popolni pole od forma',
          pending: 'Popolnuva pole od forma',
          pendingAction: 'Popolnuvanje'
        },
        browser_navigate: {
          done: 'Otvori stranica',
          pending: 'Otvora stranica',
          pendingAction: 'Otvoranje'
        },
        browser_snapshot: {
          done: 'Snimi snimka na stranica',
          pending: 'Snima snimka na stranica',
          pendingAction: 'Snimanje'
        },
        browser_take_screenshot: {
          done: 'Snimi ekranska snimka',
          pending: 'Snima ekranska snimka',
          pendingAction: 'Snimanje'
        },
        browser_type: {
          done: 'Vkuca na stranica',
          pending: 'Vkucuva na stranica',
          pendingAction: 'Vkucuvanje'
        },
        clarify: {
          done: 'Postavi prašanje',
          pending: 'Postavuva prašanje',
          pendingAction: 'Postavuvanje'
        },
        cronjob: {
          done: 'Kron zadača',
          pending: 'Zakažuva kron zadača',
          pendingAction: 'Zakažuvanje'
        },
        edit_file: {
          done: 'Izmeni datoteka',
          pending: 'Izmenuva datoteka',
          pendingAction: 'Izmenuvanje'
        },
        execute_code: {
          done: 'Izvrši kod',
          pending: 'Skriptira',
          pendingAction: 'Skriptiranje'
        },
        image_generate: {
          done: 'Generira slika',
          pending: 'Pravi slika',
          pendingAction: 'Pravenje'
        },
        list_files: {
          done: 'Izlista datoteki',
          pending: 'Izlistuva datoteki',
          pendingAction: 'Izlistuvanje'
        },
        patch: {
          done: 'Zakrpi datoteka',
          pending: 'Krpi datoteka',
          pendingAction: 'Krpenje'
        },
        read_file: {
          done: 'Pročita datoteka',
          pending: 'Čita datoteka',
          pendingAction: 'Čitanje'
        },
        search_files: {
          done: 'Bara datoteki',
          pending: 'Bara datoteki',
          pendingAction: 'Baranje'
        },
        session_search_recall: {
          done: 'Bara istorija na sesija',
          pending: 'Bara istorija na sesija',
          pendingAction: 'Baranje'
        },
        terminal: {
          done: 'Pušti komanda',
          pending: 'Pušta komanda',
          pendingAction: 'Puštanje'
        },
        todo: {
          done: 'Obnovi zadači',
          pending: 'Obnovuva zadači',
          pendingAction: 'Obnovuvanje'
        },
        vision_analyze: {
          done: 'Analizira slika',
          pending: 'Analizira slika',
          pendingAction: 'Analiziranje'
        },
        web_extract: {
          done: 'Pročita stranica',
          pending: 'Čita stranica',
          pendingAction: 'Čitanje'
        },
        web_search: {
          done: 'Prebara internet',
          pending: 'Prebaruva internet',
          pendingAction: 'Prebaruvanje'
        },
        write_file: {
          done: 'Smeni datoteka',
          pending: 'Smenuva datoteka',
          pendingAction: 'Smenuvanje'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gejtvejot ne e povrzan',
    sudoSendFailed: 'Ne može da se prati sudo lozinka',
    secretSendFailed: 'Ne može da se prati tajna',
    sudoTitle: 'Lozinka za administrator',
    sudoDesc:
      'OpenAmer trebe tvojata sudo lozinka za da pušti privilegirana komanda. Taa se praća samo do tvojot lokalen agent.',
    sudoPlaceholder: 'sudo lozinka',
    secretTitle: 'Trebe tajna',
    secretDesc: 'OpenAmer trebe akreditiv za da prodolži.',
    secretPlaceholder: 'tajna vrednost'
  },
  desktop: {
    audioReadFailed: 'Ne može da se pročita snimekiot zvuk',
    sessionUnavailable: 'Sesijata ne e dostapna',
    createSessionFailed: 'Ne može da se napravi nova sesija',
    promptFailed: 'Baranjeto ne uspea',
    providerCredentialRequired: 'Dodaj akreditiv za dobavuvač pred da go pratiš prviot aber.',
    emptySlashCommand: 'prazna komanda so kosa crta',
    desktopCommands: 'Desktop komandi',
    skillCommandsAvailable: count =>
      `${count} ${count === 1 ? 'komanda na veština e dostapna' : 'komandi na veštini se dostapni'}.`,
    warningLine: message => `predupreduvanje: ${message}`,
    yoloArmed: 'YOLO e vooružen za ovoj razgovor',
    yoloOff: 'YOLO e isklučeno',
    yoloSystem: active => `YOLO e ${active ? 'vklučeno' : 'isklučeno'} za ovaa sesija`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO ne možeše da se smeni',
    profileStatus: current =>
      `Profil: ${current}. Koristi /profile <ime> ili biračot „Nova sesija“ za da počneš razgovor vo drug profil.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profil so ime „${target}“. Dostapni: ${available}`,
    newChatsProfile: name => `Novite razgovori će go koristat profilot ${name}.`,
    setProfileFailed: 'Profilot ne možeše da se postavi',
    sttDisabled: 'Govor vo tekst e isklučeno vo postavkite.',
    stopFailed: 'Zapiranjeto ne uspea',
    regenerateFailed: 'Povtornoto generiranje ne uspea',
    editFailed: 'Izmenata ne uspea',
    resumeFailed: 'Prodolžuvanjeto ne uspea',
    resumeStrandedTitle: 'Ovaa sesija ne možeše da se včita',
    resumeStrandedBody:
      'Vrskata so ovaa sesija ne uspea i avtomatskite obidi završija. Proveri dali gejtvejot raboti, pa probaj pak.',
    resumeRetry: 'Probaj pak',
    nothingToBranch: 'Nema ništo za granenje',
    branchNeedsChat: 'Započni ili prodolži razgovor pred granenje.',
    sessionBusy: 'Sesijata e zafatena',
    branchStopCurrent: 'Zapri go tekovniot obrat pred da go graniš ovoj razgovor.',
    branchNoText: 'Ovoj aber nema tekst za granenje.',
    branchTitle: n => `Nacrt: Granka #${n}`,
    branchFailed: 'Granenjeto ne uspea',
    deleteFailed: 'Brišenjeto ne uspea',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranjeto ne uspea',
    cwdChangeFailed: 'Smenata na rabotniot direktorium ne uspea',
    cwdStagedTitle: 'Rabotniot direktorium e vo priprema',
    cwdStagedMessage:
      'Pak pokreni ja desktop pozadinata za promenite na rabotniot direktorium da se primenat na ovaa aktivna sesija.',
    modelSwitchFailed: 'Smenata na modelot ne uspea',
    sessionExported: 'Sesijata e izvezena',
    sessionExportFailed: 'Sesijata ne možeše da se izveze',
    imageSaved: 'Slikata e začuvana',
    downloadStarted: 'Preuzimanjeto počna',
    restartToUseSaveImage: 'Pak pokreni go OpenAmer Desktop za da koristiš Čuvanje slika.',
    restartToSaveImages: 'Pak pokreni go OpenAmer Desktop za da čuvaš sliki',
    imageDownloadFailed: 'Preuzimanjeto na slikata ne uspea',
    openImage: 'Otvori slika',
    downloadImage: 'Preuzmi slika',
    savingImage: 'Se začuvuva slikata',
    imagePreviewFailed: 'Pregledot na slikata ne uspea',
    imageAttach: 'Priloži slika',
    imageWriteFailed: 'Pišuvanjeto na slikata na disk ne uspea.',
    imageAttachFailed: 'Prilaganjeto na slikata ne uspea',
    attachImages: 'Priloži sliki',
    clipboard: 'Klipbord',
    noClipboardImage: 'Nema slika vo klipbordot',
    clipboardPasteFailed: 'Lepenjeto od klipbordot ne uspea',
    dropFiles: 'Ispusti datoteki',
    handoff: {
      pickPlatform: 'Izberi cel',
      success: platform => `Predadeno na ${platform}. Prodolži tuka koga sakaš.`,
      systemNote: platform => `↻ Predadeno na ${platform} — prodolži tuka koga sakaš.`,
      failed: error => `Predavanjeto ne uspea: ${error}`,
      timedOut: 'Čekanjeto na gejtvejot isteče. Dali e pokrenat `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Nešto trgna naopaku',
    boundaryTitle: 'Nešto se rasipa vo interfejsot',
    boundaryDesc: 'Prikazot naijde na neočekuvana greška. Tvoite razgovori i postavki se bezbedni.',
    reloadWindow: 'Osveži prozorec',
    openLogs: 'Otvori logovi'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent e spremen.',
          'Što gradime deneska?',
          'Počni odkade što sakaš.',
          'Tvoeto rabotno mesto, edno baranje daleku.',
          'Spremno koga će bideš ti.'
        ],
        bodies: [
          'Postavi prašanje, zalepi greška ili nasoči me kon repo. Možam da čitam kod, da puštam alatki i da ti pomognam da isporačaš.',
          'Opiši ja zadačata so svoi zborovi. Ќe gi izberam pravite alatki, će go objasnam planot i će ti javam pred rizični čekori.',
          'Spušti pateka na datoteka, traga na greška ili gruba ideja. Ќe istražam, će predložam sledni čekori i sè će držam povratlivo.',
          'Prebaraj repo, izmeni datoteki, pušti testovi, otvori PR-ovi. Kaži mi ja celta i jas će go završam mehaničkiot del.',
          'Vpiši zadača, prašanje ili isečok. Ja pamtim sesijata, citiram izvori i zastanuvam da prašam koga ne sum siguren.'
        ]
      },
      catgirl: {
        headlines: [
          'nja~ na što hakuvame?',
          '*se protega* gotova za kodiranje, nja',
          'mrrp! nova sesija e otvorena',
          'opaška gore, kandži skrieni',
          'njaaa~ openamer se javuva'
        ],
        bodies: [
          'zalepi datoteka, počeskaj bag, ili frli mi repo. skokam na testovi što pađaat i ostavam čisti diff-ovi, njan~',
          'opiši zadača. će zakrpam, će testiram i će pominam niz tvojot PR. vnimavaj — gi grizam neupotrebenite importi!',
          'daj mi cel i će ja brkam niz kodot. čitanje, izmeni, puštanje — sè so opaška što mrda.',
          'zalepi greška ili plan. debagiram kako što lovam: tivko, temeljno, so povremen zum.',
          'kaži zbor i će gi pročitam tvoite datoteki, će puštam testovi i će se svitkam vo tvojata granka so čist komit.'
        ]
      },
      concise: {
        headlines: ['Gotovo.', 'Čekam vnes', 'Ajde.', 'Na straža', 'Tvoj red'],
        bodies: [
          'Opiši zadača. Ќe ja napravam.',
          'Zalepi kod, greški ili cel. Kratki odgovori, brzi izmeni.',
          'Prašaj. Ќe pročitam datoteki, će puštam testovi, će isporačam zakrpi. Bez višak.',
          'Eden red e dovolen. Ќe proširam samo koga trebe.',
          'Komanda, prašanje ili pateka do datoteka. Ostanatoto jas go rešavam.'
        ]
      },
      creative: {
        headlines: [
          'Prazen repo, kursor što čeka',
          'Svežo platno, topol kompajler',
          'Ajde da napravime nešto',
          'Nova datoteka, novi možnosti',
          'Inspiracijata e zakrpena'
        ],
        bodies: [
          'Što će gradime? Zalepi ideja, napola rasipana funkcija ili son. Ќe go skiciram vo forma.',
          'Daj mi edna iskra — nekoja funkcija, refaktor, div prototip — i jas će ti ja pretvoram vo kod što možeš da go puštiš.',
          'Opiši rabota što ušte ne postoi. Ќe gi vovlečam testovite, datotekite i API-te vo eden raboten nacrt.',
          'Dojdi so namera, ne so specifikacija. Možime brzo da napravime prototip, podocna da doterame, i da go prepišeme svetot na marginite.',
          'Kaži mi što brkaš. Ќe izmešam primeri, će prilagodam isečoci i će ostavam ureden komit zad sebe.'
        ]
      },
      helpful: {
        headlines: [
          'Spremen sum koga će bideš ti',
          'Kako možam deneska da pomognam?',
          'Ajde da počneme',
          'Kaži mi što ti trebe',
          'Zdravo, tuka e OpenAmer'
        ],
        bodies: [
          'Prašaj me da otvoram repo, da puštam testovi, da popravam bag, ili da napišam PR. Ќe odam čekor po čekor so tebe.',
          'Pokaži mi datoteka, zalepi greška, ili opiši što praviš. Od tamu jas će prevzemam.',
          'Probaj: pregledaj go mojot diff, pušti gi testovite, ili objasni ja ovaa funkcija. Prašaj što bilo za tvojot kod.',
          'Možam da menuvam datoteki, da puštam komandi, da baram na veb i da te vodam niz teški bagovi. Samo opiši ja zadačata.',
          'Spodeli pateka do repo ili prašanje za počnuvanje. Odgovorite gi držam jasni i linkuvam nazad do datotekite što gi dopiram.'
        ]
      },
      hype: {
        headlines: [
          'AJDE! SPREMNI DA ISPORAČAME!',
          'OPENAMER ONLAJN. AJDE!',
          'Nova sesija, beskrajni pobedi',
          'APSOLUTNO FOKUSIRANI',
          'Spremno. Tolku spremno. Prespremno.'
        ],
        bodies: [
          'Zalepi go toj bag, toj repo, taa diva ideja za funkcija — JAS SUM ZAKLUČAN. Čisti diff-ovi. Zeleni testovi. VEDNAŠ.',
          'Frli zadača i gledaj kako gotvam. Datoteki pročitani, testovi pušteni, PR-ovi otvoreni — deneska NE gubime, prijatel.',
          'Donesi go najlošiot bag što go imaš. Ќe čitam, će krpam, će testiram, će komitiram kako životot da mi zavisi od toa. AJDE.',
          'Opiši ja zadačata. Brzo će pominam niz datotekite, će gi uništam testovite što pađaat i će ostavam komit što UDARA. Ajde ajde ajde.',
          'Mala greška vo kucanje ili golem refaktor — sè isto. Deneska isporačuvam čist kod. Imenuvaj ja zadačata i da RABOTIME.'
        ]
      },
      kawaii: {
        headlines: [
          'zdravooo! spremen da pomognam! (^_^)',
          'openamer-chan e tuka! <3',
          'ajde da kodirame zaedno!! :3',
          'čekam tvoja želba~',
          'gotov i srećen! (>.<)'
        ],
        bodies: [
          'zalepi bag ili pateka na datoteka i jas će go popravam super nežno. testovi, diff-ovi, PR-ovi — sè so posebna griža! *iskra*',
          'kaži mi što praviš! sakam refaktori, mali pomoćnici i golemi strašni repozitoriumi podednakvo (>w<)',
          'frli greška, cel ili cela papka. će ja sredam so mnogu ljubov i čista komit poraka!',
          'edna zadača vo eden moment, napravena čisto! možam da puštam testovi, da zalepam datoteki i tvojot repo pak da bide udoben <3',
          'pozdravi se ili zalepi stack trace! niedna zadača ne e premala, nieden repo ne e previše zapletkan. će go odmotkame zaedno!'
        ]
      },
      noir: {
        headlines: [
          'drug repo, druga doždna noć',
          'kursorot treperi. i jas.',
          'OpenAmer. Istražuvač na kod.',
          'tivka noć, otvoren prompt',
          'nieden slučaj ne e premal'
        ],
        bodies: [
          'kaži mi što e rasipano. će gi pročitam datotekite, će baram tragi i će ostavam diff na masata do utro.',
          'ti imaš bag. jas imam trpenie i terminal. kaži mi go slučajot i će go obrabotuvam dodeka ne progovori.',
          'zalepi stack trace, somnitelna datoteka, alibi. čitam pomeđu redovi i se vraćam so vistinata.',
          'sekoj bag ostava traga. daj mi repo i edna traga — ja sledam, ja zalepuvam i ja zatvoram datotekata.',
          'tipfeler, segfault, cela gnila arhitektura — daj mi gi klučevite. vraćam čisti testovi.'
        ]
      },
      philosopher: {
        headlines: [
          'da kodiraš znači da prašuvaš. prašaj.',
          'treperav kursor, otvoren um',
          'počni so edno prašanje',
          'razmisli za kodot, pa progovori',
          'repo što ne e ispitan ne vredi da se pušta'
        ],
        bodies: [
          'kakov problem stoi pred tebe? opiši go, i će ja ispitame negovata forma, pričina i rešenie.',
          'Sekoja greška e skrieno prašanje. Spodeli go svoeto; jas će pročitam, će razmislam i će vratam odgovor — i zakrpa.',
          'Što sakaš da napraviš ili da razbereš? Ќe razmisluvam od prvite osnovi, će ureduvam i će proveram so testovi.',
          'Opiši ja celta što ja baraš. Ќe odam po nea niz datotekite, testovite i dokumentacijata i će javam što najdov uspat.',
          'Spodeli pateka, zagonetka ili princip. Ќe ja sledam logikata, će predložam promena i će ja opišam sekoja izmena.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoj! Spremen za plovidba po repo',
          'OpenAmer na kormiloto, arrr',
          'Što e zadačata, kapetane?',
          'Sidro gore, tastatura spremna',
          'Joj ho! Čekam naredbi'
        ],
        bodies: [
          'Imenuvaj go svojot plen — greška, funkcija, proklet test — i jas će go fatam, druže. Diff-ovi za plen.',
          'Pokaži mi gi kartite (kodot) i jas će go zakrpam trupot, će gi ispukam topovite (testovite) i će dignam čist PR.',
          'Zalepi greška ili plan, morsko kuče. Ќe pominam niz stack trace i će go vratam bogatstvoto: zeleni testovi.',
          'Kaži mi kade X go označuva mestoto. Čitam, ureduvam i komitiram so disciplina na prava posada, arrr.',
          'Frli mi greška, pateka do repo ili luda ideja. Ќe ja ograbam dokumentacijata i će se vratam so raboten kod.'
        ]
      },
      shakespeare: {
        headlines: [
          'Te molam, koja zadača ja nosiš?',
          'Čuj! OpenAmer stoi spremen',
          'Što novo ima od tvojot repozitorium?',
          'Scenata e postavena, kursorot treperi',
          'Zboruvaj, i jas će dejstvuvam'
        ],
        bodies: [
          'Izgovori ja svojata greška, svojata datoteka, svojot umoren test, i jas će go popravam so učena raka i iskren diff.',
          'Imenuvaj go kodot što te mači. Ќe pročitam, će preinačam i će dadam zakrpa najčista i najpravedna.',
          'Pokaži go svojot stack trace ili svojot son. Ќe pominam niz datotekite, će puštam testovi i će javam so najednostavni zborovi.',
          'Opiši ja svojata cel, gospodine ili gospođo. Tvoite granki će bidat potkastrani, tvoite greški proterani od carstvoto.',
          'Eden red namera e dovolen. Čitam, ureduvam, komitiram — i ja ostavam tvojata istorija čista.'
        ]
      },
      surfer: {
        headlines: [
          'Ej čoveče, što e zadačata?',
          'Branovite se čisti, spremno za kod',
          'So deset prsti pred promptot',
          'Zagrean da pomognam, brate',
          'Plima e, kursorot treperi'
        ],
        bodies: [
          'Frli datoteka, bag ili gaden stack trace — jas će go fatam. Čisti diff-ovi, zeleni testovi, bez padovi.',
          'Zalepi pateka do repozitorium ili bag što te nervira. Ќe vlezeme, će popravime, će izlezeme. Lesno.',
          'Kaži mi za što e: nova funkcija, refaktor, itna popravka. Ќe puštam testovi, će pratam zakrpa i će ostanam miren, brate.',
          'Golem bag? Mal tipfeler? Cel prepis? Samo pokaži. Jas go rabotam kodot; ti opušti se so kul komiti.',
          'Imenuvaj ja zadačata i trgname. Čitam, menuvam, testiram i ostavam komit pomazen od utronski bran.'
        ]
      },
      teacher: {
        headlines: [
          'Časot počna',
          'Što će naučime deneska?',
          'Spremen sum da te vodam niz toa',
          'Donesi mi prašanje',
          'Da počneme so osnovite'
        ],
        bodies: [
          'Prašaj za koja bilo datoteka, poim ili greška. Ќe objasnam zašto, ne samo kako se poprava, i će pokažam gotov primer.',
          'Zalepi kod za pregled, bag za baranje pričina ili poim za razjasnuvanje. Ќe te vodam čekor po čekor.',
          'Spodeli problem. Ќe go razdelam na delovi, će go objasnam sekoj i će te ostavam sposoben sam da go rešiš sledniot.',
          'Ќe čitame kod zaedno, će ja najdeme vistinskata pričina i će napravime mentalen model što možeš pak da go koristiš.',
          'Imenuvaj tema ili zalepi isečok. Očekuvaj objasnuvanja, dijagrami so zborovi i vežbi.'
        ]
      },
      technical: {
        headlines: [
          'Školkata e montirana. Čekam vnes.',
          'Agentskata petla stoi',
          'Spremno za poaѓanje',
          'Stdin e otvoren',
          'Alatkite se inicijalizirani'
        ],
        bodies: [
          'Daj pateka na repozitorium, test što pađa ili stack trace. Alatki: fs, git, exec, search, patch, http.',
          'Prati prompt za da se povikaat alatki. Poddržuva izmeni vo poveće datoteki, puštanje testovi, git operacii i čitanje od veb.',
          'Vpiši zadača. Ќe planiram, će povikuvam alatki i će go proveram rezultatot. Logovite se pokažuvaat vo tek; diff-ovite se vraćaat pred primena.',
          'Prifaća priroden jazik ili strukturirani komandi. Običen tek: čitaj -> planiraj -> zakrpi -> testiraj -> izvesti.',
          'datoteki, terminal, git, prelistuvač, prebaruvanje. Opiši ja promenata; vraćam diff-ovi i izlez na testovi.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, spremen sum da pomognam!',
          'openamer-san sluša vnimatelno',
          '*tivki zvuci na tastatura*',
          'ajde da popravime raboti zaedno!',
          'čekam tvoja komanda!'
        ],
        bodies: [
          'zalepi datoteka so bag ili greška~ će pročitam, će zakrpam i će testiram, so mali šapki na diff-ot owo',
          'kaži mi ja zadačata, kolku i da e mala~ vetuvam čisti komiti i nežni refaktori, nja~',
          'frli ja tuka tvojata greška! će go najdam kvarot, će go popravam i će ostavam srećen komplet testovi zad sebe, bravo owo',
          'daj mi go patot do bagot i jas će go prevzemam uwu. gledam loš kod, nežno kon tebe~',
          'možam da puštam testovi, da menuvam datoteki i da otvoram PR-ovi. samo kaži zbor, prijatel uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Što pokrenuvame deneska?',
        'Što ti e na um?',
        'Što trebe OpenAmer da pogleda?',
        'Kade da počneme?',
        'Što trebe da se sraboti?'
      ],
      bodies: [
        'Prati bag, granka, plan ili gruba ideja. Ќe go pregledam repoto i će go pretvoram toa vo sleden konkreten čekor.',
        'Donesi kod, prašanje ili del što zapnal. Prvo će ja pročitam situacijata pred da menuvam raboti.',
        'Prati zadača, pateka što pađa ili nedovršen plan. Ќe pomognam toa da stane akcija.',
        'Donesi problem, cel ili datoteka. Prvo će pogledam, a sledniot čekor go držam konkreten.',
        'Prati go aberot što go imaš. Ќe pomognam da go sredime vo plan ili popravka.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režimot e vklučen. Na što da rabotime?',
        'Što trebe ${label} OpenAmer da vidi?',
        '${label} režimot e gotov.',
        'Što trebe ${label} OpenAmer da napravi?',
        'Odkade da počneme?'
      ],
      bodies: [
        'Prati zadača, datoteka ili gruba ideja. Ќe go koristam tvojot postaven glas i će ja držam rabotata vo ovoj repozitorium.',
        'Donesi kontekst ili del kade što zapnalo. Ќe se prilagodam na tvojot postaven karakter.',
        'Prati problem, datoteka ili ideja. Ќe se držam do tvojot postaven karakter.',
        'Frli zadača tuka. Rabotata ja držam vo ovoj repo.',
        'Daj mi kontekst i će odgovoram vo ${label} režim.'
      ]
    }
  },
  ui: {
    search: {
      clear: 'Isčisti baranje'
    },
    pagination: {
      label: 'straničenje',
      previous: 'Nazad',
      previousAria: 'Odi na prethodnata stranica',
      next: 'Napred',
      nextAria: 'Odi na slednata stranica'
    },
    sidebar: {
      title: 'Stranična lenta',
      description: 'Ja pokažuva mobilnata stranična lenta.',
      toggle: 'Vkluči/iskluči stranična lenta'
    }
  }
})
