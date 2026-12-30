import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// goranski — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const goranski = defineLocale({
  menu: {
    file: 'Fajl',
    view: 'Pogled',
    agent: 'Agent',
    help: 'Pomoć',
    newSession: 'Nova sesija',
    settings: 'Podešavanja',
    sidebar: 'Bočna traka',
    fileBrowser: 'Pregledač fajlova',
    layoutEditor: 'Uređivač rasporeda',
    skills: 'Veštine',
    cron: 'Zakazani poslovi',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Prečice na tastaturi',
    about: 'O OpenAmer',
    search: 'Pretraga',
    language: 'Jezik',
    theme: 'Tema',
    themeLight: 'Svetla',
    themeDark: 'Tamna',
    themeSystem: 'Sistem'
  },
  common: {
    apply: 'Primeni',
    back: 'Nazad',
    save: 'Sačuvaj',
    saving: 'Čuvanje…',
    cancel: 'Otkaži',
    change: 'Promeni',
    choose: 'Izaberi',
    clear: 'Očisti',
    close: 'Zatvori',
    collapse: 'Skupi',
    confirm: 'Potvrdi',
    connect: 'Poveži',
    connecting: 'Povezivanje…',
    continue: 'Nastavi',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Neuspešno kopiranje',
    delete: 'Izbriši',
    docs: 'Dokumenti',
    done: 'Gotovo',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Neuspešno',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Učitavanje…',
    notSet: 'Nije postavljeno',
    refresh: 'Osveži',
    remove: 'Odstrani',
    replace: 'Zameni',
    retry: 'Pokušaj opet',
    run: 'Pokreni',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    tryHint: term => `Pokušaj “${term}”`,
    on: 'Uključeno',
    off: 'Isključeno'
  },
  fileMenu: {
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u File Exploreru',
    revealFileManager: 'Otvori fasciklu sa fajlom',
    revealInSidebar: 'Prikaži u stablu fajlova',
    copyPath: 'Kopiraj putanju',
    copyRelativePath: 'Kopiraj relativnu putanju',
    rename: 'Preimenuj…',
    delete: 'Obriši',
    renameTitle: 'Preimenuj',
    renameLabel: 'Novo ime',
    deleteTitle: name => `Obrisati ${name}?`,
    deleteBody: 'Biće premješteno u smeće — možete ga vratiti odatle.',
    pathCopied: 'Putanja je kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop je spreman',
    desktopBootFailedWithMessage: message => `Desktop se nije podignu: ${message}`,
    steps: {
      connectingGateway: 'Povezivanje na živi desktop gateway',
      loadingSettings: 'Učitavanje OpenAmer postavki',
      loadingSessions: 'Učitavanje nedavnih sesija',
      startingDesktopConnection: 'Pokretanje desktop veze',
      startingOpenAmerDesktop: 'Pokretanje OpenAmer Desktop-a…'
    },
    errors: {
      backgroundExited: 'OpenAmer pozadinski proces je izašu.',
      backgroundExitedDuringStartup: 'OpenAmer pozadinski proces je izašu tokom pokretanja.',
      backendStopped: 'Backend je stao',
      desktopBootFailed: 'Desktop se nije podignu',
      gatewayConnectionLost: 'Izgubljena veza sa gateway-em',
      gatewaySignInRequired: 'Potrebna prijava na gateway',
      ipcBridgeUnavailable: 'Desktop IPC most nije dostupan.'
    },
    failure: {
      title: 'OpenAmer se nije pokrenu',
      description:
        'Pozadinski gateway se nije podignu. Probaj jedan od koraka za oporavak ispod. Ništa ovdje ne briše tvoje razgovore ni postavke.',
      remoteTitle: 'Potrebna prijava na udaljeni gateway',
      remoteDescription:
        'Tvoja sesija udaljenog gateway-a je istekla. Prijavi se ponovo da bi se ponovo povezao. Ništa ovdje ne briše tvoje razgovore ni postavke.',
      retry: 'Pokušaj ponovo',
      repairInstall: 'Popravi instalaciju',
      useLocalGateway: 'Koristi lokalni gateway',
      gatewaySettings: 'Postavke gateway-a',
      back: 'Nazad',
      openLogs: 'Otvori logove',
      repairHint: 'Popravka ponovo pokreće instaler i može trajati nekoliko minuta na novoj mašini.',
      remoteSignInHint: signInLabel =>
        `Odjavljuje iz sačuvane sesije udaljenog browsera, pa otvara ${signInLabel}. Koristi lokalni gateway da bi prešao na ugrađeni backend.`,
      signOutAndSignIn: 'Odjavi se i prijavi se',
      remoteFailureHint:
        'Proveri adresu gateway-a i prijavu u podešavanjima gateway-a, ili prebaci na lokalni gateway.',
      hideRecentLogs: 'Sakrij nedavne logove',
      showRecentLogs: 'Prikaži nedavne logove',
      signedInTitle: 'Prijavljen',
      signedInMessage: 'Ponovo se povezuje sa udaljenim gateway-em…',
      signInIncompleteTitle: 'Prijavljivanje nije završeno',
      signInIncompleteMessage: 'Prozor za prijavu se zatvorio pre nego što je autentifikacija završena.',
      signInFailed: 'Prijavljivanje nije uspelo',
      signInToRemoteGateway: 'Prijavi se na udaljeni gateway',
      signInWithProvider: provider => `Prijavi se sa ${provider}`,
      identityProvider: 'tvojim pružaocem identiteta'
    }
  },
  notifications: {
    region: 'Obaveštenja',
    hide: 'Sakrij',
    show: 'Prikaži',
    more: count => `${count} više ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Obriši sve',
    dismiss: 'Odbaci obaveštenje',
    details: 'Detalji',
    copyDetail: 'Kopiraj detalj',
    copyDetailFailed: 'Detalj obaveštenja nije moguće kopirati',
    backendOutOfDateTitle: 'Zastareo backend',
    backendOutOfDateMessage:
      'Tvoj OpenAmer backend je stariji od ove desktop verzije i možda neće raditi ispravno. Ažuriraj da se usklade.',
    installMethodUnsupportedTitle: 'Nepodržan način instaliranja',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Nadgradnja je pripremna',
    updateReadyMessage: count => `${count} nova promjena${count === 1 ? '' : 's'} je dostupna.`,
    seeWhatsNew: 'Vidi ča je novo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT trebe ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs je odbio API ključ (401).',
      gatewayAuthFailed: 'Autentifikacija gejveja je neuspjela — provjeri svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop pozadina je odbila taj zahtjev (405 Method Not Allowed). Pokušaj ponovo pokrenuti OpenAmer Desktop.',
      microphonePermission: 'Dozvola za mikrofon je odbijena.',
      openaiRejectedApiKey: 'OpenAI je odbio API ključ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS trebe VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Podesi govor u tekst da koristi glasovni režim.',
      couldNotStartSession: 'Nije moguće pokrenuti glasovnu sesiju',
      microphoneAccessDenied: 'Pristup mikrofonu je odbijen.',
      microphoneConstraintsUnsupported: 'Ovaj uređaj ne podržava ograničenja mikrofona.',
      microphoneFailed: 'Mikrofon je zakašio',
      microphoneInUse: 'Mikrofon se već koristi od druge aplikacije.',
      microphonePermissionDenied: 'Dozvola za mikrofon je odbijena.',
      microphoneStartFailed: 'Nije moguće pokrenuti snimanje mikrofonom.',
      microphoneUnsupported: 'Ovaj runtime ne podržava snimanje mikrofonom.',
      noMicrophone: 'Nijedan mikrofon nije nađen.',
      noSpeechDetected: 'Nije detektovan govor',
      playbackFailed: 'Reprodukcija glasa je zakašila',
      recordingFailed: 'Snimanje glasa je zakašilo',
      transcriptionFailed: 'Transkripcija glasa je zakašila',
      transcriptionUnavailable: 'Glasovno prepisivanje još ne postoji.',
      tryRecordingAgain: 'Probaj snimanje ponovo.',
      unavailable: 'Glas nedostupan'
    },
    native: {
      approvalTitle: 'Trebe odobrenje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Trebe unos',
      inputBody: 'OpenAmer čeka tvoj odgovor.',
      turnDoneTitle: 'OpenAmer završi.',
      turnDoneBody: 'Odgovor je gotov.',
      turnErrorTitle: 'Potez ne uspe.',
      backgroundDoneTitle: 'Pozadinski zadatak završi.',
      backgroundFailedTitle: 'Pozadinski zadatak ne uspe.',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko crtanje je aktivno — otkriven je daljinski ekran (${reason}). GPU ubrzanje je isključeno da ne treperi.`
  },
  billingBlock: {
    titleOpenamer: 'Nema OpenAmer kredita',
    titleProvider: provider => `Nema kredita — ${provider}`,
    fallbackMessage: 'Tvoj račun nema kredita. Dodaj kredite da nastaviš.',
    openBilling: 'Otvori naplatu',
    addCredits: 'Dodaj kredite',
    dismiss: 'Odbaci'
  },
  titlebar: {
    minimize: 'Smanji',
    maximize: 'Uvećaj',
    closeWindow: 'Zatvori',
    hideSidebar: 'Sakrij bočnu traku',
    showSidebar: 'Pokaži bočnu traku',
    search: 'Traži',
    searchTitle: 'Traži sesije, poglede i radnje',
    swapSidebarSides: 'Zameni strane bočne trake',
    swapSidebarSidesTitle: 'Zameni strane sesija i pregledača fajlova',
    hideRightSidebar: 'Sakrij desnu bočnu traku',
    showRightSidebar: 'Pokaži desnu bočnu traku',
    muteHaptics: 'Utišaj haptiku',
    unmuteHaptics: 'Uključi haptiku',
    openSettings: 'Otvori podešavanja',
    openStarmap: 'Otvori graf memorije',
    openKeybinds: 'Prečice na tastaturi',
    layoutEditor: 'Uređivač rasporeda',
    layoutEditorTitle: 'Uređivač rasporeda — ⌘-klik vraća raspored'
  },
  keybinds: {
    title: 'Prečice na tastaturi',
    subtitle: open => `Klikni prečicu da je prevežeš · ${open} ponovo otvara ovaj panel.`,
    search: 'Traži prečice…',
    rebind: 'Preveži',
    reset: 'Vrati na podrazumevano',
    resetAll: 'Vrati sve',
    pressKey: 'Pritisni taster…',
    set: 'postavi',
    conflictWith: label => `Takođe vezano za “${label}”`,
    categories: {
      composer: 'Sastavljač',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Prikaz'
    },
    actions: {
      'keybinds.openPanel': 'Otvori prečice na tastaturi',
      'nav.commandPalette': 'Otvori paletu komandi',
      'nav.commandCenter': 'Otvori komandni centar',
      'nav.settings': 'Otvori postavke',
      'nav.profiles': 'Otvori profile',
      'nav.skills': 'Otvori veštine',
      'nav.messaging': 'Otvori poruke',
      'nav.artifacts': 'Otvori artefakte',
      'nav.cron': 'Otvori zakazane poslove',
      'nav.agents': 'Otvori agente',
      'session.new': 'Nova sesija',
      'session.newTab': 'Novi tab sesije',
      'session.newWindow': 'Novi prozor',
      'session.next': 'Sledna sesija',
      'session.prev': 'Prethodna sesija',
      'session.slot.1': 'Prebaci na skorašnju sesiju 1',
      'session.slot.2': 'Prebaci na skorašnju sesiju 2',
      'session.slot.3': 'Prebaci na skorašnju sesiju 3',
      'session.slot.4': 'Prebaci na skorašnju sesiju 4',
      'session.slot.5': 'Prebaci na skorašnju sesiju 5',
      'session.slot.6': 'Prebaci na skorašnju sesiju 6',
      'session.slot.7': 'Prebaci na skorašnju sesiju 7',
      'session.slot.8': 'Prebaci na skorašnju sesiju 8',
      'session.slot.9': 'Prebaci na skorašnju sesiju 9',
      'session.focusSearch': 'Traži sesije',
      'session.togglePin': 'Zakači / otkači trenutnu sesiju',
      'workspace.newWorktree': 'Novo radno drvo',
      'composer.focus': 'Fokusiraj sastavljač',
      'composer.modelPicker': 'Otvori birač modela',
      'composer.voice': 'Počni / zaustavi glasovni razgovor',
      'view.toggleSidebar': 'Prikaži / sakrij bočnu traku sesija',
      'view.toggleRightSidebar': 'Prikaži / sakrij pregledač datoteka',
      'view.toggleReview': 'Prikaži / sakrij panel za pregled',
      'view.showFiles': 'Prikaži pregledač datoteka',
      'view.showTerminal': 'Prikaži / sakrij terminal',
      'view.newTerminal': 'Novi terminal',
      'view.nextTerminal': 'Sledeći terminal',
      'view.prevTerminal': 'Prethodni terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Pošalji izbor iz terminala u sastavljač',
      'view.closeTab': 'Zatvori tab',
      'view.reopenTab': 'Ponovo otvori zatvoreni tab',
      'view.flipPanes': 'Zameni strane bočne trake',
      'appearance.toggleMode': 'Prebaci svetlu / tamnu temu',
      'profile.default': 'Prebaci na podrazumevani profil',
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
      'profile.prev': 'Pređašnji profil',
      'profile.toggleAll': 'Uključi/isključi pregled svih profila',
      'profile.create': 'Napravi profil',
      'composer.send': 'Pošalji poruku',
      'composer.newline': 'Ubaci nov red',
      'composer.steer': 'Usmeri tekući potez',
      'composer.queue': 'Stavi poruku u red',
      'composer.sendQueued': 'Pošalji sledeći potez iz reda',
      'composer.mention': 'Referentne datoteke, fascikle, URLs',
      'composer.slash': 'Paleta so kosim komandama',
      'composer.help': 'Brza pomoć',
      'composer.history': 'Smenjuj iskačući prozor / istoriju',
      'composer.cancel': 'Zatvori iskačući prozor · otkaži izvršavanje'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Izaberi jezik za interfejs na desktopu.',
    saving: 'Čuvanje jezika…',
    saveError: 'Ažuriranje jezika nije uspelo',
    switchTo: 'Promeni jezik',
    searchPlaceholder: 'Traži jezike…',
    noResults: 'Nema nađenih jezika'
  },
  settings: {
    closeSettings: 'Zatvori podešavanja',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Vrati na podrazumevano',
    resetConfirm: 'Vratiti sva podešavanja na OpenAmer podrazumevano?',
    exportFailed: 'Izvoz nije uspeo',
    resetFailed: 'Vraćanje nije uspelo',
    nav: {
      groups: {
        chat: 'Ćaskanje i odgovori',
        connect: 'Pristup i ključevi',
        behavior: 'Ponašanje',
        surface: 'Interfejs',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jezik',
        pet: 'Kompanjon',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Glavni model',
        fallback: 'Rezervni modeli',
        auxiliary: 'Pomoćni modeli',
        subagents: 'Podagenti',
        moa: 'Mešavina agenata'
      },
      providers: 'Provajderi',
      providerAccounts: 'Nalozi',
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Prilagođeni endpointi',
      gateway: 'Prolaz',
      apiKeys: 'Alati i ključevi',
      keybinds: 'Prečice na tastaturi',
      keysTools: 'Alati',
      keysSettings: 'Postavke',
      mcp: 'MCP',
      archivedChats: 'Arhivirani razgovori',
      about: 'O',
      billing: 'Naplata',
      notifications: 'Obaveštenja',
      plugins: 'Dodaci'
    },
    plugins: {
      title: 'Dodaci za desktop',
      blurb:
        'UI ekstenzije učitane u ovu aplikaciju — spakovane so build ili stavljene u folder desktop-plugins (uključujući i one koje OpenAmer piše). Isključivanje odmah uklanja dodatak i ostaje posle restarta.',
      count: n => `${n} je instaliran`,
      openFolder: 'Otvori folder so pluginove',
      manage: 'Upravljaj pluginove agenta',
      rescan: 'Ponovno skeniraj',
      reveal: 'Prikaži u upravniku fajlova',
      enable: 'Omogući',
      disable: 'Onemogući',
      failed: 'neuspješno',
      empty: 'Još nijedan desktop plugin nije instaliran.',
      kinds: {
        bundled: 'u paketu',
        disk: 'na disku',
        runtime: 'vrijeme izvršavanja'
      }
    },
    notifications: {
      title: 'Obavještenja',
      intro:
        'Nativna desktop obavještenja, odvojena od toastova u aplikaciji. Ova su lokalna za uređaj — svaki kompjuter čuva svoja podešavanja.',
      enableAll: 'Omogući obavještenja',
      enableAllDesc: 'Glavni prekidač. Isključi ovo da utišate svako obavještenje ispod.',
      focusedHint: 'Obavještenja o završetku se aktiviraju samo dok je OpenAmer u pozadini.',
      kinds: {
        approval: {
          label: 'Potrebno odobrenje',
          description: 'Naredba čeka da je odobriš ili odbiješ.'
        },
        input: {
          label: 'Potreban unos',
          description: 'OpenAmer je postavio pitanje ili treba lozinku ili tajnu.'
        },
        turnDone: {
          label: 'Odgovor spreman',
          description: 'Tok se završio dok je OpenAmer bio u pozadini.'
        },
        turnError: {
          label: 'Neuspješan tok',
          description: 'Tok se završio s greškom.'
        },
        backgroundDone: {
          label: 'Pozadinski zadatak završen',
          description: 'Terminalna komanda u pozadini je završena.'
        },
        credits: {
          label: 'Upozorenja za kredit',
          description: 'Pristup kreditu je pauziran ili vraćen.'
        }
      },
      test: 'Pošalji probno obaveštenje',
      testTitle: 'OpenAmer',
      testBody: 'Obaveštenja rade.',
      testSent: 'Test poslat. Ako se ništa ne pojavi, proveri dozvole za obaveštenja u OS i Fokus/Ne uznemiravaj.',
      testUnsupported: 'Ovaj sistem ne podržava nativna obaveštenja.',
      completionSoundTitle: 'Zvuk završetka',
      completionSoundDesc: 'Svira kada se završi potez agenta. Izaberi preset i poslušaj ga ovde.',
      completionSoundPreview: 'Poslušaj'
    },
    sections: {
      model: 'Model',
      chat: 'Čet',
      appearance: 'Izgled',
      workspace: 'Radni prostor',
      safety: 'Sigurnost',
      memory: 'Memorija i kontekst',
      voice: 'Glas',
      advanced: 'Napredno'
    },
    searchPlaceholder: {
      about: 'O OpenAmer Desktop',
      config: 'Pretraži podešavanja...',
      gateway: 'Veza so pristupnom tačkom...',
      keys: 'Pretraži API ključeve...',
      mcp: 'Pretraži MCP servere...',
      sessions: 'Traži arhivirane sesije...'
    },
    modeOptions: {
      light: {
        label: 'Svetla',
        description: 'Svetle površine na desktop'
      },
      dark: {
        label: 'Tamna',
        description: 'Radno mesto bez odsjaja'
      },
      system: {
        label: 'Sistem',
        description: 'Prati izgled OS'
      }
    },
    customEndpoints: {
      title: 'Prilagođeni endpointi',
      delete: 'Izbriši endpoint',
      emptyTitle: 'Nema prilagođenih endpointa',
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
      checking: 'Proverava status Computer Use…',
      installHint: 'Instaliraj cua-driver backend ispod za upravljanje ovom mašinom.',
      screenRecording: 'Snimanje ekrana',
      driverHealth: 'Stanje drajvera',
      ready: 'Computer Use je spreman. Zamoli agenta da snimi aplikaciju i klika po njoj.'
    },
    uninstall: {
      dangerZone: 'Opasna zona',
      confirm: 'Potvrdi deinstalaciju',
      action: 'Odinstaliraj OpenAmer',
      guiTitle: 'Odinstaliraj samo Chat GUI',
      guiDesc: 'Odstrani ovu desktop aplikaciju. OpenAmer agent, tvoja konfiguracija i razgovori ostaju.',
      guiConsequence: 'desktop Chat GUI (ova aplikacija i njeni podaci)',
      liteTitle: 'Odinstaliraj GUI + agent, zadrži moje podatke',
      liteDesc:
        'Odstrani aplikaciju i OpenAmer agent, ali zadrži konfiguraciju, razgovore i tajne za buduću reinstalaciju.',
      liteConsequence: 'Chat GUI i OpenAmer agent (konfiguracija, razgovori i tajne se zadržavaju)',
      fullTitle: 'Odinstaliraj sve',
      fullDesc:
        'Odstrani aplikaciju, agent i sve korisničke podatke - konfiguracija, razgovori, zakazani poslovi, tajne, logovi.',
      fullConsequence: 'SVE - Chat GUI, OpenAmer agent i sva tvoja konfiguracija, razgovori, tajne i logovi'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag automatskog punjenja',
      reloadTo: 'Dopuni do',
      reloadToAria: 'Iznos dopune za automatsko punjenje',
      turnOffQuestion: 'Isključiti automatsko punjenje?',
      turnOff: 'Isključi',
      disable: 'Onemogući',
      openVerification: 'Otvori stranicu za verifikaciju',
      dismiss: 'Odbaci',
      waiting: 'Čeka se verifikacioni link…',
      verifyToContinue: 'Verifikuj da nastaviš',
      openPortal: 'Otvori portal',
      currentPlan: 'Trenutni plan',
      scheduled: 'Zakazano',
      downgrade: 'Smanji plan',
      backToBilling: 'Nazad na naplatu',
      plans: 'Planovi',
      noPlans: 'Trenutno nema planova za promenu.',
      tryAgain: 'Probaj opet'
    },
    memoryProvider: {
      loadFailed: error => `Podešavanja provajdera memorije ne uspeše da se učitaju: ${error}`,
      retry: 'Pokušaj opet',
      loading: 'Učitavanje podešavanja provajdera memorije...',
      settingsTitle: label => `Podešavanja za ${label}`,
      pillSet: label => `${label} postavljeno`,
      pillUnset: label => `${label} nije postavljeno`,
      fullConfig: 'Puna konfiguracija…'
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ovo su samo desktop podešavanja prikaza. Režim kontroliše osvetljenje; tema kontroliše paletu akcenta i stil površine razgovora.',
      colorMode: 'Režim boja',
      colorModeDesc: 'Izaberi fiksni režim ili pusti OpenAmer da prati sistemsko podešavanje.',
      toolViewTitle: 'Prikaz poziva alata',
      toolViewDesc: 'Proizvod skriva sirove podatke alata; Tehnički prikazuje ceo ulaz/izlaz.',
      uiScaleTitle: 'Skala interfejsa',
      uiScaleDesc: (percent: number) =>
        `Skalira tekst i kontrole u celoj aplikaciji. Cmd/Ctrl sa +, - i 0 takođe radi. Trenutno: ${percent}%.`,
      translucencyTitle: 'Providnost prozora',
      translucencyDesc: 'Vidi svoj desktop kroz ceo prozor. Samo macOS i Windows.',
      backdropTitle: 'Pozadina razgovora',
      backdropDesc: 'Bleda slika statue iza razgovora.',
      embedsTitle: 'Ugrađeni sadržaji',
      embedsDesc:
        'Bogati pregledi se učitavaju sa sajtova trećih strana (YouTube, X, …). Pitaj prikazuje privremeni prikaz dok ne dozvoliš svaki; Uvek ih učitava automatski; Isključeno zadržava obične linkove.',
      embedsAsk: 'Pytaj',
      embedsAlways: 'Sekda',
      embedsOff: 'Isključeno',
      embedsReset: (count: number) => `Resetuj ${count} dozvoljeno ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkt',
      productDesc: 'Čovjeku prijateljski rad alata sa kratkim sažetcima.',
      technical: 'Tehnički',
      technicalDesc: 'Uključi sirove argumente/rezultate alata i detalje nižeg nivoa.',
      themeTitle: 'Tema',
      themeDescriptions: {
        cyberpunk: 'Neon zelena na crnoj — matriks terminal',
        ember: 'Topla karmina i bronza — duh kovačnice',
        midnight: 'Duboka plavo-ljubičasta sa hladnim akcentima',
        mono: 'Čista siva — minimalno i usredotočeno',
        openamer: 'Staklene neutralne boje sa plavim OpenAmer akcentima',
        'openamer-2026': 'Neutralne sive, skoro crne akcije, pill composer — standard 2026',
        slate: 'Hladna škriljčasto-plava — tema usredotočena na razvoj',
        'openamer-2027': 'Slojevito papirno platno, tamno kako obsidijan, jedan plavi signal — standard za 2027'
      },
      themeDesc: 'Samo desktop palete. Izabrani mod se primjenjuje odozgo.',
      themeSearchPlaceholder: 'Traži svoje teme ili VS Code Marketplace…',
      themeMarketplaceTag: 'Sa VS Code Marketplace-a',
      themeProfileNote: profile => `Sačuvano za ${profile} profil — svaki profil drži svoju temu.`,
      installTitle: 'Instaliraj iz VS Code-a',
      installDesc:
        'Zalijepi id ekstenzije sa Marketplace-a (npr. dracula-theme.theme-dracula) da njegovu temu pretvoriš u desktop paletu.',
      installPlaceholder: 'izdavač.ekstenzija',
      installButton: 'Instaliraj',
      installing: 'Instalira se…',
      installError: 'Nije moglo instalirat tu temu.',
      installed: name => `Instalirano „${name}“.`,
      removeTheme: 'Ukloni temu',
      importedBadge: 'Importirano',
      pet: {
        title: 'Ljubimac',
        intro:
          'Posvoj animirani petdex maskotu koji lebdi nad aplikacijom i reaguje na to što OpenAmer radi — trči dok alati rade, slavi kad uspije, i ljuti se na greške.',
        restartHint:
          'Ljubimci trebaju brzi restart — aplikacija koja radi je počela prije nego što je ova funkcija dodata. Zatvori i ponovo otvori OpenAmer, pa se vrati ovamo.',
        on: 'Uključeno',
        off: 'Isključeno',
        scaleTitle: 'Veličina',
        scaleDesc: 'Promijeni veličinu lebdećeg maskota. Primjenjuje se svuda odmah.',
        roamTitle: 'Lutanje',
        roamDesc: 'Pusti ljubimca da sam lutaju prozorom dok je besposlen.',
        chooseTitle: 'Izaberi ljubimca',
        chooseDesc: 'Izbor instalira ga (ako treba) i čini ga aktivnim.',
        searchPlaceholder: 'Traži ljubimce…',
        unreachable: 'Nije moglo doći do petdex galerije. Provjeri vezu i ponovo otvori ovu stranicu.',
        noMatch: query => `Nijedan ljubimac ne odgovara „${query}“.`,
        installedTag: 'instalirano',
        generatedTag: 'Generirano',
        countCapped: (cap, total) => `Prikazuje se ${cap} od ${total} — upiši da suziš.`,
        count: n => `${n} ljubimac${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Obriši ${name}`,
        deleteTitle: name => `Obriši ${name}?`,
        deleteBody: 'Ova trajno briše ljubimca — ne more da se ponovo instalira.',
        deleteConfirm: 'Obriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj ljubimca',
        renamePlaceholder: 'Ime ljubimca',
        renameSave: 'Sačuvaj',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Ne moga da usvojim ${slug}`,
        uninstallFailed: slug => `Ne moga da deinstaliram ${slug}`,
        renameFailed: slug => `Ne moga da preimenujem ${slug}`,
        exportFailed: slug => `Ne moga da izvezem ${slug}`,
        noneAvailable: 'Sada nema ljubimaca za uključivanje.',
        turnOnFailed: 'Ne moga da uključim ljubimca.',
        turnOffFailed: 'Ne moga da isključim ljubimca.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer radna površina',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Verzija ne je dostupna',
      updates: 'Ažuriranja',
      checkNow: 'Proveri sada',
      checking: 'Proveravam…',
      seeWhatsNew: 'Vidi šta je novo',
      updateNow: 'Ažuriraj sada',
      releaseNotes: 'Beleške o izdanju',
      onLatest: 'Si na najnoviju verziju.',
      installing: 'Sada se instalira ažuriranje.',
      cantUpdate: 'Ova verzija ne može da se ažurira iz samog programa.',
      cantReach: 'Nismo mogli da pristupimo serveru za ažuriranje.',
      tapCheck: 'Dodirni "Proveri sad" da potražiš ažuriranja.',
      updateReady: count => `Novo ažuriranje je spremno (${count} promjena${count === 1 ? '' : 's'} uključena).`,
      lastChecked: age => `Zadnji put provjereno ${age}`,
      justNowSuffix: ' · upravo sad',
      automaticUpdates: 'Automatska ažuriranja',
      automaticUpdatesDesc: 'OpenAmer automatski provjera ažuriranja u pozadini i javlja ti kad je jedno spremno.',
      branchCommit: (branch, commit) => `Grana ${branch} · Komit ${commit}`,
      never: 'nikad',
      justNow: 'upravo sad',
      minAgo: count => `prije ${count} minuta`,
      hoursAgo: count => `prije ${count} sati`,
      daysAgo: count => `prije ${count} dana`
    },
    config: {
      none: 'Ništa',
      noneParen: '(ništa)',
      builtinOnly: 'Samo ugrađeno',
      notSet: 'Nije postavljeno',
      commaSeparated: 'vrijednosti odvojene zarezom',
      loading: 'Učitavanje OpenAmer konfiguracije...',
      emptyTitle: 'Ništa za konfiguraciju',
      emptyDesc: 'Ovaj dio nema podesivih postavki.',
      failedLoad: 'Postavke nisu mogle da se učitaju',
      autosaveFailed: 'Automatsko čuvanje nije uspjelo',
      imported: 'Konfiguracija je uvezena',
      invalidJson: 'Neispravan JSON konfiguracije',
      keepAwakeTitle: 'Zadrži kompjuter budan',
      keepAwakeDesc:
        'Zadrži ovu mašinu da ne spava, kako bi dugački ili noćni rad trajao. Ekran može i dalje da se zatamni.'
    },
    credentials: {
      pasteKey: 'Zalijepi ključ',
      pasteLabelKey: label => `Zalijepi ${label} ključ`,
      optional: 'Neobavezno',
      enterValueFirst: 'Najprije unesi vrijednost.',
      couldNotSave: 'Nije moguće sačuvati kredencijal.',
      remove: 'Ukloni',
      getKey: 'Dobij ključ',
      saving: 'Spremanje'
    },
    envActions: {
      actionsFor: label => `Akcije za ${label}`,
      credentialActions: 'Akcije kredencijala',
      manageInKeys: 'Upravljaj u API ključevima',
      docs: 'Dokumentacija',
      hideValue: 'Sakrij vrijednost',
      revealValue: 'Prikaži vrijednost',
      replace: 'Zamijeni',
      set: 'Postavi',
      clear: 'Očisti'
    },
    gateway: {
      loading: 'Učitavanje podešavanja gejveja...',
      unavailableTitle: 'Podešavanja gejveja nisu dostupna',
      unavailableDesc: 'Desktop IPC most ne izlaže podešavanja gejveja.',
      title: 'Povezivanje gejveja',
      envOverride: 'nadjačavanje okoline',
      intro:
        'OpenAmer Desktop standardno startuje svoj lokalni gateway. Koristi remote gateway kad hoćeš da ova aplikacija kontroliše OpenAmer backend koji već radi na drugoj mašini ili iza pouzdanog proxyja. Izaberi profil ispod da mu daš svoj remote host.',
      appliesTo: 'Primenjuje se na',
      allProfiles: 'Svi profili',
      defaultConnection: 'Defaultna konekcija za svaki profil koji nema svoj override.',
      profileConnection: profile =>
        `Veza se koristi samo kad je “${profile}” aktiven profil. Izberi Koristi podrazumevani gateway da ukloniš ovo.`,
      envOverrideTitle: 'Environment varijable kontrolišu ovu desktop sesiju.',
      envOverrideDesc:
        'Poništi OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN da koristiš sačuvano podešavanje ispod.',
      modeTitle: 'Način konekcije',
      localTitle: 'Lokalni gateway',
      localDesc: 'Startuje privatni OpenAmer backend na localhost. To je default i radi offline.',
      inheritTitle: 'Koristi defaultni gateway',
      inheritDesc: 'Ukloni override ovog profila i koristi defaultnu konekciju.',
      remoteTitle: 'Udaljeni gateway',
      remoteDesc: 'Poveži ovu desktop shell sa remote OpenAmer backendom.',
      remoteAuthHint:
        'Hosted gatewayi koriste OAuth ili korisničko ime i lozinku; self-hosted mogu koristiti session token.',
      cloudTitle: 'OpenAmer Oblak',
      cloudDesc: 'Prijavi se jednom u OpenAmer Cloud i izaberi iz agenata na svom nalogu — nema URL da zalijepiš.',
      cloudSignInTitle: 'OpenAmer Oblak',
      cloudSignIn: 'Prijavi se u OpenAmer Cloud',
      cloudSignedIn: 'Prijavljen u OpenAmer Cloud',
      cloudNeedsSignIn: 'Prijavi se u OpenAmer Cloud da otkriješ agente na svom nalogu.',
      cloudSignedInDesc: 'Prijavljen si. Izaberi agenta ispod; sesija se automatski osvježava.',
      cloudAgentsTitle: 'Tvoji agenti',
      cloudOrgPickerTitle: 'Izaberi organizaciju',
      cloudOrgSelect: 'Izaberi',
      cloudOrgChange: 'Promijeni org',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudLoadingAgents: 'Učitavanje tvojih agentova…',
      cloudNoAgents: {
        before: 'Nema agentova na ovom nalogu. Napravi jedan u ',
        linkText: 'OpenAmer portalu',
        after: ', pa osvježi.'
      },
      cloudRefresh: 'Osvježi',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezivanje…',
      cloudDiscoverFailed: 'Nije moguće učitati tvoje OpenAmer Cloud agente',
      cloudConnectFailed: 'Nije moguće se povezat s tim agentom',
      cloudSignInFailed: 'Prijava u OpenAmer Cloud nije uspjela',
      cloudSignedOutTitle: 'Odjavljen iz OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesija OpenAmer Cloud je obrisana.',
      cloudConnectedTitle: 'Povezano',
      cloudConnectedPill: 'Povezano',
      cloudConnectedTo: name => `Povezano s ${name}.`,
      cloudAgentProvisioning: 'Opremanje…',
      cloudStatusLabel: status => `Stanje: ${status}`,
      remoteUrlTitle: 'Udaljeni URL',
      remoteUrlDesc:
        'Osnovni URL za udaljenu pozadinu nadzorne ploče. Podržani su prefiksi putanja, na primjer /openamer.',
      probing: 'Provjeravanje kako se ovaj prolaz autentificira…',
      probeError: 'Ovaj prolaz još nije dostupan. Provjeri URL — način autentifikacije će se pojaviti kad odgovori.',
      signedIn: 'Prijavljen',
      signIn: 'Prijavi se',
      signOut: 'Odjavi se',
      signInWith: provider => `Prijavi se so ${provider}`,
      authTitle: 'Autentifikacija',
      authSignedInPassword: 'Ova gejtvej koristi ime korisnika i lozinku. Prijavljeni ste; sesija se sama osvježava.',
      authSignedInOauth: 'Ova gejtvej koristi OAuth. Prijavljeni ste; sesija se sama osvježava.',
      authNeedsPassword:
        'Ova gejtvej koristi ime korisnika i lozinku. Prijavite se da ovlaštite ovu desktop aplikaciju.',
      authNeedsOauth: provider =>
        `Ova gejtvej koristi OAuth. Prijavite se so ${provider} da ovlaštite ovu desktop aplikaciju.`,
      tokenTitle: 'Sesijski token',
      tokenDesc:
        'Sesijski token kontrolne table koji se koristi za REST i WebSocket pristup. Ostavite prazno da zadržite sačuvani token.',
      existingToken: value => `Postojeći token ${value}`,
      savedToken: 'sačuvano',
      pasteSessionToken: 'Zalijepite sesijski token',
      testRemote: 'Testiraj udaljeno',
      saveForRestart: 'Sačuvaj za sljedeći restart',
      saveAndReconnect: 'Sačuvaj i ponovo se poveži',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Prikaži desktop.log u vašem menadžeru fajlova — korisno kad gejtvej ne uspije da se pokrene.',
      openLogs: 'Otvori logove',
      incompleteTitle: 'Nepotpuna udaljena gejtvej',
      incompleteSignIn: 'Unesite udaljeni URL i prijavite se prije prelaska na udaljeno.',
      incompleteToken: 'Unesite udaljeni URL i sesijski token prije prelaska na udaljeno.',
      incompleteSignInTest: 'Unesite udaljeni URL i prijavite se prije testiranja.',
      incompleteTokenTest: 'Unesite udaljeni URL i sesijski token prije testiranja.',
      enterUrlFirst: 'Prvo unesite udaljeni URL.',
      restartingTitle: 'Veza gejtveja se restartira',
      savedTitle: 'Podešenja gejveja su sačuvana',
      restartingMessage: 'OpenAmer Desktop će se ponovo povezat so sačuvanim podešenjima — šel ostaje otvoren.',
      savedMessage: 'Sačuvano za sljedeći restart.',
      connectedTo: (baseUrl, version) => `Povezano so ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Udaljeni gejvej je dostupan',
      signedOutTitle: 'Odjavljen',
      signedOutMessage: 'Sesija udaljenog gejveja je obrisana.',
      failedLoad: 'Podešenja gejveja se nisu mogla učitat',
      signInFailed: 'Prijava nije uspjela',
      signOutFailed: 'Odjava nije uspjela',
      testFailed: 'Test udaljenog gejveja nije uspio',
      applyFailed: 'Nije moglo primijenit podešenja gejveja',
      saveFailed: 'Nije moglo sačuvat podešenja gejveja',
      sshTitle: 'Poveži se so SSH',
      sshDesc:
        'OpenAmer se pokreće na udaljenoj mašini preko SSH-a i tuneluje se na ovu aplikaciju — ništa ne treba pokretat ni se izlagat. Treba radjen SSH pristup so ključem do hosta.',
      sshTrustHint: 'Prvi prikazani ključ hosta je vjerovan i fiksiran; kasnije promjene padaju.',
      sshHostTitle: 'Domaćin',
      sshHostDesc: 'user@host, ili alias Host iz ~/.ssh/config.',
      sshHostPick: 'Izaberi host…',
      sshHostPickTitle: 'Domaćin',
      sshHostPickDesc: 'Alias Host iz ~/.ssh/config, ili Custom da upišeš jedan.',
      sshHostCustom: 'Custom (ručno upiši)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili tvoj trenutni korisnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Porta',
      sshPortDesc: 'Prazno = 22 ili port iz ~/.ssh/config.',
      sshKeyTitle: 'Datoteka identiteta',
      sshKeyDesc: 'Putanja privatnog ključa. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Putanja OpenAmer (opciono)',
      sshOpenAmerPathDesc: 'Puna putanja do udaljenog openamer binarnog fajla. Prazno = automatsko otkrivanje.',
      sshOpenAmerPathPlaceholder: 'automatski',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži se',
      sshButtonsHint: 'Čuvanje se primenjuje pri sledećem pokretanju. Poveži se ponovo sada.',
      sshReachable: (host, platform) => `Dostupno: ${host} (${platform}) — OpenAmer našaou`,
      sshIncompleteHost: 'Unesite SSH host pre povezivanja.',
      sshErrUnreachable: 'Nije moguće doći do tog hosta preko SSH. Proverite host, port i mrežu.',
      sshErrAuth:
        'SSH autentifikacija nije uspela. Učitajte ključ u ssh-agent (ssh-add) ili postavite IdentityFile u ~/.ssh/config — OpenAmer pokreće ssh bez interakcije.',
      sshErrHostKey:
        'Ključ hosta je PROMENJEN od poslednjeg povezivanja. Proverite da li je to očekivano, pa pokrenite ssh-keygen -R <host> i povežite se ponovo.',
      sshErrNotInstalled:
        'OpenAmer nije instaliran na udaljenom hostu. Instalirajte ga tamo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavite putanju OpenAmer.',
      sshErrPlatform:
        'Nepodržana udaljena platforma. OpenAmer Desktop SSH mod podržava udaljene hostove sa Linux, macOS i Windows.',
      sshErrTimeout: 'SSH veza je istekla. Host je možda nedostupan ili uspavan.',
      sshErrUpdateRequired: 'Ažurirajte OpenAmer na udaljenom hostu pre povezivanja sa Desktop SSH.',
      sshErrUnknown: 'SSH veza nije uspela.'
    },
    keys: {
      loading: 'Učitavanje API ključeva i kredencijala...',
      failedLoad: 'API ključevi nisu učitani',
      empty: 'Još ništa nije podešeno u ovoj kategoriji.'
    },
    mcp: {
      loading: 'Učitavanje MCP servera...',
      failedLoad: 'MCP podešavanje nije učitano',
      nameRequiredTitle: 'Trebe ime',
      nameRequiredMessage: 'Daj ovom MCP serveru ključ konfiguracije.',
      objectRequired: 'Konfiguracija servera trebe da je JSON objekt.',
      invalidJson: 'Nevažeći MCP JSON',
      saveFailed: 'Čuvanje ne uspe',
      removeFailed: 'Uklanjanje ne uspe',
      gatewayUnavailableTitle: 'Gateway nije dostupan',
      gatewayUnavailableMessage: 'Poveži gateway ponovo pre ponovnog učitavanja MCP.',
      reloadedTitle: 'MCP alati su ponovo učitani',
      reloadedMessage: 'Nove šeme alata važe za nove turnuse.',
      reloadFailed: 'Ponovno učitavanje MCP ne uspe',
      savedTitle: 'MCP server je sačuvan',
      savedMessage: name => `${name} važi posle ponovnog učitavanja MCP.`,
      newServer: 'Novi server',
      reload: 'Ponovo učitaj MCP',
      reloading: 'Ponovno učitavanje...',
      emptyTitle: 'Nema MCP servera',
      emptyDesc: 'Dodaj stdio ili HTTP server da izložiš MCP alate.',
      disabled: 'isključeno',
      editServer: 'Uredi server',
      name: 'Ime',
      serverJson: 'JSON servera',
      remove: 'Ukloni',
      saveServer: 'Sačuvaj server',
      test: 'Testiraj vezu',
      testing: 'Testiranje...',
      testOk: count => `Povezano — ${count} alat${count === 1 ? '' : 's'} dostupan`,
      testFailed: 'Povezivanje nije uspjelo',
      enableServer: name => `Omogući ${name}`,
      disableServer: name => `Onemogući ${name}`,
      serverEnabled: name => `${name} omogućeno — primjenjuje se na nove sesije.`,
      serverDisabled: name => `${name} onemogućeno — primjenjuje se na nove sesije.`,
      toggleFailed: name => `Promjena ${name} nije uspjela`,
      tabServers: 'Serveri',
      tabCatalog: 'Katalog',
      catalogLoading: 'Učitavanje MCP kataloga...',
      catalogLoadFailed: 'MCP katalog se nije učitao',
      catalogEmpty: 'Nema dostupnih stavki kataloga.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Omogućeno',
      catalogNeedsInstall: 'Potreban build',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Instaliranje...',
      catalogInstallStarted: name => `Instaliranje ${name}... primjenjuje se na nove sesije kad završi.`,
      catalogInstallFailed: name => `Instaliranje ${name} nije uspjelo`,
      catalogEnvPrompt: name => `${name} traži kredencijale`,
      catalogEnvRequired: 'Popuni obavezne vrijednosti prije instaliranja.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogućeno`,
      statusConnecting: 'Povezivanje…',
      statusNeedsAuth: 'Potrebna autentifikacija',
      statusError: 'Greška',
      statusOff: 'Isključeno',
      allServers: 'Svi serveri',
      authenticatedTitle: 'Autentificiran',
      authenticatedMessage: (server, count) => `${server}: ${count} alati`,
      waitingForBrowser: 'Čekamo browser…',
      authenticate: 'Autentificiraj',
      unsavedConnect: 'Nije sačuvano — sačuvaj mcp.json da se povežeš.',
      enableTool: tool => `Uključi ${tool}`,
      disableTool: tool => `Isključi ${tool}`,
      noOutput: 'Još nema izlaza.'
    },
    model: {
      loading: 'Učitavanje konfiguracije modela...',
      appliesDesc:
        'Primenjuje se na nove sesije. Koristi izbor modela u kompozitoru da u letu zameniš aktivni razgovor.',
      provider: 'Provajder',
      model: 'Model',
      applying: 'Primenjivanje...',
      defaultsLabel: 'Podrazumevano',
      reasoning: 'Rasuđivanje',
      reasoningOff: 'Isključeno',
      defaultsFailed: 'Nije uspelo sačuvati podrazumevane modele',
      auxiliaryTitle: 'Pomoćni modeli',
      resetAllToMain: 'Vrati sve na glavni',
      moaDesc:
        'Podesi imena preseta koji se pojavljuju kao modeli pod provajderom Mixture of Agents. Agregator je aktivni model — on pokreće svaki korak petlje alata i većina troška izvršavanja naplaćuje se njegovom provajderu.',
      staleAux: (count, names, provider) =>
        `${count} pomoćni zadatak${count === 1 ? '' : 's'} (${names}) i dalje radi na ${provider}, ne na tvom glavnom modelu.`,
      otherProviders: 'ostali provajderi',
      setDefault: 'Postavi kao osnovno',
      addPreset: 'Dodaj šablon',
      addReference: 'Dodaj referentni model',
      aggregator: 'Agregator',
      auxiliaryDesc:
        'Pomoćni zadaci rade na glavnom modelu po standardu. Dodeli poseban model na bilo koji zadatak da ga zameniš.',
      setToMain: 'Postavi na glavni',
      change: 'Promeni',
      autoUseMain: 'automatski · koristi glavni model',
      providerDefault: '(osnovno od provajdera)',
      fallbackAdd: 'Dodaj rezervu',
      fallbackEmpty: 'Nema rezervnih modela — osnovni model se koristi osim ako ne uspe.',
      notInCatalog: 'ne je u spisku modela ovog provajdera — pozivi mogu da padnu na rezervu.',
      tasks: {
        vision: {
          label: 'Videnje',
          hint: 'Analiza slika'
        },
        web_extract: {
          label: 'Izvlačenje sa veb',
          hint: 'Sažimanje stranice'
        },
        compression: {
          label: 'Kompresija',
          hint: 'Sabijanje konteksta'
        },
        skills_hub: {
          label: 'Središte veština',
          hint: 'Pretraga veština'
        },
        approval: {
          label: 'Odobrenje',
          hint: 'Pametno automatsko odobrenje'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP usmeravanje alata'
        },
        title_generation: {
          label: 'Generisanje naslova',
          hint: 'Naslovi sesija'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pregled upotrebe vještina'
        }
      }
    },
    providers: {
      connectAccount: 'Poveži konto',
      haveApiKey: 'Imaš li namesto toga API ključ?',
      intro:
        'Prijavi se so pretplatom — bez API ključa za kopiranje. OpenAmer obavlja prijavu u pretraživaču umesto tebe, upravo ovdje u aplikaciji.',
      connected: 'Povezano',
      collapse: 'Skupi',
      connectAnother: 'Poveži drugog provajdera',
      otherProviders: 'Drugi provajderi',
      disconnect: 'Prekini vezu',
      disconnectInTerminal: 'Prekini vezu (izvršava komandu za uklanjanje u terminalu)',
      removeConfirm: provider => `Ukloni ${provider}?`,
      removeExternalGeneric: provider => `${provider} se upravlja svojim CLI — ukloni ga tamo.`,
      removeKeyManaged: provider => `${provider} je podešen so API ključ. Ukloni ga iz API ključeva.`,
      removeTerminalConfirm: (provider, command) =>
        `Prekinuti vezu ${provider}? Ovo izvršava "${command}" u terminalu da obriše kredencijal.`,
      removeTerminalRunning: provider => `Izvršava se prekid veze ${provider} u terminalu…`,
      removedTitle: 'Konto uklonjen',
      removedMessage: provider => `${provider} je uklonjen.`,
      failedRemove: provider => `Nije moguće ukloniti ${provider}`,
      noProviderKeys: 'Nema dostupnih API ključeva za provajdere.',
      searchKeys: 'Traži provajdere…',
      noKeysMatch: 'Nijedan provajder ne odgovara tvojoj pretrazi.',
      localEndpoint: {
        title: 'Lokalni / prilagođeni endpoint',
        description:
          'Usmjeri OpenAmer na bilo koji endpoint kompatibilan so OpenAI (Zyphra, vLLM, llama.cpp, Ollama, itd.).'
      },
      loading: 'Učitavaju se pružaoci...'
    },
    sessions: {
      loading: 'Učitavaju se arhivirane sesije…',
      archivedTitle: 'Arhivirane sesije',
      archivedIntro:
        'Arhivirani čatovi se ne vide u bočnoj traci, ali čuvaju sve poruke. Klikni čat u bočnoj traci sa Ctrl/⌘ da ga arhiviraš.',
      emptyArchivedTitle: 'Ništo nije arhivirano',
      emptyArchivedDesc: 'Arhiviraj čat da ga sakriješ ovde.',
      unarchive: 'Vrati iz arhive',
      deletePermanently: 'Izbriši zauvek',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Vraćeno',
      deleteConfirm: title => `Izbriši zauvek "${title}"? Ovo ne može da se vrati.`,
      autoArchiveTitle: 'Auto-arhiviraj zastarele čatove',
      autoArchiveDesc:
        'Automatski arhiviraj čatove koje nisi dirao neko vreme. Prikvačeni čatovi se nikad ne arhiviraju, i ništo se ne briše — arhivirani čatovi samo dolaze ovde.',
      autoArchiveDaysLabel: 'Arhiviraj posle',
      autoArchiveDaysUnit: 'dana neaktivnosti',
      autoArchiveFailed: 'Ne može da se ažurira auto-arhiva',
      defaultDirTitle: 'Podrazumevani direktorijum projekta',
      defaultDirDesc:
        'Nove sesije počinju u ovoj fascikli osim ako izabereš drugu. Ostavi nepostavljeno da se koristi tvoj kućni direktorijum.',
      defaultDirUpdated:
        'Podrazumevani direktorijum projekta je ažuriran — započni novi čat (Ctrl/⌘+N) da bi se primenio',
      defaultsTo: label => `Podrazumevano je ${label}.`,
      change: 'Promeni',
      choose: 'Izaberi',
      clear: 'Očisti',
      notSet: 'Nije postavljeno',
      failedLoad: 'Ne mogu da se učitaju arhivirane sesije',
      unarchiveFailed: 'Otpakivanje nije uspelo',
      deleteFailed: 'Brisanje nije uspelo',
      updateDirFailed: 'Nije uspelo promeniti podrazumevani direktorijum',
      clearDirFailed: 'Nije uspelo isprazniti podrazumevani direktorijum'
    },
    toolsets: {
      loadingConfig: 'Učitavanje konfiguracije',
      savedTitle: 'Podaci za prijavu su sačuvani',
      savedMessage: key => `${key} je ažuriran.`,
      removedTitle: 'Podaci za prijavu su uklonjeni',
      removedMessage: key => `${key} je uklonjen.`,
      failedSave: key => `Nije uspelo sačuvati ${key}`,
      failedRemove: key => `Nije uspelo ukloniti ${key}`,
      failedReveal: key => `Nije uspelo otkriti ${key}`,
      removeConfirm: key => `Ukloniti ${key} iz .env?`,
      set: 'Postavljeno',
      notSet: 'Nije postavljeno',
      selectedTitle: 'Provajder je izabran',
      selectedMessage: provider => `${provider} je sada aktivan.`,
      failedSelect: provider => `Nije uspelo izabrati ${provider}`,
      failedLoad: 'Nije uspelo učitavanje konfiguracije alata',
      noProviderOptions:
        'Ovaj skup alata nema opcije provajdera — omogućite ga i radi sa vašom trenutnom konfiguracijom.',
      noProviders: 'Trenutno nema dostupnih provajdera za ovaj skup alata.',
      ready: 'Spremno',
      needsSignIn: 'Potrebna prijava',
      needsSetup: 'Potrebno podešavanje',
      openamerIncluded: 'Uključeno u OpenAmer pretplatu — prijavite se u OpenAmer Portal da aktivirate.',
      openamerAuthNeededTitle: 'Prijavi se na OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je sačuvano, ali neće se aktivirati dok se ne prijaviš na OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavi se',
      openamerAuthDoneTitle: 'OpenAmer Portal povezan',
      openamerAuthDoneMessage: 'Tvoji pretplatnički backendovi su sad aktivni.',
      openamerAuthFailed: 'Prijava na OpenAmer Portal nije završena',
      noApiKeyRequired: 'API ključ nije potreban.',
      postSetupHint: step =>
        `Ovaj backend trebe jednokratnu instalaciju (${step}). Radi na ovoj mašini — može potrajati nekoliko minuta.`,
      postSetupInstalledHint: 'Instalirano. Ponovo pokreni podešavanje samo ako je nešto pokvareno.',
      postSetupRun: 'Pokreni podešavanje',
      postSetupRerun: 'Ponovo pokreni podešavanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Instalira se…',
      postSetupStarting: 'Pokreće se…',
      postSetupCompleteTitle: 'Podešavanje završeno',
      postSetupCompleteMessage: step => `${step} je instalirano.`,
      postSetupErrorTitle: 'Podešavanje završeno s greškama',
      postSetupErrorMessage: step => `Pogledaj ${step} log.`,
      postSetupFailed: step => `Nije uspelo pokretanje ${step} podešavanja`,
      webSearchActive: backend => `Pretraga: ${backend}`,
      webExtractActive: backend => `Izvlačenje: ${backend}`,
      webCapabilityUnset: 'nije postavljeno',
      webUseForSearch: 'Koristi za pretragu',
      webUseForExtract: 'Koristi za izvlačenje',
      webUsedForSearch: 'Backend za pretragu',
      webUsedForExtract: 'Izvadi backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada upravlja veb ${capability}.`,
      failedSelectCapability: provider => `Ne uspelu postavka ${provider}`,
      loadingModels: 'Učitavanje kataloga modela...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelInUse: 'U upotrebi',
      modelDefault: 'podrazumijevano',
      modelInactiveHint: 'Najprije izaberi ovaj backend da promijeniš njegov model.',
      modelSelectedTitle: 'Model izabran',
      modelSelectedMessage: model => `${model} važi za nove sesije.`,
      failedSelectModel: model => `Ne uspelu selekcija ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend izvršavanja',
        loading: 'Provjera backendova izvršavanja…',
        failedLoad: 'Nije moguće učitati backendove terminala',
        ready: 'Spremno',
        needsSetup: 'Treba podešavanje',
        unavailable: 'Nedostupno',
        inUse: 'U upotrebi',
        selectedTitle: 'Backend izabran',
        selectedMessage: backend => `Terminal komande sad idu preko ${backend}. Važi za nove sesije.`,
        failedSelect: backend => `Ne uspelu selekcija ${backend}`,
        needsSetupHint: 'Možeš sad izabrati ovaj backend — komande neće raditi dok podešavanje se ne završi.'
      }
    }
  },
  skills: {
    tabSkills: 'Vještine',
    tabToolsets: 'Alati',
    tabPlugins: 'Plugini',
    tabMcp: 'MCP',
    tabHub: 'Pregledaj hub',
    all: 'Sve',
    searchSkills: 'Traži vještine...',
    searchToolsets: 'Traži alate...',
    searchPlugins: 'Traži plugine...',
    pluginsCount: n => `${n} dodaci`,
    pluginsEmptyTitle: 'Nema pronađenih plugina',
    pluginsEmptyDesc: 'Instaliraj jedan iz Git repozitorija iznad — agent plugini ostaju neaktivni dok se ne omogući.',
    pluginsNoMatch: 'Nijedan plugin ne odgovara ovoj pretrazi',
    pluginsLoadFailed: 'Nije moguće učitati plugine',
    pluginsInstall: 'Instaliraj',
    pluginsInstallOk: name => `Plugin "${name}" instaliran`,
    pluginsInstallFailed: 'Instalacija nije uspjela',
    pluginsInstallPlaceholder: 'owner/repo ili https://github.com/owner/repo',
    pluginsRescan: 'Skeniraj ponovo',
    pluginsRescanFailed: 'Ponovno skeniranje nije uspjelo',
    pluginsStatusDisabled: 'onemogućeno',
    pluginsStatusEnabled: 'omogućeno',
    pluginsSearchFailed: 'GitHub pretraga nije uspjela',
    pluginsDiscoverAction: query => `Traži na GitHub-u za "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorijumi označeni so openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ništa na GitHub-u za "${query}" — pretraga nađe samo repozitorijume so openamer-plugin temom, a neautentifikovana pretraga ima ograničenja. Instaliraj tačan vlasnik/repo gore.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Ne može da se promeni stanje plugina',
    refresh: 'Osveži veštine',
    refreshing: 'Osvežavanje veština',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nema nađenih veština',
    noSkillsDesc: 'Probaj šire pretraživanje ili drugu kategoriju.',
    noToolsetsTitle: 'Nema nađenih setova alata',
    noToolsetsDesc: 'Probaj širu pretragu.',
    noDescription: 'Nema opisa.',
    configured: 'Konfigurisano',
    needsKeys: 'Trebe ključovi',
    visionModelHint:
      'Vizija koristi tvoju pomoćnu konfiguraciju modela — model koji može da vidi se bira tamo, a ne po provajderu ovde.',
    visionModelLink: 'Izaberi model za viziju u Postavkama → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} setova alata uključeno`,
    configureToolset: label => `Konfiguriši ${label}`,
    toggleToolset: label => `Prebaci ${label} set alata`,
    skillsLoadFailed: 'Ne uspe učitavanje veština',
    toolsetsRefreshFailed: 'Ne uspe osvežavanje setova alata',
    skillEnabled: 'Veština uključena',
    skillDisabled: 'Veština isključena',
    toolsetEnabled: 'Set alata uključen',
    toolsetDisabled: 'Set alata isključen',
    appliesToNewSessions: name => `${name} važi za nove sesije.`,
    failedToUpdate: name => `Ne uspe da se ažurira ${name}`,
    sortMostUsed: 'Najviše korišćeno',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najviše upotrebljavano',
    sortLeastUsedAsc: '↑ Najmanje upotrebljavano',
    enableAll: 'Ukljni sve',
    disableAll: 'Iskljni sve',
    disableUnused: 'Iskljni neupotrebljene',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'item' : 'items'} za nove sesije.`,
    bulkNoChange: 'Nista za promjenu.',
    usageCount: count => `upotrebljeno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Ugrađeno',
      hub: 'Središte'
    },
    emptyNoneFound: noun => `Nije nađeno ${noun}`,
    emptyNothingMatches: query => `Nista ne odgovara “${query}”.`,
    emptyNoneAvailable: noun => `Još nema dostupnog ${noun}.`,
    changesApplyNewSessions: 'Promjene vrijede za nove sesije.',
    skillUpdated: 'Vještina ažurirana',
    edit: 'Izmijeni',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Vještina arhivirana',
    skillArchivedMessage: 'Vraća se preko openamer curator restore.',
    hub: {
      searchPlaceholder: 'Traži u hubu vještina',
      search: 'Traži',
      searching: 'Traži se...',
      connectingHubs: 'Povezivanje so hubovima vještina...',
      connectedHubs: 'Povezani hubovi:',
      featured: 'Izdvojene veštine',
      landingHint:
        'Prebaraj hub da pregledaš veštine za instalaciju od oficijalnog indeksa, GitHub i izvora zajednice.',
      noResults: 'Nema pronađene veštine što odgovaraju u hubu.',
      resultCount: (count, ms) => `${count} rezultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isteklo vreme: ${sources}`,
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Se instalira...',
      uninstall: 'Deinstaliraj',
      uninstalling: 'Se deinstalira...',
      updateAll: 'Ažuriranje instalirano',
      updating: 'Se ažurira...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Se skenira...',
      close: 'Zatvori',
      files: 'Fajlovi',
      noReadme: 'Ova veština nema pregled SKILL.md.',
      trust: {
        builtin: 'ugrađeno',
        trusted: 'pouzdano',
        community: 'zajednica'
      },
      verdictSafe: 'Sigurno',
      verdictCaution: 'Pažnja',
      verdictDangerous: 'Opasno',
      policyAllow: 'Instalacija je dozvoljena',
      policyAsk: 'Pregledaj pred instalacijom',
      policyBlock: 'Instalacija je blokirana od pravila',
      findings: count => `${count} nalaz${count === 1 ? '' : 's'}`,
      noFindings: 'Nema sigurnosnih nalaza.',
      installStarted: name => `Instalira se ${name}...`,
      uninstallStarted: name => `Deinstalira se ${name}...`,
      updateStarted: 'Ažuriraju se instalirane vještine...',
      actionFailed: 'Akcija vještine nije uspjela',
      actionLog: 'Zapis akcija',
      loadFailed: 'Nije moguće učitati hub vještina',
      previewFailed: 'Nije moguć pregled vještine',
      scanFailed: 'Skeniranje sigurnosti nije uspjelo',
      searchFailed: 'Pretraga huba nije uspjela'
    }
  },
  starmap: {
    title: 'Grafikon memorije',
    subtitle: (nodes, clusters) => `${nodes} vještina kroz ${clusters} kategorija`,
    close: 'Zatvori grafikon memorije',
    refresh: 'Osvježi',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Korišćeno',
    filterLearned: 'Naučeno',
    viewGraph: 'Grafikon',
    loadFailed: 'Nije moguće učitati grafikon memorije',
    loading: 'Učitava se…',
    emptyTitle: 'Još ništo ne e naučeno',
    emptyDesc: 'Kako OpenAmer gradi veštine i memorije za tvoj rad, one se pojavljuju tuka.',
    share: 'Deli mapu',
    shareHint:
      'Kopiraj kod da deliš ovu mapu, ili nalepi jedan da je učitaš. Sadrži samo raspored, ne tvoje memorije ili tekst veština.',
    shareTitle: 'Uvezi / izvezi mapu',
    sharePlaceholder: 'Nalepi kod mape…',
    copy: 'Kopiraj kod mape',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapu',
    importBtn: 'Učitaj',
    importEmpty: 'Nalepi kod mape da ga učitaš.',
    importSuccess: nodes => `Učitana mapa so ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'uvezena mapa',
    resetToMine: 'Nazad na moju mapu'
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Drvo potomaka',
    subtitle: 'Aktivnost podagenata uživo za trenutni potez.',
    emptyTitle: 'Nema živih podagenata',
    emptyDesc: 'Kad potez dodeli posao, podagenti prikazuju napredak tuka.',
    running: 'Radi',
    failed: 'Neuspešno',
    done: 'Gotovo',
    streaming: 'Prikazuje se',
    files: 'Fajlovi',
    moreFiles: count => `+${count} još fajlova`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} radnici`,
    workersActive: count => `${count} aktivni`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktivni`,
    failedCount: count => `${count} neuspešni`,
    toolsCount: count => `${count} alati`,
    filesCount: count => `${count} fajlovi`,
    updatedAgo: age => `ažurirano ${age}`,
    ageNow: 'sad',
    ageSeconds: seconds => `prije ${seconds} s`,
    ageMinutes: minutes => `prije ${minutes} m`,
    ageHours: hours => `prije ${hours} h`,
    ageDays: days => `prije ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} m ${seconds} s`,
    tokens: value => `${value} tokena`
  },
  commandCenter: {
    close: 'Zatvori centar komandi',
    paletteTitle: 'Paleta komandi',
    back: 'Nazad',
    searchPlaceholder: 'Traži sesije, prikaze i akcije',
    goTo: 'Idi na',
    goToSession: 'Idi na sesiju',
    branches: 'Grane',
    commands: 'Komande',
    startInBranch: branch => `Nov razgovor u ${branch}`,
    commandCenter: 'Komandni centar',
    appearance: 'Izgled',
    settings: 'Podešavanja',
    changeTheme: 'Promeni temu',
    changeColorMode: 'Promeni režim boja…',
    pets: {
      title: 'Ljubimci',
      placeholder: 'Traži ljubimce…',
      loading: 'Učitavam petdex galeriju…',
      error: 'Ne mogu da dođem do petdex galerije.',
      staleBackend: 'Restartuj OpenAmer da koristiš ljubimce — backend je stariji od ove funkcije.',
      empty: 'Nema odgovarajućih ljubimaca.',
      turnOff: 'Isključi',
      turnOn: 'Uključi',
      installed: 'Instalirano',
      generatedTag: 'Generisano',
      adoptFailed: 'Ne mogu da usvojim tog ljubimca.',
      toggleFailed: 'Ne mogu da promenim stanje ljubimca.',
      noneAvailable: 'Nema dostupnih ljubimaca — izaberi jednog dole da instaliraš.'
    },
    generatePet: {
      title: 'Generiši ljubimca',
      placeholder: 'Opiši ljubimca za generisanje…',
      promptHint: 'Ukucaj opis, pa pritisni Enter da skiciraš četiri izgleda.',
      readyHint: 'Pritisni Enter da skiciraš četiri izgleda po tvom opisu.',
      generate: 'Generiši',
      generating: 'Generišem…',
      retry: 'Pokušaj jenoč',
      hatch: 'Izlijegaj',
      spawning: 'Rađanje…',
      hatching: 'Izlijegavanje tvog ljubimca…',
      hatchingSub: 'Oživljavanje…',
      hatched: 'Izlijeglo se!',
      hatchRow: (_state, done, total) => `Crtau okvir ${done} od ${total}…`,
      hatchComposing: 'Sastavljanje…',
      hatchSaving: 'Skoro gotovo…',
      namePlaceholder: 'Imenuj svog ljubimca',
      staleBackend: 'Ažuriraj OpenAmer da generiše ljubimce.',
      backgroundHint: 'Možeš ovo zatvoriti — OpenAmer će te obavijestiti kad bude gotovo.',
      slowProviderHint: 'Ovo može trajati nekoliko minuta',
      remix: 'Remiks',
      remixConfirmTitle: 'Remiks ovog izgleda?',
      remixConfirmBody: 'Ovo generiše novi set nacrata koristeći ovaj kao polaznu tačku. Može trajati nekoliko minuta.',
      genericError: 'Generisanje nije uspjelo — pokušaj jenoč ili izaberi prijedlog.',
      referenceImageTooLarge: 'Referentna slika je prevelika. Koristi jednu ispod 16 MB.',
      referenceImageInvalid: 'Nije moguće pročitati tu referentnu sliku. Pokušaj PNG, JPG, WebP ili GIF.',
      adopt: 'Usvoji',
      startOver: 'Počni ispočetka'
    },
    installTheme: {
      title: 'Instalacija teme…',
      pageTitle: 'Instaliraj temu',
      placeholder: 'Traži u VS Code Marketplace...',
      loading: 'Traženje u Marketplace...',
      error: 'Marketplace ni bil dosegnut.',
      empty: 'Nema odgovarajućih tema.',
      install: 'Instaluj',
      installing: 'Instaluje...',
      installed: 'Instalirano',
      installs: count => `${count} instaluje`
    },
    settingsFields: 'Polja nastavov',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivirani razgovori',
    sections: {
      maintenance: 'Održavanje',
      sessions: 'Sesije',
      system: 'Sistem',
      usage: 'Upotreba'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, rezervne kopije, kustos i podatci memorije',
      sessions: 'Traži i upravljaj sesijama',
      system: 'Status, logovi i sistemske akcije',
      usage: 'Aktivnost tokena, troškova i vještina kroz vrijeme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Započni novu sesiju'
      },
      settings: {
        title: 'Nastave',
        detail: 'Podesi OpenAmer desktop'
      },
      skills: {
        title: 'Mogućnosti',
        detail: 'Vještine, alati i MCP serveri'
      },
      messaging: {
        title: 'Poruke',
        detail: 'Podesi Telegram, Slack, Discord i druge'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj generisane izlaze'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesija',
        detail: 'Traži, zakači i upravljaj sesijama'
      },
      system: {
        title: 'Sistem panel',
        detail: 'Status gejtveja, logovi, restart/ažuriranje'
      },
      usage: {
        title: 'Panel upotrebe',
        detail: 'Token, trošak i aktivnost veština'
      }
    },
    providerNavigate: 'Navigiraj',
    providerSessions: 'Sesije',
    refresh: 'Osveži',
    refreshing: 'Osvežavanje...',
    noResults: 'Nema pronađenih rezultata.',
    pinSession: 'Zakači sesiju',
    unpinSession: 'Otkači sesiju',
    exportSession: 'Izvezi sesiju',
    deleteSession: 'Obriši sesiju',
    noSessions: 'Još nema sesija.',
    gatewayRunning: 'Gejtvej za poruke radi',
    gatewayStopped: 'Gejtvej za poruke zaustavljen',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne sesije ${count}`,
    restartGateway: 'Restartuj gejtvej',
    gatewayRestartFailed: 'Restart gejtveja nije uspeo.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'radi',
    actionDone: 'gotovo',
    actionFailed: 'neuspelo',
    actionStartedWaiting: 'Akcija je počela, čeka se status...',
    loadingStatus: 'Učitava se status...',
    recentLogs: 'Skorašnji logovi',
    noLogs: 'Još nisu učitani logovi.',
    days: count => `${count} dena`,
    statSessions: 'Sesije',
    statApiCalls: 'API pozivi',
    statTokens: 'Tokeni ulaz/izlaz',
    statCost: 'Proc. cena',
    actualCost: cost => `stvarno ${cost}`,
    loadingUsage: 'Učitava se korišćenje...',
    noUsage: period => `Nema upotrebe u poslednji ${period} dana.`,
    retry: 'Pokušaj ponovo',
    dailyTokens: 'Dnevni tokeni',
    input: 'ulaz',
    output: 'izlaz',
    noDailyActivity: 'Nema dnevne aktivnosti.',
    topModels: 'Najbolji modeli',
    noModelUsage: 'Još nema upotrebe modela.',
    topSkills: 'Najbolje veštine',
    noSkillActivity: 'Još nema aktivnosti veština.',
    actions: count => `${count} akcije`,
    logFile: 'Log datoteka',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filtriraj redove loga...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Pusti doktora',
      doctorDesc: 'Proveri instalaciju, konfiguraciju i provajdere',
      securityAudit: 'Sigurnosna revizija',
      securityAuditDesc: 'Skeniraj konfiguraciju i veštine za rizične postavke',
      backup: 'Napravi rezervnu kopiju',
      backupDesc: 'Zipuj konfiguraciju, memorije, veštine i sesije',
      debugShare: 'Deljenje debuga',
      debugShareDesc: 'Pošalji redigovan izveštaj + logove, dobij linkove za deljenje (auto-briše se za 6h)',
      debugShareRunning: 'Šaljem debug izveštaj...',
      debugShareLinks: 'Linkovi za deljenje',
      debugShareFailed: 'Deljenje debuga nije uspelo',
      copyLink: 'Kopiraj link',
      linkCopied: 'Link je kopiran',
      curator: 'Kurator veština',
      curatorDesc: 'Pregled u pozadini koji arhivira zastarele veštine koje je napravio agent',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Isključeno',
      curatorLastRun: when => `Zadnje puštanje ${when}`,
      curatorNeverRan: 'Nikad nije pušteno',
      pause: 'Pauziraj',
      resume: 'Nastavi',
      runNow: 'Pokreni sad',
      memoryData: 'Podaci memorije',
      memoryDataDesc: 'Ugradjene datoteke memorije ubačene u svaku sesiju',
      memoryProvider: name => `Aktiven provajder: ${name}`,
      builtinMemory: 'ugradjeno',
      memoryFile: 'Pamjenje agenta (MEMORY.md)',
      userFile: 'Profil korisnika (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Poništi memoriju',
      resetUser: 'Poništi profil',
      resetAll: 'Poništi oboje',
      resetConfirm: target => `Obriši ${target}? Ovo se ne može vratiti.`,
      resetDone: files => `Obrisau ${files}.`,
      resetFailed: 'Poništenje memorije nije uspjelo',
      actionStarted: name => `${name} počna — pratim log...`,
      actionFailed: name => `${name} ne uspe da počne`,
      running: 'Radi...',
      viewLog: 'Log akcija'
    }
  },
  messaging: {
    search: 'Traži poruke...',
    loading: 'Učitavanje platformi za poruke...',
    loadFailed: 'Platforme za poruke nisu učitane',
    states: {
      connected: 'Povezano',
      connecting: 'Povezivanje',
      disabled: 'Onemogućeno',
      fatal: 'Greška',
      gateway_stopped: 'Gejtvej za poruke zaustavljen',
      not_configured: 'Trebe podešavanje',
      pending_restart: 'Trebe restart',
      retrying: 'Pokušava ponovo',
      startup_failed: 'Pokretanje ne uspe'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Restartuj gejtvej od status trake da primeniš ovu izmenu.',
    hintGatewayStopped: 'Pokreni gejtvej od status trake da se povežeš.',
    credentialsSet: 'Kredencijali podešeni',
    needsSetup: 'Trebe podešavanje',
    gatewayStopped: 'Gejtvej za poruke zaustavljen',
    getCredentials: 'Nabavi svoje kredencijale',
    openSetupGuide: 'Otvori vodič za podešavanje',
    required: 'Obavezno',
    recommended: 'Preporučeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded: 'Ova platforma ne trebe token ovde. Koristi vodič za podešavanje gore, pa je uključi dole.',
    enabled: 'Uključeno',
    disabled: 'Isključeno',
    unsavedChanges: 'Nesačuvane izmene',
    saving: 'Čuva se...',
    saveChanges: 'Sačuvaj izmene',
    saved: 'Sačuvano',
    replaceValue: 'Zameni trenutnu vrednost',
    openDocs: 'Otvori dokumentaciju',
    clearField: key => `Očisti ${key}`,
    enableAria: name => `Uključi ${name}`,
    disableAria: name => `Isključi ${name}`,
    platformEnabled: name => `${name} uključen`,
    platformDisabled: name => `${name} isključen`,
    restartToApply: 'Ova promjena se primjenjuje poslije ponovnog pokretanja prolaza.',
    setupSaved: name => `Podešavanje ${name} sačuvano`,
    restartToReconnect: 'Nove vjerodavnice se primjenjuju poslije ponovnog pokretanja prolaza.',
    keyCleared: key => `${key} obrisan`,
    setupUpdated: name => `Podešavanje ${name} je ažurirano.`,
    failedUpdate: name => `Nije uspjelo ažuriranje ${name}`,
    failedSave: name => `Nije uspjelo čuvanje ${name}`,
    failedClear: key => `Nije uspjelo brisanje ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi bota sa @BotFather, onda zalijepi token koji ti da.',
        placeholder: 'Zalijepi token Telegram bota'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozvoljeni ID-ovi Telegram korisnika',
        help: 'Preporučeno. Numerički ID-ovi odvojeni zarezom sa @userinfobot. Bez ovoga, svi mogu pisati tvom botu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proksija',
        help: 'Potrebno samo na mrežama gdje je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi aplikaciju u Discord Developer Portalu, dodaj bota, onda zalijepi njegov token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozvoljeni ID-ovi Discord korisnika',
        help: 'Preporučeno. Discord ID-ovi korisnika odvojeni zarezom.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil odgovora',
        help: 'prvo, sve ili isključeno.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim Discord korisnicima',
        help: 'Samo za razvoj. Kad je tačno, svako može da piše botu bez liste dozvoljenih.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID matičnog kanala',
        help: 'Kanal đe bot šalje proaktivne poruke (cron izlaz, podsetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ime matičnog kanala',
        help: 'Ime matičnog kanala za prikaz u logovima i statusnom izlazu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim iMessage korisnicima',
        help: 'Kad je tačno, preskoči BlueBubbles listu dozvoljenih.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim Mattermost korisnicima'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Matični kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim QQ korisnicima'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ matični kanal',
        help: 'Podrazumevani kanal ili grupa za cron dostavu.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ime QQ matičnog kanala'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack token bota',
        help: 'Koristi token bota iz OAuth & Permissions nakon instalacije Slack aplikacije.',
        placeholder: 'Nalepi Slack token bota'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack token aplikacije',
        help: 'Koristi token na nivou aplikacije potreban za Socket Mode.',
        placeholder: 'Nalepi Slack token aplikacije'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID-ovi dozvoljenih Slack korisnika',
        help: 'Preporučeno. Slack ID-ovi korisnika razdvojeni zapetom.'
      },
      MATTERMOST_URL: {
        label: 'URL servera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token za bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozvoljeni korisnički ID-jevi',
        help: 'Preporučeno. Mattermost korisnički ID-jevi odvojeni so zapeta.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL na domaćin server',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token za pristup'
      },
      MATRIX_USER_ID: {
        label: 'Korisnički ID bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozvoljeni Matrix korisnički ID-jevi',
        help: 'Preporučeno. Korisnički ID-jevi odvojeni so zapeta vo format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL na Signal most',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL na aktiven signal-cli REST most.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonski broj',
        help: 'Brojot registriran so tvojot signal-cli most.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoljeni Signal korisnici',
        help: 'Preporučeno. Signal identifikatori odvojeni so zapeta.'
      },
      WHATSAPP_ENABLED: {
        label: 'Omogući WhatsApp most',
        help: 'Postavlja se avtomatski od preklopnikot dolu. Ne diraj osim ako znaš da ti trebe.'
      },
      WHATSAPP_MODE: {
        label: 'Režim na most'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoljeni WhatsApp korisnici',
        help: 'Preporučeno. Telefonski brojevi ili WhatsApp ID-jevi odvojeni so zapeta.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Traži webhookove...',
    loading: 'Učitavanje webhookova...',
    loadFailed: 'Ne uspe učitavanje webhookova.',
    subscriptions: (count: number) => `Preplate (${count})`,
    hint: 'Promene pretplanke se odmah učitavaju kad prijemnik radi. Oneskoćene pretplanke odbacuju dolazne događaje.',
    empty: 'Još nema pretplanka za webhookove.',
    disabledTitle: 'Prijemnik webhookova oneskoćen',
    disabledBody:
      'Webhookovi su zasebna platforma za gejtveje. Uključi ih ovde da bi primali dolazne HTTP događaje; kanali za dopisivanje su potrebni samo kad pretplanka isporučuje na Telegram, Discord, Slack ili drugi kanal.',
    enable: 'Uključi webhookove',
    enabling: 'Uključivanje...',
    enabled: (name: string) => `Uključeno: "${name}"`,
    disabled: (name: string) => `Isključeno: "${name}"`,
    enableRow: 'Uključi',
    disableRow: 'Oneskoći',
    delete: 'Obriši',
    deleting: 'Brisanje...',
    deleted: 'Webhook obrisan',
    deleteTitle: 'Obriši webhook',
    deleteDescPrefix: 'Ovo će trajno ukloniti ',
    deleteDescSuffix: '. Ovo se ne može poništiti.',
    deleteFailed: (name: string) => `Ne uspelu brisanje "${name}"`,
    toggleFailed: (name: string) => `Ne uspelu ažuriranje "${name}"`,
    newSubscription: 'Nova pretplanka',
    restarting: 'Gejtvej se restartuje...',
    restartNeeded:
      'Webhookovi su uključeni, ali gejtvej još treba da se restartuje pre nego što prijemnik može da se poveže.',
    restartGateway: 'Restartuj gejtvej',
    restartingGateway: 'Restartovanje...',
    restartFailed: (detail: string) => `Restart gateway-a ne uspelu${detail}`,
    enabledRestarting: 'Vebhukovi uključeni; gejtvej se restarta...',
    all: '(sve)',
    deliverOnly: 'samo dostavi',
    createdTitle: 'Pretplata napravena',
    createdSecretHint: 'Kopiraj tajnu sega — pokazuje se samo jedanput.',
    webhookUrl: 'Vebhuk URL',
    secretOnce: 'Tajna (pokazuje se jedanput)',
    done: 'Gotovo',
    fieldName: 'Ime',
    fieldNamePlaceholder: 'na primer github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Što radi ovaj vebhuk (neobavezno)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'odvojeno so zapeta, ostavi prazno za sve',
    fieldSkills: 'Veštine',
    fieldSkillsPlaceholder: 'imena veština odvojena so zapeta (neobavezno)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo sadržaj',
    fieldPrompt: 'Uputstvo',
    fieldPromptPlaceholder: 'Uputstva za agenta kada se ovaj vebhuk aktivira (neobavezno)',
    nameRequired: 'Trebe ime',
    create: 'Napravi',
    creating: 'Se pravi...',
    created: 'Napraveno',
    createFailed: (detail: string) => `Ne uspe da se napravi: ${detail}`,
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Zapis',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta',
      github_comment: 'GitHub komentar'
    }
  },
  profiles: {
    close: 'Zatvori profile',
    nameHint: 'Mala slova, cifre, crtice i donje crte. Trebe da počinje so slovo ili cifru.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Traži profile...',
    loading: 'Učitavanje profila...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Pokaži sve profile',
    switchToProfile: name => `Prebaci na ${name}`,
    manageProfiles: 'Upravljaj profilima…',
    actionsFor: name => `Radnje za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    autoColor: 'Automatski',
    noProfiles: 'Još nema profila.',
    selectPrompt: 'Izaberi profil da vidiš njegove detalje.',
    refresh: 'Osveži profile',
    refreshing: 'Osvežavam profile',
    default: 'osnovno',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'okruženje',
    defaultBadge: 'Osnovno',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavke',
    copying: 'Kopiram...',
    modelLabel: 'Model',
    skillsLabel: 'Veštine',
    notSet: 'Nije postavljeno',
    soulDesc: 'Sistemski prompt i uputstva za personu ugrađeni u ovaj profil.',
    soulOptional: 'neobavezno',
    soulPlaceholder: mode => `Sistemski prompt / persona za ovaj profil.
Ostavi prazno da se zadrži ${mode} osnovno.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nesačuvane promene',
    loadingSoul: 'Učitavam SOUL.md...',
    emptySoul: 'Prazan SOUL.md — počni da pišeš personu...',
    saving: 'Čuvam...',
    saveSoul: 'Sačuvaj SOUL.md',
    deleteTitle: 'Izbriši profil?',
    deleteDescPrefix: 'Ovo će izbriše ',
    deleteDescMid: ' i ukloni njegov ',
    deleteDescSuffix: ' direktorijum. Ovo ne može da se poništi.',
    deleting: 'Brišem...',
    createDesc: 'Profili su nezavisni OpenAmer okruženja: odvojena konfiguracija, veštine i SOUL.md.',
    nameLabel: 'Ime',
    cloneFrom: 'Kloniraj od',
    cloneFromNone: 'Ništa (prazno)',
    cloneFromDesc: 'Kopira konfiguraciju, veštine i SOUL.md od izabranog izvornog profila.',
    cloneFromDefault: 'Kloniraj od podrazumevanog',
    cloneFromDefaultDesc: 'Kopira konfiguraciju, veštine i SOUL.md od tvog podrazumevanog profila.',
    invalidName: hint => `Nevažeće ime. ${hint}`,
    nameRequired: 'Ime je obavezno.',
    creating: 'Kreiram...',
    createAction: 'Kreiraj profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje menja direktorijum profila i sve omotačke skripte u ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenujem...',
    created: 'Profil je kreiran',
    renamed: 'Profil je preimenovan',
    deleted: 'Profil je izbrisan',
    setupCopied: 'Komanda za podešavanje je kopirana',
    soulSaved: 'SOUL.md je sačuvan',
    failedLoad: 'Ne uspe učitavanje profila',
    failedDelete: 'Ne uspe brisanje profila',
    failedCopy: 'Ne uspe kopiranje komande za podešavanje',
    failedLoadSoul: 'Ne uspe učitavanje SOUL.md',
    failedSaveSoul: 'Ne uspe čuvanje SOUL.md',
    failedCreate: 'Ne uspe pravljenje profila',
    failedRename: 'Ne uspe preimenovanje profila'
  },
  cron: {
    close: 'Zatvori kron',
    title: 'Zakazani poslovi',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Traži kron poslove...',
    loading: 'Učitavanje kron poslova...',
    states: {
      enabled: 'omogućeno',
      scheduled: 'zakazano',
      running: 'radi',
      paused: 'pauzirano',
      disabled: 'onemogućeno',
      error: 'greška',
      completed: 'završeno'
    },
    deliveryLabels: {
      local: 'Ovaj desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta'
    },
    scheduleLabels: {
      daily: 'Dnevno',
      weekdays: 'Radni dni',
      weekly: 'Nedeljno',
      monthly: 'Mesečno',
      hourly: 'Svak sat',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Po izboru'
    },
    scheduleHints: {
      daily: 'Svaki dan u 9:00',
      weekdays: 'Od ponedelka do petka u 9:00',
      weekly: 'Svaki ponedeljak u 9:00',
      monthly: 'Prvi dan svakog meseca u 9:00',
      hourly: 'Na početku svakog sata',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Cron sintaksa ili prirodni jezik'
    },
    days: {
      '0': 'Nedelja',
      '1': 'Ponedeljak',
      '2': 'Utorak',
      '3': 'Sreda',
      '4': 'Četvrtak',
      '5': 'Petak',
      '6': 'Subota',
      '7': 'Nedelja'
    },
    dayFallback: value => `dan ${value}`,
    everyDayAt: time => `Svaki dan u ${time}`,
    weekdaysAt: time => `Radni dni u ${time}`,
    everyDayOfWeekAt: (day, time) => `Svaki ${day} u ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mjesecno dana ${dayOfMonth} u ${time}`,
    topOfHour: 'Na početku svakog sata',
    everyHourAt: minute => `Svaki sat u :${minute}`,
    newCron: 'Novi cron',
    emptyDescNew:
      'Zakaži prompt da se izvrši po cron izrazu. OpenAmer će ga izvršiti i isporučiti rezultate na odredište koje odabereš.',
    emptyDescSearch: 'Pokušaj sa širem pretragom.',
    emptyTitleNew: 'Još nema zakazanih poslova',
    emptyTitleSearch: 'Nema podudaranja',
    last: 'Zadnje:',
    next: 'Sljedeće:',
    noRuns: 'Još nema izvršenja',
    manage: 'Upravljaj',
    showRuns: 'Prikaži izvršenja',
    hideRuns: 'Sakrij izvršenja',
    runHistory: 'Historija izvršenja',
    actionsFor: title => `Akcije za ${title}`,
    actionsTitle: 'Akcije cron posla',
    resume: 'Nastavi cron',
    pause: 'Pauziraj cron',
    resumeTitle: 'Nastavi',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni sad',
    edit: 'Izmijeni cron',
    deleteTitle: 'Obrisati cron posao?',
    deleteDescPrefix: 'Ovo će ukloniti ',
    deleteDescSuffix: ' trajno. Odmah prestaje da se okida.',
    deleting: 'Briše se...',
    resumed: 'Cron nastavljen',
    paused: 'Cron pauziran',
    triggered: 'Cron okidžen',
    deleted: 'Cron obrisan',
    created: 'Cron napravljen',
    updated: 'Cron promijenjen',
    failedLoad: 'Nije uspjelo učitati cron poslove',
    failedUpdate: 'Nije uspjelo promijeniti cron posao',
    failedTrigger: 'Nije uspjelo pokrenuti cron posao',
    failedDelete: 'Nije uspjelo obrisati cron posao',
    failedSave: 'Nije uspjelo spremiti cron posao',
    editTitle: 'Izmjena cron posla',
    createTitle: 'Novi cron posao',
    editDesc: 'Promijeni raspored, prompt ili cilj dostave. Promjene se primjenjuju pri narednom pokretanju.',
    createDesc:
      'Zakaži prompt da se automatski pokreće. Koristi cron sintaksu ili prirodni izraz kao "svakih 15 minuta".',
    nameLabel: 'Naziv',
    namePlaceholder: 'Jutarnji izvještaj',
    promptLabel: 'Upit',
    promptPlaceholder: 'Sažmi moje nepročitane Slack niti i pošalji mi mejl top 5...',
    frequencyLabel: 'Učestalost',
    deliverLabel: 'Dostavi na',
    deliverNeedsHomeChannel: 'prvo postavi matični kanal',
    modelLabel: 'Model',
    modelDefault: 'Podrazumevano (globalni model)',
    customScheduleLabel: 'Prilagođen raspored',
    customPlaceholder: '0 9 * * * ili radni dani vo 9 sabajle',
    customHint: 'Cron izraz, ili fraze kako "svaki sat" ili "radni dani vo 9 sabajle".',
    optional: 'Neobavezno',
    promptRequired: 'Upit je obavezan.',
    promptScheduleRequired: 'Upit i raspored su obavezni.',
    scheduleRequired: 'Raspored je obavezan.',
    scriptOnlyEditHint: 'Zadatak samo so skriptu (bez AI upita). ID zadatka:',
    saveChanges: 'Sačuvaj izmene',
    createAction: 'Napravi cron',
    tabs: {
      jobs: 'Zadaci',
      blueprints: 'Šabloni'
    },
    blueprints: {
      tab: 'Šabloni',
      startFrom: 'Počni od',
      custom: 'Prilagođeno',
      subtitle: 'Gotove automatizacije',
      dialogDesc: 'Popuni detalje i zakaži ga.',
      scheduleIt: 'Zakaži ga',
      scheduling: 'Zakazivanje...',
      scheduled: 'Šablon je zakazan.',
      loading: 'Učitavanje šablona...',
      failedLoad: 'Neuspešno učitavanje šablona',
      emptyTitle: 'Nema dostupnih šablona.',
      emptyDesc: 'Na ovom pozadinskom sistemu nema dostupnih šablona za automatizaciju.'
    },
    runOk: 'Dobro',
    runFailed: 'Neuspešno'
  },
  artifacts: {
    search: 'Traži artefakte...',
    refresh: 'Osveži artefakte',
    refreshing: 'Osveživanje artefakata',
    indexing: 'Indeksiranje artefakata nedavne sesije',
    tabAll: 'Sve',
    tabImages: 'Slike',
    tabFiles: 'Datoteke',
    tabLinks: 'Linkovi',
    noArtifactsTitle: 'Nema artefakata',
    noArtifactsDesc: 'Generisane slike i izlazi datoteka pojaviće se ovdje kako sesije ih proizvode.',
    failedLoad: 'Artefakti se nisu mogli učitati',
    openFailed: 'Otvaranje nije uspjelo',
    itemsImage: 'slike',
    itemsLink: 'linkovi',
    itemsFile: 'datoteke',
    itemsGeneric: 'stavke',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Idi na ${itemLabel} stranicu ${page}`,
    colTitleLink: 'Naslov linka',
    colTitleFile: 'Ime',
    colTitleDefault: 'Naslov / ime',
    colLocationLink: 'URL',
    colLocationFile: 'Putanja',
    colLocationDefault: 'Lokacija',
    colSession: 'Sesija',
    kindImage: 'slika',
    kindFile: 'fajl',
    kindLink: 'veza',
    chat: 'Čet',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj put'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesija',
      skills: 'Mogućnosti',
      messaging: 'Poruke',
      artifacts: 'Artefakti'
    },
    searchAria: 'Traži sesije',
    searchPlaceholder: 'Traži sesije…',
    clearSearch: 'Očisti pretragu',
    noMatch: query => `Nema sesije koje se poklapaju so “${query}”.`,
    results: 'Rezultati',
    pinned: 'Zakačene',
    sessions: 'Sesije',
    cronJobs: 'Cron poslovi',
    groupAriaGrouped: 'Prikaži sesije kao jedan spisak',
    groupAriaUngrouped: 'Grupiši sesije po radnom prostoru',
    showProjects: 'Prikaži projekte',
    showSessions: 'Prikaži sesije',
    groupTitleGrouped: 'Razgrupiši sesije',
    groupTitleUngrouped: 'Grupiši po radnom prostoru',
    allPinned: 'Sve ovde je zakačeno. Otkači razgovor da se pokaže u skorašnje.',
    shiftClickHint: 'Shift-klikni razgovor da ga zakačiš',
    noWorkspace: 'Nema radni prostor',
    noProject: 'Nema projekat',
    projectEmpty: 'Još nema sesije',
    noSessions: 'Još nema sesije',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Nov projekat',
      createTitle: 'Nov projekat',
      createDesc: 'Imenuj radni prostor i dodaj jednu ili više fascikli.',
      renameTitle: 'Preimenuj projekat',
      addFolderTitle: 'Dodaj fasciklu',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Fascikle',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čemu je ovaj projekat? (se čuva u IDEA.md)',
      ideaGenerate: 'Generiraj ideju',
      ideaGenerating: 'Generira se…',
      ideaShuffle: 'Promiješaj šablone',
      noFolders: 'Još nisu dodane fascikle.',
      addFolder: 'Dodaj fasciklu',
      primaryBadge: 'glavni',
      removeFolder: 'Ukloni',
      create: 'Napravi',
      menu: 'Radnje projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Izgled',
      noColor: 'Bez boje',
      menuAddFolder: 'Dodaj folder',
      menuSetActive: 'Postavi aktivno',
      menuDelete: 'Izbriši',
      reveal: 'Prikaži u folder',
      copyPath: 'Kopiraj putanju',
      removeFromSidebar: 'Sakrij od bočnu traku',
      createFailed: 'Ne može da se napravi projekat',
      staleBackend:
        'Trebe da ažuriraš OpenAmer backend za pravljenje projekata — tvoj backend je stariji od ove desktop aplikacije (Podešavanja → Ažuriranja → Backend).',
      deleteConfirm:
        'Ovo briše sačuvani projekat iz OpenAmer. Fajlovi, git repozitorijumi i worktree ostaju netaknuti.',
      startWork: 'Novi worktree',
      newWorktreeTitle: 'Novi worktree',
      newWorktreeDesc: 'Daj ime grani za ovaj worktree.',
      branchPlaceholder: 'npr. moja-funkcija',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pretraži grane…',
      baseBranchNone: 'Nisu nađene grane',
      startWorkFailed: 'Ne može da se napravi worktree',
      convertBranch: 'Pretvori granu…',
      convertBranchTitle: 'Pretvori granu',
      convertBranchDesc: 'Otvori preuzete grane ili napravi worktree za slobodnu granu.',
      convertBranchPlaceholder: 'Pretraži grane…',
      convertBranchInstead: 'Pretvori postojeću granu',
      branchOpenExisting: 'otvori',
      branchSwitchHome: 'prebaci na domaću',
      branchCreateWorktree: 'novi worktree',
      branchesLoading: 'Učitavanje grana…',
      noBranches: 'Nema grana',
      removeWorktree: 'Ukloni worktree',
      removeWorktreeFailed: 'Nije moguće ukloniti worktree (nerazriješene promjene?)',
      removeWorktreeConfirm:
        'Ukloni ga iz gita (briše direktorij worktreea; grana ostaje), ili samo sakrij kolonu iz bočne trake i ostavi worktree na disku.',
      removeWorktreeDirty:
        'Ovaj worktree ima nerazriješene promjene. Prisilno ga ukloni (odbacuje te promjene), ili samo sakrij kolonu i zadrži ga na disku.',
      forceRemove: 'Prisilno ukloni',
      enter: label => `Otvori ${label}`,
      reorder: label => `Preuredi ${label}`,
      toggle: label => `Uključi sesije ${label}`,
      back: 'Svi projekti'
    },
    newSessionIn: label => `Nova sesija u ${label}`,
    showMoreIn: (count, label) => `Prikaži više ${count} u ${label}`,
    loading: 'Učitavanje…',
    loadMore: 'Učitaj više',
    loadCount: step => `Učitaj više ${step}`,
    row: {
      pin: 'Zakači',
      unpin: 'Otkvači',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Grana',
      rename: 'Preimenuj',
      archive: 'Arhiviraj',
      newWindow: 'Nov prozor',
      hideTabBar: 'Sakri traku sa tabovi',
      openInNewTab: 'Otvori u nov tab',
      openInSplit: 'Otvori u podeljeni prikaz',
      copyIdFailed: 'Ne moga da kopiram ID na sesiju',
      actionsFor: title => `Akcije za ${title}`,
      sessionActions: 'Akcije na sesiju',
      sessionRunning: 'Sesija raboti',
      needsInput: 'Trebe tvoj unos',
      waitingForAnswer: 'Čeka tvoj odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinski zadatak raboti',
      handoffOrigin: platform => `Predadeno od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje ne uspe',
      renameTitle: 'Preimenuj sesiju',
      renameDesc: 'Daj ovom četu naslov koji se pamti. Ostavi prazno da očistiš.',
      untitledPlaceholder: 'Sesija bez naslova',
      untitledChat: id => `Čet ${id}`,
      ageNow: 'sega',
      ageDay: 'd',
      ageHour: 'č',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Danas porano',
      yesterday: 'Jučer',
      thisWeek: 'Ranije ova sedmica',
      lastWeek: 'Prošla sedmica',
      thisMonth: 'Ranije ovog meseca'
    }
  },
  composer: {
    message: 'Poruka',
    wakingProfile: profile => `Budim ${profile}…`,
    placeholderStarting: 'Pokrećem OpenAmer...',
    placeholderReconnecting: 'Povezujem se ponovo so OpenAmer…',
    placeholderFollowUp: 'Pošalji dodatni',
    newSessionPlaceholders: [
      'Šta gradimo?',
      'Daj OpenAmer posao',
      'Šta ti je na umu?',
      'Opiši šta ti treba',
      'Čime da se pozabavimo?',
      'Pitaj bilo šta',
      'Počni so ciljem'
    ],
    followUpPlaceholders: [
      'Pošalji dodatnu poruku',
      'Dodaj još kontekst',
      'Preciziraj zahtev',
      'Šta je sledeće?',
      'Nastavi',
      'Guraj dalje',
      'Podesi ili nastavi'
    ],
    startVoice: 'Započni glasovni razgovor',
    queueMessage: 'Stavi poruku u red',
    steer: 'Upravljaj tekućim izvršavanjem',
    stop: 'Zaustavi',
    send: 'Pošalji',
    speaking: 'Zbori',
    transcribing: 'Prepisuje',
    thinking: 'Misli',
    muted: 'Utišano',
    listening: 'Sluša',
    muteMic: 'Utišaj mikrofon',
    unmuteMic: 'Uključi mikrofon',
    stopListening: 'Zaustavi slušanje i pošalji',
    stopShort: 'Zaustavi',
    endConversation: 'Završi glasovni razgovor',
    endShort: 'Završi',
    stopDictation: 'Zaustavi diktiranje',
    transcribingDictation: 'Prepisuje diktiranje',
    voiceDictation: 'Glasovno diktiranje',
    speakReplies: 'Čitaj odgovore naglas',
    stopSpeakingReplies: 'Zaustavi čitanje odgovora naglas',
    lookupLoading: 'Tražim…',
    lookupNoMatches: 'Nema rezultata.',
    lookupTry: 'Probaj',
    lookupOr: 'ili',
    commonCommands: 'Obične komande',
    hotkeys: 'Prečice',
    helpFooter: 'otvori cel panel · backspace ga zatvori',
    commandDescs: {
      '/help': 'cel lista komandi + precica',
      '/clear': 'zapocni nova sesija',
      '/resume': 'nastavi prethodna sesija',
      '/details': 'upravljaj nivo detalja transkripta',
      '/copy': 'kopiraj izbor ili zadnju poruku asistenta',
      '/quit': 'izgasi OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj fajlove, fascikule, url-ove, git',
      'composer.slash': 'paleta komandi sa kosom crtom',
      'composer.help': 'ova brza pomoc (obrisati da se zatvori)',
      'composer.sendNewline': 'posalji · Shift+Enter za novi red',
      'composer.sendQueued': 'posalji sledeci red u cekanju',
      'keybinds.openPanel': 'sve tastaturne precice',
      'composer.cancel': 'zatvori popover · prekini izvrsenje',
      'composer.history': 'menjaj popover / istoriju'
    },
    attachUrlTitle: 'Prilozi URL',
    attachUrlDesc: 'OpenAmer ce dobiti stranicu i ukljuciti je kao kontekst za ovaj red.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ukljucite puni URL, npr. ',
    attach: 'Prilozi',
    queued: count => `${count} Na red`,
    queuedPaused: count => `${count} Na red — zapreno`,
    attachmentOnly: 'Red samo sa prilogom',
    emptyTurn: 'Prazan red',
    attachments: count => `${count} prilog${count === 1 ? '' : 's'}`,
    editingInComposer: 'Uređivanje u kompozitoru',
    editingQueuedInComposer: 'Uređivanje redane poruke u kompozitoru',
    queueEdit: 'Uredi',
    queueSendNext: 'Sledno',
    queueSend: 'Pošalji',
    queueDelete: 'Obriši',
    queueResume: 'Nastavi',
    queueResumeTip: 'Pauzirano od Stop — nastavi da pošalješ redane poruke',
    queueStuckTitle: 'Redana poruka neje poslata',
    queueStuckBody: 'Redana poruka neprestano ne uspeva da se pošalje. Još je na redu — probaj da ga pošalješ ponovo.',
    previewUnavailable: 'Pregled nedostupan',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Neje moglo da se pregleda ${label}`,
    removeAttachment: label => `Ukloni ${label}`,
    dictating: 'Diktiranje',
    preparingAudio: 'Priprema zvuka',
    speakingResponse: 'Govori odgovor',
    readingAloud: 'Čitanje naglas',
    themeSuggestions: 'Predlozi za temu radnog stola',
    noMatchingThemes: 'Nema odgovarajuće teme.',
    themeTryPre: 'Probaj ',
    themeTryPost: '.',
    attachLabel: 'Zakači',
    files: 'Fajlovi…',
    folder: 'Fascikla…',
    images: 'Slike…',
    pasteImage: 'Zalepi sliku',
    url: 'URL…',
    promptSnippets: 'Laboratorija za prompte…',
    tipPre: 'Savet: piši ',
    tipPost: ' da bi datoteke navezao u tekstu.',
    snippetsTitle: 'Isečki promptov',
    snippetsDesc: 'Izaberi početni prompt da ga ubaciš u polje za pisanje.',
    dropFiles: 'Prevuci datoteke da ih priložiš',
    dropSession: 'Prevuci da povežeš ovaj razgovor',
    snippets: {
      codeReview: {
        label: 'Pregled koda',
        description: 'Preveri trenutnu promenu za regresije, propuštene rubne slučajeve i nedostajuće testove.',
        text: 'Molim te, pregledaj ovo za greške, regresije i nedostajuće testove.'
      },
      implementationPlan: {
        label: 'Plan implementacije',
        description: 'Nacrtaj pristup pre nego što dodirneš kod, da razlika ostane usredotočena.',
        text: 'Molim te, napravi kratak plan implementacije pre promene koda.'
      },
      explainThis: {
        label: 'Objasni ovo',
        description: 'Prođi kroz to kako izabrani kod radi i linkuj na ključne datoteke.',
        text: 'Molim te, objasni kako ovo radi i pokaži mi ključne datoteke.'
      }
    },
    promptLab: {
      title: 'Laboratorija za prompte',
      description: 'Traži, pregledaj po temama, ili sačuvaj svoje prompte.',
      searchPlaceholder: 'Nađi prompte',
      saved: 'Sačuvani prompti',
      savedEmpty: 'Još nema sačuvanih promptova',
      topicsTitle: 'Teme',
      showLess: 'Pokaži manje',
      showMore: 'Pokaži više',
      filterAll: 'Sve',
      filterCore: 'OpenAmer',
      filterOwn: 'Moje',
      empty: 'Nema prompt što se poklapa',
      emptyHint: 'Izaberi drugu temu ili očisti pretragu.',
      newPrompt: 'Nov prompt',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Tekst prompta so [placeholderi]',
      savePrompt: 'Sačuvaj prompt',
      cancelPrompt: 'Otkaži',
      bookmark: 'Obeleži prompt',
      unsavePrompt: 'Ukloni obeleživač',
      removePrompt: 'Obriši prompt',
      suggestedByCore: 'Predloženo od OpenAmer',
      createdByYou: 'Kreirano od tebe',
      insertHint: 'na prompt ga unosi u kompozitor',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Pitaj',
        assist: 'Pomozi',
        followUp: 'Nastavak',
        code: 'Kod',
        create: 'Kreiraj',
        edit: 'Uredi',
        learn: 'Nauči',
        optimize: 'Optimiziraj',
        personalize: 'Personaliziraj',
        prepare: 'Pripremi',
        troubleshoot: 'Rješavaj probleme'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Poredi analizu so pomoć AI so ručnom analizom za [purpose]: prednosti, slabe tačke i koja metoda pobjeđuje u kojem slučaju.',
          title: 'Poredi AI so ručnom analizom'
        },
        'compare-options': {
          body: 'Napiši prednosti i mane [Option A] i [Option B] za [project] po istim kriterijumima, pa preporuči jedno so razlogom.',
          title: 'Odvaguj opcije A i B'
        },
        'compare-history': {
          body: 'Poredi kako su [projects or approaches] radili u [time range] i izvuci pouke koji još vrijede.',
          title: 'Poredi prošle rezultate'
        },
        'summarize-differences': {
          body: 'Sažmi ključne razlike između [tool 1] i [tool 2] za [use case] u tabeli: sposobnost, trošak, trud, rizik.',
          title: 'Sažmi razlike alata'
        },
        'root-cause': {
          body: 'Analiziraj [symptom] i odvoji korijen uzroka od nuspojave. Za svaku hipotezu navedi provjeru koja bi je oborila.',
          title: 'Odvoji uzrok od simptoma'
        },
        'measure-claim': {
          body: 'Moja tvrdnja je [claim]. Odredi tačno mjerenje koje bi je dokazalo ili oborilo, pa ga izvrši i javi broj.',
          title: 'Pretvori tvrdnju u mjerenje'
        },
        'clarify-scope': {
          body: 'Prije nego implementiraš [task], pitaj me pet pitanja čiji bi odgovori najviše promijenili dizajn.',
          title: 'Pojasni prije izrade'
        },
        'challenge-assumptions': {
          body: 'Napiši sve pretpostavke koje ovaj plan ima o [area]. Označi koje su provjerene a koje su nagađanja.',
          title: 'Otkrij skrivene pretpostavke'
        },
        'whats-missing': {
          body: 'Šta nedostaje ovdje da [goal] bude gotov? Navedi praznine u dokazima, testovima, dokumentaciji i obradi grešaka posebno.',
          title: 'Šta još nedostaje'
        },
        'decision-record': {
          body: 'Napiši kratak zapis odluke za [decision]: kontekst, razmatrane opcije, izbor, posljedice i šta bi ga promijenilo.',
          title: 'Napiši zapis odluke'
        },
        'second-opinion': {
          body: 'Džami se ko skeptičan pregledač [plan ili kod]. Gdje bi se okladio da prvo pukne, i koje je najjeftinije sredstvo protiv toga?',
          title: 'Traži drugo mišlenje'
        },
        'plan-my-day': {
          body: 'Sortiraj otvoreni posao u ovom projektu po uticaju i izaberi tri stvari koje treba danas da uradim, sa razlogom za svaku.',
          title: 'Planiraj moj dan'
        },
        'summarize-thread': {
          body: 'Sumiraj ovaj razgovor: odluke, otvorena pitanja i šta slijedi. Drži se ispod 150 riječi.',
          title: 'Sumiraj ovu nit'
        },
        'draft-reply': {
          body: 'Napiši odgovor na [poruku] mojim glasom: kratko, činjenično, bez viška. Navedi jednu stvar koju mi još treba od njih.',
          title: 'Napiši odgovor'
        },
        checklist: {
          body: 'Pretvori [cilj] u uređenu listu sa korakom provjere za svaku stavku, da niko ne može označiti gotovim bez dokaza.',
          title: 'Pretvori ovo u listu'
        },
        'meeting-notes': {
          body: 'Pretvori ove bilješke u zadatke sa vlasnikom i sljedećim korakom, pa izlistaj šta je još neodlučeno.',
          title: 'Bilješke u zadatke'
        },
        'resume-work': {
          body: 'Pročitaj trenutno stanje ovog projekta i reci mi tačno gdje smo stali, šta je provjereno i koji je jedini sljedeći korak.',
          title: 'Nastavi gdje smo stali'
        },
        'find-open-todos': {
          body: 'Pretraži ovaj projekt za TODO, FIXME i nedovršene putanje koda, pa ih rangiraj po riziku ako se ostavi.',
          title: 'Nađi otvorene završetke'
        },
        'recap-session': {
          body: 'Sumiraj posljednju sesiju o [tema]: šta se promijenilo na disku, šta je samo tvrđeno i šta još treba dokaz.',
          title: 'Sumiraj posljednju sesiju'
        },
        'catch-up-changes': {
          body: 'Pokaži mi šta se promijenilo u ovom repozitoriju od [datum ili commit] i odvoji promjene u ponašanju od refaktoringa i formatiranja.',
          title: 'Uhvati promjene'
        },
        'restore-context': {
          body: 'Obnovi moj kontekst za [zadatak] iz repozitorija i bilježaka: šta radi, kako se testira i gdje obično puca.',
          title: 'Obnovi moj kontekst'
        },
        'code-review': {
          body: 'Pregledaj trenutnu promjenu za regresije, izgubljene rubne slučajeve i nedostajuće testove. Prijavi nalaze po ozbiljnosti, sa fajlom i linijom.',
          title: 'Pregled koda'
        },
        'implementation-plan': {
          body: 'Napiši kratak plan implementacije prije nego dodirneš kod: fajlovi, redoslijed promjena, rizici i kako se svaki korak provjerava.',
          title: 'Plan implementacie'
        },
        'explain-this': {
          body: 'Objasni kako to radi i uputi me na ključne fajlove: ulazna točka, tok podataka i neobični dio.',
          title: 'Objasni ovaj kod'
        },
        'write-tests': {
          body: 'Napiši testove koji nedostaju za ovu promjenu, uključujući jedan koji pada prije popravke. Pokreni ih i prikaži izlaz.',
          title: 'Napiši nedostajuće testove'
        },
        'find-bug': {
          body: 'Nađi zašto se [simptom] dešava. Formuliši jednu hipotezu u svakom koraku, dokaži ili obori mjerenjem i tek onda promijeni kod.',
          title: 'Nađi bag'
        },
        'tighten-diff': {
          body: 'Smanji ovu promjenu na najmanji diff koji rješava problem. Navedi šta bi izostavio i zašto.',
          title: 'Drži diff malim'
        },
        'scaffold-feature': {
          body: 'Postavi [funkcija] od kraja do kraja: model podataka, ulazna točka, testovi i dokumentacija. Imenuj svaki fajl koji kreiraš.',
          title: 'Postavi funkciju'
        },
        'write-readme': {
          body: 'Napiši README za ovaj projekat: šta radi, kako se pokreće, kako se provjerava da radi i poznata ograničenja.',
          title: 'Napiši README'
        },
        'api-endpoint': {
          body: 'Dodaj endpoint za [resurs]: ruta, validacija, slučajevi greške i test za svaki. Slijedi postojeće obrasce.',
          title: 'Dodaj endpoint'
        },
        'ui-component': {
          body: 'Napravi [komponenta] sa postojećim primitivama: stanja za učitavanje, prazno, greška i puno, plus pristup tastaturom.',
          title: 'Napravi UI komponentu'
        },
        'sample-data': {
          body: 'Generiši realistične uzorke podataka za [entitet]: 20 redova koji izlažu rubne slučajeve koje UI mora pretrpjeti.',
          title: 'Generiši uzorke podataka'
        },
        'rename-across': {
          body: 'Preimenuj [staro ime] u [novo ime] svuda gdje se koristi, uključujući testove, dokumentaciju i konfiguraciju. Prikaži listu prije uređivanja.',
          title: 'Preimenuj u cijelom kodu'
        },
        'extract-function': {
          body: 'Izvuci [blok] u imenovanu funkciju sa testom. Zadrži ponašanje isto i objasni zašto je ime tačno.',
          title: 'Izvuci funkciju'
        },
        'migrate-api': {
          body: 'Migriraj [mjesto poziva] na [novi API]. Navedi svaku razliku u ponašanju i pokriji svaku testom.',
          title: 'Migriraj na novi API'
        },
        'update-deps': {
          body: 'Zaurnaj [dependency] na najnoviju kompatibilnu verziju, pokreni provjere i reci šta se slomilo, sa diff-om koj ga je popravio.',
          title: 'Ažuriraj zavisnosti'
        },
        'format-pass': {
          body: 'Pusti formatter na [path] kao poseban commit, da bi sljedeća prava promjena bila čitljiva. Dokaži da je diff samo formatiranje.',
          title: 'Isključivo formatiranje'
        },
        'tour-codebase': {
          body: 'Daj mi čitajući obilazak ovog koda: pet fajlova koj objašnjavaju najveći dio, pravim redom, po jedna rečenica za svaki.',
          title: 'Obilazak koda'
        },
        'teach-concept': {
          body: 'Nauči me [concept] polazeći od onoga što već znam o [related thing], sa jednim obrađenim primjerom i jednom zamkom.',
          title: 'Nauči me koncept'
        },
        'trace-dataflow': {
          body: 'Prati [value] odakle ulazi u sistem dokle se ne uskladišti i ne prikaže. Imenuj svaki skok po fajlu i funkciji.',
          title: 'Prati tok podataka'
        },
        'quiz-me': {
          body: 'Ispitaj me iz [topic] sa pet pitanja koj postaju teža, pa objasni ona koj ne znam.',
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
          body: 'Smanji trošak tokena za [prompt or request] na pola, bez gubitka dijelova koj mijenjaju odgovor. Prikaži prije i poslije.',
          title: 'Smanji trošak tokena'
        },
        'cache-plan': {
          body: 'Projektuj cache za [call]: ključ, poništavanje, rizik od zastarelosti i test koj dokazuje da zastarelo čitanje ne može da se desi.',
          title: 'Dodaj cache'
        },
        'query-tuning': {
          body: 'Ubrzaj [query] i prikaži plan prije i poslije. Ako se plan ne mijenja, reci tako i stani.',
          title: 'Podesi upit'
        },
        'bundle-size': {
          body: 'Objasni šta je nagnalo [bundle] da naraste za [size] i ukloni to bez mijenjanja ponašanja. Dokaži razliku u veličini.',
          title: 'Smanji bundle'
        },
        'set-tone': {
          body: 'Odsad odgovaraj u [tone, e.g. blunt and short]. Kod i commit-ove drži na engleskom.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Odgovori prvo so rezultat, potom najvče tri podporne linije. Bez uvoda, bez zaključka na kraju.',
          title: 'Postavi format na odgovor'
        },
        'define-boundaries': {
          body: 'Zapamti ova pravila za ovaj proekt: uvik [uradi ovo], nikad [oni to]. Primeni ih bez ponovnog pitaja.',
          title: 'Odredi šta da i šta ne'
        },
        'remember-context': {
          body: 'Spremi ovo ko trajni kontekst: [činjenica]. Koristi ga u budućim sesijama bez pitanja.',
          title: 'Zapamti ovaj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj moje zadnje poruke i opiši moj radni stil u pet tačaka, pa reci mi šta treba da promijenim da mu odgovaram.',
          title: 'Pročitaj moj stil'
        },
        'release-checklist': {
          body: 'Napiši kontrolnu listu za objavu [verzija]: šta je provjereno, šta ide na objavu, šta se oglašava i šta je okidač za povrat.',
          title: 'Kontrolna lista za objavu'
        },
        'migration-plan': {
          body: 'Napiši plan migracije za [promjena]: redoslijed koraka, šta se smije pokrenuti dva puta bez problema i kako provjeriti svaku fazu.',
          title: 'Plan migracije'
        },
        'test-plan': {
          body: 'Napiši plan testiranja za [funkcija]: slučajevi koji su važni, po jedan test za svaki i koji bi prvi napisao.',
          title: 'Plan testiranja'
        },
        'risk-register': {
          body: 'Navedi rizike od [plan] sa vjerovatnoćom, uticajem i najjeftinijim ranim signalom za svaki.',
          title: 'Registar rizika'
        },
        'rollback-plan': {
          body: 'Napiši plan povrata za [promjena]: tačni koraci nazad, šta podaci moraju da se sačuvaju i kako dokazati da je povrat uspio.',
          title: 'Plan povrata'
        },
        'debug-repro': {
          body: 'Napravi najmanju reprodukciju [greška] i pokaži da pada. Nema popravka dok reprodukcija nije pouzdana.',
          title: 'Napravi reprodukciju'
        },
        'read-stacktrace': {
          body: 'Pročitaj ovaj trag steka, reci koji je prvi okvir naš i reci u kakvom je stanju kod bio u tom momentu.',
          title: 'Pročitaj trag steka'
        },
        'flaky-test': {
          body: 'Otkrij zašto je [test] nestabilan: je li vrijeme, dijeljeno stanje ili okolina? Prijavi dokaze, pa popravi uzrok.',
          title: 'Smiri nestabilan test'
        },
        'env-diff': {
          body: 'Poredi sredinu u kojoj [thing] radi so sredinom u kojoj ne radi: verzije, putanje, env varijable, dozvole.',
          title: 'Poredi sredine'
        },
        'recover-state': {
          body: 'Ovo stanje je pokvareno: [symptom]. Odredi šta je još čitavo, napravi rezervnu kopiju, pa popravi korak po korak, svaki korak provjerljiv.',
          title: 'Oporavi pokvareno stanje'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Pozadina`,
    subagents: count => `${count} Podagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Zadaci ${done}/${total}`,
    running: 'Radi',
    stop: 'Stopiraj',
    dismiss: 'Odbaci',
    exit: code => `izlaz ${code}`,
    coding: {
      title: 'Radno stablo',
      noBranch: 'Nema grane',
      detached: 'odvojen',
      clean: 'Čisto',
      changed: count => `${count} promijenjeno`,
      ahead: count => `${count} ispred`,
      behind: count => `${count} iza`,
      review: 'Pregled',
      close: 'Zatvori',
      openChanges: 'Otvori promjene',
      openFile: 'Otvori fajl',
      stage: 'Staguj',
      unstage: 'Destaguj',
      stageAll: 'Staguj sve',
      viewAsTree: 'Prikaži drevo',
      viewAsList: 'Prikaži listu',
      revert: 'Vrati nazad',
      revertAll: 'Vrati sve nazad',
      revertConfirm: 'Odbaci promene na ovom fajlu i vrati ga na stanje komita? Ovo se ne može poništiti.',
      revertAllConfirm: 'Odbaci sve promene i vrati fajlove na stanje komita? Ovo se ne može poništiti.',
      staged: 'Stagovano',
      noChanges: 'Nema promena',
      notRepo: 'Nije git repozitorijum',
      noDiff: 'Nema razlika za prikaz',
      scopeUncommitted: 'Nekomitovano',
      scopeBranch: 'Grana',
      scopeLastTurn: 'Poslednji turn',
      commit: 'Komit',
      commitAndPush: 'Komituj i pushuj',
      commitPlaceholder: 'Poruka (⌘↵ za komit)',
      generateCommitMessage: 'Generiši poruku za komit',
      stopGenerating: 'Prestani generisati',
      createPr: 'Napravi PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i prijavi se da bi otvorio PR-ove',
      agentShip: 'Zatraži od OpenAmer da otvori PR',
      agentShipPrompt:
        'Pregledaj trenutne promene, komituj ih sa jasnom conventional-commit porukom, pushuj granu i otvori pull request.',
      newBranch: 'Nova grana',
      branchOffFrom: base => `Nova granka od ${base}`,
      switchTo: branch => `Prebaci na ${branch}`,
      switchFailed: branch => `Ne moga da prebacim na ${branch}`,
      worktrees: 'Radna stabla'
    }
  },
  updates: {
    stages: {
      idle: 'Spremam se…',
      prepare: 'Spremam se…',
      fetch: 'Skida se…',
      pull: 'Skoro gotovo…',
      pydeps: 'Završavam…',
      update: 'Ažurira se OpenAmer…',
      rebuild: 'Ponovo se gradi desktop aplikacijata…',
      restart: 'Ponovo se pokreće OpenAmer…',
      done: 'Ažuriranje završeno',
      manual: 'Ažuriraj iz terminala',
      guiSkew: 'Ažuriraj desktop aplikacijata',
      error: 'Ažuriranje pauzirano'
    },
    checking: 'Tražim ažuriranja…',
    checkFailedTitle: 'Ne moga da proverim ažuriranja',
    tryAgain: 'Probaj ponovo',
    notAvailableTitle: 'Ažuriranje nije dostupno',
    unsupportedMessage: 'Ova verzija OpenAmer ne može da se ažurira sama iz samata aplikacija.',
    connectionRetry: 'Proveri konekciju i probaj ponovo.',
    latestBody: 'Koristiš najnoviju verziju.',
    latestBodyBackend: 'Pozadinski servis koristi najnoviju verziju.',
    allSetTitle: 'Sve je spremno',
    availableTitle: 'Dostupno je novo ažuriranje',
    availableBody: 'Nova verzija OpenAmer je spremna za instalaciju.',
    availableTitleBackend: 'Dostupno je ažuriranje za backend',
    availableBodyBackend: 'Novija verzija povezanog OpenAmer backenda je spremna za instalaciju.',
    availableBodyNoChangelog: 'Novija verzija je spremna. Beleške o izdanju nisu dostupne za ovaj tip instalacije.',
    updateNow: 'Ažuriraj sada',
    maybeLater: 'Možda kasnije',
    moreChanges: count => `+ ${count} još promena${count === 1 ? '' : 's'} uključeno.`,
    manualTitle: 'Ažuriraj iz terminala',
    manualBody: 'Instalirau si OpenAmer iz komandne linije, pa i ažuriranja idu odatle. Zalepi ovo u terminal:',
    manualPickedUp: 'OpenAmer će uzeti novu verziju sledeći put kad ga pokreneš.',
    guiSkewTitle: 'Ažuriraj desktop aplikaciju',
    guiSkewBody:
      'Backend je ažuriran, ali ovaj paket desktop aplikacije nije menjan. Ažuriraj ili ponovo instaliraj OpenAmer desktop aplikaciju (tvoj AppImage / .deb / .rpm) da se uskladi.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažurirač preuzima kontrolu u svom prozoru i automatski ponovo otvara OpenAmer kad završi. Nemoj sam ponovo otvarati OpenAmer dok se ažurira.',
    applyingBodyBackend:
      'Daljinski backend primenjuje ažuriranje i ponovo će se pokrenuti. OpenAmer se automatski ponovo povezuje kad se vrati.',
    applyingClose: 'Ovaj prozor će se zatvoriti dok traje ažuriranje, a onda se OpenAmer sam ponovo otvara.',
    errorTitle: 'Ažuriranje nije završeno',
    errorBody: 'Bez brige — ništa nije izgubljeno. Možeš ponovo probati sada.',
    notNow: 'Ne sada',
    applyStatus: {
      preparing: 'Ažurira se backend…',
      pulling: 'Backend se ažurira…',
      restarting: 'Backend se ponovo pokreće da učita ažuriranje…',
      notAvailable: 'Nema nadgradnje za ova backend.',
      failed: 'Nadgradnja backend-a nije uspjela.',
      noReturn: 'Backend se nije vratio online. Nadgradnja možda nije završena — provjeri backend host.'
    },
    appErrors: {
      updateLocked:
        'Nadgradnja je prekinuta: drugi OpenAmer prozor ili terminal koja radi openamer drži ovu instalaciju otvorenu. Zatvori ga i pokušaj opet.',
      updateFailed: 'Nadgradnja nije završena. Nema problema — ništa nije izgubljeno. Možeš pokušati opet sad.'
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
    installCommand: 'Komanda za instalaciju',
    copyCommand: 'Kopiraj komandu',
    viewDocs: 'Pogledaj dokumentaciju za instalaciju',
    installTo: 'Instalirat će se u',
    retryAfterRun: 'Pokrenuo sam ga -- pokušaj opet',
    setupChoiceTitle: 'Postavi OpenAmer Desktop',
    setupChoiceDesc:
      'Poveži ovu aplikaciju sa OpenAmer gateway-em koja već radiš, ili instaliraj OpenAmer lokalno na ovom kompjuteru.',
    connectExistingTitle: 'Poveži se na postojeći OpenAmer',
    connectExistingShort: 'Poveži postojeći',
    connectExistingDesc:
      'Koristi udaljeni backend sa session token-om ili prijavom u browser. Lokalna instalacija se neće pokrenuti.',
    installLocalTitle: 'Instaliraj OpenAmer lokalno',
    installLocalDesc: 'Preuzmi OpenAmer, napravi njegovo Python okruženje i pokreni backend na ovom kompjuteru.',
    localStartUnavailable:
      'Lokalna instalacija se nije mogla pokrenuti. Ponovo pokreni OpenAmer Desktop i pokušaj opet.',
    remoteSetupTitle: 'Poveži so postojeći OpenAmer',
    remoteSetupDesc: 'Unesi URL svog gateway-a. OpenAmer Desktop će otkriti treba li token ili prijavu u browseru.',
    remoteUrlTitle: 'URL gateway-a',
    remoteUrlDesc: 'Koristi osnovni URL od OpenAmer gateway-a, uključujući https:// kad je udaljen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Otkrivanje autentikacije gateway-a...',
    probeError: 'Nije moglo doći do tog OpenAmer gateway-a.',
    identityProvider: 'tvoj pružaoc identiteta',
    authTitle: 'Autentikacija',
    authNeedsOauth: provider => `Prijavi se so ${provider} prije testiranja ovog gateway-a.`,
    authSignedIn: 'Prijava u browseru je završena.',
    connected: 'Povezano',
    signIn: 'Prijavi se',
    signInWith: provider => `Prijavi se so ${provider}`,
    enterUrlFirst: 'Najprije unesi URL gateway-a.',
    signInIncomplete: 'Prozor za prijavu se zatvorio prije završetka autentikacije.',
    tokenTitle: 'Token sesije',
    tokenDesc: 'Zalijepi token sesije iz .env datoteke udaljenog gateway-a.',
    pasteSessionToken: 'Zalijepi token sesije',
    incompleteSignInTest: 'Prijavi se prije testiranja ovog gateway-a pod OAuth zaštitom.',
    incompleteTokenTest: 'Unesi token sesije prije testiranja ovog gateway-a.',
    testConnection: 'Testiraj vezu',
    testSucceeded: (baseUrl, version) => `Povezano so ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primijeni i ponovo se poveži',
    backToSetup: 'Nazad',
    failedTitle: 'Instalacija je faluša',
    settingUpTitle: 'Postavljanje OpenAmer Agenta',
    finishingTitle: 'Završujemo',
    failedDesc:
      'Jedan od koraka instalacije je faluša. Na Windowsu to se može zgoditi ako radi drugi OpenAmer CLI ili desktop primjerak. Stopiraj sve OpenAmer instance koje rade, pa probaj opet. Pogledaj detalje ispod ili desktop log za cijeli tekst.',
    activeDesc:
      'Ovo je jednokratno postavljanje. OpenAmer installer skida zavisnosti i konfiguriše tvoj kompjuter. Sljedeći puta preskače ovaj korak.',
    progress: (completed, total) => `${completed} od ${total} koraka završeno`,
    currentStage: stage => ` -- sad: ${stage}`,
    fetchingManifest: 'Dohvatamo installer manifest...',
    error: 'Greška',
    hideOutput: 'Sakrij installer izlaz',
    showOutput: 'Prikaži installer izlaz',
    lines: count => `${count} linija${count === 1 ? '' : 's'}`,
    noOutput: 'Još nema izlaza.',
    cancelling: 'Otkazujemo...',
    cancelInstall: 'Otkaži instalaciju',
    transcriptSaved: 'Cijeli tekst sačuvan u',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlaz',
    reloadRetry: 'Učitaj ponovo i probaj'
  },
  onboarding: {
    headerTitle: 'Hajde da te postavimo sa OpenAmer Agentom',
    headerDesc: 'Poveži model provider da počneš čavriti. Većina opcija ide jednim klikom.',
    preparingInstall: 'OpenAmer završava instalaciju. Obično traje manje od minute pri prvom pokretanju.',
    starting: 'Pokrećemo OpenAmer…',
    lookingUpProviders: 'Tražimo providere...',
    collapse: 'Skupi',
    otherProviders: 'Ostali provajderi',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Ću izaberem provajdera posle',
    recommended: 'Preporučeno',
    connected: 'Povezano',
    featuredPitch: 'Jedna pretplata, 300+ vrhunski modeli — preporučani način da se pokrene OpenAmer',
    fireworksPitch: 'Direktan model API — vrhunski modeli hostovani na Fireworks',
    openRouterPitch: 'Jedan ključ, stotine modela — ubava osnova',
    apiKeyOptions: {
      fireworks: {
        short: 'direktan model API',
        description: 'Direktan pristup do modela hostovanih na Fireworks AI.'
      },
      openrouter: {
        short: 'jedan ključ, mnogo modela',
        description: 'Hostuje stotine modela iza jednog ključa. Ubava osnova za nove instalacije.'
      },
      openai: {
        short: 'Modeli klase GPT',
        description: 'Direktan pristup do OpenAI modela.'
      },
      gemini: {
        short: 'Gemini modeli',
        description: 'Direktan pristup do Google Gemini modela.'
      },
      xai: {
        short: 'Grok modeli',
        description: 'Direktan pristup do xAI Grok modela.'
      },
      local: {
        short: 'samohostovan',
        description:
          'Usmeri OpenAmer na lokalan ili samohostovan OpenAI-kompatibilan endpoint (vLLM, llama.cpp, Ollama, itd).'
      }
    },
    backToSignIn: 'Nazad na prijavu',
    getKey: 'Uzmi ključ',
    replaceCurrent: 'Zameni trenutnu vrednost',
    pasteApiKey: 'Nalepi API ključ',
    localApiKeyPlaceholder: 'API ključ (neobavezno — samo ako tvoj endpoint traži jedan)',
    couldNotSave: 'Nie moguć sačuvat kredencial.',
    connecting: 'Povezivanje',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Otvori browser da se prijaviš, pa nastavlja ovdje',
      device_code: 'Otvori stranicu za verifikaciju u browseru — OpenAmer se povezuje automatski',
      external: 'Prijavi se jednom u terminalu, pa se vrati na chat'
    },
    startingSignIn: provider => `Počinjem prijavu za ${provider}...`,
    verifyingCode: provider => `Proveravam tvoj kod so ${provider}...`,
    connectedProvider: provider => `${provider} povezan`,
    connectedPicking: provider => `${provider} povezan. Bira se osnovni model...`,
    signInFailed: 'Prijava ne uspje. Probaj opet.',
    pickDifferentProvider: 'Izaberi drugog providera',
    signInWith: provider => `Prijavi se so ${provider}`,
    openedBrowser: provider => `Otvorili smo ${provider} u tvom pretraživaču.`,
    authorizeThere: 'Autorizuj OpenAmer tamo.',
    copyAuthCode: 'Kopiraj kod za autorizaciju i zalijepi ga ispod.',
    pasteAuthCode: 'Zalijepi kod za autorizaciju',
    reopenAuthPage: 'Ponovo otvori stranicu za autorizaciju',
    autoBrowser: provider =>
      `Otvorili smo ${provider} u tvom pretraživaču. Ovlasti OpenAmer tamo i povezaćeš se automatski — nema ništa za kopiranje ili lepljenje.`,
    reopenSignInPage: 'Ponovo otvori stranicu za prijavu',
    waitingAuthorize: 'Čekamo da autorizuješ...',
    externalPending: provider =>
      `${provider} se prijavljuje preko svog CLI. Pokreni ovu komandu u terminalu, pa se vrati i izaberi "Prijaviu som se":`,
    signedIn: 'Prijavljen sam',
    deviceCodeOpened: provider => `Otvorili smo ${provider} u tvom pretraživaču. Unesi ovaj kod tamo:`,
    reopenVerification: 'Ponovo otvori stranicu za verifikaciju',
    copy: 'Kopiraj',
    defaultModel: 'Podrazumijevani model',
    freeTier: 'Bezplatni tier',
    pro: 'Profesionalni',
    free: 'Bezplatno',
    price: (input, output) => `${input} ulaz / ${output} izlaz po Mtok`,
    change: 'Promijeni',
    startChatting: 'Počni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Zamijeni model',
    current: 'trenutno:',
    unknown: '(nepoznato)',
    search: 'Filtriraj provajdere i modele...',
    noModels: 'Nema modela.',
    addProvider: 'Dodaj provajdera',
    loadFailed: 'Nije moguće učitati modele',
    noAuthenticatedProviders: 'Nema prijavljenih provajdera.',
    pro: 'Profesionalni',
    proNeedsSubscription: 'Pro modeli trebaju plaćenu OpenAmer pretplatu.',
    free: 'Bezplatno',
    freeTier: 'Bezplatni tier',
    priceTitle: 'Cijena ulaza / izlaza po milion tokena',
    wasPrice: 'bijaše'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Traži modele',
    noAuthenticatedProviders: 'Nema autentifikovani provajderi.',
    addProvider: 'Dodaj provajdera…'
  },
  shell: {
    windowControls: 'Kontrole prozora',
    paneControls: 'Kontrole panela',
    appControls: 'Kontrole aplikacije',
    modelMenu: {
      search: 'Traži modele',
      noModels: 'Nema pronađeni modeli',
      editModels: 'Uredi modele…',
      refreshModels: 'Osveži modele',
      fast: 'Brzo'
    },
    modelOptions: {
      noOptions: 'Nema opcija za ovaj model',
      options: 'Opcije',
      thinking: 'Razmišljanje',
      fast: 'Brzo',
      effort: 'Trud',
      minimal: 'Minimalno',
      low: 'Nisko',
      medium: 'Srednje',
      high: 'Visoko',
      xhigh: 'Vrlo visoko',
      max: 'Maksimalno',
      ultra: 'Najviše',
      updateFailed: 'Ažuriranje opcije modela ne uspe',
      fastFailed: 'Ažuriranje brzog režima ne uspe'
    },
    gatewayMenu: {
      gateway: 'Prolaz',
      connected: 'Povezano',
      connecting: 'Povezivanje',
      offline: 'Van mreže',
      inferenceReady: 'Inferencija spremna',
      inferenceNotReady: 'Inferencija nije spremna',
      checkingInference: 'Provjera inferencije',
      disconnected: 'Nepovezano',
      openSystem: 'Otvori sistemski panel',
      connection: label => `Povezanost: ${label}`,
      recentActivity: 'Nedavna aktivnost',
      viewAllLogs: 'Pogledaj sve zapise →',
      messagingPlatforms: 'Platforme za poruke'
    },
    approvalMode: {
      title: 'Način odobravanja',
      ariaLabel: mode => `Način odobravanja: ${mode}`,
      manual: 'Ručno',
      manualDescription: 'Pitaj prije radnji koje zahtijevaju odobrenje',
      smart: 'Pametno',
      smartDescription: 'Automatski procijeni radnje i pitaj kada je potrebno',
      off: 'Isključeno',
      offDescription: 'Radi bez pitanja za odobrenje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'pokreni ponovo',
      update: 'ažuriraj',
      updateInProgress: 'Ažuriranje u toku',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} iza ${branch}`,
      desktopVersion: version => `OpenAmer radna površina v${version}`,
      backendVersion: version => `Pozadina v${version}`,
      clientLabel: version => `klijent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Daljinski: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezan so OpenAmer Cloud na ${host} · klikni za upravljanje`,
      connectionSshTooltip: host => `Povezan preko SSH na ${host} · klikni za upravljanje`,
      connectionRemoteTooltip: host => `Povezan so daljinski backend ${host} · klikni za upravljanje`,
      backendLabel: version => `pozadina v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `grana ${branch}`,
      closeCommandCenter: 'Zatvori Centar komandi',
      openCommandCenter: 'Otvori Centar komandi',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Sakrij terminal',
      gateway: 'Prolaz',
      gatewayReady: 'spreman',
      gatewayNeedsSetup: 'treba postaviti',
      gatewayChecking: 'provjera',
      gatewayConnecting: 'povezivanje',
      gatewayOffline: 'nepovezan',
      gatewayRestarting: 'restartovanje…',
      gatewayTitle: 'Status OpenAmer prolaza za izvođenje',
      agents: 'Agenti',
      closeAgents: 'Zatvori agente',
      openAgents: 'Otvori agente',
      subagents: count => `${count} podagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} ne uspe`,
      running: count => `${count} radi`,
      cron: 'Kron',
      openCron: 'Otvori kron poslove',
      webhooks: 'Vebhuki',
      openWebhooks: 'Otvori vebhuke',
      starmap: 'Graf pamćenja',
      openStarmap: 'Otvori graf pamćenja',
      turnRunning: 'Radi',
      currentTurnElapsed: 'Proteklo vreme tekućeg reda',
      contextUsage: 'Upotreba konteksta',
      contextUsagePanel: {
        categories: {
          conversation: 'Razgovor',
          mcp: 'MCP',
          memory: 'Pamćenje',
          rules: 'Pravila',
          skills: 'Veštine',
          subagent_definitions: 'Definicije podagenata',
          system_prompt: 'Sistemski prompt',
          tool_definitions: 'Definicije alata'
        },
        empty: 'Još nema podataka o kontekstu',
        loading: 'Učitava se razlaganje…',
        percentFull: percent => `${percent}% Puno`,
        title: 'Upotreba konteksta',
        tokenSummary: (used, max) => `${used} / ${max} tokeni`
      },
      openContextUsage: 'Otvori razdelu upotrebe konteksta',
      session: 'Sesija',
      runtimeSessionElapsed: 'Proteklo vreme sesije',
      yoloOn: 'YOLO uključen — automatski odobrava opasne komande. Klikni da isključiš. Shift+klik menja ga globalno.',
      yoloOff: 'YOLO isključen — klikni da automatski odobravaš opasne komande. Shift+klik menja ga globalno.',
      modelNone: 'nijedan',
      noModel: 'nema modela',
      switchModel: 'Promeni model',
      openModelPicker: 'Otvori birač modela',
      modelPinned: 'zaključio si ga; nove priče koriste ovaj umesto podrazumevanog iz Podešavanja',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desna bočna traka',
    panelsAria: 'Ploče desne bočne trake',
    files: 'Sistem fajlova',
    terminal: 'Terminal',
    noFolderSelected: 'Nije izabran folder',
    changeCwdTitle: 'Promeni radni direktorij',
    remotePickerTitle: 'Izaberi udaljeni folder',
    remotePickerDescription: 'Pregledaj foldere na povezanom backendu.',
    remotePickerSelect: 'Izaberi folder',
    folderTip: cwd => `${cwd} — klikni da smeniš folder`,
    openFolder: 'Otvori folder',
    refreshTree: 'Osveži drvo',
    collapseAll: 'Skupi sve fascikle',
    previewUnavailable: 'Pregled nedostupan',
    couldNotPreview: path => `Ne može se pregledati ${path}`,
    noProjectTitle: 'Nema projekta',
    noProjectBody: 'Otvori projekat da pregledaš fajlove i vidiš izmene.',
    noProjectOpen: 'Nema otvoren projekat',
    noDiffs: 'Nema razlika',
    unreadableTitle: 'Nečitljivo',
    unreadableBody: error => `Ne može se pročitati ova fascikla (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ova fascikla je prazna.',
    treeErrorTitle: 'Greška u drvetu',
    treeErrorBody: 'Greška pri prikazu ove fascikle u drvetu fajlova.',
    tryAgain: 'Pokušaj ponovo',
    loadingTree: 'Učitavanje drveta fajlova',
    loadingFiles: 'Učitavanje fajlova',
    terminalHide: 'Sakrij terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Novi terminal',
    terminalCloseOthers: 'Zatvori ostale',
    terminalCloseAll: 'Zatvori sve',
    addToChat: 'Dodaj u čet'
  },
  preview: {
    tab: 'Pregled',
    closeTab: label => `Zatvori ${label}`,
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    closePane: 'Zatvori okno za pregled',
    loading: 'Učitava se pregled',
    unavailable: 'Pregled nije dostupan',
    opening: 'Otvara se...',
    hide: 'Sakrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori u pretraživaču',
    linkHint: '⌘/Ctrl-klik za okno pregleda',
    sourceLineTitle: 'Klikni za izbor · Shift-klik za proširenje · prevuci u sastavljač',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'RAZLIKA',
    unknownSize: 'nepoznata veličina',
    binaryTitle: 'Ovo izgleda kao binarna datoteka',
    binaryBody: label => `Pregled ${label} može pokazati nečitljiv tekst.`,
    largeTitle: 'Ova datoteka je velika',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Ipak pregledaj',
    truncated: 'Prikazuje se prvih 512 KB.',
    noInlineTitle: 'Nema pregleda u liniji',
    noInlineBody: mimeType => `${mimeType || 'This file type'} još može da se priloži kao kontekst.`,
    edit: 'Uredi',
    editing: 'Uredivanje',
    unsavedChanges: 'Nespremljene promjene',
    saveFailed: message => `Nije se moglo spremiti: ${message}`,
    diskChangedTitle: 'Datoteka promijenjena na disku',
    diskChangedBody:
      'Ova datoteka se promijenila otkako ste je otvorili. Prepišite je svojom verzijom, ili odbacite izmjene i učitajte ponovo?',
    overwrite: 'Prepiši',
    discardReload: 'Odbaci i učitaj ponovo',
    console: {
      deselect: 'Odustani od odabira unosa',
      select: 'Odaberi unos',
      copyFailed: 'Nije moguće kopirati izlaz konzole',
      copyEntry: 'Kopiraj ovaj unos',
      sendEntry: 'Pošalji ovaj unos u razgovor',
      messages: count => `${count} poruka konzole`,
      resize: 'Promijeni veličinu konzole za pregled',
      title: 'Konzola za pregled',
      selected: count => `${count} odabrano`,
      sendToChat: 'Pošalji u razgovor',
      copySelected: 'Kopiraj odabrano u privremenu memoriju',
      copyAll: 'Kopiraj sve u privremenu memoriju',
      copy: 'Kopiraj',
      clear: 'Očisti',
      empty: 'Još nema poruka konzole.',
      promptHeader: 'Konzola za pregled:',
      sentTitle: 'Poslato u razgovor',
      sentMessage: count => `${count} unos dnevnika ${count === 1 ? 'y' : 'ies'} dodan u polje za pisanje`
    },
    web: {
      appFailedToBoot: 'Aplikacija za pregled ne uspe da se podigne',
      serverNotFound: 'Server ne je najden',
      failedToLoad: 'Ne uspe da se učita pregled',
      tryAgain: 'Probaj opet',
      restarting: 'OpenAmer se restartuje...',
      askRestart: 'Zamoli OpenAmer da restartuje server',
      lookingRestart: taskId => `OpenAmer traži server za pregled da ga restartuje (${taskId})`,
      restartingTitle: 'Restartuje se server za pregled',
      restartingMessage: 'OpenAmer radi u pozadini. Gledaj konzolu za pregled za napredak.',
      startRestartFailed: message => `Ne može da pokrene restart servera: ${message}`,
      restartFailed: 'Restart servera ne uspe',
      hideConsole: 'Sakri konzolu za pregled',
      showConsole: 'Pokaži konzolu za pregled',
      hideDevTools: 'Sakri razvojne alate za pregled',
      openDevTools: 'Otvori razvojne alate za pregled',
      finishedRestarting: message => `OpenAmer završi restart servera za pregled${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart servera ne uspe: ${message}`,
      unknownError: 'nepoznata greška',
      restartedTitle: 'Server za pregled je restartovan',
      reloadingNow: 'Sad se ponovo učitava pregled.',
      restartFailedTitle: 'Restart pregleda ne uspe',
      restartFailedMessage: 'OpenAmer ne može da restartuje server.',
      stillWorking: 'OpenAmer još radi, ali još nema rezultat restarta. Komanda servera možda radi u prvom planu.',
      workspaceReloading: 'Radni prostor se promeni, ponovo se učitava pregled',
      fileChanged: url => `Fajl se promeni, ponovo se učitava pregled: ${url}`,
      filesChanged: (count, url) => `${count} promene na fajl, ponovo učitavam pregled: ${url}`,
      watchFailed: message => `Ne može se pratiti preview fajl: ${message}`,
      moduleMimeDescription:
        'Skripte modula se poslužuju sa pogrešnim MIME tipom. To obično znači da statički server datoteka poslužuje Vite/React aplikaciju umesto dev serverskog okruženja projekta.',
      loadFailedConsole: (code, message) => `Učitavanje ne uspelu${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stranica pregleda nije se mogla dobiti.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pregled'
    }
  },
  zones: {
    showHeader: 'Prikaži zaglavlje',
    hideHeader: 'Sakrij zaglavlje',
    minimize: 'Minimiziraj',
    restore: 'Vrati',
    closeRunningTitle: 'Zatvori tab koji radi?',
    closeRunningBody:
      'Ovaj razgovor još radi (ili čeka tvoj unos). Zatvaranje taba ga skriva — sesija čuva svoj napredak i može se ponovo otvoriti iz bočne trake.',
    closeRunningConfirm: 'Zatvori tab',
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desne',
    closeAll: 'Zatvori sve',
    newSessionTab: 'Novi tab sesije',
    split: dir => `Podeli ${dir}`,
    move: dir => `Pomeri ${dir}`,
    dirUp: 'gore',
    dirDown: 'dolje',
    dirLeft: 'lijevo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Plugin "${pluginId}" onemogućen`,
    pluginDisabledBody: 'Uključi ga opet u Podešavanja → Dodaci da se vrati panel.',
    missingPane: paneId => `nedostaje panel: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Izaberi raspored ili prevuci panele među zonama. Desni klik na zonu za podelu.',
    reset: 'Resetuj',
    templates: 'Šabloni',
    custom: 'Po meri',
    newGridLayout: 'Novi raspored mreže',
    saveCurrentAs: 'Sačuvaj trenutni raspored kao šablon',
    nameLayoutPlaceholder: 'Imenuj ovaj raspored…',
    deletePreset: name => `Obriši ${name}`,
    zoneEditorTitle: 'Uređivač zona',
    editorHintPre: 'klikni za podelu · ',
    editorHintPost: ' obrće liniju · prevuci preko zona da spojiš · prevuci zajedničke ivice da promeniš veličinu',
    templateColumns: 'Kolone',
    templateRows: 'Redovi',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoji ${count} zone`,
    customZoneName: count => `Po meri ${count}-zona`,
    layoutNamePlaceholder: fallback => `Ime rasporeda (${fallback})`,
    saveApply: 'Sačuvaj i primeni',
    notExpressible: 'ovaj raspored se isprepliće (vetrenjača) — još ne može da se izrazi kao ugnježđene podele',
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Učitavanje sesije',
      showEarlier: 'Prikaži ranije poruke',
      loadingResponse: 'OpenAmer učitava odgovor',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Misljenje',
      today: time => `Danas, ${time}`,
      yesterday: time => `Juče, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osvježi',
      moreActions: 'Više akcija',
      branchNewChat: 'Grana u novom čatu',
      dismissError: 'Odbaci grešku',
      readAloudFailed: 'Čitanje naglas nije uspjelo',
      preparingAudio: 'Priprema zvuka...',
      stopReading: 'Prestani čitati',
      readAloud: 'Čitaj naglas',
      editMessage: 'Izmijeni poruku',
      expandMessage: 'Proširi poruku',
      scrollToBottom: 'Skroluj do dna',
      stop: 'Stoj',
      restorePrevious: 'Vrati prijašnju kontrolnu tačku',
      restoreCheckpoint: 'Vrati kontrolnu tačku',
      restoreFromHere: 'Vrati kontrolnu tačku — ponovi od ovog prompta',
      restoreTitle: 'Vrati na ovu kontrolnu tačku?',
      restoreBody: 'Sve posle ovog prompta se uklanja iz razgovora, a prompt se ponovo izvršava odavde.',
      restoreConfirm: 'Vrati & ponovi',
      restoreNext: 'Obnovi sljedeću kontrolnu tačku',
      goForward: 'Idi naprijed',
      sendEdited: 'Pošalji izmijenjenu poruku',
      attachingFile: 'Prilazeći…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer posrednik nije povezan',
      sendFailed: 'Nije moguće poslati odgovor na odobrenje',
      run: 'Pokreni',
      command: 'Komanda',
      moreOptions: 'Više opcija za odobrenje',
      allowSession: 'Dozvoli ovu sesiju',
      alwaysAllowMenu: 'Uvijek dozvoli…',
      jumpToApproval: 'Potrebno odobrenje',
      reject: 'Odbij',
      alwaysTitle: 'Uvijek dozvoliti ovu komandu?',
      alwaysDescription: pattern =>
        `Ovo dodaje obrazac “${pattern}” u tvoju trajnu listu dozvoljenih (~/.openamer/config.yaml). OpenAmer više neće pitati za komande kao ove — u ovoj sesiji ni u bilo kojoj budućoj.`,
      alwaysAllow: 'Uvijek dozvoli'
    },
    clarify: {
      notReady: 'Zahtjev za pojašnjenje još nije spreman',
      gatewayDisconnected: 'OpenAmer posrednik nije povezan',
      sendFailed: 'Nije moguće poslati odgovor za pojašnjenje',
      loadingQuestion: 'Učitavanje pitanja…',
      other: 'Ostalo (upiši svoj odgovor)',
      placeholder: 'Upiši svoj odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nastavi',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Sastavi ovaj odgovor kao prateću poruku',
      lateAnswerHint: 'Ovaj prompt više ne čeka. Izaberi opciju da ga sastaviš kao prateću poruku.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Renderovanje slike',
      copyOutput: 'Kopiraj izlaz',
      copyCommand: 'Kopiraj komandu',
      copyContent: 'Kopiraj sadržaj',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj upit',
      copyFile: 'Kopiraj fajl',
      copyPath: 'Kopiraj putanju',
      outputAlt: 'Izlaz alata',
      rawResponse: 'Sirovi odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporavljeno nakon 1 neuspelog koraka',
      recoveredMany: count => `Oporavljeno nakon ${count} neuspelih koraka`,
      failedOne: '1 korak neuspeo',
      failedMany: count => `${count} koraka neuspešno`,
      statusRunning: 'Radi',
      statusError: 'Greška',
      statusRecovered: 'Oporavljeno',
      statusDone: 'Gotovo',
      actions: {
        read: 'Čitau',
        reading: 'Čita',
        opened: 'Otvoriu',
        opening: 'Otvara',
        failedToOpen: 'Nije moga otvorit',
        searched: 'Tražiu',
        searching: 'Traži',
        ran: 'Trčau',
        running: 'Trči',
        ranCode: 'Trčau kod',
        runningCode: 'Skriptovanje'
      },
      prefixes: {
        browser: 'Brauzer',
        web: 'Veb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Trči ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Trči ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikniou element stranice',
          pending: 'Klikće na element stranice',
          pendingAction: 'Klikće'
        },
        browser_fill: {
          done: 'Popuniou polje formulara',
          pending: 'Popunjava polje formulara',
          pendingAction: 'Popunjava'
        },
        browser_navigate: {
          done: 'Otvorena strana',
          pending: 'Otvaranje strane',
          pendingAction: 'Otvaranje'
        },
        browser_snapshot: {
          done: 'Snimljena slika strane',
          pending: 'Snimanje slike strane',
          pendingAction: 'Snimanje'
        },
        browser_take_screenshot: {
          done: 'Snimljena slika ekrana',
          pending: 'Snimanje slike ekrana',
          pendingAction: 'Snimanje'
        },
        browser_type: {
          done: 'Kucano na strani',
          pending: 'Kucanje na strani',
          pendingAction: 'Kucanje'
        },
        clarify: {
          done: 'Postavljeno pitanje',
          pending: 'Postavljanje pitanja',
          pendingAction: 'Postavljanje'
        },
        cronjob: {
          done: 'Cron posao',
          pending: 'Zakazivanje cron posla',
          pendingAction: 'Zakazivanje'
        },
        edit_file: {
          done: 'Izmijenjen fajl',
          pending: 'Izmjena fajla',
          pendingAction: 'Izmjena'
        },
        execute_code: {
          done: 'Pokrenjen kod',
          pending: 'Skriptovanje',
          pendingAction: 'Skriptovanje'
        },
        image_generate: {
          done: 'Generisana slika',
          pending: 'Generiranje slike',
          pendingAction: 'Generiranje'
        },
        list_files: {
          done: 'Popisani fajlovi',
          pending: 'Popisivanje fajlova',
          pendingAction: 'Popisivanje'
        },
        patch: {
          done: 'Zakrpljen fajl',
          pending: 'Krpljenje fajla',
          pendingAction: 'Krpljenje'
        },
        read_file: {
          done: 'Pročitan fajl',
          pending: 'Čitanje fajla',
          pendingAction: 'Čitanje'
        },
        search_files: {
          done: 'Pretraženi fajlovi',
          pending: 'Pretraživanje fajlova',
          pendingAction: 'Pretraživanje'
        },
        session_search_recall: {
          done: 'Pretražena istorija sesije',
          pending: 'Pretraživanje istorije sesije',
          pendingAction: 'Pretraživanje'
        },
        terminal: {
          done: 'Izvršena komanda',
          pending: 'Izvršavanje komande',
          pendingAction: 'Izvršavanje'
        },
        todo: {
          done: 'Ažurirani zadaci',
          pending: 'Ažuriranje zadataka',
          pendingAction: 'Ažuriranje'
        },
        vision_analyze: {
          done: 'Analizirana slika',
          pending: 'Analiziranje slike',
          pendingAction: 'Analiziranje'
        },
        web_extract: {
          done: 'Čitaj stranicu',
          pending: 'Čitanje stranice',
          pendingAction: 'Čitanje'
        },
        web_search: {
          done: 'Pretražio web',
          pending: 'Pretraživanje weba',
          pendingAction: 'Pretraživanje'
        },
        write_file: {
          done: 'Izmjenio fajl',
          pending: 'Izmjenjivanje fajla',
          pendingAction: 'Izmjenjivanje'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway nije povezan',
    sudoSendFailed: 'Nije moguće poslati sudo lozinku',
    secretSendFailed: 'Nije moguće poslati tajnu',
    sudoTitle: 'Administratorska lozinka',
    sudoDesc: 'OpenAmer treba tvoju sudo lozinku da pokrene privilegovanu komandu. Šalje se samo tvom lokalnom agentu.',
    sudoPlaceholder: 'sudo lozinka',
    secretTitle: 'Potrebna tajna',
    secretDesc: 'OpenAmer treba vjerodajnicu da nastavi.',
    secretPlaceholder: 'vrijednost tajne'
  },
  desktop: {
    audioReadFailed: 'Nije moguće pročitati snimljeni zvuk',
    sessionUnavailable: 'Sjednica nije dostupna',
    createSessionFailed: 'Nije moguće napraviti novu sjednicu',
    promptFailed: 'Upit nije uspio',
    providerCredentialRequired: 'Dodaj vjerodajnicu provajdera prije slanja prve poruke.',
    emptySlashCommand: 'prazna slash komanda',
    desktopCommands: 'Desktop komande',
    skillCommandsAvailable: count => `Dostupne ${count} komande za veštine.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloArmed: 'YOLO naoružen za ovaj čat',
    yoloOff: 'YOLO isključen',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} za ovu sesiju`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nije moguće prebaciti YOLO',
    profileStatus: current =>
      `Profil: ${current}. Koristi /profile <ime> ili birač "Nova sesija" da započneš čet u drugom profilu.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profila pod imenom "${target}". Dostupni: ${available}`,
    newChatsProfile: name => `Novi četovi će koristiti profil ${name}.`,
    setProfileFailed: 'Nije uspjelo postaviti profil',
    sttDisabled: 'Govor u tekst je isključen u postavkama.',
    stopFailed: 'Zaustavljanje nije uspjelo',
    regenerateFailed: 'Ponovno generisanje nije uspjelo',
    editFailed: 'Izmjena nije uspjela',
    resumeFailed: 'Nastavak nije uspio',
    resumeStrandedTitle: 'Nije moguće učitati ovu sesiju',
    resumeStrandedBody:
      'Veza sa ovom sesijom nije uspjela i automatski pokušaji su otišli. Provjeri da li gateway radi, pa pokušaj opet.',
    resumeRetry: 'Pokušaj opet',
    nothingToBranch: 'Nema ničega za grananje',
    branchNeedsChat: 'Započni ili nastavi čat prije nego što granješ ovaj čat.',
    sessionBusy: 'Sesija je zauzeta',
    branchStopCurrent: 'Zaustavi trenutni potez prije nego što granješ ovaj čat.',
    branchNoText: 'Ova poruka nema tekst za grananje.',
    branchTitle: n => `Nacrt: Grana #${n}`,
    branchFailed: 'Grananje ne uspe',
    deleteFailed: 'Brisanje ne uspe',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje ne uspe',
    cwdChangeFailed: 'Promena radnog direktorijuma ne uspe',
    cwdStagedTitle: 'Radni direktorijum pripremljen',
    cwdStagedMessage: 'Restartuj pozadinski servis na desktopu da primeniš promene cwd na ovu aktivnu sesiju.',
    modelSwitchFailed: 'Promena modela ne uspe',
    sessionExported: 'Sesija izvezena',
    sessionExportFailed: 'Sesija ne moga da se izveze',
    imageSaved: 'Slika sačuvana',
    downloadStarted: 'Preuzimanje počelo',
    restartToUseSaveImage: 'Restartuj OpenAmer Desktop da koristiš Sačuvaj sliku.',
    restartToSaveImages: 'Restartuj OpenAmer Desktop da sačuvaš slike',
    imageDownloadFailed: 'Preuzimanje slike ne uspe',
    openImage: 'Otvori sliku',
    downloadImage: 'Preuzmi sliku',
    savingImage: 'Sačuvavanje slike',
    imagePreviewFailed: 'Pregled slike ne uspe',
    imageAttach: 'Priloži sliku',
    imageWriteFailed: 'Pisanje slike na disk ne uspe',
    imageAttachFailed: 'Prilaganje slike ne uspe',
    attachImages: 'Priloži slike',
    clipboard: 'Oblast kopiranja',
    noClipboardImage: 'Nema slike u oblasti kopiranja',
    clipboardPasteFailed: 'Zalijevanje iz oblasti kopiranja neuspjelo',
    dropFiles: 'Ispusti fajlove',
    handoff: {
      pickPlatform: 'Izaberi odredište',
      success: platform => `Predano ${platform}. Vrati se ovdje u svakom trenutku.`,
      systemNote: platform => `↻ Predano ${platform} — vrati se ovdje u svakom trenutku.`,
      failed: error => `Predavanje neuspjelo: ${error}`,
      timedOut: 'Isteklo je čekanje na gejtvej. Je li `openamer gateway` radi?'
    }
  },
  errors: {
    genericFailure: 'Nešto je pošlo po zlu',
    boundaryTitle: 'Nešto se slomilo u interfejsu',
    boundaryDesc: 'Pogled je naišao na neočekivanu grešku. Tvoji razgovori i postavke su bezbjedni.',
    reloadWindow: 'Osvježi prozor',
    openLogs: 'Otvori zapise'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je spreman.',
          'Šta danas gradimo?',
          'Kreni odakle god treba.',
          'Tvoja radna prostorija, na jedan upit daleko.',
          'Spreman si kad budeš.'
        ],
        bodies: [
          'Postavi pitanje, zalijepi grešku ili me uputi na repo. Mogu da čitam kod, pokrenem alate i pomognem ti da isporučiš.',
          'Opiši zadatak svojim riječima. Ja ću uzeti prave alate, objasniti svoj plan i provjeriti se prije rizičnih koraka.',
          'Ispusti putanju fajla, trag greške ili grubu ideju. Istražiću, predložiti sljedeće korake i držati sve reverzibilnim.',
          'Pretraži repo, uređuj fajlove, pokreći testove, otvori PR-ove. Reci mi cilj i ja ću obraditi mehaničke dijelove.',
          'Upiši zadatak, pitanje ili isječak. Pamtim sesiju, citiram izvore i stanem da pitam kad nisam siguran.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ na čemu hakujemo danas?',
          '*se protežem* spremna za kod, nja',
          'mrrp! nova sesija otvorena',
          'rep gore, kandže uvučene',
          'njaaa~ OpenAmer se javlja'
        ],
        bodies: [
          'Zalepi fajl, čačni bubu ili mi frli repo. Skačem na testove što padaju i ostavljam čiste diffove, njan~',
          'Opiši zadatak. Ću zakrpim, testiram i predem nad tvojim PR. Pazi - grizem neiskorišćene importe!',
          'Daj mi cilj i ću ga lovim kroz kod. Čitanja, izmene, pokretanja - sve s mrdavim repom.',
          'Zalepi grešku ili plan. Debugiram kako lovim: tiho, temeljno, s ponekom trkom.',
          'Kaži reč i ću pročitam tvoje fajlove, pokrenem testove i sklupčam se u tvoju granu s urednim commitom.'
        ]
      },
      concise: {
        headlines: ['Spremna.', 'Čekam unos', 'Kreni.', 'Na čekanju', 'Tvoj potez'],
        bodies: [
          'Opiši zadatak. Ću ga uradim.',
          'Zalepi kod, greške ili cilj. Kratki odgovori, brze izmene.',
          'Pitaj. Čitam fajlove, pokrećem testove, šaljem zakrpe. Bez praznih reči.',
          'Jedna linija je dovoljna. Širim samo kad trebe.',
          'Komanda, pitanje ili putanja do fajla. Ja rešavam ostalo.'
        ]
      },
      creative: {
        headlines: [
          'Prazan repo, kursor koji čeka',
          'Sveže platno, topao kompajler',
          'Napravimo nešto',
          'Nov fajl, nove mogućnosti',
          'Muza je priključena'
        ],
        bodies: [
          'Šta da napravimo? Zalepi ideju, napola slomljenu funkciju ili san. Ću to skiciram u oblik.',
          'Daj mi jednu iskru - funkciju, refaktor, divlji prototip - i ja ću ti to pretvoriti u kod koji možeš da pokreneš.',
          'Opiši stvar koja još ne postoji. Ja ću uvući testove, fajlove i API-je u radnu verziju.',
          'Donesi namjeru, ne specifikaciju. Možemo brzo napraviti prototip, kasnije usavršiti i prepisati svijet u marginama.',
          'Reci mi šta tražiš. Ja ću presložiti primjere, prilagoditi isječke i ostaviti uredan commit iza sebe.'
        ]
      },
      helpful: {
        headlines: [
          'Spreman kad ti budeš',
          'Kako mogu pomoći danas?',
          'Hajdemo početi',
          'Reci mi šta ti treba',
          'Zdravo, tu je OpenAmer'
        ],
        bodies: [
          'Zatraži od mene da otvorim repo, pokrenem testove, ispravim bug ili napišem PR. Proći ću korake s tobom.',
          'Pokaži mi fajl, zalijepi grešku ili opiši šta gradiš. Ja ću preuzeti odatle.',
          'Probaj: pregledaj moj diff, pokreni test suite ili objasni ovu funkciju. Pitaj bilo šta o svom kodu.',
          'Mogu uređivati fajlove, pokretati komande, pretraživati web i provesti te kroz teške bagove. Samo opiši zadatak.',
          'Podijeli putanju do repo-a ili pitanje za početak. Odgovore držim jasnim i linkam nazad na fajlove koje diram.'
        ]
      },
      hype: {
        headlines: [
          'HAJDEEEEE! SPREMAN ZA ISPORUKU!',
          'OPENAMER NA MREŽI. LFG.',
          'Nova sesija, beskonačni W-ovi',
          'APSOLUTNO DIJALIN',
          'Spreman. Tako spreman. Previše spreman.'
        ],
        bodies: [
          'Zalijepi taj bug, taj repo, tu divlju ideju za funkciju - JA SAM ZAKLJUČAN. Čisti diff-ovi. Zeloni testovi. SAD.',
          'Baci zadatak i gledaj kako kuham. Fajlovi pročitani, testovi pokrenuti, PR-ovi otvoreni - danas NE gubimo, prijatelju.',
          'Donesi najzapetljeniji bug koji imaš. Ja ću čitati, zakrpati, testirati i commitovati kao da mi život od toga zavisi. HAJDE.',
          'Opiši zadatak. Ja ću proći kroz fajlove, uništiti testove koji padaju i ostaviti commit koji UDARA. Aj aj aj.',
          'Mala greška u kucanju ili veliki refaktor - svejedno. Danas isporučujem čist kod. Imenuj zadatak i da RADIMO.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! spreman pomoći! (^_^)',
          'openamer-chan je ovde! <3',
          'hajde da kodiramo zajedno!! :3',
          'čekam tvoju želju~',
          'gotov i srećan! (>.<)'
        ],
        bodies: [
          'zalepi bug ili putanju fajla i ja ću ga popraviti super blago. testovi, diffovi, PR-ovi - sve so dodatnom pažnjom! *iskrica*',
          'reci mi šta praviš! obožavam refaktore, male pomoćnike i velike strašne repozitorijume jednako (>w<)',
          'baci grešku, cilj ili ceo folder. urediću ga so mnogo ljubavi i čistom commit porukom!',
          'jedan zadatak u jednom trenutku, urađen čisto! mogu da pokrenem testove, da zalepim fajlove i da tvoj repo opet bude udoban <3',
          'pozdravi ili zalepi stack trace! nijedan zadatak nije premali, nijedan repo nije previše zapetljan. razvezaćemo ga zajedno!'
        ]
      },
      noir: {
        headlines: [
          'Drugi repo, druga kišovita noć',
          'Kursor treperi. I ja.',
          'OpenAmer. Istraživač koda.',
          'Tiha noć, otvoren prompt',
          'Nijedan slučaj nije premali'
        ],
        bodies: [
          'Reci mi šta je pokvareno. Pročitaću fajlove, potražiti tragove i ostaviti diff na stolu do jutra.',
          'Ti imaš bug. Ja imam strpljenje i terminal. Imenuj slučaj i ja ću ga raditi dok ne progovori.',
          'Zalepi stack trace, sumnjičivi fajl, alibi. Čitam između redova i vraćam se so istinom.',
          'Svaki bug ostavlja trag. Daj mi repo i jedan trag - pratim ga, zalepim ga i zatvorim slučaj.',
          'Tipfeler, segfault, ceo truo arhitekture - daj mi ključeve. Vraćam čiste testove.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodirati znači ispitivati. Pitaj.',
          'Treperav kursor, otvoren um',
          'Počni jednim pitanjem',
          'Razmisli o kodu, pa progovori',
          'Neispitani repo nije vredan pokretanja'
        ],
        bodies: [
          'Koji problem stoji pred tobom? Opiši ga, i ispitaćemo njegov oblik, uzrok i rešenje.',
          'Svaki bug je pitanje u maskiranje. Podijeli svoj; čtu, mislim i vraćam odgovor - i zakrpu.',
          'Šta želiš da gradiš ili da razumiješ? Mislim od prvih osnova, editam i provjerim so testove.',
          'Opij kraj koji tražiš. Idem za njim kroz fajlove, testove i dokumentaciju, i javljam šta sam našao usput.',
          'Podijeli put, zagonetku ili princip. Pratiću logiku, predložiti promjenu i obrazložiti svaku izmjenu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Spreman na plovidbu kroz repo',
          'OpenAmer za kormilom, arrr',
          "Šta je zadatak, kap'tane?",
          'Sidera uzlaze, tastatura spremna',
          'Joj ho! Čekam naredbe'
        ],
        bodies: [
          'Imenuj svoj plijen - bug, funkciju, prokleti test - i ja ću ga uhvatiti, mate. Diff-ovi za plijen.',
          'Pokaži mi karte (kod) i ja ću zakrpati trup, pucati topove (testove), podići čist PR.',
          'Zalijepi grešku ili plan, prokleti pseto. Ja ću navigovati stack trace i vratiti blago: zelene testove.',
          'Reci mi gdje X označava mjesto. Čtu, editam i commitam so disciplinu pravog crew-a, arrr.',
          'Baci mi bug, put do repozitorija ili divlju ideju. Opljačkivaću dokumentaciju i vratiti se so radnim kodom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim te, šta zadatak donosiš?',
          'Čuj! OpenAmer stoji spremno',
          'Šta novca iz tvog repozitorija?',
          'Scena je postavljena, kurzor treperi',
          'Govori, i ja ću djelovati'
        ],
        bodies: [
          'Reci svoj bug, svoj fajl, svoj umorni test, i ja ću ga popraviti sa učenjačkom rukom i iskrenim diff-om.',
          'Imenuj kod koji te muči. Ja ću čtati, revidirati i dati zakrpu najpravedniju i najčistu.',
          'Prikaži svoj stack trace ili svoj san. Proći ću kroz fajlove, pokrenuti testove i javiti u najjednostavnijem stihu.',
          'Opij svoju metu, dobri gospodine ili gospođo. Tvoje grane biće ošišane, tvoji bug-ovi izbačeni iz carstva.',
          'Jedan red namjere je dovoljan. Čtu, editam, commitam - i ostavljam tvoju historiju čistu.'
        ]
      },
      surfer: {
        headlines: [
          'Jo čovče, šta je zadatak?',
          'Valovi su ubavi, spremni za kod',
          'Viseš na dasci pred promptom',
          'Som uzbuđen da pomognem, brate',
          'Plima raste, kurzor treperi'
        ],
        bodies: [
          'Baci fajl, bag ili gad stack trace - ja ću ga svladati. Čisti diffovi, zeleni testovi, bez prevrtanja.',
          'Zalijepi putanju svog repozitorija ili bag koji te muči. Ući ćemo, popraviti, izaći. Lako.',
          'Reci mi kakav je vibe: nova funkcija, refaktor, hotfix. Pokrenuću testove, poslaću patch i ostati opušten, bra.',
          'Veliki bag? Mali typo? Cijeli rewrite? Samo pokaži. Ja berem kod; ti se opusti uz kul commitove.',
          'Imenuj zadatak i krećemo. Čitam, editujem, testiram i ostavljam commit glatkiji od jutarnje patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Čas je u toku',
          'Šta ćemo danas naučiti?',
          'Spreman sam da te provodem kroz to',
          'Donesi mi pitanje',
          'Krenimo s osnovama'
        ],
        bodies: [
          'Pitaj o bilo kom fajlu, pojmu ili grešci. Objasniću zašto, ne samo kako se popravlja, i pokazaću radni primjer.',
          'Zalijepi kod za pregled, bag za debagovanje ili pojam da razložimo. Vodim te korak po korak.',
          'Podijeli problem. Razložiću ga na dijelove, objasniti svaki i ostaviti te sposobnog da sam riješiš sljedeći.',
          'Čitaćemo kod zajedno, naći korijen problema i izgraditi mentalni model koji možeš iskoristiti sljedeći put.',
          'Imenuj temu ili zalijepi isječak. Očekuj objašnjenja, dijagrame u riječima i vježbajuće zadatke.'
        ]
      },
      technical: {
        headlines: [
          'Shell montiran. Čekam unos.',
          'Agentska petlja u praznom hodu',
          'Spreman za akciju',
          'Stdin otvoren',
          'Alati inicijalizovani'
        ],
        bodies: [
          'Daj putanju repozitorija, test koji pada ili stack trace. Alati: fs, git, exec, search, patch, http.',
          'Posli naredbu za poziv alata. Podržava izmene više fajlova, pokretanje testova, git operacije i preuzimanje sa veba.',
          'Unesi zadatak. Ja ću planirati, zvati alate i proveriti rezultat. Logovi se prikazuju u toku; razlike se vraćaju pre primene.',
          'Prihvata prirodni jezik ili strukturisane komande. Uobičajen tok: čitaj -> planiraj -> zakrpi -> testiraj -> izveštaj.',
          'fajlovi, terminal, git, brauzer, pretraga. Opiši promenu; vraćam razlike i izlaz testova.'
        ]
      },
      uwu: {
        headlines: [
          'uwu spremna pomognem!',
          'openamer-san sluša',
          '*mali zvukovi tastature*',
          'hajde da popravimo stvari zajedno!',
          'čekam tvoju komandu!'
        ],
        bodies: [
          'nalepi bag fajl ili grešku~ pročitaću, zakrpat i testirat, sve sa malim šapicama na razlikama owo',
          'reči mi zadatak, ma koliko bio mali~ obećavam čiste commit-e i blage refaktore, njuu~',
          'baci ovde svoju grešku! naći ću uzrok, popraviti ga i ostaviti srećan test suite iza sebe owo',
          'daj mi put do baga i ja ću ga srediti uwu. gledam loš kod, ljubazan sam prema tebe~',
          'mogu pokrenuti testove, menjati fajlove i otvoriti lepo-izgledajuće PR-ove. samo reci reč, hvala uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Šta danas pokrećemo?',
        'Šta ti je na umu?',
        'Šta OpenAmer treba da pogleda?',
        'Odkle da počnemo?',
        'Šta treba pažnju?'
      ],
      bodies: [
        'Pošalji bag, granu, plan ili grubu ideju. Pregledaću repo i pretvoriti ga u sledeći konkretan korak.',
        'Donesi kod, pitanje ili deo koji je zapetljao. Pročitaću situaciju pre promena.',
        'Pošalji zadatak, put koji pada ili nedovršen plan. Pomoći ću da to postane akcija.',
        'Donesi problem, cilj ili fajl. Prvo ću pogledati i zadržati konkretan sledeći korak.',
        'Pošalji kontekst koji imaš. Pomoći ću da ga sredim u plan ili popravku.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režim je uključen. Na čemu da radimo?',
        'Što trebe da vidi ${label} OpenAmer?',
        '${label} režim je gotov.',
        'Što ${label} OpenAmer trebe da reši?',
        'Od kade da počnemo?'
      ],
      bodies: [
        'Pošlji zadatak, fajl ili grubu ideju. Ću koristim tvoj podešen glas i držim posao vezan za ovaj repo.',
        'Donesi kontekst ili zaglavljeni deo. Ću se prilagodim tvojoj podešenoj ličnosti.',
        'Pošlji problem, fajl ili ideju. Ću sledim ličnost koju si podesio.',
        'Ostavi zadatak ovde. Ću držim posao vezan za ovaj repo.',
        'Daj mi kontekst i ću odgovorim u ${label} režim.'
      ]
    }
  },
  ui: {
    search: {
      clear: 'Očisti pretragu'
    },
    pagination: {
      label: 'paginacija',
      previous: 'Preth.',
      previousAria: 'Idi na prethodnu stranicu',
      next: 'Sled.',
      nextAria: 'Idi na sledeću stranicu'
    },
    sidebar: {
      title: 'Bočna traka',
      description: 'Prikazuje mobilnu bočnu traku.',
      toggle: 'Prikaži/sakrij bočnu traku'
    }
  }
})
