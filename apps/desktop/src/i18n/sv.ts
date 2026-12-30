import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/sv'

// sv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sv = defineLocale({
  common: {
    apply: 'Använd',
    back: 'Tillbaka',
    save: 'Spara',
    saving: 'Sparar…',
    cancel: 'Avbryt',
    change: 'Ändra',
    choose: 'Välj',
    clear: 'Rensa',
    close: 'Stäng',
    collapse: 'Fäll ihop',
    confirm: 'Bekräfta',
    connect: 'Anslut',
    connecting: 'Ansluter',
    continue: 'Fortsätt',
    copied: 'Kopierat',
    copy: 'Kopiera',
    copyFailed: 'Kopieringen misslyckades',
    delete: 'Ta bort',
    docs: 'Dokumentation',
    done: 'Klart',
    error: 'Fel',
    expand: 'Fäll ut',
    failed: 'Misslyckades',
    formatJson: 'Formatera JSON',
    free: 'Gratis',
    loading: 'Laddar…',
    notSet: 'Ej inställt',
    refresh: 'Uppdatera',
    remove: 'Ta bort',
    replace: 'Ersätt',
    retry: 'Försök igen',
    run: 'Kör',
    send: 'Skicka',
    set: 'Ställ in',
    skip: 'Hoppa över',
    update: 'Uppdatera',
    tryHint: term => `Prova “${term}”`,
    on: 'På',
    off: 'Av'
  },
  fileMenu: {
    revealFinder: 'Visa i Finder',
    revealExplorer: 'Visa i Utforskaren',
    revealFileManager: 'Öppna överordnad mapp',
    revealInSidebar: 'Visa i filträdet',
    copyPath: 'Kopiera sökväg',
    copyRelativePath: 'Kopiera relativ sökväg',
    rename: 'Byt namn…',
    delete: 'Ta bort',
    renameTitle: 'Byt namn',
    renameLabel: 'Nytt namn',
    deleteTitle: name => `Ta bort ${name}?`,
    deleteBody: 'Den flyttas till Papperskorgen — du kan återställa den därifrån.',
    pathCopied: 'Sökväg kopierad'
  },
  boot: {
    ready: 'OpenAmer Desktop är redo',
    desktopBootFailedWithMessage: message => `Det gick inte att starta skrivbordet: ${message}`,
    steps: {
      connectingGateway: 'Ansluter till skrivbordsgateway',
      loadingSettings: 'Laddar OpenAmer-inställningar',
      loadingSessions: 'Laddar senaste sessioner',
      startingDesktopConnection: 'Startar skrivbordsanslutning',
      startingOpenAmerDesktop: 'Startar OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-bakgrundsprocessen avslutades.',
      backgroundExitedDuringStartup: 'OpenAmer-bakgrundsprocessen avslutades under uppstarten.',
      backendStopped: 'Backend stoppades',
      desktopBootFailed: 'Det gick inte att starta skrivbordet',
      gatewayConnectionLost: 'Förlorade anslutningen till gateway',
      gatewaySignInRequired: 'Inloggning till gateway krävs',
      ipcBridgeUnavailable: 'Skrivbordets IPC-brygga är inte tillgänglig.'
    },
    failure: {
      title: 'OpenAmer kunde inte startas',
      description:
        'Bakgrundsgatewayen startade inte. Prova något av återställningsstegen nedan. Ingenting här raderar dina chattar eller inställningar.',
      remoteTitle: 'Inloggning till fjärrgateway krävs',
      remoteDescription:
        'Din fjärrgateway-session har upphört att gälla. Logga in igen för att återansluta. Ingenting här raderar dina chattar eller inställningar.',
      retry: 'Försök igen',
      repairInstall: 'Reparera installationen',
      useLocalGateway: 'Använd lokal gateway',
      gatewaySettings: 'Gateway-inställningar',
      back: 'Tillbaka',
      openLogs: 'Öppna loggar',
      repairHint: 'Reparationen kör om installationsprogrammet och kan ta några minuter på en ny dator.',
      remoteSignInHint: signInLabel =>
        `Loggar ut den sparade fjärrwebbläsarsessionen och öppnar sedan ${signInLabel}. Använd "Använd lokal gateway" för att växla till den medföljande backend.`,
      signOutAndSignIn: 'Logga ut & logga in',
      remoteFailureHint: 'Kontrollera URL och inloggning i gateway-inställningarna, eller växla till lokal gateway.',
      hideRecentLogs: 'Dölj senaste loggar',
      showRecentLogs: 'Visa senaste loggar',
      signedInTitle: 'Inloggad',
      signedInMessage: 'Återansluter till fjärrgateway…',
      signInIncompleteTitle: 'Inloggning ofullständig',
      signInIncompleteMessage: 'Inloggningsfönstret stängdes innan autentiseringen slutfördes.',
      signInFailed: 'Inloggningen misslyckades',
      signInToRemoteGateway: 'Logga in på fjärrgateway',
      signInWithProvider: provider => `Logga in med ${provider}`,
      identityProvider: 'din identitetsleverantör'
    }
  },
  notifications: {
    region: 'Aviseringar',
    hide: 'Dölj',
    show: 'Visa',
    more: count => `${count} fler ${count === 1 ? 'avisering' : 'aviseringar'}`,
    clearAll: 'Rensa alla',
    dismiss: 'Stäng avisering',
    details: 'Detaljer',
    copyDetail: 'Kopiera detaljer',
    copyDetailFailed: 'Det gick inte att kopiera aviseringsdetaljer',
    backendOutOfDateTitle: 'Backend är föråldrad',
    backendOutOfDateMessage:
      'Din OpenAmer-backend är äldre än denna skrivbordsbygge och fungerar kanske inte korrekt. Uppdatera för att synka dem.',
    installMethodUnsupportedTitle: 'Installationsmetod stöds inte',
    updateOpenAmer: 'Uppdatera OpenAmer',
    updateReadyTitle: 'Uppdatering redo',
    updateReadyMessage: count => `${count} ny ${count === 1 ? 'ändring' : 'ändringar'} tillgänglig.`,
    seeWhatsNew: 'Se vad som är nytt',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT kräver ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs avvisade API-nyckeln (401).',
      gatewayAuthFailed: 'Gateway-autentisering misslyckades — kontrollera din API_SERVER_KEY.',
      methodNotAllowed:
        'Skrivbords-backend avvisade den begäran (405 Method Not Allowed). Försök starta om OpenAmer Desktop.',
      microphonePermission: 'Mikrofonbehörighet nekades.',
      openaiRejectedApiKey: 'OpenAI avvisade API-nyckeln.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avvisade API-nyckeln (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS kräver VOICE_TOOLS_OPENAI_KEY eller OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurera tal till text för att använda röstläget.',
      couldNotStartSession: 'Kunde inte starta röstsessions',
      microphoneAccessDenied: 'Åtkomst till mikrofon nekades.',
      microphoneConstraintsUnsupported: 'Mikrofonbegränsningar stöds inte på den här enheten.',
      microphoneFailed: 'Mikrofonen misslyckades',
      microphoneInUse: 'Mikrofonen används redan av en annan app.',
      microphonePermissionDenied: 'Mikrofonbehörighet nekades.',
      microphoneStartFailed: 'Kunde inte starta mikrofoninspelning.',
      microphoneUnsupported: 'Den här miljön stöder inte mikrofoninspelning.',
      noMicrophone: 'Ingen mikrofon hittades.',
      noSpeechDetected: 'Inget tal upptäcktes',
      playbackFailed: 'Uppspelning av röst misslyckades',
      recordingFailed: 'Inspelning av röst misslyckades',
      transcriptionFailed: 'Transkription av röst misslyckades',
      transcriptionUnavailable: 'Rösttranskription är inte tillgänglig ännu.',
      tryRecordingAgain: 'Försök spela in igen.',
      unavailable: 'Röst otillgänglig'
    },
    native: {
      approvalTitle: 'Godkännande krävs',
      approveAction: 'Godkänn',
      rejectAction: 'Avvisa',
      inputTitle: 'Inmatning krävs',
      inputBody: 'OpenAmer väntar på ditt svar.',
      turnDoneTitle: 'OpenAmer klarade det',
      turnDoneBody: 'Svaret är klart.',
      turnErrorTitle: 'Ronden misslyckades',
      backgroundDoneTitle: 'Bakgrundsaktivitet slutförd',
      backgroundFailedTitle: 'Bakgrundsaktivitet misslyckades',
      creditsTitle: 'Krediter'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programvarurendering aktiv — fjärrskärm upptäckt (${reason}). GPU-acceleration är inaktiverad för att förhindra flimmer.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-krediter slut',
    titleProvider: provider => `Krediter slut — ${provider}`,
    fallbackMessage: 'Ditt konto har slut på krediter. Lägg till krediter för att fortsätta.',
    openBilling: 'Öppna fakturering',
    addCredits: 'Lägg till krediter',
    dismiss: 'Stäng'
  },
  titlebar: {
    hideSidebar: 'Dölj sidofält',
    showSidebar: 'Visa sidofält',
    search: 'Sök',
    searchTitle: 'Sök sessioner, vyer och åtgärder',
    swapSidebarSides: 'Byt sida på sidofältet',
    swapSidebarSidesTitle: 'Växla sidor mellan sessioner och filutforskare',
    hideRightSidebar: 'Dölj höger sidofält',
    showRightSidebar: 'Visa höger sidofält',
    muteHaptics: 'Stäng av haptik',
    unmuteHaptics: 'Slå på haptik',
    openSettings: 'Öppna inställningar',
    openStarmap: 'Öppna minnesgraf',
    openKeybinds: 'Tangentbordsgenvägar',
    layoutEditor: 'Layoutredigerare',
    layoutEditorTitle: 'Layoutredigerare — Cmd/Ctrl+klick återställer layouten',
    minimize: 'Minimera',
    maximize: 'Maximera',
    closeWindow: 'Stäng'
  },
  keybinds: {
    title: 'Tangentbordsgenvägar',
    subtitle: open => `Klicka på en genväg för att ändra den · ${open} öppnar den här panelen igen.`,
    search: 'Sök genvägar…',
    rebind: 'Ändra genväg',
    reset: 'Återställ till standard',
    resetAll: 'Återställ alla',
    pressKey: 'Tryck på en tangent…',
    set: 'inställd',
    conflictWith: label => `Även bunden till “${label}”`,
    categories: {
      composer: 'Skrivfält',
      profiles: 'Profiler',
      session: 'Session',
      navigation: 'Navigering',
      view: 'Vy'
    },
    actions: {
      'keybinds.openPanel': 'Öppna tangentbordsgenvägar',
      'nav.commandPalette': 'Öppna kommandopaletten',
      'nav.commandCenter': 'Öppna kommandocentralen',
      'nav.settings': 'Öppna inställningar',
      'nav.profiles': 'Öppna profiler',
      'nav.skills': 'Öppna färdigheter',
      'nav.messaging': 'Öppna meddelanden',
      'nav.artifacts': 'Öppna artefakter',
      'nav.cron': 'Öppna schemalagda jobb',
      'nav.agents': 'Öppna agenter',
      'session.new': 'Ny session',
      'session.newTab': 'Ny sessionflik',
      'session.newWindow': 'Nytt fönster',
      'session.next': 'Nästa session',
      'session.prev': 'Föregående session',
      'session.slot.1': 'Byt till senaste session 1',
      'session.slot.2': 'Byt till senaste session 2',
      'session.slot.3': 'Byt till senaste session 3',
      'session.slot.4': 'Byt till senaste session 4',
      'session.slot.5': 'Byt till senaste session 5',
      'session.slot.6': 'Byt till senaste session 6',
      'session.slot.7': 'Byt till senaste session 7',
      'session.slot.8': 'Byt till senaste session 8',
      'session.slot.9': 'Byt till senaste session 9',
      'session.focusSearch': 'Sök sessioner',
      'session.togglePin': 'Fäst / lossa aktuell session',
      'workspace.newWorktree': 'Nytt arbetsträd',
      'composer.focus': 'Fokusera skrivfältet',
      'composer.modelPicker': 'Öppna modellväljaren',
      'composer.voice': 'Starta / stoppa röstsamtal',
      'view.toggleSidebar': 'Visa/dölj sessionssidofältet',
      'view.toggleRightSidebar': 'Visa/dölj filbläddraren',
      'view.toggleReview': 'Visa/dölj granskningspanelen',
      'view.showFiles': 'Visa filbläddraren',
      'view.showTerminal': 'Visa/dölj terminalen',
      'view.newTerminal': 'Ny terminal',
      'view.nextTerminal': 'Nästa terminal',
      'view.prevTerminal': 'Föregående terminal',
      'view.closeTerminal': 'Stäng terminalen',
      'view.terminalSelection': 'Skicka terminalmarkering till skrivfältet',
      'view.closeTab': 'Stäng fliken',
      'view.reopenTab': 'Återöppna stängd flik',
      'view.flipPanes': 'Byt sida på sidofältet',
      'appearance.toggleMode': 'Växla ljust / mörkt',
      'profile.default': 'Byt till standardprofil',
      'profile.switch.1': 'Byt till profil 1',
      'profile.switch.2': 'Byt till profil 2',
      'profile.switch.3': 'Byt till profil 3',
      'profile.switch.4': 'Byt till profil 4',
      'profile.switch.5': 'Byt till profil 5',
      'profile.switch.6': 'Byt till profil 6',
      'profile.switch.7': 'Byt till profil 7',
      'profile.switch.8': 'Byt till profil 8',
      'profile.switch.9': 'Byt till profil 9',
      'profile.switch.10': 'Byt till profil 10',
      'profile.switch.11': 'Byt till profil 11',
      'profile.switch.12': 'Byt till profil 12',
      'profile.switch.13': 'Byt till profil 13',
      'profile.switch.14': 'Byt till profil 14',
      'profile.switch.15': 'Byt till profil 15',
      'profile.switch.16': 'Byt till profil 16',
      'profile.switch.17': 'Byt till profil 17',
      'profile.switch.18': 'Byt till profil 18',
      'profile.next': 'Nästa profil',
      'profile.prev': 'Föregående profil',
      'profile.toggleAll': 'Växla vy för alla profiler',
      'profile.create': 'Skapa profil',
      'composer.send': 'Skicka meddelande',
      'composer.newline': 'Infoga radbrytning',
      'composer.steer': 'Styr den pågående turen',
      'composer.queue': 'Köa meddelande',
      'composer.sendQueued': 'Skicka nästa köade tur',
      'composer.mention': 'Referera filer, mappar, URL:er',
      'composer.slash': 'Palett för snedstreckskommandon',
      'composer.help': 'Snabbhjälp',
      'composer.history': 'Växla snabbfönster / historik',
      'composer.cancel': 'Stäng snabbfönster · avbryt körning'
    }
  },
  language: {
    label: 'Språk',
    description: 'Välj språk för skrivbordsgränssnittet.',
    saving: 'Sparar språk…',
    saveError: 'Uppdatering av språk misslyckades',
    switchTo: 'Byt språk',
    searchPlaceholder: 'Sök språk…',
    noResults: 'Inga språk hittades'
  },
  settings: {
    closeSettings: 'Stäng inställningar',
    exportConfig: 'Exportera konfiguration',
    importConfig: 'Importera konfiguration',
    resetToDefaults: 'Återställ till standard',
    resetConfirm: 'Återställa alla inställningar till OpenAmers standardvärden?',
    exportFailed: 'Exporten misslyckades',
    resetFailed: 'Återställningen misslyckades',
    nav: {
      providers: 'Leverantörer',
      providerAccounts: 'Konton',
      providerApiKeys: 'API-nycklar',
      providerCustomEndpoints: 'Anpassade slutpunkter',
      gateway: 'Nätverksbrygga',
      apiKeys: 'Verktyg & nycklar',
      keybinds: 'Tangentbordsgenvägar',
      keysTools: 'Verktyg',
      keysSettings: 'Inställningar',
      mcp: 'MCP',
      archivedChats: 'Arkiverade chattar',
      about: 'Om',
      billing: 'Fakturering',
      notifications: 'Aviseringar',
      plugins: 'Tillägg',
      groups: {
        chat: 'Chatt & svar',
        connect: 'Åtkomst & nycklar',
        behavior: 'Beteende',
        surface: 'Gränssnitt',
        system: 'System'
      },
      appearanceViews: {
        display: 'Visning',
        language: 'Språk',
        pet: 'Följeslagare',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Huvudmodell',
        fallback: 'Reservmodeller',
        auxiliary: 'Hjälpmodeller',
        subagents: 'Underagenter',
        moa: 'Blandning av agenter'
      }
    },
    plugins: {
      title: 'Skrivbordsplugins',
      blurb:
        'UI-tillägg som läses in i den här appen – medföljer bygget eller läggs i mappen desktop-plugins (inklusive sådana som OpenAmer skriver). Om du inaktiverar läses ett plugin ur direkt och ändringen består efter omstart.',
      count: n => `${n} installerade`,
      openFolder: 'Öppna pluginmappen',
      rescan: 'Skanna igen',
      reveal: 'Visa i filhanteraren',
      enable: 'Aktivera',
      disable: 'Inaktivera',
      failed: 'misslyckades',
      empty: 'Inga skrivbordsplugins installerade än.',
      kinds: {
        bundled: 'medföljande',
        disk: 'på disk',
        runtime: 'körning'
      },
      manage: 'Hantera agent-plugins'
    },
    notifications: {
      title: 'Aviseringar',
      intro:
        'Inbyggda skrivbordsaviseringar, separata från aviseringar i appen. De är lokala för enheten – varje dator har sina egna inställningar.',
      enableAll: 'Aktivera aviseringar',
      enableAllDesc: 'Huvudbrytare. Stäng av den för att tysta alla aviseringar nedan.',
      focusedHint: 'Slutförandeaviseringar visas bara när OpenAmer körs i bakgrunden.',
      kinds: {
        approval: {
          label: 'Godkännande krävs',
          description: 'Ett kommando väntar på att du godkänner eller avvisar det.'
        },
        input: {
          label: 'Indata krävs',
          description: 'OpenAmer ställde en fråga eller behöver ett lösenord eller en hemlighet.'
        },
        turnDone: {
          label: 'Svar klart',
          description: 'En omgång slutfördes medan OpenAmer kördes i bakgrunden.'
        },
        turnError: {
          label: 'Omgången misslyckades',
          description: 'En agentkörning avslutades med ett fel.'
        },
        backgroundDone: {
          label: 'Bakgrundsuppgift klar',
          description: 'Ett terminalkommando i bakgrunden slutfördes.'
        },
        credits: {
          label: 'Kreditvarningar',
          description: 'Kreditåtkomst har pausats eller återställts.'
        }
      },
      test: 'Skicka testavisering',
      testTitle: 'OpenAmer',
      testBody: 'Aviseringar fungerar.',
      testSent: 'Test skickat. Om inget visas, kontrollera operativsystemets aviseringsbehörigheter och Fokus/Stör ej.',
      testUnsupported: 'Det här systemet stöder inte inbyggda aviseringar.',
      completionSoundTitle: 'Ljud vid slutförande',
      completionSoundDesc: 'Spelas när en agentkörning slutförs. Välj en förinställning och förhandsgranska den här.',
      completionSoundPreview: 'Förhandsgranska'
    },
    sections: {
      model: 'Modell',
      chat: 'Chatt',
      appearance: 'Utseende',
      workspace: 'Arbetsyta',
      safety: 'Säkerhet',
      memory: 'Minne & kontext',
      voice: 'Röst',
      advanced: 'Avancerat'
    },
    searchPlaceholder: {
      about: 'Om OpenAmer Desktop',
      config: 'Sök inställningar...',
      gateway: 'Gateway-anslutning...',
      keys: 'Sök API-nycklar...',
      mcp: 'Sök MCP-servrar...',
      sessions: 'Sök arkiverade sessioner...'
    },
    modeOptions: {
      light: {
        label: 'Ljust',
        description: 'Ljusa ytor'
      },
      dark: {
        label: 'Mörkt',
        description: 'Arbetsyta med lite blänk'
      },
      system: {
        label: 'System',
        description: 'Följ systemets utseende'
      }
    },
    appearance: {
      title: 'Utseende',
      intro:
        'Det här är visningspreferenser endast för skrivbordet. Läget styr ljusstyrkan; temat styr accentpaletten och chattytans stil.',
      colorMode: 'Färgläge',
      colorModeDesc: 'Välj ett fast läge eller låt OpenAmer följa systeminställningen.',
      toolViewTitle: 'Visning av verktygsanrop',
      toolViewDesc: 'Produkt döljer råa verktygsdata; Teknisk visar fullständig in-/utdata.',
      uiScaleTitle: 'UI-skala',
      uiScaleDesc: (percent: number) =>
        `Skalar text och kontroller i hela appen. Cmd/Ctrl med +, - och 0 fungerar också. Nuvarande: ${percent} %.`,
      translucencyTitle: 'Fönstergenomskinlighet',
      translucencyDesc: 'Se ditt skrivbord genom hela fönstret. Endast macOS och Windows.',
      backdropTitle: 'Chattbakgrund',
      backdropDesc: 'Den svaga statybilden bakom samtalet.',
      embedsTitle: 'Inbäddat innehåll',
      embedsDesc:
        'Rika förhandsvisningar laddas från tredjepartswebbplatser (YouTube, X, …). Fråga visar en platshållare tills du tillåter var och en; Alltid laddar automatiskt; Av behåller vanliga länkar.',
      embedsAsk: 'Fråga',
      embedsAlways: 'Alltid',
      embedsOff: 'Av',
      embedsReset: (count: number) => `Återställ ${count} tillåten ${count === 1 ? 'tjänst' : 'tjänster'}`,
      product: 'Produkt',
      productDesc: 'Vänlig verktygsaktivitet med koncisa sammanfattningar.',
      technical: 'Teknisk',
      technicalDesc: 'Inkluderar råa argument/resultat och detaljer på låg nivå.',
      themeTitle: 'Tema',
      themeDesc: 'Endast skrivbordspaletter. Det valda läget tillämpas ovanpå.',
      themeProfileNote: profile => `Sparad för profilen ${profile} — varje profil behåller sitt eget tema.`,
      installTitle: 'Installera från VS Code',
      installDesc:
        'Klistra in ett Marketplace-tilläggs-ID (t.ex. dracula-theme.theme-dracula) för att konvertera dess färgtema till ett skrivbordspalett.',
      installPlaceholder: 'utgivare.tillägg',
      installButton: 'Installera',
      installing: 'Installerar…',
      installError: 'Det gick inte att installera det temat.',
      installed: name => `Installerade “${name}”.`,
      removeTheme: 'Ta bort tema',
      importedBadge: 'Importerat',
      pet: {
        title: 'Husdjur',
        intro:
          'Adoptera en animerad petdex-maskot som flyter ovanpå appen och reagerar på vad OpenAmer gör – springer när verktyg körs, firar vid framgång, surar vid fel.',
        restartHint:
          'Husdjuren behöver en snabb omstart – den körande appen startades innan den här funktionen lades till. Avsluta och öppna OpenAmer igen och kom tillbaka hit.',
        on: 'På',
        off: 'Av',
        scaleTitle: 'Storlek',
        scaleDesc: 'Ändra storlek på den flytande maskoten. Gäller direkt överallt.',
        roamTitle: 'Vandra',
        roamDesc: 'Låt husdjuret vandra fritt i fönstret när det är inaktivt.',
        chooseTitle: 'Välj ett husdjur',
        chooseDesc: 'När du väljer ett installeras det (vid behov) och blir aktivt.',
        searchPlaceholder: 'Sök husdjur…',
        unreachable: 'Kunde inte nå petdex-galleriet. Kontrollera anslutningen och öppna sidan igen.',
        noMatch: query => `Inga husdjur matchar "${query}".`,
        installedTag: 'installerad',
        generatedTag: 'Genererad',
        countCapped: (cap, total) => `Visar ${cap} av ${total} – skriv för att filtrera.`,
        count: n => `${n} ${n === 1 ? 'husdjur' : 'husdjur'}.`,
        uninstall: name => `Avinstallera ${name}`,
        delete: name => `Ta bort ${name}`,
        deleteTitle: name => `Ta bort ${name}?`,
        deleteBody: 'Detta tar bort husdjuret permanent – det kan inte installeras om.',
        deleteConfirm: 'Ta bort',
        rename: name => `Byt namn på ${name}`,
        renameTitle: 'Byt namn på husdjuret',
        renamePlaceholder: 'Namnge ditt husdjur',
        renameSave: 'Spara',
        exportPet: name => `Exportera ${name}`,
        adoptFailed: slug => `Kunde inte adoptera ${slug}`,
        uninstallFailed: slug => `Kunde inte avinstallera ${slug}`,
        renameFailed: slug => `Kunde inte byta namn på ${slug}`,
        exportFailed: slug => `Kunde inte exportera ${slug}`,
        noneAvailable: 'Inga husdjur tillgängliga att slå på just nu.',
        turnOnFailed: 'Kunde inte slå på husdjuret.',
        turnOffFailed: 'Kunde inte slå av husdjuret.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongrön på svart — matrixterminal',
        ember: 'Varm karmosin och brons — smedjey',
        midnight: 'Djup blåviolett med kalla accenter',
        mono: 'Ren gråskala — minimal och fokuserad',
        openamer: 'Glasneutraler med OpenAmer-blå accenter',
        'openamer-2026': 'Neutrala gråer, nästan svarta åtgärder, pill-kompositör — 2026-standarden',
        slate: 'Kall slåtben — fokuserat utvecklartema',
        'openamer-2027': 'Flerskiktad papperscanvas, obsidiansvart, en blå signal — 2027 års standard'
      },
      themeSearchPlaceholder: 'Sök bland dina teman eller på VS Code Marketplace…',
      themeMarketplaceTag: 'Från VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Skrivbord',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version otillgänglig',
      updates: 'Uppdateringar',
      checkNow: 'Kontrollera nu',
      checking: 'Kontrollerar…',
      seeWhatsNew: 'Se vad som är nytt',
      updateNow: 'Uppdatera nu',
      releaseNotes: 'Versionsinformation',
      onLatest: 'Du har den senaste versionen.',
      installing: 'En uppdatering installeras just nu.',
      cantUpdate: 'Denna bygge kan inte uppdatera sig själv inifrån appen.',
      cantReach: 'Vi kunde inte nå uppdateringsservern.',
      tapCheck: 'Tryck på "Kontrollera nu" för att söka uppdateringar.',
      updateReady: count =>
        `En ny uppdatering är klar (${count} ${count === 1 ? 'ändring' : 'ändringar'} ingår).`,
      lastChecked: age => `Senast kontrollerad ${age}`,
      justNowSuffix: ' · just nu',
      automaticUpdates: 'Automatiska uppdateringar',
      automaticUpdatesDesc:
        'OpenAmer kontrollerar automatiskt uppdateringar i bakgrunden och meddelar dig när en är redo.',
      branchCommit: (branch, commit) => `Gren ${branch} · Incheckning ${commit}`,
      never: 'aldrig',
      justNow: 'just nu',
      minAgo: count => `${count} min sedan`,
      hoursAgo: count => `${count} timmar sedan`,
      daysAgo: count => `${count} dagar sedan`
    },
    config: {
      none: 'Ingen',
      noneParen: '(ingen)',
      builtinOnly: 'Endast inbyggt',
      notSet: 'Inte inställt',
      commaSeparated: 'kommaseparerade värden',
      loading: 'Läser in OpenAmer-konfiguration...',
      emptyTitle: 'Inget att konfigurera',
      emptyDesc: 'Det här avsnittet har inga justerbara inställningar.',
      failedLoad: 'Det gick inte att läsa in inställningarna',
      autosaveFailed: 'Det gick inte att spara automatiskt',
      imported: 'Konfigurationen har importerats',
      invalidJson: 'Ogiltig konfigurations-JSON',
      keepAwakeTitle: 'Håll datorn vaken',
      keepAwakeDesc:
        'Hindra datorn från att somna så att långa körningar eller körningar över natten kan fortsätta. Skärmen kan fortfarande dimmas.'
    },
    credentials: {
      pasteKey: 'Klistra in nyckel',
      pasteLabelKey: label => `Klistra in ${label}-nyckel`,
      optional: 'Valfritt',
      enterValueFirst: 'Ange ett värde först.',
      couldNotSave: 'Det gick inte att spara autentiseringsuppgiften.',
      remove: 'Ta bort',
      getKey: 'Hämta en nyckel',
      saving: 'Sparar'
    },
    envActions: {
      actionsFor: label => `Åtgärder för ${label}`,
      credentialActions: 'Åtgärder för autentiseringsuppgifter',
      manageInKeys: 'Hantera i API-nycklar',
      docs: 'Dokumentation',
      hideValue: 'Dölj värde',
      revealValue: 'Visa värde',
      replace: 'Ersätt',
      set: 'Ange',
      clear: 'Rensa'
    },
    gateway: {
      loading: 'Läser in gateway-inställningar...',
      unavailableTitle: 'Gateway-inställningar är inte tillgängliga',
      unavailableDesc: 'IPC-bryggan i skrivbordsappen exponerar inte gateway-inställningar.',
      title: 'Gateway-anslutning',
      envOverride: 'åsidosättning via miljövariabel',
      intro:
        'OpenAmer Desktop startar sin egen lokala gateway som standard. Använd en fjärrgateway när du vill att appen ska styra en redan körande OpenAmer-backend på en annan dator eller bakom en betrodd proxy. Välj en profil nedan för att ge den en egen fjärrvärd.',
      appliesTo: 'Gäller för',
      allProfiles: 'Alla profiler',
      defaultConnection: 'Standardanslutning för varje profil som inte har någon egen åsidosättning.',
      profileConnection: profile =>
        `Anslutning som endast används när “${profile}” är den aktiva profilen. Välj Använd standardgateway för att ta bort dess åsidosättning.`,
      envOverrideTitle: 'Miljövariabler styr den här skrivbordssessionen.',
      envOverrideDesc:
        'Ta bort OPENAMER_DESKTOP_REMOTE_URL och OPENAMER_DESKTOP_REMOTE_TOKEN för att använda den sparade inställningen nedan.',
      modeTitle: 'Anslutningsläge',
      localTitle: 'Lokal gateway',
      localDesc: 'Starta en privat OpenAmer-backend på localhost. Detta är standard och fungerar offline.',
      inheritTitle: 'Använd standardgateway',
      inheritDesc: 'Ta bort profilens åsidosättning och använd standardanslutningen.',
      remoteTitle: 'Fjärrgateway',
      remoteDesc: 'Anslut detta skrivbordsskal till en fjärr-OpenAmer-backend.',
      remoteAuthHint:
        'Värdbaserade gateways använder OAuth eller användarnamn och lösenord; egenhostade kan använda en sessionstoken.',
      cloudTitle: 'OpenAmer moln',
      cloudDesc:
        'Logga in en gång på OpenAmer Cloud och välj bland agenterna på ditt konto – ingen URL att klistra in.',
      cloudSignInTitle: 'OpenAmer moln',
      cloudSignIn: 'Logga in på OpenAmer Cloud',
      cloudSignedIn: 'Inloggad på OpenAmer Cloud',
      cloudNeedsSignIn: 'Logga in på OpenAmer Cloud för att hitta agenterna på ditt konto.',
      cloudSignedInDesc: 'Du är inloggad. Välj en agent nedan; sessionen uppdateras automatiskt.',
      cloudAgentsTitle: 'Dina agenter',
      cloudOrgPickerTitle: 'Välj en organisation',
      cloudOrgSelect: 'Välj',
      cloudOrgChange: 'Byt org',
      cloudOrgRole: role => `Roll: ${role}`,
      cloudLoadingAgents: 'Laddar dina agenter…',
      cloudNoAgents: {
        before: 'Inga agenter hittades på det här kontot. Skapa en i ',
        linkText: 'OpenAmer-portal',
        after: ', uppdatera sedan.'
      },
      cloudRefresh: 'Uppdatera',
      cloudConnect: 'Anslut',
      cloudConnecting: 'Ansluter…',
      cloudDiscoverFailed: 'Det gick inte att läsa in dina OpenAmer Cloud-agenter',
      cloudConnectFailed: 'Det gick inte att ansluta till den agenten',
      cloudSignInFailed: 'Inloggningen till OpenAmer Cloud misslyckades',
      cloudSignedOutTitle: 'Utloggad från OpenAmer Cloud',
      cloudSignedOutMessage: 'Rensade OpenAmer Cloud-sessionen.',
      cloudConnectedTitle: 'Ansluten',
      cloudConnectedPill: 'Ansluten',
      cloudConnectedTo: name => `Ansluten till ${name}.`,
      cloudAgentProvisioning: 'Etablerar…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Fjärr-URL',
      remoteUrlDesc: 'Bas-URL för fjärrpanelens backend. Sökvägsprefix stöds, till exempel /openamer.',
      probing: 'Kontrollerar hur denna gateway autentiserar…',
      probeError: 'Kunde inte nå denna gateway ännu. Kontrollera URL:en – autentiseringsmetoden visas när den svarar.',
      signedIn: 'Inloggad',
      signIn: 'Logga in',
      signOut: 'Logga ut',
      signInWith: provider => `Logga in med ${provider}`,
      authTitle: 'Autentisering',
      authSignedInPassword:
        'Denna gateway använder användarnamn och lösenord. Du är inloggad; sessionen förnyas automatiskt.',
      authSignedInOauth: 'Denna gateway använder OAuth. Du är inloggad; sessionen förnyas automatiskt.',
      authNeedsPassword:
        'Denna gateway använder användarnamn och lösenord. Logga in för att auktorisera detta skrivbordsprogram.',
      authNeedsOauth: provider =>
        `Denna gateway använder OAuth. Logga in med ${provider} för att auktorisera detta skrivbordsprogram.`,
      tokenTitle: 'Sessionstoken',
      tokenDesc:
        'Dashboardens sessionstoken som används för REST- och WebSocket-åtkomst. Lämna tomt för att behålla den sparade token.',
      existingToken: value => `Befintlig token ${value}`,
      savedToken: 'sparad',
      pasteSessionToken: 'Klistra in sessionstoken',
      testRemote: 'Testa fjärranslutning',
      saveForRestart: 'Spara till nästa omstart',
      saveAndReconnect: 'Spara och återanslut',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Visa desktop.log i filhanteraren – användbart när gatewayen inte startar.',
      openLogs: 'Öppna loggar',
      incompleteTitle: 'Fjärrgateway ofullständig',
      incompleteSignIn: 'Ange en fjärr-URL och logga in innan du växlar till fjärr.',
      incompleteToken: 'Ange en fjärr-URL och sessionstoken innan du växlar till fjärr.',
      incompleteSignInTest: 'Ange en fjärr-URL och logga in innan du testar.',
      incompleteTokenTest: 'Ange en fjärr-URL och sessionstoken innan du testar.',
      enterUrlFirst: 'Ange en fjärr-URL först.',
      restartingTitle: 'Gatewayanslutningen startar om',
      savedTitle: 'Gatewayinställningar sparade',
      restartingMessage: 'OpenAmer Desktop återansluter med de sparade inställningarna – skalet förblir öppet.',
      savedMessage: 'Sparat till nästa omstart.',
      connectedTo: (baseUrl, version) => `Ansluten till ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Fjärrgateway nåbar',
      signedOutTitle: 'Utloggad',
      signedOutMessage: 'Rensade fjärrgatewayens session.',
      failedLoad: 'Gatewayinställningarna kunde inte läsas in',
      signInFailed: 'Inloggning misslyckades',
      signOutFailed: 'Utloggning misslyckades',
      testFailed: 'Test av fjärrgateway misslyckades',
      applyFailed: 'Kunde inte tillämpa gateway-inställningar',
      saveFailed: 'Kunde inte spara gateway-inställningar',
      sshTitle: 'Anslut via SSH',
      sshDesc:
        'OpenAmer startas på fjärrvärden via SSH och tunnlas till denna app — inget att starta eller exponera själv. Kräver fungerande nyckelbaserad SSH-åtkomst till värden.',
      sshTrustHint: 'Den första presenterade värdnyckeln betros och låses; senare ändringar blockeras.',
      sshHostTitle: 'Värd',
      sshHostDesc: 'användare@värd, eller ett värdalias från ~/.ssh/config.',
      sshHostPick: 'Välj en värd…',
      sshHostPickTitle: 'Värd',
      sshHostPickDesc: 'Ett värdalias från ~/.ssh/config, eller Anpassad för att skriva en.',
      sshHostCustom: 'Anpassad (ange manuellt)…',
      sshUserTitle: 'Användare',
      sshUserDesc: 'Tomt = ~/.ssh/config eller din nuvarande användare.',
      sshUserPlaceholder: 'från ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tomt = 22 eller porten i ~/.ssh/config.',
      sshKeyTitle: 'Identitetsfil',
      sshKeyDesc: 'Sökväg till privat nyckel. Tomt = ssh-agent eller ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-sökväg (valfritt)',
      sshOpenAmerPathDesc: 'Fullständig sökväg till den fjärrstyrda openamer-binären. Tomt = automatisk detektering.',
      sshOpenAmerPathPlaceholder: 'automatisk detektering',
      sshTestConnection: 'Testa SSH',
      sshConnect: 'Anslut',
      sshButtonsHint: 'Spara gäller vid nästa start. Anslut återansluter nu.',
      sshReachable: (host, platform) => `Nåbar: ${host} (${platform}) — OpenAmer hittades`,
      sshIncompleteHost: 'Ange en SSH-värd innan du ansluter.',
      sshErrUnreachable: 'Kunde inte nå värden via SSH. Kontrollera värd, port och nätverk.',
      sshErrAuth:
        'SSH-autentisering misslyckades. Ladda nyckeln i ssh-agent (ssh-add) eller ange IdentityFile i ~/.ssh/config — OpenAmer kör ssh icke-interaktivt.',
      sshErrHostKey:
        'Värdnyckeln har ÄNDRATS sedan du senast anslöt. Verifiera att det är väntat och kör sedan ssh-keygen -R <host> och anslut igen.',
      sshErrNotInstalled:
        'OpenAmer är inte installerat på fjärrvärden. Installera det där (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eller ange sökvägen till OpenAmer.',
      sshErrPlatform:
        'Fjärrplattformen stöds inte. SSH-läget för skrivbordet i OpenAmer stöder Linux-, macOS- och Windows-fjärrvärdar.',
      sshErrTimeout: 'SSH-anslutningen tog för lång tid. Värden kan vara onåbar eller i viloläge.',
      sshErrUpdateRequired: 'Uppdatera OpenAmer på fjärrvärden innan du ansluter med skrivbords-SSH.',
      sshErrUnknown: 'SSH-anslutningen misslyckades.'
    },
    keys: {
      loading: 'Läser in API-nycklar och autentiseringsuppgifter...',
      failedLoad: 'Det gick inte att läsa in API-nycklar',
      empty: 'Inget har konfigurerats i den här kategorin ännu.'
    },
    mcp: {
      loading: 'Läser in MCP-servrar...',
      failedLoad: 'Det gick inte att läsa in MCP-konfigurationen',
      nameRequiredTitle: 'Namn krävs',
      nameRequiredMessage: 'Ange en konfigurationsnyckel för den här MCP-servern.',
      objectRequired: 'Serverkonfigurationen måste vara ett JSON-objekt',
      invalidJson: 'Ogiltig MCP-JSON',
      saveFailed: 'Det gick inte att spara',
      removeFailed: 'Borttagning misslyckades',
      gatewayUnavailableTitle: 'Gatewayen är otillgänglig',
      gatewayUnavailableMessage: 'Återanslut gatewayen innan MCP laddas om.',
      reloadedTitle: 'MCP-verktyg omladdade',
      reloadedMessage: 'Nya verktygsscheman gäller för nya turer.',
      reloadFailed: 'MCP-omladdning misslyckades',
      savedTitle: 'MCP-server sparad',
      savedMessage: name => `${name} tillämpas efter MCP-omladdning.`,
      newServer: 'Ny server',
      reload: 'Ladda om MCP',
      reloading: 'Laddar om...',
      emptyTitle: 'Inga MCP-servrar',
      emptyDesc: 'Lägg till en stdio- eller HTTP-server för att exponera MCP-verktyg.',
      disabled: 'inaktiverad',
      editServer: 'Redigera server',
      name: 'Namn',
      serverJson: 'Server-JSON',
      remove: 'Ta bort',
      saveServer: 'Spara server',
      test: 'Testa anslutning',
      testing: 'Testar...',
      testOk: count => `Ansluten — ${count} ${count === 1 ? 'verktyg' : 'verktyg'} tillgängliga`,
      testFailed: 'Anslutningen misslyckades',
      enableServer: name => `Aktivera ${name}`,
      disableServer: name => `Inaktivera ${name}`,
      serverEnabled: name => `${name} aktiverad — gäller nya sessioner.`,
      serverDisabled: name => `${name} inaktiverad — gäller nya sessioner.`,
      toggleFailed: name => `Kunde inte växla ${name}`,
      tabServers: 'Servrar',
      tabCatalog: 'Katalog',
      catalogLoading: 'Läser in MCP-katalogen...',
      catalogLoadFailed: 'Det gick inte att läsa in MCP-katalogen',
      catalogEmpty: 'Inga katalogposter tillgängliga.',
      catalogInstalled: 'Installerad',
      catalogEnabled: 'Aktiverad',
      catalogNeedsInstall: 'Behöver byggas',
      catalogInstall: 'Installera',
      catalogInstalling: 'Installerar...',
      catalogInstallStarted: name => `Installerar ${name}... gäller nya sessioner när det är klart.`,
      catalogInstallFailed: name => `Det gick inte att installera ${name}`,
      catalogEnvPrompt: name => `${name} kräver inloggningsuppgifter`,
      catalogEnvRequired: 'Fyll i de obligatoriska värdena innan du installerar.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktiverad`,
      statusConnecting: 'Ansluter…',
      statusNeedsAuth: 'Kräver autentisering',
      statusError: 'Fel',
      statusOff: 'Av',
      allServers: 'Alla servrar',
      authenticatedTitle: 'Autentiserad',
      authenticatedMessage: (server, count) => `${server}: ${count} verktyg`,
      waitingForBrowser: 'Väntar på webbläsaren…',
      authenticate: 'Autentisera',
      unsavedConnect: 'Osparat — spara mcp.json för att ansluta.',
      enableTool: tool => `Aktivera ${tool}`,
      disableTool: tool => `Inaktivera ${tool}`,
      noOutput: 'Ingen utdata ännu.'
    },
    model: {
      loading: 'Läser in modellkonfiguration...',
      appliesDesc:
        'Gäller nya sessioner. Använd modellväljaren i inmatningsfältet för att snabbt byta modell i den aktiva chatten.',
      provider: 'Leverantör',
      model: 'Modell',
      applying: 'Tillämpar...',
      defaultsLabel: 'Standardvärden',
      reasoning: 'Resonemang',
      reasoningOff: 'Av',
      defaultsFailed: 'Kunde inte spara modellstandardvärden',
      auxiliaryTitle: 'Hjälpmodeller',
      resetAllToMain: 'Återställ alla till huvudmodellen',
      auxiliaryDesc:
        'Hjälpuppgifter körs som standard på huvudmodellen. Tilldela en egen modell till en uppgift för att åsidosätta detta.',
      setToMain: 'Använd huvudmodellen',
      change: 'Ändra',
      autoUseMain: 'auto · använd huvudmodellen',
      providerDefault: '(leverantörsstandard)',
      fallbackAdd: 'Lägg till reserv',
      fallbackEmpty: 'Inga reservmodeller – standardmodellen används om den inte misslyckas.',
      notInCatalog: 'finns inte i leverantörens modellista – anrop kan falla tillbaka till en reserv.',
      tasks: {
        vision: {
          label: 'Syn',
          hint: 'Bildanalys'
        },
        web_extract: {
          label: 'Webbutdrag',
          hint: 'Sidsammanfattning'
        },
        compression: {
          label: 'Komprimering',
          hint: 'Kontextkomprimering'
        },
        skills_hub: {
          label: 'Skillshubb',
          hint: 'Sök skills'
        },
        approval: {
          label: 'Godkännande',
          hint: 'Smart autogodkännande'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-verktygsrouting'
        },
        title_generation: {
          label: 'Titelgenerering',
          hint: 'Sesionstitlar'
        },
        curator: {
          label: 'Kurator',
          hint: 'Granskning av skillanvändning'
        }
      },
      moaDesc:
        'Konfigurera namngivna förinställningar som visas som modeller under leverantören Mixture of Agents. Aggregatorn är den agerande modellen – den kör varje steg i verktygsslingan och större delen av körkostnaden faktureras hos dess leverantör.',
      staleAux: (count, names, provider) =>
        `${count} hjälpuppgift${count === 1 ? '' : 's'} (${names}) körs fortfarande på ${provider}, inte din huvudmodell.`,
      otherProviders: 'andra leverantörer',
      setDefault: 'Ange som standard',
      addPreset: 'Lägg till förinställning',
      addReference: 'Lägg till referensmodell',
      aggregator: 'Sammanställare'
    },
    providers: {
      connectAccount: 'Anslut ett konto',
      haveApiKey: 'Har du en API-nyckel i stället?',
      intro:
        'Logga in med en prenumeration – ingen API-nyckel att kopiera. OpenAmer kör webbläsarinloggningen åt dig, direkt här i appen.',
      connected: 'Ansluten',
      collapse: 'Fäll ihop',
      connectAnother: 'Anslut en annan leverantör',
      otherProviders: 'Andra leverantörer',
      disconnect: 'Koppla från',
      disconnectInTerminal: 'Koppla från (kör borttagningskommandot i terminalen)',
      removeConfirm: provider => `Ta bort ${provider}?`,
      removeExternalGeneric: provider => `${provider} hanteras av sitt eget CLI – ta bort det där.`,
      removeKeyManaged: provider => `${provider} konfigureras med en API-nyckel. Ta bort den under API-nycklar.`,
      removeTerminalConfirm: (provider, command) =>
        `Koppla från ${provider}? Detta kör "${command}" i terminalen för att rensa uppgifterna.`,
      removeTerminalRunning: provider => `Kör frånkoppling av ${provider} i terminalen…`,
      removedTitle: 'Kontot har tagits bort',
      removedMessage: provider => `${provider} har tagits bort.`,
      failedRemove: provider => `Det gick inte att ta bort ${provider}`,
      noProviderKeys: 'Inga API-nycklar för leverantörer tillgängliga.',
      searchKeys: 'Sök leverantörer…',
      noKeysMatch: 'Inga leverantörer matchar din sökning.',
      localEndpoint: {
        title: 'Lokal / anpassad slutpunkt',
        description: 'Peka OpenAmer mot valfri OpenAI-kompatibel slutpunkt (Zyphra, vLLM, llama.cpp, Ollama m.fl.).'
      },
      loading: 'Läser in leverantörer...'
    },
    sessions: {
      loading: 'Läser in arkiverade sessioner…',
      archivedTitle: 'Arkiverade sessioner',
      archivedIntro:
        'Arkiverade chattar döljs i sidofältet men behåller alla sina meddelanden. Ctrl/⌘-klicka på en chatt i sidofältet för att arkivera den.',
      emptyArchivedTitle: 'Inget arkiverat',
      emptyArchivedDesc: 'Arkivera en chatt för att dölja den här.',
      unarchive: 'Avarkivera',
      deletePermanently: 'Ta bort permanent',
      messages: count => `${count} ${count === 1 ? 'meddelande' : 'meddelanden'}`,
      restored: 'Återställd',
      deleteConfirm: title => `Radera "${title}" permanent? Detta kan inte ångras.`,
      autoArchiveTitle: 'Autoarkivera inaktiva chattar',
      autoArchiveDesc:
        'Arkivera automatiskt chattar som du inte har rört på ett tag. Fästa chattar arkiveras aldrig, och inget raderas – arkiverade chattar flyttas bara hit.',
      autoArchiveDaysLabel: 'Arkivera efter',
      autoArchiveDaysUnit: 'dagars inaktivitet',
      autoArchiveFailed: 'Det gick inte att uppdatera autoarkivering',
      defaultDirTitle: 'Standardprojektkatalog',
      defaultDirDesc:
        'Nya sessioner startar i den här mappen om du inte väljer en annan. Lämna den tom för att använda din hemkatalog.',
      defaultDirUpdated:
        'Standardprojektkatalogen har uppdaterats – starta en ny chatt (Ctrl/⌘+N) för att ändringen ska gälla',
      defaultsTo: label => `Standardvärdet är ${label}.`,
      change: 'Ändra',
      choose: 'Välj',
      clear: 'Rensa',
      notSet: 'Inte angivet',
      failedLoad: 'Det gick inte att läsa in arkiverade sessioner',
      unarchiveFailed: 'Avarkivering misslyckades',
      deleteFailed: 'Radering misslyckades',
      updateDirFailed: 'Det gick inte att uppdatera standardkatalogen',
      clearDirFailed: 'Kunde inte rensa standardkatalogen'
    },
    toolsets: {
      loadingConfig: 'Läser in konfiguration',
      savedTitle: 'Autentiseringsuppgift sparad',
      savedMessage: key => `${key} uppdaterades.`,
      removedTitle: 'Autentiseringsuppgift borttagen',
      removedMessage: key => `${key} togs bort.`,
      failedSave: key => `Kunde inte spara ${key}`,
      failedRemove: key => `Kunde inte ta bort ${key}`,
      failedReveal: key => `Kunde inte visa ${key}`,
      removeConfirm: key => `Ta bort ${key} från .env?`,
      set: 'Angiven',
      notSet: 'Inte angiven',
      selectedTitle: 'Leverantör vald',
      selectedMessage: provider => `${provider} är nu aktiv.`,
      failedSelect: provider => `Kunde inte välja ${provider}`,
      failedLoad: 'Det gick inte att läsa in verktygskonfigurationen',
      noProviderOptions:
        'Den här verktygsuppsättningen har inga leverantörsalternativ – aktivera den så fungerar den med din nuvarande konfiguration.',
      noProviders: 'Det finns inga leverantörer tillgängliga för den här verktygsuppsättningen just nu.',
      ready: 'Redo',
      needsSignIn: 'Kräver inloggning',
      needsSetup: 'Kräver installation',
      openamerIncluded: 'Ingår i en OpenAmer-prenumeration — logga in på OpenAmer Portal för att aktivera.',
      openamerAuthNeededTitle: 'Logga in på OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} har sparats men aktiveras inte förrän du loggar in på OpenAmer Portal.`,
      openamerAuthSignIn: 'Logga in',
      openamerAuthDoneTitle: 'OpenAmer Portal är ansluten',
      openamerAuthDoneMessage: 'Dina prenumerationsbackends är nu aktiva.',
      openamerAuthFailed: 'Inloggningen till OpenAmer Portal slutfördes inte',
      noApiKeyRequired: 'Ingen API-nyckel krävs.',
      postSetupHint: step =>
        `Den här backenden kräver en engångsinstallation (${step}). Körs på den här datorn — kan ta några minuter.`,
      postSetupInstalledHint: 'Installerad. Kör endast installationen igen om något är trasigt.',
      postSetupRun: 'Kör installation',
      postSetupRerun: 'Kör installationen igen',
      postSetupInstalled: 'Installerad',
      postSetupRunning: 'Installerar…',
      postSetupStarting: 'Startar…',
      postSetupCompleteTitle: 'Installationen klar',
      postSetupCompleteMessage: step => `${step} installerad.`,
      postSetupErrorTitle: 'Installationen slutfördes med fel',
      postSetupErrorMessage: step => `Kontrollera loggen för ${step}.`,
      postSetupFailed: step => `Det gick inte att köra installationen av ${step}`,
      webSearchActive: backend => `Sökning: ${backend}`,
      webExtractActive: backend => `Extrahering: ${backend}`,
      webCapabilityUnset: 'ej inställt',
      webUseForSearch: 'Använd för sökning',
      webUseForExtract: 'Använd för extrahering',
      webUsedForSearch: 'Sökbackend',
      webUsedForExtract: 'Extraktionsbackend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} hanterar nu webb ${capability}.`,
      failedSelectCapability: provider => `Det gick inte att ställa in ${provider}`,
      loadingModels: 'Läser in modellkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} ${count === 1 ? 'modell' : 'modeller'}`,
      modelInUse: 'Används',
      modelDefault: 'standard',
      modelInactiveHint: 'Välj den här backenden först för att ändra dess modell.',
      modelSelectedTitle: 'Modell vald',
      modelSelectedMessage: model => `${model} gäller för nya sessioner.`,
      failedSelectModel: model => `Det gick inte att välja ${model}`,
      terminalBackend: {
        sectionTitle: 'Körningsbackend',
        loading: 'Kontrollerar körningsbackends…',
        failedLoad: 'Kunde inte läsa in terminalbackendarna',
        ready: 'Klar',
        needsSetup: 'Kräver konfiguration',
        unavailable: 'Ej tillgänglig',
        inUse: 'Används',
        selectedTitle: 'Backend vald',
        selectedMessage: backend => `Terminalkommandon körs nu via ${backend}. Gäller nya sessioner.`,
        failedSelect: backend => `Kunde inte välja ${backend}`,
        needsSetupHint: 'Du kan välja den här backenden nu – kommandon misslyckas tills konfigurationen är klar.'
      }
    },
    customEndpoints: {
      title: 'Anpassade slutpunkter',
      delete: 'Ta bort slutpunkt',
      emptyTitle: 'Inga anpassade slutpunkter',
      emptyDesc: 'Lägg till en OpenAI-kompatibel slutpunkt nedan.',
      providerId: 'Leverantörs-ID',
      endpointUrl: 'Slutpunkts-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-nyckel',
      useForNewChats: 'Använd för nya chattar',
      discover: 'Upptäck modeller',
      newEndpoint: 'Ny slutpunkt'
    },
    computerUse: {
      checking: 'Kontrollerar status för Datoranvändning…',
      installHint: 'Installera cua-driver-backend nedan för att styra den här datorn.',
      screenRecording: 'Skärminspelning',
      driverHealth: 'Drivrutinshälsa',
      ready: 'Datoranvändning är redo. Be agenten fånga en app och klicka runt.'
    },
    uninstall: {
      dangerZone: 'Riskzon',
      confirm: 'Bekräfta avinstallation',
      action: 'Avinstallera OpenAmer',
      guiTitle: 'Avinstallera endast chatt-GUI:t',
      guiDesc: 'Ta bort det här skrivbordsprogrammet. OpenAmer-agenten, din konfiguration och dina chattar finns kvar.',
      guiConsequence: 'chatt-GUI:t för skrivbordet (det här programmet och dess data)',
      liteTitle: 'Avinstallera GUI + agent, behåll mina data',
      liteDesc:
        'Ta bort programmet och OpenAmer-agenten, men behåll konfiguration, chattar och hemligheter för en framtida ominstallation.',
      liteConsequence: 'chatt-GUI:t och OpenAmer-agenten (konfiguration, chattar och hemligheter behålls)',
      fullTitle: 'Avinstallera allt',
      fullDesc:
        'Ta bort programmet, agenten och alla användardata - konfiguration, chattar, schemalagda jobb, hemligheter, loggar.',
      fullConsequence: 'ALLT - chatt-GUI:t, OpenAmer-agenten och all din konfiguration, chattar, hemligheter och loggar'
    },
    billingUi: {
      threshold: 'Tröskel',
      thresholdAria: 'Tröskel för automatisk påfyllning',
      reloadTo: 'Fyll på till',
      reloadToAria: 'Belopp för automatisk påfyllning',
      turnOffQuestion: 'Stäng av automatisk påfyllning?',
      turnOff: 'Stäng av',
      disable: 'Inaktivera',
      openVerification: 'Öppna verifieringssida',
      dismiss: 'Avfärda',
      waiting: 'Väntar på verifieringslänk…',
      verifyToContinue: 'Verifiera för att fortsätta',
      openPortal: 'Öppna portalen',
      currentPlan: 'Nuvarande plan',
      scheduled: 'Schemalagd',
      downgrade: 'Nedgradera',
      backToBilling: 'Tillbaka till fakturering',
      plans: 'Planer',
      noPlans: 'Det finns inga planer att byta till just nu.',
      tryAgain: 'Försök igen'
    },
    memoryProvider: {
      loadFailed: error => `Det gick inte att läsa in inställningarna för minnesleverantören: ${error}`,
      retry: 'Försök igen',
      loading: 'Läser in inställningarna för minnesleverantören...',
      settingsTitle: label => `Inställningar för ${label}`,
      pillSet: label => `${label} har angetts`,
      pillUnset: label => `${label} har inte angetts`,
      fullConfig: 'Fullständig konfig…'
    }
  },
  skills: {
    tabSkills: 'Färdigheter',
    tabToolsets: 'Verktyg',
    tabMcp: 'MCP',
    tabHub: 'Bläddra i Hub',
    all: 'Alla',
    searchSkills: 'Sök färdigheter...',
    searchToolsets: 'Sök verktyg...',
    refresh: 'Uppdatera färdigheter',
    refreshing: 'Uppdaterar färdigheter',
    loading: 'Läser in funktioner...',
    noSkillsTitle: 'Inga färdigheter hittades',
    noSkillsDesc: 'Prova en bredare sökning eller en annan kategori.',
    noToolsetsTitle: 'Inga verktygsuppsättningar hittades',
    noToolsetsDesc: 'Prova en bredare sökfråga.',
    noDescription: 'Ingen beskrivning.',
    configured: 'Konfigurerad',
    needsKeys: 'Kräver nycklar',
    visionModelHint:
      'Vision använder din hjälpmodellkonfiguration – modellen som kan hantera bilder väljs där, inte per leverantör här.',
    visionModelLink: 'Välj visionsmodell i Inställningar → Modeller',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} verktygsuppsättningar aktiverade`,
    configureToolset: label => `Konfigurera ${label}`,
    toggleToolset: label => `Växla ${label} verktygsuppsättning`,
    skillsLoadFailed: 'Färdigheter kunde inte läsas in',
    toolsetsRefreshFailed: 'Det gick inte att uppdatera verktygsuppsättningarna',
    skillEnabled: 'Färdighet aktiverad',
    skillDisabled: 'Färdighet inaktiverad',
    toolsetEnabled: 'Verktygsuppsättning aktiverad',
    toolsetDisabled: 'Verktygsuppsättning inaktiverad',
    appliesToNewSessions: name => `${name} gäller nya sessioner.`,
    failedToUpdate: name => `Kunde inte uppdatera ${name}`,
    sortMostUsed: 'Mest använda',
    sortAlpha: 'A–Ö',
    sortMostUsedDesc: '↓ Mest använda',
    sortLeastUsedAsc: '↑ Minst använda',
    enableAll: 'Aktivera alla',
    disableAll: 'Inaktivera alla',
    disableUnused: 'Inaktivera oanvända',
    bulkUpdated: count => `Uppdaterade ${count} ${count === 1 ? 'objekt' : 'objekt'} för nya sessioner.`,
    bulkNoChange: 'Inget att ändra.',
    usageCount: count => `använd ${count}×`,
    provenance: {
      agent: 'Inlärd',
      bundled: 'Inbyggd',
      hub: 'Hubb'
    },
    emptyNoneFound: noun => `Inga ${noun} hittades`,
    emptyNothingMatches: query => `Inget matchar ”${query}”.`,
    emptyNoneAvailable: noun => `Inga ${noun} tillgängliga ännu.`,
    changesApplyNewSessions: 'Ändringar gäller nya sessioner.',
    skillUpdated: 'Färdighet uppdaterad',
    edit: 'Redigera',
    archive: 'Arkivera',
    skillArchivedTitle: 'Färdighet arkiverad',
    skillArchivedMessage: 'Kan återställas via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sök i färdighetshubben',
      search: 'Sök',
      searching: 'Söker...',
      connectingHubs: 'Ansluter till färdighetshubbar...',
      connectedHubs: 'Anslutna hubbar:',
      featured: 'Utvalda färdigheter',
      landingHint:
        'Sök i hubben för att bläddra bland installerbarafärdigheter från det officiella indexet, GitHub och communitykällor.',
      noResults: 'Inga matchande färdigheter hittades i hubben.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultat' : 'resultat'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tidsgränsen överskreds: ${sources}`,
      installed: 'Installerad',
      install: 'Installera',
      installing: 'Installerar...',
      uninstall: 'Avinstallera',
      uninstalling: 'Avinstallerar...',
      updateAll: 'Uppdatera installerade',
      updating: 'Uppdaterar...',
      preview: 'Förhandsgranska',
      scan: 'Skanna',
      scanning: 'Skannar...',
      close: 'Stäng',
      files: 'Filer',
      noReadme: 'Den här färdigheten har ingen förhandsgranskning av SKILL.md.',
      trust: {
        builtin: 'inbyggd',
        trusted: 'betrodd',
        community: 'gemenskap'
      },
      verdictSafe: 'Säker',
      verdictCaution: 'Varning',
      verdictDangerous: 'Farlig',
      policyAllow: 'Installation tillåten',
      policyAsk: 'Granska innan installation',
      policyBlock: 'Installation blockerad av policy',
      findings: count => `${count} ${count === 1 ? 'fynd' : 'fynd'}`,
      noFindings: 'Inga säkerhetsfynd.',
      installStarted: name => `Installerar ${name}...`,
      uninstallStarted: name => `Avinstallerar ${name}...`,
      updateStarted: 'Uppdaterar installerade färdigheter...',
      actionFailed: 'Färdighetsåtgärden misslyckades',
      actionLog: 'Åtgärdslogg',
      loadFailed: 'Färdighetshubben kunde inte läsas in',
      previewFailed: 'Förhandsgranskning av färdigheten misslyckades',
      scanFailed: 'Säkerhetsskanning misslyckades',
      searchFailed: 'Sökning i hubben misslyckades'
    },
    tabPlugins: 'Tillägg',
    searchPlugins: 'Sök plugins...',
    pluginsCount: n => `${n} insticksprogram`,
    pluginsEmptyTitle: 'Inga plugins hittades',
    pluginsEmptyDesc: 'Installera en från ett Git-arkiv ovan — agent-plugins förblir inaktiva tills de aktiveras.',
    pluginsNoMatch: 'Ingen plugin matchar sökningen',
    pluginsLoadFailed: 'Kunde inte ladda plugins',
    pluginsInstall: 'Installera',
    pluginsInstallOk: name => `Plugin "${name}" installerad`,
    pluginsInstallFailed: 'Installation misslyckades',
    pluginsInstallPlaceholder: 'ägare/repo eller https://github.com/ägare/repo',
    pluginsRescan: 'Sök igen',
    pluginsRescanFailed: 'Sökning misslyckades',
    pluginsStatusDisabled: 'inaktiverad',
    pluginsStatusEnabled: 'aktiverad',
    pluginsSearchFailed: 'GitHub-sökning misslyckades',
    pluginsDiscoverAction: query => `Sök på GitHub efter "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorier taggade openamer-plugin för "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Inget på GitHub för "${query}" — sökningen hittar endast arkiv med ämnet openamer-plugin, och oautentiserad GitHub-sökning är hastighetsbegränsad. Installera istället en exakt ägare/repo ovan.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Kunde inte ändra plugin-status'
  },
  starmap: {
    title: 'Minnesgraf',
    subtitle: (nodes, clusters) => `${nodes} färdigheter i ${clusters} kategorier`,
    close: 'Stäng minnesgrafen',
    refresh: 'Uppdatera',
    memory: 'Minne',
    filterAll: 'Alla',
    filterUsed: 'Använda',
    filterLearned: 'Inlärda',
    viewGraph: 'Graf',
    loadFailed: 'Kunde inte läsa in minnesgrafen',
    loading: 'Läser in…',
    emptyTitle: 'Inget inlärt ännu',
    emptyDesc: 'När OpenAmer bygger färdigheter och minnen för ditt arbete visas de här.',
    share: 'Dela karta',
    shareHint:
      'Kopiera koden för att dela den här kartan, eller klistra in en för att läsa in. Den innehåller bara layouten, inte din minnes- eller färdighetstext.',
    shareTitle: 'Importera / exportera karta',
    sharePlaceholder: 'Klistra in en kartkod…',
    copy: 'Kopiera kartkod',
    copied: 'Kopierat!',
    importMap: 'Importera en karta',
    importBtn: 'Läs in',
    importEmpty: 'Klistra in en kartkod för att läsa in den.',
    importSuccess: nodes => `Laddade in en karta med ${nodes} ${nodes === 1 ? 'nod' : 'noder'}.`,
    importedBadge: 'importerad karta',
    resetToMine: 'Tillbaka till min karta'
  },
  agents: {
    close: 'Stäng agenter',
    title: 'Skapa träd',
    subtitle: 'Liveaktivitet för underagenter under aktuell tur.',
    emptyTitle: 'Inga aktiva underagenter',
    emptyDesc: 'När en tur delegerar arbete strömmar barnagenter sina framsteg här.',
    running: 'Körs',
    failed: 'Misslyckades',
    done: 'Klart',
    streaming: 'Strömning',
    files: 'Filer',
    moreFiles: count => `+${count} fler filer`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbetare`,
    workersActive: count => `${count} aktiva`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenter'}`,
    activeCount: count => `${count} aktiva`,
    failedCount: count => `${count} misslyckade`,
    toolsCount: count => `${count} verktyg`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `uppdaterad ${age}`,
    ageNow: 'nu',
    ageSeconds: seconds => `${seconds}s sedan`,
    ageMinutes: minutes => `${minutes}m sedan`,
    ageHours: hours => `${hours}h sedan`,
    ageDays: days => `${days}d sedan`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Stäng kommandocentralen',
    paletteTitle: 'Kommandopalett',
    back: 'Tillbaka',
    searchPlaceholder: 'Sök sessioner, vyer och åtgärder',
    goTo: 'Gå till',
    goToSession: 'Gå till session',
    branches: 'Grenar',
    commands: 'Kommandon',
    startInBranch: branch => `Ny konversation i ${branch}`,
    commandCenter: 'Kommandocenter',
    appearance: 'Utseende',
    settings: 'Inställningar',
    changeTheme: 'Byt tema',
    changeColorMode: 'Byt färgläge…',
    pets: {
      title: 'Husdjur',
      placeholder: 'Sök husdjur…',
      loading: 'Laddar petdex-galleri…',
      error: 'Kunde inte nå petdex-galleriet.',
      staleBackend: 'Starta om OpenAmer för att använda husdjur — backend är från före den här funktionen.',
      empty: 'Inga matchande husdjur.',
      turnOff: 'Stäng av',
      turnOn: 'Slå på',
      installed: 'Installerad',
      generatedTag: 'Genererad',
      adoptFailed: 'Kunde inte adoptera det husdjuret.',
      toggleFailed: 'Kunde inte växla husdjuret.',
      noneAvailable: 'Inga husdjur tillgängliga – välj ett nedan för att installera.'
    },
    generatePet: {
      title: 'Generera ett husdjur',
      placeholder: 'Beskriv ett husdjur att generera…',
      promptHint: 'Skriv en beskrivning och tryck på Retur för att skapa fyra utseenden.',
      readyHint: 'Tryck på Retur för att skapa fyra utseenden från din beskrivning.',
      generate: 'Generera',
      generating: 'Genererar…',
      retry: 'Försök igen',
      hatch: 'Kläck',
      spawning: 'Skapar…',
      hatching: 'Kläcker ditt husdjur…',
      hatchingSub: 'Väcker det till liv…',
      hatched: 'Det kläcktes!',
      hatchRow: (_state, done, total) => `Skissar bildruta ${done} av ${total}…`,
      hatchComposing: 'Sätter ihop det…',
      hatchSaving: 'Nästan klart…',
      namePlaceholder: 'Namnge ditt husdjur',
      staleBackend: 'Uppdatera OpenAmer för att generera husdjur.',
      backgroundHint: 'Du kan stänga detta – OpenAmer meddelar dig när det är klart.',
      slowProviderHint: 'Det här kan ta flera minuter',
      remix: 'Remixa',
      remixConfirmTitle: 'Remixa den här stilen?',
      remixConfirmBody:
        'Det här skapar en ny uppsättning utkast med den här som utgångspunkt. Det kan ta flera minuter.',
      genericError: 'Genereringen misslyckades – försök igen eller välj ett förslag.',
      referenceImageTooLarge: 'Referensbilden är för stor. Använd en under 16 MB.',
      referenceImageInvalid: 'Kunde inte läsa referensbilden. Prova med en PNG, JPG, WebP eller GIF.',
      adopt: 'Använd',
      startOver: 'Börja om'
    },
    installTheme: {
      title: 'Installera tema…',
      pageTitle: 'Installera tema',
      placeholder: 'Sök i VS Code Marketplace...',
      loading: 'Söker i Marketplace...',
      error: 'Kunde inte nå Marketplace.',
      empty: 'Inga matchande teman.',
      install: 'Installera',
      installing: 'Installerar...',
      installed: 'Installerad',
      installs: count => `${count} installationer`
    },
    settingsFields: 'Inställningsfält',
    mcpServers: 'MCP-servrar',
    archivedChats: 'Arkiverade chattar',
    sections: {
      maintenance: 'Underhåll',
      sessions: 'Sessioner',
      system: 'System',
      usage: 'Användning'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, säkerhetskopior, kurator och minnesdata',
      sessions: 'Sök och hantera sessioner',
      system: 'Status, loggar och systemåtgärder',
      usage: 'Token-, kostnads- och färdighetsaktivitet över tid'
    },
    nav: {
      newChat: {
        title: 'Ny session',
        detail: 'Starta en ny session'
      },
      settings: {
        title: 'Inställningar',
        detail: 'Konfigurera OpenAmer-skrivbordsappen'
      },
      skills: {
        title: 'Funktioner',
        detail: 'Färdigheter, verktyg och MCP-servrar'
      },
      messaging: {
        title: 'Meddelanden',
        detail: 'Konfigurera Telegram, Slack, Discord med flera'
      },
      artifacts: {
        title: 'Artefakter',
        detail: 'Bläddra bland genererade utdata'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessionspanel',
        detail: 'Sök, fäst och hantera sessioner'
      },
      system: {
        title: 'Systempanel',
        detail: 'Gatewaystatus, loggar, omstart/uppdatering'
      },
      usage: {
        title: 'Användningspanel',
        detail: 'Token-, kostnads- och färdighetsaktivitet'
      }
    },
    providerNavigate: 'Navigera',
    providerSessions: 'Sessioner',
    refresh: 'Uppdatera',
    refreshing: 'Uppdaterar...',
    noResults: 'Inga matchande resultat hittades.',
    pinSession: 'Fäst session',
    unpinSession: 'Avfäst session',
    exportSession: 'Exportera session',
    deleteSession: 'Ta bort session',
    noSessions: 'Inga sessioner ännu.',
    gatewayRunning: 'Meddelandegatewayen körs',
    gatewayStopped: 'Meddelandegatewayen stoppad',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiva sessioner ${count}`,
    restartGateway: 'Starta om gateway',
    gatewayRestartFailed: 'Omstart av gateway misslyckades.',
    updateOpenAmer: 'Uppdatera OpenAmer',
    actionRunning: 'körs',
    actionDone: 'klar',
    actionFailed: 'misslyckades',
    actionStartedWaiting: 'Åtgärd startad, väntar på status...',
    loadingStatus: 'Läser in status...',
    recentLogs: 'Senaste loggar',
    noLogs: 'Inga loggar inlästa ännu.',
    days: count => `${count}d`,
    statSessions: 'Sessioner',
    statApiCalls: 'API-anrop',
    statTokens: 'Tokens in/ut',
    statCost: 'Beräknad kostnad',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Läser in användning...',
    noUsage: period => `Ingen användning de senaste ${period} dagarna.`,
    retry: 'Försök igen',
    dailyTokens: 'Dagliga tokens',
    input: 'indata',
    output: 'utdata',
    noDailyActivity: 'Ingen daglig aktivitet.',
    topModels: 'Toppmodeller',
    noModelUsage: 'Ingen modellanvändning ännu.',
    topSkills: 'Toppfärdigheter',
    noSkillActivity: 'Ingen aktivitet för färdigheter ännu.',
    actions: count => `${count} åtgärder`,
    logFile: 'Loggfil',
    logLevel: 'Nivå',
    logSearchPlaceholder: 'Filtrera loggrader...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Kör hälsokontroll',
      doctorDesc: 'Hälsokontrollera installation, konfiguration och leverantörer',
      securityAudit: 'Säkerhetsgranskning',
      securityAuditDesc: 'Skanna konfiguration och färdigheter efter riskfyllda inställningar',
      backup: 'Skapa säkerhetskopia',
      backupDesc: 'Zippa konfiguration, minnen, färdigheter och sessioner',
      debugShare: 'Dela felsökning',
      debugShareDesc: 'Ladda upp en maskad rapport + loggar, få delbara länkar (raderas automatiskt efter 6 tim)',
      debugShareRunning: 'Laddar upp felsökningsrapport...',
      debugShareLinks: 'Delningslänkar',
      debugShareFailed: 'Felsökningsdelning misslyckades',
      copyLink: 'Kopiera länk',
      linkCopied: 'Länken kopierad',
      curator: 'Färdighetskurator',
      curatorDesc: 'Bakgrundsgranskning som arkiverar inaktuella färdigheter skapade av agenten',
      curatorPaused: 'Pausad',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Inaktiverad',
      curatorLastRun: when => `Senaste körning ${when}`,
      curatorNeverRan: 'Aldrig körd',
      pause: 'Pausa',
      resume: 'Återuppta',
      runNow: 'Kör nu',
      memoryData: 'Minnesdata',
      memoryDataDesc: 'Inbyggda minnesfiler som injiceras i varje session',
      memoryProvider: name => `Aktiv leverantör: ${name}`,
      builtinMemory: 'inbyggd',
      memoryFile: 'Agentminne (MEMORY.md)',
      userFile: 'Användarprofil (USER.md)',
      bytes: size => size,
      empty: 'tom',
      resetMemory: 'Återställ minne',
      resetUser: 'Återställ profil',
      resetAll: 'Återställ båda',
      resetConfirm: target => `Ta bort ${target}? Detta kan inte ångras.`,
      resetDone: files => `Tog bort ${files}.`,
      resetFailed: 'Minnesåterställning misslyckades',
      actionStarted: name => `${name} startade — följer loggen...`,
      actionFailed: name => `${name} kunde inte starta`,
      running: 'Kör...',
      viewLog: 'Åtgärdslogg'
    }
  },
  messaging: {
    search: 'Sök meddelanden...',
    loading: 'Läser in meddelandeplattformar...',
    loadFailed: 'Meddelandeplattformar kunde inte läsas in',
    states: {
      connected: 'Ansluten',
      connecting: 'Ansluter',
      disabled: 'Inaktiverad',
      fatal: 'Fel',
      gateway_stopped: 'Meddelandegateway stoppad',
      not_configured: 'Kräver konfiguration',
      pending_restart: 'Omstart krävs',
      retrying: 'Försöker igen',
      startup_failed: 'Start misslyckades'
    },
    unknown: 'Okänt',
    hintPendingRestart: 'Starta om gatewayen från statusfältet för att tillämpa ändringen.',
    hintGatewayStopped: 'Starta gatewayen från statusfältet för att ansluta.',
    credentialsSet: 'Inloggningsuppgifter angivna',
    needsSetup: 'Kräver konfiguration',
    gatewayStopped: 'Meddelandegatewayen stoppad',
    getCredentials: 'Hämta dina inloggningsuppgifter',
    openSetupGuide: 'Öppna konfigurationsguiden',
    required: 'Krävs',
    recommended: 'Rekommenderas',
    advanced: count => `Avancerat (${count})`,
    noTokenNeeded:
      'Den här plattformen behöver ingen token här. Använd konfigurationsguiden ovan och aktivera den sedan nedan.',
    enabled: 'Aktiverad',
    disabled: 'Inaktiverad',
    unsavedChanges: 'Osparade ändringar',
    saving: 'Sparar...',
    saveChanges: 'Spara ändringar',
    saved: 'Sparat',
    replaceValue: 'Ersätt nuvarande värde',
    openDocs: 'Öppna dokumentation',
    clearField: key => `Rensa ${key}`,
    enableAria: name => `Aktivera ${name}`,
    disableAria: name => `Inaktivera ${name}`,
    platformEnabled: name => `${name} aktiverad`,
    platformDisabled: name => `${name} inaktiverad`,
    restartToApply: 'Den här ändringen träder i kraft efter omstart av gatewayen.',
    setupSaved: name => `${name}-inställningen sparad`,
    restartToReconnect: 'Nya inloggningsuppgifter träder i kraft efter omstart av gatewayen.',
    keyCleared: key => `${key} rensad`,
    setupUpdated: name => `${name}-inställningen uppdaterades.`,
    failedUpdate: name => `Det gick inte att uppdatera ${name}`,
    failedSave: name => `Det gick inte att spara ${name}`,
    failedClear: key => `Det gick inte att rensa ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Botnyckel',
        help: 'Skapa en bot med @BotFather och klistra in token du får.',
        placeholder: 'Klistra in Telegram-bottoken'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Tillåtna Telegram-användar-ID:n',
        help: 'Rekommenderas. Kommaseparerade numeriska ID:n från @userinfobot. Utan detta kan vem som helst DM:a din bot.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxyadress',
        help: 'Behövs bara i nätverk där Telegram är blockerat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Botnyckel',
        help: 'Skapa en applikation i Discord Developer Portal, lägg till en bot och klistra sedan in dess token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Tillåtna Discord-användar-ID:n',
        help: 'Rekommenderas. Kommaseparerade Discord-användar-ID:n.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarsstil',
        help: 'först, alla eller av.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tillåt alla Discord-användare',
        help: 'Endast för utveckling. Om det är aktiverat kan alla DM:a boten utan en tillåtelselista.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Hemkanal-ID',
        help: 'Kanal där boten skickar proaktiva meddelanden (cron-utdata, påminnelser).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Hemkanalnamn',
        help: 'Visningsnamn för hemkanalen i loggar och statusutdata.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tillåt alla iMessage-användare',
        help: 'Om det är aktiverat hoppas BlueBubbles tillåtelselista över.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tillåt alla Mattermost-användare'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hemkanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tillåt alla QQ-användare'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-hemkanal',
        help: 'Standardkanal eller grupp för cron-utskick.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-hemkanalens namn'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-botnyckel',
        help: 'Använd bottoken från OAuth & Permissions när du har installerat din Slack-app.',
        placeholder: 'Klistra in Slack-bottoken'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-apptoken',
        help: 'Använd appnivåtoken som krävs för Socket Mode.',
        placeholder: 'Klistra in Slack-apptoken'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Tillåtna Slack-användar-ID:n',
        help: 'Rekommenderas. Kommaseparerade Slack-användar-ID:n.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Botnyckel'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Tillåtna användar-ID:n',
        help: 'Rekommenderas. Kommaseparerade Mattermost-användar-ID:n.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Åtkomsttoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-användar-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Tillåtna Matrix-användar-ID:n',
        help: 'Rekommenderas. Kommaseparerade användar-ID:n i formatet @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL för Signal-brygga',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL till en körande signal-cli REST-brygga.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Numret som är registrerat med din signal-cli-brygga.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Tillåtna Signal-användare',
        help: 'Rekommenderas. Kommaseparerade Signal-identifierare.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktivera WhatsApp-brygga',
        help: 'Ställs in automatiskt av reglaget nedan. Lämna det ifred om du inte vet att du behöver det.'
      },
      WHATSAPP_MODE: {
        label: 'Bryggläge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Tillåtna WhatsApp-användare',
        help: 'Rekommenderas. Kommaseparerade telefonnummer eller WhatsApp-ID:n.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Sök webhooks...',
    loading: 'Laddar webhooks...',
    loadFailed: 'Webhooks kunde inte laddas',
    subscriptions: (count: number) => `Prenumerationer (${count})`,
    hint: 'Ändringar i prenumerationer laddas om direkt när mottagaren körs. Inaktiverade prenumerationer avvisar inkommande händelser.',
    empty: 'Inga webhook-prenumerationer ännu.',
    disabledTitle: 'Webhookmottagare inaktiverad',
    disabledBody:
      'Webhooks är en egen gatewayplattform. Aktivera dem här för att ta emot inkommande HTTP-händelser; chattkanaler behövs bara när en prenumeration levererar till Telegram, Discord, Slack eller en annan kanal.',
    enable: 'Aktivera webhooks',
    enabling: 'Aktiverar...',
    enabled: (name: string) => `Aktiverad: "${name}"`,
    disabled: (name: string) => `Inaktiverad: "${name}"`,
    enableRow: 'Aktivera',
    disableRow: 'Inaktivera',
    delete: 'Ta bort',
    deleting: 'Tar bort...',
    deleted: 'Webhook borttagen',
    deleteTitle: 'Ta bort webhook',
    deleteDescPrefix: 'Detta tar permanent bort ',
    deleteDescSuffix: '. Detta kan inte ångras.',
    deleteFailed: (name: string) => `Kunde inte ta bort "${name}"`,
    toggleFailed: (name: string) => `Kunde inte uppdatera "${name}"`,
    newSubscription: 'Ny prenumeration',
    restarting: 'Gateway startar om...',
    restartNeeded: 'Webhooks är aktiverade, men gateway måste startas om innan mottagaren kan bli online.',
    restartGateway: 'Starta om gateway',
    restartingGateway: 'Startar om...',
    restartFailed: (detail: string) => `Omstart av gateway misslyckades${detail}`,
    enabledRestarting: 'Webhooks aktiverade; gateway startar om...',
    all: '(alla)',
    deliverOnly: 'leverera endast',
    createdTitle: 'Prenumeration skapad',
    createdSecretHint: 'Kopiera hemligheten nu — den visas bara en gång.',
    webhookUrl: 'Webbhook-URL',
    secretOnce: 'Hemlighet (visas en gång)',
    done: 'Klar',
    fieldName: 'Namn',
    fieldNamePlaceholder: 't.ex. github-push',
    fieldDescription: 'Beskrivning',
    fieldDescriptionPlaceholder: 'Vad denna webhook gör (valfritt)',
    fieldEvents: 'Händelser',
    fieldEventsPlaceholder: 'kommaseparerade, lämna tomt för alla',
    fieldSkills: 'Färdigheter',
    fieldSkillsPlaceholder: 'kommaseparerade färdighetsnamn (valfritt)',
    fieldDeliver: 'Leverera till',
    fieldDeliverOnly: 'Leverera endast nyttolast',
    fieldPrompt: 'Uppmaning',
    fieldPromptPlaceholder: 'Instruktioner för agenten när denna webhook utlöses (valfritt)',
    nameRequired: 'Namn krävs',
    create: 'Skapa',
    creating: 'Skapar...',
    created: 'Skapad',
    createFailed: (detail: string) => `Det gick inte att skapa: ${detail}`,
    copy: 'Kopiera',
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
    close: 'Stäng profiler',
    nameHint: 'Gemener, siffror, bindestreck och understreck. Måste börja med en bokstav eller siffra.',
    title: 'Profiler',
    count: count => `${count} ${count === 1 ? 'profil' : 'profiler'}`,
    search: 'Sök profiler...',
    loading: 'Läser in profiler...',
    newProfile: 'Ny profil',
    allProfiles: 'Alla profiler',
    showAllProfiles: 'Visa alla profiler',
    switchToProfile: name => `Byt till ${name}`,
    manageProfiles: 'Hantera profiler…',
    actionsFor: name => `Åtgärder för ${name}`,
    color: 'Färg…',
    colorFor: name => `Färg för ${name}`,
    setColor: color => `Ange färg ${color}`,
    autoColor: 'Automatisk',
    noProfiles: 'Inga profiler ännu.',
    selectPrompt: 'Välj en profil för att visa dess information.',
    refresh: 'Uppdatera profiler',
    refreshing: 'Uppdaterar profiler',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'färdighet' : 'färdigheter'}`,
    env: 'miljö',
    defaultBadge: 'Standard',
    rename: 'Byt namn',
    renameMenu: 'Byt namn…',
    editSoul: 'Redigera SOUL.md…',
    copySetup: 'Kopiera konfiguration',
    copying: 'Kopierar...',
    modelLabel: 'Modell',
    skillsLabel: 'Färdigheter',
    notSet: 'Ej angivet',
    soulDesc: 'Systemprompten och personainstruktionerna som är inbyggda i den här profilen.',
    soulOptional: 'valfritt',
    soulPlaceholder: mode => `Systemprompten / personan för den här profilen.
Lämna tomt för att behålla ${mode} som standard.`,
    soulPlaceholderCloned: 'klonad',
    soulPlaceholderEmpty: 'tom',
    unsavedChanges: 'Osparade ändringar',
    loadingSoul: 'Läser in SOUL.md...',
    emptySoul: 'Tom SOUL.md — börja skriva personan...',
    saving: 'Sparar...',
    saveSoul: 'Spara SOUL.md',
    deleteTitle: 'Ta bort profil?',
    deleteDescPrefix: 'Detta tar bort ',
    deleteDescMid: ' och raderar dess ',
    deleteDescSuffix: ' katalog. Detta kan inte ångras.',
    deleting: 'Raderar...',
    createDesc: 'Profiler är oberoende OpenAmer-miljöer: separat konfiguration, färdigheter och SOUL.md.',
    nameLabel: 'Namn',
    cloneFrom: 'Klona från',
    cloneFromNone: 'Ingen (tom)',
    cloneFromDesc: 'Kopierar konfiguration, färdigheter och SOUL.md från den valda källprofilen.',
    cloneFromDefault: 'Klona från standard',
    cloneFromDefaultDesc: 'Kopiera konfiguration, färdigheter och SOUL.md från din standardprofil.',
    invalidName: hint => `Ogiltigt namn. ${hint}`,
    nameRequired: 'Namn krävs.',
    creating: 'Skapar...',
    createAction: 'Skapa profil',
    renameTitle: 'Byt namn på profil',
    renameDescPrefix: 'Namnbyte uppdaterar profilmappen och eventuella wrapper-skript i ',
    renameDescSuffix: '.',
    newNameLabel: 'Nytt namn',
    renaming: 'Byter namn...',
    created: 'Profil skapad',
    renamed: 'Profilen har bytt namn',
    deleted: 'Profil borttagen',
    setupCopied: 'Installationskommandot kopierat',
    soulSaved: 'SOUL.md sparat',
    failedLoad: 'Kunde inte läsa in profiler',
    failedDelete: 'Kunde inte ta bort profil',
    failedCopy: 'Kunde inte kopiera installationskommandot',
    failedLoadSoul: 'Kunde inte läsa in SOUL.md',
    failedSaveSoul: 'Kunde inte spara SOUL.md',
    failedCreate: 'Kunde inte skapa profil',
    failedRename: 'Kunde inte byta namn på profil'
  },
  cron: {
    close: 'Stäng cron',
    title: 'Schemalagda jobb',
    count: count => `${count} ${count === 1 ? 'jobb' : 'jobb'}`,
    search: 'Sök cron-jobb...',
    loading: 'Läser in cron-jobb...',
    states: {
      enabled: 'aktiverad',
      scheduled: 'schemalagd',
      running: 'körs',
      paused: 'pausad',
      disabled: 'inaktiverad',
      error: 'fel',
      completed: 'slutförd'
    },
    deliveryLabels: {
      local: 'Den här datorn',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post'
    },
    scheduleLabels: {
      daily: 'Dagligen',
      weekdays: 'Vardagar',
      weekly: 'Veckovis',
      monthly: 'Månadsvis',
      hourly: 'Timvis',
      'every-15-minutes': 'Var 15:e minut',
      custom: 'Anpassat'
    },
    scheduleHints: {
      daily: 'Varje dag kl. 09:00',
      weekdays: 'Måndag till fredag kl. 09:00',
      weekly: 'Varje måndag kl. 09:00',
      monthly: 'Den första dagen varje månad kl. 09:00',
      hourly: 'Vid varje hel timme',
      'every-15-minutes': 'Var 15:e minut',
      custom: 'Cron-syntax eller naturligt språk'
    },
    days: {
      '0': 'Söndag',
      '1': 'Måndag',
      '2': 'Tisdag',
      '3': 'Onsdag',
      '4': 'Torsdag',
      '5': 'Fredag',
      '6': 'Lördag',
      '7': 'Söndag'
    },
    dayFallback: value => `dag ${value}`,
    everyDayAt: time => `Varje dag kl. ${time}`,
    weekdaysAt: time => `Vardagar kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Varje ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Månadsvis på dag ${dayOfMonth} kl. ${time}`,
    topOfHour: 'I början av varje timme',
    everyHourAt: minute => `Varje timme vid :${minute}`,
    newCron: 'Ny cron',
    emptyDescNew:
      'Schemalägg en prompt som ska köras enligt ett cron-uttryck. OpenAmer kör den och levererar resultaten till den destination du väljer.',
    emptyDescSearch: 'Prova en bredare sökning.',
    emptyTitleNew: 'Inga schemalagda jobb ännu',
    emptyTitleSearch: 'Inga träffar',
    last: 'Senaste:',
    next: 'Nästa:',
    noRuns: 'Inga körningar ännu',
    manage: 'Hantera',
    showRuns: 'Visa körningar',
    hideRuns: 'Dölj körningar',
    runHistory: 'Körningshistorik',
    actionsFor: title => `Åtgärder för ${title}`,
    actionsTitle: 'Åtgärder för cronjobb',
    resume: 'Återuppta cron',
    pause: 'Pausa cron',
    resumeTitle: 'Återuppta',
    pauseTitle: 'Pausa',
    triggerNow: 'Utlös nu',
    edit: 'Redigera cron',
    deleteTitle: 'Ta bort cronjobb?',
    deleteDescPrefix: 'Detta tar bort ',
    deleteDescSuffix: ' permanent. Det slutar utlösas omedelbart.',
    deleting: 'Tar bort...',
    resumed: 'Cron återupptagen',
    paused: 'Cron pausad',
    triggered: 'Cron utlöst',
    deleted: 'Cron borttagen',
    created: 'Cron skapad',
    updated: 'Cron uppdaterad',
    failedLoad: 'Det gick inte att läsa in cron-jobb',
    failedUpdate: 'Det gick inte att uppdatera cron-jobbet',
    failedTrigger: 'Det gick inte att utlösa cron-jobbet',
    failedDelete: 'Det gick inte att ta bort cron-jobbet',
    failedSave: 'Det gick inte att spara cron-jobbet',
    editTitle: 'Redigera cron-jobb',
    createTitle: 'Nytt cron-jobb',
    editDesc: 'Uppdatera schemat, instruktionen eller leveransmålet. Ändringar gäller från nästa körning.',
    createDesc:
      'Schemalägg en instruktion att köras automatiskt. Använd cron-syntax eller en naturlig fras som "var 15:e minut".',
    nameLabel: 'Namn',
    namePlaceholder: 'Morgonbriefing',
    promptLabel: 'Uppmaning',
    promptPlaceholder: 'Sammanfatta mina olästa Slack-trådar och mejla mig de 5 bästa...',
    frequencyLabel: 'Frekvens',
    deliverLabel: 'Skicka till',
    deliverNeedsHomeChannel: 'ange en hemkanal först',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global modell)',
    customScheduleLabel: 'Anpassat schema',
    customPlaceholder: '0 9 * * * eller vardagar kl. 9',
    customHint: 'Cron-uttryck, eller fraser som "varje timme" eller "vardagar kl. 9".',
    optional: 'Valfri',
    promptRequired: 'Prompt krävs.',
    promptScheduleRequired: 'Prompt och schema krävs.',
    scheduleRequired: 'Schema krävs.',
    scriptOnlyEditHint: 'Endast skriptjobb (ingen AI-prompt). Jobb-id:',
    saveChanges: 'Spara ändringar',
    createAction: 'Skapa cron',
    tabs: {
      jobs: 'Jobb',
      blueprints: 'Ritningar'
    },
    blueprints: {
      tab: 'Ritningar',
      startFrom: 'Börja från',
      custom: 'Anpassat',
      subtitle: 'Färdiga automatiseringar',
      dialogDesc: 'Fyll i detaljerna och schemalägg det.',
      scheduleIt: 'Schemalägg det',
      scheduling: 'Schemalägger...',
      scheduled: 'Mallen schemalagd',
      loading: 'Läser in mallar...',
      failedLoad: 'Det gick inte att läsa in mallar',
      emptyTitle: 'Inga mallar tillgängliga',
      emptyDesc: 'Det finns inga automatiseringsmallar på denna serverdel.'
    },
    runOk: 'Okej',
    runFailed: 'Misslyckades'
  },
  artifacts: {
    search: 'Sök artefakter...',
    refresh: 'Uppdatera artefakter',
    refreshing: 'Uppdaterar artefakter',
    indexing: 'Indexerar senaste sessionens artefakter',
    tabAll: 'Alla',
    tabImages: 'Bilder',
    tabFiles: 'Filer',
    tabLinks: 'Länkar',
    noArtifactsTitle: 'Inga artefakter hittades',
    noArtifactsDesc: 'Genererade bilder och filresultat visas här när sessioner producerar dem.',
    failedLoad: 'Det gick inte att läsa in artefakter',
    openFailed: 'Kunde inte öppna',
    itemsImage: 'bilder',
    itemsLink: 'länkar',
    itemsFile: 'filer',
    itemsGeneric: 'objekt',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} av ${total}`,
    goToPage: (itemLabel, page) => `Gå till ${itemLabel} sida ${page}`,
    colTitleLink: 'Länktitel',
    colTitleFile: 'Namn',
    colTitleDefault: 'Titel / namn',
    colLocationLink: 'URL',
    colLocationFile: 'Sökväg',
    colLocationDefault: 'Plats',
    colSession: 'Session',
    kindImage: 'bild',
    kindFile: 'fil',
    kindLink: 'länk',
    chat: 'Chatt',
    copyUrl: 'Kopiera URL',
    copyPath: 'Kopiera sökväg'
  },
  sidebar: {
    nav: {
      'new-session': 'Ny session',
      skills: 'Funktioner',
      messaging: 'Meddelanden',
      artifacts: 'Artefakter'
    },
    searchAria: 'Sök sessioner',
    searchPlaceholder: 'Sök sessioner…',
    clearSearch: 'Rensa sökning',
    noMatch: query => `Inga sessioner matchar “${query}”.`,
    results: 'Resultat',
    pinned: 'Fästa',
    sessions: 'Sessioner',
    cronJobs: 'Cron-jobb',
    groupAriaGrouped: 'Visa sessioner som en lista',
    groupAriaUngrouped: 'Gruppera sessioner efter arbetsyta',
    showProjects: 'Visa projekt',
    showSessions: 'Visa sessioner',
    groupTitleGrouped: 'Avgruppera sessioner',
    groupTitleUngrouped: 'Gruppera efter arbetsyta',
    allPinned: 'Allt här är fäst. Avfäst en chatt för att visa den bland senaste.',
    shiftClickHint: 'Skift-klicka på en chatt för att fästa',
    noWorkspace: 'Ingen arbetsyta',
    noProject: 'Inget projekt',
    projectEmpty: 'Inga sessioner än',
    noSessions: 'Inga sessioner än',
    projects: {
      sectionLabel: 'Projekt',
      newButton: 'Nytt projekt',
      createTitle: 'Nytt projekt',
      createDesc: 'Namnge en arbetsyta och lägg till en eller flera mappar.',
      renameTitle: 'Byt namn på projekt',
      addFolderTitle: 'Lägg till mapp',
      namePlaceholder: 't.ex. Skunkworks',
      foldersLabel: 'Mappar',
      ideaLabel: 'Idé',
      ideaPlaceholder: 'Vad handlar projektet om? (sparas i IDEA.md)',
      ideaGenerate: 'Generera idé',
      ideaGenerating: 'Genererar…',
      ideaShuffle: 'Slumpa mallar',
      noFolders: 'Inga mappar tillagda än.',
      addFolder: 'Lägg till mapp',
      primaryBadge: 'primär',
      removeFolder: 'Ta bort',
      create: 'Skapa',
      menu: 'Projektåtgärder',
      menuRename: 'Byt namn',
      menuAppearance: 'Utseende',
      noColor: 'Ingen färg',
      menuAddFolder: 'Lägg till mapp',
      menuSetActive: 'Gör aktiv',
      menuDelete: 'Ta bort',
      reveal: 'Visa i mapp',
      copyPath: 'Kopiera sökväg',
      removeFromSidebar: 'Dölj från sidopanelen',
      createFailed: 'Kunde inte skapa projekt',
      staleBackend:
        'Uppdatera OpenAmer-backend för att skapa projekt – din backend är äldre än den här skrivbordsappen (Inställningar → Uppdateringar → Backend).',
      deleteConfirm:
        'Detta tar bort det sparade projektet från OpenAmer. Filer, git-repon och arbetsträd förblir orörda.',
      startWork: 'Nytt arbetsträd',
      newWorktreeTitle: 'Nytt arbetsträd',
      newWorktreeDesc: 'Namnge grenen för detta arbetsträd.',
      branchPlaceholder: 't.ex. min-funktion',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Sök grenar…',
      baseBranchNone: 'Inga grenar hittades',
      startWorkFailed: 'Kunde inte skapa arbetsträd',
      convertBranch: 'Konvertera en gren…',
      convertBranchTitle: 'Konvertera en gren',
      convertBranchDesc: 'Öppna utcheckade grenar, eller skapa ett arbetsträd för en ledig gren.',
      convertBranchPlaceholder: 'Sök grenar…',
      convertBranchInstead: 'Konvertera en befintlig gren',
      branchOpenExisting: 'öppna',
      branchSwitchHome: 'byt hem',
      branchCreateWorktree: 'nytt arbetsträd',
      branchesLoading: 'Laddar grenar…',
      noBranches: 'Inga grenar hittades',
      removeWorktree: 'Ta bort arbetsträd',
      removeWorktreeFailed: 'Kunde inte ta bort arbetsträd (okommittade ändringar?)',
      removeWorktreeConfirm:
        'Ta bort det från git (raderar mappen för arbetsträdet; grenen finns kvar), eller dölj bara filen från sidofältet och behåll arbetsträdet på disken.',
      removeWorktreeDirty:
        'Detta arbetsträd har okommittade ändringar. Tvinga bort det (kastar ändringarna), eller dölj bara filen och behåll det på disken.',
      forceRemove: 'Tvinga bort',
      enter: label => `Öppna ${label}`,
      reorder: label => `Sortera om ${label}`,
      toggle: label => `Växla ${label} sessioner`,
      back: 'Alla projekt'
    },
    newSessionIn: label => `Ny session i ${label}`,
    showMoreIn: (count, label) => `Visa ${count} fler i ${label}`,
    loading: 'Läser in…',
    loadMore: 'Ladda fler',
    loadCount: step => `Ladda ${step} fler`,
    row: {
      pin: 'Fäst',
      unpin: 'Lossa',
      copyId: 'Kopiera ID',
      export: 'Exportera',
      branchFrom: 'Gren',
      rename: 'Byt namn',
      archive: 'Arkivera',
      newWindow: 'Nytt fönster',
      hideTabBar: 'Dölj flikfältet',
      openInNewTab: 'Öppna i ny flik',
      openInSplit: 'Öppna i delad vy',
      copyIdFailed: 'Kunde inte kopiera sessions-ID',
      actionsFor: title => `Åtgärder för ${title}`,
      sessionActions: 'Sessionsåtgärder',
      sessionRunning: 'Sessionen körs',
      needsInput: 'Behöver din inmatning',
      waitingForAnswer: 'Väntar på ditt svar',
      finishedUnread: 'Klar — oläst',
      backgroundRunning: 'Bakgrundsuppgift körs',
      handoffOrigin: platform => `Överlämnad från ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Omdöpt',
      renameFailed: 'Omdöpning misslyckades',
      renameTitle: 'Döp om sessionen',
      renameDesc: 'Ge chatten en minnesvärd titel. Lämna tomt för att rensa.',
      untitledPlaceholder: 'Namnlös session',
      untitledChat: id => `Chatt ${id}`,
      ageNow: 'nu',
      ageDay: 'd',
      ageHour: 't',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Tidigare i dag',
      yesterday: 'I går',
      thisWeek: 'Tidigare i veckan',
      lastWeek: 'Förra veckan',
      thisMonth: 'Tidigare i månaden'
    }
  },
  composer: {
    message: 'Meddelande',
    wakingProfile: profile => `Vaknar ${profile}…`,
    placeholderStarting: 'Startar OpenAmer...',
    placeholderReconnecting: 'Återansluter till OpenAmer…',
    placeholderFollowUp: 'Skicka uppföljning',
    newSessionPlaceholders: [
      'Vad bygger vi?',
      'Ge OpenAmer en uppgift',
      'Vad tänker du på?',
      'Beskriv vad du behöver',
      'Vad ska vi ta oss an?',
      'Fråga vad som helst',
      'Börja med ett mål'
    ],
    followUpPlaceholders: [
      'Skicka en uppföljning',
      'Lägg till mer kontext',
      'Förfina begäran',
      'Vad är nästa steg?',
      'Fortsätt',
      'Ta det längre',
      'Justera eller fortsätt'
    ],
    startVoice: 'Starta röstsamtal',
    queueMessage: 'Köa meddelande',
    steer: 'Styr den aktuella körningen',
    stop: 'Stoppa',
    send: 'Skicka',
    speaking: 'Talar',
    transcribing: 'Transkriberar',
    thinking: 'Tänker',
    muted: 'Mikrofon avstängd',
    listening: 'Lyssnar',
    muteMic: 'Stäng av mikrofon',
    unmuteMic: 'Slå på mikrofon',
    stopListening: 'Sluta lyssna och skicka',
    stopShort: 'Stoppa',
    endConversation: 'Avsluta röstsamtal',
    endShort: 'Avsluta',
    stopDictation: 'Stoppa diktering',
    transcribingDictation: 'Transkriberar diktering',
    voiceDictation: 'Röstdiktering',
    speakReplies: 'Läs upp svar',
    stopSpeakingReplies: 'Sluta läsa upp svar',
    lookupLoading: 'Slår upp…',
    lookupNoMatches: 'Inga träffar.',
    lookupTry: 'Prova',
    lookupOr: 'eller',
    commonCommands: 'Vanliga kommandon',
    hotkeys: 'Snabbtangenter',
    helpFooter: 'öppnar hela panelen · backsteg stänger',
    commandDescs: {
      '/help': 'fullständig lista över kommandon + snabbtangenter',
      '/clear': 'starta en ny session',
      '/resume': 'återuppta en tidigare session',
      '/details': 'styr detaljnivån för transkriptet',
      '/copy': 'kopiera markering eller senaste assistentmeddelande',
      '/quit': 'avsluta openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referera filer, mappar, webbadresser, git',
      'composer.slash': 'palett för snedstreckskommandon',
      'composer.help': 'denna snabbhjälp (delete för att stänga)',
      'composer.sendNewline': 'skicka · Shift+Enter för ny rad',
      'composer.sendQueued': 'skicka nästa köade omgång',
      'keybinds.openPanel': 'alla tangentbordsgenvägar',
      'composer.cancel': 'stäng popover · avbryt körning',
      'composer.history': 'växla popover / historik'
    },
    attachUrlTitle: 'Bifoga en webbadress',
    attachUrlDesc: 'OpenAmer hämtar sidan och inkluderar den som kontext för denna omgång.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkludera hela URL:en, t.ex. ',
    attach: 'Bifoga',
    queued: count => `${count} i kö`,
    queuedPaused: count => `${count} i kö — pausad`,
    attachmentOnly: 'Endast bilagor',
    emptyTurn: 'Tomt meddelande',
    attachments: count => `${count} ${count === 1 ? 'bilaga' : 'bilagor'}`,
    editingInComposer: 'Redigeras i skrivfältet',
    editingQueuedInComposer: 'Redigerar köat meddelande i skrivfältet',
    queueEdit: 'Redigera',
    queueSendNext: 'Nästa',
    queueSend: 'Skicka',
    queueDelete: 'Ta bort',
    queueResume: 'Återuppta',
    queueResumeTip: 'Pausad av Stopp — återuppta sändningen av de köade meddelandena',
    queueStuckTitle: 'Köat meddelande skickades inte',
    queueStuckBody:
      'Ett köat meddelande misslyckades gång på gång med att skickas. Det ligger kvar i kön — försök skicka det igen.',
    previewUnavailable: 'Förhandsvisning ej tillgänglig',
    previewLabel: label => `Förhandsvisa ${label}`,
    couldNotPreview: label => `Kunde inte förhandsvisa ${label}`,
    removeAttachment: label => `Ta bort ${label}`,
    dictating: 'Dikterar',
    preparingAudio: 'Förbereder ljud',
    speakingResponse: 'Talar svar',
    readingAloud: 'Läser högt',
    themeSuggestions: 'Förslag på skrivbordstema',
    noMatchingThemes: 'Inga matchande teman.',
    themeTryPre: 'Prova ',
    themeTryPost: '.',
    attachLabel: 'Bifoga',
    files: 'Filer…',
    folder: 'Mapp…',
    images: 'Bilder…',
    pasteImage: 'Klistra in bild',
    url: 'URL…',
    promptSnippets: 'Promptutdrag…',
    tipPre: 'Tips: skriv ',
    tipPost: ' för att referera till filer direkt.',
    snippetsTitle: 'Promptutdrag',
    snippetsDesc: 'Välj en startprompt att lägga i skrivfältet.',
    dropFiles: 'Släpp filer för att bifoga',
    dropSession: 'Släpp för att länka chatten',
    snippets: {
      codeReview: {
        label: 'Kodgranskning',
        description: 'Granska den aktuella ändringen för regressioner, missade kantfall och saknade tester.',
        text: 'Granska detta för buggar, regressioner och saknade tester.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skissa ett tillvägagångssätt innan du rör koden så att diffen hålls fokuserad.',
        text: 'Gör en kortfattad implementeringsplan innan du ändrar koden.'
      },
      explainThis: {
        label: 'Förklara detta',
        description: 'Gå igenom hur den valda koden fungerar och länka till nyckelfilerna.',
        text: 'Förklara hur det här fungerar och hänvisa mig till nyckelfilerna.'
      }
    },
    promptLab: {
      title: 'Promptlabb',
      description: 'Sök, bläddra efter ämne eller spara dina egna prompter.',
      searchPlaceholder: 'Hitta prompter',
      saved: 'Sparade prompter',
      savedEmpty: 'Inga sparade prompter ännu',
      topicsTitle: 'Ämnen',
      showLess: 'Visa mindre',
      showMore: 'Visa mer',
      filterAll: 'Alla',
      filterCore: 'OpenAmer',
      filterOwn: 'Mina',
      empty: 'Ingen prompt matchar',
      emptyHint: 'Välj ett annat ämne eller rensa sökningen.',
      newPrompt: 'Ny prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompttext med [platshållare]',
      savePrompt: 'Spara prompt',
      cancelPrompt: 'Avbryt',
      bookmark: 'Bokmärk prompt',
      unsavePrompt: 'Ta bort bokmärke',
      removePrompt: 'Radera prompt',
      suggestedByCore: 'Föreslagen av OpenAmer',
      createdByYou: 'Skapad av dig',
      insertHint: 'på en prompt infogar den i skrivfältet',
      topics: {
        analyze: 'Analysera',
        ask: 'Fråga',
        assist: 'Assistera',
        followUp: 'Uppföljning',
        code: 'Koda',
        create: 'Skapa',
        edit: 'Redigera',
        learn: 'Lär dig',
        optimize: 'Optimera',
        personalize: 'Anpassa',
        prepare: 'Förbered',
        troubleshoot: 'Felsök'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Jämför AI-assisterad analys med manuell analys för [syfte]: styrkor, blinda fläckar och vilken metod som vinner i vilket fall.',
          title: 'Jämför AI med manuell analys'
        },
        'compare-options': {
          body: 'Lista för- och nackdelar med [Alternativ A] och [Alternativ B] för [projekt] enligt samma kriterier och rekommendera sedan ett med motiveringen.',
          title: 'Väg alternativ A och B'
        },
        'compare-history': {
          body: 'Jämför hur [projekt eller arbetssätt] presterade under [tidsperiod] och extrahera lärdomarna som fortfarande gäller.',
          title: 'Jämför tidigare resultat'
        },
        'summarize-differences': {
          body: 'Sammanfatta de viktigaste skillnaderna mellan [verktyg 1] och [verktyg 2] för [användningsfall] i en tabell: kapacitet, kostnad, arbetsinsats, risk.',
          title: 'Sammanfatta verktygsskillnader'
        },
        'root-cause': {
          body: 'Analysera [symtom] och separera grundorsak från bieffekt. För varje hypotes, ange kontrollen som skulle falsifiera den.',
          title: 'Separera orsak från symtom'
        },
        'measure-claim': {
          body: 'Mitt påstående är [påstående]. Definiera den exakta mätningen som skulle bevisa eller motbevisa det, kör den sedan och rapportera siffran.',
          title: 'Gör ett påstående till en mätning'
        },
        'clarify-scope': {
          body: 'Innan du implementerar [uppgift], ställ de fem frågorna till mig vars svar skulle förändra designen mest.',
          title: 'Klargör innan du bygger'
        },
        'challenge-assumptions': {
          body: 'Lista alla antaganden den här planen gör om [area]. Markera vilka som är verifierade och vilka som är gissningar.',
          title: 'Exponera dolda antaganden'
        },
        'whats-missing': {
          body: 'Vad saknas här för att [goal] ska vara klart? Ange brister i evidens, tester, dokumentation och felhantering var för sig.',
          title: 'Vad saknas fortfarande'
        },
        'decision-record': {
          body: 'Skriv ett kort beslutsprotokoll för [decision]: kontext, övervägda alternativ, val, konsekvenser och vad som skulle återföra det.',
          title: 'Skriv ett beslutsprotokoll'
        },
        'second-opinion': {
          body: 'Agera som en skeptisk granskare av [plan or code]. Var skulle du satsa att det går sönder först, och vad är det billigaste skyddet mot det?',
          title: 'Få en oberoende bedömning'
        },
        'plan-my-day': {
          body: 'Sortera det öppna arbetet i det här projektet efter påverkan och välj de tre saker jag bör göra idag, med skäl för varje.',
          title: 'Planera min dag'
        },
        'summarize-thread': {
          body: 'Sammanfatta den här konversationen: beslut som fattats, öppna frågor och vad som händer härnäst. Håll det under 150 ord.',
          title: 'Sammanfatta den här tråden'
        },
        'draft-reply': {
          body: 'Skriv ett utkast till svar på [message] i min röst: kort, sakligt, inget fyll. Ange den enda sak jag fortfarande behöver från dem.',
          title: 'Skriv ett utkast till svar'
        },
        checklist: {
          body: 'Gör [goal] till en ordnad checklista med ett verifieringssteg per punkt, så ingenting kan markeras som klart utan evidens.',
          title: 'Gör detta till en checklista'
        },
        'meeting-notes': {
          body: 'Gör dessa anteckningar till åtgärder med ansvarig och nästa steg, och lista sedan vad som fortfarande är odecided.',
          title: 'Anteckningar till åtgärder'
        },
        'resume-work': {
          body: 'Läs projektets nuvarande status och berätta exakt var vi slutade, vad som är verifierat och det enda nästa steget.',
          title: 'Fortsätt där vi slutade'
        },
        'find-open-todos': {
          body: 'Sök i projektet efter TODO, FIXME och halvfärdiga kodvägar, och rangordna dem efter risk om de lämnas som de är.',
          title: 'Hitta oavslutade delar'
        },
        'recap-session': {
          body: 'Sammanfatta förra sessionen om [topic]: vad som ändrades på disk, vad som bara påståtts och vad som fortfarande behöver bevis.',
          title: 'Sammanfatta förra sessionen'
        },
        'catch-up-changes': {
          body: 'Visa mig vad som ändrats i det här repot sedan [date or commit] och skilj beteendeförändringar från refaktoreringar och formatering.',
          title: 'Kom ikapp med ändringar'
        },
        'restore-context': {
          body: 'Bygg upp min kontext för [task] från repot och anteckningarna: vad den gör, hur den testas och var den brukar gå sönder.',
          title: 'Återställ min kontext'
        },
        'code-review': {
          body: 'Granska den aktuella ändringen efter regressioner, bortglömda kantfall och saknade tester. Rapportera fynd efter allvarlighetsgrad, med fil och rad.',
          title: 'Kodgranskning'
        },
        'implementation-plan': {
          body: 'Skriv en kort implementationsplan innan du rör koden: filer, ordning för ändringar, risker och hur varje steg verifieras.',
          title: 'Implementationsplan'
        },
        'explain-this': {
          body: 'Förklara hur det här fungerar och visa nyckelfilerna: ingångspunkt, dataflöde och den mindre uppenbara delen.',
          title: 'Förklara den här koden'
        },
        'write-tests': {
          body: 'Skriv testerna som den här ändringen saknar, inklusive ett test som misslyckas före rättningen. Kör dem och visa utdata.',
          title: 'Skriv de saknade testerna'
        },
        'find-bug': {
          body: 'Hitta varför [symptom] inträffar. Bilda en hypotes i taget, bevisa eller avfärda den med en mätning och ändra först därefter koden.',
          title: 'Hitta buggen'
        },
        'tighten-diff': {
          body: 'Minska den här ändringen till minsta möjliga diff som löser problemet. Lista vad du skulle lämna utanför och varför.',
          title: 'Håll diffen liten'
        },
        'scaffold-feature': {
          body: 'Skapa stommen för [feature] från början till slut: datamodell, ingångspunkt, tester och dokumentation. Namnge varje fil du skapar.',
          title: 'Skapa stommen för en funktion'
        },
        'write-readme': {
          body: 'Skriv en README för det här projektet: vad det gör, hur det körs, hur du verifierar att det fungerar och kända begränsningar.',
          title: 'Skriv README'
        },
        'api-endpoint': {
          body: 'Lägg till en slutpunkt för [resource]: rutt, validering, felfall och ett test per fall. Följ befintliga mönster.',
          title: 'Lägg till en slutpunkt'
        },
        'ui-component': {
          body: 'Bygg [component] med de befintliga primitiverna: tillstånd för laddning, tomt, fel och fullt, plus tangentbordsåtkomst.',
          title: 'Bygg en UI-komponent'
        },
        'sample-data': {
          body: 'Generera realistisk exempeldata för [entity]: 20 rader som blottlägger kantfallen som UI:t måste klara.',
          title: 'Generera exempeldata'
        },
        'rename-across': {
          body: 'Byt namn på [gammalt namn] till [nytt namn] överallt där det används, inklusive tester, dokumentation och konfiguration. Visa listan innan du redigerar.',
          title: 'Byt namn i hela kodbasen'
        },
        'extract-function': {
          body: 'Bryt ut [block] till en namngiven funktion med ett test. Behåll beteendet identiskt och förklara varför namnet är rätt.',
          title: 'Bryt ut en funktion'
        },
        'migrate-api': {
          body: 'Migrera [anropsställe] till [nytt API]. Lista varje beteendeskillnad och täck var och en med ett test.',
          title: 'Migrera till det nya API:et'
        },
        'update-deps': {
          body: 'Uppdatera [beroende] till den senaste kompatibla versionen, kör kontrollerna och rapportera vad som gick sönder med diffen som fixade det.',
          title: 'Uppdatera beroenden'
        },
        'format-pass': {
          body: 'Kör formateraren på [sökväg] som en separat commit så att nästa riktiga ändring blir läsbar. Bevisa att diffen bara är formatering.',
          title: 'Endast formatering'
        },
        'tour-codebase': {
          body: 'Ge mig en läsrundtur i den här kodbasen: de fem filerna som förklarar mest av den, i rätt ordning, med en mening var.',
          title: 'Rundtur i kodbasen'
        },
        'teach-concept': {
          body: 'Lär mig [koncept] med utgångspunkt i det jag redan kan om [relaterad sak], med ett genomarbetat exempel och en fallgrop.',
          title: 'Lär mig konceptet'
        },
        'trace-dataflow': {
          body: 'Spåra [värde] från där det kommer in i systemet till där det lagras och renderas. Namnge varje hopp med fil och funktion.',
          title: 'Spåra dataflödet'
        },
        'quiz-me': {
          body: 'Sätt mig på prov i [ämne] med fem frågor som blir svårare, och förklara sedan de jag missar.',
          title: 'Sätt mig på prov'
        },
        'reading-list': {
          body: 'Ge mig en kort läslista om [ämne]: primärkällor först, och för varje källa vad den besvarar och vad den inte besvarar.',
          title: 'Sammanställ en läslista'
        },
        'profile-hotpath': {
          body: 'Profilera [sökväg eller funktion] och namnge de tre största kostnaderna med siffror. Ändra inget förrän mätningen upprepas.',
          title: 'Profilera den heta sökvägen'
        },
        'reduce-tokens': {
          body: 'Halvera tokenkostnaden för [prompt eller begäran] utan att tappa delarna som ändrar svaret. Visa före och efter.',
          title: 'Minska tokenkostnaden'
        },
        'cache-plan': {
          body: 'Designa cachen för [anrop]: nyckel, invalidering, risk för föråldrade data och testet som bevisar att en läsning av föråldrade data inte kan ske.',
          title: 'Lägg till en cache'
        },
        'query-tuning': {
          body: 'Gör [query] snabbare och visa planen före och efter. Om planen inte ändras, säg det och sluta.',
          title: 'Finjustera frågan'
        },
        'bundle-size': {
          body: 'Förklara vad som gjorde att [bundle] växte med [size] och ta bort det utan att ändra beteendet. Bevisa storleksskillnaden.',
          title: 'Krymp paketet'
        },
        'set-tone': {
          body: 'Från nu av svara i [tone, t.ex. rak och kort]. Håll kod och commits på engelska.',
          title: 'Sätt tonen'
        },
        'set-format': {
          body: 'Svara med resultatet först, sedan högst tre stödjande rader. Ingen inledning, ingen sammanfattning i slutet.',
          title: 'Sätt svarsformatet'
        },
        'define-boundaries': {
          body: 'Kom ihåg dessa regler för det här projektet: alltid [do this], aldrig [do that]. Tillämpa dem utan att fråga igen.',
          title: 'Definiera gör och gör inte'
        },
        'remember-context': {
          body: 'Spara detta som beständig kontext: [fact]. Använd det i framtida sessioner utan att fråga.',
          title: 'Kom ihåg den här kontexten'
        },
        'explain-my-style': {
          body: 'Läs mina senaste meddelanden och beskriv min arbetsstil i fem punkter, och berätta sedan vad du bör ändra för att passa den.',
          title: 'Läs min stil'
        },
        'release-checklist': {
          body: 'Skriv releasechecklistan för [version]: vad som är verifierat, vad som lanseras, vad som annonseras och rollback-trigger.',
          title: 'Releasechecklista'
        },
        'migration-plan': {
          body: 'Skriv migreringsplanen för [change]: ordning på stegen, vad som kan köras två gånger säkert och hur du verifierar varje steg.',
          title: 'Migreringsplan'
        },
        'test-plan': {
          body: 'Skriv testplanen för [feature]: fallen som spelar roll, ett test vardera, och vilket du skulle skriva först.',
          title: 'Testplan'
        },
        'risk-register': {
          body: 'Lista riskerna med [plan] med sannolikhet, påverkan och den billigaste tidiga signalen för varje.',
          title: 'Riskregister'
        },
        'rollback-plan': {
          body: 'Skriv rollbackplanen för [change]: exakta steg tillbaka, vilken data som måste bevaras och hur du bevisar att rollbacken fungerade.',
          title: 'Rollbackplan'
        },
        'debug-repro': {
          body: 'Bygg den minsta reproduktionen av [bug] och visa att den misslyckas. Ingen fix förrän reproduktionen är tillförlitlig.',
          title: 'Bygg en reproduktion'
        },
        'read-stacktrace': {
          body: 'Läs den här stacktrace:en, namnge den första ramen som är vår och säg vilket tillstånd koden var i där.',
          title: 'Läs stacktrace:en'
        },
        'flaky-test': {
          body: 'Ta reda på varför [test] är flaky: handlar det om timing, delat tillstånd eller miljön? Rapportera bevisen och åtgärda sedan orsaken.',
          title: 'Stabilisera ett flaky test'
        },
        'env-diff': {
          body: 'Jämför miljön där [thing] fungerar med den där det misslyckas: versioner, sökvägar, miljövariabler, behörigheter.',
          title: 'Jämför miljöer'
        },
        'recover-state': {
          body: 'Det här tillståndet är trasigt: [symptom]. Ta reda på vad som fortfarande är intakt, säkerhetskopiera det och reparera sedan med ett verifierbart steg i taget.',
          title: 'Återställ ett trasigt tillstånd'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenter',
    background: count => `${count} Bakgrund`,
    subagents: count => `${count} ${count === 1 ? 'Underagent' : 'Underagenter'}`,
    todos: (done, total) => `Uppgifter ${done}/${total}`,
    running: 'Körs',
    stop: 'Stoppa',
    dismiss: 'Avfärda',
    exit: code => `avsluta ${code}`,
    coding: {
      title: 'Arbetsträd',
      noBranch: 'Ingen gren',
      detached: 'frånkopplad',
      clean: 'Ren',
      changed: count => `${count} ändrade`,
      ahead: count => `${count} före`,
      behind: count => `${count} efter`,
      review: 'Granska',
      close: 'Stäng',
      openChanges: 'Öppna ändringar',
      openFile: 'Öppna fil',
      stage: 'Staga',
      unstage: 'Avstaga',
      stageAll: 'Staga alla',
      viewAsTree: 'Visa som träd',
      viewAsList: 'Visa som lista',
      revert: 'Återställ',
      revertAll: 'Återställ alla',
      revertConfirm:
        'Kasta bort ändringarna i den här filen och återställ den till det incheckade läget? Detta kan inte ångras.',
      revertAllConfirm:
        'Kasta bort alla ändringar och återställ filerna till det incheckade läget? Detta kan inte ångras.',
      staged: 'Stagade',
      noChanges: 'Inga ändringar',
      notRepo: 'Inte ett git-repo',
      noDiff: 'Ingen diff att visa',
      scopeUncommitted: 'Oincheckade',
      scopeBranch: 'Gren',
      scopeLastTurn: 'Senaste turen',
      commit: 'Checka in',
      commitAndPush: 'Checka in och pusha',
      commitPlaceholder: 'Meddelande (⌘↵ för att checka in)',
      generateCommitMessage: 'Generera incheckningsmeddelande',
      stopGenerating: 'Sluta generera',
      createPr: 'Skapa PR',
      openPr: 'Öppna PR',
      ghMissing: 'Installera GitHub CLI (gh) och logga in för att öppna PR:er',
      agentShip: 'Be OpenAmer att öppna PR',
      agentShipPrompt:
        'Granska de aktuella ändringarna, checka in dem med ett tydligt meddelande enligt Conventional Commits, pusha grenen och öppna en pull request.',
      newBranch: 'Ny gren',
      branchOffFrom: base => `Ny gren från ${base}`,
      switchTo: branch => `Byt till ${branch}`,
      switchFailed: branch => `Kunde inte byta till ${branch}`,
      worktrees: 'Arbetsträd'
    }
  },
  updates: {
    stages: {
      idle: 'Förbereder…',
      prepare: 'Förbereder…',
      fetch: 'Laddar ner…',
      pull: 'Nästan klart…',
      pydeps: 'Slutför…',
      update: 'Uppdaterar OpenAmer…',
      rebuild: 'Bygger om skrivbordsappen…',
      restart: 'Startar om OpenAmer…',
      done: 'Uppdateringen är klar',
      manual: 'Uppdatera från terminalen',
      guiSkew: 'Uppdatera skrivbordsappen',
      error: 'Uppdateringen har pausats'
    },
    checking: 'Söker efter uppdateringar…',
    checkFailedTitle: 'Det gick inte att söka efter uppdateringar',
    tryAgain: 'Försök igen',
    notAvailableTitle: 'Ingen uppdatering tillgänglig',
    unsupportedMessage: 'Den här versionen av OpenAmer kan inte uppdatera sig inifrån appen.',
    connectionRetry: 'Kontrollera anslutningen och försök igen.',
    latestBody: 'Du kör den senaste versionen.',
    latestBodyBackend: 'Serverdelen kör den senaste versionen.',
    allSetTitle: 'Allt är klart',
    availableTitle: 'Ny uppdatering tillgänglig',
    availableBody: 'En ny version av OpenAmer är redo att installeras.',
    availableTitleBackend: 'Backenduppdatering tillgänglig',
    availableBodyBackend: 'En nyare version av den anslutna OpenAmer-backenden är redo att installeras.',
    availableBodyNoChangelog:
      'En nyare version är redo. Versionsinformation finns inte för den här installationstypen.',
    updateNow: 'Uppdatera nu',
    maybeLater: 'Kanske senare',
    moreChanges: count => `+ ${count} fler ${count === 1 ? 'ändring' : 'ändringar'} ingår.`,
    manualTitle: 'Uppdatera från terminalen',
    manualBody:
      'Du installerade OpenAmer från kommandoraden, så uppdateringar körs där också. Klistra in detta i terminalen:',
    manualPickedUp: 'OpenAmer tar den nya versionen nästa gång du startar det.',
    guiSkewTitle: 'Uppdatera skrivbordsappen',
    guiSkewBody:
      'Backenden uppdaterades, men det här skrivbordsappspaketet ändrades inte. Uppdatera eller installera om OpenAmer-skrivbordsappen (din AppImage / .deb / .rpm) så att den matchar.',
    copy: 'Kopiera',
    copied: 'Kopierat',
    done: 'Klart',
    applyingBody:
      'OpenAmer-uppdateraren tar över i ett eget fönster och öppnar OpenAmer automatiskt igen när den är klar. Öppna inte OpenAmer själv medan uppdateringen pågår.',
    applyingBodyBackend:
      'Den fjärranslutna backenden installerar uppdateringen och startar om. OpenAmer återansluter automatiskt när den är tillbaka.',
    applyingClose: 'Det här fönstret stängs medan uppdateringen körs, sedan öppnas OpenAmer igen av sig själv.',
    errorTitle: 'Uppdateringen slutfördes inte',
    errorBody: 'Inga problem — inget gick förlorat. Du kan försöka igen nu.',
    notNow: 'Inte nu',
    applyStatus: {
      preparing: 'Uppdaterar backend…',
      pulling: 'Backend uppdateras…',
      restarting: 'Backend startar om för att läsa in uppdateringen…',
      notAvailable: 'Uppdatering är inte tillgänglig för denna backend.',
      failed: 'Uppdateringen av backend misslyckades.',
      noReturn: 'Backend kom inte tillbaka online. Uppdateringen kanske inte slutfördes — kontrollera backendvärden.'
    },
    appErrors: {
      updateLocked:
        'Uppdateringen avbröts: ett annat OpenAmer-fönster eller en terminal som kör openamer håller den här installationen öppen. Stäng den och försök igen.',
      updateFailed: 'Uppdateringen slutfördes inte. Ingen fara — inget gick förlorat. Du kan försöka igen nu.'
    }
  },
  install: {
    stageStates: {
      pending: 'Väntar',
      running: 'Installerar',
      succeeded: 'Klart',
      skipped: 'Överhoppad',
      failed: 'Misslyckades'
    },
    oneTimeTitle: 'OpenAmer kräver en engångsinstallation',
    unsupportedDesc: platform =>
      `Automatisk förstagångsinstallation är inte tillgänglig på ${platform} ännu. Öppna Terminal och kör kommandot nedan och starta sedan om den här appen. Efterföljande starter hoppar över det här steget.`,
    installCommand: 'Installationskommando',
    copyCommand: 'Kopiera kommandot',
    viewDocs: 'Visa installationsdokument',
    installTo: 'Installeras i',
    retryAfterRun: 'Jag har kört det -- försök igen',
    setupChoiceTitle: 'Konfigurera OpenAmer Desktop',
    setupChoiceDesc:
      'Anslut den här appen till en OpenAmer-gateway som du redan kör, eller installera OpenAmer lokalt på den här datorn.',
    connectExistingTitle: 'Anslut till befintlig OpenAmer',
    connectExistingShort: 'Anslut befintlig',
    connectExistingDesc:
      'Använd en fjärransluten backend med en sessionstoken eller inloggning i webbläsaren. Ingen lokal installation startas.',
    installLocalTitle: 'Installera OpenAmer lokalt',
    installLocalDesc: 'Ladda ner OpenAmer, skapa dess Python-miljö och kör backend på den här datorn.',
    localStartUnavailable: 'Den lokala installationen kunde inte starta. Starta om OpenAmer Desktop och försök igen.',
    remoteSetupTitle: 'Anslut till befintlig OpenAmer',
    remoteSetupDesc:
      'Ange din gateway-URL. OpenAmer Desktop upptäcker om det behövs en token eller inloggning i webbläsaren.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Använd OpenAmer-gatewayns bas-URL, inklusive https:// vid fjärranslutning.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Identifierar gateway-autentisering...',
    probeError: 'Kunde inte nå den OpenAmer-gatewayn.',
    identityProvider: 'din identitetsleverantör',
    authTitle: 'Autentisering',
    authNeedsOauth: provider => `Logga in med ${provider} innan du testar denna gateway.`,
    authSignedIn: 'Inloggningen i webbläsaren är klar.',
    connected: 'Ansluten',
    signIn: 'Logga in',
    signInWith: provider => `Logga in med ${provider}`,
    enterUrlFirst: 'Ange en gateway-URL först.',
    signInIncomplete: 'Inloggningsfönstret stängdes innan autentiseringen slutfördes.',
    tokenTitle: 'Sessionstoken',
    tokenDesc: 'Klistra in sessionstoken från fjärrgatewayens .env-fil.',
    pasteSessionToken: 'Klistra in sessionstoken',
    incompleteSignInTest: 'Logga in innan du testar denna OAuth-skyddade gateway.',
    incompleteTokenTest: 'Ange en sessionstoken innan du testar denna gateway.',
    testConnection: 'Testa anslutning',
    testSucceeded: (baseUrl, version) => `Ansluten till ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Tillämpa och återanslut',
    backToSetup: 'Tillbaka',
    failedTitle: 'Installationen misslyckades',
    settingUpTitle: 'Konfigurerar OpenAmer Agent',
    finishingTitle: 'Slutför',
    failedDesc:
      'Ett av installationsstegen misslyckades. I Windows kan detta inträffa om en annan OpenAmer CLI- eller skrivbordsinstans körs. Stoppa alla OpenAmer-instanser som körs och försök igen. Kontrollera informationen nedan eller skrivbordsloggen för den fullständiga loggen.',
    activeDesc:
      'Det här är en engångsinstallation. OpenAmer-installatören hämtar beroenden och konfigurerar din dator. Nästa start hoppar över det här steget.',
    progress: (completed, total) => `${completed} av ${total} steg klara`,
    currentStage: stage => ` -- nu: ${stage}`,
    fetchingManifest: 'Hämtar installationsmanifest...',
    error: 'Fel',
    hideOutput: 'Dölj installationsutdata',
    showOutput: 'Visa installationsutdata',
    lines: count => `${count} ${count === 1 ? 'rad' : 'rader'}`,
    noOutput: 'Ingen utdata ännu.',
    cancelling: 'Avbryter...',
    cancelInstall: 'Avbryt installation',
    transcriptSaved: 'Fullständig transkription sparad till',
    copiedOutput: 'Kopierat!',
    copyOutput: 'Kopiera utdata',
    reloadRetry: 'Ladda om och försök igen'
  },
  onboarding: {
    headerTitle: 'Låt oss komma igång med OpenAmer Agent',
    headerDesc: 'Anslut en modellleverantör för att börja chatta. De flesta alternativ tar ett klick.',
    preparingInstall: 'OpenAmer slutför installationen. Det tar vanligtvis mindre än en minut vid första körningen.',
    starting: 'Startar OpenAmer…',
    lookingUpProviders: 'Söker leverantörer...',
    collapse: 'Fäll ihop',
    otherProviders: 'Andra leverantörer',
    haveApiKey: 'Jag har en API-nyckel',
    chooseLater: 'Jag väljer leverantör senare',
    recommended: 'Rekommenderas',
    connected: 'Ansluten',
    featuredPitch: 'En prenumeration, 300+ ledande modeller – det rekommenderade sättet att köra OpenAmer',
    fireworksPitch: 'Direkt modell-API – ledande modeller som drivs av Fireworks',
    openRouterPitch: 'En nyckel, hundratals modeller – en bra standard',
    apiKeyOptions: {
      fireworks: {
        short: 'direkt modell-API',
        description: 'Direkt åtkomst till modeller som drivs av Fireworks AI.'
      },
      openrouter: {
        short: 'en nyckel, många modeller',
        description: 'Ger hundratals modeller bakom en enda nyckel. Bra standard för nya installationer.'
      },
      openai: {
        short: 'Modeller i GPT-klass',
        description: 'Direkt åtkomst till OpenAI-modeller.'
      },
      gemini: {
        short: 'Gemini-modeller',
        description: 'Direkt åtkomst till Googles Gemini-modeller.'
      },
      xai: {
        short: 'Grok-modeller',
        description: 'Direkt åtkomst till xAI:s Grok-modeller.'
      },
      local: {
        short: 'självhostad',
        description:
          'Peka OpenAmer mot en lokal eller självhostad OpenAI-kompatibel endpoint (vLLM, llama.cpp, Ollama m.m.).'
      }
    },
    backToSignIn: 'Tillbaka till inloggning',
    getKey: 'Hämta en nyckel',
    replaceCurrent: 'Ersätt nuvarande värde',
    pasteApiKey: 'Klistra in API-nyckel',
    localApiKeyPlaceholder: 'API-nyckel (valfri – endast om din slutpunkt kräver en)',
    couldNotSave: 'Det gick inte att spara autentiseringsuppgiften.',
    connecting: 'Ansluter',
    update: 'Uppdatera',
    flowSubtitles: {
      pkce: 'Öppnar din webbläsare för inloggning och fortsätter sedan här',
      device_code: 'Öppnar en verifieringssida i din webbläsare – OpenAmer ansluter automatiskt',
      external: 'Logga in en gång i din terminal och kom tillbaka till chatten'
    },
    startingSignIn: provider => `Startar inloggning för ${provider}...`,
    verifyingCode: provider => `Verifierar din kod med ${provider}...`,
    connectedProvider: provider => `${provider} ansluten`,
    connectedPicking: provider => `${provider} ansluten. Väljer en standardmodell...`,
    signInFailed: 'Inloggningen misslyckades. Försök igen.',
    pickDifferentProvider: 'Välj en annan leverantör',
    signInWith: provider => `Logga in med ${provider}`,
    openedBrowser: provider => `Vi öppnade ${provider} i din webbläsare.`,
    authorizeThere: 'Auktorisera OpenAmer där.',
    copyAuthCode: 'Kopiera auktoriseringskoden och klistra in den nedan.',
    pasteAuthCode: 'Klistra in auktoriseringskoden',
    reopenAuthPage: 'Öppna auktoriseringssidan igen',
    autoBrowser: provider =>
      `Vi öppnade ${provider} i din webbläsare. Auktorisera OpenAmer där så ansluts du automatiskt — inget att kopiera eller klistra in.`,
    reopenSignInPage: 'Öppna inloggningssidan igen',
    waitingAuthorize: 'Väntar på att du auktoriserar...',
    externalPending: provider =>
      `${provider} loggar in via sin egen CLI. Kör det här kommandot i en terminal, kom sedan tillbaka och välj "Jag har loggat in":`,
    signedIn: 'Jag har loggat in',
    deviceCodeOpened: provider => `Vi öppnade ${provider} i din webbläsare. Ange den här koden där:`,
    reopenVerification: 'Öppna verifieringssidan igen',
    copy: 'Kopiera',
    defaultModel: 'Standardmodell',
    freeTier: 'Gratisnivå',
    pro: 'Proffs',
    free: 'Gratis',
    price: (input, output) => `${input} in / ${output} ut per Mtok`,
    change: 'Ändra',
    startChatting: 'Börja',
    docs: provider => `${provider}-dokumentation`
  },
  modelPicker: {
    title: 'Byt modell',
    current: 'nuvarande:',
    unknown: '(okänd)',
    search: 'Filtrera leverantörer och modeller...',
    noModels: 'Inga modeller hittades.',
    addProvider: 'Lägg till leverantör',
    loadFailed: 'Kunde inte läsa in modeller',
    noAuthenticatedProviders: 'Inga autentiserade leverantörer.',
    pro: 'Proffs',
    proNeedsSubscription: 'Promodeller kräver en betald OpenAmer-prenumeration.',
    free: 'Gratis',
    freeTier: 'Gratisnivå',
    priceTitle: 'Pris för indata/utdata per miljon token',
    wasPrice: 'var'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Sök modeller',
    noAuthenticatedProviders: 'Inga autentiserade leverantörer.',
    addProvider: 'Lägg till leverantör…'
  },
  shell: {
    windowControls: 'Fönsterkontroller',
    paneControls: 'Panelkontroller',
    appControls: 'Appkontroller',
    modelMenu: {
      search: 'Sök modeller',
      noModels: 'Inga modeller hittades',
      editModels: 'Redigera modeller…',
      refreshModels: 'Uppdatera modeller',
      fast: 'Snabb'
    },
    modelOptions: {
      noOptions: 'Inga alternativ för den här modellen',
      options: 'Alternativ',
      thinking: 'Tänkande',
      fast: 'Snabb',
      effort: 'Ansträngning',
      minimal: 'Minimal',
      low: 'Låg',
      medium: 'Medel',
      high: 'Hög',
      xhigh: 'Extra hög',
      max: 'Max',
      ultra: 'Ultra',
      updateFailed: 'Uppdatering av modelalternativ misslyckades',
      fastFailed: 'Uppdatering av snabbläge misslyckades'
    },
    gatewayMenu: {
      gateway: 'Nätport',
      connected: 'Ansluten',
      connecting: 'Ansluter',
      offline: 'Frånkopplad',
      inferenceReady: 'Inferens klar',
      inferenceNotReady: 'Inferens inte klar',
      checkingInference: 'Kontrollerar inferens',
      disconnected: 'Frånkopplad',
      openSystem: 'Öppna systempanelen',
      connection: label => `Anslutning: ${label}`,
      recentActivity: 'Senaste aktivitet',
      viewAllLogs: 'Visa alla loggar →',
      messagingPlatforms: 'Meddelandeplattformar'
    },
    approvalMode: {
      title: 'Godkännandeläge',
      ariaLabel: mode => `Godkännandeläge: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Fråga före åtgärder som kräver godkännande',
      smart: 'Smart',
      smartDescription: 'Bedöm åtgärder automatiskt och fråga vid behov',
      off: 'Av',
      offDescription: 'Kör utan godkännandefrågor'
    },
    statusbar: {
      unknown: 'okänt',
      restart: 'starta om',
      update: 'uppdatera',
      updateInProgress: 'Uppdatering pågår',
      commitsBehind: (count, branch) =>
        `${count} ${count === 1 ? 'incheckning' : 'incheckningar'} bakom ${branch}`,
      desktopVersion: version => `OpenAmer Skrivbord v${version}`,
      backendVersion: version => `Serverdel v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fjärr: ${host}`,
      connectionCloud: host => `Moln: ${host}`,
      connectionCloudTooltip: host => `Ansluten till OpenAmer Cloud på ${host} · klicka för att hantera`,
      connectionSshTooltip: host => `Ansluten via SSH till ${host} · klicka för att hantera`,
      connectionRemoteTooltip: host => `Ansluten till fjärrbackend ${host} · klicka för att hantera`,
      backendLabel: version => `serverdel v${version}`,
      commit: sha => `incheckning ${sha}`,
      branch: branch => `gren ${branch}`,
      closeCommandCenter: 'Stäng kommandocentralen',
      openCommandCenter: 'Öppna kommandocentralen',
      showTerminal: 'Visa terminal',
      hideTerminal: 'Dölj terminal',
      gateway: 'Nätport',
      gatewayReady: 'klar',
      gatewayNeedsSetup: 'behöver konfigureras',
      gatewayChecking: 'kontrollerar',
      gatewayConnecting: 'ansluter',
      gatewayOffline: 'frånkopplad',
      gatewayRestarting: 'startar om…',
      gatewayTitle: 'Status för OpenAmer-inferensgateway',
      agents: 'Agenter',
      closeAgents: 'Stäng agenter',
      openAgents: 'Öppna agenter',
      subagents: count => `${count} ${count === 1 ? 'underagent' : 'underagenter'}`,
      failed: count => `${count} misslyckade`,
      running: count => `${count} igång`,
      cron: 'Cron',
      openCron: 'Öppna cronjobb',
      webhooks: 'Webhookar',
      openWebhooks: 'Öppna webhookar',
      starmap: 'Minnesgraf',
      openStarmap: 'Öppna minnesgraf',
      turnRunning: 'Igång',
      currentTurnElapsed: 'Tid för aktuell tur',
      contextUsage: 'Kontextanvändning',
      contextUsagePanel: {
        categories: {
          conversation: 'Konversation',
          mcp: 'MCP',
          memory: 'Minne',
          rules: 'Regler',
          skills: 'Färdigheter',
          subagent_definitions: 'Subagentdefinitioner',
          system_prompt: 'Systemprompt',
          tool_definitions: 'Verktygsdefinitioner'
        },
        empty: 'Ingen kontextdata ännu',
        loading: 'Läser in fördelning…',
        percentFull: percent => `${percent}% fullt`,
        title: 'Kontextanvändning',
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Öppna kontextanvändningens fördelning',
      session: 'Session',
      runtimeSessionElapsed: 'Körningssessionens förflutna tid',
      yoloOn:
        'YOLO på — godkänner farliga kommandon automatiskt. Klicka för att stänga av. Skift+klick växlar det globalt.',
      yoloOff: 'YOLO av — klicka för att automatiskt godkänna farliga kommandon. Skift+klick växlar det globalt.',
      modelNone: 'ingen',
      noModel: 'ingen modell',
      switchModel: 'Byt modell',
      openModelPicker: 'Öppna modellväljaren',
      modelPinned: 'fäst av dig; nya chattar använder denna i stället för standarden i Inställningar',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Höger sidofält',
    panelsAria: 'Paneler i höger sidofält',
    files: 'Filsystem',
    terminal: 'Terminal',
    noFolderSelected: 'Ingen mapp vald',
    changeCwdTitle: 'Byt arbetskatalog',
    remotePickerTitle: 'Välj fjärrmapp',
    remotePickerDescription: 'Bläddra bland mappar på den anslutna serverdelen.',
    remotePickerSelect: 'Välj mapp',
    folderTip: cwd => `${cwd} — klicka för att byta mapp`,
    openFolder: 'Öppna mapp',
    refreshTree: 'Uppdatera trädet',
    collapseAll: 'Fäll ihop alla mappar',
    previewUnavailable: 'Förhandsgranskning ej tillgänglig',
    couldNotPreview: path => `Det gick inte att förhandsgranska ${path}`,
    noProjectTitle: 'Inget projekt',
    noProjectBody: 'Öppna ett projekt för att bläddra bland filerna och granska ändringar.',
    noProjectOpen: 'Inget projekt öppet',
    noDiffs: 'Inga diffar',
    unreadableTitle: 'Oläsbar',
    unreadableBody: error => `Det gick inte att läsa den här mappen (${error}).`,
    emptyTitle: 'Tom',
    emptyBody: 'Den här mappen är tom.',
    treeErrorTitle: 'Trädfel',
    treeErrorBody: 'Filträdet stötte på ett fel när mappen skulle visas.',
    tryAgain: 'Försök igen',
    loadingTree: 'Läser in filträdet',
    loadingFiles: 'Läser in filer',
    terminalHide: 'Dölj terminalen',
    terminalsAria: 'Terminaler',
    terminalNew: 'Ny terminal',
    terminalCloseOthers: 'Stäng övriga',
    terminalCloseAll: 'Stäng alla',
    addToChat: 'Lägg till i chatten'
  },
  preview: {
    tab: 'Förhandsgranska',
    closeTab: label => `Stäng ${label}`,
    closeOthers: 'Stäng övriga',
    closeToRight: 'Stäng till höger',
    closeAll: 'Stäng alla',
    closePane: 'Stäng förhandsgranskningspanelen',
    loading: 'Läser in förhandsgranskning',
    unavailable: 'Förhandsgranskning ej tillgänglig',
    opening: 'Öppnar...',
    hide: 'Dölj',
    openPreview: 'Öppna förhandsgranskning',
    openInBrowser: 'Öppna i webbläsare',
    linkHint: '⌘/Ctrl-klicka för förhandsgranskningspanelen',
    sourceLineTitle: 'Klicka för att välja · skift-klicka för att utöka · dra till skrivfältet',
    source: 'KÄLLA',
    renderedPreview: 'FÖRHANDSGRANSKNING',
    diff: 'SKILLNAD',
    unknownSize: 'okänd storlek',
    binaryTitle: 'Det här verkar vara en binär fil',
    binaryBody: label => `Att förhandsgranska ${label} kan visa oläsbar text.`,
    largeTitle: 'Filen är stor',
    largeBody: (label, size) => `${label} är ${size}. OpenAmer visar bara de första 512 KB.`,
    previewAnyway: 'Förhandsgranska ändå',
    truncated: 'Visar de första 512 KB.',
    noInlineTitle: 'Ingen inline-förhandsgranskning',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan fortfarande bifogas som kontext.`,
    edit: 'Redigera',
    editing: 'Redigerar',
    unsavedChanges: 'Osparade ändringar',
    saveFailed: message => `Det gick inte att spara: ${message}`,
    diskChangedTitle: 'Filen har ändrats på disken',
    diskChangedBody:
      'Den här filen har ändrats sedan du öppnade den. Skriv över den med din version, eller släng dina ändringar och läs in den igen?',
    overwrite: 'Skriv över',
    discardReload: 'Släng och läs in igen',
    console: {
      deselect: 'Avmarkera post',
      select: 'Markera post',
      copyFailed: 'Kunde inte kopiera konsolutdata',
      copyEntry: 'Kopiera den här posten',
      sendEntry: 'Skicka den här posten till chatten',
      messages: count => `${count} konsolmeddelanden`,
      resize: 'Ändra storlek på förhandsgranskningskonsolen',
      title: 'Förhandsgranskningskonsol',
      selected: count => `${count} markerade`,
      sendToChat: 'Skicka till chatt',
      copySelected: 'Kopiera markerade till urklipp',
      copyAll: 'Kopiera alla till urklipp',
      copy: 'Kopiera',
      clear: 'Rensa',
      empty: 'Inga konsolmeddelanden ännu.',
      promptHeader: 'Förhandsgranskningskonsol:',
      sentTitle: 'Skickat till chatt',
      sentMessage: count => `${count} loggpost${count === 1 ? 'y' : 'ies'} tillagd i skrivfältet`
    },
    web: {
      appFailedToBoot: 'Förhandsgranskningsappen kunde inte starta',
      serverNotFound: 'Servern hittades inte',
      failedToLoad: 'Förhandsgranskningen kunde inte läsas in',
      tryAgain: 'Försök igen',
      restarting: 'OpenAmer startar om...',
      askRestart: 'Be OpenAmer starta om servern',
      lookingRestart: taskId => `OpenAmer letar efter en förhandsgranskningsserver att starta om (${taskId})`,
      restartingTitle: 'Startar om förhandsgranskningsservern',
      restartingMessage: 'OpenAmer arbetar i bakgrunden. Följ förloppet i förhandsgranskningskonsolen.',
      startRestartFailed: message => `Kunde inte starta omstart av servern: ${message}`,
      restartFailed: 'Omstart av servern misslyckades',
      hideConsole: 'Dölj förhandsgranskningskonsolen',
      showConsole: 'Visa förhandsgranskningskonsolen',
      hideDevTools: 'Dölj förhandsgranskningens utvecklarverktyg',
      openDevTools: 'Öppna förhandsgranskningens utvecklarverktyg',
      finishedRestarting: message =>
        `OpenAmer har startat om förhandsgranskningsservern${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Omstart av servern misslyckades: ${message}`,
      unknownError: 'okänt fel',
      restartedTitle: 'Förhandsgranskningsservern har startats om',
      reloadingNow: 'Laddar om förhandsgranskningen nu.',
      restartFailedTitle: 'Omstart av förhandsgranskningen misslyckades',
      restartFailedMessage: 'OpenAmer kunde inte starta om servern.',
      stillWorking:
        'OpenAmer arbetar fortfarande, men inget omstartsresultat har kommit ännu. Serverkommandot kan köras i förgrunden.',
      workspaceReloading: 'Arbetsytan ändrades, läser in förhandsgranskningen igen',
      fileChanged: url => `Filen ändrades, läser in förhandsgranskningen igen: ${url}`,
      filesChanged: (count, url) => `${count} filändringar, läser in förhandsgranskningen igen: ${url}`,
      watchFailed: message => `Kunde inte bevaka förhandsgranskningsfilen: ${message}`,
      moduleMimeDescription:
        'Modulskript serveras med fel MIME-typ. Det innebär vanligtvis att en statisk filserver serverar en Vite/React-app i stället för projektets utvecklingsserver.',
      loadFailedConsole: (code, message) => `Inläsning misslyckades${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Förhandsgranskningssidan kunde inte nås.',
      openTarget: url => `Öppna ${url}`,
      fallbackTitle: 'Förhandsgranska'
    }
  },
  zones: {
    showHeader: 'Visa sidhuvud',
    hideHeader: 'Dölj sidhuvud',
    minimize: 'Minimera',
    restore: 'Återställ',
    closeRunningTitle: 'Stäng flik som körs?',
    closeRunningBody:
      'Den här chatten arbetar fortfarande (eller väntar på din inmatning). Om du stänger fliken döljs den – sessionen behåller sina framsteg och kan öppnas igen från sidopanelen.',
    closeRunningConfirm: 'Stäng flik',
    closeOthers: 'Stäng övriga',
    closeToRight: 'Stäng till höger',
    closeAll: 'Stäng alla',
    newSessionTab: 'Ny sessionsflik',
    split: dir => `Dela ${dir}`,
    move: dir => `Flytta ${dir}`,
    dirUp: 'upp',
    dirDown: 'ned',
    dirLeft: 'vänster',
    dirRight: 'höger',
    pluginDisabled: pluginId => `Insticksprogrammet "${pluginId}" inaktiverat`,
    pluginDisabledBody: 'Aktivera det igen i Inställningar → Insticksprogram för att få tillbaka panelen.',
    missingPane: paneId => `panelen saknas: ${paneId}`,
    editTitle: 'Layouter',
    editHint: 'Välj en layout eller dra paneler mellan zoner. Högerklicka på en zon för att dela.',
    reset: 'Återställ',
    templates: 'Mallar',
    custom: 'Anpassad',
    newGridLayout: 'Ny rutnätslayout',
    saveCurrentAs: 'Spara aktuellt arrangemang som en mall',
    nameLayoutPlaceholder: 'Namnge den här layouten…',
    deletePreset: name => `Ta bort ${name}`,
    zoneEditorTitle: 'Zonredigerare',
    editorHintPre: 'klicka för att dela · ',
    editorHintPost: ' vänder linjen · dra över zoner för att slå samman · dra delade kanter för att ändra storlek',
    templateColumns: 'Kolumner',
    templateRows: 'Rader',
    templateGrid: 'Rutnät',
    templatePriority: 'Prioritet',
    zoneTag: index => `zon ${index}`,
    mergeZones: count => `Slå samman ${count} zoner`,
    customZoneName: count => `Anpassad ${count}-zon`,
    layoutNamePlaceholder: fallback => `Layoutnamn (${fallback})`,
    saveApply: 'Spara och använd',
    notExpressible: 'den här ordningen hakar i varandra (pinwheel) – kan ännu inte uttryckas som nästlade delningar',
    zoneCount: count => `${count} zoner`
  },
  assistant: {
    thread: {
      loadingSession: 'Läser in session',
      showEarlier: 'Visa tidigare meddelanden',
      loadingResponse: 'OpenAmer läser in ett svar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tänker',
      today: time => `I dag, ${time}`,
      yesterday: time => `I går, ${time}`,
      copy: 'Kopiera',
      refresh: 'Uppdatera',
      moreActions: 'Fler åtgärder',
      branchNewChat: 'Förgrena i ny chatt',
      dismissError: 'Stäng fel',
      readAloudFailed: 'Uppläsning misslyckades',
      preparingAudio: 'Förbereder ljud...',
      stopReading: 'Sluta läsa',
      readAloud: 'Läs upp',
      editMessage: 'Redigera meddelande',
      expandMessage: 'Expandera meddelande',
      scrollToBottom: 'Rulla till botten',
      stop: 'Stoppa',
      restorePrevious: 'Återställ föregående kontrollpunkt',
      restoreCheckpoint: 'Återställ kontrollpunkt',
      restoreFromHere: 'Återställ kontrollpunkt — kör om från denna prompt',
      restoreTitle: 'Återställ till denna kontrollpunkt?',
      restoreBody: 'Allt efter denna prompt tas bort från konversationen, och prompten körs igen härifrån.',
      restoreConfirm: 'Återställ och kör om',
      restoreNext: 'Återställ nästa kontrollpunkt',
      goForward: 'Gå framåt',
      sendEdited: 'Skicka redigerat meddelande',
      attachingFile: 'Bifogar…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gatewayen är inte ansluten',
      sendFailed: 'Kunde inte skicka godkännandesvar',
      run: 'Kör',
      command: 'Kommando',
      moreOptions: 'Fler godkännandealternativ',
      allowSession: 'Tillåt denna session',
      alwaysAllowMenu: 'Tillåt alltid…',
      jumpToApproval: 'Godkännande krävs',
      reject: 'Avvisa',
      alwaysTitle: 'Tillåt alltid det här kommandot?',
      alwaysDescription: pattern =>
        `Detta lägger till mönstret “${pattern}” i din permanenta tillåtelselista (~/.openamer/config.yaml). OpenAmer frågar inte igen för kommandon som detta – i den här sessionen eller någon framtida.`,
      alwaysAllow: 'Tillåt alltid'
    },
    clarify: {
      notReady: 'Förtydligandeförfrågan är inte klar än',
      gatewayDisconnected: 'OpenAmer-gatewayen är inte ansluten',
      sendFailed: 'Det gick inte att skicka förtydligandesvaret',
      loadingQuestion: 'Läser in fråga…',
      other: 'Annat (skriv ditt svar)',
      placeholder: 'Skriv ditt svar…',
      skip: 'Hoppa över',
      skipped: 'Överhoppad',
      continueLabel: 'Fortsätt',
      lateAnswer: (question, choice) => `Ang: "${question}" – mitt svar: ${choice}`,
      lateAnswerTip: 'Utforma det här svaret som ett uppföljningsmeddelande',
      lateAnswerHint:
        'Den här frågan väntar inte längre. Välj ett alternativ för att utforma det som ett uppföljningsmeddelande.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiera kod',
      renderingImage: 'Renderar bild',
      copyOutput: 'Kopiera utdata',
      copyCommand: 'Kopiera kommando',
      copyContent: 'Kopiera innehåll',
      copyUrl: 'Kopiera URL',
      copyResults: 'Kopiera resultat',
      copyQuery: 'Kopiera fråga',
      copyFile: 'Kopiera fil',
      copyPath: 'Kopiera sökväg',
      outputAlt: 'Verktygsutdata',
      rawResponse: 'Råsvar',
      copyActivity: 'Kopiera aktivitet',
      recoveredOne: 'Återställd efter 1 misslyckat steg',
      recoveredMany: count => `Återställd efter ${count} misslyckade steg`,
      failedOne: '1 steg misslyckades',
      failedMany: count => `${count} steg misslyckades`,
      statusRunning: 'Körs',
      statusError: 'Fel',
      statusRecovered: 'Återställd',
      statusDone: 'Klar',
      actions: {
        read: 'Läste',
        reading: 'Läser',
        opened: 'Öppnade',
        opening: 'Öppnar',
        failedToOpen: 'Kunde inte öppna',
        searched: 'Sökte',
        searching: 'Söker',
        ran: 'Körde',
        running: 'Kör',
        ranCode: 'Körde kod',
        runningCode: 'Skriptkörning'
      },
      prefixes: {
        browser: 'Webbläsare',
        web: 'Webb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kör ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kör ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klickade på sidelement',
          pending: 'Klickar på sidelement',
          pendingAction: 'Klickar'
        },
        browser_fill: {
          done: 'Fyllde i formulärfält',
          pending: 'Fyller i formulärfält',
          pendingAction: 'Fyller i'
        },
        browser_navigate: {
          done: 'Öppnade sida',
          pending: 'Öppnar sida',
          pendingAction: 'Öppnar'
        },
        browser_snapshot: {
          done: 'Tog sidögonblicksbild',
          pending: 'Tar sidögonblicksbild',
          pendingAction: 'Tar'
        },
        browser_take_screenshot: {
          done: 'Tog skärmbild',
          pending: 'Tar skärmbild',
          pendingAction: 'Tar'
        },
        browser_type: {
          done: 'Skrev på sidan',
          pending: 'Skriver på sidan',
          pendingAction: 'Skriver'
        },
        clarify: {
          done: 'Ställde en fråga',
          pending: 'Ställer en fråga',
          pendingAction: 'Frågar'
        },
        cronjob: {
          done: 'Cronjobb',
          pending: 'Schemalägger cronjobb',
          pendingAction: 'Schemalägger'
        },
        edit_file: {
          done: 'Redigerade fil',
          pending: 'Redigerar fil',
          pendingAction: 'Redigerar'
        },
        execute_code: {
          done: 'Körde kod',
          pending: 'Skriptar',
          pendingAction: 'Skriptar'
        },
        image_generate: {
          done: 'Genererade bild',
          pending: 'Genererar bild',
          pendingAction: 'Genererar'
        },
        list_files: {
          done: 'Listade filer',
          pending: 'Listar filer',
          pendingAction: 'Listar'
        },
        patch: {
          done: 'Patchade fil',
          pending: 'Patchar fil',
          pendingAction: 'Patchar'
        },
        read_file: {
          done: 'Läste fil',
          pending: 'Läser fil',
          pendingAction: 'Läser'
        },
        search_files: {
          done: 'Sökte i filer',
          pending: 'Söker i filer',
          pendingAction: 'Söker'
        },
        session_search_recall: {
          done: 'Sökte i sessionshistorik',
          pending: 'Söker i sessionshistorik',
          pendingAction: 'Söker'
        },
        terminal: {
          done: 'Körde kommando',
          pending: 'Kör kommando',
          pendingAction: 'Kör'
        },
        todo: {
          done: 'Uppdaterade att-göra',
          pending: 'Uppdaterar att-göra',
          pendingAction: 'Uppdaterar'
        },
        vision_analyze: {
          done: 'Analyserade bild',
          pending: 'Analyserar bild',
          pendingAction: 'Analyserar'
        },
        web_extract: {
          done: 'Läste webbsida',
          pending: 'Läser webbsida',
          pendingAction: 'Läser'
        },
        web_search: {
          done: 'Sökte på webben',
          pending: 'Söker på webben',
          pendingAction: 'Söker'
        },
        write_file: {
          done: 'Redigerade fil',
          pending: 'Redigerar fil',
          pendingAction: 'Redigerar'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gatewayen är inte ansluten',
    sudoSendFailed: 'Kunde inte skicka sudo-lösenordet',
    secretSendFailed: 'Kunde inte skicka hemligheten',
    sudoTitle: 'Administratörslösenord',
    sudoDesc:
      'OpenAmer behöver ditt sudo-lösenord för att köra ett privilegierat kommando. Det skickas endast till din lokala agent.',
    sudoPlaceholder: 'sudo-lösenord',
    secretTitle: 'Hemlighet krävs',
    secretDesc: 'OpenAmer behöver en inloggningsuppgift för att fortsätta.',
    secretPlaceholder: 'hemligt värde'
  },
  desktop: {
    audioReadFailed: 'Kunde inte läsa inspelat ljud',
    sessionUnavailable: 'Sessionen är inte tillgänglig',
    createSessionFailed: 'Kunde inte skapa en ny session',
    promptFailed: 'Prompten misslyckades',
    providerCredentialRequired: 'Lägg till en leverantörsuppgift innan du skickar ditt första meddelande.',
    emptySlashCommand: 'tomt snedstreckskommando',
    desktopCommands: 'Skrivbordskommandon',
    skillCommandsAvailable: count => `${count} skillkommandon tillgängliga.`,
    warningLine: message => `varning: ${message}`,
    yoloArmed: 'YOLO aktiverat för den här chatten',
    yoloOff: 'YOLO av',
    yoloSystem: active => `YOLO ${active ? 'på' : 'av'} för den här sessionen`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kunde inte växla YOLO',
    profileStatus: current =>
      `Profil: ${current}. Använd /profile <namn> eller väljaren "Ny session" för att starta en chatt i en annan profil.`,
    unknownProfile: 'Okänd profil',
    noProfileNamed: (target, available) => `Ingen profil med namnet "${target}". Tillgängliga: ${available}`,
    newChatsProfile: name => `Nya chattar använder profilen ${name}.`,
    setProfileFailed: 'Kunde inte ange profil',
    sttDisabled: 'Tal-till-text är inaktiverat i inställningarna.',
    stopFailed: 'Kunde inte stoppa',
    regenerateFailed: 'Kunde inte återskapa',
    editFailed: 'Kunde inte redigera',
    resumeFailed: 'Kunde inte återuppta',
    resumeStrandedTitle: 'Kunde inte läsa in den här sessionen',
    resumeStrandedBody:
      'Anslutningen till den här sessionen misslyckades och de automatiska försöken gav upp. Kontrollera att gatewayen körs och försök igen.',
    resumeRetry: 'Försök igen',
    nothingToBranch: 'Inget att skapa gren från',
    branchNeedsChat: 'Starta eller återuppta en chatt innan du skapar en gren.',
    sessionBusy: 'Sessionen är upptagen',
    branchStopCurrent: 'Stoppa den aktuella omgången innan du skapar en gren av chatten.',
    branchNoText: 'Det här meddelandet har ingen text att skapa en gren från.',
    branchTitle: n => `Utkast: Gren #${n}`,
    branchFailed: 'Förgrening misslyckades',
    deleteFailed: 'Borttagning misslyckades',
    archived: 'Arkiverad',
    archiveFailed: 'Arkivering misslyckades',
    cwdChangeFailed: 'Ändring av arbetskatalog misslyckades',
    cwdStagedTitle: 'Arbetskatalog förberedd',
    cwdStagedMessage: 'Starta om skrivbordsbackend för att tillämpa arbetskatalogändringar i den här aktiva sessionen.',
    modelSwitchFailed: 'Modellbyte misslyckades',
    sessionExported: 'Session exporterad',
    sessionExportFailed: 'Kunde inte exportera sessionen',
    imageSaved: 'Bild sparad',
    downloadStarted: 'Nedladdning startad',
    restartToUseSaveImage: 'Starta om OpenAmer Desktop för att använda Spara bild.',
    restartToSaveImages: 'Starta om OpenAmer Desktop för att spara bilder',
    imageDownloadFailed: 'Bildnedladdning misslyckades',
    openImage: 'Öppna bild',
    downloadImage: 'Ladda ner bild',
    savingImage: 'Sparar bild',
    imagePreviewFailed: 'Bildförhandsgranskning misslyckades',
    imageAttach: 'Bifoga bild',
    imageWriteFailed: 'Det gick inte att skriva bilden till disken.',
    imageAttachFailed: 'Bifogning av bild misslyckades',
    attachImages: 'Bifoga bilder',
    clipboard: 'Urklipp',
    noClipboardImage: 'Ingen bild hittades i urklippet',
    clipboardPasteFailed: 'Det gick inte att klistra in från urklippet',
    dropFiles: 'Släpp filer',
    handoff: {
      pickPlatform: 'Välj en destination',
      success: platform => `Överlämnad till ${platform}. Återuppta här när som helst.`,
      systemNote: platform => `↻ Överlämnad till ${platform} — återuppta här när som helst.`,
      failed: error => `Överlämning misslyckades: ${error}`,
      timedOut: 'Tidsgränsen överskreds i väntan på gatewayen. Körs `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Något gick fel',
    boundaryTitle: 'Något gick sönder i gränssnittet',
    boundaryDesc: 'Vyn stötte på ett oväntat fel. Dina chattar och inställningar är säkra.',
    reloadWindow: 'Ladda om fönstret',
    openLogs: 'Öppna loggar'
  },
  ui: {
    search: {
      clear: 'Rensa sökning'
    },
    pagination: {
      label: 'paginering',
      previous: 'Föreg.',
      previousAria: 'Gå till föregående sida',
      next: 'Nästa',
      nextAria: 'Gå till nästa sida'
    },
    sidebar: {
      title: 'Sidofält',
      description: 'Visar den mobila sidopanelen.',
      toggle: 'Växla sidopanel'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent är redo.',
          'Vad bygger vi idag?',
          'Börja var som helst.',
          'Din arbetsyta, en prompt bort.',
          'Redo när du är det.'
        ],
        bodies: [
          'Ställ en fråga, klistra in ett fel eller peka mig mot ett arkiv. Jag kan läsa kod, köra verktyg och hjälpa dig att leverera.',
          'Beskriv uppgiften med egna ord. Jag väljer rätt verktyg, förklarar min plan och stämmer av före riskfyllda steg.',
          'Släpp en filsökväg, en traceback eller en grov idé. Jag undersöker, föreslår nästa steg och ser till att allt är reversibelt.',
          'Sök i arkivet, redigera filer, kör tester, öppna PR:s. Berätta målet så hanterar jag de mekaniska delarna.',
          'Skriv en uppgift, fråga eller ett kodfragment. Jag kommer ihåg sessionen, anger mina källor och stannar för att fråga när jag är osäker.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ vad hackar vi på?',
          '*sträcker på sig* redo att koda, nya',
          'mrrp! ny session öppnad',
          'svansen upp, klorna infällda',
          'nyaaa~ OpenAmer rapporterar'
        ],
        bodies: [
          'klistra in en fil, tassas på en bugg eller kasta ett arkiv till mig. jag hoppar på misslyckade tester och lämnar rena diffar, nyan~',
          'beskriv uppgiften. jag patchar, testar och spinner över din PR. försiktig - jag nappar på oanvända importer!',
          'ge mig ett mål så jagar jag det genom kodbasen. läser, redigerar, kör - allt med en ryckig svans.',
          'klistra in ett fel eller en plan. jag debuggar som jag jagar: tyst, grundligt, med någonstunds zoomies.',
          'säg till så läser jag dina filer, kör dina tester och rullar ihop mig i din branch med en snygg commit.'
        ]
      },
      concise: {
        headlines: ['Redo.', 'Väntar på input', 'Kör.', 'Står redo', 'Din tur'],
        bodies: [
          'Beskriv uppgiften. Jag fixar det.',
          'Klistra in kod, fel eller ett mål. Korta svar, snabba redigeringar.',
          'Fråga. Jag läser filer, kör tester, levererar patchar. Inget onödigt prat.',
          'En rad räcker. Jag expanderar bara när det spelar roll.',
          'Kommando, fråga eller filsökväg. Jag hanterar resten.'
        ]
      },
      creative: {
        headlines: [
          'Ett tomt arkiv, en väntande markör',
          'Frisk canvas, varm kompilator',
          'Låt oss skapa något',
          'Ny fil, nya möjligheter',
          'Musan är inpatchad'
        ],
        bodies: [
          'Vad ska vi bygga? Klistra in en idé, en halvtrasig funktion eller en dröm. Jag skissar fram formen.',
          'Ge mig en gnista - en funktion, en refaktorering, en vild prototyp - så förvandlar jag det till kod du kan köra.',
          'Beskriv det som inte finns än. Jag sammanställer tester, filer och API:er till ett fungerande utkast.',
          'Ta med en avsikt, inte en specifikation. Vi kan prototypa snabbt, förfina senare och skriva om världen i marginalen.',
          'Berätta vad du jagar. Jag remixar exempel, anpassar fragment och lämnar en snygg commit efter mig.'
        ]
      },
      helpful: {
        headlines: [
          'Redo när du är det',
          'Hur kan jag hjälpa dig idag?',
          'Låt oss komma igång',
          'Berätta vad du behöver',
          'Hej, OpenAmer här'
        ],
        bodies: [
          'Be mig öppna ett repo, köra tester, fixa en bugg eller utkastet till en PR. Jag guidar dig genom stegen.',
          'Peka ut en fil, klistra in ett fel eller beskriv vad du bygger. Jag tar vid därifrån.',
          'Prova: granska min diff, kör testsviten eller förklara den här funktionen. Fråga vad som helst om din kod.',
          'Jag kan redigera filer, köra kommandon, söka på webben och guida dig genom kluriga buggar. Beskriv bara uppgiften.',
          'Dela en sökväg till ett repo eller en fråga för att börja. Jag håller svaren tydliga och länkar tillbaka till filerna jag rör.'
        ]
      },
      hype: {
        headlines: [
          'NU KÖR VI! REDO ATT SHIPPA!',
          'OPENAMER ONLINE. NU KÖR VI.',
          'Ny session, oändliga W:s',
          'Helt fokuserad',
          'Redo. Så redo. För redo.'
        ],
        bodies: [
          'Klistra in den där buggen, det där repot, den där vilda funktionsidén - JAG ÄR LÅST. Rena diffar. Gröna tester. JUST NU.',
          'Släng hit din uppgift och se mig jobba. Filer lästa, tester körda, PR:s öppnade - vi förlorar INTE idag, vännen.',
          'Ta fram den värsta buggen du har. Jag läser, patchar, testar och committar som om mitt liv hängde på det. NU KÖR VI.',
          'Beskriv uppgiften. Jag plöjer igenom filerna, krossar misslyckade tester och lämnar en commit som SLÅR hårt. Kom igen, kom igen.',
          'Litet stavfel eller stor refaktorering - spelar ingen roll. Jag shippar ren kod idag. Namnge uppgiften och låt oss JOBBA.'
        ]
      },
      kawaii: {
        headlines: [
          'hejjj! redo att hjälpa till! (^_^)',
          'openamer-chan är här! <3',
          'låt oss koda tillsammans!! :3',
          'väntar på ditt önskemål~',
          'redo och glad! (>.<)'
        ],
        bodies: [
          'klistra in en bugg eller en filsökväg så fixar jag det superförsiktigt. tester, diffar, PR:s - allt med extra omsorg! *glitter*',
          'berätta vad du gör! jag älskar refaktoreringar, små hjälpare och stora läskiga repon (>w<)',
          'släng in ett fel, ett mål eller en hel mapp. jag städar upp det med massor av kärlek och ett rent commit-meddelande!',
          'en uppgift i taget, gjort snyggt! jag kan köra tester, patcha filer och få ditt repo att kännas mysigt igen <3',
          'säg hej eller klistra in en stack trace! ingen uppgift är för liten, inget repo för trassligt. vi reda ut det tillsammans!'
        ]
      },
      noir: {
        headlines: [
          'Ännu ett repo, ännu en regnig natt',
          'Markören blinkar. Det gör jag också.',
          'OpenAmer. Kodutredare.',
          'Tyst natt, öppen prompt',
          'Inget fall är för litet'
        ],
        bodies: [
          'Berätta vad som är trasigt. Jag läser filerna, letar fingeravtryck och lämnar en diff på skrivbordet till morgonen.',
          'Du har en bugg. Jag har tålamod och en terminal. Namnge fallet så jobbar jag med det tills det erkänner.',
          'Klistra in stack tracen, den misstänkta filen, alibit. Jag läser mellan raderna och återkommer med sanningen.',
          'Varje bugg lämnar ett spår. Ge mig repot och en ledtråd - jag följer den, patchar den och stänger ärendet.',
          'Ett stavfel, en segfault, en hel rutten arkitektur - ge mig nycklarna. Jag kommer tillbaka med rena tester.'
        ]
      },
      philosopher: {
        headlines: [
          'Att koda är att fråga. Fråga.',
          'En blinkande markör, ett öppet sinne',
          'Börja med en enda fråga',
          'Betrakta koden, tala sedan',
          'Ett ogranskat repo är inte värt att köra'
        ],
        bodies: [
          'Vilket problem står du inför? Beskriv det, så ska vi undersöka dess form, dess orsak och dess lösning.',
          'Varje bugg är en fråga i förklädnad. Dela din; jag läser, resonerar och återkommer med ett svar - och en patch.',
          'Vad önskar du bygga, eller förstå? Jag resonerar utifrån grundprinciper, redigerar och verifierar med tester.',
          'Beskriv det mål du söker. Jag jagar det genom filer, tester och dokumentation, och rapporterar vad jag fann på vägen.',
          'Dela en sökväg, ett pussel eller en princip. Jag spårar logiken, föreslår en ändring och motiverar varje redigering.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Redo att segla i repot',
          'OpenAmer vid rodret, arrr',
          'Vad är uppgiften, kapten?',
          'Ankarna upp, tangentbordet redo',
          'Yo ho! Väntar på order'
        ],
        bodies: [
          'Namnge ditt byte - en bugg, en funktion, ett förbannat test - så jagar jag rätt på det, kamrat. Diffar som plundring.',
          'Peka mig mot sjökorten (koden) så patchar jag skrovet, avfyrar kanonerna (testerna) och hissar en ren PR.',
          'Klistra in ett fel eller en plan, din skörbjugg. Jag navigerar stack tracen och kommer tillbaka med skatten: gröna tester.',
          'Berätta var X markerar platsen. Jag läser, redigerar och committar med disciplinen hos ett riktigt besättning, arrr.',
          'Kasta hit en bugg, en sökväg till ett repo eller en vild idé. Jag plundrar dokumentationen och återvänder med fungerande kod.'
        ]
      },
      shakespeare: {
        headlines: [
          'Säg mig, vilken uppgift bringar du?',
          'Hör! OpenAmer står redo',
          'Vad är nytt i ditt repo?',
          'Scenen är satt, markören blinkar',
          'Tala, så handlar jag'
        ],
        bodies: [
          'Säg din bugg, din fil, ditt trötta test, så lagar jag det med lärd hand och ärlig diff.',
          'Nämn koden som plågar dig. Jag ska läsa, revidera och ge en patch så fin och ren.',
          'Visa din stack trace eller din dröm. Jag går genom filer, kör tester och rapporterar på enklaste vers.',
          'Beskriv ditt mål, god herre eller fru. Dina grenar ska beskäras, dina buggar förvisas från riket.',
          'En rad avsikt räcker. Jag läser, redigerar, committar – och lämnar din historik ofläckad.'
        ]
      },
      surfer: {
        headlines: [
          'Tjena, vad är uppgiften?',
          'Vågorna ser rena ut, redo att koda',
          'Hänger tio vid prompten',
          'Klar för att hjälpa till, brush',
          'Tiden är inne, markören blinkar'
        ],
        bodies: [
          'Släng in en fil, en bugg, en stökig stack trace - jag löser det. Rena diffar, gröna tester, inga krascher.',
          'Klistra in din repopath eller buggen som stör dig. Vi paddlar in, fixar det, paddlar ut. Enkelt.',
          'Säg vad vibben är: feature, refactor, hotfix. Jag kör testerna, skickar patchen och håller det lugnt, brah.',
          'Stor bugg? Litet stavfel? Hela omskrivningen? Peka bara. Jag sköter koden; du chillar med de feta commitarna.',
          'Namnge uppgiften så kör vi. Jag läser, redigerar, testar och lämnar en commit smidigare än en dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Lektionen har börjat',
          'Vad ska vi lära oss idag?',
          'Redo att guida dig igenom det',
          'Ge mig en fråga',
          'Låt oss börja med grunderna'
        ],
        bodies: [
          'Fråga om vilken fil, koncept eller fel som helst. Jag förklarar varför, inte bara fixen, och visar ett konkret exempel.',
          'Klistra in kod för granskning, en bugg att debugga eller ett koncept att reda ut. Jag guidar dig steg för steg.',
          'Dela problemet. Jag bryter ner det i delar, förklarar varje del och gör dig kapabel att lösa nästa själv.',
          'Vi läser koden tillsammans, hittar grundorsaken och bygger en mental modell som du kan återanvända nästa gång.',
          'Namnge ämnet eller klistra in utdraget. Förvänta dig förklaringar, diagram i text och övningsuppgifter.'
        ]
      },
      technical: {
        headlines: [
          'Shell monterat. Väntar på input.',
          'Agent-loop inaktiv',
          'Redo för utskick',
          'Stdin öppen',
          'Verktyg initierade'
        ],
        bodies: [
          'Ange repopath, misslyckat test eller stack trace. Verktyg: fs, git, exec, search, patch, http.',
          'Skicka en prompt för att trigga verktygsanrop. Stöder redigering av flera filer, testkörningar, git-ops och webbhämtningar.',
          'Ange uppgift. Jag kommer planera, anropa verktyg, verifiera utdata. Loggar strömmas inline; diffar returneras före applicering.',
          'Accepterar naturligt språk eller strukturerade kommandon. Typiskt flöde: läs -> planera -> patcha -> testa -> rapportera.',
          'filesystem, terminal, git, browser, search. Beskriv ändringen; jag returnerar diffar och testutdata.'
        ]
      },
      uwu: {
        headlines: [
          'uwu redo att hjälpa!',
          'openamer-san lyssnar',
          '*små tangentbordsljud*',
          'låt oss fixa saker tillsammans!',
          'väntar på din kommando!'
        ],
        bodies: [
          'klistra in en buggig fil eller ett mål~ jag ska läsa, patcha och testa, allt med små tassavtryck på diffen owo',
          'berätta uppgiften, oavsett hur liten~ jag lovar rena commits och gentla refactors, nyuu~',
          'släng ditt felmeddelande här! jag ska hitta boven, fixa det och lämna en glad testsvit efter mig owo',
          'ge mig en repopath eller en buggo så fixar jag det uwu. sträng mot dålig kod, snäll mot dig~',
          'jag kan köra tester, redigera filer och öppna snälla-titta PRs. säg bara ordet, vännen uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Vad flyttar vi på idag?',
        'Vad tänker du på?',
        'Vad ska OpenAmer titta på?',
        'Var ska vi börja?',
        'Vad behöver uppmärksamhet?'
      ],
      bodies: [
        'Skicka en bugg, branch, plan eller en grov idé. Jag inspekterar repon och gör om det till nästa konkreta steg.',
        'Ta med koden, frågan eller den del där du kört fast. Jag läser av läget innan jag gör ändringar.',
        'Skicka uppgiften, den felande sökvägen eller en halvfärdig plan. Jag hjälper till att omvandla det till handling.',
        'Ta med problemet, målet eller filen. Jag inspekterar först och håller nästa steg konkret.',
        'Skicka den kontext du har. Jag hjälper till att sortera det i en plan eller en fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-läge är på. Vad ska vi arbeta med?',
        'Vad behöver ${label} OpenAmer se?',
        'Läget ${label} är redo.',
        'Vad ska ${label} OpenAmer ta sig an?',
        'Var ska vi börja?'
      ],
      bodies: [
        'Skicka uppgiften, filen eller den grova idén. Jag använder din konfigurerade röst och håller arbetet förankrat i detta repo.',
        'Ta med kontexten eller den del där du kört fast. Jag anpassar mig efter din konfigurerade personlighet.',
        'Skicka problemet, filen eller idén. Jag följer den personlighet du har konfigurerat.',
        'Släng in uppgiften här. Jag håller arbetet förankrat i repon.',
        'Ge mig kontexten så svarar jag i ${label}-läge.'
      ]
    }
  },
  menu: {
    file: 'Arkiv',
    view: 'Visa',
    agent: 'Agent',
    help: 'Hjälp',
    newSession: 'Ny session',
    settings: 'Inställningar',
    sidebar: 'Sidopanel',
    fileBrowser: 'Filbläddrare',
    layoutEditor: 'Layoutredigerare',
    skills: 'Färdigheter',
    cron: 'Schemalagda jobb',
    profiles: 'Profiler',
    agents: 'Agenter',
    artifacts: 'Artefakter',
    keybinds: 'Kortkommandon',
    about: 'Om OpenAmer',
    search: 'Sök',
    language: 'Språk',
    theme: 'Tema',
    themeLight: 'Ljus',
    themeDark: 'Mörk',
    themeSystem: 'System'
  }
})
