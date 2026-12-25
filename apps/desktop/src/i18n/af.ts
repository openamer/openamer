import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// af — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const af = defineLocale({
  common: {
    apply: 'Toepas',
    back: 'Terug',
    save: 'Stoor',
    saving: 'Stoor…',
    cancel: 'Kanselleer',
    change: 'Verander',
    choose: 'Kies',
    clear: 'Vee uit',
    close: 'Sluit',
    collapse: 'Vou in',
    confirm: 'Bevestig',
    connect: 'Koppel',
    connecting: 'Koppel tans',
    continue: 'Gaan voort',
    copied: 'Gekopieer',
    copy: 'Kopieer',
    copyFailed: 'Kopieer het misluk',
    delete: 'Verwyder',
    docs: 'Dokke',
    done: 'Klaar',
    error: 'Fout',
    expand: 'Vou uit',
    failed: 'Misluk',
    formatJson: 'Formateer JSON',
    free: 'Gratis',
    loading: 'Laai…',
    notSet: 'Nie gestel nie',
    refresh: 'Verfris',
    remove: 'Verwyder',
    replace: 'Vervang',
    retry: 'Probeer weer',
    run: 'Voer uit',
    send: 'Stuur',
    set: 'Stel',
    skip: 'Slaan oor',
    update: 'Opdateer',
    on: 'Aan',
    off: 'Af',
    tryHint: term => `Probeer “${term}”`
  },
  fileMenu: {
    revealFinder: 'Wys in Finder',
    revealExplorer: 'Wys in File Explorer',
    revealFileManager: 'Maak bevattende gids oop',
    revealInSidebar: 'Wys in lêerboom',
    copyPath: 'Kopieer pad',
    copyRelativePath: 'Kopieer relatiewe pad',
    rename: 'Hernoem…',
    delete: 'Verwyder',
    renameTitle: 'Hernoem',
    renameLabel: 'Nuwe naam',
    deleteBody: 'Dit sal na die Asblik geskuif word — jy kan dit daarvandaan herstel.',
    pathCopied: 'Pad gekopieer',
    deleteTitle: name => `Vee ${name} uit?`
  },
  boot: {
    ready: 'OpenAmer Desktop is gereed',
    steps: {
      connectingGateway: 'Koppel aan lewendige lessenaarpoort',
      loadingSettings: 'Laai OpenAmer-instellings',
      loadingSessions: 'Laai onlangse sessies',
      startingDesktopConnection: 'Begin lessenaarverbinding',
      startingOpenAmerDesktop: 'Begin OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-agtergrondproses het afgesluit.',
      backgroundExitedDuringStartup: 'OpenAmer-agtergrondproses het tydens opstart afgesluit.',
      backendStopped: 'Agterkant gestop',
      desktopBootFailed: 'Lessenaar-opstart het misluk',
      gatewayConnectionLost: 'Verbinding met die gateway verloor',
      gatewaySignInRequired: 'Gateway-aanmelding vereis',
      ipcBridgeUnavailable: 'Lessenaar-IPC-brug is nie beskikbaar nie.'
    },
    failure: {
      title: 'OpenAmer kon nie begin nie',
      description:
        'Die agtergrond-gateway het nie opgekom nie. Probeer een van die herstelstappe hieronder. Niks hier verwyder jou gesprekke of instellings nie.',
      remoteTitle: 'Afgeleë-gateway-aanmelding vereis',
      remoteDescription:
        'Jou afgeleë gateway-sessie het verval. Meld weer aan om te herverbind. Niks hier verwyder jou gesprekke of instellings nie.',
      retry: 'Probeer weer',
      repairInstall: 'Herstel installasie',
      useLocalGateway: 'Gebruik plaaslike gateway',
      gatewaySettings: 'Gateway-instellings',
      back: 'Terug',
      openLogs: 'Maak logs oop',
      repairHint: "Herstel voer die installeerder weer uit en kan 'n paar minute duur op 'n nuwe masjien.",
      signOutAndSignIn: 'Meld af & meld aan',
      remoteFailureHint:
        'Kontroleer die gateway-URL en aanmelding onder Gateway-instellings, of skakel oor na die plaaslike gateway.',
      hideRecentLogs: 'Versteek onlangse logs',
      showRecentLogs: 'Wys onlangse logs',
      signedInTitle: 'Aangemeld',
      signedInMessage: 'Herverbind tans met die afgeleë gateway…',
      signInIncompleteTitle: 'Aanmelding onvolledig',
      signInIncompleteMessage: 'Die aanmeldvenster het gesluit voordat verifikasie voltooi is.',
      signInFailed: 'Aanmelding misluk',
      signInToRemoteGateway: 'Meld aan by afgeleë gateway',
      identityProvider: 'jou identiteitsverskaffer',
      remoteSignInHint: signInLabel =>
        `Teken uit die gestoorde afstand-blaaier-sessie, en maak dan ${signInLabel} oop. Gebruik die plaaslike gateway om na die gebundelde backend te skakel.`,
      signInWithProvider: provider => `Teken in met ${provider}`
    },
    desktopBootFailedWithMessage: message => `Desktop-boot het misluk: ${message}`
  },
  notifications: {
    region: 'Kennisgewings',
    hide: 'Versteek',
    show: 'Wys',
    clearAll: 'Vee alles uit',
    dismiss: 'Maak kennisgewing toe',
    details: 'Besonderhede',
    copyDetail: 'Kopieer detail',
    copyDetailFailed: 'Kon nie kennisgewingdetail kopieer nie',
    backendOutOfDateTitle: 'Backend verouderd',
    backendOutOfDateMessage:
      'Jou OpenAmer-backend is ouer as hierdie desktop-bou en werk dalk nie korrek nie. Dateer op om hulle te belyn.',
    installMethodUnsupportedTitle: 'Onondersteunde installasiemetode',
    updateOpenAmer: 'Dateer OpenAmer op',
    updateReadyTitle: 'Opdatering gereed',
    seeWhatsNew: 'Sien wat nuut is',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT benodig ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs het die API-sleutel verwerp (401).',
      gatewayAuthFailed: 'Gateway-verifikasie het misluk — kontroleer jou API_SERVER_KEY.',
      methodNotAllowed:
        'Die lessenaar-agterkant het daardie versoek verwerp (405 Method Not Allowed). Probeer OpenAmer Desktop herbegin.',
      microphonePermission: 'Mikrofoontoestemming is geweier.',
      openaiRejectedApiKey: 'OpenAI het die API-sleutel verwerp.',
      openaiTtsNeedsKey: 'OpenAI TTS benodig VOICE_TOOLS_OPENAI_KEY of OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI het die API-sleutel verwerp (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Stel spraak-na-teks in om stemmodus te gebruik.',
      couldNotStartSession: 'Kon nie stemsessie begin nie',
      microphoneAccessDenied: 'Mikrofoontoegang is geweier.',
      microphoneConstraintsUnsupported: 'Mikrofoonbeperkings word nie deur hierdie toestel ondersteun nie.',
      microphoneFailed: 'Mikrofoon het misluk',
      microphoneInUse: "Mikrofoon word reeds deur 'n ander app gebruik.",
      microphonePermissionDenied: 'Mikrofoontoestemming is geweier.',
      microphoneStartFailed: 'Kon nie mikrofoonopname begin nie.',
      microphoneUnsupported: 'Hierdie runtime ondersteun nie mikrofoonopname nie.',
      noMicrophone: 'Geen mikrofoon is gevind nie.',
      noSpeechDetected: 'Geen spraak bespeur nie',
      playbackFailed: 'Stemterugspeling het misluk',
      recordingFailed: 'Stemopname het misluk',
      transcriptionFailed: 'Stemtranskripsie het misluk',
      transcriptionUnavailable: 'Stemtranskripsie is nog nie beskikbaar nie.',
      tryRecordingAgain: 'Probeer weer opneem.',
      unavailable: 'Stem onbeskikbaar'
    },
    native: {
      approvalTitle: 'Goedkeuring nodig',
      approveAction: 'Goedkeur',
      rejectAction: 'Verwerp',
      inputTitle: 'Inset nodig',
      inputBody: 'OpenAmer wag vir jou antwoord.',
      turnDoneTitle: 'OpenAmer het klaargemaak',
      turnDoneBody: 'Die antwoord is gereed.',
      turnErrorTitle: 'Beurt het misluk',
      backgroundDoneTitle: 'Agtergrondtaak voltooi',
      backgroundFailedTitle: 'Agtergrondtaak misluk',
      creditsTitle: 'Krediete'
    },
    more: count => `${count} meer ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nuwe verandering${count === 1 ? '' : 's'} beskikbaar.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-krediete op',
    fallbackMessage: 'Jou rekening het nie krediete nie. Voeg krediete by om voort te gaan.',
    openBilling: 'Maak fakturering oop',
    addCredits: 'Voeg krediete by',
    dismiss: 'Sluit',
    titleProvider: provider => `Krediete opgebruik — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Verberg sybalk',
    showSidebar: 'Wys sybalk',
    search: 'Soek',
    searchTitle: 'Soek sessies, aansigte en aksies',
    swapSidebarSides: 'Ruil sybalkkante',
    swapSidebarSidesTitle: 'Ruil sessies- en lêerblaaierkante',
    hideRightSidebar: 'Versteek regter sybalk',
    showRightSidebar: 'Wys regter sybalk',
    muteHaptics: 'Demp haptiek',
    unmuteHaptics: 'Skakel haptiek aan',
    openSettings: 'Open instellings',
    openStarmap: 'Open geheuegrafiek',
    openKeybinds: 'Sleutelbordkortpaaie',
    layoutEditor: 'Uitlegredigeerder',
    layoutEditorTitle: 'Uitlegredigeerder â€” âŒ˜-click stel die uitleg terug',
    minimize: 'Minimeer',
    maximize: 'Maksimeer',
    closeWindow: 'Sluit'
  },
  keybinds: {
    title: 'Sleutelbordkortpaaie',
    search: 'Soek kortpaaie…',
    rebind: 'Herbind',
    reset: 'Stel terug na verstek',
    resetAll: 'Stel alles terug',
    pressKey: "Druk 'n sleutel…",
    set: 'stel',
    categories: {
      composer: 'Opsteller',
      profiles: 'Profiele',
      session: 'Sessie',
      navigation: 'Navigasie',
      view: 'Aansig'
    },
    actions: {
      'keybinds.openPanel': 'Open sleutelbordkortpaaie',
      'nav.commandPalette': 'Open opdragpalet',
      'nav.commandCenter': 'Open opdragsentrum',
      'nav.settings': 'Open instellings',
      'nav.profiles': 'Open profiele',
      'nav.skills': 'Open vaardighede',
      'nav.messaging': 'Open boodskappe',
      'nav.artifacts': 'Open artefakte',
      'nav.cron': 'Open geskeduleerde take',
      'nav.agents': 'Open agente',
      'session.new': 'Nuwe sessie',
      'session.newTab': 'Nuwe sessie-oortjie',
      'session.newWindow': 'Nuwe venster',
      'session.next': 'Volgende sessie',
      'session.prev': 'Vorige sessie',
      'session.slot.1': 'Skakel na onlangse sessie 1',
      'session.slot.2': 'Skakel na onlangse sessie 2',
      'session.slot.3': 'Skakel na onlangse sessie 3',
      'session.slot.4': 'Skakel na onlangse sessie 4',
      'session.slot.5': 'Skakel na onlangse sessie 5',
      'session.slot.6': 'Skakel na onlangse sessie 6',
      'session.slot.7': 'Skakel na onlangse sessie 7',
      'session.slot.8': 'Skakel na onlangse sessie 8',
      'session.slot.9': 'Skakel na onlangse sessie 9',
      'session.focusSearch': 'Soek sessies',
      'session.togglePin': 'Vaspen / ontpen huidige sessie',
      'workspace.newWorktree': 'Nuwe werkboom',
      'composer.focus': 'Fokus op samesteller',
      'composer.modelPicker': 'Maak modelkieser oop',
      'composer.voice': 'Begin / stop stemgesprek',
      'view.toggleSidebar': 'Wissel sessies-sybalk',
      'view.toggleRightSidebar': 'Wissel lêerblaaier',
      'view.toggleReview': 'Wissel nasienpaneel',
      'view.showFiles': 'Wys lêerblaaier',
      'view.showTerminal': 'Wissel terminaal',
      'view.newTerminal': 'Nuwe terminaal',
      'view.nextTerminal': 'Volgende terminaal',
      'view.prevTerminal': 'Vorige terminaal',
      'view.closeTerminal': 'Sluit terminaal',
      'view.terminalSelection': 'Stuur terminaalseleksie na komponeerder',
      'view.closeTab': 'Sluit oortjie',
      'view.reopenTab': 'Heropen geslote oortjie',
      'view.flipPanes': 'Wissel kantbalkkante',
      'appearance.toggleMode': 'Wissel lig / donker',
      'profile.default': 'Skakel oor na verstekprofiel',
      'profile.switch.1': 'Skakel oor na profiel 1',
      'profile.switch.2': 'Skakel oor na profiel 2',
      'profile.switch.3': 'Skakel oor na profiel 3',
      'profile.switch.4': 'Skakel oor na profiel 4',
      'profile.switch.5': 'Skakel oor na profiel 5',
      'profile.switch.6': 'Skakel oor na profiel 6',
      'profile.switch.7': 'Skakel oor na profiel 7',
      'profile.switch.8': 'Skakel oor na profiel 8',
      'profile.switch.9': 'Skakel oor na profiel 9',
      'profile.switch.10': 'Skakel oor na profiel 10',
      'profile.switch.11': 'Skakel oor na profiel 11',
      'profile.switch.12': 'Skakel oor na profiel 12',
      'profile.switch.13': 'Skakel oor na profiel 13',
      'profile.switch.14': 'Skakel oor na profiel 14',
      'profile.switch.15': 'Skakel oor na profiel 15',
      'profile.switch.16': 'Skakel oor na profiel 16',
      'profile.switch.17': 'Skakel oor na profiel 17',
      'profile.switch.18': 'Skakel oor na profiel 18',
      'profile.next': 'Volgende profiel',
      'profile.prev': 'Vorige profiel',
      'profile.toggleAll': 'Wissel alle-profiele-aansig',
      'profile.create': 'Skep profiel',
      'composer.send': 'Stuur boodskap',
      'composer.newline': 'Voeg nuwe reël in',
      'composer.steer': 'Rig die lopende beurt',
      'composer.queue': 'Boodskap in wagry',
      'composer.sendQueued': 'Stuur volgende wagry-beurt',
      'composer.mention': "Verwys na lêers, vouers, URL's",
      'composer.slash': 'Skuinsstreep-opdragpalet',
      'composer.help': 'Vinnige hulp',
      'composer.history': 'Wissel popover / geskiedenis',
      'composer.cancel': 'Sluit popover · kanselleer uitvoering'
    },
    subtitle: open => `Klik 'n kortpad om dit te herbind · ${open} maak hierdie paneel weer oop.`,
    conflictWith: label => `Ook gebind aan “${label}”`
  },
  language: {
    label: 'Taal',
    description: 'Kies die taal vir die lessenaar-koppelvlak.',
    saving: 'Stoor taal…',
    saveError: 'Taalopdatering misluk',
    switchTo: 'Wissel taal',
    searchPlaceholder: 'Soek tale…',
    noResults: 'Geen tale gevind'
  },
  settings: {
    closeSettings: 'Sluit instellings',
    exportConfig: 'Eksporteer konfigurasie',
    importConfig: 'Importeer konfigurasie',
    resetToDefaults: 'Herstel na verstek',
    resetConfirm: 'Herstel alle instellings na OpenAmer-verstek?',
    exportFailed: 'Eksport het misluk',
    resetFailed: 'Herstel het misluk',
    nav: {
      providers: 'Verskaffers',
      providerAccounts: 'Rekeninge',
      providerApiKeys: 'API-sleutels',
      providerCustomEndpoints: 'Pasgemaakte eindpunte',
      gateway: 'Deurgang',
      apiKeys: 'Gereedskap en sleutels',
      keybinds: 'Sleutelbordkortpaaie',
      keysTools: 'Gereedskap',
      keysSettings: 'Instellings',
      archivedChats: 'Geargiveerde gesprekke',
      about: 'Oor',
      billing: 'Fakturering',
      notifications: 'Kennisgewings',
      plugins: 'Invoegtoepassings',
      mcp: 'MCP',
      groups: {
        chat: 'Gesprek & antwoorde',
        connect: 'Toegang & sleutels',
        behavior: 'Gedrag',
        surface: 'Koppelvlak',
        system: 'Stelsel'
      },
      appearanceViews: {
        display: 'Vertoning',
        language: 'Taal',
        pet: 'Metgesel',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Hoofmodel',
        fallback: 'Terugvalmodelle',
        auxiliary: 'Bykomende modelle',
        subagents: 'Subagente',
        moa: 'Mengsel van agente'
      }
    },
    plugins: {
      title: 'Lessenaar-invoegtoepassings',
      blurb:
        "UI-uitbreidings wat in hierdie app gelaai word — saamgebundel met die bou, of in die desktop-plugins-lêergids geplaas (insluitend dié wat OpenAmer skryf). Deaktivering laai 'n invoegtoepassing lewendig af en oorleef herstarts.",
      openFolder: 'Maak invoegtoepassings-lêergids oop',
      rescan: 'Skandeer weer',
      reveal: 'Wys in lêerbestuurder',
      enable: 'Aktiveer',
      disable: 'Deaktiveer',
      failed: 'misluk',
      empty: 'Nog geen lessenaar-invoegtoepassings geïnstalleer nie.',
      kinds: {
        bundled: 'saamgebundel',
        disk: 'op skyf',
        runtime: 'looptyd'
      },
      count: n => `${n} geïnstalleer`,
      manage: 'Bestuur agent-plugins'
    },
    notifications: {
      title: 'Kennisgewings',
      intro:
        'Inheemse lessenaarkennisgewings, apart van in-toepassing-kortkennisgewings. Hierdie is toestel-plaaslik — elke rekenaar hou sy eie instellings.',
      enableAll: 'Aktiveer kennisgewings',
      enableAllDesc: 'Hoofskakelaar. Skakel dit af om elke kennisgewing hieronder stil te maak.',
      focusedHint: 'Voltooiingswaarskuwings word net gestuur terwyl OpenAmer in die agtergrond is.',
      kinds: {
        approval: {
          label: 'Goedkeuring nodig',
          description: "'n Opdrag wag vir jou om dit goed te keur of te verwerp."
        },
        input: {
          label: 'Inset nodig',
          description: "OpenAmer het 'n vraag gevra of het 'n wagwoord of geheim nodig."
        },
        turnDone: {
          label: 'Antwoord gereed',
          description: "'n Beurt het klaargemaak terwyl OpenAmer in die agtergrond was."
        },
        turnError: {
          label: 'Beurt het misluk',
          description: "'n Beurt het met 'n fout geëindig."
        },
        backgroundDone: {
          label: 'Agtergrondtaak voltooi',
          description: "'n Terminalopdrag in die agtergrond is voltooi."
        },
        credits: {
          label: 'Kredietwaarskuwings',
          description: 'Krediettoegang is gepouseer of herstel.'
        }
      },
      test: 'Stuur toetskennisgewing',
      testTitle: 'OpenAmer',
      testBody: 'Kennisgewings werk.',
      testSent:
        'Toets gestuur. As niks verskyn nie, kontroleer jou OS-kennisgewingtoestemmings en Fokus/Moenie steur nie.',
      testUnsupported: 'Hierdie stelsel ondersteun nie inheemse kennisgewings nie.',
      completionSoundTitle: 'Voltooiingsklank',
      completionSoundDesc: "Speel wanneer 'n agentbeurt klaarmaak. Kies 'n voorinstelling en voorskou dit hier.",
      completionSoundPreview: 'Voorskou'
    },
    sections: {
      chat: 'Gesels',
      appearance: 'Voorkoms',
      workspace: 'Werkruimte',
      safety: 'Veiligheid',
      memory: 'Geheue en Konteks',
      voice: 'Stem',
      advanced: 'Gevorderd',
      model: 'Model'
    },
    searchPlaceholder: {
      about: 'Oor OpenAmer Desktop',
      config: 'Soek instellings...',
      gateway: 'Gateway-verbinding...',
      keys: 'Soek API-sleutels...',
      mcp: 'Soek MCP-bedieners...',
      sessions: 'Soek geargiveerde sessies...'
    },
    modeOptions: {
      light: {
        label: 'Lig',
        description: 'Helder werkskerm-oppervlaktes'
      },
      dark: {
        label: 'Donker',
        description: 'Werkruimte met lae glans'
      },
      system: {
        label: 'Stelsel',
        description: 'Volg bedryfstelsel-voorkoms'
      }
    },
    appearance: {
      title: 'Voorkoms',
      intro:
        'Hierdie is slegs lessenaar-vertoningsvoorkeure. Modus beheer helderheid; tema beheer die aksentpalet en gesels-oppervlakstyl.',
      colorMode: 'Kleurmodus',
      colorModeDesc: "Kies 'n vaste modus of laat OpenAmer jou stelselinstelling volg.",
      toolViewTitle: 'Gereedskapoproep-vertoning',
      toolViewDesc: 'Produk verberg rou gereedskapdata; Tegnies wys volledige invoer/uitset.',
      uiScaleTitle: 'UI-skaal',
      translucencyTitle: 'Venster-deursigtigheid',
      translucencyDesc: 'Sien jou werkskerm deur die hele venster. Slegs macOS en Windows.',
      backdropTitle: 'Gesels-agtergrond',
      backdropDesc: 'Die vaal standbeeldbeeld agter die gesprek.',
      embedsTitle: 'Inlyn-inbeddings',
      embedsDesc:
        "Ryke voorskoue laai van derdeparty-webwerwe (YouTube, X, …). Vra wys 'n plekhouer totdat jy elkeen toelaat; Altyd laai dit outomaties; Af hou gewone skakels.",
      embedsAsk: 'Vra',
      embedsAlways: 'Altyd',
      embedsOff: 'Af',
      product: 'Produk',
      productDesc: 'Mensvriendelike gereedskapaktiwiteit met bondige opsommings.',
      technical: 'Tegnies',
      technicalDesc: 'Sluit rou gereedskap-argumente/resultate en laevlakbesonderhede in.',
      themeTitle: 'Tema',
      themeDesc: 'Slegs lessenaarpalette. Die gekose modus word bo-op toegepas.',
      installTitle: 'Installeer vanaf VS Code',
      installDesc:
        "Plak 'n Marketplace-uitbreidings-ID (bv. dracula-theme.theme-dracula) om die kleurtema na 'n lessenaarpalet om te skakel.",
      installButton: 'Installeer',
      installing: 'Installeer…',
      installError: 'Kon nie daardie tema installeer nie.',
      removeTheme: 'Verwyder tema',
      importedBadge: 'Ingevoer',
      pet: {
        title: 'Troeteldier',
        intro:
          "Neem 'n geanimeerde petdex-maskot aan wat oor die app sweef en reageer op wat OpenAmer doen — hardloop terwyl gereedskap uitgevoer word, vier sukses, en pruil by foute.",
        restartHint:
          "Troeteldiere benodig 'n vinnige herbegin — die lopende app het begin voordat hierdie funksie bygevoeg is. Sluit OpenAmer en maak dit weer oop, kom dan terug hierheen.",
        on: 'Aan',
        off: 'Af',
        scaleTitle: 'Grootte',
        scaleDesc: 'Pas die grootte van die swewende maskot aan. Geld dadelik oral.',
        roamTitle: 'Rondswerf',
        roamDesc: 'Laat die troeteldier self in die venster rondswerf terwyl dit onaktief is.',
        chooseTitle: "Kies 'n troeteldier",
        chooseDesc: 'As jy een kies, word dit geïnstalleer (indien nodig) en aktief gemaak.',
        searchPlaceholder: 'Soek troeteldiere…',
        unreachable: 'Kon nie die petdex-galery bereik nie. Kontroleer jou verbinding en maak hierdie bladsy weer oop.',
        installedTag: 'geïnstalleer',
        generatedTag: 'Gegenereer',
        deleteBody: 'Dit verwyder die troeteldier permanent — dit kan nie weer geïnstalleer word nie.',
        deleteConfirm: 'Verwyder',
        renameTitle: 'Herbenoem troeteldier',
        renamePlaceholder: 'Noem jou troeteldier',
        renameSave: 'Stoor',
        noneAvailable: 'Geen troeteldiere beskikbaar om nou aan te skakel nie.',
        turnOnFailed: 'Kon nie die troeteldier aanskakel nie.',
        turnOffFailed: 'Kon nie die troeteldier afskakel nie.',
        noMatch: query => `Geen troeteldiere pas by "${query}".`,
        countCapped: (cap, total) => `Wys ${cap} van ${total} — tik om dit te vernou.`,
        count: n => `${n} troeteldier${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deïnstalleer ${name}`,
        delete: name => `Vee ${name} uit`,
        deleteTitle: name => `Vee ${name} uit?`,
        rename: name => `Hernoem ${name}`,
        exportPet: name => `Voer ${name} uit`,
        adoptFailed: slug => `Kon nie ${slug} aanneem nie`,
        uninstallFailed: slug => `Kon nie ${slug} deïnstalleer nie`,
        renameFailed: slug => `Kon nie ${slug} hernoem nie`,
        exportFailed: slug => `Kon nie ${slug} uitvoer nie`
      },
      installPlaceholder: 'uitgewer.uitbreiding',
      uiScaleDesc: (percent: number) =>
        `Skaal teks en bewerkings oor die hele toepassing. Cmd/Ctrl met +, - en 0 werk ook. Huidig: ${percent}%.`,
      embedsReset: (count: number) => `Stel ${count} toegelate ${count === 1 ? 'service' : 'services'} terug`,
      themeProfileNote: profile => `Gestoor vir die ${profile}-profiel — elke profiel hou sy eie tema.`,
      installed: name => `“${name}” geïnstalleer.`,
      themeDescriptions: {
        cyberpunk: 'Neongroen op swart — matriks-terminal',
        ember: 'Warm karmosyn en brons — smid-atmosfeer',
        midnight: 'Diep blou-violet met koel aksente',
        mono: 'Skoon grysskaal — minimaal en gefokus',
        openamer: 'Glasneutrale met OpenAmer-blou aksente',
        'openamer-2026': 'Neutrale gryse, byna-swart aksies, pilvormige samesteller — die 2026-standaard',
        slate: 'Koel leiklipblou — gefokusde ontwikkelaartema'
      },
      themeSearchPlaceholder: 'Soek jou temas of die VS Code Marketplace…',
      themeMarketplaceTag: 'Vanaf die VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Weergawe nie beskikbaar nie',
      updates: 'Opdaterings',
      checkNow: 'Kontroleer nou',
      checking: 'Kontroleer…',
      seeWhatsNew: 'Sien wat nuut is',
      updateNow: 'Dateer nou op',
      releaseNotes: 'Vrystellingsnotas',
      onLatest: 'Jy het die nuutste weergawe.',
      installing: "'n Opdatering word tans geïnstalleer.",
      cantUpdate: 'Hierdie bou kan nie homself van binne die toep opdateer nie.',
      cantReach: 'Ons kon nie die opdateringsbediener bereik nie.',
      tapCheck: 'Tik "Kontroleer nou" om na opdaterings te soek.',
      justNowSuffix: '· nou net',
      automaticUpdates: 'Outomatiese opdaterings',
      automaticUpdatesDesc:
        'OpenAmer kyk outomaties in die agtergrond vir opdaterings en laat jou weet wanneer een gereed is.',
      never: 'nooit',
      justNow: 'nou net',
      heading: 'OpenAmer Lessenaar',
      version: value => `Weergawe ${value}`,
      updateReady: count => `'n Nuwe opdatering is gereed (${count} verandering${count === 1 ? '' : 's'} ingesluit).`,
      lastChecked: age => `Laaste nagegaan ${age}`,
      branchCommit: (branch, commit) => `Tak ${branch} · Commit ${commit}`,
      minAgo: count => `${count} min gelede`,
      hoursAgo: count => `${count} uur gelede`,
      daysAgo: count => `${count} dae gelede`
    },
    config: {
      none: 'Geen',
      noneParen: '(geen)',
      builtinOnly: 'Slegs ingeboude',
      notSet: 'Nie gestel nie',
      commaSeparated: 'kommageskeide waardes',
      loading: 'Laai OpenAmer-konfigurasie...',
      emptyTitle: 'Niks om te konfigureer nie',
      emptyDesc: 'Hierdie afdeling het geen verstelbare instellings nie.',
      failedLoad: 'Instellings kon nie laai nie',
      autosaveFailed: 'Outomatiese stoor het misluk',
      imported: 'Konfigurasie ingevoer',
      invalidJson: 'Ongeldige konfigurasie-JSON',
      keepAwakeTitle: 'Hou rekenaar wakker',
      keepAwakeDesc:
        'Verhoed dat hierdie masjien slaap sodat lang of oornaglopies kan aanhou. Die skerm kan steeds verdof.'
    },
    credentials: {
      pasteKey: 'Plak sleutel',
      optional: 'Opsioneel',
      enterValueFirst: "Voer eers 'n waarde in.",
      couldNotSave: 'Kon nie geloofsbrief stoor nie.',
      remove: 'Verwyder',
      getKey: "Kry 'n sleutel",
      saving: 'Stoor',
      pasteLabelKey: label => `Plak ${label}-sleutel`
    },
    envActions: {
      credentialActions: 'Geloofsbriefaksies',
      manageInKeys: 'Bestuur in API-sleutels',
      docs: 'Dokumente',
      hideValue: 'Verberg waarde',
      revealValue: 'Wys waarde',
      replace: 'Vervang',
      set: 'Stel',
      clear: 'Vee uit',
      actionsFor: label => `Aksies vir ${label}`
    },
    gateway: {
      loading: 'Laai tans gateway-instellings...',
      unavailableTitle: 'Gateway-instellings nie beskikbaar nie',
      unavailableDesc: 'Die lessenaar-IPC-brug stel nie gateway-instellings bloot nie.',
      title: 'Gateway-verbinding',
      envOverride: 'omgewings-oorskrywing',
      intro:
        "OpenAmer Desktop begin by verstek sy eie plaaslike gateway. Gebruik 'n afgeleë gateway wanneer jy wil hê hierdie app moet 'n reeds lopende OpenAmer-backend op 'n ander masjien of agter 'n vertroude proxy beheer. Kies hieronder 'n profiel om dit sy eie afgeleë gasheer te gee.",
      appliesTo: 'Van toepassing op',
      allProfiles: 'Alle profiele',
      defaultConnection: 'Verstekverbinding vir elke profiel wat nie sy eie oorskrywing het nie.',
      envOverrideTitle: 'Omgewingsveranderlikes beheer hierdie lessenaarsessie.',
      envOverrideDesc:
        'Verwyder OPENAMER_DESKTOP_REMOTE_URL en OPENAMER_DESKTOP_REMOTE_TOKEN om die gestoorde instelling hieronder te gebruik.',
      modeTitle: 'Verbindingsmodus',
      localTitle: 'Plaaslike gateway',
      localDesc: "Begin 'n privaat OpenAmer-agterkant op localhost. Dit is die verstek en werk vanlyn.",
      inheritTitle: 'Gebruik verstekgateway',
      inheritDesc: 'Verwyder hierdie profiel se oorheersing en gebruik die verstekverbinding.',
      remoteTitle: 'Afgeleë gateway',
      remoteDesc: "Koppel hierdie lessenaarskulp aan 'n afgeleë OpenAmer-agterkant.",
      remoteAuthHint:
        "Gehoste gateways gebruik OAuth of 'n gebruikersnaam en wagwoord; self-gehoste kan 'n sessietoken gebruik.",
      cloudDesc:
        'Meld een keer aan by OpenAmer Cloud en kies uit die agente op jou rekening — geen URL om te plak nie.',
      cloudSignIn: 'Meld aan by OpenAmer Cloud',
      cloudSignedIn: 'Aangemeld by OpenAmer Cloud',
      cloudNeedsSignIn: 'Meld aan by OpenAmer Cloud om die agente op jou rekening te ontdek.',
      cloudSignedInDesc: "Jy is aangemeld. Kies 'n agent hieronder; die sessie verfris outomaties.",
      cloudAgentsTitle: 'Jou agente',
      cloudOrgPickerTitle: "Kies 'n organisasie",
      cloudOrgSelect: 'Kies',
      cloudOrgChange: 'Verander org',
      cloudLoadingAgents: 'Laai jou agente…',
      cloudNoAgents: {
        before: 'Geen agente op hierdie rekening gevind nie. Skep een in die',
        linkText: 'OpenAmer-portaal',
        after: ', en verfris dan.'
      },
      cloudRefresh: 'Verfris',
      cloudConnect: 'Koppel',
      cloudConnecting: 'Koppel tans…',
      cloudDiscoverFailed: 'Kon nie jou OpenAmer Cloud-agente laai nie',
      cloudConnectFailed: 'Kon nie aan daardie agent koppel nie',
      cloudSignInFailed: 'OpenAmer Cloud-aanmelding het misluk',
      cloudSignedOutTitle: 'Uit OpenAmer Cloud afgemeld',
      cloudSignedOutMessage: 'Die OpenAmer Cloud-sessie is skoongemaak.',
      cloudConnectedTitle: 'Gekoppel',
      cloudConnectedPill: 'Gekoppel',
      cloudAgentProvisioning: 'Voorsiening…',
      remoteUrlTitle: 'Afgeleë URL',
      remoteUrlDesc:
        'Basis-URL vir die afgeleë dashboard-agterkant. Padvoorvoegsels word ondersteun, byvoorbeeld /openamer.',
      probing: 'Kontroleer hoe hierdie gateway verifieer…',
      probeError:
        'Kon nog nie hierdie gateway bereik nie. Kontroleer die URL — die verifikasiemetode sal verskyn sodra dit reageer.',
      signedIn: 'Aangemeld',
      signIn: 'Meld aan',
      signOut: 'Teken uit',
      authTitle: 'Verifikasie',
      authSignedInPassword:
        "Hierdie gateway gebruik 'n gebruikersnaam en wagwoord. Jy is aangemeld; die sessie verfris outomaties.",
      authSignedInOauth: 'Hierdie gateway gebruik OAuth. Jy is aangemeld; die sessie verfris outomaties.',
      authNeedsPassword:
        "Hierdie gateway gebruik 'n gebruikersnaam en wagwoord. Meld aan om hierdie lessenaartoepassing te magtig.",
      tokenTitle: 'Sessietoken',
      tokenDesc:
        'Die dashboard-sessietoken wat vir REST- en WebSocket-toegang gebruik word. Laat leeg om die gestoorde token te behou.',
      savedToken: 'gestoor',
      pasteSessionToken: 'Plak sessietoken',
      testRemote: 'Toets remote',
      saveForRestart: 'Stoor vir volgende herbegin',
      saveAndReconnect: 'Stoor en herverbind',
      diagnostics: 'Diagnostiek',
      diagnosticsDesc: 'Wys desktop.log in jou lêerbestuurder — nuttig wanneer die gateway nie begin nie.',
      openLogs: 'Open logboeke',
      incompleteTitle: 'Remote-gateway onvolledig',
      incompleteSignIn: "Voer 'n remote-URL in en meld aan voordat jy na remote skakel.",
      incompleteToken: "Voer 'n remote-URL en sessietoken in voordat jy na remote skakel.",
      incompleteSignInTest: "Voer 'n remote-URL in en meld aan voordat jy toets.",
      incompleteTokenTest: "Voer 'n remote-URL en sessietoken in voordat jy toets.",
      enterUrlFirst: "Voer eers 'n afgeleë URL in.",
      restartingTitle: 'Gateway-verbinding herbegin',
      savedTitle: 'Gateway-instellings gestoor',
      restartingMessage: 'OpenAmer Desktop sal met die gestoorde instellings weer koppel — die shell bly oop.',
      savedMessage: 'Gestoor vir die volgende herbegin.',
      reachableTitle: 'Afgeleë gateway bereikbaar',
      signedOutTitle: 'Uitgeteken',
      signedOutMessage: 'Afgeleë gateway-sessie skoongemaak.',
      failedLoad: 'Kon nie Gateway-instellings laai nie',
      signInFailed: 'Aanmelding misluk',
      signOutFailed: 'Afmelding misluk',
      testFailed: 'Afgeleë gateway-toets misluk',
      applyFailed: 'Kon nie Gateway-instellings toepas nie',
      saveFailed: 'Kon nie Gateway-instellings stoor nie',
      sshTitle: 'Koppel via SSH',
      sshDesc:
        'OpenAmer word op die afgeleë host via SSH begin en na hierdie app getunnel — niks om self te begin of bloot te stel nie. Vereis werkende sleutelgebaseerde SSH-toegang tot die host.',
      sshTrustHint: 'Die eerste aangebode host-sleutel word vertrou en vasgepen; latere veranderinge misluk geslote.',
      sshHostTitle: 'Gasheer',
      sshHostDesc: "user@host, of 'n Host-alias van ~/.ssh/config.",
      sshHostPick: "Kies 'n gasheer…",
      sshHostPickTitle: 'Gasheer',
      sshHostPickDesc: 'Gasheer-alias vanaf ~/.ssh/config, of Pasgemaak om een in te voer.',
      sshHostCustom: 'Pasgemaak (voer handmatig in)…',
      sshUserTitle: 'Gebruiker',
      sshUserDesc: 'Leeg = ~/.ssh/config of jou huidige gebruiker.',
      sshUserPlaceholder: 'vanaf ~/.ssh/config',
      sshPortTitle: 'Poort',
      sshPortDesc: 'Leeg = 22 of die ~/.ssh/config-poort.',
      sshKeyTitle: 'Identiteitslêer',
      sshKeyDesc: 'Privaatsleutelpad. Leeg = ssh-agent of ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-pad (opsioneel)',
      sshOpenAmerPathDesc: 'Volle pad na die remote openamer-binêre lêer. Leeg = outo-opspoor.',
      sshOpenAmerPathPlaceholder: 'outo-opspoor',
      sshTestConnection: 'Toets SSH',
      sshConnect: 'Verbind',
      sshButtonsHint: 'Stoor geld by die volgende bekendstelling. Verbind herverbind nou.',
      sshIncompleteHost: "Voer 'n SSH-gasheer in voordat jy verbind.",
      sshErrUnreachable: 'Kon nie daardie gasheer oor SSH bereik nie. Kontroleer die gasheer, poort en jou netwerk.',
      sshErrAuth:
        "SSH-verifikasie het misluk. Laai jou sleutel in die ssh-agent (ssh-add) of stel 'n IdentityFile in ~/.ssh/config — OpenAmer voer ssh nie-interaktief uit.",
      sshErrHostKey:
        'Die gasheer se sleutel het VERANDER sedert jy laas verbind het. Verifieer dat dit verwag word, en voer dan ssh-keygen -R <host> uit en verbind weer.',
      sshErrNotInstalled:
        'OpenAmer is nie op die afgeleë gasheer geïnstalleer nie. Installeer dit daar (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) of stel die OpenAmer-pad.',
      sshErrPlatform:
        'Nie-ondersteunde afgeleë platform. OpenAmer Desktop SSH-modus ondersteun Linux-, macOS- en Windows-afgeleë gashere.',
      sshErrTimeout: 'SSH-verbinding het tyd uitgeloop. Die gasheer is dalk onbereikbaar of in slaap.',
      sshErrUpdateRequired: 'Dateer OpenAmer op die afgeleë gasheer op voordat jy met Desktop SSH verbind.',
      sshErrUnknown: 'SSH-verbinding het misluk.',
      cloudTitle: 'OpenAmer Wolk',
      cloudSignInTitle: 'OpenAmer Wolk',
      profileConnection: profile =>
        `Verbinding word slegs gebruik wanneer “${profile}” die aktiewe profiel is. Kies 'Gebruik standaard gateway' om die oorskrywing te verwyder.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Verbond aan ${name}.`,
      cloudStatusLabel: status => `Status: ${status}`,
      signInWith: provider => `Teken in met ${provider}`,
      authNeedsOauth: provider =>
        `Hierdie gateway gebruik OAuth. Teken in met ${provider} om hierdie desktop-toepassing te outoriseer.`,
      existingToken: value => `Bestaande token ${value}`,
      connectedTo: (baseUrl, version) => `Verbond aan ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Bereikbaar: ${host} (${platform}) — OpenAmer gevind`
    },
    keys: {
      loading: 'Laai tans API-sleutels en geloofsbriewe...',
      failedLoad: 'API-sleutels kon nie laai nie',
      empty: 'Nog niks in hierdie kategorie opgestel nie.'
    },
    mcp: {
      loading: 'Laai tans MCP-bedieners...',
      failedLoad: 'MCP-konfigurasie kon nie laai nie',
      nameRequiredTitle: 'Naam vereis',
      nameRequiredMessage: "Gee hierdie MCP-bediener 'n konfigurasiesleutel.",
      objectRequired: "Bedienerkonfigurasie moet 'n JSON-objek wees",
      invalidJson: 'Ongeldige MCP-JSON',
      saveFailed: 'Stoor het misluk',
      removeFailed: 'Verwydering het misluk',
      gatewayUnavailableTitle: 'Deurgang nie beskikbaar nie',
      gatewayUnavailableMessage: 'Herverbind die deurgang voordat MCP herlaai word.',
      reloadedTitle: 'MCP-gereedskap herlaai',
      reloadedMessage: "Nuwe gereedskap-skema's geld vir nuwe beurte.",
      reloadFailed: 'MCP-herlaai het misluk',
      savedTitle: 'MCP-bediener gestoor',
      newServer: 'Nuwe bediener',
      reload: 'Herlaai MCP',
      reloading: 'Herlaai tans...',
      emptyTitle: 'Geen MCP-bedieners nie',
      emptyDesc: "Voeg 'n stdio- of HTTP-bediener by om MCP-gereedskap te ontbloot.",
      disabled: 'gedeaktiveer',
      editServer: 'Wysig bediener',
      name: 'Naam',
      serverJson: 'Bediener-JSON',
      remove: 'Verwyder',
      saveServer: 'Stoor bediener',
      test: 'Toets verbinding',
      testing: 'Toets tans...',
      testFailed: 'Verbinding het misluk',
      tabServers: 'Bedieners',
      tabCatalog: 'Katalogus',
      catalogLoading: 'Laai tans MCP-katalogus...',
      catalogLoadFailed: 'MCP-katalogus het misluk om te laai',
      catalogEmpty: 'Geen katalogusinskrywings beskikbaar nie.',
      catalogInstalled: 'Geïnstalleer',
      catalogEnabled: 'Geaktiveer',
      catalogNeedsInstall: 'Bou nodig',
      catalogInstall: 'Installeer',
      catalogInstalling: 'Installeer...',
      catalogEnvRequired: 'Vul die vereiste waardes in voordat jy installeer.',
      statusConnecting: 'Koppel…',
      statusNeedsAuth: 'Vereis verifikasie',
      statusError: 'Fout',
      statusOff: 'Af',
      allServers: 'Alle bedieners',
      authenticatedTitle: 'Geverifieer',
      waitingForBrowser: 'Wag vir blaaier…',
      authenticate: 'Verifieer',
      unsavedConnect: 'Ongeberg — stoor mcp.json om te koppel.',
      noOutput: 'Nog geen uitset nie.',
      savedMessage: name => `${name} geld nadat MCP herlaai is.`,
      testOk: count => `Verbond — ${count} instrument${count === 1 ? '' : 's'} beskikbaar`,
      enableServer: name => `Aktiveer ${name}`,
      disableServer: name => `Deaktiveer ${name}`,
      serverEnabled: name => `${name} geaktiveer — geld vir nuwe sessies.`,
      serverDisabled: name => `${name} gedeaktiveer — geld vir nuwe sessies.`,
      toggleFailed: name => `Het misluk om ${name} te skakel`,
      catalogInstallStarted: name => `Installeer ${name}... geld vir nuwe sessies wanneer voltooi.`,
      catalogInstallFailed: name => `Het misluk om ${name} te installeer`,
      catalogEnvPrompt: name => `${name} vereis aanmeldbesonderhede`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} geaktiveer`,
      authenticatedMessage: (server, count) => `${server}: ${count} nutsmiddels`,
      enableTool: tool => `Aktiveer ${tool}`,
      disableTool: tool => `Deaktiveer ${tool}`
    },
    model: {
      loading: 'Laai modelkonfigurasie...',
      appliesDesc:
        'Geld vir nuwe sessies. Gebruik die modelkieser in die samesteller om die aktiewe gesprek dadelik te wissel.',
      provider: 'Verskaffer',
      applying: 'Besig om toe te pas...',
      defaultsLabel: 'Verstekke',
      reasoning: 'Redenering',
      reasoningOff: 'Af',
      defaultsFailed: 'Kon nie modelverstekke stoor nie',
      auxiliaryTitle: 'Hulpmodels',
      resetAllToMain: 'Stel alles terug na hoof',
      auxiliaryDesc:
        "Hulptake gebruik by verstek die hoofmodel. Wys 'n toegewyde model aan 'n taak toe om dit te oorheers.",
      setToMain: 'Stel na hoof',
      change: 'Verander',
      autoUseMain: 'outo · gebruik hoofmodel',
      providerDefault: '(verskafferverstek)',
      fallbackAdd: 'Voeg terugval by',
      fallbackEmpty: 'Geen terugvalmodelle nie — die verstekmodel word gebruik tensy dit misluk.',
      notInCatalog: "is nie in hierdie verskaffer se modellys nie — oproepe kan na 'n rugsteun terugval.",
      tasks: {
        vision: {
          label: 'Visie',
          hint: 'Beeldanalise'
        },
        web_extract: {
          label: 'Web-onttrekking',
          hint: 'Bladsyopsomming'
        },
        compression: {
          label: 'Kompressie',
          hint: 'Kontekskompaksie'
        },
        skills_hub: {
          label: 'Vaardigheidshub',
          hint: 'Vaardigheidsoek'
        },
        approval: {
          label: 'Goedkeuring',
          hint: 'Slim outo-goedkeuring'
        },
        mcp: {
          hint: 'MCP-gereedskaproetering',
          label: 'MCP'
        },
        title_generation: {
          label: 'Titelgen',
          hint: 'Sessietitels'
        },
        curator: {
          label: 'Kurator',
          hint: 'Vaardigheidsgebruik-oorsig'
        }
      },
      model: 'Model',
      moaDesc:
        'Konfigureer benoemde voorafinstellings wat as modelle onder die Mixture of Agents-verskaffer verskyn. Die aggregeerder is die handelende model - dit voer elke stap van die gereedskap-lus uit en die meeste van die uitvoeringskoste word aan sy verskaffer gefaktureer.',
      staleAux: (count, names, provider) =>
        `${count} hulptaak${count === 1 ? '' : 's'} (${names}) word steeds op ${provider} uitgevoer, nie op jou hoofmodel nie.`,
      otherProviders: 'ander verskaffers',
      setDefault: 'Stel verstek',
      addPreset: 'Voeg voorafinstelling by',
      addReference: 'Voeg verwysingsmodel by',
      aggregator: 'Aggregeerder'
    },
    providers: {
      connectAccount: "Koppel 'n rekening",
      haveApiKey: "Het jy eerder 'n API-sleutel?",
      intro:
        "Meld aan met 'n subskripsie — geen API-sleutel om te kopieer nie. OpenAmer hanteer die blaaier-aanmelding vir jou, reg hier in die app.",
      connected: 'Gekoppel',
      collapse: 'Inklap',
      connectAnother: "Koppel nog 'n verskaffer",
      otherProviders: 'Ander verskaffers',
      disconnect: 'Ontkoppel',
      disconnectInTerminal: 'Ontkoppel (voer die verwyderingsopdrag in die terminaal uit)',
      removedTitle: 'Rekening verwyder',
      noProviderKeys: 'Geen verskaffer-API-sleutels beskikbaar nie.',
      searchKeys: 'Soek verskaffers…',
      noKeysMatch: 'Geen verskaffers pas by jou soektog nie.',
      localEndpoint: {
        title: 'Plaaslike / pasgemaakte eindpunt',
        description: 'Wys OpenAmer na enige OpenAI-versoenbare eindpunt (Zyphra, vLLM, llama.cpp, Ollama, ens.).'
      },
      loading: 'Laai verskaffers...',
      removeConfirm: provider => `Verwyder ${provider}?`,
      removeExternalGeneric: provider => `${provider} word deur sy eie CLI bestuur — verwyder dit daar.`,
      removeKeyManaged: provider => `${provider} is met 'n API-sleutel opgestel. Verwyder dit onder API-sleutels.`,
      removeTerminalConfirm: (provider, command) =>
        `Koppel ${provider} weg? Dit voer "${command}" in die terminaal uit om die geloofsbrief te wis.`,
      removeTerminalRunning: provider => `Voer ${provider} ontkoppeling in die terminaal uit…`,
      removedMessage: provider => `${provider} is verwyder.`,
      failedRemove: provider => `Kon nie ${provider} verwyder nie`
    },
    sessions: {
      loading: 'Laai geargiveerde sessies…',
      archivedTitle: 'Geargiveerde sessies',
      emptyArchivedTitle: 'Niks geargiveer nie',
      emptyArchivedDesc: "Argiveer 'n gesprek om dit hier te versteek.",
      unarchive: 'Dearchiveer',
      deletePermanently: 'Verwyder permanent',
      restored: 'Herstel',
      autoArchiveTitle: 'Outo-argiveer verouderde gesprekke',
      autoArchiveDesc:
        "Argiveer outomaties gesprekke wat jy 'n rukkie nie aangeraak het nie. Vasgepen gesprekke word nooit geargiveer nie, en niks word verwyder nie — geargiveerde gesprekke skuif net hierheen.",
      autoArchiveDaysLabel: 'Argiveer na',
      autoArchiveDaysUnit: 'dae van onaktiwiteit',
      autoArchiveFailed: 'Kon nie outo-argief opdateer nie',
      defaultDirTitle: 'Verstekprojekgids',
      defaultDirDesc:
        "Nuwe sessies begin in hierdie gids tensy jy 'n ander kies. Laat dit ongestel om jou tuisgids te gebruik.",
      change: 'Verander',
      choose: 'Kies',
      clear: 'Vee uit',
      notSet: 'Nie gestel nie',
      failedLoad: 'Kon nie geargiveerde sessies laai nie',
      unarchiveFailed: 'Ontargiveer het misluk',
      deleteFailed: 'Verwydering het misluk',
      updateDirFailed: 'Kon nie verstekgids bywerk nie',
      clearDirFailed: 'Kon nie verstekgids uitvee nie',
      archivedIntro:
        "Geargiveerde gesprekke word van die sybalk versteek, maar behou al hul boodskappe. Ctrl/âŒ˜-click op 'n gesprek in die sybalk om dit te argiveer.",
      defaultDirUpdated:
        "Verstekprojekgids opgedateer â€” begin 'n nuwe gesprek (Ctrl/âŒ˜+N) sodat dit in werking tree",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Vee "${title}" permanent uit? Dit kan nie ongedaan gemaak word nie.`,
      defaultsTo: label => `Standaard is ${label}.`
    },
    toolsets: {
      loadingConfig: 'Konfigurasie word gelaai',
      savedTitle: 'Geloofsbrief gestoor',
      removedTitle: 'Geloofsbrief verwyder',
      set: 'Gestel',
      notSet: 'Nie gestel nie',
      selectedTitle: 'Verskaffer gekies',
      failedLoad: 'Kon nie gereedskapkonfigurasie laai nie',
      noProviderOptions:
        'Hierdie gereedskapstel het geen verskafferopsies nie — aktiveer dit en dit werk met jou huidige opstelling.',
      noProviders: 'Geen verskaffers is tans vir hierdie gereedskapstel beskikbaar nie.',
      ready: 'Gereed',
      needsSignIn: 'Aanmelding nodig',
      needsSetup: 'Opstelling nodig',
      openamerIncluded: "Ingesluit by 'n OpenAmer-intekening — meld by OpenAmer Portal aan om te aktiveer.",
      openamerAuthNeededTitle: 'Meld aan by OpenAmer Portal',
      openamerAuthSignIn: 'Meld aan',
      openamerAuthDoneTitle: 'OpenAmer Portal gekoppel',
      openamerAuthDoneMessage: 'Jou intekening-backends is nou aktief.',
      openamerAuthFailed: 'OpenAmer Portal-aanmelding is nie voltooi nie',
      noApiKeyRequired: 'Geen API-sleutel nodig nie.',
      postSetupInstalledHint: 'Geïnstalleer. Voer opstelling weer uit net as iets fout is.',
      postSetupRun: 'Voer opstelling uit',
      postSetupRerun: 'Voer opstelling weer uit',
      postSetupInstalled: 'Geïnstalleer',
      postSetupRunning: 'Installeer…',
      postSetupStarting: 'Begin…',
      postSetupCompleteTitle: 'Opstelling voltooi',
      postSetupErrorTitle: 'Opstelling voltooi met foute',
      webCapabilityUnset: 'nie gestel nie',
      webUseForSearch: 'Gebruik vir Soek',
      webUseForExtract: 'Gebruik vir Onttrek',
      webUsedForSearch: 'Soek-agterkant',
      webUsedForExtract: 'Onttrek-agterkant',
      loadingModels: 'Laai modelkatalogus...',
      modelInUse: 'In gebruik',
      modelDefault: 'verstek',
      modelInactiveHint: 'Kies eers hierdie agterkant om sy model te verander.',
      modelSelectedTitle: 'Model gekies',
      terminalBackend: {
        sectionTitle: 'Uitvoeringsagterkant',
        loading: 'Kontroleer uitvoeringsagterkante…',
        failedLoad: 'Kon nie terminaal-agterkante laai nie',
        ready: 'Gereed',
        needsSetup: 'Het opstelling nodig',
        unavailable: 'Nie beskikbaar nie',
        inUse: 'In gebruik',
        selectedTitle: 'Agterkant gekies',
        needsSetupHint: 'Jy kan hierdie agterkant nou kies — opdragte sal misluk totdat die opstelling voltooi is.',
        selectedMessage: backend => `Terminaalopdragte loop nou via ${backend}. Geld vir nuwe sessies.`,
        failedSelect: backend => `Kon nie ${backend} kies nie`
      },
      savedMessage: key => `${key} opgedateer.`,
      removedMessage: key => `${key} verwyder.`,
      failedSave: key => `Het misluk om ${key} te stoor`,
      failedRemove: key => `Het misluk om ${key} te verwyder`,
      failedReveal: key => `Het misluk om ${key} te onthul`,
      removeConfirm: key => `Verwyder ${key} uit .env?`,
      selectedMessage: provider => `${provider} is nou aktief.`,
      failedSelect: provider => `Het misluk om ${provider} te kies`,
      openamerAuthNeededMessage: provider =>
        `${provider} is gestoor, maar word eers geaktiveer wanneer jy by die OpenAmer-portaal aanmeld.`,
      postSetupHint: step =>
        `Hierdie backend benodig ŉ eenmalige installasie (${step}). Loop op hierdie masjien — mag 'n paar minute neem.`,
      postSetupCompleteMessage: step => `${step} geïnstalleer.`,
      postSetupErrorMessage: step => `Kontroleer die ${step}-logboek.`,
      postSetupFailed: step => `Het misluk om ${step}-opstelling te voer`,
      webSearchActive: backend => `Soek: ${backend}`,
      webExtractActive: backend => `Onttrek: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} hanteer nou web-${capability}.`,
      failedSelectCapability: provider => `Kon nie ${provider} instel nie`,
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} geld vir nuwe sessies.`,
      failedSelectModel: model => `Kon nie ${model} kies nie`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Pasgemaakte eindpunte',
      delete: 'Verwyder eindpunt',
      emptyTitle: 'Geen pasgemaakte eindpunte',
      emptyDesc: "Voeg hieronder 'n OpenAI-versoenbare eindpunt by.",
      providerId: 'Verskaffer-ID',
      endpointUrl: 'Eindpunt-URL',
      defaultModel: 'Verstekmodel',
      apiKey: 'API-sleutel',
      useForNewChats: 'Gebruik vir nuwe gesprekke',
      discover: 'Ontdek modelle',
      newEndpoint: 'Nuwe eindpunt'
    },
    computerUse: {
      checking: 'Kontroleer Rekenaargebruik-status…',
      installHint: 'Installeer die cua-driver-backend hieronder om hierdie masjien te beheer.',
      screenRecording: 'Skermopname',
      driverHealth: 'Drywerstatus',
      ready: "Rekenaargebruik is gereed. Vra die agent om 'n app vas te vang en rond te klik."
    },
    uninstall: {
      dangerZone: 'Gevaarsone',
      confirm: 'Bevestig deïnstallering',
      action: 'Deïnstalleer OpenAmer',
      guiTitle: 'Deïnstalleer slegs die Chat GUI',
      guiDesc: 'Verwyder hierdie lessenaartoepassing. Die OpenAmer-agent, jou konfigurasie en gesprekke bly alles.',
      guiConsequence: 'die lessenaar-Chat GUI (hierdie app en sy data)',
      liteTitle: 'Deïnstalleer GUI + agent, behou my data',
      liteDesc:
        "Verwyder die app en die OpenAmer-agent, maar behou konfigurasie, gesprekke en geheime vir 'n toekomstige herinstallering.",
      liteConsequence: 'die Chat GUI en die OpenAmer-agent (konfigurasie, gesprekke en geheime word behou)',
      fullTitle: 'Deïnstalleer alles',
      fullDesc:
        'Verwyder die app, die agent en alle gebruikersdata - konfigurasie, gesprekke, geskeduleerde take, geheime, logboeke.',
      fullConsequence: 'ALLES - die Chat GUI, die OpenAmer-agent en al jou konfigurasie, gesprekke, geheime en logboeke'
    },
    billingUi: {
      threshold: 'Drempel',
      thresholdAria: 'Outomatiese hervullingsdrempel',
      reloadTo: 'Herlaai na',
      reloadToAria: 'Outomatiese hervulling se herlaai-na-bedrag',
      turnOffQuestion: 'Skakel outomatiese hervulling af?',
      turnOff: 'Skakel af',
      disable: 'Deaktiveer',
      openVerification: 'Maak verifikasiebladsy oop',
      dismiss: 'Maak toe',
      waiting: 'Wag vir verifikasieskakel…',
      verifyToContinue: 'Verifieer om voort te gaan',
      openPortal: 'Maak portaal oop',
      currentPlan: 'Huidige plan',
      scheduled: 'Geskeduleer',
      downgrade: 'Afgradeer',
      backToBilling: 'Terug na fakturering',
      plans: 'Planne',
      noPlans: 'Geen planne is tans beskikbaar om na oor te skakel nie.',
      tryAgain: 'Probeer weer'
    },
    memoryProvider: {
      loadFailed: error => `Kon nie geheueverskaffer-instellings laai nie: ${error}`,
      retry: 'Probeer weer',
      loading: 'Laai tans geheueverskaffer-instellings...',
      settingsTitle: label => `${label}-instellings`,
      pillSet: label => `${label} gestel`,
      pillUnset: label => `${label} nie gestel nie`,
      fullConfig: 'Volle konfig…'
    }
  },
  skills: {
    tabSkills: 'Vaardighede',
    tabToolsets: 'Gereedskap',
    tabHub: 'Blaai Hub',
    all: 'Alles',
    searchSkills: 'Soek vaardighede...',
    searchToolsets: 'Soek gereedskap...',
    refresh: 'Verfris vaardighede',
    refreshing: 'Vaardighede word verfris',
    loading: 'Laai vermoëns...',
    noSkillsTitle: 'Geen vaardighede gevind nie',
    noSkillsDesc: "Probeer 'n breër soektog of 'n ander kategorie.",
    noToolsetsTitle: 'Geen gereedskapstelle gevind nie',
    noToolsetsDesc: "Probeer 'n breër soeknavraag.",
    noDescription: 'Geen beskrywing nie.',
    configured: 'Gekonfigureer',
    needsKeys: 'Benodig sleutels',
    visionModelHint:
      'Visie gebruik jou bykomende modelkonfigurasie — die beeldvermoënde model word daar gekies, nie per verskaffer hier nie.',
    visionModelLink: 'Kies visiemodel in Instellings → Modelle',
    skillsLoadFailed: 'Vaardighede kon nie laai nie',
    toolsetsRefreshFailed: 'Gereedskapstelle kon nie verfris nie',
    skillEnabled: 'Vaardigheid geaktiveer',
    skillDisabled: 'Vaardigheid gedeaktiveer',
    toolsetEnabled: 'Gereedskapstel geaktiveer',
    toolsetDisabled: 'Gereedskapstel gedeaktiveer',
    sortMostUsed: 'Mees gebruik',
    sortMostUsedDesc: '↓ Mees gebruik',
    sortLeastUsedAsc: '↑ Minste gebruik',
    enableAll: 'Aktiveer alles',
    disableAll: 'Deaktiveer alles',
    disableUnused: 'Deaktiveer ongebruikte',
    bulkNoChange: 'Niks om te verander nie.',
    provenance: {
      agent: 'Geleer',
      bundled: 'Ingebou',
      hub: 'Spil'
    },
    changesApplyNewSessions: 'Veranderinge geld vir nuwe sessies.',
    skillUpdated: 'Vaardigheid bygewerk',
    edit: 'Wysig',
    archive: 'Argiveer',
    skillArchivedTitle: 'Vaardigheid geargiveer',
    skillArchivedMessage: 'Herstelbaar via openamer-curatorherstel.',
    hub: {
      searchPlaceholder: 'Deursoek die vaardigheidsentrum',
      search: 'Soek',
      searching: 'Soek...',
      connectingHubs: 'Verbinding met vaardigheidsentrums...',
      connectedHubs: 'Gekoppelde sentrums:',
      featured: 'Uitgeligte vaardighede',
      landingHint:
        'Deursoek die sentrum om installeerbare vaardighede uit die amptelike indeks, GitHub en gemeenskapsbronne te blaai.',
      noResults: 'Geen passende vaardighede in die sentrum gevind nie.',
      installed: 'Geïnstalleer',
      install: 'Installeer',
      installing: 'Installeer...',
      uninstall: 'Deïnstalleer',
      uninstalling: 'Deïnstalleer...',
      updateAll: 'Opdateer geïnstalleerde',
      updating: 'Opdateer...',
      preview: 'Voorskou',
      scan: 'Skandeer',
      scanning: 'Skandeer...',
      close: 'Sluit',
      files: 'Lêers',
      noReadme: 'Hierdie vaardigheid het geen SKILL.md-voorskou nie.',
      trust: {
        builtin: 'ingebou',
        trusted: 'vertroude',
        community: 'gemeenskap'
      },
      verdictSafe: 'Veilig',
      verdictCaution: 'Versigtig',
      verdictDangerous: 'Gevaarlik',
      policyAllow: 'Installering toegelaat',
      policyAsk: 'Hersien voor installering',
      policyBlock: 'Installering deur beleid geblokkeer',
      noFindings: 'Geen sekuriteitsbevindings nie.',
      updateStarted: 'Dateer geïnstalleerde vaardighede op...',
      actionFailed: 'Vaardigheidaksie het misluk',
      actionLog: 'Aksielog',
      loadFailed: 'Vaardigheidshub kon nie laai nie',
      previewFailed: 'Vaardigheidvoorskou het misluk',
      scanFailed: 'Sekuriteitskandering het misluk',
      searchFailed: 'Hub-soektog het misluk',
      resultCount: (count, ms) => `${count} resultaat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tyd verstreke: ${sources}`,
      findings: count => `${count} bevinding${count === 1 ? '' : 's'}`,
      installStarted: name => `Installeer ${name}...`,
      uninstallStarted: name => `Deïnstalleer ${name}...`
    },
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} gereedskapstelle geaktiveer`,
    configureToolset: label => `Stel ${label} op`,
    toggleToolset: label => `Wissel ${label}-gereedskapstel`,
    appliesToNewSessions: name => `${name} geld vir nuwe sessies.`,
    failedToUpdate: name => `Kon nie ${name} bywerk nie`,
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} vir nuwe sessies bygewerk.`,
    usageCount: count => `${count}× gebruik`,
    emptyNoneFound: noun => `Geen ${noun} gevind nie`,
    emptyNothingMatches: query => `Niks stem met “${query}” ooreen nie.`,
    emptyNoneAvailable: noun => `Nog geen ${noun} beskikbaar nie.`,
    tabPlugins: 'Inpropte',
    searchPlugins: 'Soek plugins...',
    pluginsCount: n => `${n} inproppe`,
    pluginsEmptyTitle: 'Geen plugins gevind nie',
    pluginsEmptyDesc: "Installeer een vanaf 'n Git-repo hierbo — agent-plugins bly inert totdat dit geaktiveer is.",
    pluginsNoMatch: 'Geen plugin pas by hierdie soektog nie',
    pluginsLoadFailed: 'Kon nie plugins laai nie',
    pluginsInstall: 'Installeer',
    pluginsInstallOk: name => `Plugin "${name}" geïnstalleer`,
    pluginsInstallFailed: 'Installasie het misluk',
    pluginsInstallPlaceholder: 'eienaar/repo of https://github.com/eienaar/repo',
    pluginsRescan: 'Herskan',
    pluginsRescanFailed: 'Herskan het misluk',
    pluginsStatusDisabled: 'gedeaktiveer',
    pluginsStatusEnabled: 'geaktiveer',
    pluginsSearchFailed: 'GitHub-soektog het misluk',
    pluginsDiscoverAction: query => `Soek GitHub vir "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} bewaarplekke gemerk openamer-plugin vir "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Niks op GitHub vir "${query}" nie — die soektog vind slegs repo's met die openamer-plugin-onderwerp, en nie-geoutentiseerde GitHub-soektogte is beperk. Installeer eerder 'n presiese eienaar/repo hierbo.`,
    pluginsStatusInactive: 'inaktief',
    pluginsToggleFailed: 'Kon nie die plugin-status verander nie'
  },
  starmap: {
    title: 'Geheuegrafiek',
    close: 'Sluit geheuegrafiek',
    refresh: 'Verfris',
    memory: 'Geheue',
    filterAll: 'Alles',
    filterUsed: 'Gebruik',
    filterLearned: 'Geleer',
    viewGraph: 'Grafiek',
    loadFailed: 'Kon nie geheuegrafiek laai nie',
    loading: 'Laai…',
    emptyTitle: 'Nog niks geleer nie',
    emptyDesc: 'Soos OpenAmer vaardighede en geheues vir jou werk bou, verskyn dit hier.',
    share: 'Deel kaart',
    shareHint:
      'Kopieer die kode om hierdie kaart te deel, of plak een om te laai. Dit sluit net die uitleg in, nie jou geheue- of vaardigheidsteks nie.',
    shareTitle: 'Voer kaart in / uit',
    sharePlaceholder: "Plak 'n kaartkode…",
    copy: 'Kopieer kaartkode',
    copied: 'Gekopieer!',
    importMap: "Voer 'n kaart in",
    importBtn: 'Laai',
    importEmpty: "Plak 'n kaartkode om dit te laai.",
    importedBadge: 'ingevoerde kaart',
    resetToMine: 'Terug na my kaart',
    subtitle: (nodes, clusters) => `${nodes} vaardighede in ${clusters} kategorieë`,
    importSuccess: nodes => `'n Kaart met ${nodes} ${nodes === 1 ? 'node' : 'nodes'} is gelaai.`
  },
  agents: {
    close: 'Sluit agente',
    title: 'Skep boom',
    subtitle: 'Lewende subagent-aktiwiteit vir die huidige beurt.',
    emptyTitle: 'Geen lewende subagente nie',
    emptyDesc: "Wanneer 'n beurt werk delegeer, stroom kindagente hul vordering hier.",
    running: 'Loop',
    failed: 'Misluk',
    done: 'Klaar',
    streaming: 'Stroom',
    files: 'Lêers',
    ageNow: 'nou',
    moreFiles: count => `+${count} meer lêers`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} werkers`,
    workersActive: count => `${count} aktief`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktief`,
    failedCount: count => `${count} misluk`,
    toolsCount: count => `${count} nutsmiddels`,
    filesCount: count => `${count} lêers`,
    updatedAgo: age => `${age} bygewerk`,
    ageSeconds: seconds => `${seconds} s gelede`,
    ageMinutes: minutes => `${minutes} min gelede`,
    ageHours: hours => `${hours} u gelede`,
    ageDays: days => `${days} d gelede`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}s`,
    tokens: value => `${value} tekens`
  },
  commandCenter: {
    close: 'Sluit opdragsentrum',
    paletteTitle: 'Opdragpalet',
    back: 'Terug',
    searchPlaceholder: 'Soek sessies, aansigte en aksies',
    goTo: 'Gaan na',
    goToSession: 'Gaan na sessie',
    branches: 'Takke',
    commands: 'Opdragte',
    commandCenter: 'Opdragsentrum',
    appearance: 'Voorkoms',
    settings: 'Instellings',
    changeTheme: 'Verander tema',
    changeColorMode: 'Verander kleurmodus…',
    pets: {
      title: 'Troeteldiere',
      placeholder: 'Soek troeteldiere…',
      loading: 'Laai petdex-galery…',
      error: 'Kon nie die petdex-galery bereik nie.',
      staleBackend: 'Herbegin OpenAmer om troeteldiere te gebruik — die backend is ouer as hierdie kenmerk.',
      empty: 'Geen passende troeteldiere nie.',
      turnOff: 'Skakel af',
      turnOn: 'Skakel aan',
      installed: 'Geïnstalleer',
      generatedTag: 'Gegenereer',
      adoptFailed: 'Kon nie daardie troeteldier adopteer nie.',
      toggleFailed: 'Kon nie die troeteldier wissel nie.',
      noneAvailable: 'Geen troeteldiere beskikbaar nie — kies een hieronder om te installeer.'
    },
    generatePet: {
      title: "Genereer 'n troeteldier",
      placeholder: "Beskryf 'n troeteldier om te genereer…",
      promptHint: "Tik 'n beskrywing, druk dan Enter om vier voorkomste te konsep.",
      readyHint: 'Druk Enter om vier voorkomste uit jou beskrywing te konsep.',
      generate: 'Genereer',
      generating: 'Genereer…',
      retry: 'Probeer weer',
      hatch: 'Broei uit',
      spawning: 'Besig om te skep…',
      hatching: 'Broei jou troeteldier uit…',
      hatchingSub: 'Bring dit tot lewe…',
      hatched: 'Dit het uitgebroei!',
      hatchComposing: 'Sit dit aanmekaar…',
      hatchSaving: 'Amper daar…',
      namePlaceholder: 'Noem jou troeteldier',
      staleBackend: 'Dateer OpenAmer op om troeteldiere te genereer.',
      backgroundHint: 'Jy kan dit sluit — OpenAmer sal jou laat weet wanneer dit klaar is.',
      slowProviderHint: 'Dit kan etlike minute neem',
      remix: 'Hervermeng',
      remixConfirmTitle: 'Hervermeng hierdie voorkoms?',
      remixConfirmBody:
        "Dit genereer 'n nuwe stel konsepte met hierdie een as die beginpunt. Dit kan etlike minute duur.",
      genericError: "Generering het misluk — probeer weer of kies 'n voorstel.",
      referenceImageTooLarge: 'Verwysingsbeeld is te groot. Gebruik een onder 16 MB.',
      referenceImageInvalid: "Kon nie daardie verwysingsbeeld lees nie. Probeer 'n PNG, JPG, WebP of GIF.",
      adopt: 'Aanvaar',
      startOver: 'Begin oor',
      hatchRow: (_state, done, total) => `Skets raam ${done} van ${total}…`
    },
    installTheme: {
      title: 'Installeer tema…',
      pageTitle: 'Installeer tema',
      placeholder: 'Soek die VS Code Marketplace...',
      loading: 'Soek in die Marketplace...',
      error: 'Kon nie die Marketplace bereik nie.',
      empty: 'Geen passende temas nie.',
      install: 'Installeer',
      installing: 'Installeer tans...',
      installed: 'Geïnstalleer',
      installs: count => `${count} installasies`
    },
    settingsFields: 'Instellingsvelde',
    mcpServers: 'MCP-bediensers',
    archivedChats: 'Geargiveerde gesprekke',
    sections: {
      maintenance: 'Onderhoud',
      sessions: 'Sessies',
      system: 'Stelsel',
      usage: 'Gebruik'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiek, rugsteun, kurator en geheuedata',
      sessions: 'Soek en bestuur sessies',
      system: 'Status, logboeke en stelselaksies',
      usage: 'Token-, koste- en vaardigheidsaktiwiteit oor tyd'
    },
    nav: {
      newChat: {
        title: 'Nuwe sessie',
        detail: "Begin 'n nuwe sessie"
      },
      settings: {
        title: 'Instellings',
        detail: 'Konfigureer OpenAmer-lessenaar'
      },
      skills: {
        title: 'Vermoëns',
        detail: 'Vaardighede, gereedskap en MCP-bedieners'
      },
      messaging: {
        title: 'Boodskapdienste',
        detail: 'Stel Telegram, Slack, Discord en meer op'
      },
      artifacts: {
        title: 'Artefakte',
        detail: 'Blaai deur gegenereerde uitsette'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessiespaneel',
        detail: 'Soek, speld en bestuur sessies'
      },
      system: {
        title: 'Stelselpaneel',
        detail: 'Gateway-status, logboeke, herbegin/opdateer'
      },
      usage: {
        title: 'Gebruikspaneel',
        detail: 'Token-, koste- en vaardigheidsaktiwiteit'
      }
    },
    providerNavigate: 'Navigeer',
    providerSessions: 'Sessies',
    refresh: 'Verfris',
    refreshing: 'Verfris...',
    noResults: 'Geen ooreenstemmende resultate gevind nie.',
    pinSession: 'Vaspen sessie',
    unpinSession: 'Lospen sessie',
    exportSession: 'Eksporteer sessie',
    deleteSession: 'Verwyder sessie',
    noSessions: 'Nog geen sessies nie.',
    gatewayRunning: 'Boodskapgateway loop',
    gatewayStopped: 'Boodskapgateway gestop',
    restartGateway: 'Herbegin gateway',
    gatewayRestartFailed: 'Gateway-herbegin het misluk.',
    updateOpenAmer: 'Opdateer OpenAmer',
    actionRunning: 'loop',
    actionDone: 'klaar',
    actionFailed: 'misluk',
    actionStartedWaiting: 'Aksie begin, wag vir status...',
    loadingStatus: 'Laai status...',
    recentLogs: 'Onlangse logs',
    noLogs: 'Nog geen logs gelaai nie.',
    statSessions: 'Sessies',
    statApiCalls: 'API-oproepe',
    statTokens: 'Tokens in/uit',
    statCost: 'Geskatte koste',
    loadingUsage: 'Laai gebruik...',
    retry: 'Probeer weer',
    dailyTokens: 'Daaglikse tokens',
    input: 'invoer',
    output: 'uitset',
    noDailyActivity: 'Geen daaglikse aktiwiteit nie.',
    topModels: 'Topmodelle',
    noModelUsage: 'Nog geen modelgebruik nie.',
    topSkills: 'Topvaardighede',
    noSkillActivity: 'Nog geen vaardigheidsaktiwiteit nie.',
    logFile: 'Loglêer',
    logLevel: 'Vlak',
    logSearchPlaceholder: 'Filtreer loglyne...',
    maintenance: {
      runOps: 'Diagnostiek',
      doctor: 'Voer doctor uit',
      doctorDesc: 'Doen gesondheidskontrole op installasie, konfigurasie en verskaffers',
      securityAudit: 'Sekuriteitsoudit',
      securityAuditDesc: 'Skandeer konfigurasie en vaardighede vir riskante instellings',
      backup: 'Skep rugsteun',
      backupDesc: 'Komprimeer konfigurasie, herinneringe, vaardighede en sessies',
      debugShare: 'Ontfoutingsdeling',
      debugShareDesc: "Laai 'n geredigeerde verslag + logs op, kry deelbare skakels (outo-verwyder na 6h)",
      debugShareRunning: 'Laai ontfoutingsverslag op...',
      debugShareLinks: 'Deel skakels',
      debugShareFailed: 'Ontfoutingsdeling het misluk',
      copyLink: 'Kopieer skakel',
      linkCopied: 'Skakel gekopieer',
      curator: 'Vaardigheidskurator',
      curatorDesc: 'Agtergrondoorsig wat verouderde agent-geskepte vaardighede argiveer',
      curatorPaused: 'Gepouseer',
      curatorActive: 'Aktief',
      curatorDisabled: 'Gedeaktiveer',
      curatorNeverRan: 'Nooit geloop nie',
      pause: 'Pouse',
      resume: 'Hervat',
      runNow: 'Voer nou uit',
      memoryData: 'Geheuedata',
      memoryDataDesc: 'Ingeboude geheuelêers wat by elke sessie ingevoeg word',
      builtinMemory: 'ingebou',
      memoryFile: 'Agentgeheue (MEMORY.md)',
      userFile: 'Gebruikerprofiel (USER.md)',
      empty: 'leeg',
      resetMemory: 'Stel geheue terug',
      resetUser: 'Stel profiel terug',
      resetAll: 'Stel albei terug',
      resetFailed: 'Kon nie geheue terugstel nie',
      running: 'Loop...',
      viewLog: 'Aksielog',
      curatorLastRun: when => `Laas uitgevoer ${when}`,
      memoryProvider: name => `Aktiewe verskaffer: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Vee ${target} uit? Dit kan nie ongedaan gemaak word nie.`,
      resetDone: files => `${files} is uitgevee.`,
      actionStarted: name => `${name} het begin — volg logboek...`,
      actionFailed: name => `${name} kon nie begin nie`
    },
    startInBranch: branch => `Nuwe gesprek in ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiewe sessies ${count}`,
    days: count => `${count}d`,
    actualCost: cost => `werklik ${cost}`,
    noUsage: period => `Geen gebruik in die afgelope ${period} dae nie.`,
    actions: count => `${count} aksies`
  },
  messaging: {
    search: 'Soek boodskappe...',
    loading: 'Laai boodskapplatforms...',
    loadFailed: 'Kon nie boodskapplatforms laai nie',
    states: {
      connected: 'Gekoppel',
      connecting: 'Verbind tans',
      disabled: 'Gedeaktiveer',
      fatal: 'Fout',
      gateway_stopped: 'Boodskapgateway gestop',
      not_configured: 'Vereis opstelling',
      pending_restart: 'Herbegin nodig',
      retrying: 'Probeer weer',
      startup_failed: 'Opstart misluk'
    },
    unknown: 'Onbekend',
    hintPendingRestart: 'Herbegin die gateway vanaf die statusbalk om hierdie verandering toe te pas.',
    hintGatewayStopped: 'Begin die gateway vanaf die statusbalk om te verbind.',
    credentialsSet: 'Inloggegewens gestel',
    needsSetup: 'Vereis opstelling',
    gatewayStopped: 'Boodskapgateway gestop',
    getCredentials: 'Kry jou inloggegewens',
    openSetupGuide: 'Maak opstelgids oop',
    required: 'Vereis',
    recommended: 'Aanbeveel',
    noTokenNeeded:
      "Hierdie platform het nie 'n token hier nodig nie. Gebruik die opstelgids hierbo en aktiveer dit dan hieronder.",
    enabled: 'Geaktiveer',
    disabled: 'Gedeaktiveer',
    unsavedChanges: 'Ongestoorde wysigings',
    saving: 'Stoor...',
    saveChanges: 'Stoor wysigings',
    saved: 'Gestoor',
    replaceValue: 'Vervang huidige waarde',
    openDocs: 'Open dokumentasie',
    restartToApply: "Hierdie verandering tree in werking ná 'n gateway-herbegin.",
    restartToReconnect: "Nuwe geloofsbriewe tree in werking ná 'n gateway-herbegin.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: "Skep 'n bot met @BotFather, plak dan die token wat dit vir jou gee.",
        placeholder: 'Plak Telegram-bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Toegelate Telegram-gebruiker-ID's",
        help: "Aanbeveel. Komma-geskeide numeriese ID's van @userinfobot. Sonder dit kan enigiemand jou bot DM."
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Slegs nodig op netwerke waar Telegram geblokkeer is.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: "Skep 'n toepassing in die Discord Developer Portal, voeg 'n bot by, plak dan sy token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "Toegelate Discord-gebruiker-ID's",
        help: "Aanbeveel. Komma-geskeide Discord-gebruiker-ID's."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Antwoordstyl',
        help: 'eerste, alles of af.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Laat alle Discord-gebruikers toe',
        help: "Slegs ontwikkeling. Wanneer waar, kan enigiemand die bot DM sonder 'n toelaatlys."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Tuiskanaal-ID',
        help: 'Kanaal waar die bot proaktiewe boodskappe stuur (cron-uitset, herinnerings).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Tuiskanaalnaam',
        help: 'Vertoonnaam vir die tuiskanal in logs en statusuitset.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Laat alle iMessage-gebruikers toe',
        help: 'Wanneer waar, slaan die BlueBubbles-toelaatlys oor.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Laat alle Mattermost-gebruikers toe'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Tuiskanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Laat alle QQ-gebruikers toe'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-tuiskanal',
        help: 'Verstekkanaal of -groep vir cron-aflewering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-tuiskanalnaam'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bottoken',
        help: 'Gebruik die bottoken van OAuth & Permissions nadat jy jou Slack-program geïnstalleer het.',
        placeholder: 'Plak Slack-bottoken'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-programtoken',
        help: 'Gebruik die app-vlak token wat vir Socket Mode vereis word.',
        placeholder: 'Plak Slack-app-token'
      },
      SLACK_ALLOWED_USERS: {
        label: "Toegelate Slack-gebruiker-ID's",
        help: "Aanbeveel. Komma-geskeide Slack-gebruiker-ID's."
      },
      MATTERMOST_URL: {
        label: 'Bediener-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Toegelate gebruiker-ID's",
        help: "Aanbeveel. Komma-geskeide Mattermost-gebruiker-ID's."
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Toegangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-gebruiker-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Toegelate Matrix-gebruiker-ID's",
        help: "Aanbeveel. Komma-geskeide gebruiker-ID's in @user:server-formaat."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-brug-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL van 'n lopende signal-cli REST-brug."
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefoonnommer',
        help: 'Die nommer wat by jou signal-cli-brug geregistreer is.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Toegelate Signal-gebruikers',
        help: 'Aanbeveel. Signal-identifiseerders deur kommas geskei.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktiveer WhatsApp-brug',
        help: 'Word outomaties deur die skakelaar hieronder gestel. Los dit alleen tensy jy weet jy het dit nodig.'
      },
      WHATSAPP_MODE: {
        label: 'Brugmodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Toegelate WhatsApp-gebruikers',
        help: "Aanbeveel. Telefoonnommers of WhatsApp-ID's deur kommas geskei."
      }
    },
    advanced: count => `Gevorderd (${count})`,
    clearField: key => `Maak ${key} skoon`,
    enableAria: name => `Aktiveer ${name}`,
    disableAria: name => `Deaktiveer ${name}`,
    platformEnabled: name => `${name} is geaktiveer`,
    platformDisabled: name => `${name} is gedeaktiveer`,
    setupSaved: name => `${name} se opstelling is gestoor`,
    keyCleared: key => `${key} skoongemaak`,
    setupUpdated: name => `${name} se opstelling is bygewerk.`,
    failedUpdate: name => `Konversie van ${name} het misluk`,
    failedSave: name => `Stoor van ${name} het misluk`,
    failedClear: key => `Vee ${key} nie suksesvol uit nie`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Soek webhooks...',
    loading: 'Laai webhooks...',
    loadFailed: 'Webhooks kon nie laai nie',
    hint: 'Inskrywingveranderinge herlaai dadelik sodra die ontvanger loop. Gedeaktiveerde inskrywings verwerp inkomende gebeurtenisse.',
    empty: 'Nog geen webhook-inskrywings nie.',
    disabledTitle: 'Webhook-ontvanger gedeaktiveer',
    disabledBody:
      "Webhooks is hul eie gateway-platform. Aktiveer hulle hier om inkomende HTTP-gebeurtenisse te aanvaar; kletskanale is net nodig wanneer 'n inskrywing by Telegram, Discord, Slack of 'n ander kanaal aflewer.",
    enable: 'Aktiveer webhooks',
    enabling: 'Aktiveer...',
    enableRow: 'Aktiveer',
    disableRow: 'Deaktiveer',
    delete: 'Verwyder',
    deleting: 'Besig om te verwyder...',
    deleted: 'Webhook verwyder',
    deleteTitle: 'Verwyder webhook',
    deleteDescPrefix: 'Dit sal permanent verwyder',
    deleteDescSuffix: '. Dit kan nie ongedaan gemaak word nie.',
    newSubscription: 'Nuwe subskripsie',
    restarting: 'Gateway herbegin...',
    restartNeeded:
      'Webhooks is geaktiveer, maar die gateway moet steeds herbegin word voordat die ontvanger aanlyn kan kom.',
    restartGateway: 'Herbegin gateway',
    restartingGateway: 'Herbegin...',
    enabledRestarting: 'Webhooks geaktiveer; gateway herbegin...',
    all: '(alles)',
    deliverOnly: 'lewer slegs',
    createdTitle: 'Subskripsie geskep',
    createdSecretHint: 'Kopieer die geheim nou — dit word slegs een keer gewys.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Geheim (een keer gewys)',
    done: 'Klaar',
    fieldName: 'Naam',
    fieldNamePlaceholder: 'bv. github-push',
    fieldDescription: 'Beskrywing',
    fieldDescriptionPlaceholder: 'Wat hierdie webhook doen (opsioneel)',
    fieldEvents: 'Gebeure',
    fieldEventsPlaceholder: 'komma-geskei, laat leeg vir alles',
    fieldSkills: 'Vaardighede',
    fieldSkillsPlaceholder: 'komma-geskeide vaardigheidname (opsioneel)',
    fieldDeliver: 'Lewer aan',
    fieldDeliverOnly: 'Lewer slegs payload',
    fieldPrompt: 'Opdrag',
    fieldPromptPlaceholder: 'Instruksies vir die agent wanneer hierdie webhook vuur (opsioneel)',
    nameRequired: 'Naam vereis',
    create: 'Skep',
    creating: 'Skep...',
    created: 'Geskep',
    copy: 'Kopieer',
    deliverOptions: {
      log: 'Logboek',
      email: 'E-pos',
      github_comment: 'GitHub-kommentaar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Intekenings (${count})`,
    enabled: (name: string) => `Geaktiveer: "${name}"`,
    disabled: (name: string) => `Gedeaktiveer: "${name}"`,
    deleteFailed: (name: string) => `Kon nie "${name}" uitvee nie`,
    toggleFailed: (name: string) => `Kon nie "${name}" opdateer nie`,
    restartFailed: (detail: string) => `Gateway-herstart het misluk${detail}`,
    createFailed: (detail: string) => `Kon nie skep nie: ${detail}`
  },
  profiles: {
    close: 'Sluit profiele',
    nameHint: "Kleinletters, syfers, koppeltekens en onderstrepings. Moet met 'n letter of syfer begin.",
    title: 'Profiele',
    search: 'Soek profiele...',
    loading: 'Laai profiele...',
    newProfile: 'Nuwe profiel',
    allProfiles: 'Alle profiele',
    showAllProfiles: 'Wys alle profiele',
    manageProfiles: 'Bestuur profiele…',
    color: 'Kleur…',
    autoColor: 'Outo',
    noProfiles: 'Nog geen profiele nie.',
    selectPrompt: "Kies 'n profiel om sy besonderhede te sien.",
    refresh: 'Verfris profiele',
    refreshing: 'Profiele word verfris',
    default: 'verstek',
    defaultBadge: 'Verstek',
    rename: 'Hernoem',
    renameMenu: 'Hernoem…',
    editSoul: 'Wysig SOUL.md…',
    copySetup: 'Kopieer opstelling',
    copying: 'Kopieer...',
    skillsLabel: 'Vaardighede',
    notSet: 'Nie gestel nie',
    soulDesc: 'Die stelselopdrag en persona-instruksies wat in hierdie profiel ingebed is.',
    soulOptional: 'opsioneel',
    soulPlaceholderCloned: 'gekloon',
    soulPlaceholderEmpty: 'leeg',
    unsavedChanges: 'Ongestoor wysigings',
    loadingSoul: 'Laai SOUL.md...',
    emptySoul: 'Leë SOUL.md — begin om die persona te skryf...',
    saving: 'Stoor...',
    saveSoul: 'Stoor SOUL.md',
    deleteTitle: 'Verwyder profiel?',
    deleteDescPrefix: 'Dit sal',
    deleteDescMid: 'uitvee en sy',
    deleteDescSuffix: 'gids verwyder. Dit kan nie ongedaan gemaak word nie.',
    deleting: 'Verwyder tans...',
    createDesc: 'Profiele is onafhanklike OpenAmer-omgewings: aparte konfigurasie, vaardighede en SOUL.md.',
    nameLabel: 'Naam',
    cloneFrom: 'Kloon vanaf',
    cloneFromNone: 'Geen (leeg)',
    cloneFromDesc: 'Kopieer konfigurasie, vaardighede en SOUL.md vanaf die gekose bronprofiel.',
    cloneFromDefault: 'Kloon vanaf verstek',
    cloneFromDefaultDesc: 'Kopieer konfigurasie, vaardighede en SOUL.md vanaf jou verstekprofiel.',
    nameRequired: 'Naam is verpligtend.',
    creating: 'Skep tans...',
    createAction: 'Skep profiel',
    renameTitle: 'Herbenoem profiel',
    renameDescPrefix: 'Herbenoeming werk die profielgids en enige omhulsel-skripte in',
    renameDescSuffix: '.',
    newNameLabel: 'Nuwe naam',
    renaming: 'Herbenoem tans...',
    created: 'Profiel geskep',
    renamed: 'Profiel herbenoem',
    deleted: 'Profiel verwyder',
    setupCopied: 'Opstelopdrag gekopieer',
    soulSaved: 'SOUL.md gestoor',
    failedLoad: 'Kon nie profiele laai nie',
    failedDelete: 'Kon nie profiel verwyder nie',
    failedCopy: 'Kon nie opstellingopdrag kopieer nie',
    failedLoadSoul: 'Kon nie SOUL.md laai nie',
    failedSaveSoul: 'Kon nie SOUL.md stoor nie',
    failedCreate: 'Kon nie profiel skep nie',
    failedRename: 'Kon nie profiel hernoem nie',
    env: 'omgewing',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Skakel oor na ${name}`,
    actionsFor: name => `Aksies vir ${name}`,
    colorFor: name => `Kleur vir ${name}`,
    setColor: color => `Stel kleur ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    modelLabel: 'Model',
    soulPlaceholder: mode => `Die stelsel-opdrag / persona vir hierdie profiel.
Los dit leeg om die ${mode}-standaard te behou.`,
    invalidName: hint => `Ongeldige naam. ${hint}`
  },
  cron: {
    close: 'Sluit cron',
    title: 'Geskeduleerde take',
    search: 'Soek cron-take...',
    loading: 'Laai cron-take...',
    states: {
      enabled: 'geaktiveer',
      scheduled: 'geskeduleer',
      running: 'loop',
      paused: 'gepouseer',
      disabled: 'gedeaktiveer',
      error: 'fout',
      completed: 'voltooi'
    },
    deliveryLabels: {
      local: 'Hierdie lessenaar',
      email: 'E-pos',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Daagliks',
      weekdays: 'Weeksdae',
      weekly: 'Weekliks',
      monthly: 'Maandeliks',
      hourly: 'Uurliks',
      'every-15-minutes': 'Elke 15 minute',
      custom: 'Pasgemaak'
    },
    scheduleHints: {
      daily: 'Elke dag om 9:00 VM',
      weekdays: 'Maandag tot Vrydag om 9:00 VM',
      weekly: 'Elke Maandag om 9:00 VM',
      monthly: 'Die eerste dag van elke maand om 9:00 VM',
      hourly: 'Aan die begin van elke uur',
      'every-15-minutes': 'Elke 15 minute',
      custom: 'Cron-sintaksis of natuurlike taal'
    },
    days: {
      '0': 'Sondag',
      '1': 'Maandag',
      '2': 'Dinsdag',
      '3': 'Woensdag',
      '4': 'Donderdag',
      '5': 'Vrydag',
      '6': 'Saterdag',
      '7': 'Sondag'
    },
    topOfHour: 'Aan die begin van elke uur',
    newCron: 'Nuwe cron',
    emptyDescNew:
      "Skeduleer 'n prompt om op 'n cron-uitdrukking te loop. OpenAmer sal dit uitvoer en resultate na die bestemming wat jy kies stuur.",
    emptyDescSearch: "Probeer 'n breër soeknavraag.",
    emptyTitleNew: 'Nog geen geskeduleerde take nie',
    emptyTitleSearch: 'Geen ooreenkomste nie',
    last: 'Laaste:',
    next: 'Volgende:',
    noRuns: 'Nog geen uitvoerings nie',
    manage: 'Bestuur',
    showRuns: 'Wys uitvoerings',
    hideRuns: 'Verberg uitvoerings',
    runHistory: 'Uitvoeringsgeskiedenis',
    actionsTitle: 'Cron-taakaksies',
    resume: 'Hervat cron',
    pause: 'Pauseer cron',
    resumeTitle: 'Hervat',
    pauseTitle: 'Pauseer',
    triggerNow: 'Aktiveer nou',
    edit: 'Wysig cron',
    deleteTitle: 'Skrap cron-taak?',
    deleteDescPrefix: 'Dit sal',
    deleteDescSuffix: 'permanent verwyder. Dit sal dadelik ophou vuur.',
    deleting: 'Skrap tans...',
    resumed: 'Cron hervat',
    paused: 'Cron gepouseer',
    triggered: 'Cron geaktiveer',
    deleted: 'Cron geskrap',
    created: 'Cron geskep',
    updated: 'Cron bygewerk',
    failedLoad: 'Kon nie cron-take laai nie',
    failedUpdate: 'Kon nie cron-taak bywerk nie',
    failedTrigger: 'Kon nie cron-taak aktiveer nie',
    failedDelete: 'Kon nie cron-taak skrap nie',
    failedSave: 'Kon nie cron-taak stoor nie',
    editTitle: 'Wysig cron-taak',
    createTitle: 'Nuwe cron-taak',
    editDesc: 'Opdateer die skedule, opdrag of afleweringsdoel. Veranderinge geld by die volgende lopie.',
    createDesc:
      'Skeduleer \'n opdrag om outomaties te loop. Gebruik cron-sintaksis of \'n natuurlike frase soos "elke 15 minute".',
    nameLabel: 'Naam',
    namePlaceholder: 'Oggendbriefing',
    promptLabel: 'Opdrag',
    promptPlaceholder: 'Som my ongeleesde Slack-drade op en e-pos my die top 5...',
    frequencyLabel: 'Frekwensie',
    deliverLabel: 'Aflewer aan',
    deliverNeedsHomeChannel: "stel eers 'n tuiskanaal",
    modelDefault: 'Verstek (globale model)',
    customScheduleLabel: 'Pasgemaakte skedule',
    customPlaceholder: '0 9 * * * of weeksdae om 9vm',
    customHint: 'Cron-uitdrukking, of frases soos "elke uur" of "weeksdae om 9vm".',
    optional: 'Opsioneel',
    promptRequired: 'Opdrag is verpligtend.',
    promptScheduleRequired: 'Opdrag en skedule is verpligtend.',
    scheduleRequired: 'Skedule is verpligtend.',
    scriptOnlyEditHint: 'Slegs-skripwerk (geen KI-prompt). Taak-ID:',
    saveChanges: 'Stoor wysigings',
    createAction: 'Skep cron',
    tabs: {
      jobs: 'Take',
      blueprints: 'Bloudrukke'
    },
    blueprints: {
      tab: 'Bloudrukke',
      startFrom: 'Begin vanaf',
      custom: 'Pasgemaak',
      subtitle: 'Kant-en-klaar outomatiserings',
      dialogDesc: 'Vul die besonderhede in en skeduleer dit.',
      scheduleIt: 'Skeduleer dit',
      scheduling: 'Skeduleer tans...',
      scheduled: 'Bloudruk geskeduleer',
      loading: 'Laai bloudrukke...',
      failedLoad: 'Kon nie bloudrukke laai nie',
      emptyTitle: 'Geen bloudrukke beskikbaar nie',
      emptyDesc: 'Geen outomatiseringsbloudrukke is op hierdie backend beskikbaar nie.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dag ${value}`,
    everyDayAt: time => `Elke dag om ${time}`,
    weekdaysAt: time => `Weekdae om ${time}`,
    everyDayOfWeekAt: (day, time) => `Elke ${day} om ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Maandeliks op dag ${dayOfMonth} om ${time}`,
    everyHourAt: minute => `Elke uur om :${minute}`,
    actionsFor: title => `Aksies vir ${title}`,
    modelLabel: 'Model'
  },
  artifacts: {
    search: 'Soek artefakte...',
    refresh: 'Verfris artefakte',
    refreshing: 'Verfris artefakte',
    indexing: 'Indekseer onlangse sessie-artefakte',
    tabAll: 'Alles',
    tabImages: 'Beelde',
    tabFiles: 'Lêers',
    tabLinks: 'Skakels',
    noArtifactsTitle: 'Geen artefakte gevind nie',
    noArtifactsDesc: 'Gegenereerde beelde en lêeruitsette sal hier verskyn soos sessies dit produseer.',
    failedLoad: 'Artefakte kon nie laai nie',
    openFailed: 'Oopmaak het misluk',
    itemsImage: 'beelde',
    itemsLink: 'skakels',
    itemsFile: 'lêers',
    zero: '0',
    colTitleLink: 'Skakeltitel',
    colTitleFile: 'Naam',
    colTitleDefault: 'Titel / naam',
    colLocationLink: 'URL',
    colLocationFile: 'Pad',
    colLocationDefault: 'Ligging',
    colSession: 'Sessie',
    kindImage: 'Beeld',
    kindFile: 'Lêer',
    kindLink: 'Skakel',
    chat: 'Gesels',
    copyUrl: 'Kopieer URL',
    copyPath: 'Kopieer pad',
    itemsGeneric: 'artikels',
    rangeOf: (start, end, total) => `${start}-${end} van ${total}`,
    goToPage: (itemLabel, page) => `Gaan na ${itemLabel}-bladsy ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nuwe sessie',
      skills: 'Vermoëns',
      messaging: 'Boodskappe',
      artifacts: 'Artefakte'
    },
    searchAria: 'Soek sessies',
    searchPlaceholder: 'Soek sessies…',
    clearSearch: 'Vee soektog uit',
    results: 'Resultate',
    pinned: 'Vasgepen',
    sessions: 'Sessies',
    cronJobs: 'Cron-take',
    groupAriaGrouped: "Wys sessies as 'n enkele lys",
    groupAriaUngrouped: 'Groepeer sessies volgens werkspasie',
    showProjects: 'Wys projekte',
    showSessions: 'Wys sessies',
    groupTitleGrouped: 'Ontgroepeer sessies',
    groupTitleUngrouped: 'Groepeer volgens werkspasie',
    allPinned: "Alles hier is vasgepen. Heg 'n klets los om dit in onlangs te wys.",
    shiftClickHint: "Shift-klik 'n klets om vas te pen",
    noWorkspace: 'Geen werkspasie',
    noProject: 'Geen projek',
    projectEmpty: 'Nog geen sessies',
    noSessions: 'Nog geen sessies',
    projects: {
      sectionLabel: 'Projekte',
      newButton: 'Nuwe projek',
      createTitle: 'Nuwe projek',
      createDesc: "Gee 'n werkspasie 'n naam en voeg een of meer vouers by.",
      renameTitle: 'Hernoem projek',
      addFolderTitle: 'Voeg vouer by',
      namePlaceholder: 'bv. Skunkworks',
      foldersLabel: 'Vouers',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Waaroor gaan hierdie projek? (gestoor in IDEA.md)',
      ideaGenerate: 'Genereer idee',
      ideaGenerating: 'Genereer…',
      ideaShuffle: 'Skommel sjablone',
      noFolders: 'Nog geen vouers bygevoeg nie.',
      addFolder: 'Voeg vouer by',
      primaryBadge: 'primêr',
      removeFolder: 'Verwyder',
      create: 'Skep',
      menu: 'Projekaksies',
      menuRename: 'Hernoem',
      menuAppearance: 'Voorkoms',
      noColor: 'Geen kleur',
      menuAddFolder: 'Voeg vouer by',
      menuSetActive: 'Stel aktief',
      menuDelete: 'Vee uit',
      reveal: 'Wys in vouer',
      copyPath: 'Kopieer pad',
      removeFromSidebar: 'Verberg uit sybalk',
      createFailed: 'Kon nie projek skep nie',
      staleBackend:
        'Dateer die OpenAmer-agterkant op om projekte te skep — jou agterkant is ouer as hierdie lessenaar-app (Instellings → Opdaterings → Agterkant).',
      deleteConfirm: "Dit verwyder die gestoorde projek uit OpenAmer. Lêers, git-repo's en werkbome bly onaangeraak.",
      startWork: 'Nuwe werkboom',
      newWorktreeTitle: 'Nuwe werkboom',
      newWorktreeDesc: 'Noem die tak vir hierdie werkboom.',
      branchPlaceholder: 'bv. my-feature',
      baseBranchPlaceholder: 'Soek takke…',
      baseBranchNone: 'Geen takke gevind nie',
      startWorkFailed: 'Kon nie werkboom skep nie',
      convertBranch: "Omskep 'n tak…",
      convertBranchTitle: "Omskep 'n tak",
      convertBranchDesc: "Open uitgecheckte takke, of skep 'n werkboom vir 'n beskikbare tak.",
      convertBranchPlaceholder: 'Soek takke…',
      convertBranchInstead: "Omskep 'n bestaande tak",
      branchSwitchHome: 'skakel na tuis',
      branchCreateWorktree: 'nuwe werkboom',
      branchesLoading: 'Laai takke…',
      noBranches: 'Geen takke gevind nie',
      removeWorktree: 'Verwyder werkboom',
      removeWorktreeFailed: 'Kon nie werkboom verwyder nie (onvasgelegde veranderinge?)',
      removeWorktreeConfirm:
        'Verwyder dit uit git (verwyder die werkboomgids; die tak bly), of versteek net die baan in die sybalk en laat die werkboom op skyf.',
      removeWorktreeDirty:
        'Hierdie werkboom het onvasgelegde veranderinge. Dwing verwydering (gooi daardie veranderinge weg), of versteek net die baan en hou dit op skyf.',
      forceRemove: 'Dwing verwyder',
      back: 'Alle projekte',
      branchOpenExisting: 'oop',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Maak ${label} oop`,
      reorder: label => `Herorder ${label}`,
      toggle: label => `Wissel ${label}-sessies`
    },
    loading: 'Laai…',
    loadMore: 'Laai meer',
    row: {
      pin: 'Vaspen',
      unpin: 'Ontpen',
      copyId: 'Kopieer ID',
      export: 'Eksporteer',
      branchFrom: 'Tak',
      rename: 'Hernoem',
      archive: 'Argiveer',
      newWindow: 'Nuwe venster',
      hideTabBar: 'Versteek oortjiebalk',
      openInNewTab: 'Open in nuwe oortjie',
      openInSplit: 'Open in splitsing',
      copyIdFailed: 'Kon nie sessie-ID kopieer nie',
      sessionActions: 'Sessie-aksies',
      sessionRunning: 'Sessie loop',
      needsInput: 'Benodig jou insette',
      waitingForAnswer: 'Wag vir jou antwoord',
      finishedUnread: 'Voltooi — ongelees',
      backgroundRunning: 'Agtergrondtaak loop',
      renamed: 'Hernoem',
      renameFailed: 'Hernoeming misluk',
      renameTitle: 'Hernoem sessie',
      renameDesc: "Gee hierdie gesprek 'n onthoubare titel. Laat leeg om te wis.",
      untitledPlaceholder: 'Sessie sonder titel',
      ageNow: 'nou',
      ageHour: 'u',
      actionsFor: title => `Aksies vir ${title}`,
      handoffOrigin: platform => `Oorgedra vanaf ${platform}`,
      ownedByProfile: profile => `Profiel: ${profile}`,
      untitledChat: id => `Klets ${id}`,
      ageDay: 'd',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Vroeër vandag',
      yesterday: 'Gister',
      thisWeek: 'Vroeër hierdie week',
      lastWeek: 'Verlede week',
      thisMonth: 'Vroeër hierdie maand'
    },
    noMatch: query => `Geen sessies pas by “${query}”.`,
    newSessionIn: label => `Nuwe sessie in ${label}`,
    showMoreIn: (count, label) => `Wys ${count} meer in ${label}`,
    loadCount: step => `Laai ${step} meer`
  },
  composer: {
    message: 'Boodskap',
    placeholderStarting: 'Begin OpenAmer...',
    placeholderReconnecting: 'Herverbind met OpenAmer…',
    placeholderFollowUp: 'Stuur opvolg',
    startVoice: 'Begin stemgesprek',
    queueMessage: 'Boodskap in tou',
    steer: 'Lei huidige loop',
    send: 'Stuur',
    speaking: 'Praat',
    transcribing: 'Transkribeer',
    thinking: 'Dink',
    muted: 'Gedemp',
    listening: 'Luister',
    muteMic: 'Demp mikrofoon',
    unmuteMic: 'Ontdemp mikrofoon',
    stopListening: 'Stop luister en stuur',
    endConversation: 'Beëindig stemgesprek',
    endShort: 'Beëindig',
    stopDictation: 'Stop diktee',
    transcribingDictation: 'Diktee transkribeer',
    voiceDictation: 'Stemdiktee',
    speakReplies: 'Lees antwoorde hardop',
    stopSpeakingReplies: 'Stop hardoplees van antwoorde',
    lookupLoading: 'Soek tans…',
    lookupNoMatches: 'Geen treffers nie.',
    lookupTry: 'Probeer',
    lookupOr: 'of',
    commonCommands: 'Algemene opdragte',
    hotkeys: 'Sneltoetse',
    helpFooter: 'maak die volle paneel oop · backspace sluit',
    commandDescs: {
      '/help': 'volledige lys opdragte + sneltoetse',
      '/clear': "begin 'n nuwe sessie",
      '/resume': "hervat 'n vorige sessie",
      '/details': 'beheer transkripsiedetailvlak',
      '/copy': 'kopieer seleksie of laaste assistentboodskap',
      '/quit': 'verlaat OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'verwys na lêers, gidse, urls, git',
      'composer.slash': 'skuinsstreep-opdragpalet',
      'composer.help': 'hierdie vinnige hulp (delete om te sluit)',
      'composer.sendNewline': 'stuur · Shift+Enter vir nuwe reël',
      'composer.sendQueued': 'stuur volgende beurt in die tou',
      'keybinds.openPanel': 'alle sleutelbordkortpaaie',
      'composer.cancel': 'sluit popover · kanselleer uitvoering',
      'composer.history': 'wissel popover / geskiedenis'
    },
    attachUrlTitle: "Heg 'n URL aan",
    attachUrlDesc: 'OpenAmer sal die bladsy haal en dit as konteks vir hierdie beurt insluit.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Sluit die volledige URL in, bv.',
    attach: 'Heg aan',
    attachmentOnly: 'Beurt slegs met aanhegting',
    emptyTurn: 'Leë beurt',
    editingInComposer: 'Redigeer in opsteller',
    editingQueuedInComposer: 'Redigeer beurt in tou in opsteller',
    queueEdit: 'Redigeer',
    queueSendNext: 'Volgende',
    queueSend: 'Stuur',
    queueDelete: 'Verwyder',
    queueResume: 'Hervat',
    queueResumeTip: 'Gepouseer deur Stop — hervat stuur van beurte in die tou',
    queueStuckTitle: 'Wagtende boodskap nie gestuur nie',
    queueStuckBody:
      "'n Wagtende beurt het aanhoudend misluk om te stuur. Dit is steeds in die wagry — probeer om dit weer te stuur.",
    previewUnavailable: 'Voorskou nie beskikbaar nie',
    dictating: 'Dikteer',
    preparingAudio: 'Berei klank voor',
    speakingResponse: 'Spreek antwoord',
    readingAloud: 'Lees hardop',
    themeSuggestions: 'Lessenaartema-voorstelle',
    noMatchingThemes: 'Geen ooreenstemmende temas nie.',
    themeTryPre: 'Probeer',
    themeTryPost: '.',
    attachLabel: 'Heg aan',
    files: 'Lêers…',
    folder: 'Vouer…',
    images: 'Beelde…',
    pasteImage: 'Plak beeld',
    promptSnippets: 'Prompfragmente…',
    tipPre: 'Wenk: tik',
    tipPost: 'om lêers inlyn te verwys.',
    snippetsTitle: 'Prompfragmente',
    snippetsDesc: "Kies 'n beginprompt om in die opsteller te sleep.",
    dropFiles: 'Sleep lêers om aan te heg',
    dropSession: 'Sleep om hierdie klets te koppel',
    snippets: {
      codeReview: {
        label: 'Kode-oorsig',
        description: 'Ouditeer die huidige verandering vir regressies, weggelate randgevalle en ontbrekende toetse.',
        text: 'Hersien asseblief dit vir foute, regressies en ontbrekende toetse.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: "Skets 'n benadering voordat jy kode aanraak sodat die diff gefokus bly.",
        text: "Maak asseblief 'n bondige implementeringsplan voordat jy kode verander."
      },
      explainThis: {
        label: 'Verduidelik dit',
        description: 'Gaan deur hoe die gekose kode werk en skakel na die sleutellêers.',
        text: 'Verduidelik asseblief hoe dit werk en verwys my na die sleutellêers.'
      }
    },
    stop: 'Staak',
    stopShort: 'Staak',
    url: 'URL…',
    wakingProfile: profile => `Maak ${profile} wakker…`,
    newSessionPlaceholders: [
      'Wat bou ons?',
      "Gee OpenAmer 'n taak",
      'Wat is op jou hart?',
      'Beskryf wat jy nodig het',
      'Wat moet ons aanpak?',
      'Vra enigiets',
      "Begin met 'n doel"
    ],
    followUpPlaceholders: [
      "Stuur 'n opvolg",
      'Voeg meer konteks by',
      'Verfyn die versoek',
      'Wat is volgende?',
      'Hou so aan',
      'Stoot dit verder',
      'Pas aan of gaan voort'
    ],
    queued: count => `${count} In die waglys`,
    queuedPaused: count => `${count} In die waglys — onderbreek`,
    attachments: count => `${count} aanhegsel${count === 1 ? '' : 's'}`,
    previewLabel: label => `Voorbeskou ${label}`,
    couldNotPreview: label => `Kon nie ${label} voorskou nie`,
    removeAttachment: label => `Verwyder ${label}`,
    promptLab: {
      title: 'Promplab',
      description: 'Soek, blaai volgens onderwerp of stoor jou eie prompts.',
      searchPlaceholder: 'Vind prompts',
      saved: 'Gestoorde prompts',
      savedEmpty: 'Nog geen gestoorde prompts nie',
      topicsTitle: 'Onderwerpe',
      showLess: 'Wys minder',
      showMore: 'Wys meer',
      filterAll: 'Alles',
      filterCore: 'OpenAmer',
      filterOwn: 'Myne',
      empty: 'Geen ooreenstemmende prompt nie',
      emptyHint: "Kies 'n ander onderwerp of wis die soektog.",
      newPrompt: 'Nuwe prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Promptteks met [plekhouers]',
      savePrompt: 'Stoor prompt',
      cancelPrompt: 'Kanselleer',
      bookmark: 'Boekmerk prompt',
      unsavePrompt: 'Verwyder boekmerk',
      removePrompt: 'Skrap prompt',
      suggestedByCore: 'Voorgestel deur OpenAmer',
      createdByYou: 'Deur jou geskep',
      insertHint: "op 'n prompt voeg dit by die samesteller in",
      topics: {
        analyze: 'Ontleed',
        ask: 'Vra',
        assist: 'Bystaan',
        followUp: 'Opvolg',
        code: 'Kode',
        create: 'Skep',
        edit: 'Wysig',
        learn: 'Leer',
        optimize: 'Optimaliseer',
        personalize: 'Personaliseer',
        prepare: 'Voorberei',
        troubleshoot: 'Foutspoor'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vergelyk AI-gesteunde analise met handmatige analise vir [purpose]: sterkpunte, blindekolle, en watter metode wen in watter geval.',
          title: 'Vergelyk AI met handmatige analise'
        },
        'compare-options': {
          body: 'Lys die voor- en nadele van [Option A] en [Option B] vir [project] teen dieselfde kriteria, en beveel dan een aan met die rede.',
          title: 'Weeg opsies A en B'
        },
        'compare-history': {
          body: 'Vergelyk hoe [projects or approaches] oor [time range] presteer het en haal die lesse uit wat steeds geld.',
          title: 'Vergelyk vorige prestasie'
        },
        'summarize-differences': {
          body: "Som die belangrikste verskille tussen [tool 1] en [tool 2] vir [use case] op in 'n tabel: vermoë, koste, inspanning, risiko.",
          title: 'Som gereedskapverskille op'
        },
        'root-cause': {
          body: 'Ontleed [symptom] en skei die grondoorsaak van die newe-effek. Noem vir elke hipotese die toets wat dit sou weerlê.',
          title: 'Skei oorsaak van simptoom'
        },
        'measure-claim': {
          body: 'My bewering is [claim]. Definieer die presiese meting wat dit sou bewys of weerlê, voer dit dan uit en rapporteer die getal.',
          title: "Verander 'n bewering in 'n meting"
        },
        'clarify-scope': {
          body: 'Voordat jy [task] implementeer, vra my die vyf vrae waarvan die antwoorde die ontwerp die meeste sou verander.',
          title: 'Maak duidelik voor jy bou'
        },
        'challenge-assumptions': {
          body: 'Lys elke aanname wat hierdie plan oor [area] maak. Merk watter geverifieer is en watter vermoedens is.',
          title: 'Ontbloot verborge aannames'
        },
        'whats-missing': {
          body: 'Wat ontbreek hier om [goal] as voltooid te beskou? Noem leemtes in bewyse, toetse, dokumentasie en fouthantering afsonderlik.',
          title: 'Wat ontbreek nog'
        },
        'decision-record': {
          body: "Skryf 'n kort besluitverslag vir [decision]: konteks, oorweegde opsies, keuse, gevolge, en wat dit sou omkeer.",
          title: "Skryf 'n besluitverslag"
        },
        'second-opinion': {
          body: "Tree op as 'n skeptiese resensent van [plan or code]. Waar sou jy wed dat dit eerste sal breek, en wat is die goedkoopste beskerming daarteen?",
          title: "Kry 'n tweede mening"
        },
        'plan-my-day': {
          body: 'Sorteer die oop werk in hierdie projek volgens impak en kies die drie dinge wat ek vandag moet doen, met die rede vir elkeen.',
          title: 'Beplan my dag'
        },
        'summarize-thread': {
          body: 'Som hierdie gesprek op: besluite wat geneem is, oop vrae, en wat volgende gebeur. Hou dit onder 150 woorde.',
          title: 'Som hierdie draad op'
        },
        'draft-reply': {
          body: "Stel 'n antwoord aan [message] in my eie stem op: kort, feitelik, geen vulsel nie. Noem die een ding wat ek nog van hulle nodig het.",
          title: "Stel 'n antwoord op"
        },
        checklist: {
          body: "Verander [goal] in 'n geordende kontrolelys met 'n verifikasiestap per item, sodat niks as voltooi gemerk kan word sonder bewyse nie.",
          title: "Verander dit in 'n kontrolelys"
        },
        'meeting-notes': {
          body: 'Verander hierdie notas in aksiepunte met eienaar en volgende stap, en lys dan wat nog onbeslis is.',
          title: 'Notas na aksies'
        },
        'resume-work': {
          body: 'Lees die huidige toestand van hierdie projek en vertel my presies waar ons gestop het, wat geverifieer is, en die enkele volgende stap.',
          title: 'Hervat waar ons gestop het'
        },
        'find-open-todos': {
          body: 'Soek hierdie projek vir TODO, FIXME en halfvoltooide koodpaaie, en rangskik hulle dan volgens risiko as dit alleen gelaat word.',
          title: 'Vind los ente'
        },
        'recap-session': {
          body: 'Vat die laaste sessie oor [topic] saam: wat op skyf verander het, wat net beweer is, en wat nog bewys nodig het.',
          title: 'Vat die laaste sessie saam'
        },
        'catch-up-changes': {
          body: 'Wys my wat in hierdie repo verander het sedert [date or commit] en skei gedragsveranderinge van refaktoriserings en formatering.',
          title: 'Bly op hoogte van veranderinge'
        },
        'restore-context': {
          body: 'Herbou my konteks vir [task] uit die repo en die notas: wat dit doen, hoe dit getoets word, en waar dit gewoonlik breek.',
          title: 'Herstel my konteks'
        },
        'code-review': {
          body: 'Hersien die huidige verandering vir regressies, weggevalle randgevalle en ontbrekende toetse. Rapporteer bevindinge volgens erns, met die lêer en reël.',
          title: 'Kode-hersiening'
        },
        'implementation-plan': {
          body: "Skryf 'n kort implementeringsplan voordat jy aan kode raak: lêers, volgorde van veranderinge, risiko's, en hoe elke stap geverifieer word.",
          title: 'Implementeringsplan'
        },
        'explain-this': {
          body: 'Verduidelik hoe dit werk en wys my na die sleutellêers: intreepunt, datavloei, en die nie-voor-die-hand-liggende deel.',
          title: 'Verduidelik hierdie kode'
        },
        'write-tests': {
          body: 'Skryf die toetse wat hierdie verandering kort, insluitend een wat voor die regstelling misluk. Voer hulle uit en wys die uitset.',
          title: 'Skryf die ontbrekende toetse'
        },
        'find-bug': {
          body: "Vind waarom [symptom] gebeur. Vorm een hipotese op 'n slag, bewys of weerlê dit met 'n meting, en verander eers daarna kode.",
          title: 'Vind die fout'
        },
        'tighten-diff': {
          body: 'Verklein hierdie verandering tot die kleinste diff wat die probleem oplos. Lys wat jy sou weglaat en hoekom.',
          title: 'Hou die diff klein'
        },
        'scaffold-feature': {
          body: 'Skep [feature] van begin tot einde: datamodel, intreepunt, toetse en dokumentasie. Noem elke lêer wat jy skep.',
          title: "Skep 'n kenmerk"
        },
        'write-readme': {
          body: "Skryf 'n README vir hierdie projek: wat dit doen, hoe om dit te hardloop, hoe om te verifieer dat dit werk, en die bekende beperkings.",
          title: 'Skryf die README'
        },
        'api-endpoint': {
          body: "Voeg 'n eindpunt vir [resource] by: roete, validering, foutgevalle en 'n toets per geval. Volg die bestaande patrone.",
          title: "Voeg 'n eindpunt by"
        },
        'ui-component': {
          body: 'Bou [component] met die bestaande primitiewe: toestande vir laai, leeg, fout en vol, plus sleutelbordtoegang.',
          title: "Bou 'n UI-komponent"
        },
        'sample-data': {
          body: 'Genereer realistiese voorbeelddata vir [entity]: 20 rye wat die randgevalle blootlê wat die UI moet oorleef.',
          title: 'Genereer voorbeelddata'
        },
        'rename-across': {
          body: 'Hernoem [old name] na [new name] waar dit ook gebruik word, insluitend toetse, dokumentasie en konfigurasie. Wys die lys voordat jy wysig.',
          title: 'Hernoem deur die hele kodebasis'
        },
        'extract-function': {
          body: "Onttrek [block] na 'n benoemde funksie met 'n toets. Hou gedrag identies en sê waarom die naam reg is.",
          title: "Onttrek 'n funksie"
        },
        'migrate-api': {
          body: "Migreer [call site] na [new API]. Lys elke gedragsverskil en dek elkeen met 'n toets.",
          title: 'Migreer na die nuwe API'
        },
        'update-deps': {
          body: 'Dateer [dependency] op na die nuutste versoenbare weergawe, voer die kontroles uit, en rapporteer wat gebreek het met die diff wat dit reggemaak het.',
          title: 'Dateer afhanklikhede op'
        },
        'format-pass': {
          body: "Voer die formateerder uit op [path] as 'n aparte commit sodat die volgende werklike verandering leesbaar is. Bewys dat die diff slegs formatering is.",
          title: 'Slegs-formatering-deurloop'
        },
        'tour-codebase': {
          body: "Gee my 'n leestoer van hierdie kodebasis: die vyf lêers wat die meeste daarvan verduidelik, in die regte volgorde, met een sin per een.",
          title: 'Toer die kodebasis'
        },
        'teach-concept': {
          body: 'Leer vir my [concept] begin vanaf wat ek reeds van [related thing] weet, met een uitgewerkte voorbeeld en een slaggie.',
          title: 'Leer vir my die konsep'
        },
        'trace-dataflow': {
          body: 'Volg [value] vanaf waar dit die stelsel binnekom tot waar dit gestoor en weergegee word. Noem elke sprong met lêer en funksie.',
          title: 'Volg die datavloei'
        },
        'quiz-me': {
          body: 'Vra vir my vyf vrae oor [topic] wat altyd moeiliker word, en verduidelik dan dié wat ek mis.',
          title: 'Vra vir my'
        },
        'reading-list': {
          body: "Gee my 'n kort leeslys oor [topic]: primêre bronne eerste, en vir elke bron wat dit beantwoord en wat dit nie beantwoord nie.",
          title: "Kurater 'n leeslys"
        },
        'profile-hotpath': {
          body: 'Profiel [path or function] en noem die top drie koste met syfers. Verander niks voordat die meting herhaal is nie.',
          title: 'Profiel die warm pad'
        },
        'reduce-tokens': {
          body: 'Halveer die tokenkoste van [prompt or request] sonder om die dele wat die antwoord verander te verloor. Wys die voor en na.',
          title: 'Verminder tokenkoste'
        },
        'cache-plan': {
          body: "Ontwerp die geheuekas vir [call]: sleutel, ongeldigmaking, verouderingsrisiko en die toets wat bewys dat 'n verouderde lees nie kan gebeur nie.",
          title: "Voeg 'n cache by"
        },
        'query-tuning': {
          body: 'Maak [query] vinniger en wys die plan voor en na. As die plan nie verander nie, sê so en stop.',
          title: 'Optimaliseer die navraag'
        },
        'bundle-size': {
          body: 'Verduidelik wat [bundle] met [size] laat groei en verwyder dit sonder om gedrag te verander. Bewys die grootteverskil.',
          title: 'Verklein die bondel'
        },
        'set-tone': {
          body: 'Antwoord vanaf nou in [tone, e.g. blunt and short]. Hou kode en commits in Engels.',
          title: 'Stel die toon vas'
        },
        'set-format': {
          body: 'Antwoord eers met die resultaat, dan hoogstens drie ondersteunende reëls. Geen inleiding, geen opsomming aan die einde.',
          title: 'Stel die antwoordformaat vas'
        },
        'define-boundaries': {
          body: 'Onthou hierdie reëls vir hierdie projek: altyd [do this], nooit [do that]. Pas dit toe sonder om weer te vra.',
          title: 'Definieer doen en nie doen nie'
        },
        'remember-context': {
          body: 'Bewaar dit as duursame konteks: [fact]. Gebruik dit in toekomstige sessies sonder om te vra.',
          title: 'Onthou hierdie konteks'
        },
        'explain-my-style': {
          body: 'Lees my laaste boodskappe en beskryf my werkstyl in vyf punte, en sê dan vir my wat jy moet verander om by my styl te pas.',
          title: 'Lees my styl'
        },
        'release-checklist': {
          body: 'Skryf die vrystellingslys vir [version]: wat is geverifieer, wat word verskep, wat word aangekondig, en die terugrol-trigger.',
          title: 'Vrystellingslys'
        },
        'migration-plan': {
          body: 'Skryf die migrasieplan vir [change]: volgorde van stappe, wat tweemaal veilig loop, en hoe om elke stadium te verifieer.',
          title: 'Migrasieplan'
        },
        'test-plan': {
          body: 'Skryf die toetsplan vir [feature]: die gevalle wat saak maak, een toets elk, en watter een jy eerste sou skryf.',
          title: 'Toetsplan'
        },
        'risk-register': {
          body: "Lys die risiko's van [plan] met waarskynlikheid, impak en die goedkoopste vroeë sein vir elk.",
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'Skryf die terugrolplan vir [change]: presiese stappe terug, watter data behou moet word, en hoe om te bewys dat die terugrol gewerk het.',
          title: 'Terugrolplan'
        },
        'debug-repro': {
          body: 'Bou die kleinste reproduksie van [bug] en wys dat dit faal. Geen regstelling voordat die repro betroubaar is nie.',
          title: "Bou 'n reproduksie"
        },
        'read-stacktrace': {
          body: 'Lees hierdie stapelspoor, noem die eerste raam wat aan ons behoort, en sê in watter toestand die kode op daardie punt was.',
          title: 'Lees die stapelspoor'
        },
        'flaky-test': {
          body: 'Vind uit hoekom [test] wisselvallig is: is dit tydsberekening, gedeelde toestand of die omgewing? Rapporteer die bewyse en regstel dan die oorsaak.',
          title: "Tem 'n wisselvallige toets"
        },
        'env-diff': {
          body: 'Vergelyk die omgewing waar [thing] werk met dié waar dit faal: weergawes, paaie, omgewingsveranderlikes, toestemmings.',
          title: 'Vergelyk omgewings'
        },
        'recover-state': {
          body: "Hierdie toestand is stukkend: [symptom]. Bepaal wat nog ongeskonde is, maak 'n rugsteun, en herstel dit dan met een verifieerbare stap op 'n slag.",
          title: "Herstel 'n stukkende toestand"
        }
      }
    }
  },
  statusStack: {
    agents: 'Agente',
    running: 'Loop',
    dismiss: 'Sluit',
    coding: {
      title: 'Werksboom',
      noBranch: 'Geen tak',
      detached: 'losgemaak',
      clean: 'Skoon',
      review: 'Hersien',
      close: 'Sluit',
      openChanges: 'Open wysigings',
      openFile: 'Open lêer',
      stage: 'Merk',
      unstage: 'Ontmerk',
      stageAll: 'Merk alles',
      viewAsTree: 'Bekyk as boom',
      viewAsList: 'Bekyk as lys',
      revert: 'Herstel',
      revertAll: 'Herstel alles',
      revertConfirm:
        'Gooi wysigings aan hierdie lêer weg en herstel dit na die vasgelegde toestand? Dit kan nie ongedaan gemaak word nie.',
      revertAllConfirm:
        'Gooi elke wysiging weg en herstel lêers na die vasgelegde toestand? Dit kan nie ongedaan gemaak word nie.',
      staged: 'Gemark',
      noChanges: 'Geen wysigings',
      notRepo: "Nie 'n git-bewaarplek nie",
      noDiff: 'Geen verskil om te wys nie',
      scopeUncommitted: 'Onvasgelê',
      scopeBranch: 'Tak',
      scopeLastTurn: 'Laaste beurt',
      generateCommitMessage: 'Genereer commit-boodskap',
      stopGenerating: 'Stop generering',
      createPr: 'Skep PR',
      ghMissing: "Installeer die GitHub CLI (gh) en teken in om PR's oop te maak",
      agentShip: "Vra OpenAmer om 'n PR oop te maak",
      agentShipPrompt:
        "Hersien die huidige veranderinge, commit dit met 'n duidelike conventional-commit-boodskap, push die tak en maak 'n pull request oop.",
      newBranch: 'Nuwe tak',
      commit: 'Vaslê',
      commitAndPush: 'Vaslê & Stoot',
      openPr: 'Maak PR oop',
      worktrees: 'Werksbome',
      commitPlaceholder: 'Boodskap (âŒ˜â†µ om te commit)',
      changed: count => `${count} gewysig`,
      ahead: count => `${count} voor`,
      behind: count => `${count} agter`,
      branchOffFrom: base => `Nuwe tak vanaf ${base}`,
      switchTo: branch => `Skakel oor na ${branch}`,
      switchFailed: branch => `Kon nie skakel na ${branch} nie`
    },
    stop: 'Staak',
    background: count => `${count} Agtergrond`,
    subagents: count => `${count} Subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Take ${done}/${total}`,
    exit: code => `verlaat ${code}`
  },
  updates: {
    stages: {
      idle: 'Maak gereed…',
      prepare: 'Maak gereed…',
      fetch: 'Laai af…',
      pull: 'Amper daar…',
      pydeps: 'Maak klaar…',
      update: 'Dateer OpenAmer op…',
      rebuild: 'Herbou die lessenaartoepassing…',
      restart: 'OpenAmer herbegin…',
      done: 'Opdatering voltooi',
      manual: 'Dateer op vanaf jou terminaal',
      guiSkew: 'Dateer die lessenaartoepassing op',
      error: 'Opdatering gepouseer'
    },
    checking: 'Soek opdaterings…',
    checkFailedTitle: 'Kon nie opdaterings nagaan nie',
    tryAgain: 'Probeer weer',
    notAvailableTitle: 'Opdatering nie beskikbaar nie',
    unsupportedMessage: 'Hierdie weergawe van OpenAmer kan nie homself van binne die toep opdateer nie.',
    connectionRetry: 'Kontroleer jou verbinding en probeer weer.',
    latestBody: 'Jy gebruik die nuutste weergawe.',
    latestBodyBackend: 'Die backend gebruik die nuutste weergawe.',
    allSetTitle: 'Alles is gereed',
    availableTitle: 'Nuwe opdatering beskikbaar',
    availableBody: '’n Nuwe weergawe van OpenAmer is gereed om te installeer.',
    availableTitleBackend: 'Backend-opdatering beskikbaar',
    availableBodyBackend: '’n Nuwer weergawe van die gekoppelde OpenAmer-backend is gereed om te installeer.',
    availableBodyNoChangelog:
      '’n Nuwer weergawe is gereed. Vrystellingsnotas is nie beskikbaar vir hierdie installasietipe nie.',
    updateNow: 'Dateer nou op',
    maybeLater: 'Miskien later',
    manualTitle: 'Dateer op vanaf jou terminaal',
    manualBody:
      'Jy het OpenAmer vanaf die opdragreël geïnstalleer, so opdaterings loop ook daar. Plak dit in jou terminaal:',
    manualPickedUp: 'OpenAmer sal die nuwe weergawe optel die volgende keer wat jy dit begin.',
    guiSkewTitle: 'Dateer die tafelbladprogram op',
    guiSkewBody:
      'Die backend is opgedateer, maar hierdie tafelbladprogram-pakket is nie verander nie. Dateer die OpenAmer-tafelbladprogram op of herinstalleer dit (jou AppImage / .deb / .rpm) om te pas.',
    copy: 'Kopieer',
    copied: 'Gekopieer',
    done: 'Klaar',
    applyingBody:
      'Die OpenAmer-opdateerder neem oor in sy eie venster en maak OpenAmer outomaties weer oop wanneer dit klaar is. Moet asseblief nie self OpenAmer weer oopmaak terwyl dit opdateer nie.',
    applyingBodyBackend:
      'Die afgeleë backend pas die opdatering toe en sal herbegin. OpenAmer verbind outomaties weer wanneer dit terug is.',
    applyingClose: 'Hierdie venster sal sluit terwyl die opdatering loop, dan maak OpenAmer vanself weer oop.',
    errorTitle: 'Opdatering het nie klaargemaak nie',
    errorBody: 'Geen kommer — niks het verlore gegaan nie. Jy kan nou weer probeer.',
    notNow: 'Nie nou nie',
    applyStatus: {
      preparing: 'Backend word opgedateer…',
      pulling: 'Backend dateer op…',
      restarting: 'Backend herbegin om die opdatering te laai…',
      notAvailable: 'Opdatering nie beskikbaar vir hierdie backend nie.',
      failed: 'Backend-opdatering het misluk.',
      noReturn:
        'Backend het nie weer aanlyn gekom nie. Die opdatering het dalk nie voltooi nie — kontroleer die backend-gasheer.'
    },
    appErrors: {
      updateLocked:
        "Opdatering gestaak: 'n ander OpenAmer-venster of 'n terminal wat openamer laat loop, hou hierdie installasie oop. Maak dit toe en probeer weer.",
      updateFailed:
        'Die opdatering het nie voltooi nie. Geen bekommernis — niks is verloor nie. Jy kan nou weer probeer.'
    },
    moreChanges: count => `+ ${count} meer verandering${count === 1 ? '' : 's'} ingesluit.`
  },
  install: {
    stageStates: {
      pending: 'Hangend',
      running: 'Installeer tans',
      succeeded: 'Klaar',
      skipped: 'Oorgeslaan',
      failed: 'Misluk'
    },
    oneTimeTitle: "OpenAmer benodig 'n eenmalige installasie",
    installCommand: 'Installasiebevel',
    copyCommand: 'Kopieer bevel',
    viewDocs: 'Bekyk installasiedokumente',
    installTo: 'Sal installeer na',
    retryAfterRun: 'Ek het dit uitgevoer -- probeer weer',
    setupChoiceTitle: 'Stel OpenAmer Desktop op',
    setupChoiceDesc:
      "Koppel hierdie app aan 'n OpenAmer-gateway wat jy reeds bedryf, of installeer OpenAmer plaaslik op hierdie rekenaar.",
    connectExistingTitle: 'Koppel aan bestaande OpenAmer',
    connectExistingShort: 'Koppel bestaande',
    connectExistingDesc:
      "Gebruik 'n afgeleë backend met 'n sessietoken of blaaier-aanmelding. Geen plaaslike installasie sal begin nie.",
    installLocalTitle: 'Installeer OpenAmer plaaslik',
    installLocalDesc: 'Laai OpenAmer af, skep sy Python-omgewing en laat die backend op hierdie rekenaar loop.',
    localStartUnavailable: 'Plaaslike installasie kon nie begin nie. Herbegin OpenAmer Desktop en probeer weer.',
    remoteSetupTitle: 'Koppel aan bestaande OpenAmer',
    remoteSetupDesc:
      "Voer jou gateway-URL in. OpenAmer Desktop sal bepaal of dit 'n token of blaaieraanmelding nodig het.",
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Gebruik die basis-URL van die OpenAmer-gateway, insluitend https:// wanneer dit op afstand is.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Bespeur gateway-verifikasie...',
    probeError: 'Kon nie daardie OpenAmer-gateway bereik nie.',
    identityProvider: 'jou identiteitsverskaffer',
    authTitle: 'Verifikasie',
    authSignedIn: 'Blaaieraanmelding voltooi.',
    connected: 'Gekoppel',
    signIn: 'Meld aan',
    enterUrlFirst: "Voer eers 'n gateway-URL in.",
    signInIncomplete: 'Die aanmeldvenster het gesluit voordat verifikasie voltooi is.',
    tokenTitle: 'Sessietoken',
    tokenDesc: 'Plak die sessietoken uit die .env-lêer van die afgeleë gateway.',
    pasteSessionToken: 'Plak sessietoken',
    incompleteSignInTest: 'Meld aan voordat jy hierdie OAuth-beheerde gateway toets.',
    incompleteTokenTest: "Voer 'n sessietoken in voordat jy hierdie poort toets.",
    testConnection: 'Toets verbinding',
    applyRemote: 'Pas toe en herverbind',
    backToSetup: 'Terug',
    failedTitle: 'Installasie het misluk',
    settingUpTitle: 'Stel OpenAmer Agent op',
    finishingTitle: 'Maak klaar',
    failedDesc:
      "Een van die installasiestappe het misluk. Op Windows kan dit gebeur as nog 'n OpenAmer CLI of lessenaar-instansie loop. Stop enige lopende OpenAmer-instansies en probeer dan weer. Kyk na die besonderhede hieronder of die lessenaarlog vir die volledige transkripsie.",
    activeDesc:
      "Dit is 'n eenmalige opstelling. Die OpenAmer-installeerder laai afhanklikhede af en konfigureer jou masjien. Volgende bekendstellings sal hierdie stap oorslaan.",
    fetchingManifest: 'Haal installeerder-manifes...',
    error: 'Fout',
    hideOutput: 'Versteek installeerder-uitset',
    showOutput: 'Wys installeerder-uitset',
    noOutput: 'Nog geen uitset nie.',
    cancelling: 'Kanselleer...',
    cancelInstall: 'Kanselleer installasie',
    transcriptSaved: 'Volledige transkripsie gestoor by',
    copiedOutput: 'Gekopieer!',
    copyOutput: 'Kopieer uitset',
    reloadRetry: 'Herlaai en probeer weer',
    unsupportedDesc: platform =>
      `Geoutomatiseerde eerste-bekendstellingsinstallasie is nog nie beskikbaar op ${platform} nie. Maak Terminal oop en voer die onderstaande opdrag uit, en herbegin dan hierdie toepassing. Daaropvolgende bekendstellings sal hierdie stap oorslaan.`,
    authNeedsOauth: provider => `Teken in met ${provider} voordat jy hierdie gateway toets.`,
    signInWith: provider => `Teken in met ${provider}`,
    testSucceeded: (baseUrl, version) => `Gekoppel aan ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} van ${total} stappe voltooi`,
    currentStage: stage => ` -- nou: ${stage}`,
    lines: count => `${count} reël${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Kom ons stel jou op met OpenAmer Agent',
    headerDesc: "Koppel 'n modelverskaffer om te begin gesels. Meeste opsies neem een klik.",
    preparingInstall: "OpenAmer voltooi die installasie. Dit neem gewoonlik minder as 'n minuut by die eerste lopie.",
    starting: 'Begin OpenAmer…',
    lookingUpProviders: 'Soek verskaffers...',
    collapse: 'Vou in',
    otherProviders: 'Ander verskaffers',
    haveApiKey: "Ek het 'n API-sleutel",
    chooseLater: "Ek kies later 'n verskaffer",
    recommended: 'Aanbeveel',
    connected: 'Gekoppel',
    featuredPitch: 'Een intekening, 300+ voorste modelle — die aanbevole manier om OpenAmer te gebruik',
    fireworksPitch: 'Direkte model-API — voorste modelle gehuisves deur Fireworks',
    openRouterPitch: "Een sleutel, honderde modelle — 'n soliede verstek",
    apiKeyOptions: {
      fireworks: {
        short: 'direkte model-API',
        description: 'Direkte toegang tot modelle wat deur Fireworks AI gehuisves word.'
      },
      openrouter: {
        short: 'een sleutel, baie modelle',
        description: "Huisves honderde modelle agter 'n enkele sleutel. Goeie verstek vir nuwe installasies."
      },
      openai: {
        short: 'GPT-klas modelle',
        description: 'Direkte toegang tot OpenAI-modelle.'
      },
      gemini: {
        short: 'Gemini-modelle',
        description: 'Direkte toegang tot Google Gemini-modelle.'
      },
      xai: {
        short: 'Grok-modelle',
        description: 'Direkte toegang tot xAI Grok-modelle.'
      },
      local: {
        short: 'self-gehost',
        description:
          "Wys OpenAmer na 'n plaaslike of self-gehoste OpenAI-versoenbare eindpunt (vLLM, llama.cpp, Ollama, ens)."
      }
    },
    backToSignIn: 'Terug na aanmelding',
    getKey: "Kry 'n sleutel",
    replaceCurrent: 'Vervang huidige waarde',
    pasteApiKey: 'Plak API-sleutel',
    localApiKeyPlaceholder: 'API-sleutel (opsioneel — net as jou eindpunt een vereis)',
    couldNotSave: 'Kon nie geloofsbrief stoor nie.',
    connecting: 'Verbind',
    update: 'Opdateer',
    flowSubtitles: {
      pkce: 'Maak jou blaaier oop om aan te meld, en gaan dan hier voort',
      device_code: "Maak 'n verifikasiebladsy in jou blaaier oop — OpenAmer verbind outomaties",
      external: 'Meld een keer in jou terminal aan, kom dan terug na die gesprek'
    },
    signInFailed: 'Aanmelding het misluk. Probeer weer.',
    pickDifferentProvider: "Kies 'n ander verskaffer",
    authorizeThere: 'Magtig OpenAmer daar.',
    copyAuthCode: 'Kopieer die magtigingskode en plak dit hieronder.',
    pasteAuthCode: 'Plak magtigingskode',
    reopenAuthPage: 'Heropen magtigingsblad',
    reopenSignInPage: 'Heropen aanmeldblad',
    waitingAuthorize: 'Wag vir jou magtiging...',
    signedIn: 'Ek het aangemeld',
    reopenVerification: 'Heropen verifikasieblad',
    copy: 'Kopieer',
    defaultModel: 'Standaardmodel',
    freeTier: 'Gratis vlak',
    free: 'Gratis',
    change: 'Verander',
    startingSignIn: provider => `Begin aanmelding vir ${provider}...`,
    verifyingCode: provider => `Verifieer jou kode met ${provider}...`,
    connectedProvider: provider => `${provider} gekoppel`,
    connectedPicking: provider => `${provider} gekoppel. Kies 'n verstekmodel...`,
    signInWith: provider => `Meld aan met ${provider}`,
    openedBrowser: provider => `Ons het ${provider} in jou blaaier oopgemaak.`,
    autoBrowser: provider =>
      `Ons het ${provider} in jou blaaier oopgemaak. Magtig OpenAmer daar en jy sal outomaties verbind word — niks om te kopieer of te plak nie.`,
    externalPending: provider =>
      `${provider} meld aan via sy eie CLI. Voer hierdie opdrag in 'n terminaal uit, kom dan terug en kies "Ek het aangemeld":`,
    deviceCodeOpened: provider => `Ons het ${provider} in jou blaaier oopgemaak. Voer hierdie kode daar in:`,
    pro: 'Professioneel',
    price: (input, output) => `${input} in / ${output} uit per Mtok`,
    startChatting: 'Begin',
    docs: provider => `${provider}-dokumentasie`
  },
  modelPicker: {
    title: 'Wissel model',
    current: 'huidige:',
    unknown: '(onbekend)',
    search: 'Filter verskaffers en modelle...',
    noModels: 'Geen modelle gevind nie.',
    addProvider: 'Voeg verskaffer by',
    loadFailed: 'Kon nie modelle laai nie',
    noAuthenticatedProviders: 'Geen geauthentiseerde verskaffers nie.',
    proNeedsSubscription: "Pro-modelle benodig 'n betaalde OpenAmer-intekening.",
    free: 'Gratis',
    freeTier: 'Gratis vlak',
    priceTitle: 'Inset / Uitset prys per miljoen tokens',
    pro: 'Professioneel',
    wasPrice: 'was'
  },
  modelVisibility: {
    title: 'Modelle',
    search: 'Soek modelle',
    noAuthenticatedProviders: 'Geen geauthentiseerde verskaffers nie.',
    addProvider: 'Voeg verskaffer by…'
  },
  shell: {
    windowControls: 'Vensterbeheer',
    paneControls: 'Paneelbeheer',
    appControls: 'Programbeheer',
    modelMenu: {
      search: 'Soek modelle',
      noModels: 'Geen modelle gevind nie',
      editModels: 'Wysig modelle…',
      refreshModels: 'Verfris modelle',
      fast: 'Vinnig'
    },
    modelOptions: {
      noOptions: 'Geen opsies vir hierdie model nie',
      options: 'Opsies',
      thinking: 'Dink',
      fast: 'Vinnig',
      effort: 'Inspanning',
      minimal: 'Minimaal',
      low: 'Laag',
      high: 'Hoog',
      xhigh: 'Ekstra hoog',
      max: 'Maks',
      updateFailed: 'Modelopsie-opdatering het misluk',
      fastFailed: 'Vinnige modus-opdatering het misluk',
      medium: 'Gemiddeld',
      ultra: 'Uitgebreid'
    },
    gatewayMenu: {
      connected: 'Gekoppel',
      connecting: 'Koppel tans',
      offline: 'Vanlyn',
      inferenceReady: 'Afleiding gereed',
      inferenceNotReady: 'Afleiding nie gereed nie',
      checkingInference: 'Inferensie word nagegaan',
      disconnected: 'Ontkoppel',
      openSystem: 'Open stelselpaneel',
      recentActivity: 'Onlangse aktiwiteit',
      viewAllLogs: 'Bekyk alle logs →',
      messagingPlatforms: 'Boodskapplatforms',
      gateway: 'Poort',
      connection: label => `Verbinding: ${label}`
    },
    approvalMode: {
      title: 'Goedkeuringsmodus',
      manual: 'Handmatig',
      manualDescription: 'Vra voor aksies wat goedkeuring vereis',
      smart: 'Slim',
      smartDescription: 'Beoordeel aksies outomaties en vra wanneer nodig',
      off: 'Af',
      offDescription: 'Voer uit sonder goedkeuringsvrae',
      ariaLabel: mode => `Goedkeuringsmodus: ${mode}`
    },
    statusbar: {
      unknown: 'onbekend',
      restart: 'herbegin',
      update: 'opdateer',
      updateInProgress: 'Opdatering aan die gang',
      closeCommandCenter: 'Sluit Bevelsentrum',
      openCommandCenter: 'Open Bevelsentrum',
      showTerminal: 'Wys terminaal',
      hideTerminal: 'Versteek terminaal',
      gateway: 'Poort',
      gatewayReady: 'gereed',
      gatewayNeedsSetup: 'benodig opstelling',
      gatewayChecking: 'kontroleer',
      gatewayConnecting: 'verbind',
      gatewayOffline: 'vanlyn',
      gatewayRestarting: 'herbegin…',
      gatewayTitle: 'OpenAmer-inferensiepoortstatus',
      agents: 'Agente',
      closeAgents: 'Sluit agente',
      openAgents: 'Open agente',
      openCron: 'Open cron-take',
      starmap: 'Geheuegrafiek',
      openStarmap: 'Open geheuegrafiek',
      turnRunning: 'Loop',
      currentTurnElapsed: 'Huidige beurt verstreke',
      contextUsage: 'Konteksgebruik',
      contextUsagePanel: {
        categories: {
          conversation: 'Gesprek',
          memory: 'Geheue',
          rules: 'Reëls',
          skills: 'Vaardighede',
          subagent_definitions: 'Subagent-definisies',
          system_prompt: 'Stelselprompt',
          tool_definitions: 'Gereedskapdefinisies',
          mcp: 'MCP'
        },
        empty: 'Nog geen konteksdata nie',
        loading: 'Laai uiteensetting…',
        title: 'Konteksgebruik',
        percentFull: percent => `${percent}% vol`,
        tokenSummary: (used, max) => `${used} / ${max} tekseenhede`
      },
      openContextUsage: 'Open konteksgebruik-uiteensetting',
      session: 'Sessie',
      runtimeSessionElapsed: 'Sessie-looptyd verstreke',
      modelNone: 'geen',
      noModel: 'geen model',
      switchModel: 'Wissel model',
      openModelPicker: 'Maak modelkieser oop',
      modelPinned: 'deur jou vasgespeld; nuwe gesprekke gebruik dit in plaas van die Instellings-verstek',
      webhooks: 'Webhake',
      openWebhooks: 'Maak webhake oop',
      yoloOn:
        'YOLO aan — keur gevaarlike opdragte outomaties goed. Klik om af te skakel. Shift+click wissel dit globaal.',
      yoloOff: 'YOLO af — klik om gevaarlike opdragte outomaties goed te keur. Shift+click wissel dit globaal.',
      commitsBehind: (count, branch) => `${count} vaslegging${count === 1 ? '' : 's'} agter ${branch}`,
      desktopVersion: version => `OpenAmer-werkskerm weergawe ${version}`,
      backendVersion: version => `Agterstelsel weergawe ${version}`,
      clientLabel: version => `Kliënt weergawe ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Afgeleë: ${host}`,
      connectionCloud: host => `Wolk: ${host}`,
      connectionCloudTooltip: host => `Gekoppel aan OpenAmer-wolk by ${host} · klik om te bestuur`,
      connectionSshTooltip: host => `Via SSH aan ${host} gekoppel · klik om te bestuur`,
      connectionRemoteTooltip: host => `Gekoppel aan afgeleë agterstelsel ${host} · klik om te bestuur`,
      backendLabel: version => `agterkant w${version}`,
      commit: sha => `vaslegging ${sha}`,
      branch: branch => `tak ${branch}`,
      subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} misluk`,
      running: count => `${count} loop`,
      cron: 'Taakskeduleerder',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Regter sybalk',
    panelsAria: 'Regter sybalk-panele',
    files: 'Lêerstelsel',
    terminal: 'Terminaal',
    noFolderSelected: 'Geen gids gekies nie',
    changeCwdTitle: 'Verander werkgids',
    remotePickerTitle: 'Kies afgeleë gids',
    remotePickerDescription: 'Blaai deur gidse op die gekoppelde backend.',
    remotePickerSelect: 'Kies gids',
    openFolder: 'Maak gids oop',
    refreshTree: 'Verfris boom',
    collapseAll: 'Vou alle gidse in',
    previewUnavailable: 'Voorskou nie beskikbaar nie',
    noProjectTitle: 'Geen projek nie',
    noProjectBody: "Maak 'n projek oop om sy lêers te blaai en veranderinge te hersien.",
    noProjectOpen: 'Geen projek oop nie',
    noDiffs: 'Geen verskille nie',
    unreadableTitle: 'Onleesbaar',
    emptyTitle: 'Leeg',
    emptyBody: 'Hierdie vouer is leeg.',
    treeErrorTitle: 'Boomfout',
    treeErrorBody: "Die lêerboom het 'n fout ondervind met die vertoon van hierdie vouer.",
    tryAgain: 'Probeer weer',
    loadingTree: 'Lêerboom laai',
    loadingFiles: 'Lêers laai',
    terminalHide: 'Versteek terminaal',
    terminalsAria: 'Terminale',
    terminalNew: 'Nuwe terminaal',
    terminalCloseOthers: 'Sluit ander',
    terminalCloseAll: 'Sluit alles',
    addToChat: 'Voeg by gesprek',
    folderTip: cwd => `${cwd} — klik om vouer te verander`,
    couldNotPreview: path => `Kon nie ${path} voorskou nie`,
    unreadableBody: error => `Kon nie hierdie vouer lees nie (${error}).`
  },
  preview: {
    tab: 'Voorskou',
    closeOthers: 'Sluit ander',
    closeToRight: 'Sluit na regs',
    closeAll: 'Sluit alles',
    closePane: 'Sluit voorskoupaneel',
    loading: 'Voorskou laai',
    unavailable: 'Voorskou nie beskikbaar nie',
    opening: 'Open tans...',
    hide: 'Verberg',
    openPreview: 'Open voorskou',
    openInBrowser: 'Open in blaaier',
    sourceLineTitle: 'Klik om te kies · shift-klik om uit te brei · sleep na opsteller',
    source: 'BRON',
    renderedPreview: 'VOORSKOU',
    diff: 'VERSKIL',
    unknownSize: 'onbekende grootte',
    binaryTitle: "Dit lyk soos 'n binêre lêer",
    largeTitle: 'Hierdie lêer is groot',
    previewAnyway: 'Voorskou tog',
    truncated: 'Wys eerste 512 KB.',
    noInlineTitle: 'Geen inlyn voorskou',
    edit: 'Wysig',
    editing: 'Wysig tans',
    unsavedChanges: 'Onbewaarde veranderinge',
    diskChangedTitle: 'Lêer het op skyf verander',
    diskChangedBody:
      'Hierdie lêer het verander sedert jy dit oopgemaak het. Oorskryf dit met jou weergawe, of verwerp jou wysigings en herlaai?',
    overwrite: 'Oorskryf',
    discardReload: 'Verwerp en herlaai',
    console: {
      deselect: 'Deselekteer inskrywing',
      select: 'Selekteer inskrywing',
      copyFailed: 'Kon nie konsoluitvoer kopieer nie',
      copyEntry: 'Kopieer hierdie inskrywing',
      sendEntry: 'Stuur hierdie inskrywing na klets',
      resize: 'Verander grootte van voorskoukonsol',
      title: 'Voorskoukonsol',
      sendToChat: 'Stuur na klets',
      copySelected: 'Kopieer geselekteerde na knipbord',
      copyAll: 'Kopieer alles na knipbord',
      copy: 'Kopieer',
      clear: 'Maak skoon',
      empty: 'Nog geen konsolboodskappe nie.',
      promptHeader: 'Voorskoukonsol:',
      sentTitle: 'Na klets gestuur',
      messages: count => `${count} konsoleboodskappe`,
      selected: count => `${count} gekies`,
      sentMessage: count => `${count} logboekinskrywing${count === 1 ? 'y' : 'ies'} by boodskapveld gevoeg`
    },
    web: {
      appFailedToBoot: 'Voorskou-app kon nie begin nie',
      serverNotFound: 'Bediener nie gevind nie',
      failedToLoad: 'Voorskou kon nie laai nie',
      tryAgain: 'Probeer weer',
      restarting: 'OpenAmer herbegin...',
      askRestart: 'Vra OpenAmer om die bediener te herbegin',
      restartingTitle: 'Herbegin voorskoubediener',
      restartingMessage: 'OpenAmer werk in die agtergrond. Kyk na die voorskoukonsol vir vordering.',
      restartFailed: 'Bediener-herbegin het misluk',
      hideConsole: 'Versteek voorskoukonsol',
      showConsole: 'Wys voorskoukonsol',
      hideDevTools: 'Versteek voorskou-DevTools',
      openDevTools: 'Open voorskou-DevTools',
      unknownError: 'onbekende fout',
      restartedTitle: 'Voorskoubediener herbegin',
      reloadingNow: 'Herlaai nou die voorskou.',
      restartFailedTitle: 'Voorskou-herbegin het misluk',
      restartFailedMessage: 'OpenAmer kon nie die bediener herbegin nie.',
      stillWorking:
        'OpenAmer werk nog, maar geen herbeginresultaat het nog gekom nie. Die bedieneropdrag loop moontlik in die voorgrond.',
      workspaceReloading: 'Werkruimte het verander, voorskou word herlaai',
      moduleMimeDescription:
        "Moduleskrifte word met die verkeerde MIME-tipe bedien. Dit beteken gewoonlik dat 'n statiese lêerbediener 'n Vite/React-app bedien in plaas van die projek se ontwikkelbediener.",
      unreachableDescription: 'Die voorskoubladsy kon nie bereik word nie.',
      fallbackTitle: 'Voorskou',
      lookingRestart: taskId => `OpenAmer soek 'n voorskoubediener om te herbegin (${taskId})`,
      startRestartFailed: message => `Kon nie die bedienerherbegin begin nie: ${message}`,
      finishedRestarting: message => `OpenAmer het die voorskoubediener klaar herbegin${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Bedienerherbegin het misluk: ${message}`,
      fileChanged: url => `Lêer het verander, herlaai voorskou: ${url}`,
      filesChanged: (count, url) => `${count} lêerveranderings, herlaai voorskou: ${url}`,
      watchFailed: message => `Kon nie voorskoulêer monitor nie: ${message}`,
      loadFailedConsole: (code, message) => `Laai het misluk${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Maak ${url} oop`
    },
    linkHint: 'âŒ˜/Ctrl-click vir voorskoupaneel',
    closeTab: label => `Sluit ${label}`,
    binaryBody: label => `Die voorskou van ${label} kan onleesbare teks wys.`,
    largeBody: (label, size) => `${label} is ${size}. OpenAmer sal slegs die eerste 512 KB wys.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan steeds as konteks aangeheg word.`,
    saveFailed: message => `Kon nie stoor nie: ${message}`
  },
  zones: {
    showHeader: 'Wys kopbalk',
    hideHeader: 'Verberg kopbalk',
    minimize: 'Minimeer',
    restore: 'Herstel',
    closeRunningTitle: 'Sluit lopende oortjie?',
    closeRunningBody:
      'Hierdie gesprek werk nog (of wag op jou insette). As jy die oortjie sluit, word dit verberg — die sessie behou sy vordering en kan vanaf die sybalk heropen word.',
    closeRunningConfirm: 'Sluit oortjie',
    closeOthers: 'Sluit ander',
    closeToRight: 'Sluit regs',
    closeAll: 'Sluit alles',
    newSessionTab: 'Nuwe sessie-oortjie',
    dirUp: 'op',
    dirDown: 'af',
    dirLeft: 'links',
    dirRight: 'regs',
    pluginDisabledBody: 'Heraktiveer dit in Instellings → Inproppe om die paneel terug te bring.',
    editTitle: 'Uitlegte',
    editHint: "Kies 'n uitleg, of sleep panele tussen sones. Regskliek op 'n sone om te verdeel.",
    reset: 'Stel terug',
    templates: 'Sjablone',
    custom: 'Pasgemaak',
    newGridLayout: 'Nuwe roosteruitleg',
    saveCurrentAs: 'Stoor huidige rangskikking as sjabloon',
    nameLayoutPlaceholder: 'Noem hierdie uitleg…',
    zoneEditorTitle: 'Sonebewerker',
    editorHintPre: 'klik om te verdeel ·',
    editorHintPost: 'draai die lyn om · sleep oor sones om saam te voeg · sleep gedeelde rande om grootte aan te pas',
    templateColumns: 'Kolomme',
    templateRows: 'Rye',
    templateGrid: 'Rooster',
    templatePriority: 'Prioriteit',
    saveApply: 'Stoor en pas toe',
    notExpressible: 'hierdie rangskikking haak ineen (windmeul) — nog nie as geneste splitsings uitdrukbaar nie',
    split: dir => `Verdeel ${dir}`,
    move: dir => `Skuif ${dir}`,
    pluginDisabled: pluginId => `Inprop "${pluginId}" gedeaktiveer`,
    missingPane: paneId => `Ontbrekende paneel: ${paneId}`,
    deletePreset: name => `Skrap ${name}`,
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Voeg ${count} sones saam`,
    customZoneName: count => `Pasgemaakte ${count}-sone`,
    layoutNamePlaceholder: fallback => `Uitlegnaam (${fallback})`,
    zoneCount: count => `${count} sones`
  },
  assistant: {
    thread: {
      loadingSession: 'Laai sessie',
      showEarlier: 'Wys vroeëre boodskappe',
      loadingResponse: "OpenAmer laai 'n antwoord",
      thinking: 'Dink',
      copy: 'Kopieer',
      refresh: 'Verfris',
      moreActions: 'Meer aksies',
      branchNewChat: 'Vertak in nuwe gesprek',
      dismissError: 'Verwerp fout',
      readAloudFailed: 'Hardop lees het misluk',
      preparingAudio: 'Berei klank voor...',
      stopReading: 'Stop lees',
      readAloud: 'Lees hardop',
      editMessage: 'Wysig boodskap',
      expandMessage: 'Vou boodskap uit',
      scrollToBottom: 'Rol na onder',
      restorePrevious: 'Herstel vorige kontrolepunt',
      restoreCheckpoint: 'Herstel kontrolepunt',
      restoreFromHere: 'Herstel kontrolepunt — voer weer uit vanaf hierdie prompt',
      restoreTitle: 'Herstel na hierdie kontrolepunt?',
      restoreBody:
        'Alles ná hierdie prompt word uit die gesprek verwyder, en die prompt word van hier af weer uitgevoer.',
      restoreConfirm: 'Herstel & voer weer uit',
      restoreNext: 'Herstel volgende kontrolepunt',
      goForward: 'Gaan vorentoe',
      sendEdited: 'Stuur gewysigde boodskap',
      attachingFile: 'Heg aan...',
      stop: 'Staak',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Vandag, ${time}`,
      yesterday: time => `Gister, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway is nie gekoppel nie',
      sendFailed: 'Kon nie goedkeuringsantwoord stuur nie',
      run: 'Voer uit',
      command: 'Opdrag',
      moreOptions: 'Meer goedkeuringsopsies',
      allowSession: 'Sta hierdie sessie toe',
      alwaysAllowMenu: 'Sta altyd toe…',
      jumpToApproval: 'Goedkeuring nodig',
      reject: 'Verwerp',
      alwaysTitle: 'Sta hierdie opdrag altyd toe?',
      alwaysAllow: 'Sta altyd toe',
      alwaysDescription: pattern =>
        `Dit voeg die patroon “${pattern}” by jou permanente toelaatlys (~/.openamer/config.yaml). OpenAmer sal nie weer vir sulke opdragte vra nie — in hierdie sessie of enige toekomstige sessie.`
    },
    clarify: {
      notReady: 'Ophelderingversoek is nog nie gereed nie',
      gatewayDisconnected: 'OpenAmer-gateway is nie gekoppel nie',
      sendFailed: 'Kon nie ophelderingsantwoord stuur nie',
      loadingQuestion: 'Laai vraag…',
      other: 'Ander (tik jou antwoord)',
      placeholder: 'Tik jou antwoord…',
      skip: 'Slaan oor',
      skipped: 'Oorgeslaan',
      continueLabel: 'Gaan voort',
      lateAnswerTip: "Stel hierdie antwoord as 'n opvolgberig op",
      lateAnswerHint: "Hierdie prompt wag nie meer nie. Kies 'n opsie om dit as 'n opvolgberig op te stel.",
      lateAnswer: (question, choice) => `Oor: "${question}" — my antwoord: ${choice}`
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kopieer kode',
      renderingImage: 'Beeld word weergegee',
      copyOutput: 'Kopieer uitset',
      copyCommand: 'Kopieer bevel',
      copyContent: 'Kopieer inhoud',
      copyUrl: 'Kopieer URL',
      copyResults: 'Kopieer resultate',
      copyQuery: 'Kopieer navraag',
      copyFile: 'Kopieer lêer',
      copyPath: 'Kopieer pad',
      outputAlt: 'Gereedskapuitset',
      rawResponse: 'Rou antwoord',
      copyActivity: 'Kopieer aktiwiteit',
      recoveredOne: 'Herstel ná 1 mislukte stap',
      failedOne: '1 stap misluk',
      statusRunning: 'Loop',
      statusError: 'Fout',
      statusRecovered: 'Herstel',
      statusDone: 'Klaar',
      actions: {
        read: 'Gelees',
        reading: 'Lees',
        opened: 'Oopgemaak',
        opening: 'Oopmaak',
        failedToOpen: 'Kon nie oopmaak nie',
        searched: 'Gesoek',
        searching: 'Soek',
        ran: 'Uitgevoer',
        running: 'Voer uit',
        ranCode: 'Kode uitgevoer',
        runningCode: 'Skrip'
      },
      prefixes: {
        browser: 'Blaaier',
        web: 'Web'
      },
      titles: {
        browser_click: {
          done: 'Op bladsyelement geklik',
          pending: 'Klik op bladsyelement',
          pendingAction: 'Klik'
        },
        browser_fill: {
          done: 'Vormveld ingevul',
          pending: 'Vul vormveld in',
          pendingAction: 'Invul'
        },
        browser_navigate: {
          done: 'Bladsy oopgemaak',
          pending: 'Bladsy oopmaak',
          pendingAction: 'Oopmaak'
        },
        browser_snapshot: {
          done: 'Bladsy-momentopname vasgelê',
          pending: 'Neem bladsy-momentopname',
          pendingAction: 'Vaslé'
        },
        browser_take_screenshot: {
          done: 'Skermskoot geneem',
          pending: 'Neem skermskoot',
          pendingAction: 'Vaslé'
        },
        browser_type: {
          done: 'Op bladsy getik',
          pending: 'Tik op bladsy',
          pendingAction: 'Tik'
        },
        clarify: {
          done: 'Vraag gevra',
          pending: "Vra 'n vraag",
          pendingAction: 'Vra'
        },
        cronjob: {
          done: 'Cron-taak',
          pending: 'Skeduleer cron-taak',
          pendingAction: 'Skeduleer'
        },
        edit_file: {
          done: 'Lêer geredigeer',
          pending: 'Redigeer lêer',
          pendingAction: 'Redigering'
        },
        execute_code: {
          done: 'Kode uitgevoer',
          pending: 'Skriptering',
          pendingAction: 'Skriptering'
        },
        image_generate: {
          done: 'Beeld gegenereer',
          pending: 'Genereer beeld',
          pendingAction: 'Genereer'
        },
        list_files: {
          done: 'Lêers gelys',
          pending: 'Lys lêers',
          pendingAction: 'Lys'
        },
        patch: {
          done: 'Lêer gepatch',
          pending: 'Patch lêer',
          pendingAction: 'Patch'
        },
        read_file: {
          done: 'Lêer gelees',
          pending: 'Lees lêer',
          pendingAction: 'Lees'
        },
        search_files: {
          done: 'Lêers deursoek',
          pending: 'Deursoek lêers',
          pendingAction: 'Soek'
        },
        session_search_recall: {
          done: 'Sessiegeskiedenis deursoek',
          pending: 'Deursoek sessiegeskiedenis',
          pendingAction: 'Soek'
        },
        terminal: {
          done: 'Opdrag uitgevoer',
          pending: 'Voer opdrag uit',
          pendingAction: 'Voer uit'
        },
        todo: {
          done: 'Take opgedateer',
          pending: 'Dateer take op',
          pendingAction: 'Dateer op'
        },
        vision_analyze: {
          done: 'Beeld ontleed',
          pending: 'Ontleed beeld',
          pendingAction: 'Ontleed'
        },
        web_extract: {
          done: 'Webblad gelees',
          pending: 'Lees webblad',
          pendingAction: 'Lees'
        },
        web_search: {
          done: 'Web deursoek',
          pending: 'Deursoek web',
          pendingAction: 'Soek'
        },
        write_file: {
          done: 'Lêer gewysig',
          pending: 'Wysig lêer',
          pendingAction: 'Redigering'
        }
      },
      recoveredMany: count => `Herstel ná ${count} mislukte stappe`,
      failedMany: count => `${count} stappe het misluk`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Voer ${prefix.toLowerCase()} ${action.toLowerCase()} uit`,
        runningTool: action => `Voer ${action.toLowerCase()} uit`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway is nie gekoppel nie',
    sudoSendFailed: 'Kon nie sudo-wagwoord stuur nie',
    secretSendFailed: 'Kon nie geheim stuur nie',
    sudoTitle: 'Administrateurwagwoord',
    sudoDesc:
      "OpenAmer benodig jou sudo-wagwoord om 'n bevoorregte opdrag uit te voer. Dit word slegs aan jou plaaslike agent gestuur.",
    sudoPlaceholder: 'sudo-wagwoord',
    secretTitle: 'Geheim vereis',
    secretDesc: "OpenAmer benodig 'n geloofsbrief om voort te gaan.",
    secretPlaceholder: 'geheimwaarde'
  },
  desktop: {
    audioReadFailed: 'Kon nie opgeneemde klank lees nie',
    sessionUnavailable: 'Sessie nie beskikbaar nie',
    createSessionFailed: "Kon nie 'n nuwe sessie skep nie",
    promptFailed: 'Prompt het misluk',
    providerCredentialRequired: "Voeg 'n verskaffergeloofsbrief by voordat jy jou eerste boodskap stuur.",
    emptySlashCommand: 'leë skuinsstreepopdrag',
    desktopCommands: 'Lessenaaropdragte',
    yoloArmed: 'YOLO gewapen vir hierdie gesprek',
    yoloOff: 'YOLO af',
    yoloToggleFailed: 'Kon nie YOLO wissel nie',
    unknownProfile: 'Onbekende profiel',
    setProfileFailed: 'Kon nie profiel stel nie',
    sttDisabled: 'Spraak-na-teks is in instellings afgeskakel.',
    stopFailed: 'Stop het misluk',
    regenerateFailed: 'Herregenerering het misluk',
    editFailed: 'Wysiging het misluk',
    resumeFailed: 'Hervat het misluk',
    resumeStrandedTitle: 'Kon nie hierdie sessie laai nie',
    resumeStrandedBody:
      'Die verbinding met hierdie sessie het misluk en outomatiese herprobe het opgegee. Kyk of die gateway loop en probeer dan weer.',
    resumeRetry: 'Probeer weer',
    nothingToBranch: 'Niks om te vertak nie',
    branchNeedsChat: "Begin of hervat 'n klets voordat jy vertak.",
    sessionBusy: 'Sessie besig',
    branchStopCurrent: 'Stop die huidige beurt voordat jy hierdie klets vertak.',
    branchNoText: 'Hierdie boodskap het geen teks om van te vertak nie.',
    branchFailed: 'Vertakking het misluk',
    deleteFailed: 'Verwydering het misluk',
    archived: 'Geargiveer',
    archiveFailed: 'Argivering het misluk',
    cwdChangeFailed: 'Werkgids verandering misluk',
    cwdStagedTitle: 'Werkgids voorberei',
    cwdStagedMessage: 'Herbegin die lessenaar-agterkant om cwd-veranderinge op hierdie aktiewe sessie toe te pas.',
    modelSwitchFailed: 'Modelwissel misluk',
    sessionExported: 'Sessie geëksporteer',
    sessionExportFailed: 'Kon nie sessie eksporteer nie',
    imageSaved: 'Beeld gestoor',
    downloadStarted: 'Aflaai begin',
    restartToUseSaveImage: 'Herbegin OpenAmer Desktop om Stoor Beeld te gebruik.',
    restartToSaveImages: 'Herbegin OpenAmer Desktop om beelde te stoor',
    imageDownloadFailed: 'Beeld-aflaai misluk',
    openImage: 'Maak beeld oop',
    downloadImage: 'Laai beeld af',
    savingImage: 'Stoor beeld',
    imagePreviewFailed: 'Beeldvoorskou misluk',
    imageAttach: 'Heg beeld aan',
    imageWriteFailed: 'Kon nie beeld na skyf skryf nie.',
    imageAttachFailed: 'Beeld aanheg misluk',
    attachImages: 'Heg beelde aan',
    clipboard: 'Knipbord',
    noClipboardImage: 'Geen beeld in knipbord gevind nie',
    clipboardPasteFailed: 'Plak uit knipbord het misluk',
    dropFiles: 'Los lêers',
    handoff: {
      pickPlatform: "Kies 'n bestemming",
      timedOut: 'Tyd het uitgeloop terwyl op die gateway gewag is. Is `openamer gateway` aan die gang?',
      success: platform => `Oorgedra aan ${platform}. Hervat enige tyd hier.`,
      systemNote: platform => `↻ Oorgedra aan ${platform} — hervat enige tyd hier.`,
      failed: error => `Oordrag het misluk: ${error}`
    },
    skillCommandsAvailable: count => `${count} vaardigheidsopdragte beskikbaar.`,
    warningLine: message => `waarskuwing: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} vir hierdie sessie`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profiel: ${current}. Gebruik /profile <naam> of die "Nuwe sessie"-kieser om 'n klets in 'n ander profiel te begin.`,
    noProfileNamed: (target, available) => `Geen profiel genaamd "${target}" nie. Beskikbaar: ${available}`,
    newChatsProfile: name => `Nuwe kletse sal profiel ${name} gebruik.`,
    branchTitle: n => `Konsep: Tak #${n}`
  },
  errors: {
    genericFailure: 'Iets het verkeerd geloop',
    boundaryTitle: 'Iets het in die koppelvlak gebreek',
    boundaryDesc: "Die aansig het 'n onverwagte fout getref. Jou gesprekke en instellings is veilig.",
    reloadWindow: 'Herlaai venster',
    openLogs: 'Maak logs oop'
  },
  ui: {
    search: {
      clear: 'Vee soektog uit'
    },
    pagination: {
      label: 'paginering',
      previous: 'Vorige',
      previousAria: 'Gaan na vorige bladsy',
      next: 'Volgende',
      nextAria: 'Gaan na volgende bladsy'
    },
    sidebar: {
      title: 'Sykbalk',
      description: 'Wys die mobiele sybalk.',
      toggle: 'Wissel sybalk'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Sagteware-uithandeling aktief — afstandvertoning opgemerk (${reason}). GPU-versnelling is gedeaktiveer om flikkering te voorkom.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent is gereed.',
          'Wat bou ons vandag?',
          'Begin enige plek.',
          'Jou werkruimte, een opdrag weg.',
          'Gereed wanneer jy is.'
        ],
        bodies: [
          "Stel 'n vraag, plak 'n fout, of wys my na 'n repo. Ek kan kode lees, gereedskap hardloop, en jou help om te verskeep.",
          'Beskryf die taak in jou eie woorde. Ek sal die regte gereedskap kies, my plan verduidelik, en inboek voor riskante stappe.',
          "Laai 'n lêerpad, 'n traceback, of 'n ruwe idee neer. Ek sal ondersoek instel, volgende stappe voorstel, en dinge omkeerbaar hou.",
          "Soek die repo, redigeer lêers, hardloop toetse, maak PR's oop. Vertel my die doel en ek hanteer die meganiese dele.",
          "Tik 'n taak, vraag, of fragmente. Ek onthou die sessie, haal my bronne aan, en stop om te vra wanneer ek onseker is."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ waaraan hack ons?',
          '*rek* gereed om te kodeer, nya',
          'mrrp! nuwe sessie oop',
          'stert op, kloue ingetrek',
          'nyaaa~ openamer rapporteer'
        ],
        bodies: [
          "plak 'n lêer, krap by 'n fout, of gooi vir my 'n repo. ek sal op mislukte toetse spring en skoon diffs loslaat, nyan~",
          'beskryf die taak. ek sal patch, toets, en oor jou PR spin. versigtig - ek byt ongebruikte imports!',
          "gee my 'n doel en ek sal dit deur die kodebasis jaag. lees, redigeer, hardloop - alles met 'n wikkelende stert.",
          "plak 'n fout of 'n plan. ek debug soos ek jag: stil, grondig, met die af-en-toe zoomie.",
          "sê die woord en ek sal jou lêers lees, jou toetse hardloop, en in jou branch opkrul met 'n netjiese commit."
        ]
      },
      concise: {
        headlines: ['Gereed.', 'Wag vir insette', 'Gaan.', 'Staan gereed', 'Jou beurt'],
        bodies: [
          'Beskryf die taak. Ek sal dit doen.',
          "Plak kode, foute, of 'n doel. Kort antwoorde, vinnige redigering.",
          'Vra. Ek sal lêers lees, toetse hardloop, patches verskeep. Geen oortollige teks nie.',
          'Een lyn is genoeg. Ek sal slegs uitbrei wanneer dit saak maak.',
          'Opdrag, vraag, of lêerpad. Ek hanteer die res.'
        ]
      },
      creative: {
        headlines: [
          "'n Leë repo, 'n wagkende kursor",
          'Vars kanvas, warm kompiler',
          'Kom ons maak iets',
          'Nuwe lêer, nuwe moontlikhede',
          'Die musa is gepatch'
        ],
        bodies: [
          "Wat gaan ons bou? Plak 'n idee, 'n half-stukkende funksie, of 'n droom. Ek sal dit in vorm skets.",
          "Gee my 'n vonk - 'n kenmerk, 'n refactor, 'n wilde prototipe - en ek sal dit in kode verander wat jy kan hardloop.",
          "Beskryf die ding wat nog nie bestaan nie. Ek sal toetse, lêers, en API's in 'n werkende konsep trek.",
          "Bring 'n bedoeling, nie 'n spesifikasie nie. Ons kan vinnig prototipeer, later verfyn en die wêreld in die kantlyne herskryf.",
          "Vertel my wat jy najaag. Ek sal voorbeelde hervermeng, snitte aanpas en 'n netjiese commit agterlaat."
        ]
      },
      helpful: {
        headlines: [
          'Gereed wanneer jy is',
          'Hoe kan ek vandag help?',
          'Kom ons begin',
          'Vertel my wat jy nodig het',
          'Hallo, OpenAmer hier'
        ],
        bodies: [
          "Vra my om 'n repo te open, toetse te loop, 'n fout reg te maak of 'n PR op te stel. Ek sal die stappe saam met jou deurloop.",
          "Wys my na 'n lêer, plak 'n fout of beskryf wat jy aan die gang bou. Ek vat dit vanaf daar.",
          'Probeer: hou my diff dop, loop die toetsuite of verduidelik hierdie funksie. Vra enigiets oor jou kode.',
          "Ek kan lêers redigeer, kommando's uitvoer, die web deursoek en jou deur lastige bugs lei. Beskryf net die taak.",
          "Deel 'n repo-pad of 'n vraag om te begin. Ek hou my antwoorde duidelik en skakel terug na die lêers wat ek aanraak."
        ]
      },
      hype: {
        headlines: [
          "LET'S GOOOO! GEREED OM AF TE LEWER!",
          'OPENAMER AANLYN. LFG.',
          "Nuwe sessie, oneindige W's",
          'ABSOLUUT OP DREE',
          'Gereed. So gereed. Te gereed.'
        ],
        bodies: [
          'Plak daardie bug, daardie repo of daardie wilde funksie-idee – EK IS HEELTEMAL BETROKKE. Skoon diffs. Groen toetse. NOU.',
          "Gooi jou taak neer en kyk hoe ek kook. Lêers gelees, toetse uitgevoer, PR's oopgemaak – ons gaan vandag NIE verloor nie, vriend.",
          'Bring die lastigste bug wat jy het. Ek sal lees, regmaak, toets en commit soosof my lewe daarvan afhang. KOM ONS GO.',
          "Beskryf die taak. Ek sal deur lêers swoep, flinke toetse verpletter en 'n commit laat wat WERKLIK SLAP. Op op op.",
          "'n Subtiele tikfout of 'n grootskaalse herstruktuurering – dit maak nie saak nie. Ek lewer vandag skoon kode af. Noem die taak en laat ons WERK."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! gereed om te help! (^_^)',
          'openamer-chan is hier! <3',
          'kom ons kodeer saam!! :3',
          'wagtend op jou wens~',
          'gereed en gelukkig! (>.<)'
        ],
        bodies: [
          "plak 'n fout of 'n lêerpad en ek sal dit heeltemal saglik verhelp. toets, verskille, PR's - alles met ekstra sorg! *glans*",
          'vertel my wat jy maak! ek hou van refaktorings, klein hulpverskille en groot skrikwekkende repos albei (>w<)',
          "laat 'n fout, 'n doelwit, of 'n heel hele gids los. ek maak dit op met baie liefde en 'n skoon ooreenstemmingsboodskap!",
          'een taak per keer, netjies gedoen! ek kan toets, lêerreparasies uitvoer en jou repo weer warm laat voel <3',
          "sê hallo of plak 'n stapspoor! geen taak te klein, geen repo te verward. ons gaan dit saam ontknoop!"
        ]
      },
      noir: {
        headlines: [
          "Nog 'n repo, nog 'n reënagtige nag",
          'Die cursor knip. So doen ek ook.',
          'OpenAmer. Kode-onderforsker.',
          'Stille nag, open prompt',
          'Geen geval te klein'
        ],
        bodies: [
          "Vertel my wat gebreek is. Ek lees die lêers, stof vir spore, en laat 'n diff op die tafel by die môre.",
          "Jy het 'n fout. Ek het geduld en 'n terminal. Noem die geval en ek sal dit tot dit praat werk.",
          'Plak die stapspoor, die verdagte lêer, die alibi. Ek lees tussen die reëls en keer terug met die waarheid.',
          "Elke fout laat 'n spoor. Gee my die repo en 'n leidraad - Ek sal dit volg, herstel en die lêer sluit.",
          "'n Typfout, 'n segfault, 'n heel hele roetige argitektuur - gee my die sleutels. Ek bring skoon toets terug."
        ]
      },
      philosopher: {
        headlines: [
          'Om te kodeer is om te ondersoek. Vra.',
          "'n Knipperende wyser, 'n oop verstand",
          "Begin met 'n enkele vraag",
          'Oorweeg die kode, praat dan',
          'Die onondersoekte repo is nie die moeite werd om te laat loop nie'
        ],
        bodies: [
          'Watter probleem lê voor jou? Beskryf dit, en ons sal die vorm, die oorsaak en die oplossing daarvan ondersoek.',
          "Elke bug is 'n vraag in vermomming. Deel joune; ek sal lees, redeneer en met 'n antwoord terugkeer - en 'n patch.",
          'Wat wil jy bou, of verstaan? Ek sal vanuit eerste beginsels redeneer, wysig en met toetse verifieer.',
          'Beskryf die doel wat jy soek. Ek agtervolg dit deur lêers, toetse en dokumentasie, en rapporteer wat ek op die pad gevind het.',
          "Deel 'n pad, 'n legkaart of 'n beginsel. Ek sal die logika naspeur, 'n verandering voorstel en elke wysiging regverdig."
        ]
      },
      pirate: {
        headlines: [
          'Ahoi! Gereed om deur die repo te seil',
          'OpenAmer aan die stuur, arrr',
          'Wat is die taak, kaptein?',
          'Ankers gelig, sleutelbord gereed',
          'Jo-ho! Wag op bevele'
        ],
        bodies: [
          "Noem jou prooi - 'n bug, 'n funksie, 'n vervloekte toets - en ek sal dit opspoor, maat. Diffs vir buit.",
          "Wys my die kaarte (die kode) en ek sal die romp lap, die kanonne (toetse) afvuur en 'n skoon PR hys.",
          "Plak 'n fout of 'n plan, jou skurwe hond. Ek sal deur die stack trace navigeer en skat terugbring: groen toetse.",
          "Vertel my waar X die plek merk. Ek lees, wysig en commit met die dissipline van 'n ordentlike bemanning, arrr.",
          "Gooi vir my 'n bug, 'n repo-pad of 'n wilde idee. Ek sal die dokumentasie plunder en met werkende kode terugkeer."
        ]
      },
      shakespeare: {
        headlines: [
          'Bid, watter taak bring u mee?',
          'Luister! OpenAmer staan gereed',
          'Watter tyding uit u bewaarplek?',
          'Die verhoog is gereed, die wyser knip',
          'Spreek, en ek sal optree'
        ],
        bodies: [
          "Noem u fout, u lêer, u vermoeide toets, en ek sal dit herstel met 'n geleerde se hand en 'n eerlike diff.",
          "Noem die kode wat u kwel. Ek sal lees, hersien en 'n patch heel billik en skoon lewer.",
          'Bied u stack trace of u droom aan. Ek sal lêers deurkruis, toetse loop en in die eenvoudigste vers rapporteer.',
          'Beskryf u doel, goeie heer of dame. U takke sal gesnoei word, u foute uit die ryk verdryf.',
          'Een reël van bedoeling is genoeg. Ek lees, ek wysig, ek commit - en laat u geskiedenis ongeskonde.'
        ]
      },
      surfer: {
        headlines: [
          "Yo bra, wat's die taak?",
          'Golwe lyk skoon, gereed om te kodeer',
          'Hang tien by die prompt',
          'Opgewonde om te help, bra',
          'Die gety is hoog, die wyser knip'
        ],
        bodies: [
          "Gooi 'n lêer, 'n fout, 'n rowwe stack trace - ek ry dit uit. Skoon diffs, groen toetse, geen wipeouts.",
          'Plak jou repo-pad of die fout wat jou afkry. Ons peddel in, maak dit reg, peddel uit. Maklik.',
          'Vertel my die vibe: funksie, herfaktorering, kitsregstelling. Ek sal toetse loop, die patch stuur en dit ontspanne hou, bra.',
          'Groot fout? Klein tikfout? Hele herskrywing? Wys net. Ek hanteer die kode; jy chill met die gawe commits.',
          "Noem die taak en ons is weg. Ek lees, wysig, toets en laat 'n commit agter wat gladder is as 'n dagbreekpatrollie."
        ]
      },
      teacher: {
        headlines: [
          'Die klas is aan die gang',
          'Wat sal ons vandag leer?',
          'Gereed om jou daardeur te lei',
          "Bring vir my 'n vraag",
          'Kom ons begin met die basiese beginsels'
        ],
        bodies: [
          "Vra my oor enige lêer, konsep of fout. Ek sal die hoekom verduidelik, nie net die regstelling nie, en 'n uitgewerkte voorbeeld wys.",
          "Plak kode om na te gaan, 'n fout om te ontfout, of 'n konsep om te ontleed. Ek sal jou stap vir stap lei.",
          'Deel die probleem. Ek sal dit in dele opbreek, elkeen verduidelik, en jou in staat laat om die volgende een alleen op te los.',
          "Ons sal die kode saam lees, die grondoorsaak vind en 'n denkmodel bou wat jy volgende keer weer kan gebruik.",
          'Noem die onderwerp of plak die kodefragment. Verwag verduidelikings, diagramme in prosa en oefenopdragte.'
        ]
      },
      technical: {
        headlines: [
          'Shell gemonteer. Wag op invoer.',
          'Agent-lus ledig',
          'Gereed vir versending',
          'Stdin is oop',
          'Gereedskap geïnisialiseer'
        ],
        bodies: [
          'Verskaf repopad, falende toets of stapelspoor. Gereedskap: fs, git, exec, search, patch, http.',
          "Stuur 'n opdrag om gereedskapoproepe te aktiveer. Ondersteun wysigings aan verskeie lêers, toetsuitvoerings, git-bewerkings en webophalings.",
          'Voer taak in. Ek sal beplan, gereedskap oproep en uitset verifieer. Logs stroom inlyn; diffe word voor toepassing teruggegee.',
          'Aanvaar natuurlike taal of gestruktureerde opdragte. Tipiese vloei: lees -> beplan -> wysig -> toets -> rapporteer.',
          'lêerstelsel, terminaal, git, blaaier, soek. Beskryf die verandering; ek gee diffe en toetsuitset terug.'
        ]
      },
      uwu: {
        headlines: [
          'uwu gereed om te help!',
          'openamer-san wag teen',
          '*kleine klaviergeluide*',
          'kom, laat ons dinge saam regmaak!',
          'wag vir jou opdrag!'
        ],
        bodies: [
          "plak 'n foutiewe lêer of 'n ruwe idee~ ek sal lees, regmaak en toets, met klein pootafdrukke op die diff owo",
          'vertel my die taak, hoe klein ook al~ ek belowe skoon commits en sagte refaktoringe, nuwe~',
          "drop jou foutbood hier! ek sal die oorsaak vind, dit regmaak en 'n gelukkige toetssuite agter my opbou owo",
          "gee my 'n repo-pad of 'n fout en ek neem daarvan af uwu. gryp slegte kode aan, wees vriendelik~",
          "ek kan toetse laat loop, lêers wysig en vriendelike PR's oopmaak. sê net die woord, vriend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Wat gaan ons vandag aan werk?',
        'Wat gaan in jou gedag af?',
        'Waar moet OpenAmer kyk?',
        'Waar moet ons begin?',
        'Wat het aandag nodig?'
      ],
      bodies: [
        "Stuur 'n fout, tak, plan of ruwe idee. Ek sal die repo ondersoek en dit in die volgende konkrete stap omskakel.",
        'Bring die kode, vraag of deel waar jy vasgeloop het. Ek sal die konteks lees voordat ek veranderinge maak.',
        'Stuur die taak, failende pad of halfgevormde plan. Ek sal help om dit in aksie om te skakel.',
        'Bring die probleem, doel of lêer. Ek sal eers ondersoek en die volgende stap konkreet hou.',
        "Stuur die konteks wat jy het. Ek sal help om dit in 'n plan of 'n oplossing te orden."
      ]
    },
    personaMode: {
      headlines: [
        '${label} modus is aan. Waaraan moet ons werk?',
        'Wat moet ${label} OpenAmer sien?',
        '${label} modus is gereed.',
        'Wat moet ${label} OpenAmer aanpak?',
        'Waar moet ons begin?'
      ],
      bodies: [
        'Stuur die taak, lêer of rowwe idee. Ek sal jou ingestelde stem gebruik en die werk in hierdie repo gegrond hou.',
        'Bring die konteks of die deel waar dit vasgehaak het. Ek sal by jou gekonfigureerde persoonlikheid aanpas.',
        'Stuur die probleem, lêer of idee. Ek sal die persoonlikheid volg wat jy gekonfigureer het.',
        'Los die taak hier. Ek sal die werk in die repo gegrond hou.',
        'Gee my die konteks en ek sal in ${label} modus antwoord.'
      ]
    }
  },
  menu: {
    file: 'Lêer',
    view: 'Beeld',
    agent: 'Agent',
    help: 'Hulp',
    newSession: 'Nuwe sessie',
    settings: 'Instellings',
    sidebar: 'Sybalk',
    fileBrowser: 'Lêerblaaier',
    layoutEditor: 'Uitlegredigeerder',
    skills: 'Vaardighede',
    cron: 'Geskeduleerde take',
    profiles: 'Profiele',
    agents: 'Agente',
    artifacts: 'Artefakte',
    keybinds: 'Sleutelbordkortpaaie',
    about: 'Oor OpenAmer',
    search: 'Soek',
    language: 'Taal',
    theme: 'Tema',
    themeLight: 'Lig',
    themeDark: 'Donker',
    themeSystem: 'Stelsel'
  }
})
