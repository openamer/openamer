import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/cs'

// cs — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const cs = defineLocale({
  common: {
    apply: 'Použít',
    back: 'Zpět',
    save: 'Uložit',
    saving: 'Ukládání…',
    cancel: 'Zrušit',
    change: 'Změnit',
    choose: 'Vybrat',
    clear: 'Vymazat',
    close: 'Zavřít',
    collapse: 'Sbalit',
    confirm: 'Potvrdit',
    connect: 'Připojit',
    connecting: 'Připojování',
    continue: 'Pokračovat',
    copied: 'Zkopírováno',
    copy: 'Kopírovat',
    copyFailed: 'Kopírování se nezdařilo',
    delete: 'Smazat',
    docs: 'Dokumentace',
    done: 'Hotovo',
    error: 'Chyba',
    expand: 'Rozbalit',
    failed: 'Selhalo',
    formatJson: 'Formátovat JSON',
    free: 'Zdarma',
    loading: 'Načítání…',
    notSet: 'Nenastaveno',
    refresh: 'Obnovit',
    remove: 'Odebrat',
    replace: 'Nahradit',
    retry: 'Zkusit znovu',
    run: 'Spustit',
    send: 'Odeslat',
    set: 'Nastavit',
    skip: 'Přeskočit',
    update: 'Aktualizovat',
    tryHint: term => `Zkuste „${term}“`,
    on: 'Zapnuto',
    off: 'Vypnuto'
  },
  fileMenu: {
    revealFinder: 'Zobrazit ve Finder',
    revealExplorer: 'Zobrazit v Průzkumníku souborů',
    revealFileManager: 'Otevřít nadřazenou složku',
    revealInSidebar: 'Zobrazit ve stromu souborů',
    copyPath: 'Kopírovat cestu',
    copyRelativePath: 'Kopírovat relativní cestu',
    rename: 'Přejmenovat…',
    delete: 'Smazat',
    renameTitle: 'Přejmenování',
    renameLabel: 'Nový název',
    deleteTitle: name => `Smazat ${name}?`,
    deleteBody: 'Položka bude přesunuta do Koše — lze ji tam obnovit.',
    pathCopied: 'Cesta zkopírována'
  },
  boot: {
    ready: 'OpenAmer Desktop je připraven',
    desktopBootFailedWithMessage: message => `Spuštění desktopu selhalo: ${message}`,
    steps: {
      connectingGateway: 'Připojování k desktopové bráně',
      loadingSettings: 'Načítání nastavení OpenAmer',
      loadingSessions: 'Načítání nedávných sezení',
      startingDesktopConnection: 'Spouštění desktopového připojení',
      startingOpenAmerDesktop: 'Spouštění OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proces OpenAmer na pozadí skončil.',
      backgroundExitedDuringStartup: 'Proces OpenAmer na pozadí skončil během spouštění.',
      backendStopped: 'Backend byl zastaven',
      desktopBootFailed: 'Spuštění desktopu selhalo',
      gatewayConnectionLost: 'Spojení s bránou bylo ztraceno',
      gatewaySignInRequired: 'Vyžadováno přihlášení ke bráně',
      ipcBridgeUnavailable: 'Desktopový IPC-most není dostupný.'
    },
    failure: {
      title: 'OpenAmer se nepodařilo spustit',
      description:
        'Brána na pozadí se nespustila. Zkuste jeden z kroků obnovy níže. Nic zde nesmaže vaše konverzace ani nastavení.',
      remoteTitle: 'Vyžadováno přihlášení ke vzdálené bráně',
      remoteDescription:
        'Vaše relace vzdálené brány vypršela. Přihlaste se znovu kvůli obnovení spojení. Nic zde nesmaže vaše konverzace ani nastavení.',
      retry: 'Zkusit znovu',
      repairInstall: 'Opravit instalaci',
      useLocalGateway: 'Použít místní bránu',
      gatewaySettings: 'Nastavení brány',
      back: 'Zpět',
      openLogs: 'Otevřít protokoly',
      repairHint: 'Oprava znovu spustí instalační program a na novém počítači může trvat několik minut.',
      remoteSignInHint: signInLabel =>
        `Odhlásí uloženou relaci vzdáleného prohlížeče a poté otevře ${signInLabel}. Pomocí „Použít místní bránu“ se vrátíte k vestavěnému backendu.`,
      signOutAndSignIn: 'Odhlásit a přihlásit',
      remoteFailureHint: 'Zkontrolujte URL a přihlášení v nastavení brány, nebo přejděte na místní bránu.',
      hideRecentLogs: 'Skrýt nedávné protokoly',
      showRecentLogs: 'Zobrazit nedávné protokoly',
      signedInTitle: 'Přihlášeno',
      signedInMessage: 'Obnovování spojení se vzdálenou bránou…',
      signInIncompleteTitle: 'Přihlášení neúplné',
      signInIncompleteMessage: 'Okno přihlášení se zavřelo před dokončením ověření.',
      signInFailed: 'Přihlášení selhalo',
      signInToRemoteGateway: 'Přihlásit ke vzdálené bráně',
      signInWithProvider: provider => `Přihlásit se přes ${provider}`,
      identityProvider: 'váš poskytovatel identity'
    }
  },
  notifications: {
    region: 'Oznámení',
    hide: 'Skrýt',
    show: 'Zobrazit',
    more: count => `${count} dalších ${count === 1 ? 'oznámení' : 'oznámení'}`,
    clearAll: 'Vymazat vše',
    dismiss: 'Zrušit oznámení',
    details: 'Podrobnosti',
    copyDetail: 'Kopírovat podrobnosti',
    copyDetailFailed: 'Podrobnosti oznámení nelze zkopírovat',
    backendOutOfDateTitle: 'Backend je zastaralý',
    backendOutOfDateMessage:
      'Váš OpenAmer backend je starší než tato desktopová verze a nemusí fungovat správně. Aktualizujte je, aby byly sladěny.',
    installMethodUnsupportedTitle: 'Nepodporovaný způsob instalace',
    updateOpenAmer: 'Aktualizovat OpenAmer',
    updateReadyTitle: 'Aktualizace připravena',
    updateReadyMessage: count => `K dispozici ${count} nová ${count === 1 ? 'změna' : 'změny'}.`,
    seeWhatsNew: 'Zobrazit novinky',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vyžaduje ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs odmítl klíč API (401).',
      gatewayAuthFailed: 'Ověření brány selhalo — zkontrolujte svůj API_SERVER_KEY.',
      methodNotAllowed:
        'Desktopový backend odmítl tento požadavek (405 Method Not Allowed). Zkuste restartovat OpenAmer Desktop.',
      microphonePermission: 'Oprávnění k mikrofonu bylo zamítnuto.',
      openaiRejectedApiKey: 'OpenAI odmítl klíč API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI odmítl klíč API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS vyžaduje VOICE_TOOLS_OPENAI_KEY nebo OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Nakonfigurujte převod řeči na text pro použití hlasového režimu.',
      couldNotStartSession: 'Hlasovou relaci nelze spustit',
      microphoneAccessDenied: 'Přístup k mikrofonu byl zamítnut.',
      microphoneConstraintsUnsupported: 'Toto zařízení nepodporuje omezení mikrofonu.',
      microphoneFailed: 'Selhání mikrofonu',
      microphoneInUse: 'Mikrofon už používá jiná aplikace.',
      microphonePermissionDenied: 'Oprávnění k mikrofonu bylo zamítnuto.',
      microphoneStartFailed: 'Nahrávání mikrofonu nelze spustit.',
      microphoneUnsupported: 'Toto prostředí nepodporuje nahrávání z mikrofonu.',
      noMicrophone: 'Nebyl nalezen žádný mikrofon.',
      noSpeechDetected: 'Nezjištěna žádná řeč',
      playbackFailed: 'Přehrávání hlasu selhalo',
      recordingFailed: 'Nahrávání hlasu selhalo',
      transcriptionFailed: 'Přepis hlasu selhal',
      transcriptionUnavailable: 'Přepis hlasu zatím není dostupný.',
      tryRecordingAgain: 'Zkuste nahrát znovu.',
      unavailable: 'Hlas není dostupný'
    },
    native: {
      approvalTitle: 'Vyžadováno schválení',
      approveAction: 'Schválit',
      rejectAction: 'Odmítnout',
      inputTitle: 'Vyžadován vstup',
      inputBody: 'OpenAmer čeká na vaši odpověď.',
      turnDoneTitle: 'OpenAmer dokončil',
      turnDoneBody: 'Odpověď je připravena.',
      turnErrorTitle: 'Kolo selhalo',
      backgroundDoneTitle: 'Úloha na pozadí dokončena',
      backgroundFailedTitle: 'Úloha na pozadí selhala',
      creditsTitle: 'Kredity'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softwarové vykreslování aktivní — zjištěn vzdálený displej (${reason}). GPU akcelerace je zakázána, aby se zabránilo mrání.`
  },
  billingBlock: {
    titleOpenamer: 'Došly kredity OpenAmer',
    titleProvider: provider => `Došly kredity — ${provider}`,
    fallbackMessage: 'Váš účet nemá žádné kredity. Přidejte kredity pro pokračování.',
    openBilling: 'Otevřít fakturaci',
    addCredits: 'Přidat kredity',
    dismiss: 'Zrušit'
  },
  titlebar: {
    hideSidebar: 'Skrýt postranní panel',
    showSidebar: 'Zobrazit postranní panel',
    search: 'Hledat',
    searchTitle: 'Hledat sezení, zobrazení a akce',
    swapSidebarSides: 'Přehodit stranu postranního panelu',
    swapSidebarSidesTitle: 'Vyměnit strany sezení a průzkumníka souborů',
    hideRightSidebar: 'Skrýt pravý postranní panel',
    showRightSidebar: 'Zobrazit pravý postranní panel',
    muteHaptics: 'Ztlumit haptiku',
    unmuteHaptics: 'Zapnout haptiku',
    openSettings: 'Otevřít nastavení',
    openStarmap: 'Otevřít graf paměti',
    openKeybinds: 'Klávesové zkratky',
    layoutEditor: 'Editor rozvržení',
    layoutEditorTitle: 'Editor rozvržení — Cmd/Ctrl+klik obnoví rozvržení',
    minimize: 'Minimalizovat',
    maximize: 'Maximalizovat',
    closeWindow: 'Zavřít'
  },
  keybinds: {
    title: 'Klávesové zkratky',
    subtitle: open => `Klikněte na zkratku pro přenastavení · ${open} znovu otevře tento panel.`,
    search: 'Hledat zkratky…',
    rebind: 'Přenastavit',
    reset: 'Obnovit výchozí',
    resetAll: 'Obnovit vše',
    pressKey: 'Stiskněte klávesu…',
    set: 'nastavit',
    conflictWith: label => `Také přiřazeno k „${label}”`,
    categories: {
      composer: 'Kompozér',
      profiles: 'Profily',
      session: 'Relace',
      navigation: 'Navigace',
      view: 'Zobrazení'
    },
    actions: {
      'keybinds.openPanel': 'Otevřít klávesové zkratky',
      'nav.commandPalette': 'Otevřít paletu příkazů',
      'nav.commandCenter': 'Otevřít centrum příkazů',
      'nav.settings': 'Otevřít nastavení',
      'nav.profiles': 'Otevřít profily',
      'nav.skills': 'Otevřít dovednosti',
      'nav.messaging': 'Otevřít zprávy',
      'nav.artifacts': 'Otevřít artefakty',
      'nav.cron': 'Otevřít naplánované úlohy',
      'nav.agents': 'Otevřít agenty',
      'session.new': 'Nová relace',
      'session.newTab': 'Nová záložka relace',
      'session.newWindow': 'Nové okno',
      'session.next': 'Další relace',
      'session.prev': 'Předchozí relace',
      'session.slot.1': 'Přepnout na nedávnou relaci 1',
      'session.slot.2': 'Přepnout na nedávnou relaci 2',
      'session.slot.3': 'Přepnout na nedávnou relaci 3',
      'session.slot.4': 'Přepnout na nedávnou relaci 4',
      'session.slot.5': 'Přepnout na nedávnou relaci 5',
      'session.slot.6': 'Přepnout na nedávnou relaci 6',
      'session.slot.7': 'Přepnout na nedávnou relaci 7',
      'session.slot.8': 'Přepnout na nedávnou relaci 8',
      'session.slot.9': 'Přepnout na nedávnou relaci 9',
      'session.focusSearch': 'Hledat relace',
      'session.togglePin': 'Připnout / odpojit aktuální relaci',
      'workspace.newWorktree': 'Nový worktree',
      'composer.focus': 'Zaměřit kompozér',
      'composer.modelPicker': 'Otevřít výběr modelu',
      'composer.voice': 'Spustit / zastavit hlasový rozhovor',
      'view.toggleSidebar': 'Přepnout postranní panel relací',
      'view.toggleRightSidebar': 'Přepnout prohlížeč souborů',
      'view.toggleReview': 'Přepnout panel revize',
      'view.showFiles': 'Zobrazit prohlížeč souborů',
      'view.showTerminal': 'Přepnout terminál',
      'view.newTerminal': 'Nový terminál',
      'view.nextTerminal': 'Další terminál',
      'view.prevTerminal': 'Předchozí terminál',
      'view.closeTerminal': 'Zavřít terminál',
      'view.terminalSelection': 'Odeslat výběr terminálu do composeru',
      'view.closeTab': 'Zavřít kartu',
      'view.reopenTab': 'Znovu otevřít zavřenou kartu',
      'view.flipPanes': 'Prohodit strany postranního panelu',
      'appearance.toggleMode': 'Přepnout světlý / tmavý',
      'profile.default': 'Přepnout na výchozí profil',
      'profile.switch.1': 'Přepnout na profil 1',
      'profile.switch.2': 'Přepnout na profil 2',
      'profile.switch.3': 'Přepnout na profil 3',
      'profile.switch.4': 'Přepnout na profil 4',
      'profile.switch.5': 'Přepnout na profil 5',
      'profile.switch.6': 'Přepnout na profil 6',
      'profile.switch.7': 'Přepnout na profil 7',
      'profile.switch.8': 'Přepnout na profil 8',
      'profile.switch.9': 'Přepnout na profil 9',
      'profile.switch.10': 'Přepnout na profil 10',
      'profile.switch.11': 'Přepnout na profil 11',
      'profile.switch.12': 'Přepnout na profil 12',
      'profile.switch.13': 'Přepnout na profil 13',
      'profile.switch.14': 'Přepnout na profil 14',
      'profile.switch.15': 'Přepnout na profil 15',
      'profile.switch.16': 'Přepnout na profil 16',
      'profile.switch.17': 'Přepnout na profil 17',
      'profile.switch.18': 'Přepnout na profil 18',
      'profile.next': 'Další profil',
      'profile.prev': 'Předchozí profil',
      'profile.toggleAll': 'Přepnout zobrazení všech profilů',
      'profile.create': 'Vytvořit profil',
      'composer.send': 'Odeslat zprávu',
      'composer.newline': 'Vložit nový řádek',
      'composer.steer': 'Řídit běžící kolo',
      'composer.queue': 'Zařadit zprávu do fronty',
      'composer.sendQueued': 'Odeslat další frontové kolo',
      'composer.mention': 'Odkazovat soubory, složky, URL',
      'composer.slash': 'Paleta příkazů se lomítkem',
      'composer.help': 'Rychlá nápověda',
      'composer.history': 'Procházet bublinu / historii',
      'composer.cancel': 'Zavřít bublinu · zrušit běh'
    }
  },
  language: {
    label: 'Jazyk',
    description: 'Vyberte jazyk desktopového rozhraní.',
    saving: 'Ukládání jazyka…',
    saveError: 'Aktualizace jazyka selhala',
    switchTo: 'Změnit jazyk',
    searchPlaceholder: 'Hledat jazyky…',
    noResults: 'Nebyly nalezeny žádné jazyky'
  },
  settings: {
    closeSettings: 'Zavřít nastavení',
    exportConfig: 'Exportovat konfiguraci',
    importConfig: 'Importovat konfiguraci',
    resetToDefaults: 'Obnovit výchozí hodnoty',
    resetConfirm: 'Obnovit všechna nastavení na výchozí hodnoty OpenAmer?',
    exportFailed: 'Export selhal',
    resetFailed: 'Obnovení selhalo',
    nav: {
      providers: 'Poskytovatelé',
      providerAccounts: 'Účty',
      providerApiKeys: 'Klíče API',
      providerCustomEndpoints: 'Vlastní koncové body',
      gateway: 'Brána',
      apiKeys: 'Nástroje a klíče',
      keybinds: 'Klávesové zkratky',
      keysTools: 'Nástroje',
      keysSettings: 'Nastavení',
      mcp: 'MCP',
      archivedChats: 'Archivované konverzace',
      about: 'O aplikaci',
      billing: 'Fakturace',
      notifications: 'Oznámení',
      plugins: 'Pluginy',
      groups: {
        chat: 'Chat a odpovědi',
        connect: 'Přístup a klíče',
        behavior: 'Chování',
        surface: 'Rozhraní',
        system: 'Systém'
      },
      appearanceViews: {
        display: 'Zobrazení',
        language: 'Jazyk',
        pet: 'Společník',
        theme: 'Motiv'
      },
      modelViews: {
        main: 'Hlavní model',
        fallback: 'Záložní modely',
        auxiliary: 'Pomocné modely',
        subagents: 'Subagenti',
        moa: 'Směs agentů'
      }
    },
    plugins: {
      title: 'Doplněky pro desktop',
      blurb:
        'Rozšíření UI načtená do této aplikace — zabalená s buildem nebo vložená do složky desktop-plugins (včetně těch, které zapisuje OpenAmer). Zakázání odstraňuje plugin za běhu a trvá i po restartu.',
      count: n => `${n} nainstalováno`,
      openFolder: 'Otevřít složku pluginů',
      rescan: 'Přeprohledat',
      reveal: 'Zobrazit v správci souborů',
      enable: 'Povolit',
      disable: 'Zakázat',
      failed: 'selhalo',
      empty: 'Žádné desktopové pluginy nejsou nainstalovány.',
      kinds: {
        bundled: 'sbalené',
        disk: 'na disku',
        runtime: 'běh'
      },
      manage: 'Správa pluginů agenta'
    },
    notifications: {
      title: 'Upozornění',
      intro:
        'Nativní desktopová upozornění, oddělená od v aplikaci. Jsou lokální pro zařízení – každý počítač si uchovává vlastní nastavení.',
      enableAll: 'Povolit upozornění',
      enableAllDesc: 'Hlavní přepínač. Vypněte pro potlačení všech upozornění níže.',
      focusedHint: 'Upozornění na dokončení se spouští pouze když je OpenAmer na pozadí.',
      kinds: {
        approval: {
          label: 'Potřebné schválení',
          description: 'Příkaz čeká na vaše schválení nebo zamítnutí.'
        },
        input: {
          label: 'Potřebný vstup',
          description: 'OpenAmer se zeptal nebo potřebuje heslo nebo tajemství.'
        },
        turnDone: {
          label: 'Odpověď připravena',
          description: 'Kolo skončilo, zatímco byl OpenAmer na pozadí.'
        },
        turnError: {
          label: 'Kolo selhalo',
          description: 'Kolo skončilo s chybou.'
        },
        backgroundDone: {
          label: 'Úloha na pozadí dokončena',
          description: 'Příkaz terminálu na pozadí byl dokončen.'
        },
        credits: {
          label: 'Upozornění kreditů',
          description: 'Přístup k kreditům je pozastaven nebo obnoven.'
        }
      },
      test: 'Odeslat testovací upozornění',
      testTitle: 'OpenAmer',
      testBody: 'Upozornění fungují.',
      testSent:
        'Test odeslán. Pokud se nic nezobrazí, zkontrolujte oprávnění upozornění v OS a režim Soustředění/Nerušit.',
      testUnsupported: 'Tento systém nepodporuje nativní upozornění.',
      completionSoundTitle: 'Zvuk dokončení',
      completionSoundDesc: 'Přehrává se po skončení tahu agenta. Vyberte předvolbu a přehrajte ji zde.',
      completionSoundPreview: 'Náhled'
    },
    sections: {
      model: 'Model',
      chat: 'Konverzace',
      appearance: 'Vzhled',
      workspace: 'Pracovní prostor',
      safety: 'Bezpečnost',
      memory: 'Paměť a kontext',
      voice: 'Hlas',
      advanced: 'Pokročilé'
    },
    searchPlaceholder: {
      about: 'O OpenAmer Desktop',
      config: 'Hledat nastavení...',
      gateway: 'Připojení brány...',
      keys: 'Hledat klíče API...',
      mcp: 'Hledat servery MCP...',
      sessions: 'Hledat archivované relace...'
    },
    modeOptions: {
      light: {
        label: 'Světlý',
        description: 'Světlé povrchy'
      },
      dark: {
        label: 'Tmavý',
        description: 'Prostor s nízkým oslněním'
      },
      system: {
        label: 'Systém',
        description: 'Následovat vzhled systému'
      }
    },
    appearance: {
      title: 'Vzhled',
      intro:
        'Toto jsou předvolby zobrazení jen pro desktop. Režim řídí jas; motiv řídí paletu akcentů a styl konverzace.',
      colorMode: 'Barevný režim',
      colorModeDesc: 'Vyberte pevný režim nebo nechte OpenAmer následovat nastavení systému.',
      toolViewTitle: 'Zobrazení volání nástrojů',
      toolViewDesc: 'Produkt skrývá surová data nástrojů; Technické zobrazuje kompletní vstup/výstup.',
      uiScaleTitle: 'Měřítko rozhraní',
      uiScaleDesc: (percent: number) =>
        `Škáluje text a ovládací prvky v celé aplikaci. Funguje také Cmd/Ctrl s +, - a 0. Aktuální: ${percent} %.`,
      translucencyTitle: 'Průhlednost okna',
      translucencyDesc: 'Viděte svou plochu skrz celé okno. Pouze macOS a Windows.',
      backdropTitle: 'Pozadí konverzace',
      backdropDesc: 'Tmavý obraz sochy za konverzací.',
      embedsTitle: 'Vložený obsah',
      embedsDesc:
        'Bohaté náhledy se načítají z webů třetích stran (YouTube, X, …). „Zeptat se“ zobrazuje zástupný symbol, dokud každý nepovolíte; „Vždy“ je načítá automaticky; „Vypnuto“ ponechá jen odkazy.',
      embedsAsk: 'Zeptat se',
      embedsAlways: 'Vždy',
      embedsOff: 'Vypnuto',
      embedsReset: (count: number) => `Reset ${count} povolen ${count === 1 ? 'služba' : 'služby'}`,
      product: 'Produkt',
      productDesc: 'Přátelská aktivita nástrojů se stručnými souhrny.',
      technical: 'Technické',
      technicalDesc: 'Zahrnuje surové argumenty/výsledky a detaily nízké úrovně.',
      themeTitle: 'Motiv',
      themeDesc: 'Pouze desktopové palety. Vybraný režim se aplikuje navrch.',
      themeProfileNote: profile => `Uloženo pro profil ${profile} — každý profil si uchovává vlastní motiv.`,
      installTitle: 'Nainstalovat z VS Code',
      installDesc:
        'Vložte ID rozšíření z Marketplace (např. dracula-theme.theme-dracula) a jeho barevný motiv se převede na desktopovou paletu.',
      installPlaceholder: 'vydavatel.rozšíření',
      installButton: 'Instalovat',
      installing: 'Instalace…',
      installError: 'Tento motiv nelze nainstalovat.',
      installed: name => `Nainstalováno „${name}“.`,
      removeTheme: 'Odebrat motiv',
      importedBadge: 'Importováno',
      pet: {
        title: 'Mazlíček',
        intro:
          'Přijměte animovaného mazlíčka Petdex, který plave nad aplikací a reaguje na to, co dělá OpenAmer — běží při spuštění nástrojů, slaví úspěch, smutní při chybách.',
        restartHint:
          'Mazlíčci vyžadují rychlý restart — běžící aplikace byla spuštěna před přidáním této funkce. Ukončete a znovu otevřete OpenAmer, pak se vraťte sem.',
        on: 'Zapnuto',
        off: 'Vypnuto',
        scaleTitle: 'Velikost',
        scaleDesc: 'Změňte velikost plovoucího mazlíčka. Platí všude okamžitě.',
        roamTitle: 'Toulat se',
        roamDesc: 'Nechte mazlíčka putovat oknem, když je nečinný.',
        chooseTitle: 'Vyberte mazlíčka',
        chooseDesc: 'Výběr nainstaluje ho (pokud je potřeba) a aktivuje.',
        searchPlaceholder: 'Hledat mazlíčky…',
        unreachable: 'Nelze načíst galerii petdex. Zkontrolujte připojení a znovu otevřete tuto stránku.',
        noMatch: query => `Žádné mazlíčky neodpovídají „${query}“.`,
        installedTag: 'nainstalováno',
        generatedTag: 'Vygenerováno',
        countCapped: (cap, total) => `Zobrazuji ${cap} z ${total} — napište pro zúžení.`,
        count: n => `${n} ${n === 1 ? 'mazlíček' : 'mazlíčci'}.`,
        uninstall: name => `Odinstalovat ${name}`,
        delete: name => `Smazat ${name}`,
        deleteTitle: name => `Smazat ${name}?`,
        deleteBody: 'Toto trvale smaže mazlíčka — nelze ho znovu nainstalovat.',
        deleteConfirm: 'Smazat',
        rename: name => `Přejmenovat ${name}`,
        renameTitle: 'Přejmenovat mazlíčka',
        renamePlaceholder: 'Jméno mazlíčka',
        renameSave: 'Uložit',
        exportPet: name => `Exportovat ${name}`,
        adoptFailed: slug => `Nelze adoptovat ${slug}`,
        uninstallFailed: slug => `Nelze odinstalovat ${slug}`,
        renameFailed: slug => `Nelze přejmenovat ${slug}`,
        exportFailed: slug => `Nelze exportovat ${slug}`,
        noneAvailable: 'Žádné mazlíčky k zapnutí momentálně nejsou k dispozici.',
        turnOnFailed: 'Nelze zapnout mazlíčka.',
        turnOffFailed: 'Nelze vypnout mazlíčka.'
      },
      themeDescriptions: {
        cyberpunk: 'Neonová zelená na černém — terminál Matrix',
        ember: 'Teplá karmínová a bronzová — nálada sváráčovny',
        midnight: 'Hluboká modro-fialová s chladnými akcenty',
        mono: 'Čistá šedá — minimalistické a soustředěné',
        openamer: 'Skleněné neutrální tóny s modrými akcenty OpenAmer',
        'openamer-2026': 'Neutrální šedé, téměř černé akce, pillový composer — standard roku 2026',
        slate: 'Chladná břidlicová modrá — soustředěný vývojářský motiv',
        'openamer-2027': 'Vrstvené papírové plátno, obsidiánová tma, jeden modrý signál — standard roku 2027'
      },
      themeSearchPlaceholder: 'Hledejte ve svých motivech nebo na VS Code Marketplace…',
      themeMarketplaceTag: 'Z VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Verze ${value}`,
      versionUnavailable: 'Verze není k dispozici',
      updates: 'Aktualizace',
      checkNow: 'Zkontrolovat nyní',
      checking: 'Kontrolování…',
      seeWhatsNew: 'Zobrazit novinky',
      updateNow: 'Aktualizovat nyní',
      releaseNotes: 'Poznámky k vydání',
      onLatest: 'Máte nejnovější verzi.',
      installing: 'Právě se instaluje aktualizace.',
      cantUpdate: 'Tato sestava se nemůže aktualizovat zevnitř aplikace.',
      cantReach: 'Nepodařilo se spojit s aktualizačním serverem.',
      tapCheck: 'Klepnutím na „Zkontrolovat nyní“ vyhledáte aktualizace.',
      updateReady: count =>
        `K dispozici je nová aktualizace (včetně ${count} ${count === 1 ? 'změna' : 'změny'}).`,
      lastChecked: age => `Naposledy zkontrolováno ${age}`,
      justNowSuffix: ' · právě teď',
      automaticUpdates: 'Automatické aktualizace',
      automaticUpdatesDesc:
        'OpenAmer automaticky kontroluje aktualizace na pozadí a upozorní vás, když je jedna připravena.',
      branchCommit: (branch, commit) => `Větev ${branch} · Revize ${commit}`,
      never: 'nikdy',
      justNow: 'právě teď',
      minAgo: count => `před ${count} min`,
      hoursAgo: count => `před ${count} hod`,
      daysAgo: count => `před ${count} dny`
    },
    config: {
      none: 'Žádné',
      noneParen: '(žádné)',
      builtinOnly: 'Jen vestavěné',
      notSet: 'Nenastaveno',
      commaSeparated: 'hodnoty oddělené čárkou',
      loading: 'Načítání konfigurace OpenAmer...',
      emptyTitle: 'Nic ke konfiguraci',
      emptyDesc: 'Tato sekce nemá nastavitelná nastavení.',
      failedLoad: 'Nepodařilo se načíst nastavení',
      autosaveFailed: 'Automatické uložení selhalo',
      imported: 'Konfigurace importována',
      invalidJson: 'Neplatný JSON konfigurace',
      keepAwakeTitle: 'Zabránit uspání počítače',
      keepAwakeDesc: 'Zabraňte uspání počítače, aby dlouhé nebo noční běhy pokračovaly. Displej se stále může ztmavit.'
    },
    credentials: {
      pasteKey: 'Vložit klíč',
      pasteLabelKey: label => `Vložit ${label} klíč`,
      optional: 'Volitelné',
      enterValueFirst: 'Nejprve zadejte hodnotu.',
      couldNotSave: 'Nelze uložit přihlašovací údaj.',
      remove: 'Odebrat',
      getKey: 'Získat klíč',
      saving: 'Ukládání'
    },
    envActions: {
      actionsFor: label => `Akce pro ${label}`,
      credentialActions: 'Akce přihlašovacích údajů',
      manageInKeys: 'Spravovat v klíčích API',
      docs: 'Dokumentace',
      hideValue: 'Skrýt hodnotu',
      revealValue: 'Zobrazit hodnotu',
      replace: 'Nahradit',
      set: 'Nastavit',
      clear: 'Vymazat'
    },
    gateway: {
      loading: 'Načítání nastavení brány...',
      unavailableTitle: 'Nastavení brány nedostupná',
      unavailableDesc: 'Desktopový IPC most nevystavuje nastavení brány.',
      title: 'Připojení brány',
      envOverride: 'Přepis env',
      intro:
        'OpenAmer Desktop ve výchozím nastavení spouští vlastní lokální bránu. Použijte vzdálenou bránu, když chcete, aby tato aplikace ovládala již běžící backend OpenAmer na jiném počítači nebo za důvěryhodným proxy. Vyberte níže profil, aby získal vlastní vzdálený hostitel.',
      appliesTo: 'Platí pro',
      allProfiles: 'Všechny profily',
      defaultConnection: 'Výchozí připojení pro každý profil, který nemá vlastní přepis.',
      profileConnection: profile =>
        `Připojení používané pouze při aktivním profilu „${profile}“. Zvolte Použít výchozí bránu pro odstranění jeho přepisu.`,
      envOverrideTitle: 'Proměnné prostředí ovládají tuto desktopovou relaci.',
      envOverrideDesc:
        'Odstraňte OPENAMER_DESKTOP_REMOTE_URL a OPENAMER_DESKTOP_REMOTE_TOKEN, aby se použilo uložené nastavení níže.',
      modeTitle: 'Režim připojení',
      localTitle: 'Lokální brána',
      localDesc: 'Spusťte privátní backend OpenAmer na localhostu. Je to výchozí a funguje offline.',
      inheritTitle: 'Použít výchozí bránu',
      inheritDesc: 'Odebrat přepsání tohoto profilu a použít výchozí připojení.',
      remoteTitle: 'Vzdálená brána',
      remoteDesc: 'Připojit desktopový shell k vzdálenému backendu OpenAmer.',
      remoteAuthHint:
        'Hostované brány používají OAuth nebo uživatelské jméno a heslo; u vlastních může být token relace.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Přihlaste se jednou k OpenAmer Cloud a vyberte z agentů na svém účtu — žádná URL k vložení.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Přihlásit se k OpenAmer Cloud',
      cloudSignedIn: 'Přihlášen k OpenAmer Cloud',
      cloudNeedsSignIn: 'Přihlaste se k OpenAmer Cloud, abyste zjistili agenty na svém účtu.',
      cloudSignedInDesc: 'Jste přihlášen. Vyberte agenta níže; relace se obnovuje automaticky.',
      cloudAgentsTitle: 'Vaši agenti',
      cloudOrgPickerTitle: 'Vybrat organizaci',
      cloudOrgSelect: 'Vybrat',
      cloudOrgChange: 'Změnit organizaci',
      cloudOrgRole: role => `Role: ${role}`,
      cloudLoadingAgents: 'Načítání vašich agentů…',
      cloudNoAgents: {
        before: 'Na tomto účtu nebyli nalezeni žádní agenti. Vytvořte jeden v ',
        linkText: 'Portál OpenAmer',
        after: ', pak aktualizujte.'
      },
      cloudRefresh: 'Aktualizovat',
      cloudConnect: 'Připojit',
      cloudConnecting: 'Připojování…',
      cloudDiscoverFailed: 'Nepodařilo se načíst vaše OpenAmer Cloud agenty',
      cloudConnectFailed: 'Nelze se připojit k tomuto agentovi',
      cloudSignInFailed: 'Přihlášení k OpenAmer Cloudu selhalo',
      cloudSignedOutTitle: 'Odhlášen z OpenAmer Cloudu',
      cloudSignedOutMessage: 'Relace OpenAmer Cloudu byla vymazána.',
      cloudConnectedTitle: 'Připojeno',
      cloudConnectedPill: 'Připojeno',
      cloudConnectedTo: name => `Připojeno k ${name}.`,
      cloudAgentProvisioning: 'Zřizování…',
      cloudStatusLabel: status => `Stav: ${status}`,
      remoteUrlTitle: 'Vzdálená URL',
      remoteUrlDesc: 'Základní URL pro vzdálené back-end dashboardu. Podporovány jsou předpony cest, např. /openamer.',
      probing: 'Kontrola způsobu autentizace této brány…',
      probeError: 'Tato brána zatím není dostupná. Zkontrolujte URL — metoda autentizace se zobrazí po odpovědi.',
      signedIn: 'Přihlášen',
      signIn: 'Přihlásit se',
      signOut: 'Odhlásit se',
      signInWith: provider => `Přihlásit se pomocí ${provider}`,
      authTitle: 'Autentizace',
      authSignedInPassword:
        'Tato brána používá uživatelské jméno a heslo. Jste přihlášen; relace se obnovuje automaticky.',
      authSignedInOauth: 'Tato brána používá OAuth. Jste přihlášen; relace se obnovuje automaticky.',
      authNeedsPassword:
        'Tato brána používá uživatelské jméno a heslo. Přihlaste se, abyste autorizovali tuto desktopovou aplikaci.',
      authNeedsOauth: provider =>
        `Tato brána používá OAuth. Přihlaste se pomocí ${provider}, abyste autorizovali tuto desktopovou aplikaci.`,
      tokenTitle: 'Token relace',
      tokenDesc:
        'Token relace dashboardu používaný pro přístup k REST a WebSocket. Nechte prázdné, chcete-li zachovat uložený token.',
      existingToken: value => `Stávající token ${value}`,
      savedToken: 'Uloženo',
      pasteSessionToken: 'Vložit token relace',
      testRemote: 'Testovat vzdálený',
      saveForRestart: 'Uložit pro další restart',
      saveAndReconnect: 'Uložit a znovu připojit',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Zobrazit desktop.log ve správci souborů — užitečné, když se brána nespustí.',
      openLogs: 'Otevřít logy',
      incompleteTitle: 'Vzdálená brána neúplná',
      incompleteSignIn: 'Zadejte vzdálenou URL a přihlaste se před přepnutím na vzdálený.',
      incompleteToken: 'Zadejte vzdálenou URL a token relace před přepnutím na vzdálený.',
      incompleteSignInTest: 'Zadejte vzdálenou URL a přihlaste se před testováním.',
      incompleteTokenTest: 'Zadejte vzdálenou URL a token relace před testováním.',
      enterUrlFirst: 'Nejprve zadejte vzdálenou URL.',
      restartingTitle: 'Připojení brány se restartuje',
      savedTitle: 'Nastavení brány uloženo',
      restartingMessage: 'OpenAmer Desktop se znovu připojí pomocí uložených nastavení — prostředí zůstane otevřené.',
      savedMessage: 'Uloženo pro další restart.',
      connectedTo: (baseUrl, version) => `Připojeno k ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Vzdálená brána dostupná',
      signedOutTitle: 'Odhlášeno',
      signedOutMessage: 'Vymazána relace vzdálené brány.',
      failedLoad: 'Načtení nastavení brány selhalo',
      signInFailed: 'Přihlášení selhalo',
      signOutFailed: 'Odhlášení selhalo',
      testFailed: 'Test vzdálené brány selhal',
      applyFailed: 'Nepodařilo se aplikovat nastavení brány',
      saveFailed: 'Nepodařilo se uložit nastavení brány',
      sshTitle: 'Připojit přes SSH',
      sshDesc:
        'OpenAmer se spouští na vzdáleném počítači přes SSH a tuneluje se do této aplikace — nic nemusíte spouštět ani vystavovat. Vyžaduje funkční klíčový přístup SSH k hostiteli.',
      sshTrustHint: 'První předložený klíč hostitele je důvěryhodný a připnutý; pozdější změny selžou uzavřeně.',
      sshHostTitle: 'Hostitel',
      sshHostDesc: 'user@host, nebo alias Host z ~/.ssh/config.',
      sshHostPick: 'Vybrat hostitele…',
      sshHostPickTitle: 'Hostitel',
      sshHostPickDesc: 'Alias Host z ~/.ssh/config, nebo Vlastní pro ruční zadání.',
      sshHostCustom: 'Vlastní (zadat ručně)…',
      sshUserTitle: 'Uživatel',
      sshUserDesc: 'Prázdné = ~/.ssh/config nebo váš aktuální uživatel.',
      sshUserPlaceholder: 'z ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Prázdné = 22 nebo port z ~/.ssh/config.',
      sshKeyTitle: 'Soubor identity',
      sshKeyDesc: 'Cesta k privátnímu klíči. Prázdné = ssh-agent nebo ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Cesta k OpenAmer (volitelné)',
      sshOpenAmerPathDesc: 'Plná cesta k vzdálenému binárnímu souboru openamer. Prázdné = automatická detekce.',
      sshOpenAmerPathPlaceholder: 'automatická detekce',
      sshTestConnection: 'Otestovat SSH',
      sshConnect: 'Připojit',
      sshButtonsHint: 'Uložení se projeví při příštím spuštění. Připojit znovu připojí nyní.',
      sshReachable: (host, platform) => `Dosažitelný: ${host} (${platform}) — OpenAmer nalezen`,
      sshIncompleteHost: 'Zadejte SSH host před připojením.',
      sshErrUnreachable: 'Nelze dosáhnout tohoto hostitele přes SSH. Zkontrolujte hostitele, port a síť.',
      sshErrAuth:
        'SSH autentizace selhala. Načtěte svůj klíč do ssh-agent (ssh-add) nebo nastavte IdentityFile v ~/.ssh/config — OpenAmer spouští ssh neinteraktivně.',
      sshErrHostKey:
        'Hostitelský klíč se ZMĚNIL od posledního připojení. Ověřte, že je to očekáváno, pak spusťte ssh-keygen -R <host> a znovu se připojte.',
      sshErrNotInstalled:
        'OpenAmer není nainstalován na vzdáleném hostiteli. Nainstalujte ho tam (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) nebo nastavte cestu k OpenAmer.',
      sshErrPlatform:
        'Nepodporovaná vzdálená platforma. Režim OpenAmer Desktop SSH podporuje vzdálené hostitele Linux, macOS a Windows.',
      sshErrTimeout: 'Připojení SSH vypršelo. Hostitel může být nedosažitelný nebo ve spánku.',
      sshErrUpdateRequired: 'Aktualizujte OpenAmer na vzdáleném hostiteli před připojením přes Desktop SSH.',
      sshErrUnknown: 'Připojení SSH selhalo.'
    },
    keys: {
      loading: 'Načítání API klíčů a přihlašovacích údajů...',
      failedLoad: 'Načtení API klíčů selhalo',
      empty: 'V této kategorii ještě nic není nakonfigurováno.'
    },
    mcp: {
      loading: 'Načítání MCP serverů...',
      failedLoad: 'Načtení konfigurace MCP selhalo',
      nameRequiredTitle: 'Název je povinný',
      nameRequiredMessage: 'Tému MCP serveru přidejte konfigurační klíč.',
      objectRequired: 'Konfigurace serveru musí být JSON objekt',
      invalidJson: 'Neplatné MCP JSON',
      saveFailed: 'Uložení selhalo',
      removeFailed: 'Odstranění selhalo',
      gatewayUnavailableTitle: 'Brána nedostupná',
      gatewayUnavailableMessage: 'Připojte bránu znovu před znovunačtením MCP.',
      reloadedTitle: 'MCP nástroje znovunačteny',
      reloadedMessage: 'Nová schémata nástrojů se vztahují na nové kroky.',
      reloadFailed: 'MCP znovunačtení selhalo',
      savedTitle: 'MCP server uložen',
      savedMessage: name => `${name} se projeví po znovunačtení MCP.`,
      newServer: 'Nový server',
      reload: 'Znovunačíst MCP',
      reloading: 'Načítání...',
      emptyTitle: 'Žádné MCP servery',
      emptyDesc: 'Přidejte stdio nebo HTTP server pro zpřístupnění nástrojů MCP.',
      disabled: 'zakázáno',
      editServer: 'Upravit server',
      name: 'Název',
      serverJson: 'JSON serveru',
      remove: 'Odebrat',
      saveServer: 'Uložit server',
      test: 'Testovat připojení',
      testing: 'Testování...',
      testOk: count => `Připojeno — k dispozici ${count} ${count === 1 ? 'nástroj' : 'nástroje'}`,
      testFailed: 'Připojení selhalo',
      enableServer: name => `Povolit ${name}`,
      disableServer: name => `Zakázat ${name}`,
      serverEnabled: name => `${name} povoleno — platí pro nové relace.`,
      serverDisabled: name => `${name} zakázáno — platí pro nové relace.`,
      toggleFailed: name => `Přepnutí ${name} selhalo`,
      tabServers: 'Servery',
      tabCatalog: 'Katalog',
      catalogLoading: 'Načítání katalogu MCP...',
      catalogLoadFailed: 'Katalog MCP se nepodařilo načíst',
      catalogEmpty: 'Žádné položky katalogu nejsou k dispozici.',
      catalogInstalled: 'Nainstalováno',
      catalogEnabled: 'Povoleno',
      catalogNeedsInstall: 'Vyžaduje sestavení',
      catalogInstall: 'Instalovat',
      catalogInstalling: 'Instaluje se...',
      catalogInstallStarted: name => `Instaluje se ${name}... platí pro nové relace po dokončení.`,
      catalogInstallFailed: name => `Nepodařilo se nainstalovat ${name}`,
      catalogEnvPrompt: name => `${name} vyžaduje přihlašovací údaje`,
      catalogEnvRequired: 'Vyplňte požadované hodnoty před instalací.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} povoleno`,
      statusConnecting: 'Připojování…',
      statusNeedsAuth: 'Vyžaduje ověření',
      statusError: 'Chyba',
      statusOff: 'Vypnuto',
      allServers: 'Všechny servery',
      authenticatedTitle: 'Ověřeno',
      authenticatedMessage: (server, count) => `${server}: ${count} nástrojů`,
      waitingForBrowser: 'Čekání na prohlížeč…',
      authenticate: 'Ověřit',
      unsavedConnect: 'Neuloženo — uložte mcp.json pro připojení.',
      enableTool: tool => `Povolit ${tool}`,
      disableTool: tool => `Zakázat ${tool}`,
      noOutput: 'Žádný výstup zatím.'
    },
    model: {
      loading: 'Načítání konfigurace modelu...',
      appliesDesc: 'Platí pro nové relace. Vyberte model v kompozičním panelu pro okamžitou výměnu chatu.',
      provider: 'Poskytovatel',
      model: 'Model',
      applying: 'Používání...',
      defaultsLabel: 'Výchozí',
      reasoning: 'Uvažování',
      reasoningOff: 'Vypnuto',
      defaultsFailed: 'Nepodařilo se uložit výchozí modely',
      auxiliaryTitle: 'Pomocné modely',
      resetAllToMain: 'Obnovit vše na hlavní',
      auxiliaryDesc: 'Pomocné úkoly běží na hlavním modelu. Přiřaďte vyhrazený model k úkolu pro přepsání.',
      setToMain: 'Nastavit na hlavní',
      change: 'Změnit',
      autoUseMain: 'auto · použít hlavní model',
      providerDefault: '(výchozí poskytovatele)',
      fallbackAdd: 'Přidat záložní',
      fallbackEmpty: 'Žádné záložní modely — používá se výchozí model, pokud neselže.',
      notInCatalog: 'není v seznamu modelů tohoto poskytovatele — volání může přejít na záložní.',
      tasks: {
        vision: {
          label: 'Vize',
          hint: 'Analýza obrázků'
        },
        web_extract: {
          label: 'Extrahování webu',
          hint: 'Shrnutí stránky'
        },
        compression: {
          label: 'Komprese',
          hint: 'Komprese kontextu'
        },
        skills_hub: {
          label: 'Centrum dovedností',
          hint: 'Vyhledávání dovedností'
        },
        approval: {
          label: 'Schválení',
          hint: 'Chytré automatické schvalování'
        },
        mcp: {
          label: 'MCP',
          hint: 'Směrování nástrojů MCP'
        },
        title_generation: {
          label: 'Generování titulů',
          hint: 'Názvy relací'
        },
        curator: {
          label: 'Kurátor',
          hint: 'Revize používání dovedností'
        }
      },
      moaDesc:
        'Nastavte pojmenované předvolby, které se zobrazí jako modely u poskytovatele Mixture of Agents. Agregátor je aktivní model – provádí každý krok smyčky nástrojů a většina nákladů běhu je účtována jeho poskytovateli.',
      staleAux: (count, names, provider) =>
        `${count} pomocná ${count === 1 ? 'úkol' : 'úkoly'} (${names}) stále běží na ${provider}, ne na vašem hlavním modelu.`,
      otherProviders: 'další poskytovatelé',
      setDefault: 'Nastavit jako výchozí',
      addPreset: 'Přidat předvolbu',
      addReference: 'Přidat referenční model',
      aggregator: 'Agregátor'
    },
    providers: {
      connectAccount: 'Připojit účet',
      haveApiKey: 'Máte místo toho API klíč?',
      intro:
        'Přihlaste se pomocí předplatného — není potřeba kopírovat API klíč. OpenAmer spustí přihlášení v prohlížeči za vás, přímo v aplikaci.',
      connected: 'Připojeno',
      collapse: 'Sbalit',
      connectAnother: 'Připojit jiného poskytovatele',
      otherProviders: 'Jiní poskytovatelé',
      disconnect: 'Odpojit',
      disconnectInTerminal: 'Odpojit (spustí příkaz pro odebrání v terminálu)',
      removeConfirm: provider => `Odebrat ${provider}?`,
      removeExternalGeneric: provider => `${provider} spravuje jeho vlastní CLI — odeberte ho tam.`,
      removeKeyManaged: provider => `${provider} je nakonfigurován z API klíče. Odeberte ho z API klíčů.`,
      removeTerminalConfirm: (provider, command) =>
        `Odpojit ${provider}? Tím se v terminálu spustí "${command}" pro vymazání přihlašovacích údajů.`,
      removeTerminalRunning: provider => `Probíhá odpojení ${provider} v terminálu…`,
      removedTitle: 'Účet odebrán',
      removedMessage: provider => `${provider} byl odebrán.`,
      failedRemove: provider => `Nepodařilo se odebrat ${provider}`,
      noProviderKeys: 'Nejsou k dispozici žádné API klíče poskytovatele.',
      searchKeys: 'Hledat poskytovatele…',
      noKeysMatch: 'Žádní poskytovatelé neodpovídají vašemu hledání.',
      localEndpoint: {
        title: 'Lokální / vlastní koncový bod',
        description:
          'Nasměrujte OpenAmer na libovolný koncový bod kompatibilní s OpenAI (Zyphra, vLLM, llama.cpp, Ollama atd.).'
      },
      loading: 'Načítání poskytovatelů...'
    },
    sessions: {
      loading: 'Načítání archivovaných relací…',
      archivedTitle: 'Archivované relace',
      archivedIntro:
        'Archivované chaty jsou skryté z postranního panelu, ale zachovávají všechny své zprávy. Ctrl/⌘-klikněte na chat v postranním panelu pro jeho archivaci.',
      emptyArchivedTitle: 'Nic nearchivováno',
      emptyArchivedDesc: 'Archivujte chat, abyste ho skryli zde.',
      unarchive: 'Obnovit z archivu',
      deletePermanently: 'Smazat trvale',
      messages: count => `${count} ${count === 1 ? 'zpráva' : 'zprávy'}`,
      restored: 'Obnoveno',
      deleteConfirm: title => `Trvale smazat "${title}"? Toto nelze vrátit.`,
      autoArchiveTitle: 'Automaticky archivovat neaktivní chaty',
      autoArchiveDesc:
        'Automaticky archivujte chaty, které jste dlouho nepoužívali. Připnuté chaty nikdy nejsou archivovány a nic není smazáno — archivované chaty se jen přesunou sem.',
      autoArchiveDaysLabel: 'Archivovat po',
      autoArchiveDaysUnit: 'dnech neaktivity',
      autoArchiveFailed: 'Nepodařilo se aktualizovat automatické archivování',
      defaultDirTitle: 'Výchozí adresář projektu',
      defaultDirDesc:
        'Nové seance začínají ve této složce, pokud nevyberete jinou. Nechte to nenastavené pro použití domovského adresáře.',
      defaultDirUpdated: 'Výchozí adresář projektu aktualizován — spusťte nový chat (Ctrl/⌘+N), aby se projevilo',
      defaultsTo: label => `Výchozí je ${label}.`,
      change: 'Změnit',
      choose: 'Vybrat',
      clear: 'Vymazat',
      notSet: 'Nenastaveno',
      failedLoad: 'Nepodařilo se načíst archivované seance',
      unarchiveFailed: 'Obnova z archivu selhala',
      deleteFailed: 'Smazání selhalo',
      updateDirFailed: 'Nepodařilo se aktualizovat výchozí adresář',
      clearDirFailed: 'Nepodařilo se vymazat výchozí adresář'
    },
    toolsets: {
      loadingConfig: 'Načítání konfigurace',
      savedTitle: 'Přihlašovací údaje uloženy',
      savedMessage: key => `${key} aktualizováno.`,
      removedTitle: 'Přihlašovací údaje odstraněny',
      removedMessage: key => `${key} odstraněno.`,
      failedSave: key => `Uložení ${key} selhalo`,
      failedRemove: key => `Odstranění ${key} selhalo`,
      failedReveal: key => `Zobrazení ${key} selhalo`,
      removeConfirm: key => `Odstranit ${key} z .env?`,
      set: 'Nastavit',
      notSet: 'Nenastaveno',
      selectedTitle: 'Poskytovatel vybrán',
      selectedMessage: provider => `${provider} je nyní aktivní.`,
      failedSelect: provider => `Nepodařilo se vybrat ${provider}`,
      failedLoad: 'Načtení konfigurace nástroje selhalo',
      noProviderOptions:
        'Tato sada nástrojů nemá možnosti poskytovatele — povolte ji, aby fungovala s vaším nastavením.',
      noProviders: 'Pro tuto sadu nástrojů momentálně nejsou k dispozici žádní poskytovatelé.',
      ready: 'Připraveno',
      needsSignIn: 'Vyžaduje přihlášení',
      needsSetup: 'Vyžaduje nastavení',
      openamerIncluded: 'Zahrnuto v předplatném OpenAmer — přihlaste se do OpenAmer Portal pro aktivaci.',
      openamerAuthNeededTitle: 'Přihlásit se do OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je uloženo, ale nebude aktivováno, dokud se nepřihlásíte do OpenAmer Portal.`,
      openamerAuthSignIn: 'Přihlásit se',
      openamerAuthDoneTitle: 'OpenAmer Portal připojen',
      openamerAuthDoneMessage: 'Vaše back-endy předplatného jsou nyní aktivní.',
      openamerAuthFailed: 'Přihlášení do OpenAmer Portal nebylo dokončeno',
      noApiKeyRequired: 'API klíč není vyžadován.',
      postSetupHint: step =>
        `Tento back-end vyžaduje jednorázovou instalaci (${step}). Běží na tomto počítači — může trvat několik minut.`,
      postSetupInstalledHint: 'Nainstalováno. Spusťte nastavení znovu pouze v případě problému.',
      postSetupRun: 'Spustit nastavení',
      postSetupRerun: 'Spustit nastavení znovu',
      postSetupInstalled: 'Nainstalováno',
      postSetupRunning: 'Instaluje se…',
      postSetupStarting: 'Spouští se…',
      postSetupCompleteTitle: 'Nastavení dokončeno',
      postSetupCompleteMessage: step => `${step} nainstalováno.`,
      postSetupErrorTitle: 'Nastavení dokončeno s chybami',
      postSetupErrorMessage: step => `Zkontrolujte ${step} protokol.`,
      postSetupFailed: step => `Nepodařilo se spustit ${step} nastavení`,
      webSearchActive: backend => `Hledat: ${backend}`,
      webExtractActive: backend => `Extrahovat: ${backend}`,
      webCapabilityUnset: 'nenastaveno',
      webUseForSearch: 'Použít pro hledání',
      webUseForExtract: 'Použít pro extrakci',
      webUsedForSearch: 'Hledací backend',
      webUsedForExtract: 'Extrakční backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nyní zpracovává web ${capability}.`,
      failedSelectCapability: provider => `Nepodařilo se nastavit ${provider}`,
      loadingModels: 'Načítání katalogu modelů…',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modely'}`,
      modelInUse: 'Používáno',
      modelDefault: 'výchozí',
      modelInactiveHint: 'Nejprve vyberte tento backend, abyste mohli změnit jeho model.',
      modelSelectedTitle: 'Model vybrán',
      modelSelectedMessage: model => `${model} platí pro nové relace.`,
      failedSelectModel: model => `Nepodařilo se vybrat ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend pro spouštění',
        loading: 'Kontrola backendů pro spouštění…',
        failedLoad: 'Nepodařilo se načíst terminálové backendy',
        ready: 'Připraveno',
        needsSetup: 'Vyžaduje nastavení',
        unavailable: 'Nedostupné',
        inUse: 'V používání',
        selectedTitle: 'Backend vybrán',
        selectedMessage: backend => `Terminálové příkazy nyní běží přes ${backend}. Platí pro nové relace.`,
        failedSelect: backend => `Nepodařilo se vybrat ${backend}`,
        needsSetupHint: 'Tento backend můžete vybrat nyní — příkazy selžou, dokud není nastavení dokončeno.'
      }
    },
    customEndpoints: {
      title: 'Vlastní koncové body',
      delete: 'Smazat koncový bod',
      emptyTitle: 'Žádné vlastní koncové body',
      emptyDesc: 'Níže přidejte koncový bod kompatibilní s OpenAI.',
      providerId: 'ID poskytovatele',
      endpointUrl: 'URL koncového bodu',
      defaultModel: 'Výchozí model',
      apiKey: 'API klíč',
      useForNewChats: 'Používat pro nové chaty',
      discover: 'Načíst modely',
      newEndpoint: 'Nový koncový bod'
    },
    computerUse: {
      checking: 'Kontrola stavu Computer Use…',
      installHint: 'Nainstalujte níže backend cua-driver pro ovládání tohoto počítače.',
      screenRecording: 'Nahrávání obrazovky',
      driverHealth: 'Stav ovladače',
      ready: 'Computer Use je připraveno. Požádejte agenta, aby zachytil aplikaci a klikal v ní.'
    },
    uninstall: {
      dangerZone: 'Nebezpečná zóna',
      confirm: 'Potvrdit odinstalaci',
      action: 'Odinstalovat OpenAmer',
      guiTitle: 'Odinstalovat pouze Chat GUI',
      guiDesc: 'Odstraní tuto desktopovou aplikaci. Agent OpenAmer, vaše konfigurace a chaty zůstanou.',
      guiConsequence: 'desktopové Chat GUI (tato aplikace a její data)',
      liteTitle: 'Odinstalovat GUI + agenta, zachovat má data',
      liteDesc:
        'Odstraní aplikaci a agenta OpenAmer, ale zachová konfiguraci, chaty a tajné údaje pro budoucí přeinstalaci.',
      liteConsequence: 'Chat GUI a agenta OpenAmer (konfigurace, chaty a tajné údaje zůstanou)',
      fullTitle: 'Odinstalovat vše',
      fullDesc:
        'Odstraní aplikaci, agenta a všechna uživatelská data – konfiguraci, chaty, naplánované úlohy, tajné údaje a protokoly.',
      fullConsequence: 'VŠECHNO – Chat GUI, agent OpenAmer a všechny vaše konfigurace, chaty, tajné údaje a protokoly'
    },
    billingUi: {
      threshold: 'Prahová hodnota',
      thresholdAria: 'Prahová hodnota automatického doplnění',
      reloadTo: 'Dobít na',
      reloadToAria: 'Částka automatického dobití',
      turnOffQuestion: 'Vypnout automatické dobíjení?',
      turnOff: 'Vypnout',
      disable: 'Zakázat',
      openVerification: 'Otevřít stránku ověření',
      dismiss: 'Zavřít',
      waiting: 'Čekání na ověřovací odkaz…',
      verifyToContinue: 'Ověřte a pokračujte',
      openPortal: 'Otevřít portál',
      currentPlan: 'Aktuální plán',
      scheduled: 'Naplánováno',
      downgrade: 'Snížit plán',
      backToBilling: 'Zpět k fakturaci',
      plans: 'Plány',
      noPlans: 'Momentálně nejsou k dispozici žádné plány ke změně.',
      tryAgain: 'Zkusit znovu'
    },
    memoryProvider: {
      loadFailed: error => `Nastavení poskytovatele paměti se nepodařilo načíst: ${error}`,
      retry: 'Zkusit znovu',
      loading: 'Načítání nastavení poskytovatele paměti...',
      settingsTitle: label => `Nastavení ${label}`,
      pillSet: label => `${label} nastaveno`,
      pillUnset: label => `${label} nenastaveno`,
      fullConfig: 'Úplná konfigurace…'
    }
  },
  skills: {
    tabSkills: 'Dovednosti',
    tabToolsets: 'Nástroje',
    tabMcp: 'MCP',
    tabHub: 'Procházet centrum',
    all: 'Vše',
    searchSkills: 'Hledat dovednosti...',
    searchToolsets: 'Hledat nástroje...',
    refresh: 'Aktualizovat dovednosti',
    refreshing: 'Aktualizuji dovednosti',
    loading: 'Načítám schopnosti...',
    noSkillsTitle: 'Žádné dovednosti nenalezeny',
    noSkillsDesc: 'Zkuste širší hledání nebo jinou kategorii.',
    noToolsetsTitle: 'Žádné sady nástrojů nenalezeny',
    noToolsetsDesc: 'Zkuste širší dotaz.',
    noDescription: 'Bez popisu.',
    configured: 'Nakonfigurováno',
    needsKeys: 'Vyžaduje klíče',
    visionModelHint:
      'Vize používá vaši pomocnou konfiguraci modelu — model schopný obrázků se vybírá tam, ne podle poskytovatele zde.',
    visionModelLink: 'Vyberte model vize v Nastavení → Modely',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} sady nástrojů povoleny`,
    configureToolset: label => `Konfigurovat ${label}`,
    toggleToolset: label => `Přepnout ${label} sadu nástrojů`,
    skillsLoadFailed: 'Načtení dovedností selhalo',
    toolsetsRefreshFailed: 'Obnova sad nástrojů selhala',
    skillEnabled: 'Dovednost povolena',
    skillDisabled: 'Dovednost zakázána',
    toolsetEnabled: 'Sada nástrojů povolena',
    toolsetDisabled: 'Sada nástrojů zakázána',
    appliesToNewSessions: name => `${name} platí pro nové relace.`,
    failedToUpdate: name => `Aktualizace ${name} selhala`,
    sortMostUsed: 'Nejpoužívanější',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Nejpoužívanější',
    sortLeastUsedAsc: '↑ Nejméně používané',
    enableAll: 'Povolit vše',
    disableAll: 'Zakázat vše',
    disableUnused: 'Zakázat nepoužívané',
    bulkUpdated: count => `Aktualizováno ${count} ${count === 1 ? 'položka' : 'položky'} pro nové relace.`,
    bulkNoChange: 'Nic ke změně.',
    usageCount: count => `použito ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Vestavěné',
      hub: 'Centrum'
    },
    emptyNoneFound: noun => `Žádné ${noun} nenalezeno`,
    emptyNothingMatches: query => `Nic neodpovídá „${query}“.`,
    emptyNoneAvailable: noun => `Žádný ${noun} ještě není dostupný.`,
    changesApplyNewSessions: 'Změny platí pro nové relace.',
    skillUpdated: 'Dovednost aktualizována',
    edit: 'Upravit',
    archive: 'Archivovat',
    skillArchivedTitle: 'Dovednost archivována',
    skillArchivedMessage: 'Obnovitelné pomocí openamer curator restore.',
    hub: {
      searchPlaceholder: 'Hledat v centru dovedností',
      search: 'Hledat',
      searching: 'Hledání...',
      connectingHubs: 'Připojování k centrům dovedností...',
      connectedHubs: 'Připojená centra:',
      featured: 'Doporučené dovednosti',
      landingHint:
        'Prohledejte centrum pro instalovatelné dovednosti z oficiálního indexu, GitHub a komunitních zdrojů.',
      noResults: 'V centru nebyly nalezeny žádné odpovídající dovednosti.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'výsledek' : 'výsledky'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vypršel časový limit: ${sources}`,
      installed: 'Nainstalováno',
      install: 'Nainstalovat',
      installing: 'Instalace...',
      uninstall: 'Odinstalovat',
      uninstalling: 'Odinstalování...',
      updateAll: 'Aktualizace nainstalována',
      updating: 'Aktualizace...',
      preview: 'Náhled',
      scan: 'Skenovat',
      scanning: 'Skenování...',
      close: 'Zavřít',
      files: 'Soubory',
      noReadme: 'Tato dovednost nemá náhled SKILL.md.',
      trust: {
        builtin: 'vestavěná',
        trusted: 'důvěryhodná',
        community: 'komunitní'
      },
      verdictSafe: 'Bezpečné',
      verdictCaution: 'Pozor',
      verdictDangerous: 'Nebezpečné',
      policyAllow: 'Instalace povolena',
      policyAsk: 'Zkontrolujte před instalací',
      policyBlock: 'Instalace zablokována politikou',
      findings: count => `${count} zjištění${count === 1 ? 'nález' : 'nálezy'}`,
      noFindings: 'Žádné bezpečnostní nálezy.',
      installStarted: name => `Instaluji ${name}...`,
      uninstallStarted: name => `Odinstaluji ${name}...`,
      updateStarted: 'Aktualizuji nainstalované dovednosti...',
      actionFailed: 'Akce dovednosti selhala',
      actionLog: 'Protokol akcí',
      loadFailed: 'Centrum dovedností se nepodařilo načíst',
      previewFailed: 'Náhled dovednosti selhal',
      scanFailed: 'Bezpečnostní skenování selhalo',
      searchFailed: 'Hledání v centru selhalo'
    },
    tabPlugins: 'Pluginy',
    searchPlugins: 'Hledat pluginy...',
    pluginsCount: n => `Pluginy: ${n}`,
    pluginsEmptyTitle: 'Žádné pluginy nenalezeny',
    pluginsEmptyDesc:
      's instalujte jeden z Git repozitáře výše — pluginy agenta zůstávají neaktivní, dokud nejsou zapnuto.',
    pluginsNoMatch: 'Žádný plugin neodpovídá vyhledávání',
    pluginsLoadFailed: 'Nepodařilo se načíst pluginy',
    pluginsInstall: 'Nainstalovat',
    pluginsInstallOk: name => `Plugin "${name}" byl nainstalován`,
    pluginsInstallFailed: 'Instalace selhala',
    pluginsInstallPlaceholder: 'vlastník/repo nebo https://github.com/vlastník/repo',
    pluginsRescan: 'Znovu prohledat',
    pluginsRescanFailed: 'Rescan selhal',
    pluginsStatusDisabled: 'zakázáno',
    pluginsStatusEnabled: 'zapnuto',
    pluginsSearchFailed: 'Vyhledávání na GitHubu selhalo',
    pluginsDiscoverAction: query => `Hledat na GitHubu "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitářů označených openamer-plugin pro "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Na GitHubu nic pro "${query}" — vyhledávání nachází pouze repozitáře s tématem openamer-plugin a neautentizované vyhledávání na GitHubu má limit požadavků. Místo toho nainstalujte přesný vlastník/repo výše.`,
    pluginsStatusInactive: 'neaktivní',
    pluginsToggleFailed: 'Nepodařilo se změnit stav pluginu'
  },
  starmap: {
    title: 'Graf paměti',
    subtitle: (nodes, clusters) => `${nodes} dovedností v ${clusters} kategoriích`,
    close: 'Zavřít graf paměti',
    refresh: 'Aktualizovat',
    memory: 'Paměť',
    filterAll: 'Vše',
    filterUsed: 'Použito',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Nepodařilo se načíst graf paměti',
    loading: 'Načítání…',
    emptyTitle: 'Zatím nic nenaučeno',
    emptyDesc: 'Jak OpenAmer vytváří dovednosti a paměti pro vaši práci, zobrazují se zde.',
    share: 'Sdílet mapu',
    shareHint:
      'Zkopírujte kód pro sdílení této mapy, nebo vložte kód pro načtení. Obsahuje pouze rozvržení, ne vaši paměť ani text dovedností.',
    shareTitle: 'Import / export mapy',
    sharePlaceholder: 'Vložit kód mapy…',
    copy: 'Zkopírovat kód mapy',
    copied: 'Zkopírováno!',
    importMap: 'Importovat mapu',
    importBtn: 'Načíst',
    importEmpty: 'Vložte kód mapy pro načtení.',
    importSuccess: nodes => `Načtena mapa s ${nodes} ${nodes === 1 ? 'uzel' : 'uzly'}.`,
    importedBadge: 'importovaná mapa',
    resetToMine: 'Zpět na mou mapu'
  },
  agents: {
    close: 'Zavřít agenty',
    title: 'Vytvořit strom',
    subtitle: 'Živá aktivita subagentů pro aktuální kolo.',
    emptyTitle: 'Žádní živí subagenti',
    emptyDesc: 'Když kolo deleguje práci, podřízení agenti streamují svůj pokrok sem.',
    running: 'Běží',
    failed: 'Selhalo',
    done: 'Hotovo',
    streaming: 'Streamování',
    files: 'Soubory',
    moreFiles: count => `+${count} dalších souborů`,
    delegation: index => `Delegace ${index}`,
    workers: count => `${count} pracovníků`,
    workersActive: count => `${count} aktivních`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktivních`,
    failedCount: count => `${count} selhalo`,
    toolsCount: count => `${count} nástrojů`,
    filesCount: count => `${count} souborů`,
    updatedAgo: age => `aktualizováno ${age}`,
    ageNow: 'teď',
    ageSeconds: seconds => `před ${seconds}s`,
    ageMinutes: minutes => `před ${minutes}m`,
    ageHours: hours => `před ${hours}h`,
    ageDays: days => `před ${days} dny`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} m ${seconds} s`,
    tokens: value => `${value} tokenů`
  },
  commandCenter: {
    close: 'Zavřít centrum příkazů',
    paletteTitle: 'Paleta příkazů',
    back: 'Zpět',
    searchPlaceholder: 'Hledat relace, pohledy, akce',
    goTo: 'Přejít na',
    goToSession: 'Přejít na relaci',
    branches: 'Větve',
    commands: 'Příkazy',
    startInBranch: branch => `Nová konverzace v ${branch}`,
    commandCenter: 'Centrum příkazů',
    appearance: 'Vzhled',
    settings: 'Nastavení',
    changeTheme: 'Změnit téma',
    changeColorMode: 'Změnit barevný režim…',
    pets: {
      title: 'Mazlíčci',
      placeholder: 'Hledat mazlíčky…',
      loading: 'Načítání galerie petdexu…',
      error: 'Nelze dosáhnout galerie petdexu.',
      staleBackend: 'Restartujte OpenAmer pro použití mazlíčků — backend je starší než tato funkce.',
      empty: 'Žádné odpovídající mazlíčci.',
      turnOff: 'Vypnout',
      turnOn: 'Zapnout',
      installed: 'Nainstalováno',
      generatedTag: 'Vygenerováno',
      adoptFailed: 'Nelze adoptovat toho mazlíčka.',
      toggleFailed: 'Nelze přepnout mazlíčka.',
      noneAvailable: 'Žádné mazlíčky k dispozici — vyberte jeden níže k instalaci.'
    },
    generatePet: {
      title: 'Vygenerovat mazlíčka',
      placeholder: 'Popište mazlíčka pro generování…',
      promptHint: 'Napište popis, pak stiskněte Enter pro návrh čtyř vzhledů.',
      readyHint: 'Stiskněte Enter pro návrh čtyř vzhledů z vašeho popisu.',
      generate: 'Generovat',
      generating: 'Generování…',
      retry: 'Zkusit znovu',
      hatch: 'Vylíhnout',
      spawning: 'Vytváření…',
      hatching: 'Vylíhání vašeho mazlíčka…',
      hatchingSub: 'Oživuji…',
      hatched: 'Vylíhlo se!',
      hatchRow: (_state, done, total) => `Kreslení snímku ${done} z ${total}…`,
      hatchComposing: 'Skládám dohromady…',
      hatchSaving: 'Skoro hotovo…',
      namePlaceholder: 'Pojmenujte svého mazlíčka',
      staleBackend: 'Aktualizujte OpenAmer pro generování mazlíčků.',
      backgroundHint: 'Můžete to zavřít — OpenAmer vás upozorní, až to bude hotové.',
      slowProviderHint: 'To může trvat několik minut',
      remix: 'Přepracovat',
      remixConfirmTitle: 'Remixovat tento vzhled?',
      remixConfirmBody: 'Toto vygeneruje novou sadu návrhů s tímto jako výchozím bodem. Může to trvat několik minut.',
      genericError: 'Generování selhalo — zkuste to znovu nebo vyberte návrh.',
      referenceImageTooLarge: 'Referenční obrázek je příliš velký. Použijte obrázek do 16 MB.',
      referenceImageInvalid: 'Nelze přečíst referenční obrázek. Zkuste PNG, JPG, WebP nebo GIF.',
      adopt: 'Přijmout',
      startOver: 'Začít znovu'
    },
    installTheme: {
      title: 'Nainstalovat téma…',
      pageTitle: 'Nainstalovat téma',
      placeholder: 'Hledat na Marketplace VS Code...',
      loading: 'Hledání na Marketplace...',
      error: 'Nelze se připojit k Marketplace.',
      empty: 'Žádné odpovídající témata.',
      install: 'Nainstalovat',
      installing: 'Instalace...',
      installed: 'Nainstalováno',
      installs: count => `${count} instalací`
    },
    settingsFields: 'Pole nastavení',
    mcpServers: 'MCP servery',
    archivedChats: 'Archivované chaty',
    sections: {
      maintenance: 'Údržba',
      sessions: 'Relace',
      system: 'Systém',
      usage: 'Využití'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, zálohy, kurátor a paměťová data',
      sessions: 'Hledat a spravovat relace',
      system: 'Stav, protokoly a systémové akce',
      usage: 'Tokeny, náklady a aktivita dovedností v čase'
    },
    nav: {
      newChat: {
        title: 'Nová relace',
        detail: 'Spustit novou relaci'
      },
      settings: {
        title: 'Nastavení',
        detail: 'Konfigurovat desktop OpenAmer'
      },
      skills: {
        title: 'Schopnosti',
        detail: 'Dovednosti, nástroje a servery MCP'
      },
      messaging: {
        title: 'Zprávy',
        detail: 'Nastavit Telegram, Slack, Discord a další'
      },
      artifacts: {
        title: 'Artefakty',
        detail: 'Procházet vygenerované výstupy'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel relací',
        detail: 'Hledat, připnout a spravovat relace'
      },
      system: {
        title: 'Systémový panel',
        detail: 'Stav brány, protokoly, restart/aktualizace'
      },
      usage: {
        title: 'Panel využití',
        detail: 'Tokeny, náklady a aktivita dovedností'
      }
    },
    providerNavigate: 'Navigovat',
    providerSessions: 'Relace',
    refresh: 'Aktualizovat',
    refreshing: 'Aktualizuji...',
    noResults: 'Nenalezeny žádné shody.',
    pinSession: 'Připnout relaci',
    unpinSession: 'Odepnout relaci',
    exportSession: 'Exportovat relaci',
    deleteSession: 'Smazat relaci',
    noSessions: 'Zatím žádné relace.',
    gatewayRunning: 'Messaging gateway běží',
    gatewayStopped: 'Messaging gateway zastaven',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivní relace ${count}`,
    restartGateway: 'Restartovat gateway',
    gatewayRestartFailed: 'Restart gateway selhal.',
    updateOpenAmer: 'Aktualizovat OpenAmer',
    actionRunning: 'běží',
    actionDone: 'hotovo',
    actionFailed: 'selhalo',
    actionStartedWaiting: 'Akce spuštěna, čekám na stav...',
    loadingStatus: 'Načítám stav...',
    recentLogs: 'Poslední logy',
    noLogs: 'Zatím nejsou načteny žádné logy.',
    days: count => `${count}d`,
    statSessions: 'Relace',
    statApiCalls: 'API volání',
    statTokens: 'Tokeny in/out',
    statCost: 'Odhad. náklady',
    actualCost: cost => `skutečné ${cost}`,
    loadingUsage: 'Načítám využití...',
    noUsage: period => `Žádné použití za posledních ${period} dnů.`,
    retry: 'Zkusit znovu',
    dailyTokens: 'Denní tokeny',
    input: 'vstup',
    output: 'výstup',
    noDailyActivity: 'Žádná denní aktivita.',
    topModels: 'Nejlepší modely',
    noModelUsage: 'Dosud žádné použití modelu.',
    topSkills: 'Nejlepší dovednosti',
    noSkillActivity: 'Dosud žádná aktivita dovedností.',
    actions: count => `${count} akcí`,
    logFile: 'Soubor protokolu',
    logLevel: 'Úroveň',
    logSearchPlaceholder: 'Filtrovat řádky protokolu...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Spustit kontrolu',
      doctorDesc: 'Ověřit instalaci, konfiguraci a poskytovatele',
      securityAudit: 'Bezpečnostní audit',
      securityAuditDesc: 'Prohledat konfiguraci a dovednosti pro riziková nastavení',
      backup: 'Vytvořit zálohu',
      backupDesc: 'Zabalit konfiguraci, paměti, dovednosti a relace',
      debugShare: 'Sdílení ladění',
      debugShareDesc: 'Nahrát upravený report + logy, získat sdílené odkazy (automaticky se smažou za 6h)',
      debugShareRunning: 'Nahrávání ladicího reportu...',
      debugShareLinks: 'Sdílené odkazy',
      debugShareFailed: 'Ladění sdílení selhalo',
      copyLink: 'Zkopírovat odkaz',
      linkCopied: 'Odkaz zkopírován',
      curator: 'Kurátor dovedností',
      curatorDesc: 'Pozadí revize archivuje zastaralé dovednosti agenta',
      curatorPaused: 'Pozastaveno',
      curatorActive: 'Aktivní',
      curatorDisabled: 'Zakázáno',
      curatorLastRun: when => `Poslední běh ${when}`,
      curatorNeverRan: 'Nikdy neběžel',
      pause: 'Pozastavit',
      resume: 'Pokračovat',
      runNow: 'Spustit nyní',
      memoryData: 'Data paměti',
      memoryDataDesc: 'Vestavěné soubory paměti vkládané do každé relace',
      memoryProvider: name => `Aktivní poskytovatel: ${name}`,
      builtinMemory: 'vestavěné',
      memoryFile: 'Paměť agenta (MEMORY.md)',
      userFile: 'Profil uživatele (USER.md)',
      bytes: size => size,
      empty: 'prázdné',
      resetMemory: 'Resetovat paměť',
      resetUser: 'Resetovat profil',
      resetAll: 'Resetovat obojí',
      resetConfirm: target => `Smazat ${target}? Nelze vrátit.`,
      resetDone: files => `Smazáno ${files}.`,
      resetFailed: 'Reset paměti selhal',
      actionStarted: name => `${name} spuštěn — sledování logu...`,
      actionFailed: name => `${name} se nepodařilo spustit`,
      running: 'Běží...',
      viewLog: 'Protokol akcí'
    }
  },
  messaging: {
    search: 'Hledání zpráv...',
    loading: 'Načítání platforem zpráv...',
    loadFailed: 'Načtení platforem zpráv selhalo',
    states: {
      connected: 'Připojeno',
      connecting: 'Připojování',
      disabled: 'Zakázáno',
      fatal: 'Chyba',
      gateway_stopped: 'Brána zpráv zastavena',
      not_configured: 'Vyžaduje nastavení',
      pending_restart: 'Potřebný restart',
      retrying: 'Opakování',
      startup_failed: 'Start selhal'
    },
    unknown: 'Neznámé',
    hintPendingRestart: 'Restartujte bránu z panelu stavu, aby se změna projevila.',
    hintGatewayStopped: 'Spusťte bránu z panelu stavu pro připojení.',
    credentialsSet: 'Přihlašovací údaje nastaveny',
    needsSetup: 'Vyžaduje nastavení',
    gatewayStopped: 'Brána zpráv zastavena',
    getCredentials: 'Získejte své přihlašovací údaje',
    openSetupGuide: 'Otevřít průvodce nastavením',
    required: 'Povinné',
    recommended: 'Doporučené',
    advanced: count => `Pokročilé (${count})`,
    noTokenNeeded: 'Tato platforma zde nepotřebuje token. Použijte průvodce nastavením výše a pak ji povolte níže.',
    enabled: 'Povoleno',
    disabled: 'Zakázáno',
    unsavedChanges: 'Neuložené změny',
    saving: 'Ukládání...',
    saveChanges: 'Uložit změny',
    saved: 'Uloženo',
    replaceValue: 'Nahradit aktuální hodnotu',
    openDocs: 'Otevřít dokumentaci',
    clearField: key => `Vymazat ${key}`,
    enableAria: name => `Povolit ${name}`,
    disableAria: name => `Zakázat ${name}`,
    platformEnabled: name => `${name} povoleno`,
    platformDisabled: name => `${name} zakázáno`,
    restartToApply: 'Tato změna se projeví po restartu brány.',
    setupSaved: name => `Nastavení ${name} uloženo`,
    restartToReconnect: 'Nové přihlašovací údaje se projeví po restartu brány.',
    keyCleared: key => `${key} vymazáno`,
    setupUpdated: name => `Nastavení ${name} bylo aktualizováno.`,
    failedUpdate: name => `Aktualizace ${name} selhala`,
    failedSave: name => `Uložení ${name} selhalo`,
    failedClear: key => `Vymazání ${key} selhalo`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Vytvořte bota přes @BotFather a vložte token, který vám dá.',
        placeholder: 'Vložte token Telegram bota'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Povolená ID uživatelů Telegram',
        help: 'Doporučeno. Čárkou oddělená číselná ID z @userinfobot. Bez toho může kdokoliv posílat DM vašemu botu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Potřebné jen v sítích, kde je Telegram zablokován.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Vytvořte aplikaci v Discord Developer Portal, přidejte bota a vložte jeho token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Povolená ID uživatelů Discord',
        help: 'Doporučeno. Čárkou oddělená ID uživatelů Discord.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Styl odpovědi',
        help: 'first, all, nebo off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Povolit všem uživatelům Discord',
        help: 'Jen pro vývoj. Pokud je zapnuto, kdokoliv může posílat DM botu bez allowlistu.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID domovského kanálu',
        help: 'Kanál, kam bot posílá proaktivní zprávy (výstup cron, připomínky).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Název domovského kanálu',
        help: 'Zobrazovaný název domovského kanálu v logu a stavovém výstupu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Povolit všem uživatelům iMessage',
        help: 'Pokud je zapnuto, přeskočí se allowlist BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Povolit všem uživatelům Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Domovský kanál'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Povolit všem uživatelům QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Domovský kanál QQ',
        help: 'Výchozí kanál nebo skupina pro doručování cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Název domovského kanálu QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bota Slack',
        help: 'Použijte token bota z OAuth & Permissions po instalaci vaší Slack aplikace.',
        placeholder: 'Vložte token bota Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikace Slack',
        help: 'Použijte token úrovně aplikace vyžadovaný pro Socket Mode.',
        placeholder: 'Vložte token aplikace Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Povolená ID uživatelů Slack',
        help: 'Doporučeno. ID uživatelů Slack oddělená čárkami.'
      },
      MATTERMOST_URL: {
        label: 'URL serveru',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Povolená ID uživatelů',
        help: 'Doporučeno. ID uživatelů Mattermost oddělená čárkami.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL domovského serveru',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Přístupový token'
      },
      MATRIX_USER_ID: {
        label: 'ID uživatele bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Povolená ID uživatelů Matrix',
        help: 'Doporučeno. ID uživatelů oddělená čárkami ve formátu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL mostu Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL běžícího REST mostu signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonní číslo',
        help: 'Číslo registrované u vašeho signal-cli mostu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Povolení uživatelé Signal',
        help: 'Doporučeno. Identifikátory Signal oddělené čárkami.'
      },
      WHATSAPP_ENABLED: {
        label: 'Povolit WhatsApp most',
        help: 'Nastaví se automaticky přepínačem níže. Nechte beze změny, pokud nevíte, že to potřebujete.'
      },
      WHATSAPP_MODE: {
        label: 'Režim mostu'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Povolení uživatelé WhatsApp',
        help: 'Doporučeno. Telefonní čísla nebo WhatsApp ID oddělená čárkami.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Hledat webhooky...',
    loading: 'Načítání webhooků...',
    loadFailed: 'Webhooky se nepodařilo načíst',
    subscriptions: (count: number) => `Předplatná (${count})`,
    hint: 'Změny předplatných se znovu načtou, jakmile běží přijímač. Zakázaná předplatná odmítají příchozí události.',
    empty: 'Zatím žádná předplatná webhooků.',
    disabledTitle: 'Přijímač webhooků zakázán',
    disabledBody:
      'Webhooky jsou samostatná platforma brány. Povolte je zde pro příjem příchozích HTTP událostí; chatové kanály jsou potřeba jen při doručení předplatného do Telegramu, Discordu, Slacku nebo jiného kanálu.',
    enable: 'Povolit webhooky',
    enabling: 'Povolování...',
    enabled: (name: string) => `Povoleno: "${name}"`,
    disabled: (name: string) => `Zakázáno: "${name}"`,
    enableRow: 'Povolit',
    disableRow: 'Zakázat',
    delete: 'Smazat',
    deleting: 'Mazání...',
    deleted: 'Webhook smazán',
    deleteTitle: 'Smazat webhook',
    deleteDescPrefix: 'Toto trvale odstraní ',
    deleteDescSuffix: '. Toto nelze vrátit.',
    deleteFailed: (name: string) => `Nepodařilo se smazat "${name}"`,
    toggleFailed: (name: string) => `Nepodařilo se aktualizovat "${name}"`,
    newSubscription: 'Nové předplatné',
    restarting: 'Brána se restartuje...',
    restartNeeded: 'Webhooky jsou povoleny, ale brána stále potřebuje restart, než přijímač půjde online.',
    restartGateway: 'Restartovat bránu',
    restartingGateway: 'Restartuje se...',
    restartFailed: (detail: string) => `Restart brány selhal${detail}`,
    enabledRestarting: 'Webhooky povoleny; brána se restartuje...',
    all: '(vše)',
    deliverOnly: 'pouze doručit',
    createdTitle: 'Předplatné vytvořeno',
    createdSecretHint: 'Zkopírujte tajemství nyní — zobrazí se jen jednou.',
    webhookUrl: 'URL webhooku',
    secretOnce: 'Tajemství (zobrazí se jednou)',
    done: 'Hotovo',
    fieldName: 'Název',
    fieldNamePlaceholder: 'např. github-push',
    fieldDescription: 'Popis',
    fieldDescriptionPlaceholder: 'Co tento webhook dělá (volitelné)',
    fieldEvents: 'Události',
    fieldEventsPlaceholder: 'čárkami odděleno, nechte prázdné pro vše',
    fieldSkills: 'Dovednosti',
    fieldSkillsPlaceholder: 'čárkami oddělené názvy dovedností (volitelné)',
    fieldDeliver: 'Doručit do',
    fieldDeliverOnly: 'Doručit pouze datovou část',
    fieldPrompt: 'Výzva',
    fieldPromptPlaceholder: 'Instrukce pro agenta při spuštění tohoto webhooku (volitelné)',
    nameRequired: 'Název je povinný',
    create: 'Vytvořit',
    creating: 'Vytváření...',
    created: 'Vytvořeno',
    createFailed: (detail: string) => `Nepodařilo se vytvořit: ${detail}`,
    copy: 'Kopírovat',
    deliverOptions: {
      log: 'Protokol',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Komentář na GitHubu'
    }
  },
  profiles: {
    close: 'Zavřít profily',
    nameHint: 'Malá písmena, číslice, pomlčky a podtržítka. Musí začínat písmenem nebo číslicí.',
    title: 'Profily',
    count: count => `${count} ${count === 1 ? 'profil' : 'profily'}`,
    search: 'Hledat profily...',
    loading: 'Načítání profilů...',
    newProfile: 'Nový profil',
    allProfiles: 'Všechny profily',
    showAllProfiles: 'Zobrazit všechny profily',
    switchToProfile: name => `Přepnout na ${name}`,
    manageProfiles: 'Spravovat profily…',
    actionsFor: name => `Akce pro ${name}`,
    color: 'Barva…',
    colorFor: name => `Barva pro ${name}`,
    setColor: color => `Nastavit barvu ${color}`,
    autoColor: 'Automaticky',
    noProfiles: 'Žádné profily.',
    selectPrompt: 'Vyberte profil pro zobrazení detailů.',
    refresh: 'Aktualizovat profily',
    refreshing: 'Aktualizuji profily',
    default: 'výchozí',
    skills: count => `${count} ${count === 1 ? 'dovednost' : 'dovednosti'}`,
    env: 'prostředí',
    defaultBadge: 'Výchozí',
    rename: 'Přejmenovat',
    renameMenu: 'Přejmenovat…',
    editSoul: 'Upravit SOUL.md…',
    copySetup: 'Kopírovat nastavení',
    copying: 'Kopíruji...',
    modelLabel: 'Model',
    skillsLabel: 'Dovednosti',
    notSet: 'Nenastaveno',
    soulDesc: 'Systémový prompt a instrukce persony uložené v tomto profilu.',
    soulOptional: 'volitelné',
    soulPlaceholder: mode => `Systémový prompt / persona pro tento profil.
Nechejte prázdné, aby se zachoval ${mode} výchozí.`,
    soulPlaceholderCloned: 'klonováno',
    soulPlaceholderEmpty: 'prázdné',
    unsavedChanges: 'Neuložené změny',
    loadingSoul: 'Načítání SOUL.md...',
    emptySoul: 'Prázdné SOUL.md — začněte psát personu...',
    saving: 'Ukládání...',
    saveSoul: 'Uložit SOUL.md',
    deleteTitle: 'Smazat profil?',
    deleteDescPrefix: 'Toto smaže ',
    deleteDescMid: ' a odstraní jeho ',
    deleteDescSuffix: ' adresář. Toto nelze vrátit.',
    deleting: 'Mazání...',
    createDesc: 'Profily jsou nezávislá prostředí OpenAmer: samostatná konfigurace, dovednosti a SOUL.md.',
    nameLabel: 'Název',
    cloneFrom: 'Klonovat z',
    cloneFromNone: 'Žádné (prázdné)',
    cloneFromDesc: 'Zkopíruje konfiguraci, dovednosti a SOUL.md ze vybraného zdrojového profilu.',
    cloneFromDefault: 'Klonovat z výchozího',
    cloneFromDefaultDesc: 'Zkopíruje konfiguraci, dovednosti a SOUL.md z vašeho výchozího profilu.',
    invalidName: hint => `Neplatný název. ${hint}`,
    nameRequired: 'Název je povinný.',
    creating: 'Vytváření...',
    createAction: 'Vytvořit profil',
    renameTitle: 'Přejmenovat profil',
    renameDescPrefix: 'Přejmenování aktualizuje adresář profilu a případné wrapper skripty v ',
    renameDescSuffix: '.',
    newNameLabel: 'Nové jméno',
    renaming: 'Přejmenovávání...',
    created: 'Profil vytvořen',
    renamed: 'Profil přejmenován',
    deleted: 'Profil smazán',
    setupCopied: 'Příkaz nastavení zkopírován',
    soulSaved: 'SOUL.md uložen',
    failedLoad: 'Nepodařilo se načíst profily',
    failedDelete: 'Nepodařilo se smazat profil',
    failedCopy: 'Nepodařilo se zkopírovat příkaz nastavení',
    failedLoadSoul: 'Nepodařilo se načíst SOUL.md',
    failedSaveSoul: 'Nepodařilo se uložit SOUL.md',
    failedCreate: 'Nepodařilo se vytvořit profil',
    failedRename: 'Nepodařilo se přejmenovat profil'
  },
  cron: {
    close: 'Zavřít cron',
    title: 'Plánované úlohy',
    count: count => `${count} ${count === 1 ? 'úloha' : 'úlohy'}`,
    search: 'Hledat cron úlohy...',
    loading: 'Načítání cron úloh...',
    states: {
      enabled: 'povoleno',
      scheduled: 'naplánováno',
      running: 'běží',
      paused: 'pozastaveno',
      disabled: 'zakázáno',
      error: 'chyba',
      completed: 'dokončeno'
    },
    deliveryLabels: {
      local: 'Tento počítač',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Denně',
      weekdays: 'Pracovní dny',
      weekly: 'Týdně',
      monthly: 'Měsíčně',
      hourly: 'Hodinově',
      'every-15-minutes': 'Každých 15 minut',
      custom: 'Vlastní'
    },
    scheduleHints: {
      daily: 'Každý den v 9:00',
      weekdays: 'Pondělí až pátek v 9:00',
      weekly: 'Každé pondělí v 9:00',
      monthly: 'První den měsíce v 9:00',
      hourly: 'Na začátku každé hodiny',
      'every-15-minutes': 'Každých 15 minut',
      custom: 'Cron syntax nebo přirozený jazyk'
    },
    days: {
      '0': 'Neděle',
      '1': 'Pondělí',
      '2': 'Úterý',
      '3': 'Středa',
      '4': 'Čtvrtek',
      '5': 'Pátek',
      '6': 'Sobota',
      '7': 'Neděle'
    },
    dayFallback: value => `den ${value}`,
    everyDayAt: time => `Každý den v ${time}`,
    weekdaysAt: time => `Pracovní dny v ${time}`,
    everyDayOfWeekAt: (day, time) => `Každé ${day} v ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Měsíčně dne ${dayOfMonth} v ${time}`,
    topOfHour: 'Na začátku každé hodiny',
    everyHourAt: minute => `Každou hodinu v :${minute}`,
    newCron: 'Nový cron',
    emptyDescNew:
      'Naplánujte spuštění dotazu podle cron výrazu. OpenAmer ho spustí a doručí výsledky do vybraného cíle.',
    emptyDescSearch: 'Zkuste širší vyhledávací dotaz.',
    emptyTitleNew: 'Zatím žádné naplánované úlohy',
    emptyTitleSearch: 'Žádné shody',
    last: 'Poslední:',
    next: 'Další:',
    noRuns: 'Zatím žádné spuštění',
    manage: 'Spravovat',
    showRuns: 'Zobrazit spuštění',
    hideRuns: 'Skrýt běhy',
    runHistory: 'Historie běhů',
    actionsFor: title => `Akce pro ${title}`,
    actionsTitle: 'Akce cron úloh',
    resume: 'Obnovit cron',
    pause: 'Pozastavit cron',
    resumeTitle: 'Obnovit',
    pauseTitle: 'Pozastavit',
    triggerNow: 'Spustit nyní',
    edit: 'Upravit cron',
    deleteTitle: 'Smazat cron úlohu?',
    deleteDescPrefix: 'Toto odstraní ',
    deleteDescSuffix: ' trvale. Okamžitě přestane spouštět.',
    deleting: 'Mazání...',
    resumed: 'Cron obnoven',
    paused: 'Cron pozastaven',
    triggered: 'Cron spuštěn',
    deleted: 'Cron smazán',
    created: 'Cron vytvořen',
    updated: 'Cron aktualizován',
    failedLoad: 'Nepodařilo se načíst cron úlohy',
    failedUpdate: 'Nepodařilo se aktualizovat cron úlohu',
    failedTrigger: 'Nepodařilo se spustit cron úlohu',
    failedDelete: 'Nepodařilo se smazat cron úlohu',
    failedSave: 'Nepodařilo se uložit cron úlohu',
    editTitle: 'Upravit cron úlohu',
    createTitle: 'Nová cron úloha',
    editDesc: 'Aktualizovat plán, prompt nebo cíl doručení. Změny se projeví při příštím spuštění.',
    createDesc:
      'Naplánovat prompt pro automatické spuštění. Použijte cron syntaxi nebo přirozený výraz jako „každých 15 minut“.',
    nameLabel: 'Název',
    namePlaceholder: 'Ranní briefing',
    promptLabel: 'Výzva',
    promptPlaceholder: 'Shrnout moje nepřečtené Slack vlákna a poslat mi e-mailem top 5...',
    frequencyLabel: 'Frekvence',
    deliverLabel: 'Doručit do',
    deliverNeedsHomeChannel: 'nejprve nastavte domovský kanál',
    modelLabel: 'Model',
    modelDefault: 'Výchozí (globální model)',
    customScheduleLabel: 'Vlastní plán',
    customPlaceholder: '0 9 * * * nebo pracovní dny v 9:00',
    customHint: 'Cron výraz nebo fráze jako „každou hodinu“ nebo „pracovní dny v 9:00“.',
    optional: 'Volitelné',
    promptRequired: 'Prompt je povinný.',
    promptScheduleRequired: 'Prompt a plán jsou povinné.',
    scheduleRequired: 'Plán je povinný.',
    scriptOnlyEditHint: 'Úloha pouze skript (bez AI promptu). ID úlohy:',
    saveChanges: 'Uložit změny',
    createAction: 'Vytvořit cron',
    tabs: {
      jobs: 'Úlohy',
      blueprints: 'Šablony'
    },
    blueprints: {
      tab: 'Plány',
      startFrom: 'Začít z',
      custom: 'Vlastní',
      subtitle: 'Připravené automatizace',
      dialogDesc: 'Vyplňte podrobnosti a naplánujte.',
      scheduleIt: 'Naplánovat',
      scheduling: 'Plánování…',
      scheduled: 'Plán naplánován',
      loading: 'Načítání plánů…',
      failedLoad: 'Načtení plánů selhalo',
      emptyTitle: 'Žádné plány nejsou k dispozici',
      emptyDesc: 'Na tomto backendu nejsou k dispozici žádné plány automatizace.'
    },
    runOk: 'V pořádku',
    runFailed: 'Selhalo'
  },
  artifacts: {
    search: 'Hledat artefakty…',
    refresh: 'Aktualizovat artefakty',
    refreshing: 'Aktualizace artefaktů…',
    indexing: 'Indexování nedávných artefaktů relace',
    tabAll: 'Vše',
    tabImages: 'Obrázky',
    tabFiles: 'Soubory',
    tabLinks: 'Odkazy',
    noArtifactsTitle: 'Žádné artefakty nenalezeny',
    noArtifactsDesc: 'Vygenerované obrázky a výstupy souborů se zde zobrazí, jakmile relace je vytvoří.',
    failedLoad: 'Načtení artefaktů selhalo',
    openFailed: 'Otevření selhalo',
    itemsImage: 'obrázky',
    itemsLink: 'odkazy',
    itemsFile: 'soubory',
    itemsGeneric: 'položky',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} z ${total}`,
    goToPage: (itemLabel, page) => `Přejít na ${itemLabel} stránku ${page}`,
    colTitleLink: 'Název odkazu',
    colTitleFile: 'Název',
    colTitleDefault: 'Název / jméno',
    colLocationLink: 'URL',
    colLocationFile: 'Cesta',
    colLocationDefault: 'Umístění',
    colSession: 'Relace',
    kindImage: 'obrázek',
    kindFile: 'soubor',
    kindLink: 'odkaz',
    chat: 'Konverzace',
    copyUrl: 'Zkopírovat URL',
    copyPath: 'Zkopírovat cestu'
  },
  sidebar: {
    nav: {
      'new-session': 'Nová relace',
      skills: 'Schopnosti',
      messaging: 'Zasílání zpráv',
      artifacts: 'Artefakty'
    },
    searchAria: 'Hledat relace',
    searchPlaceholder: 'Hledat relace…',
    clearSearch: 'Vymazat vyhledávání',
    noMatch: query => `Žádné relace neodpovídají “${query}”.`,
    results: 'Výsledky',
    pinned: 'Připnuté',
    sessions: 'Relace',
    cronJobs: 'Cron úlohy',
    groupAriaGrouped: 'Zobrazit relace jako jeden seznam',
    groupAriaUngrouped: 'Skupovat relace podle pracovního prostoru',
    showProjects: 'Zobrazit projekty',
    showSessions: 'Zobrazit relace',
    groupTitleGrouped: 'Rozskupit relace',
    groupTitleUngrouped: 'Skupovat podle pracovního prostoru',
    allPinned: 'Vše je připnuté. Odpojte chat pro zobrazení v nejnovějších.',
    shiftClickHint: 'Kliknutím se Shiftem připnete chat',
    noWorkspace: 'Bez pracovního prostoru',
    noProject: 'Bez projektu',
    projectEmpty: 'Zatím žádné relace',
    noSessions: 'Zatím žádné relace',
    projects: {
      sectionLabel: 'Projekty',
      newButton: 'Nový projekt',
      createTitle: 'Nový projekt',
      createDesc: 'Pojmenujte pracovní prostor a přidejte jednu nebo více složek.',
      renameTitle: 'Přejmenovat projekt',
      addFolderTitle: 'Přidat složku',
      namePlaceholder: 'např. Skunkworks',
      foldersLabel: 'Složky',
      ideaLabel: 'Nápad',
      ideaPlaceholder: 'O čem je tento projekt? (uloženo do IDEA.md)',
      ideaGenerate: 'Vygenerovat nápad',
      ideaGenerating: 'Generování…',
      ideaShuffle: 'Zamíchat šablony',
      noFolders: 'Zatím nebyly přidány žádné složky.',
      addFolder: 'Přidat složku',
      primaryBadge: 'primární',
      removeFolder: 'Odebrat',
      create: 'Vytvořit',
      menu: 'Akce projektu',
      menuRename: 'Přejmenovat',
      menuAppearance: 'Vzhled',
      noColor: 'Bez barvy',
      menuAddFolder: 'Přidat složku',
      menuSetActive: 'Nastavit jako aktivní',
      menuDelete: 'Smazat',
      reveal: 'Zobrazit ve složce',
      copyPath: 'Zkopírovat cestu',
      removeFromSidebar: 'Skrýt z postranního panelu',
      createFailed: 'Nepodařilo se vytvořit projekt',
      staleBackend:
        'Aktualizujte backend OpenAmer pro vytváření projektů – váš backend je starší než tato desktopová aplikace (Nastavení → Aktualizace → Backend).',
      deleteConfirm:
        'Toto odstraní uložený projekt z OpenAmer. Soubory, git repozitáře a worktrees zůstanou nezměněny.',
      startWork: 'Nový worktree',
      newWorktreeTitle: 'Nový worktree',
      newWorktreeDesc: 'Nazvěte větev pro tento worktree.',
      branchPlaceholder: 'např. moje-funkce',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Hledat větve…',
      baseBranchNone: 'Žádné větve nenalezeny',
      startWorkFailed: 'Nepodařilo se vytvořit worktree',
      convertBranch: 'Převést větev…',
      convertBranchTitle: 'Převést větev',
      convertBranchDesc: 'Otevřít vybrané větve nebo vytvořit worktree pro volnou větev.',
      convertBranchPlaceholder: 'Hledat větve…',
      convertBranchInstead: 'Převést existující větev',
      branchOpenExisting: 'otevřít',
      branchSwitchHome: 'přepnout domů',
      branchCreateWorktree: 'nový worktree',
      branchesLoading: 'Načítání větví…',
      noBranches: 'Žádné větve nenalezeny',
      removeWorktree: 'Odstranit worktree',
      removeWorktreeFailed: 'Nepodařilo se odstranit worktree (necommitované změny?)',
      removeWorktreeConfirm:
        'Odebrat z gitu (smaže adresář worktree; větev zůstane), nebo jen skrýt řádek z postranního panelu a nechat worktree na disku.',
      removeWorktreeDirty:
        'Tento worktree má necommitované změny. Vynutit odstranění (zahodí změny), nebo jen skrýt řádek a nechat ho na disku.',
      forceRemove: 'Vynutit odstranění',
      enter: label => `Otevřít ${label}`,
      reorder: label => `Přesunout ${label}`,
      toggle: label => `Přepnout ${label} relace`,
      back: 'Všechny projekty'
    },
    newSessionIn: label => `Nová relace v ${label}`,
    showMoreIn: (count, label) => `Zobrazit ${count} dalších v ${label}`,
    loading: 'Načítání…',
    loadMore: 'Načíst více',
    loadCount: step => `Načíst ${step} dalších`,
    row: {
      pin: 'Připnout',
      unpin: 'Odepnout',
      copyId: 'Zkopírovat ID',
      export: 'Exportovat',
      branchFrom: 'Vytvořit větev',
      rename: 'Přejmenovat',
      archive: 'Archivovat',
      newWindow: 'Nové okno',
      hideTabBar: 'Skrýt lištu karet',
      openInNewTab: 'Otevřít v nové kartě',
      openInSplit: 'Otevřít ve rozdělení',
      copyIdFailed: 'Nepodařilo se zkopírovat ID relace',
      actionsFor: title => `Akce pro ${title}`,
      sessionActions: 'Akce relace',
      sessionRunning: 'Relace běží',
      needsInput: 'Vyžaduje váš vstup',
      waitingForAnswer: 'Čeká na vaši odpověď',
      finishedUnread: 'Dokončeno — nepřečteno',
      backgroundRunning: 'Úloha na pozadí běží',
      handoffOrigin: platform => `Předáno od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Přejmenováno',
      renameFailed: 'Přejmenování selhalo',
      renameTitle: 'Přejmenovat relaci',
      renameDesc: 'Zadej název chatu. Prázdné vymaže.',
      untitledPlaceholder: 'Bez názvu relace',
      untitledChat: id => `Konverzace ${id}`,
      ageNow: 'teď',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Dříve dnes',
      yesterday: 'Včera',
      thisWeek: 'Dříve tento týden',
      lastWeek: 'Minulý týden',
      thisMonth: 'Dříve tento měsíc'
    }
  },
  composer: {
    message: 'Zpráva',
    wakingProfile: profile => `Probuzení ${profile}…`,
    placeholderStarting: 'Spouštím OpenAmer...',
    placeholderReconnecting: 'Připojuji se k OpenAmer…',
    placeholderFollowUp: 'Odeslat pokračování',
    newSessionPlaceholders: [
      'Co vytváříme?',
      'Dej OpenAmer úkol',
      'Co máš na mysli?',
      'Popiš, co potřebuješ',
      'Co bychom měli řešit?',
      'Zeptejte se čehokoli',
      'Začněte s cílem'
    ],
    followUpPlaceholders: [
      'Pošlete doplněk',
      'Přidejte více kontextu',
      'Upřesněte požadavek',
      'Co dál?',
      'Pokračujte',
      'Posuňte to dál',
      'Upravte nebo pokračujte'
    ],
    startVoice: 'Začít hlasový rozhovor',
    queueMessage: 'Zařadit zprávu do fronty',
    steer: 'Říďte aktuální běh',
    stop: 'Zastavit',
    send: 'Odeslat',
    speaking: 'Mluví',
    transcribing: 'Přepisuje',
    thinking: 'Uvažuje',
    muted: 'Ztlumené',
    listening: 'Poslouchá',
    muteMic: 'Ztlumit mikrofon',
    unmuteMic: 'Zapnout mikrofon',
    stopListening: 'Přestat poslouchat a odeslat',
    stopShort: 'Zastavit',
    endConversation: 'Ukončit hlasový rozhovor',
    endShort: 'Konec',
    stopDictation: 'Zastavit diktování',
    transcribingDictation: 'Přepisování diktování',
    voiceDictation: 'Hlasové diktování',
    speakReplies: 'Přečíst odpovědi nahlas',
    stopSpeakingReplies: 'Zastavit čtení odpovědí nahlas',
    lookupLoading: 'Hledám…',
    lookupNoMatches: 'Žádné shody.',
    lookupTry: 'Zkuste',
    lookupOr: 'nebo',
    commonCommands: 'Běžné příkazy',
    hotkeys: 'Klávesové zkratky',
    helpFooter: 'otevře celý panel · Backspace zavře',
    commandDescs: {
      '/help': 'úplný seznam příkazů + klávesových zkratek',
      '/clear': 'začít novou relaci',
      '/resume': 'pokračovat v předchozí relaci',
      '/details': 'ovládat úroveň detailu přepisu',
      '/copy': 'zkopírovat výběr nebo poslední zprávu asistence',
      '/quit': 'ukončit OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'odkazovat soubory, složky, URL, git',
      'composer.slash': 'paleta příkazů se lomítkem',
      'composer.help': 'tato rychlá nápověda (Delete pro zavření)',
      'composer.sendNewline': 'odeslat · Shift+Enter pro nový řádek',
      'composer.sendQueued': 'odeslat další tah z fronty',
      'keybinds.openPanel': 'všechny klávesové zkratky',
      'composer.cancel': 'zavřít popover · zrušit běh',
      'composer.history': 'přepínat popover / historii'
    },
    attachUrlTitle: 'Připojit URL',
    attachUrlDesc: 'OpenAmer stáhne stránku a zahrne ji jako kontext pro tento krok.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Zadejte celou URL, např. ',
    attach: 'Připojit',
    queued: count => `${count} Ve frontě`,
    queuedPaused: count => `${count} Ve frontě — pozastaveno`,
    attachmentOnly: 'Krok pouze s přílohou',
    emptyTurn: 'Prázdný krok',
    attachments: count => `${count} ${count === 1 ? 'příloha' : 'přílohy'}`,
    editingInComposer: 'Úprava v kompozeru',
    editingQueuedInComposer: 'Úprava zařazeného kroku v kompozeru',
    queueEdit: 'Upravit',
    queueSendNext: 'Další',
    queueSend: 'Odeslat',
    queueDelete: 'Smazat',
    queueResume: 'Pokračovat',
    queueResumeTip: 'Pozastaveno Stopem — pokračovat v odesílání zařazených kroků',
    queueStuckTitle: 'Zařazená zpráva neodeslána',
    queueStuckBody: 'Zařazený krok se opakovaně nedaří odeslat. Je stále ve frontě — zkuste odeslat znovu.',
    previewUnavailable: 'Náhled nedostupný',
    previewLabel: label => `Náhled ${label}`,
    couldNotPreview: label => `Nelze zobrazit náhled ${label}`,
    removeAttachment: label => `Odebrat ${label}`,
    dictating: 'Diktování',
    preparingAudio: 'Příprava zvuku',
    speakingResponse: 'Hlasová odpověď',
    readingAloud: 'Čtení nahlas',
    themeSuggestions: 'Návrhy témat plochy',
    noMatchingThemes: 'Žádné odpovídající témata.',
    themeTryPre: 'Zkuste ',
    themeTryPost: '.',
    attachLabel: 'Připojit',
    files: 'Soubory…',
    folder: 'Složka…',
    images: 'Obrázky…',
    pasteImage: 'Vložit obrázek',
    url: 'Odkaz…',
    promptSnippets: 'Úryvky promptů…',
    tipPre: 'Tip: napište ',
    tipPost: ' pro odkazování na soubory v textu.',
    snippetsTitle: 'Úryvky promptů',
    snippetsDesc: 'Vyberte startovní prompt pro vložení do kompozéru.',
    dropFiles: 'Přetáhněte soubory pro připojení',
    dropSession: 'Přetáhněte pro propojení tohoto chatu',
    snippets: {
      codeReview: {
        label: 'Revize kódu',
        description: 'Zkontrolujte aktuální změnu na regrese, opomenuté hraniční případy a chybějící testy.',
        text: 'Prosím, zkontrolujte toto na chyby, regrese a chybějící testy.'
      },
      implementationPlan: {
        label: 'Plán implementace',
        description: 'Nakreslete přístup před úpravou kódu, aby změny zůstaly zaměřené.',
        text: 'Prosím, vytvořte stručný plán implementace před změnou kódu.'
      },
      explainThis: {
        label: 'Vysvětlete to',
        description: 'Projděte, jak vybraný kód funguje, a odkažte na klíčové soubory.',
        text: 'Prosím, vysvětlete, jak to funguje, a ukažte mi klíčové soubory.'
      }
    },
    promptLab: {
      title: 'Laboratoř promptů',
      description: 'Hledejte, procházejte podle témat nebo ukládejte vlastní prompty.',
      searchPlaceholder: 'Najít prompty',
      saved: 'Uložené prompty',
      savedEmpty: 'Zatím žádné uložené prompty',
      topicsTitle: 'Témata',
      showLess: 'Zobrazit méně',
      showMore: 'Zobrazit více',
      filterAll: 'Vše',
      filterCore: 'OpenAmer',
      filterOwn: 'Moje',
      empty: 'Žádný prompt neodpovídá',
      emptyHint: 'Vyberte jiné téma nebo vymažte hledání.',
      newPrompt: 'Nový prompt',
      newPromptTitle: 'Název',
      newPromptBody: 'Text promptu se [zástupnými symboly]',
      savePrompt: 'Uložit prompt',
      cancelPrompt: 'Zrušit',
      bookmark: 'Přidat prompt do záložek',
      unsavePrompt: 'Odebrat záložku',
      removePrompt: 'Smazat prompt',
      suggestedByCore: 'Doporučeno OpenAmerem',
      createdByYou: 'Vytvořeno vámi',
      insertHint: 'kliknutí na prompt jej vloží do editoru',
      topics: {
        analyze: 'Analyzovat',
        ask: 'Zeptat se',
        assist: 'Pomoci',
        followUp: 'Navazující dotaz',
        code: 'Kód',
        create: 'Vytvořit',
        edit: 'Upravit',
        learn: 'Naučit se',
        optimize: 'Optimalizovat',
        personalize: 'Přizpůsobit',
        prepare: 'Připravit',
        troubleshoot: 'Řešit problémy'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Porovnej analýzu s podporou AI s ruční analýzou pro [purpose]: silné stránky, slepá místa a která metoda vyhovuje kterému případu.',
          title: 'Porovnat AI s ruční analýzou'
        },
        'compare-options': {
          body: 'Uveď výhody a nevýhody [Option A] a [Option B] pro [project] podle stejných kritérií, poté doporuči jednu s odůvodněním.',
          title: 'Zvážit možnosti A a B'
        },
        'compare-history': {
          body: 'Porovnej, jak si [projects or approaches] vedly za [time range], a vytáhni poučení, která stále platí.',
          title: 'Porovnat minulý výkon'
        },
        'summarize-differences': {
          body: 'Shrňte klíčové rozdíly mezi [tool 1] a [tool 2] pro [use case] do tabulky: schopnosti, cena, úsilí, riziko.',
          title: 'Shrnout rozdíly nástrojů'
        },
        'root-cause': {
          body: 'Analyzuj [symptom] a odděl kořenovou příčinu od vedlejšího účinku. Pro každou hypotézu uveď kontrolu, která by ji vyvrátila.',
          title: 'Oddělit příčinu od příznaku'
        },
        'measure-claim': {
          body: 'Moje tvrzení je [claim]. Definuj přesné měření, které by ho dokázalo dokázat nebo vyvrátit, pak ho proveď a uveď číslo.',
          title: 'Převést tvrzení na měření'
        },
        'clarify-scope': {
          body: 'Než implementuješ [task], zeptej se mě na pět otázek, jejichž odpovědi by návrh nejvíce změnily.',
          title: 'Ujasnit před implementací'
        },
        'challenge-assumptions': {
          body: 'Vyjmenuj všechny předpoklady tohoto plánu o [area]. Označ, které jsou ověřené a které jsou dohady.',
          title: 'Odhal skryté předpoklady'
        },
        'whats-missing': {
          body: 'Co tu chybí, aby se [goal] dalo považovat za hotové? Vyjmenuj zvlášť mezery v důkazech, testech, dokumentaci a zpracování chyb.',
          title: 'Co stále chybí'
        },
        'decision-record': {
          body: 'Napiš krátký rozhodovací záznam k [decision]: kontext, zvažované možnosti, volba, důsledky a co by jej zvrátilo.',
          title: 'Napiš rozhodovací záznam'
        },
        'second-opinion': {
          body: 'Vystup jako skeptický recenzent [plan or code]. Kde bys vsadil, že se to nejdřív rozbije, a jaká je nejlevnější pojistka proti tomu?',
          title: 'Získej druhý názor'
        },
        'plan-my-day': {
          body: 'Seřaď otevřenou práci v tomto projektu podle dopadu a vyber tři věci, které bych měl dnes udělat, s důvodem u každé.',
          title: 'Naplánuj mi den'
        },
        'summarize-thread': {
          body: 'Shrň tuto konverzaci: učiněná rozhodnutí, otevřené otázky a co bude následovat. Drž se pod 150 slovy.',
          title: 'Shrň toto vlákno'
        },
        'draft-reply': {
          body: 'Napiš návrh odpovědi na [message] mým stylem: krátce, věcně, bez výplně. Uveď jednu věc, kterou od nich ještě potřebuji.',
          title: 'Napiš návrh odpovědi'
        },
        checklist: {
          body: 'Převeď [goal] na seřazený kontrolní seznam s ověřovacím krokem u každé položky, aby nic nemohlo být označeno jako hotové bez důkazu.',
          title: 'Převeď to na kontrolní seznam'
        },
        'meeting-notes': {
          body: 'Převeď tyto poznámky na úkoly s vlastníkem a dalším krokem, pak vypiš, co je stále nerozhodnuté.',
          title: 'Poznámky do úkolů'
        },
        'resume-work': {
          body: 'Přečti aktuální stav tohoto projektu a řekni mi přesně, kde jsme skončili, co je ověřené a jaký je jediný další krok.',
          title: 'Pokračuj tam, kde jsme skončili'
        },
        'find-open-todos': {
          body: 'Prohledej tento projekt na TODO, FIXME a nedokončené cesty kódu a seřaď je podle rizika, pokud by zůstaly bez zásahu.',
          title: 'Najdi nedodělky'
        },
        'recap-session': {
          body: 'Shrň poslední sezení k [topic]: co se změnilo na disku, co bylo jen tvrzeno a co ještě potřebuje důkaz.',
          title: 'Shrň poslední sezení'
        },
        'catch-up-changes': {
          body: 'Ukaž mi, co se v tomto repu změnilo od [date or commit], a odděl změny chování od refaktorů a formátování.',
          title: 'Zorientovat se ve změnách'
        },
        'restore-context': {
          body: 'Obnovit kontext pro [task] z repozitáře a poznámek: co dělá, jak se testuje a kde obvykle selhává.',
          title: 'Obnovit kontext'
        },
        'code-review': {
          body: 'Zkontrolovat aktuální změnu na regrese, vynechané hraniční případy a chybějící testy. Nálezu seznam podle závažnosti s uvedením souboru a řádku.',
          title: 'Kontrola kódu'
        },
        'implementation-plan': {
          body: 'Napsat krátký plán implementace před zásahem do kódu: soubory, pořadí změn, rizika a jak se každý krok ověří.',
          title: 'Plán implementace'
        },
        'explain-this': {
          body: 'Vysvětlit, jak to funguje, a ukázat klíčové soubory: vstupní bod, tok dat a nejsložitější část.',
          title: 'Vysvětlit tento kód'
        },
        'write-tests': {
          body: 'Napsat testy, které této změně chybějí, včetně jednoho, který před opravou selže. Spustit je a ukázat výstup.',
          title: 'Napsat chybějící testy'
        },
        'find-bug': {
          body: 'Zjistit, proč se [symptom] děje. Formulovat jednu hypotézu za druhou, ověřit nebo vyvrátit ji měřením a teprve potom měnit kód.',
          title: 'Najít chybu'
        },
        'tighten-diff': {
          body: 'Zredukovat změnu na nejmenší diff, který vyřeší problém. Vyjmenovat, co byste vynechali a proč.',
          title: 'Udržet diff malý'
        },
        'scaffold-feature': {
          body: 'Vytvořit kostru [feature] od začátku do konce: datový model, vstupní bod, testy a dokumentaci. Názvy všech vytvořených souborů.',
          title: 'Vytvořit kostru funkce'
        },
        'write-readme': {
          body: 'Napsat README pro tento projekt: co dělá, jak ho spustit, jak ověřit, že funguje, a jaké má známé limity.',
          title: 'Napsat README'
        },
        'api-endpoint': {
          body: 'Přidat endpoint pro [resource]: route, validaci, chybové případy a test na každý případ. Držet se existujících vzorů.',
          title: 'Přidat endpoint'
        },
        'ui-component': {
          body: 'Postavit [component] s existujícími primitivy: stavy načítání, prázdno, chyba a plné zobrazení, plus přístup z klávesnice.',
          title: 'Postavit UI komponentu'
        },
        'sample-data': {
          body: 'Generovat realistická vzorová data pro [entity]: 20 řádků, které odhalí hraniční případy, kterým musí UI odolat.',
          title: 'Generovat vzorová data'
        },
        'rename-across': {
          body: 'Přejmenujte [old name] na [new name] všude, kde se to používá, včetně testů, dokumentace a konfigurace. Před úpravou ukažte seznam.',
          title: 'Přejmenování v celém kódu'
        },
        'extract-function': {
          body: 'Vytáhněte [block] do pojmenované funkce s testem. Zachovejte chování a řekněte, proč je název správný.',
          title: 'Vytažení funkce'
        },
        'migrate-api': {
          body: 'Migrujte [call site] na [new API]. Vyjmenujte každý rozdíl v chování a každý pokryjte testem.',
          title: 'Migrace na nové API'
        },
        'update-deps': {
          body: 'Aktualizujte [dependency] na nejnovější kompatibilní verzi, spusťte kontroly a napište, co se rozbilo, i s diffem, který to opravil.',
          title: 'Aktualizace závislostí'
        },
        'format-pass': {
          body: 'Spusťte formátovač na [path] jako samostatný commit, aby byla další skutečná změna čitelná. Doložte, že diff obsahuje jen formátování.',
          title: 'Pouze formátování'
        },
        'tour-codebase': {
          body: 'Dejte mi čtecí prohlídku tohoto kódu: pět souborů, které ho vysvětlují nejvíce, ve správném pořadí, každý s jednou větou.',
          title: 'Prohlídka kódu'
        },
        'teach-concept': {
          body: 'Naučte mě [concept] od toho, co už vím o [related thing], s jedním rozpracovaným příkladem a jednou pastí.',
          title: 'Výuka konceptu'
        },
        'trace-dataflow': {
          body: 'Sledujte [value] od vstupu do systému až po uložení a vykreslení. Každý přechod pojmenujte podle souboru a funkce.',
          title: 'Sledování datového toku'
        },
        'quiz-me': {
          body: 'Zahrajte si se mnou kvíz na [topic] s pěti otázkami, které se postupně ztěžují, a pak vysvětlete ty, které mine.',
          title: 'Kvíz'
        },
        'reading-list': {
          body: 'Dejte mi krátký seznam četby na [topic]: nejdřív primární zdroje, u každého co odpovídá a na co neodpovídá.',
          title: 'Výběr četby'
        },
        'profile-hotpath': {
          body: 'Profilujte [path or function] a pojmenujte tři největší náklady s čísly. Nic neměňte, dokud se měření nezopakuje.',
          title: 'Profilování horké cesty'
        },
        'reduce-tokens': {
          body: 'Snižte tokenový náklad [prompt or request] na polovinu bez ztráty částí, které mění odpověď. Ukažte stav před a po.',
          title: 'Snížení tokenového nákladu'
        },
        'cache-plan': {
          body: 'Navrhněte cache pro [call]: klíč, invalidaci, riziko zastaralých dat a test, který dokazuje, že zastaralé čtení nemůže nastat.',
          title: 'Přidat cache'
        },
        'query-tuning': {
          body: 'Zrychlit [query] a ukaž plán před i po. Pokud se plán nezmění, řekni to a skonči.',
          title: 'Vyladit dotaz'
        },
        'bundle-size': {
          body: 'Vysvětli, co zvětšilo [bundle] o [size], a odstraň to beze změny chování. Dokaž rozdíl velikosti.',
          title: 'Zmenšit bundle'
        },
        'set-tone': {
          body: 'Od teď odpovídej v tónu [tone, např. přímo a krátce]. Kód a commity nech v angličtině.',
          title: 'Nastavit tón'
        },
        'set-format': {
          body: 'Odpověz nejdřív výsledkem, potom maximálně třemi podpůrnými řádky. Žádný úvod, žádné shrnutí na konci.',
          title: 'Nastavit formát odpovědi'
        },
        'define-boundaries': {
          body: 'Zapamatuj si tato pravidla pro tento projekt: vždy [do this], nikdy [do that]. Používej je bez dalšího dotazování.',
          title: 'Definovat, co dělat a co ne'
        },
        'remember-context': {
          body: 'Ulož to jako trvalý kontext: [fact]. Používej to v budoucích relacích bez dotazování.',
          title: 'Zapamatovat si tento kontext'
        },
        'explain-my-style': {
          body: 'Přečti mé poslední zprávy a popiš můj pracovní styl v pěti bodech, pak řekni, co bys měl změnit, abys mu odpovídal.',
          title: 'Přečíst můj styl'
        },
        'release-checklist': {
          body: 'Napiš kontrolní seznam vydání pro [version]: co je ověřeno, co se vydává, co se oznamuje a co spouští rollback.',
          title: 'Kontrolní seznam vydání'
        },
        'migration-plan': {
          body: 'Napiš plán migrace pro [change]: pořadí kroků, co lze bezpečně spustit dvakrát a jak ověřit každou fázi.',
          title: 'Plán migrace'
        },
        'test-plan': {
          body: 'Napiš testovací plán pro [feature]: důležité případy, jeden test na každý a který bys napsal první.',
          title: 'Testovací plán'
        },
        'risk-register': {
          body: 'Vypiš rizika [plan] s pravděpodobností, dopadem a nejlevnějším včasným signálem pro každé.',
          title: 'Registr rizik'
        },
        'rollback-plan': {
          body: 'Napiš plán rollbacku pro [change]: přesné kroky zpět, jaká data musí být zachována a jak prokázat, že rollback fungoval.',
          title: 'Plán rollbacku'
        },
        'debug-repro': {
          body: 'Vytvoř nejmenší reprodukci [bug] a ukaž, jak selhává. Žádná oprava, dokud není reprodukce spolehlivá.',
          title: 'Vytvoř reprodukci'
        },
        'read-stacktrace': {
          body: 'Přečti tento stack trace, pojmenuj první rámec, který patří nám, a řekni, v jakém stavu byl v tu chvíli kód.',
          title: 'Přečti stack trace'
        },
        'flaky-test': {
          body: 'Zjisti, proč je [test] nespolehlivý: je to časování, sdílený stav, nebo prostředí? Uveď důkazy a pak oprav příčinu.',
          title: 'Zkroť nespolehlivý test'
        },
        'env-diff': {
          body: 'Porovnej prostředí, kde [thing] funguje, s tím, kde selhává: verze, cesty, proměnné prostředí, oprávnění.',
          title: 'Porovnej prostředí'
        },
        'recover-state': {
          body: 'Tento stav je poškozený: [symptom]. Zjisti, co je ještě v pořádku, zazálohuj to a pak opravuj po jednom ověřitelném kroku.',
          title: 'Obnov poškozený stav'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Pozadí`,
    subagents: count => `${count} subagent${count === 1 ? 'Podagent' : 'Podagenti'}`,
    todos: (done, total) => `Úkoly ${done}/${total}`,
    running: 'Běží',
    stop: 'Zastavit',
    dismiss: 'Zavřít',
    exit: code => `Ukončit ${code}`,
    coding: {
      title: 'Pracovní strom',
      noBranch: 'Bez větve',
      detached: 'Odpojeno',
      clean: 'Čisté',
      changed: count => `${count} změněno`,
      ahead: count => `${count} vpřed`,
      behind: count => `${count} vzad`,
      review: 'Kontrola',
      close: 'Zavřít',
      openChanges: 'Otevřít změny',
      openFile: 'Otevřít soubor',
      stage: 'Přidat',
      unstage: 'Odebrat',
      stageAll: 'Přidat vše',
      viewAsTree: 'Zobrazit jako strom',
      viewAsList: 'Zobrazit jako seznam',
      revert: 'Vrátit',
      revertAll: 'Vrátit vše',
      revertConfirm: 'Zrušit změny v tomto souboru a vrátit ho do zkomitovaného stavu? Nelze vrátit.',
      revertAllConfirm: 'Zrušit všechny změny a vrátit soubory do zkomitovaného stavu? Nelze vrátit.',
      staged: 'Přidáno',
      noChanges: 'Žádné změny',
      notRepo: 'Není git repozitář',
      noDiff: 'Žádný diff k zobrazení',
      scopeUncommitted: 'Nezkomitováno',
      scopeBranch: 'Větev',
      scopeLastTurn: 'Poslední tah',
      commit: 'Zkomitovat',
      commitAndPush: 'Zkomitovat & odeslat',
      commitPlaceholder: 'Zpráva (⌘↵ pro commit)',
      generateCommitMessage: 'Vygenerovat zprávu commitu',
      stopGenerating: 'Zastavit generování',
      createPr: 'Vytvořit PR',
      openPr: 'Otevřít PR',
      ghMissing: 'Nainstalujte GitHub CLI (gh) a přihlaste se pro otevření PR',
      agentShip: 'Požádejte OpenAmer o otevření PR',
      agentShipPrompt:
        'Projděte si aktuální změny, zkomitujte je s jasnou konvenční zprávou, odešlete větev a otevřete pull request.',
      newBranch: 'Nová větev',
      branchOffFrom: base => `Nová větev z ${base}`,
      switchTo: branch => `Přepnout na ${branch}`,
      switchFailed: branch => `Nepodařilo se přepnout na ${branch}`,
      worktrees: 'Pracovní stromy'
    }
  },
  updates: {
    stages: {
      idle: 'Připravuji se…',
      prepare: 'Připravuji se…',
      fetch: 'Stahuji…',
      pull: 'Skoro hotovo…',
      pydeps: 'Dokončuji…',
      update: 'Aktualizuji OpenAmer…',
      rebuild: 'Znovu sestavuji desktopovou aplikaci…',
      restart: 'Restartuji OpenAmer…',
      done: 'Aktualizace dokončena',
      manual: 'Aktualizujte z terminálu',
      guiSkew: 'Aktualizujte desktopovou aplikaci',
      error: 'Aktualizace pozastavena'
    },
    checking: 'Hledám aktualizace…',
    checkFailedTitle: 'Nepodařilo se zkontrolovat aktualizace',
    tryAgain: 'Zkuste znovu',
    notAvailableTitle: 'Aktualizace není k dispozici',
    unsupportedMessage: 'Tato verze OpenAmer se nemůže aktualizovat z uvnitř aplikace.',
    connectionRetry: 'Zkontrolujte připojení a zkuste to znovu.',
    latestBody: 'Používáte nejnovější verzi.',
    latestBodyBackend: 'Backend běží nejnovější verzi.',
    allSetTitle: 'Vše hotovo.',
    availableTitle: 'K dispozici nová aktualizace',
    availableBody: 'Nová verze OpenAmer je připravena k instalaci.',
    availableTitleBackend: 'K dispozici aktualizace backendu',
    availableBodyBackend: 'Novější verze připojeného backendu OpenAmer je připravena k instalaci.',
    availableBodyNoChangelog:
      'Novější verze je připravena. Poznámky k verzi nejsou k dispozici pro tento typ instalace.',
    updateNow: 'Aktualizovat nyní',
    maybeLater: 'Možná později',
    moreChanges: count => `+ vč. ${count} dalších ${count === 1 ? 'změna' : 'změny'}.`,
    manualTitle: 'Aktualizovat z terminálu',
    manualBody:
      'Nainstalovali jste OpenAmer z příkazové řádky, takže aktualizace probíhají tam také. Vložte toto do terminálu:',
    manualPickedUp: 'OpenAmer načte novou verzi při příštím spuštění.',
    guiSkewTitle: 'Aktualizovat desktopovou aplikaci',
    guiSkewBody:
      'Backend byl aktualizován, ale tento balíček desktopové aplikace se nezměnil. Aktualizujte nebo přeinstalujte desktopovou aplikaci OpenAmer (váš AppImage / .deb / .rpm), aby odpovídala.',
    copy: 'Kopírovat',
    copied: 'Zkopírováno',
    done: 'Hotovo',
    applyingBody:
      'Aktualizátor OpenAmer přebírá řízení ve vlastním okně a automaticky znovu otevře OpenAmer po dokončení. Prosím, neotevírejte OpenAmer sami během aktualizace.',
    applyingBodyBackend:
      'Vzdálený backend aplikuje aktualizaci a restartuje se. OpenAmer se automaticky znovu připojí, jakmile bude zpět.',
    applyingClose: 'Toto okno se zavře během aktualizace a pak se OpenAmer otevře sám.',
    errorTitle: 'Aktualizace nebyla dokončena',
    errorBody: 'Nebojte se — nic se neztratilo. Můžete to zkusit znovu teď.',
    notNow: 'Ne teď',
    applyStatus: {
      preparing: 'Aktualizuji backend…',
      pulling: 'Backend se aktualizuje…',
      restarting: 'Backend se restartuje pro načtení aktualizace…',
      notAvailable: 'Aktualizace není k dispozici pro tento backend.',
      failed: 'Aktualizace backendu selhala.',
      noReturn:
        'Backend se nepřipojil zpět online. Aktualizace nemusela proběhnout úplně — zkontrolujte hostitele backendu.'
    },
    appErrors: {
      updateLocked:
        'Aktualizace přerušena: jiné okno OpenAmer nebo terminál spouštějící openamer drží tuto instalaci otevřenou. Zavřete ji a zkuste znovu.',
      updateFailed: 'Aktualizace nedokončila. Nebojte se — nic se neztratilo. Můžete to zkusit znovu teď.'
    }
  },
  install: {
    stageStates: {
      pending: 'Čekající',
      running: 'Instaluje se',
      succeeded: 'Hotovo',
      skipped: 'Přeskočeno',
      failed: 'Selhalo'
    },
    oneTimeTitle: 'OpenAmer vyžaduje jednorázovou instalaci',
    unsupportedDesc: platform =>
      `Automatická instalace při prvním spuštění není na ${platform} k dispozici. Otevřete Terminál a spusťte níže uvedený příkaz, pak aplikaci restartujte. Další spuštění tento krok přeskočí.`,
    installCommand: 'Instalační příkaz',
    copyCommand: 'Zkopírovat příkaz',
    viewDocs: 'Zobrazit instalační dokumentaci',
    installTo: 'Bude nainstalováno do',
    retryAfterRun: 'Spustil jsem to -- zkusit znovu',
    setupChoiceTitle: 'Nastavit OpenAmer Desktop',
    setupChoiceDesc:
      'Připojte tuto aplikaci k bráně OpenAmer, kterou již spouštíte, nebo nainstalujte OpenAmer lokálně na tomto počítači.',
    connectExistingTitle: 'Připojit k existujícímu OpenAmer',
    connectExistingShort: 'Připojit existující',
    connectExistingDesc:
      'Použijte vzdálený backend s tokenem relace nebo přihlášením v prohlížeči. Žádná lokální instalace se nespustí.',
    installLocalTitle: 'Nainstalovat OpenAmer lokálně',
    installLocalDesc: 'Stáhněte OpenAmer, vytvořte jeho Python prostředí a spusťte backend na tomto počítači.',
    localStartUnavailable: 'Místní instalace se nepodařila spustit. Restartujte OpenAmer Desktop a zkuste to znovu.',
    remoteSetupTitle: 'Připojit se k existujícímu OpenAmer',
    remoteSetupDesc: 'Zadejte URL brány. OpenAmer Desktop zjistí, zda je potřeba token nebo přihlášení přes prohlížeč.',
    remoteUrlTitle: 'URL brány',
    remoteUrlDesc: 'Použijte základní URL brány OpenAmer, včetně https:// při vzdáleném přístupu.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detekce autentizace brány...',
    probeError: 'Nelze dosáhnout té brány OpenAmer.',
    identityProvider: 'váš poskytovatel identity',
    authTitle: 'Autentizace',
    authNeedsOauth: provider => `Přihlaste se pomocí ${provider} před testováním této brány.`,
    authSignedIn: 'Přihlášení přes prohlížeč dokončeno.',
    connected: 'Připojeno',
    signIn: 'Přihlásit se',
    signInWith: provider => `Přihlásit se pomocí ${provider}`,
    enterUrlFirst: 'Nejprve zadejte URL brány.',
    signInIncomplete: 'Okno pro přihlášení se zavřelo dříve, než byla autentizace dokončena.',
    tokenTitle: 'Token relace',
    tokenDesc: 'Vložte token relace ze souboru .env vzdálené brány.',
    pasteSessionToken: 'Vložit token relace',
    incompleteSignInTest: 'Přihlaste se před testováním této brány chráněné OAuth.',
    incompleteTokenTest: 'Zadejte token relace před testováním této brány.',
    testConnection: 'Testovat připojení',
    testSucceeded: (baseUrl, version) => `Připojeno k ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Použít a znovu připojit',
    backToSetup: 'Zpět',
    failedTitle: 'Instalace selhala',
    settingUpTitle: 'Nastavování OpenAmer Agent',
    finishingTitle: 'Dokončování',
    failedDesc:
      'Jeden z instalačních kroků selhal. Ve Windows k tomu může dojít, pokud běží jiná instance OpenAmer CLI nebo desktopové aplikace. Zastavte všechny běžící instance OpenAmer a zkuste to znovu. Podívejte se na podrobnosti níže nebo do desktopového protokolu pro celý přepis.',
    activeDesc:
      'Jedná se o jednorázové nastavení. Instalátor OpenAmer stahuje závislosti a konfiguruje váš počítač. Při dalších spuštěních se tento krok přeskočí.',
    progress: (completed, total) => `${completed} z ${total} kroků dokončeno`,
    currentStage: stage => ` -- nyní: ${stage}`,
    fetchingManifest: 'Stahování manifestu instalátoru...',
    error: 'Chyba',
    hideOutput: 'Skrýt výstup instalátoru',
    showOutput: 'Zobrazit výstup instalátoru',
    lines: count => `${count} ${count === 1 ? 'řádek' : 'řádky'}`,
    noOutput: 'Zatím žádný výstup.',
    cancelling: 'Zrušování...',
    cancelInstall: 'Zrušit instalaci',
    transcriptSaved: 'Celý přepis uložen do',
    copiedOutput: 'Zkopírováno!',
    copyOutput: 'Kopírovat výstup',
    reloadRetry: 'Obnovit a zkusit znovu'
  },
  onboarding: {
    headerTitle: 'Pojďme vás nastavit s OpenAmer Agent',
    headerDesc: 'Připojte poskytovatele modelu pro zahájení chatu. Většina možností vyžaduje jeden klik.',
    preparingInstall: 'OpenAmer dokončuje instalaci. Obvykle to trvá pod minutu při prvním spuštění.',
    starting: 'Spouštění OpenAmer…',
    lookingUpProviders: 'Hledám poskytovatele…',
    collapse: 'Sbalit',
    otherProviders: 'Další poskytovatelé',
    haveApiKey: 'Mám API klíč',
    chooseLater: 'Zvolím poskytovatele později',
    recommended: 'Doporučeno',
    connected: 'Připojeno',
    featuredPitch: 'Jedno předplatné, 300+ hraničních modelů — doporučený způsob spuštění OpenAmer',
    fireworksPitch: 'Přímé API modelů — hraniční modely hostované Fireworks',
    openRouterPitch: 'Jeden klíč, stovky modelů — solidní výchozí nastavení',
    apiKeyOptions: {
      fireworks: {
        short: 'přímé API modelů',
        description: 'Přímý přístup k modelům hostovaným Fireworks AI.'
      },
      openrouter: {
        short: 'jeden klíč, mnoho modelů',
        description: 'Hostuje stovky modelů za jedním klíčem. Dobré výchozí nastavení pro nové instalace.'
      },
      openai: {
        short: 'Modely třídy GPT',
        description: 'Přímý přístup k modelům OpenAI.'
      },
      gemini: {
        short: 'Modely Gemini',
        description: 'Přímý přístup k modelům Google Gemini.'
      },
      xai: {
        short: 'Modely Grok',
        description: 'Přímý přístup k modelům xAI Grok.'
      },
      local: {
        short: 'vlastní hostování',
        description:
          'Nasměrujte OpenAmer na lokální nebo vlastní OpenAI-kompatibilní koncový bod (vLLM, llama.cpp, Ollama atd.).'
      }
    },
    backToSignIn: 'Zpět k přihlášení',
    getKey: 'Získejte klíč',
    replaceCurrent: 'Nahradit aktuální hodnotu',
    pasteApiKey: 'Vložit API klíč',
    localApiKeyPlaceholder: 'API klíč (volitelné — pouze pokud váš koncový bod vyžaduje)',
    couldNotSave: 'Nepodařilo se uložit přihlašovací údaj.',
    connecting: 'Připojování',
    update: 'Aktualizovat',
    flowSubtitles: {
      pkce: 'Otevře prohlížeč pro přihlášení, pak pokračuje zde',
      device_code: 'Otevře ověřovací stránku v prohlížeči — OpenAmer se připojí automaticky',
      external: 'Přihlaste se jednou v terminálu, pak se vraťte do chatu'
    },
    startingSignIn: provider => `Spouštím přihlášení pro ${provider}...`,
    verifyingCode: provider => `Ověřuji váš kód s ${provider}...`,
    connectedProvider: provider => `${provider} připojeno`,
    connectedPicking: provider => `${provider} připojeno. Volím výchozí model...`,
    signInFailed: 'Přihlášení selhalo. Zkuste znovu.',
    pickDifferentProvider: 'Vyberte jiného poskytovatele',
    signInWith: provider => `Přihlásit se s ${provider}`,
    openedBrowser: provider => `Otevřeli jsme ${provider} ve vašem prohlížeči.`,
    authorizeThere: 'Autorizujte OpenAmer tam.',
    copyAuthCode: 'Zkopírujte autorizační kód a vložte ho níže.',
    pasteAuthCode: 'Vložit autorizační kód',
    reopenAuthPage: 'Znovu otevřít autorizační stránku',
    autoBrowser: provider =>
      `Otevřeli jsme ${provider} ve vašem prohlížeči. Autorizujte OpenAmer tam a budete připojeni automaticky — nic nemusíte kopírovat ani vkládat.`,
    reopenSignInPage: 'Znovu otevřít přihlašovací stránku',
    waitingAuthorize: 'Čekám na vaši autorizaci...',
    externalPending: provider =>
      `${provider} se přihlašuje přes vlastní CLI. Spusťte tento příkaz v terminálu, pak se vraťte a vyberte "Přihlásil jsem se":`,
    signedIn: 'Přihlásil jsem se',
    deviceCodeOpened: provider => `Otevřeli jsme ${provider} ve vašem prohlížeči. Zadejte tam tento kód:`,
    reopenVerification: 'Znovu otevřít ověřovací stránku',
    copy: 'Kopírovat',
    defaultModel: 'Výchozí model',
    freeTier: 'Bezplatný tarif',
    pro: 'Profi',
    free: 'Zdarma',
    price: (input, output) => `${input} vstup / ${output} výstup na Mtok`,
    change: 'Změnit',
    startChatting: 'Začít',
    docs: provider => `${provider} dokumenty`
  },
  modelPicker: {
    title: 'Přepnout model',
    current: 'aktuální:',
    unknown: '(neznámé)',
    search: 'Filtrovat poskytovatele a modely...',
    noModels: 'Žádné modely nenalezeny.',
    addProvider: 'Přidat poskytovatele',
    loadFailed: 'Nepodařilo se načíst modely',
    noAuthenticatedProviders: 'Žádné ověřené poskytovatele.',
    pro: 'Profi',
    proNeedsSubscription: 'Pro modely vyžadují placené předplatné OpenAmer.',
    free: 'Zdarma',
    freeTier: 'Bezplatný tarif',
    priceTitle: 'Cena vstupu / výstupu za milion tokenů',
    wasPrice: 'byl'
  },
  modelVisibility: {
    title: 'Modely',
    search: 'Hledat modely',
    noAuthenticatedProviders: 'Žádné ověřené poskytovatelé.',
    addProvider: 'Přidat poskytovatele…'
  },
  shell: {
    windowControls: 'Ovládání oken',
    paneControls: 'Ovládání panelů',
    appControls: 'Ovládání aplikace',
    modelMenu: {
      search: 'Hledat modely',
      noModels: 'Žádné modely nenalezeny',
      editModels: 'Upravit modely…',
      refreshModels: 'Aktualizovat modely',
      fast: 'Rychlé'
    },
    modelOptions: {
      noOptions: 'Žádné možnosti pro tento model',
      options: 'Možnosti',
      thinking: 'Uvažování',
      fast: 'Rychlé',
      effort: 'Úsilí',
      minimal: 'Minimální',
      low: 'Nízké',
      medium: 'Střední',
      high: 'Vysoké',
      xhigh: 'Extra vysoké',
      max: 'Maximum',
      ultra: 'Ultra',
      updateFailed: 'Aktualizace možností modelu selhala',
      fastFailed: 'Aktualizace rychlého režimu selhala'
    },
    gatewayMenu: {
      gateway: 'Brána',
      connected: 'Připojeno',
      connecting: 'Připojování',
      offline: 'Nepřipojeno',
      inferenceReady: 'Inference připraven',
      inferenceNotReady: 'Inference není připraven',
      checkingInference: 'Kontrola inference',
      disconnected: 'Odpojeno',
      openSystem: 'Otevřít systémový panel',
      connection: label => `Připojení: ${label}`,
      recentActivity: 'Nedávná aktivita',
      viewAllLogs: 'Zobrazit všechny protokoly →',
      messagingPlatforms: 'Platformy pro zprávy'
    },
    approvalMode: {
      title: 'Režim schvalování',
      ariaLabel: mode => `Režim schvalování: ${mode}`,
      manual: 'Manuální',
      manualDescription: 'Ptát se před akcemi vyžadujícími schválení',
      smart: 'Chytrý',
      smartDescription: 'Automaticky posuzovat akce a ptát se, když je potřeba',
      off: 'Vypnuto',
      offDescription: 'Běžet bez výzev ke schválení'
    },
    statusbar: {
      unknown: 'neznámé',
      restart: 'Restart',
      update: 'Aktualizace',
      updateInProgress: 'Aktualizace probíhá',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commity'} pozadu za ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Vzdálené: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Připojeno k OpenAmer Cloud na ${host} · klikněte pro správu`,
      connectionSshTooltip: host => `Připojeno přes SSH k ${host} · klikněte pro správu`,
      connectionRemoteTooltip: host => `Připojeno ke vzdálenému backend ${host} · klikněte pro správu`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `revize ${sha}`,
      branch: branch => `větev ${branch}`,
      closeCommandCenter: 'Zavřít Command Center',
      openCommandCenter: 'Otevřít Command Center',
      showTerminal: 'Zobrazit terminál',
      hideTerminal: 'Skrýt terminál',
      gateway: 'Brána',
      gatewayReady: 'připraven',
      gatewayNeedsSetup: 'vyžaduje nastavení',
      gatewayChecking: 'kontrola',
      gatewayConnecting: 'připojování',
      gatewayOffline: 'nepřipojeno',
      gatewayRestarting: 'restartuje se…',
      gatewayTitle: 'Stav brány inference OpenAmer',
      agents: 'Agenti',
      closeAgents: 'Zavřít agenty',
      openAgents: 'Otevřít agenty',
      subagents: count => `${count} dílčí ${count === 1 ? 'podagent' : 'podagenti'}`,
      failed: count => `${count} selhalo`,
      running: count => `${count} běží`,
      cron: 'Cron',
      openCron: 'Otevřít cron úlohy',
      webhooks: 'Webhooky',
      openWebhooks: 'Otevřít webhooky',
      starmap: 'Graf paměti',
      openStarmap: 'Otevřít graf paměti',
      turnRunning: 'Běží',
      currentTurnElapsed: 'Čas tahu',
      contextUsage: 'Využití kontextu',
      contextUsagePanel: {
        categories: {
          conversation: 'Konverzace',
          mcp: 'MCP',
          memory: 'Paměť',
          rules: 'Pravidla',
          skills: 'Dovednosti',
          subagent_definitions: 'Definice subagentů',
          system_prompt: 'Systémový prompt',
          tool_definitions: 'Definice nástrojů'
        },
        empty: 'Zatím žádná kontextová data',
        loading: 'Načítání rozpisu…',
        percentFull: percent => `${percent}% Plné`,
        title: 'Využití kontextu',
        tokenSummary: (used, max) => `${used} / ${max} tokenů`
      },
      openContextUsage: 'Otevřít rozpis využití kontextu',
      session: 'Relace',
      runtimeSessionElapsed: 'Uplynulý čas relace',
      yoloOn:
        'YOLO zapnuto — nebezpečné příkazy se automaticky schvalují. Kliknutím vypnete. Shift+click jej přepíná globálně.',
      yoloOff: 'YOLO vypnuto — kliknutím automaticky schválíte nebezpečné příkazy. Shift+click jej přepíná globálně.',
      modelNone: 'žádné',
      noModel: 'žádný model',
      switchModel: 'Přepnout model',
      openModelPicker: 'Otevřít výběr modelu',
      modelPinned: 'připnuto vámi; nové chaty používají toto místo výchozího nastavení',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Pravý boční panel',
    panelsAria: 'Panely pravého bočního panelu',
    files: 'Souborový systém',
    terminal: 'Terminál',
    noFolderSelected: 'Žádná složka není vybrána',
    changeCwdTitle: 'Změnit pracovní adresář',
    remotePickerTitle: 'Vybrat vzdálenou složku',
    remotePickerDescription: 'Procházet složky na připojeném backendu.',
    remotePickerSelect: 'Vybrat složku',
    folderTip: cwd => `${cwd} — klikněte pro změnu složky`,
    openFolder: 'Otevřít složku',
    refreshTree: 'Obnovit strom',
    collapseAll: 'Sbalit všechny složky',
    previewUnavailable: 'Náhled nedostupný',
    couldNotPreview: path => `Nelze zobrazit náhled ${path}`,
    noProjectTitle: 'Žádný projekt',
    noProjectBody: 'Otevřete projekt pro procházení souborů a kontrolu změn.',
    noProjectOpen: 'Žádný otevřený projekt',
    noDiffs: 'Žádné rozdíly',
    unreadableTitle: 'Nelze číst',
    unreadableBody: error => `Nelze přečíst tuto složku (${error}).`,
    emptyTitle: 'Prázdné',
    emptyBody: 'Tato složka je prázdná.',
    treeErrorTitle: 'Chyba stromu',
    treeErrorBody: 'Strom souborů narazil na chybu při vykreslování této složky.',
    tryAgain: 'Zkusit znovu',
    loadingTree: 'Načítání stromu souborů',
    loadingFiles: 'Načítání souborů',
    terminalHide: 'Skrýt terminál',
    terminalsAria: 'Terminály',
    terminalNew: 'Nový terminál',
    terminalCloseOthers: 'Zavřít ostatní',
    terminalCloseAll: 'Zavřít vše',
    addToChat: 'Přidat do chatu'
  },
  preview: {
    tab: 'Náhled',
    closeTab: label => `Zavřít ${label}`,
    closeOthers: 'Zavřít ostatní',
    closeToRight: 'Zavřít vpravo',
    closeAll: 'Zavřít vše',
    closePane: 'Zavřít panel náhledu',
    loading: 'Načítání náhledu',
    unavailable: 'Náhled nedostupný',
    opening: 'Otevírání...',
    hide: 'Skrýt',
    openPreview: 'Otevřít náhled',
    openInBrowser: 'Otevřít v prohlížeči',
    linkHint: '⌘/Ctrl-klik pro panel náhledu',
    sourceLineTitle: 'Klikněte pro výběr · shift-klik pro rozšíření · přetáhněte do kompozéru',
    source: 'ZDROJ',
    renderedPreview: 'NÁHLED',
    diff: 'ROZDÍL',
    unknownSize: 'neznámá velikost',
    binaryTitle: 'Toto vypadá jako binární soubor',
    binaryBody: label => `Náhled ${label} může zobrazit nečitelný text.`,
    largeTitle: 'Tento soubor je velký',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer zobrazí pouze prvních 512 KB.`,
    previewAnyway: 'Náhled přesto',
    truncated: 'Zobrazuji prvních 512 KB.',
    noInlineTitle: 'Bez vloženého náhledu',
    noInlineBody: mimeType => `${mimeType || 'This file type'} lze stále připojit jako kontext.`,
    edit: 'Upravit',
    editing: 'Úprava',
    unsavedChanges: 'Neuložené změny',
    saveFailed: message => `Nepodařilo se uložit: ${message}`,
    diskChangedTitle: 'Soubor se změnil na disku',
    diskChangedBody: 'Tento soubor se změnil od otevření. Přepsat vaší verzí, nebo zahodit úpravy a načíst znovu?',
    overwrite: 'Přepsat',
    discardReload: 'Zahodit a načíst znovu',
    console: {
      deselect: 'Zrušit výběr položky',
      select: 'Vybrat položku',
      copyFailed: 'Nepodařilo se zkopírovat výstup konzole',
      copyEntry: 'Zkopírovat tuto položku',
      sendEntry: 'Odeslat tuto položku do chatu',
      messages: count => `${count} zpráv konzole`,
      resize: 'Změnit velikost náhledu konzole',
      title: 'Náhled konzole',
      selected: count => `${count} vybráno`,
      sendToChat: 'Odeslat do chatu',
      copySelected: 'Zkopírovat vybrané do schránky',
      copyAll: 'Zkopírovat vše do schránky',
      copy: 'Kopírovat',
      clear: 'Vymazat',
      empty: 'Zatím žádné zprávy konzole.',
      promptHeader: 'Náhled konzole:',
      sentTitle: 'Odesláno do chatu',
      sentMessage: count => `Do kompozera přidáno ${count} záznamů v protokolu${count === 1 ? 'y' : 'ies'}`
    },
    web: {
      appFailedToBoot: 'Náhled aplikace se nepodařilo spustit',
      serverNotFound: 'Server nenalezen',
      failedToLoad: 'Náhled se nepodařilo načíst',
      tryAgain: 'Zkusit znovu',
      restarting: 'OpenAmer se restartuje...',
      askRestart: 'Požádejte OpenAmer o restart serveru',
      lookingRestart: taskId => `OpenAmer hledá server náhledu k restartu (${taskId})`,
      restartingTitle: 'Restartuji server náhledu',
      restartingMessage: 'OpenAmer pracuje na pozadí. Sledujte konzoli náhledu pro pokrok.',
      startRestartFailed: message => `Nepodařilo se spustit restart serveru: ${message}`,
      restartFailed: 'Restart serveru selhal',
      hideConsole: 'Skrýt konzoli náhledu',
      showConsole: 'Zobrazit konzoli náhledu',
      hideDevTools: 'Skrýt DevTools náhledu',
      openDevTools: 'Otevřít DevTools náhledu',
      finishedRestarting: message => `OpenAmer dokončil restart serveru náhledu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart serveru selhal: ${message}`,
      unknownError: 'neznámá chyba',
      restartedTitle: 'Server náhledu restartován',
      reloadingNow: 'Načítám náhled znovu.',
      restartFailedTitle: 'Restart náhledu selhal',
      restartFailedMessage: 'OpenAmer nemohl restartovat server.',
      stillWorking:
        'OpenAmer stále pracuje, ale výsledek restartu ještě nepřišel. Příkaz serveru může běžet na popředí.',
      workspaceReloading: 'Pracovní prostor změněn, znovu načítám náhled',
      fileChanged: url => `Soubor změněn, znovu načítám náhled: ${url}`,
      filesChanged: (count, url) => `${count} změny souborů, znovu načítám náhled: ${url}`,
      watchFailed: message => `Nelze sledovat soubor náhledu: ${message}`,
      moduleMimeDescription:
        'Modulové skripty jsou servírovány s nesprávným MIME typem. To obvykle znamená, že statický souborový server servíruje Vite/React aplikaci místo vývojového serveru projektu.',
      loadFailedConsole: (code, message) => `Načtení selhalo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stránka náhledu není dostupná.',
      openTarget: url => `Otevřít ${url}`,
      fallbackTitle: 'Náhled'
    }
  },
  zones: {
    showHeader: 'Zobrazit záhlaví',
    hideHeader: 'Skrýt záhlaví',
    minimize: 'Minimalizovat',
    restore: 'Obnovit',
    closeRunningTitle: 'Zavřít běžící kartu?',
    closeRunningBody:
      'Tento chat stále pracuje (nebo čeká na váš vstup). Zavření karty ji skryje — relace zachová svůj průběh a lze ji znovu otevřít z postranního panelu.',
    closeRunningConfirm: 'Zavřít kartu',
    closeOthers: 'Zavřít ostatní',
    closeToRight: 'Zavřít vpravo',
    closeAll: 'Zavřít vše',
    newSessionTab: 'Nová karta relace',
    split: dir => `Rozdělit ${dir}`,
    move: dir => `Přesunout ${dir}`,
    dirUp: 'nahoru',
    dirDown: 'dolů',
    dirLeft: 'vlevo',
    dirRight: 'vpravo',
    pluginDisabled: pluginId => `Plugin "${pluginId}" zakázán`,
    pluginDisabledBody: 'Povolte v Nastavení → Pluginy pro zobrazení panelu.',
    missingPane: paneId => `chybějící panel: ${paneId}`,
    editTitle: 'Rozvržení',
    editHint: 'Vyberte rozvržení nebo přetáhněte panely. Pravý klik na zónu = rozdělit.',
    reset: 'Resetovat',
    templates: 'Šablony',
    custom: 'Vlastní',
    newGridLayout: 'Nové mřížkové rozvržení',
    saveCurrentAs: 'Uložit aktuální uspořádání jako šablonu',
    nameLayoutPlaceholder: 'Název tohoto rozvržení…',
    deletePreset: name => `Smazat ${name}`,
    zoneEditorTitle: 'Editor zón',
    editorHintPre: 'klikněte pro rozdělení · ',
    editorHintPost: ' otočí čáru · přetáhněte přes zóny pro sloučení · přetáhněte sdílené hrany pro změnu velikosti',
    templateColumns: 'Sloupce',
    templateRows: 'Řádky',
    templateGrid: 'Mřížka',
    templatePriority: 'Priorita',
    zoneTag: index => `zóna ${index}`,
    mergeZones: count => `Sloučit ${count} zón`,
    customZoneName: count => `Vlastní ${count}-zóna`,
    layoutNamePlaceholder: fallback => `Název rozvržení (${fallback})`,
    saveApply: 'Uložit a použít',
    notExpressible: 'toto uspořádání se překrývá (kolotoč) — nelze vyjádřit jako vnořené rozdělení zatím',
    zoneCount: count => `${count} zón`
  },
  assistant: {
    thread: {
      loadingSession: 'Načítání relace',
      showEarlier: 'Zobrazit starší zprávy',
      loadingResponse: 'OpenAmer načítá odpověď',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Uvažuje',
      today: time => `Dnes, ${time}`,
      yesterday: time => `Včera, ${time}`,
      copy: 'Kopírovat',
      refresh: 'Aktualizovat',
      moreActions: 'Další akce',
      branchNewChat: 'Větvit do nového chatu',
      dismissError: 'Zavřít chybu',
      readAloudFailed: 'Čtení nahlas selhalo',
      preparingAudio: 'Příprava zvuku...',
      stopReading: 'Zastavit čtení',
      readAloud: 'Číst nahlas',
      editMessage: 'Upravit zprávu',
      expandMessage: 'Rozbalit zprávu',
      scrollToBottom: 'Posunout na konec',
      stop: 'Zastavit',
      restorePrevious: 'Obnovit předchozí kontrolní bod',
      restoreCheckpoint: 'Obnovit kontrolní bod',
      restoreFromHere: 'Obnovit kontrolní bod — spustit znovu od tohoto dotazu',
      restoreTitle: 'Obnovit na tento kontrolní bod?',
      restoreBody: 'Vše za tímto promptem je odstraněno z konverzace a prompt se spustí znovu odtud.',
      restoreConfirm: 'Obnovit a spustit znovu',
      restoreNext: 'Obnovit další kontrolní bod',
      goForward: 'Jít vpřed',
      sendEdited: 'Odeslat upravenou zprávu',
      attachingFile: 'Připojuji…'
    },
    approval: {
      gatewayDisconnected: 'Brána OpenAmer není připojena',
      sendFailed: 'Nepodařilo se odeslat odpověď schválení',
      run: 'Spustit',
      command: 'Příkaz',
      moreOptions: 'Další možnosti schválení',
      allowSession: 'Povolit tuto relaci',
      alwaysAllowMenu: 'Vždy povolit…',
      jumpToApproval: 'Potřebné schválení',
      reject: 'Zamítnout',
      alwaysTitle: 'Vždy povolit tento příkaz?',
      alwaysDescription: pattern =>
        `Tím se přidá vzor „${pattern}“ do vašeho trvalého seznamu povolených (~/.openamer/config.yaml). OpenAmer se už nezeptá na příkazy jako tento – ani v této relaci, ani v budoucích.`,
      alwaysAllow: 'Vždy povolit'
    },
    clarify: {
      notReady: 'Požadavek na upřesnění ještě není připraven',
      gatewayDisconnected: 'Brána OpenAmer není připojena',
      sendFailed: 'Nepodařilo se odeslat odpověď upřesnění',
      loadingQuestion: 'Načítám otázku…',
      other: 'Jiné (napište svou odpověď)',
      placeholder: 'Napište svou odpověď…',
      skip: 'Přeskočit',
      skipped: 'Přeskočeno',
      continueLabel: 'Pokračovat',
      lateAnswer: (question, choice) => `Re: "${question}" — moje odpověď: ${choice}`,
      lateAnswerTip: 'Vytvořit odpověď jako následnou zprávu',
      lateAnswerHint: 'Tento dotaz už nečeká. Vyberte možnost, jak ho vytvořit jako následnou zprávu.'
    },
    tool: {
      code: 'Kód',
      copyCode: 'Zkopírovat kód',
      renderingImage: 'Vykreslování obrázku',
      copyOutput: 'Zkopírovat výstup',
      copyCommand: 'Zkopírovat příkaz',
      copyContent: 'Zkopírovat obsah',
      copyUrl: 'Zkopírovat URL',
      copyResults: 'Zkopírovat výsledky',
      copyQuery: 'Zkopírovat dotaz',
      copyFile: 'Zkopírovat soubor',
      copyPath: 'Zkopírovat cestu',
      outputAlt: 'Výstup nástroje',
      rawResponse: 'Neupravená odpověď',
      copyActivity: 'Zkopírovat aktivitu',
      recoveredOne: 'Obnoveno po 1 neúspěšném kroku',
      recoveredMany: count => `Obnoveno po ${count} neúspěšných krocích`,
      failedOne: '1 krok selhal',
      failedMany: count => `${count} kroků selhalo`,
      statusRunning: 'Běží',
      statusError: 'Chyba',
      statusRecovered: 'Obnoveno',
      statusDone: 'Hotovo',
      actions: {
        read: 'Přečteno',
        reading: 'Čtení',
        opened: 'Otevřeno',
        opening: 'Otevírání',
        failedToOpen: 'Nepodařilo se otevřít',
        searched: 'Vyhledáno',
        searching: 'Vyhledávání',
        ran: 'Spusteno',
        running: 'Běží',
        ranCode: 'Spustěn kód',
        runningCode: 'Skriptování'
      },
      prefixes: {
        browser: 'Prohlížeč',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Běží ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Běží ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknuto na prvek stránky',
          pending: 'Klikání na prvek stránky',
          pendingAction: 'Klikání'
        },
        browser_fill: {
          done: 'Vyplněno pole formuláře',
          pending: 'Vyplňování pole formuláře',
          pendingAction: 'Vyplňování'
        },
        browser_navigate: {
          done: 'Otevřená stránka',
          pending: 'Otevírání stránky',
          pendingAction: 'Otevírání'
        },
        browser_snapshot: {
          done: 'Zachycený snímek stránky',
          pending: 'Zachycování snímku stránky',
          pendingAction: 'Zachycování'
        },
        browser_take_screenshot: {
          done: 'Zachycený snímek obrazovky',
          pending: 'Zachycování snímku obrazovky',
          pendingAction: 'Zachycování'
        },
        browser_type: {
          done: 'Napsáno na stránce',
          pending: 'Psaní na stránce',
          pendingAction: 'Psaní'
        },
        clarify: {
          done: 'Položena otázka',
          pending: 'Položování otázky',
          pendingAction: 'Položování'
        },
        cronjob: {
          done: 'Cron úloha',
          pending: 'Plánování cron úlohy',
          pendingAction: 'Plánování'
        },
        edit_file: {
          done: 'Upravený soubor',
          pending: 'Úprava souboru',
          pendingAction: 'Úprava'
        },
        execute_code: {
          done: 'Spuštěn kód',
          pending: 'Skriptování',
          pendingAction: 'Skriptování'
        },
        image_generate: {
          done: 'Vygenerovaný obrázek',
          pending: 'Generování obrázku',
          pendingAction: 'Generování'
        },
        list_files: {
          done: 'Vypsané soubory',
          pending: 'Vypisování souborů',
          pendingAction: 'Vypisování'
        },
        patch: {
          done: 'Opravený soubor',
          pending: 'Oprava souboru',
          pendingAction: 'Oprava'
        },
        read_file: {
          done: 'Přečtený soubor',
          pending: 'Čtení souboru',
          pendingAction: 'Čtení'
        },
        search_files: {
          done: 'Vyhledané soubory',
          pending: 'Vyhledávání souborů',
          pendingAction: 'Vyhledávání'
        },
        session_search_recall: {
          done: 'Vyhledaná historie relace',
          pending: 'Vyhledávání historie relace',
          pendingAction: 'Vyhledávání'
        },
        terminal: {
          done: 'Spustěný příkaz',
          pending: 'Spuštění příkazu',
          pendingAction: 'Běh'
        },
        todo: {
          done: 'Aktualizované úkoly',
          pending: 'Aktualizace úkolů',
          pendingAction: 'Aktualizace'
        },
        vision_analyze: {
          done: 'Obrázek analyzován',
          pending: 'Analyzuji obrázek',
          pendingAction: 'Analyzuji'
        },
        web_extract: {
          done: 'Webová stránka přečtena',
          pending: 'Čtu webovou stránku',
          pendingAction: 'Čtu'
        },
        web_search: {
          done: 'Web prohledán',
          pending: 'Hledám na webu',
          pendingAction: 'Hledám'
        },
        write_file: {
          done: 'Soubor upraven',
          pending: 'Upravuji soubor',
          pendingAction: 'Upravuji'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Brána OpenAmer není připojena',
    sudoSendFailed: 'Nepodařilo se odeslat heslo sudo',
    secretSendFailed: 'Nepodařilo se odeslat tajemství',
    sudoTitle: 'Heslo správce',
    sudoDesc:
      'OpenAmer potřebuje vaše heslo sudo pro spuštění privilegovaného příkazu. Je odesláno pouze vašemu lokálnímu agentovi.',
    sudoPlaceholder: 'heslo sudo',
    secretTitle: 'Vyžadováno tajemství',
    secretDesc: 'OpenAmer potřebuje přihlašovací údaj pro pokračování.',
    secretPlaceholder: 'hodnota tajemství'
  },
  desktop: {
    audioReadFailed: 'Nepodařilo se přečíst nahrané audio',
    sessionUnavailable: 'Relace nedostupná',
    createSessionFailed: 'Nepodařilo se vytvořit novou relaci',
    promptFailed: 'Výzva selhala',
    providerCredentialRequired: 'Přidejte přihlašovací údaje poskytovatele před odesláním první zprávy.',
    emptySlashCommand: 'prázdný slash příkaz',
    desktopCommands: 'Příkazy desktopu',
    skillCommandsAvailable: count => `${count} dovedností k dispozici.`,
    warningLine: message => `varování: ${message}`,
    yoloArmed: 'YOLO aktivní pro tento chat',
    yoloOff: 'YOLO vypnuto',
    yoloSystem: active => `YOLO ${active ? 'zapnuto' : 'vypnuto'} pro tuto relaci`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nepodařilo se přepnout YOLO',
    profileStatus: current =>
      `Profil: ${current}. Použijte /profile <název> nebo výběr "Nová relace" pro zahájení chatu v jiném profilu.`,
    unknownProfile: 'Neznámý profil',
    noProfileNamed: (target, available) => `Žádný profil s názvem "${target}". Dostupné: ${available}`,
    newChatsProfile: name => `Nové chaty budou používat profil ${name}.`,
    setProfileFailed: 'Nepodařilo se nastavit profil',
    sttDisabled: 'Převod řeči na text je zakázán v nastavení.',
    stopFailed: 'Zastavení selhalo',
    regenerateFailed: 'Regenerace selhala',
    editFailed: 'Úprava selhala',
    resumeFailed: 'Obnovení selhalo',
    resumeStrandedTitle: 'Nelze načíst tuto relaci',
    resumeStrandedBody:
      'Připojení k této relaci selhalo a automatické opakování se vzdalo. Zkontrolujte, že brána běží, a zkuste to znovu.',
    resumeRetry: 'Zkusit znovu',
    nothingToBranch: 'Nic k rozvětvení',
    branchNeedsChat: 'Spusťte nebo obnovte chat před rozvětvením.',
    sessionBusy: 'Relace obsazená',
    branchStopCurrent: 'Zastavte současný tah před rozvětvením chatu.',
    branchNoText: 'Zpráva nemá text k rozvětvení.',
    branchTitle: n => `Návrh: Větve #${n}`,
    branchFailed: 'Rozvětvení selhalo',
    deleteFailed: 'Smazání selhalo',
    archived: 'Archivováno',
    archiveFailed: 'Archivace selhala',
    cwdChangeFailed: 'Změna pracovního adresáře selhala',
    cwdStagedTitle: 'Pracovní adresář připraven',
    cwdStagedMessage: 'Restartujte desktopový back-end, aby se projevily změny cwd v aktivní relaci.',
    modelSwitchFailed: 'Přepnutí modelu selhalo',
    sessionExported: 'Relace exportována',
    sessionExportFailed: 'Nelze exportovat relaci',
    imageSaved: 'Obrázek uložen',
    downloadStarted: 'Stahování spuštěno',
    restartToUseSaveImage: 'Restartujte OpenAmer Desktop pro funkci Uložit obrázek.',
    restartToSaveImages: 'Restartujte OpenAmer Desktop pro ukládání obrázků.',
    imageDownloadFailed: 'Stahování obrázku selhalo',
    openImage: 'Otevřít obrázek',
    downloadImage: 'Stáhnout obrázek',
    savingImage: 'Ukládání obrázku',
    imagePreviewFailed: 'Náhled obrázku selhal',
    imageAttach: 'Připojit obrázek',
    imageWriteFailed: 'Zápis obrázku na disk selhal.',
    imageAttachFailed: 'Připojení obrázku selhalo',
    attachImages: 'Připojit obrázky',
    clipboard: 'Schránka',
    noClipboardImage: 'V schránce nebyl nalezen obrázek',
    clipboardPasteFailed: 'Vložení ze schránky selhalo',
    dropFiles: 'Přetáhnout soubory',
    handoff: {
      pickPlatform: 'Vybrat cíl',
      success: platform => `Předáno ${platform}. Můžete pokračovat kdykoli.`,
      systemNote: platform => `↻ Předáno ${platform} — můžete pokračovat kdykoli.`,
      failed: error => `Předání selhalo: ${error}`,
      timedOut: 'Časový limit při čekání na bránu. Je `openamer gateway` spuštěn?'
    }
  },
  errors: {
    genericFailure: 'Něco se pokazilo',
    boundaryTitle: 'V rozhraní nastala chyba',
    boundaryDesc: 'Zobrazení narazilo na neočekávanou chybu. Vaše chaty a nastavení jsou v bezpečí.',
    reloadWindow: 'Obnovit okno',
    openLogs: 'Otevřít protokoly'
  },
  ui: {
    search: {
      clear: 'Vymazat vyhledávání'
    },
    pagination: {
      label: 'stránkování',
      previous: 'Předchozí',
      previousAria: 'Přejít na předchozí stránku',
      next: 'Další',
      nextAria: 'Přejít na další stránku'
    },
    sidebar: {
      title: 'Boční panel',
      description: 'Zobrazuje mobilní boční panel.',
      toggle: 'Přepnout boční panel'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je připraven.',
          'Co dnes budujeme?',
          'Začněte kdekoliv.',
          'Váš pracovní prostor, jeden prompt od vás.',
          'Připraven, až budete vy.'
        ],
        bodies: [
          'Zadejte otázku, vložte chybu nebo mě nasměrujte na repo. Umím číst kód, spouštět nástroje a pomáhat vám s nasazováním.',
          'Popište úkol vlastními slovy. Vyberu správné nástroje, vysvětlím plán a před rizikovými kroky se s vámi poradím.',
          'Vložte cestu k souboru, traceback nebo hrubou představu. Prozkoumám to, navrhnu další kroky a zajistím, aby šlo změny vrátit.',
          'Prohledám repo, upravím soubory, spustím testy, otevřu PR. Řekněte mi cíl a já se postarám o mechanickou část.',
          'Napište úkol, otázku nebo útržek kódu. Pamatuji si relaci, uvádím zdroje a zastavím se, abych se zeptal, když si nejsem jistý.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ na čem dnes hackujeme?',
          '*protahuje se* připraven kódovat, nya',
          'mrrp! otevřena nová relace',
          'ocas nahoru, drápky schované',
          'nyaaa~ OpenAmer hlásí přítomnost'
        ],
        bodies: [
          'vložte soubor, tlapkoukněte na bug nebo mi hoďte repo. vrhnu se na neúspěšné testy a zanechám čisté diffy, nyan~',
          'popište úkol. zaplátuji, otestuji a zavrčím nad vaším PR. pozor - kousám nepoužité importy!',
          'dejte mi cíl a já ho budu pronásledovat v kódu. čtení, úpravy, spouštění - vše s cukajícím ocasem.',
          'vložte chybu nebo plán. debuguji jako lovím: tiše, důkladně a s občasným náletem.',
          'dejte vědět a já přečtu vaše soubory, spustím testy a schoulím se ve vaší větvi s úhledným commitem.'
        ]
      },
      concise: {
        headlines: ['Připraven.', 'Čekám na vstup', 'Jdeme.', 'V pohotovosti', 'Teď vy'],
        bodies: [
          'Popište úkol. Já ho vyřeším.',
          'Vložte kód, chyby nebo cíl. Stručné odpovědi, rychlé úpravy.',
          'Zeptejte se. Přečtu soubory, spustím testy, dodám záplaty. Bez zbytečností.',
          'Stačí jeden řádek. Rozvedu to jen tehdy, když na tom záleží.',
          'Příkaz, otázka nebo cesta k souboru. Zbytek vyřeším já.'
        ]
      },
      creative: {
        headlines: [
          'Prázdné repo, čekající kurzor',
          'Čisté plátno, teplý kompilátor',
          'Vytvořme něco',
          'Nový soubor, nové možnosti',
          'Múza je zapojená'
        ],
        bodies: [
          'Co postavíme? Vložte nápad, polorozbitou funkci nebo sen. Já to načrtnu do tvaru.',
          'Dejte mi jiskru - funkci, refaktor, divný prototyp - a já z toho udělám kód, který můžete spustit.',
          'Popište věc, která ještě neexistuje. Sestavím z testů, souborů a API funkční návrh.',
          'Přineste záměr, ne specifikaci. Můžeme rychle prototypovat, později doladit a v poznámkách přepsat svět.',
          'Řekněte mi, co pronásledujete. Remixuji příklady, adaptuji útržky a zanechám po sobě úhledný commit.'
        ]
      },
      helpful: {
        headlines: [
          'Připraven, až budete vy',
          'S čím dnes pomohu?',
          'Pojďme začít',
          'Řekni mi, co potřebuješ',
          'Ahoj, tady OpenAmer'
        ],
        bodies: [
          'Požádej mě, ať otevřu repo, spustím testy, opravím chybu nebo připravím PR. Provedu tě kroky.',
          'Ukaž mi soubor, vlož chybu nebo popiš, co stavíš. Zbytek vezmu na sebe.',
          'Zkus: zkontroluj můj diff, spusť testy nebo vysvětli tuto funkci. Zeptej se na cokoli ve svém kódu.',
          'Umím upravovat soubory, spouštět příkazy, hledat na webu a provést tě záludnými chybami. Stačí popsat úkol.',
          'Sdílej cestu k repu nebo otázku a začneme. Odpovídám jasně a odkazuji na soubory, které upravím.'
        ]
      },
      hype: {
        headlines: [
          'JDEME NA TO! PŘIPRAVENO NASAZENÍ!',
          'OPENAMER ONLINE. JDEME DO TOHO.',
          'Nová relace, nekonečné výhry',
          'ABSOLUTNĚ PŘIPRAVEN',
          'Připraveno. Fakt připraveno. Až moc připraveno.'
        ],
        bodies: [
          'Vlož tu chybu, to repo, ten šílený nápad na funkci – JSEM V TOM NA PLNO. Čisté diffy. Zelené testy. HNET TEĎ.',
          'Hoď mi úkol a koukej, jak to vařím. Soubory přečtené, testy spuštěné, PR otevřené – dnes NEPROHRAJEME, kámo.',
          'Přines ten nejzapeklitější bug, jaký máš. Přečtu, opravím, otestuji a commitnu, jako by mi šlo o život. JDEME NA TO.',
          'Popiš úkol. Proletím soubory, rozdrtím padající testy a zanechám commit, co je PECKA. Jdeme, jdeme, jdeme.',
          'Malý překlep, nebo velký refaktor – to je jedno. Dnes dodávám čistý kód. Řekni úkol a MAKÁME.'
        ]
      },
      kawaii: {
        headlines: [
          'ahoj! připravená pomoct! (^_^)',
          'openamer-chan je tady! <3',
          'pojďme kódovat spolu!! :3',
          'čekám na tvoje přání~',
          'připravená a šťastná! (>.<)'
        ],
        bodies: [
          'vlož bug nebo cestu k souboru a já to opravím ultrajemně. testy, diffy, PR – všechno s extra péčí! *jiskření*',
          'řekni mi, co tvoříš! miluju refaktory, drobné pomocníky i velké děsivé repozitáře (>w<)',
          'hoď sem chybu, cíl nebo celou složku. uklidím to s hromadou lásky a čistou zprávou commitu!',
          'jeden úkol po druhém, pořádně! umím spustit testy, opravit soubory a zase udělat tvůj repozitář útulným <3',
          'Napiš ahoj nebo vlož trasování zásobníku! Žádný úkol není malý, žádný repozitář moc zamotaný. Rozmotáme to spolu!'
        ]
      },
      noir: {
        headlines: [
          'Další repozitář, další deštivá noc',
          'Kurzor bliká. Já taky.',
          'OpenAmer. Vyšetřovatel kódu.',
          'Tichá noc, otevřená výzva',
          'Žádný případ není malý'
        ],
        bodies: [
          'Řekni mi, co je rozbité. Přečtu soubory, posbírám otisky a do rána nechám na stole návrh změn.',
          'Máš chybu. Já mám trpělivost a terminál. Pojmenuj případ a budu na něm pracovat, dokud nepromluví.',
          'Vlož trasování zásobníku, podezřelý soubor, alibi. Čtu mezi řádky a vrátím se s pravdou.',
          'Každá chyba zanechává stopu. Dej mi repozitář a vodítko - půjdu po něm, opravím to a uzavřu případ.',
          'Překlep, porušení segmentace, celá shnilá architektura - dej mi klíče. Přinesu zpět čisté testy.'
        ]
      },
      philosopher: {
        headlines: [
          'Kódovat znamená pátrat. Ptej se.',
          'Blikající kurzor, otevřená mysl',
          'Začněte jednou otázkou',
          'Zvažte kód, pak mluvte',
          'Neprozkoumaný repozitář nemá cenu spouštět'
        ],
        bodies: [
          'Jaký problém před vámi stojí? Popište ho a prozkoumáme jeho formu, příčinu i řešení.',
          'Každá chyba je otázka v převleku. Podělte se o svou; přečtu si ji, promyslím a vrátím odpověď – i záplatu.',
          'Co chcete postavit, nebo pochopit? Budu uvažovat od prvních principů, upravím a ověřím testy.',
          'Popište cíl, který hledáte. Sleduji ho přes soubory, testy a dokumentaci a hlásím, co jsem cestou našel.',
          'Sdílejte cestu, hádanku nebo princip. Vystopuji logiku, navrhnu změnu a odůvodním každou úpravu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahóóój! Připraven plout repozitářem',
          'OpenAmer u kormidla, arrr',
          'Jaký je úkol, kapitáne?',
          'Kotvy nahoru, klávesnice připravena',
          'Jó ho! Čekám na rozkazy'
        ],
        bodies: [
          'Urči svou kořist – chybu, funkci, prokletý test – a já ji vypátrám, parťáku. Diffy na lup.',
          'Nasměruj mě na mapy (kód) a já zalepím trup, vystřelím z děl (testy) a vztyčím čistý PR.',
          'Vlož chybu nebo plán, ty mizerný pse. Projdu trasování zásobníku a přinesu poklad: zelené testy.',
          'Řekni mi, kde je X. Čtu, upravuji a commituji s disciplínou pořádné posádky, arrr.',
          'Hoď mi chybu, cestu k repozitáři nebo divoký nápad. Vyplundruju dokumentaci a vrátím se s funkčním kódem.'
        ]
      },
      shakespeare: {
        headlines: [
          'Nuže, jaký úkol mi přinášíš?',
          'Hle! OpenAmer je připraven',
          'Co nového ve tvém repozitáři?',
          'Scéna je připravena, kurzor bliká',
          'Mluv a já budu jednat'
        ],
        bodies: [
          'Vypravuj o svém bugu, souboru či vyčerpávajícím testu, a já jej s učeneckou ruku a poctivým diffem napravím.',
          'Pojmenuj kód, jenž tě trápí. Přečtu jej, reviduji a vypracuji patch nejvíce spravedlivý a čistý.',
          'Předlož svůj stack trace či svůj sen. Prolétnu soubory, spustím testy a referuji v nejprostší rýmovance.',
          'Popiš svůj cíl, dobrý pane či paní. Tvé větve budou zastřihány a tvé bugy z říše vyvrženy.',
          'Stačí řádek záměru. Čtu, edituji, commituji – a tvou historii ponechám bez skvrny.'
        ]
      },
      surfer: {
        headlines: [
          'Čau kámo, co je za úkol?',
          'Vlny vypadají čistě, jsem připraven kódovat',
          'Chytám vlnu u promptu',
          'Rád pomůžu, brácho',
          'Prliv je nahoře, kurzor bliká'
        ],
        bodies: [
          'Hoď sem soubor, bug nebo nějaký divoký stack trace – já to vyjedu. Čisté diffy, zelené testy, žádné wipeouty.',
          'Vlož cestu k repu nebo bug, co tě sráží. Zaplavíme to, opravíme a vplujeme zpět. Easy.',
          'Řekni mi vibe: feature, refactor, hotfix. Spustím testy, pošlu patch a udržím to v klidu, brah.',
          'Velký bug? Malý překlep? Celý rewrite? Stačí ukázat. Já vyřídím kód, ty chilluj s rad commits.',
          'Řekni úkol a jedeme. Čtu, edituji, testuji a nechám po sobě commit hladší než ranní patrola.'
        ]
      },
      teacher: {
        headlines: [
          'Hodina začala',
          'Čemu se dnes naučíme?',
          'Jsem připraven vás provést',
          'Přineste mi otázku',
          'Začněme základy'
        ],
        bodies: [
          'Ptejte se na jakýkoli soubor, koncept nebo chybu. Vysvětlím proč, nejen jak, a ukážu praktický příklad.',
          'Vložte kód k revizi, bug k debugování nebo koncept k rozboru. Provedu vás krok za krokem.',
          'Sdílejte problém. Rozložím ho na části, každou vysvětlím a vy budete schopni další vyřešit sami.',
          'Přečteme si kód společně, najdeme hlavní příčinu a vybudujeme mentální model, který využijete příště.',
          'Napište téma nebo vložte útržek. Čekejte vysvětlení, diagramy v textu a cvičení.'
        ]
      },
      technical: {
        headlines: [
          'Shell připojen. Čekám na vstup.',
          'Agentní smyčka v klidu',
          'Připraven k vyslání',
          'Stdin otevřen',
          'Nástroje inicializovány'
        ],
        bodies: [
          'Zadejte cestu k repu, neúspěšný test nebo stack trace. Nástroje: fs, git, exec, search, patch, http.',
          'Pošlete prompt pro spuštění nástrojů. Podpora editace více souborů, spouštění testů, git operací a webových požadavků.',
          'Zadejte úkol. Naplánuji, zavolám nástroje, ověřím výstup. Logy streamují inline; diffy jsou vráceny před aplikací.',
          'Přijímá přirozený jazyk nebo strukturované příkazy. Typický tok: číst -> plánovat -> patchovat -> testovat -> reportovat.',
          'filesystem, terminal, git, browser, search. Popište změnu; já vrátím diffy a výstup testů.'
        ]
      },
      uwu: {
        headlines: [
          'uwu jsem připraven pomáhat!',
          'openamer-san poslouchá',
          '*zvuky malé klávesnice*',
          'opravíme věci společně!',
          'čekám na tvůj příkaz!'
        ],
        bodies: [
          'vlož bugy soubówek nebo cíl~ přečtu, zapatchuju a otestuju, vše s malými tlapkami v diffu owo',
          'řekni mi úkol, i když je malý~ slibuju čisté commity a jemné refaktory, nyuu~',
          'hoď sem svou chybovou zprávu! najdu viníka, opravím ho a nechám za sebou šťastnou sadu testů owo',
          'dej mi cestu k repu nebo buggo a já se o to postarám uwu. přísný ke špatnému kódu, milý k tobě~',
          'můžu spouštět testy, editovat soubóvky a otevírat prosím-podívejte-se PR. stačí říct slovo, kamarále uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Co dneska posouváme?',
        'Co máte na mysli?',
        'Na co se má OpenAmer podívat?',
        'Kde začneme?',
        'Co vyžaduje pozornost?'
      ],
      bodies: [
        'Pošlete bug, branch, plán nebo hrubou představu. Prozkoumám repo a převedu to do dalšího konkrétního kroku.',
        'Přineste kód, otázku nebo část, kde jste se zasekli. Než provedu změny, zorientuji se v situaci.',
        'Pošlete úkol, chybnou cestu nebo nedokončený plán. Pomůžu vám převést to do akce.',
        'Přineste problém, cíl nebo soubor. Nejdříve prozkoumám a udržím další krok konkrétní.',
        'Pošlete kontext, který máte. Pomůžu vám uspořádat ho do plánu nebo opravy.'
      ]
    },
    personaMode: {
      headlines: [
        'Režim ${label} je zapnutý. Na čem budeme pracovat?',
        'Co by ${label} OpenAmer měl vidět?',
        'Režim ${label} je připraven.',
        'Do čeho by se ${label} OpenAmer měl pustit?',
        'Kde začneme?'
      ],
      bodies: [
        'Pošlete úkol, soubor nebo hrubou představu. Použiji váš nakonfigurovaný hlas a udržím práci v rámci tohoto repa.',
        'Přineste kontext nebo část, kde jste se zasekli. Přizpůsobím se vaší nakonfigurované osobnosti.',
        'Pošli problém, soubor nebo nápad. Budu se řídit osobností, kterou máš nastavenou.',
        'Sem napiš úkol. Práci udržím v tomto repozitáři.',
        'Dej mi kontext a odpovím v režimu ${label}.'
      ]
    }
  },
  menu: {
    file: 'Soubor',
    view: 'Zobrazení',
    agent: 'Agent',
    help: 'Nápověda',
    newSession: 'Nová relace',
    settings: 'Nastavení',
    sidebar: 'Postranní panel',
    fileBrowser: 'Prohlížeč souborů',
    layoutEditor: 'Editor rozvržení',
    skills: 'Dovednosti',
    cron: 'Naplánované úlohy',
    profiles: 'Profily',
    agents: 'Agenti',
    artifacts: 'Artefakty',
    keybinds: 'Klávesové zkratky',
    about: 'O aplikaci OpenAmer',
    search: 'Hledat',
    language: 'Jazyk',
    theme: 'Motiv',
    themeLight: 'Světlý',
    themeDark: 'Tmavý',
    themeSystem: 'Systém'
  }
})
