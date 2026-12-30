import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// torbeski — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const torbeski = defineLocale({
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
    saving: 'Čuvam…',
    cancel: 'Otkaži',
    change: 'Promeni',
    choose: 'Izaberi',
    clear: 'Isčisti',
    close: 'Zatvori',
    collapse: 'Skupi',
    confirm: 'Potvrdi',
    connect: 'Povrzi',
    connecting: 'Povrzuva…',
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
    loading: 'Včituva…',
    notSet: 'Ne e postaveno',
    refresh: 'Osveži',
    remove: 'Odstrani',
    replace: 'Zameni',
    retry: 'Pokušaj pak',
    run: 'Pusti',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    tryHint: term => `Pokušaj „${term}“`,
    on: 'Uključeno',
    off: 'Isključeno'
  },
  fileMenu: {
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u File Exploreru',
    revealFileManager: 'Otvori folder',
    revealInSidebar: 'Prikaži u stablu fajlova',
    copyPath: 'Kopiraj putanju',
    copyRelativePath: 'Kopiraj relativnu putanju',
    rename: 'Preimenuj…',
    delete: 'Obriši',
    renameTitle: 'Preimenuj',
    renameLabel: 'Novo ime',
    deleteTitle: name => `Obrisati ${name}?`,
    deleteBody: 'Biće prebačeno u korpu — možete ga vratiti odatle.',
    pathCopied: 'Putanja kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop je spreman',
    desktopBootFailedWithMessage: message => `Desktop boot ne uspel: ${message}`,
    steps: {
      connectingGateway: 'Povezivanje so živim desktop gatewayom',
      loadingSettings: 'Učitavanje OpenAmer podešavanja',
      loadingSessions: 'Učitavanje nedavnih sesija',
      startingDesktopConnection: 'Pokretanje desktop veze',
      startingOpenAmerDesktop: 'Pokretanje OpenAmer Desktopa…'
    },
    errors: {
      backgroundExited: 'Pozadinski proces od OpenAmer je izašo.',
      backgroundExitedDuringStartup: 'Pozadinski proces od OpenAmer je izašo tokom pokretanja.',
      backendStopped: 'Backend je zaustavljen',
      desktopBootFailed: 'Desktop se nije pokrenuo',
      gatewayConnectionLost: 'Izgubljena veza so gatewayom',
      gatewaySignInRequired: 'Potrebno prijavljivanje na gateway',
      ipcBridgeUnavailable: 'Desktop IPC most nije dostupan.'
    },
    failure: {
      title: 'OpenAmer se nije mogel pokrenuti',
      description:
        'Pozadinski gateway nije došo. Probajte jedan od koraka za popravku ispod. Ništo ovde ne briše vaše razgovore ni podešavanja.',
      remoteTitle: 'Potrebno prijavljivanje na udaljeni gateway',
      remoteDescription:
        'Vaša sesija udaljenog gatewaya je istekla. Prijavite se ponovo da se povežete. Ništo ovde ne briše vaše razgovore ni podešavanja.',
      retry: 'Pokušaj opet',
      repairInstall: 'Popravi instalaciju',
      useLocalGateway: 'Koristi lokalni gateway',
      gatewaySettings: 'Podešavanja gatewaya',
      back: 'Nazad',
      openLogs: 'Otvori logove',
      repairHint: 'Popravka ponovo pokreće instaler i može trajati nekoliko minuta na svežoj mašini.',
      remoteSignInHint: signInLabel =>
        `Izlazi iz zapametena daljinska sesija na pretraživač, pa otvara ${signInLabel}. Koristi lokalni gateway za prebacivanje na ugrađen backend.`,
      signOutAndSignIn: 'Odjavi se i prijavi se',
      remoteFailureHint: 'Proveri URL gejteja i prijavu u podešavanjima gejteja, ili prebaci na lokalni gejtej.',
      hideRecentLogs: 'Sakrij skorašnje logove',
      showRecentLogs: 'Prikaži skorašnje logove',
      signedInTitle: 'Prijavljen',
      signedInMessage: 'Ponovo se povezuje so udaljenim gejtejem…',
      signInIncompleteTitle: 'Prijavljivanje nije završeno',
      signInIncompleteMessage: 'Prozor za prijavu se zatvorio pre nego što je autentifikacija završena.',
      signInFailed: 'Prijavljivanje nije uspelo',
      signInToRemoteGateway: 'Prijavi se na udaljeni gejtej',
      signInWithProvider: provider => `Prijavi se so ${provider}`,
      identityProvider: 'tvojim pružaocem identiteta'
    }
  },
  notifications: {
    region: 'Obaveštenja',
    hide: 'Sakrij',
    show: 'Prikaži',
    more: count => `${count} još ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Obriši sve',
    dismiss: 'Odbaci obaveštenje',
    details: 'Detalji',
    copyDetail: 'Kopiraj detalj',
    copyDetailFailed: 'Nije moguće kopirati detalj obaveštenja',
    backendOutOfDateTitle: 'Backend je zastarel',
    backendOutOfDateMessage:
      'Tvoj OpenAmer backend je stariji od ove desktop verzije i možda neće raditi ispravno. Ažuriraj da ih uskladite.',
    installMethodUnsupportedTitle: 'Nepodržan način instalacije',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Ažuriranje je spremno',
    updateReadyMessage: count => `${count} Nova promena${count === 1 ? '' : 's'} dostupna.`,
    seeWhatsNew: 'Vidi šta je novo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT trebe ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs je odbio API ključ (401).',
      gatewayAuthFailed: 'Autentifikacija gejveja nije uspjela — provjeri svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop pozadina je odbila taj zahtjev (405 Method Not Allowed). Probaj ponovo pokrenuti OpenAmer Desktop.',
      microphonePermission: 'Pristup mikrofonu je odbijen.',
      openaiRejectedApiKey: 'OpenAI je odbio API ključ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI odbio API ključ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS trebe VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Podesi prepoznavanje govora da koristiš glasovni mod.',
      couldNotStartSession: 'Nije moguće pokrenuti glasovnu sesiju',
      microphoneAccessDenied: 'Pristup mikrofonu je odbijen.',
      microphoneConstraintsUnsupported: 'Ovaj uređaj ne podržava ograničenja mikrofona.',
      microphoneFailed: 'Mikrofon nije uspio',
      microphoneInUse: 'Mikrofon je već zauzet od druge aplikacije.',
      microphonePermissionDenied: 'Pristup mikrofonu je odbijen.',
      microphoneStartFailed: 'Nije moguće pokrenuti snimanje mikrofonom.',
      microphoneUnsupported: 'Ovaj runtime ne podržava snimanje mikrofonom.',
      noMicrophone: 'Mikrofon nije nađen.',
      noSpeechDetected: 'Nije detektovan govor',
      playbackFailed: 'Reprodukcija glasa nije uspjela',
      recordingFailed: 'Snimanje glasa nije uspjelo',
      transcriptionFailed: 'Prepis glasa nije uspio',
      transcriptionUnavailable: 'Glasovni prepis uste ne je dostupen.',
      tryRecordingAgain: 'Probaj pak so snimiš.',
      unavailable: 'Glas nedostupan'
    },
    native: {
      approvalTitle: 'Treba odobrenje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Treba unos',
      inputBody: 'OpenAmer čeka tvoj odgovor.',
      turnDoneTitle: 'OpenAmer je završil',
      turnDoneBody: 'Odgovor je gotov.',
      turnErrorTitle: 'Obrat ne je uspeo',
      backgroundDoneTitle: 'Pozadinski zadatak je završen',
      backgroundFailedTitle: 'Pozadinski zadatak ne je uspeo',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko renderiranje aktivno — detektiran daljinski ekran (${reason}). GPU ubrzanje je isključeno da ne treperi.`
  },
  billingBlock: {
    titleOpenamer: 'Nema više kredita u OpenAmeru',
    titleProvider: provider => `Nema kredita — ${provider}`,
    fallbackMessage: 'Tvoj konto nema više kredita. Dodaj kredite da nastaviš.',
    openBilling: 'Otvori naplatu',
    addCredits: 'Dodaj kredite',
    dismiss: 'Odbaci'
  },
  titlebar: {
    minimize: 'Minimiziraj',
    maximize: 'Maksimiziraj',
    closeWindow: 'Zatvori',
    hideSidebar: 'Sakrij bocnu traku',
    showSidebar: 'Prikaži stranična traka',
    search: 'Baraj',
    searchTitle: 'Baraj sesii, pogledi i dejstva',
    swapSidebarSides: 'Zameni gi stranite na straničnata traka',
    swapSidebarSidesTitle: 'Zameni gi stranite na sesiite i prelistuvačot na datoteki',
    hideRightSidebar: 'Sakrij desna stranična traka',
    showRightSidebar: 'Prikaži desna stranična traka',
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
    conflictWith: label => `Isto taka vrzano za “${label}”`,
    categories: {
      composer: 'Sostavuvač',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Pogled'
    },
    actions: {
      'keybinds.openPanel': 'Otvori kratici za tastatura',
      'nav.commandPalette': 'Otvori paleta na komandi',
      'nav.commandCenter': 'Otvori komanden centar',
      'nav.settings': 'Otvori postavki',
      'nav.profiles': 'Otvori profili',
      'nav.skills': 'Otvori veštini',
      'nav.messaging': 'Otvori aberi',
      'nav.artifacts': 'Otvori artefakti',
      'nav.cron': 'Otvori zakažani raboti',
      'nav.agents': 'Otvori agenti',
      'session.new': 'Nova sesija',
      'session.newTab': 'Nov tab so sesija',
      'session.newWindow': 'Nov prozor',
      'session.next': 'Sledna sesija',
      'session.prev': 'Prethodna sesija',
      'session.slot.1': 'Prefrli na skorešna sesija 1',
      'session.slot.2': 'Prefrli na skorešna sesija 2',
      'session.slot.3': 'Prefrli na skorešna sesija 3',
      'session.slot.4': 'Prefrli na skorešna sesija 4',
      'session.slot.5': 'Prefrli na skorešna sesija 5',
      'session.slot.6': 'Prefrli na skorešna sesija 6',
      'session.slot.7': 'Prefrli na skorešna sesija 7',
      'session.slot.8': 'Prebaci na skorošnju sesiju 8',
      'session.slot.9': 'Prebaci na skorošnju sesiju 9',
      'session.focusSearch': 'Traži sesije',
      'session.togglePin': 'Zakači / otkači sadašnju sesiju',
      'workspace.newWorktree': 'Novo radno drvo',
      'composer.focus': 'Fokusiraj polje za pisanje',
      'composer.modelPicker': 'Otvori izbor modela',
      'composer.voice': 'Počni / zaustavi glasovni razgovor',
      'view.toggleSidebar': 'Prikaži / sakrij traku sesija',
      'view.toggleRightSidebar': 'Prikaži / sakrij pregled datoteka',
      'view.toggleReview': 'Prikaži / sakrij panel za pregled',
      'view.showFiles': 'Prikaži pregled datoteka',
      'view.showTerminal': 'Prikaži / sakrij terminal',
      'view.newTerminal': 'Nov terminal',
      'view.nextTerminal': 'Sledeći terminal',
      'view.prevTerminal': 'Prethodni terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Pošalji izbor iz terminala u polje za pisanje',
      'view.closeTab': 'Zatvori tab',
      'view.reopenTab': 'Otvori ponovo zatvoreni tab',
      'view.flipPanes': 'Zameni strane trake',
      'appearance.toggleMode': 'Prebaci svetlo / tamno',
      'profile.default': 'Prebaci na osnovni profil',
      'profile.switch.1': 'Prebaci na profil 1',
      'profile.switch.2': 'Prebaci na profil 2',
      'profile.switch.3': 'Prebaci na profil 3',
      'profile.switch.4': 'Prebaci na profil 4',
      'profile.switch.5': 'Prebaci na profil 5',
      'profile.switch.6': 'Prebaci na profil 6',
      'profile.switch.7': 'Prebaci na profil 7',
      'profile.switch.8': 'Prebaci na profil 8',
      'profile.switch.9': 'Prebaci na profil 9',
      'profile.switch.10': 'Prebaci na profil 10',
      'profile.switch.11': 'Prebaci na profil 11',
      'profile.switch.12': 'Prebaci na profil 12',
      'profile.switch.13': 'Prebaci na profil 13',
      'profile.switch.14': 'Prebaci na profil 14',
      'profile.switch.15': 'Prebaci na profil 15',
      'profile.switch.16': 'Prebaci na profil 16',
      'profile.switch.17': 'Prebaci na profil 17',
      'profile.switch.18': 'Prebaci na profil 18',
      'profile.next': 'Sledeći profil',
      'profile.prev': 'Prethodni profil',
      'profile.toggleAll': 'Prebaci prikaz svih profila',
      'profile.create': 'Napravi profil',
      'composer.send': 'Pošalji aber',
      'composer.newline': 'Ubaci novi red',
      'composer.steer': 'Usmeri tekući red',
      'composer.queue': 'Stavi aber u red',
      'composer.sendQueued': 'Pošalji sledeći zakazani red',
      'composer.mention': 'Referentni fajlovi, folderi, URL-ovi',
      'composer.slash': 'Paleta so sleš-komandi',
      'composer.help': 'Brza pomoć',
      'composer.history': 'Vrti popap / istoriju',
      'composer.cancel': 'Zatvori popap · otkaži izvršuvanje'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Izaberi jezik za interfejs na desktopu.',
    saving: 'Čuva se jezik…',
    saveError: 'Promena jezika ne uspe',
    switchTo: 'Promeni jezik',
    searchPlaceholder: 'Traži jezike…',
    noResults: 'Nema najdeni jezici'
  },
  settings: {
    closeSettings: 'Zatvori nameštenja',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Vrati na osnovno',
    resetConfirm: 'Da vratim sva nameštenja na OpenAmer osnovna?',
    exportFailed: 'Izvoz ne uspe',
    resetFailed: 'Vraćanje ne uspe',
    nav: {
      groups: {
        chat: 'Čat i odgovori',
        connect: 'Pristup i ključevi',
        behavior: 'Ponašanje',
        surface: 'Interfejs',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jazik',
        pet: 'Drugar',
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
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Svoi krajni točki',
      gateway: 'Porta',
      apiKeys: 'Alati i ključevi',
      keybinds: 'Kratenki na tastatura',
      keysTools: 'Alati',
      keysSettings: 'Postavki',
      mcp: 'MCP',
      archivedChats: 'Arhivirani razgovori',
      about: 'Za',
      billing: 'Naplata',
      notifications: 'Izvestuvanja',
      plugins: 'Priklučoci'
    },
    plugins: {
      title: 'Desktop priklučoci',
      blurb:
        'UI proširuvanja včitani vo ovaa aplikacija — vklučeni vo verzijata, ili staveni vo papkata za desktop priklučoci (vklučitelno i tie što gi pišuva OpenAmer). Isklučuvanjeto go istovaruva priklučokot vednaš i ostanuva i po restart.',
      count: n => `${n} instalirano`,
      openFolder: 'Otvori folder so dodatci',
      manage: 'Upravljaj dodatci agenta',
      rescan: 'Ponovno skeniranje',
      reveal: 'Prikaži vo upravitelj fajlova',
      enable: 'Omogući',
      disable: 'Onemogući',
      failed: 'neuspešno',
      empty: 'Još nema instaliranih desktop dodataka.',
      kinds: {
        bundled: 'priloženi',
        disk: 'na disku',
        runtime: 'vreme izvršavanja'
      }
    },
    notifications: {
      title: 'Obaveštenja',
      intro:
        'Nativna desktop obaveštenja, odvojena od in-app toasta. Ova su lokalna za uređaj — svaki kompjuter čuva svoja podešavanja.',
      enableAll: 'Omogući obaveštenja',
      enableAllDesc: 'Glavni prekidač. Isključi ga da utišate sva obaveštenja ispod.',
      focusedHint: 'Obaveštenja o završetku se prikazuju samo dok je OpenAmer u pozadini.',
      kinds: {
        approval: {
          label: 'Potrebno odobrenje',
          description: 'Naredba čeka da je odobriš ili odbiješ.'
        },
        input: {
          label: 'Potreban unos',
          description: 'OpenAmer je postavio pitanje ili trebe lozinku ili tajnu.'
        },
        turnDone: {
          label: 'Odgovor spreman',
          description: 'Tok se završio dok je OpenAmer bio u pozadini.'
        },
        turnError: {
          label: 'Tok propao',
          description: 'Tok se završio sa greškom.'
        },
        backgroundDone: {
          label: 'Zadatak u pozadini završen',
          description: 'Naredba u terminalu u pozadini se završi.'
        },
        credits: {
          label: 'Upozorenja za kredite',
          description: 'Pristup kreditima je pauziran ili vraten.'
        }
      },
      test: 'Pošalji probno obaveštenje',
      testTitle: 'OpenAmer',
      testBody: 'Obaveštenjata rabotaju.',
      testSent:
        'Probata je poslata. Ako ništo ne se pokaže, proveri dozvole za obaveštenja vo sistemot i Fokus/Ne voznemiruvaj.',
      testUnsupported: 'Ovoj sistem ne podržuje domašni obaveštenja.',
      completionSoundTitle: 'Zvuk za završetak',
      completionSoundDesc: 'Sviri kad agentot završi. Izaberi preset i slušni go ovde.',
      completionSoundPreview: 'Pregled'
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
      config: 'Pretraži postavke...',
      gateway: 'Povrzuvanje so gejtvej...',
      keys: 'Pretraži API ključeve...',
      mcp: 'Pretraži MCP servere...',
      sessions: 'Traži arhivisane sesije...'
    },
    modeOptions: {
      light: {
        label: 'Svetlo',
        description: 'Svetle radne površine'
      },
      dark: {
        label: 'Tamno',
        description: 'Radni prostor so smanjen sjaj'
      },
      system: {
        label: 'Sistem',
        description: 'Prati izgled sistema'
      }
    },
    customEndpoints: {
      title: 'Posebni endpointovi',
      delete: 'Obriši endpoint',
      emptyTitle: 'Nema posebnih endpointova',
      emptyDesc: 'Dodaj OpenAI-kompatibilan endpoint ispod.',
      providerId: 'ID provajdera',
      endpointUrl: 'URL endpointa',
      defaultModel: 'Podrazumevani model',
      apiKey: 'API ključ',
      useForNewChats: 'Koristi za nove razgovore',
      discover: 'Otkrij modele',
      newEndpoint: 'Novi endpoint'
    },
    computerUse: {
      checking: 'Proverava se stanje Computer Use…',
      installHint: 'Instaliraj cua-driver pozadinu ispod da bi upravljao ovom mašinom.',
      screenRecording: 'Snimanje ekrana',
      driverHealth: 'Stanje drajvera',
      ready: 'Computer Use je spreman. Reci agentu da snimi aplikaciju i klikne unaokolo.'
    },
    uninstall: {
      dangerZone: 'Opasna zona',
      confirm: 'Potvrdi uklanjanje',
      action: 'Odstrani OpenAmer',
      guiTitle: 'Odstrani samo Čat GUI',
      guiDesc: 'Odstrani ovu desktop aplikaciju. OpenAmer agentot, tvojot konfig i čatovite ostanuju.',
      guiConsequence: 'desktop Čat GUI (ova aplikacija i njeni podatoci)',
      liteTitle: 'Odstrani GUI + agent, sačuvaj moji podatoci',
      liteDesc: 'Odstrani aplikaciju i OpenAmer agentot, ali sačuvaj konfig, čatovi i tajne za buduće instaliranje.',
      liteConsequence: 'Čat GUI i OpenAmer agentot (konfig, čatovi i tajne se čuvaju)',
      fullTitle: 'Odstrani sve',
      fullDesc:
        'Odstrani aplikaciju, agentot i svi podatoci korisnika - konfig, čatovi, zakazani raboti, tajne, logovi.',
      fullConsequence: 'SVE - Čat GUI, OpenAmer agentot i svi tvoji konfig, čatovi, tajne i logovi'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag za avtomatsko dopolnuvanje',
      reloadTo: 'Dopolni do',
      reloadToAria: 'Iznos za avtomatsko dopolnuvanje do',
      turnOffQuestion: 'Iskluči avtomatsko dopolnuvanje?',
      turnOff: 'Iskluči',
      disable: 'Onemogući',
      openVerification: 'Otvori stranicu za proveru',
      dismiss: 'Odbaci',
      waiting: 'Čeka se link za proveru…',
      verifyToContinue: 'Proveri za da prodolžiš',
      openPortal: 'Otvori portal',
      currentPlan: 'Segašen plan',
      scheduled: 'Zakazano',
      downgrade: 'Namali',
      backToBilling: 'Nazad na plaćenje',
      plans: 'Planovi',
      noPlans: 'Nema planova za promjenu trenutno.',
      tryAgain: 'Pokušaj opet'
    },
    memoryProvider: {
      loadFailed: error => `Postavke provajdera memorije nisu uspele da se učitaju: ${error}`,
      retry: 'Pokušaj ponovo',
      loading: 'Učitavanje postavki provajdera memorije...',
      settingsTitle: label => `${label} podešavanja`,
      pillSet: label => `${label} namesteno`,
      pillUnset: label => `${label} nenamesteno`,
      fullConfig: 'Puna konfiguracija…'
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ovo su postavke prikaza samo za desktop. Modus upravlja svijetlinom; tema upravlja paletom akcenata i stilom površine četa.',
      colorMode: 'Modus boje',
      colorModeDesc: 'Odaberi fiksni modus ili pusti OpenAmer da prati postavku tvog sistema.',
      toolViewTitle: 'Prikaz poziva alata',
      toolViewDesc: 'Produkt skriva sirove podatke alata; Tehnički prikazuje cijeli ulaz/izlaz.',
      uiScaleTitle: 'Skala interfejsa',
      uiScaleDesc: (percent: number) =>
        `Menja veličinu teksta i kontrola u celoj aplikaciji. Cmd/Ctrl so +, - i 0 isto radi. Trenutno: ${percent}%.`,
      translucencyTitle: 'Prozirnost prozora',
      translucencyDesc: 'Vidi svoj desktop kroz cijeli prozor. Samo macOS i Windows.',
      backdropTitle: 'Pozadina četa',
      backdropDesc: 'Slika blijede statue iza razgovora.',
      embedsTitle: 'Ugrađeni prikazi',
      embedsDesc:
        'Bogati pregledi se učitavaju sa sajtova trećih strana (YouTube, X, …). „Traži“ prikazuje zamjensku sliku dok ne dozvoliš svaki; „Uvijek“ ih učitava automatski; „Isključeno“ zadržava obične linkove.',
      embedsAsk: 'Prašaj',
      embedsAlways: 'Sekogda',
      embedsOff: 'Isključeno',
      embedsReset: (count: number) => `Resetuj ${count} dozvoljeno ${count === 1 ? 'service' : 'services'}`,
      product: 'Proizvod',
      productDesc: 'Človeku prijateljska aktivnost alata so kratki sažeci.',
      technical: 'Tehnički',
      technicalDesc: 'Uključi sirove argumente i rezultate alata i detalje nižeg nivoa.',
      themeTitle: 'Tema',
      themeDescriptions: {
        cyberpunk: 'Neon zelena na crnoj — matrični terminal',
        ember: 'Topla karmina i bronza — kovački duh',
        midnight: 'Duboka plavo-ljubičasta so hladni akcenti',
        mono: 'Čista siva — minimalna i usredotočena',
        openamer: 'Staklene neutralne boje so plavi akcenti OpenAmer',
        'openamer-2026': 'Neutralne sive, skoro crne akcije, pill kompozitor — standard od 2026',
        slate: 'Hladna škriljasta plava — tema za razvojne programere',
        'openamer-2027': 'Slojevito platno od hartija, opsidijanska tama, edan plav signal — standard za 2027'
      },
      themeDesc: 'Samo desktop palete. Izabrani mod se primenjuje preko toga.',
      themeSearchPlaceholder: 'Traži svoje teme ili u VS Code Marketplace…',
      themeMarketplaceTag: 'Iz VS Code Marketplace',
      themeProfileNote: profile => `Sačuvano za ${profile} profil — svaki profil čuva svoju temu.`,
      installTitle: 'Instaliraj iz VS Code',
      installDesc:
        'Zalijepi id ekstenzije iz Marketplace (npr. dracula-theme.theme-dracula) da pretvoriš njenu temu u desktop paletu.',
      installPlaceholder: 'publisher.extension',
      installButton: 'Instaliraj',
      installing: 'Instalira se…',
      installError: 'Nije moglo da se instalira ta tema.',
      installed: name => `Instalirano „${name}”.`,
      removeTheme: 'Ukloni temu',
      importedBadge: 'Importovano',
      pet: {
        title: 'Ljubimac',
        intro:
          'Usvoji animirani petdex maskot koji lebdi nad aplikacijom i reaguje na to šta OpenAmer radi — trči dok alati rade, slavi kad uspe, ljuti se kad dođe do greške.',
        restartHint:
          'Ljubimci treba da se brzo restartuju — aplikacija koja radi je počela pre nego što je ova mogućnost dodata. Zatvori i ponovo otvori OpenAmer, pa se vrati ovde.',
        on: 'Uključeno',
        off: 'Isključeno',
        scaleTitle: 'Veličina',
        scaleDesc: 'Promeni veličinu lebdećeg maskota. Primenjuje se svuda odmah.',
        roamTitle: 'Lutanje',
        roamDesc: 'Pusti ljubimca da sam lutka po prozoru dok je neaktivan.',
        chooseTitle: 'Izaberi ljubimca',
        chooseDesc: 'Izborom ga instaliraš (ako treba) i čini aktivnim.',
        searchPlaceholder: 'Traži ljubimce…',
        unreachable: 'Nije moglo da se dođe do petdex galerije. Proveri konekciju i ponovo otvori ovu stranu.',
        noMatch: query => `Nema ljubimca što odgovara "${query}".`,
        installedTag: 'instalirano',
        generatedTag: 'Generisano',
        countCapped: (cap, total) => `Prikazuje ${cap} od ${total} — kucaj za sužavanje.`,
        count: n => `${n} ljubimac${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Izbriši ${name}`,
        deleteTitle: name => `Izbriši ${name}?`,
        deleteBody: 'Ova zasvagda briše milenika — ne može pak da se instalira.',
        deleteConfirm: 'Izbriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj milenika',
        renamePlaceholder: 'Daj ime na milenika',
        renameSave: 'Začuvaj',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Ne možeše da se posvoi ${slug}`,
        uninstallFailed: slug => `Ne možeše da se deinstalira ${slug}`,
        renameFailed: slug => `Ne možeše da se preimenuva ${slug}`,
        exportFailed: slug => `Ne možeše da se izveze ${slug}`,
        noneAvailable: 'Saga nema milenici za uklučuvanje.',
        turnOnFailed: 'Ne možeše da se ukluči milenika.',
        turnOffFailed: 'Ne možeše da se iskluči milenika.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Verzijata ne e dostapna',
      updates: 'Ažuriranja',
      checkNow: 'Proveri saga',
      checking: 'Proveruva…',
      seeWhatsNew: 'Vidi što e novo',
      updateNow: 'Ažuriraj saga',
      releaseNotes: 'Beleški za izdanieto',
      onLatest: 'Na najnovata verzija si.',
      installing: 'Saga se instalira ažuriranje.',
      cantUpdate: 'Ova verzija ne može da se azurira iznutra aplikacije.',
      cantReach: 'Ne mogismo da pristupimo serveru za azuriranje.',
      tapCheck: 'Dodirni "Proveri sad" da tražiš azuriranja.',
      updateReady: count => `Novo azuriranje je spremno (${count} promjena${count === 1 ? '' : 's'} uključena).`,
      lastChecked: age => `Zadnji put provereno ${age}`,
      justNowSuffix: ' · tek sad',
      automaticUpdates: 'Automatska azuriranja',
      automaticUpdatesDesc: 'OpenAmer automatski proverava azuriranja u pozadini i javlja ti kad je jedno spremno.',
      branchCommit: (branch, commit) => `Grana ${branch} · Komit ${commit}`,
      never: 'nikad',
      justNow: 'tek sad',
      minAgo: count => `${count} minuta nazad`,
      hoursAgo: count => `${count} sati nazad`,
      daysAgo: count => `${count} dana nazad`
    },
    config: {
      none: 'Ništa',
      noneParen: '(ništa)',
      builtinOnly: 'Samo ugrađeno',
      notSet: 'Nije postavljeno',
      commaSeparated: 'vrijednosti odvojene zarezom',
      loading: 'Učitavanje OpenAmer konfiguracije...',
      emptyTitle: 'Nema šta da se podesi',
      emptyDesc: 'Ovaj dio nema nikakva podesavanja.',
      failedLoad: 'Postavke nisu uspjele da se učitaju',
      autosaveFailed: 'Automatsko čuvanje nije uspjelo',
      imported: 'Konfiguracija je uvezena',
      invalidJson: 'Nevalidan konfig JSON',
      keepAwakeTitle: 'Drži kompjuter budan',
      keepAwakeDesc: 'Spreči ovu mašinu da zaspi za dugi ili prekonočni raboti. Ekranot može sepak da se zatamni.'
    },
    credentials: {
      pasteKey: 'Nalepi ključ',
      pasteLabelKey: label => `Nalepi ${label} ključ`,
      optional: 'Opcionalno',
      enterValueFirst: 'Prvo unesi vrednost.',
      couldNotSave: 'Ne mogaše da se sačuva akreditiv.',
      remove: 'Otstrani',
      getKey: 'Zemi ključ',
      saving: 'Se čuva'
    },
    envActions: {
      actionsFor: label => `Raboti za ${label}`,
      credentialActions: 'Raboti so akreditiv',
      manageInKeys: 'Uredi vo API ključevi',
      docs: 'Dokumenti',
      hideValue: 'Sakrij vrednost',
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
        'OpenAmer Desktop standardno startuje svoj lokalni gejtvej. Koristi udaljeni gejtvej kada hoćeš da ova aplikacija upravlja OpenAmer bekendom koji već radi na drugoj mašini ili iza pouzdanog proksija. Izaberi profil ispod da mu daš svoj udaljeni host.',
      appliesTo: 'Primenjuje se na',
      allProfiles: 'Svi profili',
      defaultConnection: 'Podrazumevana veza za svaki profil koji nema svoj izuzetak.',
      profileConnection: profile =>
        `Konekcija se koristi samo kad je „${profile}” aktivan profil. Izberi 'Koristi default gateway' da ukloniš ovo.`,
      envOverrideTitle: 'Promenljive okoline kontrolišu ovu desktop sesiju.',
      envOverrideDesc:
        'Poništi OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN da koristiš sačuvano podešavanje ispod.',
      modeTitle: 'Način veze',
      localTitle: 'Lokalni gejtvej',
      localDesc: 'Pokreni privatni OpenAmer bekend na localhostu. Ovo je podrazumevano i radi bez mreže.',
      inheritTitle: 'Koristi podrazumevani gejtvej',
      inheritDesc: 'Ukloni izuzetak ovog profila i koristi podrazumevanu vezu.',
      remoteTitle: 'Udaljeni gejtvej',
      remoteDesc: 'Poveži ovu desktop ljusku sa udaljenim OpenAmer bekendom.',
      remoteAuthHint:
        'Hostovani gejtveji koriste OAuth ili korisničko ime i lozinku; samohostovani mogu koristiti token sesije.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Prijavi se jednom u OpenAmer Cloud i biraj iz agenata na svom nalogu — nema URL-a za lepljenje.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Prijavi se u OpenAmer Cloud',
      cloudSignedIn: 'Prijavljen u OpenAmer Cloud',
      cloudNeedsSignIn: 'Prijavi se u OpenAmer Cloud da otkriješ agente na svom nalogu.',
      cloudSignedInDesc: 'Prijavljen si. Izaberi agenta ispod; sesija se sama osvežava.',
      cloudAgentsTitle: 'Tvoji agenti',
      cloudOrgPickerTitle: 'Izaberi organizaciju',
      cloudOrgSelect: 'Izaberi',
      cloudOrgChange: 'Promijeni organizaciju',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudLoadingAgents: 'Učitavanje agentova…',
      cloudNoAgents: {
        before: 'Nema agentova na ovom nalogu. Napravi jedan u ',
        linkText: 'OpenAmer portál',
        after: ', pa osvježi.'
      },
      cloudRefresh: 'Osvježi',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezivanje…',
      cloudDiscoverFailed: 'Nije moguće učitati vaše OpenAmer Cloud agente',
      cloudConnectFailed: 'Nije moguće se povezat so tim agentom',
      cloudSignInFailed: 'Prijava u OpenAmer Cloud nije uspjela',
      cloudSignedOutTitle: 'Odjavljeni ste iz OpenAmer Clouda',
      cloudSignedOutMessage: 'Sesija OpenAmer Clouda je obrisana.',
      cloudConnectedTitle: 'Povezano',
      cloudConnectedPill: 'Povezano',
      cloudConnectedTo: name => `Povezano so ${name}.`,
      cloudAgentProvisioning: 'Opremanje…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Udaljeni URL',
      remoteUrlDesc:
        'Osnovni URL za udaljenu pozadinu kontrolne table. Podržani su i prefiksi putanje, na primjer /openamer.',
      probing: 'Provjera kako se ovaj prolaz autentificira…',
      probeError:
        'Do ovog prolaza se još nije moguće doći. Provjerite URL — način autentifikacije će se pojaviti kad odgovori.',
      signedIn: 'Prijavljeni',
      signIn: 'Prijavi se',
      signOut: 'Odjavi se',
      signInWith: provider => `Prijavi se so ${provider}`,
      authTitle: 'Avtentikacija',
      authSignedInPassword: 'Ova gateway koristi korisničko ime i lozinku. Prijavljeni ste; sesija se sama osvježava.',
      authSignedInOauth: 'Ova gateway koristi OAuth. Prijavljeni ste; sesija se sama osvježava.',
      authNeedsPassword:
        'Ova gateway koristi korisničko ime i lozinku. Prijavite se da odobrite ovu desktop aplikaciju.',
      authNeedsOauth: provider =>
        `Ova gateway koristi OAuth. Prijavite se so ${provider} da odobrite ovu desktop aplikaciju.`,
      tokenTitle: 'Token sesije',
      tokenDesc:
        'Token sesije kontrolne table, koristi se za REST i WebSocket pristup. Ostavite prazno da se zadrži sačuvani token.',
      existingToken: value => `Postojeći token ${value}`,
      savedToken: 'sačuvano',
      pasteSessionToken: 'Zalijepi token sesije',
      testRemote: 'Testiraj udaljenu vezu',
      saveForRestart: 'Sačuvaj za sljedeće ponovno pokretanje',
      saveAndReconnect: 'Sačuvaj i ponovo se poveži',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Prikaži desktop.log u fajl menidžeru — korisno je kad se gateway ne pokrene.',
      openLogs: 'Otvori logove',
      incompleteTitle: 'Nepotpuna udaljena gateway',
      incompleteSignIn: 'Unesite udaljeni URL i prijavite se prije prelaska na udaljenu.',
      incompleteToken: 'Unesite udaljeni URL i token sesije prije prelaska na udaljenu.',
      incompleteSignInTest: 'Unesite udaljeni URL i prijavite se prije testiranja.',
      incompleteTokenTest: 'Unesite udaljeni URL i token sesije prije testiranja.',
      enterUrlFirst: 'Prvo unesite udaljeni URL.',
      restartingTitle: 'Veza sa gatewayem se obnavlja',
      savedTitle: 'Nastavjenja za gejtvej su spremjenja',
      restartingMessage: 'OpenAmer Desktop će se ponovo priključit so spremjenja nastavjenja — šel ostaje otvorjen.',
      savedMessage: 'Spremljeno za sljedeći restart.',
      connectedTo: (baseUrl, version) => `Priključen na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Udaljeni gejtvej je dostupan',
      signedOutTitle: 'Odjavljen',
      signedOutMessage: 'Sesija udaljenog gejtveja je očišćena.',
      failedLoad: 'Nastavjenja za gejtvej se nisu mogla učitat',
      signInFailed: 'Prijava nije uspjela',
      signOutFailed: 'Odjava nije uspjela',
      testFailed: 'Test udaljenog gejtveja nije uspio',
      applyFailed: 'Nastavjenja za gejtvej se nisu mogla primijenit',
      saveFailed: 'Nastavjenja za gejtvej se nisu mogla spremit',
      sshTitle: 'Povezat se preko SSH',
      sshDesc:
        'OpenAmer se pokreće na udaljenoj mašini preko SSH-a i tunelira se do ove aplikacije — ništa ne treba pokretat ni se izlagat. Treba radjen pristup hostu so ključem.',
      sshTrustHint: 'Prvi prikazani ključ hosta je pouzdan i fiksiran; kasnije promjene ne prolaze.',
      sshHostTitle: 'Host',
      sshHostDesc: 'user@host, ili alias hosta iz ~/.ssh/config.',
      sshHostPick: 'Izaberi host…',
      sshHostPickTitle: 'Host',
      sshHostPickDesc: 'Alias hosta iz ~/.ssh/config, ili Vlastito da upišeš jedan.',
      sshHostCustom: 'Vlastito (ručno upiši)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili tvoj trenutni korisnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Prazno = 22 ili portot vo ~/.ssh/config.',
      sshKeyTitle: 'Fajl so identitet',
      sshKeyDesc: 'Pateka do privatni ključ. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Pateka do OpenAmer (opcionalno)',
      sshOpenAmerPathDesc: 'Celosna pateka do openamer binarniot na dalečinata. Prazno = samodetekcija.',
      sshOpenAmerPathPlaceholder: 'samodetekcija',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži se',
      sshButtonsHint: 'Čuvanje važi na sledećo startiranje. „Poveži se“ povrzuva sega.',
      sshReachable: (host, platform) => `Dostupen: ${host} (${platform}) — OpenAmer e nađen`,
      sshIncompleteHost: 'Vnesi SSH host pred povezivanje.',
      sshErrUnreachable: 'Ne može da se dostigne toj host preko SSH. Proveri go hostot, portot i mrežata.',
      sshErrAuth:
        'SSH autentifikacija ne uspe. Stavi go ključot vo ssh-agent (ssh-add) ili postavi IdentityFile vo ~/.ssh/config — OpenAmer izvršuva ssh bez interakcija.',
      sshErrHostKey:
        'Ključot na hostot se PROMENE otkako se povrzuvaš posledni pat. Proveri dali e toa očekivano, pa izvrši ssh-keygen -R <host> i povrzi se pak.',
      sshErrNotInstalled:
        'OpenAmer ne e instaliran na dalečinata host. Instaliraj go tamo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavi patekata do OpenAmer.',
      sshErrPlatform:
        'Nepoddržana dalečina platforma. OpenAmer Desktop SSH režim poddržuva Linux, macOS i Windows dalečini hostove.',
      sshErrTimeout: 'SSH povezivanje isteče vreme. Hostot može da e nedostupen ili zaspal.',
      sshErrUpdateRequired: 'Ažuriraj OpenAmer na dalečinata host pred povezivanje so Desktop SSH.',
      sshErrUnknown: 'SSH povezivanje ne uspe.'
    },
    keys: {
      loading: 'Se včitavaat API ključevi i kredenciali...',
      failedLoad: 'API ključevite ne se včitaa',
      empty: 'Nema nisto konfigurirano vo ovaa kategorija uste.'
    },
    mcp: {
      loading: 'Se včitavaat MCP serveri...',
      failedLoad: 'MCP konfiguracija ne se včita',
      nameRequiredTitle: 'Trebe ime',
      nameRequiredMessage: 'Daj mu kluč za konfig na ovoj MCP server.',
      objectRequired: 'Konfigot na serverot trebe da e JSON objekt',
      invalidJson: 'Nevaliden MCP JSON',
      saveFailed: 'Ne uspea začuvuvanje',
      removeFailed: 'Ne uspea brišenje',
      gatewayUnavailableTitle: 'Gejtvejot e nedostapen',
      gatewayUnavailableMessage: 'Povrzi go gejtvejot pak pred da go osvežiš MCP.',
      reloadedTitle: 'MCP alatkite se osveženi',
      reloadedMessage: 'Novite šemi na alatkite važat za novi razgovori.',
      reloadFailed: 'Ne uspea osvežuvanjeto na MCP',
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
      serverJson: 'JSON servera',
      remove: 'Izbriši',
      saveServer: 'Začuvaj server',
      test: 'Testiraj vrska',
      testing: 'Testiranje...',
      testOk: count => `Povezano — ${count} alat${count === 1 ? '' : 's'} dostupan`,
      testFailed: 'Vrskata ne uspe',
      enableServer: name => `Ukluči ${name}`,
      disableServer: name => `Iskluči ${name}`,
      serverEnabled: name => `${name} uklučeno — važi za novi sesii.`,
      serverDisabled: name => `${name} isklučeno — važi za novi sesii.`,
      toggleFailed: name => `Ne uspe da se smeni ${name}`,
      tabServers: 'Serveri',
      tabCatalog: 'Katalog',
      catalogLoading: 'Se včituva MCP katalog...',
      catalogLoadFailed: 'MCP katalogot ne uspe da se včita',
      catalogEmpty: 'Nema dostapni zapisi vo katalogot.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Uklučeno',
      catalogNeedsInstall: 'Trebe izgradba',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Se instalira...',
      catalogInstallStarted: name => `Se instalira ${name}... važi za novi sesii kad završi.`,
      catalogInstallFailed: name => `Ne uspe da se instalira ${name}`,
      catalogEnvPrompt: name => `${name} trebe akreditivi`,
      catalogEnvRequired: 'Popolni gi potrebnite vrednosti pred instaliranje.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} e uklučeno`,
      statusConnecting: 'Se povrzuva…',
      statusNeedsAuth: 'Trebe avtentikacija',
      statusError: 'Greška',
      statusOff: 'Isključeno',
      allServers: 'Svi serveri',
      authenticatedTitle: 'Autentifikovan',
      authenticatedMessage: (server, count) => `${server}: ${count} alati`,
      waitingForBrowser: 'Čekamo browser…',
      authenticate: 'Autentifikuj',
      unsavedConnect: 'Nije sačuvano — sačuvaj mcp.json da se poveže.',
      enableTool: tool => `Uključi ${tool}`,
      disableTool: tool => `Isključi ${tool}`,
      noOutput: 'Još nema izlaza.'
    },
    model: {
      loading: 'Učitavanje konfiguracije modela...',
      appliesDesc: 'Primenjuje se na nove sesije. Koristi birač modela u kompozitoru da zameniš aktivni čat.',
      provider: 'Provajder',
      model: 'Model',
      applying: 'Primenjivanje...',
      defaultsLabel: 'Podrazumevano',
      reasoning: 'Razmišljanje',
      reasoningOff: 'Isključeno',
      defaultsFailed: 'Nije uspelo da se sačuvaju podrazumevane postavke modela',
      auxiliaryTitle: 'Pomoćni modeli',
      resetAllToMain: 'Vrati sve na glavni',
      moaDesc:
        'Podesi imena preseta koji se pojavljuju kao modeli pod provajderom Mixture of Agents. Agregator je aktivni model — on pokreće svaki korak petlje alata, a većina troška izvršavanja naplaćuje se njegovom provajderu.',
      staleAux: (count, names, provider) =>
        `${count} pomoćni zadatak ${count === 1 ? '' : 's'} (${names}) i dalje radi na ${provider}, a ne na tvom glavnom modelu.`,
      otherProviders: 'ostali provajderi',
      setDefault: 'Namesti osnovno',
      addPreset: 'Dodaj gotova postavka',
      addReference: 'Dodaj referenten model',
      aggregator: 'Agregator',
      auxiliaryDesc:
        'Pomošni zadači po osnovno rabotat na glavniot model. Za sekoja zadača naznači poseben model za zamena.',
      setToMain: 'Namesti na glaven',
      change: 'Izmeni',
      autoUseMain: 'avto · koristi glaven model',
      providerDefault: '(osnovno od provajder)',
      fallbackAdd: 'Dodaj rezerva',
      fallbackEmpty: 'Nema rezervni modeli — se koristi osnovniot model osven ako ne otkaže.',
      notInCatalog: 'ne e vo listata na modeli na ovoj provajder — povicite može da se prefrlat na rezerva.',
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
          label: 'Generisanje naslov',
          hint: 'Naslovi sesija'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pregled upotrebe veština'
        }
      }
    },
    providers: {
      connectAccount: 'Poveži konto',
      haveApiKey: 'Imaš li API ključ umjesto toga?',
      intro:
        'Prijavi se so pretplatom — bez API ključa za kopiranje. OpenAmer odradi prijavu u brauzer za tebe, ovdje u aplikaciji.',
      connected: 'Povezano',
      collapse: 'Skupi',
      connectAnother: 'Poveži drugog provajdera',
      otherProviders: 'Drugi provajderi',
      disconnect: 'Odspoji',
      disconnectInTerminal: 'Odspoji (izvršava komandu za uklanjanje u terminalu)',
      removeConfirm: provider => `Ukloni ${provider}?`,
      removeExternalGeneric: provider => `${provider} se upravlja so svoj CLI — ukloni ga tamo.`,
      removeKeyManaged: provider => `${provider} se konfigurira od API ključ. Ukloni ga od API ključevi.`,
      removeTerminalConfirm: (provider, command) =>
        `Prekini konekciju ${provider}? Ovo pokreće "${command}" u terminalu da očisti podatke.`,
      removeTerminalRunning: provider => `Pokreće se ${provider} disconnect u terminalu…`,
      removedTitle: 'Konto uklonjen',
      removedMessage: provider => `${provider} je uklonjen.`,
      failedRemove: provider => `Ne može se ukloni ${provider}`,
      noProviderKeys: 'Nema dostupnih API ključeva provajdera.',
      searchKeys: 'Traži provajdere…',
      noKeysMatch: 'Nijedan provajder ne odgovara tvojoj pretrazi.',
      localEndpoint: {
        title: 'Lokalni / vlastiti endpoint',
        description:
          'Usmjeri OpenAmer na bilo koji OpenAI-kompatibilni endpoint (Zyphra, vLLM, llama.cpp, Ollama, itd.).'
      },
      loading: 'Se učitavau provideri...'
    },
    sessions: {
      loading: 'Se učitavau arhivirani sesiji…',
      archivedTitle: 'Arhivirani sesiji',
      archivedIntro:
        "Arhivirani četovi su sakriveni sa stranice, al' zadržavaju sve poruke. Ctrl/⌘-klik na čet u stranici da ga arhiviraš.",
      emptyArchivedTitle: 'Ništa arhivirano',
      emptyArchivedDesc: 'Arhiviraj čet da ga sakrivaš ovde.',
      unarchive: 'Vrati iz arhive',
      deletePermanently: 'Trajno obriši',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Vraćeno',
      deleteConfirm: title => `Trajno izbriši "${title}"? Ovo se ne može vratiti.`,
      autoArchiveTitle: 'Automatsko arhiviranje starih četova',
      autoArchiveDesc:
        'Automatski arhiviraj četove kojima se nisi dotaknuo dugo. Pričvršćeni četovi se nikad ne arhiviraju, i ništa se ne briše — arhivirani četovi samo se presele ovde.',
      autoArchiveDaysLabel: 'Arhiviraj posle',
      autoArchiveDaysUnit: 'dana neaktivnosti',
      autoArchiveFailed: 'Nije moguće ažurirati automatsko arhiviranje',
      defaultDirTitle: 'Podrazumevani direktorijum projekta',
      defaultDirDesc:
        'Nove sesije počinju u ovom folderu osim ako odabereš drugi. Ostavi prazno da se koristi tvoj domaći direktorijum.',
      defaultDirUpdated:
        'Podrazumevani direktorijum projekta je ažuriran — započni novi čet (Ctrl/⌘+N) da to ima efekat',
      defaultsTo: label => `Po defaultu je ${label}.`,
      change: 'Promeni',
      choose: 'Izaberi',
      clear: 'Očisti',
      notSet: 'Nije postavljeno',
      failedLoad: 'Nije moguće učitati arhivirane sesije',
      unarchiveFailed: 'Odzipivanje ne uspe',
      deleteFailed: 'Brisanje ne uspe',
      updateDirFailed: 'Ne uspe ažuriranje podrazumevanog direktorijuma',
      clearDirFailed: 'Ne uspe čišćenje podrazumevanog direktorijuma'
    },
    toolsets: {
      loadingConfig: 'Učitavanje konfiguracije',
      savedTitle: 'Kredencijal sačuvan',
      savedMessage: key => `${key} je ažuriran.`,
      removedTitle: 'Kredencijal uklonjen',
      removedMessage: key => `${key} uklonjen.`,
      failedSave: key => `Ne može se sačuvati ${key}`,
      failedRemove: key => `Ne može se ukloni ${key}`,
      failedReveal: key => `Ne može se prikazati ${key}`,
      removeConfirm: key => `Ukloni ${key} iz .env?`,
      set: 'Postavljeno',
      notSet: 'Nije postavljeno',
      selectedTitle: 'Provajder izabran',
      selectedMessage: provider => `${provider} e sega aktiven.`,
      failedSelect: provider => `Ne može se izabrati ${provider}`,
      failedLoad: 'Ne uspe učitavanje konfiguracije alata',
      noProviderOptions:
        'Ovaj skup alata nema opcije provajdera — uključite ga i radi sa vašom trenutnom konfiguracijom.',
      noProviders: 'Trenutno nema dostupnih provajdera za ovaj skup alata.',
      ready: 'Spremno',
      needsSignIn: 'Treba prijava',
      needsSetup: 'Treba podešavanje',
      openamerIncluded: 'Uključeno u OpenAmer pretplatu — prijavite se u OpenAmer Portal da aktivirate.',
      openamerAuthNeededTitle: 'Prijavi se na OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} e zapisen, ali neće se aktivirat dok se ne prijavite na OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavi se',
      openamerAuthDoneTitle: 'OpenAmer Portal je povezan',
      openamerAuthDoneMessage: 'Tvoji backendi za pretplatu su sada aktivni.',
      openamerAuthFailed: 'Prijavljivanje na OpenAmer Portal nije završeno',
      noApiKeyRequired: 'Nije treban API ključ.',
      postSetupHint: step =>
        `Ovaj backend trebe jednokratna instalacija (${step}). Radi na ovoj mašini — može trajati par minuta.`,
      postSetupInstalledHint: 'Instalirano. Ponovo pokreni postavljanje samo ako nešto nije u redu.',
      postSetupRun: 'Pokreni postavljanje',
      postSetupRerun: 'Ponovo pokreni postavljanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Instalira se…',
      postSetupStarting: 'Pokreće se…',
      postSetupCompleteTitle: 'Postavljanje je završeno',
      postSetupCompleteMessage: step => `${step} e instaliran.`,
      postSetupErrorTitle: 'Postavljanje je završeno sa greškama',
      postSetupErrorMessage: step => `Proveri ${step} log.`,
      postSetupFailed: step => `Ne može se pokrenuti ${step} setup`,
      webSearchActive: backend => `Traži: ${backend}`,
      webExtractActive: backend => `Ekstrahuj: ${backend}`,
      webCapabilityUnset: 'nije postavljeno',
      webUseForSearch: 'Koristi za traženje',
      webUseForExtract: 'Koristi za izdvajanje',
      webUsedForSearch: 'Backend za traženje',
      webUsedForExtract: 'Backend za izvlačenje',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sad obrađuje web ${capability}.`,
      failedSelectCapability: provider => `Nije uspjelo postaviti ${provider}`,
      loadingModels: 'Učitavanje kataloga modela...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model ${count === 1 ? '' : 's'}`,
      modelInUse: 'U upotrebi',
      modelDefault: 'podrazumijevano',
      modelInactiveHint: 'Najprije izaberi ovaj backend da promijeniš njegov model.',
      modelSelectedTitle: 'Model izabran',
      modelSelectedMessage: model => `${model} važi za nove sesije.`,
      failedSelectModel: model => `Nije uspjelo izabrati ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend za izvršavanje',
        loading: 'Provjera backenda za izvršavanje…',
        failedLoad: 'Nije moguće učitati backende terminala',
        ready: 'Spremno',
        needsSetup: 'Trebe podešavanje',
        unavailable: 'Nedostupno',
        inUse: 'U upotrebi',
        selectedTitle: 'Backend izabran',
        selectedMessage: backend => `Terminal komande se sad izvršavaju preko ${backend}. Važi za nove sesije.`,
        failedSelect: backend => `Nije uspjelo izabrati ${backend}`,
        needsSetupHint: 'Možeš sad izabrati ovaj backend — komande neće raditi dok podešavanje ne bude završeno.'
      }
    }
  },
  skills: {
    tabSkills: 'Vještine',
    tabToolsets: 'Alati',
    tabPlugins: 'Dodatoci',
    tabMcp: 'MCP',
    tabHub: 'Pregledaj hab',
    all: 'Sve',
    searchSkills: 'Pretraži veštine...',
    searchToolsets: 'Pretraži alate...',
    searchPlugins: 'Pretraži dodatke...',
    pluginsCount: n => `${n} dodatoci`,
    pluginsEmptyTitle: 'Nema pronađenih dodataka',
    pluginsEmptyDesc:
      'Instaliraj eden od Git repozitorijum gore — dodatocite za agent ostaju neaktivni dode ne se uključe.',
    pluginsNoMatch: 'Nijedan dodatak ne odgovara na ovu pretragu',
    pluginsLoadFailed: 'Ne mogu da se učitaju dodatoci',
    pluginsInstall: 'Instaliraj',
    pluginsInstallOk: name => `Dodatak "${name}" je instaliran`,
    pluginsInstallFailed: 'Instalacija ne uspe',
    pluginsInstallPlaceholder: 'owner/repo ili https://github.com/owner/repo',
    pluginsRescan: 'Ponovo skeniraj',
    pluginsRescanFailed: 'Ponovno skeniranje ne uspe',
    pluginsStatusDisabled: 'isključeno',
    pluginsStatusEnabled: 'uključeno',
    pluginsSearchFailed: 'Pretraga na GitHub ne uspe',
    pluginsDiscoverAction: query => `Pretraži GitHub za "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorijuma označenih sa openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ništa na GitHub za "${query}" — pretragata nalazi samo repozitorijume koi ja nosat temata openamer-plugin, a neavtentificiranata pretraga na GitHub e ograničena po broj na baranja. Instaliraj točen owner/repo gore namesto toa.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Nije se moglo promenit stanje dodatka',
    refresh: 'Osveži veštine',
    refreshing: 'Osvežavanje veština',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nije nađena nijedna veština',
    noSkillsDesc: 'Pokušaj sa širom pretragom ili drugom kategorijom.',
    noToolsetsTitle: 'Nije nađen nijedan skup alata',
    noToolsetsDesc: 'Pokušaj sa širom pretragom.',
    noDescription: 'Nema opisa.',
    configured: 'Podešeno',
    needsKeys: 'Treba ključeve',
    visionModelHint:
      'Vid koristi tvoju konfiguraciju pomoćnog modela — model sposoban za slike bira se tamo, ne ovde po dobavljaču.',
    visionModelLink: 'Izaberi model za vid u Podešavanja → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} setovi alata omogućeni`,
    configureToolset: label => `Konfiguriši ${label}`,
    toggleToolset: label => `Prebaci ${label} alatnik`,
    skillsLoadFailed: 'Veštine se nisu učitale',
    toolsetsRefreshFailed: 'Skupovi alata se nisu osvežili',
    skillEnabled: 'Veština uključena',
    skillDisabled: 'Veština isključena',
    toolsetEnabled: 'Skup alata uključen',
    toolsetDisabled: 'Skup alata isključen',
    appliesToNewSessions: name => `${name} se odnosi na nove sesije.`,
    failedToUpdate: name => `Ne može se ažurirati ${name}`,
    sortMostUsed: 'Najčešće korišćeno',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najupotrebljeni',
    sortLeastUsedAsc: '↑ Najmanje upotrebljeni',
    enableAll: 'Uključi sve',
    disableAll: 'Isključi sve',
    disableUnused: 'Isključi neupotrebljene',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'item' : 'items'} za nove sesije.`,
    bulkNoChange: 'Nema šta promijeniti.',
    usageCount: count => `upotrebljeno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Ugrađeno',
      hub: 'Središte'
    },
    emptyNoneFound: noun => `Nije nađeno ${noun}`,
    emptyNothingMatches: query => `Ništa ne odgovara “${query}”.`,
    emptyNoneAvailable: noun => `Još nema ${noun}.`,
    changesApplyNewSessions: 'Promjene vrijede za nove sesije.',
    skillUpdated: 'Vještina ažurirana',
    edit: 'Izmijeni',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Vještina arhivirana',
    skillArchivedMessage: 'Može se vratiti preko openamer curator restore.',
    hub: {
      searchPlaceholder: 'Traži u središtu vještina',
      search: 'Traži',
      searching: 'Traži se...',
      connectingHubs: 'Povezuje se so središtima vještina...',
      connectedHubs: 'Povezani habovi:',
      featured: 'Izdvoeni veštine',
      landingHint:
        'Pretraži go habot za da razgledaš veštine što možat da se instaliraat od oficijalniot indeks, GitHub i izvori od zaednicata.',
      noResults: 'Nema pronajdeni soodvetni veštini vo habot.',
      resultCount: (count, ms) => `${count} rezultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vremeto isteče: ${sources}`,
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Se instalira...',
      uninstall: 'Odstrani',
      uninstalling: 'Se odstranuva...',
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
      policyAllow: 'Dozvoljena instalacija',
      policyAsk: 'Pregled pre instalacije',
      policyBlock: 'Instalacija blokirana politikom',
      findings: count => `${count} nalaz${count === 1 ? '' : 's'}`,
      noFindings: 'Nema bezbednosnih nalaza.',
      installStarted: name => `Instalira se ${name}...`,
      uninstallStarted: name => `Deinstalira se ${name}...`,
      updateStarted: 'Ažuriraju se instalirane veštine...',
      actionFailed: 'Akcija veštine nije uspela',
      actionLog: 'Zapis akcije',
      loadFailed: 'Hub veština se nije učitao',
      previewFailed: 'Pregled veštine nije uspeo',
      scanFailed: 'Skeniranje bezbednosti nije uspelo',
      searchFailed: 'Pretraga huba nije uspela'
    }
  },
  starmap: {
    title: 'Grafikon memorije',
    subtitle: (nodes, clusters) => `${nodes} veština u ${clusters} kategorija`,
    close: 'Zatvori grafikon memorije',
    refresh: 'Osveži',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Korišćeno',
    filterLearned: 'Naučeno',
    viewGraph: 'Grafikon',
    loadFailed: 'Nije moguće učitati grafikon memorije',
    loading: 'Učitava se…',
    emptyTitle: 'Još ništa naučeno',
    emptyDesc: 'Kako OpenAmer gradi vještine i uspomene za tvoj posao, one se pojavljuju ovdje.',
    share: 'Podijeli mapu',
    shareHint:
      'Kopiraj kod da podijeliš ovu mapu, ili zalijepi jednu da je učitaš. Uključuje samo raspored, ne tvoj tekst uspomena ili vještina.',
    shareTitle: 'Uvezi / izvezi mapu',
    sharePlaceholder: 'Zalijepi kod mape…',
    copy: 'Kopiraj kod mape',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapu',
    importBtn: 'Učitaj',
    importEmpty: 'Zalijepi kod mape da bi je učitao.',
    importSuccess: nodes => `Učitana mapa sa ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'uvezena mapa',
    resetToMine: 'Nazad na moju mapu'
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Stablo agenata',
    subtitle: 'Aktivnost podagenata u živo za ovaj krug.',
    emptyTitle: 'Nema podagenata u živo',
    emptyDesc: 'Kad krug delegira posao, podagenti šalju svoj napredak ovdje.',
    running: 'Radi',
    failed: 'Neuspjelo',
    done: 'Gotovo',
    streaming: 'Strimuje',
    files: 'Fajlovi',
    moreFiles: count => `+${count} još fajlova`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} rabotnici`,
    workersActive: count => `${count} aktivni`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktivni`,
    failedCount: count => `${count} ne uspeale`,
    toolsCount: count => `${count} alati`,
    filesCount: count => `${count} fajlovi`,
    updatedAgo: age => `obnoveno ${age}`,
    ageNow: 'sega',
    ageSeconds: seconds => `pred ${seconds}s`,
    ageMinutes: minutes => `pred ${minutes}m`,
    ageHours: hours => `pred ${hours}č`,
    ageDays: days => `pred ${days}d`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} žeton`
  },
  commandCenter: {
    close: 'Zatvori komanden centar',
    paletteTitle: 'Komandna paleta',
    back: 'Nazad',
    searchPlaceholder: 'Prebaraj sesii, pogledi i akcii',
    goTo: 'Odi na',
    goToSession: 'Odi na sesija',
    branches: 'Granki',
    commands: 'Komandi',
    startInBranch: branch => `Nov razgovor vo ${branch}`,
    commandCenter: 'Komandni centar',
    appearance: 'Izgled',
    settings: 'Postojanja',
    changeTheme: 'Meni temu',
    changeColorMode: 'Meni režim na boje…',
    pets: {
      title: 'Ljubimci',
      placeholder: 'Traži ljubimci…',
      loading: 'Se včita galerija so petdex…',
      error: 'Ne se uspe do galerija so petdex.',
      staleBackend: 'Restartuj OpenAmer da koristiš ljubimci — backendot e pred ova funkcija.',
      empty: 'Nema soodvetni ljubimci.',
      turnOff: 'Isključi',
      turnOn: 'Uključi',
      installed: 'Postaveni',
      generatedTag: 'Generirani',
      adoptFailed: 'Ne se uspe posvoji toj ljubimec.',
      toggleFailed: 'Ne se uspe preključi ljubimecot.',
      noneAvailable: 'Nema ljubimci — izberi eden dolu za da postaviš.'
    },
    generatePet: {
      title: 'Generiraj ljubimec',
      placeholder: 'Opiši ljubimec za generiranje…',
      promptHint: 'Vpiši opis, pa pritisni Enter za da napraviš četiri izgleda.',
      readyHint: 'Pritisni Enter za da napraviš četiri izgleda od tvoj opis.',
      generate: 'Generiraj',
      generating: 'Generira…',
      retry: 'Probaj opet',
      hatch: 'Izlupi',
      spawning: 'Se stvara…',
      hatching: 'Se izlupi tvoj ljubimec…',
      hatchingSub: 'Go oživljuvam…',
      hatched: 'Se izlupi!',
      hatchRow: (_state, done, total) => `Crtam kadar ${done} od ${total}…`,
      hatchComposing: 'Go sklopuvam…',
      hatchSaving: 'Ušte malo…',
      namePlaceholder: 'Daj ime na ljubimecot',
      staleBackend: 'Ažuriraj go OpenAmer da pravi ljubimci.',
      backgroundHint: 'Možeš da zatvoriš ovo — OpenAmer će te izvesti kad bude gotovo.',
      slowProviderHint: 'Ovo može da traje nekolko minuti',
      remix: 'Preradi',
      remixConfirmTitle: 'Da preradiš ovaj izgled?',
      remixConfirmBody: 'Ovo stvara nov set nacrti so ovo kako početna točka. Može da traje nekolko minuti.',
      genericError: 'Stvaranjeto ne uspea — probaj opet ili izberi predlog.',
      referenceImageTooLarge: 'Slika za primer je prevelika. Koristi jedna pod 16 MB.',
      referenceImageInvalid: 'Ne mogo da se pročita ta slika za primer. Probaj PNG, JPG, WebP ili GIF.',
      adopt: 'Posvoji',
      startOver: 'Počni od početak'
    },
    installTheme: {
      title: 'Instaliraj temu…',
      pageTitle: 'Instaliraj temu',
      placeholder: 'Pretraži VS Code Marketplace...',
      loading: 'Se pretražuje Marketplace...',
      error: 'Ne može da se stigne do Marketplejsa.',
      empty: 'Nema temi što odgovaraju.',
      install: 'Instaliraj',
      installing: 'Instaliranje...',
      installed: 'Instalirano',
      installs: count => `${count} instalacii`
    },
    settingsFields: 'Polja postavki',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivirani razgovori',
    sections: {
      maintenance: 'Održavanje',
      sessions: 'Sesije',
      system: 'Sistem',
      usage: 'Upotreba'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, rezervne kopije, kurator i podaci o memoriji',
      sessions: 'Pretraži i upravljaj sesijama',
      system: 'Status, logovi i sistemske akcije',
      usage: 'Tokeni, trošak i aktivnost veština kroz vreme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Započni novu sesiju'
      },
      settings: {
        title: 'Postavke',
        detail: 'Namesti OpenAmer desktop'
      },
      skills: {
        title: 'Mogućnosti',
        detail: 'Veštine, alati i MCP serveri'
      },
      messaging: {
        title: 'Poruke',
        detail: 'Namesti Telegram, Slack, Discord i ostale'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj napraveni izlazi'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel za sesije',
        detail: 'Pretraži, zakači i upravljaj sesije'
      },
      system: {
        title: 'Sistemski panel',
        detail: 'Status gejtveja, logovi, restart/ažuriranje'
      },
      usage: {
        title: 'Panel za koristenje',
        detail: 'Tokeni, trošak i aktivnost veština'
      }
    },
    providerNavigate: 'Navigiraj',
    providerSessions: 'Sesije',
    refresh: 'Osveži',
    refreshing: 'Osvežuvanje...',
    noResults: 'Nema pronajdeni rezultati.',
    pinSession: 'Zakači sesiju',
    unpinSession: 'Otkači sesiju',
    exportSession: 'Izvezi sesiju',
    deleteSession: 'Izbriši sesiju',
    noSessions: 'Još nema sesija.',
    gatewayRunning: 'Gejtvej za abere radi',
    gatewayStopped: 'Gejtvej za abere zaustaven',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne sesije ${count}`,
    restartGateway: 'Restartiraj gejtvej',
    gatewayRestartFailed: 'Restart na gejtvej ne uspe.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'radi',
    actionDone: 'gotovo',
    actionFailed: 'ne uspea',
    actionStartedWaiting: 'Akcijata počna, čekame status...',
    loadingStatus: 'Se včituva status...',
    recentLogs: 'Skorešni logovi',
    noLogs: 'Još nema včitani logovi.',
    days: count => `${count}д`,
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
    noModelUsage: 'Još nema koristenje na modeli.',
    topSkills: 'Top veštini',
    noSkillActivity: 'Još nema aktivnost na veštini.',
    actions: count => `${count} akcii`,
    logFile: 'Log fajl',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filtriraj redove loga...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Pusti doktora',
      doctorDesc: 'Proveri zdravlje instalacije, konfiguracije i provajdera',
      securityAudit: 'Sigurnosna revizija',
      securityAuditDesc: 'Skeniraj konfiguraciju i veštine za rizične postavke',
      backup: 'Napravi rezervnu kopiju',
      backupDesc: 'Zipuj konfiguraciju, sećanja, veštine i sesije',
      debugShare: 'Deljenje debuga',
      debugShareDesc: 'Otpremi zakrivljeni izveštaj + logove, dobij linkove za deljenje (automatski se briše za 6h)',
      debugShareRunning: 'Otpremanje debag izveštaja...',
      debugShareLinks: 'Linkovi za deljenje',
      debugShareFailed: 'Deljenje debuga nije uspelo',
      copyLink: 'Kopiraj link',
      linkCopied: 'Link je kopiran',
      curator: 'Kurator veština',
      curatorDesc: 'Pozadinska revizija koja arhivira stare veštine napravljene od agenta',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Isključeno',
      curatorLastRun: when => `Zadnje pokretanje ${when}`,
      curatorNeverRan: 'Nikad nije pokrenuto',
      pause: 'Pauziraj',
      resume: 'Nastavi',
      runNow: 'Pokreni sad',
      memoryData: 'Memorijski podatoci',
      memoryDataDesc: 'Vgradeni memorijski fajlovi što se ubacuju u svaku sesiju',
      memoryProvider: name => `Aktiven provajder: ${name}`,
      builtinMemory: 'vgraden',
      memoryFile: 'Memorija na agent (MEMORY.md)',
      userFile: 'Korisnički profil (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Resetiraj memoriju',
      resetUser: 'Resetiraj profil',
      resetAll: 'Resetiraj oba',
      resetConfirm: target => `Izbriši ${target}? Ovo ne može da se vrati.`,
      resetDone: files => `Izbrišano ${files}.`,
      resetFailed: 'Ne uspea resetiranje na memoriju',
      actionStarted: name => `${name} poče — pratim log...`,
      actionFailed: name => `${name} ne uspe da počne`,
      running: 'Radi...',
      viewLog: 'Log na akcije'
    }
  },
  messaging: {
    search: 'Pretraži abere...',
    loading: 'Učitavam platforme za abere...',
    loadFailed: 'Ne uspea učitavanje platformi za abere',
    states: {
      connected: 'Povezano',
      connecting: 'Povezuje se',
      disabled: 'Isključeno',
      fatal: 'Greška',
      gateway_stopped: 'Aberovna kapija je zaustavljena',
      not_configured: 'Treba postavka',
      pending_restart: 'Treba restartovanje',
      retrying: 'Pokušava opet',
      startup_failed: 'Pokretanje nije uspelo'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Restartuj kapiju za abere iz statusne trake da bi ova promena bila primenjena.',
    hintGatewayStopped: 'Pokreni kapiju za abere iz statusne trake da se povežeš.',
    credentialsSet: 'Kredencijali su postavljeni',
    needsSetup: 'Treba postavka',
    gatewayStopped: 'Aberovna kapija je zaustavljena',
    getCredentials: 'Uzmi svoje kredencijale',
    openSetupGuide: 'Otvori vodič za podešavanje',
    required: 'Obavezno',
    recommended: 'Preporučeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded: 'Ova platforma ne treba token ovde. Koristi vodič za podešavanje gore, pa ga uključi dole.',
    enabled: 'Uključeno',
    disabled: 'Isključeno',
    unsavedChanges: 'Nespremljene promene',
    saving: 'Sačuvava se...',
    saveChanges: 'Sačuvaj promene',
    saved: 'Sačuvano',
    replaceValue: 'Zameni trenutnu vrednost',
    openDocs: 'Otvori dokumentaciju',
    clearField: key => `Očisti ${key}`,
    enableAria: name => `Uključi ${name}`,
    disableAria: name => `Isključi ${name}`,
    platformEnabled: name => `${name} uključen`,
    platformDisabled: name => `${name} isključen`,
    restartToApply: 'Ova promena stupa na snagu posle restarta gejveja.',
    setupSaved: name => `Podešavanje ${name} sačuvano`,
    restartToReconnect: 'Nove prijave stupaju na snagu posle restarta gejveja.',
    keyCleared: key => `${key} očišćeno`,
    setupUpdated: name => `Podešavanje ${name} je ažurirano.`,
    failedUpdate: name => `Ažuriranje ${name} nije uspelo`,
    failedSave: name => `Čuvanje ${name} nije uspelo`,
    failedClear: key => `Čišćenje ${key} nije uspelo`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi bota preko @BotFather, pa zalijepi token koji ti da.',
        placeholder: 'Zalijepi token Telegram bota'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozvoljeni ID-ovi korisnika Telegrama',
        help: 'Preporučeno. Numerički ID-ovi odvojeni zarezom sa @userinfobot. Bez ovoga, svako može da ti piše na DM.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proksija',
        help: 'Samo treba na mrežama gde je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi aplikaciju u Discord Developer Portal, dodaj bota, pa zalijepi njegov token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozvoljeni ID-ovi korisnika Discorda',
        help: 'Preporučeno. ID-ovi korisnika Discorda odvojeni zarezom.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil odgovora',
        help: 'prvo, sve ili isključeno.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim na Discordu',
        help: 'Samo za razvoj. Kad je uključeno, svako može da šalje poruke botu bez spiska dozvoljenih.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID domaćeg kanala',
        help: 'Kanal gde bot šalje poruke unapred (izlaz cron-a, podsetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ime domaćeg kanala',
        help: 'Prikazano ime domaćeg kanala u zapisima i izlazu stanja.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim na iMessageu',
        help: 'Kad je uključeno, preskoči spisak dozvoljenih za BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim na Mattermostu'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Domaći kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim na QQ-u'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Domaći kanal za QQ',
        help: 'Podrazumevani kanal ili grupa za slanje cron-a.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ime domaćeg kanala za QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bota za Slack',
        help: 'Koristi token bota iz OAuth & Permissions posle instaliranja Slack aplikacije.',
        placeholder: 'Zalepi token bota za Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikacije za Slack',
        help: 'Koristi token aplikacije potreban za Socket Mode.',
        placeholder: 'Zalepi token aplikacije za Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID-ovi dozvoljenih korisnika za Slack',
        help: 'Preporučeno. ID-ovi korisnika za Slack odvojeni zarezom.'
      },
      MATTERMOST_URL: {
        label: 'URL servera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token za bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozvoljeni ID korisnika',
        help: 'Preporučeno. ID korisnika Mattermost, odvojeni zarezom.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL domaćeg servera',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token za pristup'
      },
      MATRIX_USER_ID: {
        label: 'ID korisnika bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozvoljeni ID korisnika Matrixa',
        help: 'Preporučeno. ID korisnika u formatu @korisnik:server, odvojeni zarezom.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL mosta za Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL od pokrenutog signal-cli REST mosta.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Broj telefona',
        help: 'Broj registrovan so signal-cli mostom.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoljeni korisnici Signala',
        help: 'Preporučeno. Identifikatori Signala, odvojeni zarezom.'
      },
      WHATSAPP_ENABLED: {
        label: 'Uključi most za WhatsApp',
        help: 'Postavlja se automatski so prekidačem ispod. Nemoj dirati, osim ako znaš da ti treba.'
      },
      WHATSAPP_MODE: {
        label: 'Način mosta'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoljeni korisnici WhatsAppa',
        help: 'Preporučeno. Brojevi telefona ili ID-ovi WhatsAppa, odvojeni zarezom.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Traži webhookove...',
    loading: 'Učitavanje webhookova...',
    loadFailed: 'Webhookovi se nisu učitali',
    subscriptions: (count: number) => `Pretplate (${count})`,
    hint: 'Promjene abonimeja se odmah primjenjuju kad prijemnik radi. Isključene abonimeje odbacuju dolazne događaje.',
    empty: 'Još nema webhook abonimeja.',
    disabledTitle: 'Webhook prijemnik isključen',
    disabledBody:
      'Webhookovi imaju svoju platformu gejtveja. Uključi ih ovdje da bi se primali dolazni HTTP događaji; kanali za čet trebaju samo kad se abonimeja šalje u Telegram, Discord, Slack ili drugi kanal.',
    enable: 'Uključi webhookove',
    enabling: 'Uključuje se...',
    enabled: (name: string) => `Omogućeno: "${name}"`,
    disabled: (name: string) => `Onemogućeno: "${name}"`,
    enableRow: 'Uključi',
    disableRow: 'Isključi',
    delete: 'Obriši',
    deleting: 'Briše se...',
    deleted: 'Webhook obrisan',
    deleteTitle: 'Obriši webhook',
    deleteDescPrefix: 'Ovo će trajno obrisati ',
    deleteDescSuffix: '. Ovo se ne može vratiti.',
    deleteFailed: (name: string) => `Ne može se izbrisati "${name}"`,
    toggleFailed: (name: string) => `Ne može se ažurirati "${name}"`,
    newSubscription: 'Nova abonimeja',
    restarting: 'Gejtvej se restartuje...',
    restartNeeded: 'Webhookovi su uključeni, ali gejtvej još treba restart prije nego prijemnik može doći na mrežu.',
    restartGateway: 'Restartuj gejtvej',
    restartingGateway: 'Restartuje se...',
    restartFailed: (detail: string) => `Restart gateway-a nije uspel${detail}`,
    enabledRestarting: 'Vebhuki omogoreni; gejtvej se restarte...',
    all: '(site)',
    deliverOnly: 'samo da isporuči',
    createdTitle: 'Pretplata napravjena',
    createdSecretHint: 'Kopiraj tajnu sada — se pokazuje samo jednom.',
    webhookUrl: 'Adresa vebhoka',
    secretOnce: 'Tajna (se pokazuje samo jednom)',
    done: 'Gotovo',
    fieldName: 'Ime',
    fieldNamePlaceholder: 'npr. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Šta ovaj vebhook radi (opcijono)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'odvojeno zarezom, ostavi prazno za sve',
    fieldSkills: 'Vještine',
    fieldSkillsPlaceholder: 'imena vještina odvojena zarezom (opcijono)',
    fieldDeliver: 'Isporuči ka',
    fieldDeliverOnly: 'Samo isporuči sadržaj',
    fieldPrompt: 'Uputstvo',
    fieldPromptPlaceholder: 'Uputstva za agjenta kad se ovaj vebhook aktivira (opcijono)',
    nameRequired: 'Ime treba',
    create: 'Napravi',
    creating: 'Pravi se...',
    created: 'Napravljeno',
    createFailed: (detail: string) => `Ne može se napraviti: ${detail}`,
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Zapis',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta',
      github_comment: 'Komentar na GitHab'
    }
  },
  profiles: {
    close: 'Zatvori profile',
    nameHint: 'Mala slova, cifre, crtice i donje crte. Trebe da počne so slovo ili cifra.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Traži profile...',
    loading: 'Učitavam profile...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Pokaži sve profile',
    switchToProfile: name => `Prefrli na ${name}`,
    manageProfiles: 'Upravljaj profilima…',
    actionsFor: name => `Radnje za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    autoColor: 'Avtomatski',
    noProfiles: 'Još nema profila.',
    selectPrompt: 'Izaberi profil da vidiš njegove detalje.',
    refresh: 'Osveži profile',
    refreshing: 'Osvežuvanje profila',
    default: 'standardno',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'okruženje',
    defaultBadge: 'Standardno',
    rename: 'Preimenuvaj',
    renameMenu: 'Preimenuvaj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavuvanje',
    copying: 'Kopiranje...',
    modelLabel: 'Model',
    skillsLabel: 'Veštini',
    notSet: 'Ne e postaveno',
    soulDesc: 'Sistemskiot prompt i instrukciite za personata vgradeni vo ovoj profil.',
    soulOptional: 'opcionalno',
    soulPlaceholder: mode => `Sistemskiot prompt / personata za ovoj profil.
Ostavi prazno za da se zadrži standardnoto ${mode}.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nezačuvani promeni',
    loadingSoul: 'Učitavanje SOUL.md...',
    emptySoul: 'Prazno SOUL.md — počni da ja pišuvaš personata...',
    saving: 'Začuvuvanje...',
    saveSoul: 'Začuvaj SOUL.md',
    deleteTitle: 'Da se izbriše profilot?',
    deleteDescPrefix: 'Ovo će obrisati ',
    deleteDescMid: ' i ukloniti njegov ',
    deleteDescSuffix: ' direktorijum. Ovo se ne može poništiti.',
    deleting: 'Briše se...',
    createDesc: 'Profili su nezavisni OpenAmer okruženja: odvojena konfiguracija, vještine i SOUL.md.',
    nameLabel: 'Ime',
    cloneFrom: 'Kloniraj iz',
    cloneFromNone: 'Ništa (prazno)',
    cloneFromDesc: 'Kopira konfiguraciju, vještine i SOUL.md iz izabranog izvornog profila.',
    cloneFromDefault: 'Kloniraj iz podrazumijevanog',
    cloneFromDefaultDesc: 'Kopira konfiguraciju, vještine i SOUL.md iz tvog podrazumijevanog profila.',
    invalidName: hint => `Pogrešno ime. ${hint}`,
    nameRequired: 'Ime je obavezno.',
    creating: 'Kreira se...',
    createAction: 'Kreiraj profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje mijenja direktorijum profila i sve skripte omotača u .',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenovaje se...',
    created: 'Profil je kreiran',
    renamed: 'Profil je preimenovan',
    deleted: 'Profil je obrisan',
    setupCopied: 'Setup komanda je kopirana',
    soulSaved: 'SOUL.md je sačuvan',
    failedLoad: 'Ne uspea da se včitaat profili',
    failedDelete: 'Ne uspea da se izbriše profil',
    failedCopy: 'Ne uspea da se kopira komandata za namestuvanje',
    failedLoadSoul: 'Ne uspea da se včita SOUL.md',
    failedSaveSoul: 'Ne uspea da se začuva SOUL.md',
    failedCreate: 'Ne uspea da se sozdade profil',
    failedRename: 'Ne uspea da se preimenuva profil'
  },
  cron: {
    close: 'Zatvori kron',
    title: 'Zakažani raboti',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Prebaraj kron raboti...',
    loading: 'Se včituvaat kron raboti...',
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
      '0': 'Nedelja',
      '1': 'Ponedelnik',
      '2': 'Utornik',
      '3': 'Sreda',
      '4': 'Četvrtok',
      '5': 'Petok',
      '6': 'Sabota',
      '7': 'Nedelja'
    },
    dayFallback: value => `den ${value}`,
    everyDayAt: time => `Sekoj den vo ${time}`,
    weekdaysAt: time => `Rabotni dni vo ${time}`,
    everyDayOfWeekAt: (day, time) => `Na sekoi ${day} vo ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mjesecno na den ${dayOfMonth} u ${time}`,
    topOfHour: 'Na vrh svakog časa',
    everyHourAt: minute => `Svaki čas u :${minute}`,
    newCron: 'Novi cron',
    emptyDescNew:
      'Zakaži prompt da se izvrši po cron izrazu. OpenAmer će ga izvršit i dostavit rezultate na odredište koje odabereš.',
    emptyDescSearch: 'Probaj so širokim upitom.',
    emptyTitleNew: 'Još nema zakaženih poslova',
    emptyTitleSearch: 'Nema poklapanja',
    last: 'Prošli:',
    next: 'Sljedeći:',
    noRuns: 'Još nema izvršenja',
    manage: 'Upravljaj',
    showRuns: 'Prikaži izvršenja',
    hideRuns: 'Sakrij izvršenja',
    runHistory: 'Istorija izvršenja',
    actionsFor: title => `Akcije za ${title}`,
    actionsTitle: 'Akcije cron posla',
    resume: 'Nastavi cron',
    pause: 'Pauziraj cron',
    resumeTitle: 'Nastavi',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni sada',
    edit: 'Izmijeni cron',
    deleteTitle: 'Obrisat cron posao?',
    deleteDescPrefix: 'Ovo će uklonit ',
    deleteDescSuffix: ' za navek. Će prestane da se aktivira vednaš.',
    deleting: 'Briše se...',
    resumed: 'Kronot prodolžen',
    paused: 'Kronot pauziran',
    triggered: 'Kronot aktiviran',
    deleted: 'Kronot izbrisan',
    created: 'Kronot napraven',
    updated: 'Kronot obnoven',
    failedLoad: 'Ne uspea da se včitaat kron zadačite.',
    failedUpdate: 'Ne uspea da se obnovi kron zadačata.',
    failedTrigger: 'Ne uspea da se aktivira kron zadačata.',
    failedDelete: 'Ne uspea da se izbriše kron zadačata.',
    failedSave: 'Ne uspea da se začuva kron zadačata.',
    editTitle: 'Uredi kron zadača',
    createTitle: 'Nova kron zadača',
    editDesc: 'Obnovi go rasporedot, promptot ili celta za dostava. Promenite važat pri slednoto puštanje.',
    createDesc:
      'Zakaži prompt da se izvršuva avtomatično. Koristi kron sintaksa ili prirodna fraza kako „na sekoi 15 minuti“.',
    nameLabel: 'Ime',
    namePlaceholder: 'Utrinski pregled',
    promptLabel: 'Prompt',
    promptPlaceholder: 'Sumiraj gi moite nepročitani Slak niški i prati mi gi najdobrite 5 po e-pošta...',
    frequencyLabel: 'Čestota',
    deliverLabel: 'Dostavi do',
    deliverNeedsHomeChannel: 'prvo postavi domašen kanal',
    modelLabel: 'Model',
    modelDefault: 'Standardno (globalen model)',
    customScheduleLabel: 'Svoj raspored',
    customPlaceholder: '0 9 * * * ili rabotni dni vo 9 sabajle',
    customHint: 'Kron izraz, ili frazi kako „seki čas“ ili „rabotni dni vo 9 sabajle“.',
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
      scheduling: 'Zakažuvanje...',
      scheduled: 'Šablonot e zakažan',
      loading: 'Včituvanje šabloni...',
      failedLoad: 'Ne uspea včituvanjeto na šablonite',
      emptyTitle: 'Nema dostapni šabloni',
      emptyDesc: 'Na ovoj bekend nema dostapni šabloni za avtomatizacija.'
    },
    runOk: 'Dobro',
    runFailed: 'Propalo'
  },
  artifacts: {
    search: 'Traži artefakti...',
    refresh: 'Osveži artefakti',
    refreshing: 'Osvežuvanje artefakti',
    indexing: 'Indeksiranje skorešni artefakti od sesija',
    tabAll: 'Site',
    tabImages: 'Sliki',
    tabFiles: 'Fajlovi',
    tabLinks: 'Linkovi',
    noArtifactsTitle: 'Nema najdeni artefakti',
    noArtifactsDesc: 'Generirani sliki i fajlovski izlezi će se pojavat tuka koga sesiite će gi sozdadat.',
    failedLoad: 'Ne uspea včituvanje na artefakti',
    openFailed: 'Ne uspea otvoranje',
    itemsImage: 'sliki',
    itemsLink: 'linkovi',
    itemsFile: 'fajlovi',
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
    kindFile: 'fajl',
    kindLink: 'veza',
    chat: 'Čat',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj putanju'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesija',
      skills: 'Mogućnosti',
      messaging: 'Porake',
      artifacts: 'Artefakti'
    },
    searchAria: 'Traži sesije',
    searchPlaceholder: 'Traži sesije…',
    clearSearch: 'Obriši traženje',
    noMatch: query => `Nema sesije što odgovara na “${query}”.`,
    results: 'Rezultati',
    pinned: 'Zakačeni',
    sessions: 'Sesije',
    cronJobs: 'Kron zadači',
    groupAriaGrouped: 'Pokaži sesije kao jeden spisok',
    groupAriaUngrouped: 'Grupiraj sesije spored raboten prostor',
    showProjects: 'Pokaži projekte',
    showSessions: 'Pokaži sesije',
    groupTitleGrouped: 'Razgrupiraj sesije',
    groupTitleUngrouped: 'Grupiraj spored raboten prostor',
    allPinned: 'Sov tu je sve zakačeno. Otkači čat da se pokaže u skorašnjim.',
    shiftClickHint: 'Shift-klikni na čat da ga zakačiš',
    noWorkspace: 'Nema radnog prostora',
    noProject: 'Nema projekta',
    projectEmpty: 'Još nema sesija',
    noSessions: 'Još nema sesija',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Nov projekat',
      createTitle: 'Nov projekat',
      createDesc: 'Daj ime radnom prostoru i dodaj jedan ili više fascikli.',
      renameTitle: 'Preimenuj projekat',
      addFolderTitle: 'Dodaj fasciklu',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Fascikli',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čemu je ovaj projekat? (snimano u IDEA.md)',
      ideaGenerate: 'Napravi ideju',
      ideaGenerating: 'Generišem…',
      ideaShuffle: 'Izmešaj šablone',
      noFolders: 'Još nema dodanih fascikli.',
      addFolder: 'Dodaj fasciklu',
      primaryBadge: 'glavna',
      removeFolder: 'Ukloni',
      create: 'Napravi',
      menu: 'Akcije projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Izgled',
      noColor: 'Bez boja',
      menuAddFolder: 'Dodaj papka',
      menuSetActive: 'Postavi aktivna',
      menuDelete: 'Izbriši',
      reveal: 'Pokaži vo papka',
      copyPath: 'Kopiraj pat',
      removeFromSidebar: 'Sakrij od stranična lenta',
      createFailed: 'Ne može da se sozdade proekt',
      staleBackend:
        'Ažuriraj go OpenAmer bekendot da pravi proekti — tvojot bekend e postar od ovaa desktop aplikacija (Postavke → Ažuriranja → Bekend).',
      deleteConfirm:
        'Ova go briše začuvaniot proekt od OpenAmer. Fajlovite, git repozitorite i rabotnite drva ostanuvaat nedopreni.',
      startWork: 'Novo rabotno drvo',
      newWorktreeTitle: 'Novo rabotno drvo',
      newWorktreeDesc: 'Imenuvaj ja grankata za ova rabotno drvo.',
      branchPlaceholder: 'na pr. moja-funkcija',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Baraj granki…',
      baseBranchNone: 'Ne se najdeni granki',
      startWorkFailed: 'Ne može da se sozdade rabotno drvo',
      convertBranch: 'Pretvori granka…',
      convertBranchTitle: 'Pretvori granka',
      convertBranchDesc: 'Otvori izvlečeni granki ili sozdaj rabotno drvo za slobodna granka.',
      convertBranchPlaceholder: 'Baraj granki…',
      convertBranchInstead: 'Pretvori postoečka granka',
      branchOpenExisting: 'otvorena',
      branchSwitchHome: 'smeni doma',
      branchCreateWorktree: 'novo rabotno drvo',
      branchesLoading: 'Tovaram grane…',
      noBranches: 'Nema najdeni grane',
      removeWorktree: 'Otstrani rabotno drvo',
      removeWorktreeFailed: 'Ne može da se otstrani rabotnoto drvo (nezakomičeni promeni?)',
      removeWorktreeConfirm:
        'Otstrani go od git (go briše direktoriumot na rabotnoto drvo; granata ostanuva), ili samo skrij lentata od straničniot panel i ostavi go rabotnoto drvo na disk.',
      removeWorktreeDirty:
        'Ova rabotno drvo ima nezakomičeni promeni. Otstrani go nasila (gi otfrla tie promeni), ili samo skrij lentata i zadrži go na disk.',
      forceRemove: 'Otstrani nasila',
      enter: label => `Otvori ${label}`,
      reorder: label => `Prenaredi ${label}`,
      toggle: label => `Prekluči ${label} sesii`,
      back: 'Site proekti'
    },
    newSessionIn: label => `Nova sesija vo ${label}`,
    showMoreIn: (count, label) => `Pokaži ${count} poveće vo ${label}`,
    loading: 'Tovaram…',
    loadMore: 'Tovari poveće',
    loadCount: step => `Tovari ${step} poveće`,
    row: {
      pin: 'Zakači',
      unpin: 'Otkači',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Grana',
      rename: 'Preimenuvaj',
      archive: 'Arhiviraj',
      newWindow: 'Nov prozor',
      hideTabBar: 'Sakrij traku tabova',
      openInNewTab: 'Otvori u nov tab',
      openInSplit: 'Otvori podeljeno',
      copyIdFailed: 'Ne moža da kopira ID sesije',
      actionsFor: title => `Akcije za ${title}`,
      sessionActions: 'Akcije sesije',
      sessionRunning: 'Sesija radi',
      needsInput: 'Trebe tvoj unos',
      waitingForAnswer: 'Čeka tvoj odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinski zadatak radi',
      handoffOrigin: platform => `Predato od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje ne uspe',
      renameTitle: 'Preimenuj sesiju',
      renameDesc: 'Daj ovom čatu naslov za pamćenje. Ostavi prazno za brišenje.',
      untitledPlaceholder: 'Sesija bez naslov',
      untitledChat: id => `Čat ${id}`,
      ageNow: 'sega',
      ageDay: 'д',
      ageHour: 'č',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Porano danas',
      yesterday: 'Včera',
      thisWeek: 'Ranije ove nedelje',
      lastWeek: 'Prošle nedelje',
      thisMonth: 'Ranije ovog meseca'
    }
  },
  composer: {
    message: 'Aber',
    wakingProfile: profile => `Budim se ${profile}…`,
    placeholderStarting: 'Pokrećem OpenAmer...',
    placeholderReconnecting: 'Ponovo se povezujem so OpenAmer…',
    placeholderFollowUp: 'Pošalji nastavak',
    newSessionPlaceholders: [
      'Što gradimo?',
      'Daj OpenAmer zadatak',
      'Što ti je na umu?',
      'Opiši što ti trebe',
      'Što da rešimo?',
      'Pitaj što bilo',
      'Počni so cel'
    ],
    followUpPlaceholders: [
      'Pošalji nastavak',
      'Dodaj više kontekst',
      'Doteraj zahtev',
      'Što dalje?',
      'Teraj dalje',
      'Turni ga dalje',
      'Doteraj ili nastavi'
    ],
    startVoice: 'Počni glasoven razgovor',
    queueMessage: 'Stavi aber u red',
    steer: 'Upravuvaj so segašnoto izvršuvanje',
    stop: 'Zaustavi',
    send: 'Pošalji',
    speaking: 'Zbori',
    transcribing: 'Prepišue',
    thinking: 'Misli',
    muted: 'Utišano',
    listening: 'Sluša',
    muteMic: 'Utišaj mikrofon',
    unmuteMic: 'Odmutiraj mikrofon',
    stopListening: 'Zaustavi slušanje i pošalji',
    stopShort: 'Zaustavi',
    endConversation: 'Završi glasoven razgovor',
    endShort: 'Završi',
    stopDictation: 'Zaustavi diktiranje',
    transcribingDictation: 'Prepišue diktiranje',
    voiceDictation: 'Glasovno diktiranje',
    speakReplies: 'Čitaj odgovori naglas',
    stopSpeakingReplies: 'Zaustavi čitanje odgovori naglas',
    lookupLoading: 'Pretražue…',
    lookupNoMatches: 'Nema rezultati.',
    lookupTry: 'Probaj',
    lookupOr: 'ili',
    commonCommands: 'Česti komandi',
    hotkeys: 'Kratenki',
    helpFooter: 'otvara cel panel · bekspejs zatvara',
    commandDescs: {
      '/help': 'cel spisok na komandi + kratenki',
      '/clear': 'započni nova sesija',
      '/resume': 'prodolži prethodna sesija',
      '/details': 'kontrola na nivoto na detali na transkriptot',
      '/copy': 'kopiraj izbor ili posleden aber od asistentot',
      '/quit': 'izlezi od OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj fajlovi, papki, URL-a, git',
      'composer.slash': 'paleta na komandi so kosa crta',
      'composer.help': 'ova brzo pomagalo (izbriši za zatvoranje)',
      'composer.sendNewline': 'prati · Šift+Enter za nov red',
      'composer.sendQueued': 'prati sleden zakažan red',
      'keybinds.openPanel': 'site kratenki na tastaturata',
      'composer.cancel': 'zatvori popap · otkaži izvršuvanje',
      'composer.history': 'cikliraj popap / istorija'
    },
    attachUrlTitle: 'Prikači URL',
    attachUrlDesc: 'OpenAmer će ja donese stranicata i će ja vkluči kako kontekst za ovoj red.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Vkluči cel URL, na pr. ',
    attach: 'Prikači',
    queued: count => `${count} Zakažano`,
    queuedPaused: count => `${count} Zakažano — pauzirano`,
    attachmentOnly: 'Red samo so prilog',
    emptyTurn: 'Prazen red',
    attachments: count => `${count} prilog${count === 1 ? '' : 's'}`,
    editingInComposer: 'Ureduvanje vo kompozer',
    editingQueuedInComposer: 'Ureduvanje na čekaniot red vo kompozer',
    queueEdit: 'Uredi',
    queueSendNext: 'Sledno',
    queueSend: 'Prati',
    queueDelete: 'Izbriši',
    queueResume: 'Prodolži',
    queueResumeTip: 'Zapreno so Stop — prodolži da gi pratiš čekanite redovi',
    queueStuckTitle: 'Čekaniot aber ne e pratien',
    queueStuckBody: 'Čekaniot red sekojaš ne se prati. Ušte e vo redicata — probaj da go pratiš pak.',
    previewUnavailable: 'Pregledot ne e dostapen',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Ne može da se pregleda ${label}`,
    removeAttachment: label => `Otstrani ${label}`,
    dictating: 'Diktiruem',
    preparingAudio: 'Spremam audio',
    speakingResponse: 'Zboruem odgovor',
    readingAloud: 'Čitam na glas',
    themeSuggestions: 'Predlozi za temi na desktopot',
    noMatchingThemes: 'Nema soodvetni temi.',
    themeTryPre: 'Probaj ',
    themeTryPost: '.',
    attachLabel: 'Prikači',
    files: 'Fajlovi…',
    folder: 'Fascikla…',
    images: 'Slikë…',
    pasteImage: 'Umetni sliku',
    url: 'URL…',
    promptSnippets: 'Laboratorija za promptë…',
    tipPre: 'Tip: unesite ',
    tipPost: ' da vnesete fajlove u tekstu.',
    snippetsTitle: 'Isječci prompta',
    snippetsDesc: 'Izaberi početni prompt da ga ubaciš u polje za pisanje.',
    dropFiles: 'Pusti fajlove da ih priložiš',
    dropSession: 'Pusti da povežeš ovaj razgovor',
    snippets: {
      codeReview: {
        label: 'Pregled koda',
        description: 'Preveri trenutnu promjenu za regresije, izgubljene rubne slučajeve i nedostajuće testove.',
        text: 'Molim te, pregledaj ovo za greške, regresije i nedostajuće testove.'
      },
      implementationPlan: {
        label: 'Plan implementacije',
        description: 'Nacrtaj pristup prije nego dodirneš kod, da promjena ostane jasna.',
        text: 'Molim te, napravi kratak plan implementacije prije promjene koda.'
      },
      explainThis: {
        label: 'Objasni ovo',
        description: 'Prođi korak po korak kako radi izabrani kod i daj linkove na ključne fajlove.',
        text: 'Molim te, objasni kako ovo radi i pokaži mi ključne fajlove.'
      }
    },
    promptLab: {
      title: 'Laboratorija za promptë',
      description: 'Traži, pregledaj po temama, ili sačuvaj svoje promptë.',
      searchPlaceholder: 'Nađi promptë',
      saved: 'Sačuvani prompti',
      savedEmpty: 'Još nema sačuvanih prompta',
      topicsTitle: 'Teme',
      showLess: 'Pokaži manje',
      showMore: 'Pokaži više',
      filterAll: 'Sve',
      filterCore: 'OpenAmer',
      filterOwn: 'Moje',
      empty: 'Nema pronajden prompt',
      emptyHint: 'Izaberi drugu temu ili obriši pretragu.',
      newPrompt: 'Nov prompt',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Tekst na promptot so [mesta za zamena]',
      savePrompt: 'Začuvaj prompt',
      cancelPrompt: 'Otkaži',
      bookmark: 'Obeleži prompt',
      unsavePrompt: 'Otstrani obeležuvač',
      removePrompt: 'Izbriši prompt',
      suggestedByCore: 'Predloženo od OpenAmer',
      createdByYou: 'Sozdadeno od tebe',
      insertHint: 'na prompt go vnesuva vo sostavuvačot',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Prašaj',
        assist: 'Pomogni',
        followUp: 'Prodolženie',
        code: 'Kod',
        create: 'Sozdaj',
        edit: 'Uredi',
        learn: 'Nauči',
        optimize: 'Optimiziraj',
        personalize: 'Prilagodi',
        prepare: 'Pripravi',
        troubleshoot: 'Rješaj probleme'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Poređi analizu so pomoć AI so ručnom analizom za [purpose]: prednosti, slabe točke i koja metoda pobjeđuje u kojem slučaju.',
          title: 'Poređi AI so ručnom analizom'
        },
        'compare-options': {
          body: 'Napiši prednosti i nedostatke [Option A] i [Option B] za [project] po istim kriterijima, pa preporuči jedan so razlogom.',
          title: 'Odmjeri opcije A i B'
        },
        'compare-history': {
          body: 'Poređi kako su [projects or approaches] radili u [time range] i izvuci pouke koje još vrijede.',
          title: 'Poređi prošle rezultate'
        },
        'summarize-differences': {
          body: 'Sažmi ključne razlike između [tool 1] i [tool 2] za [use case] u tabeli: sposobnost, trošak, trud, rizik.',
          title: 'Sažmi razlike između alata'
        },
        'root-cause': {
          body: 'Analiziraj [symptom] i odvoji korijenski uzrok od nuspojave. Za svaku hipotezu navedi provjeru koja bi je oborila.',
          title: 'Odvoji uzrok od simptoma'
        },
        'measure-claim': {
          body: 'Moja tvrdnja je [claim]. Odredi točno mjerenje koje bi je dokazalo ili oborilo, pa ga izvrši i prijavi broj.',
          title: 'Pretvori tvrdnju u mjerenje'
        },
        'clarify-scope': {
          body: 'Prije nego što implementiraš [task], pitaj me pet pitanja čiji bi odgovori najviše promijenili dizajn.',
          title: 'Pojasni prije izrade'
        },
        'challenge-assumptions': {
          body: 'Napiši sve pretpostavke koje ovaj plan ima o [area]. Označi koje su provjerene a koje su nagađanja.',
          title: 'Otkrij skrivene pretpostavke'
        },
        'whats-missing': {
          body: 'Šta nedostaje ovdje da [goal] bude gotov? Posebno navedi praznine u dokazima, testovima, dokumentaciji i rješavanju grešaka.',
          title: 'Šta još nedostaje'
        },
        'decision-record': {
          body: 'Napiši kratak zapis odluke za [decision]: kontekst, razmatrane opcije, izbor, posljedice i šta bi ga promijenilo.',
          title: 'Napiši zapis odluke'
        },
        'second-opinion': {
          body: 'Aktivna so skeptičen pregledač na [plan ili kod]. Kade bi se obetel da prvi pukne, i koja je najjeftinija zaštita od toga?',
          title: 'Zemni drugo mislenje'
        },
        'plan-my-day': {
          body: 'Sortiraj otvorenite raboti vo ovoj projekta po udar i izberi tri stvari ki treba da gi napravim denes, so razlog za sekoe.',
          title: 'Planiraj moj den'
        },
        'summarize-thread': {
          body: 'Sumiraj ovoj razgovor: doneseni odluki, otvoreni prašanja, i što se sljedi događa. Drži ga pod 150 riječi.',
          title: 'Sumiraj ovoj nit'
        },
        'draft-reply': {
          body: 'Napiši odgovor na [poruka] mojim glasom: kratko, faktično, bez ćutanja. Imejuj jednu stvar koju mi i dalje treba od njih.',
          title: 'Napiši odgovor'
        },
        checklist: {
          body: 'Pretvori [cil] vo uredjenu listu sa korakom za provjeru za sekoj stvar, da niko ne može da se označi gotovo bez dokaza.',
          title: 'Pretvori ovo vo listu'
        },
        'meeting-notes': {
          body: 'Pretvori ove bilješke vo akcije sa vlasnikom i sljedećim korakom, pa izlistaj što je i dalje neodlučeno.',
          title: 'Bilješke vo akcije'
        },
        'resume-work': {
          body: 'Pročitaj trenutno stanje ove projekta i reci mi tačno kade smo stali, što je provjereno, i koji je jedini sljedeći korak.',
          title: 'Nastavi kade smo stali'
        },
        'find-open-todos': {
          body: 'Pretraži ovu projekta za TODO, FIXME i nedovršene kodne puteve, pa ih rangiraj po riziku ako se ostave.',
          title: 'Nađi otvorene konce'
        },
        'recap-session': {
          body: 'Sumiraj prošlu sesiju na [tema]: što se promijenilo na disku, što je samo tvrđeno, i što i dalje treba dokaz.',
          title: 'Sumiraj prošlu sesiju'
        },
        'catch-up-changes': {
          body: 'Pokaži mi što se promijenilo u ovom repozitoriju od [datum ili komit], i odvoji promjene u ponašanju od refaktoringa i formatiranja.',
          title: 'Uhvati promjene'
        },
        'restore-context': {
          body: 'Obnovi moj kontekst za [zadatak] iz repozitorija i bilješki: šta radi, kako se testira, i kade obično pukne.',
          title: 'Obnovi moj kontekst'
        },
        'code-review': {
          body: 'Pregledaj trenutnu promjenu za regresije, ispuštene rubne slučajeve i nedostajuće testove. Prijavi nalaze po ozbiljnosti, sa fajlom i linijom.',
          title: 'Pregled koda'
        },
        'implementation-plan': {
          body: 'Napiši kratak plan implementacije prije nego dodirneš kod: fajlovi, redoslijed promjena, rizici, i kako se svaki korak provjerava.',
          title: 'Plan za izradu'
        },
        'explain-this': {
          body: 'Obrasni kako to raboti i pokaži mi gi glavnite fajlovi: ulazna točka, tok na podatoci i delot što ne e očigleden.',
          title: 'Obrasni go ovoj kod'
        },
        'write-tests': {
          body: 'Napiši gi testovite što gi nema ovaa promena, vkluči i eden što pađa pred popravkata. Pušti gi i pokaži go izlezot.',
          title: 'Napiši gi testovite što gi nema'
        },
        'find-bug': {
          body: 'Najdi zašto se slučuva [simptom]. Stavi edna hipoteza po ednaš, dokaži ja ili ubij ja so merka, i samo posle menuvaj kod.',
          title: 'Najdi ja greškata'
        },
        'tighten-diff': {
          body: 'Svedi ja ovaa promena na najmalata razlika što go rešava problemot. Nabroj što bi ostavil nastrana i zašto.',
          title: 'Drži ja razlikata mala'
        },
        'scaffold-feature': {
          body: 'Naprai [funkcionalnost] od početok do kraj: model na podatoci, ulazna točka, testovi i dokumentacija. Kaži go sekoj fajl što go sozdavaš.',
          title: 'Naprai funkcionalnost'
        },
        'write-readme': {
          body: 'Napiši README za ovoj proekt: što pravi, kako se pušta, kako se proveruva deka raboti i koi se poznatite granici.',
          title: 'Napiši go README'
        },
        'api-endpoint': {
          body: 'Dodaj krajna točka za [resurs]: ruta, proverka, slučai na greška i test za sekoj slučaj. Sledi gi postoečkite šabloni.',
          title: 'Dodaj krajna točka'
        },
        'ui-component': {
          body: 'Naprai [komponenta] so postoečkite primitivi: sostojbi za včituvanje, prazno, greška i polno, plus pristap so tastatura.',
          title: 'Naprai komponenta za interfejs'
        },
        'sample-data': {
          body: 'Generiraj realistični primerni podatoci za [entitet]: 20 reda što gi pokažuvaat graničnite slučai što interfejsot mora da gi preživee.',
          title: 'Generiraj primerni podatoci'
        },
        'rename-across': {
          body: 'Preimenuvaj [staro ime] vo [novo ime] sekade kade se koristi, vkluči i testovi, dokumentacija i konfiguracija. Pokaži go spisokot pred da menuvaš.',
          title: 'Preimenuvaj niz celiot kod'
        },
        'extract-function': {
          body: 'Izdvoj [blok] vo imenuvana funkcija so test. Zadrži go odnesuvanjeto isto i kaži zašto imeto e točno.',
          title: 'Izdvoj funkcija'
        },
        'migrate-api': {
          body: 'Preseli [mesto na povik] na [nov API]. Nabroj ja sekoja razlika vo odnesuvanjeto i pokrij ja sekoja so test.',
          title: 'Preseli se na noviot API'
        },
        'update-deps': {
          body: 'Ažuriraj [dependency] na najnoviju kompatibilnu verziju, pusti provjere i reci šta se pokvarilo, sa diff-om koji je to popravio.',
          title: 'Ažuriraj zavisnosti'
        },
        'format-pass': {
          body: 'Pusti formatter na [path] kao poseban commit, da bi sljedeća prava izmjena bila čitljiva. Dokaži da je diff samo formatiranje.',
          title: 'Samo formatiranje'
        },
        'tour-codebase': {
          body: 'Daj mi čitajući obilazak ovog koda: pet fajlova koji ga najviše objašnjavaju, pravim redom, po jedna rečenica za svaki.',
          title: 'Obilazak koda'
        },
        'teach-concept': {
          body: 'Nauči me [concept] polazeći od onoga što već znam o [related thing], sa jednim obrađenim primjerom i jednom zamkom.',
          title: 'Nauči me koncept'
        },
        'trace-dataflow': {
          body: 'Prati [value] odakle ulazi u sistem dokle se čuva i prikazuje. Imenuj svaki skok po fajlu i funkciji.',
          title: 'Prati tok podataka'
        },
        'quiz-me': {
          body: 'Ispitaj me o [topic] sa pet pitanja koja postaju teža, pa objasni ona koja promašim.',
          title: 'Ispitaj me'
        },
        'reading-list': {
          body: 'Daj mi kratku listu za čitanje o [topic]: prvo izvorni izvori, za svaki šta odgovara i šta ne odgovara.',
          title: 'Sastavi listu za čitanje'
        },
        'profile-hotpath': {
          body: 'Profiliši [path or function] i imenuj tri najveća troška sa brojkama. Ne mijenjaj ništa dok se mjerenje ne ponovi.',
          title: 'Profiliši vrući put'
        },
        'reduce-tokens': {
          body: 'Smanji trošak tokena za [prompt or request] na pola, bez gubitka dijelova koji mijenjaju odgovor. Prikaži prije i poslije.',
          title: 'Smanji trošak tokena'
        },
        'cache-plan': {
          body: 'Dizajniraj cache za [call]: ključ, poništavanje, rizik od zastarelosti i test koji dokazuje da zastarelo čitanje ne može da se desi.',
          title: 'Dodaj cache'
        },
        'query-tuning': {
          body: 'Ubrzaj [query] i prikaži plan prije i poslije. Ako plan ne mijenja, reci tako i prestani.',
          title: 'Podesi upit'
        },
        'bundle-size': {
          body: 'Objasni šta je natjeralalo [bundle] da naraste za [size] i ukloni to bez mijenjanja ponašanja. Dokaži razliku u veličini.',
          title: 'Smanji bundle'
        },
        'set-tone': {
          body: 'Od sada odgovaraj u [tone, e.g. blunt and short]. Drži kod i commite na engleskom.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Odgovori najprvo so rezultatot, potom najvisto tri potporni redovi. Bez predgovora, bez završen rezime.',
          title: 'Postavi formatot na odgovorot'
        },
        'define-boundaries': {
          body: 'Zapamti ova pravila za ovoj proekt: sekogda [ovač], nikoga [onavač]. Primeni gi bez da pitaš uste.',
          title: 'Odredi što da i što ne'
        },
        'remember-context': {
          body: 'Čuvaj ova durable kontekst: [fakt]. Koristi go vo iddni sesii bez da pitaš.',
          title: 'Zapamti ovoj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj moite posledni poraki i opiši moj stil na rabota vo pet točki, potom mi reci što treba da promeniš da se prilagodi.',
          title: 'Pročitaj moj stil'
        },
        'release-checklist': {
          body: 'Napishi checklistata za [verzija]: što je verifikuvano, što izlega, što se objavuva i koga e prlika za rollback.',
          title: 'Checklista za izdanie'
        },
        'migration-plan': {
          body: 'Napishi planot za migracija za [promena]: redosledot na korakite, što može dvakrat bezbedno da se izvrši i kako da se verifikuva sekoj etapa.',
          title: 'Plan za migracija'
        },
        'test-plan': {
          body: 'Napishi planot za testove za [funkcija]: slučajite ki ima značenje, po eden test za sekoj, i koj bi napisal prvo.',
          title: 'Plan za testove'
        },
        'risk-register': {
          body: 'Izlistaj rizicite na [plan] so verovatnost, vlijanje i najeftin rani signal za sekoj.',
          title: 'Registar na rizici'
        },
        'rollback-plan': {
          body: 'Napishi planot za rollback za [promena]: točni koraki nazad, koi podatci mora da se čuvat i kako da se dokaže deka rollbackot uspešen.',
          title: 'Plan za rollback'
        },
        'debug-repro': {
          body: 'Napravi najmali reprodukcija na [bug] i pokaži deka pada. Bez popravka pred da reprodukcija e pouzdana.',
          title: 'Napravi reprodukcija'
        },
        'read-stacktrace': {
          body: 'Pročitaj ovoj stack trace, imenuj prviot frame ki e naš, i reci kakva sostojba ima kodot toa vreme.',
          title: 'Pročitaj stack trace'
        },
        'flaky-test': {
          body: 'Otkrij zato [test] e flaky: dali e vreme, delena sostojba ili sredinata? Izveštaj dokazite, potom popravi prichinata.',
          title: 'Smiri flaky test'
        },
        'env-diff': {
          body: 'Poredi okolinu dič radi [thing] so onu dič ne radi: verzii, pateki, promenljivi okolnosti, dozvoli.',
          title: 'Poredi okoline'
        },
        'recover-state': {
          body: 'Ovo stanje je slomljeno: [symptom]. Odredi šta je još čitko, sačuvaj rezervnu kopiju, pa popravljaj po jedan proverljiv korak.',
          title: 'Oporavi slomljeno stanje'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Background`,
    subagents: count => `${count} Subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Zadaci ${done}/${total}`,
    running: 'Radi',
    stop: 'Zaustavi',
    dismiss: 'Odbaci',
    exit: code => `izlaz ${code}`,
    coding: {
      title: 'Radno stablo',
      noBranch: 'Nema grane',
      detached: 'odvojen',
      clean: 'Čisto',
      changed: count => `${count} changed`,
      ahead: count => `${count} ahead`,
      behind: count => `${count} je pozadi`,
      review: 'Pregled',
      close: 'Zatvori',
      openChanges: 'Otvori promene',
      openFile: 'Otvori fajl',
      stage: 'Stavi u scenu',
      unstage: 'Skini sa scene',
      stageAll: 'Staguj sve',
      viewAsTree: 'Prikaži so drvo',
      viewAsList: 'Prikaži so lista',
      revert: 'Vrati nazad',
      revertAll: 'Vrati sve nazad',
      revertConfirm:
        'Odbaci promene vo ovoj fajl i povrati ga vo stanje so bilo zapremenito? Ovo ne se može poništiti.',
      revertAllConfirm:
        'Odbaci site promeni i povrati fajlovi vo stanje so bilo zapremenito? Ovo ne se može poništiti.',
      staged: 'Stagovano',
      noChanges: 'Nema promeni',
      notRepo: 'Nije git repozitorij',
      noDiff: 'Nema razliki za prikaz',
      scopeUncommitted: 'Nezapremeneno',
      scopeBranch: 'Grana',
      scopeLastTurn: 'Posleden obid',
      commit: 'Zapremeni',
      commitAndPush: 'Zapremeni i potisni',
      commitPlaceholder: 'Poruka (⌘↵ za zapremuvanje)',
      generateCommitMessage: 'Generiši poruka za zapremuvanje',
      stopGenerating: 'Prestani generiranje',
      createPr: 'Napravi PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i prijavi se za otvaranje PR',
      agentShip: 'Zapraj OpenAmer da otvori PR',
      agentShipPrompt:
        'Pregledaj trenutni promeni, zapremi gi so jasna konvencionalna poruka, potisni grana i otvori pull request.',
      newBranch: 'Nova grana',
      branchOffFrom: base => `Nova granka od ${base}`,
      switchTo: branch => `Prebaci na ${branch}`,
      switchFailed: branch => `Ne moža da se prebaci na ${branch}`,
      worktrees: 'Rabotni drva'
    }
  },
  updates: {
    stages: {
      idle: 'Se sprema…',
      prepare: 'Se sprema…',
      fetch: 'Se simnuva…',
      pull: 'Ušte malko…',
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
    checkFailedTitle: 'Ne moža da se proverat ažuriranja',
    tryAgain: 'Probaj pak',
    notAvailableTitle: 'Ažuriranje ne e dostapno',
    unsupportedMessage: 'Ovaa verzija na OpenAmer ne može sama da se ažurira od vnatre vo aplikacijata.',
    connectionRetry: 'Proveri ja vrskata i probaj pak.',
    latestBody: 'Ja imaš najnovata verzija.',
    latestBodyBackend: 'Bekendot raboti so najnovata verzija.',
    allSetTitle: 'Gotovo si',
    availableTitle: 'Ima novo ažuriranje',
    availableBody: 'Nova verzija od OpenAmer je gotova za instalaciju.',
    availableTitleBackend: 'Ima ažuriranje za backend',
    availableBodyBackend: 'Po-nova verzija od povezeniot OpenAmer backend je gotova za instalaciju.',
    availableBodyNoChangelog:
      'Po-nova verzija je gotova. Beleške za izdavanjeto ne se dostupni za ovaj tip na instalacija.',
    updateNow: 'Ažuriraj sega',
    maybeLater: 'Možebi posle',
    moreChanges: count => `+${count} još promene${count === 1 ? '' : 's'} vključeno.`,
    manualTitle: 'Ažuriraj od tvoj terminal',
    manualBody:
      'Si instaliral OpenAmer od komandna linija, zato ažuriranjeto ide i od tam. Nalepi ovo vo tvoj terminal:',
    manualPickedUp: 'OpenAmer će da zemne novu verziju kad ga sledni put pustiš.',
    guiSkewTitle: 'Ažuriraj desktop aplikacijata',
    guiSkewBody:
      'Backendot se ažurira, ali ovaj paket na desktop aplikacija ne se smeni. Ažuriraj ili povtorno instaliraj OpenAmer desktop aplikacijata (tvoj AppImage / .deb / .rpm) za da se poklopi.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažurirerot prevzema vo svoj prozor i sam će otvori OpenAmer kad završi. Nemoj sam da otvaraš OpenAmer dok se ažurira.',
    applyingBodyBackend:
      'Oddalečniot backend primenjuje ažuriranjeto i će se restartuje. OpenAmer se povrzuje sam kad se vrati.',
    applyingClose: 'Ovaj prozor će se zatvori dok ide ažuriranjeto, pa OpenAmer se sam otvori.',
    errorTitle: 'Ažuriranjeto ne završi',
    errorBody: 'Bez briga — ništa ne se izgubi. Možeš da probaš opet sega.',
    notNow: 'Ne sega',
    applyStatus: {
      preparing: 'Se ažurira backend…',
      pulling: 'Backend se ažurira…',
      restarting: 'Backend se restartuje za da go včita ažuriranjeto…',
      notAvailable: 'Nema ažuriranja za ovaj bekend.',
      failed: 'Ažuriranje bekenda nije uspjelo.',
      noReturn: 'Bekend se nije vratio online. Ažuriranje možda nije završeno — provjeri host bekenda.'
    },
    appErrors: {
      updateLocked:
        'Ažuriranje je prekinuto: drugi prozor OpenAmer ili terminal koji radi openamer drži ovu instalaciju otvorenom. Zatvori ga i pokušaj opet.',
      updateFailed: 'Ažuriranje nije završeno. Nije strah — ništa nije izgubljeno. Možeš pokušati opet sad.'
    }
  },
  install: {
    stageStates: {
      pending: 'Čeka',
      running: 'Instalira se',
      succeeded: 'Gotovo',
      skipped: 'Preskočeno',
      failed: 'Nije uspjelo'
    },
    oneTimeTitle: 'OpenAmer treba jednokratnu instalaciju',
    unsupportedDesc: platform =>
      `Automatska instalacija pri prvom pokretanju još nije dostupna na ${platform}. Otvori Terminal i pokreni komandu dole, pa ponovo pokreni aplikaciju. Sledeći put će preskočiti ovaj korak.`,
    installCommand: 'Naredba za instalaciju',
    copyCommand: 'Kopiraj naredbu',
    viewDocs: 'Pogledaj dokumentaciju za instalaciju',
    installTo: 'Instaliraće se u',
    retryAfterRun: 'Pokrenuo sam ga — pokušaj opet',
    setupChoiceTitle: 'Postavi OpenAmer Desktop',
    setupChoiceDesc:
      'Poveži ovu aplikaciju sa OpenAmer gejtvejem koji već imaš, ili instaliraj OpenAmer lokalno na ovom kompjuteru.',
    connectExistingTitle: 'Poveži se na postojeći OpenAmer',
    connectExistingShort: 'Poveži postojeći',
    connectExistingDesc:
      'Koristi udaljeni bekend sa sesijskim tokenom ili prijavom u pregledač. Lokalna instalacija se neće pokrenuti.',
    installLocalTitle: 'Instaliraj OpenAmer lokalno',
    installLocalDesc: 'Preuzmi OpenAmer, napravi njegovo Python okruženje i pokreni bekend na ovom kompjuteru.',
    localStartUnavailable:
      'Lokalna instalacija se nije mogla pokrenuti. Ponovo pokreni OpenAmer Desktop i pokušaj opet.',
    remoteSetupTitle: 'Poveži so postojeći OpenAmer',
    remoteSetupDesc: 'Vnesi go tvoj gateway URL. OpenAmer Desktop će otkriti treba li token ili prijava so browser.',
    remoteUrlTitle: 'Adresa gateway-a',
    remoteUrlDesc: 'Koristi bazni URL na OpenAmer gateway, so https:// kada je daleko.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Otkriva se autentikacija na gateway...',
    probeError: 'Ta OpenAmer gateway se ne može dosegnuti.',
    identityProvider: 'tvoj provajder identiteta',
    authTitle: 'Autentikacija',
    authNeedsOauth: provider => `Prijavi so ${provider} pred da testiraš ovaj gateway.`,
    authSignedIn: 'Prijava so browser je završena.',
    connected: 'Povezano',
    signIn: 'Prijavi se',
    signInWith: provider => `Prijavi so ${provider}`,
    enterUrlFirst: 'Najprvo vnesi gateway URL.',
    signInIncomplete: 'Prozor za prijavu se zatvori pred da završi autentikacija.',
    tokenTitle: 'Token na sesija',
    tokenDesc: 'Zalepi token na sesija od daleki gateway .env fajl.',
    pasteSessionToken: 'Zalepi token na sesija',
    incompleteSignInTest: 'Prijavi se pred da testiraš ovaj OAuth-gated gateway.',
    incompleteTokenTest: 'Vnesi token na sesija pred da testiraš ovaj gateway.',
    testConnection: 'Testiraj povezanost',
    testSucceeded: (baseUrl, version) => `Povezano so ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primeni i poveži se znova',
    backToSetup: 'Nazad',
    failedTitle: 'Instalacija ne uspe',
    settingUpTitle: 'Postavljamo OpenAmer Agent',
    finishingTitle: 'Završavamo',
    failedDesc:
      'Jedan od koraka instalacije nije uspeo. Na Windowsu se to može desiti ako radi još neki OpenAmer CLI ili desktop primerak. Zaustavi sve pokrenute OpenAmer instance, pa pokušaj opet. Pogledaj detalje ispod ili desktop log za ceo zapis.',
    activeDesc:
      'Ovo je jednokratno postavljanje. OpenAmer installer preuzima zavisnosti i podešava tvoj kompjuter. Sledeća pokretanja preskaču ovaj korak.',
    progress: (completed, total) => `${completed} od ${total} koraka završeno`,
    currentStage: stage => ` -- sada: ${stage}`,
    fetchingManifest: 'Preuzimamo installer manifest...',
    error: 'Greška',
    hideOutput: 'Sakrij izlaz instalera',
    showOutput: 'Prikaži izlaz instalera',
    lines: count => `${count} redak${count === 1 ? '' : 's'}`,
    noOutput: 'Još nema izlaza.',
    cancelling: 'Otkazujemo...',
    cancelInstall: 'Otkaži instalaciju',
    transcriptSaved: 'Ceo zapis je sačuvan u',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlaz',
    reloadRetry: 'Učitaj opet i pokušaj'
  },
  onboarding: {
    headerTitle: 'Hajde da te postavimo sa OpenAmer Agent',
    headerDesc: 'Poveži model provider da počneš da četaš. Većina opcija je jedan klik.',
    preparingInstall: 'OpenAmer završava instalaciju. Obično traje manje od minuta pri prvom pokretanju.',
    starting: 'Pokrećemo OpenAmer…',
    lookingUpProviders: 'Tražimo providere...',
    collapse: 'Skupi',
    otherProviders: 'Drugi dobavjači',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Đe ću kasnije izabrati dobavjača',
    recommended: 'Preporučeno',
    connected: 'Povezano',
    featuredPitch: 'Jedna pretplata, 300+ vrhunskih modela — preporučeni način za pokretanje OpenAmer',
    fireworksPitch: 'Direktan model API — vrhunski modeli hostovani od Fireworks',
    openRouterPitch: 'Jedan ključ, stotine modela — pouzdan podrazumevani izbor',
    apiKeyOptions: {
      fireworks: {
        short: 'direktan model API',
        description: 'Direktan pristup modelima koje hostuje Fireworks AI.'
      },
      openrouter: {
        short: 'jedan ključ, mnogo modela',
        description: 'Hostuje stotine modela iza jednog ključa. Dobar podrazumevani izbor za nove instalacije.'
      },
      openai: {
        short: 'Modeli klase GPT',
        description: 'Direktan pristup OpenAI modelima.'
      },
      gemini: {
        short: 'Gemini modeli',
        description: 'Direktan pristup Google Gemini modelima.'
      },
      xai: {
        short: 'Grok modeli',
        description: 'Direktan pristup xAI Grok modelima.'
      },
      local: {
        short: 'samohostovano',
        description:
          'Usmeri OpenAmer na lokalni ili samohostovani endpoint kompatibilan so OpenAI (vLLM, llama.cpp, Ollama, itd).'
      }
    },
    backToSignIn: 'Nazad na prijavu',
    getKey: 'Uzmi ključ',
    replaceCurrent: 'Zameni trenutnu vrednost',
    pasteApiKey: 'Zalepi API ključ',
    localApiKeyPlaceholder: 'API ključ (opciono — samo ako tvoj endpoint traži ključ)',
    couldNotSave: 'Nije moguće spremit lozinku.',
    connecting: 'Povezivanje',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Otvara tvoj brauzer da se prijaviš, pa se nastavlja ovdje',
      device_code: 'Otvara stranicu za provjeru u tvom brauzeru — OpenAmer se povezuje automatski',
      external: 'Prijavi se jednom u svom terminalu, pa se vrati u razgovor'
    },
    startingSignIn: provider => `Počinje prijava za ${provider}...`,
    verifyingCode: provider => `Verifikacija koda so ${provider}...`,
    connectedProvider: provider => `${provider} je povezan`,
    connectedPicking: provider => `${provider} je povezan. Bira se podrazumevani model...`,
    signInFailed: 'Prijava nije uspjela. Probaj opet.',
    pickDifferentProvider: 'Izaberi drugog provajatelja',
    signInWith: provider => `Prijavi se so ${provider}`,
    openedBrowser: provider => `Otvorili smo ${provider} u tvoj pretraživač.`,
    authorizeThere: 'Tamo odobri OpenAmer.',
    copyAuthCode: 'Kopiraj kod za odobrenje i zalijepi ga ispod.',
    pasteAuthCode: 'Zalijepi kod za odobrenje',
    reopenAuthPage: 'Ponovo otvori stranicu za odobrenje',
    autoBrowser: provider =>
      `Otvorili smo ${provider} u tvoj pretraživač. Autorizuj OpenAmer tamo i povezaćeš se automatski — ništa ne trebe kopirati ili lepiti.`,
    reopenSignInPage: 'Ponovo otvori stranicu za prijavu',
    waitingAuthorize: 'Čekamo da odobriš...',
    externalPending: provider =>
      `${provider} se prijavljuje preko svojeg CLI. Pokreni ovu komandu u terminalu, pa se vrati i izaberi "Prijavljen sam":`,
    signedIn: 'Prijavio sam se',
    deviceCodeOpened: provider => `Otvorili smo ${provider} u tvoj pretraživač. Unesi ovaj kod tamo:`,
    reopenVerification: 'Ponovo otvori stranicu za provjeru',
    copy: 'Kopiraj',
    defaultModel: 'Standarden model',
    freeTier: 'Besplatno nivo',
    pro: 'Про',
    free: 'Besplatno',
    price: (input, output) => `${input} vlez / ${output} izlez za Mtok`,
    change: 'Promeni',
    startChatting: 'Počni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Smeni model',
    current: 'segašen:',
    unknown: '(nepoznato)',
    search: 'Filtriraj provajderi i modeli...',
    noModels: 'Nema najdeni modeli.',
    addProvider: 'Dodaj provajder',
    loadFailed: 'Ne se včitaa modelite',
    noAuthenticatedProviders: 'Nema avtentifikuvani provajderi.',
    pro: 'Про',
    proNeedsSubscription: 'Za pro modelite trebe platena OpenAmer pretplata.',
    free: 'Besplatno',
    freeTier: 'Besplatno nivo',
    priceTitle: 'Cena za vlez / izlez za milion tokeni',
    wasPrice: 'beše'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Prebaraj modeli',
    noAuthenticatedProviders: 'Nema autentificiranih providera.',
    addProvider: 'Dodaj provider…'
  },
  shell: {
    windowControls: 'Kontroli na prozore',
    paneControls: 'Kontroli na panele',
    appControls: 'Kontroli na aplikacije',
    modelMenu: {
      search: 'Traži modele',
      noModels: 'Nema modela',
      editModels: 'Izmeni modele…',
      refreshModels: 'Osveži modele',
      fast: 'Brzo'
    },
    modelOptions: {
      noOptions: 'Nema opcija za ova model',
      options: 'Opcije',
      thinking: 'Misljenje',
      fast: 'Brzo',
      effort: 'Napor',
      minimal: 'Minimalno',
      low: 'Nisko',
      medium: 'Srednje',
      high: 'Visoko',
      xhigh: 'Ekstra visoko',
      max: 'Maksimum',
      ultra: 'Ultra',
      updateFailed: 'Ažuriranje opcija modela nije uspelo',
      fastFailed: 'Ažuriranje brzog načina nije uspelo'
    },
    gatewayMenu: {
      gateway: 'Gejtej',
      connected: 'Povezan',
      connecting: 'Povezuje se',
      offline: 'Bez veze',
      inferenceReady: 'Spremno za zaključuvanje',
      inferenceNotReady: 'Nije spremno za zaključuvanje',
      checkingInference: 'Provera zaključuvanja',
      disconnected: 'Odvojen',
      openSystem: 'Otvori sistemski panel',
      connection: label => `Vrska: ${label}`,
      recentActivity: 'Skorošnja radnja',
      viewAllLogs: 'Vidi sve zapise →',
      messagingPlatforms: 'Platforme za abere'
    },
    approvalMode: {
      title: 'Režim odobrenja',
      ariaLabel: mode => `Režim odobrenja: ${mode}`,
      manual: 'Ručno',
      manualDescription: 'Pitaj pre radnji što trebe odobrenje',
      smart: 'Pametno',
      smartDescription: 'Sam proceni radnje i pitaj kad trebe',
      off: 'Isključeno',
      offDescription: 'Radi bez pitanja za odobrenje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'ponovo pokreni',
      update: 'obnovi',
      updateInProgress: 'Obnova u toku',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} zaostaje za ${branch}`,
      desktopVersion: version => `OpenAmer Stolna v${version}`,
      backendVersion: version => `Pozadina v${version}`,
      clientLabel: version => `Klijent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Daljinski: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezan so OpenAmer Cloud na ${host} · klikni za upravljanje`,
      connectionSshTooltip: host => `Povezan preko SSH na ${host} · klikni za upravljanje`,
      connectionRemoteTooltip: host => `Povezan so daljinski backend ${host} · klikni za upravljanje`,
      backendLabel: version => `pozadina v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `granka ${branch}`,
      closeCommandCenter: 'Zatvori Komanden Centar',
      openCommandCenter: 'Otvori Komanden Centar',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Sakrij terminal',
      gateway: 'Porta',
      gatewayReady: 'gotovo',
      gatewayNeedsSetup: 'trebe podešuvanje',
      gatewayChecking: 'proveruva',
      gatewayConnecting: 'se vrzuva',
      gatewayOffline: 'nevrzeno',
      gatewayRestarting: 'se restartuva…',
      gatewayTitle: 'Status na OpenAmer portata za izveduvanje',
      agents: 'Agenti',
      closeAgents: 'Zatvori agente',
      openAgents: 'Otvori agente',
      subagents: count => `${count} podagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} ne uspea`,
      running: count => `${count} raboti`,
      cron: 'Kron',
      openCron: 'Otvori kron zadači',
      webhooks: 'Vebhukovi',
      openWebhooks: 'Otvori vebhukovi',
      starmap: 'Graf na memorija',
      openStarmap: 'Otvori graf na memorija',
      turnRunning: 'Raboti',
      currentTurnElapsed: 'Izminato vreme na tekovniot red',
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
        empty: 'Još nema podatoci za kontekst',
        loading: 'Se včituva razložuvanje…',
        percentFull: percent => `${percent}% polno`,
        title: 'Uporaba kontekstu',
        tokenSummary: (used, max) => `${used} / ${max} Tokeni`
      },
      openContextUsage: 'Otvori razdelu uporabe kontekstu',
      session: 'Sesija',
      runtimeSessionElapsed: 'Isteče vreme sesije',
      yoloOn:
        'YOLO uključen — automatski odobrava opasne komande. Klikni da isključiš. Shift+klik ga uključuje globalno.',
      yoloOff: 'YOLO isključen — klikni da automatski odobravaš opasne komande. Shift+klik ga uključuje globalno.',
      modelNone: 'nijedan',
      noModel: 'nema modela',
      switchModel: 'Zameni model',
      openModelPicker: 'Otvori birač modela',
      modelPinned: 'zaključao si ga; nove priče koriste ovaj umesto podrazumevanog iz Podešavanja',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desna stranica',
    panelsAria: 'Paneli desne stranice',
    files: 'Sistem fajlova',
    terminal: 'Terminal',
    noFolderSelected: 'Nije izabran folder',
    changeCwdTitle: 'Promeni radni direktorijum',
    remotePickerTitle: 'Izaberi udaljeni folder',
    remotePickerDescription: 'Pregledaj foldere na povezanom bekendu.',
    remotePickerSelect: 'Izaberi folder',
    folderTip: cwd => `${cwd} — klikni da promeniš folder`,
    openFolder: 'Otvori folder',
    refreshTree: 'Osveži stablo',
    collapseAll: 'Skupi sve fascikle',
    previewUnavailable: 'Pregled nije moguć',
    couldNotPreview: path => `Nije moguć pregled ${path}`,
    noProjectTitle: 'Nema projekta',
    noProjectBody: 'Otvori projekat da bi pregledao njegove fajlove i promene.',
    noProjectOpen: 'Nema otvorenog projekta',
    noDiffs: 'Nema razlika',
    unreadableTitle: 'Nije čitljivo',
    unreadableBody: error => `Nije moguće pročitati ovu fasciklu (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ova fascikla je prazna.',
    treeErrorTitle: 'Greška stabla',
    treeErrorBody: 'Stablo fajlova je naišlo na grešku pri prikazu ove fascikle.',
    tryAgain: 'Pokušaj ponovo',
    loadingTree: 'Učitavanje stabla fajlova',
    loadingFiles: 'Učitavanje fajlova',
    terminalHide: 'Sakrij terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Novi terminal',
    terminalCloseOthers: 'Zatvori ostale',
    terminalCloseAll: 'Zatvori sve',
    addToChat: 'Dodaj u čat'
  },
  preview: {
    tab: 'Pregled',
    closeTab: label => `Zatvori ${label}`,
    closeOthers: 'Zatvori ostatne',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    closePane: 'Zatvori panel pregleda',
    loading: 'Učitava se pregled',
    unavailable: 'Pregled nije dostupan',
    opening: 'Se otvara...',
    hide: 'Sakrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori u brauzeru',
    linkHint: '⌘/Ctrl-klik za panel pregleda',
    sourceLineTitle: 'Klik za izbor · shift-klik za proširjenje · prevuci u poruku',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'RAZLIKA',
    unknownSize: 'nepoznata veličina',
    binaryTitle: 'Ovo izgleda kao binarni fajl',
    binaryBody: label => `Pregled ${label} može prikazati nečitljiv tekst.`,
    largeTitle: 'Fajl je velik',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Pregledaj ipak',
    truncated: 'Prikazuje se prvih 512 KB.',
    noInlineTitle: 'Nema ugrađenog pregleda',
    noInlineBody: mimeType => `${mimeType || 'This file type'} se svejedno može dodati kao kontekst.`,
    edit: 'Izmijeni',
    editing: 'Uređivanje',
    unsavedChanges: 'Nesačuvane promene',
    saveFailed: message => `Ne moža da se sačuva: ${message}`,
    diskChangedTitle: 'Fajlot e izmenet na diskot',
    diskChangedBody:
      'Ovoj fajl e promenet otkako go otvori. Da go prepišeš so tvojata verzija, ili da gi otfrliš izmenite i da go včitaš pak?',
    overwrite: 'Prepiši',
    discardReload: 'Otfrli i včitaj pak',
    console: {
      deselect: 'Odznači zapis',
      select: 'Izaberi zapis',
      copyFailed: 'Ne možeše da se kopira izlezot od konzolata',
      copyEntry: 'Kopiraj ovaj zapis',
      sendEntry: 'Prati ovaj zapis na čat',
      messages: count => `${count} poraki od konzolata`,
      resize: 'Promeni goleminu na preglednata konzola',
      title: 'Pregledna konzola',
      selected: count => `${count} izabrani`,
      sendToChat: 'Prati na čat',
      copySelected: 'Kopiraj izabranoto vo klipbord',
      copyAll: 'Kopiraj sve vo klipbord',
      copy: 'Kopiraj',
      clear: 'Isčisti',
      empty: 'Za sade nema poraki od konzolata.',
      promptHeader: 'Pregledna konzola:',
      sentTitle: 'Prateno na čat',
      sentMessage: count => `${count} zapis vo logot${count === 1 ? 'y' : 'ies'} e dodaden vo sostavuvačot`
    },
    web: {
      appFailedToBoot: 'Preview aplikacija se nije zagnala',
      serverNotFound: 'Server ne je najden',
      failedToLoad: 'Preview se nije naložio',
      tryAgain: 'Probaš opet',
      restarting: 'OpenAmer se restarta...',
      askRestart: 'Zatraži od OpenAmera da restarta server',
      lookingRestart: taskId => `OpenAmer bara preview server za restartiranje (${taskId})`,
      restartingTitle: 'Restarta se preview server',
      restartingMessage: 'OpenAmer radi u pozadini. Gledaj preview konzolu za napredak.',
      startRestartFailed: message => `Ne može da se startuva restart servera: ${message}`,
      restartFailed: 'Restart servera je propao',
      hideConsole: 'Sakrij preview konzolu',
      showConsole: 'Prikaži preview konzolu',
      hideDevTools: 'Sakrij preview DevTools',
      openDevTools: 'Otvori preview DevTools',
      finishedRestarting: message =>
        `OpenAmer završi so restartiranje na preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart servera ne uspel: ${message}`,
      unknownError: 'Neznata greška',
      restartedTitle: 'Preview server je restartovan',
      reloadingNow: 'Preview se sada ponovo učitava.',
      restartFailedTitle: 'Restart previewa je propao',
      restartFailedMessage: 'OpenAmer nije mogao restartovati server.',
      stillWorking:
        'OpenAmer još radi, ali rezultat restarta još nije stigao. Server komanda možda radi u prvom planu.',
      workspaceReloading: 'Radni prostor se je promenio, preview se ponovo učitava',
      fileChanged: url => `File se promenil, reload-uva preview: ${url}`,
      filesChanged: (count, url) => `${count} promene na fajl, ponovo se učitava pregled: ${url}`,
      watchFailed: message => `Ne može da se gleda preview file: ${message}`,
      moduleMimeDescription:
        'Modulnite skripti se serviraat so pogrešen MIME tip. Ova obično znači deka statičen server za fajlovi servira Vite/React aplikacija namesto razvojniot server na proektot.',
      loadFailedConsole: (code, message) => `Load ne uspel${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stranicata na pregledot ne možeše da se dostigne.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pregled'
    }
  },
  zones: {
    showHeader: 'Prikaži go hederot',
    hideHeader: 'Skrij go hederot',
    minimize: 'Namali',
    restore: 'Vrati',
    closeRunningTitle: 'Da se zatvori aktivnata kartica?',
    closeRunningBody:
      'Ovoj razgovor sè ušte raboti (ili čeka vašiot vnes). So zatvoranjeto na karticata se krie — sesijata go čuva napredokot i može da se otvori povtorno od straničnata lenta.',
    closeRunningConfirm: 'Zatvori ja karticata',
    closeOthers: 'Zatvori gi ostanatite',
    closeToRight: 'Zatvori gi desnoto',
    closeAll: 'Zatvori sè',
    newSessionTab: 'Nova kartica za sesija',
    split: dir => `Podeli ${dir}`,
    move: dir => `Pomeri ${dir}`,
    dirUp: 'gore',
    dirDown: 'dolu',
    dirLeft: 'levo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Plugin "${pluginId}" isklučen`,
    pluginDisabledBody: 'Povrno ga uključi u Postavke → Dodaci da se panel vrati.',
    missingPane: paneId => `nedostasuje pane: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Izaberi raspored, ili prevuci panele između zona. Desni klik na zonu da je podeliš.',
    reset: 'Poništi',
    templates: 'Šabloni',
    custom: 'Po meri',
    newGridLayout: 'Nov mrežni raspored',
    saveCurrentAs: 'Sačuvaj sadašnji raspored kao šablon',
    nameLayoutPlaceholder: 'Daj ime ovom rasporedu…',
    deletePreset: name => `Izbriši ${name}`,
    zoneEditorTitle: 'Uređivač zona',
    editorHintPre: 'klikni da podeliš · ',
    editorHintPost: ' okreće liniju · prevuci preko zona da spojiš · prevuci deljene ivice da promeniš veličinu',
    templateColumns: 'Kolone',
    templateRows: 'Redovi',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoji ${count} zone`,
    customZoneName: count => `Custom ${count}-zona`,
    layoutNamePlaceholder: fallback => `Ime na layout (${fallback})`,
    saveApply: 'Sačuvaj i primeni',
    notExpressible: 'ovaj raspored se prepliće (pinwheel) — još se ne može izraziti ugnježđenim deljenjem',
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Učitavanje sesije',
      showEarlier: 'Prikaži starije poruke',
      loadingResponse: 'OpenAmer učitava odgovor',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Razmišlja',
      today: time => `Danes, ${time}`,
      yesterday: time => `Juče, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osveži',
      moreActions: 'Još akcija',
      branchNewChat: 'Grana u novom čatu',
      dismissError: 'Odbaci grešku',
      readAloudFailed: 'Čitanje na glas nije uspelo',
      preparingAudio: 'Priprema zvuka...',
      stopReading: 'Prestani čitati',
      readAloud: 'Čitaj na glas',
      editMessage: 'Izmeni poruku',
      expandMessage: 'Proširi poruku',
      scrollToBottom: 'Skroluj do dna',
      stop: 'Stani',
      restorePrevious: 'Vrati prethodnu kontrolnu tačku',
      restoreCheckpoint: 'Vrati kontrolnu tačku',
      restoreFromHere: 'Vrati kontrolnu tačku — ponovo pokreni od ovog pitanja',
      restoreTitle: 'Vrati na ovu kontrolnu tačku?',
      restoreBody: 'Sve posle ovog pitanja briše se iz razgovora, a pitanje se ponovo pokreće odavde.',
      restoreConfirm: 'Vrati i ponovo pokreni',
      restoreNext: 'Vrati sledeću tačku čuvanja',
      goForward: 'Idi napred',
      sendEdited: 'Pošalji izmenjen aber',
      attachingFile: 'Prikačujem…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gejtvej nije povezan',
      sendFailed: 'Ne može da se pošalje odgovor za odobrenje',
      run: 'Pokreni',
      command: 'Komanda',
      moreOptions: 'Još opcija za odobrenje',
      allowSession: 'Dozvoli ovu sesiju',
      alwaysAllowMenu: 'Uvek dozvoli…',
      jumpToApproval: 'Trebe odobrenje',
      reject: 'Odbij',
      alwaysTitle: 'Uvek dozvoli ovu komandu?',
      alwaysDescription: pattern =>
        `Ovo dodaje mustru „${pattern}“ u tvoj stalni spisak dozvola (~/.openamer/config.yaml). OpenAmer neće više pitati za komande kao ova — u ovoj sesiji ni u buduće.`,
      alwaysAllow: 'Uvek dozvoli'
    },
    clarify: {
      notReady: 'Baranje za pojašnjenje još ne je gotovo',
      gatewayDisconnected: 'OpenAmer gejtvej nije povezan',
      sendFailed: 'Ne može da se pošalje odgovor za pojašnjenje',
      loadingQuestion: 'Učitavam pitanje…',
      other: 'Drugo (napiši svoj odgovor)',
      placeholder: 'Napiši svoj odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nastavi',
      lateAnswer: (question, choice) => `Odg: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Napiši ovaj odgovor kako dopunski aber',
      lateAnswerHint: 'Ovaj prompt više ne čeka. Izaberi opciju da ga napišeš kako dopunski aber.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Prikazuje se slika',
      copyOutput: 'Kopiraj izlaz',
      copyCommand: 'Kopiraj komandu',
      copyContent: 'Kopiraj sadržinu',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj upit',
      copyFile: 'Kopiraj fajl',
      copyPath: 'Kopiraj putanju',
      outputAlt: 'Izlaz alata',
      rawResponse: 'Sirov odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporavljeno posle 1 palog koraka',
      recoveredMany: count => `Oporavljeno posle ${count} palih koraka`,
      failedOne: '1 korak pao',
      failedMany: count => `${count} koraka palo`,
      statusRunning: 'Izvršava se',
      statusError: 'Greška',
      statusRecovered: 'Oporavljeno',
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
        actionQuoted: (action, value) => `${action} “${value}”`,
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
          done: 'Otvorena stranica',
          pending: 'Otvaranje stranice',
          pendingAction: 'Otvaranje'
        },
        browser_snapshot: {
          done: 'Snimljen snimak stranice',
          pending: 'Snimanje snimka stranice',
          pendingAction: 'Snimanje'
        },
        browser_take_screenshot: {
          done: 'Snimljen ekranski snimak',
          pending: 'Snimanje ekranskog snimka',
          pendingAction: 'Snimanje'
        },
        browser_type: {
          done: 'Ukucano na stranici',
          pending: 'Ukucavanje na stranici',
          pendingAction: 'Ukucavanje'
        },
        clarify: {
          done: 'Postaveno pitanje',
          pending: 'Postavuvanje pitanje',
          pendingAction: 'Postavuvanje'
        },
        cronjob: {
          done: 'Kron zadača',
          pending: 'Zakažuvanje kron zadače',
          pendingAction: 'Zakažuvanje'
        },
        edit_file: {
          done: 'Izmenet fajl',
          pending: 'Izmenuvanje fajl',
          pendingAction: 'Izmenuvanje'
        },
        execute_code: {
          done: 'Izvršen kod',
          pending: 'Skriptiranje',
          pendingAction: 'Skriptiranje'
        },
        image_generate: {
          done: 'Generisana slika',
          pending: 'Pravenje slike',
          pendingAction: 'Pravenje'
        },
        list_files: {
          done: 'Popisani fajlovi',
          pending: 'Popisivanje fajlova',
          pendingAction: 'Popisivanje'
        },
        patch: {
          done: 'Zakrpen fajl',
          pending: 'Krpenje fajla',
          pendingAction: 'Krpenje'
        },
        read_file: {
          done: 'Pročitan fajl',
          pending: 'Čitanje fajla',
          pendingAction: 'Čitanje'
        },
        search_files: {
          done: 'Barani fajlovi',
          pending: 'Baranje fajlova',
          pendingAction: 'Baranje'
        },
        session_search_recall: {
          done: 'Barana istorija sesije',
          pending: 'Baranje istorije sesije',
          pendingAction: 'Baranje'
        },
        terminal: {
          done: 'Puštena komanda',
          pending: 'Puštanje komande',
          pendingAction: 'Puštanje'
        },
        todo: {
          done: 'Obnoveni zadaci',
          pending: 'Obnovuvanje zadataka',
          pendingAction: 'Obnovuvanje'
        },
        vision_analyze: {
          done: 'Analizirana slika',
          pending: 'Analiziranje slike',
          pendingAction: 'Analizira'
        },
        web_extract: {
          done: 'Pročita stranica',
          pending: 'Čita stranica',
          pendingAction: 'Čita'
        },
        web_search: {
          done: 'Prebara internet',
          pending: 'Prebaruva internet',
          pendingAction: 'Prebaruva'
        },
        write_file: {
          done: 'Promenet fajl',
          pending: 'Promenuva fajl',
          pendingAction: 'Promenuva'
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
    audioReadFailed: 'Ne može da se pročita snimeniot zvuk',
    sessionUnavailable: 'Sesijata ne e dostapna',
    createSessionFailed: 'Ne može da se sozdade nova sesija',
    promptFailed: 'Baranjeto ne uspea',
    providerCredentialRequired: 'Dodaj akreditiv za provajder pred da go pratiš prviot aber.',
    emptySlashCommand: 'prazna komanda so kosa crta',
    desktopCommands: 'Desktop komande',
    skillCommandsAvailable: count => `${count} skill komande dostupne.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloArmed: 'YOLO naoružan za ovaj čat',
    yoloOff: 'YOLO isključen',
    yoloSystem: active => `YOLO ${active ? 'uključeno' : 'isključeno'} za ovu sesiju`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO nije mogao da se promeni',
    profileStatus: current => `Profil: ${current}. Koristi /profile <ime> ili "Nova sesija" za chat vo drug profil.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profil so ime "${target}". Dostupni: ${available}`,
    newChatsProfile: name => `Novi chatovi će koristi profil ${name}.`,
    setProfileFailed: 'Profil nije mogao da se postavi',
    sttDisabled: 'Govor u tekst je isključen u podešavanjima.',
    stopFailed: 'Zaustavljanje nije uspelo',
    regenerateFailed: 'Ponovno generisanje nije uspelo',
    editFailed: 'Izmena nije uspela',
    resumeFailed: 'Nastavak nije uspeo',
    resumeStrandedTitle: 'Ova sesija se nije mogla učitati',
    resumeStrandedBody:
      'Veza sa ovom sesijom nije uspela i automatski pokušaji su otišli. Proveri da li gateway radi, pa probaj opet.',
    resumeRetry: 'Probaj opet',
    nothingToBranch: 'Nema ničega za grananje',
    branchNeedsChat: 'Započni ili nastavi čat pre grananja.',
    sessionBusy: 'Sesija je zauzeta',
    branchStopCurrent: 'Zaustavi trenutni potez pre nego što graniš ovaj čat.',
    branchNoText: 'Ova aber nema tekst za grananje.',
    branchTitle: n => `Nacrt: Grana #${n}`,
    branchFailed: 'Grana je pala',
    deleteFailed: 'Brisanje je palo',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje je palo',
    cwdChangeFailed: 'Promena radnog direktorijuma je pala',
    cwdStagedTitle: 'Radni direktorijum je u pripremi',
    cwdStagedMessage:
      'Ponovo pokreni desktop pozadinu da se promene radnog direktorijuma primene na ovu aktivnu sesiju.',
    modelSwitchFailed: 'Promena modela je pala',
    sessionExported: 'Sesija je izvezena',
    sessionExportFailed: 'Sesija se nije mogla izvesti',
    imageSaved: 'Slika je sačuvana',
    downloadStarted: 'Preuzimanje je počelo',
    restartToUseSaveImage: 'Ponovo pokreni OpenAmer Desktop da koristiš Snimanje slike.',
    restartToSaveImages: 'Ponovo pokreni OpenAmer Desktop da sačuvaš slike',
    imageDownloadFailed: 'Preuzimanje slike je palo',
    openImage: 'Otvori sliku',
    downloadImage: 'Preuzmi sliku',
    savingImage: 'Čuvanje slike',
    imagePreviewFailed: 'Pregled slike je pao',
    imageAttach: 'Priloži sliku',
    imageWriteFailed: 'Pisanje slike na disk nije uspelo.',
    imageAttachFailed: 'Prilaganje slike je palo',
    attachImages: 'Priloži slike',
    clipboard: 'Keš',
    noClipboardImage: 'Nema slike u kešu',
    clipboardPasteFailed: 'Lijepljenje u keš nije uspjelo',
    dropFiles: 'Ispusti fajlove',
    handoff: {
      pickPlatform: 'Izaberi odredište',
      success: platform => `Predato ${platform}. Nastavi ovdje u svako doba.`,
      systemNote: platform => `↻ Predano ${platform} — nastavi ovdje u svako doba.`,
      failed: error => `Predavanje nije uspjelo: ${error}`,
      timedOut: 'Isteklo je čekanje na gejtvej. Je li `openamer gateway` pokrenut?'
    }
  },
  errors: {
    genericFailure: 'Nešto je krenulo po zlu',
    boundaryTitle: 'Nešto se pokvarilo u interfejsu',
    boundaryDesc: 'Pogled je naišao na neočekivanu grešku. Tvoji razgovori i postavke su na sigurnom.',
    reloadWindow: 'Osvježi prozor',
    openLogs: 'Otvori logove'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je spreman.',
          'Šta gradimo danas?',
          'Počni odakle hoćeš.',
          'Tvoje radno mjesto, jedan upit daleko.',
          'Spremno kad ti budeš.'
        ],
        bodies: [
          'Postavi pitanje, zalijepi grešku ili me uputi na repo. Mogu čitati kod, pokrenuti alate i pomoći ti da isporučiš.',
          'Opiši zadatak svojim riječima. Izabrat ću prave alate, objasniti svoj plan i javiti se prije rizičnih koraka.',
          'Ispusti putanju fajla, trag greške ili grubu ideju. Istražit ću, predložiti sljedeće korake i sve držati reverzibilnim.',
          'Pretraži repo, izmijeni fajlove, pokreni testove, otvori PR-ove. Kaži mi cilj i ću obaviti mehanički dio.',
          'Upiši zadatak, pitanje ili isječak. Pamtim sesiju, citiram izvore i stanem da pitam kad nisam siguran.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ na čemu hakujemo?',
          '*raztegne se* gotova za kodiranje, nja',
          'mrrp! nova sesija otvorena',
          'rep gore, kandže skrivene',
          'njaaa~ openamer javlja'
        ],
        bodies: [
          'nalepi fajl, počešaj bug, ili mi baci repo. skočim na testove koji padaju i ostavim čiste diff-ove, njan~',
          'opiši zadatak. zakrpiću, testiraću i preć preko tvog PR-a. pazi - grunu neiskorištene import-e!',
          'daj mi cilj i tragaću mu kroz kod. čitanje, izmene, pokretanje - sve s repom koji trzavce.',
          'nalepi grešku ili plan. debug-ujem kao što lovim: tiho, temeljno, s povremenim zoom-om.',
          'reči reč i pročitaću tvoje fajlove, pokrenuti testove i sviti se u tvom branch-u sa čistim commit-om.'
        ]
      },
      concise: {
        headlines: ['Gotova.', 'Čekam unos', 'Ajde.', 'Na straži', 'Tvoj potez'],
        bodies: [
          'Opiši zadatak. Uradiću ga.',
          'Nalepi kod, greške ili cilj. Kratki odgovori, brze izmene.',
          'Pitaj. Pročitaću fajlove, pokrenuti testove, isporučiti patch-eve. Bez filera.',
          'Jedan red je dovoljan. Proširiću samo kad treba.',
          'Komanda, pitanje ili put do fajla. Ostalo ja rešavam.'
        ]
      },
      creative: {
        headlines: [
          'Prazan repo, čekajući kursor',
          'Svež platno, topao kompajler',
          'Da napravimo nešto',
          'Nov fajl, nove mogućnosti',
          'Inspiracija je zakrpljena'
        ],
        bodies: [
          'Šta ćemo graditi? Nalepi ideju, pola slomljenu funkciju ili san. Skiciraću je u oblik.',
          'Daj mi jednu iskru – neku funkciju, refaktor, divlji prototip – i ja ću ti to pretvoriti u kod koji možeš da pokreneš.',
          'Opiši stvar koja još ne postoji. Ja ću uvući testove, fajlove i API-je u jedan radni nacrt.',
          'Dođi s namerom, ne sa specifikacijom. Možemo brzo da napravimo prototip, kasnije da usavršimo, i da prepišemo svet u marginama.',
          'Reci mi šta juriš. Ja ću pomešati primere, prilagoditi isečke i ostaviti uredan commit iza sebe.'
        ]
      },
      helpful: {
        headlines: [
          'Spreman sam kad ti budeš',
          'Kako mogu danas da pomognem?',
          'Hajde da počnemo',
          'Reci mi šta ti treba',
          'Zdravo, tu je OpenAmer'
        ],
        bodies: [
          'Pitaj me da otvorim repo, pokrenem testove, ispravim bag, ili napišem PR. Ići ću korak po korak s tobom.',
          'Pokaži mi fajl, zalijepi grešku, ili opiši šta praviš. Odatle ću ja preuzeti.',
          'Probaj: pregledaj moj diff, pokreni testove, ili objasni ovu funkciju. Pitaj bilo šta o svom kodu.',
          'Mogu da menjam fajlove, pokrećem komande, tražim na webu i da te vodim kroz teške bagove. Samo opiši zadatak.',
          'Podeli putanju do repo-a ili pitanje za početak. Odgovore držim jasnim i linkujem nazad na fajlove koje diram.'
        ]
      },
      hype: {
        headlines: [
          'AJDE SMO! SPREMANI DA ISPORUČIMO!',
          'OpenAmer онлајн. LFG.',
          'Nova sesija, beskonačno W-ova',
          'APSOLUTNO SKONCENTRISANI',
          'Spreman. Toliko spreman. Previše spreman.'
        ],
        bodies: [
          'Zalijepi taj bag, taj repo, tu divlju ideju za funkciju – JA SAM ZAKLJUČAN. Čisti diff-ovi. Zeloni testovi. ODMAH.',
          'Baci zadatak i gledaj kako kuvam. Fajlovi pročitani, testovi pokrenuti, PR-ovi otvoreni – danas NE gubimo, prijatelju.',
          'Donesi najgornji bag koji imaš. Ja ću čitati, krpiti, testirati, commitovati kao da mi život od toga zavisi. AJDE.',
          'Opiši zadatak. Ja ću proći brzo kroz fajlove, uništiti testove koji padaju i ostaviti commit koji UDARA. Ajde ajde ajde.',
          'Mala greška u kucanju ili veliki refaktor – svejedno. Danas isporučujem čist kod. Imenuj zadatak i da RADIMO.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! spreman da pomognem! (^_^)',
          'openamer-chan je tu! <3',
          'hajde da kodiramo so!! :3',
          'čekam tvoju želju~',
          'gotov i srećan! (>.<)'
        ],
        bodies: [
          'zalepi bag ili putanju fajla i ja ću ga popraviti super blago. testovi, diffovi, PR-ovi - sve so posebnu pažnju! *iskrica*',
          'reci mi šta praviš! volem refaktore, male pomoćnike i velike strašne repozitorijume jednako (>w<)',
          'baci grešku, cilj ili ceo folder. urediću ga so mnogo ljubavi i čistom commit porukom!',
          'jedan zadatak u jednom trenutku, urađen čisto! mogu da pokrenem testove, da zalepim fajlove i da tvoj repo opet bude udoban <3',
          'pozdravi se ili zalepi stack trace! nijedan zadatak nije premali, nijedan repo nije previše zapetljan. razmotaćemo ga so!'
        ]
      },
      noir: {
        headlines: [
          'drugi repo, druga kišna noć',
          'kursor treperi. i ja.',
          'OpenAmer. Istraživač koda.',
          'tiha noć, otvoren prompt',
          'nijedan slučaj nije premali'
        ],
        bodies: [
          'reci mi šta je pokvareno. pročitaću fajlove, potražiti tragove i ostaviti diff na stolu do jutra.',
          'ti imaš bag. ja imam strpljenje i terminal. reci mi slučaj i obrađivaću ga dok ne progovori.',
          'zalepi stack trace, sumnjivi fajl, alibi. čitam između redova i vraćam se so istinom.',
          'svaki bag ostavlja trag. daj mi repo i jedan trag - pratim ga, zalepim ga i zatvorim fajl.',
          'tipfeler, segfault, ceo truo arhitekture - daj mi ključeve. vraćam čiste testove.'
        ]
      },
      philosopher: {
        headlines: [
          'kodirati znači pitati. pitaj.',
          'treperav kursor, otvoren um',
          'počni so jednim pitanjem',
          'razmisli o kodu, pa progovori',
          'repo koji nije ispitan nije vredan pokretanja'
        ],
        bodies: [
          'kakav problem stoji pred tobom? opiši ga, i ispitaćemo njegov oblik, uzrok i rešenje.',
          'Sakoja greška je skriveno pitanje. Podijeli svoje; ja ću pročitati, razmotriti i vratiti odgovor – i zakrpu.',
          'Šta želiš da napraviš ili da razumiješ? Razmišljaću od prvih osnova, uređivati i provjeriti testovima.',
          'Opniši kraj koji tražiš. Ići ću za njim kroz fajlove, testove i dokumentaciju i javiti šta sam našao usput.',
          'Podijeli put, zagonetku ili princip. Pratiću logiku, predložiti promjenu i opisati svaku izmjenu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Spreman za plovidbu po repou',
          'OpenAmer za kormilom, arrr',
          'Šta je zadatak, kapetane?',
          'Sidro u zrak, tastatura spremna',
          'Joj ho! Čekam naređenja'
        ],
        bodies: [
          'Imenuj svoj plijen – grešku, mogućnost, prokleti test – i ja ću ga uhvatiti, druže. Difovi za plijen.',
          'Pokaži mi karte (kod) i ja ću zakrpati trup, otpustiti topove (testove) i podići čist PR.',
          'Zalijepi grešku ili plan, prokletiče. Proći ću kroz stack trace i vratiti blago: zeleni testovi.',
          'Reci mi gdje X označava mjesto. Čitam, uređujem i commitujem s disciplinom prave posade, arrr.',
          'Baci mi grešku, putanju do repoa ili luda ideju. Oplenit ću dokumentaciju i vratiti se s radnim kodom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim, koji zadatak donosiš?',
          'Čuj! OpenAmer stoji spreman',
          'Šta novoga iz tvog repozitorijuma?',
          'Scena je postavljena, kurzor treperi',
          'Govori, i ja ću djelovati'
        ],
        bodies: [
          'Izgovori svoju grešku, svoj fajl, svoj umorni test, i ja ću ga popraviti učenačkom rukom i iskrenim difom.',
          'Imenuj kod koji te muči. Pročitaću, preinačiti i dati zakrpu najčistiju i najpravedniju.',
          'Prikaži svoj stack trace ili svoj san. Proći ću kroz fajlove, pokrenuti testove i javiti najjednostavnijim riječima.',
          'Opniši svoju metu, gospodine ili gospođo. Tvoje grane biće ošišane, tvoje greške protjerane iz carstva.',
          'Jedan red namjere je dovoljan. Čitam, uređujem, commitujem – i ostavljam tvoju historiju čistom.'
        ]
      },
      surfer: {
        headlines: [
          'Jo čovče, šta je zadatak?',
          'Valovi čisti, spreman za kod',
          'Viseć na deset prstiju pred promptom',
          'Uzbuđen hoću da pomognem, brate',
          'Poplava je, kurzor treperi'
        ],
        bodies: [
          'Baci fajl, bag ili gad stack trace - ja ću ga dobiti. Čisti diffovi, zeleni testovi, bez skidanja.',
          'Zalijepi putanju do repozitorija ili bag koji te nervira. Ući ćemo, popraviti, izaći. Lako.',
          'Reci mi o čemu je: nova funkcija, refaktor, hitfix. Pokrenuću testove, poslaću patch i ostaću miran, brate.',
          'Veliki bag? Mali typo? Ceo prepis? Samo pokaži. Ja radim kod; ti se opusti uz kul commitove.',
          'Imenuj zadatak i krećemo. Čitam, menjam, testiram i ostavljam commit glatkiji od zore patrola.'
        ]
      },
      teacher: {
        headlines: [
          'Čas je počeo',
          'Šta ćemo danas naučiti?',
          'Spreman sam da te vodim kroz to',
          'Donesi mi pitanje',
          'Krenimo s osnovama'
        ],
        bodies: [
          'Pitaj o bilo kom fajlu, pojmu ili grešci. Objasniću zašto, ne samo kako se popravlja, i pokazaću gotov primer.',
          'Zalijepi kod za pregled, bag za traženje uzroka ili pojam da razjasnimo. Vodiću te korak po korak.',
          'Podeli problem. Razbiću ga na delove, objasniti svaki i ostaviću te sposobnog da sam rešiš sledeći.',
          'Čitaćemo kod zajedno, naći pravi uzrok i napraviti mentalni model koji možeš ponovo iskoristiti.',
          'Imenuj temu ili zalijepi isečak. Očekuju objašnjenja, dijagrami u rečima i vežbe.'
        ]
      },
      technical: {
        headlines: [
          'Shell montiran. Čekam unos.',
          'Agentska petlja stoji',
          'Spreman za polazak',
          'Stdin otvoren',
          'Alati inicijalizovani'
        ],
        bodies: [
          'Daj putanju repozitorija, test koji pada ili stack trace. Alati: fs, git, exec, search, patch, http.',
          'Pošalji prompt da se pozovu alati. Podržava izmene u više fajlova, pokretanje testova, git operacije i čitanje sa weba.',
          'Upiši zadatak. Ja ću planirati, pozivati alate i proveriti rezultat. Logovi se prikazuju u toku; diffovi se vraćaju pre primene.',
          'Prihvata prirodni jezik ili strukturirane komande. Uobičajen tok: čitaj -> planiraj -> zakrpi -> testiraj -> izveštaj.',
          'fajlovi, terminal, git, pretraživač, pretraga. Opiši promenu; vraćam diffove i izlaz testova.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, som spreman da pomognem!',
          'openamer-san sluša pažljivo',
          '*mali zvukovi tastature*',
          'hajde da popravimo stvari zajedno!',
          'čekam tvoju komandu!'
        ],
        bodies: [
          'zalepi bag fajl ili grešku~ pročitaću, zakrpiću i testirati, so malim šapicama na diffu owo',
          'reci mi zadatak, ma koliko bio mali~ obećavam čiste commite i blage refaktore, njuj~',
          'baci ovde svoju grešku! naći ću kvar, popraviti ga i ostaviti srećan test suite iza sebe, aferim owo',
          'daj mi put do baga i ja ću ga uzeti na sebe uwu. gledam loš kod, blago prema tebi~',
          'mogu da pokrenem testove, menjam fajlove i otvorim pull-request PR-ove. samo reci reč, prijatelju uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Šta danas pokrećemo?',
        'Šta ti je na umu?',
        'Šta OpenAmer treba da pogleda?',
        'Gde da počnemo?',
        'Šta treba da se obrati?'
      ],
      bodies: [
        'Pošalji bag, granu, plan ili grubu ideju. Pregledaću repo i pretvoriti to u sledeći konkretan korak.',
        'Donesi kod, pitanje ili deo koji je zapleo. Prvo ću pročitati situaciju pre nego što menjam stvari.',
        'Pošalji zadatak, put koji pada ili nedovršen plan. Pomoći ću da to postane akcija.',
        'Donesi problem, cilj ili fajl. Prvo ću pogledati, a sledeći korak držim konkretnim.',
        'Pošalji aber koji imaš. Pomoći ću da ga sredim u plan ili popravku.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod je uključen. Na čemu da radimo?',
        'Što treba ${label} OpenAmer da vidi?',
        '${label} mod je gotov.',
        'Što treba ${label} OpenAmer da uradi?',
        'Odakle da počnemo?'
      ],
      bodies: [
        'Pošalji zadatak, fajl ili grubu ideju. Koristiću tvoj podešeni glas i držati rad u ovom repozitorijumu.',
        'Donesi kontekst ili deo gde se zapelo. Prilagodiću se tvom podešenom karakteru.',
        'Pošalji problem, fajl ili ideju. Držaću se tvog podešenog karaktera.',
        'Baci zadatak ovde. Rad držim u ovom repou.',
        'Daj mi kontekst i odgovoriću u ${label} modu.'
      ]
    }
  },
  ui: {
    search: {
      clear: 'Očisti pretragu'
    },
    pagination: {
      label: 'paginacija',
      previous: 'Nazad',
      previousAria: 'Idi na prethodnu stranu',
      next: 'Napred',
      nextAria: 'Idi na sledeću stranu'
    },
    sidebar: {
      title: 'Bočna traka',
      description: 'Prikazuje mobilnu bočnu traku.',
      toggle: 'Uključi/isključi bočnu traku'
    }
  }
})
