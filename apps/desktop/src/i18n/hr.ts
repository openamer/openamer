import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/hr'

// hr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const hr = defineLocale({
  common: {
    apply: 'Primijeni',
    back: 'Natrag',
    save: 'Spremi',
    saving: 'Spremanje…',
    cancel: 'Odustani',
    change: 'Promijeni',
    choose: 'Odaberi',
    clear: 'Očisti',
    close: 'Zatvori',
    collapse: 'Skupi',
    confirm: 'Potvrdi',
    connect: 'Poveži se',
    connecting: 'Povezivanje',
    continue: 'Nastavi',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Kopiranje nije uspjelo',
    delete: 'Izbriši',
    docs: 'Dokumentacija',
    done: 'Završeno',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Nije uspjelo',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Učitavanje…',
    notSet: 'Nije postavljeno',
    refresh: 'Osvježi',
    remove: 'Ukloni',
    replace: 'Zamijeni',
    retry: 'Pokušaj ponovno',
    run: 'Pokreni',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    tryHint: term => `Pokušajte „${term}”`,
    on: 'Uključeno',
    off: 'Isključeno'
  },
  fileMenu: {
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u File Exploreru',
    revealFileManager: 'Otvori u upravitelju datoteka',
    revealInSidebar: 'Prikaži u stablu datoteka',
    copyPath: 'Kopiraj putanju',
    copyRelativePath: 'Kopiraj relativnu putanju',
    rename: 'Preimenuj…',
    delete: 'Izbriši',
    renameTitle: 'Preimenuj',
    renameLabel: 'Novi naziv',
    deleteTitle: name => `Izbrisati ${name}?`,
    deleteBody: 'Premjestit će se u Smeće — tamo ga možete vratiti.',
    pathCopied: 'Putanja kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop je spreman',
    desktopBootFailedWithMessage: message => `Pokretanje radne površine nije uspjelo: ${message}`,
    steps: {
      connectingGateway: 'Povezivanje s gatewayom radne površine',
      loadingSettings: 'Učitavanje postavki OpenAmera',
      loadingSessions: 'Učitavanje nedavnih sesija',
      startingDesktopConnection: 'Pokretanje veze radne površine',
      startingOpenAmerDesktop: 'Pokretanje OpenAmer Desktopa…'
    },
    errors: {
      backgroundExited: 'OpenAmer pozadinski proces je završio.',
      backgroundExitedDuringStartup: 'OpenAmer pozadinski proces je završio tijekom pokretanja.',
      backendStopped: 'Pozadinski sustav je zaustavljen',
      desktopBootFailed: 'Pokretanje radne površine nije uspjelo',
      gatewayConnectionLost: 'Veza s gatewayom izgubljena',
      gatewaySignInRequired: 'Potrebna prijava na gateway',
      ipcBridgeUnavailable: 'IPC most radne površine nije dostupan.'
    },
    failure: {
      title: 'OpenAmer se nije uspio pokrenuti',
      description:
        'Pozadinski gateway se nije pokrenuo. Isprobajte jedan od koraka za oporavak u nastavku. Ovdje ništa ne briše vaše razgovore ni postavke.',
      remoteTitle: 'Potrebna prijava na udaljeni gateway',
      remoteDescription:
        'Vaša sesija udaljenog tapeya je istekla. Prijavite se ponovno kako biste se vratili na vezu. Ovdje ništa ne briše vaše razgovore ni postavke.',
      retry: 'Pokušaj ponovno',
      repairInstall: 'Popravi instalaciju',
      useLocalGateway: 'Koristi lokalni gateway',
      gatewaySettings: 'Postavke tapeya',
      back: 'Natrag',
      openLogs: 'Otvori zapise',
      repairHint: 'Popravak ponovno pokreće instalacijski program i na novom računalu može potrajati nekoliko minuta.',
      remoteSignInHint: signInLabel =>
        `Odjavljuje spremljenu sesiju udaljenog preglednika i zatim otvara ${signInLabel}. Koristite „Koristi lokalni gateway” za prelazak na uključeni pozadinski sustav.`,
      signOutAndSignIn: 'Odjavi se i prijavi',
      remoteFailureHint: 'Provjerite URL i prijavu u postavkama tapeya ili prijeđite na lokalni gateway.',
      hideRecentLogs: 'Sakrij nedavne zapise',
      showRecentLogs: 'Prikaži nedavne zapise',
      signedInTitle: 'Prijavljeni ste',
      signedInMessage: 'Ponovno povezivanje s udaljenim gatewayom…',
      signInIncompleteTitle: 'Nepotpuna prijava',
      signInIncompleteMessage: 'Prozor za prijavu zatvorio se prije završetka autentikacije.',
      signInFailed: 'Prijava nije uspjela',
      signInToRemoteGateway: 'Prijavi se na udaljeni gateway',
      signInWithProvider: provider => `Prijavi se putem ${provider}`,
      identityProvider: 'svog davatelja identiteta'
    }
  },
  notifications: {
    region: 'Obavijesti',
    hide: 'Sakrij',
    show: 'Prikaži',
    more: count => `još ${count} ${count === 1 ? 'obavijest' : 'obavijesti'}`,
    clearAll: 'Očisti sve',
    dismiss: 'Odbaci obavijest',
    details: 'Detalji',
    copyDetail: 'Kopiraj pojedinost',
    copyDetailFailed: 'Nije bilo moguće kopirati pojedinost obavijesti',
    backendOutOfDateTitle: 'Pozadinski sustav je zastario',
    backendOutOfDateMessage:
      'Vaš OpenAmer pozadinski sustav stariji je od ove verzije radne površine i možda neće raditi ispravno. Ažurirajte ga kako biste ih uskladili.',
    installMethodUnsupportedTitle: 'Način instalacije nije podržan',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Ažuriranje je spremno',
    updateReadyMessage: count => `${count} nova izmjena${count === 1 ? 'promjena' : 'promjene'} dostupna.`,
    seeWhatsNew: 'Pogledaj novosti',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT zahtijeva ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs je odbio API ključ (401).',
      gatewayAuthFailed: 'Autentikacija na gatewayu nije uspjela — provjerite svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Pozadinski sustav radne površine odbio je taj zahtjev (405 Method Not Allowed). Pokušajte ponovno pokrenuti OpenAmer Desktop.',
      microphonePermission: 'Dozvola za mikrofon je odbijena.',
      openaiRejectedApiKey: 'OpenAI je odbio API ključ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS zahtijeva VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurirajte pretvaranje govora u tekst za korištenje glasovnog načina.',
      couldNotStartSession: 'Nije bilo moguće pokrenuti glasovnu sesiju',
      microphoneAccessDenied: 'Pristup mikrofonu je odbijen.',
      microphoneConstraintsUnsupported: 'Ograničenja mikrofona nisu podržana na ovom uređaju.',
      microphoneFailed: 'Greška mikrofona',
      microphoneInUse: 'Mikrofon već koristi druga aplikacija.',
      microphonePermissionDenied: 'Dozvola za mikrofon je odbijena.',
      microphoneStartFailed: 'Nije bilo moguće pokrenuti snimanje mikrofona.',
      microphoneUnsupported: 'Ovo okruženje ne podržava snimanje mikrofona.',
      noMicrophone: 'Mikrofon nije pronađen.',
      noSpeechDetected: 'Govor nije otkriven',
      playbackFailed: 'Reprodukcija glasa nije uspjela',
      recordingFailed: 'Snimanje glasa nije uspjelo',
      transcriptionFailed: 'Transkribiranje glasa nije uspjelo',
      transcriptionUnavailable: 'Transkribiranje glasa još nije dostupno.',
      tryRecordingAgain: 'Pokušajte snimiti ponovno.',
      unavailable: 'Glas nije dostupan'
    },
    native: {
      approvalTitle: 'Potrebno odobrenje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Potreban unos',
      inputBody: 'OpenAmer čeka vaš odgovor.',
      turnDoneTitle: 'OpenAmer je završio',
      turnDoneBody: 'Odgovor je spreman.',
      turnErrorTitle: 'Potez nije uspio',
      backgroundDoneTitle: 'Pozadinski zadatak je dovršen',
      backgroundFailedTitle: 'Pozadinski zadatak nije uspio',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko renderiranje aktivno — otkriven je udaljeni zaslon (${reason}). GPU ubrzanje je onemogućeno da se spriječi treperenje.`
  },
  billingBlock: {
    titleOpenamer: 'Nema OpenAmer kredita',
    titleProvider: provider => `Nema kredita — ${provider}`,
    fallbackMessage: 'Vaš račun nema kredita. Dodajte kredite za nastavak.',
    openBilling: 'Otvori naplatu',
    addCredits: 'Dodaj kredite',
    dismiss: 'Odbaci'
  },
  titlebar: {
    hideSidebar: 'Sakrij bočnu traku',
    showSidebar: 'Prikaži bočnu traku',
    search: 'Pretraži',
    searchTitle: 'Pretraži sesije, prikaze i radnje',
    swapSidebarSides: 'Zamijeni stranu bočne trake',
    swapSidebarSidesTitle: 'Zamijeni strane sesija i preglednika datoteka',
    hideRightSidebar: 'Sakrij desnu bočnu traku',
    showRightSidebar: 'Prikaži desnu bočnu traku',
    muteHaptics: 'Isključi haptiku',
    unmuteHaptics: 'Uključi haptiku',
    openSettings: 'Otvori postavke',
    openStarmap: 'Otvori graf memorije',
    openKeybinds: 'Tipkovnički prečaci',
    layoutEditor: 'Uređivač rasporeda',
    layoutEditorTitle: 'Uređivač rasporeda — ⌘-klik resetira raspored',
    minimize: 'Minimiziraj',
    maximize: 'Maksimiziraj',
    closeWindow: 'Zatvori'
  },
  keybinds: {
    title: 'Tipkovnički prečaci',
    subtitle: open => `Kliknite prečac za promjenu dodjele · ${open} ponovno otvara ovaj panel.`,
    search: 'Pretraži prečace…',
    rebind: 'Promijeni dodjelu',
    reset: 'Vrati na zadano',
    resetAll: 'Vrati sve',
    pressKey: 'Pritisnite tipku…',
    set: 'postavi',
    conflictWith: label => `Također dodijeljeno “${label}”`,
    categories: {
      composer: 'Sastavljač',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Prikaz'
    },
    actions: {
      'keybinds.openPanel': 'Otvori tipkovničke prečace',
      'nav.commandPalette': 'Otvori paletu naredbi',
      'nav.commandCenter': 'Otvori središte naredbi',
      'nav.settings': 'Otvori postavke',
      'nav.profiles': 'Otvori profile',
      'nav.skills': 'Otvori vještine',
      'nav.messaging': 'Otvori razmjenu poruka',
      'nav.artifacts': 'Otvori artefakte',
      'nav.cron': 'Otvori zakazane poslove',
      'nav.agents': 'Otvori agente',
      'session.new': 'Nova sesija',
      'session.newTab': 'Kartica nove sesije',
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
      'session.togglePin': 'Prikvači / otkvači trenutnu sesiju',
      'workspace.newWorktree': 'Novo radno stablo',
      'composer.focus': 'Fokusiraj sastavljač',
      'composer.modelPicker': 'Otvori birač modela',
      'composer.voice': 'Pokreni / zaustavi glasovni razgovor',
      'view.toggleSidebar': 'Prikaži/sakrij bočnu traku sesija',
      'view.toggleRightSidebar': 'Prikaži/sakrij preglednik datoteka',
      'view.toggleReview': 'Prikaži/sakrij okno za pregled',
      'view.showFiles': 'Prikaži preglednik datoteka',
      'view.showTerminal': 'Prikaži/sakrij terminal',
      'view.newTerminal': 'Novi terminal',
      'view.nextTerminal': 'Sljedeći terminal',
      'view.prevTerminal': 'Prethodni terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Pošalji odabir iz terminala u sastavljač',
      'view.closeTab': 'Zatvori karticu',
      'view.reopenTab': 'Ponovno otvori zatvorenu karticu',
      'view.flipPanes': 'Zamijeni strane bočne trake',
      'appearance.toggleMode': 'Prebaci svijetlu / tamnu temu',
      'profile.default': 'Prijeđi na zadani profil',
      'profile.switch.1': 'Prijeđi na profil 1',
      'profile.switch.2': 'Prijeđi na profil 2',
      'profile.switch.3': 'Prijeđi na profil 3',
      'profile.switch.4': 'Prijeđi na profil 4',
      'profile.switch.5': 'Prijeđi na profil 5',
      'profile.switch.6': 'Prijeđi na profil 6',
      'profile.switch.7': 'Prijeđi na profil 7',
      'profile.switch.8': 'Prijeđi na profil 8',
      'profile.switch.9': 'Prijeđi na profil 9',
      'profile.switch.10': 'Prijeđi na profil 10',
      'profile.switch.11': 'Prijeđi na profil 11',
      'profile.switch.12': 'Prijeđi na profil 12',
      'profile.switch.13': 'Prijeđi na profil 13',
      'profile.switch.14': 'Prebaci na profil 14',
      'profile.switch.15': 'Prebaci na profil 15',
      'profile.switch.16': 'Prebaci na profil 16',
      'profile.switch.17': 'Prebaci na profil 17',
      'profile.switch.18': 'Prebaci na profil 18',
      'profile.next': 'Sljedeći profil',
      'profile.prev': 'Prethodni profil',
      'profile.toggleAll': 'Uključi/isključi prikaz svih profila',
      'profile.create': 'Stvori profil',
      'composer.send': 'Pošalji poruku',
      'composer.newline': 'Umetni novi red',
      'composer.steer': 'Usmjeri potez u tijeku',
      'composer.queue': 'Stavi poruku u red',
      'composer.sendQueued': 'Pošalji sljedeći potez iz reda',
      'composer.mention': 'Referenciraj datoteke, mape, URL-ove',
      'composer.slash': 'Paleta naredbi s kosom crtom',
      'composer.help': 'Brza pomoć',
      'composer.history': 'Kruži kroz iskočni prozor / povijest',
      'composer.cancel': 'Zatvori iskočni prozor · prekini izvršavanje'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Odaberite jezik sučelja radne površine.',
    saving: 'Spremanje jezika…',
    saveError: 'Ažuriranje jezika nije uspjelo',
    switchTo: 'Promijeni jezik',
    searchPlaceholder: 'Pretraži jezike…',
    noResults: 'Jezik nije pronađen'
  },
  settings: {
    closeSettings: 'Zatvori postavke',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Vrati na zadano',
    resetConfirm: 'Vratiti sve postavke na OpenAmer zadane vrijednosti?',
    exportFailed: 'Izvoz nije uspio',
    resetFailed: 'Resetiranje nije uspjelo',
    nav: {
      providers: 'Davatelji',
      providerAccounts: 'Računi',
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Prilagođene krajnje točke',
      gateway: 'Prolaz',
      apiKeys: 'Alati i ključevi',
      keybinds: 'Tipkovnički prečaci',
      keysTools: 'Alati',
      keysSettings: 'Postavke',
      mcp: 'MCP',
      archivedChats: 'Arhivirani razgovori',
      about: 'O aplikaciji',
      billing: 'Naplatu',
      notifications: 'Obavijesti',
      plugins: 'Dodaci',
      groups: {
        chat: 'Razgovor i odgovori',
        connect: 'Pristup i ključevi',
        behavior: 'Ponašanje',
        surface: 'Sučelje',
        system: 'Sustav'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jezik',
        pet: 'Pratitelj',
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
      title: 'Stolni dodaci',
      blurb:
        'UI proširenja učitana u ovu aplikaciju — isporučena uz build ili stavljena u mapu desktop-plugins (uključujući one koje OpenAmer zapisuje). Onemogućavanje odmah iskrcava dodatak, a promjena ostaje i nakon ponovnog pokretanja.',
      count: n => `${n} instalirano`,
      openFolder: 'Otvori mapu dodataka',
      rescan: 'Ponovno skeniraj',
      reveal: 'Prikaži u upravitelju datoteka',
      enable: 'Omogući',
      disable: 'Onemogući',
      failed: 'neuspješno',
      empty: 'Još nema instaliranih dodataka za radnu površinu.',
      kinds: {
        bundled: 'u paketu',
        disk: 'na disku',
        runtime: 'vrijeme izvršavanja'
      },
      manage: 'Upravljanje dodacima agenta'
    },
    notifications: {
      title: 'Obavijesti',
      intro:
        'Nativne obavijesti radne površine, odvojene od kratkih obavijesti unutar aplikacije. Lokalne su za uređaj — svako računalo zadržava vlastite postavke.',
      enableAll: 'Omogući obavijesti',
      enableAllDesc: 'Glavni prekidač. Isključi ga da utišaš sve obavijesti u nastavku.',
      focusedHint: 'Upozorenja o dovršetku aktiviraju se samo dok je OpenAmer u pozadini.',
      kinds: {
        approval: {
          label: 'Potrebno odobrenje',
          description: 'Naredba čeka da je odobriš ili odbiješ.'
        },
        input: {
          label: 'Potreban unos',
          description: 'OpenAmer je postavio pitanje ili treba zaporku ili tajnu.'
        },
        turnDone: {
          label: 'Odgovor je spreman',
          description: 'Krug je završio dok je OpenAmer bio u pozadini.'
        },
        turnError: {
          label: 'Krug nije uspio',
          description: 'Krug je završio s pogreškom.'
        },
        backgroundDone: {
          label: 'Pozadinski zadatak dovršen',
          description: 'Naredba terminala pokrenuta u pozadini dovršena je.'
        },
        credits: {
          label: 'Upozorenja o kreditu',
          description: 'Pristup kreditima je pauziran ili obnovljen.'
        }
      },
      test: 'Pošalji testnu obavijest',
      testTitle: 'OpenAmer',
      testBody: 'Obavijesti rade.',
      testSent: 'Test je poslan. Ako se ništa ne pojavi, provjeri dopuštenja za obavijesti u OS-u i Fokus/Ne ometaj.',
      testUnsupported: 'Ovaj sustav ne podržava nativne obavijesti.',
      completionSoundTitle: 'Zvuk dovršetka',
      completionSoundDesc: 'Reproducira se kad agent završi potez. Odaberi preset i poslušaj ga ovdje.',
      completionSoundPreview: 'Pretpregled'
    },
    sections: {
      model: 'Model',
      chat: 'Razgovor',
      appearance: 'Izgled',
      workspace: 'Radni prostor',
      safety: 'Sigurnost',
      memory: 'Memorija i kontekst',
      voice: 'Glas',
      advanced: 'Napredno'
    },
    searchPlaceholder: {
      about: 'O OpenAmer Desktopu',
      config: 'Pretraži postavke...',
      gateway: 'Veza s pristupnikom...',
      keys: 'Pretraži API ključeve...',
      mcp: 'Pretraži MCP poslužitelje...',
      sessions: 'Pretraži arhivirane sesije...'
    },
    modeOptions: {
      light: {
        label: 'Svijetli',
        description: 'Svijetle površine'
      },
      dark: {
        label: 'Tamni',
        description: 'Prostor slabog sjaja'
      },
      system: {
        label: 'Sustav',
        description: 'Slijedi izgled sustava'
      }
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ovo su postavke prikaza samo za radnu površinu. Način rada određuje svjetlinu; tema određuje paletu naglasaka i stil razgovora.',
      colorMode: 'Način boja',
      colorModeDesc: 'Odaberite fiksni način ili pustite OpenAmer da slijedi postavke vašeg sustava.',
      toolViewTitle: 'Prikaz poziva alata',
      toolViewDesc: 'Proizvod skriva sirove podatke alata; Tehnički prikazuje potpune ulaze/izlaze.',
      uiScaleTitle: 'Mjerilo sučelja',
      uiScaleDesc: (percent: number) =>
        `Mjerilo teksta i kontrole u cijeloj aplikaciji. Djeluje i Cmd/Ctrl s +, - i 0. Trenutno: ${percent}%.`,
      translucencyTitle: 'Prozirnost prozora',
      translucencyDesc: 'Vidite svoju radnu površinu kroz prozor. Samo na macOS-u i Windowsu.',
      backdropTitle: 'Pozadina razgovora',
      backdropDesc: 'Blaga slika kipa iza razgovora.',
      embedsTitle: 'Ugrađeni sadržaji',
      embedsDesc:
        'Pregledi se učitavaju sa stranica trećih strana (YouTube, X, …). Pitaj prikazuje oznaku dok ne odobrite svaki; Uvijek ih učitava automatski; Isključeno zadržava samo poveznice.',
      embedsAsk: 'Pitaj',
      embedsAlways: 'Uvijek',
      embedsOff: 'Isključeno',
      embedsReset: (count: number) => `Ponovno postavljanje ${count} dopušteno ${count === 1 ? 'usluga' : 'usluge'}`,
      product: 'Proizvod',
      productDesc: 'Prijateljski prikaz aktivnosti alata sa sažetim sažecima.',
      technical: 'Tehnički',
      technicalDesc: 'Uključuje sirove argumente/rezultate i detalje niske razine.',
      themeTitle: 'Tema',
      themeDesc: 'Samo palete radne površine. Odabrani način rada primjenjuje se preko njih.',
      themeProfileNote: profile => `Spremljeno za profil ${profile} — svaki profil ima svoju temu.`,
      installTitle: 'Instaliraj iz VS Codea',
      installDesc:
        'Zalijepite id proširenja s Marketplacea (npr. dracula-theme.theme-dracula) da biste pretvorili svoju temu boja u paletu radne površine.',
      installPlaceholder: 'izdavač.ekstenzija',
      installButton: 'Instaliraj',
      installing: 'Instaliranje…',
      installError: 'Taj se temu nije bilo moguće instalirati.',
      installed: name => `„${name}” je instalirana.`,
      removeTheme: 'Ukloni temu',
      importedBadge: 'Uvezeno',
      pet: {
        title: 'Mascot',
        intro:
          'Usvoji animirani petdex mascot koji lebdi iznad aplikacije i reaguje na ono što OpenAmer radi — trči dok alati izvršavaju, slavi uspjeh i duri se na pogreške.',
        restartHint:
          'Mascoti trebaju brzi restart — aplikacija koja je u radu pokrenuta je prije dodavanja ove značajke. Izađi i ponovno pokreni OpenAmer, pa se vrati ovamo.',
        on: 'Uključeno',
        off: 'Isključeno',
        scaleTitle: 'Veličina',
        scaleDesc: 'Promijeni veličinu lebdećeg mascota. Primjenjuje se odmah svugdje.',
        roamTitle: 'Lutanje',
        roamDesc: 'Neka ljubimac sam luta prozorom dok miruje.',
        chooseTitle: 'Odaberi ljubimca',
        chooseDesc: 'Odabirom se ljubimac instalira (ako je potrebno) i aktivira.',
        searchPlaceholder: 'Pretraži ljubimce…',
        unreachable: 'Nije moguće doći do petdex galerije. Provjeri vezu i ponovno otvori ovu stranicu.',
        noMatch: query => `Nijedan ljubimac ne odgovara "${query}".`,
        installedTag: 'instalirano',
        generatedTag: 'Generirano',
        countCapped: (cap, total) => `Prikazano ${cap} od ${total} — upiši za sužavanje.`,
        count: n => `${n} ${n === 1 ? 'ljubimac' : 'ljubimci'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Izbriši ${name}`,
        deleteTitle: name => `Izbrisati ${name}?`,
        deleteBody: 'Time se trajno briše ljubimac — ne može se ponovno instalirati.',
        deleteConfirm: 'Izbriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj ljubimca',
        renamePlaceholder: 'Ime ljubimca',
        renameSave: 'Spremi',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Nije moguće usvojiti ${slug}`,
        uninstallFailed: slug => `Nije moguće deinstalirati ${slug}`,
        renameFailed: slug => `Nije moguće preimenovati ${slug}`,
        exportFailed: slug => `Nije moguće izvesti ${slug}`,
        noneAvailable: 'Trenutačno nema dostupnih ljubimaca za uključivanje.',
        turnOnFailed: 'Nije moguće uključiti ljubimca.',
        turnOffFailed: 'Nije moguće isključiti ljubimca.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon zelena na crnoj — matrix terminal',
        ember: 'Topla crvena i bronza — kovačka atmosfera',
        midnight: 'Duboko plavo-violina s hladnim akcentima',
        mono: 'Čist sivo — minimalno i fokusirano',
        openamer: 'Stakleni neutralni s OpenAmer plavim akcentima',
        'openamer-2026': 'Neutralne sive, gotovo crne akcije, pill composer — 2026 standard',
        slate: 'Hladno plavo-škriljka — fokusirana tema programera',
        'openamer-2027': 'Slojevito papirnato platno, tamno poput obsidijana, jedan plavi signal — standard 2027.'
      },
      themeSearchPlaceholder: 'Pretraži svoje teme ili VS Code Marketplace…',
      themeMarketplaceTag: 'Iz VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer stolna verzija',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Verzija nije dostupna',
      updates: 'Ažuriranja',
      checkNow: 'Provjeri sada',
      checking: 'Provjera…',
      seeWhatsNew: 'Pogledaj novosti',
      updateNow: 'Ažuriraj sada',
      releaseNotes: 'Napomene o izdanju',
      onLatest: 'Na najnovijoj ste verziji.',
      installing: 'Ažuriranje se instalira.',
      cantUpdate: 'Ova se verzija ne može ažurirati iz same aplikacije.',
      cantReach: 'Nismo uspjeli doći do poslužitelja za ažuriranja.',
      tapCheck: 'Dodirnite „Provjeri sada” za traženje ažuriranja.',
      updateReady: count =>
        `Novo ažuriranje je spremno (uključuje ${count} izmjenu${count === 1 ? 'promjena' : 'promjene'}).`,
      lastChecked: age => `Zadnja provjera ${age}`,
      justNowSuffix: ' · upravo sada',
      automaticUpdates: 'Automatska ažuriranja',
      automaticUpdatesDesc: 'OpenAmer automatski traži ažuriranja u pozadini i obavještava kada su spremna.',
      branchCommit: (branch, commit) => `Grana ${branch} · Commit ${commit}`,
      never: 'nikada',
      justNow: 'upravo sada',
      minAgo: count => `prije ${count} min`,
      hoursAgo: count => `prije ${count} h`,
      daysAgo: count => `prije ${count} dana`
    },
    config: {
      none: 'Nijedno',
      noneParen: '(nijedno)',
      builtinOnly: 'Samo ugrađeno',
      notSet: 'Nije postavljeno',
      commaSeparated: 'vrijednosti odvojene zarezom',
      loading: 'Učitavanje OpenAmer konfiguracije...',
      emptyTitle: 'Nema što konfigurirati',
      emptyDesc: 'Ovaj odjeljak nema prilagodljivih postavki.',
      failedLoad: 'Učitavanje postavki nije uspjelo',
      autosaveFailed: 'Automatsko spremanje nije uspjelo',
      imported: 'Konfiguracija je uvezena',
      invalidJson: 'Neispravan JSON konfiguracije',
      keepAwakeTitle: 'Drži računalo budnim',
      keepAwakeDesc:
        'Spriječite da ovo računalo zaspi kako bi dugi ili cjelonoćni poslovi nastavili raditi. Zaslon se i dalje može zatamniti.'
    },
    credentials: {
      pasteKey: 'Zalijepi ključ',
      pasteLabelKey: label => `Zalijepi ${label} ključ`,
      optional: 'Neobvezno',
      enterValueFirst: 'Najprije unesite vrijednost.',
      couldNotSave: 'Nije moguće spremiti vjerodajnicu.',
      remove: 'Ukloni',
      getKey: 'Nabavi ključ',
      saving: 'Spremanje'
    },
    envActions: {
      actionsFor: label => `Radnje za ${label}`,
      credentialActions: 'Radnje s vjerodajnicama',
      manageInKeys: 'Upravljaj u API ključevima',
      docs: 'Dokumentacija',
      hideValue: 'Sakrij vrijednost',
      revealValue: 'Prikaži vrijednost',
      replace: 'Zamijeni',
      set: 'Postavi',
      clear: 'Očisti'
    },
    gateway: {
      loading: 'Učitavanje postavki pristupnika...',
      unavailableTitle: 'Postavke pristupnika nisu dostupne',
      unavailableDesc: 'Desktopni IPC most ne izlaže postavke pristupnika.',
      title: 'Veza s pristupnikom',
      envOverride: 'env nadjačavanje',
      intro:
        'OpenAmer Desktop prema zadanim postavkama pokreće vlastiti lokalni pristupnik. Koristite udaljeni pristupnik kada želite da ova aplikacija upravlja već pokrenutim OpenAmer backendom na drugom računalu ili iza pouzdanog proxyja. Odaberite profil u nastavku da mu dodijelite vlastiti udaljeni host.',
      appliesTo: 'Odnosi se na',
      allProfiles: 'Svi profili',
      defaultConnection: 'Zadana veza za svaki profil koji nema vlastito nadjačavanje.',
      profileConnection: profile =>
        `Veza koja se koristi samo kada je “${profile}” aktivni profil. Odaberite Koristi zadani pristupnik da uklonite njegovo nadjačavanje.`,
      envOverrideTitle: 'Varijable okruženja upravljaju ovom desktop sesijom.',
      envOverrideDesc:
        'Poništite OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN da biste koristili spremljenu postavku u nastavku.',
      modeTitle: 'Način povezivanja',
      localTitle: 'Lokalni pristupnik',
      localDesc: 'Pokreni privatni OpenAmer backend na localhostu. Ovo je zadano i radi izvan mreže.',
      inheritTitle: 'Koristi zadani gateway',
      inheritDesc: 'Ukloni prilagođenu postavku ovog profila i koristi zadanu vezu.',
      remoteTitle: 'Udaljeni gateway',
      remoteDesc: 'Poveži ovu desktop ljusku s udaljenim OpenAmer backendom.',
      remoteAuthHint:
        'Hosted gatewayi koriste OAuth ili korisničko ime i lozinku; oni koji se sami hostuju mogu koristiti token sesije.',
      cloudTitle: 'OpenAmer oblak',
      cloudDesc: 'Prijavi se jednom u OpenAmer Cloud i odaberi agente na svom računu — nema URL-a za zalijepiti.',
      cloudSignInTitle: 'OpenAmer oblak',
      cloudSignIn: 'Prijavi se u OpenAmer Cloud',
      cloudSignedIn: 'Prijavljen u OpenAmer Cloud',
      cloudNeedsSignIn: 'Prijavi se u OpenAmer Cloud i otkrij agente na svom računu.',
      cloudSignedInDesc: 'Prijavljen si. Odaberi agenta ispod; sesija se automatski osvježava.',
      cloudAgentsTitle: 'Vaši agenti',
      cloudOrgPickerTitle: 'Odaberite organizaciju',
      cloudOrgSelect: 'Odaberi',
      cloudOrgChange: 'Promijeni org.',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudLoadingAgents: 'Učitavanje vaših agenata…',
      cloudNoAgents: {
        before: 'Na ovom računu nema agenata. Stvorite ga u ',
        linkText: 'OpenAmer portal',
        after: ', zatim osvježite.'
      },
      cloudRefresh: 'Osvježi',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezivanje…',
      cloudDiscoverFailed: 'Nije moguće učitati tvoje OpenAmer Cloud agente',
      cloudConnectFailed: 'Nije moguće spojiti se na tog agenta',
      cloudSignInFailed: 'Prijava u OpenAmer Cloud nije uspjela',
      cloudSignedOutTitle: 'Odjavljeni iz OpenAmer Cloud-a',
      cloudSignedOutMessage: 'Sesija OpenAmer Cloud-a je obrisana.',
      cloudConnectedTitle: 'Spojeno',
      cloudConnectedPill: 'Spojeno',
      cloudConnectedTo: name => `Spojeno na ${name}.`,
      cloudAgentProvisioning: 'Priprema…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'udaljeni URL',
      remoteUrlDesc: 'Osnovni URL za backend udaljene nadzorne ploče. Podržani su prefiksi putanje, npr. /openamer.',
      probing: 'Provjera načina autentifikacije ovog gatewaya…',
      probeError:
        'Još uvijek nije moguće doći do ovog gatewaya. Provjerite URL — metoda autentifikacije će se pojaviti nakon što odgovori.',
      signedIn: 'Prijavljeni',
      signIn: 'Prijava',
      signOut: 'Odjava',
      signInWith: provider => `Prijava putem ${provider}`,
      authTitle: 'Autentifikacija',
      authSignedInPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavljeni ste; sesija se automatski osvježava.',
      authSignedInOauth: 'Ovaj gateway koristi OAuth. Prijavljeni ste; sesija se automatski osvježava.',
      authNeedsPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavite se kako biste ovlastili ovu aplikaciju.',
      authNeedsOauth: provider =>
        `Ovaj gateway koristi OAuth. Prijavite se putem ${provider} kako biste ovlastili ovu aplikaciju.`,
      tokenTitle: 'Token sesije',
      tokenDesc:
        'Token sesije nadzorne ploče koji se koristi za REST i WebSocket pristup. Ostavite prazno kako biste zadržali spremljeni token.',
      existingToken: value => `Postojeći token ${value}`,
      savedToken: 'spremljeno',
      pasteSessionToken: 'Zalijepi token sesije',
      testRemote: 'Testiraj udaljeno',
      saveForRestart: 'Spremi za sljedeće ponovno pokretanje',
      saveAndReconnect: 'Spremi i ponovno poveži',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Prikaži desktop.log u upravitelju datoteka — korisno kada se pristupnik ne može pokrenuti.',
      openLogs: 'Otvori zapisnike',
      incompleteTitle: 'Udaljeni pristupnik nije dovršen',
      incompleteSignIn: 'Unesi udaljeni URL i prijavi se prije prebacivanja na udaljeno.',
      incompleteToken: 'Unesi udaljeni URL i token sesije prije prebacivanja na udaljeno.',
      incompleteSignInTest: 'Unesi udaljeni URL i prijavi se prije testiranja.',
      incompleteTokenTest: 'Unesi udaljeni URL i token sesije prije testiranja.',
      enterUrlFirst: 'Prvo unesi udaljeni URL.',
      restartingTitle: 'Veza s pristupnikom se ponovno pokreće',
      savedTitle: 'Postavke pristupnika spremljene',
      restartingMessage:
        'OpenAmer Desktop ponovno će se povezati koristeći spremljene postavke — ljuska ostaje otvorena.',
      savedMessage: 'Spremljeno za sljedeće ponovno pokretanje.',
      connectedTo: (baseUrl, version) => `Povezano s ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Udaljeni pristupnik dostupan',
      signedOutTitle: 'Odjavljeni ste',
      signedOutMessage: 'Sesija udaljenog pristupnika očišćena.',
      failedLoad: 'Učitavanje postavki pristupnika nije uspjelo',
      signInFailed: 'Prijava nije uspjela',
      signOutFailed: 'Odjava nije uspjela',
      testFailed: 'Test udaljenog pristupnika nije uspio',
      applyFailed: 'Nije moguće primijeniti postavke pristupnika',
      saveFailed: 'Nije moguće spremiti postavke pristupnika',
      sshTitle: 'Poveži se putem SSH',
      sshDesc:
        'OpenAmer se pokreće na udaljenom računalu putem SSH-a i tunelira do ove aplikacije — ništa ne morate sami pokretati ni izlagati. Zahtijeva ispravan SSH pristup računalu domaćinu pomoću ključa.',
      sshTrustHint: 'Prvi zaprimljeni ključ domaćina smatra se pouzdanim i prikvači se; kasnije promjene se odbijaju.',
      sshHostTitle: 'Domaćin',
      sshHostDesc: 'user@host ili alias domaćina iz ~/.ssh/config.',
      sshHostPick: 'Odaberite domaćina…',
      sshHostPickTitle: 'Domaćin',
      sshHostPickDesc: 'Alias domaćina iz ~/.ssh/config ili Prilagođeno za ručni unos.',
      sshHostCustom: 'Prilagođeno (ručni unos)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili vaš trenutačni korisnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Prazno = 22 ili port iz ~/.ssh/config.',
      sshKeyTitle: 'Datoteka identiteta',
      sshKeyDesc: 'Putanja privatnog ključa. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Putanja OpenAmer (neobavezno)',
      sshOpenAmerPathDesc: 'Puna putanja do udaljene openamer binarne datoteke. Prazno = automatski otkrij.',
      sshOpenAmerPathPlaceholder: 'automatska detekcija',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži',
      sshButtonsHint: 'Spremanje se primjenjuje pri sljedećem pokretanju. Povežite se ponovno odmah.',
      sshReachable: (host, platform) => `Dostupno: ${host} (${platform}) — OpenAmer pronađen`,
      sshIncompleteHost: 'Unesite SSH host prije povezivanja.',
      sshErrUnreachable: 'Nije moguće doći do tog hosta preko SSH-a. Provjerite host, port i mrežu.',
      sshErrAuth:
        'SSH autentifikacija nije uspjela. Učitajte ključ u ssh-agent (ssh-add) ili postavite IdentityFile u ~/.ssh/config — OpenAmer pokreće ssh bez interakcije.',
      sshErrHostKey:
        'Ključ hosta se PROMIJENIO od zadnjeg povezivanja. Provjerite je li to očekivano, zatim pokrenite ssh-keygen -R <host> i povežite se ponovno.',
      sshErrNotInstalled:
        'OpenAmer nije instaliran na udaljenom hostu. Instalirajte ga tamo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavite putanju do OpenAmera.',
      sshErrPlatform:
        'Nepodržana udaljena platforma. Način rada OpenAmer Desktop SSH podržava Linux, macOS i Windows udaljene hostove.',
      sshErrTimeout: 'SSH veza je istekla. Host možda nije dostupan ili je u mirovanju.',
      sshErrUpdateRequired: 'Ažurirajte OpenAmer na udaljenom hostu prije povezivanja s Desktop SSH-om.',
      sshErrUnknown: 'SSH veza nije uspjela.'
    },
    keys: {
      loading: 'Učitavanje API ključeva i vjerodajnica...',
      failedLoad: 'API ključevi se nisu uspjeli učitati',
      empty: 'U ovoj kategoriji još ništa nije konfigurirano.'
    },
    mcp: {
      loading: 'Učitavanje MCP poslužitelja...',
      failedLoad: 'MCP konfiguracija se nije uspjela učitati',
      nameRequiredTitle: 'Naziv je obavezan',
      nameRequiredMessage: 'Dajte ovom MCP poslužitelju konfiguracijski ključ.',
      objectRequired: 'Konfiguracija poslužitelja mora biti JSON objekt',
      invalidJson: 'Neispravan MCP JSON',
      saveFailed: 'Spremanje nije uspjelo',
      removeFailed: 'Uklanjanje nije uspjelo',
      gatewayUnavailableTitle: 'Gateway nije dostupan',
      gatewayUnavailableMessage: 'Ponovno povežite gateway prije ponovnog učitavanja MCP-a.',
      reloadedTitle: 'MCP alati ponovno su učitani',
      reloadedMessage: 'Nove sheme alata vrijede za nove izmjene.',
      reloadFailed: 'Ponovno učitavanje MCP-a nije uspjelo',
      savedTitle: 'MCP poslužitelj spremljen',
      savedMessage: name => `${name} primjenjuje se nakon ponovnog učitavanja MCP-a.`,
      newServer: 'Novi poslužitelj',
      reload: 'Ponovno učitaj MCP',
      reloading: 'Ponovno učitavanje...',
      emptyTitle: 'Nema MCP poslužitelja',
      emptyDesc: 'Dodajte stdio ili HTTP poslužitelj za izlaganje MCP alata.',
      disabled: 'onemogućeno',
      editServer: 'Uredi poslužitelj',
      name: 'Naziv',
      serverJson: 'JSON poslužitelja',
      remove: 'Ukloni',
      saveServer: 'Spremi poslužitelj',
      test: 'Testiraj vezu',
      testing: 'Testiranje...',
      testOk: count => `Povezano — ${count} ${count === 1 ? 'alat' : 'alati'} dostupan`,
      testFailed: 'Veza nije uspjela',
      enableServer: name => `Omogući ${name}`,
      disableServer: name => `Onemogući ${name}`,
      serverEnabled: name => `${name} omogućeno — primjenjuje se na nove sesije.`,
      serverDisabled: name => `${name} onemogućeno — primjenjuje se na nove sesije.`,
      toggleFailed: name => `Prebacivanje ${name} nije uspjelo`,
      tabServers: 'Poslužitelji',
      tabCatalog: 'Katalog',
      catalogLoading: 'Učitavanje MCP kataloga...',
      catalogLoadFailed: 'Učitavanje MCP kataloga nije uspjelo',
      catalogEmpty: 'Nema dostupnih stavki kataloga.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Omogućeno',
      catalogNeedsInstall: 'Potrebna izgradnja',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Instaliranje...',
      catalogInstallStarted: name => `Instaliranje ${name}... primjenjuje se na nove sesije kad završi.`,
      catalogInstallFailed: name => `Instaliranje ${name} nije uspjelo`,
      catalogEnvPrompt: name => `${name} zahtijeva vjerodajnice`,
      catalogEnvRequired: 'Ispunite potrebne vrijednosti prije instalacije.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogućeno`,
      statusConnecting: 'Povezivanje…',
      statusNeedsAuth: 'Potrebna autentifikacija',
      statusError: 'Greška',
      statusOff: 'Isključeno',
      allServers: 'Svi poslužitelji',
      authenticatedTitle: 'Autentificirano',
      authenticatedMessage: (server, count) => `${server}: ${count} alata`,
      waitingForBrowser: 'Čekanje na preglednik…',
      authenticate: 'Autentificiraj',
      unsavedConnect: 'Nespremljeno — spremite mcp.json za povezivanje.',
      enableTool: tool => `Omogući ${tool}`,
      disableTool: tool => `Onemogući ${tool}`,
      noOutput: 'Još nema izlaza.'
    },
    model: {
      loading: 'Učitavanje konfiguracije modela...',
      appliesDesc:
        'Primjenjuje se na nove sesije. Koristite birač modela u sastavljaču za brzu zamjenu aktivnog razgovora.',
      provider: 'Pružatelj',
      model: 'Model',
      applying: 'Primjenjuje se...',
      defaultsLabel: 'Zadano',
      reasoning: 'Razmišljanje',
      reasoningOff: 'Isključeno',
      defaultsFailed: 'Spremanje zadanih postavki modela nije uspjelo',
      auxiliaryTitle: 'Pomoćni modeli',
      resetAllToMain: 'Resetiraj sve na glavni',
      auxiliaryDesc:
        'Pomoćni zadaci standardno rade na glavnom modelu. Dodijelite namjenski model bilo kojem zadatku za nadjačavanje.',
      setToMain: 'Postavi na glavni',
      change: 'Promijeni',
      autoUseMain: 'auto · koristi glavni model',
      providerDefault: '(zadano za pružatelja)',
      fallbackAdd: 'Dodaj rezervni',
      fallbackEmpty: 'Nema rezervnih modela — koristi se zadani model osim ako ne zakaže.',
      notInCatalog: 'nije na popisu modela ovog pružatelja — pozivi se mogu prebaciti na rezervni.',
      tasks: {
        vision: {
          label: 'Vid',
          hint: 'Analiza slika'
        },
        web_extract: {
          label: 'Web ekstrakcija',
          hint: 'Sažimanje stranice'
        },
        compression: {
          label: 'Kompresija',
          hint: 'Kompaktiranje konteksta'
        },
        skills_hub: {
          label: 'Centar vještina',
          hint: 'Pretraga vještina'
        },
        approval: {
          label: 'Odobrenje',
          hint: 'Pametno automatsko odobravanje'
        },
        mcp: {
          label: 'MCP',
          hint: 'Usmjeravanje MCP alata'
        },
        title_generation: {
          label: 'Generiranje naslova',
          hint: 'Naslovi sesija'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pregled korištenja vještina'
        }
      },
      moaDesc:
        'Konfiguriraj imenovane predpostavke koje se pojavljuju kao modeli pod Mixture of Agents providerom. Agregator je aktivni model - radi svaki korak petlje alata i većina troškova izvođenja naplaćuje se njegovom providerom.',
      staleAux: (count, names, provider) =>
        `${count} pomoćni ${count === 1 ? 'zadatak' : 'zadaci'} (${names}) i dalje se izvršava na ${provider}, a ne na vašem glavnom modelu.`,
      otherProviders: 'drugi provideri',
      setDefault: 'Postavi zadano',
      addPreset: 'Dodaj predpostavku',
      addReference: 'Dodaj referentni model',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Poveži račun',
      haveApiKey: 'Imate li umjesto toga API ključ?',
      intro:
        'Prijavite se pretplatom — nema API ključa za kopiranje. OpenAmer pokreće prijavu u pregledniku za vas, upravo ovdje u aplikaciji.',
      connected: 'Povezano',
      collapse: 'Sažmi',
      connectAnother: 'Poveži drugog pružatelja',
      otherProviders: 'Ostali pružatelji',
      disconnect: 'Odspoji',
      disconnectInTerminal: 'Odspoji (pokreće naredbu za uklanjanje u terminalu)',
      removeConfirm: provider => `Ukloniti ${provider}?`,
      removeExternalGeneric: provider => `${provider} upravlja vlastiti CLI — uklonite ga tamo.`,
      removeKeyManaged: provider => `${provider} se konfigurira API ključem. Uklonite ga iz API ključeva.`,
      removeTerminalConfirm: (provider, command) =>
        `Odspojiti ${provider}? Time se pokreće "${command}" u terminalu za brisanje vjerodajnice.`,
      removeTerminalRunning: provider => `Pokreće se odspajanje ${provider} u terminalu…`,
      removedTitle: 'Račun uklonjen',
      removedMessage: provider => `${provider} je uklonjen.`,
      failedRemove: provider => `Nije moguće ukloniti ${provider}`,
      noProviderKeys: 'Nema dostupnih API ključeva pružatelja.',
      searchKeys: 'Pretraži pružatelje…',
      noKeysMatch: 'Nema pružatelja koji odgovaraju pretrazi.',
      localEndpoint: {
        title: 'Lokalna / prilagođena krajnja točka',
        description:
          'Usmjerite OpenAmer na bilo koju krajnju točku kompatibilnu s OpenAI (Zyphra, vLLM, llama.cpp, Ollama itd.).'
      },
      loading: 'Učitavanje pružatelja...'
    },
    sessions: {
      loading: 'Učitavanje arhiviranih sesija…',
      archivedTitle: 'Arhivirane sesije',
      archivedIntro:
        'Arhivirani razgovori ne prikazuju se u bočnoj traci, ali zadržavaju sve poruke. Ctrl/⌘-kliknite razgovor u bočnoj traci da biste ga arhivirali.',
      emptyArchivedTitle: 'Ništa nije arhivirano',
      emptyArchivedDesc: 'Arhivirajte razgovor da biste ga ovdje sakrili.',
      unarchive: 'Vrati iz arhive',
      deletePermanently: 'Trajno izbriši',
      messages: count => `${count} ${count === 1 ? 'poruka' : 'poruke'}`,
      restored: 'Vraćeno',
      deleteConfirm: title => `Trajno izbrisati "${title}"? To se ne može poništiti.`,
      autoArchiveTitle: 'Automatsko arhiviranje starih razgovora',
      autoArchiveDesc:
        'Automatski arhivirajte razgovore koje niste koristili neko vrijeme. Prikvačeni razgovori nikad se ne arhiviraju i ništa se ne briše — arhivirani razgovori samo se premještaju ovamo.',
      autoArchiveDaysLabel: 'Arhiviraj nakon',
      autoArchiveDaysUnit: 'dana neaktivnosti',
      autoArchiveFailed: 'Nije moguće ažurirati automatsko arhiviranje',
      defaultDirTitle: 'Zadana mapa projekta',
      defaultDirDesc:
        'Nove sesije započinju u ovoj mapi osim ako odaberete drugu. Ostavite nepostavljeno da se koristi početna mapa.',
      defaultDirUpdated: 'Zadana mapa projekta ažurirana — pokrenite novi razgovor (Ctrl/⌘+N) da bi se primijenilo',
      defaultsTo: label => `Zadano je ${label}.`,
      change: 'Promijeni',
      choose: 'Odaberi',
      clear: 'Očisti',
      notSet: 'Nije postavljeno',
      failedLoad: 'Nije moguće učitati arhivirane sesije',
      unarchiveFailed: 'Vraćanje iz arhive nije uspjelo',
      deleteFailed: 'Brisanje nije uspjelo',
      updateDirFailed: 'Nije moguće ažurirati zadanu mapu',
      clearDirFailed: 'Nije moguće očistiti zadanu mapu'
    },
    toolsets: {
      loadingConfig: 'Učitavanje konfiguracije',
      savedTitle: 'Vjerodajnica spremljena',
      savedMessage: key => `${key} ažurirano.`,
      removedTitle: 'Vjerodajnica uklonjena',
      removedMessage: key => `${key} uklonjeno.`,
      failedSave: key => `Spremanje ${key} nije uspjelo`,
      failedRemove: key => `Uklanjanje ${key} nije uspjelo`,
      failedReveal: key => `Prikazivanje ${key} nije uspjelo`,
      removeConfirm: key => `Ukloniti ${key} iz .env?`,
      set: 'Postavljeno',
      notSet: 'Nije postavljeno',
      selectedTitle: 'Pružatelj odabran',
      selectedMessage: provider => `${provider} je sada aktivan.`,
      failedSelect: provider => `Odabir ${provider} nije uspio`,
      failedLoad: 'Učitavanje konfiguracije alata nije uspjelo',
      noProviderOptions: 'Ovaj skup alata nema opcija pružatelja — omogući ga i radi s tvojim trenutnim postavkama.',
      noProviders: 'Trenutačno nema dostupnih pružatelja za ovaj skup alata.',
      ready: 'Spremno',
      needsSignIn: 'Potrebna prijava',
      needsSetup: 'Potrebno postavljanje',
      openamerIncluded: 'Uključeno uz OpenAmer pretplatu — prijavite se u OpenAmer Portal za aktivaciju.',
      openamerAuthNeededTitle: 'Prijavite se u OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je spremljeno, ali se neće aktivirati dok se ne prijavite u OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavite se',
      openamerAuthDoneTitle: 'OpenAmer Portal je povezan',
      openamerAuthDoneMessage: 'Pozadinski servisi vaše pretplate sada su aktivni.',
      openamerAuthFailed: 'Prijava u OpenAmer Portal nije dovršena',
      noApiKeyRequired: 'API ključ nije potreban.',
      postSetupHint: step =>
        `Ovaj pozadinski servis treba jednokratnu instalaciju (${step}). Radi na ovom računalu — može potrajati nekoliko minuta.`,
      postSetupInstalledHint: 'Instalirano. Ponovno pokrenite postavljanje samo ako nešto ne radi.',
      postSetupRun: 'Pokrenite postavljanje',
      postSetupRerun: 'Ponovno pokrenite postavljanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Instalira se…',
      postSetupStarting: 'Pokreće se…',
      postSetupCompleteTitle: 'Postavljanje dovršeno',
      postSetupCompleteMessage: step => `${step} je instaliran.`,
      postSetupErrorTitle: 'Postavljanje je završilo s pogreškama',
      postSetupErrorMessage: step => `Provjerite dnevnik ${step}.`,
      postSetupFailed: step => `Nije uspjelo pokrenuti postavljanje ${step}.`,
      webSearchActive: backend => `Pretraživanje: ${backend}`,
      webExtractActive: backend => `Ekstrakcija: ${backend}`,
      webCapabilityUnset: 'nije postavljeno',
      webUseForSearch: 'Koristi za pretraživanje',
      webUseForExtract: 'Koristi za ekstrakciju',
      webUsedForSearch: 'Backend pretraživanja',
      webUsedForExtract: 'Backend ekstrakcije',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada upravlja web ${capability}.`,
      failedSelectCapability: provider => `Postavljanje ${provider} nije uspjelo`,
      loadingModels: 'Učitavanje kataloga modela...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeli'}`,
      modelInUse: 'U upotrebi',
      modelDefault: 'zadano',
      modelInactiveHint: 'Prvo odaberite ovaj backend kako biste promijenili njegov model.',
      modelSelectedTitle: 'Model odabran',
      modelSelectedMessage: model => `${model} se primjenjuje na nove sesije.`,
      failedSelectModel: model => `Odabir ${model} nije uspio`,
      terminalBackend: {
        sectionTitle: 'Backend izvršavanja',
        loading: 'Provjera backenda izvršavanja…',
        failedLoad: 'Nije moguće učitati pozadinske sustave terminala',
        ready: 'Spremno',
        needsSetup: 'Potrebno postavljanje',
        unavailable: 'Nedostupno',
        inUse: 'U upotrebi',
        selectedTitle: 'Odabrani backend',
        selectedMessage: backend =>
          `Terminalne naredbe sada se izvršavaju putem ${backend}. Primjenjuje se na nove sesije.`,
        failedSelect: backend => `Neuspješan odabir ${backend}`,
        needsSetupHint: 'Sada možete odabrati ovaj backend — naredbe će biti neuspješne dok postavke ne budu dovršene.'
      }
    },
    customEndpoints: {
      title: 'Prilagođene krajnje točke',
      delete: 'Izbriši krajnju točku',
      emptyTitle: 'Nema prilagođenih krajnjih točaka',
      emptyDesc: 'Dodajte OpenAI-kompatibilnu krajnju točku u nastavku.',
      providerId: 'ID pružatelja',
      endpointUrl: 'URL krajnje točke',
      defaultModel: 'Zadani model',
      apiKey: 'API ključ',
      useForNewChats: 'Koristi za nove razgovore',
      discover: 'Otkrij modele',
      newEndpoint: 'Nova krajnja točka'
    },
    computerUse: {
      checking: 'Provjera statusa korištenja računala…',
      installHint: 'Instalirajte cua-driver pozadinski program u nastavku za upravljanje ovim računalom.',
      screenRecording: 'Snimanje zaslona',
      driverHealth: 'Stanje upravljačkog programa',
      ready: 'Korištenje računala je spremno. Zamolite agenta da snimi aplikaciju i klika okolo.'
    },
    uninstall: {
      dangerZone: 'Opasna zona',
      confirm: 'Potvrdi deinstalaciju',
      action: 'Deinstaliraj OpenAmer',
      guiTitle: 'Deinstaliraj samo Chat GUI',
      guiDesc: 'Uklonite ovu stolnu aplikaciju. OpenAmer agent, vaša konfiguracija i razgovori ostaju.',
      guiConsequence: 'stolni Chat GUI (ova aplikacija i njezini podaci)',
      liteTitle: 'Deinstaliraj GUI + agenta, zadrži moje podatke',
      liteDesc:
        'Uklonite aplikaciju i OpenAmer agenta, ali zadržite konfiguraciju, razgovore i tajne podatke za buduću ponovnu instalaciju.',
      liteConsequence: 'Chat GUI i OpenAmer agenta (konfiguracija, razgovori i tajni podaci se zadržavaju)',
      fullTitle: 'Deinstaliraj sve',
      fullDesc:
        'Uklonite aplikaciju, agenta i sve korisničke podatke - konfiguraciju, razgovore, zakazane zadatke, tajne podatke i zapise.',
      fullConsequence: 'SVE - Chat GUI, OpenAmer agenta i svu vašu konfiguraciju, razgovore, tajne podatke i zapise'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag automatskog dopunjavanja',
      reloadTo: 'Dopuni do',
      reloadToAria: 'Iznos automatskog dopunjavanja do',
      turnOffQuestion: 'Isključiti automatsko dopunjavanje?',
      turnOff: 'Isključi',
      disable: 'Onemogući',
      openVerification: 'Otvori stranicu za potvrdu',
      dismiss: 'Odbaci',
      waiting: 'Čekanje na poveznicu za potvrdu…',
      verifyToContinue: 'Potvrdi za nastavak',
      openPortal: 'Otvori portal',
      currentPlan: 'Trenutačni plan',
      scheduled: 'Zakazano',
      downgrade: 'Pređi na niži plan',
      backToBilling: 'Natrag na naplatu',
      plans: 'Planovi',
      noPlans: 'Trenutačno nema dostupnih planova za promjenu.',
      tryAgain: 'Pokušaj ponovno'
    },
    memoryProvider: {
      loadFailed: error => `Učitavanje postavki pružatelja memorije nije uspjelo: ${error}`,
      retry: 'Pokušaj ponovno',
      loading: 'Učitavanje postavki pružatelja memorije...',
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
    refresh: 'Osvježi vještine',
    refreshing: 'Osvježavanje vještina',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nema pronađenih vještina',
    noSkillsDesc: 'Pokušajte s širim pretraživanjem ili drugom kategorijom.',
    noToolsetsTitle: 'Nema pronađenih skupova alata',
    noToolsetsDesc: 'Pokušajte s širim upitom za pretraživanje.',
    noDescription: 'Bez opisa.',
    configured: 'Konfigurirano',
    needsKeys: 'Potrebni ključevi',
    visionModelHint:
      'Vision koristi vašu pomoćnu konfiguraciju modela — model s podrškom za slike odabire se tamo, a ne po pružatelju ovdje.',
    visionModelLink: 'Odaberite vision model u Postavke → Modeli',
    toolsetsEnabled: (enabled, total) => `Omogućeno ${enabled}/${total} skupova alata`,
    configureToolset: label => `Konfiguriraj ${label}`,
    toggleToolset: label => `Uključi/isključi ${label} skup alata`,
    skillsLoadFailed: 'Nije moguće učitati vještine',
    toolsetsRefreshFailed: 'Nije moguće osvježiti skupove alata',
    skillEnabled: 'Vještina omogućena',
    skillDisabled: 'Vještina onemogućena',
    toolsetEnabled: 'Skup alata omogućen',
    toolsetDisabled: 'Skup alata onemogućen',
    appliesToNewSessions: name => `${name} primjenjuje se na nove sesije.`,
    failedToUpdate: name => `Nije moguće ažurirati ${name}`,
    sortMostUsed: 'Najčešće korišteno',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najčešće korišteno',
    sortLeastUsedAsc: '↑ Najmanje korišteno',
    enableAll: 'Omogući sve',
    disableAll: 'Onemogući sve',
    disableUnused: 'Onemogući nekorišteno',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'stavka' : 'stavke'} za nove sesije.`,
    bulkNoChange: 'Nema promjena.',
    usageCount: count => `korišteno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Ugrađeno',
      hub: 'Središte'
    },
    emptyNoneFound: noun => `Nije pronađeno ${noun}`,
    emptyNothingMatches: query => `Ništa ne odgovara “${query}”.`,
    emptyNoneAvailable: noun => `Još nema ${noun}.`,
    changesApplyNewSessions: 'Promjene vrijede za nove sesije.',
    skillUpdated: 'Vještina ažurirana',
    edit: 'Uredi',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Vještina arhivirana',
    skillArchivedMessage: 'Može se vratiti naredbom openamer curator restore.',
    hub: {
      searchPlaceholder: 'Pretraži središte vještina',
      search: 'Pretraži',
      searching: 'Pretraživanje...',
      connectingHubs: 'Povezivanje sa središtima vještina...',
      connectedHubs: 'Povezana središta:',
      featured: 'Istaknute vještine',
      landingHint:
        'Pretražite središte za pregled vještina koje se mogu instalirati iz službenog indeksa, GitHuba i izvora zajednice.',
      noResults: 'U središtu nisu pronađene odgovarajuće vještine.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultati'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vrijeme je isteklo: ${sources}`,
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Instaliranje...',
      uninstall: 'Deinstaliraj',
      uninstalling: 'Deinstaliranje...',
      updateAll: 'Ažuriraj instalirano',
      updating: 'Ažuriranje...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Skeniranje...',
      close: 'Zatvori',
      files: 'Datoteke',
      noReadme: 'Ova vještina nema pretpregled SKILL.md.',
      trust: {
        builtin: 'ugrađeno',
        trusted: 'pouzdano',
        community: 'zajednica'
      },
      verdictSafe: 'Sigurno',
      verdictCaution: 'Oprez',
      verdictDangerous: 'Opasno',
      policyAllow: 'Instalacija dopuštena',
      policyAsk: 'Provjerite prije instalacije',
      policyBlock: 'Instalacija blokirana pravilima',
      findings: count => `${count} ${count === 1 ? 'nalaz' : 'nalazi'}`,
      noFindings: 'Nema sigurnosnih nalaza.',
      installStarted: name => `Instaliranje ${name}...`,
      uninstallStarted: name => `Deinstaliranje ${name}...`,
      updateStarted: 'Ažuriranje instaliranih vještina...',
      actionFailed: 'Radnja s vještinom nije uspjela',
      actionLog: 'Zapisnik radnji',
      loadFailed: 'Učitavanje središta vještina nije uspjelo',
      previewFailed: 'Pregled vještine nije uspio',
      scanFailed: 'Sigurnosno skeniranje nije uspjelo',
      searchFailed: 'Pretraživanje središta nije uspjelo'
    },
    tabPlugins: 'Dodaci',
    searchPlugins: 'Pretraži dodatke...',
    pluginsCount: n => `${n} dodataka`,
    pluginsEmptyTitle: 'Nema pronađenih dodataka',
    pluginsEmptyDesc:
      'Instalirajte jedan iz Git repozitorija iznad — dodaci agenta ostaju neaktivni dok se ne omoguće.',
    pluginsNoMatch: 'Nijedan dodatak ne odgovara pretraživanju',
    pluginsLoadFailed: 'Nije moguće učitati dodatke',
    pluginsInstall: 'Instaliraj',
    pluginsInstallOk: name => `Dodatak "${name}" instaliran`,
    pluginsInstallFailed: 'Instalacija nije uspjela',
    pluginsInstallPlaceholder: 'vlasnik/repo ili https://github.com/vlasnik/repo',
    pluginsRescan: 'Ponovno skeniraj',
    pluginsRescanFailed: 'Ponovno skeniranje nije uspjelo',
    pluginsStatusDisabled: 'onemogućeno',
    pluginsStatusEnabled: 'omogućeno',
    pluginsSearchFailed: 'Pretraživanje GitHub-a nije uspjelo',
    pluginsDiscoverAction: query => `Pretraži GitHub za "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorija označenih s openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ništa na GitHub-u za "${query}" — pretraživanje pronalazi samo repozitorije s oznakom openamer-plugin, a neautentificirano pretraživanje GitHub-a ima ograničenje brzine. Umjesto toga, iznad instalirajte točan vlasnik/repo.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Nije moguće promijeniti stanje dodatka'
  },
  starmap: {
    title: 'Grafikon memorije',
    subtitle: (nodes, clusters) => `${nodes} vještina u ${clusters} kategorija`,
    close: 'Zatvori graf memorije',
    refresh: 'Osvježi',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Korišteno',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Nije moguće učitati graf memorije',
    loading: 'Učitavanje…',
    emptyTitle: 'Još ništa nije naučeno',
    emptyDesc: 'Dok OpenAmer gradi vještine i memorije za tvoj rad, one se pojavljuju ovdje.',
    share: 'Podijeli mapu',
    shareHint:
      'Kopiraj kod za dijeljenje ove mape ili zalijepi kod za učitavanje. Sadrži samo raspored, ne tvoj tekst memorije ili vještina.',
    shareTitle: 'Uvezi / izvezi mapu',
    sharePlaceholder: 'Zalijepi kod mape…',
    copy: 'Kopiraj kod mape',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapu',
    importBtn: 'Učitaj',
    importEmpty: 'Zalijepi kod mape za učitavanje.',
    importSuccess: nodes => `Učitana je karta s ${nodes} ${nodes === 1 ? 'čvor' : 'čvorovi'}.`,
    importedBadge: 'uvezena mapa',
    resetToMine: 'Natrag na moju mapu'
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Stvori stablo',
    subtitle: 'Aktivnost podagenata uživo za trenutačni krug.',
    emptyTitle: 'Nema podagenata uživo',
    emptyDesc: 'Kad krug delegira posao, podagenti ovdje prenose napredak.',
    running: 'U tijeku',
    failed: 'Neuspjelo',
    done: 'Gotovo',
    streaming: 'Strujanje',
    files: 'Datoteke',
    moreFiles: count => `+${count} datoteka više`,
    delegation: index => `Delegiranje ${index}`,
    workers: count => `${count} radnika`,
    workersActive: count => `${count} aktivnih`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktivnih`,
    failedCount: count => `${count} neuspjelih`,
    toolsCount: count => `${count} alata`,
    filesCount: count => `${count} datoteka`,
    updatedAgo: age => `ažurirano ${age}`,
    ageNow: 'sad',
    ageSeconds: seconds => `prije ${seconds} s`,
    ageMinutes: minutes => `prije ${minutes} min`,
    ageHours: hours => `prije ${hours} h`,
    ageDays: days => `prije ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} m ${seconds} s`,
    tokens: value => `${value} tokena`
  },
  commandCenter: {
    close: 'Zatvori centar naredbi',
    paletteTitle: 'Paleta naredbi',
    back: 'Natrag',
    searchPlaceholder: 'Pretraži sesije, prikaze i radnje',
    goTo: 'Idi na',
    goToSession: 'Idi na sesiju',
    branches: 'Grane',
    commands: 'Naredbe',
    startInBranch: branch => `Novi razgovor u ${branch}`,
    commandCenter: 'Centar naredbi',
    appearance: 'Izgled',
    settings: 'Postavke',
    changeTheme: 'Promijeni temu',
    changeColorMode: 'Promijeni način boja…',
    pets: {
      title: 'Ljubimci',
      placeholder: 'Pretraži ljubimce…',
      loading: 'Učitavanje galerije petdex…',
      error: 'Nije moguće dohvatiti galeriju petdex.',
      staleBackend:
        'Ponovno pokrenite OpenAmer za korištenje ljubimaca — pozadinski servis je stariji od ove značajke.',
      empty: 'Nema odgovarajućih ljubimaca.',
      turnOff: 'Isključi',
      turnOn: 'Uključi',
      installed: 'Instalirano',
      generatedTag: 'Generirano',
      adoptFailed: 'Nije moguće udomiti tog ljubimca.',
      toggleFailed: 'Nije moguće uključiti ili isključiti ljubimca.',
      noneAvailable: 'Nema dostupnih ljubimaca — odaberi jedan ispod za instalaciju.'
    },
    generatePet: {
      title: 'Generiraj ljubimca',
      placeholder: 'Opiši ljubimca za generiranje…',
      promptHint: 'Upiši opis, pa pritisni Enter za četiri skice izgleda.',
      readyHint: 'Pritisni Enter da iz opisa izradiš četiri skice izgleda.',
      generate: 'Generiraj',
      generating: 'Generiranje…',
      retry: 'Pokušaj ponovno',
      hatch: 'Izlezi',
      spawning: 'Stvaranje…',
      hatching: 'Izleženje tvog ljubimca…',
      hatchingSub: 'Oživljavanje…',
      hatched: 'Izleglo se!',
      hatchRow: (_state, done, total) => `Skiciranje kadra ${done} od ${total}…`,
      hatchComposing: 'Sastavljanje…',
      hatchSaving: 'Još malo…',
      namePlaceholder: 'Nazovi ljubimca',
      staleBackend: 'Ažuriraj OpenAmer za generiranje ljubimaca.',
      backgroundHint: 'Možeš zatvoriti ovo — OpenAmer će te obavijestiti kad završi.',
      slowProviderHint: 'To može potrajati nekoliko minuta',
      remix: 'Remiks',
      remixConfirmTitle: 'Preradi ovaj izgled?',
      remixConfirmBody: 'Time se generira novi set skica s ovom kao početnom točkom. Može potrajati nekoliko minuta.',
      genericError: 'Generiranje nije uspjelo — pokušaj ponovno ili odaberi prijedlog.',
      referenceImageTooLarge: 'Referentna slika je prevelika. Koristi sliku manju od 16 MB.',
      referenceImageInvalid: 'Nije moguće pročitati tu referentnu sliku. Pokušajte s PNG, JPG, WebP ili GIF.',
      adopt: 'Udomi',
      startOver: 'Počni ispočetka'
    },
    installTheme: {
      title: 'Instaliraj temu…',
      pageTitle: 'Instaliraj temu',
      placeholder: 'Pretraži VS Code Marketplace...',
      loading: 'Pretraživanje Marketplacea...',
      error: 'Nije moguće dohvatiti Marketplace.',
      empty: 'Nema odgovarajućih tema.',
      install: 'Instaliraj',
      installing: 'Instaliranje...',
      installed: 'Instalirano',
      installs: count => `${count} instalacija`
    },
    settingsFields: 'Polja postavki',
    mcpServers: 'MCP poslužitelji',
    archivedChats: 'Arhivirani razgovori',
    sections: {
      maintenance: 'Održavanje',
      sessions: 'Sesije',
      system: 'Sustav',
      usage: 'Korištenje'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, sigurnosne kopije, kurator i podaci memorije',
      sessions: 'Pretraži i upravljaj sesijama',
      system: 'Status, dnevnici i sistemske radnje',
      usage: 'Aktivnost tokena, troškova i vještina kroz vrijeme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Pokreni novu sesiju'
      },
      settings: {
        title: 'Postavke',
        detail: 'Konfiguriraj OpenAmer za stolno računalo'
      },
      skills: {
        title: 'Mogućnosti',
        detail: 'Vještine, alati i MCP poslužitelji'
      },
      messaging: {
        title: 'Razmjena poruka',
        detail: 'Postavi Telegram, Slack, Discord i ostalo'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj generirane izlaze'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Ploča sesija',
        detail: 'Pretraži, prikvači i upravljaj sesijama'
      },
      system: {
        title: 'Ploča sustava',
        detail: 'Status pristupnika, dnevnici, ponovno pokretanje/ažuriranje'
      },
      usage: {
        title: 'Ploča korištenja',
        detail: 'Tokeni, troškovi i aktivnost vještina'
      }
    },
    providerNavigate: 'Navigacija',
    providerSessions: 'Sesije',
    refresh: 'Osvježi',
    refreshing: 'Osvježavanje...',
    noResults: 'Nema odgovarajućih rezultata.',
    pinSession: 'Prikvači sesiju',
    unpinSession: 'Otprikvači sesiju',
    exportSession: 'Izvezi sesiju',
    deleteSession: 'Izbriši sesiju',
    noSessions: 'Još nema sesija.',
    gatewayRunning: 'Messaging gateway radi',
    gatewayStopped: 'Messaging gateway je zaustavljen',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne sesije ${count}`,
    restartGateway: 'Ponovno pokreni gateway',
    gatewayRestartFailed: 'Ponovno pokretanje gatewaya nije uspjelo.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'radi',
    actionDone: 'završeno',
    actionFailed: 'nije uspjelo',
    actionStartedWaiting: 'Radnja započeta, čekanje statusa...',
    loadingStatus: 'Učitavanje statusa...',
    recentLogs: 'Nedavni zapisi',
    noLogs: 'Zapisi još nisu učitani.',
    days: count => `${count}d`,
    statSessions: 'Sesije',
    statApiCalls: 'API pozivi',
    statTokens: 'Ulazni/izlazni tokeni',
    statCost: 'Proc. trošak',
    actualCost: cost => `stvarno ${cost}`,
    loadingUsage: 'Učitavanje potrošnje...',
    noUsage: period => `Nema potrošnje u posljednjih ${period} dana.`,
    retry: 'Ponovi',
    dailyTokens: 'Dnevni tokeni',
    input: 'ulaz',
    output: 'izlaz',
    noDailyActivity: 'Nema dnevne aktivnosti.',
    topModels: 'Najkorišteniji modeli',
    noModelUsage: 'Još nema korištenja modela.',
    topSkills: 'Najkorištenije vještine',
    noSkillActivity: 'Još nema aktivnosti vještina.',
    actions: count => `${count} radnji`,
    logFile: 'Datoteka zapisa',
    logLevel: 'Razina',
    logSearchPlaceholder: 'Filtriraj retke zapisa...',
    maintenance: {
      runOps: 'Dijagnostika',
      doctor: 'Pokreni dijagnostiku',
      doctorDesc: 'Provjeri instalaciju, konfiguraciju i pružatelje',
      securityAudit: 'Sigurnosna revizija',
      securityAuditDesc: 'Skeniraj konfiguraciju i vještine za rizične postavke',
      backup: 'Izradi sigurnosnu kopiju',
      backupDesc: 'Sažmi konfiguraciju, memorije, vještine i sesije',
      debugShare: 'Dijeljenje za otklanjanje pogrešaka',
      debugShareDesc:
        'Prenesite redigirano izvješće + dnevnike, dobit ćete poveznice za dijeljenje (automatski se briše za 6 h)',
      debugShareRunning: 'Prijenos izvješća za otklanjanje pogrešaka...',
      debugShareLinks: 'Poveznice za dijeljenje',
      debugShareFailed: 'Dijeljenje za otklanjanje pogrešaka nije uspjelo',
      copyLink: 'Kopiraj poveznicu',
      linkCopied: 'Poveznica kopirana',
      curator: 'Kustos vještina',
      curatorDesc: 'Pregled u pozadini koji arhivira zastarjele vještine koje je stvorio agent',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Onemogućeno',
      curatorLastRun: when => `Zadnje pokretanje ${when}`,
      curatorNeverRan: 'Nikad pokrenuto',
      pause: 'Pauziraj',
      resume: 'Nastavi',
      runNow: 'Pokreni sada',
      memoryData: 'Podaci memorije',
      memoryDataDesc: 'Ugrađene datoteke memorije koje se ubacuju u svaku sesiju',
      memoryProvider: name => `Aktivni pružatelj: ${name}`,
      builtinMemory: 'ugrađeno',
      memoryFile: 'Memorija agenta (MEMORY.md)',
      userFile: 'Korisnički profil (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Resetiraj memoriju',
      resetUser: 'Resetiraj profil',
      resetAll: 'Resetiraj oboje',
      resetConfirm: target => `Izbrisati ${target}? Ovo se ne može poništiti.`,
      resetDone: files => `Izbrisano ${files}.`,
      resetFailed: 'Resetiranje memorije nije uspjelo',
      actionStarted: name => `${name} je pokrenut — pratim zapisnik...`,
      actionFailed: name => `Pokretanje ${name} nije uspjelo`,
      running: 'Radi...',
      viewLog: 'Zapisnik radnji'
    }
  },
  messaging: {
    search: 'Pretraži poruke...',
    loading: 'Učitavanje platformi za razmjenu poruka...',
    loadFailed: 'Učitavanje platformi za razmjenu poruka nije uspjelo',
    states: {
      connected: 'Povezano',
      connecting: 'Povezivanje...',
      disabled: 'Onemogućeno',
      fatal: 'Pogreška',
      gateway_stopped: 'Pristupnik za poruke zaustavljen',
      not_configured: 'Potrebno postavljanje',
      pending_restart: 'Potrebno ponovno pokretanje',
      retrying: 'Ponovni pokušaj',
      startup_failed: 'Pokretanje nije uspjelo'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Ponovno pokrenite pristupnik na traci stanja da biste primijenili ovu promjenu.',
    hintGatewayStopped: 'Pokrenite pristupnik na traci stanja da biste se povezali.',
    credentialsSet: 'Vjerodajnice postavljene',
    needsSetup: 'Potrebno postavljanje',
    gatewayStopped: 'Pristupnik za poruke zaustavljen',
    getCredentials: 'Nabavite vjerodajnice',
    openSetupGuide: 'Otvori vodič za postavljanje',
    required: 'Obavezno',
    recommended: 'Preporučeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded:
      'Ova platforma ovdje ne treba token. Upotrijebite gornji vodič za postavljanje, zatim je omogućite u nastavku.',
    enabled: 'Omogućeno',
    disabled: 'Onemogućeno',
    unsavedChanges: 'Nespremljene promjene',
    saving: 'Spremanje...',
    saveChanges: 'Spremi promjene',
    saved: 'Spremljeno',
    replaceValue: 'Zamijeni trenutnu vrijednost',
    openDocs: 'Otvori dokumentaciju',
    clearField: key => `Očisti ${key}`,
    enableAria: name => `Omogući ${name}`,
    disableAria: name => `Onemogući ${name}`,
    platformEnabled: name => `${name} omogućeno`,
    platformDisabled: name => `${name} onemogućeno`,
    restartToApply: 'Ova promjena stupa na snagu nakon ponovnog pokretanja pristupnika.',
    setupSaved: name => `${name} postavljanje spremljeno`,
    restartToReconnect: 'Nove vjerodajnice stupaju na snagu nakon ponovnog pokretanja pristupnika.',
    keyCleared: key => `${key} očišćeno`,
    setupUpdated: name => `${name} postavljanje je ažurirano.`,
    failedUpdate: name => `Nije uspjelo ažuriranje ${name}`,
    failedSave: name => `Nije uspjelo spremanje ${name}`,
    failedClear: key => `Nije uspjelo čišćenje ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Izradite bota pomoću @BotFather, zatim zalijepite token koji vam daje.',
        placeholder: 'Zalijepite token Telegram bota'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dopušteni ID-ovi Telegram korisnika',
        help: 'Preporučeno. Numerički ID-ovi od @userinfobot odvojeni zarezom. Bez ovoga svatko može izravno pisati vašem botu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL posrednika',
        help: 'Potrebno samo na mrežama na kojima je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Izradite aplikaciju na Discord Developer Portalu, dodajte bota, zatim zalijepite njegov token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dopušteni ID-ovi Discord korisnika',
        help: 'Preporučeno. ID-ovi Discord korisnika odvojeni zarezom.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil odgovora',
        help: 'prvi, svi ili isključeno.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dopusti svim Discord korisnicima',
        help: 'Samo za razvoj. Kada je uključeno, svatko može izravno pisati botu bez popisa dopuštenih.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID matičnog kanala',
        help: 'Kanal u koji bot šalje proaktivne poruke (izlaz cron-a, podsjetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Naziv matičnog kanala',
        help: 'Prikazni naziv matičnog kanala u zapisima i statusnom izlazu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dopusti svim iMessage korisnicima',
        help: 'Kada je true, preskoči BlueBubbles popis dopuštenih.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dopusti svim Mattermost korisnicima'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Matični kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dopusti svim QQ korisnicima'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ matični kanal',
        help: 'Zadani kanal ili grupa za cron dostavu.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Naziv QQ matičnog kanala'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token Slack bota',
        help: 'Koristi token bota iz OAuth & Permissions nakon instalacije Slack aplikacije.',
        placeholder: 'Zalijepi Slack token bota'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack token aplikacije',
        help: 'Koristi token na razini aplikacije potreban za Socket Mode.',
        placeholder: 'Zalijepi Slack token aplikacije'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dopušteni Slack ID-ovi korisnika',
        help: 'Preporučeno. Slack ID-ovi korisnika odvojeni zarezom.'
      },
      MATTERMOST_URL: {
        label: 'URL poslužitelja',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dopušteni ID-ovi korisnika',
        help: 'Preporučeno. Mattermost ID-ovi korisnika odvojeni zarezom.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL kućnog poslužitelja',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Pristupni token'
      },
      MATRIX_USER_ID: {
        label: 'ID korisnika bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dopušteni Matrix korisnički ID-jevi',
        help: 'Preporučeno. ID-jevi korisnika odvojeni zarezom u formatu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL Signal mosta',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL pokrenutog signal-cli REST mosta.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Broj telefona',
        help: 'Broj registriran na vašem signal-cli mostu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dopušteni Signal korisnici',
        help: 'Preporučeno. Signal identifikatori odvojeni zarezom.'
      },
      WHATSAPP_ENABLED: {
        label: 'Omogući WhatsApp most',
        help: 'Automatski postavlja prekidač u nastavku. Ne dirajte osim ako znate da vam treba.'
      },
      WHATSAPP_MODE: {
        label: 'Način rada mosta'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dopušteni WhatsApp korisnici',
        help: 'Preporučeno. Brojevi telefona ili WhatsApp ID-jevi odvojeni zarezom.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Pretraži webhookove...',
    loading: 'Učitavanje webhookova...',
    loadFailed: 'Webhookovi se nisu uspjeli učitati',
    subscriptions: (count: number) => `Pretplate (${count})`,
    hint: 'Promjene pretplata automatski se ponovno učitavaju kad prijemnik radi. Onemogućene pretplate odbijaju dolazne događaje.',
    empty: 'Još nema webhook pretplata.',
    disabledTitle: 'Webhook prijemnik je onemogućen',
    disabledBody:
      'Webhookovi su zasebna gateway platforma. Omogućite ih ovdje za prihvat dolaznih HTTP događaja; kanali za razgovor potrebni su samo kad pretplata dostavlja na Telegram, Discord, Slack ili drugi kanal.',
    enable: 'Omogući webhookove',
    enabling: 'Omogućavanje...',
    enabled: (name: string) => `Omogućeno: "${name}"`,
    disabled: (name: string) => `Onemogućeno: "${name}"`,
    enableRow: 'Omogući',
    disableRow: 'Onemogući',
    delete: 'Izbriši',
    deleting: 'Brisanje...',
    deleted: 'Webhook je izbrisan',
    deleteTitle: 'Izbriši webhook',
    deleteDescPrefix: 'Ovo će trajno ukloniti ',
    deleteDescSuffix: '. Ovo se ne može poništiti.',
    deleteFailed: (name: string) => `Brisanje nije uspjelo: "${name}"`,
    toggleFailed: (name: string) => `Ažuriranje "${name}" nije uspjelo`,
    newSubscription: 'Nova pretplata',
    restarting: 'Pristupnik se ponovno pokreće...',
    restartNeeded:
      'Webhookovi su omogućeni, ali pristupnik se još mora ponovno pokrenuti prije nego što prijamnik bude dostupan.',
    restartGateway: 'Ponovno pokreni pristupnik',
    restartingGateway: 'Ponovno pokretanje...',
    restartFailed: (detail: string) => `Ponovno pokretanje pristupnika nije uspjelo${detail}`,
    enabledRestarting: 'Webhookovi omogućeni; pristupnik se ponovno pokreće...',
    all: '(sve)',
    deliverOnly: 'samo isporuka',
    createdTitle: 'Pretplata stvorena',
    createdSecretHint: 'Kopiraj tajnu sada — prikazuje se samo jednom.',
    webhookUrl: 'URL webhooka',
    secretOnce: 'Tajna (prikazuje se jednom)',
    done: 'Gotovo',
    fieldName: 'Naziv',
    fieldNamePlaceholder: 'npr. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Što ovaj webhook radi (neobavezno)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'odvojeno zarezom, ostavite prazno za sve',
    fieldSkills: 'Vještine',
    fieldSkillsPlaceholder: 'nazivi vještina odvojeni zarezom (neobavezno)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo podatke',
    fieldPrompt: 'Upit',
    fieldPromptPlaceholder: 'Upute za agenta kad se ova veb-kuka aktivira (neobavezno)',
    nameRequired: 'Naziv je obavezan',
    create: 'Kreiraj',
    creating: 'Kreiranje...',
    created: 'Kreirano',
    createFailed: (detail: string) => `Kreiranje nije uspjelo: ${detail}`,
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
    nameHint: 'Mala slova, znamenke, crtice i donje crte. Mora započeti slovom ili znamenkom.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profil' : 'profili'}`,
    search: 'Pretraži profile...',
    loading: 'Učitavanje profila...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Prikaži sve profile',
    switchToProfile: name => `Prebaci na ${name}`,
    manageProfiles: 'Upravljaj profilima…',
    actionsFor: name => `Radnje za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    autoColor: 'Automatski',
    noProfiles: 'Još nema profila.',
    selectPrompt: 'Odaberi profil za prikaz detalja.',
    refresh: 'Osvježi profile',
    refreshing: 'Osvježavanje profila',
    default: 'zadano',
    skills: count => `${count} ${count === 1 ? 'vještina' : 'vještine'}`,
    env: 'okruženje',
    defaultBadge: 'Zadano',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavljanje',
    copying: 'Kopiranje...',
    modelLabel: 'Model',
    skillsLabel: 'Vještine',
    notSet: 'Nije postavljeno',
    soulDesc: 'Sustavni prompt i upute za personu ugrađene u ovaj profil.',
    soulOptional: 'neobavezno',
    soulPlaceholder: mode => `Sustavni prompt / persona za ovaj profil.
Ostavi prazno za zadano ${mode}.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nepohranjene promjene',
    loadingSoul: 'Učitavanje SOUL.md...',
    emptySoul: 'Prazan SOUL.md — počni pisati personu...',
    saving: 'Spremanje...',
    saveSoul: 'Spremi SOUL.md',
    deleteTitle: 'Izbriši profil?',
    deleteDescPrefix: 'Ovim će biti izbrisan ',
    deleteDescMid: ' i uklonjen njegov ',
    deleteDescSuffix: ' direktorij. Ova radnja je nepovratna.',
    deleting: 'Brisanje...',
    createDesc: 'Profili su neovisna OpenAmer okruženja: zasebne konfiguracije, vještine i SOUL.md.',
    nameLabel: 'Naziv',
    cloneFrom: 'Kloniraj iz',
    cloneFromNone: 'Nijedan (prazno)',
    cloneFromDesc: 'Kopira konfiguraciju, vještine i SOUL.md iz odabranog izvornog profila.',
    cloneFromDefault: 'Kloniraj iz zadane postavke',
    cloneFromDefaultDesc: 'Kopiraj konfiguraciju, vještine i SOUL.md iz svog zadane postavke profila.',
    invalidName: hint => `Nevaljan naziv. ${hint}`,
    nameRequired: 'Naziv je obavezan.',
    creating: 'Stvaranje...',
    createAction: 'Stvori profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje ažurira direktorij profila i sve skripte omotača u ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenovanje...',
    created: 'Profil stvoren',
    renamed: 'Profil preimenovan',
    deleted: 'Profil izbrisan',
    setupCopied: 'Naredba za postavljanje kopirana',
    soulSaved: 'SOUL.md spremljen',
    failedLoad: 'Učitavanje profila nije uspjelo',
    failedDelete: 'Brisanje profila nije uspjelo',
    failedCopy: 'Kopiranje naredbe za postavljanje nije uspjelo',
    failedLoadSoul: 'Učitavanje SOUL.md nije uspjelo',
    failedSaveSoul: 'Spremanje SOUL.md nije uspjelo',
    failedCreate: 'Stvaranje profila nije uspjelo',
    failedRename: 'Preimenovanje profila nije uspjelo'
  },
  cron: {
    close: 'Zatvori cron',
    title: 'Zakazani poslovi',
    count: count => `${count} ${count === 1 ? 'posao' : 'poslovi'}`,
    search: 'Pretraži cron poslove...',
    loading: 'Učitavanje cron poslova...',
    states: {
      enabled: 'omogućeno',
      scheduled: 'zakazano',
      running: 'u tijeku',
      paused: 'pauzirano',
      disabled: 'onemogućeno',
      error: 'greška',
      completed: 'dovršeno'
    },
    deliveryLabels: {
      local: 'Ovo računalo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta'
    },
    scheduleLabels: {
      daily: 'Dnevno',
      weekdays: 'Radni dani',
      weekly: 'Tjedno',
      monthly: 'Mjesečno',
      hourly: 'Svaki sat',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Prilagođeno'
    },
    scheduleHints: {
      daily: 'Svaki dan u 9:00',
      weekdays: 'Od ponedjeljka do petka u 9:00',
      weekly: 'Svakog ponedjeljka u 9:00',
      monthly: 'Prvog dana svakog mjeseca u 9:00',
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
    weekdaysAt: time => `Radnim danom u ${time}`,
    everyDayOfWeekAt: (day, time) => `Svaki ${day} u ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mjesečno na dan ${dayOfMonth} u ${time}`,
    topOfHour: 'Na početku svakog sata',
    everyHourAt: minute => `Svaki sat u :${minute}`,
    newCron: 'Novi cron',
    emptyDescNew:
      'Zakažite pokretanje upita prema cron izrazu. OpenAmer će ga pokrenuti i dostaviti rezultate na odredište koje odaberete.',
    emptyDescSearch: 'Pokušajte širi upit za pretraživanje.',
    emptyTitleNew: 'Još nema zakazanih poslova',
    emptyTitleSearch: 'Nema podudaranja',
    last: 'Posljednje:',
    next: 'Sljedeće:',
    noRuns: 'Još nema pokretanja',
    manage: 'Upravljaj',
    showRuns: 'Prikaži pokretanja',
    hideRuns: 'Sakrij pokretanja',
    runHistory: 'Povijest pokretanja',
    actionsFor: title => `Radnje za ${title}`,
    actionsTitle: 'Radnje cron posla',
    resume: 'Nastavi cron',
    pause: 'Pauziraj cron',
    resumeTitle: 'Nastavi',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni odmah',
    edit: 'Uredi cron',
    deleteTitle: 'Izbrisati cron zadatak?',
    deleteDescPrefix: 'Ovo će ukloniti ',
    deleteDescSuffix: ' trajno. Odmah će se prestati pokretati.',
    deleting: 'Brisanje...',
    resumed: 'Cron nastavljen',
    paused: 'Cron pauziran',
    triggered: 'Cron pokrenut',
    deleted: 'Cron izbrisan',
    created: 'Cron stvoren',
    updated: 'Cron ažuriran',
    failedLoad: 'Učitavanje cron zadataka nije uspjelo',
    failedUpdate: 'Ažuriranje cron zadatka nije uspjelo',
    failedTrigger: 'Pokretanje cron zadatka nije uspjelo',
    failedDelete: 'Brisanje cron zadatka nije uspjelo',
    failedSave: 'Spremanje cron zadatka nije uspjelo',
    editTitle: 'Uredi cron zadatak',
    createTitle: 'Novi cron zadatak',
    editDesc: 'Ažurirajte raspored, upit ili cilj dostave. Promjene se primjenjuju pri sljedećem pokretanju.',
    createDesc:
      'Zakažite automatsko pokretanje upita. Koristite cron sintaksu ili prirodnu frazu poput "svakih 15 minuta".',
    nameLabel: 'Naziv',
    namePlaceholder: 'Jutarnji sažetak',
    promptLabel: 'Upit',
    promptPlaceholder: 'Sažmi moje nepročitane Slack rasprave i pošalji mi e-poštom 5 najboljih...',
    frequencyLabel: 'Učestalost',
    deliverLabel: 'Dostavi na',
    deliverNeedsHomeChannel: 'prvo postavite matični kanal',
    modelLabel: 'Model',
    modelDefault: 'Zadano (globalni model)',
    customScheduleLabel: 'Prilagođeni raspored',
    customPlaceholder: '0 9 * * * ili radnim danom u 9:00',
    customHint: 'Cron izraz ili fraze poput "svaki sat" ili "radnim danom u 9:00".',
    optional: 'Neobavezno',
    promptRequired: 'Upit je obavezan.',
    promptScheduleRequired: 'Upit i raspored su obavezni.',
    scheduleRequired: 'Raspored je obavezan.',
    scriptOnlyEditHint: 'Zadatak samo sa skriptom (bez AI upita). ID zadatka:',
    saveChanges: 'Spremi promjene',
    createAction: 'Stvori cron',
    tabs: {
      jobs: 'Zadaci',
      blueprints: 'Nacrti'
    },
    blueprints: {
      tab: 'Predlošci',
      startFrom: 'Počni od',
      custom: 'Prilagođeno',
      subtitle: 'Gotove automatizacije',
      dialogDesc: 'Ispuni detalje i zakaži.',
      scheduleIt: 'Zakaži',
      scheduling: 'Zakazivanje...',
      scheduled: 'Predložak je zakazan',
      loading: 'Učitavanje predložaka...',
      failedLoad: 'Učitavanje predložaka nije uspjelo',
      emptyTitle: 'Nema dostupnih predložaka',
      emptyDesc: 'Na ovom pozadinskom sustavu nema dostupnih predložaka automatizacije.'
    },
    runOk: 'U redu',
    runFailed: 'Neuspješno'
  },
  artifacts: {
    search: 'Pretraži artefakte...',
    refresh: 'Osvježi artefakte',
    refreshing: 'Osvježavanje artefakata',
    indexing: 'Indeksiranje nedavnih artefakata sesije',
    tabAll: 'Sve',
    tabImages: 'Slike',
    tabFiles: 'Datoteke',
    tabLinks: 'Poveznice',
    noArtifactsTitle: 'Nema pronađenih artefakata',
    noArtifactsDesc: 'Generirane slike i datotečni izlazi pojavit će se ovdje kad ih sesije stvore.',
    failedLoad: 'Učitavanje artefakata nije uspjelo',
    openFailed: 'Otvaranje nije uspjelo',
    itemsImage: 'slike',
    itemsLink: 'poveznice',
    itemsFile: 'datoteke',
    itemsGeneric: 'stavke',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Idi na ${itemLabel} stranicu ${page}`,
    colTitleLink: 'Naslov poveznice',
    colTitleFile: 'Naziv',
    colTitleDefault: 'Naslov / naziv',
    colLocationLink: 'URL',
    colLocationFile: 'Putanja',
    colLocationDefault: 'Lokacija',
    colSession: 'Sesija',
    kindImage: 'slika',
    kindFile: 'datoteka',
    kindLink: 'poveznica',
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
    noMatch: query => `Nijedna sesija ne odgovara “${query}”.`,
    results: 'Rezultati',
    pinned: 'Prikvačeno',
    sessions: 'Sesije',
    cronJobs: 'Cron zadaci',
    groupAriaGrouped: 'Prikaži sesije kao jedan popis',
    groupAriaUngrouped: 'Grupiraj sesije po radnom prostoru',
    showProjects: 'Prikaži projekte',
    showSessions: 'Prikaži sesije',
    groupTitleGrouped: 'Razgrupiraj sesije',
    groupTitleUngrouped: 'Grupiraj po radnom prostoru',
    allPinned: 'Ovdje je sve prikvačeno. Otkvači razgovor da se prikaže među nedavnima.',
    shiftClickHint: 'Shift-klik na razgovor za prikvačivanje',
    noWorkspace: 'Nema radnog prostora',
    noProject: 'Nema projekta',
    projectEmpty: 'Još nema sesija',
    noSessions: 'Još nema sesija',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Novi projekt',
      createTitle: 'Novi projekt',
      createDesc: 'Nazovi radni prostor i dodaj jednu ili više mapa.',
      renameTitle: 'Preimenuj projekt',
      addFolderTitle: 'Dodaj mapu',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Mape',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čemu je ovaj projekt? (sprema se u IDEA.md)',
      ideaGenerate: 'Generiraj ideju',
      ideaGenerating: 'Generiranje…',
      ideaShuffle: 'Promiješaj predloške',
      noFolders: 'Još nema dodanih mapa.',
      addFolder: 'Dodaj mapu',
      primaryBadge: 'Primarna',
      removeFolder: 'Ukloni',
      create: 'Stvori',
      menu: 'Radnje projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Izgled',
      noColor: 'Bez boje',
      menuAddFolder: 'Dodaj mapu',
      menuSetActive: 'Postavi kao aktivno',
      menuDelete: 'Izbriši',
      reveal: 'Prikaži u mapi',
      copyPath: 'Kopiraj putanju',
      removeFromSidebar: 'Sakrij s bočne trake',
      createFailed: 'Nije moguće stvoriti projekt',
      staleBackend:
        'Ažurirajte OpenAmer pozadinski sustav za stvaranje projekata — vaš je pozadinski sustav stariji od ove desktop aplikacije (Postavke → Ažuriranja → Pozadinski sustav).',
      deleteConfirm:
        'Time se uklanja spremljeni projekt iz programa OpenAmer. Datoteke, git repozitoriji i radna stabla ostaju netaknuti.',
      startWork: 'Novo radno stablo',
      newWorktreeTitle: 'Novo radno stablo',
      newWorktreeDesc: 'Nazovite granu za ovo radno stablo.',
      branchPlaceholder: 'npr. moja-značajka',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pretraži grane…',
      baseBranchNone: 'Nema pronađenih grana',
      startWorkFailed: 'Nije moguće stvoriti radno stablo',
      convertBranch: 'Pretvori granu…',
      convertBranchTitle: 'Pretvori granu',
      convertBranchDesc: 'Otvorite izdvojene grane ili stvorite radno stablo za slobodnu granu.',
      convertBranchPlaceholder: 'Pretraži grane…',
      convertBranchInstead: 'Pretvori postojeću granu',
      branchOpenExisting: 'otvori',
      branchSwitchHome: 'prebaci na početnu',
      branchCreateWorktree: 'novo radno stablo',
      branchesLoading: 'Učitavanje grana…',
      noBranches: 'Nema pronađenih grana',
      removeWorktree: 'Ukloni radno stablo',
      removeWorktreeFailed: 'Nije moguće ukloniti radno stablo (nezabilježene promjene?)',
      removeWorktreeConfirm:
        'Uklonite ga iz Gita (briše direktorij radnog stabla; grana ostaje) ili samo sakrijte traku s bočne ploče i ostavite radno stablo na disku.',
      removeWorktreeDirty:
        'Ovo radno stablo ima nezabilježene promjene. Prisilno ga uklonite (odbacuje te promjene) ili samo sakrijte traku i ostavite ga na disku.',
      forceRemove: 'Prisilno ukloni',
      enter: label => `Otvori ${label}`,
      reorder: label => `Preuredi ${label}`,
      toggle: label => `Uključi/isključi ${label} sesije`,
      back: 'Svi projekti'
    },
    newSessionIn: label => `Nova sesija za ${label}`,
    showMoreIn: (count, label) => `Prikaži još ${count} u ${label}`,
    loading: 'Učitavanje…',
    loadMore: 'Učitaj još',
    loadCount: step => `Učitaj još ${step}`,
    row: {
      pin: 'Prikvači',
      unpin: 'Otkrij',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Grana',
      rename: 'Preimenuj',
      archive: 'Arhiviraj',
      newWindow: 'Novo okno',
      hideTabBar: 'Sakrij traku kartica',
      openInNewTab: 'Otvori u novoj kartici',
      openInSplit: 'Otvori podijeljeno',
      copyIdFailed: 'Nije moguće kopirati ID sesije',
      actionsFor: title => `Radnje za ${title}`,
      sessionActions: 'Radnje sesije',
      sessionRunning: 'Sesija se izvršava',
      needsInput: 'Zahtijeva vaš unos',
      waitingForAnswer: 'Čeka vaš odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinski zadatak se izvršava',
      handoffOrigin: platform => `Preuzeto iz ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje nije uspjelo',
      renameTitle: 'Preimenuj sesiju',
      renameDesc: 'Dajte ovom chatu nezaboravan naslov. Ostavite prazno za brisanje.',
      untitledPlaceholder: 'Sesija bez naslova',
      untitledChat: id => `Razgovor ${id}`,
      ageNow: 'sada',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Ranije danas',
      yesterday: 'Jučer',
      thisWeek: 'Ranije ovaj tjedan',
      lastWeek: 'Prošli tjedan',
      thisMonth: 'Ranije ovaj mjesec'
    }
  },
  composer: {
    message: 'Poruka',
    wakingProfile: profile => `Budim se ${profile}…`,
    placeholderStarting: 'Pokrećem OpenAmer...',
    placeholderReconnecting: 'Ponovno se povezujem s OpenAmer…',
    placeholderFollowUp: 'Pošalji follow-up',
    newSessionPlaceholders: [
      'Što gradimo?',
      'Daj OpenAmeru zadatak',
      'Što ti je na umu?',
      'Opiši što ti treba',
      'Što da uzmemo u ruke?',
      'Pitaj bilo što',
      'Kreni s ciljem'
    ],
    followUpPlaceholders: [
      'Pošalji follow-up poruku',
      'Dodaj više konteksta',
      'Preciziraj zahtjev',
      'Što dalje?',
      'Nastavi',
      'Pomakni dalje',
      'Prilagodi ili nastavi'
    ],
    startVoice: 'Započni glasovni razgovor',
    queueMessage: 'Stavi poruku u red',
    steer: 'Usmjeri trenutno izvođenje',
    stop: 'Zaustavi',
    send: 'Pošalji',
    speaking: 'Govori',
    transcribing: 'Prepisuje',
    thinking: 'Razmišlja',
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
    lookupLoading: 'Pretraživanje…',
    lookupNoMatches: 'Nema podudaranja.',
    lookupTry: 'Pokušaj',
    lookupOr: 'ili',
    commonCommands: 'Uobičajene naredbe',
    hotkeys: 'Prečaci',
    helpFooter: 'otvara cijeli panel · backspace zatvara',
    commandDescs: {
      '/help': 'cijeli popis naredbi + tipkovnički prečaci',
      '/clear': 'započni novu sesiju',
      '/resume': 'nastavi prethodnu sesiju',
      '/details': 'upravljaj razinom detalja transkripta',
      '/copy': 'kopiraj odabir ili posljednju poruku asistenta',
      '/quit': 'izađi iz OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj datoteke, mape, URL-ove, git',
      'composer.slash': 'paleta slash naredbi',
      'composer.help': 'ova brza pomoć (Delete za zatvaranje)',
      'composer.sendNewline': 'pošalji · Shift+Enter za novi red',
      'composer.sendQueued': 'pošalji sljedeći potez iz reda čekanja',
      'keybinds.openPanel': 'svi tipkovnički prečaci',
      'composer.cancel': 'zatvori popover · otkaži izvršavanje',
      'composer.history': 'kruži popover / povijest'
    },
    attachUrlTitle: 'Priloži URL',
    attachUrlDesc: 'OpenAmer će dohvatiti stranicu i uključiti je kao kontekst za ovaj potez.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Uključi cijeli URL, npr. ',
    attach: 'Priloži',
    queued: count => `${count} Na čekanju`,
    queuedPaused: count => `${count} Na čekanju — pauzirano`,
    attachmentOnly: 'Poruka samo s privitkom',
    emptyTurn: 'Prazna poruka',
    attachments: count => `${count} ${count === 1 ? 'privitak' : 'privitci'}`,
    editingInComposer: 'Uređivanje u sastavljaču',
    editingQueuedInComposer: 'Uređivanje poruke na čekanju u sastavljaču',
    queueEdit: 'Uredi',
    queueSendNext: 'Dalje',
    queueSend: 'Pošalji',
    queueDelete: 'Izbriši',
    queueResume: 'Nastavi',
    queueResumeTip: 'Zaustavljeno gumbom Stop — nastavi slanje poruka na čekanju',
    queueStuckTitle: 'Poruka na čekanju nije poslana',
    queueStuckBody:
      'Slanje poruke na čekanju stalno nije uspijevalo. Još je u redu čekanja — pokušajte je ponovno poslati.',
    previewUnavailable: 'Pregled nije dostupan',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Nije moguće pregledati ${label}`,
    removeAttachment: label => `Ukloni ${label}`,
    dictating: 'Diktiranje',
    preparingAudio: 'Priprema zvuka',
    speakingResponse: 'Govorni odgovor',
    readingAloud: 'Čitanje naglas',
    themeSuggestions: 'Prijedzi tema radne površine',
    noMatchingThemes: 'Nema odgovarajućih tema.',
    themeTryPre: 'Pokušajte ',
    themeTryPost: '.',
    attachLabel: 'Priloži',
    files: 'Datoteke…',
    folder: 'Mapa…',
    images: 'Slike…',
    pasteImage: 'Zalijepi sliku',
    url: 'URL…',
    promptSnippets: 'Isječci upita…',
    tipPre: 'Savjet: upišite ',
    tipPost: ' za izravno upućivanje na datoteke.',
    snippetsTitle: 'Isječci upita',
    snippetsDesc: 'Odaberite početni upit za umetanje u polje za unos.',
    dropFiles: 'Ispustite datoteke za prilaganje',
    dropSession: 'Ispustite za povezivanje ovog čavla',
    snippets: {
      codeReview: {
        label: 'Pregled koda',
        description: 'Provjeri trenutnu promjenu na regresije, ispuštene rubne slučajeve i nedostajuće testove.',
        text: 'Pregledaj ovo na pogreške, regresije i nedostajuće testove.'
      },
      implementationPlan: {
        label: 'Plan implementacije',
        description: 'Skiciraj pristup prije diranja koda kako bi razlika ostala fokusirana.',
        text: 'Napravi sažet plan implementacije prije mijenjanja koda.'
      },
      explainThis: {
        label: 'Objasni ovo',
        description: 'Prođi kroz to kako odabrani kod radi i uputi na ključne datoteke.',
        text: 'Objasni kako ovo radi i uputi me na ključne datoteke.'
      }
    },
    promptLab: {
      title: 'Laboratorij upita',
      description: 'Pretražite, pregledajte po temi ili spremite vlastite upite.',
      searchPlaceholder: 'Pronađi upite',
      saved: 'Spremljeni upiti',
      savedEmpty: 'Još nema spremljenih upita',
      topicsTitle: 'Teme',
      showLess: 'Prikaži manje',
      showMore: 'Prikaži više',
      filterAll: 'Sve',
      filterCore: 'OpenAmer',
      filterOwn: 'Moji',
      empty: 'Nema podudarnih upita',
      emptyHint: 'Odaberite drugu temu ili očistite pretragu.',
      newPrompt: 'Novi upit',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Tekst upita s [čuvarima mjesta]',
      savePrompt: 'Spremi upit',
      cancelPrompt: 'Odustani',
      bookmark: 'Označi upit',
      unsavePrompt: 'Ukloni oznaku',
      removePrompt: 'Izbriši upit',
      suggestedByCore: 'Predložio OpenAmer',
      createdByYou: 'Kreirali ste vi',
      insertHint: 'na upitu ga umeće u sastavljač',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Pitaj',
        assist: 'Pomozi',
        followUp: 'Nastavak',
        code: 'Kod',
        create: 'Stvori',
        edit: 'Uredi',
        learn: 'Uči',
        optimize: 'Optimiraj',
        personalize: 'Prilagodi',
        prepare: 'Pripremi',
        troubleshoot: 'Rješavanje problema'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Usporedi AI‑pomoćnu analizu s ručnom analizu za [purpose]: snage, slabe točke i koja metoda pobjeđuje u kojem slučaju.',
          title: 'Usporedi AI s ručnom analizu'
        },
        'compare-options': {
          body: 'Izlistaj prednosti i nedostatke [Option A] i [Option B] za [project] prema istim kriterijima, zatim preporuči jednu s razlogom.',
          title: 'Procijeni opcije A i B'
        },
        'compare-history': {
          body: 'Usporedi kako su [projects or approaches] radili tijekom [time range] i izvuči lekcije koje još uvijek vrijede.',
          title: 'Usporedi prošlu izvedbu'
        },
        'summarize-differences': {
          body: 'Sažmi ključne razlike između [tool 1] i [tool 2] za [use case] u tablici: sposobnost, trošak, napor, rizik.',
          title: 'Sažmi razlike alata'
        },
        'root-cause': {
          body: 'Analiziraj [symptom] i razdvoji uzrok od nuspojava. Za svaku hipotezu nazovi provjeru koja bi je opovrgnula.',
          title: 'Razdvoji uzrok od simptoma'
        },
        'measure-claim': {
          body: 'Moja tvrdnja je [claim]. Definiraj točno mjerenje koje bi je potvrdilo ili opovrglo, zatim ga provedi i prijavi broj.',
          title: 'Pretvori tvrdnju u mjerenje'
        },
        'clarify-scope': {
          body: 'Prije implementacije [task], postavi mi pet pitanja čija bi odgovora najviše promijenila dizajn.',
          title: 'Razjasni prije izgradnje'
        },
        'challenge-assumptions': {
          body: 'Navedi svaku pretpostavku koju ovaj plan ima o [area]. Označi koje su provjerene, a koje su nagađanja.',
          title: 'Otkrij skrivene pretpostavke'
        },
        'whats-missing': {
          body: 'Što ovdje nedostaje da bi se [goal] mogao smatrati završenim? Navedi zasebno nedostatke u dokazima, testovima, dokumentaciji i rukovanju pogreškama.',
          title: 'Što još nedostaje'
        },
        'decision-record': {
          body: 'Napiši kratak zapis o odluci za [decision]: kontekst, razmatrane opcije, izbor, posljedice i što bi ga poništilo.',
          title: 'Napiši zapis o odluci'
        },
        'second-opinion': {
          body: 'Djeluj kao skeptični recenzent [plan or code]. Gdje bi očekivao da će prvo puknuti i koja je najjeftinija zaštita od toga?',
          title: 'Zatraži drugo mišljenje'
        },
        'plan-my-day': {
          body: 'Poredaj otvorene zadatke u ovom projektu prema utjecaju i odaberi tri stvari koje bih danas trebao napraviti, s razlogom za svaku.',
          title: 'Planiraj moj dan'
        },
        'summarize-thread': {
          body: 'Sažmi ovaj razgovor: donesene odluke, otvorena pitanja i što slijedi. Neka bude kraće od 150 riječi.',
          title: 'Sažmi ovaj niz poruka'
        },
        'draft-reply': {
          body: 'Napiši nacrt odgovora na [message] u mom stilu: kratko, činjenično, bez suvišnog. Navedi jednu stvar koja mi još treba od njih.',
          title: 'Napiši nacrt odgovora'
        },
        checklist: {
          body: 'Pretvori [goal] u uređeni popis za provjeru s korakom provjere za svaku stavku, tako da ništa ne može biti označeno kao gotovo bez dokaza.',
          title: 'Pretvori ovo u popis za provjeru'
        },
        'meeting-notes': {
          body: 'Pretvori ove bilješke u akcijske stavke s vlasnikom i sljedećim korakom, zatim navedi što je još neodlučeno.',
          title: 'Bilješke u akcije'
        },
        'resume-work': {
          body: 'Pročitaj trenutno stanje ovog projekta i točno mi reci gdje smo stali, što je provjereno i koji je jedini sljedeći korak.',
          title: 'Nastavi gdje smo stali'
        },
        'find-open-todos': {
          body: 'Pretraži ovaj projekt za TODO, FIXME i nedovršene putove koda, zatim ih poredaj po riziku ako ostanu takvi.',
          title: 'Pronađi nedovršeno'
        },
        'recap-session': {
          body: 'Sažmi posljednju sesiju o [topic]: što se promijenilo na disku, što je samo tvrđeno i što još treba dokaz.',
          title: 'Sažmi posljednju sesiju'
        },
        'catch-up-changes': {
          body: 'Pokaži mi što se promijenilo u ovom repozitoriju od [date or commit] i odvoji promjene ponašanja od refaktoriranja i formatiranja.',
          title: 'Pregledaj promjene'
        },
        'restore-context': {
          body: 'Obnovi moj kontekst za [task] iz repozitorija i bilješki: što radi, kako se testira i gdje obično pukne.',
          title: 'Obnovi moj kontekst'
        },
        'code-review': {
          body: 'Pregledaj trenutnu promjenu zbog regresija, izgubljenih rubnih slučajeva i nedostajućih testova. Prijavi nalaze prema ozbiljnosti, s datotekom i retkom.',
          title: 'Pregled koda'
        },
        'implementation-plan': {
          body: 'Napiši kratak plan implementacije prije diranja koda: datoteke, redoslijed promjena, rizici i kako se svaki korak provjerava.',
          title: 'Plan implementacije'
        },
        'explain-this': {
          body: 'Objasni kako ovo radi i uputi me na ključne datoteke: ulazna točka, tok podataka i neobični dio.',
          title: 'Objasni ovaj kod'
        },
        'write-tests': {
          body: 'Napiši testove koji nedostaju za ovu promjenu, uključujući jedan koji pada prije popravka. Pokreni ih i prikaži izlaz.',
          title: 'Napiši nedostajuće testove'
        },
        'find-bug': {
          body: 'Pronađi zašto se [symptom] događa. Oblikuj jednu hipotezu odjednom, dokaži ili obori mjerenjem i tek onda mijenjaj kod.',
          title: 'Pronađi pogrešku'
        },
        'tighten-diff': {
          body: 'Smanji ovu promjenu na najmanji diff koji rješava problem. Navedi što bi izostavio i zašto.',
          title: 'Drži diff malim'
        },
        'scaffold-feature': {
          body: 'Izradi kostur za [feature] od kraja do kraja: model podataka, ulazna točka, testovi i dokumentacija. Navedi svaku datoteku koju stvaraš.',
          title: 'Izradi kostur funkcije'
        },
        'write-readme': {
          body: 'Napiši README za ovaj projekt: što radi, kako ga pokrenuti, kako provjeriti da radi i poznata ograničenja.',
          title: 'Napiši README'
        },
        'api-endpoint': {
          body: 'Dodaj endpoint za [resource]: rutu, validaciju, slučajeve pogrešaka i test za svaki slučaj. Slijedi postojeće obrasce.',
          title: 'Dodaj endpoint'
        },
        'ui-component': {
          body: 'Izgradi [component] s postojećim primitivima: stanja učitavanja, prazno, pogreška i puno, plus pristup tipkovnicom.',
          title: 'Izgradi UI komponentu'
        },
        'sample-data': {
          body: 'Generiraj realistične uzorke podataka za [entity]: 20 redaka koji izlažu rubne slučajeve koje UI mora podnijeti.',
          title: 'Generiraj uzorke podataka'
        },
        'rename-across': {
          body: 'Preimenuj [old name] u [new name] svuda gdje se koristi, uključujući testove, dokumentaciju i konfiguraciju. Prikaži popis prije uređivanja.',
          title: 'Preimenovanje kroz cijelu bazu koda'
        },
        'extract-function': {
          body: 'Izvuci [block] u imenovanu funkciju s testom. Zadrži ponašanje identičnim i obrazloži zašto je ime ispravno.',
          title: 'Izvuci funkciju'
        },
        'migrate-api': {
          body: 'Migriraj [call site] na [new API]. Navedi sve razlike u ponašanju i pokrij svaku testom.',
          title: 'Migracija na novi API'
        },
        'update-deps': {
          body: 'Ažuriraj [dependency] na najnoviju kompatibilnu verziju, pokreni provjere i prijavi što se pokvarilo s diffom koji je to popravio.',
          title: 'Ažuriranje zavisnosti'
        },
        'format-pass': {
          body: 'Pokreni formatter na [path] kao zaseban commit kako bi sljedeća stvarna promjena bila čitljiva. Dokaži da diff uključuje samo formatiranje.',
          title: 'Samo formatiranje'
        },
        'tour-codebase': {
          body: 'Daj mi pregled čitanja ove baze koda: pet datoteka koje je najviše objašnjavaju, pravim redom, s po jednom rečenicom.',
          title: 'Pregled baze koda'
        },
        'teach-concept': {
          body: 'Nauči me [concept] počevši od onoga što već znam o [related thing], s jednim primjerom i jednom zamkom.',
          title: 'Nauči me koncept'
        },
        'trace-dataflow': {
          body: 'Prati [value] od mjesta ulaska u sustav do mjesta gdje se pohranjuje i prikazuje. Navedi svaki skok prema datoteci i funkciji.',
          title: 'Prati tok podataka'
        },
        'quiz-me': {
          body: 'Ispitaj me o [topic] s pet pitanja koja postaju sve teža, a zatim objasni ona koja pogriješim.',
          title: 'Ispitaj me'
        },
        'reading-list': {
          body: 'Daj mi kratak popis za čitanje o [topic]: prvo izvorni izvori, a za svaki što odgovara i na što ne odgovara.',
          title: 'Sastavi popis za čitanje'
        },
        'profile-hotpath': {
          body: 'Profiliraj [path or function] i navedi tri najveća troška s brojevima. Ništa ne mijenjaj dok se mjerenje ne ponovi.',
          title: 'Profiliraj vrući put'
        },
        'reduce-tokens': {
          body: 'Smanji trošak tokena za [prompt or request] na pola bez gubitka dijelova koji mijenjaju odgovor. Prikaži prije i poslije.',
          title: 'Smanji trošak tokena'
        },
        'cache-plan': {
          body: 'Dizajniraj cache za [call]: ključ, poništavanje, rizik zastarjelosti i test koji dokazuje da zastarjelo čitanje nije moguće.',
          title: 'Dodaj predmemoriju'
        },
        'query-tuning': {
          body: 'Ubrzaj [query] i prikaži plan prije i poslije. Ako se plan ne mijenja, reci to i prestani.',
          title: 'Podesi upit'
        },
        'bundle-size': {
          body: 'Objasni što je [bundle] narastao za [size] i ukloni to bez promjene ponašanja. Dokaži razliku u veličini.',
          title: 'Smanji bundle'
        },
        'set-tone': {
          body: 'Od sada odgovaraj u [tone, e.g. blunt and short]. Kod i commitovi ostaju na engleskom.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Odgovori prvo rezultatom, zatim najviše tri potporne rečenice. Bez uvoda, bez sažetka na kraju.',
          title: 'Postavi format odgovora'
        },
        'define-boundaries': {
          body: 'Zapamti ova pravila za ovaj projekt: uvijek [do this], nikad [do that]. Primijeni ih bez ponovnog pitanja.',
          title: 'Definiraj što činiti i što ne činiti'
        },
        'remember-context': {
          body: 'Spremi ovo kao trajni kontekst: [fact]. Koristi ga u budućim sesijama bez pitanja.',
          title: 'Zapamti ovaj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj moje zadnje poruke i opiši moj radni stil u pet točaka, pa mi reci što bi trebao promijeniti da mu se prilagodim.',
          title: 'Pročitaj moj stil'
        },
        'release-checklist': {
          body: 'Napiši checklistu izlaska za [version]: što je verificirano, što ide u produkciju, što se najavljuje i što je okidač za rollback.',
          title: 'Checklista izlaska'
        },
        'migration-plan': {
          body: 'Napiši plan migracije za [change]: redoslijed koraka, što se smije pokrenuti dvaput bez problema i kako verificirati svaku fazu.',
          title: 'Plan migracije'
        },
        'test-plan': {
          body: 'Napiši plan testiranja za [feature]: slučajevi koji su bitni, po jedan test za svaki i koji bi napisao prvi.',
          title: 'Plan testiranja'
        },
        'risk-register': {
          body: 'Navedi rizike od [plan] s vjerojatnošću, utjecajem i najjeftinijim ranim signalom za svaki.',
          title: 'Registar rizika'
        },
        'rollback-plan': {
          body: 'Napiši plan rollbacka za [change]: točni koraci natrag, koji se podaci moraju sačuvati i kako dokazati da je rollback uspio.',
          title: 'Plan rollbacka'
        },
        'debug-repro': {
          body: 'Napravi najmanju reprodukciju [bug] i pokaži da pada. Nema popravka dok reprodukcija nije pouzdana.',
          title: 'Napravi reprodukciju'
        },
        'read-stacktrace': {
          body: 'Pročitaj ovaj stack trace, navedi prvi frame koji je naš i reci u kakvom je stanju bio kod u tom trenutku.',
          title: 'Pročitaj stack trace'
        },
        'flaky-test': {
          body: 'Otkrij zašto je [test] nestabilan: je li uzrok vrijeme, dijeljeno stanje ili okruženje? Prijavi dokaze, zatim popravi uzrok.',
          title: 'Ukroti nestabilan test'
        },
        'env-diff': {
          body: 'Usporedi okruženje u kojem [thing] radi s onim u kojem pada: verzije, putanje, env varijable, dozvole.',
          title: 'Usporedi okruženja'
        },
        'recover-state': {
          body: 'Ovo stanje je pokvareno: [symptom]. Utvrdi što je još ispravno, napravi sigurnosnu kopiju, zatim popravljaj jednim provjerljivim korakom po korak.',
          title: 'Oporavi pokvareno stanje'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Pozadina`,
    subagents: count => `${count} ${count === 1 ? 'Podagent' : 'Podagenti'}`,
    todos: (done, total) => `Zadaci ${done}/${total}`,
    running: 'U tijeku',
    stop: 'Zaustavi',
    dismiss: 'Odbaci',
    exit: code => `izlaz ${code}`,
    coding: {
      title: 'Radno stablo',
      noBranch: 'Nema grane',
      detached: 'odvojeno',
      clean: 'Čisto',
      changed: count => `${count} promijenjeno`,
      ahead: count => `${count} ispred`,
      behind: count => `${count} iza`,
      review: 'Pregledaj',
      close: 'Zatvori',
      openChanges: 'Otvori promjene',
      openFile: 'Otvori datoteku',
      stage: 'Pripremi',
      unstage: 'Ukloni iz pripreme',
      stageAll: 'Pripremi sve',
      viewAsTree: 'Prikaži kao stablo',
      viewAsList: 'Prikaži kao popis',
      revert: 'Vrati',
      revertAll: 'Vrati sve',
      revertConfirm: 'Odbaciti promjene u ovoj datoteci i vratiti je u stanje zadnje potvrde? To se ne može poništiti.',
      revertAllConfirm: 'Odbaciti sve promjene i vratiti datoteke u stanje zadnje potvrde? To se ne može poništiti.',
      staged: 'Pripremljeno',
      noChanges: 'Nema promjena',
      notRepo: 'Nije Git repozitorij',
      noDiff: 'Nema razlika za prikaz',
      scopeUncommitted: 'Nepotvrđeno',
      scopeBranch: 'Grana',
      scopeLastTurn: 'Zadnji krug',
      commit: 'Potvrdi promjene',
      commitAndPush: 'Potvrdi promjene i pošalji',
      commitPlaceholder: 'Poruka (⌘↵ za potvrdu)',
      generateCommitMessage: 'Generiraj poruku potvrde',
      stopGenerating: 'Zaustavi generiranje',
      createPr: 'Stvori PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i prijavi se za otvaranje PR-ova',
      agentShip: 'Zatraži da OpenAmer otvori PR',
      agentShipPrompt:
        'Pregledaj trenutne promjene, potvrdi ih jasnom porukom potvrde u konvencionalnom formatu, pošalji granu i otvori PR.',
      newBranch: 'Nova grana',
      branchOffFrom: base => `Nova grana od ${base}`,
      switchTo: branch => `Prebaci na ${branch}`,
      switchFailed: branch => `Nije moguće prebaciti na ${branch}`,
      worktrees: 'Radna stabla'
    }
  },
  updates: {
    stages: {
      idle: 'Priprema…',
      prepare: 'Priprema…',
      fetch: 'Preuzimanje…',
      pull: 'Još malo…',
      pydeps: 'Dovršavam…',
      update: 'Ažuriram OpenAmer…',
      rebuild: 'Ponovno gradim stolnu aplikaciju…',
      restart: 'Ponovno pokrećem OpenAmer…',
      done: 'Ažuriranje dovršeno',
      manual: 'Ažurirajte iz terminala',
      guiSkew: 'Ažurirajte stolnu aplikaciju',
      error: 'Ažuriranje pauzirano'
    },
    checking: 'Tražim ažuriranja…',
    checkFailedTitle: 'Nije moguće provjeriti ažuriranja',
    tryAgain: 'Pokušajte ponovno',
    notAvailableTitle: 'Ažuriranje nije dostupno',
    unsupportedMessage: 'Ova verzija aplikacije OpenAmer ne može se ažurirati iz same aplikacije.',
    connectionRetry: 'Provjerite vezu i pokušajte ponovno.',
    latestBody: 'Koristite najnoviju verziju.',
    latestBodyBackend: 'Pozadinski sustav koristi najnoviju verziju.',
    allSetTitle: 'Sve je spremno',
    availableTitle: 'Dostupno je novo ažuriranje',
    availableBody: 'Nova verzija aplikacije OpenAmer spremna je za instalaciju.',
    availableTitleBackend: 'Dostupno ažuriranje pozadinskog sustava',
    availableBodyBackend: 'Novija verzija povezanog OpenAmer pozadinskog sustava spremna je za instalaciju.',
    availableBodyNoChangelog: 'Novija verzija je spremna. Napomene o izdanju nisu dostupne za ovu vrstu instalacije.',
    updateNow: 'Ažuriraj sada',
    maybeLater: 'Možda kasnije',
    moreChanges: count => `+ uključene još ${count} izmjena${count === 1 ? 'promjena' : 'promjene'}.`,
    manualTitle: 'Ažuriraj iz terminala',
    manualBody:
      'OpenAmer ste instalirali iz naredbenog retka pa se ažuriranja izvode i tamo. Zalijepite ovo u terminal:',
    manualPickedUp: 'OpenAmer će preuzeti novu verziju pri sljedećem pokretanju.',
    guiSkewTitle: 'Ažuriraj stolnu aplikaciju',
    guiSkewBody:
      'Pozadinski sustav je ažuriran, ali ovaj paket stolne aplikacije nije promijenjen. Ažurirajte ili ponovno instalirajte OpenAmer stolnu aplikaciju (vaš AppImage / .deb / .rpm) kako bi odgovarala.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažuriranje preuzima u vlastitom prozoru i automatski ponovno otvara OpenAmer kad završi. Molimo ne otvarajte OpenAmer sami dok se ažuriranje izvodi.',
    applyingBodyBackend:
      'Udaljeni pozadinski sustav primjenjuje ažuriranje i ponovno će se pokrenuti. OpenAmer se automatski ponovno povezuje kad se vrati.',
    applyingClose: 'Ovaj prozor će se zatvoriti tijekom ažuriranja, a zatim će se OpenAmer sam ponovno otvoriti.',
    errorTitle: 'Ažuriranje nije dovršeno',
    errorBody: 'Bez brige — ništa nije izgubljeno. Možete pokušati ponovno sada.',
    notNow: 'Ne sada',
    applyStatus: {
      preparing: 'Ažuriranje pozadinskog sustava…',
      pulling: 'Backend se ažurira…',
      restarting: 'Backend se ponovno pokreće radi učitavanja ažuriranja…',
      notAvailable: 'Ažuriranje nije dostupno za ovaj backend.',
      failed: 'Ažuriranje backenda nije uspjelo.',
      noReturn: 'Backend se nije vratio na mrežu. Ažuriranje možda nije dovršeno — provjerite host backenda.'
    },
    appErrors: {
      updateLocked:
        'Ažuriranje prekinuto: drugi prozor aplikacije OpenAmer ili terminal u kojem se izvršava openamer drži ovu instalaciju otvorenom. Zatvorite ga i pokušajte ponovno.',
      updateFailed: 'Ažuriranje nije dovršeno. Bez brige — ništa nije izgubljeno. Možete odmah pokušati ponovno.'
    }
  },
  install: {
    stageStates: {
      pending: 'Na čekanju',
      running: 'Instalira se',
      succeeded: 'Gotovo',
      skipped: 'Preskočeno',
      failed: 'Neuspjelo'
    },
    oneTimeTitle: 'OpenAmer treba jednokratnu instalaciju',
    unsupportedDesc: platform =>
      `Automatska instalacija pri prvom pokretanju još nije dostupna na ${platform}. Otvorite Terminal i pokrenite naredbu u nastavku, zatim ponovno pokrenite ovu aplikaciju. Sljedeća pokretanja preskočit će ovaj korak.`,
    installCommand: 'Naredba za instalaciju',
    copyCommand: 'Kopiraj naredbu',
    viewDocs: 'Prikaži upute za instalaciju',
    installTo: 'Instalirat će se u',
    retryAfterRun: 'Pokrenuo sam to -- pokušajte ponovno',
    setupChoiceTitle: 'Postavite OpenAmer Desktop',
    setupChoiceDesc:
      'Poveži ovu aplikaciju s OpenAmer pristupnikom koji već koristiš ili instaliraj OpenAmer lokalno na ovo računalo.',
    connectExistingTitle: 'Poveži se s postojećim OpenAmer',
    connectExistingShort: 'Poveži postojeće',
    connectExistingDesc:
      'Koristi udaljeni backend s tokenom sesije ili prijavom u pregledniku. Lokalna instalacija neće se pokrenuti.',
    installLocalTitle: 'Instaliraj OpenAmer lokalno',
    installLocalDesc: 'Preuzmi OpenAmer, stvori njegovo Python okruženje i pokreni backend na ovom računalu.',
    localStartUnavailable:
      'Lokalna instalacija nije se mogla pokrenuti. Ponovno pokreni OpenAmer Desktop i pokušaj ponovno.',
    remoteSetupTitle: 'Poveži se s postojećim OpenAmer',
    remoteSetupDesc:
      'Unesi URL pristupnika. OpenAmer Desktop otkrit će je li potreban token ili prijava u pregledniku.',
    remoteUrlTitle: 'URL pristupnika',
    remoteUrlDesc: 'Koristi osnovni URL OpenAmer pristupnika, uključujući https:// kada je udaljen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Otkrivanje autentikacije pristupnika...',
    probeError: 'Nije moguće dosegnuti taj OpenAmer pristupnik.',
    identityProvider: 'tvoj pružatelj identiteta',
    authTitle: 'Autentikacija',
    authNeedsOauth: provider => `Prijavi se s ${provider} prije testiranja ovog pristupnika.`,
    authSignedIn: 'Prijava u pregledniku dovršena.',
    connected: 'Povezano',
    signIn: 'Prijavi se',
    signInWith: provider => `Prijavite se s ${provider}`,
    enterUrlFirst: 'Najprije unesite URL pristupnika.',
    signInIncomplete: 'Prozor za prijavu zatvorio se prije dovršetka autentifikacije.',
    tokenTitle: 'Token sesije',
    tokenDesc: 'Zalijepite token sesije iz .env datoteke udaljenog pristupnika.',
    pasteSessionToken: 'Zalijepite token sesije',
    incompleteSignInTest: 'Prijavite se prije testiranja ovog pristupnika zaštićenog OAuthom.',
    incompleteTokenTest: 'Unesite token sesije prije testiranja ovog pristupnika.',
    testConnection: 'Testiraj vezu',
    testSucceeded: (baseUrl, version) => `Povezano s ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primijeni i ponovno poveži',
    backToSetup: 'Natrag',
    failedTitle: 'Instalacija nije uspjela',
    settingUpTitle: 'Postavljanje OpenAmer Agent',
    finishingTitle: 'Dovršavanje',
    failedDesc:
      'Jedan od koraka instalacije nije uspio. Na Windowsu se to može dogoditi ako je pokrenuta druga OpenAmer CLI ili desktop instanca. Zaustavite sve pokrenute OpenAmer instance pa pokušajte ponovno. Provjerite pojedinosti u nastavku ili desktop zapisnik za cijeli transkript.',
    activeDesc:
      'Ovo je jednokratno postavljanje. OpenAmer instalater preuzima ovisnosti i konfigurira vaše računalo. Buduća pokretanja preskočit će ovaj korak.',
    progress: (completed, total) => `${completed} od ${total} koraka dovršeno`,
    currentStage: stage => ` -- sada: ${stage}`,
    fetchingManifest: 'Dohvaćanje manifesta instalatera...',
    error: 'Greška',
    hideOutput: 'Sakrij izlaz instalatera',
    showOutput: 'Prikaži izlaz instalatera',
    lines: count => `${count} ${count === 1 ? 'redak' : 'retci'}`,
    noOutput: 'Još nema izlaza.',
    cancelling: 'Otkazivanje...',
    cancelInstall: 'Otkaži instalaciju',
    transcriptSaved: 'Cijeli zapis spremljen u',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlaz',
    reloadRetry: 'Ponovno učitaj i pokušaj ponovno'
  },
  onboarding: {
    headerTitle: 'Krenimo s postavljanjem OpenAmer Agent',
    headerDesc: 'Poveži pružatelja modela za početak razgovora. Većina opcija traži samo jedan klik.',
    preparingInstall: 'OpenAmer dovršava instalaciju. To obično traje manje od minute pri prvom pokretanju.',
    starting: 'Pokretanje OpenAmer…',
    lookingUpProviders: 'Traženje pružatelja...',
    collapse: 'Sažmi',
    otherProviders: 'Ostali pružatelji',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Odabrat ću pružatelja kasnije',
    recommended: 'Preporučeno',
    connected: 'Povezano',
    featuredPitch: 'Jedna pretplata, 300+ frontier modela — preporučeni način za pokretanje OpenAmera',
    fireworksPitch: 'Izravni modelni API — frontier modeli hostirani na Fireworksu',
    openRouterPitch: 'Jedan ključ, stotine modela — solidan zadani izbor',
    apiKeyOptions: {
      fireworks: {
        short: 'izravni modelni API',
        description: 'Izravan pristup modelima hostiranima na Fireworks AI-ju.'
      },
      openrouter: {
        short: 'jedan ključ, mnogo modela',
        description: 'Hostira stotine modela iza jednog ključa. Dobar zadani izbor za nove instalacije.'
      },
      openai: {
        short: 'Modeli klase GPT',
        description: 'Izravan pristup OpenAI modelima.'
      },
      gemini: {
        short: 'Gemini modeli',
        description: 'Izravan pristup Google Gemini modelima.'
      },
      xai: {
        short: 'Grok modeli',
        description: 'Izravan pristup xAI Grok modelima.'
      },
      local: {
        short: 'samohostirano',
        description:
          'Usmjerite OpenAmer na lokalnu ili samohostiranu OpenAI-kompatibilnu krajnju točku (vLLM, llama.cpp, Ollama, itd.).'
      }
    },
    backToSignIn: 'Natrag na prijavu',
    getKey: 'Nabavite ključ',
    replaceCurrent: 'Zamijenite trenutnu vrijednost',
    pasteApiKey: 'Zalijepite API ključ',
    localApiKeyPlaceholder: 'API ključ (neobavezno — samo ako ga vaš endpoint zahtijeva)',
    couldNotSave: 'Nije moguće spremiti vjerodajnicu.',
    connecting: 'Povezivanje',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Otvara vaš preglednik za prijavu, a zatim nastavlja ovdje',
      device_code: 'Otvara stranicu za verifikaciju u vašem pregledniku — OpenAmer se povezuje automatski',
      external: 'Prijavite se jednom u terminalu, zatim se vratite u razgovor'
    },
    startingSignIn: provider => `Pokrećem prijavu za ${provider}...`,
    verifyingCode: provider => `Provjeravam vaš kod s ${provider}...`,
    connectedProvider: provider => `${provider} povezan`,
    connectedPicking: provider => `${provider} povezan. Odabirem zadani model...`,
    signInFailed: 'Prijava nije uspjela. Pokušajte ponovno.',
    pickDifferentProvider: 'Odaberite drugog pružatelja',
    signInWith: provider => `Prijavite se s ${provider}`,
    openedBrowser: provider => `Otvorili smo ${provider} u vašem pregledniku.`,
    authorizeThere: 'Autorizirajte OpenAmer tamo.',
    copyAuthCode: 'Kopirajte autorizacijski kod i zalijepite ga u nastavku.',
    pasteAuthCode: 'Zalijepite autorizacijski kod',
    reopenAuthPage: 'Ponovno otvori stranicu za autorizaciju',
    autoBrowser: provider =>
      `Otvorili smo ${provider} u vašem pregledniku. Autorizirajte OpenAmer tamo i automatski ćete se povezati — ništa ne trebate kopirati ni zalijepiti.`,
    reopenSignInPage: 'Ponovno otvori stranicu za prijavu',
    waitingAuthorize: 'Čekamo vašu autorizaciju...',
    externalPending: provider =>
      `${provider} se prijavljuje putem vlastitog CLI-ja. Pokrenite ovu naredbu u terminalu, zatim se vratite i odaberite "Prijavio/la sam se":`,
    signedIn: 'Prijavio/la sam se',
    deviceCodeOpened: provider => `Otvorili smo ${provider} u vašem pregledniku. Unesite ovaj kod tamo:`,
    reopenVerification: 'Ponovno otvori stranicu za provjeru',
    copy: 'Kopiraj',
    defaultModel: 'Zadani model',
    freeTier: 'Besplatni plan',
    pro: 'Profesionalni',
    free: 'Besplatno',
    price: (input, output) => `${input} ulazno / ${output} izlazno po Mtok`,
    change: 'Promijeni',
    startChatting: 'Započni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Promijeni model',
    current: 'trenutno:',
    unknown: '(nepoznato)',
    search: 'Filtriraj pružatelje i modele...',
    noModels: 'Nema pronađenih modela.',
    addProvider: 'Dodaj pružatelja',
    loadFailed: 'Nije moguće učitati modele',
    noAuthenticatedProviders: 'Nema autentificiranih pružatelja.',
    pro: 'Profi',
    proNeedsSubscription: 'Pro modeli zahtijevaju plaćenu OpenAmer pretplatu.',
    free: 'Besplatno',
    freeTier: 'Besplatna razina',
    priceTitle: 'Cijena ulaza / izlaza po milijunu tokena',
    wasPrice: 'bio'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Pretraži modele',
    noAuthenticatedProviders: 'Nema autentificiranih pružatelja.',
    addProvider: 'Dodaj pružatelja…'
  },
  shell: {
    windowControls: 'Kontrole prozora',
    paneControls: 'Kontrole okna',
    appControls: 'Kontrole aplikacije',
    modelMenu: {
      search: 'Pretraži modele',
      noModels: 'Nema pronađenih modela',
      editModels: 'Uredi modele…',
      refreshModels: 'Osvježi modele',
      fast: 'Brzo'
    },
    modelOptions: {
      noOptions: 'Nema opcija za ovaj model',
      options: 'Opcije',
      thinking: 'Razmišljanje',
      fast: 'Brzo',
      effort: 'Napor',
      minimal: 'Minimalno',
      low: 'Nisko',
      medium: 'Srednje',
      high: 'Visoko',
      xhigh: 'Vrlo visoko',
      max: 'Maksimalno',
      ultra: 'Ultra',
      updateFailed: 'Ažuriranje opcije modela nije uspjelo',
      fastFailed: 'Ažuriranje brzog načina nije uspjelo'
    },
    gatewayMenu: {
      gateway: 'Prolaz',
      connected: 'Povezano',
      connecting: 'Povezivanje',
      offline: 'Izvan mreže',
      inferenceReady: 'Spremno za inferenciju',
      inferenceNotReady: 'Inferencija nije spremna',
      checkingInference: 'Provjera inferencije',
      disconnected: 'Odspojeno',
      openSystem: 'Otvori ploču sustava',
      connection: label => `Veza: ${label}`,
      recentActivity: 'Nedavna aktivnost',
      viewAllLogs: 'Prikaži sve zapise →',
      messagingPlatforms: 'Platforme za razmjenu poruka'
    },
    approvalMode: {
      title: 'Način odobravanja',
      ariaLabel: mode => `Način odobravanja: ${mode}`,
      manual: 'Ručno',
      manualDescription: 'Pitaj prije radnji koje zahtijevaju odobrenje',
      smart: 'Pametno',
      smartDescription: 'Automatski procijeni radnje i pitaj kad je potrebno',
      off: 'Isključeno',
      offDescription: 'Pokreni bez upita za odobrenje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'ponovno pokretanje',
      update: 'ažuriranje',
      updateInProgress: 'Ažuriranje u tijeku',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'predaja' : 'predaje'} iza ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Pozadinski sustav v${version}`,
      clientLabel: version => `klijent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Udaljeno: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezano s OpenAmer Cloud na ${host} · kliknite za upravljanje`,
      connectionSshTooltip: host => `Povezano putem SSH-a na ${host} · kliknite za upravljanje`,
      connectionRemoteTooltip: host => `Povezano s udaljenim pozadinskim sustavom ${host} · kliknite za upravljanje`,
      backendLabel: version => `pozadinski sustav v${version}`,
      commit: sha => `zapis ${sha}`,
      branch: branch => `grana ${branch}`,
      closeCommandCenter: 'Zatvori zapovjedni centar',
      openCommandCenter: 'Otvori zapovjedni centar',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Sakrij terminal',
      gateway: 'Prolaz',
      gatewayReady: 'spremno',
      gatewayNeedsSetup: 'potrebno postavljanje',
      gatewayChecking: 'provjera',
      gatewayConnecting: 'povezivanje',
      gatewayOffline: 'izvan mreže',
      gatewayRestarting: 'ponovno pokretanje…',
      gatewayTitle: 'Status pristupnika za inferenciju OpenAmer',
      agents: 'Agenti',
      closeAgents: 'Zatvori agente',
      openAgents: 'Otvori agente',
      subagents: count => `${count} ${count === 1 ? 'podagent' : 'podagenti'}`,
      failed: count => `${count} neuspjelo`,
      running: count => `${count} aktivno`,
      cron: 'Cron',
      openCron: 'Otvori cron poslove',
      webhooks: 'Webhookovi',
      openWebhooks: 'Otvori webhookove',
      starmap: 'Graf memorije',
      openStarmap: 'Otvori graf memorije',
      turnRunning: 'Pokrenuto',
      currentTurnElapsed: 'Proteklo vrijeme trenutačnog poteza',
      contextUsage: 'Iskorištenost konteksta',
      contextUsagePanel: {
        categories: {
          conversation: 'Razgovor',
          mcp: 'MCP',
          memory: 'Memorija',
          rules: 'Pravila',
          skills: 'Vještine',
          subagent_definitions: 'Definicije podagenata',
          system_prompt: 'Sistemska uputa',
          tool_definitions: 'Definicije alata'
        },
        empty: 'Još nema podataka o kontekstu',
        loading: 'Učitavanje raščlambe…',
        percentFull: percent => `${percent}% popunjeno`,
        title: 'Korištenje konteksta',
        tokenSummary: (used, max) => `${used} / ${max} tokena`
      },
      openContextUsage: 'Otvori raščlambu korištenja konteksta',
      session: 'Sesija',
      runtimeSessionElapsed: 'Proteklo vrijeme sesije',
      yoloOn: 'YOLO aktivno — automatsko odobrenje opasnih komada. Klikni da ga izvuci. Shift+click prekine globalno.',
      yoloOff: 'YOLO ugasnuto — klikni da automatsko odobri opasne komande. Shift+click prekine globalno.',
      modelNone: 'nema',
      noModel: 'nema modela',
      switchModel: 'Promijeni model',
      openModelPicker: 'Otvori odabir modela',
      modelPinned: 'vi ste ga prikvačili; novi razgovori koriste ovo umjesto zadanog u Postavkama',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desna bočna traka',
    panelsAria: 'Paneli desne bočne trake',
    files: 'Datotečni sustav',
    terminal: 'Terminal',
    noFolderSelected: 'Nije odabrana mapa',
    changeCwdTitle: 'Promijeni radni direktorij',
    remotePickerTitle: 'Odaberi udaljenu mapu',
    remotePickerDescription: 'Pregledaj mape na povezanom pozadinskom sustavu.',
    remotePickerSelect: 'Odaberi mapu',
    folderTip: cwd => `${cwd} — kliknite za promjenu mape`,
    openFolder: 'Otvori mapu',
    refreshTree: 'Osvježi stablo',
    collapseAll: 'Sažmi sve mape',
    previewUnavailable: 'Pretpregled nije dostupan',
    couldNotPreview: path => `Nije moguće pretpregledati ${path}`,
    noProjectTitle: 'Nema projekta',
    noProjectBody: 'Otvorite projekt za pregled datoteka i promjena.',
    noProjectOpen: 'Nema otvorenog projekta',
    noDiffs: 'Nema razlika',
    unreadableTitle: 'Nečitljivo',
    unreadableBody: error => `Nije moguće pročitati ovu mapu (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ova je mapa prazna.',
    treeErrorTitle: 'Pogreška stabla',
    treeErrorBody: 'Stablo datoteka naišlo je na pogrešku pri prikazu ove mape.',
    tryAgain: 'Pokušaj ponovno',
    loadingTree: 'Učitavanje stabla datoteka',
    loadingFiles: 'Učitavanje datoteka',
    terminalHide: 'Sakrij terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Novi terminal',
    terminalCloseOthers: 'Zatvori ostale',
    terminalCloseAll: 'Zatvori sve',
    addToChat: 'Dodaj u razgovor'
  },
  preview: {
    tab: 'Pregled',
    closeTab: label => `Zatvori ${label}`,
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    closePane: 'Zatvori okno pregleda',
    loading: 'Učitavanje pregleda',
    unavailable: 'Pregled nije dostupan',
    opening: 'Otvaranje...',
    hide: 'Sakrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori u pregledniku',
    linkHint: '⌘/Ctrl-klik za okno pregleda',
    sourceLineTitle: 'Klikni za odabir · shift-klik za proširenje · povuci u sastavljač',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'RAZLIKA',
    unknownSize: 'nepoznata veličina',
    binaryTitle: 'Ovo izgleda kao binarna datoteka',
    binaryBody: label => `Pregled ${label} može prikazati nečitljiv tekst.`,
    largeTitle: 'Ova je datoteka velika',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Ipak pregledaj',
    truncated: 'Prikazuje se prvih 512 KB.',
    noInlineTitle: 'Nema umetnutog pregleda',
    noInlineBody: mimeType => `${mimeType || 'This file type'} se još može priložiti kao kontekst.`,
    edit: 'Uredi',
    editing: 'Uređivanje',
    unsavedChanges: 'Nespremljene promjene',
    saveFailed: message => `Spremanje nije uspjelo: ${message}`,
    diskChangedTitle: 'Datoteka je promijenjena na disku',
    diskChangedBody:
      'Ova se datoteka promijenila otkako ste je otvorili. Prepišite je svojom verzijom ili odbacite promjene i ponovno je učitajte?',
    overwrite: 'Prepiši',
    discardReload: 'Odbaci i ponovno učitaj',
    console: {
      deselect: 'Odznači stavku',
      select: 'Odaberi stavku',
      copyFailed: 'Kopiranje izlaza konzole nije uspjelo',
      copyEntry: 'Kopiraj ovu stavku',
      sendEntry: 'Pošalji ovaj zapis u razgovor',
      messages: count => `${count} poruka konzole`,
      resize: 'Promijeni veličinu konzole pregleda',
      title: 'Konzola pregleda',
      selected: count => `${count} odabrano`,
      sendToChat: 'Pošalji u razgovor',
      copySelected: 'Kopiraj odabrano u međuspremnik',
      copyAll: 'Kopiraj sve u međuspremnik',
      copy: 'Kopiraj',
      clear: 'Očisti',
      empty: 'Još nema poruka konzole.',
      promptHeader: 'Konzola pregleda:',
      sentTitle: 'Poslano u razgovor',
      sentMessage: count => `${count} zapis u dnevniku${count === 1 ? 'y' : 'ies'} dodan u composer`
    },
    web: {
      appFailedToBoot: 'Aplikacija pregleda nije se pokrenula',
      serverNotFound: 'Poslužitelj nije pronađen',
      failedToLoad: 'Pregled se nije učitao',
      tryAgain: 'Pokušaj ponovo',
      restarting: 'OpenAmer se ponovno pokreće...',
      askRestart: 'Zamoli OpenAmer da ponovno pokrene poslužitelj',
      lookingRestart: taskId => `OpenAmer traži poslužitelj pretpregleda za ponovno pokretanje (${taskId})`,
      restartingTitle: 'Ponovno pokretanje poslužitelja pretpregleda',
      restartingMessage: 'OpenAmer radi u pozadini. Napredak pratite u konzoli pretpregleda.',
      startRestartFailed: message => `Nije moguće započeti ponovno pokretanje poslužitelja: ${message}`,
      restartFailed: 'Ponovno pokretanje poslužitelja nije uspjelo',
      hideConsole: 'Sakrij konzolu pretpregleda',
      showConsole: 'Prikaži konzolu pretpregleda',
      hideDevTools: 'Sakrij razvojne alate pretpregleda',
      openDevTools: 'Otvori razvojne alate pretpregleda',
      finishedRestarting: message =>
        `OpenAmer je dovršio ponovno pokretanje poslužitelja pretpregleda${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ponovno pokretanje poslužitelja nije uspjelo: ${message}`,
      unknownError: 'nepoznata pogreška',
      restartedTitle: 'Poslužitelj pretpregleda ponovno je pokrenut',
      reloadingNow: 'Ponovno učitavam pretpregled.',
      restartFailedTitle: 'Ponovno pokretanje pretpregleda nije uspjelo',
      restartFailedMessage: 'OpenAmer nije mogao ponovno pokrenuti poslužitelj.',
      stillWorking:
        'OpenAmer još radi, ali rezultat ponovnog pokretanja još nije stigao. Naredba poslužitelja možda se izvršava u prvom planu.',
      workspaceReloading: 'Radni prostor se promijenio, ponovno učitavam pretpregled',
      fileChanged: url => `Datoteka se promijenila, ponovno učitavam pretpregled: ${url}`,
      filesChanged: (count, url) => `${count} promjena datoteka, ponovno učitavam pretpregled: ${url}`,
      watchFailed: message => `Nije moguće pratiti datoteku pretpregleda: ${message}`,
      moduleMimeDescription:
        'Modulne skripte poslužuju se s pogrešnim MIME tipom. To obično znači da statični poslužitelj datoteka poslužuje Vite/React aplikaciju umjesto razvojnog poslužitelja projekta.',
      loadFailedConsole: (code, message) => `Učitavanje nije uspjelo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stranica pretpregleda nije dostupna.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pretpregled'
    }
  },
  zones: {
    showHeader: 'Prikaži zaglavlje',
    hideHeader: 'Sakrij zaglavlje',
    minimize: 'Minimiziraj',
    restore: 'Vrati',
    closeRunningTitle: 'Zatvoriti aktivni tab?',
    closeRunningBody:
      'Ovaj chat još uvijek radi (ili čeka vaš unos). Zatvaranje taba ga skriva — sesija zadržava napredak i može se ponovno otvoriti iz bočne trake.',
    closeRunningConfirm: 'Zatvori tab',
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori sve',
    newSessionTab: 'Tab nove sesije',
    split: dir => `Podijeli ${dir}`,
    move: dir => `Pomakni ${dir}`,
    dirUp: 'gore',
    dirDown: 'dolje',
    dirLeft: 'lijevo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Dodatak "${pluginId}" onemogućen`,
    pluginDisabledBody: 'Ponovno ga omogućite u Postavke → Dodaci kako biste vratili okvir.',
    missingPane: paneId => `nedostaje okvir: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Odaberite izgled ili povucite okvire između zona. Desni klik na zonu za podjelu.',
    reset: 'Ponovi',
    templates: 'Predlošci',
    custom: 'Prilagođeno',
    newGridLayout: 'Novi mrežni izgled',
    saveCurrentAs: 'Spremi trenutni raspored kao predložak',
    nameLayoutPlaceholder: 'Nazovite ovaj izgled…',
    deletePreset: name => `Izbriši ${name}`,
    zoneEditorTitle: 'Uređivač zona',
    editorHintPre: 'klikni za razdvajanje · ',
    editorHintPost: ' preokreće liniju · povuci preko zona za spajanje · povuci zajedničke rubove za promjenu veličine',
    templateColumns: 'Stupci',
    templateRows: 'Retci',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoji ${count} zone`,
    customZoneName: count => `Prilagođena ${count}-zona`,
    layoutNamePlaceholder: fallback => `Naziv rasporeda (${fallback})`,
    saveApply: 'Spremi i primijeni',
    notExpressible: 'ovaj raspored se isprepliće (vjetrenjača) — još se ne može izraziti kao ugniježđene podjele',
    zoneCount: count => `${count} zona`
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
      thinking: 'Razmišljam',
      today: time => `Danas, ${time}`,
      yesterday: time => `Jučer, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osvježi',
      moreActions: 'Više radnji',
      branchNewChat: 'Razgrani u novom razgovoru',
      dismissError: 'Odbaci pogrešku',
      readAloudFailed: 'Čitanje naglas nije uspjelo',
      preparingAudio: 'Priprema zvuka...',
      stopReading: 'Zaustavi čitanje',
      readAloud: 'Čitaj naglas',
      editMessage: 'Uredi poruku',
      expandMessage: 'Proširi poruku',
      scrollToBottom: 'Pomakni se na dno',
      stop: 'Zaustavi',
      restorePrevious: 'Vrati prethodnu kontrolnu točku',
      restoreCheckpoint: 'Vrati kontrolnu točku',
      restoreFromHere: 'Vrati kontrolnu točku — ponovno pokreni od ove poruke',
      restoreTitle: 'Vratiti na ovu kontrolnu točku?',
      restoreBody: 'Sve nakon ove poruke uklanja se iz razgovora, a poruka se ponovno pokreće odavde.',
      restoreConfirm: 'Vrati i ponovno pokreni',
      restoreNext: 'Vrati sljedeću kontrolnu točku',
      goForward: 'Idi naprijed',
      sendEdited: 'Pošalji uređenu poruku',
      attachingFile: 'Prilaganje…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer pristupnik nije povezan',
      sendFailed: 'Nije moguće poslati odgovor odobrenja',
      run: 'Pokreni',
      command: 'Naredba',
      moreOptions: 'Više mogućnosti odobrenja',
      allowSession: 'Dopusti za ovu sesiju',
      alwaysAllowMenu: 'Uvijek dopusti…',
      jumpToApproval: 'Potrebno odobrenje',
      reject: 'Odbij',
      alwaysTitle: 'Uvijek dopusti ovu naredbu?',
      alwaysDescription: pattern =>
        `Ovo dodaje uzorak „${pattern}” na tvoj trajni popis dopuštenih (~/.openamer/config.yaml). OpenAmer više neće pitati za ovakve naredbe — ni u ovoj sesiji ni u budućima.`,
      alwaysAllow: 'Uvijek dopusti'
    },
    clarify: {
      notReady: 'Zahtjev za pojašnjenje još nije spreman',
      gatewayDisconnected: 'OpenAmer pristupnik nije povezan',
      sendFailed: 'Nije moguće poslati odgovor za pojašnjenje',
      loadingQuestion: 'Učitavanje pitanja…',
      other: 'Ostalo (unesite odgovor)',
      placeholder: 'Unesite odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nastavi',
      lateAnswer: (question, choice) => `Re: „${question}” — moj odgovor: ${choice}`,
      lateAnswerTip: 'Sastavi ovaj odgovor kao naknadnu poruku',
      lateAnswerHint: 'Ovaj upit više ne čeka. Odaberite opciju da ga sastavite kao naknadnu poruku.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Iscrtavanje slike',
      copyOutput: 'Kopiraj izlaz',
      copyCommand: 'Kopiraj naredbu',
      copyContent: 'Kopiraj sadržaj',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj upit',
      copyFile: 'Kopiraj datoteku',
      copyPath: 'Kopiraj putanju',
      outputAlt: 'Izlaz alata',
      rawResponse: 'Sirovi odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporavljeno nakon 1 neuspjelog koraka',
      recoveredMany: count => `Oporavljeno nakon ${count} neuspjelih koraka`,
      failedOne: '1 korak nije uspio',
      failedMany: count => `${count} koraka nije uspjelo`,
      statusRunning: 'Izvršavanje',
      statusError: 'Pogreška',
      statusRecovered: 'Oporavljeno',
      statusDone: 'Gotovo',
      actions: {
        read: 'Pročitano',
        reading: 'Čitanje',
        opened: 'Otvoreno',
        opening: 'Otvaranje',
        failedToOpen: 'Otvaranje nije uspjelo',
        searched: 'Pretraženo',
        searching: 'Pretraživanje',
        ran: 'Izvršeno',
        running: 'Izvršavanje',
        ranCode: 'Izvršen kod',
        runningCode: 'Skriptiranje'
      },
      prefixes: {
        browser: 'Preglednik',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Pokreće se ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Pokreće se ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknut element stranice',
          pending: 'Klik na element stranice',
          pendingAction: 'Klik'
        },
        browser_fill: {
          done: 'Ispunjeno polje obrasca',
          pending: 'Ispunjavanje polja obrasca',
          pendingAction: 'Ispunjavanje'
        },
        browser_navigate: {
          done: 'Otvorena stranica',
          pending: 'Otvaranje stranice',
          pendingAction: 'Otvaranje'
        },
        browser_snapshot: {
          done: 'Snimljena kopija stranice',
          pending: 'Snimanje kopije stranice',
          pendingAction: 'Snimanje'
        },
        browser_take_screenshot: {
          done: 'Snimljena snimka zaslona',
          pending: 'Snimanje snimke zaslona',
          pendingAction: 'Snimanje'
        },
        browser_type: {
          done: 'Upisano na stranici',
          pending: 'Upisivanje na stranici',
          pendingAction: 'Upisivanje'
        },
        clarify: {
          done: 'Postavljeno pitanje',
          pending: 'Postavljanje pitanja',
          pendingAction: 'Postavljanje'
        },
        cronjob: {
          done: 'Cron zadatak',
          pending: 'Zakazivanje Cron zadatka',
          pendingAction: 'Zakazivanje'
        },
        edit_file: {
          done: 'Uređena datoteka',
          pending: 'Uređivanje datoteke',
          pendingAction: 'Uređivanje'
        },
        execute_code: {
          done: 'Pokrenut kod',
          pending: 'Skriptiranje',
          pendingAction: 'Skriptiranje'
        },
        image_generate: {
          done: 'Generirana slika',
          pending: 'Generiranje slike',
          pendingAction: 'Generiranje'
        },
        list_files: {
          done: 'Izlistane datoteke',
          pending: 'Izlistavanje datoteka',
          pendingAction: 'Izlistavanje'
        },
        patch: {
          done: 'Zakrpljena datoteka',
          pending: 'Krpanje datoteke',
          pendingAction: 'Krpanje'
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
          pending: 'Analiza slike',
          pendingAction: 'Analiza'
        },
        web_extract: {
          done: 'Pročitana web-stranica',
          pending: 'Čitanje web-stranice',
          pendingAction: 'Čitanje'
        },
        web_search: {
          done: 'Pretražen web',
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
    gatewayDisconnected: 'OpenAmer pristupnik nije povezan',
    sudoSendFailed: 'Nije moguće poslati sudo lozinku',
    secretSendFailed: 'Nije moguće poslati tajnu',
    sudoTitle: 'Lozinka administratora',
    sudoDesc:
      'OpenAmer treba vašu sudo lozinku za pokretanje privilegirane naredbe. Šalje se samo vašem lokalnom agentu.',
    sudoPlaceholder: 'sudo lozinka',
    secretTitle: 'Potrebna tajna',
    secretDesc: 'OpenAmer treba vjerodajnicu za nastavak.',
    secretPlaceholder: 'vrijednost tajne'
  },
  desktop: {
    audioReadFailed: 'Nije moguće učitati snimljeni zvuk',
    sessionUnavailable: 'Sesija nije dostupna',
    createSessionFailed: 'Nije moguće stvoriti novu sesiju',
    promptFailed: 'Upit nije uspio',
    providerCredentialRequired: 'Dodajte vjerodajnicu pružatelja prije slanja prve poruke.',
    emptySlashCommand: 'prazna naredba s kosom crtom',
    desktopCommands: 'Naredbe radne površine',
    skillCommandsAvailable: count => `${count} dostupnih naredbi vještina.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloArmed: 'YOLO je aktiviran za ovaj razgovor',
    yoloOff: 'YOLO isključen',
    yoloSystem: active => `YOLO ${active ? 'uključeno' : 'isključeno'} za ovu sesiju`,
    yoloTitle: 'Živiš samo jednom',
    yoloToggleFailed: 'Nije moguće prebaciti YOLO',
    profileStatus: current =>
      `Profil: ${current}. Upotrijebite /profile <name> ili izbornik "Nova sesija" za početak razgovora u drugom profilu.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profila pod nazivom "${target}". Dostupno: ${available}`,
    newChatsProfile: name => `Novi razgovori koristit će profil ${name}.`,
    setProfileFailed: 'Postavljanje profila nije uspjelo',
    sttDisabled: 'Pretvaranje govora u tekst onemogućeno je u postavkama.',
    stopFailed: 'Zaustavljanje nije uspjelo',
    regenerateFailed: 'Ponovno generiranje nije uspjelo',
    editFailed: 'Uređivanje nije uspjelo',
    resumeFailed: 'Nastavljanje nije uspjelo',
    resumeStrandedTitle: 'Nije moguće učitati ovu sesiju',
    resumeStrandedBody:
      'Veza s ovom sesijom nije uspjela i automatski ponovni pokušaji su odustali. Provjerite radi li pristupnik, pa pokušajte ponovno.',
    resumeRetry: 'Pokušaj ponovno',
    nothingToBranch: 'Nema što granati',
    branchNeedsChat: 'Započnite ili nastavite razgovor prije grananja.',
    sessionBusy: 'Sesija je zauzeta',
    branchStopCurrent: 'Zaustavite trenutni krug prije grananja ovog razgovora.',
    branchNoText: 'Ova poruka nema teksta za grananje.',
    branchTitle: n => `Skica: Grana #${n}`,
    branchFailed: 'Grananje nije uspjelo',
    deleteFailed: 'Brisanje nije uspjelo',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje nije uspjelo',
    cwdChangeFailed: 'Promjena radnog direktorija nije uspjela',
    cwdStagedTitle: 'Radni direktorij pripremljen',
    cwdStagedMessage:
      'Ponovno pokrenite pozadinski servis aplikacije da biste primijenili promjene radnog direktorija na ovu aktivnu sesiju.',
    modelSwitchFailed: 'Promjena modela nije uspjela',
    sessionExported: 'Sesija izvezena',
    sessionExportFailed: 'Sesiju nije moguće izvesti',
    imageSaved: 'Slika spremljena',
    downloadStarted: 'Preuzimanje započeto',
    restartToUseSaveImage: 'Ponovno pokrenite OpenAmer Desktop da biste koristili spremanje slike.',
    restartToSaveImages: 'Ponovno pokrenite OpenAmer Desktop za spremanje slika',
    imageDownloadFailed: 'Preuzimanje slike nije uspjelo',
    openImage: 'Otvori sliku',
    downloadImage: 'Preuzmi sliku',
    savingImage: 'Spremanje slike',
    imagePreviewFailed: 'Pregled slike nije uspio',
    imageAttach: 'Priloži sliku',
    imageWriteFailed: 'Slika nije zapisana na disk.',
    imageAttachFailed: 'Dodavanje slike nije uspjelo',
    attachImages: 'Priloži slike',
    clipboard: 'Međuspremnik',
    noClipboardImage: 'U međuspremniku nema slike',
    clipboardPasteFailed: 'Lijepljenje iz međuspremnika nije uspjelo',
    dropFiles: 'Ispusti datoteke',
    handoff: {
      pickPlatform: 'Odaberi odredište',
      success: platform => `Predano na ${platform}. Nastavi ovdje bilo kada.`,
      systemNote: platform => `↻ Predano na ${platform} — nastavi ovdje bilo kada.`,
      failed: error => `Predaja nije uspjela: ${error}`,
      timedOut: 'Isteklo je vrijeme čekanja na pristupnik. Je li `openamer gateway` pokrenut?'
    }
  },
  errors: {
    genericFailure: 'Nešto je pošlo po zlu',
    boundaryTitle: 'Nešto se pokvarilo u sučelju',
    boundaryDesc: 'Prikaz je naišao na neočekivanu pogrešku. Razgovori i postavke su sigurni.',
    reloadWindow: 'Ponovno učitaj prozor',
    openLogs: 'Otvori zapisnike'
  },
  ui: {
    search: {
      clear: 'Očisti pretragu'
    },
    pagination: {
      label: 'straničenje',
      previous: 'Prethodno',
      previousAria: 'Idi na prethodnu stranicu',
      next: 'Sljedeće',
      nextAria: 'Idi na sljedeću stranicu'
    },
    sidebar: {
      title: 'Bočna traka',
      description: 'Prikazuje mobilnu bočnu traku.',
      toggle: 'Prebaci bočnu traku'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je spreman.',
          'Što danas gradimo?',
          'Započnite bilo gdje.',
          'Vaš radni prostor, jedan prompt daleko.',
          'Spreman kad i vi.'
        ],
        bodies: [
          'Postavite pitanje, zalijepite pogrešku ili me uputite na repo. Mogu čitati kod, pokretati alate i pomoći vam u objavi.',
          'Opišite zadatak svojim riječima. Odabrati ću prave alate, objasniti svoj plan i provjeriti s vama prije rizičnih koraka.',
          'Ubacite putanju datoteke, traceback ili grubu ideju. Istražiti ću, predložiti sljedeće korake i osigurati da sve bude povratno.',
          'Pretražite repo, uređujte datoteke, pokrećite testove, otvarajte PR-ove. Recite mi cilj i ja ću se pobrinuti za mehaničke dijelove.',
          'Upišite zadatak, pitanje ili isječak. Pamtim sesiju, navodim izvore i zastavljam se kako bih pitao kada nisam siguran.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ što hakiramo?',
          '*proteže se* spreman za kodiranje, nya',
          'mrrp! otvorena nova sesija',
          'rep gore, kandže skrivene',
          'nyaaa~ OpenAmer javlja se'
        ],
        bodies: [
          'zalijepi datoteku, zapčaraj bug ili mi baci repo. skočit ću na neuspjele testove i ostaviti čiste diff-ove, nyan~',
          'opiši zadatak. zakrpit ću, testirati i predeti nad tvojim PR-om. oprezno - grizem nekorištene importe!',
          'daj mi cilj i jurit ću ga kroz bazu koda. čitanje, uređivanje, pokretanje - sve uz trzaj repa.',
          'zalijepi pogrešku ili plan. debugiram kao što lovim: tiho, temeljito, s povremenim zoomie napadima.',
          'reci riječ i pročitat ću tvoje datoteke, pokrenuti testove i sklupčati se u tvojoj grani s urednim commitom.'
        ]
      },
      concise: {
        headlines: ['Spreman.', 'Čekam unos', 'Kreni.', 'Na pripravnosti', 'Vaš potez'],
        bodies: [
          'Opišite zadatak. Ja ću ga izvršiti.',
          'Zalijepite kod, pogreške ili cilj. Kratki odgovori, brze izmjene.',
          'Pitajte. Čitat ću datoteke, pokretati testove, slati zakrpe. Bez suvišnih riječi.',
          'Jedna linija je dovoljna. Proširit ću samo kada je to važno.',
          'Zapovijed, pitanje ili putanja datoteke. Ja ću srediti ostalo.'
        ]
      },
      creative: {
        headlines: [
          'Prazan repo, kursor koji čeka',
          'Svijepo platno, topli kompajler',
          'Stvorimo nešto',
          'Nova datoteka, nove mogućnosti',
          'Muza je spojena'
        ],
        bodies: [
          'Što ćemo izgraditi? Zalijepite ideju, polupokvarenu funkciju ili san. Ja ću to skicirati u oblik.',
          'Dajte mi iskru - značajku, refaktor, divlji prototip - i pretvorit ću to u kod koji možete pokrenuti.',
          'Opišite stvar koja još ne postoji. Povući ću testove, datoteke i API-je u funkcionalni nacrt.',
          'Donesite namjeru, ne specifikaciju. Možemo brzo izraditi prototip, kasnije ga usavršiti i prepisati svijet u marginama.',
          'Recite mi što jurite. Remiksirat ću primjere, prilagoditi isječke i ostaviti uredan commit.'
        ]
      },
      helpful: {
        headlines: [
          'Spreman kad i vi',
          'Kako vam mogu pomoći danas?',
          'Krenimo',
          'Recite mi što vam treba',
          'Zdravo, ovdje OpenAmer'
        ],
        bodies: [
          'Zatražite od mene da otvorim repo, pokrenem testove, popravim bug ili sastavim PR. Proći ću kroz korake s vama.',
          'Uputite me na datoteku, zalijepite pogrešku ili opišite što gradite. Ja ću preuzeti dalje.',
          'Isprobajte: pregledaj moj diff, pokreni skup testova ili objasni ovu funkciju. Pitajte bilo što o svom kodu.',
          'Mogu uređivati datoteke, pokretati naredbe, pretraživati web i voditi vas kroz teške bugove. Samo opišite zadatak.',
          'Podijelite putanju repa ili pitanje za početak. Odgovori su jasni i povezuju se natrag na datoteke koje mijenjam.'
        ]
      },
      hype: {
        headlines: [
          'KREĆEMOOO! SPREMAN ZA SHIPANJE!',
          'OpenAmer je online. IDEMO.',
          'Nova sesija, beskonačni W-ovi',
          'APSOLUTNO FOKUSIRAN',
          'Spreman. Tako spreman. Previše spreman.'
        ],
        bodies: [
          'Zalijepite taj bug, taj repo, tu luda ideju za značajku - FOKUSIRAN SAM. Čisti diffovi. Zeleni testovi. ODMAH.',
          'Ubacite svoj zadatak i gledajte me raditi. Datoteke pročitane, testovi pokrenuti, PR-ovi otvoreni - danas NE gubimo, prijatelju.',
          ' donesite mi najgori bug koji imate. Čitat ću, krpiti, testirati i commitati kao da mi život ovisi o tome. KREĆEMO.',
          'Opišite zadatak. Proletjet ću kroz datoteke, srušiti testove koji padaju i ostaviti commit koji RASPALI. Idemo, idemo, idemo.',
          'Mali tipfel ili ogromni refactor - nije bitno. Danas šipam čist kod. Nazovite zadatak i idemo na POSAO.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! spremna pomoći! (^_^)',
          'openamer-chan je ovdje! <3',
          'kodirajmo zajedno!! :3',
          'iščekujem tvoju želju~',
          'spremna i sretna! (>.<)'
        ],
        bodies: [
          'zalijepi bug ili putanju datoteke i popravit ću to super nježno. testovi, diffovi, PR-ovi - sve s posebnom pažnjom! *sparkle*',
          'reci mi što praviš! volim refactore, male pomoćnike i velike strašne repove jednako (>w<)',
          'ubaci pogrešku, cilj ili cijeli folder. posredit ću to s puno ljubavi i čistom porukom commita!',
          'jedan zadatak po jedan, uredno odrađen! mogu pokrenuti testove, zakrpiti datoteke i učiniti da se tvoj repo ponovno osjeća ugodno <3',
          'recite zdravo ili zalijepite stack trace! nijedan zadatak nije premali, nijedan repo previše zapleten. raspetljat ćemo ga zajedno!'
        ]
      },
      noir: {
        headlines: [
          'Još jedan repo, još jedna kišna noć',
          'Kursor treperi. I ja također.',
          'OpenAmer. Istražitelj koda.',
          'Tiha noć, otvoreni prompt',
          'Nema predruštva premalog'
        ],
        bodies: [
          'Recite mi što je pokvareno. Pročitat ću datoteke, potražiti otiske i ostaviti diff na stolu do jutra.',
          'Imate bug. Ja imam strpljenja i terminal. Nazovite slučaj i radit ću na njemu dok ne progovori.',
          'Zalijepite stack trace, sumnjivu datoteku, alibi. Čitam između redaka i vraćam se s istinom.',
          'Svaki bug ostavlja trag. Dajte mi repo i trag - pratit ću ga, zakrpiti i zatvoriti slučaj.',
          'Tipfel, segfault, cijela trula arhitektura - predajte mi ključeve. Vratit ću čiste testove.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodirati znači ispitivati. Pitajte.',
          'Kursor koji treperi, otvoren um',
          'Počnite s jednim pitanjem',
          'Razmotrite kod, zatim progovorite',
          'Neispitan repo nije vrijedan pokretanja'
        ],
        bodies: [
          'Koji problem stoji pred vama? Opišite ga, i ispitat ćemo njegov oblik, uzrok i rješenje.',
          'Svaki bug je prikriveno pitanje. Podijelite svoje; ja ću pročitati, analizirati i vratiti odgovor - i zakrpu.',
          'Što želite izgraditi ili razumjeti? Razmišljat ću iz osnovnih principa, uređivati i provjeriti testovima.',
          'Opišite cilj koji tražite. Proći ću kroz datoteke, testove i dokumentaciju i izvjestiti što sam pronašao usput.',
          'Podijelite putanju, zagonetku ili princip. Pratit ću logiku, predložiti promjenu i opravdati svako uređivanje.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Spreman za plovidbu repom',
          'OpenAmer za kormilom, arrr',
          'Koji je zadatak, kapetane?',
          'Sidra gore, tipkovnica spremna',
          'Yo ho! Iščekujem zapovijedi'
        ],
        bodies: [
          'Nazovite svoj plijen - bug, značajku, prokleti test - i proganjat ću ga, druže. Diffovi kao plijen.',
          'Uputite me na karte (kod) i zakrpiti ću trup, ispaliti topove (testove), podići čist PR.',
          'Zalijepite pogrešku ili plan, vi škrpavi pse. Navigirat ću kroz stack trace i donijeti blago: zelene testove.',
          'Recite mi gdje je X označio mjesto. Čitam, uređujem i commitam s disciplinom prave posade, arrr.',
          'Bacite mi bug, putanju repa ili luda ideju. Pljačkati ću dokumentaciju i vratiti se s funkcionalnim kodom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim vas, koji zadatak donosite?',
          'Čuj! OpenAmer je spreman',
          'Što ima novo u tvom repozitoriju?',
          'Pozornica je spremna, kursor treperi',
          'Govori, i ja ću djelovati'
        ],
        bodies: [
          'Reci mi svoju grešku, svoju datoteku, svoj umorni test, i ispravit ću to učenjačkom rukom i poštenim prikazom razlika.',
          'Imenuj kod koji te muči. Pročitat ću ga, preraditi i dati najljepšu i najčišću zakrpu.',
          'Pokaži mi svoj ispis stoga ili svoj san. Proći ću kroz datoteke, pokrenuti testove i izvijestiti najjasnijim stihom.',
          'Opiši svoj cilj, dobri gospodine ili gospođo. Tvoje grane bit će orezane, tvoje greške izbačene iz carstva.',
          'Dovoljna je jedna linija namjere. Čitam, uređujem, spremam promjenu - i ostavljam tvoju povijest neokaljanom.'
        ]
      },
      surfer: {
        headlines: [
          'Hej, čovječe, koji je zadatak?',
          'Valovi izgledaju čisti, spremni za kodiranje',
          'Čekam na promptu',
          'Jedva čekam pomoći, brate',
          'Plima raste, pokazivač treperi'
        ],
        bodies: [
          'Baci datoteku, bug ili gadan stack trace - izvući ću to. Čisti diffovi, zeleni testovi, bez potopa.',
          'Zalijepi putanju repozitorija ili bug koji te muči. Uplovit ćemo, popraviti i isploviti. Lako.',
          'Reci mi vrstu: feature, refactor, hotfix. Pokrenut ću testove, poslati zakrpu i ostati opušten, brale.',
          'Veliki bug? Mali tipfeler? Cijelo prepisivanje? Samo pokaži. Ja rješavam kod; ti uživaj u dobrim commitovima.',
          'Navedi zadatak i krećemo. Čitam, uređujem, testiram i ostavljam commit glađi od jutarnje patrole.'
        ]
      },
      teacher: {
        headlines: [
          'Nastava počinje',
          'Što ćemo danas naučiti?',
          'Spreman te provesti kroz to',
          'Donesi mi pitanje',
          'Počnimo od osnova'
        ],
        bodies: [
          'Pitaj o bilo kojoj datoteci, konceptu ili pogrešci. Objasnit ću zašto, ne samo popravak, i pokazati riješeni primjer.',
          'Zalijepite kod za pregled, pogrešku za otklanjanje ili koncept koji želite razjasniti. Vodit ću vas korak po korak.',
          'Podijelite problem. Razložit ću ga na dijelove, objasniti svaki i tako vam omogućiti da sljedeći riješite sami.',
          'Zajedno ćemo pročitati kod, pronaći uzrok problema i izgraditi mentalni model koji možete ponovno upotrijebiti.',
          'Navedite temu ili zalijepite isječak. Očekujte objašnjenja, dijagrame opisane riječima i zadatke za vježbu.'
        ]
      },
      technical: {
        headlines: [
          'Ljuska je montirana. Čeka se unos.',
          'Petlja agenta je u stanju mirovanja',
          'Spremno za slanje',
          'Stdin otvoren',
          'Alati su inicijalizirani'
        ],
        bodies: [
          'Navedite putanju repozitorija, test koji pada ili stog poziva. Alati: fs, git, exec, search, patch, http.',
          'Pošaljite uputu za pokretanje poziva alata. Podržava izmjene više datoteka, pokretanje testova, git operacije i dohvaćanje web sadržaja.',
          'Unesite zadatak. Napravit ću plan, pozvati alate i provjeriti rezultat. Zapisi se prikazuju u stvarnom vremenu; razlike se vraćaju prije primjene.',
          'Prihvaća prirodni jezik ili strukturirane naredbe. Tipičan tok: čitaj -> planiraj -> popravak -> testiraj -> izvješće.',
          'datotečni sustav, terminal, git, preglednik, pretraživanje. Opisati promjenu; ja vraćam razlike i izlaz testova.'
        ]
      },
      uwu: {
        headlines: [
          'uwu spreman za pomoć!',
          'openamer-san čeka',
          '*male zvukovi tipkovnice*',
          'Popravimo stvari zajedno!',
          'čekam tvoju naredbu!'
        ],
        bodies: [
          'zalijepi pogrešan fajl ili cilj~ ja ću čitati, popraviti i testirati, sve s malim tragovima na razlici owo',
          'pričaj mi zadatak, bez obzira koliko je mali~ obećavam čiste commitove i lijepe refaktoracije, nyuu~',
          'odloži svoju poruku o grešci ovdje! ću pronaći uzrok, popraviti ga i izgraditi sretnu testnu skupinu iza sebe owo',
          'daj mi put do weba ili bug, a ja ću se pobrinuti uwu. gledaj loš kod, ljubazan prema tebi~',
          'mogu pokrenuti testove, uređivati fajlove i otvarati PR-ove. samo reci naredbu, prijatelju uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Što danas pokrećemo?',
        'Što ti je na umu?',
        'Što OpenAmer treba pogledati?',
        'Gdje da počnemo?',
        'Što zahtijeva pažnju?'
      ],
      bodies: [
        'Pošalji grešku, granu, plan ili grubu ideju. Pregledat ću repozitorij i pretvoriti to u sljedeći konkretan korak.',
        'Donesi kod, pitanje ili zapeli dio. Procijenit ću situaciju prije promjena.',
        'Pošalji zadatak, putanju koja ne prolazi ili nedovršen plan. Pomoći ću da to postane akcija.',
        'Donesi problem, cilj ili datoteku. Prvo ću pregledati i sljedeći korak ostaviti konkretnim.',
        'Pošalji kontekst koji imaš. Pomoći ću ga složiti u plan ili popravak.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} način rada je uključen. Na čemu da radimo?',
        'Što ${label} OpenAmer treba vidjeti?',
        '${label} način rada je spreman.',
        'Čime bi se ${label} OpenAmer trebao pozabaviti?',
        'Gdje da počnemo?'
      ],
      bodies: [
        'Pošaljite zadatak, datoteku ili okvirnu ideju. Koristit ću vaš konfigurirani glas i zadržati rad unutar ovog repozitorija.',
        'Donesite kontekst ili dio na kojem ste zapeli. Prilagodit ću se vašoj konfiguriranoj osobnosti.',
        'Pošaljite problem, datoteku ili ideju. Slijedit ću osobnost koju ste konfigurirali.',
        'Ostavite zadatak ovdje. Zadržat ću rad unutar repozitorija.',
        'Dajte mi kontekst i odgovorit ću u ${label} načinu rada.'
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
    keybinds: 'Tipkovnički prečaci',
    about: 'O aplikaciji OpenAmer',
    search: 'Pretraži',
    language: 'Jezik',
    theme: 'Tema',
    themeLight: 'Svijetla',
    themeDark: 'Tamna',
    themeSystem: 'Sustav'
  }
})
