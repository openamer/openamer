import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/no'

// no — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const no = defineLocale({
  common: {
    apply: 'Bruk',
    back: 'Tilbake',
    save: 'Lagre',
    saving: 'Lagrer…',
    cancel: 'Avbryt',
    change: 'Endre',
    choose: 'Velg',
    clear: 'Tøm',
    close: 'Lukk',
    collapse: 'Fold sammen',
    confirm: 'Bekreft',
    connect: 'Koble til',
    connecting: 'Kobler til',
    continue: 'Fortsett',
    copied: 'Kopiert',
    copy: 'Kopier',
    copyFailed: 'Kopiering mislyktes',
    delete: 'Slett',
    docs: 'Dokumentasjon',
    done: 'Ferdig',
    error: 'Feil',
    expand: 'Utvid',
    failed: 'Mislyktes',
    formatJson: 'Formater JSON',
    free: 'Gratis',
    loading: 'Laster…',
    notSet: 'Ikke satt',
    refresh: 'Oppdater',
    remove: 'Fjern',
    replace: 'Erstatt',
    retry: 'Prøv igjen',
    run: 'Kjør',
    send: 'Send',
    set: 'Sett',
    skip: 'Hopp over',
    update: 'Oppdater',
    tryHint: term => `Prøv “${term}”`,
    on: 'På',
    off: 'Av'
  },
  fileMenu: {
    revealFinder: 'Vis i Finder',
    revealExplorer: 'Vis i Filutforsker',
    revealFileManager: 'Åbn overordnet mappe',
    revealInSidebar: 'Vis i filtre',
    copyPath: 'Kopier bane',
    copyRelativePath: 'Kopier relativ bane',
    rename: 'Gi nytt navn…',
    delete: 'Slett',
    renameTitle: 'Gi nytt navn',
    renameLabel: 'Nytt navn',
    deleteTitle: name => `Slette ${name}?`,
    deleteBody: 'Det flyttes til Papirkurven — du kan gjenopprette det derfra.',
    pathCopied: 'Bane kopiert'
  },
  boot: {
    ready: 'OpenAmer Desktop er klar',
    desktopBootFailedWithMessage: message => `Oppstart av skrivebordet mislyktes: ${message}`,
    steps: {
      connectingGateway: 'Kobler til skrivebordsgateway',
      loadingSettings: 'Laster OpenAmer-innstillinger',
      loadingSessions: 'Laster nylige økter',
      startingDesktopConnection: 'Starter skrivebordstilkobling',
      startingOpenAmerDesktop: 'Starter OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-bakgrunnsprosessen avsluttet.',
      backgroundExitedDuringStartup: 'OpenAmer-bakgrunnsprosessen avsluttet under oppstart.',
      backendStopped: 'Backend stoppet',
      desktopBootFailed: 'Oppstart av skrivebordet mislyktes',
      gatewayConnectionLost: 'Mistet tilkoblingen til gateway',
      gatewaySignInRequired: 'Pålogging til gateway kreves',
      ipcBridgeUnavailable: 'IPC-broen for skrivebordet er ikke tilgjengelig.'
    },
    failure: {
      title: 'OpenAmer kunne ikke starte',
      description:
        'Bakgrunnsgatewayen startet ikke. Prøv ett av gjenopprettingstrinnene nedenfor. Ingenting her sletter chatene eller innstillingene dine.',
      remoteTitle: 'Pålogging til ekstern gateway kreves',
      remoteDescription:
        'Den eksterne gateway-økten din er utløpt. Logg inn igjen for å koble til på nytt. Ingenting her sletter chatene eller innstillingene dine.',
      retry: 'Prøv igjen',
      repairInstall: 'Reparer installasjonen',
      useLocalGateway: 'Bruk lokal gateway',
      gatewaySettings: 'Gateway-innstillinger',
      back: 'Tilbake',
      openLogs: 'Åpne logger',
      repairHint: 'Reparasjonen kjører installasjonsprogrammet på nytt og kan ta noen minutter på en ny maskin.',
      remoteSignInHint: signInLabel =>
        `Logger ut av den lagrede eksterne nettleserøkten og åpner deretter ${signInLabel}. Bruk "Bruk lokal gateway" for å bytte til den medfølgende backend.`,
      signOutAndSignIn: 'Logg ut og logg inn',
      remoteFailureHint: 'Sjekk URL og pålogging i gateway-innstillingene, eller bytt til lokal gateway.',
      hideRecentLogs: 'Skjul nylige logger',
      showRecentLogs: 'Vis nylige logger',
      signedInTitle: 'Logget inn',
      signedInMessage: 'Kobler til ekstern gateway på nytt…',
      signInIncompleteTitle: 'Pålogging ufullstendig',
      signInIncompleteMessage: 'Innloggingsvinduet lukket seg før autentiseringen var fullført.',
      signInFailed: 'Pålogging mislyktes',
      signInToRemoteGateway: 'Logg inn på ekstern gateway',
      signInWithProvider: provider => `Logg inn med ${provider}`,
      identityProvider: 'identitetsleverandøren din'
    }
  },
  notifications: {
    region: 'Varsler',
    hide: 'Skjul',
    show: 'Vis',
    more: count => `${count} flere ${count === 1 ? 'varsel' : 'varsler'}`,
    clearAll: 'Tøm alle',
    dismiss: 'Avvis varsel',
    details: 'Detaljer',
    copyDetail: 'Kopier detaljer',
    copyDetailFailed: 'Kunne ikke kopiere varseldetaljer',
    backendOutOfDateTitle: 'Backend er utdatert',
    backendOutOfDateMessage:
      'OpenAmer-backend din er eldre enn denne skrivebordsbygget og fungerer kanskje ikke riktig. Oppdater for å samkjøre dem.',
    installMethodUnsupportedTitle: 'Ikke-støttet installasjonsmetode',
    updateOpenAmer: 'Oppdater OpenAmer',
    updateReadyTitle: 'Oppdatering klar',
    updateReadyMessage: count => `${count} ny ${count === 1 ? 'endring' : 'endringer'} tilgjengelig.`,
    seeWhatsNew: 'Se hva som er nytt',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT krever ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs avviste API-nøkkelen (401).',
      gatewayAuthFailed: 'Gateway-autentisering mislyktes — kontroller API_SERVER_KEY.',
      methodNotAllowed:
        'Skrivebords-backend avviste den forespørselen (405 Method Not Allowed). Prøv å starte OpenAmer Desktop på nytt.',
      microphonePermission: 'Mikrofontillatelse ble nektet.',
      openaiRejectedApiKey: 'OpenAI avviste API-nøkkelen.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avviste API-nøkkelen (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS krever VOICE_TOOLS_OPENAI_KEY eller OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurer tale-til-tekst for å bruke stemmemodus.',
      couldNotStartSession: 'Kunne ikke starte stemmeøkt',
      microphoneAccessDenied: 'Tilgang til mikrofon nektet.',
      microphoneConstraintsUnsupported: 'Mikrofonbegrensninger støttes ikke på denne enheten.',
      microphoneFailed: 'Mikrofonfeil',
      microphoneInUse: 'Mikrofonen er allerede i bruk av en annen app.',
      microphonePermissionDenied: 'Mikrofontillatelse ble nektet.',
      microphoneStartFailed: 'Kunne ikke starte mikrofonopptak.',
      microphoneUnsupported: 'Dette miljøet støtter ikke mikrofonopptak.',
      noMicrophone: 'Ingen mikrofon funnet.',
      noSpeechDetected: 'Ingen tale oppdaget',
      playbackFailed: 'Stemmeavspilling mislyktes',
      recordingFailed: 'Stemmeopptak mislyktes',
      transcriptionFailed: 'Stemmetranskripsjon mislyktes',
      transcriptionUnavailable: 'Stemmetranskripsjon er ikke tilgjengelig ennå.',
      tryRecordingAgain: 'Prøv å ta opp igjen.',
      unavailable: 'Stemme utilgjengelig'
    },
    native: {
      approvalTitle: 'Godkjenning kreves',
      approveAction: 'Godkjenn',
      rejectAction: 'Avvis',
      inputTitle: 'Inndata kreves',
      inputBody: 'OpenAmer venter på svaret ditt.',
      turnDoneTitle: 'OpenAmer er ferdig',
      turnDoneBody: 'Svaret er klart.',
      turnErrorTitle: 'Runden mislyktes',
      backgroundDoneTitle: 'Bakgrunnsoppgave fullført',
      backgroundFailedTitle: 'Bakgrunnsoppgave mislyktes',
      creditsTitle: 'Kreditter'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programvarurendering aktiv — ekstern skjerm oppdaget (${reason}). GPU-akselerasjon er deaktivert for å unngå flimring.`
  },
  billingBlock: {
    titleOpenamer: 'Ingen OpenAmer-kreditter igjen',
    titleProvider: provider => `Ingen kreditter igjen — ${provider}`,
    fallbackMessage: 'Kontoen din har ikke flere kreditter. Legg til kreditter for å fortsette.',
    openBilling: 'Åpne fakturering',
    addCredits: 'Legg til kreditter',
    dismiss: 'Avvis'
  },
  titlebar: {
    hideSidebar: 'Skjul sidefelt',
    showSidebar: 'Vis sidefelt',
    search: 'Søk',
    searchTitle: 'Søk i økter, visninger og handlinger',
    swapSidebarSides: 'Bytt side på sidefeltet',
    swapSidebarSidesTitle: 'Bytt sider mellom økter og filutforsker',
    hideRightSidebar: 'Skjul høyre sidefelt',
    showRightSidebar: 'Vis høyre sidefelt',
    muteHaptics: 'Slå av haptikk',
    unmuteHaptics: 'Slå på haptikk',
    openSettings: 'Åpne innstillinger',
    openStarmap: 'Åpne minnekart',
    openKeybinds: 'Tastatursnarveier',
    layoutEditor: 'Layoutredigerer',
    layoutEditorTitle: 'Layoutredigerer — Cmd/Ctrl+klikk nullstiller layouten',
    minimize: 'Minimer',
    maximize: 'Maksimer',
    closeWindow: 'Lukk'
  },
  keybinds: {
    title: 'Tastatursnarveier',
    subtitle: open => `Klikk en snarvei for å binde den på nytt · ${open} gjenåpner dette panelet.`,
    search: 'Søk i snarveier…',
    rebind: 'Bind på nytt',
    reset: 'Tilbakestill til standard',
    resetAll: 'Tilbakestill alle',
    pressKey: 'Trykk en tast…',
    set: 'satt',
    conflictWith: label => `Også bundet til «${label}»`,
    categories: {
      composer: 'Skrivefelt',
      profiles: 'Profiler',
      session: 'Økt',
      navigation: 'Navigasjon',
      view: 'Visning'
    },
    actions: {
      'keybinds.openPanel': 'Åpne tastatursnarveier',
      'nav.commandPalette': 'Åpne kommandopalett',
      'nav.commandCenter': 'Åpne kommandosenter',
      'nav.settings': 'Åpne innstillinger',
      'nav.profiles': 'Åpne profiler',
      'nav.skills': 'Åpne ferdigheter',
      'nav.messaging': 'Åpne meldinger',
      'nav.artifacts': 'Åpne artefakter',
      'nav.cron': 'Åpne planlagte jobber',
      'nav.agents': 'Åpne agenter',
      'session.new': 'Ny økt',
      'session.newTab': 'Ny økt-fane',
      'session.newWindow': 'Nytt vindu',
      'session.next': 'Neste økt',
      'session.prev': 'Forrige økt',
      'session.slot.1': 'Bytt til nylig økt 1',
      'session.slot.2': 'Bytt til nylig økt 2',
      'session.slot.3': 'Bytt til nylig økt 3',
      'session.slot.4': 'Bytt til nylig økt 4',
      'session.slot.5': 'Bytt til nylig økt 5',
      'session.slot.6': 'Bytt til nylig økt 6',
      'session.slot.7': 'Bytt til nylig økt 7',
      'session.slot.8': 'Bytt til nylig økt 8',
      'session.slot.9': 'Bytt til nylig økt 9',
      'session.focusSearch': 'Søk i økter',
      'session.togglePin': 'Fest / løsne gjeldende økt',
      'workspace.newWorktree': 'Nytt arbeidstre',
      'composer.focus': 'Fokuser skrivefeltet',
      'composer.modelPicker': 'Åpne modellvelger',
      'composer.voice': 'Start / stopp talesamtale',
      'view.toggleSidebar': 'Vis / skjul økt-sidepanel',
      'view.toggleRightSidebar': 'Vis / skjul filutforsker',
      'view.toggleReview': 'Slå gjennomgangspanelet av/på',
      'view.showFiles': 'Vis filutforsker',
      'view.showTerminal': 'Slå terminalen av/på',
      'view.newTerminal': 'Ny terminal',
      'view.nextTerminal': 'Neste terminal',
      'view.prevTerminal': 'Forrige terminal',
      'view.closeTerminal': 'Lukk terminal',
      'view.terminalSelection': 'Send markering fra terminalen til komponisten',
      'view.closeTab': 'Lukk fane',
      'view.reopenTab': 'Gjenåpne lukket fane',
      'view.flipPanes': 'Bytt side på sidepanelet',
      'appearance.toggleMode': 'Veksle lys / mørk',
      'profile.default': 'Bytt til standardprofil',
      'profile.switch.1': 'Bytt til profil 1',
      'profile.switch.2': 'Bytt til profil 2',
      'profile.switch.3': 'Bytt til profil 3',
      'profile.switch.4': 'Bytt til profil 4',
      'profile.switch.5': 'Bytt til profil 5',
      'profile.switch.6': 'Bytt til profil 6',
      'profile.switch.7': 'Bytt til profil 7',
      'profile.switch.8': 'Bytt til profil 8',
      'profile.switch.9': 'Bytt til profil 9',
      'profile.switch.10': 'Bytt til profil 10',
      'profile.switch.11': 'Bytt til profil 11',
      'profile.switch.12': 'Bytt til profil 12',
      'profile.switch.13': 'Bytt til profil 13',
      'profile.switch.14': 'Bytt til profil 14',
      'profile.switch.15': 'Bytt til profil 15',
      'profile.switch.16': 'Bytt til profil 16',
      'profile.switch.17': 'Bytt til profil 17',
      'profile.switch.18': 'Bytt til profil 18',
      'profile.next': 'Neste profil',
      'profile.prev': 'Forrige profil',
      'profile.toggleAll': 'Veksle visning for alle profiler',
      'profile.create': 'Opprett profil',
      'composer.send': 'Send melding',
      'composer.newline': 'Sett inn linjeskift',
      'composer.steer': 'Styr pågående runde',
      'composer.queue': 'Sett melding i kø',
      'composer.sendQueued': 'Send neste runde i køen',
      'composer.mention': 'Henvis til filer, mapper, URL-er',
      'composer.slash': 'Skråstrek-kommandopalett',
      'composer.help': 'Hurtighjelp',
      'composer.history': 'Veksle popover / historikk',
      'composer.cancel': 'Lukk popover · avbryt kjøring'
    }
  },
  language: {
    label: 'Språk',
    description: 'Velg språk for skrivebordsgrensesnittet.',
    saving: 'Lagrer språk…',
    saveError: 'Oppdatering av språk mislyktes',
    switchTo: 'Bytt språk',
    searchPlaceholder: 'Søk etter språk…',
    noResults: 'Ingen språk funnet'
  },
  settings: {
    closeSettings: 'Lukk innstillinger',
    exportConfig: 'Eksporter konfigurasjon',
    importConfig: 'Importer konfigurasjon',
    resetToDefaults: 'Tilbakestill til standardverdier',
    resetConfirm: 'Tilbakestille alle innstillinger til OpenAmers standardverdier?',
    exportFailed: 'Eksport mislyktes',
    resetFailed: 'Tilbakestilling mislyktes',
    nav: {
      providers: 'Leverandører',
      providerAccounts: 'Kontoer',
      providerApiKeys: 'API-nøkler',
      providerCustomEndpoints: 'Egendefinerte endepunkter',
      gateway: 'Portner',
      apiKeys: 'Verktøy og nøkler',
      keybinds: 'Tastatursnarveier',
      keysTools: 'Verktøy',
      keysSettings: 'Innstillinger',
      mcp: 'MCP',
      archivedChats: 'Arkiverte chatter',
      about: 'Om',
      billing: 'Fakturering',
      notifications: 'Varsler',
      plugins: 'Programtillegg',
      groups: {
        chat: 'Chat & svar',
        connect: 'Tilgang & nøkler',
        behavior: 'Atferd',
        surface: 'Grensesnitt',
        system: 'System'
      },
      appearanceViews: {
        display: 'Visning',
        language: 'Språk',
        pet: 'Medhjelper',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Hovedmodell',
        fallback: 'Reservemodeller',
        auxiliary: 'Tilleggsmodeller',
        subagents: 'Underagenter',
        moa: 'Agentblanding'
      }
    },
    plugins: {
      title: 'Skrivebordstillegg',
      blurb:
        'UI-utvidelser som lastes inn i denne appen – enten inkludert i bygget eller lagt i skrivebordstillegg-mappen (inkludert de OpenAmer skriver). Deaktivering laster ut et programtillegg umiddelbart og overlever omstart.',
      count: n => `${n} installert`,
      openFolder: 'Åpne plugin-mappen',
      rescan: 'Skann på nytt',
      reveal: 'Vis i filbehandler',
      enable: 'Aktiver',
      disable: 'Deaktiver',
      failed: 'mislyktes',
      empty: 'Ingen skrivebordsprogramtillegg installert ennå.',
      kinds: {
        bundled: 'inkludert',
        disk: 'på disk',
        runtime: 'kjøretid'
      },
      manage: 'Administrer agent-plugins'
    },
    notifications: {
      title: 'Varsler',
      intro:
        'Innebygde skrivebordsvarsler, atskilt fra varsler i appen. Disse er lokale for enheten — hver datamaskin har egne innstillinger.',
      enableAll: 'Aktiver varsler',
      enableAllDesc: 'Hovedbryter. Slå denne av for å dempe alle varslene nedenfor.',
      focusedHint: 'Fullføringsvarsler utløses bare når OpenAmer er i bakgrunnen.',
      kinds: {
        approval: {
          label: 'Godkjenning kreves',
          description: 'En kommando venter på at du godkjenner eller avviser den.'
        },
        input: {
          label: 'Inndata kreves',
          description: 'OpenAmer stilte et spørsmål eller trenger et passord eller en hemmelighet.'
        },
        turnDone: {
          label: 'Svar klart',
          description: 'En omgang ble fullført mens OpenAmer var i bakgrunnen.'
        },
        turnError: {
          label: 'Omgang mislyktes',
          description: 'En omgang endte med en feil.'
        },
        backgroundDone: {
          label: 'Bakgrunnsoppgave fullført',
          description: 'En terminalkommando i bakgrunnen ble fullført.'
        },
        credits: {
          label: 'Kredittvarsler',
          description: 'Kredittilgang er pauset eller gjenopprettet.'
        }
      },
      test: 'Send testvarsel',
      testTitle: 'OpenAmer',
      testBody: 'Varsler fungerer.',
      testSent:
        'Test sendt. Hvis ingenting vises, sjekk varseltillatelsene for operativsystemet og Fokus/Forstyrr ikke.',
      testUnsupported: 'Dette systemet støtter ikke innebygde varsler.',
      completionSoundTitle: 'Fullføringslyd',
      completionSoundDesc: 'Spilles når en agentrunde fullføres. Velg en forhåndsinnstilling og forhåndsvis den her.',
      completionSoundPreview: 'Forhåndsvis'
    },
    sections: {
      model: 'Modell',
      chat: 'Samtale',
      appearance: 'Utseende',
      workspace: 'Arbeidsområde',
      safety: 'Sikkerhet',
      memory: 'Hukommelse og kontekst',
      voice: 'Stemme',
      advanced: 'Avansert'
    },
    searchPlaceholder: {
      about: 'Om OpenAmer Desktop',
      config: 'Søk i innstillinger...',
      gateway: 'Gateway-tilkobling...',
      keys: 'Søk i API-nøkler...',
      mcp: 'Søk i MCP-servere...',
      sessions: 'Søk i arkiverte økter...'
    },
    modeOptions: {
      light: {
        label: 'Lys',
        description: 'Lise overflater'
      },
      dark: {
        label: 'Mørk',
        description: 'Arbeidsområde med lite blending'
      },
      system: {
        label: 'System',
        description: 'Følg systemets utseende'
      }
    },
    appearance: {
      title: 'Utseende',
      intro:
        'Dette er visningsinnstillinger kun for skrivebordet. Modusen styrer lysstyrken; temaet styrer aksentpaletten og chatstilen.',
      colorMode: 'Fargemodus',
      colorModeDesc: 'Velg en fast modus, eller la OpenAmer følge systeminnstillingen din.',
      toolViewTitle: 'Visning av verktøykall',
      toolViewDesc: 'Produkt skjuler rå verktøydata; Teknisk viser fullstendig inn-/utdata.',
      uiScaleTitle: 'UI-skala',
      uiScaleDesc: (percent: number) =>
        `Skalerer tekst og kontroller i hele appen. Cmd/Ctrl med +, - og 0 fungerer også. Nåværende: ${percent} %.`,
      translucencyTitle: 'Vindustransparens',
      translucencyDesc: 'Se skrivebordet ditt gjennom hele vinduet. Kun macOS og Windows.',
      backdropTitle: 'Chatbakgrunn',
      backdropDesc: 'Det svake statuebildet bak samtalen.',
      embedsTitle: 'Innebygd innhold',
      embedsDesc:
        'Rike forhåndsvisninger lastes fra tredjepartsnettsteder (YouTube, X, …). Spør viser en plassholder til du tillater hver enkelt; Alltid laster automatisk; Av beholder bare lenker.',
      embedsAsk: 'Spør',
      embedsAlways: 'Alltid',
      embedsOff: 'Av',
      embedsReset: (count: number) => `Nullstill ${count} tillatt ${count === 1 ? 'tjeneste' : 'tjenester'}`,
      product: 'Produkt',
      productDesc: 'Vennlig verktøyaktivitet med konsise sammendrag.',
      technical: 'Teknisk',
      technicalDesc: 'Inkluderer rå argumenter/resultater og detaljer på lavt nivå.',
      themeTitle: 'Tema',
      themeDesc: 'Kun skrivebordspaletter. Den valgte modusen legges oppå.',
      themeProfileNote: profile => `Lagret for profilen ${profile} — hver profil beholder sitt eget tema.`,
      installTitle: 'Installer fra VS Code',
      installDesc:
        'Lim inn en Marketplace-utvidelses-ID (f.eks. dracula-theme.theme-dracula) for å konvertere fargetemaet til en skrivebordspalett.',
      installPlaceholder: 'utgiver.utvidelse',
      installButton: 'Installer',
      installing: 'Installerer…',
      installError: 'Kunne ikke installere det temaet.',
      installed: name => `Installerte “${name}”.`,
      removeTheme: 'Fjern tema',
      importedBadge: 'Importert',
      pet: {
        title: 'Kjæledyr',
        intro:
          'Adopter en animert petdex-maskot som svever over appen og reagerer på det OpenAmer gjør — løper mens verktøy kjøres, feirer ved suksess, surmuler ved feil.',
        restartHint:
          'Kjæledyr trenger en rask omstart — den kjørende appen startet før denne funksjonen ble lagt til. Avslutt og åpne OpenAmer på nytt, og kom tilbake hit.',
        on: 'På',
        off: 'Av',
        scaleTitle: 'Størrelse',
        scaleDesc: 'Endre størrelsen på den flytende maskoten. Gjelder umiddelbart overalt.',
        roamTitle: 'Vandring',
        roamDesc: 'La kjæledyret vandre fritt i vinduet på egen hånd når det er inaktivt.',
        chooseTitle: 'Velg et kjæledyr',
        chooseDesc: 'Velger du ett, installeres det (om nødvendig) og blir aktivt.',
        searchPlaceholder: 'Søk etter kjæledyr…',
        unreachable: 'Kunne ikke nå petdex-galleriet. Sjekk tilkoblingen og åpne denne siden på nytt.',
        noMatch: query => `Ingen kjæledyr samsvarer med "${query}".`,
        installedTag: 'installert',
        generatedTag: 'Generert',
        countCapped: (cap, total) => `Viser ${cap} av ${total} — skriv for å snevre inn.`,
        count: n => `${n} ${n === 1 ? 'kjæledyr' : 'kjæledyr'}.`,
        uninstall: name => `Avinstaller ${name}`,
        delete: name => `Slett ${name}`,
        deleteTitle: name => `Slette ${name}?`,
        deleteBody: 'Dette sletter kjæledyret permanent — det kan ikke installeres på nytt.',
        deleteConfirm: 'Slett',
        rename: name => `Gi ${name} nytt navn`,
        renameTitle: 'Gi kjæledyret nytt navn',
        renamePlaceholder: 'Gi kjæledyret et navn',
        renameSave: 'Lagre',
        exportPet: name => `Eksporter ${name}`,
        adoptFailed: slug => `Kunne ikke adoptere ${slug}`,
        uninstallFailed: slug => `Kunne ikke avinstallere ${slug}`,
        renameFailed: slug => `Kunne ikke endre navn på ${slug}`,
        exportFailed: slug => `Kunne ikke eksportere ${slug}`,
        noneAvailable: 'Ingen kjæledyr å slå på akkurat nå.',
        turnOnFailed: 'Kunne ikke slå på kjæledyret.',
        turnOffFailed: 'Kunne ikke slå av kjæledyret.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongrønn på svart — matriseterminal',
        ember: 'Varm karmosinrød og bronse — smedvibber',
        midnight: 'Dyp blåfiolett med kjølige aksenter',
        mono: 'Ren gråskala — minimalistisk og fokusert',
        openamer: 'Glassnøytrale toner med OpenAmer-blå aksenter',
        'openamer-2026': 'Nøytrale gråtoner, nesten svarte handlinger, pilleformet skrivefelt — 2026-standarden',
        slate: 'Kjølig skiferblå — fokusert utviklertema',
        'openamer-2027': 'Lagd papirlerret, obsidiansvart, ett blått signal – 2027-standarden'
      },
      themeSearchPlaceholder: 'Søk i temaene dine eller VS Code Marketplace…',
      themeMarketplaceTag: 'Fra VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Skrivebord',
      version: value => `Versjon ${value}`,
      versionUnavailable: 'Versjon utilgjengelig',
      updates: 'Oppdateringer',
      checkNow: 'Sjekk nå',
      checking: 'Sjekker…',
      seeWhatsNew: 'Se hva som er nytt',
      updateNow: 'Oppdater nå',
      releaseNotes: 'Utgivelsesnotater',
      onLatest: 'Du har den nyeste versjonen.',
      installing: 'En oppdatering installeres for øyeblikket.',
      cantUpdate: 'Denne bygget kan ikke oppdatere seg selv inne fra appen.',
      cantReach: 'Vi kunne ikke nå oppdateringsserveren.',
      tapCheck: 'Trykk "Sjekk nå" for å søke etter oppdateringer.',
      updateReady: count =>
        `En ny oppdatering er klar (${count} ${count === 1 ? 'endring' : 'endringer'} inkludert).`,
      lastChecked: age => `Sist sjekket ${age}`,
      justNowSuffix: ' · akkurat nå',
      automaticUpdates: 'Automatiske oppdateringer',
      automaticUpdatesDesc: 'OpenAmer sjekker automatisk oppdateringer i bakgrunnen og varsler deg når en er klar.',
      branchCommit: (branch, commit) => `Gren ${branch} · Innsjekking ${commit}`,
      never: 'aldri',
      justNow: 'akkurat nå',
      minAgo: count => `${count} min siden`,
      hoursAgo: count => `${count} timer siden`,
      daysAgo: count => `${count} dager siden`
    },
    config: {
      none: 'Ingen',
      noneParen: '(ingen)',
      builtinOnly: 'Bare innebygd',
      notSet: 'Ikke angitt',
      commaSeparated: 'kommaseparerte verdier',
      loading: 'Laster inn OpenAmer-konfigurasjon...',
      emptyTitle: 'Ingenting å konfigurere',
      emptyDesc: 'Denne delen har ingen justerbare innstillinger.',
      failedLoad: 'Innstillingene kunne ikke lastes',
      autosaveFailed: 'Autolagring mislyktes',
      imported: 'Konfigurasjon importert',
      invalidJson: 'Ugyldig konfigurasjons-JSON',
      keepAwakeTitle: 'Hold datamaskinen våken',
      keepAwakeDesc:
        'Hindrer maskinen i å gå i dvale, slik at lange kjøringer eller kjøringer over natten kan fortsette. Skjermen kan fortsatt dimmes.'
    },
    credentials: {
      pasteKey: 'Lim inn nøkkel',
      pasteLabelKey: label => `Lim inn ${label}-nøkkel`,
      optional: 'Valgfritt',
      enterValueFirst: 'Angi en verdi først.',
      couldNotSave: 'Kunne ikke lagre legitimasjonen.',
      remove: 'Fjern',
      getKey: 'Hent en nøkkel',
      saving: 'Lagrer'
    },
    envActions: {
      actionsFor: label => `Handlinger for ${label}`,
      credentialActions: 'Handlinger for legitimasjon',
      manageInKeys: 'Administrer i API-nøkler',
      docs: 'Dokumentasjon',
      hideValue: 'Skjul verdi',
      revealValue: 'Vis verdi',
      replace: 'Erstatt',
      set: 'Angi',
      clear: 'Tøm'
    },
    gateway: {
      loading: 'Laster inn gateway-innstillinger...',
      unavailableTitle: 'Gateway-innstillinger er utilgjengelige',
      unavailableDesc: 'IPC-broen for skrivebordsappen eksponerer ikke gateway-innstillinger.',
      title: 'Gateway-tilkobling',
      envOverride: 'Miljøoverstyring',
      intro:
        'OpenAmer Desktop starter sin egen lokale gateway som standard. Bruk en ekstern gateway når du vil at denne appen skal styre en allerede kjørende OpenAmer-backend på en annen maskin eller bak en klarert proxy. Velg en profil nedenfor for å gi den sin egen eksterne vert.',
      appliesTo: 'Gjelder for',
      allProfiles: 'Alle profiler',
      defaultConnection: 'Standardtilkobling for hver profil som ikke har sin egen overstyring.',
      profileConnection: profile =>
        `Tilkobling brukes bare når “${profile}” er den aktive profilen. Velg Bruk standardgateway for å fjerne overstyringen.`,
      envOverrideTitle: 'Miljøvariabler styrer denne skrivebordsøkten.',
      envOverrideDesc:
        'Fjern OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN for å bruke den lagrede innstillingen nedenfor.',
      modeTitle: 'Tilkoblingsmodus',
      localTitle: 'Lokal gateway',
      localDesc: 'Start en privat OpenAmer-backend på localhost. Dette er standardvalget og fungerer uten nett.',
      inheritTitle: 'Bruk standardgateway',
      inheritDesc: 'Fjern overstyringen for denne profilen og bruk standardtilkoblingen.',
      remoteTitle: 'Ekstern gateway',
      remoteDesc: 'Koble dette skrivebordsskallet til en ekstern OpenAmer-backend.',
      remoteAuthHint:
        'Hostede gatewayer bruker OAuth eller brukernavn og passord; selvhostede kan bruke et sesjonstoken.',
      cloudTitle: 'OpenAmer Sky',
      cloudDesc: 'Logg inn én gang på OpenAmer Cloud og velg blant agentene på kontoen din – ingen URL å lime inn.',
      cloudSignInTitle: 'OpenAmer Sky',
      cloudSignIn: 'Logg inn på OpenAmer Cloud',
      cloudSignedIn: 'Logget inn på OpenAmer Cloud',
      cloudNeedsSignIn: 'Logg inn på OpenAmer Cloud for å finne agentene på kontoen din.',
      cloudSignedInDesc: 'Du er logget inn. Velg en agent nedenfor; økten oppdateres automatisk.',
      cloudAgentsTitle: 'Agentene dine',
      cloudOrgPickerTitle: 'Velg en organisasjon',
      cloudOrgSelect: 'Velg',
      cloudOrgChange: 'Bytt org',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudLoadingAgents: 'Laster inn agentene dine…',
      cloudNoAgents: {
        before: 'Fant ingen agenter på denne kontoen. Opprett en i ',
        linkText: 'OpenAmer-portal',
        after: ', og oppdater.'
      },
      cloudRefresh: 'Oppdater',
      cloudConnect: 'Koble til',
      cloudConnecting: 'Kobler til…',
      cloudDiscoverFailed: 'Kunne ikke laste inn OpenAmer Cloud-agentene dine',
      cloudConnectFailed: 'Kunne ikke koble til den agenten',
      cloudSignInFailed: 'Pålogging til OpenAmer Cloud mislyktes',
      cloudSignedOutTitle: 'Logget ut av OpenAmer Cloud',
      cloudSignedOutMessage: 'Tømte OpenAmer Cloud-økten.',
      cloudConnectedTitle: 'Tilkoblet',
      cloudConnectedPill: 'Tilkoblet',
      cloudConnectedTo: name => `Tilkoblet til ${name}.`,
      cloudAgentProvisioning: 'Klargjør…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Ekstern URL',
      remoteUrlDesc: 'Grunn-URL for det eksterne dashbordets backend. Stiprefikser støttes, for eksempel /openamer.',
      probing: 'Sjekker hvordan denne gatewayen autentiserer…',
      probeError: 'Kunne ikke nå denne gatewayen ennå. Sjekk URL-en — autentiseringsmetoden vises når den svarer.',
      signedIn: 'Innlogget',
      signIn: 'Logg inn',
      signOut: 'Logg ut',
      signInWith: provider => `Logg inn med ${provider}`,
      authTitle: 'Autentisering',
      authSignedInPassword:
        'Denne gatewayen bruker brukernavn og passord. Du er innlogget; økten oppdateres automatisk.',
      authSignedInOauth: 'Denne gatewayen bruker OAuth. Du er innlogget; økten oppdateres automatisk.',
      authNeedsPassword:
        'Denne gatewayen bruker brukernavn og passord. Logg inn for å autorisere dette skrivebordsprogrammet.',
      authNeedsOauth: provider =>
        `Denne gatewayen bruker OAuth. Logg inn med ${provider} for å autorisere dette skrivebordsprogrammet.`,
      tokenTitle: 'Sesjonstoken',
      tokenDesc:
        'Dashbordets sesjonstoken som brukes for REST- og WebSocket-tilgang. La det stå tomt for å beholde lagret token.',
      existingToken: value => `Eksisterende token ${value}`,
      savedToken: 'lagret',
      pasteSessionToken: 'Lim inn sesjonstoken',
      testRemote: 'Test ekstern',
      saveForRestart: 'Lagre for neste omstart',
      saveAndReconnect: 'Lagre og koble til på nytt',
      diagnostics: 'Diagnostikk',
      diagnosticsDesc: 'Vis desktop.log i filbehandleren — nyttig når gatewayen ikke starter.',
      openLogs: 'Åpne logger',
      incompleteTitle: 'Ekstern gateway ufullstendig',
      incompleteSignIn: 'Oppgi en ekstern URL og logg inn før du bytter til ekstern.',
      incompleteToken: 'Oppgi en ekstern URL og sesjonstoken før du bytter til ekstern.',
      incompleteSignInTest: 'Oppgi en ekstern URL og logg inn før testing.',
      incompleteTokenTest: 'Oppgi en ekstern URL og sesjonstoken før testing.',
      enterUrlFirst: 'Oppgi en ekstern URL først.',
      restartingTitle: 'Gateway-tilkoblingen starter på nytt',
      savedTitle: 'Gateway-innstillingene er lagret',
      restartingMessage: 'OpenAmer Desktop kobler til på nytt med de lagrede innstillingene — skallet forblir åpent.',
      savedMessage: 'Lagret for neste omstart.',
      connectedTo: (baseUrl, version) => `Tilkoblet ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Ekstern gateway er nåbar',
      signedOutTitle: 'Logget ut',
      signedOutMessage: 'Tømte sesjonen for ekstern gateway.',
      failedLoad: 'Kunne ikke laste inn gateway-innstillingene',
      signInFailed: 'Innlogging mislyktes',
      signOutFailed: 'Utlogging mislyktes',
      testFailed: 'Test av ekstern gateway mislyktes',
      applyFailed: 'Kunne ikke anvende gateway-innstillingene',
      saveFailed: 'Kunne ikke lagre gateway-innstillingene',
      sshTitle: 'Koble til via SSH',
      sshDesc:
        'OpenAmer startes på fjernmaskinen over SSH og tunneles til denne appen — du trenger ikke å starte eller eksponere noe selv. Krever fungerende nøkkelbasert SSH-tilgang til verten.',
      sshTrustHint: 'Den første vertsnøkkelen som presenteres, godtas og festes; senere endringer avvises.',
      sshHostTitle: 'Vert',
      sshHostDesc: 'bruker@vert, eller et vertsalias fra ~/.ssh/config.',
      sshHostPick: 'Velg en vert…',
      sshHostPickTitle: 'Vert',
      sshHostPickDesc: 'Et vertsalias fra ~/.ssh/config, eller Egendefinert for å skrive inn ett.',
      sshHostCustom: 'Egendefinert (skriv inn manuelt)…',
      sshUserTitle: 'Bruker',
      sshUserDesc: 'Tom = ~/.ssh/config eller din nåværende bruker.',
      sshUserPlaceholder: 'fra ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tom = 22 eller porten fra ~/.ssh/config.',
      sshKeyTitle: 'Identitetsfil',
      sshKeyDesc: 'Sti til privat nøkkel. Tom = ssh-agent eller ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-sti (valgfritt)',
      sshOpenAmerPathDesc: 'Full sti til den eksterne openamer-binæren. Tom = automatisk gjenkjenning.',
      sshOpenAmerPathPlaceholder: 'automatisk',
      sshTestConnection: 'Test SSH',
      sshConnect: 'Koble til',
      sshButtonsHint: 'Lagring trer i kraft ved neste oppstart. Koble til kobler til på nytt nå.',
      sshReachable: (host, platform) => `Tilgjengelig: ${host} (${platform}) — OpenAmer funnet`,
      sshIncompleteHost: 'Angi en SSH-vert før du kobler til.',
      sshErrUnreachable: 'Kunne ikke nå verten over SSH. Sjekk verten, porten og nettverket ditt.',
      sshErrAuth:
        'SSH-autentisering mislyktes. Last inn nøkkelen i ssh-agenten (ssh-add) eller angi en IdentityFile i ~/.ssh/config — OpenAmer kjører ssh ikke-interaktivt.',
      sshErrHostKey:
        'Vertsnøkkelen har ENDRET seg siden du sist koblet til. Bekreft at dette er forventet, og kjør deretter ssh-keygen -R <host> og koble til på nytt.',
      sshErrNotInstalled:
        'OpenAmer er ikke installert på den eksterne verten. Installer det der (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eller angi banen til OpenAmer.',
      sshErrPlatform:
        'Ekstern plattform støttes ikke. OpenAmer Desktop SSH-modus støtter eksterne verter med Linux, macOS og Windows.',
      sshErrTimeout: 'SSH-tilkoblingen fikk tidsavbrudd. Verten kan være utilgjengelig eller i dvale.',
      sshErrUpdateRequired: 'Oppdater OpenAmer på den eksterne verten før du kobler til med Desktop SSH.',
      sshErrUnknown: 'SSH-tilkoblingen mislyktes.'
    },
    keys: {
      loading: 'Laster inn API-nøkler og legitimasjon...',
      failedLoad: 'Kunne ikke laste inn API-nøkler',
      empty: 'Ingenting er konfigurert i denne kategorien ennå.'
    },
    mcp: {
      loading: 'Laster inn MCP-servere...',
      failedLoad: 'Kunne ikke laste inn MCP-konfigurasjon',
      nameRequiredTitle: 'Navn er påkrevd',
      nameRequiredMessage: 'Gi denne MCP-serveren en konfigurasjonsnøkkel.',
      objectRequired: 'Serverkonfigurasjonen må være et JSON-objekt',
      invalidJson: 'Ugyldig MCP-JSON',
      saveFailed: 'Lagring mislyktes',
      removeFailed: 'Fjerning mislyktes',
      gatewayUnavailableTitle: 'Gateway er utilgjengelig',
      gatewayUnavailableMessage: 'Koble til gatewayen på nytt før du laster inn MCP på nytt.',
      reloadedTitle: 'MCP-verktøy er lastet inn på nytt',
      reloadedMessage: 'Nye verktøyskjemaer gjelder for nye runder.',
      reloadFailed: 'Innlasting av MCP mislyktes',
      savedTitle: 'MCP-server lagret',
      savedMessage: name => `${name} gjelder etter at MCP lastes inn på nytt.`,
      newServer: 'Ny server',
      reload: 'Last inn MCP på nytt',
      reloading: 'Laster inn på nytt...',
      emptyTitle: 'Ingen MCP-servere',
      emptyDesc: 'Legg til en stdio- eller HTTP-server for å eksponere MCP-verktøy.',
      disabled: 'deaktivert',
      editServer: 'Rediger server',
      name: 'Navn',
      serverJson: 'Server-JSON',
      remove: 'Fjern',
      saveServer: 'Lagre server',
      test: 'Test tilkobling',
      testing: 'Tester...',
      testOk: count => `Tilkoblet — ${count} ${count === 1 ? 'verktøy' : 'verktøy'} tilgjengelig`,
      testFailed: 'Tilkobling mislyktes',
      enableServer: name => `Aktiver ${name}`,
      disableServer: name => `Deaktiver ${name}`,
      serverEnabled: name => `${name} aktivert — gjelder nye økter.`,
      serverDisabled: name => `${name} deaktivert — gjelder nye økter.`,
      toggleFailed: name => `Kunne ikke veksle ${name}`,
      tabServers: 'Servere',
      tabCatalog: 'Katalog',
      catalogLoading: 'Laster MCP-katalog...',
      catalogLoadFailed: 'Kunne ikke laste MCP-katalogen',
      catalogEmpty: 'Ingen katalogoppføringer tilgjengelig.',
      catalogInstalled: 'Installert',
      catalogEnabled: 'Aktivert',
      catalogNeedsInstall: 'Må bygges',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installerer...',
      catalogInstallStarted: name => `Installerer ${name}... gjelder nye økter når det er ferdig.`,
      catalogInstallFailed: name => `Kunne ikke installere ${name}`,
      catalogEnvPrompt: name => `${name} krever påloggingsinformasjon`,
      catalogEnvRequired: 'Fyll inn de påkrevde verdiene før du installerer.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivert`,
      statusConnecting: 'Kobler til…',
      statusNeedsAuth: 'Trenger autentisering',
      statusError: 'Feil',
      statusOff: 'Av',
      allServers: 'Alle servere',
      authenticatedTitle: 'Autentisert',
      authenticatedMessage: (server, count) => `${server}: ${count} verktøy`,
      waitingForBrowser: 'Venter på nettleser…',
      authenticate: 'Autentiser',
      unsavedConnect: 'Ikke lagret — lagre mcp.json for å koble til.',
      enableTool: tool => `Aktiver ${tool}`,
      disableTool: tool => `Deaktiver ${tool}`,
      noOutput: 'Ingen utdata ennå.'
    },
    model: {
      loading: 'Laster inn modellkonfigurasjon...',
      appliesDesc: 'Gjelder nye økter. Bruk modellvelgeren i skrivefeltet for å bytte aktiv chat umiddelbart.',
      provider: 'Leverandør',
      model: 'Modell',
      applying: 'Bruker...',
      defaultsLabel: 'Standardverdier',
      reasoning: 'Resonnering',
      reasoningOff: 'Av',
      defaultsFailed: 'Kunne ikke lagre modellstandarder',
      auxiliaryTitle: 'Hjelpemodeller',
      resetAllToMain: 'Tilbakestill alle til hoved',
      auxiliaryDesc:
        'Hjelpeoppgaver kjører på hovedmodellen som standard. Tildel en egen modell til en oppgave for å overstyre.',
      setToMain: 'Sett til hoved',
      change: 'Endre',
      autoUseMain: 'auto · bruk hovedmodell',
      providerDefault: '(leverandørstandard)',
      fallbackAdd: 'Legg til reserve',
      fallbackEmpty: 'Ingen reservemodeller – standardmodellen brukes med mindre den feiler.',
      notInCatalog: 'er ikke i denne leverandørens modelliste – kall kan falle tilbake til en sikkerhetskopi.',
      tasks: {
        vision: {
          label: 'Visjon',
          hint: 'Bildeanalyse'
        },
        web_extract: {
          label: 'Nettsideuttrekk',
          hint: 'Sidesammendrag'
        },
        compression: {
          label: 'Komprimering',
          hint: 'Kontekstkomprimering'
        },
        skills_hub: {
          label: 'Ferdighetssenter',
          hint: 'Ferdighetssøk'
        },
        approval: {
          label: 'Godkjenning',
          hint: 'Smart auto-godkjenning'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-verktøyruting'
        },
        title_generation: {
          label: 'Tittelgenerering',
          hint: 'Økttitler'
        },
        curator: {
          label: 'Kurator',
          hint: 'Gjennomgang av ferdighetsbruk'
        }
      },
      moaDesc:
        'Konfigurer navngitte forhåndsinnstillinger som vises som modeller under Mixture of Agents-leverandøren. Aggregatoren er den handlende modellen – den kjører hvert trinn i verktøyløkken, og mesteparten av kjøringskostnaden faktureres leverandøren.',
      staleAux: (count, names, provider) =>
        `${count} hjelpeoppgave${count === 1 ? '' : 's'} (${names}) kjøres fortsatt på ${provider}, ikke hovedmodellen din.`,
      otherProviders: 'andre leverandører',
      setDefault: 'Sett som standard',
      addPreset: 'Legg til forhåndsinnstilling',
      addReference: 'Legg til referansemodell',
      aggregator: 'Aggregatør'
    },
    providers: {
      connectAccount: 'Koble til en konto',
      haveApiKey: 'Har du en API-nøkkel i stedet?',
      intro:
        'Logg inn med et abonnement — ingen API-nøkkel å kopiere. OpenAmer kjører nettleserinnloggingen for deg, her i appen.',
      connected: 'Tilkoblet',
      collapse: 'Skjul',
      connectAnother: 'Koble til en annen leverandør',
      otherProviders: 'Andre leverandører',
      disconnect: 'Koble fra',
      disconnectInTerminal: 'Koble fra (kjører fjerningskommandoen i terminalen)',
      removeConfirm: provider => `Fjerne ${provider}?`,
      removeExternalGeneric: provider => `${provider} administreres av sin egen CLI – fjern den der.`,
      removeKeyManaged: provider => `${provider} konfigureres fra en API-nøkkel. Fjern den fra API-nøkler.`,
      removeTerminalConfirm: (provider, command) =>
        `Koble fra ${provider}? Dette kjører "${command}" i terminalen for å fjerne legitimasjonen.`,
      removeTerminalRunning: provider => `Kjører ${provider} disconnect i terminalen…`,
      removedTitle: 'Konto fjernet',
      removedMessage: provider => `${provider} ble fjernet.`,
      failedRemove: provider => `Kunne ikke fjerne ${provider}`,
      noProviderKeys: 'Ingen API-nøkler for leverandører tilgjengelig.',
      searchKeys: 'Søk etter leverandører…',
      noKeysMatch: 'Ingen leverandører samsvarer med søket.',
      localEndpoint: {
        title: 'Lokalt / egendefinert endepunkt',
        description:
          'Pek OpenAmer mot et hvilket som helst OpenAI-kompatibelt endepunkt (Zyphra, vLLM, llama.cpp, Ollama, osv.).'
      },
      loading: 'Laster leverandører...'
    },
    sessions: {
      loading: 'Laster arkiverte økter…',
      archivedTitle: 'Arkiverte økter',
      archivedIntro:
        'Arkiverte chatter er skjult fra sidepanelet, men beholder alle meldingene sine. Ctrl/⌘-klikk på en chat i sidepanelet for å arkivere den.',
      emptyArchivedTitle: 'Ingenting arkivert',
      emptyArchivedDesc: 'Arkiver en chat for å skjule den her.',
      unarchive: 'Hent ut av arkiv',
      deletePermanently: 'Slett permanent',
      messages: count => `${count} ${count === 1 ? 'melding' : 'meldinger'}`,
      restored: 'Gjenopprettet',
      deleteConfirm: title => `Slett "${title}" permanent? Dette kan ikke angres.`,
      autoArchiveTitle: 'Autoarkiver inaktive chatter',
      autoArchiveDesc:
        'Arkiver automatisk chatter du ikke har rørt på en stund. Festede chatter blir aldri arkivert, og ingenting slettes — arkiverte chatter flyttes bare hit.',
      autoArchiveDaysLabel: 'Arkiver etter',
      autoArchiveDaysUnit: 'dager uten aktivitet',
      autoArchiveFailed: 'Kunne ikke oppdatere autoarkivering',
      defaultDirTitle: 'Standard prosjektmappe',
      defaultDirDesc:
        'Nye økter starter i denne mappen med mindre du velger en annen. La stå tomt for å bruke hjemmappen din.',
      defaultDirUpdated: 'Standard prosjektmappe oppdatert — start en ny chat (Ctrl/⌘+N) for at det skal tre i kraft',
      defaultsTo: label => `Standard til ${label}.`,
      change: 'Endre',
      choose: 'Velg',
      clear: 'Tøm',
      notSet: 'Ikke satt',
      failedLoad: 'Kunne ikke laste arkiverte økter',
      unarchiveFailed: 'Avarkivering mislyktes',
      deleteFailed: 'Sletting mislyktes',
      updateDirFailed: 'Kunne ikke oppdatere standardmappen',
      clearDirFailed: 'Kunne ikke tømme standardmappen'
    },
    toolsets: {
      loadingConfig: 'Laster konfigurasjon',
      savedTitle: 'Legitimasjon lagret',
      savedMessage: key => `${key} oppdatert.`,
      removedTitle: 'Legitimasjon fjernet',
      removedMessage: key => `${key} fjernet.`,
      failedSave: key => `Kunne ikke lagre ${key}`,
      failedRemove: key => `Kunne ikke fjerne ${key}`,
      failedReveal: key => `Kunne ikke vise ${key}`,
      removeConfirm: key => `Fjerne ${key} fra .env?`,
      set: 'Angitt',
      notSet: 'Ikke angitt',
      selectedTitle: 'Leverandør valgt',
      selectedMessage: provider => `${provider} er nå aktiv.`,
      failedSelect: provider => `Kunne ikke velge ${provider}`,
      failedLoad: 'Kunne ikke laste verktøykonfigurasjon',
      noProviderOptions:
        'Dette verktøysettet har ingen leverandøralternativer – aktiver det, og det fungerer med oppsettet du har nå.',
      noProviders: 'Ingen leverandører er tilgjengelige for dette verktøysettet akkurat nå.',
      ready: 'Klar',
      needsSignIn: 'Krever pålogging',
      needsSetup: 'Krever oppsett',
      openamerIncluded: 'Inkludert i et OpenAmer-abonnement — logg inn på OpenAmer Portal for å aktivere.',
      openamerAuthNeededTitle: 'Logg inn på OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} er lagret, men aktiveres ikke før du logger inn på OpenAmer Portal.`,
      openamerAuthSignIn: 'Logg inn',
      openamerAuthDoneTitle: 'OpenAmer Portal tilkoblet',
      openamerAuthDoneMessage: 'Abonnementsbakendene dine er nå aktive.',
      openamerAuthFailed: 'Pålogging til OpenAmer Portal ble ikke fullført',
      noApiKeyRequired: 'Ingen API-nøkkel kreves.',
      postSetupHint: step =>
        `Denne bakenden trenger en engangsinstallasjon (${step}). Kjører på denne maskinen — kan ta noen minutter.`,
      postSetupInstalledHint: 'Installert. Kjør oppsett på nytt bare hvis noe er ødelagt.',
      postSetupRun: 'Kjør oppsett',
      postSetupRerun: 'Kjør oppsett på nytt',
      postSetupInstalled: 'Installert',
      postSetupRunning: 'Installerer…',
      postSetupStarting: 'Starter…',
      postSetupCompleteTitle: 'Oppsett fullført',
      postSetupCompleteMessage: step => `${step} installert.`,
      postSetupErrorTitle: 'Oppsett avsluttet med feil',
      postSetupErrorMessage: step => `Sjekk ${step}-loggen.`,
      postSetupFailed: step => `Kunne ikke kjøre ${step}-oppsett`,
      webSearchActive: backend => `Søk: ${backend}`,
      webExtractActive: backend => `Ekstraher: ${backend}`,
      webCapabilityUnset: 'ikke angitt',
      webUseForSearch: 'Bruk til søk',
      webUseForExtract: 'Bruk til ekstrahering',
      webUsedForSearch: 'Søke-backend',
      webUsedForExtract: 'Ekstraherings-backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} håndterer nå web-${capability}.`,
      failedSelectCapability: provider => `Kunne ikke angi ${provider}`,
      loadingModels: 'Laster modellkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} ${count === 1 ? 'modell' : 'modeller'}`,
      modelInUse: 'I bruk',
      modelDefault: 'standard',
      modelInactiveHint: 'Velg denne backenden først for å endre modell.',
      modelSelectedTitle: 'Modell valgt',
      modelSelectedMessage: model => `${model} gjelder for nye sesjoner.`,
      failedSelectModel: model => `Kunne ikke velge ${model}`,
      terminalBackend: {
        sectionTitle: 'Kjøre-backend',
        loading: 'Sjekker kjøre-backender…',
        failedLoad: 'Kunne ikke laste terminalbakender',
        ready: 'Klar',
        needsSetup: 'Trenger oppsett',
        unavailable: 'Utilgjengelig',
        inUse: 'I bruk',
        selectedTitle: 'Backend valgt',
        selectedMessage: backend => `Terminalkommandoer kjøres nå via ${backend}. Gjelder nye økter.`,
        failedSelect: backend => `Kunne ikke velge ${backend}`,
        needsSetupHint: 'Du kan velge denne backenden nå – kommandoer vil feile til oppsettet er fullført.'
      }
    },
    customEndpoints: {
      title: 'Tilpassede endepunkter',
      delete: 'Slett endepunkt',
      emptyTitle: 'Ingen tilpassede endepunkter',
      emptyDesc: 'Legg til et OpenAI-kompatibelt endepunkt nedenfor.',
      providerId: 'Leverandør-ID',
      endpointUrl: 'Endepunkt-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-nøkkel',
      useForNewChats: 'Bruk for nye samtaler',
      discover: 'Finn modeller',
      newEndpoint: 'Nytt endepunkt'
    },
    computerUse: {
      checking: 'Sjekker status for datamaskinbruk …',
      installHint: 'Installer cua-driver-backenden nedenfor for å styre denne maskinen.',
      screenRecording: 'Skjermopptak',
      driverHealth: 'Driverstatus',
      ready: 'Datamaskinbruk er klart. Be agenten fange et appvindu og klikke rundt.'
    },
    uninstall: {
      dangerZone: 'Faresone',
      confirm: 'Bekreft avinstallering',
      action: 'Avinstaller OpenAmer',
      guiTitle: 'Avinstaller bare samtale-GUI-et',
      guiDesc: 'Fjern dette skrivebordsprogrammet. OpenAmer-agenten, konfigurasjonen og samtalene blir værende.',
      guiConsequence: 'samtale-GUI-et for skrivebordet (dette programmet og dataene)',
      liteTitle: 'Avinstaller GUI + agent, behold dataene mine',
      liteDesc:
        'Fjern programmet og OpenAmer-agenten, men behold konfigurasjon, samtaler og hemmeligheter for en senere reinstallasjon.',
      liteConsequence: 'samtale-GUI-et og OpenAmer-agenten (konfigurasjon, samtaler og hemmeligheter beholdes)',
      fullTitle: 'Avinstaller alt',
      fullDesc:
        'Fjern programmet, agenten og alle brukerdata – konfigurasjon, samtaler, planlagte jobber, hemmeligheter og logger.',
      fullConsequence:
        'ALT – samtale-GUI-et, OpenAmer-agenten og all konfigurasjonen, samtalene, hemmelighetene og loggene dine'
    },
    billingUi: {
      threshold: 'Terskel',
      thresholdAria: 'Terskel for automatisk påfyll',
      reloadTo: 'Fyll på til',
      reloadToAria: 'Beløp for automatisk påfyll',
      turnOffQuestion: 'Slå av automatisk påfyll?',
      turnOff: 'Slå av',
      disable: 'Deaktiver',
      openVerification: 'Åpne bekreftelsessiden',
      dismiss: 'Avvis',
      waiting: 'Venter på bekreftelseslenke…',
      verifyToContinue: 'Bekreft for å fortsette',
      openPortal: 'Åpne portalen',
      currentPlan: 'Gjeldende plan',
      scheduled: 'Planlagt',
      downgrade: 'Nedgrader',
      backToBilling: 'Tilbake til fakturering',
      plans: 'Planer',
      noPlans: 'Det er ingen planer tilgjengelig for bytte akkurat nå.',
      tryAgain: 'Prøv igjen'
    },
    memoryProvider: {
      loadFailed: error => `Innstillingene for minneleverandør kunne ikke lastes: ${error}`,
      retry: 'Prøv på nytt',
      loading: 'Laster innstillinger for minneleverandør...',
      settingsTitle: label => `Innstillinger for ${label}`,
      pillSet: label => `${label} satt`,
      pillUnset: label => `${label} ikke satt`,
      fullConfig: 'Full konfigurasjon…'
    }
  },
  skills: {
    tabSkills: 'Ferdigheter',
    tabToolsets: 'Verktøy',
    tabMcp: 'MCP',
    tabHub: 'Bla gjennom Hub',
    all: 'Alle',
    searchSkills: 'Søk etter ferdigheter...',
    searchToolsets: 'Søk etter verktøy...',
    refresh: 'Oppdater ferdigheter',
    refreshing: 'Oppdaterer ferdigheter',
    loading: 'Laster inn funksjoner...',
    noSkillsTitle: 'Ingen ferdigheter funnet',
    noSkillsDesc: 'Prøv et bredere søk eller en annen kategori.',
    noToolsetsTitle: 'Ingen verktøysett funnet',
    noToolsetsDesc: 'Prøv et bredere søk.',
    noDescription: 'Ingen beskrivelse.',
    configured: 'Konfigurert',
    needsKeys: 'Trenger nøkler',
    visionModelHint:
      'Visjon bruker konfigurasjonen for hjelpemodellen din – modellen som støtter bilder velges der, ikke per leverandør her.',
    visionModelLink: 'Velg visjonsmodell i Innstillinger → Modeller',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} verktøysett aktivert`,
    configureToolset: label => `Konfigurer ${label}`,
    toggleToolset: label => `Slå ${label} verktøysett av/på`,
    skillsLoadFailed: 'Kunne ikke laste ferdigheter',
    toolsetsRefreshFailed: 'Kunne ikke oppdatere verktøysett',
    skillEnabled: 'Ferdighet aktivert',
    skillDisabled: 'Ferdighet deaktivert',
    toolsetEnabled: 'Verktøysett aktivert',
    toolsetDisabled: 'Verktøysett deaktivert',
    appliesToNewSessions: name => `${name} gjelder nye økter.`,
    failedToUpdate: name => `Kunne ikke oppdatere ${name}`,
    sortMostUsed: 'Mest brukt',
    sortAlpha: 'A–Å',
    sortMostUsedDesc: '↓ Mest brukt',
    sortLeastUsedAsc: '↑ Minst brukt',
    enableAll: 'Aktiver alle',
    disableAll: 'Deaktiver alle',
    disableUnused: 'Deaktiver ubrukte',
    bulkUpdated: count => `Oppdatert ${count} ${count === 1 ? 'element' : 'elementer'} for nye sesjoner.`,
    bulkNoChange: 'Ingenting å endre.',
    usageCount: count => `brukt ${count}×`,
    provenance: {
      agent: 'Lært',
      bundled: 'Innebygd',
      hub: 'Knutepunkt'
    },
    emptyNoneFound: noun => `Ingen ${noun} funnet`,
    emptyNothingMatches: query => `Ingenting samsvarer med «${query}».`,
    emptyNoneAvailable: noun => `Ingen ${noun} tilgjengelig ennå.`,
    changesApplyNewSessions: 'Endringer gjelder nye økter.',
    skillUpdated: 'Ferdighet oppdatert',
    edit: 'Rediger',
    archive: 'Arkiver',
    skillArchivedTitle: 'Ferdighet arkivert',
    skillArchivedMessage: 'Kan gjenopprettes via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Søk i ferdighetsknutepunktet',
      search: 'Søk',
      searching: 'Søker...',
      connectingHubs: 'Kobler til ferdighetsknutepunkter...',
      connectedHubs: 'Tilkoblede knutepunkter:',
      featured: 'Fremhevede ferdigheter',
      landingHint:
        'Søk i huben for å bla gjennom installerbare ferdigheter fra den offisielle indeksen, GitHub og fellesskapskilder.',
      noResults: 'Fant ingen samsvarende ferdigheter i huben.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultat' : 'resultater'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tidsavbrudd: ${sources}`,
      installed: 'Installert',
      install: 'Installer',
      installing: 'Installerer...',
      uninstall: 'Avinstaller',
      uninstalling: 'Avinstallerer...',
      updateAll: 'Oppdater installerte',
      updating: 'Oppdaterer...',
      preview: 'Forhåndsvis',
      scan: 'Skann',
      scanning: 'Skanner...',
      close: 'Lukk',
      files: 'Filer',
      noReadme: 'Denne ferdigheten har ingen forhåndsvisning av SKILL.md.',
      trust: {
        builtin: 'innebygd',
        trusted: 'klarert',
        community: 'fellesskap'
      },
      verdictSafe: 'Trygg',
      verdictCaution: 'Forsiktig',
      verdictDangerous: 'Farlig',
      policyAllow: 'Installasjon tillatt',
      policyAsk: 'Se gjennom før installasjon',
      policyBlock: 'Installasjon blokkert av retningslinjer',
      findings: count => `${count} ${count === 1 ? 'funn' : 'funn'}`,
      noFindings: 'Ingen sikkerhetsfunn.',
      installStarted: name => `Installerer ${name}...`,
      uninstallStarted: name => `Avinstallerer ${name}...`,
      updateStarted: 'Oppdaterer installerte ferdigheter...',
      actionFailed: 'Ferdighetshandling mislyktes',
      actionLog: 'Handlingslogg',
      loadFailed: 'Kunne ikke laste ferdighetssenteret',
      previewFailed: 'Forhåndsvisning av ferdighet mislyktes',
      scanFailed: 'Sikkerhetsskann mislyktes',
      searchFailed: 'Søk i senteret mislyktes'
    },
    tabPlugins: 'Utvidelser',
    searchPlugins: 'Søk etter plugins...',
    pluginsCount: n => `${n} programtillegg`,
    pluginsEmptyTitle: 'Ingen plugins funnet',
    pluginsEmptyDesc:
      'Installer en fra et Git-repositorium ovenfor — agent-plugins forblir inaktive til de er aktivert.',
    pluginsNoMatch: 'Ingen plugin passer denne søket',
    pluginsLoadFailed: 'Kunne ikke laste plugins',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installert`,
    pluginsInstallFailed: 'Installering feilet',
    pluginsInstallPlaceholder: 'owner/repo eller https://github.com/owner/repo',
    pluginsRescan: 'Skan på nytt',
    pluginsRescanFailed: 'Skan på nytt feilet',
    pluginsStatusDisabled: 'deaktivert',
    pluginsStatusEnabled: 'aktivert',
    pluginsSearchFailed: 'GitHub-søk feilet',
    pluginsDiscoverAction: query => `Søk GitHub etter "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repoer merket openamer-plugin for "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ingen resultater på GitHub for "${query}" — søket finner bare repos med openamer-plugin emne, og uautentisert GitHub-søk er begrenset. Installer i stedet et eksakt owner/repo ovenfor.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Kunne ikke endre plugin-tilstanden'
  },
  starmap: {
    title: 'Minnegraf',
    subtitle: (nodes, clusters) => `${nodes} ferdigheter i ${clusters} kategorier`,
    close: 'Lukk minnegrafen',
    refresh: 'Oppdater',
    memory: 'Minne',
    filterAll: 'Alle',
    filterUsed: 'Brukt',
    filterLearned: 'Lært',
    viewGraph: 'Graf',
    loadFailed: 'Kunne ikke laste inn minnegrafen',
    loading: 'Laster inn…',
    emptyTitle: 'Ingenting lært ennå',
    emptyDesc: 'Etter hvert som OpenAmer bygger ferdigheter og minner for arbeidet ditt, vises de her.',
    share: 'Del kart',
    shareHint:
      'Kopier koden for å dele dette kartet, eller lim inn en for å laste det. Den inneholder bare oppsettet, ikke minne- eller ferdighetsteksten din.',
    shareTitle: 'Importer / eksporter kart',
    sharePlaceholder: 'Lim inn en kartkode…',
    copy: 'Kopier kartkode',
    copied: 'Kopiert!',
    importMap: 'Importer et kart',
    importBtn: 'Last inn',
    importEmpty: 'Lim inn en kartkode for å laste den.',
    importSuccess: nodes => `Lastet et kart med ${nodes} ${nodes === 1 ? 'node' : 'noder'}.`,
    importedBadge: 'importert kart',
    resetToMine: 'Tilbake til kartet mitt'
  },
  agents: {
    close: 'Lukk agenter',
    title: 'Opprett tre',
    subtitle: 'Sanntidsaktivitet for underagenter i denne runden.',
    emptyTitle: 'Ingen aktive underagenter',
    emptyDesc: 'Når en runde delegerer arbeid, strømmer barnagenter fremdriften sin hit.',
    running: 'Kjører',
    failed: 'Feilet',
    done: 'Ferdig',
    streaming: 'Strømming',
    files: 'Filer',
    moreFiles: count => `+${count} flere filer`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbeidere`,
    workersActive: count => `${count} aktive`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenter'}`,
    activeCount: count => `${count} aktive`,
    failedCount: count => `${count} feilet`,
    toolsCount: count => `${count} verktøy`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `oppdatert ${age}`,
    ageNow: 'nå',
    ageSeconds: seconds => `for ${seconds} s siden`,
    ageMinutes: minutes => `for ${minutes} min siden`,
    ageHours: hours => `for ${hours} t siden`,
    ageDays: days => `for ${days} d siden`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Lukk kommandosenter',
    paletteTitle: 'Kommandopalett',
    back: 'Tilbake',
    searchPlaceholder: 'Søk i økter, visninger og handlinger',
    goTo: 'Gå til',
    goToSession: 'Gå til økt',
    branches: 'Grener',
    commands: 'Kommandoer',
    startInBranch: branch => `Ny samtale i ${branch}`,
    commandCenter: 'Kommandosenter',
    appearance: 'Utseende',
    settings: 'Innstillinger',
    changeTheme: 'Endre tema',
    changeColorMode: 'Endre fargemodus…',
    pets: {
      title: 'Kjæledyr',
      placeholder: 'Søk etter kjæledyr…',
      loading: 'Laster petdex-galleriet…',
      error: 'Kunne ikke nå petdex-galleriet.',
      staleBackend: 'Start OpenAmer på nytt for å bruke kjæledyr — backend er eldre enn denne funksjonen.',
      empty: 'Ingen samsvarende kjæledyr.',
      turnOff: 'Slå av',
      turnOn: 'Slå på',
      installed: 'Installert',
      generatedTag: 'Generert',
      adoptFailed: 'Kunne ikke adoptere det kjæledyret.',
      toggleFailed: 'Kunne ikke slå kjæledyret av eller på.',
      noneAvailable: 'Ingen kjæledyr tilgjengelig — velg ett nedenfor for å installere.'
    },
    generatePet: {
      title: 'Generer et kjæledyr',
      placeholder: 'Beskriv et kjæledyr for å generere…',
      promptHint: 'Skriv en beskrivelse, og trykk Enter for å lage fire utseender.',
      readyHint: 'Trykk Enter for å lage fire utseender fra beskrivelsen din.',
      generate: 'Generer',
      generating: 'Genererer…',
      retry: 'Prøv igjen',
      hatch: 'Klekk',
      spawning: 'Klekker…',
      hatching: 'Klekker kjæledyret ditt…',
      hatchingSub: 'Gir det liv…',
      hatched: 'Det er klekket!',
      hatchRow: (_state, done, total) => `Skisserer ramme ${done} av ${total}…`,
      hatchComposing: 'Setter det sammen…',
      hatchSaving: 'Nesten ferdig…',
      namePlaceholder: 'Navngi kjæledyret ditt',
      staleBackend: 'Oppdater OpenAmer for å generere kjæledyr.',
      backgroundHint: 'Du kan lukke dette – OpenAmer varsler deg når det er ferdig.',
      slowProviderHint: 'Dette kan ta flere minutter',
      remix: 'Remiks',
      remixConfirmTitle: 'Remikse dette utseendet?',
      remixConfirmBody:
        'Dette genererer et nytt sett med utkast med dette som utgangspunkt. Det kan ta flere minutter.',
      genericError: 'Genereringen mislyktes – prøv igjen eller velg et forslag.',
      referenceImageTooLarge: 'Referansebildet er for stort. Bruk et under 16 MB.',
      referenceImageInvalid: 'Kunne ikke lese referansebildet. Prøv PNG, JPG, WebP eller GIF.',
      adopt: 'Adopter',
      startOver: 'Start på nytt'
    },
    installTheme: {
      title: 'Installer tema…',
      pageTitle: 'Installer tema',
      placeholder: 'Søk i VS Code Marketplace...',
      loading: 'Søker i markedsplassen...',
      error: 'Kunne ikke nå markedsplassen.',
      empty: 'Ingen samsvarende temaer.',
      install: 'Installer',
      installing: 'Installerer...',
      installed: 'Installert',
      installs: count => `${count} installasjoner`
    },
    settingsFields: 'Innstillingsfelt',
    mcpServers: 'MCP-servere',
    archivedChats: 'Arkiverte samtaler',
    sections: {
      maintenance: 'Vedlikehold',
      sessions: 'Økter',
      system: 'System',
      usage: 'Bruk'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikk, sikkerhetskopier, kurator og minnedata',
      sessions: 'Søk og administrer økter',
      system: 'Status, logger og systemhandlinger',
      usage: 'Token-, kostnads- og ferdighetsaktivitet over tid'
    },
    nav: {
      newChat: {
        title: 'Ny økt',
        detail: 'Start en ny økt'
      },
      settings: {
        title: 'Innstillinger',
        detail: 'Konfigurer OpenAmer for skrivebordet'
      },
      skills: {
        title: 'Kapabiliteter',
        detail: 'Ferdigheter, verktøy og MCP-servere'
      },
      messaging: {
        title: 'Meldinger',
        detail: 'Sett opp Telegram, Slack, Discord og mer'
      },
      artifacts: {
        title: 'Artefakter',
        detail: 'Bla gjennom genererte utdata'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Øktpanel',
        detail: 'Søk, fest og administrer økter'
      },
      system: {
        title: 'Systempanel',
        detail: 'Gateway-status, logger, omstart/oppdatering'
      },
      usage: {
        title: 'Brukspanel',
        detail: 'Token-, kostnads- og ferdighetsaktivitet'
      }
    },
    providerNavigate: 'Naviger',
    providerSessions: 'Sesjoner',
    refresh: 'Oppdater',
    refreshing: 'Oppdaterer...',
    noResults: 'Ingen samsvarende resultater funnet.',
    pinSession: 'Fest sesjon',
    unpinSession: 'Løsne sesjon',
    exportSession: 'Eksporter sesjon',
    deleteSession: 'Slett sesjon',
    noSessions: 'Ingen sesjoner ennå.',
    gatewayRunning: 'Meldingsgateway kjører',
    gatewayStopped: 'Meldingsgateway stoppet',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive sesjoner ${count}`,
    restartGateway: 'Start gateway på nytt',
    gatewayRestartFailed: 'Gateway kunne ikke startes på nytt.',
    updateOpenAmer: 'Oppdater OpenAmer',
    actionRunning: 'kjører',
    actionDone: 'ferdig',
    actionFailed: 'mislyktes',
    actionStartedWaiting: 'Handling startet, venter på status...',
    loadingStatus: 'Laster inn status...',
    recentLogs: 'Nylige logger',
    noLogs: 'Ingen logger lastet inn ennå.',
    days: count => `${count}nnonse`,
    statSessions: 'Økter',
    statApiCalls: 'API-kall',
    statTokens: 'Tokens inn/ut',
    statCost: 'Anslått kostnad',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Laster inn bruk...',
    noUsage: period => `Ingen bruk de siste ${period} dagene.`,
    retry: 'Prøv igjen',
    dailyTokens: 'Daglige tokens',
    input: 'inndata',
    output: 'utdata',
    noDailyActivity: 'Ingen daglig aktivitet.',
    topModels: 'Toppmodeller',
    noModelUsage: 'Ingen modellbruk ennå.',
    topSkills: 'Toppferdigheter',
    noSkillActivity: 'Ingen ferdighetsaktivitet ennå.',
    actions: count => `${count} handlinger`,
    logFile: 'Loggfil',
    logLevel: 'Nivå',
    logSearchPlaceholder: 'Filtrer logglinjer...',
    maintenance: {
      runOps: 'Diagnostikk',
      doctor: 'Kjør diagnose',
      doctorDesc: 'Helsesjekk installasjon, konfig og leverandører',
      securityAudit: 'Sikkerhetsrevisjon',
      securityAuditDesc: 'Skann konfig og ferdigheter for risikable innstillinger',
      backup: 'Opprett sikkerhetskopi',
      backupDesc: 'Pakk konfig, minner, ferdigheter og økter',
      debugShare: 'Del feilsøking',
      debugShareDesc: 'Last opp en sladdet rapport + logger, få delbare lenker (slettes automatisk etter 6 t)',
      debugShareRunning: 'Laster opp feilsøkingsrapport...',
      debugShareLinks: 'Delingslenker',
      debugShareFailed: 'Feilsøkingsdeling mislyktes',
      copyLink: 'Kopier lenke',
      linkCopied: 'Lenke kopiert',
      curator: 'Ferdighetskurator',
      curatorDesc: 'Bakgrunnsgjennomgang som arkiverer utdaterte agentlagde ferdigheter',
      curatorPaused: 'Pauset',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktivert',
      curatorLastRun: when => `Sist kjørt ${when}`,
      curatorNeverRan: 'Aldri kjørt',
      pause: 'Pause',
      resume: 'Fortsett',
      runNow: 'Kjør nå',
      memoryData: 'Minnedata',
      memoryDataDesc: 'Innebygde minnefiler injiseres i hver økt',
      memoryProvider: name => `Aktiv leverandør: ${name}`,
      builtinMemory: 'innebygd',
      memoryFile: 'Agentminne (MEMORY.md)',
      userFile: 'Brukerprofil (USER.md)',
      bytes: size => size,
      empty: 'tom',
      resetMemory: 'Tilbakestill minne',
      resetUser: 'Tilbakestill profil',
      resetAll: 'Tilbakestill begge',
      resetConfirm: target => `Slett ${target}? Dette kan ikke angres.`,
      resetDone: files => `Slettet ${files}.`,
      resetFailed: 'Tilbakestilling av minne mislyktes',
      actionStarted: name => `${name} startet — følger logg...`,
      actionFailed: name => `${name} kunne ikke starte`,
      running: 'Kjører...',
      viewLog: 'Handlingslogg'
    }
  },
  messaging: {
    search: 'Søk i meldinger...',
    loading: 'Laster inn meldingsplattformer...',
    loadFailed: 'Kunne ikke laste inn meldingsplattformer',
    states: {
      connected: 'Tilkoblet',
      connecting: 'Kobler til',
      disabled: 'Deaktivert',
      fatal: 'Feil',
      gateway_stopped: 'Meldingsgateway stoppet',
      not_configured: 'Trenger oppsett',
      pending_restart: 'Omstart kreves',
      retrying: 'Prøver på nytt',
      startup_failed: 'Oppstart mislyktes'
    },
    unknown: 'Ukjent',
    hintPendingRestart: 'Start gatewayen på nytt fra statuslinjen for å bruke denne endringen.',
    hintGatewayStopped: 'Start gatewayen fra statuslinjen for å koble til.',
    credentialsSet: 'Påloggingsinformasjon angitt',
    needsSetup: 'Trenger oppsett',
    gatewayStopped: 'Meldingsgateway stoppet',
    getCredentials: 'Hent påloggingsinformasjonen din',
    openSetupGuide: 'Åpne oppsettsveiledning',
    required: 'Påkrevd',
    recommended: 'Anbefalt',
    advanced: count => `Avansert (${count})`,
    noTokenNeeded:
      'Denne plattformen trenger ikke noe token her. Bruk oppsettsveiledningen ovenfor, og aktiver den nedenfor.',
    enabled: 'Aktivert',
    disabled: 'Deaktivert',
    unsavedChanges: 'Ulagrede endringer',
    saving: 'Lagrer ...',
    saveChanges: 'Lagre endringer',
    saved: 'Lagret',
    replaceValue: 'Erstatt gjeldende verdi',
    openDocs: 'Åpne dokumentasjon',
    clearField: key => `Tøm ${key}`,
    enableAria: name => `Aktiver ${name}`,
    disableAria: name => `Deaktiver ${name}`,
    platformEnabled: name => `${name} aktivert`,
    platformDisabled: name => `${name} deaktivert`,
    restartToApply: 'Denne endringen trer i kraft etter en omstart av gatewayen.',
    setupSaved: name => `Oppsett for ${name} lagret`,
    restartToReconnect: 'Nye påloggingsdetaljer trer i kraft etter en omstart av gatewayen.',
    keyCleared: key => `${key} tømt`,
    setupUpdated: name => `Oppsettet for ${name} ble oppdatert.`,
    failedUpdate: name => `Kunne ikke oppdatere ${name}`,
    failedSave: name => `Kunne ikke lagre ${name}`,
    failedClear: key => `Kunne ikke tømme ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-tilgangsnøkkel',
        help: 'Opprett en bot med @BotFather, og lim inn tokenet du får.',
        placeholder: 'Lim inn Telegram-bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Tillatte Telegram-bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte numeriske ID-er fra @userinfobot. Uten dette kan hvem som helst sende DM til boten din.'
      },
      TELEGRAM_PROXY: {
        label: 'Mellomtjener-URL',
        help: 'Bare nødvendig på nettverk der Telegram er blokkert.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-tilgangsnøkkel',
        help: 'Opprett en applikasjon i Discord Developer Portal, legg til en bot, og lim inn tokenet.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Tillatte Discord-bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte Discord-bruker-ID-er.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstil',
        help: 'første, alle eller av.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tillat alle Discord-brukere',
        help: 'Bare for utvikling. Når dette er slått på, kan hvem som helst sende DM til boten uten en tillatelsesliste.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Hjemmekanal-ID',
        help: 'Kanalen der boten sender proaktive meldinger (cron-utdata, påminnelser).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Navn på hjemmekanal',
        help: 'Visningsnavn for hjemmekanalen i logger og statusutdata.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tillat alle iMessage-brukere',
        help: 'Når true, hopp over tillatelseslisten for BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tillat alle Mattermost-brukere'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hjemmekanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tillat alle QQ-brukere'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-hjemmekanal',
        help: 'Standardkanal eller -gruppe for cron-levering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Navn på QQ-hjemmekanal'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bot-tilgangsnøkkel',
        help: 'Bruk bottokenen fra OAuth og tillatelser etter at du har installert Slack-appen.',
        placeholder: 'Lim inn Slack-bottoken'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-apptoken',
        help: 'Bruk appnivå-tokenen som kreves for Socket Mode.',
        placeholder: 'Lim inn Slack-apptoken'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Tillatte Slack-bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte Slack-bruker-ID-er.'
      },
      MATTERMOST_URL: {
        label: 'Serveradresse',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-tilgangsnøkkel'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Tillatte bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte Mattermost bruker-ID-er.'
      },
      MATRIX_HOMESERVER: {
        label: 'Hjemmeserveradresse',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tilgangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-bruker-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Tillatte Matrix-bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte bruker-ID-er i formatet @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bro URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL til en kjørende signal-cli REST-bro.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Nummeret registrert i din signal-cli-bro.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Tillatte Signal-brukere',
        help: 'Anbefalt. Signal-identifikatorer separert med komma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktiver WhatsApp-bro',
        help: 'Settes automatisk av bryteren nedenfor. La stå med mindre du vet du trenger det.'
      },
      WHATSAPP_MODE: {
        label: 'Bro-modus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Tillatte WhatsApp-brukere',
        help: 'Anbefalt. Telefonnumre eller WhatsApp-ID-er separert med komma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Søk webhooks...',
    loading: 'Laster webhooks...',
    loadFailed: 'Kunne ikke laste webhooks',
    subscriptions: (count: number) => `Abonnementer (${count})`,
    hint: 'Endringer i abonnementer lastes på nytt når mottakeren kjører. Deaktiverte abonnementer avviser innkommende hendelser.',
    empty: 'Ingen webhook-abonnementer ennå.',
    disabledTitle: 'Webhook-mottaker deaktivert',
    disabledBody:
      'Webhooks er sin egen gateway-plattform. Aktiver dem her for å godta innkommende HTTP-hendelser; chat-kanaler trengs kun når et abonnement leverer til Telegram, Discord, Slack eller en annen kanal.',
    enable: 'Aktiver webhooks',
    enabling: 'Aktiverer...',
    enabled: (name: string) => `Aktivert: "${name}"`,
    disabled: (name: string) => `Deaktivert: "${name}"`,
    enableRow: 'Aktiver',
    disableRow: 'Deaktiver',
    delete: 'Slett',
    deleting: 'Sletter...',
    deleted: 'Webhook slettet',
    deleteTitle: 'Slett webhook',
    deleteDescPrefix: 'Dette vil permanent fjerne ',
    deleteDescSuffix: '. Dette kan ikke angres.',
    deleteFailed: (name: string) => `Kunne ikke slette «${name}»`,
    toggleFailed: (name: string) => `Kunne ikke oppdatere «${name}»`,
    newSubscription: 'Nytt abonnement',
    restarting: 'Gateway starter på nytt...',
    restartNeeded: 'Webhooks er aktivert, men gatewayen må fortsatt startes på nytt før mottakeren kan komme på nett.',
    restartGateway: 'Start gateway på nytt',
    restartingGateway: 'Starter på nytt...',
    restartFailed: (detail: string) => `Ny oppstart av gateway mislyktes${detail}`,
    enabledRestarting: 'Webhooks aktivert; gateway starter på nytt...',
    all: '(alle)',
    deliverOnly: 'kun levering',
    createdTitle: 'Abonnement opprettet',
    createdSecretHint: 'Kopier hemmeligheten nå – den vises bare én gang.',
    webhookUrl: 'Nettkrok-URL',
    secretOnce: 'Hemmelighet (vises én gang)',
    done: 'Ferdig',
    fieldName: 'Navn',
    fieldNamePlaceholder: 'f.eks. github-push',
    fieldDescription: 'Beskrivelse',
    fieldDescriptionPlaceholder: 'Hva denne webhooken gjør (valgfritt)',
    fieldEvents: 'Hendelser',
    fieldEventsPlaceholder: 'kommaseparert, la stå tomt for alle',
    fieldSkills: 'Ferdigheter',
    fieldSkillsPlaceholder: 'kommaseparerte ferdighetsnavn (valgfritt)',
    fieldDeliver: 'Lever til',
    fieldDeliverOnly: 'Lever kun nyttelast',
    fieldPrompt: 'Ledetekst',
    fieldPromptPlaceholder: 'Instruksjoner til agenten når denne webhooken utløses (valgfritt)',
    nameRequired: 'Navn kreves',
    create: 'Opprett',
    creating: 'Oppretter...',
    created: 'Opprettet',
    createFailed: (detail: string) => `Kunne ikke opprette: ${detail}`,
    copy: 'Kopier',
    deliverOptions: {
      log: 'Logg',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post',
      github_comment: 'GitHub-kommentar'
    }
  },
  profiles: {
    close: 'Lukk profiler',
    nameHint: 'Små bokstaver, sifre, bindestreker og understreker. Må starte med en bokstav eller et siffer.',
    title: 'Profiler',
    count: count => `${count} ${count === 1 ? 'profil' : 'profiler'}`,
    search: 'Søk i profiler...',
    loading: 'Laster profiler...',
    newProfile: 'Ny profil',
    allProfiles: 'Alle profiler',
    showAllProfiles: 'Vis alle profiler',
    switchToProfile: name => `Bytt til ${name}`,
    manageProfiles: 'Administrer profiler…',
    actionsFor: name => `Handlinger for ${name}`,
    color: 'Farge…',
    colorFor: name => `Farge for ${name}`,
    setColor: color => `Angi farge ${color}`,
    autoColor: 'Automatisk',
    noProfiles: 'Ingen profiler ennå.',
    selectPrompt: 'Velg en profil for å se detaljene.',
    refresh: 'Oppdater profiler',
    refreshing: 'Oppdaterer profiler',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'ferdighet' : 'ferdigheter'}`,
    env: 'miljø',
    defaultBadge: 'Standard',
    rename: 'Gi nytt navn',
    renameMenu: 'Gi nytt navn…',
    editSoul: 'Rediger SOUL.md…',
    copySetup: 'Kopier oppsett',
    copying: 'Kopierer...',
    modelLabel: 'Modell',
    skillsLabel: 'Ferdigheter',
    notSet: 'Ikke angitt',
    soulDesc: 'Systemledeteksten og personainstruksjonene som er innebygd i denne profilen.',
    soulOptional: 'valgfritt',
    soulPlaceholder: mode => `Systemledeteksten / personaen for denne profilen.
La stå tom for å beholde ${mode}-standarden.`,
    soulPlaceholderCloned: 'klonet',
    soulPlaceholderEmpty: 'tom',
    unsavedChanges: 'Ulagrede endringer',
    loadingSoul: 'Laster inn SOUL.md...',
    emptySoul: 'Tom SOUL.md – begynn å skrive personaen...',
    saving: 'Lagrer...',
    saveSoul: 'Lagre SOUL.md',
    deleteTitle: 'Slette profilen?',
    deleteDescPrefix: 'Dette sletter ',
    deleteDescMid: ' og fjerner ',
    deleteDescSuffix: '-katalogen. Dette kan ikke angres.',
    deleting: 'Sletter...',
    createDesc: 'Profiler er uavhengige OpenAmer-miljøer: separat konfigurasjon, ferdigheter og SOUL.md.',
    nameLabel: 'Navn',
    cloneFrom: 'Klon fra',
    cloneFromNone: 'Ingen (tom)',
    cloneFromDesc: 'Kopierer konfigurasjon, ferdigheter og SOUL.md fra den valgte kildeprofilen.',
    cloneFromDefault: 'Klon fra standard',
    cloneFromDefaultDesc: 'Kopier konfigurasjon, ferdigheter og SOUL.md fra standardprofilen din.',
    invalidName: hint => `Ugyldig navn. ${hint}`,
    nameRequired: 'Navn er påkrevd.',
    creating: 'Oppretter...',
    createAction: 'Opprett profil',
    renameTitle: 'Gi profilen nytt navn',
    renameDescPrefix: 'Omdøping oppdaterer profilkatalogen og eventuelle wrapper-skript i ',
    renameDescSuffix: '.',
    newNameLabel: 'Nytt navn',
    renaming: 'Endrer navn...',
    created: 'Profil opprettet',
    renamed: 'Profil omdøpt',
    deleted: 'Profil slettet',
    setupCopied: 'Oppsettskommando kopiert',
    soulSaved: 'SOUL.md lagret',
    failedLoad: 'Kunne ikke laste profiler',
    failedDelete: 'Kunne ikke slette profil',
    failedCopy: 'Kunne ikke kopiere oppsettskommando',
    failedLoadSoul: 'Kunne ikke laste SOUL.md',
    failedSaveSoul: 'Kunne ikke lagre SOUL.md',
    failedCreate: 'Kunne ikke opprette profil',
    failedRename: 'Kunne ikke endre profilnavn'
  },
  cron: {
    close: 'Lukk cron',
    title: 'Planlagte jobber',
    count: count => `${count} ${count === 1 ? 'jobb' : 'jobber'}`,
    search: 'Søk i cron-jobber...',
    loading: 'Laster inn cron-jobber...',
    states: {
      enabled: 'Aktivert',
      scheduled: 'Planlagt',
      running: 'Kjører',
      paused: 'Pauset',
      disabled: 'Deaktivert',
      error: 'feil',
      completed: 'Fullført'
    },
    deliveryLabels: {
      local: 'Denne datamaskinen',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post'
    },
    scheduleLabels: {
      daily: 'Daglig',
      weekdays: 'Ukedager',
      weekly: 'Ukentlig',
      monthly: 'Månedlig',
      hourly: 'Hver time',
      'every-15-minutes': 'Hvert 15. minutt',
      custom: 'Tilpasset'
    },
    scheduleHints: {
      daily: 'Hver dag kl. 9:00',
      weekdays: 'Mandag til fredag kl. 09:00',
      weekly: 'Hver mandag kl. 09:00',
      monthly: 'Den første dagen i hver måned kl. 09:00',
      hourly: 'På starten av hver time',
      'every-15-minutes': 'Hvert 15. minutt',
      custom: 'Cron-syntaks eller naturlig språk'
    },
    days: {
      '0': 'Søndag',
      '1': 'Mandag',
      '2': 'Tirsdag',
      '3': 'Onsdag',
      '4': 'Torsdag',
      '5': 'Fredag',
      '6': 'Lørdag',
      '7': 'Søndag'
    },
    dayFallback: value => `dag ${value}`,
    everyDayAt: time => `Hver dag kl. ${time}`,
    weekdaysAt: time => `Hverdager kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Hvert ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Månedelig på dag ${dayOfMonth} kl. ${time}`,
    topOfHour: 'På starten av hver time',
    everyHourAt: minute => `Hver time kl. :${minute}`,
    newCron: 'Ny cron',
    emptyDescNew:
      'Planlegg en prompt som kjøres etter et cron-uttrykk. OpenAmer kjører den og leverer resultatene til destinasjonen du velger.',
    emptyDescSearch: 'Prøv et bredere søkeuttrykk.',
    emptyTitleNew: 'Ingen planlagte jobber ennå',
    emptyTitleSearch: 'Ingen treff',
    last: 'Forrige:',
    next: 'Neste:',
    noRuns: 'Ingen kjøringer ennå',
    manage: 'Administrer',
    showRuns: 'Vis kjøringer',
    hideRuns: 'Skjul kjøringer',
    runHistory: 'Kjøringshistorikk',
    actionsFor: title => `Handlinger for ${title}`,
    actionsTitle: 'Handlinger for cron-jobb',
    resume: 'Gjenoppta cron',
    pause: 'Sett cron på pause',
    resumeTitle: 'Gjenoppta',
    pauseTitle: 'Sett på pause',
    triggerNow: 'Utløs nå',
    edit: 'Rediger cron',
    deleteTitle: 'Slette cron-jobb?',
    deleteDescPrefix: 'Dette vil fjerne ',
    deleteDescSuffix: ' permanent. Den vil slutte å utløses umiddelbart.',
    deleting: 'Sletter...',
    resumed: 'Cron gjenopptatt',
    paused: 'Cron pauset',
    triggered: 'Cron utløst',
    deleted: 'Cron slettet',
    created: 'Cron opprettet',
    updated: 'Cron oppdatert',
    failedLoad: 'Kunne ikke laste inn cron-jobber',
    failedUpdate: 'Kunne ikke oppdatere cron-jobb',
    failedTrigger: 'Kunne ikke utløse cron-jobb',
    failedDelete: 'Kunne ikke slette cron-jobb',
    failedSave: 'Kunne ikke lagre cron-jobb',
    editTitle: 'Rediger cron-jobb',
    createTitle: 'Ny cron-jobb',
    editDesc: 'Oppdater tidsplanen, ledeteksten eller leveringsmålet. Endringer gjelder ved neste kjøring.',
    createDesc:
      'Planlegg en ledetekst som kjøres automatisk. Bruk cron-syntaks eller en naturlig formulering som «hvert 15. minutt».',
    nameLabel: 'Navn',
    namePlaceholder: 'Morgenbriefing',
    promptLabel: 'Ledetekst',
    promptPlaceholder: 'Oppsummer de uleste Slack-trådene mine og send meg de 5 viktigste på e-post...',
    frequencyLabel: 'Frekvens',
    deliverLabel: 'Lever til',
    deliverNeedsHomeChannel: 'Sett en hjemmekanal først',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global modell)',
    customScheduleLabel: 'Egendefinert tidsplan',
    customPlaceholder: '0 9 * * * eller hverdager kl. 9',
    customHint: 'Cron-uttrykk, eller fraser som "hver time" eller "hverdager kl. 9".',
    optional: 'Valgfritt',
    promptRequired: 'Instruks er påkrevd.',
    promptScheduleRequired: 'Instruks og tidsplan er påkrevd.',
    scheduleRequired: 'Tidsplan er påkrevd.',
    scriptOnlyEditHint: 'Kun skriptjobb (ingen AI-instruks). Jobb-ID:',
    saveChanges: 'Lagre endringer',
    createAction: 'Opprett cron',
    tabs: {
      jobs: 'Jobber',
      blueprints: 'Maler'
    },
    blueprints: {
      tab: 'Maler',
      startFrom: 'Start fra',
      custom: 'Egendefinert',
      subtitle: 'Ferdiglagde automatiseringer',
      dialogDesc: 'Fyll inn detaljene og planlegg det.',
      scheduleIt: 'Planlegg det',
      scheduling: 'Planlegger...',
      scheduled: 'Mal planlagt',
      loading: 'Laster inn maler...',
      failedLoad: 'Kunne ikke laste inn maler',
      emptyTitle: 'Ingen maler tilgjengelig',
      emptyDesc: 'Ingen automatiseringsmaler er tilgjengelig på denne backend-en.'
    },
    runOk: 'OK',
    runFailed: 'Mislyktes'
  },
  artifacts: {
    search: 'Søk etter artefakter...',
    refresh: 'Oppdater artefakter',
    refreshing: 'Oppdaterer artefakter',
    indexing: 'Indekserer nylige øktartefakter',
    tabAll: 'Alle',
    tabImages: 'Bilder',
    tabFiles: 'Filer',
    tabLinks: 'Lenker',
    noArtifactsTitle: 'Ingen artefakter funnet',
    noArtifactsDesc: 'Genererte bilder og filutdata vises her etter hvert som øktene produserer dem.',
    failedLoad: 'Kunne ikke laste inn artefakter',
    openFailed: 'Åpning mislyktes',
    itemsImage: 'bilder',
    itemsLink: 'lenker',
    itemsFile: 'filer',
    itemsGeneric: 'elementer',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} av ${total}`,
    goToPage: (itemLabel, page) => `Gå til ${itemLabel} side ${page}`,
    colTitleLink: 'Lenketittel',
    colTitleFile: 'Navn',
    colTitleDefault: 'Tittel / navn',
    colLocationLink: 'URL',
    colLocationFile: 'Sti',
    colLocationDefault: 'Plassering',
    colSession: 'Økt',
    kindImage: 'bilde',
    kindFile: 'fil',
    kindLink: 'lenke',
    chat: 'Samtale',
    copyUrl: 'Kopier URL',
    copyPath: 'Kopier sti'
  },
  sidebar: {
    nav: {
      'new-session': 'Ny økt',
      skills: 'Funksjoner',
      messaging: 'Meldinger',
      artifacts: 'Artefakter'
    },
    searchAria: 'Søk i økter',
    searchPlaceholder: 'Søk i økter…',
    clearSearch: 'Tøm søk',
    noMatch: query => `Ingen økter samsvarer med “${query}”.`,
    results: 'Resultater',
    pinned: 'Festet',
    sessions: 'Økter',
    cronJobs: 'Cron-jobber',
    groupAriaGrouped: 'Vis økter som én liste',
    groupAriaUngrouped: 'Grupper økter etter arbeidsområde',
    showProjects: 'Vis prosjekter',
    showSessions: 'Vis økter',
    groupTitleGrouped: 'Opphev gruppering av økter',
    groupTitleUngrouped: 'Grupper etter arbeidsområde',
    allPinned: 'Alt her er festet. Løsne en samtale for å vise den i nylige.',
    shiftClickHint: 'Shift-klikk på en samtale for å feste',
    noWorkspace: 'Ingen arbeidsområde',
    noProject: 'Ingen prosjekt',
    projectEmpty: 'Ingen økter ennå',
    noSessions: 'Ingen økter ennå',
    projects: {
      sectionLabel: 'Prosjekter',
      newButton: 'Nytt prosjekt',
      createTitle: 'Nytt prosjekt',
      createDesc: 'Gi arbeidsområdet et navn og legg til én eller flere mapper.',
      renameTitle: 'Gi prosjektet nytt navn',
      addFolderTitle: 'Legg til mappe',
      namePlaceholder: 'f.eks. Skunkworks',
      foldersLabel: 'Mapper',
      ideaLabel: 'Idé',
      ideaPlaceholder: 'Hva handler dette prosjektet om? (lagres i IDEA.md)',
      ideaGenerate: 'Generer idé',
      ideaGenerating: 'Genererer …',
      ideaShuffle: 'Stokk maler',
      noFolders: 'Ingen mapper lagt til ennå.',
      addFolder: 'Legg til mappe',
      primaryBadge: 'primær',
      removeFolder: 'Fjern',
      create: 'Opprett',
      menu: 'Prosjekthandlinger',
      menuRename: 'Gi nytt navn',
      menuAppearance: 'Utseende',
      noColor: 'Ingen farge',
      menuAddFolder: 'Legg til mappe',
      menuSetActive: 'Sett som aktiv',
      menuDelete: 'Slett',
      reveal: 'Vis i mappe',
      copyPath: 'Kopier bane',
      removeFromSidebar: 'Skjul fra sidefelt',
      createFailed: 'Kunne ikke opprette prosjekt',
      staleBackend:
        'Oppdater OpenAmer-backend for å opprette prosjekter — backenden din er eldre enn denne skrivebordsappen (Innstillinger → Oppdateringer → Backend).',
      deleteConfirm:
        'Dette fjerner det lagrede prosjektet fra OpenAmer. Filer, git-repoer og arbeidstrær forblir urørt.',
      startWork: 'Nytt arbeidstræ',
      newWorktreeTitle: 'Nytt arbeidstræ',
      newWorktreeDesc: 'Gi navn til grenen for dette arbeidstræet.',
      branchPlaceholder: 'f.eks. min-funksjon',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Søk i grener…',
      baseBranchNone: 'Ingen grener funnet',
      startWorkFailed: 'Kunne ikke opprette arbeidstræ',
      convertBranch: 'Konverter en gren …',
      convertBranchTitle: 'Konverter en gren',
      convertBranchDesc: 'Åpne utsjekkede grener, eller opprett et arbeidstre for en ledig gren.',
      convertBranchPlaceholder: 'Søk etter grener…',
      convertBranchInstead: 'Konverter en eksisterende gren',
      branchOpenExisting: 'åpne',
      branchSwitchHome: 'bytt hjem',
      branchCreateWorktree: 'nytt arbeidstre',
      branchesLoading: 'Laster inn grener…',
      noBranches: 'Ingen grener funnet',
      removeWorktree: 'Fjern arbeidstre',
      removeWorktreeFailed: 'Kunne ikke fjerne arbeidstreet (ikke-committede endringer?)',
      removeWorktreeConfirm:
        'Fjern det fra git (sletter arbeidstremappen; grenen beholdes), eller skjul bare banen fra sidepanelet og la arbeidstreet ligge på disken.',
      removeWorktreeDirty:
        'Dette arbeidstreet har ikke-committede endringer. Fjern det med tvang (forkaster disse endringene), eller skjul bare banen og behold det på disken.',
      forceRemove: 'Fjern med tvang',
      enter: label => `Åpne ${label}`,
      reorder: label => `Endre rekkefølge ${label}`,
      toggle: label => `Veksle ${label} økter`,
      back: 'Alle prosjekter'
    },
    newSessionIn: label => `Ny økt i ${label}`,
    showMoreIn: (count, label) => `Vis ${count} mer i ${label}`,
    loading: 'Laster inn…',
    loadMore: 'Last inn flere',
    loadCount: step => `Last inn ${step} flere`,
    row: {
      pin: 'Fest',
      unpin: 'Løsne',
      copyId: 'Kopier ID',
      export: 'Eksporter',
      branchFrom: 'Gren',
      rename: 'Gi nytt navn',
      archive: 'Arkiver',
      newWindow: 'Nytt vindu',
      hideTabBar: 'Skjul fanelinjen',
      openInNewTab: 'Åpne i ny fane',
      openInSplit: 'Åpne i delt visning',
      copyIdFailed: 'Kunne ikke kopiere økt-ID',
      actionsFor: title => `Handlinger for ${title}`,
      sessionActions: 'Økthandlinger',
      sessionRunning: 'Økt kjører',
      needsInput: 'Trenger innspill',
      waitingForAnswer: 'Venter på ditt svar',
      finishedUnread: 'Ferdig — ulest',
      backgroundRunning: 'Bakgrunnsoppgave kjører',
      handoffOrigin: platform => `Overlevert fra ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Navn endret',
      renameFailed: 'Kunne ikke endre navn',
      renameTitle: 'Gi økten nytt navn',
      renameDesc: 'Gi denne samtalen en minneverdig tittel. La feltet stå tomt for å fjerne.',
      untitledPlaceholder: 'Økt uten navn',
      untitledChat: id => `Samtale ${id}`,
      ageNow: 'nå',
      ageDay: 'd',
      ageHour: 't',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Tidligere i dag',
      yesterday: 'I går',
      thisWeek: 'Tidligere denne uken',
      lastWeek: 'Forrige uke',
      thisMonth: 'Tidligere denne måneden'
    }
  },
  composer: {
    message: 'Melding',
    wakingProfile: profile => `Våkner ${profile}…`,
    placeholderStarting: 'Starter OpenAmer...',
    placeholderReconnecting: 'Kobler til OpenAmer på nytt…',
    placeholderFollowUp: 'Send oppfølging',
    newSessionPlaceholders: [
      'Hva bygger vi?',
      'Gi OpenAmer en oppgave',
      'Hva tenker du på?',
      'Beskriv hva du trenger',
      'Hva skal vi ta tak i?',
      'Spør om hva som helst',
      'Start med et mål'
    ],
    followUpPlaceholders: [
      'Send en oppfølging',
      'Legg til mer kontekst',
      'Avgrens forespørselen',
      'Hva nå?',
      'Fortsett',
      'Ta det lenger',
      'Juster eller fortsett'
    ],
    startVoice: 'Start talesamtale',
    queueMessage: 'Legg melding i kø',
    steer: 'Styr pågående kjøring',
    stop: 'Stopp',
    send: 'Send',
    speaking: 'Snakker',
    transcribing: 'Transkriberer',
    thinking: 'Tenker',
    muted: 'Dempet',
    listening: 'Lytter',
    muteMic: 'Demp mikrofon',
    unmuteMic: 'Slå på mikrofon',
    stopListening: 'Stopp lyttingen og send',
    stopShort: 'Stopp',
    endConversation: 'Avslutt stemmesamtale',
    endShort: 'Avslutt',
    stopDictation: 'Stopp diktering',
    transcribingDictation: 'Transkriberer diktering',
    voiceDictation: 'Stemmeinngivelse',
    speakReplies: 'Les svarene høyt',
    stopSpeakingReplies: 'Stopp å lese svarene høyt',
    lookupLoading: 'Slår opp …',
    lookupNoMatches: 'Ingen treff.',
    lookupTry: 'Prøv',
    lookupOr: 'eller',
    commonCommands: 'Vanlige kommandoer',
    hotkeys: 'Hurtigtaster',
    helpFooter: 'åpner hele panelet · backspace lukker',
    commandDescs: {
      '/help': 'full liste over kommandoer + hurtigtaster',
      '/clear': 'start en ny økt',
      '/resume': 'gjenoppta en tidligere økt',
      '/details': 'styr detaljnivået på transkripsjonen',
      '/copy': 'kopier utvalg eller siste melding fra assistenten',
      '/quit': 'avslutt openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referanse til filer, mapper, url-er, git',
      'composer.slash': 'palett med skråstrekommandoer',
      'composer.help': 'denne hurtighjelpen (slett for å lukke)',
      'composer.sendNewline': 'send · Shift+Enter for ny linje',
      'composer.sendQueued': 'send neste runde i køen',
      'keybinds.openPanel': 'alle hurtigtaster',
      'composer.cancel': 'lukk popover · avbryt kjøring',
      'composer.history': 'veksle popover / historikk'
    },
    attachUrlTitle: 'Legg ved en URL',
    attachUrlDesc: 'OpenAmer henter siden og tar den med som kontekst for denne runden.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ta med hele URL-en, f.eks. ',
    attach: 'Legg ved',
    queued: count => `${count} I kø`,
    queuedPaused: count => `${count} I kø — pauset`,
    attachmentOnly: 'Runde med bare vedlegg',
    emptyTurn: 'Tom runde',
    attachments: count => `${count} ${count === 1 ? 'vedlegg' : 'vedlegg'}`,
    editingInComposer: 'Redigerer i skrivefeltet',
    editingQueuedInComposer: 'Redigerer ventende tur i skrivefeltet',
    queueEdit: 'Rediger',
    queueSendNext: 'Neste',
    queueSend: 'Send',
    queueDelete: 'Slett',
    queueResume: 'Fortsett',
    queueResumeTip: 'Stanset av Stopp — fortsett å sende de ventende turene',
    queueStuckTitle: 'Ventende melding ble ikke sendt',
    queueStuckBody: 'En ventende tur feilet gjentatte ganger. Den ligger fortsatt i køen — prøv å sende den igjen.',
    previewUnavailable: 'Forhåndsvisning utilgjengelig',
    previewLabel: label => `Forhåndsvis ${label}`,
    couldNotPreview: label => `Kunne ikke forhåndsvise ${label}`,
    removeAttachment: label => `Fjern ${label}`,
    dictating: 'Dikterer',
    preparingAudio: 'Forbereder lyd',
    speakingResponse: 'Leser opp svaret',
    readingAloud: 'Leser høyt',
    themeSuggestions: 'Forslag til skrivebordstemaer',
    noMatchingThemes: 'Ingen samsvarende temaer.',
    themeTryPre: 'Prøv ',
    themeTryPost: '.',
    attachLabel: 'Legg ved',
    files: 'Filer…',
    folder: 'Mappe…',
    images: 'Bilder…',
    pasteImage: 'Lim inn bilde',
    url: 'URL…',
    promptSnippets: 'Ledetekstutdrag…',
    tipPre: 'Tips: skriv ',
    tipPost: ' for å referere til filer direkte i teksten.',
    snippetsTitle: 'Ledetekstutdrag',
    snippetsDesc: 'Velg en startledetekst du kan sette inn i skrivefeltet.',
    dropFiles: 'Slipp filer for å legge ved',
    dropSession: 'Slipp for å koble denne samtalen',
    snippets: {
      codeReview: {
        label: 'Kodegjennomgang',
        description: 'Gå gjennom den gjeldende endringen for regresjoner, tapte kanttilfeller og manglende tester.',
        text: 'Se gjennom dette for feil, regresjoner og manglende tester.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skisser en tilnærming før du rører koden, slik at diffen holder seg fokusert.',
        text: 'Lag en kort implementeringsplan før du endrer kode.'
      },
      explainThis: {
        label: 'Forklar dette',
        description: 'Gå gjennom hvordan den valgte koden fungerer, og lenk til nøkkelfilene.',
        text: 'Forklar hvordan dette fungerer, og pek meg til nøkkelfilene.'
      }
    },
    promptLab: {
      title: 'Promptlab',
      description: 'Søk, bla etter tema eller lagre egne ledetekster.',
      searchPlaceholder: 'Finn ledetekster',
      saved: 'Lagrede ledetekster',
      savedEmpty: 'Ingen lagrede ledetekster ennå',
      topicsTitle: 'Temaer',
      showLess: 'Vis mindre',
      showMore: 'Vis mer',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Min',
      empty: 'Ingen ledetekster samsvarer',
      emptyHint: 'Velg et annet tema eller tøm søket.',
      newPrompt: 'Ny ledetekst',
      newPromptTitle: 'Tittel',
      newPromptBody: 'Ledetekst med [plassholdere]',
      savePrompt: 'Lagre ledetekst',
      cancelPrompt: 'Avbryt',
      bookmark: 'Bokmerk ledetekst',
      unsavePrompt: 'Fjern bokmerke',
      removePrompt: 'Slett ledetekst',
      suggestedByCore: 'Foreslått av OpenAmer',
      createdByYou: 'Opprettet av deg',
      insertHint: 'på en ledetekst setter den inn i skrivefeltet',
      topics: {
        analyze: 'Analyser',
        ask: 'Spør',
        assist: 'Assister',
        followUp: 'Oppfølging',
        code: 'Kode',
        create: 'Opprett',
        edit: 'Rediger',
        learn: 'Lær',
        optimize: 'Optimaliser',
        personalize: 'Tilpass',
        prepare: 'Forbered',
        troubleshoot: 'Feilsøk'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Sammenlign AI-assistert analyse med manuell analyse for [formål]: styrker, blindsoner og hvilken metode som vinner i hvilket tilfelle.',
          title: 'Sammenlign AI med manuell analyse'
        },
        'compare-options': {
          body: 'List opp fordeler og ulemper ved [Alternativ A] og [Alternativ B] for [prosjekt] etter samme kriterier, og anbefal deretter én med begrunnelse.',
          title: 'Vei alternativ A og B'
        },
        'compare-history': {
          body: 'Sammenlign hvordan [prosjekter eller tilnærminger] presterte over [tidsperiode], og trekk ut lærdommene som fortsatt gjelder.',
          title: 'Sammenlign tidligere resultater'
        },
        'summarize-differences': {
          body: 'Oppsummer hovedforskjellene mellom [verktøy 1] og [verktøy 2] for [brukstilfelle] i en tabell: funksjonalitet, kostnad, innsats, risiko.',
          title: 'Oppsummer verktøyforskjeller'
        },
        'root-cause': {
          body: 'Analyser [symptom] og skill rotårsak fra bieffekt. For hver hypotese, angi kontrollen som vil falsifisere den.',
          title: 'Skill årsak fra symptom'
        },
        'measure-claim': {
          body: 'Påstanden min er [påstand]. Definer den eksakte målingen som vil bevise eller motbevise den, kjør den deretter og rapporter tallet.',
          title: 'Gjør en påstand om til en måling'
        },
        'clarify-scope': {
          body: 'Før du implementerer [oppgave], still meg de fem spørsmålene der svarene ville endre designet mest.',
          title: 'Avklar før du bygger'
        },
        'challenge-assumptions': {
          body: 'List opp alle antakelser denne planen gjør om [area]. Merk hvilke som er verifisert og hvilke som er gjetninger.',
          title: 'Avdekk skjulte antakelser'
        },
        'whats-missing': {
          body: 'Hva mangler her for å kunne kalle [goal] ferdig? Nevn mangler i bevis, tester, dokumentasjon og feilhåndtering hver for seg.',
          title: 'Hva mangler fortsatt'
        },
        'decision-record': {
          body: 'Skriv en kort beslutningslogg for [decision]: kontekst, vurderte alternativer, valg, konsekvenser og hva som ville snu det.',
          title: 'Skriv en beslutningslogg'
        },
        'second-opinion': {
          body: 'Opptre som en skeptisk gjennomgang av [plan or code]. Hvor vil du vedde på at det ryker først, og hva er det billigste vernet mot det?',
          title: 'Få en andremening'
        },
        'plan-my-day': {
          body: 'Sorter det åpne arbeidet i dette prosjektet etter effekt og velg de tre tingene jeg bør gjøre i dag, med begrunnelse for hver.',
          title: 'Planlegg dagen min'
        },
        'summarize-thread': {
          body: 'Oppsummer denne samtalen: beslutninger tatt, åpne spørsmål og hva som skjer videre. Hold det under 150 ord.',
          title: 'Oppsummer denne tråden'
        },
        'draft-reply': {
          body: 'Lag et utkast til svar på [message] i min stil: kort, saklig, uten fyllstoff. Nevn den ene tingen jeg fortsatt trenger fra dem.',
          title: 'Lag svarutkast'
        },
        checklist: {
          body: 'Gjør [goal] om til en ordnet sjekkliste med et verifiseringstrinn per punkt, slik at ingenting kan merkes ferdig uten bevis.',
          title: 'Gjør dette om til en sjekkliste'
        },
        'meeting-notes': {
          body: 'Gjør disse notatene om til handlingselementer med eier og neste steg, og list deretter opp hva som fortsatt er uavklart.',
          title: 'Notater til handlinger'
        },
        'resume-work': {
          body: 'Les den nåværende tilstanden til dette prosjektet og fortell meg nøyaktig hvor vi stoppet, hva som er verifisert, og det ene neste steget.',
          title: 'Fortsett der vi stoppet'
        },
        'find-open-todos': {
          body: 'Søk gjennom dette prosjektet etter TODO, FIXME og halvferdige kodebaner, og ranger dem etter risiko hvis de blir liggende.',
          title: 'Finn åpne ender'
        },
        'recap-session': {
          body: 'Oppsummer forrige økt om [topic]: hva som endret seg på disk, hva som bare ble påstått, og hva som fortsatt trenger bevis.',
          title: 'Oppsummer forrige økt'
        },
        'catch-up-changes': {
          body: 'Vis meg hva som er endret i dette repoet siden [date or commit], og skill atferdsendringer fra refaktoreringer og formatering.',
          title: 'Få oversikt over endringer'
        },
        'restore-context': {
          body: 'Gjenoppbygg konteksten min for [task] fra repoet og notatene: hva den gjør, hvordan den testes, og hvor den vanligvis feiler.',
          title: 'Gjenopprett konteksten min'
        },
        'code-review': {
          body: 'Gjennomgå den gjeldende endringen for regresjoner, tapte kanttilfeller og manglende tester. Rapporter funn etter alvorlighetsgrad, med fil og linje.',
          title: 'Kodegjennomgang'
        },
        'implementation-plan': {
          body: 'Skriv en kort implementeringsplan før du rører koden: filer, rekkefølge på endringer, risikoer og hvordan hvert steg verifiseres.',
          title: 'Implementeringsplan'
        },
        'explain-this': {
          body: 'Forklar hvordan dette fungerer og vis meg nøkkelfilene: inngangspunkt, dataflyt og den ikke-åpenbare delen.',
          title: 'Forklar denne koden'
        },
        'write-tests': {
          body: 'Skriv testene denne endringen mangler, inkludert én som feiler før rettelsen. Kjør dem og vis utdataene.',
          title: 'Skriv de manglende testene'
        },
        'find-bug': {
          body: 'Finn ut hvorfor [symptom] skjer. Still én hypotese om gangen, bevis eller avvis den med en måling, og først deretter endre koden.',
          title: 'Finn feilen'
        },
        'tighten-diff': {
          body: 'Reduser denne endringen til den minste diffen som løser problemet. List opp hva du ville utelate og hvorfor.',
          title: 'Hold diffen liten'
        },
        'scaffold-feature': {
          body: 'Sett opp skjelettet for [feature] ende til ende: datamodell, inngangspunkt, tester og dokumentasjon. Navngi hver fil du oppretter.',
          title: 'Sett opp skjelett for en funksjon'
        },
        'write-readme': {
          body: 'Skriv en README for dette prosjektet: hva det gjør, hvordan det kjøres, hvordan du verifiserer at det fungerer, og de kjente begrensningene.',
          title: 'Skriv README-en'
        },
        'api-endpoint': {
          body: 'Legg til et endepunkt for [resource]: rute, validering, feiltilfeller og en test per tilfelle. Følg de eksisterende mønstrene.',
          title: 'Legg til et endepunkt'
        },
        'ui-component': {
          body: 'Bygg [component] med de eksisterende primitivene: tilstander for innlasting, tom, feil og full, pluss tastaturtilgang.',
          title: 'Bygg en UI-komponent'
        },
        'sample-data': {
          body: 'Generer realistiske eksempeldata for [entity]: 20 rader som avdekker kanttilfellene UI-en må tåle.',
          title: 'Generer eksempeldata'
        },
        'rename-across': {
          body: 'Endre [old name] til [new name] overalt det brukes, inkludert tester, dokumentasjon og konfigurasjon. Vis listen før redigering.',
          title: 'Endre i koden'
        },
        'extract-function': {
          body: 'Uttrek [blokk] til en navngitt funksjon med en test. Behold identisk oppførsel og forklar hvorfor navnet er riktig.',
          title: 'Uttrek en funksjon'
        },
        'migrate-api': {
          body: 'Migrer [kallsted] til [ny API]. Oppgi alle oppførselsskjeller og abdekke hver med en test.',
          title: 'Migrer til ny API'
        },
        'update-deps': {
          body: 'Oppdater [avhengighet] til nyeste kompatible versjon, kjør sjekkene, og rapportér hva gikk galt med diffen som rettet det.',
          title: 'Oppdater avhengigheter'
        },
        'format-pass': {
          body: 'Kjør formatteren på [sti] som en egen commit slik neste faktiske endring er lesbar. Bevis at diffen kun handler om formatering.',
          title: 'Kun formatering'
        },
        'tour-codebase': {
          body: 'Gi meg en lesetur av denne koden: de fem filene som forklart størst av den, i riktig rekkefølge, med én setning hver.',
          title: 'Tur i koden'
        },
        'teach-concept': {
          body: 'Lær meg [begrepp] ut fra det du allerede vet om [relatert ting], med et arbeidet eksempel og en felle.',
          title: 'Lær begrepet'
        },
        'trace-dataflow': {
          body: 'Trekke [verdi] fra hvor den inn i systemet kommer til hvor den lagres og presenteres. Navngiv hvert hopp ved fil og funksjon.',
          title: 'Trekke datatilbakegang'
        },
        'quiz-me': {
          body: 'Quiz meg på [emne] med fem spørsmål som blir vanskeligere, og forklar de jeg mislykkes med.',
          title: 'Quiz meg'
        },
        'reading-list': {
          body: 'Gi meg en kort leseliste på [emne]: primære kilder først, for hver hva den svarer på og hva den ikke gjør.',
          title: 'Utarbeide en leseliste'
        },
        'profile-hotpath': {
          body: 'Profil [sti eller funksjon] og navngiv de tre største kostnadene med tall. Endre ingenting før målingen gjøres om.',
          title: 'Profil den varme stien'
        },
        'reduce-tokens': {
          body: 'Reduser token-kostnaden for [prompt eller forespørsel] med halvparten uten å tape de deler som endrer svaret. Vis før og etter.',
          title: 'Reduser token-kostnad'
        },
        'cache-plan': {
          body: 'Design cache for [kall]: nøkkel, utgylding, risiko for stivnelse og testen som beviser at en stivnende les ikke kan skje.',
          title: 'Legg til hurtigbuffer'
        },
        'query-tuning': {
          body: 'Gjør [query] raskere og vis planen før og etter. Hvis planen ikke endres, si det og stopp.',
          title: 'Juster spørringen'
        },
        'bundle-size': {
          body: 'Forklar hva som gjorde at [bundle] vokste med [size], og fjern det uten å endre oppførselen. Bevis størrelsesforskjellen.',
          title: 'Krymp pakken'
        },
        'set-tone': {
          body: 'Svar i [tone, f.eks. direkte og kort] fra nå av. Hold kode og commits på engelsk.',
          title: 'Sett tonen'
        },
        'set-format': {
          body: 'Svar med resultatet først, deretter maks tre støttelinjer. Ingen innledning, ingen oppsummering til slutt.',
          title: 'Angi svarformatet'
        },
        'define-boundaries': {
          body: 'Husk disse reglene for dette prosjektet: gjør alltid [do this], aldri [do that]. Bruk dem uten å spørre igjen.',
          title: 'Definer hva som skal og ikke skal gjøres'
        },
        'remember-context': {
          body: 'Lagre dette som varig kontekst: [fact]. Bruk det i fremtidige økter uten å spørre.',
          title: 'Husk denne konteksten'
        },
        'explain-my-style': {
          body: 'Les mine siste meldinger og beskriv arbeidsstilen min i fem punkter, og si deretter hva du bør endre for å tilpasse deg den.',
          title: 'Les arbeidsstilen min'
        },
        'release-checklist': {
          body: 'Skriv utsjekkingslisten for [version]: hva som verifiseres, hva som sendes ut, hva som kunngjøres, og når rollback utløses.',
          title: 'Utsjekkingsliste for utgivelse'
        },
        'migration-plan': {
          body: 'Skriv migreringsplanen for [change]: rekkefølgen på trinnene, hva som trygt kan kjøres to ganger, og hvordan hvert trinn verifiseres.',
          title: 'Migreringsplan'
        },
        'test-plan': {
          body: 'Skriv testplanen for [feature]: casene som betyr noe, én test for hver, og hvilken du ville skrevet først.',
          title: 'Testplan'
        },
        'risk-register': {
          body: 'List opp risikoene ved [plan] med sannsynlighet, konsekvens og det billigste tidlige signalet for hver.',
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'Skriv rollback-planen for [change]: nøyaktige trinn tilbake, hvilke data som må bevares, og hvordan du beviser at rollbacken fungerte.',
          title: 'Rollback-plan'
        },
        'debug-repro': {
          body: 'Lag den minste reproduksjonen av [bug] og vis at den feiler. Ingen retting før reproduksjonen er pålitelig.',
          title: 'Lag en reproduksjon'
        },
        'read-stacktrace': {
          body: 'Les dette stacksporet, navngi den første rammen som tilhører oss, og si hvilken tilstand koden var i på det punktet.',
          title: 'Les stacksporet'
        },
        'flaky-test': {
          body: 'Finn ut hvorfor [test] er ustabil: er det timing, delt tilstand eller miljøet? Rapporter bevisene, og rett deretter årsaken.',
          title: 'Tem en ustabil test'
        },
        'env-diff': {
          body: 'Sammenlign miljøet der [thing] fungerer med der det feiler: versjoner, stier, miljøvariabler, tillatelser.',
          title: 'Sammenlign miljøer'
        },
        'recover-state': {
          body: 'Denne tilstanden er ødelagt: [symptom]. Finn ut hva som fortsatt er intakt, ta sikkerhetskopi, og reparer deretter med ett verifiserbart steg om gangen.',
          title: 'Gjenopprett en ødelagt tilstand'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenter',
    background: count => `${count} Bakgrunn`,
    subagents: count => `${count} ${count === 1 ? 'Underagent' : 'Underagenter'}`,
    todos: (done, total) => `Oppgaver ${done}/${total}`,
    running: 'Kjører',
    stop: 'Stopp',
    dismiss: 'Avvis',
    exit: code => `avslutt ${code}`,
    coding: {
      title: 'Arbeidstre',
      noBranch: 'Ingen gren',
      detached: 'frikoblet',
      clean: 'Ren',
      changed: count => `${count} endret`,
      ahead: count => `${count} foran`,
      behind: count => `${count} bak`,
      review: 'Gjennomgå',
      close: 'Lukk',
      openChanges: 'Åpne endringer',
      openFile: 'Åpne fil',
      stage: 'Legg til',
      unstage: 'Fjern',
      stageAll: 'Legg til alle',
      viewAsTree: 'Vis som tre',
      viewAsList: 'Vis som liste',
      revert: 'Tilbakestill',
      revertAll: 'Tilbakestill alle',
      revertConfirm:
        'Forkaste endringene i denne filen og gjenopprette den til den siste commiten? Dette kan ikke angres.',
      revertAllConfirm: 'Forkaste alle endringer og gjenopprette filene til den siste commiten? Dette kan ikke angres.',
      staged: 'Lagt til',
      noChanges: 'Ingen endringer',
      notRepo: 'Ikke et git-repositorium',
      noDiff: 'Ingen diff å vise',
      scopeUncommitted: 'Ikke committet',
      scopeBranch: 'Gren',
      scopeLastTurn: 'Forrige runde',
      commit: 'Utfør commit',
      commitAndPush: 'Utfør commit og push',
      commitPlaceholder: 'Melding (⌘↵ for å committe)',
      generateCommitMessage: 'Generer commit-melding',
      stopGenerating: 'Stopp generering',
      createPr: 'Opprett PR',
      openPr: 'Åpne PR',
      ghMissing: 'Installer GitHub CLI (gh) og logg inn for å åpne PR-er',
      agentShip: 'Be OpenAmer om å åpne PR',
      agentShipPrompt:
        'Gå gjennom de gjeldende endringene, committ dem med en tydelig conventional-commit-melding, push grenen og åpne en pull request.',
      newBranch: 'Ny gren',
      branchOffFrom: base => `Ny gren fra ${base}`,
      switchTo: branch => `Bytt til ${branch}`,
      switchFailed: branch => `Kunne ikke bytte til ${branch}`,
      worktrees: 'Arbeidstrær'
    }
  },
  updates: {
    stages: {
      idle: 'Forbereder…',
      prepare: 'Forbereder…',
      fetch: 'Laster ned…',
      pull: 'Nesten ferdig…',
      pydeps: 'Fullfører…',
      update: 'Oppdaterer OpenAmer…',
      rebuild: 'Bygger skrivebordsappen på nytt…',
      restart: 'Restarter OpenAmer…',
      done: 'Oppdatering fullført',
      manual: 'Oppdater fra terminalen',
      guiSkew: 'Oppdater skrivebordsappen',
      error: 'Oppdatering pauset'
    },
    checking: 'Ser etter oppdateringer…',
    checkFailedTitle: 'Kunne ikke se etter oppdateringer',
    tryAgain: 'Prøv igjen',
    notAvailableTitle: 'Oppdatering ikke tilgjengelig',
    unsupportedMessage: 'Denne versjonen av OpenAmer kan ikke oppdatere seg fra inni appen.',
    connectionRetry: 'Kontroller tilkoblingen og prøv igjen.',
    latestBody: 'Du bruker den nyeste versjonen.',
    latestBodyBackend: 'Backenden kjører den nyeste versjonen.',
    allSetTitle: 'Alt er klart',
    availableTitle: 'Ny oppdatering tilgjengelig',
    availableBody: 'En ny versjon av OpenAmer er klar til å installere.',
    availableTitleBackend: 'Backendoppdatering tilgjengelig',
    availableBodyBackend: 'En nyere versjon av den tilkoblede OpenAmer-backenden er klar til å installere.',
    availableBodyNoChangelog:
      'En nyere versjon er klar. Utgivelsesnotater er ikke tilgjengelige for denne installasjonstypen.',
    updateNow: 'Oppdater nå',
    maybeLater: 'Kanskje senere',
    moreChanges: count => `+ ${count} flere ${count === 1 ? 'endring' : 'endringer'} inkludert.`,
    manualTitle: 'Oppdater fra terminalen',
    manualBody:
      'Du installerte OpenAmer fra kommandolinjen, så oppdateringer kjøres der også. Lim inn dette i terminalen:',
    manualPickedUp: 'OpenAmer henter den nye versjonen neste gang du starter appen.',
    guiSkewTitle: 'Oppdater skrivebordsappen',
    guiSkewBody:
      'Backenden ble oppdatert, men denne skrivebordsapp-pakken ble ikke endret. Oppdater eller installer OpenAmer skrivebordsappen på nytt (AppImage / .deb / .rpm) for å matche.',
    copy: 'Kopier',
    copied: 'Kopiert',
    done: 'Ferdig',
    applyingBody:
      'OpenAmer-oppdatereren tar over i sitt eget vindu og åpner OpenAmer automatisk når den er ferdig. Ikke åpne OpenAmer selv mens oppdateringen pågår.',
    applyingBodyBackend:
      'Den eksterne backenden utfører oppdateringen og starter på nytt. OpenAmer kobler til automatisk når den er tilbake.',
    applyingClose: 'Dette vinduet lukkes mens oppdateringen pågår, og OpenAmer åpnes på nytt automatisk.',
    errorTitle: 'Oppdateringen ble ikke fullført',
    errorBody: 'Ingen grunn til bekymring — ingenting gikk tapt. Du kan prøve igjen nå.',
    notNow: 'Ikke nå',
    applyStatus: {
      preparing: 'Oppdaterer backend…',
      pulling: 'Backend oppdateres…',
      restarting: 'Backend starter på nytt for å laste oppdateringen…',
      notAvailable: 'Oppdatering ikke tilgjengelig for denne backend-en.',
      failed: 'Backend-oppdatering mislyktes.',
      noReturn: 'Backend kom ikke tilbake på nett. Oppdateringen er kanskje ikke fullført — sjekk backend-verten.'
    },
    appErrors: {
      updateLocked:
        'Oppdatering avbrutt: et annet OpenAmer-vindu eller en terminal som kjører openamer holder denne installasjonen åpen. Lukk det og prøv igjen.',
      updateFailed:
        'Oppdateringen ble ikke fullført. Ingen grunn til bekymring — ingenting gikk tapt. Du kan prøve igjen nå.'
    }
  },
  install: {
    stageStates: {
      pending: 'Venter',
      running: 'Installerer',
      succeeded: 'Fullført',
      skipped: 'Hoppet over',
      failed: 'Mislyktes'
    },
    oneTimeTitle: 'OpenAmer må installeres én gang',
    unsupportedDesc: platform =>
      `Automatisk installasjon ved første oppstart er ikke tilgjengelig på ${platform} ennå. Åpne terminalen og kjør kommandoen nedenfor, og start deretter dette programmet på nytt. Ved senere oppstarter hoppes dette trinnet over.`,
    installCommand: 'Installasjonskommando',
    copyCommand: 'Kopier kommando',
    viewDocs: 'Vis installasjonsdokumentasjon',
    installTo: 'Installeres til',
    retryAfterRun: 'Jeg har kjørt den -- prøv igjen',
    setupChoiceTitle: 'Sett opp OpenAmer Desktop',
    setupChoiceDesc:
      'Koble dette programmet til en OpenAmer-gateway du allerede kjører, eller installer OpenAmer lokalt på denne datamaskinen.',
    connectExistingTitle: 'Koble til eksisterende OpenAmer',
    connectExistingShort: 'Koble til eksisterende',
    connectExistingDesc:
      'Bruk en ekstern backend med et sesjonstoken eller innlogging i nettleseren. Ingen lokal installasjon starter.',
    installLocalTitle: 'Installer OpenAmer lokalt',
    installLocalDesc: 'Last ned OpenAmer, opprett Python-miljøet, og kjør backend på denne datamaskinen.',
    localStartUnavailable: 'Lokal installasjon kunne ikke starte. Start OpenAmer Desktop på nytt og prøv igjen.',
    remoteSetupTitle: 'Koble til eksisterende OpenAmer',
    remoteSetupDesc:
      'Skriv inn URL-en til gatewayen. OpenAmer Desktop oppdager om den trenger et token eller pålogging i nettleser.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Bruk basis-URL-en for OpenAmer-gatewayen, med https:// når den er ekstern.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Oppdager gateway-autentisering...',
    probeError: 'Kunne ikke nå den OpenAmer-gatewayen.',
    identityProvider: 'identitetsleverandøren din',
    authTitle: 'Autentisering',
    authNeedsOauth: provider => `Logg inn med ${provider} før du tester denne gatewayen.`,
    authSignedIn: 'Innlogging i nettleser fullført.',
    connected: 'Tilkoblet',
    signIn: 'Logg inn',
    signInWith: provider => `Logg inn med ${provider}`,
    enterUrlFirst: 'Skriv inn en gateway-URL først.',
    signInIncomplete: 'Innloggingsvinduet ble lukket før autentiseringen var fullført.',
    tokenTitle: 'Sesjonstoken',
    tokenDesc: 'Lim inn sesjonstokenet fra .env-filen til den eksterne gatewayen.',
    pasteSessionToken: 'Lim inn sesjonstoken',
    incompleteSignInTest: 'Logg inn før du tester denne OAuth-beskyttede gatewayen.',
    incompleteTokenTest: 'Skriv inn et sesjonstoken før du tester denne gatewayen.',
    testConnection: 'Test tilkobling',
    testSucceeded: (baseUrl, version) => `Koblet til ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Bruk og koble til på nytt',
    backToSetup: 'Tilbake',
    failedTitle: 'Installasjonen mislyktes',
    settingUpTitle: 'Setter opp OpenAmer-agent',
    finishingTitle: 'Fullfører',
    failedDesc:
      'Ett av installasjonstrinnene mislyktes. I Windows kan dette skje hvis en annen OpenAmer CLI- eller skrivebordsinstans kjører. Stopp alle kjørende OpenAmer-instanser, og prøv på nytt. Se detaljene nedenfor eller skrivebordsloggen for hele utskriften.',
    activeDesc:
      'Dette er en engangsoppsett. OpenAmer-installatøren laster ned avhengigheter og konfigurerer maskinen din. Etterfølgende oppstarter vil hoppe over dette trinnet.',
    progress: (completed, total) => `${completed} av ${total} trinn fullført`,
    currentStage: stage => ` -- nå: ${stage}`,
    fetchingManifest: 'Henter installasjonsmanifest...',
    error: 'Feil',
    hideOutput: 'Skjul installasjonsutdata',
    showOutput: 'Vis installasjonsutdata',
    lines: count => `${count} ${count === 1 ? 'linje' : 'linjer'}`,
    noOutput: 'Ingen utdata ennå.',
    cancelling: 'Avbryter...',
    cancelInstall: 'Avbryt installasjon',
    transcriptSaved: 'Full transkripsjon lagret til',
    copiedOutput: 'Kopiert!',
    copyOutput: 'Kopier utdata',
    reloadRetry: 'Last inn på nytt og prøv igjen'
  },
  onboarding: {
    headerTitle: 'La oss sette opp OpenAmer Agent for deg',
    headerDesc: 'Koble til en modellleverandør for å starte chatting. De fleste alternativer krever ett klikk.',
    preparingInstall: 'OpenAmer fullfører installasjonen. Dette tar vanligvis under et minutt første gang.',
    starting: 'Starter OpenAmer…',
    lookingUpProviders: 'Ser etter leverandører...',
    collapse: 'Skjul',
    otherProviders: 'Andre leverandører',
    haveApiKey: 'Jeg har en API-nøkkel',
    chooseLater: 'Jeg velger en leverandør senere',
    recommended: 'Anbefalt',
    connected: 'Tilkoblet',
    featuredPitch: 'Ett abonnement, 300+ toppmodeller — den anbefalte måten å kjøre OpenAmer på',
    fireworksPitch: 'Direkte modell-API — toppmodeller driftet av Fireworks',
    openRouterPitch: 'Én nøkkel, hundrevis av modeller — et solid standardvalg',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte modell-API',
        description: 'Direkte tilgang til modeller driftet av Fireworks AI.'
      },
      openrouter: {
        short: 'én nøkkel, mange modeller',
        description: 'Har hundrevis av modeller bak én enkelt nøkkel. Et godt standardvalg for nye installasjoner.'
      },
      openai: {
        short: 'GPT-klassemodeller',
        description: 'Direkte tilgang til OpenAI-modeller.'
      },
      gemini: {
        short: 'Gemini-modeller',
        description: 'Direkte tilgang til Google Gemini-modeller.'
      },
      xai: {
        short: 'Grok-modeller',
        description: 'Direkte tilgang til xAI Grok-modeller.'
      },
      local: {
        short: 'selvhostet',
        description:
          'Pek OpenAmer mot et lokalt eller selvhostet OpenAI-kompatibelt endepunkt (vLLM, llama.cpp, Ollama, osv.).'
      }
    },
    backToSignIn: 'Tilbake til pålogging',
    getKey: 'Hent nøkkel',
    replaceCurrent: 'Erstatt gjeldende verdi',
    pasteApiKey: 'Lim inn API-nøkkel',
    localApiKeyPlaceholder: 'API-nøkkel (valgfritt — kun hvis endepunktet ditt krever det)',
    couldNotSave: 'Kunne ikke lagre påloggingsinformasjon.',
    connecting: 'Kobler til',
    update: 'Oppdater',
    flowSubtitles: {
      pkce: 'Åpner nettleseren for pålogging, og fortsetter deretter her',
      device_code: 'Åpner en verifiseringsside i nettleseren — OpenAmer kobler til automatisk',
      external: 'Logg inn én gang i terminalen, og kom tilbake til chatten'
    },
    startingSignIn: provider => `Starter pålogging for ${provider}...`,
    verifyingCode: provider => `Verifiserer koden din med ${provider}...`,
    connectedProvider: provider => `${provider} tilkoblet`,
    connectedPicking: provider => `${provider} tilkoblet. Velger en standardmodell...`,
    signInFailed: 'Pålogging mislyktes. Prøv igjen.',
    pickDifferentProvider: 'Velg en annen leverandør',
    signInWith: provider => `Logg inn med ${provider}`,
    openedBrowser: provider => `Vi åpnet ${provider} i nettleseren din.`,
    authorizeThere: 'Autoriser OpenAmer der.',
    copyAuthCode: 'Kopier autorisasjonskoden og lim den inn nedenfor.',
    pasteAuthCode: 'Lim inn autorisasjonskode',
    reopenAuthPage: 'Åpne autorisasjonssiden på nytt',
    autoBrowser: provider =>
      `Vi åpnet ${provider} i nettleseren din. Autoriser OpenAmer der, så kobles du til automatisk – ingenting å kopiere eller lime inn.`,
    reopenSignInPage: 'Åpne påloggingssiden på nytt',
    waitingAuthorize: 'Venter på at du autoriserer...',
    externalPending: provider =>
      `${provider} logger inn via sin egen CLI. Kjør denne kommandoen i en terminal, og kom tilbake og velg «Jeg har logget inn»:`,
    signedIn: 'Jeg har logget inn',
    deviceCodeOpened: provider => `Vi åpnet ${provider} i nettleseren din. Skriv inn denne koden der:`,
    reopenVerification: 'Åpne bekreftelsessiden på nytt',
    copy: 'Kopier',
    defaultModel: 'Standardmodell',
    freeTier: 'Gratisnivå',
    pro: 'Proff',
    free: 'Gratis',
    price: (input, output) => `${input} inn / ${output} ut per Mtok`,
    change: 'Endre',
    startChatting: 'Start',
    docs: provider => `${provider}-dokumentasjon`
  },
  modelPicker: {
    title: 'Bytt modell',
    current: 'nåværende:',
    unknown: '(ukjent)',
    search: 'Filtrer leverandører og modeller...',
    noModels: 'Fant ingen modeller.',
    addProvider: 'Legg til leverandør',
    loadFailed: 'Kunne ikke laste inn modeller',
    noAuthenticatedProviders: 'Ingen autentiserte leverandører.',
    pro: 'Proff',
    proNeedsSubscription: 'Pro-modeller krever et betalt OpenAmer-abonnement.',
    free: 'Gratis',
    freeTier: 'Gratisnivå',
    priceTitle: 'Inngangs- / utgangspris per million tokens',
    wasPrice: 'var'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Søk etter modeller',
    noAuthenticatedProviders: 'Ingen autentiserte leverandører.',
    addProvider: 'Legg til leverandør…'
  },
  shell: {
    windowControls: 'Vinduskontroller',
    paneControls: 'Panelkontroller',
    appControls: 'Appkontroller',
    modelMenu: {
      search: 'Søk etter modeller',
      noModels: 'Ingen modeller funnet',
      editModels: 'Rediger modeller…',
      refreshModels: 'Oppdater modeller',
      fast: 'Rask'
    },
    modelOptions: {
      noOptions: 'Ingen alternativer for denne modellen',
      options: 'Alternativer',
      thinking: 'Tenkning',
      fast: 'Rask',
      effort: 'Innsats',
      minimal: 'Minimal',
      low: 'Lav',
      medium: 'Middels',
      high: 'Høy',
      xhigh: 'Ekstra høy',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Oppdatering av modellvalg mislyktes',
      fastFailed: 'Oppdatering av hurtigmodus mislyktes'
    },
    gatewayMenu: {
      gateway: 'Portner',
      connected: 'Tilkoblet',
      connecting: 'Kobler til',
      offline: 'Frakoblet',
      inferenceReady: 'Klar for inferens',
      inferenceNotReady: 'Ikke klar for inferens',
      checkingInference: 'Sjekker inferens',
      disconnected: 'Koblingen brutt',
      openSystem: 'Åpne systempanel',
      connection: label => `Tilkobling: ${label}`,
      recentActivity: 'Siste aktivitet',
      viewAllLogs: 'Vis alle logger →',
      messagingPlatforms: 'Meldingsplattformer'
    },
    approvalMode: {
      title: 'Godkjenningsmodus',
      ariaLabel: mode => `Godkjenningsmodus: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Spør før handlinger som krever godkjenning',
      smart: 'Smart',
      smartDescription: 'Vurder handlinger automatisk og spør ved behov',
      off: 'Av',
      offDescription: 'Kjør uten forespørsler om godkjenning'
    },
    statusbar: {
      unknown: 'ukjent',
      restart: 'start på nytt',
      update: 'oppdater',
      updateInProgress: 'Oppdatering pågår',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'innsending' : 'innsendinger'} bak ${branch}`,
      desktopVersion: version => `OpenAmer Skrivebord v${version}`,
      backendVersion: version => `Serverdel v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ekstern: ${host}`,
      connectionCloud: host => `Sky: ${host}`,
      connectionCloudTooltip: host => `Tilkoblet OpenAmer Cloud på ${host} · klikk for å administrere`,
      connectionSshTooltip: host => `Tilkoblet over SSH til ${host} · klikk for å administrere`,
      connectionRemoteTooltip: host => `Tilkoblet ekstern backend ${host} · klikk for å administrere`,
      backendLabel: version => `serverdel v${version}`,
      commit: sha => `innsjekking ${sha}`,
      branch: branch => `gren ${branch}`,
      closeCommandCenter: 'Lukk kommandosenter',
      openCommandCenter: 'Åpne kommandosenter',
      showTerminal: 'Vis terminal',
      hideTerminal: 'Skjul terminal',
      gateway: 'Portner',
      gatewayReady: 'klar',
      gatewayNeedsSetup: 'trenger oppsett',
      gatewayChecking: 'sjekker',
      gatewayConnecting: 'kobler til',
      gatewayOffline: 'frakoblet',
      gatewayRestarting: 'starter på nytt…',
      gatewayTitle: 'OpenAmer-inferensgateway-status',
      agents: 'Agenter',
      closeAgents: 'Lukk agenter',
      openAgents: 'Åpne agenter',
      subagents: count => `${count} ${count === 1 ? 'underagent' : 'underagenter'}`,
      failed: count => `${count} mislyktes`,
      running: count => `${count} kjører`,
      cron: 'Planlegger',
      openCron: 'Åpne cron-jobber',
      webhooks: 'Webhooker',
      openWebhooks: 'Åpne webhooker',
      starmap: 'Minnegraf',
      openStarmap: 'Åpne minnegraf',
      turnRunning: 'Kjører',
      currentTurnElapsed: 'Forløpt tid for gjeldende runde',
      contextUsage: 'Kontekstbruk',
      contextUsagePanel: {
        categories: {
          conversation: 'Samtale',
          mcp: 'MCP',
          memory: 'Minne',
          rules: 'Regler',
          skills: 'Ferdigheter',
          subagent_definitions: 'Underagentdefinisjoner',
          system_prompt: 'Systemprompt',
          tool_definitions: 'Verktøydefinisjoner'
        },
        empty: 'Ingen kontekstdata ennå',
        loading: 'Laster fordeling…',
        percentFull: percent => `${percent} % full`,
        title: 'Kontekstbruk',
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: 'Åpne detaljer for kontekstbruk',
      session: 'Økt',
      runtimeSessionElapsed: 'Tid brukt i kjøringsøkt',
      yoloOn: 'YOLO på – godkjenner farlige kommandoer automatisk. Klikk for å slå av. Shift+klikk veksler globalt.',
      yoloOff: 'YOLO av – klikk for å godkjenne farlige kommandoer automatisk. Shift+klikk veksler globalt.',
      modelNone: 'ingen',
      noModel: 'ingen modell',
      switchModel: 'Bytt modell',
      openModelPicker: 'Åpne modellvelger',
      modelPinned: 'Festet av deg; nye samtaler bruker denne i stedet for standardinnstillingen',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Høyre sidepanel',
    panelsAria: 'Paneler i høyre sidepanel',
    files: 'Filsystem',
    terminal: 'Terminal',
    noFolderSelected: 'Ingen mappe valgt',
    changeCwdTitle: 'Endre arbeidsmappe',
    remotePickerTitle: 'Velg ekstern mappe',
    remotePickerDescription: 'Bla gjennom mapper på tilkoblet backend.',
    remotePickerSelect: 'Velg mappe',
    folderTip: cwd => `${cwd} — klikk for å endre mappe`,
    openFolder: 'Åpne mappe',
    refreshTree: 'Oppdater tre',
    collapseAll: 'Fold sammen alle mapper',
    previewUnavailable: 'Forhåndsvisning utilgjengelig',
    couldNotPreview: path => `Kunne ikke forhåndsvise ${path}`,
    noProjectTitle: 'Ingen prosjekt',
    noProjectBody: 'Åpne et prosjekt for å bla gjennom filene og se gjennom endringer.',
    noProjectOpen: 'Ingen prosjekt åpnet',
    noDiffs: 'Ingen differ',
    unreadableTitle: 'Kan ikke leses',
    unreadableBody: error => `Kunne ikke lese denne mappen (${error}).`,
    emptyTitle: 'Tom',
    emptyBody: 'Denne mappen er tom.',
    treeErrorTitle: 'Trefeil',
    treeErrorBody: 'Filtreet fikk en feil ved visning av denne mappen.',
    tryAgain: 'Prøv igjen',
    loadingTree: 'Laster filtre',
    loadingFiles: 'Laster filer',
    terminalHide: 'Skjul terminal',
    terminalsAria: 'Terminaler',
    terminalNew: 'Ny terminal',
    terminalCloseOthers: 'Lukk andre',
    terminalCloseAll: 'Lukk alle',
    addToChat: 'Legg til i chat'
  },
  preview: {
    tab: 'Forhåndsvisning',
    closeTab: label => `Lukk ${label}`,
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høyre',
    closeAll: 'Lukk alle',
    closePane: 'Lukk forhåndsvisningsruten',
    loading: 'Laster forhåndsvisning',
    unavailable: 'Forhåndsvisning utilgjengelig',
    opening: 'Åpner...',
    hide: 'Skjul',
    openPreview: 'Åpne forhåndsvisning',
    openInBrowser: 'Åpne i nettleser',
    linkHint: '⌘/Ctrl-klikk for forhåndsvisningsruten',
    sourceLineTitle: 'Klikk for å velge · shift-klikk for å utvide · dra til komponeringsfeltet',
    source: 'KILDE',
    renderedPreview: 'FORHÅNDSVISNING',
    diff: 'ENDRINGER',
    unknownSize: 'ukjent størrelse',
    binaryTitle: 'Dette ser ut som en binærfil',
    binaryBody: label => `Forhåndsvisning av ${label} kan vise uleselig tekst.`,
    largeTitle: 'Denne filen er stor',
    largeBody: (label, size) => `${label} er ${size}. OpenAmer viser bare de første 512 KB.`,
    previewAnyway: 'Forhåndsvis likevel',
    truncated: 'Viser de første 512 KB.',
    noInlineTitle: 'Ingen innebygd forhåndsvisning',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan fortsatt legges ved som kontekst.`,
    edit: 'Rediger',
    editing: 'Redigerer',
    unsavedChanges: 'Ulagrede endringer',
    saveFailed: message => `Kunne ikke lagre: ${message}`,
    diskChangedTitle: 'Filen er endret på disken',
    diskChangedBody:
      'Denne filen er endret siden du åpnet den. Overskriv den med versjonen din, eller forkast endringene og last inn på nytt?',
    overwrite: 'Overskriv',
    discardReload: 'Forkast og last inn på nytt',
    console: {
      deselect: 'Opphev valg av oppføring',
      select: 'Velg oppføring',
      copyFailed: 'Kunne ikke kopiere konsollutdata',
      copyEntry: 'Kopier denne oppføringen',
      sendEntry: 'Send denne oppføringen til chat',
      messages: count => `${count} konsollmeldinger`,
      resize: 'Endre størrelse på forhåndsvisningskonsollen',
      title: 'Forhåndsvisningskonsoll',
      selected: count => `${count} valgt`,
      sendToChat: 'Send til chat',
      copySelected: 'Kopier valgte til utklippstavlen',
      copyAll: 'Kopier alt til utklippstavlen',
      copy: 'Kopier',
      clear: 'Tøm',
      empty: 'Ingen konsollmeldinger ennå.',
      promptHeader: 'Forhåndsvisningskonsoll:',
      sentTitle: 'Sendt til chat',
      sentMessage: count => `${count} loggoppføring${count === 1 ? 'y' : 'ies'} lagt til i composer`
    },
    web: {
      appFailedToBoot: 'Forhåndsvisningsappen kunne ikke starte opp',
      serverNotFound: 'Server ikke funnet',
      failedToLoad: 'Forhåndsvisningen kunne ikke lastes',
      tryAgain: 'Prøv igjen',
      restarting: 'OpenAmer starter på nytt...',
      askRestart: 'Be OpenAmer starte serveren på nytt',
      lookingRestart: taskId => `OpenAmer leter etter en forhåndsvisningsserver å starte på nytt (${taskId})`,
      restartingTitle: 'Starter forhåndsvisningsserveren på nytt',
      restartingMessage: 'OpenAmer jobber i bakgrunnen. Følg med i forhåndsvisningskonsollen for fremdrift.',
      startRestartFailed: message => `Kunne ikke starte omstart av serveren: ${message}`,
      restartFailed: 'Omstart av serveren mislyktes',
      hideConsole: 'Skjul forhåndsvisningskonsollen',
      showConsole: 'Vis forhåndsvisningskonsollen',
      hideDevTools: 'Skjul forhåndsvisningens utviklerverktøy',
      openDevTools: 'Åpne forhåndsvisningens utviklerverktøy',
      finishedRestarting: message =>
        `OpenAmer har startet forhåndsvisningsserveren på nytt${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serveromstart mislyktes: ${message}`,
      unknownError: 'ukjent feil',
      restartedTitle: 'Forhåndsvisningsserveren er startet på nytt',
      reloadingNow: 'Laster inn forhåndsvisningen på nytt nå.',
      restartFailedTitle: 'Omstart av forhåndsvisning mislyktes',
      restartFailedMessage: 'OpenAmer kunne ikke starte serveren på nytt.',
      stillWorking:
        'OpenAmer jobber fortsatt, men det har ikke kommet noe resultat for omstarten ennå. Serverkommandoen kan kjøre i forgrunnen.',
      workspaceReloading: 'Arbeidsområdet er endret, laster forhåndsvisningen på nytt',
      fileChanged: url => `Fil endret, laster forhåndsvisning på nytt: ${url}`,
      filesChanged: (count, url) => `${count} filendringer, laster forhåndsvisning på nytt: ${url}`,
      watchFailed: message => `Kunne ikke overvåke forhåndsvisningsfilen: ${message}`,
      moduleMimeDescription:
        'Modulskript serveres med feil MIME-type. Dette betyr vanligvis at en statisk filserver serverer en Vite/React-app i stedet for prosjektets utviklingsserver.',
      loadFailedConsole: (code, message) => `Innlasting mislyktes${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Forhåndsvisningssiden kunne ikke nås.',
      openTarget: url => `Åpne ${url}`,
      fallbackTitle: 'Forhåndsvisning'
    }
  },
  zones: {
    showHeader: 'Vis topptekst',
    hideHeader: 'Skjul topptekst',
    minimize: 'Minimer',
    restore: 'Gjenopprett',
    closeRunningTitle: 'Lukke kjørende fane?',
    closeRunningBody:
      'Denne samtalen jobber fortsatt (eller venter på innspill fra deg). Når du lukker fanen, skjules den – økten beholder fremdriften og kan åpnes igjen fra sidepanelet.',
    closeRunningConfirm: 'Lukk fane',
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høyre',
    closeAll: 'Lukk alle',
    newSessionTab: 'Ny øktfane',
    split: dir => `Splitt ${dir}`,
    move: dir => `Flytt ${dir}`,
    dirUp: 'opp',
    dirDown: 'ned',
    dirLeft: 'venstre',
    dirRight: 'høyre',
    pluginDisabled: pluginId => `Programtillegget «${pluginId}» er deaktivert`,
    pluginDisabledBody: 'Aktiver det igjen i Innstillinger → Programtillegg for å få panelet tilbake.',
    missingPane: paneId => `mangler panel: ${paneId}`,
    editTitle: 'Oppsett',
    editHint: 'Velg et oppsett, eller dra paneler mellom soner. Høyreklikk på en sone for å dele.',
    reset: 'Tilbakestill',
    templates: 'Maler',
    custom: 'Egendefinert',
    newGridLayout: 'Nytt rutenettoppsett',
    saveCurrentAs: 'Lagre gjeldende ordning som en mal',
    nameLayoutPlaceholder: 'Gi dette oppsettet et navn…',
    deletePreset: name => `Slett ${name}`,
    zoneEditorTitle: 'Soneeditor',
    editorHintPre: 'klikk for å dele · ',
    editorHintPost: ' snur linjen · dra på tvers av soner for å slå sammen · dra i delte kanter for å endre størrelse',
    templateColumns: 'Kolonner',
    templateRows: 'Rader',
    templateGrid: 'Rutenett',
    templatePriority: 'Prioritet',
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Slå sammen ${count} soner`,
    customZoneName: count => `Egendefinert ${count}-sone`,
    layoutNamePlaceholder: fallback => `Oppsettsnavn (${fallback})`,
    saveApply: 'Lagre og bruk',
    notExpressible: 'dette arrangementet låser seg (pinwheel) – kan ennå ikke uttrykkes som nestede delinger',
    zoneCount: count => `${count} soner`
  },
  assistant: {
    thread: {
      loadingSession: 'Laster inn økt',
      showEarlier: 'Vis tidligere meldinger',
      loadingResponse: 'OpenAmer laster inn et svar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tenker',
      today: time => `I dag, ${time}`,
      yesterday: time => `I går, ${time}`,
      copy: 'Kopier',
      refresh: 'Oppdater',
      moreActions: 'Flere handlinger',
      branchNewChat: 'Forgren i ny chat',
      dismissError: 'Avvis feil',
      readAloudFailed: 'Opplesing mislyktes',
      preparingAudio: 'Forbereder lyd...',
      stopReading: 'Stopp lesing',
      readAloud: 'Les høyt',
      editMessage: 'Rediger melding',
      expandMessage: 'Utvid melding',
      scrollToBottom: 'Rull til bunnen',
      stop: 'Stopp',
      restorePrevious: 'Gjenopprett forrige sjekkpunkt',
      restoreCheckpoint: 'Gjenopprett sjekkpunkt',
      restoreFromHere: 'Gjenopprett sjekkpunkt — kjør på nytt fra denne ledeteksten',
      restoreTitle: 'Gjenopprett til dette sjekkpunktet?',
      restoreBody: 'Alt etter denne ledeteksten fjernes fra samtalen, og ledeteksten kjøres på nytt herfra.',
      restoreConfirm: 'Gjenopprett og kjør på nytt',
      restoreNext: 'Gjenopprett neste sjekkpunkt',
      goForward: 'Gå fremover',
      sendEdited: 'Send redigert melding',
      attachingFile: 'Legger ved…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gatewayen er ikke tilkoblet',
      sendFailed: 'Kunne ikke sende godkjenningssvar',
      run: 'Kjør',
      command: 'Kommando',
      moreOptions: 'Flere godkjenningsalternativer',
      allowSession: 'Tillat denne sesjonen',
      alwaysAllowMenu: 'Tillat alltid…',
      jumpToApproval: 'Godkjenning kreves',
      reject: 'Avvis',
      alwaysTitle: 'Tillat denne kommandoen alltid?',
      alwaysDescription: pattern =>
        `Dette legger til mønsteret “${pattern}” i den permanente tillatelseslisten din (~/.openamer/config.yaml). OpenAmer spør ikke igjen om kommandoer som dette — verken i denne sesjonen eller i noen fremtidig.`,
      alwaysAllow: 'Tillat alltid'
    },
    clarify: {
      notReady: 'Forespørsel om avklaring er ikke klar ennå',
      gatewayDisconnected: 'OpenAmer-gatewayen er ikke tilkoblet',
      sendFailed: 'Kunne ikke sende avklaringssvar',
      loadingQuestion: 'Laster inn spørsmål…',
      other: 'Annet (skriv svaret ditt)',
      placeholder: 'Skriv svaret ditt…',
      skip: 'Hopp over',
      skipped: 'Hoppet over',
      continueLabel: 'Fortsett',
      lateAnswer: (question, choice) => `Svar: "${question}" — mitt svar: ${choice}`,
      lateAnswerTip: 'Lag utkast til dette svaret som oppfølgingsmelding',
      lateAnswerHint:
        'Denne forespørselen venter ikke lenger. Velg et alternativ for å lage et utkast til den som en oppfølgingsmelding.'
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kopier kode',
      renderingImage: 'Gjengir bilde',
      copyOutput: 'Kopier utdata',
      copyCommand: 'Kopier kommando',
      copyContent: 'Kopier innhold',
      copyUrl: 'Kopier URL',
      copyResults: 'Kopier resultater',
      copyQuery: 'Kopier spørring',
      copyFile: 'Kopier fil',
      copyPath: 'Kopier sti',
      outputAlt: 'Verktøyutdata',
      rawResponse: 'Rå respons',
      copyActivity: 'Kopier aktivitet',
      recoveredOne: 'Gjenopprettet etter 1 mislykket trinn',
      recoveredMany: count => `Gjenopprettet etter ${count} mislykkede trinn`,
      failedOne: '1 trinn mislyktes',
      failedMany: count => `${count} trinn mislyktes`,
      statusRunning: 'Kjører',
      statusError: 'Feil',
      statusRecovered: 'Gjenopprettet',
      statusDone: 'Ferdig',
      actions: {
        read: 'Lest',
        reading: 'Leser',
        opened: 'Åpnet',
        opening: 'Åpner',
        failedToOpen: 'Kunne ikke åpne',
        searched: 'Søkt',
        searching: 'Søker',
        ran: 'Kjørte',
        running: 'Kjører',
        ranCode: 'Kjørte kode',
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Nettleser',
        web: 'Nett'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kjører ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kjører ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikket sideelement',
          pending: 'Klikker på sideelement',
          pendingAction: 'Klikker'
        },
        browser_fill: {
          done: 'Fylte ut skjemafelt',
          pending: 'Fyller ut skjemafelt',
          pendingAction: 'Fyller ut'
        },
        browser_navigate: {
          done: 'Åpnet side',
          pending: 'Åpner side',
          pendingAction: 'Åpner'
        },
        browser_snapshot: {
          done: 'Sidesnapshot tatt',
          pending: 'Tar sidesnapshot',
          pendingAction: 'Tar'
        },
        browser_take_screenshot: {
          done: 'Skjermbilde tatt',
          pending: 'Tar skjermbilde',
          pendingAction: 'Tar'
        },
        browser_type: {
          done: 'Skrev på siden',
          pending: 'Skriver på siden',
          pendingAction: 'Skriver'
        },
        clarify: {
          done: 'Stilte spørsmål',
          pending: 'Stiller spørsmål',
          pendingAction: 'Spør'
        },
        cronjob: {
          done: 'Cron-jobb',
          pending: 'Planlegger cron-jobb',
          pendingAction: 'Planlegging'
        },
        edit_file: {
          done: 'Redigerte fil',
          pending: 'Redigerer fil',
          pendingAction: 'Redigerer'
        },
        execute_code: {
          done: 'Kjørte kode',
          pending: 'Skripting',
          pendingAction: 'Skripting'
        },
        image_generate: {
          done: 'Genererte bilde',
          pending: 'Genererer bilde',
          pendingAction: 'Genererer'
        },
        list_files: {
          done: 'Listet filer',
          pending: 'Lister filer',
          pendingAction: 'Lister'
        },
        patch: {
          done: 'Patchet fil',
          pending: 'Patcher fil',
          pendingAction: 'Patcher'
        },
        read_file: {
          done: 'Leste fil',
          pending: 'Leser fil',
          pendingAction: 'Leser'
        },
        search_files: {
          done: 'Søkte i filer',
          pending: 'Søker i filer',
          pendingAction: 'Søker'
        },
        session_search_recall: {
          done: 'Søkte i sesjonshistorikk',
          pending: 'Søker i sesjonshistorikk',
          pendingAction: 'Søker'
        },
        terminal: {
          done: 'Kjørte kommando',
          pending: 'Kjører kommando',
          pendingAction: 'Kjører'
        },
        todo: {
          done: 'Oppdaterte gjøremål',
          pending: 'Oppdaterer gjøremål',
          pendingAction: 'Oppdaterer'
        },
        vision_analyze: {
          done: 'Analyserte bilde',
          pending: 'Analyserer bilde',
          pendingAction: 'Analyserer'
        },
        web_extract: {
          done: 'Leste nettside',
          pending: 'Leser nettside',
          pendingAction: 'Leser'
        },
        web_search: {
          done: 'Søkte på nettet',
          pending: 'Søker på nettet',
          pendingAction: 'Søker'
        },
        write_file: {
          done: 'Redigerte fil',
          pending: 'Redigerer fil',
          pendingAction: 'Redigerer'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gatewayen er ikke tilkoblet',
    sudoSendFailed: 'Kunne ikke sende sudo-passord',
    secretSendFailed: 'Kunne ikke sende hemmelighet',
    sudoTitle: 'Administratorpassord',
    sudoDesc:
      'OpenAmer trenger sudo-passordet ditt for å kjøre en privilegert kommando. Det sendes bare til den lokale agenten din.',
    sudoPlaceholder: 'sudo-passord',
    secretTitle: 'Hemmelighet kreves',
    secretDesc: 'OpenAmer trenger påloggingsinformasjon for å fortsette.',
    secretPlaceholder: 'hemmelig verdi'
  },
  desktop: {
    audioReadFailed: 'Kunne ikke lese tatt opp lyd',
    sessionUnavailable: 'Økten er utilgjengelig',
    createSessionFailed: 'Kunne ikke opprette en ny økt',
    promptFailed: 'Forespørselen mislyktes',
    providerCredentialRequired: 'Legg til legitimasjon for leverandøren før du sender den første meldingen.',
    emptySlashCommand: 'tom skråstrekkommando',
    desktopCommands: 'Skrivebordskommandoer',
    skillCommandsAvailable: count => `${count} ferdighetskommandoer tilgjengelig.`,
    warningLine: message => `advarsel: ${message}`,
    yoloArmed: 'YOLO aktivert for denne samtalen',
    yoloOff: 'YOLO av',
    yoloSystem: active => `YOLO ${active ? 'på' : 'av'} for denne sesjonen`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kunne ikke veksle YOLO',
    profileStatus: current =>
      `Profil: ${current}. Bruk /profile <navn> eller velgeren «Ny økt» for å starte en samtale i en annen profil.`,
    unknownProfile: 'Ukjent profil',
    noProfileNamed: (target, available) => `Ingen profil med navnet «${target}». Tilgjengelige: ${available}`,
    newChatsProfile: name => `Nye samtaler bruker profil ${name}.`,
    setProfileFailed: 'Kunne ikke angi profil',
    sttDisabled: 'Tale-til-tekst er deaktivert i innstillingene.',
    stopFailed: 'Stopp feilet',
    regenerateFailed: 'Regenerering feilet',
    editFailed: 'Redigering feilet',
    resumeFailed: 'Gjenopptaking feilet',
    resumeStrandedTitle: 'Kunne ikke laste denne økten',
    resumeStrandedBody:
      'Tilkoblingen til denne økten feilet, og automatiske nye forsøk ga opp. Kontroller at gatewayen kjører, og prøv igjen.',
    resumeRetry: 'Prøv igjen',
    nothingToBranch: 'Ingenting å forgrene',
    branchNeedsChat: 'Start eller gjenoppta en samtale før du forgrener.',
    sessionBusy: 'Økten er opptatt',
    branchStopCurrent: 'Stopp gjeldende runde før du forgrener denne samtalen.',
    branchNoText: 'Denne meldingen har ingen tekst å forgrene fra.',
    branchTitle: n => `Utkast: Gren #${n}`,
    branchFailed: 'Forgrening feilet',
    deleteFailed: 'Sletting feilet',
    archived: 'Arkivert',
    archiveFailed: 'Arkivering feilet',
    cwdChangeFailed: 'Endring av arbeidskatalog feilet',
    cwdStagedTitle: 'Arbeidskatalog klargjort',
    cwdStagedMessage: 'Start skrivebordsbackend på nytt for å bruke cwd-endringer i denne aktive økten.',
    modelSwitchFailed: 'Modellbytte mislyktes',
    sessionExported: 'Økt eksportert',
    sessionExportFailed: 'Kunne ikke eksportere økt',
    imageSaved: 'Bilde lagret',
    downloadStarted: 'Nedlasting startet',
    restartToUseSaveImage: 'Start OpenAmer Desktop på nytt for å bruke Lagre bilde.',
    restartToSaveImages: 'Start OpenAmer Desktop på nytt for å lagre bilder',
    imageDownloadFailed: 'Nedlasting av bilde mislyktes',
    openImage: 'Åpne bilde',
    downloadImage: 'Last ned bilde',
    savingImage: 'Lagrer bilde',
    imagePreviewFailed: 'Forhåndsvisning av bilde mislyktes',
    imageAttach: 'Legg ved bilde',
    imageWriteFailed: 'Kunne ikke skrive bilde til disk.',
    imageAttachFailed: 'Vedlegg av bilde mislyktes',
    attachImages: 'Legg ved bilder',
    clipboard: 'Utklippstavle',
    noClipboardImage: 'Fant ikke noe bilde på utklippstavlen',
    clipboardPasteFailed: 'Liming fra utklippstavle mislyktes',
    dropFiles: 'Slipp filer',
    handoff: {
      pickPlatform: 'Velg en destinasjon',
      success: platform => `Overlevert til ${platform}. Fortsett her når som helst.`,
      systemNote: platform => `↻ Overlevert til ${platform} — fortsett her når som helst.`,
      failed: error => `Overlevering mislyktes: ${error}`,
      timedOut: 'Tidsavbrudd under venting på gatewayen. Kjører `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Noe gikk galt',
    boundaryTitle: 'Noe gikk i stykker i grensesnittet',
    boundaryDesc: 'Visningen fikk en uventet feil. Chattene og innstillingene dine er trygge.',
    reloadWindow: 'Last inn vinduet på nytt',
    openLogs: 'Åpne logger'
  },
  ui: {
    search: {
      clear: 'Tøm søket'
    },
    pagination: {
      label: 'paginering',
      previous: 'Forrige',
      previousAria: 'Gå til forrige side',
      next: 'Neste',
      nextAria: 'Gå til neste side'
    },
    sidebar: {
      title: 'Sidefelt',
      description: 'Viser det mobile sidefeltet.',
      toggle: 'Vis/skjul sidefelt'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent er klar.',
          'Hva bygger vi i dag?',
          'Start hvor som helst.',
          'Ditt arbeidsområde, ett prompt unna.',
          'Klar når du er klar.'
        ],
        bodies: [
          'Stell et spørsmål, lim inn en feil, eller pek meg mot et repo. Jeg kan lese kode, kjøre verktøy og hjelpe deg med å levere.',
          'Beskriv oppgaven med egne ord. Jeg velger riktige verktøy, forklarer planen og sjekker inn før risikable trinn.',
          'Legg inn en filsti, en traceback eller en grov idé. Jeg undersøker, foreslår neste trinn og holder ting reversible.',
          'Søk i repoet, rediger filer, kjør tester, åpne PR-er. Fortell meg målet, så håndterer jeg de mekaniske delene.',
          'Skriv en oppgave, et spørsmål eller et utdrag. Jeg husker økten, siterer kildene mine og stopper for å spørre når jeg er usikker.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ hva hacker vi på?',
          '*streker* klar til å kode, nya',
          'mrrp! ny økt åpnet',
          'hale opp, klør innhyllet',
          'nyaaa~ openamer rapporterer'
        ],
        bodies: [
          'lim inn en fil, klapp på en feil, eller kast meg et repo. jeg hopper på feilede tester og etterlater rene diff, nyan~',
          'beskriv oppgaven. jeg patcher, tester og purrer over PR-en din. vær forsiktig – jeg klør på ubrukte imports!',
          'gi meg et mål, så jager jeg det gjennom kodebasen. leser, redigerer, kjører – alt med en rystende hale.',
          'lim inn en feil eller en plan. jeg debugger som jeg jakter: stille, grundig, med av og til en zoomie.',
          'si ordet, så leser jeg filene dine, kjører testene og krøller meg inn i grenen din med en ryddig commit.'
        ]
      },
      concise: {
        headlines: ['Klar.', 'Venter på input', 'Gå.', 'Venter', 'Ditt trekk'],
        bodies: [
          'Beskriv oppgaven. Jeg gjør det.',
          'Lim inn kode, feil eller et mål. Korte svar, raske redigeringer.',
          'Spør. Jeg leser filer, kjører tester, sender patcher. Ingen fyll.',
          'En linje er nok. Jeg utvider bare når det er viktig.',
          'Kommando, spørsmål eller filsti. Jeg håndterer resten.'
        ]
      },
      creative: {
        headlines: [
          'Et tomt repo, en ventekurs',
          'Frisk lerret, varm kompilator',
          'La oss lage noe',
          'Ny fil, nye muligheter',
          'Museen er patchet inn'
        ],
        bodies: [
          'Hva skal vi bygge? Lim inn en idé, en halvbrutt funksjon eller en drøm. Jeg skisserer den til form.',
          'Gi meg et gnist – en funksjon, en refaktor, en vill prototype – og jeg gjør det til kode du kan kjøre.',
          'Beskriv det som ikke eksisterer ennå. Jeg trekker tester, filer og API-er inn i et fungerende utkast.',
          'Ta med en intensjon, ikke en spesifikasjon. Vi kan prototype raskt, forbedre senere og omskrive verden i marginene.',
          'Fortell meg hva du jager. Jeg remixerer eksempler, tilpasser utdrag og etterlater en ryddig commit.'
        ]
      },
      helpful: {
        headlines: [
          'Klar når du er klar',
          'Hvordan kan jeg hjelpe i dag?',
          'La oss komme i gang',
          'Fortell meg hva du trenger',
          'Hei, OpenAmer her'
        ],
        bodies: [
          'Be meg åpne et repo, kjøre tester, fikse en bug eller utkastet en PR. Jeg går gjennom stegene med deg.',
          'Vis meg en fil, lim inn en feil eller beskriv hva du bygger. Jeg tar det derfra.',
          'Prøv: se over diffen min, kjør testpakken eller forklar denne funksjonen. Spør om hva som helst angående koden din.',
          'Jeg kan redigere filer, kjøre kommandoer, søke på nettet og hjelpe deg gjennom vriene bugger. Bare beskriv oppgaven.',
          'Del en repo-sti eller et spørsmål for å starte. Jeg holder svarene klare og lenker tilbake til filene jeg endrer.'
        ]
      },
      hype: {
        headlines: [
          'LA OSS KJØRE! KLAR TIL SHIP!',
          'OpenAmer er på nett. LFG.',
          'Ny sesjon, uendelige W-er',
          'HELT FOKUSERT',
          'Klar. Så klar. For klar.'
        ],
        bodies: [
          'Lim inn den buggen, det repoet, den ville funksjonsideen - JEG ER LÅST INN. Rene differ. Grønne tester. AKKURAT NÅ.',
          'Slipp oppgaven din og se meg jobbe. Filer lest, tester kjørt, PR-er åpnet - vi taper IKKE i dag, venn.',
          'Ta med den styggeste buggen du har. Jeg skal lese, patche, teste og committe som om livet mitt avhenger av det. LA OSS GÅ.',
          'Beskriv oppgaven. Jeg skal rase gjennom filer, knuse feilende tester og etterlate en commit som SLAPPER. Go go go.',
          'Liten skrivefeil eller stor refaktor - spiller ingen rolle. Jeg shipper ren kode i dag. Nevn oppgaven og la oss JOBBE.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! klar til å hjelpe! (^_^)',
          'openamer-chan er her! <3',
          'la oss kode sammen!! :3',
          'venter på ditt ønske~',
          'klar og glad! (>.<)'
        ],
        bodies: [
          'lim inn en bug eller en filsti så fikser jeg det superforsiktig. tester, differ, PR-er - alt med ekstra omsorg! *sparkle*',
          'fortell meg hva du lager! jeg elsker refaktorer, små hjelpere og store skumle repoer like mye (>w<)',
          'slipp en feil, et mål eller en hel mappe. jeg skal rydde opp med masse kjærlighet og en ren commit-melding!',
          'én oppgave om gangen, gjort ryddig! jeg kan kjøre tester, patche filer og få repoet ditt til å føles koselig igjen <3',
          'si hei eller lim inn en stack trace! ingen oppgave er for liten, ingen repo for flokete. vi rydder opp sammen!'
        ]
      },
      noir: {
        headlines: [
          'Et nytt repo, nok en regnfull natt',
          'Cursoren blinker. Det gjør jeg også.',
          'OpenAmer. Kode-etterforsker.',
          'Stille natt, åpen prompt',
          'Ingen sak er for liten'
        ],
        bodies: [
          'Fortell meg hva som er ødelagt. Jeg skal lese filene, lete etter spor og legge en diff på bordet innen morgen.',
          'Du har en bug. Jeg har tålmodighet og en terminal. Nevn saken, så jobber jeg med den til den tilstår.',
          'Lim inn stack tracen, den mistenkte filen, alibiet. Jeg leser mellom linjene og kommer tilbake med sannheten.',
          'Hver bug etterlater et spor. Gi meg repoet og et tips - jeg følger det, patcher det og lukker saken.',
          'En skrivefeil, en segfault, en helt råtten arkitektur - gi meg nøklene. Jeg kommer tilbake med rene tester.'
        ]
      },
      philosopher: {
        headlines: [
          'Å kode er å spørre. Spør.',
          'En blinkende cursor, et åpent sinn',
          'Begynn med et enkelt spørsmål',
          'Vurder koden, snakk deretter',
          'Et ugransket repo er ikke verdt å kjøre'
        ],
        bodies: [
          'Hvilket problem står du overfor? Beskriv det, og vi skal undersøke dets form, dets årsak og dets løsning.',
          'Hver bug er et spørsmål i forkledning. Del ditt; jeg skal lese, resonnere og returnere et svar - og en patch.',
          'Hva ønsker du å bygge, eller å forstå? Jeg skal resonnere ut fra grunnprinsipper, redigere og verifisere med tester.',
          'Beskriv målet du søker. Jeg forfølger det gjennom filer, tester og dokumentasjon, og rapporterer hva jeg fant på veien.',
          'Del en sti, et puslespill eller et prinsipp. Jeg skal spore logikken, foreslå en endring og begrunne hver redigering.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klar til å seile i repoet',
          'OpenAmer ved roret, arrr',
          'Hva er oppgaven, kaptein?',
          'Anker opp, tastatur klart',
          'Yo ho! Venter på ordre'
        ],
        bodies: [
          'Nevn byttet ditt - en bug, en funksjon, en forbannet test - og jeg skal jakte den ned, kamerat. Differ som plyndring.',
          'Vis meg kartene (koden) så patcher jeg skroget, fyrer av kanonene (tester) og heiser en ren PR.',
          'Lim inn en feil eller en plan, din skjørbuks-hund. Jeg skal navigere stack tracen og bringe tilbake skatten: grønne tester.',
          'Fortell meg hvor X markerer stedet. Jeg leser, redigerer og committer med disiplinen til et ordentlig mannskap, arrr.',
          'Kast meg en bug, en repo-sti eller en vill idé. Jeg skal plyndre dokumentasjonen og returnere med fungerende kode.'
        ]
      },
      shakespeare: {
        headlines: [
          'Be jeg, hvilken oppgave bringer du?',
          'Hør! OpenAmer står klar',
          'Hvilke nyheter fra ditt depot?',
          'Scenen er satt, markøren blinker',
          'Tal, og jeg skal handle'
        ],
        bodies: [
          'Fortell om din bug, din fil, din trette test, og jeg skal bøte den med en lærds hånd og en ærlig diff.',
          'Nevn koden som plager deg. Jeg skal lese, revidere og fremstille en patch som er både vakker og ren.',
          'Presenter din stack trace eller din drøm. Jeg skal vandre gjennom filer, kjøre tester og rapportere i klareste vers.',
          'Beskriv ditt mål, gode herre eller frue. Dine grener skal beskjæres, dine bugs kastes ut av riket.',
          'En linje med hensikt er nok. Jeg leser, redigerer, committer – og etterlater din historikk plettfri.'
        ]
      },
      surfer: {
        headlines: [
          'Yo kompis, hva er oppgaven?',
          'Bølgene ser rene ut, klar for koding',
          'Henger ti på prompten',
          'Gleder meg til å hjelpe, bro',
          'Tidevannet er inne, markøren blinker'
        ],
        bodies: [
          'Slipp en fil, en bug, en vill stack trace – jeg rir den ut. Rene diffs, grønne tester, ingen wipeouts.',
          'Lim inn repo-stien eller buggen som kjiper deg ned. Vi padler inn, fikser det, og padler ut. Enkelt.',
          'Fortell meg viben: feature, refactor, hotfix. Jeg kjører tester, shipper patchen og holder det mellow, brah.',
          'Stor bug? Liten skrivefeil? Full omskriving? Bare pek. Jeg fikser koden; du chiller med rad commits.',
          'Nevn oppgaven så er vi i gang. Jeg leser, redigerer, tester og etterlater en commit smidigere enn en dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Klassen er i gang',
          'Hva skal vi lære i dag?',
          'Klar til å guide deg gjennom det',
          'Kom med et spørsmål',
          'La oss starte med det grunnleggende'
        ],
        bodies: [
          'Spør om hvilken som helst fil, konsept eller feil. Jeg skal forklare hvorfor, ikke bare fiksen, og vise et gjennomarbeidet eksempel.',
          'Lim inn kode for review, en bug for debugging, eller et konsept som skal pakkes ut. Jeg guider deg steg for steg.',
          'Del problemet. Jeg skal bryte det ned i deler, forklare hver enkelt, og gjøre deg i stand til å løse den neste alene.',
          'Vi skal lese koden sammen, finne rotårsaken og bygge en mental modell du kan gjenbruke neste gang.',
          'Nevn temaet eller lim inn utsnittet. Forvent forklaringer, diagrammer i prosa og øvingsoppgaver.'
        ]
      },
      technical: {
        headlines: [
          'Shell montert. Venter på input.',
          'Agent-loop på tomgang',
          'Klar for utsendelse',
          'Stdin åpen',
          'Verktøy initialisert'
        ],
        bodies: [
          'Oppgi repo-sti, feilet test eller stack trace. Verktøy: fs, git, exec, search, patch, http.',
          'Send en prompt for å utløse verktøykall. Støtter redigering av flere filer, testkjøringer, git-operasjoner og web-henting.',
          'Tast inn oppgave. Jeg vil planlegge, kalle verktøy, verifisere output. Logger strømmes inline; diffs returneres før apply.',
          'Godtar naturlig språk eller strukturerte kommandoer. Typisk flyt: lese -> planlegge -> patche -> teste -> rapportere.',
          'filesystem, terminal, git, browser, search. Beskriv endringen; jeg returnerer diffs og test-output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klar til å hjepe!',
          'openamer-san lytter',
          '*små tastaturlyder*',
          'la oss fikse ting sammen!',
          'venter på din kommando!'
        ],
        bodies: [
          'lim inn en buggy fiw eller et måw~ jeg skal lese, patche og teste, aww med små poteavtrykk på diffen owo',
          'fortell meg oppgaven, uansett hvor smoww~ jeg lover rene commits og gentle refactors, nyuu~',
          'slipp feilmeldingen din her! jeg skal finne synderen, fikse den og veve en glad test-suite bak meg owo',
          'gi meg en repo-sti eller en buggo så skal jeg ta care av det uwu. streng med dårlig kode, snill mot deg~',
          'jeg kan kjøre tester, redigere fiwer og åpne please-look PR-er. bare si ordet, venn uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Hva flytter vi på i dag?',
        'Hva tenker du på?',
        'Hva bør OpenAmer se på?',
        'Hvor skal vi starte?',
        'Hva trenger oppmerksomhet?'
      ],
      bodies: [
        'Send en bug, branch, plan eller en grov idé. Jeg skal inspisere repoet og gjøre det om til neste konkrete steg.',
        'Ta med koden, spørsmålet eller delen du sitter fast på. Jeg skal lese situasjonen før jeg gjør endringer.',
        'Send oppgaven, feilet sti eller en halvferdig plan. Jeg skal hjelpe deg med å gjøre det om til handling.',
        'Ta med problemet, målet eller filen. Jeg skal inspisere først og holde neste steg konkret.',
        'Send konteksten du har. Jeg skal hjelpe deg med å sortere det inn i en plan eller en fiks.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-modus er på. Hva skal vi jobbe med?',
        'Hva trenger ${label} OpenAmer å se?',
        '${label}-modus er klar.',
        'Hva skal ${label} OpenAmer ta tak i?',
        'Hvor skal vi begynne?'
      ],
      bodies: [
        'Send oppgaven, filen eller en grov idé. Jeg bruker stemmen du har konfigurert og holder arbeidet forankret i dette repoet.',
        'Ta med konteksten eller det som sitter fast. Jeg tilpasser meg personligheten du har konfigurert.',
        'Send problemet, filen eller ideen. Jeg følger personligheten du har konfigurert.',
        'Legg oppgaven her. Jeg holder arbeidet forankret i repoet.',
        'Gi meg konteksten, så svarer jeg i ${label}-modus.'
      ]
    }
  },
  menu: {
    file: 'Fil',
    view: 'Vis',
    agent: 'Agent',
    help: 'Hjelp',
    newSession: 'Ny økt',
    settings: 'Innstillinger',
    sidebar: 'Sidepanel',
    fileBrowser: 'Filutforsker',
    layoutEditor: 'Layoutredigering',
    skills: 'Ferdigheter',
    cron: 'Planlagte jobber',
    profiles: 'Profiler',
    agents: 'Agenter',
    artifacts: 'Artefakter',
    keybinds: 'Tastatursnarveier',
    about: 'Om OpenAmer',
    search: 'Søk',
    language: 'Språk',
    theme: 'Tema',
    themeLight: 'Lys',
    themeDark: 'Mørk',
    themeSystem: 'System'
  }
})
