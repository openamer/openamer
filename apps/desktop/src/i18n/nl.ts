import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/nl'

// nl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nl = defineLocale({
  common: {
    apply: 'Toepassen',
    back: 'Terug',
    save: 'Opslaan',
    saving: 'Opslaan…',
    cancel: 'Annuleren',
    change: 'Wijzigen',
    choose: 'Kiezen',
    clear: 'Wissen',
    close: 'Sluiten',
    collapse: 'Inklappen',
    confirm: 'Bevestigen',
    connect: 'Verbinden',
    connecting: 'Verbinden',
    continue: 'Doorgaan',
    copied: 'Gekopieerd',
    copy: 'Kopiëren',
    copyFailed: 'Kopiëren mislukt',
    delete: 'Verwijderen',
    docs: 'Documentatie',
    done: 'Klaar',
    error: 'Fout',
    expand: 'Uitklappen',
    failed: 'Mislukt',
    formatJson: 'JSON opmaken',
    free: 'Gratis',
    loading: 'Laden…',
    notSet: 'Niet ingesteld',
    refresh: 'Vernieuwen',
    remove: 'Verwijderen',
    replace: 'Vervangen',
    retry: 'Opnieuw proberen',
    run: 'Uitvoeren',
    send: 'Verzenden',
    set: 'Instellen',
    skip: 'Overslaan',
    update: 'Bijwerken',
    tryHint: term => `Probeer “${term}”`,
    on: 'Aan',
    off: 'Uit'
  },
  fileMenu: {
    revealFinder: 'Toon in Finder',
    revealExplorer: 'Toon in Verkenner',
    revealFileManager: 'Open bijbehorende map',
    revealInSidebar: 'Toon in bestandsboom',
    copyPath: 'Kopieer pad',
    copyRelativePath: 'Kopieer relatief pad',
    rename: 'Hernoemen…',
    delete: 'Verwijderen',
    renameTitle: 'Hernoemen',
    renameLabel: 'Nieuwe naam',
    deleteTitle: name => `${name} verwijderen?`,
    deleteBody: 'Het wordt verplaatst naar de Prullenbak — je kunt het daar herstellen.',
    pathCopied: 'Pad gekopieerd'
  },
  boot: {
    ready: 'OpenAmer Desktop is klaar',
    desktopBootFailedWithMessage: message => `Opstarten van desktop mislukt: ${message}`,
    steps: {
      connectingGateway: 'Verbinden met desktop-gateway',
      loadingSettings: 'OpenAmer-instellingen laden',
      loadingSessions: 'Recente sessies laden',
      startingDesktopConnection: 'Desktopverbinding starten',
      startingOpenAmerDesktop: 'OpenAmer Desktop starten…'
    },
    errors: {
      backgroundExited: 'Het OpenAmer-achtergrondproces is beëindigd.',
      backgroundExitedDuringStartup: 'Het OpenAmer-achtergrondproces is beëindigd tijdens het opstarten.',
      backendStopped: 'Backend gestopt',
      desktopBootFailed: 'Opstarten van desktop mislukt',
      gatewayConnectionLost: 'Verbinding met gateway verloren',
      gatewaySignInRequired: 'Aanmelden bij gateway vereist',
      ipcBridgeUnavailable: 'De desktop-IPC-brug is niet beschikbaar.'
    },
    failure: {
      title: 'OpenAmer kon niet starten',
      description:
        'De achtergrondgateway is niet opgestart. Probeer een van de herstelstappen hieronder. Niets hier verwijdert je chats of instellingen.',
      remoteTitle: 'Aanmelden bij externe gateway vereist',
      remoteDescription:
        'Je sessie bij de externe gateway is verlopen. Meld opnieuw aan om te herverbinden. Niets hier verwijdert je chats of instellingen.',
      retry: 'Opnieuw proberen',
      repairInstall: 'Installatie herstellen',
      useLocalGateway: 'Lokale gateway gebruiken',
      gatewaySettings: 'Gateway-instellingen',
      back: 'Terug',
      openLogs: 'Logboeken openen',
      repairHint:
        'Herstellen draait het installatieprogramma opnieuw en kan op een nieuwe machine enkele minuten duren.',
      remoteSignInHint: signInLabel =>
        `Meldt de opgeslagen externe browsersessie af en opent daarna ${signInLabel}. Gebruik "Lokale gateway gebruiken" om terug te schakelen naar de meegeleverde backend.`,
      signOutAndSignIn: 'Afmelden & aanmelden',
      remoteFailureHint:
        'Controleer de URL en aanmelding in de gateway-instellingen, of schakel over naar de lokale gateway.',
      hideRecentLogs: 'Recente logboeken verbergen',
      showRecentLogs: 'Recente logboeken tonen',
      signedInTitle: 'Aangemeld',
      signedInMessage: 'Opnieuw verbinden met externe gateway…',
      signInIncompleteTitle: 'Aanmelden onvolledig',
      signInIncompleteMessage: 'Het aanmeldvenster sloot voordat de verificatie voltooid was.',
      signInFailed: 'Aanmelden mislukt',
      signInToRemoteGateway: 'Aanmelden bij externe gateway',
      signInWithProvider: provider => `Aanmelden met ${provider}`,
      identityProvider: 'je identiteitsprovider'
    }
  },
  notifications: {
    region: 'Meldingen',
    hide: 'Verbergen',
    show: 'Tonen',
    more: count => `${count} meer ${count === 1 ? 'melding' : 'meldingen'}`,
    clearAll: 'Alles wissen',
    dismiss: 'Melding sluiten',
    details: 'Details',
    copyDetail: 'Details kopiëren',
    copyDetailFailed: 'Kon details van melding niet kopiëren',
    backendOutOfDateTitle: 'Backend verouderd',
    backendOutOfDateMessage:
      'Je OpenAmer-backend is ouder dan deze desktopbuild en werkt mogelijk niet correct. Werk bij om ze gelijk te trekken.',
    installMethodUnsupportedTitle: 'Niet-ondersteunde installatiemethode',
    updateOpenAmer: 'OpenAmer bijwerken',
    updateReadyTitle: 'Update gereed',
    updateReadyMessage: count => `${count} nieuwe ${count === 1 ? 'wijziging' : 'wijzigingen'} beschikbaar.`,
    seeWhatsNew: 'Bekijk wat er nieuw is',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vereist ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs wees de API-sleutel af (401).',
      gatewayAuthFailed: 'Gateway-verificatie mislukt — controleer je API_SERVER_KEY.',
      methodNotAllowed:
        'De desktop-backend wees dat verzoek af (405 Method Not Allowed). Probeer OpenAmer Desktop opnieuw te starten.',
      microphonePermission: 'Toestemming voor de microfoon is geweigerd.',
      openaiRejectedApiKey: 'OpenAI wees de API-sleutel af.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI wees de API-sleutel af (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS vereist VOICE_TOOLS_OPENAI_KEY of OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configureer spraak-naar-tekst om de spraakmodus te gebruiken.',
      couldNotStartSession: 'Kon spraaksessie niet starten',
      microphoneAccessDenied: 'Toegang tot microfoon geweigerd.',
      microphoneConstraintsUnsupported: 'Microfoonbeperkingen worden op dit apparaat niet ondersteund.',
      microphoneFailed: 'Microfoon mislukt',
      microphoneInUse: 'De microfoon is al in gebruik door een andere app.',
      microphonePermissionDenied: 'Toestemming voor de microfoon is geweigerd.',
      microphoneStartFailed: 'Kon microfoonopname niet starten.',
      microphoneUnsupported: 'Deze omgeving ondersteunt geen microfoonopname.',
      noMicrophone: 'Geen microfoon gevonden.',
      noSpeechDetected: 'Geen spraak gedetecteerd',
      playbackFailed: 'Spraakweergave mislukt',
      recordingFailed: 'Spraakopname mislukt',
      transcriptionFailed: 'Spraaktranscriptie mislukt',
      transcriptionUnavailable: 'Spraaktranscriptie is nog niet beschikbaar.',
      tryRecordingAgain: 'Probeer opnieuw op te nemen.',
      unavailable: 'Spraak niet beschikbaar'
    },
    native: {
      approvalTitle: 'Goedkeuring vereist',
      approveAction: 'Goedkeuren',
      rejectAction: 'Afwijzen',
      inputTitle: 'Invoer vereist',
      inputBody: 'OpenAmer wacht op je antwoord.',
      turnDoneTitle: 'OpenAmer is klaar',
      turnDoneBody: 'Het antwoord is gereed.',
      turnErrorTitle: 'Beurt mislukt',
      backgroundDoneTitle: 'Achtergrondtaak voltooid',
      backgroundFailedTitle: 'Achtergrondtaak mislukt',
      creditsTitle: 'Tegoeden'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software-rendering actief — extern display gedetecteerd (${reason}). GPU-versnelling is uitgeschakeld om flikkering te voorkomen.`
  },
  billingBlock: {
    titleOpenamer: 'Geen OpenAmer-credits meer',
    titleProvider: provider => `Geen credits meer — ${provider}`,
    fallbackMessage: 'Je account heeft geen credits meer. Voeg credits toe om door te gaan.',
    openBilling: 'Facturering openen',
    addCredits: 'Credits toevoegen',
    dismiss: 'Sluiten'
  },
  titlebar: {
    hideSidebar: 'Zijbalk verbergen',
    showSidebar: 'Zijbalk tonen',
    search: 'Zoeken',
    searchTitle: 'Zoek sessies, weergaven en acties',
    swapSidebarSides: 'Wissel kant van zijbalk',
    swapSidebarSidesTitle: 'Wissel de kanten van sessies en bestandsverkenner',
    hideRightSidebar: 'Rechterzijbalk verbergen',
    showRightSidebar: 'Rechterzijbalk tonen',
    muteHaptics: 'Haptiek dempen',
    unmuteHaptics: 'Haptiek inschakelen',
    openSettings: 'Instellingen openen',
    openStarmap: 'Geheugengraf openen',
    openKeybinds: 'Sneltoetsen',
    layoutEditor: 'Lay-outeditor',
    layoutEditorTitle: 'Lay-outeditor — Cmd/Ctrl+klik zet de lay-out terug',
    minimize: 'Minimaliseren',
    maximize: 'Maximaliseren',
    closeWindow: 'Sluiten'
  },
  keybinds: {
    title: 'Sneltoetsen',
    subtitle: open => `Klik op een sneltoets om deze opnieuw te binden · ${open} opent dit paneel opnieuw.`,
    search: 'Sneltoetsen zoeken…',
    rebind: 'Opnieuw binden',
    reset: 'Terugzetten naar standaard',
    resetAll: 'Alles terugzetten',
    pressKey: 'Druk op een toets…',
    set: 'ingesteld',
    conflictWith: label => `Ook gebonden aan “${label}”`,
    categories: {
      composer: 'Componist',
      profiles: 'Profielen',
      session: 'Sessie',
      navigation: 'Navigatie',
      view: 'Weergave'
    },
    actions: {
      'keybinds.openPanel': 'Sneltoetsen openen',
      'nav.commandPalette': 'Commandopalet openen',
      'nav.commandCenter': 'Commandocentrum openen',
      'nav.settings': 'Instellingen openen',
      'nav.profiles': 'Profielen openen',
      'nav.skills': 'Vaardigheden openen',
      'nav.messaging': 'Berichten openen',
      'nav.artifacts': 'Artefacten openen',
      'nav.cron': 'Geplande taken openen',
      'nav.agents': 'Agenten openen',
      'session.new': 'Nieuwe sessie',
      'session.newTab': 'Nieuw sessietabblad',
      'session.newWindow': 'Nieuw venster',
      'session.next': 'Volgende sessie',
      'session.prev': 'Vorige sessie',
      'session.slot.1': 'Naar recente sessie 1',
      'session.slot.2': 'Naar recente sessie 2',
      'session.slot.3': 'Naar recente sessie 3',
      'session.slot.4': 'Naar recente sessie 4',
      'session.slot.5': 'Naar recente sessie 5',
      'session.slot.6': 'Naar recente sessie 6',
      'session.slot.7': 'Naar recente sessie 7',
      'session.slot.8': 'Naar recente sessie 8',
      'session.slot.9': 'Naar recente sessie 9',
      'session.focusSearch': 'Sessies zoeken',
      'session.togglePin': 'Huidige sessie vastmaken / losmaken',
      'workspace.newWorktree': 'Nieuwe worktree',
      'composer.focus': 'Focus op invoerveld',
      'composer.modelPicker': 'Modelkeuze openen',
      'composer.voice': 'Spraakgesprek starten / stoppen',
      'view.toggleSidebar': 'Sessiezijbalk aan/uit',
      'view.toggleRightSidebar': 'Bestandsbrowser aan/uit',
      'view.toggleReview': 'Reviewpaneel aan/uit',
      'view.showFiles': 'Bestandsbrowser tonen',
      'view.showTerminal': 'Terminal aan/uit',
      'view.newTerminal': 'Nieuwe terminal',
      'view.nextTerminal': 'Volgende terminal',
      'view.prevTerminal': 'Vorige terminal',
      'view.closeTerminal': 'Terminal sluiten',
      'view.terminalSelection': 'Terminalselectie naar composer sturen',
      'view.closeTab': 'Tab sluiten',
      'view.reopenTab': 'Gesloten tab heropenen',
      'view.flipPanes': 'Zijbalk van kant wisselen',
      'appearance.toggleMode': 'Licht / donker aan/uit',
      'profile.default': 'Naar standaardprofiel schakelen',
      'profile.switch.1': 'Naar profiel 1 schakelen',
      'profile.switch.2': 'Naar profiel 2 schakelen',
      'profile.switch.3': 'Naar profiel 3 schakelen',
      'profile.switch.4': 'Naar profiel 4 schakelen',
      'profile.switch.5': 'Naar profiel 5 schakelen',
      'profile.switch.6': 'Naar profiel 6 schakelen',
      'profile.switch.7': 'Naar profiel 7 schakelen',
      'profile.switch.8': 'Naar profiel 8 schakelen',
      'profile.switch.9': 'Naar profiel 9 schakelen',
      'profile.switch.10': 'Naar profiel 10 schakelen',
      'profile.switch.11': 'Naar profiel 11 schakelen',
      'profile.switch.12': 'Schakel over naar profiel 12',
      'profile.switch.13': 'Schakel over naar profiel 13',
      'profile.switch.14': 'Schakel over naar profiel 14',
      'profile.switch.15': 'Schakel over naar profiel 15',
      'profile.switch.16': 'Schakel over naar profiel 16',
      'profile.switch.17': 'Schakel over naar profiel 17',
      'profile.switch.18': 'Schakel over naar profiel 18',
      'profile.next': 'Volgend profiel',
      'profile.prev': 'Vorig profiel',
      'profile.toggleAll': 'Weergave alle profielen wisselen',
      'profile.create': 'Profiel maken',
      'composer.send': 'Bericht verzenden',
      'composer.newline': 'Nieuwe regel invoegen',
      'composer.steer': 'Stuur de lopende beurt aan',
      'composer.queue': 'Bericht in wachtrij',
      'composer.sendQueued': 'Volgende beurt in wachtrij verzenden',
      'composer.mention': "Bestanden, mappen, URL's als verwijzing",
      'composer.slash': 'Slash-opdrachtenpalet',
      'composer.help': 'Snelle hulp',
      'composer.history': 'Popover / geschiedenis wisselen',
      'composer.cancel': 'Popover sluiten · run annuleren'
    }
  },
  language: {
    label: 'Taal',
    description: 'Kies de taal van de desktopinterface.',
    saving: 'Taal opslaan…',
    saveError: 'Bijwerken van taal mislukt',
    switchTo: 'Taal wijzigen',
    searchPlaceholder: 'Talen zoeken…',
    noResults: 'Geen talen gevonden'
  },
  settings: {
    closeSettings: 'Instellingen sluiten',
    exportConfig: 'Configuratie exporteren',
    importConfig: 'Configuratie importeren',
    resetToDefaults: 'Standaardwaarden herstellen',
    resetConfirm: 'Alle instellingen terugzetten naar de OpenAmer-standaardwaarden?',
    exportFailed: 'Exporteren mislukt',
    resetFailed: 'Terugzetten mislukt',
    nav: {
      providers: 'Aanbieders',
      providerAccounts: 'Accounts',
      providerApiKeys: 'API-sleutels',
      providerCustomEndpoints: 'Aangepaste endpoints',
      gateway: 'Toegangspoort',
      apiKeys: 'Hulpmiddelen & sleutels',
      keybinds: 'Sneltoetsen',
      keysTools: 'Hulpmiddelen',
      keysSettings: 'Instellingen',
      mcp: 'MCP',
      archivedChats: 'Gearchiveerde chats',
      about: 'Over',
      billing: 'Facturering',
      notifications: 'Meldingen',
      plugins: 'Plug-ins',
      groups: {
        chat: 'Chat en antwoorden',
        connect: 'Toegang en sleutels',
        behavior: 'Gedrag',
        surface: 'Koppelvlak',
        system: 'Systeem'
      },
      appearanceViews: {
        display: 'Weergave',
        language: 'Taal',
        pet: 'Metgezel',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Hoofdmodel',
        fallback: 'Terugvalmodellen',
        auxiliary: 'Hulpmodellen',
        subagents: 'Subagenten',
        moa: 'Mix van agenten'
      }
    },
    plugins: {
      title: 'Desktopplug-ins',
      blurb:
        'UI-extensies die in deze app worden geladen — meegeleverd met de build, of in de map desktop-plugins geplaatst (ook diegene die OpenAmer aanmaakt). Uitschakelen laadt een plug-in direct uit; de keuze blijft behouden na herstarts.',
      count: n => `${n} geïnstalleerd`,
      openFolder: 'Plug-inmap openen',
      rescan: 'Opnieuw scannen',
      reveal: 'Tonen in bestandsbeheer',
      enable: 'Inschakelen',
      disable: 'Uitschakelen',
      failed: 'mislukt',
      empty: 'Nog geen desktopplug-ins geïnstalleerd.',
      kinds: {
        bundled: 'meegeleverd',
        disk: 'op schijf',
        runtime: 'tijdens uitvoering'
      },
      manage: 'Agent-plugins beheren'
    },
    notifications: {
      title: 'Meldingen',
      intro:
        'Systeemeigen desktopmeldingen, apart van toastmeldingen in de app. Deze zijn apparaatgebonden — elke computer houdt zijn eigen instellingen.',
      enableAll: 'Meldingen inschakelen',
      enableAllDesc: 'Hoofdschakelaar. Zet dit uit om alle meldingen hieronder te dempen.',
      focusedHint: 'Voltooiingsmeldingen worden alleen gegeven terwijl OpenAmer op de achtergrond draait.',
      kinds: {
        approval: {
          label: 'Goedkeuring nodig',
          description: 'Een opdracht wacht tot je deze goedkeurt of afwijst.'
        },
        input: {
          label: 'Invoer nodig',
          description: 'OpenAmer stelde een vraag of heeft een wachtwoord of geheim nodig.'
        },
        turnDone: {
          label: 'Antwoord gereed',
          description: 'Een beurt is voltooid terwijl OpenAmer op de achtergrond draaide.'
        },
        turnError: {
          label: 'Beurt mislukt',
          description: 'Een agentbeurt is met een fout geëindigd.'
        },
        backgroundDone: {
          label: 'Achtergrondtaak voltooid',
          description: 'Een terminalopdracht op de achtergrond is voltooid.'
        },
        credits: {
          label: 'Tegoedmeldingen',
          description: 'Tegoedtoegang is gepauzeerd of hersteld.'
        }
      },
      test: 'Testmelding verzenden',
      testTitle: 'OpenAmer',
      testBody: 'Meldingen werken.',
      testSent:
        'Test verzonden. Als er niets verschijnt, controleer de meldingsmachtigingen van je besturingssysteem en Focus/Niet storen.',
      testUnsupported: 'Dit systeem ondersteunt geen native meldingen.',
      completionSoundTitle: 'Voltooiingsgeluid',
      completionSoundDesc:
        'Speelt wanneer een agentbeurt eindigt. Kies een voorinstelling en beluister hier een voorbeeld.',
      completionSoundPreview: 'Voorbeeld'
    },
    sections: {
      model: 'Model',
      chat: 'Chat',
      appearance: 'Weergave',
      workspace: 'Werkruimte',
      safety: 'Veiligheid',
      memory: 'Geheugen & context',
      voice: 'Spraak',
      advanced: 'Geavanceerd'
    },
    searchPlaceholder: {
      about: 'Over OpenAmer Desktop',
      config: 'Instellingen zoeken...',
      gateway: 'Gateway-verbinding...',
      keys: 'API-sleutels zoeken...',
      mcp: 'MCP-servers zoeken...',
      sessions: 'Gearchiveerde sessies zoeken...'
    },
    modeOptions: {
      light: {
        label: 'Licht',
        description: 'Lichte oppervlakken'
      },
      dark: {
        label: 'Donker',
        description: 'Werkruimte met weinig schittering'
      },
      system: {
        label: 'Systeem',
        description: 'Volg het uiterlijk van het besturingssysteem'
      }
    },
    appearance: {
      title: 'Weergave',
      intro:
        'Dit zijn weergavevoorkeuren alleen voor de desktop. De modus regelt de helderheid; het thema regelt het accentpalet en de chatstijl.',
      colorMode: 'Kleurmodus',
      colorModeDesc: 'Kies een vaste modus of laat OpenAmer de systeeminstelling volgen.',
      toolViewTitle: 'Weergave van gereedschapsoproepen',
      toolViewDesc: 'Product verbergt ruwe toolgegevens; Technisch toont volledige in-/uitvoer.',
      uiScaleTitle: 'UI-schaal',
      uiScaleDesc: (percent: number) =>
        `Schaalt tekst en bedieningselementen in de hele app. Cmd/Ctrl met +, - en 0 werkt ook. Huidig: ${percent}%.`,
      translucencyTitle: 'Vensterdoorzichtigheid',
      translucencyDesc: 'Zie je bureaublad door het hele venster. Alleen macOS en Windows.',
      backdropTitle: 'Chatachtergrond',
      backdropDesc: 'Het vage standbeeld achter het gesprek.',
      embedsTitle: 'Inline-insluitingen',
      embedsDesc:
        'Rijke voorbeelden laden van sites van derden (YouTube, X, …). Vragen toont een plaatsvervanger tot je elke site toestaat; Altijd laadt ze automatisch; Uit houdt gewone links aan.',
      embedsAsk: 'Vragen',
      embedsAlways: 'Altijd',
      embedsOff: 'Uit',
      embedsReset: (count: number) => `Reset ${count} toegestaan ${count === 1 ? 'dienst' : 'diensten'}`,
      product: 'Product',
      productDesc: 'Vriendelijke gereedschapsactiviteit met beknopte samenvattingen.',
      technical: 'Technisch',
      technicalDesc: 'Bevat ruwe argumenten/resultaten en details op laag niveau.',
      themeTitle: 'Thema',
      themeDesc: 'Alleen desktoppaletten. De gekozen modus wordt erbovenop toegepast.',
      themeProfileNote: profile => `Opgeslagen voor profiel ${profile} — elk profiel houdt zijn eigen thema bij.`,
      installTitle: 'Installeren vanuit VS Code',
      installDesc:
        'Plak een Marketplace-uitbreidings-id (bijv. dracula-theme.theme-dracula) om het kleurenthema om te zetten naar een desktoppalet.',
      installPlaceholder: 'uitgever.extensie',
      installButton: 'Installeren',
      installing: 'Installeren…',
      installError: 'Kon dat thema niet installeren.',
      installed: name => `“${name}” geïnstalleerd.`,
      removeTheme: 'Thema verwijderen',
      importedBadge: 'Geïmporteerd',
      pet: {
        title: 'Huisdier',
        intro:
          'Neem een geanimeerde petdex-mascotte die boven de app zweeft en reageert op wat OpenAmer doet — rent terwijl tools worden uitgevoerd, viert succes en mokt bij fouten.',
        restartHint:
          'Huisdieren hebben een snelle herstart nodig — de draaiende app is gestart voordat deze functie is toegevoegd. Sluit OpenAmer af, open het opnieuw en kom dan hier terug.',
        on: 'Aan',
        off: 'Uit',
        scaleTitle: 'Grootte',
        scaleDesc: 'Pas de grootte van de zwevende mascotte aan. Geldt direct overal.',
        roamTitle: 'Zwerven',
        roamDesc: 'Laat het huisdier bij inactiviteit zelf door het venster zwerven.',
        chooseTitle: 'Kies een huisdier',
        chooseDesc: 'Als je er een kiest, wordt die geïnstalleerd (indien nodig) en actief gemaakt.',
        searchPlaceholder: 'Zoek huisdieren…',
        unreachable: 'Kon de petdex-galerij niet bereiken. Controleer je verbinding en open deze pagina opnieuw.',
        noMatch: query => `Geen huisdieren gevonden voor "${query}".`,
        installedTag: 'geïnstalleerd',
        generatedTag: 'Gegenereerd',
        countCapped: (cap, total) => `Toont ${cap} van ${total} — typ om te filteren.`,
        count: n => `${n} ${n === 1 ? 'huisdier' : 'huisdieren'}.`,
        uninstall: name => `Deïnstalleer ${name}`,
        delete: name => `Verwijder ${name}`,
        deleteTitle: name => `Verwijder ${name}?`,
        deleteBody: 'Hiermee wordt het huisdier permanent verwijderd — het kan niet opnieuw worden geïnstalleerd.',
        deleteConfirm: 'Verwijderen',
        rename: name => `Hernoem ${name}`,
        renameTitle: 'Huisdier hernoemen',
        renamePlaceholder: 'Geef je huisdier een naam',
        renameSave: 'Opslaan',
        exportPet: name => `Exporteren ${name}`,
        adoptFailed: slug => `Kon niet adopteren ${slug}`,
        uninstallFailed: slug => `Kon niet deïnstalleren ${slug}`,
        renameFailed: slug => `Kon niet hernoemen ${slug}`,
        exportFailed: slug => `Kon niet exporteren ${slug}`,
        noneAvailable: 'Er zijn nu geen huisdieren beschikbaar om in te schakelen.',
        turnOnFailed: 'Kon het huisdier niet inschakelen.',
        turnOffFailed: 'Kon het huisdier niet uitschakelen.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongroen op zwart — matrixterminal',
        ember: 'Warm karmijn en brons — smidsfeer',
        midnight: 'Diep blauwviolet met koele accenten',
        mono: 'Strakke grijstinten — minimaal en gefocust',
        openamer: 'Glasneutrale tinten met OpenAmer-blauwe accenten',
        'openamer-2026': 'Neutrale grijstinten, bijna-zwarte acties, pilvormige invoerbalk — de standaard van 2026',
        slate: 'Koel leiblauw — gefocust ontwikkelaarsthema',
        'openamer-2027': 'Gelaagd papieren canvas, obsidiaanzwart, één blauw signaal — de standaard van 2027'
      },
      themeSearchPlaceholder: "Doorzoek je thema's of de VS Code Marketplace…",
      themeMarketplaceTag: 'Van de VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Versie ${value}`,
      versionUnavailable: 'Versie onbekend',
      updates: 'Updates',
      checkNow: 'Nu controleren',
      checking: 'Controleren…',
      seeWhatsNew: 'Bekijk wat er nieuw is',
      updateNow: 'Nu bijwerken',
      releaseNotes: 'Uitgaveopmerkingen',
      onLatest: 'Je bent op de nieuwste versie.',
      installing: 'Er wordt momenteel een update geïnstalleerd.',
      cantUpdate: 'Deze build kan zichzelf niet bijwerken vanuit de app.',
      cantReach: 'We konden de updateserver niet bereiken.',
      tapCheck: 'Tik op "Nu controleren" om te zoeken naar updates.',
      updateReady: count =>
        `Een nieuwe update is klaar (${count} ${count === 1 ? 'wijziging' : 'wijzigingen'} inbegrepen).`,
      lastChecked: age => `Laatst gecontroleerd ${age}`,
      justNowSuffix: ' · zojuist',
      automaticUpdates: 'Automatische updates',
      automaticUpdatesDesc:
        'OpenAmer controleert automatisch op updates op de achtergrond en laat het weten wanneer er één gereed is.',
      branchCommit: (branch, commit) => `Tak ${branch} · Commit ${commit}`,
      never: 'nooit',
      justNow: 'zojuist',
      minAgo: count => `${count} min geleden`,
      hoursAgo: count => `${count} uur geleden`,
      daysAgo: count => `${count} dagen geleden`
    },
    config: {
      none: 'Geen',
      noneParen: '(geen)',
      builtinOnly: 'Alleen ingebouwd',
      notSet: 'Niet ingesteld',
      commaSeparated: "door komma's gescheiden waarden",
      loading: 'OpenAmer-configuratie laden...',
      emptyTitle: 'Niets te configureren',
      emptyDesc: 'Deze sectie heeft geen aanpasbare instellingen.',
      failedLoad: 'Instellingen konden niet worden geladen',
      autosaveFailed: 'Automatisch opslaan mislukt',
      imported: 'Configuratie geïmporteerd',
      invalidJson: 'Ongeldige configuratie-JSON',
      keepAwakeTitle: 'Computer wakker houden',
      keepAwakeDesc:
        'Voorkom dat deze machine in slaapstand gaat, zodat lange of nachtelijke runs blijven draaien. Het scherm kan nog dimmen.'
    },
    credentials: {
      pasteKey: 'Sleutel plakken',
      pasteLabelKey: label => `Plak ${label}-sleutel`,
      optional: 'Optioneel',
      enterValueFirst: 'Voer eerst een waarde in.',
      couldNotSave: 'Referentie opslaan mislukt.',
      remove: 'Verwijderen',
      getKey: 'Sleutel ophalen',
      saving: 'Opslaan...'
    },
    envActions: {
      actionsFor: label => `Acties voor ${label}`,
      credentialActions: 'Referentieacties',
      manageInKeys: 'Beheren in API-sleutels',
      docs: 'Documentatie',
      hideValue: 'Waarde verbergen',
      revealValue: 'Waarde tonen',
      replace: 'Vervangen',
      set: 'Instellen',
      clear: 'Wissen'
    },
    gateway: {
      loading: 'Gateway-instellingen laden...',
      unavailableTitle: 'Gateway-instellingen niet beschikbaar',
      unavailableDesc: 'De desktop-IPC-brug geeft geen gateway-instellingen vrij.',
      title: 'Gateway-verbinding',
      envOverride: 'env-overschrijving',
      intro:
        'OpenAmer Desktop start standaard een eigen lokale gateway. Gebruik een externe gateway als je wilt dat deze app een al draaiende OpenAmer-backend op een andere machine of achter een vertrouwde proxy aanstuurt. Kies hieronder een profiel om er een eigen externe host aan te geven.',
      appliesTo: 'Van toepassing op',
      allProfiles: 'Alle profielen',
      defaultConnection: 'Standaardverbinding voor elk profiel zonder eigen overschrijving.',
      profileConnection: profile =>
        `Verbinding die alleen wordt gebruikt wanneer “${profile}” het actieve profiel is. Kies Standaardgateway gebruiken om de overschrijving te verwijderen.`,
      envOverrideTitle: 'Omgevingsvariabelen bepalen deze desktopsessie.',
      envOverrideDesc:
        'Verwijder OPENAMER_DESKTOP_REMOTE_URL en OPENAMER_DESKTOP_REMOTE_TOKEN om de opgeslagen instelling hieronder te gebruiken.',
      modeTitle: 'Verbindingsmodus',
      localTitle: 'Lokale gateway',
      localDesc: 'Start een privé OpenAmer-backend op localhost. Dit is de standaard en werkt offline.',
      inheritTitle: 'Standaardgateway gebruiken',
      inheritDesc: 'Verwijder de overschrijving van dit profiel en gebruik de standaardverbinding.',
      remoteTitle: 'Externe gateway',
      remoteDesc: 'Verbind deze desktop-shell met een externe OpenAmer-backend.',
      remoteAuthHint:
        'Gehoste gateways gebruiken OAuth of een gebruikersnaam en wachtwoord; zelfgehoste kunnen een sessietoken gebruiken.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Meld je één keer aan bij OpenAmer Cloud en kies uit de agents op je account — geen URL om te plakken.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Aanmelden bij OpenAmer Cloud',
      cloudSignedIn: 'Aangemeld bij OpenAmer Cloud',
      cloudNeedsSignIn: 'Meld je aan bij OpenAmer Cloud om de agents op je account te ontdekken.',
      cloudSignedInDesc: 'Je bent aangemeld. Kies hieronder een agent; de sessie wordt automatisch vernieuwd.',
      cloudAgentsTitle: 'Je agents',
      cloudOrgPickerTitle: 'Kies een organisatie',
      cloudOrgSelect: 'Selecteren',
      cloudOrgChange: 'Organisatie wijzigen',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Je agents laden…',
      cloudNoAgents: {
        before: 'Geen agents gevonden op dit account. Maak er een aan in het ',
        linkText: 'OpenAmer-portaal',
        after: ', en vernieuw daarna.'
      },
      cloudRefresh: 'Vernieuwen',
      cloudConnect: 'Verbinden',
      cloudConnecting: 'Verbinden…',
      cloudDiscoverFailed: 'Kon je OpenAmer Cloud-agents niet laden',
      cloudConnectFailed: 'Kon geen verbinding maken met die agent',
      cloudSignInFailed: 'Aanmelden bij OpenAmer Cloud mislukt',
      cloudSignedOutTitle: 'Afgemeld bij OpenAmer Cloud',
      cloudSignedOutMessage: 'OpenAmer Cloud-sessie gewist.',
      cloudConnectedTitle: 'Verbonden',
      cloudConnectedPill: 'Verbonden',
      cloudConnectedTo: name => `Verbonden met ${name}.`,
      cloudAgentProvisioning: 'Inrichten…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Externe URL',
      remoteUrlDesc:
        'Basis-URL voor de backend van het externe dashboard. Padprefixen worden ondersteund, bijvoorbeeld /openamer.',
      probing: 'Controleren hoe deze gateway authenticeert…',
      probeError:
        'Kon deze gateway nog niet bereiken. Controleer de URL — de authenticatiemethode verschijnt zodra die reageert.',
      signedIn: 'Aangemeld',
      signIn: 'Aanmelden',
      signOut: 'Afmelden',
      signInWith: provider => `Aanmelden met ${provider}`,
      authTitle: 'Authenticatie',
      authSignedInPassword:
        'Deze gateway gebruikt een gebruikersnaam en wachtwoord. Je bent ingelogd; de sessie wordt automatisch vernieuwd.',
      authSignedInOauth: 'Deze gateway gebruikt OAuth. Je bent ingelogd; de sessie wordt automatisch vernieuwd.',
      authNeedsPassword:
        'Deze gateway gebruikt een gebruikersnaam en wachtwoord. Log in om deze desktop-app te autoriseren.',
      authNeedsOauth: provider =>
        `Deze gateway gebruikt OAuth. Meld je aan met ${provider} om deze desktopapp te autoriseren.`,
      tokenTitle: 'Sessietoken',
      tokenDesc:
        'Het dashboard-sessietoken voor REST- en WebSocket-toegang. Laat leeg om het opgeslagen token te behouden.',
      existingToken: value => `Bestaand token ${value}`,
      savedToken: 'opgeslagen',
      pasteSessionToken: 'Sessietoken plakken',
      testRemote: 'Extern testen',
      saveForRestart: 'Opslaan voor volgende herstart',
      saveAndReconnect: 'Opslaan en opnieuw verbinden',
      diagnostics: 'Diagnostiek',
      diagnosticsDesc: 'Toon desktop.log in je bestandsbeheerder — handig als de gateway niet start.',
      openLogs: 'Logs openen',
      incompleteTitle: 'Externe gateway onvolledig',
      incompleteSignIn: 'Voer een externe URL in en log in voordat je naar extern schakelt.',
      incompleteToken: 'Voer een externe URL en sessietoken in voordat je naar extern schakelt.',
      incompleteSignInTest: 'Voer een externe URL in en log in voordat je test.',
      incompleteTokenTest: 'Voer een externe URL en sessietoken in voordat je test.',
      enterUrlFirst: 'Voer eerst een externe URL in.',
      restartingTitle: 'Gatewayverbinding wordt herstart',
      savedTitle: 'Gatewayinstellingen opgeslagen',
      restartingMessage:
        'OpenAmer Desktop maakt opnieuw verbinding met de opgeslagen instellingen — de shell blijft open.',
      savedMessage: 'Opgeslagen voor de volgende herstart.',
      connectedTo: (baseUrl, version) => `Verbonden met ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Externe gateway bereikbaar',
      signedOutTitle: 'Afgemeld',
      signedOutMessage: 'Externe-gatewaysessie gewist.',
      failedLoad: 'Gatewayinstellingen laden mislukt',
      signInFailed: 'Aanmelden mislukt',
      signOutFailed: 'Afmelden mislukt',
      testFailed: 'Externe-gatewaytest mislukt',
      applyFailed: 'Kon gatewayinstellingen niet toepassen',
      saveFailed: 'Kon gatewayinstellingen niet opslaan',
      sshTitle: 'Verbinden via SSH',
      sshDesc:
        'OpenAmer wordt op de externe host via SSH gestart en naar deze app getunneld — je hoeft niets zelf te starten of bloot te stellen. Vereist werkende SSH-toegang op basis van sleutels tot de host.',
      sshTrustHint:
        'De eerst getoonde hostsleutel wordt vertrouwd en vastgezet; latere wijzigingen worden veilig geweigerd.',
      sshHostTitle: 'Host',
      sshHostDesc: 'gebruiker@host, of een Host-alias uit ~/.ssh/config.',
      sshHostPick: 'Selecteer een host…',
      sshHostPickTitle: 'Host',
      sshHostPickDesc: 'Een Host-alias uit ~/.ssh/config, of Aangepast om er een te typen.',
      sshHostCustom: 'Aangepast (handmatig invoeren)…',
      sshUserTitle: 'Gebruiker',
      sshUserDesc: 'Leeg = ~/.ssh/config of je huidige gebruiker.',
      sshUserPlaceholder: 'uit ~/.ssh/config',
      sshPortTitle: 'Poort',
      sshPortDesc: 'Leeg = 22 of de poort uit ~/.ssh/config.',
      sshKeyTitle: 'Identiteitsbestand',
      sshKeyDesc: 'Pad naar privésleutel. Leeg = ssh-agent of ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-pad (optioneel)',
      sshOpenAmerPathDesc: 'Volledig pad naar de externe openamer-binary. Leeg = automatisch detecteren.',
      sshOpenAmerPathPlaceholder: 'automatisch detecteren',
      sshTestConnection: 'SSH testen',
      sshConnect: 'Verbinden',
      sshButtonsHint: 'Opslaan wordt toegepast bij de volgende start. Verbinden maakt nu opnieuw verbinding.',
      sshReachable: (host, platform) => `Bereikbaar: ${host} (${platform}) — OpenAmer gevonden`,
      sshIncompleteHost: 'Voer een SSH-host in voordat je verbindt.',
      sshErrUnreachable: 'Kon die host niet bereiken via SSH. Controleer de host, poort en je netwerk.',
      sshErrAuth:
        'SSH-authenticatie mislukt. Laad je sleutel in de ssh-agent (ssh-add) of stel een IdentityFile in via ~/.ssh/config — OpenAmer voert ssh niet-interactief uit.',
      sshErrHostKey:
        'De hostsleutel is GEWIJZIGD sinds je laatste verbinding. Controleer of dit klopt, voer dan ssh-keygen -R <host> uit en verbind opnieuw.',
      sshErrNotInstalled:
        'OpenAmer is niet geïnstalleerd op de externe host. Installeer het daar (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) of stel het OpenAmer-pad in.',
      sshErrPlatform:
        'Niet-ondersteund extern platform. OpenAmer Desktop SSH-modus ondersteunt externe Linux-, macOS- en Windows-hosts.',
      sshErrTimeout: 'SSH-verbinding time-out. De host is mogelijk onbereikbaar of in slaapstand.',
      sshErrUpdateRequired: 'Werk OpenAmer bij op de externe host voordat je verbindt met Desktop SSH.',
      sshErrUnknown: 'SSH-verbinding mislukt.'
    },
    keys: {
      loading: 'API-sleutels en inloggegevens laden...',
      failedLoad: 'API-sleutels laden mislukt',
      empty: 'Nog niets geconfigureerd in deze categorie.'
    },
    mcp: {
      loading: 'MCP-servers laden...',
      failedLoad: 'MCP-configuratie laden mislukt',
      nameRequiredTitle: 'Naam vereist',
      nameRequiredMessage: 'Geef deze MCP-server een configuratiesleutel.',
      objectRequired: 'Serverconfiguratie moet een JSON-object zijn',
      invalidJson: 'Ongeldige MCP-JSON',
      saveFailed: 'Opslaan mislukt',
      removeFailed: 'Verwijderen mislukt',
      gatewayUnavailableTitle: 'Gateway niet beschikbaar',
      gatewayUnavailableMessage: 'Sluit de gateway opnieuw aan voordat je MCP herlaadt.',
      reloadedTitle: 'MCP-tools herladen',
      reloadedMessage: "Nieuwe toolschema's gelden voor nieuwe beurten.",
      reloadFailed: 'MCP-herladen mislukt',
      savedTitle: 'MCP-server opgeslagen',
      savedMessage: name => `${name} geldt na MCP-herladen.`,
      newServer: 'Nieuwe server',
      reload: 'MCP herladen',
      reloading: 'Herladen...',
      emptyTitle: 'Geen MCP-servers',
      emptyDesc: 'Voeg een stdio- of HTTP-server toe om MCP-tools beschikbaar te maken.',
      disabled: 'uitgeschakeld',
      editServer: 'Server bewerken',
      name: 'Naam',
      serverJson: 'Server-JSON',
      remove: 'Verwijderen',
      saveServer: 'Server opslaan',
      test: 'Verbinding testen',
      testing: 'Testen...',
      testOk: count => `Verbonden — ${count} tool${count === 1 ? 'hulpmiddel' : 'hulpmiddelen'} beschikbaar`,
      testFailed: 'Verbinding mislukt',
      enableServer: name => `${name} inschakelen`,
      disableServer: name => `${name} uitschakelen`,
      serverEnabled: name => `${name} ingeschakeld — geldt voor nieuwe sessies.`,
      serverDisabled: name => `${name} uitgeschakeld — geldt voor nieuwe sessies.`,
      toggleFailed: name => `Kan ${name} niet in-/uitschakelen`,
      tabServers: 'Servers',
      tabCatalog: 'Catalogus',
      catalogLoading: 'MCP-catalogus laden...',
      catalogLoadFailed: 'MCP-catalogus laden mislukt',
      catalogEmpty: 'Geen catalogusitems beschikbaar.',
      catalogInstalled: 'Geïnstalleerd',
      catalogEnabled: 'Ingeschakeld',
      catalogNeedsInstall: 'Moet worden gebouwd',
      catalogInstall: 'Installeren',
      catalogInstalling: 'Installeren...',
      catalogInstallStarted: name => `${name} installeren... geldt voor nieuwe sessies zodra klaar.`,
      catalogInstallFailed: name => `Installeren van ${name} mislukt`,
      catalogEnvPrompt: name => `${name} vereist inloggegevens`,
      catalogEnvRequired: 'Vul de vereiste waarden in voordat je installeert.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ingeschakeld`,
      statusConnecting: 'Verbinden…',
      statusNeedsAuth: 'Authenticatie vereist',
      statusError: 'Fout',
      statusOff: 'Uit',
      allServers: 'Alle servers',
      authenticatedTitle: 'Geauthenticeerd',
      authenticatedMessage: (server, count) => `${server}: ${count} hulpmiddelen`,
      waitingForBrowser: 'Wachten op browser…',
      authenticate: 'Authenticeren',
      unsavedConnect: 'Niet opgeslagen — sla mcp.json op om te verbinden.',
      enableTool: tool => `Inschakelen ${tool}`,
      disableTool: tool => `Uitschakelen ${tool}`,
      noOutput: 'Nog geen uitvoer.'
    },
    model: {
      loading: 'Modelconfiguratie laden...',
      appliesDesc:
        'Geldt voor nieuwe sessies. Gebruik de modelkiezer in het invoerveld om de actieve chat direct te wisselen.',
      provider: 'Aanbieder',
      model: 'Model',
      applying: 'Toepassen...',
      defaultsLabel: 'Standaardwaarden',
      reasoning: 'Redeneren',
      reasoningOff: 'Uit',
      defaultsFailed: 'Opslaan van modelstandaardwaarden mislukt',
      auxiliaryTitle: 'Hulpmodellen',
      resetAllToMain: 'Alles terugzetten naar hoofdmodel',
      auxiliaryDesc:
        'Hulptaken gebruiken standaard het hoofdmodel. Wijs aan een taak een eigen model toe om dit te overschrijven.',
      setToMain: 'Instellen op hoofdmodel',
      change: 'Wijzigen',
      autoUseMain: 'auto · gebruik hoofdmodel',
      providerDefault: '(standaard van aanbieder)',
      fallbackAdd: 'Terugval toevoegen',
      fallbackEmpty: 'Geen fallbackmodellen — het standaardmodel wordt gebruikt, tenzij het faalt.',
      notInCatalog: 'staat niet in de modellenlijst van deze provider — aanroepen kunnen terugvallen op een back-up.',
      tasks: {
        vision: {
          label: 'Beeld',
          hint: 'Beeldanalyse'
        },
        web_extract: {
          label: 'Webextractie',
          hint: 'Paginasamenvatting'
        },
        compression: {
          label: 'Compressie',
          hint: 'Contextcompactie'
        },
        skills_hub: {
          label: 'Vaardighedenhub',
          hint: 'Vaardigheden zoeken'
        },
        approval: {
          label: 'Goedkeuring',
          hint: 'Slim automatisch goedkeuren'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-toolroutering'
        },
        title_generation: {
          label: 'Titelgeneratie',
          hint: 'Sessietitels'
        },
        curator: {
          label: 'Beheerder',
          hint: 'Beoordeling vaardigheidsgebruik'
        }
      },
      moaDesc:
        'Configureer benoemde presets die verschijnen als modellen onder de Mixture of Agents-provider. De aggregator is het actieve model - hij voert elke stap van de tool-loop uit en het meeste van de runkosten wordt aan zijn provider gefactureerd.',
      staleAux: (count, names, provider) =>
        `${count} hulptaak${count === 1 ? '' : 's'} (${names}) draait nog steeds op ${provider}, niet je hoofdmodel.`,
      otherProviders: 'andere providers',
      setDefault: 'Standaard instellen',
      addPreset: 'Preset toevoegen',
      addReference: 'Referentiemodel toevoegen',
      aggregator: 'Verzamelaar'
    },
    providers: {
      connectAccount: 'Een account koppelen',
      haveApiKey: 'Heb je liever een API-sleutel?',
      intro:
        'Meld je aan met een abonnement — geen API-sleutel om te kopiëren. OpenAmer regelt de browseraanmelding voor je, direct hier in de app.',
      connected: 'Verbonden',
      collapse: 'Inklappen',
      connectAnother: 'Een andere provider koppelen',
      otherProviders: 'Andere providers',
      disconnect: 'Verbreken',
      disconnectInTerminal: 'Verbreken (voert de verwijderopdracht uit in de terminal)',
      removeConfirm: provider => `${provider} verwijderen?`,
      removeExternalGeneric: provider => `${provider} wordt beheerd door zijn eigen CLI — verwijder het daar.`,
      removeKeyManaged: provider =>
        `${provider} wordt geconfigureerd via een API-sleutel. Verwijder het bij API-sleutels.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} verbreken? Hiermee wordt "${command}" in de terminal uitgevoerd om de inloggegevens te wissen.`,
      removeTerminalRunning: provider => `${provider} verbreken wordt in de terminal uitgevoerd…`,
      removedTitle: 'Account verwijderd',
      removedMessage: provider => `${provider} is verwijderd.`,
      failedRemove: provider => `Kon ${provider} niet verwijderen`,
      noProviderKeys: 'Geen API-sleutels voor providers beschikbaar.',
      searchKeys: 'Providers zoeken…',
      noKeysMatch: 'Geen providers gevonden voor je zoekopdracht.',
      localEndpoint: {
        title: 'Lokaal / aangepast endpoint',
        description:
          'Laat OpenAmer verbinding maken met elk OpenAI-compatibel endpoint (Zyphra, vLLM, llama.cpp, Ollama, enz.).'
      },
      loading: 'Providers laden...'
    },
    sessions: {
      loading: 'Gearchiveerde sessies laden…',
      archivedTitle: 'Gearchiveerde sessies',
      archivedIntro:
        'Gearchiveerde chats zijn verborgen in de zijbalk, maar behouden al hun berichten. Ctrl/⌘-klik op een chat in de zijbalk om deze te archiveren.',
      emptyArchivedTitle: 'Niets gearchiveerd',
      emptyArchivedDesc: 'Archiveer een chat om deze hier te verbergen.',
      unarchive: 'Uit archief halen',
      deletePermanently: 'Permanent verwijderen',
      messages: count => `${count} ${count === 1 ? 'bericht' : 'berichten'}`,
      restored: 'Hersteld',
      deleteConfirm: title => `"${title}" permanent verwijderen? Dit kan niet ongedaan worden gemaakt.`,
      autoArchiveTitle: 'Verouderde chats automatisch archiveren',
      autoArchiveDesc:
        'Chats die je een tijdje niet hebt gebruikt, worden automatisch gearchiveerd. Vastgezette chats worden nooit gearchiveerd en er wordt niets verwijderd — gearchiveerde chats verplaatsen zich alleen hierheen.',
      autoArchiveDaysLabel: 'Archiveren na',
      autoArchiveDaysUnit: 'dagen inactiviteit',
      autoArchiveFailed: 'Automatisch archiveren kon niet worden bijgewerkt',
      defaultDirTitle: 'Standaard projectmap',
      defaultDirDesc:
        'Nieuwe sessies starten in deze map tenzij je een andere kiest. Laat het leeg om je thuismap te gebruiken.',
      defaultDirUpdated: 'Standaard projectmap bijgewerkt — start een nieuwe chat (Ctrl/⌘+N) om het te laten ingaan',
      defaultsTo: label => `Standaard is ${label}.`,
      change: 'Wijzigen',
      choose: 'Kiezen',
      clear: 'Wissen',
      notSet: 'Niet ingesteld',
      failedLoad: 'Gearchiveerde sessies konden niet worden geladen',
      unarchiveFailed: 'Herstellen uit archief mislukt',
      deleteFailed: 'Verwijderen mislukt',
      updateDirFailed: 'Standaardmap kon niet worden bijgewerkt',
      clearDirFailed: 'Standaardmap kon niet worden gewist'
    },
    toolsets: {
      loadingConfig: 'Configuratie laden',
      savedTitle: 'Inloggegevens opgeslagen',
      savedMessage: key => `${key} bijgewerkt.`,
      removedTitle: 'Inloggegevens verwijderd',
      removedMessage: key => `${key} verwijderd.`,
      failedSave: key => `Opslaan van ${key} mislukt`,
      failedRemove: key => `Verwijderen van ${key} mislukt`,
      failedReveal: key => `Onthullen van ${key} mislukt`,
      removeConfirm: key => `${key} uit .env verwijderen?`,
      set: 'Instellen',
      notSet: 'Niet ingesteld',
      selectedTitle: 'Provider geselecteerd',
      selectedMessage: provider => `${provider} is nu actief.`,
      failedSelect: provider => `Selecteren van ${provider} mislukt`,
      failedLoad: 'Toolconfiguratie kon niet worden geladen',
      noProviderOptions:
        'Deze toolset heeft geen provideropties — schakel deze in en het werkt met je huidige configuratie.',
      noProviders: 'Er zijn momenteel geen providers beschikbaar voor deze toolset.',
      ready: 'Klaar',
      needsSignIn: 'Aanmelden vereist',
      needsSetup: 'Configuratie vereist',
      openamerIncluded: 'Inbegrepen bij een OpenAmer-abonnement — meld je aan bij het OpenAmer Portal om te activeren.',
      openamerAuthNeededTitle: 'Meld je aan bij het OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} is opgeslagen, maar wordt pas geactiveerd nadat je bent aangemeld bij het OpenAmer Portal.`,
      openamerAuthSignIn: 'Aanmelden',
      openamerAuthDoneTitle: 'OpenAmer Portal verbonden',
      openamerAuthDoneMessage: 'Je abonnementsbackends zijn nu actief.',
      openamerAuthFailed: 'Aanmelden bij OpenAmer Portal is niet voltooid',
      noApiKeyRequired: 'Geen API-sleutel vereist.',
      postSetupHint: step =>
        `Deze backend vereist een eenmalige installatie (${step}). Wordt op deze machine uitgevoerd — kan enkele minuten duren.`,
      postSetupInstalledHint: 'Geïnstalleerd. Voer configuratie alleen opnieuw uit als er iets kapot is.',
      postSetupRun: 'Configuratie uitvoeren',
      postSetupRerun: 'Installatie opnieuw uitvoeren',
      postSetupInstalled: 'Geïnstalleerd',
      postSetupRunning: 'Installeren…',
      postSetupStarting: 'Starten…',
      postSetupCompleteTitle: 'Installatie voltooid',
      postSetupCompleteMessage: step => `${step} geïnstalleerd.`,
      postSetupErrorTitle: 'Installatie voltooid met fouten',
      postSetupErrorMessage: step => `Controleer het logboek van ${step}.`,
      postSetupFailed: step => `Kan de installatie van ${step} niet uitvoeren`,
      webSearchActive: backend => `Zoeken: ${backend}`,
      webExtractActive: backend => `Extractie: ${backend}`,
      webCapabilityUnset: 'niet ingesteld',
      webUseForSearch: 'Gebruiken voor zoeken',
      webUseForExtract: 'Gebruiken voor extractie',
      webUsedForSearch: 'Zoekbackend',
      webUsedForExtract: 'Extractiebackend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} verwerkt nu web ${capability}.`,
      failedSelectCapability: provider => `Kan ${provider} niet instellen`,
      loadingModels: 'Modellencatalogus laden...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modellen'}`,
      modelInUse: 'In gebruik',
      modelDefault: 'standaard',
      modelInactiveHint: 'Selecteer eerst deze backend om het model te wijzigen.',
      modelSelectedTitle: 'Model geselecteerd',
      modelSelectedMessage: model => `${model} geldt voor nieuwe sessies.`,
      failedSelectModel: model => `Kan ${model} niet selecteren`,
      terminalBackend: {
        sectionTitle: 'Uitvoeringsbackend',
        loading: 'Uitvoeringsbackends controleren…',
        failedLoad: 'Kan terminalbackends niet laden',
        ready: 'Gereed',
        needsSetup: 'Instelling nodig',
        unavailable: 'Niet beschikbaar',
        inUse: 'In gebruik',
        selectedTitle: 'Backend geselecteerd',
        selectedMessage: backend =>
          `Terminalopdrachten worden nu uitgevoerd via ${backend}. Geldt voor nieuwe sessies.`,
        failedSelect: backend => `Kan ${backend} niet selecteren`,
        needsSetupHint: 'Je kunt deze backend nu selecteren — opdrachten mislukken tot de configuratie is voltooid.'
      }
    },
    customEndpoints: {
      title: 'Aangepaste endpoints',
      delete: 'Endpoint verwijderen',
      emptyTitle: 'Geen aangepaste endpoints',
      emptyDesc: 'Voeg hieronder een OpenAI-compatibel endpoint toe.',
      providerId: 'Aanbieder-ID',
      endpointUrl: 'Endpoint-URL',
      defaultModel: 'Standaardmodel',
      apiKey: 'API-sleutel',
      useForNewChats: 'Gebruiken voor nieuwe chats',
      discover: 'Modellen ontdekken',
      newEndpoint: 'Nieuw endpoint'
    },
    computerUse: {
      checking: 'Computer Use-status controleren…',
      installHint: 'Installeer hieronder de cua-driver-backend om deze machine aan te sturen.',
      screenRecording: 'Schermopname',
      driverHealth: 'Driverstatus',
      ready: 'Computer Use is gereed. Vraag de agent een app vast te leggen en erin rond te klikken.'
    },
    uninstall: {
      dangerZone: 'Gevarenzone',
      confirm: 'Verwijderen bevestigen',
      action: 'OpenAmer verwijderen',
      guiTitle: 'Alleen Chat-GUI verwijderen',
      guiDesc: 'Verwijder deze desktop-app. De OpenAmer-agent, je configuratie en chats blijven allemaal behouden.',
      guiConsequence: 'de desktop-Chat-GUI (deze app en de bijbehorende gegevens)',
      liteTitle: 'GUI + agent verwijderen, mijn gegevens behouden',
      liteDesc:
        'Verwijder de app en de OpenAmer-agent, maar behoud configuratie, chats en geheimen voor een toekomstige herinstallatie.',
      liteConsequence: 'de Chat-GUI en de OpenAmer-agent (configuratie, chats en geheimen blijven behouden)',
      fullTitle: 'Alles verwijderen',
      fullDesc:
        'Verwijder de app, de agent en alle gebruikersgegevens: configuratie, chats, geplande taken, geheimen en logboeken.',
      fullConsequence: 'ALLES - de Chat-GUI, de OpenAmer-agent en al je configuratie, chats, geheimen en logboeken'
    },
    billingUi: {
      threshold: 'Drempelwaarde',
      thresholdAria: 'Drempel voor automatisch aanvullen',
      reloadTo: 'Herladen tot',
      reloadToAria: 'Bedrag voor automatisch herladen tot',
      turnOffQuestion: 'Automatisch aanvullen uitschakelen?',
      turnOff: 'Uitzetten',
      disable: 'Uitschakelen',
      openVerification: 'Verificatiepagina openen',
      dismiss: 'Sluiten',
      waiting: 'Wachten op verificatielink…',
      verifyToContinue: 'Verifieer om door te gaan',
      openPortal: 'Portaal openen',
      currentPlan: 'Huidig abonnement',
      scheduled: 'Gepland',
      downgrade: 'Downgraden',
      backToBilling: 'Terug naar facturering',
      plans: 'Abonnementen',
      noPlans: 'Er zijn nu geen abonnementen beschikbaar om naar over te stappen.',
      tryAgain: 'Opnieuw proberen'
    },
    memoryProvider: {
      loadFailed: error => `Geheugenproviderinstellingen laden mislukt: ${error}`,
      retry: 'Opnieuw proberen',
      loading: 'Geheugenproviderinstellingen laden...',
      settingsTitle: label => `${label}-instellingen`,
      pillSet: label => `${label} ingesteld`,
      pillUnset: label => `${label} niet ingesteld`,
      fullConfig: 'Volledige config…'
    }
  },
  skills: {
    tabSkills: 'Vaardigheden',
    tabToolsets: 'Hulpmiddelen',
    tabMcp: 'MCP',
    tabHub: 'Hub verkennen',
    all: 'Alle',
    searchSkills: 'Vaardigheden zoeken...',
    searchToolsets: 'Hulpmiddelen zoeken...',
    refresh: 'Vaardigheden vernieuwen',
    refreshing: 'Vaardigheden worden vernieuwd…',
    loading: 'Mogelijkheden laden...',
    noSkillsTitle: 'Geen vaardigheden gevonden',
    noSkillsDesc: 'Probeer een bredere zoekopdracht of een andere categorie.',
    noToolsetsTitle: 'Geen toolsets gevonden',
    noToolsetsDesc: 'Probeer een bredere zoekopdracht.',
    noDescription: 'Geen beschrijving.',
    configured: 'Geconfigureerd',
    needsKeys: 'Sleutels nodig',
    visionModelHint:
      'Vision gebruikt je configuratie voor het hulpmodel — het model dat afbeeldingen aankan, wordt daar gekozen, niet per provider hier.',
    visionModelLink: 'Kies vision-model in Instellingen → Modellen',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets ingeschakeld`,
    configureToolset: label => `Configureer ${label}`,
    toggleToolset: label => `Toolset ${label} omschakelen`,
    skillsLoadFailed: 'Vaardigheden laden mislukt',
    toolsetsRefreshFailed: 'Toolsets vernieuwen mislukt',
    skillEnabled: 'Vaardigheid ingeschakeld',
    skillDisabled: 'Vaardigheid uitgeschakeld',
    toolsetEnabled: 'Toolset ingeschakeld',
    toolsetDisabled: 'Toolset uitgeschakeld',
    appliesToNewSessions: name => `${name} geldt voor nieuwe sessies.`,
    failedToUpdate: name => `Kan ${name} niet bijwerken`,
    sortMostUsed: 'Meest gebruikt',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Meest gebruikt',
    sortLeastUsedAsc: '↑ Minst gebruikt',
    enableAll: 'Alles inschakelen',
    disableAll: 'Alles uitschakelen',
    disableUnused: 'Ongebruikte uitschakelen',
    bulkUpdated: count => `Bijgewerkt ${count} ${count === 1 ? 'onderdeel' : 'onderdelen'} voor nieuwe sessies.`,
    bulkNoChange: 'Niets te wijzigen.',
    usageCount: count => `${count}× gebruikt`,
    provenance: {
      agent: 'Geleerd',
      bundled: 'Ingebouwd',
      hub: 'Centrum'
    },
    emptyNoneFound: noun => `Geen ${noun} gevonden`,
    emptyNothingMatches: query => `Niets komt overeen met “${query}”.`,
    emptyNoneAvailable: noun => `Nog geen ${noun} beschikbaar.`,
    changesApplyNewSessions: 'Wijzigingen gelden voor nieuwe sessies.',
    skillUpdated: 'Vaardigheid bijgewerkt',
    edit: 'Bewerken',
    archive: 'Archiveren',
    skillArchivedTitle: 'Vaardigheid gearchiveerd',
    skillArchivedMessage: 'Herstelbaar via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Doorzoek de vaardighedenhub',
      search: 'Zoeken',
      searching: 'Zoeken...',
      connectingHubs: 'Verbinden met vaardighedenhubs...',
      connectedHubs: 'Verbonden hubs:',
      featured: 'Uitgelichte vaardigheden',
      landingHint:
        'Doorzoek de hub om installeerbare vaardigheden te bekijken uit de officiële index, GitHub en communitybronnen.',
      noResults: 'Geen overeenkomende vaardigheden gevonden in de hub.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultaat' : 'resultaten'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Time-out: ${sources}`,
      installed: 'Geïnstalleerd',
      install: 'Installeren',
      installing: 'Bezig met installeren...',
      uninstall: 'Deïnstalleren',
      uninstalling: 'Bezig met deïnstalleren...',
      updateAll: 'Update geïnstalleerd',
      updating: 'Bijwerken...',
      preview: 'Voorbeeld',
      scan: 'Scannen',
      scanning: 'Bezig met scannen...',
      close: 'Sluiten',
      files: 'Bestanden',
      noReadme: 'Deze skill heeft geen SKILL.md-voorbeeld.',
      trust: {
        builtin: 'ingebouwd',
        trusted: 'vertrouwd',
        community: 'gemeenschap'
      },
      verdictSafe: 'Veilig',
      verdictCaution: 'Voorzichtig',
      verdictDangerous: 'Gevaarlijk',
      policyAllow: 'Installatie toegestaan',
      policyAsk: 'Beoordelen vóór installatie',
      policyBlock: 'Installatie geblokkeerd door beleid',
      findings: count => `${count} ${count === 1 ? 'bevinding' : 'bevindingen'}`,
      noFindings: 'Geen beveiligingsbevindingen.',
      installStarted: name => `Bezig met installeren ${name}...`,
      uninstallStarted: name => `Bezig met deïnstalleren ${name}...`,
      updateStarted: 'Geïnstalleerde skills bijwerken...',
      actionFailed: 'Skill-actie mislukt',
      actionLog: 'Actielogboek',
      loadFailed: 'Vaardighedenhub laden mislukt',
      previewFailed: 'Vaardigheidsvoorbeeld mislukt',
      scanFailed: 'Beveiligingsscan mislukt',
      searchFailed: 'Zoeken in hub mislukt'
    },
    tabPlugins: 'Plug-ins',
    searchPlugins: 'Zoek plugins...',
    pluginsCount: n => `${n} plug-ins`,
    pluginsEmptyTitle: 'Geen plugins gevonden',
    pluginsEmptyDesc:
      'Installeer er een via een Git-repository hierboven — agent-plugins blijven inactief tot ze zijn ingeschakeld.',
    pluginsNoMatch: 'Geen plugin komt overeen met deze zoekopdracht',
    pluginsLoadFailed: 'Plugins konden niet worden geladen',
    pluginsInstall: 'Installeren',
    pluginsInstallOk: name => `Plugin "${name}" geïnstalleerd`,
    pluginsInstallFailed: 'Installatie mislukt',
    pluginsInstallPlaceholder: 'eigenaar/repo of https://github.com/eigenaar/repo',
    pluginsRescan: 'Opnieuw scannen',
    pluginsRescanFailed: 'Opnieuw scannen mislukt',
    pluginsStatusDisabled: 'uitgeschakeld',
    pluginsStatusEnabled: 'ingeschakeld',
    pluginsSearchFailed: 'GitHub-zoekopdracht mislukt',
    pluginsDiscoverAction: query => `Zoek op GitHub naar "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositories getagd met openamer-plugin voor "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Niets op GitHub voor "${query}" — de zoekopdracht vindt alleen repositories met het openamer-plugin topic, en niet-geauthenticeerde GitHub-zoekopdrachten zijn beperkt. Installeer in plaats daarvan een exacte eigenaar/repo hierboven.`,
    pluginsStatusInactive: 'inactief',
    pluginsToggleFailed: 'Pluginstatus kon niet worden gewijzigd'
  },
  starmap: {
    title: 'Geheugengraaf',
    subtitle: (nodes, clusters) => `${nodes} vaardigheden in ${clusters} categorieën`,
    close: 'Geheugengraaf sluiten',
    refresh: 'Vernieuwen',
    memory: 'Geheugen',
    filterAll: 'Alle',
    filterUsed: 'Gebruikt',
    filterLearned: 'Geleerd',
    viewGraph: 'Graaf',
    loadFailed: 'Geheugengraaf laden mislukt',
    loading: 'Laden…',
    emptyTitle: 'Nog niets geleerd',
    emptyDesc: 'Naarmate OpenAmer vaardigheden en herinneringen voor je werk opbouwt, verschijnen ze hier.',
    share: 'Kaart delen',
    shareHint:
      'Kopieer de code om deze kaart te delen, of plak er een om te laden. Alleen de lay-out wordt meegenomen, niet je geheugen- of vaardigheidstekst.',
    shareTitle: 'Kaart importeren/exporteren',
    sharePlaceholder: 'Plak een kaartcode…',
    copy: 'Kaartcode kopiëren',
    copied: 'Gekopieerd!',
    importMap: 'Kaart importeren',
    importBtn: 'Laden',
    importEmpty: 'Plak een kaartcode om deze te laden.',
    importSuccess: nodes => `Kaart geladen met ${nodes} ${nodes === 1 ? 'knooppunt' : 'knooppunten'}.`,
    importedBadge: 'geïmporteerde kaart',
    resetToMine: 'Terug naar mijn kaart'
  },
  agents: {
    close: 'Agents sluiten',
    title: 'Boom genereren',
    subtitle: 'Live subagentactiviteit voor de huidige beurt.',
    emptyTitle: 'Geen live subagents',
    emptyDesc: 'Wanneer een beurt werk delegeert, streamen onderliggende agents hun voortgang hier.',
    running: 'Bezig',
    failed: 'Mislukt',
    done: 'Klaar',
    streaming: 'Streamen',
    files: 'Bestanden',
    moreFiles: count => `+${count} meer bestanden`,
    delegation: index => `Delegatie ${index}`,
    workers: count => `${count} werkers`,
    workersActive: count => `${count} actief`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenten'}`,
    activeCount: count => `${count} actief`,
    failedCount: count => `${count} mislukt`,
    toolsCount: count => `${count} hulpmiddelen`,
    filesCount: count => `${count} bestanden`,
    updatedAgo: age => `bijgewerkt ${age}`,
    ageNow: 'nu',
    ageSeconds: seconds => `${seconds}s geleden`,
    ageMinutes: minutes => `${minutes}m geleden`,
    ageHours: hours => `${hours}u geleden`,
    ageDays: days => `${days}d geleden`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Opdrachtcentrum sluiten',
    paletteTitle: 'Opdrachtenpalet',
    back: 'Terug',
    searchPlaceholder: 'Sessies, weergaven en acties zoeken',
    goTo: 'Ga naar',
    goToSession: 'Ga naar sessie',
    branches: 'Takken',
    commands: 'Opdrachten',
    startInBranch: branch => `Nieuw gesprek in ${branch}`,
    commandCenter: 'Opdrachtcentrum',
    appearance: 'Weergave',
    settings: 'Instellingen',
    changeTheme: 'Thema wijzigen',
    changeColorMode: 'Kleurmodus wijzigen…',
    pets: {
      title: 'Huisdieren',
      placeholder: 'Huisdieren zoeken…',
      loading: 'Petdex-galerij laden…',
      error: 'Kon de petdex-galerij niet bereiken.',
      staleBackend: 'Herstart OpenAmer om huisdieren te gebruiken — de backend is ouder dan deze functie.',
      empty: 'Geen passende huisdieren.',
      turnOff: 'Uitzetten',
      turnOn: 'Aanzetten',
      installed: 'Geïnstalleerd',
      generatedTag: 'Gegenereerd',
      adoptFailed: 'Kon dat huisdier niet adopteren.',
      toggleFailed: 'Kon het huisdier niet aan/uitzetten.',
      noneAvailable: 'Geen huisdieren beschikbaar — kies er hieronder een om te installeren.'
    },
    generatePet: {
      title: 'Genereer een huisdier',
      placeholder: 'Beschrijf een huisdier om te genereren…',
      promptHint: 'Typ een beschrijving en druk op Enter om vier looks te schetsen.',
      readyHint: 'Druk op Enter om vier looks te schetsen op basis van je beschrijving.',
      generate: 'Genereren',
      generating: 'Genereren…',
      retry: 'Opnieuw proberen',
      hatch: 'Laat uitkomen',
      spawning: 'Uitkomen…',
      hatching: 'Je huisdier laten uitkomen…',
      hatchingSub: 'Het tot leven brengen…',
      hatched: 'Het is uitgekomen!',
      hatchRow: (_state, done, total) => `Frame ${done} van ${total} schetsen…`,
      hatchComposing: 'Het in elkaar zetten…',
      hatchSaving: 'Bijna klaar…',
      namePlaceholder: 'Geef je huisdier een naam',
      staleBackend: 'Werk OpenAmer bij om huisdieren te genereren.',
      backgroundHint: 'Je kunt dit sluiten — OpenAmer laat het weten zodra het klaar is.',
      slowProviderHint: 'Dit kan enkele minuten duren',
      remix: 'Opnieuw mixen',
      remixConfirmTitle: 'Deze look opnieuw mixen?',
      remixConfirmBody:
        'Hiermee genereer je een nieuwe set concepten met deze als startpunt. Dit kan enkele minuten duren.',
      genericError: 'Genereren mislukt — probeer het opnieuw of kies een suggestie.',
      referenceImageTooLarge: 'Referentieafbeelding is te groot. Gebruik er een onder 16 MB.',
      referenceImageInvalid: 'Kon die referentieafbeelding niet lezen. Probeer een PNG, JPG, WebP of GIF.',
      adopt: 'Adopteren',
      startOver: 'Opnieuw beginnen'
    },
    installTheme: {
      title: 'Thema installeren…',
      pageTitle: 'Thema installeren',
      placeholder: 'Zoek in de VS Code Marketplace...',
      loading: 'Marketplace doorzoeken...',
      error: 'Kon de Marketplace niet bereiken.',
      empty: "Geen overeenkomende thema's.",
      install: 'Installeren',
      installing: 'Installeren...',
      installed: 'Geïnstalleerd',
      installs: count => `${count} installaties`
    },
    settingsFields: 'Instellingenvelden',
    mcpServers: 'MCP-servers',
    archivedChats: 'Gearchiveerde chats',
    sections: {
      maintenance: 'Onderhoud',
      sessions: 'Sessies',
      system: 'Systeem',
      usage: 'Gebruik'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiek, back-ups, curator en geheugengegevens',
      sessions: 'Zoek en beheer sessies',
      system: 'Status, logboeken en systeemacties',
      usage: 'Token-, kosten- en vaardigheidsactiviteit in de loop van de tijd'
    },
    nav: {
      newChat: {
        title: 'Nieuwe sessie',
        detail: 'Start een nieuwe sessie'
      },
      settings: {
        title: 'Instellingen',
        detail: 'Configureer OpenAmer voor desktop'
      },
      skills: {
        title: 'Capaciteiten',
        detail: 'Vaardigheden, hulpmiddelen en MCP-servers'
      },
      messaging: {
        title: 'Berichten',
        detail: 'Stel Telegram, Slack, Discord en meer in'
      },
      artifacts: {
        title: 'Artefacten',
        detail: 'Blader door gegenereerde uitvoer'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessiepaneel',
        detail: 'Zoek, zet vast en beheer sessies'
      },
      system: {
        title: 'Systeempaneel',
        detail: 'Gatewaystatus, logboeken, herstarten/updaten'
      },
      usage: {
        title: 'Gebruikspaneel',
        detail: 'Token-, kosten- en vaardigheidsactiviteit'
      }
    },
    providerNavigate: 'Navigeren',
    providerSessions: 'Sessies',
    refresh: 'Vernieuwen',
    refreshing: 'Vernieuwen...',
    noResults: 'Geen overeenkomende resultaten gevonden.',
    pinSession: 'Sessie vastzetten',
    unpinSession: 'Sessie losmaken',
    exportSession: 'Sessie exporteren',
    deleteSession: 'Sessie verwijderen',
    noSessions: 'Nog geen sessies.',
    gatewayRunning: 'Berichtengateway actief',
    gatewayStopped: 'Berichtengateway gestopt',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Actieve sessies ${count}`,
    restartGateway: 'Gateway herstarten',
    gatewayRestartFailed: 'Gateway herstarten mislukt.',
    updateOpenAmer: 'OpenAmer bijwerken',
    actionRunning: 'actief',
    actionDone: 'gereed',
    actionFailed: 'mislukt',
    actionStartedWaiting: 'Actie gestart, wachten op status...',
    loadingStatus: 'Status laden...',
    recentLogs: 'Recente logboeken',
    noLogs: 'Nog geen logboeken geladen.',
    days: count => `${count}d`,
    statSessions: 'Sessies',
    statApiCalls: 'API-aanroepen',
    statTokens: 'Tokens in/uit',
    statCost: 'Gesch. kosten',
    actualCost: cost => `werkelijk ${cost}`,
    loadingUsage: 'Gebruik laden...',
    noUsage: period => `Geen gebruik in de afgelopen ${period} dagen.`,
    retry: 'Opnieuw',
    dailyTokens: 'Dagelijkse tokens',
    input: 'invoer',
    output: 'uitvoer',
    noDailyActivity: 'Geen dagelijkse activiteit.',
    topModels: 'Topmodellen',
    noModelUsage: 'Nog geen modelgebruik.',
    topSkills: 'Topvaardigheden',
    noSkillActivity: 'Nog geen vaardigheidsactiviteit.',
    actions: count => `${count} acties`,
    logFile: 'Logbestand',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Logregels filteren...',
    maintenance: {
      runOps: 'Diagnostiek',
      doctor: 'Diagnose uitvoeren',
      doctorDesc: 'Controleer de installatie, configuratie en providers',
      securityAudit: 'Beveiligingsaudit',
      securityAuditDesc: 'Scan configuratie en vaardigheden op risicovolle instellingen',
      backup: 'Back-up maken',
      backupDesc: 'Zip configuratie, herinneringen, vaardigheden en sessies',
      debugShare: 'Foutopsporing delen',
      debugShareDesc: 'Upload een geredigeerd rapport + logs, krijg deelbare links (automatisch verwijderd na 6 uur)',
      debugShareRunning: 'Debugrapport uploaden...',
      debugShareLinks: 'Deellinks',
      debugShareFailed: 'Debug delen mislukt',
      copyLink: 'Link kopiëren',
      linkCopied: 'Link gekopieerd',
      curator: 'Vaardigheidsbeheerder',
      curatorDesc: 'Achtergrondcontrole die verouderde, door de agent gemaakte vaardigheden archiveert',
      curatorPaused: 'Gepauzeerd',
      curatorActive: 'Actief',
      curatorDisabled: 'Uitgeschakeld',
      curatorLastRun: when => `Laatst uitgevoerd ${when}`,
      curatorNeverRan: 'Nooit uitgevoerd',
      pause: 'Pauzeren',
      resume: 'Hervatten',
      runNow: 'Nu uitvoeren',
      memoryData: 'Geheugengegevens',
      memoryDataDesc: 'Ingebouwde geheugenbestanden die in elke sessie worden geïnjecteerd',
      memoryProvider: name => `Actieve provider: ${name}`,
      builtinMemory: 'ingebouwd',
      memoryFile: 'Agentgeheugen (MEMORY.md)',
      userFile: 'Gebruikersprofiel (USER.md)',
      bytes: size => size,
      empty: 'leeg',
      resetMemory: 'Geheugen resetten',
      resetUser: 'Profiel resetten',
      resetAll: 'Beide resetten',
      resetConfirm: target => `${target} verwijderen? Dit kan niet ongedaan worden gemaakt.`,
      resetDone: files => `${files} verwijderd.`,
      resetFailed: 'Geheugenreset mislukt',
      actionStarted: name => `${name} gestart — log volgen...`,
      actionFailed: name => `${name} kon niet starten`,
      running: 'Bezig...',
      viewLog: 'Actielogboek'
    }
  },
  messaging: {
    search: 'Berichten zoeken...',
    loading: 'Berichtenplatforms laden...',
    loadFailed: 'Berichtenplatforms laden mislukt',
    states: {
      connected: 'Verbonden',
      connecting: 'Verbinden',
      disabled: 'Uitgeschakeld',
      fatal: 'Fout',
      gateway_stopped: 'Berichtengateway gestopt',
      not_configured: 'Instelling nodig',
      pending_restart: 'Herstart nodig',
      retrying: 'Opnieuw proberen',
      startup_failed: 'Opstarten mislukt'
    },
    unknown: 'Onbekend',
    hintPendingRestart: 'Herstart de gateway via de statusbalk om deze wijziging toe te passen.',
    hintGatewayStopped: 'Start de gateway via de statusbalk om te verbinden.',
    credentialsSet: 'Inloggegevens ingesteld',
    needsSetup: 'Instelling nodig',
    gatewayStopped: 'Berichtengateway gestopt',
    getCredentials: 'Inloggegevens ophalen',
    openSetupGuide: 'Installatiehandleiding openen',
    required: 'Vereist',
    recommended: 'Aanbevolen',
    advanced: count => `Geavanceerd (${count})`,
    noTokenNeeded:
      'Dit platform heeft hier geen token nodig. Gebruik de installatiehandleiding hierboven en schakel het hieronder in.',
    enabled: 'Ingeschakeld',
    disabled: 'Uitgeschakeld',
    unsavedChanges: 'Niet-opgeslagen wijzigingen',
    saving: 'Opslaan...',
    saveChanges: 'Wijzigingen opslaan',
    saved: 'Opgeslagen',
    replaceValue: 'Huidige waarde vervangen',
    openDocs: 'Documentatie openen',
    clearField: key => `${key} wissen`,
    enableAria: name => `${name} inschakelen`,
    disableAria: name => `${name} uitschakelen`,
    platformEnabled: name => `${name} ingeschakeld`,
    platformDisabled: name => `${name} uitgeschakeld`,
    restartToApply: 'Deze wijziging wordt van kracht na een herstart van de gateway.',
    setupSaved: name => `${name}-configuratie opgeslagen`,
    restartToReconnect: 'Nieuwe inloggegevens worden van kracht na een herstart van de gateway.',
    keyCleared: key => `${key} gewist`,
    setupUpdated: name => `${name}-configuratie is bijgewerkt.`,
    failedUpdate: name => `Bijwerken mislukt ${name}`,
    failedSave: name => `Opslaan mislukt ${name}`,
    failedClear: key => `Wissen mislukt ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Robotsleutel',
        help: 'Maak een bot aan met @BotFather en plak daarna de token die je krijgt.',
        placeholder: 'Plak Telegram-bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Toegestane Telegram-gebruikers-ID's",
        help: "Aanbevolen. Numerieke ID's gescheiden door komma's van @userinfobot. Zonder dit kan iedereen je bot een DM sturen."
      },
      TELEGRAM_PROXY: {
        label: 'URL van tussenliggende server',
        help: 'Alleen nodig op netwerken waar Telegram is geblokkeerd.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Robotsleutel',
        help: 'Maak een applicatie aan in het Discord Developer Portal, voeg een bot toe en plak daarna de token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "Toegestane Discord-gebruikers-ID's",
        help: "Aanbevolen. Discord-gebruikers-ID's gescheiden door komma's."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Antwoordstijl',
        help: 'eerste, alles of uit.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Alle Discord-gebruikers toestaan',
        help: 'Alleen voor ontwikkeling. Indien aan, kan iedereen de bot een DM sturen zonder toestemmingenlijst.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Thuiskanaal-ID',
        help: 'Kanaal waar de bot proactieve berichten verstuurt (cron-uitvoer, herinneringen).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Naam van thuiskanaal',
        help: 'Weergavenaam voor het thuiskanaal in logboeken en statusuitvoer.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Alle iMessage-gebruikers toestaan',
        help: 'Indien aan, wordt de BlueBubbles-toestemmingenlijst overgeslagen.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Alle Mattermost-gebruikers toestaan'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hoofdkanaal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Alle QQ-gebruikers toestaan'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-hoofdkanaal',
        help: 'Standaardkanaal of -groep voor cron-bezorging.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Naam QQ-hoofdkanaal'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-robotsleutel',
        help: 'Gebruik de bottoken uit OAuth & Permissions nadat je je Slack-app hebt geïnstalleerd.',
        placeholder: 'Slack-bottoken plakken'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-apptoken',
        help: 'Gebruik het app-token dat vereist is voor Socket Mode.',
        placeholder: 'Slack-apptoken plakken'
      },
      SLACK_ALLOWED_USERS: {
        label: "Toegestane Slack-gebruikers-ID's",
        help: "Aanbevolen. Door komma's gescheiden Slack-gebruikers-ID's."
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Robotsleutel'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Toegestane gebruikers-ID's",
        help: "Aanbevolen. Door komma's gescheiden Mattermost-gebruikers-ID's."
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Toegangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-gebruikers-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Toegestane Matrix-gebruikers-ID's",
        help: "Aanbevolen. Door komma's gescheiden gebruikers-ID's in de indeling @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bridge-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL van een actieve signal-cli REST-bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefoonnummer',
        help: 'Het nummer dat is geregistreerd bij je signal-cli-bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Toegestane Signal-gebruikers',
        help: "Aanbevolen. Door komma's gescheiden Signal-identificaties."
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp-bridge inschakelen',
        help: 'Automatisch ingesteld door de schakelaar hieronder. Laat ongewijzigd tenzij je weet dat je het nodig hebt.'
      },
      WHATSAPP_MODE: {
        label: 'Bridgemodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Toegestane WhatsApp-gebruikers',
        help: "Aanbevolen. Door komma's gescheiden telefoonnummers of WhatsApp-ID's."
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks zoeken...',
    loading: 'Webhooks laden...',
    loadFailed: 'Webhooks laden mislukt',
    subscriptions: (count: number) => `Abonnementen (${count})`,
    hint: 'Wijzigingen aan abonnementen worden direct herladen zodra de ontvanger draait. Uitgeschakelde abonnementen weigeren inkomende gebeurtenissen.',
    empty: 'Nog geen webhookabonnementen.',
    disabledTitle: 'Webhookontvanger uitgeschakeld',
    disabledBody:
      'Webhooks zijn een eigen gatewayplatform. Schakel ze hier in om inkomende HTTP-gebeurtenissen te accepteren; chatkanalen zijn alleen nodig wanneer een abonnement aflevert aan Telegram, Discord, Slack of een ander kanaal.',
    enable: 'Webhooks inschakelen',
    enabling: 'Inschakelen...',
    enabled: (name: string) => `Ingeschakeld: "${name}"`,
    disabled: (name: string) => `Uitgeschakeld: "${name}"`,
    enableRow: 'Inschakelen',
    disableRow: 'Uitschakelen',
    delete: 'Verwijderen',
    deleting: 'Verwijderen...',
    deleted: 'Webhook verwijderd',
    deleteTitle: 'Webhook verwijderen',
    deleteDescPrefix: 'Dit verwijdert permanent ',
    deleteDescSuffix: '. Dit kan niet ongedaan worden gemaakt.',
    deleteFailed: (name: string) => `Verwijderen van "${name}" mislukt`,
    toggleFailed: (name: string) => `Bijwerken van "${name}" mislukt`,
    newSubscription: 'Nieuw abonnement',
    restarting: 'Gateway wordt herstart...',
    restartNeeded:
      'Webhooks zijn ingeschakeld, maar de gateway moet nog worden herstart voordat de ontvanger online kan komen.',
    restartGateway: 'Gateway herstarten',
    restartingGateway: 'Herstarten...',
    restartFailed: (detail: string) => `Herstarten van gateway mislukt${detail}`,
    enabledRestarting: 'Webhooks ingeschakeld; gateway wordt herstart...',
    all: '(alles)',
    deliverOnly: 'alleen afleveren',
    createdTitle: 'Abonnement aangemaakt',
    createdSecretHint: 'Kopieer het geheim nu — het wordt maar één keer getoond.',
    webhookUrl: 'Webhaak-URL',
    secretOnce: 'Geheim (eenmalig getoond)',
    done: 'Klaar',
    fieldName: 'Naam',
    fieldNamePlaceholder: 'bijv. github-push',
    fieldDescription: 'Beschrijving',
    fieldDescriptionPlaceholder: 'Wat deze webhook doet (optioneel)',
    fieldEvents: 'Gebeurtenissen',
    fieldEventsPlaceholder: 'komma-gescheiden, leeg laten voor alle',
    fieldSkills: 'Vaardigheden',
    fieldSkillsPlaceholder: 'komma-gescheiden vaardigheidsnamen (optioneel)',
    fieldDeliver: 'Afleveren aan',
    fieldDeliverOnly: 'Alleen payload afleveren',
    fieldPrompt: 'Opdracht',
    fieldPromptPlaceholder: 'Instructies voor de agent wanneer deze webhook afgaat (optioneel)',
    nameRequired: 'Naam vereist',
    create: 'Aanmaken',
    creating: 'Aanmaken...',
    created: 'Aangemaakt',
    createFailed: (detail: string) => `Aanmaken mislukt: ${detail}`,
    copy: 'Kopiëren',
    deliverOptions: {
      log: 'Logboek',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'GitHub-opmerking'
    }
  },
  profiles: {
    close: 'Profielen sluiten',
    nameHint: 'Kleine letters, cijfers, koppeltekens en onderstrepingstekens. Moet beginnen met een letter of cijfer.',
    title: 'Profielen',
    count: count => `${count} ${count === 1 ? 'profiel' : 'profielen'}`,
    search: 'Profielen zoeken...',
    loading: 'Profielen laden...',
    newProfile: 'Nieuw profiel',
    allProfiles: 'Alle profielen',
    showAllProfiles: 'Alle profielen tonen',
    switchToProfile: name => `Overschakelen naar ${name}`,
    manageProfiles: 'Profielen beheren…',
    actionsFor: name => `Acties voor ${name}`,
    color: 'Kleur…',
    colorFor: name => `Kleur voor ${name}`,
    setColor: color => `Kleur instellen ${color}`,
    autoColor: 'Automatisch',
    noProfiles: 'Nog geen profielen.',
    selectPrompt: 'Selecteer een profiel om de details te bekijken.',
    refresh: 'Profielen vernieuwen',
    refreshing: 'Profielen worden vernieuwd',
    default: 'standaard',
    skills: count => `${count} ${count === 1 ? 'vaardigheid' : 'vaardigheden'}`,
    env: 'omgeving',
    defaultBadge: 'Standaard',
    rename: 'Hernoemen',
    renameMenu: 'Hernoemen…',
    editSoul: 'SOUL.md bewerken…',
    copySetup: 'Configuratie kopiëren',
    copying: 'Kopiëren...',
    modelLabel: 'Model',
    skillsLabel: 'Vaardigheden',
    notSet: 'Niet ingesteld',
    soulDesc: 'De systeemprompt en persona-instructies die in dit profiel zijn opgenomen.',
    soulOptional: 'optioneel',
    soulPlaceholder: mode => `De systeemprompt / persona voor dit profiel.
Laat dit leeg om de ${mode}-standaard te behouden.`,
    soulPlaceholderCloned: 'gekloond',
    soulPlaceholderEmpty: 'leeg',
    unsavedChanges: 'Niet-opgeslagen wijzigingen',
    loadingSoul: 'SOUL.md laden...',
    emptySoul: 'Lege SOUL.md — begin met het schrijven van de persona...',
    saving: 'Opslaan...',
    saveSoul: 'SOUL.md opslaan',
    deleteTitle: 'Profiel verwijderen?',
    deleteDescPrefix: 'Hiermee verwijdert u ',
    deleteDescMid: ' en verwijdert u de ',
    deleteDescSuffix: ' map. Dit kan niet ongedaan worden gemaakt.',
    deleting: 'Verwijderen...',
    createDesc: 'Profielen zijn onafhankelijke OpenAmer-omgevingen: aparte configuratie, vaardigheden en SOUL.md.',
    nameLabel: 'Naam',
    cloneFrom: 'Klonen van',
    cloneFromNone: 'Geen (leeg)',
    cloneFromDesc: 'Kopieert configuratie, vaardigheden en SOUL.md van het geselecteerde bronprofiel.',
    cloneFromDefault: 'Klonen van standaard',
    cloneFromDefaultDesc: 'Kopieer config, skills en SOUL.md uit je standaardprofiel.',
    invalidName: hint => `Ongeldige naam. ${hint}`,
    nameRequired: 'Naam is vereist.',
    creating: 'Bezig met maken...',
    createAction: 'Profiel maken',
    renameTitle: 'Profiel hernoemen',
    renameDescPrefix: 'Hernoemen werkt de profielmap en eventuele wrapperscripts bij in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nieuwe naam',
    renaming: 'Bezig met hernoemen...',
    created: 'Profiel gemaakt',
    renamed: 'Profiel hernoemd',
    deleted: 'Profiel verwijderd',
    setupCopied: 'Installatieopdracht gekopieerd',
    soulSaved: 'SOUL.md opgeslagen',
    failedLoad: 'Profielen laden mislukt',
    failedDelete: 'Profiel verwijderen mislukt',
    failedCopy: 'Installatieopdracht kopiëren mislukt',
    failedLoadSoul: 'SOUL.md laden mislukt',
    failedSaveSoul: 'SOUL.md opslaan mislukt',
    failedCreate: 'Profiel maken mislukt',
    failedRename: 'Profiel hernoemen mislukt'
  },
  cron: {
    close: 'Cron sluiten',
    title: 'Geplande taken',
    count: count => `${count} ${count === 1 ? 'taak' : 'taken'}`,
    search: 'Cron-taken zoeken...',
    loading: 'Cron-taken laden...',
    states: {
      enabled: 'ingeschakeld',
      scheduled: 'gepland',
      running: 'loopt',
      paused: 'gepauzeerd',
      disabled: 'uitgeschakeld',
      error: 'fout',
      completed: 'voltooid'
    },
    deliveryLabels: {
      local: 'Deze desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Dagelijks',
      weekdays: 'Werkdagen',
      weekly: 'Wekelijks',
      monthly: 'Maandelijks',
      hourly: 'Elk uur',
      'every-15-minutes': 'Elke 15 minuten',
      custom: 'Aangepast'
    },
    scheduleHints: {
      daily: 'Elke dag om 09:00',
      weekdays: 'Maandag t/m vrijdag om 09:00',
      weekly: 'Elke maandag om 09:00',
      monthly: 'De eerste dag van elke maand om 09:00',
      hourly: 'Elk heel uur',
      'every-15-minutes': 'Elke 15 minuten',
      custom: 'Cron-syntaxis of natuurlijke taal'
    },
    days: {
      '0': 'zondag',
      '1': 'maandag',
      '2': 'dinsdag',
      '3': 'woensdag',
      '4': 'donderdag',
      '5': 'vrijdag',
      '6': 'zaterdag',
      '7': 'zondag'
    },
    dayFallback: value => `dag ${value}`,
    everyDayAt: time => `Elke dag om ${time}`,
    weekdaysAt: time => `Op werkdagen om ${time}`,
    everyDayOfWeekAt: (day, time) => `Elke ${day} om ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Maandelijks op dag ${dayOfMonth} om ${time}`,
    topOfHour: 'Elk heel uur',
    everyHourAt: minute => `Elk uur om :${minute}`,
    newCron: 'Nieuwe cron',
    emptyDescNew:
      'Plan een prompt volgens een cron-expressie. OpenAmer voert deze uit en levert de resultaten aan de door jou gekozen bestemming.',
    emptyDescSearch: 'Probeer een bredere zoekopdracht.',
    emptyTitleNew: 'Nog geen geplande taken',
    emptyTitleSearch: 'Geen resultaten',
    last: 'Laatst:',
    next: 'Volgende:',
    noRuns: 'Nog geen uitvoeringen',
    manage: 'Beheren',
    showRuns: 'Uitvoeringen tonen',
    hideRuns: 'Uitvoeringen verbergen',
    runHistory: 'Uitvoeringsgeschiedenis',
    actionsFor: title => `Acties voor ${title}`,
    actionsTitle: 'Cronjob-acties',
    resume: 'Cron hervatten',
    pause: 'Cron pauzeren',
    resumeTitle: 'Hervatten',
    pauseTitle: 'Pauzeren',
    triggerNow: 'Nu uitvoeren',
    edit: 'Cron bewerken',
    deleteTitle: 'Cronjob verwijderen?',
    deleteDescPrefix: 'Hiermee wordt ',
    deleteDescSuffix: ' permanent verwijderd. De job stopt onmiddellijk met uitvoeren.',
    deleting: 'Verwijderen...',
    resumed: 'Cron hervat',
    paused: 'Cron gepauzeerd',
    triggered: 'Cron uitgevoerd',
    deleted: 'Cron verwijderd',
    created: 'Cron aangemaakt',
    updated: 'Cron bijgewerkt',
    failedLoad: 'Kan cronjobs niet laden',
    failedUpdate: 'Kan cronjob niet bijwerken',
    failedTrigger: 'Kan cronjob niet starten',
    failedDelete: 'Kan cronjob niet verwijderen',
    failedSave: 'Kan cronjob niet opslaan',
    editTitle: 'Cronjob bewerken',
    createTitle: 'Nieuwe cronjob',
    editDesc: 'Werk het schema, de prompt of het afleverdoel bij. Wijzigingen gelden bij de volgende uitvoering.',
    createDesc:
      "Plan een prompt om automatisch te laten uitvoeren. Gebruik cron-syntaxis of een natuurlijke zin zoals 'elke 15 minuten'.",
    nameLabel: 'Naam',
    namePlaceholder: 'Ochtendbriefing',
    promptLabel: 'Opdracht',
    promptPlaceholder: 'Vat mijn ongelezen Slack-threads samen en mail me de top 5...',
    frequencyLabel: 'Frequentie',
    deliverLabel: 'Afleveren aan',
    deliverNeedsHomeChannel: 'stel eerst een thuiskanaal in',
    modelLabel: 'Model',
    modelDefault: 'Standaard (globaal model)',
    customScheduleLabel: 'Aangepast schema',
    customPlaceholder: '0 9 * * * of werkdagen om 9 uur',
    customHint: "Cron-expressie, of zinnen zoals 'elk uur' of 'werkdagen om 9 uur'.",
    optional: 'Optioneel',
    promptRequired: 'Prompt is vereist.',
    promptScheduleRequired: 'Prompt en schema zijn vereist.',
    scheduleRequired: 'Schema is vereist.',
    scriptOnlyEditHint: 'Alleen-scripttaak (geen AI-prompt). Taak-id:',
    saveChanges: 'Wijzigingen opslaan',
    createAction: 'Cron aanmaken',
    tabs: {
      jobs: 'Taken',
      blueprints: 'Blauwdrukken'
    },
    blueprints: {
      tab: 'Blauwdrukken',
      startFrom: 'Start vanaf',
      custom: 'Aangepast',
      subtitle: 'Kant-en-klare automatiseringen',
      dialogDesc: 'Vul de details in en plan het in.',
      scheduleIt: 'Inplannen',
      scheduling: 'Inplannen...',
      scheduled: 'Blauwdruk ingepland',
      loading: 'Blauwdrukken laden...',
      failedLoad: 'Kan blauwdrukken niet laden',
      emptyTitle: 'Geen blauwdrukken beschikbaar',
      emptyDesc: 'Er zijn geen automatiseringsblauwdrukken beschikbaar op deze backend.'
    },
    runOk: 'Oké',
    runFailed: 'Mislukt'
  },
  artifacts: {
    search: 'Artefacten zoeken...',
    refresh: 'Artefacten vernieuwen',
    refreshing: 'Artefacten vernieuwen...',
    indexing: 'Recente sessie-artefacten indexeren',
    tabAll: 'Alle',
    tabImages: 'Afbeeldingen',
    tabFiles: 'Bestanden',
    tabLinks: 'Verwijzingen',
    noArtifactsTitle: 'Geen artefacten gevonden',
    noArtifactsDesc: 'Gegenereerde afbeeldingen en bestandsuitvoer verschijnen hier zodra sessies ze opleveren.',
    failedLoad: 'Artefacten laden mislukt',
    openFailed: 'Openen mislukt',
    itemsImage: 'afbeeldingen',
    itemsLink: 'verwijzingen',
    itemsFile: 'bestanden',
    itemsGeneric: 'elementen',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} van ${total}`,
    goToPage: (itemLabel, page) => `Ga naar ${itemLabel} pagina ${page}`,
    colTitleLink: 'Linktitel',
    colTitleFile: 'Naam',
    colTitleDefault: 'Titel / naam',
    colLocationLink: 'URL',
    colLocationFile: 'Pad',
    colLocationDefault: 'Locatie',
    colSession: 'Sessie',
    kindImage: 'afbeelding',
    kindFile: 'bestand',
    kindLink: 'verwijzing',
    chat: 'Gesprek',
    copyUrl: 'URL kopiëren',
    copyPath: 'Pad kopiëren'
  },
  sidebar: {
    nav: {
      'new-session': 'Nieuwe sessie',
      skills: 'Mogelijkheden',
      messaging: 'Berichten',
      artifacts: 'Artefacten'
    },
    searchAria: 'Sessies zoeken',
    searchPlaceholder: 'Sessies zoeken…',
    clearSearch: 'Zoekopdracht wissen',
    noMatch: query => `Geen sessies gevonden voor “${query}”.`,
    results: 'Resultaten',
    pinned: 'Vastgezet',
    sessions: 'Sessies',
    cronJobs: 'Cron-taken',
    groupAriaGrouped: 'Sessies als één lijst tonen',
    groupAriaUngrouped: 'Sessies per werkruimte groeperen',
    showProjects: 'Projecten tonen',
    showSessions: 'Sessies tonen',
    groupTitleGrouped: 'Sessies niet groeperen',
    groupTitleUngrouped: 'Groeperen per werkruimte',
    allPinned: 'Alles hier is vastgezet. Maak een chat los om deze weer bij recente items te tonen.',
    shiftClickHint: 'Shift-klik op een chat om deze vast te zetten',
    noWorkspace: 'Geen werkruimte',
    noProject: 'Geen project',
    projectEmpty: 'Nog geen sessies',
    noSessions: 'Nog geen sessies',
    projects: {
      sectionLabel: 'Projecten',
      newButton: 'Nieuw project',
      createTitle: 'Nieuw project',
      createDesc: 'Geef een werkruimte een naam en voeg een of meer mappen toe.',
      renameTitle: 'Project hernoemen',
      addFolderTitle: 'Map toevoegen',
      namePlaceholder: 'bijv. Skunkworks',
      foldersLabel: 'Mappen',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Waar gaat dit project over? (opgeslagen in IDEA.md)',
      ideaGenerate: 'Idee genereren',
      ideaGenerating: 'Genereren…',
      ideaShuffle: 'Sjablonen shuffelen',
      noFolders: 'Nog geen mappen toegevoegd.',
      addFolder: 'Map toevoegen',
      primaryBadge: 'primair',
      removeFolder: 'Verwijderen',
      create: 'Aanmaken',
      menu: 'Projectacties',
      menuRename: 'Hernoemen',
      menuAppearance: 'Weergave',
      noColor: 'Geen kleur',
      menuAddFolder: 'Map toevoegen',
      menuSetActive: 'Actief maken',
      menuDelete: 'Verwijderen',
      reveal: 'Tonen in map',
      copyPath: 'Pad kopiëren',
      removeFromSidebar: 'Verbergen in zijbalk',
      createFailed: 'Kon project niet aanmaken',
      staleBackend:
        'Werk de OpenAmer-backend bij om projecten aan te maken — je backend is ouder dan deze desktopapp (Instellingen → Updates → Backend).',
      deleteConfirm:
        "Dit verwijdert het opgeslagen project uit OpenAmer. Bestanden, git-repo's en worktrees blijven ongewijzigd.",
      startWork: 'Nieuwe worktree',
      newWorktreeTitle: 'Nieuwe worktree',
      newWorktreeDesc: 'Geef de branch voor deze worktree een naam.',
      branchPlaceholder: 'bijv. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branches zoeken…',
      baseBranchNone: 'Geen branches gevonden',
      startWorkFailed: 'Kon worktree niet aanmaken',
      convertBranch: 'Een branch omzetten…',
      convertBranchTitle: 'Een branch omzetten',
      convertBranchDesc: 'Open uitgecheckte branches of maak een worktree voor een vrije branch.',
      convertBranchPlaceholder: 'Branches zoeken…',
      convertBranchInstead: 'Een bestaande branch omzetten',
      branchOpenExisting: 'openen',
      branchSwitchHome: 'naar home wisselen',
      branchCreateWorktree: 'nieuwe worktree',
      branchesLoading: 'Branches laden…',
      noBranches: 'Geen branches gevonden',
      removeWorktree: 'Worktree verwijderen',
      removeWorktreeFailed: 'Kon worktree niet verwijderen (niet-gecommitte wijzigingen?)',
      removeWorktreeConfirm:
        'Verwijder het uit git (verwijdert de worktree-map; de branch blijft), of verberg alleen de baan in de zijbalk en laat de worktree op schijf staan.',
      removeWorktreeDirty:
        'Deze worktree heeft niet-gecommitte wijzigingen. Geforceerd verwijderen (gooit die wijzigingen weg), of verberg alleen de baan en laat deze op schijf staan.',
      forceRemove: 'Geforceerd verwijderen',
      enter: label => `Openen ${label}`,
      reorder: label => `Herordenen ${label}`,
      toggle: label => `${label}-sessies in-/uitschakelen`,
      back: 'Alle projecten'
    },
    newSessionIn: label => `Nieuwe sessie in ${label}`,
    showMoreIn: (count, label) => `Toon ${count} meer in ${label}`,
    loading: 'Laden…',
    loadMore: 'Meer laden',
    loadCount: step => `Nog ${step} laden`,
    row: {
      pin: 'Vastmaken',
      unpin: 'Losmaken',
      copyId: 'ID kopiëren',
      export: 'Exporteren',
      branchFrom: 'Aftakking',
      rename: 'Naam wijzigen',
      archive: 'Archiveren',
      newWindow: 'Nieuw venster',
      hideTabBar: 'Tabbladbalk verbergen',
      openInNewTab: 'Openen in nieuw tabblad',
      openInSplit: 'Openen in gesplitste weergave',
      copyIdFailed: 'Sessie-ID kopiëren mislukt',
      actionsFor: title => `Acties voor ${title}`,
      sessionActions: 'Sessieacties',
      sessionRunning: 'Sessie actief',
      needsInput: 'Je invoer nodig',
      waitingForAnswer: 'Wacht op je antwoord',
      finishedUnread: 'Voltooid — ongelezen',
      backgroundRunning: 'Achtergrondtaak actief',
      handoffOrigin: platform => `Overgedragen van ${platform}`,
      ownedByProfile: profile => `Profiel: ${profile}`,
      renamed: 'Hernoemd',
      renameFailed: 'Hernoemen mislukt',
      renameTitle: 'Sessie hernoemen',
      renameDesc: 'Geef deze chat een onthoudbare titel. Laat leeg om te wissen.',
      untitledPlaceholder: 'Ongetitelde sessie',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'nu',
      ageDay: 'd',
      ageHour: 'u',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Eerder vandaag',
      yesterday: 'Gisteren',
      thisWeek: 'Eerder deze week',
      lastWeek: 'Vorige week',
      thisMonth: 'Eerder deze maand'
    }
  },
  composer: {
    message: 'Bericht',
    wakingProfile: profile => `Wekken van ${profile}…`,
    placeholderStarting: 'OpenAmer starten...',
    placeholderReconnecting: 'Opnieuw verbinden met OpenAmer…',
    placeholderFollowUp: 'Vervolgvraag sturen',
    newSessionPlaceholders: [
      'Wat gaan we bouwen?',
      'Geef OpenAmer een taak',
      'Waar denk je aan?',
      'Beschrijf wat je nodig hebt',
      'Wat zullen we aanpakken?',
      'Vraag alles',
      'Begin met een doel'
    ],
    followUpPlaceholders: [
      'Stuur een vervolgbericht',
      'Voeg meer context toe',
      'Verfijn het verzoek',
      'Wat nu?',
      'Ga door',
      'Ga nog verder',
      'Pas aan of ga door'
    ],
    startVoice: 'Start spraakgesprek',
    queueMessage: 'Bericht in wachtrij',
    steer: 'Stuur de huidige uitvoering',
    stop: 'Stoppen',
    send: 'Verzenden',
    speaking: 'Spreekt',
    transcribing: 'Transcriberen',
    thinking: 'Denkt na',
    muted: 'Gedempt',
    listening: 'Luistert',
    muteMic: 'Microfoon dempen',
    unmuteMic: 'Microfoon dempen opheffen',
    stopListening: 'Stop met luisteren en verzend',
    stopShort: 'Stoppen',
    endConversation: 'Spraakgesprek beëindigen',
    endShort: 'Beëindigen',
    stopDictation: 'Dictee stoppen',
    transcribingDictation: 'Dictee transcriberen',
    voiceDictation: 'Spraakdictee',
    speakReplies: 'Antwoorden hardop voorlezen',
    stopSpeakingReplies: 'Stop met hardop voorlezen van antwoorden',
    lookupLoading: 'Opzoeken…',
    lookupNoMatches: 'Geen resultaten.',
    lookupTry: 'Probeer',
    lookupOr: 'of',
    commonCommands: 'Veelvoorkomende opdrachten',
    hotkeys: 'Sneltoetsen',
    helpFooter: 'opent het volledige paneel · backspace sluit',
    commandDescs: {
      '/help': 'volledige lijst met opdrachten + sneltoetsen',
      '/clear': 'start een nieuwe sessie',
      '/resume': 'hervat een eerdere sessie',
      '/details': 'beheer detailniveau van transcript',
      '/copy': 'kopieer selectie of laatste assistentbericht',
      '/quit': 'openamer afsluiten'
    },
    hotkeyDescs: {
      'composer.mention': "referentiebestanden, mappen, URL's, git",
      'composer.slash': 'slashopdrachtenpalet',
      'composer.help': 'deze snelle hulp (verwijderen om te sluiten)',
      'composer.sendNewline': 'verzenden · Shift+Enter voor nieuwe regel',
      'composer.sendQueued': 'volgende beurt in wachtrij verzenden',
      'keybinds.openPanel': 'alle sneltoetsen',
      'composer.cancel': 'popover sluiten · uitvoering annuleren',
      'composer.history': 'popover / geschiedenis wisselen'
    },
    attachUrlTitle: 'Een URL toevoegen',
    attachUrlDesc: 'OpenAmer haalt de pagina op en neemt deze op als context voor deze beurt.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Volledige URL invoeren, bijv. ',
    attach: 'Toevoegen',
    queued: count => `${count} In wachtrij`,
    queuedPaused: count => `${count} In wachtrij — gepauzeerd`,
    attachmentOnly: 'Beurt met alleen bijlage',
    emptyTurn: 'Lege beurt',
    attachments: count => `${count} ${count === 1 ? 'bijlage' : 'bijlagen'}`,
    editingInComposer: 'Bewerken in opstelveld',
    editingQueuedInComposer: 'Beurt in wachtrij bewerken in opstelveld',
    queueEdit: 'Bewerken',
    queueSendNext: 'Volgende',
    queueSend: 'Verzenden',
    queueDelete: 'Verwijderen',
    queueResume: 'Hervatten',
    queueResumeTip: 'Gepauzeerd door Stop — hervat het verzenden van de beurten in de wachtrij',
    queueStuckTitle: 'Bericht in wachtrij niet verzonden',
    queueStuckBody:
      'Een beurt in de wachtrij kon steeds niet worden verzonden. Deze staat nog in de wachtrij — probeer opnieuw te verzenden.',
    previewUnavailable: 'Voorbeeld niet beschikbaar',
    previewLabel: label => `Voorbeeld ${label}`,
    couldNotPreview: label => `Kan ${label} niet voorvertonen`,
    removeAttachment: label => `Verwijder ${label}`,
    dictating: 'Dicteren',
    preparingAudio: 'Audio voorbereiden',
    speakingResponse: 'Antwoord uitspreken',
    readingAloud: 'Hardop voorlezen',
    themeSuggestions: "Suggesties voor desktopthema's",
    noMatchingThemes: "Geen overeenkomende thema's.",
    themeTryPre: 'Probeer ',
    themeTryPost: '.',
    attachLabel: 'Bijvoegen',
    files: 'Bestanden…',
    folder: 'Map…',
    images: 'Afbeeldingen…',
    pasteImage: 'Afbeelding plakken',
    url: 'URL…',
    promptSnippets: 'Promptfragmenten…',
    tipPre: 'Tip: typ ',
    tipPost: ' om inline naar bestanden te verwijzen.',
    snippetsTitle: 'Promptfragmenten',
    snippetsDesc: 'Kies een startprompt voor in de composer.',
    dropFiles: 'Sleep bestanden om toe te voegen',
    dropSession: 'Sleep om deze chat te koppelen',
    snippets: {
      codeReview: {
        label: 'Codebeoordeling',
        description: 'Controleer de huidige wijziging op regressies, gemiste randgevallen en ontbrekende tests.',
        text: 'Controleer dit op bugs, regressies en ontbrekende tests.'
      },
      implementationPlan: {
        label: 'Implementatieplan',
        description: 'Schets een aanpak voordat je code aanpast, zodat de diff gericht blijft.',
        text: 'Maak eerst een beknopt implementatieplan voordat je code wijzigt.'
      },
      explainThis: {
        label: 'Leg dit uit',
        description: 'Loop door hoe de geselecteerde code werkt en link naar de belangrijkste bestanden.',
        text: 'Leg uit hoe dit werkt en wijs me de belangrijkste bestanden.'
      }
    },
    promptLab: {
      title: 'Prompt-lab',
      description: 'Zoek, blader op onderwerp of sla je eigen prompts op.',
      searchPlaceholder: 'Prompts zoeken',
      saved: 'Opgeslagen prompts',
      savedEmpty: 'Nog geen opgeslagen prompts',
      topicsTitle: 'Onderwerpen',
      showLess: 'Minder tonen',
      showMore: 'Meer tonen',
      filterAll: 'Alles',
      filterCore: 'OpenAmer',
      filterOwn: 'Mijn',
      empty: 'Geen prompts gevonden',
      emptyHint: 'Kies een ander onderwerp of wis de zoekopdracht.',
      newPrompt: 'Nieuwe prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompttekst met [placeholders]',
      savePrompt: 'Prompt opslaan',
      cancelPrompt: 'Annuleren',
      bookmark: 'Prompt bookmarken',
      unsavePrompt: 'Bookmark verwijderen',
      removePrompt: 'Prompt verwijderen',
      suggestedByCore: 'Gesuggereerd door OpenAmer',
      createdByYou: 'Door jou gemaakt',
      insertHint: 'op een prompt voegt deze in de editor in',
      topics: {
        analyze: 'Analyseren',
        ask: 'Vraag',
        assist: 'Help',
        followUp: 'Vervolg',
        code: 'Code',
        create: 'Maak',
        edit: 'Bewerk',
        learn: 'Leer',
        optimize: 'Optimaliseer',
        personalize: 'Personaliseer',
        prepare: 'Bereid voor',
        troubleshoot: 'Los problemen op'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vergelijk AI-ondersteunde analyse met handmatige analyse voor [purpose]: sterke punten, blinde vlekken en welke methode in welk geval wint.',
          title: 'Vergelijk AI met handmatige analyse'
        },
        'compare-options': {
          body: 'Zet de voor- en nadelen van [Option A] en [Option B] voor [project] tegen dezelfde criteria op een rij en beveel er één aan met de reden.',
          title: 'Weeg opties A en B af'
        },
        'compare-history': {
          body: 'Vergelijk hoe [projects or approaches] presteerden over [time range] en haal de lessen eruit die nog steeds gelden.',
          title: 'Vergelijk prestaties uit het verleden'
        },
        'summarize-differences': {
          body: 'Vat de belangrijkste verschillen tussen [tool 1] en [tool 2] voor [use case] samen in een tabel: capaciteit, kosten, inspanning, risico.',
          title: 'Vat toolverschillen samen'
        },
        'root-cause': {
          body: 'Analyseer [symptom] en scheid de oorzaak van het neveneffect. Noem bij elke hypothese de check die deze zou weerleggen.',
          title: 'Scheid oorzaak van symptoom'
        },
        'measure-claim': {
          body: 'Mijn bewering is [claim]. Bepaal de exacte meting die deze zou bewijzen of weerleggen, voer die uit en rapporteer het getal.',
          title: 'Maak van een bewering een meting'
        },
        'clarify-scope': {
          body: 'Voordat je [task] uitvoert, stel me de vijf vragen waarvan de antwoorden het ontwerp het meest zouden veranderen.',
          title: 'Verhelder voordat je bouwt'
        },
        'challenge-assumptions': {
          body: 'Som alle aannames op die dit plan over [area] maakt. Markeer welke geverifieerd zijn en welke gissingen.',
          title: 'Leg verborgen aannames bloot'
        },
        'whats-missing': {
          body: 'Wat ontbreekt hier om [goal] afgerond te noemen? Noem hiaten in bewijs, tests, documentatie en foutafhandeling afzonderlijk.',
          title: 'Wat ontbreekt er nog'
        },
        'decision-record': {
          body: 'Schrijf een kort beslissingsrecord voor [decision]: context, overwogen opties, keuze, gevolgen en wat het zou terugdraaien.',
          title: 'Schrijf een beslissingsrecord'
        },
        'second-opinion': {
          body: 'Treed op als sceptische beoordelaar van [plan or code]. Waar verwacht je dat het als eerste breekt, en wat is de goedkoopste bescherming daartegen?',
          title: 'Vraag een tweede mening'
        },
        'plan-my-day': {
          body: 'Sorteer het openstaande werk in dit project op impact en kies de drie dingen die ik vandaag moet doen, met de reden voor elk.',
          title: 'Plan mijn dag'
        },
        'summarize-thread': {
          body: 'Vat dit gesprek samen: genomen besluiten, open vragen en wat er hierna gebeurt. Houd het onder 150 woorden.',
          title: 'Vat deze discussie samen'
        },
        'draft-reply': {
          body: 'Stel een antwoord op [message] op in mijn eigen stijl: kort, feitelijk, zonder opvulling. Noem het ene punt dat ik nog van hen nodig heb.',
          title: 'Stel een antwoord op'
        },
        checklist: {
          body: 'Zet [goal] om in een geordende checklist met een verificatiestap per item, zodat niets als afgerond kan worden gemarkeerd zonder bewijs.',
          title: 'Zet dit om in een checklist'
        },
        'meeting-notes': {
          body: 'Zet deze notities om in actiepunten met eigenaar en volgende stap en som daarna op wat nog onbeslist is.',
          title: 'Notities naar acties'
        },
        'resume-work': {
          body: 'Lees de huidige staat van dit project en vertel me precies waar we zijn gestopt, wat geverifieerd is en de eerstvolgende stap.',
          title: 'Hervat waar we zijn gestopt'
        },
        'find-open-todos': {
          body: 'Zoek in dit project naar TODO, FIXME en half afgemaakte codepaden en rangschik ze daarna op risico als ze ongemoeid blijven.',
          title: 'Vind openstaande punten'
        },
        'recap-session': {
          body: 'Vat de laatste sessie over [topic] samen: wat er op schijf is gewijzigd, wat alleen is beweerd en wat nog bewijs nodig heeft.',
          title: 'Vat de laatste sessie samen'
        },
        'catch-up-changes': {
          body: 'Laat me zien wat er in deze repo is gewijzigd sinds [date or commit] en scheid gedragswijzigingen van refactors en opmaak.',
          title: 'Wijzigingen inhalen'
        },
        'restore-context': {
          body: 'Bouw mijn context voor [task] opnieuw op vanuit de repo en de notities: wat het doet, hoe het wordt getest en waar het meestal stukloopt.',
          title: 'Mijn context herstellen'
        },
        'code-review': {
          body: 'Beoordeel de huidige wijziging op regressies, weggevallen randgevallen en ontbrekende tests. Rapporteer bevindingen op ernst, met bestand en regel.',
          title: 'Codereview'
        },
        'implementation-plan': {
          body: "Schrijf een kort implementatieplan voordat je code aanraakt: bestanden, volgorde van wijzigingen, risico's en hoe elke stap wordt geverifieerd.",
          title: 'Implementatieplan'
        },
        'explain-this': {
          body: 'Leg uit hoe dit werkt en wijs me de belangrijkste bestanden: startpunt, datastroom en het niet-vanzelfsprekende deel.',
          title: 'Leg deze code uit'
        },
        'write-tests': {
          body: 'Schrijf de tests die deze wijziging mist, inclusief een die faalt vóór de fix. Voer ze uit en toon de uitvoer.',
          title: 'Schrijf de ontbrekende tests'
        },
        'find-bug': {
          body: 'Zoek uit waarom [symptom] optreedt. Vorm één hypothese per keer, bewijs of weerleg die met een meting en wijzig pas daarna code.',
          title: 'Vind de bug'
        },
        'tighten-diff': {
          body: 'Reduceer deze wijziging tot de kleinste diff die het probleem oplost. Noem wat je weglaat en waarom.',
          title: 'Houd de diff klein'
        },
        'scaffold-feature': {
          body: 'Bouw [feature] van begin tot eind op: datamodel, startpunt, tests en documentatie. Noem elk bestand dat je maakt.',
          title: 'Bouw een functie op'
        },
        'write-readme': {
          body: 'Schrijf een README voor dit project: wat het doet, hoe je het uitvoert, hoe je verifieert dat het werkt en de bekende beperkingen.',
          title: 'Schrijf de README'
        },
        'api-endpoint': {
          body: 'Voeg een endpoint toe voor [resource]: route, validatie, foutgevallen en een test per geval. Volg de bestaande patronen.',
          title: 'Voeg een endpoint toe'
        },
        'ui-component': {
          body: 'Bouw [component] met de bestaande basiscomponenten: toestanden voor laden, leeg, fout en gevuld, plus toetsenbordtoegang.',
          title: 'Bouw een UI-component'
        },
        'sample-data': {
          body: 'Genereer realistische voorbeelddata voor [entity]: 20 rijen die de randgevallen blootleggen die de UI moet doorstaan.',
          title: 'Genereer voorbeelddata'
        },
        'rename-across': {
          body: 'Hernoem [old name] naar [new name] overal waar het gebruikt wordt, inclusief tests, documentatie en config. Toon de lijst vóór het bewerken.',
          title: 'Hernoemen in de hele codebase'
        },
        'extract-function': {
          body: 'Extraheer [block] naar een benoemde functie met een test. Houd het gedrag identiek en leg uit waarom de naam klopt.',
          title: 'Een functie extraheren'
        },
        'migrate-api': {
          body: 'Migreer [call site] naar [new API]. Noem elk gedragsverschil en dek elk verschil af met een test.',
          title: 'Migreren naar de nieuwe API'
        },
        'update-deps': {
          body: 'Werk [dependency] bij naar de nieuwste compatibele versie, voer de checks uit en meld wat er brak, met de diff die het oploste.',
          title: 'Afhankelijkheden bijwerken'
        },
        'format-pass': {
          body: 'Draai de formatter op [path] als aparte commit zodat de volgende echte wijziging leesbaar is. Bewijs dat de diff alleen opmaak is.',
          title: 'Alleen formatter'
        },
        'tour-codebase': {
          body: 'Geef me een leesronde door deze codebase: de vijf bestanden die het meeste verklaren, in de juiste volgorde, elk met één zin.',
          title: 'Rondleiding door de codebase'
        },
        'teach-concept': {
          body: 'Leer me [concept] vanuit wat ik al weet over [related thing], met één uitgewerkt voorbeeld en één valkuil.',
          title: 'Leg het concept uit'
        },
        'trace-dataflow': {
          body: 'Volg [value] vanaf waar het het systeem binnenkomt tot waar het wordt opgeslagen en weergegeven. Noem elke stap met bestand en functie.',
          title: 'De datastroom volgen'
        },
        'quiz-me': {
          body: 'Overhoor me over [topic] met vijf vragen die steeds moeilijker worden en leg daarna uit wat ik miste.',
          title: 'Overhoor me'
        },
        'reading-list': {
          body: 'Geef me een korte leeslijst over [topic]: primaire bronnen eerst, per bron wat het beantwoordt en wat niet.',
          title: 'Een leeslijst samenstellen'
        },
        'profile-hotpath': {
          body: 'Profileer [path or function] en noem de drie grootste kosten met cijfers. Wijzig niets tot de meting is herhaald.',
          title: 'Profileer het hete pad'
        },
        'reduce-tokens': {
          body: 'Halveer de tokenkosten van [prompt or request] zonder de delen te verliezen die het antwoord veranderen. Toon voor en na.',
          title: 'Tokenkosten verlagen'
        },
        'cache-plan': {
          body: 'Ontwerp de cache voor [call]: key, invalidatie, risico op verouderde data en de test die bewijst dat een verouderde read niet kan gebeuren.',
          title: 'Voeg een cache toe'
        },
        'query-tuning': {
          body: 'Maak [query] sneller en toon het plan voor en na. Als het plan niet verandert, zeg dat en stop.',
          title: 'Optimaliseer de query'
        },
        'bundle-size': {
          body: 'Leg uit wat [bundle] met [size] heeft laten groeien en verwijder het zonder gedrag te veranderen. Bewijs het verschil in grootte.',
          title: 'Verklein de bundle'
        },
        'set-tone': {
          body: 'Antwoord vanaf nu in [tone, e.g. blunt and short]. Houd code en commits in het Engels.',
          title: 'Stel de toon in'
        },
        'set-format': {
          body: 'Geef eerst het resultaat, daarna maximaal drie ondersteunende regels. Geen preamble, geen samenvatting aan het einde.',
          title: 'Stel het antwoordformaat in'
        },
        'define-boundaries': {
          body: 'Onthoud deze regels voor dit project: altijd [do this], nooit [do that]. Pas ze toe zonder opnieuw te vragen.',
          title: 'Bepaal wat wel en niet mag'
        },
        'remember-context': {
          body: 'Bewaar dit als duurzame context: [fact]. Gebruik het in toekomstige sessies zonder te vragen.',
          title: 'Onthoud deze context'
        },
        'explain-my-style': {
          body: 'Lees mijn laatste berichten en beschrijf mijn werkwijze in vijf punten, en zeg me wat je moet aanpassen om erbij te passen.',
          title: 'Lees mijn stijl'
        },
        'release-checklist': {
          body: 'Schrijf de releasechecklist voor [version]: wat is geverifieerd, wat wordt uitgeleverd, wat wordt aangekondigd en wanneer je terugrolt.',
          title: 'Releasechecklist'
        },
        'migration-plan': {
          body: 'Schrijf het migratieplan voor [change]: volgorde van stappen, wat veilig twee keer kan draaien en hoe je elke fase verifieert.',
          title: 'Migratieplan'
        },
        'test-plan': {
          body: 'Schrijf het testplan voor [feature]: de gevallen die ertoe doen, één test per geval, en welke je als eerste zou schrijven.',
          title: 'Testplan'
        },
        'risk-register': {
          body: "Lijst de risico's van [plan] met kans, impact en het goedkoopste vroege signaal voor elk.",
          title: 'Risicoregister'
        },
        'rollback-plan': {
          body: 'Schrijf het terugrolplan voor [change]: exacte stappen terug, welke data behouden moet blijven en hoe je bewijst dat het terugrollen werkte.',
          title: 'Terugrolplan'
        },
        'debug-repro': {
          body: 'Bouw de kleinste reproductie van [bug] en laat zien dat het faalt. Geen fix voordat de repro betrouwbaar is.',
          title: 'Bouw een reproductie'
        },
        'read-stacktrace': {
          body: 'Lees deze stack trace, benoem het eerste frame dat van ons is, en zeg in welke staat de code op dat punt was.',
          title: 'Lees de stack trace'
        },
        'flaky-test': {
          body: 'Zoek uit waarom [test] flaky is: is het timing, gedeelde state of de omgeving? Rapporteer het bewijs en fix dan de oorzaak.',
          title: 'Tem een flaky test'
        },
        'env-diff': {
          body: 'Vergelijk de omgeving waarin [thing] werkt met die waarin het faalt: versies, paden, env-variabelen, rechten.',
          title: 'Vergelijk omgevingen'
        },
        'recover-state': {
          body: 'Deze state is kapot: [symptom]. Bepaal wat nog intact is, maak een back-up en repareer dan met één verifieerbare stap per keer.',
          title: 'Herstel een kapotte state'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenten',
    background: count => `${count} Achtergrond`,
    subagents: count => `${count} ${count === 1 ? 'Subagent' : 'Subagenten'}`,
    todos: (done, total) => `Taken ${done}/${total}`,
    running: 'Bezig',
    stop: 'Stoppen',
    dismiss: 'Sluiten',
    exit: code => `exitcode ${code}`,
    coding: {
      title: 'Werkmap',
      noBranch: 'Geen branch',
      detached: 'losgekoppeld',
      clean: 'Schoon',
      changed: count => `${count} gewijzigd`,
      ahead: count => `${count} voor`,
      behind: count => `${count} achter`,
      review: 'Beoordelen',
      close: 'Sluiten',
      openChanges: 'Wijzigingen openen',
      openFile: 'Bestand openen',
      stage: 'Klaarzetten',
      unstage: 'Klaarzetten ongedaan maken',
      stageAll: 'Alles stagen',
      viewAsTree: 'Bekijk als boom',
      viewAsList: 'Bekijk als lijst',
      revert: 'Herstel',
      revertAll: 'Alles herstellen',
      revertConfirm:
        'Wijzigingen in dit bestand negeren en herstellen naar de committed status? Dit kan niet ongedaan worden gemaakt.',
      revertAllConfirm:
        'Alle wijzigingen negeren en bestanden herstellen naar de committed status? Dit kan niet ongedaan worden gemaakt.',
      staged: 'Gestaged',
      noChanges: 'Geen wijzigingen',
      notRepo: 'Geen git-repository',
      noDiff: 'Geen diff om te tonen',
      scopeUncommitted: 'Niet committed',
      scopeBranch: 'Tak',
      scopeLastTurn: 'Laatste beurt',
      commit: 'Vastleggen',
      commitAndPush: 'Vastleggen en pushen',
      commitPlaceholder: 'Bericht (⌘↵ om te committen)',
      generateCommitMessage: 'Commit-bericht genereren',
      stopGenerating: 'Genereren stoppen',
      createPr: 'PR maken',
      openPr: 'PR openen',
      ghMissing: "Installeer de GitHub CLI (gh) en meld je aan om PR's te openen",
      agentShip: 'Vraag OpenAmer om een PR te openen',
      agentShipPrompt:
        'Beoordeel de huidige wijzigingen, leg ze vast met een duidelijk bericht volgens conventional commits, push de tak en open een pull request.',
      newBranch: 'Nieuwe tak',
      branchOffFrom: base => `Nieuwe tak vanaf ${base}`,
      switchTo: branch => `Overschakelen naar ${branch}`,
      switchFailed: branch => `Kon niet overschakelen naar ${branch}`,
      worktrees: 'Werkbomen'
    }
  },
  updates: {
    stages: {
      idle: 'Voorbereiden…',
      prepare: 'Voorbereiden…',
      fetch: 'Downloaden…',
      pull: 'Bijna klaar…',
      pydeps: 'Afronden…',
      update: 'OpenAmer bijwerken…',
      rebuild: 'De desktopapp opnieuw bouwen…',
      restart: 'OpenAmer opnieuw starten…',
      done: 'Bijwerken voltooid',
      manual: 'Bijwerken vanuit je terminal',
      guiSkew: 'Werk de desktopapp bij',
      error: 'Update gepauzeerd'
    },
    checking: 'Zoeken naar updates…',
    checkFailedTitle: 'Kon niet controleren op updates',
    tryAgain: 'Probeer opnieuw',
    notAvailableTitle: 'Update niet beschikbaar',
    unsupportedMessage: 'Deze versie van OpenAmer kan zichzelf niet vanuit de app bijwerken.',
    connectionRetry: 'Controleer je verbinding en probeer het opnieuw.',
    latestBody: 'Je gebruikt de nieuwste versie.',
    latestBodyBackend: 'De backend draait de nieuwste versie.',
    allSetTitle: 'Alles is in orde',
    availableTitle: 'Nieuwe update beschikbaar',
    availableBody: 'Een nieuwe versie van OpenAmer is klaar om te installeren.',
    availableTitleBackend: 'Backend-update beschikbaar',
    availableBodyBackend: 'Een nieuwere versie van de verbonden OpenAmer-backend is klaar om te installeren.',
    availableBodyNoChangelog:
      'Een nieuwere versie is gereed. Releaseopmerkingen zijn niet beschikbaar voor dit installatietype.',
    updateNow: 'Nu bijwerken',
    maybeLater: 'Misschien later',
    moreChanges: count => `+ ${count} meer ${count === 1 ? 'wijziging' : 'wijzigingen'} inbegrepen.`,
    manualTitle: 'Bijwerken vanuit je terminal',
    manualBody:
      'Je hebt OpenAmer vanaf de opdrachtregel geïnstalleerd, dus updates verlopen daar ook. Plak dit in je terminal:',
    manualPickedUp: 'OpenAmer gebruikt de nieuwe versie de volgende keer dat je het opstart.',
    guiSkewTitle: 'Werk de desktopapp bij',
    guiSkewBody:
      'De backend is bijgewerkt, maar dit pakket voor de desktopapp is niet gewijzigd. Werk de OpenAmer-desktopapp bij of installeer deze opnieuw (je AppImage / .deb / .rpm) zodat deze overeenkomt.',
    copy: 'Kopiëren',
    copied: 'Gekopieerd',
    done: 'Klaar',
    applyingBody:
      'De OpenAmer-updater neemt het over in een eigen venster en opent OpenAmer automatisch opnieuw zodra het klaar is. Open OpenAmer niet zelf terwijl het wordt bijgewerkt.',
    applyingBodyBackend:
      'De externe backend past de update toe en wordt opnieuw gestart. OpenAmer maakt automatisch opnieuw verbinding zodra de backend weer beschikbaar is.',
    applyingClose: 'Dit venster sluit terwijl de update wordt uitgevoerd; daarna opent OpenAmer automatisch opnieuw.',
    errorTitle: 'Update niet voltooid',
    errorBody: 'Geen zorgen — er is niets verloren. Je kunt het nu opnieuw proberen.',
    notNow: 'Nu niet',
    applyStatus: {
      preparing: 'Backend bijwerken…',
      pulling: 'Backend wordt bijgewerkt…',
      restarting: 'Backend wordt opnieuw gestart om de update te laden…',
      notAvailable: 'Update niet beschikbaar voor deze backend.',
      failed: 'Update van de backend mislukt.',
      noReturn:
        'De backend is niet weer online gekomen. De update is mogelijk niet voltooid — controleer de backend-host.'
    },
    appErrors: {
      updateLocked:
        'Update afgebroken: een ander OpenAmer-venster of een terminal met openamer houdt deze installatie bezet. Sluit het en probeer het opnieuw.',
      updateFailed: 'De update is niet voltooid. Geen zorgen — er is niets verloren. Je kunt het nu opnieuw proberen.'
    }
  },
  install: {
    stageStates: {
      pending: 'In afwachting',
      running: 'Installeren',
      succeeded: 'Klaar',
      skipped: 'Overgeslagen',
      failed: 'Mislukt'
    },
    oneTimeTitle: 'OpenAmer vereist een eenmalige installatie',
    unsupportedDesc: platform =>
      `Geautomatiseerde installatie bij de eerste start is nog niet beschikbaar op ${platform}. Open Terminal en voer de onderstaande opdracht uit en start deze app daarna opnieuw. Bij volgende starts wordt deze stap overgeslagen.`,
    installCommand: 'Installatieopdracht',
    copyCommand: 'Opdracht kopiëren',
    viewDocs: 'Installatiedocumentatie bekijken',
    installTo: 'Wordt geïnstalleerd in',
    retryAfterRun: 'Ik heb het uitgevoerd -- opnieuw proberen',
    setupChoiceTitle: 'OpenAmer Desktop instellen',
    setupChoiceDesc:
      'Verbind deze app met een OpenAmer-gateway die je al draait, of installeer OpenAmer lokaal op deze computer.',
    connectExistingTitle: 'Verbinden met bestaande OpenAmer',
    connectExistingShort: 'Bestaande verbinden',
    connectExistingDesc:
      'Gebruik een externe backend met een sessietoken of aanmelding via de browser. Er start geen lokale installatie.',
    installLocalTitle: 'OpenAmer lokaal installeren',
    installLocalDesc: 'Download OpenAmer, maak de Python-omgeving aan en draai de backend op deze computer.',
    localStartUnavailable: 'Lokale installatie kon niet starten. Herstart OpenAmer Desktop en probeer opnieuw.',
    remoteSetupTitle: 'Verbinden met bestaande OpenAmer',
    remoteSetupDesc:
      'Voer je gateway-URL in. OpenAmer Desktop detecteert of er een token of aanmelding via de browser nodig is.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Gebruik de basis-URL van de OpenAmer-gateway, inclusief https:// bij extern gebruik.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-authenticatie detecteren...',
    probeError: 'Kon die OpenAmer-gateway niet bereiken.',
    identityProvider: 'je identiteitsprovider',
    authTitle: 'Authenticatie',
    authNeedsOauth: provider => `Meld je aan met ${provider} voordat je deze gateway test.`,
    authSignedIn: 'Aanmelding via browser voltooid.',
    connected: 'Verbonden',
    signIn: 'Aanmelden',
    signInWith: provider => `Aanmelden met ${provider}`,
    enterUrlFirst: 'Voer eerst een gateway-URL in.',
    signInIncomplete: 'Het inlogvenster is gesloten voordat de authenticatie was voltooid.',
    tokenTitle: 'Sessietoken',
    tokenDesc: 'Plak het sessietoken uit het .env-bestand van de externe gateway.',
    pasteSessionToken: 'Plak sessietoken',
    incompleteSignInTest: 'Meld je aan voordat je deze OAuth-beveiligde gateway test.',
    incompleteTokenTest: 'Voer een sessietoken in voordat je deze gateway test.',
    testConnection: 'Verbinding testen',
    testSucceeded: (baseUrl, version) => `Verbonden met ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Toepassen en opnieuw verbinden',
    backToSetup: 'Terug',
    failedTitle: 'Installatie mislukt',
    settingUpTitle: 'OpenAmer Agent instellen',
    finishingTitle: 'Afronden',
    failedDesc:
      'Een van de installatiestappen is mislukt. Op Windows kan dit gebeuren als er nog een andere OpenAmer CLI of desktopinstantie actief is. Stop alle actieve OpenAmer-instanties en probeer het opnieuw. Controleer de details hieronder of het desktoplogboek voor het volledige transcript.',
    activeDesc:
      'Dit is een eenmalige installatie. Het OpenAmer-installatieprogramma downloadt afhankelijkheden en configureert je machine. Bij volgende starts wordt deze stap overgeslagen.',
    progress: (completed, total) => `${completed} van ${total} stappen voltooid`,
    currentStage: stage => ` -- nu: ${stage}`,
    fetchingManifest: 'Installatiemanifest ophalen...',
    error: 'Fout',
    hideOutput: 'Installatie-uitvoer verbergen',
    showOutput: 'Installatie-uitvoer tonen',
    lines: count => `${count} ${count === 1 ? 'regel' : 'regels'}`,
    noOutput: 'Nog geen uitvoer.',
    cancelling: 'Bezig met annuleren...',
    cancelInstall: 'Installatie annuleren',
    transcriptSaved: 'Volledig transcript opgeslagen in',
    copiedOutput: 'Gekopieerd!',
    copyOutput: 'Uitvoer kopiëren',
    reloadRetry: 'Herladen en opnieuw proberen'
  },
  onboarding: {
    headerTitle: 'Laten we je instellen met OpenAmer Agent',
    headerDesc: 'Verbind een modelprovider om te chatten. De meeste opties werken met één klik.',
    preparingInstall: 'OpenAmer rondt de installatie af. Dit duurt meestal minder dan een minuut bij de eerste start.',
    starting: 'OpenAmer wordt gestart…',
    lookingUpProviders: 'Providers opzoeken...',
    collapse: 'Inklappen',
    otherProviders: 'Andere providers',
    haveApiKey: 'Ik heb een API-sleutel',
    chooseLater: 'Ik kies later een provider',
    recommended: 'Aanbevolen',
    connected: 'Verbonden',
    featuredPitch: 'Eén abonnement, + frontiermodellen — de aanbevolen manier om OpenAmer te draaien',
    fireworksPitch: 'Directe model-API — door Fireworks gehoste frontiermodellen',
    openRouterPitch: 'Eén sleutel, honderden modellen — een solide standaard',
    apiKeyOptions: {
      fireworks: {
        short: 'directe model-API',
        description: 'Directe toegang tot modellen die door Fireworks AI worden gehost.'
      },
      openrouter: {
        short: 'één sleutel, veel modellen',
        description: 'Biedt honderden modellen achter één sleutel. Goede standaard voor nieuwe installaties.'
      },
      openai: {
        short: 'GPT-klassemodellen',
        description: 'Directe toegang tot OpenAI-modellen.'
      },
      gemini: {
        short: 'Gemini-modellen',
        description: 'Directe toegang tot Google Gemini-modellen.'
      },
      xai: {
        short: 'Grok-modellen',
        description: 'Directe toegang tot xAI Grok-modellen.'
      },
      local: {
        short: 'zelfgehost',
        description:
          'Laat OpenAmer een lokaal of zelfgehost OpenAI-compatibel endpoint gebruiken (vLLM, llama.cpp, Ollama, enz.).'
      }
    },
    backToSignIn: 'Terug naar inloggen',
    getKey: 'Sleutel ophalen',
    replaceCurrent: 'Huidige waarde vervangen',
    pasteApiKey: 'API-sleutel plakken',
    localApiKeyPlaceholder: 'API-sleutel (optioneel — alleen als je endpoint er een vereist)',
    couldNotSave: 'Kon referentie niet opslaan.',
    connecting: 'Verbinden',
    update: 'Bijwerken',
    flowSubtitles: {
      pkce: 'Opent je browser om in te loggen en gaat daarna hier verder',
      device_code: 'Opent een verificatiepagina in je browser — OpenAmer maakt automatisch verbinding',
      external: 'Log één keer in je terminal in en kom daarna terug naar de chat'
    },
    startingSignIn: provider => `Inloggen starten voor ${provider}...`,
    verifyingCode: provider => `Je code verifiëren bij ${provider}...`,
    connectedProvider: provider => `${provider} verbonden`,
    connectedPicking: provider => `${provider} verbonden. Standaardmodel kiezen...`,
    signInFailed: 'Inloggen mislukt. Probeer het opnieuw.',
    pickDifferentProvider: 'Kies een andere provider',
    signInWith: provider => `Inloggen met ${provider}`,
    openedBrowser: provider => `We hebben ${provider} in je browser geopend.`,
    authorizeThere: 'Autoriseer OpenAmer daar.',
    copyAuthCode: 'Kopieer de autorisatiecode en plak deze hieronder.',
    pasteAuthCode: 'Plak autorisatiecode',
    reopenAuthPage: 'Autorisatiepagina opnieuw openen',
    autoBrowser: provider =>
      `We hebben ${provider} in je browser geopend. Autoriseer OpenAmer daar en je wordt automatisch verbonden — niets om te kopiëren of te plakken.`,
    reopenSignInPage: 'Aanmeldpagina opnieuw openen',
    waitingAuthorize: 'Wachten op je autorisatie...',
    externalPending: provider =>
      `${provider} meldt zich aan via de eigen CLI. Voer deze opdracht uit in een terminal, kom dan terug en kies "Ik ben aangemeld":`,
    signedIn: 'Ik ben aangemeld',
    deviceCodeOpened: provider => `We hebben ${provider} in je browser geopend. Voer deze code daar in:`,
    reopenVerification: 'Verificatiepagina opnieuw openen',
    copy: 'Kopiëren',
    defaultModel: 'Standaardmodel',
    freeTier: 'Gratis niveau',
    pro: 'Professioneel',
    free: 'Gratis',
    price: (input, output) => `${input} in / ${output} uit per Mtok`,
    change: 'Wijzigen',
    startChatting: 'Beginnen',
    docs: provider => `${provider}-documentatie`
  },
  modelPicker: {
    title: 'Model wisselen',
    current: 'huidig:',
    unknown: '(onbekend)',
    search: 'Filter aanbieders en modellen...',
    noModels: 'Geen modellen gevonden.',
    addProvider: 'Provider toevoegen',
    loadFailed: 'Kan modellen niet laden',
    noAuthenticatedProviders: 'Geen geauthenticeerde providers.',
    pro: 'Professioneel',
    proNeedsSubscription: 'Pro-modellen vereisen een betaald OpenAmer-abonnement.',
    free: 'Gratis',
    freeTier: 'Gratis niveau',
    priceTitle: 'Invoer-/uitvoerprijs per miljoen tokens',
    wasPrice: 'voorheen'
  },
  modelVisibility: {
    title: 'Modellen',
    search: 'Modellen zoeken',
    noAuthenticatedProviders: 'Geen geauthenticeerde providers.',
    addProvider: 'Provider toevoegen…'
  },
  shell: {
    windowControls: 'Vensterbediening',
    paneControls: 'Paneelbediening',
    appControls: 'App-bediening',
    modelMenu: {
      search: 'Modellen zoeken',
      noModels: 'Geen modellen gevonden',
      editModels: 'Modellen bewerken…',
      refreshModels: 'Modellen vernieuwen',
      fast: 'Snel'
    },
    modelOptions: {
      noOptions: 'Geen opties voor dit model',
      options: 'Opties',
      thinking: 'Denken',
      fast: 'Snel',
      effort: 'Inspanning',
      minimal: 'Minimaal',
      low: 'Laag',
      medium: 'Gemiddeld',
      high: 'Hoog',
      xhigh: 'Extra hoog',
      max: 'Maximaal',
      ultra: 'Ultra',
      updateFailed: 'Bijwerken modeloptie mislukt',
      fastFailed: 'Bijwerken snelle modus mislukt'
    },
    gatewayMenu: {
      gateway: 'Toegangspoort',
      connected: 'Verbonden',
      connecting: 'Verbinden',
      offline: 'Niet verbonden',
      inferenceReady: 'Inferentie gereed',
      inferenceNotReady: 'Inferentie niet gereed',
      checkingInference: 'Inferentie controleren',
      disconnected: 'Verbroken',
      openSystem: 'Systeempaneel openen',
      connection: label => `Verbinding: ${label}`,
      recentActivity: 'Recente activiteit',
      viewAllLogs: 'Alle logs bekijken →',
      messagingPlatforms: 'Berichtenplatforms'
    },
    approvalMode: {
      title: 'Goedkeuringsmodus',
      ariaLabel: mode => `Goedkeuringsmodus: ${mode}`,
      manual: 'Handmatig',
      manualDescription: 'Vragen vóór acties die goedkeuring vereisen',
      smart: 'Slim',
      smartDescription: 'Acties automatisch beoordelen en vragen wanneer nodig',
      off: 'Uit',
      offDescription: 'Uitvoeren zonder goedkeuringsvragen'
    },
    statusbar: {
      unknown: 'onbekend',
      restart: 'herstarten',
      update: 'bijwerken',
      updateInProgress: 'Update wordt uitgevoerd',
      commitsBehind: (count, branch) =>
        `${count} commit${count === 1 ? 'vastlegging' : 'vastleggingen'} achter ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `cliënt v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Op afstand: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Verbonden met OpenAmer Cloud op ${host} · klik om te beheren`,
      connectionSshTooltip: host => `Verbonden via SSH met ${host} · klik om te beheren`,
      connectionRemoteTooltip: host => `Verbonden met externe backend ${host} · klik om te beheren`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `commit ${sha}`,
      branch: branch => `tak ${branch}`,
      closeCommandCenter: 'Command Center sluiten',
      openCommandCenter: 'Command Center openen',
      showTerminal: 'Terminal tonen',
      hideTerminal: 'Terminal verbergen',
      gateway: 'Toegangspoort',
      gatewayReady: 'gereed',
      gatewayNeedsSetup: 'instelling nodig',
      gatewayChecking: 'controleren',
      gatewayConnecting: 'verbinden',
      gatewayOffline: 'niet verbonden',
      gatewayRestarting: 'opnieuw starten…',
      gatewayTitle: 'Status van OpenAmer-inferentietoegangspoort',
      agents: 'Agenten',
      closeAgents: 'Agenten sluiten',
      openAgents: 'Agenten openen',
      subagents: count => `${count} ${count === 1 ? 'subagent' : 'subagenten'}`,
      failed: count => `${count} mislukt`,
      running: count => `${count} actief`,
      cron: 'Cron',
      openCron: 'Cron-taken openen',
      webhooks: 'Webhooks',
      openWebhooks: 'Webhooks openen',
      starmap: 'Geheugengraaf',
      openStarmap: 'Geheugengraaf openen',
      turnRunning: 'Actief',
      currentTurnElapsed: 'Verstreken tijd huidige beurt',
      contextUsage: 'Contextgebruik',
      contextUsagePanel: {
        categories: {
          conversation: 'Gesprek',
          mcp: 'MCP',
          memory: 'Geheugen',
          rules: 'Regels',
          skills: 'Vaardigheden',
          subagent_definitions: 'Subagentdefinities',
          system_prompt: 'Systeemprompt',
          tool_definitions: 'Hulpmiddeldefinities'
        },
        empty: 'Nog geen contextgegevens',
        loading: 'Uitsplitsing laden…',
        percentFull: percent => `${percent}% Vol`,
        title: 'Contextgebruik',
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: 'Uitsplitsing contextgebruik openen',
      session: 'Sessie',
      runtimeSessionElapsed: 'Verstreken sessietijd',
      yoloOn:
        'YOLO aan — gevaarlijke opdrachten worden automatisch goedgekeurd. Klik om uit te schakelen. Shift+klik schakelt dit globaal in/uit.',
      yoloOff:
        'YOLO uit — klik om gevaarlijke opdrachten automatisch goed te keuren. Shift+klik schakelt dit globaal in/uit.',
      modelNone: 'geen',
      noModel: 'geen model',
      switchModel: 'Model wisselen',
      openModelPicker: 'Modelkiezer openen',
      modelPinned: 'door jou vastgezet; nieuwe chats gebruiken dit in plaats van de standaard uit Instellingen',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Rechterzijbalk',
    panelsAria: 'Panelen in de rechterzijbalk',
    files: 'Bestandssysteem',
    terminal: 'Terminal',
    noFolderSelected: 'Geen map geselecteerd',
    changeCwdTitle: 'Werkmap wijzigen',
    remotePickerTitle: 'Externe map kiezen',
    remotePickerDescription: 'Blader door mappen op de verbonden backend.',
    remotePickerSelect: 'Map selecteren',
    folderTip: cwd => `${cwd} — klik om de map te wijzigen`,
    openFolder: 'Map openen',
    refreshTree: 'Boom vernieuwen',
    collapseAll: 'Alle mappen inklappen',
    previewUnavailable: 'Voorbeeld niet beschikbaar',
    couldNotPreview: path => `Kon geen voorbeeld van ${path} tonen`,
    noProjectTitle: 'Geen project',
    noProjectBody: 'Open een project om de bestanden te bekijken en wijzigingen te controleren.',
    noProjectOpen: 'Geen project geopend',
    noDiffs: 'Geen verschillen',
    unreadableTitle: 'Onleesbaar',
    unreadableBody: error => `Kon deze map niet lezen (${error}).`,
    emptyTitle: 'Leeg',
    emptyBody: 'Deze map is leeg.',
    treeErrorTitle: 'Boomfout',
    treeErrorBody: 'De bestandsboom gaf een fout bij het weergeven van deze map.',
    tryAgain: 'Opnieuw proberen',
    loadingTree: 'Bestandsstructuur laden',
    loadingFiles: 'Bestanden laden',
    terminalHide: 'Terminal verbergen',
    terminalsAria: 'Terminalvensters',
    terminalNew: 'Nieuwe terminal',
    terminalCloseOthers: 'Andere sluiten',
    terminalCloseAll: 'Alles sluiten',
    addToChat: 'Aan chat toevoegen'
  },
  preview: {
    tab: 'Voorbeeld',
    closeTab: label => `Sluiten ${label}`,
    closeOthers: 'Andere sluiten',
    closeToRight: 'Rechts sluiten',
    closeAll: 'Alles sluiten',
    closePane: 'Voorbeeldvenster sluiten',
    loading: 'Voorbeeld laden',
    unavailable: 'Voorbeeld niet beschikbaar',
    opening: 'Openen...',
    hide: 'Verbergen',
    openPreview: 'Voorbeeld openen',
    openInBrowser: 'In browser openen',
    linkHint: '⌘/Ctrl-klik voor voorbeeldvenster',
    sourceLineTitle: 'Klik om te selecteren · shift-klik om uit te breiden · sleep naar composer',
    source: 'BRON',
    renderedPreview: 'VOORBEELD',
    diff: 'VERSCHIL',
    unknownSize: 'onbekende grootte',
    binaryTitle: 'Dit lijkt een binair bestand',
    binaryBody: label => `Voorbeeld van ${label} kan onleesbare tekst tonen.`,
    largeTitle: 'Dit bestand is groot',
    largeBody: (label, size) => `${label} is ${size}. OpenAmer toont alleen de eerste 512 KB.`,
    previewAnyway: 'Toch voorbeeld',
    truncated: 'Eerste 512 KB wordt getoond.',
    noInlineTitle: 'Geen inlinevoorbeeld',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan nog als context worden bijgevoegd.`,
    edit: 'Bewerken',
    editing: 'Bezig met bewerken',
    unsavedChanges: 'Niet-opgeslagen wijzigingen',
    saveFailed: message => `Kon niet opslaan: ${message}`,
    diskChangedTitle: 'Bestand is gewijzigd op schijf',
    diskChangedBody:
      'Dit bestand is gewijzigd sinds je het hebt geopend. Overschrijven met jouw versie, of je wijzigingen verwerpen en opnieuw laden?',
    overwrite: 'Overschrijven',
    discardReload: 'Verwerpen & herladen',
    console: {
      deselect: 'Item deselecteren',
      select: 'Item selecteren',
      copyFailed: 'Kon console-uitvoer niet kopiëren',
      copyEntry: 'Dit item kopiëren',
      sendEntry: 'Dit item naar chat sturen',
      messages: count => `${count} consoleberichten`,
      resize: 'Grootte van voorbeeldconsole wijzigen',
      title: 'Voorbeeldconsole',
      selected: count => `${count} geselecteerd`,
      sendToChat: 'Naar chat sturen',
      copySelected: 'Geselecteerde naar klembord kopiëren',
      copyAll: 'Alles naar klembord kopiëren',
      copy: 'Kopiëren',
      clear: 'Wissen',
      empty: 'Nog geen consoleberichten.',
      promptHeader: 'Voorbeeldconsole:',
      sentTitle: 'Naar chat verzonden',
      sentMessage: count => `${count} logboekvermelding${count === 1 ? 'y' : 'ies'} toegevoegd aan composer`
    },
    web: {
      appFailedToBoot: 'Voorbeeldapp kon niet opstarten',
      serverNotFound: 'Server niet gevonden',
      failedToLoad: 'Voorbeeld kon niet laden',
      tryAgain: 'Opnieuw proberen',
      restarting: 'OpenAmer start opnieuw...',
      askRestart: 'Vraag OpenAmer de server opnieuw te starten',
      lookingRestart: taskId => `OpenAmer zoekt een voorbeeldserver om opnieuw te starten (${taskId})`,
      restartingTitle: 'Voorbeeldserver wordt opnieuw gestart',
      restartingMessage: 'OpenAmer werkt op de achtergrond. Volg de voortgang in de voorbeeldconsole.',
      startRestartFailed: message => `Kon serverherstart niet starten: ${message}`,
      restartFailed: 'Serverherstart mislukt',
      hideConsole: 'Voorbeeldconsole verbergen',
      showConsole: 'Voorbeeldconsole tonen',
      hideDevTools: 'Voorbeeld-DevTools verbergen',
      openDevTools: 'Voorbeeld-DevTools openen',
      finishedRestarting: message =>
        `OpenAmer heeft de voorbeeldserver opnieuw gestart${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Herstarten van server mislukt: ${message}`,
      unknownError: 'onbekende fout',
      restartedTitle: 'Voorbeeldserver opnieuw gestart',
      reloadingNow: 'Voorbeeld wordt nu opnieuw geladen.',
      restartFailedTitle: 'Herstarten van voorbeeld mislukt',
      restartFailedMessage: 'OpenAmer kon de server niet herstarten.',
      stillWorking:
        'OpenAmer is nog bezig, maar er is nog geen herstartresultaat. Het servercommando draait mogelijk op de voorgrond.',
      workspaceReloading: 'Werkruimte gewijzigd, voorbeeld wordt opnieuw geladen',
      fileChanged: url => `Bestand gewijzigd, voorbeeld wordt opnieuw geladen: ${url}`,
      filesChanged: (count, url) => `${count} bestandswijzigingen, voorbeeld wordt opnieuw geladen: ${url}`,
      watchFailed: message => `Kon voorbeeldbestand niet volgen: ${message}`,
      moduleMimeDescription:
        'Modulescripts worden met het verkeerde MIME-type geserveerd. Dit betekent meestal dat een statische bestandsserver een Vite/React-app aanbiedt in plaats van de ontwikkelserver van het project.',
      loadFailedConsole: (code, message) => `Laden mislukt${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'De voorbeeldpagina kon niet worden bereikt.',
      openTarget: url => `Openen ${url}`,
      fallbackTitle: 'Voorbeeld'
    }
  },
  zones: {
    showHeader: 'Koptekst tonen',
    hideHeader: 'Koptekst verbergen',
    minimize: 'Minimaliseren',
    restore: 'Herstellen',
    closeRunningTitle: 'Actief tabblad sluiten?',
    closeRunningBody:
      'Deze chat is nog bezig (of wacht op je invoer). Als je het tabblad sluit, wordt het verborgen — de sessie behoudt zijn voortgang en kan opnieuw worden geopend via de zijbalk.',
    closeRunningConfirm: 'Tabblad sluiten',
    closeOthers: 'Andere sluiten',
    closeToRight: 'Sluiten naar rechts',
    closeAll: 'Alles sluiten',
    newSessionTab: 'Nieuw sessietabblad',
    split: dir => `Splitsen ${dir}`,
    move: dir => `Verplaats ${dir}`,
    dirUp: 'omhoog',
    dirDown: 'omlaag',
    dirLeft: 'links',
    dirRight: 'rechts',
    pluginDisabled: pluginId => `Plugin "${pluginId}" uitgeschakeld`,
    pluginDisabledBody: 'Schakel het weer in via Instellingen → Plugins om het paneel terug te halen.',
    missingPane: paneId => `paneel ontbreekt: ${paneId}`,
    editTitle: 'Indelingen',
    editHint: 'Kies een indeling of sleep panelen tussen zones. Rechtsklik op een zone om te splitsen.',
    reset: 'Resetten',
    templates: 'Sjablonen',
    custom: 'Aangepast',
    newGridLayout: 'Nieuwe rasterindeling',
    saveCurrentAs: 'Huidige schikking opslaan als sjabloon',
    nameLayoutPlaceholder: 'Geef deze indeling een naam…',
    deletePreset: name => `Verwijder ${name}`,
    zoneEditorTitle: 'Zonebewerker',
    editorHintPre: 'klik om te splitsen · ',
    editorHintPost: ' draait de lijn · sleep over zones om te mergen · sleep gedeelde randen om te schalen',
    templateColumns: 'Kolommen',
    templateRows: 'Rijen',
    templateGrid: 'Raster',
    templatePriority: 'Prioriteit',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Voeg ${count} zones samen`,
    customZoneName: count => `Aangepaste ${count}-zone`,
    layoutNamePlaceholder: fallback => `Lay-outnaam (${fallback})`,
    saveApply: 'Opslaan en toepassen',
    notExpressible: 'deze indeling vergrendelt elkaar (pinnenwiel) — nog niet uit te drukken als geneste splitsingen',
    zoneCount: count => `${count} zones`
  },
  assistant: {
    thread: {
      loadingSession: 'Sessie laden',
      showEarlier: 'Eerdere berichten tonen',
      loadingResponse: 'OpenAmer laadt een reactie',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Denken',
      today: time => `Vandaag, ${time}`,
      yesterday: time => `Gisteren, ${time}`,
      copy: 'Kopiëren',
      refresh: 'Vernieuwen',
      moreActions: 'Meer acties',
      branchNewChat: 'Vertakken in nieuwe chat',
      dismissError: 'Fout sluiten',
      readAloudFailed: 'Voorlezen mislukt',
      preparingAudio: 'Audio voorbereiden...',
      stopReading: 'Stop met voorlezen',
      readAloud: 'Voorlezen',
      editMessage: 'Bericht bewerken',
      expandMessage: 'Bericht uitvouwen',
      scrollToBottom: 'Naar beneden scrollen',
      stop: 'Stoppen',
      restorePrevious: 'Vorig controlepunt herstellen',
      restoreCheckpoint: 'Controlepunt herstellen',
      restoreFromHere: 'Controlepunt herstellen — opnieuw uitvoeren vanaf deze prompt',
      restoreTitle: 'Herstellen naar dit controlepunt?',
      restoreBody:
        'Alles na deze prompt wordt uit het gesprek verwijderd en de prompt wordt vanaf hier opnieuw uitgevoerd.',
      restoreConfirm: 'Herstellen en opnieuw uitvoeren',
      restoreNext: 'Volgend controlepunt herstellen',
      goForward: 'Vooruit',
      sendEdited: 'Bewerkt bericht verzenden',
      attachingFile: 'Bijvoegen…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway is niet verbonden',
      sendFailed: 'Kon goedkeuringsreactie niet verzenden',
      run: 'Uitvoeren',
      command: 'Opdracht',
      moreOptions: 'Meer goedkeuringsopties',
      allowSession: 'Deze sessie toestaan',
      alwaysAllowMenu: 'Altijd toestaan…',
      jumpToApproval: 'Goedkeuring nodig',
      reject: 'Afwijzen',
      alwaysTitle: 'Deze opdracht altijd toestaan?',
      alwaysDescription: pattern =>
        `Hiermee wordt het patroon “${pattern}” toegevoegd aan je permanente toelatingslijst (~/.openamer/config.yaml). OpenAmer vraagt niet opnieuw om toestemming voor opdrachten zoals deze — in deze sessie of in een toekomstige sessie.`,
      alwaysAllow: 'Altijd toestaan'
    },
    clarify: {
      notReady: 'Verduidelijkingsverzoek is nog niet gereed',
      gatewayDisconnected: 'OpenAmer-gateway is niet verbonden',
      sendFailed: 'Kon verduidelijkingsantwoord niet verzenden',
      loadingQuestion: 'Vraag laden…',
      other: 'Anders (typ je antwoord)',
      placeholder: 'Typ je antwoord…',
      skip: 'Overslaan',
      skipped: 'Overgeslagen',
      continueLabel: 'Doorgaan',
      lateAnswer: (question, choice) => `Betreft: "${question}" — mijn antwoord: ${choice}`,
      lateAnswerTip: 'Dit antwoord als vervolgbericht opstellen',
      lateAnswerHint: 'Deze prompt wacht niet meer. Kies een optie om dit als vervolgbericht op te stellen.'
    },
    tool: {
      code: 'Code',
      copyCode: 'Code kopiëren',
      renderingImage: 'Afbeelding wordt gerenderd',
      copyOutput: 'Uitvoer kopiëren',
      copyCommand: 'Opdracht kopiëren',
      copyContent: 'Inhoud kopiëren',
      copyUrl: 'URL kopiëren',
      copyResults: 'Resultaten kopiëren',
      copyQuery: 'Zoekopdracht kopiëren',
      copyFile: 'Bestand kopiëren',
      copyPath: 'Pad kopiëren',
      outputAlt: 'Tooluitvoer',
      rawResponse: 'Onbewerkt antwoord',
      copyActivity: 'Activiteit kopiëren',
      recoveredOne: 'Hersteld na 1 mislukte stap',
      recoveredMany: count => `Hersteld na ${count} mislukte stappen`,
      failedOne: '1 stap mislukt',
      failedMany: count => `${count} stappen mislukt`,
      statusRunning: 'Bezig',
      statusError: 'Fout',
      statusRecovered: 'Hersteld',
      statusDone: 'Klaar',
      actions: {
        read: 'Gelezen',
        reading: 'Lezen',
        opened: 'Geopend',
        opening: 'Openen',
        failedToOpen: 'Openen mislukt',
        searched: 'Gezocht',
        searching: 'Zoeken',
        ran: 'Uitgevoerd',
        running: 'Bezig',
        ranCode: 'Code uitgevoerd',
        runningCode: 'Scripten'
      },
      prefixes: {
        browser: 'Webbrowser',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Bezig met ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Bezig met ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Pagina-element aangeklikt',
          pending: 'Pagina-element aanklikken',
          pendingAction: 'Aanklikken'
        },
        browser_fill: {
          done: 'Formulierveld ingevuld',
          pending: 'Formulierveld invullen',
          pendingAction: 'Invullen'
        },
        browser_navigate: {
          done: 'Pagina geopend',
          pending: 'Pagina openen',
          pendingAction: 'Openen'
        },
        browser_snapshot: {
          done: 'Paginasnapshot vastgelegd',
          pending: 'Paginasnapshot vastleggen',
          pendingAction: 'Vastleggen'
        },
        browser_take_screenshot: {
          done: 'Schermafbeelding vastgelegd',
          pending: 'Schermafbeelding vastleggen',
          pendingAction: 'Vastleggen'
        },
        browser_type: {
          done: 'Op pagina getypt',
          pending: 'Op pagina typen',
          pendingAction: 'Typen'
        },
        clarify: {
          done: 'Vraag gesteld',
          pending: 'Vraag stellen',
          pendingAction: 'Vragen'
        },
        cronjob: {
          done: 'Cron-taak',
          pending: 'Cron-taak plannen',
          pendingAction: 'Plannen'
        },
        edit_file: {
          done: 'Bestand bewerkt',
          pending: 'Bestand bewerken',
          pendingAction: 'Bewerken'
        },
        execute_code: {
          done: 'Code uitgevoerd',
          pending: 'Scripten',
          pendingAction: 'Scripten'
        },
        image_generate: {
          done: 'Afbeelding gegenereerd',
          pending: 'Afbeelding genereren',
          pendingAction: 'Genereren'
        },
        list_files: {
          done: 'Bestanden weergegeven',
          pending: 'Bestanden weergeven',
          pendingAction: 'Weergeven'
        },
        patch: {
          done: 'Bestand gepatcht',
          pending: 'Bestand patchen',
          pendingAction: 'Patchen'
        },
        read_file: {
          done: 'Bestand gelezen',
          pending: 'Bestand lezen',
          pendingAction: 'Lezen'
        },
        search_files: {
          done: 'Bestanden doorzocht',
          pending: 'Bestanden doorzoeken',
          pendingAction: 'Zoeken'
        },
        session_search_recall: {
          done: 'Sessiegeschiedenis doorzocht',
          pending: 'Sessiegeschiedenis doorzoeken',
          pendingAction: 'Zoeken'
        },
        terminal: {
          done: 'Opdracht uitgevoerd',
          pending: 'Opdracht uitvoeren',
          pendingAction: 'Uitvoeren'
        },
        todo: {
          done: 'Taken bijgewerkt',
          pending: 'Taken bijwerken',
          pendingAction: 'Bijwerken'
        },
        vision_analyze: {
          done: 'Afbeelding geanalyseerd',
          pending: 'Afbeelding analyseren',
          pendingAction: 'Analyseren'
        },
        web_extract: {
          done: 'Webpagina gelezen',
          pending: 'Webpagina lezen',
          pendingAction: 'Lezen'
        },
        web_search: {
          done: 'Web doorzocht',
          pending: 'Web doorzoeken',
          pendingAction: 'Zoeken'
        },
        write_file: {
          done: 'Bestand bewerkt',
          pending: 'Bestand bewerken',
          pendingAction: 'Bewerken'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway is niet verbonden',
    sudoSendFailed: 'Kon sudo-wachtwoord niet verzenden',
    secretSendFailed: 'Kon geheim niet verzenden',
    sudoTitle: 'Beheerderswachtwoord',
    sudoDesc:
      'OpenAmer heeft je sudo-wachtwoord nodig om een bevoorrecht commando uit te voeren. Het wordt alleen naar je lokale agent verzonden.',
    sudoPlaceholder: 'sudo-wachtwoord',
    secretTitle: 'Geheim vereist',
    secretDesc: 'OpenAmer heeft een inloggegeven nodig om door te gaan.',
    secretPlaceholder: 'geheimwaarde'
  },
  desktop: {
    audioReadFailed: 'Kon opgenomen audio niet lezen',
    sessionUnavailable: 'Sessie niet beschikbaar',
    createSessionFailed: 'Kon geen nieuwe sessie aanmaken',
    promptFailed: 'Opdracht mislukt',
    providerCredentialRequired: 'Voeg een inloggegeven van een provider toe voordat je je eerste bericht verzendt.',
    emptySlashCommand: 'leeg slashcommando',
    desktopCommands: 'Desktopopdrachten',
    skillCommandsAvailable: count => `${count} skill-opdrachten beschikbaar.`,
    warningLine: message => `waarschuwing: ${message}`,
    yoloArmed: 'YOLO actief voor deze chat',
    yoloOff: 'YOLO uit',
    yoloSystem: active => `YOLO ${active ? 'aan' : 'uit'} voor deze sessie`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kon YOLO niet omschakelen',
    profileStatus: current =>
      `Profiel: ${current}. Gebruik /profile <naam> of de kiezer "Nieuwe sessie" om een chat in een ander profiel te starten.`,
    unknownProfile: 'Onbekend profiel',
    noProfileNamed: (target, available) => `Geen profiel met de naam "${target}". Beschikbaar: ${available}`,
    newChatsProfile: name => `Nieuwe chats gebruiken profiel ${name}.`,
    setProfileFailed: 'Profiel instellen mislukt',
    sttDisabled: 'Spraak-naar-tekst is uitgeschakeld in de instellingen.',
    stopFailed: 'Stoppen mislukt',
    regenerateFailed: 'Opnieuw genereren mislukt',
    editFailed: 'Bewerken mislukt',
    resumeFailed: 'Hervatten mislukt',
    resumeStrandedTitle: 'Kan deze sessie niet laden',
    resumeStrandedBody:
      'De verbinding met deze sessie is mislukt en automatische nieuwe pogingen zijn gestaakt. Controleer of de gateway draait en probeer het opnieuw.',
    resumeRetry: 'Opnieuw proberen',
    nothingToBranch: 'Niets om te vertakken',
    branchNeedsChat: 'Start of hervat een chat voordat je vertakt.',
    sessionBusy: 'Sessie bezet',
    branchStopCurrent: 'Stop de huidige beurt voordat je deze chat vertakt.',
    branchNoText: 'Dit bericht bevat geen tekst om van te vertakken.',
    branchTitle: n => `Concept: Vertakking #${n}`,
    branchFailed: 'Vertakken mislukt',
    deleteFailed: 'Verwijderen mislukt',
    archived: 'Gearchiveerd',
    archiveFailed: 'Archiveren mislukt',
    cwdChangeFailed: 'Werkmap wijzigen mislukt',
    cwdStagedTitle: 'Werkmap klaargezet',
    cwdStagedMessage: 'Herstart de desktopbackend om cwd-wijzigingen op deze actieve sessie toe te passen.',
    modelSwitchFailed: 'Modelwissel mislukt',
    sessionExported: 'Sessie geëxporteerd',
    sessionExportFailed: 'Sessie exporteren mislukt',
    imageSaved: 'Afbeelding opgeslagen',
    downloadStarted: 'Download gestart',
    restartToUseSaveImage: 'Herstart OpenAmer Desktop om Afbeelding opslaan te gebruiken.',
    restartToSaveImages: 'Herstart OpenAmer Desktop om afbeeldingen op te slaan',
    imageDownloadFailed: 'Afbeelding downloaden mislukt',
    openImage: 'Afbeelding openen',
    downloadImage: 'Afbeelding downloaden',
    savingImage: 'Afbeelding wordt opgeslagen',
    imagePreviewFailed: 'Afbeeldingsvoorbeeld mislukt',
    imageAttach: 'Afbeelding koppelen',
    imageWriteFailed: 'Schrijven van afbeelding naar schijf mislukt.',
    imageAttachFailed: 'Afbeelding koppelen mislukt',
    attachImages: 'Afbeeldingen koppelen',
    clipboard: 'Klembord',
    noClipboardImage: 'Geen afbeelding op klembord gevonden',
    clipboardPasteFailed: 'Plakken vanaf klembord mislukt',
    dropFiles: 'Bestanden neerzetten',
    handoff: {
      pickPlatform: 'Kies een bestemming',
      success: platform => `Overgedragen aan ${platform}. Je kunt hier altijd hervatten.`,
      systemNote: platform => `↻ Overgedragen aan ${platform} — je kunt hier altijd hervatten.`,
      failed: error => `Overdracht mislukt: ${error}`,
      timedOut: 'Time-out bij het wachten op de gateway. Draait `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Er is iets misgegaan',
    boundaryTitle: 'Er is iets kapot in de interface',
    boundaryDesc: 'De weergave kreeg een onverwachte fout. Je chats en instellingen zijn veilig.',
    reloadWindow: 'Venster herladen',
    openLogs: 'Logs openen'
  },
  ui: {
    search: {
      clear: 'Zoekopdracht wissen'
    },
    pagination: {
      label: 'paginering',
      previous: 'Vorige',
      previousAria: 'Ga naar de vorige pagina',
      next: 'Volgende',
      nextAria: 'Ga naar de volgende pagina'
    },
    sidebar: {
      title: 'Zijbalk',
      description: 'Toont de mobiele zijbalk.',
      toggle: 'Zijbalk in-/uitschakelen'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent is klaar.',
          'Wat gaan we vandaag bouwen?',
          'Begin overal.',
          'Je workspace, één prompt verwijderd.',
          'Klaar wanneer jij dat bent.'
        ],
        bodies: [
          'Stel een vraag, plak een foutmelding of wijs me naar een repo. Ik kan code lezen, tools uitvoeren en je helpen bij het releasen.',
          'Beschrijf de taak in je eigen woorden. Ik kies de juiste tools, leg mijn plan uit en overleg voordat ik riskante stappen zet.',
          'Sleep een bestandspad, een traceback of een ruw idee hierheen. Ik onderzoek het, stel volgende stappen voor en zorg dat alles omkeerbaar blijft.',
          "Doorzoek de repo, bewerk bestanden, voer tests uit, open PR's. Vertel me het doel en ik regel de mechanische delen.",
          'Typ een taak, vraag of snippet. Ik onthoud de sessie, citeer mijn bronnen en stop om te vragen wanneer ik onzeker ben.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ waar zijn we mee aan het hacken?',
          '*rekt zich* klaar om te coden, nya',
          'mrrp! nieuwe sessie geopend',
          'staart omhoog, klauwen ingetrokken',
          'nyaaa~ OpenAmer meldt zich'
        ],
        bodies: [
          'plak een bestand, krab aan een bug of gooi me een repo toe. ik spring op falende tests en laat schone diffs achter, nyan~',
          'beschrijf de taak. ik patch, test en spint over je PR. pas op - ik knabbel aan ongebruikte imports!',
          'geef me een doel en ik jaag erachteraan door de codebase. lezen, bewerken, uitvoeren - allemaal met een wiebelende staart.',
          'plak een fout of een plan. ik debug zoals ik jaag: stil, grondig, met af en toe een zoomie.',
          'zeg het woord en ik lees je bestanden, voer je tests uit en krul me op in je branch met een nette commit.'
        ]
      },
      concise: {
        headlines: ['Klaar.', 'Wachten op invoer', 'Ga.', 'Stand-by', 'Jouw beurt'],
        bodies: [
          'Beschrijf de taak. Ik doe het.',
          'Plak code, fouten of een doel. Korte antwoorden, snelle bewerkingen.',
          'Vraag maar. Ik lees bestanden, voer tests uit, lever patches. Geen overbodige tekst.',
          'Eén regel is genoeg. Ik breid alleen uit wanneer dat ertoe doet.',
          'Commando, vraag of bestandspad. Ik regel de rest.'
        ]
      },
      creative: {
        headlines: [
          'Een lege repo, een wachtende cursor',
          'Fris canvas, warme compiler',
          'Laten we iets maken',
          'Nieuw bestand, nieuwe mogelijkheden',
          'De muze is gepatcht'
        ],
        bodies: [
          'Wat zullen we bouwen? Plak een idee, een half kapotte functie of een droom. Ik schets het in vorm.',
          'Geef me een vonk - een feature, een refactor, een wild prototype - en ik maak er code van die je kunt uitvoeren.',
          "Beschrijf het ding dat nog niet bestaat. Ik haal tests, bestanden en API's naar een werkend concept.",
          'Kom met een intentie, niet met een specificatie. We kunnen snel prototypen, later verfijnen en de wereld herschrijven in de kantlijn.',
          'Vertel me waar je naar streeft. Ik remix voorbeelden, pas snippets aan en laat een nette commit achter.'
        ]
      },
      helpful: {
        headlines: [
          'Klaar wanneer jij dat bent',
          'Waarmee kan ik vandaag helpen?',
          'Laten we beginnen',
          'Vertel me wat je nodig hebt',
          'Hoi, OpenAmer hier'
        ],
        bodies: [
          'Vraag me om een repo te openen, tests te draaien, een bug te fixen of een PR te schetsen. Ik loop de stappen samen met je door.',
          'Wijs me naar een bestand, plak een foutmelding of beschrijf wat je bouwt. Ik neem het vanaf daar over.',
          'Probeer: review mijn diff, draai de testsuite of leg deze functie uit. Vraag alles over je code.',
          "Ik kan bestanden bewerken, commando's uitvoeren, het web doorzoeken en je helpen bij lastige bugs. Beschrijf gewoon de taak.",
          'Deel een repo-pad of een vraag om te beginnen. Ik houd antwoorden helder en link terug naar de bestanden die ik aanpas.'
        ]
      },
      hype: {
        headlines: [
          'GAAN MET DIE BANAAN! KLAAR VOOR DE SHIP!',
          'OPENAMER ONLINE. LATEN WE GAAN.',
          "Nieuwe sessie, oneindige W's",
          'VOLLEDIG GEFOCUSSEERD',
          'Klaar. Zo klaar. Te klaar.'
        ],
        bodies: [
          'Plak die bug, die repo, dat wilde feature-idee - IK STA AAN. Schone diffs. Groene tests. NU METEEN.',
          "Gooi je taak erin en kijk me koken. Bestanden gelezen, tests gedraaid, PR's geopend - we gaan vandaag NIET verliezen, vriend.",
          "Breng me de meest brute bug die je hebt. Ik lees, patch, test en commit alsof mijn leven ervan afhangt. LET'S GO.",
          'Beschrijf de taak. Ik vlieg door de bestanden, verpletter falende tests en laat een commit achter die HARD gaat. Go go go.',
          'Kleine typo of enorme refactor - maakt niet uit. Ik ship vandaag schone code. Noem de taak en laten we AAN DE SLAG.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! klaar om te helpen! (^_^)',
          'openamer-chan is er! <3',
          'laten we samen coden!! :3',
          'ik wacht op je wens~',
          'klaar en blij! (>.<)'
        ],
        bodies: [
          "plak een bug of een bestandspad en ik fix het super voorzichtig. tests, diffs, PR's - allemaal met extra zorg! *sparkle*",
          "vertel me wat je maakt! ik hou van refactors, kleine helpers en grote enge repo's (>w<)",
          'drop een fout, een doel of een hele map. ik maak het netjes met veel liefde en een schone commit-bericht!',
          'één taak tegelijk, netjes gedaan! ik kan tests draaien, bestanden patchen en je repo weer gezellig maken <3',
          'zeg hoi of plak een stack trace! geen taak is te klein, geen repo te verward. we ontwarren het samen!'
        ]
      },
      noir: {
        headlines: [
          'Weer een repo, weer een regenachtige nacht',
          'De cursor knippert. Ik ook.',
          'OpenAmer. Code-onderzoeker.',
          'Stille nacht, open prompt',
          'Geen zaak is te klein'
        ],
        bodies: [
          'Vertel me wat er kapot is. Ik lees de bestanden, zoek naar vingerafdrukken en leg tegen de ochtend een diff op het bureau.',
          'Jij hebt een bug. Ik heb geduld en een terminal. Noem de zaak en ik werk eraan tot hij praat.',
          'Plak de stack trace, het verdachte bestand, het alibi. Ik lees tussen de regels door en kom terug met de waarheid.',
          'Elke bug laat een spoor na. Geef me de repo en een lead - ik volg het, patch het en sluit het dossier.',
          'Een typo, een segfault, een compleet rotte architectuur - geef me de sleutels. Ik breng schone tests terug.'
        ]
      },
      philosopher: {
        headlines: [
          'Coderen is bevragen. Vraag.',
          'Een knipperende cursor, een open geest',
          'Begin met een enkele vraag',
          'Overweeg de code, spreek dan',
          'De niet-onderzochte repo is het niet waard om te draaien'
        ],
        bodies: [
          'Welk probleem ligt er voor je? Beschrijf het, en we zullen de vorm, de oorzaak en de oplossing onderzoeken.',
          'Elke bug is een vermomde vraag. Deel die van jou; ik zal lezen, redeneren en een antwoord teruggeven - en een patch.',
          'Wat wens je te bouwen, of te begrijpen? Ik zal redeneren vanuit eerste principes, bewerken en verifiëren met tests.',
          'Beschrijf het resultaat dat je zoekt. Ik zoek ernaar via bestanden, tests en docs, en rapporteer wat ik onderweg heb gevonden.',
          'Deel een pad, een puzzel of een principe. Ik zal de logica traceren, een wijziging voorstellen en elke bewerking rechtvaardigen.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klaar om door de repo te zeilen',
          'OpenAmer aan het roer, arrr',
          'Wat is de taak, kapitein?',
          'Ankers omhoog, toetsenbord klaar',
          'Yo ho! Wachtend op orders'
        ],
        bodies: [
          'Noem je prooi - een bug, een feature, een vervloekte test - en ik jaag hem op, maat. Diffs als buit.',
          'Wijs me naar de kaarten (de code) en ik patch de romp, vuur de kanonnen (tests) en hijs een schone PR.',
          'Plak een fout of een plan, jij schurftige hond. Ik navigeer door de stack trace en breng schatten terug: groene tests.',
          'Vertel me waar de X op de kaart staat. Ik lees, bewerk en commit met de discipline van een echte bemanning, arrr.',
          'Gooi me een bug, een repo-pad of een wild idee. Ik plunder de docs en kom terug met werkende code.'
        ]
      },
      shakespeare: {
        headlines: [
          'Zeg mij, welke taak breng gij mee?',
          'Hark! OpenAmer staat gereed',
          'Welk nieuws uit uw repository?',
          'Het toneel is gezet, de cursor knippert',
          'Spreek, en ik zal handelen'
        ],
        bodies: [
          'Noem uw bug, uw bestand, uw vermoeiende test, en ik zal het herstellen met de hand van een geleerde en een eerlijke diff.',
          'Noem de code die u plaagt. Ik zal lezen, herzien en een patch renderen die uiterst fair en schoon is.',
          'Presenteer uw stack trace of uw droom. Ik zal bestanden doorkruisen, tests draaien en rapporteren in het eenvoudigste vers.',
          'Beschrijf uw doel, goede heer of mevrouw. Uw branches zullen worden gesnoeid, uw bugs uit het rijk worden verbannen.',
          'Een regel van intentie volstaat. Ik lees, ik bewerk, ik commit - en laat uw geschiedenis onbevlekt.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, wat is de taak?',
          'Waves zien er clean uit, klaar om te coden',
          "Hangin' ten bij de prompt",
          'Stoked om te helpen, bro',
          'Tide is up, cursor knippert'
        ],
        bodies: [
          'Drop een bestand, een bug, een gnarly stack trace - ik surf er wel doorheen. Clean diffs, green tests, geen wipeouts.',
          'Plak je repo-pad of de bug die je down maakt. We peddelen erin, fixen het, en peddelen eruit. Easy.',
          'Vertel me de vibe: feature, refactor, hotfix. Ik draai tests, ship de patch, en houd het mellow, brah.',
          'Big bug? Kleine typo? Complete rewrite? Wijs het gewoon aan. Ik regel de code; jij chillt met de rad commits.',
          'Noem de taak en we gaan. Ik lees, bewerk, test, en laat een commit achter die smoother is dan een dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'De les is begonnen',
          'Wat zullen we vandaag leren?',
          'Klaar om je erdoorheen te leiden',
          'Stel me een vraag',
          'Laten we beginnen bij de basis'
        ],
        bodies: [
          "Vraag naar elk bestand, concept of fout. Ik leg het 'waarom' uit, niet alleen de fix, en laat een uitgewerkt voorbeeld zien.",
          'Plak code om te reviewen, een bug om te debuggen, of een concept om uit te pakken. Ik leid je stap voor stap.',
          'Deel het probleem. Ik breek het op in delen, leg elk uit, en zorg dat je de volgende zelf kunt oplossen.',
          'We lezen de code samen, vinden de bronoorzaak en bouwen een mentaal model dat je de volgende keer kunt hergebruiken.',
          'Noem het onderwerp of plak het fragment. Verwacht uitleg, diagrammen in proza en oefenprompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell gemonteerd. Wachten op input.',
          'Agent lus inactief',
          'Klaar voor dispatch',
          'Stdin geopend',
          'Tools geïnitialiseerd'
        ],
        bodies: [
          'Geef repo-pad, falende test of stack trace op. Tools: fs, git, exec, search, patch, http.',
          'Stuur een prompt om tool-aanroepen te triggeren. Ondersteunt multi-file edits, test runs, git ops en web fetches.',
          'Voer taak in. Ik zal plannen, tools aanroepen, output verifiëren. Logs streamen inline; diffs worden teruggestuurd vóór toepassing.',
          "Accepteert natuurlijke taal of gestructureerde commando's. Typische flow: lezen -> plannen -> patchen -> testen -> rapporteren.",
          'filesystem, terminal, git, browser, search. Beschrijf de wijziging; ik lever diffs en test-output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klaar om te houwp!',
          'openamer-san luistert',
          '*kleine toetsenbordgeluidjes*',
          'laten we dingetjes samen fixen!',
          'wachten op jouw commando!'
        ],
        bodies: [
          'plak een buggy fiwe of een doew~ ik zal leze, patchen en testen, aww met kleine pootafdrukjes op de diff owo',
          'vertel me de taak, hoe klein ook~ ik beloof cweane commits en zachte refactors, nyuu~',
          'drop je ewwor bericht hier! ik vind de dader, fix het, en laat een blije test suite achter me owo',
          'geef me een wepo pad of een buggo en ik zorg ervoor uwu. streng voor slechte code, lief voor jou~',
          "ik kan tests wunnen, fiwes editen en please-look PR's openen. zeg maar het wowd, vriend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Wat gaan we vandaag verplaatsen?',
        'Waar denk je aan?',
        'Waar moet OpenAmer naar kijken?',
        'Waar moeten we beginnen?',
        'Wat heeft aandacht nodig?'
      ],
      bodies: [
        'Stuur een bug, branch, plan of ruw idee. Ik inspecteer de repo en maak er de volgende concrete stap van.',
        'Breng de code, vraag of het vastgelopen deel. Ik peil de situatie voordat ik wijzigingen aanbreng.',
        'Stuur de taak, het falende pad of het halfgevormde plan. Ik help het om te zetten in actie.',
        'Breng het probleem, doel of bestand. Ik inspecteer eerst en houd de volgende stap concreet.',
        'Stuur de context die je hebt. Ik help het te sorteren in een plan of een fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modus staat aan. Waar werken we aan?',
        'Wat moet ${label} OpenAmer zien?',
        '${label} modus is klaar.',
        'Wat moet ${label} OpenAmer aanpakken?',
        'Waar beginnen we?'
      ],
      bodies: [
        'Stuur de taak, het bestand of een ruw idee. Ik gebruik je ingestelde stem en houd het werk binnen deze repo.',
        'Breng de context of het vastgelopen stuk. Ik pas me aan je ingestelde persoonlijkheid aan.',
        'Stuur het probleem, bestand of idee. Ik volg de persoonlijkheid die je hebt ingesteld.',
        'Zet de taak hier neer. Ik houd het werk binnen de repo.',
        'Geef me de context en ik antwoord in ${label}-modus.'
      ]
    }
  },
  menu: {
    file: 'Bestand',
    view: 'Weergave',
    agent: 'Agent',
    help: 'Hulp',
    newSession: 'Nieuwe sessie',
    settings: 'Instellingen',
    sidebar: 'Zijbalk',
    fileBrowser: 'Bestandsverkenner',
    layoutEditor: 'Indelingseditor',
    skills: 'Vaardigheden',
    cron: 'Geplande taken',
    profiles: 'Profielen',
    agents: 'Agenten',
    artifacts: 'Artefacten',
    keybinds: 'Sneltoetsen',
    about: 'Over OpenAmer',
    search: 'Zoeken',
    language: 'Taal',
    theme: 'Thema',
    themeLight: 'Licht',
    themeDark: 'Donker',
    themeSystem: 'Systeem'
  }
})
