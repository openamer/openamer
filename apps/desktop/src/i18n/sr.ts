import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sr = defineLocale({
  webhooks: {
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Šta ovaj webhook radi (opciono)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'zarezom odvojeno, ostavite prazno za sve',
    fieldSkills: 'Veštine',
    fieldSkillsPlaceholder: 'zarezom odvojena imena veština (opciono)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo payload',
    fieldPrompt: 'Upit',
    fieldPromptPlaceholder: 'Uputstva za agenta kada se ovaj webhook aktivira (opciono)',
    nameRequired: 'Ime je obavezno',
    create: 'Kreiraj',
    creating: 'Kreiranje...',
    created: 'Kreirano',
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Dnevnik',
      email: 'E-pošta',
      github_comment: 'GitHub komentar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    secretOnce: 'Tajna (prikazano jednom)',
    done: 'Gotovo',
    fieldName: 'Naziv',
    fieldNamePlaceholder: 'npr. github-push',
    search: 'Pretraži vebhuke...',
    loading: 'Učitavanje vebhuka...',
    loadFailed: 'Vebhukovi nisu mogli da se učitaju',
    subscriptions: (count: number) => `Pretplate (${count})`,
    hint: 'Izmene pretplata se toplo učitavaju kada prijemnik radi. Onemogućene pretplate odbijaju dolazne događaje.',
    empty: 'Još nema pretplata na vebhuke.',
    disabledTitle: 'Prijemnik vebhuka onemogućen',
    disabledBody:
      'Vebhukovi su sopstvena gejtvej platforma. Omogući ih ovde da prihvataš dolazne HTTP događaje; čet kanali su potrebni samo kada pretplata isporučuje na Telegram, Discord, Slack ili drugi kanal.',
    enable: 'Omogući vebhuke',
    enabling: 'Omogućavanje...',
    enabled: (name: string) => `Omogućeno: "${name}"`,
    disabled: (name: string) => `Onemogućeno: "${name}"`,
    enableRow: 'Omogući',
    disableRow: 'Onemogući',
    delete: 'Obriši',
    deleting: 'Brisanje...',
    deleted: 'Vebhuk obrisan',
    deleteTitle: 'Obriši vebhuk',
    deleteDescPrefix: 'Ovo će trajno ukloniti ',
    deleteDescSuffix: '. Ovo se ne može poništiti.',
    deleteFailed: (name: string) => `Brisanje "${name}" nije uspelo`,
    toggleFailed: (name: string) => `Ažuriranje "${name}" nije uspelo`,
    newSubscription: 'Nova pretplata',
    restarting: 'Gejtvej se restartuje...',
    restartNeeded: 'Vebhukovi su omogućeni, ali gejtvej još zahteva restart pre nego što prijemnik može da se pokrene.',
    restartGateway: 'Restartuj gejtvej',
    restartingGateway: 'Restartovanje...',
    restartFailed: (detail: string) => `Restart gejtveja nije uspeo${detail}`,
    enabledRestarting: 'Vebhukovi omogućeni; gejtvej se restartuje...',
    all: '(sve)',
    deliverOnly: 'samo isporuka',
    createdTitle: 'Pretplata napravljena',
    createdSecretHint: 'Kopiraj tajnu sada — prikazuje se samo jednom.',
    webhookUrl: 'URL vebhuka',
    createFailed: (detail: string) => `Kreiranje nije uspelo: ${detail}`
  },
  profiles: {
    close: 'Zatvori profile',
    nameHint: 'Mala slova, cifre, crtica i donje crte. Mora početi slovom ili cifrom.',
    title: 'Profili',
    search: 'Pretraži profile...',
    loading: 'Učitavanje profila...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Prikaži sve profile',
    manageProfiles: 'Upravljaj profilima…',
    color: 'Boja…',
    autoColor: 'Automatski',
    noProfiles: 'Još nema profila.',
    selectPrompt: 'Izaberite profil da biste videli njegove detalje.',
    refresh: 'Osveži profile',
    refreshing: 'Osvežavanje profila',
    default: 'podrazumevano',
    env: 'okruženje',
    defaultBadge: 'Podrazumevano',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj podešavanje',
    copying: 'Kopiranje...',
    skillsLabel: 'Veštine',
    notSet: 'Nije postavljeno',
    soulDesc: 'Sistemski prompt i uputstva za personu ugrađeni u ovaj profil.',
    soulOptional: 'opciono',
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nesačuvane izmene',
    loadingSoul: 'Učitavanje SOUL.md...',
    emptySoul: 'Prazan SOUL.md — počnite da pišete personu...',
    saving: 'Čuvanje...',
    saveSoul: 'Sačuvaj SOUL.md',
    deleteTitle: 'Obrisati profil?',
    deleteDescPrefix: 'Ovo će obrisati',
    deleteDescMid: 'i ukloniti njegov',
    deleteDescSuffix: 'direktorijum. Ovo se ne može poništiti.',
    deleting: 'Brisanje...',
    createDesc: 'Profili su nezavisna OpenAmer okruženja: odvojena konfiguracija, veštine i SOUL.md.',
    nameLabel: 'Naziv',
    cloneFrom: 'Kloniraj iz',
    cloneFromNone: 'Nijedan (prazno)',
    cloneFromDesc: 'Kopira konfiguraciju, veštine i SOUL.md iz izabranog izvornog profila.',
    cloneFromDefault: 'Kloniraj iz podrazumevanog',
    cloneFromDefaultDesc: 'Kopira konfiguraciju, veštine i SOUL.md iz vašeg podrazumevanog profila.',
    nameRequired: 'Naziv je obavezan.',
    creating: 'Kreiranje...',
    createAction: 'Kreiraj profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje ažurira direktorijum profila i sve omotač skripte u',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenovanje...',
    created: 'Profil kreiran',
    renamed: 'Profil preimenovan',
    deleted: 'Profil obrisan',
    setupCopied: 'Komanda za podešavanje kopirana',
    soulSaved: 'SOUL.md sačuvan',
    failedLoad: 'Neuspelo učitavanje profila',
    failedDelete: 'Neuspelo brisanje profila',
    failedCopy: 'Neuspelo kopiranje komande za podešavanje',
    failedLoadSoul: 'Neuspelo učitavanje SOUL.md',
    failedSaveSoul: 'Neuspelo čuvanje SOUL.md',
    failedCreate: 'Neuspelo kreiranje profila',
    failedRename: 'Neuspelo preimenovanje profila',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Pređi na ${name}`,
    actionsFor: name => `Radnje za ${name}`,
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    modelLabel: 'Модел',
    soulPlaceholder: mode => `Sistemska instrukcija / persona za ovaj profil.
Ostavi prazno da zadržiš podrazumevano za ${mode}.`,
    invalidName: hint => `Nevažeće ime. ${hint}`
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
    copyFailed: 'Kopiranje neuspešno',
    delete: 'Obriši',
    docs: 'Dokumenti',
    done: 'Gotovo',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Neuspelo',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Učitavanje…',
    notSet: 'Nije postavljeno',
    refresh: 'Osveži',
    remove: 'Ukloni',
    replace: 'Zameni',
    retry: 'Pokušaj ponovo',
    run: 'Pokreni',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    tryHint: term => `Probaj “${term}”`,
    on: 'Uključeno',
    off: 'Isključeno'
  },
  fileMenu: {
    revealFileManager: 'Otvori mapu koja sadrži fajl',
    revealInSidebar: 'Prikaži u stablu datoteka',
    copyPath: 'Kopiraj putanju',
    copyRelativePath: 'Kopiraj relativnu putanju',
    rename: 'Preimenuj…',
    delete: 'Obriši',
    renameTitle: 'Preimenuj',
    renameLabel: 'Novo ime',
    deleteBody: 'Biće prebačen u Korpu — možete ga vratiti odavde.',
    pathCopied: 'Putanja kopirana',
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u File Exploreru',
    deleteTitle: name => `Obrisati ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop je spreman',
    steps: {
      connectingGateway: 'Povezivanje živog desktop pristupa',
      loadingSettings: 'Učitavanje OpenAmer postavki',
      loadingSessions: 'Učitavanje nedavnih sesija',
      startingDesktopConnection: 'Pokretanje desktop veze',
      startingOpenAmerDesktop: 'Pokretanje OpenAmer Desktop-a…'
    },
    errors: {
      backgroundExited: 'OpenAmer pozadinski proces je završio.',
      backgroundExitedDuringStartup: 'OpenAmer pozadinski proces je završio tokom pokretanja.',
      backendStopped: 'Pozadinski servis je zaustavljen',
      desktopBootFailed: 'Pokretanje desktopa neuspešno',
      gatewayConnectionLost: 'Gubitak veze s gatewayom',
      gatewaySignInRequired: 'Potreban je prijavljivanje na Gateway',
      ipcBridgeUnavailable: 'Desktop IPC bridge je nedostupan.'
    },
    failure: {
      signInIncompleteTitle: 'Prijavljanje nepotpuno',
      signInIncompleteMessage: 'Prozor za prijavu se zatvorio pre nego što je autentifikacija završila.',
      signInFailed: 'Prijavljanje neuspešno',
      signInToRemoteGateway: 'Prijavite se na udaljeni gateway',
      identityProvider: 'vaš identitetski provajder',
      title: 'OpenAmer se ne može pokrenuti',
      description:
        'Pozadinski gateway se ne pojavio. Pokušajte jedan od koraka oporave dole. Ništa ovdje ne briše vaše razgovore ili postavke.',
      remoteTitle: 'Potreban je prijavljivanje na udaljeni gateway',
      remoteDescription:
        'Vaša sesija udaljenog gatewaya je istekla. Prijavite se ponovno da biste se povezali. Ništa ovdje ne briše vaše razgovore ili postavke.',
      retry: 'Ponovi',
      repairInstall: 'Popravak instalacije',
      useLocalGateway: 'Koristi lokalni gateway',
      gatewaySettings: 'Postavke gatewaya',
      back: 'Nazad',
      openLogs: 'Otvori dnevnike',
      repairHint: 'Popravak ponovno pokreće instalator i može potrajati nekoliko minuta na novom računaru.',
      signOutAndSignIn: 'Odjava i prijava',
      remoteFailureHint:
        'Provjerite URL gatewaya i prijavite se pod Postavke gatewaya, ili pređite na lokalni gateway.',
      hideRecentLogs: 'Sakrij nedavne dnevnike',
      showRecentLogs: 'Prikaži nedavne dnevnike',
      signedInTitle: 'Prijavljen',
      signedInMessage: 'Ponovna veza s udaljenim gatewayom…',
      remoteSignInHint: signInLabel =>
        `Odjavljuje se sa sačuvane sesije udaljenog pregledača, zatim otvara ${signInLabel}. Koristi lokalni gejtvej da pređeš na ugrađeni backend.`,
      signInWithProvider: provider => `Prijavi se pomoću ${provider}`
    },
    desktopBootFailedWithMessage: message => `Pokretanje OpenAmer Desktop-a nije uspelo: ${message}`
  },
  notifications: {
    region: 'Obaveštenja',
    hide: 'Sakrij',
    show: 'Prikaži',
    clearAll: 'Očisti sve',
    dismiss: 'Odbaci obaveštenje',
    details: 'Detalji',
    copyDetail: 'Kopiraj detalj',
    copyDetailFailed: 'Nije moguće kopirati detalj obaveštenja',
    backendOutOfDateTitle: 'Bek-end je zastareo',
    backendOutOfDateMessage:
      'Vaš OpenAmer backend je stariji od ovog desktop build-a i možda neće raditi ispravno. Ažurirajte ga da ih uskladite.',
    installMethodUnsupportedTitle: 'Nepodržani način instalacije',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    updateReadyTitle: 'Ažuriranje je spremno',
    seeWhatsNew: 'Pogledajte novosti',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT treba `ELEVENLABS_API_KEY`.',
      elevenLabsRejectedKey: 'ElevenLabs je odbio API ključ (401).',
      gatewayAuthFailed: 'Neuspešna autentifikacija gateway-a — proverite API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop pozadina je odbila taj zahtev (405 Method Not Allowed). Pokušajte da restartujete OpenAmer Desktop.',
      microphonePermission: 'Dozvola za mikrofon je odbijena.',
      openaiRejectedApiKey: 'OpenAI je odbio API ključ.',
      openaiTtsNeedsKey: 'OpenAI TTS treba VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Podesite speech-to-text da koristi glasovni režim.',
      couldNotStartSession: 'Nije moguće pokrenuti glasovnu sesiju.',
      microphoneAccessDenied: 'Pristup mikrofonu je odbijen.',
      microphoneConstraintsUnsupported: 'Ograničenja mikrofona nisu podržana na ovom uređaju.',
      microphoneFailed: 'Mikrofon je neuspeo.',
      microphoneInUse: 'Mikrofon je već u upotrebi druga aplikacija.',
      microphonePermissionDenied: 'Dozvola za mikrofon je odbijena.',
      microphoneStartFailed: 'Nije moguće pokrenuti snimanje mikrofona.',
      microphoneUnsupported: 'Ova runtime ne podržava snimanje mikrofona.',
      noMicrophone: 'Mikrofon nije pronađen.',
      noSpeechDetected: 'Nije detektovan govor.',
      playbackFailed: 'Reprodukcija glasa je neuspešna.',
      recordingFailed: 'Snimanje glasa je neuspešno.',
      transcriptionFailed: 'Transkripcija glasa je neuspešna.',
      transcriptionUnavailable: 'Glasovna transkripcija još uvek nije dostupna.',
      tryRecordingAgain: 'Pokušajte ponovo da snimate.',
      unavailable: 'Glas nedostupan'
    },
    native: {
      approvalTitle: 'Potrebno je odobrenje',
      approveAction: 'Odobri',
      rejectAction: 'Odbij',
      inputTitle: 'Potreban je unos',
      inputBody: 'OpenAmer čeka vaš odgovor.',
      turnDoneTitle: 'OpenAmer je završio',
      turnDoneBody: 'Odgovor je spreman.',
      turnErrorTitle: 'Korak je neuspešan',
      backgroundDoneTitle: 'Pozadinski zadatak je završen',
      backgroundFailedTitle: 'Pozadinski zadatak je neuspešan',
      creditsTitle: 'Krediti'
    },
    more: count => `još ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} novih izmena${count === 1 ? '' : 's'} dostupno.`
  },
  titlebar: {
    showSidebar: 'Prikaži bočnu traku',
    search: 'Pretraži',
    searchTitle: 'Pretraži sesije, poglede i akcije',
    swapSidebarSides: 'Zameni strane bočne trake',
    swapSidebarSidesTitle: 'Zameni strane sesija i pregledača fajlova',
    hideRightSidebar: 'Sakrivi desnu bočnu traku',
    showRightSidebar: 'Prikaži desnu bočnu traku',
    muteHaptics: 'Utišaj haptike',
    unmuteHaptics: 'Oglasi haptike',
    openSettings: 'Otvori postavke',
    openStarmap: 'Otvori grafikon memorije',
    openKeybinds: 'Prečice tastature',
    layoutEditor: 'Uređivač rasporeda',
    layoutEditorTitle: 'Uređivač rasporeda — ⌘-click resetira raspored',
    hideSidebar: 'Sakri bočnu traku',
    minimize: 'Umanji',
    maximize: 'Uvećaj',
    closeWindow: 'Zatvori'
  },
  keybinds: {
    title: 'Prečice tastature',
    search: 'Pretraži prečice…',
    rebind: 'Povezuj',
    reset: 'Resetuj na podrazumevano',
    resetAll: 'Resetuj sve',
    pressKey: 'Pritisni tast…',
    set: 'podešavanje',
    categories: {
      composer: 'Kompozitor',
      profiles: 'Profili',
      session: 'Sesija',
      navigation: 'Navigacija',
      view: 'Pregled'
    },
    actions: {
      'keybinds.openPanel': 'Otvori prečice tastature',
      'nav.commandPalette': 'Otvori paletu komandi',
      'nav.commandCenter': 'Otvori komandni centar',
      'nav.settings': 'Otvori postavke',
      'nav.profiles': 'Otvori profile',
      'nav.skills': 'Otvori veštine',
      'nav.messaging': 'Otvori porukovanje',
      'nav.artifacts': 'Otvori artefakte',
      'nav.cron': 'Otvori zakazane poslove',
      'nav.agents': 'Otvori agente',
      'session.new': 'Nova sesija',
      'session.newTab': 'Nova kartica sesije',
      'session.newWindow': 'Novi prozor',
      'session.next': 'Sledeća sesija',
      'session.prev': 'Prethodna sesija',
      'session.slot.1': 'Preključi na nedavnu sesiju 1',
      'session.slot.2': 'Preključi na nedavnu sesiju 2',
      'session.slot.3': 'Preključi na nedavnu sesiju 3',
      'session.slot.4': 'Preključi na nedavnu sesiju 4',
      'session.slot.5': 'Preključi na nedavnu sesiju 5',
      'session.slot.6': 'Preključi na nedavnu sesiju 6',
      'session.slot.7': 'Preključi na nedavnu sesiju 7',
      'session.slot.8': 'Preključi na nedavnu sesiju 8',
      'session.slot.9': 'Preključi na nedavnu sesiju 9',
      'session.focusSearch': 'Pretraži sesije',
      'session.togglePin': 'Pričvrsti / otkopčaj trenutnu sesiju',
      'workspace.newWorktree': 'Novi radno stablo',
      'composer.focus': 'Fokusiraj kompozitor',
      'composer.modelPicker': 'Otvori izbornik modela',
      'composer.voice': 'Pokreni / zaustavi glasovni razgovor',
      'view.toggleSidebar': 'Preključi bočnu traku sesija',
      'view.toggleRightSidebar': 'Preključi preglednik datoteka',
      'view.toggleReview': 'Preključi pane za pregled',
      'view.showFiles': 'Prikaži preglednik datoteka',
      'composer.help': 'Brza pomoć',
      'composer.history': 'Ciklus popover / istorija',
      'composer.cancel': 'Zatvori popover · otkaži pokretanje',
      'view.showTerminal': 'Preklapaj terminal',
      'view.newTerminal': 'Novi terminal',
      'view.nextTerminal': 'Sljedeći terminal',
      'view.prevTerminal': 'Prethodni terminal',
      'view.closeTerminal': 'Zatvori terminal',
      'view.terminalSelection': 'Pošalji izbor terminala na kompozitor',
      'view.closeTab': 'Zatvori karticu',
      'view.reopenTab': 'Ponovo otvori zatvorenu karticu',
      'view.flipPanes': 'Zameni strane bočne trake',
      'appearance.toggleMode': 'Preklapaj svetlo/tamno',
      'profile.default': 'Pređi na podrazumevani profil',
      'profile.switch.1': 'Pređi na profil 1',
      'profile.switch.2': 'Pređi na profil 2',
      'profile.switch.3': 'Pređi na profil 3',
      'profile.switch.4': 'Pređi na profil 4',
      'profile.switch.5': 'Pređi na profil 5',
      'profile.switch.6': 'Pređi na profil 6',
      'profile.switch.7': 'Pređi na profil 7',
      'profile.switch.8': 'Pređi na profil 8',
      'profile.switch.9': 'Pređi na profil 9',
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
      'composer.sendQueued': 'Pošalji sljedeći potez iz reda',
      'composer.mention': 'Referencije fajlova, foldera i URL-ova',
      'composer.slash': 'Komandna paleta'
    },
    subtitle: open => `Klikni prečicu da je promeniš · ${open} ponovo otvara ovaj panel.`,
    conflictWith: label => `Takođe vezano za “${label}”`
  },
  billingBlock: {
    titleOpenamer: 'Nema više OpenAmer kredita',
    fallbackMessage: 'Vaš nalog je ostao bez kredita. Dodajte kredite da nastavite.',
    openBilling: 'Otvori naplatu',
    addCredits: 'Dodaj kredite',
    dismiss: 'Zatvori',
    titleProvider: provider => `Nema kredita — ${provider}`
  },
  language: {
    label: 'Jezik',
    description: 'Odaberite jezik za desktop interfejs.',
    saving: 'Čuvanje jezika…',
    saveError: 'Ažuriranje jezika neuspešno',
    switchTo: 'Prebaci jezik',
    searchPlaceholder: 'Pretraži jezike…',
    noResults: 'Nema pronađenih jezika'
  },
  settings: {
    closeSettings: 'Zatvori podešavanja',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Resetuj na podrazumevane',
    resetConfirm: 'Resetuj sva podešavanja na OpenAmer podrazumevane?',
    exportFailed: 'Izvezi neuspešno',
    resetFailed: 'Reset neuspešno',
    nav: {
      providers: 'Pružaoci',
      providerAccounts: 'Računi',
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Prilagođeni endpointi',
      gateway: 'Prolaz',
      apiKeys: 'Alati i ključevi',
      keybinds: 'Prečice tastature',
      keysTools: 'Alati',
      keysSettings: 'Podešavanja',
      mcp: 'mcp',
      archivedChats: 'Arhivirani čatovi',
      about: 'O programu',
      billing: 'Plaćanje',
      notifications: 'Obaveštenja',
      plugins: 'Plugini',
      groups: {
        chat: 'Ћаскање и одговори',
        connect: 'Приступ и кључеви',
        behavior: 'Понашање',
        surface: 'Интерфејс',
        system: 'Систем'
      },
      appearanceViews: {
        display: 'Приказ',
        language: 'Језик',
        pet: 'Сапутник',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Главни модел',
        fallback: 'Резервни модели',
        auxiliary: 'Помоћни модели',
        subagents: 'Подагенти',
        moa: 'Мешавина агената'
      }
    },
    plugins: {
      empty: 'Нема инсталираних десктоп плагина.',
      kinds: {
        bundled: 'бундлед',
        disk: 'на диску',
        runtime: 'вreme извршавања'
      },
      title: 'Desktop plugini',
      blurb:
        'Korisnički interfejs ekstenzi koji su učitani u ovu aplikaciju — pakovani sa izgradnjom, ili ubačeni u desktop-plugins folder (uključujući one koje piše OpenAmer). Onemogućavanje učitava plugin naživo i preživjava ponovno pokretanje.',
      openFolder: 'Otvori folder plugin',
      rescan: 'Skeniraj ponovo',
      reveal: 'Prikaži u menadžeru datoteka',
      enable: 'Omogućiti',
      disable: 'Onemogućiti',
      failed: 'neuspešno',
      count: n => `${n} instalirano`,
      manage: 'Upravljanje dodacima agenta'
    },
    notifications: {
      title: 'Обавештења',
      intro:
        'Нативна десктоп обавештења, одвојена од тостова унутар апликације. Ова су локална за уређај — свако рачунаро чува сопствене поставке.',
      enableAll: 'Омогући обавештења',
      enableAllDesc: 'Главни прекидач. Искључите ово да ушутите свако обавештење испод.',
      focusedHint: 'Обавештења о завршетку се активирају само када је OpenAmer у позадини.',
      kinds: {
        approval: {
          label: 'Потребно одобрење',
          description: 'Команда чека да је одобрите или одбијете.'
        },
        input: {
          label: 'Потребан унос',
          description: 'OpenAmer је поставио питање или је потребна лозинка или тајна.'
        },
        turnDone: {
          label: 'Одговор је спреман',
          description: 'Пун завршен док је OpenAmer био у позадини.'
        },
        turnError: {
          label: 'Пун је неуспео',
          description: 'Пун је завршио са грешком.'
        },
        backgroundDone: {
          label: 'Задатак у позадини је завршен',
          description: 'Терминална команда у позадини је завршена.'
        },
        credits: {
          label: 'Кредит обавештења',
          description: 'Pristup kreditima je pauziran ili obnovljen.'
        }
      },
      test: 'Pošalji testnu notifikaciju',
      testTitle: 'OpenAmer',
      testBody: 'Notifikacije rade.',
      testSent: 'Test poslan. Ako se ništa ne pojavi, proverite dozvole za notifikacije vašeg OS-a i Fokus/Ne smetati.',
      testUnsupported: 'Ovaj sistem ne podržava nativne notifikacije.',
      completionSoundTitle: 'Zvuk dovršetka',
      completionSoundDesc: 'Prikaže se kada završi potez agenta. Izaberite unapred postavenu i pregledajte je ovde.',
      completionSoundPreview: 'Pregled'
    },
    sections: {
      chat: 'Razgovor',
      appearance: 'Izgled',
      workspace: 'Radni prostor',
      safety: 'Bezbednost',
      memory: 'Memorija i kontekst',
      voice: 'Glas',
      advanced: 'Napredno',
      model: 'Модел'
    },
    searchPlaceholder: {
      about: 'O OpenAmer Desktop',
      config: 'Pretraži podešavanja...',
      gateway: 'Povezivanje sa gateway...',
      keys: 'Pretraži API ključeve...',
      mcp: 'Pretraži MCP servere...',
      sessions: 'Pretraži arhivirane sesije...'
    },
    modeOptions: {
      light: {
        label: 'Svetlo',
        description: 'Svetle desktop površine'
      },
      dark: {
        label: 'Tamno',
        description: 'Radni prostor sa smanjenim blistanjem'
      },
      system: {
        label: 'Sistem',
        description: 'Prati izgled OS-a'
      }
    },
    appearance: {
      title: 'Izgled',
      intro:
        'Ovo su preferencije prikaza isključivo za desktop. Režim kontrolira osvetljenje, a tema kontrolira akcentnu paletu i stil chat površine.',
      colorMode: 'Režim boja',
      colorModeDesc: 'Odaberite fiksni režim ili pustite da OpenAmer prati postavke vašeg sistema.',
      toolViewTitle: 'Prikaz poziva alata',
      toolViewDesc: 'Proizvod sakriva sirove podatke alata; Tehnički prikazuje puni ulaz/izlaz.',
      uiScaleTitle: 'Skala UI-a',
      translucencyTitle: 'Translucentnost prozora',
      translucencyDesc: 'Vidite desktop kroz ceo prozor. Isključivo macOS i Windows.',
      backdropTitle: 'Pozadina četa',
      backdropDesc: 'Blaga slika statue iza razgovora.',
      pet: {
        turnOnFailed: 'Nije moguće uključiti ljubimca.',
        turnOffFailed: 'Nije moguće isključiti ljubimca.',
        title: 'Ljubimac',
        intro:
          'Usvoji animiranu petdex maskotu koja lebdi iznad aplikacije i reaguje na ono što OpenAmer radi — trči dok se alati izvršavaju, slavi uspeh, tužna je kad dođe do greške.',
        restartHint:
          'Ljubimci zahtevaju brzo restartovanje — pokrenuta aplikacija je startovala pre nego što je ova funkcija dodata. Zatvori i ponovo otvori OpenAmer, pa se vrati ovde.',
        on: 'Uključeno',
        off: 'Isključeno',
        scaleTitle: 'Veličina',
        scaleDesc: 'Promeni veličinu lebdeće maskote. Primenjuje se svuda odmah.',
        roamTitle: 'Lutanje',
        roamDesc: 'Dozvoli ljubimcu da sam luta prozorom dok je u mirovanju.',
        chooseTitle: 'Izaberi ljubimca',
        chooseDesc: 'Izbor ga instalira (ako je potrebno) i čini ga aktivnim.',
        searchPlaceholder: 'Pretraži ljubimce…',
        unreachable: 'Nije moguće doći do petdex galerije. Proveri vezu i ponovo otvori ovu stranicu.',
        noMatch: query => `Nijedan ljubimac ne odgovara "${query}".`,
        installedTag: 'instalirano',
        generatedTag: 'Generisano',
        countCapped: (cap, total) => `Prikazano ${cap} od ${total} — kucaj da suziš.`,
        count: n => `${n} љубимац${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Obriši ${name}`,
        deleteTitle: name => `Obrisati ${name}?`,
        deleteBody: 'Ovo trajno briše ljubimca — ne može se ponovo instalirati.',
        deleteConfirm: 'Obriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj ljubimca',
        renamePlaceholder: 'Daj ime svom ljubimcu',
        renameSave: 'Sačuvaj',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Nije moguće usvojiti ${slug}`,
        uninstallFailed: slug => `Nije moguće deinstalirati ${slug}`,
        renameFailed: slug => `Nije moguće preimenovati ${slug}`,
        exportFailed: slug => `Nije moguće izvesti ${slug}`,
        noneAvailable: 'Trenutno nema dostupnih ljubimaca za uključivanje.'
      },
      embedsTitle: 'Inline ugradnje',
      embedsDesc:
        'Bogati pregledi se učitavaju sa trećih strana (YouTube, X, …). Pitanje prikazuje placeholder dok ne dozvolite svaki; Uvek ih učitava automatski; Isključeno zadržava obične veze.',
      embedsAsk: 'Pitaj',
      embedsAlways: 'Uvek',
      embedsOff: 'Isključeno',
      product: 'Proizvod',
      productDesc: 'Aktivnost alata prijateljska za čovek sa konzisnim sažecima.',
      technical: 'Tehnički',
      technicalDesc: 'Uključuje sirovne argumente/rezultate alata i detalje niskog nivoa.',
      themeTitle: 'Tema',
      themeDesc: 'Samo desktop palete. Izabrani režim se primenjuje na vrhu.',
      installTitle: 'Instaliraj iz VS Code',
      installDesc:
        'Nalepi ID ekstenzije sa Marketplace (npr. dracula-theme.theme-dracula) da biste konvertovali njegovu boju temu u desktop paletu.',
      installPlaceholder: 'izdavač.ekstenzija',
      installButton: 'Instaliraj',
      installing: 'Instalira se…',
      installError: 'Nije moguće instalirati tu temu.',
      removeTheme: 'Ukloni temu',
      importedBadge: 'Uvezeno',
      uiScaleDesc: (percent: number) =>
        `Skalira tekst i kontrole u celoj aplikaciji. Cmd/Ctrl sa +, - i 0 takođe radi. Trenutno: ${percent}%.`,
      embedsReset: (count: number) => `Resetuj ${count} odobrenih ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Sačuvano za profil ${profile} — svaki profil čuva svoju temu.`,
      installed: name => `Instalirano “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Неон зелена на црној — матрикс терминал',
        ember: 'Топла тамноцрвена и бронза — ковачки амбијент',
        midnight: 'Дубока плавољубичаста са хладним акцентима',
        mono: 'Чисти сиви тонови — минимално и фокусирано',
        openamer: 'Стаклени неутрални тонови са OpenAmer плавим акцентима',
        'openamer-2026': 'Неутралне сиве, скоро црне акције, пилуласти унос — стандард 2026.',
        slate: 'Cool sivo-plava — fokusirana tema za razvoj',
        'openamer-2027': 'Višeslojno papirno platno, tamno kao opsidijan, jedan plavi signal — standard za 2027.'
      },
      themeSearchPlaceholder: 'Pretražite svoje teme ili VS Code Marketplace…',
      themeMarketplaceTag: 'Sa VS Code Marketplace-a'
    },
    about: {
      versionUnavailable: 'Verzija nedostupna',
      updates: 'Ažuriranja',
      checkNow: 'Proveri sada',
      checking: 'Proverava se...',
      seeWhatsNew: 'Vidi šta je novo',
      updateNow: 'Ažuriraj sada',
      releaseNotes: 'Napomene izdanja',
      onLatest: 'Koristite najnoviju verziju.',
      installing: 'Trenutno se instalira ažuriranje.',
      cantUpdate: 'Ova verzija se ne može ažurirati iz same aplikacije.',
      cantReach: 'Nismo mogli da dođemo do servera za ažuriranje.',
      tapCheck: 'Pritisnite „Proveri sada” da proverite ažuriranja.',
      justNowSuffix: '· upravo sada',
      automaticUpdates: 'Automatska ažuriranja',
      automaticUpdatesDesc: 'OpenAmer automatski proverava ažuriranja u pozadini i obaveštava vas kada je spremno.',
      never: 'nikad',
      justNow: 'upravo sada',
      heading: 'OpenAmer десктоп',
      version: value => `Verzija ${value}`,
      updateReady: count => `Novo ažuriranje je spremno (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Poslednja provera ${age}`,
      branchCommit: (branch, commit) => `Grana ${branch} · Komit ${commit}`,
      minAgo: count => `pre ${count} min`,
      hoursAgo: count => `pre ${count} sati`,
      daysAgo: count => `pre ${count} dana`
    },
    config: {
      none: 'Nijedno',
      noneParen: '(nijedno)',
      builtinOnly: 'Samo ugrađeno',
      notSet: 'Nije postavljeno',
      commaSeparated: 'Vrednosti razdvojene zarezom',
      loading: 'Učitavanje OpenAmer konfiguracije...',
      emptyTitle: 'Nema ništa za konfigurisanje',
      emptyDesc: 'Ova sekcija nema podesivih postavki.',
      failedLoad: 'Neuspelo učitavanje postavki',
      autosaveFailed: 'Automatsko snimanje neuspešno',
      imported: 'Konfiguracija importovana',
      invalidJson: 'Neispravan JSON konfiguracije',
      keepAwakeTitle: 'Držati računar buđnim',
      keepAwakeDesc:
        'Sprečite ovaj sistem da ne spava tokom dugih ili noćnih pokretanja. Zaslon se i dalje može zatamniti.'
    },
    credentials: {
      pasteKey: 'Nalepi ključ',
      optional: 'Opcionalno',
      enterValueFirst: 'Prvo unesite vrednost.',
      couldNotSave: 'Nije moguće sačuvati kredencijal.',
      remove: 'Ukloni',
      getKey: 'Dobij ključ',
      pasteLabelKey: label => `Nalepi ${label} ključ`,
      saving: 'Čuvanje'
    },
    gateway: {
      modeTitle: 'Режим повезивања',
      localTitle: 'Локални пролаз',
      localDesc: 'Покрените приватни OpenAmer бекенд на localhost. Ово је подразумевани и ради ван мреже.',
      inheritTitle: 'Користи подразумевани пролаз',
      inheritDesc: 'Уклоните овај профил и користите подразумевану везу.',
      remoteTitle: 'Удаљени пролаз',
      remoteDesc: 'Повежите ову десктоп љуску са удаљеним OpenAmer бекендом.',
      remoteAuthHint:
        'Хостовани пролази користе OAuth или корисничко име и лозинку; самохостовани могу користити сесиони токен.',
      cloudDesc: 'Пријавите се једном у OpenAmer Cloud и изаберите агенте са свог рачуна — нема URL-а за лепљење.',
      cloudSignIn: 'Пријавите се у OpenAmer Cloud',
      cloudSignedIn: 'Пријављени у OpenAmer Cloud',
      cloudNeedsSignIn: 'Пријавите се у OpenAmer Cloud како бисте открили агенте на свом рачуну.',
      cloudSignedInDesc: 'Пријавили сте се. Изаберите агента испод; сесија се ажурира аутоматски.',
      cloudAgentsTitle: 'Ваши агенти',
      cloudOrgPickerTitle: 'Изаберите организацију',
      cloudOrgSelect: 'Изабери',
      cloudOrgChange: 'Промени орг',
      cloudLoadingAgents: 'Учитавање ваших агенти…',
      signOut: 'Odjava',
      authTitle: 'Autentifikacija',
      authSignedInPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavljeni ste; sesija se automatski osvežava.',
      authSignedInOauth: 'Ovaj gateway koristi OAuth. Prijavljeni ste; sesija se automatski osvežava.',
      authNeedsPassword:
        'Ovaj gateway koristi korisničko ime i lozinku. Prijavite se da autorizujete ovu desktop aplikaciju.',
      tokenTitle: 'Token sesije',
      tokenDesc: 'Token sesije koristan za REST i WebSocket pristup. Ostavite prazno da sačuvate sačuvani token.',
      savedToken: 'sačuvano',
      pasteSessionToken: 'Nalepi token sesije',
      testRemote: 'Testiraj udaljeni',
      saveForRestart: 'Sačuvaj za sledeći restart',
      saveAndReconnect: 'Sačuvaj i poveži se',
      diagnostics: 'Dijagnostika',
      diagnosticsDesc: 'Prikaži desktop.log u vašem menadžeru fajlova — korisno kada gateway ne može da pokrene.',
      openLogs: 'Otvori logove',
      incompleteTitle: 'Udaljeni gateway nepotpun',
      incompleteSignIn: 'Unesite udaljeni URL i prijavite se pre nego što pređete na udaljeni.',
      incompleteToken: 'Unesite udaljeni URL i token sesije pre nego što pređete na udaljeni.',
      incompleteSignInTest: 'Unesite udaljeni URL i prijavite se pre testiranja.',
      incompleteTokenTest: 'Unesite udaljeni URL i token sesije pre testiranja.',
      enterUrlFirst: 'Unesite udaljeni URL prvo.',
      restartingTitle: 'Povezivanje praga se restartira',
      savedTitle: 'Podešavanja praga sačuvana',
      restartingMessage:
        'OpenAmer Desktop će se ponovo povezati koristeći sačuvana podešavanja — ljuska ostaje otvorena.',
      savedMessage: 'Sačuvano za sledeći restart.',
      reachableTitle: 'Udaljeni prag je dostupan',
      signedOutTitle: 'Odjavljen',
      signedOutMessage: 'Očistio udaljenu sesiju praga.',
      failedLoad: 'Podešavanja praga nisu učitana',
      signInFailed: 'Neuspešna prijava',
      signOutFailed: 'Neuspešna odjava',
      testFailed: 'Test udaljenog praga neuspešan',
      applyFailed: 'Nije moguće primeniti podešavanja praga',
      saveFailed: 'Nije moguće sačuvati podešavanja praga',
      sshTitle: 'Poveži preko SSH',
      sshDesc:
        'OpenAmer se pokreće na udaljenom računaru preko SSH i tuneluje do ove aplikacije — ništa ne treba pokrenuti ili izložiti se. Potreban je radni SSH pristup sa ključem na domaćinu.',
      sshTrustHint: 'Prvi prikazani ključ domaćina je poveren i zakucan; kasnije promene ne uspevaju.',
      sshHostTitle: 'Domaćin',
      sshHostDesc: 'user@host, ili alias Hosta iz ~/.ssh/config.',
      sshHostPick: 'Odaberite domaćin…',
      loading: 'Učitavanje podešavanja gejtveja...',
      unavailableTitle: 'Podešavanja gejtveja nisu dostupna',
      unavailableDesc: 'Desktop IPC most ne izlaže podešavanja gejtveja.',
      title: 'Veza sa gejtvejom',
      envOverride: 'env nadjačavanje',
      intro:
        'OpenAmer Desktop podrazumevano pokreće sopstveni lokalni gejtvej. Koristi udaljeni gejtvej kada želiš da ova aplikacija kontroliše već pokrenuti OpenAmer backend na drugoj mašini ili iza pouzdanog proksija. Izaberi profil ispod da mu daš sopstveni udaljeni host.',
      appliesTo: 'Primenjuje se na',
      allProfiles: 'Svi profili',
      defaultConnection: 'Podrazumevana veza za svaki profil koji nema sopstveno nadjačavanje.',
      profileConnection: profile =>
        `Veza koja se koristi samo kada je “${profile}” aktivni profil. Izaberi Koristi podrazumevani gejtvej da ukloniš njegovo nadjačavanje.`,
      envOverrideTitle: 'Promenljive okruženja kontrolišu ovu desktop sesiju.',
      envOverrideDesc:
        'Ukloni OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN da bi se koristilo sačuvano podešavanje ispod.',
      cloudTitle: 'OpenAmer облак',
      cloudSignInTitle: 'OpenAmer облак',
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudNoAgents: {
        before: 'Na ovom nalogu nema agenata. Napravi jednog u ',
        linkText: 'OpenAmer portalu',
        after: ', pa osveži.'
      },
      cloudRefresh: 'Osveži',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezivanje…',
      cloudDiscoverFailed: 'Nije moguće učitati agente OpenAmer Cloud-a',
      cloudConnectFailed: 'Nije moguće povezati se sa tim agentom',
      cloudSignInFailed: 'Prijava na OpenAmer Cloud nije uspela',
      cloudSignedOutTitle: 'Odjavljeni ste sa OpenAmer Cloud-a',
      cloudSignedOutMessage: 'Sesija OpenAmer Cloud-a je očišćena.',
      cloudConnectedTitle: 'Povezano',
      cloudConnectedPill: 'Povezano',
      cloudConnectedTo: name => `Povezano sa ${name}.`,
      cloudAgentProvisioning: 'Pripremanje…',
      cloudStatusLabel: status => `Статус: ${status}`,
      remoteUrlTitle: 'Udaljeni URL',
      remoteUrlDesc: 'Osnovni URL za udaljeni dashboard backend. Prefiksi putanje su podržani, na primer /openamer.',
      probing: 'Proveravam kako se ovaj gejtvej autentifikuje…',
      probeError:
        'Još nije moguće doći do ovog gejtveja. Proveri URL — metod autentifikacije će se pojaviti kada odgovori.',
      signedIn: 'Prijavljeni',
      signIn: 'Prijavi se',
      signInWith: provider => `Prijavi se pomoću ${provider}`,
      authNeedsOauth: provider =>
        `Ovaj gejtvej koristi OAuth. Prijavi se pomoću ${provider} da autorizuješ ovu desktop aplikaciju.`,
      existingToken: value => `Postojeći token ${value}`,
      connectedTo: (baseUrl, version) => `Povezano sa ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Alias Host iz ~/.ssh/config, ili Custom da ga uneseš ručno.',
      sshHostCustom: 'Custom (unesi ručno)…',
      sshUserTitle: 'Korisnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ili tvoj trenutni korisnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Prazno = 22 ili port iz ~/.ssh/config.',
      sshKeyTitle: 'Datoteka identiteta',
      sshKeyDesc: 'Putanja privatnog ključa. Prazno = ssh-agent ili ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer putanja (opciono)',
      sshOpenAmerPathDesc: 'Puna putanja do udaljenog openamer binarnog fajla. Prazno = automatska detekcija.',
      sshOpenAmerPathPlaceholder: 'automatska detekcija',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži',
      sshButtonsHint: 'Čuvanje se primenjuje pri sledećem pokretanju. Poveži se ponovo sada.',
      sshReachable: (host, platform) => `Dostupno: ${host} (${platform}) — OpenAmer pronađen`,
      sshIncompleteHost: 'Unesi SSH host pre povezivanja.',
      sshErrUnreachable: 'Nije moguće doći do tog hosta preko SSH-a. Proveri host, port i mrežu.',
      sshErrAuth:
        'SSH autentifikacija nije uspela. Učitaj ključ u ssh-agent (ssh-add) ili postavi IdentityFile u ~/.ssh/config — OpenAmer pokreće ssh neinteraktivno.',
      sshErrHostKey:
        'Ključ hosta se PROMENIO od poslednjeg povezivanja. Proveri da je to očekivano, pa pokreni ssh-keygen -R <host> i poveži se ponovo.',
      sshErrNotInstalled:
        'OpenAmer nije instaliran na udaljenom hostu. Instaliraj ga tamo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ili postavi OpenAmer putanju.',
      sshErrPlatform:
        'Nepodržana udaljena platforma. OpenAmer Desktop SSH režim podržava Linux, macOS i Windows udaljene hostove.',
      sshErrTimeout: 'SSH veza je istekla. Host je možda nedostupan ili u sleep režimu.',
      sshErrUpdateRequired: 'Ažuriraj OpenAmer na udaljenom hostu pre povezivanja preko Desktop SSH-a.',
      sshErrUnknown: 'SSH veza nije uspela.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    envActions: {
      actionsFor: label => `Radnje za ${label}`,
      credentialActions: 'Radnje sa akreditivima',
      manageInKeys: 'Upravljaj u API ključevima',
      docs: 'Dokumentacija',
      hideValue: 'Sakrij vrednost',
      revealValue: 'Prikaži vrednost',
      replace: 'Zameni',
      set: 'Postavi',
      clear: 'Očisti'
    },
    keys: {
      loading: 'Učitavanje API ključeva i akreditiva...',
      failedLoad: 'API ključevi nisu mogli da se učitaju',
      empty: 'U ovoj kategoriji još ništa nije konfigurisano.'
    },
    mcp: {
      loading: 'Učitavanje MCP servera...',
      failedLoad: 'MCP konfiguracija nije mogla da se učita',
      nameRequiredTitle: 'Ime je obavezno',
      nameRequiredMessage: 'Daj ovom MCP serveru konfiguracioni ključ.',
      objectRequired: 'Konfiguracija servera mora biti JSON objekat',
      invalidJson: 'Nevažeći MCP JSON',
      saveFailed: 'Čuvanje nije uspelo',
      removeFailed: 'Uklanjanje nije uspelo',
      gatewayUnavailableTitle: 'Gejtvej nije dostupan',
      gatewayUnavailableMessage: 'Poveži gejtvej ponovo pre ponovnog učitavanja MCP-a.',
      reloadedTitle: 'MCP alati su ponovo učitani',
      reloadedMessage: 'Nove šeme alata se primenjuju na nove poteze.',
      reloadFailed: 'Ponovno učitavanje MCP-a nije uspelo',
      savedTitle: 'MCP server sačuvan',
      savedMessage: name => `${name} se primenjuje nakon ponovnog učitavanja MCP-a.`,
      newServer: 'Novi server',
      reload: 'Ponovo učitaj MCP',
      reloading: 'Ponovno učitavanje...',
      emptyTitle: 'Nema MCP servera',
      emptyDesc: 'Dodaj stdio ili HTTP server da izložiš MCP alate.',
      disabled: 'onemogućeno',
      editServer: 'Uredi server',
      name: 'Ime',
      serverJson: 'JSON servera',
      remove: 'Ukloni',
      saveServer: 'Sačuvaj server',
      test: 'Testiraj vezu',
      testing: 'Testiranje...',
      testOk: count => `Povezano — ${count} tool${count === 1 ? '' : 's'} dostupno`,
      testFailed: 'Veza nije uspela',
      enableServer: name => `Omogući ${name}`,
      disableServer: name => `Onemogući ${name}`,
      serverEnabled: name => `${name} omogućen — primenjuje se na nove sesije.`,
      serverDisabled: name => `${name} onemogućen — primenjuje se na nove sesije.`,
      toggleFailed: name => `Promena stanja za ${name} nije uspela`,
      tabServers: 'Serveri',
      tabCatalog: 'Katalog',
      catalogLoading: 'Učitavanje MCP kataloga...',
      catalogLoadFailed: 'MCP katalog nije mogao da se učita',
      catalogEmpty: 'Nema dostupnih stavki kataloga.',
      catalogInstalled: 'Instalirano',
      catalogEnabled: 'Omogućeno',
      catalogNeedsInstall: 'Potrebna izgradnja',
      catalogInstall: 'Instaliraj',
      catalogInstalling: 'Instaliranje...',
      catalogInstallStarted: name => `Instaliranje ${name}... primenjuje se na nove sesije kada se završi.`,
      catalogInstallFailed: name => `Instalacija ${name} nije uspela`,
      catalogEnvPrompt: name => `${name} zahteva akreditive`,
      catalogEnvRequired: 'Popuni obavezne vrednosti pre instalacije.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogućeno`,
      statusConnecting: 'Povezivanje…',
      statusNeedsAuth: 'Potrebna autentifikacija',
      statusError: 'Greška',
      statusOff: 'Isključeno',
      allServers: 'Svi serveri',
      authenticatedTitle: 'Autentifikovano',
      authenticatedMessage: (server, count) => `${server}: ${count} alata`,
      waitingForBrowser: 'Čekam pregledač…',
      authenticate: 'Autentifikuj',
      unsavedConnect: 'Nesačuvano — sačuvaj mcp.json da se povežeš.',
      enableTool: tool => `Omogući ${tool}`,
      disableTool: tool => `Onemogući ${tool}`,
      noOutput: 'Još nema izlaza.'
    },
    model: {
      loading: 'Učitavanje konfiguracije modela...',
      appliesDesc: 'Primenjuje se na nove sesije. Koristi birač modela u sastavljaču da zameniš aktivni čet u letu.',
      provider: 'Provajder',
      model: 'Модел',
      applying: 'Primenjivanje...',
      defaultsLabel: 'Podrazumevano',
      reasoning: 'Rezonovanje',
      reasoningOff: 'Isključeno',
      defaultsFailed: 'Čuvanje podrazumevanih modela nije uspelo',
      auxiliaryTitle: 'Pomoćni modeli',
      resetAllToMain: 'Vrati sve na glavni',
      auxiliaryDesc:
        'Pomoćni zadaci podrazumevano rade na glavnom modelu. Dodeli namenski model bilo kom zadatku da ga nadjačaš.',
      setToMain: 'Postavi na glavni',
      change: 'Promeni',
      autoUseMain: 'auto · koristi glavni model',
      providerDefault: '(podrazumevano provajdera)',
      fallbackAdd: 'Dodaj rezervu',
      fallbackEmpty: 'Nema rezervnih modela — podrazumevani model se koristi osim ako ne uspe.',
      notInCatalog: 'nije na listi modela ovog provajdera — pozivi mogu preći na rezervu.',
      tasks: {
        vision: {
          label: 'Vizija',
          hint: 'Analiza slika'
        },
        web_extract: {
          label: 'Web ekstrakcija',
          hint: 'Sažimanje stranica'
        },
        compression: {
          label: 'Kompresija',
          hint: 'Sažimanje konteksta'
        },
        skills_hub: {
          label: 'Hab veština',
          hint: 'Pretraga veština'
        },
        approval: {
          label: 'Odobravanje',
          hint: 'Pametno automatsko odobravanje'
        },
        mcp: {
          label: 'MCP',
          hint: 'Rutiranje MCP alata'
        },
        title_generation: {
          label: 'Generisanje naslova',
          hint: 'Naslovi sesija'
        },
        curator: {
          label: 'Kustos',
          hint: 'Pregled korišćenja veština'
        }
      },
      moaDesc:
        'Podesite imenovane presete koji se pojavljuju kao modeli u okviru provajdera Mixture of Agents. Agregator je aktivni model — on izvršava svaki korak petlje alata, a većina troška izvršavanja naplaćuje se njegovom provajderu.',
      staleAux: (count, names, provider) =>
        `${count} pomoćni zadatak${count === 1 ? '' : 's'} (${names}) i dalje se izvršava na ${provider}, a ne na vašem glavnom modelu.`,
      otherProviders: 'ostali provajderi',
      setDefault: 'Postavi kao podrazumevano',
      addPreset: 'Dodaj preset',
      addReference: 'Dodaj referentni model',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Poveži nalog',
      haveApiKey: 'Imaš API ključ umesto toga?',
      intro:
        'Prijavi se pretplatom — nema API ključa za kopiranje. OpenAmer obavlja prijavu u pregledaču umesto tebe, ovde u aplikaciji.',
      connected: 'Povezano',
      collapse: 'Skupi',
      connectAnother: 'Poveži drugog provajdera',
      otherProviders: 'Drugi provajderi',
      disconnect: 'Prekini vezu',
      disconnectInTerminal: 'Prekini vezu (pokreće komandu za uklanjanje u terminalu)',
      removeConfirm: provider => `Ukloniti ${provider}?`,
      removeExternalGeneric: provider => `${provider} se upravlja sopstvenim CLI-jem — ukloni ga tamo.`,
      removeKeyManaged: provider => `${provider} je konfigurisan iz API ključa. Ukloni ga u API ključevima.`,
      removeTerminalConfirm: (provider, command) =>
        `Prekinuti vezu sa ${provider}? Ovo pokreće "${command}" u terminalu da obriše akreditiv.`,
      removeTerminalRunning: provider => `Prekidam vezu sa ${provider} u terminalu…`,
      removedTitle: 'Nalog uklonjen',
      removedMessage: provider => `${provider} je uklonjen.`,
      failedRemove: provider => `Nije moguće ukloniti ${provider}`,
      noProviderKeys: 'Nema dostupnih API ključeva provajdera.',
      searchKeys: 'Pretraži provajdere…',
      noKeysMatch: 'Nijedan provajder ne odgovara pretrazi.',
      localEndpoint: {
        title: 'Lokalni / prilagođeni endpoint',
        description: 'Usmeri OpenAmer na bilo koji OpenAI-kompatibilan endpoint (Zyphra, vLLM, llama.cpp, Ollama itd).'
      },
      loading: 'Učitavanje provajdera...'
    },
    sessions: {
      loading: 'Učitavanje arhiviranih sesija…',
      archivedTitle: 'Arhivirane sesije',
      archivedIntro:
        'Arhivirani četovi su skriveni iz bočne trake ali zadržavaju sve poruke. Ctrl/⌘-klik na čet u bočnoj traci ga arhivira.',
      emptyArchivedTitle: 'Ništa nije arhivirano',
      emptyArchivedDesc: 'Arhiviraj čet da ga sakriješ ovde.',
      unarchive: 'Vrati iz arhive',
      deletePermanently: 'Obriši trajno',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Vraćeno',
      deleteConfirm: title => `Trajno obrisati "${title}"? Ovo se ne može poništiti.`,
      autoArchiveTitle: 'Automatski arhiviraj zastarele četove',
      autoArchiveDesc:
        'Automatski arhiviraj četove koje nisi dirao neko vreme. Zakačeni četovi se nikada ne arhiviraju i ništa se ne briše — arhivirani četovi se samo premeštaju ovde.',
      autoArchiveDaysLabel: 'Arhiviraj posle',
      autoArchiveDaysUnit: 'dana neaktivnosti',
      autoArchiveFailed: 'Nije moguće ažurirati automatsko arhiviranje',
      defaultDirTitle: 'Podrazumevani direktorijum projekta',
      defaultDirDesc:
        'Nove sesije počinju u ovom folderu osim ako izabereš drugi. Ostavi nepostavljeno da se koristi tvoj home direktorijum.',
      defaultDirUpdated:
        'Podrazumevani direktorijum projekta ažuriran — započni novi čet (Ctrl/⌘+N) da bi se primenilo',
      defaultsTo: label => `Podrazumevano: ${label}.`,
      change: 'Promeni',
      choose: 'Izaberi',
      clear: 'Očisti',
      notSet: 'Nije postavljeno',
      failedLoad: 'Nije moguće učitati arhivirane sesije',
      unarchiveFailed: 'Vraćanje iz arhive nije uspelo',
      deleteFailed: 'Brisanje nije uspelo',
      updateDirFailed: 'Nije moguće ažurirati podrazumevani direktorijum',
      clearDirFailed: 'Nije moguće očistiti podrazumevani direktorijum'
    },
    toolsets: {
      loadingConfig: 'Učitavanje konfiguracije',
      savedTitle: 'Akreditiv sačuvan',
      savedMessage: key => `${key} ažuriran.`,
      removedTitle: 'Akreditiv uklonjen',
      removedMessage: key => `${key} uklonjen.`,
      failedSave: key => `Čuvanje ${key} nije uspelo`,
      failedRemove: key => `Uklanjanje ${key} nije uspelo`,
      failedReveal: key => `Prikazivanje ${key} nije uspelo`,
      removeConfirm: key => `Ukloniti ${key} iz .env?`,
      set: 'Postavi',
      notSet: 'Nije postavljeno',
      selectedTitle: 'Provajder izabran',
      selectedMessage: provider => `${provider} je sada aktivan.`,
      failedSelect: provider => `Izbor ${provider} nije uspeo`,
      failedLoad: 'Konfiguracija alata nije mogla da se učita',
      noProviderOptions:
        'Ovaj skup alata nema opcije provajdera — uključi ga i radiće sa tvojim trenutnim podešavanjima.',
      noProviders: 'Trenutno nema dostupnih provajdera za ovaj skup alata.',
      ready: 'Spremno',
      needsSignIn: 'Potrebna prijava',
      needsSetup: 'Potrebno podešavanje',
      openamerIncluded: 'Uključeno u OpenAmer pretplatu — prijavi se na OpenAmer Portal da aktiviraš.',
      openamerAuthNeededTitle: 'Prijavi se na OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je sačuvan ali se neće aktivirati dok se ne prijaviš na OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavi se',
      openamerAuthDoneTitle: 'OpenAmer Portal povezan',
      openamerAuthDoneMessage: 'Tvoji pretplatnički backendovi su sada aktivni.',
      openamerAuthFailed: 'Prijava na OpenAmer Portal nije završena',
      noApiKeyRequired: 'API ključ nije potreban.',
      postSetupHint: step =>
        `Ovaj backend zahteva jednokratnu instalaciju (${step}). Pokreće se na ovoj mašini — može potrajati nekoliko minuta.`,
      postSetupInstalledHint: 'Instalirano. Ponovo pokreni podešavanje samo ako nešto ne radi.',
      postSetupRun: 'Pokreni podešavanje',
      postSetupRerun: 'Ponovo pokreni podešavanje',
      postSetupInstalled: 'Instalirano',
      postSetupRunning: 'Instaliranje…',
      postSetupStarting: 'Pokretanje…',
      postSetupCompleteTitle: 'Podešavanje završeno',
      postSetupCompleteMessage: step => `${step} instaliran.`,
      postSetupErrorTitle: 'Podešavanje završeno sa greškama',
      postSetupErrorMessage: step => `Proveri ${step} log.`,
      postSetupFailed: step => `Pokretanje podešavanja za ${step} nije uspelo`,
      webSearchActive: backend => `Pretraga: ${backend}`,
      webExtractActive: backend => `Ekstrakcija: ${backend}`,
      webCapabilityUnset: 'nije postavljeno',
      webUseForSearch: 'Koristi za pretragu',
      webUseForExtract: 'Koristi za ekstrakciju',
      webUsedForSearch: 'Backend za pretragu',
      webUsedForExtract: 'Backend za ekstrakciju',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada obrađuje web ${capability}.`,
      failedSelectCapability: provider => `Postavljanje ${provider} nije uspelo`,
      loadingModels: 'Učitavanje kataloga modela...',
      modelSectionTitle: 'Модел',
      modelCount: count => `${count} модел${count === 1 ? '' : 's'}`,
      modelInUse: 'U upotrebi',
      modelDefault: 'podrazumevano',
      modelInactiveHint: 'Prvo izaberi ovaj backend da promeniš njegov model.',
      modelSelectedTitle: 'Model izabran',
      modelSelectedMessage: model => `${model} se primenjuje na nove sesije.`,
      failedSelectModel: model => `Izbor ${model} nije uspeo`,
      terminalBackend: {
        sectionTitle: 'Backend za izvršavanje',
        loading: 'Proveravam backendove za izvršavanje…',
        failedLoad: 'Nije moguće učitati terminal backendove',
        ready: 'Spremno',
        needsSetup: 'Potrebno podešavanje',
        unavailable: 'Nedostupno',
        inUse: 'U upotrebi',
        selectedTitle: 'Backend izabran',
        selectedMessage: backend =>
          `Terminal komande se sada izvršavaju preko ${backend}. Primenjuje se na nove sesije.`,
        failedSelect: backend => `Izbor ${backend} nije uspeo`,
        needsSetupHint:
          'Možeš izabrati ovaj backend sada — komande će neuspešno završavati dok podešavanje ne bude završeno.'
      }
    },
    customEndpoints: {
      title: 'Прилагођене крајње тачке',
      delete: 'Избриши крајњу тачку',
      emptyTitle: 'Нема прилагођених крајњих тачака',
      emptyDesc: 'Додајте крајњу тачку компатибилну са OpenAI испод.',
      providerId: 'ID провајдера',
      endpointUrl: 'URL крајње тачке',
      defaultModel: 'Подразумевани модел',
      apiKey: 'API кључ',
      useForNewChats: 'Користи за нове ћаскања',
      discover: 'Откриј моделе',
      newEndpoint: 'Нова крајња тачка'
    },
    computerUse: {
      checking: 'Провера статуса коришћења рачунара…',
      installHint: 'Инсталирајте cua-driver позадински део испод да бисте управљали овим рачунаром.',
      screenRecording: 'Снимање екрана',
      driverHealth: 'Стање драјвера',
      ready: 'Коришћење рачунара је спремно. Затражите од агента да сними апликацију и кликне по њој.'
    },
    uninstall: {
      dangerZone: 'Опасна зона',
      confirm: 'Потврдите деинсталацију',
      action: 'Деинсталирај OpenAmer',
      guiTitle: 'Деинсталирај само GUI за ћаскање',
      guiDesc: 'Уклоните ову десктоп апликацију. OpenAmer агент, ваша конфигурација и четови остају.',
      guiConsequence: 'десктоп GUI за ћаскање (ова апликација и њени подаци)',
      liteTitle: 'Деинсталирај GUI + агента, сачувај моје податке',
      liteDesc:
        'Уклоните апликацију и OpenAmer агента, али сачувајте конфигурацију, четове и тајне за будућу поновну инсталацију.',
      liteConsequence: 'GUI за ћаскање и OpenAmer агент (конфигурација, четови и тајне се чувају)',
      fullTitle: 'Деинсталирај све',
      fullDesc:
        'Уклоните апликацију, агента и све корисничке податке – конфигурацију, четове, заказане задатке, тајне, дневнике.',
      fullConsequence: 'СВЕ – GUI за ћаскање, OpenAmer агент и сву вашу конфигурацију, четове, тајне и дневнике'
    },
    billingUi: {
      threshold: 'Праг',
      thresholdAria: 'Праг аутоматског допуњавања',
      reloadTo: 'Допуни до',
      reloadToAria: 'Износ допуне при аутоматском допуњавању',
      turnOffQuestion: 'Искључити аутоматско допуњавање?',
      turnOff: 'Искључи',
      disable: 'Онемогући',
      openVerification: 'Отвори страницу за верификацију',
      dismiss: 'Одбаци',
      waiting: 'Чекање верификационог линка…',
      verifyToContinue: 'Верификујте за наставак',
      openPortal: 'Отвори портал',
      currentPlan: 'Текући план',
      scheduled: 'Заказано',
      downgrade: 'Смањи план',
      backToBilling: 'Назад на наплату',
      plans: 'Планови',
      noPlans: 'Тренутно нема планова на које можете прећи.',
      tryAgain: 'Покушај поново'
    },
    memoryProvider: {
      loadFailed: error => `Није успело учитавање подешавања провајдера меморије: ${error}`,
      retry: 'Понови',
      loading: 'Учитавање подешавања провајдера меморије...',
      settingsTitle: label => `Подешавања за ${label}`,
      pillSet: label => `${label} је подешено`,
      pillUnset: label => `${label} није подешено`,
      fullConfig: 'Пуна конфигурација…'
    }
  },
  commandCenter: {
    back: 'Nazad',
    searchPlaceholder: 'Pretraži sesije, prikaze i radnje',
    goTo: 'Idi na',
    goToSession: 'Idi na sesiju',
    branches: 'Grane',
    commands: 'Komande',
    commandCenter: 'Centar komandi',
    appearance: 'Izgled',
    settings: 'Podešavanja',
    changeTheme: 'Promeni temu',
    changeColorMode: 'Promeni režim boje…',
    pets: {
      title: 'Ljubimci',
      placeholder: 'Pretraži ljubimce…',
      loading: 'Učitavanje galerije petdex…',
      error: 'Nije moguće pristupiti galeriji petdex.',
      staleBackend: 'Ponovo pokreni OpenAmer da bi koristio ljubimce — backend je nastao pre ove funkcije.',
      empty: 'Nema odgovarajućih ljubimaca.',
      turnOff: 'Isključi',
      turnOn: 'Uključi',
      installed: 'Instalirano',
      generatedTag: 'Generisano',
      adoptFailed: 'Nije moguće usvojiti tog ljubimca.',
      toggleFailed: 'Nije moguće uključiti ili isključiti ljubimca.',
      noneAvailable: 'Nema dostupnih ljubimaca — izaberite jednog ispod za instalaciju.'
    },
    generatePet: {
      title: 'Generiši ljubimca',
      placeholder: 'Opiši ljubimca za generisanje…',
      promptHint: 'Unesite opis, a zatim pritisnite Enter da biste nacrtali četiri varijante.',
      readyHint: 'Pritisnite Enter da biste iz opisa nacrtali četiri varijante.',
      generate: 'Generiši',
      generating: 'Generisanje…',
      retry: 'Pokušaj ponovo',
      hatch: 'Izlegaj',
      spawning: 'Stvaranje…',
      hatching: 'Izleganje ljubimca…',
      hatchingSub: 'Oživljavanje…',
      hatched: 'Izleglo se!',
      hatchComposing: 'Slaganje…',
      hatchSaving: 'Gotovo…',
      namePlaceholder: 'Imenujte ljubimca',
      staleBackend: 'Ažurirajte OpenAmer da biste generisali ljubimce.',
      hatchRow: (_state, done, total) => `Skiciranje kadra ${done} od ${total}…`,
      backgroundHint: 'Možeš da zatvoriš ovo — OpenAmer će te obavestiti kada završi.',
      slowProviderHint: 'Ovo može potrajati nekoliko minuta',
      remix: 'Remiks',
      remixConfirmTitle: 'Remiksovati ovaj izgled?',
      remixConfirmBody: 'Ovo generiše novi set skica koristeći ovu kao polaznu tačku. Može potrajati nekoliko minuta.',
      genericError: 'Generisanje nije uspelo — pokušaj ponovo ili izaberi predlog.',
      referenceImageTooLarge: 'Referentna slika je prevelika. Koristi sliku manju od 16 MB.',
      referenceImageInvalid: 'Nije moguće pročitati tu referentnu sliku. Probaj PNG, JPG, WebP ili GIF.',
      adopt: 'Usvoji',
      startOver: 'Počni iznova'
    },
    close: 'Zatvori komandni centar',
    paletteTitle: 'Paleta komandi',
    startInBranch: branch => `Nova konverzacija u ${branch}`,
    installTheme: {
      title: 'Instaliraj temu…',
      pageTitle: 'Instaliraj temu',
      placeholder: 'Pretraži VS Code Marketplace...',
      loading: 'Pretraživanje Marketplace-a...',
      error: 'Nije moguće doći do Marketplace-a.',
      empty: 'Nema odgovarajućih tema.',
      install: 'Instaliraj',
      installing: 'Instaliranje...',
      installed: 'Instalirano',
      installs: count => `${count} instalacija`
    },
    settingsFields: 'Polja podešavanja',
    mcpServers: 'MCP serveri',
    archivedChats: 'Arhivirani četovi',
    sections: {
      maintenance: 'Održavanje',
      sessions: 'Sesije',
      system: 'Sistem',
      usage: 'Korišćenje'
    },
    sectionDescriptions: {
      maintenance: 'Dijagnostika, rezervne kopije, kustos i podaci memorije',
      sessions: 'Pretraži i upravljaj sesijama',
      system: 'Status, logovi i sistemske radnje',
      usage: 'Tokeni, trošak i aktivnost veština kroz vreme'
    },
    nav: {
      newChat: {
        title: 'Nova sesija',
        detail: 'Započni novu sesiju'
      },
      settings: {
        title: 'Podešavanja',
        detail: 'Konfiguriši OpenAmer desktop'
      },
      skills: {
        title: 'Mogućnosti',
        detail: 'Veštine, alati i MCP serveri'
      },
      messaging: {
        title: 'Poruke',
        detail: 'Podesi Telegram, Slack, Discord i drugo'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Pregledaj generisane izlaze'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesija',
        detail: 'Pretraži, zakači i upravljaj sesijama'
      },
      system: {
        title: 'Panel sistema',
        detail: 'Status gejtveja, logovi, restart i ažuriranje'
      },
      usage: {
        title: 'Panel korišćenja',
        detail: 'Tokeni, trošak i aktivnost veština'
      }
    },
    providerNavigate: 'Navigacija',
    providerSessions: 'Sesije',
    refresh: 'Osveži',
    refreshing: 'Osvežavanje...',
    noResults: 'Nema odgovarajućih rezultata.',
    pinSession: 'Zakači sesiju',
    unpinSession: 'Otkači sesiju',
    exportSession: 'Izvezi sesiju',
    deleteSession: 'Obriši sesiju',
    noSessions: 'Još nema sesija.',
    gatewayRunning: 'Gejtvej za poruke radi',
    gatewayStopped: 'Gejtvej za poruke je zaustavljen',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne sesije ${count}`,
    restartGateway: 'Restartuj gejtvej',
    gatewayRestartFailed: 'Restart gejtveja nije uspeo.',
    updateOpenAmer: 'Ažuriraj OpenAmer',
    actionRunning: 'u toku',
    actionDone: 'završeno',
    actionFailed: 'neuspelo',
    actionStartedWaiting: 'Radnja pokrenuta, čekam status...',
    loadingStatus: 'Učitavanje statusa...',
    recentLogs: 'Nedavni logovi',
    noLogs: 'Logovi još nisu učitani.',
    days: count => `${count}д`,
    statSessions: 'Sesije',
    statApiCalls: 'API pozivi',
    statTokens: 'Tokeni ulaz/izlaz',
    statCost: 'Proc. trošak',
    actualCost: cost => `stvarno ${cost}`,
    loadingUsage: 'Učitavanje korišćenja...',
    noUsage: period => `Nema korišćenja u poslednjih ${period} dana.`,
    retry: 'Pokušaj ponovo',
    dailyTokens: 'Dnevni tokeni',
    input: 'ulaz',
    output: 'izlaz',
    noDailyActivity: 'Nema dnevne aktivnosti.',
    topModels: 'Najkorišćeniji modeli',
    noModelUsage: 'Još nema korišćenja modela.',
    topSkills: 'Najkorišćenije veštine',
    noSkillActivity: 'Još nema aktivnosti veština.',
    actions: count => `${count} radnji`,
    logFile: 'Log fajl',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filtriraj linije loga...',
    maintenance: {
      runOps: 'Dijagnostika',
      doctor: 'Pokreni doctor',
      doctorDesc: 'Provera zdravlja instalacije, konfiguracije i provajdera',
      securityAudit: 'Bezbednosna revizija',
      securityAuditDesc: 'Skeniraj konfiguraciju i veštine na rizična podešavanja',
      backup: 'Napravi rezervnu kopiju',
      backupDesc: 'Zipuj konfiguraciju, memorije, veštine i sesije',
      debugShare: 'Deljenje za debagovanje',
      debugShareDesc: 'Otpremi redigovan izveštaj i logove, dobij linkove za deljenje (automatski se briše za 6h)',
      debugShareRunning: 'Otpremanje izveštaja za debagovanje...',
      debugShareLinks: 'Linkovi za deljenje',
      debugShareFailed: 'Deljenje za debagovanje nije uspelo',
      copyLink: 'Kopiraj link',
      linkCopied: 'Link kopiran',
      curator: 'Kustos veština',
      curatorDesc: 'Pozadinski pregled koji arhivira zastarele veštine koje je kreirao agent',
      curatorPaused: 'Pauzirano',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Onemogućeno',
      curatorLastRun: when => `Poslednje pokretanje ${when}`,
      curatorNeverRan: 'Nikada nije pokrenuto',
      pause: 'Pauziraj',
      resume: 'Nastavi',
      runNow: 'Pokreni sada',
      memoryData: 'Podaci memorije',
      memoryDataDesc: 'Ugrađeni fajlovi memorije koji se ubacuju u svaku sesiju',
      memoryProvider: name => `Aktivni provajder: ${name}`,
      builtinMemory: 'ugrađeno',
      memoryFile: 'Memorija agenta (MEMORY.md)',
      userFile: 'Profil korisnika (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Resetuj memoriju',
      resetUser: 'Resetuj profil',
      resetAll: 'Resetuj oboje',
      resetConfirm: target => `Obrisati ${target}? Ovo se ne može poništiti.`,
      resetDone: files => `Obrisano ${files}.`,
      resetFailed: 'Resetovanje memorije nije uspelo',
      actionStarted: name => `${name} pokrenut — pratim log...`,
      actionFailed: name => `${name} nije uspeo da se pokrene`,
      running: 'Pokrenuto...',
      viewLog: 'Log radnji'
    }
  },
  cron: {
    blueprints: {
      scheduled: 'Nacrt zakazan',
      loading: 'Učitavanje nacrta...',
      failedLoad: 'Učitavanje nacrta nije uspelo',
      emptyTitle: 'Nema dostupnih nacrta',
      emptyDesc: 'Na ovom backendu nema dostupnih nacrta automatizacije.',
      tab: 'Šabloni',
      startFrom: 'Počni od',
      custom: 'Prilagođeno',
      subtitle: 'Gotove automatizacije',
      dialogDesc: 'Popuni detalje i zakaži ga.',
      scheduleIt: 'Zakaži',
      scheduling: 'Zakazivanje...'
    },
    close: 'Zatvori cron',
    title: 'Zakazani poslovi',
    search: 'Pretraži cron poslove...',
    loading: 'Učitavanje cron poslova...',
    states: {
      enabled: 'omogućen',
      scheduled: 'zakazan',
      running: 'pokrenut',
      paused: 'pauziran',
      disabled: 'onemogućen',
      error: 'greška',
      completed: 'završeno'
    },
    deliveryLabels: {
      local: 'Ovaj desktop',
      email: 'E-pošta',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Dnevno',
      weekdays: 'Radni dani',
      weekly: 'Nedeljno',
      monthly: 'Mesečno',
      hourly: 'Svakog sata',
      'every-15-minutes': 'Svakih 15 minuta',
      custom: 'Prilagođeno'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    scheduleHints: {
      daily: 'Svakog dana u 9:00',
      weekdays: 'Od ponedeljka do petka u 9:00',
      weekly: 'Svakog ponedeljka u 9:00',
      monthly: 'Prvog dana svakog meseca u 9:00',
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
    everyDayAt: time => `Svakog dana u ${time}`,
    weekdaysAt: time => `Radnim danima u ${time}`,
    everyDayOfWeekAt: (day, time) => `Svakog ${day} u ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mesečno ${dayOfMonth}. dana u ${time}`,
    topOfHour: 'Na početku svakog sata',
    everyHourAt: minute => `Svakog sata u :${minute}`,
    newCron: 'Novi cron',
    emptyDescNew:
      'Zakaži instrukciju da se pokreće po cron izrazu. OpenAmer će je pokrenuti i isporučiti rezultate na odredište koje izabereš.',
    emptyDescSearch: 'Probaj širi upit pretrage.',
    emptyTitleNew: 'Još nema zakazanih zadataka',
    emptyTitleSearch: 'Nema poklapanja',
    last: 'Poslednje:',
    next: 'Sledeće:',
    noRuns: 'Još nema pokretanja',
    manage: 'Upravljaj',
    showRuns: 'Prikaži pokretanja',
    hideRuns: 'Sakrij pokretanja',
    runHistory: 'Istorija pokretanja',
    actionsFor: title => `Radnje za ${title}`,
    actionsTitle: 'Radnje cron zadatka',
    resume: 'Nastavi cron',
    pause: 'Pauziraj cron',
    resumeTitle: 'Nastavi',
    pauseTitle: 'Pauziraj',
    triggerNow: 'Pokreni sada',
    edit: 'Uredi cron',
    deleteTitle: 'Obrisati cron zadatak?',
    deleteDescPrefix: 'Ovo će ukloniti ',
    deleteDescSuffix: ' trajno. Prestaće da se pokreće odmah.',
    deleting: 'Brisanje...',
    resumed: 'Cron nastavljen',
    paused: 'Cron pauziran',
    triggered: 'Cron pokrenut',
    deleted: 'Cron obrisan',
    created: 'Cron napravljen',
    updated: 'Cron ažuriran',
    failedLoad: 'Učitavanje cron zadataka nije uspelo',
    failedUpdate: 'Ažuriranje cron zadatka nije uspelo',
    failedTrigger: 'Pokretanje cron zadatka nije uspelo',
    failedDelete: 'Brisanje cron zadatka nije uspelo',
    failedSave: 'Čuvanje cron zadatka nije uspelo',
    editTitle: 'Uredi cron zadatak',
    createTitle: 'Novi cron zadatak',
    editDesc: 'Ažuriraj raspored, instrukciju ili odredište isporuke. Izmene se primenjuju pri sledećem pokretanju.',
    createDesc:
      'Zakaži instrukciju da se pokreće automatski. Koristi cron sintaksu ili prirodnu frazu kao "svakih 15 minuta".',
    nameLabel: 'Naziv',
    namePlaceholder: 'Jutarnji brifing',
    promptLabel: 'Instrukcija',
    promptPlaceholder: 'Sažmi moje nepročitane Slack niti i pošalji mi mejlom 5 najvažnijih...',
    frequencyLabel: 'Učestalost',
    deliverLabel: 'Isporuči na',
    deliverNeedsHomeChannel: 'prvo postavi matični kanal',
    modelLabel: 'Модел',
    modelDefault: 'Podrazumevano (globalni model)',
    customScheduleLabel: 'Prilagođeni raspored',
    customPlaceholder: '0 9 * * * ili radnim danima u 9',
    customHint: 'Cron izraz, ili fraze kao "svakog sata" ili "radnim danima u 9".',
    optional: 'Opciono',
    promptRequired: 'Instrukcija je obavezna.',
    promptScheduleRequired: 'Instrukcija i raspored su obavezni.',
    scheduleRequired: 'Raspored je obavezan.',
    scriptOnlyEditHint: 'Zadatak samo sa skriptom (bez AI instrukcije). ID zadatka:',
    saveChanges: 'Sačuvaj izmene',
    createAction: 'Napravi cron',
    tabs: {
      jobs: 'Zadaci',
      blueprints: 'Šabloni'
    },
    runOk: 'U redu',
    runFailed: 'Neuspešno'
  },
  artifacts: {
    search: 'Pretraži artefakte...',
    refresh: 'Osveži artefakte',
    refreshing: 'Osvežavanje artefakata',
    indexing: 'Indeksiranje nedavnih artefakata sesije',
    tabAll: 'Sve',
    tabImages: 'Slike',
    tabFiles: 'Datoteke',
    tabLinks: 'Linkovi',
    noArtifactsTitle: 'Nema pronađenih artefakata',
    noArtifactsDesc: 'Generisane slike i izlazne datoteke pojaviće se ovde kada ih sesije budu proizvele.',
    failedLoad: 'Učitavanje artefakata nije uspelo',
    openFailed: 'Otvaranje nije uspelo',
    itemsImage: 'slike',
    itemsLink: 'linkovi',
    itemsFile: 'datoteke',
    itemsGeneric: 'stavke',
    zero: '0',
    colTitleLink: 'Naslov linka',
    colTitleFile: 'Naziv',
    colTitleDefault: 'Naslov / naziv',
    colLocationLink: 'URL',
    colLocationFile: 'Putanja',
    colLocationDefault: 'Lokacija',
    colSession: 'Sesija',
    kindImage: 'slika',
    kindFile: 'datoteka',
    chat: 'Čet',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj putanju',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Idi na ${itemLabel} stranicu ${page}`,
    kindLink: 'веза'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesija',
      skills: 'Mogućnosti',
      messaging: 'Razmena poruka',
      artifacts: 'Artefakti'
    },
    searchAria: 'Pretraži sesije',
    row: {
      unpin: 'Otkači',
      copyId: 'Kopiraj ID',
      export: 'Izvezi',
      branchFrom: 'Grana',
      rename: 'Preimenuj',
      archive: 'Arhiviraj',
      newWindow: 'Novi prozor',
      hideTabBar: 'Sakrij traku kartica',
      openInNewTab: 'Otvori u novoj kartici',
      openInSplit: 'Otvori u podijeljenom',
      copyIdFailed: 'Nije moguće kopirati ID sesije',
      sessionActions: 'Akcije sesije',
      sessionRunning: 'Sesija se izvodi',
      needsInput: 'Potrebna je vaša reakcija',
      waitingForAnswer: 'Čekam vaš odgovor',
      finishedUnread: 'Završeno — nepročitano',
      backgroundRunning: 'Pozadinski zadatak se izvodi',
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje nije uspjelo',
      renameTitle: 'Preimenuj sesiju',
      renameDesc: 'Dajte ovom razgovoru pamtljiv naslov. Ostavite prazno da obrišete.',
      untitledPlaceholder: 'Sesija bez naslova',
      ageNow: 'sada',
      pin: 'Zakači',
      actionsFor: title => `Radnje za ${title}`,
      handoffOrigin: platform => `Preuzeto od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Čet ${id}`,
      ageDay: 'д',
      ageHour: 'ч',
      ageMin: 'мин'
    },
    dateDivider: {
      today: 'Ranije danas',
      yesterday: 'Juče',
      thisWeek: 'Ranije ovog nedelje',
      lastWeek: 'Prošlog nedelje',
      thisMonth: 'Ranije ovog meseca'
    },
    searchPlaceholder: 'Pretraži sesije…',
    clearSearch: 'Očisti pretragu',
    noMatch: query => `Nijedna sesija ne odgovara “${query}”.`,
    results: 'Rezultati',
    pinned: 'Zakačeno',
    sessions: 'Sesije',
    cronJobs: 'Cron zadaci',
    groupAriaGrouped: 'Prikaži sesije kao jednu listu',
    groupAriaUngrouped: 'Grupiši sesije po radnom prostoru',
    showProjects: 'Prikaži projekte',
    showSessions: 'Prikaži sesije',
    groupTitleGrouped: 'Razgrupiši sesije',
    groupTitleUngrouped: 'Grupiši po radnom prostoru',
    allPinned: 'Sve ovde je zakačeno. Otkači čet da bi se prikazao u nedavnim.',
    shiftClickHint: 'Shift-klik na čet da ga zakačiš',
    noWorkspace: 'Nema radnog prostora',
    noProject: 'Nema projekta',
    projectEmpty: 'Još nema sesija',
    noSessions: 'Još nema sesija',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Novi projekat',
      createTitle: 'Novi projekat',
      createDesc: 'Daj ime radnom prostoru i dodaj jedan ili više foldera.',
      renameTitle: 'Preimenuj projekat',
      addFolderTitle: 'Dodaj folder',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Folderi',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čemu je ovaj projekat? (čuva se u IDEA.md)',
      ideaGenerate: 'Generiši ideju',
      ideaGenerating: 'Generisanje…',
      ideaShuffle: 'Izmešaj šablone',
      noFolders: 'Još nema dodatih foldera.',
      addFolder: 'Dodaj folder',
      primaryBadge: 'primarni',
      removeFolder: 'Ukloni',
      create: 'Napravi',
      menu: 'Radnje projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Izgled',
      noColor: 'Bez boje',
      menuAddFolder: 'Dodaj folder',
      menuSetActive: 'Postavi kao aktivan',
      menuDelete: 'Obriši',
      reveal: 'Prikaži u folderu',
      copyPath: 'Kopiraj putanju',
      removeFromSidebar: 'Sakrij iz bočne trake',
      createFailed: 'Nije moguće napraviti projekat',
      staleBackend:
        'Ažuriraj OpenAmer backend da bi pravio projekte — tvoj backend je stariji od ove desktop aplikacije (Podešavanja → Ažuriranja → Backend).',
      deleteConfirm:
        'Ovo uklanja sačuvani projekat iz OpenAmer-a. Fajlovi, git repozitorijumi i worktrees ostaju netaknuti.',
      startWork: 'Novi worktree',
      newWorktreeTitle: 'Novi worktree',
      newWorktreeDesc: 'Daj ime grani za ovaj worktree.',
      branchPlaceholder: 'npr. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pretraži grane…',
      baseBranchNone: 'Nema pronađenih grana',
      startWorkFailed: 'Nije moguće napraviti worktree',
      convertBranch: 'Konvertuj granu…',
      convertBranchTitle: 'Konvertuj granu',
      convertBranchDesc: 'Otvori checkout-ovane grane, ili napravi worktree za slobodnu granu.',
      convertBranchPlaceholder: 'Pretraži grane…',
      convertBranchInstead: 'Konvertuj postojeću granu',
      branchOpenExisting: 'otvoreno',
      branchSwitchHome: 'prebaci home',
      branchCreateWorktree: 'novi worktree',
      branchesLoading: 'Učitavanje grana…',
      noBranches: 'Nema pronađenih grana',
      removeWorktree: 'Ukloni worktree',
      removeWorktreeFailed: 'Nije moguće ukloniti worktree (nesačuvane izmene?)',
      removeWorktreeConfirm:
        'Ukloni iz git-a (briše direktorijum worktree-a; grana ostaje), ili samo sakrij traku iz bočne trake i ostavi worktree na disku.',
      removeWorktreeDirty:
        'Ovaj worktree ima nesačuvane izmene. Ukloni ga nasilno (odbacuje te izmene), ili samo sakrij traku i zadrži ga na disku.',
      forceRemove: 'Ukloni nasilno',
      enter: label => `Otvori ${label}`,
      reorder: label => `Promeni redosled ${label}`,
      toggle: label => `Uključi ili isključi sesije ${label}`,
      back: 'Svi projekti'
    },
    newSessionIn: label => `Nova sesija u ${label}`,
    showMoreIn: (count, label) => `Prikaži još ${count} u ${label}`,
    loading: 'Učitavanje…',
    loadMore: 'Učitaj još',
    loadCount: step => `Učitaj još ${step}`
  },
  skills: {
    changesApplyNewSessions: 'Promene se primenjuju na nove sesije.',
    skillUpdated: 'Veština ažurirana',
    edit: 'Uredi',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Veština arhivirana',
    skillArchivedMessage: 'Može se vratiti putem openamer curator restore.',
    hub: {
      searchPlaceholder: 'Pretraži hub veština',
      search: 'Pretraži',
      searching: 'Pretražujem...',
      connectingHubs: 'Povezujem se na hubove veština...',
      connectedHubs: 'Povezani hubovi:',
      featured: 'Istaknute veštine',
      landingHint:
        'Pretražite hub da biste pregledali instalabilne veštine iz zvaničnog indeksa, GitHub-a i zajedničkih izvora.',
      noResults: 'Nije pronađena nijedna odgovarajuća veština u hubu.',
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Instaliram...',
      uninstall: 'Deinstaliraj',
      uninstalling: 'Deinstaliram...',
      updateAll: 'Ažuriraj instalirano',
      updating: 'Ažuriram...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Skeniram...',
      close: 'Zatvori',
      files: 'Datoteke',
      noReadme: 'Ova veština nema pregled SKILL.md.',
      trust: {
        builtin: 'ugrađeno',
        trusted: 'pouzdano',
        community: 'zajednica'
      },
      verdictSafe: 'Sigurno',
      verdictCaution: 'Upozorenje',
      verdictDangerous: 'Opasno',
      policyAllow: 'Instalacija dozvoljena',
      policyAsk: 'Pregled pre instalacije',
      policyBlock: 'Instalacija blokirana politikom',
      noFindings: 'Nema sigurnosnih nalaza.',
      updateStarted: 'Ažuriram instalirane veštine...',
      actionFailed: 'Akcija veštine nije uspela',
      actionLog: 'Dnevnik akcija',
      resultCount: (count, ms) =>
        `Rezultati: ${count} result${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isteklo vreme: ${sources}`,
      findings: count => `${count} налаз${count === 1 ? '' : 's'}`,
      installStarted: name => `Instaliranje ${name}...`,
      uninstallStarted: name => `Deinstaliranje ${name}...`,
      loadFailed: 'Hab veština nije mogao da se učita',
      previewFailed: 'Pregled veštine nije uspeo',
      scanFailed: 'Bezbednosno skeniranje nije uspelo',
      searchFailed: 'Pretraga haba nije uspela'
    },
    tabSkills: 'Veštine',
    tabToolsets: 'Alati',
    tabMcp: 'MCP',
    tabHub: 'Pregledaj hab',
    all: 'Sve',
    searchSkills: 'Pretraži veštine...',
    searchToolsets: 'Pretraži alate...',
    refresh: 'Osveži veštine',
    refreshing: 'Osvežavanje veština',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nema pronađenih veština',
    noSkillsDesc: 'Probaj širu pretragu ili drugu kategoriju.',
    noToolsetsTitle: 'Nema pronađenih skupova alata',
    noToolsetsDesc: 'Probaj širi upit pretrage.',
    noDescription: 'Nema opisa.',
    configured: 'Konfigurisano',
    needsKeys: 'Potrebni ključevi',
    visionModelHint:
      'Vizija koristi konfiguraciju pomoćnog modela — model sposoban za slike se bira tamo, ne po provajderu ovde.',
    visionModelLink: 'Izaberi model za viziju u Podešavanja → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} skupova alata omogućeno`,
    configureToolset: label => `Konfiguriši ${label}`,
    toggleToolset: label => `Uključi ili isključi skup alata ${label}`,
    skillsLoadFailed: 'Veštine nisu mogle da se učitaju',
    toolsetsRefreshFailed: 'Osvežavanje skupova alata nije uspelo',
    skillEnabled: 'Veština omogućena',
    skillDisabled: 'Veština onemogućena',
    toolsetEnabled: 'Skup alata omogućen',
    toolsetDisabled: 'Skup alata onemogućen',
    appliesToNewSessions: name => `${name} se primenjuje na nove sesije.`,
    failedToUpdate: name => `Ažuriranje ${name} nije uspelo`,
    sortMostUsed: 'Najkorišćenije',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najkorišćenije',
    sortLeastUsedAsc: '↑ Najmanje korišćeno',
    enableAll: 'Omogući sve',
    disableAll: 'Onemogući sve',
    disableUnused: 'Onemogući nekorišćeno',
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'item' : 'items'} za nove sesije.`,
    bulkNoChange: 'Nema šta da se promeni.',
    usageCount: count => `korišćeno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Ugrađeno',
      hub: 'Hab'
    },
    emptyNoneFound: noun => `Nema pronađenih ${noun}`,
    emptyNothingMatches: query => `Ništa ne odgovara “${query}”.`,
    emptyNoneAvailable: noun => `Nema dostupnih ${noun} još.`,
    tabPlugins: 'Dodaci',
    searchPlugins: 'Pretraži dodatke...',
    pluginsCount: n => `${n} додатака`,
    pluginsEmptyTitle: 'Nijedan dodatak nije pronađen',
    pluginsEmptyDesc:
      'Instalirajte jedan iz Git repozitorijuma iznad — dodaci agenta ostaju neaktivni dok se ne omoguće.',
    pluginsNoMatch: 'Nijedan dodatak ne odgovara pretrazi',
    pluginsLoadFailed: 'Nije bilo moguće učitati dodatke',
    pluginsInstall: 'Инсталирај',
    pluginsInstallOk: name => `Dodatak "${name}" je instaliran`,
    pluginsInstallFailed: 'Instalacija nije uspela',
    pluginsInstallPlaceholder: 'vlasnik/repo ili https://github.com/vlasnik/repo',
    pluginsRescan: 'Ponovi skeniranje',
    pluginsRescanFailed: 'Ponovljeno skeniranje nije uspelo',
    pluginsStatusDisabled: 'onemogućeno',
    pluginsStatusEnabled: 'omogućeno',
    pluginsSearchFailed: 'Pretraga GitHub-a nije uspela',
    pluginsDiscoverAction: query => `Pretraži GitHub za "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозиторијума са темом openamer-plugin за "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ništa na GitHub-u za "${query}" — pretraga pronalazi samo repozitorijume sa temom openamer-plugin, a neautentifikovana pretraga GitHub-a ima ograničenje brzine. Umesto toga, instalirajte tačan vlasnik/repo iznad.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Nije bilo moguće promeniti stanje dodatka'
  },
  composer: {
    message: 'Poruka',
    placeholderStarting: 'Pokretanje OpenAmer...',
    placeholderReconnecting: 'Ponovno povezivanje sa OpenAmer…',
    placeholderFollowUp: 'Pošalji nastavak',
    startVoice: 'Započni glasovnu konverzaciju',
    queueMessage: 'Stavi poruku u red',
    steer: 'Usmeravaj trenutni rad',
    stop: 'Zaustavi',
    send: 'Pošalji',
    wakingProfile: profile => `Budim ${profile}…`,
    newSessionPlaceholders: [
      'Šta gradimo?',
      'Daj OpenAmeru zadatak',
      'Šta ti je na umu?',
      'Opiši šta ti treba',
      'Čega da se prihvatimo?',
      'Pitaj bilo šta',
      'Počni sa ciljem'
    ],
    followUpPlaceholders: [
      'Pošalji nastavak',
      'Dodaj još konteksta',
      'Preciziraj zahtev',
      'Šta sledi?',
      'Nastavi tako',
      'Gurni dalje',
      'Prilagodi ili nastavi'
    ],
    speaking: 'Govorim',
    transcribing: 'Transkribujem',
    thinking: 'Razmišljam',
    muted: 'Isključen zvuk',
    listening: 'Slušam',
    muteMic: 'Isključi mikrofon',
    unmuteMic: 'Uključi mikrofon',
    stopListening: 'Prekini slušanje i pošalji',
    stopShort: 'Zaustavi',
    endConversation: 'Završi glasovnu konverzaciju',
    endShort: 'Završi',
    stopDictation: 'Zaustavi diktiranje',
    transcribingDictation: 'Transkribovanje diktata',
    voiceDictation: 'Glasovno diktiranje',
    speakReplies: 'Čitaj odgovore naglas',
    stopSpeakingReplies: 'Prekini čitanje odgovora naglas',
    lookupLoading: 'Tražim…',
    lookupNoMatches: 'Nema poklapanja.',
    lookupTry: 'Probaj',
    lookupOr: 'ili',
    commonCommands: 'Uobičajene komande',
    hotkeys: 'Prečice',
    helpFooter: 'otvara ceo panel · backspace zatvara',
    commandDescs: {
      '/help': 'puna lista komandi i prečica',
      '/clear': 'započni novu sesiju',
      '/resume': 'nastavi prethodnu sesiju',
      '/details': 'kontroliši nivo detalja transkripta',
      '/copy': 'kopiraj selekciju ili poslednju poruku asistenta',
      '/quit': 'izađi iz openamera'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciraj fajlove, foldere, URL-ove, git',
      'composer.slash': 'paleta slash komandi',
      'composer.help': 'ova brza pomoć (delete za zatvaranje)',
      'composer.sendNewline': 'pošalji · Shift+Enter za novi red',
      'composer.sendQueued': 'pošalji sledeći potez iz reda',
      'keybinds.openPanel': 'sve prečice na tastaturi',
      'composer.cancel': 'zatvori popover · otkaži pokretanje',
      'composer.history': 'kruži kroz popover / istoriju'
    },
    attachUrlTitle: 'Priloži URL',
    attachUrlDesc: 'OpenAmer će preuzeti stranicu i uključiti je kao kontekst za ovaj potez.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Uključi pun URL, npr. ',
    attach: 'Priloži',
    queued: count => `${count} u redu`,
    queuedPaused: count => `${count} u redu — pauzirano`,
    attachmentOnly: 'Potez samo sa prilogom',
    emptyTurn: 'Prazan potez',
    attachments: count => `${count} прилог${count === 1 ? '' : 's'}`,
    editingInComposer: 'Uređivanje u sastavljaču',
    editingQueuedInComposer: 'Uređivanje poteza iz reda u sastavljaču',
    queueEdit: 'Uredi',
    queueSendNext: 'Sledeće',
    queueSend: 'Pošalji',
    queueDelete: 'Obriši',
    queueResume: 'Nastavi',
    queueResumeTip: 'Pauzirano dugmetom Zaustavi — nastavi slanje poteza iz reda',
    queueStuckTitle: 'Poruka iz reda nije poslata',
    queueStuckBody: 'Potez iz reda je stalno neuspešno slat. Još je u redu — pokušaj ponovo da ga pošalješ.',
    previewUnavailable: 'Pregled nije dostupan',
    previewLabel: label => `Pregled ${label}`,
    couldNotPreview: label => `Nije moguće pregledati ${label}`,
    removeAttachment: label => `Ukloni ${label}`,
    dictating: 'Diktiram',
    preparingAudio: 'Priprema zvuka',
    speakingResponse: 'Izgovaram odgovor',
    readingAloud: 'Čitam naglas',
    themeSuggestions: 'Predlozi tema za desktop',
    noMatchingThemes: 'Nema odgovarajućih tema.',
    themeTryPre: 'Probaj ',
    themeTryPost: '.',
    attachLabel: 'Priloži',
    files: 'Fajlovi…',
    folder: 'Фасцикла…',
    images: 'Slike…',
    pasteImage: 'Nalepi sliku',
    url: 'URL…',
    promptSnippets: 'Isječci instrukcija…',
    tipPre: 'Savet: ukucaj ',
    tipPost: '  da referenciraš fajlove u redu.',
    snippetsTitle: 'Isječci instrukcija',
    snippetsDesc: 'Izaberi početnu instrukciju da je ubaciš u sastavljač.',
    dropFiles: 'Spusti fajlove da ih priložiš',
    dropSession: 'Spusti da povežeš ovaj čet',
    snippets: {
      codeReview: {
        label: 'Pregled koda',
        description: 'Pregledaj trenutnu izmenu na regresije, propuštene ivice i nedostajuće testove.',
        text: 'Molim te pregledaj ovo na bagove, regresije i nedostajuće testove.'
      },
      implementationPlan: {
        label: 'Plan implementacije',
        description: 'Skiciraj pristup pre diranja koda da diff ostane fokusiran.',
        text: 'Molim te napravi sažet plan implementacije pre menjanja koda.'
      },
      explainThis: {
        label: 'Objasni ovo',
        description: 'Prođi kroz to kako izabrani kod radi i linkuj ključne fajlove.',
        text: 'Molim te objasni kako ovo radi i uputi me na ključne fajlove.'
      }
    },
    promptLab: {
      title: 'Лабораторија промптова',
      description: 'Претражите, прегледајте по теми или сачувајте сопствене промптове.',
      searchPlaceholder: 'Пронађите промптове',
      saved: 'Сачувани промптови',
      savedEmpty: 'Још нема сачуваних промптова',
      topicsTitle: 'Теме',
      showLess: 'Прикажи мање',
      showMore: 'Прикажи више',
      filterAll: 'Све',
      filterCore: 'OpenAmer',
      filterOwn: 'Моји',
      empty: 'Нема одговарајућих промптова',
      emptyHint: 'Изаберите другу тему или обришите претрагу.',
      newPrompt: 'Нови промпт',
      newPromptTitle: 'Наслов',
      newPromptBody: 'Текст промпта са [местима за унос]',
      savePrompt: 'Сачувај промпт',
      cancelPrompt: 'Откажи',
      bookmark: 'Означи промпт',
      unsavePrompt: 'Уклони ознаку',
      removePrompt: 'Избриши промпт',
      suggestedByCore: 'Предложио OpenAmer',
      createdByYou: 'Креирали сте ви',
      insertHint: 'на промпт га убацује у састављач',
      topics: {
        analyze: 'Анализирај',
        ask: 'Питај',
        assist: 'Помози',
        followUp: 'Настави',
        code: 'Кодирај',
        create: 'Креирај',
        edit: 'Уреди',
        learn: 'Учи',
        optimize: 'Оптимизуј',
        personalize: 'Персонализуј',
        prepare: 'Припреми',
        troubleshoot: 'Отклони проблем'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Упореди АИ-потпомогнуту анализу са ручном анализом за [сврху]: предности, слепе тачке и која метода побеђује у ком случају.',
          title: 'Упореди АИ са ручном анализом'
        },
        'compare-options': {
          body: 'Наведи предности и недостатке [Опције А] и [Опције Б] за [пројекат] према истим критеријумима, затим препоручи једну с разлогом.',
          title: 'Одмери опције А и Б'
        },
        'compare-history': {
          body: 'Упореди како су се [пројекти или приступи] показали током [временског периода] и извуци лекције које још важе.',
          title: 'Упореди претходне резултате'
        },
        'summarize-differences': {
          body: 'Резимирај кључне разлике између [алат 1] и [алат 2] за [случај употребе] у табели: могућности, трошак, труд, ризик.',
          title: 'Резимирај разлике између алата'
        },
        'root-cause': {
          body: 'Анализирај [симптом] и одвоји основни узрок од нуспојаве. За сваку хипотезу наведи проверу која би је оповргла.',
          title: 'Одвоји узрок од симптома'
        },
        'measure-claim': {
          body: 'Моја тврдња је [тврдња]. Дефиниши тачно мерење које би је потврдило или оповргло, затим га спроведи и пријави број.',
          title: 'Претвори тврдњу у мерење'
        },
        'clarify-scope': {
          body: 'Пре него што примениш [задатак], постави ми пет питања чији би одговори највише променили дизајн.',
          title: 'Разјасни пре изградње'
        },
        'challenge-assumptions': {
          body: 'Navedi sve pretpostavke koje ovaj plan donosi u vezi sa [area]. Označi koje su proverene, a koje su nagađanja.',
          title: 'Otkrij skrivene pretpostavke'
        },
        'whats-missing': {
          body: 'Šta nedostaje da bi se [goal] mogao smatrati završenim? Posebno navedi nedostatke u dokazima, testovima, dokumentaciji i obradi grešaka.',
          title: 'Šta još nedostaje'
        },
        'decision-record': {
          body: 'Napiši kratak zapis odluke za [decision]: kontekst, razmatrane opcije, izbor, posledice i šta bi ga poništilo.',
          title: 'Napiši zapis odluke'
        },
        'second-opinion': {
          body: 'Djeluj kao skeptični recenzent [plan or code]. Gde bi se prvo slomilo i šta je najjeftinija zaštita od toga?',
          title: 'Traži drugo mišljenje'
        },
        'plan-my-day': {
          body: 'Poređaj otvorene poslove u ovom projektu po uticaju i izaberi tri stvari koje bih danas trebalo da uradim, sa razlogom za svaku.',
          title: 'Planiraj moj dan'
        },
        'summarize-thread': {
          body: 'Sažmi ovaj razgovor: donete odluke, otvorena pitanja i šta sledi. Drži se ispod 150 reči.',
          title: 'Sažmi ovu nit'
        },
        'draft-reply': {
          body: 'Napiši odgovor na [message] mojim glasom: kratko, činjenično, bez viška. Navedi jednu stvar koju mi još treba od njih.',
          title: 'Napiši odgovor'
        },
        checklist: {
          body: 'Pretvori [goal] u uređenu listu sa korakom provere za svaku stavku, da ništa ne može biti označeno kao završeno bez dokaza.',
          title: 'Pretvori ovo u listu'
        },
        'meeting-notes': {
          body: 'Pretvori ove beleške u stavke akcije sa vlasnikom i sledećim korakom, a zatim navedi šta je još neodlučeno.',
          title: 'Beleške u akcije'
        },
        'resume-work': {
          body: 'Pročitaj trenutno stanje ovog projekta i reci mi tačno gde smo stali, šta je provereno i koji je jedini sledeći korak.',
          title: 'Nastavi gde smo stali'
        },
        'find-open-todos': {
          body: 'Pretraži ovaj projekat za TODO, FIXME i nedovršene putanje koda, a zatim ih rangiraj po riziku ako se ostave.',
          title: 'Nađi otvorene krajeve'
        },
        'recap-session': {
          body: 'Sumiraj poslednju sesiju o [topic]: šta se promenilo na disku, šta je samo tvrđeno i šta još traži dokaz.',
          title: 'Sumiraj poslednju sesiju'
        },
        'catch-up-changes': {
          body: 'Pokaži mi šta se promenilo u ovom repozitorijumu od [date or commit] i razdvoji promene u ponašanju od refaktorisanja i formatiranja.',
          title: 'Uskladi se sa promenama'
        },
        'restore-context': {
          body: 'Obnovi moj kontekst za [task] iz repozitorijuma i beleški: šta radi, kako se testira i gde obično puca.',
          title: 'Obnovi moj kontekst'
        },
        'code-review': {
          body: 'Pregledaj trenutnu promenu u pogledu regresija, izostavljenih rubnih slučajeva i nedostajućih testova. Prijavi nalaze po ozbiljnosti, sa fajlom i linijom.',
          title: 'Pregled koda'
        },
        'implementation-plan': {
          body: 'Napiši kratak plan implementacije pre menjanja koda: fajlovi, redosled promena, rizici i kako se svaki korak verifikuje.',
          title: 'Plan implementacije'
        },
        'explain-this': {
          body: 'Objasni kako ovo radi i uputi me na ključne fajlove: ulazna tačka, tok podataka i neobičan deo.',
          title: 'Objasni ovaj kod'
        },
        'write-tests': {
          body: 'Napiši testove koji nedostaju za ovu promenu, uključujući jedan koji pada pre ispravke. Pokreni ih i prikaži izlaz.',
          title: 'Napiši nedostajuće testove'
        },
        'find-bug': {
          body: 'Pronaži zašto se [symptom] dešava. Formuliši jednu hipotezu u jednom trenutku, dokaži ili obori merenjem, i tek onda menjaj kod.',
          title: 'Pronaži grešku'
        },
        'tighten-diff': {
          body: 'Svedi ovu promenu na najmanji diff koji rešava problem. Navedi šta bi izostavio i zašto.',
          title: 'Drži diff malim'
        },
        'scaffold-feature': {
          body: 'Postavi [feature] od kraja do kraja: model podataka, ulazna tačka, testovi i dokumentacija. Navedi svaki fajl koji kreiraš.',
          title: 'Postavi funkciju'
        },
        'write-readme': {
          body: 'Napiši README za ovaj projekat: šta radi, kako se pokreće, kako se proverava da radi i poznata ograničenja.',
          title: 'Napiši README'
        },
        'api-endpoint': {
          body: 'Dodaj endpoint za [resource]: ruta, validacija, slučajevi greške i test po slučaju. Prati postojeće obrasce.',
          title: 'Dodaj endpoint'
        },
        'ui-component': {
          body: 'Izgradi [component] sa postojećim primitivima: stanja za učitavanje, prazno, grešku i puno, plus pristup tastaturom.',
          title: 'Izgradi UI komponentu'
        },
        'sample-data': {
          body: 'Generiši realistične probne podatke za [entity]: 20 redova koji izlažu rubne slučajeve koje UI mora podneti.',
          title: 'Generiši probne podatke'
        },
        'rename-across': {
          body: 'Преименуј [старо име] у [ново име] свуда где се користи, укључујући тестове, документацију и конфигурацију. Прикажи списак пре измена.',
          title: 'Преименуј широм кодне базе'
        },
        'extract-function': {
          body: 'Издвој [блок] у именовану функцију са тестом. Задржи исто понашање и објасни зашто је име добро.',
          title: 'Издвој функцију'
        },
        'migrate-api': {
          body: 'Пребаци [место позива] на [нови АПИ]. Наведи све разлике у понашању и покриј сваку тестом.',
          title: 'Пребаци на нови АПИ'
        },
        'update-deps': {
          body: 'Ажурирај [зависност] на најновију компатибилну верзију, покрени провере и пријави шта се покварило уз диф који је то поправио.',
          title: 'Ажурирај зависности'
        },
        'format-pass': {
          body: 'Покрени форматер за [путању] као одвојен комит да следећа права измена буде читка. Докажи да је диф само форматирање.',
          title: 'Само форматирање'
        },
        'tour-codebase': {
          body: 'Дај ми туру читања кроз ову кодну базу: пет датотека које објашњавају највећи део, у исправном редоследу, са по једном реченицом за сваку.',
          title: 'Тура кроз кодну базу'
        },
        'teach-concept': {
          body: 'Научи ме [концепт] почевши од онога што већ знам о [повезана ствар], са једним решеним примером и једном замком.',
          title: 'Научи ме концепт'
        },
        'trace-dataflow': {
          body: 'Прати [вредност] од места где улази у систем до места где се чува и приказује. Именуј сваки корак по датотеци и функцији.',
          title: 'Прати ток података'
        },
        'quiz-me': {
          body: 'Тестирај ме о [теми] са пет питања која постају све тежа, затим објасни она која промашим.',
          title: 'Тестирај ме'
        },
        'reading-list': {
          body: 'Дај ми кратак списак за читање о [теми]: прво примарни извори, за сваки на шта одговара, а на шта не.',
          title: 'Састави списак за читање'
        },
        'profile-hotpath': {
          body: 'Профилиши [путању или функцију] и именуј три највећа трошка са бројевима. Не мењај ништа док се мерење не понови.',
          title: 'Профилиши врућу путању'
        },
        'reduce-tokens': {
          body: 'Смањи трошак токена за [упит или захтев] на пола без губитка делова који мењају одговор. Прикажи пре и после.',
          title: 'Смањи трошак токена'
        },
        'cache-plan': {
          body: 'Дизајнирај кеш за [позив]: кључ, инвалидацију, ризик застарелости и тест који доказује да застарело читање не може да се догоди.',
          title: 'Dodaj keš'
        },
        'query-tuning': {
          body: 'Ubrzaj [query] i prikaži plan pre i posle. Ako se plan ne menja, reci to i prestani.',
          title: 'Podesi upit'
        },
        'bundle-size': {
          body: 'Objasni šta je uvećao [bundle] za [size] i ukloni to bez menjanja ponašanja. Dokaži razliku u veličini.',
          title: 'Smanji bundle'
        },
        'set-tone': {
          body: 'Od sada odgovaraj u [tone, e.g. blunt and short]. Kod i commit poruke ostavi na engleskom.',
          title: 'Postavi ton'
        },
        'set-format': {
          body: 'Prvo daj rezultat, zatim najviše tri potporne linije. Bez uvoda, bez rezimea na kraju.',
          title: 'Postavi format odgovora'
        },
        'define-boundaries': {
          body: 'Zapamti ova pravila za ovaj projekat: uvek [do this], nikad [do that]. Primenjuj ih bez ponovnog pitanja.',
          title: 'Definiši šta treba i šta ne treba'
        },
        'remember-context': {
          body: 'Sačuvaj ovo kao trajni kontekst: [fact]. Koristi ga u budućim sesijama bez pitanja.',
          title: 'Zapamti ovaj kontekst'
        },
        'explain-my-style': {
          body: 'Pročitaj moje poslednje poruke i opiši moj radni stil u pet tačaka, pa mi reci šta treba da promeniš da mu se prilagodiš.',
          title: 'Pročitaj moj stil'
        },
        'release-checklist': {
          body: 'Napiši kontrolnu listu za izdanje [version]: šta je verifikovano, šta se isporučuje, šta se najavljuje i šta je okidač za povratak.',
          title: 'Kontrolna lista izdanja'
        },
        'migration-plan': {
          body: 'Napiši plan migracije za [change]: redosled koraka, šta se bezbedno može pokrenuti dva puta i kako da verifikuješ svaku fazu.',
          title: 'Plan migracije'
        },
        'test-plan': {
          body: 'Napiši plan testiranja za [feature]: slučajevi koji su bitni, po jedan test za svaki i koji bi napisao prvi.',
          title: 'Plan testiranja'
        },
        'risk-register': {
          body: 'Navedi rizike od [plan] sa verovatnoćom, uticajem i najjeftinijim ranim signalom za svaki.',
          title: 'Registar rizika'
        },
        'rollback-plan': {
          body: 'Napiši plan povratka za [change]: tačni koraci nazad, koji podaci moraju da se sačuvaju i kako da dokažeš da je povratak uspeo.',
          title: 'Plan povratka'
        },
        'debug-repro': {
          body: 'Napravi najmanju reprodukciju greške [bug] i pokaži da pada. Nema ispravke dok reprodukcija ne bude pouzdana.',
          title: 'Napravi reprodukciju'
        },
        'read-stacktrace': {
          body: 'Pročitaj ovaj trag izvršavanja, imenuj prvi kadar koji pripada nama i reci u kakvom je stanju kod bio u tom trenutku.',
          title: 'Pročitaj trag izvršavanja'
        },
        'flaky-test': {
          body: 'Otkrij zašto je [test] nestabilan: da li je u pitanju vreme, deljeno stanje ili okruženje? Prijavi dokaze, a zatim ispravi uzrok.',
          title: 'Stabilizuj nestabilan test'
        },
        'env-diff': {
          body: 'Uporedi okruženje u kojem [thing] radi sa onim u kojem pada: verzije, putanje, promenljive okruženja, dozvole.',
          title: 'Uporedi okruženja'
        },
        'recover-state': {
          body: 'Ovo stanje je pokvareno: [symptom]. Odredi šta je još ispravno, napravi rezervnu kopiju, a zatim popravljaj jednim proverljivim korakom po korak.',
          title: 'Oporavi pokvareno stanje'
        }
      }
    }
  },
  onboarding: {
    defaultModel: 'Podrazumevani model',
    freeTier: 'Besplatan nivo',
    free: 'Besplatan',
    change: 'Promeni',
    startChatting: 'Počni',
    headerTitle: 'Hajde da te podesimo sa OpenAmer Agent-om',
    headerDesc: 'Poveži provajdera modela da počneš razgovor. Većina opcija zahteva jedan klik.',
    preparingInstall: 'OpenAmer završava instalaciju. To obično traje manje od minuta pri prvom pokretanju.',
    starting: 'Pokretanje OpenAmer-a…',
    lookingUpProviders: 'Traženje provajdera...',
    collapse: 'Skupi',
    otherProviders: 'Drugi provajderi',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Izabraću provajdera kasnije',
    recommended: 'Preporučeno',
    connected: 'Povezano',
    featuredPitch: 'Jedna pretplata, 300+ frontier modela — preporučeni način za rad OpenAmer-a',
    fireworksPitch: 'Direktan model API — frontier modeli hostovani na Fireworks-u',
    openRouterPitch: 'Jedan ključ, stotine modela — solidan podrazumevani izbor',
    apiKeyOptions: {
      fireworks: {
        short: 'direktan model API',
        description: 'Direktan pristup modelima hostovanim na Fireworks AI.'
      },
      openrouter: {
        short: 'jedan ključ, mnogo modela',
        description: 'Hostuje stotine modela iza jednog ključa. Dobar podrazumevani izbor za nove instalacije.'
      },
      openai: {
        short: 'modeli klase GPT',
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
        short: 'самостално хостовано',
        description:
          'Usmeri OpenAmer na lokalni ili self-hosted OpenAI-kompatibilan endpoint (vLLM, llama.cpp, Ollama itd).'
      }
    },
    backToSignIn: 'Nazad na prijavu',
    getKey: 'Nabavi ključ',
    replaceCurrent: 'Zameni trenutnu vrednost',
    pasteApiKey: 'Nalepi API ključ',
    localApiKeyPlaceholder: 'API ključ (opciono — samo ako tvoj endpoint zahteva)',
    couldNotSave: 'Nije moguće sačuvati akreditiv.',
    connecting: 'Povezivanje',
    update: 'Ažuriraj',
    flowSubtitles: {
      pkce: 'Otvara pregledač za prijavu, zatim nastavlja ovde',
      device_code: 'Otvara stranicu za verifikaciju u pregledaču — OpenAmer se povezuje automatski',
      external: 'Prijavi se jednom u svom terminalu, pa se vrati u čet'
    },
    startingSignIn: provider => `Započinjanje prijave za ${provider}...`,
    verifyingCode: provider => `Verifikacija koda sa ${provider}...`,
    connectedProvider: provider => `${provider} povezan`,
    connectedPicking: provider => `${provider} povezan. Biranje podrazumevanog modela...`,
    signInFailed: 'Prijava nije uspela. Pokušaj ponovo.',
    pickDifferentProvider: 'Izaberi drugog provajdera',
    signInWith: provider => `Prijavi se pomoću ${provider}`,
    openedBrowser: provider => `Otvorili smo ${provider} u tvom pregledaču.`,
    authorizeThere: 'Autorizuj OpenAmer tamo.',
    copyAuthCode: 'Kopiraj autorizacioni kod i nalepi ga ispod.',
    pasteAuthCode: 'Nalepi autorizacioni kod',
    reopenAuthPage: 'Ponovo otvori stranicu za autorizaciju',
    autoBrowser: provider =>
      `Otvorili smo ${provider} u tvom pregledaču. Autorizuj OpenAmer tamo i bićeš povezan automatski — ništa ne treba kopirati ni lepiti.`,
    reopenSignInPage: 'Ponovo otvori stranicu za prijavu',
    waitingAuthorize: 'Čekam da autorizuješ...',
    externalPending: provider =>
      `${provider} se prijavljuje kroz sopstveni CLI. Pokreni ovu komandu u terminalu, pa se vrati i izaberi "Prijavio sam se":`,
    signedIn: 'Prijavio sam se',
    deviceCodeOpened: provider => `Otvorili smo ${provider} u tvom pregledaču. Unesi ovaj kod tamo:`,
    reopenVerification: 'Ponovo otvori stranicu za verifikaciju',
    copy: 'Kopiraj',
    pro: 'Про',
    price: (input, output) => `${input} ulaz / ${output} izlaz po Mtok`,
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Promeni model',
    current: 'trenutni:',
    unknown: '(nepoznato)',
    search: 'Filtriraj dobavljače i modele...',
    noModels: 'Nema pronađenih modela.',
    addProvider: 'Dodaj dobavljača',
    loadFailed: 'Nije moguće učitati modele',
    noAuthenticatedProviders: 'Nema autentifikovanih dobavljača.',
    proNeedsSubscription: 'Pro modeli zahtevaju plaćenu OpenAmer pretplatu.',
    free: 'Besplatan',
    freeTier: 'Besplatan nivo',
    priceTitle: 'Cena ulaza/izlaza po milion tokena',
    wasPrice: 'bio je',
    pro: 'Про'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Pretraži modele',
    noAuthenticatedProviders: 'Nema autentifikovanih dobavljača.',
    addProvider: 'Dodaj dobavljača…'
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
      thinking: 'Razmišljam',
      fast: 'Brzo',
      effort: 'Napor',
      minimal: 'Minimalan',
      low: 'Nizak',
      medium: 'Srednji',
      high: 'Visoko',
      xhigh: 'Vrlo visoko',
      max: 'Maks',
      ultra: 'Ултра',
      updateFailed: 'Ažuriranje opcije modela nije uspelo',
      fastFailed: 'Ažuriranje brzog režima nije uspelo'
    },
    gatewayMenu: {
      gateway: 'Gejtvej',
      connected: 'Povezano',
      connecting: 'Povezivanje',
      offline: 'Офлајн',
      inferenceReady: 'Inferencija spremna',
      inferenceNotReady: 'Inferencija nije spremna',
      checkingInference: 'Proveravam inferenciju',
      disconnected: 'Prekinuta veza',
      openSystem: 'Otvori panel sistema',
      connection: label => `Veza: ${label}`,
      recentActivity: 'Nedavna aktivnost',
      viewAllLogs: 'Prikaži sve logove →',
      messagingPlatforms: 'Platforme za poruke'
    },
    approvalMode: {
      title: 'Režim odobravanja',
      ariaLabel: mode => `Režim odobravanja: ${mode}`,
      manual: 'Ručno',
      manualDescription: 'Pitaj pre radnji koje zahtevaju odobrenje',
      smart: 'Pametno',
      smartDescription: 'Automatski proceni radnje i pitaj kada treba',
      off: 'Isključeno',
      offDescription: 'Radi bez upita za odobrenje'
    },
    statusbar: {
      unknown: 'nepoznato',
      restart: 'рестартуј',
      update: 'ažuriranje',
      updateInProgress: 'Ažuriranje u toku',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} iza ${branch}`,
      desktopVersion: version => `OpenAmer десктоп в${version}`,
      backendVersion: version => `Бекенд v${version}`,
      clientLabel: version => `klijent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Udaljeno: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezano sa OpenAmer Cloud na ${host} · klikni za upravljanje`,
      connectionSshTooltip: host => `Povezano preko SSH sa ${host} · klikni za upravljanje`,
      connectionRemoteTooltip: host => `Povezano sa udaljenim backendom ${host} · klikni za upravljanje`,
      backendLabel: version => `бекенд v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `grana ${branch}`,
      closeCommandCenter: 'Zatvori komandni centar',
      openCommandCenter: 'Otvori komandni centar',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Sakrij terminal',
      gateway: 'Gejtvej',
      gatewayReady: 'spremno',
      gatewayNeedsSetup: 'potrebno podešavanje',
      gatewayChecking: 'proveravam',
      gatewayConnecting: 'povezivanje',
      gatewayOffline: 'офлајн',
      gatewayRestarting: 'restartovanje…',
      gatewayTitle: 'Status OpenAmer gejtveja za inferenciju',
      agents: 'Agenti',
      closeAgents: 'Zatvori agente',
      openAgents: 'Otvori agente',
      subagents: count => `${count} подагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} neuspelo`,
      running: count => `${count} u toku`,
      cron: 'Крон',
      openCron: 'Otvori cron zadatke',
      webhooks: 'Vebhukovi',
      openWebhooks: 'Otvori vebhuke',
      starmap: 'Graf memorije',
      openStarmap: 'Otvori graf memorije',
      turnRunning: 'U toku',
      currentTurnElapsed: 'Proteklo vreme trenutnog poteza',
      contextUsage: 'Korišćenje konteksta',
      contextUsagePanel: {
        categories: {
          conversation: 'Konverzacija',
          mcp: 'MCP',
          memory: 'Memorija',
          rules: 'Pravila',
          skills: 'Veštine',
          subagent_definitions: 'Definicije podagenata',
          system_prompt: 'Sistemska instrukcija',
          tool_definitions: 'Definicije alata'
        },
        empty: 'Još nema podataka o kontekstu',
        loading: 'Učitavanje razrade…',
        percentFull: percent => `${percent}% puno`,
        title: 'Korišćenje konteksta',
        tokenSummary: (used, max) => `${used} / ${max} tokena`
      },
      openContextUsage: 'Otvori razradu korišćenja konteksta',
      session: 'Sesija',
      runtimeSessionElapsed: 'Proteklo vreme sesije',
      yoloOn: 'YOLO uključen — automatski odobrava opasne komande. Klikni da isključiš. Shift+klik menja globalno.',
      yoloOff: 'YOLO isključen — klikni da automatski odobravaš opasne komande. Shift+klik menja globalno.',
      modelNone: 'nema',
      noModel: 'nema modela',
      switchModel: 'Promeni model',
      openModelPicker: 'Otvori birač modela',
      modelPinned: 'zakačio si ga; novi četovi koriste ovo umesto podrazumevanog iz Podešavanja',
      modelTitle: (provider, model) => `Модел · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktivno je softversko renderovanje — otkriven udaljeni displej (${reason}). GPU ubrzanje je isključeno da bi se sprečilo treperenje.`
  },
  starmap: {
    title: 'Graf memorije',
    subtitle: (nodes, clusters) => `${nodes} veština u ${clusters} kategorija`,
    close: 'Zatvori graf memorije',
    refresh: 'Osveži',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Korišćeno',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Nije moguće učitati graf memorije',
    loading: 'Učitavanje…',
    emptyTitle: 'Još ništa nije naučeno',
    emptyDesc: 'Kako OpenAmer gradi veštine i memorije za tvoj rad, one se pojavljuju ovde.',
    share: 'Podeli mapu',
    shareHint:
      'Kopiraj kod da podeliš ovu mapu, ili nalepi jedan da je učitaš. Sadrži samo raspored, ne tvoju memoriju ili tekst veština.',
    shareTitle: 'Uvoz / izvoz mape',
    sharePlaceholder: 'Nalepi kod mape…',
    copy: 'Kopiraj kod mape',
    copied: 'Kopirano!',
    importMap: 'Uvezi mapu',
    importBtn: 'Učitaj',
    importEmpty: 'Nalepi kod mape da je učitaš.',
    importSuccess: nodes => `Učitana mapa sa ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'uvezena mapa',
    resetToMine: 'Nazad na moju mapu'
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Stablo potomaka',
    subtitle: 'Aktivnost podagenata uživo za trenutni potez.',
    emptyTitle: 'Nema aktivnih podagenata',
    emptyDesc: 'Kada potez delegira rad, podređeni agenti ovde emituju svoj napredak.',
    running: 'Pokrenuto',
    failed: 'Neuspelo',
    done: 'Završeno',
    streaming: 'Strimovanje',
    files: 'Datoteke',
    moreFiles: count => `+${count} više datoteka`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} radnika`,
    workersActive: count => `${count} aktivno`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktivno`,
    failedCount: count => `${count} neuspelo`,
    toolsCount: count => `${count} alata`,
    filesCount: count => `${count} datoteka`,
    updatedAgo: age => `ažurirano ${age}`,
    ageNow: 'sada',
    ageSeconds: seconds => `pre ${seconds}s`,
    ageMinutes: minutes => `pre ${minutes}m`,
    ageHours: hours => `pre ${hours}h`,
    ageDays: days => `pre ${days}d`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  messaging: {
    search: 'Pretraži poruke...',
    loading: 'Učitavanje platformi za poruke...',
    loadFailed: 'Platforme za poruke nisu mogle da se učitaju',
    states: {
      connected: 'Povezano',
      connecting: 'Povezivanje',
      disabled: 'Onemogućeno',
      fatal: 'Greška',
      gateway_stopped: 'Gejtvej za poruke je zaustavljen',
      not_configured: 'Potrebno podešavanje',
      pending_restart: 'Potreban restart',
      retrying: 'Pokušavam ponovo',
      startup_failed: 'Pokretanje nije uspelo'
    },
    unknown: 'Nepoznato',
    hintPendingRestart: 'Restartuj gejtvej iz statusne trake da primeniš ovu izmenu.',
    hintGatewayStopped: 'Pokreni gejtvej iz statusne trake da se povežeš.',
    credentialsSet: 'Akreditivi postavljeni',
    needsSetup: 'Potrebno podešavanje',
    gatewayStopped: 'Gejtvej za poruke je zaustavljen',
    getCredentials: 'Preuzmi svoje akreditive',
    openSetupGuide: 'Otvori vodič za podešavanje',
    required: 'Obavezno',
    recommended: 'Preporučeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded: 'Ova platforma ovde ne zahteva token. Koristi vodič za podešavanje iznad, pa je uključi ispod.',
    enabled: 'Omogućeno',
    disabled: 'Onemogućeno',
    unsavedChanges: 'Nesačuvane izmene',
    saving: 'Čuvanje...',
    saveChanges: 'Sačuvaj izmene',
    saved: 'Sačuvano',
    replaceValue: 'Zameni trenutnu vrednost',
    openDocs: 'Otvori dokumentaciju',
    clearField: key => `Očisti ${key}`,
    enableAria: name => `Omogući ${name}`,
    disableAria: name => `Onemogući ${name}`,
    platformEnabled: name => `${name} omogućen`,
    platformDisabled: name => `${name} onemogućen`,
    restartToApply: 'Ova izmena stupa na snagu nakon restarta gejtveja.',
    setupSaved: name => `Podešavanje za ${name} sačuvano`,
    restartToReconnect: 'Novi akreditivi stupaju na snagu nakon restarta gejtveja.',
    keyCleared: key => `${key} očišćen`,
    setupUpdated: name => `Podešavanje za ${name} je ažurirano.`,
    failedUpdate: name => `Ažuriranje ${name} nije uspelo`,
    failedSave: name => `Čuvanje ${name} nije uspelo`,
    failedClear: key => `Čišćenje ${key} nije uspelo`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi bota sa @BotFather, pa nalepi token koji ti da.',
        placeholder: 'Nalepi Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozvoljeni Telegram korisnički ID-jevi',
        help: 'Preporučeno. Numerički ID-jevi razdvojeni zarezima iz @userinfobot. Bez ovoga svako može da piše tvom botu.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Potrebno samo na mrežama gde je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Napravi aplikaciju u Discord Developer Portal-u, dodaj bota, pa nalepi njegov token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozvoljeni Discord korisnički ID-jevi',
        help: 'Preporučeno. Discord korisnički ID-jevi razdvojeni zarezima.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil odgovora',
        help: 'first, all ili off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim Discord korisnicima',
        help: 'Samo za razvoj. Kada je true, svako može da piše botu bez liste dozvola.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID matičnog kanala',
        help: 'Kanal u koji bot šalje proaktivne poruke (cron izlaz, podsetnici).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Naziv matičnog kanala',
        help: 'Prikazno ime matičnog kanala u logovima i statusnom izlazu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dozvoli svim iMessage korisnicima',
        help: 'Kada je true, preskače BlueBubbles listu dozvola.'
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
        help: 'Podrazumevani kanal ili grupa za cron isporuku.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Naziv QQ matičnog kanala'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен Слак бота',
        help: 'Koristi bot token iz OAuth & Permissions nakon instalacije Slack aplikacije.',
        placeholder: 'Nalepi Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен Слак апликације',
        help: 'Koristi token na nivou aplikacije koji zahteva Socket Mode.',
        placeholder: 'Nalepi Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dozvoljeni Slack korisnički ID-jevi',
        help: 'Preporučeno. Slack korisnički ID-jevi razdvojeni zarezima.'
      },
      MATTERMOST_URL: {
        label: 'URL servera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozvoljeni korisnički ID-jevi',
        help: 'Preporučeno. Mattermost korisnički ID-jevi razdvojeni zarezima.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeservera',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Pristupni token'
      },
      MATRIX_USER_ID: {
        label: 'ID bot korisnika',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozvoljeni Matrix korisnički ID-jevi',
        help: 'Preporučeno. Korisnički ID-jevi razdvojeni zarezima u formatu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL Signal mosta',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL aktivnog signal-cli REST mosta.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Broj telefona',
        help: 'Broj registrovan na tvom signal-cli mostu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoljeni Signal korisnici',
        help: 'Preporučeno. Signal identifikatori razdvojeni zarezima.'
      },
      WHATSAPP_ENABLED: {
        label: 'Omogući WhatsApp most',
        help: 'Postavlja se automatski prekidačem ispod. Ne diraj ako nisi siguran da ti treba.'
      },
      WHATSAPP_MODE: {
        label: 'Režim mosta'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoljeni WhatsApp korisnici',
        help: 'Preporučeno. Brojevi telefona ili WhatsApp ID-jevi razdvojeni zarezima.'
      }
    },
    platformIntro: {}
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} u pozadini`,
    subagents: count => `${count} Подагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Zadaci ${done}/${total}`,
    running: 'U toku',
    stop: 'Zaustavi',
    dismiss: 'Zatvori',
    exit: code => `izlaz ${code}`,
    coding: {
      title: 'Radno stablo',
      noBranch: 'Nema grane',
      detached: 'odvojeno',
      clean: 'Čisto',
      changed: count => `${count} izmenjeno`,
      ahead: count => `${count} napred`,
      behind: count => `${count} nazad`,
      review: 'Pregled',
      close: 'Zatvori',
      openChanges: 'Otvori izmene',
      openFile: 'Otvori fajl',
      stage: 'Dodaj u stage',
      unstage: 'Ukloni iz stage-a',
      stageAll: 'Dodaj sve u stage',
      viewAsTree: 'Prikaži kao stablo',
      viewAsList: 'Prikaži kao listu',
      revert: 'Vrati',
      revertAll: 'Vrati sve',
      revertConfirm: 'Odbaciti izmene u ovom fajlu i vratiti ga u komitovano stanje? Ovo se ne može poništiti.',
      revertAllConfirm: 'Odbaciti sve izmene i vratiti fajlove u komitovano stanje? Ovo se ne može poništiti.',
      staged: 'U stage-u',
      noChanges: 'Nema izmena',
      notRepo: 'Nije git repozitorijum',
      noDiff: 'Nema diff-a za prikaz',
      scopeUncommitted: 'Nekomitovano',
      scopeBranch: 'Grana',
      scopeLastTurn: 'Poslednji potez',
      commit: 'Komit',
      commitAndPush: 'Komit i push',
      commitPlaceholder: 'Poruka (⌘↵ za komit)',
      generateCommitMessage: 'Generiši poruku komita',
      stopGenerating: 'Zaustavi generisanje',
      createPr: 'Napravi PR',
      openPr: 'Otvori PR',
      ghMissing: 'Instaliraj GitHub CLI (gh) i prijavi se da bi otvarao PR-ove',
      agentShip: 'Zamoli OpenAmer da otvori PR',
      agentShipPrompt:
        'Pregledaj trenutne izmene, komituj ih sa jasnom conventional-commit porukom, pushuj granu i otvori pull request.',
      newBranch: 'Nova grana',
      branchOffFrom: base => `Nova grana od ${base}`,
      switchTo: branch => `Pređi na ${branch}`,
      switchFailed: branch => `Nije moguće preći na ${branch}`,
      worktrees: 'Радна стабла'
    }
  },
  updates: {
    stages: {
      idle: 'Priprema…',
      prepare: 'Priprema…',
      fetch: 'Preuzimanje…',
      pull: 'Skoro gotovo…',
      pydeps: 'Završavanje…',
      update: 'Ažuriranje OpenAmer-a…',
      rebuild: 'Ponovna izgradnja desktop aplikacije…',
      restart: 'Restartovanje OpenAmer-a…',
      done: 'Ažuriranje završeno',
      manual: 'Ažuriraj iz svog terminala',
      guiSkew: 'Ažuriraj desktop aplikaciju',
      error: 'Ažuriranje pauzirano'
    },
    checking: 'Traženje ažuriranja…',
    checkFailedTitle: 'Provera ažuriranja nije uspela',
    tryAgain: 'Pokušaj ponovo',
    notAvailableTitle: 'Ažuriranje nije dostupno',
    unsupportedMessage: 'Ova verzija OpenAmer-a ne može da se ažurira iz same aplikacije.',
    connectionRetry: 'Proveri vezu i pokušaj ponovo.',
    latestBody: 'Koristiš najnoviju verziju.',
    latestBodyBackend: 'Backend koristi najnoviju verziju.',
    allSetTitle: 'Sve je spremno',
    availableTitle: 'Dostupno je novo ažuriranje',
    availableBody: 'Nova verzija OpenAmer-a je spremna za instalaciju.',
    availableTitleBackend: 'Dostupno je ažuriranje backenda',
    availableBodyBackend: 'Novija verzija povezanog OpenAmer backenda je spremna za instalaciju.',
    availableBodyNoChangelog: 'Novija verzija je spremna. Napomene o izdanju nisu dostupne za ovaj tip instalacije.',
    updateNow: 'Ažuriraj sada',
    maybeLater: 'Možda kasnije',
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} dodatno uključeno.`,
    manualTitle: 'Ažuriraj iz svog terminala',
    manualBody:
      'Instalirao si OpenAmer iz komandne linije, pa se ažuriranja pokreću i tamo. Nalepi ovo u svoj terminal:',
    manualPickedUp: 'OpenAmer će preuzeti novu verziju pri sledećem pokretanju.',
    guiSkewTitle: 'Ažuriraj desktop aplikaciju',
    guiSkewBody:
      'Backend je ažuriran, ali paket ove desktop aplikacije nije promenjen. Ažuriraj ili ponovo instaliraj OpenAmer desktop aplikaciju (tvoj AppImage / .deb / .rpm) da bi se poklopili.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Gotovo',
    applyingBody:
      'OpenAmer ažurirač preuzima u svom prozoru i automatski ponovo otvara OpenAmer kada završi. Molim te ne otvaraj OpenAmer sam dok se ažurira.',
    applyingBodyBackend:
      'Udaljeni backend primenjuje ažuriranje i biće restartovan. OpenAmer se automatski ponovo povezuje kada se vrati.',
    applyingClose: 'Ovaj prozor će se zatvoriti dok ažuriranje traje, a zatim će se OpenAmer sam ponovo otvoriti.',
    errorTitle: 'Ažuriranje nije završeno',
    errorBody: 'Bez brige — ništa nije izgubljeno. Možeš pokušati ponovo sada.',
    notNow: 'Ne sada',
    applyStatus: {
      preparing: 'Ažuriranje backenda…',
      pulling: 'Backend se ažurira…',
      restarting: 'Backend se restartuje da učita ažuriranje…',
      notAvailable: 'Ažuriranje nije dostupno za ovaj backend.',
      failed: 'Ažuriranje backenda nije uspelo.',
      noReturn: 'Backend se nije vratio online. Ažuriranje možda nije završeno — proveri host backenda.'
    },
    appErrors: {
      updateLocked:
        'Ažuriranje prekinuto: drugi OpenAmer prozor ili terminal koji pokreće openamer drži ovu instalaciju otvorenom. Zatvori ga i pokušaj ponovo.',
      updateFailed: 'Ažuriranje nije završeno. Bez brige — ništa nije izgubljeno. Možeš pokušati ponovo sada.'
    }
  },
  install: {
    stageStates: {
      pending: 'Na čekanju',
      running: 'Instaliranje',
      succeeded: 'Gotovo',
      skipped: 'Preskočeno',
      failed: 'Neuspelo'
    },
    oneTimeTitle: 'OpenAmer zahteva jednokratnu instalaciju',
    unsupportedDesc: platform =>
      `Automatska instalacija pri prvom pokretanju još nije dostupna na ${platform}. Otvori terminal i pokreni komandu ispod, pa ponovo pokreni ovu aplikaciju. Sledeća pokretanja preskočiće ovaj korak.`,
    installCommand: 'Komanda za instalaciju',
    copyCommand: 'Kopiraj komandu',
    viewDocs: 'Prikaži dokumentaciju za instalaciju',
    installTo: 'Instaliraće se u',
    retryAfterRun: 'Pokrenuo sam je -- pokušaj ponovo',
    setupChoiceTitle: 'Podesi OpenAmer Desktop',
    setupChoiceDesc:
      'Poveži ovu aplikaciju sa OpenAmer gejtvejom koji već koristiš, ili instaliraj OpenAmer lokalno na ovom računaru.',
    connectExistingTitle: 'Poveži se sa postojećim OpenAmer-om',
    connectExistingShort: 'Poveži postojeći',
    connectExistingDesc:
      'Koristi udaljeni backend sa session tokenom ili prijavom u pregledaču. Lokalna instalacija neće startovati.',
    installLocalTitle: 'Instaliraj OpenAmer lokalno',
    installLocalDesc: 'Preuzmi OpenAmer, napravi njegovo Python okruženje i pokreni backend na ovom računaru.',
    localStartUnavailable: 'Lokalna instalacija nije mogla da počne. Restartuj OpenAmer Desktop i pokušaj ponovo.',
    remoteSetupTitle: 'Poveži se sa postojećim OpenAmer-om',
    remoteSetupDesc:
      'Unesi URL svog gejtveja. OpenAmer Desktop će otkriti da li je potreban token ili prijava u pregledaču.',
    remoteUrlTitle: 'URL gejtveja',
    remoteUrlDesc: 'Koristi osnovni URL OpenAmer gejtveja, uključujući https:// kada je udaljen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Otkrivanje autentifikacije gejtveja...',
    probeError: 'Nije moguće doći do tog OpenAmer gejtveja.',
    identityProvider: 'tvoj provajder identiteta',
    authTitle: 'Autentifikacija',
    authNeedsOauth: provider => `Prijavi se pomoću ${provider} pre testiranja ovog gejtveja.`,
    authSignedIn: 'Prijava u pregledaču završena.',
    connected: 'Povezano',
    signIn: 'Prijavi se',
    signInWith: provider => `Prijavi se pomoću ${provider}`,
    enterUrlFirst: 'Prvo unesi URL gejtveja.',
    signInIncomplete: 'Prozor za prijavu se zatvorio pre nego što je autentifikacija završena.',
    tokenTitle: 'Токен сесије',
    tokenDesc: 'Nalepi session token iz .env fajla udaljenog gejtveja.',
    pasteSessionToken: 'Nalepi session token',
    incompleteSignInTest: 'Prijavi se pre testiranja ovog gejtveja zaštićenog OAuth-om.',
    incompleteTokenTest: 'Unesi session token pre testiranja ovog gejtveja.',
    testConnection: 'Testiraj vezu',
    testSucceeded: (baseUrl, version) => `Povezano sa ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Primeni i poveži se ponovo',
    backToSetup: 'Nazad',
    failedTitle: 'Instalacija nije uspela',
    settingUpTitle: 'Podešavanje OpenAmer Agent-a',
    finishingTitle: 'Završavanje',
    failedDesc:
      'Jedan od koraka instalacije nije uspeo. Na Windowsu se to može desiti ako je pokrenuta druga OpenAmer CLI ili desktop instanca. Zaustavi sve pokrenute OpenAmer instance, pa pokušaj ponovo. Proveri detalje ispod ili desktop log za pun transkript.',
    activeDesc:
      'Ovo je jednokratno podešavanje. OpenAmer instalater preuzima zavisnosti i konfiguriše tvoj računar. Sledeća pokretanja preskočiće ovaj korak.',
    progress: (completed, total) => `${completed} od ${total} koraka završeno`,
    currentStage: stage => `  -- sada: ${stage}`,
    fetchingManifest: 'Preuzimanje manifesta instalatera...',
    error: 'Greška',
    hideOutput: 'Sakrij izlaz instalatera',
    showOutput: 'Prikaži izlaz instalatera',
    lines: count => `${count} ред${count === 1 ? '' : 's'}`,
    noOutput: 'Još nema izlaza.',
    cancelling: 'Otkazivanje...',
    cancelInstall: 'Otkaži instalaciju',
    transcriptSaved: 'Pun transkript sačuvan u',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izlaz',
    reloadRetry: 'Učitaj ponovo i pokušaj'
  },
  rightSidebar: {
    aria: 'Desna bočna traka',
    panelsAria: 'Paneli desne bočne trake',
    files: 'Fajl sistem',
    terminal: 'Терминал',
    noFolderSelected: 'Nije izabran folder',
    changeCwdTitle: 'Promeni radni direktorijum',
    remotePickerTitle: 'Izaberi udaljeni folder',
    remotePickerDescription: 'Pregledaj foldere na povezanom backendu.',
    remotePickerSelect: 'Izaberi folder',
    folderTip: cwd => `${cwd} — klikni da promeniš folder`,
    openFolder: 'Otvori folder',
    refreshTree: 'Osveži stablo',
    collapseAll: 'Skupi sve foldere',
    previewUnavailable: 'Pregled nije dostupan',
    couldNotPreview: path => `Nije moguće pregledati ${path}`,
    noProjectTitle: 'Nema projekta',
    noProjectBody: 'Otvori projekat da pregledaš njegove fajlove i izmene.',
    noProjectOpen: 'Nijedan projekat nije otvoren',
    noDiffs: 'Nema diff-ova',
    unreadableTitle: 'Nečitljivo',
    unreadableBody: error => `Nije moguće pročitati ovaj folder (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ovaj folder je prazan.',
    treeErrorTitle: 'Greška stabla',
    treeErrorBody: 'Stablo fajlova je naišlo na grešku pri prikazu ovog foldera.',
    tryAgain: 'Pokušaj ponovo',
    loadingTree: 'Učitavanje stabla fajlova',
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
    closeToRight: 'Zatvori sa desne strane',
    closeAll: 'Zatvori sve',
    closePane: 'Zatvori panel pregleda',
    loading: 'Učitavanje pregleda',
    unavailable: 'Pregled nije dostupan',
    opening: 'Otvaranje...',
    hide: 'Sakrij',
    openPreview: 'Otvori pregled',
    openInBrowser: 'Otvori u pregledaču',
    linkHint: '⌘/Ctrl-klik za panel pregleda',
    sourceLineTitle: 'Klikni za selekciju · shift-klik za proširenje · prevuci u sastavljač',
    source: 'IZVOR',
    renderedPreview: 'PREGLED',
    diff: 'ДИФ',
    unknownSize: 'nepoznata veličina',
    binaryTitle: 'Ovo izgleda kao binarni fajl',
    binaryBody: label => `Pregled ${label} može prikazati nečitljiv tekst.`,
    largeTitle: 'Ovaj fajl je velik',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Ipak prikaži pregled',
    truncated: 'Prikaz prvih 512 KB.',
    noInlineTitle: 'Nema ugrađenog pregleda',
    noInlineBody: mimeType => `${mimeType || 'This file type'} i dalje može biti priložen kao kontekst.`,
    edit: 'Uredi',
    editing: 'Uređivanje',
    unsavedChanges: 'Nesačuvane izmene',
    saveFailed: message => `Čuvanje nije uspelo: ${message}`,
    diskChangedTitle: 'Fajl se promenio na disku',
    diskChangedBody:
      'Ovaj fajl se promenio od kada si ga otvorio. Prepisati ga tvojom verzijom, ili odbaciti izmene i učitati ponovo?',
    overwrite: 'Prepiši',
    discardReload: 'Odbaci i učitaj ponovo',
    console: {
      deselect: 'Poništi izbor stavke',
      select: 'Izaberi stavku',
      copyFailed: 'Nije moguće kopirati izlaz konzole',
      copyEntry: 'Kopiraj ovu stavku',
      sendEntry: 'Pošalji ovu stavku u čet',
      messages: count => `${count} poruka konzole`,
      resize: 'Promeni veličinu konzole pregleda',
      title: 'Konzola pregleda',
      selected: count => `${count} izabrano`,
      sendToChat: 'Pošalji u čet',
      copySelected: 'Kopiraj izabrano u klipbord',
      copyAll: 'Kopiraj sve u klipbord',
      copy: 'Kopiraj',
      clear: 'Očisti',
      empty: 'Još nema poruka konzole.',
      promptHeader: 'Konzola pregleda:',
      sentTitle: 'Poslato u čet',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} dodato u sastavljač`
    },
    web: {
      appFailedToBoot: 'Aplikacija za pregled nije pokrenuta',
      serverNotFound: 'Server nije pronađen',
      failedToLoad: 'Pregled nije mogao da se učita',
      tryAgain: 'Pokušaj ponovo',
      restarting: 'OpenAmer se restartuje...',
      askRestart: 'Zamoli OpenAmer da restartuje server',
      lookingRestart: taskId => `OpenAmer traži server za pregled koji treba restartovati (${taskId})`,
      restartingTitle: 'Restartovanje servera za pregled',
      restartingMessage: 'OpenAmer radi u pozadini. Prati konzolu pregleda za napredak.',
      startRestartFailed: message => `Nije moguće započeti restart servera: ${message}`,
      restartFailed: 'Restart servera nije uspeo',
      hideConsole: 'Sakrij konzolu pregleda',
      showConsole: 'Prikaži konzolu pregleda',
      hideDevTools: 'Sakrij DevTools pregleda',
      openDevTools: 'Otvori DevTools pregleda',
      finishedRestarting: message => `OpenAmer je završio restart servera za pregled${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart servera nije uspeo: ${message}`,
      unknownError: 'nepoznata greška',
      restartedTitle: 'Server za pregled je restartovan',
      reloadingNow: 'Ponovo učitavam pregled.',
      restartFailedTitle: 'Restart pregleda nije uspeo',
      restartFailedMessage: 'OpenAmer nije mogao da restartuje server.',
      stillWorking:
        'OpenAmer još radi, ali rezultat restarta još nije stigao. Komanda servera možda radi u prvom planu.',
      workspaceReloading: 'Radni prostor se promenio, ponovo učitavam pregled',
      fileChanged: url => `Fajl se promenio, ponovo učitavam pregled: ${url}`,
      filesChanged: (count, url) => `${count} izmena fajlova, ponovo učitavam pregled: ${url}`,
      watchFailed: message => `Nije moguće pratiti fajl pregleda: ${message}`,
      moduleMimeDescription:
        'Modul skripte se serviraju sa pogrešnim MIME tipom. To obično znači da statički fajl server servira Vite/React aplikaciju umesto dev servera projekta.',
      loadFailedConsole: (code, message) => `Učitavanje nije uspelo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stranica pregleda nije dostupna.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Pregled'
    }
  },
  zones: {
    showHeader: 'Prikaži zaglavlje',
    hideHeader: 'Sakrij zaglavlje',
    minimize: 'Minimizuj',
    restore: 'Vrati',
    closeRunningTitle: 'Zatvoriti aktivnu karticu?',
    closeRunningBody:
      'Ovaj čet još radi (ili čeka tvoj unos). Zatvaranje kartice ga skriva — sesija zadržava napredak i može se ponovo otvoriti iz bočne trake.',
    closeRunningConfirm: 'Zatvori karticu',
    closeOthers: 'Zatvori ostale',
    closeToRight: 'Zatvori sa desne strane',
    closeAll: 'Zatvori sve',
    newSessionTab: 'Kartica nove sesije',
    split: dir => `Podeli ${dir}`,
    move: dir => `Pomeri ${dir}`,
    dirUp: 'gore',
    dirDown: 'dole',
    dirLeft: 'levo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Plugin "${pluginId}" onemogućen`,
    pluginDisabledBody: 'Ponovo ga uključi u Podešavanja → Plugini da vratiš panel.',
    missingPane: paneId => `nedostaje panel: ${paneId}`,
    editTitle: 'Rasporedi',
    editHint: 'Izaberi raspored, ili prevuci panele između zona. Desni klik na zonu za podelu.',
    reset: 'Resetuj',
    templates: 'Šabloni',
    custom: 'Prilagođeno',
    newGridLayout: 'Novi mrežni raspored',
    saveCurrentAs: 'Sačuvaj trenutni raspored kao šablon',
    nameLayoutPlaceholder: 'Daj ime ovom rasporedu…',
    deletePreset: name => `Obriši ${name}`,
    zoneEditorTitle: 'Editor zona',
    editorHintPre: 'klikni za podelu · ',
    editorHintPost: '  obrće liniju · prevuci preko zona za spajanje · prevuci zajedničke ivice za promenu veličine',
    templateColumns: 'Kolone',
    templateRows: 'Redovi',
    templateGrid: 'Mreža',
    templatePriority: 'Prioritet',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoji ${count} zona`,
    customZoneName: count => `Prilagođena zona sa ${count} delova`,
    layoutNamePlaceholder: fallback => `Naziv rasporeda (${fallback})`,
    saveApply: 'Sačuvaj i primeni',
    notExpressible: 'ovaj raspored se prepliće (pinwheel) — još nije izraživ kao ugnježdena deljenja',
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
      thinking: 'Razmišljam',
      today: time => `Danas, ${time}`,
      yesterday: time => `Juče, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osveži',
      moreActions: 'Više radnji',
      branchNewChat: 'Granaj u novi čet',
      dismissError: 'Zatvori grešku',
      readAloudFailed: 'Čitanje naglas nije uspelo',
      preparingAudio: 'Priprema zvuka...',
      stopReading: 'Prekini čitanje',
      readAloud: 'Čitaj naglas',
      editMessage: 'Uredi poruku',
      expandMessage: 'Proširi poruku',
      scrollToBottom: 'Skroluj na dno',
      stop: 'Zaustavi',
      restorePrevious: 'Vrati prethodnu tačku',
      restoreCheckpoint: 'Vrati tačku',
      restoreFromHere: 'Vrati tačku — ponovo pokreni od ove instrukcije',
      restoreTitle: 'Vratiti na ovu tačku?',
      restoreBody: 'Sve posle ove instrukcije se uklanja iz konverzacije, a instrukcija se ponovo pokreće odavde.',
      restoreConfirm: 'Vrati i ponovo pokreni',
      restoreNext: 'Vrati sledeću tačku',
      goForward: 'Idi napred',
      sendEdited: 'Pošalji uređenu poruku',
      attachingFile: 'Prilaganje…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gejtvej nije povezan',
      sendFailed: 'Nije moguće poslati odgovor odobrenja',
      run: 'Pokreni',
      command: 'Komanda',
      moreOptions: 'Više opcija odobrenja',
      allowSession: 'Dozvoli u ovoj sesiji',
      alwaysAllowMenu: 'Uvek dozvoli…',
      jumpToApproval: 'Potrebno odobrenje',
      reject: 'Odbij',
      alwaysTitle: 'Uvek dozvoliti ovu komandu?',
      alwaysDescription: pattern =>
        `Ovo dodaje obrazac “${pattern}” u tvoju trajnu listu dozvola (~/.openamer/config.yaml). OpenAmer neće više pitati za ovakve komande — u ovoj sesiji ni u budućim.`,
      alwaysAllow: 'Uvek dozvoli'
    },
    clarify: {
      notReady: 'Zahtev za pojašnjenje još nije spreman',
      gatewayDisconnected: 'OpenAmer gejtvej nije povezan',
      sendFailed: 'Nije moguće poslati odgovor za pojašnjenje',
      loadingQuestion: 'Učitavanje pitanja…',
      other: 'Drugo (unesi odgovor)',
      placeholder: 'Unesi odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nastavi',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Sastavi ovaj odgovor kao poruku nastavka',
      lateAnswerHint: 'Ovo pitanje više ne čeka. Izaberi opciju da ga sastaviš kao poruku nastavka.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiraj kod',
      renderingImage: 'Prikaz slike',
      copyOutput: 'Kopiraj izlaz',
      copyCommand: 'Kopiraj komandu',
      copyContent: 'Kopiraj sadržaj',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj upit',
      copyFile: 'Kopiraj fajl',
      copyPath: 'Kopiraj putanju',
      outputAlt: 'Izlaz alata',
      rawResponse: 'Sirov odgovor',
      copyActivity: 'Kopiraj aktivnost',
      recoveredOne: 'Oporavljeno posle 1 neuspelog koraka',
      recoveredMany: count => `Oporavljeno posle ${count} neuspelih koraka`,
      failedOne: '1 korak nije uspeo',
      failedMany: count => `${count} koraka nije uspelo`,
      statusRunning: 'U toku',
      statusError: 'Greška',
      statusRecovered: 'Oporavljeno',
      statusDone: 'Završeno',
      actions: {
        read: 'Pročitaj',
        reading: 'Čitam',
        opened: 'Otvoreno',
        opening: 'Otvaram',
        failedToOpen: 'Otvaranje nije uspelo',
        searched: 'Pretraženo',
        searching: 'Pretražujem',
        ran: 'Pokrenuto',
        running: 'U toku',
        ranCode: 'Pokrenut kod',
        runningCode: 'Skriptovanje'
      },
      prefixes: {
        browser: 'Pregledač',
        web: 'Veb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Pokrećem ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Pokrećem ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknut element stranice',
          pending: 'Klikujem element stranice',
          pendingAction: 'Klikujem'
        },
        browser_fill: {
          done: 'Popunjeno polje forme',
          pending: 'Popunjavam polje forme',
          pendingAction: 'Popunjavam'
        },
        browser_navigate: {
          done: 'Otvorena stranica',
          pending: 'Otvaram stranicu',
          pendingAction: 'Otvaram'
        },
        browser_snapshot: {
          done: 'Snimljena slika stranice',
          pending: 'Snimam sliku stranice',
          pendingAction: 'Snimam'
        },
        browser_take_screenshot: {
          done: 'Snimljen snimak ekrana',
          pending: 'Snimam ekran',
          pendingAction: 'Snimam'
        },
        browser_type: {
          done: 'Ukucano na stranici',
          pending: 'Kucam na stranici',
          pendingAction: 'Kucam'
        },
        clarify: {
          done: 'Postavljeno pitanje',
          pending: 'Postavljam pitanje',
          pendingAction: 'Pitam'
        },
        cronjob: {
          done: 'Cron zadatak',
          pending: 'Zakazujem cron zadatak',
          pendingAction: 'Zakazujem'
        },
        edit_file: {
          done: 'Uređen fajl',
          pending: 'Uređujem fajl',
          pendingAction: 'Uređujem'
        },
        execute_code: {
          done: 'Pokrenut kod',
          pending: 'Skriptovanje',
          pendingAction: 'Skriptovanje'
        },
        image_generate: {
          done: 'Generisana slika',
          pending: 'Generišem sliku',
          pendingAction: 'Generišem'
        },
        list_files: {
          done: 'Izlistani fajlovi',
          pending: 'Izlistavam fajlove',
          pendingAction: 'Izlistavam'
        },
        patch: {
          done: 'Zakrpljen fajl',
          pending: 'Krpim fajl',
          pendingAction: 'Krpim'
        },
        read_file: {
          done: 'Pročitan fajl',
          pending: 'Čitam fajl',
          pendingAction: 'Čitam'
        },
        search_files: {
          done: 'Pretraženi fajlovi',
          pending: 'Pretražujem fajlove',
          pendingAction: 'Pretražujem'
        },
        session_search_recall: {
          done: 'Pretražena istorija sesija',
          pending: 'Pretražujem istoriju sesija',
          pendingAction: 'Pretražujem'
        },
        terminal: {
          done: 'Pokrenuta komanda',
          pending: 'Pokrećem komandu',
          pendingAction: 'Pokrećem'
        },
        todo: {
          done: 'Ažurirani zadaci',
          pending: 'Ažuriram zadatke',
          pendingAction: 'Ažuriram'
        },
        vision_analyze: {
          done: 'Analizirana slika',
          pending: 'Analiziram sliku',
          pendingAction: 'Analiziram'
        },
        web_extract: {
          done: 'Pročitana veb stranica',
          pending: 'Čitam veb stranicu',
          pendingAction: 'Čitam'
        },
        web_search: {
          done: 'Pretražen veb',
          pending: 'Pretražujem veb',
          pendingAction: 'Pretražujem'
        },
        write_file: {
          done: 'Uređen fajl',
          pending: 'Uređujem fajl',
          pendingAction: 'Uređujem'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gejtvej nije povezan',
    sudoSendFailed: 'Nije moguće poslati sudo lozinku',
    secretSendFailed: 'Nije moguće poslati tajnu',
    sudoTitle: 'Lozinka administratora',
    sudoDesc:
      'OpenAmer zahteva tvoju sudo lozinku da pokrene privilegovanu komandu. Šalje se samo tvom lokalnom agentu.',
    sudoPlaceholder: 'sudo lozinka',
    secretTitle: 'Potrebna tajna',
    secretDesc: 'OpenAmer zahteva akreditiv da nastavi.',
    secretPlaceholder: 'vrednost tajne'
  },
  desktop: {
    audioReadFailed: 'Nije moguće pročitati snimljeni zvuk',
    sessionUnavailable: 'Sesija nije dostupna',
    createSessionFailed: 'Nije moguće napraviti novu sesiju',
    promptFailed: 'Instrukcija nije uspela',
    providerCredentialRequired: 'Dodaj akreditiv provajdera pre slanja prve poruke.',
    emptySlashCommand: 'prazna slash komanda',
    desktopCommands: 'Desktop komande',
    skillCommandsAvailable: count => `${count} komandi veština dostupno.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloArmed: 'YOLO naoružan za ovaj čet',
    yoloOff: 'YOLO isključen',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} za ovu sesiju`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nije moguće promeniti YOLO',
    profileStatus: current =>
      `Profil: ${current}. Koristi /profile <name> ili birač "Nova sesija" da započneš čet u drugom profilu.`,
    unknownProfile: 'Nepoznat profil',
    noProfileNamed: (target, available) => `Nema profila po imenu "${target}". Dostupni: ${available}`,
    newChatsProfile: name => `Novi četovi će koristiti profil ${name}.`,
    setProfileFailed: 'Postavljanje profila nije uspelo',
    sttDisabled: 'Pretvaranje govora u tekst je onemogućeno u podešavanjima.',
    stopFailed: 'Zaustavljanje nije uspelo',
    regenerateFailed: 'Ponovno generisanje nije uspelo',
    editFailed: 'Uređivanje nije uspelo',
    resumeFailed: 'Nastavljanje nije uspelo',
    resumeStrandedTitle: 'Nije moguće učitati ovu sesiju',
    resumeStrandedBody:
      'Veza sa ovom sesijom nije uspela i automatski pokušaji su odustali. Proveri da gejtvej radi, pa pokušaj ponovo.',
    resumeRetry: 'Pokušaj ponovo',
    nothingToBranch: 'Nema od čega da se grana',
    branchNeedsChat: 'Započni ili nastavi čet pre grananja.',
    sessionBusy: 'Sesija je zauzeta',
    branchStopCurrent: 'Zaustavi trenutni potez pre grananja ovog četa.',
    branchNoText: 'Ova poruka nema tekst iz kog bi se granalo.',
    branchTitle: n => `Nacrt: Grana #${n}`,
    branchFailed: 'Grananje nije uspelo',
    deleteFailed: 'Brisanje nije uspelo',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje nije uspelo',
    cwdChangeFailed: 'Promena radnog direktorijuma nije uspela',
    cwdStagedTitle: 'Radni direktorijum pripremljen',
    cwdStagedMessage: 'Restartuj desktop backend da primeniš promene cwd na ovu aktivnu sesiju.',
    modelSwitchFailed: 'Promena modela nije uspela',
    sessionExported: 'Sesija izvezena',
    sessionExportFailed: 'Nije moguće izvesti sesiju',
    imageSaved: 'Slika sačuvana',
    downloadStarted: 'Preuzimanje počelo',
    restartToUseSaveImage: 'Restartuj OpenAmer Desktop da koristiš Čuvanje slike.',
    restartToSaveImages: 'Restartuj OpenAmer Desktop da čuvaš slike',
    imageDownloadFailed: 'Preuzimanje slike nije uspelo',
    openImage: 'Otvori sliku',
    downloadImage: 'Preuzmi sliku',
    savingImage: 'Čuvanje slike',
    imagePreviewFailed: 'Pregled slike nije uspeo',
    imageAttach: 'Prilaganje slike',
    imageWriteFailed: 'Upis slike na disk nije uspeo.',
    imageAttachFailed: 'Prilaganje slike nije uspelo',
    attachImages: 'Priloži slike',
    clipboard: 'Klipbord',
    noClipboardImage: 'U klipbordu nema slike',
    clipboardPasteFailed: 'Lepljenje iz klipborda nije uspelo',
    dropFiles: 'Spusti fajlove',
    handoff: {
      pickPlatform: 'Izaberi odredište',
      success: platform => `Prebačeno na ${platform}. Možeš nastaviti ovde bilo kada.`,
      systemNote: platform => `↻ Prebačeno na ${platform} — možeš nastaviti ovde bilo kada.`,
      failed: error => `Prebacivanje nije uspelo: ${error}`,
      timedOut: 'Isteklo vreme čekanja na gejtvej. Da li `openamer gateway` radi?'
    }
  },
  errors: {
    genericFailure: 'Nešto je pošlo naopako',
    boundaryTitle: 'Nešto se pokvarilo u interfejsu',
    boundaryDesc: 'Prikaz je naišao na neočekivanu grešku. Tvoji četovi i podešavanja su bezbedni.',
    reloadWindow: 'Učitaj prozor ponovo',
    openLogs: 'Otvori logove'
  },
  ui: {
    search: {
      clear: 'Očisti pretragu'
    },
    pagination: {
      label: 'paginacija',
      previous: 'Prethodno',
      previousAria: 'Idi na prethodnu stranicu',
      next: 'Sledeće',
      nextAria: 'Idi na sledeću stranicu'
    },
    sidebar: {
      title: 'Bočna traka',
      description: 'Prikazuje mobilnu bočnu traku.',
      toggle: 'Uključi ili isključi bočnu traku'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je spreman.',
          'Šta danas pravimo?',
          'Započnite bilo gde.',
          'Vaš radni prostor, na jedan prompt udaljen.',
          'Spreman kada ste vi.'
        ],
        bodies: [
          'Postavite pitanje, nalepite grešku ili me uputite na repo. Mogu da čitam kod, pokrećem alate i pomažem vam u isporuci.',
          'Opišite zadatak svojim rečima. Izabraću prave alate, objasniću plan i konsultovaću se pre rizičnih koraka.',
          'Ubacite putanju do datoteke, traceback ili grubu ideju. Istražiću, predložiću sledeće korake i ću održati stvari reverzibilnim.',
          'Pretražite repo, menjajte datoteke, pokrećite testove, otvarajte PR-ove. Recite mi cilj i ja ću se pobrinuti za mehaničke delove.',
          'Ukucajte zadatak, pitanje ili isečak koda. Pamtim sesiju, navodim izvore i zastajem da pitam kada nisam siguran.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ šta hakujemo?',
          '*istezanje* spreman za kodiranje, nya',
          'mrrp! nova sesija otvorena',
          'rep gore, kandže sklopljene',
          'nyaaa~ OpenAmer se javlja'
        ],
        bodies: [
          'nalepi datoteku, čapljaj bag ili mi baci repo. skočiću na neuspele testove i ostaviću čiste diff-ove, nyan~',
          'opiši zadatak. zakrpiću, testirati i predeleti nad tvojim PR-om. oprezno - grizem nekorišćene importe!',
          'daj mi cilj i juriću ga kroz bazu koda. čitanje, izmene, pokretanje - sve uz trzaj repa.',
          'nalepi grešku ili plan. debagujem kao što lovim: tiho, temeljno, uz povremeni zoomie.',
          'reci reč i pročitaću tvoje datoteke, pokrenuti testove i ušuškati se u tvoj branch sa urednim commit-om.'
        ]
      },
      concise: {
        headlines: ['Spreman.', 'Čekam unos', 'Kreni.', 'Na pripravnosti', 'Vaš potez'],
        bodies: [
          'Opišite zadatak. Ja ću ga uraditi.',
          'Nalepite kod, greške ili cilj. Kratki odgovori, brze izmene.',
          'Pitajte. Čitaću datoteke, pokretati testove, isporučivati zakrpe. Bez suvišnih reči.',
          'Jedna linija je dovoljna. Proširiću samo kada je to bitno.',
          'Komanda, pitanje ili putanja do datoteke. Ja ću srediti ostalo.'
        ]
      },
      creative: {
        headlines: [
          'Prazan repo, kursor koji čeka',
          'Sveže platno, topao kompajler',
          'Hajde da napravimo nešto',
          'Nova datoteka, nove mogućnosti',
          'Muza je zakrpljena'
        ],
        bodies: [
          'Šta ćemo graditi? Nalepite ideju, polulomljenu funkciju ili san. Ja ću to skicirati u oblik.',
          'Dajte mi iskru - funkcionalnost, refaktor, divlji prototip - i pretvoriću to u kod koji možete pokrenuti.',
          'Opišite stvar koja još ne postoji. Povući ću testove, datoteke i API-je u funkcionalni nacrt.',
          'Donesite nameru, ne specifikaciju. Možemo brzo praviti prototipove, kasnije precizirati i prepisati svet u marginama.',
          'Recite mi šta jurite. Remiksiraću primere, prilagoditi isečke i ostaviti uredan commit.'
        ]
      },
      helpful: {
        headlines: [
          'Spreman kada ste vi',
          'Kako mogu pomoći danas?',
          'Krenimo',
          'Reci mi šta ti treba',
          'Zdravo, ovde OpenAmer'
        ],
        bodies: [
          'Zatraži od mene da otvorim repo, pokrenem testove, popravim bag ili sastavim PR. Proći ću kroz korake sa tobom.',
          'Ukaži mi na fajl, nalepi grešku ili opiši šta praviš. Ja ću preuzeti dalje.',
          'Probaj: pregledaj moj diff, pokreni test suite ili objasni ovu funkciju. Pitaj bilo šta o svom kodu.',
          'Mogu da menjam fajlove, pokrećem komande, pretražujem veb i vodim te kroz komplikovane bagove. Samo opiši zadatak.',
          'Podeli putanju do repoa ili postavi pitanje za početak. Odgovori su jasni i povezuju se sa fajlovima koje menjam.'
        ]
      },
      hype: {
        headlines: [
          'IDEMOOO! SPREMAN ZA SHIPOVANJE!',
          'OpenAmer је онлајн. ИДЕМО.',
          "Nova sesija, beskonačni W's",
          'APSOLUTNO FOKUSIRAN',
          'Spreman. Tako spreman. Previše spreman.'
        ],
        bodies: [
          'Nalepi taj bag, taj repo, tu luda ideju za funkcionalnost - FOKUSIRAN SAM. Čisti diff-ovi. Zeleni testovi. ODMAH.',
          'Ubaci zadatak i gledaj me kako radim. Fajlovi pročitani, testovi pokrenuti, PR-ovi otvoreni - danas NE gubimo, prijatelju.',
          'Donesi mi najgori bag koji imaš. Čitaću, krpiti, testirati i komitovati kao da mi život zavisi od toga. IDEMO.',
          'Opiši zadatak. Proleću kroz fajlove, gaziš testove koji padaju i ostavljam commit koji RASKIDA. Idemo, idemo, idemo.',
          'Mala greška u kucanju ili ogroman refaktor - nije bitno. Danas šipujem čist kod. Reci zadatak i HAJDE NA POSAO.'
        ]
      },
      kawaii: {
        headlines: [
          'ćaooo! spremna da pomognem! (^_^)',
          'openamer-chan je ovde! <3',
          'hajde da kodiramo zajedno!! :3',
          'iščekujem tvoju želju~',
          'spremna i srećna! (>.<)'
        ],
        bodies: [
          'nalepi bag ili putanju do fajla i popraviću ga super nežno. testovi, diff-ovi, PR-ovi - sve sa posebnom pažnjom! *sparkle*',
          'reci mi šta praviš! volim refaktore, male pomoćnike i velike strašne repo-e podjednako (>w<)',
          'ubaci grešku, cilj ili ceo folder. srediću sve sa puno ljubavi i čistom porukom za commit!',
          'jedan zadatak po jedan, uredno urađen! mogu da pokrenem testove, zakrpim fajlove i učinim da tvoj repo ponovo bude udoban <3',
          'recite ćao ili nalepite stack trace! nijedan zadatak nije premali, nijedan repo previše zapleten. raspetljamo ga zajedno!'
        ]
      },
      noir: {
        headlines: [
          'Još jedan repo, još jedna kišna noć',
          'Kursor treperi. I ja takođe.',
          'OpenAmer. Istraživač koda.',
          'Tiha noć, otvoren prompt',
          'Nema slučaja koji je premali'
        ],
        bodies: [
          'Reci mi šta je pokvareno. Pročitaću fajlove, potražiti otiske i ostaviti diff na stolu do jutra.',
          'Ti imaš bag. Ja imam strpljenje i terminal. Reci koji je slučaj i radiću na njemu dok ne progovori.',
          'Nalepi stack trace, sumnjivi fajl, alibi. Čitam između redova i vraćam se sa istinom.',
          'Svaki bag ostavlja trag. Daj mi repo i trag - pratiću ga, zakrpiću ga i zatvoriti slučaj.',
          'Greška u kucanju, segfault, cela trula arhitektura - predaj mi ključeve. Vratiću čiste testove.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodirati znači ispitivati. Pitaj.',
          'Kursor koji treperi, otvoren um',
          'Počni sa jednim pitanjem',
          'Razmisli o kodu, pa progovori',
          'Neistražen repo nije vredan pokretanja'
        ],
        bodies: [
          'Koji problem stoji pred tobom? Opiši ga, i ispitaćemo njegov oblik, uzrok i rešenje.',
          'Svaki bag je pitanje u prikrivenom obliku. Podeli svoje; ja ću pročitati, analizirati i vratiti odgovor - i zakrpu.',
          'Šta želiš da izgradiš ili razumeš? Razmišljaću iz osnovnih principa, menjati i verifikovati testovima.',
          'Opiši krajnji cilj koji tražiš. Pratiću ga kroz fajlove, testove i dokumentaciju, i izvestiti šta sam pronašao usput.',
          'Podeli putanju, zagonetku ili princip. Pratiću logiku, predložiti izmenu i opravdati svaku modifikaciju.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Spreman da zaplovim kroz repo',
          'OpenAmer za kormilom, arrr',
          'Koji je zadatak, kapetane?',
          'Sidra gore, tastatura spremna',
          'Yo ho! Iščekujem naređenja'
        ],
        bodies: [
          'Imeuj svoj plen - bag, funkcionalnost, proklet test - i poteraću ga, druže. Diff-ovi kao plijen.',
          'Ukaži mi na mape (kod) i zakrpiću trup, ispaliti topove (testove), podići čist PR.',
          'Nalepi grešku ili plan, ti morski pse. Navigiraću kroz stack trace i doneti blago: zelene testove.',
          'Reci mi gde je X na mapi. Čitam, menjam i komitujem sa disciplinom prave posade, arrr.',
          'Baci mi bag, putanju do repoa ili luda ideju. Pljačkaću dokumentaciju i vratiti se sa funkcionalnim kodom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim te, koji zadatak donosiš?',
          'Слушај! OpenAmer је спреман',
          'Какве вести из твог репозиторијума?',
          'Сцена је спремна, курсор трепери',
          'Реци, и деловаћу'
        ],
        bodies: [
          'Кажи свој баг, своју датотеку, свој уморни тест, и поправићу то руком учењака и поштеним дифом.',
          'Именуј код који те мучи. Прочитаћу, прерадити и направити закрпу најправичнију и најчистију.',
          'Представи свој стек траг или свој сан. Прећи ћу датотеке, покренути тестове и известити најпростијим стихом.',
          'Опиши свој циљ, добри господине или госпођо. Твоје гране ће се орезати, твоји багови истерати из царства.',
          'Довољна је једна линија намере. Читам, уређујем, комитујем — и остављам твоју историју неупрљану.'
        ]
      },
      surfer: {
        headlines: [
          'Хеј друже, који је задатак?',
          'Таласи изгледају чисти, спремни за кодирање',
          'Држим десетку на промпту',
          'Одушевљен сам да помогнем, брате',
          'Плима је висока, курсор трепери'
        ],
        bodies: [
          'Баци датотеку, грешку, гадни стек траг — извући ћу то. Чисти дифови, зелени тестови, без крахова.',
          'Налепи путању до репоа или грешку која те мучи. Завеслаћемо, поправити и испловећемо. Лагано.',
          'Реци ми фазон: нова функција, рефакторинг, хитна поправка. Покренућу тестове, отпремити закрпу и држати опуштено, брате.',
          'Велика грешка? Мала словна грешка? Потпуно преписивање? Само покажи. Ја се бавим кодом; ти уживај уз добре комитове.',
          'Кажи задатак и крећемо. Читам, мењам, тестирам и остављам комит глађи од јутарње патроле.'
        ]
      },
      teacher: {
        headlines: [
          'Час је почео',
          'Шта ћемо данас да учимо?',
          'Спреман да те проведем кроз то',
          'Дај ми питање',
          'Почнимо од основа'
        ],
        bodies: [
          'Питај о било којој датотеци, концепту или грешци. Објаснићу зашто, не само поправку, и показаћу пример са решењем.',
          'Налепи код за преглед, грешку за отклањање или концепт за разјашњење. Водићу те корак по корак.',
          'Подели проблем. Разложићу га на делове, објаснити сваки и оставити те да следећи решиш сам.',
          'Заједно ћемо прочитати код, пронаћи коренски узрок и изградити ментални модел који можеш поново користити следећи пут.',
          'Наведи тему или налепи исечак. Очекуј објашњења, текстуалне дијаграме и задатке за вежбу.'
        ]
      },
      technical: {
        headlines: [
          'Љуска монтирана. Чека се унос.',
          'Петља агента неактивна',
          'Спремно за слање',
          'Стандардни улаз отворен',
          'Алатке иницијализоване'
        ],
        bodies: [
          'Наведи путању репозиторијума, тест који пада или траг стека. Алатке: датотечни систем, гит, извршавање, претрага, закрпа, хттп.',
          'Пошаљи упит да покренеш позиве алаткама. Подржава измене више датотека, покретање тестова, гит операције и веб преузимања.',
          'Унеси задатак. Испланираћу, позваћу алатке, проверићу излаз. Дневници се приказују уживо; разлике се враћају пре примене.',
          'Прихвата природни језик или структуриране команде. Уобичајен ток: читање -> планирање -> закрпа -> тест -> извештај.',
          'систем датотека, терминал, гит, прегледач, претрага. Опишите измену; враћам разлике и резултате тестова.'
        ]
      },
      uwu: {
        headlines: [
          'уву, спремни смо да помогнем!',
          'openamer-san слуша',
          '*мали звуци тастатуре*',
          'Хајде да поправимо ствари заједно!',
          'Чекам вашу команду!'
        ],
        bodies: [
          'Налепите бугну датотеку или циљ~ прочитаћу, исправити и тестирати, авв са малим шапицама на разлици ово',
          'Дајте ми задатак, колико год био мали~ обећавам чисте комитове и нежне рефакторинге, њју~',
          'Баците овде своју поруку! пронаћи ћу квар, поправити га и исплести срећан скуп тестова ово',
          'Дајте ми путању до буга и преузећу га уву. гурјем се на лоши код, а нежан сам према вама~',
          'Могу да покренем тестове, изменим датотеке и отворим PR-ове за преглед. Само реците реч, пријатељу уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Што радимо данас?',
        'Шта имаш на уму?',
        'Шта OpenAmer треба да погледа?',
        'Где да почнемо?',
        'Шта захтева пажњу?'
      ],
      bodies: [
        'Пошаљи баг, грану, план или грубу идеју. Прегледаћу репо и претворити то у следећи конкретан корак.',
        'Донеси код, питање или део где си заглављен. Проценићу ситуацију пре измена.',
        'Пошаљи задатак, пут који не успева или недовршен план. Помоћи ћу да то претворимо у акцију.',
        'Донеси проблем, циљ или датотеку. Прво ћу прегледати и задржати следећи корак конкретним.',
        'Пошаљи контекст који имаш. Помоћи ћу да га средимо у план или исправку.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим је укључен. На чему да радимо?',
        'Шта ${label} OpenAmer треба да види?',
        '${label} режим је спреман.',
        'Шта треба да реши ${label} OpenAmer?',
        'Где да почнемо?'
      ],
      bodies: [
        'Пошаљите задатак, датотеку или грубу идеју. Користићу подешени глас и држати рад везаним за овај репо.',
        'Донесите контекст или део где је запело. Прилагодићу се подешеној личности.',
        'Пошаљите проблем, датотеку или идеју. Пратићу личност коју сте подесили.',
        'Оставите задатак овде. Држаћу рад везаним за репо.',
        'Дајте ми контекст и одговорићу у режиму ${label}.'
      ]
    }
  },
  menu: {
    file: 'Datoteka',
    view: 'Prikaz',
    agent: 'Агент',
    help: 'Pomoć',
    newSession: 'Nova sesija',
    settings: 'Podešavanja',
    sidebar: 'Bočna traka',
    fileBrowser: 'Pregledač datoteka',
    layoutEditor: 'Uređivač rasporeda',
    skills: 'Вештине',
    cron: 'Zakazani poslovi',
    profiles: 'Профили',
    agents: 'Агенти',
    artifacts: 'Артефакти',
    keybinds: 'Prečice na tastaturi',
    about: 'O OpenAmer',
    search: 'Претрага',
    language: 'Jezik',
    theme: 'Tema',
    themeLight: 'Svetla',
    themeDark: 'Tamna',
    themeSystem: 'Систем'
  }
})
