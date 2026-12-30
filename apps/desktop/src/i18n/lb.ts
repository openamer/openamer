import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// lb — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lb = defineLocale({
  common: {
    apply: 'Anwenden',
    back: 'Zréck',
    save: 'Späicheren',
    saving: 'Späichere…',
    cancel: 'Ofbriechen',
    change: 'änneren',
    choose: 'Wielen',
    clear: 'Fläch',
    close: 'Schliessen',
    collapse: 'Zesummefänken',
    confirm: 'Bestätegen',
    connect: 'Verbinden',
    connecting: 'Verbindend',
    continue: 'Weiderfäerden',
    copied: 'kopiert',
    copy: 'Kopieren',
    copyFailed: 'Kopie verpasst',
    delete: 'Radéieren',
    docs: 'Dokumenter',
    done: 'Fäerdeg',
    error: 'Fehler',
    expand: 'Aushänken',
    failed: 'verpasst',
    formatJson: 'JSON formatéieren',
    free: 'Fräi',
    loading: 'Lueden…',
    notSet: 'net ugeschloss',
    refresh: 'Aktualiséieren',
    remove: 'Ofhale',
    replace: 'Ersetze',
    retry: 'Probéieren',
    run: 'Ufänken',
    send: 'Schécken',
    set: 'Uelegë',
    skip: 'Virschléngen',
    update: 'Aktualiséieren',
    tryHint: term => `Probéiert "${term}"`,
    on: 'Ugefaang',
    off: 'Of'
  },
  fileMenu: {
    revealFinder: 'Finder weisen',
    revealExplorer: 'Dateiverwalter weisen',
    revealFileManager: 'Folder opmaachen',
    revealInSidebar: 'Dateibaum weisen',
    copyPath: 'Pfad kopéieren',
    copyRelativePath: 'Relativ Pfad kopéieren',
    rename: 'Umbenennen…',
    delete: 'Läschen',
    renameTitle: 'Umbenennen',
    renameLabel: 'Nei Numm',
    deleteTitle: name => `${name} läschen?`,
    deleteBody: 'Et gëtt an den Mësch verschéckt — Dir kënnt et dorvun erëm halen.',
    pathCopied: 'Pfad kopéiert'
  },
  boot: {
    ready: 'OpenAmer Desktop ass bereet',
    desktopBootFailedWithMessage: message => `Desktop-Bootnee: ${message}`,
    steps: {
      connectingGateway: 'Verbannen mat dem Live Desktop Gateway',
      loadingSettings: 'OpenAmer Astellungen lueden',
      loadingSessions: 'Rezent Sessions lueden',
      startingDesktopConnection: 'Desktop-Verbindung ufänken',
      startingOpenAmerDesktop: 'OpenAmer Desktop ufänken…'
    },
    errors: {
      backgroundExited: 'OpenAmer Hannergrond-Prozess huet ausginn.',
      backgroundExitedDuringStartup: 'OpenAmer Hannergrond-Prozess huet während dem Ufank ausginn.',
      backendStopped: 'Backend gestoppt',
      desktopBootFailed: 'Desktop Boot gescheitert',
      gatewayConnectionLost: 'Verbindung zum Gateway verluer',
      gatewaySignInRequired: 'Gateway-Login erfuerder',
      ipcBridgeUnavailable: 'Desktop-IPC-Brücke net verfügbar.'
    },
    failure: {
      title: 'OpenAmer konnt net starten',
      description:
        'Den Hintergrund-Gateway huet net opgestallt. Probéiert een vun den Rekuperatiounsschritten ënnendrënner. Et läscht hei net Ären Gespréicher oder Astellungen aus.',
      remoteTitle: 'Remote-Gateway-Login erfuerder',
      remoteDescription:
        'Äre Remote-Gateway-Sessioun huet verluer. Loggt Iech nach eng Kéier an, fir zréckzefänken. Et läscht hei net Ären Gespréicher oder Astellungen aus.',
      retry: 'Erneit probéieren',
      repairInstall: 'Installatioun reparéieren',
      useLocalGateway: 'Lokalen Gateway benotzen',
      gatewaySettings: 'Gateway-Einstellungen',
      back: 'Zréck',
      openLogs: 'Loggen opmaachen',
      repairHint:
        'Reparatur start de Installatioun nach eng Kéier a kann e puer Minutten op engem neie Maschinn brauchen.',
      remoteSignInHint: signInLabel =>
        `Mellt sech aus der gespäierte Remote-Browser-Sessioun of, dann opent et ${signInLabel}. Benotzt den lokale Gateway fir op den integréierte Backend ze wächselen.`,
      signOutAndSignIn: 'Ausloggen & anloggen',
      remoteFailureHint:
        "Präift d'Gateway-URL a loggt Iech ënner Gateway-Einstellungen an, oder wechselt op de lokalen Gateway.",
      hideRecentLogs: 'Rezent Loggen verstoppen',
      showRecentLogs: 'Rezent Loggen weisen',
      signedInTitle: 'Angelogt',
      signedInMessage: 'Wiederverbannen mat dem Remote-Gateway…',
      signInIncompleteTitle: 'Aloggen onvollstänneg',
      signInIncompleteMessage: "D'Login-Fenster gouf zougemaach ier d'Authentifikatioun fäerdeg war.",
      signInFailed: 'Aloggen fehlgeschloen',
      signInToRemoteGateway: 'Op de Remote-Gateway aloggen',
      signInWithProvider: provider => `Aumelden mat ${provider}`,
      identityProvider: 'Ären Identitéitsprovider'
    }
  },
  notifications: {
    region: 'Notifikatiounen',
    hide: 'Verstoppen',
    show: 'Weisen',
    more: count => `${count} weider ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'All läschen',
    dismiss: 'Notifikatioun ewechhuelen',
    details: 'Detailer',
    copyDetail: 'Detail kopéieren',
    copyDetailFailed: "Konnt d'Notifikatiounsdetail net kopéieren",
    backendOutOfDateTitle: 'Backend net aktuell',
    backendOutOfDateMessage:
      'Ären OpenAmer-Backend ass méi al wéi dëst Desktop-Build a funktionnéiert vläicht net korrekt. Aktualiséiert fir se unzepassen.',
    installMethodUnsupportedTitle: 'Net ënnerstëtzten Installatiounsweg',
    updateOpenAmer: 'OpenAmer aktualiséieren',
    updateReadyTitle: 'Update prett',
    updateReadyMessage: count => `${count} nei Ännerung${count === 1 ? '' : 's'} disponibel.`,
    seeWhatsNew: 'Kuckt wat nei ass',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT braucht ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs huet den API Schlëssel refuséiert (401).',
      gatewayAuthFailed: 'Gateway-Authentifikatioun gescheitert — kontrolléiert Ären API_SERVER_KEY.',
      methodNotAllowed:
        'Den Desktop-Backend huet déi Ufuerderung (405 Method Not Allowed) refuséiert. Probéiert OpenAmer Desktop nees ze starten.',
      microphonePermission: 'Mikrofonnpermissioun gouf abgelehnt.',
      openaiRejectedApiKey: 'OpenAI huet den API Schlëssel refuséiert.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI huet den API-Schleessel ofgeleent (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS brauch VOICE_TOOLS_OPENAI_KEY oder OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfiguréiert Sprachanalyse fir Sprachanweis Modus.',
      couldNotStartSession: 'Konnte net Sprachanweis starten.',
      microphoneAccessDenied: 'Mikrofonnzugriff abgelehnt.',
      microphoneConstraintsUnsupported: 'Mikrofonnbeschränkungen ginn net vum Gerät ënnerstëtzt.',
      microphoneFailed: 'Mikrofonn huet gefailt.',
      microphoneInUse: 'Mikrofonn gëtt scho vum aneren Applikatioun benotzt.',
      microphonePermissionDenied: 'Mikrofonnpermissioun gouf abgelehnt.',
      microphoneStartFailed: 'Konnte net Mikrofonopname starten.',
      microphoneUnsupported: 'Dës Laufzeit ënnerstëtzt Mikrofonopname net.',
      noMicrophone: 'Keng Mikrofon fonnt.',
      noSpeechDetected: 'Keng Sprachanalyse fonnt.',
      playbackFailed: 'Sprachanweis Wiedergabe gefailt.',
      recordingFailed: 'Sprachanweis Opname gefailt.',
      transcriptionFailed: 'Sprachanweis Transkriptioun gefailt.',
      transcriptionUnavailable: 'Sprachtranskriptioun ass nach net verfügbar.',
      tryRecordingAgain: 'Versich et nach eng Kéier opzunehmen.',
      unavailable: 'Sprach net verfügbar'
    },
    native: {
      approvalTitle: 'Genehmigung néideg',
      approveAction: 'Genehmigen',
      rejectAction: 'Verwerfen',
      inputTitle: 'Eingabe néideg',
      inputBody: 'OpenAmer wart op Äre Äntwert.',
      turnDoneTitle: 'OpenAmer fäerdeg',
      turnDoneBody: "D'Äntwert ass bereet.",
      turnErrorTitle: 'Ronn gescheitert',
      backgroundDoneTitle: 'Hannergrond-Task fäerdeg',
      backgroundFailedTitle: 'Hannergrond-Task gescheitert',
      creditsTitle: 'Krediter'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software-Rendering aktiv — Remote-Display detektéiert (${reason}). GPU-Acceleratioun ass deaktivéiert fir Flackeren ze vermeiden.`
  },
  billingBlock: {
    titleOpenamer: 'Keng OpenAmer-Credits méi',
    titleProvider: provider => `Krediter opgebraucht — ${provider}`,
    fallbackMessage: 'Ären Kont huet keng Credits méi. Füügt Credits derbäi fir weider ze goen.',
    openBilling: 'Rechnungs opnen',
    addCredits: 'Credits bäifügen',
    dismiss: 'Verwerfen'
  },
  titlebar: {
    hideSidebar: 'Sidebar verstoppen',
    showSidebar: 'Säitleiste weisen',
    search: 'Sichen',
    searchTitle: 'Sessiounen, Vueën an Aktiounen sichen',
    swapSidebarSides: 'Säitleiste Säiten tauschen',
    swapSidebarSidesTitle: 'Sessiounen an Datebrowser Säiten tauschen',
    hideRightSidebar: 'Riets Säitleiste verstoppen',
    showRightSidebar: 'Riets Säitleiste weisen',
    muteHaptics: 'Haptik ausmaachen',
    unmuteHaptics: 'Haptik unmaachen',
    openSettings: 'Astellungen opmaachen',
    openStarmap: 'Erënnerungsgraph opmaachen',
    openKeybinds: 'Tastaturkuerzelen',
    layoutEditor: 'Layouteditor',
    layoutEditorTitle: "Layouteditor — ⌘-klicken setzt d'Layout zeréck",
    minimize: 'Miniméieren',
    maximize: 'Maximéieren',
    closeWindow: 'Schléissen'
  },
  keybinds: {
    title: 'Tastaturkuerzelen',
    subtitle: open => `Klickt op e Shortcut fir hien nei ze bannen · ${open} opent dëst Panel nei.`,
    search: 'Sichen Kuerzelen...',
    rebind: 'Nei zouweisen',
    reset: 'Zerécksetzen op Standard',
    resetAll: 'Alles zrécksetzen',
    pressKey: 'Dréit e Tastaturkiercher…',
    set: 'setzen',
    conflictWith: label => `Ouch gebonnen un "${label}"`,
    categories: {
      composer: 'Schreiffeld',
      profiles: 'Profilen',
      session: 'Sitzung',
      navigation: 'Navigatioun',
      view: 'Ansicht'
    },
    actions: {
      'keybinds.openPanel': 'Tastatur-Schnëtt opgemaach',
      'nav.commandPalette': 'Command-Palette opgemaach',
      'nav.commandCenter': 'Command-Zenter opgemaach',
      'nav.settings': 'Einstellungen opgemaach',
      'nav.profiles': 'Profilen opgemaach',
      'nav.skills': 'Fäegkeete opgemaach',
      'nav.messaging': 'Messaging opgemaach',
      'nav.artifacts': 'Artefakte opgemaach',
      'nav.cron': 'Geplante Aarbechten opgemaach',
      'nav.agents': 'Agents opgemaach',
      'session.new': 'Nei Sitzung',
      'session.newTab': 'Nei Sitzungstab',
      'session.newWindow': 'Nei Fënster',
      'session.next': 'Nächste Sitzung',
      'session.prev': 'Virgegangene Sitzung',
      'session.slot.1': 'Wechseln zu letzter Sitzung 1',
      'session.slot.2': 'Wechseln zu letzter Sitzung 2',
      'session.slot.3': 'Wechseln zu letzter Sitzung 3',
      'session.slot.4': 'Wechseln zu letzter Sitzung 4',
      'session.slot.5': 'Wechseln zu letzter Sitzung 5',
      'session.slot.6': 'Wechseln zu letzter Sitzung 6',
      'session.slot.7': 'Wechseln zu letzter Sitzung 7',
      'session.slot.8': 'Wechseln zu letzter Sitzung 8',
      'session.slot.9': 'Wechseln zu letzter Sitzung 9',
      'session.focusSearch': 'Sitzungen sichen',
      'session.togglePin': 'Fixéieren / Fixéierung opheien',
      'workspace.newWorktree': 'Nei Worktree',
      'composer.focus': 'Fokusséiere Composer',
      'composer.modelPicker': 'Modellauswahl opgemaach',
      'composer.voice': 'Start / Stopp vu Stimmtalk',
      'view.toggleSidebar': 'Sitzungs-Sidebar toggelen',
      'view.toggleRightSidebar': 'Dateibrowser toggelen',
      'view.toggleReview': 'Überpréifungspane toggelen',
      'view.showFiles': 'Dateibrowser weisen',
      'view.showTerminal': 'Terminal an/aus',
      'view.newTerminal': 'Nei Terminal',
      'view.nextTerminal': 'Nächst Terminal',
      'view.prevTerminal': 'Vorig Terminal',
      'view.closeTerminal': 'Terminal ferméieren',
      'view.terminalSelection': 'Terminalauswahl an den Composer schécken',
      'view.closeTab': 'Tab ferméieren',
      'view.reopenTab': 'Ferméierten Tab erëm opmaachen',
      'view.flipPanes': 'Sidebar Säiten tauschen',
      'appearance.toggleMode': 'Léicht / Donker an/aus',
      'profile.default': 'Zum Standardprofil wechsle',
      'profile.switch.1': 'Profil 1 wechsle',
      'profile.switch.2': 'Profil 2 wechsle',
      'profile.switch.3': 'Profil 3 wechsle',
      'profile.switch.4': 'Profil 4 wechsle',
      'profile.switch.5': 'Profil 5 wechsle',
      'profile.switch.6': 'Profil 6 wechsle',
      'profile.switch.7': 'Profil 7 wechsle',
      'profile.switch.8': 'Profil 8 wechsle',
      'profile.switch.9': 'Profil 9 wechsle',
      'profile.switch.10': 'Wechseln op Profil 10',
      'profile.switch.11': 'Wechseln op Profil 11',
      'profile.switch.12': 'Wechseln op Profil 12',
      'profile.switch.13': 'Wechseln op Profil 13',
      'profile.switch.14': 'Wechseln op Profil 14',
      'profile.switch.15': 'Wechseln op Profil 15',
      'profile.switch.16': 'Wechseln op Profil 16',
      'profile.switch.17': 'Wechseln op Profil 17',
      'profile.switch.18': 'Wechseln op Profil 18',
      'profile.next': 'Nächst Profil',
      'profile.prev': 'Vorig Profil',
      'profile.toggleAll': 'Toggle all Profiler Weis',
      'profile.create': 'Profil uleeën',
      'composer.send': 'Message verëffentlechen',
      'composer.newline': 'Neit Zeile schafen',
      'composer.steer': 'Viruwiessen lafende Wuerzel',
      'composer.queue': 'Message an Queue leeën',
      'composer.sendQueued': 'Nächste Queue-Wuerzel verëffentlechen',
      'composer.mention': 'Dateien, Ordneren, URLs verlinken',
      'composer.slash': 'Slash-Kommando-Palette',
      'composer.help': 'Schnell Hëllef',
      'composer.history': 'Popover / Historie zyklusse',
      'composer.cancel': 'Popof sluten · Lauf annuléieren'
    }
  },
  language: {
    label: 'Sprooch',
    description: "Wielt d'Sprooch fir d'Desktop-Interface.",
    saving: 'Sprooch speichere…',
    saveError: 'Sprooch-Update fehlgeschlaangen',
    switchTo: 'Sprooch switchen',
    searchPlaceholder: 'Sprooche sichen…',
    noResults: 'Kein Sprooch fonnt'
  },
  settings: {
    closeSettings: 'Einstellungen sluten',
    exportConfig: 'Konfiguratioun exportéieren',
    importConfig: 'Konfiguratioun importéieren',
    resetToDefaults: 'Zu Defaultn zerécken',
    resetConfirm: 'All Einstellungen op OpenAmer-Defaultn zerécken?',
    exportFailed: 'Export fehlgeschlaangen',
    resetFailed: 'Zerécksetzen fehlgeschlaangen',
    nav: {
      providers: 'Ubidder',
      providerAccounts: 'Konten',
      providerApiKeys: 'API-Schlësseln',
      providerCustomEndpoints: 'Eegendpunkte',
      gateway: 'Passerelle',
      apiKeys: 'Werkzeuge & Schlësseln',
      keybinds: 'Tastaturkurzschléit',
      keysTools: 'Werkzeuge',
      keysSettings: 'Einstellungen',
      mcp: 'MCP',
      archivedChats: 'Archivéiert Chats',
      about: 'Iwwer',
      billing: 'Facturatioun',
      notifications: 'Notifikatiounen',
      plugins: 'Zousazmodule',
      groups: {
        chat: 'Chat & Äntwerten',
        connect: 'Zougang & Schlësselen',
        behavior: 'Verhalen',
        surface: 'Schnittstell',
        system: 'System'
      },
      appearanceViews: {
        display: 'Affichage',
        language: 'Sprooch',
        pet: 'Begleiter',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Haaptmodell',
        fallback: 'Ersatzmodeller',
        auxiliary: 'Hëllefsmodeller',
        subagents: 'Subagenten',
        moa: 'Mëschung vun Agenten'
      }
    },
    plugins: {
      title: 'Desktop-Plugins',
      blurb:
        'UI-Erweiterungen gelueden an dës App — verpackt mat dem Build, oder an den Desktop-Plugins Ordner gemaach (inklusiv déi vu OpenAmer schreiwen). Ausfächert lädt e Plugin direkt af an ass fir nei Luede méiglech.',
      count: n => `${n} installéiert`,
      openFolder: 'Plugin-Ordner opmaachen',
      rescan: 'Neiscannen',
      reveal: 'Am Dateiverwierder opweisen',
      enable: 'Aktivéieren',
      disable: 'Deaktivéieren',
      failed: 'fehlgeschlaangen',
      empty: 'Kee Desktop-Plugin installéiert bis elo.',
      kinds: {
        bundled: 'gebündelt',
        disk: 'op der Plaz',
        runtime: 'Laufzeit'
      },
      manage: 'Agent-Plugins verwalten'
    },
    notifications: {
      title: 'Notifikatiounen',
      intro:
        'Eegene Desktop-Notifications, getrennt vu ronderëm Toasten. Si sinn lokal — jidderengems huet seng eege Astellungen.',
      enableAll: 'Notifications aktivéieren',
      enableAllDesc: 'Häerzschalter. Ofhale wäert dës Notifikatiounen ënnerhalen.',
      focusedHint: 'Abegraaf-Alerts gi nëmmen während OpenAmer am Background fir si sinn.',
      kinds: {
        approval: {
          label: 'Approval erfuerderlech',
          description: 'E Commandant wart op Är Approbatioun oder Nein.'
        },
        input: {
          label: 'Ingang erfuerderlech',
          description: 'OpenAmer fragt eng Fro oder brauch eng Passwuert oder Geheimnis.'
        },
        turnDone: {
          label: 'Äntwert prett',
          description: 'Ergang ofschléit während OpenAmer am Background war.'
        },
        turnError: {
          label: 'Ergang fehlgeschlaangen',
          description: 'Ergang ofschléit mat engem Fehler.'
        },
        backgroundDone: {
          label: 'Aufgab am Background ofgeschloss',
          description: 'E Backgrounded Terminal-Command ofgeschloss.'
        },
        credits: {
          label: 'Kredittipps',
          description: 'Kredittëtzegkeet ass gepresst oder restauréiert.'
        }
      },
      test: 'Testnotifikatioun schécken',
      testTitle: 'OpenAmer',
      testBody: 'Notifikatiounen funktionnéieren.',
      testSent:
        'Test geschéckt. Wann keng Uebst kënnt, kontrolléiert är OS-Notifikatiounsberechtnungen an Focus/Virbereedung fir Schlof.',
      testUnsupported: 'Dës System stëmmt net fir natiiv Notifikatiounen.',
      completionSoundTitle: 'Ofmierkungs-Ton',
      completionSoundDesc: 'Spillt wann eng Agent-Aktioun ofschléit. Wielt eng Präsentatioun an kuckt se hei vir.',
      completionSoundPreview: 'Virkucken'
    },
    sections: {
      model: 'Modell',
      chat: 'Gespréich',
      appearance: 'Optioun',
      workspace: 'Arbeitsplaz',
      safety: 'Sécherheet',
      memory: 'Gedächtnis & Kontext',
      voice: 'Stëmm',
      advanced: 'Erweidert'
    },
    searchPlaceholder: {
      about: 'Iwwer OpenAmer Desktop',
      config: 'Sich-Einstellungen...',
      gateway: 'Gateway-Verbindung...',
      keys: 'Sich API-Schlëssel...',
      mcp: 'Sich archivéiert Sessions...',
      sessions: 'Liicht'
    },
    modeOptions: {
      light: {
        label: 'Hell Desktop-Flächen',
        description: 'Däischter'
      },
      dark: {
        label: 'Schëlchent-Glan Arbeitsplaz',
        description: 'System'
      },
      system: {
        label: 'Anpassen un OS-Aussecht',
        description: 'Optioun'
      }
    },
    appearance: {
      title:
        "Dës sinn nëmmen Desktop-ënnerhalungseinstellungen. Den Modus steiert Schëltheit; den Thema steiert d'Akzentpalette a Chat-Flächenstil.",
      intro: 'Faarf-Modus',
      colorMode: 'Wielt en fixen Modus oder lass OpenAmer op är Systeminstellungen uginn.',
      colorModeDesc: 'Werkzeuggrennweisung',
      toolViewTitle: 'Produkt verdeckt råg Werkzeugdaten; Technesch weist vollen Input/Output.',
      toolViewDesc: 'UI Skala',
      uiScaleTitle: 'Fënstertransluzioun',
      uiScaleDesc: (percent: number) =>
        `Skaléiert Text a Kontrollen an der ganzer App. Cmd/Ctrl mat +, - a 0 funktionnéiert och. Aktuell: ${percent}%.`,
      translucencyTitle: "Kuckt är Desktop duerch d'ganz Fënster. nëmmen macOS an Windows.",
      translucencyDesc: 'Chat-Hintergrund',
      backdropTitle: 'Chat-Hannergrond',
      backdropDesc: 'Schwaach Statuenbild hannert dem Gespréich.',
      embedsTitle: 'Inline-Abannungen',
      embedsDesc:
        'Räich Virschauen luede vun Drëttanbieter-Siten (YouTube, X, ...). Fro weist e Platzhalter bis Dir erlaabt; Ëmmer lued se automatesch; Aus hält einfach Linken.',
      embedsAsk: 'Fro',
      embedsAlways: 'Ëmmer',
      embedsOff: 'Aus',
      embedsReset: (count: number) => `${count} erlaabt ${count === 1 ? 'service' : 'services'} zerécksetzen`,
      product: 'Produkt',
      productDesc: 'Mënschfrëndlech Toolaktivitéit mat kuerze Resuméien.',
      technical: 'Technesch',
      technicalDesc: 'Roh Tool-Argumenter/Resultater an niddereg-Niveau Detailer enthalen.',
      themeTitle: 'Thema',
      themeDesc: 'Nëmmen Desktop-Paletten. De gewielte Modus gëtt uewen applizéiert.',
      themeProfileNote: profile => `Gespäiert fir den ${profile} Profil — all Profil behält säin eegene Theme.`,
      installTitle: 'Installéiere vu VS Code',
      installDesc:
        'Paste eng Marketplace-Erweiterungs-ID (z.B. dracula-theme.theme-dracula) fir seng Faarf-Thema an eng Desktop-Palette ëmzewandelen.',
      installPlaceholder: 'editeur.erweiderung',
      installButton: 'Installéieren',
      installing: 'Installéiert...',
      installError: 'Konnt dëst Thema net installéieren.',
      installed: name => `„${name}“ installéiert.`,
      removeTheme: 'Thema ewechhuelen',
      importedBadge: 'Importéiert',
      pet: {
        title: 'Déier',
        intro:
          'Adoptéier eng animéiert Petdex-Mascot déi iwwer der App schwiebt a reagéiert op wat OpenAmer mécht - leeft wärend Tools ausféieren, feiert Erfolleg, grämt bei Feeler.',
        restartHint:
          "Déiere brauchen e schnelle Restart - d'lafend App huet ugefaang ier dës Fonktioun bäigesat gouf. Quitt a maach OpenAmer nei op, dann komm zréck hei.",
        on: 'Un',
        off: 'Aus',
        scaleTitle: 'Gréisst',
        scaleDesc: 'Gréisst vun der schwiebender Mascot änneren. Gëtt iwwerall direkt applizéiert.',
        roamTitle: 'Wanderen',
        roamDesc: 'Looss de Pet am Fënster rëmwandere wann idle.',
        chooseTitle: 'Wiel e Pet aus',
        chooseDesc: 'Auswielen installéiert et (wann néideg) a mécht et aktiv.',
        searchPlaceholder: 'Pets sichen...',
        unreachable: "Konnt d'Petdex-Galerie net erreechen. Kontrolléier deng Verbindung an öffnen dës Säit nei.",
        noMatch: query => `Keen Haustier passt op "${query}".`,
        installedTag: 'installéiert',
        generatedTag: 'Generéiert',
        countCapped: (cap, total) => `uert ${cap} vun ${total} un — tippt fir d'Sich ze verënneren.`,
        count: n => `${n} Hausdéier${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} deinstalléieren`,
        delete: name => `Lëscht ${name}`,
        deleteTitle: name => `Lëscht ${name}?`,
        deleteBody: 'Dëst läscht de Pet permanent — hie kann net nei installéiert ginn.',
        deleteConfirm: 'Läschen',
        rename: name => `${name} Ëmbenennen`,
        renameTitle: 'Pet ëmbenennen',
        renamePlaceholder: 'Nenn däin Pet',
        renameSave: 'Späicheren',
        exportPet: name => `${name} exportéieren`,
        adoptFailed: slug => `Konn ${slug} net adoptéieren`,
        uninstallFailed: slug => `Konn ${slug} net uninstalléieren`,
        renameFailed: slug => `Konn ${slug} net ëmbenennen`,
        exportFailed: slug => `Konn ${slug} net exportéieren`,
        noneAvailable: 'Keng Pets verfügbar fir elo unzeschalten.',
        turnOnFailed: 'Konnt de Pet net aschalten.',
        turnOffFailed: 'Konnt de Pet net ausschalten.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongréng op Schwaarz — Matrix-Terminal',
        ember: 'Warm Krimson a Bronze — Schmed vibe',
        midnight: 'Déif Blou-Violett mat kühle Akzenter',
        mono: 'Rein Graustufen — minimal a fokussiert',
        openamer: 'Glas-Neutraltöne mat OpenAmer-blaue Akzente',
        'openamer-2026': 'Neutral grai, Aktioune nächst Schwarz, Pill-Composer — de Standard vun 2026',
        slate: 'Kühle Schieferblau — fokussiert Entwiklertheme',
        'openamer-2027': 'Pabeier-Leinwand a Schichten, obsidianschwaarz, en bloen Signal — den 2027-Standard'
      },
      themeSearchPlaceholder: 'Sichert Är Themen oder de VS Code Marketplace…',
      themeMarketplaceTag: 'Aus dem VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer fir de Computer',
      version: value => `Versioun ${value}`,
      versionUnavailable: 'Versioun net disponibel',
      updates: 'Aktualiséierungen',
      checkNow: 'Elo kontrolléieren',
      checking: 'Kontrolléieren...',
      seeWhatsNew: 'Kuck wat nei ass',
      updateNow: 'Elo aktualiséieren',
      releaseNotes: 'Versiounsnotizen',
      onLatest: 'Dir hutt déi neist Versioun.',
      installing: 'Eng Aktualiséierung gëtt gerade installéiert.',
      cantUpdate: 'Dës Versioun kann sech net vun der App aus aktualiséieren.',
      cantReach: 'Mir konnten de Update-Server net erreechen.',
      tapCheck: 'Tipp op "Elo kontrolléieren" fir no Aktualiséierungen ze sichen.',
      updateReady: count => `En neien Update ass prett (${count} Ännerung${count === 1 ? '' : 's'} abegraff).`,
      lastChecked: age => `Liezte Kéier gepréift ${age}`,
      justNowSuffix: '· just elo',
      automaticUpdates: 'Automatesch Aktualiséierungen',
      automaticUpdatesDesc:
        'OpenAmer kontrolléiert automatesch am Hannergrond no Aktualiséierungen an deelt Iech mat, wann eng prett ass.',
      branchCommit: (branch, commit) => `Branche ${branch} · Ännerungsstand ${commit}`,
      never: 'ni',
      justNow: 'just elo',
      minAgo: count => `virun ${count} Minutten`,
      hoursAgo: count => `virun ${count} Stonnen`,
      daysAgo: count => `virun ${count} Deeg`
    },
    config: {
      none: 'Näischt',
      noneParen: '(näischt)',
      builtinOnly: 'Nëmmen integréiert',
      notSet: 'Net gesat',
      commaSeparated: 'Komma-getrennte Wäerter',
      loading: 'OpenAmer-Konfiguration gëtt gelueden...',
      emptyTitle: 'Nëscht ze konfiguréieren',
      emptyDesc: 'Dësen Abschnitt huet keng astellbare Astellungen.',
      failedLoad: 'Astellungen konnen net gelueden ginn',
      autosaveFailed: 'Autospäicheren ass feelgeschloen',
      imported: 'Konfiguration importéiert',
      invalidJson: 'Ongülteg Konfigurations-JSON',
      keepAwakeTitle: 'Computer waak halen',
      keepAwakeDesc:
        'Stoppt dësen Computer dovun aus ze schléifen, sou datt laang Runs oder Runs iwwer Nuet weiderlaufen. Den Display kann nach ëmmer dimmen.'
    },
    credentials: {
      pasteKey: 'Schlüssel aflecken',
      pasteLabelKey: label => `Paste ${label} Schleessel`,
      optional: 'Fakultativ',
      enterValueFirst: 'Gitt zuerst een Wäert an.',
      couldNotSave: 'Den Zugang konnt net gespäichert ginn.',
      remove: 'Ewechhuelen',
      getKey: 'Een Schlüssel kréien',
      saving: 'Gëtt gespäichert'
    },
    envActions: {
      actionsFor: label => `Aktiounen fir ${label}`,
      credentialActions: 'Aktiounen fir den Zugang',
      manageInKeys: 'An API Keys verwalten',
      docs: 'Dokumentatioun',
      hideValue: 'Wäert verstoppen',
      revealValue: 'Wäert weisen',
      replace: 'Ersetzen',
      set: 'Setzen',
      clear: 'Läuter'
    },
    gateway: {
      loading: 'Gateway-Astellungen ginn gelueden...',
      unavailableTitle: 'Gateway-Astellungen sinn net verfügbar',
      unavailableDesc: 'Dës Desktop-IPC-Bridge stellt keng Gateway-Astellungen zur Verfügung.',
      title: 'Gateway-Verbindung',
      envOverride: 'env-Override',
      intro:
        'OpenAmer Desktop startet standardméisseg säin eegene lokale Gateway. Brucht een Remote-Gateway, wann Dir wëllt, datt dëse App en OpenAmer-Backend steiert, deen scho op en anerer Maschinn oder hanner engem vertrauenswürdege Proxy leeft. Wielt hei en Profil, fir him säin eegenen Remote-Host ze ginn.',
      appliesTo: 'Gilt fir',
      allProfiles: 'All Profiller',
      defaultConnection: 'Standardverbindung fir all Profiller, déi keen eegenen Override hunn.',
      profileConnection: profile =>
        `Verbindung gëtt nëmmen benotzt wann „${profile}“ den aktive Profil ass. Wielt 'Standard-Gateway benotzen' fir d'Iwwerschreiwung ze removeieren.`,
      envOverrideTitle: 'Ëmgebungsvariablen steieren dës Desktop-Sessioun.',
      envOverrideDesc:
        'Setzt OPENAMER_DESKTOP_REMOTE_URL an OPENAMER_DESKTOP_REMOTE_TOKEN net, fir déi hei gespaichert Astellung ze benotzen.',
      modeTitle: 'Verbindungsmodus',
      localTitle: 'Lokal Gateway',
      localDesc: 'Start e privaat OpenAmer Backend op localhost. Dëst ass de Standard a funktionéiert offline.',
      inheritTitle: 'Benotze Standard Gateway',
      inheritDesc: "Entferne d'Überschreiwung vum Profil a benotze d'Standardverbindung.",
      remoteTitle: 'Remote Gateway',
      remoteDesc: 'Verbinde dësen Desktop-Shell mat engem remote OpenAmer Backend.',
      remoteAuthHint:
        'Hosted Gateways benotzen OAuth oder e Benotzernumm an Passwuert; selwer-hosted Gateways kënnen e Session-Token benotzen.',
      cloudTitle: 'OpenAmer-Wollek',
      cloudDesc: 'Mëss eng Kéier op OpenAmer Cloud an wielt aus den Agenten op Ärem Kont — kee URL fir ze kopéieren.',
      cloudSignInTitle: 'OpenAmer-Wollek',
      cloudSignIn: 'Mëss op OpenAmer Cloud',
      cloudSignedIn: 'Mëss op OpenAmer Cloud',
      cloudNeedsSignIn: "Mëss op OpenAmer Cloud fir d'Agenten op Ärem Kont ze entdecken.",
      cloudSignedInDesc: "Dir sidd opgemësst. Wielt e Agent ënnendrënner; d'Session refrescht automatesch.",
      cloudAgentsTitle: 'Äre Agenten',
      cloudOrgPickerTitle: 'Wielt eng Organisatioun',
      cloudOrgSelect: 'Auswielen',
      cloudOrgChange: 'Organisatioun änneren',
      cloudOrgRole: role => `Roll: ${role}`,
      cloudLoadingAgents: 'Lueden Är Agenten…',
      cloudNoAgents: {
        before: 'Keng Agenten op dësem Konto fonnt. Schafft een am',
        linkText: 'OpenAmer-Portal',
        after: ', dann elo aktualiséieren.'
      },
      cloudRefresh: 'Aktualiséieren',
      cloudConnect: 'Verbannen',
      cloudConnecting: 'Am Verbannen...',
      cloudDiscoverFailed: 'Konnt OpenAmer Cloud-Agenten net lueden',
      cloudConnectFailed: 'Konnt net mat deem Agent verbannen',
      cloudSignInFailed: 'OpenAmer Cloud Login fehlgeschloen',
      cloudSignedOutTitle: 'Vun OpenAmer Cloud ofgemellt',
      cloudSignedOutMessage: 'OpenAmer Cloud Sëtzung geläscht.',
      cloudConnectedTitle: 'Verbunden',
      cloudConnectedPill: 'Verbunden',
      cloudConnectedTo: name => `Verbonnen mat ${name}.`,
      cloudAgentProvisioning: 'Am Provisionéieren...',
      cloudStatusLabel: status => `Zoustand: ${status}`,
      remoteUrlTitle: 'Remote-URL',
      remoteUrlDesc: 'Basis-URL fir de Remote Dashboard-Backend. Pfadprefixer sinn ënnerstëtzt, z.B. /openamer.',
      probing: 'Gëtt kontrolléiert, wéi dëse Gateway sech authentifizéiert...',
      probeError:
        "Konnt dëse Gateway nach net erreechen. Kontrolléiert d'URL – d'Authentifikatiounsmethod erschéngt wann e reagéiert.",
      signedIn: 'Ageloggt',
      signIn: 'Aloggen',
      signOut: 'Ausloggen',
      signInWith: provider => `Aumelden mat ${provider}`,
      authTitle: 'Authentifikatioun',
      authSignedInPassword:
        "Dëse Gateway benotzt Benotzernumm a Passwuert. Dir sidd ageloggt; d'Sëtzung erneiert automatesch.",
      authSignedInOauth: "Dëse Gateway benotzt OAuth. Dir sidd ageloggt; d'Sëtzung erneiert automatesch.",
      authNeedsPassword:
        "Dëse Gateway benotzt Benotzernumm a Passwuert. Mellt Iech un fir dës Desktop-App z'autoriséieren.",
      authNeedsOauth: provider =>
        `Dëse Gateway benotzt OAuth. Mellt Iech mat ${provider} un, fir dës Desktop-App ze autoriséieren.`,
      tokenTitle: 'Sëtzungstoken',
      tokenDesc:
        'De Dashboard-Sëtzungstoken fir REST- a WebSocket-Zougang. Loosst eidel fir den gespäicherten Token ze behalen.',
      existingToken: value => `Existéierende Token ${value}`,
      savedToken: 'gespäichert',
      pasteSessionToken: 'Sëtzungstoken abréngen',
      testRemote: 'Remote testen',
      saveForRestart: 'Späichere fir nächste Restart',
      saveAndReconnect: 'Späicheren an nei verbannen',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Desktop.log am Dateimanager weisen — nëtzlech wann de Gateway net start.',
      openLogs: 'Logs opmaachen',
      incompleteTitle: 'Remote-Gateway onvollstänneg',
      incompleteSignIn: 'Gitt eng Remote-URL a mellt Iech un ier Dir op Remote wiesselt.',
      incompleteToken: 'Gitt eng Remote-URL a Sëtzungstoken an ier Dir op Remote wiesselt.',
      incompleteSignInTest: 'Gitt eng Remote-URL a mellt Iech un ier Dir test.',
      incompleteTokenTest: 'Gitt eng Remote-URL a Sëtzungstoken an ier Dir test.',
      enterUrlFirst: "Gitt fir d'éischt eng Remote-URL an.",
      restartingTitle: 'Gateway-Verbindung gëtt nei gestart',
      savedTitle: 'Gateway-Astellungen gespäichert',
      restartingMessage: "OpenAmer Desktop verbënnt sech mat de gespäicherten Astellungen erëm - d'Shell bleift op.",
      savedMessage: 'Fir den nächsten Neistart gespäichert.',
      connectedTo: (baseUrl, version) => `Verbonnen mat ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote-Gateway erreechbar',
      signedOutTitle: 'Ofgemellt',
      signedOutMessage: 'Remote-Gateway-Sëtzung ewechgeholl.',
      failedLoad: 'Gateway-Astellunge konnten net geluede ginn.',
      signInFailed: 'Umeldung fehlgeschloen',
      signOutFailed: 'Ofmeldung fehlgeschloen',
      testFailed: 'Remote-Gateway-Test fehlgeschloen',
      applyFailed: 'Gateway-Astellunge konnten net ugewannt ginn.',
      saveFailed: 'Gateway-Astellunge konnten net gespäichert ginn.',
      sshTitle: 'Iwwer SSH verbannen',
      sshDesc:
        'OpenAmer gëtt um Remote iwwer SSH gestart an zu dëser App getunnelt - näischt ze starten oder ze exponéieren. Verlaasst funktionnéierende Schlëssel-SSH-Zougang zum Host.',
      sshTrustHint: 'Den éischte presentéierte Host-Schlëssel gëtt vertraut a fixéiert; spéider Ännerungen feelen zou.',
      sshHostTitle: 'Rechner',
      sshHostDesc: 'user@host, oder en Host-Alias aus ~/.ssh/config.',
      sshHostPick: 'E Host auswielen...',
      sshHostPickTitle: 'Rechner',
      sshHostPickDesc: 'En Host-Alias aus ~/.ssh/config, oder Custom fir een ze tippen.',
      sshHostCustom: 'Eegen (manuell aginn)...',
      sshUserTitle: 'Benotzer',
      sshUserDesc: 'Eidel = ~/.ssh/config oder den aktuelle Benotzer.',
      sshUserPlaceholder: 'aus ~/.ssh/config',
      sshPortTitle: 'Uschloss',
      sshPortDesc: 'Eidel = 22 oder de Port aus ~/.ssh/config.',
      sshKeyTitle: 'Identitéitsfichier',
      sshKeyDesc: 'Private Schlëssel-Pad. Eidel = ssh-agent oder ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-Pad (optional)',
      sshOpenAmerPathDesc: 'Vollstännege Pad zum remote openamer-Binär. Eidel = automatesch erkennen.',
      sshOpenAmerPathPlaceholder: 'automatesch erkennen',
      sshTestConnection: 'SSH testen',
      sshConnect: 'Verbannen',
      sshButtonsHint: 'Späicheren gëllt beim nächste Start. Verbannen verbënnt elo.',
      sshReachable: (host, platform) => `Erreechbar: ${host} (${platform}) — OpenAmer gefonnen`,
      sshIncompleteHost: 'Gitt en SSH-Host an, ier Dir verbënnt.',
      sshErrUnreachable: 'Konnt deen Host iwwer SSH net erreechen. Kontrolléiert Host, Port an Äert Netzwierk.',
      sshErrAuth:
        'SSH-Authentifizéierung fehlgeschloen. Lued Äre Schlëssel an den ssh-agent (ssh-add) oder setzt en IdentityFile an ~/.ssh/config - OpenAmer leeft ssh net interaktiv.',
      sshErrHostKey:
        "De Host-Key huet geännert zënter Dir fir d'lescht verbonne sidd. Iwwerpréift ob dat erwaart ass, dann ausféieren ssh-keygen -R <host> a verbënnt nei.",
      sshErrNotInstalled:
        'OpenAmer ass net op dem ferne Host installéiert. Installéiert et där (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oder sett de OpenAmer-Pad.',
      sshErrPlatform:
        'Net ënnerstëtzt ferne Plattform. OpenAmer Desktop SSH Modus ënnerstëtzt Linux, macOS an Windows ferne Hosts.',
      sshErrTimeout: 'SSH-Verbindung huet Zäit verluer. De Host kéint net erreechbar sinn oder schlafe.',
      sshErrUpdateRequired: 'Aktualiséiert OpenAmer op dem Fernhost, ier Dir mam Desktop SSH connectéiert.',
      sshErrUnknown: 'SSH-Verbindung feelgeschloen.'
    },
    keys: {
      loading: 'API-Schlüssel a Zugangsinformatie gi gelueden...',
      failedLoad: 'API-Schlüssel konnen net gelueden ginn',
      empty: 'An dëser Kategorie ass nach näischt konfiguriert.'
    },
    mcp: {
      loading: 'MCP-Server gi gelueden...',
      failedLoad: 'MCP-Konfiguration konn net gelueden ginn',
      nameRequiredTitle: 'Nëmmen ass Pflicht',
      nameRequiredMessage: 'Gitt dësem MCP-Server e Konfigurationsschlüssel.',
      objectRequired: 'Serverkonfiguration muss e JSON-Objekt sinn',
      invalidJson: 'Ongültege MCP-JSON',
      saveFailed: 'Späicheren feelgeschloen',
      removeFailed: 'Entfernen feelgeschloen',
      gatewayUnavailableTitle: 'Gateway net verfügbar',
      gatewayUnavailableMessage: 'Reconnect the Gateway before reloading MCP.',
      reloadedTitle: 'MCP Tools gelueden',
      reloadedMessage: 'Nei Tool Schemaen gëllen fir nei Tueren.',
      reloadFailed: 'MCP Reload fehlgeschlafen',
      savedTitle: 'MCP Server gespäichert',
      savedMessage: name => `${name} gëllt nom Neiluede vu MCP.`,
      newServer: 'Nei Server',
      reload: 'MCP Reloaden',
      reloading: 'Lueden...',
      emptyTitle: 'Kee MCP Server',
      emptyDesc: 'Fügt eng stdio oder HTTP Server fir MCP Tools bäi.',
      disabled: 'deaktivéiert',
      editServer: 'Server editéieren',
      name: 'Numm',
      serverJson: 'Server-JSON',
      remove: 'Eweihën',
      saveServer: 'Server späicheren',
      test: 'Verbindung testen',
      testing: 'Testen...',
      testOk: count => `Verbonnen — ${count} Tool${count === 1 ? '' : 's'} verfügbar`,
      testFailed: 'Verbindung fehlgeschlagen',
      enableServer: name => `Aktivéieren ${name}`,
      disableServer: name => `Deaktivéieren ${name}`,
      serverEnabled: name => `${name} aktivéiert — gëllt fir nei Sessiounen.`,
      serverDisabled: name => `${name} deaktivéiert — gëllt fir nei Sessiounen.`,
      toggleFailed: name => `Feeler beim Umschalten vun ${name}`,
      tabServers: 'Server',
      tabCatalog: 'Katalog',
      catalogLoading: 'MCP Katalog lueden...',
      catalogLoadFailed: 'MCP Katalog fehlgeschlafen',
      catalogEmpty: 'Katalogentriespält sinn net do.',
      catalogInstalled: 'Installéiert',
      catalogEnabled: 'Aktivéiert',
      catalogNeedsInstall: 'Braucht Build',
      catalogInstall: 'Installéieren',
      catalogInstalling: 'Installéieren...',
      catalogInstallStarted: name => `Installéiert ${name}... gëlt fir nei Sessiounen wann fäerdeg.`,
      catalogInstallFailed: name => `Feeler beim Installéieren vun ${name}`,
      catalogEnvPrompt: name => `${name} erfuerdert Zougangsdaten`,
      catalogEnvRequired: "Fëllt d'nodroa Wäerter viru fir ze installéieren.",
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivéiert`,
      statusConnecting: 'Verbinden…',
      statusNeedsAuth: 'Braucht Authentifizéierung',
      statusError: 'Fehler',
      statusOff: 'Aus',
      allServers: 'All Server',
      authenticatedTitle: 'Authentiséiert',
      authenticatedMessage: (server, count) => `${server}: ${count} Handwierksgeschir`,
      waitingForBrowser: 'Wäit op engem Browser…',
      authenticate: 'Authentiséieren',
      unsavedConnect: 'Net gespäichert — mcp.json späicheren fir ze verbinden.',
      enableTool: tool => `Aktivéieren ${tool}`,
      disableTool: tool => `Deaktivéieren ${tool}`,
      noOutput: 'Keng Output nach.'
    },
    model: {
      loading: 'Modellkonfiguration gi gelueden...',
      appliesDesc:
        'Gilt fir nei Sëssionen. Benotzt de Modellpicker am Composer, fir den aktive Chat dynamsch ze wiesselen.',
      provider: 'Anbieter',
      model: 'Modell',
      applying: 'Gëtt ugesetzt...',
      defaultsLabel: 'Standarden',
      reasoning: 'Begrënnung',
      reasoningOff: 'Aus',
      defaultsFailed: 'Modellstandards konnen net gespaichert ginn',
      auxiliaryTitle: 'Hëllefmodeller',
      resetAllToMain: "Alles op d'Haaptmodell zrécksetzen",
      auxiliaryDesc:
        'Hëlleftaaks lafen standardméisseg um Haaptmodell. Weist engem Task e spezielles Modell zou, fir dëst ze iwwersteieren.',
      setToMain: "Op d'Haaptmodell setzen",
      change: 'Änneren',
      autoUseMain: 'auto · Haaptmodell benotzen',
      providerDefault: '(Standard vum Anbieter)',
      fallbackAdd: 'Fallback bäisetzen',
      fallbackEmpty: 'Keng Fallback-Modeller — de Standardmodell gëtt benotzt, ausser et feelschläit.',
      notInCatalog: 'ass net an der Modelllëscht vum Anbieter — Uruffen können op een Ersatzmodell zrécckfallen.',
      tasks: {
        vision: {
          label: 'Bildgesinn',
          hint: 'Bildanalyse'
        },
        web_extract: {
          label: 'Webextrakt',
          hint: 'Pagesumméierung'
        },
        compression: {
          label: 'Kompriméierung',
          hint: 'Kontextkompaktierung'
        },
        skills_hub: {
          label: 'Fäegkeeten-Hub',
          hint: 'Fäegkeet-Suerg'
        },
        approval: {
          label: 'Anerkennung',
          hint: 'Smart Auto-Anerkennung'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-Tool Routing'
        },
        title_generation: {
          label: 'Titel-Gen',
          hint: 'Sessiounstitler'
        },
        curator: {
          label: 'Kurator',
          hint: 'Fäegkeet-Ëffentlechkeet'
        }
      },
      moaDesc:
        'Konfiguriert benannt Presets, déi als Modeller ënner dem Mixture of Agents-Provider appeared. De Aggregator ass dat handelnd Modell – hien leeft all Schritt vum Tool-Loop aus a de meeschte vun de Run-Käschte gëtt op säin Provider berechent.',
      staleAux: (count, names, provider) =>
        `${count} Hëllefsaufgab ${count === 1 ? '' : 's'} (${names}) gëtt nach op ${provider} ausgefouert, net op Ärem Haaptmodell.`,
      otherProviders: 'anere Provider',
      setDefault: 'Als Standard setzen',
      addPreset: 'Preset bäisetzen',
      addReference: 'Referenzmodell bäisetzen',
      aggregator: 'Sammler'
    },
    providers: {
      connectAccount: 'Kont verbannen',
      haveApiKey: 'Hutt Dir stattdest e API Schlëssel?',
      intro:
        'Mëss mat engem Abo un — kee API Schlëssel zum Kopéieren. OpenAmer léisst de Browser-Login fir Iech ausféieren, hei an der App.',
      connected: 'Verbannen',
      collapse: 'Zeréck',
      connectAnother: 'Verbannen anere Provider',
      otherProviders: 'Anere Provider',
      disconnect: 'Trennen',
      disconnectInTerminal: 'Trennen (féiert den Entfernungsbefehl am Terminal aus)',
      removeConfirm: provider => `${provider} removeéieren?`,
      removeExternalGeneric: provider => `${provider} gëtt iwwer seng eege CLI geréiert — läscht et do.`,
      removeKeyManaged: provider =>
        `${provider} ass mat engem API-Schlëssel konfiguréiert. Läscht et ënner API-Schlësselen.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} trennen? Dëst féiert "${command}" am Terminal aus, fir d'Zertifikater ze läschen.`,
      removeTerminalRunning: provider => `Féiert ${provider} Trennung am Terminal aus…`,
      removedTitle: 'Kont ewechgeholl',
      removedMessage: provider => `${provider} gouf geläscht.`,
      failedRemove: provider => `Konn ${provider} net removeéieren`,
      noProviderKeys: 'Keng Provider-API-Schlëssel disponibel.',
      searchKeys: 'Provider sichen...',
      noKeysMatch: 'Keng Provider passen op deng Sich.',
      localEndpoint: {
        title: 'Lokalen / eegenen Endpoint',
        description: 'Riicht OpenAmer op en OpenAI-kompatiblen Endpoint (Zyphra, vLLM, llama.cpp, Ollama, asw.).'
      },
      loading: 'Lued Provider...'
    },
    sessions: {
      loading: 'Lued archivéiert Sessiounen...',
      archivedTitle: 'Archivéiert Sessiounen',
      archivedIntro:
        'Archivéiert Chats sinn an der Sidebar verstoppt, si behalen awer all hir Messagen. Ctrl/⌘-klick op e Chat an der Sidebar fir en ze archivéieren.',
      emptyArchivedTitle: 'Näischt archivéiert',
      emptyArchivedDesc: 'Archivéier e Chat fir en hei ze verstoppen.',
      unarchive: 'Desarchivéieren',
      deletePermanently: 'Permanent läschen',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Zréckgesat',
      deleteConfirm: title => `„${title}“ permanent läschen? Dëst kann net rückgäng gemaach ginn.`,
      autoArchiveTitle: 'Automatesch onaktiv Chats archivéieren',
      autoArchiveDesc:
        'Archivéiert automatesch Chats, déi du scho laang net ugefaasst hues. Pinnten Chats ginn ni archivéiert, a näischt gëtt geläscht — archivéiert Chats ginn einfach hei versat.',
      autoArchiveDaysLabel: 'Archivéieren no',
      autoArchiveDaysUnit: 'Deeg vun Inaktivitéit',
      autoArchiveFailed: 'Konnt Auto-Archiv net aktualiséieren.',
      defaultDirTitle: 'Standardprojetverzeichnis',
      defaultDirDesc:
        'Nei Sessioune starten an dësem Dossier, ausser Dir wielt en aneren. Loosst et eidel fir Ären Heemverzeichnis ze benotzen.',
      defaultDirUpdated:
        'Standardprojetverzeichnis aktualiséiert — start en neit Chat (Ctrl/⌘+N) fir datt et effektiv gëtt.',
      defaultsTo: label => `Standardmässeg ${label}.`,
      change: 'Änneren',
      choose: 'Wielen',
      clear: 'Eidel maachen',
      notSet: 'Net gesat',
      failedLoad: 'Konnt archivéiert Sessioune net lueden.',
      unarchiveFailed: 'Entarchivéieren fehlgeschloen',
      deleteFailed: 'Läschen fehlgeschloen',
      updateDirFailed: 'Konnt Standardprojetverzeichnis net aktualiséieren.',
      clearDirFailed: 'Konnt Standardprojetverzeichnis net eidel maachen.'
    },
    toolsets: {
      loadingConfig: 'Luede vun der Konfiguratioun',
      savedTitle: 'Umeldungsdaten gespäichert',
      savedMessage: key => `${key} aktualiséiert.`,
      removedTitle: 'Umeldungsdaten ewechgeholl',
      removedMessage: key => `${key} geläscht.`,
      failedSave: key => `Feeler beim Späieren vun ${key}`,
      failedRemove: key => `Feeler beim Removeéieren vun ${key}`,
      failedReveal: key => `Feeler beim Weisen vun ${key}`,
      removeConfirm: key => `${key} aus .env removeéieren?`,
      set: 'Setzen',
      notSet: 'Net gesat',
      selectedTitle: 'Provider gewielt',
      selectedMessage: provider => `${provider} ass elo aktiv.`,
      failedSelect: provider => `Feeler beim Selektéieren vun ${provider}`,
      failedLoad: 'Toolkonfiguratioun konnt net gelueden ginn',
      noProviderOptions:
        'Dëst Toolset huet keng Provideroptiounen — aktivéiert et an et funktionnéiert mat Ärer aktueller Konfiguratioun.',
      noProviders: 'Aktuell sinn keng Provider fir dëse Toolset verfügbar.',
      ready: 'Prett',
      needsSignIn: 'Brauch Umeldung',
      needsSetup: 'Brauch Setup',
      openamerIncluded: "Enthalten an engem OpenAmer Abonnement — mellt Iech um OpenAmer Portal un fir z'aktivéieren.",
      openamerAuthNeededTitle: 'Um OpenAmer Portal aloggen',
      openamerAuthNeededMessage: provider =>
        `${provider} ass gespäichert, gëtt awer eréischt aktivéiert, wann Dir Iech am OpenAmer-Portal umellt.`,
      openamerAuthSignIn: 'Aloggen',
      openamerAuthDoneTitle: 'OpenAmer Portal verbonnen',
      openamerAuthDoneMessage: 'Är Abonnement-Backends sinn elo aktiv.',
      openamerAuthFailed: 'OpenAmer Portal Umeldung net ofgeschloss',
      noApiKeyRequired: 'Keen API Schlëssel néideg.',
      postSetupHint: step =>
        `Dëse Backend brauch eng engmaleg Installatioun (${step}). Läift op dëser Maschin — kann e puer Minutten daueren.`,
      postSetupInstalledHint: 'Installéiert. Setup nëmmen erëm ausféieren, wann eppes falsch ass.',
      postSetupRun: 'Setup ausféieren',
      postSetupRerun: 'Setup erëm ausféieren',
      postSetupInstalled: 'Installéiert',
      postSetupRunning: 'Installéieren...',
      postSetupStarting: 'Start...',
      postSetupCompleteTitle: 'Setup fäerdeg',
      postSetupCompleteMessage: step => `${step} installéiert.`,
      postSetupErrorTitle: 'Setup mat Feeler ofgeschloss',
      postSetupErrorMessage: step => `Prüeft den ${step} Log.`,
      postSetupFailed: step => `Setup vun ${step} ass éischter geféilert`,
      webSearchActive: backend => `Sichen: ${backend}`,
      webExtractActive: backend => `Extrahéieren: ${backend}`,
      webCapabilityUnset: 'net gesat',
      webUseForSearch: 'Benotze fir Sich',
      webUseForExtract: 'Benotze fir Extrakt',
      webUsedForSearch: 'Sich-Backend',
      webUsedForExtract: 'Extrakt-Backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} iwwerhëlt elo Web-${capability}.`,
      failedSelectCapability: provider => `Setzen vun ${provider} ass geféilert`,
      loadingModels: 'Lued Modellkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} Modell${count === 1 ? '' : 's'}`,
      modelInUse: 'Benotzt',
      modelDefault: 'Standard',
      modelInactiveHint: "Wielt dëse Backend éischt fir säi Modell z'änneren.",
      modelSelectedTitle: 'Modell gewielt',
      modelSelectedMessage: model => `${model} gëllt fir nei Sessiounen.`,
      failedSelectModel: model => `Auswiel vun ${model} ass geféilert`,
      terminalBackend: {
        sectionTitle: 'Ausféierungs-Backend',
        loading: 'Preif Ausféierungs-Backends...',
        failedLoad: 'Konnt Terminal-Backends net lueden',
        ready: 'Bereet',
        needsSetup: 'Brauch Setup',
        unavailable: 'Net verfügbar',
        inUse: 'Benotzt',
        selectedTitle: 'Backend gewielt',
        selectedMessage: backend =>
          `Terminal- Kommandoen ginn elo iwwer ${backend} ausgefouert. Gëlt fir nei Sessiounen.`,
        failedSelect: backend => `Auswiel vun ${backend} ass geféilert`,
        needsSetupHint: "Dir kënnt dëse Backend elo wielen — Kommandoe schloen fehl bis d'Setup ofgeschloss ass."
      }
    },
    customEndpoints: {
      title: 'Eegen Endpunkten',
      delete: 'Endpunkt läschen',
      emptyTitle: 'Keng eegen Endpunkten',
      emptyDesc: 'Füügt ënnen en OpenAI-kompatiblen Endpunkt dobäi.',
      providerId: 'Ubidder-ID',
      endpointUrl: 'Endpunkt-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-Schlëssel',
      useForNewChats: 'Fir nei Chats benotzen',
      discover: 'Modeller entdecken',
      newEndpoint: 'Neien Endpunkt'
    },
    computerUse: {
      checking: 'Computer-Benotzungsstatus gëtt geprüft…',
      installHint: 'Installéiert de cua-driver-Backend hei ënnen, fir dës Maschinn ze steieren.',
      screenRecording: 'Bildschiermopnam',
      driverHealth: 'Treiberstatus',
      ready: "D'Computer-Benotzung ass prett. Frot den Agent, eng App ze erfassen an ronderëm ze klicken."
    },
    uninstall: {
      dangerZone: 'Geforzone',
      confirm: 'Deinstallatioun bestätegen',
      action: 'OpenAmer deinstalléieren',
      guiTitle: "Nëmmen d'Chat-GUI deinstalléieren",
      guiDesc: 'Dës Desktop-App läschen. Den OpenAmer-Agent, Är Konfiguratioun an Är Chats bleiwen all.',
      guiConsequence: "d'Desktop-Chat-GUI (dës App an hir Daten)",
      liteTitle: 'GUI + Agent deinstalléieren, meng Daten behalen',
      liteDesc:
        "D'App an den OpenAmer-Agent läschen, awer Konfiguratioun, Chats a Geheimnisser fir eng spéider Neiinstallatioun behalen.",
      liteConsequence: "d'Chat-GUI an den OpenAmer-Agent (Konfiguratioun, Chats a Geheimnisser ginn behalen)",
      fullTitle: 'Alles deinstalléieren',
      fullDesc:
        "D'App, den Agent an all Benotzerdaten läschen - Konfiguratioun, Chats, geplangte Joben, Geheimnisser, Logbicher.",
      fullConsequence:
        "ALLES - d'Chat-GUI, den OpenAmer-Agent an all Är Konfiguratioun, Chats, Geheimnisser a Logbicher"
    },
    billingUi: {
      threshold: 'Schwellenwäert',
      thresholdAria: 'Auto-Refill-Schwellenwäert',
      reloadTo: 'Nofëllen op',
      reloadToAria: 'Auto-Refill-Nofëllbetrag',
      turnOffQuestion: 'Auto-Nachfüllen ausschalten?',
      turnOff: 'Ausschalten',
      disable: 'Deaktivieren',
      openVerification: 'Verifikationssäit opmaachen',
      dismiss: 'Schléissen',
      waiting: 'Waart op de Verifikationslink…',
      verifyToContinue: 'Verifizéieren fir weiderzuarbeiten',
      openPortal: 'Portal opmaachen',
      currentPlan: 'Aktuellen Plang',
      scheduled: 'Geplangt',
      downgrade: 'Downgradéieren',
      backToBilling: 'Zréck zur Abrechnung',
      plans: 'Plang',
      noPlans: 'Et si momentan keng Plang verfügbar, fir dobäi ze wiessel.',
      tryAgain: 'Nach eng Kéier probéieren'
    },
    memoryProvider: {
      loadFailed: error => `Einstellunge vum Memory-Provider konnten net gelueden ginn: ${error}`,
      retry: 'Nach eng Kéier probéieren',
      loading: 'Einstellunge vum Memory-Provider gi gelueden...',
      settingsTitle: label => `${label}-Einstellungen`,
      pillSet: label => `${label} gesatzt`,
      pillUnset: label => `${label} net gesatzt`,
      fullConfig: 'Vollstänneg Config…'
    }
  },
  skills: {
    tabSkills: 'Fäegkeeten',
    tabToolsets: 'Werkzeeger',
    tabMcp: 'MCP',
    tabHub: 'Duerchsichen Hub',
    all: 'Alles',
    searchSkills: 'Sichen no Skills...',
    searchToolsets: 'Sichen no Werkzeeger...',
    refresh: 'Skills aktualiséieren',
    refreshing: 'Skills gi aktualiséiert',
    loading: 'Lueden Fäegkeeten...',
    noSkillsTitle: 'Keng Skills fonnt',
    noSkillsDesc: 'Probéiert eng méi breet Sich oder eng aner Kategorie.',
    noToolsetsTitle: 'Keng Toolsets fonnt',
    noToolsetsDesc: 'Probéiert eng méi breet Sichufro.',
    noDescription: 'Keng Beschreiwung.',
    configured: 'Konfiguréiert',
    needsKeys: 'Brauch Schlësselen',
    visionModelHint:
      "Vision benotzt Är Hëllfsmodell-Konfiguratioun — d'Bild-Modell gëtt do ausgewielt, net per Provider hei.",
    visionModelLink: 'Wielt Vision-Modell an Astellungen → Modeller',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} Wierkzeeggruppe aktivéiert`,
    configureToolset: label => `Konfiguréieren vun ${label}`,
    toggleToolset: label => `Toolset vun ${label} u- oder ausschalten`,
    skillsLoadFailed: 'Fäegkeeten konnten net gelueden ginn',
    toolsetsRefreshFailed: 'Werkzeugsets konnten net aktualiséiert ginn',
    skillEnabled: 'Fäegkeet aktivéiert',
    skillDisabled: 'Fäegkeet deaktivéiert',
    toolsetEnabled: 'Werkzeugset aktivéiert',
    toolsetDisabled: 'Werkzeugset deaktivéiert',
    appliesToNewSessions: name => `${name} gëllt fir nei Sessiounen.`,
    failedToUpdate: name => `Aktualiséierung vun ${name} ass geféilert`,
    sortMostUsed: 'Meist benotzt',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Meist benotzt',
    sortLeastUsedAsc: '↑ Am meeschten net benotzt',
    enableAll: 'All aktivéieren',
    disableAll: 'All deaktivéieren',
    disableUnused: 'Unbenotzt deaktivéieren',
    bulkUpdated: count => `Aktualiséiert ${count} ${count === 1 ? 'item' : 'items'} fir nei Sessiounen.`,
    bulkNoChange: 'Et ass keen Ännerung.',
    usageCount: count => `benotzt ${count}×`,
    provenance: {
      agent: 'Geléiert',
      bundled: 'Integéiert',
      hub: 'Zentral'
    },
    emptyNoneFound: noun => `Keen ${noun} fonnt`,
    emptyNothingMatches: query => `Nischt entspricht „${query}“.`,
    emptyNoneAvailable: noun => `Keen ${noun} elo verfügbar.`,
    changesApplyNewSessions: 'Ännerungen ginn op neie Sessions angewandt.',
    skillUpdated: 'Fäegkeet aktualiséiert',
    edit: 'Bearbeiden',
    archive: 'Archiv',
    skillArchivedTitle: 'Skill archivéiert',
    skillArchivedMessage: 'Restauréierbar iwwer openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sichen am Skill Hub',
      search: 'Sichen',
      searching: 'Sichen...',
      connectingHubs: 'Verbannen mat Skill Hubs...',
      connectedHubs: 'Verbonne Hubs:',
      featured: 'Ausgewielte Skills',
      landingHint:
        'Sichen am Hub fir installéierbar Skills aus dem offiziellen Index, GitHub, a Community-Quellen ze duerchblécken.',
      noResults: 'Keng passend Skills am Hub fonnt.',
      resultCount: (count, ms) => `${count} Resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Timeout: ${sources}`,
      installed: 'Installéiert',
      install: 'Installéieren',
      installing: 'Installéieren...',
      uninstall: 'Deinstalléieren',
      uninstalling: 'Deinstalléieren...',
      updateAll: 'Update installéiert',
      updating: 'Aktualiséieren...',
      preview: 'Virschauen',
      scan: 'Scannen',
      scanning: 'Scannen...',
      close: 'Zoumaachen',
      files: 'Fichieren',
      noReadme: 'Dëse Skill huet keng SKILL.md Virschau.',
      trust: {
        builtin: 'agebaut',
        trusted: 'vertraut',
        community: 'Communautéit'
      },
      verdictSafe: 'Sécher',
      verdictCaution: 'Virsiicht',
      verdictDangerous: 'Geféierlech',
      policyAllow: 'Installatioun erlaabt',
      policyAsk: 'Iwwerpréift virum Installéieren',
      policyBlock: 'Installatioun blockéiert duerch Politik',
      findings: count => `${count} Entdeckung${count === 1 ? '' : 's'}`,
      noFindings: 'Keng Sécherheetsresultater.',
      installStarted: name => `Installéiere vun ${name}...`,
      uninstallStarted: name => `Desinstalléiere vun ${name}...`,
      updateStarted: 'Aktualiséiere installéiert Skills...',
      actionFailed: 'Skill-Aktioun fehlgeschloen',
      actionLog: 'Aktiounsprotokoll',
      loadFailed: 'Skill Hub konnt net luede',
      previewFailed: 'Skill Virschau fehlgeschloen',
      scanFailed: 'Sécherheetsscan fehlgeschloen',
      searchFailed: 'Hub Sich fehlgeschloen'
    },
    tabPlugins: 'Pluginnen',
    searchPlugins: 'Plugins sichen...',
    pluginsCount: n => `${n} Plugins`,
    pluginsEmptyTitle: 'Keng Plugins fonnt',
    pluginsEmptyDesc:
      'Installéiert een aus engem Git-Repository hei uewen — Agent-Plugins bleiwen inert bis se aktivéiert ginn.',
    pluginsNoMatch: 'Keng Plugin passt op dës Sich',
    pluginsLoadFailed: 'Plugins konnten net gelueden ginn',
    pluginsInstall: 'Installéieren',
    pluginsInstallOk: name => `Plugin "${name}" installéiert`,
    pluginsInstallFailed: 'Installatioun gescheitert',
    pluginsInstallPlaceholder: 'owner/repo oder https://github.com/owner/repo',
    pluginsRescan: 'Erneit scannen',
    pluginsRescanFailed: 'Erneit scannen gescheitert',
    pluginsStatusDisabled: 'deaktivéiert',
    pluginsStatusEnabled: 'aktivéiert',
    pluginsSearchFailed: 'GitHub-Sich gescheitert',
    pluginsDiscoverAction: query => `GitHub fir "${query}" sichen`,
    pluginsDiscoverResults: (n, query) => `${n} Repositorien mam Tag openamer-plugin fir "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Neng Resultater op GitHub fir "${query}" — d'Sich fënnt nëmmen Repositorien mat dem openamer-plugin Thema, an onauthentifizéiert GitHub-Sich ass limitéiert. Installéiert stattdest eng exakte owner/repo hei uewen.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Plugin-Status konnte net geännert ginn'
  },
  starmap: {
    title: 'Erënnerungsgraf',
    subtitle: (nodes, clusters) => `${nodes} Fähegkeeten a(n) ${clusters} Kategorien`,
    close: 'Memory-Graph zoumaachen',
    refresh: 'Aktualiséieren',
    memory: 'Erënnerung',
    filterAll: 'Alles',
    filterUsed: 'Benotzt',
    filterLearned: 'Geléiert',
    viewGraph: 'Graf',
    loadFailed: 'Konnt Memory-Graph net lueden',
    loading: 'Lueden...',
    emptyTitle: 'Nach näischt geléiert',
    emptyDesc: 'Wéi OpenAmer Fäegkeeten an Erënnerunge fir Är Aarbecht opbaut, erschéngen se hei.',
    share: 'Kaart deelen',
    shareHint:
      'Kopéiert de Code fir dës Kaart ze deelen, oder füügt een an fir ze lueden. En enthält nëmmen de Layout, net Ären Erënnerungs- oder Fäegkeetentext.',
    shareTitle: 'Import / Export Kaart',
    sharePlaceholder: 'E Kaartcode afügen...',
    copy: 'Kaartcode kopéieren',
    copied: 'Kopéiert!',
    importMap: 'Eng Kaart importéieren',
    importBtn: 'Lueden',
    importEmpty: 'Plazéieren e Kartencode fir et ze lueden.',
    importSuccess: nodes => `Eng Kaart mat ${nodes} ${nodes === 1 ? 'node' : 'nodes'} gelueden.`,
    importedBadge: 'Importéiert Karta',
    resetToMine: 'Zréck op meng Kaart'
  },
  agents: {
    close: 'Agenten zoumaachen',
    title: 'Bäume generéieren',
    subtitle: 'Live-Aktivitéit vun den aktuellen Ënneragenten fir dësen Tour.',
    emptyTitle: 'Keng Live-Ënneragenten',
    emptyDesc: 'Wann eng Aufgab delegéiert gëtt, streamen déi Kanneragenten hir Fortschrëtt hei.',
    running: 'Laeuft',
    failed: 'Fehlgeschloen',
    done: 'Fäerdeg',
    streaming: 'Streamen',
    files: 'Dateien',
    moreFiles: count => `+${count} weider Dateien`,
    delegation: index => `Delegatioun ${index}`,
    workers: count => `${count} Mataarbechter`,
    workersActive: count => `${count} aktiv`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} feelgeschloen`,
    toolsCount: count => `${count} Wierksgeschier`,
    filesCount: count => `${count} Dateien`,
    updatedAgo: age => `aktualiséiert ${age}`,
    ageNow: 'elo',
    ageSeconds: seconds => `virun ${seconds} Sek.`,
    ageMinutes: minutes => `virun ${minutes} Min.`,
    ageHours: hours => `virun ${hours} St.`,
    ageDays: days => `virun ${days} Deeg`,
    durationSeconds: seconds => `${seconds} Sek.`,
    durationMinutes: (minutes, seconds) => `${minutes} Min. ${seconds} Sek.`,
    tokens: value => `${value} Token`
  },
  commandCenter: {
    close: 'Command Center zoumaachen',
    paletteTitle: 'Commandpalette',
    back: 'Zréck',
    searchPlaceholder: 'Sich Sessioenen, Vueen a Aktiounen',
    goTo: 'Geescht op',
    goToSession: 'Geescht op Sessie',
    branches: 'Branchen',
    commands: 'Kommandote',
    startInBranch: branch => `Nei Konversatioun an ${branch}`,
    commandCenter: 'Kommandozentrum',
    appearance: 'Optik',
    settings: 'Einstellungen',
    changeTheme: 'Thema änneren',
    changeColorMode: 'Faarfmodus änneren…',
    pets: {
      title: 'Päts',
      placeholder: 'Sich op Päts…',
      loading: 'Luedt Pätdex Galerie…',
      error: "Konnte d'Pätdex Galerie net erreechen.",
      staleBackend: 'Op OpenAmer zrésschléieren fir Pätsen ze benutzen — de Backend existéiert viru dëser Feature.',
      empty: 'Kee passend Päts.',
      turnOff: 'Ofschalten',
      turnOn: 'Umschalten',
      installed: 'Installéiert',
      generatedTag: 'Gemaach',
      adoptFailed: 'Konnt dës Päts net adoptéieren.',
      toggleFailed: "Konnt d'Päts net omschléieren.",
      noneAvailable: 'Kee Päts disponibel — eng wielen sech ënnen auswählen fir ze installéieren.'
    },
    generatePet: {
      title: 'E Päts generéieren',
      placeholder: 'Beschreiw e Päts fir ze generéieren…',
      promptHint: 'Typ eng Beschreiwung, da dréck Enter virschléieren.',
      readyHint: 'Dréck Enter fir virschléieren.',
      generate: 'Generéieren',
      generating: 'Generéier…',
      retry: 'Probéiert erëm',
      hatch: 'Uerdrenken',
      spawning: 'Uerdrenken…',
      hatching: 'Äre Päts uerdrenken…',
      hatchingSub: 'Se lifäert…',
      hatched: 'Se ass uerdrenkt!',
      hatchRow: (_state, done, total) => `Skizzéieren vum Frame ${done} vun ${total}…`,
      hatchComposing: 'Zesumme setze…',
      hatchSaving: 'Et geet lass…',
      namePlaceholder: 'Nimm äre Päts',
      staleBackend: 'Updatéiert OpenAmer fir Päten ze generéieren.',
      backgroundHint: 'Dir kënnt dës zougemaachen — OpenAmer informéiert Iech wann et fäerdeg ass.',
      slowProviderHint: 'Dëst kann e puer Minutten dauern',
      remix: 'Remixen',
      remixConfirmTitle: 'Dëse Look remixen?',
      remixConfirmBody:
        'Dëst generéiert e nei Satz Entwurfer mat dësem als Ausgangspunkt. Et kann e puer Minutten dauern.',
      genericError: 'Generéierung fehlgeschloen — probéiert et nach oder wielt eng Suggestion.',
      referenceImageTooLarge: 'Referenzbild ass ze grouss. Benotzt een ënnert 16 MB.',
      referenceImageInvalid: 'Konnt dëst Referenzbild net liesen. Probéiert eng PNG, JPG, WebP oder GIF.',
      adopt: 'Adoptéieren',
      startOver: 'Vun Ufank'
    },
    installTheme: {
      title: 'Thema installéieren…',
      pageTitle: 'Thema installéieren',
      placeholder: 'De VS Code Marketplace sichen...',
      loading: 'Marketplace gëtt durchsucht...',
      error: 'Marketplace net erreichbar.',
      empty: 'Keng passend Themen.',
      install: 'Installéieren',
      installing: 'Installaatioun...',
      installed: 'Installéiert',
      installs: count => `${count} Installatiounen`
    },
    settingsFields: 'Settingsfelder',
    mcpServers: 'MCP-Server',
    archivedChats: 'Archivéiert Gesprächer',
    sections: {
      maintenance: 'Ënnerhâldung',
      sessions: 'Sitzungen',
      system: 'System',
      usage: 'Benotzung'
    },
    sectionDescriptions: {
      maintenance: 'Diagnoséierung, Backup, Kurator, Memoriedaten',
      sessions: 'Sichen an Sessions verwalten',
      system: 'Status, Loggen, an Systemaktiounen',
      usage: 'Token, Koscht, an Fäegkeetsaktioun iwwer Zäit'
    },
    nav: {
      newChat: {
        title: 'Nei Session',
        detail: 'Start e frëschen Session'
      },
      settings: {
        title: 'Einstellungen',
        detail: 'OpenAmer Desktop konfiguréieren'
      },
      skills: {
        title: 'Fäegkeeten',
        detail: 'Fäegkeeten, Tooler, an MCP Server'
      },
      messaging: {
        title: 'Message',
        detail: 'Telegram, Slack, Discord, an méi opstellen'
      },
      artifacts: {
        title: 'Artefakter',
        detail: 'Ausgaben browsen'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessiounspanel',
        detail: 'Sich, virhalen a verwalte Sessioene'
      },
      system: {
        title: 'System Panel',
        detail: 'Gateway Status, Lauschterungen, Neibooten/Aktualiséieren'
      },
      usage: {
        title: 'Benotzung Panel',
        detail: 'Token, Käschte a Fäegkeet Aktivitéit'
      }
    },
    providerNavigate: 'Navigéieren',
    providerSessions: 'Sessioene',
    refresh: 'Aktualiséieren',
    refreshing: 'Aktualiséierend...',
    noResults: 'Kee passende Resultat fonnt.',
    pinSession: 'Virhalen Sessioene',
    unpinSession: 'Ofvirhalen Sessioene',
    exportSession: 'Exportéiere Sessioene',
    deleteSession: 'Sessioene lëschen',
    noSessions: 'Kee Sessioene änlech.',
    gatewayRunning: 'Messaging Gateway fäerdeg.',
    gatewayStopped: 'Messaging Gateway ophalen.',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiv Sessiounen ${count}`,
    restartGateway: 'Neibooten Gateway',
    gatewayRestartFailed: 'Gateway Neibooten misste geléint.',
    updateOpenAmer: 'OpenAmer Aktualiséieren',
    actionRunning: 'fäerdeg',
    actionDone: 'ofgelaf',
    actionFailed: 'misste geléint',
    actionStartedWaiting: 'Aktion ugefänkt, op Status waarden...',
    loadingStatus: 'Status lued...',
    recentLogs: 'Rezent Lauschterungen',
    noLogs: 'Kee Lauschterung gelueden än.',
    days: count => `${count} Deeg`,
    statSessions: 'Sessioene',
    statApiCalls: 'API Aufrufe',
    statTokens: 'Tokenen dobäi/e bäi',
    statCost: 'Schätzung Käschte',
    actualCost: cost => `tatsächlech ${cost}`,
    loadingUsage: 'Benotzung lued...',
    noUsage: period => `Keng Benotzung an den letzten ${period} Deeg.`,
    retry: 'Probéieren',
    dailyTokens: 'Däiweltoken',
    input: 'Input',
    output: 'Output',
    noDailyActivity: 'Kee däiwelt Aktivitéit.',
    topModels: 'Top Modeller',
    noModelUsage: 'Kee Modellbenotzung än.',
    topSkills: 'Top Fäegkeete',
    noSkillActivity: 'Nach keng Fäegkeet Aktivitéit.',
    actions: count => `${count} Aktiounen`,
    logFile: 'Logdatei',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Filter Log-Linien...',
    maintenance: {
      runOps: 'Diagnos',
      doctor: 'Doctor ausféieren',
      doctorDesc: 'Gesondheet-Check vun Installatioun, Konfiguratioun an Provider',
      securityAudit: 'Sicherheet-Analyse',
      securityAuditDesc: 'Konfiguratioun an Fäegkeeten fir riskante Astellungen scannen',
      backup: 'Backup erstallt',
      backupDesc: 'Zip Konfiguratioun, Memorien, Fäegkeeten an Sessions',
      debugShare: 'Debug deelen',
      debugShareDesc: 'Upload e redaktéiert Rapport + Loggen, erhalte deelebare Links (automatesch geläscht an 6h)',
      debugShareRunning: 'Debug Rapport uploade...',
      debugShareLinks: 'Links deelen',
      debugShareFailed: 'Debug Deelung gescheitert',
      copyLink: 'Link kopéieren',
      linkCopied: 'Link kopéiert',
      curator: 'Fäegkeet Kurator',
      curatorDesc: 'Hannergrond-Review, dat veralt Agent-erstellte Fäegkeeten archivéiert',
      curatorPaused: 'Pauséiert',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktivéiert',
      curatorLastRun: when => `Leschte Laf ${when}`,
      curatorNeverRan: 'Geverpasst',
      pause: 'Pauséieren',
      resume: 'Fortsetzen',
      runNow: 'Ausféieren',
      memoryData: 'Memoire Daten',
      memoryDataDesc: 'Integrierte Memoire Fichieren',
      memoryProvider: name => `Aktive Provider: ${name}`,
      builtinMemory: 'Integrierte',
      memoryFile: 'Agent Memoire (MEMORY.md)',
      userFile: 'Benotzer Profil (USER.md)',
      bytes: size => size,
      empty: 'Leere',
      resetMemory: 'Memoire zerécksetzen',
      resetUser: 'Profil zerécksetzen',
      resetAll: 'Beide zerécksetzen',
      resetConfirm: target => `${target} läschen? Dëst kann net rückgängegemaach ginn.`,
      resetDone: files => `${files} geläscht.`,
      resetFailed: 'Memoire Zerécksetzung fehlgeschwat',
      actionStarted: name => `${name} gestart — Protokoll gëtt live verfollegt...`,
      actionFailed: name => `${name} konnt net gestart ginn`,
      running: 'Ausféieren...',
      viewLog: 'Aktioun Log'
    }
  },
  messaging: {
    search: 'Messaging sichen...',
    loading: 'Messaging Plattformen lueden...',
    loadFailed: 'Messaging Plattformen konnten net gelueden ginn',
    states: {
      connected: 'Verbannen',
      connecting: 'Verbannen',
      disabled: 'Deaktivéiert',
      fatal: 'Feeler',
      gateway_stopped: 'Messaging-Gateway gestoppt',
      not_configured: 'Setup néideg',
      pending_restart: 'Neijen Start néideg',
      retrying: 'Erneit probéieren',
      startup_failed: 'Start gefailt'
    },
    unknown: 'Onbekannt',
    hintPendingRestart: 'Neijen Start vum Gateway aus der Statusbalken fir dës Ännerung ze applizéieren.',
    hintGatewayStopped: 'Start de Gateway aus der Statusbalken fir ze verbannen.',
    credentialsSet: 'Credenzials festgeluecht',
    needsSetup: 'Setup néideg',
    gatewayStopped: 'Messaging-Gateway gestoppt',
    getCredentials: 'Kaf Är Credenzials',
    openSetupGuide: 'Setup-Guiden opmaachen',
    required: 'Erforderlech',
    recommended: 'Empfohlen',
    advanced: count => `Erweidert (${count})`,
    noTokenNeeded: "Dës Plattform brauch hei keng Token. Benotzt d'Setup-Guiden uewen, an dann aktivéiert se ënn.",
    enabled: 'Aktivéiert',
    disabled: 'Deaktivéiert',
    unsavedChanges: 'Net gespäichert Ännerungen',
    saving: 'Späicheren...',
    saveChanges: 'Ännerungen späicheren',
    saved: 'Gespaichert',
    replaceValue: 'Aktuelle Wäert ersat',
    openDocs: 'Dokumentatioun opmaachen',
    clearField: key => `Eclrënnen vun ${key}`,
    enableAria: name => `Aktivéieren vun ${name}`,
    disableAria: name => `Deaktivéieren vun ${name}`,
    platformEnabled: name => `${name} aktivéiert`,
    platformDisabled: name => `${name} deaktivéiert`,
    restartToApply: 'Dës Ännerung gëtt nach engem Gateway-Start aktiv',
    setupSaved: name => `Astellunge fir ${name} gespäichert`,
    restartToReconnect: 'Nei Kredentialer ginn nach engem Gateway-Start aktiv',
    keyCleared: key => `${key} eidel gemaach`,
    setupUpdated: name => `${name} Setup gouf aktualiséiert.`,
    failedUpdate: name => `Aktualiséierung vun ${name} ass geféilert`,
    failedSave: name => `Späicheren vun ${name} ass geféilert`,
    failedClear: key => `Eclrënnen vun ${key} ass geféilert`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-Token',
        help: 'Erstelle en Bot mat @BotFather, dann kopiere den Token, deen et Iech gëtt',
        placeholder: 'Telegram Bot-Token iwwerschécken'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Erlaabte Telegram Benotzer-IDs',
        help: 'Empfohlen. Komma-geteilt numerescher IDs vum @userinfobot. Ohne dëst kann jedermann direkt mat Ärem Bot kommunizéieren.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Nëmmen op Netzwierker, wou Telegram blockéiert ass, néideg'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-Token',
        help: 'Erstelle eng App am Discord Developer Portal, füügt en Bot derbäi, dann kopiere den Token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Erlaabte Discord Benotzer-IDs',
        help: 'Empfohlen. Komma-geteilt Discord Benotzer-IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Äntwertstil',
        help: 'éischt, all, oder aus.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Erlaab all Discord Benotzer',
        help: 'Nëmmen Entwécklung. Wa richteg, kann jiddereen dem Bot DM schécken ouni Allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Heemkanal ID',
        help: 'Kanal fir proaktiv Messagen (Cron, Erënnerungen).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Heemkanal Numm',
        help: 'Numm fir Heemkanal a Logs a Status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Erlaab all iMessage Benotzer',
        help: "Wa richteg, iwwerspréngt d'BlueBubbles Allowlist."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Erlaab all Mattermost Benotzer'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Heemkanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Erlaab all QQ Benotzer'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ Heemkanal',
        help: 'Standardkanal oder Grupp fir Cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ Heemkanal Numm'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack Bot Token',
        help: 'Benotzt de Bot-Token aus OAuth & Permissions no der Installatioun vun Ärer Slack-App.',
        placeholder: 'Slack Bot-Token afügen'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack App-Token',
        help: 'Benotzt den App-Level-Token fir Socket Mode.',
        placeholder: 'Slack-App-Token iwwerschécken'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Erlaabte Slack Benotzer-IDs',
        help: 'Empfohlen. Komma-geteilt Slack Benotzer-IDs.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-Token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Erlaabte Benotzer-IDs',
        help: 'Empfohlen. Komma-geteilt Mattermost Benotzer-IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Zougangs-Token'
      },
      MATRIX_USER_ID: {
        label: 'Bot Benotzer-ID',
        placeholder: '0. @openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Erlaabte Matrix Benotzer-IDs',
        help: 'Empfohlen. Komma-geteilt Benotzer-IDs am @user:server Format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal Bridge-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL vun engem laufende signal-cli REST Bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Den registréiert Signal-Nummer.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Erlaabte Signal Benotzer',
        help: 'Empfohlen. Komma-geteilt Signal-Identifikatoren.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp Bréck aktivéieren',
        help: 'Automatesch duerch den Umschalt ënnendrënner festgestallt. Liewen, ausser Dir wësst, datt Dir et braucht.'
      },
      WHATSAPP_MODE: {
        label: 'Bréckmodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Erlaabte WhatsApp Benotzer',
        help: 'Empfohlen. Komma-geteilt Telefonnummere oder WhatsApp-IDs.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks sichen...',
    loading: 'Webhooks lueden...',
    loadFailed: 'Webhooks konnten net gelueden ginn',
    subscriptions: (count: number) => `Abonnementer (${count})`,
    hint: "Abonnement ännerungen hot-reload wann de Empfänger lafen. Deaktivéiert Abonnementen refuséieren d'Eventer.",
    empty: 'Nach keng Webhook-Abonnementer.',
    disabledTitle: 'Webhook Empfänger deaktivéiert',
    disabledBody:
      'Webhooks sinn selwer e Gateway-Plattform. Aktivéiert se hei fir HTTP-Eventer ze akzeptéieren; Chat-Kanäle sinn nëmmen néideg wann e Abonnement zu Telegram, Discord, Slack oder engem anere Kanal liefert.',
    enable: 'Webhooks aktivéieren',
    enabling: 'Aktivéieren...',
    enabled: (name: string) => `Aktivéiert: "${name}"`,
    disabled: (name: string) => `Desaktivéiert: "${name}"`,
    enableRow: 'Aktivéieren',
    disableRow: 'Deaktivéieren',
    delete: 'Läschen',
    deleting: 'Läschen...',
    deleted: 'Webhook geläscht',
    deleteTitle: 'Webhook läschen',
    deleteDescPrefix: 'Dëst wäert permanent ewechhuelen',
    deleteDescSuffix: '. Dëst kann net rückgängeg gemaach ginn.',
    deleteFailed: (name: string) => `Lëschen vun "${name}" ass geféilert`,
    toggleFailed: (name: string) => `Aktualiséierung vun "${name}" ass geféilert`,
    newSubscription: 'Neit Abonnement',
    restarting: 'Gateway gëtt nei gestart...',
    restartNeeded:
      'Webhooks si aktivéiert, awer de Gateway muss nach nei gestart ginn, ier den Empfänger online ka goen.',
    restartGateway: 'Gateway nei starten',
    restartingGateway: 'Nei starten...',
    restartFailed: (detail: string) => `Gateway-Neistart ass geféilert${detail}`,
    enabledRestarting: 'Webhooks aktivéiert; Gateway gëtt nei gestart...',
    all: '(alle)',
    deliverOnly: 'nëmmen liwweren',
    createdTitle: 'Abonnement erstallt',
    createdSecretHint: 'Kopéier den Geheimnis elo â€” et gëtt nëmmen eng Kéier gesinn.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Geheim (eng Kéier gesinn)',
    done: 'Fäerdeg',
    fieldName: 'Numm',
    fieldNamePlaceholder: 'z.B. github-push',
    fieldDescription: 'Beschreiwung',
    fieldDescriptionPlaceholder: 'Wat dësen Webhook macht (optional)',
    fieldEvents: 'Ereignisser',
    fieldEventsPlaceholder: 'Komma-geteilt, looss leere fir all',
    fieldSkills: 'Fäegkeeten',
    fieldSkillsPlaceholder: 'Komma-geteilt Fäegkeeten Nimm (optional)',
    fieldDeliver: 'Zou',
    fieldDeliverOnly: 'Payload nëmmen',
    fieldPrompt: 'Ufro',
    fieldPromptPlaceholder: 'Instruktiounen fir den Agent wann dëse Webhook ausfëert (optional)',
    nameRequired: 'Numm erfuerderlech',
    create: 'Erstellen',
    creating: 'Erstellen...',
    created: 'Erstellt',
    createFailed: (detail: string) => `Erstellen ass geféilert: ${detail}`,
    copy: 'Kopéieren',
    deliverOptions: {
      log: 'Protokoll',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-Mail',
      github_comment: 'GitHub Kommentar'
    }
  },
  profiles: {
    close: 'Profil ferméieren',
    nameHint: 'Kléin Buchstaben, Zuelen, Bindestriche an Unterstriche. Mussen mat engem Buchstaben oder Zuel ufänken.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Profilen sichen...',
    loading: 'Profilen läit...',
    newProfile: 'Nei Profil',
    allProfiles: 'All Profilen',
    showAllProfiles: 'All Profilen weisen',
    switchToProfile: name => `Wäxelen op ${name}`,
    manageProfiles: 'Profilen verwalten…',
    actionsFor: name => `Aktiounen fir ${name}`,
    color: 'Faarf…',
    colorFor: name => `Faarf fir ${name}`,
    setColor: color => `Faarf setzen ${color}`,
    autoColor: 'Automatesch',
    noProfiles: 'Noch keng Profilen.',
    selectPrompt: 'Wielt e Profil fir seng Detailer ze kucken.',
    refresh: 'Profilen aktualiséieren',
    refreshing: 'Profilen aktualiséieren',
    default: 'Standard',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Umwelt',
    defaultBadge: 'Standard',
    rename: 'Umbenennen',
    renameMenu: 'Umbenennen…',
    editSoul: 'Editéieren SOUL.md…',
    copySetup: 'Setup kopéieren',
    copying: 'Kopéieren...',
    modelLabel: 'Modell',
    skillsLabel: 'Fäegkeeten',
    notSet: 'Net festgeluecht',
    soulDesc: "Den System-Prompt an d'Persona-Instruktioune sinn an dësem Profil integréiert.",
    soulOptional: 'Optional',
    soulPlaceholder: mode => `De System-Prompt / Persona fir dëst Profil.
Lassen et eidel fir den ${mode} Standard ze behalen.`,
    soulPlaceholderCloned: 'Klonéiert',
    soulPlaceholderEmpty: 'leeg',
    unsavedChanges: 'Ännerungen net gespäichert',
    loadingSoul: 'Lueden SOUL.md...',
    emptySoul: "Leeg SOUL.md â€” fänkt un, d'Persona ze schreiwen...",
    saving: 'Späicheren...',
    saveSoul: 'Speicheren SOUL.md',
    deleteTitle: 'Profil läschen?',
    deleteDescPrefix: 'Dëst läscht',
    deleteDescMid: "an d'seine",
    deleteDescSuffix: 'directory. Dëst kann net rëmmen.',
    deleting: 'Läschen...',
    createDesc: 'Profillen sinn eigenständeg OpenAmer-Umfeld: separéierten Konfiguratioun, Fäegkeeten an SOUL.md.',
    nameLabel: 'Numm',
    cloneFrom: 'Klone vun',
    cloneFromNone: 'Keng (looss leer)',
    cloneFromDesc: 'Kopéiert Konfiguratioun, Fäegkeeten an SOUL.md vum ausgewielten Quellprofil.',
    cloneFromDefault: 'Klone vum Standard',
    cloneFromDefaultDesc: 'Kopéiert Konfiguratioun, Fäegkeeten an SOUL.md vun Ärem Standardprofil.',
    invalidName: hint => `Ongëltegen Numm. ${hint}`,
    nameRequired: 'Numm ass erfuerderlech.',
    creating: 'Erstellen...',
    createAction: 'Profil erstellen',
    renameTitle: 'Profil ëmbenennen',
    renameDescPrefix: 'Umbenennen aktualiséiert den Profilverzeechnesche a all Wrapper-Skripten an',
    renameDescSuffix: '.',
    newNameLabel: 'Nei Numm',
    renaming: 'Umbenennen...',
    created: 'Profil erstellt',
    renamed: 'Profil ëmbenannt',
    deleted: 'Profil geläscht',
    setupCopied: 'Setup-Befehl kopéiert',
    soulSaved: 'SOUL.md gespäichert',
    failedLoad: 'Profilen konnten net gelueden ginn',
    failedDelete: 'Profil konnt net geläscht ginn',
    failedCopy: 'Setup-Kommando konnt net kopéiert ginn',
    failedLoadSoul: 'Feeler beim Luede vu SOUL.md',
    failedSaveSoul: 'Feeler beim Späichere vu SOUL.md',
    failedCreate: 'Feeler beim Uleeë vum Profil',
    failedRename: 'Feeler beim Ëmbenennen vum Profil'
  },
  cron: {
    close: 'Cron zoumaachen',
    title: 'Geplangt Jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron-Jobs sichen...',
    loading: 'Cron-Jobs lueden...',
    states: {
      enabled: 'Aktivéiert',
      scheduled: 'Geplangt',
      running: 'Leeft',
      paused: 'Pauséiert',
      disabled: 'Desaktivéiert',
      error: 'Feeler',
      completed: 'Ofgeschloss'
    },
    deliveryLabels: {
      local: 'Dësen Desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-Mail'
    },
    scheduleLabels: {
      daily: 'All Dag',
      weekdays: 'Wochentage',
      weekly: 'Wochlech',
      monthly: 'Monateslech',
      hourly: 'Stonnlech',
      'every-15-minutes': 'All 15 Minut',
      custom: 'Echteger'
    },
    scheduleHints: {
      daily: 'All Dag um 9:00 AM',
      weekdays: 'Méindeg bis Donnertag um 9:00 AM',
      weekly: 'All Méindeg um 9:00 AM',
      monthly: 'Den éischte Dag vun allem Mount um 9:00 AM',
      hourly: 'Am Ufank vun aller Stonnen',
      'every-15-minutes': 'All 15 Minut',
      custom: 'Cron-Syntax oder natierlech Sprooch'
    },
    days: {
      '0': 'Sonntag',
      '1': 'Méindeg',
      '2': 'Dënschdeg',
      '3': 'Mëttwoch',
      '4': 'Donneschdeg',
      '5': 'Freideg',
      '6': 'Sonnabend',
      '7': 'Sonndeg'
    },
    dayFallback: value => `Dag ${value}`,
    everyDayAt: time => `Jeden Dag ëm ${time}`,
    weekdaysAt: time => `Kierwersdeeg ëm ${time}`,
    everyDayOfWeekAt: (day, time) => `Jeden ${day} ëm ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monatlech am Dag ${dayOfMonth} ëm ${time}`,
    topOfHour: 'Am Ufank vun all Stonn',
    everyHourAt: minute => `All Stonn ëm :${minute}`,
    newCron: 'Nei Cron',
    emptyDescNew:
      "Planen e Prompt fir op enger Cron-Expression auszehuelen. OpenAmer wäert et ausféieren an d'Resultater an d'Zil, déi Dir wielt, ugeliefere.",
    emptyDescSearch: 'Probéiert eng méi grouss Sich-Fro.',
    emptyTitleNew: 'Nach keng geplangten Jobs',
    emptyTitleSearch: 'Keng Resultater',
    last: 'Leschten:',
    next: 'Nächst:',
    noRuns: 'Nach keng Ausféierung',
    manage: 'Verwalten',
    showRuns: 'Ausféierungen weisen',
    hideRuns: 'Ausféierungen verstoppen',
    runHistory: 'Ausféierungsgeschicht',
    actionsFor: title => `Aktiounen fir ${title}`,
    actionsTitle: 'Cron-Job-Aktionen',
    resume: 'Cron weiderféieren',
    pause: 'Cron pauséieren',
    resumeTitle: 'Weiderféieren',
    pauseTitle: 'Pauséieren',
    triggerNow: 'Elo ausléisen',
    edit: 'Cron beaarbechten',
    deleteTitle: 'Cron-Job läschen?',
    deleteDescPrefix: 'Dëst läscht',
    deleteDescSuffix: 'permanent. Et wäert direkt ophalen.',
    deleting: 'Läschen...',
    resumed: 'Cron erëm aktivéiert',
    paused: 'Cron pauséiert',
    triggered: 'Cron ausgeléist',
    deleted: 'Cron geläscht',
    created: 'Cron erstallt',
    updated: 'Cron aktualiséiert',
    failedLoad: 'Feeler beim Luede vun Cron-Jobben',
    failedUpdate: 'Feeler beim Aktualiséiere vum Cron-Job',
    failedTrigger: 'Feeler beim Ausléise vum Cron-Job',
    failedDelete: 'Feeler beim Löschen vum Cron-Job',
    failedSave: 'Feeler beim Späicheren vum Cron-Job',
    editTitle: 'Cron-Job änneren',
    createTitle: 'Nei Cron-Job',
    editDesc: 'Plang, Prompt oder Ausgabeziel aktualiséieren. Ännerungen ginn beim nächst Ausféierung angewandt.',
    createDesc: "Prompt automatisch ausféieren. Benotze Cron-Syntax oder eng natierlech Fraas wéi 'alle 15 Minutten'.",
    nameLabel: 'Numm',
    namePlaceholder: 'Mëttesbriefing',
    promptLabel: 'Ufro',
    promptPlaceholder: 'Zesummefaassen meng ongeleesene Slack-Threads an email mir déi héichste 5...',
    frequencyLabel: 'Frequenz',
    deliverLabel: 'Liefer an',
    deliverNeedsHomeChannel: 'Setze e Heemechs Kanal als éischt',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global Modell)',
    customScheduleLabel: 'Perséinlech Plang',
    customPlaceholder: '0 9 * * * oder Wochentag um 9 Uhr',
    customHint: "Cron-Expression, oder Fraas wéi 'alle Stonn' oder 'Wochentag um 9 Uhr'.",
    optional: 'Fakultativ',
    promptRequired: 'Prompt ass erfuerderlech.',
    promptScheduleRequired: 'Ufro an Zäitplang si verpflichtend.',
    scheduleRequired: 'Planung erfuerderlech.',
    scriptOnlyEditHint: 'Script-Only Job (keng AI Prompt). Job-ID:',
    saveChanges: 'Ännerungen späicheren',
    createAction: 'Cron erstelle',
    tabs: {
      jobs: 'Jobben',
      blueprints: 'Plänen'
    },
    blueprints: {
      tab: 'Plänen',
      startFrom: 'Start vum',
      custom: 'Echtegerächt',
      subtitle: 'Fäerdeg Automatiséierungen',
      dialogDesc: 'Details ausfillen an plangt et.',
      scheduleIt: 'Plangt et',
      scheduling: 'Plangung...',
      scheduled: 'Blueprint geplangt',
      loading: 'Plänen lueden...',
      failedLoad: 'Feeler beim Lueden vun den Plänen',
      emptyTitle: 'Keng Plänen disponibel',
      emptyDesc: 'Keng Automatiséierungsplänen op dësem Backend disponibel.'
    },
    runOk: 'Alles klar',
    runFailed: 'Feeler'
  },
  artifacts: {
    search: 'Artefakter sichen...',
    refresh: 'Artefakter erneit',
    refreshing: 'Artifikater aktualiséieren',
    indexing: 'Rezent Sessioun-Artifikater indexéieren',
    tabAll: 'Alles',
    tabImages: 'Biller',
    tabFiles: 'Dateien',
    tabLinks: 'Linken',
    noArtifactsTitle: 'Keng Artifikater fonnt',
    noArtifactsDesc: 'Generéiert Biller an Datei-Uusproen weisen sech hei, wann Sessiounen se produzéieren.',
    failedLoad: 'Artifikater konnten net gelueden ginn',
    openFailed: 'Offen huet gescheitert',
    itemsImage: 'Biller',
    itemsLink: 'Links',
    itemsFile: 'Dateien',
    itemsGeneric: 'Objekter',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} vun ${total}`,
    goToPage: (itemLabel, page) => `Geh op d'Seite ${itemLabel} ${page}`,
    colTitleLink: 'Linktitel',
    colTitleFile: 'Numm',
    colTitleDefault: 'Titel / Numm',
    colLocationLink: 'URL',
    colLocationFile: 'Pfad',
    colLocationDefault: 'Plaz',
    colSession: 'Sessioun',
    kindImage: 'Bild',
    kindFile: 'Datei',
    kindLink: 'Länk',
    chat: 'Gespréich',
    copyUrl: 'URL kopéieren',
    copyPath: 'Pfad kopéieren'
  },
  sidebar: {
    nav: {
      'new-session': 'Nei Sessioun',
      skills: 'Fäegkeeten',
      messaging: 'Message',
      artifacts: 'Artefakter'
    },
    searchAria: 'Sessiounen sichen',
    searchPlaceholder: 'Sessiounen sichen…',
    clearSearch: 'Sich leeschten',
    noMatch: query => `Keng Sessions passen op "${query}".`,
    results: 'Resultater',
    pinned: 'Pinn',
    sessions: 'Sessiounen',
    cronJobs: 'Cron Jobs',
    groupAriaGrouped: 'Sessiounen als eng Lëscht weisen',
    groupAriaUngrouped: 'Sessiounen no Aarbechtsberäich gruppéieren',
    showProjects: 'Projete weisen',
    showSessions: 'Sessiounen weisen',
    groupTitleGrouped: 'Sessiounen entgruppéieren',
    groupTitleUngrouped: 'No Aarbechtsberäich gruppéieren',
    allPinned: 'Alles hei ass pinnéiert. Entpinnéiert e Chat fir et an de rezenten ze weisen.',
    shiftClickHint: 'Shift-Klick op e Chat fir ze pinnéieren',
    noWorkspace: 'Kee Aarbechtsberäich',
    noProject: 'Kee Projet',
    projectEmpty: 'Nach keng Sessiounen',
    noSessions: 'Nach keng Sessiounen',
    projects: {
      sectionLabel: 'Projete',
      newButton: 'Neie Projet',
      createTitle: 'Neie Projet',
      createDesc: 'Nennt en Aarbechtsberäich a füügt een oder méi Ordner derbäi.',
      renameTitle: 'Projet ëmbenennen',
      addFolderTitle: 'Folder bäitreiwen',
      namePlaceholder: 'Bsp. Skunkworks',
      foldersLabel: 'Folder',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Wéi ass dësen Projet? (gespäichert op IDEA.md)',
      ideaGenerate: 'Idee generéieren',
      ideaGenerating: 'Generéieren…',
      ideaShuffle: 'Template mischen',
      noFolders: 'Keng Folder bäigefüügt',
      addFolder: 'Folder bäitreiwen',
      primaryBadge: 'primär',
      removeFolder: 'Entfernen',
      create: 'Erstellen',
      menu: 'Projet-Aktionen',
      menuRename: 'Umbenennen',
      menuAppearance: 'Ausgesinn',
      noColor: 'Keng Faarf',
      menuAddFolder: 'Folder bäitreiwen',
      menuSetActive: 'Aktiv setzen',
      menuDelete: 'Läschen',
      reveal: 'Am Ordner weisen',
      copyPath: 'Pad kopéieren',
      removeFromSidebar: 'Vu der Säitleiste verstoppen',
      createFailed: 'Konnt de Projet net erstellen',
      staleBackend:
        'Aktualiséiert den OpenAmer-Backend fir Projeten ze erstellen — Äre Backend ass méi al wéi dës Desktop-App (Settings → Updates → Backend).',
      deleteConfirm:
        'Dëst läscht de gespäicherte Projet aus OpenAmer. Dateien, Git-Repos an Worktrees bleiwen onberéiert.',
      startWork: 'Neie Worktree',
      newWorktreeTitle: 'Neie Worktree',
      newWorktreeDesc: 'Numm de Branch fir dëse Worktree.',
      branchPlaceholder: 'z.B. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branchen sichen...',
      baseBranchNone: 'Keng Branchen fonnt',
      startWorkFailed: 'Konnt Worktree net erstellen',
      convertBranch: 'En Branch konvertéieren...',
      convertBranchTitle: 'En Branch konvertéieren',
      convertBranchDesc: 'Opmaachen ausgecheckte Branchen, oder erstelle e Worktree fir e fräie Branch.',
      convertBranchPlaceholder: 'Branchen sichen...',
      convertBranchInstead: 'En existente Branch konvertéieren',
      branchOpenExisting: 'opmaachen',
      branchSwitchHome: 'Heem wiesselen',
      branchCreateWorktree: 'neie Worktree',
      branchesLoading: 'Branchen ginn gelueden...',
      noBranches: 'Keng Branchen fonnt',
      removeWorktree: 'Worktree ewechhuelen',
      removeWorktreeFailed: 'Konnt Worktree net ewechhuelen (net committéiert Ännerungen?)',
      removeWorktreeConfirm:
        "Ewechhuelen et vu git (läscht de Worktree-Ordner; de Branch bleift), oder verstopp nëmmen d'Zeil aus der Sidebar a léisst de Worktree op der Plack.",
      removeWorktreeDirty:
        "Dëse Worktree huet net committéiert Ännerungen. Force-ewechhuelen et (verwirft dës Ännerungen), oder verstopp nëmmen d'Zeil a behal et op der Plack.",
      forceRemove: 'Force-ewechhuelen',
      enter: label => `Opméien ${label}`,
      reorder: label => `Nei bestëmmen ${label}`,
      toggle: label => `Schalt ${label} Sessions`,
      back: 'All Projeten'
    },
    newSessionIn: label => `Nei Session an ${label}`,
    showMoreIn: (count, label) => `Wéi ${count} méi an ${label}`,
    loading: 'Lueden...',
    loadMore: 'Méi lueden',
    loadCount: step => `Lueden ${step} méi`,
    row: {
      pin: 'Pinnen',
      unpin: 'Unpinnen',
      copyId: 'ID kopéieren',
      export: 'Exportéieren',
      branchFrom: 'Branche',
      rename: 'Ëmbenennen',
      archive: 'Archivéieren',
      newWindow: 'Neit Fënster',
      hideTabBar: 'Tabbar verstoppen',
      openInNewTab: 'Am neien Tab opmaachen',
      openInSplit: 'Am Split opmaachen',
      copyIdFailed: 'Konnt Sessioun-ID net kopéieren',
      actionsFor: title => `Aktiounen fir ${title}`,
      sessionActions: 'Session Aktiounen',
      sessionRunning: 'Session leeft',
      needsInput: 'Braucht Är Input',
      waitingForAnswer: 'Waart op Är Äntwert',
      finishedUnread: 'Fäerdeg — ongelies',
      backgroundRunning: 'Hannergrondtask leeft',
      handoffOrigin: platform => `Geleit vun ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Ëmbenannt',
      renameFailed: 'Ëmbenennen fehlgeschloen',
      renameTitle: 'Session ëmbenennen',
      renameDesc: 'Gëff dësem Chat een erënnerbaren Titel. Looss eidel fir ze läschen.',
      untitledPlaceholder: 'Session ouni Titel',
      untitledChat: id => `Gespréich ${id}`,
      ageNow: 'elo',
      ageDay: 'D',
      ageHour: 'St',
      ageMin: 'Min'
    },
    dateDivider: {
      today: 'Haut méi fréi',
      yesterday: 'Gëschter',
      thisWeek: 'Méi fréi dës Woch',
      lastWeek: 'Lescht Woch',
      thisMonth: 'Méi fréi dëse Mount'
    }
  },
  composer: {
    message: 'Noriicht',
    wakingProfile: profile => `Wësschen ${profile} op...`,
    placeholderStarting: 'OpenAmer start...',
    placeholderReconnecting: 'Erneit verbannen mat OpenAmer…',
    placeholderFollowUp: 'Nachkierchen schécken',
    newSessionPlaceholders: [
      'Wat bauen mir?',
      'Gitt OpenAmer eng Aufgab',
      'Wat ass op Ärem Gëschter?',
      'Beschreift wat Dir braucht',
      'Wat sollt mir behandelen?',
      'Fro eppes',
      'Start mat engem Zil'
    ],
    followUpPlaceholders: [
      'Schéckt eng Follege',
      'Füügt méi Kontext bäi',
      "Verfeinere d'Ufuerderung",
      'Wat ass als nächst?',
      'Halt et weider',
      'Dréckt et weider',
      'Adjustéieren oder weiderhuelen'
    ],
    startVoice: 'Sprachgespréich starten',
    queueMessage: "Message an d'Wartelëscht",
    steer: 'Aktuell Ausféierung lenken',
    stop: 'Stopp',
    send: 'Schécken',
    speaking: 'Spréchen',
    transcribing: 'Transkribéieren',
    thinking: 'Denken',
    muted: 'Stumm',
    listening: 'Luess',
    muteMic: 'Mikrofon stumm',
    unmuteMic: 'Mikrofon entstumm',
    stopListening: 'Luess stoppen an schécken',
    stopShort: 'Stopp',
    endConversation: 'Sprachgespréich beenden',
    endShort: 'Enn',
    stopDictation: 'Dictatioun stoppen',
    transcribingDictation: 'Transkriptioun vun Diktat',
    voiceDictation: 'Stëmmdiktat',
    speakReplies: 'Äntwerten haart liesen',
    stopSpeakingReplies: 'Stopp, Äntwerten haart ze liesen',
    lookupLoading: 'Sichen...',
    lookupNoMatches: 'Keng Treffer.',
    lookupTry: 'Versich',
    lookupOr: 'oder',
    commonCommands: 'Allgemeng Kommandoen',
    hotkeys: 'Schnelltiesten',
    helpFooter: 'öffnet de ganze Panel · Backspace schléisst',
    commandDescs: {
      '/help': 'komplett Lëscht vun Kommandoen + Schnelltiesten',
      '/clear': 'eng nei Sëtzung starten',
      '/resume': 'eng vireg Sëtzung weiderféieren',
      '/details': 'Transkript-Detailgrad kontrolléieren',
      '/copy': 'Selektioun oder lescht Assistent-Noriicht kopéieren',
      '/quit': 'OpenAmer verloossen'
    },
    hotkeyDescs: {
      'composer.mention': 'Dateien, Dossieren, URLen, git referenzéieren',
      'composer.slash': 'Slash-Kommandopalette',
      'composer.help': 'Dës Schnellhëllef (läschen fir ewechzehuelen)',
      'composer.sendNewline': 'schécken · Shift+Enter fir neie Zeil',
      'composer.sendQueued': 'schécken nächsten geplangt Ronn',
      'keybinds.openPanel': 'all Tastaturkierzel',
      'composer.cancel': 'popover ferméien · Run ofbriechen',
      'composer.history': 'Popover zréck / Geschicht'
    },
    attachUrlTitle: 'URL bäifügen',
    attachUrlDesc: "OpenAmer holt d'Säit a bäidréit als Kontext fir dësen Ronn.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Bäidréit den komplette URL, z.B.',
    attach: 'Bäifügen',
    queued: count => `${count} An der Schlaang`,
    queuedPaused: count => `${count} An der Schlaang — pauséiert`,
    attachmentOnly: 'Bäifügen nëmmen',
    emptyTurn: 'Leere Ronn',
    attachments: count => `${count} Anhang${count === 1 ? '' : 's'}`,
    editingInComposer: 'Editéierung am Komponist',
    editingQueuedInComposer: 'Editéierung vum geplangt Ronn am Komponist',
    queueEdit: 'Editéieren',
    queueSendNext: 'Nächst',
    queueSend: 'schécken',
    queueDelete: 'Läschen',
    queueResume: 'Weiderhuelen',
    queueResumeTip: "Pauséiert duerch Stop — weiderhuelen d'geplangt Ronn ze schécken",
    queueStuckTitle: 'Message an der Queue net geschéckt',
    queueStuckBody:
      'Eng an der Queue geplazte Reaktioun huet nach ëmmer net geschéckt. Et ass nach ëmmer an der Queue — probéiert et nach eng Kéier ze schécken.',
    previewUnavailable: 'Vorschau net verfügbar',
    previewLabel: label => `Virschau ${label}`,
    couldNotPreview: label => `Konnte net previewen ${label}`,
    removeAttachment: label => `Entfernen ${label}`,
    dictating: 'Diktéieren',
    preparingAudio: 'Audio bereet',
    speakingResponse: 'Antwort schwätzen',
    readingAloud: 'Liest aus',
    themeSuggestions: 'Desktop-Theme Vorschléi',
    noMatchingThemes: 'Keng passende Themes.',
    themeTryPre: 'Versuch',
    themeTryPost: '.',
    attachLabel: 'Béifügen',
    files: 'Dateien…',
    folder: 'Ordner…',
    images: 'Biller…',
    pasteImage: 'Bild iwwerschécken',
    url: 'URL…',
    promptSnippets: 'Prompt-Snippets…',
    tipPre: 'Tipp: tippt',
    tipPost: 'fir Dateien inline ze referenzéieren.',
    snippetsTitle: 'Prompt-Ausschnëtter',
    snippetsDesc: 'Wiel e Start-Prompt fir an de Composer ze setzen.',
    dropFiles: 'Fichieren erofzéien fir unzehänken',
    dropSession: 'Erofzéien fir dëse Chat ze verlinken',
    snippets: {
      codeReview: {
        label: 'Code-Review',
        description: 'Prüf déi aktuell Ännerung op Regressiounen, vergiess Randfäll a fehlend Tester.',
        text: 'Kuckt wgl. dëst op Bugs, Regressiounen a fehlend Tester.'
      },
      implementationPlan: {
        label: 'Implementatiounsplang',
        description: 'Skizzéier eng Approche ier de Code ugefaasst gëtt, fir den Diff fokusséiert ze halen.',
        text: 'Maacht wgl. e kompakten Implementatiounsplang ier de Code geännert gëtt.'
      },
      explainThis: {
        label: 'Erkläert dëst',
        description: "Gitt duerch wéi de gewielte Code funktionnéiert a linkt op d'Schlësseldateien.",
        text: "Erkläert wgl. wéi dëst funktionnéiert a weist op d'Schlësseldateien."
      }
    },
    promptLab: {
      title: 'Prompt-Lab',
      description: 'Sich, no Thema sich oder Är Prompt späicheren.',
      searchPlaceholder: 'Prompts fanne',
      saved: 'Gespäichert Prompts',
      savedEmpty: 'Nach keng gespäichert Prompts',
      topicsTitle: 'Themen',
      showLess: 'Manner weisen',
      showMore: 'Méi weisen',
      filterAll: 'Alles',
      filterCore: 'OpenAmer',
      filterOwn: 'Mäin',
      empty: 'Kee Prompt passt',
      emptyHint: "Wielt en anescht Thema oder läsch d'Sichering.",
      newPrompt: 'Neien Prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompt-Text mat [Platzhaltern]',
      savePrompt: 'Prompt späicheren',
      cancelPrompt: 'Ofbriechen',
      bookmark: 'Prompt als Lesezämmert späicheren',
      unsavePrompt: 'Lesezämmert ewechmaachen',
      removePrompt: 'Prompt läschen',
      suggestedByCore: 'Vun OpenAmer virgeschloen',
      createdByYou: 'Vun dir ugestallt',
      insertHint: 'op eng Prompt setzt hien an de Composer',
      topics: {
        analyze: 'Analyséieren',
        ask: 'Froen',
        assist: 'Hëllefen',
        followUp: 'Nofolleg',
        code: 'Code',
        create: 'Erschaffen',
        edit: 'Beaarbeiten',
        learn: 'Léieren',
        optimize: 'Optiméieren',
        personalize: 'Personaliséieren',
        prepare: 'Virbereeden',
        troubleshoot: 'Feeler diagnostizéieren'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vergleicht AI-ënnerstützt Analyse mat manueller Analyse fir [purpose]: Stärken, blind Flecken a wéi eng Method wann wéi hannerneescht.',
          title: 'AI mat manueller Analyse vergleichen'
        },
        'compare-options': {
          body: 'Pro an Contra vun [Option A] an [Option B] fir [project] no dee selwechte Kriterien opzielen, dann eng Recommendatioun mat der Begrënnung ginn.',
          title: 'Optiounen A a B ofwägen'
        },
        'compare-history': {
          body: 'Vergleicht, wéi [projects or approaches] iwwer [time range] ofgespiellt huet, a zitt de Lessonen eraus, déi nach ëmmer gëlten.',
          title: 'Viregte Leeschtung vergleichen'
        },
        'summarize-differences': {
          body: 'Summéiert déi wichtegst Differenzen tëscht [tool 1] an [tool 2] fir [use case] an enger Tabell: Funktionalitéit, Käschten, Effort, Risiko.',
          title: 'Tool-Differenzen summéieren'
        },
        'root-cause': {
          body: 'Analyséiert [symptom] a trennt déi fundamental Ursach vum Nebenefekt. Nennt fir all Hypothes déi Prëfung, déi se géi falsifizéiert.',
          title: 'Ursach vum Symptom trennen'
        },
        'measure-claim': {
          body: "Meng Behaaptung ass [claim]. Definéiert déi exakt Moossnam, déi se beweist oder géi widerleegt, dann laaft se aus a bericht d'Zuel.",
          title: 'Behaaptung an eng Moossnam ëmwandelen'
        },
        'clarify-scope': {
          body: "Ier Dir [task] ëmsetzt, froet mech déi fënf Froen, déi d'Design am meeschte verännereen.",
          title: 'Ier Dir baut, kläert'
        },
        'challenge-assumptions': {
          body: 'Lëst all Annahmen, déi dëse Plang iwwer [area] mécht. Markéiert, wéini dëi verifizéiert sinn a wéini si Vermutung sinn.',
          title: 'Verborgen Annahmen opdecken'
        },
        'whats-missing': {
          body: "Wat feelt hei fir [goal] als erledigt ze bezeechnen? Nennt d'Lücken an Beleg, Tests, Dokumentatioun an Fehlerbehandlung getrennt.",
          title: 'Wat feelt nach'
        },
        'decision-record': {
          body: 'Schreiwt e kuerz Entscheidungsprotokoll fir [decision]: Kontext, consideréiert Optiounen, Entscheedung, Konsequenzen a wat et géig engem géin géi.',
          title: 'Entscheidungsprotokoll schreiwen'
        },
        'second-opinion': {
          body: 'Handelt als skeptescher Reviseur vun [plan or code]. Wou wiert Dir wëetten, datt et éischt brëcht, a wat ass déi gëschtenne Schutz dofir?',
          title: 'Eng zweet Meining hunn'
        },
        'plan-my-day': {
          body: "Sortéiert d'oppen Aarbecht an dësem Projet no Impakt a wielt déi dräi Saachen, déi ech hinn soll maachen, mam Grond fir jiddereen.",
          title: 'Plann mäin Dag'
        },
        'summarize-thread': {
          body: 'Fass dës Konversatioun zesumm: geholfene Entscheedungen, oppen Froen a wat als nächstes geschitt. Haalt et ënner 150 Wierder.',
          title: 'Dësen Thread zesummefassen'
        },
        'draft-reply': {
          body: 'Entwerft eng Äntwert op [message] a menger Stimm: kuerz, faktisch, ouni Fëllwörter. Nennt déi een Saach, déi ech nach vun hinnen brauch.',
          title: 'Eng Äntwert entwerfen'
        },
        checklist: {
          body: 'Wandelt [goal] an eng ordonnéierte Checkliste mat engem Verifikationsschritt pro Punkt, sou datt näischt ouni Beleg als erledigt markéiert ka ginn.',
          title: 'Dëst an eng Checkliste wandelen'
        },
        'meeting-notes': {
          body: 'Wandelt dës Notizen an Aktiounspunkter mat Verantwortlichem a nächste Schritt, a listet dann, wat nach unentscheed ass.',
          title: 'Notizen an Aktiounen'
        },
        'resume-work': {
          body: 'Lies de aktuellen Zoustand vun dësem Projet a soe mir genee wou mir gestopp huet, wat verifizéiert ass, a wat de een nächste Schritt ass.',
          title: 'Wou mir gestopp huet weiderfuëren'
        },
        'find-open-todos': {
          body: 'Sich dësem Projet no TODO, FIXME a hallefäerdeg Codeweeër, a rankéiert si dann no Risiko, wann si sou bleiwen.',
          title: 'Oppen Enn fanne'
        },
        'recap-session': {
          body: 'Fass déi lescht Sitzung iwwer [topic] zesumm: wat op der Disk zmouert ass, wat nëmmen behaapt gouf, a wat nach Prouf brauch.',
          title: 'Déi lescht Sitzung zesummefassen'
        },
        'catch-up-changes': {
          body: 'Weis mir, wat an dësem Repo zanter [date or commit] geännert ass, a trennt Verhaltsännerungen vun Refactorings a Formatéierung.',
          title: 'Ännerungen nacherfassen'
        },
        'restore-context': {
          body: 'Bau mäin Kontext fir [task] aus dem Repo an den Notizen op: wat et mécht, wéi et getest gëtt a wou et normalerwis brécht.',
          title: 'Mäin Kontext erëgenes'
        },
        'code-review': {
          body: 'Déi aktuell Ännerung op Regressionen, verloreene Randfälle a fehlend Tests iwwerproufen. Fonnden no Schweregrad berichten, mat Datei a Zeil.',
          title: 'Code-Review'
        },
        'implementation-plan': {
          body: 'Schrei virum Code e kuerzen Ëmsetzungsplan: Dateien, Reihenfolleg vun den Ännerungen, Risiken a wéi all Schritt verifizéiert gëtt.',
          title: 'Ëmsetzungsplan'
        },
        'explain-this': {
          body: 'Erklär, wéi dëst funktionnéiert, a weis mir op déi wichtegst Dateien: Entry-Point, Datenfluss an dee net offensichtlechen Deel.',
          title: 'Dësen Code erklären'
        },
        'write-tests': {
          body: "Schrei déi Tests, déi dëser Ännerung feelen, mat engem, dee virun der Fix feelerschlägt. Féier se aus a weis d'Output.",
          title: 'Déi feelend Tests schreiwen'
        },
        'find-bug': {
          body: 'Fonn eraus, firwat [symptom] geschitt. Formuléier eng Hypothes pro Kéier, beweis oder ëmzedéier se mat enger Moossnam, a méissert dann dee Code.',
          title: 'De Bug fannen'
        },
        'tighten-diff': {
          body: "Reduzéier dës Ännerung op dee klengsten Diff, dee d'Problem léist. List op, wat du aussloosse wëllt a firwat.",
          title: 'De Diff kleng halen'
        },
        'scaffold-feature': {
          body: 'Bau [feature] komplett op: Datenmodell, Entry-Point, Tests an Dokumentation. Nenn all Datei, déi du erstellst.',
          title: 'Eng Feature opbauen'
        },
        'write-readme': {
          body: 'Schrei e README fir dëst Projekt: wat et mécht, wéi een et start, wéi een et verifizéiert a déi bekannte Grenzen.',
          title: "D'README schreiwen"
        },
        'api-endpoint': {
          body: 'Füge en Endpoint fir [resource] bäi: Route, Validatioun, Fehlerfälle a e Test pro Fall. Hal dech un déi bestehend Muster.',
          title: 'En Endpoint bäisetzen'
        },
        'ui-component': {
          body: 'Bau [component] mat de bestehend Primitiven: Zoustänn fir Laden, eidel, Feeler a voll, plus Tastaturzougang.',
          title: 'Eng UI-Komponent bauen'
        },
        'sample-data': {
          body: "Generéier realistisch Beispillsdaten fir [entity]: 20 Zeilen, déi déi Randfälle weisen, déi d'UI muss iwwerstannen.",
          title: 'Beispillsdaten generéieren'
        },
        'rename-across': {
          body: "Benne [old name] an [new name] ëmmer, wou et benotzt gëtt, och an Tests, Dokumentatioun a Konfiguratioun. Weist d'Lëscht virun dem Änneren.",
          title: 'Ëmbenne an der ganzer Codebasis'
        },
        'extract-function': {
          body: "Zitt [block] an eng benannte Funktioun mat engem Test aus. Behuelt d'Verhalen identesch a soet, firwat de Numm richteg ass.",
          title: 'Eng Funktioun uszitt'
        },
        'migrate-api': {
          body: 'Migréier [call site] op [new API]. Lëscht all Verhalensofschiede a test each mat engem Test of.',
          title: 'Op déi nei API migréieren'
        },
        'update-deps': {
          body: "Aktualiséier [dependency] op déi neiest kompatibel Versioun, féier d'Checks aus a bericht, wat gebrochen ass, mat dem Diff, dee et gefixert huet.",
          title: 'Dependenzen aktualiséieren'
        },
        'format-pass': {
          body: 'Féier de Formatter op [path] als e separéte Commit aus, sou datt déi nächst echt Ännerung liestbar ass. Beweis, datt de Diff nëmmen Formatéierung ass.',
          title: 'Nëmmen-Formatéierung-Duerchgang'
        },
        'tour-codebase': {
          body: 'Gëtt mir eng Lëschtungstour dëser Codebasis: déi fënnef Dateien, déi dat meeschcht erklären, an der riichter Uerdnung, mat engem Saz pro Datei.',
          title: "Tour duerch d'Codebasis"
        },
        'teach-concept': {
          body: 'Leier mir [concept], ausgehend vun dem, wat ech schonn iwwer [related thing] weess, mat engem ausgearbeitete Beispill an enger Fal.',
          title: 'Leier mir de Konzept'
        },
        'trace-dataflow': {
          body: 'Verfolleg [value] vun wou et an de System kënnt bis wou et gespäichert a gerendert gëtt. Nenn all Schrëtt mat Datei a Funktioun.',
          title: 'Verfolleg de Datenfloss'
        },
        'quiz-me': {
          body: 'Quizt mech iwwer [topic] mat fënnef Froen, déi méi komplizéiert ginn, an erklär dann déi, déi ech net kannt.',
          title: 'Quizt mech'
        },
        'reading-list': {
          body: 'Gëtt mir eng kuerz Lëschtungslëscht iwwer [topic]: éischt Primärquellen, fir jiddere wat et beantworteet a wat et net beantworteet.',
          title: 'Eng Lëschtungslëscht zesummestellen'
        },
        'profile-hotpath': {
          body: "Profiléier [path or function] a nenn déi drëi gréisste Käschten mat Zuelen. Ännert näischt, bis d'Moossung widderhoolt gëtt.",
          title: 'Profiléier de wäermste Codewee'
        },
        'reduce-tokens': {
          body: "Halb d'Tokenkäschte vun [prompt or request], ouni déi Deeler ze verlieren, déi d'Äntwert änneren. Weist virun an no.",
          title: 'Tokenkäschte halbieren'
        },
        'cache-plan': {
          body: 'Designt de Cache fir [call]: Schlëssel, Invalidatioun, Risiko vun Veraltéierung an de Test, dee beweist, datt keng Veralt-Lesung stattfënnt.',
          title: 'E Cache hinzufügen'
        },
        'query-tuning': {
          body: '[query] méi schnell maachen an de Plang virun an no ëm dësen weisen. Wann de Plang sech net ännert, dat soen an stoppen.',
          title: "D'Query optiméieren"
        },
        'bundle-size': {
          body: 'Erklären, wat [bundle] ëm [size] méi grouss gemaach huet, an et ouni Verhaltsännerung ewechhuelen. Déi Gréisstendifferenz beweisen.',
          title: "D'Bundle verklengeren"
        },
        'set-tone': {
          body: 'Vun elo un an [tone, z.B. direkt a kuerz] antwoorten. Code a Commits op Englesch halen.',
          title: 'Den Ton setzen'
        },
        'set-format': {
          body: 'Zuerst mam Resultat antwoorten, dann höchstens dräi ënnerstëtzend Zeilen. Keng Virspann, keng Zesummefassung am Enn.',
          title: "D'Antwortformat setzen"
        },
        'define-boundaries': {
          body: 'Déi Regele fir dëst Projet erinnieren: ëmmer [do this], niets [do that]. Si applizéieren ouni nach eng Kéier ze fragen.',
          title: 'Maachen a Netmaachen definéieren'
        },
        'remember-context': {
          body: 'Dëst als dauerhaften Kontext späicheren: [fact]. An zukünftegt Sitzungen ouni ze fragen benotzen.',
          title: 'Dëse Kontext erinnieren'
        },
        'explain-my-style': {
          body: 'Meng lescht Message liesen a mengen Aarbechtsstyl an fënf Punkte beschreiwen, dann so mir so wat Dir sollt ännere, fir dësen ze passen.',
          title: 'Mengen Stil liesen'
        },
        'release-checklist': {
          body: "D'Release-Checklist fir [version] schreiwen: wat ass verifizéiert, wat gëtt ausgeliefert, wat gëtt ugesaggt, a wat ass de Rollback-Trigger.",
          title: 'Release-Checklist'
        },
        'migration-plan': {
          body: "De Migratiounsplan fir [change] schreiwen: d'Reihenfolg vun den Schrëtt, wat zweemol sëcher ka lafen, a wéi all Stuf verifizéieren.",
          title: 'Migratiounsplan'
        },
        'test-plan': {
          body: 'De Testplan fir [feature] schreiwen: déi wichteg Fälle, een Test pro Fall, a wéinen een Dir als éischt schreiwe wëlt.',
          title: 'Testplan'
        },
        'risk-register': {
          body: "D'Risiken vun [plan] oplisten, mat Warschînlechkeet, Impakt an dem gëschterste fréie Signal pro Risiko.",
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'De Rollback-Plan fir [change] schreiwen: exakt Schrëtt zréck, wat fir ze behalen ass, a wéi de Rollback funktionéiert hat beweisen.',
          title: 'Rollback-Plan'
        },
        'debug-repro': {
          body: "Baut d'klengste Reproduktioun vun [bug] a weist si d'Feeler. Keng Fix, ier d'Repro zuverlässig ass.",
          title: 'Eng Reproduktioun bauen'
        },
        'read-stacktrace': {
          body: 'Lies dësen Stack-Trace, nenn déi éischt Frame, déi zu eis gehéiert, a soen, wat fir engem Zoustand de Code war.',
          title: 'De Stack-Trace liesen'
        },
        'flaky-test': {
          body: "Fann eraus, firwat [test] onsécher ass: ass et Timing, deele Zoustand oder d'Ëmgebung? Bericht d'Beweiser, a fiert dann d'Ursaach.",
          title: 'Een onsécheren Test bándigen'
        },
        'env-diff': {
          body: "Vergleich d'Ëmgebung, wou [thing] funktionéiert, mat der, wou et feeler: Versiounen, Pather, Ëmgebungsvariablen, Berechtigungen.",
          title: 'Ëmgebunge vergläichen'
        },
        'recover-state': {
          body: 'Dësen Zoustand ass kaputt: [symptom]. Stelle fest, wat nach intakt ass, maach eng Sécherung, a reparéier dann mat engem verifizéierbare Schritt no dem aneren.',
          title: 'Een kaputten Zoustand recoveren'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenten',
    background: count => `${count} Hannergrond`,
    subagents: count => `${count} Ënneragent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Aufgaben ${done}/${total}`,
    running: 'Am Lafen',
    stop: 'Stopp',
    dismiss: 'Ewechhuelen',
    exit: code => `Ausgang ${code}`,
    coding: {
      title: 'Aarbechtsbaum',
      noBranch: 'Keng Branch',
      detached: 'Detachéiert',
      clean: 'Propper',
      changed: count => `${count} geännert`,
      ahead: count => `${count} viraus`,
      behind: count => `${count} hannendrun`,
      review: 'Préif',
      close: 'Zoumaachen',
      openChanges: 'Ännerungen opmaachen',
      openFile: 'Datei opmaachen',
      stage: 'Stagen',
      unstage: 'Entstagen',
      stageAll: 'All stagen',
      viewAsTree: 'Als Baum weisen',
      viewAsList: 'Als Lëscht weisen',
      revert: 'Rückginn',
      revertAll: 'All Rückginn',
      revertConfirm: "Ännerungen fir dës Datei verwerfen an d'Commit-Status erëmstellen? Dëst kann net zréckgeet ginn.",
      revertAllConfirm: "All Ännerungen verwerfen an d'Commit-Status erëmstellen? Dëst kann net zréckgeet ginn.",
      staged: 'Markéiert',
      noChanges: 'Keng Ännerungen',
      notRepo: 'Kee Git-Repository',
      noDiff: 'Keng Diff fir ze weisen',
      scopeUncommitted: 'Oncommittéiert',
      scopeBranch: 'Branche',
      scopeLastTurn: 'Lescht Tour',
      commit: 'Committéieren',
      commitAndPush: 'Committéieren & Pussen',
      commitPlaceholder: 'Meldung (⌘↵ fir ze committéieren)',
      generateCommitMessage: 'Generéier Commit-Meldung',
      stopGenerating: 'Stopp Generéieren',
      createPr: 'PR erstellen',
      openPr: 'PR opmaachen',
      ghMissing: 'Installéier de GitHub CLI (gh) a mell dech un fir PRs opzemaachen',
      agentShip: 'Frot OpenAmer fir e PR opzemaachen',
      agentShipPrompt:
        "Préif déi aktuell Ännerungen, committéier se mat enger kloerer konventioneller Commit-Message, pusch d'Branche an op e Pull Request.",
      newBranch: 'Nei Branche',
      branchOffFrom: base => `Nei Branch aus ${base}`,
      switchTo: branch => `Wechsel zu ${branch}`,
      switchFailed: branch => `Konnte net wechslen zu ${branch}`,
      worktrees: 'Aarbechtsbeem'
    }
  },
  updates: {
    stages: {
      idle: 'Preparéieren...',
      prepare: 'Preparéieren...',
      fetch: 'Eroflueden...',
      pull: 'Bal do...',
      pydeps: 'Fäerdeg maachen...',
      update: 'OpenAmer aktualiséieren...',
      rebuild: 'Desktop-App nei opbauen...',
      restart: 'OpenAmer gëtt erneit…',
      done: 'Update fäerdeg',
      manual: 'Update vum Terminal',
      guiSkew: 'Desktop-App aktualiséieren',
      error: 'Update pauséiert'
    },
    checking: 'Update gesicht…',
    checkFailedTitle: 'Update konnten net kontrolléiert ginn',
    tryAgain: 'Probéieren',
    notAvailableTitle: 'Update net verfügbar',
    unsupportedMessage: 'Dës Versioun kann sech net aus dem App aktualiséieren.',
    connectionRetry: 'Préiwen Är Verbindung a probéiert nach eng Kéier.',
    latestBody: "Dir benotzt d'leewe Versioun.",
    latestBodyBackend: "Den Backend laaft d'leewe Versioun.",
    allSetTitle: 'Alles iwwert',
    availableTitle: 'Nei Update verfügbar',
    availableBody: 'Eng nei Versioun vun OpenAmer ass bereet fir installéiert ze ginn.',
    availableTitleBackend: 'Backend-Update verfügbar',
    availableBodyBackend: 'Eng neier Versioun vum verbannen OpenAmer-Backend ass bereet fir installéiert ze ginn.',
    availableBodyNoChangelog:
      'Eng neier Versioun ass bereet. Release-Notizen sinn fir dësen Installatiounstyp net verfügbar.',
    updateNow: 'Update elo',
    maybeLater: 'Vläit spéider',
    moreChanges: count => `+ ${count} méi Ännerungen${count === 1 ? '' : 's'} abegraff.`,
    manualTitle: 'Update vun Ärem Terminal',
    manualBody:
      'Dir hutt OpenAmer vun der Kommandozeil installéiert, dohier lafen Updates och do. Füügt dëst an Ären Terminal:',
    manualPickedUp: 'OpenAmer hëlt déi nei Versioun bei der nächster Start op.',
    guiSkewTitle: 'Desktop-App aktualiséieren',
    guiSkewBody:
      "De Backend gouf aktualiséiert, awer dëst Desktop-App-Package gouf net geännert. Update oder nei installéiert d'OpenAmer Desktop-App (Är AppImage / .deb / .rpm) fir se unzepassen.",
    copy: 'Kopéieren',
    copied: 'Kopéiert',
    done: 'Fäerdeg',
    applyingBody:
      'Den OpenAmer-Updater iwwerhëllt a sengem eegene Fënster a mécht OpenAmer automatesch nei op wann et fäerdeg ass. Bitt mécht OpenAmer net selwer nei op während dem Update.',
    applyingBodyBackend:
      'De Remote-Backend applizéiert den Update a wäert nei starten. OpenAmer verbënnt sech automatesch nei wann et zréck ass.',
    applyingClose: 'Dës Fënster wäert zoumaachen wärend den Update leeft, dann mécht OpenAmer vun selwer nei op.',
    errorTitle: 'Den Update ass net fäerdeg ginn.',
    errorBody: 'Keng Suerg — näischt verluer. Du kanns et elo nach eng Kéier probéieren.',
    notNow: 'Net elo',
    applyStatus: {
      preparing: 'Backend gëtt aktualiséiert...',
      pulling: 'Backend aktualiséiert...',
      restarting: "Backend startet nei fir d'Aktualiséierung ze lueden...",
      notAvailable: 'Keng Aktualiséierung verfügbar fir dëse Backend.',
      failed: 'Backend-Aktualiséierung fehlgeschlagen.',
      noReturn:
        "De Backend ass net zréck online. D'Update huet wahrscheinlech net vollgëschteg gemaach — kontrolléiert den Backend-Host."
    },
    appErrors: {
      updateLocked:
        "Update abbrëch: eng aner OpenAmer-Fënster oder e Terminal, deen openamer lauft, hält dës Installatioun op. Zoufen s' a probéiert nach eng Kéier.",
      updateFailed:
        "D'Update huet net vollgëschteg gemaach. Keng Probleemer — et gouf keng Daten verluer. Dir kënnt elo nach eng Kéier probéieren."
    }
  },
  install: {
    stageStates: {
      pending: 'Warte',
      running: 'Installéiere',
      succeeded: 'Fäerdeg',
      skipped: 'Übersprungen',
      failed: 'Feeler'
    },
    oneTimeTitle: 'OpenAmer brauch eng eng‑Zäit Installatioun',
    unsupportedDesc: platform =>
      `Automatesch Erststart-Installatioun ass noch op ${platform} net verfügbar. Oppen Terminal an d'Kommando ënnendrënner ausféieren, dann dës App erneit starten. Nächst Installatiounen skippen dësen Schéim.`,
    installCommand: 'Install‑Befeël',
    copyCommand: 'Befeël kopéieren',
    viewDocs: 'Install‑Dokumenter kucken',
    installTo: 'Wird installéieren op',
    retryAfterRun: 'Ech hunn et ausgefëllt — probéiert nach eng Kéier',
    setupChoiceTitle: 'OpenAmer Desktop opstellen',
    setupChoiceDesc:
      'Verbannen dësen App mat engem OpenAmer-Gateway, deen Dir scho ausfëllt, oder installéiert OpenAmer lokal op dësem Computer.',
    connectExistingTitle: 'Verbannen mat bestehendem OpenAmer',
    connectExistingShort: 'Bestehend verbannen',
    connectExistingDesc:
      'Benotzt e fäerdeg Backend mat engem Session‑Token oder Browser‑Sign‑In. Eng lokalt Installatioun gëtt net gestart.',
    installLocalTitle: 'Installéiert OpenAmer lokal',
    installLocalDesc: 'OpenAmer downloaden, Python-Umgebung erstelle, Backend op dësem Computer ausféieren.',
    localStartUnavailable:
      'Lokale Installatioun konnt net gestart ginn. OpenAmer Desktop erneit starten an probéieren et nach eng Kéier.',
    remoteSetupTitle: 'Verbannen mat bestehendem OpenAmer',
    remoteSetupDesc:
      'Gitt Är Gateway-URL ein. OpenAmer Desktop wäert feststellen, ob et e Token oder Browser-Login braucht.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: "Benotzt d'Basis-URL vum OpenAmer-Gateway, inklusiv https:// wann ferent.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-Authentifikatioun am Unerkennen...',
    probeError: 'Konnt dësen OpenAmer-Gateway net erreechen.',
    identityProvider: 'Ären Identitéitsprovider',
    authTitle: 'Authentifikatioun',
    authNeedsOauth: provider => `Mëss mat ${provider} anloggen ier Dir dësen Gateway test.`,
    authSignedIn: 'Browser-Login vollgënt.',
    connected: 'Verbannen',
    signIn: 'Login',
    signInWith: provider => `Mëss mat ${provider} anloggen`,
    enterUrlFirst: 'Gitt als éischt eng Gateway-URL ein.',
    signInIncomplete: "D'Login-Ofruff huet geschloss, ier d'Authentifikatioun vollgënt war.",
    tokenTitle: 'Sessioun-Token',
    tokenDesc: 'Kopéiert den Sessioun-Token aus der .env-Datei vum ferent Gateway.',
    pasteSessionToken: 'Sessioun-Token kopéieren',
    incompleteSignInTest: 'Login ier dësen OAuth-géierten Gateway testéiert.',
    incompleteTokenTest: 'Gitt e Sessiounstoken viru der Testung vun dësem Gateway.',
    testConnection: 'Verbindung testen',
    testSucceeded: (baseUrl, version) => `Verbonnen mat ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Uwendegen an erëm verbannen',
    backToSetup: 'Zréck',
    failedTitle: 'Installatioun gescheitert',
    settingUpTitle: 'OpenAmer Agent opstellen',
    finishingTitle: 'Fäerdeg maachen',
    failedDesc:
      "Een Installatiounsschritt hat gescheitert. Op Windows kann dat geschéien wann eng aner OpenAmer CLI oder Desktop-Instanz lafen. Stoppt all lafen OpenAmer-Instanzen, an probéiert nach eng Kéier. Kuckt déi Detailer ënnendrënner oder den Desktop-Log fir d'voll Transkript.",
    activeDesc:
      'Dëst ass eng eng-Eng-Setup. De OpenAmer Installer laadt Dépendenzen a konfiguriéiert Äre Maschinn. Nächst Léisungen skippen dësen Schéim.',
    progress: (completed, total) => `${completed} vun ${total} Schrëtt fäerdeg`,
    currentStage: stage => ` -- elo: ${stage}`,
    fetchingManifest: 'Installer Manifest halen...',
    error: 'Feeler',
    hideOutput: 'Installer Ausgab verstoppen',
    showOutput: 'Installer Ausgab weisen',
    lines: count => `${count} Linn${count === 1 ? '' : 's'}`,
    noOutput: 'Noch keng Ausgab.',
    cancelling: 'Annulléieren...',
    cancelInstall: 'Installatioun annulléieren',
    transcriptSaved: 'Voll Transkript gespäichert op',
    copiedOutput: 'Kopéiert!',
    copyOutput: 'Ausgab kopéieren',
    reloadRetry: 'Nei laden an probéieren'
  },
  onboarding: {
    headerTitle: 'Loosst eis dech mat OpenAmer Agent opriichten.',
    headerDesc: 'Verbann e Modell-Provider fir mat ze chatten. Déi meescht Optiounen ginn mat engem Klick.',
    preparingInstall:
      'OpenAmer ass um Enn vun der Installatioun. Dat dauert normalerweis manner wéi eng Minutt beim éischte Start.',
    starting: 'OpenAmer gëtt gestart...',
    lookingUpProviders: 'Providers ginn gesicht...',
    collapse: 'Zeklappen',
    otherProviders: 'Aner Provider',
    haveApiKey: 'Ech hunn en API-Schlëssel',
    chooseLater: 'Ech wielen e Provider méi spéit',
    recommended: 'Empfohlen',
    connected: 'Verbunden',
    featuredPitch: 'Een Abonnement, 300+ Frontier-Modeller — de recommandéierte Wee fir OpenAmer ze benotzen.',
    fireworksPitch: 'Direkt Modell API — Fireworks-gehostete Frontier-Modeller',
    openRouterPitch: 'Eng Schlëssel, honnerte Modeller — e gudde Standard',
    apiKeyOptions: {
      fireworks: {
        short: 'direkt Modell API',
        description: 'Direkten Zougang zu Modeller vu Fireworks AI.'
      },
      openrouter: {
        short: 'eng Schlëssel, vill Modeller',
        description: 'Hostt honnerte Modeller hannert enger Schlëssel. Gutt Standard fir nei Installatiounen.'
      },
      openai: {
        short: 'GPT-Klass Modeller',
        description: 'Direkten Zougang zu OpenAI Modeller.'
      },
      gemini: {
        short: 'Gemini Modeller',
        description: 'Direkt Zougang zu Google Gemini Modeller.'
      },
      xai: {
        short: 'Grok Modeller',
        description: 'Direkt Zougang zu xAI Grok Modeller.'
      },
      local: {
        short: 'Selbstgehostet',
        description:
          'Leit OpenAmer op e lokale oder selbsgehosteten OpenAI-kompatible Endpunkt (vLLM, llama.cpp, Ollama, etw.).'
      }
    },
    backToSignIn: 'Zréck op Login',
    getKey: 'Kritt eng Schlëssel',
    replaceCurrent: 'Ersetzt de aktuell Wäert',
    pasteApiKey: 'API Schlëssel iwwerschécken',
    localApiKeyPlaceholder: 'API Schlëssel (optional — nëmmen wann Äre Endpunkt en braucht)',
    couldNotSave: "Konnte d'Zertifikatioun net späicheren.",
    connecting: 'Verbannen',
    update: 'Aktualiséieren',
    flowSubtitles: {
      pkce: 'Opent Ären Browser fir ze loginen, an da dann hei weidergoen.',
      device_code: 'Opent eng Verifikatiouns Säit an Ärem Browser — OpenAmer verbënnt automatesch.',
      external: 'Login eng Kéier an Ärem Terminal, an da dann zréck op Chat.'
    },
    startingSignIn: provider => `Aumelden fir ${provider} gëtt gestart...`,
    verifyingCode: provider => `Ären Code mat ${provider} gëtt verifizéiert...`,
    connectedProvider: provider => `${provider} verbonnen`,
    connectedPicking: provider => `${provider} verbonnen. Standardmodell gëtt ausgewielt...`,
    signInFailed: 'Login huet gescheitert. Probéiert nach eng Kéier.',
    pickDifferentProvider: 'Wielt e andere Provider',
    signInWith: provider => `Umelden mat ${provider}`,
    openedBrowser: provider => `Mir hunn ${provider} an Ärem Browser opgepasst.`,
    authorizeThere: 'Autoriséiert OpenAmer dor.',
    copyAuthCode: 'Kopéiert den Autorisatiounscode a füügt en ënnen an.',
    pasteAuthCode: 'Autorisatiounscode afügen',
    reopenAuthPage: 'Autorisatiounssäit nei opmaachen',
    autoBrowser: provider =>
      `Mir hunn ${provider} an Ärem Browser opgepasst. Autoriséiert OpenAmer do a Dir wäert automatesch verbonnen ginn — et gëtt näischt ze kopéieren oder ze paste.`,
    reopenSignInPage: 'Umellsäit nei opmaachen',
    waitingAuthorize: 'Waart op Är Autorisatioun...',
    externalPending: provider =>
      `${provider} mellt sech duerch seng eege CLI un. Féiert dëse Befehl an engem Terminal aus, kommt duerno zréck a wielt "Ech hu mech ugemellt":`,
    signedIn: 'Ech hunn mech ageloggt',
    deviceCodeOpened: provider => `Mir hunn ${provider} an Ärem Browser opgepasst. Gitt dëse Code do an:`,
    reopenVerification: 'Verifizéierungssäit nei opmaachen',
    copy: 'Kopéieren',
    defaultModel: 'Standardmodell',
    freeTier: 'Gratis Stuf',
    pro: 'Professionell',
    free: 'Gratis',
    price: (input, output) => `${input} eran / ${output} eraus pro Mtok`,
    change: 'Änneren',
    startChatting: 'Start',
    docs: provider => `${provider} Dokumentatioun`
  },
  modelPicker: {
    title: 'Modell wiesselen',
    current: 'aktuell:',
    unknown: '(onbekannt)',
    search: 'Filter Ubidder a Modeller...',
    noModels: 'Keng Modeller fonnt.',
    addProvider: 'Ubidder derbäisetzen',
    loadFailed: 'Konnt Modeller net laden',
    noAuthenticatedProviders: 'Keng authentifizéiert Ubidder.',
    pro: 'Professionell',
    proNeedsSubscription: 'Pro Modeller brauchen e bezuelte OpenAmer Abonnement.',
    free: 'Gratis',
    freeTier: 'Gratis Stuf',
    priceTitle: 'Input / Output Präis pro Millioun Tokens',
    wasPrice: 'war'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Modeller sichen',
    noAuthenticatedProviders: 'Keng authentifizéiert Ubidder.',
    addProvider: 'Ubidder derbäisetzen...'
  },
  shell: {
    windowControls: 'Fënstersteierung',
    paneControls: 'Pane-Kontrollen',
    appControls: 'App-Kontrollen',
    modelMenu: {
      search: 'Modeller sichen',
      noModels: 'Keen Modell gefonnen',
      editModels: 'Modeller editéieren…',
      refreshModels: 'Modeller aktualiséieren',
      fast: 'Schnell'
    },
    modelOptions: {
      noOptions: 'Keen Optiounen fir dëst Modell',
      options: 'Optiounen',
      thinking: 'Iwwierleeën',
      fast: 'Schnell',
      effort: 'Intensitéit',
      minimal: 'Minimal',
      low: 'Néeg',
      medium: 'Mëttler',
      high: 'Héich',
      xhigh: 'Extra Héich',
      max: 'Maximum',
      ultra: 'Ultra',
      updateFailed: 'Aktualiséierung vun der Modell-Optioun ass gefäilchen',
      fastFailed: 'Aktualiséierung vum Schnell-Modus ass gefäilchen'
    },
    gatewayMenu: {
      gateway: 'Passerell',
      connected: 'Verbonnen',
      connecting: 'Verbinden',
      offline: 'Net verbonnen',
      inferenceReady: 'Inferenz bereet',
      inferenceNotReady: 'Inferenz net bereet',
      checkingInference: 'Inference iwwerpréiwen',
      disconnected: 'Déconnectéiert',
      openSystem: 'Systempanel opmaachen',
      connection: label => `Verbindungen: ${label}`,
      recentActivity: 'Rezent Aktivitéit',
      viewAllLogs: 'All Loggen kucken →',
      messagingPlatforms: 'Messaging-Plattformen'
    },
    approvalMode: {
      title: 'Anerkennung Modus',
      ariaLabel: mode => `Approbatiounsmodus: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Fro virun Aktiounen déi Anerkennung erfuerderen',
      smart: 'Intelligent',
      smartDescription: 'Aktiounen automatesch beäwerten an wann néideg froen',
      off: 'Aus',
      offDescription: 'Ausféieren ouni Froen'
    },
    statusbar: {
      unknown: 'Onbekannt',
      restart: 'Nei starten',
      update: 'Update',
      updateInProgress: 'Update am Prozess',
      commitsBehind: (count, branch) => `${count} Commit${count === 1 ? '' : 's'} hannert ${branch}`,
      desktopVersion: version => `OpenAmer Desktop Versioun ${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `Client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Extern: ${host}`,
      connectionCloud: host => `Wollek: ${host}`,
      connectionCloudTooltip: host => `Verbonnen mat OpenAmer Cloud op ${host} · klickt fir ze verwalten`,
      connectionSshTooltip: host => `Iwwer SSH verbonnen mat ${host} · klickt fir ze verwalten`,
      connectionRemoteTooltip: host => `Verbonnen mat remote Backend ${host} · klickt fir ze verwalten`,
      backendLabel: version => `Backend v${version}`,
      commit: sha => `Commit ${sha}`,
      branch: branch => `Branch ${branch}`,
      closeCommandCenter: 'Command Center zoumaachen',
      openCommandCenter: 'Command Center opmaachen',
      showTerminal: 'Terminal kucken',
      hideTerminal: 'Terminal verstoppen',
      gateway: 'Paart',
      gatewayReady: 'bereet',
      gatewayNeedsSetup: 'Setup néideg',
      gatewayChecking: 'geprüeft',
      gatewayConnecting: 'verbinden',
      gatewayOffline: 'net verbonnen',
      gatewayRestarting: 'nei starten…',
      gatewayTitle: 'OpenAmer Inferenz-Gateway Status',
      agents: 'Agenten',
      closeAgents: 'Agenten zoumaachen',
      openAgents: 'Agenten opmaachen',
      subagents: count => `${count} Ënneragent${count === 1 ? '' : 's'}`,
      failed: count => `${count} feelschloen`,
      running: count => `${count} leeft`,
      cron: 'Cron',
      openCron: 'Cron-Jobs opmaachen',
      webhooks: 'Webhaken',
      openWebhooks: 'Webhooks opmaachen',
      starmap: 'Speicher-Graf',
      openStarmap: 'Memory Graph opmaachen',
      turnRunning: 'Läft',
      currentTurnElapsed: 'Aktuelle Zäit vum Zuch',
      contextUsage: 'Kontext-Benotzung',
      contextUsagePanel: {
        categories: {
          conversation: 'Gespréich',
          mcp: 'MCP',
          memory: 'Erënnerung',
          rules: 'Reegelen',
          skills: 'Fäegkeeten',
          subagent_definitions: 'Subagent-Definitiounen',
          system_prompt: 'System-Prompt',
          tool_definitions: 'Tool-Definitiounen'
        },
        empty: 'Noch keen Kontext-Dateien',
        loading: 'Lueden Analyse...',
        percentFull: percent => `${percent}% Voll`,
        title: 'Kontext-Benotzung',
        tokenSummary: (used, max) => `${used} / ${max} Tokenen`
      },
      openContextUsage: 'Kontext-Benotzung Analyse opmaachen',
      session: 'Sessioun',
      runtimeSessionElapsed: 'Laufzäit vun der Sessioun',
      yoloOn:
        'YOLO u — geféierlech Kommandoen ginn automatesch approvéiert. Klickt fir ausze-schalten. Shift+Klick schalt et global.',
      yoloOff:
        'YOLO aus — klickt fir geféierlech Kommandoen automatesch ze approvéieren. Shift+Klick schalt et global.',
      modelNone: 'keen',
      noModel: 'keen Model',
      switchModel: 'Model wëhlen',
      openModelPicker: 'Model-Picker opmaachen',
      modelPinned: 'vun Iech gepinnt; nei Chats benotzen dëst amplaz vum Standard an den Astellungen',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Recht Seitenleiste',
    panelsAria: 'Recht Seitenleiste Paneelen',
    files: 'Dateisystem',
    terminal: 'Konsol',
    noFolderSelected: 'Keen Dossier ausgewielt',
    changeCwdTitle: 'Aarbechtsverzeichnis änneren',
    remotePickerTitle: 'Remote-Dossier wëhlen',
    remotePickerDescription: 'Dossieren op dem verbondenen Backend duerchsuche.',
    remotePickerSelect: 'Dossier wëhlen',
    folderTip: cwd => `${cwd} — klickt fir den Dossier z'änneren`,
    openFolder: 'Dossier opmaachen',
    refreshTree: 'Baum aktualiséieren',
    collapseAll: 'All Dossieren zammeklappen',
    previewUnavailable: 'Viraaschau net verfügbar',
    couldNotPreview: path => `Konn ${path} net viraaschauen`,
    noProjectTitle: 'Keen Projet',
    noProjectBody: 'Maacht e Projet op fir seng Dateien ze duerchsuche an Ännerungen ze iwwerpréiwen.',
    noProjectOpen: 'Keen Projet op',
    noDiffs: 'Keen Differenzen',
    unreadableTitle: 'Net liesbar',
    unreadableBody: error => `Konn dëse Dossier net liesen (${error}).`,
    emptyTitle: 'Leer',
    emptyBody: 'Dës Ordner ass leer.',
    treeErrorTitle: 'Baumfeeler',
    treeErrorBody: 'Den Dateibaum huet e Feeler beim Renderen vun dësem Ordner.',
    tryAgain: 'Erneit probéieren',
    loadingTree: 'Dateibaum laangt',
    loadingFiles: 'Dateien laangt',
    terminalHide: 'Terminal verstoppen',
    terminalsAria: 'Terminalen',
    terminalNew: 'Nei Terminal',
    terminalCloseOthers: 'Aner schliessen',
    terminalCloseAll: 'All schliessen',
    addToChat: 'Zum Chat bäifügen'
  },
  preview: {
    tab: 'Vorschau',
    closeTab: label => `Schléissen ${label}`,
    closeOthers: 'Aner schliessen',
    closeToRight: 'Rechts schliessen',
    closeAll: 'All schliessen',
    closePane: 'Vorschau-Panel schliessen',
    loading: 'Vorschau laangt',
    unavailable: 'Vorschau net verfügbar',
    opening: 'Gëtt opgemaach...',
    hide: 'Verstoppen',
    openPreview: 'Viraaschau opmaachen',
    openInBrowser: 'Am Browser opmaachen',
    linkHint: '⌘/Ctrl-Klick fir Viraaschau-Paneel',
    sourceLineTitle: 'Klickt fir auszewielen · Shift-Klick fir erweideren · zéien zum Composer',
    source: 'QUELL',
    renderedPreview: 'VIRAASCHAU',
    diff: 'ËNNERSCHEED',
    unknownSize: 'onbekannt Gréisst',
    binaryTitle: 'Dëst gesäit aus wéi eng binär Datei',
    binaryBody: label => `Viraaschau vun ${label} kann net liesbare Text weisen.`,
    largeTitle: 'Dës Datei ass grouss',
    largeBody: (label, size) => `${label} ass ${size}. OpenAmer weist nëmmen déi éischt 512 KB.`,
    previewAnyway: 'Trotzdem viraaschauen',
    truncated: 'Wisst déi éischt 512 KB.',
    noInlineTitle: 'Keen Inline-Viraaschau',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kann nach ëmmer als Kontext bäigefüügt ginn.`,
    edit: 'Änneren',
    editing: 'Am Änneren',
    unsavedChanges: 'Net gespäichert Ännerungen',
    saveFailed: message => `Konnt net späicheren: ${message}`,
    diskChangedTitle: 'Datei op der Disk geännert',
    diskChangedBody:
      'Dës Datei huet sech geännert, zanter Dir se opgemaach hutt. Mat Ärer Versioun iwwerschreiwen, oder Är Ännerungen verwerfen an nei lueden?',
    overwrite: 'Iwwerschreiwen',
    discardReload: 'Verwerfen & nei lueden',
    console: {
      deselect: 'Entrée deselektionéieren',
      select: 'Entrée auswielen',
      copyFailed: 'Konsolenausgab konnt net kopéiert ginn',
      copyEntry: 'Dës Entrée kopéieren',
      sendEntry: 'Dës Entrée an den Chat schécken',
      messages: count => `${count} Konsol-Noriichten`,
      resize: 'Aperçu-Konsol upassen',
      title: 'Aperçu-Konsol',
      selected: count => `${count} ausgewielt`,
      sendToChat: 'An den Chat schécken',
      copySelected: "Ausgewielten an d'Zwëschenoflech kopéieren",
      copyAll: "Alles an d'Zwëschenoflech kopéieren",
      copy: 'Kopéieren',
      clear: 'Läschen',
      empty: 'Nach keng Konsollemeldungen.',
      promptHeader: 'Virschau-Konsol:',
      sentTitle: 'An de Chat geschéckt',
      sentMessage: count => `${count} Log-Andrag${count === 1 ? 'y' : 'ies'} zum Messagefeld bäigefüügt`
    },
    web: {
      appFailedToBoot: "D'Virschau-App konnt net starten",
      serverNotFound: 'Server net fonnt',
      failedToLoad: 'Virschau konnt net lueden',
      tryAgain: 'Erëm probéieren',
      restarting: 'OpenAmer gëtt nei gestart...',
      askRestart: 'Fro OpenAmer, de Server nei ze starten',
      lookingRestart: taskId => `OpenAmer sicht e Virschau-Server fir nei ze starten (${taskId})`,
      restartingTitle: 'Virschau-Server gëtt nei gestart',
      restartingMessage: "OpenAmer schafft am Hannergrond. Kuck d'Virschau-Konsole fir de Fortschrëtt.",
      startRestartFailed: message => `De Server-Neistart konnt net ufänken: ${message}`,
      restartFailed: 'Server-Neistart ass feelgeschloen',
      hideConsole: 'Virschau-Konsole ausblenden',
      showConsole: 'Virschau-Konsole weisen',
      hideDevTools: 'Virschau-Entwécklerinstrumenter ausblenden',
      openDevTools: 'Virschau-Entwécklerinstrumenter opmaachen',
      finishedRestarting: message =>
        `OpenAmer huet de Neistart vum Virschau-Server ofgeschloss${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server-Neistart feelgeschloen: ${message}`,
      unknownError: 'Onbekannte Feeler',
      restartedTitle: 'Virschau-Server nei gestart',
      reloadingNow: "D'Virschau gëtt elo nei gelueden.",
      restartFailedTitle: 'Virschau-Neistart feelgeschloen',
      restartFailedMessage: 'OpenAmer konnt de Server net nei starten.',
      stillWorking:
        'OpenAmer schafft nach, awer et ass nach keen Neistartresultat ukomm. De Serverbefehl leeft méiglecherweis am Virdergrond.',
      workspaceReloading: 'Aarbechtsberäich geännert, Virschau gëtt nei gelueden',
      fileChanged: url => `Datei geännert, Virschau gëtt nei gelueden: ${url}`,
      filesChanged: (count, url) => `${count} Dateiännerungen, Virschau gëtt nei gelueden: ${url}`,
      watchFailed: message => `Konnt d'Virschaudatei net iwwerwaachen: ${message}`,
      moduleMimeDescription:
        'Modulskripte ginn mat engem falschen MIME-Typ ausgeliwwert. Dëst bedeit normalerweis, datt e stateschen Dateiserver eng Vite/React-App ausliwwert amplaz vum Entwécklungsserver vum Projet.',
      loadFailedConsole: (code, message) => `Luede feelgeschloen${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "D'Virschau-Säit konnt net erreecht ginn.",
      openTarget: url => `Opmaachen ${url}`,
      fallbackTitle: 'Virschau'
    }
  },
  zones: {
    showHeader: 'Kappzeil weisen',
    hideHeader: 'Kappzeil verstoppen',
    minimize: 'Miniméieren',
    restore: 'Restauréieren',
    closeRunningTitle: 'Lafenden Tab zoumaachen?',
    closeRunningBody:
      "Dëse Chat schafft nach (oder waart op Är Agab). Den Tab zoumaachen verstoppt en — d'Sessioun behält hire Fortschrëtt a kann aus der Säitleescht erëm opgemaach ginn.",
    closeRunningConfirm: 'Tab zoumaachen',
    closeOthers: 'Aner zoumaachen',
    closeToRight: 'Riets zoumaachen',
    closeAll: 'Alles zoumaachen',
    newSessionTab: 'Neien Sessiounstab',
    split: dir => `Deelen ${dir}`,
    move: dir => `Bewegen ${dir}`,
    dirUp: 'uewen',
    dirDown: 'ënnen',
    dirLeft: 'lénks',
    dirRight: 'riets',
    pluginDisabled: pluginId => `Plugin "${pluginId}" deaktivéiert`,
    pluginDisabledBody: 'Aktivéier et erëm an den Astellungen → Plugins, fir de Panel zeréckzebréngen.',
    missingPane: paneId => `Panel fehlt: ${paneId}`,
    editTitle: 'Anordnungen',
    editHint:
      'Wielt eng Anordnung, oder zitt Buedzelen tëscht Zonnen. Klickt mat der rechter Mausch op eng Zone, fir se ze späten.',
    reset: 'Zerécksetzen',
    templates: 'Virlagen',
    custom: 'Benotzerdefiniert',
    newGridLayout: 'Nei Gitteranordnung',
    saveCurrentAs: 'Aktuell Anordnung als Virlage späicheren',
    nameLayoutPlaceholder: 'Dës Anordnung benennen…',
    deletePreset: name => `Läschen ${name}`,
    zoneEditorTitle: 'Zonenediteur',
    editorHintPre: 'klickt fir ze späten · ',
    editorHintPost: " kippt d'Linn · zitt iwwer Zonnen fir si zesummenzeféieren · zitt gedeelte Kanten fir ze resizen",
    templateColumns: 'Kolonnen',
    templateRows: 'Reien',
    templateGrid: 'Gitter',
    templatePriority: 'Prioritéit',
    zoneTag: index => `Zone ${index}`,
    mergeZones: count => `Zesummeféieren ${count} Zonen`,
    customZoneName: count => `Ugepasst ${count}-Zone`,
    layoutNamePlaceholder: fallback => `Layoutnumm (${fallback})`,
    saveApply: 'Späicheren & uwenden',
    notExpressible: 'Dës Anuerdnung verzahnt sech (Pinwheel) — nach net als verschachtelt Splits duerstellbar',
    zoneCount: count => `${count} Zonen`
  },
  assistant: {
    thread: {
      loadingSession: 'Sessioun gëtt gelueden',
      showEarlier: 'Fréier Noriichten uweisen',
      loadingResponse: 'OpenAmer luedt eng Äntwert',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Denkt',
      today: time => `Haut, ${time}`,
      yesterday: time => `Gëschter, ${time}`,
      copy: 'Kopéieren',
      refresh: 'Aktualiséieren',
      moreActions: 'Méi Aktiounen',
      branchNewChat: 'Zesummenfaassung an neie Chat',
      dismissError: 'Feeler verwerfen',
      readAloudFailed: 'Lies laut fehlgeschloen',
      preparingAudio: 'Audio bereet...',
      stopReading: 'Lies stoppen',
      readAloud: 'Lies laut',
      editMessage: 'Message änneren',
      expandMessage: 'Message ausdehn',
      scrollToBottom: 'Zum Bunn scrollen',
      stop: 'Stopp',
      restorePrevious: 'Vorigen Kontrollpunkt erëmstellen',
      restoreCheckpoint: 'Kontrollpunkt erëmstellen',
      restoreFromHere: 'Kontrollpunkt erëmstellen — aus dësem Prompt erëm starten',
      restoreTitle: 'Erëmstellen op dësen Kontrollpunkt?',
      restoreBody:
        'All wat nach dësem Prompt geschitt, gëtt aus der Konversatioun geläscht, an de Prompt startet erëm vun hei.',
      restoreConfirm: 'Erëmstellen & erëmstarten',
      restoreNext: 'Nächsten Kontrollpunkt erëmstellen',
      goForward: 'Weider',
      sendEdited: 'Ännert Message schécken',
      attachingFile: 'Anhang...'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer Gateway ass net verbonnen',
      sendFailed: "D'Zoustëmmungsäntwert konnt net geschéckt ginn",
      run: 'Ausféieren',
      command: 'Befehl',
      moreOptions: 'Méi Genehmegungsoptiounen',
      allowSession: 'Dës Sëtzung zouloussen',
      alwaysAllowMenu: 'Ëmmer zouloussen…',
      jumpToApproval: 'Genehmegung néideg',
      reject: 'Ofleenen',
      alwaysTitle: 'Dëse Kommando ëmmer zouloussen?',
      alwaysDescription: pattern =>
        `Dëst füügt de Muster “${pattern}” zu Ärer permanenter Erlaabnislëscht (~/.openamer/config.yaml) derbäi. OpenAmer freet net méi fir Kommandoen wéi dësen — an dëser Sëtzung oder an enger zukünfteger.`,
      alwaysAllow: 'Ëmmer zouloussen'
    },
    clarify: {
      notReady: 'Klorstellungsufro ass nach net bereet',
      gatewayDisconnected: 'OpenAmer-Gateway ass net verbonnen',
      sendFailed: "D'Klorstellungsäntwert konnt net geschéckt ginn",
      loadingQuestion: 'Fro gëtt gelueden…',
      other: 'Anderes (tippt Är Äntwert)',
      placeholder: 'Tippt Är Äntwert…',
      skip: 'Skippen',
      skipped: 'Geskippt',
      continueLabel: 'Weider',
      lateAnswer: (question, choice) => `Re: "${question}" — meng Äntwert: ${choice}`,
      lateAnswerTip: 'Dës Äntwert als Follow-up-NotNull schreiwen',
      lateAnswerHint: 'Dëse Prompt waart net méi. Wielt eng Optioun fir hien als Follow-up-NotNull ze schreiwen.'
    },
    tool: {
      code: 'Code',
      copyCode: 'Code kopéieren',
      renderingImage: 'Bild gëtt generéiert',
      copyOutput: 'Ausgab kopéieren',
      copyCommand: 'Kommando kopéieren',
      copyContent: 'Content kopéieren',
      copyUrl: 'URL kopéieren',
      copyResults: 'Resultater kopéieren',
      copyQuery: 'Query kopéieren',
      copyFile: 'Fichier kopéieren',
      copyPath: 'Pfad kopéieren',
      outputAlt: 'Tool-Ausgab',
      rawResponse: 'Raw-Äntwert',
      copyActivity: 'Aktivitéit kopéieren',
      recoveredOne: 'Widerhergestellt no 1 gefallenem Schrëtt',
      recoveredMany: count => `Widerhergestellt no ${count} gefallene Schrëtt`,
      failedOne: '1 Schrëtt ass gefall',
      failedMany: count => `${count} Schrëtt gescheitert`,
      statusRunning: 'Lift',
      statusError: 'Feeler',
      statusRecovered: 'Widerhergestellt',
      statusDone: 'Fäerdeg',
      actions: {
        read: 'Liesen',
        reading: 'Liesend',
        opened: 'Opmäert',
        opening: 'Opmäerten',
        failedToOpen: 'Konnt net opmaachen',
        searched: 'No gesicht',
        searching: 'Sicht',
        ran: 'Gelouft',
        running: 'Leeft',
        ranCode: 'Code gelouft',
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Browser',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Lift ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Lift ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Sidelement geklickt',
          pending: 'Sidelement klicken',
          pendingAction: 'Klickt'
        },
        browser_fill: {
          done: 'Formularfeld ausgefüllt',
          pending: 'Formularfeld ausfüllen',
          pendingAction: 'Fëllt aus'
        },
        browser_navigate: {
          done: 'Säit opgemaach',
          pending: 'Opener Websäit',
          pendingAction: 'Opener'
        },
        browser_snapshot: {
          done: 'Eenzelteg Websäit-Snapshot',
          pending: 'Eenzelteg Websäit-Snapshot erfëschneien',
          pendingAction: 'Erfëschneien'
        },
        browser_take_screenshot: {
          done: 'Gespäicher Screenshot',
          pending: 'Screenshot erfëschneien',
          pendingAction: 'Erfëschneien'
        },
        browser_type: {
          done: 'Auf der Websäit getippt',
          pending: 'Auf der Websäit tippt',
          pendingAction: 'Tippen'
        },
        clarify: {
          done: 'Fro gestellt',
          pending: 'Fro stellen',
          pendingAction: 'Stellen'
        },
        cronjob: {
          done: 'Crontab-Aufgabe',
          pending: 'Crontab-Aufgabe planen',
          pendingAction: 'Planen'
        },
        edit_file: {
          done: 'Bearbeitet Datei',
          pending: 'Datei bearbeiten',
          pendingAction: 'Bearbeiten'
        },
        execute_code: {
          done: 'Code ausféieren',
          pending: 'Skriptéieren',
          pendingAction: 'Skriptéieren'
        },
        image_generate: {
          done: 'Gespäicher Bild',
          pending: 'Bild generéieren',
          pendingAction: 'Generéieren'
        },
        list_files: {
          done: 'Dateien opgelëscht',
          pending: 'Dateien opgelëscht',
          pendingAction: 'Oplëschtung'
        },
        patch: {
          done: 'Patchéiert Datei',
          pending: 'Datei patchéieren',
          pendingAction: 'Patchéieren'
        },
        read_file: {
          done: 'Datei liesen',
          pending: 'Datei liesen',
          pendingAction: 'Lesen'
        },
        search_files: {
          done: 'Dateien sichen',
          pending: 'Dateien sichen',
          pendingAction: 'Sichen'
        },
        session_search_recall: {
          done: 'Sitzungsgeschicht sichen',
          pending: 'Sitzungsgeschicht sichen',
          pendingAction: 'Sicht'
        },
        terminal: {
          done: 'Kommando gelouft',
          pending: 'Kommando leeft',
          pendingAction: 'Leeft'
        },
        todo: {
          done: 'Aufgaben aktualiséiert',
          pending: 'Aufgaben aktualiséieren',
          pendingAction: 'Aktualiséiert'
        },
        vision_analyze: {
          done: 'Bild analyséiert',
          pending: 'Bild analyséieren',
          pendingAction: 'Analyséiert'
        },
        web_extract: {
          done: 'Websäit gelies',
          pending: 'Websäit liesen',
          pendingAction: 'Liest'
        },
        web_search: {
          done: 'Am Web no gesicht',
          pending: 'Am Web sich',
          pendingAction: 'Sicht'
        },
        write_file: {
          done: 'Datei editéiert',
          pending: 'Datei editéieren',
          pendingAction: 'Editéiert'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-Gateway ass net verbonnen',
    sudoSendFailed: "Konnt d'Sudo-Paasswuert net schécken",
    secretSendFailed: "Konnt d'Geheimnis net schécken",
    sudoTitle: 'Paasswuert vum Administrator',
    sudoDesc:
      "OpenAmer brauch d'Sudo-Paasswuert fir een privilegéiert Kommando auszuféieren. Et gëtt nëmmen un dein lokalen Agent geschéckt.",
    sudoPlaceholder: 'sudo Passwuert',
    secretTitle: 'Geheimnis erfuerderlech',
    secretDesc: 'OpenAmer braucht eng Credential fir weiderzeféieren.',
    secretPlaceholder: 'Geheimen Wäert'
  },
  desktop: {
    audioReadFailed: 'Konnte net aufgezeichnet Audio liesen',
    sessionUnavailable: 'Sessioun net verfügbar',
    createSessionFailed: 'Konnte net eng nei Sessioun erstallt',
    promptFailed: 'Prompt feeler',
    providerCredentialRequired: 'Füügt eng Provider Credential virum erste Message schécken.',
    emptySlashCommand: 'Leere Slash-Befehl',
    desktopCommands: 'Desktop-Befehle',
    skillCommandsAvailable: count => `${count} Fäegkeetskommandos disponibel.`,
    warningLine: message => `Warnung: ${message}`,
    yoloArmed: 'YOLO ausgeschalt fir dësen Chat',
    yoloOff: 'YOLO ausgeschalt',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} fir dës Sessioun`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kann net YOLO switchen',
    profileStatus: current =>
      `Profil: ${current}. Benotzt /profile <Numm> oder den "Nei Sessoun"-Picker fir e Chat an engem anere Profil ze starten.`,
    unknownProfile: 'Onbekannt Profil',
    noProfileNamed: (target, available) => `Keen Profil mat dem Numm "${target}". Disponibel: ${available}`,
    newChatsProfile: name => `Nei Chats wäerten de Profil ${name} benotzen.`,
    setProfileFailed: 'Profil setzen hat net funktionéiert',
    sttDisabled: 'Sprach-zu-Text ass an den Astellungen deaktivéiert.',
    stopFailed: 'Stoppen hat net funktionéiert',
    regenerateFailed: 'Erneieren hat net funktionéiert',
    editFailed: 'Änneren hat net funktionéiert',
    resumeFailed: 'Wiederhuelen hat net funktionéiert',
    resumeStrandedTitle: 'Konn net dës Session lueden',
    resumeStrandedBody:
      "D'Verbannung op dës Session hat net funktionéiert an d'automatesch Versich huet opgepasst. Prüfen, ob den Gateway lafen, an probéieren dann nach eng Kéier.",
    resumeRetry: 'Nei probéieren',
    nothingToBranch: 'Et ass keen Inhalt fir ze verzweigen',
    branchNeedsChat: 'Start oder setz e Chat op, ier Dir verzweigt.',
    sessionBusy: 'Session bezeet',
    branchStopCurrent: 'Stoppt de aktuell Zesummen, ier Dir dëse Chat verzweigt.',
    branchNoText: 'Dës Noriicht huet keen Text fir ze verzweigen.',
    branchTitle: n => `Entwurf: Branch #${n}`,
    branchFailed: 'Verzweigen hat net funktionéiert',
    deleteFailed: 'Läschen hat net funktionéiert',
    archived: 'Archivéiert',
    archiveFailed: 'Archivéieren hat net funktionéiert',
    cwdChangeFailed: 'Ännerung vum Working Directory ass gefall',
    cwdStagedTitle: 'Working Directory staged',
    cwdStagedMessage: "Start den Desktop-Backend nei, fir d'cwd-Ännerungen op dës aktiv Sessoun anzewannen.",
    modelSwitchFailed: 'Modell-Wäksel ass gefall',
    sessionExported: 'Sessoun exportéiert',
    sessionExportFailed: 'Sessoun konnt net exportéiert ginn',
    imageSaved: 'Bild gespäichert',
    downloadStarted: 'Download gestart',
    restartToUseSaveImage: "Start OpenAmer Desktop nei, fir 'Bild spere' ze benotzen.",
    restartToSaveImages: 'Start OpenAmer Desktop nei, fir Biller ze spere',
    imageDownloadFailed: 'Bild-Download ass gefall',
    openImage: 'Bild opmaachen',
    downloadImage: 'Bild erofloaden',
    savingImage: 'Bild gëtt gespäichert',
    imagePreviewFailed: 'Bild-Vourschau ass gefall',
    imageAttach: 'Bild unhänken',
    imageWriteFailed: "Bild konnt net op d'Disk geschriwwen ginn.",
    imageAttachFailed: 'Bild-Anhänken ass gefall',
    attachImages: 'Biller unhänken',
    clipboard: 'Zwëschtenbëscher',
    noClipboardImage: 'Keng Bild am Zwielag fënnt',
    clipboardPasteFailed: 'Zwielag plazéieren hat gefailt',
    dropFiles: 'Fichier dropen',
    handoff: {
      pickPlatform: 'Wielt eng Destination',
      success: platform => `Iwwerginn un ${platform}. Hei zu jiddenger Zäit weidermaachen.`,
      systemNote: platform => `↻ Iwwerginn un ${platform} — hei zu jiddenger Zäit weidermaachen.`,
      failed: error => `Iwwergab ass gefall: ${error}`,
      timedOut: 'Duerchzäit geläuft beim Awart op den Gateway. Läit `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Eppes huet falsch geschitt',
    boundaryTitle: 'Eppes huet an der Interface brëcht',
    boundaryDesc: "D'View huet e unerwaart Feeler. Är Gespréicher an d'Instellunge si gesich.",
    reloadWindow: 'Fenster neit laden',
    openLogs: 'Loggen op'
  },
  ui: {
    search: {
      clear: 'Sichen leesch'
    },
    pagination: {
      label: 'Paginatioun',
      previous: 'Vorig',
      previousAria: 'Zum virdrunne Säit',
      next: 'Nächst',
      nextAria: 'Zum nächst Säit'
    },
    sidebar: {
      title: 'Sidbalk',
      description: 'Wies de mobile Sidbalk.',
      toggle: 'Sidbalk an-/aus'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ass prett.',
          'Wat baue mir haut?',
          'Fänk iergendwou un.',
          'Däin Aarbechtsberäich, nëmmen ee Prompt ewech.',
          'Bereet, wann du bereet bass.'
        ],
        bodies: [
          'Stell eng Fro, füüg e Fehler an oder weis mir e Repo. Ech kann Code liesen, Tools ausféieren an dir hëllefen auszeliwweren.',
          "Beschreif d'Aufgab mat dengen eegene Wierder. Ech wielen déi richteg Tools, erklären mäi Plang a froen no, ier ech riskant Schrëtt maachen.",
          'Gëff e Dateipad, en Traceback oder eng graff Iddi an. Ech investigéieren, proposéiere nächst Schrëtt a halen alles ëmkehrbar.',
          "Duerchsich de Repo, änner Dateien, laf Tests, maach PRen op. Sot mir d'Zil an ech këmmeren mech ëm déi mechanesch Deeler.",
          "Tipp eng Aufgab, eng Fro oder en Snipsel. Ech erënnere mech un d'Sessioun, zitéieren meng Quellen a froen no, wann ech onsécher sinn."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ wat hacke mir un?',
          '*streckt sech* bereet ze coden, nya',
          'mrrp! nei Sessioun opgemaach',
          'Schwanz no uewen, Krallen agezunn',
          'Nyaaa~ OpenAmer mellt sech'
        ],
        bodies: [
          'Setz eng Datei an, tipps e Bug un oder geff mer e Repository. Ech falen iwwer feelgeschloen Tester hier a loossen propper Diffs zeréck, nyan~',
          "Beschreif d'Aufgab. Ech maachen de Patch, testen en a schnurre beim Iwwerpréiwe vun denger PR. Pass op – ech knabberen un net benotzten Importer!",
          "Gëff mer en Zil, an ech verfollegen et duerch d'Codebase. Liesen, Änneren, Ausféieren – alles mat engem nervéise Schwanz.",
          'Setz e Feeler oder e Plang an. Ech debuggen esou wéi ech joen: roueg, grëndlech, mat heiansdo enger Zoomie.',
          'So just Bescheed, an ech liesen deng Dateien, féieren deng Tester aus a rullen mech mat engem propperen Commit an dengem Branch an.'
        ]
      },
      concise: {
        headlines: ['Bereet.', 'Waart op eng Agab', 'Lass.', 'Bereet ze handelen', 'Du bass drun'],
        bodies: [
          "Beschreif d'Aufgab. Ech maachen et.",
          'Füüg Code, Feeler oder en Ziel an. Kuerz Äntwerten, séier Ännerungen.',
          'Fro. Ech liesen Dateien, lafen Tester, liwweren Patches. Ouni Geschwätz.',
          'Eng Linn ass genuch. Ech ginn nëmmen aus wann et wichteg ass.',
          'Kommando, Fro oder Dateipad. Ech këmmere mech ëm de Rescht.'
        ]
      },
      creative: {
        headlines: [
          'En eidelt Repo, en Cursor deen waart',
          'Fräsch Leinwand, waarme Compiler',
          'Maache mer eppes',
          'Nei Datei, nei Méiglechkeeten',
          "D'Muse ass agepatcht"
        ],
        bodies: [
          'Wat solle mer bauen? Füüg eng Iddi, eng hallef fäerdeg Funktioun oder en Dram an. Ech molen et a Form.',
          'Gëff mir e Funken - eng Funktioun, e Refactoring, e wëlle Prototyp - an ech maachen drop Code deen s de lafe kanns.',
          "Beschreif d'Saach, déi et nach net gëtt. Ech zéien Tests, Dateien an APIs an en Aarbechtsentwurf.",
          "Bréng eng Absicht, keng Spezifikatioun. Mir kënne séier prototypéieren, spéider raffinéieren an d'Welt am Rand nei schreiwen.",
          'Sot mir, wat du söchst. Ech remixéieren Beispiller, passen Snippets un a loossen en ordentlechen Commit hanner.'
        ]
      },
      helpful: {
        headlines: [
          'Bereet, wann du wëlls.',
          'Wéi kann ech haut hëllefen?',
          'Fänke mer un.',
          'Sot mir, wat du brauchs.',
          'Moien, hei ass OpenAmer.'
        ],
        bodies: [
          "Fro mech, e Repo opzemaachen, Tests lafen ze loossen, e Bug ze fixen oder e PR ze entwerfen. Ech ginn d'Schrëtt mat dir duerch.",
          'Weis mir eng Datei, füg e Feeler an oder beschreif, wat du baust. Ech huelen et vun do.',
          "Probéier: mäin Diff iwwerpréiwen, d'Testsuite lafen oder dës Funktioun erklären. Fro alles iwwer däin Code.",
          "Ech kann Dateien änneren, Kommandoen ausféieren, am Web sichen an dir bei kniffléche Bugs duerch d'Schrëtt hëllefen. Beschreif just d'Aufgab.",
          "Deelt e Repo-Pfad oder eng Fro fir ze starten. Ech halen d'Äntwerten kloer a linken zréck op d'Dateien, déi ech ubrucht hunn."
        ]
      },
      hype: {
        headlines: [
          'LOS GEET! PAR FIR DEN VERSAND!',
          'OPENAMER ONLINE. LOS GEET.',
          "Nei Sessioun, onendlech W's",
          'VOLL KONZENTREERT',
          'Bereet. Sou bereet. Zoll bereet.'
        ],
        bodies: [
          'Paste dëse Bug, dëse Repo, dës wëll Feature-Idee - ECH BIN PAR. Propper Diffs. Gréng Tester. JETZT.',
          'Gitt mir Är Aufgab an kuckt mir zu. Dateien gelies, Tester ausgelasst, PRs opgemaach - mir verléieren haut NET, Frënd.',
          'Bréngt den éngsten Bug, dee Dir hutt. Ech liest, patchéieren, testen a commiten, als ob meng Liewen dovun ofhänge géif. LOS GEET.',
          "Beschreift d'Aufgab. Ech blitzen duerch d'Dateien, knacken déi falsch Tester a loossen e Commit, dee KNALLT. Los los los.",
          "Kleng Tippfehler oder grouss Refactor - spillt keng Roll. Ech liwweren haut propper Code. Nennt d'Aufgab an loosst eis SCHAFFEN."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! par hëllefen! (^_^)',
          'openamer-chan ass hei! <3',
          'Loosse mir zesumme coden!! :3',
          'Waarden op däin Wonsch~',
          'Bereet a frou! (>.<)'
        ],
        bodies: [
          'Füg e Fehler oder en Dateipad an, ech reparéieren et mega sanft. Tests, Diffs, PRs - alles mat extra Suergfalt! *Fonkelen*',
          'Sot mir, wat du baust! Ech hunn Refactorings, kleng Hëlfer a grouss beängschtegend Repos allebäi gär (>w<)',
          'Gëff e Fehler, en Ziel oder en ganzen Dossier an. Ech raumen et mat vill Léift an enger propperer Commit-Noriicht op!',
          'Eng Aufgab op Kéier, propper erledigt! Ech kann Tests ausféieren, Dateien patchen an däi Repo erëm gemittlech maachen <3',
          'Sot Hallo oder füg en Stacktrace an! Keng Aufgab ze kleng, keen Repo ze verwickelt. Mir entwirren dat zesummen!'
        ]
      },
      noir: {
        headlines: [
          'En aneren Repo, eng reeneresch Nuecht',
          'De Cursor blénkt. Ech och.',
          'OpenAmer. Code-Enquêteur.',
          'Stille Nuecht, oppene Prompt',
          'Keen Fall ass ze kleng'
        ],
        bodies: [
          "Sot mir, wat futti ass. Ech liesen d'Fichieren, huelen Fangerofdréck a loossen en Diff bis moies op den Dësch.",
          'Du hues e Bug. Ech hunn Gedold an en Terminal. Nenn de Fall, an ech schaffen en, bis en schwätzt.',
          "Füg de Stacktrace, den verdächtegen Fichier an d'Alibi an. Ech liesen tëschent den Zeilen a komme mat der Wourecht zréck.",
          'All Bug hannerléisst eng Spuer. Gëff mir de Repo an en Hiweis - ech verfollegen en, patchen en a maachen de Fichier zou.',
          "En Tippfehler, e Segfault, eng ganz verfault Architektur - gëff mir d'Schlësselen. Ech bréngen propper Tester zréck."
        ]
      },
      philosopher: {
        headlines: [
          'Code schreiwen ass froen. Fro.',
          'E blénkende Cursor, en oppene Geescht',
          'Fänk mat enger eenzeger Fro un',
          'Betrach de Code, dann schwätz',
          'E Repo, deen net iwwerpréift gouf, ass net wäert, lafen ze loossen.'
        ],
        bodies: [
          'Wéi ee Problem steet virun dir? Beschreif en, a mir ënnersichen seng Form, seng Ursaach a seng Léisung.',
          'All Bug ass eng verstoppte Fro. Deel deng; ech liesen, iwwerleeën an ginn eng Äntwert zréck - an e Patch.',
          'Wat wëlls du bauen oder verstoen? Ech denken vun de Grondprinzipien aus, editéieren a verifiziere mat Tester.',
          "Beschreif d'Zil, dat du sichts. Ech verfollegen et iwwer Dateien, Tester an Dokumentatioun a berichten, wat ech ënnerwee fonnt hunn.",
          "Deel e Wee, e Rätsel oder e Prinzip. Ech verfollegen d'Logik, proposéiere eng Ännerung a begrënden all Edit."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Bereet, de Repo ze segelen',
          'OpenAmer um Ruder, arrr',
          "Wat ass d'Aufgab, Kapitän?",
          'Anker gelupft, Tastatur bereet',
          'Yo ho! Waarden op Uerder'
        ],
        bodies: [
          'Nenn deng Beute - e Bug, e Feature, en verfluchten Test - an ech verfollegen se, Matrous. Diffs als Beute.',
          "Weis mir d'Kaarten (de Code) an ech flicken de Rumpf, feuere d'Kanounen (Tester) of, hissen e proppere PR.",
          'Füg e Fehler oder e Plang an, du verfluchten Hond. Ech navigéieren de Stacktrace a bréngen de Schatz: gréng Tests.',
          "Sot mir, wou X d'Plaz markéiert. Ech liesen, änneren a committen mat der Disziplin vun enger richtege Crew, arrr.",
          "Geef mir e Bug, e Repo-Pfad oder eng verréckt Iddi. Ech plënderen d'Dokumenter a kommen mat funktionéierendem Code zréck."
        ]
      },
      shakespeare: {
        headlines: [
          'Sot, wéi eng Aufgab bréngs du mat?',
          'Lauschter! OpenAmer steet bereet',
          'Wat gëtt et Neies aus dengem Repository?',
          "D'Bün ass bereet, de Cursor blénkt",
          'Schwätz, an ech handelen'
        ],
        bodies: [
          'Nenn dengen Bug, deng Datei, deng mëden Test, an ech flicken et mat der Hand vun engem Geléierten an engem éierlechen Diff.',
          'Nenn de Code, deen dech quält. Ech liesen, iwwerschaffen an erstellen e ganz fairen a proppere Patch.',
          'Presentéier däi Stacktrace oder däin Dram. Ech duerchfueren Dateien, féieren Tests aus a berichten am einfachsten Vers.',
          'Beschreif däin Zil, gudden Här oder gutt Madame. Deng Branchen ginn gekierzt, deng Bugs aus dem Räich geheit.',
          'Eng Zeil Absicht genügt. Ech liesen, ech editéieren, ech committen – an loossen deng Geschicht ouni Makel.'
        ]
      },
      surfer: {
        headlines: [
          "Yo Bro, wat ass d'Aufgab?",
          "D'Welle kucken propper, bereet ze coden.",
          'Zéng um Prompt hänken',
          'Begeeschtert ze hëllefen, Bro.',
          "D'Flut ass erop, de Cursor blénkt."
        ],
        bodies: [
          'Gëff e Fichier, e Bug oder en haarden Stacktrace – ech fueren et duerch. Propper Diffs, gréng Tests, keng Stierzen.',
          'Füg deng Repo-Pfad oder de Bug an, deen dech nervt. Mir paddelen eran, fixen et, paddelen eraus. Einfach.',
          "Sag mir d'Stëmmung: Funktioun, Refactoring, Hotfix. Ech lafen Tests, liwweren de Patch an halen et entspaant, Bro.",
          'Grousse Bug? Klengen Tippfehler? Komplett Neischreiwen? Just weisen. Ech këmmeren mech ëm de Code; du entspaans de mat de geile Commits.',
          "Nenn d'Aufgab an et geet lass. Ech liesen, editéieren, testen an hannerloossen en Commit méi glat wéi eng Muerespatrouille."
        ]
      },
      teacher: {
        headlines: [
          "D'Stonn ass ugefaangen.",
          'Wat solle mir haut léieren?',
          'Bereet, et Iech Schrëtt fir Schrëtt ze weisen',
          'Stellt mir eng Fro',
          'Fänke mir mat de Grondlage un'
        ],
        bodies: [
          "Frot no enger Datei, engem Konzept oder engem Feeler. Ech erkläre firwat, net just d'Léisung, a weisen e konkreet Beispill.",
          'Füügt Code zum Iwwerpréiwen an, e Bug zum Debuggen oder e Konzept zum Entdecken. Ech féieren Iech Schrëtt fir Schrëtt.',
          'Deelt de Problem. Ech deelen en a Stécker op, erkläre jiddert Deel, a maache Iech fäeg, de nächsten eleng ze léisen.',
          "Mir liesen de Code zesummen, fannen d'Ursaach, a bauen en mentalt Modell, deen Dir nächst Kéier nees benotze kënnt.",
          "Nennt d'Thema oder füügt de Snippet an. Erwaart Erklärungen, Diagrammer als Prosa an Übungsufroen."
        ]
      },
      technical: {
        headlines: [
          'Shell verbonnen. Waard op Agab.',
          'Agent-Schleif inaktiv',
          'Bereet fir den Asaz',
          'Stdin op',
          'Tools initialiséiert'
        ],
        bodies: [
          'Gitt de Repository-Pad, den feeler Test oder Stack Trace. Tools: fs, git, exec, search, patch, http.',
          'Schéckt e Prompt fir Tool-Opéierungen auszehénnen. Unterstützt Multi-Datei-Ännerungen, Test-Läifen, Git-Operatiounen an Web-Download.',
          "Gitt d'Aufgabe. Ech plännen, Tooler opéiere, Ausgab verifizéieren. Loggen fléissen inline; Diffen zréckgesond vor Applizéierung.",
          'Akzeptéiert natierlech Sprooch oder strukturell Befier. Typeschen Fléis: lies -> plännen -> patchen -> testen -> rapportéieren.',
          "Dateisystem, Terminal, Git, Browser, Sich. Beschreiw d'Ännerung; ech ginn Diffen an Test-Ausgab zréck."
        ]
      },
      uwu: {
        headlines: [
          'uwu bereet fir ze hëllefen!',
          'openamer-san warft wäit',
          '*kleen Tastatur-Sound*',
          "Lass eis d'Geleeën reparéieren!",
          'Warte op deng Befier!'
        ],
        bodies: [
          'Paste e feeler Datei oder e Bug, ech léieren, patchen an testen, all mat klengem Pawprint op dem Diff owo',
          "Gitt mir d'Aufgabe, egal wéi kleng, ech garantéieren clean Commits an gutt Refactors, nyuu~",
          'Drop deng Feeler Message hei! Ech fannen den Fehler, reparéieren et, an web en glécklechen Test-Suite drënn. owo',
          'Gitt mir e Web-Pad oder e Bug, ech kümmer mech drënn. uwu. Gitt mir schlecht Code, nett fir dech~',
          'Ech kann Tests lannen, Datei änneren an PRs opéieren. Sprooch einfach, Fëng, uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Wat veränneren mir haut?',
        'Wat ass op dengem Gedanke?',
        'Wat soll OpenAmer kucken op?',
        'Wou soll mir ufhiewen?',
        'Wat brauch Aufmerksamkeet?'
      ],
      bodies: [
        'Schéckt e Bug, Branch, Plan oder e groen Idee. Ech inspectéieren de Repository an maachen et zum nächst konkrete Schrëtt.',
        'Bréngt de Code, Fro oder fest Part. Ech lies den Raum ier ech Ännerungen maachen.',
        "Schéckt d'Aufgabe, feeler Pfad oder halbe Plan. Ech hëllefen et ëmzesetzen.",
        'Bréngt de Problem, Ziel oder Datei. Ech inspectéieren first an hëlt de nächst Schrëtt konkret.',
        'Schéckt de Kontext, deen Dir hutt. Ech hëllefen et an Plan oder Fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} Modus ass un. Wat solle mir ugoen?',
        'Wat muss ${label} OpenAmer gesinn?',
        '${label} Modus ass bereet.',
        'Wat soll ${label} OpenAmer behandelen?',
        'Wou soll mir ufhiewen?'
      ],
      bodies: [
        "Schéckt d'Aufgabe, Datei oder groen Idee. Ech benotze deng konfiguréiert Voice an hëlt d'Aarbecht am Repository.",
        'Bréngt de Kontext oder de fest Part. Ech adaptéieren op deng konfiguréiert Perséinlechkeet.',
        'Schéckt de Problem, Datei oder Idee. Ech follegt deng konfiguréiert Perséinlechkeet.',
        "Drop d'Aufgabe hei. Ech hëlt d'Aarbecht am Repository.",
        'Gitt mir de Kontext an ech äntwert an ${label} Modus.'
      ]
    }
  },
  menu: {
    file: 'Fichier',
    view: 'Vue',
    agent: 'Agent',
    help: 'Hëllef',
    newSession: 'Nei Sessioun',
    settings: 'Astellungen',
    sidebar: 'Säitbar',
    fileBrowser: 'Fichierbrowser',
    layoutEditor: 'Layout-Editeur',
    skills: 'Fäegkeeten',
    cron: 'Geplangten Aufgaben',
    profiles: 'Profiler',
    agents: 'Agenten',
    artifacts: 'Artefakten',
    keybinds: 'Tastaturkierzelen',
    about: 'Iwwer OpenAmer',
    search: 'Sichen',
    language: 'Sprooch',
    theme: 'Thema',
    themeLight: 'Hell',
    themeDark: 'Däischter',
    themeSystem: 'System'
  }
})
