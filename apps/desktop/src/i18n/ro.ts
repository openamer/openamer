import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/ro'

// ro — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ro = defineLocale({
  common: {
    apply: 'Aplică',
    back: 'Înapoi',
    save: 'Salvează',
    saving: 'Se salvează…',
    cancel: 'Anulează',
    change: 'Modifică',
    choose: 'Alege',
    clear: 'Golește',
    close: 'Închide',
    collapse: 'Restrânge',
    confirm: 'Confirmă',
    connect: 'Conectează',
    connecting: 'Se conectează',
    continue: 'Continuă',
    copied: 'Copiat',
    copy: 'Copiază',
    copyFailed: 'Copierea a eșuat',
    delete: 'Șterge',
    docs: 'Documentație',
    done: 'Gata',
    error: 'Eroare',
    expand: 'Extinde',
    failed: 'Eșuat',
    formatJson: 'Formatează JSON',
    free: 'Gratuit',
    loading: 'Se încarcă…',
    notSet: 'Nesetat',
    refresh: 'Reîmprospătează',
    remove: 'Elimină',
    replace: 'Înlocuiește',
    retry: 'Reîncearcă',
    run: 'Rulează',
    send: 'Trimite',
    set: 'Setează',
    skip: 'Omite',
    update: 'Actualizează',
    tryHint: term => `Încearcă „${term}”`,
    on: 'Activat',
    off: 'Dezactivat'
  },
  fileMenu: {
    revealFinder: 'Afișează în Finder',
    revealExplorer: 'Afișează în File Explorer',
    revealFileManager: 'Deschide dosarul părinte',
    revealInSidebar: 'Afișează în arborele de fișiere',
    copyPath: 'Copiază calea',
    copyRelativePath: 'Copiază calea relativă',
    rename: 'Redenumește…',
    delete: 'Șterge',
    renameTitle: 'Redenumește',
    renameLabel: 'Nume nou',
    deleteTitle: name => `Ștergi ${name}?`,
    deleteBody: 'Va fi mutat în Coșul de reciclare — îl poți recupera de acolo.',
    pathCopied: 'Cale copiată'
  },
  boot: {
    ready: 'OpenAmer Desktop este gata',
    desktopBootFailedWithMessage: message => `Pornirea desktopului a eșuat: ${message}`,
    steps: {
      connectingGateway: 'Se conectează la gateway-ul desktopului',
      loadingSettings: 'Se încarcă setările OpenAmer',
      loadingSessions: 'Se încarcă sesiunile recente',
      startingDesktopConnection: 'Se pornește conexiunea desktop',
      startingOpenAmerDesktop: 'Se pornește OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Procesul de fundal OpenAmer s-a încheiat.',
      backgroundExitedDuringStartup: 'Procesul de fundal OpenAmer s-a încheiat în timpul pornirii.',
      backendStopped: 'Backend oprit',
      desktopBootFailed: 'Pornirea desktopului a eșuat',
      gatewayConnectionLost: 'Conexiunea cu gateway-ul s-a pierdut',
      gatewaySignInRequired: 'Este necesară autentificarea în gateway',
      ipcBridgeUnavailable: 'Puntea IPC a desktopului nu este disponibilă.'
    },
    failure: {
      title: 'OpenAmer nu a putut porni',
      description:
        'Gateway-ul de fundal nu a pornit. Încearcă unul dintre pașii de recuperare de mai jos. Nimic de aici nu îți șterge discuțiile sau setările.',
      remoteTitle: 'Este necesară autentificarea în gateway-ul la distanță',
      remoteDescription:
        'Sesiunea ta din gateway-ul la distanță a expirat. Autentifică-te din nou pentru reconectare. Nimic de aici nu îți șterge discuțiile sau setările.',
      retry: 'Reîncearcă',
      repairInstall: 'Repară instalarea',
      useLocalGateway: 'Folosește gateway-ul local',
      gatewaySettings: 'Setări gateway',
      back: 'Înapoi',
      openLogs: 'Deschide jurnalele',
      repairHint: 'Repararea rulează din nou instalatorul și poate dura câteva minute pe un computer nou.',
      remoteSignInHint: signInLabel =>
        `Deconectează sesia salvată a browserului la distanță, apoi deschide ${signInLabel}. Folosește „Folosește gateway-ul local” pentru a reveni la backend-ul inclus.`,
      signOutAndSignIn: 'Deconectare și autentificare',
      remoteFailureHint: 'Verifică URL-ul și autentificarea în setările gateway-ului sau treci la gateway-ul local.',
      hideRecentLogs: 'Ascunde jurnalele recente',
      showRecentLogs: 'Afișează jurnalele recente',
      signedInTitle: 'Autentificat',
      signedInMessage: 'Se reconectează la gateway-ul la distanță…',
      signInIncompleteTitle: 'Autentificare incompletă',
      signInIncompleteMessage: 'Fereastra de autentificare s-a închis înainte de finalizarea verificării.',
      signInFailed: 'Autentificarea a eșuat',
      signInToRemoteGateway: 'Autentifică-te în gateway-ul la distanță',
      signInWithProvider: provider => `Autentificare cu ${provider}`,
      identityProvider: 'furnizorul tău de identitate'
    }
  },
  notifications: {
    region: 'Notificări',
    hide: 'Ascunde',
    show: 'Afișează',
    more: count => `${count} mai ${count === 1 ? 'notificare' : 'notificări'}`,
    clearAll: 'Golește tot',
    dismiss: 'Respinge notificarea',
    details: 'Detalii',
    copyDetail: 'Copiază detaliile',
    copyDetailFailed: 'Nu s-au putut copia detaliile notificării',
    backendOutOfDateTitle: 'Backend învechit',
    backendOutOfDateMessage:
      'Backend-ul tău OpenAmer este mai vechi decât această versiune desktop și poate nu funcționează corect. Actualizează-l pentru aliniere.',
    installMethodUnsupportedTitle: 'Metodă de instalare nesuportată',
    updateOpenAmer: 'Actualizează OpenAmer',
    updateReadyTitle: 'Actualizare gata',
    updateReadyMessage: count => `${count} modificare nouă${count === 1 ? 'modificare' : 'modificări'} disponibilă.`,
    seeWhatsNew: 'Vezi noutățile',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necesită ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs a respins cheia API (401).',
      gatewayAuthFailed: 'Autentificarea gateway-ului a eșuat — verifică API_SERVER_KEY.',
      methodNotAllowed:
        'Backend-ul desktopului a respins cererea (405 Method Not Allowed). Încearcă să repornești OpenAmer Desktop.',
      microphonePermission: 'Permisiunea pentru microfon a fost refuzată.',
      openaiRejectedApiKey: 'OpenAI a respins cheia API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a respins cheia API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS necesită VOICE_TOOLS_OPENAI_KEY sau OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configurează vorbirea în text pentru a folosi modul vocal.',
      couldNotStartSession: 'Sesiunea vocală nu a putut începe',
      microphoneAccessDenied: 'Accesul la microfon a fost refuzat.',
      microphoneConstraintsUnsupported: 'Restricțiile microfonului nu sunt suportate pe acest dispozitiv.',
      microphoneFailed: 'Microfonul a eșuat',
      microphoneInUse: 'Microfonul este deja folosit de altă aplicație.',
      microphonePermissionDenied: 'Permisiunea pentru microfon a fost refuzată.',
      microphoneStartFailed: 'Înregistrarea microfonului nu a putut începe.',
      microphoneUnsupported: 'Acest mediu nu suportă înregistrarea microfonului.',
      noMicrophone: 'Nu s-a găsit niciun microfon.',
      noSpeechDetected: 'Nu s-a detectat vorbire',
      playbackFailed: 'Redarea vocală a eșuat',
      recordingFailed: 'Înregistrarea vocală a eșuat',
      transcriptionFailed: 'Transcrierea vocală a eșuat',
      transcriptionUnavailable: 'Transcrierea vocală nu este încă disponibilă.',
      tryRecordingAgain: 'Încearcă să înregistrezi din nou.',
      unavailable: 'Voce indisponibilă'
    },
    native: {
      approvalTitle: 'Se necesită aprobare',
      approveAction: 'Aprobă',
      rejectAction: 'Respinge',
      inputTitle: 'Se necesită date',
      inputBody: 'OpenAmer așteaptă răspunsul tău.',
      turnDoneTitle: 'OpenAmer a terminat',
      turnDoneBody: 'Răspunsul este gata.',
      turnErrorTitle: 'Runda a eșuat',
      backgroundDoneTitle: 'Sarcina de fundal s-a încheiat',
      backgroundFailedTitle: 'Sarcina de fundal a eșuat',
      creditsTitle: 'Credite'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Randare software activă — afișaj la distanță detectat (${reason}). Accelerarea GPU este dezactivată pentru a preveni pâlpâirea.`
  },
  billingBlock: {
    titleOpenamer: 'Fără credite OpenAmer',
    titleProvider: provider => `Fără credite — ${provider}`,
    fallbackMessage: 'Contul tău nu mai are credite. Adaugă credite pentru a continua.',
    openBilling: 'Deschide facturarea',
    addCredits: 'Adaugă credite',
    dismiss: 'Respinge'
  },
  titlebar: {
    hideSidebar: 'Ascunde bara laterală',
    showSidebar: 'Afișează bara laterală',
    search: 'Caută',
    searchTitle: 'Caută sesiuni, vizualizări și acțiuni',
    swapSidebarSides: 'Schimbă partea barei laterale',
    swapSidebarSidesTitle: 'Schimbă părțile între sesiuni și exploratorul de fișiere',
    hideRightSidebar: 'Ascunde bara laterală dreaptă',
    showRightSidebar: 'Afișează bara laterală dreaptă',
    muteHaptics: 'Dezactivează hapticul',
    unmuteHaptics: 'Activează hapticul',
    openSettings: 'Deschide setările',
    openStarmap: 'Deschide graful de memorie',
    openKeybinds: 'Comenzi rapide',
    layoutEditor: 'Editor de aspect',
    layoutEditorTitle: 'Editor de aspect — Cmd/Ctrl+click resetează aspectul',
    minimize: 'Minimizează',
    maximize: 'Maximizează',
    closeWindow: 'Închide'
  },
  keybinds: {
    title: 'Scurtături de tastatură',
    subtitle: open => `Fă clic pe o scurtătură pentru a o reasocia · ${open} redeschide acest panou.`,
    search: 'Caută scurtături…',
    rebind: 'Reasociază',
    reset: 'Resetează la implicit',
    resetAll: 'Resetează tot',
    pressKey: 'Apasă o tastă…',
    set: 'setat',
    conflictWith: label => `De asemenea asociat cu „${label}”`,
    categories: {
      composer: 'Compozitor',
      profiles: 'Profiluri',
      session: 'Sesiune',
      navigation: 'Navigare',
      view: 'Vizualizare'
    },
    actions: {
      'keybinds.openPanel': 'Deschide scurtăturile de tastatură',
      'nav.commandPalette': 'Deschide paleta de comenzi',
      'nav.commandCenter': 'Deschide centrul de comenzi',
      'nav.settings': 'Deschide setările',
      'nav.profiles': 'Deschide profilurile',
      'nav.skills': 'Deschide abilitățile',
      'nav.messaging': 'Deschide mesageria',
      'nav.artifacts': 'Deschide artefactele',
      'nav.cron': 'Deschide sarcini programate',
      'nav.agents': 'Deschide agenți',
      'session.new': 'Sesiune nouă',
      'session.newTab': 'Filă sesiune nouă',
      'session.newWindow': 'Fereastră nouă',
      'session.next': 'Sesiunea următoare',
      'session.prev': 'Sesiunea anterioară',
      'session.slot.1': 'Comută la sesiunea recentă 1',
      'session.slot.2': 'Comută la sesiunea recentă 2',
      'session.slot.3': 'Comută la sesiunea recentă 3',
      'session.slot.4': 'Comută la sesiunea recentă 4',
      'session.slot.5': 'Comută la sesiunea recentă 5',
      'session.slot.6': 'Comută la sesiunea recentă 6',
      'session.slot.7': 'Comută la sesiunea recentă 7',
      'session.slot.8': 'Comută la sesiunea recentă 8',
      'session.slot.9': 'Comută la sesiunea recentă 9',
      'session.focusSearch': 'Caută sesiuni',
      'session.togglePin': 'Fixează / anulează fixarea sesiunii curente',
      'workspace.newWorktree': 'Arbore de lucru nou',
      'composer.focus': 'Focus pe compozitor',
      'composer.modelPicker': 'Deschide selectorul de modele',
      'composer.voice': 'Pornește / oprește conversația vocală',
      'view.toggleSidebar': 'Comută bara laterală a sesiunilor',
      'view.toggleRightSidebar': 'Comută navigatorul de fișiere',
      'view.toggleReview': 'Comută panoul de revizuire',
      'view.showFiles': 'Afișează browserul de fișiere',
      'view.showTerminal': 'Comută terminalul',
      'view.newTerminal': 'Terminal nou',
      'view.nextTerminal': 'Terminalul următor',
      'view.prevTerminal': 'Terminalul anterior',
      'view.closeTerminal': 'Închide terminalul',
      'view.terminalSelection': 'Trimite selecția terminalului la composer',
      'view.closeTab': 'Închide fila',
      'view.reopenTab': 'Redeschide fila închisă',
      'view.flipPanes': 'Schimbă partea barei laterale',
      'appearance.toggleMode': 'Comută lumină / întuneric',
      'profile.default': 'Treci la profilul implicit',
      'profile.switch.1': 'Treci la profilul 1',
      'profile.switch.2': 'Treci la profilul 2',
      'profile.switch.3': 'Treci la profilul 3',
      'profile.switch.4': 'Treci la profilul 4',
      'profile.switch.5': 'Treci la profilul 5',
      'profile.switch.6': 'Treci la profilul 6',
      'profile.switch.7': 'Treci la profilul 7',
      'profile.switch.8': 'Comută la profilul 8',
      'profile.switch.9': 'Comută la profilul 9',
      'profile.switch.10': 'Comută la profilul 10',
      'profile.switch.11': 'Comută la profilul 11',
      'profile.switch.12': 'Comută la profilul 12',
      'profile.switch.13': 'Comută la profilul 13',
      'profile.switch.14': 'Comută la profilul 14',
      'profile.switch.15': 'Comută la profilul 15',
      'profile.switch.16': 'Comută la profilul 16',
      'profile.switch.17': 'Comută la profilul 17',
      'profile.switch.18': 'Comută la profilul 18',
      'profile.next': 'Profilul următor',
      'profile.prev': 'Profilul anterior',
      'profile.toggleAll': 'Comută vizualizarea tuturor profilurilor',
      'profile.create': 'Creează profil',
      'composer.send': 'Trimite mesaj',
      'composer.newline': 'Inserează linie nouă',
      'composer.steer': 'Direcționează tura în curs',
      'composer.queue': 'Pune mesajul în coadă',
      'composer.sendQueued': 'Trimite următoarea rundă din coadă',
      'composer.mention': 'Fișiere, foldere și URLs de referință',
      'composer.slash': 'Paletă de comenzi slash',
      'composer.help': 'Ajutor rapid',
      'composer.history': 'Comută fereastra flotantă / istoric',
      'composer.cancel': 'Închide fereastra flotantă · anulează rularea'
    }
  },
  language: {
    label: 'Limbă',
    description: 'Alege limba interfeței desktop.',
    saving: 'Se salvează limba…',
    saveError: 'Actualizarea limbii a eșuat',
    switchTo: 'Schimbă limba',
    searchPlaceholder: 'Caută limbi…',
    noResults: 'Nicio limbă găsită'
  },
  settings: {
    closeSettings: 'Închide setările',
    exportConfig: 'Exportă configurația',
    importConfig: 'Importă configurația',
    resetToDefaults: 'Resetează la valorile implicite',
    resetConfirm: 'Resetezi toate setările la valorile implicite OpenAmer?',
    exportFailed: 'Exportul a eșuat',
    resetFailed: 'Resetarea a eșuat',
    nav: {
      providers: 'Furnizori',
      providerAccounts: 'Conturi',
      providerApiKeys: 'Chei API',
      providerCustomEndpoints: 'Endpoint-uri personalizate',
      gateway: 'Poartă de acces',
      apiKeys: 'Instrumente și chei',
      keybinds: 'Comenzi rapide',
      keysTools: 'Instrumente',
      keysSettings: 'Setări',
      mcp: 'MCP',
      archivedChats: 'Discuții arhivate',
      about: 'Despre',
      billing: 'Facturare',
      notifications: 'Notificări',
      plugins: 'Module',
      groups: {
        chat: 'Chat și răspunsuri',
        connect: 'Acces și chei',
        behavior: 'Comportament',
        surface: 'Interfață',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Afișare',
        language: 'Limbă',
        pet: 'Însoțitor',
        theme: 'Temă'
      },
      modelViews: {
        main: 'Model principal',
        fallback: 'Modele de rezervă',
        auxiliary: 'Modele auxiliare',
        subagents: 'Subagenți',
        moa: 'Amestec de agenți'
      }
    },
    plugins: {
      title: 'Pluginuri desktop',
      blurb:
        'Extensii UI încărcate în această aplicație — incluse în build sau plasate în folderul desktop-plugins (inclusiv cele scrise de OpenAmer). Dezactivarea dezîncarcă un plugin pe loc și persistă după reporniri.',
      count: n => `${n} instalate`,
      openFolder: 'Deschide folderul de pluginuri',
      rescan: 'Rescanează',
      reveal: 'Arată în managerul de fișiere',
      enable: 'Activează',
      disable: 'Dezactivează',
      failed: 'eșuat',
      empty: 'Nu există încă pluginuri desktop instalate.',
      kinds: {
        bundled: 'inclus',
        disk: 'pe disc',
        runtime: 'Execuție'
      },
      manage: 'Gestionare plugin-uri agent'
    },
    notifications: {
      title: 'Notificări',
      intro:
        'Notificări native de desktop, separate de notificările pop-up din aplicație. Acestea sunt locale dispozitivului — fiecare computer își păstrează propriile setări.',
      enableAll: 'Activează notificările',
      enableAllDesc: 'Comutator principal. Dezactivează-l pentru a opri toate notificările de mai jos.',
      focusedHint: 'Alertele de finalizare se declanșează doar cât timp OpenAmer este în fundal.',
      kinds: {
        approval: {
          label: 'Necesită aprobare',
          description: 'O comandă așteaptă să o aprobi sau să o respingi.'
        },
        input: {
          label: 'Necesită introducere',
          description: 'OpenAmer a pus o întrebare sau are nevoie de o parolă sau un secret.'
        },
        turnDone: {
          label: 'Răspuns pregătit',
          description: 'O rundă s-a încheiat cât timp OpenAmer era în fundal.'
        },
        turnError: {
          label: 'Runda a eșuat',
          description: 'O rundă s-a încheiat cu o eroare.'
        },
        backgroundDone: {
          label: 'Sarcină din fundal finalizată',
          description: 'O comandă de terminal rulată în fundal s-a finalizat.'
        },
        credits: {
          label: 'Alerte de credite',
          description: 'Accesul la credite este în pauză sau a fost restabilit.'
        }
      },
      test: 'Trimite notificare de test',
      testTitle: 'OpenAmer',
      testBody: 'Notificările funcționează.',
      testSent:
        'Test trimis. Dacă nu apare nimic, verifică permisiunile de notificări ale sistemului și modul Focus/Do Not Disturb.',
      testUnsupported: 'Acest sistem nu acceptă notificări native.',
      completionSoundTitle: 'Sunet de finalizare',
      completionSoundDesc: 'Se redă când se termină un tur al agentului. Alege un preset și previzualizează-l aici.',
      completionSoundPreview: 'Previzualizare'
    },
    sections: {
      model: 'Model',
      chat: 'Conversație',
      appearance: 'Aspect',
      workspace: 'Spațiu de lucru',
      safety: 'Siguranță',
      memory: 'Memorie și context',
      voice: 'Voce',
      advanced: 'Avansat'
    },
    searchPlaceholder: {
      about: 'Despre OpenAmer Desktop',
      config: 'Caută setări...',
      gateway: 'Conexiune gateway...',
      keys: 'Caută chei API...',
      mcp: 'Caută servere MCP...',
      sessions: 'Caută sesiuni arhivate...'
    },
    modeOptions: {
      light: {
        label: 'Deschis',
        description: 'Suprafețe luminoase'
      },
      dark: {
        label: 'Întunecat',
        description: 'Spațiu cu strălucire redusă'
      },
      system: {
        label: 'Sistem',
        description: 'Urmărește aspectul sistemului'
      }
    },
    appearance: {
      title: 'Aspect',
      intro:
        'Acestea sunt preferințe de afișare doar pentru desktop. Modul controlează luminozitatea; tema controlează paleta de accente și stilul suprafeței de discuție.',
      colorMode: 'Mod de culoare',
      colorModeDesc: 'Alege un mod fix sau lasă OpenAmer să urmărească setările sistemului.',
      toolViewTitle: 'Afișarea apelurilor de instrumente',
      toolViewDesc: 'Produsul ascunde datele brute ale instrumentelor; Tehnic afișează intrarea/ieșirea completă.',
      uiScaleTitle: 'Scara interfeței',
      uiScaleDesc: (percent: number) =>
        `Scalează textul și comenzile în toată aplicația. Cmd/Ctrl cu +, - și 0 funcționează și ele. Curent: ${percent}%.`,
      translucencyTitle: 'Transparența ferestrei',
      translucencyDesc: 'Vezi desktopul tău prin întreaga fereastră. Doar pe macOS și Windows.',
      backdropTitle: 'Fundalul discuției',
      backdropDesc: 'Imaginea estompată a statuii din spatele conversației.',
      embedsTitle: 'Conținut încorporat',
      embedsDesc:
        'Previzualizările bogate se încarcă de pe site-uri terțe (YouTube, X, …). Întreabă afișează un substituent până permiți fiecare; Întotdeauna le încarcă automat; Dezactivat păstrează linkuri simple.',
      embedsAsk: 'Întreabă',
      embedsAlways: 'Întotdeauna',
      embedsOff: 'Dezactivat',
      embedsReset: (count: number) => `Resetare ${count} permis ${count === 1 ? 'serviciu' : 'servicii'}`,
      product: 'Produs',
      productDesc: 'Activitate prietenoasă a instrumentelor cu rezumate concise.',
      technical: 'Tehnic',
      technicalDesc: 'Include argumente/rezultate brute și detalii de nivel scăzut.',
      themeTitle: 'Temă',
      themeDesc: 'Doar palete desktop. Modul selectat se aplică deasupra.',
      themeProfileNote: profile => `Salvat pentru profilul ${profile} — fiecare profil își păstrează propria temă.`,
      installTitle: 'Instalează din VS Code',
      installDesc:
        'Lipește un ID de extensie Marketplace (ex. dracula-theme.theme-dracula) pentru a-i transforma tema de culori într-o paletă desktop.',
      installPlaceholder: 'publicator.extensie',
      installButton: 'Instalează',
      installing: 'Se instalează…',
      installError: 'Nu s-a putut instala acea temă.',
      installed: name => `„${name}” instalat.`,
      removeTheme: 'Elimină tema',
      importedBadge: 'Importat',
      pet: {
        title: 'Mascotă',
        intro:
          'Adoptă o mascotă animată petdex care plutește peste aplicație și reacționează la ce face OpenAmer — rulează cât timp se execută instrumentele, sărbătorește la succes, se întristează la erori.',
        restartHint:
          'Mascotele au nevoie de o repunere rapidă în funcțiune — aplicația care rulează a fost pornită înainte de adăugarea acestei funcții. Închide și redeschide OpenAmer, apoi revino aici.',
        on: 'Activat',
        off: 'Dezactivat',
        scaleTitle: 'Dimensiune',
        scaleDesc: 'Redimensionează mascotă flotantă. Se aplică imediat peste tot.',
        roamTitle: 'Rătaci',
        roamDesc: 'Lasă animalul să plimbe fereastra singur în timp ce stai inactiv.',
        chooseTitle: 'Alege un animal',
        chooseDesc: 'Alegerea unuia îl instalează (dacă este necesar) și îl face activ.',
        searchPlaceholder: 'Caută animale…',
        unreachable: 'Nu s-a putut accesa galeria petdex. Verifică-ți conexiunea și reia deschiderea acestei pagini.',
        noMatch: query => `Niciun animal nu corespunde "${query}".`,
        installedTag: 'instalat',
        generatedTag: 'Generat',
        countCapped: (cap, total) => `Se afișează ${cap} din ${total} — tastează pentru a restrânge rezultatele.`,
        count: n => `${n} animal de companie${n === 1 ? 'animal' : 'animale'}.`,
        uninstall: name => `Dezinstalează ${name}`,
        delete: name => `Șterge ${name}`,
        deleteTitle: name => `Ștergi ${name}?`,
        deleteBody: 'Aceasta șterge definitiv animalul — nu mai poate fi reinstalat.',
        deleteConfirm: 'Șterge',
        rename: name => `Redenumește ${name}`,
        renameTitle: 'Redenumește animalul',
        renamePlaceholder: 'Numește-ți animalul',
        renameSave: 'Salvează',
        exportPet: name => `Exportă ${name}`,
        adoptFailed: slug => `Nu s-a putut adopta ${slug}`,
        uninstallFailed: slug => `Nu s-a putut dezinstala ${slug}`,
        renameFailed: slug => `Nu s-a putut redenumi ${slug}`,
        exportFailed: slug => `Nu s-a putut exporta ${slug}`,
        noneAvailable: 'Nu există animăluțe de pornit acum.',
        turnOnFailed: 'Nu s-a putut porni animăluțul.',
        turnOffFailed: 'Nu s-a putut opri animăluțul.'
      },
      themeDescriptions: {
        cyberpunk: 'Verde neon pe negru — terminal matrix',
        ember: 'Crimson cald și bronz — atmosferă de forjă',
        midnight: 'Violet-albastru intens cu accente reci',
        mono: 'Grayscale curat — minimal și concentrat',
        openamer: 'Neutrale sticlă cu accente albastre OpenAmer',
        'openamer-2026': 'Gri-uri neutre, acțiuni aproape negre, compozitor tip pastilă — standardul 2026',
        slate: 'Slate albastru rece — temă de dezvoltator concentrată',
        'openamer-2027': 'Pânză de hârtie stratificată, negru obsidian, un singur semnal albastru — standardul 2027'
      },
      themeSearchPlaceholder: 'Caută temele tale sau în VS Code Marketplace…',
      themeMarketplaceTag: 'Din VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Versiune ${value}`,
      versionUnavailable: 'Versiune indisponibilă',
      updates: 'Actualizări',
      checkNow: 'Verifică acum',
      checking: 'Se verifică…',
      seeWhatsNew: 'Vezi noutățile',
      updateNow: 'Actualizează acum',
      releaseNotes: 'Note de versiune',
      onLatest: 'Ești pe cea mai recentă versiune.',
      installing: 'O actualizare se instalează acum.',
      cantUpdate: 'Această versiune nu se poate actualiza din interiorul aplicației.',
      cantReach: 'Nu am putut contacta serverul de actualizări.',
      tapCheck: 'Atinge „Verifică acum” pentru a căuta actualizări.',
      updateReady: count =>
        `O nouă actualizare este pregătită (${count} ${count === 1 ? 'modificare' : 'modificări'} inclusă).`,
      lastChecked: age => `Ultima verificare ${age}`,
      justNowSuffix: ' · chiar acum',
      automaticUpdates: 'Actualizări automate',
      automaticUpdatesDesc: 'OpenAmer verifică automat actualizările în fundal și te anunță când una este gata.',
      branchCommit: (branch, commit) => `Ramură ${branch} · Commit ${commit}`,
      never: 'niciodată',
      justNow: 'chiar acum',
      minAgo: count => `acum ${count} min`,
      hoursAgo: count => `acum ${count} ore`,
      daysAgo: count => `acum ${count} zile`
    },
    config: {
      none: 'Niciunul',
      noneParen: '(niciunul)',
      builtinOnly: 'Doar încorporat',
      notSet: 'Nesetat',
      commaSeparated: 'valori separate prin virgulă',
      loading: 'Se încarcă configurația OpenAmer...',
      emptyTitle: 'Nimic de configurat',
      emptyDesc: 'Această secțiune nu are setări reglabile.',
      failedLoad: 'Setările nu s-au putut încărca',
      autosaveFailed: 'Salvarea automată a eșuat',
      imported: 'Configurație importată',
      invalidJson: 'Config JSON invalid',
      keepAwakeTitle: 'Menține computerul treaz',
      keepAwakeDesc:
        'Împiedică acest calculator să adoarmă pentru ca rulările lungi sau peste noapte să continue. Afișajul poate fi totuși estompat.'
    },
    credentials: {
      pasteKey: 'Lipește cheia',
      pasteLabelKey: label => `Lipește cheia ${label}`,
      optional: 'Opțional',
      enterValueFirst: 'Introdu o valoare mai întâi.',
      couldNotSave: 'Nu s-a putut salva acreditarea.',
      remove: 'Elimină',
      getKey: 'Obține o cheie',
      saving: 'Se salvează'
    },
    envActions: {
      actionsFor: label => `Acțiuni pentru ${label}`,
      credentialActions: 'Acțiuni pentru acreditare',
      manageInKeys: 'Gestionează în Chei API',
      docs: 'Documentație',
      hideValue: 'Ascunde valoarea',
      revealValue: 'Arată valoarea',
      replace: 'Înlocuiește',
      set: 'Setează',
      clear: 'Golește'
    },
    gateway: {
      loading: 'Se încarcă setările gateway-ului...',
      unavailableTitle: 'Setările gateway-ului nu sunt disponibile',
      unavailableDesc: 'Puntea IPC desktop nu expune setările gateway-ului.',
      title: 'Conexiune gateway',
      envOverride: 'suprascriere mediu',
      intro:
        'OpenAmer Desktop pornește implicit propriul gateway local. Folosește un gateway la distanță când vrei ca această aplicație să controleze un backend OpenAmer deja pornit pe altă mașină sau în spatele unui proxy de încredere. Alege un profil mai jos pentru a-i atribui propriul host la distanță.',
      appliesTo: 'Se aplică la',
      allProfiles: 'Toate profilurile',
      defaultConnection: 'Conexiunea implicită pentru fiecare profil care nu are propria suprascriere.',
      profileConnection: profile =>
        `Conexiune folosită doar când “${profile}” este profilul activ. Alege opțiunea Folosește gateway implicit pentru a elimina suprascrierea.`,
      envOverrideTitle: 'Variabilele de mediu controlează această sesiune desktop.',
      envOverrideDesc:
        'Golește OPENAMER_DESKTOP_REMOTE_URL și OPENAMER_DESKTOP_REMOTE_TOKEN pentru a folosi setarea salvată mai jos.',
      modeTitle: 'Mod de conectare',
      localTitle: 'Gateway local',
      localDesc:
        'Pornește un backend OpenAmer privat pe localhost. Aceasta este opțiunea implicită și funcționează offline.',
      inheritTitle: 'Folosește gateway implicit',
      inheritDesc: 'Elimină suprascrierea acestui profil și folosește conexiunea implicită.',
      remoteTitle: 'Gateway la distanță',
      remoteDesc: 'Conectează acest shell desktop la un backend OpenAmer la distanță.',
      remoteAuthHint:
        'Gateway-urile găzduite folosesc OAuth sau un nume de utilizator și o parolă; cele auto-găzduite pot folosi un token de sesiune.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Conectează-te o dată la OpenAmer Cloud și alege dintre agenții din contul tău — nu trebuie să lipești niciun URL.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Conectează-te la OpenAmer Cloud',
      cloudSignedIn: 'Conectat la OpenAmer Cloud',
      cloudNeedsSignIn: 'Conectează-te la OpenAmer Cloud pentru a descoperi agenții din contul tău.',
      cloudSignedInDesc: 'Ești conectat. Alege un agent mai jos; sesiunea se reîmprospătează automat.',
      cloudAgentsTitle: 'Agenții tăi',
      cloudOrgPickerTitle: 'Alege o organizație',
      cloudOrgSelect: 'Selectează',
      cloudOrgChange: 'Schimbă organizația',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Se încarcă agenții tăi…',
      cloudNoAgents: {
        before: 'Nu s-au găsit agenți în acest cont. Creează unul în ',
        linkText: 'Portal OpenAmer',
        after: ', apoi reîmprospătează.'
      },
      cloudRefresh: 'Reîmprospătează',
      cloudConnect: 'Conectează',
      cloudConnecting: 'Se conectează…',
      cloudDiscoverFailed: 'Nu s-au putut încărca agenții tăi OpenAmer Cloud',
      cloudConnectFailed: 'Nu s-a putut conecta la acel agent',
      cloudSignInFailed: 'Autentificarea în OpenAmer Cloud a eșuat',
      cloudSignedOutTitle: 'Deconectat de la OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesiunea OpenAmer Cloud a fost ștearsă.',
      cloudConnectedTitle: 'Conectat',
      cloudConnectedPill: 'Conectat',
      cloudConnectedTo: name => `Conectat la ${name}.`,
      cloudAgentProvisioning: 'Se configurează…',
      cloudStatusLabel: status => `Stare: ${status}`,
      remoteUrlTitle: 'URL remot',
      remoteUrlDesc:
        'URL de bază pentru backendul panoului de control la distanță. Prefixele de cale sunt acceptate, de exemplu /openamer.',
      probing: 'Se verifică modul de autentificare al acestui gateway…',
      probeError:
        'Nu se poate contacta încă acest gateway. Verifică URL-ul — metoda de autentificare va apărea după ce răspunde.',
      signedIn: 'Autentificat',
      signIn: 'Autentificare',
      signOut: 'Deconectare',
      signInWith: provider => `Autentificare cu ${provider}`,
      authTitle: 'Autentificare',
      authSignedInPassword:
        'Acest gateway folosește un nume de utilizator și o parolă. Ești autentificat; sesiunea se reîmprospătează automat.',
      authSignedInOauth: 'Acest gateway folosește OAuth. Ești autentificat; sesiunea se reîmprospătează automat.',
      authNeedsPassword:
        'Acest gateway folosește un nume de utilizator și o parolă. Autentifică-te pentru a autoriza această aplicație desktop.',
      authNeedsOauth: provider =>
        `Acest gateway folosește OAuth. Autentifică-te cu ${provider} pentru a autoriza această aplicație desktop.`,
      tokenTitle: 'Token de sesiune',
      tokenDesc:
        'Tokenul de sesiune al panoului de control folosit pentru accesul REST și WebSocket. Lasă gol pentru a păstra tokenul salvat.',
      existingToken: value => `Token existent ${value}`,
      savedToken: 'salvat',
      pasteSessionToken: 'Lipește tokenul de sesiune',
      testRemote: 'Testează remote',
      saveForRestart: 'Salvează pentru următoarea repornire',
      saveAndReconnect: 'Salvează și reconectează',
      diagnostics: 'Diagnosticare',
      diagnosticsDesc: 'Afișează desktop.log în managerul de fișiere — util când gateway-ul nu pornește.',
      openLogs: 'Deschide jurnalele',
      incompleteTitle: 'Gateway remote incomplet',
      incompleteSignIn: 'Introdu un URL remote și autentifică-te înainte de a trece la remote.',
      incompleteToken: 'Introdu un URL remote și un token de sesiune înainte de a trece la remote.',
      incompleteSignInTest: 'Introdu un URL remote și autentifică-te înainte de testare.',
      incompleteTokenTest: 'Introdu un URL remote și un token de sesiune înainte de testare.',
      enterUrlFirst: 'Introdu mai întâi un URL remote.',
      restartingTitle: 'Repornire conexiune gateway',
      savedTitle: 'Setări gateway salvate',
      restartingMessage: 'OpenAmer Desktop se va reconecta folosind setările salvate — shell-ul rămâne deschis.',
      savedMessage: 'Salvat pentru următoarea repornire.',
      connectedTo: (baseUrl, version) => `Conectat la ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remote accesibil',
      signedOutTitle: 'Deconectat',
      signedOutMessage: 'Sesiunea gateway remote a fost ștearsă.',
      failedLoad: 'Eroare la încărcarea setărilor gateway',
      signInFailed: 'Autentificare eșuată',
      signOutFailed: 'Deconectarea a eșuat',
      testFailed: 'Testarea gateway-ului la distanță a eșuat',
      applyFailed: 'Nu s-au putut aplica setările gateway-ului',
      saveFailed: 'Nu s-au putut salva setările gateway-ului',
      sshTitle: 'Conectare prin SSH',
      sshDesc:
        'OpenAmer este lansat pe mașina la distanță prin SSH și tunelat către această aplicație — nimic de pornit sau expus manual. Necesită acces SSH funcțional bazat pe chei la gazdă.',
      sshTrustHint:
        'Prima cheie de gazdă prezentată este considerată de încredere și fixată; modificările ulterioare sunt refuzate.',
      sshHostTitle: 'Gazdă',
      sshHostDesc: 'utilizator@gazdă, sau un alias Host din ~/.ssh/config.',
      sshHostPick: 'Selectați o gazdă…',
      sshHostPickTitle: 'Gazdă',
      sshHostPickDesc: 'Un alias Host din ~/.ssh/config, sau Personalizat pentru a tasta unul.',
      sshHostCustom: 'Personalizat (introduceți manual)…',
      sshUserTitle: 'Utilizator',
      sshUserDesc: 'Gol = ~/.ssh/config sau utilizatorul curent.',
      sshUserPlaceholder: 'din ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Gol = 22 sau portul din ~/.ssh/config.',
      sshKeyTitle: 'Fișier de identitate',
      sshKeyDesc: 'Calea cheii private. Gol = ssh-agent sau ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Cale OpenAmer (opțional)',
      sshOpenAmerPathDesc: 'Calea completă către binarul openamer de pe hostul la distanță. Gol = detectare automată.',
      sshOpenAmerPathPlaceholder: 'detectare automată',
      sshTestConnection: 'Testare SSH',
      sshConnect: 'Conectează',
      sshButtonsHint: 'Salvarea se aplică la următoarea lansare. Conectarea reconectează acum.',
      sshReachable: (host, platform) => `Accesibil: ${host} (${platform}) — OpenAmer găsit`,
      sshIncompleteHost: 'Introdu un host SSH înainte de conectare.',
      sshErrUnreachable: 'Hostul nu a putut fi accesat prin SSH. Verifică hostul, portul și rețeaua.',
      sshErrAuth:
        'Autentificarea SSH a eșuat. Încarcă cheia în ssh-agent (ssh-add) sau setează un IdentityFile în ~/.ssh/config — OpenAmer rulează ssh neinteractiv.',
      sshErrHostKey:
        'Cheia hostului s-a SCHIMBAT de la ultima conectare. Verifică dacă este de așteptat, apoi rulează ssh-keygen -R <host> și reconectează-te.',
      sshErrNotInstalled:
        'OpenAmer nu este instalat pe hostul la distanță. Instalează-l acolo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) sau setează calea OpenAmer.',
      sshErrPlatform:
        'Platformă la distanță neacceptată. Modul SSH OpenAmer Desktop acceptă hosturi la distanță Linux, macOS și Windows.',
      sshErrTimeout: 'Conexiunea SSH a depășit timpul limită. Este posibil ca hostul să fie inaccesibil sau adormit.',
      sshErrUpdateRequired: 'Actualizează OpenAmer pe hostul la distanță înainte de a te conecta prin Desktop SSH.',
      sshErrUnknown: 'Conexiunea SSH a eșuat.'
    },
    keys: {
      loading: 'Se încarcă cheile API și acreditările...',
      failedLoad: 'Cheile API nu au putut fi încărcate',
      empty: 'Nu există nimic configurat în această categorie încă.'
    },
    mcp: {
      loading: 'Se încarcă serverele MCP...',
      failedLoad: 'Configurația MCP nu s-a putut încărca',
      nameRequiredTitle: 'Nume obligatoriu',
      nameRequiredMessage: 'Dați o cheie de configurare acestui server MCP.',
      objectRequired: 'Configurația serverului trebuie să fie un obiect JSON',
      invalidJson: 'JSON MCP invalid',
      saveFailed: 'Salvarea a eșuat',
      removeFailed: 'Eliminarea a eșuat',
      gatewayUnavailableTitle: 'Gateway indisponibil',
      gatewayUnavailableMessage: 'Reconectați gateway-ul înainte de a reîncărca MCP.',
      reloadedTitle: 'Instrumentele MCP au fost reîncărcate',
      reloadedMessage: 'Schemele noilor instrumente se aplică la ture noi.',
      reloadFailed: 'Reîncărcarea MCP a eșuat',
      savedTitle: 'Serverul MCP a fost salvat',
      savedMessage: name => `${name} se aplică după reîncărcarea MCP.`,
      newServer: 'Server nou',
      reload: 'Reîncarcă MCP',
      reloading: 'Se reîncarcă...',
      emptyTitle: 'Niciun server MCP',
      emptyDesc: 'Adăugați un server stdio sau HTTP pentru a expune instrumente MCP.',
      disabled: 'dezactivat',
      editServer: 'Editează serverul',
      name: 'Nume',
      serverJson: 'JSON server',
      remove: 'Elimină',
      saveServer: 'Salvează serverul',
      test: 'Testează conexiunea',
      testing: 'Se testează...',
      testOk: count => `Conectat — ${count} ${count === 1 ? 'instrument' : 'instrumente'} disponibil`,
      testFailed: 'Conexiunea a eșuat',
      enableServer: name => `Activează ${name}`,
      disableServer: name => `Dezactivează ${name}`,
      serverEnabled: name => `${name} activat — se aplică sesiunilor noi.`,
      serverDisabled: name => `${name} dezactivat — se aplică sesiunilor noi.`,
      toggleFailed: name => `Comutarea ${name} a eșuat`,
      tabServers: 'Servere',
      tabCatalog: 'Catalog',
      catalogLoading: 'Se încarcă catalogul MCP...',
      catalogLoadFailed: 'Catalogul MCP nu s-a putut încărca',
      catalogEmpty: 'Nu există intrări în catalog.',
      catalogInstalled: 'Instalat',
      catalogEnabled: 'Activat',
      catalogNeedsInstall: 'Necesită compilare',
      catalogInstall: 'Instalează',
      catalogInstalling: 'Se instalează...',
      catalogInstallStarted: name => `Se instalează ${name}... se aplică sesiunilor noi la finalizare.`,
      catalogInstallFailed: name => `Instalarea ${name} a eșuat`,
      catalogEnvPrompt: name => `${name} necesită credențiale`,
      catalogEnvRequired: 'Completează valorile necesare înainte de instalare.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activat`,
      statusConnecting: 'Se conectează…',
      statusNeedsAuth: 'Necesită autentificare',
      statusError: 'Eroare',
      statusOff: 'Oprit',
      allServers: 'Toate serverele',
      authenticatedTitle: 'Autentificat',
      authenticatedMessage: (server, count) => `${server}: ${count} unelte`,
      waitingForBrowser: 'Se așteaptă browserul…',
      authenticate: 'Autentifică-te',
      unsavedConnect: 'Nesalvat — salvează mcp.json pentru conectare.',
      enableTool: tool => `Activează ${tool}`,
      disableTool: tool => `Dezactivează ${tool}`,
      noOutput: 'Nicio ieșire încă.'
    },
    model: {
      loading: 'Se încarcă configurația modelului...',
      appliesDesc:
        'Se aplică sesiunilor noi. Folosiți selectorul de model din compozitor pentru a schimba rapid chatul activ.',
      provider: 'Furnizor',
      model: 'Model',
      applying: 'Se aplică...',
      defaultsLabel: 'Valori implicite',
      reasoning: 'Raționament',
      reasoningOff: 'Oprit',
      defaultsFailed: 'Salvarea valorilor implicite ale modelului a eșuat',
      auxiliaryTitle: 'Modele auxiliare',
      resetAllToMain: 'Resetează tot la principal',
      auxiliaryDesc:
        'Sarcinile auxiliare rulează implicit pe modelul principal. Atribuiți un model dedicat oricărei sarcini pentru a suprascrie.',
      setToMain: 'Setează la principal',
      change: 'Schimbă',
      autoUseMain: 'auto · folosește modelul principal',
      providerDefault: '(implicit furnizor)',
      fallbackAdd: 'Adaugă rezervă',
      fallbackEmpty: 'Niciun model de rezervă — se folosește modelul implicit, cu excepția cazului în care eșuează.',
      notInCatalog: 'nu apare în lista de modele a acestui furnizor — apelurile pot reveni la o rezervă.',
      tasks: {
        vision: {
          label: 'Viziune',
          hint: 'Analiză imagini'
        },
        web_extract: {
          label: 'Extragere web',
          hint: 'Rezumare pagini'
        },
        compression: {
          label: 'Compresie',
          hint: 'Compactarea contextului'
        },
        skills_hub: {
          label: 'Hub de competențe',
          hint: 'Căutare de competențe'
        },
        approval: {
          label: 'Aprobare',
          hint: 'Aprobare automată inteligentă'
        },
        mcp: {
          label: 'MCP',
          hint: 'Rutarea instrumentelor MCP'
        },
        title_generation: {
          label: 'Generare titlu',
          hint: 'Titluri de sesiune'
        },
        curator: {
          label: 'Curator',
          hint: 'Revizuirea utilizării competențelor'
        }
      },
      moaDesc:
        'Configurează presetări denumite care apar ca modele în furnizorul Mixture of Agents. Agregatorul este modelul activ — rulează fiecare pas al buclei de instrumente, iar cea mai mare parte a costului rulării este facturată furnizorului său.',
      staleAux: (count, names, provider) =>
        `${count}O sarcină auxiliară${count === 1 ? '' : 's'} (${names}) rulează în continuare pe ${provider}, nu pe modelul tău principal.`,
      otherProviders: 'alți furnizori',
      setDefault: 'Setează implicit',
      addPreset: 'Adaugă presetare',
      addReference: 'Adaugă model de referință',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Conectează un cont',
      haveApiKey: 'Ai o cheie API în schimb?',
      intro:
        'Autentifică-te cu un abonament — fără cheie API de copiat. OpenAmer se ocupă de autentificarea în browser, direct în aplicație.',
      connected: 'Conectat',
      collapse: 'Restrânge',
      connectAnother: 'Conectează alt furnizor',
      otherProviders: 'Alți furnizori',
      disconnect: 'Deconectează',
      disconnectInTerminal: 'Deconectare (rulează comanda de eliminare în terminal)',
      removeConfirm: provider => `Elimini ${provider}?`,
      removeExternalGeneric: provider => `${provider} este gestionat de propriul CLI — elimină-l acolo.`,
      removeKeyManaged: provider => `${provider} este configurat dintr-o cheie API. Elimină-l din Cheile API.`,
      removeTerminalConfirm: (provider, command) =>
        `Deconectezi ${provider}? Se rulează "${command}" în terminal pentru a șterge credențialele.`,
      removeTerminalRunning: provider => `Se rulează ${provider} deconectare în terminal…`,
      removedTitle: 'Cont eliminat',
      removedMessage: provider => `${provider} a fost eliminat.`,
      failedRemove: provider => `Nu s-a putut elimina ${provider}`,
      noProviderKeys: 'Nu sunt disponibile chei API pentru furnizori.',
      searchKeys: 'Caută furnizori…',
      noKeysMatch: 'Niciun furnizor nu corespunde căutării.',
      localEndpoint: {
        title: 'Endpoint local / personalizat',
        description: 'Îndreptați OpenAmer spre orice endpoint compatibil OpenAI (Zyphra, vLLM, llama.cpp, Ollama etc.).'
      },
      loading: 'Se încarcă furnizorii...'
    },
    sessions: {
      loading: 'Se încarcă sesiunile arhivate…',
      archivedTitle: 'Sesiuni arhivate',
      archivedIntro:
        'Conversațiile arhivate sunt ascunse din bara laterală, dar își păstrează toate mesajele. Ctrl/⌘-clic pe o conversație din bara laterală pentru a o arhiva.',
      emptyArchivedTitle: 'Nimic arhivat',
      emptyArchivedDesc: 'Arhivează un chat pentru a-l ascunde aici.',
      unarchive: 'Scoate din arhivă',
      deletePermanently: 'Ștergere permanentă',
      messages: count => `${count} ${count === 1 ? 'mesaj' : 'mesaje'}`,
      restored: 'Restaurat',
      deleteConfirm: title => `Ștergi definitiv "${title}"? Această acțiune nu poate fi anulată.`,
      autoArchiveTitle: 'Arhivează automat chaturile inactive',
      autoArchiveDesc:
        'Arhivează automat chaturile în care nu ai intrat de ceva vreme. Chaturile fixate nu sunt niciodată arhivate și nu se șterge nimic — chaturile arhivate doar se mută aici.',
      autoArchiveDaysLabel: 'Arhivează după',
      autoArchiveDaysUnit: 'zile de inactivitate',
      autoArchiveFailed: 'Nu s-a putut actualiza arhivarea automată',
      defaultDirTitle: 'Director proiect implicit',
      defaultDirDesc:
        'Sesiunile noi încep în acest folder, dacă nu alegeți altul. Lăsați-l nesetat pentru a folosi directorul home.',
      defaultDirUpdated:
        'Directorul proiect implicit a fost actualizat — începeți un chat nou (Ctrl/⌘+N) pentru a aplica modificările',
      defaultsTo: label => `Implicit este ${label}.`,
      change: 'Schimbă',
      choose: 'Alege',
      clear: 'Șterge',
      notSet: 'Nesetat',
      failedLoad: 'Sesiunile arhivate nu au putut fi încărcate',
      unarchiveFailed: 'Dezarhivare eșuată',
      deleteFailed: 'Ștergere eșuată',
      updateDirFailed: 'Directorul implicit nu a putut fi actualizat',
      clearDirFailed: 'Directorul implicit nu a putut fi golit'
    },
    toolsets: {
      loadingConfig: 'Se încarcă configurarea',
      savedTitle: 'Credențiale salvate',
      savedMessage: key => `${key} actualizat.`,
      removedTitle: 'Credențiale eliminate',
      removedMessage: key => `${key} eliminat.`,
      failedSave: key => `Salvare eșuată pentru ${key}`,
      failedRemove: key => `Eliminare eșuată pentru ${key}`,
      failedReveal: key => `Afișare eșuată pentru ${key}`,
      removeConfirm: key => `Elimină ${key} din .env?`,
      set: 'Setare',
      notSet: 'Nesetat',
      selectedTitle: 'Provider selectat',
      selectedMessage: provider => `${provider} este acum activ.`,
      failedSelect: provider => `Nu s-a putut selecta ${provider}`,
      failedLoad: 'Configurația instrumentului nu a putut fi încărcată',
      noProviderOptions:
        'Acest set de instrumente nu are opțiuni de furnizor — activează-l și funcționează cu configurația ta actuală.',
      noProviders: 'Niciun furnizor nu este disponibil momentan pentru acest set de instrumente.',
      ready: 'Pregătit',
      needsSignIn: 'Necesită autentificare',
      needsSetup: 'Necesită configurare',
      openamerIncluded: 'Inclus în abonamentul OpenAmer — autentifică-te în OpenAmer Portal pentru a-l activa.',
      openamerAuthNeededTitle: 'Conectare la OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} este salvat, dar nu se va activa până nu vă conectați la OpenAmer Portal.`,
      openamerAuthSignIn: 'Conectare',
      openamerAuthDoneTitle: 'OpenAmer Portal conectat',
      openamerAuthDoneMessage: 'Backend-urile abonamentului sunt acum active.',
      openamerAuthFailed: 'Conectarea la OpenAmer Portal nu s-a finalizat',
      noApiKeyRequired: 'Nu este necesară o cheie API.',
      postSetupHint: step =>
        `Acest backend necesită o instalare unică (${step}). Rulează pe această mașină — poate dura câteva minute.`,
      postSetupInstalledHint: 'Instalat. Rulați din nou configurarea doar dacă ceva nu funcționează.',
      postSetupRun: 'Rulați configurarea',
      postSetupRerun: 'Rulați din nou configurarea',
      postSetupInstalled: 'Instalat',
      postSetupRunning: 'Se instalează…',
      postSetupStarting: 'Se pornește…',
      postSetupCompleteTitle: 'Configurare finalizată',
      postSetupCompleteMessage: step => `${step} instalat.`,
      postSetupErrorTitle: 'Configurarea s-a încheiat cu erori',
      postSetupErrorMessage: step => `Verifică jurnalul ${step}.`,
      postSetupFailed: step => `Nu s-a putut rula configurarea ${step}`,
      webSearchActive: backend => `Căutare: ${backend}`,
      webExtractActive: backend => `Extragere: ${backend}`,
      webCapabilityUnset: 'nesetat',
      webUseForSearch: 'Folosește pentru căutare',
      webUseForExtract: 'Folosește pentru extragere',
      webUsedForSearch: 'Backend de căutare',
      webUsedForExtract: 'Backend de extragere',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} gestionează acum web ${capability}.`,
      failedSelectCapability: provider => `Nu s-a putut seta ${provider}`,
      loadingModels: 'Se încarcă catalogul de modele...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modele'}`,
      modelInUse: 'În uz',
      modelDefault: 'implicit',
      modelInactiveHint: 'Selectează mai întâi acest backend pentru a-i schimba modelul.',
      modelSelectedTitle: 'Model selectat',
      modelSelectedMessage: model => `${model} se aplică sesiunilor noi.`,
      failedSelectModel: model => `Nu s-a putut selecta ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend de execuție',
        loading: 'Se verifică backend-urile de execuție…',
        failedLoad: 'Nu s-au putut încărca backend-urile terminalului',
        ready: 'Pregătit',
        needsSetup: 'Necesită configurare',
        unavailable: 'Indisponibil',
        inUse: 'În uz',
        selectedTitle: 'Backend selectat',
        selectedMessage: backend => `Comenzile din terminal rulează acum prin ${backend}. Se aplică sesiunilor noi.`,
        failedSelect: backend => `Selectarea ${backend} a eșuat`,
        needsSetupHint: 'Poți selecta acest backend acum — comenzile vor eșua până la finalizarea configurării.'
      }
    },
    customEndpoints: {
      title: 'Puncte de acces personalizate',
      delete: 'Șterge punctul de acces',
      emptyTitle: 'Niciun punct de acces personalizat',
      emptyDesc: 'Adaugă mai jos un punct de acces compatibil OpenAI.',
      providerId: 'ID furnizor',
      endpointUrl: 'URL endpoint',
      defaultModel: 'Model implicit',
      apiKey: 'Cheie API',
      useForNewChats: 'Folosește pentru conversații noi',
      discover: 'Descoperă modele',
      newEndpoint: 'Endpoint nou'
    },
    computerUse: {
      checking: 'Se verifică starea utilizării computerului…',
      installHint: 'Instalează backendul cua-driver mai jos pentru a controla această mașină.',
      screenRecording: 'Înregistrare ecran',
      driverHealth: 'Starea driverului',
      ready: 'Utilizarea computerului este pregătită. Cere agentului să captureze o aplicație și să facă clic.'
    },
    uninstall: {
      dangerZone: 'Zonă periculoasă',
      confirm: 'Confirmă dezinstalarea',
      action: 'Dezinstalează OpenAmer',
      guiTitle: 'Dezinstalează doar GUI-ul Chat',
      guiDesc: 'Elimină această aplicație desktop. Agentul OpenAmer, configurația și conversațiile rămân.',
      guiConsequence: 'GUI-ul Chat desktop (această aplicație și datele sale)',
      liteTitle: 'Dezinstalează GUI + agent, păstrează datele mele',
      liteDesc:
        'Elimină aplicația și agentul OpenAmer, dar păstrează configurația, conversațiile și secretele pentru o reinstalare viitoare.',
      liteConsequence: 'GUI-ul Chat și agentul OpenAmer (configurația, conversațiile și secretele sunt păstrate)',
      fullTitle: 'Dezinstalează tot',
      fullDesc:
        'Elimină aplicația, agentul și toate datele utilizatorului - configurația, conversațiile, sarcinile programate, secretele, jurnalele.',
      fullConsequence:
        'TOT - GUI-ul Chat, agentul OpenAmer și toată configurația, conversațiile, secretele și jurnalele tale'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag de reumplere automată',
      reloadTo: 'Reîncarcă la',
      reloadToAria: 'Sumă de reîncărcare automată',
      turnOffQuestion: 'Oprești reîncărcarea automată?',
      turnOff: 'Oprește',
      disable: 'Dezactivează',
      openVerification: 'Deschide pagina de verificare',
      dismiss: 'Închide',
      waiting: 'Se așteaptă linkul de verificare…',
      verifyToContinue: 'Verifică pentru a continua',
      openPortal: 'Deschide portalul',
      currentPlan: 'Plan actual',
      scheduled: 'Programat',
      downgrade: 'Retrogradare',
      backToBilling: 'Înapoi la facturare',
      plans: 'Planuri',
      noPlans: 'Momentan nu există planuri disponibile pentru schimbare.',
      tryAgain: 'Încearcă din nou'
    },
    memoryProvider: {
      loadFailed: error => `Setările furnizorului de memorie nu au putut fi încărcate: ${error}`,
      retry: 'Reîncearcă',
      loading: 'Se încarcă setările furnizorului de memorie...',
      settingsTitle: label => `Setări ${label}`,
      pillSet: label => `${label} setat`,
      pillUnset: label => `${label} nesetat`,
      fullConfig: 'Configurație completă…'
    }
  },
  skills: {
    tabSkills: 'Abilități',
    tabToolsets: 'Instrumente',
    tabMcp: 'MCP',
    tabHub: 'Răsfoiește Hub',
    all: 'Toate',
    searchSkills: 'Caută abilități...',
    searchToolsets: 'Caută instrumente...',
    refresh: 'Actualizează abilitățile',
    refreshing: 'Se actualizează abilitățile',
    loading: 'Se încarcă funcționalitățile...',
    noSkillsTitle: 'Nu s-au găsit abilități',
    noSkillsDesc: 'Încearcă o căutare mai amplă sau altă categorie.',
    noToolsetsTitle: 'Nu s-au găsit seturi de instrumente',
    noToolsetsDesc: 'Încearcă o căutare mai amplă.',
    noDescription: 'Fără descriere.',
    configured: 'Configurat',
    needsKeys: 'Necesită chei',
    visionModelHint:
      'Viziunea folosește configurația modelului auxiliar — modelul compatibil cu imagini se alege acolo, nu pentru fiecare furnizor aici.',
    visionModelLink: 'Alegeți modelul de viziune în Setări → Modele',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} seturi de instrumente activate`,
    configureToolset: label => `Configurează ${label}`,
    toggleToolset: label => `Comută setul de instrumente ${label}`,
    skillsLoadFailed: 'Încărcarea abilităților a eșuat',
    toolsetsRefreshFailed: 'Actualizarea seturilor de instrumente a eșuat',
    skillEnabled: 'Abilitate activată',
    skillDisabled: 'Abilitate dezactivată',
    toolsetEnabled: 'Set de instrumente activat',
    toolsetDisabled: 'Set de instrumente dezactivat',
    appliesToNewSessions: name => `${name} se aplică sesiunilor noi.`,
    failedToUpdate: name => `Actualizarea ${name} a eșuat`,
    sortMostUsed: 'Cele mai folosite',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Cele mai folosite',
    sortLeastUsedAsc: '↑ Cele mai puțin folosite',
    enableAll: 'Activează toate',
    disableAll: 'Dezactivează toate',
    disableUnused: 'Dezactivează cele neutilizate',
    bulkUpdated: count => `Actualizat ${count} ${count === 1 ? 'element' : 'elemente'} pentru sesiuni noi.`,
    bulkNoChange: 'Nimic de modificat.',
    usageCount: count => `folosit ${count}×`,
    provenance: {
      agent: 'Învățat',
      bundled: 'Integrat',
      hub: 'Centru'
    },
    emptyNoneFound: noun => `Nu s-a găsit niciun ${noun}`,
    emptyNothingMatches: query => `Nimic nu corespunde „${query}”.`,
    emptyNoneAvailable: noun => `Niciun ${noun} disponibil deocamdată.`,
    changesApplyNewSessions: 'Modificările se aplică sesiunilor noi.',
    skillUpdated: 'Abilitate actualizată',
    edit: 'Editează',
    archive: 'Arhivează',
    skillArchivedTitle: 'Abilitate arhivată',
    skillArchivedMessage: 'Se poate restaura cu openamer curator restore.',
    hub: {
      searchPlaceholder: 'Caută în hubul de abilități',
      search: 'Caută',
      searching: 'Se caută...',
      connectingHubs: 'Se conectează la huburile de abilități...',
      connectedHubs: 'Huburi conectate:',
      featured: 'Abilități recomandate',
      landingHint:
        'Caută în hub pentru a explora abilități instalabile din indexul oficial, GitHub și sursele comunității.',
      noResults: 'Nu s-au găsit abilități potrivite în hub.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultate'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Timp expirat: ${sources}`,
      installed: 'Instalat',
      install: 'Instalează',
      installing: 'Se instalează...',
      uninstall: 'Dezinstalează',
      uninstalling: 'Se dezinstalează...',
      updateAll: 'Actualizare instalată',
      updating: 'Se actualizează...',
      preview: 'Previzualizare',
      scan: 'Scanează',
      scanning: 'Se scanează...',
      close: 'Închide',
      files: 'Fișiere',
      noReadme: 'Această abilitate nu are previzualizare SKILL.md.',
      trust: {
        builtin: 'încorporat',
        trusted: 'de încredere',
        community: 'comunitate'
      },
      verdictSafe: 'Sigur',
      verdictCaution: 'Atenție',
      verdictDangerous: 'Periculos',
      policyAllow: 'Instalare permisă',
      policyAsk: 'Verifică înainte de instalare',
      policyBlock: 'Instalare blocată de politică',
      findings: count => `${count} ${count === 1 ? 'constatare' : 'constatări'}`,
      noFindings: 'Nicio constatare de securitate.',
      installStarted: name => `Se instalează ${name}...`,
      uninstallStarted: name => `Se dezinstalează ${name}...`,
      updateStarted: 'Se actualizează abilitățile instalate...',
      actionFailed: 'Acțiunea asupra abilității a eșuat',
      actionLog: 'Jurnal acțiuni',
      loadFailed: 'Centrul de abilități nu s-a putut încărca',
      previewFailed: 'Previzualizarea abilității a eșuat',
      scanFailed: 'Scanarea de securitate a eșuat',
      searchFailed: 'Căutarea în hub a eșuat'
    },
    tabPlugins: 'Plugin-uri',
    searchPlugins: 'Căutare plugin-uri...',
    pluginsCount: n => `${n} pluginuri`,
    pluginsEmptyTitle: 'Niciun plugin găsit',
    pluginsEmptyDesc:
      'Instalează unul dintr-un repository Git de mai sus — plugin-urile agentului rămân inactive până la activare.',
    pluginsNoMatch: 'Niciun plugin nu corespunde căutării',
    pluginsLoadFailed: 'Nu s-au putut încărca plugin-urile',
    pluginsInstall: 'Instalează',
    pluginsInstallOk: name => `Plugin-ul "${name}" a fost instalat`,
    pluginsInstallFailed: 'Instalare eșuată',
    pluginsInstallPlaceholder: 'proprietar/repo sau https://github.com/proprietar/repo',
    pluginsRescan: 'Rescanare',
    pluginsRescanFailed: 'Rescanare eșuată',
    pluginsStatusDisabled: 'dezactivat',
    pluginsStatusEnabled: 'activat',
    pluginsSearchFailed: 'Căutarea pe GitHub a eșuat',
    pluginsDiscoverAction: query => `Caută pe GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} depozite etichetate cu openamer-plugin pentru "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nimic pe GitHub pentru "${query}" — căutarea găsește doar repository-uri cu topicul openamer-plugin, iar căutarea GitHub neautentificată are limitări de rată. Instalează un proprietar/repo exact mai sus.`,
    pluginsStatusInactive: 'inactiv',
    pluginsToggleFailed: 'Nu s-a putut schimba starea plugin-ului'
  },
  starmap: {
    title: 'Graficul memoriei',
    subtitle: (nodes, clusters) => `${nodes} abilități în ${clusters} categorii`,
    close: 'Închide graficul memoriei',
    refresh: 'Reîmprospătează',
    memory: 'Memorie',
    filterAll: 'Toate',
    filterUsed: 'Utilizate',
    filterLearned: 'Învățate',
    viewGraph: 'Grafic',
    loadFailed: 'Graficul memoriei nu a putut fi încărcat',
    loading: 'Se încarcă…',
    emptyTitle: 'Nimic învățat încă',
    emptyDesc: 'Pe măsură ce OpenAmer creează abilități și amintiri pentru munca ta, acestea apar aici.',
    share: 'Partajează harta',
    shareHint:
      'Copiază codul pentru a partaja această hartă sau lipește unul pentru a o încărca. Include doar aranjarea, nu textul memoriei sau al abilităților.',
    shareTitle: 'Importă / exportă harta',
    sharePlaceholder: 'Lipește un cod de hartă…',
    copy: 'Copiază codul hărții',
    copied: 'Copiat!',
    importMap: 'Importă o hartă',
    importBtn: 'Încarcă',
    importEmpty: 'Lipește un cod de hartă pentru a o încărca.',
    importSuccess: nodes => `A încărcat o hartă cu ${nodes} ${nodes === 1 ? 'nod' : 'noduri'}.`,
    importedBadge: 'hartă importată',
    resetToMine: 'Înapoi la harta mea'
  },
  agents: {
    close: 'Închide agenții',
    title: 'Arbore de generare',
    subtitle: 'Activitate în timp real a subagenților pentru tura curentă.',
    emptyTitle: 'Niciun subagent activ',
    emptyDesc: 'Când o tură deleagă lucrul, agenții copil își transmit progresul aici.',
    running: 'Rulează',
    failed: 'Eșuat',
    done: 'Finalizat',
    streaming: 'Flux',
    files: 'Fișiere',
    moreFiles: count => `+${count} fișiere`,
    delegation: index => `Delegare ${index}`,
    workers: count => `${count} lucrători`,
    workersActive: count => `${count} activ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenți'}`,
    activeCount: count => `${count} activ`,
    failedCount: count => `${count} eșuat`,
    toolsCount: count => `${count} instrumente`,
    filesCount: count => `${count} fișiere`,
    updatedAgo: age => `actualizat ${age}`,
    ageNow: 'acum',
    ageSeconds: seconds => `acum ${seconds}s`,
    ageMinutes: minutes => `acum ${minutes}m`,
    ageHours: hours => `acum ${hours}h`,
    ageDays: days => `acum ${days}z`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokeni`
  },
  commandCenter: {
    close: 'Închide centrul de comandă',
    paletteTitle: 'Paleta de comenzi',
    back: 'Înapoi',
    searchPlaceholder: 'Caută sesiuni, vizualizări și acțiuni',
    goTo: 'Mergi la',
    goToSession: 'Mergi la sesiune',
    branches: 'Ramuri',
    commands: 'Comenzi',
    startInBranch: branch => `Conversație nouă în ${branch}`,
    commandCenter: 'Centru de comenzi',
    appearance: 'Aspect',
    settings: 'Setări',
    changeTheme: 'Schimbă tema',
    changeColorMode: 'Schimbă modul de culoare…',
    pets: {
      title: 'Mascote',
      placeholder: 'Caută mascote…',
      loading: 'Se încarcă galeria petdex…',
      error: 'Nu s-a putut accesa galeria petdex.',
      staleBackend: 'Repornește OpenAmer pentru a folosi mascotele — backendul este mai vechi decât această funcție.',
      empty: 'Nicio mascotă potrivită.',
      turnOff: 'Dezactivează',
      turnOn: 'Activează',
      installed: 'Instalat',
      generatedTag: 'Generat',
      adoptFailed: 'Nu am putut adopta acel animal.',
      toggleFailed: 'Nu am putut activa/dezactiva animalul.',
      noneAvailable: 'Nu există animale disponibile — alege unul mai jos pentru instalare.'
    },
    generatePet: {
      title: 'Generează un animal',
      placeholder: 'Descrie un animal pentru a-l genera…',
      promptHint: 'Scrie o descriere, apoi apasă Enter pentru a schița patru variante.',
      readyHint: 'Apasă Enter pentru a schița patru variante din descrierea ta.',
      generate: 'Generează',
      generating: 'Se generează…',
      retry: 'Reîncearcă',
      hatch: 'Ieși din ou',
      spawning: 'Se creează…',
      hatching: 'Animalul tău iese din ou…',
      hatchingSub: 'Îl aducem la viață…',
      hatched: 'A ieșit din ou!',
      hatchRow: (_state, done, total) => `Se schițează cadrul ${done} din ${total}…`,
      hatchComposing: 'Se asamblează…',
      hatchSaving: 'Aproape gata…',
      namePlaceholder: 'Dă-i un nume animalului tău',
      staleBackend: 'Actualizează OpenAmer pentru a genera animale de companie.',
      backgroundHint: 'Poți închide aceasta — OpenAmer te va anunța când este gata.',
      slowProviderHint: 'Poate dura câteva minute',
      remix: 'Remixare',
      remixConfirmTitle: 'Remixezi acest stil?',
      remixConfirmBody:
        'Aceasta generează un set nou de schițe folosind aceasta ca punct de plecare. Poate dura câteva minute.',
      genericError: 'Generarea a eșuat — încearcă din nou sau alege o sugestie.',
      referenceImageTooLarge: 'Imaginea de referință este prea mare. Folosește una sub 16 MB.',
      referenceImageInvalid: 'Nu s-a putut citi imaginea de referință. Încearcă un PNG, JPG, WebP sau GIF.',
      adopt: 'Adoptă',
      startOver: 'Începe din nou'
    },
    installTheme: {
      title: 'Instalează tema…',
      pageTitle: 'Instalează tema',
      placeholder: 'Caută în VS Code Marketplace...',
      loading: 'Se caută în Marketplace...',
      error: 'Nu s-a putut accesa Marketplace-ul.',
      empty: 'Nu există teme potrivite.',
      install: 'Instalează',
      installing: 'Se instalează...',
      installed: 'Instalat',
      installs: count => `${count} instalări`
    },
    settingsFields: 'Câmpuri de setări',
    mcpServers: 'Servere MCP',
    archivedChats: 'Conversații arhivate',
    sections: {
      maintenance: 'Întreținere',
      sessions: 'Sesiuni',
      system: 'Sistem',
      usage: 'Utilizare'
    },
    sectionDescriptions: {
      maintenance: 'Date de diagnosticare, backup, curator și memorie',
      sessions: 'Căutare și gestionare sesiuni',
      system: 'Stare, jurnale și acțiuni de sistem',
      usage: 'Activitate token, cost și skill în timp'
    },
    nav: {
      newChat: {
        title: 'Sesiune nouă',
        detail: 'Începe o sesiune nouă'
      },
      settings: {
        title: 'Setări',
        detail: 'Configurare OpenAmer desktop'
      },
      skills: {
        title: 'Capabilități',
        detail: 'Skill-uri, instrumente și servere MCP'
      },
      messaging: {
        title: 'Mesagerie',
        detail: 'Configurare Telegram, Slack, Discord și altele'
      },
      artifacts: {
        title: 'Artefacte',
        detail: 'Parcurge rezultatele generate'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesiuni',
        detail: 'Căutare, fixare și gestionare sesiuni'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Stare gateway, jurnale, restart/actualizare'
      },
      usage: {
        title: 'Panel utilizare',
        detail: 'Activitate token, cost și skill'
      }
    },
    providerNavigate: 'Navigare',
    providerSessions: 'Sesiuni',
    refresh: 'Actualizare',
    refreshing: 'Se actualizează...',
    noResults: 'Nu s-au găsit rezultate.',
    pinSession: 'Fixează sesiunea',
    unpinSession: 'Anulează fixarea sesiunii',
    exportSession: 'Exportă sesiunea',
    deleteSession: 'Șterge sesiunea',
    noSessions: 'Încă nu există sesiuni.',
    gatewayRunning: 'Gateway de mesagerie pornit',
    gatewayStopped: 'Gateway de mesagerie oprit',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiuni active ${count}`,
    restartGateway: 'Repornește gateway-ul',
    gatewayRestartFailed: 'Repornirea gateway-ului a eșuat.',
    updateOpenAmer: 'Actualizează OpenAmer',
    actionRunning: 'rulează',
    actionDone: 'finalizat',
    actionFailed: 'eșuat',
    actionStartedWaiting: 'Acțiune pornită, se așteaptă starea...',
    loadingStatus: 'Se încarcă starea...',
    recentLogs: 'Jurnale recente',
    noLogs: 'Niciun jurnal încărcat încă.',
    days: count => `${count}z`,
    statSessions: 'Sesiuni',
    statApiCalls: 'Apeluri API',
    statTokens: 'Tokeni intrare/ieșire',
    statCost: 'Cost estimat',
    actualCost: cost => `real ${cost}`,
    loadingUsage: 'Se încarcă utilizarea...',
    noUsage: period => `Nicio utilizare în ultimele ${period} zile.`,
    retry: 'Reîncearcă',
    dailyTokens: 'Tokeni zilnici',
    input: 'intrare',
    output: 'ieșire',
    noDailyActivity: 'Nicio activitate zilnică.',
    topModels: 'Top modele',
    noModelUsage: 'Încă nu există utilizare a modelelor.',
    topSkills: 'Top competențe',
    noSkillActivity: 'Încă nu există activitate pe competențe.',
    actions: count => `${count} acțiuni`,
    logFile: 'Fișier jurnal',
    logLevel: 'Nivel',
    logSearchPlaceholder: 'Filtrează liniile jurnalului...',
    maintenance: {
      runOps: 'Diagnosticare',
      doctor: 'Rulează doctorul',
      doctorDesc: 'Verifică starea instalării, configurației și furnizorilor',
      securityAudit: 'Audit de securitate',
      securityAuditDesc: 'Scanează configurația și competențele pentru setări riscante',
      backup: 'Creează backup',
      backupDesc: 'Arhivează configurația, memoriile, competențele și sesiunile',
      debugShare: 'Partajare depanare',
      debugShareDesc: 'Încarcă un raport anonimizat + jurnale, obține linkuri partajabile (ștergere automată în 6h)',
      debugShareRunning: 'Se încarcă raportul de depanare...',
      debugShareLinks: 'Linkuri de partajare',
      debugShareFailed: 'Partajarea depanării a eșuat',
      copyLink: 'Copiază linkul',
      linkCopied: 'Link copiat',
      curator: 'Curator de abilități',
      curatorDesc: 'Revizuire în fundal care arhivează abilitățile învechite create de agent',
      curatorPaused: 'În pauză',
      curatorActive: 'Activ',
      curatorDisabled: 'Dezactivat',
      curatorLastRun: when => `Ultima rulare ${when}`,
      curatorNeverRan: 'Nu a rulat niciodată',
      pause: 'Pauză',
      resume: 'Reia',
      runNow: 'Rulează acum',
      memoryData: 'Date de memorie',
      memoryDataDesc: 'Fișiere de memorie integrate injectate în fiecare sesiune',
      memoryProvider: name => `Furnizor activ: ${name}`,
      builtinMemory: 'integrat',
      memoryFile: 'Memoria agentului (MEMORY.md)',
      userFile: 'Profil utilizator (USER.md)',
      bytes: size => size,
      empty: 'gol',
      resetMemory: 'Resetează memoria',
      resetUser: 'Resetează profilul',
      resetAll: 'Resetează ambele',
      resetConfirm: target => `Ștergi ${target}? Această acțiune nu poate fi anulată.`,
      resetDone: files => `Șters ${files}.`,
      resetFailed: 'Resetarea memoriei a eșuat',
      actionStarted: name => `${name} a pornit — se urmărește jurnalul...`,
      actionFailed: name => `${name} nu a pornit`,
      running: 'Rulează...',
      viewLog: 'Jurnal acțiuni'
    }
  },
  messaging: {
    search: 'Caută mesagerie...',
    loading: 'Se încarcă platformele de mesagerie...',
    loadFailed: 'Încărcarea platformelor de mesagerie a eșuat',
    states: {
      connected: 'Conectat',
      connecting: 'Se conectează',
      disabled: 'Dezactivat',
      fatal: 'Eroare',
      gateway_stopped: 'Gateway-ul de mesagerie s-a oprit',
      not_configured: 'Necesită configurare',
      pending_restart: 'Repornire necesară',
      retrying: 'Se reîncearcă',
      startup_failed: 'Pornirea a eșuat'
    },
    unknown: 'Necunoscut',
    hintPendingRestart: 'Repornește gateway-ul din bara de stare pentru a aplica această modificare.',
    hintGatewayStopped: 'Pornește gateway-ul din bara de stare pentru a te conecta.',
    credentialsSet: 'Credențiale configurate',
    needsSetup: 'Necesită configurare',
    gatewayStopped: 'Gateway de mesagerie oprit',
    getCredentials: 'Obține credențialele',
    openSetupGuide: 'Deschide ghidul de configurare',
    required: 'Obligatoriu',
    recommended: 'Recomandat',
    advanced: count => `Avansat (${count})`,
    noTokenNeeded:
      'Această platformă nu necesită un token aici. Folosește ghidul de configurare de mai sus, apoi activeaz-o mai jos.',
    enabled: 'Activat',
    disabled: 'Dezactivat',
    unsavedChanges: 'Modificări nesalvate',
    saving: 'Se salvează...',
    saveChanges: 'Salvează modificările',
    saved: 'Salvat',
    replaceValue: 'Înlocuiește valoarea curentă',
    openDocs: 'Deschide documentația',
    clearField: key => `Șterge ${key}`,
    enableAria: name => `Activează ${name}`,
    disableAria: name => `Dezactivează ${name}`,
    platformEnabled: name => `${name} activat`,
    platformDisabled: name => `${name} dezactivat`,
    restartToApply: 'Această modificare se aplică după repornirea gateway-ului.',
    setupSaved: name => `Configurarea ${name} a fost salvată`,
    restartToReconnect: 'Noile credențiale se aplică după repornirea gateway-ului.',
    keyCleared: key => `${key} șters`,
    setupUpdated: name => `Configurarea ${name} a fost actualizată.`,
    failedUpdate: name => `Actualizarea ${name} a eșuat`,
    failedSave: name => `Salvarea ${name} a eșuat`,
    failedClear: key => `Eșec la ștergerea ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Jeton robot',
        help: 'Creează un bot cu @BotFather, apoi lipsește tokenul primit.',
        placeholder: 'Lipește tokenul botului Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID-uri de utilizator Telegram permise',
        help: 'Recomandat. ID-uri numerice separate prin virgulă de la @userinfobot. Fără acestea, oricine poate trimite DM botului.'
      },
      TELEGRAM_PROXY: {
        label: 'URL intermediar',
        help: 'Necesar doar în rețelele unde Telegram este blocat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Jeton robot',
        help: 'Creează o aplicație în Portalul pentru Dezvoltatori Discord, adaugă un bot, apoi lipește tokenul acestuia.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID-uri de utilizator Discord permise',
        help: 'Recomandat. ID-uri de utilizator Discord separate prin virgulă.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil răspuns',
        help: 'first, all sau off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permite toți utilizatorii Discord',
        help: 'Doar pentru dezvoltare. Dacă este activat, oricine poate trimite DM botului fără o listă de acces.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID canal principal',
        help: 'Canalul unde botul trimite mesaje proactive (output cron, mementingeri).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nume canal principal',
        help: 'Numele de afișare pentru canalul principal în jurnale și status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permite toți utilizatorii iMessage',
        help: 'Dacă este activat, se ignoră lista de acces BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permite toți utilizatorii Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permite toți utilizatorii QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canalul sau grupul implicit pentru livrarea cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Numele canalului principal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Jeton robot Slack',
        help: 'Folosește tokenul botului din OAuth & Permissions după instalarea aplicației Slack.',
        placeholder: 'Lipește tokenul botului Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplicație Slack',
        help: 'Folosește tokenul la nivel de aplicație necesar pentru Socket Mode.',
        placeholder: 'Lipește tokenul aplicației Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID-uri de utilizator Slack permise',
        help: 'Recomandat. ID-uri de utilizator Slack separate prin virgulă.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Jeton robot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID-uri de utilizator permise',
        help: 'Recomandat. ID-uri de utilizator Mattermost separate prin virgulă.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de acces'
      },
      MATRIX_USER_ID: {
        label: 'ID utilizator bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID-uri de utilizator Matrix permise',
        help: 'Recomandat. ID-uri de utilizator separate prin virgulă în formatul @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL punte Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL-ul unei punți REST signal-cli în execuție.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Număr de telefon',
        help: 'Numărul înregistrat în bridge-ul signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilizatori Signal permisi',
        help: 'Recomandat. Identificatori Signal separați prin virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activează bridge-ul WhatsApp',
        help: 'Setat automat de comutatorul de mai jos. Nu modificați decât dacă știți că aveți nevoie.'
      },
      WHATSAPP_MODE: {
        label: 'Mod bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilizatori WhatsApp permisi',
        help: 'Recomandat. Numere de telefon sau ID-uri WhatsApp separate prin virgule.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Caută webhook-uri...',
    loading: 'Se încarcă webhook-urile...',
    loadFailed: 'Webhook-urile nu s-au putut încărca',
    subscriptions: (count: number) => `Abonamente (${count})`,
    hint: 'Modificările abonamentelor se reîncarcă automat odată ce receptorul rulează. Abonamentele dezactivate resping evenimentele primite.',
    empty: 'Nu există încă abonamente webhook.',
    disabledTitle: 'Receptor webhook dezactivat',
    disabledBody:
      'Webhook-urile sunt o platformă gateway separată. Activați-le aici pentru a accepta evenimente HTTP primite; canalele de chat sunt necesare doar când un abonament livrează către Telegram, Discord, Slack sau alt canal.',
    enable: 'Activează webhook-urile',
    enabling: 'Se activează...',
    enabled: (name: string) => `Activat: "${name}"`,
    disabled: (name: string) => `Dezactivat: "${name}"`,
    enableRow: 'Activează',
    disableRow: 'Dezactivează',
    delete: 'Șterge',
    deleting: 'Se șterge...',
    deleted: 'Webhook șters',
    deleteTitle: 'Șterge webhook',
    deleteDescPrefix: 'Aceasta va elimina definitiv ',
    deleteDescSuffix: '. Această acțiune nu poate fi anulată.',
    deleteFailed: (name: string) => `Nu s-a putut șterge "${name}"`,
    toggleFailed: (name: string) => `Nu s-a putut actualiza "${name}"`,
    newSubscription: 'Abonament nou',
    restarting: 'Gateway-ul repornește...',
    restartNeeded: 'Webhook-urile sunt activate, dar gateway-ul trebuie repornit înainte ca receptorul să poată porni.',
    restartGateway: 'Repornește gateway-ul',
    restartingGateway: 'Se repornește...',
    restartFailed: (detail: string) => `Repornirea gateway-ului a eșuat${detail}`,
    enabledRestarting: 'Webhook-uri activate; gateway-ul repornește...',
    all: '(toate)',
    deliverOnly: 'doar livrare',
    createdTitle: 'Abonament creat',
    createdSecretHint: 'Copiază secretul acum — este afișat o singură dată.',
    webhookUrl: 'URL de notificare web',
    secretOnce: 'Secret (afișat o singură dată)',
    done: 'Gata',
    fieldName: 'Nume',
    fieldNamePlaceholder: 'de ex. github-push',
    fieldDescription: 'Descriere',
    fieldDescriptionPlaceholder: 'Ce face acest webhook (opțional)',
    fieldEvents: 'Evenimente',
    fieldEventsPlaceholder: 'separate prin virgulă, lăsați gol pentru toate',
    fieldSkills: 'Abilități',
    fieldSkillsPlaceholder: 'nume de abilități separate prin virgulă (opțional)',
    fieldDeliver: 'Livrare către',
    fieldDeliverOnly: 'Livrează doar payload-ul',
    fieldPrompt: 'Indiciu',
    fieldPromptPlaceholder: 'Instrucțiuni pentru agent când se declanșează acest webhook (opțional)',
    nameRequired: 'Nume obligatoriu',
    create: 'Creează',
    creating: 'Se creează...',
    created: 'Creat',
    createFailed: (detail: string) => `Nu s-a putut crea: ${detail}`,
    copy: 'Copiază',
    deliverOptions: {
      log: 'Jurnal',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Comentariu GitHub'
    }
  },
  profiles: {
    close: 'Închide profilurile',
    nameHint: 'Litere mici, cifre, cratime și caractere de subliniere. Trebuie să înceapă cu o literă sau o cifră.',
    title: 'Profiluri',
    count: count => `${count} ${count === 1 ? 'profil' : 'profiluri'}`,
    search: 'Caută profiluri...',
    loading: 'Se încarcă profilurile...',
    newProfile: 'Profil nou',
    allProfiles: 'Toate profilurile',
    showAllProfiles: 'Arată toate profilurile',
    switchToProfile: name => `Comută la ${name}`,
    manageProfiles: 'Gestionează profilurile…',
    actionsFor: name => `Acțiuni pentru ${name}`,
    color: 'Culoare…',
    colorFor: name => `Culoare pentru ${name}`,
    setColor: color => `Setează culoarea ${color}`,
    autoColor: 'Automat',
    noProfiles: 'Niciun profil încă.',
    selectPrompt: 'Selectează un profil pentru a-i vedea detaliile.',
    refresh: 'Reîmprospătează profilurile',
    refreshing: 'Se reîmprospătează profilurile',
    default: 'implicit',
    skills: count => `${count} ${count === 1 ? 'abilitate' : 'abilități'}`,
    env: 'mediu',
    defaultBadge: 'Implicit',
    rename: 'Redenumește',
    renameMenu: 'Redenumește…',
    editSoul: 'Editează SOUL.md…',
    copySetup: 'Copiază configurarea',
    copying: 'Se copiază...',
    modelLabel: 'Model',
    skillsLabel: 'Abilități',
    notSet: 'Nesetat',
    soulDesc: 'Promptul de sistem și instrucțiunile de persona integrate în acest profil.',
    soulOptional: 'opțional',
    soulPlaceholder: mode => `Promptul de sistem / persona pentru acest profil.
Lasă gol pentru a păstra valoarea implicită ${mode}.`,
    soulPlaceholderCloned: 'clonat',
    soulPlaceholderEmpty: 'gol',
    unsavedChanges: 'Modificări nesalvate',
    loadingSoul: 'Se încarcă SOUL.md...',
    emptySoul: 'SOUL.md gol — începe să scrii persona...',
    saving: 'Se salvează...',
    saveSoul: 'Salvează SOUL.md',
    deleteTitle: 'Ștergi profilul?',
    deleteDescPrefix: 'Aceasta va șterge ',
    deleteDescMid: ' și va elimina ',
    deleteDescSuffix: '. Această acțiune nu poate fi anulată.',
    deleting: 'Se șterge...',
    createDesc: 'Profilele sunt medii OpenAmer independente: configurație, abilități și SOUL.md separate.',
    nameLabel: 'Nume',
    cloneFrom: 'Clonează din',
    cloneFromNone: 'Niciunul (gol)',
    cloneFromDesc: 'Copiază configurația, abilitățile și SOUL.md din profilul sursă selectat.',
    cloneFromDefault: 'Clonează din implicit',
    cloneFromDefaultDesc: 'Copiază configurația, abilitățile și SOUL.md din profilul tău implicit.',
    invalidName: hint => `Nume invalid. ${hint}`,
    nameRequired: 'Numele este obligatoriu.',
    creating: 'Se creează...',
    createAction: 'Creează profil',
    renameTitle: 'Redenumește profilul',
    renameDescPrefix: 'Redenumirea actualizează directorul profilului și orice scripturi wrapper din ',
    renameDescSuffix: '.',
    newNameLabel: 'Nume nou',
    renaming: 'Se redenumește...',
    created: 'Profil creat',
    renamed: 'Profil redenumit',
    deleted: 'Profil șters',
    setupCopied: 'Comanda de configurare copiată',
    soulSaved: 'SOUL.md salvat',
    failedLoad: 'Încărcarea profilelor a eșuat',
    failedDelete: 'Ștergerea profilului a eșuat',
    failedCopy: 'Copierea comenzii de configurare a eșuat',
    failedLoadSoul: 'Încărcarea SOUL.md a eșuat',
    failedSaveSoul: 'Nu s-a putut salva SOUL.md',
    failedCreate: 'Nu s-a putut crea profilul',
    failedRename: 'Nu s-a putut redenumi profilul'
  },
  cron: {
    close: 'Închide cron',
    title: 'Sarcini programate',
    count: count => `${count} ${count === 1 ? 'sarcină' : 'sarcini'}`,
    search: 'Caută sarcini cron...',
    loading: 'Se încarcă sarcinile cron...',
    states: {
      enabled: 'activat',
      scheduled: 'programat',
      running: 'în execuție',
      paused: 'în pauză',
      disabled: 'dezactivat',
      error: 'eroare',
      completed: 'finalizat'
    },
    deliveryLabels: {
      local: 'Acest desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Zilnic',
      weekdays: 'Zile lucrătoare',
      weekly: 'Săptămânal',
      monthly: 'Lunar',
      hourly: 'La fiecare oră',
      'every-15-minutes': 'La fiecare 15 minute',
      custom: 'Personalizat'
    },
    scheduleHints: {
      daily: 'În fiecare zi la 9:00',
      weekdays: 'De luni până vineri la 9:00',
      weekly: 'În fiecare luni la 9:00',
      monthly: 'În prima zi a fiecărei luni la 9:00',
      hourly: 'La fiecare oră fix',
      'every-15-minutes': 'La fiecare 15 minute',
      custom: 'Sintaxă cron sau limbaj natural'
    },
    days: {
      '0': 'Duminică',
      '1': 'Luni',
      '2': 'Marți',
      '3': 'Miercuri',
      '4': 'Joi',
      '5': 'Vineri',
      '6': 'Sâmbătă',
      '7': 'Duminică'
    },
    dayFallback: value => `ziua ${value}`,
    everyDayAt: time => `În fiecare zi la ${time}`,
    weekdaysAt: time => `În zilele lucrătoare la ${time}`,
    everyDayOfWeekAt: (day, time) => `La fiecare ${day} la ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Lunar în ziua ${dayOfMonth} la ${time}`,
    topOfHour: 'La începutul fiecărei ore',
    everyHourAt: minute => `În fiecare oră la :${minute}`,
    newCron: 'Cron nou',
    emptyDescNew:
      'Programează un prompt să ruleze conform unei expresii cron. OpenAmer îl va rula și va livra rezultatele la destinația selectată.',
    emptyDescSearch: 'Încearcă o căutare mai generală.',
    emptyTitleNew: 'Nu există joburi programate încă',
    emptyTitleSearch: 'Nicio potrivire',
    last: 'Ultima:',
    next: 'Următoarea:',
    noRuns: 'Nicio rulare încă',
    manage: 'Gestionează',
    showRuns: 'Arată rulările',
    hideRuns: 'Ascunde rulările',
    runHistory: 'Istoric rulări',
    actionsFor: title => `Acțiuni pentru ${title}`,
    actionsTitle: 'Acțiuni cron',
    resume: 'Reia cron',
    pause: 'Suspendă cron',
    resumeTitle: 'Reia',
    pauseTitle: 'Suspendă',
    triggerNow: 'Declanșează acum',
    edit: 'Editează cron',
    deleteTitle: 'Ștergi sarcina cron?',
    deleteDescPrefix: 'Aceasta va elimina ',
    deleteDescSuffix: ' definitiv. Se va opri imediat.',
    deleting: 'Se șterge...',
    resumed: 'Cron reluat',
    paused: 'Cron suspendat',
    triggered: 'Cron declanșat',
    deleted: 'Cron șters',
    created: 'Cron creat',
    updated: 'Cron actualizat',
    failedLoad: 'Nu s-au putut încărca sarcinile cron',
    failedUpdate: 'Nu s-a putut actualiza sarcina cron',
    failedTrigger: 'Nu s-a putut declanșa sarcina cron',
    failedDelete: 'Nu s-a putut șterge sarcina cron',
    failedSave: 'Nu s-a putut salva sarcina cron',
    editTitle: 'Editează sarcina cron',
    createTitle: 'Sarcină cron nouă',
    editDesc: 'Actualizează programul, promptul sau destinația livrării. Modificările se aplică la următoarea rulare.',
    createDesc:
      'Programează un prompt să ruleze automat. Folosește sintaxa cron sau o expresie naturală precum "la fiecare 15 minute".',
    nameLabel: 'Nume',
    namePlaceholder: 'Briefing de dimineață',
    promptLabel: 'Solicitare',
    promptPlaceholder: 'Rezumă firele Slack necitite și trimite-mi prin e-mail primele 5...',
    frequencyLabel: 'Frecvență',
    deliverLabel: 'Livrează către',
    deliverNeedsHomeChannel: 'setează mai întâi un canal principal',
    modelLabel: 'Model',
    modelDefault: 'Implicit (model global)',
    customScheduleLabel: 'Program personalizat',
    customPlaceholder: '0 9 * * * sau în zilele lucrătoare la 9:00',
    customHint: 'Expresie cron sau expresii precum "la fiecare oră" sau "în zilele lucrătoare la 9:00".',
    optional: 'Opțional',
    promptRequired: 'Promptul este obligatoriu.',
    promptScheduleRequired: 'Promptul și programarea sunt obligatorii.',
    scheduleRequired: 'Programarea este obligatorie.',
    scriptOnlyEditHint: 'Sarcină doar cu script (fără prompt AI). ID sarcină:',
    saveChanges: 'Salvează modificările',
    createAction: 'Creează cron',
    tabs: {
      jobs: 'Sarcini',
      blueprints: 'Șabloane'
    },
    blueprints: {
      tab: 'Șabloane',
      startFrom: 'Începe de la',
      custom: 'Personalizat',
      subtitle: 'Automatizări gata făcute',
      dialogDesc: 'Completează detaliile și programeaz-o.',
      scheduleIt: 'Programeaz-o',
      scheduling: 'Se programează...',
      scheduled: 'Șablon programat',
      loading: 'Se încarcă șabloanele...',
      failedLoad: 'Încărcarea șabloanelor a eșuat',
      emptyTitle: 'Nu există șabloane disponibile',
      emptyDesc: 'Nu există șabloane de automatizare pe acest backend.'
    },
    runOk: 'Bine',
    runFailed: 'Eșuat'
  },
  artifacts: {
    search: 'Caută artefacte...',
    refresh: 'Reîmprospătează artefactele',
    refreshing: 'Se reîmprospătează artefactele',
    indexing: 'Se indexează artefactele recente ale sesiunii',
    tabAll: 'Toate',
    tabImages: 'Imagini',
    tabFiles: 'Fișiere',
    tabLinks: 'Legături',
    noArtifactsTitle: 'Nu s-au găsit artefacte',
    noArtifactsDesc: 'Imaginile generate și fișierele de ieșire vor apărea aici pe măsură ce sesiunile le produc.',
    failedLoad: 'Încărcarea artefactelor a eșuat',
    openFailed: 'Deschiderea a eșuat',
    itemsImage: 'imagini',
    itemsLink: 'legături',
    itemsFile: 'fișiere',
    itemsGeneric: 'elemente',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} din ${total}`,
    goToPage: (itemLabel, page) => `Mergi la ${itemLabel} pagină ${page}`,
    colTitleLink: 'Titlu link',
    colTitleFile: 'Nume',
    colTitleDefault: 'Titlu / nume',
    colLocationLink: 'URL',
    colLocationFile: 'Cale',
    colLocationDefault: 'Locație',
    colSession: 'Sesiune',
    kindImage: 'imagine',
    kindFile: 'fișier',
    kindLink: 'legătură',
    chat: 'Conversație',
    copyUrl: 'Copiază URL',
    copyPath: 'Copiază calea'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesiune nouă',
      skills: 'Capabilități',
      messaging: 'Mesagerie',
      artifacts: 'Artefacte'
    },
    searchAria: 'Caută sesiuni',
    searchPlaceholder: 'Caută sesiuni…',
    clearSearch: 'Șterge căutarea',
    noMatch: query => `Nicio sesiune nu corespunde cu “${query}”.`,
    results: 'Rezultate',
    pinned: 'Fixate',
    sessions: 'Sesiuni',
    cronJobs: 'Sarcini cron',
    groupAriaGrouped: 'Afișează sesiunile într-o singură listă',
    groupAriaUngrouped: 'Grupează sesiunile după spațiul de lucru',
    showProjects: 'Afișează proiectele',
    showSessions: 'Afișează sesiunile',
    groupTitleGrouped: 'Anulează gruparea sesiunilor',
    groupTitleUngrouped: 'Grupează după spațiul de lucru',
    allPinned: 'Totul aici este fixat. Anulează fixarea unui chat pentru a-l afișa în recente.',
    shiftClickHint: 'Click cu Shift pe un chat pentru a-l fixa',
    noWorkspace: 'Niciun spațiu de lucru',
    noProject: 'Niciun proiect',
    projectEmpty: 'Nicio sesiune încă',
    noSessions: 'Nicio sesiune încă',
    projects: {
      sectionLabel: 'Proiecte',
      newButton: 'Proiect nou',
      createTitle: 'Proiect nou',
      createDesc: 'Denumește un spațiu de lucru și adaugă unul sau mai multe foldere.',
      renameTitle: 'Redenumește proiectul',
      addFolderTitle: 'Adaugă folder',
      namePlaceholder: 'ex. Skunkworks',
      foldersLabel: 'Foldere',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Despre ce este acest proiect? (salvat în IDEA.md)',
      ideaGenerate: 'Generează idee',
      ideaGenerating: 'Se generează…',
      ideaShuffle: 'Amestecă șabloanele',
      noFolders: 'Nu s-au adăugat foldere încă.',
      addFolder: 'Adaugă folder',
      primaryBadge: 'principal',
      removeFolder: 'Elimină',
      create: 'Creează',
      menu: 'Acțiuni proiect',
      menuRename: 'Redenumește',
      menuAppearance: 'Aspect',
      noColor: 'Fără culoare',
      menuAddFolder: 'Adaugă folder',
      menuSetActive: 'Setează activ',
      menuDelete: 'Șterge',
      reveal: 'Arată în folder',
      copyPath: 'Copiază calea',
      removeFromSidebar: 'Ascunde din bara laterală',
      createFailed: 'Proiectul nu a putut fi creat',
      staleBackend:
        'Actualizează backendul OpenAmer pentru a crea proiecte — backendul tău este mai vechi decât această aplicație desktop (Setări → Actualizări → Backend).',
      deleteConfirm:
        'Aceasta elimină proiectul salvat din OpenAmer. Fișierele, depozitele git și worktree-urile rămân neatinse.',
      startWork: 'Worktree nou',
      newWorktreeTitle: 'Worktree nou',
      newWorktreeDesc: 'Denumește ramura pentru acest worktree.',
      branchPlaceholder: 'ex. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Caută ramuri…',
      baseBranchNone: 'Nu s-au găsit ramuri',
      startWorkFailed: 'Worktree-ul nu a putut fi creat',
      convertBranch: 'Convertește o ramură…',
      convertBranchTitle: 'Convertește o ramură',
      convertBranchDesc: 'Deschide ramurile deja extrase sau creează un worktree pentru o ramură liberă.',
      convertBranchPlaceholder: 'Caută ramuri…',
      convertBranchInstead: 'Convertește o ramură existentă',
      branchOpenExisting: 'deschide',
      branchSwitchHome: 'Comută la Acasă',
      branchCreateWorktree: 'Arbore de lucru nou',
      branchesLoading: 'Se încarcă ramurile…',
      noBranches: 'Nicio ramură găsită',
      removeWorktree: 'Elimină arborele de lucru',
      removeWorktreeFailed: 'Nu s-a putut elimina arborele de lucru (modificări necomise?)',
      removeWorktreeConfirm:
        'Elimină-l din git (șterge directorul arborelui de lucru; ramura rămâne) sau doar ascunde banda din bara laterală și lasă arborele de lucru pe disc.',
      removeWorktreeDirty:
        'Acest arbore de lucru are modificări necomise. Elimină-l forțat (renunță la acele modificări) sau doar ascunde banda și păstrează-l pe disc.',
      forceRemove: 'Elimină forțat',
      enter: label => `Deschide ${label}`,
      reorder: label => `Reordonează ${label}`,
      toggle: label => `Comută ${label} sesiuni`,
      back: 'Toate proiectele'
    },
    newSessionIn: label => `Sesiune nouă în ${label}`,
    showMoreIn: (count, label) => `Arată încă ${count} în ${label}`,
    loading: 'Se încarcă…',
    loadMore: 'Încarcă mai multe',
    loadCount: step => `Încarcă încă ${step}`,
    row: {
      pin: 'Fixare',
      unpin: 'Detașare',
      copyId: 'Copiază ID',
      export: 'Exportă',
      branchFrom: 'Ramificație',
      rename: 'Redenumire',
      archive: 'Arhivare',
      newWindow: 'Fereastră nouă',
      hideTabBar: 'Ascunde bara de tab-uri',
      openInNewTab: 'Deschide în tab nou',
      openInSplit: 'Deschide în split',
      copyIdFailed: 'Nu s-a putut copia ID-ul sesiunii',
      actionsFor: title => `Acțiuni pentru ${title}`,
      sessionActions: 'Acțiuni sesiune',
      sessionRunning: 'Sesiune în curs',
      needsInput: 'Necesită input',
      waitingForAnswer: 'Așteptare răspuns',
      finishedUnread: 'Finalizat — necitit',
      backgroundRunning: 'Sarcina de fundal rulează',
      handoffOrigin: platform => `Predat de la ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Redenumit',
      renameFailed: 'Redenumirea a eșuat',
      renameTitle: 'Redenumește sesiunea',
      renameDesc: 'Dă acestui chat un titlu memorabil. Lasă gol pentru a șterge titlul.',
      untitledPlaceholder: 'Sesiune fără titlu',
      untitledChat: id => `Conversație ${id}`,
      ageNow: 'acum',
      ageDay: 'z',
      ageHour: 'h',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Mai devreme azi',
      yesterday: 'Ieri',
      thisWeek: 'Mai devreme săptămâna aceasta',
      lastWeek: 'Săptămâna trecută',
      thisMonth: 'Mai devreme luna aceasta'
    }
  },
  composer: {
    message: 'Mesaj',
    wakingProfile: profile => `Se trezește ${profile}…`,
    placeholderStarting: 'Se pornește OpenAmer...',
    placeholderReconnecting: 'Reconectare la OpenAmer…',
    placeholderFollowUp: 'Trimite un mesaj ulterior',
    newSessionPlaceholders: [
      'Ce construim?',
      'Dă-i o sarcină lui OpenAmer',
      'La ce te gândești?',
      'Descrie de ce ai nevoie',
      'Cu ce începem?',
      'Întreabă orice',
      'Începe cu un obiectiv'
    ],
    followUpPlaceholders: [
      'Trimite o continuare',
      'Adaugă mai mult context',
      'Rafinează cererea',
      'Ce urmează?',
      'Continuă',
      'Mergi mai departe',
      'Ajustează sau continuă'
    ],
    startVoice: 'Începe conversația vocală',
    queueMessage: 'Pune mesajul în coadă',
    steer: 'Direcționează rularea curentă',
    stop: 'Oprește',
    send: 'Trimite',
    speaking: 'Vorbesc',
    transcribing: 'Transcriu',
    thinking: 'Mă gândesc',
    muted: 'Mut',
    listening: 'Ascult',
    muteMic: 'Dezactivează microfonul',
    unmuteMic: 'Activează microfonul',
    stopListening: 'Oprește ascultarea și trimite',
    stopShort: 'Oprește',
    endConversation: 'Încheie conversația vocală',
    endShort: 'Încheie',
    stopDictation: 'Oprește dictarea',
    transcribingDictation: 'Se transcrie dictarea',
    voiceDictation: 'Dictare vocală',
    speakReplies: 'Citește răspunsurile cu voce tare',
    stopSpeakingReplies: 'Oprește citirea răspunsurilor cu voce tare',
    lookupLoading: 'Se caută…',
    lookupNoMatches: 'Nicio potrivire.',
    lookupTry: 'Încearcă',
    lookupOr: 'sau',
    commonCommands: 'Comenzi frecvente',
    hotkeys: 'Scurtături',
    helpFooter: 'deschide panoul complet · backspace închide',
    commandDescs: {
      '/help': 'lista completă de comenzi + scurtături',
      '/clear': 'începe o sesiune nouă',
      '/resume': 'reia o sesiune anterioară',
      '/details': 'controlează nivelul de detaliu al transcrierii',
      '/copy': 'copiază selecția sau ultimul mesaj al asistentului',
      '/quit': 'ieși din OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referă fișiere, foldere, URL-uri, git',
      'composer.slash': 'paletă de comenzi slash',
      'composer.help': 'acest ajutor rapid (șterge pentru a închide)',
      'composer.sendNewline': 'trimite · Shift+Enter pentru linie nouă',
      'composer.sendQueued': 'trimite următoarea rundă din coadă',
      'keybinds.openPanel': 'toate scurtăturile de tastatură',
      'composer.cancel': 'închide popoverul · anulează rularea',
      'composer.history': 'comută popover / istoric'
    },
    attachUrlTitle: 'Atașează un URL',
    attachUrlDesc: 'OpenAmer va prelua pagina și o va include ca context pentru această rundă.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Include URL-ul complet, de ex. ',
    attach: 'Atașează',
    queued: count => `${count} În coadă`,
    queuedPaused: count => `${count} În coadă — în pauză`,
    attachmentOnly: 'Rundă doar cu atașament',
    emptyTurn: 'Tură goală',
    attachments: count => `${count} ${count === 1 ? 'atașament' : 'atașamente'}`,
    editingInComposer: 'Se editează în editor',
    editingQueuedInComposer: 'Se editează în editor runda în așteptare',
    queueEdit: 'Editează',
    queueSendNext: 'Următorul',
    queueSend: 'Trimite',
    queueDelete: 'Șterge',
    queueResume: 'Reluare',
    queueResumeTip: 'întrerupt de Stop — reluați trimiterea rândurilor din coadă',
    queueStuckTitle: 'Mesaj din coadă netrimis',
    queueStuckBody:
      'Un rând din coadă a eșuat repetat la trimitere. Acesta se află încă în coadă — încercați să îl trimiteți din nou.',
    previewUnavailable: 'Previzualizare indisponibilă',
    previewLabel: label => `Previzualizare ${label}`,
    couldNotPreview: label => `Nu s-a putut previzualiza ${label}`,
    removeAttachment: label => `Elimină ${label}`,
    dictating: 'Dictare',
    preparingAudio: 'Pregătire audio',
    speakingResponse: 'Răspuns vocal',
    readingAloud: 'Citire cu voce tare',
    themeSuggestions: 'Sugestii teme desktop',
    noMatchingThemes: 'Nu există teme corespunzătoare.',
    themeTryPre: 'Încercați ',
    themeTryPost: '.',
    attachLabel: 'Atașează',
    files: 'Fișiere…',
    folder: 'Dosar…',
    images: 'Imagini…',
    pasteImage: 'Lipește imaginea',
    url: 'URL…',
    promptSnippets: 'Fragmente de prompt…',
    tipPre: 'Sfat: tastează ',
    tipPost: ' pentru a face referire la fișiere în linie.',
    snippetsTitle: 'Fragmente de prompt',
    snippetsDesc: 'Alege un prompt de pornire pe care să-l introduci în editor.',
    dropFiles: 'Trage fișiere pentru a le atașa',
    dropSession: 'Trage aici pentru a lega acest chat',
    snippets: {
      codeReview: {
        label: 'Revizuire de cod',
        description: 'Auditează modificarea curentă pentru regresii, cazuri de limită ignorate și teste lipsă.',
        text: 'Te rugăm să revizuiești asta pentru erori, regresii și teste lipsă.'
      },
      implementationPlan: {
        label: 'Plan de implementare',
        description: 'Conturează o abordare înainte de a modifica codul, ca diff-ul să rămână concentrat.',
        text: 'Te rugăm să faci un plan de implementare concis înainte de a modifica codul.'
      },
      explainThis: {
        label: 'Explică asta',
        description: 'Parcurge modul în care funcționează codul selectat și indică fișierele cheie.',
        text: 'Te rugăm să explici cum funcționează și să-mi indici fișierele cheie.'
      }
    },
    promptLab: {
      title: 'Laborator de prompturi',
      description: 'Caută, explorează după temă sau salvează-ți propriile prompturi.',
      searchPlaceholder: 'Găsește prompturi',
      saved: 'Prompturi salvate',
      savedEmpty: 'Încă niciun prompt salvat',
      topicsTitle: 'Teme',
      showLess: 'Arată mai puțin',
      showMore: 'Arată mai mult',
      filterAll: 'Toate',
      filterCore: 'OpenAmer',
      filterOwn: 'Ale mele',
      empty: 'Niciun prompt nu corespunde',
      emptyHint: 'Alege altă temă sau golește căutarea.',
      newPrompt: 'Prompt nou',
      newPromptTitle: 'Titlu',
      newPromptBody: 'Textul promptului cu [substituenți]',
      savePrompt: 'Salvează promptul',
      cancelPrompt: 'Anulează',
      bookmark: 'Adaugă promptul la favorite',
      unsavePrompt: 'Elimină din favorite',
      removePrompt: 'Șterge promptul',
      suggestedByCore: 'Sugerat de OpenAmer',
      createdByYou: 'Creat de tine',
      insertHint: 'pe un prompt îl inserează în editor',
      topics: {
        analyze: 'Analizează',
        ask: 'Întreabă',
        assist: 'Asistă',
        followUp: 'Urmărire',
        code: 'Cod',
        create: 'Creează',
        edit: 'Editează',
        learn: 'Învață',
        optimize: 'Optimizează',
        personalize: 'Personalizează',
        prepare: 'Pregătește',
        troubleshoot: 'Depanează'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compară analiza asistată de AI cu analiza manuală pentru [scop]: puncte forte, puncte oarbe și care metodă câștigă în fiecare caz.',
          title: 'Compară AI cu analiza manuală'
        },
        'compare-options': {
          body: 'Listează avantajele și dezavantajele pentru [Opțiunea A] și [Opțiunea B] la [proiect] după aceleași criterii, apoi recomandă una cu motivul.',
          title: 'Cântărește opțiunile A și B'
        },
        'compare-history': {
          body: 'Compară performanța [proiectelor sau abordărilor] în [intervalul de timp] și extrage lecțiile care încă se aplică.',
          title: 'Compară performanța anterioară'
        },
        'summarize-differences': {
          body: 'Rezumă diferențele cheie dintre [instrumentul 1] și [instrumentul 2] pentru [cazul de utilizare] într-un tabel: capabilitate, cost, efort, risc.',
          title: 'Rezumă diferențele dintre instrumente'
        },
        'root-cause': {
          body: 'Analizează [simptomul] și separă cauza rădăcină de efectul secundar. Pentru fiecare ipoteză, numește verificarea care ar infirma-o.',
          title: 'Separă cauza de simptom'
        },
        'measure-claim': {
          body: 'Afirmația mea este [afirmație]. Definește măsurarea exactă care ar demonstra sau infirma-o, apoi ruleaz-o și raportează numărul.',
          title: 'Transformă o afirmație într-o măsurare'
        },
        'clarify-scope': {
          body: 'Înainte să implementezi [sarcina], pune-mi cele cinci întrebări ale căror răspunsuri ar schimba cel mai mult designul.',
          title: 'Clarifică înainte de a construi'
        },
        'challenge-assumptions': {
          body: 'Enumeră toate presupunerile pe care acest plan le face despre [area]. Marchează care sunt verificate și care sunt presupuneri.',
          title: 'Exposează presupunerile ascunse'
        },
        'whats-missing': {
          body: 'Ce lipsește aici pentru a considera [goal] încheiat? Enunță separat lacunele în dovezi, teste, documentație și gestionarea erorilor.',
          title: 'Ce mai lipsește'
        },
        'decision-record': {
          body: 'Scrie o înregistrare scurtă a deciziei pentru [decision]: context, opțiuni analizate, alegere, consecințe și ce ar putea inversa decizia.',
          title: 'Scrie o înregistrare a deciziei'
        },
        'second-opinion': {
          body: 'Joacă rolul unui revizor sceptic al [plan or code]. Unde ai paria că se va strica primul și care e cea mai ieftină protecție împotriva asta?',
          title: 'Cere o a doua opinie'
        },
        'plan-my-day': {
          body: 'Sortează munca deschisă din acest proiect după impact și alege cele trei lucruri pe care ar trebui să le faci azi, cu motivul pentru fiecare.',
          title: 'Îmi planifică ziua'
        },
        'summarize-thread': {
          body: 'Rezuma această conversație: decizii luate, întrebări deschise și ce urmează. Maximum 150 de cuvinte.',
          title: 'Rezuma acest fir'
        },
        'draft-reply': {
          body: 'Redactează un răspuns la [message] în vocea mea: scurt, factual, fără umplutură. Numește singurul lucru care îmi mai trebuie de la ei.',
          title: 'Redactează un răspuns'
        },
        checklist: {
          body: 'Transformă [goal] într-o listă de verificare ordonată, cu un pas de verificare pentru fiecare element, ca nimic să nu poată fi marcat ca făcut fără dovezi.',
          title: 'Transformă asta într-o listă de verificare'
        },
        'meeting-notes': {
          body: 'Transformă aceste note în sarcini cu responsabil și pas următor, apoi enumeră ce a rămas nedecizat.',
          title: 'Note în acțiuni'
        },
        'resume-work': {
          body: 'Citește starea curentă a acestui proiect și spune-mi exact unde am rămas, ce este verificat și care este singurul pas următor.',
          title: 'Continuă de unde am rămas'
        },
        'find-open-todos': {
          body: 'Caută în acest proiect TODO, FIXME și căi de cod neterminate, apoi ordonează-le după risc dacă sunt lăsate așa.',
          title: 'Găsește capetele deschise'
        },
        'recap-session': {
          body: 'Rezuma ultima sesiune pe [topic]: ce s-a schimbat pe disc, ce a fost doar afirmat și ce mai are nevoie de dovezi.',
          title: 'Rezuma ultima sesiune'
        },
        'catch-up-changes': {
          body: 'Arată-mi ce s-a schimbat în acest repo de la [date or commit] și separă schimbările de comportament de refactorizări și formatare.',
          title: 'Pune-te la curent cu modificările'
        },
        'restore-context': {
          body: 'Reconstruiește-mi contextul pentru [task] din repo și note: ce face, cum este testat și unde se strică de obicei.',
          title: 'Recuperează-mi contextul'
        },
        'code-review': {
          body: 'Revizuiește modificarea curentă pentru regresii, cazuri limită omise și teste lipsă. Raportează constatările pe severități, cu fișierul și linia.',
          title: 'Revizuire cod'
        },
        'implementation-plan': {
          body: 'Scrie un plan scurt de implementare înainte de a atinge codul: fișiere, ordinea modificărilor, riscuri și cum se verifică fiecare pas.',
          title: 'Plan de implementare'
        },
        'explain-this': {
          body: 'Explică modul în care funcționează și indică-mi fișierele cheie: punctul de intrare, fluxul de date și partea neevidentă.',
          title: 'Explică acest cod'
        },
        'write-tests': {
          body: 'Scrie testele care lipsesc acestei modificări, inclusiv un test care eșuează înainte de corectură. Rulează-le și arată rezultatul.',
          title: 'Scrie testele lipsă'
        },
        'find-bug': {
          body: 'Află de ce apare [symptom]. Formulează câte o ipoteză pe rând, demonstreaz-o sau infirm-o cu o măsurătoare și abia apoi modifică codul.',
          title: 'Găsește eroarea'
        },
        'tighten-diff': {
          body: 'Redu modificarea la cel mai mic diff care rezolvă problema. Enumeră ce ai lăsa afară și de ce.',
          title: 'Păstrează diff-ul mic'
        },
        'scaffold-feature': {
          body: 'Creează scheletul pentru [feature] de la un capăt la altul: model de date, punct de intrare, teste și documentație. Numește fiecare fișier creat.',
          title: 'Creează scheletul unei funcționalități'
        },
        'write-readme': {
          body: 'Scrie un README pentru acest proiect: ce face, cum se rulează, cum se verifică funcționarea și limitele cunoscute.',
          title: 'Scrie README-ul'
        },
        'api-endpoint': {
          body: 'Adaugă un endpoint pentru [resource]: rută, validare, cazuri de eroare și un test pentru fiecare caz. Urmează modelele existente.',
          title: 'Adaugă un endpoint'
        },
        'ui-component': {
          body: 'Construiește [component] cu primitivele existente: stări pentru încărcare, gol, eroare și complet, plus acces prin tastatură.',
          title: 'Construiește o componentă UI'
        },
        'sample-data': {
          body: 'Generează date de exemplu realiste pentru [entity]: 20 de rânduri care expun cazurile limită pe care UI-ul trebuie să le suporte.',
          title: 'Generează date de exemplu'
        },
        'rename-across': {
          body: 'Redenumește [old name] în [new name] peste tot unde este folosit, inclusiv în teste, documentație și configurare. Afișează lista înainte de editare.',
          title: 'Redenumire în tot codul'
        },
        'extract-function': {
          body: 'Extrage [block] într-o funcție denumită, cu un test. Păstrează comportamentul identic și spune de ce numele este potrivit.',
          title: 'Extrage o funcție'
        },
        'migrate-api': {
          body: 'Migrează [call site] la [new API]. Enumeră fiecare diferență de comportament și acoperă fiecare cu un test.',
          title: 'Migrează la noul API'
        },
        'update-deps': {
          body: 'Actualizează [dependency] la cea mai nouă versiune compatibilă, rulează verificările și raportează ce s-a stricat și diff-ul care a rezolvat.',
          title: 'Actualizează dependențele'
        },
        'format-pass': {
          body: 'Rulează formatorul pe [path] ca un commit separat, ca următoarea modificare reală să fie lizibilă. Demonstrează că diff-ul este doar formatare.',
          title: 'Pas doar de formatare'
        },
        'tour-codebase': {
          body: 'Fă-mi un tur de lectură al acestei baze de cod: cele cinci fișiere care explică cel mai mult, în ordinea potrivită, cu o propoziție fiecare.',
          title: 'Tur al bazei de cod'
        },
        'teach-concept': {
          body: 'Învață-mă [concept] pornind de la ce știu deja despre [related thing], cu un exemplu lucrat și o capcană.',
          title: 'Învață-mă conceptul'
        },
        'trace-dataflow': {
          body: 'Urmărește [value] de unde intră în sistem până unde este stocat și redat. Numește fiecare salt după fișier și funcție.',
          title: 'Urmărește fluxul de date'
        },
        'quiz-me': {
          body: 'Testează-mă la [topic] cu cinci întrebări din ce în ce mai grele, apoi explică-le pe cele la care greșesc.',
          title: 'Testează-mă'
        },
        'reading-list': {
          body: 'Dă-mi o listă scurtă de lectură pe [topic]: sursele primare mai întâi, iar pentru fiecare ce răspunde și ce nu.',
          title: 'Alcătuiește o listă de lectură'
        },
        'profile-hotpath': {
          body: 'Profilează [path or function] și numește primele trei costuri cu cifre. Nu schimba nimic până nu se repetă măsurătoarea.',
          title: 'Profilează calea fierbinte'
        },
        'reduce-tokens': {
          body: 'Reduce la jumătate costul de tokeni al [prompt or request] fără a pierde părțile care schimbă răspunsul. Arată înainte și după.',
          title: 'Reduce costul de tokeni'
        },
        'cache-plan': {
          body: 'Proiectează cache-ul pentru [call]: cheie, invalidare, risc de date învechite și testul care demonstrează că o citire învechită nu poate apărea.',
          title: 'Adaugă un cache'
        },
        'query-tuning': {
          body: 'Accelerează [query] și arată planul înainte și după. Dacă planul nu se schimbă, spune asta și oprește-te.',
          title: 'Reglează interogarea'
        },
        'bundle-size': {
          body: 'Explică ce a făcut [bundle] să crească cu [size] și elimină asta fără a schimba comportamentul. Demonstrează diferența de dimensiune.',
          title: 'Micșorează bundle-ul'
        },
        'set-tone': {
          body: 'De acum înainte răspunde în [ton, de ex. direct și scurt]. Păstrează codul și commit-urile în engleză.',
          title: 'Setează tonul'
        },
        'set-format': {
          body: 'Răspunde mai întâi cu rezultatul, apoi cu cel mult trei rânduri de susținere. Fără preambul, fără rezumat la final.',
          title: 'Setează formatul răspunsului'
        },
        'define-boundaries': {
          body: 'Reține aceste reguli pentru acest proiect: fă mereu [do this], nu face niciodată [do that]. Aplică-le fără să mai întrebi.',
          title: 'Definește ce se face și ce nu'
        },
        'remember-context': {
          body: 'Stochează asta ca context durabil: [fact]. Folosește-l în sesiuni viitoare fără să întrebi.',
          title: 'Reține acest context'
        },
        'explain-my-style': {
          body: 'Citește-mi ultimele mesaje și descrie stilul meu de lucru în cinci puncte, apoi spune-mi ce ar trebui să schimbi ca să te adaptezi.',
          title: 'Citește-mi stilul'
        },
        'release-checklist': {
          body: 'Scrie lista de verificare pentru lansarea [version]: ce se verifică, ce se livrează, ce se anunță și declanșatorul de rollback.',
          title: 'Checklist de lansare'
        },
        'migration-plan': {
          body: 'Scrie planul de migrare pentru [change]: ordinea pașilor, ce rulează de două ori în siguranță și cum verifici fiecare etapă.',
          title: 'Plan de migrare'
        },
        'test-plan': {
          body: 'Scrie planul de testare pentru [feature]: cazurile care contează, câte un test pentru fiecare și pe care l-ai scrie primul.',
          title: 'Plan de testare'
        },
        'risk-register': {
          body: 'Listează riscurile pentru [plan] cu probabilitate, impact și cel mai ieftin semnal timpuriu pentru fiecare.',
          title: 'Registru de riscuri'
        },
        'rollback-plan': {
          body: 'Scrie planul de rollback pentru [change]: pașii exacți de revenire, ce date trebuie păstrate și cum dovedești că rollback-ul a funcționat.',
          title: 'Plan de rollback'
        },
        'debug-repro': {
          body: 'Construiește cea mai mică reproducere a lui [bug] și arată că eșuează. Nicio corectare înainte de a fi reproducerea fiabilă.',
          title: 'Construiește o reproducere'
        },
        'read-stacktrace': {
          body: 'Citește acest stack trace, indică primul frame care ne aparține și spune în ce stare se afla codul atunci.',
          title: 'Citește stack trace-ul'
        },
        'flaky-test': {
          body: 'Află de ce [test] este instabil: e vorbă de timp, de stare partajată sau de mediu? Raportează dovezile, apoi corectează cauza.',
          title: 'Stabilizează un test instabil'
        },
        'env-diff': {
          body: 'Compară mediul în care [thing] funcționează cu cel în care eșuează: versiuni, căi, variabile de mediu, permisiuni.',
          title: 'Compară mediile'
        },
        'recover-state': {
          body: 'Această stare este deteriorată: [symptom]. Determină ce mai este intact, fă o copie de rezervă, apoi repară câte un pas verificabil.',
          title: 'Recuperează o stare deteriorată'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenți',
    background: count => `${count} Fundal`,
    subagents: count => `${count} ${count === 1 ? 'Subagent' : 'Subagenți'}`,
    todos: (done, total) => `Sarcini ${done}/${total}`,
    running: 'Rulează',
    stop: 'Oprește',
    dismiss: 'Ignoră',
    exit: code => `ieșire ${code}`,
    coding: {
      title: 'Arbore de lucru',
      noBranch: 'Fără ramură',
      detached: 'detașat',
      clean: 'Curat',
      changed: count => `${count} modificate`,
      ahead: count => `${count} înainte`,
      behind: count => `${count} în urmă`,
      review: 'Revizuire',
      close: 'Închide',
      openChanges: 'Deschide modificările',
      openFile: 'Deschide fișierul',
      stage: 'Pregătește',
      unstage: 'Scoate din pregătire',
      stageAll: 'Pregătește tot',
      viewAsTree: 'Vizualizare ca arbore',
      viewAsList: 'Vizualizare ca listă',
      revert: 'Revenire',
      revertAll: 'Revenire la toate',
      revertConfirm:
        'Renunți la modificările acestui fișier și îl restaurezi la starea comisă? Această acțiune nu poate fi anulată.',
      revertAllConfirm:
        'Renunți la toate modificările și restaurezi fișierele la starea comisă? Această acțiune nu poate fi anulată.',
      staged: 'Pregătite',
      noChanges: 'Nicio modificare',
      notRepo: 'Nu este un repository git',
      noDiff: 'Nicio diferență de afișat',
      scopeUncommitted: 'Necomise',
      scopeBranch: 'Ramură',
      scopeLastTurn: 'Ultima rundă',
      commit: 'Comite',
      commitAndPush: 'Comite și trimite',
      commitPlaceholder: 'Mesaj (⌘↵ pentru comitere)',
      generateCommitMessage: 'Generează mesaj de commit',
      stopGenerating: 'Oprește generarea',
      createPr: 'Creează PR',
      openPr: 'Deschide PR',
      ghMissing: 'Instalează GitHub CLI (gh) și autentifică-te pentru a deschide PR-uri',
      agentShip: 'Cere OpenAmer să deschidă PR',
      agentShipPrompt:
        'Revizuiește modificările curente, fă commit cu un mesaj conventional-commit clar, împinge branch-ul și deschide un pull request.',
      newBranch: 'Branch nou',
      branchOffFrom: base => `Branch nou din ${base}`,
      switchTo: branch => `Comută la ${branch}`,
      switchFailed: branch => `Nu s-a putut comuta la ${branch}`,
      worktrees: 'Arbori de lucru'
    }
  },
  updates: {
    stages: {
      idle: 'Se pregătește…',
      prepare: 'Se pregătește…',
      fetch: 'Se descarcă…',
      pull: 'Aproape gata…',
      pydeps: 'Se finalizează…',
      update: 'Se actualizează OpenAmer…',
      rebuild: 'Se reconstruiește aplicația desktop…',
      restart: 'Se repornește OpenAmer…',
      done: 'Actualizare finalizată',
      manual: 'Actualizează din terminal',
      guiSkew: 'Actualizează aplicația desktop',
      error: 'Actualizare suspendată'
    },
    checking: 'Se caută actualizări…',
    checkFailedTitle: 'Nu s-au putut verifica actualizările',
    tryAgain: 'Încearcă din nou',
    notAvailableTitle: 'Actualizare indisponibilă',
    unsupportedMessage: 'Această versiune de OpenAmer nu se poate actualiza din interiorul aplicației.',
    connectionRetry: 'Verifică conexiunea și încearcă din nou.',
    latestBody: 'Folosești cea mai recentă versiune.',
    latestBodyBackend: 'Backendul rulează cea mai recentă versiune.',
    allSetTitle: 'Totul este pregătit',
    availableTitle: 'Actualizare nouă disponibilă',
    availableBody: 'O nouă versiune de OpenAmer este gata de instalare.',
    availableTitleBackend: 'Actualizare pentru backend disponibilă',
    availableBodyBackend: 'O versiune mai nouă a backendului OpenAmer conectat este gata de instalare.',
    availableBodyNoChangelog:
      'O versiune mai nouă este gata. Notele de lansare nu sunt disponibile pentru acest tip de instalare.',
    updateNow: 'Actualizează acum',
    maybeLater: 'Poate mai târziu',
    moreChanges: count => `+ ${count} modificare suplimentară${count === 1 ? 'modificare' : 'modificări'} inclusă.`,
    manualTitle: 'Actualizează din terminalul tău',
    manualBody:
      'Ai instalat OpenAmer din linia de comandă, așa că actualizările rulează tot acolo. Lipește asta în terminalul tău:',
    manualPickedUp: 'OpenAmer va prelua noua versiune data viitoare când îl pornești.',
    guiSkewTitle: 'Actualizează aplicația desktop',
    guiSkewBody:
      'Backendul a fost actualizat, dar acest pachet al aplicației desktop nu a fost modificat. Actualizează sau reinstalează aplicația desktop OpenAmer (AppImage / .deb / .rpm) pentru a se potrivi.',
    copy: 'Copiază',
    copied: 'Copiat',
    done: 'Gata',
    applyingBody:
      'Actualizatorul OpenAmer preia controlul într-o fereastră proprie și redeschide automat OpenAmer când termină. Te rugăm să nu redeschizi tu OpenAmer în timp ce se actualizează.',
    applyingBodyBackend:
      'Backendul la distanță aplică actualizarea și va reporni. OpenAmer se reconectează automat când revine.',
    applyingClose: 'Această fereastră se va închide în timpul actualizării, apoi OpenAmer se redeschide singur.',
    errorTitle: 'Actualizarea nu s-a terminat',
    errorBody: 'Fără grijă — nu s-a pierdut nimic. Poți încerca din nou acum.',
    notNow: 'Nu acum',
    applyStatus: {
      preparing: 'Se actualizează backendul…',
      pulling: 'Se actualizează backendul…',
      restarting: 'Backendul repornește pentru a încărca actualizarea…',
      notAvailable: 'Actualizarea nu este disponibilă pentru acest backend.',
      failed: 'Actualizarea backendului a eșuat.',
      noReturn:
        'Backendul nu a revenit online. Este posibil ca actualizarea să nu se fi finalizat — verifică gazda backendului.'
    },
    appErrors: {
      updateLocked:
        'Actualizare abandonată: o altă fereastră OpenAmer sau un terminal care rulează openamer ține această instalare deschisă. Închide-l și încearcă din nou.',
      updateFailed: 'Actualizarea nu s-a finalizat. Nicio grijă — nu s-a pierdut nimic. Poți încerca din nou acum.'
    }
  },
  install: {
    stageStates: {
      pending: 'În așteptare',
      running: 'Se instalează',
      succeeded: 'Finalizat',
      skipped: 'Omis',
      failed: 'Eșuat'
    },
    oneTimeTitle: 'OpenAmer necesită o instalare unică',
    unsupportedDesc: platform =>
      `Instalarea automată la prima lansare nu este încă disponibilă pe ${platform}. Deschide Terminal și rulează comanda de mai jos, apoi relansează această aplicație. Lansările ulterioare vor sări peste acest pas.`,
    installCommand: 'Comandă de instalare',
    copyCommand: 'Copiază comanda',
    viewDocs: 'Vezi documentația de instalare',
    installTo: 'Se va instala în',
    retryAfterRun: 'Am rulat-o -- reîncearcă',
    setupChoiceTitle: 'Configurează OpenAmer Desktop',
    setupChoiceDesc:
      'Conectează această aplicație la un gateway OpenAmer pe care îl rulezi deja sau instalează OpenAmer local pe acest computer.',
    connectExistingTitle: 'Conectează-te la OpenAmer existent',
    connectExistingShort: 'Conectează unul existent',
    connectExistingDesc:
      'Folosește un backend remote cu token de sesiune sau autentificare în browser. Nu va porni nicio instalare locală.',
    installLocalTitle: 'Instalează OpenAmer local',
    installLocalDesc: 'Descarcă OpenAmer, creează mediul Python și rulează backendul pe acest computer.',
    localStartUnavailable: 'Instalarea locală nu a putut porni. Repornește OpenAmer Desktop și încearcă din nou.',
    remoteSetupTitle: 'Conectează-te la OpenAmer existent',
    remoteSetupDesc:
      'Introdu URL-ul gateway-ului. OpenAmer Desktop va detecta dacă este nevoie de un token sau de conectare prin browser.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'Folosește URL-ul de bază al gateway-ului OpenAmer, inclusiv https:// pentru acces remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Se detectează autentificarea gateway-ului...',
    probeError: 'Nu s-a putut accesa acel gateway OpenAmer.',
    identityProvider: 'furnizorul tău de identitate',
    authTitle: 'Autentificare',
    authNeedsOauth: provider => `Conectează-te cu ${provider} înainte de a testa acest gateway.`,
    authSignedIn: 'Conectarea prin browser a fost finalizată.',
    connected: 'Conectat',
    signIn: 'Conectează-te',
    signInWith: provider => `Conectează-te cu ${provider}`,
    enterUrlFirst: 'Introdu mai întâi un URL de gateway.',
    signInIncomplete: 'Fereastra de conectare s-a închis înainte de finalizarea autentificării.',
    tokenTitle: 'Token de sesiune',
    tokenDesc: 'Lipește tokenul de sesiune din fișierul .env al gateway-ului remote.',
    pasteSessionToken: 'Lipește tokenul de sesiune',
    incompleteSignInTest: 'Conectează-te înainte de a testa acest gateway cu autentificare OAuth.',
    incompleteTokenTest: 'Introdu un token de sesiune înainte de a testa acest gateway.',
    testConnection: 'Testează conexiunea',
    testSucceeded: (baseUrl, version) => `Conectat la ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplică și reconectează',
    backToSetup: 'Înapoi',
    failedTitle: 'Instalarea a eșuat',
    settingUpTitle: 'Se configurează OpenAmer Agent',
    finishingTitle: 'Se finalizează',
    failedDesc:
      'Unul dintre pașii de instalare a eșuat. Pe Windows, acest lucru se poate întâmpla dacă rulează o altă instanță OpenAmer CLI sau desktop. Oprește orice instanță OpenAmer care rulează, apoi încearcă din nou. Verifică detaliile de mai jos sau jurnalul aplicației desktop pentru transcrierea completă.',
    activeDesc:
      'Aceasta este o configurare unică. Instalatorul OpenAmer descarcă dependențele și îți configurează sistemul. Lansările ulterioare vor sări peste acest pas.',
    progress: (completed, total) => `${completed} din ${total} pași finalizați`,
    currentStage: stage => ` -- acum: ${stage}`,
    fetchingManifest: 'Se preia manifestul instalatorului...',
    error: 'Eroare',
    hideOutput: 'Ascunde ieșirea instalatorului',
    showOutput: 'Afișează ieșirea instalatorului',
    lines: count => `${count} ${count === 1 ? 'linie' : 'linii'}`,
    noOutput: 'Încă nu există ieșire.',
    cancelling: 'Se anulează...',
    cancelInstall: 'Anulează instalarea',
    transcriptSaved: 'Transcrierea completă salvată în',
    copiedOutput: 'Copiat!',
    copyOutput: 'Copiază rezultatul',
    reloadRetry: 'Reîncarcă și încearcă din nou'
  },
  onboarding: {
    headerTitle: 'Să te configurăm cu OpenAmer Agent',
    headerDesc:
      'Conectează un furnizor de modele pentru a începe conversația. Majoritatea opțiunilor necesită un singur clic.',
    preparingInstall: 'OpenAmer finalizează instalarea. De obicei durează sub un minut la prima rulare.',
    starting: 'Se pornește OpenAmer…',
    lookingUpProviders: 'Se caută furnizori...',
    collapse: 'Restrânge',
    otherProviders: 'Alți furnizori',
    haveApiKey: 'Am o cheie API',
    chooseLater: 'Voi alege un furnizor mai târziu',
    recommended: 'Recomandat',
    connected: 'Conectat',
    featuredPitch: 'O singură subscripție, 300+ modele de top — modul recomandat de a rula OpenAmer',
    fireworksPitch: 'API direct pentru modele — modele de top găzduite de Fireworks',
    openRouterPitch: 'O singură cheie, sute de modele — o opțiune implicită solidă',
    apiKeyOptions: {
      fireworks: {
        short: 'API direct pentru modele',
        description: 'Acces direct la modelele găzduite de Fireworks AI.'
      },
      openrouter: {
        short: 'o cheie, multe modele',
        description: 'Găzduiește sute de modele cu o singură cheie. Opțiune implicită bună pentru instalări noi.'
      },
      openai: {
        short: 'Modele din clasa GPT',
        description: 'Acces direct la modelele OpenAI.'
      },
      gemini: {
        short: 'Modele Gemini',
        description: 'Acces direct la modelele Google Gemini.'
      },
      xai: {
        short: 'Modele Grok',
        description: 'Acces direct la modelele xAI Grok.'
      },
      local: {
        short: 'auto-găzduit',
        description:
          'Îndreaptă OpenAmer către un endpoint compatibil OpenAI local sau auto-găzduit (vLLM, llama.cpp, Ollama etc.).'
      }
    },
    backToSignIn: 'Înapoi la autentificare',
    getKey: 'Obține o cheie',
    replaceCurrent: 'Înlocuiește valoarea curentă',
    pasteApiKey: 'Lipește cheia API',
    localApiKeyPlaceholder: 'Cheie API (opțională — doar dacă endpointul tău o necesită)',
    couldNotSave: 'Nu s-a putut salva acreditarea.',
    connecting: 'Se conectează',
    update: 'Actualizează',
    flowSubtitles: {
      pkce: 'Deschide browserul pentru autentificare, apoi continuă aici',
      device_code: 'Deschide o pagină de verificare în browser — OpenAmer se conectează automat',
      external: 'Autentifică-te o dată în terminal, apoi revino la conversație'
    },
    startingSignIn: provider => `Se începe autentificarea pentru ${provider}...`,
    verifyingCode: provider => `Se verifică codul cu ${provider}...`,
    connectedProvider: provider => `${provider} conectat`,
    connectedPicking: provider => `${provider} conectat. Se alege un model implicit...`,
    signInFailed: 'Autentificarea a eșuat. Încearcă din nou.',
    pickDifferentProvider: 'Alege alt furnizor',
    signInWith: provider => `Autentifică-te cu ${provider}`,
    openedBrowser: provider => `Am deschis ${provider} în browserul tău.`,
    authorizeThere: 'Autorizează OpenAmer acolo.',
    copyAuthCode: 'Copiază codul de autorizare și lipește-l mai jos.',
    pasteAuthCode: 'Lipește codul de autorizare',
    reopenAuthPage: 'Redeschide pagina de autorizare',
    autoBrowser: provider =>
      `Am deschis ${provider} în browser. Autorizează OpenAmer acolo și vei fi conectat automat — nu trebuie să copiezi sau să lipești nimic.`,
    reopenSignInPage: 'Redeschide pagina de autentificare',
    waitingAuthorize: 'Se așteaptă autorizarea...',
    externalPending: provider =>
      `${provider} se autentifică prin propriul CLI. Rulează această comandă într-un terminal, apoi revino și alege „M-am autentificat”:`,
    signedIn: 'M-am autentificat',
    deviceCodeOpened: provider => `Am deschis ${provider} în browser. Introdu acest cod acolo:`,
    reopenVerification: 'Redeschide pagina de verificare',
    copy: 'Copiază',
    defaultModel: 'Model implicit',
    freeTier: 'Nivel gratuit',
    pro: 'Pro',
    free: 'Gratuit',
    price: (input, output) => `${input} intrare / ${output} ieșire per Mtok`,
    change: 'Schimbă',
    startChatting: 'Începe',
    docs: provider => `${provider} documentație`
  },
  modelPicker: {
    title: 'Schimbă modelul',
    current: 'curent:',
    unknown: '(necunoscut)',
    search: 'Filtrează furnizorii și modelele...',
    noModels: 'Nu s-au găsit modele.',
    addProvider: 'Adaugă furnizor',
    loadFailed: 'Nu s-au putut încărca modelele',
    noAuthenticatedProviders: 'Nu există furnizori autentificați.',
    pro: 'Pro',
    proNeedsSubscription: 'Modelele Pro necesită un abonament OpenAmer plătit.',
    free: 'Gratuit',
    freeTier: 'Nivel gratuit',
    priceTitle: 'Preț intrare / ieșire la un milion de tokeni',
    wasPrice: 'a fost'
  },
  modelVisibility: {
    title: 'Modele',
    search: 'Caută modele',
    noAuthenticatedProviders: 'Niciun furnizor autentificat.',
    addProvider: 'Adaugă furnizor…'
  },
  shell: {
    windowControls: 'Controale fereastră',
    paneControls: 'Controale panou',
    appControls: 'Controale aplicație',
    modelMenu: {
      search: 'Caută modele',
      noModels: 'Niciun model găsit',
      editModels: 'Editează modelele…',
      refreshModels: 'Reîmprospătează modelele',
      fast: 'Rapid'
    },
    modelOptions: {
      noOptions: 'Nicio opțiune pentru acest model',
      options: 'Opțiuni',
      thinking: 'Gândire',
      fast: 'Rapid',
      effort: 'Efort',
      minimal: 'Minim',
      low: 'Scăzut',
      medium: 'Mediu',
      high: 'Ridicat',
      xhigh: 'Foarte ridicat',
      max: 'Maxim',
      ultra: 'Ultra',
      updateFailed: 'Actualizarea opțiunii modelului a eșuat',
      fastFailed: 'Actualizarea modului rapid a eșuat'
    },
    gatewayMenu: {
      gateway: 'Poartă de acces',
      connected: 'Conectat',
      connecting: 'Se conectează',
      offline: 'Deconectat',
      inferenceReady: 'Inferență pregătită',
      inferenceNotReady: 'Inferență nepregătită',
      checkingInference: 'Se verifică inferența',
      disconnected: 'Deconectat',
      openSystem: 'Deschide panoul de sistem',
      connection: label => `Conexiune: ${label}`,
      recentActivity: 'Activitate recentă',
      viewAllLogs: 'Vezi toate jurnalele →',
      messagingPlatforms: 'Platforme de mesagerie'
    },
    approvalMode: {
      title: 'Mod de aprobare',
      ariaLabel: mode => `Mod de aprobare: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Întreabă înainte de acțiuni care necesită aprobare',
      smart: 'Inteligent',
      smartDescription: 'Evaluează automat acțiunile și întreabă când este necesar',
      off: 'Oprit',
      offDescription: 'Rulează fără solicitări de aprobare'
    },
    statusbar: {
      unknown: 'necunoscut',
      restart: 'repornire',
      update: 'actualizare',
      updateInProgress: 'Actualizare în curs',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commit-uri'} în urmă de ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Distanță: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Conectat la OpenAmer Cloud la ${host} · faceți clic pentru a gestiona`,
      connectionSshTooltip: host => `Conectat prin SSH la ${host} · faceți clic pentru a gestiona`,
      connectionRemoteTooltip: host => `Conectat la backend la distanță ${host} · faceți clic pentru a gestiona`,
      backendLabel: version => `server v${version}`,
      commit: sha => `commit ${sha}`,
      branch: branch => `ramură ${branch}`,
      closeCommandCenter: 'Închideți centrul de comenzi',
      openCommandCenter: 'Deschideți centrul de comenzi',
      showTerminal: 'Afișați terminalul',
      hideTerminal: 'Ascundeți terminalul',
      gateway: 'Poartă de acces',
      gatewayReady: 'pregătit',
      gatewayNeedsSetup: 'necesită configurare',
      gatewayChecking: 'se verifică',
      gatewayConnecting: 'se conectează',
      gatewayOffline: 'deconectat',
      gatewayRestarting: 'se repornește…',
      gatewayTitle: 'Starea gateway-ului de inferență OpenAmer',
      agents: 'Agenți',
      closeAgents: 'Închide agenții',
      openAgents: 'Deschide agenții',
      subagents: count => `${count} ${count === 1 ? 'subagent' : 'subagenți'}`,
      failed: count => `${count} eșuat`,
      running: count => `${count} rulează`,
      cron: 'Cron',
      openCron: 'Deschide joburile cron',
      webhooks: 'Webhook-uri',
      openWebhooks: 'Deschide webhook-urile',
      starmap: 'Graful memoriei',
      openStarmap: 'Deschide graful memoriei',
      turnRunning: 'Rulează',
      currentTurnElapsed: 'Timp scurs din tura curentă',
      contextUsage: 'Utilizarea contextului',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversație',
          mcp: 'MCP',
          memory: 'Memorie',
          rules: 'Reguli',
          skills: 'Abilități',
          subagent_definitions: 'Definiții subagenți',
          system_prompt: 'Prompt de sistem',
          tool_definitions: 'Definiții instrumente'
        },
        empty: 'Nu există încă date de context',
        loading: 'Se încarcă defalcarea…',
        percentFull: percent => `${percent}% Plin`,
        title: 'Utilizare context',
        tokenSummary: (used, max) => `${used} / ${max} Tokenuri`
      },
      openContextUsage: 'Deschide defalcarea utilizării contextului',
      session: 'Sesiune',
      runtimeSessionElapsed: 'Timp scurs din sesiunea runtime',
      yoloOn: 'YOLO activat — aprobă automat comenzile periculoase. Clic pentru dezactivare. Shift+clic comută global.',
      yoloOff: 'YOLO dezactivat — clic pentru aprobarea automată a comenzilor periculoase. Shift+clic comută global.',
      modelNone: 'niciunul',
      noModel: 'niciun model',
      switchModel: 'Schimbă modelul',
      openModelPicker: 'Deschide selectorul de model',
      modelPinned: 'fixat de tine; conversațiile noi îl folosesc în locul valorii implicite din Setări',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Bara laterală dreaptă',
    panelsAria: 'Panourile barei laterale drepte',
    files: 'Sistem de fișiere',
    terminal: 'Terminal',
    noFolderSelected: 'Niciun folder selectat',
    changeCwdTitle: 'Schimbă directorul de lucru',
    remotePickerTitle: 'Alege folderul de la distanță',
    remotePickerDescription: 'Răsfoiește folderele de pe backendul conectat.',
    remotePickerSelect: 'Selectează folderul',
    folderTip: cwd => `${cwd} — fă clic pentru a schimba folderul`,
    openFolder: 'Deschide folderul',
    refreshTree: 'Reîmprospătează arborele',
    collapseAll: 'Restrânge toate folderele',
    previewUnavailable: 'Previzualizare indisponibilă',
    couldNotPreview: path => `Nu s-a putut previzualiza ${path}`,
    noProjectTitle: 'Niciun proiect',
    noProjectBody: 'Deschide un proiect pentru a-i răsfoi fișierele și a revizui modificările.',
    noProjectOpen: 'Niciun proiect deschis',
    noDiffs: 'Fără diferențe',
    unreadableTitle: 'Ilizibil',
    unreadableBody: error => `Nu s-a putut citi acest folder (${error}).`,
    emptyTitle: 'Gol',
    emptyBody: 'Acest folder este gol.',
    treeErrorTitle: 'Eroare arbore',
    treeErrorBody: 'Arborele de fișiere a întâmpinat o eroare la afișarea acestui folder.',
    tryAgain: 'Încearcă din nou',
    loadingTree: 'Se încarcă arborele de fișiere',
    loadingFiles: 'Se încarcă fișierele',
    terminalHide: 'Ascunde terminalul',
    terminalsAria: 'Terminale',
    terminalNew: 'Terminal nou',
    terminalCloseOthers: 'Închide celelalte',
    terminalCloseAll: 'Închide toate',
    addToChat: 'Adaugă la chat'
  },
  preview: {
    tab: 'Previzualizare',
    closeTab: label => `Închide ${label}`,
    closeOthers: 'Închide celelalte',
    closeToRight: 'Închide la dreapta',
    closeAll: 'Închide toate',
    closePane: 'Închide panoul de previzualizare',
    loading: 'Se încarcă previzualizarea',
    unavailable: 'Previzualizare indisponibilă',
    opening: 'Se deschide...',
    hide: 'Ascunde',
    openPreview: 'Deschide previzualizarea',
    openInBrowser: 'Deschide în browser',
    linkHint: '⌘/Ctrl-clic pentru panoul de previzualizare',
    sourceLineTitle: 'Clic pentru selectare · shift-clic pentru extindere · trage în compozitor',
    source: 'SURSĂ',
    renderedPreview: 'PREVIZUALIZARE',
    diff: 'DIFERENȚE',
    unknownSize: 'dimensiune necunoscută',
    binaryTitle: 'Pare a fi un fișier binar',
    binaryBody: label => `Previzualizarea ${label} poate afișa text ilizibil.`,
    largeTitle: 'Acest fișier este mare',
    largeBody: (label, size) => `${label} este ${size}. OpenAmer va afișa doar primii 512 KB.`,
    previewAnyway: 'Previzualizează oricum',
    truncated: 'Se afișează primii 512 KB.',
    noInlineTitle: 'Fără previzualizare inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} poate fi totuși atașat ca context.`,
    edit: 'Editează',
    editing: 'Se editează',
    unsavedChanges: 'Modificări nesalvate',
    saveFailed: message => `Nu s-a putut salva: ${message}`,
    diskChangedTitle: 'Fișier modificat pe disc',
    diskChangedBody:
      'Acest fișier s-a modificat de când l-ai deschis. Suprascrie-l cu versiunea ta sau renunță la modificări și reîncarcă-l?',
    overwrite: 'Suprascrie',
    discardReload: 'Renunță și reîncarcă',
    console: {
      deselect: 'Deselectează intrarea',
      select: 'Selectează intrarea',
      copyFailed: 'Nu s-a putut copia ieșirea consolei',
      copyEntry: 'Copiază această intrare',
      sendEntry: 'Trimite această intrare în chat',
      messages: count => `${count} mesaje de consolă`,
      resize: 'Redimensionează consola de previzualizare',
      title: 'Consolă de previzualizare',
      selected: count => `${count} selectate`,
      sendToChat: 'Trimite în chat',
      copySelected: 'Copiază selecția în clipboard',
      copyAll: 'Copiază tot în clipboard',
      copy: 'Copiază',
      clear: 'Golește',
      empty: 'Încă nu există mesaje de consolă.',
      promptHeader: 'Consolă de previzualizare:',
      sentTitle: 'Trimis în chat',
      sentMessage: count => `${count} intrare în jurnal${count === 1 ? 'y' : 'ies'} adăugată în editor`
    },
    web: {
      appFailedToBoot: 'Aplicația de previzualizare nu a pornit',
      serverNotFound: 'Serverul nu a fost găsit',
      failedToLoad: 'Previzualizarea nu s-a încărcat',
      tryAgain: 'Încearcă din nou',
      restarting: 'OpenAmer se repornește...',
      askRestart: 'Cere-i lui OpenAmer să repornească serverul',
      lookingRestart: taskId => `OpenAmer caută un server de previzualizare de repornit (${taskId})`,
      restartingTitle: 'Se repornește serverul de previzualizare',
      restartingMessage: 'OpenAmer lucrează în fundal. Urmărește consola de previzualizare pentru progres.',
      startRestartFailed: message => `Nu s-a putut începe repornirea serverului: ${message}`,
      restartFailed: 'Repornirea serverului a eșuat',
      hideConsole: 'Ascunde consola de previzualizare',
      showConsole: 'Afișează consola de previzualizare',
      hideDevTools: 'Ascunde instrumentele de dezvoltare pentru previzualizare',
      openDevTools: 'Deschide instrumentele de dezvoltare pentru previzualizare',
      finishedRestarting: message =>
        `OpenAmer a terminat repornirea serverului de previzualizare${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Repornirea serverului a eșuat: ${message}`,
      unknownError: 'eroare necunoscută',
      restartedTitle: 'Serverul de previzualizare a fost repornit',
      reloadingNow: 'Se reîncarcă previzualizarea.',
      restartFailedTitle: 'Repornirea previzualizării a eșuat',
      restartFailedMessage: 'OpenAmer nu a putut reporni serverul.',
      stillWorking:
        'OpenAmer lucrează în continuare, dar nu a sosit încă niciun rezultat al repornirii. Comanda serverului rulează posibil în prim plan.',
      workspaceReloading: 'Spațiul de lucru s-a schimbat, se reîncarcă previzualizarea',
      fileChanged: url => `Fișier modificat, se reîncarcă previzualizarea: ${url}`,
      filesChanged: (count, url) => `${count} modificări de fișiere, se reîncarcă previzualizarea: ${url}`,
      watchFailed: message => `Nu s-a putut urmări fișierul de previzualizare: ${message}`,
      moduleMimeDescription:
        'Scripturile modulelor sunt servite cu tipul MIME greșit. De obicei, asta înseamnă că un server de fișiere statice servește o aplicație Vite/React în locul serverului de dezvoltare al proiectului.',
      loadFailedConsole: (code, message) => `Încărcare eșuată${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Pagina de previzualizare nu a putut fi accesată.',
      openTarget: url => `Deschide ${url}`,
      fallbackTitle: 'Previzualizare'
    }
  },
  zones: {
    showHeader: 'Arată antetul',
    hideHeader: 'Ascunde antetul',
    minimize: 'Minimizează',
    restore: 'Restaură',
    closeRunningTitle: 'Închizi fila în execuție?',
    closeRunningBody:
      'Această conversație încă lucrează (sau așteaptă inputul tău). Închiderea filei o ascunde — sesiunea își păstrează progresul și poate fi redeschisă din bara laterală.',
    closeRunningConfirm: 'Închide fila',
    closeOthers: 'Închide celelalte',
    closeToRight: 'Închide la dreapta',
    closeAll: 'Închide toate',
    newSessionTab: 'Filă sesiune nouă',
    split: dir => `Împarte ${dir}`,
    move: dir => `Mută ${dir}`,
    dirUp: 'sus',
    dirDown: 'jos',
    dirLeft: 'stânga',
    dirRight: 'dreapta',
    pluginDisabled: pluginId => `Plugin "${pluginId}" dezactivat`,
    pluginDisabledBody: 'Reactivează-l din Setări → Pluginuri pentru a readuce panoul.',
    missingPane: paneId => `panou lipsă: ${paneId}`,
    editTitle: 'Aspecte',
    editHint: 'Alege un aranjament sau trage panouri între zone. Fă clic dreapta pe o zonă pentru a o împărți.',
    reset: 'Resetează',
    templates: 'Șabloane',
    custom: 'Personalizat',
    newGridLayout: 'Aranjament nou de grilă',
    saveCurrentAs: 'Salvează aranjamentul curent ca șablon',
    nameLayoutPlaceholder: 'Denumește acest layout…',
    deletePreset: name => `Șterge ${name}`,
    zoneEditorTitle: 'Editor zone',
    editorHintPre: 'clic pentru a diviza · ',
    editorHintPost:
      ' întoarce linia · trage peste zone pentru a fuziona · trage marginile comune pentru a redimensiona',
    templateColumns: 'Coloane',
    templateRows: 'Rânduri',
    templateGrid: 'Grilă',
    templatePriority: 'Prioritate',
    zoneTag: index => `zonă ${index}`,
    mergeZones: count => `Îmbină ${count} zone`,
    customZoneName: count => `Zonă personalizată ${count}`,
    layoutNamePlaceholder: fallback => `Nume layout (${fallback})`,
    saveApply: 'Salvează și aplică',
    notExpressible: 'această aranjare se împletește (pinwheel) — încă nu poate fi exprimată ca divizări imbricate',
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Se încarcă sesiunea',
      showEarlier: 'Arată mesajele anterioare',
      loadingResponse: 'OpenAmer încarcă un răspuns',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Se gândește',
      today: time => `Astăzi, ${time}`,
      yesterday: time => `Ieri, ${time}`,
      copy: 'Copiază',
      refresh: 'Reîmprospătează',
      moreActions: 'Mai multe acțiuni',
      branchNewChat: 'Ramifică în chat nou',
      dismissError: 'Închide eroarea',
      readAloudFailed: 'Citirea cu voce tare a eșuat',
      preparingAudio: 'Se pregătește audio...',
      stopReading: 'Oprește citirea',
      readAloud: 'Citește cu voce tare',
      editMessage: 'Editează mesajul',
      expandMessage: 'Extinde mesajul',
      scrollToBottom: 'Derulează la final',
      stop: 'Oprește',
      restorePrevious: 'Restaurează punctul de control anterior',
      restoreCheckpoint: 'Restaurează punctul de control',
      restoreFromHere: 'Restaurează punctul de control — rulează din nou de la acest prompt',
      restoreTitle: 'Restaurezi la acest punct de control?',
      restoreBody:
        'Tot ce urmează după acest prompt este eliminat din conversație, iar promptul rulează din nou de aici.',
      restoreConfirm: 'Restaurează și rulează din nou',
      restoreNext: 'Restaurează următorul punct de control',
      goForward: 'Mergi înainte',
      sendEdited: 'Trimite mesajul editat',
      attachingFile: 'Se atașează…'
    },
    approval: {
      gatewayDisconnected: 'Gateway-ul OpenAmer nu este conectat',
      sendFailed: 'Nu s-a putut trimite răspunsul de aprobare',
      run: 'Rulează',
      command: 'Comandă',
      moreOptions: 'Mai multe opțiuni de aprobare',
      allowSession: 'Permite această sesiune',
      alwaysAllowMenu: 'Permite întotdeauna…',
      jumpToApproval: 'Aprobare necesară',
      reject: 'Respinge',
      alwaysTitle: 'Permiți întotdeauna această comandă?',
      alwaysDescription: pattern =>
        `Aceasta adaugă modelul „${pattern}” în lista ta permanentă de permisiuni (~/.openamer/config.yaml). OpenAmer nu va mai întreba pentru comenzi ca aceasta — nici în această sesiune, nici în vreuna viitoare.`,
      alwaysAllow: 'Permite întotdeauna'
    },
    clarify: {
      notReady: 'Solicitarea de clarificare nu este încă pregătită',
      gatewayDisconnected: 'Gateway-ul OpenAmer nu este conectat',
      sendFailed: 'Nu s-a putut trimite răspunsul de clarificare',
      loadingQuestion: 'Se încarcă întrebarea…',
      other: 'Altele (scrie răspunsul tău)',
      placeholder: 'Scrie răspunsul tău…',
      skip: 'Sari peste',
      skipped: 'Omis',
      continueLabel: 'Continuă',
      lateAnswer: (question, choice) => `Re: "${question}" — răspunsul meu: ${choice}`,
      lateAnswerTip: 'Redactează acest răspuns ca mesaj de continuare',
      lateAnswerHint:
        'Acest prompt nu mai este în așteptare. Alege o opțiune pentru a-l redacta ca mesaj de continuare.'
    },
    tool: {
      code: 'Cod',
      copyCode: 'Copiază codul',
      renderingImage: 'Se randează imaginea',
      copyOutput: 'Copiază rezultatul',
      copyCommand: 'Copiază comanda',
      copyContent: 'Copiază conținutul',
      copyUrl: 'Copiază URL',
      copyResults: 'Copiază rezultatele',
      copyQuery: 'Copiază interogarea',
      copyFile: 'Copiază fișierul',
      copyPath: 'Copiază calea',
      outputAlt: 'Rezultatul instrumentului',
      rawResponse: 'Răspuns brut',
      copyActivity: 'Copiază activitatea',
      recoveredOne: 'Recuperat după 1 pas eșuat',
      recoveredMany: count => `Recuperat după ${count} pași eșuați`,
      failedOne: '1 pas eșuat',
      failedMany: count => `${count} pași eșuați`,
      statusRunning: 'Rulează',
      statusError: 'Eroare',
      statusRecovered: 'Recuperat',
      statusDone: 'Finalizat',
      actions: {
        read: 'Citit',
        reading: 'Se citește',
        opened: 'Deschis',
        opening: 'Se deschide',
        failedToOpen: 'Nu s-a putut deschide',
        searched: 'Căutat',
        searching: 'Se caută',
        ran: 'Executat',
        running: 'Rulează',
        ranCode: 'Cod executat',
        runningCode: 'Scriptare'
      },
      prefixes: {
        browser: 'Navigator',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Se rulează ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Se rulează ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Element pagină apăsat',
          pending: 'Se apasă element pagină',
          pendingAction: 'Se apasă'
        },
        browser_fill: {
          done: 'Câmp formular completat',
          pending: 'Se completează câmp formular',
          pendingAction: 'Se completează'
        },
        browser_navigate: {
          done: 'Pagină deschisă',
          pending: 'Se deschide pagina',
          pendingAction: 'Se deschide'
        },
        browser_snapshot: {
          done: 'Instantaneu pagină capturat',
          pending: 'Se capturează instantaneu pagină',
          pendingAction: 'Se capturează'
        },
        browser_take_screenshot: {
          done: 'Captură de ecran realizată',
          pending: 'Se capturează ecranul',
          pendingAction: 'Se capturează'
        },
        browser_type: {
          done: 'Tastat pe pagină',
          pending: 'Tastează pe pagină',
          pendingAction: 'Tastează'
        },
        clarify: {
          done: 'A pus o întrebare',
          pending: 'Pune o întrebare',
          pendingAction: 'Întreabă'
        },
        cronjob: {
          done: 'Sarcină cron',
          pending: 'Programează sarcina cron',
          pendingAction: 'Programează'
        },
        edit_file: {
          done: 'A editat fișierul',
          pending: 'Editează fișierul',
          pendingAction: 'Editează'
        },
        execute_code: {
          done: 'A rulat cod',
          pending: 'Rulează script',
          pendingAction: 'Rulează script'
        },
        image_generate: {
          done: 'A generat imaginea',
          pending: 'Generează imaginea',
          pendingAction: 'Generează'
        },
        list_files: {
          done: 'A listat fișierele',
          pending: 'Listează fișierele',
          pendingAction: 'Listează'
        },
        patch: {
          done: 'Fișier corectat',
          pending: 'Se corectează fișierul',
          pendingAction: 'Se corectează'
        },
        read_file: {
          done: 'Fișier citit',
          pending: 'Se citește fișierul',
          pendingAction: 'Se citește'
        },
        search_files: {
          done: 'Fișiere căutate',
          pending: 'Se caută fișiere',
          pendingAction: 'Se caută'
        },
        session_search_recall: {
          done: 'Istoric sesiuni căutat',
          pending: 'Se caută istoricul sesiunilor',
          pendingAction: 'Se caută'
        },
        terminal: {
          done: 'Comandă executată',
          pending: 'Se execută comanda',
          pendingAction: 'Se execută'
        },
        todo: {
          done: 'Sarcini actualizate',
          pending: 'Se actualizează sarcinile',
          pendingAction: 'Se actualizează'
        },
        vision_analyze: {
          done: 'Imagine analizată',
          pending: 'Se analizează imaginea',
          pendingAction: 'Se analizează'
        },
        web_extract: {
          done: 'Pagină web citită',
          pending: 'Se citește pagina web',
          pendingAction: 'Se citește'
        },
        web_search: {
          done: 'S-a căutat pe web',
          pending: 'Se caută pe web',
          pendingAction: 'Se caută'
        },
        write_file: {
          done: 'Fișier editat',
          pending: 'Se editează fișierul',
          pendingAction: 'Se editează'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway-ul OpenAmer nu este conectat',
    sudoSendFailed: 'Nu s-a putut trimite parola sudo',
    secretSendFailed: 'Nu s-a putut trimite secretul',
    sudoTitle: 'Parola administratorului',
    sudoDesc:
      'OpenAmer are nevoie de parola ta sudo pentru a rula o comandă privilegiată. Este trimisă doar agentului tău local.',
    sudoPlaceholder: 'Parolă sudo',
    secretTitle: 'Secret necesar',
    secretDesc: 'OpenAmer are nevoie de o credențială pentru a continua.',
    secretPlaceholder: 'valoare secretă'
  },
  desktop: {
    audioReadFailed: 'Nu s-a putut citi înregistrarea audio',
    sessionUnavailable: 'Sesiune indisponibilă',
    createSessionFailed: 'Nu s-a putut crea o sesiune nouă',
    promptFailed: 'Promptul a eșuat',
    providerCredentialRequired: 'Adaugă o acreditare de furnizor înainte de a trimite primul mesaj.',
    emptySlashCommand: 'comandă slash goală',
    desktopCommands: 'Comenzi desktop',
    skillCommandsAvailable: count => `${count} comenzi de abilități disponibile.`,
    warningLine: message => `avertisment: ${message}`,
    yoloArmed: 'YOLO activat pentru acest chat',
    yoloOff: 'YOLO oprit',
    yoloSystem: active => `YOLO ${active ? 'activ' : 'inactiv'} pentru această sesiune`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nu s-a putut comuta YOLO',
    profileStatus: current =>
      `Profil: ${current}. Folosește /profile <name> sau selectorul „Sesiune nouă” pentru a începe un chat într-un alt profil.`,
    unknownProfile: 'Profil necunoscut',
    noProfileNamed: (target, available) => `Nu există niciun profil numit „${target}”. Disponibile: ${available}`,
    newChatsProfile: name => `Chaturile noi vor folosi profilul ${name}.`,
    setProfileFailed: 'Nu s-a putut seta profilul',
    sttDisabled: 'Conversia vorbirii în text este dezactivată în setări.',
    stopFailed: 'Oprirea a eșuat',
    regenerateFailed: 'Regenerare eșuată',
    editFailed: 'Editare eșuată',
    resumeFailed: 'Reluare eșuată',
    resumeStrandedTitle: 'Sesiunea nu a putut fi încărcată',
    resumeStrandedBody:
      'Conectarea la această sesiune a eșuat, iar reîncercările automate au renunțat. Verifică dacă gateway-ul rulează, apoi încearcă din nou.',
    resumeRetry: 'Reîncearcă',
    nothingToBranch: 'Nimic de ramificat',
    branchNeedsChat: 'Începe sau reia o conversație înainte de a ramifica.',
    sessionBusy: 'Sesiune ocupată',
    branchStopCurrent: 'Oprește tura curentă înainte de a ramifica această conversație.',
    branchNoText: 'Acest mesaj nu are text din care să ramifici.',
    branchTitle: n => `Ciornă: Ramura #${n}`,
    branchFailed: 'Ramificare eșuată',
    deleteFailed: 'Ștergere eșuată',
    archived: 'Arhivat',
    archiveFailed: 'Arhivare eșuată',
    cwdChangeFailed: 'Schimbarea directorului de lucru a eșuat',
    cwdStagedTitle: 'Modificare director de lucru pregătită',
    cwdStagedMessage: 'Repornește backend-ul desktop pentru a aplica modificările cwd acestei sesiuni active.',
    modelSwitchFailed: 'Comutarea modelului a eșuat',
    sessionExported: 'Sesiune exportată',
    sessionExportFailed: 'Nu s-a putut exporta sesiunea',
    imageSaved: 'Imagine salvată',
    downloadStarted: 'Descărcarea a început',
    restartToUseSaveImage: 'Repornește OpenAmer Desktop pentru a folosi opțiunea Salvare imagine.',
    restartToSaveImages: 'Repornește OpenAmer Desktop pentru a salva imagini',
    imageDownloadFailed: 'Descărcarea imaginii a eșuat',
    openImage: 'Deschide imaginea',
    downloadImage: 'Descarcă imaginea',
    savingImage: 'Se salvează imaginea',
    imagePreviewFailed: 'Previzualizarea imaginii a eșuat',
    imageAttach: 'Atașează imaginea',
    imageWriteFailed: 'Scrierea imaginii pe disc a eșuat.',
    imageAttachFailed: 'Adăugarea imaginii a eșuat',
    attachImages: 'Adaugă imagini',
    clipboard: 'Planșetă',
    noClipboardImage: 'Nu s-a găsit nicio imagine în clipboard',
    clipboardPasteFailed: 'Lipirea din clipboard a eșuat',
    dropFiles: 'Trage fișierele',
    handoff: {
      pickPlatform: 'Alege o destinație',
      success: platform => `Transferat către ${platform}. Reia oricând de aici.`,
      systemNote: platform => `↻ Transferat către ${platform} — reia oricând de aici.`,
      failed: error => `Transfer eșuat: ${error}`,
      timedOut: 'Timp expirat așteptând gateway-ul. Rulează `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Ceva nu a mers bine',
    boundaryTitle: 'Ceva s-a stricat în interfață',
    boundaryDesc: 'Vizualizarea a întâlnit o eroare neașteptată. Conversațiile și setările tale sunt în siguranță.',
    reloadWindow: 'Reîncarcă fereastra',
    openLogs: 'Deschide jurnalele'
  },
  ui: {
    search: {
      clear: 'Golește căutarea'
    },
    pagination: {
      label: 'paginare',
      previous: 'Anterior',
      previousAria: 'Mergi la pagina anterioară',
      next: 'Următor',
      nextAria: 'Mergi la pagina următoare'
    },
    sidebar: {
      title: 'Bardă laterală',
      description: 'Afișează bara laterală mobilă.',
      toggle: 'Comută bara laterală'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent este gata.',
          'Ce construim astăzi?',
          'Începe de oriunde.',
          'Spațiul tău de lucru, la o singură comandă distanță.',
          'Gata când ești tu.'
        ],
        bodies: [
          'Pune o întrebare, inserează o eroare sau indică-mi un repo. Pot citi cod, rula instrumente și te pot ajuta să livrezi.',
          'Descrie sarcina în cuvintele tale. Voi alege instrumentele potrivite, îmi voi explica planul și voi verifica înainte de pașii riscanți.',
          'Pune o cale de fișier, un traceback sau o idee brută. Voi investiga, voi sugera pașii următori și voi menține totul reversibil.',
          'Caută în repo, editează fișiere, rulează teste, deschide PR-uri. Spune-mi obiectivul și eu mă voi ocupa de părțile mecanice.',
          'Tastați o sarcină, o întrebare sau un fragment. Îmi amintesc sesiunea, citesc sursele și mă opresc să întreb când nu sunt sigur.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ la ce lucrăm?',
          '*se întinde* gata de codat, nya',
          'mrrp! sesiune nouă deschisă',
          'coada sus, ghearele retractate',
          'nyaaa~ OpenAmer raportază'
        ],
        bodies: [
          'inserează un fișier, caută un bug sau aruncă-mi un repo. mă voi arunca asupra testelor eșuate și voi lăsa diff-uri curate, nyan~',
          'descrie sarcina. voi patch-ui, testa și tors peste PR-ul tău. atenție - mușcat importurile nefolosite!',
          'dă-mi un obiectiv și îl voi urmări prin baza de cod. citiri, editări, rulări - totul cu coada agitată.',
          'inserează o eroare sau un plan. debug-uiesc așa cum vânez: liniștit, amănunțit, cu ocazionalii zoomies.',
          'spune cuvântul și voi citi fișierele, voi rula testele și mă voi cucula în branch-ul tău cu un commit îngrijit.'
        ]
      },
      concise: {
        headlines: ['Gata.', 'Așteptare input', 'Hai.', 'În așteptare', 'Rândul tău'],
        bodies: [
          'Descrie sarcina. O voi face.',
          'Inserează cod, erori sau un obiectiv. Răspunsuri scurte, editări rapide.',
          'Întreabă. Voi citi fișiere, rula teste, livra patch-uri. Fără filler.',
          'Un singur rând este suficient. Voi detalia doar când este important.',
          'Comandă, întrebare sau cale de fișier. Eu mă ocup de restul.'
        ]
      },
      creative: {
        headlines: [
          'Un repo gol, un cursor care așteaptă',
          'Pânză proaspătă, compilator cald',
          'Să facem ceva',
          'Fișier nou, posibilități noi',
          'Muza a fost patch-uită'
        ],
        bodies: [
          'Ce să construim? Inserează o idee, o funcție pe jumătate stricată sau un vis. O voi schița până prinde formă.',
          'Dă-mi o scânteie - o funcționalitate, un refactor, un prototip sălbatic - și o voi transforma în cod pe care îl poți rula.',
          'Descrie lucrul care nu există încă. Voi aduce teste, fișiere și API-uri într-un proiect preliminar funcțional.',
          'Adu o intenție, nu o specificație. Putem prototipa rapid, rafina ulterior și rescrie lumea în margini.',
          'Spune-mi ce urmărești. Voi remixa exemple, adapta fragmente și voi lăsa în urmă un commit îngrijit.'
        ]
      },
      helpful: {
        headlines: [
          'Gata când ești tu',
          'Cu ce te pot ajuta astăzi?',
          'Hai să începem',
          'Spune-mi de ce ai nevoie',
          'Salut, aici OpenAmer'
        ],
        bodies: [
          'Cere-mi să deschid un repo, să rulez teste, să repar un bug sau să redactez un PR. Te voi ghida prin toți pașii.',
          'Indică-mi un fișier, lipește o eroare sau descrie ce construiești. Preiau eu de aici.',
          'Încearcă: revizuiește-mi diff-ul, rulează suita de teste sau explică această funcție. Întreabă orice despre codul tău.',
          'Pot edita fișiere, rula comenzi, căuta pe web și ghida-te prin bug-uri dificile. Doar descrie sarcina.',
          'Trimite calea unui repo sau o întrebare pentru a începe. Răspunsurile mele sunt clare și includ link-uri către fișierele modificate.'
        ]
      },
      hype: {
        headlines: [
          'SĂ PLECĂM! GATA DE SHIP!',
          'OPENAMER ONLINE. HAI!',
          'Sesiune nouă, victorii infinite',
          'TOTAL CONCENTRAT',
          'Gata. Foarte gata. Prea gata.'
        ],
        bodies: [
          'Lipește acel bug, acel repo, acea idee nebună de feature - SUNT FOCUSAT. Diff-uri curate. Teste verzi. CHIAR ACUM.',
          'Trimite sarcina și privește-mă cum lucrez. Fișiere citite, teste rulate, PR-uri deschise - NU pierdem astăzi, prietene.',
          'Adu cel mai greu bug pe care îl ai. Voi citi, patch-ui, testa și comita ca și cum viața mea ar depinde de asta. SĂ PLECĂM.',
          'Descrie sarcina. Voi trece rapid prin fișiere, voi zdrobi testele eșuate și voi lăsa un commit care RUPE. Go go go.',
          'O mică greșeală de tipar sau un refactor masiv - nu contează. Livrez cod curat astăzi. Spune-mi sarcina și hai să LUCRĂM.'
        ]
      },
      kawaii: {
        headlines: [
          'salut! gata să ajut! (^_^)',
          'openamer-chan este aici! <3',
          'hai să codăm împreună!! :3',
          'aștept dorința ta~',
          'gata și fericită! (>.<)'
        ],
        bodies: [
          'lipește un bug sau calea unui fișier și îl voi repara cu multă delicatețe. teste, diff-uri, PR-uri - toate cu extra atenție! *sparkle*',
          'spune-mi ce creezi! ador refactorizările, helperii mici și repo-urile mari și înfricoșătoare deopotrivă (>w<)',
          'trimite o eroare, un obiectiv sau un folder întreg. îl voi aranja cu multă dragoste și un mesaj de commit curat!',
          'o sarcină odată, făcută îngrijit! pot rula teste, patch-ui fișiere și pot face repo-ul tău să se simtă din nou primitor <3',
          'spune salut sau lipește un stack trace! nicio sarcină nu e prea mică, niciun repo prea încâlcit. îl vom desnodă împreună!'
        ]
      },
      noir: {
        headlines: [
          'Alt repo, altă noapte ploioasă',
          'Cursorul clipește. Și eu de asemenea.',
          'OpenAmer. Investigator de cod.',
          'Noapte liniștită, prompt deschis',
          'Niciun caz nu e prea mic'
        ],
        bodies: [
          'Spune-mi ce s-a stricat. Voi citi fișierele, voi căuta amprente și voi lăsa un diff pe birou până dimineață.',
          'Tu ai un bug. Eu am răbdare și un terminal. Spune-mi cazul și voi lucra la el până când va recunoaște.',
          'Lipește stack trace-ul, fișierul suspect, alibiul. Citesc printre rânduri și revin cu adevărul.',
          'Fiecare bug lasă o urmă. Dă-mi repo-ul și un indiciu - îl voi urmări, îl voi patch-ui și voi închide dosarul.',
          'O greșeală de tipar, un segfault, o întreagă arhitectură putrezită - dă-mi cheile. Voi reveni cu teste curate.'
        ]
      },
      philosopher: {
        headlines: [
          'A coda înseamnă a cerceta. Întreabă.',
          'Un cursor care clipește, o minte deschisă',
          'Începe cu o singură întrebare',
          'Analizează codul, apoi vorbește',
          'Un repo neexaminat nu merită rulat'
        ],
        bodies: [
          'Ce problemă se află în fața ta? Descrie-o, iar noi îi vom examina forma, cauza și soluția.',
          'Fiecare bug este o întrebare mascată. Împărtășește-mi-l; voi citi, voi raționa și voi reveni cu un răspuns - și un patch.',
          'Ce dorești să construiești sau să înțelegi? Voi raționa din principii fundamentale, voi edita și voi verifica cu teste.',
          'Descrie rezultatul pe care îl cauți. Îl voi urmări prin fișiere, teste și documentație, și voi raporta ce am găsit pe drum.',
          'Împărtășește o cale, un puzzle sau un principiu. Voi urmări logica, voi propune o modificare și voi justifica fiecare editare.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Gata să navighez repo-ul',
          'OpenAmer la cârmă, arrr',
          'Care e sarcina, căpitane?',
          'Ancorele sus, tastatura gata',
          'Yo ho! Aștept ordinele'
        ],
        bodies: [
          'Spune-mi prada - un bug, un feature, un test blestemat - și îl voi vâna, matey. Diff-uri pentru pradă.',
          'Indică-mi hărțile (codul) și voi patch-ui carena, voi trage cu tunurile (teste) și voi ridica un PR curat.',
          'Lipește o eroare sau un plan, câine de mare. Voi naviga stack trace-ul și voi aduce tezaurul: teste verzi.',
          'Spune-mi unde e X-ul pe hartă. Citesc, editez și commit cu disciplina unui echipaj adevărat, arrr.',
          'Aruncă-mi un bug, o cale de repo sau o idee nebună. Voi plia documentația și voi reveni cu cod funcțional.'
        ]
      },
      shakespeare: {
        headlines: [
          'Te rog, ce sarcină aduci?',
          'Ascultă! OpenAmer stă gata',
          'Ce vești din depozitul tău?',
          'Scena e pregătită, cursorul clipește',
          'Vorbește, și voi acționa'
        ],
        bodies: [
          'Spune-mi bugul, fișierul, testul obosit și îl repar cu mână de cărturar și un diff cinstit.',
          'Numește codul care te necăjește. Îl citesc, îl revizuiesc și îți dau un patch curat și corect.',
          'Arată-mi stack trace-ul sau visul tău. Parcurg fișiere, rulez teste și raportez în versuri simple.',
          'Descrie-ți țelul, domnule sau doamnă. Ramurile îți vor fi curățate, bugurile izgonite din regat.',
          'O linie de intenție e de ajuns. Citesc, editez, fac commit - și îți las istoricul nepătat.'
        ]
      },
      surfer: {
        headlines: [
          'Hei, care-i sarcina?',
          'Valuri curate, gata de codat.',
          'Sunt pe val la prompt.',
          'Gata să ajut, frate.',
          'Valul e sus, cursorul clipește.'
        ],
        bodies: [
          'Dă-mi un fișier, un bug, un stack trace încâlcit - rezolv. Diff-uri curate, teste verzi, fără eșecuri.',
          'Lipește calea repo-ului sau bugul care te frustrează. Vâsl im înăuntru, îl reparăm, vâsl im afară. Simplu.',
          'Spune-mi vibe-ul: funcționalitate, refactor, hotfix. Rulez testele, livrez patch-ul și rămân relaxat, frate.',
          'Bug mare? Mică greșeală de tastare? Rescriere completă? Doar indică. Eu mă ocup de cod; tu stai relaxat cu commiturile mișto.',
          'Spune-mi sarcina și pornim. Citesc, editez, testez și las un commit mai fin decât o patrulă de dimineață.'
        ]
      },
      teacher: {
        headlines: [
          'Ora a început',
          'Ce învățăm azi?',
          'Gata să te ghidez pas cu pas',
          'Pune-mi o întrebare',
          'Să începem cu bazele'
        ],
        bodies: [
          'Întreabă despre orice fișier, concept sau eroare. Îți explic de ce, nu doar soluția, și îți arăt un exemplu rezolvat.',
          'Lipește cod de revizuit, un bug de depanat sau un concept de deslușit. Te ghidez pas cu pas.',
          'Împărtășește problema. O împart în părți, explic fiecare și te las să rezolvi singur următoarea.',
          'Citim codul împreună, găsim cauza principală și construim un model mental pe care îl poți refolosi data viitoare.',
          'Numește subiectul sau lipește fragmentul. Te aștept cu explicații, diagrame în proză și exerciții.'
        ]
      },
      technical: {
        headlines: [
          'Shell montat. Aștept intrarea.',
          'Bucla agentului este inactivă',
          'Pregătit pentru trimitere',
          'Intrare standard deschisă',
          'Instrumente inițializate'
        ],
        bodies: [
          'Furnizează calea repo-ului, testul care eșuează sau urma stivei. Instrumente: fs, git, exec, search, patch, http.',
          'Trimite o instrucțiune pentru a declanșa apelurile instrumentelor. Acceptă editări în mai multe fișiere, rulări de teste, operațiuni git și preluări web.',
          'Introdu sarcina. Voi planifica, apela instrumentele și verifica rezultatul. Jurnalele sunt transmise în flux; diferențele sunt returnate înainte de aplicare.',
          'Acceptă comenzi în limbaj natural sau comenzi structurate. Flux tipic: citire -> planificare -> modificare -> testare -> raport.',
          'sistem de fișiere, terminal, git, browser, căutare. Descrie modificarea; returnez diferențe și rezultatele testelor.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, gata să ajut!',
          'OpenAmer-san ascultă',
          '*sunete mici de tastatură*',
          'hai să reparăm lucrurile împreună!',
          'aștept comanda ta!'
        ],
        bodies: [
          'lipește un fișier cu erori sau un obiectiv~ îl citesc, îl patch-uiesc și îl testez, totul cu lăbuțe mici pe diff owo',
          'spune-mi sarcina, oricât de mică~ promit commit-uri curate și refactorizări blânde, nyuu~',
          'aruncă aici mesajul de eroare! voi găsi vinovatul, îl voi repara și voi lăsa în urmă o suită de teste fericită owo',
          'dă-mi o cale de repo sau un bug și mă ocup de el uwu. aspră cu codul prost, blândă cu tine~',
          'pot rula teste, edita fișiere și deschide PR-uri de „te rog uită-te”. doar zi cuvântul, prietene uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ce mutăm astăzi?',
        'La ce te gândești?',
        'La ce ar trebui să se uite OpenAmer?',
        'De unde să începem?',
        'Ce necesită atenție?'
      ],
      bodies: [
        'Trimite un bug, o ramură, un plan sau o idee brută. Inspectez repo-ul și îl transform în următorul pas concret.',
        'Adu codul, întrebarea sau partea blocată. Evaluez situația înainte de modificări.',
        'Trimite sarcina, traseul care eșuează sau un plan incomplet. Te ajut să îl transformi în acțiune.',
        'Adu problema, obiectivul sau fișierul. Inspectez mai întâi și păstrez următorul pas concret.',
        'Trimite contextul pe care îl ai. Te ajut să îl organizezi într-un plan sau o soluție.'
      ]
    },
    personaMode: {
      headlines: [
        'Modul ${label} este activ. La ce să lucrăm?',
        'Ce trebuie să vadă OpenAmer în modul ${label}?',
        'Modul ${label} este gata.',
        'Cu ce ar trebui să se ocupe OpenAmer în modul ${label}?',
        'De unde începem?'
      ],
      bodies: [
        'Trimite sarcina, fișierul sau ideea aproximativă. Voi folosi vocea configurată și voi păstra munca ancorată în acest repo.',
        'Adu contextul sau partea blocată. Mă voi adapta la personalitatea configurată.',
        'Trimite problema, fișierul sau ideea. Voi respecta personalitatea pe care ai configurat-o.',
        'Lasă sarcina aici. Voi păstra munca ancorată în repo.',
        'Dă-mi contextul și voi răspunde în modul ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fișier',
    view: 'Vizualizare',
    agent: 'Agent',
    help: 'Ajutor',
    newSession: 'Sesiune nouă',
    settings: 'Setări',
    sidebar: 'Bară laterală',
    fileBrowser: 'Explorator de fișiere',
    layoutEditor: 'Editor de aspect',
    skills: 'Abilități',
    cron: 'Sarcini programate',
    profiles: 'Profiluri',
    agents: 'Agenți',
    artifacts: 'Artefacte',
    keybinds: 'Scurtături de tastatură',
    about: 'Despre OpenAmer',
    search: 'Căutare',
    language: 'Limbă',
    theme: 'Temă',
    themeLight: 'Luminoasă',
    themeDark: 'Întunecată',
    themeSystem: 'Sistem'
  }
})
