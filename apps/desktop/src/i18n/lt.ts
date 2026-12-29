import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/lt'

// lt — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lt = defineLocale({
  common: {
    apply: 'Taikyti',
    back: 'Atgal',
    save: 'Įrašyti',
    saving: 'Įrašoma…',
    cancel: 'Atšaukti',
    change: 'Keisti',
    choose: 'Pasirinkti',
    clear: 'Išvalyti',
    close: 'Užverti',
    collapse: 'Suskleisti',
    confirm: 'Patvirtinti',
    connect: 'Prisijungti',
    connecting: 'Jungiamasi',
    continue: 'Tęsti',
    copied: 'Nukopijuota',
    copy: 'Kopijuoti',
    copyFailed: 'Nepavyko nukopijuoti',
    delete: 'Ištrinti',
    docs: 'Dokumentacija',
    done: 'Atlikta',
    error: 'Klaida',
    expand: 'Išskleisti',
    failed: 'Nepavyko',
    formatJson: 'Formatuoti JSON',
    free: 'Nemokama',
    loading: 'Įkeliama…',
    notSet: 'Nenustatyta',
    refresh: 'Atnaujinti',
    remove: 'Šalinti',
    replace: 'Pakeisti',
    retry: 'Bandyti dar kartą',
    run: 'Vykdyti',
    send: 'Siųsti',
    set: 'Nustatyti',
    skip: 'Praleisti',
    update: 'Atnaujinti',
    tryHint: term => `Išbandykite „${term}“`,
    on: 'Įjungta',
    off: 'Išjungta'
  },
  fileMenu: {
    revealFinder: 'Rodyti „Finder“',
    revealExplorer: 'Rodyti „File Explorer“',
    revealFileManager: 'Atverti aplanką su failu',
    revealInSidebar: 'Rodyti failų medyje',
    copyPath: 'Kopijuoti kelią',
    copyRelativePath: 'Kopijuoti santykinį kelią',
    rename: 'Pervadinti…',
    delete: 'Ištrinti',
    renameTitle: 'Pervadinti',
    renameLabel: 'Naujas pavadinimas',
    deleteTitle: name => `Ištrinti ${name}?`,
    deleteBody: 'Jis bus perkeltas į šiukšlinę — iš ten galėsite atkurti.',
    pathCopied: 'Kelias nukopijuotas'
  },
  boot: {
    ready: 'OpenAmer Desktop paruoštas',
    desktopBootFailedWithMessage: message => `Nepavyko paleisti darbalaukio: ${message}`,
    steps: {
      connectingGateway: 'Jungiamasi prie darbalaukio šliuzo',
      loadingSettings: 'Įkeliami OpenAmer nustatymai',
      loadingSessions: 'Įkeliami neseniai naudoti seansai',
      startingDesktopConnection: 'Paleidžiamas darbalaukio ryšys',
      startingOpenAmerDesktop: 'Paleidžiamas OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer foninis procesas baigė darbą.',
      backgroundExitedDuringStartup: 'OpenAmer foninis procesas baigė darbą paleisties metu.',
      backendStopped: 'Vidinė dalis sustojo',
      desktopBootFailed: 'Nepavyko paleisti darbalaukio',
      gatewayConnectionLost: 'Ryšys su šliuzu prarastas',
      gatewaySignInRequired: 'Reikia prisijungti prie šliuzo',
      ipcBridgeUnavailable: 'Darbalaukio IPC tiltas neprieinamas.'
    },
    failure: {
      title: 'OpenAmer nepavyko paleisti',
      description:
        'Foninis šliuzas nepaleido. Pabandykite vieną iš žemiau esančių atkūrimo veiksmų. Joks veiksmas čia neištrina jūsų pokalbių ar nustatymų.',
      remoteTitle: 'Reikia prisijungti prie nuotolinio šliuzo',
      remoteDescription:
        'Jūsų nuotolinio šliuzo seansas pasibaigė. Prisijunkite iš naujo, kad vėl prisijungtumėte. Joks veiksmas čia neištrina jūsų pokalbių ar nustatymų.',
      retry: 'Bandyti dar kartą',
      repairInstall: 'Sutaisyti įdiegtį',
      useLocalGateway: 'Naudoti vietinį šliuzą',
      gatewaySettings: 'Šliuzo nustatymai',
      back: 'Atgal',
      openLogs: 'Atverti žurnalus',
      repairHint: 'Taisymas iš naujo paleidžia diegimo programą ir naujoje mašinoje gali užimti kelias minutes.',
      remoteSignInHint: signInLabel =>
        `Užbaigia išsaugotą nuotolinio naršyklės seansą ir tada atveria ${signInLabel}. Naudokite „Naudoti vietinį šliuzą“, kad pereitumėte prie integruotos vidinės dalies.`,
      signOutAndSignIn: 'Atsijungti ir prisijungti',
      remoteFailureHint: 'Patikrinkite URL ir prisijungimą šliuzo nustatymuose, arba pereikite prie vietinio šliuzo.',
      hideRecentLogs: 'Slėpti naujausius žurnalus',
      showRecentLogs: 'Rodyti naujausius žurnalus',
      signedInTitle: 'Prisijungta',
      signedInMessage: 'Iš naujo jungiamasi prie nuotolinio šliuzo…',
      signInIncompleteTitle: 'Prisijungimas nebaigtas',
      signInIncompleteMessage: 'Prisijungimo langas užsidarė iki autentifikacijos pabaigos.',
      signInFailed: 'Prisijungimas nepavyko',
      signInToRemoteGateway: 'Prisijungti prie nuotolinio šliuzo',
      signInWithProvider: provider => `Prisijungti per ${provider}`,
      identityProvider: 'savą tapatybės teikėją'
    }
  },
  notifications: {
    region: 'Pranešimai',
    hide: 'Slėpti',
    show: 'Rodyti',
    more: count => `${count} daugiau ${count === 1 ? 'pranešimas' : 'pranešimai'}`,
    clearAll: 'Išvalyti viską',
    dismiss: 'Uždaryti pranešimą',
    details: 'Išsami informacija',
    copyDetail: 'Kopijuoti išsamią informaciją',
    copyDetailFailed: 'Nepavyko nukopijuoti pranešimo informacijos',
    backendOutOfDateTitle: 'Vidinė dalis pasenusi',
    backendOutOfDateMessage:
      'Jūsų OpenAmer vidinė dalis senesnė už šią darbalaukio versiją ir gali veikti netinkamai. Atnaujinkite, kad jos sutaptų.',
    installMethodUnsupportedTitle: 'Įdiegimo būdas nepalaikomas',
    updateOpenAmer: 'Atnaujinti OpenAmer',
    updateReadyTitle: 'Atnaujinimas paruoštas',
    updateReadyMessage: count => `${count} naujas ${count === 1 ? 'pakeitimas' : 'pakeitimai'} prieinamas.`,
    seeWhatsNew: 'Peržiūrėti naujienas',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT reikia ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs atmetė API raktą (401).',
      gatewayAuthFailed: 'Šliuzo autentifikacija nepavyko — patikrinkite savo API_SERVER_KEY.',
      methodNotAllowed:
        'Darbalaukio vidinė dalis atmetė šią užklausą (405 Method Not Allowed). Pabandykite paleisti OpenAmer Desktop iš naujo.',
      microphonePermission: 'Mikrofono leidimas atmestas.',
      openaiRejectedApiKey: 'OpenAI atmetė API raktą.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI atmetė API raktą (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS reikia VOICE_TOOLS_OPENAI_KEY arba OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Sukonfigūruokite kalbą į tekstą, kad naudotumėte balso režimą.',
      couldNotStartSession: 'Nepavyko pradėti balso seanso',
      microphoneAccessDenied: 'Prieiga prie mikrofono atmesta.',
      microphoneConstraintsUnsupported: 'Mikrofono apribojimai šiame įrenginyje nepalaikomi.',
      microphoneFailed: 'Mikrofono klaida',
      microphoneInUse: 'Mikrofoną jau naudoja kita programa.',
      microphonePermissionDenied: 'Mikrofono leidimas atmestas.',
      microphoneStartFailed: 'Nepavyko pradėti mikrofono įrašymo.',
      microphoneUnsupported: 'Ši aplinka nepalaiko mikrofono įrašymo.',
      noMicrophone: 'Mikrofonas nerastas.',
      noSpeechDetected: 'Kalbos neaptikta',
      playbackFailed: 'Balso atkūrimas nepavyko',
      recordingFailed: 'Balso įrašymas nepavyko',
      transcriptionFailed: 'Balso transkribavimas nepavyko',
      transcriptionUnavailable: 'Balso transkribavimas dar neprieinamas.',
      tryRecordingAgain: 'Pabandykite įrašyti dar kartą.',
      unavailable: 'Balsas neprieinamas'
    },
    native: {
      approvalTitle: 'Reikia patvirtinimo',
      approveAction: 'Patvirtinti',
      rejectAction: 'Atmesti',
      inputTitle: 'Reikia įvesties',
      inputBody: 'OpenAmer laukia jūsų atsakymo.',
      turnDoneTitle: 'OpenAmer baigė',
      turnDoneBody: 'Atsakymas paruoštas.',
      turnErrorTitle: 'Ciklas nepavyko',
      backgroundDoneTitle: 'Foninė užduotis atlikta',
      backgroundFailedTitle: 'Foninė užduotis nepavyko',
      creditsTitle: 'Kreditai'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Veikia programinis atvaizdavimas — aptiktas nuotolinis ekranas (${reason}). GPU spartinimas išjungtas, kad būtų išvengta mirksėjimo.`
  },
  billingBlock: {
    titleOpenamer: 'Nėra OpenAmer kreditų',
    titleProvider: provider => `Nėra kreditų — ${provider}`,
    fallbackMessage: 'Jūsų paskyroje nėra kreditų. Įkelkite kreditų, kad galėtumėte tęsti.',
    openBilling: 'Atverti sąskaitas',
    addCredits: 'Įkelti kreditų',
    dismiss: 'Uždaryti'
  },
  titlebar: {
    hideSidebar: 'Slėpti šoninę juostą',
    showSidebar: 'Rodyti šoninę juostą',
    search: 'Ieškoti',
    searchTitle: 'Ieškoti seansų, rodinių ir veiksmų',
    swapSidebarSides: 'Sukeisti šoninės juostos pusę',
    swapSidebarSidesTitle: 'Sukeisti seansų ir failų naršyklės puses',
    hideRightSidebar: 'Slėpti dešinę šoninę juostą',
    showRightSidebar: 'Rodyti dešinę šoninę juostą',
    muteHaptics: 'Išjungti haptiką',
    unmuteHaptics: 'Įjungti haptiką',
    openSettings: 'Atverti nustatymus',
    openStarmap: 'Atverti atminties grafą',
    openKeybinds: 'Spartieji klavišai',
    layoutEditor: 'Išdėstymo rengyklė',
    layoutEditorTitle: 'Maketo redaktorius — ⌘-klik atstatys maketą',
    minimize: 'Sumažinti',
    maximize: 'Padidinti',
    closeWindow: 'Uždaryti'
  },
  keybinds: {
    title: 'Klaviatūros trumpiniai',
    subtitle: open => `Spustelėkite trumpinį, kad pakeistumėte jo priskyrimą · ${open} atidaro šį polangį.`,
    search: 'Ieškoti trumpinių…',
    rebind: 'Priskirti iš naujo',
    reset: 'Atkurti numatytą',
    resetAll: 'Atkurti visus',
    pressKey: 'Paspauskite klavišą…',
    set: 'nustatyti',
    conflictWith: label => `Taip pat priskirta „${label}“`,
    categories: {
      composer: 'Kompozitorius',
      profiles: 'Profiliai',
      session: 'Sesija',
      navigation: 'Naršymas',
      view: 'Rodinys'
    },
    actions: {
      'keybinds.openPanel': 'Atidaryti klaviatūros trumpinius',
      'nav.commandPalette': 'Atidaryti komandų paletę',
      'nav.commandCenter': 'Atidaryti komandų centrą',
      'nav.settings': 'Atidaryti nustatymus',
      'nav.profiles': 'Atidaryti profilius',
      'nav.skills': 'Atidaryti įgūdžius',
      'nav.messaging': 'Atidaryti susirašinėjimą',
      'nav.artifacts': 'Atidaryti artefaktus',
      'nav.cron': 'Atidaryti suplanuotus darbus',
      'nav.agents': 'Atidaryti agentus',
      'session.new': 'Nauja sesija',
      'session.newTab': 'Naujos sesijos skirtukas',
      'session.newWindow': 'Naujas langas',
      'session.next': 'Kita sesija',
      'session.prev': 'Ankstesnė sesija',
      'session.slot.1': 'Perjungti į naujausią sesiją 1',
      'session.slot.2': 'Perjungti į naujausią sesiją 2',
      'session.slot.3': 'Perjungti į naujausią sesiją 3',
      'session.slot.4': 'Perjungti į naujausią sesiją 4',
      'session.slot.5': 'Perjungti į naujausią sesiją 5',
      'session.slot.6': 'Perjungti į naujausią sesiją 6',
      'session.slot.7': 'Perjungti į naujausią sesiją 7',
      'session.slot.8': 'Perjungti į naujausią sesiją 8',
      'session.slot.9': 'Perjungti į naujausią sesiją 9',
      'session.focusSearch': 'Ieškoti sesijų',
      'session.togglePin': 'Prisegti / atsegti dabartinę sesiją',
      'workspace.newWorktree': 'Naujas darbo medis',
      'composer.focus': 'Aktyvuoti kompozitorių',
      'composer.modelPicker': 'Atidaryti modelio parinkiklį',
      'composer.voice': 'Pradėti / sustabdyti balso pokalbį',
      'view.toggleSidebar': 'Rodyti / slėpti sesijų šoninę juostą',
      'view.toggleRightSidebar': 'Rodyti / slėpti failų naršyklę',
      'view.toggleReview': 'Perjungti peržiūros sritį',
      'view.showFiles': 'Rodyti failų naršyklę',
      'view.showTerminal': 'Perjungti terminalą',
      'view.newTerminal': 'Naujas terminalas',
      'view.nextTerminal': 'Kitas terminalas',
      'view.prevTerminal': 'Ankstesnis terminalas',
      'view.closeTerminal': 'Uždaryti terminalą',
      'view.terminalSelection': 'Siųsti terminalo pasirinkimą į kompozitorų',
      'view.closeTab': 'Uždaryti skirtuką',
      'view.reopenTab': 'Atidaryti uždarytą skirtuką',
      'view.flipPanes': 'Keisti šoninės juostos pusę',
      'appearance.toggleMode': 'Perjungti šviesų / tamsų režimą',
      'profile.default': 'Pereiti į numatytą profilį',
      'profile.switch.1': 'Pereiti į profilį 1',
      'profile.switch.2': 'Pereiti į profilį 2',
      'profile.switch.3': 'Pereiti į profilį 3',
      'profile.switch.4': 'Pereiti į profilį 4',
      'profile.switch.5': 'Pereiti į profilį 5',
      'profile.switch.6': 'Pereiti į profilį 6',
      'profile.switch.7': 'Pereiti į profilį 7',
      'profile.switch.8': 'Pereiti į profilį 8',
      'profile.switch.9': 'Pereiti į profilį 9',
      'profile.switch.10': 'Pereiti į profilį 10',
      'profile.switch.11': 'Pereiti į profilį 11',
      'profile.switch.12': 'Pereiti į profilį 12',
      'profile.switch.13': 'Pereiti į profilį 13',
      'profile.switch.14': 'Perjungti į profilį 14',
      'profile.switch.15': 'Perjungti į profilį 15',
      'profile.switch.16': 'Perjungti į profilį 16',
      'profile.switch.17': 'Perjungti į profilį 17',
      'profile.switch.18': 'Perjungti į profilį 18',
      'profile.next': 'Kitas profilis',
      'profile.prev': 'Ankstesnis profilis',
      'profile.toggleAll': 'Perjungti visų profilių rodinį',
      'profile.create': 'Sukurti profilį',
      'composer.send': 'Siųsti žinutę',
      'composer.newline': 'Įterpti naują eilutę',
      'composer.steer': 'Nukreipti vykdomą ėjimą',
      'composer.queue': 'Įtraukti žinutę į eilę',
      'composer.sendQueued': 'Siųsti kitą eilėje esantį ėjimą',
      'composer.mention': 'Nurodyti failus, aplankus, URL',
      'composer.slash': 'Pasviruko komandų paletė',
      'composer.help': 'Greitoji pagalba',
      'composer.history': 'Perjungti iškylantįjį langą / istoriją',
      'composer.cancel': 'Uždaryti iškylantįjį · atšaukti vykdymą'
    }
  },
  language: {
    label: 'Kalba',
    description: 'Pasirinkite darbalaukio sąsajos kalbą.',
    saving: 'Įrašoma kalba…',
    saveError: 'Nepavyko atnaujinti kalbos',
    switchTo: 'Pakeisti kalbą',
    searchPlaceholder: 'Ieškoti kalbų…',
    noResults: 'Kalbų nerasta'
  },
  settings: {
    closeSettings: 'Užverti nustatymus',
    exportConfig: 'Eksportuoti konfigūraciją',
    importConfig: 'Importuoti konfigūraciją',
    resetToDefaults: 'Atkurti numatytuosius nustatymus',
    resetConfirm: 'Atkurti visus nustatymus į OpenAmer numatytuosius?',
    exportFailed: 'Eksportas nepavyko',
    resetFailed: 'Atkūrimas nepavyko',
    nav: {
      providers: 'Teikėjai',
      providerAccounts: 'Paskyros',
      providerApiKeys: 'API raktai',
      providerCustomEndpoints: 'Pasirinktiniai galiniai taškai',
      gateway: 'Šliuzas',
      apiKeys: 'Įrankiai ir raktai',
      keybinds: 'Spartieji klavišai',
      keysTools: 'Įrankiai',
      keysSettings: 'Nustatymai',
      mcp: 'MCP',
      archivedChats: 'Archyvuoti pokalbiai',
      about: 'Apie',
      billing: 'Sąskaitos',
      notifications: 'Pranešimai',
      plugins: 'Įskiepiai',
      groups: {
        chat: 'Pokalbiai ir atsakymai',
        connect: 'Prieiga ir raktai',
        behavior: 'Elgsena',
        surface: 'Sąsaja',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Rodymas',
        language: 'Kalba',
        pet: 'Palydovas',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Pagrindinis modelis',
        fallback: 'Atsarginiai modeliai',
        auxiliary: 'Pagalbiniai modeliai',
        subagents: 'Subagentai',
        moa: 'Agentų mišinys'
      }
    },
    plugins: {
      title: 'Darbalaukio įskiepiai',
      blurb:
        'UI plėtiniai, įkelti į šią programą – įtraukti į versiją arba įmesti į desktop-plugins aplanką (įskaitant tuos, kuriuos rašo OpenAmer). Išjungus įskiepis iškraunamas iš karto, ir tai išlieka po paleidimo iš naujo.',
      count: n => `${n} įdiegta`,
      openFolder: 'Atidaryti įskiepių aplanką',
      rescan: 'Skenuoti iš naujo',
      reveal: 'Rodyti failų tvarkyklėje',
      enable: 'Įjungti',
      disable: 'Išjungti',
      failed: 'nepavyko',
      empty: 'Darbalaukio papildinių dar neįdiegta.',
      kinds: {
        bundled: 'integruotas',
        disk: 'diske',
        runtime: 'vykdymo aplinka'
      },
      manage: 'Tvarkyti agento pluginus'
    },
    notifications: {
      title: 'Pranešimai',
      intro:
        'Vietiniai darbalaukio pranešimai, atskirti nuo pranešimų programoje. Jie susieti su įrenginiu – kiekvienas kompiuteris turi savo nustatymus.',
      enableAll: 'Įjungti pranešimus',
      enableAllDesc: 'Pagrindinis jungiklis. Išjunkite jį, kad nutildytumėte visus žemiau esančius pranešimus.',
      focusedHint: 'Užbaigimo pranešimai rodomi tik kai OpenAmer veikia fone.',
      kinds: {
        approval: {
          label: 'Reikia patvirtinimo',
          description: 'Komanda laukia, kol ją patvirtinsite arba atmesite.'
        },
        input: {
          label: 'Reikia įvesties',
          description: 'OpenAmer uždavė klausimą arba prašo slaptažodžio ar kito slapto duomens.'
        },
        turnDone: {
          label: 'Atsakymas paruoštas',
          description: 'Ėjimas baigėsi, kol OpenAmer buvo fone.'
        },
        turnError: {
          label: 'Ėjimas nepavyko',
          description: 'Ėjimas baigėsi su klaida.'
        },
        backgroundDone: {
          label: 'Fono užduotis baigta',
          description: 'Fone vykdyta terminalo komanda baigta.'
        },
        credits: {
          label: 'Kreditų įspėjimai',
          description: 'Prieiga prie kreditų pristabdyta arba atkurta.'
        }
      },
      test: 'Siųsti bandomąjį pranešimą',
      testTitle: 'OpenAmer',
      testBody: 'Pranešimai veikia.',
      testSent:
        'Testas išsiųstas. Jei nieko nematote, patikrinkite OS pranešimų leidimus ir „Fokusas / Netrikdyti“ režimą.',
      testUnsupported: 'Ši sistema nepalaiko natyvių pranešimų.',
      completionSoundTitle: 'Baigimo garsas',
      completionSoundDesc:
        'Skamba, kai agento eiga baigiasi. Pasirinkite iš anksto nustatytą garsą ir peržiūrėkite jį čia.',
      completionSoundPreview: 'Peržiūrėti'
    },
    sections: {
      model: 'Modelis',
      chat: 'Pokalbis',
      appearance: 'Išvaizda',
      workspace: 'Darbo erdvė',
      safety: 'Sauga',
      memory: 'Atmintis ir kontekstas',
      voice: 'Balsas',
      advanced: 'Išplėstiniai'
    },
    searchPlaceholder: {
      about: 'Apie OpenAmer Desktop',
      config: 'Ieškoti nustatymų...',
      gateway: 'Tarpuvės ryšys...',
      keys: 'Ieškoti API raktų...',
      mcp: 'Ieškoti MCP serverių...',
      sessions: 'Ieškoti archyvuotų sesijų...'
    },
    modeOptions: {
      light: {
        label: 'Šviesus',
        description: 'Šviesios paviršiai'
      },
      dark: {
        label: 'Tamsus',
        description: 'Erdvė su mažu švytėjimu'
      },
      system: {
        label: 'Sistema',
        description: 'Laikytis sistemos išvaizdos'
      }
    },
    appearance: {
      title: 'Išvaizda',
      intro:
        'Tai tik darbalaukio rodymo nuostatos. Režimas valdo šviesumą; tema valdo akcentų paletę ir pokalbio stilių.',
      colorMode: 'Spalvų režimas',
      colorModeDesc: 'Pasirinkite fiksuotą režimą arba leiskite OpenAmer laikytis jūsų sistemos nustatymo.',
      toolViewTitle: 'Įrankių iškvietimų pateikimas',
      toolViewDesc: 'Produktas slepia žalius įrankių duomenis; Techninis rodo pilnus įėjimus/išėjimus.',
      uiScaleTitle: 'Sąsajos mastelis',
      uiScaleDesc: (percent: number) =>
        `Keičia teksto ir valdiklių mastelį visoje programoje. Taip pat veikia Cmd/Ctrl su +, - ir 0. Dabartinis: ${percent}%.`,
      translucencyTitle: 'Lango permatomumas',
      translucencyDesc: 'Matykite savo darbalaukį pro langą. Tik macOS ir Windows.',
      backdropTitle: 'Pokalbio fonas',
      backdropDesc: 'Pokalbio fone esantis didelis statulos vaizdas.',
      embedsTitle: 'Įterptas turinys',
      embedsDesc:
        'Peržiūros įkeliamos iš trečiųjų šalių svetainių (YouTube, X, …). Klausiant rodo žymeklį, kol leisite kiekvieną; Visada įkelia automatiškai; Išjungta palieka tik nuorodas.',
      embedsAsk: 'Klausti',
      embedsAlways: 'Visada',
      embedsOff: 'Išjungta',
      embedsReset: (count: number) => `Reset ${count} leidžiamas ${count === 1 ? 'paslauga' : 'paslaugos'}`,
      product: 'Produktas',
      productDesc: 'Draugiška įrankių veikla su glaustomis ištraukomis.',
      technical: 'Techninis',
      technicalDesc: 'Įtraukia žalius argumentus/rezultatus ir žemo lygio detales.',
      themeTitle: 'Tema',
      themeDesc: 'Tik darbalaukio paletės. Pasirinktas režimas taikomas ant viršaus.',
      themeProfileNote: profile => `Įrašyta profiliui ${profile} — kiekvienas profilis turi savo temą.`,
      installTitle: 'Įdiegti iš VS Code',
      installDesc:
        'Įklijuokite Marketplace plėtinio ID (pvz. dracula-theme.theme-dracula), kad savo spalvų temą paverstumėte darbalaukio palete.',
      installPlaceholder: 'leidėjas.plėtinys',
      installButton: 'Įdiegti',
      installing: 'Diegiama…',
      installError: 'Nepavyko įdiegti tos temos.',
      installed: name => `„${name}“ įdiegta.`,
      removeTheme: 'Pašalinti temą',
      importedBadge: 'Importuota',
      pet: {
        title: 'Gyvūnėlis',
        intro:
          'Įsigykite animuotą „petdex“ talismaną, kuris plūduriuoja virš programėlės ir reaguoja į OpenAmer veiksmus — bėga, kai vykdomi įrankiai, švenčia sėkmę, susirūpinsta dėl klaidų.',
        restartHint:
          'Gyvūnėliams reikia greito paleidimo iš naujo — dabar veikianti programa pradėjo veikti prieš įtraukiant šią funkciją. Išeikite iš OpenAmer ir atidarykite iš naujo, tada grįžkite čia.',
        on: 'Įjungta',
        off: 'Išjungta',
        scaleTitle: 'Dydis',
        scaleDesc: 'Keiskite plūduriuojančio talismano dydį. Taikoma visur nedelsiant.',
        roamTitle: 'Laisvas judėjimas',
        roamDesc: 'Leiskite gyvūnėliui laisvai klaidžioti po langą, kai jis neveikia.',
        chooseTitle: 'Pasirinkite gyvūnėlį',
        chooseDesc: 'Pasirinkus jis įdiegiamas (jei reikia) ir aktyvuojamas.',
        searchPlaceholder: 'Ieškoti gyvūnėlių…',
        unreachable: 'Nepavyko pasiekti petdex galerijos. Patikrinkite ryšį ir iš naujo atidarykite šį puslapį.',
        noMatch: query => `Nėra gyvūnėlių, atitinkančių "${query}".`,
        installedTag: 'įdiegta',
        generatedTag: 'Sugeneruota',
        countCapped: (cap, total) => `Rodoma ${cap} iš ${total} — įveskite, kad susiaurintumėte.`,
        count: n => `${n} ${n === 1 ? 'augintinis' : 'augintiniai'}.`,
        uninstall: name => `Pašalinti ${name}`,
        delete: name => `Ištrinti ${name}`,
        deleteTitle: name => `Ištrinti ${name}?`,
        deleteBody: 'Tai visam laikui ištrina augintinį — jo neįmanoma įdiegti iš naujo.',
        deleteConfirm: 'Ištrinti',
        rename: name => `Pervadinti ${name}`,
        renameTitle: 'Pervadinti augintinį',
        renamePlaceholder: 'Pavadinkite augintinį',
        renameSave: 'Išsaugoti',
        exportPet: name => `Eksportuoti ${name}`,
        adoptFailed: slug => `Nepavyko priglausti ${slug}`,
        uninstallFailed: slug => `Nepavyko pašalinti ${slug}`,
        renameFailed: slug => `Nepavyko pervadinti ${slug}`,
        exportFailed: slug => `Nepavyko eksportuoti ${slug}`,
        noneAvailable: 'Šiuo metu nėra įjungtino augintinio.',
        turnOnFailed: 'Nepavyko įjungti augintinio.',
        turnOffFailed: 'Nepavyko išjungti augintinio.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon žalia juodame fone — matricos terminalas',
        ember: 'Šilta tamsiai raudona ir bronza — kalvės nuotaika',
        midnight: 'Tamsiai mėlyna-violetinė su šaltais akcentais',
        mono: 'Švarus pilkumas — minimalus ir susitelęs',
        openamer: 'Stikliniai neutralūs tonai su OpenAmer mėlynais akcentais',
        'openamer-2026':
          'Neutralūs pilki tonai, beveik juodos veiksmų dalys, pill formų kūrimo laukas — 2026 m. standartas',
        slate: 'Šaltas plytelių mėlynas — susitelusi kūrėjų tema',
        'openamer-2027': 'Sluoksniuota popierinė drobė, obsidiano tamsa, vienas mėlynas signalas — 2027 metų standartas'
      },
      themeSearchPlaceholder: 'Ieškokite savo temų arba VS Code Marketplace…',
      themeMarketplaceTag: 'Iš VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer darbalaukis',
      version: value => `Versija ${value}`,
      versionUnavailable: 'Versija neprieinama',
      updates: 'Atnaujinimai',
      checkNow: 'Tikrinti dabar',
      checking: 'Tikrinama…',
      seeWhatsNew: 'Peržiūrėti naujienas',
      updateNow: 'Atnaujinti dabar',
      releaseNotes: 'Laidos pastabos',
      onLatest: 'Naudojate naujausią versiją.',
      installing: 'Diegiamas atnaujinimas.',
      cantUpdate: 'Šios programos negalima atnaujinti iš viduje.',
      cantReach: 'Nepavyko pasiekti atnaujinimų serverio.',
      tapCheck: 'Bakstelėkite „Tikrinti dabar“, kad ieškotumėte atnaujinimų.',
      updateReady: count =>
        `Naujas atnaujinimas paruoštas (įskaitant ${count} ${count === 1 ? 'pakeitimas' : 'pakeitimai'}).`,
      lastChecked: age => `Paskutinį kartą tikrinta ${age}`,
      justNowSuffix: ' · dabar',
      automaticUpdates: 'Automatiniai atnaujinimai',
      automaticUpdatesDesc:
        'OpenAmer foniniu režimu automatiškai tikrina atnaujinimus ir įspėja, kai vienas paruoštas.',
      branchCommit: (branch, commit) => `Šaka ${branch} · Įrašas ${commit}`,
      never: 'niekada',
      justNow: 'dabar',
      minAgo: count => `prieš ${count} min`,
      hoursAgo: count => `prieš ${count} valandas`,
      daysAgo: count => `prieš ${count} dienų`
    },
    config: {
      none: 'Nėra',
      noneParen: '(nėra)',
      builtinOnly: 'Tik integruoti',
      notSet: 'Nenustatytas',
      commaSeparated: 'reikšmės, atskirtos kableliais',
      loading: 'Kraunama OpenAmer konfigūracija...',
      emptyTitle: 'Nėra ką konfigūruoti',
      emptyDesc: 'Šiame skiltyje nėra reguliuojamų nustatymų.',
      failedLoad: 'Nepavyko įkelti nustatymų',
      autosaveFailed: 'Automatinis išsaugojimas nepavyko',
      imported: 'Konfigūracija importuota',
      invalidJson: 'Neteisingas konfigūracijos JSON',
      keepAwakeTitle: 'Laikyti kompiuterį budriu',
      keepAwakeDesc:
        'Suteikite, kad šis įrenginys neužmigtų ilgų ar naktinių paleidimų metu. Ekranas vis tiek gali pritemdti.'
    },
    credentials: {
      pasteKey: 'Įklijuoti raktą',
      pasteLabelKey: label => `Įklijuoti ${label} raktą`,
      optional: 'Neprivaloma',
      enterValueFirst: 'Pirmiausia įveskite reikšmę.',
      couldNotSave: 'Nepavyko išsaugoti tapatybės duomenų.',
      remove: 'Pašalinti',
      getKey: 'Gauti raktą',
      saving: 'Išsaugoma'
    },
    envActions: {
      actionsFor: label => `Veiksmai: ${label}`,
      credentialActions: 'Prisijungimo duomenų veiksmai',
      manageInKeys: 'Tvarkyti API raktuose',
      docs: 'Dokumentacija',
      hideValue: 'Slėpti reikšmę',
      revealValue: 'Rodyti reikšmę',
      replace: 'Pakeisti',
      set: 'Nustatyti',
      clear: 'Išvalyti'
    },
    gateway: {
      loading: 'Įkeliamos tinklo vartų nustatymai...',
      unavailableTitle: 'Tinklo vartų nustatymai nepasiekiami',
      unavailableDesc: 'Darbalaukio IPC tiltas neatidgiria tinklo vartų nustatymų.',
      title: 'Tinklo vartų ryšys',
      envOverride: 'env peržiūra',
      intro:
        "OpenAmer Desktop pagal numatytąją paleidžia savo vietinį tinklo vartų serverį. Naudokite nuotolinį tinklo vartų serverį, kai norite, kad ši programa valdytų jau veikiantį OpenAmer backend'ą kitame kompiuteryje arba už patikimo tarpinio serverio. Pasirinkite apačiau esantį profilį, kad suteiktumėte jam nuotolinį adresą.",
      appliesTo: 'Taikoma',
      allProfiles: 'Visi profiliai',
      defaultConnection: 'Numatytasis ryšys kiekvienam profilui, kuris neturi savo peržiūros.',
      profileConnection: profile =>
        `Ryšys naudojamas tik kai aktyvus profilis yra “${profile}”. Pasirinkite „Naudoti numatytuosius tinklo vartus“, kad pašalintumėte jo peržiūrą.`,
      envOverrideTitle: 'Aplinkos kintamieji valdo šią darbalaukio sesiją.',
      envOverrideDesc:
        'Panaikinkite OPENAMER_DESKTOP_REMOTE_URL ir OPENAMER_DESKTOP_REMOTE_TOKEN, kad būtų naudojamas žemiau išsaugotas nustatymas.',
      modeTitle: 'Ryšio režimas',
      localTitle: 'Vietiniai tinklo vartai',
      localDesc: "Paleidžia privatų OpenAmer backend'ą localhost. Tai numatytoji parinktis, kuri veikia be interneto.",
      inheritTitle: 'Naudoti numatytuosius tinklo vartus',
      inheritDesc: 'Pašalinkite šio profilio perrašymą ir naudokite numatytąjį ryšį.',
      remoteTitle: 'Nuotolinis šliuzas',
      remoteDesc: 'Prijunkite šį darbalaukio apvalkalą prie nuotolinio OpenAmer serverio.',
      remoteAuthHint:
        'Priglobtieji šliuzai naudoja OAuth arba vartotojo vardą ir slaptažodį; savarankiškai priglobti gali naudoti sesijos žetoną.',
      cloudTitle: 'OpenAmer debesija',
      cloudDesc:
        'Prisijunkite vieną kartą prie OpenAmer Cloud ir pasirinkite agentus savo paskyroje – nereikia įklijuoti URL.',
      cloudSignInTitle: 'OpenAmer debesija',
      cloudSignIn: 'Prisijunkite prie OpenAmer Cloud',
      cloudSignedIn: 'Prisijungta prie OpenAmer Cloud',
      cloudNeedsSignIn: 'Prisijunkite prie OpenAmer Cloud, kad atrastumėte savo paskyros agentus.',
      cloudSignedInDesc: 'Esate prisijungę. Pasirinkite agentą žemiau; sesija atsinaujins automatiškai.',
      cloudAgentsTitle: 'Jūsų agentai',
      cloudOrgPickerTitle: 'Pasirinkite organizaciją',
      cloudOrgSelect: 'Pasirinkti',
      cloudOrgChange: 'Keisti organizaciją',
      cloudOrgRole: role => `Rolė: ${role}`,
      cloudLoadingAgents: 'Įkeliami jūsų agentai…',
      cloudNoAgents: {
        before: 'Šioje paskyroje nerasta agentų. Sukurkite agentą ',
        linkText: 'OpenAmer portalas',
        after: ', tada atnaujinkite.'
      },
      cloudRefresh: 'Atnaujinti',
      cloudConnect: 'Prisijungti',
      cloudConnecting: 'Jungiamasi…',
      cloudDiscoverFailed: 'Nepavyko įkelti jūsų OpenAmer Cloud agentų',
      cloudConnectFailed: 'Nepavyko prisijungti prie šio agento',
      cloudSignInFailed: 'Nepavyko prisijungti prie OpenAmer Cloud',
      cloudSignedOutTitle: 'Atsijungta nuo OpenAmer Cloud',
      cloudSignedOutMessage: 'Išvalyta OpenAmer Cloud sesija.',
      cloudConnectedTitle: 'Prisijungta',
      cloudConnectedPill: 'Prisijungta',
      cloudConnectedTo: name => `Prisijungta prie ${name}.`,
      cloudAgentProvisioning: 'Paruošiama…',
      cloudStatusLabel: status => `Būsena: ${status}`,
      remoteUrlTitle: 'Nuotolinis URL',
      remoteUrlDesc: 'Bazinis nuotolinio prietaisų skydelio serverio URL. Palaikomi kelio prefiksai, pvz., /openamer.',
      probing: 'Tikrinama, kaip šis šliuzas autentifikuoja…',
      probeError:
        'Dar nepavyksta pasiekti šio šliuzo. Patikrinkite URL — autentifikavimo būdas atsiras, kai jis atsakys.',
      signedIn: 'Prisijungta',
      signIn: 'Prisijungti',
      signOut: 'Atsijungti',
      signInWith: provider => `Prisijungti su ${provider}`,
      authTitle: 'Autentifikavimas',
      authSignedInPassword:
        'Šis šliuzas naudoja vartotojo vardą ir slaptažodį. Esate prisijungę; sesija atnaujinama automatiškai.',
      authSignedInOauth: 'Šis šliuzas naudoja OAuth. Esate prisijungę; sesija atnaujinama automatiškai.',
      authNeedsPassword:
        'Šis šliuzas naudoja vartotojo vardą ir slaptažodį. Prisijunkite, kad autorizuotumėte šią darbalaukio programą.',
      authNeedsOauth: provider =>
        `Šis šliuzas naudoja OAuth. Prisijunkite su ${provider}, kad autorizuotumėte šią darbalaukio programą.`,
      tokenTitle: 'Sesijos žetonas',
      tokenDesc:
        'Prisijungimo prie skydelio prieigos raktas, naudojamas REST ir WebSocket prieigai. Palikite tuščią, kad būtų naudojamas išsaugotas raktas.',
      existingToken: value => `Esamas raktas ${value}`,
      savedToken: 'išsaugota',
      pasteSessionToken: 'Įklijuokite sesijos raktą',
      testRemote: 'Išbandyti nuotolį',
      saveForRestart: 'Išsaugoti kitam paleidimui',
      saveAndReconnect: 'Išsaugoti ir prisijungti iš naujo',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Rodyti desktop.log failų tvarkytuvėje — naudinga, kai serveris nepavyksta paleisti.',
      openLogs: 'Atverti žurnalus',
      incompleteTitle: 'Nuotolinis serveris neužbaigtas',
      incompleteSignIn: 'Įveskite nuotolinio serverio adresą ir prisijunkite, prieš perjungdami į nuotolinį režimą.',
      incompleteToken: 'Įveskite nuotolinio serverio adresą ir sesijos raktą, prieš perjungdami į nuotolinį režimą.',
      incompleteSignInTest: 'Įveskite nuotolinio serverio adresą ir prisijunkite, prieš atlikdami bandymą.',
      incompleteTokenTest: 'Įveskite nuotolinio serverio adresą ir sesijos raktą, prieš atlikdami bandymą.',
      enterUrlFirst: 'Pirmiausia įveskite nuotolinio serverio adresą.',
      restartingTitle: 'Restartuojamas serverio ryšys',
      savedTitle: 'Serverio nustatymai išsaugoti',
      restartingMessage:
        'OpenAmer Desktop prisijungs iš naujo naudodamas išsaugotus nustatymus — apvalkalas lieka atviras.',
      savedMessage: 'Išsaugota kitam paleidimui.',
      connectedTo: (baseUrl, version) => `Prisijungta prie ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Nuotolinis serveris pasiekiamas',
      signedOutTitle: 'Atsijungta',
      signedOutMessage: 'Nuotolinio serverio sesija išvalyta.',
      failedLoad: 'Nepavyko įkelti serverio nustatymų',
      signInFailed: 'Prisijungti nepavyko',
      signOutFailed: 'Atsijungti nepavyko',
      testFailed: 'Nuotolinio šliuzo testo klaida',
      applyFailed: 'Nepavyko pritaikyti šliuzo nustatymų',
      saveFailed: 'Nepavyko išsaugoti šliuzo nustatymų',
      sshTitle: 'Prisijungti per SSH',
      sshDesc:
        'OpenAmer paleidžiamas nuotolinėje sistemoje per SSH ir tuneliuojamas į šią programą – nieko nereikia paleisti ar atskleisti patiems. Būtina veikianti SSH prieiga prie hosto naudojant raktą.',
      sshTrustHint:
        'Pirmasis pateiktas hosto raktas laikomas patikimu ir užfiksuojamas; vėlesni pakeitimai blokuojami.',
      sshHostTitle: 'Mazgas',
      sshHostDesc: 'user@host arba hosto aliasas iš ~/.ssh/config.',
      sshHostPick: 'Pasirinkite hostą…',
      sshHostPickTitle: 'Mazgas',
      sshHostPickDesc: 'Hosto aliasas iš ~/.ssh/config arba Pasirinktinė, kad įvestumėte patys.',
      sshHostCustom: 'Pasirinktinė (įvesti rankiniu būdu)…',
      sshUserTitle: 'Vartotojas',
      sshUserDesc: 'Tuščia = ~/.ssh/config arba dabartinis vartotojas.',
      sshUserPlaceholder: 'iš ~/.ssh/config',
      sshPortTitle: 'Prievadas',
      sshPortDesc: 'Tuščia = 22 arba ~/.ssh/config prievadas.',
      sshKeyTitle: 'Tapatybės failas',
      sshKeyDesc: 'Privataus rakto kelias. Tuščia = ssh-agent arba ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer kelias (neprivaloma)',
      sshOpenAmerPathDesc: 'Pilnas nuotolinio openamer vykdomojo failo kelias. Tuščia = automatinis aptikimas.',
      sshOpenAmerPathPlaceholder: 'automatinis aptikimas',
      sshTestConnection: 'Išbandyti SSH',
      sshConnect: 'Prisijungti',
      sshButtonsHint: 'Išsaugota pradės veikti paleidus kitą kartą. „Prisijungti“ prisijungia iš karto.',
      sshReachable: (host, platform) => `Pasiekiama: ${host} (${platform}) — OpenAmer rastas`,
      sshIncompleteHost: 'Prieš prisijungiant įveskite SSH serverį.',
      sshErrUnreachable: 'Nepavyko pasiekti šio serverio per SSH. Patikrinkite serverį, portą ir tinklą.',
      sshErrAuth:
        'SSH autentifikavimas nepavyko. Įkelkite savo raktą į ssh-agent (ssh-add) arba nustatykite IdentityFile faile ~/.ssh/config — OpenAmer naudoja ssh neinteraktyviu režimu.',
      sshErrHostKey:
        'Serverio raktas PASIKEITė nuo paskutinio prisijungimo. Patikrinkite, ar tai tikėtina, tada paleiskite ssh-keygen -R <host> ir prisijunkite iš naujo.',
      sshErrNotInstalled:
        'OpenAmer nėra įdiegtas nuotoliniame serveryje. Įdiekite jį ten (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) arba nustatykite OpenAmer kelią.',
      sshErrPlatform:
        'Nepalaikoma nuotolinė platforma. OpenAmer Desktop SSH režimas palaiko nuotolines Linux, macOS ir Windows sistemas.',
      sshErrTimeout: 'SSH ryšio laikas baigėsi. Serveris gali būti nepasiekiamas arba užmigęs.',
      sshErrUpdateRequired: 'Atnaujinkite OpenAmer nuotoliniame serveryje, kol prisijungiate su Desktop SSH.',
      sshErrUnknown: 'SSH ryšys nepavyko.'
    },
    keys: {
      loading: 'Įkeliamos API raktai ir kredencialai...',
      failedLoad: 'Nepavyko įkelti API raktų',
      empty: 'Šioje kategorijoje dar nieko nesukonfigūruota.'
    },
    mcp: {
      loading: 'Įkeliami MCP serveriai...',
      failedLoad: 'Nepavyko įkelti MCP konfigūracijos',
      nameRequiredTitle: 'Reikalingas pavadinimas',
      nameRequiredMessage: 'Priskirkite šiam MCP serveriui konfigūracijos raktą.',
      objectRequired: 'Serverio konfigūracija turi būti JSON objektas',
      invalidJson: 'Neteisingas MCP JSON',
      saveFailed: 'Išsaugoti nepavyko',
      removeFailed: 'Pašalinti nepavyko',
      gatewayUnavailableTitle: 'Tarpininkas nepasiekiamas',
      gatewayUnavailableMessage: 'Prijunkite tarpininką iš naujo, kol įkeliate MCP serverius.',
      reloadedTitle: 'MCP įrankiai įkelti iš naujo',
      reloadedMessage: 'Naujos įrankių schemos taikomos naujiems ėjimams.',
      reloadFailed: 'Nepavyko iš naujo įkelti MCP',
      savedTitle: 'MCP serveris išsaugotas',
      savedMessage: name => `${name} įsigalios po MCP įkėlimo iš naujo.`,
      newServer: 'Naujas serveris',
      reload: 'Įkelti MCP iš naujo',
      reloading: 'Įkeliama iš naujo...',
      emptyTitle: 'Nėra MCP serverių',
      emptyDesc: 'Pridėkite stdio arba HTTP serverį, kad būtų prieinami MCP įrankiai.',
      disabled: 'išjungta',
      editServer: 'Redaguoti serverį',
      name: 'Pavadinimas',
      serverJson: 'Serverio JSON',
      remove: 'Pašalinti',
      saveServer: 'Išsaugoti serverį',
      test: 'Tikrinti ryšį',
      testing: 'Tikrinama...',
      testOk: count => `Prisijungta — prieinami ${count} ${count === 1 ? 'įrankis' : 'įrankiai'}`,
      testFailed: 'Nepavyko prisijungti',
      enableServer: name => `Įjungti ${name}`,
      disableServer: name => `Išjungti ${name}`,
      serverEnabled: name => `${name} įjungta — taikoma naujoms sesijoms.`,
      serverDisabled: name => `${name} išjungta — taikoma naujoms sesijoms.`,
      toggleFailed: name => `Nepavyko perjungti ${name}`,
      tabServers: 'Serveriai',
      tabCatalog: 'Katalogas',
      catalogLoading: 'Įkeliamas MCP katalogas...',
      catalogLoadFailed: 'Nepavyko įkelti MCP katalogo',
      catalogEmpty: 'Nėra katalogo įrašų.',
      catalogInstalled: 'Įdiegta',
      catalogEnabled: 'Įjungta',
      catalogNeedsInstall: 'Reikia kompiliuoti',
      catalogInstall: 'Įdiegti',
      catalogInstalling: 'Diegiama...',
      catalogInstallStarted: name => `Diegiama ${name}... bus taikoma naujoms sesijoms, kai bus baigta.`,
      catalogInstallFailed: name => `Nepavyko įdiegti ${name}`,
      catalogEnvPrompt: name => `${name} reikia prisijungimo duomenų`,
      catalogEnvRequired: 'Prieš diegiant užpildykite privalomas reikšmes.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} įjungta`,
      statusConnecting: 'Jungiamasi…',
      statusNeedsAuth: 'Reikia autentifikacijos',
      statusError: 'Klaida',
      statusOff: 'Išjungta',
      allServers: 'Visi serveriai',
      authenticatedTitle: 'Autentifikuota',
      authenticatedMessage: (server, count) => `${server}: ${count} įrankių`,
      waitingForBrowser: 'Laukiama naršyklės…',
      authenticate: 'Autentifikuoti',
      unsavedConnect: 'Neišsaugota — išsaugokite mcp.json, kad prisijungtumėte.',
      enableTool: tool => `Įjungti ${tool}`,
      disableTool: tool => `Išjungti ${tool}`,
      noOutput: 'Dar nėra išvesties.'
    },
    model: {
      loading: 'Įkeliama modelio konfigūracija...',
      appliesDesc:
        'Taikoma naujoms sesijoms. Naudokite modelio parinkiklį žinutės lauke, kad greitai pakeistumėte aktyvaus pokalbio modelį.',
      provider: 'Tiekėjas',
      model: 'Modelis',
      applying: 'Taikoma...',
      defaultsLabel: 'Numatytieji',
      reasoning: 'Mąstymas',
      reasoningOff: 'Išjungta',
      defaultsFailed: 'Nepavyko išsaugoti numatytųjų modelio nustatymų',
      auxiliaryTitle: 'Pagalbiniai modeliai',
      resetAllToMain: 'Grąžinti visus į pagrindinį',
      auxiliaryDesc:
        'Pagalbinės užduotys pagal numatytuosius nustatymus vykdomos pagrindiniu modeliu. Bet kuriai užduočiai priskirkite atskirą modelį, kad tai pakeistumėte.',
      setToMain: 'Nustatyti kaip pagrindinį',
      change: 'Keisti',
      autoUseMain: 'automatiškai · naudoti pagrindinį modelį',
      providerDefault: '(tiekėjo numatytasis)',
      fallbackAdd: 'Pridėti atsarginį',
      fallbackEmpty: 'Nėra atsarginių modelių — naudojamas numatytasis modelis, nebent jis nepavyksta.',
      notInCatalog: 'nėra šio tiekėjo modelių sąraše — užklausos gali būti nukreiptos į atsarginį modelį.',
      tasks: {
        vision: {
          label: 'Vaizdas',
          hint: 'Vaizdų analizė'
        },
        web_extract: {
          label: 'Žiniatinklio ištraukimas',
          hint: 'Puslapio apibendrinimas'
        },
        compression: {
          label: 'Suspaudimas',
          hint: 'Konteksto suspaudimas'
        },
        skills_hub: {
          label: 'Įgūdžių centras',
          hint: 'Įgūdžių paieška'
        },
        approval: {
          label: 'Patvirtinimas',
          hint: 'Išmanus automatinis patvirtinimas'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP įrankių maršrutizavimas'
        },
        title_generation: {
          label: 'Pavadinimų generavimas',
          hint: 'Sesijų pavadinimai'
        },
        curator: {
          label: 'Kuratorius',
          hint: 'Įgūdžių naudojimo peržiūra'
        }
      },
      moaDesc:
        'Konfigūruokite pavadintus nustatymus, kurie rodomi kaip modeliai „Mixture of Agents“ teikėjo srityje. Agregatorius yra veikiantis modelis — jis atlieka kiekvieną įrankių ciklo žingsnį, o didžioji vykdymo dalis sąskaitojama jo teikėjui.',
      staleAux: (count, names, provider) =>
        `${count} pagalbinė užduotis${count === 1 ? '' : 's'} (${names}) vis dar vykdoma ${provider}, o ne jūsų pagrindiniame modelyje.`,
      otherProviders: 'kiti teikėjai',
      setDefault: 'Nustatyti pagal nutylėjimą',
      addPreset: 'Pridėti nustatymą',
      addReference: 'Pridėti atskaitos modelį',
      aggregator: 'Agregatorius'
    },
    providers: {
      connectAccount: 'Prijungti paskyrą',
      haveApiKey: 'Turite API raktą?',
      intro:
        'Prisijunkite su prenumerata — nereikia kopijuoti API rakto. OpenAmer atlieka prisijungimą naršyklėje už jus, čia pat programoje.',
      connected: 'Prijungta',
      collapse: 'Sutraukti',
      connectAnother: 'Prijungti kitą teikėją',
      otherProviders: 'Kiti teikėjai',
      disconnect: 'Atjungti',
      disconnectInTerminal: 'Atjungti (terminale paleidžia pašalinimo komandą)',
      removeConfirm: provider => `Pašalinti ${provider}?`,
      removeExternalGeneric: provider => `${provider} valdomas per savo CLI — pašalinkite jį ten.`,
      removeKeyManaged: provider => `${provider} sukonfigūruotas naudojant API raktą. Pašalinkite jį iš API raktų.`,
      removeTerminalConfirm: (provider, command) =>
        `Atjungti ${provider}? Tai terminale paleidžia "${command}", kad išvalytų kredencialus.`,
      removeTerminalRunning: provider => `Vykdomas ${provider} atsijungimas terminale…`,
      removedTitle: 'Paskyra pašalinta',
      removedMessage: provider => `${provider} buvo pašalinta.`,
      failedRemove: provider => `Nepavyko pašalinti ${provider}`,
      noProviderKeys: 'Nėra pasiekiamų teikėjų API raktų.',
      searchKeys: 'Ieškoti teikėjų…',
      noKeysMatch: 'Nėra teikėjų, atitinkančių jūsų paiešką.',
      localEndpoint: {
        title: 'Vietinis / tinkintas galinis taškas',
        description:
          'Nukreipkite OpenAmer į bet kurį su OpenAI suderinamą galinį tašką (Zyphra, vLLM, llama.cpp, Ollama ir kt.).'
      },
      loading: 'Krauniami teikėjai...'
    },
    sessions: {
      loading: 'Kraunamos archyvuotos sesijos…',
      archivedTitle: 'Archyvuotos sesijos',
      archivedIntro:
        'Archyvuoti pokalbiai paslėpti nuo šoninės juostos, bet joje lieka visi jų pranešimai. Ctrl/⌘-spustelėkite pokalbį šoninėje juostoje, kad jį archyvuotumėte.',
      emptyArchivedTitle: 'Nėra archyvuotų',
      emptyArchivedDesc: 'Archyvuokite pokalbį, kad jis būtų paslėptas čia.',
      unarchive: 'Atarchyvuoti',
      deletePermanently: 'Ištrinti negrįžtamai',
      messages: count => `${count} ${count === 1 ? 'žinutė' : 'žinutės'}`,
      restored: 'Atkurta',
      deleteConfirm: title => `Negrįžtamai ištrinti "${title}"? Šio veiksmo atšaukti nebus galima.`,
      autoArchiveTitle: 'Automatiškai archyvuoti neveiklias pokalbius',
      autoArchiveDesc:
        'Automatiškai archyvuokite pokalbius, kuriuos ilgą laiką neatidarėte. Prisegti pokalbiai niekada nearchyvuojami ir niekas neištrinama — archyvuoti pokalbiai tiesiog perkeliami čia.',
      autoArchiveDaysLabel: 'Archyvuoti po',
      autoArchiveDaysUnit: 'dienų neveiklumo',
      autoArchiveFailed: 'Nepavyko atnaujinti automatinio archyvavimo',
      defaultDirTitle: 'Numatytoji projekto direktorija',
      defaultDirDesc:
        'Naujos sesijos pradedamos šiame aplanke, jei nepasirinksite kito. Palikite neapibrėžtą, kad būtų naudojamas jūsų namų katalogas.',
      defaultDirUpdated:
        'Numatytoji projekto direktorija atnaujinta — pradėkite naują pokalbį (Ctrl/⌘+N), kad ji pradėtų veikti',
      defaultsTo: label => `Numatytoji reikšmė yra ${label}.`,
      change: 'Keisti',
      choose: 'Pasirinkti',
      clear: 'Išvalyti',
      notSet: 'Nenustatyta',
      failedLoad: 'Nepavyko įkelti archyvuotų sesijų',
      unarchiveFailed: 'Nepavyko išarchyvuoti',
      deleteFailed: 'Nepavyko ištrinti',
      updateDirFailed: 'Nepavyko atnaujinti numatytosios direktoriajos',
      clearDirFailed: 'Nepavyko išvalyti numatytosios direktoriajos'
    },
    toolsets: {
      loadingConfig: 'Įkeliama konfigūracija',
      savedTitle: 'Prisijungimo duomenys išsaugoti',
      savedMessage: key => `${key} atnaujintas.`,
      removedTitle: 'Prisijungimo duomenys pašalinti',
      removedMessage: key => `${key} pašalintas.`,
      failedSave: key => `Nepavyko išsaugoti ${key}`,
      failedRemove: key => `Nepavyko pašalinti ${key}`,
      failedReveal: key => `Nepavyko atskleisti ${key}`,
      removeConfirm: key => `Pašalinti ${key} iš .env?`,
      set: 'Nustatyti',
      notSet: 'Nenustatyta',
      selectedTitle: 'Pasirinktas teikėjas',
      selectedMessage: provider => `${provider} dabar aktyvus.`,
      failedSelect: provider => `Nepavyko pasirinkti ${provider}`,
      failedLoad: 'Nepavyko įkelti įrankio konfigūracijos',
      noProviderOptions:
        'Šis įrankių rinkinys neturi teikėjų parinkčių — įjunkite jį, ir jis veiks su esama konfigūracija.',
      noProviders: 'Šiuo metu šiam įrankių rinkiniui nėra pasiekiamų teikėjų.',
      ready: 'Paruošta',
      needsSignIn: 'Reikia prisijungti',
      needsSetup: 'Reikia nustatyti',
      openamerIncluded: 'Įtraukta į OpenAmer prenumeratą — prisijunkite prie OpenAmer Portal, kad aktyvuotumėte.',
      openamerAuthNeededTitle: 'Prisijungti prie OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} išsaugota, bet nebus aktyvuota, kol neprisijungsite prie OpenAmer Portal.`,
      openamerAuthSignIn: 'Prisijungti',
      openamerAuthDoneTitle: 'OpenAmer Portal prijungtas',
      openamerAuthDoneMessage: 'Jūsų prenumeratos backendai dabar aktyvūs.',
      openamerAuthFailed: 'Prisijungimas prie OpenAmer Portal nebuvo užbaigtas',
      noApiKeyRequired: 'Nereikia API rakto.',
      postSetupHint: step =>
        `Šiam backendui reikia vienkartinio įdiegimo (${step}). Veikia šiame kompiuteryje — gali užtrukti kelias minutes.`,
      postSetupInstalledHint: 'Įdiegta. Paleiskite nustatymą iš naujo tik jei kažkas neveikia.',
      postSetupRun: 'Paleisti nustatymą',
      postSetupRerun: 'Paleisti nustatymą iš naujo',
      postSetupInstalled: 'Įdiegta',
      postSetupRunning: 'Diegiama…',
      postSetupStarting: 'Paleidžiama…',
      postSetupCompleteTitle: 'Nustatymas baigtas',
      postSetupCompleteMessage: step => `${step} įdiegta.`,
      postSetupErrorTitle: 'Nustatymas baigtas su klaidomis',
      postSetupErrorMessage: step => `Patikrinkite ${step} žurnalą.`,
      postSetupFailed: step => `Nepavyko paleisti ${step} sąrankos`,
      webSearchActive: backend => `Paieška: ${backend}`,
      webExtractActive: backend => `Išgauti: ${backend}`,
      webCapabilityUnset: 'nenustatyta',
      webUseForSearch: 'Naudoti paieškai',
      webUseForExtract: 'Naudoti išgavimui',
      webUsedForSearch: 'Paieškos sistema',
      webUsedForExtract: 'Išgavimo sistema',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} dabar tvarko žiniatinklio funkciją: ${capability}.`,
      failedSelectCapability: provider => `Nepavyko nustatyti ${provider}`,
      loadingModels: 'Įkeliamas modelių katalogas...',
      modelSectionTitle: 'Modelis',
      modelCount: count => `${count} ${count === 1 ? 'modelis' : 'modeliai'}`,
      modelInUse: 'Naudojamas',
      modelDefault: 'numatytasis',
      modelInactiveHint: 'Pirmiausia pasirinkite šį vykdymo komponentą, kad pakeistumėte jo modelį.',
      modelSelectedTitle: 'Modelis pasirinktas',
      modelSelectedMessage: model => `${model} taikoma naujoms sesijoms.`,
      failedSelectModel: model => `Nepavyko pasirinkti ${model}`,
      terminalBackend: {
        sectionTitle: 'Vykdymo komponentas',
        loading: 'Tikrinami vykdymo komponentai…',
        failedLoad: 'Nepavyko įkelti terminalo komponentų',
        ready: 'Paruošta',
        needsSetup: 'Reikia nustatymo',
        unavailable: 'Neprieinama',
        inUse: 'Naudojamas',
        selectedTitle: 'Komponentas pasirinktas',
        selectedMessage: backend => `Terminalo komandos dabar vykdomos per ${backend}. Taikoma naujoms sesijoms.`,
        failedSelect: backend => `Nepavyko pasirinkti ${backend}`,
        needsSetupHint: 'Šį komponentą galite pasirinkti dabar — komandos neveiks, kol nebus baigtas nustatymas.'
      }
    },
    customEndpoints: {
      title: 'Pasirinktiniai galiniai taškai',
      delete: 'Ištrinti galinį tašką',
      emptyTitle: 'Nėra pasirinktinių galinių taškų',
      emptyDesc: 'Žemiau pridėkite su OpenAI suderinamą galinį tašką.',
      providerId: 'Tiekėjo ID',
      endpointUrl: 'Galinio taško URL',
      defaultModel: 'Numatytasis modelis',
      apiKey: 'API raktas',
      useForNewChats: 'Naudoti naujiems pokalbiams',
      discover: 'Rasti modelius',
      newEndpoint: 'Naujas galinis taškas'
    },
    computerUse: {
      checking: 'Tikrinama kompiuterio valdymo būsena…',
      installHint: 'Įdiekite žemiau esantį cua-driver backend, kad galėtumete valdyti šį kompiuterį.',
      screenRecording: 'Ekrano įrašymas',
      driverHealth: 'Tvarkiklio būsena',
      ready: 'Kompiuterio valdymas paruoštas. Paprašykite agento užfiksuoti programą ir spustinėti aplinkui.'
    },
    uninstall: {
      dangerZone: 'Pavojinga zona',
      confirm: 'Patvirtinkite pašalinimą',
      action: 'Pašalinti OpenAmer',
      guiTitle: 'Pašalinti tik „Chat GUI“',
      guiDesc: 'Pašalinkite šią darbalaukio programą. OpenAmer agentas, jūsų konfigūracija ir pokalbiai lieka.',
      guiConsequence: 'darbalaukio „Chat GUI“ (ši programa ir jos duomenys)',
      liteTitle: 'Pašalinti GUI + agentą, išlaikyti mano duomenis',
      liteDesc:
        'Pašalinkite programą ir OpenAmer agentą, bet išlaikykite konfigūraciją, pokalbius ir slaptuosius raktus, kad galėtumete vėl įdiegti.',
      liteConsequence: '„Chat GUI“ ir OpenAmer agentas (konfigūracija, pokalbiai ir slaptieji raktai išlaikomi)',
      fullTitle: 'Pašalinti viską',
      fullDesc:
        'Pašalinkite programą, agentą ir visus naudotojo duomenis – konfigūraciją, pokalbius, suplanuotas užduotis, slaptuosius raktus, žurnalus.',
      fullConsequence:
        'VISKĄ – „Chat GUI“, OpenAmer agentas ir visa jūsų konfigūracija, pokalbiai, slaptieji raktai bei žurnalai'
    },
    billingUi: {
      threshold: 'Slenkstis',
      thresholdAria: 'Automatinio papildymo slenkstis',
      reloadTo: 'Papildyti iki',
      reloadToAria: 'Automatinio papildymo tikslinis kiekis',
      turnOffQuestion: 'Išjungti automatinį papildymą?',
      turnOff: 'Išjungti',
      disable: 'Išjungti',
      openVerification: 'Atidaryti patvirtinimo puslapį',
      dismiss: 'Atmesti',
      waiting: 'Laukiama patvirtinimo nuorodos…',
      verifyToContinue: 'Patvirtinkite, kad tęstumėte',
      openPortal: 'Atidaryti portalą',
      currentPlan: 'Dabartinis planas',
      scheduled: 'Suplanuota',
      downgrade: 'Sumažinti planą',
      backToBilling: 'Atgal į atsiskaitymus',
      plans: 'Planai',
      noPlans: 'Šiuo metu nėra planų, į kuriuos galima pereiti.',
      tryAgain: 'Bandyti dar kartą'
    },
    memoryProvider: {
      loadFailed: error => `Nepavyko įkelti atminties teikėjo nustatymų: ${error}`,
      retry: 'Bandyti dar kartą',
      loading: 'Įkeliami atminties teikėjo nustatymai...',
      settingsTitle: label => `${label} nustatymai`,
      pillSet: label => `${label} nustatyta`,
      pillUnset: label => `${label} nenustatyta`,
      fullConfig: 'Visa konfigūracija…'
    }
  },
  skills: {
    tabSkills: 'Įgūdžiai',
    tabToolsets: 'Įrankiai',
    tabMcp: 'MCP',
    tabHub: 'Naršyti hubą',
    all: 'Visi',
    searchSkills: 'Ieškoti įgūdžių...',
    searchToolsets: 'Ieškoti įrankių...',
    refresh: 'Atnaujinti įgūdžius',
    refreshing: 'Atnaujinami įgūdžiai',
    loading: 'Įkeliamos galimybės...',
    noSkillsTitle: 'Įgūdžių nerasta',
    noSkillsDesc: 'Išbandykite platesnę paiešką ar kitą kategoriją.',
    noToolsetsTitle: 'Įrankių rinkinių nerasta',
    noToolsetsDesc: 'Išbandykite platesnę paieškos užklausą.',
    noDescription: 'Nėra aprašymo.',
    configured: 'Sukonfigūruota',
    needsKeys: 'Reikia raktų',
    visionModelHint:
      'Vaizdo atpažinimas naudoja jūsų pagalbinio modelio konfigūraciją — vaizdams tinkamas modelis pasirenkamas ten, o ne pagal tiekėją čia.',
    visionModelLink: 'Pasirinkite vaizdo modelį: Nustatymai → Modeliai',
    toolsetsEnabled: (enabled, total) => `Įjungta įrankių rinkinių: ${enabled}/${total}`,
    configureToolset: label => `Konfigūruoti ${label}`,
    toggleToolset: label => `Perjungti ${label} įrankių rinkinį`,
    skillsLoadFailed: 'Nepavyko įkelti įgūdžių',
    toolsetsRefreshFailed: 'Nepavyko atnaujinti įrankių rinkinių',
    skillEnabled: 'Įgūdis įjungtas',
    skillDisabled: 'Įgūdis išjungtas',
    toolsetEnabled: 'Įrankių rinkinys įjungtas',
    toolsetDisabled: 'Įrankių rinkinys išjungtas',
    appliesToNewSessions: name => `${name} taikoma naujoms sesijoms.`,
    failedToUpdate: name => `Nepavyko atnaujinti ${name}`,
    sortMostUsed: 'Dažniausiai naudojami',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Dažniausiai naudojami',
    sortLeastUsedAsc: '↑ Rečiausiai naudojami',
    enableAll: 'Įjungti visus',
    disableAll: 'Išjungti visus',
    disableUnused: 'Išjungti nenaudojamus',
    bulkUpdated: count => `Atnaujinta ${count} ${count === 1 ? 'elementas' : 'elementai'} naujoms sesijoms.`,
    bulkNoChange: 'Nėra ką keisti.',
    usageCount: count => `naudota ${count}×`,
    provenance: {
      agent: 'Išmokta',
      bundled: 'Integruota',
      hub: 'Centras'
    },
    emptyNoneFound: noun => `Nerasta ${noun}`,
    emptyNothingMatches: query => `Nieko neatitinka “${query}”.`,
    emptyNoneAvailable: noun => `Kol kas nėra ${noun}.`,
    changesApplyNewSessions: 'Pakeitimai taikomi naujoms sesijoms.',
    skillUpdated: 'Įgūdis atnaujintas',
    edit: 'Redaguoti',
    archive: 'Archyvuoti',
    skillArchivedTitle: 'Įgūdis archyvuotas',
    skillArchivedMessage: 'Galima atkurti naudojant openamer curator restore.',
    hub: {
      searchPlaceholder: 'Ieškoti įgūdžių centre',
      search: 'Ieškoti',
      searching: 'Ieškoma...',
      connectingHubs: 'Jungiamasi prie įgūdžių centrų...',
      connectedHubs: 'Prijungti centrai:',
      featured: 'Rekomenduojami įgūdžiai',
      landingHint:
        'Ieškokite centre, kad peržiūrėtumėte įdiegiamus įgūdžius iš oficialaus indekso, GitHub ir bendruomenės šaltinių.',
      noResults: 'Centre nerasta atitinkančių įgūdžių.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultatas' : 'rezultatai'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Baigėsi laikas: ${sources}`,
      installed: 'Įdiegta',
      install: 'Įdiegti',
      installing: 'Įdiegiama...',
      uninstall: 'Pašalinti',
      uninstalling: 'Pašalinama...',
      updateAll: 'Atnaujinimas įdiegtas',
      updating: 'Atnaujinama...',
      preview: 'Peržiūra',
      scan: 'Skenuoti',
      scanning: 'Skenuojama...',
      close: 'Uždaryti',
      files: 'Failai',
      noReadme: 'Šis įgūdis neturi SKILL.md peržiūros.',
      trust: {
        builtin: 'įtaisytasis',
        trusted: 'patikimas',
        community: 'bendruomenės'
      },
      verdictSafe: 'Saugu',
      verdictCaution: 'Atsargiai',
      verdictDangerous: 'Pavojinga',
      policyAllow: 'Leidžiama įdiegti',
      policyAsk: 'Peržiūrėti prieš įdiegiant',
      policyBlock: 'Įdiegimas užblokuotas pagal politiką',
      findings: count => `${count} ${count === 1 ? 'radinys' : 'radiniai'}`,
      noFindings: 'Saugumo problemų nerasta.',
      installStarted: name => `Įdiegiama ${name}...`,
      uninstallStarted: name => `Šalinama ${name}...`,
      updateStarted: 'Atnaujinami įdiegti įgūdžiai...',
      actionFailed: 'Įgūdžio veiksmas nepavyko',
      actionLog: 'Veiksmų žurnalas',
      loadFailed: 'Nepavyko įkelti įgūdžių centro',
      previewFailed: 'Nepavyko peržiūrėti įgūdžio',
      scanFailed: 'Saugumo patikra nepavyko',
      searchFailed: 'Centro paieška nepavyko'
    },
    tabPlugins: 'Pluginai',
    searchPlugins: 'Ieškoti pluginų...',
    pluginsCount: n => `${n} įskiepių`,
    pluginsEmptyTitle: 'Pluginų nerasta',
    pluginsEmptyDesc: 'Įdinkite vieną iš Git repozitoriaus aukščiau — agento pluginai veikia tik įjungti.',
    pluginsNoMatch: 'Paieškos rezultatai tušti',
    pluginsLoadFailed: 'Nepavyko įkelti pluginų',
    pluginsInstall: 'Įdiegti',
    pluginsInstallOk: name => `Pluginas "${name}" įdiegtas`,
    pluginsInstallFailed: 'Įdiegimas nepavyko',
    pluginsInstallPlaceholder: 'savininkas/repo arba https://github.com/savininkas/repo',
    pluginsRescan: 'Pakartoti skeningą',
    pluginsRescanFailed: 'Pakartoto skeningo klaida',
    pluginsStatusDisabled: 'išjungta',
    pluginsStatusEnabled: 'įjungta',
    pluginsSearchFailed: 'GitHub paieškos klaida',
    pluginsDiscoverAction: query => `Ieškoti "${query}" GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} saugyklų, pažymėtų openamer-plugin, pagal "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub rasta nieko pagal "${query}" — paieška randa tik repozitorijus su openamer-plugin tema, o neautentifikuota GitHub paieška turi ribojimų. Vietoj to aukščiau įveskite tikslų savininką/repo.`,
    pluginsStatusInactive: 'neaktyvus',
    pluginsToggleFailed: 'Nepavyko pakeisti plugino būsenos'
  },
  starmap: {
    title: 'Atminties grafikas',
    subtitle: (nodes, clusters) => `${nodes} įgūdžių per ${clusters} kategorijas`,
    close: 'Uždaryti atminties grafiką',
    refresh: 'Atnaujinti',
    memory: 'Atmintis',
    filterAll: 'Visi',
    filterUsed: 'Naudota',
    filterLearned: 'Išmokta',
    viewGraph: 'Grafas',
    loadFailed: 'Nepavyko įkelti atminties grafo',
    loading: 'Įkeliama…',
    emptyTitle: 'Dar nieko neišmokta',
    emptyDesc: 'Kai OpenAmer kaupia įgūdžius ir atsiminimus jūsų darbui, jie rodomi čia.',
    share: 'Bendrinti žemėlapį',
    shareHint:
      'Nukopijuokite kodą šiam žemėlapiui bendrinti arba įklijuokite kodą įkėlimui. Jame yra tik išdėstymas, o ne jūsų atminties ar įgūdžių tekstas.',
    shareTitle: 'Importuoti / eksportuoti žemėlapį',
    sharePlaceholder: 'Įklijuokite žemėlapio kodą…',
    copy: 'Kopijuoti žemėlapio kodą',
    copied: 'Nukopijuota!',
    importMap: 'Importuoti žemėlapį',
    importBtn: 'Įkelti',
    importEmpty: 'Įklijuokite žemėlapio kodą, kad įkeltumėte.',
    importSuccess: nodes => `Įkelta žemėlapiu su ${nodes} ${nodes === 1 ? 'mazgas' : 'mazgai'}.`,
    importedBadge: 'importuotas žemėlapis',
    resetToMine: 'Grįžti į mano žemėlapį'
  },
  agents: {
    close: 'Uždaryti agentus',
    title: 'Sukurti medį',
    subtitle: 'Einamojo ėjimo tiesioginė subagentų veikla.',
    emptyTitle: 'Nėra aktyvių subagentų',
    emptyDesc: 'Kai ėjimas perduoda darbą, vaikiniai agentai čia transliuoja savo pažangą.',
    running: 'Vykdoma',
    failed: 'Nepavyko',
    done: 'Baigta',
    streaming: 'Transliavimas',
    files: 'Failai',
    moreFiles: count => `+${count} daugiau failų`,
    delegation: index => `Delegavimas ${index}`,
    workers: count => `${count} darbuotojų`,
    workersActive: count => `${count} aktyvūs`,
    agentsCount: count => `${count} ${count === 1 ? 'agentas' : 'agentai'}`,
    activeCount: count => `${count} aktyvūs`,
    failedCount: count => `${count} nepavyko`,
    toolsCount: count => `${count} įrankių`,
    filesCount: count => `${count} failų`,
    updatedAgo: age => `atnaujinta ${age}`,
    ageNow: 'dabar',
    ageSeconds: seconds => `prieš ${seconds} s`,
    ageMinutes: minutes => `prieš ${minutes} min.`,
    ageHours: hours => `prieš ${hours} val.`,
    ageDays: days => `prieš ${days} d.`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} žetonų`
  },
  commandCenter: {
    close: 'Uždaryti komandų centrą',
    paletteTitle: 'Komandų paletė',
    back: 'Atgal',
    searchPlaceholder: 'Ieškoti sesijų, rodinių ir veiksmų',
    goTo: 'Eiti į',
    goToSession: 'Eiti į sesiją',
    branches: 'Šakos',
    commands: 'Komandos',
    startInBranch: branch => `Naujas pokalbis ${branch}`,
    commandCenter: 'Komandų centras',
    appearance: 'Išvaizda',
    settings: 'Nustatymai',
    changeTheme: 'Keisti temą',
    changeColorMode: 'Keisti spalvų režimą…',
    pets: {
      title: 'Augintiniai',
      placeholder: 'Ieškoti augintinių…',
      loading: 'Įkeliama petdex galerija…',
      error: 'Nepavyko pasiekti petdex galerijos.',
      staleBackend:
        'Paleiskite OpenAmer iš naujo, kad galėtumėte naudoti augintinius – backendas senesnis už šią funkciją.',
      empty: 'Nėra atitinkančių augintinių.',
      turnOff: 'Išjungti',
      turnOn: 'Įjungti',
      installed: 'Įdiegta',
      generatedTag: 'Sugeneruota',
      adoptFailed: 'Nepavyko priglausti to augintinio.',
      toggleFailed: 'Nepavyko perjungti augintinio.',
      noneAvailable: 'Nėra augintinių – pasirinkite vieną žemiau, kad įdiegtumėte.'
    },
    generatePet: {
      title: 'Generuoti augintinį',
      placeholder: 'Aprašykite generuojamą augintinį…',
      promptHint: 'Įveskite aprašymą, tada spauskite Enter – bus paruošti keturi variantai.',
      readyHint: 'Spauskite Enter, kad pagal aprašymą būtų paruošti keturi variantai.',
      generate: 'Generuoti',
      generating: 'Generuojama…',
      retry: 'Bandyti dar kartą',
      hatch: 'Išperinti',
      spawning: 'Kuriama…',
      hatching: 'Jūsų augintinis perisi…',
      hatchingSub: 'Suteikiame jam gyvybę…',
      hatched: 'Išsirito!',
      hatchRow: (_state, done, total) => `Braižomas kadras ${done} iš ${total}…`,
      hatchComposing: 'Sudedame dėlionę…',
      hatchSaving: 'Beveik baigta…',
      namePlaceholder: 'Pavadinkite savo augintinį',
      staleBackend: 'Atnaujinkite OpenAmer, kad galėtumėte generuoti augintinius.',
      backgroundHint: 'Galite uždaryti — OpenAmer praneš, kai bus baigta.',
      slowProviderHint: 'Tai gali užtrukti kelias minutes',
      remix: 'Remiksas',
      remixConfirmTitle: 'Perdirbti šią išvaizdą?',
      remixConfirmBody:
        'Taip sugeneruojamas naujas juodraščių rinkinys, naudojant šį kaip pradinį tašką. Tai gali užtrukti kelias minutes.',
      genericError: 'Generavimas nepavyko — bandykite dar kartą arba pasirinkite pasiūlymą.',
      referenceImageTooLarge: 'Nuorodos vaizdas per didelis. Naudokite mažesnį nei 16 MB.',
      referenceImageInvalid: 'Nepavyko perskaityti to nuorodos vaizdo. Bandykite PNG, JPG, WebP arba GIF.',
      adopt: 'Įvaikinti',
      startOver: 'Pradėti iš naujo'
    },
    installTheme: {
      title: 'Diegti temą…',
      pageTitle: 'Diegti temą',
      placeholder: 'Ieškoti VS Code Marketplace...',
      loading: 'Ieškoma Marketplace...',
      error: 'Nepavyko pasiekti Marketplace.',
      empty: 'Nėra tinkamų temų.',
      install: 'Įdiegti',
      installing: 'Diegiama...',
      installed: 'Įdiegta',
      installs: count => `${count} diegimų`
    },
    settingsFields: 'Nustatymų laukai',
    mcpServers: 'MCP serveriai',
    archivedChats: 'Archyvuoti pokalbiai',
    sections: {
      maintenance: 'Priežiūra',
      sessions: 'Sesijos',
      system: 'Sistema',
      usage: 'Naudojimas'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, atsarginės kopijos, kuratorius ir atminties duomenys',
      sessions: 'Ieškoti ir tvarkyti sesijas',
      system: 'Būsena, žurnalai ir sistemos veiksmai',
      usage: 'Žetonų, išlaidų ir įgūdžių aktyvumas laikui bėgant'
    },
    nav: {
      newChat: {
        title: 'Nauja sesija',
        detail: 'Pradėti naują sesiją'
      },
      settings: {
        title: 'Nustatymai',
        detail: 'Konfigūruoti OpenAmer darbalaukį'
      },
      skills: {
        title: 'Galimybės',
        detail: 'Įgūdžiai, įrankiai ir MCP serveriai'
      },
      messaging: {
        title: 'Žinutės',
        detail: 'Nustatyti Telegram, Slack, Discord ir daugiau'
      },
      artifacts: {
        title: 'Artefaktai',
        detail: 'Naršyti sugeneruotus rezultatus'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sesijų skydelis',
        detail: 'Ieškoti, prisegti ir tvarkyti sesijas'
      },
      system: {
        title: 'Sistemos skydelis',
        detail: 'Šliuzo būsena, žurnalai, paleisti iš naujo / atnaujinti'
      },
      usage: {
        title: 'Naudojimo skydelis',
        detail: 'Žetonų, kainos ir įgūdžių aktyvumas'
      }
    },
    providerNavigate: 'Naviguoti',
    providerSessions: 'Sesijos',
    refresh: 'Atnaujinti',
    refreshing: 'Atnaujinama...',
    noResults: 'Atitinkančių rezultatų nerasta.',
    pinSession: 'Prisegti sesiją',
    unpinSession: 'Atsegti sesiją',
    exportSession: 'Eksportuoti sesiją',
    deleteSession: 'Ištrinti sesiją',
    noSessions: 'Dar nėra sesijų.',
    gatewayRunning: 'Pranešimų šliuzas veikia',
    gatewayStopped: 'Pranešimų šliuzas sustabdytas',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktyvios sesijos ${count}`,
    restartGateway: 'Perkrauti šliuzą',
    gatewayRestartFailed: 'Šliuzo perkrovimas nepavyko.',
    updateOpenAmer: 'Atnaujinti OpenAmer',
    actionRunning: 'veikia',
    actionDone: 'atlikta',
    actionFailed: 'nepavyko',
    actionStartedWaiting: 'Veiksmas pradėtas, laukiama būsenos...',
    loadingStatus: 'Įkeliama būsena...',
    recentLogs: 'Naujausi žurnalai',
    noLogs: 'Žurnalų dar neįkelta.',
    days: count => `${count}d.`,
    statSessions: 'Sesijos',
    statApiCalls: 'API užklausos',
    statTokens: 'Žetonai į/iš',
    statCost: 'Apytikrė kaina',
    actualCost: cost => `faktinė ${cost}`,
    loadingUsage: 'Įkeliama naudojimo statistika...',
    noUsage: period => `Nėra naudojimo per pastarąsias ${period} dienų.`,
    retry: 'Bandyti dar kartą',
    dailyTokens: 'Dienos žetonai',
    input: 'įvestis',
    output: 'išvestis',
    noDailyActivity: 'Nėra dienos aktyvumo.',
    topModels: 'Populiariausi modeliai',
    noModelUsage: 'Modelių naudojimo dar nėra.',
    topSkills: 'Populiariausi įgūdžiai',
    noSkillActivity: 'Įgūdžių aktyvumo dar nėra.',
    actions: count => `${count} veiksmų`,
    logFile: 'Žurnalo failas',
    logLevel: 'Lygis',
    logSearchPlaceholder: 'Filtruoti žurnalo eilutes...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Paleisti diagnostiką',
      doctorDesc: 'Patikrinti diegimą, konfigūraciją ir tiekėjus',
      securityAudit: 'Saugumo auditas',
      securityAuditDesc: 'Skenuoti konfigūraciją ir įgūdžius dėl rizikingų nustatymų',
      backup: 'Sukurti atsarginę kopiją',
      backupDesc: 'Suspausti konfigūraciją, atsiminimus, įgūdžius ir sesijas',
      debugShare: 'Derinimo bendrinimas',
      debugShareDesc:
        'Įkelkite apvalytą ataskaitą ir žurnalus, gaukite bendrinamas nuorodas (automatiškai ištrinama po 6 val.)',
      debugShareRunning: 'Įkeliama derinimo ataskaita...',
      debugShareLinks: 'Bendrinimo nuorodos',
      debugShareFailed: 'Derinimo bendrinimas nepavyko',
      copyLink: 'Kopijuoti nuorodą',
      linkCopied: 'Nuoroda nukopijuota',
      curator: 'Įgūdžių kuratorius',
      curatorDesc: 'Foninė peržiūra, kuri archyvuoja pasenusius agento sukurtus įgūdžius',
      curatorPaused: 'Pristabdyta',
      curatorActive: 'Aktyvus',
      curatorDisabled: 'Išjungta',
      curatorLastRun: when => `Paskutinis paleidimas ${when}`,
      curatorNeverRan: 'Niekada nepaleista',
      pause: 'Pristabdyti',
      resume: 'Tęsti',
      runNow: 'Paleisti dabar',
      memoryData: 'Atminties duomenys',
      memoryDataDesc: 'Įtaisytieji atminties failai įterpiami į kiekvieną sesiją',
      memoryProvider: name => `Aktyvus teikėjas: ${name}`,
      builtinMemory: 'įtaisytas',
      memoryFile: 'Agento atmintis (MEMORY.md)',
      userFile: 'Naudotojo profilis (USER.md)',
      bytes: size => size,
      empty: 'tuščia',
      resetMemory: 'Išvalyti atmintį',
      resetUser: 'Išvalyti profilį',
      resetAll: 'Išvalyti abu',
      resetConfirm: target => `Ištrinti ${target}? Šio veiksmo atšaukti negalima.`,
      resetDone: files => `Ištrinta ${files}.`,
      resetFailed: 'Nepavyko išvalyti atminties',
      actionStarted: name => `${name} paleista — sekamas žurnalas...`,
      actionFailed: name => `Nepavyko paleisti ${name}`,
      running: 'Veikia...',
      viewLog: 'Veiksmų žurnalas'
    }
  },
  messaging: {
    search: 'Ieškoti pranešimų...',
    loading: 'Įkeliamos pranešimų platformos...',
    loadFailed: 'Nepavyko įkelti pranešimų platformų',
    states: {
      connected: 'Prijungta',
      connecting: 'Prijungimas',
      disabled: 'Išjungta',
      fatal: 'Klaida',
      gateway_stopped: 'Pranešimų šliuzas sustabdytas',
      not_configured: 'Reikia nustatyti',
      pending_restart: 'Reikia paleisti iš naujo',
      retrying: 'Bandoma dar kartą',
      startup_failed: 'Nepavyko paleisti'
    },
    unknown: 'Nežinoma',
    hintPendingRestart: 'Kad pakeitimas įsigalėtų, paleiskite šliuzą iš naujo statuso juostoje.',
    hintGatewayStopped: 'Kad prisijungtumėte, paleiskite šliuzą statuso juostoje.',
    credentialsSet: 'Prisijungimo duomenys nustatyti',
    needsSetup: 'Reikia nustatyti',
    gatewayStopped: 'Pranešimų šliuzas sustabdytas',
    getCredentials: 'Gaukite prisijungimo duomenis',
    openSetupGuide: 'Atidaryti nustatymų vadovą',
    required: 'Būtina',
    recommended: 'Rekomenduojama',
    advanced: count => `Išplėstinis (${count})`,
    noTokenNeeded:
      'Šiai platformai čia nereikia ženklo. Naudokite aukščiau esantį nustatymų vadovą, tada įjunkite ją žemiau.',
    enabled: 'Įjungta',
    disabled: 'Išjungta',
    unsavedChanges: 'Neišsaugoti pakeitimai',
    saving: 'Išsaugoma...',
    saveChanges: 'Išsaugoti pakeitimus',
    saved: 'Išsaugota',
    replaceValue: 'Pakeisti dabartinę reikšmę',
    openDocs: 'Atidaryti dokumentaciją',
    clearField: key => `Išvalyti ${key}`,
    enableAria: name => `Įjungti ${name}`,
    disableAria: name => `Išjungti ${name}`,
    platformEnabled: name => `${name} įjungta`,
    platformDisabled: name => `${name} išjungta`,
    restartToApply: 'Šis pakeitimas įsigalios iš naujo paleidus šliuzą.',
    setupSaved: name => `${name} sąranka išsaugota`,
    restartToReconnect: 'Nauji prisijungimo duomenys įsigalios iš naujo paleidus šliuzą.',
    keyCleared: key => `${key} išvalyta`,
    setupUpdated: name => `${name} sąranka atnaujinta.`,
    failedUpdate: name => `Nepavyko atnaujinti ${name}`,
    failedSave: name => `Nepavyko išsaugoti ${name}`,
    failedClear: key => `Nepavyko išvalyti ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Roboto prieigos raktas',
        help: 'Sukurkite botą su @BotFather, tada įklijuokite gautą žetoną.',
        placeholder: 'Įklijuokite Telegram boto žetoną'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Leidžiami Telegram naudotojų ID',
        help: 'Rekomenduojama. Skaitmeniniai ID iš @userinfobot, atskirti kableliais. Kitaip bet kas gali parašyti jūsų botui asmeninę žinutę.'
      },
      TELEGRAM_PROXY: {
        label: 'Tarpinio serverio URL',
        help: 'Reikia tik tuose tinkluose, kur Telegram užblokuotas.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Roboto prieigos raktas',
        help: 'Sukurkite programą Discord Developer Portal, pridėkite botą ir įklijuokite jo tokeną.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Leidžiami Discord naudotojų ID',
        help: 'Rekomenduojama. Discord naudotojų ID, atskirti kableliais.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Atsakymo stilius',
        help: 'first, all arba off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Leisti visus Discord naudotojus',
        help: 'Tik kūrimui. Kai true, bet kas gali siųsti botui asmenines žinutes be leidžiamųjų sąrašo.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Pagrindinio kanalo ID',
        help: 'Kanalas, kuriame botas siunčia iniciatyvius pranešimus (cron išvestį, priminimus).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Pagrindinio kanalo pavadinimas',
        help: 'Rodomas pagrindinio kanalo pavadinimas žurnaluose ir būsenos išvestyje.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Leisti visus iMessage naudotojus',
        help: 'Kai true, praleisti BlueBubbles leidžiamųjų sąrašą.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Leisti visus Mattermost naudotojus'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Pagrindinis kanalas'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Leisti visus QQ naudotojus'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ pagrindinis kanalas',
        help: 'Numatytasis kanalas arba grupė cron pristatymui.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ pagrindinio kanalo pavadinimas'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack roboto prieigos raktas',
        help: 'Naudokite boto prieigos raktą iš OAuth & Permissions, įdiegę Slack programą.',
        placeholder: 'Įklijuokite Slack boto prieigos raktą'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack programos prieigos raktas',
        help: 'Naudokite programos lygio prieigos raktą, reikalingą Socket režimui.',
        placeholder: 'Įklijuokite Slack programos prieigos raktą'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Leidžiami Slack naudotojų ID',
        help: 'Rekomenduojama. Slack naudotojų ID, atskirti kableliais.'
      },
      MATTERMOST_URL: {
        label: 'Serverio URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Roboto prieigos raktas'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Leidžiami naudotojų ID',
        help: 'Rekomenduojama. Mattermost naudotojų ID, atskirti kableliais.'
      },
      MATRIX_HOMESERVER: {
        label: 'Namų serverio URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Prieigos raktas'
      },
      MATRIX_USER_ID: {
        label: 'Boto naudotojo ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Leidžiami Matrix naudotojų ID',
        help: 'Rekomenduojama. Naudotojų ID @user:server formatu, atskirti kableliais.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal tilto URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Veikiančio signal-cli REST tilto URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefono numeris',
        help: 'Numeris, užregistruotas jūsų signal-cli tilte.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Leidžiami Signal naudotojai',
        help: 'Rekomenduojama. Signal identifikatoriai, atskirti kableliais.'
      },
      WHATSAPP_ENABLED: {
        label: 'Įjungti WhatsApp tiltą',
        help: 'Nustatoma automatiškai toliau esančiu jungikliu. Nekeiskite, nebent žinote, kad reikia.'
      },
      WHATSAPP_MODE: {
        label: 'Tilto režimas'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Leidžiami WhatsApp naudotojai',
        help: 'Rekomenduojama. Telefono numeriai arba WhatsApp ID, atskirti kableliais.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Ieškoti webhookų...',
    loading: 'Įkeliami webhookai...',
    loadFailed: 'Nepavyko įkelti webhookų',
    subscriptions: (count: number) => `Prenumeratos (${count})`,
    hint: 'Prenumeratų pakeitimai įkeliami iš naujo iškart, kai imtuvas veikia. Išjungtos prenumeratos atmeta gaunamus įvykius.',
    empty: 'Dar nėra webhook prenumeratų.',
    disabledTitle: 'Webhook imtuvas išjungtas',
    disabledBody:
      'Webhookai yra atskira vartų platforma. Įjunkite juos čia, kad priimtumėte gaunamus HTTP įvykius; pokalbių kanalai reikalingi tik tada, kai prenumerata pristato į Telegram, Discord, Slack ar kitą kanalą.',
    enable: 'Įjungti webhookus',
    enabling: 'Įjungiama...',
    enabled: (name: string) => `Įjungta: "${name}"`,
    disabled: (name: string) => `Išjungta: "${name}"`,
    enableRow: 'Įjungti',
    disableRow: 'Išjungti',
    delete: 'Ištrinti',
    deleting: 'Ištrinama...',
    deleted: 'Webhook ištrintas',
    deleteTitle: 'Ištrinti žiniatinklio kabliuką',
    deleteDescPrefix: 'Tai visam laikui pašalins ',
    deleteDescSuffix: '. To negalima atšaukti.',
    deleteFailed: (name: string) => `Nepavyko ištrinti "${name}"`,
    toggleFailed: (name: string) => `Nepavyko atnaujinti "${name}"`,
    newSubscription: 'Nauja prenumerata',
    restarting: 'Šliuzas paleidžiamas iš naujo...',
    restartNeeded:
      'Žiniatinklio kabliukai įjungti, bet šliuzą dar reikia paleisti iš naujo, kad imtuvas galėtų pradėti veikti.',
    restartGateway: 'Paleisti šliuzą iš naujo',
    restartingGateway: 'Paleidžiama iš naujo...',
    restartFailed: (detail: string) => `Nepavyko paleisti šliuzo iš naujo${detail}`,
    enabledRestarting: 'Žiniatinklio kabliukai įjungti; šliuzas paleidžiamas iš naujo...',
    all: '(visi)',
    deliverOnly: 'tik pristatyti',
    createdTitle: 'Prenumerata sukurta',
    createdSecretHint: 'Nukopijuokite slaptąjį raktą dabar — jis rodomas tik kartą.',
    webhookUrl: 'Saityno kablio URL',
    secretOnce: 'Slaptasis raktas (rodomas kartą)',
    done: 'Atlikta',
    fieldName: 'Pavadinimas',
    fieldNamePlaceholder: 'pvz. github-push',
    fieldDescription: 'Aprašymas',
    fieldDescriptionPlaceholder: 'Ką daro šis žiniatinklio kabliukas (neprivaloma)',
    fieldEvents: 'Įvykiai',
    fieldEventsPlaceholder: 'Atskirkite kableliais; palikite tuščią, kad būtų visi',
    fieldSkills: 'Įgūdžiai',
    fieldSkillsPlaceholder: 'kirtomis atskirti įgūdžių pavadinimai (nebūtina)',
    fieldDeliver: 'Siųsti į',
    fieldDeliverOnly: 'Siųsti tik naudingąjąvą',
    fieldPrompt: 'Užklausa',
    fieldPromptPlaceholder: 'Instrukcijos agentui, kai įveikiamas šis webhook (nebūtina)',
    nameRequired: 'Pavadinimas privalomas',
    create: 'Sukurti',
    creating: 'Kuriamas...',
    created: 'Sukurta',
    createFailed: (detail: string) => `Nepavyko sukurti: ${detail}`,
    copy: 'Kopijuoti',
    deliverOptions: {
      log: 'Žurnalas',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'El. paštas',
      github_comment: 'GitHub komentaras'
    }
  },
  profiles: {
    close: 'Uždaryti profilius',
    nameHint:
      'Mažieji raidžiai, skaitmenys, brūkšniai ir apatiniai brūkšniai. Privaloma pradėti raide arba skaitmeniu.',
    title: 'Profiliai',
    count: count => `${count} ${count === 1 ? 'profilis' : 'profiliai'}`,
    search: 'Ieškoti profilių...',
    loading: 'Kraunami profiliai...',
    newProfile: 'Naujas profilis',
    allProfiles: 'Visi profiliai',
    showAllProfiles: 'Rodyti visus profilius',
    switchToProfile: name => `Perjungti į ${name}`,
    manageProfiles: 'Tvarkyti profilius…',
    actionsFor: name => `Veiksmai su ${name}`,
    color: 'Spalva…',
    colorFor: name => `Spalva, skirta ${name}`,
    setColor: color => `Nustatyti spalvą ${color}`,
    autoColor: 'Automatinė',
    noProfiles: 'Dar nėra profilių.',
    selectPrompt: 'Pasirinkite profilį, kad pamatytumėte jo informaciją.',
    refresh: 'Atnaujinti profilius',
    refreshing: 'Atnaujinami profiliai',
    default: 'numatytasis',
    skills: count => `${count} ${count === 1 ? 'įgūdis' : 'įgūdžiai'}`,
    env: 'aplinka',
    defaultBadge: 'Numatytasis',
    rename: 'Pervardyti',
    renameMenu: 'Pervardyti…',
    editSoul: 'Redaguoti SOUL.md…',
    copySetup: 'Kopijuoti sąranką',
    copying: 'Kopijuojama...',
    modelLabel: 'Modelis',
    skillsLabel: 'Įgūdžiai',
    notSet: 'Nenustatyta',
    soulDesc: 'Sistemos užklausa ir asmenybės instrukcijos, įtrauktos į šį profilį.',
    soulOptional: 'neprivaloma',
    soulPlaceholder: mode => `Šio profilio sistemos užklausa / asmenybė.
Palikite tuščią, kad išliktų ${mode} numatytasis.`,
    soulPlaceholderCloned: 'klonuotas',
    soulPlaceholderEmpty: 'tuščias',
    unsavedChanges: 'Neišsaugoti pakeitimai',
    loadingSoul: 'Įkeliama SOUL.md...',
    emptySoul: 'Tuščias SOUL.md — pradėkite rašyti asmenybę...',
    saving: 'Išsaugoma...',
    saveSoul: 'Išsaugoti SOUL.md',
    deleteTitle: 'Ištrinti profilį?',
    deleteDescPrefix: 'Bus ištrintas ',
    deleteDescMid: ' ir pašalintas jo ',
    deleteDescSuffix: ' katalogas. To negalima atšaukti.',
    deleting: 'Ištrinama...',
    createDesc: 'Profiliai – tai nepriklausomos OpenAmer aplinkos: atskira konfigūracija, įgūdžiai ir SOUL.md.',
    nameLabel: 'Pavadinimas',
    cloneFrom: 'Klonuoti iš',
    cloneFromNone: 'Nėra (tuščias)',
    cloneFromDesc: 'Nukopijuoja konfigūraciją, įgūdžius ir SOUL.md iš pasirinkto šaltinio profilio.',
    cloneFromDefault: 'Klonuoti iš numatytojo',
    cloneFromDefaultDesc: 'Nukopijuoja konfigūraciją, įgūdžius ir SOUL.md iš numatytojo profilio.',
    invalidName: hint => `Neteisingas pavadinimas. ${hint}`,
    nameRequired: 'Pavadinimas būtinas.',
    creating: 'Kuriama...',
    createAction: 'Sukurti profilį',
    renameTitle: 'Pervardyti profilį',
    renameDescPrefix: 'Pervadinimas atnaujina profilio katalogą ir visus apvalkalo scenarijus ',
    renameDescSuffix: '.',
    newNameLabel: 'Naujas pavadinimas',
    renaming: 'Pervadinama...',
    created: 'Profilis sukurtas',
    renamed: 'Profilis pervadintas',
    deleted: 'Profilis ištrintas',
    setupCopied: 'Nustatymo komanda nukopijuota',
    soulSaved: 'SOUL.md išsaugotas',
    failedLoad: 'Nepavyko įkelti profilių',
    failedDelete: 'Nepavyko ištrinti profilio',
    failedCopy: 'Nepavyko nukopijuoti nustatymo komandos',
    failedLoadSoul: 'Nepavyko įkelti SOUL.md',
    failedSaveSoul: 'Nepavyko išsaugoti SOUL.md',
    failedCreate: 'Nepavyko sukurti profilio',
    failedRename: 'Nepavyko pervadinti profilio'
  },
  cron: {
    close: 'Uždaryti cron',
    title: 'Suplanuotos užduotys',
    count: count => `${count} ${count === 1 ? 'užduotis' : 'užduotys'}`,
    search: 'Ieškoti cron užduočių...',
    loading: 'Įkeliamos cron užduotys...',
    states: {
      enabled: 'įjungta',
      scheduled: 'suplanuota',
      running: 'vykdoma',
      paused: 'pristabdyta',
      disabled: 'išjungta',
      error: 'klaida',
      completed: 'baigta'
    },
    deliveryLabels: {
      local: 'Šis kompiuteris',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'El. paštas'
    },
    scheduleLabels: {
      daily: 'Kasdien',
      weekdays: 'Darbo dienomis',
      weekly: 'Kas savaitę',
      monthly: 'Kas mėnesį',
      hourly: 'Kas valandą',
      'every-15-minutes': 'Kas 15 minučių',
      custom: 'Pasirinktinis'
    },
    scheduleHints: {
      daily: 'Kiekvieną dieną 9:00',
      weekdays: 'Nuo pirmadienio iki penktadienio 9:00',
      weekly: 'Kiekvieną pirmadienį 9:00',
      monthly: 'Pirmąją kiekvieno mėnesio dieną 9:00',
      hourly: 'Kiekvienos valandos pradžioje',
      'every-15-minutes': 'Kas 15 minučių',
      custom: 'Cron sintaksė arba natūrali kalba'
    },
    days: {
      '0': 'sekmadienis',
      '1': 'pirmadienis',
      '2': 'antradienis',
      '3': 'trečiadienis',
      '4': 'ketvirtadienis',
      '5': 'penktadienis',
      '6': 'šeštadienis',
      '7': 'sekmadienis'
    },
    dayFallback: value => `diena ${value}`,
    everyDayAt: time => `Kasdien ${time}`,
    weekdaysAt: time => `Darbo dienomis ${time}`,
    everyDayOfWeekAt: (day, time) => `Kas ${day} ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kas mėnesį ${dayOfMonth} d. ${time}`,
    topOfHour: 'Kiekvienos valandos pradžioje',
    everyHourAt: minute => `Kas valandą :${minute}`,
    newCron: 'Naujas cron',
    emptyDescNew:
      'Suplanuokite užklausą, kuri būtų vykdoma pagal cron išraišką. OpenAmer ją paleis ir pateiks rezultatus į pasirinktą paskirties vietą.',
    emptyDescSearch: 'Pabandykite platesnę paieškos užklausą.',
    emptyTitleNew: 'Suplanuotų užduočių dar nėra',
    emptyTitleSearch: 'Atitikmenų nėra',
    last: 'Paskutinis:',
    next: 'Kitas:',
    noRuns: 'Paleidimų dar nėra',
    manage: 'Tvarkyti',
    showRuns: 'Rodyti paleidimus',
    hideRuns: 'Slėpti paleidimus',
    runHistory: 'Paleidimų istorija',
    actionsFor: title => `Veiksmai, skirti ${title}`,
    actionsTitle: 'Cron užduoties veiksmai',
    resume: 'Tęsti cron',
    pause: 'Pristabdyti cron',
    resumeTitle: 'Tęsti',
    pauseTitle: 'Pristabdyti',
    triggerNow: 'Paleisti dabar',
    edit: 'Redaguoti cron',
    deleteTitle: 'Ištrinti cron užduotį?',
    deleteDescPrefix: 'Tai pašalins ',
    deleteDescSuffix: ' visam laikui. Ji nustos vykdyti iš karto.',
    deleting: 'Trinama...',
    resumed: 'Cron vėl veikia',
    paused: 'Cron pristabdytas',
    triggered: 'Cron suveikė',
    deleted: 'Cron ištrintas',
    created: 'Cron sukurtas',
    updated: 'Cron atnaujintas',
    failedLoad: 'Nepavyko įkelti cron užduočių',
    failedUpdate: 'Nepavyko atnaujinti cron užduoties',
    failedTrigger: 'Nepavyko paleisti cron užduoties',
    failedDelete: 'Nepavyko ištrinti cron užduoties',
    failedSave: 'Nepavyko išsaugoti cron užduoties',
    editTitle: 'Redaguoti cron užduotį',
    createTitle: 'Nauja cron užduotis',
    editDesc: 'Atnaujinkite grafiką, užklausą arba pristatymo tikslą. Pakeitimai įsigalios kitą kartą vykdant.',
    createDesc:
      'Suplanuokite automatiškai vykdomą užklausą. Naudokite cron sintaksę arba natūralią frazę, pvz., „kas 15 minučių“.',
    nameLabel: 'Pavadinimas',
    namePlaceholder: 'Rytinė suvestinė',
    promptLabel: 'Užklausa',
    promptPlaceholder: 'Apibendrink neskaitytas Slack gijas ir atsiųsk 5 geriausias el. paštu...',
    frequencyLabel: 'Dažnis',
    deliverLabel: 'Pristatyti į',
    deliverNeedsHomeChannel: 'pirmiausia nustatykite pagrindinį kanalą',
    modelLabel: 'Modelis',
    modelDefault: 'Numatytasis (visuotinis modelis)',
    customScheduleLabel: 'Pasirinktinis grafikas',
    customPlaceholder: '0 9 * * * arba darbo dienomis 9 val.',
    customHint: 'Cron išraiška arba frazės, pvz., „kas valandą“ arba „darbo dienomis 9 val.“.',
    optional: 'Neprivaloma',
    promptRequired: 'Užklausa būtina.',
    promptScheduleRequired: 'Užklausa ir grafikas būtini.',
    scheduleRequired: 'Grafikas būtinas.',
    scriptOnlyEditHint: 'Tik scenarijaus užduotis (be AI užklausos). Užduoties ID:',
    saveChanges: 'Išsaugoti pakeitimus',
    createAction: 'Sukurti cron',
    tabs: {
      jobs: 'Užduotys',
      blueprints: 'Šablonai'
    },
    blueprints: {
      tab: 'Šablonai',
      startFrom: 'Pradėti nuo',
      custom: 'Pasirinktinis',
      subtitle: 'Paruoštos automatizacijos',
      dialogDesc: 'Užpildykite informaciją ir suplanuokite.',
      scheduleIt: 'Suplanuoti',
      scheduling: 'Planuojama...',
      scheduled: 'Šablonas suplanuotas',
      loading: 'Įkeliami šablonai...',
      failedLoad: 'Nepavyko įkelti šablonų',
      emptyTitle: 'Nėra šablonų',
      emptyDesc: 'Šioje sistemoje nėra automatizavimo šablonų.'
    },
    runOk: 'Gerai',
    runFailed: 'Nepavyko'
  },
  artifacts: {
    search: 'Ieškoti artefaktų...',
    refresh: 'Atnaujinti artefaktus',
    refreshing: 'Atnaujinami artefaktai',
    indexing: 'Indeksuojami naujausi sesijos artefaktai',
    tabAll: 'Visi',
    tabImages: 'Vaizdai',
    tabFiles: 'Failai',
    tabLinks: 'Nuorodos',
    noArtifactsTitle: 'Artefaktų nerasta',
    noArtifactsDesc: 'Sugeneruoti vaizdai ir failų išvestys atsiras čia, kai sesijos juos sukurs.',
    failedLoad: 'Nepavyko įkelti artefaktų',
    openFailed: 'Nepavyko atidaryti',
    itemsImage: 'vaizdai',
    itemsLink: 'nuorodos',
    itemsFile: 'failai',
    itemsGeneric: 'Elementai',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} iš ${total}`,
    goToPage: (itemLabel, page) => `Eiti į ${itemLabel} puslapį ${page}`,
    colTitleLink: 'Nuorodos pavadinimas',
    colTitleFile: 'Pavadinimas',
    colTitleDefault: 'Pavadinimas / vardas',
    colLocationLink: 'URL',
    colLocationFile: 'Kelias',
    colLocationDefault: 'Vieta',
    colSession: 'Sesija',
    kindImage: 'vaizdas',
    kindFile: 'failas',
    kindLink: 'nuoroda',
    chat: 'Pokalbis',
    copyUrl: 'Kopijuoti URL',
    copyPath: 'Kopijuoti kelią'
  },
  sidebar: {
    nav: {
      'new-session': 'Nauja sesija',
      skills: 'Galimybės',
      messaging: 'Žinutės',
      artifacts: 'Artefaktai'
    },
    searchAria: 'Ieškoti sesijų',
    searchPlaceholder: 'Ieškoti sesijų…',
    clearSearch: 'Išvalyti paiešką',
    noMatch: query => `Nėra sesijų, atitinkančių “${query}”.`,
    results: 'Rezultatai',
    pinned: 'Prisegtos',
    sessions: 'Sesijos',
    cronJobs: 'Cron užduotys',
    groupAriaGrouped: 'Rodyti sesijas viename sąraše',
    groupAriaUngrouped: 'Grupuoti sesijas pagal darbo sritį',
    showProjects: 'Rodyti projektus',
    showSessions: 'Rodyti sesijas',
    groupTitleGrouped: 'Išgrupuoti sesijas',
    groupTitleUngrouped: 'Grupuoti pagal darbo sritį',
    allPinned: 'Viskas čia prisegta. Atsegkite pokalbį, kad jis būtų rodomas naujausių sąraše.',
    shiftClickHint: 'Shift-spustelėkite pokalbį, kad prisegtumėte',
    noWorkspace: 'Nėra darbo srities',
    noProject: 'Nėra projekto',
    projectEmpty: 'Dar nėra sesijų',
    noSessions: 'Dar nėra sesijų',
    projects: {
      sectionLabel: 'Projektai',
      newButton: 'Naujas projektas',
      createTitle: 'Naujas projektas',
      createDesc: 'Pavadinkite darbo sritį ir pridėkite vieną ar daugiau aplankų.',
      renameTitle: 'Pervardyti projektą',
      addFolderTitle: 'Pridėti aplanką',
      namePlaceholder: 'pvz. Skunkworks',
      foldersLabel: 'Aplankai',
      ideaLabel: 'Idėja',
      ideaPlaceholder: 'Apie ką šis projektas? (išsaugoma į IDEA.md)',
      ideaGenerate: 'Generuoti idėją',
      ideaGenerating: 'Generuojama…',
      ideaShuffle: 'Maišyti šablonus',
      noFolders: 'Dar nepridėta aplankų.',
      addFolder: 'Pridėti aplanką',
      primaryBadge: 'pagrindinis',
      removeFolder: 'Pašalinti',
      create: 'Sukurti',
      menu: 'Projekto veiksmai',
      menuRename: 'Pervadinti',
      menuAppearance: 'Išvaizda',
      noColor: 'Be spalvos',
      menuAddFolder: 'Pridėti aplanką',
      menuSetActive: 'Padaryti aktyvų',
      menuDelete: 'Ištrinti',
      reveal: 'Rodyti aplanke',
      copyPath: 'Kopijuoti kelią',
      removeFromSidebar: 'Slėpti iš šoninės juostos',
      createFailed: 'Nepavyko sukurti projekto',
      staleBackend:
        'Atnaujinkite OpenAmer backendą, kad galėtumėte kurti projektus — jūsų backendas senesnis už šią darbalaukio programą (Nustatymai → Atnaujinimai → Backendas).',
      deleteConfirm:
        'Tai pašalina išsaugotą projektą iš OpenAmer. Failai, git saugyklos ir darbo medžiai liks nepaliesti.',
      startWork: 'Naujas darbo medis',
      newWorktreeTitle: 'Naujas darbo medis',
      newWorktreeDesc: 'Pavadinkite šio darbo medžio šaką.',
      branchPlaceholder: 'pvz., mano-funkcija',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Ieškoti šakų…',
      baseBranchNone: 'Nerasta šakų',
      startWorkFailed: 'Nepavyko sukurti darbo medžio',
      convertBranch: 'Konvertuoti šaką…',
      convertBranchTitle: 'Konvertuoti šaką',
      convertBranchDesc: 'Atidarykite išgautas šakas arba sukurkite darbo medį laisvai šakai.',
      convertBranchPlaceholder: 'Ieškoti šakų…',
      convertBranchInstead: 'Konvertuoti esamą šaką',
      branchOpenExisting: 'atidaryti',
      branchSwitchHome: 'Perjungti į pradžią',
      branchCreateWorktree: 'naujas darbo medis',
      branchesLoading: 'Įkeliamos šakos…',
      noBranches: 'Nerasta šakų',
      removeWorktree: 'Pašalinti darbo medį',
      removeWorktreeFailed: 'Nepavyko pašalinti darbo medžio (neįtrauktų pakeitimų?)',
      removeWorktreeConfirm:
        'Pašalinkite jį iš git (ištrinamas darbo medžio katalogas; šaka lieka) arba tiesiog paslėpkite eilutę šoninėje juostoje ir palikite darbo medį diske.',
      removeWorktreeDirty:
        'Šis darbo medis turi neįtrauktų pakeitimų. Priverstinai pašalinkite jį (pakeitimai bus atmesti) arba tiesiog paslėpkite eilutę ir palikite jį diske.',
      forceRemove: 'Priverstinai pašalinti',
      enter: label => `Atidaryti ${label}`,
      reorder: label => `Pertvarkyti ${label}`,
      toggle: label => `Perjungti ${label} sesijas`,
      back: 'Visi projektai'
    },
    newSessionIn: label => `Nauja sesija: ${label}`,
    showMoreIn: (count, label) => `Rodyti dar ${count}: ${label}`,
    loading: 'Įkeliama…',
    loadMore: 'Įkelti daugiau',
    loadCount: step => `Įkelti dar ${step}`,
    row: {
      pin: 'Prisegti',
      unpin: 'Atsegti',
      copyId: 'Kopijuoti ID',
      export: 'Eksportuoti',
      branchFrom: 'Sukurti šaką',
      rename: 'Pervadinti',
      archive: 'Archyvuoti',
      newWindow: 'Naujas langas',
      hideTabBar: 'Slėpti skirtukų juostą',
      openInNewTab: 'Atidaryti naujame skirtuke',
      openInSplit: 'Atidaryti skaidinyje',
      copyIdFailed: 'Nepavyko nukopijuoti sesijos ID',
      actionsFor: title => `Veiksmai su ${title}`,
      sessionActions: 'Sesijos veiksmai',
      sessionRunning: 'Sesija vykdoma',
      needsInput: 'Reikia jūsų įvesties',
      waitingForAnswer: 'Laukiama jūsų atsakymo',
      finishedUnread: 'Baigta — neskaityta',
      backgroundRunning: 'Fono užduotis vykdoma',
      handoffOrigin: platform => `Perduota iš ${platform}`,
      ownedByProfile: profile => `Profilis: ${profile}`,
      renamed: 'Pervadinta',
      renameFailed: 'Pervadinti nepavyko',
      renameTitle: 'Pervadinti sesiją',
      renameDesc: 'Suteikite šiam pokalbiui įsimintiną pavadinimą. Palikite tuščią, kad išvalytumėte.',
      untitledPlaceholder: 'Sesija be pavadinimo',
      untitledChat: id => `Pokalbis ${id}`,
      ageNow: 'dabar',
      ageDay: 'd.',
      ageHour: 'val.',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Anksčiau šiandien',
      yesterday: 'Vakar',
      thisWeek: 'Anksčiau šią savaitę',
      lastWeek: 'Praėjusią savaitę',
      thisMonth: 'Anksčiau šį mėnesį'
    }
  },
  composer: {
    message: 'Žinutė',
    wakingProfile: profile => `Prabundama ${profile}…`,
    placeholderStarting: 'Paleidžiama OpenAmer...',
    placeholderReconnecting: 'Iš naujo jungiamasi prie OpenAmer…',
    placeholderFollowUp: 'Siųsti papildymą',
    newSessionPlaceholders: [
      'Ką kuriame?',
      'Duok OpenAmer užduotį',
      'Ką galvoji?',
      'Aprašyk, ko reikia',
      'Ką spręsime?',
      'Klausk ką nori',
      'Pradėk nuo tikslo'
    ],
    followUpPlaceholders: [
      'Siųsti tolesnę žinutę',
      'Pridėk daugiau konteksto',
      'Patikslink užklausą',
      'Kas toliau?',
      'Tęsk',
      'Pastūmėk toliau',
      'Koreguoti arba tęsti'
    ],
    startVoice: 'Pradėti balso pokalbį',
    queueMessage: 'Įtraukti žinutę į eilę',
    steer: 'Nukreipti dabartinį vykdymą',
    stop: 'Stabdyti',
    send: 'Siųsti',
    speaking: 'Kalbama',
    transcribing: 'Transkribuojama',
    thinking: 'Galvoja',
    muted: 'Nutildyta',
    listening: 'Klausoma',
    muteMic: 'Nutildyti mikrofoną',
    unmuteMic: 'Įjungti mikrofoną',
    stopListening: 'Nustoti klausytis ir siųsti',
    stopShort: 'Stabdyti',
    endConversation: 'Baigti balso pokalbį',
    endShort: 'Baigti',
    stopDictation: 'Stabdyti diktavimą',
    transcribingDictation: 'Transkribuojamas diktavimas',
    voiceDictation: 'Balso diktavimas',
    speakReplies: 'Skaityti atsakymus garsiai',
    stopSpeakingReplies: 'Nustoti skaityti atsakymus garsiai',
    lookupLoading: 'Ieškoma…',
    lookupNoMatches: 'Atitikmenų nėra.',
    lookupTry: 'Bandykite',
    lookupOr: 'arba',
    commonCommands: 'Dažnos komandos',
    hotkeys: 'Spartieji klavišai',
    helpFooter: 'atidaro visą skydelį · Backspace uždaro',
    commandDescs: {
      '/help': 'visas komandų + sparčiųjų klavišų sąrašas',
      '/clear': 'pradėti naują sesiją',
      '/resume': 'tęsti ankstesnę sesiją',
      '/details': 'valdyti transkripto detalumo lygį',
      '/copy': 'kopijuoti pasirinkimą arba paskutinį asistento pranešimą',
      '/quit': 'išeiti iš OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'nurodyti failus, aplankus, URL, git',
      'composer.slash': 'komandų su / paletė',
      'composer.help': 'ši trumpa pagalba (Delete uždaro)',
      'composer.sendNewline': 'siųsti · Shift+Enter naujai eilutei',
      'composer.sendQueued': 'siųsti kitą eilėje esantį ėjimą',
      'keybinds.openPanel': 'visi klaviatūros trumpiniai',
      'composer.cancel': 'uždaryti iškylantįjį langą · atšaukti vykdymą',
      'composer.history': 'perjungti iškylantįjį / istoriją'
    },
    attachUrlTitle: 'Pridėti URL',
    attachUrlDesc: 'OpenAmer atsisiųs puslapį ir įtrauks jį kaip šio karto kontekstą.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Įtraukite visą URL, pvz., ',
    attach: 'Pridėti',
    queued: count => `${count} Eilėje`,
    queuedPaused: count => `${count} Eilėje — pristabdyta`,
    attachmentOnly: 'Kartas tik su priedu',
    emptyTurn: 'Tuščias kartas',
    attachments: count => `${count} ${count === 1 ? 'priedas' : 'priedai'}`,
    editingInComposer: 'Redaguojama rašymo lauke',
    editingQueuedInComposer: 'Redaguojamas eilėje esantis kartas rašymo lauke',
    queueEdit: 'Redaguoti',
    queueSendNext: 'Kitas',
    queueSend: 'Siųsti',
    queueDelete: 'Ištrinti',
    queueResume: 'Tęsti',
    queueResumeTip: 'Pristabdyta paspaudus Stabdyti — tęsti eilėje esančių kartų siuntimą',
    queueStuckTitle: 'Eilėje esantis pranešimas neišsiųstas',
    queueStuckBody:
      'Eilėje esantis ėjimas nuolat nepavykdavo išsiųsti. Jis vis dar eilėje — bandykite siųsti dar kartą.',
    previewUnavailable: 'Peržiūra negalima',
    previewLabel: label => `Peržiūra ${label}`,
    couldNotPreview: label => `Nepavyko peržiūrėti ${label}`,
    removeAttachment: label => `Pašalinti ${label}`,
    dictating: 'Diktuojama',
    preparingAudio: 'Ruošiamas garsas',
    speakingResponse: 'Tariamas atsakymas',
    readingAloud: 'Skaitoma garsiai',
    themeSuggestions: 'Darbalaukio temų pasiūlymai',
    noMatchingThemes: 'Atitinkančių temų nėra.',
    themeTryPre: 'Bandykite ',
    themeTryPost: '.',
    attachLabel: 'Pridėti',
    files: 'Failai…',
    folder: 'Aplankas…',
    images: 'Vaizdai…',
    pasteImage: 'Įklijuoti vaizdą',
    url: 'URL…',
    promptSnippets: 'Užklausų fragmentai…',
    tipPre: 'Patarimas: įveskite ',
    tipPost: ' kad galėtumėte nurodyti failus tiesiogiai.',
    snippetsTitle: 'Užklausų fragmentai',
    snippetsDesc: 'Pasirinkite pradinę užklausą ir įterpkite ją į įvesties lauką.',
    dropFiles: 'Numeskite failus, kad pridėtumėte',
    dropSession: 'Numeskite, kad susietumėte šį pokalbį',
    snippets: {
      codeReview: {
        label: 'Kodo peržiūra',
        description: 'Patikrinkite dabartinį pakeitimą dėl regresijų, praleistų kraštinių atvejų ir trūkstamų testų.',
        text: 'Peržiūrėkite tai dėl klaidų, regresijų ir trūkstamų testų.'
      },
      implementationPlan: {
        label: 'Įgyvendinimo planas',
        description: 'Apibrėžkite požiūrį prieš liesdami kodą, kad pakeitimų skirtumas išliktų sutelktas.',
        text: 'Sudarykite glaustą įgyvendinimo planą prieš keisdami kodą.'
      },
      explainThis: {
        label: 'Paaiškinkite tai',
        description: 'Paaiškinkite, kaip veikia pasirinktas kodas, ir pateikite nuorodas į pagrindinius failus.',
        text: 'Paaiškinkite, kaip tai veikia, ir nurodykite pagrindinius failus.'
      }
    },
    promptLab: {
      title: 'Promptų laboratorija',
      description: 'Ieškokite, naršykite pagal temas arba išsaugokite savo promptus.',
      searchPlaceholder: 'Rasti promptus',
      saved: 'Išsaugoti promptai',
      savedEmpty: 'Kol kas nėra išsaugotų promptų',
      topicsTitle: 'Temos',
      showLess: 'Rodyti mažiau',
      showMore: 'Rodyti daugiau',
      filterAll: 'Visos',
      filterCore: 'OpenAmer',
      filterOwn: 'Mano',
      empty: 'Nėra atitinkančių promptų',
      emptyHint: 'Pasirinkite kitą temą arba išvalykite paiešką.',
      newPrompt: 'Naujas promptas',
      newPromptTitle: 'Pavadinimas',
      newPromptBody: 'Prompto tekstas su [vietos žymenomis]',
      savePrompt: 'Išsaugoti promptą',
      cancelPrompt: 'Atšaukti',
      bookmark: 'Įrašyti promptą į adresynę',
      unsavePrompt: 'Pašalinti iš adresynės',
      removePrompt: 'Ištrinti promptą',
      suggestedByCore: 'Siūlė OpenAmer',
      createdByYou: 'Sukūrėte jūs',
      insertHint: 'pasirinkus promptą, jis įterpiamas į kūrimo lauką',
      topics: {
        analyze: 'Analizuoti',
        ask: 'Klausti',
        assist: 'Padėti',
        followUp: 'Tęsti',
        code: 'Koduoti',
        create: 'Kurti',
        edit: 'Redaguoti',
        learn: 'Mokytis',
        optimize: 'Optimizuoti',
        personalize: 'Personalizuoti',
        prepare: 'Paruošti',
        troubleshoot: 'Šalinti triktis'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Palyginkite AI palaikomą analizę su rankine analize, skirtą [purpose]: stiprybės, aklosios zonos ir kuris metodas laimi kuriuo atveju.',
          title: 'Palyginti AI su rankine analize'
        },
        'compare-options': {
          body: 'Išvardykite [Option A] ir [Option B] privalumus ir trūkumus projektui [project] pagal tuos pačius kriterijus, tada rekomenduokite vieną su priežastimi.',
          title: 'Pasverti A ir B variantus'
        },
        'compare-history': {
          body: 'Palyginkite, kaip [projects or approaches] pasirodė per [time range], ir išgaukite pamokas, kurios vis dar aktualios.',
          title: 'Palyginti ankstesnius rezultatus'
        },
        'summarize-differences': {
          body: 'Apibendrinkite pagrindinius [tool 1] ir [tool 2] skirtumus, skirtus [use case], lentelėje: galimybės, kaina, pastangos, rizika.',
          title: 'Apibendrinti įrankių skirtumus'
        },
        'root-cause': {
          body: 'Išanalizuokite [symptom] ir atskirkite pagrindinę priežastį nuo šalutinio poveikio. Kiekvienai hipotezei nurodykite patikrinimą, kuris ją paneigtų.',
          title: 'Atskirti priežastį nuo simptomo'
        },
        'measure-claim': {
          body: 'Mano teiginys: [claim]. Apibrėžkite tikslų matavimą, kuris jį įrodytų arba paneigtų, tada atlikite jį ir praneškite skaičių.',
          title: 'Paversti teiginį matavimu'
        },
        'clarify-scope': {
          body: 'Prieš įgyvendindamas [task], užduok man penkis klausimus, kurių atsakymai labiausiai pakeistų dizainą.',
          title: 'Išsiaiškinti prieš kuriant'
        },
        'challenge-assumptions': {
          body: 'Išvardykite visas prielaidas, kurias šis planas daro apie [area]. Pažymėkite, kurios yra patikrintos, o kurios – spėjimai.',
          title: 'Atidenkite paslėptas prielaidas'
        },
        'whats-missing': {
          body: 'Ko trūksta čia, kad [goal] būtų galima laikyti atlikta? Atskira nurodykite trūkstamus įrodymus, testus, dokumentaciją ir klaidų apdorojimą.',
          title: 'Ko dar trūksta'
        },
        'decision-record': {
          body: 'Parašykite trumpą sprendimo įrašą apie [decision]: kontekstas, svarstyti variantai, pasirinkimas, pasekmės ir kas jį atšauktų.',
          title: 'Parašykite sprendimo įrašą'
        },
        'second-opinion': {
          body: 'Vykdykite skeptiko vaidmenį, peržiūrėdamas [plan or code]. Kur jis, jūsų manymu, pirmiausia sulūš ir kokia yra pigiausia apsauga nuo to?',
          title: 'Gaukite antrą nuomonę'
        },
        'plan-my-day': {
          body: 'Surūšiuokite neužbaigtus šio projekto darbus pagal poveikį ir pasirinkite tris dalykus, kuriuos turėčiau atlikti šiandien, su priežastimi kiekvienam.',
          title: 'Suplanuokite mano dieną'
        },
        'summarize-thread': {
          body: 'Apibendrinkite šį pokalbį: priimti sprendimai, atviri klausimai ir kas bus daroma toliau. Ne ilgiau nei 150 žodžių.',
          title: 'Apibendrinkite šią giją'
        },
        'draft-reply': {
          body: 'Paruoškite atsakymą į [message] mano balsu: trumpas, faktinis, be nereikalingų žodžių. Nurodykite vieną dalyką, kurio man dar reikia iš jų.',
          title: 'Paruoškite atsakymą'
        },
        checklist: {
          body: 'Paverstite [goal] į surūšiuotą kontrolinį sąrašą su patikros žingsniu kiekvienam punktui, kad nieko nebūtų galima pažymėti kaip atlikta be įrodymų.',
          title: 'Paverstite tai į kontrolinį sąrašą'
        },
        'meeting-notes': {
          body: 'Paverstite šias pastabas į veiksmų punktus su atsakingu asmeniu ir kitu žingsniu, tada nurodykite, kas dar nėra nuspręsta.',
          title: 'Pastabos į veiksmus'
        },
        'resume-work': {
          body: 'Perskaitykite šio projekto dabartinę būklę ir tiksliai pasakykite, kur sustojome, kas yra patikrinta ir koks yra vienas kitas žingsnis.',
          title: 'Tęskite nuo vietos, kur sustojome'
        },
        'find-open-todos': {
          body: 'Ieškokite šiame projekte TODO, FIXME ir nebaigtų kodų kelių, tada surūšiuokite juos pagal riziką, jei palikti nesutvarkytus.',
          title: 'Raskite neužbaigtus galus'
        },
        'recap-session': {
          body: 'Apžvelkite paskutinę sesiją apie [topic]: kas pasikeitė diske, kas buvo tik pareiškta ir kas dar reikia įrodyti.',
          title: 'Apžvelkite paskutinę sesiją'
        },
        'catch-up-changes': {
          body: 'Rodykite, kas pasikeitė šiame repoje nuo [date or commit], ir atskirkite elgsenos pokyčius nuo refaktoringo ir formatavimo.',
          title: 'Sužinokite apie pokyčius'
        },
        'restore-context': {
          body: 'Iš naujo sukurkite savo kontekstą [task] iš saugyklos ir pastabų: ką jis daro, kaip testuojamas ir kur dažniausiai klaidinga.',
          title: 'Atkurti savo kontekstą'
        },
        'code-review': {
          body: 'Peržiūrėkite dabartinį pakeitimą dėl regresijų, praleistų kraštinių atvejų ir trūkstamų testų. Praneškite rezultatus pagal rimtumą, su failu ir eilute.',
          title: 'Kodo peržiūra'
        },
        'implementation-plan': {
          body: 'Parašykite trumpą įgyvendinimo planą prieš keisdami kodą: failai, pakeitimų tvarka, rizikos ir kaip kiekvienas žingsnis patikrintas.',
          title: 'Įgyvendinimo planas'
        },
        'explain-this': {
          body: 'Paaiškinkite, kaip tai veikia, ir nurodykite pagrindinius failus: įėjimo tašką, duomenų srautą ir neaiškų dalį.',
          title: 'Paaiškinkite šį kodą'
        },
        'write-tests': {
          body: 'Parašykite trūkstamus testus, įskaitant vieną, kuris nepraeina prieš pataisymą. Paleiskite juos ir parodykite rezultatą.',
          title: 'Parašykite trūkstamus testus'
        },
        'find-bug': {
          body: 'Sužinokite, kodėl [symptom] įvyksta. Kiekvieną kartą suformuokite vieną hipotezę, patvirtinkite arba atmokite ją matavimu, ir tik tuomet keiskite kodą.',
          title: 'Raskite klaidą'
        },
        'tighten-diff': {
          body: 'Sumažinkite šį pakeitimą iki mažiausio diff, kuris išsprendžia problemą. Išvardinkite, ką paliktumėte ir kodėl.',
          title: 'Laikyti diff mažą'
        },
        'scaffold-feature': {
          body: 'Sukurkite [feature] nuo pradžios iki pabaigos: duomenų modelį, įėjimo tašką, testus ir dokumentus. Pavadinkite kiekvieną sukurtą failą.',
          title: 'Sukurkite funkciją'
        },
        'write-readme': {
          body: 'Parašykite README šiam projektui: ką jis daro, kaip jį paleisti, kaip patikrinti, kad veikia, ir žinomos ribos.',
          title: 'Parašykite README'
        },
        'api-endpoint': {
          body: 'Pridėkite galutinį tašką [resource]: maršrutą, patikrinimą, klaidų atvejus ir po vieną testą kiekvienam atvejui. Sekite esamus modelius.',
          title: 'Pridėkite galutinį tašką'
        },
        'ui-component': {
          body: 'Sukurkite [component] naudojant esamus primityvus: būsenas įkėlimui, tuščiui, klaidai ir pilnam, taip pat klaviatūros prieigą.',
          title: 'Sukurkite UI komponentą'
        },
        'sample-data': {
          body: 'Generuokite realistiškus pavyzdinius duomenis [entity]: 20 eilučių, kurios atskleidžia kraštinius atvejus, kuriuos UI turi išgyventi.',
          title: 'Generuokite pavyzdinius duomenis'
        },
        'rename-across': {
          body: 'Pervadink [old name] į [new name] visur, kur jis naudojamas, įskaitant testus, dokumentaciją ir konfigūraciją. Parodyk sąrašą prieš redaguojant.',
          title: 'Pervadink visoje kodo bazėje'
        },
        'extract-function': {
          body: 'Iškelk [block] į pavadintą funkciją su testu. Elgesys lieka tas pats, paaiškink, kodėl toks pavadinimas tinkamas.',
          title: 'Iškelk funkciją'
        },
        'migrate-api': {
          body: 'Perkelk [call site] į [new API]. Išvardyk visus elgesio skirtumus ir kiekvieną padengk testu.',
          title: 'Perkelk į naują API'
        },
        'update-deps': {
          body: "Atnaujink [dependency] į naujausią suderinamą versiją, paleisk patikras ir pranešk, kas sugedo, su diff'u, kuris tai ištaisė.",
          title: 'Atnaujink priklausomybes'
        },
        'format-pass': {
          body: "Paleisk formatavimą [path] kaip atskirą commit'ą, kad kitas realus pakeitimas būtų įskaitomas. Įrodyk, kad diff'as tik formatavimas.",
          title: 'Tik formatavimo praėjimas'
        },
        'tour-codebase': {
          body: 'Padaryk man šioje kodo bazėje skaitymo turą: penki failai, kurie paaiškina daugiausiai, tinkama tvarka, po vieną sakinį kiekvienam.',
          title: 'Tūras po kodo bazę'
        },
        'teach-concept': {
          body: 'Išmokyk mane [concept], pradedant nuo to, ką jau žinau apie [related thing], su vienu išspręstu pavyzdžiu ir viena spąsa.',
          title: 'Išmokyk mane koncepto'
        },
        'trace-dataflow': {
          body: 'Atsekti [value] nuo to, kur jis įeinama į sistemą, iki to, kur saugomas ir atvaizduojamas. Pavadink kiekvieną žingsnį pagal failą ir funkciją.',
          title: 'Atsekti duomenų srautą'
        },
        'quiz-me': {
          body: 'Paklausk manęs penkiais klausimais apie [topic], sunkėjančiais, tada paaiškink tuos, kuriuos praleisiu.',
          title: 'Paklausk manęs'
        },
        'reading-list': {
          body: 'Duok man trumpą skaitymo sąrašą apie [topic]: pirmiausia pirminiai šaltiniai, kiekvienam pasakyk, į ką atsako ir ko neatsako.',
          title: 'Kurk skaitymo sąrašą'
        },
        'profile-hotpath': {
          body: 'Profiluok [path or function] ir pavadink tris didžiausias kainas su skaičiais. Niekada nekeisk, kol matavimas nebus pakartotas.',
          title: 'Profiluok karštąjį kelią'
        },
        'reduce-tokens': {
          body: 'Sumažink [prompt arba užklausos] žetonų kainą perpusę, neprarandant dalių, kurios keičia atsakymą. Parodyk prieš ir po.',
          title: 'Sumažink žetonų kainą'
        },
        'cache-plan': {
          body: 'Suprojektuok [call] talpinimą: raktas, atšaukimas, senumo rizika ir testas, įrodantis, kad senas įskaitimas negali įvykti.',
          title: 'Pridėti talpyklą'
        },
        'query-tuning': {
          body: 'Padaryti [query] greitesnį ir rodyti planą prieš ir po. Jei planas nepasikeičia, pasakyk tai ir sustok.',
          title: 'Optimizuoti užklausą'
        },
        'bundle-size': {
          body: 'Paaiškinti, kas vertė [bundle] augti [size] ir pašalinti tai nepakeičiant veikimo. Įrodyti dydžio skirtumą.',
          title: 'Sumažinti paketą'
        },
        'set-tone': {
          body: "Nuo dabar atsakyti [tone, e.g. blunt and short]. Laikyti kodą ir commit'ų žinutes anglų kalba.",
          title: 'Nustatyti toną'
        },
        'set-format': {
          body: 'Pradėti nuo rezultato, tada ne daugiau kaip trys palaikymo eilutės. Be įvadinių, be santraukos pabaigoje.',
          title: 'Nustatyti atsakymo formatą'
        },
        'define-boundaries': {
          body: 'Prisiminti šias taisykles šiam projektui: visada [do this], niekada [do that]. Taikyti joms neprašant dar kartą.',
          title: 'Apibrėžti, ką daryti ir ko nedaryti'
        },
        'remember-context': {
          body: 'Išsaugoti tai kaip ilgalaikį kontekstą: [fact]. Naudoti ateities sesijose neprašant.',
          title: 'Prisiminti šį kontekstą'
        },
        'explain-my-style': {
          body: 'Perskaityti mano paskutines žinutes ir aprašyti mano darbo stilių penkiais punktais, tada pasakyti, ką turėtumėte pakeisti, kad atitiktų mano stilių.',
          title: 'Perskaityti mano stilių'
        },
        'release-checklist': {
          body: 'Parašyti išleidimo kontrolinį sąrašą [version]: kas patikrinta, kas leidžiama, kas skelbiama ir kas yra atšaukimo priežastis.',
          title: 'Išleidimo kontrolinis sąrašas'
        },
        'migration-plan': {
          body: 'Parašyti migracijos planą [change]: veiksmų eilė, kas gali saugiai veikti du kartus ir kaip patikrinti kiekvieną etapą.',
          title: 'Migracijos planas'
        },
        'test-plan': {
          body: 'Parašyti testų planą [feature]: svarbiausi atvejai, po vieną testą kiekvienam ir kurį parašytumėte pirmiausia.',
          title: 'Testų planas'
        },
        'risk-register': {
          body: 'Išvardinti [plan] rizikas: tikimybė, poveikis ir pigiausias ankstyvas signalas kiekvienai.',
          title: 'Rizikų registras'
        },
        'rollback-plan': {
          body: 'Parašyti atšaukimo planą [change]: tikslūs atgaliniai veiksmai, kokie duomenys turi būti išsaugoti ir kaip įrodyti, kad atšaukimas pavyko.',
          title: 'Atšaukimo planas'
        },
        'debug-repro': {
          body: 'Sukurk mažiausią [bug] reprodukciją ir parodyk, kad ji nepavyksta. Netaisyk, kol reprodukcija nebus patikima.',
          title: 'Sukurk reprodukciją'
        },
        'read-stacktrace': {
          body: 'Perskaityk šią steko išklotinę, įvardyk pirmą mums priklausantį kadrą ir pasakyk, kokia buvo kodo būsena tuo metu.',
          title: 'Perskaityk steko išklotinę'
        },
        'flaky-test': {
          body: 'Išsiaiškink, kodėl [test] nestabilus: ar tai laiko, bendros būsenos, ar aplinkos problema? Pateik įrodymus, tada ištaisyk priežastį.',
          title: 'Sutramdyk nestabilų testą'
        },
        'env-diff': {
          body: 'Palygink aplinką, kurioje [thing] veikia, su ta, kurioje nepavyksta: versijos, keliai, aplinkos kintamieji, leidimai.',
          title: 'Palygink aplinkas'
        },
        'recover-state': {
          body: 'Ši būsena sugedusi: [symptom]. Nustatyk, kas dar nepažeista, padaryk atsarginę kopiją, tada taisyk po vieną patikrinamą žingsnį.',
          title: 'Atkurk sugedusią būseną'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentai',
    background: count => `${count} Fone`,
    subagents: count => `${count} pasiuntinis${count === 1 ? 'Subagentas' : 'Subagentai'}`,
    todos: (done, total) => `Užduotys ${done}/${total}`,
    running: 'Vykdoma',
    stop: 'Stabdyti',
    dismiss: 'Atmesti',
    exit: code => `išeiti ${code}`,
    coding: {
      title: 'Darbo medis',
      noBranch: 'Nėra šakos',
      detached: 'atjungta',
      clean: 'Švaru',
      changed: count => `${count} pakeista`,
      ahead: count => `${count} priekyje`,
      behind: count => `${count} atsilieka`,
      review: 'Peržiūrėti',
      close: 'Uždaryti',
      openChanges: 'Atidaryti pakeitimus',
      openFile: 'Atidaryti failą',
      stage: 'Paruošti',
      unstage: 'Išimti',
      stageAll: 'Paruošti viską',
      viewAsTree: 'Rodyti kaip medį',
      viewAsList: 'Rodyti kaip sąrašą',
      revert: 'Grąžinti',
      revertAll: 'Atšaukti viską',
      revertConfirm: 'Atsisakyti šio failo pakeitimų ir grąžinti jį į užfiksuotą būseną? To negalima atšaukti.',
      revertAllConfirm: 'Atsisakyti visų pakeitimų ir grąžinti failus į užfiksuotą būseną? To negalima atšaukti.',
      staged: 'Paruošta',
      noChanges: 'Pakeitimų nėra',
      notRepo: 'Tai ne git saugykla',
      noDiff: 'Nėra skirtumų, kuriuos rodyti',
      scopeUncommitted: 'Neįrašyta',
      scopeBranch: 'Šaka',
      scopeLastTurn: 'Paskutinė eiga',
      commit: 'Įrašyti',
      commitAndPush: 'Įrašyti ir išsiųsti',
      commitPlaceholder: 'Žinutė (⌘↵ įrašyti)',
      generateCommitMessage: 'Sugeneruoti įrašo žinutę',
      stopGenerating: 'Stabdyti generavimą',
      createPr: 'Sukurti PR',
      openPr: 'Atidaryti PR',
      ghMissing: 'Įdiekite GitHub CLI (gh) ir prisijunkite, kad galėtumėte atidaryti PR',
      agentShip: 'Paprašyti OpenAmer atidaryti PR',
      agentShipPrompt:
        'Peržiūrėkite dabartinius pakeitimus, įrašykite juos aiškia įprastinio įrašo žinute, išsiųskite šaką ir atidarykite ištraukimo užklausą.',
      newBranch: 'Nauja šaka',
      branchOffFrom: base => `Nauja šaka iš ${base}`,
      switchTo: branch => `Perjungti į ${branch}`,
      switchFailed: branch => `Nepavyko perjungti į ${branch}`,
      worktrees: 'Darbo medžiai'
    }
  },
  updates: {
    stages: {
      idle: 'Ruošiamasi…',
      prepare: 'Ruošiamasi…',
      fetch: 'Atsisiunčiama…',
      pull: 'Beveik baigta…',
      pydeps: 'Baigiama…',
      update: 'Atnaujinama OpenAmer…',
      rebuild: 'Perkuriama darbalaukio programa…',
      restart: 'Iš naujo paleidžiama OpenAmer…',
      done: 'Atnaujinimas baigtas',
      manual: 'Atnaujinkite iš terminalo',
      guiSkew: 'Atnaujinkite darbalaukio programą',
      error: 'Atnaujinimas pristabdytas'
    },
    checking: 'Ieškoma atnaujinimų…',
    checkFailedTitle: 'Nepavyko patikrinti atnaujinimų',
    tryAgain: 'Bandyti dar kartą',
    notAvailableTitle: 'Atnaujinimas neprieinamas',
    unsupportedMessage: 'Ši OpenAmer versija negali atsinaujinti iš pačios programos.',
    connectionRetry: 'Patikrinkite ryšį ir bandykite dar kartą.',
    latestBody: 'Naudojate naujausią versiją.',
    latestBodyBackend: 'Serverio dalis naudoja naujausią versiją.',
    allSetTitle: 'Viskas paruošta',
    availableTitle: 'Prieinamas naujas atnaujinimas',
    availableBody: 'Nauja OpenAmer versija paruošta įdiegti.',
    availableTitleBackend: 'Galima atnaujinti serverį',
    availableBodyBackend: 'Nauja prijungto OpenAmer serverio versija paruošta įdiegti.',
    availableBodyNoChangelog: 'Nauja versija paruošta. Releiso aprašymai šio įdiegimo tipui nepasiekiami.',
    updateNow: 'Atnaujinti dabar',
    maybeLater: 'Galbūt vėliau',
    moreChanges: count => `+ įskaitant dar ${count} ${count === 1 ? 'pakeitimas' : 'pakeitimai'}.`,
    manualTitle: 'Atnaujinti per terminalą',
    manualBody: 'Įdiegėte OpenAmer per komandinę eilutę, todėl atnaujinimai vyksta ten. Įklijuokite šį į terminalą:',
    manualPickedUp: 'OpenAmer naudos naują versiją, kai kitą kartą jį paleisite.',
    guiSkewTitle: 'Atnaujinti darbalaukio programą',
    guiSkewBody:
      'Serveris buvo atnaujintas, bet šis darbalaukio programos paketas nepasikeitė. Atnaujinkite arba įdiekite iš naujo OpenAmer darbalaukio programą (savo AppImage / .deb / .rpm), kad atitiktų.',
    copy: 'Kopijuoti',
    copied: 'Nukopijuota',
    done: 'Atlikta',
    applyingBody:
      'OpenAmer atnaujintojas perims valdymą atskirame lange ir automatiškai vėl atidarys OpenAmer, kai baigs. Kol atnaujinama, neatidarykite OpenAmer patys.',
    applyingBodyBackend:
      'Nuotolinis serveris taiko atnaujinimą ir bus paleistas iš naujo. OpenAmer automatiškai prisijungs, kai serveris grįš.',
    applyingClose: 'Šis langas bus uždarytas, kol vyksta atnaujinimas, tada OpenAmer atsidarys pats.',
    errorTitle: 'Atnaujinimas nebaigėsi',
    errorBody: 'Nėra problemų — niekas neprarado. Galite bandyti dar kartą dabar.',
    notNow: 'Ne dabar',
    applyStatus: {
      preparing: 'Atnaujinamas serveris…',
      pulling: 'Serveris atnaujinamas…',
      restarting: 'Serveris paleidžiamas iš naujo, kad įkeltų atnaujinimą…',
      notAvailable: 'Šio serverio atnaujinimas nepasiekiamas.',
      failed: 'Serverio atnaujinimas nepavyko.',
      noReturn: 'Serverio dalis vėl neprisijungė. Atnaujinimas galėjo nepasibaigti — patikrinkite serverio hostą.'
    },
    appErrors: {
      updateLocked:
        'Atnaujinimas nutrauktas: kitas OpenAmer langas arba terminalas, kuriame veikia openamer, blokuoja šį įdiegimą. Uždarykite jį ir bandykite dar kartą.',
      updateFailed: 'Atnaujinimas nebaigtas. Nesijaudinkite — nieko neprarasta. Galite bandyti dar kartą dabar.'
    }
  },
  install: {
    stageStates: {
      pending: 'Laukiama',
      running: 'Diegiama',
      succeeded: 'Baigta',
      skipped: 'Praleista',
      failed: 'Nepavyko'
    },
    oneTimeTitle: 'OpenAmer reikia vienkartinio įdiegimo',
    unsupportedDesc: platform =>
      `Automatinis įdiegimas pirmojo paleidimo metu dar neprieinamas ${platform}. Atidarykite terminalą ir vykdykite žemiau pateiktą komandą, tada iš naujo paleiskite šią programą. Vėlesni paleidimai praleis šį veiksmą.`,
    installCommand: 'Įdiegimo komanda',
    copyCommand: 'Kopijuoti komandą',
    viewDocs: 'Rodyti įdiegimo dokumentus',
    installTo: 'Bus įdiegta į',
    retryAfterRun: 'Paleidau -- bandykite dar kartą',
    setupChoiceTitle: 'Nustatyti OpenAmer Desktop',
    setupChoiceDesc:
      'Prijunkite šią programą prie jau veikiančių OpenAmer vartų arba įdiekite OpenAmer lokaliai šiame kompiuteryje.',
    connectExistingTitle: 'Prijungti prie esamo OpenAmer',
    connectExistingShort: 'Prijungti esamą',
    connectExistingDesc:
      'Naudokite nuotolinį backendą su sesijos tokenu arba prisijunkite per naršyklę. Vietinis diegimas nebus pradėtas.',
    installLocalTitle: 'Įdiegti OpenAmer lokaliai',
    installLocalDesc: 'Atsisiųskite OpenAmer, sukurkite jo Python aplinką ir paleiskite backendą šiame kompiuteryje.',
    localStartUnavailable:
      'Vietinio diegimo nepavyko pradėti. Paleiskite OpenAmer Desktop iš naujo ir bandykite dar kartą.',
    remoteSetupTitle: 'Prijungti prie esamo OpenAmer',
    remoteSetupDesc:
      'Įveskite savo vartų URL. OpenAmer Desktop nustatys, ar reikia tokeno, ar prisijungimo per naršyklę.',
    remoteUrlTitle: 'Vartų URL',
    remoteUrlDesc: 'Naudokite bazinį OpenAmer vartų URL, įskaitant https://, kai jungiamasi nuotoliniu būdu.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Nustatoma vartų autentifikacija...',
    probeError: 'Nepavyko pasiekti tų OpenAmer vartų.',
    identityProvider: 'jūsų tapatybės teikėjas',
    authTitle: 'Autentifikacija',
    authNeedsOauth: provider => `Prisijunkite naudodami ${provider} prieš testuodami šiuos vartus.`,
    authSignedIn: 'Prisijungimas per naršyklę baigtas.',
    connected: 'Prisijungta',
    signIn: 'Prisijungti',
    signInWith: provider => `Prisijungti su ${provider}`,
    enterUrlFirst: 'Pirmiausia įveskite šliuzo URL.',
    signInIncomplete: 'Prisijungimo langas užsidarė nebaigus autentifikacijos.',
    tokenTitle: 'Seanso žetonas',
    tokenDesc: 'Įklijuokite seanso žetoną iš nuotolinio šliuzo .env failo.',
    pasteSessionToken: 'Įklijuokite seanso žetoną',
    incompleteSignInTest: 'Prisijunkite prieš testuodami šį OAuth saugomą šliuzą.',
    incompleteTokenTest: 'Įveskite seanso žetoną prieš testuodami šį šliuzą.',
    testConnection: 'Tikrinti ryšį',
    testSucceeded: (baseUrl, version) => `Prisijungta prie ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Taikyti ir prijungti iš naujo',
    backToSetup: 'Atgal',
    failedTitle: 'Įdiegimas nepavyko',
    settingUpTitle: 'Nustatomas OpenAmer Agent',
    finishingTitle: 'Baigiama',
    failedDesc:
      'Vienas įdiegimo veiksmas nepavyko. „Windows“ sistemoje taip gali nutikti, jei veikia kitas OpenAmer CLI arba darbalaukio egzempliorius. Sustabdykite visus veikiančius OpenAmer egzempliorius ir bandykite dar kartą. Išsamesnį įrašą rasite toliau pateiktoje informacijoje arba darbalaukio žurnale.',
    activeDesc:
      'Tai vienkartinis nustatymas. OpenAmer diegėjas atsisiunčia priklausomybes ir konfigūruoja jūsų kompiuterį. Vėlesni paleidimai praleis šį veiksmą.',
    progress: (completed, total) => `Atlikta ${completed} iš ${total} žingsnių`,
    currentStage: stage => ` -- dabar: ${stage}`,
    fetchingManifest: 'Gaunamas diegimo manifestas...',
    error: 'Klaida',
    hideOutput: 'Slėpti diegimo išvestį',
    showOutput: 'Rodyti diegimo išvestį',
    lines: count => `${count} ${count === 1 ? 'eilutė' : 'eilutės'}`,
    noOutput: 'Išvesties dar nėra.',
    cancelling: 'Atšaukiama...',
    cancelInstall: 'Atšaukti diegimą',
    transcriptSaved: 'Visas įrašas išsaugotas į',
    copiedOutput: 'Nukopijuota!',
    copyOutput: 'Kopijuoti išvestį',
    reloadRetry: 'Įkelti iš naujo ir bandyti dar kartą'
  },
  onboarding: {
    headerTitle: 'Sukonfigūruokime OpenAmer Agent',
    headerDesc:
      'Prijunkite modelio teikėją, kad galėtumėte pradėti pokalbį. Daugumai parinkčių užtenka vieno paspaudimo.',
    preparingInstall: 'OpenAmer baigia diegimą. Pirmą kartą tai paprastai užtrunka mažiau nei minutę.',
    starting: 'Paleidžiamas OpenAmer…',
    lookingUpProviders: 'Ieškoma teikėjų...',
    collapse: 'Sutraukti',
    otherProviders: 'Kiti teikėjai',
    haveApiKey: 'Turiu API raktą',
    chooseLater: 'Tiekėją pasirinksiu vėliau',
    recommended: 'Rekomenduojama',
    connected: 'Prijungta',
    featuredPitch: 'Viena prenumerata, 300+ pažangiausių modelių — rekomenduojamas būdas naudoti OpenAmer',
    fireworksPitch: 'Tiesioginė modelių API — Fireworks talpinami pažangiausi modeliai',
    openRouterPitch: 'Vienas raktas, šimtai modelių — patikimas numatytasis pasirinkimas',
    apiKeyOptions: {
      fireworks: {
        short: 'tiesioginė modelių API',
        description: 'Tiesioginė prieiga prie Fireworks AI talpinamų modelių.'
      },
      openrouter: {
        short: 'vienas raktas, daug modelių',
        description: 'Talpina šimtus modelių po vienu raktu. Tinkamas numatytasis pasirinkimas naujiems įdiegimams.'
      },
      openai: {
        short: 'GPT klasės modeliai',
        description: 'Tiesioginė prieiga prie OpenAI modelių.'
      },
      gemini: {
        short: 'Gemini modeliai',
        description: 'Tiesioginė prieiga prie Google Gemini modelių.'
      },
      xai: {
        short: 'Grok modeliai',
        description: 'Tiesioginė prieiga prie xAI Grok modelių.'
      },
      local: {
        short: 'savarankiškai talpinama',
        description:
          'Nukreipkite OpenAmer į vietinį arba savarankiškai talpinamą OpenAI suderinamą galinį tašką (vLLM, llama.cpp, Ollama ir kt.).'
      }
    },
    backToSignIn: 'Grįžti į prisijungimą',
    getKey: 'Gauti raktą',
    replaceCurrent: 'Pakeisti dabartinę reikšmę',
    pasteApiKey: 'Įklijuoti API raktą',
    localApiKeyPlaceholder: "API raktas (neprivalomas — tik jei jūsų endpoint'as jo reikalauja)",
    couldNotSave: 'Nepavyko išsaugoti prisijungimo duomenų.',
    connecting: 'Jungiamasi',
    update: 'Atnaujinti',
    flowSubtitles: {
      pkce: 'Atidaro naršyklę prisijungimui, tada tęsia čia',
      device_code: 'Atidaro patvirtinimo puslapį naršyklėje — OpenAmer prisijungia automatiškai',
      external: 'Prisijunkite vieną kartą terminale, tada grįžkite į pokalbį'
    },
    startingSignIn: provider => `Pradedamas prisijungimas prie ${provider}...`,
    verifyingCode: provider => `Tikrinamas jūsų kodas su ${provider}...`,
    connectedProvider: provider => `${provider} prisijungta`,
    connectedPicking: provider => `${provider} prisijungta. Renkamas numatytasis modelis...`,
    signInFailed: 'Prisijungti nepavyko. Bandykite dar kartą.',
    pickDifferentProvider: 'Pasirinkite kitą teikėją',
    signInWith: provider => `Prisijungti su ${provider}`,
    openedBrowser: provider => `Atidarėme ${provider} jūsų naršyklėje.`,
    authorizeThere: 'Ten autorizuokite OpenAmer.',
    copyAuthCode: 'Nukopijuokite autorizacijos kodą ir įklijuokite jį žemiau.',
    pasteAuthCode: 'Įklijuoti autorizacijos kodą',
    reopenAuthPage: 'Iš naujo atidaryti autorizacijos puslapį',
    autoBrowser: provider =>
      `Jūsų naršyklėje atidarėme ${provider}. Autorizuokite OpenAmer ten ir būsite prijungti automatiškai – nieko nereikia kopijuoti ar įklijuoti.`,
    reopenSignInPage: 'Iš naujo atidaryti prisijungimo puslapį',
    waitingAuthorize: 'Laukiama, kai patvirtinsite...',
    externalPending: provider =>
      `${provider} prisijungia per savo CLI. Paleiskite šią komandą terminale, tada grįžkite ir pasirinkite „Prisijungiau“:`,
    signedIn: 'Prisijungiau',
    deviceCodeOpened: provider => `Atidarėme ${provider} jūsų naršyklėje. Įveskite ten šį kodą:`,
    reopenVerification: 'Atidaryti patvirtinimo puslapį iš naujo',
    copy: 'Kopijuoti',
    defaultModel: 'Numatytasis modelis',
    freeTier: 'Nemokamas lygis',
    pro: 'Profesionalus',
    free: 'Nemokamas',
    price: (input, output) => `${input} į / ${output} iš per Mtok`,
    change: 'Keisti',
    startChatting: 'Pradėti',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Keisti modelį',
    current: 'šiuo metu:',
    unknown: '(nežinoma)',
    search: 'Filtruoti tiekėjus ir modelius...',
    noModels: 'Modelių nerasta.',
    addProvider: 'Pridėti tiekėją',
    loadFailed: 'Nepavyko įkelti modelių',
    noAuthenticatedProviders: 'Nėra autentifikuotų tiekėjų.',
    pro: 'Profesionalus',
    proNeedsSubscription: '„Pro“ modeliams reikia mokamos OpenAmer prenumeratos.',
    free: 'Nemokamas',
    freeTier: 'Nemokamas planas',
    priceTitle: 'Įvesties / išvesties kaina už milijoną žetonų',
    wasPrice: 'buvo'
  },
  modelVisibility: {
    title: 'Modeliai',
    search: 'Ieškoti modelių',
    noAuthenticatedProviders: 'Nėra autentifikuotų tiekėjų.',
    addProvider: 'Pridėti tiekėją…'
  },
  shell: {
    windowControls: 'Lango valdikliai',
    paneControls: 'Srities valdikliai',
    appControls: 'Programos valdikliai',
    modelMenu: {
      search: 'Ieškoti modelių',
      noModels: 'Modelių nerasta',
      editModels: 'Redaguoti modelius…',
      refreshModels: 'Atnaujinti modelius',
      fast: 'Greitas'
    },
    modelOptions: {
      noOptions: 'Šiam modeliui parinkčių nėra',
      options: 'Parinktys',
      thinking: 'Mąstymas',
      fast: 'Greitas',
      effort: 'Pastangos',
      minimal: 'Minimalios',
      low: 'Žemos',
      medium: 'Vidutinės',
      high: 'Aukštos',
      xhigh: 'Ypač aukštos',
      max: 'Maksimalios',
      ultra: 'Ultra',
      updateFailed: 'Nepavyko atnaujinti modelio parinkties',
      fastFailed: 'Nepavyko atnaujinti greitojo režimo'
    },
    gatewayMenu: {
      gateway: 'Šliuzas',
      connected: 'Prisijungta',
      connecting: 'Jungiamasi',
      offline: 'Neprisijungta',
      inferenceReady: 'Inferencija paruošta',
      inferenceNotReady: 'Inferencija neparengta',
      checkingInference: 'Tikrinama inferencija',
      disconnected: 'Atjungta',
      openSystem: 'Atidaryti sistemos skydelį',
      connection: label => `Ryšys: ${label}`,
      recentActivity: 'Naujausia veikla',
      viewAllLogs: 'Peržiūrėti visus žurnalus →',
      messagingPlatforms: 'Susirašinėjimo platformos'
    },
    approvalMode: {
      title: 'Patvirtinimo režimas',
      ariaLabel: mode => `Patvirtinimo režimas: ${mode}`,
      manual: 'Rankinis',
      manualDescription: 'Klausti prieš veiksmus, kuriems reikia patvirtinimo',
      smart: 'Išmanus',
      smartDescription: 'Automatiškai vertinti veiksmus ir klausti, kai reikia',
      off: 'Išjungta',
      offDescription: 'Vykdyti be patvirtinimo užklausų'
    },
    statusbar: {
      unknown: 'nežinoma',
      restart: 'paleisti iš naujo',
      update: 'atnaujinti',
      updateInProgress: 'Vyksta atnaujinimas',
      commitsBehind: (count, branch) =>
        `${count} commitas${count === 1 ? 'komitas' : 'komitai'} atsilika nuo ${branch}`,
      desktopVersion: version => `OpenAmer darbalaukio v${version}`,
      backendVersion: version => `Serverio dalis v${version}`,
      clientLabel: version => `klientas v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Nuotolinis: ${host}`,
      connectionCloud: host => `Debesija: ${host}`,
      connectionCloudTooltip: host => `Prisijungta prie OpenAmer Cloud ${host} · spustelėkite, kad valdytumėte`,
      connectionSshTooltip: host => `Prisijungta per SSH prie ${host} · spustelėkite, kad valdytumėte`,
      connectionRemoteTooltip: host => `Prisijungta prie nuotolinio backendo ${host} · spustelėkite, kad valdytumėte`,
      backendLabel: version => `serverio dalis v${version}`,
      commit: sha => `įrašas ${sha}`,
      branch: branch => `šaka ${branch}`,
      closeCommandCenter: 'Uždaryti komandų centrą',
      openCommandCenter: 'Atidaryti komandų centrą',
      showTerminal: 'Rodyti terminalą',
      hideTerminal: 'Slėpti terminalą',
      gateway: 'Šliuzas',
      gatewayReady: 'paruošta',
      gatewayNeedsSetup: 'reikia nustatyti',
      gatewayChecking: 'tikrinama',
      gatewayConnecting: 'jungiamasi',
      gatewayOffline: 'neprisijungta',
      gatewayRestarting: 'paleidžiama iš naujo…',
      gatewayTitle: 'OpenAmer inferencijos šliuzo būsena',
      agents: 'Agentai',
      closeAgents: 'Uždaryti agentus',
      openAgents: 'Atidaryti agentus',
      subagents: count => `${count} pasiuntinis${count === 1 ? 'subagentas' : 'subagentai'}`,
      failed: count => `${count} nepavyko`,
      running: count => `${count} veikia`,
      cron: 'Cron',
      openCron: 'Atidaryti Cron užduotis',
      webhooks: 'Žiniatinklio kabliukai',
      openWebhooks: 'Atidaryti žiniatinklio kabliukus',
      starmap: 'Atminties grafikas',
      openStarmap: 'Atidaryti atminties grafiką',
      turnRunning: 'Veikia',
      currentTurnElapsed: 'Dabartinio ėjimo trukmė',
      contextUsage: 'Konteksto naudojimas',
      contextUsagePanel: {
        categories: {
          conversation: 'Pokalbis',
          mcp: 'MCP',
          memory: 'Atmintis',
          rules: 'Taisyklės',
          skills: 'Įgūdžiai',
          subagent_definitions: 'Subagentų apibrėžtys',
          system_prompt: 'Sistemos užklausa',
          tool_definitions: 'Įrankių apibrėžtys'
        },
        empty: 'Konteksto duomenų dar nėra',
        loading: 'Įkeliamas suskirstymas…',
        percentFull: percent => `${percent} % užpildyta`,
        title: 'Konteksto naudojimas',
        tokenSummary: (used, max) => `${used} / ${max} žetonų`
      },
      openContextUsage: 'Atidaryti konteksto naudojimo suskirstymą',
      session: 'Sesija',
      runtimeSessionElapsed: 'Sesijos veikimo laikas',
      yoloOn:
        'YOLO įjungtas — pavojingoms komandoms automatiškai duodamas leidimas. Spustelėkite, kad išjungtumėte. Shift+click perjungia jį visame pasaulyje.',
      yoloOff:
        'YOLO išjungtas — spustelėkite, kad automatiškai patvirtumėte pavojingas komandas. Shift+click jį visame pasaulyje perjungia.',
      modelNone: 'nėra',
      noModel: 'nėra modelio',
      switchModel: 'Pakeisti modelį',
      openModelPicker: 'Atidaryti modelių pasirinkimą',
      modelPinned: 'prisegta jūsų; nauji pokalbiai naudoja tai vietoj nustatymų numatytojo',
      modelTitle: (provider, model) => `Modelis · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Dešinioji šoninė juosta',
    panelsAria: 'Dešiniosios šoninės juostos skydeliai',
    files: 'Failų sistema',
    terminal: 'Terminalas',
    noFolderSelected: 'Nepasirinktas aplankas',
    changeCwdTitle: 'Keisti darbinį katalogą',
    remotePickerTitle: 'Pasirinkti nuotolinį aplanką',
    remotePickerDescription: 'Naršykite aplankus prijungtame backende.',
    remotePickerSelect: 'Pasirinkti aplanką',
    folderTip: cwd => `${cwd} — spustelėkite, kad pakeistumėte aplanką`,
    openFolder: 'Atidaryti aplanką',
    refreshTree: 'Atnaujinti medį',
    collapseAll: 'Sutraukti visus aplankus',
    previewUnavailable: 'Peržiūra nepasiekiama',
    couldNotPreview: path => `Nepavyko peržiūrėti ${path}`,
    noProjectTitle: 'Nėra projekto',
    noProjectBody: 'Atidarykite projektą, kad galėtumėte naršyti failus ir peržiūrėti pakeitimus.',
    noProjectOpen: 'Nėra atidaryto projekto',
    noDiffs: 'Nėra skirtumų',
    unreadableTitle: 'Neįskaitoma',
    unreadableBody: error => `Nepavyko perskaityti šio aplanko (${error}).`,
    emptyTitle: 'Tuščia',
    emptyBody: 'Šis aplankas tuščias.',
    treeErrorTitle: 'Medžio klaida',
    treeErrorBody: 'Atvaizduojant šį aplanką failų medyje įvyko klaida.',
    tryAgain: 'Bandyti dar kartą',
    loadingTree: 'Įkeliamas failų medis',
    loadingFiles: 'Įkeliami failai',
    terminalHide: 'Slėpti terminalą',
    terminalsAria: 'Terminalai',
    terminalNew: 'Naujas terminalas',
    terminalCloseOthers: 'Uždaryti kitus',
    terminalCloseAll: 'Uždaryti visus',
    addToChat: 'Pridėti į pokalbį'
  },
  preview: {
    tab: 'Peržiūra',
    closeTab: label => `Uždaryti ${label}`,
    closeOthers: 'Uždaryti kitus',
    closeToRight: 'Uždaryti dešinėje',
    closeAll: 'Uždaryti visus',
    closePane: 'Uždaryti peržiūros sritį',
    loading: 'Įkeliama peržiūra',
    unavailable: 'Peržiūra nepasiekiama',
    opening: 'Atidaroma...',
    hide: 'Slėpti',
    openPreview: 'Atidaryti peržiūrą',
    openInBrowser: 'Atidaryti naršyklėje',
    linkHint: '⌘/Ctrl-spustelėkite peržiūros sričiai',
    sourceLineTitle:
      'Spustelėkite, kad pasirinktumėte · Shift-spustelėkite, kad išplėstumėte · tempkite į komponavimo lauką',
    source: 'ŠALTINIS',
    renderedPreview: 'PERŽIŪRA',
    diff: 'SKIRTUMAI',
    unknownSize: 'nežinomas dydis',
    binaryTitle: 'Panašu, kad tai dvejetainis failas',
    binaryBody: label => `Peržiūrint ${label} gali būti rodomas neįskaitomas tekstas.`,
    largeTitle: 'Šis failas didelis',
    largeBody: (label, size) => `${label} yra ${size}. OpenAmer rodys tik pirmuosius 512 KB.`,
    previewAnyway: 'Vis tiek peržiūrėti',
    truncated: 'Rodomi pirmieji 512 KB.',
    noInlineTitle: 'Nėra tiesioginės peržiūros',
    noInlineBody: mimeType => `${mimeType || 'This file type'} vis tiek galima pridėti kaip kontekstą.`,
    edit: 'Redaguoti',
    editing: 'Redagavimas',
    unsavedChanges: 'Neišsaugoti pakeitimai',
    saveFailed: message => `Nepavyko išsaugoti: ${message}`,
    diskChangedTitle: 'Failas pakeistas diske',
    diskChangedBody:
      'Šis failas pasikeitė nuo jo atidarymo. Perrašyti savo versija arba atsisakyti pakeitimų ir įkelti iš naujo?',
    overwrite: 'Perrašyti',
    discardReload: 'Atsisakyti ir įkelti',
    console: {
      deselect: 'Panaikinti įrašo žymėjimą',
      select: 'Pažymėti įrašą',
      copyFailed: 'Nepavyko nukopijuoti konsolės išvesties',
      copyEntry: 'Kopijuoti šį įrašą',
      sendEntry: 'Siųsti šį įrašą į pokalbį',
      messages: count => `${count} konsolės pranešimų`,
      resize: 'Keisti peržiūros konsolės dydį',
      title: 'Peržiūros konsolė',
      selected: count => `${count} pažymėtų`,
      sendToChat: 'Siųsti į pokalbį',
      copySelected: 'Kopijuoti pažymėtus į iškarpinę',
      copyAll: 'Kopijuoti viską į iškarpinę',
      copy: 'Kopijuoti',
      clear: 'Išvalyti',
      empty: 'Kol kas nėra konsolės pranešimų.',
      promptHeader: 'Peržiūros konsolė:',
      sentTitle: 'Išsiųsta į pokalbį',
      sentMessage: count => `kompozitoriui pridėta ${count} žurnalo įrašų${count === 1 ? 'y' : 'ies'}`
    },
    web: {
      appFailedToBoot: 'Peržiūros nepavyko paleisti',
      serverNotFound: 'Serveris nerastas',
      failedToLoad: 'Peržiūros nepavyko įkelti',
      tryAgain: 'Bandyti dar kartą',
      restarting: 'OpenAmer paleidžiamas iš naujo...',
      askRestart: 'Paprašyti OpenAmer paleisti serverį iš naujo',
      lookingRestart: taskId => `OpenAmer ieško peržiūros serverio, kurį paleisti iš naujo (${taskId})`,
      restartingTitle: 'Peržiūros serveris paleidžiamas iš naujo',
      restartingMessage: 'OpenAmer dirba fone. Stebėkite peržiūros konsolę, kad matytumėte eigą.',
      startRestartFailed: message => `Nepavyko pradėti serverio paleidimo iš naujo: ${message}`,
      restartFailed: 'Nepavyko paleisti serverio iš naujo',
      hideConsole: 'Slėpti peržiūros konsolę',
      showConsole: 'Rodyti peržiūros konsolę',
      hideDevTools: 'Slėpti peržiūros DevTools',
      openDevTools: 'Atverti peržiūros DevTools',
      finishedRestarting: message =>
        `OpenAmer baigė paleisti peržiūros serverį iš naujo${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Nepavyko paleisti serverio iš naujo: ${message}`,
      unknownError: 'nežinoma klaida',
      restartedTitle: 'Peržiūros serveris paleistas iš naujo',
      reloadingNow: 'Peržiūra įkeliama iš naujo.',
      restartFailedTitle: 'Perkrovimo peržiūra nepavyko',
      restartFailedMessage: 'OpenAmer nepavyko perkrovti serverio.',
      stillWorking:
        'OpenAmer vis dar veikia, tačiau perkrovimo rezultatas dar negautas. Serverio komanda gali būti vykdoma priešakine plane.',
      workspaceReloading: 'Darbinė erdvė pakeista, perkraunama peržiūra',
      fileChanged: url => `Failas pakeistas, perkraunama peržiūra: ${url}`,
      filesChanged: (count, url) => `${count} failo pakeitimai, perkraunama peržiūra: ${url}`,
      watchFailed: message => `Nepavyko stebėti peržiūros failo: ${message}`,
      moduleMimeDescription:
        'Modulių skriptai teikiami netinkamu MIME tipu. Tai paprastai reiškia, kad statinių failų serveris teikia Vite/React programą vietoj projekto plėtros serverio.',
      loadFailedConsole: (code, message) => `Užkrovimas nepavyko${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Peržiūros puslapio nepavyko pasiekti.',
      openTarget: url => `Atidaryti ${url}`,
      fallbackTitle: 'Peržiūra'
    }
  },
  zones: {
    showHeader: 'Rodyti antraštę',
    hideHeader: 'Slėpti antraštę',
    minimize: 'Suminuoti',
    restore: 'Atkurti',
    closeRunningTitle: 'Uždaryti veikiančią skirtelę?',
    closeRunningBody:
      'Šis pokalbis vis dar veikia (arba laukia jūsų įvesties). Uždarius skirtelę ji bus paslėpta — sesija išsaugo progresą ir ją galima vėl atidaryti iš šoninės juostos.',
    closeRunningConfirm: 'Uždaryti skirtuką',
    closeOthers: 'Uždaryti kitus',
    closeToRight: 'Uždaryti dešinėje',
    closeAll: 'Uždaryti visus',
    newSessionTab: 'Naujas seanso skirtukas',
    split: dir => `Skaidyti ${dir}`,
    move: dir => `Perkelti ${dir}`,
    dirUp: 'aukštyn',
    dirDown: 'žemyn',
    dirLeft: 'kairėn',
    dirRight: 'dešinėn',
    pluginDisabled: pluginId => `Plėtinys "${pluginId}" išjungtas`,
    pluginDisabledBody: 'Vėl įjunkite jį Nustatymai → Plėtiniai, kad sritis sugrįžtų.',
    missingPane: paneId => `Trūksta srities: ${paneId}`,
    editTitle: 'Maketai',
    editHint:
      'Pasirinkite išdėstymą arba tempkite sritis tarp zonų. Dešiniuoju pelės mygtuku spustelėkite zoną, kad padalytumėte.',
    reset: 'Atstatyti',
    templates: 'Šablonai',
    custom: 'Pasirinktinis',
    newGridLayout: 'Naujas tinklelio išdėstymas',
    saveCurrentAs: 'Išsaugoti dabartinį išdėstymą kaip šabloną',
    nameLayoutPlaceholder: 'Pavadinti šį išdėstymą…',
    deletePreset: name => `Ištrinti ${name}`,
    zoneEditorTitle: 'Zonų redaktorius',
    editorHintPre: 'spustelėkite, kad padalintumėte · ',
    editorHintPost:
      ' apverčia liniją · tempkite per zonas, kad sujungtumėte · tempkite bendras briaunas, kad pakeistumėte dydį',
    templateColumns: 'Stulpeliai',
    templateRows: 'Eilutės',
    templateGrid: 'Tinklelis',
    templatePriority: 'Prioritetas',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Sujungti ${count} zonas`,
    customZoneName: count => `Pasirinktinė ${count}-zona`,
    layoutNamePlaceholder: fallback => `Išdėstymo pavadinimas (${fallback})`,
    saveApply: 'Išsaugoti ir taikyti',
    notExpressible: 'šis išdėstymas susipina (malūnėlis) — dar neišreiškiamas kaip įdėtieji padalijimai',
    zoneCount: count => `${count} zonų`
  },
  assistant: {
    thread: {
      loadingSession: 'Įkeliama sesija',
      showEarlier: 'Rodyti ankstesnius pranešimus',
      loadingResponse: 'OpenAmer įkelia atsakymą',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Galvoja',
      today: time => `Šiandien, ${time}`,
      yesterday: time => `Vakar, ${time}`,
      copy: 'Kopijuoti',
      refresh: 'Atnaujinti',
      moreActions: 'Daugiau veiksmų',
      branchNewChat: 'Atšaka naujame pokalbyje',
      dismissError: 'Uždaryti klaidą',
      readAloudFailed: 'Nepavyko perskaityti garsiai',
      preparingAudio: 'Ruošiamas garsas...',
      stopReading: 'Stabdyti skaitymą',
      readAloud: 'Skaityti garsiai',
      editMessage: 'Redaguoti žinutę',
      expandMessage: 'Išplėsti žinutę',
      scrollToBottom: 'Slinkti į apačią',
      stop: 'Stabdyti',
      restorePrevious: 'Atkurti ankstesnį kontrolinį tašką',
      restoreCheckpoint: 'Atkurti kontrolinį tašką',
      restoreFromHere: 'Atkurti kontrolinį tašką — paleisti iš naujo nuo šios užklausos',
      restoreTitle: 'Atkurti iki šio kontrolinio taško?',
      restoreBody: 'Viskas po šios užklausos bus pašalinta iš pokalbio, ir užklausa bus paleista iš naujo nuo čia.',
      restoreConfirm: 'Atkurti ir paleisti iš naujo',
      restoreNext: 'Atkurti kitą kontrolinį tašką',
      goForward: 'Pirmyn',
      sendEdited: 'Siųsti redaguotą žinutę',
      attachingFile: 'Prisegama…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer šliuzas neprijungtas',
      sendFailed: 'Nepavyko išsiųsti patvirtinimo atsakymo',
      run: 'Vykdyti',
      command: 'Komanda',
      moreOptions: 'Daugiau patvirtinimo parinkčių',
      allowSession: 'Leisti šiam seansui',
      alwaysAllowMenu: 'Visada leisti…',
      jumpToApproval: 'Reikia patvirtinimo',
      reject: 'Atmesti',
      alwaysTitle: 'Visada leisti šią komandą?',
      alwaysDescription: pattern =>
        `Tai prideda “${pattern}” šabloną prie jūsų nuolatinio leidžiamųjų sąrašo (~/.openamer/config.yaml). OpenAmer daugiau nebeklaus dėl tokių komandų — nei šiame seanse, nei jokiame būsimame.`,
      alwaysAllow: 'Visada leisti'
    },
    clarify: {
      notReady: 'Patikslinimo užklausa dar neparengta',
      gatewayDisconnected: 'OpenAmer šliuzas neprijungtas',
      sendFailed: 'Nepavyko išsiųsti patikslinimo atsakymo',
      loadingQuestion: 'Įkeliamas klausimas…',
      other: 'Kita (įveskite atsakymą)',
      placeholder: 'Įveskite atsakymą…',
      skip: 'Praleisti',
      skipped: 'Praleista',
      continueLabel: 'Tęsti',
      lateAnswer: (question, choice) => `Dėl: "${question}" — mano atsakymas: ${choice}`,
      lateAnswerTip: 'Parengti šį atsakymą kaip tolesnį pranešimą',
      lateAnswerHint: 'Ši užklausa nebelaukiama. Pasirinkite parinktį, kad paruoštumėte ją kaip tolesnį pranešimą.'
    },
    tool: {
      code: 'Kodas',
      copyCode: 'Kopijuoti kodą',
      renderingImage: 'Atvaizduojamas vaizdas',
      copyOutput: 'Kopijuoti išvestį',
      copyCommand: 'Kopijuoti komandą',
      copyContent: 'Kopijuoti turinį',
      copyUrl: 'Kopijuoti URL',
      copyResults: 'Kopijuoti rezultatus',
      copyQuery: 'Kopijuoti užklausą',
      copyFile: 'Kopijuoti failą',
      copyPath: 'Kopijuoti kelią',
      outputAlt: 'Įrankio išvestis',
      rawResponse: 'Neapdorotas atsakymas',
      copyActivity: 'Kopijuoti veiklą',
      recoveredOne: 'Atkurta po 1 nepavykusio veiksmo',
      recoveredMany: count => `Atkurta po ${count} nepavykusių veiksmų`,
      failedOne: '1 veiksmas nepavyko',
      failedMany: count => `Nepavyko ${count} žingsnių`,
      statusRunning: 'Vykdoma',
      statusError: 'Klaida',
      statusRecovered: 'Atkurta',
      statusDone: 'Atlikta',
      actions: {
        read: 'Skaityta',
        reading: 'Skaitoma',
        opened: 'Atidaryta',
        opening: 'Atidaroma',
        failedToOpen: 'Nepavyko atidaryti',
        searched: 'Ieškota',
        searching: 'Ieškoma',
        ran: 'Įvykdyta',
        running: 'Vykdoma',
        ranCode: 'Įvykdytas kodas',
        runningCode: 'Skriptavimas'
      },
      prefixes: {
        browser: 'Naršyklė',
        web: 'Žiniatinklis'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Vykdoma ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Vykdoma ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Paspaustas puslapio elementas',
          pending: 'Puslapio elemento spustelėjimas',
          pendingAction: 'Spustelėjimas'
        },
        browser_fill: {
          done: 'Užpildytas formos laukas',
          pending: 'Pildomas formos laukas',
          pendingAction: 'Pildymas'
        },
        browser_navigate: {
          done: 'Atidarytas puslapis',
          pending: 'Puslapio atidarymas',
          pendingAction: 'Atidarymas'
        },
        browser_snapshot: {
          done: 'Užfiksuota puslapio kopija',
          pending: 'Puslapio kopijos fiksavimas',
          pendingAction: 'Fiksavimas'
        },
        browser_take_screenshot: {
          done: 'Užfiksuota ekrano kopija',
          pending: 'Daroma ekrano kopija',
          pendingAction: 'Fiksuojama'
        },
        browser_type: {
          done: 'Įvesta puslapyje',
          pending: 'Įvedama puslapyje',
          pendingAction: 'Įvedama'
        },
        clarify: {
          done: 'Užduotas klausimas',
          pending: 'Užduodamas klausimas',
          pendingAction: 'Klausiama'
        },
        cronjob: {
          done: 'Cron užduotis',
          pending: 'Planuojama Cron užduotis',
          pendingAction: 'Planuojama'
        },
        edit_file: {
          done: 'Redaguotas failas',
          pending: 'Redaguojamas failas',
          pendingAction: 'Redaguojama'
        },
        execute_code: {
          done: 'Vykdytas kodas',
          pending: 'Scenarijų kūrimas',
          pendingAction: 'Scenarijų kūrimas'
        },
        image_generate: {
          done: 'Sugeneruotas vaizdas',
          pending: 'Generuojamas vaizdas',
          pendingAction: 'Generuojama'
        },
        list_files: {
          done: 'Išvardyti failai',
          pending: 'Išvardijami failai',
          pendingAction: 'Išvardijama'
        },
        patch: {
          done: 'Pataisytas failas',
          pending: 'Taisomas failas',
          pendingAction: 'Taisoma'
        },
        read_file: {
          done: 'Perskaitytas failas',
          pending: 'Skaitomas failas',
          pendingAction: 'Skaitoma'
        },
        search_files: {
          done: 'Ieškota failuose',
          pending: 'Ieškoma failuose',
          pendingAction: 'Ieškoma'
        },
        session_search_recall: {
          done: 'Ieškota sesijos istorijoje',
          pending: 'Ieškoma sesijos istorijoje',
          pendingAction: 'Ieškoma'
        },
        terminal: {
          done: 'Įvykdyta komanda',
          pending: 'Vykdoma komanda',
          pendingAction: 'Vykdoma'
        },
        todo: {
          done: 'Atnaujintos užduotys',
          pending: 'Atnaujinamos užduotys',
          pendingAction: 'Atnaujinama'
        },
        vision_analyze: {
          done: 'Išanalizuotas vaizdas',
          pending: 'Analizuojamas vaizdas',
          pendingAction: 'Analizuojama'
        },
        web_extract: {
          done: 'Perskaitytas tinklalapis',
          pending: 'Skaitomas tinklalapis',
          pendingAction: 'Skaitoma'
        },
        web_search: {
          done: 'Ieškota internete',
          pending: 'Ieškoma internete',
          pendingAction: 'Ieškoma'
        },
        write_file: {
          done: 'Redaguotas failas',
          pending: 'Redaguojamas failas',
          pendingAction: 'Redaguojama'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer vartai neprijungti',
    sudoSendFailed: 'Nepavyko išsiųsti sudo slaptažodžio',
    secretSendFailed: 'Nepavyko išsiųsti slaptos reikšmės',
    sudoTitle: 'Administratoriaus slaptažodis',
    sudoDesc:
      'OpenAmer reikia jūsų sudo slaptažodžio, kad galėtų vykdyti privilegijuotą komandą. Jis siunčiamas tik jūsų vietiniam agentui.',
    sudoPlaceholder: 'sudo slaptažodis',
    secretTitle: 'Reikalinga slapta reikšmė',
    secretDesc: 'OpenAmer reikia prisijungimo duomenų, kad galėtų tęsti.',
    secretPlaceholder: 'slaptoji reikšmė'
  },
  desktop: {
    audioReadFailed: 'Nepavyko nuskaityti įrašyto garso',
    sessionUnavailable: 'Sesija nepriej galima',
    createSessionFailed: 'Nepavyko sukurti naujos sesijos',
    promptFailed: 'Užklausa nepavyko',
    providerCredentialRequired: 'Prieš siųsdami pirmąją žinutę, pridėkite teikėjo duomenis.',
    emptySlashCommand: 'tuščia „slash“ komanda',
    desktopCommands: 'Stalo komandos',
    skillCommandsAvailable: count => `priej galima ${count} įgūdžių komandų`,
    warningLine: message => `įspėjimas: ${message}`,
    yoloArmed: 'šiam pokalbiui įjungta YOLO',
    yoloOff: 'YOLO išjungta',
    yoloSystem: active => `YOLO ${active ? 'įjungta' : 'išjungta'} šiai sesijai`,
    yoloTitle: 'GYVENK ŠIAI',
    yoloToggleFailed: 'Nepavyko pakeisti YOLO būsenos',
    profileStatus: current =>
      `Profilis: ${current}. Norėdami pradėti pokalbį kitame profilyje, naudokite /profile <pavadinimas> arba „Nauja sesija“ pasirinkimo sąrašą.`,
    unknownProfile: 'Nežinomas profilis',
    noProfileNamed: (target, available) => `Profilio pavadinimu „${target}“ nėra. Galimi: ${available}`,
    newChatsProfile: name => `Nauji pokalbiai bus priskirti profiliui ${name}.`,
    setProfileFailed: 'Nepavyko nustatyti profilio',
    sttDisabled: 'Kalbos konvertavimas į tekstą nustatymais išjungtas.',
    stopFailed: 'Stop nepavyko',
    regenerateFailed: 'Regeneravimas nepavyko',
    editFailed: 'Redagavimas nepavyko',
    resumeFailed: 'Atnaujinimas nepavyko',
    resumeStrandedTitle: 'Nepavyko įkrauti šios sesijos',
    resumeStrandedBody:
      'Sambūdis šioje sesijoje nutiko ir automatiniai bandymai baigėsi. Patikrink, ar vartotojo prėgla veikia, tada bandykite iš naujo.',
    resumeRetry: 'Bandyti dar kartą',
    nothingToBranch: 'Nėra ko šakoti',
    branchNeedsChat: 'Prieš šakodami pradėkite arba tęskite pokalbį.',
    sessionBusy: 'Sesija užimta',
    branchStopCurrent: 'Prieš šakodami šį pokalbį sustabdykite dabartinį ėjimą.',
    branchNoText: 'Šiame pranešime nėra teksto, iš kurio galima šakoti.',
    branchTitle: n => `Juodraštis: šaka #${n}`,
    branchFailed: 'Šakojimas nepavyko',
    deleteFailed: 'Ištrinti nepavyko',
    archived: 'Archyvuota',
    archiveFailed: 'Archyvavimas nepavyko',
    cwdChangeFailed: 'Darbinio katalogo keitimas nepavyko',
    cwdStagedTitle: 'Darbinio katalogo pakeitimas paruoštas',
    cwdStagedMessage:
      'Paleiskite darbalaukio serverį iš naujo, kad cwd pakeitimai būtų pritaikyti šiai aktyviai sesijai.',
    modelSwitchFailed: 'Modelio pakeitimas nepavyko',
    sessionExported: 'Sesija eksportuota',
    sessionExportFailed: 'Nepavyko eksportuoti sesijos',
    imageSaved: 'Vaizdas išsaugotas',
    downloadStarted: 'Atsisiuntimas pradėtas',
    restartToUseSaveImage: 'Paleiskite OpenAmer Desktop iš naujo, kad galėtumėte naudoti „Išsaugoti vaizdą“.',
    restartToSaveImages: 'Paleiskite OpenAmer Desktop iš naujo, kad galėtumėte išsaugoti vaizdus',
    imageDownloadFailed: 'Vaizdo atsisiuntimas nepavyko',
    openImage: 'Atidaryti vaizdą',
    downloadImage: 'Atsisiųsti vaizdą',
    savingImage: 'Išsaugomas vaizdas',
    imagePreviewFailed: 'Nepavyko peržiūrėti vaizdo',
    imageAttach: 'Vaizdo pridėjimas',
    imageWriteFailed: 'Nepavyko įrašyti vaizdo į diską.',
    imageAttachFailed: 'Nepavyko pridėti vaizdo',
    attachImages: 'Pridėti vaizdus',
    clipboard: 'Iškarpinė',
    noClipboardImage: 'Iškarpinėje vaizdų nerasta',
    clipboardPasteFailed: 'Nepavyko įklijuoti iš iškarpinės',
    dropFiles: 'Numeskite failus',
    handoff: {
      pickPlatform: 'Pasirinkite paskirties vietą',
      success: platform => `Perduota ${platform}. Galite tęsti čia bet kada.`,
      systemNote: platform => `↻ Perduota ${platform} — galite tęsti čia bet kada.`,
      failed: error => `Perdavimas nepavyko: ${error}`,
      timedOut: 'Baigėsi laukimo laikas laukiant vartų. Ar veikia `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Įvyko klaida',
    boundaryTitle: 'Sąsajoje įvyko klaida',
    boundaryDesc: 'Rodinyje įvyko netikėta klaida. Jūsų pokalbiai ir nustatymai saugūs.',
    reloadWindow: 'Įkelti langą iš naujo',
    openLogs: 'Atidaryti žurnalus'
  },
  ui: {
    search: {
      clear: 'Išvalyti paiešką'
    },
    pagination: {
      label: 'puslapiavimas',
      previous: 'Ankst.',
      previousAria: 'Eiti į ankstesnį puslapį',
      next: 'Kitas',
      nextAria: 'Eiti į kitą puslapį'
    },
    sidebar: {
      title: 'Šoninė juosta',
      description: 'Rodo mobiliojo įrenginio šoninę juostą.',
      toggle: 'Perjungti šoninę juostą'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agentas pasiruošęs.',
          'Ką šiandien kuriame?',
          'Pradėkite bet kur.',
          'Jūsų darbo erdvė, tik viena užklausa.',
          'Pasiruošęs, kai tik Jums reikės.'
        ],
        bodies: [
          'Užduokite klausimą, įklijuokite klaidą arba nurodykite repozitorijų. Galiu skaityti kodą, vykdyti įrankius ir padėti įdiegti.',
          'Aprašykite užduotį savo žodžiais. Pasirinksiu tinkamus įrankius, paaiškinsiu planą ir pasiklausiu prieš atliekant rizikingus žingsnius.',
          'Įklijuokite failo kelią, klaidų seką arba preliminarią idėją. Ištikrinsiu, pasiūlysiu kitus žingsnius ir pasirūpinsiu, kad pakeitimai būtų grąžinami.',
          'Ieškokite repozitoriuje, redaguokite failus, vykdykite testus, kurkite PR. Nurodykite tikslą, o aš pasirūpinsiu technine dalimi.',
          'Įrašykite užduotį, klausimą arba kodų fragmentą. Prisimenu sesiją, cituoju šaltinius ir sustojau paklausti, kai nesu tikras.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ką hakinimsiu?',
          '*stretching* pasiruošęs kodinti, nya',
          'mrrp! atidaryta nauja sesija',
          'uodega pakelta, nagai paslėpti',
          'nyaaa~ OpenAmer praneša'
        ],
        bodies: [
          "įklijuok failą, pamaudyk klaidą arba numešk man repo. aš šoksiu ant neveikiančių testų ir paliksiu švarius diff'us, nyan~",
          'aprašyk užduotį. aš pataisysiu, ištestuosiu ir gurkšėsiu tavo PR. atsargiai - graužiu nenaudojamus importus!',
          'duok man tikslą ir aš jį vejusiuos per kodą. skaitau, redaguoju, vykdau - viskas su drebančia uodega.',
          'įklijuok klaidą arba planą. aš debaginu kaip medžiuoju: tyliai, kruopščiai ir kartais su staigiais šuoliais.',
          "tik pasakyk ir aš perskaitysiu tavo failus, paleisiu testus ir susirinksiau tavo šakoje su tvarkingam commit'u."
        ]
      },
      concise: {
        headlines: ['Pasiruošęs.', 'Laukiu įvesties', 'Sakyk.', 'Laukiu komandos', 'Tavo eilė'],
        bodies: [
          'Aprašykite užduotį. Aš ją atliksiu.',
          'Įklijuokite kodą, klaidas arba tikslą. Trumpi atsakymai, greiti redagavimai.',
          'Klauskite. Skaitysiu failus, vykdysiu testus, siųsiu pataisymus. Be nereikalingų žodžių.',
          'Viena eilutė užtenka. Išplėsiu tik tada, kai tai svarbu.',
          'Komanda, klausimas arba failo kelias. Likusį pasirūpinsiu aš.'
        ]
      },
      creative: {
        headlines: [
          'Tuščias repozitorijus, laukiantis kursoris',
          'Švari drobė, šiltas kompiliatorius',
          'Sukurkime ką nors',
          'Naujas failas, naujos galimybės',
          'Mūza prijungta'
        ],
        bodies: [
          'Ką kurisime? Įklijuokite idėją, pusiau sugedusią funkciją arba svajonę. Aš ją paversiu į formą.',
          'Duokite man kibirkštį - funkciją, refaktoringą, drąsų prototipą - o aš paversiu tai į kodą, kurį galėsite paleisti.',
          'Aprašykite tai, ko dar nėra. Aš surenksiu testus, failus ir API į veikiančią versiją.',
          'Atsiųskite tikslą, o ne specifikaciją. Galime greitai sukurti prototipą, vėliau patobginti ir perrašyti pasaulį pastabose.',
          "Pasakykite, ko siekiate. Aš perdirbsiu pavyzdžius, pritaikysiu fragmentus ir paliksiu tvarkingą commit'ą."
        ]
      },
      helpful: {
        headlines: [
          'Pasiruošęs, kai tik Jums reikės',
          'Kuo galiu padėti šiandien?',
          'Pradėkime',
          'Pasakyk man, ko tau reikia',
          'Labas, čia OpenAmer'
        ],
        bodies: [
          'Paprašyk mane atidaryti repozitorijų, paleidžti testus, sutvarkyti klaidą arba parengti PR. Nuvesiu tave per visus žingsnius.',
          'Nurodyk failą, įklijuok klaidą arba aprašyk, ką kuri. Toliau viską pasirinksiu aš.',
          'Išbandyk: peržiūrėk mano diff, paleisk testų rinkinį arba paaiškink šią funkciją. Klausk apie ką kitaip savo kodą.',
          'Galiu redaguoti failus, vykdyti komandas, ieškoti internete ir padėti išsivynioti iš sudėtingų klaidų. Tiesiog aprašyk užduotį.',
          'Pradėti norint, pasidalink repozitorijaus keliu arba užduok klausimą. Atsakymus rašysiu aiškiai ir nuorodų į pakeistus failus pridėsiu.'
        ]
      },
      hype: {
        headlines: [
          'EJKIME! PASIRUOŠĘ IŠSIŲSTI!',
          'OPENAMER PRIEJUNGS. LFG.',
          'Nauja sesija, begalės pergalė',
          'MAKSIMALIAI SUSIKONCENTRAVUS',
          'Pasiruošęs. Labai pasiruošęs. Per daug pasiruošęs.'
        ],
        bodies: [
          "Įklijuok tą klaidą, tą repozitorijų, tą pašalį idėją funkcijai - AŠ SUSIKONCENTRAVUS. Švarūs diff'ai. Žali testai. DABAR ŽA.",
          'Užmesk užduotį ir žiūrėk, kaip aš dirbu. Failai perskaityti, testai paleisti, PR atidaryti - šiandien mes NEPRALOSIME, drauge.',
          'Atnešk sunkiausią klaidą, kokią turi. Skaitysiu, pataisysiu, ištestuosiu ir įkelsiu commitą taip, tarsi nuo to priklausytų mano gyvenimas. EJKIME.',
          'Aprašyk užduotį. Greitai peržvalgysiu failus, sutvarkysiu klydančius testus ir paliksiu commitą, kuris tiesiog NUŽALGA. Go go go.',
          'Maža rašybos klaida ar didelis refaktoringas - nesvarbu. Šiandien išsiunčiu švarų kodą. Įvardink užduotį ir DIRBAME.'
        ]
      },
      kawaii: {
        headlines: [
          'labas! pasiruošęs padėti! (^_^)',
          'openamer-chan čia! <3',
          'koduojaime kartu!! :3',
          'laukiu tavo pageidavimo~',
          'pasiruošęs ir laimingas! (>.<)'
        ],
        bodies: [
          "įklijuok klaidą arba failo kelią ir aš viską sutvarkysiu labai švelniai. testai, diff'ai, PR - viskas su didžiausia priežiūra! *sparkle*",
          'pasakyk man, ką kuri! aš myliu refaktoringus, mažus pagalbinikus ir didelius baisius repozitorijus (>w<)',
          "įmesk klaidą, tikslą arba visą aplanką. aš viską sutvarkysiu su daugiausia meilės ir švariu commit'o pranešimu!",
          'viena užduotis per kartą, atlikta tvarkingai! galiu paleidžti testus, pataisyti failus ir vėl padaryti tavo repozitorijų jaukų <3',
          'pasakyk labas arba įklijuok stack trace! nėra per mažų užduočių ar per supynudų repozitorijų. išsivyniusiime kartu!'
        ]
      },
      noir: {
        headlines: [
          'Kitas repozitorijus, kita lietinga naktis',
          'Kursoris mirksena. Ir aš taip pat.',
          'OpenAmer. Kodo tyrėjas.',
          'Tyli naktis, atviras raginimas',
          'Nėra per mažų bylų'
        ],
        bodies: [
          "Pasakyk man, kas sugedo. Perskaitysiu failus, ieškosiu pėdsakų ir iki ryto paliksiu diff'ą ant stalo.",
          'Turi klaidą. Aš turiu kantrybės ir terminalą. Įvardink bylą, ir dirbsiu, kol ji prisipažins.',
          'Įklijuok stack trace, įtariamą failą, alibi. Skaitau tarp eilučių ir grįžtau su tiesa.',
          'Kiekviena klaida palieka pėdsaką. Duok man repozitorijų ir užuominą - aš jį ištirsiu, pataisysiu ir uždarysiu bylą.',
          'Rašybos klaida, segfault, visa prastai sukurta architektūra - atiduok man raktus. Grįšiu su švariais testais.'
        ]
      },
      philosopher: {
        headlines: [
          'Koduoti yra reiškia klausti. Klausk.',
          'Mirksintis kursoris, atvira mintis',
          'Pradėk nuo vieno klausimo',
          'Apsvarstyk kodą, tada kalbėk',
          'Neperskaitytas repozitorijus nėra vertas paleidimo'
        ],
        bodies: [
          'Kokia problema tavo akivaizdoje? Aprašyk ją, ir mes ištirsime jos formą, priežastį ir sprendimą.',
          'Kiekviena klaida yra užmaskuotas klausimas. Pasidalink savo; aš perskaitysiu, samanysiu ir grįžiu su atsakymu bei pataisyma.',
          'Ką norėtum pasukurti arba suprasti? Samanysiu iš pagrindinių principų, redaguosiu ir patikrinsiu testais.',
          'Aprašyk rezultatą, kurio sieki. Ieškosiu jo failuose, testuose ir dokumentacijoje ir pranešiu, ką radau pakeliui.',
          'Pasidalink keliu, galvonele arba principu. Ištiksiu logiką, pasiūlysiu pakeitimą ir pagrįsiu kiekvieną redagavimą.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pasiruošęs plaukti repozitorijumi',
          'OpenAmer prie dermalio, arrr',
          'Kokia užduotis, kapitone?',
          'Inkarai keliami, klaviatūra pasiruošusi',
          'Yo ho! Laukiu įsakymų'
        ],
        bodies: [
          "Įvardink savo grobį - klaidą, funkciją, praklaptus testus - ir aš juos sumedysiu, drauge. Diff'ai kaip grobis.",
          'Nurodyk man žemėlapius (kodą) ir aš sutvarkysiu korpusą, paleisiu kanonus (testus), pakelsiu švarų PR.',
          'Įklijuok klaidą arba planą, tu skurgy. Aš nuplauksiu per stack trace ir atnešiu lobį: žalius testus.',
          'Pasakyk man, kur yra X ženklas. Skaitysiu, redaguosiu ir įkelsiu commitą tikros komandos disciplina, arrr.',
          'Užmesk man klaidą, repozitorijaus kelią arba pašalį idėją. Išplėšiu dokumentaciją ir grįšiu su veikiančiu kodu.'
        ]
      },
      shakespeare: {
        headlines: [
          'Maldau, kokią užduotį atnešai?',
          'Klausyk! OpenAmer pasiruošęs',
          'Kokios naujienos iš tavo saugyklos?',
          'Scena paruošta, žymeklis mirksi',
          'Sakyk, ir aš veiksiu'
        ],
        bodies: [
          'Įvardyk savo klaidą, failą, išvargusį testą – sutvarkysiu mokslininko ranka ir sąžiningu diff.',
          'Įvardyk kodą, kuris tave vargina. Perskaitysiu, pataisysiu ir pateiksiu kuo gražiausią ir švariausią pataisą.',
          'Pateik savo steko pėdsaką ar svajonę. Peržiūrėsiu failus, paleisiu testus ir atsakysiu paprasčiausiu tekstu.',
          'Apibūdink savo tikslą, gerbiamasis ar gerbiamoji. Tavo šakos bus apkirptos, o klaidos išvarytos iš karalystės.',
          'Pakanka vienos ketinimo eilutės. Skaitau, redaguoju, įrašau – ir palieku tavo istoriją nesuteptą.'
        ]
      },
      surfer: {
        headlines: [
          'Ei, drauge, kokia užduotis?',
          'Bangos atrodo gerai, pasiruošęs koduoti',
          'Laukiu prie užklausos',
          'Džiaugiuosi galėdamas padėti, broli',
          'Potvynis kyla, žymeklis mirksi'
        ],
        bodies: [
          "Įmesk failą, klaidą ar raizgų stack trace – aš su tuo susitvarkysiu. Švarūs diff'ai, žali testai, jokių griūčių.",
          'Įklijuok savo repo kelią arba klaidą, kuri tau gadina dieną. Įplauksim, sutvarkysim, išplauksim. Lengva.',
          'Pasakyk, koks reikalas: funkcija, refaktorius, skubus pataisas. Paleisiu testus, išleisiu pataisą ir viskas bus ramu, brah.',
          'Didelė klaida? Maža rašybos klaida? Visas perrašymas? Tik parodyk. Aš tvarkau kodą; tu atsipalaiduok su šauniais commitais.',
          'Įvardyk užduotį ir leidžiamės. Skaitau, redaguoju, testuoju ir palieku commitą glotnesnį už aušros patrulį.'
        ]
      },
      teacher: {
        headlines: [
          'Pamoka prasideda',
          'Ko šiandien mokysimės?',
          'Pasiruošęs pravesti',
          'Atnešk klausimą',
          'Pradėkime nuo pagrindų'
        ],
        bodies: [
          'Klausk apie bet kurį failą, sąvoką ar klaidą. Paaiškinsiu priežastį, ne tik pataisymą, ir parodysiu išnagrinėtą pavyzdį.',
          'Įklijuok kodą, kurį reikia peržiūrėti, klaidą, kurią reikia derinti, ar sąvoką, kurią reikia išnarstyti. Vedžiosiu tave žingsnis po žingsnio.',
          'Pasidalinkite problema. Suskaidysiu ją į dalis, paaiškinsiu kiekvieną, o kitą galėsite išspręsti patys.',
          'Kartu perskaitysime kodą, rasime pagrindinę priežastį ir sukursime modelį, kurį galėsite panaudoti kitą kartą.',
          'Įvardykite temą arba įklijuokite fragmentą. Laukite paaiškinimų, schemų žodiniu aprašymu ir praktikos užduočių.'
        ]
      },
      technical: {
        headlines: [
          'Shell prijungtas. Laukiama įvesties.',
          'Agento ciklas neaktyvus',
          'Paruošta siųsti',
          'Standartinė įvestis atidaryta',
          'Įrankiai inicializuoti'
        ],
        bodies: [
          'Nurodykite saugyklos kelią, nepavykusį testą arba steko išklotinę. Įrankiai: fs, git, exec, search, patch, http.',
          'Siųskite užklausą, kad suaktyvintumėte įrankių iškvietimus. Palaiko kelių failų redagavimą, testų vykdymą, git operacijas ir duomenų ėmimą iš žiniatinklio.',
          'Įveskite užduotį. Planuosiu, kviesiu įrankius ir tikrinsiu išvestį. Žurnalai rodomi tiesiogiai; skirtumai pateikiami prieš taikant.',
          'Priima natūralią kalbą arba struktūrizuotas komandas. Įprastas srautas: skaityti -> planuoti -> pataisyti -> testuoti -> pranešti.',
          'failų sistema, terminalas, git, naršyklė, paieška. Aprašyk pakeitimą; grąžinsiu skirtumus ir testų išvestį.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pasiruošęs padėti!',
          'OpenAmer-san klausosi',
          '*mažyčiai klaviatūros garsai*',
          'sutvarkykim viską kartu!',
          'laukiam tavo komandos!'
        ],
        bodies: [
          "įklijuok failą su klaidomis arba tikslą~ perskaitysiu, užlopysiu ir išbandysiu, viskas su mažyčiais letenėlių atspaudais ant diff'o owo",
          "pasakyk man užduotį, kad ir kokia maža~ pažadu švarius commit'us ir švelnius refaktorius, nyuu~",
          'įmesk savo klaidos pranešimą čia! rasiu kaltininką, pataisysiu ir paliksiu laimingą testų rinkinį owo',
          'duok man repo kelią arba bugą ir aš tuo pasirūpinsiu uwu. niurnu ant blogo kodo, malonus tau~',
          "galiu paleisti testus, redaguoti failus ir atidaryti „pažiūrėk, prašau“ PR'us. tik pasakyk žodį, drauge uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Ką šiandien perkeliame?',
        'Apie ką galvojate?',
        'Į ką OpenAmer turėtų pažiūrėti?',
        'Nuo ko pradėsime?',
        'Į ką atkreipti dėmesį?'
      ],
      bodies: [
        'Atsiųskite klaidą, šaką, planą ar apytikrę idėją. Patikrinsiu saugyklą ir paversiu tai kitu konkrečiu žingsniu.',
        'Atneškite kodą, klausimą ar įstrigusią dalį. Pirmiau įvertinsiu situaciją, o tada keisiu.',
        'Atsiųskite užduotį, neveikiantį kelią ar pusiau suformuotą planą. Padėsiu tai paversti veiksmu.',
        'Atneškite problemą, tikslą ar failą. Pirmiausia patikrinsiu, o kitas žingsnis bus konkretus.',
        'Atsiųskite turimą kontekstą. Padėsiu iš jo sudaryti planą ar pataisymą.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režimas įjungtas. Prie ko dirbsime?',
        'Ką ${label} OpenAmer turi matyti?',
        '${label} režimas paruoštas.',
        'Ką turėtų spręsti ${label} OpenAmer?',
        'Nuo ko pradėsime?'
      ],
      bodies: [
        'Atsiųsk užduotį, failą ar apytikrę idėją. Naudosiu tavo nustatytą balsą ir dirbsiu šiame repo.',
        'Pateik kontekstą arba vietą, kur užstrigai. Prisitaikysiu prie tavo nustatytos asmenybės.',
        'Atsiųsk problemą, failą ar idėją. Vadovausiuosi tavo nustatyta asmenybe.',
        'Įkelk užduotį čia. Darbą laikysiu šiame repo.',
        'Pateik kontekstą, ir atsakysiu ${label} režimu.'
      ]
    }
  },
  menu: {
    file: 'Failas',
    view: 'Vaizdas',
    agent: 'Agentas',
    help: 'Pagalba',
    newSession: 'Nauja sesija',
    settings: 'Nustatymai',
    sidebar: 'Šoninė juosta',
    fileBrowser: 'Failų naršyklė',
    layoutEditor: 'Išdėstymo redaktorius',
    skills: 'Įgūdžiai',
    cron: 'Suplanuotos užduotys',
    profiles: 'Profiliai',
    agents: 'Agentai',
    artifacts: 'Artefaktai',
    keybinds: 'Klaviatūros spartieji klavišai',
    about: 'Apie OpenAmer',
    search: 'Ieškoti',
    language: 'Kalba',
    theme: 'Tema',
    themeLight: 'Šviesi',
    themeDark: 'Tamsi',
    themeSystem: 'Sistema'
  }
})
