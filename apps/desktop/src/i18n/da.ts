import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/da'

// da — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const da = defineLocale({
  common: {
    apply: 'Anvend',
    back: 'Tilbage',
    save: 'Gem',
    saving: 'Gemmer…',
    cancel: 'Annuller',
    change: 'Skift',
    choose: 'Vælg',
    clear: 'Ryd',
    close: 'Luk',
    collapse: 'Sammenfold',
    confirm: 'Bekræft',
    connect: 'Forbind',
    connecting: 'Forbinder',
    continue: 'Fortsæt',
    copied: 'Kopieret',
    copy: 'Kopiér',
    copyFailed: 'Kopiering mislykkedes',
    delete: 'Slet',
    docs: 'Dokumentation',
    done: 'Færdig',
    error: 'Fejl',
    expand: 'Udfold',
    failed: 'Mislykkedes',
    formatJson: 'Formatér JSON',
    free: 'Gratis',
    loading: 'Indlæser…',
    notSet: 'Ikke angivet',
    refresh: 'Opdater',
    remove: 'Fjern',
    replace: 'Erstat',
    retry: 'Prøv igen',
    run: 'Kør',
    send: 'Send',
    set: 'Indstil',
    skip: 'Spring over',
    update: 'Opdater',
    tryHint: term => `Prøv “${term}”`,
    on: 'Til',
    off: 'Fra'
  },
  fileMenu: {
    revealFinder: 'Vis i Finder',
    revealExplorer: 'Vis i Stifinder',
    revealFileManager: 'Åbn overordnet mappe',
    revealInSidebar: 'Vis i filtræet',
    copyPath: 'Kopiér sti',
    copyRelativePath: 'Kopiér relativ sti',
    rename: 'Omdøb…',
    delete: 'Slet',
    renameTitle: 'Omdøb',
    renameLabel: 'Nyt navn',
    deleteTitle: name => `Slet ${name}?`,
    deleteBody: 'Det flyttes til Papirkurven — du kan gendanne det derfra.',
    pathCopied: 'Sti kopieret'
  },
  boot: {
    ready: 'OpenAmer Desktop er klar',
    desktopBootFailedWithMessage: message => `Skrivebordsstart mislykkedes: ${message}`,
    steps: {
      connectingGateway: 'Forbinder til skrivebordsgateway',
      loadingSettings: 'Indlæser OpenAmer-indstillinger',
      loadingSessions: 'Indlæser seneste sessioner',
      startingDesktopConnection: 'Starter skrivebordsforbindelse',
      startingOpenAmerDesktop: 'Starter OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-baggrundsprocessen afsluttede.',
      backgroundExitedDuringStartup: 'OpenAmer-baggrundsprocessen afsluttede under opstarten.',
      backendStopped: 'Backend stoppede',
      desktopBootFailed: 'Skrivebordsstart mislykkedes',
      gatewayConnectionLost: 'Mistede forbindelsen til gateway',
      gatewaySignInRequired: 'Login til gateway påkrævet',
      ipcBridgeUnavailable: 'Skrivebordets IPC-bro er ikke tilgængelig.'
    },
    failure: {
      title: 'OpenAmer kunne ikke starte',
      description:
        'Baggrundsgatewayen startede ikke. Prøv et af gendannelsestrinnene nedenfor. Intet her sletter dine chats eller indstillinger.',
      remoteTitle: 'Login til fjerngateway påkrævet',
      remoteDescription:
        'Din fjerngateway-session er udløbet. Log ind igen for at genoprette forbindelsen. Intet her sletter dine chats eller indstillinger.',
      retry: 'Prøv igen',
      repairInstall: 'Reparér installationen',
      useLocalGateway: 'Brug lokal gateway',
      gatewaySettings: 'Gateway-indstillinger',
      back: 'Tilbage',
      openLogs: 'Åbn logfiler',
      repairHint: 'Reparationen kører installationsprogrammet igen og kan tage nogle minutter på en ny maskine.',
      remoteSignInHint: signInLabel =>
        `Logger ud af den gemte fjernbrowsersession og åbner derefter ${signInLabel}. Brug "Brug lokal gateway" for at skifte til den medfølgende backend.`,
      signOutAndSignIn: 'Log ud & log ind',
      remoteFailureHint: 'Kontrollér URL og login i gateway-indstillingerne, eller skift til lokal gateway.',
      hideRecentLogs: 'Skjul seneste logfiler',
      showRecentLogs: 'Vis seneste logfiler',
      signedInTitle: 'Logget ind',
      signedInMessage: 'Genopretter forbindelse til fjerngateway…',
      signInIncompleteTitle: 'Login ufuldstændigt',
      signInIncompleteMessage: 'Loginvinduet lukkede, før godkendelsen blev fuldført.',
      signInFailed: 'Login mislykkedes',
      signInToRemoteGateway: 'Log ind på fjerngateway',
      signInWithProvider: provider => `Log ind med ${provider}`,
      identityProvider: 'din identitetsudbyder'
    }
  },
  notifications: {
    region: 'Meddelelser',
    hide: 'Skjul',
    show: 'Vis',
    more: count => `${count} mere ${count === 1 ? 'notifikation' : 'notifikationer'}`,
    clearAll: 'Ryd alle',
    dismiss: 'Afvis meddelelse',
    details: 'Detaljer',
    copyDetail: 'Kopiér detaljer',
    copyDetailFailed: 'Kunne ikke kopiere meddelelsesdetaljer',
    backendOutOfDateTitle: 'Backend er forældet',
    backendOutOfDateMessage:
      'Din OpenAmer-backend er ældre end denne skrivebordsbuild og fungerer måske ikke korrekt. Opdater for at tilpasse dem.',
    installMethodUnsupportedTitle: 'Ikke-understøttet installationsmetode',
    updateOpenAmer: 'Opdater OpenAmer',
    updateReadyTitle: 'Opdatering klar',
    updateReadyMessage: count => `${count} ny ${count === 1 ? 'ændring' : 'ændringer'} tilgængelig.`,
    seeWhatsNew: 'Se hvad der er nyt',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT kræver ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs afviste API-nøglen (401).',
      gatewayAuthFailed: 'Gateway-godkendelse mislykkedes — kontrollér din API_SERVER_KEY.',
      methodNotAllowed:
        'Skrivebords-backend afviste den anmodning (405 Method Not Allowed). Prøv at genstarte OpenAmer Desktop.',
      microphonePermission: 'Tilladelse til mikrofon blev nægtet.',
      openaiRejectedApiKey: 'OpenAI afviste API-nøglen.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI afviste API-nøglen (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS kræver VOICE_TOOLS_OPENAI_KEY eller OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurér tale-til-tekst for at bruge stemmetilstand.',
      couldNotStartSession: 'Kunne ikke starte stemmesession',
      microphoneAccessDenied: 'Adgang til mikrofon nægtet.',
      microphoneConstraintsUnsupported: 'Mikrofonbegrænsninger understøttes ikke på denne enhed.',
      microphoneFailed: 'Mikrofonfejl',
      microphoneInUse: 'Mikrofonen bruges allerede af en anden app.',
      microphonePermissionDenied: 'Tilladelse til mikrofon blev nægtet.',
      microphoneStartFailed: 'Kunne ikke starte mikrofonoptagelse.',
      microphoneUnsupported: 'Dette miljø understøtter ikke mikrofonoptagelse.',
      noMicrophone: 'Ingen mikrofon fundet.',
      noSpeechDetected: 'Ingen tale registreret',
      playbackFailed: 'Stemmeafspilning mislykkedes',
      recordingFailed: 'Stemmeoptagelse mislykkedes',
      transcriptionFailed: 'Stemmetransskription mislykkedes',
      transcriptionUnavailable: 'Stemmetransskription er ikke tilgængelig endnu.',
      tryRecordingAgain: 'Prøv at optage igen.',
      unavailable: 'Stemme utilgængelig'
    },
    native: {
      approvalTitle: 'Godkendelse påkrævet',
      approveAction: 'Godkend',
      rejectAction: 'Afvis',
      inputTitle: 'Input påkrævet',
      inputBody: 'OpenAmer venter på dit svar.',
      turnDoneTitle: 'OpenAmer færdig',
      turnDoneBody: 'Svaret er klar.',
      turnErrorTitle: 'Runden mislykkedes',
      backgroundDoneTitle: 'Baggrundsopgave fuldført',
      backgroundFailedTitle: 'Baggrundsopgave mislykkedes',
      creditsTitle: 'Krediter'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softwaregengivelse aktiv — fjernskærm opdaget (${reason}). GPU-acceleration er deaktiveret for at forhindre flimren.`
  },
  billingBlock: {
    titleOpenamer: 'Ingen OpenAmer-krediter tilbage',
    titleProvider: provider => `Ingen krediter tilbage — ${provider}`,
    fallbackMessage: 'Din konto har ikke flere krediter. Tilføj krediter for at fortsætte.',
    openBilling: 'Åbn fakturering',
    addCredits: 'Tilføj krediter',
    dismiss: 'Afvis'
  },
  titlebar: {
    hideSidebar: 'Skjul sidepanel',
    showSidebar: 'Vis sidepanel',
    search: 'Søg',
    searchTitle: 'Søg sessioner, visninger og handlinger',
    swapSidebarSides: 'Byt side på sidepanelet',
    swapSidebarSidesTitle: 'Byt sider mellem sessioner og filutforsker',
    hideRightSidebar: 'Skjul højre sidepanel',
    showRightSidebar: 'Vis højre sidepanel',
    muteHaptics: 'Sluk haptik',
    unmuteHaptics: 'Tænd haptik',
    openSettings: 'Åbn indstillinger',
    openStarmap: 'Åbn hukommelsesgraf',
    openKeybinds: 'Tastaturgenveje',
    layoutEditor: 'Layoutredigeringsprogram',
    layoutEditorTitle: 'Layouteditor — ⌘-klik nulstiller layoutet',
    minimize: 'Minimer',
    maximize: 'Maksimer',
    closeWindow: 'Luk'
  },
  keybinds: {
    title: 'Tastaturgenveje',
    subtitle: open => `Klik på en genvej for at ombinde den · ${open} genåbner denne panel.`,
    search: 'Søg genveje…',
    rebind: 'Ombind',
    reset: 'Nulstil til standard',
    resetAll: 'Nulstil alt',
    pressKey: 'Tryk på en tast…',
    set: 'indstil',
    conflictWith: label => `Også bundet til “${label}”`,
    categories: {
      composer: 'Komponist',
      profiles: 'Profiler',
      session: 'Session',
      navigation: 'Navigering',
      view: 'Visning'
    },
    actions: {
      'keybinds.openPanel': 'Åbn tastaturgenveje',
      'nav.commandPalette': 'Åbn kommandopalette',
      'nav.commandCenter': 'Åbn kommandocenter',
      'nav.settings': 'Åbn indstillinger',
      'nav.profiles': 'Åbn profiler',
      'nav.skills': 'Åbn færdigheder',
      'nav.messaging': 'Åbn meddelelser',
      'nav.artifacts': 'Åbn artefakter',
      'nav.cron': 'Åbn planlagte jobs',
      'nav.agents': 'Åbn agenter',
      'session.new': 'Ny session',
      'session.newTab': 'Ny session-fane',
      'session.newWindow': 'Nyt vindue',
      'session.next': 'Næste session',
      'session.prev': 'Forrige session',
      'session.slot.1': 'Skift til seneste session 1',
      'session.slot.2': 'Skift til seneste session 2',
      'session.slot.3': 'Skift til seneste session 3',
      'session.slot.4': 'Skift til seneste session 4',
      'session.slot.5': 'Skift til seneste session 5',
      'session.slot.6': 'Skift til seneste session 6',
      'session.slot.7': 'Skift til seneste session 7',
      'session.slot.8': 'Skift til seneste session 8',
      'session.slot.9': 'Skift til seneste session 9',
      'session.focusSearch': 'Søg sessioner',
      'session.togglePin': 'Fastgør / fjern fastgørelse af nuværende session',
      'workspace.newWorktree': 'Nyt worktree',
      'composer.focus': 'Fokusér composer',
      'composer.modelPicker': 'Åbn modelvælger',
      'composer.voice': 'Start / stop stemmesamtale',
      'view.toggleSidebar': 'Skift sessions sidepanel',
      'view.toggleRightSidebar': 'Skift filbrowser',
      'view.toggleReview': 'Skift gennemgangspanel',
      'view.showFiles': 'Vis filbrowser',
      'view.showTerminal': 'Skift terminal',
      'view.newTerminal': 'Ny terminal',
      'view.nextTerminal': 'Næste terminal',
      'view.prevTerminal': 'Forrige terminal',
      'view.closeTerminal': 'Luk terminal',
      'view.terminalSelection': 'Send terminalvalg til composer',
      'view.closeTab': 'Luk fane',
      'view.reopenTab': 'Genåbn lukket fane',
      'view.flipPanes': 'Skift sidepanel sider',
      'appearance.toggleMode': 'Skift lys / mørk',
      'profile.default': 'Skift til standardprofil',
      'profile.switch.1': 'Skift til profil 1',
      'profile.switch.2': 'Skift til profil 2',
      'profile.switch.3': 'Skift til profil 3',
      'profile.switch.4': 'Skift til profil 4',
      'profile.switch.5': 'Skift til profil 5',
      'profile.switch.6': 'Skift til profil 6',
      'profile.switch.7': 'Skift til profil 7',
      'profile.switch.8': 'Skift til profil 8',
      'profile.switch.9': 'Skift til profil 9',
      'profile.switch.10': 'Skift til profil 10',
      'profile.switch.11': 'Skift til profil 11',
      'profile.switch.12': 'Skift til profil 12',
      'profile.switch.13': 'Skift til profil 13',
      'profile.switch.14': 'Skift til profil 14',
      'profile.switch.15': 'Skift til profil 15',
      'profile.switch.16': 'Skift til profil 16',
      'profile.switch.17': 'Skift til profil 17',
      'profile.switch.18': 'Skift til profil 18',
      'profile.next': 'Næste profil',
      'profile.prev': 'Forrige profil',
      'profile.toggleAll': 'Skift alle-profiler visning',
      'profile.create': 'Opret profil',
      'composer.send': 'Send besked',
      'composer.newline': 'Indsæt ny linje',
      'composer.steer': 'Styr kørende tur',
      'composer.queue': 'Kø besked',
      'composer.sendQueued': 'Send næste køede tur',
      'composer.mention': "Referer filer, mapper, URL'er",
      'composer.slash': 'Skråstreg-kommandopalette',
      'composer.help': 'Hurtig hjælp',
      'composer.history': 'Cykel popover / historik',
      'composer.cancel': 'Luk popover · annuller kørsel'
    }
  },
  language: {
    label: 'Sprog',
    description: 'Vælg sprog til skrivebordsgrænsefladen.',
    saving: 'Gemmer sprog…',
    saveError: 'Opdatering af sprog mislykkedes',
    switchTo: 'Skift sprog',
    searchPlaceholder: 'Søg sprog…',
    noResults: 'Ingen sprog fundet'
  },
  settings: {
    closeSettings: 'Luk indstillinger',
    exportConfig: 'Eksportér konfiguration',
    importConfig: 'Importér konfiguration',
    resetToDefaults: 'Gendan standardindstillinger',
    resetConfirm: 'Gendan alle indstillinger til OpenAmers standarder?',
    exportFailed: 'Eksport mislykkedes',
    resetFailed: 'Gendannelse mislykkedes',
    nav: {
      providers: 'Udbydere',
      providerAccounts: 'Konti',
      providerApiKeys: 'API-nøgler',
      providerCustomEndpoints: 'Brugerdefinerede endpoints',
      gateway: 'Adgangsport',
      apiKeys: 'Værktøjer & nøgler',
      keybinds: 'Tastaturgenveje',
      keysTools: 'Værktøjer',
      keysSettings: 'Indstillinger',
      mcp: 'MCP',
      archivedChats: 'Arkiverede chats',
      about: 'Om',
      billing: 'Fakturering',
      notifications: 'Meddelelser',
      plugins: 'Udvidelser',
      groups: {
        chat: 'Chat og svar',
        connect: 'Adgang og nøgler',
        behavior: 'Adfærd',
        surface: 'Grænseflade',
        system: 'System'
      },
      appearanceViews: {
        display: 'Visning',
        language: 'Sprog',
        pet: 'Ledsager',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Hovedmodel',
        fallback: 'Reservemodeller',
        auxiliary: 'Hjælpemodeller',
        subagents: 'Underagenter',
        moa: 'Blanding af agenter'
      }
    },
    plugins: {
      title: 'Desktop-plugins',
      blurb:
        'UI-udvidelser indlæst i denne app — medfølger bygningen, eller placeret i desktop-plugins-mappen (herunder dem, OpenAmer skriver). Deaktivering afinstallerer et plugin live og overlever genstarter.',
      count: n => `${n} installeret`,
      openFolder: 'Åbn plugins-mappe',
      rescan: 'Genindlæs',
      reveal: 'Vis i filmanager',
      enable: 'Aktivér',
      disable: 'Deaktiver',
      failed: 'fejlet',
      empty: 'Ingen desktop-plugins installeret endnu.',
      kinds: {
        bundled: 'indbygget',
        disk: 'på disk',
        runtime: 'kørselstid'
      },
      manage: 'Administrer agent-plugins'
    },
    notifications: {
      title: 'Meddelelser',
      intro:
        'Native desktopmeddelelser, adskilt fra app-interne toast-meddelelser. Disse er enhedslokale — hver computer beholder sine egne indstillinger.',
      enableAll: 'Aktivér meddelelser',
      enableAllDesc: 'Hovedkontakt. Slå fra for at dempe alle meddelelser nedenfor.',
      focusedHint: 'Fuldførelsesadvarsler udløser kun, mens OpenAmer kører i baggrunden.',
      kinds: {
        approval: {
          label: 'Godkendelse nødvendig',
          description: 'En kommando venter på din godkendelse eller afvisning.'
        },
        input: {
          label: 'Input nødvendigt',
          description: 'OpenAmer stiller et spørgsmål eller har brug for en adgangskode eller hemmelighed.'
        },
        turnDone: {
          label: 'Svar klar',
          description: 'En tur afsluttedes, mens OpenAmer var i baggrunden.'
        },
        turnError: {
          label: 'Tur fejlede',
          description: 'En tur sluttede med en fejl.'
        },
        backgroundDone: {
          label: 'Baggrundsopgave fuldført',
          description: 'Baggrundsterminalkommando fuldført.'
        },
        credits: {
          label: 'Kreditalarmer',
          description: 'Kreditadgang er pauset eller genoprettet.'
        }
      },
      test: 'Send testmeddelelse',
      testTitle: 'OpenAmer',
      testBody: 'Meddelelser virker.',
      testSent: 'Test sendt. Hvis intet vises, tjek dine OS-meddelelsestilladelser og Fokus/Ikke forstyrr.',
      testUnsupported: 'Dette system understøtter ikke native meddelelser.',
      completionSoundTitle: 'Fuldførelseslyd',
      completionSoundDesc: 'Afspilles, når en agentrunde er færdig. Vælg en forindstilling og forhør den her.',
      completionSoundPreview: 'Forhør'
    },
    sections: {
      model: 'Modell',
      chat: 'Samtale',
      appearance: 'Udseende',
      workspace: 'Arbejdsområde',
      safety: 'Sikkerhed',
      memory: 'Hukommelse & kontekst',
      voice: 'Stemme',
      advanced: 'Avanceret'
    },
    searchPlaceholder: {
      about: 'Om OpenAmer Desktop',
      config: 'Søg indstillinger...',
      gateway: 'Gateway-forbindelse...',
      keys: 'Søg API-nøgler...',
      mcp: 'Søg MCP-servere...',
      sessions: 'Søg arkiverede sessioner...'
    },
    modeOptions: {
      light: {
        label: 'Lys',
        description: 'Lyse overflader'
      },
      dark: {
        label: 'Mørk',
        description: 'Arbejdsområde med lidt blænding'
      },
      system: {
        label: 'System',
        description: 'Følg systemets udseende'
      }
    },
    appearance: {
      title: 'Udseende',
      intro:
        'Dette er visningspræferencer kun for skrivebordet. Tilstanden styrer lysstyrken; temaet styrer accentpaletten og chatstilen.',
      colorMode: 'Farvetilstand',
      colorModeDesc: 'Vælg en fast tilstand, eller lad OpenAmer følge dine systemindstillinger.',
      toolViewTitle: 'Visning af værktøjskald',
      toolViewDesc: 'Produkt skjuler rå værktøjsdata; Teknisk viser fulstændig input/output.',
      uiScaleTitle: 'UI-skala',
      uiScaleDesc: (percent: number) =>
        `Skalerer tekst og kontroller i hele appen. Cmd/Ctrl med +, - og 0 virker også. Nuværende: ${percent}%.`,
      translucencyTitle: 'Vinduets gennemsigtighed',
      translucencyDesc: 'Se dit skrivebord gennem hele vinduet. Kun macOS og Windows.',
      backdropTitle: 'Chatbaggrund',
      backdropDesc: 'Det svage statuebillede bag samtalen.',
      embedsTitle: 'Indlejret indhold',
      embedsDesc:
        'Rige forhåndsvisninger indlæses fra tredjepartswebsteder (YouTube, X, …). Spørg viser en pladsholder, indtil du tillader hver enkelt; Altid indlæser automatisk; Fra beholder almindelige links.',
      embedsAsk: 'Spørg',
      embedsAlways: 'Altid',
      embedsOff: 'Fra',
      embedsReset: (count: number) => `Nulstil ${count} tilladt ${count === 1 ? 'tjeneste' : 'tjenester'}`,
      product: 'Produkt',
      productDesc: 'Venlig værktøjsaktivitet med kortfattede resuméer.',
      technical: 'Teknisk',
      technicalDesc: 'Inkluderer rå argumenter/resultater og detaljer på lavt niveau.',
      themeTitle: 'Tema',
      themeDesc: 'Kun skrivebordspaletter. Den valgte tilstand anvendes ovenpå.',
      themeProfileNote: profile => `Gemt for profilen ${profile} — hver profil beholder sit eget tema.`,
      installTitle: 'Installér fra VS Code',
      installDesc:
        'Indsæt et Marketplace-udvidelses-id (fx dracula-theme.theme-dracula) for at konvertere dets farvetema til en skrivebordspalet.',
      installPlaceholder: 'udgiver.udvidelse',
      installButton: 'Installér',
      installing: 'Installerer…',
      installError: 'Kunne ikke installere det tema.',
      installed: name => `Installerede “${name}”.`,
      removeTheme: 'Fjern tema',
      importedBadge: 'Importeret',
      pet: {
        title: 'Husdyr',
        intro:
          'Adopter en animeret petdex-maskot, der flyver over appen og reagerer på, hvad OpenAmer gør — løber, mens værktøjer kører, fejrer ved succes, surer ved fejl.',
        restartHint:
          'Husdyr har brug for en hurtig genstart — den kørende app startede, før denne funktion blev tilføjet. Luk og åbn OpenAmer igen, og kom så tilbage her.',
        on: 'På',
        off: 'Fra',
        scaleTitle: 'Størrelse',
        scaleDesc: 'Juster størrelsen på den flydende maskot. Gælder overalt med det samme.',
        roamTitle: 'Vandre',
        roamDesc: 'Lad kæledyret vandre i vinduet selv, når det er inaktivt.',
        chooseTitle: 'Vælg et kæledyr',
        chooseDesc: 'Valg installerer det (hvis nødvendigt) og gør det aktivt.',
        searchPlaceholder: 'Søg kæledyr…',
        unreachable: 'Kunne ikke nå petdex-galleriet. Tjek din forbindelse og åbn siden igen.',
        noMatch: query => `Ingen kæledyr matcher "${query}".`,
        installedTag: 'installeret',
        generatedTag: 'Genereret',
        countCapped: (cap, total) => `Viser ${cap} af ${total} — skriv for at indsnævre.`,
        count: n => `${n} ${n === 1 ? 'kæledyr' : 'kæledyr'}.`,
        uninstall: name => `Fjern ${name}`,
        delete: name => `Slet ${name}`,
        deleteTitle: name => `Slet ${name}?`,
        deleteBody: 'Dette sletter kæledyret permanent — det kan ikke geninstalleres.',
        deleteConfirm: 'Slet',
        rename: name => `Omdøb ${name}`,
        renameTitle: 'Omdøb kæledyr',
        renamePlaceholder: 'Navngiv dit kæledyr',
        renameSave: 'Gem',
        exportPet: name => `Eksporter ${name}`,
        adoptFailed: slug => `Kunne ikke adoptere ${slug}`,
        uninstallFailed: slug => `Kunne ikke afinstallere ${slug}`,
        renameFailed: slug => `Kunne ikke omdøbe ${slug}`,
        exportFailed: slug => `Kunne ikke eksportere ${slug}`,
        noneAvailable: 'Ingen dyr tilgængelige at tænde lige nu.',
        turnOnFailed: 'Kunne ikke tænde dyret.',
        turnOffFailed: 'Kunne ikke slukke dyret.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongrøn på sort — matrixterminal',
        ember: 'Varm karminsyn og bronze — smedevibes',
        midnight: 'Dyb blå-lilla med kølige accenter',
        mono: 'Ren gråskala — minimal og fokuseret',
        openamer: 'Glassneutrale med OpenAmer-blå accenter',
        'openamer-2026': 'Neutrale grå, næsten sorte handlinger, pill-komposer — standarden i 2026',
        slate: 'Kølig skiferblå — fokuseret udviklertema',
        'openamer-2027': 'Lagdelt papirlærred, obsidiansort, ét blåt signal — 2027-standarden'
      },
      themeSearchPlaceholder: 'Søg i dine temaer eller på VS Code Marketplace…',
      themeMarketplaceTag: 'Fra VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Skrivebord',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version utilgængelig',
      updates: 'Opdateringer',
      checkNow: 'Kontrollér nu',
      checking: 'Kontrollerer…',
      seeWhatsNew: 'Se hvad der er nyt',
      updateNow: 'Opdater nu',
      releaseNotes: 'Udgivelsesnoter',
      onLatest: 'Du er på den nyeste version.',
      installing: 'En opdatering installeres lige nu.',
      cantUpdate: 'Denne build kan ikke opdatere sig selv inde fra appen.',
      cantReach: 'Vi kunne ikke nå opdateringsserveren.',
      tapCheck: 'Tryk på "Kontrollér nu" for at søge opdateringer.',
      updateReady: count =>
        `En ny opdatering er klar (${count} ${count === 1 ? 'ændring' : 'ændringer'} inkluderet).`,
      lastChecked: age => `Sidst kontrolleret ${age}`,
      justNowSuffix: ' · lige nu',
      automaticUpdates: 'Automatiske opdateringer',
      automaticUpdatesDesc:
        'OpenAmer kontrollerer automatisk opdateringer i baggrunden og giver dig besked, når en er klar.',
      branchCommit: (branch, commit) => `Gren ${branch} · Commit ${commit}`,
      never: 'aldrig',
      justNow: 'lige nu',
      minAgo: count => `${count} min siden`,
      hoursAgo: count => `${count} timer siden`,
      daysAgo: count => `${count} dage siden`
    },
    config: {
      none: 'Ingen',
      noneParen: '(ingen)',
      builtinOnly: 'Kun indbygget',
      notSet: 'Ikke indstillet',
      commaSeparated: 'kommaseparerede værdier',
      loading: 'Indlæser OpenAmer-konfiguration...',
      emptyTitle: 'Intet at konfigurere',
      emptyDesc: 'Denne sektion har ingen justerbare indstillinger.',
      failedLoad: 'Indstillinger kunne ikke indlæses',
      autosaveFailed: 'Autogemning mislykkedes',
      imported: 'Konfiguration importeret',
      invalidJson: 'Ugyldig konfigurations-JSON',
      keepAwakeTitle: 'Hold computeren vågen',
      keepAwakeDesc:
        'Forhind maskinen i at sove længe eller over nat, så kørsler fortsætter. Skærmen kan stadig dimmes.'
    },
    credentials: {
      pasteKey: 'Indsæt nøgle',
      pasteLabelKey: label => `Indsæt ${label} nøgle`,
      optional: 'Valgfri',
      enterValueFirst: 'Indtast en værdi først.',
      couldNotSave: 'Kunne ikke gemme legitimationsoplysning.',
      remove: 'Fjern',
      getKey: 'Få en nøgle',
      saving: 'Gemmer'
    },
    envActions: {
      actionsFor: label => `Handlinger for ${label}`,
      credentialActions: 'Legitimationshandlinger',
      manageInKeys: 'Administrer i API-nøgler',
      docs: 'Dokumentation',
      hideValue: 'Skjul værdi',
      revealValue: 'Vis værdi',
      replace: 'Erstat',
      set: 'Angiv',
      clear: 'Ryd'
    },
    gateway: {
      loading: 'Indlæser gateway-indstillinger...',
      unavailableTitle: 'Gateway-indstillinger utilgængelige',
      unavailableDesc: 'Desktop IPC-broen eksponerer ikke gateway-indstillinger.',
      title: 'Gateway-forbindelse',
      envOverride: 'miljøoverride',
      intro:
        'OpenAmer Desktop starter sin egen lokale gateway som standard. Brug en fjern gateway, når du vil have denne app til at styre en allerede kørende OpenAmer-backend på en anden maskine eller bag en pålidelig proxy. Vælg en profil nedenfor for at give den sin egen fjern vært.',
      appliesTo: 'Gælder for',
      allProfiles: 'Alle profiler',
      defaultConnection: 'Standardforbindelse for hver profil uden eget override.',
      profileConnection: profile =>
        `Forbindelse bruges kun, når “${profile}” er den aktive profil. Vælg Brug standardgateway for at fjerne overskrivelsen.`,
      envOverrideTitle: 'Miljøvariabler styrer denne skrivebordssession.',
      envOverrideDesc:
        'Fjern OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN for at bruge den gemte indstilling nedenfor.',
      modeTitle: 'Forbindelsestilstand',
      localTitle: 'Lokal gateway',
      localDesc: 'Start en privat OpenAmer-backend på localhost. Det er standard og fungerer offline.',
      inheritTitle: 'Brug standardgateway',
      inheritDesc: 'Fjern denne profils overskrivelse og brug standardforbindelsen.',
      remoteTitle: 'Fjern gateway',
      remoteDesc: 'Forbind denne skrivebordsskal til en fjern OpenAmer-backend.',
      remoteAuthHint:
        'Hostede gateways bruger OAuth eller brugernavn og adgangskode; selvhostede kan bruge en sessionstoken.',
      cloudTitle: 'OpenAmer Sky',
      cloudDesc: 'Log ind én gang på OpenAmer Cloud og vælg blandt agenterne på din konto — ingen URL at indsætte.',
      cloudSignInTitle: 'OpenAmer Sky',
      cloudSignIn: 'Log ind på OpenAmer Cloud',
      cloudSignedIn: 'Logget ind på OpenAmer Cloud',
      cloudNeedsSignIn: 'Log ind på OpenAmer Cloud for at opdage agenterne på din konto.',
      cloudSignedInDesc: 'Du er logget ind. Vælg en agent nedenfor; sessionen opdateres automatisk.',
      cloudAgentsTitle: 'Dine agenter',
      cloudOrgPickerTitle: 'Vælg en organisation',
      cloudOrgSelect: 'Vælg',
      cloudOrgChange: 'Skift organisation',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudLoadingAgents: 'Indlæser dine agenter…',
      cloudNoAgents: {
        before: 'Ingen agenter fundet på denne konto. Opret en i ',
        linkText: 'OpenAmer-portal',
        after: ', så opdater.'
      },
      cloudRefresh: 'Opdater',
      cloudConnect: 'Forbind',
      cloudConnecting: 'Forbinder…',
      cloudDiscoverFailed: 'Kunne ikke indlæse dine OpenAmer Cloud-agenter',
      cloudConnectFailed: 'Kunne ikke oprette forbindelse til den agent',
      cloudSignInFailed: 'OpenAmer Cloud-logon mislykkedes',
      cloudSignedOutTitle: 'Logget af OpenAmer Cloud',
      cloudSignedOutMessage: 'Ryddede OpenAmer Cloud-sessionen.',
      cloudConnectedTitle: 'Forbundet',
      cloudConnectedPill: 'Forbundet',
      cloudConnectedTo: name => `Forbundet til ${name}.`,
      cloudAgentProvisioning: 'Klargør…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Fjern-URL',
      remoteUrlDesc: 'Basis-URL til fjern-dashboard-backend. Sti-præfikser understøttes, f.eks. /openamer.',
      probing: 'Tjekker, hvordan denne gateway godkender…',
      probeError: "Kunne ikke nå denne gateway endnu. Tjek URL'en — godkendelsesmetoden vises, når den svarer.",
      signedIn: 'Logget ind',
      signIn: 'Log ind',
      signOut: 'Log ud',
      signInWith: provider => `Log ind med ${provider}`,
      authTitle: 'Godkendelse',
      authSignedInPassword:
        'Denne gateway bruger brugernavn og adgangskode. Du er logget ind; sessionen opdateres automatisk.',
      authSignedInOauth: 'Denne gateway bruger OAuth. Du er logget ind; sessionen opdateres automatisk.',
      authNeedsPassword: 'Denne gateway bruger brugernavn og adgangskode. Log ind for at autorisere denne desktop-app.',
      authNeedsOauth: provider =>
        `Denne gateway bruger OAuth. Log ind med ${provider} for at autorisere denne desktop-app.`,
      tokenTitle: 'Sessionstoken',
      tokenDesc:
        'Dashboard-sessionstokenet brugt til REST- og WebSocket-adgang. Lad stå tomt for at beholde det gemte token.',
      existingToken: value => `Eksisterende token ${value}`,
      savedToken: 'gemt',
      pasteSessionToken: 'Indsæt sessionstoken',
      testRemote: 'Test fjern',
      saveForRestart: 'Gem til næste genstart',
      saveAndReconnect: 'Gem og genopret forbindelse',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Vis desktop.log i din filhåndtering — nyttigt, når gatewayen ikke starter.',
      openLogs: 'Åbn logge',
      incompleteTitle: 'Fjern gateway ufuldstændig',
      incompleteSignIn: 'Indtast en fjern URL og log ind før du skifter til fjern.',
      incompleteToken: 'Indtast en fjern URL og sessionstoken før du skifter til fjern.',
      incompleteSignInTest: 'Indtast en fjern URL og log ind før test.',
      incompleteTokenTest: 'Indtast en fjern URL og sessionstoken før test.',
      enterUrlFirst: 'Indtast en fjern URL først.',
      restartingTitle: 'Gateway-forbindelse genstarter',
      savedTitle: 'Gateway-indstillinger gemt',
      restartingMessage:
        'OpenAmer Desktop vil genoprette forbindelse ved hjælp af de gemte indstillinger — skallen forbliver åben.',
      savedMessage: 'Gemt til næste genstart.',
      connectedTo: (baseUrl, version) => `Forbundet til ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Fjern gateway nåelig',
      signedOutTitle: 'Logget af',
      signedOutMessage: 'Fjernede fjern gateway-session.',
      failedLoad: 'Gateway-indstillinger kunne ikke indlæses',
      signInFailed: 'Logon mislykkedes',
      signOutFailed: 'Log af mislykkedes',
      testFailed: 'Test af fjern gateway mislykkedes',
      applyFailed: 'Kunne ikke anvende gateway-indstillinger',
      saveFailed: 'Kunne ikke gemme gateway-indstillinger',
      sshTitle: 'Opret forbindelse via SSH',
      sshDesc:
        'OpenAmer startes på fjernmaskinen via SSH og tunneleres til denne app — intet at starte eller eksponere selv. Kræver fungerende nøglebaseret SSH-adgang til værten.',
      sshTrustHint: 'Den første vist værtnøgle er tillid og fastgjort; senere ændringer fejler lukket.',
      sshHostTitle: 'Vært',
      sshHostDesc: 'bruger@vært, eller et Vært-alias fra ~/.ssh/config.',
      sshHostPick: 'Vælg en vært…',
      sshHostPickTitle: 'Vært',
      sshHostPickDesc: 'Et Vært-alias fra ~/.ssh/config, eller Brugerdefineret for at skrive en.',
      sshHostCustom: 'Brugerdefineret (indtast manuelt)…',
      sshUserTitle: 'Bruger',
      sshUserDesc: 'Tom = ~/.ssh/config eller din nuværende bruger.',
      sshUserPlaceholder: 'fra ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tom = 22 eller porten fra ~/.ssh/config.',
      sshKeyTitle: 'Identitetsfil',
      sshKeyDesc: 'Sti til privat nøgle. Tom = ssh-agent eller ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-sti (valgfri)',
      sshOpenAmerPathDesc: 'Fuld sti til den eksterne openamer-binær. Tom = auto-detekter.',
      sshOpenAmerPathPlaceholder: 'auto-detekter',
      sshTestConnection: 'Test SSH',
      sshConnect: 'Forbind',
      sshButtonsHint: 'Gem gælder ved næste start. Forbind genopretter nu.',
      sshReachable: (host, platform) => `Nået: ${host} (${platform}) — OpenAmer fundet`,
      sshIncompleteHost: 'Indtast en SSH-vært før forbindelse.',
      sshErrUnreachable: 'Kunne ikke nå den vært via SSH. Kontroller vært, port og netværk.',
      sshErrAuth:
        'SSH-godkendelse mislykkedes. Indlæs din nøgle i ssh-agent (ssh-add) eller angiv en IdentityFile i ~/.ssh/config — OpenAmer kører ssh ikke-interaktivt.',
      sshErrHostKey:
        'Værtens nøgle er ÆNDRET siden sidste forbindelse. Bekræft at det er forventet, kør derefter ssh-keygen -R <vært> og forbind igen.',
      sshErrNotInstalled:
        'OpenAmer er ikke installeret på den eksterne vært. Installér det der (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eller angiv OpenAmer-stien.',
      sshErrPlatform:
        'Uunderstøttet ekstern platform. OpenAmer Desktop SSH-understøtter Linux, macOS og Windows som eksterne værter.',
      sshErrTimeout: 'SSH-forbindelse timeout. Værten kan være uopnåelig eller i sovetilstand.',
      sshErrUpdateRequired: 'Opdater OpenAmer på den eksterne vært før forbindelse med Desktop SSH.',
      sshErrUnknown: 'SSH-forbindelse mislykkedes.'
    },
    keys: {
      loading: 'Indlæser API-nøgler og legitimationsoplysninger...',
      failedLoad: 'API-nøgler kunne ikke indlæses',
      empty: 'Intet konfigureret i denne kategori endnu.'
    },
    mcp: {
      loading: 'Indlæser MCP-servere...',
      failedLoad: 'MCP-konfiguration kunne ikke indlæses',
      nameRequiredTitle: 'Navn påkrævet',
      nameRequiredMessage: 'Giv denne MCP-server en konfigurationsnøgle.',
      objectRequired: 'Serverkonfiguration skal være et JSON-objekt',
      invalidJson: 'Ugyldigt MCP JSON',
      saveFailed: 'Gemning mislykkedes',
      removeFailed: 'Fjernelse mislykkedes',
      gatewayUnavailableTitle: 'Gateway ikke tilgængelig',
      gatewayUnavailableMessage: 'Genopret forbindelse til gatewayen før genindlæsning af MCP.',
      reloadedTitle: 'MCP-værktøjer genindlæst',
      reloadedMessage: 'Nye værktøjsskemaer gælder for nye turer.',
      reloadFailed: 'MCP-genindlæsning mislykkedes',
      savedTitle: 'MCP-server gemt',
      savedMessage: name => `${name} træder i kraft efter MCP-genindlæsning.`,
      newServer: 'Ny server',
      reload: 'Genindlæs MCP',
      reloading: 'Genindlæser...',
      emptyTitle: 'Ingen MCP-servere',
      emptyDesc: 'Tilføj en stdio- eller HTTP-server for at udstille MCP-værktøjer.',
      disabled: 'deaktiveret',
      editServer: 'Rediger server',
      name: 'Navn',
      serverJson: 'Server-JSON',
      remove: 'Fjern',
      saveServer: 'Gem server',
      test: 'Test forbindelse',
      testing: 'Tester...',
      testOk: count => `Forbundet — ${count} ${count === 1 ? 'værktøj' : 'værktøjer'} tilgængeligt`,
      testFailed: 'Forbindelse mislykkedes',
      enableServer: name => `Aktivér ${name}`,
      disableServer: name => `Deaktiver ${name}`,
      serverEnabled: name => `${name} aktiveret — gælder for nye sessioner.`,
      serverDisabled: name => `${name} deaktiveret — gælder for nye sessioner.`,
      toggleFailed: name => `Kunne ikke skifte ${name}`,
      tabServers: 'Servere',
      tabCatalog: 'Katalog',
      catalogLoading: 'Indlæser MCP-katalog...',
      catalogLoadFailed: 'MCP-kataloget kunne ikke indlæses',
      catalogEmpty: 'Ingen katalogposter tilgængelige.',
      catalogInstalled: 'Installeret',
      catalogEnabled: 'Aktiveret',
      catalogNeedsInstall: 'Kræver build',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installerer...',
      catalogInstallStarted: name => `Installerer ${name}... gælder for nye sessioner, når det er færdigt.`,
      catalogInstallFailed: name => `Kunne ikke installere ${name}`,
      catalogEnvPrompt: name => `${name} kræver legitimationsoplysninger`,
      catalogEnvRequired: 'Udfyld de påkrævede værdier før installation.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktiveret`,
      statusConnecting: 'Opretter forbindelse…',
      statusNeedsAuth: 'Kræver godkendelse',
      statusError: 'Fejl',
      statusOff: 'Fra',
      allServers: 'Alle servere',
      authenticatedTitle: 'Godkendt',
      authenticatedMessage: (server, count) => `${server}: ${count} værktøjer`,
      waitingForBrowser: 'Venter på browser…',
      authenticate: 'Godkend',
      unsavedConnect: 'Ugemt — gem mcp.json for at forbinde.',
      enableTool: tool => `Aktivér ${tool}`,
      disableTool: tool => `Deaktiver ${tool}`,
      noOutput: 'Ingen output endnu.'
    },
    model: {
      loading: 'Indlæser modelkonfiguration...',
      appliesDesc: 'Gælder for nye sessioner. Brug modelvælgeren i composer til at skifte den aktive chat.',
      provider: 'Udbyder',
      model: 'Modell',
      applying: 'Anvender...',
      defaultsLabel: 'Standarder',
      reasoning: 'Resonering',
      reasoningOff: 'Fra',
      defaultsFailed: 'Kunne ikke gemme modelstandarder',
      auxiliaryTitle: 'Hjælpemodeller',
      resetAllToMain: 'Nulstil alle til hoved',
      auxiliaryDesc:
        'Hjælpeopgaver kører på hovedmodellen som standard. Tildel en dedikeret model til en opgave for at overstyre.',
      setToMain: 'Angiv til hoved',
      change: 'Skift',
      autoUseMain: 'auto · brug hovedmodel',
      providerDefault: '(udbyderstandard)',
      fallbackAdd: 'Tilføj fallback',
      fallbackEmpty: 'Ingen fallback-modeller — standardmodellen bruges, medmindre den fejler.',
      notInCatalog: 'er ikke i udbyderens modelliste – kald kan falde tilbage til backup.',
      tasks: {
        vision: {
          label: 'Syn',
          hint: 'Billedanalyse'
        },
        web_extract: {
          label: 'Webudtræk',
          hint: 'Sideopsummering'
        },
        compression: {
          label: 'Komprimering',
          hint: 'Kontekstkomprimering'
        },
        skills_hub: {
          label: 'Færdighedshub',
          hint: 'Færdighedssøgning'
        },
        approval: {
          label: 'Godkendelse',
          hint: 'Smart auto-godkendelse'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP værktøjsrouting'
        },
        title_generation: {
          label: 'Titelgenerering',
          hint: 'Sessionstitler'
        },
        curator: {
          label: 'Kurator',
          hint: 'Færdighedsbrugsreview'
        }
      },
      moaDesc:
        'Konfigurer navngivne forudindstillinger, der vises som modeller under Mixture of Agents-provideren. Aggregatoren er den handlende model – den kører hvert trin i værktøjsløkken, og størstedelen af kørselens omkostninger faktureres til dens provider.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'opgave' : 'opgaver'} (${names}) kører stadig på ${provider}, ikke din primære model.`,
      otherProviders: 'andre providere',
      setDefault: 'Angiv som standard',
      addPreset: 'Tilføj forudindstilling',
      addReference: 'Tilføj referencemodel',
      aggregator: 'Samler'
    },
    providers: {
      connectAccount: 'Tilslut en konto',
      haveApiKey: 'Har du i stedet en API-nøgle?',
      intro:
        'Log ind med et abonnement – ingen API-nøgle at kopiere. OpenAmer kører browser-loginden for dig, her i appen.',
      connected: 'Tilsluttet',
      collapse: 'Fold sammen',
      connectAnother: 'Tilslut en anden udbyder',
      otherProviders: 'Andre udbydere',
      disconnect: 'Frakobl',
      disconnectInTerminal: 'Frakobl (kører fjernelseskommandoen i terminalen)',
      removeConfirm: provider => `Fjern ${provider}?`,
      removeExternalGeneric: provider => `${provider} administreres af sin egen CLI – fjern den der.`,
      removeKeyManaged: provider => `${provider} er konfigureret fra en API-nøgle. Fjern den fra API-nøgler.`,
      removeTerminalConfirm: (provider, command) =>
        `Frakobl ${provider}? Dette kører "${command}" i terminalen for at slette legitimationsoplysningen.`,
      removeTerminalRunning: provider => `Kører ${provider} frakobling i terminalen…`,
      removedTitle: 'Konto fjernet',
      removedMessage: provider => `${provider} blev fjernet.`,
      failedRemove: provider => `Kunne ikke fjerne ${provider}`,
      noProviderKeys: 'Ingen udbyder-API-nøgler tilgængelige.',
      searchKeys: 'Søg udbyder…',
      noKeysMatch: 'Ingen udbyder matcher din søgning.',
      localEndpoint: {
        title: 'Lokal / brugerdefineret endpoint',
        description: 'Pege OpenAmer på en vilkårlig OpenAI-kompatibel endpoint (Zyphra, vLLM, llama.cpp, Ollama osv.).'
      },
      loading: 'Indlæser udbyder…'
    },
    sessions: {
      loading: 'Indlæser arkiverede sessioner…',
      archivedTitle: 'Arkiverede sessioner',
      archivedIntro:
        'Arkiverede chats er skjult fra sidebaren, men beholder alle deres beskeder. Ctrl/⌘-klik på en chat i sidebaren for at arkivere den.',
      emptyArchivedTitle: 'Intet arkiveret',
      emptyArchivedDesc: 'Arkiver en chat for at skjule den her.',
      unarchive: 'Gendan',
      deletePermanently: 'Slet permanent',
      messages: count => `${count} ${count === 1 ? 'besked' : 'beskeder'}`,
      restored: 'Gendannet',
      deleteConfirm: title => `Slet "${title}" permanent? Dette kan ikke fortrydes.`,
      autoArchiveTitle: 'Auto-arkiver inaktive chats',
      autoArchiveDesc:
        'Arkiver automatisk chats, du ikke har rørt i en stykke tid. Fastgjorte chats arkiveres aldrig, og intet slettes – arkiverede chats flyttes bare her.',
      autoArchiveDaysLabel: 'Arkiver efter',
      autoArchiveDaysUnit: 'dage med inaktivitet',
      autoArchiveFailed: 'Kunne ikke opdatere auto-arkivering',
      defaultDirTitle: 'Standard projektmappe',
      defaultDirDesc:
        'Nye sessioner starter i denne mappe, medmindre du vælger en anden. Lad den være udefineret for at bruge din hjemmemappe.',
      defaultDirUpdated: 'Standard projektmappe opdateret – start en ny chat (Ctrl/⌘+N) for at træde i kraft',
      defaultsTo: label => `Standard er ${label}.`,
      change: 'Ændre',
      choose: 'Vælg',
      clear: 'Ryd',
      notSet: 'Ikke indstillet',
      failedLoad: 'Kunne ikke indlæse arkiverede sessioner',
      unarchiveFailed: 'Gendan fra arkiv mislykkedes',
      deleteFailed: 'Sletning mislykkedes',
      updateDirFailed: 'Kunne ikke opdatere standardmappe',
      clearDirFailed: 'Kunne ikke rydde standardmappe'
    },
    toolsets: {
      loadingConfig: 'Indlæser konfiguration',
      savedTitle: 'Legitimationsoplysninger gemt',
      savedMessage: key => `${key} opdateret.`,
      removedTitle: 'Legitimationsoplysninger fjernet',
      removedMessage: key => `${key} fjernet.`,
      failedSave: key => `Kunne ikke gemme ${key}`,
      failedRemove: key => `Kunne ikke fjerne ${key}`,
      failedReveal: key => `Kunne ikke afsløre ${key}`,
      removeConfirm: key => `Fjern ${key} fra .env?`,
      set: 'Angivet',
      notSet: 'Ikke angivet',
      selectedTitle: 'Udbyder valgt',
      selectedMessage: provider => `${provider} er nu aktiv.`,
      failedSelect: provider => `Kunne ikke vælge ${provider}`,
      failedLoad: 'Værktøjskonfiguration kunne ikke indlæses',
      noProviderOptions:
        'Dette værktøjssæt har ingen udbyderindstillinger — aktiver det, og det virker med din nuværende opsætning.',
      noProviders: 'Ingen udbyder er tilgængelige for dette værktøjssæt lige nu.',
      ready: 'Klar',
      needsSignIn: 'Kræver log ind',
      needsSetup: 'Kræver opsætning',
      openamerIncluded: 'Inkluderet med et OpenAmer-abonnement — log ind på OpenAmer Portal for at aktivere.',
      openamerAuthNeededTitle: 'Log ind på OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} er gemt, men aktiveres ikke, før du logger ind på OpenAmer Portal.`,
      openamerAuthSignIn: 'Log ind',
      openamerAuthDoneTitle: 'OpenAmer Portal forbundet',
      openamerAuthDoneMessage: 'Dine abonnements-backends er nu aktive.',
      openamerAuthFailed: 'Log ind på OpenAmer Portal blev ikke fuldført',
      noApiKeyRequired: 'Ingen API-nøgle kræves.',
      postSetupHint: step =>
        `Denne backend kræver en engangsinstallation (${step}). Kører på denne maskine — kan tage et par minutter.`,
      postSetupInstalledHint: 'Installeret. Kør opsætning igen kun hvis noget er defekt.',
      postSetupRun: 'Kør opsætning',
      postSetupRerun: 'Kør opsætning igen',
      postSetupInstalled: 'Installeret',
      postSetupRunning: 'Installerer…',
      postSetupStarting: 'Starter…',
      postSetupCompleteTitle: 'Opsætning fuldført',
      postSetupCompleteMessage: step => `${step} installeret.`,
      postSetupErrorTitle: 'Opsætning afsluttet med fejl',
      postSetupErrorMessage: step => `Tjek ${step} loggen.`,
      postSetupFailed: step => `Kunne ikke køre ${step} opsætning`,
      webSearchActive: backend => `Søg: ${backend}`,
      webExtractActive: backend => `Udpak: ${backend}`,
      webCapabilityUnset: 'ikke indstillet',
      webUseForSearch: 'Brug til søgning',
      webUseForExtract: 'Brug til udpakning',
      webUsedForSearch: 'Søgebackend',
      webUsedForExtract: 'Udpakningsbackend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} håndterer nu web ${capability}.`,
      failedSelectCapability: provider => `Kunne ikke indstille ${provider}`,
      loadingModels: 'Indlæser modelkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeller'}`,
      modelInUse: 'I brug',
      modelDefault: 'standard',
      modelInactiveHint: 'Vælg denne backend først for at ændre dens model.',
      modelSelectedTitle: 'Model valgt',
      modelSelectedMessage: model => `${model} gælder for nye sessioner.`,
      failedSelectModel: model => `Kunne ikke vælge ${model}`,
      terminalBackend: {
        sectionTitle: 'Udførelsesk backend',
        loading: 'Tjekker udførelsesk backends…',
        failedLoad: 'Kunne ikke indlæse terminal backends',
        ready: 'Klar',
        needsSetup: 'Kræver opsætning',
        unavailable: 'Ikke tilgængelig',
        inUse: 'I brug',
        selectedTitle: 'Backend valgt',
        selectedMessage: backend => `Terminalkommandoer kører nu via ${backend}. Gælder for nye sessioner.`,
        failedSelect: backend => `Kunne ikke vælge ${backend}`,
        needsSetupHint: 'Du kan vælge denne backend nu — kommandoer mislykkes indtil opsætningen er færdig.'
      }
    },
    customEndpoints: {
      title: 'Brugerdefinerede endpoints',
      delete: 'Slet endpoint',
      emptyTitle: 'Ingen brugerdefinerede endpoints',
      emptyDesc: 'Tilføj et OpenAI-kompatibelt endpoint nedenfor.',
      providerId: 'Udbyder-ID',
      endpointUrl: 'Endpoint-URL',
      defaultModel: 'Standardmodel',
      apiKey: 'API-nøgle',
      useForNewChats: 'Brug til nye chats',
      discover: 'Find modeller',
      newEndpoint: 'Nyt endpoint'
    },
    computerUse: {
      checking: 'Tjekker Computer Use-status…',
      installHint: 'Installer cua-driver-backend nedenfor for at styre denne maskine.',
      screenRecording: 'Skærmoptagelse',
      driverHealth: 'Driverstatus',
      ready: 'Computer Use er klar. Bed agenten om at fange en app og klikke rundt.'
    },
    uninstall: {
      dangerZone: 'Farezone',
      confirm: 'Bekræft afinstallation',
      action: 'Afinstaller OpenAmer',
      guiTitle: 'Afinstaller kun Chat-GUI',
      guiDesc: 'Fjern denne skrivebordsapp. OpenAmer-agenten, din konfiguration og dine chats bevares.',
      guiConsequence: "skrivebords-Chat-GUI'en (denne app og dens data)",
      liteTitle: 'Afinstaller GUI + agent, behold mine data',
      liteDesc:
        'Fjern appen og OpenAmer-agenten, men behold konfiguration, chats og hemmeligheder til en senere geninstallation.',
      liteConsequence: "Chat-GUI'en og OpenAmer-agenten (konfiguration, chats og hemmeligheder bevares)",
      fullTitle: 'Afinstaller alt',
      fullDesc:
        'Fjern appen, agenten og alle brugerdata - konfiguration, chats, planlagte job, hemmeligheder, logfiler.',
      fullConsequence: "ALT – chat-GUI'en, OpenAmer-agenten og alle dine konfigurationer, chats, hemmeligheder og logs"
    },
    billingUi: {
      threshold: 'Tærskel',
      thresholdAria: 'Tærskel for automatisk genopfyldning',
      reloadTo: 'Genopfyld til',
      reloadToAria: 'Genopfyldningsbeløb',
      turnOffQuestion: 'Sluk for automatisk genopfyldning?',
      turnOff: 'Sluk',
      disable: 'Deaktiver',
      openVerification: 'Åbn bekræftelsesside',
      dismiss: 'Afvis',
      waiting: 'Venter på bekræftelseslink…',
      verifyToContinue: 'Bekræft for at fortsætte',
      openPortal: 'Åbn portal',
      currentPlan: 'Nuværende plan',
      scheduled: 'Planlagt',
      downgrade: 'Nedgrader',
      backToBilling: 'Tilbage til fakturering',
      plans: 'Planer',
      noPlans: 'Der er ingen planer at skifte til lige nu.',
      tryAgain: 'Prøv igen'
    },
    memoryProvider: {
      loadFailed: error => `Indstillinger for hukommelsesudbyder kunne ikke indlæses: ${error}`,
      retry: 'Prøv igen',
      loading: 'Indlæser indstillinger for hukommelsesudbyder...',
      settingsTitle: label => `Indstillinger for ${label}`,
      pillSet: label => `Indstil ${label}`,
      pillUnset: label => `${label} ikke angivet`,
      fullConfig: 'Fuld konfiguration…'
    }
  },
  skills: {
    tabSkills: 'Færdigheder',
    tabToolsets: 'Værktøjer',
    tabMcp: 'MCP',
    tabHub: 'Gennemse Hub',
    all: 'Alle',
    searchSkills: 'Søg færdigheder...',
    searchToolsets: 'Søg værktøjer...',
    refresh: 'Opdater færdigheder',
    refreshing: 'Opdaterer færdigheder',
    loading: 'Indlæser funktioner...',
    noSkillsTitle: 'Ingen færdigheder fundet',
    noSkillsDesc: 'Prøv et bredere søg eller en anden kategori.',
    noToolsetsTitle: 'Ingen værktøjssæt fundet',
    noToolsetsDesc: 'Prøv en bredere søgning.',
    noDescription: 'Ingen beskrivelse.',
    configured: 'Konfigureret',
    needsKeys: 'Kræver nøgler',
    visionModelHint:
      'Vision bruger din auxiliare modelkonfiguration – det billedkompatible model vælges der, ikke pr. udbyder her.',
    visionModelLink: 'Vælg vision-model i Indstillinger → Modeller',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} værktøjssæt aktiveret`,
    configureToolset: label => `Konfigurer ${label}`,
    toggleToolset: label => `Skift ${label} værktøjssæt`,
    skillsLoadFailed: 'Færdigheder kunne ikke indlæses',
    toolsetsRefreshFailed: 'Værktøjssæt kunne ikke opdateres',
    skillEnabled: 'Færdighed aktiveret',
    skillDisabled: 'Færdighed deaktiveret',
    toolsetEnabled: 'Værktøjssæt aktiveret',
    toolsetDisabled: 'Værktøjssæt deaktiveret',
    appliesToNewSessions: name => `${name} gælder for nye sessioner.`,
    failedToUpdate: name => `Kunne ikke opdatere ${name}`,
    sortMostUsed: 'Mest brugt',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Mest brugt',
    sortLeastUsedAsc: '↑ Mindst brugt',
    enableAll: 'Aktiver alle',
    disableAll: 'Deaktiver alle',
    disableUnused: 'Deaktiver ubrugte',
    bulkUpdated: count => `Opdateret ${count} ${count === 1 ? 'element' : 'elementer'} for nye sessioner.`,
    bulkNoChange: 'Intet at ændre.',
    usageCount: count => `brugt ${count}×`,
    provenance: {
      agent: 'Lært',
      bundled: 'Indbygget',
      hub: 'Knudepunkt'
    },
    emptyNoneFound: noun => `Ingen ${noun} fundet`,
    emptyNothingMatches: query => `Intet matcher “${query}”.`,
    emptyNoneAvailable: noun => `Ingen ${noun} tilgængelig endnu.`,
    changesApplyNewSessions: 'Ændringer gælder for nye sessioner.',
    skillUpdated: 'Færdighed opdateret',
    edit: 'Rediger',
    archive: 'Arkiver',
    skillArchivedTitle: 'Færdighed arkiveret',
    skillArchivedMessage: 'Gendanbart via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Søg i færdighedshubben',
      search: 'Søg',
      searching: 'Søger...',
      connectingHubs: 'Forbinder til færdighedshubber...',
      connectedHubs: 'Forbundne hubber:',
      featured: 'Udvalgte færdigheder',
      landingHint:
        'Søg i hubben for at finde installérbare færdigheder fra det officielle indeks, GitHub og community.',
      noResults: 'Ingen matchende færdigheder fundet i hubben.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultat' : 'resultater'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Timeout: ${sources}`,
      installed: 'Installeret',
      install: 'Installer',
      installing: 'Installerer...',
      uninstall: 'Fjern',
      uninstalling: 'Fjerner...',
      updateAll: 'Opdatering installeret',
      updating: 'Opdaterer...',
      preview: 'Forhåndsvisning',
      scan: 'Skanning',
      scanning: 'Scanner...',
      close: 'Luk',
      files: 'Filer',
      noReadme: 'Denne færdighed har ingen SKILL.md-forhåndsvisning.',
      trust: {
        builtin: 'indbygget',
        trusted: 'betroet',
        community: 'fællesskab'
      },
      verdictSafe: 'Sikker',
      verdictCaution: 'Advarsel',
      verdictDangerous: 'Farlig',
      policyAllow: 'Installation tilladt',
      policyAsk: 'Gennemse før installation',
      policyBlock: 'Installation blokeret af politik',
      findings: count => `${count} ${count === 1 ? 'fund' : 'fund'}`,
      noFindings: 'Ingen sikkerhedsmæssige fund.',
      installStarted: name => `Installerer ${name}...`,
      uninstallStarted: name => `Fjerner ${name}...`,
      updateStarted: 'Opdaterer installerede færdigheder...',
      actionFailed: 'Færdighedshandling mislykkedes',
      actionLog: 'Handlingslog',
      loadFailed: 'Færdighedshub kunne ikke indlæses',
      previewFailed: 'Færdighedsforvisning mislykkedes',
      scanFailed: 'Sikkerhedsscanning mislykkedes',
      searchFailed: 'Hub-søgning mislykkedes'
    },
    tabPlugins: 'Udvidelser',
    searchPlugins: 'Søg efter plugins...',
    pluginsCount: n => `${n} udvidelser`,
    pluginsEmptyTitle: 'Ingen plugins fundet',
    pluginsEmptyDesc:
      'Installer et fra et Git-repository ovenfor — agent-plugins forbliver inaktive, indtil de aktiveres.',
    pluginsNoMatch: 'Ingen plugins matcher denne søgning',
    pluginsLoadFailed: 'Kunne ikke indlæse plugins',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installeret`,
    pluginsInstallFailed: 'Installation mislykkedes',
    pluginsInstallPlaceholder: 'ejer/repo eller https://github.com/ejer/repo',
    pluginsRescan: 'Genindlæs',
    pluginsRescanFailed: 'Genindlæsning mislykkedes',
    pluginsStatusDisabled: 'deaktiveret',
    pluginsStatusEnabled: 'aktiveret',
    pluginsSearchFailed: 'GitHub-søgning mislykkedes',
    pluginsDiscoverAction: query => `Søg på GitHub efter "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorier tagget med openamer-plugin for "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Intet på GitHub for "${query}" — søgningen finder kun repositories med emnet openamer-plugin, og ikke-autentificeret GitHub-søgning er hastighedsbegrænset. Installer i stedet en præcis ejer/repo ovenfor.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Kunne ikke ændre plugin-tilstanden'
  },
  starmap: {
    title: 'Hukommelsesgraf',
    subtitle: (nodes, clusters) => `${nodes} færdigheder på tværs af ${clusters} kategorier`,
    close: 'Luk hukommelsesgraf',
    refresh: 'Opdater',
    memory: 'Hukommelse',
    filterAll: 'Alle',
    filterUsed: 'Brugt',
    filterLearned: 'Lært',
    viewGraph: 'Graf',
    loadFailed: 'Kunne ikke indlæse hukommelsesgraf',
    loading: 'Indlæser…',
    emptyTitle: 'Intet lært endnu',
    emptyDesc: 'Når OpenAmer bygger færdigheder og hukommelser til dit arbejde, vises de her.',
    share: 'Del kort',
    shareHint:
      'Kopier koden for at dele dette kort, eller indsæt en for at indlæse. Den indeholder kun layoutet, ikke din hukommelse eller færdighedstekst.',
    shareTitle: 'Importer / eksporter kort',
    sharePlaceholder: 'Indsæt en kortkode…',
    copy: 'Kopier kortkode',
    copied: 'Kopieret!',
    importMap: 'Importer et kort',
    importBtn: 'Indlæs',
    importEmpty: 'Indsæt en kortkode for at indlæse den.',
    importSuccess: nodes => `Indlæste et kort med ${nodes} ${nodes === 1 ? 'node' : 'noder'}.`,
    importedBadge: 'importeret kort',
    resetToMine: 'Tilbage til mit kort'
  },
  agents: {
    close: 'Luk agenter',
    title: 'Opret træ',
    subtitle: 'Live underagent-aktivitet for nuværende tur.',
    emptyTitle: 'Ingen live underagenter',
    emptyDesc: 'Når en tur delegerer arbejde, streamer underagenter deres fremskridt her.',
    running: 'Kører',
    failed: 'Mislykkedes',
    done: 'Færdig',
    streaming: 'Strømning',
    files: 'Filer',
    moreFiles: count => `+${count} flere filer`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbejdere`,
    workersActive: count => `${count} aktive`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenter'}`,
    activeCount: count => `${count} aktive`,
    failedCount: count => `${count} mislykkedes`,
    toolsCount: count => `${count} værktøjer`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `opdateret ${age}`,
    ageNow: 'nu',
    ageSeconds: seconds => `${seconds}s siden`,
    ageMinutes: minutes => `${minutes}m siden`,
    ageHours: hours => `${hours}h siden`,
    ageDays: days => `${days}d siden`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sek`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Luk kommandocenter',
    paletteTitle: 'Kommandopalette',
    back: 'Tilbage',
    searchPlaceholder: 'Søg sessioner, visninger og handlinger',
    goTo: 'Gå til',
    goToSession: 'Gå til session',
    branches: 'Brancher',
    commands: 'Kommandoer',
    startInBranch: branch => `Ny samtale i ${branch}`,
    commandCenter: 'Kommandocenter',
    appearance: 'Udseende',
    settings: 'Indstillinger',
    changeTheme: 'Skift tema',
    changeColorMode: 'Skift farvetilstand…',
    pets: {
      title: 'Husdyr',
      placeholder: 'Søg dyr…',
      loading: 'Indlæser petdex-galleri…',
      error: 'Kunne ikke nå petdex-galleriet.',
      staleBackend: "Genstart OpenAmer for at bruge dyr — backend'en er ældre end denne funktion.",
      empty: 'Ingen matchende dyr.',
      turnOff: 'Slå fra',
      turnOn: 'Slå til',
      installed: 'Installeret',
      generatedTag: 'Genereret',
      adoptFailed: 'Kunne ikke adoptere det dyr.',
      toggleFailed: 'Kunne ikke skifte dyret.',
      noneAvailable: 'Ingen dyr tilgængelige — vælg en nedenfor for at installere.'
    },
    generatePet: {
      title: 'Generer et dyr',
      placeholder: 'Beskriv et dyr for at generere…',
      promptHint: 'Skriv en beskrivelse, tryk så Enter for at udkaste fire looks.',
      readyHint: 'Tryk Enter for at udkaste fire looks fra din beskrivelse.',
      generate: 'Generer',
      generating: 'Genererer…',
      retry: 'Prøv igen',
      hatch: 'Klak',
      spawning: 'Oprettes…',
      hatching: 'Klakker dit dyr…',
      hatchingSub: 'Giver det liv…',
      hatched: 'Det klakkede!',
      hatchRow: (_state, done, total) => `Tegner frame ${done} af ${total}…`,
      hatchComposing: 'Sætter det sammen…',
      hatchSaving: 'Næsten færdig…',
      namePlaceholder: 'Navngiv din kæledyr',
      staleBackend: 'Opdater OpenAmer for at generere kæledyr.',
      backgroundHint: 'Du kan lukke dette — OpenAmer meddeler, når det er færdigt.',
      slowProviderHint: 'Dette kan tage flere minutter',
      remix: 'Remiks',
      remixConfirmTitle: 'Remix dette udseende?',
      remixConfirmBody: 'Dette genererer et nyt sæt udkast ud fra dette som udgangspunkt. Det kan tage flere minutter.',
      genericError: 'Generering mislykkedes — prøv igen eller vælg et forslag.',
      referenceImageTooLarge: 'Referencebilledet er for stort. Brug et under 16 MB.',
      referenceImageInvalid: 'Kunne ikke læse det referencebillede. Prøv en PNG, JPG, WebP eller GIF.',
      adopt: 'Adopter',
      startOver: 'Start forfra'
    },
    installTheme: {
      title: 'Installer tema…',
      pageTitle: 'Installer tema',
      placeholder: 'Søg i VS Code Marketplace...',
      loading: 'Søger i Marketplace...',
      error: 'Kunne ikke nå Marketplace.',
      empty: 'Ingen matchende temaer.',
      install: 'Installer',
      installing: 'Installerer...',
      installed: 'Installeret',
      installs: count => `${count} installationer`
    },
    settingsFields: 'Indstillingsfelter',
    mcpServers: 'MCP-servere',
    archivedChats: 'Arkiverede chats',
    sections: {
      maintenance: 'Vedligeholdelse',
      sessions: 'Sessioner',
      system: 'System',
      usage: 'Brug'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, backups, kurator og hukommelsesdata',
      sessions: 'Søg og administrer sessioner',
      system: 'Status, log og systemhandlinger',
      usage: 'Tokens, omkostninger og færdighedsaktivitet over tid'
    },
    nav: {
      newChat: {
        title: 'Ny session',
        detail: 'Start en ny session'
      },
      settings: {
        title: 'Indstillinger',
        detail: 'Konfigurer OpenAmer desktop'
      },
      skills: {
        title: 'Evner',
        detail: 'Færdigheder, værktøjer og MCP-servere'
      },
      messaging: {
        title: 'Beskeder',
        detail: 'Opsæt Telegram, Slack, Discord og mere'
      },
      artifacts: {
        title: 'Artefakter',
        detail: 'Gennemse genererede output'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessioner-panel',
        detail: 'Søg, fastgør og administrer sessioner'
      },
      system: {
        title: 'System-panel',
        detail: 'Gateway-status, log, genstart/opdatering'
      },
      usage: {
        title: 'Brug-panel',
        detail: 'Token, omkostning og færdighedsaktivitet'
      }
    },
    providerNavigate: 'Naviger',
    providerSessions: 'Sessioner',
    refresh: 'Opdater',
    refreshing: 'Opdaterer...',
    noResults: 'Ingen matchende resultater fundet.',
    pinSession: 'Fastgør session',
    unpinSession: 'Løs session',
    exportSession: 'Eksporter session',
    deleteSession: 'Slet session',
    noSessions: 'Ingen sessioner endnu.',
    gatewayRunning: 'Meddelelsegateway kører',
    gatewayStopped: 'Meddelelsegateway stoppet',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive sessioner ${count}`,
    restartGateway: 'Genstart gateway',
    gatewayRestartFailed: 'Gateway-genstart mislykkedes.',
    updateOpenAmer: 'Opdater OpenAmer',
    actionRunning: 'kører',
    actionDone: 'færdig',
    actionFailed: 'mislykkedes',
    actionStartedWaiting: 'Handling startet, venter på status...',
    loadingStatus: 'Indlæser status...',
    recentLogs: 'Seneste logge',
    noLogs: 'Ingen logge indlæst endnu.',
    days: count => `${count}d`,
    statSessions: 'Sessioner',
    statApiCalls: 'API-kald',
    statTokens: 'Tokens ind/ud',
    statCost: 'Est. omkostning',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Indlæser brug...',
    noUsage: period => `Ingen brug de sidste ${period} dage.`,
    retry: 'Prøv igen',
    dailyTokens: 'Daglige tokens',
    input: 'inddata',
    output: 'uddata',
    noDailyActivity: 'Ingen daglig aktivitet.',
    topModels: 'Top-modeller',
    noModelUsage: 'Ingen modelbrug endnu.',
    topSkills: 'Top-færdigheder',
    noSkillActivity: 'Ingen færdighedsaktivitet endnu.',
    actions: count => `${count} handlinger`,
    logFile: 'Logfil',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Filtrér loglinjer...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Kør doctor',
      doctorDesc: 'Sundhedstjek installation, konfiguration og udbydere',
      securityAudit: 'Sikkerhedsaudit',
      securityAuditDesc: 'Skannér konfiguration og færdigheder for risikable indstillinger',
      backup: 'Opret backup',
      backupDesc: 'Zip konfig, hukommelser, færdigheder og sessioner',
      debugShare: 'Del debug',
      debugShareDesc: 'Upload censureret rapport + log, få delbare links (auto-sletter om 6t)',
      debugShareRunning: 'Uploader debug-rapport...',
      debugShareLinks: 'Del links',
      debugShareFailed: 'Del debug mislykkedes',
      copyLink: 'Kopiér link',
      linkCopied: 'Link kopieret',
      curator: 'Færdighedskurator',
      curatorDesc: 'Baggrundsgennemgang arkiverer forældede agent-færdigheder',
      curatorPaused: 'Pauset',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktiveret',
      curatorLastRun: when => `Sidst kørt ${when}`,
      curatorNeverRan: 'Aldrig kørt',
      pause: 'Paus',
      resume: 'Genoptag',
      runNow: 'Kør nu',
      memoryData: 'Hukommelsesdata',
      memoryDataDesc: 'Indbyggede hukommelsesfiler i hver session',
      memoryProvider: name => `Aktiv udbyder: ${name}`,
      builtinMemory: 'indbygget',
      memoryFile: 'Agent-hukommelse (MEMORY.md)',
      userFile: 'Brugerprofil (USER.md)',
      bytes: size => size,
      empty: 'tom',
      resetMemory: 'Nulstil hukommelse',
      resetUser: 'Nulstil profil',
      resetAll: 'Nulstil begge',
      resetConfirm: target => `Slet ${target}? Dette kan ikke fortrydes.`,
      resetDone: files => `Slettet ${files}.`,
      resetFailed: 'Hukommelsesnulstilling mislykkedes',
      actionStarted: name => `${name} startet — følger log...`,
      actionFailed: name => `${name} kunne ikke starte`,
      running: 'Kører...',
      viewLog: 'Handlingslog'
    }
  },
  messaging: {
    search: 'Søg i messaging...',
    loading: 'Indlæser messaging-platforme...',
    loadFailed: 'Messaging-platforme kunne ikke indlæses',
    states: {
      connected: 'Forbundet',
      connecting: 'Forbinder',
      disabled: 'Deaktiveret',
      fatal: 'Fejl',
      gateway_stopped: 'Messaging-gateway stoppet',
      not_configured: 'Kræver opsætning',
      pending_restart: 'Genstart nødvendig',
      retrying: 'Forsøger igen',
      startup_failed: 'Start mislykkedes'
    },
    unknown: 'Ukendt',
    hintPendingRestart: 'Genstart gatewayen fra statuslinjen for at anvende denne ændring.',
    hintGatewayStopped: 'Start gateway fra statuslinjen for at forbinde.',
    credentialsSet: 'Legitimationsoplysninger indstillet',
    needsSetup: 'Kræver opsætning',
    gatewayStopped: 'Messaging-gateway stoppet',
    getCredentials: 'Hent dine legitimationsoplysninger',
    openSetupGuide: 'Åbn opsætningsvejledning',
    required: 'Påkrævet',
    recommended: 'Anbefalet',
    advanced: count => `Avanceret (${count})`,
    noTokenNeeded:
      'Denne platform behøver ikke et token her. Brug opsætningsvejledningen ovenfor, og aktiver den nedenfor.',
    enabled: 'Aktiveret',
    disabled: 'Deaktiveret',
    unsavedChanges: 'Ugemte ændringer',
    saving: 'Gemmer...',
    saveChanges: 'Gem ændringer',
    saved: 'Gemt',
    replaceValue: 'Erstat nuværende værdi',
    openDocs: 'Åbn dokumentation',
    clearField: key => `Ryd ${key}`,
    enableAria: name => `Aktiver ${name}`,
    disableAria: name => `Deaktiver ${name}`,
    platformEnabled: name => `${name} aktiveret`,
    platformDisabled: name => `${name} deaktiveret`,
    restartToApply: 'Denne ændring træder i kraft efter en gateway-genstart.',
    setupSaved: name => `${name} opsætning gemt`,
    restartToReconnect: 'Nye legitimationsoplysninger træder i kraft efter genstart af gateway.',
    keyCleared: key => `${key} rydder`,
    setupUpdated: name => `${name} opsætning opdateret.`,
    failedUpdate: name => `Kunne ikke opdatere ${name}`,
    failedSave: name => `Kunne ikke gemme ${name}`,
    failedClear: key => `Kunne ikke rydde ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Robotnøgle',
        help: 'Opret en bot med @BotFather, og indsæt det token, du får.',
        placeholder: 'Indsæt Telegram bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Tilladte Telegram bruger-ID'er",
        help: "Anbefalet. Komma-separerede numeriske ID'er fra @userinfobot. Uden dette kan alle sende DM til din bot."
      },
      TELEGRAM_PROXY: {
        label: 'Mellemserver-URL',
        help: 'Kun nødvendigt på netværk, hvor Telegram er blokeret.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Robotnøgle',
        help: 'Opret en applikation i Discord Developer Portal, tilføj en bot, og indsæt dens token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "Tilladte Discord bruger-ID'er",
        help: "Anbefalet. Komma-separerede Discord bruger-ID'er."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstil',
        help: 'first, all, eller off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tillad alle Discord-brugere',
        help: 'Kun udvikling. Når sand, kan alle sende DM til botten uden allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Hjemmekanal-ID',
        help: 'Kanal, hvor botten sender proaktive beskeder (cron-udgang, påmindelser).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Hjemmekanal-navn',
        help: 'Visningsnavn for hjemmekanalen i logge og statusoutput.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tillad alle iMessage-brugere',
        help: 'Når sandt, spring BlueBubbles-allowlisten over.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tillad alle Mattermost-brugere'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hjemmekanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tillad alle QQ-brugere'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-hjemmekanal',
        help: 'Standardkanal eller -gruppe til cron-levering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-hjemmekanalnavn'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-robotnøgle',
        help: 'Brug bot-token fra OAuth & Tilladelser efter installation af din Slack-app.',
        placeholder: 'Indsæt Slack-bot-token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-app-token',
        help: 'Brug app-niveauet token, der kræves til Socket Mode.',
        placeholder: 'Indsæt Slack-app-token'
      },
      SLACK_ALLOWED_USERS: {
        label: "Tilladte Slack-bruger-ID'er",
        help: "Anbefalet. Komma-separerede Slack-bruger-ID'er."
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Robotnøgle'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Tilladte bruger-ID'er",
        help: "Anbefalet. Komma-separerede Mattermost-bruger-ID'er."
      },
      MATRIX_HOMESERVER: {
        label: 'Hjemmeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Adgangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-bruger-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Tilladte Matrix-bruger-ID'er",
        help: "Anbefalet. Komma-separerede bruger-ID'er i @bruger:server-format."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bro URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL til en kørende signal-cli REST-bro.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Nummeret registreret med din signal-cli-bro.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Tilladte Signal-brugere',
        help: 'Anbefalet. Komma-separerede Signal-identifikatorer.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktiver WhatsApp-bro',
        help: 'Indstilles automatisk af skiftknappen nedenfor. Lad være, medmindre du ved, at du har brug for det.'
      },
      WHATSAPP_MODE: {
        label: 'Bro-tilstand'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Tilladte WhatsApp-brugere',
        help: "Anbefalet. Komma-separerede telefonnumre eller WhatsApp-ID'er."
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Søg webhooks...',
    loading: 'Indlæser webhooks...',
    loadFailed: 'Webhooks kunne ikke indlæses',
    subscriptions: (count: number) => `Abonnementer (${count})`,
    hint: 'Abonnementsændringer genindlæses automatisk, når modtageren kører. Deaktiverede abonnementer afviser indgående begivenheder.',
    empty: 'Ingen webhook-abonnementer endnu.',
    disabledTitle: 'Webhook-modtager deaktiveret',
    disabledBody:
      'Webhooks er deres egen gateway-platform. Aktiver dem her for at modtage indgående HTTP-hændelser; chat-kanaler er kun nødvendige, når et abonnement leverer til Telegram, Discord, Slack eller en anden kanal.',
    enable: 'Aktiver webhooks',
    enabling: 'Aktiverer...',
    enabled: (name: string) => `Aktiveret: "${name}"`,
    disabled: (name: string) => `Deaktiveret: "${name}"`,
    enableRow: 'Aktivér',
    disableRow: 'Deaktiver',
    delete: 'Slet',
    deleting: 'Sletter...',
    deleted: 'Webhook slettet',
    deleteTitle: 'Slet webhook',
    deleteDescPrefix: 'Dette vil permanent fjerne ',
    deleteDescSuffix: '. Dette kan ikke fortrydes.',
    deleteFailed: (name: string) => `Kunne ikke slette "${name}"`,
    toggleFailed: (name: string) => `Kunne ikke opdatere "${name}"`,
    newSubscription: 'Nyt abonnement',
    restarting: 'Gateway genstarter...',
    restartNeeded: 'Webhooks er aktiveret, men gatewayen skal genstartes, før modtageren kan komme online.',
    restartGateway: 'Genstart gateway',
    restartingGateway: 'Genstarter...',
    restartFailed: (detail: string) => `Gateway-genstart mislykkedes${detail}`,
    enabledRestarting: 'Webhooks aktiveret; gateway genstarter...',
    all: '(alle)',
    deliverOnly: 'lever kun',
    createdTitle: 'Abonnement oprettet',
    createdSecretHint: 'Kopier hemmeligheden nu — den vises kun én gang.',
    webhookUrl: 'Tilbagekalds-URL',
    secretOnce: 'Hemmelighed (vises én gang)',
    done: 'Færdig',
    fieldName: 'Navn',
    fieldNamePlaceholder: 'f.eks. github-push',
    fieldDescription: 'Beskrivelse',
    fieldDescriptionPlaceholder: 'Hvad denne webhook gør (valgfrit)',
    fieldEvents: 'Hændelser',
    fieldEventsPlaceholder: 'kommasepareret, lad stå tom for alle',
    fieldSkills: 'Færdigheder',
    fieldSkillsPlaceholder: 'kommaseparerede færdighedsnavne (valgfrit)',
    fieldDeliver: 'Lever til',
    fieldDeliverOnly: 'Lever kun payload',
    fieldPrompt: 'Instruks',
    fieldPromptPlaceholder: 'Instruktioner til agenten når denne webhook udløses (valgfrit)',
    nameRequired: 'Navn påkrævet',
    create: 'Opret',
    creating: 'Opretter...',
    created: 'Oprettet',
    createFailed: (detail: string) => `Kunne ikke oprette: ${detail}`,
    copy: 'Kopiér',
    deliverOptions: {
      log: 'Logfil',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'GitHub-kommentar'
    }
  },
  profiles: {
    close: 'Luk profiler',
    nameHint: 'Små bogstaver, cifre, bindestreg og understreg. Skal starte med et bogstav eller ciffer.',
    title: 'Profiler',
    count: count => `${count} ${count === 1 ? 'profil' : 'profiler'}`,
    search: 'Søg profiler...',
    loading: 'Indlæser profiler...',
    newProfile: 'Ny profil',
    allProfiles: 'Alle profiler',
    showAllProfiles: 'Vis alle profiler',
    switchToProfile: name => `Skift til ${name}`,
    manageProfiles: 'Administrer profiler…',
    actionsFor: name => `Handlinger for ${name}`,
    color: 'Farve…',
    colorFor: name => `Farve for ${name}`,
    setColor: color => `Angiv farve ${color}`,
    autoColor: 'Automatisk',
    noProfiles: 'Ingen profiler endnu.',
    selectPrompt: 'Vælg en profil for at se dens detaljer.',
    refresh: 'Opdater profiler',
    refreshing: 'Opdaterer profiler',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'færdighed' : 'færdigheder'}`,
    env: 'miljø',
    defaultBadge: 'Standard',
    rename: 'Omdøb',
    renameMenu: 'Omdøb…',
    editSoul: 'Rediger SOUL.md…',
    copySetup: 'Kopier opsætning',
    copying: 'Kopierer...',
    modelLabel: 'Modell',
    skillsLabel: 'Færdigheder',
    notSet: 'Ikke indstillet',
    soulDesc: 'Systempromptet og personainstruktioner indbygget i denne profil.',
    soulOptional: 'valgfri',
    soulPlaceholder: mode => `Systempromptet / persona for denne profil.
Lad stå tomt for at beholde ${mode} standarden.`,
    soulPlaceholderCloned: 'klonet',
    soulPlaceholderEmpty: 'tom',
    unsavedChanges: 'Ugemte ændringer',
    loadingSoul: 'Indlæser SOUL.md...',
    emptySoul: 'Tom SOUL.md — begynd at skrive personaen...',
    saving: 'Gemmer...',
    saveSoul: 'Gem SOUL.md',
    deleteTitle: 'Slet profil?',
    deleteDescPrefix: 'Dette vil slette ',
    deleteDescMid: ' og fjerne dens ',
    deleteDescSuffix: ' mappe. Dette kan ikke fortrydes.',
    deleting: 'Sletter...',
    createDesc: 'Profiler er uafhængige OpenAmer-miljøer: separate konfiguration, færdigheder og SOUL.md.',
    nameLabel: 'Navn',
    cloneFrom: 'Klon fra',
    cloneFromNone: 'Ingen (tom)',
    cloneFromDesc: 'Kopierer konfiguration, færdigheder og SOUL.md fra den valgte kildeprofil.',
    cloneFromDefault: 'Klon fra standard',
    cloneFromDefaultDesc: 'Kopier konfiguration, færdigheder og SOUL.md fra din standardprofil.',
    invalidName: hint => `Ugyldigt navn. ${hint}`,
    nameRequired: 'Navn er påkrævet.',
    creating: 'Opretter...',
    createAction: 'Opret profil',
    renameTitle: 'Omdøb profil',
    renameDescPrefix: 'Omdøbning opdaterer profilkatalogen og eventuelle wrapper-scripts i ',
    renameDescSuffix: '.',
    newNameLabel: 'Nyt navn',
    renaming: 'Omdøber...',
    created: 'Profil oprettet',
    renamed: 'Profil omdøbt',
    deleted: 'Profil slettet',
    setupCopied: 'Opsætningskommando kopieret',
    soulSaved: 'SOUL.md gemt',
    failedLoad: 'Kunne ikke indlæs profiler',
    failedDelete: 'Kunne ikke slette profil',
    failedCopy: 'Kunne ikke kopiere opsætningskommando',
    failedLoadSoul: 'Kunne ikke indlæse SOUL.md',
    failedSaveSoul: 'Kunne ikke gemme SOUL.md',
    failedCreate: 'Kunne ikke oprette profil',
    failedRename: 'Kunne ikke omdøbe profil'
  },
  cron: {
    close: 'Luk cron',
    title: 'Planlagte jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Søg cron jobs...',
    loading: 'Indlæser cron jobs...',
    states: {
      enabled: 'aktiveret',
      scheduled: 'planlagt',
      running: 'kører',
      paused: 'pause',
      disabled: 'deaktiveret',
      error: 'fejl',
      completed: 'fuldført'
    },
    deliveryLabels: {
      local: 'Denne computer',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Dagligt',
      weekdays: 'Ugedage',
      weekly: 'Ugentligt',
      monthly: 'Månedligt',
      hourly: 'Timevis',
      'every-15-minutes': 'Hver 15. minut',
      custom: 'Brugerdefineret'
    },
    scheduleHints: {
      daily: 'Hver dag kl. 09:00',
      weekdays: 'Mandag til fredag kl. 09:00',
      weekly: 'Hver mandag kl. 09:00',
      monthly: 'Første dag i hver måned kl. 09:00',
      hourly: 'Ved hver time',
      'every-15-minutes': 'Hver 15 minut',
      custom: 'Cron-syntaks eller naturligt sprog'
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
    weekdaysAt: time => `Ugedage kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Hver ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Månedligt den ${dayOfMonth} kl. ${time}`,
    topOfHour: 'Ved hver time',
    everyHourAt: minute => `Hver time kl. :${minute}`,
    newCron: 'Ny cron',
    emptyDescNew:
      'Planlæg en prompt til at køre på et cron-udtryk. OpenAmer kører den og leverer resultater til det valgte destination.',
    emptyDescSearch: 'Prøv en bredere søgning.',
    emptyTitleNew: 'Ingen planlagte jobs endnu',
    emptyTitleSearch: 'Ingen resultater',
    last: 'Sidst:',
    next: 'Næste:',
    noRuns: 'Ingen kørsler endnu',
    manage: 'Administrer',
    showRuns: 'Vis kørsler',
    hideRuns: 'Skjul kørsler',
    runHistory: 'Kørshistorik',
    actionsFor: title => `Handlinger for ${title}`,
    actionsTitle: 'Cron-job-handlinger',
    resume: 'Genoptag cron',
    pause: 'Sæt cron på pause',
    resumeTitle: 'Genoptag',
    pauseTitle: 'Paus',
    triggerNow: 'Udløs nu',
    edit: 'Rediger cron',
    deleteTitle: 'Slet cron-job?',
    deleteDescPrefix: 'Dette vil fjerne ',
    deleteDescSuffix: ' permanent. Det stopper med at køre med det samme.',
    deleting: 'Sletter...',
    resumed: 'Cron genoptaget',
    paused: 'Cron pauset',
    triggered: 'Cron udløst',
    deleted: 'Cron slettet',
    created: 'Cron oprettet',
    updated: 'Cron opdateret',
    failedLoad: 'Kunne ikke indlæse cron-jobs',
    failedUpdate: 'Kunne ikke opdatere cron-job',
    failedTrigger: 'Kunne ikke udløse cron-job',
    failedDelete: 'Kunne ikke slette cron-job',
    failedSave: 'Kunne ikke gemme cron-job',
    editTitle: 'Rediger cron-job',
    createTitle: 'Nyt cron-job',
    editDesc: 'Opdater tidsplan, prompt eller leveringsmål. Ændringer træder i kraft ved næste kørsel.',
    createDesc:
      'Planlæg en prompt til at køre automatisk. Brug cron-syntaks eller en naturlig formulering som "hver 15. minut".',
    nameLabel: 'Navn',
    namePlaceholder: 'Morgenbriefing',
    promptLabel: 'Instruktion',
    promptPlaceholder: 'Opsummer mine ulæste Slack-tråde og send mig de top 5...',
    frequencyLabel: 'Frekvens',
    deliverLabel: 'Lever til',
    deliverNeedsHomeChannel: 'indstil en hjem-kanal først',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global model)',
    customScheduleLabel: 'Brugerdefineret tidsplan',
    customPlaceholder: '0 9 * * * eller hverdage kl. 09:00',
    customHint: 'Cron-udtryk, eller formuleringer som "hver time" eller "hverdage kl. 09:00".',
    optional: 'Valgfri',
    promptRequired: 'Prompt er påkrævet.',
    promptScheduleRequired: 'Prompt og tidsplan er påkrævet.',
    scheduleRequired: 'Tidsplan er påkrævet.',
    scriptOnlyEditHint: 'Kun-script-job (ingen AI-prompt). Job-id:',
    saveChanges: 'Gem ændringer',
    createAction: 'Opret cron',
    tabs: {
      jobs: 'Jobber',
      blueprints: 'Skabeloner'
    },
    blueprints: {
      tab: 'Skabeloner',
      startFrom: 'Start fra',
      custom: 'Brugerdefineret',
      subtitle: 'Færdige automatiseringer',
      dialogDesc: 'Udfyld detaljerne og planlæg den.',
      scheduleIt: 'Planlæg den',
      scheduling: 'Planlægger...',
      scheduled: 'Skabelon planlagt',
      loading: 'Indlæser skabeloner...',
      failedLoad: 'Kunne ikke indlæse skabeloner',
      emptyTitle: 'Ingen skabeloner tilgængelige',
      emptyDesc: 'Ingen automatiseringsskabeloner er tilgængelige på denne backend.'
    },
    runOk: 'OK',
    runFailed: 'Mislykkedes'
  },
  artifacts: {
    search: 'Søg artefakter...',
    refresh: 'Opdater artefakter',
    refreshing: 'Opdaterer artefakter',
    indexing: 'Indekserer nylige sessionsartefakter',
    tabAll: 'Alle',
    tabImages: 'Billeder',
    tabFiles: 'Filer',
    tabLinks: 'Henvisninger',
    noArtifactsTitle: 'Ingen artefakter fundet',
    noArtifactsDesc: 'Genererede billeder og filoutput vises her, når sessioner producerer dem.',
    failedLoad: 'Artefakter kunne ikke indlæses',
    openFailed: 'Åbning mislykkedes',
    itemsImage: 'billeder',
    itemsLink: 'henvisninger',
    itemsFile: 'filer',
    itemsGeneric: 'Elementer',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} af ${total}`,
    goToPage: (itemLabel, page) => `Gå til ${itemLabel} side ${page}`,
    colTitleLink: 'Linktitel',
    colTitleFile: 'Navn',
    colTitleDefault: 'Titel / navn',
    colLocationLink: 'URL',
    colLocationFile: 'Sti',
    colLocationDefault: 'Placering',
    colSession: 'Session',
    kindImage: 'billede',
    kindFile: 'Fil',
    kindLink: 'Henvisning',
    chat: 'Samtale',
    copyUrl: 'Kopier URL',
    copyPath: 'Kopier sti'
  },
  sidebar: {
    nav: {
      'new-session': 'Ny session',
      skills: 'Funktioner',
      messaging: 'Meddelelser',
      artifacts: 'Artefakter'
    },
    searchAria: 'Søg sessioner',
    searchPlaceholder: 'Søg sessioner…',
    clearSearch: 'Ryd søgning',
    noMatch: query => `Ingen sessioner matcher “${query}”.`,
    results: 'Resultater',
    pinned: 'Fastgjort',
    sessions: 'Sessioner',
    cronJobs: 'Cron-jobs',
    groupAriaGrouped: 'Vis sessioner som én liste',
    groupAriaUngrouped: 'Grupper sessioner efter arbejdsområde',
    showProjects: 'Vis projekter',
    showSessions: 'Vis sessioner',
    groupTitleGrouped: 'Fjern gruppering af sessioner',
    groupTitleUngrouped: 'Grupper efter arbejdsområde',
    allPinned: 'Alt er fastgjort. Fjern fastgørelse for at vise i nylige.',
    shiftClickHint: 'Shift-klik en chat for at fastgøre',
    noWorkspace: 'Intet arbejdsområde',
    noProject: 'Intet projekt',
    projectEmpty: 'Ingen sessioner endnu',
    noSessions: 'Ingen sessioner endnu',
    projects: {
      sectionLabel: 'Projekter',
      newButton: 'Nyt projekt',
      createTitle: 'Nyt projekt',
      createDesc: 'Navngiv et arbejdsområde og tilføj én eller flere mapper.',
      renameTitle: 'Omdøb projekt',
      addFolderTitle: 'Tilføj mappe',
      namePlaceholder: 'f.eks. Skunkworks',
      foldersLabel: 'Mapper',
      ideaLabel: 'Idé',
      ideaPlaceholder: 'Hvad handler dette projekt om? (gemmes i IDEA.md)',
      ideaGenerate: 'Generér idé',
      ideaGenerating: 'Genererer…',
      ideaShuffle: 'Bland skabeloner',
      noFolders: 'Ingen mapper tilføjet endnu.',
      addFolder: 'Tilføj mappe',
      primaryBadge: 'primær',
      removeFolder: 'Fjern',
      create: 'Opret',
      menu: 'Projekthandlinger',
      menuRename: 'Omdøb',
      menuAppearance: 'Udseende',
      noColor: 'Ingen farve',
      menuAddFolder: 'Tilføj mappe',
      menuSetActive: 'Sæt aktiv',
      menuDelete: 'Slet',
      reveal: 'Vis i mappe',
      copyPath: 'Kopiér sti',
      removeFromSidebar: 'Skjul fra sidebaren',
      createFailed: 'Kunne ikke oprette projekt',
      staleBackend:
        'Opdater OpenAmer-backenden for at oprette projekter — din backend er ældre end denne desktop-app (Indstillinger → Opdateringer → Backend).',
      deleteConfirm: 'Dette fjerner det gemte projekt fra OpenAmer. Filer, git-repos og worktrees forbliver uberørte.',
      startWork: 'Nyt worktree',
      newWorktreeTitle: 'Nyt worktree',
      newWorktreeDesc: 'Navngiv branchen for dette worktree.',
      branchPlaceholder: 'f.eks. min-funktion',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Søg brancher…',
      baseBranchNone: 'Ingen brancher fundet',
      startWorkFailed: 'Kunne ikke oprette worktree',
      convertBranch: 'Konverter en branch…',
      convertBranchTitle: 'Konverter en branch',
      convertBranchDesc: 'Åbn udcheckede brancher, eller opret et worktree for en fri branch.',
      convertBranchPlaceholder: 'Søg brancher…',
      convertBranchInstead: 'Konverter en eksisterende branch',
      branchOpenExisting: 'åbn',
      branchSwitchHome: 'skift hjem',
      branchCreateWorktree: 'nyt worktree',
      branchesLoading: 'Indlæser brancher…',
      noBranches: 'Ingen brancher fundet',
      removeWorktree: 'Fjern worktree',
      removeWorktreeFailed: 'Kunne ikke fjerne worktree (ucommitte ændringer?)',
      removeWorktreeConfirm:
        'Fjern det fra git (sletter worktree-mappen; branchen forbliver), eller skjul blot lane fra sidebaren og lad worktree ligge på disken.',
      removeWorktreeDirty:
        'Dette arbejdstræ har ucommitte ændringer. Tving fjernelse (sletter ændringer), eller skjul banen og behold den på disken.',
      forceRemove: 'Tving fjernelse',
      enter: label => `Åbn ${label}`,
      reorder: label => `Omord ${label}`,
      toggle: label => `Skift ${label} sessioner`,
      back: 'Alle projekter'
    },
    newSessionIn: label => `Ny session i ${label}`,
    showMoreIn: (count, label) => `Vis ${count} flere i ${label}`,
    loading: 'Indlæser…',
    loadMore: 'Indlæs mere',
    loadCount: step => `Indlæs ${step} flere`,
    row: {
      pin: 'Fastgør',
      unpin: 'Fjern fastgørelse',
      copyId: 'Kopier ID',
      export: 'Eksporter',
      branchFrom: 'Gren',
      rename: 'Omdøb',
      archive: 'Arkivér',
      newWindow: 'Nyt vindue',
      hideTabBar: 'Skjul fanelinje',
      openInNewTab: 'Åbn i ny fane',
      openInSplit: 'Åbn i split',
      copyIdFailed: 'Kunne ikke kopiere sessions-ID',
      actionsFor: title => `Handlinger for ${title}`,
      sessionActions: 'Sessionshandlinger',
      sessionRunning: 'Session kører',
      needsInput: 'Kræver dit input',
      waitingForAnswer: 'Venter på dit svar',
      finishedUnread: 'Færdig — ulæst',
      backgroundRunning: 'Baggrundsopgave kører',
      handoffOrigin: platform => `Overleveret fra ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Omdøbt',
      renameFailed: 'Omdøbning mislykkedes',
      renameTitle: 'Omdøb session',
      renameDesc: 'Giv denne chat et huskeligt titel. Lad stå tomt for at rydde.',
      untitledPlaceholder: 'Uden titel',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'nu',
      ageDay: 'd',
      ageHour: 't',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Tidligere i dag',
      yesterday: 'I går',
      thisWeek: 'Tidligere denne uge',
      lastWeek: 'Sidste uge',
      thisMonth: 'Tidligere denne måned'
    }
  },
  composer: {
    message: 'Besked',
    wakingProfile: profile => `Vækner ${profile}…`,
    placeholderStarting: 'Starter OpenAmer...',
    placeholderReconnecting: 'Genopretter forbindelse til OpenAmer…',
    placeholderFollowUp: 'Send opfølgning',
    newSessionPlaceholders: [
      'Hvad bygger vi?',
      'Giv OpenAmer en opgave',
      'Hvad tænker du på?',
      'Beskriv, hvad du har brug for',
      'Hvad skal vi gribe an?',
      'Spørg hvad som helst',
      'Start med et mål'
    ],
    followUpPlaceholders: [
      'Send en opfølgning',
      'Tilføj mere kontekst',
      'Juster anmodningen',
      'Hvad nu?',
      'Hold det kørende',
      'Tag det videre',
      'Juster eller fortsæt'
    ],
    startVoice: 'Start stemmesamtale',
    queueMessage: 'Kø besked',
    steer: 'Styr den nuværende kørsel',
    stop: 'Stands',
    send: 'Afsend',
    speaking: 'Taler',
    transcribing: 'Transskriberer',
    thinking: 'Tænker',
    muted: 'Lyd slået fra',
    listening: 'Lytter',
    muteMic: 'Sluk mikrofon',
    unmuteMic: 'Tænd mikrofon',
    stopListening: 'Stop lytning og send',
    stopShort: 'Stands',
    endConversation: 'Afslut stemmesamtale',
    endShort: 'Afslut',
    stopDictation: 'Stop diktering',
    transcribingDictation: 'Skriver diktering',
    voiceDictation: 'Stemmediktering',
    speakReplies: 'Læs svar højt',
    stopSpeakingReplies: 'Stop læsning af svar højt',
    lookupLoading: 'Slår op…',
    lookupNoMatches: 'Ingen resultater.',
    lookupTry: 'Prøv',
    lookupOr: 'eller',
    commonCommands: 'Almindelige kommandoer',
    hotkeys: 'Hurtigtaster',
    helpFooter: 'åbner hele panelet · backspace lukker',
    commandDescs: {
      '/help': 'fuld liste over kommandoer + hurtigtaster',
      '/clear': 'start en ny session',
      '/resume': 'genoptag en tidligere session',
      '/details': 'styr detaljeniveau for transskript',
      '/copy': 'kopier valg eller sidste assistentbesked',
      '/quit': 'afslut OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': "referencefiler, mapper, URL'er, git",
      'composer.slash': 'slash-kommandopalette',
      'composer.help': 'denne hurtige hjælp (slet for at lukke)',
      'composer.sendNewline': 'send · Shift+Enter for ny linje',
      'composer.sendQueued': 'send næste køede tur',
      'keybinds.openPanel': 'alle tastaturgenveje',
      'composer.cancel': 'luk popover · annuller kørsel',
      'composer.history': 'skift popover / historik'
    },
    attachUrlTitle: 'Vedhæft en URL',
    attachUrlDesc: 'OpenAmer henter siden og inkluderer den som kontekst for denne tur.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkluder den fulde URL, f.eks. ',
    attach: 'Vedhæft',
    queued: count => `${count} Køet`,
    queuedPaused: count => `${count} Køet — pauset`,
    attachmentOnly: 'Kun vedhæftningstur',
    emptyTurn: 'Tom tur',
    attachments: count => `${count} ${count === 1 ? 'vedhæftning' : 'vedhæftninger'}`,
    editingInComposer: 'Redigering i composer',
    editingQueuedInComposer: 'Redigering af køet tur i composer',
    queueEdit: 'Rediger',
    queueSendNext: 'Næste',
    queueSend: 'Afsend',
    queueDelete: 'Slet',
    queueResume: 'Genoptag',
    queueResumeTip: 'Pauset af Stop — genoptag afsendelse af køede ture',
    queueStuckTitle: 'Køet besked ikke sendt',
    queueStuckBody:
      'En køet tur mislykkedes gentagne gange ved afsendelse. Den er stadig i køen — prøv at sende den igen.',
    previewUnavailable: 'Forhåndsvisning utilgængelig',
    previewLabel: label => `Forhåndsvisning ${label}`,
    couldNotPreview: label => `Kunne ikke forhåndsvise ${label}`,
    removeAttachment: label => `Fjern ${label}`,
    dictating: 'Dikterer',
    preparingAudio: 'Forbereder lyd',
    speakingResponse: 'Taler svar',
    readingAloud: 'Læser højt',
    themeSuggestions: 'Skrivebords temaforslag',
    noMatchingThemes: 'Ingen matchende temaer.',
    themeTryPre: 'Prøv ',
    themeTryPost: '.',
    attachLabel: 'Vedhæft',
    files: 'Filer…',
    folder: 'Mappe…',
    images: 'Billeder…',
    pasteImage: 'Indsæt billede',
    url: 'URL…',
    promptSnippets: 'Prompt-udsnit…',
    tipPre: 'Tip: skriv ',
    tipPost: ' for at referere til filer inline.',
    snippetsTitle: 'Prompt-udsnit',
    snippetsDesc: 'Vælg en startprompt til komponisten.',
    dropFiles: 'Slip filer for at vedhæfte',
    dropSession: 'Slip for at linke denne chat',
    snippets: {
      codeReview: {
        label: 'Kodegennemgang',
        description: 'Tjek ændringen for regressioner, manglende edge cases og tests.',
        text: 'Gennemse for fejl, regressioner og manglende tests.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skitsér tilgang før kodeændringer for fokuseret diff.',
        text: 'Lav kort implementeringsplan før kodeændringer.'
      },
      explainThis: {
        label: 'Forklar dette',
        description: 'Gå igennem koden og link til nøglefiler.',
        text: 'Forklar funktionen og peg på nøglefiler.'
      }
    },
    promptLab: {
      title: 'Promptlab',
      description: 'Søg, gennemse efter emne, eller gem dine egne prompts.',
      searchPlaceholder: 'Find prompter',
      saved: 'Gemte prompts',
      savedEmpty: 'Ingen gemte prompts endnu',
      topicsTitle: 'Emner',
      showLess: 'Vis mindre',
      showMore: 'Vis mere',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Min',
      empty: 'Ingen prompts matcher',
      emptyHint: 'Vælg et andet emne, eller ryd søgningen.',
      newPrompt: 'Ny prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompttekst med [pladsholdere]',
      savePrompt: 'Gem prompt',
      cancelPrompt: 'Annuller',
      bookmark: 'Bogmærk prompt',
      unsavePrompt: 'Fjern bogmærke',
      removePrompt: 'Slet prompt',
      suggestedByCore: 'Foreslået af OpenAmer',
      createdByYou: 'Oprettet af dig',
      insertHint: 'på en prompt indsætter den i skrivefeltet',
      topics: {
        analyze: 'Analyser',
        ask: 'Spørg',
        assist: 'Hjælp',
        followUp: 'Opfølgning',
        code: 'Kode',
        create: 'Opret',
        edit: 'Rediger',
        learn: 'Lær',
        optimize: 'Optimér',
        personalize: 'Tilpas',
        prepare: 'Forbered',
        troubleshoot: 'Fejlsøg'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Sammenlign AI-assisteret analyse med manuel analyse for [purpose]: styrker, blinde vinkler og hvilken metode der vinder i hvilke tilfælde.',
          title: 'Sammenlign AI med manuel analyse'
        },
        'compare-options': {
          body: 'List fordele og ulemper ved [Option A] og [Option B] for [project] ud fra de samme kriterier, og anbefal derefter én med begrundelsen.',
          title: 'Afvej mulighed A og B'
        },
        'compare-history': {
          body: 'Sammenlign, hvordan [projects or approaches] klarede sig over [time range], og udtræk de læringer, der stadig gælder.',
          title: 'Sammenlign tidligere ydeevne'
        },
        'summarize-differences': {
          body: 'Opsummer de vigtigste forskelle mellem [tool 1] og [tool 2] for [use case] i en tabel: kapacitet, omkostning, indsats, risiko.',
          title: 'Opsummer forskelle mellem værktøjer'
        },
        'root-cause': {
          body: 'Analysér [symptom], og adskil rodårsag fra sideeffekt. For hver hypotese skal du nævne den kontrol, der ville falsificere den.',
          title: 'Adskil årsag fra symptom'
        },
        'measure-claim': {
          body: 'Min påstand er [claim]. Definer den præcise måling, der ville bevise eller modbevise den, og udfør den derefter og rapportér tallet.',
          title: 'Gør en påstand til en måling'
        },
        'clarify-scope': {
          body: 'Før du implementerer [task], skal du stille mig de fem spørgsmål, hvis svar ville ændre designet mest.',
          title: 'Afklar før du bygger'
        },
        'challenge-assumptions': {
          body: 'List alle antagelser, denne plan har om [area]. Markér hvilke der er verificeret, og hvilke der er gæt.',
          title: 'Afslør skjulte antagelser'
        },
        'whats-missing': {
          body: 'Hvad mangler der for at kunne kalde [goal] færdig? Nævn manglende evidens, tests, dokumentation og fejlhåndtering hver for sig.',
          title: 'Hvad mangler der stadig'
        },
        'decision-record': {
          body: 'Skriv en kort beslutningsprotokol for [decision]: kontekst, overvejede muligheder, valg, konsekvenser og hvad der ville ændre det.',
          title: 'Skriv en beslutningsprotokol'
        },
        'second-opinion': {
          body: 'Agér som en skeptisk reviewer af [plan or code]. Hvor ville du vædde, det går i stykker først, og hvad er det billigste forsvar mod det?',
          title: 'Få en second opinion'
        },
        'plan-my-day': {
          body: 'Sortér det åbne arbejde i dette projekt efter effekt, og vælg de tre ting, jeg skal gøre i dag, med begrundelse for hver.',
          title: 'Planlæg min dag'
        },
        'summarize-thread': {
          body: 'Sammenfat denne samtale: beslutninger, åbne spørgsmål og hvad der sker næste. Hold det under 150 ord.',
          title: 'Sammenfat denne tråd'
        },
        'draft-reply': {
          body: 'Skriv et udkast til svar på [message] i min tone: kort, sagligt, uden fyld. Nævn den ene ting, jeg stadig mangler fra dem.',
          title: 'Skriv et udkast til svar'
        },
        checklist: {
          body: 'Lav [goal] til en ordnet tjekliste med et verificeringstrin per punkt, så intet kan markeres som færdigt uden evidens.',
          title: 'Lav dette til en tjekliste'
        },
        'meeting-notes': {
          body: 'Lav disse noter til handlingspunkter med ansvarlig og næste skridt, og list derefter, hvad der stadig er uafklaret.',
          title: 'Noter til handlinger'
        },
        'resume-work': {
          body: 'Læs projektets nuværende tilstand, og fortæl mig præcist, hvor vi stoppede, hvad der er verificeret, og det næste eneste skridt.',
          title: 'Fortsæt, hvor vi stoppede'
        },
        'find-open-todos': {
          body: 'Søg i dette projekt efter TODO, FIXME og halvfærdige kodestier, og rangér dem efter risiko, hvis de bliver liggende.',
          title: 'Find åbne ender'
        },
        'recap-session': {
          body: 'Opsummer den seneste session om [topic]: hvad der ændrede sig på disk, hvad der kun blev påstået, og hvad der stadig mangler bevis for.',
          title: 'Opsummer den seneste session'
        },
        'catch-up-changes': {
          body: 'Vis mig, hvad der er ændret i dette repo siden [date or commit], og adskil adfærdsændringer fra refaktoringer og formatering.',
          title: 'Få overblik over ændringer'
        },
        'restore-context': {
          body: 'Genopbyg min kontekst for [task] ud fra repoet og noterne: hvad det gør, hvordan det testes, og hvor det normalt fejler.',
          title: 'Gendann min kontekst'
        },
        'code-review': {
          body: 'Gennemgå den aktuelle ændring for regressions, tabte edge cases og manglende tests. Rapportér fund efter alvorsgrad, med fil og linje.',
          title: 'Kodegennemgang'
        },
        'implementation-plan': {
          body: 'Skriv en kort implementeringsplan før du rører kode: filer, rækkefølge af ændringer, risici og hvordan hvert trin verificeres.',
          title: 'Implementeringsplan'
        },
        'explain-this': {
          body: 'Forklar hvordan dette fungerer, og peg mig til nøglefilerne: indgangspunkt, dataflow og den ikke-indlysende del.',
          title: 'Forklar denne kode'
        },
        'write-tests': {
          body: 'Skriv de tests denne ændring mangler, inklusive en der fejler før rettelsen. Kør dem og vis outputtet.',
          title: 'Skriv de manglende tests'
        },
        'find-bug': {
          body: 'Find ud af hvorfor [symptom] sker. Formuler én hypotese ad gangen, bevis eller afkræft den med en måling, og ændr først derefter koden.',
          title: 'Find fejlen'
        },
        'tighten-diff': {
          body: 'Reducer denne ændring til den mindste diff, der løser problemet. List hvad du ville udelade, og hvorfor.',
          title: 'Hold diffen lille'
        },
        'scaffold-feature': {
          body: 'Sæt [feature] op ende til ende: datamodel, indgangspunkt, tests og docs. Navngiv hver fil du opretter.',
          title: 'Sæt en funktion op'
        },
        'write-readme': {
          body: 'Skriv en README til dette projekt: hvad det gør, hvordan det køres, hvordan du verificerer at det virker, og de kendte begrænsninger.',
          title: "Skriv README'en"
        },
        'api-endpoint': {
          body: 'Tilføj et endpoint for [resource]: rute, validering, fejltilfælde og en test per tilfælde. Følg de eksisterende mønstre.',
          title: 'Tilføj et endpoint'
        },
        'ui-component': {
          body: 'Byg [component] med de eksisterende primitiver: tilstande for indlæsning, tom, fejl og fuld, samt tastaturadgang.',
          title: 'Byg en UI-komponent'
        },
        'sample-data': {
          body: "Generér realistiske eksempeldata for [entity]: 20 rækker der eksponerer de edge cases, UI'en skal klare.",
          title: 'Generér eksempeldata'
        },
        'rename-across': {
          body: 'Omdøb [old name] til [new name] overalt, hvor det bruges, inklusive tests, dokumentation og konfiguration. Vis listen før redigering.',
          title: 'Omdøb i hele kodebasen'
        },
        'extract-function': {
          body: 'Udtræk [block] til en navngivet funktion med en test. Bevar adfærden identisk, og forklar, hvorfor navnet er rigtigt.',
          title: 'Udtræk en funktion'
        },
        'migrate-api': {
          body: 'Migrer [call site] til [new API]. List alle adfærdsforskelle, og dæk hver enkelt med en test.',
          title: 'Migrer til den nye API'
        },
        'update-deps': {
          body: 'Opdater [dependency] til den nyeste kompatible version, kør kontrollerne, og rapportér, hvad der gik i stykker, med den diff, der rettede det.',
          title: 'Opdater afhængigheder'
        },
        'format-pass': {
          body: 'Kør formateringen på [path] som et separat commit, så den næste rigtige ændring er læsbar. Bevis, at diffen kun er formatering.',
          title: 'Kun formatering'
        },
        'tour-codebase': {
          body: 'Giv mig en læsetur gennem denne kodebase: de fem filer, der forklarer mest af den, i den rigtige rækkefølge, med én sætning til hver.',
          title: 'Gennemgå kodebasen'
        },
        'teach-concept': {
          body: 'Lær mig [concept] med udgangspunkt i det, jeg allerede ved om [related thing], med ét gennemarbejdet eksempel og én fælde.',
          title: 'Lær mig konceptet'
        },
        'trace-dataflow': {
          body: 'Spor [value] fra hvor det kommer ind i systemet, til hvor det gemmes og vises. Navngiv hvert spring med fil og funktion.',
          title: 'Spor dataflowet'
        },
        'quiz-me': {
          body: 'Quiz mig i [topic] med fem spørgsmål, der bliver sværere, og forklar derefter dem, jeg misser.',
          title: 'Quiz mig'
        },
        'reading-list': {
          body: 'Giv mig en kort læseliste om [topic]: primære kilder først, og for hver enkelt hvad den besvarer, og hvad den ikke gør.',
          title: 'Sammensæt en læseliste'
        },
        'profile-hotpath': {
          body: 'Profilér [path or function], og navngiv de tre største omkostninger med tal. Ændr intet, før målingen er gentaget.',
          title: 'Profilér den varme kodevej'
        },
        'reduce-tokens': {
          body: 'Skær tokenomkostningen for [prompt or request] ned til det halve uden at miste de dele, der ændrer svaret. Vis før og efter.',
          title: 'Reducer tokenomkostningen'
        },
        'cache-plan': {
          body: 'Design cachen til [call]: nøgle, invalidering, risiko for forældede data og testen, der beviser, at en forældet læsning ikke kan ske.',
          title: 'Tilføj en cache'
        },
        'query-tuning': {
          body: 'Gør [query] hurtigere, og vis planen før og efter. Hvis planen ikke ændres, så sig det og stop.',
          title: 'Finjuster forespørgslen'
        },
        'bundle-size': {
          body: 'Forklar, hvad der fik [bundle] til at vokse med [size], og fjern det uden at ændre adfærd. Bevis størrelsesforskellen.',
          title: 'Formindsk bundlen'
        },
        'set-tone': {
          body: 'Svar fremover i [tone, e.g. blunt and short]. Hold kode og commits på engelsk.',
          title: 'Sæt tonen'
        },
        'set-format': {
          body: 'Svar med resultatet først og derefter højst tre understøttende linjer. Ingen indledning, ingen opsummering til sidst.',
          title: 'Sæt svarformatet'
        },
        'define-boundaries': {
          body: 'Husk disse regler for dette projekt: altid [do this], aldrig [do that]. Anvend dem uden at spørge igen.',
          title: 'Definer gør og gør ikke'
        },
        'remember-context': {
          body: 'Gem dette som holdbar kontekst: [fact]. Brug det i fremtidige sessioner uden at spørge.',
          title: 'Husk denne kontekst'
        },
        'explain-my-style': {
          body: 'Læs mine seneste beskeder og beskriv min arbejdsstil i fem punkter, og fortæl derefter, hvad du bør ændre for at passe til den.',
          title: 'Læs min stil'
        },
        'release-checklist': {
          body: 'Skriv udgivelsestjeklisten for [version]: hvad der er verificeret, hvad der udgives, hvad der annonceres, og hvad der udløser rollback.',
          title: 'Udgivelsestjekliste'
        },
        'migration-plan': {
          body: 'Skriv migreringsplanen for [change]: rækkefølge af trin, hvad der kan køre to gange sikkert, og hvordan hvert trin verificeres.',
          title: 'Migreringsplan'
        },
        'test-plan': {
          body: 'Skriv testplanen for [feature]: de relevante tilfælde, én test hver, og hvilken du ville skrive først.',
          title: 'Testplan'
        },
        'risk-register': {
          body: 'List risici ved [plan] med sandsynlighed, effekt og det billigste tidlige signal for hver.',
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'Skriv rollbackplanen for [change]: de præcise trin tilbage, hvilke data der skal bevares, og hvordan du beviser, at rollbacken virkede.',
          title: 'Rollbackplan'
        },
        'debug-repro': {
          body: 'Byg den mindste gengivelse af [bug], og vis at den fejler. Ingen rettelse, før gengivelsen er pålidelig.',
          title: 'Byg en gengivelse'
        },
        'read-stacktrace': {
          body: 'Læs denne stack trace, navngiv den første frame, der tilhører os, og sig hvilken tilstand koden var i på det tidspunkt.',
          title: 'Læs stack tracen'
        },
        'flaky-test': {
          body: 'Find ud af, hvorfor [test] er ustabil: er det timing, delt tilstand eller miljøet? Rapportér evidensen, og ret derefter årsagen.',
          title: 'Tæm en ustabil test'
        },
        'env-diff': {
          body: 'Sammenlign miljøet, hvor [thing] virker, med det, hvor det fejler: versioner, stier, miljøvariabler, rettigheder.',
          title: 'Sammenlign miljøer'
        },
        'recover-state': {
          body: 'Denne tilstand er ødelagt: [symptom]. Find ud af, hvad der stadig er intakt, tag en backup, og reparér derefter med ét verificerbart skridt ad gangen.',
          title: 'Gendan en ødelagt tilstand'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenter',
    background: count => `${count} Baggrund`,
    subagents: count => `${count} ${count === 1 ? 'Underagent' : 'Underagenter'}`,
    todos: (done, total) => `Opgaver ${done}/${total}`,
    running: 'Kører',
    stop: 'Stands',
    dismiss: 'Afvis',
    exit: code => `Afslut ${code}`,
    coding: {
      title: 'Arbejdstræ',
      noBranch: 'Ingen gren',
      detached: 'afbrudt',
      clean: 'Ren',
      changed: count => `${count} ændret`,
      ahead: count => `${count} foran`,
      behind: count => `${count} bagved`,
      review: 'Gennemse',
      close: 'Luk',
      openChanges: 'Åbn ændringer',
      openFile: 'Åbn fil',
      stage: 'Tilføj',
      unstage: 'Fjern',
      stageAll: 'Tilføj alle',
      viewAsTree: 'Vis som træ',
      viewAsList: 'Vis som liste',
      revert: 'Fortryd',
      revertAll: 'Fortryd alle',
      revertConfirm: 'Kassér ændringer i denne fil og gendan den til den committe tilstand? Dette kan ikke fortrydes.',
      revertAllConfirm: 'Kassér alle ændringer og gendan filer til den committe tilstand? Dette kan ikke fortrydes.',
      staged: 'Tilføjet',
      noChanges: 'Ingen ændringer',
      notRepo: 'Ikke et git-arkiv',
      noDiff: 'Ingen diff at vise',
      scopeUncommitted: 'Ikke commitet',
      scopeBranch: 'Gren',
      scopeLastTurn: 'Sidste tur',
      commit: 'Godkør',
      commitAndPush: 'Commit og Push',
      commitPlaceholder: 'Besked (⌘↵ for at committe)',
      generateCommitMessage: 'Generer commit-besked',
      stopGenerating: 'Stop generering',
      createPr: 'Opret PR',
      openPr: 'Åbn PR',
      ghMissing: 'Installér GitHub CLI (gh) og log ind for at åbne PRs',
      agentShip: 'Bed OpenAmer om at åbne PR',
      agentShipPrompt: 'Gennemgå ændringer, commit med konventionel besked, push branch, og åbn PR',
      newBranch: 'Ny branch',
      branchOffFrom: base => `Ny branch fra ${base}`,
      switchTo: branch => `Skift til ${branch}`,
      switchFailed: branch => `Kunne ikke skifte til ${branch}`,
      worktrees: 'Arbejdstræer'
    }
  },
  updates: {
    stages: {
      idle: 'Forbereder…',
      prepare: 'Forbereder…',
      fetch: 'Downloader…',
      pull: 'Næsten færdig…',
      pydeps: 'Afrunder…',
      update: 'Opdaterer OpenAmer…',
      rebuild: 'Genbygger desktop-appen…',
      restart: 'Genstarter OpenAmer…',
      done: 'Opdatering fuldført',
      manual: 'Opdater fra terminalen',
      guiSkew: 'Opdater desktop-appen',
      error: 'Opdatering pauset'
    },
    checking: 'Søger efter opdateringer…',
    checkFailedTitle: 'Kunne ikke tjekke efter opdateringer',
    tryAgain: 'Prøv igen',
    notAvailableTitle: 'Opdatering ikke tilgængelig',
    unsupportedMessage: 'Denne version af OpenAmer kan ikke opdatere sig selv fra inde i appen.',
    connectionRetry: 'Tjek din forbindelse og prøv igen.',
    latestBody: 'Du kører den nyeste version.',
    latestBodyBackend: 'Backend kører den nyeste version.',
    allSetTitle: 'Du er klar',
    availableTitle: 'Ny opdatering tilgængelig',
    availableBody: 'En ny version af OpenAmer er klar til installation.',
    availableTitleBackend: 'Backend-opdatering tilgængelig',
    availableBodyBackend: 'En nyere version af den forbundne OpenAmer-backend er klar til installation.',
    availableBodyNoChangelog:
      'En nyere version er klar. Frigivelsesnoter er ikke tilgængelige for denne installationstype.',
    updateNow: 'Opdater nu',
    maybeLater: 'Måske senere',
    moreChanges: count => `+ ${count} yderligere ${count === 1 ? 'ændring' : 'ændringer'} inkluderet.`,
    manualTitle: 'Opdater fra din terminal',
    manualBody:
      'Du installerede OpenAmer fra kommandolinjen, så opdateringer kører der også. Indsæt dette i din terminal:',
    manualPickedUp: 'OpenAmer vil hente den nye version næste gang du starter det.',
    guiSkewTitle: 'Opdater skrivebordsappen',
    guiSkewBody:
      'Backend blev opdateret, men dette skrivebordsapppakke blev ikke ændret. Opdater eller geninstaller OpenAmer-skriverbordsappen (dit AppImage / .deb / .rpm) for at matche.',
    copy: 'Kopiér',
    copied: 'Kopieret',
    done: 'Færdig',
    applyingBody:
      'OpenAmer-opdatereren overtager i sit eget vindue og genåbner OpenAmer automatisk, når den er færdig. Venligst genåbn ikke OpenAmer selv, mens den opdaterer.',
    applyingBodyBackend:
      'Den eksterne backend anvender opdateringen og genstarter. OpenAmer genforbinder automatisk, når den er tilbage.',
    applyingClose: 'Dette vindue lukkes, mens opdateringen kører, og OpenAmer åbner igen automatisk.',
    errorTitle: 'Opdateringen blev ikke afsluttet',
    errorBody: 'Ingen bekymringer — intet er tabt. Du kan prøve igen nu.',
    notNow: 'Ikke nu',
    applyStatus: {
      preparing: 'Opdaterer backend…',
      pulling: 'Backend opdateres…',
      restarting: 'Backend genstarter for at indlæse opdateringen…',
      notAvailable: 'Opdatering ikke tilgængelig for denne backend.',
      failed: 'Backend-opdatering mislykkedes.',
      noReturn: 'Backend kom ikke online igen. Opdateringen er måske ikke fuldført — tjek backend-værten.'
    },
    appErrors: {
      updateLocked:
        'Opdatering afbrudt: et andet OpenAmer-vindue eller en terminal, der kører openamer, holder installationen åben. Luk det og prøv igen.',
      updateFailed: 'Opdateringen blev ikke fuldført. Ingen bekymringer — intet er tabt. Du kan prøve igen nu.'
    }
  },
  install: {
    stageStates: {
      pending: 'Venter',
      running: 'Installerer',
      succeeded: 'Færdig',
      skipped: 'Springet over',
      failed: 'Mislykkedes'
    },
    oneTimeTitle: 'OpenAmer har brug for en engangsinstallation',
    unsupportedDesc: platform =>
      `Automatisk første-gangs-installation er ikke tilgængelig på ${platform} endnu. Åbn Terminal og kør kommandoen nedenfor, og start appen igen. Senere starter vil springe dette trin over.`,
    installCommand: 'Installationskommando',
    copyCommand: 'Kopiér kommando',
    viewDocs: 'Se installationsdokumentation',
    installTo: 'Vil installere til',
    retryAfterRun: 'Jeg har kørt den -- prøv igen',
    setupChoiceTitle: 'Konfigurer OpenAmer Desktop',
    setupChoiceDesc:
      'Forbind denne app til en OpenAmer-gateway, du allerede kører, eller installer OpenAmer lokalt på denne computer.',
    connectExistingTitle: 'Forbind til eksisterende OpenAmer',
    connectExistingShort: 'Forbind eksisterende',
    connectExistingDesc:
      'Brug en remote backend med en sessionstoken eller browser-logon. Ingen lokal installation starter.',
    installLocalTitle: 'Installer OpenAmer lokalt',
    installLocalDesc: 'Download OpenAmer, opret dets Python-miljø, og kør backend på denne computer.',
    localStartUnavailable: 'Lokal installation kunne ikke starte. Genstart OpenAmer Desktop og prøv igen.',
    remoteSetupTitle: 'Forbind til eksisterende OpenAmer',
    remoteSetupDesc:
      'Indtast din gateway-URL. OpenAmer Desktop registrerer, om det kræver en token eller browser-logon.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: "Brug basis-URL'en for OpenAmer-gatewayen, inkl. https:// ved remote.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Registrerer gateway-godkendelse...',
    probeError: 'Kunne ikke nå den OpenAmer-gateway.',
    identityProvider: 'din identitetsudbyder',
    authTitle: 'Godkendelse',
    authNeedsOauth: provider => `Log på med ${provider} før test af denne gateway.`,
    authSignedIn: 'Browser-logon fuldført.',
    connected: 'Forbundet',
    signIn: 'Log på',
    signInWith: provider => `Log på med ${provider}`,
    enterUrlFirst: 'Indtast en gateway-URL først.',
    signInIncomplete: 'Logon-vinduet lukkedes før godkendelsen var fuldført.',
    tokenTitle: 'Sessionstoken',
    tokenDesc: 'Indsæt sessionstokenet fra .env-filen på den eksterne gateway.',
    pasteSessionToken: 'Indsæt sessionstoken',
    incompleteSignInTest: 'Log ind før du tester denne OAuth-beskyttede gateway.',
    incompleteTokenTest: 'Indtast et sessionstoken før du tester denne gateway.',
    testConnection: 'Test forbindelse',
    testSucceeded: (baseUrl, version) => `Forbundet til ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Anvend og genopret forbindelse',
    backToSetup: 'Tilbage',
    failedTitle: 'Installation mislykkedes',
    settingUpTitle: 'Konfigurerer OpenAmer Agent',
    finishingTitle: 'Afslutter',
    failedDesc:
      'En af installations-trinnene mislykkedes. På Windows kan dette ske, hvis en anden OpenAmer CLI- eller desktop-forekomst kører. Stop alle kørende OpenAmer-instanser, og prøv igen. Se detaljerne nedenfor eller desktop-loggen for den fulde log.',
    activeDesc:
      'Dette er en engangsopsætning. OpenAmer-installeren downloader afhængigheder og konfigurerer din maskine. Senere starter vil springe dette trin over.',
    progress: (completed, total) => `${completed} af ${total} trin fuldført`,
    currentStage: stage => ` -- nu: ${stage}`,
    fetchingManifest: 'Henter installationsmanifest...',
    error: 'Fejl',
    hideOutput: 'Skjul installationsoutput',
    showOutput: 'Vis installationsoutput',
    lines: count => `${count} ${count === 1 ? 'linje' : 'linjer'}`,
    noOutput: 'Ingen output endnu.',
    cancelling: 'Annullerer...',
    cancelInstall: 'Annuller installation',
    transcriptSaved: 'Fuld log gemt i',
    copiedOutput: 'Kopieret!',
    copyOutput: 'Kopier output',
    reloadRetry: 'Genindlæs og prøv igen'
  },
  onboarding: {
    headerTitle: 'Lad os sætte dig op med OpenAmer Agent',
    headerDesc: 'Tilslut en modeludbyder for at begynde at chatte. De fleste muligheder tager ét klik.',
    preparingInstall: 'OpenAmer afslutter installationen. Det tager normalt under et minut ved første kørsel.',
    starting: 'Starter OpenAmer…',
    lookingUpProviders: 'Søger udbydere...',
    collapse: 'Fold sammen',
    otherProviders: 'Andre udbydere',
    haveApiKey: 'Jeg har en API-nøgle',
    chooseLater: 'Jeg vælger en udbyder senere',
    recommended: 'Anbefalet',
    connected: 'Forbundet',
    featuredPitch: 'Én abonnement, 300+ frontlinjemodeller — den anbefalede måde at køre OpenAmer på',
    fireworksPitch: 'Direkte model-API — Fireworks-værts frontlinjemodeller',
    openRouterPitch: 'Én nøgle, hundreder af modeller — et solidt standardvalg',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte model-API',
        description: 'Direkte adgang til modeller hostet af Fireworks AI.'
      },
      openrouter: {
        short: 'én nøgle, mange modeller',
        description: 'Vært for hundreder af modeller bag én nøgle. God standard for nye installationer.'
      },
      openai: {
        short: 'GPT-klasse modeller',
        description: 'Direkte adgang til OpenAI-modeller.'
      },
      gemini: {
        short: 'Gemini-modeller',
        description: 'Direkte adgang til Google Gemini-modeller.'
      },
      xai: {
        short: 'Grok-modeller',
        description: 'Direkte adgang til xAI Grok-modeller.'
      },
      local: {
        short: 'selvhostet',
        description:
          'Pege OpenAmer på en lokal eller selvhostet OpenAI-kompatibel endepunkt (vLLM, llama.cpp, Ollama osv.).'
      }
    },
    backToSignIn: 'Tilbage til log ind',
    getKey: 'Få en nøgle',
    replaceCurrent: 'Erstat nuværende værdi',
    pasteApiKey: 'Indsæt API-nøgle',
    localApiKeyPlaceholder: 'API-nøgle (valgfri — kun hvis din endepunkt kræver en)',
    couldNotSave: 'Kunne ikke gemme legitimationsoplysning.',
    connecting: 'Forbinder',
    update: 'Opdater',
    flowSubtitles: {
      pkce: 'Åbner din browser til at logge ind, fortsætter derefter her',
      device_code: 'Åbner en verificeringsside i din browser — OpenAmer forbinder automatisk',
      external: 'Log ind én gang i din terminal, så vend tilbage til chatten'
    },
    startingSignIn: provider => `Starter log ind for ${provider}...`,
    verifyingCode: provider => `Verificerer din kode med ${provider}...`,
    connectedProvider: provider => `${provider} forbundet`,
    connectedPicking: provider => `${provider} forbundet. Vælger en standardmodel...`,
    signInFailed: 'Log ind mislykkedes. Prøv igen.',
    pickDifferentProvider: 'Vælg en anden udbyder',
    signInWith: provider => `Log ind med ${provider}`,
    openedBrowser: provider => `Vi åbnede ${provider} i din browser.`,
    authorizeThere: 'Godkend OpenAmer der.',
    copyAuthCode: 'Kopier godkendelseskoden og indsæt den nedenfor.',
    pasteAuthCode: 'Indsæt godkendelseskode',
    reopenAuthPage: 'Genåbn autorisationsside',
    autoBrowser: provider =>
      `Vi åbnede ${provider} i din browser. Godkend OpenAmer der, og du bliver forbundet automatisk — intet at kopiere eller indsætte.`,
    reopenSignInPage: 'Genåbn logindside',
    waitingAuthorize: 'Venter på, at du godkender...',
    externalPending: provider =>
      `${provider} logger ind via sin egen CLI. Kør denne kommando i en terminal, så kom tilbage og vælg "Jeg har logget ind":`,
    signedIn: 'Jeg har logget ind',
    deviceCodeOpened: provider => `Vi åbnede ${provider} i din browser. Indtast denne kode der:`,
    reopenVerification: 'Genåbn verificeringsside',
    copy: 'Kopiér',
    defaultModel: 'Standardmodel',
    freeTier: 'Gratis niveau',
    pro: 'Pro',
    free: 'Gratis',
    price: (input, output) => `${input} ind / ${output} ud per Mtok`,
    change: 'Skift',
    startChatting: 'Begynd',
    docs: provider => `${provider} dokumenter`
  },
  modelPicker: {
    title: 'Skift model',
    current: 'aktuelt:',
    unknown: '(ukendt)',
    search: 'Filtrér udbydere og modeller...',
    noModels: 'Ingen modeller fundet.',
    addProvider: 'Tilføj udbyder',
    loadFailed: 'Kunne ikke indlæse modeller',
    noAuthenticatedProviders: 'Ingen godkendte udbydere.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro-modeller kræver et betalt OpenAmer-abonnement.',
    free: 'Gratis',
    freeTier: 'Gratis plan',
    priceTitle: 'Input / output pris per million tokens',
    wasPrice: 'var'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Søg modeller',
    noAuthenticatedProviders: 'Ingen godkendte udbydere.',
    addProvider: 'Tilføj udbyder…'
  },
  shell: {
    windowControls: 'Vindueskontroller',
    paneControls: 'Panelkontroller',
    appControls: 'App-kontroller',
    modelMenu: {
      search: 'Søg modeller',
      noModels: 'Ingen modeller fundet',
      editModels: 'Rediger modeller…',
      refreshModels: 'Opdater modeller',
      fast: 'Hurtig'
    },
    modelOptions: {
      noOptions: 'Ingen indstillinger for denne model',
      options: 'Indstillinger',
      thinking: 'Tænker',
      fast: 'Hurtig',
      effort: 'Indsats',
      minimal: 'Minimal',
      low: 'Lav',
      medium: 'Middel',
      high: 'Høj',
      xhigh: 'Ekstra høj',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Opdatering af modelindstilling mislykkedes',
      fastFailed: 'Opdatering af hurtig tilstand mislykkedes'
    },
    gatewayMenu: {
      gateway: 'Netværksgateway',
      connected: 'Forbundet',
      connecting: 'Forbinder',
      offline: 'Frakoblet',
      inferenceReady: 'Udledning klar',
      inferenceNotReady: 'Udledning ikke klar',
      checkingInference: 'Tjekker udledning',
      disconnected: 'Frakoblet',
      openSystem: 'Åbn systempanel',
      connection: label => `Forbindelse: ${label}`,
      recentActivity: 'Seneste aktivitet',
      viewAllLogs: 'Se alle logge →',
      messagingPlatforms: 'Meddelelsesplatforme'
    },
    approvalMode: {
      title: 'Godkendelsestilstand',
      ariaLabel: mode => `Godkendelsestilstand: ${mode}`,
      manual: 'Manuel',
      manualDescription: 'Spørg før handlinger, der kræver godkendelse',
      smart: 'Intelligent',
      smartDescription: 'Vurder handlinger automatisk og spørg, når det er nødvendigt',
      off: 'Fra',
      offDescription: 'Kør uden godkendelsesprompter'
    },
    statusbar: {
      unknown: 'ukendt',
      restart: 'genstart',
      update: 'opdater',
      updateInProgress: 'Opdatering i gang',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commits'} bag ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fjern: ${host}`,
      connectionCloud: host => `Sky: ${host}`,
      connectionCloudTooltip: host => `Forbundet til OpenAmer Cloud på ${host} · klik for at administrere`,
      connectionSshTooltip: host => `Forbundet over SSH til ${host} · klik for at administrere`,
      connectionRemoteTooltip: host => `Forbundet til fjern backend ${host} · klik for at administrere`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `indsendelse ${sha}`,
      branch: branch => `gren ${branch}`,
      closeCommandCenter: 'Luk Kommando Center',
      openCommandCenter: 'Åbn Kommando Center',
      showTerminal: 'Vis terminal',
      hideTerminal: 'Skjul terminal',
      gateway: 'Netværksgateway',
      gatewayReady: 'klar',
      gatewayNeedsSetup: 'kræver opsætning',
      gatewayChecking: 'tjekker',
      gatewayConnecting: 'forbinder',
      gatewayOffline: 'frakoblet',
      gatewayRestarting: 'genstarter…',
      gatewayTitle: 'OpenAmer inferens gateway-status',
      agents: 'Agenter',
      closeAgents: 'Luk agenter',
      openAgents: 'Åbn agenter',
      subagents: count => `${count} ${count === 1 ? 'underagent' : 'underagenter'}`,
      failed: count => `${count} fejlet`,
      running: count => `${count} kører`,
      cron: 'Tidsplan',
      openCron: 'Åbn cron-jobs',
      webhooks: 'Webhook-meddelelser',
      openWebhooks: 'Åbn webhooks',
      starmap: 'Hukommelsesgraf',
      openStarmap: 'Åbn hukommelsesgraf',
      turnRunning: 'Kører',
      currentTurnElapsed: 'Nuværende tur forløbet',
      contextUsage: 'Kontekstbrug',
      contextUsagePanel: {
        categories: {
          conversation: 'Samtale',
          mcp: 'MCP',
          memory: 'Hukommelse',
          rules: 'Regler',
          skills: 'Færdigheder',
          subagent_definitions: 'Underagent-definitioner',
          system_prompt: 'Systemprompt',
          tool_definitions: 'Værktøjsdefinitioner'
        },
        empty: 'Ingen kontekstdata endnu',
        loading: 'Indlæser opdeling…',
        percentFull: percent => `${percent}% Fuld`,
        title: 'Kontekstbrug',
        tokenSummary: (used, max) => `${used} / ${max} poletter`
      },
      openContextUsage: 'Åbn kontekstbrugsopdeling',
      session: 'Session',
      runtimeSessionElapsed: 'Kørselssession forløbet',
      yoloOn:
        'YOLO on — automatisk godkender farlige kommandoer. Klik for at slå fra. Shift+click skifter den globalt.',
      yoloOff: 'YOLO off — klik for at godkende farlige kommandoer automatisk. Shift+click skifter den globalt.',
      modelNone: 'ingen',
      noModel: 'ingen model',
      switchModel: 'Skift model',
      openModelPicker: 'Åbn modelvælger',
      modelPinned: 'fastgjort af dig; nye chats bruger denne i stedet for standardindstillingen',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Højre sidepanel',
    panelsAria: 'Højre sidepaneler',
    files: 'Filsystem',
    terminal: 'Kommandolinje',
    noFolderSelected: 'Ingen mappe valgt',
    changeCwdTitle: 'Skift arbejdsmappe',
    remotePickerTitle: 'Vælg fjernmappe',
    remotePickerDescription: 'Gennemse mapper på den forbundne backend.',
    remotePickerSelect: 'Vælg mappe',
    folderTip: cwd => `${cwd} — klik for at skifte mappe`,
    openFolder: 'Åbn mappe',
    refreshTree: 'Opdater træ',
    collapseAll: 'Fold alle mapper sammen',
    previewUnavailable: 'Forhåndsvisning utilgængelig',
    couldNotPreview: path => `Kunne ikke forhåndsvise ${path}`,
    noProjectTitle: 'Intet projekt',
    noProjectBody: 'Åbn et projekt for at gennemse dets filer og gennemse ændringer.',
    noProjectOpen: 'Intet projekt åbent',
    noDiffs: 'Ingen forskelle',
    unreadableTitle: 'Ulæselig',
    unreadableBody: error => `Kunne ikke læse denne mappe (${error}).`,
    emptyTitle: 'Tom',
    emptyBody: 'Denne mappe er tom.',
    treeErrorTitle: 'Træfejl',
    treeErrorBody: 'Filtræet ramte en fejl ved gengivelse af denne mappe.',
    tryAgain: 'Prøv igen',
    loadingTree: 'Indlæser filtræ',
    loadingFiles: 'Indlæser filer',
    terminalHide: 'Skjul terminal',
    terminalsAria: 'Terminaler',
    terminalNew: 'Ny terminal',
    terminalCloseOthers: 'Luk andre',
    terminalCloseAll: 'Luk alle',
    addToChat: 'Tilføj til chat'
  },
  preview: {
    tab: 'Forhåndsvisning',
    closeTab: label => `Luk ${label}`,
    closeOthers: 'Luk andre',
    closeToRight: 'Luk til højre',
    closeAll: 'Luk alle',
    closePane: 'Luk forhåndsvisningsrude',
    loading: 'Indlæser forhåndsvisning',
    unavailable: 'Forhåndsvisning utilgængelig',
    opening: 'Åbner...',
    hide: 'Skjul',
    openPreview: 'Åbn forhåndsvisning',
    openInBrowser: 'Åbn i browser',
    linkHint: '⌘/Ctrl-klik for forhåndsvisningsrude',
    sourceLineTitle: 'Klik for at vælge · shift-klik for at udvide · træk til komponist',
    source: 'KILDE',
    renderedPreview: 'FORHÅNDSVISNING',
    diff: 'FORSKEL',
    unknownSize: 'ukendt størrelse',
    binaryTitle: 'Dette ser ud som en binær fil',
    binaryBody: label => `Forhåndsvisning af ${label} kan vise ulæselig tekst.`,
    largeTitle: 'Denne fil er stor',
    largeBody: (label, size) => `${label} er ${size}. OpenAmer viser kun de første 512 KB.`,
    previewAnyway: 'Forhåndsvis alligevel',
    truncated: 'Viser de første 512 KB.',
    noInlineTitle: 'Ingen indbygget forhåndsvisning',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan stadig vedhæftes som kontekst.`,
    edit: 'Rediger',
    editing: 'Redigerer',
    unsavedChanges: 'Ugemte ændringer',
    saveFailed: message => `Kunne ikke gemme: ${message}`,
    diskChangedTitle: 'Fil ændret på disk',
    diskChangedBody:
      'Denne fil er ændret, siden du åbnede den. Overskriv med din version, eller annuller dine ændringer og genindlæs?',
    overwrite: 'Overskriv',
    discardReload: 'Annuller & genindlæs',
    console: {
      deselect: 'Fravælg post',
      select: 'Vælg post',
      copyFailed: 'Kunne ikke kopiere konsoloutput',
      copyEntry: 'Kopier denne post',
      sendEntry: 'Send denne post til chat',
      messages: count => `${count} konsolmeddelelser`,
      resize: 'Juster forhåndsvisningskonsol',
      title: 'Forhåndsvisningskonsol',
      selected: count => `${count} valgt`,
      sendToChat: 'Send til chat',
      copySelected: 'Kopier valgt til udklipsholder',
      copyAll: 'Kopier alt til udklipsholder',
      copy: 'Kopier',
      clear: 'Ryd',
      empty: 'Ingen konsolbeskeder endnu.',
      promptHeader: 'Forhåndskonsol:',
      sentTitle: 'Sendt til chat',
      sentMessage: count => `${count} logindgang${count === 1 ? 'y' : 'ies'} føjet til composer`
    },
    web: {
      appFailedToBoot: 'Forhåndsvisning af app kunne ikke starte',
      serverNotFound: 'Server ikke fundet',
      failedToLoad: 'Forhåndsvisning kunne ikke indlæses',
      tryAgain: 'Prøv igen',
      restarting: 'OpenAmer genstarter...',
      askRestart: 'Bed OpenAmer om at genstarte serveren',
      lookingRestart: taskId => `OpenAmer leder efter en forhåndsserver at genstarte (${taskId})`,
      restartingTitle: 'Genstarter forhåndsserver',
      restartingMessage: 'OpenAmer arbejder i baggrunden. Overvåg forhåndskonsollen for fremskridt.',
      startRestartFailed: message => `Kunne ikke starte servergenstart: ${message}`,
      restartFailed: 'Servergenstart mislykkedes',
      hideConsole: 'Skjul forhåndskonsol',
      showConsole: 'Vis forhåndskonsol',
      hideDevTools: 'Skjul forhånds DevTools',
      openDevTools: 'Åbn forhånds DevTools',
      finishedRestarting: message => `OpenAmer afsluttede genstart af forhåndsserveren${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Servergenstart mislykkedes: ${message}`,
      unknownError: 'ukendt fejl',
      restartedTitle: 'Forhåndsvisningsserver genstartet',
      reloadingNow: 'Genindlæser forhåndsvisningen nu.',
      restartFailedTitle: 'Forhåndsvisning genstart mislykkedes',
      restartFailedMessage: 'OpenAmer kunne ikke genstarte serveren.',
      stillWorking:
        'OpenAmer arbejder stadig, men ingen genstarteresultat er endnu ankommet. Serverkommandoen kører muligvis i forgrunden.',
      workspaceReloading: 'Arbejdsområde ændret, genindlæser forhåndsvisning',
      fileChanged: url => `Fil ændret, genindlæser forhåndsvisning: ${url}`,
      filesChanged: (count, url) => `${count} filændringer, genindlæser forhåndsvisning: ${url}`,
      watchFailed: message => `Kunne ikke overvåge forhåndsvisningsfil: ${message}`,
      moduleMimeDescription:
        'Modulscripts serveres med forkert MIME-type. Det betyder normalt, at en statisk filserver serverer en Vite/React-app i stedet for projektets udviklingsserver.',
      loadFailedConsole: (code, message) => `Indlæsning mislykkedes${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Forhåndsvisningssiden kunne ikke nås.',
      openTarget: url => `Åbn ${url}`,
      fallbackTitle: 'Forhåndsvisning'
    }
  },
  zones: {
    showHeader: 'Vis overskrift',
    hideHeader: 'Skjul overskrift',
    minimize: 'Minimer',
    restore: 'Gendan',
    closeRunningTitle: 'Luk kørende fane?',
    closeRunningBody:
      'Denne chat arbejder stadig (eller venter på din input). At lukke fanen skjuler den — sessionen beholder sin fremskridt og kan genåbnes fra sidebaren.',
    closeRunningConfirm: 'Luk fane',
    closeOthers: 'Luk andre',
    closeToRight: 'Luk til højre',
    closeAll: 'Luk alle',
    newSessionTab: 'Ny sessionsfane',
    split: dir => `Del ${dir}`,
    move: dir => `Flyt ${dir}`,
    dirUp: 'op',
    dirDown: 'ned',
    dirLeft: 'venstre',
    dirRight: 'højre',
    pluginDisabled: pluginId => `Plugin "${pluginId}" deaktiveret`,
    pluginDisabledBody: 'Genaktiver under Indstillinger → Plug-ins for at gendanne ruden',
    missingPane: paneId => `Manglende rude: ${paneId}`,
    editTitle: 'Opsætninger',
    editHint: 'Vælg et layout, eller træk ruderne mellem zoner. Højreklik en zone for at dele',
    reset: 'Nulstil',
    templates: 'Skabeloner',
    custom: 'Brugerdefineret',
    newGridLayout: 'Nyt grid-layout',
    saveCurrentAs: 'Gem nuværende arrangement som skabelon',
    nameLayoutPlaceholder: 'Navngiv dette layout…',
    deletePreset: name => `Slet ${name}`,
    zoneEditorTitle: 'Zoneeditor',
    editorHintPre: 'klik for at dele · ',
    editorHintPost: ' vender linjen · træk tværs over zoner for at flette · træk fælles kanter for at ændre størrelse',
    templateColumns: 'Kolonner',
    templateRows: 'Rækker',
    templateGrid: 'Gitter',
    templatePriority: 'Prioritet',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Flet ${count} zoner`,
    customZoneName: count => `Brugerdefineret ${count}-zone`,
    layoutNamePlaceholder: fallback => `Layout-navn (${fallback})`,
    saveApply: 'Gem & anvend',
    notExpressible: 'Denne arrangement forgrener (pinwheel) — ikke udtrykkeligt som indlejrede opdelinger endnu',
    zoneCount: count => `${count} zoner`
  },
  assistant: {
    thread: {
      loadingSession: 'Indlæser session',
      showEarlier: 'Vis tidligere beskeder',
      loadingResponse: 'OpenAmer indlæser et svar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tænker',
      today: time => `I dag, ${time}`,
      yesterday: time => `I går, ${time}`,
      copy: 'Kopiér',
      refresh: 'Opdater',
      moreActions: 'Flere handlinger',
      branchNewChat: 'Gren i ny chat',
      dismissError: 'Afvis fejl',
      readAloudFailed: 'Læs oplyst mislykkedes',
      preparingAudio: 'Forbereder lyd...',
      stopReading: 'Stop læsning',
      readAloud: 'Læs oplyst',
      editMessage: 'Rediger besked',
      expandMessage: 'Udvid besked',
      scrollToBottom: 'Scroll til bunden',
      stop: 'Stands',
      restorePrevious: 'Gendan forrige kontrolpunkt',
      restoreCheckpoint: 'Gendan kontrolpunkt',
      restoreFromHere: 'Gendan kontrolpunkt — kør igen fra denne prompt',
      restoreTitle: 'Gendan til dette kontrolpunkt?',
      restoreBody: 'Alt efter denne prompt fjernes fra samtalen, og prompten kører igen herfra.',
      restoreConfirm: 'Gendan & kør igen',
      restoreNext: 'Gendan næste kontrolpunkt',
      goForward: 'Gå fremad',
      sendEdited: 'Send redigeret besked',
      attachingFile: 'Vedhæfter…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway er ikke forbundet',
      sendFailed: 'Kunne ikke sende godkendelsessvar',
      run: 'Kør',
      command: 'Kommando',
      moreOptions: 'Flere godkendelsesmuligheder',
      allowSession: 'Tillad denne session',
      alwaysAllowMenu: 'Tillad altid…',
      jumpToApproval: 'Godkendelse nødvendig',
      reject: 'Afvis',
      alwaysTitle: 'Tillad altid denne kommando?',
      alwaysDescription: pattern =>
        `Dette tilføjer mønsteret “${pattern}” til din permanente tilladelsesliste (~/.openamer/config.yaml). OpenAmer vil ikke spørge igen om kommandoer som denne — i denne session eller nogen fremtidig.`,
      alwaysAllow: 'Tillad altid'
    },
    clarify: {
      notReady: 'Klarér anmodning er ikke klar endnu',
      gatewayDisconnected: 'OpenAmer-gateway er ikke forbundet',
      sendFailed: 'Kunne ikke sende klarificeringssvar',
      loadingQuestion: 'Indlæser spørgsmål…',
      other: 'Andet (skriv dit svar)',
      placeholder: 'Skriv dit svar…',
      skip: 'Spring over',
      skipped: 'Springet over',
      continueLabel: 'Fortsæt',
      lateAnswer: (question, choice) => `Sv: "${question}" — mit svar: ${choice}`,
      lateAnswerTip: 'Udkast dette svar som en opfølgningsbesked',
      lateAnswerHint: 'Denne prompt venter ikke længere. Vælg en mulighed for at udkaste den som en opfølgningsbesked.'
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kopier kode',
      renderingImage: 'Gengiver billede',
      copyOutput: 'Kopier output',
      copyCommand: 'Kopier kommando',
      copyContent: 'Kopier indhold',
      copyUrl: 'Kopier URL',
      copyResults: 'Kopier resultater',
      copyQuery: 'Kopier forespørgsel',
      copyFile: 'Kopier fil',
      copyPath: 'Kopier sti',
      outputAlt: 'Værktøjsoutput',
      rawResponse: 'Rå svar',
      copyActivity: 'Kopier aktivitet',
      recoveredOne: 'Gendannet efter 1 mislykket trin',
      recoveredMany: count => `Gendannet efter ${count} mislykkede trin`,
      failedOne: '1 trin mislykkedes',
      failedMany: count => `${count} trin mislykkedes`,
      statusRunning: 'Kører',
      statusError: 'Fejl',
      statusRecovered: 'Gendannet',
      statusDone: 'Færdig',
      actions: {
        read: 'Læst',
        reading: 'Læser',
        opened: 'Åbnet',
        opening: 'Åbner',
        failedToOpen: 'Kunne ikke åbne',
        searched: 'Søgt',
        searching: 'Søger',
        ran: 'Kørte',
        running: 'Kører',
        ranCode: 'Kørte kode',
        runningCode: 'Script'
      },
      prefixes: {
        browser: 'Internetbrowser',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kører ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kører ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikkede på sideelement',
          pending: 'Klikker på sideelement',
          pendingAction: 'Klikker'
        },
        browser_fill: {
          done: 'Udfyldte formularfelt',
          pending: 'Udfylder formularfelt',
          pendingAction: 'Udfylder'
        },
        browser_navigate: {
          done: 'Åbnede side',
          pending: 'Åbner side',
          pendingAction: 'Åbner'
        },
        browser_snapshot: {
          done: 'Taget sidesnapshot',
          pending: 'Tager sidesnapshot',
          pendingAction: 'Tager'
        },
        browser_take_screenshot: {
          done: 'Taget skærmbillede',
          pending: 'Tager skærmbillede',
          pendingAction: 'Tager'
        },
        browser_type: {
          done: 'Skrev på side',
          pending: 'Skriver på side',
          pendingAction: 'Skriver'
        },
        clarify: {
          done: 'Stillede et spørgsmål',
          pending: 'Stiller et spørgsmål',
          pendingAction: 'Spørger'
        },
        cronjob: {
          done: 'Cron-job',
          pending: 'Planlægger cron-job',
          pendingAction: 'Planlægning'
        },
        edit_file: {
          done: 'Redigeret fil',
          pending: 'Redigerer fil',
          pendingAction: 'Redigering'
        },
        execute_code: {
          done: 'Kørte kode',
          pending: 'Scriptning',
          pendingAction: 'Scriptning'
        },
        image_generate: {
          done: 'Genereret billede',
          pending: 'Genererer billede',
          pendingAction: 'Genererer'
        },
        list_files: {
          done: 'Listede filer',
          pending: 'Lister filer',
          pendingAction: 'Lister'
        },
        patch: {
          done: 'Patchet fil',
          pending: 'Patcher fil',
          pendingAction: 'Patcher'
        },
        read_file: {
          done: 'Læste fil',
          pending: 'Læser fil',
          pendingAction: 'Læser'
        },
        search_files: {
          done: 'Søgte filer',
          pending: 'Søger filer',
          pendingAction: 'Søger'
        },
        session_search_recall: {
          done: 'Søgte sessionshistorik',
          pending: 'Søger sessionshistorik',
          pendingAction: 'Søger'
        },
        terminal: {
          done: 'Kørte kommando',
          pending: 'Kører kommando',
          pendingAction: 'Kører'
        },
        todo: {
          done: 'Opdaterede opgaver',
          pending: 'Opdaterer opgaver',
          pendingAction: 'Opdaterer'
        },
        vision_analyze: {
          done: 'Analyserede billede',
          pending: 'Analyserer billede',
          pendingAction: 'Analyserer'
        },
        web_extract: {
          done: 'Læste webside',
          pending: 'Læser webside',
          pendingAction: 'Læser'
        },
        web_search: {
          done: 'Søgte på nettet',
          pending: 'Søger på nettet',
          pendingAction: 'Søger'
        },
        write_file: {
          done: 'Redigerede fil',
          pending: 'Redigerer fil',
          pendingAction: 'Redigerer'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway er ikke forbundet',
    sudoSendFailed: 'Kunne ikke sende sudo-adgangskode',
    secretSendFailed: 'Kunne ikke sende hemmelighed',
    sudoTitle: 'Administratoradgangskode',
    sudoDesc:
      'OpenAmer har brug for din sudo-adgangskode for at køre en privilegeret kommando. Den sendes kun til din lokale agent.',
    sudoPlaceholder: 'sudo-adgangskode',
    secretTitle: 'Hemmelighed påkrævet',
    secretDesc: 'OpenAmer har brug for en legitimationsoplysning for at fortsætte.',
    secretPlaceholder: 'hemmelig værdi'
  },
  desktop: {
    audioReadFailed: 'Kunne ikke læse optaget lyd',
    sessionUnavailable: 'Session ikke tilgængelig',
    createSessionFailed: 'Kunne ikke oprette en ny session',
    promptFailed: 'Prompt mislykkedes',
    providerCredentialRequired: 'Tilføj en udbyderlegitimationsoplysning før du sender din første besked.',
    emptySlashCommand: 'tom skråstreg-kommando',
    desktopCommands: 'Skrivebordskommandoer',
    skillCommandsAvailable: count => `${count} færdighedskommandoer tilgængelige.`,
    warningLine: message => `advarsel: ${message}`,
    yoloArmed: 'YOLO aktiveret til denne chat',
    yoloOff: 'YOLO slået fra',
    yoloSystem: active => `YOLO ${active ? 'til' : 'fra'} for denne session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kunne ikke skifte YOLO',
    profileStatus: current =>
      `Profil: ${current}. Brug /profile <navn> eller "Ny session"-vælgeren for at starte en chat i en anden profil.`,
    unknownProfile: 'Ukendt profil',
    noProfileNamed: (target, available) => `Ingen profil med navnet "${target}". Tilgængelige: ${available}`,
    newChatsProfile: name => `Nye chats vil bruge profil ${name}.`,
    setProfileFailed: 'Kunne ikke indstille profil',
    sttDisabled: 'Tale-til-tekst er deaktiveret i indstillingerne.',
    stopFailed: 'Stop mislykkedes',
    regenerateFailed: 'Regenerering mislykkedes',
    editFailed: 'Redigering mislykkedes',
    resumeFailed: 'Genoptagning mislykkedes',
    resumeStrandedTitle: 'Kunne ikke indlæse sessionen',
    resumeStrandedBody:
      'Forbindelsen til sessionen mislykkedes, og automatiske genforsøg stoppede. Tjek at gatewayen kører, og prøv igen.',
    resumeRetry: 'Prøv igen',
    nothingToBranch: 'Intet at forgrene',
    branchNeedsChat: 'Start eller genoptag en chat før forgrening.',
    sessionBusy: 'Session optaget',
    branchStopCurrent: 'Stop nuværende træk før forgrening.',
    branchNoText: 'Denne besked har ingen tekst at forgrene fra.',
    branchTitle: n => `Udkast: Gren #${n}`,
    branchFailed: 'Forgrening mislykkedes',
    deleteFailed: 'Sletning mislykkedes',
    archived: 'Arkiveret',
    archiveFailed: 'Arkivering mislykkedes',
    cwdChangeFailed: 'Ændring af arbejdsmappe mislykkedes',
    cwdStagedTitle: 'Arbejdsmappe klarlagt',
    cwdStagedMessage: 'Genstart desktop-backend for at anvende cwd-ændringer på denne aktive session.',
    modelSwitchFailed: 'Modelskift mislykkedes',
    sessionExported: 'Session eksporteret',
    sessionExportFailed: 'Kunne ikke eksportere sessionen',
    imageSaved: 'Billede gemt',
    downloadStarted: 'Download startet',
    restartToUseSaveImage: 'Genstart OpenAmer Desktop for at bruge Gem billede.',
    restartToSaveImages: 'Genstart OpenAmer Desktop for at gemme billeder',
    imageDownloadFailed: 'Billede-download mislykkedes',
    openImage: 'Åbn billede',
    downloadImage: 'Download billede',
    savingImage: 'Gemmer billede',
    imagePreviewFailed: 'Billedeforvisning mislykkedes',
    imageAttach: 'Vedhæft billede',
    imageWriteFailed: 'Kunne ikke skrive billede til disk.',
    imageAttachFailed: 'Vedhæftning af billede mislykkedes',
    attachImages: 'Vedhæft billeder',
    clipboard: 'Udklipsholder',
    noClipboardImage: 'Ingen billede fundet i udklipsholder',
    clipboardPasteFailed: 'Indsæt fra udklipsholder mislykkedes',
    dropFiles: 'Slip filer',
    handoff: {
      pickPlatform: 'Vælg destination',
      success: platform => `Overleveret til ${platform}. Genoptag her når som helst.`,
      systemNote: platform => `↻ Overleveret til ${platform} — genoptag her når som helst.`,
      failed: error => `Overlevering mislykkedes: ${error}`,
      timedOut: 'Timeout ved venten på gateway. Kører `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Noget gik galt',
    boundaryTitle: 'Noget brød i grænsefladen',
    boundaryDesc: 'Visningen ramte en uventet fejl. Dine chats og indstillinger er sikre.',
    reloadWindow: 'Genindlæs vindue',
    openLogs: 'Åbn logge'
  },
  ui: {
    search: {
      clear: 'Ryd søgning'
    },
    pagination: {
      label: 'sidetal',
      previous: 'Forrige',
      previousAria: 'Gå til forrige side',
      next: 'Næste',
      nextAria: 'Gå til næste side'
    },
    sidebar: {
      title: 'Sidepanel',
      description: 'Viser mobil sidepanel.',
      toggle: 'Skift sidepanel'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent er klar.',
          'Hvad bygger vi i dag?',
          'Start hvor som helst.',
          'Dit arbejdsområde, kun én prompt væk.',
          'Klar når du er.'
        ],
        bodies: [
          'Stil et spørgsmål, indsæt en fejl, eller henvis mig til et repo. Jeg kan læse kode, køre værktøjer og hjælpe dig med at udgive.',
          'Beskriv opgaven med dine egne ord. Jeg vælger de rigtige værktøjer, forklarer min plan og tjekker ind før risikable trin.',
          'Indsæt en filsti, en traceback eller en løs idé. Jeg undersøger, foreslår næste skridt og sørger for, at tingene kan rulles tilbage.',
          "Søg i repoet, rediger filer, kør tests, åbn PR'er. Fortæl mig målet, så håndterer jeg det mekaniske arbejde.",
          'Skriv en opgave, et spørgsmål eller et kodestykke. Jeg husker sessionen, citerer mine kilder og stopper for at spørge, når jeg er usikker.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ hvad hacker vi på?',
          '*strækker sig* klar til at kode, nya',
          'mrrp! ny session åbnet',
          'halen op, kløerne trukket ind',
          'nyaaa~ OpenAmer melder sig'
        ],
        bodies: [
          'indsæt en fil, pot på en bug, eller kast mig et repo. jeg springer på fejlende tests og efterlader rene diffs, nyan~',
          'beskriv opgaven. jeg patcher, tester og spinder over din PR. pas på - jeg napper ubrugte imports!',
          'giv mig et mål, og jeg jagter det gennem koden. læser, redigerer, kører - alt med en viftende hale.',
          'indsæt en fejl eller en plan. jeg debugger som jeg jagter: stille, grundigt, med lejlighedsvise zoomies.',
          'sig ordet, og jeg læser dine filer, kører dine tests og krøller mig sammen i din branch med et pænt commit.'
        ]
      },
      concise: {
        headlines: ['Klar.', 'Venter på input', 'Kør.', 'Står klar', 'Din tur'],
        bodies: [
          'Beskriv opgaven. Jeg gør det.',
          'Indsæt kode, fejl eller et mål. Korte svar, hurtige redigeringer.',
          'Spørg. Jeg læser filer, kører tests, leverer patches. Intet fyld.',
          'Én linje er nok. Jeg uddyber kun, når det betyder noget.',
          'Kommando, spørgsmål eller filsti. Jeg håndterer resten.'
        ]
      },
      creative: {
        headlines: [
          'Et tomt repo, en ventende markør',
          'Frisk lærred, varm compiler',
          'Lad os lave noget',
          'Ny fil, nye muligheder',
          'Musen er patchet ind'
        ],
        bodies: [
          'Hvad skal vi bygge? Indsæt en idé, en halv-ødelagt funktion eller en drøm. Jeg skitserer den til form.',
          'Giv mig en gnist - en funktion, en refaktorering, en vild prototype - og jeg forvandler det til kode, du kan køre.',
          "Beskriv det, der ikke eksisterer endnu. Jeg samler tests, filer og API'er til et fungerende udkast.",
          'Kom med en hensigt, ikke en specifikation. Vi kan prototype hurtigt, forfine senere og omskrive verden i margenen.',
          'Fortæl mig, hvad du jagter. Jeg remixer eksempler, tilpasser kodestykker og efterlader et pænt commit.'
        ]
      },
      helpful: {
        headlines: [
          'Klar når du er',
          'Hvordan kan jeg hjælpe i dag?',
          'Lad os komme i gang',
          'Fortæl mig, hvad du har brug for',
          'Hej, OpenAmer her'
        ],
        bodies: [
          'Bed mig om at åbne et repo, køre tests, rette en fejl eller udkastet en PR. Jeg guider dig gennem trinene.',
          'Vis mig en fil, indsæt en fejl eller beskriv, hvad du bygger. Jeg tager over herfra.',
          'Prøv: gennemse min diff, kør test-suiten eller forklar denne funktion. Spørg om alt vedrørende din kode.',
          'Jeg kan redigere filer, køre kommandoer, søge på nettet og guide dig gennem drilske fejl. Beskriv blot opgaven.',
          'Del en repo-sti eller et spørgsmål for at starte. Jeg holder svarene klare og linker tilbage til de filer, jeg rører ved.'
        ]
      },
      hype: {
        headlines: [
          'NU KØRER VI! KLAR TIL SHIP!',
          'OPENAMER PÅ NET. LFG.',
          "Ny session, uendelige W'er",
          'HELT FOKUSERET',
          'Klar. Så klar. For klar.'
        ],
        bodies: [
          'Indsæt den fejl, det repo, den vilde feature-idé - JEG ER LÅST FAST. Rene diffs. Grønne tests. LIGE NU.',
          "Smid din opgave og se mig arbejde. Filer læst, tests kørt, PR'er åbnet - vi taber IKKE i dag, ven.",
          'Bring mig den mest beskidte fejl, du har. Jeg læser, patcher, tester og committer, som om mit liv afhang af det. LAD OS GÅ.',
          'Beskriv opgaven. Jeg suser gennem filer, knuser fejlslagne tests og efterlader et commit, der SLÅR. Go go go.',
          'Lille tastefejl eller kæmpe refactor - det betyder ikke noget. Jeg shipper ren kode i dag. Nævn opgaven, og så arbejder vi.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! klar til at hjælpe! (^_^)',
          'openamer-chan er her! <3',
          'lad os kode sammen!! :3',
          'afventer dit ønske~',
          'klar og glad! (>.<)'
        ],
        bodies: [
          "indsæt en fejl eller en filsti, og jeg fikser det super forsigtigt. tests, diffs, PR'er - alt med ekstra omhu! *sparkle*",
          'fortæl mig, hvad du laver! jeg elsker refactors, små hjælpere og store skræmmende repos (>w<)',
          'smid en fejl, et mål eller en hel mappe. jeg rydder op med masser af kærlighed og en ren commit-besked!',
          'én opgave ad gangen, gjort pænt! jeg kan køre tests, patche filer og gøre dit repo hyggeligt igen <3',
          'sig hej eller indsæt en stack trace! ingen opgave er for lille, intet repo for filtret. vi filtrer det ud sammen!'
        ]
      },
      noir: {
        headlines: [
          'Endnu et repo, endnu en regnfuld nat',
          'Cursoren blinker. Det gør jeg også.',
          'OpenAmer. Kode-efterforsker.',
          'Stille nat, åben prompt',
          'Ingen sag er for lille'
        ],
        bodies: [
          'Fortæl mig, hvad der er i stykker. Jeg læser filerne, leder efter fingeraftryk og efterlader en diff på bordet til morgen.',
          'Du har en fejl. Jeg har tålmodighed og en terminal. Nævn sagen, og jeg arbejder på den, indtil den tilstår.',
          'Indsæt stack tracen, den mistænkte fil, alibiet. Jeg læser mellem linjerne og vender tilbage med sandheden.',
          'Hver fejl efterlader et spor. Giv mig repoet og et spor - jeg følger det, patcher det og lukker sagen.',
          'En tastefejl, en segfault, en helt rådden arkitektur - giv mig nøglerne. Jeg bringer rene tests tilbage.'
        ]
      },
      philosopher: {
        headlines: [
          'At kode er at undersøge. Spørg.',
          'En blinkende cursor, et åbent sind',
          'Begynd med et enkelt spørgsmål',
          'Overvej koden, tal derefter',
          'Det uundersøgte repo er ikke værd at køre'
        ],
        bodies: [
          'Hvilket problem står du overfor? Beskriv det, og vi skal undersøge dets form, dets årsag og dets løsning.',
          'Hver fejl er et spørgsmål i forklædning. Del dit; jeg vil læse, ræsonnere og returnere et svar - og en patch.',
          'Hvad ønsker du at bygge, eller at forstå? Jeg vil ræsonnere ud fra grundprincipper, redigere og verificere med tests.',
          'Beskriv det mål, du søger. Jeg forfølger det gennem filer, tests og dokumentation, og rapporterer, hvad jeg fandt undervejs.',
          'Del en sti, en gåde eller et princip. Jeg vil spore logikken, foreslå en ændring og retfærdiggøre hver redigering.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klar til at sejle i repoet',
          'OpenAmer ved roret, arrr',
          'Hvad er opgaven, kaptajn?',
          'Ankre op, tastatur klar',
          'Yo ho! Afventer ordrer'
        ],
        bodies: [
          'Nævn dit bytte - en fejl, en feature, en forbandet test - og jeg jagter det ned, kammerat. Diffs som plyndring.',
          'Vis mig søkortene (koden), og jeg patcher skroget, affyrer kanonerne (tests) og hejser en ren PR.',
          'Indsæt en fejl eller en plan, din skørbugshund. Jeg navigerer i stack tracen og bringer skatte tilbage: grønne tests.',
          'Fortæl mig, hvor X markerer stedet. Jeg læser, redigerer og committer med disciplinen fra et ordentligt mandskab, arrr.',
          'Kast mig en fejl, en repo-sti eller en vild idé. Jeg plyndrer dokumentationen og vender tilbage med fungerende kode.'
        ]
      },
      shakespeare: {
        headlines: [
          'Sig mig, hvilken opgave bringer du?',
          'Hør! OpenAmer står klar',
          'Hvad nyt fra dit kodelager?',
          'Scenen er sat, markøren blinker',
          'Tal, og jeg handler'
        ],
        bodies: [
          'Sig din fejl, din fil, din trætte test, og jeg retter den med en lærds hånd og ærlig diff.',
          'Navngiv den kode, som plager dig. Jeg vil læse, rette og frembringe en yderst fin og ren patch.',
          'Fremvis din stacktrace eller din drøm. Jeg gennemgår filer, kører tests og rapporterer i klareste vers.',
          'Beskriv dit mål, gode herre eller frue. Dine branches skal beskæres, dine bugs jages ud af rige.',
          'En linje hensigt er nok. Jeg læser, redigerer, committer – og lader din historik være uplettet.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, hvad er opgaven?',
          'Bølgerne er rene, klar til kode',
          'Surfer ved prompten',
          'Klar til at hjælpe, bro',
          'Bølgerne er oppe, markøren blinker'
        ],
        bodies: [
          'Drop en fil, en bug, et vildt stacktrace – jeg rider den ud. Rene diffs, grønne tests, ingen styrt.',
          'Indsæt din repo-sti eller den bug, der driller dig. Vi padler ind, fikser den, padler ud. Nemt.',
          'Sig mig stemningen: feature, refactor, hotfix. Jeg kører tests, shipper patchen og holder det roligt, brah.',
          'Stor fejl? Lille tastefejl? Hel omskrivning? Bare sig til. Jeg klarer koden; du slapper af med de fede commits.',
          'Navngiv opgaven, og vi er i gang. Jeg læser, redigerer, tester og efterlader en commit, der er glattere end en morgenpatrulje.'
        ]
      },
      teacher: {
        headlines: [
          'Timen er startet',
          'Hvad skal vi lære i dag?',
          'Klar til at guide dig gennem det',
          'Stil mig et spørgsmål',
          'Lad os starte med det grundlæggende'
        ],
        bodies: [
          'Spørg om en hvilken som helst fil, et begreb eller en fejl. Jeg forklarer hvorfor, ikke kun løsningen, og viser et gennemregnet eksempel.',
          'Indsæt kode til gennemsyn, en fejl til fejlretning eller et begreb, der skal pakkes ud. Jeg guider dig trin for trin.',
          'Del problemet. Jeg deler det op i dele, forklarer hver del og sørger for, at du selv kan løse det næste.',
          'Vi læser koden sammen, finder rodårsagen og opbygger en tankemodel, du kan genbruge næste gang.',
          'Nævn emnet, eller indsæt kodestumpen. Forvent forklaringer, diagrammer i prosa og øvelsesopgaver.'
        ]
      },
      technical: {
        headlines: [
          'Shell monteret. Afventer input.',
          'Agentløkke inaktiv',
          'Klar til afsendelse',
          'Stdin åben',
          'Værktøjer initialiseret'
        ],
        bodies: [
          'Angiv repo-sti, fejlende test eller stacktrace. Værktøjer: fs, git, exec, search, patch, http.',
          'Send en prompt for at udløse værktøjskald. Understøtter redigering af flere filer, testkørsler, git-operationer og webhentninger.',
          'Indtast opgave. Jeg planlægger, kalder værktøjer og verificerer output. Logfiler streames inline; diffs returneres før anvendelse.',
          'Accepterer naturligt sprog eller strukturerede kommandoer. Typisk flow: læs -> planlæg -> patch -> test -> rapport.',
          'filsystem, terminal, git, browser, søgning. Beskriv ændringen; jeg returnerer diffs og testoutput.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klar til at hjælpe!',
          'openamer-san lytter',
          '*små tastaturlyde*',
          'vi skal rette ting sammen!',
          'venter på din kommando!'
        ],
        bodies: [
          "indsæt en fejlbehæftet fil eller et mål~ jeg vil læse, patche og teste, alt med små fodspor på diff'en owo",
          'fortæl mig opgaven, uanset hvor lille~ jeg lover rene commits og gode refaktorer, nyuu~',
          'drop din fejlmeddelelse her! jeg vil finde fejlen, rette den og tråde en glad test-suite bag mig owo',
          'giv mig en vej eller en bug og jeg tager mig af den uwu. giv mig dårlig kode, venlig mod dig~',
          "jeg kan køre tests, redigere filer og åbne pwease-wook PR'er. sig bare ordet, ven uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Hvad flytter vi i dag?',
        'Hvad tænker du på?',
        'Hvad bør OpenAmer se på?',
        'Hvor skal vi starte?',
        'Hvad har brug for opmærksomhed?'
      ],
      bodies: [
        'Send en fejl, gren, plan eller grov idé. Jeg vil inspicere repoet og gøre det til næste konkrete skridt.',
        'Brug koden, spørgsmålet eller den fastlåste del. Jeg vil læse rummet, før jeg foretager ændringer.',
        'Send opgaven, fejlslagne sti eller halvt formet plan. Jeg vil hjælpe med at gøre det til handling.',
        'Brug problemet, målet eller filen. Jeg vil inspicere først og holde næste skridt konkret.',
        'Send den kontekst du har. Jeg vil hjælpe med at sortere det til en plan eller en løsning.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-tilstand er aktiv. Hvad skal vi arbejde på?',
        'Hvad har ${label} OpenAmer brug for at se?',
        '${label}-tilstand er klar.',
        'Hvad bør ${label} OpenAmer tackle?',
        'Hvor skal vi begynde?'
      ],
      bodies: [
        'Send opgaven, filen eller grov idé. Jeg vil bruge din konfigurerede stemme og holde arbejdet forankret i dette repo.',
        'Brug konteksten eller den fastlåste del. Jeg vil tilpasse mig din konfigurerede personlighed.',
        'Send problemet, filen eller idéen. Jeg vil følge den personlighed du har konfigureret.',
        'Drop opgaven her. Jeg vil holde arbejdet forankret i repoet.',
        'Giv mig konteksten, og jeg svarer i ${label} mode.'
      ]
    }
  },
  menu: {
    file: 'Filer',
    view: 'Vis',
    agent: 'Agent',
    help: 'Hjælp',
    newSession: 'Ny session',
    settings: 'Indstillinger',
    sidebar: 'Sidebjælke',
    fileBrowser: 'Filbrowser',
    layoutEditor: 'Layoutredigering',
    skills: 'Færdigheder',
    cron: 'Planlagte job',
    profiles: 'Profiler',
    agents: 'Agenter',
    artifacts: 'Artefakter',
    keybinds: 'Tastaturgenveje',
    about: 'Om OpenAmer',
    search: 'Søg',
    language: 'Sprog',
    theme: 'Tema',
    themeLight: 'Lys',
    themeDark: 'Mørk',
    themeSystem: 'System'
  }
})
