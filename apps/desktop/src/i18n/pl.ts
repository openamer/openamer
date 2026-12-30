import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/pl'

// pl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const pl = defineLocale({
  common: {
    apply: 'Zastosuj',
    back: 'Wstecz',
    save: 'Zapisz',
    saving: 'Zapisywanie…',
    cancel: 'Anuluj',
    change: 'Zmień',
    choose: 'Wybierz',
    clear: 'Wyczyść',
    close: 'Zamknij',
    collapse: 'Zwiń',
    confirm: 'Potwierdź',
    connect: 'Połącz',
    connecting: 'Łączenie',
    continue: 'Kontynuuj',
    copied: 'Skopiowano',
    copy: 'Kopiuj',
    copyFailed: 'Kopiowanie nie udało się',
    delete: 'Usuń',
    docs: 'Dokumentacja',
    done: 'Gotowe',
    error: 'Błąd',
    expand: 'Rozwiń',
    failed: 'Niepowodzenie',
    formatJson: 'Formatuj JSON',
    free: 'Darmowe',
    loading: 'Wczytywanie…',
    notSet: 'Nie ustawiono',
    refresh: 'Odśwież',
    remove: 'Usuń',
    replace: 'Zamień',
    retry: 'Ponów',
    run: 'Uruchom',
    send: 'Wyślij',
    set: 'Ustaw',
    skip: 'Pomiń',
    update: 'Aktualizuj',
    tryHint: term => `Spróbuj „${term}”`,
    on: 'Wł.',
    off: 'Wył.'
  },
  fileMenu: {
    revealFinder: 'Pokaż w Finder',
    revealExplorer: 'Pokaż w Eksploratorze plików',
    revealFileManager: 'Otwórz folder nadrzędny',
    revealInSidebar: 'Pokaż w drzewie plików',
    copyPath: 'Kopiuj ścieżkę',
    copyRelativePath: 'Kopiuj ścieżkę względną',
    rename: 'Zmień nazwę…',
    delete: 'Usuń',
    renameTitle: 'Zmiana nazwy',
    renameLabel: 'Nowa nazwa',
    deleteTitle: name => `Usunąć ${name}?`,
    deleteBody: 'Zostanie przeniesione do Kosza — można przywrócić stamtąd.',
    pathCopied: 'Skopiowano ścieżkę'
  },
  boot: {
    ready: 'OpenAmer Desktop gotowy',
    desktopBootFailedWithMessage: message => `Uruchomienie pulpitu nie powiodło się: ${message}`,
    steps: {
      connectingGateway: 'Łączenie z bramą pulpitu',
      loadingSettings: 'Wczytywanie ustawień OpenAmer',
      loadingSessions: 'Wczytywanie ostatnich sesji',
      startingDesktopConnection: 'Uruchamianie połączenia pulpitu',
      startingOpenAmerDesktop: 'Uruchamianie OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proces w tle OpenAmer zakończył się.',
      backgroundExitedDuringStartup: 'Proces w tle OpenAmer zakończył się podczas uruchamiania.',
      backendStopped: 'Backend zatrzymany',
      desktopBootFailed: 'Uruchomienie pulpitu nie powiodło się',
      gatewayConnectionLost: 'Utracono połączenie z bramą',
      gatewaySignInRequired: 'Wymagane logowanie do bramy',
      ipcBridgeUnavailable: 'Most IPC pulpitu jest niedostępny.'
    },
    failure: {
      title: 'Nie udało się uruchomić OpenAmer',
      description:
        'Brama w tle nie wystartowała. Wypróbuj jeden z kroków odzyskiwania poniżej. Nic tu nie usuwa Twoich czatów ani ustawień.',
      remoteTitle: 'Wymagane logowanie do zdalnej bramy',
      remoteDescription:
        'Twoja sesja zdalnej bramy wygasła. Zaloguj się ponownie, aby wznowić połączenie. Nic tu nie usuwa Twoich czatów ani ustawień.',
      retry: 'Ponów',
      repairInstall: 'Napraw instalację',
      useLocalGateway: 'Użyj bramy lokalnej',
      gatewaySettings: 'Ustawienia bramy',
      back: 'Wstecz',
      openLogs: 'Otwórz dzienniki',
      repairHint: 'Naprawa ponownie uruchamia instalator i na świeżym komputerze może potrwać kilka minut.',
      remoteSignInHint: signInLabel =>
        `Wylogowuje zapisaną sesję zdalnej przeglądarki, a następnie otwiera ${signInLabel}. Użyj „Użyj bramy lokalnej”, aby wrócić do wbudowanego backendu.`,
      signOutAndSignIn: 'Wyloguj i zaloguj',
      remoteFailureHint: 'Sprawdź adres URL i logowanie w ustawieniach bramy albo przełącz się na bramę lokalną.',
      hideRecentLogs: 'Ukryj ostatnie dzienniki',
      showRecentLogs: 'Pokaż ostatnie dzienniki',
      signedInTitle: 'Zalogowano',
      signedInMessage: 'Wznawianie połączenia ze zdalną bramą…',
      signInIncompleteTitle: 'Logowanie nieukończone',
      signInIncompleteMessage: 'Okno logowania zamknęło się przed zakończeniem uwierzytelniania.',
      signInFailed: 'Logowanie nie powiodło się',
      signInToRemoteGateway: 'Zaloguj się do zdalnej bramy',
      signInWithProvider: provider => `Zaloguj się przez ${provider}`,
      identityProvider: 'Twój dostawca tożsamości'
    }
  },
  notifications: {
    region: 'Powiadomienia',
    hide: 'Ukryj',
    show: 'Pokaż',
    more: count => `${count} more ${count === 1 ? 'powiadomienie' : 'powiadomienia'}`,
    clearAll: 'Wyczyść wszystko',
    dismiss: 'Odrzuć powiadomienie',
    details: 'Szczegóły',
    copyDetail: 'Kopiuj szczegóły',
    copyDetailFailed: 'Nie udało się skopiować szczegółów powiadomienia',
    backendOutOfDateTitle: 'Backend przestarzały',
    backendOutOfDateMessage:
      'Twój backend OpenAmer jest starszy niż ta wersja pulpitu i może działać niepoprawnie. Zaktualizuj go, aby je wyrównać.',
    installMethodUnsupportedTitle: 'Nieobsługiwana metoda instalacji',
    updateOpenAmer: 'Zaktualizuj OpenAmer',
    updateReadyTitle: 'Aktualizacja gotowa',
    updateReadyMessage: count => `${count} new change${count === 1 ? 'zmiana' : 'zmiany'} available.`,
    seeWhatsNew: 'Zobacz, co nowego',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT wymaga ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs odrzucił klucz API (401).',
      gatewayAuthFailed: 'Uwierzytelnianie bramy nie powiodło się — sprawdź swój API_SERVER_KEY.',
      methodNotAllowed:
        'Backend pulpitu odrzucił to żądanie (405 Method Not Allowed). Spróbuj zrestartować OpenAmer Desktop.',
      microphonePermission: 'Odmówiono dostępu do mikrofonu.',
      openaiRejectedApiKey: 'OpenAI odrzucił klucz API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI odrzucił klucz API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS wymaga VOICE_TOOLS_OPENAI_KEY lub OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Skonfiguruj zamianę mowy na tekst, aby korzystać z trybu głosowego.',
      couldNotStartSession: 'Nie udało się rozpocząć sesji głosowej',
      microphoneAccessDenied: 'Odmówiono dostępu do mikrofonu.',
      microphoneConstraintsUnsupported: 'Ograniczenia mikrofonu nie są obsługiwane na tym urządzeniu.',
      microphoneFailed: 'Awaria mikrofonu',
      microphoneInUse: 'Mikrofon jest już używany przez inną aplikację.',
      microphonePermissionDenied: 'Odmówiono dostępu do mikrofonu.',
      microphoneStartFailed: 'Nie udało się rozpocząć nagrywania z mikrofonu.',
      microphoneUnsupported: 'To środowisko nie obsługuje nagrywania z mikrofonu.',
      noMicrophone: 'Nie znaleziono mikrofonu.',
      noSpeechDetected: 'Nie wykryto mowy',
      playbackFailed: 'Odtwarzanie mowy nie powiodło się',
      recordingFailed: 'Nagrywanie mowy nie powiodło się',
      transcriptionFailed: 'Transkrypcja mowy nie powiodła się',
      transcriptionUnavailable: 'Transkrypcja mowy nie jest jeszcze dostępna.',
      tryRecordingAgain: 'Spróbuj nagrać ponownie.',
      unavailable: 'Mowa niedostępna'
    },
    native: {
      approvalTitle: 'Wymagane zatwierdzenie',
      approveAction: 'Zatwierdź',
      rejectAction: 'Odrzuć',
      inputTitle: 'Wymagane dane',
      inputBody: 'OpenAmer czeka na Twoją odpowiedź.',
      turnDoneTitle: 'OpenAmer zakończył',
      turnDoneBody: 'Odpowiedź jest gotowa.',
      turnErrorTitle: 'Tura nie powiodła się',
      backgroundDoneTitle: 'Zadanie w tle ukończone',
      backgroundFailedTitle: 'Zadanie w tle nie powiodło się',
      creditsTitle: 'Kredyty'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktywne renderowanie programowe — wykryto zdalny pulpit (${reason}). Akceleracja GPU jest wyłączona, aby zapobiec migotaniu.`
  },
  billingBlock: {
    titleOpenamer: 'Brak kredytów OpenAmer',
    titleProvider: provider => `Brak kredytów — ${provider}`,
    fallbackMessage: 'Na Twoim koncie nie ma kredytów. Dodaj kredyty, aby kontynuować.',
    openBilling: 'Otwórz rozliczenia',
    addCredits: 'Dodaj kredyty',
    dismiss: 'Odrzuć'
  },
  titlebar: {
    hideSidebar: 'Ukryj pasek boczny',
    showSidebar: 'Pokaż pasek boczny',
    search: 'Szukaj',
    searchTitle: 'Szukaj sesji, widoków i akcji',
    swapSidebarSides: 'Przenieś pasek boczny na drugą stronę',
    swapSidebarSidesTitle: 'Zamień strony sesji i przeglądarki plików',
    hideRightSidebar: 'Ukryj prawy pasek boczny',
    showRightSidebar: 'Pokaż prawy pasek boczny',
    muteHaptics: 'Wycisz haptykę',
    unmuteHaptics: 'Włącz haptykę',
    openSettings: 'Otwórz ustawienia',
    openStarmap: 'Otwórz graf pamięci',
    openKeybinds: 'Skróty klawiszowe',
    layoutEditor: 'Edytor układu',
    layoutEditorTitle: 'Edytor układu — Cmd/Ctrl+kliknięcie przywraca domyślny układ',
    minimize: 'Minimalizuj',
    maximize: 'Maksymalizuj',
    closeWindow: 'Zamknij'
  },
  keybinds: {
    title: 'Skróty klawiszowe',
    subtitle: open => `Kliknij skrót, aby zmienić przypisanie · ${open} ponownie otwiera ten panel.`,
    search: 'Szukaj skrótów…',
    rebind: 'Zmień przypisanie',
    reset: 'Przywróć domyślne',
    resetAll: 'Przywróć wszystkie',
    pressKey: 'Naciśnij klawisz…',
    set: 'ustawiono',
    conflictWith: label => `Przypisany też do „${label}”`,
    categories: {
      composer: 'Kompozytor',
      profiles: 'Profile',
      session: 'Sesja',
      navigation: 'Nawigacja',
      view: 'Widok'
    },
    actions: {
      'keybinds.openPanel': 'Otwórz skróty klawiszowe',
      'nav.commandPalette': 'Otwórz paletę poleceń',
      'nav.commandCenter': 'Otwórz centrum poleceń',
      'nav.settings': 'Otwórz ustawienia',
      'nav.profiles': 'Otwórz profile',
      'nav.skills': 'Otwórz umiejętności',
      'nav.messaging': 'Otwórz wiadomości',
      'nav.artifacts': 'Otwórz artefakty',
      'nav.cron': 'Otwórz zaplanowane zadania',
      'nav.agents': 'Otwórz agentów',
      'session.new': 'Nowa sesja',
      'session.newTab': 'Nowa karta sesji',
      'session.newWindow': 'Nowe okno',
      'session.next': 'Następna sesja',
      'session.prev': 'Poprzednia sesja',
      'session.slot.1': 'Przełącz na ostatnią sesję 1',
      'session.slot.2': 'Przełącz na ostatnią sesję 2',
      'session.slot.3': 'Przełącz na ostatnią sesję 3',
      'session.slot.4': 'Przełącz na ostatnią sesję 4',
      'session.slot.5': 'Przełącz na ostatnią sesję 5',
      'session.slot.6': 'Przełącz na ostatnią sesję 6',
      'session.slot.7': 'Przełącz na ostatnią sesję 7',
      'session.slot.8': 'Przełącz na ostatnią sesję 8',
      'session.slot.9': 'Przełącz na ostatnią sesję 9',
      'session.focusSearch': 'Szukaj sesji',
      'session.togglePin': 'Przypnij / odepnij bieżącą sesję',
      'workspace.newWorktree': 'Nowe drzewo robocze',
      'composer.focus': 'Przejdź do pola wiadomości',
      'composer.modelPicker': 'Otwórz wybór modelu',
      'composer.voice': 'Rozpocznij / zatrzymaj rozmowę głosową',
      'view.toggleSidebar': 'Pokaż / ukryj panel sesji',
      'view.toggleRightSidebar': 'Pokaż / ukryj przeglądarkę plików',
      'view.toggleReview': 'Pokaż / ukryj panel przeglądu',
      'view.showFiles': 'Pokaż przeglądarkę plików',
      'view.showTerminal': 'Przełącz terminal',
      'view.newTerminal': 'Nowy terminal',
      'view.nextTerminal': 'Następny terminal',
      'view.prevTerminal': 'Poprzedni terminal',
      'view.closeTerminal': 'Zamknij terminal',
      'view.terminalSelection': 'Wyślij zaznaczenie z terminala do kompozytora',
      'view.closeTab': 'Zamknij kartę',
      'view.reopenTab': 'Otwórz ponownie zamkniętą kartę',
      'view.flipPanes': 'Zamień strony paska bocznego',
      'appearance.toggleMode': 'Przełącz jasny / ciemny',
      'profile.default': 'Przełącz na profil domyślny',
      'profile.switch.1': 'Przełącz na profil 1',
      'profile.switch.2': 'Przełącz na profil 2',
      'profile.switch.3': 'Przełącz na profil 3',
      'profile.switch.4': 'Przełącz na profil 4',
      'profile.switch.5': 'Przełącz na profil 5',
      'profile.switch.6': 'Przełącz na profil 6',
      'profile.switch.7': 'Przełącz na profil 7',
      'profile.switch.8': 'Przełącz na profil 8',
      'profile.switch.9': 'Przełącz na profil 9',
      'profile.switch.10': 'Przełącz na profil 10',
      'profile.switch.11': 'Przełącz na profil 11',
      'profile.switch.12': 'Przełącz na profil 12',
      'profile.switch.13': 'Przełącz na profil 13',
      'profile.switch.14': 'Przełącz na profil 14',
      'profile.switch.15': 'Przełącz na profil 15',
      'profile.switch.16': 'Przełącz na profil 16',
      'profile.switch.17': 'Przełącz na profil 17',
      'profile.switch.18': 'Przełącz na profil 18',
      'profile.next': 'Następny profil',
      'profile.prev': 'Poprzedni profil',
      'profile.toggleAll': 'Przełącz widok wszystkich profili',
      'profile.create': 'Utwórz profil',
      'composer.send': 'Wyślij wiadomość',
      'composer.newline': 'Wstaw nowy wiersz',
      'composer.steer': 'Steruj trwającą turą',
      'composer.queue': 'Dodaj wiadomość do kolejki',
      'composer.sendQueued': 'Wyślij następną turę z kolejki',
      'composer.mention': 'Pliki referencyjne, foldery, URLs',
      'composer.slash': 'Paleta poleceń slash',
      'composer.help': 'Szybka pomoc',
      'composer.history': 'Przełącz popover / historię',
      'composer.cancel': 'Zamknij popover · anuluj uruchomienie'
    }
  },
  language: {
    label: 'Język',
    description: 'Wybierz język interfejsu pulpitu.',
    saving: 'Zapisywanie języka…',
    saveError: 'Nie udało się zaktualizować języka',
    switchTo: 'Zmień język',
    searchPlaceholder: 'Szukaj języków…',
    noResults: 'Nie znaleziono języków'
  },
  settings: {
    closeSettings: 'Zamknij ustawienia',
    exportConfig: 'Eksportuj konfigurację',
    importConfig: 'Importuj konfigurację',
    resetToDefaults: 'Przywróć domyślne',
    resetConfirm: 'Przywrócić wszystkie ustawienia do wartości domyślnych OpenAmer?',
    exportFailed: 'Eksport nie powiódł się',
    resetFailed: 'Przywracanie nie powiodło się',
    nav: {
      providers: 'Dostawcy',
      providerAccounts: 'Konta',
      providerApiKeys: 'Klucze API',
      providerCustomEndpoints: 'Własne punkty końcowe',
      gateway: 'Brama',
      apiKeys: 'Narzędzia i klucze',
      keybinds: 'Skróty klawiszowe',
      keysTools: 'Narzędzia',
      keysSettings: 'Ustawienia',
      mcp: 'MCP',
      archivedChats: 'Zarchiwizowane czaty',
      about: 'Informacje',
      billing: 'Rozliczenia',
      notifications: 'Powiadomienia',
      plugins: 'Wtyczki',
      groups: {
        chat: 'Czat i odpowiedzi',
        connect: 'Dostęp i klucze',
        behavior: 'Zachowanie',
        surface: 'Interfejs',
        system: 'System'
      },
      appearanceViews: {
        display: 'Wyświetlanie',
        language: 'Język',
        pet: 'Towarzysz',
        theme: 'Motyw'
      },
      modelViews: {
        main: 'Model główny',
        fallback: 'Modele zapasowe',
        auxiliary: 'Modele pomocnicze',
        subagents: 'Podagenci',
        moa: 'Mieszanka agentów'
      }
    },
    plugins: {
      title: 'Wtyczki desktopowe',
      blurb:
        'Rozszerzenia UI ładowane do tej aplikacji — dołączone do buildu lub wrzucone do folderu desktop-plugins (w tym te zapisywane przez OpenAmer). Wyłączenie odładowuje wtyczkę na żywo i przetrwa restarty.',
      count: n => `${n} zainstalowanych`,
      openFolder: 'Otwórz folder wtyczek',
      rescan: 'Skanuj ponownie',
      reveal: 'Pokaż w menedżerze plików',
      enable: 'Włącz',
      disable: 'Wyłącz',
      failed: 'nie powiodło się',
      empty: 'Nie zainstalowano jeszcze żadnych wtyczek desktopowych.',
      kinds: {
        bundled: 'wbudowane',
        disk: 'na dysku',
        runtime: 'środowisko uruchomieniowe'
      },
      manage: 'Zarządzaj wtyczkami agenta'
    },
    notifications: {
      title: 'Powiadomienia',
      intro:
        'Native powiadomienia pulpitu, oddzielne od komunikatów w aplikacji. Są lokalne dla urządzenia — każdy komputer ma własne ustawienia.',
      enableAll: 'Włącz powiadomienia',
      enableAllDesc: 'Główny przełącznik. Wyłącz go, aby wyciszyć wszystkie poniższe powiadomienia.',
      focusedHint: 'Alerty o ukończeniu pojawiają się tylko wtedy, gdy OpenAmer działa w tle.',
      kinds: {
        approval: {
          label: 'Wymagana akceptacja',
          description: 'Polecenie czeka na zatwierdzenie lub odrzucenie.'
        },
        input: {
          label: 'Potrzebne dane',
          description: 'OpenAmer zadał pytanie lub potrzebuje hasła bądź sekretu.'
        },
        turnDone: {
          label: 'Odpowiedź gotowa',
          description: 'Tura zakończyła się, gdy OpenAmer działał w tle.'
        },
        turnError: {
          label: 'Tura nie powiodła się',
          description: 'Tura zakończyła się błędem.'
        },
        backgroundDone: {
          label: 'Zadanie w tle zakończone',
          description: 'Polecenie terminala w tle zostało wykonane.'
        },
        credits: {
          label: 'Alerty kredytowe',
          description: 'Dostęp do kredytu został wstrzymany lub przywrócony.'
        }
      },
      test: 'Wyślij powiadomienie testowe',
      testTitle: 'OpenAmer',
      testBody: 'Powiadomienia działają.',
      testSent:
        'Wysłano test. Jeśli nic się nie pojawi, sprawdź uprawnienia do powiadomień w systemie i tryb skupienia/nie przeszkadzać.',
      testUnsupported: 'Ten system nie obsługuje powiadomień natywnych.',
      completionSoundTitle: 'Dźwięk ukończenia',
      completionSoundDesc: 'Odtwarzany po zakończeniu tury agenta. Wybierz preset i sprawdź go tutaj.',
      completionSoundPreview: 'Podgląd'
    },
    sections: {
      model: 'Model',
      chat: 'Czat',
      appearance: 'Wygląd',
      workspace: 'Przestrzeń robocza',
      safety: 'Bezpieczeństwo',
      memory: 'Pamięć i kontekst',
      voice: 'Głos',
      advanced: 'Zaawansowane'
    },
    searchPlaceholder: {
      about: 'O aplikacji OpenAmer Desktop',
      config: 'Szukaj w ustawieniach...',
      gateway: 'Połączenie z bramą...',
      keys: 'Szukaj kluczy API...',
      mcp: 'Szukaj serwerów MCP...',
      sessions: 'Szukaj zarchiwizowanych sesji...'
    },
    modeOptions: {
      light: {
        label: 'Jasny',
        description: 'Jasne powierzchnie'
      },
      dark: {
        label: 'Ciemny',
        description: 'Przestrzeń o słabym olśnieniu'
      },
      system: {
        label: 'System',
        description: 'Zgodnie z wyglądem systemu'
      }
    },
    appearance: {
      title: 'Wygląd',
      intro:
        'To preferencje wyświetlania tylko pulpitu. Tryb steruje jasnością; motyw steruje paletą akcentów i stylem powierzchni czatu.',
      colorMode: 'Tryb kolorów',
      colorModeDesc: 'Wybierz stały tryb albo pozwól OpenAmer stosować ustawienia systemowe.',
      toolViewTitle: 'Wyświetlanie wywołań narzędzi',
      toolViewDesc: 'Produkt ukrywa surowe dane narzędzi; Techniczne pokazuje pełne wejścia/wyjścia.',
      uiScaleTitle: 'Skala interfejsu',
      uiScaleDesc: (percent: number) =>
        `Skaluje tekst i elementy sterujące w całej aplikacji. Działa też Cmd/Ctrl z +, - i 0. Aktualnie: ${percent}%.`,
      translucencyTitle: 'Przezroczystość okna',
      translucencyDesc: 'Zobacz swój pulpit przez całe okno. Tylko macOS i Windows.',
      backdropTitle: 'Tło czatu',
      backdropDesc: 'Cichy obraz posągu za rozmową.',
      embedsTitle: 'Osadzone treści',
      embedsDesc:
        'Bogate podglądy ładowane są ze stron zewnętrznych (YouTube, X, …). Pytaj pokazuje symbol zastępczy do momentu zezwolenia na każdy z nich; Zawsze ładuje je automatycznie; Wył. pozostawia zwykłe linki.',
      embedsAsk: 'Pytaj',
      embedsAlways: 'Zawsze',
      embedsOff: 'Wył.',
      embedsReset: (count: number) => `Reset ${count} allowed ${count === 1 ? 'usługa' : 'usługi'}`,
      product: 'Produkt',
      productDesc: 'Przyjazna aktywność narzędzi ze zwięzłymi podsumowaniami.',
      technical: 'Techniczne',
      technicalDesc: 'Zawiera surowe argumenty/wyniki i szczegóły niskiego poziomu.',
      themeTitle: 'Motyw',
      themeDesc: 'Tylko palety pulpitu. Wybrany tryb nakłada się na wierzch.',
      themeProfileNote: profile => `Zapisano dla profilu ${profile} — każdy profil przechowuje własny motyw.`,
      installTitle: 'Zainstaluj z VS Code',
      installDesc:
        'Wklej identyfikator rozszerzenia Marketplace (np. dracula-theme.theme-dracula), aby przekształcić jego motyw kolorów w paletę pulpitu.',
      installPlaceholder: 'wydawca.rozszerzenie',
      installButton: 'Zainstaluj',
      installing: 'Instalowanie…',
      installError: 'Nie udało się zainstalować tego motywu.',
      installed: name => `Zainstalowano „${name}”.`,
      removeTheme: 'Usuń motyw',
      importedBadge: 'Zaimportowano',
      pet: {
        title: 'Maskotka',
        intro:
          'Zaadoptuj animowaną maskotkę petdex, która unosi się nad aplikacją i reaguje na to, co robi OpenAmer — biega, gdy narzędzia działają, świętuje sukcesy, dąsa się przy błędach.',
        restartHint:
          'Maskotki wymagają szybkiego restartu — uruchomiona aplikacja została otwarta przed dodaniem tej funkcji. Zamknij i otwórz ponownie OpenAmer, a potem wróć tutaj.',
        on: 'Wł.',
        off: 'Wył.',
        scaleTitle: 'Rozmiar',
        scaleDesc: 'Zmień rozmiar unoszącej się maskotki. Działa natychmiast wszędzie.',
        roamTitle: 'Wędruj',
        roamDesc: 'Pozwól pupilowi swobodnie wędrować po oknie, gdy nic nie robisz.',
        chooseTitle: 'Wybierz pupila',
        chooseDesc: 'Wybranie instaluje go (jeśli trzeba) i ustawia jako aktywnego.',
        searchPlaceholder: 'Szukaj pupilów…',
        unreachable: 'Nie udało się połączyć z galerią petdex. Sprawdź połączenie i otwórz tę stronę ponownie.',
        noMatch: query => `Żaden pupil nie pasuje do „${query}”.`,
        installedTag: 'zainstalowany',
        generatedTag: 'Wygenerowany',
        countCapped: (cap, total) => `Wyświetlono ${cap} z ${total} — wpisz, aby zawęzić.`,
        count: n => `${n} pet${n === 1 ? 'pupil' : 'pupile'}.`,
        uninstall: name => `Odinstaluj ${name}`,
        delete: name => `Usuń ${name}`,
        deleteTitle: name => `Usunąć ${name}?`,
        deleteBody: 'Spowoduje to trwałe usunięcie pupila — nie będzie można go ponownie zainstalować.',
        deleteConfirm: 'Usuń',
        rename: name => `Zmień nazwę ${name}`,
        renameTitle: 'Zmień nazwę pupila',
        renamePlaceholder: 'Nazwij swojego pupila',
        renameSave: 'Zapisz',
        exportPet: name => `Eksportuj ${name}`,
        adoptFailed: slug => `Nie udało się przygarnąć ${slug}`,
        uninstallFailed: slug => `Nie udało się odinstalować ${slug}`,
        renameFailed: slug => `Nie udało się zmienić nazwy ${slug}`,
        exportFailed: slug => `Nie udało się wyeksportować ${slug}`,
        noneAvailable: 'Brak pupilów, które można teraz włączyć.',
        turnOnFailed: 'Nie udało się włączyć zwierzaka.',
        turnOffFailed: 'Nie udało się wyłączyć zwierzaka.'
      },
      themeDescriptions: {
        cyberpunk: 'Neonowa zieleń na czarnym — terminal matrixowy',
        ember: 'Ciepła karmazyna i brąz — klimat kuźni',
        midnight: 'Głęboki niebiesko-fioletowy z chłodnymi akcentami',
        mono: 'Czysta skala szarości — minimalistycznie i skupione',
        openamer: 'Szklane neutralne barwy z akcentami OpenAmer',
        'openamer-2026': 'Neutralne szarości, prawie czarne akcje, kapsułkowy composer — standard 2026 roku',
        slate: 'Chłodny błękitno-szary — skupiony motyw deweloperski',
        'openamer-2027': 'Warstwowe płótno papierowe, obsydianowa czerń, jeden niebieski sygnał — standard 2027'
      },
      themeSearchPlaceholder: 'Szukaj motywów lub w VS Code Marketplace…',
      themeMarketplaceTag: 'Z VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Wersja ${value}`,
      versionUnavailable: 'Wersja niedostępna',
      updates: 'Aktualizacje',
      checkNow: 'Sprawdź teraz',
      checking: 'Sprawdzanie…',
      seeWhatsNew: 'Zobacz, co nowego',
      updateNow: 'Zaktualizuj teraz',
      releaseNotes: 'Informacje o wydaniu',
      onLatest: 'Masz najnowszą wersję.',
      installing: 'Aktualizacja jest właśnie instalowana.',
      cantUpdate: 'Ta kompilacja nie może zaktualizować się z wnętrza aplikacji.',
      cantReach: 'Nie udało się połączyć z serwerem aktualizacji.',
      tapCheck: 'Dotknij „Sprawdź teraz”, aby szukać aktualizacji.',
      updateReady: count => `A new update is ready (${count} change${count === 1 ? 'zmiana' : 'zmiany'} included).`,
      lastChecked: age => `Ostatnio sprawdzono ${age}`,
      justNowSuffix: ' · przed chwilą',
      automaticUpdates: 'Automatyczne aktualizacje',
      automaticUpdatesDesc: 'OpenAmer automatycznie sprawdza aktualizacje w tle i powiadamia, gdy jedna jest gotowa.',
      branchCommit: (branch, commit) => `Gałąź ${branch} · Zatwierdzenie ${commit}`,
      never: 'nigdy',
      justNow: 'przed chwilą',
      minAgo: count => `${count} min temu`,
      hoursAgo: count => `${count} godz. temu`,
      daysAgo: count => `${count} dni temu`
    },
    config: {
      none: 'Brak',
      noneParen: '(brak)',
      builtinOnly: 'Tylko wbudowane',
      notSet: 'Nie ustawiono',
      commaSeparated: 'wartości oddzielone przecinkami',
      loading: 'Wczytywanie konfiguracji OpenAmer...',
      emptyTitle: 'Nie ma nic do skonfigurowania',
      emptyDesc: 'Ta sekcja nie ma konfigurowalnych ustawień.',
      failedLoad: 'Nie udało się wczytać ustawień',
      autosaveFailed: 'Autozapis nie powiódł się',
      imported: 'Zaimportowano konfigurację',
      invalidJson: 'Nieprawidłowy JSON konfiguracji',
      keepAwakeTitle: 'Utrzymuj komputer aktywny',
      keepAwakeDesc:
        'Zapobiegaj usypianiu tego komputera, aby długie lub nocne zadania działały dalej. Wyświetlacz nadal może przygasnąć.'
    },
    credentials: {
      pasteKey: 'Wklej klucz',
      pasteLabelKey: label => `Wklej klucz ${label}`,
      optional: 'Opcjonalne',
      enterValueFirst: 'Najpierw wprowadź wartość.',
      couldNotSave: 'Nie udało się zapisać danych uwierzytelniających.',
      remove: 'Usuń',
      getKey: 'Uzyskaj klucz',
      saving: 'Zapisywanie'
    },
    envActions: {
      actionsFor: label => `Akcje dla ${label}`,
      credentialActions: 'Akcje poświadczeń',
      manageInKeys: 'Zarządzaj w kluczach API',
      docs: 'Dokumentacja',
      hideValue: 'Ukryj wartość',
      revealValue: 'Pokaż wartość',
      replace: 'Zastąp',
      set: 'Ustaw',
      clear: 'Wyczyść'
    },
    gateway: {
      loading: 'Wczytywanie ustawień bramy...',
      unavailableTitle: 'Ustawienia bramy niedostępne',
      unavailableDesc: 'Most IPC aplikacji desktopowej nie udostępnia ustawień bramy.',
      title: 'Połączenie z bramą',
      envOverride: 'Nadpisanie środowiskowe',
      intro:
        'OpenAmer Desktop domyślnie uruchamia własną lokalną bramę. Użyj zdalnej bramy, gdy chcesz, aby ta aplikacja kontrolowała już uruchomiony backend OpenAmer na innym komputerze lub za zaufanym serwerem proxy. Wybierz poniżej profil, aby nadać mu własny zdalny host.',
      appliesTo: 'Dotyczy',
      allProfiles: 'Wszystkie profile',
      defaultConnection: 'Domyślne połączenie dla każdego profilu bez własnego nadpisania.',
      profileConnection: profile =>
        `Połączenie używane tylko wtedy, gdy aktywnym profilem jest „${profile}”. Wybierz Użyj domyślnej bramy, aby usunąć jego nadpisanie.`,
      envOverrideTitle: 'Zmienne środowiskowe kontrolują tę sesję pulpitu.',
      envOverrideDesc:
        'Usuń OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN, aby użyć zapisanego ustawienia poniżej.',
      modeTitle: 'Tryb połączenia',
      localTitle: 'Lokalna brama',
      localDesc: 'Uruchom prywatny backend OpenAmer na localhost. To ustawienie domyślne i działa offline.',
      inheritTitle: 'Użyj domyślnej bramy',
      inheritDesc: 'Usuń nadpisanie tego profilu i użyj domyślnego połączenia.',
      remoteTitle: 'Zdalna brama',
      remoteDesc: 'Połącz tę powłokę pulpitu ze zdalnym backendem OpenAmer.',
      remoteAuthHint:
        'Bramy hostowane używają OAuth lub nazwy użytkownika i hasła; bramy samodzielnie hostowane mogą używać tokenu sesji.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Zaloguj się raz do OpenAmer Cloud i wybierz spośród agentów na swoim koncie — bez wklejania adresu URL.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Zaloguj się do OpenAmer Cloud',
      cloudSignedIn: 'Zalogowano do OpenAmer Cloud',
      cloudNeedsSignIn: 'Zaloguj się do OpenAmer Cloud, aby odkryć agentów na swoim koncie.',
      cloudSignedInDesc: 'Jesteś zalogowany. Wybierz agenta poniżej; sesja odświeża się automatycznie.',
      cloudAgentsTitle: 'Twoi agenci',
      cloudOrgPickerTitle: 'Wybierz organizację',
      cloudOrgSelect: 'Wybierz',
      cloudOrgChange: 'Zmień organizację',
      cloudOrgRole: role => `Rola: ${role}`,
      cloudLoadingAgents: 'Ładowanie Twoich agentów…',
      cloudNoAgents: {
        before: 'Nie znaleziono agentów na tym koncie. Utwórz agenta w ',
        linkText: 'Portal OpenAmer',
        after: ', a następnie odśwież.'
      },
      cloudRefresh: 'Odśwież',
      cloudConnect: 'Połącz',
      cloudConnecting: 'Łączenie…',
      cloudDiscoverFailed: 'Nie można załadować Twoich agentów OpenAmer Cloud',
      cloudConnectFailed: 'Nie można połączyć się z tym agentem',
      cloudSignInFailed: 'Logowanie do OpenAmer Cloud nie powiodło się',
      cloudSignedOutTitle: 'Wylogowano z OpenAmer Cloud',
      cloudSignedOutMessage: 'Wyczyszczono sesję OpenAmer Cloud.',
      cloudConnectedTitle: 'Połączono',
      cloudConnectedPill: 'Połączono',
      cloudConnectedTo: name => `Połączono z ${name}.`,
      cloudAgentProvisioning: 'Przygotowywanie…',
      cloudStatusLabel: status => `Stan: ${status}`,
      remoteUrlTitle: 'Zdalny URL',
      remoteUrlDesc:
        'Bazowy adres URL zaplecza zdalnego pulpitu nawigacyjnego. Prefiksy ścieżek są obsługiwane, na przykład /openamer.',
      probing: 'Sprawdzanie metody uwierzytelniania tej bramy…',
      probeError:
        'Nie można jeszcze połączyć się z tą bramą. Sprawdź URL — metoda uwierzytelniania pojawi się, gdy brama odpowie.',
      signedIn: 'Zalogowano',
      signIn: 'Zaloguj się',
      signOut: 'Wyloguj się',
      signInWith: provider => `Zaloguj się przez ${provider}`,
      authTitle: 'Uwierzytelnianie',
      authSignedInPassword:
        'Ta brama używa nazwy użytkownika i hasła. Jesteś zalogowany; sesja odświeża się automatycznie.',
      authSignedInOauth: 'Ta brama używa OAuth. Jesteś zalogowany; sesja odświeża się automatycznie.',
      authNeedsPassword:
        'Ta brama używa nazwy użytkownika i hasła. Zaloguj się, aby autoryzować tę aplikację komputerową.',
      authNeedsOauth: provider =>
        `Ta brama używa OAuth. Zaloguj się przez ${provider}, aby autoryzować tę aplikację komputerową.`,
      tokenTitle: 'Token sesji',
      tokenDesc:
        'Token sesji pulpitu nawigacyjnego używany do dostępu REST i WebSocket. Pozostaw puste, aby zachować zapisany token.',
      existingToken: value => `Istniejący token ${value}`,
      savedToken: 'zapisany',
      pasteSessionToken: 'Wklej token sesji',
      testRemote: 'Testuj połączenie zdalne',
      saveForRestart: 'Zapisz na następny restart',
      saveAndReconnect: 'Zapisz i połącz ponownie',
      diagnostics: 'Diagnostyka',
      diagnosticsDesc: 'Pokaż desktop.log w menedżerze plików — przydatne, gdy bramka nie uruchamia się.',
      openLogs: 'Otwórz logi',
      incompleteTitle: 'Zdalna bramka niekompletna',
      incompleteSignIn: 'Wpisz zdalny URL i zaloguj się przed przełączeniem na tryb zdalny.',
      incompleteToken: 'Wpisz zdalny URL i token sesji przed przełączeniem na tryb zdalny.',
      incompleteSignInTest: 'Wpisz zdalny URL i zaloguj się przed testowaniem.',
      incompleteTokenTest: 'Wpisz zdalny URL i token sesji przed testowaniem.',
      enterUrlFirst: 'Najpierw wpisz zdalny URL.',
      restartingTitle: 'Restart połączenia z bramką',
      savedTitle: 'Ustawienia bramki zapisane',
      restartingMessage:
        'OpenAmer Desktop połączy się ponownie przy użyciu zapisanych ustawień — powłoka pozostanie otwarta.',
      savedMessage: 'Zapisano na następny restart.',
      connectedTo: (baseUrl, version) => `Połączono z ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Zdalna bramka dostępna',
      signedOutTitle: 'Wylogowano',
      signedOutMessage: 'Wyczyszczono sesję zdalnej bramki.',
      failedLoad: 'Nie udało się wczytać ustawień bramki',
      signInFailed: 'Logowanie nie powiodło się',
      signOutFailed: 'Wylogowanie nie powiodło się',
      testFailed: 'Test zdalnej bramy nie powiódł się',
      applyFailed: 'Nie udało się zastosować ustawień bramy',
      saveFailed: 'Nie udało się zapisać ustawień bramy',
      sshTitle: 'Połącz przez SSH',
      sshDesc:
        'OpenAmer jest uruchamiany zdalnie przez SSH i tunelowany do tej aplikacji — nie trzeba niczego uruchamiać ani udostępniać. Wymaga działającego dostępu SSH do hosta opartego na kluczach.',
      sshTrustHint: 'Pierwszy przedstawiony klucz hosta jest zaufany i przypięty; późniejsze zmiany kończą się odmową.',
      sshHostTitle: 'Gospodarz',
      sshHostDesc: 'użytkownik@host lub alias Host z ~/.ssh/config.',
      sshHostPick: 'Wybierz host…',
      sshHostPickTitle: 'Gospodarz',
      sshHostPickDesc: 'Alias Host z ~/.ssh/config lub Własny, aby wpisać go ręcznie.',
      sshHostCustom: 'Własny (wpisz ręcznie)…',
      sshUserTitle: 'Użytkownik',
      sshUserDesc: 'Puste = ~/.ssh/config lub bieżący użytkownik.',
      sshUserPlaceholder: 'z ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Puste = 22 lub port z ~/.ssh/config.',
      sshKeyTitle: 'Plik tożsamości',
      sshKeyDesc: 'Ścieżka klucza prywatnego. Puste = ssh-agent lub ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ścieżka OpenAmer (opcjonalnie)',
      sshOpenAmerPathDesc: 'Pełna ścieżka do zdalnego pliku binarnego openamer. Puste = auto-wykrywanie.',
      sshOpenAmerPathPlaceholder: 'auto-wykrywanie',
      sshTestConnection: 'Testuj SSH',
      sshConnect: 'Połącz',
      sshButtonsHint: 'Zapis zostanie zastosowany przy następnym uruchomieniu. Połącz ponownie teraz.',
      sshReachable: (host, platform) => `Osiągalny: ${host} (${platform}) — znaleziono OpenAmer`,
      sshIncompleteHost: 'Wprowadź host SSH przed połączeniem.',
      sshErrUnreachable: 'Nie można połączyć się z tym hostem przez SSH. Sprawdź host, port i sieć.',
      sshErrAuth:
        'Uwierzytelnianie SSH nie powiodło się. Wczytaj klucz do ssh-agent (ssh-add) lub ustaw IdentityFile w ~/.ssh/config — OpenAmer uruchamia ssh nieinteraktywnie.',
      sshErrHostKey:
        'Klucz hosta ZMIENIŁ SIĘ od ostatniego połączenia. Sprawdź, czy to oczekiwane, a następnie uruchom ssh-keygen -R <host> i połącz ponownie.',
      sshErrNotInstalled:
        'OpenAmer nie jest zainstalowany na zdalnym hoście. Zainstaluj go tam (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) lub ustaw ścieżkę OpenAmer.',
      sshErrPlatform:
        'Nieobsługiwana platforma zdalna. Tryb SSH OpenAmer Desktop obsługuje zdalne hosty Linux, macOS i Windows.',
      sshErrTimeout: 'Połączenie SSH przekroczyło limit czasu. Host może być nieosiągalny lub uśpiony.',
      sshErrUpdateRequired: 'Zaktualizuj OpenAmer na zdalnym hoście przed połączeniem przez Desktop SSH.',
      sshErrUnknown: 'Połączenie SSH nie powiodło się.'
    },
    keys: {
      loading: 'Ładowanie kluczy API i danych uwierzytelniających...',
      failedLoad: 'Nie udało się załadować kluczy API',
      empty: 'W tej kategorii nic nie skonfigurowano.'
    },
    mcp: {
      loading: 'Ładowanie serwerów MCP...',
      failedLoad: 'Nie udało się załadować konfiguracji MCP',
      nameRequiredTitle: 'Nazwa wymagana',
      nameRequiredMessage: 'Nadaj temu serwerowi MCP klucz konfiguracyjny.',
      objectRequired: 'Konfiguracja serwera musi być obiektem JSON',
      invalidJson: 'Nieprawidłowy JSON MCP',
      saveFailed: 'Zapis nie powiódł się',
      removeFailed: 'Usuwanie nie powiodło się',
      gatewayUnavailableTitle: 'Brama niedostępna',
      gatewayUnavailableMessage: 'Połącz ponownie bramę przed przeładowaniem MCP.',
      reloadedTitle: 'Narzędzia MCP przeładowane',
      reloadedMessage: 'Nowe schematy narzędzi obowiązują od kolejnych tur.',
      reloadFailed: 'Przeładowanie MCP nie powiodło się',
      savedTitle: 'Serwer MCP zapisany',
      savedMessage: name => `${name} obowiązuje po przeładowaniu MCP.`,
      newServer: 'Nowy serwer',
      reload: 'Przeładuj MCP',
      reloading: 'Przeładowywanie...',
      emptyTitle: 'Brak serwerów MCP',
      emptyDesc: 'Dodaj serwer stdio lub HTTP, aby udostępnić narzędzia MCP.',
      disabled: 'wyłączony',
      editServer: 'Edytuj serwer',
      name: 'Nazwa',
      serverJson: 'Serwer JSON',
      remove: 'Usuń',
      saveServer: 'Zapisz serwer',
      test: 'Testuj połączenie',
      testing: 'Testowanie...',
      testOk: count => `Connected — ${count} tool${count === 1 ? 'narzędzie' : 'narzędzia'} available`,
      testFailed: 'Połączenie nieudane',
      enableServer: name => `Włącz ${name}`,
      disableServer: name => `Wyłącz ${name}`,
      serverEnabled: name => `${name} włączone — dotyczy nowych sesji.`,
      serverDisabled: name => `${name} wyłączone — dotyczy nowych sesji.`,
      toggleFailed: name => `Nie udało się przełączyć ${name}`,
      tabServers: 'Serwery',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ładowanie katalogu MCP...',
      catalogLoadFailed: 'Nie udało się załadować katalogu MCP',
      catalogEmpty: 'Brak wpisów w katalogu.',
      catalogInstalled: 'Zainstalowane',
      catalogEnabled: 'Włączone',
      catalogNeedsInstall: 'Wymaga kompilacji',
      catalogInstall: 'Zainstaluj',
      catalogInstalling: 'Instalowanie...',
      catalogInstallStarted: name => `Instalowanie ${name}... zostanie zastosowane do nowych sesji po zakończeniu.`,
      catalogInstallFailed: name => `Nie udało się zainstalować ${name}`,
      catalogEnvPrompt: name => `${name} wymaga danych logowania`,
      catalogEnvRequired: 'Uzupełnij wymagane wartości przed instalacją.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} włączone`,
      statusConnecting: 'Łączenie…',
      statusNeedsAuth: 'Wymaga uwierzytelnienia',
      statusError: 'Błąd',
      statusOff: 'Wyłączone',
      allServers: 'Wszystkie serwery',
      authenticatedTitle: 'Uwierzytelniono',
      authenticatedMessage: (server, count) => `${server}: ${count} narzędzi`,
      waitingForBrowser: 'Oczekiwanie na przeglądarkę…',
      authenticate: 'Uwierzytelnij',
      unsavedConnect: 'Niezapisane — zapisz mcp.json, aby połączyć.',
      enableTool: tool => `Włącz ${tool}`,
      disableTool: tool => `Wyłącz ${tool}`,
      noOutput: 'Brak danych wyjściowych.'
    },
    model: {
      loading: 'Ładowanie konfiguracji modelu...',
      appliesDesc: 'Dotyczy nowych sesji. Użyj selektora modeli w edytorze, aby w locie przełączyć aktywny czat.',
      provider: 'Dostawca',
      model: 'Model',
      applying: 'Stosowanie...',
      defaultsLabel: 'Domyślne',
      reasoning: 'Rozumowanie',
      reasoningOff: 'Wył.',
      defaultsFailed: 'Nie udało się zapisać domyślnych ustawień modelu',
      auxiliaryTitle: 'Modele pomocnicze',
      resetAllToMain: 'Przywróć wszystkie do głównego',
      auxiliaryDesc:
        'Zadania pomocnicze domyślnie działają na modelu głównym. Przypisz dedykowany model do dowolnego zadania, aby to zmienić.',
      setToMain: 'Ustaw na główny',
      change: 'Zmień',
      autoUseMain: 'auto · użyj modelu głównego',
      providerDefault: '(domyślny dostawcy)',
      fallbackAdd: 'Dodaj zapasowy',
      fallbackEmpty: 'Brak modeli zapasowych — używany jest model domyślny, chyba że zawiedzie.',
      notInCatalog: 'nie ma na liście modeli tego dostawcy — wywołania mogą przejść na model zapasowy.',
      tasks: {
        vision: {
          label: 'Wizja',
          hint: 'Analiza obrazów'
        },
        web_extract: {
          label: 'Ekstrakcja z sieci',
          hint: 'Streszczanie stron'
        },
        compression: {
          label: 'Kompresja',
          hint: 'Kompaktowanie kontekstu'
        },
        skills_hub: {
          label: 'Centrum umiejętności',
          hint: 'Wyszukiwanie umiejętności'
        },
        approval: {
          label: 'Zatwierdzanie',
          hint: 'Inteligentne autozatwierdzanie'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routing narzędzi MCP'
        },
        title_generation: {
          label: 'Generowanie tytułów',
          hint: 'Tytuły sesji'
        },
        curator: {
          label: 'Kurator',
          hint: 'Przegląd użycia umiejętności'
        }
      },
      moaDesc:
        'Skonfiguruj nazwane presety, które pojawiają się jako modele w dostawcy Mixture of Agents. Agregator jest modelem działającym — wykonuje każdy krok pętli narzędziowej, a większość kosztu przebiegu jest rozliczana u jego dostawcy.',
      staleAux: (count, names, provider) =>
        `${count} zadanie pomocnicze${count === 1 ? '' : 's'} (${names}) nadal działa na ${provider}, a nie na twoim głównym modelu.`,
      otherProviders: 'inni dostawcy',
      setDefault: 'Ustaw jako domyślny',
      addPreset: 'Dodaj preset',
      addReference: 'Dodaj model referencyjny',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Połącz konto',
      haveApiKey: 'Masz klucz API?',
      intro:
        'Zaloguj się przez subskrypcję — bez kopiowania klucza API. OpenAmer przeprowadzi logowanie w przeglądarce za Ciebie, tutaj w aplikacji.',
      connected: 'Połączono',
      collapse: 'Zwiń',
      connectAnother: 'Połącz z innym dostawcą',
      otherProviders: 'Inni dostawcy',
      disconnect: 'Rozłącz',
      disconnectInTerminal: 'Rozłącz (uruchamia polecenie usunięcia w terminalu)',
      removeConfirm: provider => `Usunąć ${provider}?`,
      removeExternalGeneric: provider => `${provider} jest zarządzany przez własne CLI — usuń go tam.`,
      removeKeyManaged: provider => `${provider} jest konfigurowany za pomocą klucza API. Usuń go z Kluczy API.`,
      removeTerminalConfirm: (provider, command) =>
        `Rozłączyć ${provider}? Uruchomi to "${command}" w terminalu, aby wyczyścić poświadczenia.`,
      removeTerminalRunning: provider => `Uruchamianie rozłączenia ${provider} w terminalu…`,
      removedTitle: 'Konto usunięte',
      removedMessage: provider => `Usunięto ${provider}`,
      failedRemove: provider => `Nie udało się usunąć ${provider}`,
      noProviderKeys: 'Brak dostępnych kluczy API dostawców.',
      searchKeys: 'Szukaj dostawców…',
      noKeysMatch: 'Brak dostawców pasujących do wyszukiwania.',
      localEndpoint: {
        title: 'Lokalny / niestandardowy punkt końcowy',
        description: 'Wskaż OpenAmer dowolny punkt końcowy zgodny z OpenAI (Zyphra, vLLM, llama.cpp, Ollama itd.).'
      },
      loading: 'Wczytywanie dostawców...'
    },
    sessions: {
      loading: 'Wczytywanie zarchiwizowanych sesji…',
      archivedTitle: 'Zarchiwizowane sesje',
      archivedIntro:
        'Zarchiwizowane czaty są ukryte na pasku bocznym, ale zachowują wszystkie wiadomości. Ctrl/⌘-kliknij czat na pasku bocznym, aby go zarchiwizować.',
      emptyArchivedTitle: 'Nic nie zarchiwizowano',
      emptyArchivedDesc: 'Zarchiwizuj czat, aby ukryć go tutaj.',
      unarchive: 'Przywróć z archiwum',
      deletePermanently: 'Usuń trwale',
      messages: count => `${count} ${count === 1 ? 'wiadomość' : 'wiadomości'}`,
      restored: 'Przywrócono',
      deleteConfirm: title => `Trwale usunąć „${title}”? Tej operacji nie można cofnąć.`,
      autoArchiveTitle: 'Automatycznie archiwizuj nieaktywne czaty',
      autoArchiveDesc:
        'Automatycznie archiwizuj czaty, których dawno nie używałeś. Przypięte czaty nigdy nie są archiwizowane i nic nie jest usuwane — zarchiwizowane czaty po prostu trafiają tutaj.',
      autoArchiveDaysLabel: 'Archiwizuj po',
      autoArchiveDaysUnit: 'dniach bez aktywności',
      autoArchiveFailed: 'Nie udało się zaktualizować automatycznego archiwizowania',
      defaultDirTitle: 'Domyślny katalog projektu',
      defaultDirDesc:
        'Nowe sesje rozpoczynają się w tym folderze, chyba że wybierzesz inny. Pozostaw nieustawione, aby użyć katalogu domowego.',
      defaultDirUpdated:
        'Zaktualizowano domyślny katalog projektu — rozpocznij nowy czat (Ctrl/⌘+N), aby zmiana zaczęła obowiązywać',
      defaultsTo: label => `Domyślnie: ${label}.`,
      change: 'Zmień',
      choose: 'Wybierz',
      clear: 'Wyczyść',
      notSet: 'Nie ustawiono',
      failedLoad: 'Nie udało się wczytać zarchiwizowanych sesji',
      unarchiveFailed: 'Nie udało się przywrócić z archiwum',
      deleteFailed: 'Nie udało się usunąć',
      updateDirFailed: 'Nie udało się zaktualizować domyślnego katalogu',
      clearDirFailed: 'Nie udało się wyczyścić domyślnego katalogu'
    },
    toolsets: {
      loadingConfig: 'Ładowanie konfiguracji',
      savedTitle: 'Zapisano poświadczenie',
      savedMessage: key => `${key} zaktualizowano.`,
      removedTitle: 'Usunięto poświadczenie',
      removedMessage: key => `${key} usunięto.`,
      failedSave: key => `Nie udało się zapisać ${key}`,
      failedRemove: key => `Nie udało się usunąć ${key}`,
      failedReveal: key => `Nie udało się ujawnić ${key}`,
      removeConfirm: key => `Usunąć ${key} z .env?`,
      set: 'Ustawiono',
      notSet: 'Nie ustawiono',
      selectedTitle: 'Wybrano dostawcę',
      selectedMessage: provider => `${provider} jest teraz aktywny.`,
      failedSelect: provider => `Nie udało się wybrać ${provider}`,
      failedLoad: 'Nie udało się załadować konfiguracji narzędzia',
      noProviderOptions:
        'Ten zestaw narzędzi nie ma opcji dostawcy — włącz go, a będzie działać z bieżącą konfiguracją.',
      noProviders: 'Obecnie dla tego zestawu narzędzi nie ma dostępnych dostawców.',
      ready: 'Gotowe',
      needsSignIn: 'Wymaga logowania',
      needsSetup: 'Wymaga konfiguracji',
      openamerIncluded: 'W zestawie z subskrypcją OpenAmer — zaloguj się do OpenAmer Portal, aby aktywować.',
      openamerAuthNeededTitle: 'Zaloguj się do OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} zapisano, ale nie aktywuje się, dopóki nie zalogujesz się do OpenAmer Portal.`,
      openamerAuthSignIn: 'Zaloguj się',
      openamerAuthDoneTitle: 'Połączono z OpenAmer Portal',
      openamerAuthDoneMessage: 'Twoje backendy subskrypcji są teraz aktywne.',
      openamerAuthFailed: 'Logowanie do OpenAmer Portal nie zostało ukończone',
      noApiKeyRequired: 'Klucz API nie jest wymagany.',
      postSetupHint: step =>
        `Ten backend wymaga jednorazowej instalacji (${step}). Działa na tej maszynie — może zająć kilka minut.`,
      postSetupInstalledHint: 'Zainstalowano. Uruchom konfigurację ponownie tylko, jeśli coś nie działa.',
      postSetupRun: 'Uruchom konfigurację',
      postSetupRerun: 'Uruchom konfigurację ponownie',
      postSetupInstalled: 'Zainstalowano',
      postSetupRunning: 'Instalowanie…',
      postSetupStarting: 'Uruchamianie…',
      postSetupCompleteTitle: 'Konfiguracja ukończona',
      postSetupCompleteMessage: step => `${step} zainstalowano.`,
      postSetupErrorTitle: 'Konfiguracja zakończona z błędami',
      postSetupErrorMessage: step => `Sprawdź log ${step}.`,
      postSetupFailed: step => `Nie udało się uruchomić konfiguracji ${step}`,
      webSearchActive: backend => `Wyszukiwanie: ${backend}`,
      webExtractActive: backend => `Ekstrakcja: ${backend}`,
      webCapabilityUnset: 'nie ustawiono',
      webUseForSearch: 'Użyj do wyszukiwania',
      webUseForExtract: 'Użyj do ekstrakcji',
      webUsedForSearch: 'Backend wyszukiwania',
      webUsedForExtract: 'Backend ekstrakcji',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} obsługuje teraz sieć ${capability}.`,
      failedSelectCapability: provider => `Nie udało się ustawić ${provider}`,
      loadingModels: 'Ładowanie katalogu modeli...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modele'}`,
      modelInUse: 'W użyciu',
      modelDefault: 'domyślny',
      modelInactiveHint: 'Najpierw wybierz ten backend, aby zmienić jego model.',
      modelSelectedTitle: 'Wybrano model',
      modelSelectedMessage: model => `${model} dotyczy nowych sesji.`,
      failedSelectModel: model => `Nie udało się wybrać ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend wykonawczy',
        loading: 'Sprawdzanie backendów wykonawczych…',
        failedLoad: 'Nie udało się załadować backendów terminala',
        ready: 'Gotowy',
        needsSetup: 'Wymaga konfiguracji',
        unavailable: 'Niedostępny',
        inUse: 'W użyciu',
        selectedTitle: 'Wybrano backend',
        selectedMessage: backend => `Polecenia terminala są teraz uruchamiane przez ${backend}. Dotyczy nowych sesji.`,
        failedSelect: backend => `Nie udało się wybrać ${backend}`,
        needsSetupHint:
          'Możesz teraz wybrać ten backend — polecenia będą kończyć się błędem, dopóki konfiguracja nie zostanie ukończona.'
      }
    },
    customEndpoints: {
      title: 'Niestandardowe punkty końcowe',
      delete: 'Usuń punkt końcowy',
      emptyTitle: 'Brak niestandardowych punktów końcowych',
      emptyDesc: 'Dodaj poniżej punkt końcowy zgodny z OpenAI.',
      providerId: 'ID dostawcy',
      endpointUrl: 'URL punktu końcowego',
      defaultModel: 'Domyślny model',
      apiKey: 'Klucz API',
      useForNewChats: 'Używaj w nowych czatach',
      discover: 'Wykryj modele',
      newEndpoint: 'Nowy punkt końcowy'
    },
    computerUse: {
      checking: 'Sprawdzanie stanu funkcji Korzystanie z komputera…',
      installHint: 'Zainstaluj poniżej backend cua-driver, aby sterować tą maszyną.',
      screenRecording: 'Nagrywanie ekranu',
      driverHealth: 'Stan sterownika',
      ready: 'Funkcja Korzystanie z komputera jest gotowa. Poproś agenta, aby przechwycił aplikację i klikał w niej.'
    },
    uninstall: {
      dangerZone: 'Strefa niebezpieczna',
      confirm: 'Potwierdź odinstalowanie',
      action: 'Odinstaluj OpenAmer',
      guiTitle: 'Odinstaluj tylko Chat GUI',
      guiDesc: 'Usuń tę aplikację desktopową. Agent OpenAmer, twoja konfiguracja i czaty pozostaną.',
      guiConsequence: 'aplikacja desktopowa Chat GUI (ta aplikacja i jej dane)',
      liteTitle: 'Odinstaluj GUI + agenta, zachowaj moje dane',
      liteDesc:
        'Usuń aplikację i agenta OpenAmer, ale zachowaj konfigurację, czaty i sekrety na wypadek przyszłej ponownej instalacji.',
      liteConsequence: 'Chat GUI i agent OpenAmer (konfiguracja, czaty i sekrety zostaną zachowane)',
      fullTitle: 'Odinstaluj wszystko',
      fullDesc:
        'Usuń aplikację, agenta i wszystkie dane użytkownika - konfigurację, czaty, zaplanowane zadania, sekrety, logi.',
      fullConsequence: 'WSZYSTKO - Chat GUI, agent OpenAmer oraz cała konfiguracja, czaty, sekrety i logi'
    },
    billingUi: {
      threshold: 'Próg',
      thresholdAria: 'Próg automatycznego uzupełniania',
      reloadTo: 'Uzupełnij do',
      reloadToAria: 'Kwota automatycznego uzupełniania',
      turnOffQuestion: 'Wyłączyć automatyczne uzupełnianie?',
      turnOff: 'Wyłącz',
      disable: 'Wyłącz',
      openVerification: 'Otwórz stronę weryfikacji',
      dismiss: 'Odrzuć',
      waiting: 'Oczekiwanie na link weryfikacyjny…',
      verifyToContinue: 'Zweryfikuj, aby kontynuować',
      openPortal: 'Otwórz portal',
      currentPlan: 'Obecny plan',
      scheduled: 'Zaplanowano',
      downgrade: 'Obniż plan',
      backToBilling: 'Powrót do rozliczeń',
      plans: 'Plany',
      noPlans: 'Brak dostępnych planów do zmiany.',
      tryAgain: 'Spróbuj ponownie'
    },
    memoryProvider: {
      loadFailed: error => `Nie udało się wczytać ustawień dostawcy pamięci: ${error}`,
      retry: 'Ponów',
      loading: 'Wczytywanie ustawień dostawcy pamięci...',
      settingsTitle: label => `Ustawienia ${label}`,
      pillSet: label => `${label} ustawiono`,
      pillUnset: label => `${label} nie ustawiono`,
      fullConfig: 'Pełna konfiguracja…'
    }
  },
  skills: {
    tabSkills: 'Umiejętności',
    tabToolsets: 'Narzędzia',
    tabMcp: 'MCP',
    tabHub: 'Przeglądaj Hub',
    all: 'Wszystkie',
    searchSkills: 'Szukaj umiejętności...',
    searchToolsets: 'Szukaj narzędzi...',
    refresh: 'Odśwież umiejętności',
    refreshing: 'Odświeżanie umiejętności',
    loading: 'Ładowanie możliwości...',
    noSkillsTitle: 'Nie znaleziono umiejętności',
    noSkillsDesc: 'Spróbuj szerszego wyszukiwania lub innej kategorii.',
    noToolsetsTitle: 'Nie znaleziono zestawów narzędzi',
    noToolsetsDesc: 'Spróbuj szerszego zapytania.',
    noDescription: 'Brak opisu.',
    configured: 'Skonfigurowano',
    needsKeys: 'Wymaga kluczy',
    visionModelHint:
      'Funkcja wizji korzysta z konfiguracji modelu pomocniczego — model obsługujący obrazy jest wybierany tam, a nie tutaj dla każdego dostawcy.',
    visionModelLink: 'Wybierz model wizji w Ustawienia → Modele',
    toolsetsEnabled: (enabled, total) => `Włączono ${enabled}/${total} zestawów narzędzi`,
    configureToolset: label => `Skonfiguruj ${label}`,
    toggleToolset: label => `Przełącz zestaw narzędzi ${label}`,
    skillsLoadFailed: 'Nie udało się wczytać umiejętności',
    toolsetsRefreshFailed: 'Nie udało się odświeżyć zestawów narzędzi',
    skillEnabled: 'Umiejętność włączona',
    skillDisabled: 'Umiejętność wyłączona',
    toolsetEnabled: 'Zestaw narzędzi włączony',
    toolsetDisabled: 'Zestaw narzędzi wyłączony',
    appliesToNewSessions: name => `${name} dotyczy nowych sesji.`,
    failedToUpdate: name => `Nie udało się zaktualizować ${name}`,
    sortMostUsed: 'Najczęściej używane',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Najczęściej używane',
    sortLeastUsedAsc: '↑ Najrzadziej używane',
    enableAll: 'Włącz wszystkie',
    disableAll: 'Wyłącz wszystkie',
    disableUnused: 'Wyłącz nieużywane',
    bulkUpdated: count => `Updated ${count} ${count === 1 ? 'element' : 'elementy'} for new sessions.`,
    bulkNoChange: 'Brak zmian.',
    usageCount: count => `użyto ${count}×`,
    provenance: {
      agent: 'Nauczone',
      bundled: 'Wbudowane',
      hub: 'Centrum'
    },
    emptyNoneFound: noun => `Nie znaleziono ${noun}`,
    emptyNothingMatches: query => `Brak dopasowań do „${query}”.`,
    emptyNoneAvailable: noun => `Nie ma jeszcze ${noun}.`,
    changesApplyNewSessions: 'Zmiany dotyczą nowych sesji.',
    skillUpdated: 'Zaktualizowano umiejętność',
    edit: 'Edytuj',
    archive: 'Archiwizuj',
    skillArchivedTitle: 'Umiejętność zarchiwizowana',
    skillArchivedMessage: 'Można przywrócić przez openamer curator restore.',
    hub: {
      searchPlaceholder: 'Przeszukaj centrum umiejętności',
      search: 'Szukaj',
      searching: 'Wyszukiwanie...',
      connectingHubs: 'Łączenie z centrami umiejętności...',
      connectedHubs: 'Połączone centra:',
      featured: 'Polecane umiejętności',
      landingHint:
        'Przeszukaj centrum, aby przeglądać umiejętności do zainstalowania z oficjalnego indeksu, GitHub i źródeł społeczności.',
      noResults: 'Nie znaleziono pasujących umiejętności w centrum.',
      resultCount: (count, ms) =>
        `${count} result${count === 1 ? 'wynik' : 'wyniki'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Przekroczono limit czasu: ${sources}`,
      installed: 'Zainstalowano',
      install: 'Zainstaluj',
      installing: 'Instalowanie...',
      uninstall: 'Odinstaluj',
      uninstalling: 'Odinstalowywanie...',
      updateAll: 'Zaktualizuj zainstalowane',
      updating: 'Aktualizowanie...',
      preview: 'Podgląd',
      scan: 'Skanuj',
      scanning: 'Skanowanie...',
      close: 'Zamknij',
      files: 'Pliki',
      noReadme: 'Ta umiejętność nie ma podglądu SKILL.md.',
      trust: {
        builtin: 'wbudowana',
        trusted: 'zaufana',
        community: 'społecznościowa'
      },
      verdictSafe: 'Bezpieczna',
      verdictCaution: 'Ostrożnie',
      verdictDangerous: 'Niebezpieczna',
      policyAllow: 'Instalacja dozwolona',
      policyAsk: 'Sprawdź przed instalacją',
      policyBlock: 'Instalacja zablokowana przez politykę',
      findings: count => `${count} finding${count === 1 ? 'znalezisko' : 'znaleziska'}`,
      noFindings: 'Brak problemów bezpieczeństwa.',
      installStarted: name => `Instalowanie ${name}...`,
      uninstallStarted: name => `Odinstalowywanie ${name}...`,
      updateStarted: 'Aktualizowanie zainstalowanych umiejętności...',
      actionFailed: 'Akcja umiejętności nie powiodła się',
      actionLog: 'Dziennik akcji',
      loadFailed: 'Nie udało się załadować centrum umiejętności',
      previewFailed: 'Nie udało się wyświetlić podglądu umiejętności',
      scanFailed: 'Skanowanie bezpieczeństwa nie powiodło się',
      searchFailed: 'Wyszukiwanie w Hubie nie powiodło się'
    },
    tabPlugins: 'Wtyczki',
    searchPlugins: 'Szukaj wtyczek...',
    pluginsCount: n => `${n} wtyczek`,
    pluginsEmptyTitle: 'Nie znaleziono wtyczek',
    pluginsEmptyDesc:
      'Zainstaluj jedną z repozytorium Git powyżej — wtyczki agenta pozostają nieaktywne do momentu włączenia.',
    pluginsNoMatch: 'Brak wtyczek pasujących do wyszukiwania',
    pluginsLoadFailed: 'Nie udało się załadować wtyczek',
    pluginsInstall: 'Zainstaluj',
    pluginsInstallOk: name => `Wtyczka „${name}” została zainstalowana`,
    pluginsInstallFailed: 'Instalacja nie powiodła się',
    pluginsInstallPlaceholder: 'właściciel/repo lub https://github.com/właściciel/repo',
    pluginsRescan: 'Skanuj ponownie',
    pluginsRescanFailed: 'Ponowne skanowanie nie powiodło się',
    pluginsStatusDisabled: 'wyłączona',
    pluginsStatusEnabled: 'włączona',
    pluginsSearchFailed: 'Wyszukiwanie w GitHub nie powiodło się',
    pluginsDiscoverAction: query => `Szukaj w GitHub: „${query}”`,
    pluginsDiscoverResults: (n, query) => `${n} repozytoriów z tematem openamer-plugin dla "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nic w GitHub dla „${query}” — wyszukiwanie znajduje tylko repozytoria z tematem openamer-plugin, a nieautoryzowane wyszukiwanie w GitHub ma limity zapytań. Zainstaluj dokładne repozytorium właściciel/repo powyżej.`,
    pluginsStatusInactive: 'nieaktywna',
    pluginsToggleFailed: 'Nie udało się zmienić stanu wtyczki'
  },
  starmap: {
    title: 'Graf pamięci',
    subtitle: (nodes, clusters) => `${nodes} umiejętności w ${clusters} kategoriach`,
    close: 'Zamknij graf pamięci',
    refresh: 'Odśwież',
    memory: 'Pamięć',
    filterAll: 'Wszystkie',
    filterUsed: 'Użyte',
    filterLearned: 'Nabyte',
    viewGraph: 'Graf',
    loadFailed: 'Nie udało się załadować grafu pamięci',
    loading: 'Ładowanie…',
    emptyTitle: 'Nic jeszcze nie nabyto',
    emptyDesc: 'W miarę jak OpenAmer buduje umiejętności i wspomnienia dla Twojej pracy, pojawią się one tutaj.',
    share: 'Udostępnij mapę',
    shareHint:
      'Skopiuj kod, aby udostępnić tę mapę, lub wklej kod, aby ją załadować. Zawiera on tylko układ, a nie treść pamięci ani umiejętności.',
    shareTitle: 'Importuj / eksportuj mapę',
    sharePlaceholder: 'Wklej kod mapy…',
    copy: 'Kopiuj kod mapy',
    copied: 'Skopiowano!',
    importMap: 'Importuj mapę',
    importBtn: 'Ładuj',
    importEmpty: 'Wklej kod mapy, aby ją załadować.',
    importSuccess: nodes => `Loaded a map with ${nodes} ${nodes === 1 ? 'węzeł' : 'węzły'}.`,
    importedBadge: 'zaimportowana mapa',
    resetToMine: 'Powrót do mojej mapy'
  },
  agents: {
    close: 'Zamknij agentów',
    title: 'Drzewo uruchomień',
    subtitle: 'Aktywność podagentów na żywo w bieżącej turze.',
    emptyTitle: 'Brak aktywnych podagentów',
    emptyDesc: 'Gdy tura deleguje pracę, agenci podrzędni strumieniują tu swoje postępy.',
    running: 'W toku',
    failed: 'Niepowodzenie',
    done: 'Gotowe',
    streaming: 'Strumieniowanie',
    files: 'Pliki',
    moreFiles: count => `+${count} więcej plików`,
    delegation: index => `Delegowanie ${index}`,
    workers: count => `${count} pracowników`,
    workersActive: count => `${count} aktywnych`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenci'}`,
    activeCount: count => `${count} aktywne`,
    failedCount: count => `${count} nieudane`,
    toolsCount: count => `${count} narzędzia`,
    filesCount: count => `${count} pliki`,
    updatedAgo: age => `zaktualizowano ${age}`,
    ageNow: 'teraz',
    ageSeconds: seconds => `${seconds} s temu`,
    ageMinutes: minutes => `${minutes} min temu`,
    ageHours: hours => `${hours} godz. temu`,
    ageDays: days => `${days} dni temu`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokenów`
  },
  commandCenter: {
    close: 'Zamknij centrum poleceń',
    paletteTitle: 'Paleta poleceń',
    back: 'Wstecz',
    searchPlaceholder: 'Szukaj sesji, widoków i akcji',
    goTo: 'Przejdź do',
    goToSession: 'Przejdź do sesji',
    branches: 'Gałęzie',
    commands: 'Polecenia',
    startInBranch: branch => `Nowa rozmowa w ${branch}`,
    commandCenter: 'Centrum poleceń',
    appearance: 'Wygląd',
    settings: 'Ustawienia',
    changeTheme: 'Zmień motyw',
    changeColorMode: 'Zmień tryb kolorów…',
    pets: {
      title: 'Zwierzaki',
      placeholder: 'Szukaj zwierzaków…',
      loading: 'Ładowanie galerii petdex…',
      error: 'Nie można połączyć się z galerią petdex.',
      staleBackend: 'Uruchom ponownie OpenAmer, aby korzystać ze zwierzaków — backend jest starszy niż ta funkcja.',
      empty: 'Brak pasujących zwierzaków.',
      turnOff: 'Wyłącz',
      turnOn: 'Włącz',
      installed: 'Zainstalowany',
      generatedTag: 'Wygenerowany',
      adoptFailed: 'Nie udało się adoptować tego zwierzaka.',
      toggleFailed: 'Nie udało się przełączyć zwierzaka.',
      noneAvailable: 'Brak dostępnych zwierzaków — wybierz jeden poniżej, aby zainstalować.'
    },
    generatePet: {
      title: 'Wygeneruj zwierzaka',
      placeholder: 'Opisz zwierzaka, aby wygenerować…',
      promptHint: 'Wpisz opis i naciśnij Enter, aby utworzyć cztery warianty wyglądu.',
      readyHint: 'Naciśnij Enter, aby na podstawie opisu utworzyć cztery warianty wyglądu.',
      generate: 'Generuj',
      generating: 'Generowanie…',
      retry: 'Ponów',
      hatch: 'Wykluj',
      spawning: 'Tworzenie…',
      hatching: 'Wykluwanie zwierzaka…',
      hatchingSub: 'Ożywianie…',
      hatched: 'Wykluło się!',
      hatchRow: (_state, done, total) => `Szkicowanie klatki ${done} z ${total}…`,
      hatchComposing: 'Składanie w całość…',
      hatchSaving: 'Prawie gotowe…',
      namePlaceholder: 'Nazwij zwierzaka',
      staleBackend: 'Zaktualizuj OpenAmer, aby generować zwierzaki.',
      backgroundHint: 'Możesz to zamknąć — OpenAmer powiadomi Cię po zakończeniu.',
      slowProviderHint: 'To może potrwać kilka minut',
      remix: 'Remiks',
      remixConfirmTitle: 'Remiksować ten wygląd?',
      remixConfirmBody: 'To tworzy nowy zestaw wersji roboczych na podstawie tej. Może to potrwać kilka minut.',
      genericError: 'Generowanie nie powiodło się — spróbuj ponownie lub wybierz sugestię.',
      referenceImageTooLarge: 'Obraz referencyjny jest za duży. Użyj obrazu mniejszego niż 16 MB.',
      referenceImageInvalid: 'Nie można odczytać tego obrazu referencyjnego. Użyj PNG, JPG, WebP lub GIF.',
      adopt: 'Przyjmij',
      startOver: 'Zacznij od nowa'
    },
    installTheme: {
      title: 'Zainstaluj motyw…',
      pageTitle: 'Zainstaluj motyw',
      placeholder: 'Przeszukaj VS Code Marketplace...',
      loading: 'Wyszukiwanie w Marketplace...',
      error: 'Nie można połączyć się z Marketplace.',
      empty: 'Brak pasujących motywów.',
      install: 'Zainstaluj',
      installing: 'Instalowanie...',
      installed: 'Zainstalowano',
      installs: count => `${count} instalacji`
    },
    settingsFields: 'Pola ustawień',
    mcpServers: 'Serwery MCP',
    archivedChats: 'Zarchiwizowane czaty',
    sections: {
      maintenance: 'Konserwacja',
      sessions: 'Sesje',
      system: 'System',
      usage: 'Użycie'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostyka, kopie zapasowe, kurator i dane pamięci',
      sessions: 'Wyszukuj sesje i zarządzaj nimi',
      system: 'Status, logi i działania systemowe',
      usage: 'Aktywność tokenów, kosztów i umiejętności w czasie'
    },
    nav: {
      newChat: {
        title: 'Nowa sesja',
        detail: 'Rozpocznij nową sesję'
      },
      settings: {
        title: 'Ustawienia',
        detail: 'Konfiguruj OpenAmer desktop'
      },
      skills: {
        title: 'Możliwości',
        detail: 'Umiejętności, narzędzia i serwery MCP'
      },
      messaging: {
        title: 'Komunikacja',
        detail: 'Skonfiguruj Telegram, Slack, Discord i inne'
      },
      artifacts: {
        title: 'Artefakty',
        detail: 'Przeglądaj wygenerowane wyniki'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesji',
        detail: 'Wyszukuj, przypinaj i zarządzaj sesjami'
      },
      system: {
        title: 'Panel systemowy',
        detail: 'Status bramy, logi, restart/aktualizacja'
      },
      usage: {
        title: 'Panel użycia',
        detail: 'Aktywność tokenów, kosztów i umiejętności'
      }
    },
    providerNavigate: 'Nawigacja',
    providerSessions: 'Sesje',
    refresh: 'Odśwież',
    refreshing: 'Odświeżanie...',
    noResults: 'Nie znaleziono pasujących wyników.',
    pinSession: 'Przypnij sesję',
    unpinSession: 'Odepnij sesję',
    exportSession: 'Eksportuj sesję',
    deleteSession: 'Usuń sesję',
    noSessions: 'Brak sesji.',
    gatewayRunning: 'Brama wiadomości działa',
    gatewayStopped: 'Brama wiadomości zatrzymana',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktywne sesje ${count}`,
    restartGateway: 'Uruchom ponownie bramę',
    gatewayRestartFailed: 'Ponowne uruchomienie bramy nie powiodło się.',
    updateOpenAmer: 'Zaktualizuj OpenAmer',
    actionRunning: 'działa',
    actionDone: 'gotowe',
    actionFailed: 'niepowodzenie',
    actionStartedWaiting: 'Akcja rozpoczęta, oczekiwanie na status...',
    loadingStatus: 'Ładowanie statusu...',
    recentLogs: 'Ostatnie logi',
    noLogs: 'Nie wczytano jeszcze logów.',
    days: count => `${count}d`,
    statSessions: 'Sesje',
    statApiCalls: 'Wywołania API',
    statTokens: 'Tokeny wej./wyj.',
    statCost: 'Szac. koszt',
    actualCost: cost => `faktyczny ${cost}`,
    loadingUsage: 'Ładowanie użycia...',
    noUsage: period => `Brak użycia w ciągu ostatnich ${period} dni.`,
    retry: 'Ponów',
    dailyTokens: 'Dzienne tokeny',
    input: 'wejście',
    output: 'wyjście',
    noDailyActivity: 'Brak dziennej aktywności.',
    topModels: 'Najlepsze modele',
    noModelUsage: 'Jeszcze nie użyto modeli.',
    topSkills: 'Najlepsze umiejętności',
    noSkillActivity: 'Brak aktywności umiejętności.',
    actions: count => `${count} akcji`,
    logFile: 'Plik logu',
    logLevel: 'Poziom',
    logSearchPlaceholder: 'Filtruj wpisy logu...',
    maintenance: {
      runOps: 'Diagnostyka',
      doctor: 'Uruchom diagnostykę',
      doctorDesc: 'Sprawdź kondycję instalacji, konfiguracji i dostawców',
      securityAudit: 'Audyt bezpieczeństwa',
      securityAuditDesc: 'Skanuj konfigurację i umiejętności pod kątem ryzykownych ustawień',
      backup: 'Utwórz kopię zapasową',
      backupDesc: 'Spakuj konfigurację, pamięci, umiejętności i sesje',
      debugShare: 'Udostępnianie debugowania',
      debugShareDesc:
        'Prześlij zanonimizowany raport + logi, otrzymaj linki do udostępnienia (automatyczne usunięcie po 6 godz.)',
      debugShareRunning: 'Przesyłanie raportu debugowania...',
      debugShareLinks: 'Linki udostępniania',
      debugShareFailed: 'Udostępnianie debugowania nie powiodło się',
      copyLink: 'Kopiuj link',
      linkCopied: 'Skopiowano link',
      curator: 'Kurator umiejętności',
      curatorDesc: 'Przegląd w tle, który archiwizuje nieaktualne umiejętności utworzone przez agenta',
      curatorPaused: 'Wstrzymano',
      curatorActive: 'Aktywne',
      curatorDisabled: 'Wyłączone',
      curatorLastRun: when => `Ostatnie uruchomienie ${when}`,
      curatorNeverRan: 'Nigdy nie uruchomiono',
      pause: 'Wstrzymaj',
      resume: 'Wznów',
      runNow: 'Uruchom teraz',
      memoryData: 'Dane pamięci',
      memoryDataDesc: 'Wbudowane pliki pamięci wstrzykiwane do każdej sesji',
      memoryProvider: name => `Aktywny dostawca: ${name}`,
      builtinMemory: 'wbudowany',
      memoryFile: 'Pamięć agenta (MEMORY.md)',
      userFile: 'Profil użytkownika (USER.md)',
      bytes: size => size,
      empty: 'pusty',
      resetMemory: 'Zresetuj pamięć',
      resetUser: 'Zresetuj profil',
      resetAll: 'Zresetuj oba',
      resetConfirm: target => `Usunąć ${target}? Tej operacji nie można cofnąć.`,
      resetDone: files => `Usunięto ${files}.`,
      resetFailed: 'Nie udało się zresetować pamięci',
      actionStarted: name => `${name} uruchomiono — śledzenie dziennika...`,
      actionFailed: name => `Nie udało się uruchomić ${name}`,
      running: 'Działa...',
      viewLog: 'Dziennik akcji'
    }
  },
  messaging: {
    search: 'Szukaj komunikatorów...',
    loading: 'Ładowanie platform komunikacyjnych...',
    loadFailed: 'Nie udało się załadować platform komunikacyjnych',
    states: {
      connected: 'Połączono',
      connecting: 'Łączenie',
      disabled: 'Wyłączone',
      fatal: 'Błąd',
      gateway_stopped: 'Brama komunikacyjna zatrzymana',
      not_configured: 'Wymaga konfiguracji',
      pending_restart: 'Wymagane ponowne uruchomienie',
      retrying: 'Ponawianie',
      startup_failed: 'Uruchomienie nie powiodło się'
    },
    unknown: 'Nieznany',
    hintPendingRestart: 'Uruchom ponownie bramę z paska stanu, aby zastosować tę zmianę.',
    hintGatewayStopped: 'Uruchom bramę z paska stanu, aby się połączyć.',
    credentialsSet: 'Dane logowania ustawione',
    needsSetup: 'Wymaga konfiguracji',
    gatewayStopped: 'Brama komunikacyjna zatrzymana',
    getCredentials: 'Pobierz dane dostępowe',
    openSetupGuide: 'Otwórz przewodnik konfiguracji',
    required: 'Wymagane',
    recommended: 'Zalecane',
    advanced: count => `Zaawansowane (${count})`,
    noTokenNeeded:
      'Ta platforma nie wymaga tutaj tokenu. Skorzystaj z przewodnika konfiguracji powyżej, a następnie włącz ją poniżej.',
    enabled: 'Włączone',
    disabled: 'Wyłączone',
    unsavedChanges: 'Niezapisane zmiany',
    saving: 'Zapisywanie...',
    saveChanges: 'Zapisz zmiany',
    saved: 'Zapisano',
    replaceValue: 'Zastąp bieżącą wartość',
    openDocs: 'Otwórz dokumentację',
    clearField: key => `Wyczyść ${key}`,
    enableAria: name => `Włącz ${name}`,
    disableAria: name => `Wyłącz ${name}`,
    platformEnabled: name => `${name} włączone`,
    platformDisabled: name => `${name} wyłączone`,
    restartToApply: 'Ta zmiana zacznie obowiązywać po ponownym uruchomieniu bramy.',
    setupSaved: name => `${name} konfiguracja zapisana`,
    restartToReconnect: 'Nowe dane logowania zaczną działać po ponownym uruchomieniu bramy.',
    keyCleared: key => `${key} wyczyszczono`,
    setupUpdated: name => `${name} konfiguracja została zaktualizowana.`,
    failedUpdate: name => `Nie udało się zaktualizować ${name}`,
    failedSave: name => `Nie udało się zapisać ${name}`,
    failedClear: key => `Nie udało się wyczyścić ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Znacznik robota',
        help: 'Utwórz bota za pomocą @BotFather, a następnie wklej otrzymany token.',
        placeholder: 'Wklej token bota Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dozwolone identyfikatory użytkowników Telegram',
        help: 'Zalecane. Numeryczne identyfikatory od @userinfobot oddzielone przecinkami. Bez tego każdy może napisać do Twojego bota na priv.'
      },
      TELEGRAM_PROXY: {
        label: 'Adres URL serwera pośredniczącego',
        help: 'Potrzebne tylko w sieciach, w których Telegram jest zablokowany.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Znacznik robota',
        help: 'Utwórz aplikację w Portalu deweloperskim Discord, dodaj bota, a następnie wklej jego token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dozwolone identyfikatory użytkowników Discord',
        help: 'Zalecane. Identyfikatory użytkowników Discord oddzielone przecinkami.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Styl odpowiedzi',
        help: 'first, all lub off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Zezwalaj wszystkim użytkownikom Discord',
        help: 'Tylko do celów deweloperskich. Po włączeniu każdy może wysłać DM do bota bez listy dozwolonych.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID kanału głównego',
        help: 'Kanał, na który bot wysyła wiadomości proaktywne (wyniki cron, przypomnienia).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nazwa kanału głównego',
        help: 'Nazwa wyświetlana kanału głównego w logach i danych statusu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Zezwalaj wszystkim użytkownikom iMessage',
        help: 'Po włączeniu pomiń listę dozwolonych BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Zezwalaj wszystkim użytkownikom Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanał główny'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Zezwalaj wszystkim użytkownikom QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Główny kanał QQ',
        help: 'Domyślny kanał lub grupa dla dostarczania cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nazwa głównego kanału QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Znacznik robota Slack',
        help: 'Użyj tokenu bota z OAuth i uprawnień po zainstalowaniu aplikacji Slack.',
        placeholder: 'Wklej token bota Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikacji Slack',
        help: 'Użyj tokenu aplikacji wymaganego dla trybu Socket.',
        placeholder: 'Wklej token aplikacji Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dozwolone identyfikatory użytkowników Slack',
        help: 'Zalecane. Identyfikatory użytkowników Slack oddzielone przecinkami.'
      },
      MATTERMOST_URL: {
        label: 'URL serwera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Znacznik robota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dozwolone identyfikatory użytkowników',
        help: 'Zalecane. Identyfikatory użytkowników Mattermost oddzielone przecinkami.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL serwera domowego',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token dostępu'
      },
      MATRIX_USER_ID: {
        label: 'Identyfikator użytkownika bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dozwolone identyfikatory użytkowników Matrix',
        help: 'Zalecane. Identyfikatory użytkowników oddzielone przecinkami w formacie @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL mostu Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Adres URL działającego mostu REST signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numer telefonu',
        help: 'Numer zarejestrowany w moście signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozwoleni użytkownicy Signal',
        help: 'Zalecane. Identyfikatory Signal rozdzielone przecinkami.'
      },
      WHATSAPP_ENABLED: {
        label: 'Włącz most WhatsApp',
        help: 'Ustawiane automatycznie przez przełącznik poniżej. Nie zmieniaj, jeśli nie wiesz, że tego potrzebujesz.'
      },
      WHATSAPP_MODE: {
        label: 'Tryb mostu'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozwoleni użytkownicy WhatsApp',
        help: 'Zalecane. Numery telefonów lub identyfikatory WhatsApp rozdzielone przecinkami.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Szukaj webhooków...',
    loading: 'Ładowanie webhooków...',
    loadFailed: 'Nie udało się załadować webhooków',
    subscriptions: (count: number) => `Subskrypcje (${count})`,
    hint: 'Zmiany subskrypcji są przeładowywane na gorąco, gdy odbiornik działa. Wyłączone subskrypcje odrzucają przychodzące zdarzenia.',
    empty: 'Brak subskrypcji webhooków.',
    disabledTitle: 'Odbiornik webhooków wyłączony',
    disabledBody:
      'Webhooki to odrębna platforma bramy. Włącz je tutaj, aby przyjmować przychodzące zdarzenia HTTP; kanały czatu są potrzebne tylko wtedy, gdy subskrypcja dostarcza do Telegram, Discord, Slack lub innego kanału.',
    enable: 'Włącz webhooki',
    enabling: 'Włączanie...',
    enabled: (name: string) => `Włączone: "${name}"`,
    disabled: (name: string) => `Wyłączone: "${name}"`,
    enableRow: 'Włącz',
    disableRow: 'Wyłącz',
    delete: 'Usuń',
    deleting: 'Usuwanie...',
    deleted: 'Webhook usunięty',
    deleteTitle: 'Usuń webhook',
    deleteDescPrefix: 'To trwale usunie ',
    deleteDescSuffix: '. Tej operacji nie można cofnąć.',
    deleteFailed: (name: string) => `Nie udało się usunąć "${name}"`,
    toggleFailed: (name: string) => `Nie udało się zaktualizować "${name}"`,
    newSubscription: 'Nowa subskrypcja',
    restarting: 'Brama restartuje się...',
    restartNeeded: 'Webhooki są włączone, ale brama musi zostać zrestartowana, zanim odbiornik będzie online.',
    restartGateway: 'Zrestartuj bramę',
    restartingGateway: 'Restartowanie...',
    restartFailed: (detail: string) => `Nie udało się zrestartować bramy${detail}`,
    enabledRestarting: 'Webhooki włączone; brama restartuje się...',
    all: '(wszystkie)',
    deliverOnly: 'tylko dostarczaj',
    createdTitle: 'Subskrypcja utworzona',
    createdSecretHint: 'Skopiuj sekret teraz — jest pokazywany tylko raz.',
    webhookUrl: 'URL webhooka',
    secretOnce: 'Sekret (pokazywany raz)',
    done: 'Gotowe',
    fieldName: 'Nazwa',
    fieldNamePlaceholder: 'np. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Co robi ten webhook (opcjonalnie)',
    fieldEvents: 'Zdarzenia',
    fieldEventsPlaceholder: 'oddzielone przecinkami, zostaw puste dla wszystkich',
    fieldSkills: 'Umiejętności',
    fieldSkillsPlaceholder: 'nazwy umiejętności oddzielone przecinkami (opcjonalnie)',
    fieldDeliver: 'Dostarcz do',
    fieldDeliverOnly: 'Dostarcz tylko ładunek',
    fieldPrompt: 'Polecenie',
    fieldPromptPlaceholder: 'Instrukcje dla agenta po uruchomieniu tego webhooka (opcjonalnie)',
    nameRequired: 'Nazwa wymagana',
    create: 'Utwórz',
    creating: 'Tworzenie...',
    created: 'Utworzono',
    createFailed: (detail: string) => `Błąd tworzenia: ${detail}`,
    copy: 'Kopiuj',
    deliverOptions: {
      log: 'Dziennik',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Komentarz GitHub'
    }
  },
  profiles: {
    close: 'Zamknij profile',
    nameHint: 'Małe litery, cyfry, myślniki i podkreślniki. Musi zaczynać się od litery lub cyfry.',
    title: 'Profile',
    count: count => `${count} ${count === 1 ? 'profil' : 'profile'}`,
    search: 'Szukaj profili...',
    loading: 'Ładowanie profili...',
    newProfile: 'Nowy profil',
    allProfiles: 'Wszystkie profile',
    showAllProfiles: 'Pokaż wszystkie profile',
    switchToProfile: name => `Przełącz na ${name}`,
    manageProfiles: 'Zarządzaj profilami…',
    actionsFor: name => `Działania dla ${name}`,
    color: 'Kolor…',
    colorFor: name => `Kolor dla ${name}`,
    setColor: color => `Ustaw kolor ${color}`,
    autoColor: 'Automatycznie',
    noProfiles: 'Brak profili.',
    selectPrompt: 'Wybierz profil, aby wyświetlić szczegóły.',
    refresh: 'Odśwież profile',
    refreshing: 'Odświeżanie profili',
    default: 'domyślny',
    skills: count => `${count} ${count === 1 ? 'umiejętność' : 'umiejętności'}`,
    env: 'środowisko',
    defaultBadge: 'Domyślny',
    rename: 'Zmień nazwę',
    renameMenu: 'Zmień nazwę…',
    editSoul: 'Edytuj SOUL.md…',
    copySetup: 'Kopiuj konfigurację',
    copying: 'Kopiowanie...',
    modelLabel: 'Model',
    skillsLabel: 'Umiejętności',
    notSet: 'Nie ustawiono',
    soulDesc: 'Wbudowane w ten profil instrukcje systemowe i persony.',
    soulOptional: 'opcjonalne',
    soulPlaceholder: mode => `Prompt systemowy / persona dla tego profilu.
Pozostaw puste, aby zachować domyślne ${mode}.`,
    soulPlaceholderCloned: 'sklonowany',
    soulPlaceholderEmpty: 'pusty',
    unsavedChanges: 'Niezapisane zmiany',
    loadingSoul: 'Ładowanie SOUL.md...',
    emptySoul: 'Pusty SOUL.md — zacznij pisać personę...',
    saving: 'Zapisywanie...',
    saveSoul: 'Zapisz SOUL.md',
    deleteTitle: 'Usunąć profil?',
    deleteDescPrefix: 'Spowoduje to usunięcie ',
    deleteDescMid: ' i usunięcie jego ',
    deleteDescSuffix: ' katalogu. Tej operacji nie można cofnąć.',
    deleting: 'Usuwanie...',
    createDesc: 'Profile to niezależne środowiska OpenAmer: osobna konfiguracja, umiejętności i SOUL.md.',
    nameLabel: 'Nazwa',
    cloneFrom: 'Klonuj z',
    cloneFromNone: 'Brak (puste)',
    cloneFromDesc: 'Kopiuje konfigurację, umiejętności i SOUL.md z wybranego profilu źródłowego.',
    cloneFromDefault: 'Klonuj z domyślnego',
    cloneFromDefaultDesc: 'Kopiuj konfigurację, umiejętności i SOUL.md z domyślnego profilu.',
    invalidName: hint => `Nieprawidłowa nazwa. ${hint}`,
    nameRequired: 'Nazwa jest wymagana.',
    creating: 'Tworzenie...',
    createAction: 'Utwórz profil',
    renameTitle: 'Zmień nazwę profilu',
    renameDescPrefix: 'Zmiana nazwy aktualizuje katalog profilu i wszystkie skrypty opakowujące w ',
    renameDescSuffix: '.',
    newNameLabel: 'Nowa nazwa',
    renaming: 'Zmienianie nazwy...',
    created: 'Profil utworzony',
    renamed: 'Zmieniono nazwę profilu',
    deleted: 'Profil usunięty',
    setupCopied: 'Skopiowano polecenie konfiguracji',
    soulSaved: 'Zapisano SOUL.md',
    failedLoad: 'Nie udało się wczytać profili',
    failedDelete: 'Nie udało się usunąć profilu',
    failedCopy: 'Nie udało się skopiować polecenia konfiguracji',
    failedLoadSoul: 'Nie udało się wczytać SOUL.md',
    failedSaveSoul: 'Nie udało się zapisać SOUL.md',
    failedCreate: 'Nie udało się utworzyć profilu',
    failedRename: 'Nie udało się zmienić nazwy profilu'
  },
  cron: {
    close: 'Zamknij cron',
    title: 'Zaplanowane zadania',
    count: count => `${count} ${count === 1 ? 'zadanie' : 'zadania'}`,
    search: 'Szukaj zadań cron...',
    loading: 'Ładowanie zadań cron...',
    states: {
      enabled: 'włączone',
      scheduled: 'zaplanowane',
      running: 'uruchomione',
      paused: 'wstrzymane',
      disabled: 'wyłączone',
      error: 'błąd',
      completed: 'ukończone'
    },
    deliveryLabels: {
      local: 'Ten komputer',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Codziennie',
      weekdays: 'Dni robocze',
      weekly: 'Co tydzień',
      monthly: 'Co miesiąc',
      hourly: 'Co godzinę',
      'every-15-minutes': 'Co 15 minut',
      custom: 'Własne'
    },
    scheduleHints: {
      daily: 'Codziennie o 9:00',
      weekdays: 'Od poniedziałku do piątku o 9:00',
      weekly: 'W każdy poniedziałek o 9:00',
      monthly: 'Pierwszego dnia każdego miesiąca o 9:00',
      hourly: 'Na początku każdej godziny',
      'every-15-minutes': 'Co 15 minut',
      custom: 'Składnia cron lub język naturalny'
    },
    days: {
      '0': 'Niedziela',
      '1': 'Poniedziałek',
      '2': 'Wtorek',
      '3': 'Środa',
      '4': 'Czwartek',
      '5': 'Piątek',
      '6': 'Sobota',
      '7': 'Niedziela'
    },
    dayFallback: value => `dzień ${value}`,
    everyDayAt: time => `Codziennie o ${time}`,
    weekdaysAt: time => `W dni robocze o ${time}`,
    everyDayOfWeekAt: (day, time) => `Co ${day} o ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Co miesiąc w dniu ${dayOfMonth} o ${time}`,
    topOfHour: 'Na początku każdej godziny',
    everyHourAt: minute => `Co godzinę o :${minute}`,
    newCron: 'Nowy cron',
    emptyDescNew:
      'Zaplanuj prompt do uruchamiania według wyrażenia cron. OpenAmer uruchomi go i dostarczy wyniki do wybranego miejsca docelowego.',
    emptyDescSearch: 'Spróbuj szerszego zapytania.',
    emptyTitleNew: 'Brak zaplanowanych zadań',
    emptyTitleSearch: 'Brak dopasowań',
    last: 'Ostatni:',
    next: 'Następny:',
    noRuns: 'Brak uruchomień',
    manage: 'Zarządzaj',
    showRuns: 'Pokaż uruchomienia',
    hideRuns: 'Ukryj uruchomienia',
    runHistory: 'Historia uruchomień',
    actionsFor: title => `Działania dla ${title}`,
    actionsTitle: 'Działania zadania cron',
    resume: 'Wznów cron',
    pause: 'Wstrzymaj cron',
    resumeTitle: 'Wznów',
    pauseTitle: 'Wstrzymaj',
    triggerNow: 'Uruchom teraz',
    edit: 'Edytuj cron',
    deleteTitle: 'Usunąć zadanie cron?',
    deleteDescPrefix: 'To usunie ',
    deleteDescSuffix: ' na stałe. Natychmiast przestanie być uruchamiane.',
    deleting: 'Usuwanie...',
    resumed: 'Cron wznowiony',
    paused: 'Cron wstrzymany',
    triggered: 'Cron uruchomiony',
    deleted: 'Cron usunięty',
    created: 'Cron utworzony',
    updated: 'Cron zaktualizowany',
    failedLoad: 'Nie udało się wczytać zadań cron',
    failedUpdate: 'Nie udało się zaktualizować zadania cron',
    failedTrigger: 'Nie udało się uruchomić zadania cron',
    failedDelete: 'Nie udało się usunąć zadania cron',
    failedSave: 'Nie udało się zapisać zadania cron',
    editTitle: 'Edytuj zadanie cron',
    createTitle: 'Nowe zadanie cron',
    editDesc:
      'Zaktualizuj harmonogram, polecenie lub cel dostarczania. Zmiany zostaną zastosowane przy następnym uruchomieniu.',
    createDesc:
      'Zaplanuj automatyczne uruchamianie polecenia. Użyj składni cron lub naturalnego zwrotu, np. "co 15 minut".',
    nameLabel: 'Nazwa',
    namePlaceholder: 'Poranne podsumowanie',
    promptLabel: 'Polecenie',
    promptPlaceholder: 'Podsumuj moje nieprzeczytane wątki na Slacku i wyślij mi e-mailem 5 najważniejszych...',
    frequencyLabel: 'Częstotliwość',
    deliverLabel: 'Dostarcz do',
    deliverNeedsHomeChannel: 'najpierw ustaw kanał domyślny',
    modelLabel: 'Model',
    modelDefault: 'Domyślny (model globalny)',
    customScheduleLabel: 'Harmonogram niestandardowy',
    customPlaceholder: '0 9 * * * lub dni robocze o 9:00',
    customHint: 'Wyrażenie cron lub frazy takie jak "co godzinę" lub "dni robocze o 9:00".',
    optional: 'Opcjonalne',
    promptRequired: 'Polecenie jest wymagane.',
    promptScheduleRequired: 'Polecenie i harmonogram są wymagane.',
    scheduleRequired: 'Harmonogram jest wymagany.',
    scriptOnlyEditHint: 'Zadanie tylko ze skryptem (bez polecenia AI). Identyfikator zadania:',
    saveChanges: 'Zapisz zmiany',
    createAction: 'Utwórz zadanie cron',
    tabs: {
      jobs: 'Zadania',
      blueprints: 'Szablony'
    },
    blueprints: {
      tab: 'Szablony',
      startFrom: 'Zacznij od',
      custom: 'Niestandardowe',
      subtitle: 'Gotowe automatyzacje',
      dialogDesc: 'Uzupełnij szczegóły i zaplanuj.',
      scheduleIt: 'Zaplanuj',
      scheduling: 'Planowanie...',
      scheduled: 'Szablon zaplanowany',
      loading: 'Ładowanie szablonów...',
      failedLoad: 'Nie udało się załadować szablonów',
      emptyTitle: 'Brak dostępnych szablonów',
      emptyDesc: 'Na tym backendzie nie ma dostępnych szablonów automatyzacji.'
    },
    runOk: 'Dobrze',
    runFailed: 'Niepowodzenie'
  },
  artifacts: {
    search: 'Szukaj artefaktów...',
    refresh: 'Odśwież artefakty',
    refreshing: 'Odświeżanie artefaktów',
    indexing: 'Indeksowanie ostatnich artefaktów sesji',
    tabAll: 'Wszystkie',
    tabImages: 'Obrazy',
    tabFiles: 'Pliki',
    tabLinks: 'Odnośniki',
    noArtifactsTitle: 'Nie znaleziono artefaktów',
    noArtifactsDesc: 'Wygenerowane obrazy i pliki wynikowe pojawią się tutaj, gdy sesje je utworzą.',
    failedLoad: 'Nie udało się wczytać artefaktów',
    openFailed: 'Nie udało się otworzyć',
    itemsImage: 'obrazy',
    itemsLink: 'odnośniki',
    itemsFile: 'pliki',
    itemsGeneric: 'elementy',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} z ${total}`,
    goToPage: (itemLabel, page) => `Przejdź do strony ${itemLabel} ${page}`,
    colTitleLink: 'Tytuł linku',
    colTitleFile: 'Nazwa',
    colTitleDefault: 'Tytuł / nazwa',
    colLocationLink: 'URL',
    colLocationFile: 'Ścieżka',
    colLocationDefault: 'Lokalizacja',
    colSession: 'Sesja',
    kindImage: 'obraz',
    kindFile: 'plik',
    kindLink: 'odnośnik',
    chat: 'Czat',
    copyUrl: 'Kopiuj URL',
    copyPath: 'Kopiuj ścieżkę'
  },
  sidebar: {
    nav: {
      'new-session': 'Nowa sesja',
      skills: 'Możliwości',
      messaging: 'Wiadomości',
      artifacts: 'Artefakty'
    },
    searchAria: 'Szukaj sesji',
    searchPlaceholder: 'Szukaj sesji…',
    clearSearch: 'Wyczyść wyszukiwanie',
    noMatch: query => `Brak sesji zgodnych z “${query}”.`,
    results: 'Wyniki',
    pinned: 'Przypięte',
    sessions: 'Sesje',
    cronJobs: 'Zadania cron',
    groupAriaGrouped: 'Pokaż sesje jako jedną listę',
    groupAriaUngrouped: 'Grupuj sesje według obszaru roboczego',
    showProjects: 'Pokaż projekty',
    showSessions: 'Pokaż sesje',
    groupTitleGrouped: 'Rozgrupuj sesje',
    groupTitleUngrouped: 'Grupuj według obszaru roboczego',
    allPinned: 'Wszystko tutaj jest przypięte. Odepnij czat, aby zobaczyć go w ostatnich.',
    shiftClickHint: 'Shift-kliknij czat, aby przypiąć',
    noWorkspace: 'Brak obszaru roboczego',
    noProject: 'Brak projektu',
    projectEmpty: 'Brak sesji',
    noSessions: 'Brak sesji',
    projects: {
      sectionLabel: 'Projekty',
      newButton: 'Nowy projekt',
      createTitle: 'Nowy projekt',
      createDesc: 'Nazwij obszar roboczy i dodaj co najmniej jeden folder.',
      renameTitle: 'Zmień nazwę projektu',
      addFolderTitle: 'Dodaj folder',
      namePlaceholder: 'np. Skunkworks',
      foldersLabel: 'Foldery',
      ideaLabel: 'Pomysł',
      ideaPlaceholder: 'O czym jest ten projekt? (zapisywane w IDEA.md)',
      ideaGenerate: 'Wygeneruj pomysł',
      ideaGenerating: 'Generowanie…',
      ideaShuffle: 'Przetasuj szablony',
      noFolders: 'Nie dodano jeszcze folderów.',
      addFolder: 'Dodaj folder',
      primaryBadge: 'podstawowy',
      removeFolder: 'Usuń',
      create: 'Utwórz',
      menu: 'Akcje projektu',
      menuRename: 'Zmień nazwę',
      menuAppearance: 'Wygląd',
      noColor: 'Brak koloru',
      menuAddFolder: 'Dodaj folder',
      menuSetActive: 'Ustaw jako aktywne',
      menuDelete: 'Usuń',
      reveal: 'Pokaż w folderze',
      copyPath: 'Kopiuj ścieżkę',
      removeFromSidebar: 'Ukryj na pasku bocznym',
      createFailed: 'Nie udało się utworzyć projektu',
      staleBackend:
        'Zaktualizuj backend OpenAmer, aby móc tworzyć projekty — Twój backend jest starszy niż ta aplikacja desktopowa (Ustawienia → Aktualizacje → Backend).',
      deleteConfirm:
        'Spowoduje to usunięcie zapisanego projektu z OpenAmer. Pliki, repozytoria git i drzewa robocze pozostaną nietknięte.',
      startWork: 'Nowe drzewo robocze',
      newWorktreeTitle: 'Nowe drzewo robocze',
      newWorktreeDesc: 'Nadaj nazwę gałęzi dla tego drzewa roboczego.',
      branchPlaceholder: 'np. moja-funkcja',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Szukaj gałęzi…',
      baseBranchNone: 'Nie znaleziono gałęzi',
      startWorkFailed: 'Nie udało się utworzyć drzewa roboczego',
      convertBranch: 'Konwertuj gałąź…',
      convertBranchTitle: 'Konwertuj gałąź',
      convertBranchDesc: 'Otwórz wyewidencjonowane gałęzie lub utwórz drzewo robocze dla wolnej gałęzi.',
      convertBranchPlaceholder: 'Szukaj gałęzi…',
      convertBranchInstead: 'Konwertuj istniejącą gałąź',
      branchOpenExisting: 'otwórz',
      branchSwitchHome: 'Przełącz na główny',
      branchCreateWorktree: 'Nowe drzewo robocze',
      branchesLoading: 'Ładowanie gałęzi…',
      noBranches: 'Nie znaleziono gałęzi',
      removeWorktree: 'Usuń drzewo robocze',
      removeWorktreeFailed: 'Nie udało się usunąć drzewa roboczego (niezatwierdzone zmiany?)',
      removeWorktreeConfirm:
        'Usuń je z gita (kasuje katalog drzewa roboczego; gałąź pozostaje) albo po prostu ukryj pozycję w pasku bocznym i pozostaw drzewo robocze na dysku.',
      removeWorktreeDirty:
        'To drzewo robocze ma niezatwierdzone zmiany. Wymuś usunięcie (odrzuci te zmiany) albo po prostu ukryj pozycję i pozostaw je na dysku.',
      forceRemove: 'Wymuś usunięcie',
      enter: label => `Otwarte ${label}`,
      reorder: label => `Zmień kolejność ${label}`,
      toggle: label => `Przełącz ${label} sesji`,
      back: 'Wszystkie projekty'
    },
    newSessionIn: label => `Nowa sesja w ${label}`,
    showMoreIn: (count, label) => `Pokaż ${count} więcej w ${label}`,
    loading: 'Ładowanie…',
    loadMore: 'Wczytaj więcej',
    loadCount: step => `Wczytaj ${step} więcej`,
    row: {
      pin: 'Przypnij',
      unpin: 'Odepnij',
      copyId: 'Kopiuj ID',
      export: 'Eksportuj',
      branchFrom: 'Utwórz gałąź',
      rename: 'Zmień nazwę',
      archive: 'Archiwizuj',
      newWindow: 'Nowe okno',
      hideTabBar: 'Ukryj pasek kart',
      openInNewTab: 'Otwórz w nowej karcie',
      openInSplit: 'Otwórz w widoku dzielonym',
      copyIdFailed: 'Nie udało się skopiować ID sesji',
      actionsFor: title => `Działania dla ${title}`,
      sessionActions: 'Działania sesji',
      sessionRunning: 'Sesja w toku',
      needsInput: 'Wymaga Twojego udziału',
      waitingForAnswer: 'Czeka na Twoją odpowiedź',
      finishedUnread: 'Zakończono — nieprzeczytane',
      backgroundRunning: 'Zadanie w tle w toku',
      handoffOrigin: platform => `Przekazane z ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Zmieniono nazwę',
      renameFailed: 'Nie udało się zmienić nazwy',
      renameTitle: 'Zmień nazwę sesji',
      renameDesc: 'Nadaj temu czatowi łatwy do zapamiętania tytuł. Pozostaw puste, aby wyczyścić.',
      untitledPlaceholder: 'Sesja bez tytułu',
      untitledChat: id => `Czat ${id}`,
      ageNow: 'teraz',
      ageDay: 'd',
      ageHour: 'godz.',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Wcześniej dziś',
      yesterday: 'Wczoraj',
      thisWeek: 'Wcześniej w tym tygodniu',
      lastWeek: 'W zeszłym tygodniu',
      thisMonth: 'Wcześniej w tym miesiącu'
    }
  },
  composer: {
    message: 'Wiadomość',
    wakingProfile: profile => `Budzę się ${profile}…`,
    placeholderStarting: 'Uruchamianie OpenAmer...',
    placeholderReconnecting: 'Ponowne łączenie z OpenAmer…',
    placeholderFollowUp: 'Wyślij uzupełnienie',
    newSessionPlaceholders: [
      'Co budujemy?',
      'Daj OpenAmer zadanie',
      'Co masz na myśli?',
      'Opisz, czego potrzebujesz',
      'Czym się zajmiemy?',
      'Zapytaj o cokolwiek',
      'Zacznij od celu'
    ],
    followUpPlaceholders: [
      'Wyślij uzupełnienie',
      'Dodaj więcej kontekstu',
      'Doprecyzuj żądanie',
      'Co dalej?',
      'Kontynuuj',
      'Idź dalej',
      'Dostosuj lub kontynuuj'
    ],
    startVoice: 'Rozpocznij rozmowę głosową',
    queueMessage: 'Dodaj wiadomość do kolejki',
    steer: 'Steruj bieżącym uruchomieniem',
    stop: 'Zatrzymaj',
    send: 'Wyślij',
    speaking: 'Mówienie',
    transcribing: 'Transkrybowanie',
    thinking: 'Myślenie',
    muted: 'Wyciszono',
    listening: 'Słuchanie',
    muteMic: 'Wycisz mikrofon',
    unmuteMic: 'Włącz mikrofon',
    stopListening: 'Przestań słuchać i wyślij',
    stopShort: 'Zatrzymaj',
    endConversation: 'Zakończ rozmowę głosową',
    endShort: 'Zakończ',
    stopDictation: 'Zatrzymaj dyktowanie',
    transcribingDictation: 'Transkrypcja dyktowania',
    voiceDictation: 'Dyktowanie głosowe',
    speakReplies: 'Czytaj odpowiedzi na głos',
    stopSpeakingReplies: 'Przestań czytać odpowiedzi na głos',
    lookupLoading: 'Wyszukiwanie…',
    lookupNoMatches: 'Brak wyników.',
    lookupTry: 'Spróbuj',
    lookupOr: 'lub',
    commonCommands: 'Typowe polecenia',
    hotkeys: 'Skróty klawiszowe',
    helpFooter: 'otwiera pełny panel · backspace zamyka',
    commandDescs: {
      '/help': 'pełna lista poleceń + skrótów',
      '/clear': 'rozpocznij nową sesję',
      '/resume': 'wznów poprzednią sesję',
      '/details': 'kontroluj poziom szczegółowości transkrypcji',
      '/copy': 'kopiuj zaznaczenie lub ostatnią wiadomość asystenta',
      '/quit': 'wyjdź z OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'odwołaj się do plików, folderów, adresów URL, git',
      'composer.slash': 'paleta poleceń ze slashem',
      'composer.help': 'ta szybka pomoc (delete, aby zamknąć)',
      'composer.sendNewline': 'wyślij · Shift+Enter dla nowej linii',
      'composer.sendQueued': 'wyślij następną turę z kolejki',
      'keybinds.openPanel': 'wszystkie skróty klawiszowe',
      'composer.cancel': 'zamknij okno · anuluj uruchomienie',
      'composer.history': 'przełączaj okno / historię'
    },
    attachUrlTitle: 'Dołącz URL',
    attachUrlDesc: 'OpenAmer pobierze stronę i dołączy ją jako kontekst dla tej tury.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Podaj pełny URL, np. ',
    attach: 'Dołącz',
    queued: count => `${count} W kolejce`,
    queuedPaused: count => `${count} W kolejce — wstrzymane`,
    attachmentOnly: 'Tura tylko z załącznikiem',
    emptyTurn: 'Pusta tura',
    attachments: count => `${count} attachment${count === 1 ? 'załącznik' : 'załączniki'}`,
    editingInComposer: 'Edytowanie w kompozytorze',
    editingQueuedInComposer: 'Edytowanie tury z kolejki w kompozytorze',
    queueEdit: 'Edytuj',
    queueSendNext: 'Dalej',
    queueSend: 'Wyślij',
    queueDelete: 'Usuń',
    queueResume: 'Wznów',
    queueResumeTip: 'Wstrzymane przez Zatrzymanie — wznów wysyłanie zakolejkowanych tur',
    queueStuckTitle: 'Nie wysłano zakolejkowanej wiadomości',
    queueStuckBody:
      'Wysyłanie zakolejkowanej tury ciągle się nie udawało. Nadal jest w kolejce — spróbuj wysłać ją ponownie.',
    previewUnavailable: 'Podgląd niedostępny',
    previewLabel: label => `Podgląd ${label}`,
    couldNotPreview: label => `Nie udało się wyświetlić podglądu ${label}`,
    removeAttachment: label => `Usuń ${label}`,
    dictating: 'Dyktowanie',
    preparingAudio: 'Przygotowywanie audio',
    speakingResponse: 'Odczytywanie odpowiedzi',
    readingAloud: 'Czytanie na głos',
    themeSuggestions: 'Sugestie motywów pulpitu',
    noMatchingThemes: 'Brak pasujących motywów.',
    themeTryPre: 'Spróbuj ',
    themeTryPost: '.',
    attachLabel: 'Załącz',
    files: 'Pliki…',
    folder: 'Katalog…',
    images: 'Obrazy…',
    pasteImage: 'Wklej obraz',
    url: 'URL…',
    promptSnippets: 'Fragmenty promptów…',
    tipPre: 'Wskazówka: wpisz ',
    tipPost: ' aby odwołać się do plików w tekście.',
    snippetsTitle: 'Fragmenty promptów',
    snippetsDesc: 'Wybierz gotowy prompt, aby dodać go do edytora.',
    dropFiles: 'Upuść pliki, aby je załączyć',
    dropSession: 'Upuść, aby połączyć ten czat',
    snippets: {
      codeReview: {
        label: 'Przegląd kodu',
        description:
          'Sprawdź bieżące zmiany pod kątem regresji, pominiętych przypadków brzegowych i brakujących testów.',
        text: 'Sprawdź to pod kątem błędów, regresji i brakujących testów.'
      },
      implementationPlan: {
        label: 'Plan implementacji',
        description: 'Nakreśl podejście przed zmianą kodu, aby diff pozostał skupiony.',
        text: 'Przygotuj zwięzły plan implementacji przed zmianą kodu.'
      },
      explainThis: {
        label: 'Wyjaśnij to',
        description: 'Omów, jak działa wybrany kod, i podaj odnośniki do kluczowych plików.',
        text: 'Wyjaśnij, jak to działa, i wskaż mi kluczowe pliki.'
      }
    },
    promptLab: {
      title: 'Laboratorium promptów',
      description: 'Wyszukaj, przeglądaj według tematów lub zapisuj własne prompty.',
      searchPlaceholder: 'Znajdź prompty',
      saved: 'Zapisane prompty',
      savedEmpty: 'Brak zapisanych promptów',
      topicsTitle: 'Tematy',
      showLess: 'Pokaż mniej',
      showMore: 'Pokaż więcej',
      filterAll: 'Wszystkie',
      filterCore: 'OpenAmer',
      filterOwn: 'Moje',
      empty: 'Brak pasujących promptów',
      emptyHint: 'Wybierz inny temat lub wyczyść wyszukiwanie.',
      newPrompt: 'Nowy prompt',
      newPromptTitle: 'Tytuł',
      newPromptBody: 'Treść promptu z [placeholderami]',
      savePrompt: 'Zapisz prompt',
      cancelPrompt: 'Anuluj',
      bookmark: 'Dodaj prompt do zakładek',
      unsavePrompt: 'Usuń zakładkę',
      removePrompt: 'Usuń prompt',
      suggestedByCore: 'Sugerowane przez OpenAmer',
      createdByYou: 'Utworzone przez Ciebie',
      insertHint: 'kliknięcie promptu wstawia go do pola wpisywania',
      topics: {
        analyze: 'Analizuj',
        ask: 'Zapytaj',
        assist: 'Pomoc',
        followUp: 'Kontynuacja',
        code: 'Kod',
        create: 'Twórz',
        edit: 'Edytuj',
        learn: 'Ucz się',
        optimize: 'Optymalizuj',
        personalize: 'Personalizuj',
        prepare: 'Przygotuj',
        troubleshoot: 'Diagnozuj'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Porównaj analizę wspieraną przez AI z analizą ręczną dla [purpose]: mocne strony, słabe punkty i to, która metoda wygrywa w jakim przypadku.',
          title: 'Porównaj AI z analizą ręczną'
        },
        'compare-options': {
          body: 'Wypisz zalety i wady [Option A] i [Option B] dla [project] według tych samych kryteriów, a potem poleć jedną opcję z uzasadnieniem.',
          title: 'Rozważ opcje A i B'
        },
        'compare-history': {
          body: 'Porównaj, jak [projects or approaches] wypadały w [time range], i wyciągnij wnioski, które nadal obowiązują.',
          title: 'Porównaj wcześniejsze wyniki'
        },
        'summarize-differences': {
          body: 'Podsumuj kluczowe różnice między [tool 1] i [tool 2] dla [use case] w tabeli: możliwości, koszt, nakład, ryzyko.',
          title: 'Podsumuj różnice między narzędziami'
        },
        'root-cause': {
          body: 'Przeanalizuj [symptom] i oddziel przyczynę źródłową od skutku. Dla każdej hipotezy wskaż test, który by ją obalił.',
          title: 'Oddziel przyczynę od objawu'
        },
        'measure-claim': {
          body: 'Moje twierdzenie to [claim]. Zdefiniuj dokładny pomiar, który by je potwierdził lub obalił, następnie go wykonaj i podaj liczbę.',
          title: 'Zamień twierdzenie w pomiar'
        },
        'clarify-scope': {
          body: 'Zanim wdrożysz [task], zadaj mi pięć pytań, których odpowiedzi najbardziej zmieniłyby projekt.',
          title: 'Doprecyzuj przed budową'
        },
        'challenge-assumptions': {
          body: 'Wypisz każde założenie, które ten plan przyjmuje w odniesieniu do [area]. Oznacz, które są zweryfikowane, a które są zgadywane.',
          title: 'Ujawnij ukryte założenia'
        },
        'whats-missing': {
          body: 'Czego brakuje, aby uznać [goal] za zrobione? Wymień osobno braki w dowodach, testach, dokumentacji i obsłudze błędów.',
          title: 'Czego nadal brakuje'
        },
        'decision-record': {
          body: 'Napisz krótki rejestr decyzji dla [decision]: kontekst, rozważone opcje, wybór, konsekwencje i co by go odwróciło.',
          title: 'Napisz rejestr decyzji'
        },
        'second-opinion': {
          body: 'Wystąp jako sceptyczny recenzent [plan or code]. Gdzie obstawiasz, że złamie się najpierw, i jakie jest najtańsze zabezpieczenie przed tym?',
          title: 'Poproś o drugą opinię'
        },
        'plan-my-day': {
          body: 'Posortuj otwartą pracę w tym projekcie według wpływu i wybierz trzy rzeczy, które powinienem zrobić dziś, wraz z powodem dla każdej.',
          title: 'Zaplanuj mój dzień'
        },
        'summarize-thread': {
          body: 'Podsumuj tę rozmowę: podjęte decyzje, otwarte pytania i co dalej. Maksymalnie 150 słów.',
          title: 'Podsumuj ten wątek'
        },
        'draft-reply': {
          body: 'Napisz wersję roboczą odpowiedzi do [message] moim głosem: krótko, rzeczowo, bez wypełniaczy. Wymień jedną rzecz, której nadal potrzebuję od nich.',
          title: 'Napisz wersję roboczą odpowiedzi'
        },
        checklist: {
          body: 'Zamień [goal] w uporządkowaną listę kontrolną z krokiem weryfikacji dla każdego punktu, aby nic nie można było oznaczyć jako zrobione bez dowodu.',
          title: 'Zamień to w listę kontrolną'
        },
        'meeting-notes': {
          body: 'Zamień te notatki w zadania z osobą odpowiedzialną i następnym krokiem, a potem wymień, co nadal jest nierozstrzygnięte.',
          title: 'Notatki w zadania'
        },
        'resume-work': {
          body: 'Przeczytaj bieżący stan tego projektu i powiedz dokładnie, gdzie zatrzymaliśmy się, co jest zweryfikowane i jaki jest jeden następny krok.',
          title: 'Wróć tam, gdzie zatrzymaliśmy się'
        },
        'find-open-todos': {
          body: 'Przeszukaj ten projekt w poszukiwaniu TODO, FIXME i niedokończonych ścieżek kodu, a potem uszereguj je według ryzyka, jeśli zostaną bez zmian.',
          title: 'Znajdź otwarte końce'
        },
        'recap-session': {
          body: 'Podsumuj ostatnią sesję na temat [topic]: co zmieniło się na dysku, co zostało tylko postawione i co nadal wymaga dowodu.',
          title: 'Podsumuj ostatnią sesję'
        },
        'catch-up-changes': {
          body: 'Pokaż, co zmieniło się w tym repozytorium od [date or commit], i oddziel zmiany w zachowaniu od refaktoryzacji i formatowania.',
          title: 'Nadrób zaległości w zmianach'
        },
        'restore-context': {
          body: 'Odbuduj mój kontekst dla [task] na podstawie repozytorium i notatek: co robi, jak jest testowane i gdzie zwykle się psuje.',
          title: 'Przywróć mój kontekst'
        },
        'code-review': {
          body: 'Przejrzyj bieżącą zmianę pod kątem regresji, pominiętych przypadków brzegowych i brakujących testów. Zgłoś wyniki według wagi, z plikiem i numerem linii.',
          title: 'Przegląd kodu'
        },
        'implementation-plan': {
          body: 'Napisz krótki plan implementacji, zanim dotkniesz kodu: pliki, kolejność zmian, ryzyka i sposób weryfikacji każdego kroku.',
          title: 'Plan implementacji'
        },
        'explain-this': {
          body: 'Wyjaśnij, jak to działa, i wskaż kluczowe pliki: punkt wejścia, przepływ danych i nieoczywisty fragment.',
          title: 'Wyjaśnij ten kod'
        },
        'write-tests': {
          body: 'Napisz testy, których brakuje tej zmianie, w tym jeden, który nie przechodzi przed poprawką. Uruchom je i pokaż wynik.',
          title: 'Napisz brakujące testy'
        },
        'find-bug': {
          body: 'Znajdź przyczynę [symptom]. Stawiaj jedną hipotezę naraz, potwierdź ją lub obal pomiarem, a dopiero potem zmieniaj kod.',
          title: 'Znajdź błąd'
        },
        'tighten-diff': {
          body: 'Zredukuj tę zmianę do najmniejszego diffu, który rozwiązuje problem. Wypisz, co byś pominął i dlaczego.',
          title: 'Utrzymaj mały diff'
        },
        'scaffold-feature': {
          body: 'Zbuduj szkielet [feature] od początku do końca: model danych, punkt wejścia, testy i dokumentacja. Podaj nazwę każdego utworzonego pliku.',
          title: 'Zbuduj szkielet funkcji'
        },
        'write-readme': {
          body: 'Napisz README dla tego projektu: co robi, jak go uruchomić, jak sprawdzić, że działa, i znane ograniczenia.',
          title: 'Napisz README'
        },
        'api-endpoint': {
          body: 'Dodaj endpoint dla [resource]: trasę, walidację, przypadki błędów i test dla każdego przypadku. Trzymaj się istniejących wzorców.',
          title: 'Dodaj endpoint'
        },
        'ui-component': {
          body: 'Zbuduj [component] z istniejących elementów bazowych: stany ładowania, pusty, błędu i pełny oraz dostęp z klawiatury.',
          title: 'Zbuduj komponent UI'
        },
        'sample-data': {
          body: 'Wygeneruj realistyczne przykładowe dane dla [entity]: 20 wierszy, które ujawnią przypadki brzegowe, jakie UI musi obsłużyć.',
          title: 'Wygeneruj przykładowe dane'
        },
        'rename-across': {
          body: 'Zmień nazwę [stara nazwa] na [nowa nazwa] wszędzie, gdzie jest używana, łącznie z testami, dokumentacją i konfiguracją. Pokaż listę przed edycją.',
          title: 'Zmień nazwę w całym kodzie'
        },
        'extract-function': {
          body: 'Wyodrębnij [blok] do nazwanej funkcji z testem. Zachowaj identyczne działanie i uzasadnij, dlaczego nazwa jest trafna.',
          title: 'Wyodrębnij funkcję'
        },
        'migrate-api': {
          body: 'Przenieś [miejsce wywołania] do [nowe API]. Wymień wszystkie różnice w działaniu i pokryj każdą testem.',
          title: 'Przenieś do nowego API'
        },
        'update-deps': {
          body: 'Zaktualizuj [zależność] do najnowszej zgodnej wersji, uruchom kontrole i zgłoś, co się zepsuło, wraz z diffem, który to naprawił.',
          title: 'Zaktualizuj zależności'
        },
        'format-pass': {
          body: 'Uruchom formater na [ścieżka] jako osobny commit, aby następna realna zmiana była czytelna. Udowodnij, że diff dotyczy tylko formatowania.',
          title: 'Przebieg tylko z formaterem'
        },
        'tour-codebase': {
          body: 'Zrób mi oprowadzanie po tym kodzie: pięć plików, które wyjaśniają najwięcej, we właściwej kolejności, po jednym zdaniu każdy.',
          title: 'Oprowadź po kodzie'
        },
        'teach-concept': {
          body: 'Naucz mnie [pojęcie], wychodząc od tego, co już wiem o [powiązana rzecz], z jednym przykładem i jedną pułapką.',
          title: 'Naucz mnie pojęcia'
        },
        'trace-dataflow': {
          body: 'Prześledź [wartość] od miejsca wejścia do systemu po miejsce, gdzie jest przechowywana i renderowana. Nazwij każdy krok plikiem i funkcją.',
          title: 'Prześledź przepływ danych'
        },
        'quiz-me': {
          body: 'Przepytaj mnie z [temat] pięcioma pytaniami o rosnącej trudności, a potem wyjaśnij te, które pomylę.',
          title: 'Przepytaj mnie'
        },
        'reading-list': {
          body: 'Daj mi krótką listę lektur na temat [temat]: najpierw źródła pierwotne, przy każdym co wyjaśnia, a czego nie.',
          title: 'Ułóż listę lektur'
        },
        'profile-hotpath': {
          body: 'Sprofiluj [ścieżka lub funkcja] i wskaż trzy największe koszty z liczbami. Nie zmieniaj nic, dopóki pomiar nie zostanie powtórzony.',
          title: 'Sprofiluj gorącą ścieżkę'
        },
        'reduce-tokens': {
          body: 'Zmniejsz o połowę koszt tokenów [prompt lub żądanie], nie tracąc części, które zmieniają odpowiedź. Pokaż stan przed i po.',
          title: 'Zmniejsz koszt tokenów'
        },
        'cache-plan': {
          body: 'Zaprojektuj pamięć podręczną dla [wywołanie]: klucz, unieważnianie, ryzyko nieświeżości i test, który dowodzi, że nieświeży odczyt nie może wystąpić.',
          title: 'Dodaj pamięć podręczną'
        },
        'query-tuning': {
          body: 'Przyspiesz [query] i pokaż plan przed i po. Jeśli plan się nie zmieni, powiedz to i zakończ.',
          title: 'Zoptymalizuj zapytanie'
        },
        'bundle-size': {
          body: 'Wyjaśnij, co spowodowało wzrost [bundle] o [size], i usuń to bez zmiany zachowania. Udowodnij różnicę rozmiaru.',
          title: 'Zmniejsz bundle'
        },
        'set-tone': {
          body: 'Od teraz odpowiadaj w [tone, e.g. blunt and short]. Kod i commity zostaw po angielsku.',
          title: 'Ustaw ton'
        },
        'set-format': {
          body: 'Najpierw podaj wynik, potem maksymalnie trzy linie uzasadnienia. Bez wstępu i bez podsumowania na końcu.',
          title: 'Ustaw format odpowiedzi'
        },
        'define-boundaries': {
          body: 'Zapamiętaj te zasady dla tego projektu: zawsze [do this], nigdy [do that]. Stosuj je bez ponownego pytania.',
          title: 'Zdefiniuj, co robić i czego nie robić'
        },
        'remember-context': {
          body: 'Zapisz to jako trwały kontekst: [fact]. Używaj go w przyszłych sesjach bez pytania.',
          title: 'Zapamiętaj ten kontekst'
        },
        'explain-my-style': {
          body: 'Przeczytaj moje ostatnie wiadomości i opisz mój styl pracy w pięciu punktach, a potem powiedz, co powinieneś zmienić, żeby mu odpowiadać.',
          title: 'Przeczytaj mój styl'
        },
        'release-checklist': {
          body: 'Napisz listę kontrolną wydania dla [version]: co jest zweryfikowane, co wychodzi, co jest ogłaszane i co wywołuje rollback.',
          title: 'Lista kontrolna wydania'
        },
        'migration-plan': {
          body: 'Napisz plan migracji dla [change]: kolejność kroków, co można bezpiecznie uruchomić dwa razy i jak zweryfikować każdy etap.',
          title: 'Plan migracji'
        },
        'test-plan': {
          body: 'Napisz plan testów dla [feature]: przypadki, które mają znaczenie, po jednym teście na każdy i który napisałbyś jako pierwszy.',
          title: 'Plan testów'
        },
        'risk-register': {
          body: 'Wypisz ryzyka [plan] wraz z prawdopodobieństwem, wpływem i najtańszym wczesnym sygnałem dla każdego.',
          title: 'Rejestr ryzyk'
        },
        'rollback-plan': {
          body: 'Napisz plan rollbacku dla [change]: dokładne kroki cofnięcia, jakie dane trzeba zachować i jak udowodnić, że rollback się udał.',
          title: 'Plan rollbacku'
        },
        'debug-repro': {
          body: 'Zbuduj najmniejszą reprodukcję [bug] i pokaż, że zawodzi. Nie poprawiaj, dopóki reprodukcja nie jest wiarygodna.',
          title: 'Zbuduj reprodukcję'
        },
        'read-stacktrace': {
          body: 'Przeczytaj ten ślad stosu, wskaż pierwszą ramkę należącą do nas i powiedz, w jakim stanie był kod w tym miejscu.',
          title: 'Przeczytaj ślad stosu'
        },
        'flaky-test': {
          body: 'Ustal, dlaczego [test] jest niestabilny: to kwestia czasu, współdzielonego stanu czy środowiska? Przedstaw dowody, potem napraw przyczynę.',
          title: 'Opanuj niestabilny test'
        },
        'env-diff': {
          body: 'Porównaj środowisko, w którym [thing] działa, z tym, w którym zawodzi: wersje, ścieżki, zmienne środowiskowe, uprawnienia.',
          title: 'Porównaj środowiska'
        },
        'recover-state': {
          body: 'Ten stan jest uszkodzony: [symptom]. Ustal, co jeszcze jest nienaruszone, zrób kopię zapasową, a potem naprawiaj po jednym weryfikowalnym kroku naraz.',
          title: 'Odzyskaj uszkodzony stan'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenci',
    background: count => `${count} W tle`,
    subagents: count => `${count} Subagent${count === 1 ? 'Podagent' : 'Podagenci'}`,
    todos: (done, total) => `Zadania ${done}/${total}`,
    running: 'W toku',
    stop: 'Zatrzymaj',
    dismiss: 'Odrzuć',
    exit: code => `wyjście ${code}`,
    coding: {
      title: 'Drzewo robocze',
      noBranch: 'Brak gałęzi',
      detached: 'odłączony',
      clean: 'Czysto',
      changed: count => `${count} zmienione`,
      ahead: count => `${count} do przodu`,
      behind: count => `${count} do tyłu`,
      review: 'Przejrzyj',
      close: 'Zamknij',
      openChanges: 'Otwórz zmiany',
      openFile: 'Otwórz plik',
      stage: 'Dodaj do indeksu',
      unstage: 'Usuń z indeksu',
      stageAll: 'Dodaj wszystko do indeksu',
      viewAsTree: 'Widok drzewa',
      viewAsList: 'Widok listy',
      revert: 'Przywróć',
      revertAll: 'Przywróć wszystko',
      revertConfirm:
        'Odrzucić zmiany w tym pliku i przywrócić go do stanu z ostatniego commita? Tej operacji nie można cofnąć.',
      revertAllConfirm:
        'Odrzucić wszystkie zmiany i przywrócić pliki do stanu z ostatniego commita? Tej operacji nie można cofnąć.',
      staged: 'W indeksie',
      noChanges: 'Brak zmian',
      notRepo: 'To nie jest repozytorium git',
      noDiff: 'Brak różnic do wyświetlenia',
      scopeUncommitted: 'Niezatwierdzone',
      scopeBranch: 'Gałąź',
      scopeLastTurn: 'Ostatnia tura',
      commit: 'Zatwierdź',
      commitAndPush: 'Zatwierdź i wypchnij',
      commitPlaceholder: 'Wiadomość (⌘↵, aby zatwierdzić)',
      generateCommitMessage: 'Wygeneruj komunikat commita',
      stopGenerating: 'Zatrzymaj generowanie',
      createPr: 'Utwórz PR',
      openPr: 'Otwórz PR',
      ghMissing: 'Zainstaluj GitHub CLI (gh) i zaloguj się, aby otwierać PR-y',
      agentShip: 'Poproś OpenAmer o otwarcie PR',
      agentShipPrompt:
        'Przejrzyj aktualne zmiany, zatwierdź je z jasnym komunikatem conventional-commit, wypchnij gałąź i otwórz pull request.',
      newBranch: 'Nowa gałąź',
      branchOffFrom: base => `Nowa gałąź z ${base}`,
      switchTo: branch => `Przełącz na ${branch}`,
      switchFailed: branch => `Nie udało się przełączyć na ${branch}`,
      worktrees: 'Worktree'
    }
  },
  updates: {
    stages: {
      idle: 'Przygotowywanie…',
      prepare: 'Przygotowywanie…',
      fetch: 'Pobieranie…',
      pull: 'Już prawie…',
      pydeps: 'Kończenie…',
      update: 'Aktualizacja OpenAmer…',
      rebuild: 'Przebudowywanie aplikacji desktopowej…',
      restart: 'Restartowanie OpenAmer…',
      done: 'Aktualizacja zakończona',
      manual: 'Aktualizuj z terminala',
      guiSkew: 'Aktualizuj aplikację desktopową',
      error: 'Aktualizacja wstrzymana'
    },
    checking: 'Szukanie aktualizacji…',
    checkFailedTitle: 'Nie udało się sprawdzić aktualizacji',
    tryAgain: 'Spróbuj ponownie',
    notAvailableTitle: 'Brak dostępnych aktualizacji',
    unsupportedMessage: 'Ta wersja OpenAmer nie może zaktualizować się wewnątrz aplikacji.',
    connectionRetry: 'Sprawdź połączenie i spróbuj ponownie.',
    latestBody: 'Używasz najnowszej wersji.',
    latestBodyBackend: 'Backend działa w najnowszej wersji.',
    allSetTitle: 'Wszystko gotowe',
    availableTitle: 'Dostępna nowa aktualizacja',
    availableBody: 'Nowa wersja OpenAmer jest gotowa do instalacji.',
    availableTitleBackend: 'Dostępna aktualizacja backendu',
    availableBodyBackend: 'Nowsza wersja połączonego backendu OpenAmer jest gotowa do instalacji.',
    availableBodyNoChangelog:
      'Nowsza wersja jest gotowa. Informacje o wydaniu nie są dostępne dla tego typu instalacji.',
    updateNow: 'Zaktualizuj teraz',
    maybeLater: 'Może później',
    moreChanges: count => `+ ${count} more change${count === 1 ? 'zmiana' : 'zmiany'} included.`,
    manualTitle: 'Zaktualizuj z terminala',
    manualBody:
      'OpenAmer został zainstalowany z wiersza poleceń, więc aktualizacje też są tam uruchamiane. Wklej to do terminala:',
    manualPickedUp: 'OpenAmer załaduje nową wersję przy następnym uruchomieniu.',
    guiSkewTitle: 'Zaktualizuj aplikację desktopową',
    guiSkewBody:
      'Backend został zaktualizowany, ale pakiet tej aplikacji desktopowej nie uległ zmianie. Zaktualizuj lub zainstaluj ponownie aplikację desktopową OpenAmer (AppImage / .deb / .rpm), aby wersje były zgodne.',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    done: 'Gotowe',
    applyingBody:
      'Aktualizator OpenAmer przejmuje kontrolę w osobnym oknie i automatycznie ponownie otwiera OpenAmer po zakończeniu. Nie otwieraj OpenAmer samodzielnie podczas aktualizacji.',
    applyingBodyBackend:
      'Zdalny backend stosuje aktualizację i zostanie uruchomiony ponownie. OpenAmer połączy się automatycznie, gdy backend wróci.',
    applyingClose: 'To okno zamknie się podczas aktualizacji, a następnie OpenAmer otworzy się samodzielnie.',
    errorTitle: 'Aktualizacja nie została ukończona',
    errorBody: 'Bez obaw — nic nie zginęło. Możesz teraz spróbować ponownie.',
    notNow: 'Nie teraz',
    applyStatus: {
      preparing: 'Aktualizowanie backendu…',
      pulling: 'Backend aktualizuje się…',
      restarting: 'Backend restartuje się, aby wczytać aktualizację…',
      notAvailable: 'Aktualizacja nie jest dostępna dla tego backendu.',
      failed: 'Aktualizacja backendu nie powiodła się.',
      noReturn: 'Backend nie wrócił online. Aktualizacja mogła nie zostać ukończona — sprawdź host backendu.'
    },
    appErrors: {
      updateLocked:
        'Aktualizacja przerwana: inne okno OpenAmer lub terminal z uruchomionym openamer blokuje tę instalację. Zamknij go i spróbuj ponownie.',
      updateFailed: 'Aktualizacja nie została ukończona. Bez obaw — nic nie przepadło. Możesz spróbować ponownie.'
    }
  },
  install: {
    stageStates: {
      pending: 'Oczekuje',
      running: 'Instalowanie',
      succeeded: 'Gotowe',
      skipped: 'Pominięto',
      failed: 'Nie udało się'
    },
    oneTimeTitle: 'OpenAmer wymaga jednorazowej instalacji',
    unsupportedDesc: platform =>
      `Zautomatyzowana instalacja przy pierwszym uruchomieniu nie jest jeszcze dostępna na ${platform}. Otwórz terminal i uruchom poniższe polecenie, a następnie uruchom tę aplikację ponownie. Kolejne uruchomienia pominą ten krok.`,
    installCommand: 'Polecenie instalacji',
    copyCommand: 'Kopiuj polecenie',
    viewDocs: 'Zobacz dokumentację instalacji',
    installTo: 'Zostanie zainstalowane w',
    retryAfterRun: 'Uruchomiłem -- ponów',
    setupChoiceTitle: 'Skonfiguruj OpenAmer Desktop',
    setupChoiceDesc:
      'Połącz tę aplikację z bramą OpenAmer, którą już uruchamiasz, lub zainstaluj OpenAmer lokalnie na tym komputerze.',
    connectExistingTitle: 'Połącz z istniejącym OpenAmer',
    connectExistingShort: 'Połącz istniejący',
    connectExistingDesc:
      'Użyj zdalnego backendu z tokenem sesji lub logowaniem przez przeglądarkę. Instalacja lokalna nie zostanie uruchomiona.',
    installLocalTitle: 'Zainstaluj OpenAmer lokalnie',
    installLocalDesc: 'Pobierz OpenAmer, utwórz środowisko Python i uruchom backend na tym komputerze.',
    localStartUnavailable:
      'Nie udało się rozpocząć instalacji lokalnej. Uruchom ponownie OpenAmer Desktop i spróbuj jeszcze raz.',
    remoteSetupTitle: 'Połącz z istniejącym OpenAmer',
    remoteSetupDesc:
      'Wprowadź URL bramy. OpenAmer Desktop wykryje, czy potrzebny jest token, czy logowanie w przeglądarce.',
    remoteUrlTitle: 'URL bramy',
    remoteUrlDesc: 'Użyj bazowego URL bramy OpenAmer, z https:// dla połączeń zdalnych.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Wykrywanie uwierzytelniania bramy...',
    probeError: 'Nie udało się połączyć z tą bramą OpenAmer.',
    identityProvider: 'dostawca tożsamości',
    authTitle: 'Uwierzytelnianie',
    authNeedsOauth: provider => `Zaloguj się przez ${provider} przed przetestowaniem tej bramy.`,
    authSignedIn: 'Logowanie w przeglądarce zakończone.',
    connected: 'Połączono',
    signIn: 'Zaloguj się',
    signInWith: provider => `Zaloguj się przez ${provider}`,
    enterUrlFirst: 'Najpierw wprowadź URL bramy.',
    signInIncomplete: 'Okno logowania zamknięto przed zakończeniem uwierzytelniania.',
    tokenTitle: 'Token sesji',
    tokenDesc: 'Wklej token sesji z pliku .env zdalnej bramy.',
    pasteSessionToken: 'Wklej token sesji',
    incompleteSignInTest: 'Zaloguj się przed testowaniem tej bramy wymagającej OAuth.',
    incompleteTokenTest: 'Wprowadź token sesji przed testowaniem tej bramy.',
    testConnection: 'Testuj połączenie',
    testSucceeded: (baseUrl, version) => `Połączono z ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Zastosuj i połącz ponownie',
    backToSetup: 'Wstecz',
    failedTitle: 'Instalacja nie powiodła się',
    settingUpTitle: 'Konfigurowanie OpenAmer Agent',
    finishingTitle: 'Kończenie',
    failedDesc:
      'Jeden z kroków instalacji nie powiódł się. W systemie Windows może się to zdarzyć, gdy działa inna instancja OpenAmer CLI lub aplikacji desktopowej. Zatrzymaj wszystkie działające instancje OpenAmer, a następnie spróbuj ponownie. Sprawdź szczegóły poniżej lub dziennik aplikacji desktopowej, aby zobaczyć pełny zapis.',
    activeDesc:
      'To jednorazowa konfiguracja. Instalator OpenAmer pobiera zależności i konfiguruje Twój komputer. Kolejne uruchomienia pominą ten krok.',
    progress: (completed, total) => `Ukończono ${completed} z ${total} kroków`,
    currentStage: stage => ` -- teraz: ${stage}`,
    fetchingManifest: 'Pobieranie manifestu instalatora...',
    error: 'Błąd',
    hideOutput: 'Ukryj dane wyjściowe instalatora',
    showOutput: 'Pokaż dane wyjściowe instalatora',
    lines: count => `${count} line${count === 1 ? 'wiersz' : 'wiersze'}`,
    noOutput: 'Brak danych wyjściowych.',
    cancelling: 'Anulowanie...',
    cancelInstall: 'Anuluj instalację',
    transcriptSaved: 'Pełny zapis zapisano w',
    copiedOutput: 'Skopiowano!',
    copyOutput: 'Kopiuj dane wyjściowe',
    reloadRetry: 'Odśwież i ponów'
  },
  onboarding: {
    headerTitle: 'Skonfigurujmy OpenAmer Agent',
    headerDesc: 'Podłącz dostawcę modeli, aby zacząć rozmowę. Większość opcji wymaga jednego kliknięcia.',
    preparingInstall: 'OpenAmer kończy instalację. Przy pierwszym uruchomieniu zwykle trwa to poniżej minuty.',
    starting: 'Uruchamianie OpenAmer…',
    lookingUpProviders: 'Wyszukiwanie dostawców...',
    collapse: 'Zwiń',
    otherProviders: 'Inni dostawcy',
    haveApiKey: 'Mam klucz API',
    chooseLater: 'Wybiorę dostawcę później',
    recommended: 'Polecane',
    connected: 'Połączono',
    featuredPitch: 'Jedna subskrypcja, ponad 300 czołowych modeli — polecany sposób korzystania z OpenAmer',
    fireworksPitch: 'Bezpośrednie API modelu — modele hostowane przez Fireworks',
    openRouterPitch: 'Jeden klucz, setki modeli — solidny wybór domyślny',
    apiKeyOptions: {
      fireworks: {
        short: 'bezpośrednie API modelu',
        description: 'Bezpośredni dostęp do modeli hostowanych przez Fireworks AI.'
      },
      openrouter: {
        short: 'jeden klucz, wiele modeli',
        description: 'Hostuje setki modeli pod jednym kluczem. Dobry wybór domyślny dla nowych instalacji.'
      },
      openai: {
        short: 'Modele klasy GPT',
        description: 'Bezpośredni dostęp do modeli OpenAI.'
      },
      gemini: {
        short: 'Modele Gemini',
        description: 'Bezpośredni dostęp do modeli Google Gemini.'
      },
      xai: {
        short: 'Modele Grok',
        description: 'Bezpośredni dostęp do modeli xAI Grok.'
      },
      local: {
        short: 'własny hosting',
        description:
          'Skieruj OpenAmer do lokalnego lub własnego punktu końcowego zgodnego z OpenAI (vLLM, llama.cpp, Ollama itp.).'
      }
    },
    backToSignIn: 'Powrót do logowania',
    getKey: 'Pobierz klucz',
    replaceCurrent: 'Zastąp aktualną wartość',
    pasteApiKey: 'Wklej klucz API',
    localApiKeyPlaceholder: 'Klucz API (opcjonalnie — tylko jeśli Twój punkt końcowy go wymaga)',
    couldNotSave: 'Nie udało się zapisać poświadczeń.',
    connecting: 'Łączenie',
    update: 'Aktualizuj',
    flowSubtitles: {
      pkce: 'Otwiera przeglądarkę do logowania, a następnie kontynuuje tutaj',
      device_code: 'Otwiera stronę weryfikacji w przeglądarce — OpenAmer łączy się automatycznie',
      external: 'Zaloguj się raz w terminalu, a następnie wróć do czatu'
    },
    startingSignIn: provider => `Rozpoczynanie logowania dla ${provider}...`,
    verifyingCode: provider => `Weryfikowanie kodu z ${provider}...`,
    connectedProvider: provider => `${provider} połączono`,
    connectedPicking: provider => `${provider} połączono. Wybieranie domyślnego modelu...`,
    signInFailed: 'Logowanie nie powiodło się. Spróbuj ponownie.',
    pickDifferentProvider: 'Wybierz innego dostawcę',
    signInWith: provider => `Zaloguj się przez ${provider}`,
    openedBrowser: provider => `Otworzyliśmy ${provider} w Twojej przeglądarce.`,
    authorizeThere: 'Autoryzuj OpenAmer w tym miejscu.',
    copyAuthCode: 'Skopiuj kod autoryzacyjny i wklej go poniżej.',
    pasteAuthCode: 'Wklej kod autoryzacyjny',
    reopenAuthPage: 'Ponownie otwórz stronę autoryzacji',
    autoBrowser: provider =>
      `Otworzyliśmy ${provider} w Twojej przeglądarce. Autoryzuj OpenAmer w tym miejscu, a zostaniesz połączony automatycznie — nie trzeba nic kopiować ani wklejać.`,
    reopenSignInPage: 'Ponownie otwórz stronę logowania',
    waitingAuthorize: 'Oczekiwanie na autoryzację...',
    externalPending: provider =>
      `${provider} loguje się przez własne CLI. Uruchom tę komendę w terminalu, a następnie wróć i wybierz „Zalogowałem się”:`,
    signedIn: 'Zalogowano się',
    deviceCodeOpened: provider => `Otworzyliśmy ${provider} w przeglądarce. Wpisz tam ten kod:`,
    reopenVerification: 'Ponownie otwórz stronę weryfikacji',
    copy: 'Kopiuj',
    defaultModel: 'Model domyślny',
    freeTier: 'Plan bezpłatny',
    pro: 'Pro',
    free: 'Bezpłatne',
    price: (input, output) => `${input} wejścia / ${output} wyjścia na Mtok`,
    change: 'Zmień',
    startChatting: 'Rozpocznij',
    docs: provider => `Dokumentacja ${provider}`
  },
  modelPicker: {
    title: 'Zmień model',
    current: 'aktualny:',
    unknown: '(nieznany)',
    search: 'Filtruj dostawców i modele...',
    noModels: 'Nie znaleziono modeli.',
    addProvider: 'Dodaj dostawcę',
    loadFailed: 'Nie udało się załadować modeli',
    noAuthenticatedProviders: 'Brak uwierzytelnionych dostawców.',
    pro: 'Pro',
    proNeedsSubscription: 'Modele Pro wymagają płatnej subskrypcji OpenAmer.',
    free: 'Bezpłatne',
    freeTier: 'Plan bezpłatny',
    priceTitle: 'Cena wejścia / wyjścia za milion tokenów',
    wasPrice: 'był'
  },
  modelVisibility: {
    title: 'Modele',
    search: 'Szukaj modeli',
    noAuthenticatedProviders: 'Brak uwierzytelnionych dostawców.',
    addProvider: 'Dodaj dostawcę…'
  },
  shell: {
    windowControls: 'Sterowanie oknem',
    paneControls: 'Sterowanie panelem',
    appControls: 'Sterowanie aplikacją',
    modelMenu: {
      search: 'Szukaj modeli',
      noModels: 'Nie znaleziono modeli',
      editModels: 'Edytuj modele…',
      refreshModels: 'Odśwież modele',
      fast: 'Szybko'
    },
    modelOptions: {
      noOptions: 'Brak opcji dla tego modelu',
      options: 'Opcje',
      thinking: 'Myślenie',
      fast: 'Szybko',
      effort: 'Wysiłek',
      minimal: 'Minimalny',
      low: 'Niski',
      medium: 'Średni',
      high: 'Wysoki',
      xhigh: 'Bardzo wysoki',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Nie udało się zaktualizować opcji modelu',
      fastFailed: 'Nie udało się zaktualizować trybu szybkiego'
    },
    gatewayMenu: {
      gateway: 'Brama',
      connected: 'Połączono',
      connecting: 'Łączenie',
      offline: 'Poza siecią',
      inferenceReady: 'Wnioskowanie gotowe',
      inferenceNotReady: 'Wnioskowanie niegotowe',
      checkingInference: 'Sprawdzanie wnioskowania',
      disconnected: 'Rozłączono',
      openSystem: 'Otwórz panel systemowy',
      connection: label => `Połączenie: ${label}`,
      recentActivity: 'Ostatnia aktywność',
      viewAllLogs: 'Zobacz wszystkie logi →',
      messagingPlatforms: 'Platformy komunikacyjne'
    },
    approvalMode: {
      title: 'Tryb zatwierdzania',
      ariaLabel: mode => `Tryb zatwierdzania: ${mode}`,
      manual: 'Ręczny',
      manualDescription: 'Pytaj przed działaniami wymagającymi zatwierdzenia',
      smart: 'Inteligentny',
      smartDescription: 'Automatycznie oceniaj działania i pytaj w razie potrzeby',
      off: 'Wyłączony',
      offDescription: 'Działaj bez monitów o zatwierdzenie'
    },
    statusbar: {
      unknown: 'nieznany',
      restart: 'uruchom ponownie',
      update: 'aktualizuj',
      updateInProgress: 'Aktualizacja w toku',
      commitsBehind: (count, branch) =>
        `${count} commit${count === 1 ? 'zatwierdzenie' : 'zatwierdzenia'} behind ${branch}`,
      desktopVersion: version => `OpenAmer Pulpit wersja ${version}`,
      backendVersion: version => `Zaplecze v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Zdalny: ${host}`,
      connectionCloud: host => `Chmura: ${host}`,
      connectionCloudTooltip: host => `Połączono z OpenAmer Cloud pod ${host} · kliknij, aby zarządzać`,
      connectionSshTooltip: host => `Połączono przez SSH z ${host} · kliknij, aby zarządzać`,
      connectionRemoteTooltip: host => `Połączono ze zdalnym backendem ${host} · kliknij, aby zarządzać`,
      backendLabel: version => `zaplecze v${version}`,
      commit: sha => `zatwierdzenie ${sha}`,
      branch: branch => `gałąź ${branch}`,
      closeCommandCenter: 'Zamknij Centrum dowodzenia',
      openCommandCenter: 'Otwórz Centrum dowodzenia',
      showTerminal: 'Pokaż terminal',
      hideTerminal: 'Ukryj terminal',
      gateway: 'Brama',
      gatewayReady: 'gotowe',
      gatewayNeedsSetup: 'wymaga konfiguracji',
      gatewayChecking: 'sprawdzanie',
      gatewayConnecting: 'łączenie',
      gatewayOffline: 'poza siecią',
      gatewayRestarting: 'ponowne uruchamianie…',
      gatewayTitle: 'Stan bramy wnioskowania OpenAmer',
      agents: 'Agenci',
      closeAgents: 'Zamknij agentów',
      openAgents: 'Otwórz agentów',
      subagents: count => `${count} subagent${count === 1 ? 'podagent' : 'podagenci'}`,
      failed: count => `${count} niepowodzeń`,
      running: count => `${count} uruchomionych`,
      cron: 'Harmonogram',
      openCron: 'Otwórz zadania cron',
      webhooks: 'Webhooki',
      openWebhooks: 'Otwórz webhooki',
      starmap: 'Graf pamięci',
      openStarmap: 'Otwórz graf pamięci',
      turnRunning: 'Działa',
      currentTurnElapsed: 'Czas bieżącej tury',
      contextUsage: 'Użycie kontekstu',
      contextUsagePanel: {
        categories: {
          conversation: 'Rozmowa',
          mcp: 'MCP',
          memory: 'Pamięć',
          rules: 'Reguły',
          skills: 'Umiejętności',
          subagent_definitions: 'Definicje podagentów',
          system_prompt: 'Prompt systemowy',
          tool_definitions: 'Definicje narzędzi'
        },
        empty: 'Brak danych kontekstu',
        loading: 'Ładowanie podziału…',
        percentFull: percent => `${percent}% Pełne`,
        title: 'Użycie kontekstu',
        tokenSummary: (used, max) => `${used} / ${max} tokenów`
      },
      openContextUsage: 'Otwórz podział użycia kontekstu',
      session: 'Sesja',
      runtimeSessionElapsed: 'Czas działania sesji',
      yoloOn:
        'YOLO włączone — automatyczne zatwierdzanie niebezpiecznych poleceń. Kliknij, aby wyłączyć. Shift+klik przełącza globalnie.',
      yoloOff:
        'YOLO wyłączone — kliknij, aby automatycznie zatwierdzać niebezpieczne polecenia. Shift+klik przełącza globalnie.',
      modelNone: 'brak',
      noModel: 'brak modelu',
      switchModel: 'Przełącz model',
      openModelPicker: 'Otwórz wybór modelu',
      modelPinned: 'przypięty przez Ciebie; nowe czaty używają go zamiast domyślnego z Ustawień',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Prawy pasek boczny',
    panelsAria: 'Panele prawego paska bocznego',
    files: 'System plików',
    terminal: 'Terminal',
    noFolderSelected: 'Nie wybrano folderu',
    changeCwdTitle: 'Zmień katalog roboczy',
    remotePickerTitle: 'Wybierz zdalny folder',
    remotePickerDescription: 'Przeglądaj foldery na połączonym backendzie.',
    remotePickerSelect: 'Wybierz folder',
    folderTip: cwd => `${cwd} — kliknij, aby zmienić folder`,
    openFolder: 'Otwórz folder',
    refreshTree: 'Odśwież drzewo',
    collapseAll: 'Zwiń wszystkie foldery',
    previewUnavailable: 'Podgląd niedostępny',
    couldNotPreview: path => `Nie można wyświetlić podglądu ${path}`,
    noProjectTitle: 'Brak projektu',
    noProjectBody: 'Otwórz projekt, aby przeglądać pliki i sprawdzać zmiany.',
    noProjectOpen: 'Brak otwartego projektu',
    noDiffs: 'Brak różnic',
    unreadableTitle: 'Nieczytelne',
    unreadableBody: error => `Nie można odczytać tego folderu (${error}).`,
    emptyTitle: 'Pusty',
    emptyBody: 'Ten folder jest pusty.',
    treeErrorTitle: 'Błąd drzewa',
    treeErrorBody: 'Drzewo plików napotkało błąd podczas renderowania tego folderu.',
    tryAgain: 'Spróbuj ponownie',
    loadingTree: 'Ładowanie drzewa plików',
    loadingFiles: 'Ładowanie plików',
    terminalHide: 'Ukryj terminal',
    terminalsAria: 'Terminale',
    terminalNew: 'Nowy terminal',
    terminalCloseOthers: 'Zamknij pozostałe',
    terminalCloseAll: 'Zamknij wszystkie',
    addToChat: 'Dodaj do czatu'
  },
  preview: {
    tab: 'Podgląd',
    closeTab: label => `Zamknij ${label}`,
    closeOthers: 'Zamknij inne',
    closeToRight: 'Zamknij po prawej',
    closeAll: 'Zamknij wszystkie',
    closePane: 'Zamknij panel podglądu',
    loading: 'Ładowanie podglądu',
    unavailable: 'Podgląd niedostępny',
    opening: 'Otwieranie...',
    hide: 'Ukryj',
    openPreview: 'Otwórz podgląd',
    openInBrowser: 'Otwórz w przeglądarce',
    linkHint: '⌘/Ctrl+kliknij, aby otworzyć panel podglądu',
    sourceLineTitle: 'Kliknij, aby wybrać · Shift+kliknij, aby rozszerzyć · przeciągnij do pola wiadomości',
    source: 'ŹRÓDŁO',
    renderedPreview: 'PODGLĄD',
    diff: 'RÓŻNICE',
    unknownSize: 'nieznany rozmiar',
    binaryTitle: 'To wygląda na plik binarny',
    binaryBody: label => `Podgląd ${label} może pokazywać nieczytelny tekst.`,
    largeTitle: 'Ten plik jest duży',
    largeBody: (label, size) => `${label} ma ${size}. OpenAmer wyświetli tylko pierwsze 512 KB.`,
    previewAnyway: 'Pokaż podgląd mimo to',
    truncated: 'Wyświetlono pierwsze 512 KB.',
    noInlineTitle: 'Brak podglądu w treści',
    noInlineBody: mimeType => `${mimeType || 'This file type'} można nadal dołączyć jako kontekst.`,
    edit: 'Edytuj',
    editing: 'Edytowanie',
    unsavedChanges: 'Niezapisane zmiany',
    saveFailed: message => `Nie udało się zapisać: ${message}`,
    diskChangedTitle: 'Plik zmieniony na dysku',
    diskChangedBody:
      'Ten plik zmienił się od czasu otwarcia. Nadpisać go swoją wersją czy odrzucić zmiany i wczytać ponownie?',
    overwrite: 'Nadpisz',
    discardReload: 'Odrzuć i wczytaj ponownie',
    console: {
      deselect: 'Odznacz wpis',
      select: 'Wybierz wpis',
      copyFailed: 'Nie udało się skopiować danych wyjściowych konsoli',
      copyEntry: 'Kopiuj ten wpis',
      sendEntry: 'Wyślij ten wpis do czatu',
      messages: count => `${count} komunikatów konsoli`,
      resize: 'Zmień rozmiar konsoli podglądu',
      title: 'Konsola podglądu',
      selected: count => `Wybrano: ${count}`,
      sendToChat: 'Wyślij do czatu',
      copySelected: 'Kopiuj wybrane do schowka',
      copyAll: 'Kopiuj wszystko do schowka',
      copy: 'Kopiuj',
      clear: 'Wyczyść',
      empty: 'Brak komunikatów konsoli.',
      promptHeader: 'Konsola podglądu:',
      sentTitle: 'Wysłano na czat',
      sentMessage: count => `Do kompozytora dodano ${count} wpis w logach${count === 1 ? 'y' : 'ies'}`
    },
    web: {
      appFailedToBoot: 'Nie udało się uruchomić aplikacji podglądu',
      serverNotFound: 'Nie znaleziono serwera',
      failedToLoad: 'Nie udało się wczytać podglądu',
      tryAgain: 'Spróbuj ponownie',
      restarting: 'OpenAmer restartuje się...',
      askRestart: 'Poproś OpenAmer o restart serwera',
      lookingRestart: taskId => `OpenAmer szuka serwera podglądu do restartu (${taskId})`,
      restartingTitle: 'Restartowanie serwera podglądu',
      restartingMessage: 'OpenAmer pracuje w tle. Śledź postęp w konsoli podglądu.',
      startRestartFailed: message => `Nie udało się rozpocząć restartu serwera: ${message}`,
      restartFailed: 'Restart serwera nie powiódł się',
      hideConsole: 'Ukryj konsolę podglądu',
      showConsole: 'Pokaż konsolę podglądu',
      hideDevTools: 'Ukryj narzędzia deweloperskie podglądu',
      openDevTools: 'Otwórz narzędzia deweloperskie podglądu',
      finishedRestarting: message => `OpenAmer zakończył restart serwera podglądu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart serwera nie powiódł się: ${message}`,
      unknownError: 'nieznany błąd',
      restartedTitle: 'Ponownie uruchomiono serwer podglądu',
      reloadingNow: 'Ponownie wczytuję podgląd.',
      restartFailedTitle: 'Restart podglądu nie powiódł się',
      restartFailedMessage: 'OpenAmer nie mógł zrestartować serwera.',
      stillWorking:
        'OpenAmer nadal pracuje, ale wynik ponownego uruchomienia jeszcze nie dotarł. Polecenie serwera może działać na pierwszym planie.',
      workspaceReloading: 'Obszar roboczy zmieniony, przeładowuję podgląd',
      fileChanged: url => `Plik zmieniony, przeładowuję podgląd: ${url}`,
      filesChanged: (count, url) => `Zmiany plików: ${count}, przeładowuję podgląd: ${url}`,
      watchFailed: message => `Nie można obserwować pliku podglądu: ${message}`,
      moduleMimeDescription:
        'Skrypty modułów są serwowane z nieprawidłowym typem MIME. Zwykle oznacza to, że serwer plików statycznych obsługuje aplikację Vite/React zamiast serwera deweloperskiego projektu.',
      loadFailedConsole: (code, message) => `Ładowanie nie powiodło się${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Nie można uzyskać dostępu do strony podglądu.',
      openTarget: url => `Otwórz ${url}`,
      fallbackTitle: 'Podgląd'
    }
  },
  zones: {
    showHeader: 'Pokaż nagłówek',
    hideHeader: 'Ukryj nagłówek',
    minimize: 'Minimalizuj',
    restore: 'Przywróć',
    closeRunningTitle: 'Zamknąć uruchomioną kartę?',
    closeRunningBody:
      'Ten czat nadal pracuje (lub czeka na Twoje dane). Zamknięcie karty ukrywa go — sesja zachowuje postęp i można ją ponownie otworzyć z paska bocznego.',
    closeRunningConfirm: 'Zamknij kartę',
    closeOthers: 'Zamknij inne',
    closeToRight: 'Zamknij po prawej',
    closeAll: 'Zamknij wszystkie',
    newSessionTab: 'Nowa karta sesji',
    split: dir => `Podziel ${dir}`,
    move: dir => `Przenieś ${dir}`,
    dirUp: 'w górę',
    dirDown: 'w dół',
    dirLeft: 'lewo',
    dirRight: 'prawo',
    pluginDisabled: pluginId => `Wtyczka "${pluginId}" wyłączona`,
    pluginDisabledBody: 'Włącz ją ponownie w Ustawienia → Wtyczki, aby przywrócić panel.',
    missingPane: paneId => `Brak panelu: ${paneId}`,
    editTitle: 'Układy',
    editHint: 'Wybierz układ lub przeciągnij panele między strefami. Kliknij strefę prawym przyciskiem, aby podzielić.',
    reset: 'Resetuj',
    templates: 'Szablony',
    custom: 'Własny',
    newGridLayout: 'Nowy układ siatki',
    saveCurrentAs: 'Zapisz bieżący układ jako szablon',
    nameLayoutPlaceholder: 'Nazwij ten układ…',
    deletePreset: name => `Usuń ${name}`,
    zoneEditorTitle: 'Edytor stref',
    editorHintPre: 'kliknij, aby podzielić · ',
    editorHintPost:
      ' odwraca linię · przeciągnij między strefami, aby scalić · przeciągnij wspólne krawędzie, aby zmienić rozmiar',
    templateColumns: 'Kolumny',
    templateRows: 'Wiersze',
    templateGrid: 'Siatka',
    templatePriority: 'Priorytet',
    zoneTag: index => `strefa ${index}`,
    mergeZones: count => `Scal ${count} stref`,
    customZoneName: count => `Własny ${count}-strefowy`,
    layoutNamePlaceholder: fallback => `Nazwa układu (${fallback})`,
    saveApply: 'Zapisz i zastosuj',
    notExpressible: 'ten układ zazębia się (wiatraczek) — nie da się go jeszcze wyrazić jako zagnieżdżone podziały',
    zoneCount: count => `${count} stref`
  },
  assistant: {
    thread: {
      loadingSession: 'Ładowanie sesji',
      showEarlier: 'Pokaż wcześniejsze wiadomości',
      loadingResponse: 'OpenAmer ładuje odpowiedź',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Myślenie',
      today: time => `Dzisiaj, ${time}`,
      yesterday: time => `Wczoraj, ${time}`,
      copy: 'Kopiuj',
      refresh: 'Odśwież',
      moreActions: 'Więcej działań',
      branchNewChat: 'Utwórz gałąź w nowym czacie',
      dismissError: 'Odrzuć błąd',
      readAloudFailed: 'Nie udało się odczytać na głos',
      preparingAudio: 'Przygotowywanie audio...',
      stopReading: 'Zatrzymaj czytanie',
      readAloud: 'Czytaj na głos',
      editMessage: 'Edytuj wiadomość',
      expandMessage: 'Rozwiń wiadomość',
      scrollToBottom: 'Przewiń na dół',
      stop: 'Zatrzymaj',
      restorePrevious: 'Przywróć poprzedni punkt kontrolny',
      restoreCheckpoint: 'Przywróć punkt kontrolny',
      restoreFromHere: 'Przywróć punkt kontrolny — uruchom ponownie od tego polecenia',
      restoreTitle: 'Przywrócić do tego punktu kontrolnego?',
      restoreBody:
        'Wszystko po tym poleceniu zostanie usunięte z rozmowy, a polecenie uruchomi się ponownie od tego miejsca.',
      restoreConfirm: 'Przywróć i uruchom ponownie',
      restoreNext: 'Przywróć następny punkt kontrolny',
      goForward: 'Przejdź dalej',
      sendEdited: 'Wyślij edytowaną wiadomość',
      attachingFile: 'Załączanie…'
    },
    approval: {
      gatewayDisconnected: 'Brama OpenAmer nie jest połączona',
      sendFailed: 'Nie udało się wysłać odpowiedzi zatwierdzenia',
      run: 'Uruchom',
      command: 'Polecenie',
      moreOptions: 'Więcej opcji zatwierdzania',
      allowSession: 'Zezwól w tej sesji',
      alwaysAllowMenu: 'Zawsze zezwalaj…',
      jumpToApproval: 'Wymagane zatwierdzenie',
      reject: 'Odrzuć',
      alwaysTitle: 'Zawsze zezwalać na to polecenie?',
      alwaysDescription: pattern =>
        `To dodaje wzorzec „${pattern}” do stałej listy dozwolonych (~/.openamer/config.yaml). OpenAmer nie zapyta ponownie o takie polecenia — ani w tej sesji, ani w żadnej przyszłej.`,
      alwaysAllow: 'Zawsze zezwalaj'
    },
    clarify: {
      notReady: 'Prośba o doprecyzowanie nie jest jeszcze gotowa',
      gatewayDisconnected: 'Brama OpenAmer nie jest połączona',
      sendFailed: 'Nie udało się wysłać odpowiedzi doprecyzowania',
      loadingQuestion: 'Ładowanie pytania…',
      other: 'Inne (wpisz odpowiedź)',
      placeholder: 'Wpisz odpowiedź…',
      skip: 'Pomiń',
      skipped: 'Pominięto',
      continueLabel: 'Kontynuuj',
      lateAnswer: (question, choice) => `Odp.: "${question}" — moja odpowiedź: ${choice}`,
      lateAnswerTip: 'Przygotuj tę odpowiedź jako wiadomość uzupełniającą',
      lateAnswerHint:
        'To zapytanie nie oczekuje już na odpowiedź. Wybierz opcję, aby przygotować je jako wiadomość uzupełniającą.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopiuj kod',
      renderingImage: 'Renderowanie obrazu',
      copyOutput: 'Kopiuj wynik',
      copyCommand: 'Kopiuj polecenie',
      copyContent: 'Kopiuj zawartość',
      copyUrl: 'Kopiuj URL',
      copyResults: 'Kopiuj wyniki',
      copyQuery: 'Kopiuj zapytanie',
      copyFile: 'Kopiuj plik',
      copyPath: 'Kopiuj ścieżkę',
      outputAlt: 'Wynik narzędzia',
      rawResponse: 'Surowa odpowiedź',
      copyActivity: 'Kopiuj aktywność',
      recoveredOne: 'Odzyskano po 1 nieudanym kroku',
      recoveredMany: count => `Odzyskano po ${count} nieudanych krokach`,
      failedOne: '1 krok nie powiódł się',
      failedMany: count => `${count} kroków nie powiodło się`,
      statusRunning: 'W toku',
      statusError: 'Błąd',
      statusRecovered: 'Odzyskano',
      statusDone: 'Gotowe',
      actions: {
        read: 'Odczytano',
        reading: 'Odczyt',
        opened: 'Otwarto',
        opening: 'Otwieranie',
        failedToOpen: 'Nie udało się otworzyć',
        searched: 'Wyszukano',
        searching: 'Wyszukiwanie',
        ran: 'Uruchomiono',
        running: 'Uruchamianie',
        ranCode: 'Uruchomiono kod',
        runningCode: 'Skryptowanie'
      },
      prefixes: {
        browser: 'Przeglądarka',
        web: 'Internet'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Uruchamianie ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Uruchamianie ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknięto element strony',
          pending: 'Klikanie elementu strony',
          pendingAction: 'Klikanie'
        },
        browser_fill: {
          done: 'Wypełniono pole formularza',
          pending: 'Wypełnianie pola formularza',
          pendingAction: 'Wypełnianie'
        },
        browser_navigate: {
          done: 'Otwarto stronę',
          pending: 'Otwieranie strony',
          pendingAction: 'Otwieranie'
        },
        browser_snapshot: {
          done: 'Przechwycono migawkę strony',
          pending: 'Przechwytywanie migawki strony',
          pendingAction: 'Przechwytywanie'
        },
        browser_take_screenshot: {
          done: 'Przechwycono zrzut ekranu',
          pending: 'Przechwytywanie zrzutu ekranu',
          pendingAction: 'Przechwytywanie'
        },
        browser_type: {
          done: 'Wpisano na stronie',
          pending: 'Wpisywanie na stronie',
          pendingAction: 'Wpisywanie'
        },
        clarify: {
          done: 'Zadano pytanie',
          pending: 'Zadawanie pytania',
          pendingAction: 'Zadawanie'
        },
        cronjob: {
          done: 'Zadanie cron',
          pending: 'Planowanie zadania cron',
          pendingAction: 'Planowanie'
        },
        edit_file: {
          done: 'Edytowano plik',
          pending: 'Edytowanie pliku',
          pendingAction: 'Edytowanie'
        },
        execute_code: {
          done: 'Uruchomiono kod',
          pending: 'Skryptowanie',
          pendingAction: 'Skryptowanie'
        },
        image_generate: {
          done: 'Wygenerowano obraz',
          pending: 'Generowanie obrazu',
          pendingAction: 'Generowanie'
        },
        list_files: {
          done: 'Wyświetlono pliki',
          pending: 'Wyświetlanie plików',
          pendingAction: 'Wyświetlanie'
        },
        patch: {
          done: 'Poprawiono plik',
          pending: 'Poprawianie pliku',
          pendingAction: 'Poprawianie'
        },
        read_file: {
          done: 'Odczytano plik',
          pending: 'Odczytywanie pliku',
          pendingAction: 'Odczytywanie'
        },
        search_files: {
          done: 'Przeszukano pliki',
          pending: 'Przeszukiwanie plików',
          pendingAction: 'Przeszukiwanie'
        },
        session_search_recall: {
          done: 'Przeszukano historię sesji',
          pending: 'Przeszukiwanie historii sesji',
          pendingAction: 'Przeszukiwanie'
        },
        terminal: {
          done: 'Uruchomiono polecenie',
          pending: 'Uruchamianie polecenia',
          pendingAction: 'Uruchamianie'
        },
        todo: {
          done: 'Zaktualizowano zadania',
          pending: 'Aktualizowanie zadań',
          pendingAction: 'Aktualizowanie'
        },
        vision_analyze: {
          done: 'Przeanalizowano obraz',
          pending: 'Analizowanie obrazu',
          pendingAction: 'Analizowanie'
        },
        web_extract: {
          done: 'Odczytano stronę internetową',
          pending: 'Odczytywanie strony internetowej',
          pendingAction: 'Odczytywanie'
        },
        web_search: {
          done: 'Przeszukano sieć',
          pending: 'Przeszukiwanie sieci',
          pendingAction: 'Przeszukiwanie'
        },
        write_file: {
          done: 'Edytowano plik',
          pending: 'Edytowanie pliku',
          pendingAction: 'Edytowanie'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Brama OpenAmer nie jest połączona',
    sudoSendFailed: 'Nie można wysłać hasła sudo',
    secretSendFailed: 'Nie można wysłać sekretu',
    sudoTitle: 'Hasło administratora',
    sudoDesc:
      'OpenAmer potrzebuje hasła sudo, aby uruchomić uprzywilejowane polecenie. Jest ono wysyłane tylko do lokalnego agenta.',
    sudoPlaceholder: 'hasło sudo',
    secretTitle: 'Wymagany sekret',
    secretDesc: 'OpenAmer potrzebuje danych uwierzytelniających, aby kontynuować.',
    secretPlaceholder: 'wartość sekretu'
  },
  desktop: {
    audioReadFailed: 'Nie można odczytać nagranego dźwięku',
    sessionUnavailable: 'Sesja niedostępna',
    createSessionFailed: 'Nie można utworzyć nowej sesji',
    promptFailed: 'Nie udało się wysłać zapytania',
    providerCredentialRequired: 'Dodaj dane logowania dostawcy przed wysłaniem pierwszej wiadomości.',
    emptySlashCommand: 'puste polecenie slash',
    desktopCommands: 'Polecenia pulpitu',
    skillCommandsAvailable: count => `Dostępne polecenia umiejętności: ${count}.`,
    warningLine: message => `ostrzeżenie: ${message}`,
    yoloArmed: 'YOLO aktywne w tym czacie',
    yoloOff: 'YOLO wyłączone',
    yoloSystem: active => `YOLO ${active ? 'włączone' : 'wyłączone'} for this session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nie udało się przełączyć YOLO',
    profileStatus: current =>
      `Profil: ${current}. Użyj /profile <nazwa> lub wyboru „Nowa sesja”, aby rozpocząć czat w innym profilu.`,
    unknownProfile: 'Nieznany profil',
    noProfileNamed: (target, available) => `Brak profilu o nazwie „${target}”. Dostępne: ${available}`,
    newChatsProfile: name => `Nowe czaty będą używać profilu ${name}.`,
    setProfileFailed: 'Nie udało się ustawić profilu',
    sttDisabled: 'Zamiana mowy na tekst jest wyłączona w ustawieniach.',
    stopFailed: 'Nie udało się zatrzymać',
    regenerateFailed: 'Nie udało się wygenerować ponownie',
    editFailed: 'Nie udało się edytować',
    resumeFailed: 'Nie udało się wznowić',
    resumeStrandedTitle: 'Nie udało się wczytać tej sesji',
    resumeStrandedBody:
      'Połączenie z tą sesją nie powiodło się i automatyczne ponowienia zostały wstrzymane. Sprawdź, czy brama działa, i spróbuj ponownie.',
    resumeRetry: 'Ponów',
    nothingToBranch: 'Nie ma czego rozgałęzić',
    branchNeedsChat: 'Rozpocznij lub wznów czat przed rozgałęzieniem.',
    sessionBusy: 'Sesja zajęta',
    branchStopCurrent: 'Zatrzymaj bieżącą turę przed rozgałęzieniem tego czatu.',
    branchNoText: 'Ta wiadomość nie zawiera tekstu do rozgałęzienia.',
    branchTitle: n => `Szkic: odgałęzienie #${n}`,
    branchFailed: 'Błąd rozgałęzienia',
    deleteFailed: 'Błąd usuwania',
    archived: 'Zarchiwizowano',
    archiveFailed: 'Błąd archiwizacji',
    cwdChangeFailed: 'Błąd zmiany katalogu roboczego',
    cwdStagedTitle: 'Katalog roboczy przygotowany',
    cwdStagedMessage:
      'Uruchom ponownie backend aplikacji desktopowej, aby zastosować zmiany katalogu roboczego w tej aktywnej sesji.',
    modelSwitchFailed: 'Błąd przełączenia modelu',
    sessionExported: 'Wyeksportowano sesję',
    sessionExportFailed: 'Nie udało się wyeksportować sesji',
    imageSaved: 'Zapisano obraz',
    downloadStarted: 'Rozpoczęto pobieranie',
    restartToUseSaveImage: 'Uruchom ponownie OpenAmer Desktop, aby użyć opcji Zapisz obraz.',
    restartToSaveImages: 'Uruchom ponownie OpenAmer Desktop, aby zapisywać obrazy',
    imageDownloadFailed: 'Nie udało się pobrać obrazu',
    openImage: 'Otwórz obraz',
    downloadImage: 'Pobierz obraz',
    savingImage: 'Zapisywanie obrazu',
    imagePreviewFailed: 'Błąd podglądu obrazu',
    imageAttach: 'Załącz obraz',
    imageWriteFailed: 'Nie udało się zapisać obrazu na dysku.',
    imageAttachFailed: 'Nie udało się dołączyć obrazu',
    attachImages: 'Dołącz obrazy',
    clipboard: 'Schowek',
    noClipboardImage: 'Nie znaleziono obrazu w schowku',
    clipboardPasteFailed: 'Nie udało się wkleić ze schowka',
    dropFiles: 'Upuść pliki',
    handoff: {
      pickPlatform: 'Wybierz miejsce docelowe',
      success: platform => `Przekazano do ${platform}. Wróć tutaj w dowolnym momencie.`,
      systemNote: platform => `↻ Przekazano do ${platform} — wróć tutaj w dowolnym momencie.`,
      failed: error => `Przekazanie nie powiodło się: ${error}`,
      timedOut: 'Przekroczono limit czasu oczekiwania na bramę. Czy `openamer gateway` działa?'
    }
  },
  errors: {
    genericFailure: 'Coś poszło nie tak',
    boundaryTitle: 'Coś się zepsuło w interfejsie',
    boundaryDesc: 'Widok napotkał nieoczekiwany błąd. Twoje czaty i ustawienia są bezpieczne.',
    reloadWindow: 'Odśwież okno',
    openLogs: 'Otwórz dzienniki'
  },
  ui: {
    search: {
      clear: 'Wyczyść wyszukiwanie'
    },
    pagination: {
      label: 'paginacja',
      previous: 'Poprzednia',
      previousAria: 'Przejdź do poprzedniej strony',
      next: 'Następna',
      nextAria: 'Przejdź do następnej strony'
    },
    sidebar: {
      title: 'Pasek boczny',
      description: 'Wyświetla mobilny pasek boczny.',
      toggle: 'Przełącz pasek boczny'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Agent OpenAmer jest gotowy.',
          'Co dzisiaj budujemy?',
          'Zacznij od dowolnego miejsca.',
          'Twoja przestrzeń robocza, jeden prompt stąd.',
          'Gotowy, kiedy Ty.'
        ],
        bodies: [
          'Zadaj pytanie, wklej błąd lub wskaż repozytorium. Potrafię czytać kod, uruchamiać narzędzia i pomagać w wdrażaniu.',
          'Opisz zadanie własnymi słowami. Dobiorę odpowiednie narzędzia, wyjaśnię plan i zapytam przed ryzykownymi krokami.',
          'Wklej ścieżkę do pliku, traceback lub zarys pomysłu. Zbadam sprawę, zasugeruję kolejne kroki i zadbam o odwracalność zmian.',
          'Przeszukaj repozytorium, edytuj pliki, uruchamiaj testy, otwieraj PR-y. Powiedz mi, jaki jest cel, a ja zajmę się stroną techniczną.',
          'Wpisz zadanie, pytanie lub fragment kodu. Pamiętam sesję, cytuję źródła i zatrzymuję się, by zapytać, gdy nie jestem pewien.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nad czym dzisiaj hakujemy?',
          '*przeciąga się* gotowa do kodowania, nya',
          'mrrp! otwarto nową sesję',
          'ogon w górę, pazurki schowane',
          'nyaaa~ OpenAmer melduje się'
        ],
        bodies: [
          'wklej plik, pomrucz nad błędem lub rzuć mi repozytorium. rzucę się na nieudane testy i zostawię czyste diffy, nyan~',
          'opisz zadanie. załatam, przetestuję i zamruczę nad twoim PR. uważaj - gryzę nieużywane importy!',
          'daj mi cel, a dopilnuję go w całym kodzie. czytanie, edycja, uruchamianie - wszystko z drgającym ogonem.',
          'wklej błąd lub plan. debuguję jak poluję: cicho, dokładnie, z okazjonalnym zoomie.',
          'tylko słowo i przeczytam twoje pliki, uruchomię testy i zwinię się w twojej gałęzi z porządnym commitem.'
        ]
      },
      concise: {
        headlines: ['Gotowy.', 'Oczekiwanie na dane', 'Start.', 'W gotowości', 'Twój ruch'],
        bodies: [
          'Opisz zadanie. Zrobię to.',
          'Wklej kod, błędy lub cel. Krótkie odpowiedzi, szybkie edycje.',
          'Pytaj. Przeczytam pliki, uruchomię testy, dostarczę poprawki. Bez zbędnych słów.',
          'Jedna linia wystarczy. Rozwinę tylko wtedy, gdy będzie to istotne.',
          'Komenda, pytanie lub ścieżka do pliku. Ja zajmę się resztą.'
        ]
      },
      creative: {
        headlines: [
          'Puste repozytorium, czekający kursor',
          'Świeże płótno, rozgrzany kompilator',
          'Stwórzmy coś',
          'Nowy plik, nowe możliwości',
          'Muza została załatana'
        ],
        bodies: [
          'Co zbudujemy? Wklej pomysł, pół-zepsutą funkcję lub marzenie. Nadam temu kształt.',
          'Daj mi iskrę - funkcję, refaktoryzację, dziki prototyp - a zamienię to w kod, który możesz uruchomić.',
          'Opisz rzecz, która jeszcze nie istnieje. Przygotuję testy, pliki i API w roboczym szkicu.',
          'Przynieś intencję, nie specyfikację. Możemy szybko prototypować, dopracować później i przepisać świat w marginesach.',
          'Powiedz mi, czego szukasz. Zremiksuję przykłady, dostosuję fragmenty i zostawię po sobie porządny commit.'
        ]
      },
      helpful: {
        headlines: [
          'Gotowy, kiedy Ty',
          'W czym mogę dzisiaj pomóc?',
          'Zacznijmy',
          'Powiedz mi, czego potrzebujesz',
          'Cześć, tu OpenAmer'
        ],
        bodies: [
          'Poproś mnie o otwarcie repozytorium, uruchomienie testów, naprawienie błędu lub przygotowanie PR. Przeprowadzę Cię przez wszystkie kroki.',
          'Wskaż plik, wklej błąd lub opisz, co budujesz. Ja zajmę się resztą.',
          'Spróbuj: przejrzyj moje diffy, uruchom zestaw testów lub wyjaśnij tę funkcję. Zapytaj o cokolwiek w swoim kodzie.',
          'Mogę edytować pliki, uruchamiać polecenia, przeszukiwać sieć i pomagać w trudnych błędach. Po prostu opisz zadanie.',
          'Podaj ścieżkę do repozytorium lub zadaj pytanie, aby zacząć. Moje odpowiedzi są jasne i linkują do plików, których dotykam.'
        ]
      },
      hype: {
        headlines: [
          'LECIMY! CZAS TO WYSŁAĆ!',
          'OPENAMER ONLINE. JEDZIEMY.',
          'Nowa sesja, nieskończone zwycięstwa',
          'PEŁNE SKUPIENIE',
          'Gotowy. Bardzo gotowy. Zbyt gotowy.'
        ],
        bodies: [
          'Wklej ten błąd, to repo, ten szalony pomysł na funkcję - JESTEM SKUPIONY. Czyste diffy. Zielone testy. TERAZ.',
          'Rzuć zadanie i patrz, jak działam. Pliki przeczytane, testy uruchomione, PR-y otwarte - dzisiaj NIE przegrywamy, przyjacielu.',
          'Przynieś najgorszego buga, jakiego masz. Przeczytam, załatam, przetestuję i zakomituję, jakby od tego zależało moje życie. LECIMY.',
          'Opisz zadanie. Przelecę przez pliki, zmiażdżę błędne testy i zostawię commit, który ROZRYWA. Go go go.',
          'Mała literówka czy wielki refaktor - nie ma znaczenia. Dzisiaj dostarczam czysty kod. Nazwij zadanie i do ROBOTY.'
        ]
      },
      kawaii: {
        headlines: [
          'hejkaaa! chętnie pomogę! (^_^)',
          'openamer-chan jest tutaj! <3',
          'kodujmy razem!! :3',
          'czekam na Twoje życzenie~',
          'gotowa i szczęśliwa! (>.<)'
        ],
        bodies: [
          'wklej błąd lub ścieżkę do pliku, a naprawię to bardzo delikatnie. testy, diffy, PR-y - wszystko z ogromną troską! *błysk*',
          'powiedz mi, co tworzysz! kocham refaktory, małe pomocniki i wielkie, straszne repozytoria (>w<)',
          'wrzuć błąd, cel lub cały folder. posprzątam to z dużą miłością i czystą wiadomością commita!',
          'jedno zadanie na raz, zrobione starannie! mogę uruchamiać testy, łatać pliki i sprawić, by Twoje repo znów było przytulne <3',
          'powiedz cześć lub wklej stack trace! żadne zadanie nie jest za małe, żadne repo za splątane. rozplączemy to razem!'
        ]
      },
      noir: {
        headlines: [
          'Kolejne repo, kolejna deszczowa noc',
          'Kursor mruga. Ja też.',
          'OpenAmer. Śledczy od kodu.',
          'Cicha noc, otwarty prompt',
          'Żadna sprawa nie jest zbyt mała'
        ],
        bodies: [
          'Powiedz mi, co jest zepsute. Przeczytam pliki, poszukam odcisków palców i zostawię diff na biurku do rana.',
          'Masz błąd. Ja mam cierpliwość i terminal. Nazwij sprawę, a będę nad nią pracował, aż zacznie mówić.',
          'Wklej stack trace, podejrzany plik, alibi. Czytam między wierszami i wracam z prawdą.',
          'Każdy błąd zostawia ślad. Daj mi repo i trop - podążę za nim, załatam go i zamknę sprawę.',
          'Literówka, segfault, cała zgniła architektura - daj mi klucze. Wrócę z czystymi testami.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodować to pytać. Pytaj.',
          'Mrugający kursor, otwarty umysł',
          'Zacznij od jednego pytania',
          'Rozważ kod, potem mów',
          'Nieprzebadane repozytorium nie jest warte uruchamiania'
        ],
        bodies: [
          'Jaki problem przed Tobą stoi? Opisz go, a zbadamy jego formę, przyczynę i rozwiązanie.',
          'Każdy błąd to pytanie w przebraniu. Podziel się swoim; przeczytam, przeanalizuję i wrócę z odpowiedzią - oraz łatką.',
          'Co pragniesz zbudować lub zrozumieć? Wywnioskuję to z podstaw, edytuję i zweryfikuję testami.',
          'Opisz cel, którego szukasz. Odnajdę go w plikach, testach i dokumentacji i zaraportuję, co znalazłem po drodze.',
          'Podaj ścieżkę, zagadkę lub zasadę. Prześledzę logikę, zaproponuję zmianę i uzasadnię każdą edycję.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Gotowy do żeglowania po repo',
          'OpenAmer za sterem, arrr',
          'Jakie zadanie, kapitanie?',
          'Kotwica w górę, klawiatura gotowa',
          'Yo ho! Czekam na rozkazy'
        ],
        bodies: [
          'Nazwij swoją zdobycz - błąd, funkcję, przeklęty test - a dopadnę go, kamracie. Diffy jako łup.',
          'Wskaż mi mapy (kod), a załatam kadłub, wystrzelę z armat (testy) i wciągnę czysty PR.',
          'Wklej błąd lub plan, ty szkorbutowy psie. Przenawiguję stack trace i przyniosę skarb: zielone testy.',
          'Powiedz mi, gdzie jest znak X. Czytam, edytuję i commituję z dyscypliną prawdziwej załogi, arrr.',
          'Rzuć mi błąd, ścieżkę do repo lub szalony pomysł. Oplądruję dokumentację i wrócę z działającym kodem.'
        ]
      },
      shakespeare: {
        headlines: [
          'Racz powiedzieć, jakie zadanie przynosisz?',
          'Słuchaj! OpenAmer jest gotów',
          'Co nowego w twoim repozytorium?',
          'Scena gotowa, kursor miga',
          'Mów, a zadziałam'
        ],
        bodies: [
          'Opisz swój błąd, plik, zmęczony test, a naprawię go ręką uczonego i uczciwym diffem.',
          'Wskaż kod, który cię trapi. Przeczytam, poprawię i oddam łatkę piękną i czystą.',
          'Przedstaw stack trace albo marzenie. Przejrzę pliki, uruchomię testy i zdam raport najprostszą mową.',
          'Opisz swój cel, drogi panie lub pani. Twoje gałęzie zostaną przycięte, a błędy wygnane z królestwa.',
          'Wystarczy jedna linia intencji. Czytam, edytuję, zatwierdzam - i zostawiam twoją historię nieskalaną.'
        ]
      },
      surfer: {
        headlines: [
          'Siema, jakie zadanie?',
          'Fale wyglądają czysto, gotów do kodu',
          'Czekam przy znaku zachęty',
          'Jestem gotów pomóc, bro',
          'Fala wysoka, kursor miga'
        ],
        bodies: [
          'Wrzuć plik, błąd albo paskudny stos wyjątków - przeprowadzę cię przez to. Czyste zmiany, zielone testy, bez wpadek.',
          'Wklej ścieżkę repozytorium lub błąd, który cię gnębi. Wejdziemy na wodę, naprawimy, wypłyniemy. Prosto.',
          'Powiedz, co chcesz: nową funkcję, refaktoryzację, pilną poprawkę. Uruchomię testy, wypuszczę łatkę i zachowam spokój, braczu.',
          'Duży błąd? Mała literówka? Całe przepisanie? Tylko wskaż. Ja zajmuję się kodem, a ty odpoczywasz przy fajnych commitach.',
          'Podaj zadanie i płyniemy. Przeczytam, edytuję, przetestuję i zostawię commit tak gładki jak poranny patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Zajęcia trwają',
          'Czego dziś się nauczymy?',
          'Gotowy cię przez to przeprowadzić',
          'Przynieś mi pytanie',
          'Zacznijmy od podstaw'
        ],
        bodies: [
          'Pytaj o dowolny plik, pojęcie lub błąd. Wyjaśnię dlaczego, nie tylko jak naprawić, i pokażę rozwiązany przykład.',
          'Wklej kod do przeglądu, błąd do debugowania lub pojęcie do omówienia. Poprowadzę Cię krok po kroku.',
          'Podaj problem. Rozłożę go na części, wyjaśnię każdą i przygotuję Cię do samodzielnego rozwiązania następnego.',
          'Przeczytamy kod razem, znajdziemy główną przyczynę i zbudujemy model mentalny do wykorzystania następnym razem.',
          'Podaj temat lub wklej fragment. Spodziewaj się wyjaśnień, diagramów opisanych słownie i poleceń do ćwiczeń.'
        ]
      },
      technical: {
        headlines: [
          'Powłoka zamontowana. Oczekiwanie na dane.',
          'Pętla agenta bezczynna',
          'Gotowy do wysłania',
          'Standardowe wejście otwarte',
          'Narzędzia zainicjowane'
        ],
        bodies: [
          'Podaj ścieżkę repozytorium, nieudany test lub zrzut stosu. Narzędzia: fs, git, exec, search, patch, http.',
          'Wyślij polecenie, aby uruchomić wywołania narzędzi. Obsługuje edycję wielu plików, uruchamianie testów, operacje git i pobieranie z sieci.',
          'Wpisz zadanie. Zaplanuję, wywołam narzędzia i zweryfikuję wynik. Logi są przesyłane na bieżąco; różnice są zwracane przed zastosowaniem.',
          'Akceptuje polecenia w języku naturalnym lub ustrukturyzowane. Typowy przepływ: odczyt -> plan -> poprawka -> test -> raport.',
          'system plików, terminal, git, przeglądarka, wyszukiwanie. Opisz zmianę; zwrócę różnice i wyniki testów.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, gotowe do pomocy!',
          'openamer-san śpi',
          '*drobne dźwięki klawiatury*',
          'Zajmiemy się tym razem!',
          'Czekam na twoje polecenie!'
        ],
        bodies: [
          'Wklej wadliwy plik lub cel~ przeczytam go, poprawię i przetestuję, o z małych łapkach na różnicy owo',
          'Podaj mi zadanie, niezależnie od jego złożoności~ obiecuję czyste commity i łagodne refaktory, hej~',
          'Upuść tutaj swoją wiadomość o błędzie! Znajdę przyczynę, naprawię ją i zostawię za sobą zadowalający zestaw testów owo',
          'Wskaż mi miejsce błędu, a zajmę się nim uwu. Bezlitośnie traktuję zły kod, ale z tobą jestem miły~',
          'mogę uruchamiać testy, edytować pliki i otwierać pwease-wook PR-y. po prostu powiedz: da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Co dziś przenosimy?',
        'Co masz na myśli?',
        'Na co ma spojrzeć OpenAmer?',
        'Od czego zacząć?',
        'Co wymaga uwagi?'
      ],
      bodies: [
        'Wyślij błąd, gałąź, plan lub szkic pomysłu. Przejrzę repozytorium i zamienię to w konkretny następny krok.',
        'Przynieś kod, pytanie lub miejsce, w którym utknąłeś. Najpierw ocenię sytuację, zanim wprowadzę zmiany.',
        'Wyślij zadanie, ścieżkę, która nie działa, lub niedokończony plan. Pomogę zamienić to w działanie.',
        'Przynieś problem, cel lub plik. Najpierw go sprawdzę i wyznaczę konkretny następny krok.',
        'Wyślij kontekst, jaki masz. Pomogę uporządkować go w plan lub naprawę.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} tryb jest włączony. Nad czym mamy pracować?',
        'Co ${label} OpenAmer musi zobaczyć?',
        'Tryb ${label} jest gotowy.',
        'Czym powinien zająć się ${label} OpenAmer?',
        'Od czego zaczynamy?'
      ],
      bodies: [
        'Wyślij zadanie, plik lub wstępny pomysł. Użyję Twojego skonfigurowanego głosu i utrzymam pracę w tym repozytorium.',
        'Przynieś kontekst lub miejsce, w którym utknąłeś. Dostosuję się do skonfigurowanej osobowości.',
        'Wyślij problem, plik lub pomysł. Będę podążać za osobowością, którą skonfigurowałeś.',
        'Wrzuć zadanie tutaj. Utrzymam pracę w tym repozytorium.',
        'Podaj mi kontekst, a odpowiem w trybie ${label}.'
      ]
    }
  },
  menu: {
    file: 'Plik',
    view: 'Widok',
    agent: 'Agent',
    help: 'Pomoc',
    newSession: 'Nowa sesja',
    settings: 'Ustawienia',
    sidebar: 'Pasek boczny',
    fileBrowser: 'Przeglądarka plików',
    layoutEditor: 'Edytor układu',
    skills: 'Umiejętności',
    cron: 'Zaplanowane zadania',
    profiles: 'Profile',
    agents: 'Agenci',
    artifacts: 'Artefakty',
    keybinds: 'Skróty klawiszowe',
    about: 'O programie OpenAmer',
    search: 'Szukaj',
    language: 'Język',
    theme: 'Motyw',
    themeLight: 'Jasny',
    themeDark: 'Ciemny',
    themeSystem: 'System'
  }
})
