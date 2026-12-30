import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/bs'

// bs — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bs = defineLocale({
  common: {
    apply: 'Primijeni',
    back: 'Nazad',
    save: 'Sačuvaj',
    saving: 'Čuvam…',
    cancel: 'Otkaži',
    change: 'Promijeni',
    choose: 'Odaberi',
    clear: 'Očisti',
    close: 'Zatvori',
    collapse: 'Skupi',
    confirm: 'Potvrdi',
    connect: 'Poveži',
    connecting: 'Povezujem',
    continue: 'Nastavi',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Kopiranje nije uspjelo',
    delete: 'Obriši',
    docs: 'Dokumentacija',
    done: 'Završeno',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Nije uspjelo',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Učitavam…',
    notSet: 'Nije postavljeno',
    refresh: 'Osvježi',
    remove: 'Ukloni',
    replace: 'Zamijeni',
    retry: 'Pokušaj ponovo',
    run: 'Pokreni',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    tryHint: term => `Probaj „${term}“`,
    on: 'Uključeno',
    off: 'Isključeno'
  },
  fileMenu: {
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u File Exploreru',
    revealFileManager: 'Otvori sadržajnu fasciklu',
    revealInSidebar: 'Prikaži u stablu datoteka',
    copyPath: 'Kopiraj putanju',
    copyRelativePath: 'Kopiraj relativnu putanju',
    rename: 'Preimenuj…',
    delete: 'Obriši',
    renameTitle: 'Preimenuj',
    renameLabel: 'Novi naziv',
    deleteTitle: name => `Obrisati ${name}?`,
    deleteBody: 'Bit će premješteno u Smeće — možeš vratiti odatle.',
    pathCopied: 'Putanja kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop je spreman',
    desktopBootFailedWithMessage: message => `Pokretanje desktopa nije uspjelo: ${message}`,
    steps: {
      connectingGateway: 'Povezujem se s gatewayom desktopa',
      loadingSettings: 'Učitavam OpenAmer postavke',
      loadingSessions: 'Učitavam nedavne sesije',
      startingDesktopConnection: 'Pokrećem desktop vezu',
      startingOpenAmerDesktop: 'Pokrećem OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer proces u pozadini je završio.',
      backgroundExitedDuringStartup: 'OpenAmer proces u pozadini završio je tijekom pokretanja.',
      backendStopped: 'Backend je zaustavljen',
      desktopBootFailed: 'Pokretanje desktopa nije uspjelo',
      gatewayConnectionLost: 'Veza s gatewayom je izgubljena',
      gatewaySignInRequired: 'Potrebna prijava na gateway',
      ipcBridgeUnavailable: 'IPC most desktopa nije dostupan.'
    },
    failure: {
      title: 'OpenAmer se nije mogao pokrenuti',
      description:
        'Gateway u pozadini se nije podigao. Isprobaj jedan od koraka oporavka dolje. Ovdje se ništa ne briše — tvoji chatovi i postavke ostaju.',
      remoteTitle: 'Potrebna prijava na udaljeni gateway',
      remoteDescription:
        'Tvoja sesija udaljenog gatewaya je istekla. Prijavi se ponovo za ponovno povezivanje. Ovdje se ništa ne briše — tvoji chatovi i postavke ostaju.',
      retry: 'Pokušaj ponovo',
      repairInstall: 'Popravi instalaciju',
      useLocalGateway: 'Koristi lokalni gateway',
      gatewaySettings: 'Postavke gatewaya',
      back: 'Nazad',
      openLogs: 'Otvori zapisnike',
      repairHint: 'Popravak ponovo pokreće instalacijski program i može trajati nekoliko minuta na novom računalu.',
      remoteSignInHint: signInLabel =>
        `Odjavljuje sačuvanu sesiju udaljenog preglednika, a zatim otvara ${signInLabel}. Koristi "Koristi lokalni gateway" za prelazak na uključeni backend.`,
      signOutAndSignIn: 'Odjava i prijava',
      remoteFailureHint: 'Provjeri URL i prijavu u postavkama gatewaya, ili pređi na lokalni gateway.',
      hideRecentLogs: 'Sakrij nedavne zapisnike',
      showRecentLogs: 'Prikaži nedavne zapisnike',
      signedInTitle: 'Prijavljen',
      signedInMessage: 'Ponovno povezivanje s udaljenim gatewayom…',
      signInIncompleteTitle: 'Prijava nedovršena',
      signInIncompleteMessage: 'Prozor prijave zatvoren je prije završetka autentikacije.',
      signInFailed: 'Prijava nije uspjela',
      signInToRemoteGateway: 'Prijavi se na udaljeni gateway',
      signInWithProvider: provider => `Prijavi se s ${provider}`,
      identityProvider: 'tvoj davatelj identiteta'
    }
  },
  notifications: {
    region: 'Obavještenja',
    hide: 'Sakrij',
    show: 'Prikaži',
    more: count => `${count} više ${count === 1 ? 'obavještenje' : 'obavještenja'}`,
    clearAll: 'Očisti sve',
    dismiss: 'Odbaci obavještenje',
    details: 'Detalji',
    copyDetail: 'Kopiraj detalj',
    copyDetailFailed: 'Nije moguće kopirati detalj obavještenja',
    backendOutOfDateTitle: 'Backend je zastario',
    backendOutOfDateMessage:
      'Tvoj OpenAmer backend stariji je od ovog desktop builda i možda neće raditi ispravno. Ažuriraj ih da se usklade.',
    installMethodUnsupportedTitle: 'Nepodržana metoda instalacije',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Ažuriranje spremno',
    updateReadyMessage: count => `${count} nova ${count === 1 ? 'promjena' : 'promjene'} dostupna.`,
    seeWhatsNew: 'Vidi što je novo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT treba ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs je odbio API ključ (401).',
      gatewayAuthFailed: 'Autentikacija gatewaya nije uspjela — provjeri svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend je odbio taj zahtjev (405 Method Not Allowed). Probaj ponovo pokrenuti OpenAmer Desktop.',
      microphonePermission: 'Dozvola za mikrofon je odbijena.',
      openaiRejectedApiKey: 'OpenAI je odbio API ključ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS treba VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfiguriši govor-u-tekst za korištenje glasovnog načina.',
      couldNotStartSession: 'Glasovna sesija se nije mogla pokrenuti',
      microphoneAccessDenied: 'Pristup mikrofonu odbijen.',
      microphoneConstraintsUnsupported: 'Ograničenja mikrofona nisu podržana na ovom uređaju.',
      microphoneFailed: 'Mikrofon nije uspio',
      microphoneInUse: 'Mikrofon već koristi druga aplikacija.',
      microphonePermissionDenied: 'Dozvola za mikrofon je odbijena.',
      microphoneStartFailed: 'Snimanje mikrofona se nije moglo pokrenuti.',
      microphoneUnsupported: 'Ovo okruženje ne podržava snimanje mikrofona.',
      noMicrophone: 'Mikrofon nije pronađen.',
      noSpeechDetected: 'Govor nije otkriven',
      playbackFailed: 'Reprodukcija glasa nije uspjela',
      recordingFailed: 'Snimanje glasa nije uspjelo',
      transcriptionFailed: 'Transkripcija glasa nije uspjela',
      transcriptionUnavailable: 'Transkripcija glasa još nije dostupna.',
      tryRecordingAgain: 'Probaj snimiti ponovo.',
      unavailable: 'Glas nedostupan'
    },
    native: {
      approvalTitle: 'Potrebno odobrenje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Potreban unos',
      inputBody: 'OpenAmer čeka tvoj odgovor.',
      turnDoneTitle: 'OpenAmer je završio',
      turnDoneBody: 'Odgovor je spreman.',
      turnErrorTitle: 'Krug nije uspio',
      backgroundDoneTitle: 'Zadatak u pozadini završen',
      backgroundFailedTitle: 'Zadatak u pozadini nije uspio',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko renderiranje aktivno — otkriven udaljeni prikaz (${reason}). GPU ubrzanje je onemogućeno kako bi se spriječilo treperenje.`
  },
  billingBlock: {
    titleOpenamer: 'Nema OpenAmer kredita',
    titleProvider: provider => `Nema kredita — ${provider}`,
    fallbackMessage: 'Tvoj račun nema kredita. Dodaj kredite za nastavak.',
    openBilling: 'Otvori naplatu',
    addCredits: 'Dodaj kredite',
    dismiss: 'Odbaci'
  },
  titlebar: {
    hideSidebar: 'Sakrij bočnu traku',
    showSidebar: 'Prikaži bočnu traku',
    search: 'Traži',
    searchTitle: 'Traži sesije, poglede i radnje',
    swapSidebarSides: 'Zamijeni stranu bočne trake',
    swapSidebarSidesTitle: 'Zamijeni strane sesija i preglednika datoteka',
    hideRightSidebar: 'Sakrij desnu bočnu traku',
    showRightSidebar: 'Prikaži desnu bočnu traku',
    muteHaptics: 'Isključi haptiku',
    unmuteHaptics: 'Uključi haptiku',
    openSettings: 'Otvori postavke',
    openStarmap: 'Otvori graf memorije',
    openKeybinds: 'Tipkovnički prečaci',
    layoutEditor: 'Editor rasporeda',
    layoutEditorTitle: 'Editor rasporeda — Cmd/Ctrl+klik vraća raspored',
    minimize: 'Minimiziraj',
    maximize: 'Maksimiziraj',
    closeWindow: 'Zatvori'
  },
  keybinds: {
    title: 'Prečice na tastaturi',
    subtitle: open => `Kliknite prečicu da je ponovo povežete · ${open} ponovo otvara ovaj panel.`,
    search: 'Pretraži prečice…',
    rebind: 'Ponovo poveži',
    reset: 'Vrati na podrazumijevano',
    resetAll: 'Resetuj sve',
    pressKey: 'Pritisnite tipku…',
    set: 'postavi',
    conflictWith: label => `Takođe povezano sa „${label}”`,
    categories: {
      composer: 'Kompozitor',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Prikaz'
    },
    actions: {
      'keybinds.openPanel': 'Otvori prečice na tastaturi',
      'nav.commandPalette': 'Otvori paletu naredbi',
      'nav.commandCenter': 'Otvori centar naredbi',
      'nav.settings': 'Otvori postavke',
      'nav.profiles': 'Otvori profile',
      'nav.skills': 'Otvori vještine',
      'nav.messaging': 'Otvori poruke',
      'nav.artifacts': 'Otvori artefakte',
      'nav.cron': 'Otvori zakazane poslove',
      'nav.agents': 'Otvori agente',
      'session.new': 'Nova sesija',
      'session.newTab': 'Nova kartica sesije',
      'session.newWindow': 'Novi prozor',
      'session.next': 'Sljedeća sesija',
      'session.prev': 'Prethodna sesija',
      'session.slot.1': 'Prebaci na nedavnu sesiju 1',
      'session.slot.2': 'Prebaci na nedavnu sesiju 2',
      'session.slot.3': 'Prebaci na nedavnu sesiju 3',
      'session.slot.4': 'Prebaci na nedavnu sesiju 4',
      'session.slot.5': 'Prebaci na nedavnu sesiju 5',
      'session.slot.6': 'Prebaci na nedavnu sesiju 6',
      'session.slot.7': 'Prebaci na nedavnu sesiju 7',
      'session.slot.8': 'Prebaci na nedavnu sesiju 8',
      'session.slot.9': 'Prebaci na nedavnu sesiju 9',
      'session.focusSearch': 'Pretraži sesije',
      'session.togglePin': 'Zakači / otkači trenutnu sesiju',
      'workspace.newWorktree': 'Novo stablo rada',
      'composer.focus': 'Fokusiraj kompozitor',
      'composer.modelPicker': 'Otvori odabir modela',
      'composer.voice': 'Pokreni / zaustavi glasovni razgovor',
      'view.toggleSidebar': 'Prikaži / sakrij bočnu traku sesija',
      'view.toggleRightSidebar': 'Prikaži / sakrij preglednik datoteka',
      'view.toggleReview': 'Prikaži / sakrij panel pregleda',
      'view.showFiles': 'Prikaži preglednik datoteka',
      'view.showTerminal': 'Preklopi terminal',
      'view.newTerminal': 'Novi terminal',
      'view.nextTerminal': 'Sljedeći terminal',
      'view.prevTerminal': 'Prethodni terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Pošalji odabir terminala kompozitoru',
      'view.closeTab': 'Zatvori karticu',
      'view.reopenTab': 'Ponovo otvori zatvorenu karticu',
      'view.flipPanes': 'Zamijeni strane bočne trake',
      'appearance.toggleMode': 'Preklopi svijetlo / tamno',
      'profile.default': 'Prebaci na zadani profil',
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
      'profile.next': 'Sljedeći profil',
      'profile.prev': 'Prethodni profil',
      'profile.toggleAll': 'Prebaci prikaz svih profila',
      'profile.create': 'Kreiraj profil',
      'composer.send': 'Pošalji poruku',
      'composer.newline': 'Ubaci novi red',
      'composer.steer': 'Usmjeri tekući potez',
      'composer.queue': 'Stavi poruku u red',
      'composer.sendQueued': 'Pošalji sljedeći u redu',
      'composer.mention': 'Referenciraj datoteke, mape, URL-ove',
      'composer.slash': 'Paleta naredbi (slash)',
      'composer.help': 'Brza pomoć',
      'composer.history': 'Ciklus prikaza / povijest',
      'composer.cancel': 'Zatvori prikaz · prekini izvođenje'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Odaberi jezik sučelja desktopa.',
    saving: 'Čuvam jezik…',
    saveError: 'Ažuriranje jezika nije uspjelo',
    switchTo: 'Promijeni jezik',
    searchPlaceholder: 'Traži jezike…',
    noResults: 'Jezici nisu pronađeni'
  },
  settings: {
    closeSettings: 'Zatvori postavke',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Vrati na zadano',
    resetConfirm: 'Vratiti sve postavke na OpenAmer zadano?',
    exportFailed: 'Izvoz nije uspio',
    resetFailed: 'Vraćanje nije uspjelo',
    nav: {
      providers: 'Davatelji',
      providerAccounts: 'Računi',
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Prilagođeni Endpointi',
      gateway: 'Prolaz',
      apiKeys: 'Alati i Ključevi',
      keybinds: 'Tipkovnički Prečaci',
      keysTools: 'Alati',
      keysSettings: 'Postavke',
      mcp: 'MCP',
      archivedChats: 'Arhivirani Chatovi',
      about: 'O aplikaciji',
      billing: 'Naplate',
      notifications: 'Obavještenja',
      plugins: 'Dodaci',
      groups: {
        chat: 'Chat i odgovori',
        connect: 'Pristup i ključevi',
        behavior: 'Ponašanje',
        surface: 'Interfejs',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jezik',
        pet: 'Pratilac',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Glavni model',
        fallback: 'Rezervni modeli',
        auxiliary: 'Pomoćni modeli',
        subagents: 'Podagenti',
        moa: 'Mješavina agenata'
      }
    },
    plugins: {
      title: 'Desktop dodatci',
      blurb:
        'UI proširenja učitana u ovu aplikaciju — pakirana sa izradom ili postavljena u mapu desktop-plugins (uključujući one koje piše OpenAmer). Onemogućavanje otklanja dodatak uživo i ostaje nakon ponovnog pokretanja.',
      count: n => `${n} instaliran`,
      openFolder: 'Otvori mapu dodataka',
      rescan: 'Ponovo skeniraj',
      reveal: 'Prikaži u menadžeru datoteka',
      enable: 'Omogući',
      disable: 'Onemogući',
      failed: 'neuspjelo',
      empty: 'Nema instaliranih dodataka za radnu površinu.',
      kinds: {
        bundled: 'uključeno',
        disk: 'na disku',
        runtime: 'izvođenje'
      },
      manage: 'Upravljanje dodacima agenta'
    },
    notifications: {
      title: 'Obavijesti',
      intro:
        'Sistemski obavijesti radne površine, odvojeni od unutarnjih poruka. Postavke su lokalne za uređaj — svaki računar čuva svoje.',
      enableAll: 'Omogući obavijesti',
      enableAllDesc: 'Glavni prekidač. Isključite da utišite sve obavijesti ispod.',
      focusedHint: 'Obavijesti o završetku se pokreću samo kada je OpenAmer u pozadini.',
      kinds: {
        approval: {
          label: 'Potrebno odobrenje',
          description: 'Naredba čeka na vaše odobrenje ili odbijanje.'
        },
        input: {
          label: 'Potreban unos',
          description: 'OpenAmer je postavio pitanje ili traži lozinku ili tajnu.'
        },
        turnDone: {
          label: 'Odgovor spreman',
          description: 'Runda je završila dok je OpenAmer bio u pozadini.'
        },
        turnError: {
          label: 'Runda neuspjela',
          description: 'Runda je završila s greškom.'
        },
        backgroundDone: {
          label: 'Zadatak u pozadini završen',
          description: 'Naredba terminala u pozadini je dovršena.'
        },
        credits: {
          label: 'Obavijesti kredita',
          description: 'Pristup kreditu je pauziran ili obnoven.'
        }
      },
      test: 'Pošalji testnu notifikaciju',
      testTitle: 'OpenAmer',
      testBody: 'Notifikacije rade.',
      testSent:
        'Test poslat. Ako se ne pojavi, provjerite dozvole za notifikacije operativnog sistema i režim Fokus/Ne smetaj.',
      testUnsupported: 'Ovaj sistem ne podržava izvorne notifikacije.',
      completionSoundTitle: 'Zvuk završetka',
      completionSoundDesc: 'Svira se kada agent završi potez. Odaberite predpostavku i pregledajte je ovdje.',
      completionSoundPreview: 'Pregled'
    },
    sections: {
      model: 'Model',
      chat: 'Razgovor',
      appearance: 'Izgled',
      workspace: 'Radni prostor',
      safety: 'Sigurnost',
      memory: 'Memorija i Kontekst',
      voice: 'Glas',
      advanced: 'Napredno'
    },
    searchPlaceholder: {
      about: 'O OpenAmer Desktopu',
      config: 'Pretraži postavke...',
      gateway: 'Veza sa gatewayom...',
      keys: 'Pretraži API ključeve...',
      mcp: 'Pretraži MCP servere...',
      sessions: 'Pretraži arhivirane sesije...'
    },
    modeOptions: {
      light: {
        label: 'Svijetlo',
        description: 'Svijetle površine'
      },
      dark: {
        label: 'Tamno',
        description: 'Prostor s manje odsjaja'
      },
      system: {
        label: 'Sistem',
        description: 'Slijedi izgled sustava'
      }
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ovo su postavke prikaza samo za desktop. Način rada kontrolira svjetlinu; tema kontrolira paletu akcenta i stil chata.',
      colorMode: 'Način Boja',
      colorModeDesc: 'Odaberi fiksni način ili pusti OpenAmer da slijedi postavke sustava.',
      toolViewTitle: 'Prikaz Poziva Alata',
      toolViewDesc: 'Proizvod sakriva neobrađene podatke alata; Tehnički prikazuje cijeli ulaz/izlaz.',
      uiScaleTitle: 'Razmjera Sučelja',
      uiScaleDesc: (percent: number) =>
        `Razmjerava tekst i kontrole u cijeloj aplikaciji. Cmd/Ctrl s +, - i 0 također radi. Trenutno: ${percent}%.`,
      translucencyTitle: 'Prozirnost Prozora',
      translucencyDesc: 'Vidi svoj desktop kroz cijeli prozor. Samo macOS i Windows.',
      backdropTitle: 'Pozadina Chata',
      backdropDesc: 'Blijeda slika kipa iza razgovora.',
      embedsTitle: 'Ugrađeni Sadržaj',
      embedsDesc:
        'Pregledi se učitavaju sa stranica trećih strana (YouTube, X, …). Pitaj prikazuje mjestodržač dok svaki ne odobriš; Uvijek ih učitava automatski; Isključeno zadržava puke poveznice.',
      embedsAsk: 'Pitaj',
      embedsAlways: 'Uvijek',
      embedsOff: 'Isključeno',
      embedsReset: (count: number) => `Ponovno postavi ${count} dozvoljeno ${count === 1 ? 'usluga' : 'usluge'}`,
      product: 'Proizvod',
      productDesc: 'Prijateljska aktivnost alata sa sažetim sažecima.',
      technical: 'Tehnički',
      technicalDesc: 'Uključuje neobrađene argumente/rezultate i detalje niske razine.',
      themeTitle: 'Tema',
      themeDesc: 'Samo palete desktopa. Odabrani način primjenjuje se preko.',
      themeProfileNote: profile => `Spremljeno za profil ${profile} — svaki profil čuva svoju temu.`,
      installTitle: 'Instaliraj iz VS Codea',
      installDesc:
        'Zalijepi ID proširenja s Marketplacea (npr. dracula-theme.theme-dracula) da pretvoriš njegovu temu boja u desktop paletu.',
      installPlaceholder: 'izdavač.ekstenzija',
      installButton: 'Instaliraj',
      installing: 'Instaliram…',
      installError: 'Ta tema se nije mogla instalirati.',
      installed: name => `„${name}" instalirano.`,
      removeTheme: 'Ukloni temu',
      importedBadge: 'Uvezeno',
      pet: {
        title: 'Ljubimac',
        intro:
          'Udomite animiranog petdex maskotu koji pluta iznad aplikacije i reaguje na to što radi OpenAmer — trči dok se alati izvršavaju, slavi pri uspjehu, tuži se pri greškama.',
        restartHint:
          'Ljubimci zahtijevaju brz ponovni pokret — pokrenuta aplikacija je započela prije nego je ova funkcija dodana. Zatvorite i ponovo otvorite OpenAmer, a zatim se vratite ovdje.',
        on: 'Uključen',
        off: 'Isključen',
        scaleTitle: 'Veličina',
        scaleDesc: 'Promijenite veličinu plivajućeg maskota. Važi odmah svuda.',
        roamTitle: 'Šetaj',
        roamDesc: 'Dopusti ljubimcu da šeta prozorom kada je mirovan.',
        chooseTitle: 'Odaberite ljubimca',
        chooseDesc: 'Odabir instalira (ako treba) i aktivira.',
        searchPlaceholder: 'Pretraži ljubimce…',
        unreachable: 'Ne mogu doći do galerije petdexa. Provjerite vezu i ponovo otvorite stranicu.',
        noMatch: query => `Nema ljubimaca koji odgovaraju "${query}".`,
        installedTag: 'instaliran',
        generatedTag: 'Generisan',
        countCapped: (cap, total) => `Prikazano ${cap} od ${total} — unesite tekst da suzite.`,
        count: n => `${n} ${n === 1 ? 'ljubimac' : 'ljubimci'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Obriši ${name}`,
        deleteTitle: name => `Obriši ${name}?`,
        deleteBody: 'Ovo trajno briše ljubimca — ne može se ponovo instalirati.',
        deleteConfirm: 'Obriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj ljubimca',
        renamePlaceholder: 'Dajte ime svom ljubimcu',
        renameSave: 'Sačuvaj',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Nije moguće usvojiti ${slug}`,
        uninstallFailed: slug => `Nije moguće deinstalirati ${slug}`,
        renameFailed: slug => `Nije moguće preimenovati ${slug}`,
        exportFailed: slug => `Izvoz nije uspio ${slug}`,
        noneAvailable: 'Nema ljubimaca za uključivanje sada.',
        turnOnFailed: 'Nije moguće uključiti ljubimca.',
        turnOffFailed: 'Nije moguće isključiti ljubimca.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon zelena na crnoj — matrix terminal',
        ember: 'Topla karmina i bronza — vibes kovačnice',
        midnight: 'Duboka plavo-ljubičasta sa hladnim akcentima',
        mono: 'Čista sivo-scala — minimalno i usredotočeno',
        openamer: 'Staklene neutralne boje s plavim OpenAmer akcentima',
        'openamer-2026': 'Neutralne sive, gotovo crne akcije, pill composer — standard za 2026.',
        slate: 'Hladna slate plava — usredotočena developerska tema',
        'openamer-2027': 'Višeslojno papirno platno, tamno kao obsidijan, jedan plavi signal — standard 2027.'
      },
      themeSearchPlaceholder: 'Pretražite svoje teme ili VS Code Marketplace…',
      themeMarketplaceTag: 'Sa VS Code Marketplacea'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer radna površina',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Verzija nedostupna',
      updates: 'Ažuriranja',
      checkNow: 'Provjeri sada',
      checking: 'Proveravam…',
      seeWhatsNew: 'Vidi što je novo',
      updateNow: 'Ažuriraj sada',
      releaseNotes: 'Napomene o izdanju',
      onLatest: 'Na najnovijoj si verziji.',
      installing: 'Ažuriranje se trenutno instalira.',
      cantUpdate: 'Ovaj build se ne može ažurirati iz aplikacije.',
      cantReach: 'Nismo mogli doseći server ažuriranja.',
      tapCheck: 'Dodirni "Provjeri sada" za pretragu ažuriranja.',
      updateReady: count =>
        `Nova nadogradnja je spremna (${count} ${count === 1 ? 'promjena' : 'promjene'} uključena).`,
      lastChecked: age => `Zadnja provjera ${age}`,
      justNowSuffix: ' · upravo sada',
      automaticUpdates: 'Automatska ažuriranja',
      automaticUpdatesDesc: 'OpenAmer automatski provjerava ažuriranja u pozadini i obavještava kad je jedno spremno.',
      branchCommit: (branch, commit) => `Grana ${branch} · Komit ${commit}`,
      never: 'nikad',
      justNow: 'upravo sada',
      minAgo: count => `prije ${count} min`,
      hoursAgo: count => `prije ${count} sati`,
      daysAgo: count => `prije ${count} dana`
    },
    config: {
      none: 'Nijedan',
      noneParen: '(nema)',
      builtinOnly: 'Samo ugrađeno',
      notSet: 'Nije postavljeno',
      commaSeparated: 'Vrijednosti odvojene zarezom',
      loading: 'Učitavanje OpenAmer konfiguracije...',
      emptyTitle: 'Nema šta konfigurirati',
      emptyDesc: 'Ovaj odjeljak nema podešivih postavki.',
      failedLoad: 'Učitavanje postavki nije uspjelo',
      autosaveFailed: 'Automatsko spremanje nije uspjelo',
      imported: 'Konfiguracija uvezena',
      invalidJson: 'Nevažeći JSON konfiguracije',
      keepAwakeTitle: 'Drži računar budnim',
      keepAwakeDesc: 'Spriječi spavanje da bi dugi/preko noći poslovi nastavili. Ekran se može prigušiti.'
    },
    credentials: {
      pasteKey: 'Ljepi ključ',
      pasteLabelKey: label => `Ljepi ${label} ključ`,
      optional: 'Opcionalno',
      enterValueFirst: 'Prvo unesite vrijednost.',
      couldNotSave: 'Nije moguće sačuvati vjerodajnicu.',
      remove: 'Ukloni',
      getKey: 'Dobij ključ',
      saving: 'Spremanje'
    },
    envActions: {
      actionsFor: label => `Akcije za ${label}`,
      credentialActions: 'Akcije vjerodajnica',
      manageInKeys: 'Upravljaj u API ključevima',
      docs: 'Dokumentacija',
      hideValue: 'Sakrij vrijednost',
      revealValue: 'Prikaži vrijednost',
      replace: 'Zamijeni',
      set: 'Postavi',
      clear: 'Očisti'
    },
    gateway: {
      loading: 'Učitavanje postavki gatewaya...',
      unavailableTitle: 'Postavke gatewaya nedostupne',
      unavailableDesc: 'Desktop IPC most ne izlaže postavke gatewaya.',
      title: 'Veza gatewaya',
      envOverride: 'Prekid okruženja',
      intro:
        'OpenAmer Desktop podrazumijevano pokreće vlastiti lokalni gateway. Koristite udaljeni gateway kada želite da ova aplikacija kontroliše već pokrenuti OpenAmer backend na drugoj mašini ili iza pouzdanog proxyja. Odaberite profil ispod da mu dodelite vlastiti udaljeni host.',
      appliesTo: 'Primjenjuje se na',
      allProfiles: 'Svi profili',
      defaultConnection: 'Podrazumijevana veza za svaki profil koji nema vlastiti prekid.',
      profileConnection: profile =>
        `Veza korištena samo kada je “${profile}” aktivan profil. Izaberite Koristi podrazumijevani gateway da uklonite njegov prekid.`,
      envOverrideTitle: 'Varijable okruženja kontrolišu ovu desktop sesiju.',
      envOverrideDesc:
        'Uklonite OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN da biste koristili sačuvanu postavku ispod.',
      modeTitle: 'Način veze',
      localTitle: 'Lokalni gateway',
      localDesc: 'Pokrenite privatni OpenAmer backend na localhostu. Podrazumijevano, radi offline.',
      inheritTitle: 'Koristite podrazumijevani gateway',
      inheritDesc: 'Uklonite zamjenu ovog profila i koristite podrazumijevanu vezu.',
      remoteTitle: 'Udaljeni gateway',
      remoteDesc: 'Povežite ovaj desktop shell sa udaljenim OpenAmer backendom.',
      remoteAuthHint:
        'Hostovani gateway-i koriste OAuth ili korisničko ime i lozinku; samohostovani mogu koristiti sesijski token.',
      cloudTitle: 'OpenAmer oblak',
      cloudDesc: 'Prijavite se jednom na OpenAmer Cloud i izaberite agente — bez URL-a.',
      cloudSignInTitle: 'OpenAmer oblak',
      cloudSignIn: 'Prijavite se na OpenAmer Cloud',
      cloudSignedIn: 'Prijavljeni ste na OpenAmer Cloud',
      cloudNeedsSignIn: 'Prijavite se na OpenAmer Cloud da biste pronašli agente na svom nalogu.',
      cloudSignedInDesc: 'Prijavljeni ste. Odaberite agenta ispod; sesija se automatski osvježava.',
      cloudAgentsTitle: 'Vaši agenti',
      cloudOrgPickerTitle: 'Odaberite organizaciju',
      cloudOrgSelect: 'Odaberi',
      cloudOrgChange: 'Promijenite org',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudLoadingAgents: 'Učitavanje vaših agenata…',
      cloudNoAgents: {
        before: 'Nema pronađenih agenata na ovom nalogu. Kreirajte jedan u ',
        linkText: 'portal OpenAmer',
        after: ', zatim osvježite.'
      },
      cloudRefresh: 'Osvježi',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezivanje…',
      cloudDiscoverFailed: 'Nije moguće učitati vaše OpenAmer Cloud agente',
      cloudConnectFailed: 'Nije moguće povezati se s tim agentom',
      cloudSignInFailed: 'Prijava na OpenAmer Cloud nije uspjela',
      cloudSignedOutTitle: 'Odjavljeni ste s OpenAmer Cloud',
      cloudSignedOutMessage: 'Obrisana je OpenAmer Cloud sesija.',
      cloudConnectedTitle: 'Povezano',
      cloudConnectedPill: 'Povezano',
      cloudConnectedTo: name => `Povezano na ${name}.`,
      cloudAgentProvisioning: 'Provizioniranje…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Udaljena URL',
      remoteUrlDesc: 'Osnovna URL za udaljeni backend nadzorne ploče. Podržani su prefiksi putanja, npr. /openamer.',
      probing: 'Provjera načina autentifikacije ovog gatewaya…',
      probeError:
        'Još nije moguće doći do ovog gatewaya. Provjerite URL — metoda autentifikacije će se pojaviti kada odgovori.',
      signedIn: 'Prijavljeni ste',
      signIn: 'Prijavite se',
      signOut: 'Odjavite se',
      signInWith: provider => `Prijavite se sa ${provider}`,
      authTitle: 'Autentifikacija',
      authSignedInPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavljeni ste; sesija se automatski osvježava.',
      authSignedInOauth: 'Ovaj gateway koristi OAuth. Prijavljeni ste; sesija se automatski osvježava.',
      authNeedsPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavite se da biste ovlastili ovu desktop aplikaciju.',
      authNeedsOauth: provider =>
        `Ovaj gateway koristi OAuth. Prijavite se sa ${provider} da biste ovlastili ovu desktop aplikaciju.`,
      tokenTitle: 'Token sesije',
      tokenDesc: 'Token sesije nadzorne ploče za REST i WebSocket. Ostavite prazno za sačuvani token.',
      existingToken: value => `Postojeći token ${value}`,
      savedToken: 'sačuvano',
      pasteSessionToken: 'Nalijepite token sesije',
      testRemote: 'Testiraj udaljeni',
      saveForRestart: 'Sačuvaj za sljedeći restart',
      saveAndReconnect: 'Sačuvaj i ponovo poveži',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Prikaži desktop.log u upravljaču datoteka — korisno ako gateway ne krene.',
      openLogs: 'Otvori logove',
      incompleteTitle: 'Udaljeni gateway nedovršen',
      incompleteSignIn: 'Unesite udaljeni URL i prijavite se prije prebacivanja na udaljeni.',
      incompleteToken: 'Unesite udaljeni URL i token sesije prije prebacivanja na udaljeni.',
      incompleteSignInTest: 'Unesite udaljeni URL i prijavite se prije testiranja.',
      incompleteTokenTest: 'Unesite udaljeni URL i token sesije prije testiranja.',
      enterUrlFirst: 'Prvo unesite udaljeni URL.',
      restartingTitle: 'Ponovno pokretanje veze gatewaya',
      savedTitle: 'Postavke gatewaya sačuvane',
      restartingMessage: 'OpenAmer Desktop će se ponovo povezati koristeći sačuvane postavke — ljuska ostaje otvorena.',
      savedMessage: 'Sačuvano za sljedeći restart.',
      connectedTo: (baseUrl, version) => `Povezano sa ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Udaljeni gateway dostupan',
      signedOutTitle: 'Odjavljeni',
      signedOutMessage: 'Očišćena sesija udaljenog gatewaya.',
      failedLoad: 'Učitavanje postavki gatewaya nije uspjelo.',
      signInFailed: 'Prijava neuspješna',
      signOutFailed: 'Odjava neuspješna',
      testFailed: 'Test udaljenog gatewaya neuspješan',
      applyFailed: 'Ne mogu primijeniti postavke gatewaya',
      saveFailed: 'Ne mogu sačuvati postavke gatewaya',
      sshTitle: 'Poveži se putem SSH',
      sshDesc:
        'OpenAmer se pokreće na udaljenom putem SSH-a i tunelira ovdje — nema šta pokretati. Potreban je SSH pristup ključem.',
      sshTrustHint: 'Prvi ključ hosta se povjerava i zaključava; kasnije promjene ne uspijevaju.',
      sshHostTitle: 'Domaćin',
      sshHostDesc: 'korisnik@host, ili alias Host-a iz ~/.ssh/config.',
      sshHostPick: 'Odaberite host…',
      sshHostPickTitle: 'Domaćin',
      sshHostPickDesc: 'Alias Host-a iz ~/.ssh/config, ili Custom za unos.',
      sshHostCustom: 'Prilagođeno (unesite ručno)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili vaš trenutni korisnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Luka',
      sshPortDesc: 'Prazno = 22 ili port iz ~/.ssh/config.',
      sshKeyTitle: 'Datoteka identiteta',
      sshKeyDesc: 'Putanja privatnog ključa. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Putanja OpenAmer (opcionalno)',
      sshOpenAmerPathDesc: 'Puna putanja do udaljenog binarnog openamer. Prazno = automatsko otkrivanje.',
      sshOpenAmerPathPlaceholder: 'automatsko otkrivanje',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži se',
      sshButtonsHint: 'Spremanje se primjenjuje pri sljedećem pokretanju. Poveži se ponovno sada.',
      sshReachable: (host, platform) => `Dostupno: ${host} (${platform}) — OpenAmer pronađen`,
      sshIncompleteHost: 'Unesite SSH host prije povezivanja.',
      sshErrUnreachable: 'Nije moguće doći do tog hosta putem SSH. Provjerite host, port i mrežu.',
      sshErrAuth:
        'SSH autentifikacija nije uspjela. Učitajte svoj ključ u ssh-agent (ssh-add) ili postavite IdentityFile u ~/.ssh/config — OpenAmer pokreće ssh neinteraktivno.',
      sshErrHostKey:
        'Ključ hosta se PROMIJENIO od zadnje veze. Provjerite je li to očekivano, zatim pokrenite ssh-keygen -R <host> i povežite se ponovno.',
      sshErrNotInstalled:
        'OpenAmer nije instaliran na udaljenom hostu. Instalirajte ga tamo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavite putanju OpenAmer.',
      sshErrPlatform:
        'Nepodržana udaljena platforma. OpenAmer Desktop SSH način podržava Linux, macOS i Windows udaljene hostove.',
      sshErrTimeout: 'SSH veza je istekla. Host može biti nedostupan ili u stanju mirovanja.',
      sshErrUpdateRequired: 'Ažurirajte OpenAmer na udaljenom hostu prije povezivanja putem Desktop SSH.',
      sshErrUnknown: 'SSH veza nije uspjela.'
    },
    keys: {
      loading: 'Učitavanje API ključeva i vjerodajnica...',
      failedLoad: 'Učitavanje API ključeva nije uspjelo',
      empty: 'Ništa nije konfigurirano u ovoj kategoriji još.'
    },
    mcp: {
      loading: 'Učitavanje MCP servera...',
      failedLoad: 'Učitavanje MCP konfiguracije nije uspjelo',
      nameRequiredTitle: 'Naziv je obavezan',
      nameRequiredMessage: 'Dajte ovom MCP serveru ključ konfiguracije.',
      objectRequired: 'Konfiguracija servera mora biti JSON objekt',
      invalidJson: 'Nevažeći MCP JSON',
      saveFailed: 'Spremanje nije uspjelo',
      removeFailed: 'Uklanjanje nije uspjelo',
      gatewayUnavailableTitle: 'Gateway nedostupan',
      gatewayUnavailableMessage: 'Ponovno povežite gateway prije ponovnog učitavanja MCP.',
      reloadedTitle: 'MCP alati ponovo učitani',
      reloadedMessage: 'Nove šeme alata važe za nove poteze',
      reloadFailed: 'Ponovno učitavanje MCP neuspjelo',
      savedTitle: 'MCP server sačuvan',
      savedMessage: name => `${name} važi nakon ponovnog učitavanja MCP`,
      newServer: 'Novi server',
      reload: 'Ponovo učitaj MCP',
      reloading: 'Učitavanje...',
      emptyTitle: 'Nema MCP servera',
      emptyDesc: 'Dodaj stdio ili HTTP server za MCP alate',
      disabled: 'onemogućen',
      editServer: 'Uredi server',
      name: 'Naziv',
      serverJson: 'Poslužitelj JSON',
      remove: 'Ukloni',
      saveServer: 'Sačuvaj server',
      test: 'Testiraj vezu',
      testing: 'Testiranje...',
      testOk: count => `Povezano — ${count} ${count === 1 ? 'alat' : 'alati'} dostupan`,
      testFailed: 'Povezivanje neuspjelo',
      enableServer: name => `Omogući ${name}`,
      disableServer: name => `Onemogući ${name}`,
      serverEnabled: name => `${name} omogućen — važi za nove sesije`,
      serverDisabled: name => `${name} onemogućen — važi za nove sesije`,
      toggleFailed: name => `Prebacivanje ${name} neuspjelo`,
      tabServers: 'Poslužitelji',
      tabCatalog: 'Katalog',
      catalogLoading: 'Učitavanje MCP kataloga...',
      catalogLoadFailed: 'MCP katalog nije učitan',
      catalogEmpty: 'Nema dostupnih stavki kataloga.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Omogućeno',
      catalogNeedsInstall: 'Potrebna izgradnja',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Instaliranje...',
      catalogInstallStarted: name => `Instaliranje ${name}... primjenjuje se na nove sesije kada završi.`,
      catalogInstallFailed: name => `Instaliranje ${name} nije uspjelo`,
      catalogEnvPrompt: name => `${name} zahtijeva akreditive`,
      catalogEnvRequired: 'Popunite obavezne vrijednosti prije instaliranja.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogućeno`,
      statusConnecting: 'Povezivanje…',
      statusNeedsAuth: 'Potrebna autentifikacija',
      statusError: 'Greška',
      statusOff: 'Isključeno',
      allServers: 'Svi serveri',
      authenticatedTitle: 'Autentifikovano',
      authenticatedMessage: (server, count) => `${server}: ${count} alata`,
      waitingForBrowser: 'Čekanje pregledača…',
      authenticate: 'Autentifikuj se',
      unsavedConnect: 'Nesačuvano — sačuvajte mcp.json za povezivanje.',
      enableTool: tool => `Omogući ${tool}`,
      disableTool: tool => `Onemogući ${tool}`,
      noOutput: 'Nema izlaza još.'
    },
    model: {
      loading: 'Učitavanje konfiguracije modela...',
      appliesDesc: 'Primjenjuje se na nove sesije. Koristite odabir modela u kompozitoru za zamjenu aktivnog čata.',
      provider: 'Dobavljač',
      model: 'Model',
      applying: 'Primjena...',
      defaultsLabel: 'Podrazumijevano',
      reasoning: 'Razmišljanje',
      reasoningOff: 'Isključeno',
      defaultsFailed: 'Neuspjelo snimanje podrazumijevanih modela',
      auxiliaryTitle: 'Pomoćni modeli',
      resetAllToMain: 'Poništi sve na glavni',
      auxiliaryDesc:
        'Pomoćni zadaci se pokreću na glavnom modelu po podrazumijevanom. Dodijelite dedikovan model bilo kom zadatku za nadjačavanje.',
      setToMain: 'Postavi na glavni',
      change: 'Promijeni',
      autoUseMain: 'auto · koristi glavni model',
      providerDefault: '(podrazumijevano dobavljača)',
      fallbackAdd: 'Dodaj zamjenski',
      fallbackEmpty: 'Nema zamjenskih modela — koristi se podrazumijevani model osim ako ne uspije.',
      notInCatalog: 'nije na popisu modela ovog dobavljača — pozivi mogu pasti na rezervni.',
      tasks: {
        vision: {
          label: 'Vizija',
          hint: 'Analiza slike'
        },
        web_extract: {
          label: 'Web izdvajanje',
          hint: 'Sažimanje stranice'
        },
        compression: {
          label: 'Kompresija',
          hint: 'Kompresija konteksta'
        },
        skills_hub: {
          label: 'Centar vještina',
          hint: 'Pretraga vještina'
        },
        approval: {
          label: 'Odobrenje',
          hint: 'Pametno auto-odobravanje'
        },
        mcp: {
          label: 'MCP',
          hint: 'Usmjeravanje MCP alata'
        },
        title_generation: {
          label: 'Generisanje naslova',
          hint: 'Naslovi sesija'
        },
        curator: {
          label: 'Kustos',
          hint: 'Pregled korištenja vještina'
        }
      },
      moaDesc:
        'Konfiguriraj imenovane presete koji se pojavljuju kao modeli pod providerom Mixture of Agents. Agregator je aktivni model — pokreće svaki korak petlje alata, a većina troška izvršavanja naplaćuje se njegovom provideru.',
      staleAux: (count, names, provider) =>
        `${count} pomoćni ${count === 1 ? 'task' : 'zadaci'} (${names}) se još uvijek izvršava na ${provider}, a ne na vašem glavnom modelu.`,
      otherProviders: 'drugi providere',
      setDefault: 'Postavi kao zadano',
      addPreset: 'Dodaj preset',
      addReference: 'Dodaj referentni model',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Povežite račun',
      haveApiKey: 'Imate API ključ?',
      intro:
        'Prijavite se pretplatom — nema API ključa za kopiranje. OpenAmer pokreće prijavu u pregledniku za vas, ovdje u aplikaciji.',
      connected: 'Povezano',
      collapse: 'Sažmi',
      connectAnother: 'Povežite drugi davatelja',
      otherProviders: 'Ostali davatelji',
      disconnect: 'Odspojite',
      disconnectInTerminal: 'Odspojite (pokreće naredbu uklanjanja u terminalu)',
      removeConfirm: provider => `Ukloniti ${provider}?`,
      removeExternalGeneric: provider => `${provider} upravlja vlastiti CLI — uklonite ga tamo.`,
      removeKeyManaged: provider => `${provider} je konfiguriran iz API ključa. Uklonite ga iz API ključeva.`,
      removeTerminalConfirm: (provider, command) =>
        `Odspoji ${provider}? Ovo pokreće "${command}" u terminalu da očisti vjerodajnice.`,
      removeTerminalRunning: provider => `Pokrećem ${provider} odspajanje u terminalu…`,
      removedTitle: 'Račun uklonjen',
      removedMessage: provider => `${provider} je uklonjen.`,
      failedRemove: provider => `Nije moguće ukloniti ${provider}`,
      noProviderKeys: 'Nema dostupnih API ključeva pružatelja.',
      searchKeys: 'Pretraži pružatelje…',
      noKeysMatch: 'Nijedan pružatelj ne odgovara vašoj pretrazi.',
      localEndpoint: {
        title: 'Lokalni / prilagođeni endpoint',
        description:
          'Usmjerite OpenAmer na bilo koji OpenAI-kompatibilan endpoint (Zyphra, vLLM, llama.cpp, Ollama, itd.).'
      },
      loading: 'Učitavanje pružatelja...'
    },
    sessions: {
      loading: 'Učitavanje arhiviranih sesija…',
      archivedTitle: 'Arhivirane sesije',
      archivedIntro:
        'Arhivirani razgovori su sakriveni sa bočne trake, ali zadržavaju sve poruke. Ctrl/⌘-klik na razgovor na bočnoj traci da ga arhivirate.',
      emptyArchivedTitle: 'Ništa nije arhivirano',
      emptyArchivedDesc: 'Arhivirajte razgovor da biste ga sakrili ovdje.',
      unarchive: 'Vrati iz arhive',
      deletePermanently: 'Obriši trajno',
      messages: count => `${count} ${count === 1 ? 'poruka' : 'poruke'}`,
      restored: 'Vraćeno',
      deleteConfirm: title => `Trajno obrisati "${title}"? To se ne može poništiti.`,
      autoArchiveTitle: 'Automatski arhiviraj zastarele razgovore',
      autoArchiveDesc:
        'Automatski arhivirajte razgovore koje duže vrijeme niste dirali. Zakačeni razgovori se nikad ne arhiviraju, a ništa se ne briše — arhivirani razgovori samo se premještaju ovdje.',
      autoArchiveDaysLabel: 'Arhiviraj nakon',
      autoArchiveDaysUnit: 'dana neaktivnosti',
      autoArchiveFailed: 'Ne mogu ažurirati auto-arhivu',
      defaultDirTitle: 'Podrazumijevani direktorij projekta',
      defaultDirDesc:
        'Nove sesije započinju u ovom folderu, osim ako ne odaberete drugi. Ostavite nepodešeno za home direktorij.',
      defaultDirUpdated:
        'Podrazumijevani direktorij projekta ažuriran — pokrenite novi chat (Ctrl/⌘+N) da bi stupio na snagu',
      defaultsTo: label => `Podrazumijevano je ${label}.`,
      change: 'Promijeni',
      choose: 'Odaberi',
      clear: 'Očisti',
      notSet: 'Nije postavljeno',
      failedLoad: 'Ne mogu učitati arhivirane sesije',
      unarchiveFailed: 'De-arhiviranje neuspjelo',
      deleteFailed: 'Brisanje neuspjelo',
      updateDirFailed: 'Ne mogu ažurirati podrazumijevani direktorij',
      clearDirFailed: 'Ne mogu očistiti podrazumijevani direktorij'
    },
    toolsets: {
      loadingConfig: 'Učitavanje konfiguracije',
      savedTitle: 'Kredencijal sačuvan',
      savedMessage: key => `${key} ažuriran.`,
      removedTitle: 'Kredencijal uklonjen',
      removedMessage: key => `${key} uklonjen.`,
      failedSave: key => `Neuspjelo snimanje ${key}`,
      failedRemove: key => `Neuspjelo uklanjanje ${key}`,
      failedReveal: key => `Neuspjelo otkrivanje ${key}`,
      removeConfirm: key => `Ukloniti ${key} iz .env?`,
      set: 'Postavi',
      notSet: 'Nije postavljeno',
      selectedTitle: 'Dobavljač odabran',
      selectedMessage: provider => `${provider} je sada aktivan.`,
      failedSelect: provider => `Neuspjelo odabiranje ${provider}`,
      failedLoad: 'Učitavanje konfiguracije alata nije uspjelo',
      noProviderOptions: 'Ovaj skup alata nema opcije dobavljača — omogući ga i radi sa trenutnom postavkom.',
      noProviders: 'Trenutno nema dostupnih dobavljača za ovaj skup alata.',
      ready: 'Spremno',
      needsSignIn: 'Potrebna prijava',
      needsSetup: 'Potrebno postavljanje',
      openamerIncluded: 'Uključeno u OpenAmer pretplatu — prijavite se na OpenAmer Portal za aktivaciju.',
      openamerAuthNeededTitle: 'Prijavite se na OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je sačuvan, ali neće se aktivirati dok se ne prijavite na OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavite se',
      openamerAuthDoneTitle: 'OpenAmer Portal povezan',
      openamerAuthDoneMessage: 'Vaši backendovi pretplate su sada aktivni.',
      openamerAuthFailed: 'Prijava na OpenAmer Portal nije završena',
      noApiKeyRequired: 'API ključ nije potreban.',
      postSetupHint: step =>
        `Ovaj backend zahtijeva jedinstvenu instalaciju (${step}). Pokreće se na ovom uređaju — može potrajati nekoliko minuta.`,
      postSetupInstalledHint: 'Instalirano. Ponovo pokrenite postavljanje samo ako je nešto pokvareno.',
      postSetupRun: 'Pokreni postavljanje',
      postSetupRerun: 'Ponovo pokreni postavljanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Instaliranje…',
      postSetupStarting: 'Počinje…',
      postSetupCompleteTitle: 'Postavljanje završeno',
      postSetupCompleteMessage: step => `${step} instaliran.`,
      postSetupErrorTitle: 'Postavljanje završeno s greškama',
      postSetupErrorMessage: step => `Provjerite ${step} dnevnik.`,
      postSetupFailed: step => `Neuspjelo pokretanje ${step} postavljanja`,
      webSearchActive: backend => `Pretraga: ${backend}`,
      webExtractActive: backend => `Ekstrakcija: ${backend}`,
      webCapabilityUnset: 'nije postavljeno',
      webUseForSearch: 'Koristi za pretragu',
      webUseForExtract: 'Koristi za ekstrakciju',
      webUsedForSearch: 'Backend za pretragu',
      webUsedForExtract: 'Backend za ekstrakciju',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada obrađuje web ${capability}.`,
      failedSelectCapability: provider => `Neuspjelo postavljanje ${provider}`,
      loadingModels: 'Učitavanje kataloga modela...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeli'}`,
      modelInUse: 'U upotrebi',
      modelDefault: 'podrazumijevano',
      modelInactiveHint: 'Prvo odaberite ovaj backend za promjenu modela.',
      modelSelectedTitle: 'Model odabran',
      modelSelectedMessage: model => `${model} vrijedi za nove sesije.`,
      failedSelectModel: model => `Neuspjelo odabiranje ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend za izvršavanje',
        loading: 'Provjera izvršnih backendova…',
        failedLoad: 'Ne mogu učitati terminalne backendove',
        ready: 'Spreman',
        needsSetup: 'Potrebno postavljanje',
        unavailable: 'Nedostupan',
        inUse: 'U upotrebi',
        selectedTitle: 'Backend odabran',
        selectedMessage: backend => `Terminal naredbe sada se izvršavaju putem ${backend}. Važi za nove sesije.`,
        failedSelect: backend => `Neuspjelo odabiranje ${backend}`,
        needsSetupHint: 'Možete odabrati ovaj backend sada — naredbe neće uspjeti dok se postavljanje ne završi.'
      }
    },
    customEndpoints: {
      title: 'Prilagođene krajnje tačke',
      delete: 'Obriši krajnju tačku',
      emptyTitle: 'Nema prilagođenih krajnjih tačaka',
      emptyDesc: 'Dodaj OpenAI-kompatibilnu krajnju tačku ispod.',
      providerId: 'ID provajdera',
      endpointUrl: 'URL endpointa',
      defaultModel: 'Zadani model',
      apiKey: 'API ključ',
      useForNewChats: 'Koristi za nove razgovore',
      discover: 'Otkrij modele',
      newEndpoint: 'Novi endpoint'
    },
    computerUse: {
      checking: 'Provjera statusa Computer Use…',
      installHint: 'Instaliraj cua-driver backend ispod da bi upravljao ovim računalom.',
      screenRecording: 'Snimanje ekrana',
      driverHealth: 'Zdravlje drajvera',
      ready: 'Computer Use je spreman. Zamoli agenta da snimi aplikaciju i klikne okolo.'
    },
    uninstall: {
      dangerZone: 'Opasna zona',
      confirm: 'Potvrdi deinstalaciju',
      action: 'Deinstaliraj OpenAmer',
      guiTitle: 'Deinstaliraj samo Chat GUI',
      guiDesc: 'Ukloni ovu desktop aplikaciju. OpenAmer agent, tvoja konfiguracija i razgovori ostaju.',
      guiConsequence: 'desktop Chat GUI (ova aplikacija i njezini podaci)',
      liteTitle: 'Deinstaliraj GUI + agenta, zadrži moje podatke',
      liteDesc:
        'Ukloni aplikaciju i OpenAmer agenta, ali zadrži konfiguraciju, razgovore i tajne za buduću reinstalaciju.',
      liteConsequence: 'Chat GUI i OpenAmer agent (konfiguracija, razgovori i tajne se zadržavaju)',
      fullTitle: 'Deinstaliraj sve',
      fullDesc:
        'Ukloni aplikaciju, agenta i sve korisničke podatke - konfiguraciju, razgovore, zakazane poslove, tajne, logove.',
      fullConsequence: 'SVE - Chat GUI, OpenAmer agent i sva tvoja konfiguracija, razgovori, tajne i logovi'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag automatskog punjenja',
      reloadTo: 'Dopuni do',
      reloadToAria: 'Iznos automatske dopune',
      turnOffQuestion: 'Isključiti automatsku dopunu?',
      turnOff: 'Isključi',
      disable: 'Onemogući',
      openVerification: 'Otvori stranicu za verifikaciju',
      dismiss: 'Odbaci',
      waiting: 'Čekanje na link za verifikaciju…',
      verifyToContinue: 'Verifikujte se za nastavak',
      openPortal: 'Otvori portal',
      currentPlan: 'Trenutni plan',
      scheduled: 'Zakazano',
      downgrade: 'Sniži plan',
      backToBilling: 'Nazad na naplatu',
      plans: 'Planovi',
      noPlans: 'Trenutno nema dostupnih planova za promjenu.',
      tryAgain: 'Pokušaj ponovo'
    },
    memoryProvider: {
      loadFailed: error => `Učitavanje postavki pružaoca memorije nije uspjelo: ${error}`,
      retry: 'Pokušaj ponovo',
      loading: 'Učitavanje postavki pružaoca memorije...',
      settingsTitle: label => `Postavke ${label}`,
      pillSet: label => `${label} postavljeno`,
      pillUnset: label => `${label} nije postavljeno`,
      fullConfig: 'Puna konfiguracija…'
    }
  },
  skills: {
    tabSkills: 'Vještine',
    tabToolsets: 'Alati',
    tabMcp: 'MCP',
    tabHub: 'Pregledaj Hub',
    all: 'Sve',
    searchSkills: 'Pretraži vještine...',
    searchToolsets: 'Pretraži alate...',
    refresh: 'Osveži vještine',
    refreshing: 'Osvežavanje vještina',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nema pronađenih vještina',
    noSkillsDesc: 'Pokušajte širu pretragu ili drugu kategoriju.',
    noToolsetsTitle: 'Nema pronađenih skupova alata',
    noToolsetsDesc: 'Pokušajte širi upit pretrage.',
    noDescription: 'Nema opisa.',
    configured: 'Konfigurisano',
    needsKeys: 'Potrebni ključevi',
    visionModelHint:
      'Vizija koristi vašu pomoćnu konfiguraciju modela — model sposoban za slike se bira tamo, ne po davatelju ovdje.',
    visionModelLink: 'Odaberite vizijski model u Postavkama → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} skupova alata omogućenih`,
    configureToolset: label => `Konfigurirajte ${label}`,
    toggleToolset: label => `Prebaci ${label} skup alata`,
    skillsLoadFailed: 'Vještine nisu učitane',
    toolsetsRefreshFailed: 'Skupovi alata nisu osveženi',
    skillEnabled: 'Vještina omogućenа',
    skillDisabled: 'Vještina onemogućena',
    toolsetEnabled: 'Skup alata omogućen',
    toolsetDisabled: 'Skup alata onemogućen',
    appliesToNewSessions: name => `${name} primjenjuje se na nove sesije.`,
    failedToUpdate: name => `Ažuriranje ${name} nije uspjelo`,
    sortMostUsed: 'Najkorištenije',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najkorištenije',
    sortLeastUsedAsc: '↑ Najmanje korištenе',
    enableAll: 'Omogući sve',
    disableAll: 'Onemogući sve',
    disableUnused: 'Onemogući nekoristene',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'stavka' : 'stavke'} za nove sesije.`,
    bulkNoChange: 'Nema što mijenjati.',
    usageCount: count => `korišten ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Ugrađeno',
      hub: 'Centar'
    },
    emptyNoneFound: noun => `Nema ${noun}`,
    emptyNothingMatches: query => `Ništa ne odgovara „${query}”.`,
    emptyNoneAvailable: noun => `Još nema ${noun}.`,
    changesApplyNewSessions: 'Promjene važe za nove sesije.',
    skillUpdated: 'Vještina ažurirana',
    edit: 'Uredi',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Vještina arhivirana',
    skillArchivedMessage: 'Moguće vratiti putem openamer curator restore.',
    hub: {
      searchPlaceholder: 'Pretraži hub vještina',
      search: 'Pretraži',
      searching: 'Pretraga...',
      connectingHubs: 'Povezivanje s hubovima vještina...',
      connectedHubs: 'Povezani hubovi:',
      featured: 'Istaknute vještine',
      landingHint:
        'Pretraži hub da pregledaš instalabilne vještine iz zvaničnog indeksa, GitHuba i zajedničkih izvora.',
      noResults: 'Nema pronađenih podudarajućih vještina u hubu.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultati'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vrijeme isteklo: ${sources}`,
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Instaliranje...',
      uninstall: 'Deinstaliraj',
      uninstalling: 'Deinstaliranje...',
      updateAll: 'Ažuriranje instalirano',
      updating: 'Ažuriranje...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Skeniranje...',
      close: 'Zatvori',
      files: 'Datoteke',
      noReadme: 'Ova vještina nema pregled SKILL.md.',
      trust: {
        builtin: 'ugrađen',
        trusted: 'pouzdan',
        community: 'zajednica'
      },
      verdictSafe: 'Sigurno',
      verdictCaution: 'Oprez',
      verdictDangerous: 'Opasno',
      policyAllow: 'Instalacija dozvoljena',
      policyAsk: 'Pregledajte prije instalacije',
      policyBlock: 'Instalacija blokirana politikom',
      findings: count => `${count} ${count === 1 ? 'nalaz' : 'nalazi'}`,
      noFindings: 'Nema sigurnosnih nalaza.',
      installStarted: name => `Instaliranje ${name}...`,
      uninstallStarted: name => `Deinstaliranje ${name}...`,
      updateStarted: 'Ažuriranje instaliranih vještina...',
      actionFailed: 'Akcija vještine nije uspjela',
      actionLog: 'Dnevnik akcija',
      loadFailed: 'Učitavanje centara vještina nije uspjelo',
      previewFailed: 'Pregled vještine nije uspio',
      scanFailed: 'Sigurnosno skeniranje neuspješno',
      searchFailed: 'Pretraga hub-a neuspješna'
    },
    tabPlugins: 'Dodaci',
    searchPlugins: 'Pretraži dodatke...',
    pluginsCount: n => `${n} dodataka`,
    pluginsEmptyTitle: 'Nema pronađenih dodataka',
    pluginsEmptyDesc:
      'Instalirajte jedan iz Git repozitorija iznad — dodaci agenta ostaju neaktivni dok se ne omoguće.',
    pluginsNoMatch: 'Nijedan dodatak ne odgovara pretrazi',
    pluginsLoadFailed: 'Nije moguće učitati dodatke',
    pluginsInstall: 'Instaliraj',
    pluginsInstallOk: name => `Dodatak "${name}" je instaliran`,
    pluginsInstallFailed: 'Instalacija nije uspjela',
    pluginsInstallPlaceholder: 'vlasnik/repo ili https://github.com/vlasnik/repo',
    pluginsRescan: 'Ponovno skeniraj',
    pluginsRescanFailed: 'Ponovno skeniranje nije uspjelo',
    pluginsStatusDisabled: 'onemogućeno',
    pluginsStatusEnabled: 'omogućeno',
    pluginsSearchFailed: 'Pretraga GitHub-a nije uspjela',
    pluginsDiscoverAction: query => `Pretraži GitHub za "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorija označenih s openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ništa na GitHub-u za "${query}" — pretraga pronalazi samo repozitorije s temom openamer-plugin, a neautentificirana pretraga GitHub-a ima ograničenje brzine. Umjesto toga, instalirajte točan vlasnik/repo iznad.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Nije moguće promijeniti stanje dodatka'
  },
  starmap: {
    title: 'Graf memorije',
    subtitle: (nodes, clusters) => `${nodes} vještine u ${clusters} kategorije`,
    close: 'Zatvori graf memorije',
    refresh: 'Osvježi',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Korištene',
    filterLearned: 'Naučene',
    viewGraph: 'Graf',
    loadFailed: 'Ne mogu učitati graf memorije',
    loading: 'Učitavanje…',
    emptyTitle: 'Još ništa naučeno',
    emptyDesc: 'Kao što OpenAmer gradi vještine i uspomene za vaš rad, pojavljuju se ovdje.',
    share: 'Dijeli mapu',
    shareHint:
      'Kopiraj kod za dijeljenje ove mape, ili zalijepi jedan za učitavanje. Sadrži samo raspored, ne tvoju memoriju niti tekst vještina.',
    shareTitle: 'Uvezi / izvezi mapu',
    sharePlaceholder: 'Zalijepi kod mape…',
    copy: 'Kopiraj kod mape',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapu',
    importBtn: 'Učitaj',
    importEmpty: 'Zalijepi kod mape za učitavanje.',
    importSuccess: nodes => `Učitana mapa sa ${nodes} ${nodes === 1 ? 'čvor' : 'čvorovi'}.`,
    importedBadge: 'Uvezena mapa',
    resetToMine: 'Nazad na moju mapu'
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Kreiraj stablo',
    subtitle: 'Uživo aktivnost podagenta za trenutni potez.',
    emptyTitle: 'Nema uživo podagenata',
    emptyDesc: 'Kada potez delegira posao, podređeni agenti šalju napredak ovdje.',
    running: 'U toku',
    failed: 'Neuspjelo',
    done: 'Završeno',
    streaming: 'Striming',
    files: 'Datoteke',
    moreFiles: count => `+${count} više datoteka`,
    delegation: index => `Delegiranje ${index}`,
    workers: count => `${count} radnika`,
    workersActive: count => `${count} aktivnih`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktivnih`,
    failedCount: count => `${count} neuspjelo`,
    toolsCount: count => `${count} alata`,
    filesCount: count => `${count} datoteka`,
    updatedAgo: age => `ažurirano ${age}`,
    ageNow: 'sada',
    ageSeconds: seconds => `prije ${seconds}s`,
    ageMinutes: minutes => `prije ${minutes}m`,
    ageHours: hours => `prije ${hours}h`,
    ageDays: days => `prije ${days}d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokena`
  },
  commandCenter: {
    close: 'Zatvori centar naredbi',
    paletteTitle: 'Paleta naredbi',
    back: 'Nazad',
    searchPlaceholder: 'Pretraži sesije, prikaze i akcije',
    goTo: 'Idi na',
    goToSession: 'Idi na sesiju',
    branches: 'Grane',
    commands: 'Naredbe',
    startInBranch: branch => `Novi razgovor u ${branch}`,
    commandCenter: 'Centar naredbi',
    appearance: 'Izgled',
    settings: 'Postavke',
    changeTheme: 'Promijeni temu',
    changeColorMode: 'Promijeni bojski režim…',
    pets: {
      title: 'Ljubimci',
      placeholder: 'Pretraži ljubimce…',
      loading: 'Učitavanje galerije petdex…',
      error: 'Nije moguće doći do galerije petdex.',
      staleBackend: 'Ponovo pokrenite OpenAmer da biste koristili ljubimce — backend je stariji od ove funkcije.',
      empty: 'Nema podudarajućih ljubimaca.',
      turnOff: 'Isključi',
      turnOn: 'Uključi',
      installed: 'Instalirano',
      generatedTag: 'Generisano',
      adoptFailed: 'Nije moguće usvojiti tog ljubimca.',
      toggleFailed: 'Nije moguće preklopiti ljubimca.',
      noneAvailable: 'Nema dostupnih ljubimaca — izaberite jedan ispod da instalirate.'
    },
    generatePet: {
      title: 'Generiši ljubimca',
      placeholder: 'Opišite ljubimca za generisanje…',
      promptHint: 'Unesite opis, zatim pritisnite Enter da nacrtate četiri izgleda.',
      readyHint: 'Pritisnite Enter da nacrtate četiri izgleda iz vašeg opisa.',
      generate: 'Generiši',
      generating: 'Generisanje…',
      retry: 'Pokušaj ponovo',
      hatch: 'Izvedi',
      spawning: 'Pojavljuje se…',
      hatching: 'Izlazi vaš ljubimac…',
      hatchingSub: 'Oživljavanje…',
      hatched: 'Izlegao je!',
      hatchRow: (_state, done, total) => `Crtanje frejma ${done} od ${total}…`,
      hatchComposing: 'Sastavljanje…',
      hatchSaving: 'Gotovo…',
      namePlaceholder: 'Imenujte ljubimca',
      staleBackend: 'Ažurirajte OpenAmer za generisanje ljubimaca.',
      backgroundHint: 'Možete zatvoriti ovo — OpenAmer će vas obavijestiti kad bude gotovo.',
      slowProviderHint: 'To može potrajati nekoliko minuta',
      remix: 'Remiks',
      remixConfirmTitle: 'Remiksirati ovaj izgled?',
      remixConfirmBody:
        'Ovo generiše novi set nacrta koristeći ovaj kao početnu tačku. Može potrajati nekoliko minuta.',
      genericError: 'Generisanje nije uspjelo — pokušajte ponovo ili odaberite predlog.',
      referenceImageTooLarge: 'Referentna slika je prevelika. Koristite onu ispod 16 MB.',
      referenceImageInvalid: 'Nije moguće pročitati tu referentnu sliku. Pokušajte sa PNG, JPG, WebP ili GIF.',
      adopt: 'Usvoji',
      startOver: 'Počni ispočetka'
    },
    installTheme: {
      title: 'Instaliraj temu…',
      pageTitle: 'Instaliraj temu',
      placeholder: 'Pretraži VS Code Marketplace...',
      loading: 'Pretražujem Marketplace...',
      error: 'Nije moguće dostignuti Marketplace.',
      empty: 'Nema podudarajućih tema.',
      install: 'Instaliraj',
      installing: 'Instaliram...',
      installed: 'Instalirano',
      installs: count => `${count} instalacija`
    },
    settingsFields: 'Polja postavki',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivirani čatovi',
    sections: {
      maintenance: 'Održavanje',
      sessions: 'Sesije',
      system: 'Sistem',
      usage: 'Korištenje'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, sigurnosne kopije, kurator i podaci memorije',
      sessions: 'Pretraga i upravljanje sesijama',
      system: 'Status, dnevnici i sistemske akcije',
      usage: 'Tokeni, troškovi i aktivnost vještina kroz vrijeme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Započni novu sesiju'
      },
      settings: {
        title: 'Postavke',
        detail: 'Konfiguriraj OpenAmer desktop'
      },
      skills: {
        title: 'Mogućnosti',
        detail: 'Vještine, alati i MCP poslužitelji'
      },
      messaging: {
        title: 'Poruke',
        detail: 'Postavi Telegram, Slack, Discord i više'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj generirane izlaze'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesija',
        detail: 'Pretraži, zakaci i upravljaj sesijama'
      },
      system: {
        title: 'Sistemski panel',
        detail: 'Status gatewaya, dnevnici, restart/ažuriranje'
      },
      usage: {
        title: 'Panel korištenja',
        detail: 'Tokeni, troškovi i aktivnost vještina'
      }
    },
    providerNavigate: 'Navigiraj',
    providerSessions: 'Sesije',
    refresh: 'Osvježi',
    refreshing: 'Osvježavanje...',
    noResults: 'Nema pronađenih rezultata.',
    pinSession: 'Zakači sesiju',
    unpinSession: 'Otkači sesiju',
    exportSession: 'Izvezi sesiju',
    deleteSession: 'Obriši sesiju',
    noSessions: 'Nema sesija.',
    gatewayRunning: 'Messaging gateway radi',
    gatewayStopped: 'Messaging gateway zaustavljen',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne sesije ${count}`,
    restartGateway: 'Restartuj gateway',
    gatewayRestartFailed: 'Restart gatewaya neuspešan.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'radi',
    actionDone: 'gotovo',
    actionFailed: 'neuspješno',
    actionStartedWaiting: 'Akcija pokrenuta, čekam status...',
    loadingStatus: 'Učitavanje statusa...',
    recentLogs: 'Nedavni logovi',
    noLogs: 'Logovi još nisu učitani.',
    days: count => `${count}d`,
    statSessions: 'Sesije',
    statApiCalls: 'API pozivi',
    statTokens: 'Tokeni ulaz/izlaz',
    statCost: 'Procijenjeni trošak',
    actualCost: cost => `stvarno ${cost}`,
    loadingUsage: 'Učitavanje korištenja...',
    noUsage: period => `Nema korištenja u zadnjih ${period} dana.`,
    retry: 'Ponovi',
    dailyTokens: 'Dnevni tokeni',
    input: 'ulaz',
    output: 'izlaz',
    noDailyActivity: 'Nema dnevne aktivnosti.',
    topModels: 'Top modeli',
    noModelUsage: 'Još nema korištenja modela.',
    topSkills: 'Top vještine',
    noSkillActivity: 'Još nema aktivnosti vještina.',
    actions: count => `${count} akcija`,
    logFile: 'Datoteka dnevnika',
    logLevel: 'Razina',
    logSearchPlaceholder: 'Filtriraj linije dnevnika...',
    maintenance: {
      runOps: 'Dijagnostika',
      doctor: 'Pokreni provjeru',
      doctorDesc: 'Provjeri instalaciju, konfiguraciju i provajdere',
      securityAudit: 'Sigurnosni audit',
      securityAuditDesc: 'Skeniraj konfiguraciju i vještine za rizične postavke',
      backup: 'Kreiraj sigurnosnu kopiju',
      backupDesc: 'Komprimiraj konfiguraciju, uspomene, vještine i sesije',
      debugShare: 'Dijeli dijagnostiku',
      debugShareDesc: 'Pošalji ocjenjeni izvještaj + logovi, dohvati linkove (auto-briše za 6h)',
      debugShareRunning: 'Slanje izvještaja za otklanjanje grešaka...',
      debugShareLinks: 'Dijeli poveznice',
      debugShareFailed: 'Dijeljenje za otklanjanje grešaka nije uspjelo',
      copyLink: 'Kopiraj poveznicu',
      linkCopied: 'Poveznica kopirana',
      curator: 'Kustos vještina',
      curatorDesc: 'Pregled u pozadini koji arhivira zastarjele vještine koje je kreirao agent',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Onemogućeno',
      curatorLastRun: when => `Zadnje pokretanje ${when}`,
      curatorNeverRan: 'Nikad nije pokrenuto',
      pause: 'Pauza',
      resume: 'Nastavi',
      runNow: 'Pokreni sada',
      memoryData: 'Podaci memorije',
      memoryDataDesc: 'Ugrađene datoteke memorije ubrizgavaju se u svaku sesiju',
      memoryProvider: name => `Aktivan pružatelj: ${name}`,
      builtinMemory: 'ugrađeno',
      memoryFile: 'Memorija agenta (MEMORY.md)',
      userFile: 'Profil korisnika (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Poništi memoriju',
      resetUser: 'Poništi profil',
      resetAll: 'Poništi oba',
      resetConfirm: target => `Obriši ${target}? Ovo se ne može poništiti.`,
      resetDone: files => `Obrisano ${files}.`,
      resetFailed: 'Reset memorije nije uspio',
      actionStarted: name => `${name} pokrenut — praćenje dnevnika...`,
      actionFailed: name => `${name} nije pokrenut`,
      running: 'Radi...',
      viewLog: 'Dnevnik radnji'
    }
  },
  messaging: {
    search: 'Pretraži poruke...',
    loading: 'Učitavanje platformi za poruke...',
    loadFailed: 'Platforme za poruke nisu učitane',
    states: {
      connected: 'Povezano',
      connecting: 'Povezivanje',
      disabled: 'Onemogućeno',
      fatal: 'Greška',
      gateway_stopped: 'Gateway za poruke zaustavljen',
      not_configured: 'Potrebno postavljanje',
      pending_restart: 'Potrebno ponovo pokretanje',
      retrying: 'Ponovni pokušaj',
      startup_failed: 'Pokretanje nije uspjelo'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Ponovo pokrenite gateway iz trake statusa za primjenu promjene.',
    hintGatewayStopped: 'Pokrenite gateway iz trake statusa za povezivanje.',
    credentialsSet: 'Vjerodajnice postavljene',
    needsSetup: 'Potrebno postavljanje',
    gatewayStopped: 'Gateway za poruke zaustavljen',
    getCredentials: 'Preuzmite akreditive',
    openSetupGuide: 'Otvori vodič za postavljanje',
    required: 'Obavezno',
    recommended: 'Preporučeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded: 'Ova platforma ne treba token ovdje. Koristite gornji vodič, pa omogućite ispod.',
    enabled: 'Omogućeno',
    disabled: 'Onemogućeno',
    unsavedChanges: 'Nesačuvane promjene',
    saving: 'Spremanje...',
    saveChanges: 'Sačuvaj promjene',
    saved: 'Sačuvano',
    replaceValue: 'Zamijeni trenutnu vrijednost',
    openDocs: 'Otvori dokumentaciju',
    clearField: key => `Očisti ${key}`,
    enableAria: name => `Omogući ${name}`,
    disableAria: name => `Onemogući ${name}`,
    platformEnabled: name => `${name} omogućen`,
    platformDisabled: name => `${name} onemogućen`,
    restartToApply: 'Promjena važi nakon ponovnog pokretanja gatewaya.',
    setupSaved: name => `${name} postavljanje sačuvano`,
    restartToReconnect: 'Nove akreditive važe nakon ponovnog pokretanja gatewaya.',
    keyCleared: key => `${key} očišćen`,
    setupUpdated: name => `${name} postavljanje ažurirano.`,
    failedUpdate: name => `Ažuriranje ${name} nije uspjelo.`,
    failedSave: name => `Spremanje neuspjelo ${name}`,
    failedClear: key => `Brisanje neuspjelo ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravite bota sa @BotFather, zatim nalijepite token koji vam daje.',
        placeholder: 'Nalijepite Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozvoljeni Telegram ID-ovi korisnika',
        help: 'Preporučeno. ID-jevi odvojeni zarezom od @userinfobot. Bez ovoga, svako može poslati DM vašem botu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proksija',
        help: 'Potrebno samo na mrežama gdje je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Kreirajte aplikaciju u Discord Developer Portalu, dodajte bota, zatim nalijepite njegov token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozvoljeni Discord ID-ovi korisnika',
        help: 'Preporučeno. Discord ID-jevi korisnika odvojeni zarezom.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil odgovora',
        help: 'prvi, svi, ili isključen.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dozvoli sve Discord korisnike',
        help: 'Samo za razvoj. Kada je uključeno, svako može poslati DM botu bez allowliste.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID početnog kanala',
        help: 'Kanal u koji bot šalje proaktivne poruke (cron izlaz, podsjetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Naziv početnog kanala',
        help: 'Prikazani naziv početnog kanala u logovima i statusnom izlazu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dozvoli sve iMessage korisnike',
        help: 'Kada je uključeno, preskoči BlueBubbles allowlistu.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dozvoli sve Mattermost korisnike'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Početni kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dozvoli sve QQ korisnike'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ početni kanal',
        help: 'Zadani kanal ili grupa za cron isporuku.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Naziv QQ početnog kanala'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack token bota',
        help: 'Koristite bot token iz OAuth & Permissions nakon instalacije Slack aplikacije.',
        placeholder: 'Nalijepite Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack token aplikacije',
        help: 'Koristite token na nivou aplikacije potreban za Socket Mode.',
        placeholder: 'Nalijepite Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dozvoljeni Slack ID korisnika',
        help: 'Preporučeno. Slack ID korisnika odvojeni zarezom.'
      },
      MATTERMOST_URL: {
        label: 'URL servera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozvoljeni ID korisnika',
        help: 'Preporučeno. Mattermost ID korisnika odvojeni zarezom.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL početnog servera',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token pristupa'
      },
      MATRIX_USER_ID: {
        label: 'Bot ID korisnika',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozvoljeni Matrix ID korisnika',
        help: 'Preporučeno. ID korisnika odvojeni zarezom u formatu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL Signal mosta',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL pokretnog signal-cli REST mosta.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Broj telefona',
        help: 'Broj registrovan sa vašim signal-cli mostom.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoljeni Signal korisnici',
        help: 'Preporučeno. Signal identifikatori odvojeni zarezom.'
      },
      WHATSAPP_ENABLED: {
        label: 'Omogući WhatsApp most',
        help: 'Postavlja se automatski prekidačem ispod. Ostavite bez promjena osim ako znate da vam je potreban.'
      },
      WHATSAPP_MODE: {
        label: 'Režim mosta'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoljeni WhatsApp korisnici',
        help: 'Preporučeno. Brojevi telefona ili WhatsApp ID-jevi odvojeni zarezom.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Pretraži webhook-e...',
    loading: 'Učitavanje webhook-a...',
    loadFailed: 'Webhook-i nisu učitani',
    subscriptions: (count: number) => `Pretplate (${count})`,
    hint: 'Promjene pretplata se ponovo učitavaju kada je prijemnik pokrenut. Onemogućene pretplate odbijaju dolazne događaje.',
    empty: 'Nema pretplata na webhook-e.',
    disabledTitle: 'Prijemnik webhook-a onemogućen',
    disabledBody:
      'Webhook-i su vlastita platforma pristupa. Omogući ih ovda da prihvate dolazne HTTP događaje; čat kanali su potrebni samo kada pretplata dostavlja na Telegram, Discord, Slack ili drugi kanal.',
    enable: 'Omogući webhook-e',
    enabling: 'Omogućavanje...',
    enabled: (name: string) => `Omogućeno: "${name}"`,
    disabled: (name: string) => `Onemogućeno: "${name}"`,
    enableRow: 'Omogući',
    disableRow: 'Onemogući',
    delete: 'Obriši',
    deleting: 'Brišem...',
    deleted: 'Webhook obrisan',
    deleteTitle: 'Obriši webhook',
    deleteDescPrefix: 'Ovo će trajno ukloniti ',
    deleteDescSuffix: '. Ovo ne može se poništiti.',
    deleteFailed: (name: string) => `Brisanje "${name}" nije uspjelo`,
    toggleFailed: (name: string) => `Ažuriranje "${name}" nije uspjelo`,
    newSubscription: 'Nova pretplata',
    restarting: 'Gateway se restartuje...',
    restartNeeded: 'Webhook-ovi su omogućeni, ali gateway zahtijeva restart prije nego prijemnik bude online.',
    restartGateway: 'Restartuj gateway',
    restartingGateway: 'Restartujem...',
    restartFailed: (detail: string) => `Restart gatewaya nije uspio${detail}`,
    enabledRestarting: 'Webhook-ovi omogućeni; gateway se restartuje...',
    all: '(svi)',
    deliverOnly: 'samo dostavi',
    createdTitle: 'Pretplata kreirana',
    createdSecretHint: 'Kopiraj tajnu sada — prikazuje se samo jednom.',
    webhookUrl: 'URL webhooka',
    secretOnce: 'Tajna (prikazuje se jednom)',
    done: 'Gotovo',
    fieldName: 'Naziv',
    fieldNamePlaceholder: 'npr. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Šta ovaj webhook radi (opcionalno)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'odvojeno zarezima, ostavite prazno za sve',
    fieldSkills: 'Vještine',
    fieldSkillsPlaceholder: 'odvojeno zarezima imena vještina (opcionalno)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo payload',
    fieldPrompt: 'Upit',
    fieldPromptPlaceholder: 'Upute za agenta kada se ovaj webhook pokrene (opcionalno)',
    nameRequired: 'Naziv obavezan',
    create: 'Kreiraj',
    creating: 'Kreiranje...',
    created: 'Kreirano',
    createFailed: (detail: string) => `Neuspjelo kreiranje: ${detail}`,
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Dnevnik',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta',
      github_comment: 'GitHub komentar'
    }
  },
  profiles: {
    close: 'Zatvori profile',
    nameHint: 'Mala slova, cifre, crtice i donje crte. Mora počinjati slovom ili cifrom.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profil' : 'profili'}`,
    search: 'Pretraži profile...',
    loading: 'Učitavanje profila...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Prikaži sve profile',
    switchToProfile: name => `Prebaci na ${name}`,
    manageProfiles: 'Upravljaj profilima…',
    actionsFor: name => `Akcije za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    autoColor: 'Automatski',
    noProfiles: 'Nema profila još.',
    selectPrompt: 'Odaberite profil da biste vidjeli detalje.',
    refresh: 'Osveži profile',
    refreshing: 'Osvežavanje profila',
    default: 'podrazumijevani',
    skills: count => `${count} ${count === 1 ? 'vještina' : 'vještine'}`,
    env: 'okruženje',
    defaultBadge: 'Podrazumijevani',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavke',
    copying: 'Kopiranje...',
    modelLabel: 'Model',
    skillsLabel: 'Vještine',
    notSet: 'Nije postavljeno',
    soulDesc: 'Sistemski upit i upute za osobu ugrađeni u profil.',
    soulOptional: 'neobavezno',
    soulPlaceholder: mode => `Sistemski upit / osoba za ovaj profil.
Ostavite prazno za zadržavanje ${mode} podrazumijevanog.`,
    soulPlaceholderCloned: 'kloniran',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nesačuvane promjene',
    loadingSoul: 'Učitavanje SOUL.md...',
    emptySoul: 'Prazan SOUL.md — počnite pisati osobu...',
    saving: 'Spremanje...',
    saveSoul: 'Sačuvaj SOUL.md',
    deleteTitle: 'Obrišati profil?',
    deleteDescPrefix: 'Ovo će obrisati ',
    deleteDescMid: ' i ukloniti njegov ',
    deleteDescSuffix: ' direktorij. To se ne može poništiti.',
    deleting: 'Brisanje...',
    createDesc: 'Profili su nezavisna OpenAmer okruženja: zasebna konfiguracija, vještine i SOUL.md.',
    nameLabel: 'Naziv',
    cloneFrom: 'Kloniraj iz',
    cloneFromNone: 'Nijedan (prazno)',
    cloneFromDesc: 'Kopira konfiguraciju, vještine i SOUL.md iz odabranog izvornog profila.',
    cloneFromDefault: 'Kloniraj iz podrazumijevanog',
    cloneFromDefaultDesc: 'Kopiraj konfiguraciju, vještine i SOUL.md iz svog podrazumijevanog profila.',
    invalidName: hint => `Neispravno ime. ${hint}`,
    nameRequired: 'Ime je obavezno.',
    creating: 'Kreiranje...',
    createAction: 'Kreiraj profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje ažurira direktorij profila i sve wrapper skripte u ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenovanje...',
    created: 'Profil kreiran',
    renamed: 'Profil preimenovan',
    deleted: 'Profil obrisan',
    setupCopied: 'Postavka naredbe kopirana',
    soulSaved: 'SOUL.md sačuvan',
    failedLoad: 'Neuspjelo učitavanje profila',
    failedDelete: 'Neuspjelo brisanje profila',
    failedCopy: 'Neuspjelo kopiranje postavke naredbe',
    failedLoadSoul: 'Neuspjelo učitavanje SOUL.md',
    failedSaveSoul: 'Neuspjelo snimanje SOUL.md',
    failedCreate: 'Neuspjelo kreiranje profila',
    failedRename: 'Neuspjelo preimenovanje profila'
  },
  cron: {
    close: 'Zatvori cron',
    title: 'Zakazani poslovi',
    count: count => `${count} ${count === 1 ? 'posao' : 'poslovi'}`,
    search: 'Pretraži cron poslove...',
    loading: 'Učitavanje cron zadataka...',
    states: {
      enabled: 'omogućen',
      scheduled: 'zakazano',
      running: 'pokrenuto',
      paused: 'pauzirano',
      disabled: 'onemogućen',
      error: 'greška',
      completed: 'završeno'
    },
    deliveryLabels: {
      local: 'Ovaj računar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta'
    },
    scheduleLabels: {
      daily: 'Dnevno',
      weekdays: 'Radni dani',
      weekly: 'Nedeljno',
      monthly: 'Mjesečno',
      hourly: 'Satno',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Prilagođeno'
    },
    scheduleHints: {
      daily: 'Svaki dan u 9:00',
      weekdays: 'Ponedjeljak do petka u 9:00',
      weekly: 'Svaki ponedjeljak u 9:00',
      monthly: 'Prvi dan svakog mjeseca u 9:00',
      hourly: 'Na početku svakog sata',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Cron sintaksa ili prirodni jezik'
    },
    days: {
      '0': 'Nedjelja',
      '1': 'Ponedjeljak',
      '2': 'Utorak',
      '3': 'Srijeda',
      '4': 'Četvrtak',
      '5': 'Petak',
      '6': 'Subota',
      '7': 'Nedjelja'
    },
    dayFallback: value => `dan ${value}`,
    everyDayAt: time => `Svaki dan u ${time}`,
    weekdaysAt: time => `Radni dani u ${time}`,
    everyDayOfWeekAt: (day, time) => `Svaki ${day} u ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mjesečno na dan ${dayOfMonth} u ${time}`,
    topOfHour: 'Na početku svakog sata',
    everyHourAt: minute => `Svaki sat u :${minute}`,
    newCron: 'Novi cron',
    emptyDescNew:
      'Zakazite upit za pokretanje po cron izrazu. OpenAmer će ga pokrenuti i dostaviti rezultate na odabranu destinaciju.',
    emptyDescSearch: 'Pokušajte širi upit za pretragu.',
    emptyTitleNew: 'Nema zakazanih poslova',
    emptyTitleSearch: 'Nema podudaranja',
    last: 'Zadnji:',
    next: 'Sljedeći:',
    noRuns: 'Još nema izvršavanja',
    manage: 'Upravljaj',
    showRuns: 'Prikaži pokretanja',
    hideRuns: 'Sakrij pokretanja',
    runHistory: 'Historija pokretanja',
    actionsFor: title => `Akcije za ${title}`,
    actionsTitle: 'Akcije cron zadatka',
    resume: 'Nastavi cron',
    pause: 'Pauziraj cron',
    resumeTitle: 'Nastavi',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni sada',
    edit: 'Uredi cron',
    deleteTitle: 'Obriši cron zadatak?',
    deleteDescPrefix: 'Ovo će ukloniti ',
    deleteDescSuffix: ' trajno. Prestat će se odmah.',
    deleting: 'Brisanje...',
    resumed: 'Cron nastavljen',
    paused: 'Cron pauziran',
    triggered: 'Cron pokrenut',
    deleted: 'Cron obrisan',
    created: 'Cron kreiran',
    updated: 'Cron ažuriran',
    failedLoad: 'Neuspjelo učitavanje cron zadataka',
    failedUpdate: 'Neuspjelo ažuriranje cron zadatka',
    failedTrigger: 'Neuspjelo pokretanje cron zadatka',
    failedDelete: 'Brisanje cron posla nije uspjelo',
    failedSave: 'Spremanje cron posla nije uspjelo',
    editTitle: 'Uredi cron posao',
    createTitle: 'Novi cron posao',
    editDesc: 'Ažurirajte raspored, upit ili cilj isporuke. Promjene važe pri sljedećem pokretanju.',
    createDesc:
      'Zakazite upit za automatsko pokretanje. Koristite cron sintaksu ili prirodnu frazu poput "svakih 15 minuta".',
    nameLabel: 'Naziv',
    namePlaceholder: 'Jutarnje saopštenje',
    promptLabel: 'Upit',
    promptPlaceholder: 'Sažmi moje nepročitane Slack niti i pošalji mi top 5 e-poštom...',
    frequencyLabel: 'Frekvencija',
    deliverLabel: 'Isporuči na',
    deliverNeedsHomeChannel: 'prvo postavite domaći kanal',
    modelLabel: 'Model',
    modelDefault: 'Podrazumijevani (globalni model)',
    customScheduleLabel: 'Prilagođeni raspored',
    customPlaceholder: '0 9 * * * ili radnim danima u 9h',
    customHint: 'Cron izraz, ili fraze poput "svaki sat" ili "radnim danima u 9h".',
    optional: 'Neobavezno',
    promptRequired: 'Upit je obavezan.',
    promptScheduleRequired: 'Upit i raspored su obavezni.',
    scheduleRequired: 'Raspored je obavezan.',
    scriptOnlyEditHint: 'Samo skripta (bez AI upita). ID posla:',
    saveChanges: 'Sačuvaj promjene',
    createAction: 'Kreiraj cron',
    tabs: {
      jobs: 'Poslovi',
      blueprints: 'Šabloni'
    },
    blueprints: {
      tab: 'Šabloni',
      startFrom: 'Počni od',
      custom: 'Prilagođeno',
      subtitle: 'Gotove automatizacije',
      dialogDesc: 'Popunite detalje i zakazajte.',
      scheduleIt: 'Zakazajte',
      scheduling: 'Zakazivanje...',
      scheduled: 'Šablon zakazan',
      loading: 'Učitavanje šablona...',
      failedLoad: 'Učitavanje šablona nije uspjelo',
      emptyTitle: 'Nema dostupnih šablona',
      emptyDesc: 'Na ovom backendu nema dostupnih šablona automatizacije.'
    },
    runOk: 'U redu',
    runFailed: 'Neuspješno'
  },
  artifacts: {
    search: 'Pretraži artefakte...',
    refresh: 'Osveži artefakte',
    refreshing: 'Osvežavanje artefakata',
    indexing: 'Indeksiranje nedavnih artefakata sesije',
    tabAll: 'Svi',
    tabImages: 'Slike',
    tabFiles: 'Datoteke',
    tabLinks: 'Veze',
    noArtifactsTitle: 'Nema pronađenih artefakata',
    noArtifactsDesc: 'Generisane slike i izlazi datoteka bit će ovdje kada sesije ih proizvode.',
    failedLoad: 'Učitavanje artefakata nije uspjelo',
    openFailed: 'Otvaranje neuspjelo',
    itemsImage: 'slike',
    itemsLink: 'veze',
    itemsFile: 'datoteke',
    itemsGeneric: 'stavke',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Idi na ${itemLabel} stranicu ${page}`,
    colTitleLink: 'Naslov veze',
    colTitleFile: 'Naziv',
    colTitleDefault: 'Naslov / naziv',
    colLocationLink: 'URL',
    colLocationFile: 'Putanja',
    colLocationDefault: 'Lokacija',
    colSession: 'Sesija',
    kindImage: 'slika',
    kindFile: 'datoteka',
    kindLink: 'veza',
    chat: 'Razgovor',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj putanju'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesija',
      skills: 'Mogućnosti',
      messaging: 'Poruke',
      artifacts: 'Artefakti'
    },
    searchAria: 'Pretraži sesije',
    searchPlaceholder: 'Pretraži sesije…',
    clearSearch: 'Očisti pretragu',
    noMatch: query => `Nema sesija koje odgovaraju “${query}”.`,
    results: 'Rezultati',
    pinned: 'Zakačeno',
    sessions: 'Sesije',
    cronJobs: 'Cron poslovi',
    groupAriaGrouped: 'Prikaži sesije kao jednu listu',
    groupAriaUngrouped: 'Grupiši sesije po radnom prostoru',
    showProjects: 'Prikaži projekte',
    showSessions: 'Prikaži sesije',
    groupTitleGrouped: 'Razgrupiši sesije',
    groupTitleUngrouped: 'Grupiši po radnom prostoru',
    allPinned: 'Sve je zakačeno. Otkači razgovor za prikaz u nedavnim.',
    shiftClickHint: 'Shift-klik na razgovor za zakvačivanje',
    noWorkspace: 'Nema radnog prostora',
    noProject: 'Nema projekta',
    projectEmpty: 'Još nema sesija',
    noSessions: 'Još nema sesija',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Novi projekt',
      createTitle: 'Novi projekt',
      createDesc: 'Dajte ime radnom prostoru i dodajte jedan ili više fascikli.',
      renameTitle: 'Preimenuj projekt',
      addFolderTitle: 'Dodaj fasciklu',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Fascikle',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čemu je ovaj projekat? (sačuvano u IDEA.md)',
      ideaGenerate: 'Generiši ideju',
      ideaGenerating: 'Generisanje…',
      ideaShuffle: 'Pomešaj šablone',
      noFolders: 'Još nema dodatih fascikli.',
      addFolder: 'Dodaj fasciklu',
      primaryBadge: 'primarna',
      removeFolder: 'Ukloni',
      create: 'Kreiraj',
      menu: 'Akcije projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Izgljed',
      noColor: 'Bez boje',
      menuAddFolder: 'Dodaj fasciklu',
      menuSetActive: 'Postavi aktivnu',
      menuDelete: 'Obriši',
      reveal: 'Prikaži u fascikli',
      copyPath: 'Kopiraj putanju',
      removeFromSidebar: 'Sakrij sa bočne trake',
      createFailed: 'Nije moguće kreirati projekat',
      staleBackend:
        'Ažurirajte OpenAmer backend za kreiranje projekata — vaš backend je stariji od ove desktop aplikacije (Postavke → Ažuriranja → Backend).',
      deleteConfirm:
        'Ovo uklanja sačuvani projekt iz OpenAmer. Datoteke, git repozitoriji i worktree ostaju netaknuti.',
      startWork: 'Novi worktree',
      newWorktreeTitle: 'Novi worktree',
      newWorktreeDesc: 'Unesite ime grane za ovaj worktree.',
      branchPlaceholder: 'npr. moja-funkcija',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pretraži grane…',
      baseBranchNone: 'Nema grana',
      startWorkFailed: 'Ne mogu kreirati worktree',
      convertBranch: 'Konvertuj granu…',
      convertBranchTitle: 'Konvertuj granu',
      convertBranchDesc: 'Otvori checkout-ovane grane ili kreiraj worktree za slobodnu granu.',
      convertBranchPlaceholder: 'Pretraži grane…',
      convertBranchInstead: 'Konvertuj postojeću granu',
      branchOpenExisting: 'otvori',
      branchSwitchHome: 'prebaci na početnu',
      branchCreateWorktree: 'novi worktree',
      branchesLoading: 'Učitavanje grana…',
      noBranches: 'Nema grana',
      removeWorktree: 'Ukloni worktree',
      removeWorktreeFailed: 'Ne mogu ukloniti worktree (nekomitovane promjene?)',
      removeWorktreeConfirm:
        'Ukloni iz git-a (briše direktorij worktree-a; grana ostaje), ili sakrij iz bočne trake i ostavi na disku.',
      removeWorktreeDirty:
        'Ovaj worktree ima nekomitovane promjene. Prisilno ukloni (odbaci te promjene), ili samo sakrij traku i zadrži na disku.',
      forceRemove: 'Prisilno ukloni',
      enter: label => `Otvori ${label}`,
      reorder: label => `Preuredi ${label}`,
      toggle: label => `Prebaci ${label} sesija`,
      back: 'Svi projekti'
    },
    newSessionIn: label => `Nova sesija u ${label}`,
    showMoreIn: (count, label) => `Prikaži još ${count} u ${label}`,
    loading: 'Učitavanje…',
    loadMore: 'Učitaj više',
    loadCount: step => `Učitaj ${step} još`,
    row: {
      pin: 'Zakači',
      unpin: 'Otkači',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Grana',
      rename: 'Preimenuj',
      archive: 'Arhiviraj',
      newWindow: 'Novi prozor',
      hideTabBar: 'Sakrij traku kartica',
      openInNewTab: 'Otvori u novoj kartici',
      openInSplit: 'Otvori u podjeli',
      copyIdFailed: 'Nije moguće kopirati ID sesije',
      actionsFor: title => `Akcije za ${title}`,
      sessionActions: 'Akcije sesije',
      sessionRunning: 'Sesija se izvodi',
      needsInput: 'Potreban unos',
      waitingForAnswer: 'Čeka se vaš odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinski zadatak u toku',
      handoffOrigin: platform => `Predato od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje neuspjelo',
      renameTitle: 'Preimenuj sesiju',
      renameDesc: 'Unesite naslov ćaskanja. Prazno briše.',
      untitledPlaceholder: 'Sesija bez naslova',
      untitledChat: id => `Razgovor ${id}`,
      ageNow: 'sada',
      ageDay: 'dan',
      ageHour: 'sat',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Ranije danas',
      yesterday: 'Juče',
      thisWeek: 'Ranije ove sedmice',
      lastWeek: 'Prošle sedmice',
      thisMonth: 'Ranije ovog mjeseca'
    }
  },
  composer: {
    message: 'Poruka',
    wakingProfile: profile => `Buđenje ${profile}…`,
    placeholderStarting: 'Pokretanje OpenAmer...',
    placeholderReconnecting: 'Ponovno spajanje na OpenAmer…',
    placeholderFollowUp: 'Pošalji nastavak',
    newSessionPlaceholders: [
      'Šta gradimo?',
      'Dajte OpenAmer zadatak',
      'Šta mislite?',
      'Opisite potrebu',
      'Šta riješavamo?',
      'Pitajte sve',
      'Počnite s ciljem'
    ],
    followUpPlaceholders: [
      'Pošaljite nastavak',
      'Dodajte kontekst',
      'Precizirajte zahtjev',
      'Šta slijedi?',
      'Nastavite',
      'Gurajte dalje',
      'Prilagodite ili nastavite'
    ],
    startVoice: 'Započnite glasovni razgovor',
    queueMessage: 'Reduj poruku',
    steer: 'Usmjerite tok',
    stop: 'Zaustavi',
    send: 'Pošalji',
    speaking: 'Govorim',
    transcribing: 'Transkribiram',
    thinking: 'Razmišljam',
    muted: 'Na tišinu',
    listening: 'Slušam',
    muteMic: 'Isključi mikrofon',
    unmuteMic: 'Uključi mikrofon',
    stopListening: 'Prestani slušati i pošalji',
    stopShort: 'Zaustavi',
    endConversation: 'Završi glasovni razgovor',
    endShort: 'Završi',
    stopDictation: 'Zaustavi diktiranje',
    transcribingDictation: 'Transkripcija diktiranja',
    voiceDictation: 'Glasovno diktiranje',
    speakReplies: 'Čitaj odgovore glasno',
    stopSpeakingReplies: 'Zaustavi čitanje odgovora glasno',
    lookupLoading: 'Pretražujem…',
    lookupNoMatches: 'Nema podudaranja.',
    lookupTry: 'Pokušaj',
    lookupOr: 'ili',
    commonCommands: 'Uobičajene naredbe',
    hotkeys: 'Prečice',
    helpFooter: 'otvara puni panel · backspace zatvara',
    commandDescs: {
      '/help': 'puna lista naredbi + prečica',
      '/clear': 'započni novu sesiju',
      '/resume': 'nastavi prethodnu sesiju',
      '/details': 'kontroliši nivo detalja transkripcije',
      '/copy': 'kopiraj odabir ili zadnju poruku asistenata',
      '/quit': 'izlaz iz OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj datoteke, mape, URL-ove, git',
      'composer.slash': 'paleta naredbi sa crtom',
      'composer.help': 'ova brza pomoć (obriši za zatvaranje)',
      'composer.sendNewline': 'pošalji · Shift+Enter za novi red',
      'composer.sendQueued': 'pošalji sljedeći red u redu čekanja',
      'keybinds.openPanel': 'svi prečaci na tastaturi',
      'composer.cancel': 'zatvori popover · otkaži pokretanje',
      'composer.history': 'ciklus popover / povijest'
    },
    attachUrlTitle: 'Priloži URL',
    attachUrlDesc: 'OpenAmer će preuzeti stranicu i uključiti je kao kontekst za ovaj red.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Uključi puni URL, npr. ',
    attach: 'Priloži',
    queued: count => `${count} U redu čekanja`,
    queuedPaused: count => `${count} U redu čekanja — pauzirano`,
    attachmentOnly: 'Red samo s prilogom',
    emptyTurn: 'Prazan red',
    attachments: count => `${count} ${count === 1 ? 'prilog' : 'prilozi'}`,
    editingInComposer: 'Uređivanje u kompozitoru',
    editingQueuedInComposer: 'Uređivanje reda u redu čekanja u kompozitoru',
    queueEdit: 'Uredi',
    queueSendNext: 'Sljedeći',
    queueSend: 'Pošalji',
    queueDelete: 'Obriši',
    queueResume: 'Nastavi',
    queueResumeTip: 'Pauzirano zaustavljanjem — nastavi slanje redova u redu čekanja',
    queueStuckTitle: 'Poruka u redu čekanja nije poslana',
    queueStuckBody: 'Red u redu čekanja je neuspješno pokušao poslati. Još uvijek je u redu — pokušaj poslati ponovno.',
    previewUnavailable: 'Pregled nedostupan',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Ne mogu pregledati ${label}`,
    removeAttachment: label => `Ukloni ${label}`,
    dictating: 'Diktiranje',
    preparingAudio: 'Priprema zvuka',
    speakingResponse: 'Govorim odgovor',
    readingAloud: 'Čitanje glasno',
    themeSuggestions: 'Prijedlozi tema radne površine',
    noMatchingThemes: 'Nema podudarajućih tema.',
    themeTryPre: 'Pokušaj ',
    themeTryPost: '.',
    attachLabel: 'Priloži',
    files: 'Datoteke…',
    folder: 'Mapa…',
    images: 'Slike…',
    pasteImage: 'Naljepi sliku',
    url: 'URL…',
    promptSnippets: 'Predlošci upita…',
    tipPre: 'Savjet: upiši ',
    tipPost: ' za referenciranje datoteka u liniji.',
    snippetsTitle: 'Predlošci upita',
    snippetsDesc: 'Odaberi početni upit da ubaciš u kompozitor.',
    dropFiles: 'Prevuci datoteke za priložiti',
    dropSession: 'Prevuci za povezivanje ovog čata',
    snippets: {
      codeReview: {
        label: 'Pregled koda',
        description: 'Provjerite trenutnu promjenu za regresije, izostale granične slučajeve i nedostajuće testove.',
        text: 'Molimo pregledajte ovo za greške, regresije i nedostajuće testove.'
      },
      implementationPlan: {
        label: 'Plan implementacije',
        description: 'Nacrtajte pristup prije nego što dodirnete kod kako bi diff ostao fokusiran.',
        text: 'Molimo napravite kratak plan implementacije prije promjene koda.'
      },
      explainThis: {
        label: 'Objasnite ovo',
        description: 'Prođite kroz kako odabrani kod radi i povežite ključne datoteke.',
        text: 'Molimo objasnite kako ovo radi i upućite me na ključne datoteke.'
      }
    },
    promptLab: {
      title: 'Laboratorija promptova',
      description: 'Pretražite, pregledajte po temama ili sačuvajte svoje promptove.',
      searchPlaceholder: 'Pronađi promptove',
      saved: 'Sačuvani promptovi',
      savedEmpty: 'Još nema sačuvanih promptova',
      topicsTitle: 'Teme',
      showLess: 'Prikaži manje',
      showMore: 'Prikaži više',
      filterAll: 'Sve',
      filterCore: 'OpenAmer',
      filterOwn: 'Moji',
      empty: 'Nema podudarnih promptova',
      emptyHint: 'Odaberite drugu temu ili obrišite pretragu.',
      newPrompt: 'Novi prompt',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Tekst prompta s [rezervisanim mjestima]',
      savePrompt: 'Sačuvaj prompt',
      cancelPrompt: 'Otkaži',
      bookmark: 'Označi prompt',
      unsavePrompt: 'Ukloni oznaku',
      removePrompt: 'Izbriši prompt',
      suggestedByCore: 'Predložio OpenAmer',
      createdByYou: 'Kreirali ste vi',
      insertHint: 'klikom na prompt ubacuje se u sastavljač',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Pitaj',
        assist: 'Pomaži',
        followUp: 'Nastavak',
        code: 'Kod',
        create: 'Kreiraj',
        edit: 'Uredi',
        learn: 'Uči',
        optimize: 'Optimizuj',
        personalize: 'Personalizuj',
        prepare: 'Pripremi',
        troubleshoot: 'Rješavanje problema'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Usporedi analizu uz pomoć AI-ja s ručnom analizom za [svrhu]: prednosti, slijepe točke i koja metoda pobjeđuje u kojem slučaju.',
          title: 'Usporedi AI s ručnom analizom'
        },
        'compare-options': {
          body: 'Navedi prednosti i nedostatke [opcija A] i [opcija B] za [projekt] prema istim kriterijima, pa preporuči jednu uz obrazloženje.',
          title: 'Usporedi opcije A i B'
        },
        'compare-history': {
          body: 'Usporedi kako su se [projekti ili pristupi] pokazali u [vremenskom razdoblju] i izvuci pouke koje i dalje vrijede.',
          title: 'Usporedi ranije rezultate'
        },
        'summarize-differences': {
          body: 'Sažmi ključne razlike između [alat 1] i [alat 2] za [slučaj upotrebe] u tablici: mogućnosti, trošak, napor, rizik.',
          title: 'Sažmi razlike alata'
        },
        'root-cause': {
          body: 'Analiziraj [simptom] i odvoji korijen uzroka od nuspojave. Za svaku hipotezu navedi provjeru koja bi je oborila.',
          title: 'Odvoji uzrok od simptoma'
        },
        'measure-claim': {
          body: 'Moja tvrdnja je [tvrdnja]. Definiraj točno mjerenje koje bi je dokazalo ili oborilo, pa ga provedi i prijavi broj.',
          title: 'Pretvori tvrdnju u mjerenje'
        },
        'clarify-scope': {
          body: 'Prije nego što implementiraš [zadatak], pitaj me pet pitanja čiji bi odgovori najviše promijenili dizajn.',
          title: 'Pojasni prije izrade'
        },
        'challenge-assumptions': {
          body: 'Navedi sve pretpostavke ovog plana o [area]. Označi koje su potvrđene, a koje su nagađanja.',
          title: 'Otkrij skrivene pretpostavke'
        },
        'whats-missing': {
          body: 'Šta nedostaje ovdje da bi [goal] bio gotov? Odvojeno navedi praznine u dokazima, testovima, dokumentaciji i obradi grešaka.',
          title: 'Šta još nedostaje'
        },
        'decision-record': {
          body: 'Napiši kratak zapis o odluci za [decision]: kontekst, razmotrene opcije, izbor, posljedice i šta bi to preokrenulo.',
          title: 'Napiši zapis o odluci'
        },
        'second-opinion': {
          body: 'Postavi se kao skeptičan recenzent [plan or code]. Gdje bi se kladio da će prvo puknuti i koja je najjeftinija zaštita od toga?',
          title: 'Zatraži drugo mišljenje'
        },
        'plan-my-day': {
          body: 'Poredaj otvoreni posao u ovom projektu po uticaju i odaberi tri stvari koje danas treba da uradim, uz razlog za svaku.',
          title: 'Isplaniraj moj dan'
        },
        'summarize-thread': {
          body: 'Sažmi ovaj razgovor: donesene odluke, otvorena pitanja i šta slijedi. Neka bude ispod 150 riječi.',
          title: 'Sažmi ovu nit'
        },
        'draft-reply': {
          body: 'Napiši nacrt odgovora na [message] mojim glasom: kratko, činjenično, bez suvišnog sadržaja. Navedi jednu stvar koja mi još treba od njih.',
          title: 'Napiši nacrt odgovora'
        },
        checklist: {
          body: 'Pretvori [goal] u uređenu kontrolnu listu s korakom provjere za svaku stavku, tako da ništa ne može biti označeno kao završeno bez dokaza.',
          title: 'Pretvori ovo u kontrolnu listu'
        },
        'meeting-notes': {
          body: 'Pretvori ove bilješke u akcijske stavke s vlasnikom i sljedećim korakom, pa navedi šta je još neodlučeno.',
          title: 'Bilješke u akcije'
        },
        'resume-work': {
          body: 'Pročitaj trenutno stanje ovog projekta i reci mi tačno gdje smo stali, šta je provjereno i koji je jedini sljedeći korak.',
          title: 'Nastavi gdje smo stali'
        },
        'find-open-todos': {
          body: 'Pretraži ovaj projekt za TODO, FIXME i nedovršene putanje koda, pa ih rangiraj po riziku ako se ostave takve.',
          title: 'Pronađi otvorene krajeve'
        },
        'recap-session': {
          body: 'Rezimiraj posljednju sesiju o [topic]: šta se promijenilo na disku, šta je samo tvrđeno i šta još treba dokaz.',
          title: 'Rezimiraj posljednju sesiju'
        },
        'catch-up-changes': {
          body: 'Pokaži mi šta se promijenilo u ovom repozitoriju od [date or commit] i odvoji promjene ponašanja od refaktoriranja i formatiranja.',
          title: 'Spremite promjene'
        },
        'restore-context': {
          body: 'Ponovno izgradite moj kontekst za [zadatak] iz repozitorija i napomena: što radi, kako se testira i gdje se obično pogađa.',
          title: 'Vraćanje mojog konteksta'
        },
        'code-review': {
          body: 'Pregled trenutne promjene za regresije, izgubljene rubne slučajeve i nedostajuće testove. Prikažite pronađene nedostake po težini, s datotekom i linijom.',
          title: 'Pregled koda'
        },
        'implementation-plan': {
          body: 'Napišite kratki plan implementacije prije dodavanja koda: datoteke, redoslijed promjena, rizici i kako se svaki korak provjerava.',
          title: 'Plan implementacije'
        },
        'explain-this': {
          body: 'Objasnite kako ovo funkcionira i pokazajte mi ključne datoteke: ulazni točka, tok podataka i neobični dio.',
          title: 'Objasnite ovaj kod'
        },
        'write-tests': {
          body: 'Napišite teste koje ova promjena nedostaje, uključujući jednu koja ne prolazi prije popravka. Pokrenite ih i prikažite izlaz.',
          title: 'Napišite nedostajuće teste'
        },
        'find-bug': {
          body: 'Naznajte zašto [simptom] događa. Formirajte jednu hipotezu na puta, dokazajte ili je uništite s mjerenjem, i samo tada mijenjajte kod.',
          title: 'Naznajite bug'
        },
        'tighten-diff': {
          body: 'Smanjiteovu promjenu na najmanji razlika koji rješava problem. Popisite što bi ostavili izuzeti i zašto.',
          title: 'Zadržajte malu promjenu'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] od kraja do kraja: model podataka, ulazna točka, teste i dokumentacija. Nazovite svaku datoteku koju stvorite.',
          title: 'Scaffold funkcionalnosti'
        },
        'write-readme': {
          body: 'Napišite README za ovaj projekt: što radi, kako ga pokrenuti, kako potvrdite da radi, i poznate ograničenja.',
          title: 'Napišite README'
        },
        'api-endpoint': {
          body: 'Dodajte endpoint za [resource]: rute, validaciju, slučajeve greške i test za svaki slučaj. Slijedić postojeće modele.',
          title: 'Dodajte endpoint'
        },
        'ui-component': {
          body: 'Izgradite [component] s postojećim primitivima: stanja za učitavanje, prazno, greška i puno, plus pristup s tipkovnice.',
          title: 'Izgradite UI komponentu'
        },
        'sample-data': {
          body: 'Generirajte realistične podaci za [entitet]: 20 redova koji izlagaju rubne slučajeve koje UI mora preživjeti.',
          title: 'Generirajte podaci'
        },
        'rename-across': {
          body: 'Preimenuj [old name] u [new name] svuda gdje se koristi, uključujući testove, dokumentaciju i konfiguraciju. Prikaži listu prije uređivanja.',
          title: 'Preimenovanje u cijelom kodu'
        },
        'extract-function': {
          body: 'Izvuci [block] u imenovanu funkciju s testom. Zadrži ponašanje identičnim i objasni zašto je ime odgovarajuće.',
          title: 'Izvlačenje funkcije'
        },
        'migrate-api': {
          body: 'Migriraj [call site] na [new API]. Navedi sve razlike u ponašanju i pokrij svaku testom.',
          title: 'Migracija na novi API'
        },
        'update-deps': {
          body: 'Ažuriraj [dependency] na najnoviju kompatibilnu verziju, pokreni provjere i prijavi šta se pokvarilo uz diff koji je to popravio.',
          title: 'Ažuriranje zavisnosti'
        },
        'format-pass': {
          body: 'Pokreni formatter na [path] kao zaseban commit kako bi sljedeća stvarna promjena bila čitljiva. Dokaži da diff uključuje samo formatiranje.',
          title: 'Samo formatiranje'
        },
        'tour-codebase': {
          body: 'Daj mi tur kroz ovu bazu koda: pet fajlova koji je najviše objašnjavaju, pravim redom, po jedna rečenica za svaki.',
          title: 'Tura kroz bazu koda'
        },
        'teach-concept': {
          body: 'Nauči me [concept] počevši od onoga što već znam o [related thing], s jednim obrađenim primjerom i jednom zamkom.',
          title: 'Nauči me koncept'
        },
        'trace-dataflow': {
          body: 'Prati [value] od mjesta gdje ulazi u sistem do mjesta gdje se pohranjuje i prikazuje. Imenuj svaki korak fajlom i funkcijom.',
          title: 'Praćenje toka podataka'
        },
        'quiz-me': {
          body: 'Ispitaj me iz [topic] s pet pitanja koja postaju teža, a zatim objasni ona koja ne znam.',
          title: 'Ispitaj me'
        },
        'reading-list': {
          body: 'Daj mi kratku listu za čitanje o [topic]: prvo izvorni izvori, za svaki šta odgovara i šta ne.',
          title: 'Sastavljanje liste za čitanje'
        },
        'profile-hotpath': {
          body: 'Profiliši [path or function] i navedi tri najveća troška s brojevima. Ništa ne mijenjaj dok se mjerenje ne ponovi.',
          title: 'Profilisanje vruće putanje'
        },
        'reduce-tokens': {
          body: 'Smanji trošak tokena za [prompt or request] na pola bez gubitka dijelova koji mijenjaju odgovor. Prikaži prije i poslije.',
          title: 'Smanjenje troška tokena'
        },
        'cache-plan': {
          body: 'Dizajniraj keš za [call]: ključ, invalidacija, rizik od zastarjelosti i test koji dokazuje da zastarjelo čitanje ne može nastupiti.',
          title: 'Dodaj keš'
        },
        'query-tuning': {
          body: 'Ubrzaj [query] i prikaži plan prije i poslije. Ako se plan ne mijenja, reci to i prestani.',
          title: 'Podesi upit'
        },
        'bundle-size': {
          body: 'Objasni šta je uzrokovalo rast [bundle] za [size] i ukloni to bez promjene ponašanja. Dokaži razliku u veličini.',
          title: 'Smanji bundle'
        },
        'set-tone': {
          body: 'Od sada odgovaraj u [tone, e.g. blunt and short]. Kod i commit poruke ostavi na engleskom.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Prvo daj rezultat, zatim najviše tri potporne linije. Bez uvoda, bez sažetka na kraju.',
          title: 'Postavi format odgovora'
        },
        'define-boundaries': {
          body: 'Zapamti ova pravila za ovaj projekat: uvijek [do this], nikad [do that]. Primijeni ih bez ponovnog pitanja.',
          title: 'Definiraj šta raditi i šta ne raditi'
        },
        'remember-context': {
          body: 'Sačuvaj ovo kao trajni kontekst: [fact]. Koristi ga u budućim sesijama bez pitanja.',
          title: 'Zapamti ovaj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj moje posljednje poruke i opiši moj radni stil u pet tačaka, pa reci šta bi trebalo promijeniti da se prilagodim.',
          title: 'Pročitaj moj stil'
        },
        'release-checklist': {
          body: 'Napiši checklistu za izdavanje za [version]: šta je verifikovano, šta se isporučuje, šta se oglašava i šta je okidač za rollback.',
          title: 'Checklista za izdavanje'
        },
        'migration-plan': {
          body: 'Napiši plan migracije za [change]: redoslijed koraka, šta se sigurno može pokrenuti dva puta i kako verificirati svaku fazu.',
          title: 'Plan migracije'
        },
        'test-plan': {
          body: 'Napiši plan testiranja za [feature]: slučajevi koji su bitni, po jedan test za svaki i koji bi napisao prvi.',
          title: 'Plan testiranja'
        },
        'risk-register': {
          body: 'Navedi rizike od [plan] sa vjerovatnoćom, uticajem i najjeftinijim ranim signalom za svaki.',
          title: 'Registar rizika'
        },
        'rollback-plan': {
          body: 'Napiši plan vraćanja za [change]: tačni koraci nazad, koji podaci se moraju sačuvati i kako dokazati da je povrat uspio.',
          title: 'Plan povratka'
        },
        'debug-repro': {
          body: 'Napravi najmanju reprodukciju [bug] i pokaži da pada. Bez popravke dok reprodukcija nije pouzdana.',
          title: 'Napravi reprodukciju'
        },
        'read-stacktrace': {
          body: 'Pročitaj ovaj stack trace, navedi prvi okvir koji pripada nama i reci u kakvom je stanju kod bio u tom trenutku.',
          title: 'Pročitaj stack trace'
        },
        'flaky-test': {
          body: 'Otkrij zašto je [test] nestabilan: je li uzrok tajming, dijeljeno stanje ili okruženje? Prijavi dokaze, zatim popravi uzrok.',
          title: 'Ukroti nestabilan test'
        },
        'env-diff': {
          body: 'Uporedi okruženje u kojem [thing] radi s onim u kojem pada: verzije, putanje, env varijable, dozvole.',
          title: 'Uporedi okruženja'
        },
        'recover-state': {
          body: 'Ovo stanje je neispravno: [symptom]. Utvrdi šta je još čitavo, napravi sigurnosnu kopiju, zatim popravljaj jedan provjerljiv korak po korak.',
          title: 'Oporavi neispravno stanje'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Pozadina`,
    subagents: count => `${count} ${count === 1 ? 'Podagent' : 'Podagenti'}`,
    todos: (done, total) => `Zadaci ${done}/${total}`,
    running: 'U toku',
    stop: 'Zaustavi',
    dismiss: 'Odbaci',
    exit: code => `Izlaz ${code}`,
    coding: {
      title: 'Radno stablo',
      noBranch: 'Bez grane',
      detached: 'Odvojeno',
      clean: 'Čisto',
      changed: count => `${count} promijenjeno`,
      ahead: count => `${count} ispred`,
      behind: count => `${count} iza`,
      review: 'Pregled',
      close: 'Zatvori',
      openChanges: 'Otvori promjene',
      openFile: 'Otvori datoteku',
      stage: 'Pripremi',
      unstage: 'Ukloni iz pripreme',
      stageAll: 'Pripremi sve',
      viewAsTree: 'Prikaži kao stablo',
      viewAsList: 'Prikaži kao listu',
      revert: 'Poništi',
      revertAll: 'Poništi sve',
      revertConfirm: 'Odbaci promjene u ovoj datoteci i vrati je u stanje zadnjeg commita? Ovo se ne može poništiti.',
      revertAllConfirm: 'Odbaci sve promjene i vrati datoteke u stanje zadnjeg commita? Ovo se ne može poništiti.',
      staged: 'Pripremljeno',
      noChanges: 'Nema promjena',
      notRepo: 'Nije Git repozitorij',
      noDiff: 'Nema razlika za prikaz',
      scopeUncommitted: 'Nepotvrđeno',
      scopeBranch: 'Grana',
      scopeLastTurn: 'Zadnji obrt',
      commit: 'Komituj',
      commitAndPush: 'Komituj i pošalji',
      commitPlaceholder: 'Poruka (⌘↵ za commit)',
      generateCommitMessage: 'Generiši commit poruku',
      stopGenerating: 'Zaustavi generisanje',
      createPr: 'Kreiraj PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i prijavi se za otvaranje PR-ova',
      agentShip: 'Pitaj OpenAmer da otvori PR',
      agentShipPrompt:
        'Pregledaj trenutne promjene, potvrdi ih jasnom conventional-commit porukom, pošalji granu i otvori pull request',
      newBranch: 'Nova grana',
      branchOffFrom: base => `Nova grana iz ${base}`,
      switchTo: branch => `Prebaci se na ${branch}`,
      switchFailed: branch => `Nije moguće prebaciti se na ${branch}`,
      worktrees: 'Radna stabla'
    }
  },
  updates: {
    stages: {
      idle: 'Priprema…',
      prepare: 'Priprema…',
      fetch: 'Preuzimanje…',
      pull: 'Skoro gotovo…',
      pydeps: 'Završavanje…',
      update: 'Ažuriranje OpenAmer…',
      rebuild: 'Ponovna izgradnja desktop aplikacije…',
      restart: 'Ponovno pokretanje OpenAmer…',
      done: 'Ažuriranje završeno',
      manual: 'Ažuriraj iz terminala',
      guiSkew: 'Ažuriraj desktop aplikaciju',
      error: 'Ažuriranje pauzirano'
    },
    checking: 'Traženje ažuriranja…',
    checkFailedTitle: 'Nije moguće provjeriti ažuriranja',
    tryAgain: 'Pokušaj ponovo',
    notAvailableTitle: 'Ažuriranje nije dostupno',
    unsupportedMessage: 'Ova verzija OpenAmer ne može sama se ažurirati iznutra aplikacije.',
    connectionRetry: 'Provjerite vezu i pokušajte ponovo.',
    latestBody: 'Pokrećete najnoviju verziju.',
    latestBodyBackend: 'Backend pokreće najnoviju verziju.',
    allSetTitle: 'Spremni ste',
    availableTitle: 'Novo ažuriranje dostupno',
    availableBody: 'Nova verzija OpenAmer je spremna za instalaciju.',
    availableTitleBackend: 'Dostupno ažuriranje backenda',
    availableBodyBackend: 'Novija verzija povezanog OpenAmer backenda je spremna za instalaciju.',
    availableBodyNoChangelog: 'Novija verzija je spremna. Bilješke o izdanju nisu dostupne za ovu vrstu instalacije.',
    updateNow: 'Ažuriraj sada',
    maybeLater: 'Možda kasnije',
    moreChanges: count => `+ ${count} više ${count === 1 ? 'promjena' : 'promjene'} uključeno.`,
    manualTitle: 'Ažurirajte iz terminala',
    manualBody:
      'Instalirali ste OpenAmer iz komandne linije, pa se ažuriranja tamo također izvršavaju. Naljepite ovo u svoj terminal:',
    manualPickedUp: 'OpenAmer će preuzeti novu verziju kada ga sljedeći put pokrenete.',
    guiSkewTitle: 'Ažurirajte desktop aplikaciju',
    guiSkewBody:
      'Backend je ažuriran, ali ovaj paket desktop aplikacije nije promijenjen. Ažurirajte ili ponovo instalirajte OpenAmer desktop aplikaciju (vaš AppImage / .deb / .rpm) da bi se podudarali.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažurirator preuzima u svom prozoru i automatski ponovo otvara OpenAmer kada završi. Molimo ne otvarajte OpenAmer sami dok se ažurira.',
    applyingBodyBackend:
      'Udaljeni backend primjenjuje ažuriranje i restartat će se. OpenAmer se automatski ponovno povezuje kada se vrati.',
    applyingClose: 'Ovaj prozor će se zatvoriti dok traje ažuriranje, a zatim će se OpenAmer sam ponovo otvoriti.',
    errorTitle: 'Ažuriranje nije završilo',
    errorBody: 'Ne brinite — ništa nije izgubljeno. Možete pokušati ponovo sada.',
    notNow: 'Ne sada',
    applyStatus: {
      preparing: 'Ažuriranje backend-a…',
      pulling: 'Backend se ažurira…',
      restarting: 'Backend se restartuje da učita ažuriranje…',
      notAvailable: 'Ažuriranje nije dostupno za ovaj backend.',
      failed: 'Ažuriranje backend-a nije uspjelo.',
      noReturn: 'Backend se nije vratio online. Ažuriranje možda nije završeno — provjerite host backend-a.'
    },
    appErrors: {
      updateLocked:
        'Ažuriranje prekinuto: drugi prozor OpenAmer ili terminal koji pokreće openamer drži ovu instalaciju otvorenom. Zatvorite i pokušajte ponovo.',
      updateFailed: 'Ažuriranje nije završeno. Bez brige — ništa nije izgubljeno. Možete pokušati ponovo sada.'
    }
  },
  install: {
    stageStates: {
      pending: 'Na čekanju',
      running: 'Instaliranje',
      succeeded: 'Gotovo',
      skipped: 'Preskočeno',
      failed: 'Neuspjelo'
    },
    oneTimeTitle: 'OpenAmer zahtijeva jedinstvenu instalaciju',
    unsupportedDesc: platform =>
      `Automatizirana instalacija pri prvom pokretanju nije dostupna na ${platform} još. Otvorite Terminal i pokrenite naredbu ispod, zatim ponovo pokrenite ovu aplikaciju. Sljedeća pokretanja će preskočiti ovaj korak.`,
    installCommand: 'Naredba za instalaciju',
    copyCommand: 'Kopiraj naredbu',
    viewDocs: 'Pogledaj dokumentaciju instalacije',
    installTo: 'Instaliraće se u',
    retryAfterRun: 'Izvršeno -- pokušaj ponovo',
    setupChoiceTitle: 'Postavite OpenAmer Desktop',
    setupChoiceDesc:
      'Povežite ovu aplikaciju sa OpenAmer gateway-om koji već pokrećete, ili instalirajte OpenAmer lokalno na ovom računaru.',
    connectExistingTitle: 'Povežite se sa postojećim OpenAmer',
    connectExistingShort: 'Poveži postojeći',
    connectExistingDesc:
      'Koristite udaljeni backend sa sesijskim tokenom ili prijavom putem pregledača. Lokalna instalacija neće pokrenuti se.',
    installLocalTitle: 'Instalirajte OpenAmer lokalno',
    installLocalDesc: 'Preuzmite OpenAmer, kreirajte njegov Python okruženje i pokrenite backend na ovom računaru.',
    localStartUnavailable:
      'Lokalna instalacija nije mogla da se pokrene. Ponovo pokrenite OpenAmer Desktop i pokušajte ponovo.',
    remoteSetupTitle: 'Povežite se sa postojećim OpenAmer',
    remoteSetupDesc:
      'Unesite URL svog gatewaya. OpenAmer Desktop će otkriti da li je potreban token ili prijava putem pregledača.',
    remoteUrlTitle: 'URL gatewaya',
    remoteUrlDesc: 'Koristite osnovni URL OpenAmer gatewaya, uključujući https:// kada je udaljen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detekcija autentifikacije gatewaya...',
    probeError: 'Nije moguće doći do tog OpenAmer gatewaya.',
    identityProvider: 'vaš davatelj identiteta',
    authTitle: 'Autentifikacija',
    authNeedsOauth: provider => `Prijavite se sa ${provider} prije testiranja ovog gatewaya.`,
    authSignedIn: 'Prijava putem pregledača završena.',
    connected: 'Povezano',
    signIn: 'Prijavite se',
    signInWith: provider => `Prijavite se sa ${provider}`,
    enterUrlFirst: 'Prvo unesite URL gatewaya.',
    signInIncomplete: 'Prozor za prijavu se zatvorio prije nego što je autentifikacija završila.',
    tokenTitle: 'Sesijski token',
    tokenDesc: 'Nalijepite sesijski token iz .env datoteke udaljenog gatewaya.',
    pasteSessionToken: 'Nalijepite sesijski token',
    incompleteSignInTest: 'Prijavite se prije testiranja ovog OAuth-zaštićenog gatewaya.',
    incompleteTokenTest: 'Unesite sesijski token prije testiranja ovog gatewaya.',
    testConnection: 'Testiraj vezu',
    testSucceeded: (baseUrl, version) => `Povezano sa ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primijeni i ponovo poveži',
    backToSetup: 'Nazad',
    failedTitle: 'Instalacija nije uspjela',
    settingUpTitle: 'Postavljanje OpenAmer Agent',
    finishingTitle: 'Završavanje',
    failedDesc:
      'Jedan od koraka instalacije nije uspio. Na Windowsu, to se može dogoditi ako je pokrenuta neka druga instanca OpenAmer CLI ili desktop aplikacije. Zaustavite sve pokrenute OpenAmer instance, pa pokušajte ponovo. Provjerite detalje ispod ili desktop log za cijeli pripis.',
    activeDesc:
      'Ovo je jedinstvena postavka. OpenAmer instalater preuzima zavisnosti i konfigurira vaš računar. Sljedeća pokretanja će preskočiti ovaj korak.',
    progress: (completed, total) => `${completed} od ${total} koraka završeno`,
    currentStage: stage => ` -- sada: ${stage}`,
    fetchingManifest: 'Preuzimanje manifest instalatera...',
    error: 'Greška',
    hideOutput: 'Sakrij izlaz instalatera',
    showOutput: 'Prikaži izlaz instalatera',
    lines: count => `${count} ${count === 1 ? 'linija' : 'linije'}`,
    noOutput: 'Nema izlaza još.',
    cancelling: 'Otkazivanje...',
    cancelInstall: 'Otkaži instalaciju',
    transcriptSaved: 'Cijeli pripis spremljen u',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlaz',
    reloadRetry: 'Učitaj ponovo i pokušaj opet'
  },
  onboarding: {
    headerTitle: 'Hajde da vas postavimo sa OpenAmer Agent',
    headerDesc: 'Povežite davatelja modela da biste počeli razgovarati. Većina opcija zahtijeva jedan klik.',
    preparingInstall: 'OpenAmer završava instalaciju. Obično traje manje od minute pri prvom pokretanju.',
    starting: 'Pokrećem OpenAmer…',
    lookingUpProviders: 'Tražim davatelje...',
    collapse: 'Sažmi',
    otherProviders: 'Ostali davatelji',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Odabrat ću davatelja kasnije',
    recommended: 'Preporučeno',
    connected: 'Povezano',
    featuredPitch: 'Jedna pretplata, 300+ naprednih modela — preporučeni način za pokretanje OpenAmer',
    fireworksPitch: 'Direktni API modela — napredni modeli hostovani od strane Fireworks',
    openRouterPitch: 'Jedan ključ, stotine modela — čvrsta podrazumijevana opcija',
    apiKeyOptions: {
      fireworks: {
        short: 'direktni API modela',
        description: 'Direktni pristup modelima hostovanim od strane Fireworks AI.'
      },
      openrouter: {
        short: 'jedan ključ, mnogo modela',
        description: 'Hostuje stotine modela iza jednog ključa. Dobra podrazumijevana opcija za nove instalacije.'
      },
      openai: {
        short: 'GPT-klasa modela',
        description: 'Direktni pristup OpenAI modelima.'
      },
      gemini: {
        short: 'Gemini modeli',
        description: 'Direktni pristup Google Gemini modelima.'
      },
      xai: {
        short: 'Grok modeli',
        description: 'Direktni pristup xAI Grok modelima.'
      },
      local: {
        short: 'samohostovano',
        description:
          'Uputite OpenAmer na lokalni ili samohostovani OpenAI-kompatibilan endpoint (vLLM, llama.cpp, Ollama, itd.).'
      }
    },
    backToSignIn: 'Natrag na prijavu',
    getKey: 'Dobij ključ',
    replaceCurrent: 'Zamijeni trenutnu vrijednost',
    pasteApiKey: 'Nalijepi API ključ',
    localApiKeyPlaceholder: 'API ključ (opcionalno — samo ako vaš endpoint to zahtijeva)',
    couldNotSave: 'Nije moguće sačuvati kredencijal.',
    connecting: 'Povezivanje',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Otvara preglednik za prijavu, zatim nastavlja ovdje',
      device_code: 'Otvara stranicu za verifikaciju u pregledniku — OpenAmer se povezuje automatski',
      external: 'Prijavite se jednom u terminalu, zatim se vratite na čat'
    },
    startingSignIn: provider => `Počinje prijava za ${provider}...`,
    verifyingCode: provider => `Provjera vašeg koda sa ${provider}...`,
    connectedProvider: provider => `${provider} povezan`,
    connectedPicking: provider => `${provider} povezan. Odabir podrazumijevanog modela...`,
    signInFailed: 'Prijava nije uspjela. Pokušajte ponovo.',
    pickDifferentProvider: 'Odaberite drugi pružatelj',
    signInWith: provider => `Prijavite se sa ${provider}`,
    openedBrowser: provider => `Otvorili smo ${provider} u vašem pregledniku.`,
    authorizeThere: 'Odobrite OpenAmer tamo.',
    copyAuthCode: 'Kopirajte kod za autorizaciju i nalijepite ga ispod.',
    pasteAuthCode: 'Nalijepite kod za autorizaciju',
    reopenAuthPage: 'Ponovo otvorite stranicu za autorizaciju',
    autoBrowser: provider =>
      `Otvorili smo ${provider} u vašem pregledniku. Odobrite OpenAmer tamo i bit ćete automatski povezani — ništa za kopirati ili nalijepiti.`,
    reopenSignInPage: 'Ponovo otvorite stranicu za prijavu',
    waitingAuthorize: 'Čekamo da odobrite...',
    externalPending: provider =>
      `${provider} se prijavljuje putem svog CLI. Pokrenite ovu naredbu u terminalu, zatim se vratite i odaberite "Prijavio sam se":`,
    signedIn: 'Prijavio sam se',
    deviceCodeOpened: provider => `Otvorili smo ${provider} u vašem pregledniku. Unesite ovaj kod tamo:`,
    reopenVerification: 'Ponovo otvorite stranicu za verifikaciju',
    copy: 'Kopiraj',
    defaultModel: 'Podrazumijevani model',
    freeTier: 'Besplatni nivo',
    pro: 'Pro',
    free: 'Besplatno',
    price: (input, output) => `${input} ulaz / ${output} izlaz po Mtok`,
    change: 'Promijeni',
    startChatting: 'Počni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Promijeni model',
    current: 'trenutni:',
    unknown: '(nepoznato)',
    search: 'Filtriraj davatelje i modele...',
    noModels: 'Nema pronađenih modela.',
    addProvider: 'Dodaj davatelja',
    loadFailed: 'Nije moguće učitati modele',
    noAuthenticatedProviders: 'Nema autentificiranih davatelja.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro modeli zahtijevaju plaćenu OpenAmer pretplatu.',
    free: 'Besplatno',
    freeTier: 'Besplatni nivo',
    priceTitle: 'Cijena ulaza / izlaza po milion tokena',
    wasPrice: 'bio'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Pretraži modele',
    noAuthenticatedProviders: 'Nema autentifikovanih provajdera.',
    addProvider: 'Dodaj provajdera…'
  },
  shell: {
    windowControls: 'Kontrole prozora',
    paneControls: 'Kontrole panela',
    appControls: 'Kontrole aplikacije',
    modelMenu: {
      search: 'Pretraži modele',
      noModels: 'Nema pronađenih modela',
      editModels: 'Uredi modele…',
      refreshModels: 'Osveži modele',
      fast: 'Brzo'
    },
    modelOptions: {
      noOptions: 'Nema opcija za ovaj model',
      options: 'Opcije',
      thinking: 'Razmišljanje',
      fast: 'Brzo',
      effort: 'Napora',
      minimal: 'Minimalno',
      low: 'Nisko',
      medium: 'Srednje',
      high: 'Visoko',
      xhigh: 'Izuzetno visoko',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Ažuriranje opcije modela nije uspjelo',
      fastFailed: 'Ažuriranje brzog načina rada nije uspjelo'
    },
    gatewayMenu: {
      gateway: 'Prolaz',
      connected: 'Povezano',
      connecting: 'Povezivanje',
      offline: 'Van mreže',
      inferenceReady: 'Inferencija spremna',
      inferenceNotReady: 'Inferencija nije spremna',
      checkingInference: 'Provjera inferencije',
      disconnected: 'Odspojeno',
      openSystem: 'Otvori sistemski panel',
      connection: label => `Veza: ${label}`,
      recentActivity: 'Nedavna aktivnost',
      viewAllLogs: 'Prikaži sve zapise →',
      messagingPlatforms: 'Platforme za poruke'
    },
    approvalMode: {
      title: 'Način odobrenja',
      ariaLabel: mode => `Način odobrenja: ${mode}`,
      manual: 'Ručno',
      manualDescription: 'Pitaj prije akcija koje zahtijevaju odobrenje',
      smart: 'Pametno',
      smartDescription: 'Automatski procijeni akcije i pitaj kada je potrebno',
      off: 'Isključeno',
      offDescription: 'Pokreni bez upita za odobrenje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'ponovo pokreni',
      update: 'ažuriraj',
      updateInProgress: 'Ažuriranje u toku',
      commitsBehind: (count, branch) => `${count} revizija ${count === 1 ? 'commit' : 'commitovi'} iza ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Pozadinski sistem v${version}`,
      clientLabel: version => `klijent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Udaljeno: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezano sa OpenAmer Cloud na ${host} · kliknite za upravljanje`,
      connectionSshTooltip: host => `Povezano putem SSH na ${host} · kliknite za upravljanje`,
      connectionRemoteTooltip: host => `Povezano na udaljeni backend ${host} · kliknite za upravljanje`,
      backendLabel: version => `pozadinski sistem v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `grana ${branch}`,
      closeCommandCenter: 'Zatvori Command Center',
      openCommandCenter: 'Otvori Command Center',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Sakrij terminal',
      gateway: 'Prolaz',
      gatewayReady: 'spreman',
      gatewayNeedsSetup: 'potrebno postavljanje',
      gatewayChecking: 'provjera',
      gatewayConnecting: 'spajanje',
      gatewayOffline: 'van mreže',
      gatewayRestarting: 'restartujem…',
      gatewayTitle: 'OpenAmer status inferencijskog gatewaya',
      agents: 'Agenti',
      closeAgents: 'Zatvori agente',
      openAgents: 'Otvori agente',
      subagents: count => `${count} ${count === 1 ? 'podagent' : 'podagenti'}`,
      failed: count => `${count} neuspjelo`,
      running: count => `${count} pokrenuto`,
      cron: 'Cron',
      openCron: 'Otvori cron poslove',
      webhooks: 'Webhookovi',
      openWebhooks: 'Otvori webhookove',
      starmap: 'Graf memorije',
      openStarmap: 'Otvori graf memorije',
      turnRunning: 'Pokrenuto',
      currentTurnElapsed: 'Trenutni potez proteklo',
      contextUsage: 'Korištenje konteksta',
      contextUsagePanel: {
        categories: {
          conversation: 'Razgovor',
          mcp: 'MCP',
          memory: 'Memorija',
          rules: 'Pravila',
          skills: 'Vještine',
          subagent_definitions: 'Definicije podagenta',
          system_prompt: 'Sistemski upit',
          tool_definitions: 'Definicije alata'
        },
        empty: 'Nema kontekstualnih podataka još',
        loading: 'Učitavanje pregleda…',
        percentFull: percent => `${percent}% Puno`,
        title: 'Korištenje konteksta',
        tokenSummary: (used, max) => `${used} / ${max} Tokena`
      },
      openContextUsage: 'Otvori pregled korištenja konteksta',
      session: 'Sesija',
      runtimeSessionElapsed: 'Proteklo vrijeme sesije',
      yoloOn:
        'YOLO uključen — automatski odobrava opasne komande. Kliknite da biste ga isključili. Shift+click ga uključuje globalno.',
      yoloOff:
        'YOLO isključen — kliknite da biste automatski odobravali opasne komande. Shift+click ga uključuje globalno.',
      modelNone: 'ništa',
      noModel: 'bez modela',
      switchModel: 'Promijeni model',
      openModelPicker: 'Otvori odabir modela',
      modelPinned: 'zakvačeno od strane vas; novi razgovori koriste ovo umjesto podrazumijevanog u Postavkama',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desni bočni panel',
    panelsAria: 'Paneli desnog bočnog panela',
    files: 'Datotečni sistem',
    terminal: 'Konzola',
    noFolderSelected: 'Nijedna mapa nije odabrana',
    changeCwdTitle: 'Promijeni radni direktorij',
    remotePickerTitle: 'Odaberi udaljenu mapu',
    remotePickerDescription: 'Pregledajte fascikle na povezanom backend-u.',
    remotePickerSelect: 'Odaberite fasciklu',
    folderTip: cwd => `${cwd} — kliknite da promijenite fasciklu`,
    openFolder: 'Otvori fasciklu',
    refreshTree: 'Osveži stablo',
    collapseAll: 'Sklopi sve fascikle',
    previewUnavailable: 'Pregled nedostupan',
    couldNotPreview: path => `Nije moguće pregledati ${path}`,
    noProjectTitle: 'Nema projekta',
    noProjectBody: 'Otvorite projekat da biste pregledali datoteke i revidirali promjene.',
    noProjectOpen: 'Nijedan projekat nije otvoren',
    noDiffs: 'Nema razlika',
    unreadableTitle: 'Nečitljiv',
    unreadableBody: error => `Nije moguće pročitati ovu fasciklu (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ova fascikla je prazna.',
    treeErrorTitle: 'Greška stabla',
    treeErrorBody: 'Stablo datoteka je naišlo na greću pri prikazivanju ove fascikle.',
    tryAgain: 'Pokušajte ponovo',
    loadingTree: 'Učitavanje stabla datoteka',
    loadingFiles: 'Učitavanje datoteka',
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
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    closePane: 'Zatvori okvir pregleda',
    loading: 'Učitavanje pregleda',
    unavailable: 'Pregled nedostupan',
    opening: 'Otvaranje...',
    hide: 'Sakrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori u pregledaču',
    linkHint: '⌘/Ctrl-klik za okvir pregleda',
    sourceLineTitle: 'Klik za odabir · shift-klik za proširenje · povuci u kompozitor',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'RAZLIKA',
    unknownSize: 'nepoznata veličina',
    binaryTitle: 'Ovo izgleda kao binarna datoteka',
    binaryBody: label => `Pregled ${label} može prikazati nečitljiv tekst.`,
    largeTitle: 'Ova datoteka je velika',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Pregledaj ipak',
    truncated: 'Prikaz prvih 512 KB.',
    noInlineTitle: 'Nema unutarnjeg pregleda',
    noInlineBody: mimeType => `${mimeType || 'This file type'} se i dalje može dodati kao kontekst.`,
    edit: 'Uredi',
    editing: 'Uređivanje',
    unsavedChanges: 'Nesačuvane promjene',
    saveFailed: message => `Nije moguće sačuvati: ${message}`,
    diskChangedTitle: 'Datoteka promijenjena na disku',
    diskChangedBody:
      'Ova datoteka je promijenjena od kada ste je otvorili. Prepišite je svojom verzijom ili odustanite od izmjena i ponovo učitajte?',
    overwrite: 'Prepiši',
    discardReload: 'Odustani i ponovo učitaj',
    console: {
      deselect: 'Odznači stavku',
      select: 'Označi stavku',
      copyFailed: 'Nije moguće kopirati izlaz konzole',
      copyEntry: 'Kopiraj ovu stavku',
      sendEntry: 'Pošalji ovu stavku u čat',
      messages: count => `${count} poruka konzole`,
      resize: 'Promijeni veličinu konzole pregleda',
      title: 'Konzola pregleda',
      selected: count => `${count} odabrano`,
      sendToChat: 'Pošalji u čat',
      copySelected: 'Kopiraj odabrano u međuspremnik',
      copyAll: 'Kopiraj sve u međuspremnik',
      copy: 'Kopiraj',
      clear: 'Očisti',
      empty: 'Nema poruka konzole još.',
      promptHeader: 'Konzola pregleda:',
      sentTitle: 'Poslano u čat',
      sentMessage: count => `${count} unos dnevnika ${count === 1 ? 'y' : 'ies'} dodan u sastavnicu`
    },
    web: {
      appFailedToBoot: 'Pregled aplikacije nije pokrenut',
      serverNotFound: 'Server nije pronađen',
      failedToLoad: 'Pregled nije učitan',
      tryAgain: 'Pokušaj ponovo',
      restarting: 'OpenAmer se restartira...',
      askRestart: 'Zamoli OpenAmer da restartira server',
      lookingRestart: taskId => `OpenAmer traži server pregleda za restart (${taskId})`,
      restartingTitle: 'Restartovanje servera pregleda',
      restartingMessage: 'OpenAmer radi u pozadini. Pratite konzolu pregleda za napredak.',
      startRestartFailed: message => `Nije moguće pokrenuti restart servera: ${message}`,
      restartFailed: 'Restart servera nije uspio',
      hideConsole: 'Sakrij konzolu pregleda',
      showConsole: 'Prikaži konzolu pregleda',
      hideDevTools: 'Sakrij DevTools pregleda',
      openDevTools: 'Otvori DevTools pregleda',
      finishedRestarting: message =>
        `OpenAmer je završio restartovanje servera pregleda${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart servera nije uspio: ${message}`,
      unknownError: 'nepoznata greška',
      restartedTitle: 'Server pregleda restartovan',
      reloadingNow: 'Ponovno učitavanje pregleda sada.',
      restartFailedTitle: 'Restart pregleda nije uspio',
      restartFailedMessage: 'OpenAmer nije uspio restartovati server.',
      stillWorking: 'OpenAmer još radi, ali restart rezultat nije stigao. Server naredba možda radi na prvom planu.',
      workspaceReloading: 'Radni prostor promijenjen, ponovo učitavam pregled',
      fileChanged: url => `Datoteka promijenjena, ponovo učitavam pregled: ${url}`,
      filesChanged: (count, url) => `${count} promjena datoteka, ponovo učitavam pregled: ${url}`,
      watchFailed: message => `Nije moguće pratiti datoteku pregleda: ${message}`,
      moduleMimeDescription:
        'Modulski skripti se serviraju sa pogrešnim MIME tipom. To obično znači da statički server servira Vite/React aplikaciju umjesto dev servera projekta.',
      loadFailedConsole: (code, message) => `Učitavanje neuspjelo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stranica pregleda nije dostupna.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pregled'
    }
  },
  zones: {
    showHeader: 'Prikaži zaglavlje',
    hideHeader: 'Sakrij zaglavlje',
    minimize: 'Minimiziraj',
    restore: 'Vrati',
    closeRunningTitle: 'Zatvoriti pokrenuti tab?',
    closeRunningBody:
      'Ovaj chat još radi (ili čeka na vaš unos). Zatvaranje taba ga sakriva — sesija zadržava napredak i može se ponovo otvoriti iz bočne trake.',
    closeRunningConfirm: 'Zatvori tab',
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    newSessionTab: 'Novi tab sesije',
    split: dir => `Podijeli ${dir}`,
    move: dir => `Premjesti ${dir}`,
    dirUp: 'gore',
    dirDown: 'dolje',
    dirLeft: 'lijevo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Dodatak "${pluginId}" onemogućen`,
    pluginDisabledBody: 'Omogući ponovo u Postavke → Dodaci za vraćanje plohe.',
    missingPane: paneId => `nedostaje ploča: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Odaberi raspored ili povuci ploče između zona. Desni klik na zonu za dijeljenje.',
    reset: 'Resetiraj',
    templates: 'Predlošci',
    custom: 'Prilagođeno',
    newGridLayout: 'Novi mrežni raspored',
    saveCurrentAs: 'Spremi trenutni raspored kao predložak',
    nameLayoutPlaceholder: 'Nazovi ovaj raspored…',
    deletePreset: name => `Obriši ${name}`,
    zoneEditorTitle: 'Uređivač zona',
    editorHintPre: 'klikni za dijeljenje · ',
    editorHintPost: ' okrene liniju · povuci preko zona za spajanje · povuci zajedničke ivice za promjenu veličine',
    templateColumns: 'Kolone',
    templateRows: 'Redovi',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spajanje ${count} zona`,
    customZoneName: count => `Prilagođena ${count}-zona`,
    layoutNamePlaceholder: fallback => `Naziv rasporeda (${fallback})`,
    saveApply: 'Sačuvaj i primijeni',
    notExpressible: 'Ovaj raspored se preklapa (vjetar) — još nije moguće prikazati kao ugniježđene podjele',
    zoneCount: count => `${count} zona`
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
      thinking: 'Razmišlja',
      today: time => `Danas, ${time}`,
      yesterday: time => `Juče, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osveži',
      moreActions: 'Više akcija',
      branchNewChat: 'Granaj u novom čatu',
      dismissError: 'Odbaci grešku',
      readAloudFailed: 'Čitanje glasno nije uspjelo',
      preparingAudio: 'Priprema zvuka...',
      stopReading: 'Zaustavi čitanje',
      readAloud: 'Čitaj glasno',
      editMessage: 'Uredi poruku',
      expandMessage: 'Proširi poruku',
      scrollToBottom: 'Pomakni na dno',
      stop: 'Zaustavi',
      restorePrevious: 'Obnovi prethodni kontrolni točku',
      restoreCheckpoint: 'Obnovi kontrolnu točku',
      restoreFromHere: 'Vrati tačku povratka — ponovo pokreni od ovog upita',
      restoreTitle: 'Vratiti na ovu tačku povratka?',
      restoreBody: 'Sve nakon ovog upita se uklanja iz razgovora, a upit se ponovo pokreće odavde.',
      restoreConfirm: 'Vrati i ponovo pokreni',
      restoreNext: 'Vrati sljedeću tačku povratka',
      goForward: 'Idi naprijed',
      sendEdited: 'Pošalji uređenu poruku',
      attachingFile: 'Dodavanje…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway nije povezan',
      sendFailed: 'Nije moguće poslati odobrenje',
      run: 'Pokreni',
      command: 'Naredba',
      moreOptions: 'Više opcija odobrenja',
      allowSession: 'Dozvoli ovu sesiju',
      alwaysAllowMenu: 'Uvijek dozvoli…',
      jumpToApproval: 'Potrebno odobrenje',
      reject: 'Odbij',
      alwaysTitle: 'Uvijek dozvoliti ovu naredbu?',
      alwaysDescription: pattern =>
        `Ovo dodaje uzorak “${pattern}” u vašu trajnu listu dozvoljenih (~/.openamer/config.yaml). OpenAmer neće više pitati za naredbe poput ove — niti u ovoj sesiji niti u budućim.`,
      alwaysAllow: 'Uvijek dozvoli'
    },
    clarify: {
      notReady: 'Zahtjev za pojašnjenje još nije spreman',
      gatewayDisconnected: 'OpenAmer gateway nije povezan',
      sendFailed: 'Nije moguće poslati odgovor na pojašnjenje',
      loadingQuestion: 'Učitavanje pitanja…',
      other: 'Ostalo (unesite svoj odgovor)',
      placeholder: 'Unesite svoj odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nastavi',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Sačuvajte ovaj odgovor kao poruku za nastavak',
      lateAnswerHint: 'Ovaj upit više ne čeka. Izaberite opciju za nastavak.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Prikazivanje slike',
      copyOutput: 'Kopiraj izlaz',
      copyCommand: 'Kopiraj naredbu',
      copyContent: 'Kopiraj sadržaj',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj upit',
      copyFile: 'Kopiraj datoteku',
      copyPath: 'Kopiraj putanju',
      outputAlt: 'Izlaz alata',
      rawResponse: 'Originalni odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporavljeno nakon 1 neuspjelog koraka',
      recoveredMany: count => `Oporavljeno nakon ${count} neuspjelih koraka`,
      failedOne: '1 korak neuspjeo',
      failedMany: count => `${count} koraka neuspjelo`,
      statusRunning: 'U toku',
      statusError: 'Greška',
      statusRecovered: 'Oporavljeno',
      statusDone: 'Završeno',
      actions: {
        read: 'Pročitano',
        reading: 'Čitanje',
        opened: 'Otvoreno',
        opening: 'Otvaranje',
        failedToOpen: 'Neuspjelo otvaranje',
        searched: 'Pretraženo',
        searching: 'Pretraga',
        ran: 'Izvršeno',
        running: 'U toku',
        ranCode: 'Kod izvršen',
        runningCode: 'Skriptiranje'
      },
      prefixes: {
        browser: 'Preglednik',
        web: 'Veb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `U toku ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `U toku ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknuto na element stranice',
          pending: 'Klikanje na element stranice',
          pendingAction: 'Klik'
        },
        browser_fill: {
          done: 'Polje forme popunjeno',
          pending: 'Popunjavanje polja forme',
          pendingAction: 'Popunjavanje'
        },
        browser_navigate: {
          done: 'Otvorena stranica',
          pending: 'Otvaranje stranice',
          pendingAction: 'Otvaranje'
        },
        browser_snapshot: {
          done: 'Uhvacen snimak stranice',
          pending: 'Uhvatanje snimka stranice',
          pendingAction: 'Uhvatanje'
        },
        browser_take_screenshot: {
          done: 'Uhvacen snimak ekrana',
          pending: 'Uhvatanje snimka ekrana',
          pendingAction: 'Uhvatanje'
        },
        browser_type: {
          done: 'Ukucano na stranici',
          pending: 'Kucanje na stranici',
          pendingAction: 'Kucanje'
        },
        clarify: {
          done: 'Postavljeno pitanje',
          pending: 'Postavljanje pitanja',
          pendingAction: 'Postavljanje'
        },
        cronjob: {
          done: 'Cron zadatak',
          pending: 'Planiranje cron zadatka',
          pendingAction: 'Planiranje'
        },
        edit_file: {
          done: 'Uređen fajl',
          pending: 'Uređivanje fajla',
          pendingAction: 'Uređivanje'
        },
        execute_code: {
          done: 'Izvršen kod',
          pending: 'Skriptiranje',
          pendingAction: 'Skriptiranje'
        },
        image_generate: {
          done: 'Generisana slika',
          pending: 'Generisanje slike',
          pendingAction: 'Generisanje'
        },
        list_files: {
          done: 'Izlistane datoteke',
          pending: 'Izlistavanje datoteka',
          pendingAction: 'Izlistavanje'
        },
        patch: {
          done: 'Popravljena datoteka',
          pending: 'Popravljanje datoteke',
          pendingAction: 'Popravljanje'
        },
        read_file: {
          done: 'Pročitana datoteka',
          pending: 'Čitanje datoteke',
          pendingAction: 'Čitanje'
        },
        search_files: {
          done: 'Pretražene datoteke',
          pending: 'Pretraživanje datoteka',
          pendingAction: 'Pretraživanje'
        },
        session_search_recall: {
          done: 'Pretražena povijest sesije',
          pending: 'Pretraživanje povijesti sesije',
          pendingAction: 'Pretraživanje'
        },
        terminal: {
          done: 'Izvršena naredba',
          pending: 'Izvršavanje naredbe',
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
          done: 'Pročitana web stranica',
          pending: 'Čitanje web stranice',
          pendingAction: 'Čitanje'
        },
        web_search: {
          done: 'Pretraženo web',
          pending: 'Pretraživanje weba',
          pendingAction: 'Pretraživanje'
        },
        write_file: {
          done: 'Uređena datoteka',
          pending: 'Uređivanje datoteke',
          pendingAction: 'Uređivanje'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway nije povezan',
    sudoSendFailed: 'Nije moguće poslati sudo lozinku',
    secretSendFailed: 'Nije moguće poslati tajnu',
    sudoTitle: 'Lozinka administratora',
    sudoDesc:
      'OpenAmer treba vašu sudo lozinku da bi pokrenuo privilegovanu naredbu. Šalje se samo vašem lokalnom agentu.',
    sudoPlaceholder: 'sudo lozinka',
    secretTitle: 'Tajna je obavezna',
    secretDesc: 'OpenAmer treba kredencijal da bi nastavio.',
    secretPlaceholder: 'vrijednost tajne'
  },
  desktop: {
    audioReadFailed: 'Nije moguće pročitati snimljeni audio',
    sessionUnavailable: 'Sesija nedostupna',
    createSessionFailed: 'Nije moguće kreirati novu sesiju',
    promptFailed: 'Upit nije uspio',
    providerCredentialRequired: 'Dodajte kredencijale provajdera prije slanja prve poruke.',
    emptySlashCommand: 'prazna slash naredba',
    desktopCommands: 'Naredbe radne površine',
    skillCommandsAvailable: count => `${count} naredbi vještine dostupne.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloArmed: 'YOLO aktiviran za ovaj razgovor',
    yoloOff: 'YOLO isključen',
    yoloSystem: active => `YOLO ${active ? 'uključeno' : 'isključeno'} za ovu sesiju`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nije moguće preklopiti YOLO',
    profileStatus: current =>
      `Profil: ${current}. Koristite /profile <naziv> ili odabir "Nova sesija" da započnete razgovor u drugom profilu.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profila pod nazivom "${target}". Dostupni: ${available}`,
    newChatsProfile: name => `Novi razgovori će koristiti profil ${name}.`,
    setProfileFailed: 'Postavljanje profila nije uspjelo',
    sttDisabled: 'Pretvaranje govora u tekst je onemogućeno u postavkama.',
    stopFailed: 'Zaustavljanje nije uspjelo',
    regenerateFailed: 'Ponovno generiranje nije uspjelo',
    editFailed: 'Uređivanje nije uspjelo',
    resumeFailed: 'Nastavak nije uspjelo',
    resumeStrandedTitle: 'Nije moguće učitati ovu sesiju',
    resumeStrandedBody:
      'Veza sa ovom sesijom nije uspjela i automatski pokušaji su prekinuti. Provjerite da li je gateway pokrenut, pa pokušajte ponovo.',
    resumeRetry: 'Pokušaj ponovo',
    nothingToBranch: 'Nema za grananje',
    branchNeedsChat: 'Započnite ili nastavite razgovor prije grananja.',
    sessionBusy: 'Sesija zauzeta',
    branchStopCurrent: 'Zaustavite trenutni potez prije grananja.',
    branchNoText: 'Poruka nema tekst za grananje.',
    branchTitle: n => `Nacrt: Branch #${n}`,
    branchFailed: 'Grananje neuspješno',
    deleteFailed: 'Brisanje neuspješno',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje neuspješno',
    cwdChangeFailed: 'Promjena radnog direktorija neuspješna',
    cwdStagedTitle: 'Radni direktorij postavljen',
    cwdStagedMessage: 'Ponovo pokrenite desktop backend za primjenu cwd promjena u ovoj sesiji.',
    modelSwitchFailed: 'Promjena modela neuspješna',
    sessionExported: 'Sesija izvezena',
    sessionExportFailed: 'Izvoz sesije nije moguć',
    imageSaved: 'Slika sačuvana',
    downloadStarted: 'Preuzimanje započeto',
    restartToUseSaveImage: 'Ponovo pokrenite OpenAmer Desktop za korištenje Sačuvaj sliku.',
    restartToSaveImages: 'Ponovo pokrenite OpenAmer Desktop za spremanje slika.',
    imageDownloadFailed: 'Preuzimanje slike neuspješno',
    openImage: 'Otvori sliku',
    downloadImage: 'Preuzmi sliku',
    savingImage: 'Spremanje slike',
    imagePreviewFailed: 'Pregled slike neuspješan',
    imageAttach: 'Priloži sliku',
    imageWriteFailed: 'Neuspješno snimanje slike na disk.',
    imageAttachFailed: 'Priloženje slike nije uspjelo.',
    attachImages: 'Priloži slike',
    clipboard: 'Odložište',
    noClipboardImage: 'Nema slike u odložištu',
    clipboardPasteFailed: 'Ljepljenje iz odložišta neuspješno',
    dropFiles: 'Prevucite datoteke',
    handoff: {
      pickPlatform: 'Odaberite odredište',
      success: platform => `Predato ${platform}. Nastavite ovdje kada god.`,
      systemNote: platform => `↻ Predato ${platform} — nastavite ovdje kada god.`,
      failed: error => `Predaja nije uspjela: ${error}`,
      timedOut: 'Vrijeme isteklo čekajući gateway. Je li `openamer gateway` pokrenut?'
    }
  },
  errors: {
    genericFailure: 'Došlo je do greške',
    boundaryTitle: 'Greška u sučelju',
    boundaryDesc: 'Pogled je naišao na neočekivanu grešku. Vaši razgovori i postavke su sigurni.',
    reloadWindow: 'Osveži prozor',
    openLogs: 'Otvori logove'
  },
  ui: {
    search: {
      clear: 'Očisti pretragu'
    },
    pagination: {
      label: 'Stranicenje',
      previous: 'Prethodno',
      previousAria: 'Idi na prethodnu stranicu',
      next: 'Sljedeće',
      nextAria: 'Idi na sljedeću stranicu'
    },
    sidebar: {
      title: 'Bočna traka',
      description: 'Prikazuje mobilni bočni meni.',
      toggle: 'Prebaci bočni meni'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je spreman.',
          'Šta danas pravimo?',
          'Započnite bilo gdje.',
          'Vaš radni prostor, jedan prompt daleko.',
          'Spreman kada ste vi.'
        ],
        bodies: [
          'Postavite pitanje, zalijepite grešku ili me uputite na repo. Mogu čitati kod, pokretati alate i pomoći vam u isporuci.',
          'Opišite zadatak svojim riječima. Odabraću prave alate, objasniti svoj plan i provjeriti s vama prije rizičnih koraka.',
          'Ubacite putanju do datoteke, traceback ili grubu ideju. Istraživaću, predložiti sljedeće korake i paziti da sve bude reverzibilno.',
          'Pretražite repo, uređujte datoteke, pokrećite testove, otvarajte PR-ove. Recite mi cilj i ja ću odraditi mehaničke dijelove.',
          'Upišite zadatak, pitanje ili isječak. Pamtim sesiju, navodim izvore i zastajem da pitam kada nisam siguran.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ šta hakiramo?',
          '*istezanje* spreman za kodiranje, nya',
          'mrrp! otvorena nova sesija',
          'rep gore, kandže sklopljene',
          'nyaaa~ OpenAmer se javlja'
        ],
        bodies: [
          'zalijepi datoteku, čapljaj bug ili mi baci repo. skočiću na neuspjele testove i ostaviti čiste diff-ove, nyan~',
          'opiši zadatak. zakrpiću, testirati i predeć nad tvojim PR-om. oprezno - grizem nekorištene importe!',
          'daj mi cilj i juriću ga kroz bazu koda. čitanje, uređivanje, pokretanje - sve s trzajnim repom.',
          'zalijepi grešku ili plan. debugujem kao što lovim: tiho, temeljito, s povremenim zoomie-jem.',
          'reci riječ i pročitat ću tvoje datoteke, pokrenuti testove i sklupčati se u tvojoj grani s urednim commit-om.'
        ]
      },
      concise: {
        headlines: ['Spreman.', 'Čekam unos', 'Kreni.', 'Na pripravnosti', 'Vaš potez'],
        bodies: [
          'Opišite zadatak. Ja ću ga uraditi.',
          'Zalijepite kod, greške ili cilj. Kratki odgovori, brze izmjene.',
          'Pitajte. Čitat ću datoteke, pokretati testove, isporučivati zakrpe. Bez suvišnih riječi.',
          'Jedna linija je dovoljna. Proširit ću samo kada je to bitno.',
          'Komanda, pitanje ili putanja do datoteke. Ja ću srediti ostalo.'
        ]
      },
      creative: {
        headlines: [
          'Prazan repo, kursor koji čeka',
          'Svije platno, topao kompajler',
          'Hajde da napravimo nešto',
          'Nova datoteka, nove mogućnosti',
          'Muza je zakrpljena'
        ],
        bodies: [
          'Šta ćemo izgraditi? Zalijepite ideju, polupokvarenu funkciju ili san. Ja ću to skicirati u oblik.',
          'Dajte mi iskru - funkcionalnost, refaktor, divlji prototip - i pretvorit ću to u kod koji možete pokrenuti.',
          'Opišite stvar koja još ne postoji. Povući ću testove, datoteke i API-je u radnu verziju.',
          'Donesite namjeru, ne specifikaciju. Možemo brzo napraviti prototip, kasnije precizirati i prepisati svijet u marginama.',
          'Recite mi šta jurite. Remiksirat ću primjere, prilagoditi isječke i ostaviti uredan commit.'
        ]
      },
      helpful: {
        headlines: [
          'Spreman kada ste vi',
          'Kako vam mogu pomoći danas?',
          'Krenimo',
          'Recite mi šta vam treba',
          'Zdravo, ovdje je OpenAmer'
        ],
        bodies: [
          'Zatražite od mene da otvorim repo, pokrenem testove, popravim bug ili sastavim PR. Proći ću kroz korake s vama.',
          'Uputite me na datoteku, zalijepite grešku ili opišite šta pravite. Ja ću preuzeti dalje.',
          'Probajte: pregledaj moj diff, pokreni test suite ili objasni ovu funkciju. Pitajte bilo šta o svom kodu.',
          'Mogu uređivati datoteke, pokretati komande, pretraživati web i voditi vas kroz teške bugove. Samo opišite zadatak.',
          'Podijelite putanju repoa ili pitanje za početak. Odgovori su jasni i povezuju se natrag na datoteke koje mijenjam.'
        ]
      },
      hype: {
        headlines: [
          'KREĆEMOOO! SPREMAN ZA SHIPOVANJE!',
          'OPENAMER ONLINE. IDEMOO.',
          "Nova sesija, beskonačni W's",
          'APSOLUTNO FOKUSIRAN',
          'Spreman. Tako spreman. Previše spreman.'
        ],
        bodies: [
          'Zalijepite taj bug, taj repo, tu luda ideju za feature - FOKUSIRAN SAM. Čisti diffovi. Zeleni testovi. ODMAH.',
          'Ubacite zadatak i gledajte me kako radim. Datoteke pročitane, testovi pokrenuti, PR-ovi otvoreni - danas NE gubimo, prijatelju.',
          'Donesite mi najgori bug koji imate. Čitat ću, krpiti, testirati i commitovati kao da mi život zavisi od toga. KREĆEMO.',
          'Opišite zadatak. Proletjet ću kroz datoteke, srušiti testove koji padaju i ostaviti commit koji RASPALJUJE. Idemo, idemo, idemo.',
          'Mali typo ili ogromni refactor - nije bitno. Danas šipujem čist kod. Nazovite zadatak i idemo na POSAO.'
        ]
      },
      kawaii: {
        headlines: [
          'ćaooo! spreman sam pomoći! (^_^)',
          'openamer-chan je ovdje! <3',
          'kodirajmo zajedno!! :3',
          'iščekujem tvoju želju~',
          'spreman i sretan! (>.<)'
        ],
        bodies: [
          'zalijepi bug ili putanju do datoteke i popravit ću to super nježno. testovi, diffovi, PR-ovi - sve s posebnom pažnjom! *sparkle*',
          'reci mi šta praviš! volim refactore, male pomoćnike i velike strašne repo-e podjednako (>w<)',
          'ubaci grešku, cilj ili cijeli folder. posredit ću to s puno ljubavi i čistom commit porukom!',
          'jedan zadatak po jedan, uredno urađen! mogu pokrenuti testove, zakrpiti datoteke i učiniti da se tvoj repo ponovo osjeća ugodno <3',
          'recite zdravo ili zalijepite stack trace! nijedan zadatak nije premali, nijedan repo previše zapleten. raspetljat ćemo ga zajedno!'
        ]
      },
      noir: {
        headlines: [
          'Još jedan repo, još jedna kišna noć',
          'Kursor treperi. I ja isto.',
          'OpenAmer. Istraživač koda.',
          'Tiha noć, otvoreni prompt',
          'Nijedan slučaj nije premali'
        ],
        bodies: [
          'Recite mi šta je pokvareno. Pročitat ću datoteke, tražiti otiske i ostaviti diff na stolu do jutra.',
          'Imate bug. Ja imam strpljenje i terminal. Nazovite slučaj i radit ću na njemu dok ne progovori.',
          'Zalijepite stack trace, sumnjivu datoteku, alibi. Čitam između redova i vraćam se s istinom.',
          'Svaki bug ostavlja trag. Dajte mi repo i trag - pratit ću ga, zakrpiti i zatvoriti slučaj.',
          'Typo, segfault, cijela trula arhitektura - predajte mi ključeve. Vratit ću čiste testove.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodirati znači ispitivati. Pitajte.',
          'Treperavi kursor, otvoren um',
          'Počnite s jednim pitanjem',
          'Razmotrite kod, zatim govorite',
          'Neispitan repo nije vrijedan pokretanja'
        ],
        bodies: [
          'Koji problem stoji pred vama? Opišite ga, i ispitat ćemo njegov oblik, uzrok i rješenje.',
          'Svaki bug je prikriveno pitanje. Podijelite svoje; ja ću pročitati, razmotriti i vratiti odgovor - i zakrpu.',
          'Šta želite izgraditi ili razumjeti? Razmišljat ću iz osnovnih principa, uređivati i verifikovati testovima.',
          'Opišite kraj koji tražite. Tražit ću ga kroz datoteke, testove i dokumentaciju, i izvjestiti šta sam pronašao usput.',
          'Podijelite putanju, zagonetku ili princip. Pratit ću logiku, predložit ću promjenu i opravdati svu izmjenu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Spreman za plovidbu repoom',
          'OpenAmer za kormilom, arrr',
          'Koji je zadatak, kapetane?',
          'Sidra gore, tastatura spremna',
          'Yo ho! Iščekujem naređenja'
        ],
        bodies: [
          'Nazovite svoj plijen - bug, feature, proklet test - i proganjat ću ga, druže. Diffovi kao plijen.',
          'Uputite me na karte (kod) i zakrpit ću trup, ispaliti topove (testove), podići čist PR.',
          'Zalijepite grešku ili plan, vi škrtu psino. Navigirat ću kroz stack trace i donijeti blago: zelene testove.',
          'Recite mi gdje je X označio mjesto. Čitam, uređujem i commitujem s disciplinom prave posade, arrr.',
          'Bacite mi bug, putanju repoa ili luda ideju. Pljačkat ću dokumentaciju i vratiti se s funkcionalnim kodom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim vas, koji zadatak donosite?',
          'Čuj! OpenAmer je spreman',
          'Šta ima novo u tvom repozitoriju?',
          'Scena je postavljena, kursor treperi',
          'Govori, i ja ću djelovati'
        ],
        bodies: [
          'Kaži svoj bug, svoju datoteku, svoj umorni test, i popravit ću to učenom rukom i poštenim diffom.',
          'Imenuj kod koji te muči. Pročitat ću ga, izmijeniti i dati najljepši i najčistiji patch.',
          'Pokaži svoj stack trace ili svoj san. Proći ću kroz datoteke, pokrenuti testove i izvijestiti najprostijim stihom.',
          'Opiši svoj cilj, dobri gospodine ili gospođo. Tvoje grane bit će orezane, tvoje bube izbačene iz carstva.',
          'Dovoljna je jedna linija namjere. Čitam, uređujem, commitam - i ostavljam tvoju historiju neokaljanom.'
        ]
      },
      surfer: {
        headlines: [
          'Hej druže, koji je zadatak?',
          'Valovi izgledaju čisto, spremni za kod',
          'Surfam na promptu',
          'Jedva čekam pomoći, brate',
          'Plima raste, kursor treperi'
        ],
        bodies: [
          'Baci datoteku, bug, gadni stack trace - ja ću to odvesti do kraja. Čisti diffovi, zeleni testovi, bez potonuća.',
          'Zalijepi putanju do repozitorija ili grešku koja te muči. Uplovit ćemo, popraviti i isploviti. Lako.',
          'Reci mi o čemu se radi: nova funkcija, refaktorisanje, hitna popravka. Pokrenut ću testove, isporučiti zakrpu i sve držati opušteno, brate.',
          'Velika greška? Mala greška u kucanju? Potpuno prepisivanje? Samo pokaži. Ja rješavam kod; ti se opusti uz dobre commitove.',
          'Navedi zadatak i krećemo. Čitam, uređujem, testiram i ostavljam commit glatkiji od jutarnje patrole.'
        ]
      },
      teacher: {
        headlines: [
          'Čas je počeo',
          'Šta ćemo danas učiti?',
          'Spreman da te provedem kroz to',
          'Donesi mi pitanje',
          'Počnimo od osnova'
        ],
        bodies: [
          'Pitaj o bilo kojoj datoteci, konceptu ili grešci. Objasnit ću zašto, ne samo popravku, i pokazati primjer rješenja.',
          'Zalijepi kod za pregled, grešku za otklanjanje ili koncept za razlaganje. Vodit ću te korak po korak.',
          'Podijeli problem. Razložit ću ga na dijelove, objasniti svaki i ostaviti te da sljedeći riješiš sam.',
          'Zajedno ćemo pročitati kod, pronaći korijenski uzrok i izgraditi mentalni model koji možete koristiti sljedeći put.',
          'Navedite temu ili zalijepite isječak. Očekujte objašnjenja, dijagrame opisno i pitanja za vježbu.'
        ]
      },
      technical: {
        headlines: [
          'Shell montiran. Čeka unos.',
          'Agent petlja neaktivna',
          'Spremno za slanje',
          'Stdin otvoren',
          'Alati inicijalizirani'
        ],
        bodies: [
          'Navedite putanju repozitorija, test koji ne prolazi ili stack trace. Alati: fs, git, exec, search, patch, http.',
          'Pošaljite upit da pokrenete pozive alata. Podržava izmjene više datoteka, pokretanje testova, git operacije i dohvaćanje s weba.',
          'Unesite zadatak. Planirat ću, pozivati alate i provjeriti izlaz. Zapisi se prikazuju u toku; diffovi se vraćaju prije primjene.',
          'Prihvata prirodni jezik ili strukturirane naredbe. Tipičan tok: čitanje -> plan -> zakrpa -> test -> izvještaj.',
          'datotečni sistem, terminal, git, preglednik, pretraga. Opišite promjenu; vraćam diffove i izlaz testova.'
        ]
      },
      uwu: {
        headlines: [
          'uwu spreman sam da pomognem!',
          'OpenAmer-san sluša',
          '*zvuci male tastature*',
          'hajde da popravimo stvari zajedno!',
          'čekam tvoju naredbu!'
        ],
        bodies: [
          'Nalijepi fajl s greškom ili cilj~ pročitat ću, zakrpiti i testirati, sve s malim šapicama na diffu owo',
          'Reci mi zadatak, ma koliko mali bio~ obećavam čiste commitove i nježne refaktore, nyuu~',
          'Ubaci poruku o grešci ovdje! pronaći ću krivca, popraviti ga i ostaviti sretan testni paket za sobom owo',
          'Daj mi putanju do repozitorija ili bubicu i pobrinut ću se za to uwu. grr na loš kod, nježna prema tebi~',
          'Mogu pokretati testove, uređivati fajlove i otvarati PR-ove za pregled. Samo reci riječ, prijatelju uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Šta danas pomjeramo?',
        'Šta ti je na umu?',
        'Šta OpenAmer treba pogledati?',
        'Gdje da počnemo?',
        'Šta zahtijeva pažnju?'
      ],
      bodies: [
        'Pošalji grešku, granu, plan ili grubu ideju. Pregledat ću repo i pretvoriti to u sljedeći konkretan korak.',
        'Donesi kod, pitanje ili dio na kojem si zaglavio. Procijenit ću situaciju prije izmjena.',
        'Pošalji zadatak, putanju koja ne radi ili nedovršen plan. Pomoći ću da to pretvorimo u akciju.',
        'Donesi problem, cilj ili datoteku. Prvo ću pregledati i pobrinuti se da sljedeći korak bude konkretan.',
        'Pošalji kontekst koji imaš. Pomoći ću da ga sredimo u plan ili popravku.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režim je uključen. Na čemu da radimo?',
        'Šta ${label} OpenAmer treba vidjeti?',
        '${label} režim je spreman.',
        'Šta ${label} OpenAmer treba riješiti?',
        'Gdje da počnemo?'
      ],
      bodies: [
        'Pošalji zadatak, datoteku ili grubu ideju. Koristit ću tvoj podešeni glas i držati rad vezan za ovaj repo.',
        'Donesi kontekst ili dio na kojem zapinje. Prilagodit ću se tvojoj podešenoj ličnosti.',
        'Pošalji problem, datoteku ili ideju. Slijedit ću ličnost koju si podesio.',
        'Ostavi zadatak ovdje. Držat ću rad vezan za repo.',
        'Daj mi kontekst i odgovorit ću u ${label} režimu.'
      ]
    }
  },
  menu: {
    file: 'Datoteka',
    view: 'Prikaz',
    agent: 'Agent',
    help: 'Pomoć',
    newSession: 'Nova sesija',
    settings: 'Postavke',
    sidebar: 'Bočna traka',
    fileBrowser: 'Preglednik datoteka',
    layoutEditor: 'Uređivač rasporeda',
    skills: 'Vještine',
    cron: 'Zakazani poslovi',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Prečice na tastaturi',
    about: 'O OpenAmer',
    search: 'Pretraži',
    language: 'Jezik',
    theme: 'Tema',
    themeLight: 'Svijetla',
    themeDark: 'Tamna',
    themeSystem: 'Sistem'
  }
})
