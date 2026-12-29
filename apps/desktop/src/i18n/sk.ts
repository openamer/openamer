import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/sk'

// sk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sk = defineLocale({
  common: {
    apply: 'Použiť',
    back: 'Späť',
    save: 'Uložiť',
    saving: 'Ukladanie…',
    cancel: 'Zrušiť',
    change: 'Zmeniť',
    choose: 'Vybrať',
    clear: 'Vymazať',
    close: 'Zavrieť',
    collapse: 'Zbaliť',
    confirm: 'Potvrdiť',
    connect: 'Pripojiť',
    connecting: 'Pripájanie',
    continue: 'Pokračovať',
    copied: 'Skopírované',
    copy: 'Kopírovať',
    copyFailed: 'Kopírovanie zlyhalo',
    delete: 'Odstrániť',
    docs: 'Dokumentácia',
    done: 'Hotovo',
    error: 'Chyba',
    expand: 'Rozbaliť',
    failed: 'Zlyhalo',
    formatJson: 'Formátovať JSON',
    free: 'Zadarmo',
    loading: 'Načítavanie…',
    notSet: 'Nenastavené',
    refresh: 'Obnoviť',
    remove: 'Odobrať',
    replace: 'Nahradiť',
    retry: 'Skúsiť znova',
    run: 'Spustiť',
    send: 'Odoslať',
    set: 'Nastaviť',
    skip: 'Preskočiť',
    update: 'Aktualizovať',
    tryHint: term => `Skúste „${term}“`,
    on: 'Zapnuté',
    off: 'Vypnuté'
  },
  fileMenu: {
    revealFinder: 'Zobraziť vo Finderi',
    revealExplorer: 'Zobraziť v Prieskumníkovi',
    revealFileManager: 'Otvoriť nadradený priečinok',
    revealInSidebar: 'Zobraziť v strome súborov',
    copyPath: 'Kopírovať cestu',
    copyRelativePath: 'Kopírovať relatívnu cestu',
    rename: 'Premenovať…',
    delete: 'Odstrániť',
    renameTitle: 'Premenovanie',
    renameLabel: 'Nový názov',
    deleteTitle: name => `Odstrániť ${name}?`,
    deleteBody: 'Bude presunuté do Koša — môžete to obnoviť odtiaľ.',
    pathCopied: 'Cesta skopírovaná'
  },
  boot: {
    ready: 'OpenAmer Desktop je pripravený',
    desktopBootFailedWithMessage: message => `Spustenie pracovnej plochy zlyhalo: ${message}`,
    steps: {
      connectingGateway: 'Pripájanie k bráne pracovnej plochy',
      loadingSettings: 'Načítavanie nastavení OpenAmer',
      loadingSessions: 'Načítanie nedávnych relácií',
      startingDesktopConnection: 'Spúšťanie pripojenia pracovnej plochy',
      startingOpenAmerDesktop: 'Spúšťanie OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proces OpenAmer na pozadí skončil.',
      backgroundExitedDuringStartup: 'Proces OpenAmer na pozadí skončil počas spúšťania.',
      backendStopped: 'Backend bol zastavený',
      desktopBootFailed: 'Spustenie pracovnej plochy zlyhalo',
      gatewayConnectionLost: 'Spojenie s bránou bolo prerušené',
      gatewaySignInRequired: 'Vyžaduje sa prihlásenie do brány',
      ipcBridgeUnavailable: 'IPC-most pracovnej plochy nie je dostupný.'
    },
    failure: {
      title: 'OpenAmer sa nepodarilo spustiť',
      description:
        'Brána na pozadí sa nespustila. Skúste jeden z krokov obnovy nižšie. Nič tu nevymaže vaše konverzácie ani nastavenia.',
      remoteTitle: 'Vyžaduje sa prihlásenie do vzdialenej brány',
      remoteDescription:
        'Vaša relácia vzdialenej brány vypršala. Prihláste sa znova, aby ste sa znovu pripojili. Nič tu nevymaže vaše konverzácie ani nastavenia.',
      retry: 'Skúsiť znova',
      repairInstall: 'Opraviť inštaláciu',
      useLocalGateway: 'Použiť miestnu bránu',
      gatewaySettings: 'Nastavenia brány',
      back: 'Späť',
      openLogs: 'Otvoriť protokoly',
      repairHint: 'Oprava znova spustí inštalátor a na novom počítači môže trvať niekoľko minút.',
      remoteSignInHint: signInLabel =>
        `Odhlási uloženú reláciu vzdialeného prehliadača a potom otvorí ${signInLabel}. Pomocou „Použiť miestnu bránu“ sa vrátite k zabudovanému backendu.`,
      signOutAndSignIn: 'Odhlásiť a prihlásiť',
      remoteFailureHint: 'Skontrolujte URL a prihlásenie v nastaveniach brány, alebo prejdite na miestnu bránu.',
      hideRecentLogs: 'Skryť nedávne protokoly',
      showRecentLogs: 'Zobraziť nedávne protokoly',
      signedInTitle: 'Prihlásené',
      signedInMessage: 'Obnovuje sa spojenie so vzdialenou bránou…',
      signInIncompleteTitle: 'Prihlásenie neúplné',
      signInIncompleteMessage: 'Okno prihlásenia sa zavrelo skôr, než sa dokončilo overenie.',
      signInFailed: 'Prihlásenie zlyhalo',
      signInToRemoteGateway: 'Prihlásiť sa do vzdialenej brány',
      signInWithProvider: provider => `Prihlásiť sa cez ${provider}`,
      identityProvider: 'váš poskytovateľ identity'
    }
  },
  notifications: {
    region: 'Oznámenia',
    hide: 'Skryť',
    show: 'Zobraziť',
    more: count => `${count} ďalších ${count === 1 ? 'oznámenie' : 'oznámenia'}`,
    clearAll: 'Vymazať všetko',
    dismiss: 'Zavrieť oznámenie',
    details: 'Podrobnosti',
    copyDetail: 'Kopírovať podrobnosti',
    copyDetailFailed: 'Nepodarilo sa skopírovať podrobnosti oznámenia',
    backendOutOfDateTitle: 'Backend je zastaraný',
    backendOutOfDateMessage:
      'Váš OpenAmer backend je starší ako táto desktopová verzia a nemusí fungovať správne. Aktualizujte ho, aby boli zladené.',
    installMethodUnsupportedTitle: 'Nepodporovaný spôsob inštalácie',
    updateOpenAmer: 'Aktualizovať OpenAmer',
    updateReadyTitle: 'Aktualizácia je pripravená',
    updateReadyMessage: count => `${count} nová ${count === 1 ? 'zmena' : 'zmeny'} k dispozícii.`,
    seeWhatsNew: 'Pozrite si novinky',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vyžaduje ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs odmietol kľúč API (401).',
      gatewayAuthFailed: 'Overenie brány zlyhalo — skontrolujte svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Backend pracovnej plochy odmietol túto požiadavku (405 Method Not Allowed). Skúste reštartovať OpenAmer Desktop.',
      microphonePermission: 'Povolenie mikrofónu bolo zamietnuté.',
      openaiRejectedApiKey: 'OpenAI odmietol kľúč API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI odmietol kľúč API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS vyžaduje VOICE_TOOLS_OPENAI_KEY alebo OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Nakonfigurujte prevod reči na text, aby ste mohli použiť hlasový režim.',
      couldNotStartSession: 'Hlasovú reláciu nebolo možné spustiť',
      microphoneAccessDenied: 'Prístup k mikrofónu bol zamietnutý.',
      microphoneConstraintsUnsupported: 'Obmedzenia mikrofónu nie sú na tomto zariadení podporované.',
      microphoneFailed: 'Zlyhanie mikrofónu',
      microphoneInUse: 'Mikrofón už používa iná aplikácia.',
      microphonePermissionDenied: 'Povolenie mikrofónu bolo zamietnuté.',
      microphoneStartFailed: 'Nahrávanie mikrofónu nebolo možné spustiť.',
      microphoneUnsupported: 'Toto prostredie nepodporuje nahrávanie z mikrofónu.',
      noMicrophone: 'Nenašiel sa žiadny mikrofón.',
      noSpeechDetected: 'Nezistená žiadna reč',
      playbackFailed: 'Prehrávanie hlasu zlyhalo',
      recordingFailed: 'Nahrávanie hlasu zlyhalo',
      transcriptionFailed: 'Prepis hlasu zlyhal',
      transcriptionUnavailable: 'Prepis hlasu zatiaľ nie je dostupný.',
      tryRecordingAgain: 'Skúste nahrávať znova.',
      unavailable: 'Hlas nie je dostupný'
    },
    native: {
      approvalTitle: 'Vyžaduje sa schválenie',
      approveAction: 'Schváliť',
      rejectAction: 'Odmietnuť',
      inputTitle: 'Vyžaduje sa vstup',
      inputBody: 'OpenAmer čaká na vašu odpoveď.',
      turnDoneTitle: 'OpenAmer dokončil',
      turnDoneBody: 'Odpoveď je pripravená.',
      turnErrorTitle: 'Kolo zlyhalo',
      backgroundDoneTitle: 'Úloha na pozadí dokončená',
      backgroundFailedTitle: 'Úloha na pozadí zlyhala',
      creditsTitle: 'Kredity'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktívne softvérové vykresľovanie — zistený vzdialený displej (${reason}). Akcelerácia GPU je vypnutá, aby sa zabránilo blikaniu.`
  },
  billingBlock: {
    titleOpenamer: 'Kredity OpenAmer vyčerpané',
    titleProvider: provider => `Kredity vyčerpané — ${provider}`,
    fallbackMessage: 'Váš účet už nemá kredity. Pridajte kredity, aby ste mohli pokračovať.',
    openBilling: 'Otvoriť fakturáciu',
    addCredits: 'Pridať kredity',
    dismiss: 'Zavrieť'
  },
  titlebar: {
    hideSidebar: 'Skryť bočný panel',
    showSidebar: 'Zobraziť bočný panel',
    search: 'Hľadať',
    searchTitle: 'Hľadať relácie, zobrazenia a akcie',
    swapSidebarSides: 'Prehodiť stranu bočného panelu',
    swapSidebarSidesTitle: 'Vymeniť strany relácií a prieskumníka súborov',
    hideRightSidebar: 'Skryť pravý bočný panel',
    showRightSidebar: 'Zobraziť pravý bočný panel',
    muteHaptics: 'Stlmiť haptiku',
    unmuteHaptics: 'Zapnúť haptiku',
    openSettings: 'Otvoriť nastavenia',
    openStarmap: 'Otvoriť graf pamäte',
    openKeybinds: 'Klávesové skratky',
    layoutEditor: 'Editor rozloženia',
    layoutEditorTitle: 'Editor rozloženia — Cmd/Ctrl+klik obnoví rozloženie',
    minimize: 'Minimalizovať',
    maximize: 'Maximalizovať',
    closeWindow: 'Zavrieť'
  },
  keybinds: {
    title: 'Klávesové skratky',
    subtitle: open => `Kliknutím na skratku zmeníte jej priradenie · ${open} znovu otvorí tento panel.`,
    search: 'Hľadať skratky…',
    rebind: 'Priradiť',
    reset: 'Obnoviť predvolené',
    resetAll: 'Obnoviť všetko',
    pressKey: 'Stlačte klávesu…',
    set: 'nastavené',
    conflictWith: label => `Tiež priradené k „${label}“`,
    categories: {
      composer: 'Tvorca',
      profiles: 'Profily',
      session: 'Relácia',
      navigation: 'Navigácia',
      view: 'Zobrazenie'
    },
    actions: {
      'keybinds.openPanel': 'Otvoriť klávesové skratky',
      'nav.commandPalette': 'Otvoriť príkazovú paletu',
      'nav.commandCenter': 'Otvoriť centrum príkazov',
      'nav.settings': 'Otvoriť nastavenia',
      'nav.profiles': 'Otvoriť profily',
      'nav.skills': 'Otvoriť zručnosti',
      'nav.messaging': 'Otvoriť správy',
      'nav.artifacts': 'Otvoriť artefakty',
      'nav.cron': 'Otvoriť naplánované úlohy',
      'nav.agents': 'Otvoriť agentov',
      'session.new': 'Nová relácia',
      'session.newTab': 'Nová karta relácie',
      'session.newWindow': 'Nové okno',
      'session.next': 'Ďalšia relácia',
      'session.prev': 'Predchádzajúca relácia',
      'session.slot.1': 'Prepnúť na nedávnu reláciu 1',
      'session.slot.2': 'Prepnúť na nedávnu reláciu 2',
      'session.slot.3': 'Prepnúť na nedávnu reláciu 3',
      'session.slot.4': 'Prepnúť na nedávnu reláciu 4',
      'session.slot.5': 'Prepnúť na nedávnu reláciu 5',
      'session.slot.6': 'Prepnúť na nedávnu reláciu 6',
      'session.slot.7': 'Prepnúť na nedávnu reláciu 7',
      'session.slot.8': 'Prepnúť na nedávnu reláciu 8',
      'session.slot.9': 'Prepnúť na nedávnu reláciu 9',
      'session.focusSearch': 'Hľadať relácie',
      'session.togglePin': 'Pripnúť / odopnúť aktuálnu reláciu',
      'workspace.newWorktree': 'Nový pracovný strom',
      'composer.focus': 'Zamerať kompozér',
      'composer.modelPicker': 'Otvoriť výber modelu',
      'composer.voice': 'Spustiť / zastaviť hlasovú konverzáciu',
      'view.toggleSidebar': 'Prepnúť bočný panel relácií',
      'view.toggleRightSidebar': 'Prepnúť prehliadač súborov',
      'view.toggleReview': 'Prepnúť panel kontroly',
      'view.showFiles': 'Zobraziť prehliadač súborov',
      'view.showTerminal': 'Prepnúť terminál',
      'view.newTerminal': 'Nový terminál',
      'view.nextTerminal': 'Ďalší terminál',
      'view.prevTerminal': 'Predchádzajúci terminál',
      'view.closeTerminal': 'Zavrieť terminál',
      'view.terminalSelection': 'Odoslať výber z terminálu do kompozéra',
      'view.closeTab': 'Zavrieť kartu',
      'view.reopenTab': 'Znovu otvoriť zatvorenú kartu',
      'view.flipPanes': 'Prehodiť strany bočného panela',
      'appearance.toggleMode': 'Prepnúť svetlý / tmavý režim',
      'profile.default': 'Prepnúť na predvolený profil',
      'profile.switch.1': 'Prepnúť na profil 1',
      'profile.switch.2': 'Prepnúť na profil 2',
      'profile.switch.3': 'Prepnúť na profil 3',
      'profile.switch.4': 'Prepnúť na profil 4',
      'profile.switch.5': 'Prepnúť na profil 5',
      'profile.switch.6': 'Prepnúť na profil 6',
      'profile.switch.7': 'Prepnúť na profil 7',
      'profile.switch.8': 'Prepnúť na profil 8',
      'profile.switch.9': 'Prepnúť na profil 9',
      'profile.switch.10': 'Prepnúť na profil 10',
      'profile.switch.11': 'Prepnúť na profil 11',
      'profile.switch.12': 'Prepnúť na profil 12',
      'profile.switch.13': 'Prepnúť na profil 13',
      'profile.switch.14': 'Prepnúť na profil 14',
      'profile.switch.15': 'Prepnúť na profil 15',
      'profile.switch.16': 'Prepnúť na profil 16',
      'profile.switch.17': 'Prepnúť na profil 17',
      'profile.switch.18': 'Prepnúť na profil 18',
      'profile.next': 'Ďalší profil',
      'profile.prev': 'Predchádzajúci profil',
      'profile.toggleAll': 'Prepnúť zobrazenie všetkých profilov',
      'profile.create': 'Vytvoriť profil',
      'composer.send': 'Odoslať správu',
      'composer.newline': 'Vložiť nový riadok',
      'composer.steer': 'Usmerniť prebiehajúce kolo',
      'composer.queue': 'Zaradiť správu do frontu',
      'composer.sendQueued': 'Poslať ďalšie kolo z frontu',
      'composer.mention': 'Odkazy na súbory, priečinky, URL',
      'composer.slash': 'Paleta lomítkových príkazov',
      'composer.help': 'Rýchla pomoc',
      'composer.history': 'Cyklicky prepínať popover / históriu',
      'composer.cancel': 'Zavrieť popover · zrušiť beh'
    }
  },
  language: {
    label: 'Jazyk',
    description: 'Vyberte jazyk rozhrania pracovnej plochy.',
    saving: 'Ukladanie jazyka…',
    saveError: 'Aktualizácia jazyka zlyhala',
    switchTo: 'Zmeniť jazyk',
    searchPlaceholder: 'Hľadať jazyky…',
    noResults: 'Nenašli sa žiadne jazyky'
  },
  settings: {
    closeSettings: 'Zavrieť nastavenia',
    exportConfig: 'Exportovať konfiguráciu',
    importConfig: 'Importovať konfiguráciu',
    resetToDefaults: 'Obnoviť predvolené',
    resetConfirm: 'Obnoviť všetky nastavenia na predvolené hodnoty OpenAmer?',
    exportFailed: 'Export zlyhal',
    resetFailed: 'Obnovenie zlyhalo',
    nav: {
      providers: 'Poskytovatelia',
      providerAccounts: 'Účty',
      providerApiKeys: 'Kľúče API',
      providerCustomEndpoints: 'Vlastné koncové body',
      gateway: 'Brána',
      apiKeys: 'Nástroje a kľúče',
      keybinds: 'Klávesové skratky',
      keysTools: 'Nástroje',
      keysSettings: 'Nastavenia',
      mcp: 'MCP',
      archivedChats: 'Archivované konverzácie',
      about: 'O aplikácii',
      billing: 'Fakturácia',
      notifications: 'Oznámenia',
      plugins: 'Zásuvné moduly',
      groups: {
        chat: 'Chat a odpovede',
        connect: 'Prístup a kľúče',
        behavior: 'Správanie',
        surface: 'Rozhranie',
        system: 'Systém'
      },
      appearanceViews: {
        display: 'Zobrazenie',
        language: 'Jazyk',
        pet: 'Spoločník',
        theme: 'Téma'
      },
      modelViews: {
        main: 'Hlavný model',
        fallback: 'Záložné modely',
        auxiliary: 'Pomocné modely',
        subagents: 'Podagenti',
        moa: 'Zmes agentov'
      }
    },
    plugins: {
      title: 'Desktopové pluginy',
      blurb:
        'Rozšírenia používateľského rozhrania načítané do tejto aplikácie — pribalené pri zostavení alebo vložené do priečinka desktop-plugins (vrátane tých, ktoré zapisuje OpenAmer). Vypnutie odpojí plugin za behu a zostane zachované aj po reštartoch.',
      count: n => `${n} nainštalovaných`,
      openFolder: 'Otvoriť priečinok pluginov',
      rescan: 'Znova skenovať',
      reveal: 'Zobraziť v správcovi súborov',
      enable: 'Povoliť',
      disable: 'Vypnúť',
      failed: 'zlyhalo',
      empty: 'Zatiaľ nie sú nainštalované žiadne desktopové pluginy.',
      kinds: {
        bundled: 'pribalené',
        disk: 'na disku',
        runtime: 'behové prostredie'
      },
      manage: 'Spravovať pluginy agenta'
    },
    notifications: {
      title: 'Oznámenia',
      intro:
        'Natívne oznámenia na ploche, oddelené od toastov v aplikácii. Sú lokálne pre zariadenie – každý počítač si zachováva vlastné nastavenia.',
      enableAll: 'Povoliť oznámenia',
      enableAllDesc: 'Hlavný prepínač. Vypnutím stlmíte všetky oznámenia nižšie.',
      focusedHint: 'Upozornenia na dokončenie sa spúšťajú iba vtedy, keď je OpenAmer na pozadí.',
      kinds: {
        approval: {
          label: 'Potrebné schválenie',
          description: 'Príkaz čaká na vaše schválenie alebo zamietnutie.'
        },
        input: {
          label: 'Potrebný vstup',
          description: 'OpenAmer položil otázku alebo potrebuje heslo či tajný údaj.'
        },
        turnDone: {
          label: 'Odpoveď pripravená',
          description: 'Kolo sa dokončilo, keď bol OpenAmer na pozadí.'
        },
        turnError: {
          label: 'Kolo zlyhalo',
          description: 'Kolo sa skončilo chybou.'
        },
        backgroundDone: {
          label: 'Úloha na pozadí dokončená',
          description: 'Terminálový príkaz na pozadí sa dokončil.'
        },
        credits: {
          label: 'Upozornenia na kredity',
          description: 'Prístup ku kreditom je pozastavený alebo obnovený.'
        }
      },
      test: 'Odoslať testovacie oznámenie',
      testTitle: 'OpenAmer',
      testBody: 'Oznámenia fungujú.',
      testSent:
        'Test odoslaný. Ak sa nič nezobrazí, skontrolujte povolenia na oznámenia v OS a režim Sústredenie/Nerušiť.',
      testUnsupported: 'Tento systém nepodporuje natívne oznámenia.',
      completionSoundTitle: 'Zvuk dokončenia',
      completionSoundDesc: 'Prehrá sa po dokončení kola agenta. Vyberte predvoľbu a tu si ju prehrajte.',
      completionSoundPreview: 'Prehrať'
    },
    sections: {
      model: 'Model',
      chat: 'Konverzácia',
      appearance: 'Vzhľad',
      workspace: 'Pracovný priestor',
      safety: 'Bezpečnosť',
      memory: 'Pamäť a kontext',
      voice: 'Hlas',
      advanced: 'Rozšírené'
    },
    searchPlaceholder: {
      about: 'O aplikácii OpenAmer Desktop',
      config: 'Hľadať v nastaveniach...',
      gateway: 'Pripojenie k bráne...',
      keys: 'Hľadať API kľúče...',
      mcp: 'Hľadať MCP servery...',
      sessions: 'Hľadať archivované relácie...'
    },
    modeOptions: {
      light: {
        label: 'Svetlý',
        description: 'Svetlé povrchy'
      },
      dark: {
        label: 'Tmavý',
        description: 'Priestor s nízkym oslnením'
      },
      system: {
        label: 'Systém',
        description: 'Nasleduje vzhľad systému'
      }
    },
    appearance: {
      title: 'Vzhľad',
      intro:
        'Toto sú predvoľby zobrazenia len pre pracovnú plochu. Režim riadi jas; motív riadi paletu akcentov a štýl konverzácie.',
      colorMode: 'Farebný režim',
      colorModeDesc: 'Vyberte pevný režim alebo ponechajte OpenAmer nasledovať nastavenia systému.',
      toolViewTitle: 'Zobrazenie volaní nástrojov',
      toolViewDesc: 'Produkt skrýva surové údaje nástrojov; Technické zobrazuje kompletný vstup/výstup.',
      uiScaleTitle: 'Mierka rozhrania',
      uiScaleDesc: (percent: number) =>
        `Škáluje text a ovládacie prvky v celej aplikácii. Funguje tiež Cmd/Ctrl s +, - a 0. Aktuálne: ${percent} %.`,
      translucencyTitle: 'Priehľadnosť okna',
      translucencyDesc: 'Vidíte svoju plochu cez celé okno. Iba macOS a Windows.',
      backdropTitle: 'Pozadie konverzácie',
      backdropDesc: 'Tmavý obraz sochy za konverzáciou.',
      embedsTitle: 'Vložený obsah',
      embedsDesc:
        'Bohaté náhľady sa načítavajú z webových stránok tretích strán (YouTube, X, …). „Spýtať sa“ zobrazuje zástupný symbol, kým každý nepovolíte; „Vždy“ ich načítava automaticky; „Vypnuté“ ponechá iba odkazy.',
      embedsAsk: 'Spýtať sa',
      embedsAlways: 'Vždy',
      embedsOff: 'Vypnuté',
      embedsReset: (count: number) => `Resetovanie ${count} povolené ${count === 1 ? 'služba' : 'služby'}`,
      product: 'Produkt',
      productDesc: 'Priateľská aktivita nástrojov so stručnými súhrnmi.',
      technical: 'Technické',
      technicalDesc: 'Zahŕňa surové argumenty/výsledky a detaily nízkej úrovne.',
      themeTitle: 'Motív',
      themeDesc: 'Iba desktopové palety. Vybraný režim sa aplikuje navrch.',
      themeProfileNote: profile => `Uložené pre profil ${profile} — každý profil si uchováva vlastný motív.`,
      installTitle: 'Inštalovať z VS Code',
      installDesc:
        'Vložte ID rozšírenia z Marketplace (napr. dracula-theme.theme-dracula) a jeho farebný motív sa prevedie na desktopovú paletu.',
      installPlaceholder: 'vydavateľ.rozšírenie',
      installButton: 'Inštalovať',
      installing: 'Inštalácia…',
      installError: 'Tento motív nie je možné nainštalovať.',
      installed: name => `Nainštalované „${name}“.`,
      removeTheme: 'Odobrať motív',
      importedBadge: 'Importované',
      pet: {
        title: 'Maznáčik',
        intro:
          'Adoptujte animovaného maskota petdex, ktorý sa vznáša nad aplikáciou a reaguje na to, čo OpenAmer robí — behá počas vykonávania nástrojov, oslavuje úspech a durí sa pri chybách.',
        restartHint:
          'Maznáčiky potrebujú rýchly reštart — bežiaca aplikácia bola spustená pred pridaním tejto funkcie. Ukončite a znovu otvorte OpenAmer, potom sa sem vráťte.',
        on: 'Zapnuté',
        off: 'Vypnuté',
        scaleTitle: 'Veľkosť',
        scaleDesc: 'Zmeniť veľkosť plávajúceho maskota. Prejaví sa okamžite všade.',
        roamTitle: 'Túlať sa',
        roamDesc: 'Nechajte maznáčika, aby sa voľne potuloval po okne, keď je nečinný.',
        chooseTitle: 'Vyberte maznáčika',
        chooseDesc: 'Výberom sa nainštaluje (ak treba) a aktivuje.',
        searchPlaceholder: 'Hľadať maznáčikov…',
        unreachable: 'Nepodarilo sa pripojiť ku galérii petdex. Skontrolujte pripojenie a znova otvorte túto stránku.',
        noMatch: query => `Žiadne maznáčiky nezodpovedajú "${query}".`,
        installedTag: 'nainštalované',
        generatedTag: 'Vygenerované',
        countCapped: (cap, total) => `Zobrazuje sa ${cap} z ${total} — písaním zúžite výber.`,
        count: n => `${n} mazacíček${n === 1 ? 'maznáčik' : 'maznáčiky'}.`,
        uninstall: name => `Odinštalovať ${name}`,
        delete: name => `Odstrániť ${name}`,
        deleteTitle: name => `Odstrániť ${name}?`,
        deleteBody: 'Týmto sa mazlíček natrvalo odstráni — nedá sa preinštalovať.',
        deleteConfirm: 'Odstrániť',
        rename: name => `Premenovať ${name}`,
        renameTitle: 'Premenovať mazlíčka',
        renamePlaceholder: 'Pomenujte svojho mazlíčka',
        renameSave: 'Uložiť',
        exportPet: name => `Exportovať ${name}`,
        adoptFailed: slug => `Nepodarilo sa prevziať ${slug}`,
        uninstallFailed: slug => `Nepodarilo sa odinštalovať ${slug}`,
        renameFailed: slug => `Nepodarilo sa premenovať ${slug}`,
        exportFailed: slug => `Nepodarilo sa exportovať ${slug}`,
        noneAvailable: 'Momentálne nie je k dispozícii žiadny mazlíček na zapnutie.',
        turnOnFailed: 'Mazlíčka sa nepodarilo zapnúť.',
        turnOffFailed: 'Mazlíčka sa nepodarilo vypnúť.'
      },
      themeDescriptions: {
        cyberpunk: 'Neónová zelená na čiernom — matrixový terminál',
        ember: 'Teplá karmínová a bronzová — nádech vyhniarne',
        midnight: 'Hlboká modrofialová s chladnými akcentmi',
        mono: 'Čistá sivá škála — minimalistické a sústredené',
        openamer: 'Sklenené neutrálne tóny s modrými akcentmi OpenAmer',
        'openamer-2026': 'Neutrálne sivé, takmer čierne akcie, pill composer — štandard roku 2026',
        slate: 'Chladná bridlicová modrá — sústredený vývojársky motív',
        'openamer-2027': 'Vrstvené papierové plátno, obsidiánová tma, jeden modrý signál — štandard 2027'
      },
      themeSearchPlaceholder: 'Hľadajte svoje motívy alebo na VS Code Marketplace…',
      themeMarketplaceTag: 'Z VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer pre počítač',
      version: value => `Verzia ${value}`,
      versionUnavailable: 'Verzia nie je k dispozícii',
      updates: 'Aktualizácie',
      checkNow: 'Skontrolovať teraz',
      checking: 'Kontrola…',
      seeWhatsNew: 'Pozrite si novinky',
      updateNow: 'Aktualizovať teraz',
      releaseNotes: 'Poznámky k vydaniu',
      onLatest: 'Máte najnovšiu verziu.',
      installing: 'Práve sa inštaluje aktualizácia.',
      cantUpdate: 'Táto zostava sa nemôže aktualizovať zvnútra aplikácie.',
      cantReach: 'Nepodarilo sa spojiť s aktualizačným serverom.',
      tapCheck: 'Klepnutím na „Skontrolovať teraz“ vyhľadáte aktualizácie.',
      updateReady: count =>
        `Nová aktualizácia je pripravená (${count} ${count === 1 ? 'zmena' : 'zmeny'} zahrnutá).`,
      lastChecked: age => `Naposledy skontrolované ${age}`,
      justNowSuffix: ' · práve teraz',
      automaticUpdates: 'Automatické aktualizácie',
      automaticUpdatesDesc:
        'OpenAmer automaticky kontroluje aktualizácie na pozadí a upozorní vás, keď je jedna pripravená.',
      branchCommit: (branch, commit) => `Vetva ${branch} · Commit ${commit}`,
      never: 'nikdy',
      justNow: 'práve teraz',
      minAgo: count => `pred ${count} min`,
      hoursAgo: count => `pred ${count} hod`,
      daysAgo: count => `pred ${count} dňami`
    },
    config: {
      none: 'Žiadne',
      noneParen: '(žiadne)',
      builtinOnly: 'Iba vstavané',
      notSet: 'Nenastavené',
      commaSeparated: 'hodnoty oddelené čiarkou',
      loading: 'Načítava sa konfigurácia OpenAmer...',
      emptyTitle: 'Nie je čo nastaviť',
      emptyDesc: 'Táto sekcia nemá žiadne nastaviteľné položky.',
      failedLoad: 'Nastavenia sa nepodarilo načítať',
      autosaveFailed: 'Automatické ukladanie zlyhalo',
      imported: 'Konfigurácia bola importovaná',
      invalidJson: 'Neplatný JSON konfigurácie',
      keepAwakeTitle: 'Nenechať počítač spať',
      keepAwakeDesc:
        'Zabráňte tomuto počítaču spať, aby dlhé alebo celonočné behy pokračovali. Displej sa môže stále stlmiť.'
    },
    credentials: {
      pasteKey: 'Vložiť kľúč',
      pasteLabelKey: label => `Vložiť ${label} kľúč`,
      optional: 'Voliteľné',
      enterValueFirst: 'Najprv zadajte hodnotu.',
      couldNotSave: 'Nepodarilo sa uložiť prihlasovací údaj.',
      remove: 'Odstrániť',
      getKey: 'Získať kľúč',
      saving: 'Ukladá sa'
    },
    envActions: {
      actionsFor: label => `Akcie pre ${label}`,
      credentialActions: 'Akcie s prihlasovacími údajmi',
      manageInKeys: 'Spravovať v API kľúčoch',
      docs: 'Dokumentácia',
      hideValue: 'Skryť hodnotu',
      revealValue: 'Zobraziť hodnotu',
      replace: 'Nahradiť',
      set: 'Nastaviť',
      clear: 'Vymazať'
    },
    gateway: {
      loading: 'Načítavajú sa nastavenia brány...',
      unavailableTitle: 'Nastavenia brány nie sú dostupné',
      unavailableDesc: 'Desktopový IPC most nesprístupňuje nastavenia brány.',
      title: 'Pripojenie brány',
      envOverride: 'Prepísanie env',
      intro:
        'OpenAmer Desktop predvolene spúšťa vlastnú lokálnu bránu. Vzdialenú bránu použite, keď chcete, aby táto aplikácia ovládala už spustený backend OpenAmer na inom počítači alebo za dôveryhodnou proxy. Vyberte nižšie profil, ktorému chcete priradiť vlastného vzdialeného hostiteľa.',
      appliesTo: 'Platí pre',
      allProfiles: 'Všetky profily',
      defaultConnection: 'Predvolené pripojenie pre každý profil, ktorý nemá vlastné prepísanie.',
      profileConnection: profile =>
        `Pripojenie sa používa iba vtedy, keď je aktívny profil „${profile}“. Ak chcete odstrániť jeho prepísanie, vyberte možnosť Použiť predvolenú bránu.`,
      envOverrideTitle: 'Premenné prostredia ovládajú túto desktopovú reláciu.',
      envOverrideDesc:
        'Ak chcete použiť uložené nastavenie nižšie, odstráňte premenné OPENAMER_DESKTOP_REMOTE_URL a OPENAMER_DESKTOP_REMOTE_TOKEN.',
      modeTitle: 'Režim pripojenia',
      localTitle: 'Lokálna brána',
      localDesc: 'Spustite súkromný backend OpenAmer na localhoste. Toto je predvolené a funguje offline.',
      inheritTitle: 'Použiť predvolenú bránu',
      inheritDesc: 'Odstrániť prepis tohto profilu a použiť predvolené pripojenie.',
      remoteTitle: 'Vzdialená brána',
      remoteDesc: 'Pripojiť toto desktopové prostredie k vzdialenému backendu OpenAmer.',
      remoteAuthHint:
        'Hostované brány používajú OAuth alebo používateľské meno a heslo; samohostované môžu používať token relácie.',
      cloudTitle: 'OpenAmer v oblaku',
      cloudDesc:
        'Prihláste sa raz do OpenAmer Cloud a vyberte si z agentov na svojom účte — nie je potrebné vkladať URL.',
      cloudSignInTitle: 'OpenAmer v oblaku',
      cloudSignIn: 'Prihlásiť sa do OpenAmer Cloud',
      cloudSignedIn: 'Prihlásený do OpenAmer Cloud',
      cloudNeedsSignIn: 'Prihláste sa do OpenAmer Cloud a objavte agentov na svojom účte.',
      cloudSignedInDesc: 'Prihlásenie je aktívne. Vyberte agenta nižšie; relácia sa obnoví automaticky.',
      cloudAgentsTitle: 'Vaši agenti',
      cloudOrgPickerTitle: 'Vyberte organizáciu',
      cloudOrgSelect: 'Vybrať',
      cloudOrgChange: 'Zmeniť organizáciu',
      cloudOrgRole: role => `Rola: ${role}`,
      cloudLoadingAgents: 'Načítavajú sa vaši agenti…',
      cloudNoAgents: {
        before: 'Na tomto účte sa nenašli žiadni agenti. Vytvorte jedného v ',
        linkText: 'OpenAmer portál',
        after: ' a potom obnovte.'
      },
      cloudRefresh: 'Obnoviť',
      cloudConnect: 'Pripojiť',
      cloudConnecting: 'Pripája sa…',
      cloudDiscoverFailed: 'Nepodarilo sa načítať vašich agentov z OpenAmer Cloud',
      cloudConnectFailed: 'Nepodarilo sa pripojiť k danému agentovi',
      cloudSignInFailed: 'Prihlásenie do OpenAmer Cloud zlyhalo',
      cloudSignedOutTitle: 'Odhlásené z OpenAmer Cloud',
      cloudSignedOutMessage: 'Relácia OpenAmer Cloud bola vymazaná.',
      cloudConnectedTitle: 'Pripojené',
      cloudConnectedPill: 'Pripojené',
      cloudConnectedTo: name => `Pripojené k ${name}.`,
      cloudAgentProvisioning: 'Zriaďovanie…',
      cloudStatusLabel: status => `Stav: ${status}`,
      remoteUrlTitle: 'Vzdialená URL',
      remoteUrlDesc:
        'Základná URL pre backend vzdialeného dashboardu. Podporované sú prefixy ciest, napríklad /openamer.',
      probing: 'Zisťuje sa spôsob overovania tejto brány…',
      probeError:
        'Zatiaľ sa nepodarilo spojiť s touto bránou. Skontrolujte URL — spôsob overenia sa zobrazí, keď bude odpovedať.',
      signedIn: 'Prihlásené',
      signIn: 'Prihlásiť sa',
      signOut: 'Odhlásiť sa',
      signInWith: provider => `Prihlásiť sa pomocou ${provider}`,
      authTitle: 'Autentifikácia',
      authSignedInPassword:
        'Táto brána používa používateľské meno a heslo. Prihlásenie je aktívne; relácia sa obnovuje automaticky.',
      authSignedInOauth: 'Táto brána používa OAuth. Prihlásenie je aktívne; relácia sa obnovuje automaticky.',
      authNeedsPassword:
        'Táto brána používa používateľské meno a heslo. Prihláste sa a autorizujte túto desktopovú aplikáciu.',
      authNeedsOauth: provider =>
        `Táto brána používa OAuth. Prihláste sa pomocou ${provider} a autorizujte túto desktopovú aplikáciu.`,
      tokenTitle: 'Token relácie',
      tokenDesc:
        'Token relácie dashboardu používaný na prístup cez REST a WebSocket. Nechajte prázdne, ak chcete zachovať uložený token.',
      existingToken: value => `Existujúci token ${value}`,
      savedToken: 'uložený',
      pasteSessionToken: 'Vložte token relácie',
      testRemote: 'Otestovať vzdialené pripojenie',
      saveForRestart: 'Uložiť pre ďalší reštart',
      saveAndReconnect: 'Uložiť a znovu pripojiť',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Zobraziť desktop.log v správcovi súborov — užitočné, keď bránu nemožno spustiť.',
      openLogs: 'Otvoriť záznamy',
      incompleteTitle: 'Vzdialená brána neúplná',
      incompleteSignIn: 'Pred prepnutím na vzdialené pripojenie zadajte vzdialenú URL a prihláste sa.',
      incompleteToken: 'Pred prepnutím na vzdialené pripojenie zadajte vzdialenú URL a token relácie.',
      incompleteSignInTest: 'Pred testovaním zadajte vzdialenú URL a prihláste sa.',
      incompleteTokenTest: 'Pred testovaním zadajte vzdialenú URL a token relácie.',
      enterUrlFirst: 'Najprv zadajte vzdialenú URL.',
      restartingTitle: 'Pripojenie brány sa reštartuje',
      savedTitle: 'Nastavenia brány uložené',
      restartingMessage: 'OpenAmer Desktop sa znovu pripojí pomocou uložených nastavení — shell zostane otvorený.',
      savedMessage: 'Uložené pre nasledujúci reštart.',
      connectedTo: (baseUrl, version) => `Pripojené k ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Vzdialená brána je dostupná',
      signedOutTitle: 'Odhlásené',
      signedOutMessage: 'Relácia vzdialenej brány bola vymazaná.',
      failedLoad: 'Nastavenia brány sa nepodarilo načítať',
      signInFailed: 'Prihlásenie zlyhalo',
      signOutFailed: 'Odhlásenie zlyhalo',
      testFailed: 'Test vzdialenej brány zlyhal',
      applyFailed: 'Nastavenia brány sa nepodarilo použiť',
      saveFailed: 'Nastavenia brány sa nepodarilo uložiť',
      sshTitle: 'Pripojiť cez SSH',
      sshDesc:
        'OpenAmer sa spúšťa na vzdialenom hoste cez SSH a tuneluje sa do tejto aplikácie — nič netreba spúšťať ani vystavovať. Vyžaduje funkčný SSH prístup k hostiteľovi pomocou kľúča.',
      sshTrustHint: 'Prvý predložený kľúč hostiteľa je dôveryhodný a pripnutý; neskoršie zmeny sa odmietnu.',
      sshHostTitle: 'Hostiteľ',
      sshHostDesc: 'používateľ@hostiteľ alebo alias hostiteľa z ~/.ssh/config.',
      sshHostPick: 'Vyberte hostiteľa…',
      sshHostPickTitle: 'Hostiteľ',
      sshHostPickDesc: 'Alias hostiteľa z ~/.ssh/config alebo Vlastný na ručné zadanie.',
      sshHostCustom: 'Vlastný (zadať ručne)…',
      sshUserTitle: 'Používateľ',
      sshUserDesc: 'Prázdne = ~/.ssh/config alebo aktuálny používateľ.',
      sshUserPlaceholder: 'z ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Prázdne = 22 alebo port z ~/.ssh/config.',
      sshKeyTitle: 'Súbor identity',
      sshKeyDesc: 'Cesta k súkromnému kľúču. Prázdne = ssh-agent alebo ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Cesta k OpenAmer (voliteľné)',
      sshOpenAmerPathDesc: 'Úplná cesta k vzdialenému binárnemu súboru openamer. Prázdne = automatická detekcia.',
      sshOpenAmerPathPlaceholder: 'automatická detekcia',
      sshTestConnection: 'Otestovať SSH',
      sshConnect: 'Pripojiť',
      sshButtonsHint: 'Uloženie sa prejaví pri ďalšom spustení. Pripojenie sa obnoví teraz.',
      sshReachable: (host, platform) => `Dostupné: ${host} (${platform}) — OpenAmer nájdený`,
      sshIncompleteHost: 'Pred pripojením zadajte SSH hostiteľa.',
      sshErrUnreachable: 'Nepodarilo sa pripojiť k tomuto hostiteľovi cez SSH. Skontrolujte hostiteľa, port a sieť.',
      sshErrAuth:
        'SSH autentifikácia zlyhala. Načítajte kľúč do ssh-agent (ssh-add) alebo nastavte IdentityFile v ~/.ssh/config — OpenAmer spúšťa ssh neinteraktívne.',
      sshErrHostKey:
        'Kľúč hostiteľa sa od posledného pripojenia ZMENIL. Overte, že je to očakávané, potom spustite ssh-keygen -R <host> a znova sa pripojte.',
      sshErrNotInstalled:
        'OpenAmer nie je nainštalovaný na vzdialenom hostiteľovi. Nainštalujte ho tam (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) alebo nastavte cestu k OpenAmer.',
      sshErrPlatform:
        'Nepodporovaná vzdialená platforma. Režim OpenAmer Desktop SSH podporuje vzdialených hostiteľov s Linuxom, macOS a Windows.',
      sshErrTimeout: 'Pripojenie SSH vypršalo. Hostiteľ môže byť nedostupný alebo v režime spánku.',
      sshErrUpdateRequired: 'Pred pripojením cez Desktop SSH aktualizujte OpenAmer na vzdialenom hostiteľovi.',
      sshErrUnknown: 'Pripojenie SSH zlyhalo.'
    },
    keys: {
      loading: 'Načítavajú sa API kľúče a prihlasovacie údaje...',
      failedLoad: 'API kľúče sa nepodarilo načítať',
      empty: 'V tejto kategórii zatiaľ nie je nič nakonfigurované.'
    },
    mcp: {
      loading: 'Načítavajú sa MCP servery...',
      failedLoad: 'Konfiguráciu MCP sa nepodarilo načítať',
      nameRequiredTitle: 'Vyžaduje sa názov',
      nameRequiredMessage: 'Zadajte konfiguračný kľúč pre tento MCP server.',
      objectRequired: 'Konfigurácia servera musí byť objekt JSON',
      invalidJson: 'Neplatný JSON pre MCP',
      saveFailed: 'Uloženie zlyhalo',
      removeFailed: 'Odstránenie zlyhalo',
      gatewayUnavailableTitle: 'Brána nie je dostupná',
      gatewayUnavailableMessage: 'Pred opätovným načítaním MCP sa znova pripojte k bráne.',
      reloadedTitle: 'Nástroje MCP znova načítané',
      reloadedMessage: 'Nové schémy nástrojov platia pre nové kolá.',
      reloadFailed: 'Opätovné načítanie MCP zlyhalo',
      savedTitle: 'MCP server uložený',
      savedMessage: name => `${name} sa použije po opätovnom načítaní MCP.`,
      newServer: 'Nový server',
      reload: 'Znova načítať MCP',
      reloading: 'Načítava sa...',
      emptyTitle: 'Žiadne MCP servery',
      emptyDesc: 'Pridajte stdio alebo HTTP server na sprístupnenie nástrojov MCP.',
      disabled: 'vypnuté',
      editServer: 'Upraviť server',
      name: 'Názov',
      serverJson: 'JSON servera',
      remove: 'Odstrániť',
      saveServer: 'Uložiť server',
      test: 'Otestovať pripojenie',
      testing: 'Testuje sa...',
      testOk: count => `Pripojené — ${count} ${count === 1 ? 'nástroj' : 'nástroje'} k dispozícii`,
      testFailed: 'Pripojenie zlyhalo',
      enableServer: name => `Povoliť ${name}`,
      disableServer: name => `Zakázať ${name}`,
      serverEnabled: name => `${name} povolené — platí pre nové relácie.`,
      serverDisabled: name => `${name} zakázané — platí pre nové relácie.`,
      toggleFailed: name => `Nepodarilo sa prepnúť ${name}`,
      tabServers: 'Servery',
      tabCatalog: 'Katalóg',
      catalogLoading: 'Načítava sa katalóg MCP...',
      catalogLoadFailed: 'Katalóg MCP sa nepodarilo načítať',
      catalogEmpty: 'K dispozícii nie sú žiadne položky katalógu.',
      catalogInstalled: 'Nainštalované',
      catalogEnabled: 'Povolené',
      catalogNeedsInstall: 'Vyžaduje zostavenie',
      catalogInstall: 'Nainštalovať',
      catalogInstalling: 'Inštaluje sa...',
      catalogInstallStarted: name => `Inštaluje sa ${name}... po dokončení platí pre nové relácie.`,
      catalogInstallFailed: name => `Nepodarilo sa nainštalovať ${name}`,
      catalogEnvPrompt: name => `${name} vyžaduje prihlasovacie údaje`,
      catalogEnvRequired: 'Pred inštaláciou vyplňte povinné hodnoty.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} povolené`,
      statusConnecting: 'Pripája sa…',
      statusNeedsAuth: 'Vyžaduje overenie',
      statusError: 'Chyba',
      statusOff: 'Vypnuté',
      allServers: 'Všetky servery',
      authenticatedTitle: 'Overené',
      authenticatedMessage: (server, count) => `${server}: ${count} nástrojov`,
      waitingForBrowser: 'Čaká sa na prehliadač…',
      authenticate: 'Overiť',
      unsavedConnect: 'Neuložené — na pripojenie uložte mcp.json.',
      enableTool: tool => `Povoliť ${tool}`,
      disableTool: tool => `Zakázať ${tool}`,
      noOutput: 'Zatiaľ žiadny výstup.'
    },
    model: {
      loading: 'Načítava sa konfigurácia modelu...',
      appliesDesc:
        'Platí pre nové relácie. Na prepnutie aktívneho chatu za behu použite výber modelu v poli na písanie.',
      provider: 'Poskytovateľ',
      model: 'Model',
      applying: 'Uplatňuje sa...',
      defaultsLabel: 'Predvolené',
      reasoning: 'Uvažovanie',
      reasoningOff: 'Vypnuté',
      defaultsFailed: 'Nepodarilo sa uložiť predvolené hodnoty modelu',
      auxiliaryTitle: 'Pomocné modely',
      resetAllToMain: 'Obnoviť všetko na hlavný',
      auxiliaryDesc:
        'Pomocné úlohy predvolene bežia na hlavnom modeli. Každej úlohe môžete priradiť dedikovaný model, ktorý to prepíše.',
      setToMain: 'Nastaviť na hlavný',
      change: 'Zmeniť',
      autoUseMain: 'auto · použiť hlavný model',
      providerDefault: '(predvolené poskytovateľa)',
      fallbackAdd: 'Pridať záložný model',
      fallbackEmpty: 'Žiadne záložné modely – predvolený model sa použije, kým nezlyhá.',
      notInCatalog: 'nie je v zozname modelov tohto poskytovateľa – volania sa môžu prepnúť na záložný model.',
      tasks: {
        vision: {
          label: 'Videnie',
          hint: 'Analýza obrázkov'
        },
        web_extract: {
          label: 'Extrakcia z webu',
          hint: 'Zhrnutie stránky'
        },
        compression: {
          label: 'Kompresia',
          hint: 'Kompaktácia kontextu'
        },
        skills_hub: {
          label: 'Centrum zručností',
          hint: 'Vyhľadávanie zručností'
        },
        approval: {
          label: 'Schvaľovanie',
          hint: 'Inteligentné automatické schvaľovanie'
        },
        mcp: {
          label: 'MCP',
          hint: 'Smerovanie nástrojov MCP'
        },
        title_generation: {
          label: 'Generovanie názvov',
          hint: 'Názvy relácií'
        },
        curator: {
          label: 'Kurátor',
          hint: 'Kontrola používania zručností'
        }
      },
      moaDesc:
        'Nastavte pomenované predvoľby, ktoré sa zobrazujú ako modely v poskytovateľovi Mixture of Agents. Agregátor je aktívny model – vykonáva každý krok slučky nástrojov a väčšina nákladov behu sa účtová jeho poskytovateľovi.',
      staleAux: (count, names, provider) =>
        `${count} pomocná úloha${count === 1 ? '' : 's'} (${names}) stále beží na ${provider}, nie na vašom hlavnom modeli.`,
      otherProviders: 'iné poskytovatele',
      setDefault: 'Nastaviť ako predvolené',
      addPreset: 'Pridať predvoľbu',
      addReference: 'Pridať referenčný model',
      aggregator: 'Agregátor'
    },
    providers: {
      connectAccount: 'Pripojiť účet',
      haveApiKey: 'Máte namiesto toho API kľúč?',
      intro:
        'Prihláste sa pomocou predplatného — nemusíte kopírovať API kľúč. OpenAmer spustí prihlásenie v prehliadači za vás, priamo v aplikácii.',
      connected: 'Pripojené',
      collapse: 'Zbaliť',
      connectAnother: 'Pripojiť iného poskytovateľa',
      otherProviders: 'Iní poskytovatelia',
      disconnect: 'Odpojiť',
      disconnectInTerminal: 'Odpojiť (spustí príkaz na odstránenie v termináli)',
      removeConfirm: provider => `Odstrániť ${provider}?`,
      removeExternalGeneric: provider => `${provider} sa spravuje vlastným CLI — odstráňte ho tam.`,
      removeKeyManaged: provider => `${provider} sa konfiguruje pomocou API kľúča. Odstráňte ho z API kľúčov.`,
      removeTerminalConfirm: (provider, command) =>
        `Odpojiť ${provider}? Spustí sa "${command}" v termináli na vymazanie prihlasovacích údajov.`,
      removeTerminalRunning: provider => `Spúšťa sa odpojenie ${provider} v termináli…`,
      removedTitle: 'Účet odstránený',
      removedMessage: provider => `${provider} bol odstránený.`,
      failedRemove: provider => `Nepodarilo sa odstrániť ${provider}`,
      noProviderKeys: 'Nie sú dostupné žiadne API kľúče poskytovateľov.',
      searchKeys: 'Hľadať poskytovateľov…',
      noKeysMatch: 'Žiadny poskytovateľ nezodpovedá hľadaniu.',
      localEndpoint: {
        title: 'Lokálny / vlastný koncový bod',
        description:
          'Nasmerujte OpenAmer na ľubovoľný koncový bod kompatibilný s OpenAI (Zyphra, vLLM, llama.cpp, Ollama atď.).'
      },
      loading: 'Načítavajú sa poskytovatelia...'
    },
    sessions: {
      loading: 'Načítavajú sa archivované relácie…',
      archivedTitle: 'Archivované relácie',
      archivedIntro:
        'Archivované chaty sú skryté v bočnom paneli, ale zachovajú si všetky správy. Ctrl/⌘-kliknutím na chat v bočnom paneli ho archivujete.',
      emptyArchivedTitle: 'Nič nie je archivované',
      emptyArchivedDesc: 'Archivujte chat, aby ste ho tu skryli.',
      unarchive: 'Zrušiť archiváciu',
      deletePermanently: 'Odstrániť natrvalo',
      messages: count => `${count} ${count === 1 ? 'správa' : 'správy'}`,
      restored: 'Obnovené',
      deleteConfirm: title => `Natrvalo vymazať "${title}"? Toto sa nedá vrátiť.`,
      autoArchiveTitle: 'Automaticky archivovať neaktívne konverzácie',
      autoArchiveDesc:
        'Automaticky archivovať konverzácie, ktoré ste dlho nepoužili. Pripnuté konverzácie sa nikdy nearchivujú a nič sa neodstraňuje — archivované konverzácie sa len presunú sem.',
      autoArchiveDaysLabel: 'Archivovať po',
      autoArchiveDaysUnit: 'dňoch nečinnosti',
      autoArchiveFailed: 'Nepodarilo sa aktualizovať automatické archivovanie',
      defaultDirTitle: 'Predvolený adresár projektu',
      defaultDirDesc:
        'Nové relácie začínajú v tomto priečinku, ak nevyberiete iný. Nechajte nenastavené, aby sa použil váš domovský adresár.',
      defaultDirUpdated:
        'Predvolený adresár projektu bol aktualizovaný — začnite novú konverzáciu (Ctrl/⌘+N), aby sa zmena prejavila',
      defaultsTo: label => `Predvolene ${label}.`,
      change: 'Zmeniť',
      choose: 'Vybrať',
      clear: 'Vymazať',
      notSet: 'Nenastavené',
      failedLoad: 'Nepodarilo sa načítať archivované relácie',
      unarchiveFailed: 'Nepodarilo sa odarchivovať',
      deleteFailed: 'Nepodarilo sa vymazať',
      updateDirFailed: 'Nepodarilo sa aktualizovať predvolený adresár',
      clearDirFailed: 'Nepodarilo sa vymazať predvolený adresár'
    },
    toolsets: {
      loadingConfig: 'Načítava sa konfigurácia',
      savedTitle: 'Prihlasovacie údaje uložené',
      savedMessage: key => `${key} aktualizované.`,
      removedTitle: 'Prihlasovacie údaje odstránené',
      removedMessage: key => `${key} odstránené.`,
      failedSave: key => `Nepodarilo sa uložiť ${key}`,
      failedRemove: key => `Nepodarilo sa odstrániť ${key}`,
      failedReveal: key => `Nepodarilo sa zobraziť ${key}`,
      removeConfirm: key => `Odstrániť ${key} z .env?`,
      set: 'Nastavené',
      notSet: 'Nenastavené',
      selectedTitle: 'Poskytovateľ vybraný',
      selectedMessage: provider => `${provider} je teraz aktívny.`,
      failedSelect: provider => `Nepodarilo sa vybrať ${provider}`,
      failedLoad: 'Nepodarilo sa načítať konfiguráciu nástrojov',
      noProviderOptions:
        'Táto sada nástrojov nemá možnosti poskytovateľa — povoľte ju a funguje s vaším aktuálnym nastavením.',
      noProviders: 'Pre túto sadu nástrojov teraz nie sú dostupní žiadni poskytovatelia.',
      ready: 'Pripravené',
      needsSignIn: 'Vyžaduje prihlásenie',
      needsSetup: 'Vyžaduje nastavenie',
      openamerIncluded: 'Zahrnuté v predplatnom OpenAmer — na aktiváciu sa prihláste do OpenAmer Portal.',
      openamerAuthNeededTitle: 'Prihláste sa do OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je uložené, ale neaktivuje sa, kým sa neprihlásite do OpenAmer Portal.`,
      openamerAuthSignIn: 'Prihlásiť sa',
      openamerAuthDoneTitle: 'OpenAmer Portal je pripojený',
      openamerAuthDoneMessage: 'Backendy predplatného sú teraz aktívne.',
      openamerAuthFailed: 'Prihlásenie do OpenAmer Portal sa nedokončilo',
      noApiKeyRequired: 'Nie je potrebný API kľúč.',
      postSetupHint: step =>
        `Tento backend vyžaduje jednorazovú inštaláciu (${step}). Beží na tomto počítači — môže trvať niekoľko minút.`,
      postSetupInstalledHint: 'Nainštalované. Nastavenie spustite znova len ak niečo nefunguje.',
      postSetupRun: 'Spustiť nastavenie',
      postSetupRerun: 'Spustiť nastavenie znova',
      postSetupInstalled: 'Nainštalované',
      postSetupRunning: 'Inštaluje sa…',
      postSetupStarting: 'Spúšťa sa…',
      postSetupCompleteTitle: 'Nastavenie dokončené',
      postSetupCompleteMessage: step => `${step} nainštalované.`,
      postSetupErrorTitle: 'Nastavenie skončilo s chybami',
      postSetupErrorMessage: step => `Skontrolujte log ${step}.`,
      postSetupFailed: step => `Nepodarilo sa spustiť nastavenie ${step}`,
      webSearchActive: backend => `Vyhľadávanie: ${backend}`,
      webExtractActive: backend => `Extrakcia: ${backend}`,
      webCapabilityUnset: 'nenastavené',
      webUseForSearch: 'Použiť na vyhľadávanie',
      webUseForExtract: 'Použiť na extrakciu',
      webUsedForSearch: 'Backend vyhľadávania',
      webUsedForExtract: 'Backend extrakcie',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} teraz spracúva web ${capability}.`,
      failedSelectCapability: provider => `Nepodarilo sa nastaviť ${provider}`,
      loadingModels: 'Načítava sa katalóg modelov...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modely'}`,
      modelInUse: 'Používa sa',
      modelDefault: 'predvolené',
      modelInactiveHint: 'Najprv vyberte tento backend, aby ste zmenili jeho model.',
      modelSelectedTitle: 'Model je vybraný',
      modelSelectedMessage: model => `${model} sa použije na nové relácie.`,
      failedSelectModel: model => `Nepodarilo sa vybrať ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend vykonávania',
        loading: 'Kontrola backendov spúšťania…',
        failedLoad: 'Nepodarilo sa načítať terminálové backendy',
        ready: 'Pripravené',
        needsSetup: 'Vyžaduje nastavenie',
        unavailable: 'Nedostupné',
        inUse: 'Používa sa',
        selectedTitle: 'Backend vybraný',
        selectedMessage: backend => `Terminálové príkazy teraz bežia cez ${backend}. Platí pre nové relácie.`,
        failedSelect: backend => `Nepodarilo sa vybrať ${backend}`,
        needsSetupHint: 'Tento backend môžete vybrať už teraz — príkazy budú zlyhávať, kým sa nastavenie nedokončí.'
      }
    },
    customEndpoints: {
      title: 'Vlastné koncové body',
      delete: 'Odstrániť koncový bod',
      emptyTitle: 'Žiadne vlastné koncové body',
      emptyDesc: 'Nižšie pridajte koncový bod kompatibilný s OpenAI.',
      providerId: 'ID poskytovateľa',
      endpointUrl: 'URL koncového bodu',
      defaultModel: 'Predvolený model',
      apiKey: 'API kľúč',
      useForNewChats: 'Použiť pre nové konverzácie',
      discover: 'Objaviť modely',
      newEndpoint: 'Nový koncový bod'
    },
    computerUse: {
      checking: 'Kontrola stavu používania počítača…',
      installHint: 'Nainštalujte nižšie backend cua-driver na ovládanie tohto počítača.',
      screenRecording: 'Nahrávanie obrazovky',
      driverHealth: 'Stav ovládača',
      ready: 'Používanie počítača je pripravené. Požiadajte agenta, aby zachytil aplikáciu a klikal v nej.'
    },
    uninstall: {
      dangerZone: 'Nebezpečná zóna',
      confirm: 'Potvrdiť odinštalovanie',
      action: 'Odinštalovať OpenAmer',
      guiTitle: 'Odinštalovať iba Chat GUI',
      guiDesc: 'Odstráni túto desktopovú aplikáciu. Agent OpenAmer, vaša konfigurácia a konverzácie zostanú.',
      guiConsequence: 'desktopové Chat GUI (táto aplikácia a jej údaje)',
      liteTitle: 'Odinštalovať GUI + agenta, zachovať moje údaje',
      liteDesc:
        'Odstráni aplikáciu a agenta OpenAmer, ale zachová konfiguráciu, konverzácie a tajné údaje pre budúcu opätovnú inštaláciu.',
      liteConsequence: 'Chat GUI a agenta OpenAmer (konfigurácia, konverzácie a tajné údaje zostanú zachované)',
      fullTitle: 'Odinštalovať všetko',
      fullDesc:
        'Odstráni aplikáciu, agenta a všetky používateľské údaje – konfiguráciu, konverzácie, naplánované úlohy, tajné údaje a protokoly.',
      fullConsequence:
        'VŠETKO – Chat GUI, agenta OpenAmer a všetku vašu konfiguráciu, konverzácie, tajné údaje a protokoly'
    },
    billingUi: {
      threshold: 'Prah',
      thresholdAria: 'Prah automatického dopĺňania',
      reloadTo: 'Doplniť na',
      reloadToAria: 'Cieľová suma automatického doplnenia',
      turnOffQuestion: 'Vypnúť automatické doplnenie?',
      turnOff: 'Vypnúť',
      disable: 'Deaktivovať',
      openVerification: 'Otvoriť overovaciu stránku',
      dismiss: 'Zavrieť',
      waiting: 'Čaká sa na overovací odkaz…',
      verifyToContinue: 'Overte a pokračujte',
      openPortal: 'Otvoriť portál',
      currentPlan: 'Aktuálny plán',
      scheduled: 'Naplánované',
      downgrade: 'Prejsť na nižší plán',
      backToBilling: 'Späť na fakturáciu',
      plans: 'Plány',
      noPlans: 'Momentálne nie sú dostupné žiadne plány na zmenu.',
      tryAgain: 'Skúsiť znova'
    },
    memoryProvider: {
      loadFailed: error => `Nepodarilo sa načítať nastavenia poskytovateľa pamäte: ${error}`,
      retry: 'Skúsiť znova',
      loading: 'Načítavajú sa nastavenia poskytovateľa pamäte...',
      settingsTitle: label => `Nastavenia ${label}`,
      pillSet: label => `${label} nastavené`,
      pillUnset: label => `${label} nie je nastavené`,
      fullConfig: 'Úplná konfigurácia…'
    }
  },
  skills: {
    tabSkills: 'Zručnosti',
    tabToolsets: 'Nástroje',
    tabMcp: 'MCP',
    tabHub: 'Prehľadať Hub',
    all: 'Všetko',
    searchSkills: 'Hľadať zručnosti...',
    searchToolsets: 'Hľadať nástroje...',
    refresh: 'Obnoviť zručnosti',
    refreshing: 'Obnovujú sa zručnosti',
    loading: 'Načítavajú sa schopnosti...',
    noSkillsTitle: 'Nenašli sa žiadne zručnosti',
    noSkillsDesc: 'Skúste širšie vyhľadávanie alebo inú kategóriu.',
    noToolsetsTitle: 'Nenašli sa žiadne sady nástrojov',
    noToolsetsDesc: 'Skúste širší vyhľadávací dotaz.',
    noDescription: 'Bez popisu.',
    configured: 'Nakonfigurované',
    needsKeys: 'Vyžaduje kľúče',
    visionModelHint:
      'Vízia používa konfiguráciu vášho pomocného modelu — model s podporou obrázkov sa vyberá tam, nie tu pre jednotlivých poskytovateľov.',
    visionModelLink: 'Vyberte model pre víziu v Nastaveniach → Modely',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} povolených sád nástrojov`,
    configureToolset: label => `Konfigurovať ${label}`,
    toggleToolset: label => `Prepnúť sadu nástrojov ${label}`,
    skillsLoadFailed: 'Zručnosti sa nepodarilo načítať',
    toolsetsRefreshFailed: 'Sady nástrojov sa nepodarilo obnoviť',
    skillEnabled: 'Zručnosť povolená',
    skillDisabled: 'Zručnosť zakázaná',
    toolsetEnabled: 'Sada nástrojov povolená',
    toolsetDisabled: 'Sada nástrojov zakázaná',
    appliesToNewSessions: name => `${name} platí pre nové relácie.`,
    failedToUpdate: name => `Nepodarilo sa aktualizovať ${name}`,
    sortMostUsed: 'Najpoužívanejšie',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Najpoužívanejšie',
    sortLeastUsedAsc: '↑ Najmenej používané',
    enableAll: 'Povoliť všetko',
    disableAll: 'Vypnúť všetko',
    disableUnused: 'Vypnúť nepoužívané',
    bulkUpdated: count => `Aktualizované ${count} ${count === 1 ? 'položka' : 'položky'} pre nové relácie.`,
    bulkNoChange: 'Nie je čo meniť.',
    usageCount: count => `použité ${count}×`,
    provenance: {
      agent: 'Naučené',
      bundled: 'Vstavané',
      hub: 'Centrum'
    },
    emptyNoneFound: noun => `Nenašli sa žiadne ${noun}`,
    emptyNothingMatches: query => `Nič nezodpovedá „${query}“.`,
    emptyNoneAvailable: noun => `Zatiaľ nie je k dispozícii žiadne ${noun}.`,
    changesApplyNewSessions: 'Zmeny sa uplatnia na nové relácie.',
    skillUpdated: 'Zručnosť aktualizovaná',
    edit: 'Upraviť',
    archive: 'Archivovať',
    skillArchivedTitle: 'Zručnosť archivovaná',
    skillArchivedMessage: 'Obnoviteľné pomocou openamer curator restore.',
    hub: {
      searchPlaceholder: 'Vyhľadať v centre zručností',
      search: 'Hľadať',
      searching: 'Hľadám...',
      connectingHubs: 'Pripájam sa k centrám zručností...',
      connectedHubs: 'Pripojené centrá:',
      featured: 'Odporúčané zručnosti',
      landingHint: 'Vyhľadajte v centre inštalovateľné zručnosti z oficiálneho indexu, GitHubu a komunitných zdrojov.',
      noResults: 'V centre sa nenašli žiadne zodpovedajúce zručnosti.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'výsledok' : 'výsledky'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Časový limit vypršal: ${sources}`,
      installed: 'Nainštalované',
      install: 'Inštalovať',
      installing: 'Inštalovanie...',
      uninstall: 'Odinštalovať',
      uninstalling: 'Odinštalovanie...',
      updateAll: 'Aktualizácia nainštalovaná',
      updating: 'Aktualizuje sa...',
      preview: 'Náhľad',
      scan: 'Skenovať',
      scanning: 'Skenuje sa...',
      close: 'Zavrieť',
      files: 'Súbory',
      noReadme: 'Táto zručnosť nemá náhľad SKILL.md.',
      trust: {
        builtin: 'vstavaná',
        trusted: 'dôveryhodná',
        community: 'komunitná'
      },
      verdictSafe: 'Bezpečné',
      verdictCaution: 'Pozor',
      verdictDangerous: 'Nebezpečné',
      policyAllow: 'Inštalácia povolená',
      policyAsk: 'Pred inštaláciou skontrolujte',
      policyBlock: 'Inštalácia zablokovaná politikou',
      findings: count => `${count} ${count === 1 ? 'zistenie' : 'zistenia'}`,
      noFindings: 'Žiadne bezpečnostné nálezy.',
      installStarted: name => `Inštalácia ${name}...`,
      uninstallStarted: name => `Odinštalácia ${name}...`,
      updateStarted: 'Aktualizujú sa nainštalované zručnosti...',
      actionFailed: 'Akcia so zručnosťou zlyhala',
      actionLog: 'Záznam akcií',
      loadFailed: 'Centrum zručností sa nepodarilo načítať',
      previewFailed: 'Náhľad zručnosti zlyhal',
      scanFailed: 'Bezpečnostná kontrola zlyhala',
      searchFailed: 'Vyhľadávanie v centre zlyhalo'
    },
    tabPlugins: 'Pluginy',
    searchPlugins: 'Hľadať pluginy...',
    pluginsCount: n => `${n} doplnky`,
    pluginsEmptyTitle: 'Žiadne pluginy sa nenašli',
    pluginsEmptyDesc:
      'Nainštalujte jeden z Git repozitára vyššie — pluginy agenta zostávajú neaktívne, kým ich nezapnete.',
    pluginsNoMatch: 'Žiadny plugin neodpovedá tomuto hľadaniu',
    pluginsLoadFailed: 'Nepodarilo sa načítať pluginy',
    pluginsInstall: 'Nainštalovať',
    pluginsInstallOk: name => `Plugin "${name}" nainštalovaný`,
    pluginsInstallFailed: 'Inštalácia zlyhala',
    pluginsInstallPlaceholder: 'majiteľ/repo alebo https://github.com/majiteľ/repo',
    pluginsRescan: 'Rescanovať',
    pluginsRescanFailed: 'Rescan zlyhal',
    pluginsStatusDisabled: 'vypnuté',
    pluginsStatusEnabled: 'zapnuté',
    pluginsSearchFailed: 'Hľadanie na GitHub zlyhalo',
    pluginsDiscoverAction: query => `Hľadať na GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repozitáre ${n} s témou openamer-plugin pre "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Na GitHub pre "${query}" nič nie je — hľadanie nachádza len repozitáre s témou openamer-plugin a neautentifikované hľadanie na GitHub má limit rýchlosti. Namiesto toho nainštalujte presný majiteľ/repo vyššie.`,
    pluginsStatusInactive: 'neaktívny',
    pluginsToggleFailed: 'Nepodarilo sa zmeniť stav pluginu'
  },
  starmap: {
    title: 'Graf pamäte',
    subtitle: (nodes, clusters) => `${nodes} zručností naprieč ${clusters} kategóriami`,
    close: 'Zavrieť graf pamäte',
    refresh: 'Obnoviť',
    memory: 'Pamäť',
    filterAll: 'Všetko',
    filterUsed: 'Použité',
    filterLearned: 'Naučené',
    viewGraph: 'Graf',
    loadFailed: 'Nepodarilo sa načítať graf pamäte',
    loading: 'Načítava sa…',
    emptyTitle: 'Zatiaľ nič naučené',
    emptyDesc: 'Keď OpenAmer vytvára zručnosti a pamäte pre vašu prácu, zobrazia sa tu.',
    share: 'Zdieľať mapu',
    shareHint:
      'Skopírujte kód na zdieľanie tejto mapy alebo vložte kód na načítanie. Obsahuje iba rozloženie, nie vašu pamäť ani text zručností.',
    shareTitle: 'Import / export mapy',
    sharePlaceholder: 'Vložte kód mapy…',
    copy: 'Kopírovať kód mapy',
    copied: 'Skopírované!',
    importMap: 'Importovať mapu',
    importBtn: 'Načítať',
    importEmpty: 'Vložte kód mapy na načítanie.',
    importSuccess: nodes => `Načítaná mapa s ${nodes} ${nodes === 1 ? 'uzol' : 'uzly'}.`,
    importedBadge: 'importovaná mapa',
    resetToMine: 'Späť na moju mapu'
  },
  agents: {
    close: 'Zavrieť agentov',
    title: 'Strom podagentov',
    subtitle: 'Živá aktivita podagentov v aktuálnom kole.',
    emptyTitle: 'Žiadni aktívni podagenti',
    emptyDesc: 'Keď kolo deleguje prácu, podriadení agenti tu priebežne zobrazujú svoj postup.',
    running: 'Beží',
    failed: 'Zlyhalo',
    done: 'Hotovo',
    streaming: 'Streamovanie',
    files: 'Súbory',
    moreFiles: count => `+${count} ďalších súborov`,
    delegation: index => `Delegácia ${index}`,
    workers: count => `${count} pracovníkov`,
    workersActive: count => `${count} aktívnych`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktívnych`,
    failedCount: count => `${count} neúspešných`,
    toolsCount: count => `${count} nástrojov`,
    filesCount: count => `${count} súborov`,
    updatedAgo: age => `aktualizované ${age}`,
    ageNow: 'teraz',
    ageSeconds: seconds => `${seconds} s predtým`,
    ageMinutes: minutes => `${minutes} min predtým`,
    ageHours: hours => `${hours} h predtým`,
    ageDays: days => `${days} d predtým`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} m ${seconds} s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Zavrieť centrum príkazov',
    paletteTitle: 'Paleta príkazov',
    back: 'Späť',
    searchPlaceholder: 'Hľadať sessiony, zobrazenia a akcie',
    goTo: 'Prejsť na',
    goToSession: 'Prejsť na reláciu',
    branches: 'Vetvy',
    commands: 'Príkazy',
    startInBranch: branch => `Nová konverzácia v ${branch}`,
    commandCenter: 'Centrum príkazov',
    appearance: 'Vzhľad',
    settings: 'Nastavenia',
    changeTheme: 'Zmeniť tému',
    changeColorMode: 'Zmeniť farebný režim…',
    pets: {
      title: 'Zvieratká',
      placeholder: 'Hľadať zvieratká…',
      loading: 'Načítava sa galéria petdex…',
      error: 'Nepodarilo sa pripojiť ku galérii petdex.',
      staleBackend: 'Reštartujte OpenAmer, aby ste mohli používať zvieratká — backend je starší ako táto funkcia.',
      empty: 'Nenašli sa žiadne zvieratká.',
      turnOff: 'Vypnúť',
      turnOn: 'Zapnúť',
      installed: 'Nainštalované',
      generatedTag: 'Vygenerované',
      adoptFailed: 'Toho maznáčika sa nepodarilo prijať.',
      toggleFailed: 'Maznáčika sa nepodarilo prepnúť.',
      noneAvailable: 'Nie sú dostupné žiadne maznáčiky — vyberte jeden nižšie na inštaláciu.'
    },
    generatePet: {
      title: 'Vygenerovať maznáčika',
      placeholder: 'Opíšte maznáčika na vygenerovanie…',
      promptHint: 'Napíšte opis, potom stlačte Enter pre návrh štyroch vzhľadov.',
      readyHint: 'Stlačte Enter pre návrh štyroch vzhľadov podľa opisu.',
      generate: 'Vygenerovať',
      generating: 'Generuje sa…',
      retry: 'Skúsiť znova',
      hatch: 'Vyliahnuť',
      spawning: 'Vytvára sa…',
      hatching: 'Vyliahnutie maznáčika…',
      hatchingSub: 'Oživuje sa…',
      hatched: 'Vyliahol sa!',
      hatchRow: (_state, done, total) => `Kreslím snímku ${done} z ${total}…`,
      hatchComposing: 'Skladá sa…',
      hatchSaving: 'Už takmer hotovo…',
      namePlaceholder: 'Pomenujte maznáčika',
      staleBackend: 'Aktualizujte OpenAmer, aby ste mohli generovať maznáčiky.',
      backgroundHint: 'Toto môžete zavrieť — OpenAmer vás upozorní, keď to bude hotové.',
      slowProviderHint: 'Toto môže trvať niekoľko minút',
      remix: 'Predelávka',
      remixConfirmTitle: 'Remixovať tento vzhľad?',
      remixConfirmBody:
        'Toto vygeneruje novú sadu návrhov s využitím tohto ako východiskového bodu. Môže to trvať niekoľko minút.',
      genericError: 'Generovanie zlyhalo — skúste znova alebo vyberte návrh.',
      referenceImageTooLarge: 'Referenčný obrázok je príliš veľký. Použite taký do 16 MB.',
      referenceImageInvalid: 'Referenčný obrázok sa nepodarilo prečítať. Skúste PNG, JPG, WebP alebo GIF.',
      adopt: 'Adoptovať',
      startOver: 'Začať odznova'
    },
    installTheme: {
      title: 'Inštalovať tému…',
      pageTitle: 'Inštalovať tému',
      placeholder: 'Hľadať v VS Code Marketplace...',
      loading: 'Hľadanie v Marketplace...',
      error: 'Marketplace nie je dostupný.',
      empty: 'Žiadne zodpovedajúce témy.',
      install: 'Inštalovať',
      installing: 'Inštaluje sa...',
      installed: 'Inštalované',
      installs: count => `${count} inštalácií`
    },
    settingsFields: 'Polia nastavení',
    mcpServers: 'MCP servery',
    archivedChats: 'Archivované chaty',
    sections: {
      maintenance: 'Údržba',
      sessions: 'Relácie',
      system: 'Systém',
      usage: 'Využitie'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, zálohy, kurátor a pamäťové údaje',
      sessions: 'Vyhľadávanie a správa relácií',
      system: 'Stav, protokoly a systémové akcie',
      usage: 'Tokeny, náklady a aktivita zručností v čase'
    },
    nav: {
      newChat: {
        title: 'Nová relácia',
        detail: 'Začať novú reláciu'
      },
      settings: {
        title: 'Nastavenia',
        detail: 'Konfigurácia OpenAmer desktop'
      },
      skills: {
        title: 'Schopnosti',
        detail: 'Zručnosti, nástroje a servery MCP'
      },
      messaging: {
        title: 'Správy',
        detail: 'Nastaviť Telegram, Slack, Discord a ďalšie'
      },
      artifacts: {
        title: 'Artefakty',
        detail: 'Prehliadať vygenerované výstupy'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel relácií',
        detail: 'Vyhľadávanie, pripnutie a správa relácií'
      },
      system: {
        title: 'Systémový panel',
        detail: 'Stav brány, protokoly, reštart/aktualizácia'
      },
      usage: {
        title: 'Panel využitia',
        detail: 'Tokeny, náklady a aktivita zručností'
      }
    },
    providerNavigate: 'Navigovať',
    providerSessions: 'Relácie',
    refresh: 'Obnoviť',
    refreshing: 'Obnovuje sa...',
    noResults: 'Nenašli sa žiadne zodpovedajúce výsledky.',
    pinSession: 'Pripnúť reláciu',
    unpinSession: 'Odopnúť reláciu',
    exportSession: 'Exportovať reláciu',
    deleteSession: 'Odstrániť reláciu',
    noSessions: 'Zatiaľ žiadne relácie.',
    gatewayRunning: 'Brána správ beží',
    gatewayStopped: 'Brána správ je zastavená',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktívne relácie ${count}`,
    restartGateway: 'Reštartovať bránu',
    gatewayRestartFailed: 'Reštart brány zlyhal.',
    updateOpenAmer: 'Aktualizovať OpenAmer',
    actionRunning: 'beží',
    actionDone: 'hotovo',
    actionFailed: 'zlyhalo',
    actionStartedWaiting: 'Akcia spustená, čaká sa na stav...',
    loadingStatus: 'Načítava sa stav...',
    recentLogs: 'Nedávne záznamy',
    noLogs: 'Zatiaľ nie sú načítané žiadne záznamy.',
    days: count => `${count}d`,
    statSessions: 'Relácie',
    statApiCalls: 'Volania API',
    statTokens: 'Tokeny v/výstup',
    statCost: 'Odhad. náklady',
    actualCost: cost => `skutočné ${cost}`,
    loadingUsage: 'Načítava sa využitie...',
    noUsage: period => `Žiadne použitie za posledných ${period} dní.`,
    retry: 'Zopakovať',
    dailyTokens: 'Denné tokeny',
    input: 'vstup',
    output: 'výstup',
    noDailyActivity: 'Žiadna denná aktivita.',
    topModels: 'Najlepšie modely',
    noModelUsage: 'Zatiaľ žiadne použitie modelov.',
    topSkills: 'Najlepšie zručnosti',
    noSkillActivity: 'Zatiaľ žiadna aktivita zručností.',
    actions: count => `${count} akcií`,
    logFile: 'Logovací súbor',
    logLevel: 'Úroveň',
    logSearchPlaceholder: 'Filtrovať riadky logov...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Spustiť kontrolu',
      doctorDesc: 'Kontrola inštalácie, konfigurácie a poskytovateľov',
      securityAudit: 'Audit bezpečnosti',
      securityAuditDesc: 'Skenovanie konfigurácie a zručností na rizikové nastavenia',
      backup: 'Vytvoriť zálohu',
      backupDesc: 'Zipovať konfiguráciu, pamäte, zručnosti a relácie',
      debugShare: 'Zdieľať debug',
      debugShareDesc: 'Nahrať anonymizovanú reportáž + logy, získať odkazy na zdieľanie (automaticky sa vymažú o 6 h)',
      debugShareRunning: 'Nahravanie debug reportu...',
      debugShareLinks: 'Odkazy na zdieľanie',
      debugShareFailed: 'Zlyhalo zdieľanie ladenia',
      copyLink: 'Kopírovať odkaz',
      linkCopied: 'Odkaz skopírovaný',
      curator: 'Kurátor zručností',
      curatorDesc: 'Kontrola na pozadí, ktorá archivuje zastarané zručnosti vytvorené agentom',
      curatorPaused: 'Pozastavené',
      curatorActive: 'Aktívne',
      curatorDisabled: 'Vypnuté',
      curatorLastRun: when => `Posledné spustenie ${when}`,
      curatorNeverRan: 'Nikdy nespustené',
      pause: 'Pozastaviť',
      resume: 'Pokračovať',
      runNow: 'Spustiť teraz',
      memoryData: 'Údaje pamäte',
      memoryDataDesc: 'Vstavané pamäťové súbory vkladané do každej relácie',
      memoryProvider: name => `Aktívny poskytovateľ: ${name}`,
      builtinMemory: 'vstavané',
      memoryFile: 'Pamäť agenta (MEMORY.md)',
      userFile: 'Používateľský profil (USER.md)',
      bytes: size => size,
      empty: 'prázdne',
      resetMemory: 'Resetovať pamäť',
      resetUser: 'Resetovať profil',
      resetAll: 'Resetovať oboje',
      resetConfirm: target => `Odstrániť ${target}? Toto sa nedá vrátiť.`,
      resetDone: files => `Odstránené ${files}.`,
      resetFailed: 'Resetovanie pamäte zlyhalo',
      actionStarted: name => `${name} spustené — sledujem log...`,
      actionFailed: name => `${name} sa nepodarilo spustiť`,
      running: 'Beží...',
      viewLog: 'Záznam akcií'
    }
  },
  messaging: {
    search: 'Hľadať v správach...',
    loading: 'Načítavajú sa platformy správ...',
    loadFailed: 'Platformy správ sa nepodarilo načítať',
    states: {
      connected: 'Pripojené',
      connecting: 'Pripája sa',
      disabled: 'Vypnuté',
      fatal: 'Chyba',
      gateway_stopped: 'Brána správ je zastavená',
      not_configured: 'Vyžaduje nastavenie',
      pending_restart: 'Vyžaduje reštart',
      retrying: 'Skúša sa znova',
      startup_failed: 'Spustenie zlyhalo'
    },
    unknown: 'Neznáme',
    hintPendingRestart: 'Reštartujte bránu na stavovom riadku, aby sa zmena použila.',
    hintGatewayStopped: 'Spustite bránu na stavovom riadku, aby ste sa pripojili.',
    credentialsSet: 'Prihlasovacie údaje nastavené',
    needsSetup: 'Vyžaduje nastavenie',
    gatewayStopped: 'Brána správ zastavená',
    getCredentials: 'Získajte svoje prihlasovacie údaje',
    openSetupGuide: 'Otvoriť sprievodcu nastavením',
    required: 'Povinné',
    recommended: 'Odporúčané',
    advanced: count => `Pokročilé (${count})`,
    noTokenNeeded:
      'Táto platforma tu nepotrebuje token. Použite sprievodcu nastavením vyššie a potom ju povoľte nižšie.',
    enabled: 'Povolené',
    disabled: 'Zakázané',
    unsavedChanges: 'Neuložené zmeny',
    saving: 'Ukladá sa...',
    saveChanges: 'Uložiť zmeny',
    saved: 'Uložené',
    replaceValue: 'Nahradiť aktuálnu hodnotu',
    openDocs: 'Otvoriť dokumentáciu',
    clearField: key => `Vymazať ${key}`,
    enableAria: name => `Povoliť ${name}`,
    disableAria: name => `Zakázať ${name}`,
    platformEnabled: name => `${name} povolené`,
    platformDisabled: name => `${name} zakázané`,
    restartToApply: 'Táto zmena začne platiť po reštarte brány.',
    setupSaved: name => `${name} nastavenie uložené`,
    restartToReconnect: 'Nové prihlasovacie údaje začnú platiť po reštarte brány.',
    keyCleared: key => `${key} vymazané`,
    setupUpdated: name => `${name} nastavenie bolo aktualizované.`,
    failedUpdate: name => `Nepodarilo sa aktualizovať ${name}`,
    failedSave: name => `Nepodarilo sa uložiť ${name}`,
    failedClear: key => `Nepodarilo sa vymazať ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Vytvorte bota pomocou @BotFather a vložte token, ktorý dostanete.',
        placeholder: 'Vložte token Telegram bota'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Povolené ID používateľov Telegramu',
        help: 'Odporúčané. Číselné ID oddelené čiarkami z @userinfobot. Bez toho môže vášmu botovi napísať ktokoľvek.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Potrebné len v sieťach, kde je Telegram zablokovaný.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Vytvorte aplikáciu v Discord Developer Portal, pridajte bota a vložte jeho token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Povolené ID používateľov Discordu',
        help: 'Odporúčané. ID používateľov Discordu oddelené čiarkami.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Štýl odpovede',
        help: 'prvé, všetko alebo vypnuté.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Povoliť všetkých používateľov Discord',
        help: 'Iba pre vývoj. Ak je zapnuté, ktokoľvek môže botovi poslať priamu správu bez zoznamu povolených.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID domovského kanála',
        help: 'Kanál, kam bot posiela proaktívne správy (výstup cronu, pripomienky).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Názov domovského kanála',
        help: 'Zobrazovaný názov domovského kanála v logoch a vo výstupe stavu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Povoliť všetkých používateľov iMessage',
        help: 'Ak je zapnuté, preskočí zoznam povolených BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Povoliť všetkých používateľov Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Domovský kanál'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Povoliť všetkých používateľov QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Domovský kanál QQ',
        help: 'Predvolený kanál alebo skupina na doručovanie cez cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Názov domovského kanála QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bota Slack',
        help: 'Po nainštalovaní aplikácie Slack použite token bota z časti OAuth a povolenia.',
        placeholder: 'Vložte token bota Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikácie Slack',
        help: 'Použite token na úrovni aplikácie potrebný pre režim Socket.',
        placeholder: 'Vložte token aplikácie Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Povolené ID používateľov Slack',
        help: 'Odporúčané. ID používateľov Slack oddelené čiarkou.'
      },
      MATTERMOST_URL: {
        label: 'URL servera',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Povolené ID používateľov',
        help: 'Odporúčané. ID používateľov Mattermost oddelené čiarkou.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL domovského servera',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Prístupový token'
      },
      MATRIX_USER_ID: {
        label: 'ID používateľa bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Povolené ID používateľov Matrix',
        help: 'Odporúčané. ID používateľov oddelené čiarkou vo formáte @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL mosta Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL spusteného REST mosta signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefónne číslo',
        help: 'Číslo zaregistrované vo vašom moste signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Povolení používatelia Signalu',
        help: 'Odporúčané. Identifikátory Signalu oddelené čiarkami.'
      },
      WHATSAPP_ENABLED: {
        label: 'Povoliť most WhatsApp',
        help: 'Nastavuje sa automaticky prepínačom nižšie. Nechajte bez zmeny, ak si nie ste istí, že to potrebujete.'
      },
      WHATSAPP_MODE: {
        label: 'Režim mosta'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Povolení používatelia WhatsAppu',
        help: 'Odporúčané. Telefónne čísla alebo WhatsApp ID oddelené čiarkami.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Hľadať webhooky...',
    loading: 'Načítavajú sa webhooky...',
    loadFailed: 'Webhooky sa nepodarilo načítať',
    subscriptions: (count: number) => `Predplatné (${count})`,
    hint: 'Zmeny odberov sa načítajú za behu, keď je prijímač spustený. Zakázané odbery odmietajú prichádzajúce udalosti.',
    empty: 'Zatiaľ žiadne odbery webhookov.',
    disabledTitle: 'Prijímač webhookov je zakázaný',
    disabledBody:
      'Webhooky sú samostatná platforma brány. Povoľte ich tu na prijímanie prichádzajúcich HTTP udalostí; chatové kanály sú potrebné len vtedy, keď odber doručuje do Telegramu, Discordu, Slacku alebo iného kanála.',
    enable: 'Povoliť webhooky',
    enabling: 'Povoľuje sa...',
    enabled: (name: string) => `Povolené: "${name}"`,
    disabled: (name: string) => `Zakázané: "${name}"`,
    enableRow: 'Povoliť',
    disableRow: 'Vypnúť',
    delete: 'Odstrániť',
    deleting: 'Odstraňuje sa...',
    deleted: 'Webhook bol odstránený',
    deleteTitle: 'Odstrániť webhook',
    deleteDescPrefix: 'Týmto natrvalo odstránite ',
    deleteDescSuffix: '. Toto sa nedá vrátiť.',
    deleteFailed: (name: string) => `Nepodarilo sa odstrániť "${name}"`,
    toggleFailed: (name: string) => `Nepodarilo sa aktualizovať "${name}"`,
    newSubscription: 'Nová subskripcia',
    restarting: 'Brána sa reštartuje...',
    restartNeeded: 'Webhooky sú zapnuté, ale bránu treba ešte reštartovať, aby sa prijímač mohol spustiť.',
    restartGateway: 'Reštartovať bránu',
    restartingGateway: 'Reštartuje sa...',
    restartFailed: (detail: string) => `Reštart brány zlyhal${detail}`,
    enabledRestarting: 'Webhooky zapnuté; brána sa reštartuje...',
    all: '(všetky)',
    deliverOnly: 'iba doručiť',
    createdTitle: 'Subskripcia vytvorená',
    createdSecretHint: 'Skopírujte tajný kľúč teraz — zobrazí sa len raz.',
    webhookUrl: 'URL webhooku',
    secretOnce: 'Tajný kľúč (zobrazí sa raz)',
    done: 'Hotovo',
    fieldName: 'Názov',
    fieldNamePlaceholder: 'napr. github-push',
    fieldDescription: 'Popis',
    fieldDescriptionPlaceholder: 'Čo tento webhook robí (voliteľné)',
    fieldEvents: 'Udalosti',
    fieldEventsPlaceholder: 'oddelené čiarkou, nechajte prázdne pre všetky',
    fieldSkills: 'Zručnosti',
    fieldSkillsPlaceholder: 'názvy zručností oddelené čiarkou (voliteľné)',
    fieldDeliver: 'Doručiť do',
    fieldDeliverOnly: 'Doručiť iba payload',
    fieldPrompt: 'Výzva',
    fieldPromptPlaceholder: 'Pokyny pre agenta pri spustení webhooku (voliteľné)',
    nameRequired: 'Názov je povinný',
    create: 'Vytvoriť',
    creating: 'Vytvára sa...',
    created: 'Vytvorené',
    createFailed: (detail: string) => `Vytvorenie zlyhalo: ${detail}`,
    copy: 'Kopírovať',
    deliverOptions: {
      log: 'Záznam',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Komentár na GitHube'
    }
  },
  profiles: {
    close: 'Zavrieť profily',
    nameHint: 'Malé písmená, číslice, pomlčky a podčiarkovníky. Musí začínať písmenom alebo číslicou.',
    title: 'Profily',
    count: count => `${count} ${count === 1 ? 'profil' : 'profily'}`,
    search: 'Hľadať profily...',
    loading: 'Načítavanie profilov...',
    newProfile: 'Nový profil',
    allProfiles: 'Všetky profily',
    showAllProfiles: 'Zobraziť všetky profily',
    switchToProfile: name => `Prepnúť na ${name}`,
    manageProfiles: 'Spravovať profily…',
    actionsFor: name => `Akcie pre ${name}`,
    color: 'Farba…',
    colorFor: name => `Farba pre ${name}`,
    setColor: color => `Nastaviť farbu ${color}`,
    autoColor: 'Automaticky',
    noProfiles: 'Zatiaľ žiadne profily.',
    selectPrompt: 'Vyberte profil na zobrazenie podrobností.',
    refresh: 'Obnoviť profily',
    refreshing: 'Obnovujú sa profily',
    default: 'predvolené',
    skills: count => `${count} ${count === 1 ? 'zručnosť' : 'zručnosti'}`,
    env: 'prostredie',
    defaultBadge: 'Predvolené',
    rename: 'Premenovať',
    renameMenu: 'Premenovať…',
    editSoul: 'Upraviť SOUL.md…',
    copySetup: 'Kopírovať nastavenie',
    copying: 'Kopíruje sa...',
    modelLabel: 'Model',
    skillsLabel: 'Zručnosti',
    notSet: 'Nenastavené',
    soulDesc: 'Systémový prompt a pokyny pre personu zabudované do tohto profilu.',
    soulOptional: 'voliteľné',
    soulPlaceholder: mode => `Systémový prompt / persona pre tento profil.
Nechajte prázdne, aby sa zachovalo predvolené ${mode}.`,
    soulPlaceholderCloned: 'klonované',
    soulPlaceholderEmpty: 'prázdne',
    unsavedChanges: 'Neuložené zmeny',
    loadingSoul: 'Načítava sa SOUL.md...',
    emptySoul: 'Prázdny SOUL.md — začnite písať personu...',
    saving: 'Ukladá sa...',
    saveSoul: 'Uložiť SOUL.md',
    deleteTitle: 'Odstrániť profil?',
    deleteDescPrefix: 'Týmto sa odstráni ',
    deleteDescMid: ' a odstráni sa jeho ',
    deleteDescSuffix: ' adresár. Toto sa nedá vrátiť.',
    deleting: 'Odstraňuje sa...',
    createDesc: 'Profily sú nezávislé prostredia OpenAmer: samostatná konfigurácia, zručnosti a SOUL.md.',
    nameLabel: 'Názov',
    cloneFrom: 'Klonovať z',
    cloneFromNone: 'Žiadny (prázdny)',
    cloneFromDesc: 'Skopíruje konfiguráciu, zručnosti a SOUL.md z vybraného zdrojového profilu.',
    cloneFromDefault: 'Klonovať z predvoleného',
    cloneFromDefaultDesc: 'Skopírovať konfiguráciu, zručnosti a SOUL.md z predvoleného profilu.',
    invalidName: hint => `Neplatný názov. ${hint}`,
    nameRequired: 'Názov je povinný.',
    creating: 'Vytvára sa...',
    createAction: 'Vytvoriť profil',
    renameTitle: 'Premenovať profil',
    renameDescPrefix: 'Premenovanie aktualizuje adresár profilu a všetky obalové skripty v ',
    renameDescSuffix: '.',
    newNameLabel: 'Nový názov',
    renaming: 'Premenúva sa...',
    created: 'Profil bol vytvorený',
    renamed: 'Profil bol premenovaný',
    deleted: 'Profil bol odstránený',
    setupCopied: 'Príkaz na nastavenie bol skopírovaný',
    soulSaved: 'SOUL.md bol uložený',
    failedLoad: 'Nepodarilo sa načítať profily',
    failedDelete: 'Nepodarilo sa odstrániť profil',
    failedCopy: 'Nepodarilo sa skopírovať príkaz na nastavenie',
    failedLoadSoul: 'Nepodarilo sa načítať SOUL.md',
    failedSaveSoul: 'Nepodarilo sa uložiť SOUL.md',
    failedCreate: 'Nepodarilo sa vytvoriť profil',
    failedRename: 'Nepodarilo sa premenovať profil'
  },
  cron: {
    close: 'Zavrieť cron',
    title: 'Naplánované úlohy',
    count: count => `${count} ${count === 1 ? 'úloha' : 'úlohy'}`,
    search: 'Hľadať úlohy cronu...',
    loading: 'Načítavajú sa cron úlohy...',
    states: {
      enabled: 'zapnuté',
      scheduled: 'naplánované',
      running: 'beží',
      paused: 'pozastavené',
      disabled: 'vypnuté',
      error: 'chyba',
      completed: 'dokončené'
    },
    deliveryLabels: {
      local: 'Tento počítač',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Denne',
      weekdays: 'V pracovné dni',
      weekly: 'Týždenne',
      monthly: 'Mesačne',
      hourly: 'Každú hodinu',
      'every-15-minutes': 'Každých 15 minút',
      custom: 'Vlastné'
    },
    scheduleHints: {
      daily: 'Každý deň o 9:00',
      weekdays: 'Pondelok až piatok o 9:00',
      weekly: 'Každý pondelok o 9:00',
      monthly: 'Prvý deň každého mesiaca o 9:00',
      hourly: 'Na začiatku každej hodiny',
      'every-15-minutes': 'Každých 15 minút',
      custom: 'Syntax Cronu alebo prirodzený jazyk'
    },
    days: {
      '0': 'Nedeľa',
      '1': 'Pondelok',
      '2': 'Utorok',
      '3': 'Streda',
      '4': 'Štvrtok',
      '5': 'Piatok',
      '6': 'Sobota',
      '7': 'Nedeľa'
    },
    dayFallback: value => `deň ${value}`,
    everyDayAt: time => `Každý deň o ${time}`,
    weekdaysAt: time => `V pracovné dni o ${time}`,
    everyDayOfWeekAt: (day, time) => `Každých ${day} o ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mesačne v deň ${dayOfMonth} o ${time}`,
    topOfHour: 'Na začiatku každej hodiny',
    everyHourAt: minute => `Každú hodinu o :${minute}`,
    newCron: 'Nový cron',
    emptyDescNew:
      'Naplánujte výzvu, ktorá sa spustí podľa cronového výrazu. OpenAmer ju spustí a výsledky doručí na vami zvolený cieľ.',
    emptyDescSearch: 'Skúste širší vyhľadávací dotaz.',
    emptyTitleNew: 'Zatiaľ žiadne naplánované úlohy',
    emptyTitleSearch: 'Žiadne zhody',
    last: 'Posledné:',
    next: 'Ďalšie:',
    noRuns: 'Zatiaľ žiadne spustenia',
    manage: 'Spravovať',
    showRuns: 'Zobraziť spustenia',
    hideRuns: 'Skryť spustenia',
    runHistory: 'História spustení',
    actionsFor: title => `Akcie pre ${title}`,
    actionsTitle: 'Akcie cronovej úlohy',
    resume: 'Obnoviť cron',
    pause: 'Pozastaviť cron',
    resumeTitle: 'Pokračovať',
    pauseTitle: 'Pozastaviť',
    triggerNow: 'Spustiť teraz',
    edit: 'Upraviť cron',
    deleteTitle: 'Odstrániť úlohu cron?',
    deleteDescPrefix: 'Týmto sa odstráni ',
    deleteDescSuffix: ' natrvalo. Spúšťanie sa okamžite zastaví.',
    deleting: 'Odstraňuje sa...',
    resumed: 'Cron pokračuje',
    paused: 'Cron pozastavený',
    triggered: 'Cron spustený',
    deleted: 'Cron odstránený',
    created: 'Cron vytvorený',
    updated: 'Cron aktualizovaný',
    failedLoad: 'Nepodarilo sa načítať úlohy cron',
    failedUpdate: 'Nepodarilo sa aktualizovať úlohu cron',
    failedTrigger: 'Nepodarilo sa spustiť úlohu cron',
    failedDelete: 'Nepodarilo sa odstrániť úlohu cron',
    failedSave: 'Nepodarilo sa uložiť úlohu cron',
    editTitle: 'Upraviť cronovú úlohu',
    createTitle: 'Nová cronová úloha',
    editDesc: 'Aktualizujte harmonogram, prompt alebo cieľ doručenia. Zmeny sa uplatnia pri ďalšom spustení.',
    createDesc:
      'Naplánujte prompt na automatické spustenie. Použite syntax cron alebo prirodzenú frázu, napríklad "každých 15 minút".',
    nameLabel: 'Názov',
    namePlaceholder: 'Ranný briefing',
    promptLabel: 'Výzva',
    promptPlaceholder: 'Zhrňte moje neprečítané vlákna v Slacku a pošlite mi e-mailom najlepších 5...',
    frequencyLabel: 'Frekvencia',
    deliverLabel: 'Doručiť do',
    deliverNeedsHomeChannel: 'najprv nastavte domovský kanál',
    modelLabel: 'Model',
    modelDefault: 'Predvolené (globálny model)',
    customScheduleLabel: 'Vlastný harmonogram',
    customPlaceholder: '0 9 * * * alebo v pracovné dni o 9:00',
    customHint: 'Výraz cron alebo frázy, napríklad "každú hodinu" alebo "v pracovné dni o 9:00".',
    optional: 'Voliteľné',
    promptRequired: 'Prompt je povinný.',
    promptScheduleRequired: 'Prompt a harmonogram sú povinné.',
    scheduleRequired: 'Harmonogram je povinný.',
    scriptOnlyEditHint: 'Iba skriptová úloha (bez AI promptu). ID úlohy:',
    saveChanges: 'Uložiť zmeny',
    createAction: 'Vytvoriť cron',
    tabs: {
      jobs: 'Úlohy',
      blueprints: 'Šablóny'
    },
    blueprints: {
      tab: 'Šablóny',
      startFrom: 'Začať od',
      custom: 'Vlastné',
      subtitle: 'Hotové automatizácie',
      dialogDesc: 'Vyplňte podrobnosti a naplánujte to.',
      scheduleIt: 'Naplánovať',
      scheduling: 'Plánovanie...',
      scheduled: 'Šablóna naplánovaná',
      loading: 'Načítavanie šablón...',
      failedLoad: 'Nepodarilo sa načítať šablóny',
      emptyTitle: 'Nie sú dostupné žiadne šablóny',
      emptyDesc: 'Na tomto backende nie sú dostupné žiadne šablóny automatizácií.'
    },
    runOk: 'Dobre',
    runFailed: 'Zlyhalo'
  },
  artifacts: {
    search: 'Hľadať artefakty...',
    refresh: 'Obnoviť artefakty',
    refreshing: 'Obnovovanie artefaktov',
    indexing: 'Indexovanie nedávnych artefaktov relácie',
    tabAll: 'Všetko',
    tabImages: 'Obrázky',
    tabFiles: 'Súbory',
    tabLinks: 'Odkazy',
    noArtifactsTitle: 'Žiadne artefakty nenšli',
    noArtifactsDesc: 'Vygenerované obrázky a súbory sa tu zobrazia počas sessionov.',
    failedLoad: 'Artefakty sa nepodarilo načítať',
    openFailed: 'Otvorenie zlyhalo',
    itemsImage: 'obrázky',
    itemsLink: 'odkazy',
    itemsFile: 'súbory',
    itemsGeneric: 'položky',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} z ${total}`,
    goToPage: (itemLabel, page) => `Prejsť na ${itemLabel} stránku ${page}`,
    colTitleLink: 'Názov odkazu',
    colTitleFile: 'Názov',
    colTitleDefault: 'Názov / meno',
    colLocationLink: 'URL',
    colLocationFile: 'Cesta',
    colLocationDefault: 'Umiestnenie',
    colSession: 'Relácia',
    kindImage: 'obrázok',
    kindFile: 'súbor',
    kindLink: 'odkaz',
    chat: 'Rozhovor',
    copyUrl: 'Kopírovať URL',
    copyPath: 'Kopírovať cestu'
  },
  sidebar: {
    nav: {
      'new-session': 'Nová relácia',
      skills: 'Schopnosti',
      messaging: 'Správy',
      artifacts: 'Artefakty'
    },
    searchAria: 'Hľadať relácie',
    searchPlaceholder: 'Hľadať relácie…',
    clearSearch: 'Vymazať vyhľadávanie',
    noMatch: query => `Žiadne sessiony nezodpovedajú „${query}“.`,
    results: 'Výsledky',
    pinned: 'Koločované',
    sessions: 'Sessiony',
    cronJobs: 'Cron úlohy',
    groupAriaGrouped: 'Zobrazovať sessiony ako jeden zoznam',
    groupAriaUngrouped: 'K gruppovať sessiony podľa pracovného priestoru',
    showProjects: 'Zobraziť projekty',
    showSessions: 'Zobraziť relácie',
    groupTitleGrouped: 'Zrušiť zoskupenie relácií',
    groupTitleUngrouped: 'Zoskupiť podľa pracovného priestoru',
    allPinned: 'Všetko je tu pripnuté. Odopnutím rozhovoru ho zobrazíte medzi nedávnymi.',
    shiftClickHint: 'Shift-kliknutím na rozhovor ho pripnete',
    noWorkspace: 'Žiadny pracovný priestor',
    noProject: 'Žiadny projekt',
    projectEmpty: 'Zatiaľ žiadne relácie',
    noSessions: 'Zatiaľ žiadne relácie',
    projects: {
      sectionLabel: 'Projekty',
      newButton: 'Nový projekt',
      createTitle: 'Nový projekt',
      createDesc: 'Pomenujte pracovný priestor a pridajte jeden alebo viac priečinkov.',
      renameTitle: 'Premenovať projekt',
      addFolderTitle: 'Pridať priečinok',
      namePlaceholder: 'napr. Skunkworks',
      foldersLabel: 'Priečinky',
      ideaLabel: 'Nápad',
      ideaPlaceholder: 'O čom je tento projekt? (uloží sa do IDEA.md)',
      ideaGenerate: 'Vygenerovať nápad',
      ideaGenerating: 'Generuje sa…',
      ideaShuffle: 'Zamiešať šablóny',
      noFolders: 'Zatiaľ nie sú pridané žiadne priečinky.',
      addFolder: 'Pridať priečinok',
      primaryBadge: 'primárny',
      removeFolder: 'Odstrániť',
      create: 'Vytvoriť',
      menu: 'Akcie projektu',
      menuRename: 'Premenovať',
      menuAppearance: 'Vzhľad',
      noColor: 'Bez farby',
      menuAddFolder: 'Pridať priečinok',
      menuSetActive: 'Nastaviť ako aktívny',
      menuDelete: 'Odstrániť',
      reveal: 'Zobraziť v priečinku',
      copyPath: 'Kopírovať cestu',
      removeFromSidebar: 'Skryť z postranného panela',
      createFailed: 'Projekt sa nepodarilo vytvoriť',
      staleBackend:
        'Aktualizujte server OpenAmer, aby mohol vytvárať projekty – váš server je starší ako táto desktopová aplikácia (Nastavenia → Aktualizácie → Server).',
      deleteConfirm:
        'Týmto sa uložený projekt odstráni z OpenAmer. Súbory, git repozitáre a pracovné stromy zostanú nedotknuté.',
      startWork: 'Nový pracovný strom',
      newWorktreeTitle: 'Nový pracovný strom',
      newWorktreeDesc: 'Pomenujte vetvu pre tento pracovný strom.',
      branchPlaceholder: 'napr. moja-funkcia',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Hľadať vetvy…',
      baseBranchNone: 'Nenašli sa žiadne vetvy',
      startWorkFailed: 'Pracovný strom sa nepodarilo vytvoriť',
      convertBranch: 'Previesť vetvu…',
      convertBranchTitle: 'Previesť vetvu',
      convertBranchDesc: 'Otvorte prevzaté vetvy alebo vytvorte pracovný strom pre voľnú vetvu.',
      convertBranchPlaceholder: 'Hľadať vetvy…',
      convertBranchInstead: 'Previesť existujúcu vetvu',
      branchOpenExisting: 'otvoriť',
      branchSwitchHome: 'Prepnúť domov',
      branchCreateWorktree: 'Nový worktree',
      branchesLoading: 'Načítavajú sa vetvy…',
      noBranches: 'Nenašli sa žiadne vetvy',
      removeWorktree: 'Odstrániť worktree',
      removeWorktreeFailed: 'Nepodarilo sa odstrániť worktree (necommitnuté zmeny?)',
      removeWorktreeConfirm:
        'Odstrániť z gitu (vymaže adresár worktree; vetva zostane), alebo len skryť pruh z bočného panela a nechať worktree na disku.',
      removeWorktreeDirty:
        'Tento worktree má necommitnuté zmeny. Vynútiť odstránenie (zahodí tie zmeny), alebo len skryť pruh a nechať ho na disku.',
      forceRemove: 'Vynútiť odstránenie',
      enter: label => `Otvoriť ${label}`,
      reorder: label => `Zmeniť poradie ${label}`,
      toggle: label => `Prepnúť relácie ${label}`,
      back: 'Všetky projekty'
    },
    newSessionIn: label => `Nová relácia v ${label}`,
    showMoreIn: (count, label) => `Zobraziť ďalších ${count} v ${label}`,
    loading: 'Načítava sa…',
    loadMore: 'Načítať ďalšie',
    loadCount: step => `Načítať ${step} ďalších`,
    row: {
      pin: 'Pripnúť',
      unpin: 'Odopnúť',
      copyId: 'Kopírovať ID',
      export: 'Exportovať',
      branchFrom: 'Vytvoriť vetvu',
      rename: 'Premenovať',
      archive: 'Archivovať',
      newWindow: 'Nové okno',
      hideTabBar: 'Skryť lištu kariet',
      openInNewTab: 'Otvoriť v novej karte',
      openInSplit: 'Otvoriť v rozdelenom zobrazení',
      copyIdFailed: 'Nepodarilo sa skopírovať ID relácie',
      actionsFor: title => `Akcie pre ${title}`,
      sessionActions: 'Akcie relácie',
      sessionRunning: 'Relácia beží',
      needsInput: 'Vyžaduje váš vstup',
      waitingForAnswer: 'Čaká na vašu odpoveď',
      finishedUnread: 'Dokončené — neprečítané',
      backgroundRunning: 'Beží úloha na pozadí',
      handoffOrigin: platform => `Odovzdané z ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Premenované',
      renameFailed: 'Premenovanie zlyhalo',
      renameTitle: 'Premenovať reláciu',
      renameDesc: 'Zadajte tomuto chatu zapamätateľný názov. Prázdne pole ho vymaže.',
      untitledPlaceholder: 'Relácia bez názvu',
      untitledChat: id => `Čat ${id}`,
      ageNow: 'teraz',
      ageDay: 'deň',
      ageHour: 'hod.',
      ageMin: 'min.'
    },
    dateDivider: {
      today: 'Skôr dnes',
      yesterday: 'Včera',
      thisWeek: 'Skôr tento týždeň',
      lastWeek: 'Minulý týždeň',
      thisMonth: 'Skôr tento mesiac'
    }
  },
  composer: {
    message: 'Správa',
    wakingProfile: profile => `Prebúdzam sa ${profile}…`,
    placeholderStarting: 'Spúšťam OpenAmer...',
    placeholderReconnecting: 'Opätovne sa pripájam k OpenAmer…',
    placeholderFollowUp: 'Odoslať doplnenie',
    newSessionPlaceholders: [
      'Čo staviame?',
      'Zadajte úlohu pre OpenAmer',
      'Čo máte na mysli?',
      'Opíšte, čo potrebujete',
      'Čo máme riešiť?',
      'Opýtajte sa na čokoľvek',
      'Začnite s cieľom'
    ],
    followUpPlaceholders: [
      'Pošlite ďalšiu správu',
      'Pridajte viac kontextu',
      'Spresnite požiadavku',
      'Čo ďalej?',
      'Pokračujte',
      'Posuňte to ďalej',
      'Upravte alebo pokračujte'
    ],
    startVoice: 'Začnite hlasovú konverzáciu',
    queueMessage: 'Zaradiť správu',
    steer: 'Usmernite aktuálne spustenie',
    stop: 'Zastaviť',
    send: 'Odoslať',
    speaking: 'Hovorí',
    transcribing: 'Prepisuje sa',
    thinking: 'Premýšľa',
    muted: 'Stlmené',
    listening: 'Počúva',
    muteMic: 'Stlmiť mikrofón',
    unmuteMic: 'Zapnúť mikrofón',
    stopListening: 'Zastaviť počúvanie a odoslať',
    stopShort: 'Zastaviť',
    endConversation: 'Ukončiť hlasovú konverzáciu',
    endShort: 'Ukončiť',
    stopDictation: 'Zastaviť diktovanie',
    transcribingDictation: 'Prepisovanie diktovania',
    voiceDictation: 'Hlasové diktovanie',
    speakReplies: 'Čítať odpovede nahlas',
    stopSpeakingReplies: 'Zastaviť čítanie odpovedí nahlas',
    lookupLoading: 'Vyhľadávanie…',
    lookupNoMatches: 'Žiadne zhody.',
    lookupTry: 'Skúste',
    lookupOr: 'alebo',
    commonCommands: 'Bežné príkazy',
    hotkeys: 'Klávesové skratky',
    helpFooter: 'otvorí celý panel · backspace zavrie',
    commandDescs: {
      '/help': 'úplný zoznam príkazov + skratiek',
      '/clear': 'začať novú reláciu',
      '/resume': 'obnoviť predchádzajúcu reláciu',
      '/details': 'ovládať úroveň detailov prepisu',
      '/copy': 'kopírovať výber alebo poslednú správu asistenta',
      '/quit': 'ukončiť OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'odkazovať súbory, priečinky, URL, git',
      'composer.slash': 'paleta lomítkových príkazov',
      'composer.help': 'táto rýchla pomoc (delete zavrie)',
      'composer.sendNewline': 'odoslať · Shift+Enter pre nový riadok',
      'composer.sendQueued': 'odoslať ďalší zaradený krok',
      'keybinds.openPanel': 'všetky klávesové skratky',
      'composer.cancel': 'zavrieť popover · zrušiť beh',
      'composer.history': 'prepínať popover / históriu'
    },
    attachUrlTitle: 'Pripojiť URL',
    attachUrlDesc: 'OpenAmer načíta stránku a zahrnie ju ako kontext pre tento krok.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Uveďte celú URL, napr. ',
    attach: 'Pripojiť',
    queued: count => `${count} Vo fronte`,
    queuedPaused: count => `${count} Vo fronte — pozastavené`,
    attachmentOnly: 'Kolo len s prílohou',
    emptyTurn: 'Prázdne kolo',
    attachments: count => `${count} ${count === 1 ? 'príloha' : 'prílohy'}`,
    editingInComposer: 'Úprava v poli správy',
    editingQueuedInComposer: 'Úprava kola vo fronte v poli správy',
    queueEdit: 'Upraviť',
    queueSendNext: 'Ďalej',
    queueSend: 'Odoslať',
    queueDelete: 'Odstrániť',
    queueResume: 'Pokračovať',
    queueResumeTip: 'Pozastavené tlačidlom Stop — pokračujte v odosielaní kolí vo fronte',
    queueStuckTitle: 'Správa vo fronte nebola odoslaná',
    queueStuckBody: 'Kolo vo fronte sa stále nedarilo odoslať. Stále je vo fronte — skúste ho odoslať znova.',
    previewUnavailable: 'Náhľad nie je k dispozícii',
    previewLabel: label => `Náhľad ${label}`,
    couldNotPreview: label => `Náhľad ${label} sa nepodaril`,
    removeAttachment: label => `Odstrániť ${label}`,
    dictating: 'Diktovanie',
    preparingAudio: 'Príprava zvuku',
    speakingResponse: 'Čítanie odpovede',
    readingAloud: 'Čítanie nahlas',
    themeSuggestions: 'Návrhy tém pracovnej plochy',
    noMatchingThemes: 'Žiadne vyhovujúce témy.',
    themeTryPre: 'Skúste ',
    themeTryPost: '.',
    attachLabel: 'Priložiť',
    files: 'Súbory…',
    folder: 'Priečinok…',
    images: 'Obrázky…',
    pasteImage: 'Vložiť obrázok',
    url: 'URL…',
    promptSnippets: 'Úryvky výziev…',
    tipPre: 'Tip: zadajte ',
    tipPost: ' na odkazovanie na súbory priamo v texte.',
    snippetsTitle: 'Úryvky výziev',
    snippetsDesc: 'Vyberte počiatočnú výzvu na vloženie do editora.',
    dropFiles: 'Pretiahnutím pridajte súbory',
    dropSession: 'Pretiahnutím prepojte tento chat',
    snippets: {
      codeReview: {
        label: 'Kontrola kódu',
        description: 'Auditujte aktuálne zmeny na regresie, vynechané hraničné prípady a chýbajúce testy.',
        text: 'Skontrolujte, prosím, chyby, regresie a chýbajúce testy.'
      },
      implementationPlan: {
        label: 'Plán implementácie',
        description: 'Navrhnite prístup pred úpravou kódu, aby diff zostal zameraný.',
        text: 'Vytvorte, prosím, stručný plán implementácie pred zmenou kódu.'
      },
      explainThis: {
        label: 'Vysvetliť',
        description: 'Vysvetlite fungovanie vybraného kódu a odkážte na kľúčové súbory.',
        text: 'Vysvetlite mi, prosím, ako toto funguje a uveďte kľúčové súbory.'
      }
    },
    promptLab: {
      title: 'Laboratórium promptov',
      description: 'Vyhľadajte, prehliadajte podľa témy alebo si uložte vlastné prompty.',
      searchPlaceholder: 'Nájsť prompty',
      saved: 'Uložené prompty',
      savedEmpty: 'Zatiaľ žiadne uložené prompty',
      topicsTitle: 'Témy',
      showLess: 'Zobraziť menej',
      showMore: 'Zobraziť viac',
      filterAll: 'Všetko',
      filterCore: 'OpenAmer',
      filterOwn: 'Moje',
      empty: 'Žiadny prompt nezodpovedá',
      emptyHint: 'Vyberte inú tému alebo vymažte vyhľadávanie.',
      newPrompt: 'Nový prompt',
      newPromptTitle: 'Názov',
      newPromptBody: 'Text promptu s [zástupnými znakmi]',
      savePrompt: 'Uložiť prompt',
      cancelPrompt: 'Zrušiť',
      bookmark: 'Pridať prompt do záložiek',
      unsavePrompt: 'Odstrániť záložku',
      removePrompt: 'Odstrániť prompt',
      suggestedByCore: 'Navrhol OpenAmer',
      createdByYou: 'Vytvorené vami',
      insertHint: 'pri prompte ho vloží do editora',
      topics: {
        analyze: 'Analyzovať',
        ask: 'Opýtať sa',
        assist: 'Asistovať',
        followUp: 'Nadviazať',
        code: 'Kódovať',
        create: 'Vytvoriť',
        edit: 'Upraviť',
        learn: 'Učiť sa',
        optimize: 'Optimalizovať',
        personalize: 'Prispôsobiť',
        prepare: 'Pripraviť',
        troubleshoot: 'Riešiť problémy'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Porovnajte AI-asistovanú analýzu s manuálnou analýzou pre [purpose]: silné stránky, slepé miesta a ktorá metóda zvíťazí v ktorom prípade.',
          title: 'Porovnať AI s manuálnou analýzou'
        },
        'compare-options': {
          body: 'Uveďte výhody a nevýhody [Option A] a [Option B] pre [project] podľa rovnakých kritérií, potom odporučte jednu s dôvodom.',
          title: 'Zvážiť možnosti A a B'
        },
        'compare-history': {
          body: 'Porovnajte, ako si [projects or approaches] viedli v [time range], a vytiahnite ponaučenia, ktoré stále platia.',
          title: 'Porovnať minulú výkonnosť'
        },
        'summarize-differences': {
          body: 'Zhrňte kľúčové rozdiely medzi [tool 1] a [tool 2] pre [use case] v tabuľke: schopnosti, náklady, úsilie, riziko.',
          title: 'Zhrnúť rozdiely nástrojov'
        },
        'root-cause': {
          body: 'Analyzujte [symptom] a oddeľte hlavnú príčinu od vedľajšieho účinku. Pri každej hypotéze uveďte kontrolu, ktorá by ju vyvrátila.',
          title: 'Oddeliť príčinu od príznaku'
        },
        'measure-claim': {
          body: 'Moje tvrdenie je [claim]. Definujte presné meranie, ktoré by ho potvrdilo alebo vyvrátilo, potom ho vykonajte a uveďte číslo.',
          title: 'Premeniť tvrdenie na meranie'
        },
        'clarify-scope': {
          body: 'Predtým, než implementujete [task], položte mi päť otázok, ktorých odpovede by najviac zmenili dizajn.',
          title: 'Objasniť pred vytváraním'
        },
        'challenge-assumptions': {
          body: 'Vypíš všetky predpoklady, ktoré tento plán robí o [area]. Označ, ktoré sú overené a ktoré sú len odhady.',
          title: 'Odhaľ skryté predpoklady'
        },
        'whats-missing': {
          body: 'Čo tu chýba, aby sme [goal] mohli označiť za hotové? Vymenuj oddelene medzery v dôkazoch, testoch, dokumentácii a ošetrovaní chýb.',
          title: 'Čo ešte chýba'
        },
        'decision-record': {
          body: 'Napíš krátky záznam o rozhodnutí pre [decision]: kontext, zvažované možnosti, voľba, dôsledky a čo by ho zvratilo.',
          title: 'Napíš rozhodovací záznam'
        },
        'second-opinion': {
          body: 'Vystupuj ako skeptický recenzent [plan or code]. Kde by si tipol, že to prvýkrát zlyhá, a aká je najlacnejšia poistka proti tomu?',
          title: 'Získaj druhý názor'
        },
        'plan-my-day': {
          body: 'Zoraď otvorenú prácu v tomto projekte podľa dopadu a vyber tri veci, ktoré by som mal dnes urobiť, s dôvodom pre každú.',
          title: 'Naplánuj mi deň'
        },
        'summarize-thread': {
          body: 'Zhrň túto konverzáciu: prijaté rozhodnutia, otvorené otázky a čo bude nasledovať. Udrž to pod 150 slovami.',
          title: 'Zhrň toto vlákno'
        },
        'draft-reply': {
          body: 'Napíš návrh odpovede na [message] v mojom štýle: krátko, vecne, bez výplňových slov. Uveď jednu vec, ktorú od nich ešte potrebujem.',
          title: 'Napíš návrh odpovede'
        },
        checklist: {
          body: 'Premeň [goal] na usporiadaný kontrolný zoznam s overovacím krokom pri každej položke, aby sa nič nedalo označiť za hotové bez dôkazu.',
          title: 'Premeň to na kontrolný zoznam'
        },
        'meeting-notes': {
          body: 'Premeň tieto poznámky na akčné položky s vlastníkom a ďalším krokom, potom vypíš, čo je ešte nerozhodnuté.',
          title: 'Poznámky na akcie'
        },
        'resume-work': {
          body: 'Prečítaj aktuálny stav tohto projektu a povedz mi presne, kde sme sa zastavili, čo je overené a aký je jediný ďalší krok.',
          title: 'Pokračuj tam, kde sme skončili'
        },
        'find-open-todos': {
          body: 'Prehľadaj tento projekt na TODO, FIXME a nedokončené cesty kódu, potom ich zoraď podľa rizika, ak by zostali tak, ako sú.',
          title: 'Nájdi otvorené konce'
        },
        'recap-session': {
          body: 'Zrekapituluj poslednú reláciu o [topic]: čo sa zmenilo na disku, čo bolo len tvrdené a čo ešte potrebuje dôkaz.',
          title: 'Zrekapituluj poslednú reláciu'
        },
        'catch-up-changes': {
          body: 'Ukáž mi, čo sa v tomto repozitári zmenilo od [date or commit], a oddeľ zmeny správania od refaktorov a formátovania.',
          title: 'Dohnať zmeny'
        },
        'restore-context': {
          body: 'Obnovte mi kontext pre [task] z repozitára a poznámok: čo robí, ako sa testuje a kde zvyčajne zlyháva.',
          title: 'Obnoviť môj kontext'
        },
        'code-review': {
          body: 'Skontrolujte aktuálnu zmenu na regresie, vynechané okrajové prípady a chýbajúce testy. Uveďte zistenia podľa závažnosti, so súborom a riadkom.',
          title: 'Recenzia kódu'
        },
        'implementation-plan': {
          body: 'Pred úpravou kódu napíšte krátky plán implementácie: súbory, poradie zmien, riziká a ako sa overí každý krok.',
          title: 'Plán implementácie'
        },
        'explain-this': {
          body: 'Vysvetlite, ako to funguje, a nasmerujte ma na kľúčové súbory: vstupný bod, tok dát a málo zrejmú časť.',
          title: 'Vysvetliť tento kód'
        },
        'write-tests': {
          body: 'Napíšte testy, ktoré tejto zmene chýbajú, vrátane jedného, ktorý zlyhá pred opravou. Spustite ich a ukážte výstup.',
          title: 'Napísať chýbajúce testy'
        },
        'find-bug': {
          body: 'Zistite, prečo nastáva [symptom]. Vytvárajte vždy jednu hypotézu, potvrďte ju alebo vyvráťte meraním a až potom meňte kód.',
          title: 'Nájsť chybu'
        },
        'tighten-diff': {
          body: 'Zredukujte túto zmenu na najmenší diff, ktorý rieši problém. Uveďte, čo by ste vynechali a prečo.',
          title: 'Udržať diff malý'
        },
        'scaffold-feature': {
          body: 'Pripravte kostru [feature] od začiatku do konca: dátový model, vstupný bod, testy a dokumentáciu. Pomenujte každý súbor, ktorý vytvoríte.',
          title: 'Pripraviť kostru funkcie'
        },
        'write-readme': {
          body: 'Napíšte README pre tento projekt: čo robí, ako ho spustiť, ako overiť, že funguje, a známe obmedzenia.',
          title: 'Napísať README'
        },
        'api-endpoint': {
          body: 'Pridajte endpoint pre [resource]: trasu, validáciu, chybové stavy a test pre každý prípad. Dodržte existujúce vzory.',
          title: 'Pridať endpoint'
        },
        'ui-component': {
          body: 'Vytvorte [component] s existujúcimi primitívami: stavy načítavania, prázdny, chybový a plný stav plus prístup cez klávesnicu.',
          title: 'Vytvoriť UI komponent'
        },
        'sample-data': {
          body: 'Vygenerujte realistické vzorové údaje pre [entity]: 20 riadkov, ktoré odhalia okrajové prípady, ktoré musí UI zvládnuť.',
          title: 'Vygenerovať vzorové údaje'
        },
        'rename-across': {
          body: 'Premenuj [old name] na [new name] všade, kde sa používa, vrátane testov, dokumentácie a konfigurácie. Pred úpravou zobraz zoznam.',
          title: 'Premenovanie v celej codebase'
        },
        'extract-function': {
          body: 'Vyextrahuj [block] do pomenovanej funkcie s testom. Zachovaj správanie a vysvetli, prečo je názov správny.',
          title: 'Vyextrahovanie funkcie'
        },
        'migrate-api': {
          body: 'Migruj [call site] na [new API]. Vypíš každý rozdiel v správaní a každý pokry testom.',
          title: 'Migrácia na nové API'
        },
        'update-deps': {
          body: 'Aktualizuj [dependency] na najnovšiu kompatibilnú verziu, spusti kontroly a nahlás, čo sa pokazilo, s diffom, ktorý to opravil.',
          title: 'Aktualizácia závislostí'
        },
        'format-pass': {
          body: 'Spusti formátovač na [path] ako samostatný commit, aby bola ďalšia skutočná zmena čitateľná. Dokáž, že diff je iba formátovanie.',
          title: 'Iba formátovací prechod'
        },
        'tour-codebase': {
          body: 'Urob mi prehliadku tejto codebase: päť súborov, ktoré ju najviac vysvetľujú, v správnom poradí, s jednou vetou ku každému.',
          title: 'Prehliadka codebase'
        },
        'teach-concept': {
          body: 'Nauč ma [concept] od toho, čo už viem o [related thing], s jedným vypracovaným príkladom a jednou pastou.',
          title: 'Vysvetlenie konceptu'
        },
        'trace-dataflow': {
          body: 'Sleduj [value] od vstupu do systému až po uloženie a vykreslenie. Pomenuj každý skok podľa súboru a funkcie.',
          title: 'Sledovanie toku dát'
        },
        'quiz-me': {
          body: 'Zotestuj ma z [topic] piatimi otázkami, ktoré sa postupne zhoršujú, potom vysvetli tie, ktoré neviem.',
          title: 'Kvíz'
        },
        'reading-list': {
          body: 'Daj mi krátky čitateľský zoznam k [topic]: najprv primárne zdroje, ku každému čo zodpovedá a čo nie.',
          title: 'Výber čitateľského zoznamu'
        },
        'profile-hotpath': {
          body: 'Profiluj [path or function] a pomenuj tri najväčšie náklady s číslami. Nič nemen, kým sa meranie nezopakuje.',
          title: 'Profilovanie horúcej cesty'
        },
        'reduce-tokens': {
          body: 'Zredukuj tokenový náklad [prompt or request] na polovicu bez straty častí, ktoré menia odpoveď. Ukáž pred a po.',
          title: 'Zníženie tokenového nákladu'
        },
        'cache-plan': {
          body: 'Navrhni cache pre [call]: kľúč, invalidácia, riziko zastarania a test, ktorý dokazuje, že zastarané čítanie sa nemôže stať.',
          title: 'Pridať cache'
        },
        'query-tuning': {
          body: 'Zrýchliť [query] a zobraziť plán pred a po. Ak sa plán nezmení, povedat to a skončiť.',
          title: 'Vyladiť dotaz'
        },
        'bundle-size': {
          body: 'Vysvetliť, čo spôsobilo rast [bundle] o [size], a odstrániť to bez zmeny správania. Dokázať rozdiel vo veľkosti.',
          title: 'Zmenšiť bundle'
        },
        'set-tone': {
          body: 'Odtiaľ odpovedaj v [tone, e.g. blunt and short]. Kód a commity nechaj v angličtine.',
          title: 'Nastaviť tón'
        },
        'set-format': {
          body: 'Najprv výsledok, potom najviac tri podporné vety. Bez úvodu, bez zhrnutia na konci.',
          title: 'Nastaviť formát odpovede'
        },
        'define-boundaries': {
          body: 'Zapamätať si tieto pravidlá pre tento projekt: vždy [do this], nikdy [do that]. Použiť ich bez ďalšieho pýtania.',
          title: 'Definovať čo robiť a čo nie'
        },
        'remember-context': {
          body: 'Uložiť to ako trvalý kontext: [fact]. Použiť ho v budúcich reláciách bez pýtania.',
          title: 'Zapamätať si tento kontext'
        },
        'explain-my-style': {
          body: 'Prečítať moje posledné správy a opísať môj pracovný štýl v piatich bodoch, potom povedať, čo máš zmeniť, aby mu to zodpovedalo.',
          title: 'Prečítať môj štýl'
        },
        'release-checklist': {
          body: 'Napísať kontrolný zoznam vydania pre [version]: čo je overené, čo sa vydáva, čo sa oznamuje a čo spúšťa rollback.',
          title: 'Kontrolný zoznam vydania'
        },
        'migration-plan': {
          body: 'Napísať migračný plán pre [change]: poradie krokov, čo sa môže bezpečne spustiť dvakrát a ako overiť každú fázu.',
          title: 'Migračný plán'
        },
        'test-plan': {
          body: 'Napísať testovací plán pre [feature]: prípady, na ktorých záleží, jeden test na prípad a ktorý by si napísal ako prvý.',
          title: 'Testovací plán'
        },
        'risk-register': {
          body: 'Vypísať riziká [plan] s pravdepodobnosťou, dopadom a najlacnejším skorým signálom pre každé.',
          title: 'Register rizík'
        },
        'rollback-plan': {
          body: 'Napísať rollback plán pre [change]: presné kroky späť, aké údaje treba zachovať a ako dokázať, že rollback fungoval.',
          title: 'Rollback plán'
        },
        'debug-repro': {
          body: 'Vytvor najmenšiu reprodukciu [bug] a ukáž, ako zlyháva. Žiadna oprava, kým nebude reprodukcia spoľahlivá.',
          title: 'Vytvor reprodukciu'
        },
        'read-stacktrace': {
          body: 'Prečítaj tento stack trace, pomenuj prvý rámec, ktorý patrí nám, a povedz, v akom stave bol kód v tom bode.',
          title: 'Prečítaj stack trace'
        },
        'flaky-test': {
          body: 'Zisti, prečo je [test] nestabilný: ide o časovanie, zdieľaný stav alebo prostredie? Uveď dôkazy a potom oprav príčinu.',
          title: 'Skroť nestabilný test'
        },
        'env-diff': {
          body: 'Porovnaj prostredie, kde [thing] funguje, s tým, kde zlyháva: verzie, cesty, premenné prostredia, povolenia.',
          title: 'Porovnaj prostredia'
        },
        'recover-state': {
          body: 'Tento stav je poškodený: [symptom]. Zisti, čo je ešte neporušené, zálohuj to a potom opravuj po jednom overiteľnom kroku.',
          title: 'Obnov poškodený stav'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Pozadie`,
    subagents: count => `${count} Podagent${count === 1 ? 'Subagent' : 'Subagenti'}`,
    todos: (done, total) => `Úlohy ${done}/${total}`,
    running: 'Beží',
    stop: 'Zastaviť',
    dismiss: 'Zrušiť',
    exit: code => `ukončiť ${code}`,
    coding: {
      title: 'Pracovný strom',
      noBranch: 'Žiadna vetva',
      detached: 'odpojené',
      clean: 'Čisté',
      changed: count => `${count} zmenené`,
      ahead: count => `${count} napred`,
      behind: count => `${count} pozadu`,
      review: 'Kontrola',
      close: 'Zavrieť',
      openChanges: 'Otvoriť zmeny',
      openFile: 'Otvoriť súbor',
      stage: 'Pripraviť',
      unstage: 'Zrušiť prípravu',
      stageAll: 'Pripraviť všetko',
      viewAsTree: 'Zobraziť ako strom',
      viewAsList: 'Zobraziť ako zoznam',
      revert: 'Vrátiť',
      revertAll: 'Vrátiť všetko',
      revertConfirm: 'Zahodiť zmeny v tomto súbore a obnoviť ho do potvrdeného stavu? Toto sa nedá vrátiť.',
      revertAllConfirm: 'Zahodiť všetky zmeny a obnoviť súbory do potvrdeného stavu? Toto sa nedá vrátiť.',
      staged: 'Pripravené',
      noChanges: 'Žiadne zmeny',
      notRepo: 'Nie je git repozitár',
      noDiff: 'Žiadny rozdiel na zobrazenie',
      scopeUncommitted: 'Nepotvrdené',
      scopeBranch: 'Vetva',
      scopeLastTurn: 'Posledné kolo',
      commit: 'Zapísať',
      commitAndPush: 'Zapísať a odoslať',
      commitPlaceholder: 'Správa (⌘↵ na zapísanie)',
      generateCommitMessage: 'Vygenerovať správu zmeny',
      stopGenerating: 'Zastaviť generovanie',
      createPr: 'Vytvoriť PR',
      openPr: 'Otvoriť PR',
      ghMissing: 'Na otváranie PR nainštalujte GitHub CLI (gh) a prihláste sa',
      agentShip: 'Požiadať OpenAmer o otvorenie PR',
      agentShipPrompt:
        'Preskúmajte aktuálne zmeny, potvrďte ich jasnou správou conventional-commit, pushnite vetvu a otvorete pull request.',
      newBranch: 'Nová vetva',
      branchOffFrom: base => `Nová vetva z ${base}`,
      switchTo: branch => `Prepnúť na ${branch}`,
      switchFailed: branch => `Nepodarilo sa prepnúť na ${branch}`,
      worktrees: 'Pracovné stromy'
    }
  },
  updates: {
    stages: {
      idle: 'Príprava…',
      prepare: 'Príprava…',
      fetch: 'Sťahovanie…',
      pull: 'Už takmer…',
      pydeps: 'Dokončovanie…',
      update: 'Aktualizovanie OpenAmer…',
      rebuild: 'Prebudovanie desktopovej aplikácie…',
      restart: 'Reštartovanie OpenAmer…',
      done: 'Aktualizácia hotovo',
      manual: 'Aktualizovať z terminálu',
      guiSkew: 'Aktualizovať desktopovú aplikáciu',
      error: 'Aktualizácia pozastavená'
    },
    checking: 'Hľadanie aktualizácií…',
    checkFailedTitle: 'Kontrola aktualizácií zlyhala',
    tryAgain: 'Skúsiť znova',
    notAvailableTitle: 'Aktualizácia nie je dostupná',
    unsupportedMessage: 'Táto verzia OpenAmer sa nemôže aktualizovať z aplikácie.',
    connectionRetry: 'Skontrolujte pripojenie a skúste znova.',
    latestBody: 'Používate najnovšiu verziu.',
    latestBodyBackend: 'Backend beží na najnovšej verzii.',
    allSetTitle: 'Všetko je pripravené',
    availableTitle: 'Dostupná nová aktualizácia',
    availableBody: 'Nová verzia OpenAmer je pripravená na inštaláciu.',
    availableTitleBackend: 'Dostupná aktualizácia backendu',
    availableBodyBackend: 'Novšia verzia pripojeného backendu OpenAmer je pripravená na inštaláciu.',
    availableBodyNoChangelog:
      'Novšia verzia je pripravená. Poznámky k vydaniu nie sú pre tento typ inštalácie dostupné.',
    updateNow: 'Aktualizovať teraz',
    maybeLater: 'Možno neskôr',
    moreChanges: count => `+ ${count} ďalšia ${count === 1 ? 'zmena' : 'zmeny'} zahrnutá.`,
    manualTitle: 'Aktualizovať z terminálu',
    manualBody:
      'OpenAmer ste nainštalovali z príkazového riadka, takže aktualizácie prebiehajú aj tam. Vložte toto do terminálu:',
    manualPickedUp: 'OpenAmer načíta novú verziu pri ďalšom spustení.',
    guiSkewTitle: 'Aktualizovať desktopovú aplikáciu',
    guiSkewBody:
      'Backend bol aktualizovaný, ale balík tejto desktopovej aplikácie sa nezmenil. Aktualizujte alebo preinštalujte desktopovú aplikáciu OpenAmer (váš AppImage / .deb / .rpm), aby zodpovedala.',
    copy: 'Kopírovať',
    copied: 'Skopírované',
    done: 'Hotovo',
    applyingBody:
      'Aktualizátor OpenAmer prevezme riadenie vo vlastnom okne a po dokončení automaticky znovu otvorí OpenAmer. Počas aktualizácie OpenAmer znovu neotvárajte.',
    applyingBodyBackend:
      'Vzdialený backend aplikuje aktualizáciu a reštartuje sa. OpenAmer sa po návrate automaticky znova pripojí.',
    applyingClose: 'Toto okno sa počas aktualizácie zavrie a OpenAmer sa potom sám znovu otvorí.',
    errorTitle: 'Aktualizácia sa nedokončila',
    errorBody: 'Bez obáv — nič sa nestratilo. Skúste to znova.',
    notNow: 'Teraz nie',
    applyStatus: {
      preparing: 'Aktualizuje sa backend…',
      pulling: 'Serverová časť sa aktualizuje…',
      restarting: 'Serverová časť sa reštartuje, aby načítala aktualizáciu…',
      notAvailable: 'Aktualizácia nie je dostupná pre túto serverovú časť.',
      failed: 'Aktualizácia serverovej časti zlyhala.',
      noReturn:
        'Serverová časť sa nevrátila do prevádzky. Aktualizácia sa možno nedokončila — skontrolujte hostiteľa serverovej časti.'
    },
    appErrors: {
      updateLocked:
        'Aktualizácia prerušená: iné okno OpenAmer alebo terminál so spusteným openamer drží túto inštaláciu otvorenú. Zatvorte ho a skúste znova.',
      updateFailed: 'Aktualizácia sa nedokončila. Bez obáv — nič sa nestratilo. Môžete to skúsiť znova.'
    }
  },
  install: {
    stageStates: {
      pending: 'Čaká sa',
      running: 'Inštaluje sa',
      succeeded: 'Hotovo',
      skipped: 'Preskočené',
      failed: 'Zlyhalo'
    },
    oneTimeTitle: 'OpenAmer vyžaduje jednorazovú inštaláciu',
    unsupportedDesc: platform =>
      `Automatická inštalácia pri prvom spustení zatiaľ nie je dostupná na ${platform}. Otvorte Terminál a spustite príkaz nižšie, potom znova spustite túto aplikáciu. Ďalšie spustenia tento krok preskočia.`,
    installCommand: 'Príkaz na inštaláciu',
    copyCommand: 'Kopírovať príkaz',
    viewDocs: 'Zobraziť dokumentáciu k inštalácii',
    installTo: 'Nainštaluje sa do',
    retryAfterRun: 'Spustil som ho – skúsiť znova',
    setupChoiceTitle: 'Nastaviť OpenAmer Desktop',
    setupChoiceDesc:
      'Pripojte túto aplikáciu k bráne OpenAmer, ktorú už prevádzkujete, alebo nainštalujte OpenAmer lokálne na tento počítač.',
    connectExistingTitle: 'Pripojiť k existujúcemu OpenAmer',
    connectExistingShort: 'Pripojiť existujúce',
    connectExistingDesc:
      'Použite vzdialený backend s relačným tokenom alebo prihlásením cez prehliadač. Lokálna inštalácia sa nespustí.',
    installLocalTitle: 'Nainštalovať OpenAmer lokálne',
    installLocalDesc: 'Stiahnite OpenAmer, vytvorte prostredie Pythonu a spustite backend na tomto počítači.',
    localStartUnavailable: 'Lokálnu inštaláciu nebolo možné spustiť. Reštartujte OpenAmer Desktop a skúste znova.',
    remoteSetupTitle: 'Pripojiť k existujúcemu OpenAmer',
    remoteSetupDesc:
      'Zadajte URL svojej brány. OpenAmer Desktop zistí, či potrebuje token alebo prihlásenie v prehliadači.',
    remoteUrlTitle: 'URL brány',
    remoteUrlDesc: 'Použite základnú URL brány OpenAmer; pri vzdialenom pripojení uveďte aj https://.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Zisťuje sa overenie brány...',
    probeError: 'Nepodarilo sa pripojiť k tejto bráne OpenAmer.',
    identityProvider: 'váš poskytovateľ identity',
    authTitle: 'Overenie',
    authNeedsOauth: provider => `Pred testovaním tejto brány sa prihláste pomocou ${provider}.`,
    authSignedIn: 'Prihlásenie v prehliadači dokončené.',
    connected: 'Pripojené',
    signIn: 'Prihlásiť sa',
    signInWith: provider => `Prihlásiť sa pomocou ${provider}`,
    enterUrlFirst: 'Najprv zadajte URL brány.',
    signInIncomplete: 'Okno prihlásenia sa zatvorilo pred dokončením overenia.',
    tokenTitle: 'Token relácie',
    tokenDesc: 'Vložte token relácie zo súboru .env vzdialenej brány.',
    pasteSessionToken: 'Vložiť token relácie',
    incompleteSignInTest: 'Pred testovaním tejto brány chránenej OAuth sa prihláste.',
    incompleteTokenTest: 'Pred testovaním tejto brány zadajte token relácie.',
    testConnection: 'Otestovať pripojenie',
    testSucceeded: (baseUrl, version) => `Pripojené k ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Použiť a znovu pripojiť',
    backToSetup: 'Späť',
    failedTitle: 'Inštalácia zlyhala',
    settingUpTitle: 'Nastavuje sa OpenAmer Agent',
    finishingTitle: 'Dokončovanie',
    failedDesc:
      'Jeden z krokov inštalácie zlyhal. Vo Windows sa to môže stať, ak je spustená iná inštancia OpenAmer CLI alebo desktopu. Zastavte všetky spustené inštancie OpenAmer a skúste to znova. Skontrolujte podrobnosti nižšie alebo log desktopu pre úplný záznam.',
    activeDesc:
      'Toto je jednorazové nastavenie. Inštalátor OpenAmer sťahuje závislosti a konfiguruje váš počítač. Ďalšie spustenia tento krok preskočia.',
    progress: (completed, total) => `${completed} z ${total} krokov dokončených`,
    currentStage: stage => ` -- teraz: ${stage}`,
    fetchingManifest: 'Načítava sa manifest inštalátora...',
    error: 'Chyba',
    hideOutput: 'Skryť výstup inštalátora',
    showOutput: 'Zobraziť výstup inštalátora',
    lines: count => `${count} ${count === 1 ? 'riadok' : 'riadky'}`,
    noOutput: 'Zatiaľ žiadny výstup.',
    cancelling: 'Ruší sa...',
    cancelInstall: 'Zrušiť inštaláciu',
    transcriptSaved: 'Úplný záznam uložený do',
    copiedOutput: 'Skopírované!',
    copyOutput: 'Kopírovať výstup',
    reloadRetry: 'Obnoviť a skúsiť znova'
  },
  onboarding: {
    headerTitle: 'Poďme nastaviť OpenAmer Agent',
    headerDesc: 'Pripojte poskytovateľa modelu a začnite konverzovať. Väčšina možností vyžaduje jedno kliknutie.',
    preparingInstall: 'OpenAmer dokončuje inštaláciu. Pri prvom spustení to zvyčajne trvá menej ako minútu.',
    starting: 'Spúšťa sa OpenAmer…',
    lookingUpProviders: 'Hľadajú sa poskytovatelia...',
    collapse: 'Zbaliť',
    otherProviders: 'Iní poskytovatelia',
    haveApiKey: 'Mám API kľúč',
    chooseLater: 'Poskytovateľa si vyberiem neskôr',
    recommended: 'Odporúčané',
    connected: 'Pripojené',
    featuredPitch: 'Jedno predplatné, 300+ špičkových modelov — odporúčaný spôsob spustenia OpenAmer',
    fireworksPitch: 'Priame API modelu — špičkové modely hostované na Fireworks',
    openRouterPitch: 'Jeden kľúč, stovky modelov — spoľahlivá predvoľba',
    apiKeyOptions: {
      fireworks: {
        short: 'priame API modelu',
        description: 'Priamy prístup k modelom hostovaným v Fireworks AI.'
      },
      openrouter: {
        short: 'jeden kľúč, mnoho modelov',
        description: 'Hostuje stovky modelov za jediným kľúčom. Dobrá predvoľba pre nové inštalácie.'
      },
      openai: {
        short: 'Modely triedy GPT',
        description: 'Priamy prístup k modelom OpenAI.'
      },
      gemini: {
        short: 'Modely Gemini',
        description: 'Priamy prístup k modelom Google Gemini.'
      },
      xai: {
        short: 'Modely Grok',
        description: 'Priamy prístup k modelom xAI Grok.'
      },
      local: {
        short: 'vlastný server',
        description:
          'Nasmerujte OpenAmer na lokálny alebo vlastný koncový bod kompatibilný s OpenAI (vLLM, llama.cpp, Ollama atď.).'
      }
    },
    backToSignIn: 'Späť na prihlásenie',
    getKey: 'Získať kľúč',
    replaceCurrent: 'Nahradiť aktuálnu hodnotu',
    pasteApiKey: 'Vložiť API kľúč',
    localApiKeyPlaceholder: 'API kľúč (voliteľný – iba ak ho váš koncový bod vyžaduje)',
    couldNotSave: 'Prihlasovacie údaje sa nepodarilo uložiť.',
    connecting: 'Pripájanie',
    update: 'Aktualizovať',
    flowSubtitles: {
      pkce: 'Otvorí prehliadač na prihlásenie a potom pokračuje tu',
      device_code: 'Otvorí vo vašom prehliadači overovaciu stránku – OpenAmer sa pripojí automaticky',
      external: 'Prihláste sa raz v termináli a potom sa vráťte do chatu'
    },
    startingSignIn: provider => `Spúšťa sa prihlásenie pre ${provider}...`,
    verifyingCode: provider => `Overujem váš kód pomocou ${provider}...`,
    connectedProvider: provider => `${provider} je pripojené`,
    connectedPicking: provider => `${provider} je pripojené. Vyberám predvolený model...`,
    signInFailed: 'Prihlásenie zlyhalo. Skúste znova.',
    pickDifferentProvider: 'Vyberte iného poskytovateľa',
    signInWith: provider => `Prihlásiť sa pomocou ${provider}`,
    openedBrowser: provider => `Otvorili sme ${provider} vo vašom prehliadači.`,
    authorizeThere: 'Autorizujte tam OpenAmer.',
    copyAuthCode: 'Skopírujte autorizačný kód a vložte ho nižšie.',
    pasteAuthCode: 'Vložte autorizačný kód',
    reopenAuthPage: 'Znova otvoriť autorizačnú stránku',
    autoBrowser: provider =>
      `Otvorili sme ${provider} vo vašom prehliadači. Autorizujte tam OpenAmer a automaticky sa pripojíte — nič netreba kopírovať ani vkladať.`,
    reopenSignInPage: 'Znova otvoriť prihlasovaciu stránku',
    waitingAuthorize: 'Čaká sa na vašu autorizáciu...',
    externalPending: provider =>
      `${provider} sa prihlasuje cez svoje vlastné CLI. Spustite tento príkaz v termináli, potom sa vráťte a vyberte "Prihlásil som sa":`,
    signedIn: 'Prihlásil som sa',
    deviceCodeOpened: provider => `Otvorili sme ${provider} vo vašom prehliadači. Zadajte tam tento kód:`,
    reopenVerification: 'Znova otvoriť overovaciu stránku',
    copy: 'Kopírovať',
    defaultModel: 'Predvolený model',
    freeTier: 'Bezplatná úroveň',
    pro: 'Profi',
    free: 'Bezplatné',
    price: (input, output) => `${input} vstup / ${output} výstup za mil. tokenov`,
    change: 'Zmeniť',
    startChatting: 'Začať',
    docs: provider => `${provider} dokumentov`
  },
  modelPicker: {
    title: 'Prepnúť model',
    current: 'aktuálny:',
    unknown: '(neznámy)',
    search: 'Filtrovať poskytovateľov a modely...',
    noModels: 'Nenašli sa žiadne modely.',
    addProvider: 'Pridať poskytovateľa',
    loadFailed: 'Nepodarilo sa načítať modely',
    noAuthenticatedProviders: 'Žiadni autentifikovaní poskytovatelia.',
    pro: 'Profi',
    proNeedsSubscription: 'Modely Pro vyžadujú platené predplatné OpenAmer.',
    free: 'Bezplatné',
    freeTier: 'Bezplatná úroveň',
    priceTitle: 'Cena vstupu / výstupu za milión tokenov',
    wasPrice: 'bol'
  },
  modelVisibility: {
    title: 'Modely',
    search: 'Hľadať modely',
    noAuthenticatedProviders: 'Žiadni overení poskytovatelia.',
    addProvider: 'Pridať poskytovateľa…'
  },
  shell: {
    windowControls: 'Ovládanie okna',
    paneControls: 'Ovládanie panela',
    appControls: 'Ovládanie aplikácie',
    modelMenu: {
      search: 'Hľadať modely',
      noModels: 'Nenašli sa žiadne modely',
      editModels: 'Upraviť modely…',
      refreshModels: 'Obnoviť modely',
      fast: 'Rýchlo'
    },
    modelOptions: {
      noOptions: 'Pre tento model nie sú dostupné možnosti',
      options: 'Možnosti',
      thinking: 'Uvažovanie',
      fast: 'Rýchlo',
      effort: 'Úsilie',
      minimal: 'Minimálne',
      low: 'Nízke',
      medium: 'Stredné',
      high: 'Vysoké',
      xhigh: 'Veľmi vysoké',
      max: 'Maximálne',
      ultra: 'Ultra',
      updateFailed: 'Aktualizácia možnosti modelu zlyhala',
      fastFailed: 'Aktualizácia rýchleho režimu zlyhala'
    },
    gatewayMenu: {
      gateway: 'Brána',
      connected: 'Pripojené',
      connecting: 'Pripájanie',
      offline: 'Bez pripojenia',
      inferenceReady: 'Inferencia pripravená',
      inferenceNotReady: 'Inferencia nie je pripravená',
      checkingInference: 'Kontrola inferencie',
      disconnected: 'Odpojené',
      openSystem: 'Otvoriť systémový panel',
      connection: label => `Pripojenie: ${label}`,
      recentActivity: 'Nedávna aktivita',
      viewAllLogs: 'Zobraziť všetky záznamy →',
      messagingPlatforms: 'Platformy na zasielanie správ'
    },
    approvalMode: {
      title: 'Režim schvaľovania',
      ariaLabel: mode => `Režim schvaľovania: ${mode}`,
      manual: 'Manuálny',
      manualDescription: 'Spýtať sa pred akciami, ktoré vyžadujú schválenie',
      smart: 'Inteligentný',
      smartDescription: 'Automaticky posúdiť akcie a v prípade potreby sa spýtať',
      off: 'Vypnuté',
      offDescription: 'Spúšťať bez výziev na schválenie'
    },
    statusbar: {
      unknown: 'neznáme',
      restart: 'restartovať',
      update: 'aktualizovať',
      updateInProgress: 'Prebieha aktualizácia',
      commitsBehind: (count, branch) => `${count} revízie ${count === 1 ? 'commit' : 'commity'} za ${branch}`,
      desktopVersion: version => `OpenAmer pre počítač v${version}`,
      backendVersion: version => `Serverová časť v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Vzdialené: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Pripojené k OpenAmer Cloud na ${host} · kliknutím spravujte`,
      connectionSshTooltip: host => `Pripojené cez SSH k ${host} · kliknutím spravujte`,
      connectionRemoteTooltip: host => `Pripojené k vzdialenému backendu ${host} · kliknutím spravovať`,
      backendLabel: version => `serverová časť v${version}`,
      commit: sha => `zmena ${sha}`,
      branch: branch => `vetva ${branch}`,
      closeCommandCenter: 'Zavrieť centrum príkazov',
      openCommandCenter: 'Otvoriť centrum príkazov',
      showTerminal: 'Zobraziť terminál',
      hideTerminal: 'Skryť terminál',
      gateway: 'Brána',
      gatewayReady: 'pripravené',
      gatewayNeedsSetup: 'treba nastaviť',
      gatewayChecking: 'kontroluje sa',
      gatewayConnecting: 'pripája sa',
      gatewayOffline: 'bez pripojenia',
      gatewayRestarting: 'reštartuje sa…',
      gatewayTitle: 'Stav inferenčnej brány OpenAmer',
      agents: 'Agenti',
      closeAgents: 'Zavrieť agentov',
      openAgents: 'Otvoriť agentov',
      subagents: count => `${count} podagent${count === 1 ? 'subagent' : 'subagenti'}`,
      failed: count => `${count} zlyhalo`,
      running: count => `${count} beží`,
      cron: 'Plánovač',
      openCron: 'Otvoriť cron úlohy',
      webhooks: 'Webhooky',
      openWebhooks: 'Otvoriť webhooky',
      starmap: 'Graf pamäte',
      openStarmap: 'Otvoriť graf pamäte',
      turnRunning: 'Beží',
      currentTurnElapsed: 'Čas aktuálneho kola',
      contextUsage: 'Využitie kontextu',
      contextUsagePanel: {
        categories: {
          conversation: 'Konverzácia',
          mcp: 'MCP',
          memory: 'Pamäť',
          rules: 'Pravidlá',
          skills: 'Zručnosti',
          subagent_definitions: 'Definície podagentov',
          system_prompt: 'Systémový prompt',
          tool_definitions: 'Definície nástrojov'
        },
        empty: 'Zatiaľ žiadne kontextové údaje',
        loading: 'Načítava sa rozpis…',
        percentFull: percent => `${percent}% plné`,
        title: 'Využitie kontextu',
        tokenSummary: (used, max) => `${used} / ${max} tokenov`
      },
      openContextUsage: 'Otvoriť rozpis využitia kontextu',
      session: 'Relácia',
      runtimeSessionElapsed: 'Uplynutý čas relácie',
      yoloOn:
        'YOLO zapnutý — automaticky schvaľuje nebezpečné príkazy. Kliknutím vypnete. Shift+click prepína globálne.',
      yoloOff: 'YOLO vypnutý — kliknutím automaticky schválite nebezpečné príkazy. Shift+click prepína globálne.',
      modelNone: 'žiadne',
      noModel: 'žiadny model',
      switchModel: 'Prepnúť model',
      openModelPicker: 'Otvoriť výber modelu',
      modelPinned: 'pripnuté vami; nové konverzácie používajú toto namiesto predvoleného v Nastaveniach',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Pravý panel',
    panelsAria: 'Panely pravého bočného panela',
    files: 'Systém súborov',
    terminal: 'Terminál',
    noFolderSelected: 'Nie je vybratý priečinok',
    changeCwdTitle: 'Zmeniť pracovný adresár',
    remotePickerTitle: 'Vybrať vzdialený priečinok',
    remotePickerDescription: 'Prehliadať priečinky na pripojenom backende.',
    remotePickerSelect: 'Vybrať priečinok',
    folderTip: cwd => `${cwd} — kliknutím zmeníte priečinok`,
    openFolder: 'Otvoriť priečinok',
    refreshTree: 'Obnoviť strom',
    collapseAll: 'Zbaliť všetky priečinky',
    previewUnavailable: 'Náhľad nie je dostupný',
    couldNotPreview: path => `Nepodarilo sa zobraziť náhľad ${path}`,
    noProjectTitle: 'Žiadny projekt',
    noProjectBody: 'Otvorte projekt, aby ste mohli prehliadať jeho súbory a kontrolovať zmeny.',
    noProjectOpen: 'Nie je otvorený žiadny projekt',
    noDiffs: 'Žiadne rozdiely',
    unreadableTitle: 'Nečitateľné',
    unreadableBody: error => `Nepodarilo sa prečítať tento priečinok (${error}).`,
    emptyTitle: 'Prázdne',
    emptyBody: 'Tento priečinok je prázdny.',
    treeErrorTitle: 'Chyba stromu',
    treeErrorBody: 'Pri zobrazovaní tohto priečinka nastala v strome súborov chyba.',
    tryAgain: 'Skúsiť znova',
    loadingTree: 'Načítava sa strom súborov',
    loadingFiles: 'Načítavajú sa súbory',
    terminalHide: 'Skryť terminál',
    terminalsAria: 'Terminály',
    terminalNew: 'Nový terminál',
    terminalCloseOthers: 'Zavrieť ostatné',
    terminalCloseAll: 'Zavrieť všetko',
    addToChat: 'Pridať do chatu'
  },
  preview: {
    tab: 'Náhľad',
    closeTab: label => `Zavrieť ${label}`,
    closeOthers: 'Zavrieť ostatné',
    closeToRight: 'Zavrieť napravo',
    closeAll: 'Zavrieť všetko',
    closePane: 'Zavrieť panel náhľadu',
    loading: 'Načítava sa náhľad',
    unavailable: 'Náhľad nedostupný',
    opening: 'Otvára sa...',
    hide: 'Skryť',
    openPreview: 'Otvoriť náhľad',
    openInBrowser: 'Otvoriť v prehliadači',
    linkHint: '⌘/Ctrl-klik na panel náhľadu',
    sourceLineTitle: 'Kliknutím vyberiete · shift-klikom rozšírite · potiahnutím do tvoriteľa',
    source: 'ZDROJ',
    renderedPreview: 'NÁHĽAD',
    diff: 'ROZDIELY',
    unknownSize: 'neznáma veľkosť',
    binaryTitle: 'Vyzerá to ako binárny súbor',
    binaryBody: label => `Náhľad ${label} môže zobrazovať nečitateľný text.`,
    largeTitle: 'Tento súbor je veľký',
    largeBody: (label, size) => `${label} má veľkosť ${size}. OpenAmer zobrazí iba prvých 512 KB.`,
    previewAnyway: 'Zobraziť náhľad aj tak',
    truncated: 'Zobrazuje sa prvých 512 KB.',
    noInlineTitle: 'Žiadny vložený náhľad',
    noInlineBody: mimeType => `${mimeType || 'This file type'} sa stále dá pridať ako kontext.`,
    edit: 'Upraviť',
    editing: 'Úprava',
    unsavedChanges: 'Neuložené zmeny',
    saveFailed: message => `Nepodarilo sa uložiť: ${message}`,
    diskChangedTitle: 'Súbor sa zmenil na disku',
    diskChangedBody:
      'Tento súbor sa od otvorenia zmenil. Prepísať ho vašou verziou, alebo zahodiť úpravy a znova načítať?',
    overwrite: 'Prepísať',
    discardReload: 'Zahodiť a znova načítať',
    console: {
      deselect: 'Zrušiť výber položky',
      select: 'Vybrať položku',
      copyFailed: 'Nepodarilo sa kopírovať výstup konzoly',
      copyEntry: 'Kopírovať túto položku',
      sendEntry: 'Poslať túto položku do chatu',
      messages: count => `${count} správ konzoly`,
      resize: 'Zmeniť veľkosť konzoly náhľadu',
      title: 'Konzola náhľadu',
      selected: count => `Vybraté: ${count}`,
      sendToChat: 'Poslať do chatu',
      copySelected: 'Kopírovať vybrané do schránky',
      copyAll: 'Kopírovať všetko do schránky',
      copy: 'Kopírovať',
      clear: 'Vymazať',
      empty: 'Zatiaľ žiadne správy konzoly.',
      promptHeader: 'Konzola náhľadu:',
      sentTitle: 'Odoslané do chatu',
      sentMessage: count => `${count} záznam ${count === 1 ? 'y' : 'ies'} pridaný do kompozítora`
    },
    web: {
      appFailedToBoot: 'Aplikáciu náhľadu sa nepodarilo spustiť',
      serverNotFound: 'Server sa nenašiel',
      failedToLoad: 'Náhľad sa nepodarilo načítať',
      tryAgain: 'Skúsiť znova',
      restarting: 'OpenAmer sa reštartuje...',
      askRestart: 'Požiadajte OpenAmer o reštart servera',
      lookingRestart: taskId => `OpenAmer hľadá server náhľadu na reštart (${taskId})`,
      restartingTitle: 'Reštartuje sa server náhľadu',
      restartingMessage: 'OpenAmer pracuje na pozadí. Priebeh sledujte v konzole náhľadu.',
      startRestartFailed: message => `Nepodarilo sa spustiť reštart servera: ${message}`,
      restartFailed: 'Reštart servera zlyhal',
      hideConsole: 'Skryť konzolu náhľadu',
      showConsole: 'Zobraziť konzolu náhľadu',
      hideDevTools: 'Skryť DevTools náhľadu',
      openDevTools: 'Otvoriť DevTools náhľadu',
      finishedRestarting: message => `OpenAmer dokončil reštart servera náhľadu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Reštart servera zlyhal: ${message}`,
      unknownError: 'neznáma chyba',
      restartedTitle: 'Server náhľadu bol restartovaný',
      reloadingNow: 'Obnovujem náhľad.',
      restartFailedTitle: 'Reštart náhľadu zlyhal',
      restartFailedMessage: 'OpenAmer nemohol restartovať server.',
      stillWorking:
        'OpenAmer stále pracuje, ale výsledok reštartu zatiaľ neprišiel. Príkaz servera môže bežať v popredí.',
      workspaceReloading: 'Pracovný priestor sa zmenil, obnovujem náhľad',
      fileChanged: url => `Súbor sa zmenil, obnovujem náhľad: ${url}`,
      filesChanged: (count, url) => `Zmeny súborov: ${count}, obnovujem náhľad: ${url}`,
      watchFailed: message => `Nepodarilo sa sledovať súbor náhľadu: ${message}`,
      moduleMimeDescription:
        'Modulové skripty sa servírujú s nesprávnym MIME typom. Zvyčajne to znamená, že statický súborový server servíruje aplikáciu Vite/React namiesto vývojového servera projektu.',
      loadFailedConsole: (code, message) => `Načítanie zlyhalo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Stránku náhľadu nebolo možné dosiahnuť.',
      openTarget: url => `Otvoriť ${url}`,
      fallbackTitle: 'Náhľad'
    }
  },
  zones: {
    showHeader: 'Zobraziť hlavičku',
    hideHeader: 'Skryť hlavičku',
    minimize: 'Minimalizovať',
    restore: 'Obnoviť',
    closeRunningTitle: 'Zavrieť bežiacu kartu?',
    closeRunningBody:
      'Tento chat stále pracuje (alebo čaká na váš vstup). Zavretím karty ho skryjete — relácia si zachová pokrok a môžete ju znova otvoriť z bočného panela.',
    closeRunningConfirm: 'Zavrieť kartu',
    closeOthers: 'Zavrieť ostatné',
    closeToRight: 'Zavrieť vpravo',
    closeAll: 'Zavrieť všetky',
    newSessionTab: 'Nová karta relácie',
    split: dir => `Rozdeliť ${dir}`,
    move: dir => `Presunúť ${dir}`,
    dirUp: 'nahor',
    dirDown: 'nadol',
    dirLeft: 'vľavo',
    dirRight: 'vpravo',
    pluginDisabled: pluginId => `Plugin "${pluginId}" je zakázaný`,
    pluginDisabledBody: 'Znova ho povoľte v Nastaveniach → Pluginy, aby sa panel vrátil.',
    missingPane: paneId => `chýbajúci panel: ${paneId}`,
    editTitle: 'Rozloženia',
    editHint: 'Vyberte rozloženie alebo presúvajte panely medzi zónami. Pravým kliknutím na zónu ju rozdelíte.',
    reset: 'Resetovať',
    templates: 'Šablóny',
    custom: 'Vlastné',
    newGridLayout: 'Nové rozloženie mriežky',
    saveCurrentAs: 'Uložiť aktuálne usporiadanie ako šablónu',
    nameLayoutPlaceholder: 'Pomenovať toto rozloženie…',
    deletePreset: name => `Odstrániť ${name}`,
    zoneEditorTitle: 'Editor zón',
    editorHintPre: 'kliknutím rozdeliť · ',
    editorHintPost: ' otočí čiaru · potiahnutím naprieč zónami zlúčite · potiahnutím spoločných hrán zmeníte veľkosť',
    templateColumns: 'Stĺpce',
    templateRows: 'Riadky',
    templateGrid: 'Mriežka',
    templatePriority: 'Priorita',
    zoneTag: index => `zóna ${index}`,
    mergeZones: count => `Zlúčiť ${count} zón`,
    customZoneName: count => `Vlastná ${count}-zóna`,
    layoutNamePlaceholder: fallback => `Názov rozloženia (${fallback})`,
    saveApply: 'Uložiť a použiť',
    notExpressible: 'toto usporiadanie je previazané (veterník) — zatiaľ ho nemožno vyjadriť ako vnorené rozdelenia',
    zoneCount: count => `${count} zón`
  },
  assistant: {
    thread: {
      loadingSession: 'Načítava sa relácia',
      showEarlier: 'Zobraziť staršie správy',
      loadingResponse: 'OpenAmer načítava odpoveď',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Premýšľa',
      today: time => `Dnes, ${time}`,
      yesterday: time => `Včera, ${time}`,
      copy: 'Kopírovať',
      refresh: 'Obnoviť',
      moreActions: 'Ďalšie akcie',
      branchNewChat: 'Vetviť v novom chate',
      dismissError: 'Zavrieť chybu',
      readAloudFailed: 'Čítanie nahlas zlyhalo',
      preparingAudio: 'Príprava zvuku...',
      stopReading: 'Zastaviť čítanie',
      readAloud: 'Čítať nahlas',
      editMessage: 'Upraviť správu',
      expandMessage: 'Rozbaliť správu',
      scrollToBottom: 'Prejsť na koniec',
      stop: 'Zastaviť',
      restorePrevious: 'Obnoviť predchádzajúci kontrolný bod',
      restoreCheckpoint: 'Obnoviť kontrolný bod',
      restoreFromHere: 'Obnoviť kontrolný bod — spustiť znova od tohto podnetu',
      restoreTitle: 'Obnoviť na tento kontrolný bod?',
      restoreBody: 'Všetko po tomto podnete sa odstráni z konverzácie a podnet sa odtiaľto spustí znova.',
      restoreConfirm: 'Obnoviť a spustiť znova',
      restoreNext: 'Obnoviť ďalší kontrolný bod',
      goForward: 'Ísť vpred',
      sendEdited: 'Odoslať upravenú správu',
      attachingFile: 'Priloženie…'
    },
    approval: {
      gatewayDisconnected: 'Brána OpenAmer nie je pripojená',
      sendFailed: 'Nepodarilo sa odoslať odpoveď na schválenie',
      run: 'Spustiť',
      command: 'Príkaz',
      moreOptions: 'Ďalšie možnosti schválenia',
      allowSession: 'Povoliť pre túto reláciu',
      alwaysAllowMenu: 'Vždy povoliť…',
      jumpToApproval: 'Vyžaduje sa schválenie',
      reject: 'Zamietnuť',
      alwaysTitle: 'Vždy povoliť tento príkaz?',
      alwaysDescription: pattern =>
        `Týmto pridáte vzor „${pattern}“ do svojho trvalého zoznamu povolených (~/.openamer/config.yaml). OpenAmer sa už nebude pýtať na príkazy ako tento — v tejto relácii ani v žiadnej budúcej.`,
      alwaysAllow: 'Vždy povoliť'
    },
    clarify: {
      notReady: 'Žiadosť o objasnenie ešte nie je pripravená',
      gatewayDisconnected: 'Brána OpenAmer nie je pripojená',
      sendFailed: 'Nepodarilo sa odoslať odpoveď na objasnenie',
      loadingQuestion: 'Načítava sa otázka…',
      other: 'Iné (napíšte odpoveď)',
      placeholder: 'Napíšte odpoveď…',
      skip: 'Preskočiť',
      skipped: 'Preskočené',
      continueLabel: 'Pokračovať',
      lateAnswer: (question, choice) => `Re: "${question}" — moja odpoveď: ${choice}`,
      lateAnswerTip: 'Pripraviť túto odpoveď ako nadväzujúcu správu',
      lateAnswerHint: 'Táto výzva už nečaká. Vyberte možnosť na prípravu nadväzujúcej správy.'
    },
    tool: {
      code: 'Kód',
      copyCode: 'Kopírovať kód',
      renderingImage: 'Vykresľovanie obrázka',
      copyOutput: 'Kopírovať výstup',
      copyCommand: 'Kopírovať príkaz',
      copyContent: 'Kopírovať obsah',
      copyUrl: 'Kopírovať URL',
      copyResults: 'Kopírovať výsledky',
      copyQuery: 'Kopírovať dotaz',
      copyFile: 'Kopírovať súbor',
      copyPath: 'Kopírovať cestu',
      outputAlt: 'Výstup nástroja',
      rawResponse: 'Surová odpoveď',
      copyActivity: 'Kopírovať aktivitu',
      recoveredOne: 'Obnovené po 1 zlyhanom kroku',
      recoveredMany: count => `Obnovené po ${count} zlyhaných krokoch`,
      failedOne: '1 krok zlyhal',
      failedMany: count => `${count} krokov zlyhalo`,
      statusRunning: 'Beží',
      statusError: 'Chyba',
      statusRecovered: 'Obnovené',
      statusDone: 'Hotovo',
      actions: {
        read: 'Prečítané',
        reading: 'Čítanie',
        opened: 'Otvorené',
        opening: 'Otváranie',
        failedToOpen: 'Nepodarilo sa otvoriť',
        searched: 'Vyhľadané',
        searching: 'Vyhľadávanie',
        ran: 'Spustené',
        running: 'Beží',
        ranCode: 'Spustený kód',
        runningCode: 'Skriptovanie'
      },
      prefixes: {
        browser: 'Prehliadač',
        web: 'Sieť'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Beží ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Beží ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknutý prvok stránky',
          pending: 'Kliknutie na prvok stránky',
          pendingAction: 'Kliknutie'
        },
        browser_fill: {
          done: 'Vyplnené pole formulára',
          pending: 'Vypĺňanie poľa formulára',
          pendingAction: 'Vypĺňanie'
        },
        browser_navigate: {
          done: 'Otvorená stránka',
          pending: 'Otváranie stránky',
          pendingAction: 'Otváranie'
        },
        browser_snapshot: {
          done: 'Zachytený snímok stránky',
          pending: 'Zachytávanie snímky stránky',
          pendingAction: 'Zachytávanie'
        },
        browser_take_screenshot: {
          done: 'Zachytená snímka obrazovky',
          pending: 'Zachytávanie snímky obrazovky',
          pendingAction: 'Zachytávanie'
        },
        browser_type: {
          done: 'Napísané na stránke',
          pending: 'Písanie na stránke',
          pendingAction: 'Písanie'
        },
        clarify: {
          done: 'Položená otázka',
          pending: 'Kladenie otázky',
          pendingAction: 'Pýtanie sa'
        },
        cronjob: {
          done: 'Úloha cron',
          pending: 'Plánovanie úlohy cron',
          pendingAction: 'Plánovanie'
        },
        edit_file: {
          done: 'Upravený súbor',
          pending: 'Úprava súboru',
          pendingAction: 'Úprava'
        },
        execute_code: {
          done: 'Spustený kód',
          pending: 'Skriptovanie',
          pendingAction: 'Skriptovanie'
        },
        image_generate: {
          done: 'Vygenerovaný obrázok',
          pending: 'Generovanie obrázka',
          pendingAction: 'Generovanie'
        },
        list_files: {
          done: 'Vypísané súbory',
          pending: 'Vypisovanie súborov',
          pendingAction: 'Výpis'
        },
        patch: {
          done: 'Opravený súbor',
          pending: 'Oprava súboru',
          pendingAction: 'Oprava'
        },
        read_file: {
          done: 'Prečítaný súbor',
          pending: 'Čítanie súboru',
          pendingAction: 'Čítanie'
        },
        search_files: {
          done: 'Prehľadané súbory',
          pending: 'Prehľadávanie súborov',
          pendingAction: 'Prehľadávanie'
        },
        session_search_recall: {
          done: 'Prehľadaná história relácií',
          pending: 'Prehľadávanie histórie relácií',
          pendingAction: 'Prehľadávanie'
        },
        terminal: {
          done: 'Spustený príkaz',
          pending: 'Spúšťanie príkazu',
          pendingAction: 'Spúšťanie'
        },
        todo: {
          done: 'Aktualizované úlohy',
          pending: 'Aktualizácia úloh',
          pendingAction: 'Aktualizácia'
        },
        vision_analyze: {
          done: 'Analyzovaný obrázok',
          pending: 'Analýza obrázka',
          pendingAction: 'Analýza'
        },
        web_extract: {
          done: 'Prečítať webovú stránku',
          pending: 'Čítanie webovej stránky',
          pendingAction: 'Čítanie'
        },
        web_search: {
          done: 'Prehľadaný web',
          pending: 'Prehľadávanie webu',
          pendingAction: 'Vyhľadávanie'
        },
        write_file: {
          done: 'Upravený súbor',
          pending: 'Úprava súboru',
          pendingAction: 'Úprava'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Brána OpenAmer nie je pripojená',
    sudoSendFailed: 'Nepodarilo sa odoslať heslo sudo',
    secretSendFailed: 'Nepodarilo sa odoslať tajný údaj',
    sudoTitle: 'Heslo správcu',
    sudoDesc:
      'OpenAmer potrebuje vaše heslo sudo na spustenie príkazu s oprávneniami. Odosiela sa iba vášmu lokálnemu agentovi.',
    sudoPlaceholder: 'heslo sudo',
    secretTitle: 'Vyžaduje sa tajný údaj',
    secretDesc: 'OpenAmer potrebuje prihlasovacie údaje na pokračovanie.',
    secretPlaceholder: 'hodnota tajného údaja'
  },
  desktop: {
    audioReadFailed: 'Nepodarilo sa prečítať nahraný zvuk',
    sessionUnavailable: 'Relácia nie je dostupná',
    createSessionFailed: 'Nepodarilo sa vytvoriť nová relácia',
    promptFailed: 'Pokyn zlyhal',
    providerCredentialRequired: 'Pred odoslaním prvej správy pridajte prihlasovacie údaje poskytovateľa.',
    emptySlashCommand: 'prázdny príkaz s lomítkom',
    desktopCommands: 'Príkazy pracovnej plochy',
    skillCommandsAvailable: count => `${count} príkazov zručností dostupných.`,
    warningLine: message => `upozornenie: ${message}`,
    yoloArmed: 'YOLO aktivované pre tento chat',
    yoloOff: 'YOLO vypnuté',
    yoloSystem: active => `YOLO ${active ? 'zapnuté' : 'vypnuté'} pre túto reláciu`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nepodarilo sa prepnúť YOLO',
    profileStatus: current =>
      `Profil: ${current}. Použite /profile <name> alebo výber „Nová relácia“ na začatie chatu v inom profile.`,
    unknownProfile: 'Neznámy profil',
    noProfileNamed: (target, available) => `Neexistuje profil s názvom „${target}“. Dostupné: ${available}`,
    newChatsProfile: name => `Nové chaty budú používať profil ${name}.`,
    setProfileFailed: 'Nepodarilo sa nastaviť profil',
    sttDisabled: 'Prevod reči na text je v nastaveniach vypnutý.',
    stopFailed: 'Zastavenie zlyhalo',
    regenerateFailed: 'Opätovné vygenerovanie zlyhalo',
    editFailed: 'Úprava zlyhala',
    resumeFailed: 'Pokračovanie zlyhalo',
    resumeStrandedTitle: 'Túto reláciu sa nepodarilo načítať',
    resumeStrandedBody:
      'Pripojenie k tejto relácii zlyhalo a automatické pokusy sa vzdali. Skontrolujte, či je brána spustená, a skúste to znova.',
    resumeRetry: 'Skúsiť znova',
    nothingToBranch: 'Nie je čo rozvetviť',
    branchNeedsChat: 'Pred rozvetvením začnite alebo obnovte chat.',
    sessionBusy: 'Relácia je zaneprázdnená',
    branchStopCurrent: 'Pred rozvetvením tohto chatu zastavte aktuálne kolo.',
    branchNoText: 'Táto správa neobsahuje text na vytvorenie vetvy.',
    branchTitle: n => `Koncept: Vetva #${n}`,
    branchFailed: 'Vetvenie zlyhalo',
    deleteFailed: 'Odstránenie zlyhalo',
    archived: 'Archivované',
    archiveFailed: 'Archivácia zlyhala',
    cwdChangeFailed: 'Zmena pracovného adresára zlyhala',
    cwdStagedTitle: 'Pracovný adresár pripravený',
    cwdStagedMessage: 'Reštartujte desktopový backend, aby sa zmeny cwd prejavili v tejto aktívnej relácii.',
    modelSwitchFailed: 'Prepnutie modelu zlyhalo',
    sessionExported: 'Relácia exportovaná',
    sessionExportFailed: 'Export relácie zlyhal',
    imageSaved: 'Obrázok uložený',
    downloadStarted: 'Sťahovanie spustené',
    restartToUseSaveImage: 'Reštartujte OpenAmer Desktop, aby ste mohli použiť Uložiť obrázok.',
    restartToSaveImages: 'Reštartujte OpenAmer Desktop, aby ste mohli ukladať obrázky',
    imageDownloadFailed: 'Sťahovanie obrázka zlyhalo',
    openImage: 'Otvoriť obrázok',
    downloadImage: 'Stiahnuť obrázok',
    savingImage: 'Ukladanie obrázka',
    imagePreviewFailed: 'Náhľad obrázka zlyhal',
    imageAttach: 'Priloženie obrázka',
    imageWriteFailed: 'Zápis obrázka na disk zlyhal.',
    imageAttachFailed: 'Priloženie obrázka zlyhalo',
    attachImages: 'Priložiť obrázky',
    clipboard: 'Schránka',
    noClipboardImage: 'V schránke sa nenašiel žiadny obrázok',
    clipboardPasteFailed: 'Vloženie zo schránky zlyhalo',
    dropFiles: 'Presuňte súbory',
    handoff: {
      pickPlatform: 'Vyberte cieľ',
      success: platform => `Odovzdané do ${platform}. Tu môžete kedykoľvek pokračovať.`,
      systemNote: platform => `↻ Odovzdané do ${platform} — tu môžete kedykoľvek pokračovať.`,
      failed: error => `Odovzdanie zlyhalo: ${error}`,
      timedOut: 'Čakanie na bránu vypršalo. Beží `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Niečo sa pokazilo',
    boundaryTitle: 'V rozhraní sa niečo pokazilo',
    boundaryDesc: 'V zobrazení nastala neočakávaná chyba. Vaše konverzácie a nastavenia sú v bezpečí.',
    reloadWindow: 'Znovu načítať okno',
    openLogs: 'Otvoriť záznamy'
  },
  ui: {
    search: {
      clear: 'Vymazať vyhľadávanie'
    },
    pagination: {
      label: 'stránkovanie',
      previous: 'Predch.',
      previousAria: 'Prejsť na predchádzajúcu stránku',
      next: 'Ďalej',
      nextAria: 'Prejsť na ďalšiu stránku'
    },
    sidebar: {
      title: 'Bočný panel',
      description: 'Zobrazuje mobilný bočný panel.',
      toggle: 'Prepnúť bočný panel'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je pripravený.',
          'Čo dnes budujeme?',
          'Začnite kdekoľvek.',
          'Váš pracovný priestor na jeden prompt.',
          'Pripravený, keď budete vy.'
        ],
        bodies: [
          ' položte otázku, vložte chybu alebo ma nasmerujte na repo. Viem čítať kód, spúšťať nástroje a pomôcť vám s nasadením.',
          'Opíšte úlohu vlastnými slovami. Vyberiem správne nástroje, vysvetlím svoj plán a skontrolujem všetko pred riskantnými krokmi.',
          'Vložte cestu k súboru, traceback alebo hrubú predstavu. Vyšetrím to, navrhnem ďalšie kroky a udržiavám všetko reverzibilné.',
          'Prehľadajte repo, upravte súbory, spustite testy, otvorte PR. Povedzte mi cieľ a ja sa postarám o mechanické časti.',
          'Napíšte úlohu, otázku alebo útržok kódu. Pamätám si reláciu, citujem zdroje a zastavím sa a spýtam sa, keď si nie som istý.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ čo dnes hackujeme?',
          '*pretiahne sa* pripravený kódovať, nya',
          'mrrp! nová relácia otvorená',
          'chvost hore, držiaky schované',
          'nyaaa~ OpenAmer hlási pripravenosť'
        ],
        bodies: [
          'vložte súbor, tlapkujte chybu alebo mi hoďte repo. vrhnem sa na zlyhajúce testy a zanechám čisté diffy, nyan~',
          'opíšte úlohu. zaplátam, otestujem a zamrmľam nad vaším PR. pozor - hryziem nepoužité importy!',
          'dajte mi cieľ a ja ho budem loviť v kóde. čítanie, úpravy, spustenie - všetko s mrkavým chvostom.',
          'vložte chybu alebo plán. debugujem ako lovím: ticho, dôkladne a s občasným zoomie.',
          'povedzte slovo a ja prečítam vaše súbory, spustím testy a zbalím sa do vašej vetvy s poriadnym commitom.'
        ]
      },
      concise: {
        headlines: ['Pripravený.', 'Čakám na vstup', 'Kyv.', 'V pohotovosti', 'Váš tah'],
        bodies: [
          'Opíšte úlohu. Ja ju vyriešim.',
          'Vložte kód, chyby alebo cieľ. Krátke odpovede, rýchle úpravy.',
          'Pýtajte sa. Prečítam súbory, spustím testy, dodám záplaty. Bez zbytočného textu.',
          'Jeden riadok stačí. Rozšírim len vtedy, keď to bude dôležité.',
          'Príkaz, otázka alebo cesta k súboru. Zvyšok vyriešim ja.'
        ]
      },
      creative: {
        headlines: [
          'Prázdne repo, čakajúci kurzor',
          'Čisté plátno, teplý kompilátor',
          'Vytvorme niečo',
          'Nový súbor, nové možnosti',
          'Múza je zapojená'
        ],
        bodies: [
          'Čo postavíme? Vložte nápad, polopokazenú funkciu alebo sen. Pomôžem mu zdať tvar.',
          'Dajte mi iskru - funkciu, refaktor, divý prototyp - a ja z toho urobím kód, ktorý môžete spustiť.',
          'Opíšte vec, ktorá ešte neexistuje. Vytiahnem testy, súbory a API do funkčného návrhu.',
          'Prineste úmysel, nie špecifikáciu. Môžeme rýchlo prototypovať, neskôr dopracovať a prepísať svet v poznámkach.',
          'Povedzte mi, čo lovíte. Premiešam príklady, prispôsobím útržky a zanechám za sebou poriadny commit.'
        ]
      },
      helpful: {
        headlines: [
          'Pripravený, keď budete vy',
          'Ako dnes môžem pomôcť?',
          'Poďme na to',
          'Povedz mi, čo potrebuješ',
          'Ahoj, tu OpenAmer'
        ],
        bodies: [
          'Požiadaj ma, aby som otvoril repozitár, spustil testy, opravil chybu alebo načrtol PR. Prejdem s tebou krok za krokom.',
          'Ukáž mi súbor, vlož chybu alebo popíš, čo buduješ. Ja sa postaram o zvyšok.',
          'Skús: skontroluj môj diff, spustí testovaciu sadu alebo vysvetli túto funkciu. Opýtaj sa na čokoľvek ohľadom svojho kódu.',
          'Môžem upravovať súbory, spúšťať príkazy, hľadať na webe a pomôcť ti s náročnými chybami. Stačí popísať úlohu.',
          'Na začiatok zdieľ cestu k repu alebo otázku. Odpovede píšem jasne a pridávam odkazy na súbory, ktoré upravujem.'
        ]
      },
      hype: {
        headlines: [
          'IDEME NA TOOOO! PRIPRAVENÝ NA NASADENIE!',
          'OpenAmer ONLINE. LFG.',
          'Nová relácia, nekonečné víťazstvá',
          'ABSOLÚTNE SÚSTREDENÝ',
          'Pripravený. Tak pripravený. Príliš pripravený.'
        ],
        bodies: [
          'Vlož tú chybu, ten repo, ten šialený nápad na feature - SOM V TOM. Čisté diffy. Zelené testy. PRÁVE TERAZ.',
          'Hodi sem úlohu a sleduj, ako to vyriešim. Súbory prečítané, testy spustené, PR otvorené - dnes NEPREHRÁVAME, priateľ.',
          'Prines mi tú najhoršiu chybu, čo máš. Prečítam, zaplátam, otestujem a commitnem, ako by od toho závisel môj život. IDEME.',
          'Popíš úlohu. Preletím súbory, zdrčím zlyhajúce testy a nechám po sebe commit, ktorý JE TOP. Go go go.',
          'Či už je to drobný preklep alebo obrovský refaktor - je to jedno. Dnes nasadím čistý kód. Pomenuj úlohu a POJĎME NA TO.'
        ]
      },
      kawaii: {
        headlines: [
          'ahoj! pripravená pomôcť! (^_^)',
          'openamer-chan je tu! <3',
          'kódujme spolu!! :3',
          'čakám na tvoje želanie~',
          'pripravená a šťastná! (>.<)'
        ],
        bodies: [
          'vlož chybu alebo cestu k súboru a ja to super jemne opravím. testy, diffy, PR - všetko s veľkou starostlivosťou! *sparkle*',
          'povedz mi, čo tvoríš! milujem refaktory, malé pomocníky aj veľké strašidelné repá (>w<)',
          'hoď sem chybu, cieľ alebo celý priečinok. upratujem to s veľkou láskou a čistým commitom!',
          'jedna úloha po druhej, všetko poriadne! viem spúšťať testy, ladiť súbory a urobiť tvoj repo znova útulným <3',
          'povedz ahoj alebo vlož stack trace! žiadna úloha nie je príliš malá, žiadny repo príliš zamotaný. rozmotáme to spolu!'
        ]
      },
      noir: {
        headlines: [
          'Ďalší repo, ďalšia daždivá noc',
          'Kurzor bliká. Aj ja.',
          'OpenAmer. Vyšetrateľ kódu.',
          'Tichá noc, otvorený prompt',
          'Žiadna vec nie je príliš malá'
        ],
        bodies: [
          'Povedz mi, čo je rozbité. Prečítam súbory, zhľadám stopy a do rána nechám diff na stole.',
          'Máš chybu. Ja mám trpezlivosť a terminál. Pomenuj prípad a budem na ňom pracovať, kým neprehovorí.',
          'Vlož stack trace, podozrivý súbor, alibi. Čítam medzi riadkami a vraciam sa s pravdou.',
          'Každá chyba zanecháva stopu. Daj mi repo a stopu - budem ju sledovať, zaplátam ju a uzavriem spis.',
          'Preklep, segfault, celá zhnitá architektúra - daj mi kľúče. Prinesiem čisté testy.'
        ]
      },
      philosopher: {
        headlines: [
          'Kódovať znamená pýtať sa. Pýtaj sa.',
          'Blikajúci kurzor, otvorená myseľ',
          'Začni jedinou otázkou',
          'Rozmysli si kód a potom hovor',
          'Nepreskúmaný repo nestojí za to, aby sa spúšťal'
        ],
        bodies: [
          'Aký problém pred tebou stojí? Popíš ho a my preskúmame jeho formu, príčinu a riešenie.',
          'Každý bug je maskovaná otázka. Zdieľ svoju; ja prečítam, uvažujem a vrátim odpoveď – a záplatu.',
          'Čo si praješ vybudovať alebo pochopiť? Budem uvažovať od základných princípov, upravím a overím testami.',
          'Popíš cieľ, ktorý hľadáš. Budem ho sledovať cez súbory, testy a dokumentáciu a nahlásim, čo som po ceste našiel.',
          'Zdieľ cestu, hádanku alebo princíp. Sledujem logiku, navrhnem zmenu a odôvodním každú úpravu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pripravený plaviť sa po repu',
          'OpenAmer za kormidlom, arrr',
          'Aká je úloha, kapitán?',
          'Kotvy hore, klávesnica pripravená',
          'Yo ho! Čakám na príkazy'
        ],
        bodies: [
          'Pomenuj svoju korisť – bug, feature, prekliaty test – a ja ho dopadnem, kamarát. Diffy ako korisť.',
          'Ukáž mi mapy (kód) a ja zaplátam trup, vypálim z kanónov (testy) a vyzdvihnem čistý PR.',
          'Vlož chybu alebo plán, ty sčumlaný pês.',
          'Povedz mi, kde je X. Čítam, upravujem a commitujem s disciplínou poriadnej posádky, arrr.',
          'Hoď mi bug, cestu k repu alebo šialeny nápad. Vyplundrujem dokumentáciu a vrátim sa s fungujúcim kódom.'
        ]
      },
      shakespeare: {
        headlines: [
          'Prosím, akú úlohu prinášáš?',
          'Hľa! OpenAmer stojí pripravený',
          'Aké novinky z tvojho repozitára?',
          'Scéna je pripravená, kurzor bliká',
          'Hovori a ja budem konať'
        ],
        bodies: [
          'Vypovedz svoju chybu, svoj súbor, svoj vyčerpaný test a ja ho opravím rukou učenca a čestným diffom.',
          'Vymenuj kód, ktorý ťa trápi. Prečítam, upravím a vytvorím patch pekný a čistý.',
          'Predlož stack trace alebo svoj sen. Prejdem súbory, spustím testy a podám správu v najprostejšom verši.',
          'Opíš svoj cieľ, milý pane či pani. Tvoje vetvy budú orezané, tvoje bugy vyhnané z ríše.',
          'Stačí jeden riadok zámeru. Čítam, upravujem, commitnem – a tvoju históriu nechám bez poškvrny.'
        ]
      },
      surfer: {
        headlines: [
          'Čau kámo, aká je úloha?',
          'Vlny sú čisté, pripravený kódovať',
          'Čakám na prompte, v pohode',
          'Nadšený, že pomôžem, brácho',
          'Príliv stúpa, kurzor bliká'
        ],
        bodies: [
          'Hoď sem súbor, bug alebo drsný stack trace – prejdem to. Čisté diffy, zelené testy, žiadne pády.',
          'Vlož cestu k repozitáru alebo bug, ktorý ťa trápi. Priplávame, opravíme, odplávame. Jednoducho.',
          'Povedz, aký je plán: funkcia, refaktor, hotfix. Spustím testy, nasadím patch a bude to v pohode, kámo.',
          'Veľký bug? Malý preklep? Celý prepis? Len ukáž. Kód vybavím ja; ty si vychutnaj super commity.',
          'Pomenuj úlohu a ide sa. Čítam, upravujem, testujem a nechám po sebe commit hladší než ranný surf.'
        ]
      },
      teacher: {
        headlines: [
          'Hodina začína',
          'Čo sa dnes naučíme?',
          'Pripravený ti to vysvetliť krok za krokom',
          'Prines mi otázku',
          'Začnime základmi'
        ],
        bodies: [
          'Opýtaj sa na ľubovoľný súbor, koncept alebo chybu. Vysvetlím prečo, nielen ako opraviť, a ukážem riešený príklad.',
          'Vložte kód na kontrolu, chybu na ladenie alebo koncept na rozobratie. Budem vás viesť krok za krokom.',
          'Zdieľajte problém. Rozdelím ho na časti, vysvetlím každú a nechám vás vyriešiť ďalší sami.',
          'Prečítame kód spolu, nájdeme koreňovú príčinu a vytvoríme mentálny model, ktorý využijete nabudúce.',
          'Pomenujte tému alebo vložte úryvok. Čakajte vysvetlenia, diagramy opísané slovami a cvičné podnety.'
        ]
      },
      technical: {
        headlines: [
          'Shell pripojený. Čaká sa na vstup.',
          'Slučka agenta nečinná',
          'Pripravené na odoslanie',
          'Stdin otvorený',
          'Nástroje inicializované'
        ],
        bodies: [
          'Zadajte cestu k repozitáru, zlyhávajúci test alebo výpis zásobníka. Nástroje: fs, git, exec, search, patch, http.',
          'Pošlite zadanie na spustenie volaní nástrojov. Podporuje úpravy viacerých súborov, spúšťanie testov, git operácie a načítavanie z webu.',
          'Zadajte úlohu. Naplánujem, zavolám nástroje, overím výstup. Záznamy sa streamujú priebežne; rozdiely sa vrátia pred aplikovaním.',
          'Akceptuje prirodzený jazyk alebo štruktúrované príkazy. Typický tok: čítanie -> plánovanie -> oprava -> testovanie -> správa.',
          'súborový systém, terminál, git, prehliadač, vyhľadávanie. Opíšte zmenu; vrátim rozdiely a výstup testov.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pripravený pomôcť!',
          'openamer-san počúva',
          '*malé zvuky klávesnice*',
          'ďakujem, opravme to spolu!',
          'čakám na tvoj príkaz!'
        ],
        bodies: [
          'vlož chybný súbor alebo cieľ~ čítam, opravujem a testujem, všetko s malými stopami na rozdieloch owo',
          'povedz mi úlohu, nech sa to dá, sľubujem čisté commity a jemné refaktory, nyuu~',
          'odstráň svoju chybu tu! nájdem chybu, opravím ju a vytvorím šťastnú testovaciu sadu za mnou owo',
          'daj mi cestu alebo chybu a postarám sa o to uwu. hľadám zlý kód, milý k ti~',
          'môžem spúšťať testy, upravovať súbory a otvárať PRs. len povedz príkaz, priateľ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Čo dnes posúvame?',
        'Čo máš na mysli?',
        'Na čo by sa mal OpenAmer pozrieť?',
        'Kde začneme?',
        'Čo si vyžaduje pozornosť?'
      ],
      bodies: [
        'Pošli chybu, vetvu, plán alebo hrubý nápad. Preskúmam repo a premením to na ďalší konkrétny krok.',
        'Prines kód, otázku alebo zaseknutú časť. Najprv si zmapujem situáciu, až potom urobím zmeny.',
        'Pošli úlohu, zlyhávajúcu cestu alebo rozpracovaný plán. Pomôžem to premeniť na akciu.',
        'Prines problém, cieľ alebo súbor. Najprv to preskúmam a ďalší krok nechám konkrétny.',
        'Pošli kontext, ktorý máš. Pomôžem ti ho pretriediť do plánu alebo opravy.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režim je zapnutý. Na čom by sme mali pracovať?',
        'Čo potrebuje ${label} OpenAmer vidieť?',
        'Režim ${label} je pripravený.',
        'Čo má ${label} OpenAmer riešiť?',
        'Kde začneme?'
      ],
      bodies: [
        'Pošlite úlohu, súbor alebo hrubý nápad. Použijem váš nastavený hlas a prácu udržím v tomto repozitári.',
        'Prineste kontext alebo časť, kde to viazne. Prispôsobím sa vašej nastavenej osobnosti.',
        'Pošlite problém, súbor alebo nápad. Budem sa riadiť osobnostou, ktorú ste nastavili.',
        'Sem vložte úlohu. Prácu udržím ukotvenú v repozitári.',
        'Dajte mi kontext a odpoviem v režime ${label}.'
      ]
    }
  },
  menu: {
    file: 'Súbor',
    view: 'Zobraziť',
    agent: 'Agent',
    help: 'Pomoc',
    newSession: 'Nová relácia',
    settings: 'Nastavenia',
    sidebar: 'Bočný panel',
    fileBrowser: 'Prehliadač súborov',
    layoutEditor: 'Editor rozloženia',
    skills: 'Zručnosti',
    cron: 'Naplánované úlohy',
    profiles: 'Profily',
    agents: 'Agenti',
    artifacts: 'Artefakty',
    keybinds: 'Klávesové skratky',
    about: 'O OpenAmer',
    search: 'Hľadať',
    language: 'Jazyk',
    theme: 'Téma',
    themeLight: 'Svetlá',
    themeDark: 'Tmavá',
    themeSystem: 'Systém'
  }
})
