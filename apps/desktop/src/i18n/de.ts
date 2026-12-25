import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/de'

// de — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const de = defineLocale({
  menu: {
    file: 'Datei',
    view: 'Ansicht',
    agent: 'Agent',
    help: 'Hilfe',
    newSession: 'Neue Sitzung',
    settings: 'Einstellungen',
    sidebar: 'Seitenleiste',
    fileBrowser: 'Dateibrowser',
    layoutEditor: 'Layout-Editor',
    skills: 'Fähigkeiten',
    cron: 'Geplante Aufgaben',
    profiles: 'Profile',
    agents: 'Agenten',
    artifacts: 'Artefakte',
    keybinds: 'Tastaturkürzel',
    about: 'Über OpenAmer',
    search: 'Suchen',
    language: 'Sprache',
    theme: 'Design',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    themeSystem: 'System'
  },
  common: {
    apply: 'Übernehmen',
    back: 'Zurück',
    save: 'Speichern',
    saving: 'Speichern…',
    cancel: 'Abbrechen',
    change: 'Ändern',
    choose: 'Auswählen',
    clear: 'Löschen',
    close: 'Schließen',
    collapse: 'Einklappen',
    confirm: 'Bestätigen',
    connect: 'Verbinden',
    connecting: 'Verbinde',
    continue: 'Weiter',
    copied: 'Kopiert',
    copy: 'Kopieren',
    copyFailed: 'Kopieren fehlgeschlagen',
    delete: 'Löschen',
    docs: 'Dokumentation',
    done: 'Fertig',
    error: 'Fehler',
    expand: 'Ausklappen',
    failed: 'Fehlgeschlagen',
    formatJson: 'JSON formatieren',
    free: 'Kostenlos',
    loading: 'Lädt…',
    notSet: 'Nicht gesetzt',
    refresh: 'Aktualisieren',
    remove: 'Entfernen',
    replace: 'Ersetzen',
    retry: 'Wiederholen',
    run: 'Ausführen',
    send: 'Senden',
    set: 'Setzen',
    skip: 'Überspringen',
    update: 'Aktualisieren',
    tryHint: term => `Versuche „${term}”`,
    on: 'An',
    off: 'Aus'
  },
  fileMenu: {
    revealFinder: 'Im Finder anzeigen',
    revealExplorer: 'Im Datei-Explorer anzeigen',
    revealFileManager: 'Enthaltenden Ordner öffnen',
    revealInSidebar: 'Im Dateibaum anzeigen',
    copyPath: 'Pfad kopieren',
    copyRelativePath: 'Relativen Pfad kopieren',
    rename: 'Umbenennen…',
    delete: 'Löschen',
    renameTitle: 'Umbenennen',
    renameLabel: 'Neuer Name',
    deleteTitle: name => `${name} löschen?`,
    deleteBody: 'Die Datei wird in den Papierkorb verschoben — du kannst sie von dort wiederherstellen.',
    pathCopied: 'Pfad kopiert'
  },
  boot: {
    ready: 'OpenAmer Desktop ist bereit',
    desktopBootFailedWithMessage: message => `Desktop-Start fehlgeschlagen: ${message}`,
    steps: {
      connectingGateway: 'Verbindungsaufbau zum Gateway',
      loadingSettings: 'Lade OpenAmer-Einstellungen',
      loadingSessions: 'Lade letzte Sitzungen',
      startingDesktopConnection: 'Starte Desktop-Verbindung',
      startingOpenAmerDesktop: 'Starte OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-Hintergrundprozess wurde beendet.',
      backgroundExitedDuringStartup: 'OpenAmer-Hintergrundprozess wurde während des Starts beendet.',
      backendStopped: 'Backend gestoppt',
      desktopBootFailed: 'Desktop-Start fehlgeschlagen',
      gatewayConnectionLost: 'Verbindung zum Gateway verloren',
      gatewaySignInRequired: 'Gateway-Anmeldung erforderlich',
      ipcBridgeUnavailable: 'Desktop-IPC-Brücke nicht verfügbar.'
    },
    failure: {
      title: 'OpenAmer konnte nicht starten',
      description:
        'Das Hintergrund-Gateway wurde nicht gestartet. Versuche einen der folgenden Schritte. Deine Chats und Einstellungen bleiben erhalten.',
      remoteTitle: 'Remote-Gateway-Anmeldung erforderlich',
      remoteDescription:
        'Deine Remote-Gateway-Sitzung ist abgelaufen. Melde dich erneut an. Deine Chats und Einstellungen bleiben erhalten.',
      retry: 'Wiederholen',
      repairInstall: 'Installation reparieren',
      useLocalGateway: 'Lokales Gateway verwenden',
      gatewaySettings: 'Gateway-Einstellungen',
      back: 'Zurück',
      openLogs: 'Logs öffnen',
      repairHint:
        'Die Reparatur führt das Installationsprogramm erneut aus und kann auf einem neuen Rechner einige Minuten dauern.',
      remoteSignInHint: signInLabel =>
        `Meldet die gespeicherte Remote-Browser-Sitzung ab und öffnet dann ${signInLabel}. Verwende „Lokales Gateway", um stattdessen zum mitgelieferten Backend zu wechseln.`,
      signOutAndSignIn: 'Abmelden & anmelden',
      remoteFailureHint:
        'Überprüfe die Gateway-URL und die Anmeldung in den Gateway-Einstellungen oder wechsle zum lokalen Gateway.',
      hideRecentLogs: 'Letzte Logs ausblenden',
      showRecentLogs: 'Letzte Logs anzeigen',
      signedInTitle: 'Angemeldet',
      signedInMessage: 'Verbindung zum Remote-Gateway wird wiederhergestellt…',
      signInIncompleteTitle: 'Anmeldung unvollständig',
      signInIncompleteMessage: 'Das Anmeldefenster wurde geschlossen, bevor die Authentifizierung abgeschlossen war.',
      signInFailed: 'Anmeldung fehlgeschlagen',
      signInToRemoteGateway: 'Beim Remote-Gateway anmelden',
      signInWithProvider: provider => `Mit ${provider} anmelden`,
      identityProvider: 'deinem Identitätsanbieter'
    }
  },
  notifications: {
    region: 'Benachrichtigungen',
    hide: 'Ausblenden',
    show: 'Anzeigen',
    more: count => `${count} weitere ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Alle löschen',
    dismiss: 'Benachrichtigung schließen',
    details: 'Details',
    copyDetail: 'Detail kopieren',
    copyDetailFailed: 'Benachrichtigungsdetail konnte nicht kopiert werden',
    backendOutOfDateTitle: 'Backend veraltet',
    backendOutOfDateMessage:
      'Dein OpenAmer-Backend ist älter als dieser Desktop-Build und funktioniert möglicherweise nicht richtig. Aktualisiere, um beide zu synchronisieren.',
    installMethodUnsupportedTitle: 'Nicht unterstützte Installationsmethode',
    updateOpenAmer: 'OpenAmer aktualisieren',
    updateReadyTitle: 'Update bereit',
    updateReadyMessage: count => `${count} neue ${count === 1 ? 'Änderung' : 'Änderungen'} verfügbar.`,
    seeWhatsNew: 'Neuerungen ansehen',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT benötigt ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs hat den API-Schlüssel abgelehnt (401).',
      gatewayAuthFailed: 'Gateway-Authentifizierung fehlgeschlagen — überprüfe deinen API_SERVER_KEY.',
      methodNotAllowed:
        'Das Desktop-Backend hat diese Anfrage abgelehnt (405 Methode nicht erlaubt). Starte OpenAmer Desktop neu.',
      microphonePermission: 'Mikrofonberechtigung wurde verweigert.',
      openaiRejectedApiKey: 'OpenAI hat den API-Schlüssel abgelehnt.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hat den API-Schlüssel abgelehnt (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS benötigt VOICE_TOOLS_OPENAI_KEY oder OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfiguriere Sprache-zu-Text, um den Sprachmodus zu nutzen.',
      couldNotStartSession: 'Sprachsitzung konnte nicht gestartet werden',
      microphoneAccessDenied: 'Mikrofonzugriff verweigert.',
      microphoneConstraintsUnsupported: 'Mikrofon-Einschränkungen werden von diesem Gerät nicht unterstützt.',
      microphoneFailed: 'Mikrofon fehlgeschlagen',
      microphoneInUse: 'Das Mikrofon wird bereits von einer anderen App verwendet.',
      microphonePermissionDenied: 'Mikrofonberechtigung wurde verweigert.',
      microphoneStartFailed: 'Mikrofonaufnahme konnte nicht gestartet werden.',
      microphoneUnsupported: 'Diese Laufzeitumgebung unterstützt keine Mikrofonaufnahme.',
      noMicrophone: 'Kein Mikrofon gefunden.',
      noSpeechDetected: 'Keine Sprache erkannt',
      playbackFailed: 'Sprachwiedergabe fehlgeschlagen',
      recordingFailed: 'Sprachaufnahme fehlgeschlagen',
      transcriptionFailed: 'Spracherkennung fehlgeschlagen',
      transcriptionUnavailable: 'Spracherkennung ist noch nicht verfügbar.',
      tryRecordingAgain: 'Versuche die Aufnahme erneut.',
      unavailable: 'Sprache nicht verfügbar'
    },
    native: {
      approvalTitle: 'Zustimmung erforderlich',
      approveAction: 'Genehmigen',
      rejectAction: 'Ablehnen',
      inputTitle: 'Eingabe erforderlich',
      inputBody: 'OpenAmer wartet auf deine Antwort.',
      turnDoneTitle: 'OpenAmer fertig',
      turnDoneBody: 'Die Antwort ist bereit.',
      turnErrorTitle: 'Vorgang fehlgeschlagen',
      backgroundDoneTitle: 'Hintergrundaufgabe abgeschlossen',
      backgroundFailedTitle: 'Hintergrundaufgabe fehlgeschlagen',
      creditsTitle: 'Guthaben'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software-Rendering aktiv — Remote-Anzeige erkannt (${reason}). GPU-Beschleunigung ist deaktiviert, um Flackern zu verhindern.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-Guthaben aufgebraucht',
    titleProvider: provider => `Guthaben aufgebraucht — ${provider}`,
    fallbackMessage: 'Dein Konto hat kein Guthaben mehr. Füge Guthaben hinzu, um fortzufahren.',
    openBilling: 'Abrechnung öffnen',
    addCredits: 'Guthaben hinzufügen',
    dismiss: 'Schließen'
  },
  titlebar: {
    minimize: 'Minimieren',
    maximize: 'Maximieren',
    closeWindow: 'Schließen',
    hideSidebar: 'Seitenleiste ausblenden',
    showSidebar: 'Seitenleiste einblenden',
    search: 'Suchen',
    searchTitle: 'Sitzungen, Ansichten und Aktionen durchsuchen',
    swapSidebarSides: 'Seitenleistenseiten tauschen',
    swapSidebarSidesTitle: 'Seiten der Sitzungen und des Dateibrowsers tauschen',
    hideRightSidebar: 'Rechte Seitenleiste ausblenden',
    showRightSidebar: 'Rechte Seitenleiste einblenden',
    muteHaptics: 'Haptik stummschalten',
    unmuteHaptics: 'Haptik einschalten',
    openSettings: 'Einstellungen öffnen',
    openStarmap: 'Speichergrafik öffnen',
    openKeybinds: 'Tastaturkürzel',
    layoutEditor: 'Layout-Editor',
    layoutEditorTitle: 'Layout-Editor — ⌘-Klick setzt Layout zurück'
  },
  keybinds: {
    title: 'Tastaturkürzel',
    subtitle: open => `Klicke ein Kürzel zum Ändern · ${open} öffnet dieses Panel erneut.`,
    search: 'Kürzel suchen…',
    rebind: 'Neu belegen',
    reset: 'Auf Standard zurücksetzen',
    resetAll: 'Alle zurücksetzen',
    pressKey: 'Drücke eine Taste…',
    set: 'festlegen',
    conflictWith: label => `Auch belegt mit „${label}”`,
    categories: {
      composer: 'Verfassen',
      profiles: 'Profil',
      session: 'Sitzung',
      navigation: 'Navigation',
      view: 'Ansicht'
    },
    actions: {
      'keybinds.openPanel': 'Tastaturkürzel öffnen',
      'nav.commandPalette': 'Befehlspalette öffnen',
      'nav.commandCenter': 'Befehlszentrale öffnen',
      'nav.settings': 'Einstellungen öffnen',
      'nav.profiles': 'Profile öffnen',
      'nav.skills': 'Fähigkeiten öffnen',
      'nav.messaging': 'Messaging öffnen',
      'nav.artifacts': 'Artefakte öffnen',
      'nav.cron': 'Geplante Aufgaben öffnen',
      'nav.agents': 'Agenten öffnen',
      'session.new': 'Neue Sitzung',
      'session.newTab': 'Neuer Sitzungs-Tab',
      'session.newWindow': 'Neues Fenster',
      'session.next': 'Nächste Sitzung',
      'session.prev': 'Vorherige Sitzung',
      'session.slot.1': 'Zu Sitzung 1 wechseln',
      'session.slot.2': 'Zu Sitzung 2 wechseln',
      'session.slot.3': 'Zu Sitzung 3 wechseln',
      'session.slot.4': 'Zu Sitzung 4 wechseln',
      'session.slot.5': 'Zu Sitzung 5 wechseln',
      'session.slot.6': 'Zu Sitzung 6 wechseln',
      'session.slot.7': 'Zu Sitzung 7 wechseln',
      'session.slot.8': 'Zu Sitzung 8 wechseln',
      'session.slot.9': 'Zu Sitzung 9 wechseln',
      'session.focusSearch': 'Sitzungen durchsuchen',
      'session.togglePin': 'Aktuelle Sitzung anheften / loslösen',
      'workspace.newWorktree': 'Neuer Worktree',
      'composer.focus': 'Composer fokussieren',
      'composer.modelPicker': 'Modellauswahl öffnen',
      'composer.voice': 'Sprachkonversation starten / beenden',
      'view.toggleSidebar': 'Sitzungsseitenleiste umschalten',
      'view.toggleRightSidebar': 'Dateibrowser umschalten',
      'view.toggleReview': 'Überprüfungsbereich umschalten',
      'view.showFiles': 'Dateibrowser anzeigen',
      'view.showTerminal': 'Terminal umschalten',
      'view.newTerminal': 'Neues Terminal',
      'view.nextTerminal': 'Nächstes Terminal',
      'view.prevTerminal': 'Vorheriges Terminal',
      'view.closeTerminal': 'Terminal schließen',
      'view.terminalSelection': 'Terminalauswahl an Composer senden',
      'view.closeTab': 'Tab schließen',
      'view.reopenTab': 'Geschlossenen Tab wieder öffnen',
      'view.flipPanes': 'Seitenleistenseiten tauschen',
      'appearance.toggleMode': 'Hell / Dunkel umschalten',
      'profile.default': 'Zum Standardprofil wechseln',
      'profile.switch.1': 'Zu Profil 1 wechseln',
      'profile.switch.2': 'Zu Profil 2 wechseln',
      'profile.switch.3': 'Zu Profil 3 wechseln',
      'profile.switch.4': 'Zu Profil 4 wechseln',
      'profile.switch.5': 'Zu Profil 5 wechseln',
      'profile.switch.6': 'Zu Profil 6 wechseln',
      'profile.switch.7': 'Zu Profil 7 wechseln',
      'profile.switch.8': 'Zu Profil 8 wechseln',
      'profile.switch.9': 'Zu Profil 9 wechseln',
      'profile.switch.10': 'Zu Profil 10 wechseln',
      'profile.switch.11': 'Zu Profil 11 wechseln',
      'profile.switch.12': 'Zu Profil 12 wechseln',
      'profile.switch.13': 'Zu Profil 13 wechseln',
      'profile.switch.14': 'Zu Profil 14 wechseln',
      'profile.switch.15': 'Zu Profil 15 wechseln',
      'profile.switch.16': 'Zu Profil 16 wechseln',
      'profile.switch.17': 'Zu Profil 17 wechseln',
      'profile.switch.18': 'Zu Profil 18 wechseln',
      'profile.next': 'Nächstes Profil',
      'profile.prev': 'Vorheriges Profil',
      'profile.toggleAll': 'Alle-Profile-Ansicht umschalten',
      'profile.create': 'Profil erstellen',
      'composer.send': 'Nachricht senden',
      'composer.newline': 'Neue Zeile einfügen',
      'composer.steer': 'Laufenden Durchlauf steuern',
      'composer.queue': 'Nachricht in Warteschlange',
      'composer.sendQueued': 'Nächsten Durchlauf aus Warteschlange senden',
      'composer.mention': 'Dateien, Ordner, URLs referenzieren',
      'composer.slash': 'Slash-Befehlspalette',
      'composer.help': 'Schnellhilfe',
      'composer.history': 'Popover / Verlauf durchlaufen',
      'composer.cancel': 'Popover schließen · Durchlauf abbrechen'
    }
  },
  language: {
    label: 'Sprache',
    description: 'Wähle die Sprache für die Desktop-Oberfläche.',
    saving: 'Sprache wird gespeichert…',
    saveError: 'Sprachupdate fehlgeschlagen',
    switchTo: 'Sprache wechseln',
    searchPlaceholder: 'Sprachen durchsuchen…',
    noResults: 'Keine Sprachen gefunden'
  },
  settings: {
    closeSettings: 'Einstellungen schließen',
    exportConfig: 'Konfiguration exportieren',
    importConfig: 'Konfiguration importieren',
    resetToDefaults: 'Auf Standard zurücksetzen',
    resetConfirm: 'Alle Einstellungen auf OpenAmer-Standard zurücksetzen?',
    exportFailed: 'Export fehlgeschlagen',
    resetFailed: 'Zurücksetzen fehlgeschlagen',
    nav: {
      groups: {
        chat: 'Chat & Antworten',
        connect: 'Zugang & Schlüssel',
        behavior: 'Verhalten',
        surface: 'Oberfläche',
        system: 'System'
      },
      appearanceViews: {
        display: 'Anzeige',
        language: 'Sprache',
        pet: 'Haustier',
        theme: 'Design'
      },
      modelViews: {
        main: 'Hauptmodell',
        fallback: 'Fallback-Modelle',
        auxiliary: 'Hilfsmodelle',
        subagents: 'Subagenten',
        moa: 'Mischung von Agenten'
      },
      providers: 'Anbieter',
      providerAccounts: 'Konten',
      providerApiKeys: 'API-Schlüssel',
      providerCustomEndpoints: 'Benutzerdefinierte Endpunkte',
      gateway: 'Zugang',
      apiKeys: 'Tools & Schlüssel',
      keybinds: 'Tastaturkürzel',
      keysTools: 'Werkzeuge',
      keysSettings: 'Einstellungen',
      mcp: 'MCP',
      archivedChats: 'Archivierte Chats',
      about: 'Über',
      billing: 'Abrechnung',
      notifications: 'Benachrichtigungen',
      plugins: 'Erweiterungen'
    },
    plugins: {
      title: 'Desktop-Plugins',
      blurb:
        'UI-Erweiterungen, die in diese App geladen werden — entweder im Build enthalten oder in den Desktop-Plugins-Ordner gelegt (auch solche, die OpenAmer selbst erstellt). Deaktivieren entfernt ein Plugin live und übersteht Neustarts.',
      count: n => `${n} installiert`,
      openFolder: 'Plugins-Ordner öffnen',
      manage: 'Agent-Plugins verwalten',
      rescan: 'Erneut scannen',
      reveal: 'Im Dateimanager anzeigen',
      enable: 'Aktivieren',
      disable: 'Deaktivieren',
      failed: 'fehlgeschlagen',
      empty: 'Noch keine Desktop-Plugins installiert.',
      kinds: {
        bundled: 'integriert',
        disk: 'auf Datenträger',
        runtime: 'Laufzeit'
      }
    },
    notifications: {
      title: 'Benachrichtigungen',
      intro:
        'Native Desktop-Benachrichtigungen, getrennt von In-App-Toasts. Diese sind gerätebezogen — jeder Computer behält seine eigenen Einstellungen.',
      enableAll: 'Benachrichtigungen aktivieren',
      enableAllDesc: 'Hauptschalter. Ausschalten, um alle folgenden Benachrichtigungen zu stummschalten.',
      focusedHint: 'Abschlussbenachrichtigungen werden nur ausgelöst, während OpenAmer im Hintergrund ist.',
      kinds: {
        approval: {
          label: 'Zustimmung erforderlich',
          description: 'Ein Befehl wartet auf deine Genehmigung oder Ablehnung.'
        },
        input: {
          label: 'Eingabe erforderlich',
          description: 'OpenAmer hat eine Frage gestellt oder benötigt ein Passwort oder Geheimnis.'
        },
        turnDone: {
          label: 'Antwort bereit',
          description: 'Ein Durchlauf wurde abgeschlossen, während OpenAmer im Hintergrund war.'
        },
        turnError: {
          label: 'Durchlauf fehlgeschlagen',
          description: 'Ein Durchlauf endete mit einem Fehler.'
        },
        backgroundDone: {
          label: 'Hintergrundaufgabe abgeschlossen',
          description: 'Ein im Hintergrund ausgeführter Terminalbefehl wurde abgeschlossen.'
        },
        credits: {
          label: 'Guthaben-Warnungen',
          description: 'Guthabenzugriff wurde pausiert oder wiederhergestellt.'
        }
      },
      test: 'Testbenachrichtigung senden',
      testTitle: 'OpenAmer',
      testBody: 'Benachrichtigungen funktionieren.',
      testSent:
        'Test gesendet. Wenn nichts erscheint, überprüfe die OS-Benachrichtigungsberechtigungen und den Fokus/Nicht-stören-Modus.',
      testUnsupported: 'Dieses System unterstützt keine nativen Benachrichtigungen.',
      completionSoundTitle: 'Abschlusston',
      completionSoundDesc:
        'Wird abgespielt, wenn ein Agentendurchlauf abgeschlossen ist. Wähle einen Klang und höre hier eine Vorschau.',
      completionSoundPreview: 'Vorschau'
    },
    sections: {
      model: 'Modell',
      chat: 'Unterhaltung',
      appearance: 'Darstellung',
      workspace: 'Arbeitsbereich',
      safety: 'Sicherheit',
      memory: 'Speicher & Kontext',
      voice: 'Stimme',
      advanced: 'Erweitert'
    },
    searchPlaceholder: {
      about: 'Über OpenAmer Desktop',
      config: 'Einstellungen durchsuchen...',
      gateway: 'Gateway-Verbindung...',
      keys: 'API-Schlüssel durchsuchen...',
      mcp: 'MCP-Server durchsuchen...',
      sessions: 'Archivierte Sitzungen durchsuchen...'
    },
    modeOptions: {
      light: {
        label: 'Hell',
        description: 'Helle Desktop-Oberflächen'
      },
      dark: {
        label: 'Dunkel',
        description: 'Blendfreier Arbeitsbereich'
      },
      system: {
        label: 'System',
        description: 'OS-Darstellung folgen'
      }
    },
    customEndpoints: {
      title: 'Benutzerdefinierte Endpunkte',
      delete: 'Endpunkt löschen',
      emptyTitle: 'Keine benutzerdefinierten Endpunkte',
      emptyDesc: 'Füge unten einen OpenAI-kompatiblen Endpunkt hinzu.',
      providerId: 'Anbieter-ID',
      endpointUrl: 'Endpunkt-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-Schlüssel',
      useForNewChats: 'Für neue Chats verwenden',
      discover: 'Modelle erkennen',
      newEndpoint: 'Neuer Endpunkt'
    },
    computerUse: {
      checking: 'Prüfe Computer-Use-Status…',
      installHint: 'Installiere unten das cua-driver-Backend, um diesen Rechner zu steuern.',
      screenRecording: 'Bildschirmaufnahme',
      driverHealth: 'Treiberstatus',
      ready: 'Computer Use ist bereit. Bitte den Agenten, eine App zu erfassen und darin zu klicken.'
    },
    uninstall: {
      dangerZone: 'Gefahrenzone',
      confirm: 'Deinstallation bestätigen',
      action: 'OpenAmer deinstallieren',
      guiTitle: 'Nur die Chat-Oberfläche deinstallieren',
      guiDesc: 'Entfernt diese Desktop-App. OpenAmer-Agent, Konfiguration und Chats bleiben erhalten.',
      guiConsequence: 'die Desktop-Chat-Oberfläche (diese App und ihre Daten)',
      liteTitle: 'GUI + Agent deinstallieren, Daten behalten',
      liteDesc:
        'Entfernt App und OpenAmer-Agent, behält aber Konfiguration, Chats und Geheimnisse für eine spätere Neuinstallation.',
      liteConsequence: 'die Chat-Oberfläche und den OpenAmer-Agenten (Konfiguration, Chats und Geheimnisse bleiben)',
      fullTitle: 'Alles deinstallieren',
      fullDesc: 'Entfernt App, Agent und alle Nutzerdaten - Konfiguration, Chats, geplante Jobs, Geheimnisse, Logs.',
      fullConsequence: 'ALLES - Chat-Oberfläche, OpenAmer-Agent sowie Konfiguration, Chats, Geheimnisse und Logs'
    },
    billingUi: {
      threshold: 'Schwelle',
      thresholdAria: 'Schwelle für automatisches Nachladen',
      reloadTo: 'Nachladen bis',
      reloadToAria: 'Betrag, bis zu dem nachgeladen wird',
      turnOffQuestion: 'Automatisches Nachladen ausschalten?',
      turnOff: 'Ausschalten',
      disable: 'Deaktivieren',
      openVerification: 'Verifizierungsseite öffnen',
      dismiss: 'Ausblenden',
      waiting: 'Warte auf Bestätigungslink…',
      verifyToContinue: 'Zum Fortfahren verifizieren',
      openPortal: 'Portal öffnen',
      currentPlan: 'Aktueller Tarif',
      scheduled: 'Geplant',
      downgrade: 'Herabstufen',
      backToBilling: 'Zurück zur Abrechnung',
      plans: 'Tarife',
      noPlans: 'Derzeit sind keine Tarife zum Wechseln verfügbar.',
      tryAgain: 'Erneut versuchen'
    },
    memoryProvider: {
      loadFailed: error => `Einstellungen des Speicher-Providers konnten nicht geladen werden: ${error}`,
      retry: 'Erneut versuchen',
      loading: 'Lade Einstellungen des Speicher-Providers...',
      settingsTitle: label => `${label}-Einstellungen`,
      pillSet: label => `${label} gesetzt`,
      pillUnset: label => `${label} nicht gesetzt`,
      fullConfig: 'Vollständige Konfiguration…'
    },
    appearance: {
      title: 'Darstellung',
      intro:
        'Dies sind Desktop-spezifische Anzeigeeinstellungen. Der Modus steuert die Helligkeit; das Thema steuert die Akzentpalette und die Chat-Oberflächengestaltung.',
      colorMode: 'Farbmodus',
      colorModeDesc: 'Wähle einen festen Modus oder lasse OpenAmer der Systemeinstellung folgen.',
      toolViewTitle: 'Tool-Aufruf-Anzeige',
      toolViewDesc: 'Produktiv blendet rohe Tool-Nutzdaten aus; Technisch zeigt vollständige Ein-/Ausgaben.',
      uiScaleTitle: 'UI-Skalierung',
      uiScaleDesc: (percent: number) =>
        `Skaliert Text und Steuerelemente in der gesamten App. Cmd/Ctrl mit +, - und 0 funktioniert auch. Aktuell: ${percent}%.`,
      translucencyTitle: 'Fenstertransluzenz',
      translucencyDesc: 'Sieh deinen Desktop durch das gesamte Fenster. Nur macOS und Windows.',
      backdropTitle: 'Chat-Hintergrund',
      backdropDesc: 'Das dezenten Statuenbild hinter der Konversation.',
      embedsTitle: 'Inline-Einbettungen',
      embedsDesc:
        'Reiche Vorschauen werden von Drittanbieter-Seiten geladen (YouTube, X, …). „Fragen" zeigt einen Platzhalter, bis du jede Seite erlaubst; „Immer" lädt sie automatisch; „Aus" behält einfache Links bei.',
      embedsAsk: 'Fragen',
      embedsAlways: 'Immer',
      embedsOff: 'Aus',
      embedsReset: (count: number) => `Zurücksetzen ${count} erlaubt ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkt',
      productDesc: 'Menschenfreundliche Tool-Aktivität mit prägnanten Zusammenfassungen.',
      technical: 'Technisch',
      technicalDesc: 'Rohdaten von Tool-Argumenten/Ergebnissen und niedrigstufige Details einbeziehen.',
      themeTitle: 'Design',
      themeDescriptions: {
        cyberpunk: 'Neon-Grün auf Schwarz — Matrix-Terminal',
        ember: 'Warmes Karmesin und Bronze — Schmiede-Stimmung',
        midnight: 'Tiefes Blauviolett mit kühlen Akzenten',
        mono: 'Klares Graustufen-Design — minimal und fokussiert',
        openamer: 'Glasneutrale Töne mit OpenAmer-Blau als Akzent',
        'openamer-2026': 'Neutrale Grautöne, fast schwarze Aktionen, Pill-Composer — der 2026-Standard',
        slate: 'Kühles Schieferblau — fokussiertes Entwickler-Theme'
      },
      themeDesc: 'Nur Desktop-Paletten. Der ausgewählte Modus wird darüber angewendet.',
      themeSearchPlaceholder: 'Themes durchsuchen oder im VS-Code-Marketplace suchen…',
      themeMarketplaceTag: 'Aus dem VS-Code-Marketplace',
      themeProfileNote: profile => `Für das Profil ${profile} gespeichert — jedes Profil behält sein eigenes Design.`,
      installTitle: 'Aus VS Code installieren',
      installDesc:
        'Füge eine Marketplace-Erweiterungs-ID ein (z. B. dracula-theme.theme-dracula), um ihr Farbdesign in eine Desktop-Palette zu konvertieren.',
      installPlaceholder: 'Herausgeber.Erweiterung',
      installButton: 'Installieren',
      installing: 'Installiere…',
      installError: 'Dieses Design konnte nicht installiert werden.',
      installed: name => `„${name}” installiert.`,
      removeTheme: 'Design entfernen',
      importedBadge: 'Importiert',
      pet: {
        title: 'Haustier',
        intro:
          'Nimm ein animiertes Petdex-Maskottchen an, das über der App schwebt und auf OpenAmers Aktivitäten reagiert — läuft während Tool-Ausführungen, feiert Erfolge, schmollt bei Fehlern.',
        restartHint:
          'Haustiere benötigen einen kurzen Neustart — die laufende App wurde gestartet, bevor diese Funktion hinzugefügt wurde. Beende OpenAmer und öffne es erneut, dann komme hierher zurück.',
        on: 'An',
        off: 'Aus',
        scaleTitle: 'Größe',
        scaleDesc: 'Größe des schwebenden Maskottchens ändern. Wirkt überall sofort.',
        roamTitle: 'Herumwandern',
        roamDesc: 'Lass das Haustier im Leerlauf eigenständig im Fenster umherwandern.',
        chooseTitle: 'Ein Haustier wählen',
        chooseDesc: 'Durch die Auswahl wird es installiert (falls nötig) und aktiviert.',
        searchPlaceholder: 'Haustiere durchsuchen…',
        unreachable:
          'Die Petdex-Galerie konnte nicht erreicht werden. Überprüfe deine Verbindung und öffne diese Seite erneut.',
        noMatch: query => `Keine Haustiere gefunden für „${query}".`,
        installedTag: 'installiert',
        generatedTag: 'Generiert',
        countCapped: (cap, total) => `Zeige ${cap} von ${total} — gib Text ein, um die Auswahl einzugrenzen.`,
        count: n => `${n} ${n === 1 ? 'Haustier' : 'Haustiere'}.`,
        uninstall: name => `${name} deinstallieren`,
        delete: name => `${name} löschen`,
        deleteTitle: name => `${name} löschen?`,
        deleteBody: 'Dies löscht das Haustier endgültig — es kann nicht erneut installiert werden.',
        deleteConfirm: 'Löschen',
        rename: name => `${name} umbenennen`,
        renameTitle: 'Haustier umbenennen',
        renamePlaceholder: 'Name des Haustiers',
        renameSave: 'Speichern',
        exportPet: name => `${name} exportieren`,
        adoptFailed: slug => `${slug} konnte nicht angenommen werden`,
        uninstallFailed: slug => `${slug} konnte nicht deinstalliert werden`,
        renameFailed: slug => `${slug} konnte nicht umbenannt werden`,
        exportFailed: slug => `${slug} konnte nicht exportiert werden`,
        noneAvailable: 'Derzeit sind keine Haustiere verfügbar.',
        turnOnFailed: 'Haustier konnte nicht aktiviert werden.',
        turnOffFailed: 'Haustier konnte nicht deaktiviert werden.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version nicht verfügbar',
      updates: 'Aktualisierungen',
      checkNow: 'Jetzt prüfen',
      checking: 'Prüfe…',
      seeWhatsNew: 'Neuerungen ansehen',
      updateNow: 'Jetzt aktualisieren',
      releaseNotes: 'Versionshinweise',
      onLatest: 'Du hast die neueste Version.',
      installing: 'Ein Update wird derzeit installiert.',
      cantUpdate: 'Dieser Build kann sich nicht aus der App heraus aktualisieren.',
      cantReach: 'Der Update-Server konnte nicht erreicht werden.',
      tapCheck: 'Klicke „Jetzt prüfen", um nach Updates zu suchen.',
      updateReady: count =>
        `Ein neues Update ist bereit (${count} ${count === 1 ? 'Änderung' : 'Änderungen'} enthalten).`,
      lastChecked: age => `Zuletzt geprüft ${age}`,
      justNowSuffix: ' · gerade eben',
      automaticUpdates: 'Automatische Updates',
      automaticUpdatesDesc:
        'OpenAmer sucht im Hintergrund automatisch nach Updates und benachrichtigt dich, wenn eines bereit ist.',
      branchCommit: (branch, commit) => `Zweig ${branch} · Commit ${commit}`,
      never: 'nie',
      justNow: 'gerade eben',
      minAgo: count => `vor ${count} Min`,
      hoursAgo: count => `vor ${count} Std`,
      daysAgo: count => `vor ${count} Tagen`
    },
    config: {
      none: 'Keine',
      noneParen: '(keine)',
      builtinOnly: 'Nur integrierte',
      notSet: 'Nicht gesetzt',
      commaSeparated: 'Komma-getrennte Werte',
      loading: 'Lade OpenAmer-Konfiguration...',
      emptyTitle: 'Nichts zu konfigurieren',
      emptyDesc: 'Dieser Abschnitt hat keine einstellbaren Optionen.',
      failedLoad: 'Einstellungen konnten nicht geladen werden',
      autosaveFailed: 'Automatisches Speichern fehlgeschlagen',
      imported: 'Konfiguration importiert',
      invalidJson: 'Ungültiges Konfig-JSON',
      keepAwakeTitle: 'Computer wach halten',
      keepAwakeDesc:
        'Verhindert, dass dieser Rechner in den Schlafmodus fällt, damit lange oder nächtliche Durchläufe weiterlaufen. Der Bildschirm kann sich trotzdem dimmen.'
    },
    credentials: {
      pasteKey: 'Schlüssel einfügen',
      pasteLabelKey: label => `${label}-Schlüssel einfügen`,
      optional: 'Optional',
      enterValueFirst: 'Gib zuerst einen Wert ein.',
      couldNotSave: 'Anmeldedaten konnten nicht gespeichert werden.',
      remove: 'Entfernen',
      getKey: 'Schlüssel holen',
      saving: 'Speichern'
    },
    envActions: {
      actionsFor: label => `Aktionen für ${label}`,
      credentialActions: 'Anmeldedaten-Aktionen',
      manageInKeys: 'In API-Schlüsseln verwalten',
      docs: 'Dokumentation',
      hideValue: 'Wert ausblenden',
      revealValue: 'Wert anzeigen',
      replace: 'Ersetzen',
      set: 'Setzen',
      clear: 'Löschen'
    },
    gateway: {
      loading: 'Lade Gateway-Einstellungen...',
      unavailableTitle: 'Gateway-Einstellungen nicht verfügbar',
      unavailableDesc: 'Die Desktop-IPC-Brücke macht Gateway-Einstellungen nicht zugänglich.',
      title: 'Gateway-Verbindung',
      envOverride: 'Env-Überschreibung',
      intro:
        'OpenAmer Desktop startet standardmäßig ein eigenes lokales Gateway. Verwende ein Remote-Gateway, wenn diese App ein bereits laufendes OpenAmer-Backend auf einem anderen Rechner oder hinter einem vertrauenswürdigen Proxy steuern soll. Wähle unten ein Profil aus, um ihm einen eigenen Remote-Host zu geben.',
      appliesTo: 'Gilt für',
      allProfiles: 'Alle Profile',
      defaultConnection: 'Standardverbindung für jedes Profil ohne eigene Überschreibung.',
      profileConnection: profile =>
        `Verbindung, die nur verwendet wird, wenn „${profile}” das aktive Profil ist. Wähle „Standard-Gateway verwenden", um die Überschreibung zu entfernen.`,
      envOverrideTitle: 'Umgebungsvariablen steuern diese Desktop-Sitzung.',
      envOverrideDesc:
        'Setze OPENAMER_DESKTOP_REMOTE_URL und OPENAMER_DESKTOP_REMOTE_TOKEN zurück, um die unten gespeicherte Einstellung zu verwenden.',
      modeTitle: 'Verbindungsmodus',
      localTitle: 'Lokales Gateway',
      localDesc:
        'Starte ein privates OpenAmer-Backend auf localhost. Dies ist die Standardeinstellung und funktioniert offline.',
      inheritTitle: 'Standard-Gateway verwenden',
      inheritDesc: 'Entferne die Überschreibung dieses Profils und verwende die Standardverbindung.',
      remoteTitle: 'Remote-Gateway',
      remoteDesc: 'Verbinde diese Desktop-Shell mit einem entfernten OpenAmer-Backend.',
      remoteAuthHint:
        'Gehostete Gateways verwenden OAuth oder einen Benutzernamen und ein Passwort; selbst gehostete können ein Sitzungstoken verwenden.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Melde dich einmal bei OpenAmer Cloud an und wähle aus den Agenten deines Kontos — keine URL zum Einfügen.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Bei OpenAmer Cloud anmelden',
      cloudSignedIn: 'Bei OpenAmer Cloud angemeldet',
      cloudNeedsSignIn: 'Melde dich bei OpenAmer Cloud an, um die Agenten deines Kontos zu entdecken.',
      cloudSignedInDesc: 'Du bist angemeldet. Wähle unten einen Agenten; die Sitzung wird automatisch aktualisiert.',
      cloudAgentsTitle: 'Deine Agenten',
      cloudOrgPickerTitle: 'Eine Organisation wählen',
      cloudOrgSelect: 'Auswählen',
      cloudOrgChange: 'Organisation wechseln',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudLoadingAgents: 'Lade deine Agenten…',
      cloudNoAgents: {
        before: 'Keine Agenten auf diesem Konto gefunden. Erstelle einen im ',
        linkText: 'OpenAmer-Portal',
        after: ', dann aktualisiere.'
      },
      cloudRefresh: 'Aktualisieren',
      cloudConnect: 'Verbinden',
      cloudConnecting: 'Verbinde…',
      cloudDiscoverFailed: 'Deine OpenAmer-Cloud-Agenten konnten nicht geladen werden',
      cloudConnectFailed: 'Verbindung zu diesem Agenten konnte nicht hergestellt werden',
      cloudSignInFailed: 'OpenAmer-Cloud-Anmeldung fehlgeschlagen',
      cloudSignedOutTitle: 'Von OpenAmer Cloud abgemeldet',
      cloudSignedOutMessage: 'Die OpenAmer-Cloud-Sitzung wurde gelöscht.',
      cloudConnectedTitle: 'Verbunden',
      cloudConnectedPill: 'Verbunden',
      cloudConnectedTo: name => `Verbunden mit ${name}.`,
      cloudAgentProvisioning: 'Wird bereitgestellt…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Remote-URL',
      remoteUrlDesc: 'Basis-URL für das Remote-Dashboard-Backend. Pfadpräfixe werden unterstützt, z. B. /openamer.',
      probing: 'Prüfe, wie dieses Gateway authentifiziert…',
      probeError:
        'Dieses Gateway konnte noch nicht erreicht werden. Überprüfe die URL — die Authentifizierungsmethode wird angezeigt, sobald es antwortet.',
      signedIn: 'Angemeldet',
      signIn: 'Anmelden',
      signOut: 'Abmelden',
      signInWith: provider => `Mit ${provider} anmelden`,
      authTitle: 'Authentifizierung',
      authSignedInPassword:
        'Dieses Gateway verwendet einen Benutzernamen und ein Passwort. Du bist angemeldet; die Sitzung wird automatisch aktualisiert.',
      authSignedInOauth:
        'Dieses Gateway verwendet OAuth. Du bist angemeldet; die Sitzung wird automatisch aktualisiert.',
      authNeedsPassword:
        'Dieses Gateway verwendet einen Benutzernamen und ein Passwort. Melde dich an, um diese Desktop-App zu autorisieren.',
      authNeedsOauth: provider =>
        `Dieses Gateway verwendet OAuth. Melde dich mit ${provider} an, um diese Desktop-App zu autorisieren.`,
      tokenTitle: 'Sitzungstoken',
      tokenDesc:
        'Das Dashboard-Sitzungstoken für REST- und WebSocket-Zugriff. Leer lassen, um das gespeicherte Token zu behalten.',
      existingToken: value => `Vorhandenes Token ${value}`,
      savedToken: 'gespeichert',
      pasteSessionToken: 'Sitzungstoken einfügen',
      testRemote: 'Remote testen',
      saveForRestart: 'Für nächsten Neustart speichern',
      saveAndReconnect: 'Speichern und erneut verbinden',
      diagnostics: 'Diagnose',
      diagnosticsDesc: 'Zeige desktop.log im Dateimanager — nützlich, wenn das Gateway nicht startet.',
      openLogs: 'Logs öffnen',
      incompleteTitle: 'Remote-Gateway unvollständig',
      incompleteSignIn: 'Gib eine Remote-URL ein und melde dich an, bevor du zu Remote wechselst.',
      incompleteToken: 'Gib eine Remote-URL und ein Sitzungstoken ein, bevor du zu Remote wechselst.',
      incompleteSignInTest: 'Gib eine Remote-URL ein und melde dich an, bevor du testest.',
      incompleteTokenTest: 'Gib eine Remote-URL und ein Sitzungstoken ein, bevor du testest.',
      enterUrlFirst: 'Gib zuerst eine Remote-URL ein.',
      restartingTitle: 'Gateway-Verbindung wird neu gestartet',
      savedTitle: 'Gateway-Einstellungen gespeichert',
      restartingMessage:
        'OpenAmer Desktop wird mit den gespeicherten Einstellungen neu verbinden — die Shell bleibt geöffnet.',
      savedMessage: 'Für den nächsten Neustart gespeichert.',
      connectedTo: (baseUrl, version) => `Verbunden mit ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote-Gateway erreichbar',
      signedOutTitle: 'Abgemeldet',
      signedOutMessage: 'Die Remote-Gateway-Sitzung wurde gelöscht.',
      failedLoad: 'Gateway-Einstellungen konnten nicht geladen werden',
      signInFailed: 'Anmeldung fehlgeschlagen',
      signOutFailed: 'Abmeldung fehlgeschlagen',
      testFailed: 'Remote-Gateway-Test fehlgeschlagen',
      applyFailed: 'Gateway-Einstellungen konnten nicht übernommen werden',
      saveFailed: 'Gateway-Einstellungen konnten nicht gespeichert werden',
      sshTitle: 'Per SSH verbinden',
      sshDesc:
        'OpenAmer wird per SSH auf dem entfernten Rechner gestartet und zu dieser App getunnelt — nichts muss selbst gestartet oder freigegeben werden. Erfordert funktionierenden schlüsselbasierten SSH-Zugang zum Host.',
      sshTrustHint: 'Der erste präsentierte Host-Key wird vertraut und fixiert; spätere Änderungen schlagen fehl.',
      sshHostTitle: 'Rechner',
      sshHostDesc: 'benutzer@host oder ein Host-Alias aus ~/.ssh/config.',
      sshHostPick: 'Wähle einen Host…',
      sshHostPickTitle: 'Rechner',
      sshHostPickDesc: 'Ein Host-Alias aus ~/.ssh/config oder „Benutzerdefiniert", um einen einzugeben.',
      sshHostCustom: 'Benutzerdefiniert (manuell eingeben)…',
      sshUserTitle: 'Benutzer',
      sshUserDesc: 'Leer = ~/.ssh/config oder aktueller Benutzer.',
      sshUserPlaceholder: 'aus ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Leer = 22 oder der Port aus ~/.ssh/config.',
      sshKeyTitle: 'Identitätsdatei',
      sshKeyDesc: 'Pfad zum privaten Schlüssel. Leer = ssh-agent oder ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-Pfad (optional)',
      sshOpenAmerPathDesc: 'Vollständiger Pfad zur entfernten OpenAmer-Binärdatei. Leer = automatische Erkennung.',
      sshOpenAmerPathPlaceholder: 'automatisch erkennen',
      sshTestConnection: 'SSH testen',
      sshConnect: 'Verbinden',
      sshButtonsHint: '„Speichern" übernimmt beim nächsten Start. „Verbinden" stellt jetzt eine Verbindung her.',
      sshReachable: (host, platform) => `Erreichbar: ${host} (${platform}) — OpenAmer gefunden`,
      sshIncompleteHost: 'Gib einen SSH-Host ein, bevor du dich verbindest.',
      sshErrUnreachable: 'Dieser Host war über SSH nicht erreichbar. Überprüfe Host, Port und dein Netzwerk.',
      sshErrAuth:
        'SSH-Authentifizierung fehlgeschlagen. Lade deinen Schlüssel in den ssh-agent (ssh-add) oder setze eine IdentityFile in ~/.ssh/config — OpenAmer führt ssh nicht interaktiv aus.',
      sshErrHostKey:
        'Der Host-Key hat sich SEIT deiner letzten Verbindung GEÄNDERT. Stelle sicher, dass dies erwartet wird, führe dann ssh-keygen -R <host> aus und verbinde erneut.',
      sshErrNotInstalled:
        'OpenAmer ist nicht auf dem entfernten Host installiert. Installiere es dort (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oder setze den OpenAmer-Pfad.',
      sshErrPlatform:
        'Nicht unterstützte entfernte Plattform. Der SSH-Modus von OpenAmer Desktop unterstützt Linux-, macOS- und Windows-Remote-Hosts.',
      sshErrTimeout:
        'SSH-Verbindung hat Zeitüberschreitung. Der Host ist möglicherweise nicht erreichbar oder im Ruhezustand.',
      sshErrUpdateRequired: 'Aktualisiere OpenAmer auf dem entfernten Host, bevor du dich mit Desktop SSH verbindest.',
      sshErrUnknown: 'SSH-Verbindung fehlgeschlagen.'
    },
    keys: {
      loading: 'Lade API-Schlüssel und Anmeldedaten...',
      failedLoad: 'API-Schlüssel konnten nicht geladen werden',
      empty: 'In dieser Kategorie ist noch nichts konfiguriert.'
    },
    mcp: {
      loading: 'Lade MCP-Server...',
      failedLoad: 'MCP-Konfiguration konnte nicht geladen werden',
      nameRequiredTitle: 'Name erforderlich',
      nameRequiredMessage: 'Gib diesem MCP-Server einen Konfigurationsschlüssel.',
      objectRequired: 'Server-Konfiguration muss ein JSON-Objekt sein',
      invalidJson: 'Ungültiges MCP-JSON',
      saveFailed: 'Speichern fehlgeschlagen',
      removeFailed: 'Entfernen fehlgeschlagen',
      gatewayUnavailableTitle: 'Gateway nicht verfügbar',
      gatewayUnavailableMessage: 'Verbinde das Gateway erneut, bevor du MCP neu lädst.',
      reloadedTitle: 'MCP-Tools neu geladen',
      reloadedMessage: 'Neue Tool-Schemata gelten für frische Durchläufe.',
      reloadFailed: 'MCP-Neuladen fehlgeschlagen',
      savedTitle: 'MCP-Server gespeichert',
      savedMessage: name => `${name} wird nach MCP-Neuladen übernommen.`,
      newServer: 'Neuer Server',
      reload: 'MCP neu laden',
      reloading: 'Lade neu...',
      emptyTitle: 'Keine MCP-Server',
      emptyDesc: 'Füge einen STDIO- oder HTTP-Server hinzu, um MCP-Tools bereitzustellen.',
      disabled: 'deaktiviert',
      editServer: 'Server bearbeiten',
      name: 'Name',
      serverJson: 'Server-JSON',
      remove: 'Entfernen',
      saveServer: 'Server speichern',
      test: 'Verbindung testen',
      testing: 'Teste...',
      testOk: count => `Verbunden — ${count} ${count === 1 ? 'Werkzeug' : 'Werkzeuge'} verfügbar`,
      testFailed: 'Verbindung fehlgeschlagen',
      enableServer: name => `${name} aktivieren`,
      disableServer: name => `${name} deaktivieren`,
      serverEnabled: name => `${name} aktiviert — gilt für neue Sitzungen.`,
      serverDisabled: name => `${name} deaktiviert — gilt für neue Sitzungen.`,
      toggleFailed: name => `${name} konnte nicht umgeschaltet werden`,
      tabServers: 'Server',
      tabCatalog: 'Katalog',
      catalogLoading: 'Lade MCP-Katalog...',
      catalogLoadFailed: 'MCP-Katalog konnte nicht geladen werden',
      catalogEmpty: 'Keine Katalogeinträge verfügbar.',
      catalogInstalled: 'Installiert',
      catalogEnabled: 'Aktiviert',
      catalogNeedsInstall: 'Build erforderlich',
      catalogInstall: 'Installieren',
      catalogInstalling: 'Installiere...',
      catalogInstallStarted: name => `Installiere ${name}... gilt für neue Sitzungen, wenn fertig.`,
      catalogInstallFailed: name => `Installation von ${name} fehlgeschlagen`,
      catalogEnvPrompt: name => `${name} erfordert Anmeldedaten`,
      catalogEnvRequired: 'Fülle die erforderlichen Werte aus, bevor du installierst.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktiviert`,
      statusConnecting: 'Verbinde…',
      statusNeedsAuth: 'Authentifizierung erforderlich',
      statusError: 'Fehler',
      statusOff: 'Aus',
      allServers: 'Alle Server',
      authenticatedTitle: 'Authentifiziert',
      authenticatedMessage: (server, count) => `${server}: ${count} Tools`,
      waitingForBrowser: 'Warte auf Browser…',
      authenticate: 'Authentifizieren',
      unsavedConnect: 'Nicht gespeichert — speichere mcp.json, um zu verbinden.',
      enableTool: tool => `${tool} aktivieren`,
      disableTool: tool => `${tool} deaktivieren`,
      noOutput: 'Noch keine Ausgabe.'
    },
    model: {
      loading: 'Lade Modellkonfiguration...',
      appliesDesc: 'Gilt für neue Sitzungen. Verwende die Modellauswahl im Composer, um den aktiven Chat zu wechseln.',
      provider: 'Anbieter',
      model: 'Modell',
      applying: 'Wende an...',
      defaultsLabel: 'Standardeinstellungen',
      reasoning: 'Denkprozess',
      reasoningOff: 'Aus',
      defaultsFailed: 'Standardmodelleinstellungen konnten nicht gespeichert werden',
      auxiliaryTitle: 'Hilfsmodelle',
      resetAllToMain: 'Alle auf Hauptmodell zurücksetzen',
      moaDesc:
        'Konfiguriere benannte Vorlagen, die als Modelle unter dem Anbieter „Mixture of Agents" erscheinen. Der Aggregator ist das handelnde Modell — er führt jeden Schritt der Tool-Schleife aus, und fast alle Kosten des Laufs werden seinem Anbieter berechnet.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'Aufgabe' : 'Aufgaben'} (${names}) läuft weiterhin auf ${provider}, nicht auf Ihrem Hauptmodell.`,
      otherProviders: 'andere Anbieter',
      setDefault: 'Als Standard festlegen',
      addPreset: 'Vorlage hinzufügen',
      addReference: 'Referenzmodell hinzufügen',
      aggregator: 'Aggregator',
      auxiliaryDesc:
        'Hilfsaufgaben werden standardmäßig auf dem Hauptmodell ausgeführt. Weise einer Aufgabe ein dediziertes Modell zu, um dies zu überschreiben.',
      setToMain: 'Auf Hauptmodell setzen',
      change: 'Ändern',
      autoUseMain: 'auto · Hauptmodell verwenden',
      providerDefault: '(Anbietervorgabe)',
      fallbackAdd: 'Fallback hinzufügen',
      fallbackEmpty: 'Keine Fallback-Modelle — das Standardmodell wird verwendet, es sei denn, es schlägt fehl.',
      notInCatalog:
        'ist nicht in der Modellliste dieses Anbieters — Aufrufe können auf ein Backup-Modell zurückfallen.',
      tasks: {
        vision: {
          label: 'Vision',
          hint: 'Bildanalyse'
        },
        web_extract: {
          label: 'Web-Extraktion',
          hint: 'Seitenzusammenfassung'
        },
        compression: {
          label: 'Komprimierung',
          hint: 'Kontextverdichtung'
        },
        skills_hub: {
          label: 'Skills-Hub',
          hint: 'Fähigkeitensuche'
        },
        approval: {
          label: 'Genehmigung',
          hint: 'Intelligente Auto-Genehmigung'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-Tool-Routing'
        },
        title_generation: {
          label: 'Titelgenerierung',
          hint: 'Sitzungstitel'
        },
        curator: {
          label: 'Kurator',
          hint: 'Fähigkeitennutzungs-Überprüfung'
        }
      }
    },
    providers: {
      connectAccount: 'Konto verbinden',
      haveApiKey: 'Hast du stattdessen einen API-Schlüssel?',
      intro:
        'Melde dich mit einem Abonnement an — kein API-Schlüssel zum Kopieren. OpenAmer führt die Browser-Anmeldung direkt in der App für dich durch.',
      connected: 'Verbunden',
      collapse: 'Einklappen',
      connectAnother: 'Weiteren Anbieter verbinden',
      otherProviders: 'Weitere Anbieter',
      disconnect: 'Trennen',
      disconnectInTerminal: 'Trennen (führt Entfernungsbefehl im Terminal aus)',
      removeConfirm: provider => `${provider} entfernen?`,
      removeExternalGeneric: provider => `${provider} wird von einer eigenen CLI verwaltet — entferne es dort.`,
      removeKeyManaged: provider =>
        `${provider} wird über einen API-Schlüssel konfiguriert. Entferne es unter API-Schlüssel.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} trennen? Dabei wird „${command}” im Terminal ausgeführt, um die Anmeldedaten zu löschen.`,
      removeTerminalRunning: provider => `Führe Trennung von ${provider} im Terminal aus…`,
      removedTitle: 'Konto entfernt',
      removedMessage: provider => `${provider} wurde entfernt.`,
      failedRemove: provider => `${provider} konnte nicht entfernt werden`,
      noProviderKeys: 'Keine Anbieter-API-Schlüssel verfügbar.',
      searchKeys: 'Anbieter durchsuchen…',
      noKeysMatch: 'Keine Anbieter entsprechen deiner Suche.',
      localEndpoint: {
        title: 'Lokaler / benutzerdefinierter Endpunkt',
        description:
          'Richte OpenAmer auf einen beliebigen OpenAI-kompatiblen Endpunkt aus (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Lade Anbieter...'
    },
    sessions: {
      loading: 'Lade archivierte Sitzungen…',
      archivedTitle: 'Archivierte Sitzungen',
      archivedIntro:
        'Archivierte Chats sind in der Seitenleiste ausgeblendet, behalten aber alle ihre Nachrichten. Strg/⌘-Klick auf einen Chat in der Seitenleiste, um ihn zu archivieren.',
      emptyArchivedTitle: 'Nichts archiviert',
      emptyArchivedDesc: 'Archiviere einen Chat, um ihn hier auszublenden.',
      unarchive: 'Wiederherstellen',
      deletePermanently: 'Endgültig löschen',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Wiederhergestellt',
      deleteConfirm: title => `„${title}” endgültig löschen? Dies kann nicht rückgängig gemacht werden.`,
      autoArchiveTitle: 'Alte Chats automatisch archivieren',
      autoArchiveDesc:
        'Archiviere automatisch Chats, die du eine Weile nicht mehr bearbeitet hast. Angeheftete Chats werden niemals archiviert, und es wird nichts gelöscht — archivierte Chats werden lediglich hierher verschoben.',
      autoArchiveDaysLabel: 'Archivieren nach',
      autoArchiveDaysUnit: 'Tagen der Inaktivität',
      autoArchiveFailed: 'Auto-Archivierung konnte nicht aktualisiert werden',
      defaultDirTitle: 'Standard-Projektverzeichnis',
      defaultDirDesc:
        'Neue Sitzungen starten in diesem Ordner, sofern kein anderer ausgewählt wird. Leer lassen, um das Benutzerverzeichnis zu verwenden.',
      defaultDirUpdated:
        'Standard-Projektverzeichnis aktualisiert — starte einen neuen Chat (Strg/⌘+N), damit die Änderung wirksam wird',
      defaultsTo: label => `Standardmäßig ${label}.`,
      change: 'Ändern',
      choose: 'Auswählen',
      clear: 'Löschen',
      notSet: 'Nicht gesetzt',
      failedLoad: 'Archivierte Sitzungen konnten nicht geladen werden',
      unarchiveFailed: 'Wiederherstellung fehlgeschlagen',
      deleteFailed: 'Löschen fehlgeschlagen',
      updateDirFailed: 'Standardverzeichnis konnte nicht aktualisiert werden',
      clearDirFailed: 'Standardverzeichnis konnte nicht gelöscht werden'
    },
    toolsets: {
      loadingConfig: 'Lade Konfiguration',
      savedTitle: 'Anmeldedaten gespeichert',
      savedMessage: key => `${key} aktualisiert.`,
      removedTitle: 'Anmeldedaten entfernt',
      removedMessage: key => `${key} entfernt.`,
      failedSave: key => `${key} konnte nicht gespeichert werden`,
      failedRemove: key => `${key} konnte nicht entfernt werden`,
      failedReveal: key => `${key} konnte nicht angezeigt werden`,
      removeConfirm: key => `${key} aus .env entfernen?`,
      set: 'Setzen',
      notSet: 'Nicht gesetzt',
      selectedTitle: 'Anbieter ausgewählt',
      selectedMessage: provider => `${provider} ist jetzt aktiv.`,
      failedSelect: provider => `${provider} konnte nicht ausgewählt werden`,
      failedLoad: 'Tool-Konfiguration konnte nicht geladen werden',
      noProviderOptions:
        'Dieses Toolset hat keine Anbieteroptionen — aktiviere es und es funktioniert mit deinem aktuellen Setup.',
      noProviders: 'Derzeit sind keine Anbieter für dieses Toolset verfügbar.',
      ready: 'Bereit',
      needsSignIn: 'Anmeldung erforderlich',
      needsSetup: 'Einrichtung erforderlich',
      openamerIncluded: 'Im OpenAmer-Abonnement enthalten — melde dich im OpenAmer-Portal an, um zu aktivieren.',
      openamerAuthNeededTitle: 'Im OpenAmer-Portal anmelden',
      openamerAuthNeededMessage: provider =>
        `${provider} ist gespeichert, wird aber erst aktiviert, wenn du dich im OpenAmer-Portal anmeldest.`,
      openamerAuthSignIn: 'Anmelden',
      openamerAuthDoneTitle: 'OpenAmer-Portal verbunden',
      openamerAuthDoneMessage: 'Deine Abonnement-Backends sind jetzt aktiv.',
      openamerAuthFailed: 'OpenAmer-Portal-Anmeldung wurde nicht abgeschlossen',
      noApiKeyRequired: 'Kein API-Schlüssel erforderlich.',
      postSetupHint: step =>
        `Dieses Backend benötigt eine einmalige Installation (${step}). Wird auf diesem Rechner ausgeführt — kann einige Minuten dauern.`,
      postSetupInstalledHint: 'Installiert. Führe die Einrichtung nur erneut aus, wenn etwas nicht funktioniert.',
      postSetupRun: 'Einrichtung ausführen',
      postSetupRerun: 'Einrichtung erneut ausführen',
      postSetupInstalled: 'Installiert',
      postSetupRunning: 'Installiere…',
      postSetupStarting: 'Starte…',
      postSetupCompleteTitle: 'Einrichtung abgeschlossen',
      postSetupCompleteMessage: step => `${step} installiert.`,
      postSetupErrorTitle: 'Einrichtung mit Fehlern abgeschlossen',
      postSetupErrorMessage: step => `Überprüfe das ${step}-Protokoll.`,
      postSetupFailed: step => `${step}-Einrichtung fehlgeschlagen`,
      webSearchActive: backend => `Suche: ${backend}`,
      webExtractActive: backend => `Extraktion: ${backend}`,
      webCapabilityUnset: 'nicht gesetzt',
      webUseForSearch: 'Für Suche verwenden',
      webUseForExtract: 'Für Extraktion verwenden',
      webUsedForSearch: 'Such-Backend',
      webUsedForExtract: 'Extraktions-Backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} übernimmt jetzt die Web-${capability}.`,
      failedSelectCapability: provider => `${provider} konnte nicht gesetzt werden`,
      loadingModels: 'Lade Modellkatalog...',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} ${count === 1 ? 'Modell' : 'Modelle'}`,
      modelInUse: 'In Verwendung',
      modelDefault: 'Standard',
      modelInactiveHint: 'Wähle zuerst dieses Backend aus, um sein Modell zu ändern.',
      modelSelectedTitle: 'Modell ausgewählt',
      modelSelectedMessage: model => `${model} gilt für neue Sitzungen.`,
      failedSelectModel: model => `${model} konnte nicht ausgewählt werden`,
      terminalBackend: {
        sectionTitle: 'Ausführungs-Backend',
        loading: 'Prüfe Ausführungs-Backends…',
        failedLoad: 'Terminal-Backends konnten nicht geladen werden',
        ready: 'Bereit',
        needsSetup: 'Einrichtung erforderlich',
        unavailable: 'Nicht verfügbar',
        inUse: 'In Verwendung',
        selectedTitle: 'Backend ausgewählt',
        selectedMessage: backend => `Terminalbefehle werden jetzt über ${backend} ausgeführt. Gilt für neue Sitzungen.`,
        failedSelect: backend => `${backend} konnte nicht ausgewählt werden`,
        needsSetupHint:
          'Du kannst dieses Backend jetzt auswählen — Befehle schlagen fehl, bis die Einrichtung abgeschlossen ist.'
      }
    }
  },
  skills: {
    tabSkills: 'Fähigkeiten',
    tabToolsets: 'Werkzeuge',
    tabPlugins: 'Erweiterungen',
    tabMcp: 'MCP',
    tabHub: 'Hub durchsuchen',
    all: 'Alle',
    searchSkills: 'Fähigkeiten durchsuchen...',
    searchToolsets: 'Tools durchsuchen...',
    searchPlugins: 'Plugins durchsuchen...',
    pluginsCount: n => `${n} Plugins`,
    pluginsEmptyTitle: 'Keine Plugins gefunden',
    pluginsEmptyDesc:
      'Oben aus einem Git-Repository installieren — Agent-Plugins bleiben inaktiv, bis du sie einschaltest.',
    pluginsNoMatch: 'Kein Plugin passt zu dieser Suche',
    pluginsLoadFailed: 'Plugins konnten nicht geladen werden',
    pluginsInstall: 'Installieren',
    pluginsInstallOk: name => `Plugin „${name}" installiert`,
    pluginsInstallFailed: 'Installation fehlgeschlagen',
    pluginsInstallPlaceholder: 'owner/repo oder https://github.com/owner/repo',
    pluginsRescan: 'Neu einlesen',
    pluginsRescanFailed: 'Neu einlesen fehlgeschlagen',
    pluginsStatusDisabled: 'deaktiviert',
    pluginsStatusEnabled: 'aktiv',
    pluginsSearchFailed: 'GitHub-Suche fehlgeschlagen',
    pluginsDiscoverAction: query => `GitHub nach „${query}" durchsuchen`,
    pluginsDiscoverResults: (n, query) => `${n} Repositories mit dem Thema openamer-plugin für „${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nichts auf GitHub für „${query}" — die Suche findet nur Repositories mit dem Thema openamer-plugin, und die unauthentifizierte GitHub-Suche ist ratenbegrenzt. Installiere stattdessen oben ein exaktes owner/repo.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Plugin-Status konnte nicht geändert werden',
    refresh: 'Fähigkeiten aktualisieren',
    refreshing: 'Aktualisiere Fähigkeiten',
    loading: 'Lade Fähigkeiten...',
    noSkillsTitle: 'Keine Fähigkeiten gefunden',
    noSkillsDesc: 'Versuche eine breitere Suche oder eine andere Kategorie.',
    noToolsetsTitle: 'Keine Toolsets gefunden',
    noToolsetsDesc: 'Versuche eine breitere Suchanfrage.',
    noDescription: 'Keine Beschreibung.',
    configured: 'Konfiguriert',
    needsKeys: 'Schlüssel erforderlich',
    visionModelHint:
      'Vision verwendet deine Hilfsmodell-Konfiguration — das bildfähige Modell wird dort ausgewählt, nicht hier pro Anbieter.',
    visionModelLink: 'Vision-Modell in Einstellungen → Modelle wählen',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} Toolsets aktiviert`,
    configureToolset: label => `${label} konfigurieren`,
    toggleToolset: label => `${label}-Toolset umschalten`,
    skillsLoadFailed: 'Fähigkeiten konnten nicht geladen werden',
    toolsetsRefreshFailed: 'Toolsets konnten nicht aktualisiert werden',
    skillEnabled: 'Fähigkeit aktiviert',
    skillDisabled: 'Fähigkeit deaktiviert',
    toolsetEnabled: 'Toolset aktiviert',
    toolsetDisabled: 'Toolset deaktiviert',
    appliesToNewSessions: name => `${name} gilt für neue Sitzungen.`,
    failedToUpdate: name => `${name} konnte nicht aktualisiert werden`,
    sortMostUsed: 'Am häufigsten verwendet',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Am häufigsten',
    sortLeastUsedAsc: '↑ Am seltensten',
    enableAll: 'Alle aktivieren',
    disableAll: 'Alle deaktivieren',
    disableUnused: 'Nicht genutzte deaktivieren',
    bulkUpdated: count => `Aktualisiert ${count} ${count === 1 ? 'item' : 'items'} für neue Sitzungen.`,
    bulkNoChange: 'Nichts zu ändern.',
    usageCount: count => `${count}× genutzt`,
    provenance: {
      agent: 'Gelernt',
      bundled: 'Integriert',
      hub: 'Zentrale'
    },
    emptyNoneFound: noun => `Keine ${noun} gefunden`,
    emptyNothingMatches: query => `Nichts gefunden für „${query}".`,
    emptyNoneAvailable: noun => `Noch keine ${noun} verfügbar.`,
    changesApplyNewSessions: 'Änderungen gelten für neue Sitzungen.',
    skillUpdated: 'Fähigkeit aktualisiert',
    edit: 'Bearbeiten',
    archive: 'Archivieren',
    skillArchivedTitle: 'Fähigkeit archiviert',
    skillArchivedMessage: 'Wiederherstellbar über openamer curator restore.',
    hub: {
      searchPlaceholder: 'Skill-Hub durchsuchen',
      search: 'Suchen',
      searching: 'Suche...',
      connectingHubs: 'Verbinde zu Skill-Hubs...',
      connectedHubs: 'Verbundene Hubs:',
      featured: 'Empfohlene Fähigkeiten',
      landingHint:
        'Durchsuche den Hub, um installierbare Fähigkeiten aus dem offiziellen Index, GitHub und Community-Quellen zu finden.',
      noResults: 'Keine passenden Fähigkeiten im Hub gefunden.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'Ergebnis' : 'Ergebnisse'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Zeitüberschreitung: ${sources}`,
      installed: 'Installiert',
      install: 'Installieren',
      installing: 'Installiere...',
      uninstall: 'Deinstallieren',
      uninstalling: 'Deinstalliere...',
      updateAll: 'Installierte aktualisieren',
      updating: 'Aktualisiere...',
      preview: 'Vorschau',
      scan: 'Scannen',
      scanning: 'Scanne...',
      close: 'Schließen',
      files: 'Dateien',
      noReadme: 'Diese Fähigkeit hat keine SKILL.md-Vorschau.',
      trust: {
        builtin: 'integriert',
        trusted: 'vertrauenswürdig',
        community: 'Community'
      },
      verdictSafe: 'Sicher',
      verdictCaution: 'Vorsicht',
      verdictDangerous: 'Gefährlich',
      policyAllow: 'Installation erlaubt',
      policyAsk: 'Vor Installation prüfen',
      policyBlock: 'Installation durch Richtlinie blockiert',
      findings: count => `${count} ${count === 1 ? 'Fund' : 'Funde'}`,
      noFindings: 'Keine Sicherheitsbedenken.',
      installStarted: name => `Installiere ${name}...`,
      uninstallStarted: name => `Deinstalliere ${name}...`,
      updateStarted: 'Aktualisiere installierte Fähigkeiten...',
      actionFailed: 'Fähigkeitsaktion fehlgeschlagen',
      actionLog: 'Aktionsprotokoll',
      loadFailed: 'Skill-Hub konnte nicht geladen werden',
      previewFailed: 'Fähigkeitsvorschau fehlgeschlagen',
      scanFailed: 'Sicherheitsscan fehlgeschlagen',
      searchFailed: 'Hub-Suche fehlgeschlagen'
    }
  },
  starmap: {
    title: 'Speichergrafik',
    subtitle: (nodes, clusters) => `${nodes} Fähigkeiten in ${clusters} Kategorien`,
    close: 'Speichergrafik schließen',
    refresh: 'Aktualisieren',
    memory: 'Speicher',
    filterAll: 'Alle',
    filterUsed: 'Genutzt',
    filterLearned: 'Gelernt',
    viewGraph: 'Grafik',
    loadFailed: 'Speichergrafik konnte nicht geladen werden',
    loading: 'Lädt…',
    emptyTitle: 'Noch nichts gelernt',
    emptyDesc: 'Sobald OpenAmer Fähigkeiten und Erinnerungen für deine Arbeit erstellt, werden sie hier angezeigt.',
    share: 'Karte teilen',
    shareHint:
      'Kopiere den Code, um diese Karte zu teilen, oder füge einen ein, um sie zu laden. Er enthält nur das Layout, nicht deine Speicher- oder Fähigkeitstexte.',
    shareTitle: 'Karte importieren / exportieren',
    sharePlaceholder: 'Füge einen Kartencode ein…',
    copy: 'Kartencode kopieren',
    copied: 'Kopiert!',
    importMap: 'Karte importieren',
    importBtn: 'Laden',
    importEmpty: 'Füge einen Kartencode ein, um ihn zu laden.',
    importSuccess: nodes => `Eine Karte mit ${nodes} ${nodes === 1 ? 'node' : 'nodes'} geladen.`,
    importedBadge: 'importierte Karte',
    resetToMine: 'Zurück zu meiner Karte'
  },
  agents: {
    close: 'Agenten schließen',
    title: 'Ablaufbaum',
    subtitle: 'Live-Subagenten-Aktivität für den aktuellen Durchlauf.',
    emptyTitle: 'Keine aktiven Subagenten',
    emptyDesc: 'Wenn ein Durchlauf Arbeit delegiert, zeigen Kind-Agenten hier ihren Fortschritt an.',
    running: 'Läuft',
    failed: 'Fehlgeschlagen',
    done: 'Fertig',
    streaming: 'Streamen',
    files: 'Dateien',
    moreFiles: count => `+${count} weitere Dateien`,
    delegation: index => `Delegierung ${index}`,
    workers: count => `${count} Arbeiter`,
    workersActive: count => `${count} aktiv`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} fehlgeschlagen`,
    toolsCount: count => `${count} Tools`,
    filesCount: count => `${count} Dateien`,
    updatedAgo: age => `aktualisiert ${age}`,
    ageNow: 'jetzt',
    ageSeconds: seconds => `vor ${seconds}s`,
    ageMinutes: minutes => `vor ${minutes}m`,
    ageHours: hours => `vor ${hours}h`,
    ageDays: days => `vor ${days}T`,
    durationSeconds: seconds => `${seconds} Sek.`,
    durationMinutes: (minutes, seconds) => `${minutes} Min. ${seconds} Sek.`,
    tokens: value => `${value} Tok`
  },
  commandCenter: {
    close: 'Befehlszentrale schließen',
    paletteTitle: 'Befehlspalette',
    back: 'Zurück',
    searchPlaceholder: 'Sitzungen, Ansichten und Aktionen durchsuchen',
    goTo: 'Gehe zu',
    goToSession: 'Zu Sitzung gehen',
    branches: 'Abzweigungen',
    commands: 'Befehle',
    startInBranch: branch => `Neue Konversation in ${branch}`,
    commandCenter: 'Befehlszentrale',
    appearance: 'Darstellung',
    settings: 'Einstellungen',
    changeTheme: 'Design ändern',
    changeColorMode: 'Farbmodus ändern…',
    pets: {
      title: 'Haustiere',
      placeholder: 'Haustiere durchsuchen…',
      loading: 'Lade Petdex-Galerie…',
      error: 'Petdex-Galerie konnte nicht erreicht werden.',
      staleBackend: 'Starte OpenAmer neu, um Haustiere zu nutzen — das Backend ist älter als diese Funktion.',
      empty: 'Keine passenden Haustiere.',
      turnOff: 'Ausschalten',
      turnOn: 'Einschalten',
      installed: 'Installiert',
      generatedTag: 'Generiert',
      adoptFailed: 'Dieses Haustier konnte nicht angenommen werden.',
      toggleFailed: 'Haustier konnte nicht umgeschaltet werden.',
      noneAvailable: 'Keine Haustiere verfügbar — wähle unten eines aus, um es zu installieren.'
    },
    generatePet: {
      title: 'Ein Haustier generieren',
      placeholder: 'Beschreibe ein zu generierendes Haustier…',
      promptHint: 'Gib eine Beschreibung ein und drücke dann die Eingabetaste, um vier Entwürfe zu erstellen.',
      readyHint: 'Drücke die Eingabetaste, um vier Entwürfe aus deiner Beschreibung zu erstellen.',
      generate: 'Generieren',
      generating: 'Generiere…',
      retry: 'Wiederholen',
      hatch: 'Schlüpfen',
      spawning: 'Erschaffe…',
      hatching: 'Lass dein Haustier schlüpfen…',
      hatchingSub: 'Erwecke es zum Leben…',
      hatched: 'Es ist geschlüpft!',
      hatchRow: (_state, done, total) => `Zeichne Rahmen ${done} von ${total}…`,
      hatchComposing: 'Setze es zusammen…',
      hatchSaving: 'Fast fertig…',
      namePlaceholder: 'Name deines Haustiers',
      staleBackend: 'Aktualisiere OpenAmer, um Haustiere zu generieren.',
      backgroundHint: 'Du kannst dies schließen — OpenAmer benachrichtigt dich, wenn es fertig ist.',
      slowProviderHint: 'Dies kann mehrere Minuten dauern',
      remix: 'Neuabmischung',
      remixConfirmTitle: 'Diesen Look remixen?',
      remixConfirmBody:
        'Dies erzeugt einen neuen Satz Entwürfe, die auf diesem basieren. Es kann mehrere Minuten dauern.',
      genericError: 'Generierung fehlgeschlagen — versuche es erneut oder wähle einen Vorschlag.',
      referenceImageTooLarge: 'Das Referenzbild ist zu groß. Verwende eines unter 16 MB.',
      referenceImageInvalid: 'Das Referenzbild konnte nicht gelesen werden. Versuche es mit PNG, JPG, WebP oder GIF.',
      adopt: 'Annehmen',
      startOver: 'Neu beginnen'
    },
    installTheme: {
      title: 'Design installieren…',
      pageTitle: 'Design installieren',
      placeholder: 'VS Code Marketplace durchsuchen...',
      loading: 'Durchsuche Marketplace...',
      error: 'Marketplace konnte nicht erreicht werden.',
      empty: 'Keine passenden Designs.',
      install: 'Installieren',
      installing: 'Installiere...',
      installed: 'Installiert',
      installs: count => `${count} Installationen`
    },
    settingsFields: 'Einstellungsfelder',
    mcpServers: 'MCP-Server',
    archivedChats: 'Archivierte Chats',
    sections: {
      maintenance: 'Wartung',
      sessions: 'Sitzungen',
      system: 'System',
      usage: 'Nutzung'
    },
    sectionDescriptions: {
      maintenance: 'Diagnose, Backups, Kurator und Speicherdaten',
      sessions: 'Sitzungen verwalten und durchsuchen',
      system: 'Status, Protokolle und Systemaktionen',
      usage: 'Token-, Kosten- und Fähigkeitsaktivität im Zeitverlauf'
    },
    nav: {
      newChat: {
        title: 'Neue Sitzung',
        detail: 'Eine neue Sitzung starten'
      },
      settings: {
        title: 'Einstellungen',
        detail: 'OpenAmer Desktop konfigurieren'
      },
      skills: {
        title: 'Fähigkeiten',
        detail: 'Fähigkeiten, Tools und MCP-Server'
      },
      messaging: {
        title: 'Nachrichten',
        detail: 'Telegram, Slack, Discord und mehr einrichten'
      },
      artifacts: {
        title: 'Artefakte',
        detail: 'Generierte Ausgaben durchsuchen'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sitzungsbereich',
        detail: 'Sitzungen durchsuchen, anheften und verwalten'
      },
      system: {
        title: 'Systembereich',
        detail: 'Gateway-Status, Protokolle, Neustart/Update'
      },
      usage: {
        title: 'Nutzungsbereich',
        detail: 'Token-, Kosten- und Fähigkeitsaktivität'
      }
    },
    providerNavigate: 'Navigieren',
    providerSessions: 'Sitzungen',
    refresh: 'Aktualisieren',
    refreshing: 'Aktualisiere...',
    noResults: 'Keine passenden Ergebnisse gefunden.',
    pinSession: 'Sitzung anheften',
    unpinSession: 'Sitzung loslösen',
    exportSession: 'Sitzung exportieren',
    deleteSession: 'Sitzung löschen',
    noSessions: 'Noch keine Sitzungen.',
    gatewayRunning: 'Messaging-Gateway läuft',
    gatewayStopped: 'Messaging-Gateway gestoppt',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive Sitzungen: ${count}`,
    restartGateway: 'Gateway neu starten',
    gatewayRestartFailed: 'Gateway-Neustart fehlgeschlagen.',
    updateOpenAmer: 'OpenAmer aktualisieren',
    actionRunning: 'läuft',
    actionDone: 'fertig',
    actionFailed: 'fehlgeschlagen',
    actionStartedWaiting: 'Aktion gestartet, warte auf Status...',
    loadingStatus: 'Lade Status...',
    recentLogs: 'Letzte Protokolle',
    noLogs: 'Noch keine Protokolle geladen.',
    days: count => `${count}T`,
    statSessions: 'Sitzungen',
    statApiCalls: 'API-Aufrufe',
    statTokens: 'Token ein/aus',
    statCost: 'Geschätzte Kosten',
    actualCost: cost => `tatsächlich ${cost}`,
    loadingUsage: 'Lade Nutzung...',
    noUsage: period => `Keine Nutzung in den letzten ${period} Tagen.`,
    retry: 'Wiederholen',
    dailyTokens: 'Tägliche Token',
    input: 'Eingabe',
    output: 'Ausgabe',
    noDailyActivity: 'Keine tägliche Aktivität.',
    topModels: 'Top-Modelle',
    noModelUsage: 'Noch keine Modellnutzung.',
    topSkills: 'Top-Fähigkeiten',
    noSkillActivity: 'Noch keine Fähigkeitsaktivität.',
    actions: count => `${count} Aktionen`,
    logFile: 'Protokolldatei',
    logLevel: 'Ebene',
    logSearchPlaceholder: 'Protokollzeilen filtern...',
    maintenance: {
      runOps: 'Diagnose',
      doctor: 'Arzt ausführen',
      doctorDesc: 'Installation, Konfiguration und Anbieter prüfen',
      securityAudit: 'Sicherheitsaudit',
      securityAuditDesc: 'Konfiguration und Fähigkeiten auf riskante Einstellungen scannen',
      backup: 'Backup erstellen',
      backupDesc: 'Konfiguration, Erinnerungen, Fähigkeiten und Sitzungen als ZIP',
      debugShare: 'Debug-Share',
      debugShareDesc:
        'Geschwärzten Bericht + Protokolle hochladen, freigebbare Links erhalten (automatische Löschung nach 6h)',
      debugShareRunning: 'Lade Debug-Bericht hoch...',
      debugShareLinks: 'Freigabelinks',
      debugShareFailed: 'Debug-Share fehlgeschlagen',
      copyLink: 'Link kopieren',
      linkCopied: 'Link kopiert',
      curator: 'Fähigkeiten-Kurator',
      curatorDesc: 'Hintergrundüberprüfung, die veraltete, von Agenten erstellte Fähigkeiten archiviert',
      curatorPaused: 'Pausiert',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktiviert',
      curatorLastRun: when => `Zuletzt ausgeführt ${when}`,
      curatorNeverRan: 'Nie ausgeführt',
      pause: 'Pausieren',
      resume: 'Fortsetzen',
      runNow: 'Jetzt ausführen',
      memoryData: 'Speicherdaten',
      memoryDataDesc: 'Integrierte Speicherdateien, die in jede Sitzung eingefügt werden',
      memoryProvider: name => `Aktiver Anbieter: ${name}`,
      builtinMemory: 'integriert',
      memoryFile: 'Agentenspeicher (MEMORY.md)',
      userFile: 'Benutzerprofil (USER.md)',
      bytes: size => size,
      empty: 'leer',
      resetMemory: 'Speicher zurücksetzen',
      resetUser: 'Profil zurücksetzen',
      resetAll: 'Beide zurücksetzen',
      resetConfirm: target => `${target} löschen? Dies kann nicht rückgängig gemacht werden.`,
      resetDone: files => `${files} gelöscht.`,
      resetFailed: 'Speicherrücksetzung fehlgeschlagen',
      actionStarted: name => `${name} gestartet — verfolge Protokoll...`,
      actionFailed: name => `${name} konnte nicht gestartet werden`,
      running: 'Läuft...',
      viewLog: 'Aktionsprotokoll'
    }
  },
  messaging: {
    search: 'Messaging durchsuchen...',
    loading: 'Lade Messaging-Plattformen...',
    loadFailed: 'Messaging-Plattformen konnten nicht geladen werden',
    states: {
      connected: 'Verbunden',
      connecting: 'Verbinde',
      disabled: 'Deaktiviert',
      fatal: 'Fehler',
      gateway_stopped: 'Messaging-Gateway gestoppt',
      not_configured: 'Einrichtung erforderlich',
      pending_restart: 'Neustart erforderlich',
      retrying: 'Wiederhole',
      startup_failed: 'Start fehlgeschlagen'
    },
    unknown: 'Unbekannt',
    hintPendingRestart: 'Starte das Gateway über die Statusleiste neu, um diese Änderung zu übernehmen.',
    hintGatewayStopped: 'Starte das Gateway über die Statusleiste, um eine Verbindung herzustellen.',
    credentialsSet: 'Anmeldedaten gesetzt',
    needsSetup: 'Einrichtung erforderlich',
    gatewayStopped: 'Messaging-Gateway gestoppt',
    getCredentials: 'Anmeldedaten abrufen',
    openSetupGuide: 'Einrichtungsanleitung öffnen',
    required: 'Erforderlich',
    recommended: 'Empfohlen',
    advanced: count => `Erweitert (${count})`,
    noTokenNeeded:
      'Diese Plattform benötigt hier kein Token. Verwende die obige Einrichtungsanleitung und aktiviere sie dann unten.',
    enabled: 'Aktiviert',
    disabled: 'Deaktiviert',
    unsavedChanges: 'Nicht gespeicherte Änderungen',
    saving: 'Speichere...',
    saveChanges: 'Änderungen speichern',
    saved: 'Gespeichert',
    replaceValue: 'Aktuellen Wert ersetzen',
    openDocs: 'Dokumentation öffnen',
    clearField: key => `${key} löschen`,
    enableAria: name => `${name} aktivieren`,
    disableAria: name => `${name} deaktivieren`,
    platformEnabled: name => `${name} aktiviert`,
    platformDisabled: name => `${name} deaktiviert`,
    restartToApply: 'Diese Änderung wird nach einem Gateway-Neustart wirksam.',
    setupSaved: name => `${name}-Einrichtung gespeichert`,
    restartToReconnect: 'Neue Anmeldedaten werden nach einem Gateway-Neustart wirksam.',
    keyCleared: key => `${key} gelöscht`,
    setupUpdated: name => `${name}-Einrichtung wurde aktualisiert.`,
    failedUpdate: name => `${name} konnte nicht aktualisiert werden`,
    failedSave: name => `${name} konnte nicht gespeichert werden`,
    failedClear: key => `${key} konnte nicht gelöscht werden`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-Zugangsschlüssel',
        help: 'Erstelle einen Bot mit @BotFather und füge dann das erhaltene Token ein.',
        placeholder: 'Telegram-Bot-Token einfügen'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Erlaubte Telegram-Benutzer-IDs',
        help: 'Empfohlen. Komma-getrennte numerische IDs von @userinfobot. Ohne diese Angabe kann jeder deinem Bot schreiben.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Nur in Netzwerken erforderlich, in denen Telegram blockiert ist.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-Zugangsschlüssel',
        help: 'Erstelle eine Anwendung im Discord Developer Portal, füge einen Bot hinzu und füge dann sein Token ein.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Erlaubte Discord-Benutzer-IDs',
        help: 'Empfohlen. Komma-getrennte Discord-Benutzer-IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Antwortstil',
        help: 'first, all oder off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Allen Discord-Benutzern erlauben',
        help: 'Nur für Entwicklung. Wenn aktiviert, kann jeder dem Bot schreiben, ohne in der Whitelist zu stehen.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Home-Channel-ID',
        help: 'Channel, an den der Bot proaktive Nachrichten sendet (Cron-Ausgaben, Erinnerungen).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Home-Channel-Name',
        help: 'Anzeigename für den Home-Channel in Protokollen und Statusausgaben.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Allen iMessage-Benutzern erlauben',
        help: 'Wenn aktiviert, wird die BlueBubbles-Whitelist übersprungen.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Allen Mattermost-Benutzern erlauben'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Home-Channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Allen QQ-Benutzern erlauben'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-Home-Channel',
        help: 'Standard-Channel oder -Gruppe für Cron-Zustellung.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-Home-Channel-Name'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-Bot-Zugangsschlüssel',
        help: 'Verwende das Bot-Token aus OAuth & Permissions nach der Installation deiner Slack-App.',
        placeholder: 'Slack-Bot-Token einfügen'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-App-Token',
        help: 'Verwende das App-Level-Token, das für den Socket-Modus erforderlich ist.',
        placeholder: 'Slack-App-Token einfügen'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Erlaubte Slack-Benutzer-IDs',
        help: 'Empfohlen. Komma-getrennte Slack-Benutzer-IDs.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-Zugangsschlüssel'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Erlaubte Benutzer-IDs',
        help: 'Empfohlen. Komma-getrennte Mattermost-Benutzer-IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Zugriffstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-Benutzer-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Erlaubte Matrix-Benutzer-IDs',
        help: 'Empfohlen. Komma-getrennte Benutzer-IDs im Format @benutzer:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-Bridge-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL einer laufenden signal-cli REST-Bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Die Nummer, die mit deiner signal-cli-Bridge registriert ist.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Erlaubte Signal-Benutzer',
        help: 'Empfohlen. Komma-getrennte Signal-Identifikatoren.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp-Bridge aktivieren',
        help: 'Wird automatisch durch den untenstehenden Schalter gesetzt. In Ruhe lassen, es sei denn, du weißt, dass du es brauchst.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge-Modus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Erlaubte WhatsApp-Benutzer',
        help: 'Empfohlen. Komma-getrennte Telefonnummern oder WhatsApp-IDs.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks durchsuchen...',
    loading: 'Lade Webhooks...',
    loadFailed: 'Webhooks konnten nicht geladen werden',
    subscriptions: (count: number) => `Abonnements (${count})`,
    hint: 'Abonnement-Änderungen werden live übernommen, sobald der Empfänger läuft. Deaktivierte Abonnements lehnen eingehende Ereignisse ab.',
    empty: 'Noch keine Webhook-Abonnements.',
    disabledTitle: 'Webhook-Empfänger deaktiviert',
    disabledBody:
      'Webhooks sind eine eigene Gateway-Plattform. Aktiviere sie hier, um eingehende HTTP-Ereignisse zu akzeptieren; Chat-Kanäle werden nur benötigt, wenn ein Abonnement an Telegram, Discord, Slack oder einen anderen Kanal zustellt.',
    enable: 'Webhooks aktivieren',
    enabling: 'Aktiviere...',
    enabled: (name: string) => `Aktiviert: „${name}”`,
    disabled: (name: string) => `Deaktiviert: „${name}”`,
    enableRow: 'Aktivieren',
    disableRow: 'Deaktivieren',
    delete: 'Löschen',
    deleting: 'Lösche...',
    deleted: 'Webhook gelöscht',
    deleteTitle: 'Webhook löschen',
    deleteDescPrefix: 'Dies wird ',
    deleteDescSuffix: ' endgültig entfernen. Dies kann nicht rückgängig gemacht werden.',
    deleteFailed: (name: string) => `„${name}” konnte nicht gelöscht werden`,
    toggleFailed: (name: string) => `„${name}” konnte nicht aktualisiert werden`,
    newSubscription: 'Neues Abonnement',
    restarting: 'Gateway wird neu gestartet...',
    restartNeeded:
      'Webhooks sind aktiviert, aber das Gateway muss noch neu gestartet werden, bevor der Empfänger online gehen kann.',
    restartGateway: 'Gateway neu starten',
    restartingGateway: 'Starte neu...',
    restartFailed: (detail: string) => `Gateway-Neustart fehlgeschlagen${detail}`,
    enabledRestarting: 'Webhooks aktiviert; Gateway wird neu gestartet...',
    all: '(alle)',
    deliverOnly: 'nur zustellen',
    createdTitle: 'Abonnement erstellt',
    createdSecretHint: 'Kopiere das Geheimnis jetzt — es wird nur einmal angezeigt.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Geheimnis (einmalig angezeigt)',
    done: 'Fertig',
    fieldName: 'Name',
    fieldNamePlaceholder: 'z. B. github-push',
    fieldDescription: 'Beschreibung',
    fieldDescriptionPlaceholder: 'Was dieser Webhook tut (optional)',
    fieldEvents: 'Ereignisse',
    fieldEventsPlaceholder: 'Komma-getrennt, leer lassen für alle',
    fieldSkills: 'Fähigkeiten',
    fieldSkillsPlaceholder: 'Komma-getrennte Fähigkeitsnamen (optional)',
    fieldDeliver: 'Zustellen an',
    fieldDeliverOnly: 'Nur Nutzdaten zustellen',
    fieldPrompt: 'Eingabeaufforderung',
    fieldPromptPlaceholder: 'Anweisungen für den Agenten, wenn dieser Webhook ausgelöst wird (optional)',
    nameRequired: 'Name erforderlich',
    create: 'Erstellen',
    creating: 'Erstelle...',
    created: 'Erstellt',
    createFailed: (detail: string) => `Erstellung fehlgeschlagen: ${detail}`,
    copy: 'Kopieren',
    deliverOptions: {
      log: 'Protokoll',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-Mail',
      github_comment: 'GitHub-Kommentar'
    }
  },
  profiles: {
    close: 'Profile schließen',
    nameHint:
      'Kleinbuchstaben, Ziffern, Bindestriche und Unterstriche. Muss mit einem Buchstaben oder einer Ziffer beginnen.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Profile durchsuchen...',
    loading: 'Lade Profile...',
    newProfile: 'Neues Profil',
    allProfiles: 'Alle Profile',
    showAllProfiles: 'Alle Profile anzeigen',
    switchToProfile: name => `Zu ${name} wechseln`,
    manageProfiles: 'Profile verwalten…',
    actionsFor: name => `Aktionen für ${name}`,
    color: 'Farbe…',
    colorFor: name => `Farbe für ${name}`,
    setColor: color => `Farbe ${color} festlegen`,
    autoColor: 'Automatisch',
    noProfiles: 'Noch keine Profile.',
    selectPrompt: 'Wähle ein Profil aus, um seine Details anzuzeigen.',
    refresh: 'Profile aktualisieren',
    refreshing: 'Aktualisiere Profile',
    default: 'Standard',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Umgebung',
    defaultBadge: 'Standard',
    rename: 'Umbenennen',
    renameMenu: 'Umbenennen…',
    editSoul: 'SOUL.md bearbeiten…',
    copySetup: 'Setup kopieren',
    copying: 'Kopiere...',
    modelLabel: 'Modell',
    skillsLabel: 'Fähigkeiten',
    notSet: 'Nicht gesetzt',
    soulDesc: 'Die Systemaufforderung und Persona-Anweisungen, die in dieses Profil eingebettet sind.',
    soulOptional: 'optional',
    soulPlaceholder: mode => `Die Systemaufforderung / Persona für dieses Profil.
Leer lassen, um die ${mode}-Voreinstellung zu behalten.`,
    soulPlaceholderCloned: 'geklont',
    soulPlaceholderEmpty: 'leer',
    unsavedChanges: 'Nicht gespeicherte Änderungen',
    loadingSoul: 'Lade SOUL.md...',
    emptySoul: 'Leere SOUL.md — beginne mit dem Schreiben der Persona...',
    saving: 'Speichere...',
    saveSoul: 'SOUL.md speichern',
    deleteTitle: 'Profil löschen?',
    deleteDescPrefix: 'Dies wird ',
    deleteDescMid: ' löschen und sein ',
    deleteDescSuffix: '-Verzeichnis entfernen. Dies kann nicht rückgängig gemacht werden.',
    deleting: 'Lösche...',
    createDesc: 'Profile sind unabhängige OpenAmer-Umgebungen: separate Konfiguration, Fähigkeiten und SOUL.md.',
    nameLabel: 'Name',
    cloneFrom: 'Klonen von',
    cloneFromNone: 'Keines (leer)',
    cloneFromDesc: 'Kopiert Konfiguration, Fähigkeiten und SOUL.md vom ausgewählten Quellprofil.',
    cloneFromDefault: 'Von Standard klonen',
    cloneFromDefaultDesc: 'Kopiere Konfiguration, Fähigkeiten und SOUL.md von deinem Standardprofil.',
    invalidName: hint => `Ungültiger Name. ${hint}`,
    nameRequired: 'Name ist erforderlich.',
    creating: 'Erstelle...',
    createAction: 'Profil erstellen',
    renameTitle: 'Profil umbenennen',
    renameDescPrefix: 'Die Umbenennung aktualisiert das Profilverzeichnis und alle Wrapper-Skripte in ',
    renameDescSuffix: '.',
    newNameLabel: 'Neuer Name',
    renaming: 'Benenne um...',
    created: 'Profil erstellt',
    renamed: 'Profil umbenannt',
    deleted: 'Profil gelöscht',
    setupCopied: 'Setup-Befehl kopiert',
    soulSaved: 'SOUL.md gespeichert',
    failedLoad: 'Profile konnten nicht geladen werden',
    failedDelete: 'Profil konnte nicht gelöscht werden',
    failedCopy: 'Setup-Befehl konnte nicht kopiert werden',
    failedLoadSoul: 'SOUL.md konnte nicht geladen werden',
    failedSaveSoul: 'SOUL.md konnte nicht gespeichert werden',
    failedCreate: 'Profil konnte nicht erstellt werden',
    failedRename: 'Profil konnte nicht umbenannt werden'
  },
  cron: {
    close: 'Cron schließen',
    title: 'Geplante Aufgaben',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron-Aufgaben durchsuchen...',
    loading: 'Lade Cron-Aufgaben...',
    states: {
      enabled: 'aktiviert',
      scheduled: 'geplant',
      running: 'läuft',
      paused: 'pausiert',
      disabled: 'deaktiviert',
      error: 'Fehler',
      completed: 'abgeschlossen'
    },
    deliveryLabels: {
      local: 'Dieser Desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-Mail'
    },
    scheduleLabels: {
      daily: 'Täglich',
      weekdays: 'Wochentags',
      weekly: 'Wöchentlich',
      monthly: 'Monatlich',
      hourly: 'Stündlich',
      'every-15-minutes': 'Alle 15 Minuten',
      custom: 'Benutzerdefiniert'
    },
    scheduleHints: {
      daily: 'Jeden Tag um 9:00 Uhr',
      weekdays: 'Montag bis Freitag um 9:00 Uhr',
      weekly: 'Jeden Montag um 9:00 Uhr',
      monthly: 'Am ersten Tag jedes Monats um 9:00 Uhr',
      hourly: 'Zu jeder vollen Stunde',
      'every-15-minutes': 'Alle 15 Minuten',
      custom: 'Cron-Syntax oder natürliche Sprache'
    },
    days: {
      '0': 'Sonntag',
      '1': 'Montag',
      '2': 'Dienstag',
      '3': 'Mittwoch',
      '4': 'Donnerstag',
      '5': 'Freitag',
      '6': 'Samstag',
      '7': 'Sonntag'
    },
    dayFallback: value => `Tag ${value}`,
    everyDayAt: time => `Jeden Tag um ${time}`,
    weekdaysAt: time => `Wochentags um ${time}`,
    everyDayOfWeekAt: (day, time) => `Jeden ${day} um ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monatlich am ${dayOfMonth}. um ${time}`,
    topOfHour: 'Zu jeder vollen Stunde',
    everyHourAt: minute => `Jede Stunde um :${minute}`,
    newCron: 'Neuer Cron',
    emptyDescNew:
      'Plane einen Prompt, der nach einem Cron-Ausdruck ausgeführt wird. OpenAmer führt ihn aus und liefert die Ergebnisse an das von dir gewählte Ziel.',
    emptyDescSearch: 'Versuche eine breitere Suchanfrage.',
    emptyTitleNew: 'Noch keine geplanten Aufgaben',
    emptyTitleSearch: 'Keine Treffer',
    last: 'Letzte:',
    next: 'Nächste:',
    noRuns: 'Noch keine Ausführungen',
    manage: 'Verwalten',
    showRuns: 'Ausführungen anzeigen',
    hideRuns: 'Ausführungen ausblenden',
    runHistory: 'Ausführungsverlauf',
    actionsFor: title => `Aktionen für ${title}`,
    actionsTitle: 'Cron-Aufgaben-Aktionen',
    resume: 'Cron fortsetzen',
    pause: 'Cron pausieren',
    resumeTitle: 'Fortsetzen',
    pauseTitle: 'Pausieren',
    triggerNow: 'Jetzt auslösen',
    edit: 'Cron bearbeiten',
    deleteTitle: 'Cron-Aufgabe löschen?',
    deleteDescPrefix: 'Dies wird ',
    deleteDescSuffix: ' endgültig entfernen. Sie wird sofort nicht mehr ausgeführt.',
    deleting: 'Lösche...',
    resumed: 'Cron fortgesetzt',
    paused: 'Cron pausiert',
    triggered: 'Cron ausgelöst',
    deleted: 'Cron gelöscht',
    created: 'Cron erstellt',
    updated: 'Cron aktualisiert',
    failedLoad: 'Cron-Aufgaben konnten nicht geladen werden',
    failedUpdate: 'Cron-Aufgabe konnte nicht aktualisiert werden',
    failedTrigger: 'Cron-Aufgabe konnte nicht ausgelöst werden',
    failedDelete: 'Cron-Aufgabe konnte nicht gelöscht werden',
    failedSave: 'Cron-Aufgabe konnte nicht gespeichert werden',
    editTitle: 'Cron-Aufgabe bearbeiten',
    createTitle: 'Neue Cron-Aufgabe',
    editDesc:
      'Aktualisiere den Zeitplan, Prompt oder das Zustellungsziel. Änderungen gelten bei der nächsten Ausführung.',
    createDesc:
      'Plane einen Prompt zur automatischen Ausführung. Verwende Cron-Syntax oder einen natürlichen Ausdruck wie „alle 15 Minuten".',
    nameLabel: 'Name',
    namePlaceholder: 'Morgenbriefing',
    promptLabel: 'Anweisung',
    promptPlaceholder: 'Fasse meine ungelesenen Slack-Threads zusammen und sende mir die Top 5 per E-Mail...',
    frequencyLabel: 'Häufigkeit',
    deliverLabel: 'Zustellen an',
    deliverNeedsHomeChannel: 'zuerst einen Home-Channel festlegen',
    modelLabel: 'Modell',
    modelDefault: 'Standard (globales Modell)',
    customScheduleLabel: 'Benutzerdefinierter Zeitplan',
    customPlaceholder: '0 9 * * * oder weekdays at 9am',
    customHint: 'Cron-Ausdruck oder Ausdrücke wie „every hour" oder „weekdays at 9am".',
    optional: 'Optional',
    promptRequired: 'Prompt ist erforderlich.',
    promptScheduleRequired: 'Prompt und Zeitplan sind erforderlich.',
    scheduleRequired: 'Zeitplan ist erforderlich.',
    scriptOnlyEditHint: 'Nur-Skript-Aufgabe (kein KI-Prompt). Aufgaben-ID:',
    saveChanges: 'Änderungen speichern',
    createAction: 'Cron erstellen',
    tabs: {
      jobs: 'Aufgaben',
      blueprints: 'Blaupausen'
    },
    blueprints: {
      tab: 'Blaupausen',
      startFrom: 'Starten von',
      custom: 'Benutzerdefiniert',
      subtitle: 'Fertige Automatisierungen',
      dialogDesc: 'Fülle die Details aus und plane sie ein.',
      scheduleIt: 'Einplanen',
      scheduling: 'Wird eingeplant...',
      scheduled: 'Blaupause eingeplant',
      loading: 'Lade Blaupausen...',
      failedLoad: 'Blaupausen konnten nicht geladen werden',
      emptyTitle: 'Keine Blaupausen verfügbar',
      emptyDesc: 'Auf diesem Backend sind keine Automatisierungs-Blaupausen verfügbar.'
    }
  },
  artifacts: {
    search: 'Artefakte durchsuchen...',
    refresh: 'Artefakte aktualisieren',
    refreshing: 'Aktualisiere Artefakte',
    indexing: 'Indiziere aktuelle Sitzungsartefakte',
    tabAll: 'Alle',
    tabImages: 'Bilder',
    tabFiles: 'Dateien',
    tabLinks: 'Links',
    noArtifactsTitle: 'Keine Artefakte gefunden',
    noArtifactsDesc: 'Generierte Bilder und Dateiausgaben werden hier angezeigt, sobald Sitzungen sie produzieren.',
    failedLoad: 'Artefakte konnten nicht geladen werden',
    openFailed: 'Öffnen fehlgeschlagen',
    itemsImage: 'Bilder',
    itemsLink: 'Links',
    itemsFile: 'Dateien',
    itemsGeneric: 'Einträge',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} von ${total}`,
    goToPage: (itemLabel, page) => `Gehe zu ${itemLabel} Seite ${page}`,
    colTitleLink: 'Link-Titel',
    colTitleFile: 'Name',
    colTitleDefault: 'Titel / Name',
    colLocationLink: 'URL',
    colLocationFile: 'Pfad',
    colLocationDefault: 'Ort',
    colSession: 'Sitzung',
    kindImage: 'Bild',
    kindFile: 'Datei',
    kindLink: 'Link',
    chat: 'Chat',
    copyUrl: 'URL kopieren',
    copyPath: 'Pfad kopieren'
  },
  sidebar: {
    nav: {
      'new-session': 'Neue Sitzung',
      skills: 'Fähigkeiten',
      messaging: 'Nachrichten',
      artifacts: 'Artefakte'
    },
    searchAria: 'Sitzungen durchsuchen',
    searchPlaceholder: 'Sitzungen durchsuchen…',
    clearSearch: 'Suche zurücksetzen',
    noMatch: query => `Keine Sitzungen gefunden für „${query}".`,
    results: 'Ergebnisse',
    pinned: 'Angeheftet',
    sessions: 'Sitzungen',
    cronJobs: 'Cron-Aufgaben',
    groupAriaGrouped: 'Sitzungen als einzelne Liste anzeigen',
    groupAriaUngrouped: 'Sitzungen nach Arbeitsbereich gruppieren',
    showProjects: 'Projekte anzeigen',
    showSessions: 'Sitzungen anzeigen',
    groupTitleGrouped: 'Gruppierung aufheben',
    groupTitleUngrouped: 'Nach Arbeitsbereich gruppieren',
    allPinned: 'Alles hier ist angeheftet. Löse einen Chat, um ihn in den letzten anzuzeigen.',
    shiftClickHint: 'Umschalt-Klicken, um einen Chat anzuheften',
    noWorkspace: 'Kein Arbeitsbereich',
    noProject: 'Kein Projekt',
    projectEmpty: 'Noch keine Sitzungen',
    noSessions: 'Noch keine Sitzungen',
    projects: {
      sectionLabel: 'Projekte',
      newButton: 'Neues Projekt',
      createTitle: 'Neues Projekt',
      createDesc: 'Benenne einen Arbeitsbereich und füge einen oder mehrere Ordner hinzu.',
      renameTitle: 'Projekt umbenennen',
      addFolderTitle: 'Ordner hinzufügen',
      namePlaceholder: 'z. B. Skunkworks',
      foldersLabel: 'Ordner',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Worum geht es in diesem Projekt? (gespeichert in IDEA.md)',
      ideaGenerate: 'Idee generieren',
      ideaGenerating: 'Generiere…',
      ideaShuffle: 'Vorlagen mischen',
      noFolders: 'Noch keine Ordner hinzugefügt.',
      addFolder: 'Ordner hinzufügen',
      primaryBadge: 'primär',
      removeFolder: 'Entfernen',
      create: 'Erstellen',
      menu: 'Projektaktionen',
      menuRename: 'Umbenennen',
      menuAppearance: 'Darstellung',
      noColor: 'Keine Farbe',
      menuAddFolder: 'Ordner hinzufügen',
      menuSetActive: 'Als aktiv festlegen',
      menuDelete: 'Löschen',
      reveal: 'Im Ordner anzeigen',
      copyPath: 'Pfad kopieren',
      removeFromSidebar: 'Aus Seitenleiste ausblenden',
      createFailed: 'Projekt konnte nicht erstellt werden',
      staleBackend:
        'Aktualisiere das OpenAmer-Backend, um Projekte zu erstellen — dein Backend ist älter als diese Desktop-App (Einstellungen → Updates → Backend).',
      deleteConfirm:
        'Dies entfernt das gespeicherte Projekt aus OpenAmer. Dateien, Git-Repos und Worktrees bleiben unberührt.',
      startWork: 'Neuer Worktree',
      newWorktreeTitle: 'Neuer Worktree',
      newWorktreeDesc: 'Benenne den Branch für diesen Worktree.',
      branchPlaceholder: 'z. B. mein-feature',
      branchOff: () => ({ after: '', before: 'abzweigen von ' }),
      baseBranchPlaceholder: 'Branches durchsuchen…',
      baseBranchNone: 'Keine Branches gefunden',
      startWorkFailed: 'Worktree konnte nicht erstellt werden',
      convertBranch: 'Branch konvertieren…',
      convertBranchTitle: 'Branch konvertieren',
      convertBranchDesc: 'Öffne ausgecheckte Branches oder erstelle einen Worktree für einen freien Branch.',
      convertBranchPlaceholder: 'Branches durchsuchen…',
      convertBranchInstead: 'Vorhandenen Branch konvertieren',
      branchOpenExisting: 'Öffnen',
      branchSwitchHome: 'Home wechseln',
      branchCreateWorktree: 'neuer Worktree',
      branchesLoading: 'Lade Branches…',
      noBranches: 'Keine Branches gefunden',
      removeWorktree: 'Worktree entfernen',
      removeWorktreeFailed: 'Worktree konnte nicht entfernt werden (nicht abgeschlossene Änderungen?)',
      removeWorktreeConfirm:
        'Aus Git entfernen (löscht das Worktree-Verzeichnis; der Branch bleibt), oder die Spur nur aus der Seitenleiste ausblenden und den Worktree auf der Festplatte belassen.',
      removeWorktreeDirty:
        'Dieser Worktree hat nicht abgeschlossene Änderungen. Erzwungen entfernen (verwirft diese Änderungen) oder nur die Spur ausblenden und auf der Festplatte belassen.',
      forceRemove: 'Erzwungen entfernen',
      enter: label => `Offen ${label}`,
      reorder: label => `${label} neu anordnen`,
      toggle: label => `${label}-Sitzungen umschalten`,
      back: 'Alle Projekte'
    },
    newSessionIn: label => `Neue Sitzung in ${label}`,
    showMoreIn: (count, label) => `${count} weitere in ${label} anzeigen`,
    loading: 'Lädt…',
    loadMore: 'Mehr laden',
    loadCount: step => `${step} weitere laden`,
    row: {
      pin: 'Anheften',
      unpin: 'Loslösen',
      copyId: 'ID kopieren',
      export: 'Exportieren',
      branchFrom: 'Abzweigen',
      rename: 'Umbenennen',
      archive: 'Archivieren',
      newWindow: 'Neues Fenster',
      hideTabBar: 'Tableiste ausblenden',
      openInNewTab: 'In neuem Tab öffnen',
      openInSplit: 'In geteilter Ansicht öffnen',
      copyIdFailed: 'Sitzungs-ID konnte nicht kopiert werden',
      actionsFor: title => `Aktionen für ${title}`,
      sessionActions: 'Sitzungsaktionen',
      sessionRunning: 'Sitzung läuft',
      needsInput: 'Benötigt deine Eingabe',
      waitingForAnswer: 'Warte auf deine Antwort',
      finishedUnread: 'Fertig — ungelesen',
      backgroundRunning: 'Hintergrundaufgabe läuft',
      handoffOrigin: platform => `Übergeben von ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Umbenannt',
      renameFailed: 'Umbenennen fehlgeschlagen',
      renameTitle: 'Sitzung umbenennen',
      renameDesc: 'Gib diesem Chat einen einprägsamen Titel. Leer lassen, um zu löschen.',
      untitledPlaceholder: 'Unbenannte Sitzung',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'jetzt',
      ageDay: 'T',
      ageHour: 'Std',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Heute früher',
      yesterday: 'Gestern',
      thisWeek: 'Diese Woche früher',
      lastWeek: 'Letzte Woche',
      thisMonth: 'Diesen Monat früher'
    }
  },
  composer: {
    message: 'Nachricht',
    wakingProfile: profile => `${profile} wird gestartet…`,
    placeholderStarting: 'Starte OpenAmer...',
    placeholderReconnecting: 'Verbinde zu OpenAmer…',
    placeholderFollowUp: 'Folgeantwort senden',
    newSessionPlaceholders: [
      'Was bauen wir?',
      'Gib OpenAmer eine Aufgabe',
      'Was liegt dir auf dem Herzen?',
      'Beschreibe, was du brauchst',
      'Was sollen wir anpacken?',
      'Frag einfach',
      'Starte mit einem Ziel'
    ],
    followUpPlaceholders: [
      'Folgeantwort senden',
      'Mehr Kontext hinzufügen',
      'Anfrage verfeinern',
      'Was kommt als Nächstes?',
      'Mach weiter',
      'Geh weiter ins Detail',
      'Anpassen oder fortfahren'
    ],
    startVoice: 'Sprachkonversation starten',
    queueMessage: 'Nachricht in Warteschlange',
    steer: 'Aktuellen Durchlauf steuern',
    stop: 'Stopp',
    send: 'Senden',
    speaking: 'Spreche',
    transcribing: 'Transkribiere',
    thinking: 'Denke nach',
    muted: 'Stumm',
    listening: 'Höre zu',
    muteMic: 'Mikrofon stummschalten',
    unmuteMic: 'Mikrofon stummschalten aufheben',
    stopListening: 'Zuhören beenden und senden',
    stopShort: 'Stopp',
    endConversation: 'Sprachkonversation beenden',
    endShort: 'Beenden',
    stopDictation: 'Diktat beenden',
    transcribingDictation: 'Diktat transkribieren',
    voiceDictation: 'Sprachdiktat',
    speakReplies: 'Antworten vorlesen',
    stopSpeakingReplies: 'Antworten nicht mehr vorlesen',
    lookupLoading: 'Suche…',
    lookupNoMatches: 'Keine Treffer.',
    lookupTry: 'Versuche',
    lookupOr: 'oder',
    commonCommands: 'Häufige Befehle',
    hotkeys: 'Tastenkürzel',
    helpFooter: 'öffnet das vollständige Panel · Rücktaste schließt es',
    commandDescs: {
      '/help': 'vollständige Liste der Befehle + Tastenkürzel',
      '/clear': 'eine neue Sitzung starten',
      '/resume': 'eine frühere Sitzung fortsetzen',
      '/details': 'Detailgrad des Transkripts steuern',
      '/copy': 'Auswahl oder letzte Assistentennachricht kopieren',
      '/quit': 'OpenAmer beenden'
    },
    hotkeyDescs: {
      'composer.mention': 'Dateien, Ordner, URLs, Git referenzieren',
      'composer.slash': 'Slash-Befehlspalette',
      'composer.help': 'diese Schnellhilfe (Löschen zum Schließen)',
      'composer.sendNewline': 'senden · Umschalt+Eingabe für neue Zeile',
      'composer.sendQueued': 'nächsten Durchlauf aus Warteschlange senden',
      'keybinds.openPanel': 'alle Tastaturkürzel',
      'composer.cancel': 'Popover schließen · Durchlauf abbrechen',
      'composer.history': 'Popover / Verlauf durchlaufen'
    },
    attachUrlTitle: 'URL anhängen',
    attachUrlDesc: 'OpenAmer ruft die Seite ab und fügt sie als Kontext für diesen Durchlauf hinzu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Füge die vollständige URL ein, z. B. ',
    attach: 'Anhängen',
    queued: count => `${count} in Warteschlange`,
    queuedPaused: count => `${count} in Warteschlange — pausiert`,
    attachmentOnly: 'Nur-Anhang-Durchlauf',
    emptyTurn: 'Leerer Durchlauf',
    attachments: count => `${count} ${count === 1 ? 'Anhang' : 'Anhänge'}`,
    editingInComposer: 'Bearbeite im Composer',
    editingQueuedInComposer: 'Bearbeite eingereihten Durchlauf im Composer',
    queueEdit: 'Bearbeiten',
    queueSendNext: 'Nächster',
    queueSend: 'Senden',
    queueDelete: 'Löschen',
    queueResume: 'Fortsetzen',
    queueResumeTip: 'Durch „Anhalten" pausiert — setze das Senden der eingereihten Durchläufe fort',
    queueStuckTitle: 'Eingereihte Nachricht nicht gesendet',
    queueStuckBody:
      'Ein eingereihter Durchlauf konnte nicht gesendet werden. Er ist noch in der Warteschlange — versuche es erneut.',
    previewUnavailable: 'Vorschau nicht verfügbar',
    previewLabel: label => `Vorschau von ${label}`,
    couldNotPreview: label => `Vorschau von ${label} nicht möglich`,
    removeAttachment: label => `${label} entfernen`,
    dictating: 'Diktiere',
    preparingAudio: 'Bereite Audio vor',
    speakingResponse: 'Antwort wird vorgelesen',
    readingAloud: 'Lese vor',
    themeSuggestions: 'Desktop-Design-Vorschläge',
    noMatchingThemes: 'Keine passenden Designs.',
    themeTryPre: 'Versuche ',
    themeTryPost: '.',
    attachLabel: 'Anhängen',
    files: 'Dateien…',
    folder: 'Ordner…',
    images: 'Bilder…',
    pasteImage: 'Bild einfügen',
    url: 'URL…',
    promptSnippets: 'Prompt-Lab…',
    tipPre: 'Tipp: gib ',
    tipPost: ' ein, um Dateien inline zu referenzieren.',
    snippetsTitle: 'Prompt-Schnipsel',
    snippetsDesc: 'Wähle einen Start-Prompt zum Einfügen in den Composer.',
    dropFiles: 'Dateien ablegen, um sie anzuhängen',
    dropSession: 'Ablegen, um diesen Chat zu verlinken',
    snippets: {
      codeReview: {
        label: 'Code-Review',
        description: 'Überprüfe die aktuelle Änderung auf Regressionen, übersehene Randfälle und fehlende Tests.',
        text: 'Bitte überprüfe dies auf Fehler, Regressionen und fehlende Tests.'
      },
      implementationPlan: {
        label: 'Implementierungsplan',
        description: 'Skizziere einen Ansatz, bevor du Code anfasst, damit der Diff fokussiert bleibt.',
        text: 'Bitte erstelle einen prägnanten Implementierungsplan, bevor du Code änderst.'
      },
      explainThis: {
        label: 'Erkläre dies',
        description: 'Erkläre, wie der ausgewählte Code funktioniert, und verweise auf die wichtigsten Dateien.',
        text: 'Bitte erkläre, wie dies funktioniert, und zeige mir die wichtigsten Dateien.'
      }
    },
    promptLab: {
      title: 'Prompt-Lab',
      description: 'Suchen, nach Thema stöbern oder eigene Prompts speichern.',
      searchPlaceholder: 'Prompts finden',
      saved: 'Gespeicherte Prompts',
      savedEmpty: 'Noch nichts gespeichert',
      topicsTitle: 'Themen',
      showLess: 'Weniger anzeigen',
      showMore: 'Mehr anzeigen',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Eigene',
      empty: 'Kein Prompt passt',
      emptyHint: 'Anderes Thema wählen oder die Suche leeren.',
      newPrompt: 'Neuer Prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompt-Text mit [Platzhaltern]',
      savePrompt: 'Prompt speichern',
      cancelPrompt: 'Abbrechen',
      bookmark: 'Prompt merken',
      unsavePrompt: 'Lesezeichen entfernen',
      removePrompt: 'Prompt löschen',
      suggestedByCore: 'Vorgeschlagen von OpenAmer',
      createdByYou: 'Erstellt von dir',
      insertHint: 'auf einem Prompt fügt ihn in den Composer ein',
      topics: {
      analyze: 'Analysieren',
      ask: 'Fragen',
      assist: 'Assist',
      followUp: 'Nachholen',
      code: 'Code',
      create: 'Erstellen',
      edit: 'Bearbeiten',
      learn: 'Lernen',
      optimize: 'Optimieren',
      personalize: 'Personalisieren',
      prepare: 'Vorbereiten',
      troubleshoot: 'Troubleshoot',
    },
    prompts: {
      'compare-ai-vs-manual': {
        body: 'Vergleiche KI-gestützte Analyse mit manueller Analyse für [Zweck]: Stärken, blinde Flecken und wann welche Methode gewinnt.',
        title: 'KI-Analyse mit manueller Analyse vergleichen'
      },
      'compare-options': {
        body: 'Liste Vor- und Nachteile von [Option A] und [Option B] für [Projekt] anhand derselben Kriterien und empfiehl eine Option mit Begründung.',
        title: 'Optionen A und B abwägen'
      },
      'compare-history': {
        body: 'Vergleiche die historische Leistung von [Projekten oder Ansätzen] über [Zeitraum] und leite die Lehren ab, die heute noch gelten.',
        title: 'Leistung in der Vergangenheit vergleichen'
      },
      'summarize-differences': {
        body: 'Fasse die wichtigsten Unterschiede zwischen [Tool 1] und [Tool 2] für [Einsatzzweck] in einer Tabelle zusammen: Funktionsumfang, Kosten, Aufwand, Risiko.',
        title: 'Unterschiede zwischen Tools zusammenfassen'
      },
      'root-cause': {
        body: 'Analysiere [Symptom] und trenne Ursache von Begleiterscheinung. Nenne für jede Hypothese den Test, der sie widerlegen würde.',
        title: 'Ursache von Symptom trennen'
      },
      'measure-claim': {
        body: 'Meine Behauptung ist [Behauptung]. Definiere die exakte Messung, die sie belegt oder widerlegt, führe sie aus und nenne die Zahl.',
        title: 'Behauptung messbar machen'
      },
      'clarify-scope': {
        body: 'Bevor du [Aufgabe] umsetzt, stelle mir die fünf Fragen, deren Antworten das Design am stärksten verändern.',
        title: 'Erst klaeren, dann bauen'
      },
      'challenge-assumptions': {
        body: 'Liste alle Annahmen, die dieser Plan über [Bereich] macht. Markiere, welche belegt und welche geraten sind.',
        title: 'Versteckte Annahmen offenlegen'
      },
      'whats-missing': {
        body: 'Was fehlt hier, um [Ziel] als erledigt zu bezeichnen? Nenne Lücken in Belegen, Tests, Doku und Fehlerbehandlung getrennt.',
        title: 'Was fehlt noch'
      },
      'decision-record': {
        body: 'Schreibe einen kurzen Entscheidungsrecord für [Entscheidung]: Kontext, geprüfte Optionen, Wahl, Folgen und was sie umkehren würde.',
        title: 'Entscheidung festhalten'
      },
      'second-opinion': {
        body: 'Handle als skeptischer Reviewer von [Plan oder Code]. Wo würdest du am ehesten auf einen Bruch wetten und was ist der billigste Schutz dagegen?',
        title: 'Zweite Meinung einholen'
      },
      'plan-my-day': {
        body: 'Sortiere die offene Arbeit in diesem Projekt nach Wirkung und wähle die drei Dinge, die ich heute tun sollte — je mit Begründung.',
        title: 'Tag planen'
      },
      'summarize-thread': {
        body: 'Fasse dieses Gespräch zusammen: getroffene Entscheidungen, offene Fragen und was als Nächstes passiert. Höchstens 150 Wörter.',
        title: 'Thread zusammenfassen'
      },
      'draft-reply': {
        body: 'Entwirf eine Antwort auf [Nachricht] in meinem Ton: kurz, sachlich, ohne Füllwörter. Nenne die eine Sache, die ich noch von der Gegenseite brauche.',
        title: 'Antwort entwerfen'
      },
      'checklist': {
        body: 'Wandle [Ziel] in eine geordnete Checkliste um, mit einem Verifikationsschritt pro Punkt, damit nichts ohne Beleg als erledigt gilt.',
        title: 'In Checkliste umwandeln'
      },
      'meeting-notes': {
        body: 'Wandle diese Notizen in Aufgaben mit Verantwortlichem und nächstem Schritt um und liste, was noch unentschieden ist.',
        title: 'Notizen zu Aufgaben machen'
      },
      'resume-work': {
        body: 'Lies den aktuellen Stand dieses Projekts und sage mir genau, wo wir aufgehört haben, was verifiziert ist und welcher eine Schritt als Nächstes kommt.',
        title: 'Dort weitermachen, wo wir aufgehört haben'
      },
      'find-open-todos': {
        body: 'Suche in diesem Projekt nach TODO, FIXME und halbfertigen Pfaden und sortiere sie nach Risiko, wenn sie liegen bleiben.',
        title: 'Offene Enden finden'
      },
      'recap-session': {
        body: 'Fasse die letzte Sitzung zu [Thema] zusammen: was sich auf der Platte geändert hat, was nur behauptet wurde und was noch einen Beleg braucht.',
        title: 'Letzte Sitzung nachvollziehen'
      },
      'catch-up-changes': {
        body: 'Zeige, was sich in diesem Repo seit [Datum oder Commit] geändert hat, und trenne Verhaltensänderungen von Refactoring und Formatierung.',
        title: 'Änderungen nachholen'
      },
      'restore-context': {
        body: 'Baue meinen Kontext für [Aufgabe] aus Repo und Notizen neu auf: was es tut, wie es getestet wird und wo es üblicherweise bricht.',
        title: 'Kontext wiederherstellen'
      },
      'code-review': {
        body: 'Prüfe die aktuelle Änderung auf Regressionen, übersehene Randfälle und fehlende Tests. Melde Befunde nach Schweregrad, mit Datei und Zeile.',
        title: 'Code-Review'
      },
      'implementation-plan': {
        body: 'Schreibe einen kurzen Plan, bevor du Code anfasst: Dateien, Reihenfolge, Risiken und wie jeder Schritt verifiziert wird.',
        title: 'Implementierungsplan'
      },
      'explain-this': {
        body: 'Erkläre, wie das funktioniert, und verweise auf die wichtigsten Dateien: Einstiegspunkt, Datenfluss und der nicht offensichtliche Teil.',
        title: 'Das hier erklären'
      },
      'write-tests': {
        body: 'Schreibe die Tests, die dieser Änderung fehlen — inklusive einem, der vor dem Fix fehlschlägt. Führe sie aus und zeige die Ausgabe.',
        title: 'Fehlende Tests schreiben'
      },
      'find-bug': {
        body: 'Finde heraus, warum [Symptom] passiert. Eine Hypothese nach der anderen, jede mit einer Messung belegen oder verwerfen — erst dann Code ändern.',
        title: 'Den Fehler finden'
      },
      'tighten-diff': {
        body: 'Reduziere diese Änderung auf den kleinsten Diff, der das Problem löst. Nenne, was du weglassen würdest und warum.',
        title: 'Diff klein halten'
      },
      'scaffold-feature': {
        body: 'Baue [Feature] von Anfang bis Ende auf: Datenmodell, Einstiegspunkt, Tests und Doku. Nenne jede angelegte Datei.',
        title: 'Feature-Gerüst bauen'
      },
      'write-readme': {
        body: 'Schreibe eine README für dieses Projekt: was es tut, wie man es startet, wie man prüft, dass es funktioniert, und die bekannten Grenzen.',
        title: 'README schreiben'
      },
      'api-endpoint': {
        body: 'Ergänze einen Endpunkt für [Ressource]: Route, Validierung, Fehlerfälle und je ein Test pro Fall. Halte dich an die bestehenden Muster.',
        title: 'Endpunkt ergänzen'
      },
      'ui-component': {
        body: 'Baue [Komponente] aus den vorhandenen Primitives: Zustände für Laden, Leer, Fehler und Voll — plus Bedienung per Tastatur.',
        title: 'UI-Komponente bauen'
      },
      'sample-data': {
        body: 'Erzeuge realistische Beispieldaten für [Entität]: 20 Zeilen, die die Randfälle zeigen, die die UI aushalten muss.',
        title: 'Beispieldaten erzeugen'
      },
      'rename-across': {
        body: 'Benenne [alter Name] in [neuer Name] um, überall wo er benutzt wird — inklusive Tests, Doku und Konfiguration. Zeige die Liste vor der Änderung.',
        title: 'Projektweit umbenennen'
      },
      'extract-function': {
        body: 'Ziehe [Block] in eine benannte Funktion mit Test heraus. Verhalten bleibt gleich, und begründe den Namen.',
        title: 'Funktion herausziehen'
      },
      'migrate-api': {
        body: 'Migriere [Aufrufstelle] auf [neue API]. Liste jede Verhaltensdifferenz und decke jede mit einem Test ab.',
        title: 'Auf die neue API migrieren'
      },
      'update-deps': {
        body: 'Aktualisiere [Abhängigkeit] auf die neueste kompatible Version, führe die Checks aus und melde, was brach — mit dem Diff, der es behoben hat.',
        title: 'Abhängigkeiten aktualisieren'
      },
      'format-pass': {
        body: 'Lass den Formatter über [Pfad] als eigenen Commit laufen, damit die nächste echte Änderung lesbar ist. Belege, dass der Diff nur Formatierung ist.',
        title: 'Nur Formatierung'
      },
      'tour-codebase': {
        body: 'Gib mir eine Lesereise durch dieses Repo: die fünf Dateien, die das meiste erklären, in der richtigen Reihenfolge, je ein Satz.',
        title: 'Durch den Code führen'
      },
      'teach-concept': {
        body: 'Erkläre mir [Konzept] ausgehend von dem, was ich über [verwandte Sache] schon weiß — mit einem durchgerechneten Beispiel und einer Falle.',
        title: 'Konzept erklären'
      },
      'trace-dataflow': {
        body: 'Verfolge [Wert] vom Eintritt ins System bis zur Speicherung und Anzeige. Nenne jede Station mit Datei und Funktion.',
        title: 'Datenfluss nachverfolgen'
      },
      'quiz-me': {
        body: 'Frage mich zu [Thema] mit fünf Fragen in steigender Schwierigkeit ab und erkläre die, die ich verfehle.',
        title: 'Mich abfragen'
      },
      'reading-list': {
        body: 'Gib mir eine kurze Leseliste zu [Thema]: zuerst Primärquellen, je mit der Angabe, was sie beantwortet und was nicht.',
        title: 'Leseliste zusammenstellen'
      },
      'profile-hotpath': {
        body: 'Profiliere [Pfad oder Funktion] und nenne die drei größten Kosten mit Zahlen. Ändere nichts, bevor die Messung wiederholt ist.',
        title: 'Hot Path profilieren'
      },
      'reduce-tokens': {
        body: 'Halbiere die Token-Kosten von [Prompt oder Anfrage], ohne die Teile zu verlieren, die die Antwort verändern. Zeige vorher und nachher.',
        title: 'Token-Kosten senken'
      },
      'cache-plan': {
        body: 'Entwirf den Cache für [Aufruf]: Schlüssel, Invalidierung, Veraltungsrisiko und der Test, der beweist, dass ein veralteter Read nicht passieren kann.',
        title: 'Cache entwerfen'
      },
      'query-tuning': {
        body: 'Mach [Abfrage] schneller und zeige den Plan vorher und nachher. Ändert sich der Plan nicht, sag es und hör auf.',
        title: 'Query beschleunigen'
      },
      'bundle-size': {
        body: 'Erkläre, was [Bundle] um [Größe] hat wachsen lassen, und entferne es ohne Verhaltensänderung. Belege den Größenunterschied.',
        title: 'Bundle verkleinern'
      },
      'set-tone': {
        body: 'Antworte ab jetzt in [Ton, z. B. knapp und direkt]. Code und Commits bleiben auf Englisch.',
        title: 'Ton festlegen'
      },
      'set-format': {
        body: 'Antworte mit dem Ergebnis zuerst, dann höchstens drei Stützzeilen. Keine Vorrede, keine Zusammenfassung am Ende.',
        title: 'Antwortformat festlegen'
      },
      'define-boundaries': {
        body: 'Merke dir für dieses Projekt: immer [das tun], nie [jenes tun]. Wende es an, ohne erneut zu fragen.',
        title: 'Regeln festlegen'
      },
      'remember-context': {
        body: 'Speichere das als dauerhaften Kontext: [Fakt]. Nutze es in künftigen Sitzungen, ohne zu fragen.',
        title: 'Kontext merken'
      },
      'explain-my-style': {
        body: 'Lies meine letzten Nachrichten und beschreibe meinen Arbeitsstil in fünf Punkten, dann sag, was du ändern solltest, um dazu zu passen.',
        title: 'Meinen Stil erfassen'
      },
      'release-checklist': {
        body: 'Schreibe die Release-Checkliste für [Version]: was verifiziert ist, was ausgeliefert wird, was angekündigt wird und der Rollback-Auslöser.',
        title: 'Release-Checkliste'
      },
      'migration-plan': {
        body: 'Schreibe den Migrationsplan für [Änderung]: Reihenfolge, was doppelt sicher läuft und wie jede Stufe verifiziert wird.',
        title: 'Migrationsplan'
      },
      'test-plan': {
        body: 'Schreibe den Testplan für [Feature]: die Fälle, die zählen, je ein Test, und welchen du zuerst schreiben würdest.',
        title: 'Testplan'
      },
      'risk-register': {
        body: 'Liste die Risiken von [Plan] mit Eintrittswahrscheinlichkeit, Wirkung und dem billigsten Frühsignal pro Risiko.',
        title: 'Risikoliste'
      },
      'rollback-plan': {
        body: 'Schreibe den Rollback-Plan für [Änderung]: exakte Schritte zurück, welche Daten erhalten bleiben müssen und wie der Rollback belegt wird.',
        title: 'Rollback-Plan'
      },
      'debug-repro': {
        body: 'Baue die kleinste Reproduktion von [Bug] und zeige, dass sie fehlschlägt. Kein Fix, bevor die Reproduktion verlässlich ist.',
        title: 'Reproduktion bauen'
      },
      'read-stacktrace': {
        body: 'Lies diesen Stacktrace, nenne den ersten Frame, der zu uns gehört, und sage, in welchem Zustand der Code an dieser Stelle war.',
        title: 'Stacktrace lesen'
      },
      'flaky-test': {
        body: 'Finde heraus, warum [Test] flaky ist: Timing, geteilter Zustand oder Umgebung? Belege es und behebe die Ursache.',
        title: 'Flaky Test bändigen'
      },
      'env-diff': {
        body: 'Vergleiche die Umgebung, in der [Sache] funktioniert, mit der, in der sie scheitert: Versionen, Pfade, Env-Variablen, Rechte.',
        title: 'Umgebungen vergleichen'
      },
      'recover-state': {
        body: 'Dieser Zustand ist kaputt: [Symptom]. Stelle fest, was noch intakt ist, sichere es und repariere dann in einzelnen belegbaren Schritten.',
        title: 'Kaputten Zustand retten'
      },
    }
    }
  },
  statusStack: {
    agents: 'Agenten',
    background: count => `${count} Hintergrund`,
    subagents: count => `${count} ${count === 1 ? 'Subagent' : 'Subagenten'}`,
    todos: (done, total) => `Aufgaben ${done}/${total}`,
    running: 'Läuft',
    stop: 'Stopp',
    dismiss: 'Schließen',
    exit: code => `Beenden ${code}`,
    coding: {
      title: 'Arbeitsbaum',
      noBranch: 'Kein Branch',
      detached: 'losgelöst',
      clean: 'Sauber',
      changed: count => `${count} geändert`,
      ahead: count => `${count} voraus`,
      behind: count => `${count} zurück`,
      review: 'Überprüfen',
      close: 'Schließen',
      openChanges: 'Änderungen öffnen',
      openFile: 'Datei öffnen',
      stage: 'Stagen',
      unstage: 'Unstagen',
      stageAll: 'Alle stagen',
      viewAsTree: 'Als Baum anzeigen',
      viewAsList: 'Als Liste anzeigen',
      revert: 'Rückgängig',
      revertAll: 'Alle rückgängig',
      revertConfirm:
        'Änderungen an dieser Datei verwerfen und in den ursprünglichen Zustand zurückversetzen? Dies kann nicht rückgängig gemacht werden.',
      revertAllConfirm:
        'Alle Änderungen verwerfen und Dateien in den ursprünglichen Zustand zurückversetzen? Dies kann nicht rückgängig gemacht werden.',
      staged: 'Gestaged',
      noChanges: 'Keine Änderungen',
      notRepo: 'Kein Git-Repository',
      noDiff: 'Kein Diff anzuzeigen',
      scopeUncommitted: 'Nicht abgeschlossen',
      scopeBranch: 'Zweig',
      scopeLastTurn: 'Letzter Durchlauf',
      commit: 'Committen',
      commitAndPush: 'Committen & Pushen',
      commitPlaceholder: 'Nachricht (⌘↵ zum Committen)',
      generateCommitMessage: 'Commit-Nachricht generieren',
      stopGenerating: 'Generieren beenden',
      createPr: 'PR erstellen',
      openPr: 'PR öffnen',
      ghMissing: 'Installiere die GitHub-CLI (gh) und melde dich an, um PRs zu öffnen',
      agentShip: 'OpenAmer bitten, PR zu öffnen',
      agentShipPrompt:
        'Überprüfe die aktuellen Änderungen, committe sie mit einer klaren konventionellen Commit-Nachricht, pushe den Branch und erstelle einen Pull-Request.',
      newBranch: 'Neuer Branch',
      branchOffFrom: base => `Neuer Branch von ${base}`,
      switchTo: branch => `Zu ${branch} wechseln`,
      switchFailed: branch => `Zu ${branch} konnte nicht gewechselt werden`,
      worktrees: 'Arbeitsbäume'
    }
  },
  updates: {
    stages: {
      idle: 'Bereit machen…',
      prepare: 'Bereit machen…',
      fetch: 'Lade herunter…',
      pull: 'Fast fertig…',
      pydeps: 'Schließe ab…',
      update: 'Aktualisiere OpenAmer…',
      rebuild: 'Baue Desktop-App neu…',
      restart: 'Starte OpenAmer neu…',
      done: 'Update abgeschlossen',
      manual: 'Vom Terminal aus aktualisieren',
      guiSkew: 'Desktop-App aktualisieren',
      error: 'Update pausiert'
    },
    checking: 'Suche nach Updates…',
    checkFailedTitle: 'Update-Prüfung fehlgeschlagen',
    tryAgain: 'Erneut versuchen',
    notAvailableTitle: 'Update nicht verfügbar',
    unsupportedMessage: 'Diese Version von OpenAmer kann sich nicht aus der App heraus aktualisieren.',
    connectionRetry: 'Überprüfe deine Verbindung und versuche es erneut.',
    latestBody: 'Du verwendest die neueste Version.',
    latestBodyBackend: 'Das Backend verwendet die neueste Version.',
    allSetTitle: 'Alles bereit',
    availableTitle: 'Neues Update verfügbar',
    availableBody: 'Eine neue Version von OpenAmer kann installiert werden.',
    availableTitleBackend: 'Backend-Update verfügbar',
    availableBodyBackend: 'Eine neuere Version des verbundenen OpenAmer-Backends kann installiert werden.',
    availableBodyNoChangelog:
      'Eine neuere Version ist bereit. Für diesen Installationstyp sind keine Versionshinweise verfügbar.',
    updateNow: 'Jetzt aktualisieren',
    maybeLater: 'Vielleicht später',
    moreChanges: count => `+ ${count} weitere ${count === 1 ? 'Änderung' : 'Änderungen'} enthalten.`,
    manualTitle: 'Vom Terminal aus aktualisieren',
    manualBody:
      'Du hast OpenAmer von der Befehlszeile aus installiert, daher werden Updates auch dort ausgeführt. Füge dies in dein Terminal ein:',
    manualPickedUp: 'OpenAmer verwendet die neue Version beim nächsten Start.',
    guiSkewTitle: 'Desktop-App aktualisieren',
    guiSkewBody:
      'Das Backend wurde aktualisiert, aber dieses Desktop-App-Paket wurde nicht geändert. Aktualisiere oder installiere die OpenAmer-Desktop-App (AppImage / .deb / .rpm) erneut, um sie anzugleichen.',
    copy: 'Kopieren',
    copied: 'Kopiert',
    done: 'Fertig',
    applyingBody:
      'Der OpenAmer-Updater übernimmt in einem eigenen Fenster und öffnet OpenAmer automatisch wieder, wenn er fertig ist. Bitte öffne OpenAmer während des Updates nicht selbst.',
    applyingBodyBackend:
      'Das Remote-Backend wendet das Update an und wird neu gestartet. OpenAmer verbindet sich automatisch wieder, wenn es zurück ist.',
    applyingClose: 'Dieses Fenster wird geschlossen, während das Update läuft. Danach öffnet sich OpenAmer von selbst.',
    errorTitle: 'Update nicht abgeschlossen',
    errorBody: 'Keine Sorge — es ging nichts verloren. Du kannst es jetzt erneut versuchen.',
    notNow: 'Später',
    applyStatus: {
      preparing: 'Aktualisiere Backend…',
      pulling: 'Backend wird aktualisiert…',
      restarting: 'Backend wird neu gestartet, um das Update zu laden…',
      notAvailable: 'Update für dieses Backend nicht verfügbar.',
      failed: 'Backend-Update fehlgeschlagen.',
      noReturn:
        'Backend kam nicht wieder online. Das Update wurde möglicherweise nicht abgeschlossen — überprüfe den Backend-Host.'
    },
    appErrors: {
      updateLocked:
        'Update abgebrochen: Ein anderes OpenAmer-Fenster oder ein Terminal mit laufendem openamer hält diese Installation offen. Schließe es und versuche es erneut.',
      updateFailed:
        'Das Update wurde nicht abgeschlossen. Keine Sorge — nichts ist verloren. Du kannst es jetzt erneut versuchen.'
    }
  },
  install: {
    stageStates: {
      pending: 'Ausstehend',
      running: 'Installiere',
      succeeded: 'Fertig',
      skipped: 'Übersprungen',
      failed: 'Fehlgeschlagen'
    },
    oneTimeTitle: 'OpenAmer benötigt eine einmalige Installation',
    unsupportedDesc: platform =>
      `Die automatisierte Erstinstallation ist auf ${platform} noch nicht verfügbar. Öffne das Terminal und führe den untenstehenden Befehl aus, starte dann die App neu. Bei späteren Starts wird dieser Schritt übersprungen.`,
    installCommand: 'Installationsbefehl',
    copyCommand: 'Befehl kopieren',
    viewDocs: 'Installationsdokumentation anzeigen',
    installTo: 'Wird installiert nach',
    retryAfterRun: 'Ich habe ihn ausgeführt — erneut versuchen',
    setupChoiceTitle: 'OpenAmer Desktop einrichten',
    setupChoiceDesc:
      'Verbinde diese App mit einem OpenAmer-Gateway, das du bereits betreibst, oder installiere OpenAmer lokal auf diesem Computer.',
    connectExistingTitle: 'Mit vorhandenem OpenAmer verbinden',
    connectExistingShort: 'Vorhandenes verbinden',
    connectExistingDesc:
      'Verwende ein Remote-Backend mit Sitzungstoken oder Browser-Anmeldung. Keine lokale Installation wird gestartet.',
    installLocalTitle: 'OpenAmer lokal installieren',
    installLocalDesc:
      'Lade OpenAmer herunter, erstelle die Python-Umgebung und führe das Backend auf diesem Computer aus.',
    localStartUnavailable:
      'Lokale Installation konnte nicht gestartet werden. Starte OpenAmer Desktop neu und versuche es erneut.',
    remoteSetupTitle: 'Mit vorhandenem OpenAmer verbinden',
    remoteSetupDesc:
      'Gib deine Gateway-URL ein. OpenAmer Desktop erkennt, ob ein Token oder eine Browser-Anmeldung erforderlich ist.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc:
      'Verwende die Basis-URL des OpenAmer-Gateways, inklusive https://, wenn es sich um ein Remote-Gateway handelt.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Erkenne Gateway-Authentifizierung...',
    probeError: 'Dieses OpenAmer-Gateway konnte nicht erreicht werden.',
    identityProvider: 'deinem Identitätsanbieter',
    authTitle: 'Authentifizierung',
    authNeedsOauth: provider => `Melde dich mit ${provider} an, bevor du dieses Gateway testest.`,
    authSignedIn: 'Browser-Anmeldung abgeschlossen.',
    connected: 'Verbunden',
    signIn: 'Anmelden',
    signInWith: provider => `Mit ${provider} anmelden`,
    enterUrlFirst: 'Gib zuerst eine Gateway-URL ein.',
    signInIncomplete: 'Das Anmeldefenster wurde geschlossen, bevor die Authentifizierung abgeschlossen war.',
    tokenTitle: 'Sitzungstoken',
    tokenDesc: 'Füge das Sitzungstoken aus der .env-Datei des entfernten Gateways ein.',
    pasteSessionToken: 'Sitzungstoken einfügen',
    incompleteSignInTest: 'Melde dich an, bevor du dieses OAuth-geschützte Gateway testest.',
    incompleteTokenTest: 'Gib ein Sitzungstoken ein, bevor du dieses Gateway testest.',
    testConnection: 'Verbindung testen',
    testSucceeded: (baseUrl, version) => `Verbunden mit ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Übernehmen und erneut verbinden',
    backToSetup: 'Zurück',
    failedTitle: 'Installation fehlgeschlagen',
    settingUpTitle: 'Richte OpenAmer Agent ein',
    finishingTitle: 'Schließe ab',
    failedDesc:
      'Einer der Installationsschritte ist fehlgeschlagen. Unter Windows kann dies passieren, wenn eine andere OpenAmer-CLI oder Desktop-Instanz läuft. Beende alle laufenden OpenAmer-Instanzen und versuche es erneut. Überprüfe die Details unten oder das Desktop-Protokoll für das vollständige Transkript.',
    activeDesc:
      'Dies ist eine einmalige Einrichtung. Der OpenAmer-Installer lädt Abhängigkeiten herunter und konfiguriert deinen Rechner. Bei späteren Starts wird dieser Schritt übersprungen.',
    progress: (completed, total) => `${completed} von ${total} Schritten abgeschlossen`,
    currentStage: stage => ` -- jetzt: ${stage}`,
    fetchingManifest: 'Rufe Installationsmanifest ab...',
    error: 'Fehler',
    hideOutput: 'Installationsausgabe ausblenden',
    showOutput: 'Installationsausgabe anzeigen',
    lines: count => `${count} ${count === 1 ? 'Zeile' : 'Zeilen'}`,
    noOutput: 'Noch keine Ausgabe.',
    cancelling: 'Breche ab...',
    cancelInstall: 'Installation abbrechen',
    transcriptSaved: 'Vollständiges Transkript gespeichert unter',
    copiedOutput: 'Kopiert!',
    copyOutput: 'Ausgabe kopieren',
    reloadRetry: 'Neu laden und erneut versuchen'
  },
  onboarding: {
    headerTitle: 'Richte OpenAmer Agent ein',
    headerDesc:
      'Verbinde einen Modellanbieter, um mit dem Chatten zu beginnen. Die meisten Optionen erfordern nur einen Klick.',
    preparingInstall:
      'OpenAmer schließt die Installation ab. Dies dauert beim ersten Start normalerweise weniger als eine Minute.',
    starting: 'Starte OpenAmer…',
    lookingUpProviders: 'Suche Anbieter...',
    collapse: 'Einklappen',
    otherProviders: 'Weitere Anbieter',
    haveApiKey: 'Ich habe einen API-Schlüssel',
    chooseLater: 'Ich wähle später einen Anbieter',
    recommended: 'Empfohlen',
    connected: 'Verbunden',
    featuredPitch: 'Ein Abonnement, 300+ Frontier-Modelle — der empfohlene Weg, OpenAmer zu nutzen',
    fireworksPitch: 'Direkte Modell-API — von Fireworks gehostete Frontier-Modelle',
    openRouterPitch: 'Ein Schlüssel, hunderte Modelle — eine solide Standardwahl',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte Modell-API',
        description: 'Direkter Zugriff auf von Fireworks AI gehostete Modelle.'
      },
      openrouter: {
        short: 'ein Schlüssel, viele Modelle',
        description:
          'Hostet hunderte Modelle hinter einem einzigen Schlüssel. Gute Standardeinstellung für neue Installationen.'
      },
      openai: {
        short: 'GPT-Klasse-Modelle',
        description: 'Direkter Zugriff auf OpenAI-Modelle.'
      },
      gemini: {
        short: 'Gemini-Modelle',
        description: 'Direkter Zugriff auf Google Gemini-Modelle.'
      },
      xai: {
        short: 'Grok-Modelle',
        description: 'Direkter Zugriff auf xAI Grok-Modelle.'
      },
      local: {
        short: 'selbst gehostet',
        description:
          'Richte OpenAmer auf einen lokalen oder selbst gehosteten OpenAI-kompatiblen Endpunkt aus (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Zurück zur Anmeldung',
    getKey: 'Schlüssel holen',
    replaceCurrent: 'Aktuellen Wert ersetzen',
    pasteApiKey: 'API-Schlüssel einfügen',
    localApiKeyPlaceholder: 'API-Schlüssel (optional — nur, wenn dein Endpunkt einen benötigt)',
    couldNotSave: 'Anmeldedaten konnten nicht gespeichert werden.',
    connecting: 'Verbinde',
    update: 'Aktualisieren',
    flowSubtitles: {
      pkce: 'Öffnet deinen Browser zur Anmeldung und setzt dann hier fort',
      device_code: 'Öffnet eine Verifizierungsseite in deinem Browser — OpenAmer verbindet automatisch',
      external: 'Melde dich einmal in deinem Terminal an und komme dann zum Chatten zurück'
    },
    startingSignIn: provider => `Starte Anmeldung für ${provider}...`,
    verifyingCode: provider => `Überprüfe deinen Code bei ${provider}...`,
    connectedProvider: provider => `${provider} verbunden`,
    connectedPicking: provider => `${provider} verbunden. Wähle ein Standardmodell...`,
    signInFailed: 'Anmeldung fehlgeschlagen. Versuche es erneut.',
    pickDifferentProvider: 'Einen anderen Anbieter wählen',
    signInWith: provider => `Mit ${provider} anmelden`,
    openedBrowser: provider => `Wir haben ${provider} in deinem Browser geöffnet.`,
    authorizeThere: 'Autorisiere OpenAmer dort.',
    copyAuthCode: 'Kopiere den Autorisierungscode und füge ihn unten ein.',
    pasteAuthCode: 'Autorisierungscode einfügen',
    reopenAuthPage: 'Autorisierungsseite erneut öffnen',
    autoBrowser: provider =>
      `Wir haben ${provider} in deinem Browser geöffnet. Autorisiere OpenAmer dort und du wirst automatisch verbunden — nichts zu kopieren oder einzufügen.`,
    reopenSignInPage: 'Anmeldeseite erneut öffnen',
    waitingAuthorize: 'Warte auf deine Autorisierung...',
    externalPending: provider =>
      `${provider} meldet sich über eine eigene CLI an. Führe diesen Befehl in einem Terminal aus und komme dann zurück und wähle „Ich habe mich angemeldet":`,
    signedIn: 'Ich habe mich angemeldet',
    deviceCodeOpened: provider => `Wir haben ${provider} in deinem Browser geöffnet. Gib diesen Code dort ein:`,
    reopenVerification: 'Verifizierungsseite erneut öffnen',
    copy: 'Kopieren',
    defaultModel: 'Standardmodell',
    freeTier: 'Kostenlose Stufe',
    pro: 'Pro',
    free: 'Kostenlos',
    price: (input, output) => `${input} rein / ${output} raus pro Mtok`,
    change: 'Ändern',
    startChatting: 'Loslegen',
    docs: provider => `${provider}-Dokumentation`
  },
  modelPicker: {
    title: 'Modell wechseln',
    current: 'aktuell:',
    unknown: '(unbekannt)',
    search: 'Anbieter und Modelle filtern...',
    noModels: 'Keine Modelle gefunden.',
    addProvider: 'Anbieter hinzufügen',
    loadFailed: 'Modelle konnten nicht geladen werden',
    noAuthenticatedProviders: 'Keine authentifizierten Anbieter.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro-Modelle benötigen ein kostenpflichtiges OpenAmer-Abonnement.',
    free: 'Kostenlos',
    freeTier: 'Kostenlose Stufe',
    priceTitle: 'Preis pro Million Token (Eingabe / Ausgabe)',
    wasPrice: 'war'
  },
  modelVisibility: {
    title: 'Modelle',
    search: 'Modelle durchsuchen',
    noAuthenticatedProviders: 'Keine authentifizierten Anbieter.',
    addProvider: 'Anbieter hinzufügen…'
  },
  shell: {
    windowControls: 'Fenstersteuerung',
    paneControls: 'Bereichssteuerung',
    appControls: 'App-Steuerung',
    modelMenu: {
      search: 'Modelle durchsuchen',
      noModels: 'Keine Modelle gefunden',
      editModels: 'Modelle bearbeiten…',
      refreshModels: 'Modelle aktualisieren',
      fast: 'Schnell'
    },
    modelOptions: {
      noOptions: 'Keine Optionen für dieses Modell',
      options: 'Optionen',
      thinking: 'Denkprozess',
      fast: 'Schnell',
      effort: 'Aufwand',
      minimal: 'Minimal',
      low: 'Niedrig',
      medium: 'Mittel',
      high: 'Hoch',
      xhigh: 'Extra Hoch',
      max: 'Max',
      ultra: 'Ultra',
      updateFailed: 'Modelloption-Update fehlgeschlagen',
      fastFailed: 'Schnellmodus-Update fehlgeschlagen'
    },
    gatewayMenu: {
      gateway: 'Netzübergang',
      connected: 'Verbunden',
      connecting: 'Verbinde',
      offline: 'Nicht verbunden',
      inferenceReady: 'Inferenz bereit',
      inferenceNotReady: 'Inferenz nicht bereit',
      checkingInference: 'Prüfe Inferenz',
      disconnected: 'Getrennt',
      openSystem: 'Systembereich öffnen',
      connection: label => `Verbindung: ${label}`,
      recentActivity: 'Letzte Aktivität',
      viewAllLogs: 'Alle Protokolle anzeigen →',
      messagingPlatforms: 'Messaging-Plattformen'
    },
    approvalMode: {
      title: 'Genehmigungsmodus',
      ariaLabel: mode => `Genehmigungsmodus: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Vor Aktionen fragen, die Genehmigung erfordern',
      smart: 'Intelligent',
      smartDescription: 'Aktionen automatisch bewerten und bei Bedarf nachfragen',
      off: 'Aus',
      offDescription: 'Ohne Genehmigungsaufforderungen ausführen'
    },
    statusbar: {
      unknown: 'unbekannt',
      restart: 'neu starten',
      update: 'aktualisieren',
      updateInProgress: 'Update läuft',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'Commit' : 'Commits'} hinter ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `Client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fernzugriff: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Verbunden mit OpenAmer Cloud bei ${host} · klicken zum Verwalten`,
      connectionSshTooltip: host => `Verbunden per SSH mit ${host} · klicken zum Verwalten`,
      connectionRemoteTooltip: host => `Verbunden mit Remote-Backend ${host} · klicken zum Verwalten`,
      backendLabel: version => `Backend v${version}`,
      commit: sha => `Commit ${sha}`,
      branch: branch => `Branch ${branch}`,
      closeCommandCenter: 'Befehlszentrale schließen',
      openCommandCenter: 'Befehlszentrale öffnen',
      showTerminal: 'Terminal anzeigen',
      hideTerminal: 'Terminal ausblenden',
      gateway: 'Netzübergang',
      gatewayReady: 'bereit',
      gatewayNeedsSetup: 'Einrichtung erforderlich',
      gatewayChecking: 'prüfe',
      gatewayConnecting: 'verbinde',
      gatewayOffline: 'nicht verbunden',
      gatewayRestarting: 'starte neu…',
      gatewayTitle: 'OpenAmer-Inferenz-Gateway-Status',
      agents: 'Agenten',
      closeAgents: 'Agenten schließen',
      openAgents: 'Agenten öffnen',
      subagents: count => `${count} ${count === 1 ? 'subagent' : 'subagenten'}`,
      failed: count => `${count} fehlgeschlagen`,
      running: count => `${count} läuft`,
      cron: 'Cron',
      openCron: 'Cron-Aufgaben öffnen',
      webhooks: 'Webhooks',
      openWebhooks: 'Webhooks öffnen',
      starmap: 'Speichergrafik',
      openStarmap: 'Speichergrafik öffnen',
      turnRunning: 'Läuft',
      currentTurnElapsed: 'Aktuelle Durchlaufzeit',
      contextUsage: 'Kontextnutzung',
      contextUsagePanel: {
        categories: {
          conversation: 'Konversation',
          mcp: 'MCP',
          memory: 'Speicher',
          rules: 'Regeln',
          skills: 'Fähigkeiten',
          subagent_definitions: 'Subagent-Definitionen',
          system_prompt: 'System-Prompt',
          tool_definitions: 'Tool-Definitionen'
        },
        empty: 'Noch keine Kontextdaten',
        loading: 'Lade Aufschlüsselung…',
        percentFull: percent => `${percent}% Voll`,
        title: 'Kontextnutzung',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Kontextnutzungs-Aufschlüsselung öffnen',
      session: 'Sitzung',
      runtimeSessionElapsed: 'Laufzeit der Sitzung',
      yoloOn:
        'YOLO an — gefährliche Befehle werden automatisch genehmigt. Klicken zum Ausschalten. Umschalt+Klick schaltet global um.',
      yoloOff:
        'YOLO aus — klicken, um gefährliche Befehle automatisch zu genehmigen. Umschalt+Klick schaltet global um.',
      modelNone: 'keines',
      noModel: 'kein Modell',
      switchModel: 'Modell wechseln',
      openModelPicker: 'Modellauswahl öffnen',
      modelPinned: 'von dir angeheftet; neue Chats verwenden dies anstelle der Standardeinstellung',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Rechte Seitenleiste',
    panelsAria: 'Rechte Seitenleistenbereiche',
    files: 'Dateisystem',
    terminal: 'Terminal',
    noFolderSelected: 'Kein Ordner ausgewählt',
    changeCwdTitle: 'Arbeitsverzeichnis ändern',
    remotePickerTitle: 'Remote-Ordner wählen',
    remotePickerDescription: 'Durchsuche Ordner auf dem verbundenen Backend.',
    remotePickerSelect: 'Ordner auswählen',
    folderTip: cwd => `${cwd} — klicken, um Ordner zu ändern`,
    openFolder: 'Ordner öffnen',
    refreshTree: 'Baum aktualisieren',
    collapseAll: 'Alle Ordner einklappen',
    previewUnavailable: 'Vorschau nicht verfügbar',
    couldNotPreview: path => `Vorschau von ${path} nicht möglich`,
    noProjectTitle: 'Kein Projekt',
    noProjectBody: 'Öffne ein Projekt, um seine Dateien zu durchsuchen und Änderungen zu überprüfen.',
    noProjectOpen: 'Kein Projekt geöffnet',
    noDiffs: 'Keine Unterschiede',
    unreadableTitle: 'Nicht lesbar',
    unreadableBody: error => `Dieser Ordner konnte nicht gelesen werden (${error}).`,
    emptyTitle: 'Leer',
    emptyBody: 'Dieser Ordner ist leer.',
    treeErrorTitle: 'Baumfehler',
    treeErrorBody: 'Der Dateibaum hatte einen Fehler beim Rendern dieses Ordners.',
    tryAgain: 'Erneut versuchen',
    loadingTree: 'Lade Dateibaum',
    loadingFiles: 'Lade Dateien',
    terminalHide: 'Terminal ausblenden',
    terminalsAria: 'Terminalfenster',
    terminalNew: 'Neues Terminal',
    terminalCloseOthers: 'Andere schließen',
    terminalCloseAll: 'Alle schließen',
    addToChat: 'Zum Chat hinzufügen'
  },
  preview: {
    tab: 'Vorschau',
    closeTab: label => `${label} schließen`,
    closeOthers: 'Andere schließen',
    closeToRight: 'Rechts schließen',
    closeAll: 'Alle schließen',
    closePane: 'Vorschaubereich schließen',
    loading: 'Lade Vorschau',
    unavailable: 'Vorschau nicht verfügbar',
    opening: 'Öffne...',
    hide: 'Ausblenden',
    openPreview: 'Vorschau öffnen',
    openInBrowser: 'Im Browser öffnen',
    linkHint: '⌘/Strg-Klick für Vorschaubereich',
    sourceLineTitle: 'Klicken zum Auswählen · Umschalt-Klick zum Erweitern · Ziehen zum Composer',
    source: 'QUELLCODE',
    renderedPreview: 'VORSCHAU',
    diff: 'UNTERSCHIED',
    unknownSize: 'unbekannte Größe',
    binaryTitle: 'Dies sieht wie eine Binärdatei aus',
    binaryBody: label => `Die Vorschau von ${label} könnte unlesbaren Text anzeigen.`,
    largeTitle: 'Diese Datei ist groß',
    largeBody: (label, size) => `${label} ist ${size}. OpenAmer zeigt nur die ersten 512 KB an.`,
    previewAnyway: 'Trotzdem Vorschau anzeigen',
    truncated: 'Zeige erste 512 KB.',
    noInlineTitle: 'Keine Inline-Vorschau',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kann weiterhin als Kontext angehängt werden.`,
    edit: 'Bearbeiten',
    editing: 'Bearbeite',
    unsavedChanges: 'Nicht gespeicherte Änderungen',
    saveFailed: message => `Speichern fehlgeschlagen: ${message}`,
    diskChangedTitle: 'Datei auf Datenträger geändert',
    diskChangedBody:
      'Diese Datei hat sich seit dem Öffnen geändert. Mit deiner Version überschreiben oder Änderungen verwerfen und neu laden?',
    overwrite: 'Überschreiben',
    discardReload: 'Verwerfen & neu laden',
    console: {
      deselect: 'Auswahl aufheben',
      select: 'Auswählen',
      copyFailed: 'Konsolenausgabe konnte nicht kopiert werden',
      copyEntry: 'Diesen Eintrag kopieren',
      sendEntry: 'Diesen Eintrag an Chat senden',
      messages: count => `${count} Konsolenmeldungen`,
      resize: 'Vorschaukonsolengröße ändern',
      title: 'Vorschaukonsole',
      selected: count => `${count} ausgewählt`,
      sendToChat: 'An Chat senden',
      copySelected: 'Auswahl in Zwischenablage kopieren',
      copyAll: 'Alles in Zwischenablage kopieren',
      copy: 'Kopieren',
      clear: 'Löschen',
      empty: 'Noch keine Konsolenmeldungen.',
      promptHeader: 'Vorschaukonsole:',
      sentTitle: 'An Chat gesendet',
      sentMessage: count => `${count} Logeintrag ${count === 1 ? 'y' : 'ies'} zum Eingabebereich hinzugefügt`
    },
    web: {
      appFailedToBoot: 'Vorschau-App konnte nicht gestartet werden',
      serverNotFound: 'Server nicht gefunden',
      failedToLoad: 'Vorschau konnte nicht geladen werden',
      tryAgain: 'Erneut versuchen',
      restarting: 'OpenAmer startet neu...',
      askRestart: 'OpenAmer bitten, den Server neu zu starten',
      lookingRestart: taskId => `OpenAmer sucht nach einem neu zu startenden Vorschau-Server (${taskId})`,
      restartingTitle: 'Starte Vorschau-Server neu',
      restartingMessage: 'OpenAmer arbeitet im Hintergrund. Beobachte die Vorschaukonsole für Fortschritte.',
      startRestartFailed: message => `Server-Neustart konnte nicht gestartet werden: ${message}`,
      restartFailed: 'Server-Neustart fehlgeschlagen',
      hideConsole: 'Vorschaukonsole ausblenden',
      showConsole: 'Vorschaukonsole anzeigen',
      hideDevTools: 'Vorschau-Entwicklertools ausblenden',
      openDevTools: 'Vorschau-Entwicklertools öffnen',
      finishedRestarting: message =>
        `OpenAmer hat den Neustart des Vorschau-Servers abgeschlossen${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server-Neustart fehlgeschlagen: ${message}`,
      unknownError: 'unbekannter Fehler',
      restartedTitle: 'Vorschau-Server neu gestartet',
      reloadingNow: 'Lade die Vorschau jetzt neu.',
      restartFailedTitle: 'Vorschau-Neustart fehlgeschlagen',
      restartFailedMessage: 'OpenAmer konnte den Server nicht neu starten.',
      stillWorking:
        'OpenAmer arbeitet noch, aber es ist noch kein Neustartergebnis eingetroffen. Der Server-Befehl könnte im Vordergrund ausgeführt werden.',
      workspaceReloading: 'Arbeitsbereich geändert, lade Vorschau neu',
      fileChanged: url => `Datei geändert, lade Vorschau neu: ${url}`,
      filesChanged: (count, url) => `${count} Dateiänderungen, lade Vorschau neu: ${url}`,
      watchFailed: message => `Vorschau-Datei konnte nicht überwacht werden: ${message}`,
      moduleMimeDescription:
        'Modul-Skripte werden mit dem falschen MIME-Typ ausgeliefert. Dies bedeutet normalerweise, dass ein statischer Dateiserver eine Vite/React-App anstelle des Projekt-Entwicklungsservers ausliefert.',
      loadFailedConsole: (code, message) => `Laden fehlgeschlagen${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Die Vorschauseite konnte nicht erreicht werden.',
      openTarget: url => `${url} öffnen`,
      fallbackTitle: 'Vorschau'
    }
  },
  zones: {
    showHeader: 'Kopfzeile anzeigen',
    hideHeader: 'Kopfzeile ausblenden',
    minimize: 'Minimieren',
    restore: 'Wiederherstellen',
    closeRunningTitle: 'Laufenden Tab schließen?',
    closeRunningBody:
      'Dieser Chat arbeitet noch (oder wartet auf deine Eingabe). Das Schließen des Tabs blendet ihn aus — die Sitzung behält ihren Fortschritt und kann aus der Seitenleiste wieder geöffnet werden.',
    closeRunningConfirm: 'Tab schließen',
    closeOthers: 'Andere schließen',
    closeToRight: 'Rechts schließen',
    closeAll: 'Alle schließen',
    newSessionTab: 'Neuer Sitzungs-Tab',
    split: dir => `Nach ${dir} teilen`,
    move: dir => `Nach ${dir} verschieben`,
    dirUp: 'oben',
    dirDown: 'unten',
    dirLeft: 'Links',
    dirRight: 'rechts',
    pluginDisabled: pluginId => `Plugin „${pluginId}” deaktiviert`,
    pluginDisabledBody: 'Reaktiviere es in Einstellungen → Plugins, um den Bereich zurückzubringen.',
    missingPane: paneId => `fehlender Bereich: ${paneId}`,
    editTitle: 'Anordnungen',
    editHint: 'Wähle ein Layout oder ziehe Bereiche zwischen Zonen. Rechtsklick auf eine Zone zum Teilen.',
    reset: 'Zurücksetzen',
    templates: 'Vorlagen',
    custom: 'Benutzerdefiniert',
    newGridLayout: 'Neues Rasterlayout',
    saveCurrentAs: 'Aktuelle Anordnung als Vorlage speichern',
    nameLayoutPlaceholder: 'Name dieses Layouts…',
    deletePreset: name => `${name} löschen`,
    zoneEditorTitle: 'Zonen-Editor',
    editorHintPre: 'klicken zum Teilen · ',
    editorHintPost:
      ' kippt die Linie · Zonen übereinander ziehen zum Zusammenführen · gemeinsame Kanten ziehen zum Größe ändern',
    templateColumns: 'Spalten',
    templateRows: 'Zeilen',
    templateGrid: 'Raster',
    templatePriority: 'Priorität',
    zoneTag: index => `Zone ${index}`,
    mergeZones: count => `${count} Zonen zusammenführen`,
    customZoneName: count => `Benutzerdefiniert ${count}-Zonen`,
    layoutNamePlaceholder: fallback => `Layout-Name (${fallback})`,
    saveApply: 'Speichern & übernehmen',
    notExpressible: 'Diese Anordnung ist verzahnt (Windrad) — noch nicht als verschachtelte Teilungen darstellbar',
    zoneCount: count => `${count} Zonen`
  },
  assistant: {
    thread: {
      loadingSession: 'Lade Sitzung',
      showEarlier: 'Frühere Nachrichten anzeigen',
      loadingResponse: 'OpenAmer lädt eine Antwort',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Wird fortgesetzt, wenn die Hintergrundaufgabe abgeschlossen ist'
          : `Wird fortgesetzt, wenn ${count} Hintergrundaufgaben abgeschlossen sind`,
      thinking: 'Denkt nach',
      today: time => `Heute, ${time}`,
      yesterday: time => `Gestern, ${time}`,
      copy: 'Kopieren',
      refresh: 'Aktualisieren',
      moreActions: 'Weitere Aktionen',
      branchNewChat: 'In neuem Chat abzweigen',
      dismissError: 'Fehler schließen',
      readAloudFailed: 'Vorlesen fehlgeschlagen',
      preparingAudio: 'Bereite Audio vor...',
      stopReading: 'Vorlesen beenden',
      readAloud: 'Vorlesen',
      editMessage: 'Nachricht bearbeiten',
      expandMessage: 'Nachricht erweitern',
      scrollToBottom: 'Nach unten scrollen',
      stop: 'Stopp',
      restorePrevious: 'Vorherigen Prüfpunkt wiederherstellen',
      restoreCheckpoint: 'Prüfpunkt wiederherstellen',
      restoreFromHere: 'Prüfpunkt wiederherstellen — ab diesem Prompt erneut ausführen',
      restoreTitle: 'Zu diesem Prüfpunkt wiederherstellen?',
      restoreBody:
        'Alles nach diesem Prompt wird aus der Konversation entfernt, und der Prompt wird von hier aus erneut ausgeführt.',
      restoreConfirm: 'Wiederherstellen & erneut ausführen',
      restoreNext: 'Nächsten Prüfpunkt wiederherstellen',
      goForward: 'Vorwärts',
      sendEdited: 'Bearbeitete Nachricht senden',
      attachingFile: 'Hänge an…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-Gateway ist nicht verbunden',
      sendFailed: 'Genehmigungsantwort konnte nicht gesendet werden',
      run: 'Ausführen',
      command: 'Befehl',
      moreOptions: 'Weitere Genehmigungsoptionen',
      allowSession: 'Diese Sitzung erlauben',
      alwaysAllowMenu: 'Immer erlauben…',
      jumpToApproval: 'Genehmigung erforderlich',
      reject: 'Ablehnen',
      alwaysTitle: 'Diesen Befehl immer erlauben?',
      alwaysDescription: pattern =>
        `Dies fügt das Muster „${pattern}” zu deiner permanenten Whitelist hinzu (~/.openamer/config.yaml). OpenAmer wird für solche Befehle nicht mehr nachfragen — weder in dieser noch in zukünftigen Sitzungen.`,
      alwaysAllow: 'Immer erlauben'
    },
    clarify: {
      notReady: 'Klärungsanfrage ist noch nicht bereit',
      gatewayDisconnected: 'OpenAmer-Gateway ist nicht verbunden',
      sendFailed: 'Klärungsantwort konnte nicht gesendet werden',
      loadingQuestion: 'Lade Frage…',
      other: 'Anderes (gib deine Antwort ein)',
      placeholder: 'Gib deine Antwort ein…',
      skip: 'Überspringen',
      skipped: 'Übersprungen',
      continueLabel: 'Weiter',
      lateAnswer: (question, choice) => `Betreff: „${question}” — meine Antwort: ${choice}`,
      lateAnswerTip: 'Diese Antwort als Folgeantwort verfassen',
      lateAnswerHint: 'Dieser Prompt wartet nicht mehr. Wähle eine Option, um sie als Folgeantwort zu verfassen.'
    },
    tool: {
      code: 'Code',
      copyCode: 'Code kopieren',
      renderingImage: 'Bild wird gerendert',
      copyOutput: 'Ausgabe kopieren',
      copyCommand: 'Befehl kopieren',
      copyContent: 'Inhalt kopieren',
      copyUrl: 'URL kopieren',
      copyResults: 'Ergebnisse kopieren',
      copyQuery: 'Abfrage kopieren',
      copyFile: 'Datei kopieren',
      copyPath: 'Pfad kopieren',
      outputAlt: 'Tool-Ausgabe',
      rawResponse: 'Rohantwort',
      copyActivity: 'Aktivität kopieren',
      recoveredOne: 'Nach 1 fehlgeschlagenem Schritt wiederhergestellt',
      recoveredMany: count => `Nach ${count} fehlgeschlagenen Schritten wiederhergestellt`,
      failedOne: '1 Schritt fehlgeschlagen',
      failedMany: count => `${count} Schritte fehlgeschlagen`,
      statusRunning: 'Läuft',
      statusError: 'Fehler',
      statusRecovered: 'Wiederhergestellt',
      statusDone: 'Fertig',
      actions: {
        read: 'Lesen',
        reading: 'Liest',
        opened: 'Geöffnet',
        opening: 'Öffne',
        failedToOpen: 'Öffnen fehlgeschlagen',
        searched: 'Durchsucht',
        searching: 'Durchsuche',
        ran: 'Ausgeführt',
        running: 'Läuft',
        ranCode: 'Code ausgeführt',
        runningCode: 'Skript läuft'
      },
      prefixes: {
        browser: 'Webbrowser',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Führe ${prefix.toLowerCase()} ${action.toLowerCase()} aus`,
        runningTool: action => `Führe ${action.toLowerCase()} aus`
      },
      titles: {
        browser_click: {
          done: 'Seitenelement angeklickt',
          pending: 'Klicke Seitenelement an',
          pendingAction: 'Klicke an'
        },
        browser_fill: {
          done: 'Formularfeld ausgefüllt',
          pending: 'Fülle Formularfeld aus',
          pendingAction: 'Fülle aus'
        },
        browser_navigate: {
          done: 'Seite geöffnet',
          pending: 'Öffne Seite',
          pendingAction: 'Öffne'
        },
        browser_snapshot: {
          done: 'Seitenmomentaufnahme erstellt',
          pending: 'Erstelle Seitenmomentaufnahme',
          pendingAction: 'Erstelle'
        },
        browser_take_screenshot: {
          done: 'Bildschirmfoto erstellt',
          pending: 'Erstelle Bildschirmfoto',
          pendingAction: 'Erstelle'
        },
        browser_type: {
          done: 'Auf Seite getippt',
          pending: 'Tippe auf Seite',
          pendingAction: 'Tippe'
        },
        clarify: {
          done: 'Frage gestellt',
          pending: 'Stelle Frage',
          pendingAction: 'Frage'
        },
        cronjob: {
          done: 'Cron-Aufgabe',
          pending: 'Plane Cron-Aufgabe',
          pendingAction: 'Plane'
        },
        edit_file: {
          done: 'Datei bearbeitet',
          pending: 'Bearbeite Datei',
          pendingAction: 'Bearbeite'
        },
        execute_code: {
          done: 'Code ausgeführt',
          pending: 'Führe Skript aus',
          pendingAction: 'Skript läuft'
        },
        image_generate: {
          done: 'Bild generiert',
          pending: 'Generiere Bild',
          pendingAction: 'Generiere'
        },
        list_files: {
          done: 'Dateien aufgelistet',
          pending: 'Liste Dateien auf',
          pendingAction: 'Liste auf'
        },
        patch: {
          done: 'Datei gepatcht',
          pending: 'Patche Datei',
          pendingAction: 'Patche'
        },
        read_file: {
          done: 'Datei gelesen',
          pending: 'Lese Datei',
          pendingAction: 'Lese'
        },
        search_files: {
          done: 'Dateien durchsucht',
          pending: 'Durchsuche Dateien',
          pendingAction: 'Durchsuche'
        },
        session_search_recall: {
          done: 'Sitzungsverlauf durchsucht',
          pending: 'Durchsuche Sitzungsverlauf',
          pendingAction: 'Durchsuche'
        },
        terminal: {
          done: 'Befehl ausgeführt',
          pending: 'Führe Befehl aus',
          pendingAction: 'Führe aus'
        },
        todo: {
          done: 'Aufgaben aktualisiert',
          pending: 'Aktualisiere Aufgaben',
          pendingAction: 'Aktualisiere'
        },
        vision_analyze: {
          done: 'Bild analysiert',
          pending: 'Analysiere Bild',
          pendingAction: 'Analysiere'
        },
        web_extract: {
          done: 'Webseite gelesen',
          pending: 'Lese Webseite',
          pendingAction: 'Lese'
        },
        web_search: {
          done: 'Web durchsucht',
          pending: 'Durchsuche Web',
          pendingAction: 'Durchsuche'
        },
        write_file: {
          done: 'Datei bearbeitet',
          pending: 'Bearbeite Datei',
          pendingAction: 'Bearbeite'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-Gateway ist nicht verbunden',
    sudoSendFailed: 'Sudo-Passwort konnte nicht gesendet werden',
    secretSendFailed: 'Geheimnis konnte nicht gesendet werden',
    sudoTitle: 'Administrator-Passwort',
    sudoDesc:
      'OpenAmer benötigt dein Sudo-Passwort, um einen privilegierten Befehl auszuführen. Es wird nur an deinen lokalen Agenten gesendet.',
    sudoPlaceholder: 'Sudo-Passwort',
    secretTitle: 'Geheimnis erforderlich',
    secretDesc: 'OpenAmer benötigt eine Anmeldeinformation, um fortzufahren.',
    secretPlaceholder: 'Geheimniswert'
  },
  desktop: {
    audioReadFailed: 'Aufgezeichnetes Audio konnte nicht gelesen werden',
    sessionUnavailable: 'Sitzung nicht verfügbar',
    createSessionFailed: 'Neue Sitzung konnte nicht erstellt werden',
    promptFailed: 'Prompt fehlgeschlagen',
    providerCredentialRequired: 'Füge eine Anbieter-Anmeldeinformation hinzu, bevor du deine erste Nachricht sendest.',
    emptySlashCommand: 'leerer Slash-Befehl',
    desktopCommands: 'Desktop-Befehle',
    skillCommandsAvailable: count => `${count} Fähigkeitsbefehle verfügbar.`,
    warningLine: message => `Warnung: ${message}`,
    yoloArmed: 'YOLO für diesen Chat aktiviert',
    yoloOff: 'YOLO aus',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} für diese Sitzung`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO konnte nicht umgeschaltet werden',
    profileStatus: current =>
      `Profil: ${current}. Verwende /profile <name> oder die „Neue Sitzung"-Auswahl, um einen Chat in einem anderen Profil zu starten.`,
    unknownProfile: 'Unbekanntes Profil',
    noProfileNamed: (target, available) => `Kein Profil namens „${target}". Verfügbar: ${available}`,
    newChatsProfile: name => `Neue Chats verwenden das Profil ${name}.`,
    setProfileFailed: 'Profil konnte nicht gesetzt werden',
    sttDisabled: 'Sprache-zu-Text ist in den Einstellungen deaktiviert.',
    stopFailed: 'Anhalten fehlgeschlagen',
    regenerateFailed: 'Neu generieren fehlgeschlagen',
    editFailed: 'Bearbeiten fehlgeschlagen',
    resumeFailed: 'Fortsetzen fehlgeschlagen',
    resumeStrandedTitle: 'Sitzung konnte nicht geladen werden',
    resumeStrandedBody:
      'Die Verbindung zu dieser Sitzung ist fehlgeschlagen und automatische Wiederholungen brachten keinen Erfolg. Überprüfe, ob das Gateway läuft, und versuche es erneut.',
    resumeRetry: 'Wiederholen',
    nothingToBranch: 'Nichts zum Abzweigen',
    branchNeedsChat: 'Starte oder setze einen Chat fort, bevor du abzweigst.',
    sessionBusy: 'Sitzung beschäftigt',
    branchStopCurrent: 'Stoppe den aktuellen Durchlauf, bevor du diesen Chat abzweigst.',
    branchNoText: 'Diese Nachricht hat keinen Text, von dem abgezweigt werden kann.',
    branchTitle: n => `Entwurf: Abzweigung #${n}`,
    branchFailed: 'Abzweigen fehlgeschlagen',
    deleteFailed: 'Löschen fehlgeschlagen',
    archived: 'Archiviert',
    archiveFailed: 'Archivieren fehlgeschlagen',
    cwdChangeFailed: 'Wechsel des Arbeitsverzeichnisses fehlgeschlagen',
    cwdStagedTitle: 'Arbeitsverzeichnis bereitgestellt',
    cwdStagedMessage: 'Starte das Desktop-Backend neu, um CWD-Änderungen auf diese aktive Sitzung anzuwenden.',
    modelSwitchFailed: 'Modellwechsel fehlgeschlagen',
    sessionExported: 'Sitzung exportiert',
    sessionExportFailed: 'Sitzung konnte nicht exportiert werden',
    imageSaved: 'Bild gespeichert',
    downloadStarted: 'Download gestartet',
    restartToUseSaveImage: 'Starte OpenAmer Desktop neu, um „Bild speichern" zu verwenden.',
    restartToSaveImages: 'Starte OpenAmer Desktop neu, um Bilder zu speichern',
    imageDownloadFailed: 'Bild-Download fehlgeschlagen',
    openImage: 'Bild öffnen',
    downloadImage: 'Bild herunterladen',
    savingImage: 'Speichere Bild',
    imagePreviewFailed: 'Bildvorschau fehlgeschlagen',
    imageAttach: 'Bild anhängen',
    imageWriteFailed: 'Fehler beim Schreiben des Bildes auf die Festplatte.',
    imageAttachFailed: 'Bild anhängen fehlgeschlagen',
    attachImages: 'Bilder anhängen',
    clipboard: 'Zwischenablage',
    noClipboardImage: 'Kein Bild in der Zwischenablage gefunden',
    clipboardPasteFailed: 'Einfügen aus Zwischenablage fehlgeschlagen',
    dropFiles: 'Dateien ablegen',
    handoff: {
      pickPlatform: 'Wähle ein Ziel',
      success: platform => `An ${platform} übergeben. Jederzeit hier fortsetzbar.`,
      systemNote: platform => `↻ An ${platform} übergeben — jederzeit hier fortsetzbar.`,
      failed: error => `Übergabe fehlgeschlagen: ${error}`,
      timedOut: 'Zeitüberschreitung bei Warten auf das Gateway. Läuft `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Etwas ist schiefgelaufen',
    boundaryTitle: 'Ein Fehler in der Benutzeroberfläche ist aufgetreten',
    boundaryDesc: 'Die Ansicht hat einen unerwarteten Fehler verursacht. Deine Chats und Einstellungen sind sicher.',
    reloadWindow: 'Fenster neu laden',
    openLogs: 'Logs öffnen'
  },
  ui: {
    search: {
      clear: 'Suche zurücksetzen'
    },
    pagination: {
      label: 'Seitennummerierung',
      previous: 'Zurück',
      previousAria: 'Zur vorherigen Seite',
      next: 'Weiter',
      nextAria: 'Zur nächsten Seite'
    },
    sidebar: {
      title: 'Seitenleiste',
      description: 'Zeigt die mobile Seitenleiste an.',
      toggle: 'Seitenleiste umschalten'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ist bereit.',
          'Was bauen wir heute?',
          'Überall starten.',
          'Dein Workspace, nur einen Prompt entfernt.',
          'Bereit, wenn du es bist.'
        ],
        bodies: [
          'Stelle eine Frage, füge einen Fehler ein oder weise mich auf ein Repo hin. Ich kann Code lesen, Tools ausführen und dir beim Release helfen.',
          'Beschreibe die Aufgabe in deinen eigenen Worten. Ich wähle die richtigen Tools aus, erkläre meinen Plan und hake vor riskanten Schritten nach.',
          'Gib einen Dateipfad, einen Traceback oder eine grobe Idee an. Ich werde untersuchen, nächste Schritte vorschlagen und alles rückgängig machbar halten.',
          'Repo durchsuchen, Dateien bearbeiten, Tests ausführen, PRs öffnen. Nenne mir das Ziel und ich kümmere mich um die mechanischen Teile.',
          'Gib eine Aufgabe, eine Frage oder einen Snippet ein. Ich merke mir die Sitzung, zitiere meine Quellen und halte inne, wenn ich unsicher bin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ woran hacken wir?',
          '*streckt sich* bereit zu coden, nya',
          'mrrp! neue Sitzung geöffnet',
          'Schwanz hoch, Krallen eingezogen',
          'nyaaa~ OpenAmer meldet sich'
        ],
        bodies: [
          'füge eine Datei ein, tatze nach einem Bug oder wirf mir ein Repo hin. ich stürze mich auf fehlerhafte Tests und hinterlasse saubere Diffs, nyan~',
          'beschreibe die Aufgabe. ich werde patchen, testen und über deinen PR schnurren. vorsicht - ich knapse bei ungenutzten Imports!',
          'gib mir ein Ziel und ich jage es durch die Codebasis. lesen, editieren, ausführen - alles mit zuckendem Schwanz.',
          'füge einen Fehler oder einen Plan ein. ich debugge wie ich jage: leise, gründlich, mit gelegentlichen Zoomies.',
          'sag das Wort und ich lese deine Dateien, führe deine Tests aus und rolle mich mit einem ordentlichen Commit in deinem Branch zusammen.'
        ]
      },
      concise: {
        headlines: ['Bereit.', 'Warte auf Eingabe', 'Los.', 'Bereitgehalten', 'Du bist dran'],
        bodies: [
          'Beschreibe die Aufgabe. Ich erledige sie.',
          'Code, Fehler oder Ziel einfügen. Kurze Antworten, schnelle Edits.',
          'Frag einfach. Ich lese Dateien, führe Tests aus, liefere Patches. Ohne Fülltext.',
          'Eine Zeile genügt. Ich führe nur aus, wenn es wichtig ist.',
          'Befehl, Frage oder Dateipfad. Ich erledige den Rest.'
        ]
      },
      creative: {
        headlines: [
          'Ein leeres Repo, ein wartender Cursor',
          'Frische Leinwand, warmer Compiler',
          'Lass uns etwas erschaffen',
          'Neue Datei, neue Möglichkeiten',
          'Die Muse ist eingepatcht'
        ],
        bodies: [
          'Was sollen wir bauen? Füge eine Idee, eine halb kaputte Funktion oder einen Traum ein. Ich skizziere die Form.',
          'Gib mir einen Funken - ein Feature, ein Refactoring, einen wilden Prototyp - und ich verwandle ihn in ausführbaren Code.',
          'Beschreibe das Ding, das es noch nicht gibt. Ich ziehe Tests, Dateien und APIs in einen funktionierenden Entwurf.',
          'Bring eine Absicht, keine Spezifikation. Wir können schnell prototypen, später verfeinern und die Welt in den Randnotizen umschreiben.',
          'Sag mir, was du verfolgst. Ich remixe Beispiele, passe Snippets an und hinterlasse einen ordentlichen Commit.'
        ]
      },
      helpful: {
        headlines: [
          'Bereit, wenn du es bist',
          'Wie kann ich heute helfen?',
          'Lass uns anfangen',
          'Sag mir, was du brauchst',
          'Hi, hier ist OpenAmer'
        ],
        bodies: [
          'Bitte mich, ein Repo zu öffnen, Tests auszuführen, einen Bug zu beheben oder einen PR zu entwerfen. Ich gehe die Schritte mit dir durch.',
          'Weise mich auf eine Datei hin, füge einen Fehler ein oder beschreibe, was du baust. Ich übernehme ab hier.',
          'Versuche: prüfe meinen Diff, führe die Testsuite aus oder erkläre diese Funktion. Frag alles über deinen Code.',
          'Ich kann Dateien bearbeiten, Befehle ausführen, im Web suchen und dich durch knifflige Bugs führen. Beschreibe einfach die Aufgabe.',
          'Teile einen Repo-Pfad oder eine Frage zum Start. Ich halte Antworten klar und verlinke auf die Dateien, die ich bearbeite.'
        ]
      },
      hype: {
        headlines: [
          "LOS GEHT'S! BEREIT ZUM SHIPPEN!",
          'OPENAMER ONLINE. LOS GEHT ES.',
          "Neue Sitzung, unendliche W's",
          'ABSOLUT FOKUSSIERT',
          'Bereit. So bereit. Zu bereit.'
        ],
        bodies: [
          'Füge diesen Bug, dieses Repo, diese wilde Feature-Idee ein - ICH BIN IM TUNNEL. Saubere Diffs. Grüne Tests. JETZT SOFORT.',
          'Gib mir deine Aufgabe und schau mir beim Kochen zu. Dateien gelesen, Tests ausgeführt, PRs geöffnet - wir verlieren heute NICHT, Freund.',
          'Bring mir den fiesesten Bug, den du hast. Ich werde lesen, patchen, testen und committen, als hinge mein Leben davon ab. LOS.',
          'Beschreibe die Aufgabe. Ich rase durch die Dateien, zerquetsche fehlerhafte Tests und hinterlasse einen Commit, der KNALLT. Go go go.',
          'Kleiner Tippfehler oder riesiges Refactoring - egal. Ich liefere heute sauberen Code. Nenne die Aufgabe und lass uns ARBEITEN.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! Bereit zu helfen! (^_^)',
          'openamer-chan ist hier! <3',
          'Lass uns zusammen programmieren!! :3',
          'Warte auf deinen Wunsch~',
          'Bereit und glücklich! (>.<)'
        ],
        bodies: [
          'Füge einen Fehler oder einen Dateipfad ein und ich behebe ihn super sanft. Tests, Diff, PRs – alles mit extra Sorgfalt! *Glitzer*',
          'Sag mir, was du machst! Ich liebe Refactorings, kleine Helfer und große, furchterregende Repos gleichermaßen (>w<)',
          'Lass einen Fehler, ein Ziel oder einen ganzen Ordner fallen. Ich räume es mit viel Liebe und einer sauberen Commit-Nachricht auf!',
          'Ein Task nach dem anderen, ordentlich erledigt! Ich kann Tests ausführen, Dateien patchen und dein Repo wieder gemütlich machen <3',
          'Sag Hallo oder füge einen Stacktrace ein! Kein Task zu klein, kein Repo zu verheddert. Wir lösen es gemeinsam!'
        ]
      },
      noir: {
        headlines: [
          'Ein weiteres Repo, ein weiterer regnerischer Tag',
          'Der Cursor blinkt. Wir auch.',
          'OpenAmer. Code-Detektiv.',
          'Stille Nacht, offenes Prompt',
          'Kein Fall zu klein'
        ],
        bodies: [
          'Sag mir, was kaputt ist. Ich lese die Dateien, suche Spuren und hinterlasse bis morgen einen Diff auf dem Schreibtisch.',
          'Du hast einen Bug. Ich habe Geduld und ein Terminal. Nenne den Fall und ich arbeite daran, bis er spricht.',
          'Füge den Stacktrace, die verdächtige Datei, das Alibi ein. Ich lese zwischen den Zeilen und komme mit der Wahrheit zurück.',
          'Jeder Bug hinterlässt einen Spuren. Gib mir das Repo und einen Hinweis – ich folge ihm, patche ihn und schließe die Datei.',
          'Ein Tippfehler, ein Segfault, eine ganze verfaulte Architektur – gib mir die Schlüssel. Ich bringe saubere Tests zurück.'
        ]
      },
      philosopher: {
        headlines: [
          'Zu programmieren heißt zu fragen. Frag.',
          'Ein blinkender Cursor, ein offener Geist',
          'Beginne mit einer einzigen Frage',
          'Betrachte den Code, dann sprich',
          'Das ungeprüfte Repo lohnt sich nicht zu laufen'
        ],
        bodies: [
          'Welches Problem liegt vor dir? Beschreibe es, und wir werden seine Form, Ursache und Lösung untersuchen.',
          'Jeder Bug ist eine Frage im Verkleid. Teile deinen; ich lese, überlege und bringe eine Antwort – und einen Patch.',
          'Was möchtest du bauen oder verstehen? Ich denke von Grund auf, bearbeite und verifiziere mit Tests.',
          'Beschreibe das Ziel, das du suchst. Ich verfolge es durch Dateien, Tests und Dokumente und berichte, was ich auf dem Weg finde.',
          'Teile einen Pfad, ein Rätsel oder ein Prinzip. Ich verfolge die Logik, schlage eine Änderung vor und begründe jede Bearbeitung.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Bereit, das Repo zu segeln',
          'OpenAmer an der Spitze, arrr',
          'Was ist die Aufgabe, Kapitän?',
          'Anker los, Tastatur bereit',
          'Yo ho! Auf Befehle wartend'
        ],
        bodies: [
          'Nenne dein Ziel – einen Bug, ein Feature, einen verfluchten Test – und ich verfolge es, Kamerad. Diff für Plünderung.',
          'Weise mich auf die Diagramme (den Code) und ich patche das Deck, feuere die Kanonen (Tests), hänge einen sauberen PR.',
          'Füge einen Fehler oder einen Plan ein, du Schurke. Ich navigiere den Stacktrace und bringe Schätze zurück: grüne Tests.',
          'Sag mir, wo X den Ort markiert. Ich lese, bearbeite und committe mit der Disziplin einer ordentlichen Crew, arrr.',
          'Schick mir einen Bug, einen Repo-Pfad oder eine wilde Idee. Ich plündere die Docs und komme mit funktionierendem Code zurück.'
        ]
      },
      shakespeare: {
        headlines: [
          'Bittet, welche Aufgabe bringst du?',
          'Hör! OpenAmer steht bereit',
          'Welche Neuigkeiten aus deinem Repository?',
          'Die Bühne ist bereitet, der Cursor blinkt',
          'Sprich, und ich werde handeln'
        ],
        bodies: [
          'Sprich deinen Bug, deine Datei, deinen müden Test, und ich werde ihn mit einer gelehrten Hand und ehrlichem Diff reparieren.',
          'Nenne den Code, der dich quält. Ich lese, überarbeite und liefere einen Patch, der fair und sauber ist.',
          'Präsentiere deinen Stacktrace oder deinen Traum. Ich durchsuche Dateien, führe Tests aus und berichte in schlichtem Vers.',
          'Beschreibe dein Ziel, guter Herr oder Dame. Deine Branches werden geschnitten, deine Bugs aus dem Reich geworfen.',
          'Eine Zeile Absicht reicht. Ich lese, ich bearbeite, ich committe – und lasse deine Geschichte unbeschädigt.'
        ]
      },
      surfer: {
        headlines: [
          'Yo Kumpel, was ist die Aufgabe?',
          'Wellen sehen sauber aus, bereit zu programmieren',
          'Zehn im Prompt hängen',
          'Aufgeregt zu helfen, Bruder',
          'Die Gezeiten steigen, der Cursor blinkt'
        ],
        bodies: [
          'Lass einen Ordner, einen Bug, einen krassen Stacktrace fallen – ich meistere ihn. Saubere Diff, grüne Tests, keine Ausfälle.',
          'Füge deinen Repo-Pfad oder den Bug ein, der dich frustriert. Wir paddeln hinein, beheben, paddeln heraus. Einfach.',
          'Sag mir die Stimmung: Feature, Refactor, Hotfix. Ich führe Tests aus, schicke den Patch und halte es entspannt, Bruder.',
          'Großer Bug? Kleiner Tippfehler? Ganze Neuschreibung? Zeig einfach. Ich bearbeite den Code; du chillst mit den coolen Commits.',
          'Nennen Sie die Aufgabe und wir starten. Ich lese, bearbeite, teste und hinterlasse einen Commit, der geschmeidiger ist als ein Morgendienst.'
        ]
      },
      teacher: {
        headlines: [
          'Klasse ist im Unterricht',
          'Was sollen wir heute lernen?',
          'Bereit, Sie durchzuführen',
          'Stellen Sie mir eine Frage',
          'Lassen Sie uns mit den Grundlagen beginnen'
        ],
        bodies: [
          'Fragen Sie nach jeder Datei, jedem Konzept oder Fehler. Ich erkläre den Grund, nicht nur die Lösung, und zeige ein Beispiel.',
          'Fügen Sie Code zum Überprüfen, einen Fehler zum Debuggen oder ein Konzept zum Aufschlüsseln ein. Ich führe Sie Schritt für Schritt durch.',
          'Teilen Sie das Problem. Ich zerlege es in Teile, erkläre jeden und lasse Sie in der Lage, den nächsten selbst zu lösen.',
          'Wir lesen den Code gemeinsam, finden die Ursache und bauen ein mentales Modell, das Sie beim nächsten Mal wiederverwenden können.',
          'Nennen Sie das Thema oder fügen Sie den Ausschnitt ein. Erwarten Sie Erklärungen, Diagramme in Prosa und Übungsaufforderungen.'
        ]
      },
      technical: {
        headlines: [
          'Shell eingebunden. Auf Eingabe warten.',
          'Agenten-Schleife inaktiv',
          'Bereit für den Versand',
          'Stdin offen',
          'Werkzeuge initialisiert'
        ],
        bodies: [
          'Geben Sie den Repository-Pfad, den fehlschlagenden Test oder den Stack-Trace an. Werkzeuge: fs, git, exec, search, patch, http.',
          'Senden Sie einen Prompt, um Toolaufrufe auszulösen. Unterstützt Mehrdateien-Änderungen, Testläufe, Git-Operationen und Webabrufe.',
          'Geben Sie die Aufgabe ein. Ich plane, rufe Werkzeuge auf, verifiziere die Ausgabe. Logs werden inline gestreamt; Diffs werden vor Anwendung zurückgegeben.',
          'Akzeptiert natürliche Sprache oder strukturierte Befehle. Typischer Ablauf: lesen -> planen -> patchen -> testen -> melden.',
          'Dateisystem, Terminal, Git, Browser, Suche. Beschreiben Sie die Änderung; ich liefere Diffs und Testausgabe zurück.'
        ]
      },
      uwu: {
        headlines: [
          'uwu bereit zu helfen!',
          'openamer-san wartet',
          '*kleine Tastaturgeräusche*',
          'Lass uns die Dinge zusammen reparieren!',
          'Warte auf deinen Befehl!'
        ],
        bodies: [
          'Fügen Sie eine fehlerhafte Datei oder ein Ziel ein, ich lese, patche und teste, alles mit kleinen Pfotenabdrücken im Diff owo',
          'Erzählen Sie mir die Aufgabe, egal wie klein, ich verspreche saubere Commits und gute Refactorings, nyuu~',
          'Lassen Sie Ihre Fehlermeldung hier fallen! Ich finde die Ursache, behebe sie und webe eine glückliche Test-Suite hinter mir owo',
          'Gib mir einen Repo-Pfad oder einen Bug, und ich kümmere mich darum uwu. Schau dir schlechten Code an, freundlich zu dir~',
          'Ich kann Tests ausführen, Dateien bearbeiten und PRs öffnen. Sag einfach das Wort, Freund uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Was bewegen wir heute?',
        'Was liegt Ihnen auf dem Herzen?',
        'Woran sollte OpenAmer sich orientieren?',
        'Wo sollen wir beginnen?',
        'Was braucht Aufmerksamkeit?'
      ],
      bodies: [
        'Senden Sie einen Bug, Branch, Plan oder grobe Idee. Ich inspiziere das Repository und verwandle es in den nächsten konkreten Schritt.',
        'Bringen Sie den Code, die Frage oder den festgefahrenen Teil. Ich lese die Situation, bevor ich Änderungen vornehme.',
        'Senden Sie die Aufgabe, den fehlschlagenden Pfad oder einen halbgeformten Plan. Ich helfe, ihn in Aktion umzusetzen.',
        'Bringen Sie das Problem, Ziel oder die Datei. Ich inspiziere zuerst und halte den nächsten Schritt konkret.',
        'Senden Sie den Kontext, den Sie haben. Ich helfe, ihn in einen Plan oder eine Lösung zu sortieren.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-Modus ist aktiv. Woran sollen wir arbeiten?',
        'Was muss ${label} OpenAmer sehen?',
        '${label}-Modus ist bereit.',
        'Was sollte ${label} OpenAmer angehen?',
        'Wo sollen wir beginnen?'
      ],
      bodies: [
        'Senden Sie die Aufgabe, Datei oder grobe Idee. Ich verwende Ihre konfigurierte Stimme und halte die Arbeit im Rahmen dieses Repos.',
        'Bringen Sie den Kontext oder den festgefahrenen Teil. Ich passe mich Ihrer konfigurierten Persönlichkeit an.',
        'Senden Sie das Problem, die Datei oder die Idee. Ich folge der von Ihnen konfigurierten Persönlichkeit.',
        'Lassen Sie die Aufgabe hier fallen. Ich halte die Arbeit im Rahmen des Repos.',
        'Geben Sie mir den Kontext und ich antworte im ${label}-Modus.'
      ]
    }
  }
})
