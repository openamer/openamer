import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// nb — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nb = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'Stemmeopptak er ikke tilgjengelig ennå.',
      tryRecordingAgain: 'Prøv å ta opp igjen.',
      unavailable: 'Stemme ikke tilgjengelig',
      configureSpeechToText: 'Konfigurer tale-til-tekst for å bruke talemodus.',
      couldNotStartSession: 'Kunne ikke starte taleøkt',
      microphoneAccessDenied: 'Mikrofontilgang avslått.',
      microphoneConstraintsUnsupported: 'Denne enheten støtter ikke mikrofonbegrensninger.',
      microphoneFailed: 'Mikrofonen feilet',
      microphoneInUse: 'Mikrofonen brukes allerede av en annen app.',
      microphonePermissionDenied: 'Mikrofontilgang ble avslått.',
      microphoneStartFailed: 'Kunne ikke starte mikrofonopptak.',
      microphoneUnsupported: 'Dette kjøremiljøet støtter ikke mikrofonopptak.',
      noMicrophone: 'Ingen mikrofon funnet.',
      noSpeechDetected: 'Ingen tale registrert',
      playbackFailed: 'Avspilling av tale mislyktes',
      recordingFailed: 'Taleopptak mislyktes',
      transcriptionFailed: 'Transkripsjon av tale mislyktes'
    },
    native: {
      approvalTitle: 'Godkjenning nødvendig',
      approveAction: 'Godkjenn',
      rejectAction: 'Avvis',
      inputTitle: 'Inndata nødvendig',
      inputBody: 'OpenAmer venter på svaret ditt.',
      turnDoneTitle: 'OpenAmer er ferdig',
      turnDoneBody: 'Svaret er klart.',
      turnErrorTitle: 'Vending feilet',
      backgroundDoneTitle: 'Bakgrunnsoppgave fullført',
      backgroundFailedTitle: 'Bakgrunnsoppgave feilet',
      creditsTitle: 'Kreditter'
    },
    region: 'Varsler',
    hide: 'Skjul',
    show: 'Vis',
    more: count => `${count} flere ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Tøm alle',
    dismiss: 'Lukk varsel',
    details: 'Detaljer',
    copyDetail: 'Kopier detalj',
    copyDetailFailed: 'Kunne ikke kopiere varseldetaljen',
    backendOutOfDateTitle: 'Backend er utdatert',
    backendOutOfDateMessage:
      'OpenAmer-backend-en din er eldre enn dette skrivebordsbygget og kan fungere feil. Oppdater for å justere dem.',
    installMethodUnsupportedTitle: 'Installasjonsmetoden støttes ikke',
    updateOpenAmer: 'Oppdater OpenAmer',
    updateReadyTitle: 'Oppdatering klar',
    updateReadyMessage: count => `${count} ny endring${count === 1 ? '' : 's'} tilgjengelig.`,
    seeWhatsNew: 'Se hva som er nytt',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT trenger ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs avviste API-nøkkelen (401).',
      gatewayAuthFailed: 'Autentisering mot gatewayen mislyktes — sjekk API_SERVER_KEY.',
      methodNotAllowed:
        'Skrivebordsbackend-en avviste forespørselen (405 Method Not Allowed). Prøv å starte OpenAmer Desktop på nytt.',
      microphonePermission: 'Mikrofontilgang ble avslått.',
      openaiRejectedApiKey: 'OpenAI avviste API-nøkkelen.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avviste API-nøkkelen (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS trenger VOICE_TOOLS_OPENAI_KEY eller OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'Ingen OpenAmer-kreditter igjen',
    fallbackMessage: 'Kontoen din har ingen kreditter igjen. Legg til kreditter for å fortsette.',
    openBilling: 'Åpne fakturering',
    addCredits: 'Legg til kreditter',
    dismiss: 'Avbryt',
    titleProvider: provider => `Tom for kreditter — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Skjul sidepanel',
    showSidebar: 'Vis sidepanel',
    search: 'Søk',
    searchTitle: 'Søk etter økter, visninger og handlinger',
    swapSidebarSides: 'Bytt sidepanel-sider',
    swapSidebarSidesTitle: 'Bytt plasseringen av økter og filbehandler',
    hideRightSidebar: 'Skjul høyre sidepanel',
    showRightSidebar: 'Vis høyre sidepanel',
    muteHaptics: 'Demp haptikk',
    unmuteHaptics: 'Slå på haptikk',
    openSettings: 'Åpne innstillinger',
    openStarmap: 'Åpne minnegraf',
    openKeybinds: 'Tastatursnarveier',
    layoutEditor: 'Layoutredigerer',
    layoutEditorTitle: 'Layoutredigerer — ⌘-klikk tilbakestiller layouten',
    minimize: 'Minimer',
    maximize: 'Maksimer',
    closeWindow: 'Lukk'
  },
  keybinds: {
    title: 'Tastatursnarveier',
    search: 'Søk etter snarveier…',
    rebind: 'Ombind',
    reset: 'Tilbakestill til standard',
    resetAll: 'Tilbakestill alt',
    pressKey: 'Trykk en tast…',
    subtitle: open => `Klikk en snarvei for å endre den · ${open} åpner dette panelet igjen.`,
    set: 'angitt',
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
      'session.newTab': 'Ny øktfane',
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
      'workspace.newWorktree': 'Nytt worktree',
      'composer.focus': 'Fokuser skrivefeltet',
      'composer.modelPicker': 'Åpne modellvelger',
      'composer.voice': 'Start / stopp talesamtale',
      'view.toggleSidebar': 'Vis/skjul økt sidelinje',
      'view.toggleRightSidebar': 'Vis/skjul filutforsker',
      'view.toggleReview': 'Vis/skjul gjennomgangspanel',
      'view.showFiles': 'Vis filutforsker',
      'view.showTerminal': 'Vis/skjul terminal',
      'view.newTerminal': 'Ny terminal',
      'view.nextTerminal': 'Neste terminal',
      'view.prevTerminal': 'Forrige terminal',
      'view.closeTerminal': 'Lukk terminal',
      'view.terminalSelection': 'Send terminalutvalg til skrivefeltet',
      'view.closeTab': 'Lukk fane',
      'view.reopenTab': 'Åpne lukket fane på nytt',
      'view.flipPanes': 'Bytt sidelinjesider',
      'appearance.toggleMode': 'Bytt lys / mørk',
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
      'profile.toggleAll': 'Vis/skjul alle-profiler-visning',
      'profile.create': 'Opprett profil',
      'composer.send': 'Send melding',
      'composer.newline': 'Sett inn linjeskift',
      'composer.steer': 'Styr den kjørende runden',
      'composer.queue': 'Sett melding i kø',
      'composer.sendQueued': 'Send neste runde i køen',
      'composer.mention': 'Referer filer, mapper, URL-er',
      'composer.slash': 'Palett for skråstrekkommandoer',
      'composer.help': 'Hurtighjelp',
      'composer.history': 'Bla gjennom popover / historikk',
      'composer.cancel': 'Lukk popover · avbryt kjøring'
    }
  },
  sidebar: {
    row: {
      sessionRunning: 'Økt pågår',
      needsInput: 'Trenger innspill',
      waitingForAnswer: 'Venter på svar',
      finishedUnread: 'Ferdig — ulest',
      backgroundRunning: 'Bakgrunnsoppgave pågår',
      renamed: 'Navn endret',
      renameFailed: 'Omtaling mislyktes',
      renameTitle: 'Gi økten nytt navn',
      renameDesc: 'Gi denne chatten et minneverdig navn. La stå tomt for å tømme.',
      untitledPlaceholder: 'Økt uten navn',
      ageNow: 'nå',
      ageHour: 't',
      pin: 'Fest',
      unpin: 'Løsne',
      copyId: 'Kopier ID',
      export: 'Eksporter',
      branchFrom: 'Gren',
      rename: 'Gi nytt navn',
      archive: 'Arkiver',
      newWindow: 'Nytt vindu',
      hideTabBar: 'Skjul fanegrensen',
      openInNewTab: 'Åpne i ny fane',
      openInSplit: 'Åpne i delt visning',
      copyIdFailed: 'Kunne ikke kopiere sesjons-ID',
      sessionActions: 'Økthandlinger',
      actionsFor: title => `Handlinger for ${title}`,
      handoffOrigin: platform => `Overlevert fra ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Samtale ${id}`,
      ageDay: 'd',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Tidligere i dag',
      yesterday: 'I går',
      thisWeek: 'Tidligere denne uken',
      lastWeek: 'Forrige uke',
      thisMonth: 'Tidligere denne måneden'
    },
    projects: {
      staleBackend:
        'Oppdater OpenAmer-backenden for å opprette prosjekter — backenden din er eldre enn denne skrivebordsappen (Innstillinger → Oppdateringer → Backend).',
      deleteConfirm:
        'Dette fjerner det lagrede prosjektet fra OpenAmer. Filer, git-repositorier og arbeidskopier forblir urørt.',
      startWork: 'Ny arbeidskopi',
      newWorktreeTitle: 'Ny arbeidskopi',
      newWorktreeDesc: 'Gi grenen for denne arbeidskopien et navn.',
      branchPlaceholder: 'f.eks. min-funksjon',
      baseBranchPlaceholder: 'Søk i grener…',
      baseBranchNone: 'Ingen grener funnet',
      startWorkFailed: 'Kunne ikke opprette arbeidskopi',
      convertBranch: 'Konverter en gren…',
      convertBranchTitle: 'Konverter en gren',
      convertBranchDesc: 'Åpne grener som er sjekket ut, eller opprett en arbeidskopi for en ledig gren.',
      convertBranchPlaceholder: 'Søk i grener…',
      convertBranchInstead: 'Konverter en eksisterende gren',
      branchOpenExisting: 'åpne',
      branchSwitchHome: 'bytt til hjem',
      branchCreateWorktree: 'ny arbeidskopi',
      branchesLoading: 'Laster inn grener…',
      noBranches: 'Ingen grener funnet',
      removeWorktree: 'Fjern arbeidskopi',
      removeWorktreeFailed: 'Kunne ikke fjerne arbeidskopien (uendrede endringer?)',
      removeWorktreeConfirm:
        'Fjern den fra git (sletter arbeidskopi-katalogen; grenen beholdes), eller skjul bare feltet fra sidepanelet og behold arbeidskopien på disken.',
      removeWorktreeDirty:
        'Denne arbeidskopien har uendrede endringer. Tving fjerning (forkaster endringene), eller skjul bare feltet og behold arbeidskopien på disken.',
      forceRemove: 'Tving fjerning',
      back: 'Alle prosjekter',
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
      ideaGenerating: 'Genererer…',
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
      reveal: 'Vis i mappen',
      copyPath: 'Kopier sti',
      removeFromSidebar: 'Skjul fra sidelinjen',
      createFailed: 'Kunne ikke opprette prosjektet',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Åpne ${label}`,
      reorder: label => `Endre rekkefølgen på ${label}`,
      toggle: label => `Vis/skjul økter for ${label}`
    },
    loading: 'Laster inn…',
    loadMore: 'Last inn flere',
    nav: {
      'new-session': 'Ny økt',
      skills: 'Funksjoner',
      messaging: 'Meldinger',
      artifacts: 'Artefakter'
    },
    searchAria: 'Søk i økter',
    searchPlaceholder: 'Søk i økter…',
    clearSearch: 'Tøm søket',
    noMatch: query => `Ingen økter samsvarer med «${query}».`,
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
    allPinned: 'Alt her er festet. Løsne en chat for å vise den i nylige.',
    shiftClickHint: 'Shift-klikk på en chat for å feste',
    noWorkspace: 'Ingen arbeidsområde',
    noProject: 'Ingen prosjekt',
    projectEmpty: 'Ingen økter ennå',
    noSessions: 'Ingen økter ennå',
    newSessionIn: label => `Ny økt i ${label}`,
    showMoreIn: (count, label) => `Vis ${count} flere i ${label}`,
    loadCount: step => `Last ${step} flere`
  },
  composer: {
    message: 'Melding',
    placeholderStarting: 'Starter OpenAmer...',
    placeholderReconnecting: 'Kobler til OpenAmer på nytt…',
    placeholderFollowUp: 'Send oppfølging',
    startVoice: 'Start stemmesamtale',
    queueMessage: 'Legg melding i kø',
    steer: 'Styr gjeldende kjøring',
    stop: 'Stopp',
    speaking: 'Snakker',
    transcribing: 'Transkriberer',
    thinking: 'Tenker',
    muted: 'Dempet',
    listening: 'Lytter',
    muteMic: 'Demp mikrofon',
    unmuteMic: 'Slå på mikrofon',
    stopListening: 'Stopp å lytte og send',
    stopShort: 'Stopp',
    endConversation: 'Avslutt stemmesamtale',
    endShort: 'Avslutt',
    stopDictation: 'Stopp diktering',
    wakingProfile: profile => `Vekker ${profile}…`,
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
      'Presiser forespørselen',
      'Hva skjer videre?',
      'Fortsett sånn',
      'Ta det lenger',
      'Juster eller fortsett'
    ],
    send: 'Send',
    transcribingDictation: 'Transkriberer diktering',
    voiceDictation: 'Talestyrt diktering',
    speakReplies: 'Les svarene høyt',
    stopSpeakingReplies: 'Slutt å lese svarene høyt',
    lookupLoading: 'Slår opp…',
    lookupNoMatches: 'Ingen treff.',
    lookupTry: 'Prøv',
    lookupOr: 'eller',
    commonCommands: 'Vanlige kommandoer',
    hotkeys: 'Hurtigtaster',
    helpFooter: 'åpner hele panelet · backspace lukker',
    commandDescs: {
      '/help': 'full liste over kommandoer + hurtigtaster',
      '/clear': 'start en ny økt',
      '/resume': 'fortsett en tidligere økt',
      '/details': 'styr detaljnivået i transkripsjonen',
      '/copy': 'kopier utvalg eller siste assistentmelding',
      '/quit': 'avslutt openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referer filer, mapper, URL-er, git',
      'composer.slash': 'palett for skråstrekkommandoer',
      'composer.help': 'denne hurtighjelpen (delete for å lukke)',
      'composer.sendNewline': 'send · Shift+Enter for ny linje',
      'composer.sendQueued': 'send neste runde i køen',
      'keybinds.openPanel': 'alle tastatursnarveier',
      'composer.cancel': 'lukk popover · avbryt kjøring',
      'composer.history': 'bla gjennom popover / historikk'
    },
    attachUrlTitle: 'Legg ved en URL',
    attachUrlDesc: 'OpenAmer henter siden og inkluderer den som kontekst for denne runden.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ta med hele URL-en, f.eks. ',
    attach: 'Legg ved',
    queued: count => `${count} i kø`,
    queuedPaused: count => `${count} i kø — pauset`,
    attachmentOnly: 'Runde med bare vedlegg',
    emptyTurn: 'Tom runde',
    attachments: count => `${count} vedlegg${count === 1 ? '' : 's'}`,
    editingInComposer: 'Redigerer i skrivefeltet',
    editingQueuedInComposer: 'Redigerer runde i køen i skrivefeltet',
    queueEdit: 'Rediger',
    queueSendNext: 'Neste',
    queueSend: 'Send',
    queueDelete: 'Slett',
    queueResume: 'Fortsett',
    queueResumeTip: 'Pauset av Stopp — gjenoppta sending av rundene i køen',
    queueStuckTitle: 'Meldingskøen ble ikke sendt',
    queueStuckBody: 'En runde i køen feilet gjentatte ganger. Den er fortsatt i køen — prøv å sende den igjen.',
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
    promptSnippets: 'Instruksutdrag…',
    tipPre: 'Tips: skriv ',
    tipPost: '  for å referere filer inline.',
    snippetsTitle: 'Instruksutdrag',
    snippetsDesc: 'Velg en startinstruks som settes inn i skrivefeltet.',
    dropFiles: 'Slipp filer for å legge ved',
    dropSession: 'Slipp for å koble denne chatten',
    snippets: {
      codeReview: {
        label: 'Koderevisjon',
        description: 'Gå gjennom gjeldende endring for regresjoner, tapte kanttilfeller og manglende tester.',
        text: 'Vennligst gå gjennom dette for feil, regresjoner og manglende tester.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skisser en tilnærming før du rører koden, slik at diffen holder seg fokusert.',
        text: 'Lag en kort implementeringsplan før du endrer kode.'
      },
      explainThis: {
        label: 'Forklar dette',
        description: 'Gå gjennom hvordan den valgte koden fungerer og lenk til nøkkelfilene.',
        text: 'Forklar hvordan dette fungerer og pek meg til nøkkelfilene.'
      }
    },
    promptLab: {
      title: 'Ledetekstlab',
      description: 'Søk, bla etter emne, eller lagre dine egne ledetekster.',
      searchPlaceholder: 'Finn ledetekster',
      saved: 'Lagrede ledetekster',
      savedEmpty: 'Ingen lagrede ledetekster ennå',
      topicsTitle: 'Emner',
      showLess: 'Vis mindre',
      showMore: 'Vis mer',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Min',
      empty: 'Ingen ledetekst samsvarer',
      emptyHint: 'Velg et annet emne eller tøm søket.',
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
        assist: 'Bistå',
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
          body: 'Sammenlign AI-assistert analyse med manuell analyse for [formål]: styrker, blindsoner og hvilken metode som vinner i hvilke tilfeller.',
          title: 'Sammenlign AI med manuell analyse'
        },
        'compare-options': {
          body: 'List opp fordeler og ulemper ved [Alternativ A] og [Alternativ B] for [prosjekt] mot de samme kriteriene, og anbefal deretter én med begrunnelse.',
          title: 'Vurder alternativ A og B'
        },
        'compare-history': {
          body: 'Sammenlign hvordan [prosjekter eller tilnærminger] presterte over [tidsperiode], og hent ut lærdommene som fortsatt gjelder.',
          title: 'Sammenlign tidligere resultater'
        },
        'summarize-differences': {
          body: 'Oppsummer de viktigste forskjellene mellom [verktøy 1] og [verktøy 2] for [brukstilfelle] i en tabell: kapasitet, kostnad, innsats, risiko.',
          title: 'Oppsummer verktøyforskjeller'
        },
        'root-cause': {
          body: 'Analyser [symptom] og skill rotårsak fra bivirkning. For hver hypotese, navngi sjekken som vil falsifisere den.',
          title: 'Skill årsak fra symptom'
        },
        'measure-claim': {
          body: 'Påstanden min er [påstand]. Definer den nøyaktige målingen som vil bevise eller motbevise den, kjør den deretter og rapporter tallet.',
          title: 'Gjør en påstand om til en måling'
        },
        'clarify-scope': {
          body: 'Før du implementerer [oppgave], still meg de fem spørsmålene der svarene ville endre designet mest.',
          title: 'Avklar før du bygger'
        },
        'challenge-assumptions': {
          body: 'List opp alle forutsetninger denne planen tar om [area]. Marker hvilke som er verifisert, og hvilke som er gjett.',
          title: 'Avslør skjulte forutsetninger'
        },
        'whats-missing': {
          body: 'Hva mangler her for å kunne kalle [goal] ferdig? Navngi mangler i bevis, tester, dokumentasjon og feilhåndtering hver for seg.',
          title: 'Hva mangler fortsatt'
        },
        'decision-record': {
          body: 'Skriv en kort beslutningslogg for [decision]: kontekst, vurderte alternativer, valg, konsekvenser og hva som ville snudd det.',
          title: 'Skriv en beslutningslogg'
        },
        'second-opinion': {
          body: 'Opptre som en skeptisk reviewer av [plan or code]. Hvor ville du satset at det bryter først, og hva er den billigste sikringen mot det?',
          title: 'Få en annen vurdering'
        },
        'plan-my-day': {
          body: 'Sorter det åpne arbeidet i dette prosjektet etter påvirkning, og velg de tre tingene jeg bør gjøre i dag, med begrunnelse for hver.',
          title: 'Planlegg dagen min'
        },
        'summarize-thread': {
          body: 'Sammendrag denne samtalen: beslutninger som er tatt, åpne spørsmål og hva som skjer neste. Hold det under 150 ord.',
          title: 'Sammendrag denne tråden'
        },
        'draft-reply': {
          body: 'Skriv et svar til [message] i min stemme: kort, saklig, ingen fyll. Navngi den ene tingen jeg fortsatt trenger fra dem.',
          title: 'Skriv et svarutkast'
        },
        checklist: {
          body: 'Gjør [goal] om til en ordnet sjekkliste med et verifiseringssteg per punkt, slik at ingenting kan merkes som ferdig uten bevis.',
          title: 'Gjør dette om til en sjekkliste'
        },
        'meeting-notes': {
          body: 'Gjør disse notatene om til handlingspunkter med ansvarlig og neste steg, og list opp hva som fortsatt er uavklart.',
          title: 'Notater til handlinger'
        },
        'resume-work': {
          body: 'Les den nåværende tilstanden til dette prosjektet og si meg nøyaktig hvor vi stoppet, hva som er verifisert, og det eneste neste steget.',
          title: 'Fortsett der vi stoppet'
        },
        'find-open-todos': {
          body: 'Søk i dette prosjektet etter TODO, FIXME og halvferdige kodestier, og ranger dem etter risiko hvis de blir liggende.',
          title: 'Finn løse tråder'
        },
        'recap-session': {
          body: 'Oppsummer forrige økt om [topic]: hva som ble endret på disk, hva som bare ble påstått, og hva som fortsatt trenger bevis.',
          title: 'Oppsummer forrige økt'
        },
        'catch-up-changes': {
          body: 'Vis meg hva som har endret seg i dette repoet siden [date or commit], og skill atferdsendringer fra refaktoreringer og formatering.',
          title: 'Oppdater deg på endringene'
        },
        'restore-context': {
          body: 'Bygg konteksten min for [task] på nytt fra repoet og notatene: hva den gjør, hvordan den testes, og hvor den vanligvis feiler.',
          title: 'Gjenopprett konteksten min'
        },
        'code-review': {
          body: 'Gå gjennom den gjeldende endringen for regresjoner, tapte kanttilfeller og manglende tester. Rapporter funn etter alvorlighetsgrad, med fil og linje.',
          title: 'Kodegjennomgang'
        },
        'implementation-plan': {
          body: 'Skriv en kort implementeringsplan før du rører koden: filer, rekkefølge på endringer, risikoer og hvordan hvert steg verifiseres.',
          title: 'Implementeringsplan'
        },
        'explain-this': {
          body: 'Forklar hvordan dette fungerer og pek på nøkkelfilene: inngangspunkt, dataflyt og den lite åpenbare delen.',
          title: 'Forklar denne koden'
        },
        'write-tests': {
          body: 'Skriv testene denne endringen mangler, inkludert én som feiler før rettelsen. Kjør dem og vis utdataene.',
          title: 'Skriv de manglende testene'
        },
        'find-bug': {
          body: 'Finn ut hvorfor [symptom] oppstår. Lag én hypotese om gangen, bekreft eller forkast den med en måling, og endre først da koden.',
          title: 'Finn feilen'
        },
        'tighten-diff': {
          body: 'Reduser denne endringen til den minste diffen som løser problemet. List opp hva du ville utelate og hvorfor.',
          title: 'Hold diffen liten'
        },
        'scaffold-feature': {
          body: 'Lag skjelett for [feature] ende til ende: datamodell, inngangspunkt, tester og dokumentasjon. Navngi hver fil du oppretter.',
          title: 'Lag skjelett for en funksjon'
        },
        'write-readme': {
          body: 'Skriv en README for dette prosjektet: hva det gjør, hvordan du kjører det, hvordan du verifiserer at det fungerer, og de kjente begrensningene.',
          title: 'Skriv README'
        },
        'api-endpoint': {
          body: 'Legg til et endepunkt for [resource]: rute, validering, feiltilfeller og en test per tilfelle. Følg de eksisterende mønstrene.',
          title: 'Legg til et endepunkt'
        },
        'ui-component': {
          body: 'Bygg [component] med de eksisterende byggeklossene: tilstander for lasting, tom, feil og full, pluss tastaturtilgang.',
          title: 'Bygg en UI-komponent'
        },
        'sample-data': {
          body: 'Generer realistiske eksempeldata for [entity]: 20 rader som avdekker kanttilfellene UI-et må tåle.',
          title: 'Generer eksempeldata'
        },
        'rename-across': {
          body: 'Gi nytt navn til [old name] som [new name] overalt der det brukes, også i tester, dokumentasjon og konfig. Vis listen før du redigerer.',
          title: 'Gi nytt navn i hele kodebasen'
        },
        'extract-function': {
          body: 'Trekk ut [block] i en navngitt funksjon med en test. Hold atferden identisk og si hvorfor navnet er riktig.',
          title: 'Trekk ut en funksjon'
        },
        'migrate-api': {
          body: 'Migrer [call site] til [new API]. List opp hver atferdsforskjell og dekk hver av dem med en test.',
          title: 'Migrer til det nye API-et'
        },
        'update-deps': {
          body: 'Oppdater [dependency] til nyeste kompatible versjon, kjør sjekkene og rapporter hva som brakk, med diffen som fikset det.',
          title: 'Oppdater avhengigheter'
        },
        'format-pass': {
          body: 'Kjør formatereren på [path] som en egen commit, slik at neste reelle endring er lesbar. Bevis at diffen bare er formatering.',
          title: 'Kun formatering'
        },
        'tour-codebase': {
          body: 'Gi meg en lesetur gjennom denne kodebasen: de fem filene som forklarer mest av den, i riktig rekkefølge, med én setning per fil.',
          title: 'Lesetur i kodebasen'
        },
        'teach-concept': {
          body: 'Lær meg [concept] med utgangspunkt i det jeg allerede vet om [related thing], med ett gjennomført eksempel og én felle.',
          title: 'Lær meg konseptet'
        },
        'trace-dataflow': {
          body: 'Spor [value] fra der den kommer inn i systemet, til der den lagres og vises. Oppgi fil og funksjon for hvert steg.',
          title: 'Spor dataflyten'
        },
        'quiz-me': {
          body: 'Quiz meg på [topic] med fem spørsmål som blir vanskeligere, og forklar dem jeg svarer feil på.',
          title: 'Quiz meg'
        },
        'reading-list': {
          body: 'Gi meg en kort leseliste om [topic]: primærkilder først, og for hver av dem hva den svarer på og hva den ikke svarer på.',
          title: 'Sett sammen en leseliste'
        },
        'profile-hotpath': {
          body: 'Profiler [path or function] og navngi de tre største kostnadene med tall. Ikke endre noe før målingen er gjentatt.',
          title: 'Profiler den varme stien'
        },
        'reduce-tokens': {
          body: 'Halver tokenkostnaden for [prompt or request] uten å miste delene som endrer svaret. Vis før og etter.',
          title: 'Reduser tokenkostnad'
        },
        'cache-plan': {
          body: 'Design cachen for [call]: nøkkel, invalidering, risiko for utdaterte data og testen som beviser at en utdatert lesing ikke kan skje.',
          title: 'Legg til en cache'
        },
        'query-tuning': {
          body: 'Gjør [query] raskere og vis planen før og etter. Hvis planen ikke endres, si det og stopp.',
          title: 'Finjuster spørringen'
        },
        'bundle-size': {
          body: 'Forklar hva som gjorde [bundle] vokse med [size], og fjern det uten å endre oppførsel. Bevis størrelsesforskjellen.',
          title: 'Krymp pakken'
        },
        'set-tone': {
          body: 'Svar fra nå av i [tone, e.g. blunt and short]. Hold kode og commits på engelsk.',
          title: 'Sett tonen'
        },
        'set-format': {
          body: 'Svar med resultatet først, deretter høyst tre støttelinjer. Ingen innledning, ingen oppsummering til slutt.',
          title: 'Sett svarformatet'
        },
        'define-boundaries': {
          body: 'Husk disse reglene for dette prosjektet: alltid [do this], aldri [do that]. Bruk dem uten å spørre igjen.',
          title: 'Definer hva du skal gjøre og ikke gjøre'
        },
        'remember-context': {
          body: 'Lagre dette som varig kontekst: [fact]. Bruk det i fremtidige sesjoner uten å spørre.',
          title: 'Husk denne konteksten'
        },
        'explain-my-style': {
          body: 'Les mine siste meldinger og beskriv arbeidsstilen min i fem punkter, og fortell meg hva du bør endre for å tilpasse deg den.',
          title: 'Les stilen min'
        },
        'release-checklist': {
          body: 'Skriv utgivelsesjekklisten for [version]: hva som er verifisert, hva som lanseres, hva som kunngjøres, og hva som utløser tilbakerulling.',
          title: 'Utgivelsesjekkliste'
        },
        'migration-plan': {
          body: 'Skriv migreringsplanen for [change]: rekkefølge på trinnene, hva som kan kjøres to ganger trygt, og hvordan du verifiserer hver etappe.',
          title: 'Migreringsplan'
        },
        'test-plan': {
          body: 'Skriv testplanen for [feature]: tilfellene som betyr noe, én test per tilfelle, og hvilken du ville skrevet først.',
          title: 'Testplan'
        },
        'risk-register': {
          body: 'List risikoene ved [plan] med sannsynlighet, konsekvens og det billigste tidlige signalet for hver.',
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'Skriv tilbakerullingsplanen for [change]: eksakte trinn tilbake, hvilke data som må bevares, og hvordan du beviser at tilbakerullingen virket.',
          title: 'Tilbakerullingsplan'
        },
        'debug-repro': {
          body: 'Bygg den minste reproduskjonen av [bug] og vis at den feiler. Ingen retting før reproen er pålitelig.',
          title: 'Bygg en reproduskjon'
        },
        'read-stacktrace': {
          body: 'Les denne stakksporet, navngi den første rammen som tilhører oss, og si hvilken tilstand koden var i på det punktet.',
          title: 'Les stakksporet'
        },
        'flaky-test': {
          body: 'Finn ut hvorfor [test] er ustabil: er det timing, delt tilstand eller miljøet? Rapporter bevisene, og rett deretter årsaken.',
          title: 'Tem en ustabil test'
        },
        'env-diff': {
          body: 'Sammenlign miljøet der [thing] fungerer med det der det feiler: versjoner, stier, miljøvariabler, tillatelser.',
          title: 'Sammenlign miljøer'
        },
        'recover-state': {
          body: 'Denne tilstanden er ødelagt: [symptom]. Fastslå hva som fortsatt er intakt, ta sikkerhetskopi, og reparer deretter med ett verifiserbart steg om gangen.',
          title: 'Gjenopprett en ødelagt tilstand'
        }
      }
    }
  },
  assistant: {
    thread: {
      branchNewChat: 'Forgrener i ny chat',
      dismissError: 'Lukk feil',
      readAloudFailed: 'Opplesning mislyktes',
      preparingAudio: 'Forbereder lyd...',
      stopReading: 'Stopp opplesning',
      readAloud: 'Les opp',
      editMessage: 'Rediger melding',
      expandMessage: 'Utvid melding',
      scrollToBottom: 'Rull til nederst',
      stop: 'Stopp',
      restorePrevious: 'Gjenopprett forrige kontrollpunkt',
      restoreCheckpoint: 'Gjenopprett kontrollpunkt',
      restoreFromHere: 'Gjenopprett kontrollpunkt – kjør på nytt fra denne ledeteksten',
      restoreTitle: 'Gjenopprette til dette kontrollpunktet?',
      restoreBody: 'Alt etter denne ledeteksten fjernes fra samtalen, og ledeteksten kjøres på nytt herfra.',
      restoreConfirm: 'Gjenopprett og kjør på nytt',
      restoreNext: 'Gjenopprett neste kontrollpunkt',
      goForward: 'Gå fremover',
      sendEdited: 'Send redigert melding',
      attachingFile: 'Legger ved…',
      loadingSession: 'Laster økt',
      showEarlier: 'Vis tidligere meldinger',
      loadingResponse: 'OpenAmer laster et svar',
      thinking: 'Tenker',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `I dag, ${time}`,
      yesterday: time => `I går, ${time}`,
      copy: 'Kopier',
      refresh: 'Oppdater',
      moreActions: 'Flere handlinger'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway er ikke tilkoblet',
      sendFailed: 'Kunne ikke sende godkjenning',
      run: 'Kjør',
      command: 'Kommando',
      moreOptions: 'Flere godkjeningsvalg',
      allowSession: 'Tillat denne økten',
      alwaysAllowMenu: 'Tillat alltid…',
      jumpToApproval: 'Godkjenning kreves',
      reject: 'Avslå',
      alwaysTitle: 'Tillate alltid denne kommandoen?',
      alwaysAllow: 'Tillat alltid',
      alwaysDescription: pattern =>
        `Dette legger til mønsteret «${pattern}» i din faste tillatelsesliste (~/.openamer/config.yaml). OpenAmer spør ikke igjen for slike kommandoer — verken i denne økten eller senere.`
    },
    clarify: {
      notReady: 'Avklaringsforespørsel er ikke klar ennå',
      gatewayDisconnected: 'OpenAmer gateway er ikke tilkoblet',
      sendFailed: 'Kunne ikke sende avklaringssvar',
      loadingQuestion: 'Laster spørsmål…',
      other: 'Annet (skriv svaret ditt)',
      placeholder: 'Skriv svaret ditt…',
      skip: 'Hopp over',
      skipped: 'Hoppet over',
      continueLabel: 'Fortsett',
      lateAnswer: (question, choice) => `Re: «${question}» — mitt svar: ${choice}`,
      lateAnswerTip: 'Lag et utkast til dette svaret som en oppfølgingsmelding',
      lateAnswerHint:
        'Dette spørsmålet venter ikke lenger. Velg et alternativ for å lage et utkast som oppfølgingsmelding.'
    },
    tool: {
      titles: {
        browser_click: {
          pendingAction: 'Klikket',
          done: 'Klikket på sideelement',
          pending: 'Klikker på sideelement'
        },
        browser_fill: {
          done: 'Fylte skjemafelt',
          pending: 'Fyller skjemafelt',
          pendingAction: 'Fyller'
        },
        browser_navigate: {
          done: 'Åpnet side',
          pending: 'Åpner side',
          pendingAction: 'Åpner'
        },
        browser_snapshot: {
          done: 'Tok sidesnapshot',
          pending: 'Tar sidesnapshot',
          pendingAction: 'Tar'
        },
        browser_take_screenshot: {
          done: 'Tok skjermbilde',
          pending: 'Tar skjermbilde',
          pendingAction: 'Tar'
        },
        browser_type: {
          done: 'Skrev på siden',
          pending: 'Skriver på siden',
          pendingAction: 'Skriver'
        },
        clarify: {
          done: 'Stilte et spørsmål',
          pending: 'Stiller et spørsmål',
          pendingAction: 'Spør'
        },
        cronjob: {
          done: 'Cron-job',
          pending: 'Planlegger cron-job',
          pendingAction: 'Planlegger'
        },
        edit_file: {
          done: 'Endret fil',
          pending: 'Endrer fil',
          pendingAction: 'Endrer'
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
          done: 'Listet opp filer',
          pending: 'Lister opp filer',
          pendingAction: 'Lister opp'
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
          done: 'Søkte i økthistorikken',
          pending: 'Søker i økthistorikken',
          pendingAction: 'Søker'
        },
        terminal: {
          done: 'Kjørte kommando',
          pending: 'Kjører kommando',
          pendingAction: 'Kjører'
        },
        todo: {
          done: 'Oppdaterte oppgaver',
          pending: 'Oppdaterer oppgaver',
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
      },
      code: 'Kode',
      copyCode: 'Kopier kode',
      renderingImage: 'Viser bilde',
      copyOutput: 'Kopier utdata',
      copyCommand: 'Kopier kommando',
      copyContent: 'Kopier innhold',
      copyUrl: 'Kopier URL',
      copyResults: 'Kopier resultater',
      copyQuery: 'Kopier spørring',
      copyFile: 'Kopier fil',
      copyPath: 'Kopier sti',
      outputAlt: 'Verktøyutdata',
      rawResponse: 'Rå svar',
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
        read: 'Les',
        reading: 'Leser',
        opened: 'Åpnet',
        opening: 'Åpner',
        failedToOpen: 'Kunne ikke åpne',
        searched: 'Søkte',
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
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kjører ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kjører ${action.toLowerCase()}`
      }
    }
  },
  settings: {
    gateway: {
      signOut: 'Logg ut',
      authTitle: 'Autentisering',
      authSignedInPassword:
        'Denne gatewayen bruker brukernavn og passord. Du er logget inn; sesjonen fornyes automatisk.',
      authSignedInOauth: 'Denne gatewayen bruker OAuth. Du er logget inn; sesjonen fornyes automatisk.',
      authNeedsPassword:
        'Denne gatewayen bruker brukernavn og passord. Logg inn for å autorisere denne skrivebordsappen.',
      tokenTitle: 'Sesjonstoken',
      tokenDesc:
        'Sesjonstokenet for oversikten, brukt til REST- og WebSocket-tilgang. La stå tomt for å beholde det lagrede tokenet.',
      savedToken: 'lagret',
      pasteSessionToken: 'Lim inn sesjonstoken',
      testRemote: 'Test fjerntilkobling',
      saveForRestart: 'Lagre til neste omstart',
      saveAndReconnect: 'Lagre og koble til på nytt',
      diagnostics: 'Diagnostikk',
      diagnosticsDesc: 'Vis desktop.log i filbehandleren – nyttig når gatewayen ikke starter.',
      openLogs: 'Åpne logger',
      incompleteTitle: 'Fjerngatewayen er ufullstendig',
      incompleteSignIn: 'Skriv inn en fjern-URL og logg inn før du bytter til fjerntilkobling.',
      incompleteToken: 'Skriv inn en fjern-URL og sesjonstoken før du bytter til fjerntilkobling.',
      incompleteSignInTest: 'Skriv inn en fjern-URL og logg inn før du tester.',
      incompleteTokenTest: 'Skriv inn en fjern-URL og sesjonstoken før du tester.',
      enterUrlFirst: 'Skriv inn en fjern-URL først.',
      restartingTitle: 'Gateway-tilkoblingen starter på nytt',
      savedTitle: 'Gateway-innstillingene er lagret',
      restartingMessage:
        'OpenAmer Desktop kobles til på nytt med de lagrede innstillingene – programmet forblir åpent.',
      savedMessage: 'Lagret til neste omstart.',
      reachableTitle: 'Fjerngatewayen er tilgjengelig',
      signedOutTitle: 'Logget ut',
      signedOutMessage: 'Fjerngateway-sesjonen er tømt.',
      failedLoad: 'Kunne ikke laste gateway-innstillingene',
      signInFailed: 'Innlogging mislyktes',
      signOutFailed: 'Utlogging mislyktes',
      testFailed: 'Testing av fjerngatewayen mislyktes',
      applyFailed: 'Kunne ikke bruke gateway-innstillingene',
      saveFailed: 'Kunne ikke lagre gateway-innstillingene',
      sshTitle: 'Koble til via SSH',
      sshDesc:
        'OpenAmer startes på fjernmaskinen via SSH og tunneleres til denne appen – ingenting å starte eller eksponere. Krever fungerende nøkkelbasert SSH-tilgang til verten.',
      sshTrustHint: 'Den første vertsnøkkelen som vises, stoler på og festes; senere endringer avvises.',
      sshHostTitle: 'Vert',
      sshHostDesc: 'bruker@vert, eller et vertsalias fra ~/.ssh/config.',
      sshHostPick: 'Velg en vert …',
      loading: 'Laster gateway-innstillinger...',
      unavailableTitle: 'Gateway-innstillingene er utilgjengelige',
      unavailableDesc: 'Skrivebordets IPC-bro eksponerer ikke gateway-innstillinger.',
      title: 'Gateway-tilkobling',
      envOverride: 'env-overstyring',
      intro:
        'OpenAmer Desktop starter sin egen lokale gateway som standard. Bruk en ekstern gateway når du vil at denne appen skal styre en allerede kjørende OpenAmer-backend på en annen maskin eller bak en klarert proxy. Velg en profil nedenfor for å gi den sin egen eksterne vert.',
      appliesTo: 'Gjelder for',
      allProfiles: 'Alle profiler',
      defaultConnection: 'Standardtilkobling for hver profil som ikke har egen overstyring.',
      profileConnection: profile =>
        `Tilkobling som bare brukes når «${profile}» er aktiv profil. Velg Bruk standardgateway for å fjerne overstyringen.`,
      envOverrideTitle: 'Miljøvariabler styrer denne skrivebordsøkten.',
      envOverrideDesc:
        'Fjern OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN for å bruke innstillingen nedenfor.',
      modeTitle: 'Tilkoblingsmodus',
      localTitle: 'Lokal gateway',
      localDesc: 'Start en privat OpenAmer-backend på localhost. Dette er standard og fungerer uten nett.',
      inheritTitle: 'Bruk standardgateway',
      inheritDesc: 'Fjern denne profilens overstyring og bruk standardtilkoblingen.',
      remoteTitle: 'Ekstern gateway',
      remoteDesc: 'Koble dette skrivebordsskallet til en ekstern OpenAmer-backend.',
      remoteAuthHint: 'Hostede gatewayer bruker OAuth eller brukernavn og passord; selvhostede kan bruke en økttoken.',
      cloudTitle: 'OpenAmer Sky',
      cloudDesc: 'Logg inn én gang på OpenAmer Cloud og velg blant agentene på kontoen din — ingen URL å lime inn.',
      cloudSignInTitle: 'OpenAmer Sky',
      cloudSignIn: 'Logg inn på OpenAmer Cloud',
      cloudSignedIn: 'Innlogget på OpenAmer Cloud',
      cloudNeedsSignIn: 'Logg inn på OpenAmer Cloud for å finne agentene på kontoen din.',
      cloudSignedInDesc: 'Du er innlogget. Velg en agent nedenfor; økten oppdateres automatisk.',
      cloudAgentsTitle: 'Dine agenter',
      cloudOrgPickerTitle: 'Velg en organisasjon',
      cloudOrgSelect: 'Velg',
      cloudOrgChange: 'Bytt org',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudLoadingAgents: 'Laster agentene dine…',
      cloudNoAgents: {
        before: 'Ingen agenter funnet på denne kontoen. Opprett en i ',
        linkText: 'OpenAmer-portalen',
        after: ', og oppdater deretter.'
      },
      cloudRefresh: 'Oppdater',
      cloudConnect: 'Koble til',
      cloudConnecting: 'Kobler til…',
      cloudDiscoverFailed: 'Kunne ikke laste OpenAmer Cloud-agentene dine',
      cloudConnectFailed: 'Kunne ikke koble til den agenten',
      cloudSignInFailed: 'Innlogging på OpenAmer Cloud mislyktes',
      cloudSignedOutTitle: 'Logget ut av OpenAmer Cloud',
      cloudSignedOutMessage: 'Tømte OpenAmer Cloud-økten.',
      cloudConnectedTitle: 'Tilkoblet',
      cloudConnectedPill: 'Tilkoblet',
      cloudConnectedTo: name => `Koblet til ${name}.`,
      cloudAgentProvisioning: 'Klargjør…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Ekstern URL',
      remoteUrlDesc: 'Basis-URL for den eksterne dashbord-backend-en. Stiprefikser støttes, for eksempel /openamer.',
      probing: 'Sjekker hvordan denne gatewayen autentiserer…',
      probeError: 'Kunne ikke nå denne gatewayen ennå. Sjekk URL-en — autentiseringsmetoden vises når den svarer.',
      signedIn: 'Innlogget',
      signIn: 'Logg inn',
      signInWith: provider => `Logg inn med ${provider}`,
      authNeedsOauth: provider =>
        `Denne gatewayen bruker OAuth. Logg inn med ${provider} for å autorisere denne skrivebordsappen.`,
      existingToken: value => `Eksisterende token ${value}`,
      connectedTo: (baseUrl, version) => `Koblet til ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostPickTitle: 'Vert',
      sshHostPickDesc: 'Et Host-alias fra ~/.ssh/config, eller Custom for å skrive det selv.',
      sshHostCustom: 'Custom (skriv inn manuelt)…',
      sshUserTitle: 'Bruker',
      sshUserDesc: 'Tom = ~/.ssh/config eller din nåværende bruker.',
      sshUserPlaceholder: 'fra ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tom = 22 eller porten fra ~/.ssh/config.',
      sshKeyTitle: 'Identitetsfil',
      sshKeyDesc: 'Sti til privat nøkkel. Tom = ssh-agent eller ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-sti (valgfritt)',
      sshOpenAmerPathDesc: 'Full sti til den eksterne openamer-binæren. Tom = automatisk gjenkjenning.',
      sshOpenAmerPathPlaceholder: 'automatisk gjenkjenning',
      sshTestConnection: 'Test SSH',
      sshConnect: 'Koble til',
      sshButtonsHint: 'Lagring gjelder ved neste oppstart. Koble til kobler til på nytt nå.',
      sshReachable: (host, platform) => `Tilgjengelig: ${host} (${platform}) — OpenAmer funnet`,
      sshIncompleteHost: 'Skriv inn en SSH-vert før du kobler til.',
      sshErrUnreachable: 'Kunne ikke nå den verten over SSH. Sjekk vert, port og nettverket.',
      sshErrAuth:
        'SSH-autentisering mislyktes. Last nøkkelen inn i ssh-agent (ssh-add) eller angi IdentityFile i ~/.ssh/config — OpenAmer kjører ssh ikke-interaktivt.',
      sshErrHostKey:
        'Vertsnøkkelen er ENDRET siden sist du koblet til. Bekreft at dette er forventet, kjør deretter ssh-keygen -R <host> og koble til på nytt.',
      sshErrNotInstalled:
        'OpenAmer er ikke installert på den eksterne verten. Installer det der (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eller angi OpenAmer-stien.',
      sshErrPlatform:
        'Ekstern plattform støttes ikke. OpenAmer Desktop SSH-modus støtter Linux-, macOS- og Windows-verter.',
      sshErrTimeout: 'SSH-tilkoblingen fikk tidsavbrudd. Verten kan være utilgjengelig eller i dvale.',
      sshErrUpdateRequired: 'Oppdater OpenAmer på den eksterne verten før du kobler til med Desktop SSH.',
      sshErrUnknown: 'SSH-tilkoblingen mislyktes.'
    },
    providers: {
      disconnectInTerminal: 'Koble fra (kjører fjerningskommandoen i terminalen)',
      removedTitle: 'Kontoen er fjernet',
      noProviderKeys: 'Ingen API-nøkler tilgjengelig for leverandører.',
      searchKeys: 'Søk etter leverandører…',
      noKeysMatch: 'Ingen leverandører samsvarer med søket ditt.',
      localEndpoint: {
        title: 'Lokalt / egendefinert endepunkt',
        description:
          'Pek OpenAmer mot et hvilket som helst OpenAI-kompatibelt endepunkt (Zyphra, vLLM, llama.cpp, Ollama osv.).'
      },
      loading: 'Laster leverandører...',
      connectAccount: 'Koble til en konto',
      haveApiKey: 'Har du en API-nøkkel i stedet?',
      intro:
        'Logg inn med et abonnement — ingen API-nøkkel å kopiere. OpenAmer kjører nettleserinnloggingen for deg, her i appen.',
      connected: 'Tilkoblet',
      collapse: 'Skjul',
      connectAnother: 'Koble til en annen leverandør',
      otherProviders: 'Andre leverandører',
      disconnect: 'Koble fra',
      removeConfirm: provider => `Fjerne ${provider}?`,
      removeExternalGeneric: provider => `${provider} administreres av sin egen CLI — fjern den der.`,
      removeKeyManaged: provider => `${provider} er konfigurert fra en API-nøkkel. Fjern den i API-nøkler.`,
      removeTerminalConfirm: (provider, command) =>
        `Koble fra ${provider}? Dette kjører «${command}» i terminalen for å slette påloggingsdetaljen.`,
      removeTerminalRunning: provider => `Kjører frakobling av ${provider} i terminalen…`,
      removedMessage: provider => `${provider} ble fjernet.`,
      failedRemove: provider => `Kunne ikke fjerne ${provider}`
    },
    sessions: {
      loading: 'Laster arkiverte økter…',
      archivedTitle: 'Arkiverte økter',
      emptyArchivedTitle: 'Ingenting arkivert',
      emptyArchivedDesc: 'Arkiver en samtale for å skjule den her.',
      unarchive: 'Hent ut av arkivet',
      deletePermanently: 'Slett permanent',
      restored: 'Gjenopprettet',
      autoArchiveTitle: 'Arkiver inaktive samtaler automatisk',
      autoArchiveDesc:
        'Arkiver automatisk samtaler du ikke har brukt på en stund. Festede samtaler arkiveres aldri, og ingenting slettes – arkiverte samtaler flyttes bare hit.',
      autoArchiveDaysLabel: 'Arkiver etter',
      autoArchiveDaysUnit: 'dager uten aktivitet',
      autoArchiveFailed: 'Kunne ikke oppdatere automatisk arkivering',
      defaultDirTitle: 'Standard prosjektmappe',
      defaultDirDesc:
        'Nye økter starter i denne mappen med mindre du velger en annen. La den stå tom for å bruke hjemmappen din.',
      change: 'Endre',
      choose: 'Velg',
      clear: 'Tøm',
      notSet: 'Ikke satt',
      failedLoad: 'Kunne ikke laste arkiverte økter',
      unarchiveFailed: 'Kunne ikke hente ut av arkivet',
      deleteFailed: 'Sletting mislyktes',
      updateDirFailed: 'Kunne ikke oppdatere standardmappen',
      clearDirFailed: 'Kunne ikke tømme standardmappen',
      archivedIntro:
        'Arkiverte samtaler er skjult fra sidepanelet, men alle meldingene beholdes. Ctrl/⌘-klikk på en samtale i sidepanelet for å arkivere den.',
      defaultDirUpdated: 'Standard prosjektmappe oppdatert – start en ny samtale (Ctrl/⌘+N) for at den skal tas i bruk',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Slette «${title}» permanent? Dette kan ikke angres.`,
      defaultsTo: label => `Standard er ${label}.`
    },
    toolsets: {
      loadingConfig: 'Laster konfigurasjon',
      savedTitle: 'Tilgangsopplysning lagret',
      removedTitle: 'Tilgangsopplysning fjernet',
      set: 'Angi',
      notSet: 'Ikke satt',
      selectedTitle: 'Leverandør valgt',
      failedLoad: 'Kunne ikke laste verktøykonfigurasjon',
      savedMessage: key => `${key} oppdatert.`,
      removedMessage: key => `${key} fjernet.`,
      failedSave: key => `Kunne ikke lagre ${key}`,
      failedRemove: key => `Kunne ikke fjerne ${key}`,
      failedReveal: key => `Kunne ikke vise ${key}`,
      removeConfirm: key => `Fjerne ${key} fra .env?`,
      selectedMessage: provider => `${provider} er nå aktiv.`,
      failedSelect: provider => `Kunne ikke velge ${provider}`,
      noProviderOptions:
        'Dette verktøysettet har ingen leverandøroppsett — aktiver det, og det fungerer med ditt nåværende oppsett.',
      noProviders: 'Ingen leverandører er tilgjengelige for dette verktøysettet nå.',
      ready: 'Klar',
      needsSignIn: 'Krever innlogging',
      needsSetup: 'Krever oppsett',
      openamerIncluded: 'Inkludert i et OpenAmer-abonnement — logg inn på OpenAmer-portalen for å aktivere.',
      openamerAuthNeededTitle: 'Logg inn på OpenAmer-portalen',
      openamerAuthNeededMessage: provider =>
        `${provider} er lagret, men aktiveres ikke før du logger inn på OpenAmer-portalen.`,
      openamerAuthSignIn: 'Logg inn',
      openamerAuthDoneTitle: 'OpenAmer-portalen tilkoblet',
      openamerAuthDoneMessage: 'Abonnementsbackend-ene dine er nå aktive.',
      openamerAuthFailed: 'Innlogging på OpenAmer-portalen ble ikke fullført',
      noApiKeyRequired: 'Ingen API-nøkkel kreves.',
      postSetupHint: step =>
        `Denne backend-en trenger en engangsinstallasjon (${step}). Kjører på denne maskinen — kan ta noen minutter.`,
      postSetupInstalledHint: 'Installert. Kjør oppsettet på nytt bare hvis noe er ødelagt.',
      postSetupRun: 'Kjør oppsett',
      postSetupRerun: 'Kjør oppsett på nytt',
      postSetupInstalled: 'Installert',
      postSetupRunning: 'Installerer…',
      postSetupStarting: 'Starter…',
      postSetupCompleteTitle: 'Oppsett fullført',
      postSetupCompleteMessage: step => `${step} installert.`,
      postSetupErrorTitle: 'Oppsettet fullført med feil',
      postSetupErrorMessage: step => `Sjekk ${step}-loggen.`,
      postSetupFailed: step => `Kunne ikke kjøre oppsett av ${step}`,
      webSearchActive: backend => `Søk: ${backend}`,
      webExtractActive: backend => `Ekstraksjon: ${backend}`,
      webCapabilityUnset: 'ikke angitt',
      webUseForSearch: 'Bruk til søk',
      webUseForExtract: 'Bruk til ekstraksjon',
      webUsedForSearch: 'Søkebackend',
      webUsedForExtract: 'Ekstraksjonsbackend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} håndterer nå web ${capability}.`,
      failedSelectCapability: provider => `Kunne ikke angi ${provider}`,
      loadingModels: 'Laster modellkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} modell${count === 1 ? '' : 's'}`,
      modelInUse: 'I bruk',
      modelDefault: 'standard',
      modelInactiveHint: 'Velg denne backend-en først for å endre modellen.',
      modelSelectedTitle: 'Modell valgt',
      modelSelectedMessage: model => `${model} gjelder nye økter.`,
      failedSelectModel: model => `Kunne ikke velge ${model}`,
      terminalBackend: {
        sectionTitle: 'Kjøringsbackend',
        loading: 'Sjekker kjøringsbackender…',
        failedLoad: 'Kunne ikke laste terminalbackender',
        ready: 'Klar',
        needsSetup: 'Krever oppsett',
        unavailable: 'Utilgjengelig',
        inUse: 'I bruk',
        selectedTitle: 'Backend valgt',
        selectedMessage: backend => `Terminalkommandoer kjøres nå via ${backend}. Gjelder nye økter.`,
        failedSelect: backend => `Kunne ikke velge ${backend}`,
        needsSetupHint: 'Du kan velge denne backend-en nå — kommandoer vil feile til oppsettet er fullført.'
      }
    },
    closeSettings: 'Lukk innstillinger',
    exportConfig: 'Eksporter konfigurasjon',
    importConfig: 'Importer konfigurasjon',
    resetToDefaults: 'Tilbakestill til standard',
    resetConfirm: 'Tilbakestille alle innstillinger til OpenAmer-standard?',
    exportFailed: 'Eksport mislyktes',
    resetFailed: 'Tilbakestilling mislyktes',
    nav: {
      providers: 'Leverandører',
      providerAccounts: 'Kontoer',
      providerApiKeys: 'API-nøkler',
      providerCustomEndpoints: 'Egendefinerte endepunkter',
      gateway: 'Inngangsport',
      apiKeys: 'Verktøy og nøkler',
      keybinds: 'Tastatursnarveier',
      keysTools: 'Verktøy',
      keysSettings: 'Innstillinger',
      mcp: 'MCP',
      archivedChats: 'Arkiverte chatter',
      about: 'Om',
      billing: 'Fakturering',
      notifications: 'Varsler',
      plugins: 'Utvidelser',
      groups: {
        chat: 'Chat og svar',
        connect: 'Tilgang og nøkler',
        behavior: 'Atferd',
        surface: 'Grensesnitt',
        system: 'System'
      },
      appearanceViews: {
        display: 'Visning',
        language: 'Språk',
        pet: 'Følgesvenn',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Hovedmodell',
        fallback: 'Reservemodeller',
        auxiliary: 'Hjelpemodeller',
        subagents: 'Underagenter',
        moa: 'Blanding av agenter'
      }
    },
    plugins: {
      title: 'Skrivebordsutvidelser',
      blurb:
        'UI-utvidelser som lastes inn i denne appen — innebygd i bygget, eller lagt i desktop-plugins-mappen (også de OpenAmer skriver). Deaktivering laster ut en utvidelse live og varer etter omstart.',
      count: n => `${n} installert`,
      openFolder: 'Åpne utvidelsesmappen',
      rescan: 'Skann på nytt',
      reveal: 'Vis i filbehandler',
      enable: 'Aktiver',
      disable: 'Deaktiver',
      failed: 'mislyktes',
      empty: 'Ingen skrivebordsutvidelser installert ennå.',
      kinds: {
        bundled: 'innebygd',
        disk: 'på disk',
        runtime: 'kjøretid'
      },
      manage: 'Administrer agent-plugins'
    },
    notifications: {
      title: 'Varsler',
      intro:
        'Systemvarsler på skrivebordet, atskilt fra varsler i appen. Disse er lokale for enheten — hver datamaskin har egne innstillinger.',
      enableAll: 'Aktiver varsler',
      enableAllDesc: 'Hovedbryter. Slå av for å dempe alle varsler nedenfor.',
      focusedHint: 'Fullføringsvarsler vises bare når OpenAmer er i bakgrunnen.',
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
          description: 'En runde ble fullført mens OpenAmer var i bakgrunnen.'
        },
        turnError: {
          label: 'Runden mislyktes',
          description: 'En runde endte med en feil.'
        },
        backgroundDone: {
          label: 'Bakgrunnsoppgave fullført',
          description: 'En terminalkommando i bakgrunnen ble fullført.'
        },
        credits: {
          label: 'Kredittvarsler',
          description: 'Kredittilgang er satt på pause eller gjenopprettet.'
        }
      },
      test: 'Send testvarsel',
      testTitle: 'OpenAmer',
      testBody: 'Varsler fungerer.',
      testSent: 'Test sendt. Hvis ingenting vises, sjekk varseltillatelsene i operativsystemet og Fokus/Ikke forstyrr.',
      testUnsupported: 'Dette systemet støtter ikke systemvarsler.',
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
      memory: 'Minne og kontekst',
      voice: 'Tale',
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
        description: 'Lyse skrivebordsflater'
      },
      dark: {
        label: 'Mørk',
        description: 'Arbeidsområde med lite gjenskinn'
      },
      system: {
        label: 'System',
        description: 'Følg operativsystemets utseende'
      }
    },
    appearance: {
      title: 'Utseende',
      intro:
        'Dette er visningsinnstillinger som bare gjelder skrivebordet. Modus styrer lysstyrke; tema styrer aksentpaletten og chatflatens stil.',
      colorMode: 'Fargemodus',
      colorModeDesc: 'Velg en fast modus eller la OpenAmer følge systeminnstillingen.',
      toolViewTitle: 'Visning av verktøykall',
      toolViewDesc: 'Product skjuler rå verktøydata; Technical viser full inngang/utgang.',
      uiScaleTitle: 'UI-skala',
      uiScaleDesc: (percent: number) =>
        `Skalerer tekst og kontroller i hele appen. Cmd/Ctrl med +, - og 0 fungerer også. Nå: ${percent}%.`,
      translucencyTitle: 'Gjennomsiktighet for vinduet',
      translucencyDesc: 'Se skrivebordet gjennom hele vinduet. Bare macOS og Windows.',
      backdropTitle: 'Chatbakgrunn',
      backdropDesc: 'Det svake statuebildet bak samtalen.',
      embedsTitle: 'Innebygde elementer',
      embedsDesc:
        'Rike forhåndsvisninger lastes fra tredjepartssider (YouTube, X, …). Spør viser en plassholder til du tillater hver enkelt; Alltid laster dem automatisk; Av beholder vanlige lenker.',
      embedsAsk: 'Spør',
      embedsAlways: 'Alltid',
      embedsOff: 'Av',
      embedsReset: (count: number) => `Tilbakestill ${count} tillatte ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkt',
      productDesc: 'Menneskevennlig verktøyaktivitet med korte sammendrag.',
      technical: 'Teknisk',
      technicalDesc: 'Ta med rå verktøyargumenter/-resultater og detaljer på lavt nivå.',
      themeTitle: 'Tema',
      themeDesc: 'Bare skrivebordspaletter. Valgt modus legges oppå.',
      themeProfileNote: profile => `Lagret for profilen ${profile} — hver profil har sitt eget tema.`,
      installTitle: 'Installer fra VS Code',
      installDesc:
        'Lim inn en Marketplace-utvidelses-id (f.eks. dracula-theme.theme-dracula) for å gjøre fargetemaet om til en skrivebordspalett.',
      installPlaceholder: 'utgiver.utvidelse',
      installButton: 'Installer',
      installing: 'Installerer…',
      installError: 'Kunne ikke installere temaet.',
      installed: name => `Installerte «${name}».`,
      removeTheme: 'Fjern tema',
      importedBadge: 'Importert',
      pet: {
        title: 'Kjæledyr',
        intro:
          'Adopter en animert petdex-maskot som svever over appen og reagerer på det OpenAmer gjør — løper mens verktøy kjører, feirer suksess, surmuler ved feil.',
        restartHint:
          'Kjæledyr trenger en rask omstart — den kjørende appen startet før denne funksjonen ble lagt til. Avslutt og åpne OpenAmer på nytt, og kom tilbake hit.',
        on: 'På',
        off: 'Av',
        scaleTitle: 'Størrelse',
        scaleDesc: 'Endre størrelsen på den svevende maskoten. Gjelder overalt umiddelbart.',
        roamTitle: 'Vandring',
        roamDesc: 'La kjæledyret vandre fritt i vinduet når det er inaktivt.',
        chooseTitle: 'Velg et kjæledyr',
        chooseDesc: 'Å velge ett installerer det (om nødvendig) og gjør det aktivt.',
        searchPlaceholder: 'Søk kjæledyr…',
        unreachable: 'Kunne ikke nå petdex-galleriet. Sjekk tilkoblingen og åpne denne siden på nytt.',
        noMatch: query => `Ingen kjæledyr samsvarer med "${query}".`,
        installedTag: 'installert',
        generatedTag: 'Generert',
        countCapped: (cap, total) => `Viser ${cap} av ${total} — skriv for å begrense.`,
        count: n => `${n} kjæledyr${n === 1 ? '' : 's'}.`,
        uninstall: name => `Avinstaller ${name}`,
        delete: name => `Slett ${name}`,
        deleteTitle: name => `Slette ${name}?`,
        deleteBody: 'Dette sletter kjæledyret permanent — det kan ikke installeres på nytt.',
        deleteConfirm: 'Slett',
        rename: name => `Gi ${name} nytt navn`,
        renameTitle: 'Gi kjæledyret nytt navn',
        renamePlaceholder: 'Navngi kjæledyret ditt',
        renameSave: 'Lagre',
        exportPet: name => `Eksporter ${name}`,
        adoptFailed: slug => `Kunne ikke adoptere ${slug}`,
        uninstallFailed: slug => `Kunne ikke avinstallere ${slug}`,
        renameFailed: slug => `Kunne ikke gi ${slug} nytt navn`,
        exportFailed: slug => `Kunne ikke eksportere ${slug}`,
        noneAvailable: 'Ingen kjæledyr tilgjengelig nå.',
        turnOnFailed: 'Kunne ikke slå på kjæledyret.',
        turnOffFailed: 'Kunne ikke slå av kjæledyret.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongrønn på svart — matriseterminal',
        ember: 'Varm karmosinrød og bronse — smedstemning',
        midnight: 'Dyp blåfiolett med kjølige aksenter',
        mono: 'Ren gråskala — minimalistisk og fokusert',
        openamer: 'Glassnøytrale toner med OpenAmer-blå aksenter',
        'openamer-2026': 'Nøytrale gråtoner, nesten svarte handlinger, pilleformet skrivefelt — 2026-standarden',
        slate: 'Kjølig skiferblå — fokusert utviklertema',
        'openamer-2027': 'Lagdelt papirkanvas, obsidianmørkt, ett blått signal – 2027-standarden'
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
      releaseNotes: 'Versjonsnotater',
      onLatest: 'Du har den nyeste versjonen.',
      installing: 'En oppdatering installeres nå.',
      cantUpdate: 'Dette bygget kan ikke oppdatere seg selv innefra appen.',
      cantReach: 'Vi kunne ikke nå oppdateringsserveren.',
      tapCheck: 'Trykk «Sjekk nå» for å se etter oppdateringer.',
      updateReady: count => `En ny oppdatering er klar (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Sist sjekket ${age}`,
      justNowSuffix: ' · akkurat nå',
      automaticUpdates: 'Automatiske oppdateringer',
      automaticUpdatesDesc:
        'OpenAmer sjekker automatisk etter oppdateringer i bakgrunnen og varsler deg når en er klar.',
      branchCommit: (branch, commit) => `Gren ${branch} · Commit ${commit}`,
      never: 'aldri',
      justNow: 'akkurat nå',
      minAgo: count => `for ${count} min siden`,
      hoursAgo: count => `for ${count} timer siden`,
      daysAgo: count => `for ${count} dager siden`
    },
    config: {
      none: 'Ingen',
      noneParen: '(ingen)',
      builtinOnly: 'Bare innebygd',
      notSet: 'Ikke angitt',
      commaSeparated: 'kommaseparerte verdier',
      loading: 'Laster OpenAmer-konfigurasjon...',
      emptyTitle: 'Ingenting å konfigurere',
      emptyDesc: 'Denne seksjonen har ingen justerbare innstillinger.',
      failedLoad: 'Innstillingene kunne ikke lastes',
      autosaveFailed: 'Autolagring mislyktes',
      imported: 'Konfigurasjon importert',
      invalidJson: 'Ugyldig konfigurasjons-JSON',
      keepAwakeTitle: 'Hold datamaskinen våken',
      keepAwakeDesc:
        'Hindre at maskinen går i dvale slik at lange eller nattlige kjøringer fortsetter. Skjermen kan fortsatt dimmes.'
    },
    credentials: {
      pasteKey: 'Lim inn nøkkel',
      pasteLabelKey: label => `Lim inn ${label}-nøkkel`,
      optional: 'Valgfritt',
      enterValueFirst: 'Skriv inn en verdi først.',
      couldNotSave: 'Kunne ikke lagre påloggingsdetaljen.',
      remove: 'Fjern',
      getKey: 'Skaff en nøkkel',
      saving: 'Lagrer'
    },
    envActions: {
      actionsFor: label => `Handlinger for ${label}`,
      credentialActions: 'Handlinger for påloggingsdetaljer',
      manageInKeys: 'Administrer i API-nøkler',
      docs: 'Dokumentasjon',
      hideValue: 'Skjul verdi',
      revealValue: 'Vis verdi',
      replace: 'Erstatt',
      set: 'Angi',
      clear: 'Tøm'
    },
    keys: {
      loading: 'Laster API-nøkler og påloggingsdetaljer...',
      failedLoad: 'API-nøklene kunne ikke lastes',
      empty: 'Ingenting konfigurert i denne kategorien ennå.'
    },
    mcp: {
      loading: 'Laster MCP-servere...',
      failedLoad: 'MCP-konfigurasjonen kunne ikke lastes',
      nameRequiredTitle: 'Navn kreves',
      nameRequiredMessage: 'Gi denne MCP-serveren en konfigurasjonsnøkkel.',
      objectRequired: 'Serverkonfigurasjonen må være et JSON-objekt',
      invalidJson: 'Ugyldig MCP-JSON',
      saveFailed: 'Lagring mislyktes',
      removeFailed: 'Fjerning mislyktes',
      gatewayUnavailableTitle: 'Gateway utilgjengelig',
      gatewayUnavailableMessage: 'Koble til gatewayen på nytt før du laster MCP på nytt.',
      reloadedTitle: 'MCP-verktøy lastet på nytt',
      reloadedMessage: 'Nye verktøyskjemaer gjelder for nye runder.',
      reloadFailed: 'Ny lasting av MCP mislyktes',
      savedTitle: 'MCP-server lagret',
      savedMessage: name => `${name} gjelder etter ny lasting av MCP.`,
      newServer: 'Ny server',
      reload: 'Last MCP på nytt',
      reloading: 'Laster på nytt...',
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
      testOk: count => `Tilkoblet — ${count} tool${count === 1 ? '' : 's'} tilgjengelig`,
      testFailed: 'Tilkoblingen mislyktes',
      enableServer: name => `Aktiver ${name}`,
      disableServer: name => `Deaktiver ${name}`,
      serverEnabled: name => `${name} aktivert — gjelder nye økter.`,
      serverDisabled: name => `${name} deaktivert — gjelder nye økter.`,
      toggleFailed: name => `Kunne ikke endre ${name}`,
      tabServers: 'Servere',
      tabCatalog: 'Katalog',
      catalogLoading: 'Laster MCP-katalog...',
      catalogLoadFailed: 'MCP-katalogen kunne ikke lastes',
      catalogEmpty: 'Ingen katalogoppføringer tilgjengelig.',
      catalogInstalled: 'Installert',
      catalogEnabled: 'Aktivert',
      catalogNeedsInstall: 'Krever bygging',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installerer...',
      catalogInstallStarted: name => `Installerer ${name}... gjelder nye økter når det er ferdig.`,
      catalogInstallFailed: name => `Kunne ikke installere ${name}`,
      catalogEnvPrompt: name => `${name} krever påloggingsdetaljer`,
      catalogEnvRequired: 'Fyll inn de obligatoriske verdiene før installasjon.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivert`,
      statusConnecting: 'Kobler til…',
      statusNeedsAuth: 'Krever autentisering',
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
      loading: 'Laster modellkonfigurasjon...',
      appliesDesc: 'Gjelder nye økter. Bruk modellvelgeren i skrivefeltet for å bytte aktiv chat umiddelbart.',
      provider: 'Leverandør',
      model: 'Modell',
      applying: 'Bruker...',
      defaultsLabel: 'Standarder',
      reasoning: 'Resonnering',
      reasoningOff: 'Av',
      defaultsFailed: 'Kunne ikke lagre modellstandarder',
      auxiliaryTitle: 'Hjelpemodeller',
      resetAllToMain: 'Tilbakestill alle til hovedmodellen',
      auxiliaryDesc:
        'Hjelpeoppgaver kjøres på hovedmodellen som standard. Tildel en egen modell til en oppgave for å overstyre.',
      setToMain: 'Sett til hovedmodell',
      change: 'Endre',
      autoUseMain: 'auto · bruk hovedmodell',
      providerDefault: '(leverandørens standard)',
      fallbackAdd: 'Legg til reserve',
      fallbackEmpty: 'Ingen reservemodeller — standardmodellen brukes med mindre den feiler.',
      notInCatalog: 'er ikke i denne leverandørens modelliste — kall kan falle tilbake til en reserve.',
      tasks: {
        vision: {
          label: 'Visjon',
          hint: 'Bildeanalyse'
        },
        web_extract: {
          label: 'Nettekstraksjon',
          hint: 'Sammendrag av sider'
        },
        compression: {
          label: 'Komprimering',
          hint: 'Kontekstkomprimering'
        },
        skills_hub: {
          label: 'Ferdighetshub',
          hint: 'Ferdighetssøk'
        },
        approval: {
          label: 'Godkjenning',
          hint: 'Smart autogodkjenning'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-verktøruting'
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
        'Konfigurer navngitte forhåndsinnstillinger som vises som modeller under Mixture of Agents-leverandøren. Aggregatoren er den utførende modellen – den kjører hvert trinn i verktøyløkken, og mesteparten av kjøringskostnaden faktureres til leverandøren.',
      staleAux: (count, names, provider) =>
        `${count} hjelpeoppgave${count === 1 ? '' : 's'} (${names}) kjøres fortsatt på ${provider}, ikke hovedmodellen din.`,
      otherProviders: 'andre leverandører',
      setDefault: 'Sett som standard',
      addPreset: 'Legg til forhåndsinnstilling',
      addReference: 'Legg til referansemodell',
      aggregator: 'Samler'
    },
    customEndpoints: {
      title: 'Egendefinerte endepunkter',
      delete: 'Slett endepunkt',
      emptyTitle: 'Ingen egendefinerte endepunkter',
      emptyDesc: 'Legg til et OpenAI-kompatibelt endepunkt nedenfor.',
      providerId: 'Leverandør-ID',
      endpointUrl: 'Endepunkt-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-nøkkel',
      useForNewChats: 'Bruk for nye samtaler',
      discover: 'Oppdag modeller',
      newEndpoint: 'Nytt endepunkt'
    },
    computerUse: {
      checking: 'Sjekker status for datamaskinbruk…',
      installHint: 'Installer cua-driver-backendet nedenfor for å styre denne maskinen.',
      screenRecording: 'Skjermopptak',
      driverHealth: 'Drivertilstand',
      ready: 'Datamaskinbruk er klart. Be agenten fange en app og klikke rundt.'
    },
    uninstall: {
      dangerZone: 'Faresone',
      confirm: 'Bekreft avinstallering',
      action: 'Avinstaller OpenAmer',
      guiTitle: 'Avinstaller bare Chat-GUI',
      guiDesc: 'Fjern denne skrivebordsappen. OpenAmer-agenten, konfigurasjonen og samtalene blir værende.',
      guiConsequence: 'Chat-GUI for skrivebordet (denne appen og dataene dens)',
      liteTitle: 'Avinstaller GUI + agent, behold dataene mine',
      liteDesc:
        'Fjern appen og OpenAmer-agenten, men behold konfigurasjon, samtaler og hemmeligheter for en fremtidig nyinstallering.',
      liteConsequence: 'Chat-GUI-en og OpenAmer-agenten (konfigurasjon, samtaler og hemmeligheter beholdes)',
      fullTitle: 'Avinstaller alt',
      fullDesc:
        'Fjern appen, agenten og alle brukerdata – konfigurasjon, samtaler, planlagte jobber, hemmeligheter, logger.',
      fullConsequence:
        'ALT – Chat-GUI-en, OpenAmer-agenten og all konfigurasjonen, samtalene, hemmelighetene og loggene dine'
    },
    billingUi: {
      threshold: 'Terskel',
      thresholdAria: 'Terskel for automatisk påfylling',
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
      noPlans: 'Det er ingen planer å bytte til akkurat nå.',
      tryAgain: 'Prøv igjen'
    },
    memoryProvider: {
      loadFailed: error => `Kunne ikke laste innstillinger for minneleverandør: ${error}`,
      retry: 'Prøv igjen',
      loading: 'Laster inn innstillinger for minneleverandør...',
      settingsTitle: label => `${label}-innstillinger`,
      pillSet: label => `${label} angitt`,
      pillUnset: label => `${label} ikke angitt`,
      fullConfig: 'Full konfigurasjon…'
    }
  },
  skills: {
    skillArchivedTitle: 'Ferdighet arkivert',
    skillArchivedMessage: 'Kan gjenopprettes via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Søk i ferdighetshubben',
      search: 'Søk',
      searching: 'Søker...',
      connectingHubs: 'Kobler til ferdighetshubber...',
      connectedHubs: 'Tilkoblede hubber:',
      featured: 'Utvalgte ferdigheter',
      landingHint:
        'Søk i hubben for å utforske installerbare ferdigheter fra den offisielle indeksen, GitHub og kilder fra fellesskapet.',
      noResults: 'Fant ingen samsvarende ferdigheter i hubben.',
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
      policyAsk: 'Vurder før installasjon',
      policyBlock: 'Installasjon blokkert av policy',
      noFindings: 'Ingen sikkerhetsfunn.',
      updateStarted: 'Oppdaterer installerte ferdigheter...',
      actionFailed: 'Ferdighetshandling mislyktes',
      actionLog: 'Handlingslogg',
      loadFailed: 'Ferdighetshubben kunne ikke lastes',
      previewFailed: 'Ferdighetsforhåndsvisning mislyktes',
      scanFailed: 'Sikkerhetsskanning mislyktes',
      searchFailed: 'Hubbsøk mislyktes',
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tidsavbrudd: ${sources}`,
      findings: count => `${count} funn${count === 1 ? '' : 's'}`,
      installStarted: name => `Installerer ${name}...`,
      uninstallStarted: name => `Avinstallerer ${name}...`
    },
    tabSkills: 'Ferdigheter',
    tabToolsets: 'Verktøy',
    tabMcp: 'MCP',
    tabHub: 'Bla i hub',
    all: 'Alle',
    searchSkills: 'Søk ferdigheter...',
    searchToolsets: 'Søk verktøy...',
    refresh: 'Oppdater ferdigheter',
    refreshing: 'Oppdaterer ferdigheter',
    loading: 'Laster funksjoner...',
    noSkillsTitle: 'Ingen ferdigheter funnet',
    noSkillsDesc: 'Prøv et bredere søk eller en annen kategori.',
    noToolsetsTitle: 'Ingen verktøysett funnet',
    noToolsetsDesc: 'Prøv et bredere søk.',
    noDescription: 'Ingen beskrivelse.',
    configured: 'Konfigurert',
    needsKeys: 'Krever nøkler',
    visionModelHint:
      'Visjon bruker konfigurasjonen for hjelpemodellen — den bildekapable modellen velges der, ikke per leverandør her.',
    visionModelLink: 'Velg visjonsmodell i Innstillinger → Modeller',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} verktøysett aktivert`,
    configureToolset: label => `Konfigurer ${label}`,
    toggleToolset: label => `Vis/skjul ${label} verktøysett`,
    skillsLoadFailed: 'Ferdighetene kunne ikke lastes',
    toolsetsRefreshFailed: 'Verktøysettene kunne ikke oppdateres',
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
    bulkUpdated: count => `Oppdaterte ${count} ${count === 1 ? 'item' : 'items'} for nye økter.`,
    bulkNoChange: 'Ingenting å endre.',
    usageCount: count => `brukt ${count}×`,
    provenance: {
      agent: 'Lært',
      bundled: 'Innebygd',
      hub: 'Knutepunkt'
    },
    emptyNoneFound: noun => `Fant ingen ${noun}`,
    emptyNothingMatches: query => `Ingenting samsvarer med «${query}».`,
    emptyNoneAvailable: noun => `Ingen ${noun} tilgjengelig ennå.`,
    changesApplyNewSessions: 'Endringer gjelder nye økter.',
    skillUpdated: 'Ferdighet oppdatert',
    edit: 'Rediger',
    archive: 'Arkiver',
    tabPlugins: 'Utvidelser',
    searchPlugins: 'Søk etter plugins...',
    pluginsCount: n => `${n} programtillegg`,
    pluginsEmptyTitle: 'Ingen plugins funnet',
    pluginsEmptyDesc: 'Installer en fra et Git-repositorium over — agent-plugins forblir inaktive til de er aktivert.',
    pluginsNoMatch: 'Ingen plugin passer denne søket',
    pluginsLoadFailed: 'Kunne ikke laste plugins',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installert`,
    pluginsInstallFailed: 'Installasjon feilet',
    pluginsInstallPlaceholder: 'eier/repo eller https://github.com/eier/repo',
    pluginsRescan: 'Skan på nytt',
    pluginsRescanFailed: 'Skan på nytt feilet',
    pluginsStatusDisabled: 'deaktivert',
    pluginsStatusEnabled: 'aktivert',
    pluginsSearchFailed: 'GitHub-søk feilet',
    pluginsDiscoverAction: query => `Søk GitHub etter "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorier merket med openamer-plugin for "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ingenting på GitHub for "${query}" — søket finner kun repos med openamer-plugin emne, og uautentisert GitHub-søk er begrenset. Installer en nøyaktig eier/repo over i stedet.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Kunne ikke endre plugin-tilstanden'
  },
  commandCenter: {
    branches: 'Grener',
    commands: 'Kommandoer',
    commandCenter: 'Kommandosenter',
    appearance: 'Utseende',
    settings: 'Innstillinger',
    changeTheme: 'Endre tema',
    changeColorMode: 'Endre fargemodus…',
    pets: {
      title: 'Kjæledyr',
      placeholder: 'Søk etter kjæledyr…',
      loading: 'Laster inn petdex-galleriet…',
      error: 'Kunne ikke nå petdex-galleriet.',
      staleBackend: 'Start OpenAmer på nytt for å bruke kjæledyr – backenden er eldre enn denne funksjonen.',
      empty: 'Ingen samsvarende kjæledyr.',
      turnOff: 'Slå av',
      turnOn: 'Slå på',
      installed: 'Installert',
      generatedTag: 'Generert',
      adoptFailed: 'Kunne ikke adoptere kjæledyret.',
      toggleFailed: 'Kunne ikke slå kjæledyret av/på.',
      noneAvailable: 'Ingen kjæledyr tilgjengelig – velg ett nedenfor for å installere.'
    },
    generatePet: {
      title: 'Generer et kjæledyr',
      placeholder: 'Beskriv et kjæledyr for å generere…',
      promptHint: 'Skriv en beskrivelse, og trykk deretter Enter for å lage fire utseender.',
      readyHint: 'Trykk Enter for å lage fire utseender fra beskrivelsen din.',
      generate: 'Generer',
      generating: 'Genererer…',
      retry: 'Prøv igjen',
      hatch: 'Klekk ut',
      spawning: 'Kommer til live…',
      hatching: 'Klekker ut kjæledyret ditt…',
      hatchingSub: 'Gir det liv…',
      hatched: 'Det klekket ut!',
      hatchComposing: 'Setter sammen…',
      hatchSaving: 'Nesten ferdig…',
      namePlaceholder: 'Gi kjæledyret ditt navn',
      staleBackend: 'Oppdater OpenAmer for å generere kjæledyr.',
      backgroundHint: 'Du kan lukke dette – OpenAmer varsler deg når det er ferdig.',
      slowProviderHint: 'Dette kan ta flere minutter',
      remix: 'Lag ny variant',
      remixConfirmTitle: 'Lage en ny variant av dette utseendet?',
      hatchRow: (_state, done, total) => `Skisserer bilde ${done} av ${total}…`,
      remixConfirmBody: 'Dette lager et nytt sett utkast med dette som utgangspunkt. Det kan ta flere minutter.',
      genericError: 'Genereringen mislyktes — prøv igjen eller velg et forslag.',
      referenceImageTooLarge: 'Referansebildet er for stort. Bruk et under 16 MB.',
      referenceImageInvalid: 'Kunne ikke lese referansebildet. Prøv PNG, JPG, WebP eller GIF.',
      adopt: 'Adopter',
      startOver: 'Start på nytt'
    },
    close: 'Lukk kommandosenter',
    paletteTitle: 'Kommandopalett',
    back: 'Tilbake',
    searchPlaceholder: 'Søk i økter, visninger og handlinger',
    goTo: 'Gå til',
    goToSession: 'Gå til økt',
    startInBranch: branch => `Ny samtale i ${branch}`,
    installTheme: {
      title: 'Installer tema…',
      pageTitle: 'Installer tema',
      placeholder: 'Søk i VS Code Marketplace...',
      loading: 'Søker i Marketplace...',
      error: 'Kunne ikke nå Marketplace.',
      empty: 'Ingen samsvarende temaer.',
      install: 'Installer',
      installing: 'Installerer...',
      installed: 'Installert',
      installs: count => `${count} installasjoner`
    },
    settingsFields: 'Innstillingsfelt',
    mcpServers: 'MCP-servere',
    archivedChats: 'Arkiverte chatter',
    sections: {
      maintenance: 'Vedlikehold',
      sessions: 'Økter',
      system: 'System',
      usage: 'Bruk'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikk, sikkerhetskopier, kurator og minnedata',
      sessions: 'Søk i og administrer økter',
      system: 'Status, logger og systemhandlinger',
      usage: 'Tokens, kostnad og ferdighetsaktivitet over tid'
    },
    nav: {
      newChat: {
        title: 'Ny økt',
        detail: 'Start en ny økt'
      },
      settings: {
        title: 'Innstillinger',
        detail: 'Konfigurer OpenAmer skrivebord'
      },
      skills: {
        title: 'Funksjoner',
        detail: 'Ferdigheter, verktøy og MCP-servere'
      },
      messaging: {
        title: 'Meldinger',
        detail: 'Sett opp Telegram, Slack, Discord og mer'
      },
      artifacts: {
        title: 'Artefakter',
        detail: 'Bla i genererte resultater'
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
        detail: 'Tokens, kostnad og ferdighetsaktivitet'
      }
    },
    providerNavigate: 'Naviger',
    providerSessions: 'Økter',
    refresh: 'Oppdater',
    refreshing: 'Oppdaterer...',
    noResults: 'Ingen samsvarende resultater.',
    pinSession: 'Fest økt',
    unpinSession: 'Løsne økt',
    exportSession: 'Eksporter økt',
    deleteSession: 'Slett økt',
    noSessions: 'Ingen økter ennå.',
    gatewayRunning: 'Meldingsgateway kjører',
    gatewayStopped: 'Meldingsgateway stoppet',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive økter ${count}`,
    restartGateway: 'Start gatewayen på nytt',
    gatewayRestartFailed: 'Omstart av gatewayen mislyktes.',
    updateOpenAmer: 'Oppdater OpenAmer',
    actionRunning: 'kjører',
    actionDone: 'ferdig',
    actionFailed: 'mislyktes',
    actionStartedWaiting: 'Handling startet, venter på status...',
    loadingStatus: 'Laster status...',
    recentLogs: 'Nylige logger',
    noLogs: 'Ingen logger lastet ennå.',
    days: count => `${count}d`,
    statSessions: 'Økter',
    statApiCalls: 'API-kall',
    statTokens: 'Tokens inn/ut',
    statCost: 'Anslått kostnad',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Laster bruk...',
    noUsage: period => `Ingen bruk de siste ${period} dagene.`,
    retry: 'Prøv igjen',
    dailyTokens: 'Daglige tokens',
    input: 'inn',
    output: 'ut',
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
      doctor: 'Kjør doctor',
      doctorDesc: 'Helsesjekk av installasjon, konfigurasjon og leverandører',
      securityAudit: 'Sikkerhetsrevisjon',
      securityAuditDesc: 'Skann konfigurasjon og ferdigheter for risikable innstillinger',
      backup: 'Lag sikkerhetskopi',
      backupDesc: 'Zip konfigurasjon, minner, ferdigheter og økter',
      debugShare: 'Feilsøkingsdeling',
      debugShareDesc: 'Last opp en sladdet rapport + logger, få delbare lenker (slettes automatisk etter 6 t)',
      debugShareRunning: 'Laster opp feilsøkingsrapport...',
      debugShareLinks: 'Delbare lenker',
      debugShareFailed: 'Feilsøkingsdeling mislyktes',
      copyLink: 'Kopier lenke',
      linkCopied: 'Lenke kopiert',
      curator: 'Ferdighetskurator',
      curatorDesc: 'Bakgrunnsgjennomgang som arkiverer utdaterte agentopprettede ferdigheter',
      curatorPaused: 'Pauset',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktivert',
      curatorLastRun: when => `Siste kjøring ${when}`,
      curatorNeverRan: 'Aldri kjørt',
      pause: 'Pause',
      resume: 'Fortsett',
      runNow: 'Kjør nå',
      memoryData: 'Minnedata',
      memoryDataDesc: 'Innebygde minnefiler som settes inn i hver økt',
      memoryProvider: name => `Aktiv leverandør: ${name}`,
      builtinMemory: 'innebygd',
      memoryFile: 'Agentminne (MEMORY.md)',
      userFile: 'Brukerprofil (USER.md)',
      bytes: size => size,
      empty: 'tom',
      resetMemory: 'Tilbakestill minne',
      resetUser: 'Tilbakestill profil',
      resetAll: 'Tilbakestill begge',
      resetConfirm: target => `Slette ${target}? Dette kan ikke angres.`,
      resetDone: files => `Slettet ${files}.`,
      resetFailed: 'Tilbakestilling av minnet mislyktes',
      actionStarted: name => `${name} startet — følger loggen...`,
      actionFailed: name => `${name} kunne ikke starte`,
      running: 'Kjører...',
      viewLog: 'Handlingslogg'
    }
  },
  messaging: {
    states: {
      connecting: 'Kobler til',
      disabled: 'Deaktivert',
      fatal: 'Feil',
      gateway_stopped: 'Meldingsgatewayen er stoppet',
      not_configured: 'Krever oppsett',
      pending_restart: 'Omstart kreves',
      retrying: 'Prøer på nytt',
      startup_failed: 'Oppstart mislyktes',
      connected: 'Tilkoblet'
    },
    unknown: 'Ukjent',
    hintPendingRestart: 'Start gatewayen på nytt fra statuslinjen for å ta i bruk denne endringen.',
    hintGatewayStopped: 'Start gatewayen fra statuslinjen for å koble til.',
    credentialsSet: 'Tilgangsinformasjon er angitt',
    needsSetup: 'Krever oppsett',
    gatewayStopped: 'Meldingsgatewayen er stoppet',
    getCredentials: 'Hent tilgangsinformasjon',
    openSetupGuide: 'Åpne oppsettsveiledningen',
    required: 'Påkrevd',
    recommended: 'Anbefalt',
    noTokenNeeded:
      'Denne plattformen trenger ikke et token her. Bruk oppsettsveiledningen over, og aktiver det deretter nedenfor.',
    enabled: 'Aktivert',
    disabled: 'Deaktivert',
    unsavedChanges: 'Ulagrede endringer',
    saving: 'Lagrer...',
    saveChanges: 'Lagre endringer',
    saved: 'Lagret',
    replaceValue: 'Erstatt gjeldende verdi',
    openDocs: 'Åpne dokumentasjonen',
    restartToApply: 'Denne endringen trer i kraft etter at gatewayen er startet på nytt.',
    restartToReconnect: 'Ny tilgangsinformasjon trer i kraft etter at gatewayen er startet på nytt.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Opprett en bot med @BotFather, og lim inn tokenet du får.',
        placeholder: 'Lim inn Telegram-bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Tillatte Telegram-bruker-ID-er',
        help: 'Anbefalt. Numeriske ID-er fra @userinfobot, adskilt med komma. Uten dette kan hvem som helst sende private meldinger til boten din.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Trengs bare på nettverk der Telegram er blokkert.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Opprett en applikasjon i Discord Developer Portal, legg til en bot, og lim inn tokenet.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Tillatte Discord-bruker-ID-er',
        help: 'Anbefalt. Discord-bruker-ID-er adskilt med komma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstil',
        help: 'først, alle eller av.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tillat alle Discord-brukere',
        help: 'Bare for utvikling. Når sann, kan alle sende direkte meldinger til botten uten en tillatelsesliste.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID for hjemmekanal',
        help: 'Kanal der botten sender proaktive meldinger (cron-resultater, påminnelser).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Navn på hjemmekanal',
        help: 'Visningsnavn for hjemmekanalen i logger og statusoutput.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tillat alle iMessage-brukere',
        help: 'Når sann, hopper du over BlueBubbles-tillatelseslisten.'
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
        label: 'QQ-hjemmekanalnavn'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bot-token',
        help: 'Bruk bot-tokenet fra OAuth & Permissions etter å ha installert Slack-appen.',
        placeholder: 'Lim inn Slack-bot-token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-app-token',
        help: 'Bruk app-nivåtokenet som kreves for Socket Mode.',
        placeholder: 'Lim inn Slack-app-token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Tillatte Slack-bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte Slack-bruker-ID-er.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Tillatte bruker-ID-er',
        help: 'Anbefalt. Kommaseparerte Mattermost-bruker-ID-er.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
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
        help: 'Anbefalt. Kommaseparerte bruker-ID-er i formatet @bruker:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL til Signal-bro',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL-en til en kjørende `signal-cli` REST-bro.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Nummeret som er registrert med signal-cli-broen din.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Tillatte Signal-brukere',
        help: 'Anbefalt. Kommaseparerte Signal-identifikatorer.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktiver WhatsApp-bro',
        help: 'Sett automatisk av bryteren nedenfor. La det stå med mindre du vet du trenger det.'
      },
      WHATSAPP_MODE: {
        label: 'Bromodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Tillatte WhatsApp-brukere',
        help: 'Anbefalt. Kommaseparerte telefonnumre eller WhatsApp-ID-er.'
      }
    },
    search: 'Søk i meldinger...',
    loading: 'Laster meldingsplattformer...',
    loadFailed: 'Meldingsplattformene kunne ikke lastes',
    advanced: count => `Avansert (${count})`,
    clearField: key => `Tøm ${key}`,
    enableAria: name => `Aktiver ${name}`,
    disableAria: name => `Deaktiver ${name}`,
    platformEnabled: name => `${name} aktivert`,
    platformDisabled: name => `${name} deaktivert`,
    setupSaved: name => `Oppsettet for ${name} er lagret`,
    keyCleared: key => `${key} tømt`,
    setupUpdated: name => `Oppsettet for ${name} ble oppdatert.`,
    failedUpdate: name => `Kunne ikke oppdatere ${name}`,
    failedSave: name => `Kunne ikke lagre ${name}`,
    failedClear: key => `Kunne ikke tømme ${key}`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'Gi nytt navn…',
    editSoul: 'Rediger SOUL.md…',
    copySetup: 'Kopier oppsett',
    copying: 'Kopierer...',
    modelLabel: 'Modell',
    skillsLabel: 'Ferdigheter',
    notSet: 'Ikke satt',
    soulDesc: 'Systemprompten og personainstruksjonene som er bygd inn i denne profilen.',
    soulOptional: 'valgfritt',
    soulPlaceholderCloned: 'klonet',
    soulPlaceholderEmpty: 'tom',
    unsavedChanges: 'Ikke-satte endringer',
    loadingSoul: 'Laster SOUL.md...',
    emptySoul: 'SOUL.md er tom – begynn å skrive personaen...',
    saving: 'Lagrer...',
    saveSoul: 'Lagre SOUL.md',
    deleteTitle: 'Slett profil?',
    deleteDescPrefix: 'Dette vil slette',
    deleteDescMid: 'og fjerne',
    deleteDescSuffix: '-katalogen. Dette kan ikke angres.',
    deleting: 'Sletter...',
    createDesc: 'Profiler er uavhengige OpenAmer-miljøer: egen konfigurasjon, egne ferdigheter og egen SOUL.md.',
    nameLabel: 'Navn',
    cloneFrom: 'Klon fra',
    cloneFromNone: 'Ingen (tom)',
    cloneFromDesc: 'Kopierer konfigurasjon, ferdigheter og SOUL.md fra den valgte kildeprofilen.',
    cloneFromDefault: 'Klon fra standard',
    cloneFromDefaultDesc: 'Kopier konfigurasjon, ferdigheter og SOUL.md fra standardprofilen din.',
    nameRequired: 'Navn er påkrevd.',
    creating: 'Oppretter...',
    createAction: 'Opprett profil',
    renameTitle: 'Gi profilen nytt navn',
    renameDescPrefix: 'Gi nytt navn oppdaterer profilkatalogen og eventuelle wrapper-skript i',
    renameDescSuffix: '.',
    newNameLabel: 'Nytt navn',
    renaming: 'Gir nytt navn...',
    created: 'Profil opprettet',
    renamed: 'Profilen har fått nytt navn',
    deleted: 'Profil slettet',
    setupCopied: 'Oppsettskommando kopiert',
    close: 'Lukk profiler',
    nameHint: 'Små bokstaver, sifre, bindestreker og understreker. Må starte med en bokstav eller et siffer.',
    title: 'Profiler',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Søk profiler...',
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
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'miljø',
    defaultBadge: 'Standard',
    rename: 'Gi nytt navn',
    soulPlaceholder: mode => `Systeminstruksen / personaen for denne profilen.
La stå tom for å beholde ${mode}-standarden.`,
    invalidName: hint => `Ugyldig navn. ${hint}`,
    soulSaved: 'SOUL.md lagret',
    failedLoad: 'Profilene kunne ikke lastes',
    failedDelete: 'Kunne ikke slette profilen',
    failedCopy: 'Kunne ikke kopiere oppsettskommandoen',
    failedLoadSoul: 'Kunne ikke laste SOUL.md',
    failedSaveSoul: 'Kunne ikke lagre SOUL.md',
    failedCreate: 'Kunne ikke opprette profilen',
    failedRename: 'Kunne ikke gi profilen nytt navn'
  },
  install: {
    tokenDesc: 'Lim inn sesjonstokenet fra .env-filen til fjern-gatewayen.',
    pasteSessionToken: 'Lim inn sesjonstoken',
    incompleteSignInTest: 'Logg inn før du tester denne OAuth-beskyttede gatewayen.',
    incompleteTokenTest: 'Skriv inn et sesjonstoken før du tester denne gatewayen.',
    testConnection: 'Test tilkobling',
    applyRemote: 'Bruk og koble til på nytt',
    backToSetup: 'Tilbake',
    failedTitle: 'Installasjonen mislyktes',
    settingUpTitle: 'Setter opp OpenAmer Agent',
    finishingTitle: 'Fullfører',
    failedDesc:
      'Ett av installasjonstrinnene mislyktes. På Windows kan dette skyldes at en annen OpenAmer CLI- eller skrivebordsinstans kjører. Stopp alle kjørende OpenAmer-instanser, og prøv på nytt. Se detaljene nedenfor eller skrivebordsloggen for hele transkriptet.',
    activeDesc:
      'Dette er en engangsoppsett. OpenAmer-installasjonen laster ned avhengigheter og konfigurerer maskinen din. Senere oppstarterer hopper over dette trinnet.',
    fetchingManifest: 'Henter installasjonsmanifest…',
    error: 'Feil',
    hideOutput: 'Skjul installasjonsutdata',
    showOutput: 'Vis installasjonsutdata',
    noOutput: 'Ingen utdata ennå.',
    cancelling: 'Avbryter…',
    cancelInstall: 'Avbryt installasjon',
    transcriptSaved: 'Fullstendig transkript lagret i',
    copiedOutput: 'Kopiert!',
    copyOutput: 'Kopier utdata',
    reloadRetry: 'Last inn på nytt og prøv igjen',
    stageStates: {
      pending: 'Venter',
      running: 'Installerer',
      succeeded: 'Ferdig',
      skipped: 'Hoppet over',
      failed: 'Mislyktes'
    },
    oneTimeTitle: 'OpenAmer trenger en engangsinstallasjon',
    unsupportedDesc: platform =>
      `Automatisk installasjon ved første oppstart er ikke tilgjengelig på ${platform} ennå. Åpne terminalen og kjør kommandoen nedenfor, og start deretter denne appen på nytt. Senere oppstarter hopper over dette trinnet.`,
    installCommand: 'Installasjonskommando',
    copyCommand: 'Kopier kommando',
    viewDocs: 'Se installasjonsdokumentasjon',
    installTo: 'Installeres til',
    retryAfterRun: 'Jeg har kjørt den -- prøv igjen',
    setupChoiceTitle: 'Sett opp OpenAmer Desktop',
    setupChoiceDesc:
      'Koble denne appen til en OpenAmer-gateway du allerede kjører, eller installer OpenAmer lokalt på denne datamaskinen.',
    connectExistingTitle: 'Koble til eksisterende OpenAmer',
    connectExistingShort: 'Koble til eksisterende',
    connectExistingDesc:
      'Bruk en ekstern backend med økttoken eller nettleserinnlogging. Ingen lokal installasjon startes.',
    installLocalTitle: 'Installer OpenAmer lokalt',
    installLocalDesc: 'Last ned OpenAmer, opprett Python-miljøet og kjør backend-en på denne datamaskinen.',
    localStartUnavailable: 'Lokal installasjon kunne ikke starte. Start OpenAmer Desktop på nytt og prøv igjen.',
    remoteSetupTitle: 'Koble til eksisterende OpenAmer',
    remoteSetupDesc:
      'Skriv inn gateway-URL-en din. OpenAmer Desktop oppdager om den trenger et token eller nettleserinnlogging.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Bruk basis-URL-en til OpenAmer-gatewayen, inkludert https:// når den er ekstern.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Oppdager gateway-autentisering...',
    probeError: 'Kunne ikke nå den OpenAmer-gatewayen.',
    identityProvider: 'din identitetsleverandør',
    authTitle: 'Autentisering',
    authNeedsOauth: provider => `Logg inn med ${provider} før du tester denne gatewayen.`,
    authSignedIn: 'Nettleserinnlogging fullført.',
    connected: 'Tilkoblet',
    signIn: 'Logg inn',
    signInWith: provider => `Logg inn med ${provider}`,
    enterUrlFirst: 'Skriv inn en gateway-URL først.',
    signInIncomplete: 'Innloggingsvinduet ble lukket før autentiseringen var ferdig.',
    tokenTitle: 'Økttoken',
    testSucceeded: (baseUrl, version) => `Koblet til ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} av ${total} trinn fullført`,
    currentStage: stage => `  -- nå: ${stage}`,
    lines: count => `${count} linje${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'La oss sette deg opp med OpenAmer Agent',
    headerDesc: 'Koble til en modellleverandør for å begynne å chatte. De fleste alternativene krever ett klikk.',
    preparingInstall: 'OpenAmer fullfører installasjonen. Dette tar vanligvis under ett minutt ved første oppstart.',
    starting: 'Starter OpenAmer…',
    lookingUpProviders: 'Slår opp leverandører…',
    collapse: 'Skjul',
    otherProviders: 'Andre leverandører',
    haveApiKey: 'Jeg har en API-nøkkel',
    chooseLater: 'Jeg velger en leverandør senere',
    recommended: 'Anbefalt',
    connected: 'Tilkoblet',
    featuredPitch: 'Ett abonnement, 300+ frontier-modeller – den anbefalte måten å kjøre OpenAmer på',
    fireworksPitch: 'Direkte modell-API – frontier-modeller hos Fireworks',
    openRouterPitch: 'Én nøkkel, hundrevis av modeller – et solid standardvalg',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte modell-API',
        description: 'Direkte tilgang til modeller hos Fireworks AI.'
      },
      openrouter: {
        short: 'én nøkkel, mange modeller',
        description: 'Har hundrevis av modeller bak én nøkkel. God standard for nye installasjoner.'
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
          'Pek OpenAmer mot et lokalt eller selvhostet OpenAI-kompatibelt endepunkt (vLLM, llama.cpp, Ollama osv.).'
      }
    },
    backToSignIn: 'Tilbake til innlogging',
    getKey: 'Skaff en nøkkel',
    replaceCurrent: 'Erstatt gjeldende verdi',
    pasteApiKey: 'Lim inn API-nøkkel',
    localApiKeyPlaceholder: 'API-nøkkel (valgfritt — bare hvis endepunktet ditt krever det)',
    couldNotSave: 'Kunne ikke lagre påloggingsdetaljen.',
    connecting: 'Kobler til',
    update: 'Oppdater',
    flowSubtitles: {
      pkce: 'Åpner nettleseren for innlogging og fortsetter deretter her',
      device_code: 'Åpner en bekreftelsesside i nettleseren — OpenAmer kobler til automatisk',
      external: 'Logg inn én gang i terminalen og kom tilbake til chatten'
    },
    startingSignIn: provider => `Starter innlogging for ${provider}...`,
    verifyingCode: provider => `Verifiserer koden din med ${provider}...`,
    connectedProvider: provider => `${provider} tilkoblet`,
    connectedPicking: provider => `${provider} tilkoblet. Velger en standardmodell...`,
    signInFailed: 'Innlogging mislyktes. Prøv igjen.',
    pickDifferentProvider: 'Velg en annen leverandør',
    signInWith: provider => `Logg inn med ${provider}`,
    openedBrowser: provider => `Vi åpnet ${provider} i nettleseren din.`,
    authorizeThere: 'Autoriser OpenAmer der.',
    copyAuthCode: 'Kopier autorisasjonskoden og lim den inn nedenfor.',
    pasteAuthCode: 'Lim inn autorisasjonskode',
    reopenAuthPage: 'Åpne autorisasjonssiden på nytt',
    autoBrowser: provider =>
      `Vi åpnet ${provider} i nettleseren din. Autoriser OpenAmer der, og du kobles til automatisk — ingenting å kopiere eller lime inn.`,
    reopenSignInPage: 'Åpne innloggingssiden på nytt',
    waitingAuthorize: 'Venter på at du autoriserer...',
    externalPending: provider =>
      `${provider} logger inn via sin egen CLI. Kjør denne kommandoen i en terminal, kom tilbake og velg «Jeg har logget inn»:`,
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
    startChatting: 'Begynn',
    docs: provider => `${provider}-dokumentasjon`
  },
  preview: {
    web: {
      moduleMimeDescription:
        'Modulscripts leveres med feil MIME-type. Dette betyr vanligvis at en statisk filserver betjener en Vite/React-app i stedet for prosjektets utviklingsserver.',
      unreachableDescription: 'Forhåndsvisningssiden kunne ikke nås.',
      fallbackTitle: 'Forhåndsvisning',
      appFailedToBoot: 'Forhåndsvisningsappen startet ikke',
      serverNotFound: 'Server ikke funnet',
      failedToLoad: 'Forhåndsvisningen kunne ikke lastes',
      tryAgain: 'Prøv igjen',
      restarting: 'OpenAmer starter på nytt...',
      askRestart: 'Be OpenAmer starte serveren på nytt',
      lookingRestart: taskId => `OpenAmer ser etter en forhåndsvisningsserver å starte på nytt (${taskId})`,
      restartingTitle: 'Starter forhåndsvisningsserveren på nytt',
      restartingMessage: 'OpenAmer jobber i bakgrunnen. Følg med i forhåndsvisningskonsollen for fremdrift.',
      startRestartFailed: message => `Kunne ikke starte omstart av serveren: ${message}`,
      restartFailed: 'Omstart av serveren mislyktes',
      hideConsole: 'Skjul forhåndsvisningskonsollen',
      showConsole: 'Vis forhåndsvisningskonsollen',
      hideDevTools: 'Skjul DevTools for forhåndsvisningen',
      openDevTools: 'Åpne DevTools for forhåndsvisningen',
      finishedRestarting: message =>
        `OpenAmer er ferdig med å starte forhåndsvisningsserveren på nytt${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Omstart av serveren mislyktes: ${message}`,
      unknownError: 'ukjent feil',
      restartedTitle: 'Forhåndsvisningsserveren er startet på nytt',
      reloadingNow: 'Laster forhåndsvisningen på nytt nå.',
      restartFailedTitle: 'Omstart av forhåndsvisningen mislyktes',
      restartFailedMessage: 'OpenAmer kunne ikke starte serveren på nytt.',
      stillWorking:
        'OpenAmer jobber fortsatt, men ingen omstartresultat har kommet ennå. Serverkommandoen kjører kanskje i forgrunnen.',
      workspaceReloading: 'Arbeidsområdet er endret, laster forhåndsvisningen på nytt',
      fileChanged: url => `Filen er endret, laster forhåndsvisningen på nytt: ${url}`,
      filesChanged: (count, url) => `${count} filendringer, laster forhåndsvisningen på nytt: ${url}`,
      watchFailed: message => `Kunne ikke overvåke forhåndsvisningsfilen: ${message}`,
      loadFailedConsole: (code, message) => `Lasting mislyktes${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Åpne ${url}`
    },
    tab: 'Forhåndsvisning',
    closeTab: label => `Lukk ${label}`,
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høyre',
    closeAll: 'Lukk alle',
    closePane: 'Lukk forhåndsvisningspanelet',
    loading: 'Laster forhåndsvisning',
    unavailable: 'Forhåndsvisning utilgjengelig',
    opening: 'Åpner...',
    hide: 'Skjul',
    openPreview: 'Åpne forhåndsvisning',
    openInBrowser: 'Åpne i nettleser',
    linkHint: '⌘/Ctrl-klikk for forhåndsvisningspanelet',
    sourceLineTitle: 'Klikk for å velge · shift-klikk for å utvide · dra til skrivefeltet',
    source: 'KILDE',
    renderedPreview: 'FORHÅNDSVISNING',
    diff: 'FORSKJELL',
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
    diskChangedTitle: 'Filen er endret på disk',
    diskChangedBody:
      'Denne filen er endret siden du åpnet den. Overskrive den med din versjon, eller forkaste endringene og laste på nytt?',
    overwrite: 'Overskriv',
    discardReload: 'Forkast og last på nytt',
    console: {
      deselect: 'Fjern valg av oppføring',
      select: 'Velg oppføring',
      copyFailed: 'Kunne ikke kopiere konsollutdata',
      copyEntry: 'Kopier denne oppføringen',
      sendEntry: 'Send denne oppføringen til chatten',
      messages: count => `${count} konsollmeldinger`,
      resize: 'Endre størrelsen på forhåndsvisningskonsollen',
      title: 'Forhåndsvisningskonsoll',
      selected: count => `${count} valgt`,
      sendToChat: 'Send til chatten',
      copySelected: 'Kopier utvalget til utklippstavlen',
      copyAll: 'Kopier alt til utklippstavlen',
      copy: 'Kopier',
      clear: 'Tøm',
      empty: 'Ingen konsollmeldinger ennå.',
      promptHeader: 'Forhåndsvisningskonsoll:',
      sentTitle: 'Sendt til chatten',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} lagt til i skrivefeltet`
    }
  },
  zones: {
    showHeader: 'Vis topptekst',
    hideHeader: 'Skjul topptekst',
    minimize: 'Minimer',
    restore: 'Gjenopprett',
    closeRunningTitle: 'Lukk kjørende fane?',
    closeRunningBody:
      'Denne chatten jobber fortsatt (eller venter på inputen din). Hvis du lukker fanen, skjules den — økten beholder fremdriften og kan åpnes på nytt fra sidepanelet.',
    closeRunningConfirm: 'Lukk fane',
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høyre',
    closeAll: 'Lukk alle',
    newSessionTab: 'Ny sesjonsfane',
    dirUp: 'opp',
    dirDown: 'ned',
    dirLeft: 'venstre',
    dirRight: 'høyre',
    pluginDisabledBody: 'Aktiver den på nytt i Innstillinger → Plugins for å få ruten tilbake.',
    editTitle: 'Oppsett',
    editHint: 'Velg et oppsett, eller dra ruter mellom soner. Høyreklikk på en sone for å dele den.',
    reset: 'Tilbakestill',
    templates: 'Maler',
    custom: 'Egendefinert',
    newGridLayout: 'Nytt rutenettoppsett',
    saveCurrentAs: 'Lagre gjeldende arrangement som en mal',
    nameLayoutPlaceholder: 'Navn på dette oppsettet…',
    zoneEditorTitle: 'Soneeditor',
    editorHintPre: 'klikk for å dele ·',
    editorHintPost: 'snu linjen · dra på tvers av soner for å slå sammen · dra felleskanter for å endre størrelse',
    templateColumns: 'Kolonner',
    templateRows: 'Rader',
    templateGrid: 'Rutenett',
    templatePriority: 'Prioritet',
    saveApply: 'Lagre og bruk',
    notExpressible: 'dette arrangementet låses sammen (pinnhjul) — kan ikke uttrykkes som nestede delinger ennå',
    split: dir => `Del ${dir}`,
    move: dir => `Flytt ${dir}`,
    pluginDisabled: pluginId => `Utvidelsen «${pluginId}» er deaktivert`,
    missingPane: paneId => `mangler panel: ${paneId}`,
    deletePreset: name => `Slett ${name}`,
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Slå sammen ${count} soner`,
    customZoneName: count => `Egendefinert ${count}-sone`,
    layoutNamePlaceholder: fallback => `Navn på oppsettet (${fallback})`,
    zoneCount: count => `${count} soner`
  },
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
    collapse: 'Skjul',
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
    expand: 'Vis',
    failed: 'Mislyktes',
    formatJson: 'Formater JSON',
    free: 'Gratis',
    loading: 'Laster…',
    notSet: 'Ikke angitt',
    refresh: 'Oppdater',
    remove: 'Fjern',
    replace: 'Erstatt',
    retry: 'Prøv igjen',
    run: 'Kjør',
    send: 'Send',
    set: 'Angi',
    skip: 'Hopp over',
    update: 'Oppdater',
    tryHint: term => `Prøv «${term}»`,
    on: 'På',
    off: 'Av'
  },
  fileMenu: {
    revealFinder: 'Vis i Finder',
    revealExplorer: 'Vis i Filutforsker',
    revealFileManager: 'Åpne mappen som inneholder filen',
    revealInSidebar: 'Vis i filtreet',
    copyPath: 'Kopier sti',
    copyRelativePath: 'Kopier relativ sti',
    rename: 'Gi nytt navn…',
    delete: 'Slett',
    renameTitle: 'Gi nytt navn',
    renameLabel: 'Nytt navn',
    deleteTitle: name => `Slette ${name}?`,
    deleteBody: 'Den flyttes til papirkurven — du kan gjenopprette den derfra.',
    pathCopied: 'Stien er kopiert'
  },
  boot: {
    ready: 'OpenAmer Desktop er klar',
    desktopBootFailedWithMessage: message => `Oppstart av skrivebordet mislyktes: ${message}`,
    steps: {
      connectingGateway: 'Kobler til direkte skrivebordsgateway',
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
      gatewayConnectionLost: 'Mistet tilkoblingen til gatewayen',
      gatewaySignInRequired: 'Innlogging i gatewayen kreves',
      ipcBridgeUnavailable: 'Skrivebordets IPC-bro er utilgjengelig.'
    },
    failure: {
      title: 'OpenAmer kunne ikke starte',
      description:
        'Bakgrunnsgatewayen startet ikke. Prøv ett av gjenopprettingstrinnene nedenfor. Ingenting her sletter chattene eller innstillingene dine.',
      remoteTitle: 'Innlogging i ekstern gateway kreves',
      remoteDescription:
        'Økten for den eksterne gatewayen er utløpt. Logg inn på nytt for å koble til. Ingenting her sletter chattene eller innstillingene dine.',
      retry: 'Prøv igjen',
      repairInstall: 'Reparer installasjonen',
      useLocalGateway: 'Bruk lokal gateway',
      gatewaySettings: 'Gateway-innstillinger',
      back: 'Tilbake',
      openLogs: 'Åpne logger',
      repairHint: 'Reparasjon kjører installasjonsprogrammet på nytt og kan ta noen minutter på en ny maskin.',
      remoteSignInHint: signInLabel =>
        `Logger ut av den lagrede eksterne nettleserøkten og åpner deretter ${signInLabel}. Bruk lokal gateway for å bytte til den innebygde backend-en i stedet.`,
      signOutAndSignIn: 'Logg ut og inn',
      remoteFailureHint:
        'Sjekk gateway-URL-en og innloggingen under Gateway-innstillinger, eller bytt til den lokale gatewayen.',
      hideRecentLogs: 'Skjul nylige logger',
      showRecentLogs: 'Vis nylige logger',
      signedInTitle: 'Innlogget',
      signedInMessage: 'Kobler til den eksterne gatewayen på nytt…',
      signInIncompleteTitle: 'Innloggingen ble ikke fullført',
      signInIncompleteMessage: 'Innloggingsvinduet ble lukket før autentiseringen var ferdig.',
      signInFailed: 'Innlogging mislyktes',
      signInToRemoteGateway: 'Logg inn i ekstern gateway',
      signInWithProvider: provider => `Logg inn med ${provider}`,
      identityProvider: 'din identitetsleverandør'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programvarerendring er aktiv — ekstern skjerm oppdaget (${reason}). GPU-akselerasjon er deaktivert for å unngå flimring.`
  },
  language: {
    label: 'Språk',
    description: 'Velg språk for skrivebordsgrensesnittet.',
    saving: 'Lagrer språk…',
    saveError: 'Oppdatering av språk mislyktes',
    switchTo: 'Bytt språk',
    searchPlaceholder: 'Søk språk…',
    noResults: 'Ingen språk funnet'
  },
  starmap: {
    title: 'Minnekart',
    subtitle: (nodes, clusters) => `${nodes} ferdigheter i ${clusters} kategorier`,
    close: 'Lukk minnekartet',
    refresh: 'Oppdater',
    memory: 'Minne',
    filterAll: 'Alle',
    filterUsed: 'Brukt',
    filterLearned: 'Lært',
    viewGraph: 'Graf',
    loadFailed: 'Kunne ikke laste minnekartet',
    loading: 'Laster…',
    emptyTitle: 'Ingenting lært ennå',
    emptyDesc: 'Når OpenAmer bygger ferdigheter og minner for arbeidet ditt, vises de her.',
    share: 'Del kart',
    shareHint:
      'Kopier koden for å dele dette kartet, eller lim inn en for å laste det. Den inneholder bare oppsettet, ikke minnet eller ferdighetsteksten din.',
    shareTitle: 'Importer / eksporter kart',
    sharePlaceholder: 'Lim inn en kartkode…',
    copy: 'Kopier kartkode',
    copied: 'Kopiert!',
    importMap: 'Importer et kart',
    importBtn: 'Last',
    importEmpty: 'Lim inn en kartkode for å laste den.',
    importSuccess: nodes => `Lastet et kart med ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importert kart',
    resetToMine: 'Tilbake til mitt kart'
  },
  agents: {
    close: 'Lukk agenter',
    title: 'Forgreningsstre',
    subtitle: 'Live underagent-aktivitet for gjeldende runde.',
    emptyTitle: 'Ingen aktive underagenter',
    emptyDesc: 'Når en runde delegerer arbeid, strømmer barnagentene fremdriften hit.',
    running: 'Kjører',
    failed: 'Mislyktes',
    done: 'Ferdig',
    streaming: 'Strømmer',
    files: 'Filer',
    moreFiles: count => `+${count} flere filer`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbeidere`,
    workersActive: count => `${count} aktive`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktive`,
    failedCount: count => `${count} mislyktes`,
    toolsCount: count => `${count} verktøy`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `oppdatert ${age}`,
    ageNow: 'nå',
    ageSeconds: seconds => `for ${seconds}s siden`,
    ageMinutes: minutes => `for ${minutes}m siden`,
    ageHours: hours => `for ${hours}t siden`,
    ageDays: days => `for ${days}d siden`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} token`
  },
  webhooks: {
    search: 'Søk i webhooks...',
    loading: 'Laster webhooks...',
    loadFailed: 'Webhooks kunne ikke lastes',
    subscriptions: (count: number) => `Abonnementer (${count})`,
    hint: 'Endringer i abonnementer lastes på nytt mens mottakeren kjører. Deaktiverte abonnementer avviser innkommende hendelser.',
    empty: 'Ingen webhook-abonnementer ennå.',
    disabledTitle: 'Webhook-mottakeren er deaktivert',
    disabledBody:
      'Webhooks er sin egen gateway-plattform. Aktiver dem her for å ta imot innkommende HTTP-hendelser; chatkanaler trengs bare når et abonnement leverer til Telegram, Discord, Slack eller en annen kanal.',
    enable: 'Aktiver webhooks',
    enabling: 'Aktiverer...',
    enabled: (name: string) => `Aktivert: «${name}»`,
    disabled: (name: string) => `Deaktivert: «${name}»`,
    enableRow: 'Aktiver',
    disableRow: 'Deaktiver',
    delete: 'Slett',
    deleting: 'Sletter...',
    deleted: 'Webhook slettet',
    deleteTitle: 'Slett webhook',
    deleteDescPrefix: 'Dette fjerner permanent ',
    deleteDescSuffix: '. Dette kan ikke angres.',
    deleteFailed: (name: string) => `Kunne ikke slette «${name}»`,
    toggleFailed: (name: string) => `Kunne ikke oppdatere «${name}»`,
    newSubscription: 'Nytt abonnement',
    restarting: 'Gatewayen starter på nytt...',
    restartNeeded: 'Webhooks er aktivert, men gatewayen må fortsatt startes på nytt før mottakeren kan komme opp.',
    restartGateway: 'Start gatewayen på nytt',
    restartingGateway: 'Starter på nytt...',
    restartFailed: (detail: string) => `Omstart av gatewayen mislyktes${detail}`,
    enabledRestarting: 'Webhooks aktivert; gatewayen starter på nytt...',
    all: '(alle)',
    deliverOnly: 'bare levering',
    createdTitle: 'Abonnement opprettet',
    createdSecretHint: 'Kopier hemmeligheten nå — den vises bare én gang.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Hemmelighet (vises én gang)',
    done: 'Ferdig',
    fieldName: 'Navn',
    fieldNamePlaceholder: 'f.eks. github-push',
    fieldDescription: 'Beskrivelse',
    fieldDescriptionPlaceholder: 'Hva denne webhooken gjør (valgfritt)',
    fieldEvents: 'Hendelser',
    fieldEventsPlaceholder: 'kommaseparert, la stå tom for alle',
    fieldSkills: 'Ferdigheter',
    fieldSkillsPlaceholder: 'kommaseparerte ferdighetsnavn (valgfritt)',
    fieldDeliver: 'Lever til',
    fieldDeliverOnly: 'Lever bare nyttelasten',
    fieldPrompt: 'Instruks',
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
  cron: {
    close: 'Lukk cron',
    title: 'Planlagte jobber',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Søk cron-jobber...',
    loading: 'Laster cron-jobber...',
    states: {
      enabled: 'aktivert',
      scheduled: 'planlagt',
      running: 'kjører',
      paused: 'pauset',
      disabled: 'deaktivert',
      error: 'feil',
      completed: 'fullført'
    },
    deliveryLabels: {
      local: 'Dette skrivebordet',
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
      custom: 'Egendefinert'
    },
    scheduleHints: {
      daily: 'Hver dag kl. 09:00',
      weekdays: 'Mandag til fredag kl. 09:00',
      weekly: 'Hver mandag kl. 09:00',
      monthly: 'Den første dagen i hver måned kl. 09:00',
      hourly: 'Ved starten av hver time',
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
    weekdaysAt: time => `På ukedager kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Hver ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Månedlig den ${dayOfMonth}. kl. ${time}`,
    topOfHour: 'Ved starten av hver time',
    everyHourAt: minute => `Hver time kl. :${minute}`,
    newCron: 'Ny cron',
    emptyDescNew:
      'Planlegg en instruks som kjøres etter et cron-uttrykk. OpenAmer kjører den og leverer resultatene til destinasjonen du velger.',
    emptyDescSearch: 'Prøv et bredere søk.',
    emptyTitleNew: 'Ingen planlagte jobber ennå',
    emptyTitleSearch: 'Ingen treff',
    last: 'Siste:',
    next: 'Neste:',
    noRuns: 'Ingen kjøringer ennå',
    manage: 'Administrer',
    showRuns: 'Vis kjøringer',
    hideRuns: 'Skjul kjøringer',
    runHistory: 'Kjøringshistorikk',
    actionsFor: title => `Handlinger for ${title}`,
    actionsTitle: 'Cron-jobbshandlinger',
    resume: 'Fortsett cron',
    pause: 'Stans cron',
    resumeTitle: 'Fortsett',
    pauseTitle: 'Stans',
    triggerNow: 'Utløs nå',
    edit: 'Rediger cron',
    deleteTitle: 'Slette cron-jobben?',
    deleteDescPrefix: 'Dette fjerner ',
    deleteDescSuffix: ' permanent. Den slutter å kjøre umiddelbart.',
    deleting: 'Sletter...',
    resumed: 'Cron fortsatt',
    paused: 'Cron pauset',
    triggered: 'Cron utløst',
    deleted: 'Cron slettet',
    created: 'Cron opprettet',
    updated: 'Cron oppdatert',
    failedLoad: 'Cron-jobbene kunne ikke lastes',
    failedUpdate: 'Kunne ikke oppdatere cron-jobben',
    failedTrigger: 'Kunne ikke utløse cron-jobben',
    failedDelete: 'Kunne ikke slette cron-jobben',
    failedSave: 'Kunne ikke lagre cron-jobben',
    editTitle: 'Rediger cron-jobb',
    createTitle: 'Ny cron-jobb',
    editDesc: 'Oppdater tidsplanen, instruksen eller leveringsmålet. Endringer gjelder ved neste kjøring.',
    createDesc:
      'Planlegg en instruks som kjøres automatisk. Bruk cron-syntaks eller en naturlig frase som «hvert 15. minutt».',
    nameLabel: 'Navn',
    namePlaceholder: 'Morgenbriefing',
    promptLabel: 'Instruks',
    promptPlaceholder: 'Oppsummer de uleste Slack-trådene mine og send meg de 5 viktigste på e-post...',
    frequencyLabel: 'Frekvens',
    deliverLabel: 'Lever til',
    deliverNeedsHomeChannel: 'angi en hjemmekanal først',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global modell)',
    customScheduleLabel: 'Egendefinert tidsplan',
    customPlaceholder: '0 9 * * * eller ukedager kl. 09',
    customHint: 'Cron-uttrykk, eller fraser som «hver time» eller «ukedager kl. 09».',
    optional: 'Valgfritt',
    promptRequired: 'Instruks er påkrevd.',
    promptScheduleRequired: 'Instruks og tidsplan er påkrevd.',
    scheduleRequired: 'Tidsplan er påkrevd.',
    scriptOnlyEditHint: 'Jobb med bare skript (ingen AI-instruks). Jobb-id:',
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
      subtitle: 'Ferdige automatiseringer',
      dialogDesc: 'Fyll inn detaljene og planlegg den.',
      scheduleIt: 'Planlegg den',
      scheduling: 'Planlegger...',
      scheduled: 'Mal planlagt',
      loading: 'Laster maler...',
      failedLoad: 'Malene kunne ikke lastes',
      emptyTitle: 'Ingen maler tilgjengelig',
      emptyDesc: 'Ingen automatiseringsmaler er tilgjengelige på denne backend-en.'
    },
    runOk: 'OK',
    runFailed: 'Feilet'
  },
  artifacts: {
    search: 'Søk artefakter...',
    refresh: 'Oppdater artefakter',
    refreshing: 'Oppdaterer artefakter',
    indexing: 'Indekserer nylige øktartefakter',
    tabAll: 'Alle',
    tabImages: 'Bilder',
    tabFiles: 'Filer',
    tabLinks: 'Lenker',
    noArtifactsTitle: 'Ingen artefakter funnet',
    noArtifactsDesc: 'Genererte bilder og filutdata vises her når øktene produserer dem.',
    failedLoad: 'Artefaktene kunne ikke lastes',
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
  statusStack: {
    agents: 'Agenter',
    background: count => `${count} i bakgrunnen`,
    subagents: count => `${count} Underagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Oppgaver ${done}/${total}`,
    running: 'Kjører',
    stop: 'Stopp',
    dismiss: 'Lukk',
    exit: code => `avslutt ${code}`,
    coding: {
      title: 'Arbeidstre',
      noBranch: 'Ingen gren',
      detached: 'løsrevet',
      clean: 'Rent',
      changed: count => `${count} endret`,
      ahead: count => `${count} foran`,
      behind: count => `${count} bak`,
      review: 'Gjennomgang',
      close: 'Lukk',
      openChanges: 'Åpne endringer',
      openFile: 'Åpne fil',
      stage: 'Legg til i indeksen',
      unstage: 'Fjern fra indeksen',
      stageAll: 'Legg alle i indeksen',
      viewAsTree: 'Vis som tre',
      viewAsList: 'Vis som liste',
      revert: 'Tilbakestill',
      revertAll: 'Tilbakestill alle',
      revertConfirm:
        'Forkaste endringene i denne filen og gjenopprette den til den committede tilstanden? Dette kan ikke angres.',
      revertAllConfirm:
        'Forkaste alle endringer og gjenopprette filene til den committede tilstanden? Dette kan ikke angres.',
      staged: 'I indeksen',
      noChanges: 'Ingen endringer',
      notRepo: 'Ikke et git-repositorium',
      noDiff: 'Ingen diff å vise',
      scopeUncommitted: 'Ikke committet',
      scopeBranch: 'Gren',
      scopeLastTurn: 'Siste runde',
      commit: 'Innsjekk',
      commitAndPush: 'Commit og push',
      commitPlaceholder: 'Melding (⌘↵ for commit)',
      generateCommitMessage: 'Generer commit-melding',
      stopGenerating: 'Stopp genereringen',
      createPr: 'Opprett PR',
      openPr: 'Åpne PR',
      ghMissing: 'Installer GitHub CLI (gh) og logg inn for å åpne PR-er',
      agentShip: 'Be OpenAmer åpne PR',
      agentShipPrompt:
        'Gå gjennom gjeldende endringer, commit dem med en tydelig conventional-commit-melding, push grenen og åpne en pull request.',
      newBranch: 'Ny gren',
      branchOffFrom: base => `Ny gren fra ${base}`,
      switchTo: branch => `Bytt til ${branch}`,
      switchFailed: branch => `Kunne ikke bytte til ${branch}`,
      worktrees: 'Arbeidstrær'
    }
  },
  updates: {
    stages: {
      idle: 'Gjør klar…',
      prepare: 'Gjør klar…',
      fetch: 'Laster ned…',
      pull: 'Nesten ferdig…',
      pydeps: 'Fullfører…',
      update: 'Oppdaterer OpenAmer…',
      rebuild: 'Bygger skrivebordsappen på nytt…',
      restart: 'Starter OpenAmer på nytt…',
      done: 'Oppdatering fullført',
      manual: 'Oppdater fra terminalen din',
      guiSkew: 'Oppdater skrivebordsappen',
      error: 'Oppdatering pauset'
    },
    checking: 'Ser etter oppdateringer…',
    checkFailedTitle: 'Kunne ikke se etter oppdateringer',
    tryAgain: 'Prøv igjen',
    notAvailableTitle: 'Oppdatering ikke tilgjengelig',
    unsupportedMessage: 'Denne versjonen av OpenAmer kan ikke oppdatere seg selv innefra appen.',
    connectionRetry: 'Sjekk tilkoblingen og prøv igjen.',
    latestBody: 'Du kjører den nyeste versjonen.',
    latestBodyBackend: 'Backend-en kjører den nyeste versjonen.',
    allSetTitle: 'Alt er klart',
    availableTitle: 'Ny oppdatering tilgjengelig',
    availableBody: 'En ny versjon av OpenAmer er klar til installasjon.',
    availableTitleBackend: 'Backendoppdatering tilgjengelig',
    availableBodyBackend: 'En nyere versjon av den tilkoblede OpenAmer-backend-en er klar til installasjon.',
    availableBodyNoChangelog:
      'En nyere versjon er klar. Versjonsnotater er ikke tilgjengelige for denne installasjonstypen.',
    updateNow: 'Oppdater nå',
    maybeLater: 'Kanskje senere',
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} ekstra inkludert.`,
    manualTitle: 'Oppdater fra terminalen din',
    manualBody:
      'Du installerte OpenAmer fra kommandolinjen, så oppdateringer kjøres der også. Lim inn dette i terminalen din:',
    manualPickedUp: 'OpenAmer tar i bruk den nye versjonen neste gang du starter den.',
    guiSkewTitle: 'Oppdater skrivebordsappen',
    guiSkewBody:
      'Backend-en ble oppdatert, men denne skrivebordsapppakken ble ikke endret. Oppdater eller installer OpenAmer skrivebordsapp på nytt (din AppImage / .deb / .rpm) for å matche.',
    copy: 'Kopier',
    copied: 'Kopiert',
    done: 'Ferdig',
    applyingBody:
      'OpenAmer-oppdatereren tar over i sitt eget vindu og åpner OpenAmer automatisk når den er ferdig. Ikke åpne OpenAmer selv mens den oppdateres.',
    applyingBodyBackend:
      'Den eksterne backend-en bruker oppdateringen og starter på nytt. OpenAmer kobler til automatisk når den er tilbake.',
    applyingClose: 'Dette vinduet lukkes mens oppdateringen kjører, og deretter åpnes OpenAmer av seg selv.',
    errorTitle: 'Oppdateringen ble ikke fullført',
    errorBody: 'Ingen fare — ingenting gikk tapt. Du kan prøve igjen nå.',
    notNow: 'Ikke nå',
    applyStatus: {
      preparing: 'Oppdaterer backend…',
      pulling: 'Backend oppdateres…',
      restarting: 'Backend starter på nytt for å laste oppdateringen…',
      notAvailable: 'Oppdatering er ikke tilgjengelig for denne backend-en.',
      failed: 'Oppdatering av backend mislyktes.',
      noReturn: 'Backend-en kom ikke tilbake. Oppdateringen er kanskje ikke fullført — sjekk backend-verten.'
    },
    appErrors: {
      updateLocked:
        'Oppdatering avbrutt: et annet OpenAmer-vindu eller en terminal som kjører openamer holder denne installasjonen åpen. Lukk det og prøv igjen.',
      updateFailed: 'Oppdateringen ble ikke fullført. Ingen fare — ingenting gikk tapt. Du kan prøve igjen nå.'
    }
  },
  modelPicker: {
    title: 'Bytt modell',
    current: 'gjeldende:',
    unknown: '(ukjent)',
    search: 'Filtrer leverandører og modeller...',
    noModels: 'Ingen modeller funnet.',
    addProvider: 'Legg til leverandør',
    loadFailed: 'Kunne ikke laste modellene',
    noAuthenticatedProviders: 'Ingen autentiserte leverandører.',
    pro: 'Proff',
    proNeedsSubscription: 'Pro-modeller krever et betalt OpenAmer-abonnement.',
    free: 'Gratis',
    freeTier: 'Gratisnivå',
    priceTitle: 'Inn-/utpris per million tokens',
    wasPrice: 'var'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Søk modeller',
    noAuthenticatedProviders: 'Ingen autentiserte leverandører.',
    addProvider: 'Legg til leverandør…'
  },
  shell: {
    windowControls: 'Vinduskontroller',
    paneControls: 'Panelkontroller',
    appControls: 'Appkontroller',
    modelMenu: {
      search: 'Søk modeller',
      noModels: 'Ingen modeller funnet',
      editModels: 'Rediger modeller…',
      refreshModels: 'Oppdater modeller',
      fast: 'Rask'
    },
    modelOptions: {
      noOptions: 'Ingen valg for denne modellen',
      options: 'Valg',
      thinking: 'Tenking',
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
      gateway: 'Inngangsport',
      connected: 'Tilkoblet',
      connecting: 'Kobler til',
      offline: 'Frakoblet',
      inferenceReady: 'Inferens klar',
      inferenceNotReady: 'Inferens ikke klar',
      checkingInference: 'Sjekker inferens',
      disconnected: 'Tilkobling brutt',
      openSystem: 'Åpne systempanelet',
      connection: label => `Tilkobling: ${label}`,
      recentActivity: 'Nylig aktivitet',
      viewAllLogs: 'Se alle logger →',
      messagingPlatforms: 'Meldingsplattformer'
    },
    approvalMode: {
      title: 'Godkjenningsmodus',
      ariaLabel: mode => `Godkjenningsmodus: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Spør før handlinger som krever godkjenning',
      smart: 'Smart',
      smartDescription: 'Vurder handlinger automatisk og spør når det trengs',
      off: 'Av',
      offDescription: 'Kjør uten godkjenningsspørsmål'
    },
    statusbar: {
      unknown: 'ukjent',
      restart: 'start på nytt',
      update: 'oppdater',
      updateInProgress: 'Oppdatering pågår',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} bak ${branch}`,
      desktopVersion: version => `OpenAmer Skrivebord v${version}`,
      backendVersion: version => `Bakende v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ekstern: ${host}`,
      connectionCloud: host => `Sky: ${host}`,
      connectionCloudTooltip: host => `Koblet til OpenAmer Cloud på ${host} · klikk for å administrere`,
      connectionSshTooltip: host => `Koblet over SSH til ${host} · klikk for å administrere`,
      connectionRemoteTooltip: host => `Koblet til ekstern backend ${host} · klikk for å administrere`,
      backendLabel: version => `bakende v${version}`,
      commit: sha => `revisjon ${sha}`,
      branch: branch => `gren ${branch}`,
      closeCommandCenter: 'Lukk kommandosenteret',
      openCommandCenter: 'Åpne kommandosenteret',
      showTerminal: 'Vis terminal',
      hideTerminal: 'Skjul terminal',
      gateway: 'Nettport',
      gatewayReady: 'klar',
      gatewayNeedsSetup: 'krever oppsett',
      gatewayChecking: 'sjekker',
      gatewayConnecting: 'kobler til',
      gatewayOffline: 'frakoblet',
      gatewayRestarting: 'starter på nytt…',
      gatewayTitle: 'Status for OpenAmer-inferensgatewayen',
      agents: 'Agenter',
      closeAgents: 'Lukk agenter',
      openAgents: 'Åpne agenter',
      subagents: count => `${count} underagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} mislyktes`,
      running: count => `${count} kjører`,
      cron: 'Planlegger',
      openCron: 'Åpne cron-jobber',
      webhooks: 'Nettkroker',
      openWebhooks: 'Åpne webhooks',
      starmap: 'Minnekart',
      openStarmap: 'Åpne minnekartet',
      turnRunning: 'Kjører',
      currentTurnElapsed: 'Tid brukt i gjeldende runde',
      contextUsage: 'Kontekstbruk',
      contextUsagePanel: {
        categories: {
          conversation: 'Samtale',
          mcp: 'MCP',
          memory: 'Minne',
          rules: 'Regler',
          skills: 'Ferdigheter',
          subagent_definitions: 'Underagentdefinisjoner',
          system_prompt: 'Systeminstruks',
          tool_definitions: 'Verktøydefinisjoner'
        },
        empty: 'Ingen kontekstdata ennå',
        loading: 'Laster fordeling…',
        percentFull: percent => `${percent}% full`,
        title: 'Kontekstbruk',
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: 'Åpne fordeling av kontekstbruk',
      session: 'Økt',
      runtimeSessionElapsed: 'Øktens kjøretid',
      yoloOn: 'YOLO på — godkjenner farlige kommandoer automatisk. Klikk for å slå av. Shift+klikk bytter globalt.',
      yoloOff: 'YOLO av — klikk for å godkjenne farlige kommandoer automatisk. Shift+klikk bytter globalt.',
      modelNone: 'ingen',
      noModel: 'ingen modell',
      switchModel: 'Bytt modell',
      openModelPicker: 'Åpne modellvelgeren',
      modelPinned: 'festet av deg; nye chatter bruker denne i stedet for standarden i Innstillinger',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Høyre sidelinje',
    panelsAria: 'Paneler i høyre sidelinje',
    files: 'Filsystem',
    terminal: 'Terminal',
    noFolderSelected: 'Ingen mappe valgt',
    changeCwdTitle: 'Endre arbeidsmappe',
    remotePickerTitle: 'Velg ekstern mappe',
    remotePickerDescription: 'Bla gjennom mapper på den tilkoblede backend-en.',
    remotePickerSelect: 'Velg mappe',
    folderTip: cwd => `${cwd} — klikk for å bytte mappe`,
    openFolder: 'Åpne mappe',
    refreshTree: 'Oppdater treet',
    collapseAll: 'Skjul alle mapper',
    previewUnavailable: 'Forhåndsvisning utilgjengelig',
    couldNotPreview: path => `Kunne ikke forhåndsvise ${path}`,
    noProjectTitle: 'Ingen prosjekt',
    noProjectBody: 'Åpne et prosjekt for å bla i filene og se endringene.',
    noProjectOpen: 'Ingen prosjekt åpnet',
    noDiffs: 'Ingen differ',
    unreadableTitle: 'Uløselig',
    unreadableBody: error => `Kunne ikke lese denne mappen (${error}).`,
    emptyTitle: 'Tom',
    emptyBody: 'Denne mappen er tom.',
    treeErrorTitle: 'Trefeil',
    treeErrorBody: 'Filtreet fikk en feil under visning av denne mappen.',
    tryAgain: 'Prøv igjen',
    loadingTree: 'Laster filtre',
    loadingFiles: 'Laster filer',
    terminalHide: 'Skjul terminal',
    terminalsAria: 'Terminaler',
    terminalNew: 'Ny terminal',
    terminalCloseOthers: 'Lukk andre',
    terminalCloseAll: 'Lukk alle',
    addToChat: 'Legg til i chatten'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gatewayen er ikke tilkoblet',
    sudoSendFailed: 'Kunne ikke sende sudo-passordet',
    secretSendFailed: 'Kunne ikke sende hemmeligheten',
    sudoTitle: 'Administratorpassord',
    sudoDesc:
      'OpenAmer trenger sudo-passordet ditt for å kjøre en privilegert kommando. Det sendes bare til din lokale agent.',
    sudoPlaceholder: 'sudo-passord',
    secretTitle: 'Hemmelighet kreves',
    secretDesc: 'OpenAmer trenger en påloggingsdetalj for å fortsette.',
    secretPlaceholder: 'hemmelig verdi'
  },
  desktop: {
    audioReadFailed: 'Kunne ikke lese innspilt lyd',
    sessionUnavailable: 'Økten er utilgjengelig',
    createSessionFailed: 'Kunne ikke opprette en ny økt',
    promptFailed: 'Instruksen mislyktes',
    providerCredentialRequired: 'Legg til en leverandørpåloggingsdetalj før du sender din første melding.',
    emptySlashCommand: 'tom skråstrekkommando',
    desktopCommands: 'Skrivebordskommandoer',
    skillCommandsAvailable: count => `${count} ferdighetskommandoer tilgjengelig.`,
    warningLine: message => `advarsel: ${message}`,
    yoloArmed: 'YOLO aktivert for denne chatten',
    yoloOff: 'YOLO av',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} for denne økten`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kunne ikke endre YOLO',
    profileStatus: current =>
      `Profil: ${current}. Bruk /profile <name> eller «Ny økt»-velgeren for å starte en chat i en annen profil.`,
    unknownProfile: 'Ukjent profil',
    noProfileNamed: (target, available) => `Ingen profil med navnet «${target}». Tilgjengelige: ${available}`,
    newChatsProfile: name => `Nye chatter bruker profilen ${name}.`,
    setProfileFailed: 'Kunne ikke angi profilen',
    sttDisabled: 'Tale-til-tekst er deaktivert i innstillingene.',
    stopFailed: 'Stopp mislyktes',
    regenerateFailed: 'Regenerering mislyktes',
    editFailed: 'Redigering mislyktes',
    resumeFailed: 'Gjenopptaking mislyktes',
    resumeStrandedTitle: 'Kunne ikke laste denne økten',
    resumeStrandedBody:
      'Tilkoblingen til denne økten mislyktes og automatiske forsøk ga opp. Sjekk at gatewayen kjører, og prøv igjen.',
    resumeRetry: 'Prøv igjen',
    nothingToBranch: 'Ingenting å forgrene',
    branchNeedsChat: 'Start eller gjenoppta en chat før du forgrener.',
    sessionBusy: 'Økten er opptatt',
    branchStopCurrent: 'Stopp gjeldende runde før du forgrener denne chatten.',
    branchNoText: 'Denne meldingen har ingen tekst å forgrene fra.',
    branchTitle: n => `Utkast: Gren #${n}`,
    branchFailed: 'Forgrening mislyktes',
    deleteFailed: 'Sletting mislyktes',
    archived: 'Arkivert',
    archiveFailed: 'Arkivering mislyktes',
    cwdChangeFailed: 'Endring av arbeidsmappe mislyktes',
    cwdStagedTitle: 'Arbeidsmappen er lagt i kø',
    cwdStagedMessage: 'Start skrivebordsbackend-en på nytt for å bruke cwd-endringene i denne aktive økten.',
    modelSwitchFailed: 'Modellbytte mislyktes',
    sessionExported: 'Økten er eksportert',
    sessionExportFailed: 'Kunne ikke eksportere økten',
    imageSaved: 'Bildet er lagret',
    downloadStarted: 'Nedlasting startet',
    restartToUseSaveImage: 'Start OpenAmer Desktop på nytt for å bruke Lagre bilde.',
    restartToSaveImages: 'Start OpenAmer Desktop på nytt for å lagre bilder',
    imageDownloadFailed: 'Nedlasting av bilde mislyktes',
    openImage: 'Åpne bilde',
    downloadImage: 'Last ned bilde',
    savingImage: 'Lagrer bilde',
    imagePreviewFailed: 'Forhåndsvisning av bilde mislyktes',
    imageAttach: 'Legg ved bilde',
    imageWriteFailed: 'Kunne ikke skrive bildet til disk.',
    imageAttachFailed: 'Kunne ikke legge ved bildet',
    attachImages: 'Legg ved bilder',
    clipboard: 'Utklippstavle',
    noClipboardImage: 'Fant ingen bilde i utklippstavlen',
    clipboardPasteFailed: 'Innliming fra utklippstavlen mislyktes',
    dropFiles: 'Slipp filer',
    handoff: {
      pickPlatform: 'Velg en destinasjon',
      success: platform => `Overlevert til ${platform}. Du kan fortsette her når som helst.`,
      systemNote: platform => `↻ Overlevert til ${platform} — du kan fortsette her når som helst.`,
      failed: error => `Overlevering mislyktes: ${error}`,
      timedOut: 'Tidsavbrudd mens jeg ventet på gatewayen. Kjører `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Noe gikk galt',
    boundaryTitle: 'Noe gikk i stykker i grensesnittet',
    boundaryDesc: 'Visningen traff en uventet feil. Chattene og innstillingene dine er trygge.',
    reloadWindow: 'Last vinduet på nytt',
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
      title: 'Sidelinje',
      description: 'Viser den mobile sidelinjen.',
      toggle: 'Vis/skjul sidelinjen'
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
          'beskriv oppgaven. jeg patcher, tester og purrer over PR-en din. vær forsiktig – jeg nipper på ubrukte imports!',
          'gi meg et mål, så jager jeg det gjennom kodebasen. leser, redigerer, kjører – alt med en vrien hale.',
          'lim inn en feil eller en plan. jeg debugger som jeg jakter: stille, grundig, med av og til en zoomie.',
          'si ordet, så leser jeg filene dine, kjører testene og krøller meg inn i grenen din med en ryddig commit.'
        ]
      },
      concise: {
        headlines: ['Klar.', 'Venter på input', 'Gå.', 'Venter', 'Ditt trekk'],
        bodies: [
          'Beskriv oppgaven. Jeg gjør det.',
          'Lim inn kode, feil eller et mål. Korte svar, raske redigeringer.',
          'Spør. Jeg leser filer, kjører tester, leverer patcher. Ingen fyll.',
          'En linje er nok. Jeg utvider bare når det betyr noe.',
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
          'Gi meg et gnist – en funksjon, en refaktor, en vill prototype – og jeg gjør det om til kode du kan kjøre.',
          'Beskriv det som ikke finnes ennå. Jeg trekker tester, filer og API-er inn i et fungerende utkast.',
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
          'Jeg kan redigere filer, kjøre kommandoer, søke på nettet og hjelpe deg med vriene bugger. Bare beskriv oppgaven.',
          'Del en repo-sti eller et spørsmål for å starte. Jeg holder svarene klare og lenker tilbake til filene jeg endrer.'
        ]
      },
      hype: {
        headlines: [
          'LA OSS KJØRE! KLAR FOR SHIP!',
          'OPENAMER PÅ NETT. LFG.',
          'Ny sesjon, uendelige W-er',
          'HELT FOKUSERT',
          'Klar. Så klar. For klar.'
        ],
        bodies: [
          'Lim inn den buggen, det repoet, den ville funksjonsideen - JEG ER LÅST INN. Rene differ. Grønne tester. AKKURAT NÅ.',
          'Slipp oppgaven din og se meg jobbe. Filer lest, tester kjørt, PR-er åpnet - vi taper IKKE i dag, venn.',
          'Ta med den styggeste buggen du har. Jeg skal lese, patche, teste og committe som om livet mitt avhenger av det. LA OSS KJØRE.',
          'Beskriv oppgaven. Jeg skal rase gjennom filer, knuse feilende tester og etterlate en commit som SLÅR. Go go go.',
          'Liten skrivefeil eller stor refaktorering - spiller ingen rolle. Jeg shipper ren kode i dag. Nevn oppgaven og la oss JOBBE.'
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
          'fortell meg hva du lager! jeg elsker refaktoreringer, små hjelpere og store skumle repoer like mye (>w<)',
          'slipp en feil, et mål eller en hel mappe. jeg skal rydde opp med masse kjærlighet og en ren commit-melding!',
          'én oppgave om gangen, gjort ryddig! jeg kan kjøre tester, patche filer og få repoet ditt til å føles koselig igjen <3',
          'si hei eller lim inn en stack trace! ingen oppgave er for liten, ingen repo for flokete. vi skal løsne det sammen!'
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
          'Hver bug etterlater et spor. Gi meg repoet og et spor - jeg skal følge det, patche det og lukke saken.',
          'En skrivefeil, en segfault, en helt råtten arkitektur - gi meg nøklene. Jeg kommer tilbake med rene tester.'
        ]
      },
      philosopher: {
        headlines: [
          'Å kode er å undersøke. Spør.',
          'En blinkende cursor, et åpent sinn',
          'Begynn med et enkelt spørsmål',
          'Vurder koden, tal deretter',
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
          'Ahoy! Klar for å seile i repoet',
          'OpenAmer ved roret, arrr',
          'Hva er oppgaven, kaptein?',
          'Anker opp, tastatur klart',
          'Yo ho! Venter på ordre'
        ],
        bodies: [
          'Nevn byttet ditt - en bug, en funksjon, en forbannet test - så skal jeg jakte den ned, kamerat. Differ som plyndring.',
          'Vis meg kartene (koden) så skal jeg patche skroget, fyre av kanonene (tester) og heise en ren PR.',
          'Lim inn en feil eller en plan, din skjørbuk-hund. Jeg skal navigere stack tracen og bringe tilbake skatten: grønne tester.',
          'Fortell meg hvor X markerer stedet. Jeg leser, redigerer og committer med disiplinen til et ordentlig mannskap, arrr.',
          'Kast meg en bug, en repo-sti eller en vill idé. Jeg skal plyndre dokumentasjonen og returnere med fungerende kode.'
        ]
      },
      shakespeare: {
        headlines: [
          'Be jeg, hvilken oppgave bringer du?',
          'Hør! OpenAmer står klar',
          'Hva er nytt i repoet ditt?',
          'Scenen er satt, markøren blinker',
          'Si det, og jeg skal handle'
        ],
        bodies: [
          'Fortell meg om feilen, filen eller den slitne testen din, så skal jeg bøte den med en lærds hånd og en ærlig diff.',
          'Nevn koden som plager deg. Jeg skal lese, revidere og levere en riktig så fin og ren patch.',
          'Legg fram stack-sporet eller drømmen din. Jeg skal gå gjennom filer, kjøre tester og rapportere på enkleste vers.',
          'Beskriv målet ditt, gode herre eller frue. Grenene dine skal beskjæres, og feilene dine skal forvises fra riket.',
          'Én linje om hensikten er nok. Jeg leser, redigerer, committer – og lar historikken din forbli uplettet.'
        ]
      },
      surfer: {
        headlines: [
          'Yo kompis, hva er oppgaven?',
          'Bølgene ser rene ut, klar til å kode',
          'Henger ti på prompten',
          'Gira på å hjelpe, kompis',
          'Tidevannet er inne, markøren blinker'
        ],
        bodies: [
          'Slipp en fil, en feil, en rå stacktrace – jeg rir det av. Rene diff-er, grønne tester, ingen velt.',
          'Lim inn repo-banen eller feilen som plager deg. Vi padler inn, fikser det, padler ut. Enkelt.',
          'Si meg stemningen: ny funksjon, refaktorering, hotfix. Jeg kjører tester, leverer patchen og holder det rolig, kompis.',
          'Stor feil? Liten skrivefeil? Full omskriving? Bare pek. Jeg tar meg av koden; du slapper av med fete commits.',
          'Navngi oppgaven, så er vi i gang. Jeg leser, redigerer, tester og etterlater en commit jevnere enn en morgenpatrulje.'
        ]
      },
      teacher: {
        headlines: [
          'Timen er i gang',
          'Hva skal vi lære i dag?',
          'Klar til å gå gjennom det med deg',
          'Still meg et spørsmål',
          'La oss starte med det grunnleggende'
        ],
        bodies: [
          'Spør om hvilken som helst fil, konsept eller feil. Jeg forklarer hvorfor, ikke bare løsningen, og viser et gjennomarbeidet eksempel.',
          'Lim inn kode for gjennomgang, en feil å feilsøke eller et konsept å utforske. Jeg guider deg steg for steg.',
          'Del problemet. Jeg deler det opp, forklarer hver del og gjør deg i stand til å løse det neste alene.',
          'Vi leser koden sammen, finner rotårsaken og bygger en mental modell du kan gjenbruke neste gang.',
          'Nevn temaet eller lim inn utdraget. Forvent forklaringer, diagrammer i prosa og øvingsoppgaver.'
        ]
      },
      technical: {
        headlines: [
          'Kommandoskallet er klart. Venter på inndata.',
          'Agentløkke inaktiv',
          'Klar for utsendelse',
          'Stdin åpen',
          'Verktøy initialisert'
        ],
        bodies: [
          'Oppgi repo-sti, feilet test eller stack trace. Verktøy: fs, git, exec, search, patch, http.',
          'Send en prompt for å utløse verktøykall. Støtter redigering av flere filer, testkjøringer, git-operasjoner og web-henting.',
          'Skriv inn oppgave. Jeg vil planlegge, kalle verktøy og verifisere utdata. Logger strømmes inline; diffs returneres før bruk.',
          'Godtar naturlig språk eller strukturerte kommandoer. Typisk flyt: les -> planlegg -> patch -> test -> rapporter.',
          'filsystem, terminal, git, nettleser, søk. Beskriv endringen; jeg returnerer diffs og testutdata.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klar til å hewpe!',
          'openamer-san lyttew',
          '*små tastaturlyder*',
          'la oss fikse ting togedda!',
          'ventew på kommandoen din!'
        ],
        bodies: [
          'lim inn en buggy fiwe eller et måw~ jeg skal wead, patch og test, aww med små poteavtrykk på diffen owo',
          'teww meg oppgaven, uansett hvor smoww~ jeg wovew rene commits og gentwe refaktoriseringer, nyuu~',
          'dwop feilmeldingen din hewe! jeg skal finne cuwpwiten, fikse den og weave en happy test-suite bak meg owo',
          'gi meg en wepo-sti ow en buggo så skal jeg take cawe of it uwu. gwr på dårlig kode, kind mot yu~',
          'jeg kan wun tester, edit fiwes og åpne pwease-wook PR-er. bare si da wowd, fwend uwu'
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
        'Send en feil, branch, plan eller en grov idé. Jeg skal inspisere repoet og gjøre det om til neste konkrete steg.',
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
        'Hva bør ${label} OpenAmer ta tak i?',
        'Hvor skal vi begynne?'
      ],
      bodies: [
        'Send oppgaven, filen eller den grove idéen. Jeg vil bruke din konfigurerte stemme og holde arbeidet forankret i dette repoet.',
        'Ta med konteksten eller delen du sitter fast på. Jeg vil tilpasse meg din konfigurerte personlighet.',
        'Send problemet, filen eller idéen. Jeg vil følge personligheten du har konfigurert.',
        'Slipp oppgaven her. Jeg vil holde arbeidet forankret i repoet.',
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
    keybinds: 'Hurtigtaster',
    about: 'Om OpenAmer',
    search: 'Søk',
    language: 'Språk',
    theme: 'Tema',
    themeLight: 'Lys',
    themeDark: 'Mørk',
    themeSystem: 'System'
  }
})
