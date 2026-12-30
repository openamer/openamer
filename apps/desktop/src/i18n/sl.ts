import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/sl'

// sl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sl = defineLocale({
  common: {
    apply: 'Uporabi',
    back: 'Nazaj',
    save: 'Shrani',
    saving: 'Shranjevanje…',
    cancel: 'Prekliči',
    change: 'Spremeni',
    choose: 'Izberi',
    clear: 'Počisti',
    close: 'Zapri',
    collapse: 'Skrči',
    confirm: 'Potrdi',
    connect: 'Poveži',
    connecting: 'Povezovanje',
    continue: 'Nadaljuj',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Kopiranje ni uspelo',
    delete: 'Izbriši',
    docs: 'Dokumentacija',
    done: 'Končano',
    error: 'Napaka',
    expand: 'Razširi',
    failed: 'Ni uspelo',
    formatJson: 'Oblikuj JSON',
    free: 'Brezplačno',
    loading: 'Nalaganje…',
    notSet: 'Ni nastavljeno',
    refresh: 'Osveži',
    remove: 'Odstrani',
    replace: 'Zamenjaj',
    retry: 'Poskusi znova',
    run: 'Zaženi',
    send: 'Pošlji',
    set: 'Nastavi',
    skip: 'Preskoči',
    update: 'Posodobi',
    tryHint: term => `Poskusite „${term}“`,
    on: 'Vklopljeno',
    off: 'Izklopljeno'
  },
  fileMenu: {
    revealFinder: 'Prikaži v Finderju',
    revealExplorer: 'Prikaži v Raziskovalcu',
    revealFileManager: 'Odpri nadrejeno mapo',
    revealInSidebar: 'Prikaži v drevesu datotek',
    copyPath: 'Kopiraj pot',
    copyRelativePath: 'Kopiraj relativno pot',
    rename: 'Preimenuj…',
    delete: 'Izbriši',
    renameTitle: 'Preimenovanje',
    renameLabel: 'Novo ime',
    deleteTitle: name => `Želite izbrisati ${name}?`,
    deleteBody: 'Premaknjeno bo v Koš — od tam ga lahko obnovite.',
    pathCopied: 'Pot je kopirana'
  },
  boot: {
    ready: 'OpenAmer Desktop je pripravljen',
    desktopBootFailedWithMessage: message => `Zagon namizja ni uspel: ${message}`,
    steps: {
      connectingGateway: 'Povezovanje z namiznim prehodom',
      loadingSettings: 'Nalaganje nastavitev OpenAmer',
      loadingSessions: 'Nalaganje nedavnih sej',
      startingDesktopConnection: 'Zagon namizne povezave',
      startingOpenAmerDesktop: 'Zaganjanje OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proces OpenAmer v ozadju se je končal.',
      backgroundExitedDuringStartup: 'Proces OpenAmer v ozadju se je končal med zagonom.',
      backendStopped: 'Hrbteni sistem se je ustavil',
      desktopBootFailed: 'Zagon namizja ni uspel',
      gatewayConnectionLost: 'Izgubljena povezava s prehodom',
      gatewaySignInRequired: 'Zahtevana je prijava v prehod',
      ipcBridgeUnavailable: 'Most IPC namizja ni na voljo.'
    },
    failure: {
      title: 'OpenAmer se ni zagnal',
      description:
        'Prehod v ozadju se ni zagnal. Poskusite enega od korakov obnovitve spodaj. Nič tu ne izbriše vaših pogovorov ali nastavitev.',
      remoteTitle: 'Zahtevana je prijava v oddaljeni prehod',
      remoteDescription:
        'Vaša seja oddaljenega prehoda je potekla. Ponovno se prijavite za ponovno povezavo. Nič tu ne izbriše vaših pogovorov ali nastavitev.',
      retry: 'Poskusi znova',
      repairInstall: 'Popravi namestitev',
      useLocalGateway: 'Uporabi lokalni prehod',
      gatewaySettings: 'Nastavitve prehoda',
      back: 'Nazaj',
      openLogs: 'Odpri dnevnike',
      repairHint: 'Popravljanje znova zažene namestitveni program in lahko traja nekaj minut na novem računalniku.',
      remoteSignInHint: signInLabel =>
        `Odjavi shranjeno sejo oddaljenega brskalnika in nato odpre ${signInLabel}. Uporabite „Uporabi lokalni prehod“ za vrnitev na vgrajeni zaledni sistem.`,
      signOutAndSignIn: 'Odjava in prijava',
      remoteFailureHint: 'Preverite URL in prijavo v nastavitvah prehoda ali preklopite na lokalni prehod.',
      hideRecentLogs: 'Skrij nedavne dnevnike',
      showRecentLogs: 'Prikaži nedavne dnevnike',
      signedInTitle: 'Prijavljeno',
      signedInMessage: 'Ponovno povezovanje z oddaljenim prehodom…',
      signInIncompleteTitle: 'Prijava ni popolna',
      signInIncompleteMessage: 'Okno za prijavo se je zaprlo, preden je bilo preverjanje pristnosti končano.',
      signInFailed: 'Prijava ni uspela',
      signInToRemoteGateway: 'Prijavite se v oddaljeni prehod',
      signInWithProvider: provider => `Prijavite se z ${provider}`,
      identityProvider: 'vaš ponudnik identitete'
    }
  },
  notifications: {
    region: 'Obvestila',
    hide: 'Skrij',
    show: 'Prikaži',
    more: count => `${count} več ${count === 1 ? 'obvestilo' : 'obvestila'}`,
    clearAll: 'Počisti vse',
    dismiss: 'Zapri obvestilo',
    details: 'Podrobnosti',
    copyDetail: 'Kopiraj podrobnosti',
    copyDetailFailed: 'Podrobnosti obvestila niso mogle biti kopirane',
    backendOutOfDateTitle: 'Zaledni sistem je zastarel',
    backendOutOfDateMessage:
      'Vaš zaledni sistem OpenAmer je starejši od te namizne različice in morda ne deluje pravilno. Posodobite ga za usklajenost.',
    installMethodUnsupportedTitle: 'Nepodprt način namestitve',
    updateOpenAmer: 'Posodobi OpenAmer',
    updateReadyTitle: 'Posodobitev je pripravljena',
    updateReadyMessage: count => `${count} nova ${count === 1 ? 'sprememba' : 'spremembe'} je na voljo.`,
    seeWhatsNew: 'Oglejte si novosti',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT potrebuje ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs je zavrnil ključ API (401).',
      gatewayAuthFailed: 'Overjanje prehoda ni uspelo — preverite svoj API_SERVER_KEY.',
      methodNotAllowed:
        'Namizni zaledni sistem je zavrnil to zahtevo (405 Method Not Allowed). Poskusite znova zagnati OpenAmer Desktop.',
      microphonePermission: 'Dovoljenje za mikrofon je bilo zavrnjeno.',
      openaiRejectedApiKey: 'OpenAI je zavrnil ključ API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je zavrnil ključ API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS potrebuje VOICE_TOOLS_OPENAI_KEY ali OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Nastavite pretvorbo govora v besedilo za uporabo glasnega načina.',
      couldNotStartSession: 'Glasovne seje ni bilo mogoče začeti',
      microphoneAccessDenied: 'Dostop do mikrofona je bil zavrnjen.',
      microphoneConstraintsUnsupported: 'Omejitve mikrofona niso podprte na tej napravi.',
      microphoneFailed: 'Napaka mikrofona',
      microphoneInUse: 'Mikrofon že uporablja druga aplikacija.',
      microphonePermissionDenied: 'Dovoljenje za mikrofon je bilo zavrnjeno.',
      microphoneStartFailed: 'Snemanja z mikrofonom ni bilo mogoče začeti.',
      microphoneUnsupported: 'To okolje ne podpira snemanja z mikrofonom.',
      noMicrophone: 'Mikrofona ni bilo mogoče najti.',
      noSpeechDetected: 'Govora ni bilo zaznano',
      playbackFailed: 'Predvajanje glasu ni uspelo',
      recordingFailed: 'Snemanje glasu ni uspelo',
      transcriptionFailed: 'Prepis glasu ni uspel',
      transcriptionUnavailable: 'Prepis glasu še ni na voljo.',
      tryRecordingAgain: 'Poskusite znova posneti.',
      unavailable: 'Glas ni na voljo'
    },
    native: {
      approvalTitle: 'Zahtevana je odobritev',
      approveAction: 'Odobri',
      rejectAction: 'Zavrni',
      inputTitle: 'Zahtevan je vnos',
      inputBody: 'OpenAmer čaka na vaš odgovor.',
      turnDoneTitle: 'OpenAmer je končal',
      turnDoneBody: 'Odgovor je pripravljen.',
      turnErrorTitle: 'Poteza ni uspela',
      backgroundDoneTitle: 'Ozadnja naloga je končana',
      backgroundFailedTitle: 'Ozadnja naloga ni uspela',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktivno programsko renderiranje — zaznan daljski zaslon (${reason}). Pospeševanje GPU je onemogočeno, da se prepreči utripanje.`
  },
  billingBlock: {
    titleOpenamer: 'Krediti OpenAmer so porabljeni',
    titleProvider: provider => `Krediti so porabljeni — ${provider}`,
    fallbackMessage: 'Na vašem računu ni več kreditov. Dodajte kredite za nadaljevanje.',
    openBilling: 'Odpri obračun',
    addCredits: 'Dodaj kredite',
    dismiss: 'Zapri'
  },
  titlebar: {
    hideSidebar: 'Skrij stransko vrstico',
    showSidebar: 'Prikaži stransko vrstico',
    search: 'Iskanje',
    searchTitle: 'Iskanje sej, pogledov in dejanj',
    swapSidebarSides: 'Zamenjaj stran stranske vrstice',
    swapSidebarSidesTitle: 'Zamenjaj strani med sejami in raziskovalcem datotek',
    hideRightSidebar: 'Skrij desno stransko vrstico',
    showRightSidebar: 'Prikaži desno stransko vrstico',
    muteHaptics: 'Utišaj haptiko',
    unmuteHaptics: 'Vklopi haptiko',
    openSettings: 'Odpri nastavitve',
    openStarmap: 'Odpri graf pomnilnika',
    openKeybinds: 'Tipkovne bližnjice',
    layoutEditor: 'Urejevalnik razporeditve',
    layoutEditorTitle: 'Urejevalnik razporeditve — Cmd/Ctrl+klik ponastavi razporeditev',
    minimize: 'Pomanjšaj',
    maximize: 'Povečaj',
    closeWindow: 'Zapri'
  },
  keybinds: {
    title: 'Klavjatuurne bližnjice',
    subtitle: open => `Kliknite bližnjico za ponovno dodelitev · ${open} ponovno odpre to ploščo.`,
    search: 'Išči bližnjice…',
    rebind: 'Ponovno dodeli',
    reset: 'Ponastavi na privzeto',
    resetAll: 'Ponastavi vse',
    pressKey: 'Pritisnite tipko…',
    set: 'nastavi',
    conflictWith: label => `Dodeljeno tudi tipki „${label}“`,
    categories: {
      composer: 'Sestavljalec',
      profiles: 'Profili',
      session: 'Seja',
      navigation: 'Navigacija',
      view: 'Pogled'
    },
    actions: {
      'keybinds.openPanel': 'Odpri klavjatuurne bližnjice',
      'nav.commandPalette': 'Odpri paleto ukazov',
      'nav.commandCenter': 'Odpri nadzorni center',
      'nav.settings': 'Odpri nastavitve',
      'nav.profiles': 'Odpri profile',
      'nav.skills': 'Odpri veščine',
      'nav.messaging': 'Odpri sporočila',
      'nav.artifacts': 'Odpri artefakte',
      'nav.cron': 'Odpri načrtovana opravila',
      'nav.agents': 'Odpri agente',
      'session.new': 'Nova seja',
      'session.newTab': 'Nov zavihek seje',
      'session.newWindow': 'Novo okno',
      'session.next': 'Naslednja seja',
      'session.prev': 'Prejšnja seja',
      'session.slot.1': 'Preklopi na nedavno sejo 1',
      'session.slot.2': 'Preklopi na nedavno sejo 2',
      'session.slot.3': 'Preklopi na nedavno sejo 3',
      'session.slot.4': 'Preklopi na nedavno sejo 4',
      'session.slot.5': 'Preklopi na nedavno sejo 5',
      'session.slot.6': 'Preklopi na nedavno sejo 6',
      'session.slot.7': 'Preklopi na nedavno sejo 7',
      'session.slot.8': 'Preklopi na nedavno sejo 8',
      'session.slot.9': 'Preklopi na nedavno sejo 9',
      'session.focusSearch': 'Iskanje sej',
      'session.togglePin': 'Pripni / odpni trenutno sejo',
      'workspace.newWorktree': 'Novo delovno drevo',
      'composer.focus': 'Fokus na vnosno polje',
      'composer.modelPicker': 'Odpri izbirnik modelov',
      'composer.voice': 'Začni / ustavi glasovni pogovor',
      'view.toggleSidebar': 'Preklopi stransko vrstico sej',
      'view.toggleRightSidebar': 'Preklopi brskalnik datotek',
      'view.toggleReview': 'Preklopi podokno za pregled',
      'view.showFiles': 'Prikaži brskalnik datotek',
      'view.showTerminal': 'Preklopi terminal',
      'view.newTerminal': 'Nov terminal',
      'view.nextTerminal': 'Naslednji terminal',
      'view.prevTerminal': 'Prejšnji terminal',
      'view.closeTerminal': 'Zapri terminal',
      'view.terminalSelection': 'Pošlji izbor iz terminala v sestavljalnik',
      'view.closeTab': 'Zapri zavihek',
      'view.reopenTab': 'Ponovno odpri zaprti zavihek',
      'view.flipPanes': 'Zamenjaj strani stranske vrstice',
      'appearance.toggleMode': 'Preklopi svetlo / temno',
      'profile.default': 'Preklopi na privzeti profil',
      'profile.switch.1': 'Preklopi na profil 1',
      'profile.switch.2': 'Preklopi na profil 2',
      'profile.switch.3': 'Preklopi na profil 3',
      'profile.switch.4': 'Preklopi na profil 4',
      'profile.switch.5': 'Preklopi na profil 5',
      'profile.switch.6': 'Preklopi na profil 6',
      'profile.switch.7': 'Preklopi na profil 7',
      'profile.switch.8': 'Preklopi na profil 8',
      'profile.switch.9': 'Preklopi na profil 9',
      'profile.switch.10': 'Preklopi na profil 10',
      'profile.switch.11': 'Preklopi na profil 11',
      'profile.switch.12': 'Preklopi na profil 12',
      'profile.switch.13': 'Preklopi na profil 13',
      'profile.switch.14': 'Preklopi na profil 14',
      'profile.switch.15': 'Preklopi na profil 15',
      'profile.switch.16': 'Preklopi na profil 16',
      'profile.switch.17': 'Preklopi na profil 17',
      'profile.switch.18': 'Preklopi na profil 18',
      'profile.next': 'Naslednji profil',
      'profile.prev': 'Prejšnji profil',
      'profile.toggleAll': 'Preklopi pogled vseh profilov',
      'profile.create': 'Ustvari profil',
      'composer.send': 'Pošlji sporočilo',
      'composer.newline': 'Vstavi novo vrstico',
      'composer.steer': 'Usmeri tekoči krog',
      'composer.queue': 'Dodaj sporočilo v čakalno vrsto',
      'composer.sendQueued': 'Pošlji naslednji čakajoči krog',
      'composer.mention': 'Navedi datoteke, mape, URL',
      'composer.slash': 'Paleta poševniških ukazov',
      'composer.help': 'Hitra pomoč',
      'composer.history': 'Preklapljaj pojavno okno / zgodovino',
      'composer.cancel': 'Zapri pojavno okno · prekliči izvajanje'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Izberite jezik vmesnika namizja.',
    saving: 'Shranjevanje jezika…',
    saveError: 'Posodobitev jezika ni uspela',
    switchTo: 'Spremeni jezik',
    searchPlaceholder: 'Iskanje jezikov…',
    noResults: 'Jezikov ni bilo mogoče najti'
  },
  settings: {
    closeSettings: 'Zapri nastavitve',
    exportConfig: 'Izvozi nastavitve',
    importConfig: 'Uvozi nastavitve',
    resetToDefaults: 'Ponastavi na privzeto',
    resetConfirm: 'Ponastaviti vse nastavitve na privzete vrednosti OpenAmer?',
    exportFailed: 'Izvoz ni uspel',
    resetFailed: 'Ponastavitev ni uspela',
    nav: {
      providers: 'Ponudniki',
      providerAccounts: 'Računi',
      providerApiKeys: 'Ključi API',
      providerCustomEndpoints: 'Krajišča po meri',
      gateway: 'Prehod',
      apiKeys: 'Orodja in ključi',
      keybinds: 'Tipkovne bližnjice',
      keysTools: 'Orodja',
      keysSettings: 'Nastavitve',
      mcp: 'MCP',
      archivedChats: 'Arhivirani pogovori',
      about: 'O programu',
      billing: 'Obračunavanje',
      notifications: 'Obvestila',
      plugins: 'Vtičniki',
      groups: {
        chat: 'Klepet in odgovori',
        connect: 'Dostop in ključi',
        behavior: 'Vedenje',
        surface: 'Vmesnik',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Prikaz',
        language: 'Jezik',
        pet: 'Spremljevalec',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Glavni model',
        fallback: 'Nadomestni modeli',
        auxiliary: 'Pomožni modeli',
        subagents: 'Podagenti',
        moa: 'Mešanica agentov'
      }
    },
    plugins: {
      title: 'Namizni vtičniki',
      blurb:
        'Razširitve UI, naložene v to aplikacijo — priložene gradnji ali dodane v mapo desktop-plugins (vključno s tistimi, ki jih zapiše OpenAmer). Onemogočanje vtičnik raztovori v živo, nastavitev pa preživi ponovne zagone.',
      count: n => `${n} nameščenih`,
      openFolder: 'Odpri mapo vtičnikov',
      rescan: 'Ponovno preglej',
      reveal: 'Pokaži v upravitelju datotek',
      enable: 'Omogoči',
      disable: 'Onemogoči',
      failed: 'spodletelo',
      empty: 'Nameščenih še ni namiznih vtičnikov.',
      kinds: {
        bundled: 'vključeno',
        disk: 'na disku',
        runtime: 'izvajalno okolje'
      },
      manage: 'Upravljanje vtičnikov agenta'
    },
    notifications: {
      title: 'Obvestila',
      intro:
        'Izvorna namizna obvestila, ločena od obvestil v aplikaciji. Ta so lokalna za napravo — vsak računalnik ohrani svoje nastavitve.',
      enableAll: 'Omogoči obvestila',
      enableAllDesc: 'Glavno stikalo. Izklopite ga, da utišate vsa spodnja obvestila.',
      focusedHint: 'Opozorila o dokončanju se sprožijo le, ko je OpenAmer v ozadju.',
      kinds: {
        approval: {
          label: 'Potrebna odobritev',
          description: 'Ukaz čaka, da ga odobrite ali zavrnete.'
        },
        input: {
          label: 'Potreben vnos',
          description: 'OpenAmer je postavil vprašanje ali potrebuje geslo ali skrivnost.'
        },
        turnDone: {
          label: 'Odgovor je pripravljen',
          description: 'Krog se je končal, medtem ko je bil OpenAmer v ozadju.'
        },
        turnError: {
          label: 'Krog ni uspel',
          description: 'Krog se je končal z napako.'
        },
        backgroundDone: {
          label: 'Opravilo v ozadju je končano',
          description: 'Ukaz v terminalu v ozadju je dokončan.'
        },
        credits: {
          label: 'Opozorila o kreditih',
          description: 'Dostop do kreditov je začasno ustavljen ali obnovljen.'
        }
      },
      test: 'Pošlji testno obvestilo',
      testTitle: 'OpenAmer',
      testBody: 'Obvestila delujejo.',
      testSent: 'Test poslan. Če se nič ne prikaže, preveri dovoljenja za obvestila v OS in osredotočenost/ne moti.',
      testUnsupported: 'Ta sistem ne podpira sistemskih obvestil.',
      completionSoundTitle: 'Zvok ob dokončanju',
      completionSoundDesc: 'Predvaja se, ko agent zaključi potezo. Izberi prednastavitev in jo tukaj predogledaj.',
      completionSoundPreview: 'Predogled'
    },
    sections: {
      model: 'Model',
      chat: 'Klepet',
      appearance: 'Videz',
      workspace: 'Delovni prostor',
      safety: 'Varnost',
      memory: 'Pomnilnik in kontekst',
      voice: 'Glas',
      advanced: 'Napredno'
    },
    searchPlaceholder: {
      about: 'O namizni aplikaciji OpenAmer',
      config: 'Iskanje nastavitev...',
      gateway: 'Povezava s prehodom...',
      keys: 'Iskanje ključev API...',
      mcp: 'Iskanje strežnikov MCP...',
      sessions: 'Iskanje arhiviranih sej...'
    },
    modeOptions: {
      light: {
        label: 'Svetlo',
        description: 'Svetle površine'
      },
      dark: {
        label: 'Temno',
        description: 'Delovni prostor z malo bleščanja'
      },
      system: {
        label: 'Sistem',
        description: 'Sledi videzu sistema'
      }
    },
    appearance: {
      title: 'Videz',
      intro:
        'To so nastavitve prikaza samo za namizje. Način nadzoruje svetlost; tema nadzoruje poudarjeno paleto in slog pogovora.',
      colorMode: 'Barvni način',
      colorModeDesc: 'Izberite fiksni način ali pustite OpenAmer, da sledi sistemskim nastavitvam.',
      toolViewTitle: 'Prikaz klicev orodij',
      toolViewDesc: 'Izdelek skriva surove podatke orodij; Tehnični prikazuje celoten vnos/izhod.',
      uiScaleTitle: 'Merilo vmesnika',
      uiScaleDesc: (percent: number) =>
        `Povečuje besedilo in kontrole v celotni aplikaciji. Deluje tudi Cmd/Ctrl s +, - in 0. Trenutno: ${percent} %.`,
      translucencyTitle: 'Prozornost okna',
      translucencyDesc: 'Vidite svoje namizje skozi celotno okno. Samo macOS in Windows.',
      backdropTitle: 'Ozadje pogovora',
      backdropDesc: 'Bleda slika kipa za pogovorom.',
      embedsTitle: 'Vgrajena vsebina',
      embedsDesc:
        'Bogati predogledi se nalagajo iz strani tretjih oseb (YouTube, X, …). „Vprašaj“ prikaže ograde, dokler vsakega ne dovolite; „Vedno“ jih nalaga samodejno; „Izklopljeno“ ohrani navadne povezave.',
      embedsAsk: 'Vprašaj',
      embedsAlways: 'Vedno',
      embedsOff: 'Izklopljeno',
      embedsReset: (count: number) => `Ponastavi ${count} dovoljeno ${count === 1 ? 'storitev' : 'storitve'}`,
      product: 'Izdelek',
      productDesc: 'Prijazna dejavnost orodij s kratkimi povzetki.',
      technical: 'Tehnično',
      technicalDesc: 'Vključuje surove argumente/rezultate in podrobnosti nizke ravni.',
      themeTitle: 'Tema',
      themeDesc: 'Samo namizne palete. Izbrani način se uporabi čez.',
      themeProfileNote: profile => `Shranjeno za profil ${profile} — vsak profil ohranja svojo temo.`,
      installTitle: 'Namesti iz VS Code',
      installDesc:
        'Prilepite ID razširitve iz Marketplace (npr. dracula-theme.theme-dracula), da njegovo barvno temo spremenite v namizno paleto.',
      installPlaceholder: 'založnik.razširitev',
      installButton: 'Namesti',
      installing: 'Nameščanje…',
      installError: 'Te teme ni bilo mogoče namestiti.',
      installed: name => `Nameščeno „${name}“.`,
      removeTheme: 'Odstrani temo',
      importedBadge: 'Uvoženo',
      pet: {
        title: 'Ljubljenček',
        intro:
          'Posvoji animirano maskoto petdex, ki lebdi nad aplikacijo in se odziva na dogajanje v OpenAmeru — teče med izvajanjem orodij, proslavlja ob uspehu in se drži kislo ob napakah.',
        restartHint:
          'Ljubljenčki potrebujejo hiter ponovni zagon — aplikacija se je zagnala, preden je bila dodana ta funkcija. Zapri in znova odpri OpenAmer, nato se vrni sem.',
        on: 'Vklopljeno',
        off: 'Izklopljeno',
        scaleTitle: 'Velikost',
        scaleDesc: 'Spremeni velikost lebdeče maskote. Takoj se uporabi povsod.',
        roamTitle: 'Potikanje',
        roamDesc: 'Naj se ljubljenček med mirovanjem sam sprehaja po oknu.',
        chooseTitle: 'Izberi ljubljenčka',
        chooseDesc: 'Ko ga izbereš, se namesti (če je treba) in postane aktiven.',
        searchPlaceholder: 'Iskanje ljubljenčkov…',
        unreachable: 'Galerije petdex ni bilo mogoče doseči. Preveri povezavo in znova odpri to stran.',
        noMatch: query => `Ni ljubljenčkov, ki bi ustrezali "${query}".`,
        installedTag: 'nameščen',
        generatedTag: 'Ustvarjeno',
        countCapped: (cap, total) => `Prikazanih ${cap} od ${total} — vnesi za zožitev.`,
        count: n => `${n} ljubimec${n === 1 ? 'ljubljenček' : 'ljubljenčki'}.`,
        uninstall: name => `Odstrani ${name}`,
        delete: name => `Izbriši ${name}`,
        deleteTitle: name => `Izbriši ${name}?`,
        deleteBody: 'To trajno izbriše ljubljenčka — znova ga ni mogoče namestiti.',
        deleteConfirm: 'Izbriši',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Preimenuj ljubljenčka',
        renamePlaceholder: 'Poimenuj ljubljenčka',
        renameSave: 'Shrani',
        exportPet: name => `Izvozi ${name}`,
        adoptFailed: slug => `Ni bilo mogoče posvojiti ${slug}`,
        uninstallFailed: slug => `Ni bilo mogoče odstraniti ${slug}`,
        renameFailed: slug => `Ni bilo mogoče preimenovati ${slug}`,
        exportFailed: slug => `Ni bilo mogoče izvoziti ${slug}`,
        noneAvailable: 'Trenutno ni ljubljenčkov za vklop.',
        turnOnFailed: 'Ljubljenčka ni bilo mogoče vklopiti.',
        turnOffFailed: 'Ljubljenčka ni bilo mogoče izklopiti.'
      },
      themeDescriptions: {
        cyberpunk: 'Neonsko zelena na črni — terminal matrica',
        ember: 'Topla karminska in bronasta — vzdušje kovačnice',
        midnight: 'Globoko modra-vijolična s hladnimi poudarki',
        mono: 'Čista sivina — minimalistično in osredotočeno',
        openamer: 'Stekleni nevtralni toni z modrimi poudarki OpenAmer',
        'openamer-2026': 'Nevtralne sive, skoraj črne akcije, pill urejevalnik — standard leta 2026',
        slate: 'Hladna slate modra — osredotočena razvijalska tema',
        'openamer-2027': 'Večplastno papirnato platno, obsidiansko temno, en moder signal — standard 2027'
      },
      themeSearchPlaceholder: 'Poiščite svoje teme ali trgovino VS Code Marketplace…',
      themeMarketplaceTag: 'Iz trgovine VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Namizje',
      version: value => `Različica ${value}`,
      versionUnavailable: 'Različica ni na voljo',
      updates: 'Posodobitve',
      checkNow: 'Preveri zdaj',
      checking: 'Preverjanje…',
      seeWhatsNew: 'Oglejte si novosti',
      updateNow: 'Posodobi zdaj',
      releaseNotes: 'Opombe ob izdaji',
      onLatest: 'Imate najnovejšo različico.',
      installing: 'Posodobitev se trenutno namešča.',
      cantUpdate: 'Ta zgradba se ne more sama posodobiti iz aplikacije.',
      cantReach: 'Nismo dosegli strežnika za posodobitve.',
      tapCheck: 'Tapnite „Preveri zdaj“ za iskanje posodobitev.',
      updateReady: count =>
        `Na voljo je nova posodobitev (${count} ${count === 1 ? 'sprememba' : 'spremembe'} vključena).`,
      lastChecked: age => `Zadnjič preverjeno ${age}`,
      justNowSuffix: ' · pravkar',
      automaticUpdates: 'Samodejne posodobitve',
      automaticUpdatesDesc: 'OpenAmer samodejno preverja posodobitve v ozadju in vas obvesti, ko je ena pripravljena.',
      branchCommit: (branch, commit) => `Veja ${branch} · Potrditev ${commit}`,
      never: 'nikoli',
      justNow: 'pravkar',
      minAgo: count => `pred ${count} min`,
      hoursAgo: count => `pred ${count} urami`,
      daysAgo: count => `pred ${count} dnevi`
    },
    config: {
      none: 'Brez',
      noneParen: '(brez)',
      builtinOnly: 'Samo vgrajeno',
      notSet: 'Ni nastavljeno',
      commaSeparated: 'vrednosti, ločene z vejico',
      loading: 'Nalaganje konfiguracije OpenAmer...',
      emptyTitle: 'Nič za nastaviti',
      emptyDesc: 'Ta razdelek nima prilagodljivih nastavitev.',
      failedLoad: 'Nalaganje nastavitev ni uspelo',
      autosaveFailed: 'Samodejno shranjevanje ni uspelo',
      imported: 'Konfiguracija uvožena',
      invalidJson: 'Neveljaven JSON konfiguracije',
      keepAwakeTitle: 'Ohrani računalnik buden',
      keepAwakeDesc:
        'Preprečite spanje tega računalnika, da se dolgi ali čeznočni postopki nadaljujejo. Zaslon se lahko še vedno zatenni.'
    },
    credentials: {
      pasteKey: 'Prilepi ključ',
      pasteLabelKey: label => `Prilepi ${label} ključ`,
      optional: 'Neobvezno',
      enterValueFirst: 'Najprej vnesite vrednost.',
      couldNotSave: 'Poverilnice ni bilo mogoče shraniti.',
      remove: 'Odstrani',
      getKey: 'Pridobi ključ',
      saving: 'Shranjevanje'
    },
    envActions: {
      actionsFor: label => `Dejanja za ${label}`,
      credentialActions: 'Dejanja s poverilnicami',
      manageInKeys: 'Upravljaj v API ključih',
      docs: 'Dokumentacija',
      hideValue: 'Skrij vrednost',
      revealValue: 'Prikaži vrednost',
      replace: 'Zamenjaj',
      set: 'Nastavi',
      clear: 'Počisti'
    },
    gateway: {
      loading: 'Nalaganje nastavitev prehoda...',
      unavailableTitle: 'Nastavitve prehoda niso na voljo',
      unavailableDesc: 'Namizni most IPC ne izpostavlja nastavitev prehoda.',
      title: 'Povezava prehoda',
      envOverride: 'preglasitev okolja',
      intro:
        'OpenAmer Desktop privzeto zažene svoj lokalni prehod. Uporabite oddaljeni prehod, ko želite, da ta aplikacija nadzoruje že delujoči OpenAmer backend na drugem računalniku ali za zaupanja vrednim posredniškim strežnikom. Spodaj izberite profil, da mu dodelite lastnega oddaljenega gostitelja.',
      appliesTo: 'Velja za',
      allProfiles: 'Vsi profili',
      defaultConnection: 'Privzeta povezava za vsak profil, ki nima lastne preglasitve.',
      profileConnection: profile =>
        `Povezava, ki se uporabi samo, ko je “${profile}” dejavni profil. Izberite Uporabi privzeti prehod, da odstranite njeno preglasitev.`,
      envOverrideTitle: 'To namizno sejo nadzorujejo okoljske spremenljivke.',
      envOverrideDesc:
        'Odstranite OPENAMER_DESKTOP_REMOTE_URL in OPENAMER_DESKTOP_REMOTE_TOKEN, da uporabite spodnjo shranjeno nastavitev.',
      modeTitle: 'Način povezave',
      localTitle: 'Lokalni prehod',
      localDesc: 'Zaženite zasebni OpenAmer backend na localhostu. To je privzeto in deluje brez povezave.',
      inheritTitle: 'Uporabi privzeti prehod',
      inheritDesc: 'Odstranite preglasitev tega profila in uporabite privzeto povezavo.',
      remoteTitle: 'Oddaljeni prehod',
      remoteDesc: 'Povežite to namizno lupino z oddaljenim OpenAmer backendom.',
      remoteAuthHint:
        'Gostovani prehodi uporabljajo OAuth ali uporabniško ime in geslo; samogostovani lahko uporabljajo žeton seje.',
      cloudTitle: 'OpenAmer Oblak',
      cloudDesc:
        'Prijavite se enkrat v OpenAmer Cloud in izberite med agenti v svojem računu — ni treba prilepiti URL-ja.',
      cloudSignInTitle: 'OpenAmer Oblak',
      cloudSignIn: 'Prijavite se v OpenAmer Cloud',
      cloudSignedIn: 'Prijavljeni ste v OpenAmer Cloud',
      cloudNeedsSignIn: 'Prijavite se v OpenAmer Cloud, da odkrijete agente na svojem računu.',
      cloudSignedInDesc: 'Prijavljeni ste. Izberite agenta spodaj; seja se samodejno osveži.',
      cloudAgentsTitle: 'Vaši agenti',
      cloudOrgPickerTitle: 'Izberite organizacijo',
      cloudOrgSelect: 'Izberi',
      cloudOrgChange: 'Zamenjaj organizacijo',
      cloudOrgRole: role => `Vloga: ${role}`,
      cloudLoadingAgents: 'Nalaganje vaših agentov…',
      cloudNoAgents: {
        before: 'Na tem računu ni bilo najdenih agentov. Ustvarite enega v ',
        linkText: 'Portal OpenAmer',
        after: ', nato osvežite.'
      },
      cloudRefresh: 'Osveži',
      cloudConnect: 'Poveži',
      cloudConnecting: 'Povezovanje…',
      cloudDiscoverFailed: 'Ni bilo mogoče naložiti vaših agentov v OpenAmer Cloud',
      cloudConnectFailed: 'Povezava s tem agentom ni uspela',
      cloudSignInFailed: 'Prijava v OpenAmer Cloud ni uspela',
      cloudSignedOutTitle: 'Odjavljeni iz OpenAmer Cloud',
      cloudSignedOutMessage: 'Počiščena seja OpenAmer Cloud.',
      cloudConnectedTitle: 'Povezano',
      cloudConnectedPill: 'Povezano',
      cloudConnectedTo: name => `Povezano z ${name}.`,
      cloudAgentProvisioning: 'Pripravljanje…',
      cloudStatusLabel: status => `Stanje: ${status}`,
      remoteUrlTitle: 'Oddaljeni URL',
      remoteUrlDesc: 'Osnovni URL za zaledje oddaljene nadzorne plošče. Podprte so predpone poti, na primer /openamer.',
      probing: 'Preverjanje načina overjanja tega prehodnika…',
      probeError:
        'Tega prehodnika še ni mogoče doseči. Preverite URL — način overjanja se bo prikazal, ko se bo odzval.',
      signedIn: 'Prijavljeni',
      signIn: 'Prijava',
      signOut: 'Odjava',
      signInWith: provider => `Prijava z ${provider}`,
      authTitle: 'Overjanje',
      authSignedInPassword:
        'Ta prehodnik uporablja uporabniško ime in geslo. Prijavljeni ste; seja se osveži samodejno.',
      authSignedInOauth: 'Ta prehodnik uporablja OAuth. Prijavljeni ste; seja se osveži samodejno.',
      authNeedsPassword:
        'Ta prehodnik uporablja uporabniško ime in geslo. Prijavite se, da overite to namizno aplikacijo.',
      authNeedsOauth: provider =>
        `Ta prehodnik uporablja OAuth. Prijavite se z ${provider}, da overite to namizno aplikacijo.`,
      tokenTitle: 'Žeton seje',
      tokenDesc:
        'Žeton seje nadzorne plošče za dostop do REST in WebSocket. Pustite prazno, da obdržite shranjeni žeton.',
      existingToken: value => `Obstoječi žeton ${value}`,
      savedToken: 'shranjeno',
      pasteSessionToken: 'Prilepi žeton seje',
      testRemote: 'Preizkusi oddaljeno povezavo',
      saveForRestart: 'Shrani za naslednji zagon',
      saveAndReconnect: 'Shrani in znova poveži',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Pokaži desktop.log v upravitelju datotek — koristno, ko se prehod ne zažene.',
      openLogs: 'Odpri dnevnike',
      incompleteTitle: 'Nastavitev oddaljenega prehoda ni popolna',
      incompleteSignIn: 'Vnesi oddaljeni URL in se prijavi, preden preklopiš na oddaljeno.',
      incompleteToken: 'Vnesi oddaljeni URL in žeton seje, preden preklopiš na oddaljeno.',
      incompleteSignInTest: 'Vnesi oddaljeni URL in se prijavi, preden preizkusiš.',
      incompleteTokenTest: 'Vnesi oddaljeni URL in žeton seje, preden preizkusiš.',
      enterUrlFirst: 'Najprej vnesi oddaljeni URL.',
      restartingTitle: 'Povezava s prehodom se znova vzpostavlja',
      savedTitle: 'Nastavitve prehoda shranjene',
      restartingMessage: 'OpenAmer Desktop se bo znova povezal s shranjenimi nastavitvami — lupina ostane odprta.',
      savedMessage: 'Shranjeno za naslednji ponovni zagon.',
      connectedTo: (baseUrl, version) => `Povezano z ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Oddaljeni prehod je dosegljiv',
      signedOutTitle: 'Odjava opravljena',
      signedOutMessage: 'Seja oddaljenega prehoda je počiščena.',
      failedLoad: 'Nastavitev prehoda ni bilo mogoče naložiti.',
      signInFailed: 'Prijava ni uspela.',
      signOutFailed: 'Odjava ni uspela',
      testFailed: 'Preizkus oddaljenega prehoda ni uspel',
      applyFailed: 'Nastavitev prehoda ni bilo mogoče uporabiti',
      saveFailed: 'Nastavitev prehoda ni bilo mogoče shraniti',
      sshTitle: 'Poveži se prek SSH',
      sshDesc:
        'OpenAmer se na oddaljenem gostitelju zažene prek SSH in tunelira v to aplikacijo — ničesar ni treba zagnati ali izpostaviti sami. Zahteva delujoč SSH dostop do gostitelja s ključem.',
      sshTrustHint: 'Prvi predstavljeni ključ gostitelja se zaupa in pripne; poznejše spremembe se zavrnejo.',
      sshHostTitle: 'Gostitelj',
      sshHostDesc: 'uporabnik@gostitelj ali alias gostitelja iz ~/.ssh/config.',
      sshHostPick: 'Izberite gostitelja…',
      sshHostPickTitle: 'Gostitelj',
      sshHostPickDesc: 'Alias gostitelja iz ~/.ssh/config ali Po meri za ročni vnos.',
      sshHostCustom: 'Po meri (ročni vnos)…',
      sshUserTitle: 'Uporabnik',
      sshUserDesc: 'Prazno = ~/.ssh/config ali vaš trenutni uporabnik.',
      sshUserPlaceholder: 'iz ~/.ssh/config',
      sshPortTitle: 'Vrata',
      sshPortDesc: 'Prazno = 22 ali vrata iz ~/.ssh/config.',
      sshKeyTitle: 'Datoteka identitete',
      sshKeyDesc: 'Pot do zasebnega ključa. Prazno = ssh-agent ali ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Pot do OpenAmer (neobvezno)',
      sshOpenAmerPathDesc: 'Polna pot do oddaljene binarne datoteke openamer. Prazno = samodejno zaznaj.',
      sshOpenAmerPathPlaceholder: 'Samodejno zaznaj',
      sshTestConnection: 'Testiraj SSH',
      sshConnect: 'Poveži',
      sshButtonsHint: 'Shranjevanje se uveljavi ob naslednjem zagonu. Poveži zdaj znova vzpostavi povezavo.',
      sshReachable: (host, platform) => `Dosegljivo: ${host} (${platform}) — OpenAmer najden`,
      sshIncompleteHost: 'Vnesite SSH gostitelja pred povezavo.',
      sshErrUnreachable: 'Gostitelja ni bilo mogoče doseči prek SSH. Preverite gostitelja, vrata in omrežje.',
      sshErrAuth:
        'Preverjanje pristnosti SSH ni uspelo. Naložite ključ v ssh-agent (ssh-add) ali nastavite IdentityFile v ~/.ssh/config — OpenAmer izvaja ssh neinteraktivno.',
      sshErrHostKey:
        'Ključ gostitelja se je SPREMENIL od zadnje povezave. Preverite, ali je to pričakovano, nato zaženite ssh-keygen -R <host> in se povežite znova.',
      sshErrNotInstalled:
        'OpenAmer ni nameščen na oddaljenem gostitelju. Namestite ga tam (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ali nastavite pot do OpenAmer.',
      sshErrPlatform:
        'Nepodprta oddaljena platforma. Način SSH v OpenAmer Desktop podpira oddaljene gostitelje Linux, macOS in Windows.',
      sshErrTimeout: 'Povezava SSH je potekla. Gostitelj morda ni dosegljiv ali spi.',
      sshErrUpdateRequired: 'Posodobite OpenAmer na oddaljenem gostitelju pred povezavo prek Desktop SSH.',
      sshErrUnknown: 'Povezava SSH ni uspela.'
    },
    keys: {
      loading: 'Nalaganje ključev API in poverilnic...',
      failedLoad: 'Nalaganje ključev API ni uspelo',
      empty: 'V tej kategoriji še ni ničesar nastavljenega.'
    },
    mcp: {
      loading: 'Nalaganje strežnikov MCP...',
      failedLoad: 'Nalaganje konfiguracije MCP ni uspelo',
      nameRequiredTitle: 'Ime je obvezno',
      nameRequiredMessage: 'Temu strežniku MCP dodelite konfiguracijski ključ.',
      objectRequired: 'Konfiguracija strežnika mora biti objekt JSON',
      invalidJson: 'Neveljaven JSON MCP',
      saveFailed: 'Shranjevanje ni uspelo',
      removeFailed: 'Odstranjevanje ni uspelo',
      gatewayUnavailableTitle: 'Prehod ni na voljo',
      gatewayUnavailableMessage: 'Ponovno povežite prehod, preden znova naložite MCP.',
      reloadedTitle: 'Orodja MCP so znova naložena',
      reloadedMessage: 'Nove sheme orodij veljajo za nove izmenjave.',
      reloadFailed: 'Ponovno nalaganje MCP ni uspelo',
      savedTitle: 'Strežnik MCP je shranjen',
      savedMessage: name => `${name} velja po ponovnem nalaganju MCP.`,
      newServer: 'Nov strežnik',
      reload: 'Znova naloži MCP',
      reloading: 'Ponovno nalaganje ...',
      emptyTitle: 'Ni strežnikov MCP',
      emptyDesc: 'Dodajte strežnik stdio ali HTTP za izpostavljanje orodij MCP.',
      disabled: 'onemogočeno',
      editServer: 'Uredi strežnik',
      name: 'Ime',
      serverJson: 'JSON strežnika',
      remove: 'Odstrani',
      saveServer: 'Shrani strežnik',
      test: 'Preizkusi povezavo',
      testing: 'Preizkušanje ...',
      testOk: count => `Povezano — ${count} ${count === 1 ? 'orodje' : 'orodja'} na voljo`,
      testFailed: 'Povezava ni uspela',
      enableServer: name => `Omogoči ${name}`,
      disableServer: name => `Onemogoči ${name}`,
      serverEnabled: name => `${name} omogočen — velja za nove seje.`,
      serverDisabled: name => `${name} onemogočen — velja za nove seje.`,
      toggleFailed: name => `Preklop ${name} ni uspel`,
      tabServers: 'Strežniki',
      tabCatalog: 'Katalog',
      catalogLoading: 'Nalaganje kataloga MCP ...',
      catalogLoadFailed: 'Kataloga MCP ni bilo mogoče naložiti',
      catalogEmpty: 'Ni razpoložljivih vnosov kataloga.',
      catalogInstalled: 'Nameščen',
      catalogEnabled: 'Omogočen',
      catalogNeedsInstall: 'Potrebna gradnja',
      catalogInstall: 'Namesti',
      catalogInstalling: 'Nameščanje ...',
      catalogInstallStarted: name => `Nameščanje ${name}... bo po končanju veljalo za nove seje.`,
      catalogInstallFailed: name => `Namestitev ${name} ni uspela`,
      catalogEnvPrompt: name => `${name} zahteva poverilnice`,
      catalogEnvRequired: 'Pred namestitvijo izpolnite zahtevane vrednosti.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogočen`,
      statusConnecting: 'Povezovanje …',
      statusNeedsAuth: 'Potrebna overitev',
      statusError: 'Napaka',
      statusOff: 'Izklopljeno',
      allServers: 'Vsi strežniki',
      authenticatedTitle: 'Overjeno',
      authenticatedMessage: (server, count) => `${server}: ${count} orodij`,
      waitingForBrowser: 'Čakanje na brskalnik …',
      authenticate: 'Overi',
      unsavedConnect: 'Neshranjeno — za povezavo shranite mcp.json.',
      enableTool: tool => `Omogoči ${tool}`,
      disableTool: tool => `Onemogoči ${tool}`,
      noOutput: 'Še ni izhoda.'
    },
    model: {
      loading: 'Nalaganje konfiguracije modela ...',
      appliesDesc:
        'Velja za nove seje. Za takojšnjo zamenavo modela v aktivnem klepetu uporabite izbirnik modela v vnosnem polju.',
      provider: 'Ponudnik',
      model: 'Model',
      applying: 'Uporabljanje ...',
      defaultsLabel: 'Privzeto',
      reasoning: 'Razmišljanje',
      reasoningOff: 'Izklopljeno',
      defaultsFailed: 'Privzetih nastavitev modela ni bilo mogoče shraniti',
      auxiliaryTitle: 'Pomožni modeli',
      resetAllToMain: 'Ponastavi vse na glavni',
      auxiliaryDesc: 'Pomožne naloge privzeto tečejo na glavnem modelu. Za preglasitev dodelite nalogi namenski model.',
      setToMain: 'Nastavi na glavni',
      change: 'Spremeni',
      autoUseMain: 'samodejno · uporabi glavni model',
      providerDefault: '(privzeto pri ponudniku)',
      fallbackAdd: 'Dodaj nadomestni',
      fallbackEmpty: 'Ni nadomestnih modelov — uporabi se privzeti model, razen če odpove.',
      notInCatalog: 'ni na seznamu modelov tega ponudnika — klici se lahko preusmerijo na rezervni model.',
      tasks: {
        vision: {
          label: 'Vid',
          hint: 'Analiza slik'
        },
        web_extract: {
          label: 'Izvleček spleta',
          hint: 'Povzemanje strani'
        },
        compression: {
          label: 'Stiskanje',
          hint: 'Stiskanje konteksta'
        },
        skills_hub: {
          label: 'Središče veščin',
          hint: 'Iskanje veščin'
        },
        approval: {
          label: 'Odobritev',
          hint: 'Pametno samodejno odobravanje'
        },
        mcp: {
          label: 'MCP',
          hint: 'Usmerjanje orodij MCP'
        },
        title_generation: {
          label: 'Generiranje naslovov',
          hint: 'Naslovi sej'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pregled uporabe veščin'
        }
      },
      moaDesc:
        'Konfigurirajte imenovane prednastavitve, ki se prikažejo kot modeli pod ponudnikom Mixture of Agents. Agregator je dejavni model – izvaja vsak korak zanke orodij, večina stroška izvajanja pa se zaračuna njegovemu ponudniku.',
      staleAux: (count, names, provider) =>
        `${count} pomožna naloga${count === 1 ? '' : 's'} (${names}) se še vedno izvaja na ${provider}, ne na vašem glavnem modelu.`,
      otherProviders: 'drugi ponudniki',
      setDefault: 'Nastavi kot privzeto',
      addPreset: 'Dodaj prednastavitev',
      addReference: 'Dodaj referenčni model',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Poveži račun',
      haveApiKey: 'Imate raje API-ključ?',
      intro:
        'Prijavite se z naročnino — API-ključa ni treba kopirati. OpenAmer za vas izvede prijavo v brskalniku kar tukaj v aplikaciji.',
      connected: 'Povezano',
      collapse: 'Strni',
      connectAnother: 'Poveži drugega ponudnika',
      otherProviders: 'Drugi ponudniki',
      disconnect: 'Prekini povezavo',
      disconnectInTerminal: 'Prekini povezavo (zažene ukaz za odstranitev v terminalu)',
      removeConfirm: provider => `Odstranim ${provider}?`,
      removeExternalGeneric: provider => `${provider} se upravlja prek lastnega CLI — odstranite ga tam.`,
      removeKeyManaged: provider => `${provider} se konfigurira z API-ključem. Odstranite ga med API-ključi.`,
      removeTerminalConfirm: (provider, command) =>
        `Prekiniti povezavo z ${provider}? S tem zaženete "${command}" v terminalu, da počistite poverilnico.`,
      removeTerminalRunning: provider => `Prekinitev povezave z ${provider} se izvaja v terminalu …`,
      removedTitle: 'Račun odstranjen',
      removedMessage: provider => `${provider} je bil odstranjen.`,
      failedRemove: provider => `${provider} ni bilo mogoče odstraniti`,
      noProviderKeys: 'Na voljo ni API ključev ponudnikov.',
      searchKeys: 'Iskanje ponudnikov…',
      noKeysMatch: 'Noben ponudnik ne ustreza iskanju.',
      localEndpoint: {
        title: 'Lokalna / končna točka po meri',
        description:
          'Usmerite OpenAmer na katero koli končno točko, združljivo z OpenAI (Zyphra, vLLM, llama.cpp, Ollama itd.).'
      },
      loading: 'Nalaganje ponudnikov...'
    },
    sessions: {
      loading: 'Nalaganje arhiviranih sej…',
      archivedTitle: 'Arhivirane seje',
      archivedIntro:
        'Arhivirani klepeti so skriti v stranski vrstici, vendar ohranijo vsa sporočila. S Ctrl/⌘ kliknite klepet v stranski vrstici, da ga arhivirate.',
      emptyArchivedTitle: 'Ni arhiviranih',
      emptyArchivedDesc: 'Arhivirajte klepet, da ga skrijete tukaj.',
      unarchive: 'Odzarhiviraj',
      deletePermanently: 'Trajno izbriši',
      messages: count => `${count} ${count === 1 ? 'sporočilo' : 'sporočila'}`,
      restored: 'Obnovljeno',
      deleteConfirm: title => `Trajno izbrisati »${title}«? Tega ni mogoče razveljaviti.`,
      autoArchiveTitle: 'Samodejno arhiviraj zastarele klepete',
      autoArchiveDesc:
        'Samodejno arhiviraj klepete, ki jih dlje časa niste uporabljali. Pripeti klepeti se nikoli ne arhivirajo in nič ni izbrisano — arhivirani klepeti se preprosto premaknejo sem.',
      autoArchiveDaysLabel: 'Arhiviraj po',
      autoArchiveDaysUnit: 'dneh neaktivnosti',
      autoArchiveFailed: 'Samodejnega arhiviranja ni bilo mogoče posodobiti',
      defaultDirTitle: 'Privzeta mapa projekta',
      defaultDirDesc:
        'Nove seje se začnejo v tej mapi, razen če izberete drugo. Če pustite nenastavljeno, se uporabi vaša domača mapa.',
      defaultDirUpdated:
        'Privzeta mapa projekta je posodobljena — začnite nov klepet (Ctrl/⌘+N), da bo sprememba začela veljati',
      defaultsTo: label => `Privzeto je ${label}.`,
      change: 'Spremeni',
      choose: 'Izberi',
      clear: 'Počisti',
      notSet: 'Ni nastavljeno',
      failedLoad: 'Arhiviranih sej ni bilo mogoče naložiti',
      unarchiveFailed: 'Odzarhiviranje ni uspelo',
      deleteFailed: 'Brisanje ni uspelo',
      updateDirFailed: 'Privzete mape ni mogoče posodobiti',
      clearDirFailed: 'Privzete mape ni mogoče počistiti'
    },
    toolsets: {
      loadingConfig: 'Nalaganje konfiguracije',
      savedTitle: 'Poverilnica shranjena',
      savedMessage: key => `${key} posodobljeno.`,
      removedTitle: 'Poverilnica odstranjena',
      removedMessage: key => `${key} odstranjeno.`,
      failedSave: key => `Shranjevanje ${key} ni uspelo`,
      failedRemove: key => `Odstranjevanje ${key} ni uspelo`,
      failedReveal: key => `Razkritje ${key} ni uspelo`,
      removeConfirm: key => `Odstraniti ${key} iz .env?`,
      set: 'Nastavljeno',
      notSet: 'Ni nastavljeno',
      selectedTitle: 'Ponudnik izbran',
      selectedMessage: provider => `${provider} je zdaj aktiven.`,
      failedSelect: provider => `Izbiranje ${provider} ni uspelo`,
      failedLoad: 'Nalaganje konfiguracije orodja ni uspelo',
      noProviderOptions:
        'Ta nabor orodij nima možnosti ponudnikov — omogočite ga in deloval bo z vašo trenutno nastavitvijo.',
      noProviders: 'Za ta nabor orodij trenutno ni na voljo nobenih ponudnikov.',
      ready: 'Pripravljeno',
      needsSignIn: 'Potrebna prijava',
      needsSetup: 'Potrebna nastavitev',
      openamerIncluded: 'Vključeno v naročnino OpenAmer – prijavite se v OpenAmer Portal, da aktivirate.',
      openamerAuthNeededTitle: 'Prijavite se v OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} je shranjeno, vendar se ne bo aktiviralo, dokler se ne prijavite v OpenAmer Portal.`,
      openamerAuthSignIn: 'Prijavite se',
      openamerAuthDoneTitle: 'OpenAmer Portal je povezan',
      openamerAuthDoneMessage: 'Zaledja vaše naročnine so zdaj aktivna.',
      openamerAuthFailed: 'Prijava v OpenAmer Portal ni bila dokončana',
      noApiKeyRequired: 'API ključ ni potreben.',
      postSetupHint: step =>
        `To zaledje potrebuje enkratno namestitev (${step}). Izvaja se na tem računalniku – lahko traja nekaj minut.`,
      postSetupInstalledHint: 'Nameščeno. Znova zaženite nastavitev le, če je kaj narobe.',
      postSetupRun: 'Zaženi nastavitev',
      postSetupRerun: 'Znova zaženi nastavitev',
      postSetupInstalled: 'Nameščeno',
      postSetupRunning: 'Nameščanje…',
      postSetupStarting: 'Zaganjanje…',
      postSetupCompleteTitle: 'Nastavitev končana',
      postSetupCompleteMessage: step => `${step} je nameščeno.`,
      postSetupErrorTitle: 'Namestitev končana z napakami',
      postSetupErrorMessage: step => `Preverite dnevnik ${step}.`,
      postSetupFailed: step => `Nastavitve ${step} ni bilo mogoče zagnati`,
      webSearchActive: backend => `Iskanje: ${backend}`,
      webExtractActive: backend => `Izvlečenje: ${backend}`,
      webCapabilityUnset: 'ni nastavljeno',
      webUseForSearch: 'Uporabi za iskanje',
      webUseForExtract: 'Uporabi za izvlečenje',
      webUsedForSearch: 'Zaledje za iskanje',
      webUsedForExtract: 'Zaledje za izvlečenje',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} zdaj podpira spletno ${capability}.`,
      failedSelectCapability: provider => `Nastavitev ${provider} ni uspela`,
      loadingModels: 'Nalaganje kataloga modelov...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeli'}`,
      modelInUse: 'V uporabi',
      modelDefault: 'privzeto',
      modelInactiveHint: 'Najprej izberite to zaledje, da spremenite njegov model.',
      modelSelectedTitle: 'Model izbran',
      modelSelectedMessage: model => `${model} velja za nove seje.`,
      failedSelectModel: model => `Izbira ${model} ni uspela`,
      terminalBackend: {
        sectionTitle: 'Zaledje za izvajanje',
        loading: 'Preverjanje izvajalnih zaledij…',
        failedLoad: 'Terminalnih zaledij ni bilo mogoče naložiti',
        ready: 'Pripravljeno',
        needsSetup: 'Potrebna nastavitev',
        unavailable: 'Ni na voljo',
        inUse: 'V uporabi',
        selectedTitle: 'Zaledje izbrano',
        selectedMessage: backend => `Terminalski ukazi se zdaj izvajajo prek ${backend}. Velja za nove seje.`,
        failedSelect: backend => `Izbira ${backend} ni uspela`,
        needsSetupHint: 'To zaledje lahko izberete zdaj — ukazi ne bodo delovali, dokler nastavitev ni dokončana.'
      }
    },
    customEndpoints: {
      title: 'Končne točke po meri',
      delete: 'Izbriši končno točko',
      emptyTitle: 'Ni končnih točk po meri',
      emptyDesc: 'Spodaj dodaj končno točko, združljivo z OpenAI.',
      providerId: 'ID ponudnika',
      endpointUrl: 'URL končne točke',
      defaultModel: 'Privzeti model',
      apiKey: 'API ključ',
      useForNewChats: 'Uporabi za nove klepete',
      discover: 'Odkrij modele',
      newEndpoint: 'Nova končna točka'
    },
    computerUse: {
      checking: 'Preverjanje stanja uporabe računalnika…',
      installHint: 'Namestite zaledni program cua-driver spodaj za upravljanje tega računalnika.',
      screenRecording: 'Snemanje zaslona',
      driverHealth: 'Stanje gonilnika',
      ready: 'Uporaba računalnika je pripravljena. Prosite agenta, naj zajame aplikacijo in klika po njej.'
    },
    uninstall: {
      dangerZone: 'Nevarno območje',
      confirm: 'Potrdi odstranitev',
      action: 'Odstrani OpenAmer',
      guiTitle: 'Odstrani samo GUI za klepet',
      guiDesc: 'Odstranite to namizno aplikacijo. Agent OpenAmer, vaša konfiguracija in klepeti ostanejo.',
      guiConsequence: 'namizni GUI za klepet (ta aplikacija in njeni podatki)',
      liteTitle: 'Odstrani GUI + agenta, obdrži moje podatke',
      liteDesc:
        'Odstranite aplikacijo in agenta OpenAmer, vendar obdržite konfiguracijo, klepete in skrivnosti za prihodnjo ponovno namestitev.',
      liteConsequence: 'GUI za klepet in agent OpenAmer (konfiguracija, klepeti in skrivnosti se ohranijo)',
      fullTitle: 'Odstrani vse',
      fullDesc:
        'Odstranite aplikacijo, agenta in vse uporabniške podatke – konfiguracijo, klepete, načrtovana opravila, skrivnosti, dnevnike.',
      fullConsequence: 'VSE – GUI za klepet, agent OpenAmer in vsa vaša konfiguracija, klepeti, skrivnosti in dnevniki'
    },
    billingUi: {
      threshold: 'Prag',
      thresholdAria: 'Prag samodejnega ponovnega polnjenja',
      reloadTo: 'Ponovno naloži na',
      reloadToAria: 'Znesek za samodejno ponovno polnjenje',
      turnOffQuestion: 'Izklopiti samodejno polnjenje?',
      turnOff: 'Izklopi',
      disable: 'Onemogoči',
      openVerification: 'Odpri stran za preverjanje',
      dismiss: 'Opusti',
      waiting: 'Čakanje na povezavo za preverjanje…',
      verifyToContinue: 'Preveri za nadaljevanje',
      openPortal: 'Odpri portal',
      currentPlan: 'Trenutni paket',
      scheduled: 'Načrtovano',
      downgrade: 'Znižaj paket',
      backToBilling: 'Nazaj na obračun',
      plans: 'Paketi',
      noPlans: 'Trenutno ni na voljo paketov za zamenjavo.',
      tryAgain: 'Poskusi znova'
    },
    memoryProvider: {
      loadFailed: error => `Nalaganje nastavitev ponudnika pomnilnika ni uspelo: ${error}`,
      retry: 'Poskusi znova',
      loading: 'Nalaganje nastavitev ponudnika pomnilnika…',
      settingsTitle: label => `Nastavitve ${label}`,
      pillSet: label => `${label} nastavljeno`,
      pillUnset: label => `${label} ni nastavljeno`,
      fullConfig: 'Celotna konfiguracija…'
    }
  },
  skills: {
    tabSkills: 'Veščine',
    tabToolsets: 'Orodja',
    tabMcp: 'MCP',
    tabHub: 'Prebrskaj središče',
    all: 'Vse',
    searchSkills: 'Iskanje veščin...',
    searchToolsets: 'Iskanje orodij...',
    refresh: 'Osveži veščine',
    refreshing: 'Osveževanje veščin',
    loading: 'Nalaganje zmožnosti...',
    noSkillsTitle: 'Ni najdenih veščin',
    noSkillsDesc: 'Poskusite širše iskanje ali drugo kategorijo.',
    noToolsetsTitle: 'Ni najdenih naborov orodij',
    noToolsetsDesc: 'Poskusite širšo iskalno poizvedbo.',
    noDescription: 'Ni opisa.',
    configured: 'Konfigurirano',
    needsKeys: 'Potrebuje ključe',
    visionModelHint:
      'Vid uporablja vašo konfiguracijo pomožnega modela — model, ki podpira slike, se izbere tam, ne tukaj ločeno za vsakega ponudnika.',
    visionModelLink: 'Izberite model za vid v Nastavitvah → Modeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} omogočenih zbiralnikov`,
    configureToolset: label => `Konfiguriraj ${label}`,
    toggleToolset: label => `Preklopi zbiralnik ${label}`,
    skillsLoadFailed: 'Veščine niso nalagane',
    toolsetsRefreshFailed: 'Osvežitev zbiralnikov ni uspela',
    skillEnabled: 'Veščina omogočena',
    skillDisabled: 'Veščina onemogočena',
    toolsetEnabled: 'Zbiralnik omogočen',
    toolsetDisabled: 'Zbiralnik onemogočen',
    appliesToNewSessions: name => `${name} velja za nova seznanja.`,
    failedToUpdate: name => `Posodobitev ${name} ni uspela`,
    sortMostUsed: 'Najbolj uporabljeno',
    sortAlpha: 'A–Ž',
    sortMostUsedDesc: '↓ Najbolj uporabljeno',
    sortLeastUsedAsc: '↑ Najmanj uporabljeno',
    enableAll: 'Omogoči vse',
    disableAll: 'Onemogoči vse',
    disableUnused: 'Onemogoči neuporabljene',
    bulkUpdated: count => `Posodobljeno ${count} ${count === 1 ? 'postavka' : 'postavke'} za nove seje.`,
    bulkNoChange: 'Ni sprememb.',
    usageCount: count => `uporabljeno ${count}×`,
    provenance: {
      agent: 'Naučeno',
      bundled: 'Vgrajeno',
      hub: 'Središče'
    },
    emptyNoneFound: noun => `${noun} ni najdeno`,
    emptyNothingMatches: query => `Nič se ne ujema z “${query}”.`,
    emptyNoneAvailable: noun => `Ni še na voljo ${noun}.`,
    changesApplyNewSessions: 'Spremembe veljajo za nove seje.',
    skillUpdated: 'Veščina posodobljena',
    edit: 'Uredi',
    archive: 'Arhiviraj',
    skillArchivedTitle: 'Veščina arhivirana',
    skillArchivedMessage: 'Obnovljivo prek openamer curator restore.',
    hub: {
      searchPlaceholder: 'Preišči zvezdišče veščin',
      search: 'Išči',
      searching: 'Iskanje...',
      connectingHubs: 'Povezovanje z zvezdišči veščin...',
      connectedHubs: 'Povezana zvezdišča:',
      featured: 'Izpostavljene veščine',
      landingHint:
        'Preišči zvezdišče in brskaj po veščinah, ki jih je mogoče namestiti, iz uradnega indeksa, GitHuba in skupnostnih virov.',
      noResults: 'V zvezdišču ni ustreznih veščin.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultati'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Čas je potekel: ${sources}`,
      installed: 'Nameščeno',
      install: 'Namesti',
      installing: 'Nameščanje...',
      uninstall: 'Odznameši',
      uninstalling: 'Odznameščanje...',
      updateAll: 'Posodobi nameščene',
      updating: 'Posodabljanje...',
      preview: 'Predogled',
      scan: 'Skeniraj',
      scanning: 'Skeniranje...',
      close: 'Zapri',
      files: 'Datoteke',
      noReadme: 'Ta veščina nima predogleda SKILL.md.',
      trust: {
        builtin: 'vgrajeno',
        trusted: 'zaupanja vredno',
        community: 'skupnost'
      },
      verdictSafe: 'Varno',
      verdictCaution: 'Previdno',
      verdictDangerous: 'Nevarno',
      policyAllow: 'Namestitev dovoljena',
      policyAsk: 'Preglej pred namestitvijo',
      policyBlock: 'Namestitev blokirana s pravilnikom',
      findings: count => `${count} ${count === 1 ? 'ugotovitev' : 'ugotovitve'}`,
      noFindings: 'Ni varnostnih ugotovitev.',
      installStarted: name => `Nameščanje ${name}...`,
      uninstallStarted: name => `Odstranjevanje ${name}...`,
      updateStarted: 'Posodabljanje nameščenih veščin...',
      actionFailed: 'Dejanje veščine ni uspelo',
      actionLog: 'Dnevnik dejanj',
      loadFailed: 'Središče veščin se ni naložilo',
      previewFailed: 'Predogled veščine ni uspel',
      scanFailed: 'Varnostno skeniranje ni uspelo',
      searchFailed: 'Iskanje v vozlišču ni uspelo'
    },
    tabPlugins: 'Vtičniki',
    searchPlugins: 'Išči vtičnike...',
    pluginsCount: n => `${n} vtičnikov`,
    pluginsEmptyTitle: 'Ni najdenih vtičnikov',
    pluginsEmptyDesc:
      'Namestite enega iz Git repozitorija zgoraj — vtičniki agenta ostanejo neaktivni, dokler niso omogočeni.',
    pluginsNoMatch: 'Ni vtičnika, ki bi ustrezal tej iskanju',
    pluginsLoadFailed: 'Ni bilo mogoče naložiti vtičnikov',
    pluginsInstall: 'Namesti',
    pluginsInstallOk: name => `Plugin "${name}" je nameščen`,
    pluginsInstallFailed: 'Namestitev ni uspela',
    pluginsInstallPlaceholder: 'lastnik/repo ali https://github.com/lastnik/repo',
    pluginsRescan: 'Ponovno preišči',
    pluginsRescanFailed: 'Ponovno preiskovanje ni uspelo',
    pluginsStatusDisabled: 'onemogočeno',
    pluginsStatusEnabled: 'omogočeno',
    pluginsSearchFailed: 'Iskanje na GitHubu ni uspelo',
    pluginsDiscoverAction: query => `Išči na GitHubu po "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorijev z oznako openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Na GitHubu ni ničesar za "${query}" — iskanje najde le repozitorije z oznako openamer-plugin, neavtorizirano iskanje na GitHubu pa je omejeno. Namesto tega namestite natančen lastnik/repo zgoraj.`,
    pluginsStatusInactive: 'neaktivno',
    pluginsToggleFailed: 'Ni bilo mogoče spremeniti stanja vtičnika'
  },
  starmap: {
    title: 'Graf spomina',
    subtitle: (nodes, clusters) => `${nodes} veščin v ${clusters} kategorijah`,
    close: 'Zapri graf spomina',
    refresh: 'Osveži',
    memory: 'Spomin',
    filterAll: 'Vse',
    filterUsed: 'Uporabljeno',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Grafa spomina ni mogoče naložiti',
    loading: 'Nalaganje…',
    emptyTitle: 'Ni še nič naučenega',
    emptyDesc: 'Ko OpenAmer ustvarja veščine in spomine za vaše delo, se prikažejo tukaj.',
    share: 'Deli zemljevid',
    shareHint:
      'Kopirajte kodo za deljenje tega zemljevida ali jo prilepite za nalaganje. Vključuje samo postavitev, ne pa vašega spomina ali besedila veščin.',
    shareTitle: 'Uvozi / izvozi zemljevid',
    sharePlaceholder: 'Prilepite kodo zemljevida…',
    copy: 'Kopiraj kodo zemljevida',
    copied: 'Kopirano!',
    importMap: 'Uvozi zemljevid',
    importBtn: 'Naloži',
    importEmpty: 'Prilepi kodo zemljevida za nalaganje.',
    importSuccess: nodes => `Naložena je bila karta z ${nodes} ${nodes === 1 ? 'vozlišče' : 'vozlišča'}.`,
    importedBadge: 'uvožen zemljevid',
    resetToMine: 'Nazaj na moj zemljevid'
  },
  agents: {
    close: 'Zapri agente',
    title: 'Drevo podagentov',
    subtitle: 'Dejavnost podagentov v živo za trenutni krog.',
    emptyTitle: 'Ni aktivnih podagentov',
    emptyDesc: 'Ko krog delegira delo, podrejeni agenti tukaj prikazujejo napredek v živo.',
    running: 'Teče',
    failed: 'Neuspešno',
    done: 'Končano',
    streaming: 'Pretakanje',
    files: 'Datoteke',
    moreFiles: count => `+${count} datotek`,
    delegation: index => `Delegiranje ${index}`,
    workers: count => `${count} delavcev`,
    workersActive: count => `${count} aktivnih`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agenti'}`,
    activeCount: count => `${count} aktivnih`,
    failedCount: count => `${count} neuspešnih`,
    toolsCount: count => `${count} orodij`,
    filesCount: count => `${count} datotek`,
    updatedAgo: age => `posodobljeno ${age}`,
    ageNow: 'zdaj',
    ageSeconds: seconds => `pred ${seconds} s`,
    ageMinutes: minutes => `pred ${minutes} min`,
    ageHours: hours => `pred ${hours} h`,
    ageDays: days => `pred ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} žetonov`
  },
  commandCenter: {
    close: 'Zapri ukazno središče',
    paletteTitle: 'Ukazna paleta',
    back: 'Nazaj',
    searchPlaceholder: 'Iskanje sej, pogledov in dejanj',
    goTo: 'Pojdi na',
    goToSession: 'Pojdi na sejo',
    branches: 'Veje',
    commands: 'Ukazi',
    startInBranch: branch => `Nov pogovor v ${branch}`,
    commandCenter: 'Ukazno središče',
    appearance: 'Videz',
    settings: 'Nastavitve',
    changeTheme: 'Spremeni temo',
    changeColorMode: 'Spremeni barvni način…',
    pets: {
      title: 'Ljubljenčki',
      placeholder: 'Išči ljubljenčke…',
      loading: 'Nalaganje galerije petdex…',
      error: 'Galerije petdex ni bilo mogoče doseči.',
      staleBackend: 'Znova zaženite OpenAmer za uporabo ljubljenčkov — zaledni sistem je starejši od te funkcije.',
      empty: 'Ni najdenih ljubljenčkov.',
      turnOff: 'Izklopi',
      turnOn: 'Vklopi',
      installed: 'Nameščeno',
      generatedTag: 'Ustvarjeno',
      adoptFailed: 'Tega ljubljenčka ni bilo mogoče posvojiti.',
      toggleFailed: 'Ljubljenčka ni bilo mogoče preklopiti.',
      noneAvailable: 'Ni razpoložljivih ljubljenčkov — spodaj izberite enega za namestitev.'
    },
    generatePet: {
      title: 'Ustvari ljubljenčka',
      placeholder: 'Opiši ljubljenčka za ustvarjanje…',
      promptHint: 'Vnesi opis in pritisni Enter za osnutek štirih videzov.',
      readyHint: 'Pritisni Enter za osnutek štirih videzov iz opisa.',
      generate: 'Ustvari',
      generating: 'Ustvarjanje…',
      retry: 'Poskusi znova',
      hatch: 'Izvali',
      spawning: 'Nastaja…',
      hatching: 'Izvaljevanje tvojega ljubljenčka…',
      hatchingSub: 'Oživljanje…',
      hatched: 'Izvalil se je!',
      hatchRow: (_state, done, total) => `Skiciram sličico ${done} od ${total}…`,
      hatchComposing: 'Sestavljanje…',
      hatchSaving: 'Skoraj končano…',
      namePlaceholder: 'Poimenuj ljubljenčka',
      staleBackend: 'Posodobi OpenAmer za ustvarjanje ljubljenčkov.',
      backgroundHint: 'To lahko zapreš — OpenAmer te bo obvestil, ko bo končano.',
      slowProviderHint: 'To lahko traja nekaj minut',
      remix: 'Predelaj',
      remixConfirmTitle: 'Predelaj ta videz?',
      remixConfirmBody: 'To ustvari nov nabor osnutkov s tem kot izhodiščem. Lahko traja več minut.',
      genericError: 'Ustvarjanje ni uspelo — poskusi znova ali izberi predlog.',
      referenceImageTooLarge: 'Referenčna slika je prevelika. Uporabi sliko, manjšo od 16 MB.',
      referenceImageInvalid: 'Te referenčne slike ni bilo mogoče prebrati. Poskusi s PNG, JPG, WebP ali GIF.',
      adopt: 'Prevzemi',
      startOver: 'Začni znova'
    },
    installTheme: {
      title: 'Namesti temo…',
      pageTitle: 'Namesti temo',
      placeholder: 'Išči po tržnici VS Code ...',
      loading: 'Iskanje po tržnici ...',
      error: 'Tržnica ni dosegljiva.',
      empty: 'Ni ustreznih tem.',
      install: 'Namesti',
      installing: 'Nameščanje ...',
      installed: 'Nameščeno',
      installs: count => `${count} namestitev`
    },
    settingsFields: 'Polja nastavitev',
    mcpServers: 'Strežniki MCP',
    archivedChats: 'Arhivirani klepeti',
    sections: {
      maintenance: 'Vzdrževanje',
      sessions: 'Seje',
      system: 'Sistem',
      usage: 'Uporaba'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, varnostne kopije, kurator in podatki spomina',
      sessions: 'Iskanje in upravljanje sej',
      system: 'Status, dnevniki in sistemska dejanja',
      usage: 'Žetoni, stroški in dejavnost veščin skozi čas'
    },
    nav: {
      newChat: {
        title: 'Nova seja',
        detail: 'Začni novo sejo'
      },
      settings: {
        title: 'Nastavitve',
        detail: 'Konfiguriraj namizni OpenAmer'
      },
      skills: {
        title: 'Zmožnosti',
        detail: 'Veščine, orodja in strežniki MCP'
      },
      messaging: {
        title: 'Sporočanje',
        detail: 'Nastavi Telegram, Slack, Discord in več'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Brskaj po ustvarjenih izhodih'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Plošča sej',
        detail: 'Iskanje, pripenjanje in upravljanje sej'
      },
      system: {
        title: 'Sistemska plošča',
        detail: 'Stanje prehoda, dnevniki, ponovni zagon/posodobitev'
      },
      usage: {
        title: 'Plošča uporabe',
        detail: 'Aktivnost žetonov, stroškov in veščin'
      }
    },
    providerNavigate: 'Navigiraj',
    providerSessions: 'Seje',
    refresh: 'Osveži',
    refreshing: 'Osveževanje ...',
    noResults: 'Ni ustreznih rezultatov.',
    pinSession: 'Pripni sejo',
    unpinSession: 'Odpni sejo',
    exportSession: 'Izvozi sejo',
    deleteSession: 'Izbriši sejo',
    noSessions: 'Še ni sej.',
    gatewayRunning: 'Prehod za sporočila deluje',
    gatewayStopped: 'Prehod za sporočila je ustavljen',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivne seje ${count}`,
    restartGateway: 'Ponovno zaženi prehod',
    gatewayRestartFailed: 'Ponovni zagon prehoda ni uspel.',
    updateOpenAmer: 'Posodobi OpenAmer',
    actionRunning: 'v teku',
    actionDone: 'končano',
    actionFailed: 'neuspešno',
    actionStartedWaiting: 'Dejanje zagnano, čakanje na stanje ...',
    loadingStatus: 'Nalaganje stanja ...',
    recentLogs: 'Nedavni dnevniki',
    noLogs: 'Dnevniki še niso naloženi.',
    days: count => `${count}d`,
    statSessions: 'Seje',
    statApiCalls: 'Klici API',
    statTokens: 'Žetoni v/iz',
    statCost: 'Oc. stroški',
    actualCost: cost => `dejansko ${cost}`,
    loadingUsage: 'Nalaganje uporabe ...',
    noUsage: period => `Ni uporabe v zadnjih ${period} dneh.`,
    retry: 'Poskusi znova',
    dailyTokens: 'Dnevni žetoni',
    input: 'vhod',
    output: 'izhod',
    noDailyActivity: 'Ni dnevne dejavnosti.',
    topModels: 'Najboljši modeli',
    noModelUsage: 'Ni še uporabe modelov.',
    topSkills: 'Najboljše veščine',
    noSkillActivity: 'Ni še dejavnosti veščin.',
    actions: count => `${count} dejanj`,
    logFile: 'Dnevniška datoteka',
    logLevel: 'Raven',
    logSearchPlaceholder: 'Filtriraj vrstice dnevnika...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Zaženi pregled',
      doctorDesc: 'Preveri namestitev, konfiguracijo in ponudnike',
      securityAudit: 'Varnostna revizija',
      securityAuditDesc: 'Preveri konfiguracijo in veščine za tvegane nastavitve',
      backup: 'Ustvari varnostno kopijo',
      backupDesc: 'Zazipaj konfiguracijo, spomine, veščine in seje',
      debugShare: 'Deljenje razhroščevanja',
      debugShareDesc:
        'Naloži prečiščeno poročilo + dnevnike in pridobi povezave za deljenje (samodejno izbriše po 6 h)',
      debugShareRunning: 'Nalaganje poročila razhroščevanja...',
      debugShareLinks: 'Povezave za deljenje',
      debugShareFailed: 'Deljenje razhroščevanja ni uspelo',
      copyLink: 'Kopiraj povezavo',
      linkCopied: 'Povezava kopirana',
      curator: 'Skrbnik veščin',
      curatorDesc: 'Pregled v ozadju, ki arhivira zastarele veščine, ki jih je ustvaril agent',
      curatorPaused: 'Pavza',
      curatorActive: 'Aktivno',
      curatorDisabled: 'Onemogočeno',
      curatorLastRun: when => `Zadnji zagon ${when}`,
      curatorNeverRan: 'Nikoli zagnano',
      pause: 'Pavziraj',
      resume: 'Nadaljuj',
      runNow: 'Zaženi zdaj',
      memoryData: 'Podatki spomina',
      memoryDataDesc: 'Vgrajene datoteke spomina, ki se vstavijo v vsako sejo',
      memoryProvider: name => `Aktivni ponudnik: ${name}`,
      builtinMemory: 'vgrajeno',
      memoryFile: 'Spomin agenta (MEMORY.md)',
      userFile: 'Uporabniški profil (USER.md)',
      bytes: size => size,
      empty: 'prazno',
      resetMemory: 'Ponastavi spomin',
      resetUser: 'Ponastavi profil',
      resetAll: 'Ponastavi oboje',
      resetConfirm: target => `Izbrisati ${target}? Tega ni mogoče razveljaviti.`,
      resetDone: files => `Izbrisano: ${files}.`,
      resetFailed: 'Ponastavitev pomnilnika ni uspela',
      actionStarted: name => `${name} zagnano — spremljanje dnevnika...`,
      actionFailed: name => `${name} ni uspelo zagnati`,
      running: 'Deluje...',
      viewLog: 'Dnevnik dejanj'
    }
  },
  messaging: {
    search: 'Iskanje sporočil...',
    loading: 'Nalaganje platform za sporočanje...',
    loadFailed: 'Nalaganje platform za sporočanje ni uspelo',
    states: {
      connected: 'Povezano',
      connecting: 'Povezovanje',
      disabled: 'Onemogočeno',
      fatal: 'Napaka',
      gateway_stopped: 'Prehod za sporočanje je ustavljen',
      not_configured: 'Potrebna je nastavitev',
      pending_restart: 'Potreben je ponovni zagon',
      retrying: 'Ponovni poskus',
      startup_failed: 'Zagon ni uspel'
    },
    unknown: 'Neznano',
    hintPendingRestart: 'Za uveljavitev te spremembe znova zaženite prehod v vrstici stanja.',
    hintGatewayStopped: 'Za povezavo zaženite prehod v vrstici stanja.',
    credentialsSet: 'Poverilnice so nastavljene',
    needsSetup: 'Potrebna je nastavitev',
    gatewayStopped: 'Prehod za sporočanje je ustavljen',
    getCredentials: 'Pridobite svoje poverilnice',
    openSetupGuide: 'Odprite vodnik za nastavitev',
    required: 'Obvezno',
    recommended: 'Priporočeno',
    advanced: count => `Napredno (${count})`,
    noTokenNeeded:
      'Ta platforma tukaj ne potrebuje žetona. Uporabite zgornji vodnik za nastavitev, nato ga omogočite spodaj.',
    enabled: 'Omogočeno',
    disabled: 'Onemogočeno',
    unsavedChanges: 'Neshranjene spremembe',
    saving: 'Shranjevanje ...',
    saveChanges: 'Shrani spremembe',
    saved: 'Shranjeno',
    replaceValue: 'Zamenjaj trenutno vrednost',
    openDocs: 'Odpri dokumentacijo',
    clearField: key => `Počisti ${key}`,
    enableAria: name => `Omogoči ${name}`,
    disableAria: name => `Onemogoči ${name}`,
    platformEnabled: name => `${name} omogočeno`,
    platformDisabled: name => `${name} onemogočeno`,
    restartToApply: 'Ta sprememba začne veljati po ponovnem zagonu prehoda.',
    setupSaved: name => `${name} nastavitve shranjene`,
    restartToReconnect: 'Nove poverilnice začnejo veljati po ponovnem zagonu prehoda.',
    keyCleared: key => `${key} izbrisano`,
    setupUpdated: name => `${name} nastavitve so bile posodobljene.`,
    failedUpdate: name => `Posodobitev ${name} ni uspela`,
    failedSave: name => `Shranjevanje ${name} ni uspelo`,
    failedClear: key => `Brisanje ${key} ni uspelo`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Žeton bota',
        help: 'Ustvarite robota z @BotFather, nato prilepite žeton, ki vam ga da.',
        placeholder: 'Prilepite žeton robota Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dovoljeni ID-ji uporabnikov Telegrama',
        help: 'Priporočeno. Numerični ID-ji, ločeni z vejicami, iz @userinfobot. Brez tega lahko vsak pošlje vašemu botu zasebno sporočilo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL posrednika',
        help: 'Potrebno samo v omrežjih, kjer je Telegram blokiran.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Žeton bota',
        help: 'Ustvarite aplikacijo v razvijalskem portalu Discord, dodajte robota, nato prilepite njegov žeton.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dovoljeni ID-ji uporabnikov Discord',
        help: 'Priporočeno. ID-ji uporabnikov Discord, ločeni z vejicami.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Slog odgovora',
        help: 'prvi, vsi ali izklopljeno.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Dovoli vsem uporabnikom Discorda',
        help: 'Samo za razvoj. Če je vklopljeno, lahko vsak pošlje botu neposredno sporočilo brez seznama dovoljenih.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID domačega kanala',
        help: 'Kanal, v katerega bot pošilja proaktivna sporočila (izpis cron, opomniki).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ime domačega kanala',
        help: 'Prikazno ime domačega kanala v dnevnikih in izpisu stanja.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Dovoli vsem uporabnikom iMessage',
        help: 'Če je vklopljeno, preskoči seznam dovoljenih BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Dovoli vsem uporabnikom Mattermosta'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Domači kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Dovoli vsem uporabnikom QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Domači kanal QQ',
        help: 'Privzeti kanal ali skupina za dostavo cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ime domačega kanala QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Žeton Slack bota',
        help: 'Uporabite žeton bota iz OAuth & Permissions po namestitvi aplikacije Slack.',
        placeholder: 'Prilepite žeton bota Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Žeton aplikacije Slack',
        help: 'Uporabite žeton na ravni aplikacije, ki je potreben za Socket Mode.',
        placeholder: 'Prilepi žeton aplikacije Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Dovoljeni ID-ji uporabnikov Slack',
        help: 'Priporočeno. ID-ji uporabnikov Slack, ločeni z vejicami.'
      },
      MATTERMOST_URL: {
        label: 'URL strežnika',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Žeton bota'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dovoljeni ID-ji uporabnikov',
        help: 'Priporočeno. ID-ji uporabnikov Mattermost, ločeni z vejicami.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL domačega strežnika',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Dostopni žeton'
      },
      MATRIX_USER_ID: {
        label: 'ID uporabnika bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dovoljeni ID-ji uporabnikov Matrix',
        help: 'Priporočeno. ID-ji uporabnikov, ločeni z vejicami, v obliki @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL mostu Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL delujočega mostu signal-cli REST.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonska številka',
        help: 'Številka, registrirana v vašem mostu signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dovoljeni uporabniki Signal',
        help: 'Priporočeno. Z vejico ločeni identifikatorji Signal.'
      },
      WHATSAPP_ENABLED: {
        label: 'Omogoči WhatsApp most',
        help: 'Samodejno ga nastavi spodnje stikalo. Pusti pri miru, razen če veš, da ga potrebuješ.'
      },
      WHATSAPP_MODE: {
        label: 'Način mostu'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dovoljeni uporabniki WhatsApp',
        help: 'Priporočeno. Z vejico ločene telefonske številke ali ID-ji WhatsApp.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Iskanje webhookov...',
    loading: 'Nalaganje webhookov...',
    loadFailed: 'Nalaganje webhookov ni uspelo',
    subscriptions: (count: number) => `Naročnine (${count})`,
    hint: 'Spremembe naročnin se samodejno znova naložijo, ko prejemnik deluje. Onemogočene naročnine zavrnejo dohodne dogodke.',
    empty: 'Še ni naročnin na webhooke.',
    disabledTitle: 'Prejemnik webhookov je onemogočen',
    disabledBody:
      'Webhooki so samostojna prehodna platforma. Tu jih omogočite za sprejemanje dohodnih dogodkov HTTP; klepetalni kanali so potrebni le, ko naročnina dostavi v Telegram, Discord, Slack ali drug kanal.',
    enable: 'Omogoči webhooke',
    enabling: 'Omogočanje...',
    enabled: (name: string) => `Omogočeno: "${name}"`,
    disabled: (name: string) => `Onemogočeno: "${name}"`,
    enableRow: 'Omogoči',
    disableRow: 'Onemogoči',
    delete: 'Izbriši',
    deleting: 'Brisanje ...',
    deleted: 'Spletna kljuka izbrisana',
    deleteTitle: 'Izbriši spletno kljuko',
    deleteDescPrefix: 'To bo trajno odstranilo ',
    deleteDescSuffix: '. Tega ni mogoče razveljaviti.',
    deleteFailed: (name: string) => `Ni bilo mogoče izbrisati »${name}«`,
    toggleFailed: (name: string) => `Ni bilo mogoče posodobiti »${name}«`,
    newSubscription: 'Nova naročnina',
    restarting: 'Prehod se znova zaganja ...',
    restartNeeded:
      'Spletne kljuke so omogočene, vendar je treba prehod še znova zagnati, preden se sprejemnik lahko poveže.',
    restartGateway: 'Znova zaženi prehod',
    restartingGateway: 'Znova zaganjam ...',
    restartFailed: (detail: string) => `Ponovni zagon prehoda ni uspel${detail}`,
    enabledRestarting: 'Spletne kljuke omogočene; prehod se znova zaganja ...',
    all: '(vse)',
    deliverOnly: 'samo dostava',
    createdTitle: 'Naročnina ustvarjena',
    createdSecretHint: 'Kopiraj skrivnost zdaj — prikazana bo samo enkrat.',
    webhookUrl: 'URL spletnega kavlja',
    secretOnce: 'Skrivnost (prikazana enkrat)',
    done: 'Končano',
    fieldName: 'Ime',
    fieldNamePlaceholder: 'npr. github-push',
    fieldDescription: 'Opis',
    fieldDescriptionPlaceholder: 'Kaj ta webhook počne (neobvezno)',
    fieldEvents: 'Dogodki',
    fieldEventsPlaceholder: 'ločeno z vejicami, pustite prazno za vse',
    fieldSkills: 'Veščine',
    fieldSkillsPlaceholder: 'imena veščin, ločena z vejicami (neobvezno)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo payload',
    fieldPrompt: 'Poziv',
    fieldPromptPlaceholder: 'Navodila za agenta, ko se ta webhook sproži (neobvezno)',
    nameRequired: 'Ime je obvezno',
    create: 'Ustvari',
    creating: 'Ustvarjanje ...',
    created: 'Ustvarjeno',
    createFailed: (detail: string) => `Ustvarjanje ni uspelo: ${detail}`,
    copy: 'Kopiraj',
    deliverOptions: {
      log: 'Dnevnik',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta',
      github_comment: 'Komentar na GitHubu'
    }
  },
  profiles: {
    close: 'Zapri profile',
    nameHint: 'Male črke, števke, vezaji in podčrtaji. Na začetku mora biti črka ali števka.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profil' : 'profili'}`,
    search: 'Iskanje profilov...',
    loading: 'Nalaganje profilov...',
    newProfile: 'Nov profil',
    allProfiles: 'Vsi profili',
    showAllProfiles: 'Prikaži vse profile',
    switchToProfile: name => `Preklopi na ${name}`,
    manageProfiles: 'Upravljaj profile…',
    actionsFor: name => `Dejanja za ${name}`,
    color: 'Barva…',
    colorFor: name => `Barva za ${name}`,
    setColor: color => `Nastavi barvo ${color}`,
    autoColor: 'Samodejno',
    noProfiles: 'Ni še profilov.',
    selectPrompt: 'Izberite profil za prikaz podrobnosti.',
    refresh: 'Osveži profile',
    refreshing: 'Osveževanje profilov',
    default: 'privzeto',
    skills: count => `${count} ${count === 1 ? 'veščina' : 'veščine'}`,
    env: 'okolje',
    defaultBadge: 'Privzeto',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj nastavitev',
    copying: 'Kopiranje...',
    modelLabel: 'Model',
    skillsLabel: 'Veščine',
    notSet: 'Ni nastavljeno',
    soulDesc: 'Sistemski poziv in navodila osebnosti, vgrajena v ta profil.',
    soulOptional: 'neobvezno',
    soulPlaceholder: mode => `Sistemski poziv / osebnost za ta profil.
Pustite prazno za ohranitev privzete vrednosti ${mode}.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Neshranjene spremembe',
    loadingSoul: 'Nalaganje SOUL.md...',
    emptySoul: 'Prazen SOUL.md — začnite pisati osebnost ...',
    saving: 'Shranjevanje ...',
    saveSoul: 'Shrani SOUL.md',
    deleteTitle: 'Izbrisati profil?',
    deleteDescPrefix: 'To bo izbrisalo ',
    deleteDescMid: ' in odstranilo njegov ',
    deleteDescSuffix: ' imenik. Tega ni mogoče razveljaviti.',
    deleting: 'Brisanje ...',
    createDesc: 'Profili so neodvisna okolja OpenAmer: ločena konfiguracija, veščine in SOUL.md.',
    nameLabel: 'Ime',
    cloneFrom: 'Kloniraj iz',
    cloneFromNone: 'Brez (prazno)',
    cloneFromDesc: 'Kopira konfiguracijo, veščine in SOUL.md iz izbranega izvornega profila.',
    cloneFromDefault: 'Kloniraj iz privzetega',
    cloneFromDefaultDesc: 'Kopira konfiguracijo, veščine in SOUL.md iz vašega privzetega profila.',
    invalidName: hint => `Neveljavno ime. ${hint}`,
    nameRequired: 'Ime je obvezno.',
    creating: 'Ustvarjanje...',
    createAction: 'Ustvari profil',
    renameTitle: 'Preimenuj profil',
    renameDescPrefix: 'Preimenovanje posodobi imenik profila in morebitne ovojne skripte v ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo ime',
    renaming: 'Preimenujem ...',
    created: 'Profil ustvarjen',
    renamed: 'Profil preimenovan',
    deleted: 'Profil izbrisan',
    setupCopied: 'Ukaz za nastavitev kopiran',
    soulSaved: 'SOUL.md shranjeno',
    failedLoad: 'Profilov ni bilo mogoče naložiti',
    failedDelete: 'Profila ni bilo mogoče izbrisati',
    failedCopy: 'Ukaza za nastavitev ni bilo mogoče kopirati',
    failedLoadSoul: 'SOUL.md ni bilo mogoče naložiti',
    failedSaveSoul: 'SOUL.md ni bilo mogoče shraniti',
    failedCreate: 'Profila ni bilo mogoče ustvariti',
    failedRename: 'Profila ni bilo mogoče preimenovati'
  },
  cron: {
    close: 'Zapri cron',
    title: 'Načrtovana opravila',
    count: count => `${count} ${count === 1 ? 'opravilo' : 'opravila'}`,
    search: 'Iskanje cron opravil...',
    loading: 'Nalaganje cron opravil...',
    states: {
      enabled: 'omogočeno',
      scheduled: 'načrtovano',
      running: 'teče',
      paused: 'vznapavzjeno',
      disabled: 'onemogočeno',
      error: 'napaka',
      completed: 'zaključeno'
    },
    deliveryLabels: {
      local: 'To pisalna miza',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pošta'
    },
    scheduleLabels: {
      daily: 'Vsak dan',
      weekdays: 'Delovni dnevi',
      weekly: 'Tedensko',
      monthly: 'Mesečno',
      hourly: 'Urno',
      'every-15-minutes': 'Vsakih 15 minut',
      custom: 'Po meri'
    },
    scheduleHints: {
      daily: 'Vsak dan ob 9:00',
      weekdays: 'Od ponedeljka do petka ob 9:00',
      weekly: 'Vsak ponedeljek ob 9:00',
      monthly: 'Prvi dan v mesecu ob 9:00',
      hourly: 'Na začetku vsake ure',
      'every-15-minutes': 'Vsakih 15 minut',
      custom: 'Cron sintaksa ali naravni jezik'
    },
    days: {
      '0': 'nedelja',
      '1': 'ponedeljek',
      '2': 'torek',
      '3': 'sreda',
      '4': 'četrtek',
      '5': 'petek',
      '6': 'sobota',
      '7': 'nedelja'
    },
    dayFallback: value => `dan ${value}`,
    everyDayAt: time => `Vsak dan ob ${time}`,
    weekdaysAt: time => `Med tednom ob ${time}`,
    everyDayOfWeekAt: (day, time) => `Vsakih ${day} ob ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mesečno na dan ${dayOfMonth} ob ${time}`,
    topOfHour: 'Ob vsaki polni uri',
    everyHourAt: minute => `Vsako uro ob :${minute}`,
    newCron: 'Nov cron',
    emptyDescNew:
      'Načrtuj poziv za izvajanje po cron izrazu. OpenAmer ga bo izvedel in rezultate dostavil na cilj, ki ga izbereš.',
    emptyDescSearch: 'Poskusi s širšo iskalno poizvedbo.',
    emptyTitleNew: 'Še ni načrtovanih opravil',
    emptyTitleSearch: 'Ni zadetkov',
    last: 'Zadnje:',
    next: 'Naslednje:',
    noRuns: 'Še ni izvajanj',
    manage: 'Upravljaj',
    showRuns: 'Prikaži izvajanja',
    hideRuns: 'Skrij izvajanja',
    runHistory: 'Zgodovina izvajanj',
    actionsFor: title => `Dejanja za ${title}`,
    actionsTitle: 'Dejanja za cron opravilo',
    resume: 'Nadaljuj cron',
    pause: 'Začasno ustavi cron',
    resumeTitle: 'Nadaljuj',
    pauseTitle: 'Začasno ustavi',
    triggerNow: 'Sproži zdaj',
    edit: 'Uredi cron',
    deleteTitle: 'Izbriši cron opravilo?',
    deleteDescPrefix: 'To bo odstranilo ',
    deleteDescSuffix: ' trajno. Takoj se bo prenehalo izvajati.',
    deleting: 'Brisanje ...',
    resumed: 'Cron znova aktiven',
    paused: 'Cron začasno ustavljen',
    triggered: 'Cron sprožen',
    deleted: 'Cron izbrisan',
    created: 'Cron ustvarjen',
    updated: 'Cron posodobljen',
    failedLoad: 'Nalaganje cron opravil ni uspelo',
    failedUpdate: 'Posodobitev cron opravila ni uspela',
    failedTrigger: 'Sprožitev cron opravila ni uspela',
    failedDelete: 'Brisanje cron opravila ni uspelo',
    failedSave: 'Shranjevanje cron opravila ni uspelo',
    editTitle: 'Uredi cron opravilo',
    createTitle: 'Novo cron opravilo',
    editDesc: 'Posodobite urnik, poziv ali cilj dostave. Spremembe se uveljavijo ob naslednjem izvajanju.',
    createDesc:
      'Načrtujte samodejno izvajanje poziva. Uporabite cron sintakso ali naravni stavek, kot je "vsakih 15 minut".',
    nameLabel: 'Ime',
    namePlaceholder: 'Jutranji povzetek',
    promptLabel: 'Poziv',
    promptPlaceholder: 'Povzemi moje neprebrane Slackove niti in mi pošlji prvih 5 po e-pošti ...',
    frequencyLabel: 'Pogostost',
    deliverLabel: 'Dostavi na',
    deliverNeedsHomeChannel: 'najprej nastavi domači kanal',
    modelLabel: 'Model',
    modelDefault: 'Privzeto (globalni model)',
    customScheduleLabel: 'Razpored po meri',
    customPlaceholder: '0 9 * * * ali ob delavnikih ob 9.00',
    customHint: 'Izraz cron ali fraze, kot sta »vsako uro« ali »ob delavnikih ob 9.00«.',
    optional: 'Neobvezno',
    promptRequired: 'Poziv je obvezen.',
    promptScheduleRequired: 'Poziv in razpored sta obvezna.',
    scheduleRequired: 'Razpored je obvezen.',
    scriptOnlyEditHint: 'Opravilo samo s skriptom (brez poziva AI). ID opravila:',
    saveChanges: 'Shrani spremembe',
    createAction: 'Ustvari cron',
    tabs: {
      jobs: 'Opravila',
      blueprints: 'Predloge'
    },
    blueprints: {
      tab: 'Predloge',
      startFrom: 'Začni z',
      custom: 'Po meri',
      subtitle: 'Pripravljene avtomatizacije',
      dialogDesc: 'Izpolni podrobnosti in ga načrtuj.',
      scheduleIt: 'Načrtuj ga',
      scheduling: 'Načrtovanje ...',
      scheduled: 'Predloga načrtovana',
      loading: 'Nalaganje predlog ...',
      failedLoad: 'Predlog ni bilo mogoče naložiti',
      emptyTitle: 'Ni razpoložljivih predlog',
      emptyDesc: 'Na tem zaledju ni razpoložljivih predlog avtomatizacij.'
    },
    runOk: 'V redu',
    runFailed: 'Neuspešno'
  },
  artifacts: {
    search: 'Iskanje artefaktov ...',
    refresh: 'Osveži artefakte',
    refreshing: 'Osveževanje artefaktov',
    indexing: 'Indeksiranje nedavnih artefaktov seje',
    tabAll: 'Vse',
    tabImages: 'Slike',
    tabFiles: 'Datoteke',
    tabLinks: 'Povezave',
    noArtifactsTitle: 'Ni najdenih artefaktov',
    noArtifactsDesc: 'Ustvarjene slike in izhodi datotek bodo prikazani tukaj, ko jih bodo ustvarile seje.',
    failedLoad: 'Nalaganje artefaktov ni uspelo',
    openFailed: 'Odpiranje ni uspelo',
    itemsImage: 'slike',
    itemsLink: 'povezave',
    itemsFile: 'datoteke',
    itemsGeneric: 'postavke',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} od ${total}`,
    goToPage: (itemLabel, page) => `Pojdi na ${itemLabel} stran ${page}`,
    colTitleLink: 'Naslov povezave',
    colTitleFile: 'Ime',
    colTitleDefault: 'Naslov / ime',
    colLocationLink: 'URL',
    colLocationFile: 'Pot',
    colLocationDefault: 'Lokacija',
    colSession: 'Seja',
    kindImage: 'slika',
    kindFile: 'datoteka',
    kindLink: 'povezava',
    chat: 'Klepet',
    copyUrl: 'Kopiraj URL',
    copyPath: 'Kopiraj pot'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova seja',
      skills: 'Zmogljivosti',
      messaging: 'Sporočanje',
      artifacts: 'Artefakti'
    },
    searchAria: 'Iskanje sej',
    searchPlaceholder: 'Iskanje sej …',
    clearSearch: 'Počisti iskanje',
    noMatch: query => `Nobena seja se ne ujema z “${query}”.`,
    results: 'Rezultati',
    pinned: 'Pripeto',
    sessions: 'Seje',
    cronJobs: 'Opravila Cron',
    groupAriaGrouped: 'Prikaži seje kot enoten seznam',
    groupAriaUngrouped: 'Združi seje po delovnem prostoru',
    showProjects: 'Prikaži projekte',
    showSessions: 'Prikaži seje',
    groupTitleGrouped: 'Razdruži seje',
    groupTitleUngrouped: 'Združi po delovnem prostoru',
    allPinned: 'Vse tukaj je pripeto. Odpripni klepet, da se prikaže med nedavnimi.',
    shiftClickHint: 'Shift-klik na klepet za pripenjanje',
    noWorkspace: 'Brez delovnega prostora',
    noProject: 'Brez projekta',
    projectEmpty: 'Ni še sej',
    noSessions: 'Ni še sej',
    projects: {
      sectionLabel: 'Projekti',
      newButton: 'Nov projekt',
      createTitle: 'Nov projekt',
      createDesc: 'Poimenuj delovni prostor in dodaj eno ali več map.',
      renameTitle: 'Preimenuj projekt',
      addFolderTitle: 'Dodaj mapo',
      namePlaceholder: 'npr. Skunkworks',
      foldersLabel: 'Mape',
      ideaLabel: 'Ideja',
      ideaPlaceholder: 'O čem je ta projekt? (shranjeno v IDEA.md)',
      ideaGenerate: 'Ustvari idejo',
      ideaGenerating: 'Generiranje…',
      ideaShuffle: 'Premešaj predloge',
      noFolders: 'Ni še dodanih map.',
      addFolder: 'Dodaj mapo',
      primaryBadge: 'primarno',
      removeFolder: 'Odstrani',
      create: 'Ustvari',
      menu: 'Dejanja projekta',
      menuRename: 'Preimenuj',
      menuAppearance: 'Videz',
      noColor: 'Brez barve',
      menuAddFolder: 'Dodaj mapo',
      menuSetActive: 'Nastavi kot aktivno',
      menuDelete: 'Izbriši',
      reveal: 'Pokaži v mapi',
      copyPath: 'Kopiraj pot',
      removeFromSidebar: 'Skrij iz stranske vrstice',
      createFailed: 'Projekta ni bilo mogoče ustvariti',
      staleBackend:
        'Posodobi zaledje OpenAmer, da bo lahko ustvarjalo projekte — tvoje zaledje je starejše od te namizne aplikacije (Nastavitve → Posodobitve → Zaledje).',
      deleteConfirm:
        'To odstrani shranjeni projekt iz OpenAmer. Datoteke, repozitoriji git in delovna drevesa ostanejo nedotaknjeni.',
      startWork: 'Novo delovno drevo',
      newWorktreeTitle: 'Novo delovno drevo',
      newWorktreeDesc: 'Poimenujte vejo za to delovno drevo.',
      branchPlaceholder: 'npr. moja-funkcionalnost',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Iskanje vej…',
      baseBranchNone: 'Ni vej',
      startWorkFailed: 'Delovnega drevesa ni mogoče ustvariti',
      convertBranch: 'Pretvori vejo…',
      convertBranchTitle: 'Pretvori vejo',
      convertBranchDesc: 'Odpri prevzete veje ali ustvari delovno drevo za prosto vejo.',
      convertBranchPlaceholder: 'Iskanje vej…',
      convertBranchInstead: 'Pretvori obstoječo vejo',
      branchOpenExisting: 'odpri',
      branchSwitchHome: 'preklopi domov',
      branchCreateWorktree: 'novo delovno drevo',
      branchesLoading: 'Nalaganje vej…',
      noBranches: 'Ni vej',
      removeWorktree: 'Odstrani delovno drevo',
      removeWorktreeFailed: 'Delovnega drevesa ni mogoče odstraniti (necommitane spremembe?)',
      removeWorktreeConfirm:
        'Odstrani ga iz gita (izbriše mapo delovnega drevesa; veja ostane) ali samo skrij pas v stranski vrstici in pusti delovno drevo na disku.',
      removeWorktreeDirty:
        'To delovno drevo ima nepotrjene spremembe. Prisilno ga odstrani (zavrže te spremembe) ali samo skrij pas in ga ohrani na disku.',
      forceRemove: 'Prisilno odstrani',
      enter: label => `Odpri ${label}`,
      reorder: label => `Preuredi ${label}`,
      toggle: label => `Preklopi seje ${label}`,
      back: 'Vsi projekti'
    },
    newSessionIn: label => `Nova seja v ${label}`,
    showMoreIn: (count, label) => `Prikaži še ${count} v ${label}`,
    loading: 'Nalaganje…',
    loadMore: 'Naloži več',
    loadCount: step => `Naloži še ${step}`,
    row: {
      pin: 'Pripni',
      unpin: 'Odpni',
      copyId: 'Kopiraj ID',
      export: 'Izvozi',
      branchFrom: 'Veja',
      rename: 'Preimenuj',
      archive: 'Arhiviraj',
      newWindow: 'Novo okno',
      hideTabBar: 'Skrij vrstico zavihkov',
      openInNewTab: 'Odpri v novem zavihku',
      openInSplit: 'Odpri v razdeljenem pogledu',
      copyIdFailed: 'ID seje ni bilo mogoče kopirati',
      actionsFor: title => `Dejanja za ${title}`,
      sessionActions: 'Dejanja seje',
      sessionRunning: 'Seja se izvaja',
      needsInput: 'Potrebuje vaš vnos',
      waitingForAnswer: 'Čakanje na vaš odgovor',
      finishedUnread: 'Končano — neprebrano',
      backgroundRunning: 'Opravilo v ozadju se izvaja',
      handoffOrigin: platform => `Predano od ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Preimenovano',
      renameFailed: 'Preimenovanje ni uspelo',
      renameTitle: 'Preimenuj sejo',
      renameDesc: 'Dajte temu klepetu nazoren naslov. Pustite prazno, da ga počistite.',
      untitledPlaceholder: 'Seja brez naslova',
      untitledChat: id => `Klepet ${id}`,
      ageNow: 'zdaj',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Prej danes',
      yesterday: 'Včeraj',
      thisWeek: 'Prej v tem tednu',
      lastWeek: 'Prejšnji teden',
      thisMonth: 'Prej v tem mesecu'
    }
  },
  composer: {
    message: 'Sporočilo',
    wakingProfile: profile => `Prebujam se ${profile}…`,
    placeholderStarting: 'Zaganjam OpenAmer...',
    placeholderReconnecting: 'Ponovno se povezujem z OpenAmer…',
    placeholderFollowUp: 'Pošlji nadaljevanje',
    newSessionPlaceholders: [
      'Kaj gradimo?',
      'Dodeli nalogo OpenAmer',
      'Kaj imaš v mislih?',
      'Opiši, kaj potrebuješ',
      'Česa naj se lotimo?',
      'Vprašaj karkoli',
      'Začni s ciljem'
    ],
    followUpPlaceholders: [
      'Pošlji dodatno sporočilo',
      'Dodaj več konteksta',
      'Izboljšaj zahtevo',
      'Kaj sledi?',
      'Nadaljuj',
      'Pojdi dlje',
      'Prilagodi ali nadaljuj'
    ],
    startVoice: 'Začni glasovni pogovor',
    queueMessage: 'Dodaj sporočilo v čakalno vrsto',
    steer: 'Usmeri trenutni zagon',
    stop: 'Ustavi',
    send: 'Pošlji',
    speaking: 'Govorjenje',
    transcribing: 'Prepisovanje',
    thinking: 'Razmišljanje',
    muted: 'Utišano',
    listening: 'Poslušanje',
    muteMic: 'Utišaj mikrofon',
    unmuteMic: 'Vklopi mikrofon',
    stopListening: 'Ustavi poslušanje in pošlji',
    stopShort: 'Ustavi',
    endConversation: 'Končaj glasovni pogovor',
    endShort: 'Končaj',
    stopDictation: 'Ustavi narekovanje',
    transcribingDictation: 'Prepisovanje narekovanja',
    voiceDictation: 'Glasovno narekovanje',
    speakReplies: 'Preberi odgovore na glas',
    stopSpeakingReplies: 'Ustavi glasno branje odgovorov',
    lookupLoading: 'Iskanje…',
    lookupNoMatches: 'Ni zadetkov.',
    lookupTry: 'Poskusi',
    lookupOr: 'ali',
    commonCommands: 'Pogosti ukazi',
    hotkeys: 'Bližnjice',
    helpFooter: 'odpre celotno ploščo · backspace zapre',
    commandDescs: {
      '/help': 'celoten seznam ukazov + bližnjic',
      '/clear': 'začni novo sejo',
      '/resume': 'nadaljuj prejšnjo sejo',
      '/details': 'nadziraj raven podrobnosti prepisa',
      '/copy': 'kopiraj izbor ali zadnje sporočilo pomočnika',
      '/quit': 'izhod iz openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenčne datoteke, mape, URL-ji, git',
      'composer.slash': 'paleta ukazov s poševnico',
      'composer.help': 'ta hitra pomoč (izbrišite za zaprtje)',
      'composer.sendNewline': 'pošlji · Shift+Enter za novo vrstico',
      'composer.sendQueued': 'pošlji naslednji čakajoči krog',
      'keybinds.openPanel': 'vse bližnjice na tipkovnici',
      'composer.cancel': 'zapri pojavno okno · prekini izvajanje',
      'composer.history': 'preklapljaj pojavno okno / zgodovino'
    },
    attachUrlTitle: 'Pripni URL',
    attachUrlDesc: 'OpenAmer bo pridobil stran in jo vključil kot kontekst za ta krog.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Vključite celoten URL, npr. ',
    attach: 'Pripni',
    queued: count => `${count} V čakanju`,
    queuedPaused: count => `${count} V čakanju — zaustavljeno`,
    attachmentOnly: 'Krog samo s prilogo',
    emptyTurn: 'Prazen krog',
    attachments: count => `${count} ${count === 1 ? 'priloga' : 'priloge'}`,
    editingInComposer: 'Urejanje v sestavljalniku',
    editingQueuedInComposer: 'Urejanje čakajočega kroga v sestavljalniku',
    queueEdit: 'Uredi',
    queueSendNext: 'Naprej',
    queueSend: 'Pošlji',
    queueDelete: 'Izbriši',
    queueResume: 'Nadaljuj',
    queueResumeTip: 'Zaustavljeno z Ukazom Ustavi — nadaljuj pošiljanje čakajočih izmenjav',
    queueStuckTitle: 'Čakajoče sporočilo ni bilo poslano',
    queueStuckBody:
      'Čakajoče izmenjave je večkrat spodletelo poslati. Še vedno je v čakalni vrsti — poskusite jo poslati znova.',
    previewUnavailable: 'Predogled ni na voljo',
    previewLabel: label => `Predogled ${label}`,
    couldNotPreview: label => `Predogled ni mogoč ${label}`,
    removeAttachment: label => `Odstrani ${label}`,
    dictating: 'Narekovanje',
    preparingAudio: 'Priprava zvoka',
    speakingResponse: 'Izgovarjanje odgovora',
    readingAloud: 'Branje na glas',
    themeSuggestions: 'Predlogi namiznih tem',
    noMatchingThemes: 'Ni ujemajočih se tem.',
    themeTryPre: 'Poskusi ',
    themeTryPost: '.',
    attachLabel: 'Priloži',
    files: 'Datoteke…',
    folder: 'Mapa…',
    images: 'Slike…',
    pasteImage: 'Prilepi sliko',
    url: 'URL…',
    promptSnippets: 'Izseki pozivov…',
    tipPre: 'Namig: vnesite ',
    tipPost: ' za sklicevanje datotek v vrstici.',
    snippetsTitle: 'Izseki pozivov',
    snippetsDesc: 'Izberite začetni poziv za vstavljanje v vnosno polje.',
    dropFiles: 'Spustite datoteke za prilogo',
    dropSession: 'Spustite za povezavo tega klepeta',
    snippets: {
      codeReview: {
        label: 'Pregled kode',
        description: 'Preverite trenutno spremembo glede regresij, izpuščenih robnih primerov in manjkajočih testov.',
        text: 'Prosimo, pregledajte to glede hroščev, regresij in manjkajočih testov.'
      },
      implementationPlan: {
        label: 'Načrt implementacije',
        description: 'Orisujte pristop pred posegom v kodo, da razlika ostane osredotočena.',
        text: 'Prosimo, pripravite jedrnat načrt implementacije pred spreminjanjem kode.'
      },
      explainThis: {
        label: 'Razloži to',
        description: 'Pokažite, kako deluje izbrana koda, in povežite ključne datoteke.',
        text: 'Prosimo, pojasnite, kako to deluje, in me usmerite na ključne datoteke.'
      }
    },
    promptLab: {
      title: 'Laboratorij pozivov',
      description: 'Iskajte, brskajte po temah ali shranite svoje pozive.',
      searchPlaceholder: 'Poišči pozive',
      saved: 'Shranjeni pozivi',
      savedEmpty: 'Ni še shranjenih pozivov',
      topicsTitle: 'Teme',
      showLess: 'Pokaži manj',
      showMore: 'Pokaži več',
      filterAll: 'Vse',
      filterCore: 'OpenAmer',
      filterOwn: 'Moji',
      empty: 'Ni ujemajočih se pozivov',
      emptyHint: 'Izberite drugo temo ali počistite iskanje.',
      newPrompt: 'Nov poziv',
      newPromptTitle: 'Naslov',
      newPromptBody: 'Besedilo poziva z [nadomestnimi mesti]',
      savePrompt: 'Shrani poziv',
      cancelPrompt: 'Prekliči',
      bookmark: 'Dodaj zaznamek',
      unsavePrompt: 'Odstrani zaznamek',
      removePrompt: 'Izbriši poziv',
      suggestedByCore: 'Predlagal OpenAmer',
      createdByYou: 'Ustvarili vi',
      insertHint: 'na pozivu ga vstavi v urejevalnik sporočila',
      topics: {
        analyze: 'Analiziraj',
        ask: 'Vprašaj',
        assist: 'Pomagaj',
        followUp: 'Nadaljuj',
        code: 'Kodiraj',
        create: 'Ustvari',
        edit: 'Uredi',
        learn: 'Uči se',
        optimize: 'Optimiziraj',
        personalize: 'Prilagodi',
        prepare: 'Pripravi',
        troubleshoot: 'Odpravi težave'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Primerjaj analizo s pomočjo AI z ročno analizo za [namen]: prednosti, slepe pege in katera metoda zmaga v katerem primeru.',
          title: 'Primerjaj AI z ročno analizo'
        },
        'compare-options': {
          body: 'Naštej prednosti in slabosti [Možnost A] in [Možnost B] za [projekt] po istih merilih, nato priporoči eno z razlogom.',
          title: 'Pretehtaj možnosti A in B'
        },
        'compare-history': {
          body: 'Primerjaj, kako so se [projekti ali pristopi] odrezali v [časovno obdobje], in izlušči nauke, ki še veljajo.',
          title: 'Primerjaj preteklo uspešnost'
        },
        'summarize-differences': {
          body: 'Povzemi ključne razlike med [orodje 1] in [orodje 2] za [primer uporabe] v tabeli: zmogljivost, stroški, trud, tveganje.',
          title: 'Povzemi razlike med orodji'
        },
        'root-cause': {
          body: 'Analiziraj [simptom] in loči temeljni vzrok od stranskega učinka. Za vsako hipotezo navedi preverjanje, ki bi jo ovrglo.',
          title: 'Loči vzrok od simptoma'
        },
        'measure-claim': {
          body: 'Moja trditev je [trditev]. Določi natančno meritev, ki bi jo potrdila ali ovrgla, jo izvedi in sporoči številko.',
          title: 'Spremeni trditev v meritev'
        },
        'clarify-scope': {
          body: 'Preden izvedeš [nalogo], mi postavi pet vprašanj, katerih odgovori bi najbolj spremenili zasnovo.',
          title: 'Razjasni pred gradnjo'
        },
        'challenge-assumptions': {
          body: 'Navedite vsako predpostavko, ki jo ta načrt dela glede na [area]. Označite, katere so preverjene in katere so ugibanja.',
          title: 'Razkrij skrite predpostavke'
        },
        'whats-missing': {
          body: 'Kaj manjka, da lahko [goal] označimo kot končano? Ločeno navedite pomanjkljivosti v dokazih, testih, dokumentaciji in obravnavi napak.',
          title: 'Kaj še manjka'
        },
        'decision-record': {
          body: 'Napišite kratek zapis odločitve za [decision]: kontekst, obravnavane možnosti, izbira, posledice in kaj bi jo obrnilo.',
          title: 'Napišite zapis odločitve'
        },
        'second-opinion': {
          body: 'Vzemite si vlogo skeptičnega pregledovalca [plan or code]. Kje bi stavili, da se bo najprej zlomilo, in kaj je najcenejši zaščitni ukrep proti temu?',
          title: 'Pridobite drugo mnenje'
        },
        'plan-my-day': {
          body: 'Razvrstite odprta dela v tem projektu glede na vpliv in izberite tri stvari, ki bi jih danes morali narediti, z razlogom za vsako.',
          title: 'Načrtujte moj dan'
        },
        'summarize-thread': {
          body: 'Povzemite ta pogovor: sprejete odločitve, odprta vprašanja in kaj sledi. Naj bo krajše od 150 besed.',
          title: 'Povzemite to nit'
        },
        'draft-reply': {
          body: 'Osnutek odgovora na [message] v mojem slogu: kratko, dejansko, brez ohlapnih besed. Navedite eno stvar, ki jo še potrebujem od njih.',
          title: 'Osnutek odgovora'
        },
        checklist: {
          body: 'Spremenite [goal] v urejen kontrolni seznam s korakom preverjanja za vsak element, da nič ne more biti označeno kot končano brez dokazov.',
          title: 'Spremenite to v kontrolni seznam'
        },
        'meeting-notes': {
          body: 'Spremenite te zapiske v ukrepe z lastnikom in naslednjim korakom, nato navedite, kaj še ni odločeno.',
          title: 'Zapisi v ukrepe'
        },
        'resume-work': {
          body: 'Preberite trenutno stanje tega projekta in natančno mi povejte, kje smo se ustavili, kaj je preverjeno in kaj je naslednji korak.',
          title: 'Nadaljujte tam, kjer smo se ustavili'
        },
        'find-open-todos': {
          body: 'V tem projektu poiščite TODO, FIXME in nedokončane poti kode, nato jih razvrstite glede na tveganje, če jih pustimo.',
          title: 'Poiščite odprte konce'
        },
        'recap-session': {
          body: 'Povzemite zadnjo sejo o [topic]: kaj se je spremenilo na disku, kaj je bilo le trditev in kaj še potrebuje dokaz.',
          title: 'Povzemite zadnjo sejo'
        },
        'catch-up-changes': {
          body: 'Pokažite mi, kaj se je v tem repozitoriju spremenilo od [date or commit], in ločite spremembe v obnašanju od refaktorizacije in oblikovanja.',
          title: 'Preglej spremembe'
        },
        'restore-context': {
          body: 'Obnovi moj kontekst za [task] iz repozitorija in zapiskov: kaj naredi, kako se testira in kje se običajno pokvari.',
          title: 'Obnovi moj kontekst'
        },
        'code-review': {
          body: 'Preglej trenutno spremembo glede na regresije, izpuščene robne primere in manjkajoče teste. Poročaj ugotovitve po resnosti, z datoteko in vrstico.',
          title: 'Pregled kode'
        },
        'implementation-plan': {
          body: 'Pred pisanjem kode napiši kratek načrt izvedbe: datoteke, vrstni red sprememb, tveganja in kako se vsak korak preveri.',
          title: 'Načrt izvedbe'
        },
        'explain-this': {
          body: 'Pojasni, kako to deluje, in me usmeri na ključne datoteke: vstopna točka, pretok podatkov in neobčasni del.',
          title: 'Pojasni to kodo'
        },
        'write-tests': {
          body: 'Napiši teste, ki jih ta sprememba potrebuje, vključno z enim, ki pred popravkom ne uspe. Zaženi jih in prikaži izhod.',
          title: 'Napiši manjkajoče teste'
        },
        'find-bug': {
          body: 'Najdi, zakaj se [symptom] pojavi. Oblikuj eno hipotezo naenkrat, jo dokaži ali ovrni z meritvijo in šele nato spremeni kodo.',
          title: 'Najdi napako'
        },
        'tighten-diff': {
          body: 'Zmanjšaj to spremembo na najmanjši diff, ki reši problem. Naštej, kaj bi izpustil in zakaj.',
          title: 'Naj bo diff čim manjši'
        },
        'scaffold-feature': {
          body: 'Ustvari ogrodje za [feature] od konca do konca: podatkovni model, vstopna točka, testi in dokumentacija. Navedi vsako datoteko, ki jo ustvariš.',
          title: 'Ustvari ogrodje funkcije'
        },
        'write-readme': {
          body: 'Napiši README za ta projekt: kaj naredi, kako ga zaženeš, kako preveriš, da deluje, in znane omejitve.',
          title: 'Napiši README'
        },
        'api-endpoint': {
          body: 'Dodaj endpoint za [resource]: pot, validacija, primeri napak in test za vsak primer. Sledi obstoječim vzorcem.',
          title: 'Dodaj endpoint'
        },
        'ui-component': {
          body: 'Zgradi [component] z obstoječimi gradniki: stanja nalaganja, prazno, napaka in napolnjeno, plus dostop s tipkovnico.',
          title: 'Zgradi UI komponento'
        },
        'sample-data': {
          body: 'Ustvari realistične vzorčne podatke za [entity]: 20 vrstic, ki razkrijejo robne primere, ki jih mora UI preživeti.',
          title: 'Ustvari vzorčne podatke'
        },
        'rename-across': {
          body: 'Preimenuj [old name] v [new name] povsod, kjer se uporablja, vključno s testi, dokumentacijo in konfiguracijo. Pred urejanjem pokaži seznam.',
          title: 'Preimenuj po celotni kodni bazi'
        },
        'extract-function': {
          body: 'Izvleči [block] v poimenovano funkcijo s testom. Obnašanje naj ostane enako, povej pa, zakaj je ime ustrezno.',
          title: 'Izvleči funkcijo'
        },
        'migrate-api': {
          body: 'Migriraj [call site] na [new API]. Naštej vsako razliko v obnašanju in vsako pokrij s testom.',
          title: 'Migriraj na nov API'
        },
        'update-deps': {
          body: 'Posodobi [dependency] na najnovejšo združljivo različico, zaženi preverjanja in poročaj, kaj se je zlomilo, skupaj z diffom, ki je to popravil.',
          title: 'Posodobi odvisnosti'
        },
        'format-pass': {
          body: 'Zaženi oblikovalnik na [path] kot ločen commit, da bo naslednja resnična sprememba berljiva. Dokaži, da je diff samo oblikovanje.',
          title: 'Samo oblikovanje'
        },
        'tour-codebase': {
          body: 'Naredi mi bralni sprehod po tej kodni bazi: pet datotek, ki razložijo največ, v pravem vrstnem redu, z enim stavkom za vsako.',
          title: 'Sprehod po kodni bazi'
        },
        'teach-concept': {
          body: 'Nauči me [concept], izhajajoč iz tega, kar že vem o [related thing], z enim rešenim primerom in eno pastjo.',
          title: 'Razloži mi koncept'
        },
        'trace-dataflow': {
          body: 'Sledi [value] od vstopa v sistem do mesta, kjer se shrani in izriše. Vsak korak poimenuj z datoteko in funkcijo.',
          title: 'Sledi pretoku podatkov'
        },
        'quiz-me': {
          body: 'Preizkusi me na temo [topic] s petimi vprašanji, ki postajajo težja, nato razloži tista, ki jih zgrešim.',
          title: 'Preizkusi me'
        },
        'reading-list': {
          body: 'Daj mi kratek seznam branja o [topic]: najprej primarni viri, za vsakega pa, na kaj odgovori in na kaj ne.',
          title: 'Pripravi bralni seznam'
        },
        'profile-hotpath': {
          body: 'Profilaj [path or function] in poimenuj tri največje stroške s številkami. Ne spreminjaj ničesar, dokler meritev ni ponovljena.',
          title: 'Profilaj kritično pot'
        },
        'reduce-tokens': {
          body: 'Zmanjšaj strošek žetonov za [prompt or request] na polovico, ne da bi izgubil dele, ki spremenijo odgovor. Pokaži prej in potem.',
          title: 'Zmanjšaj strošek žetonov'
        },
        'cache-plan': {
          body: 'Zasnuj predpomnilnik za [call]: ključ, invalidacijo, tveganje zastarelosti in test, ki dokaže, da se zastarelo branje ne more zgoditi.',
          title: 'Dodaj predpomnilnik'
        },
        'query-tuning': {
          body: 'Naredi [query] hitrejši in prikaži načrt pred in po. Če se načrt ne spremeni, to povej in ustavi.',
          title: 'Prilagodi poizvedbo'
        },
        'bundle-size': {
          body: 'Razloži, kaj je povzročilo rast [bundle] za [size], in to odstrani brez spremembe vedenja. Dokaži razliko v velikosti.',
          title: 'Zmanjšaj bundle'
        },
        'set-tone': {
          body: 'Od zdaj naprej odgovarjaj v [tone, e.g. blunt and short]. Kodo in commitov ohranjaj v angleščini.',
          title: 'Nastavi ton'
        },
        'set-format': {
          body: 'Najprej navedi rezultat, nato največ tri podporne vrstice. Brez uvoda in brez povzetka na koncu.',
          title: 'Nastavi format odgovora'
        },
        'define-boundaries': {
          body: 'Zapomni si teh pravil za ta projekt: vedno [do this], nikoli [do that]. Uporabljaj jih brez ponovnega spraševanja.',
          title: 'Določi, kaj delati in česa ne'
        },
        'remember-context': {
          body: 'Shrani to kot trajni kontekst: [fact]. Uporabljaj ga v prihodnjih sejah brez spraševanja.',
          title: 'Zapomni si tega konteksta'
        },
        'explain-my-style': {
          body: 'Preberi moja zadnja sporočila in opiši moj delovni slog v petih točkah, nato mi povej, kaj bi moral spremeniti, da se mu prilagodim.',
          title: 'Preberi moj slog'
        },
        'release-checklist': {
          body: 'Napiši kontrolni seznam za izdajo [version]: kaj je preverjeno, kaj se pošilja, kaj se objavi in kaj sproži rollback.',
          title: 'Kontrolni seznam izdaje'
        },
        'migration-plan': {
          body: 'Napiši načrt migracije za [change]: vrstni red korakov, kaj se lahko varno izvede dvakrat in kako preveriti vsako fazo.',
          title: 'Načrt migracije'
        },
        'test-plan': {
          body: 'Napiši načrt testiranja za [feature]: primeri, ki štejejo, en test za vsakega, in katerega bi napisal najprej.',
          title: 'Načrt testiranja'
        },
        'risk-register': {
          body: 'Navedi tveganja [plan] z verjetnostjo, vplivom in najcenejšim zgodnjim signalom za vsako.',
          title: 'Register tveganj'
        },
        'rollback-plan': {
          body: 'Napiši načrt rollbacka za [change]: natančni koraki nazaj, kateri podatki se morajo ohraniti in kako dokazati, da je rollback uspel.',
          title: 'Načrt rollbacka'
        },
        'debug-repro': {
          body: 'Zgradi najmanjšo reprodukcijo [bug] in pokaži, da ne uspe. Brez popravka, dokler reprodukcija ni zanesljiva.',
          title: 'Zgradi reprodukcijo'
        },
        'read-stacktrace': {
          body: 'Preberi to sled sklada, poimenuj prvi okvir, ki pripada nam, in povej, v kakšnem stanju je bila koda takrat.',
          title: 'Preberi sled sklada'
        },
        'flaky-test': {
          body: 'Ugotovi, zakaj je [test] nestabilen: je krivo časovno usklajevanje, deljeno stanje ali okolje? Poročaj o dokazih, nato odpravi vzrok.',
          title: 'Ukroti nestabilen test'
        },
        'env-diff': {
          body: 'Primerjaj okolje, kjer [thing] deluje, z okoljem, kjer ne uspe: različice, poti, okoljske spremenljivke, dovoljenja.',
          title: 'Primerjaj okolja'
        },
        'recover-state': {
          body: 'To stanje je pokvarjeno: [symptom]. Ugotovi, kaj je še nedotaknjeno, naredi varnostno kopijo in nato popravi po enem preverljivem koraku naenkrat.',
          title: 'Obnovi pokvarjeno stanje'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} v ozadju`,
    subagents: count => `${count} ${count === 1 ? 'Podagent' : 'Podagenti'}`,
    todos: (done, total) => `Opravila ${done}/${total}`,
    running: 'V teku',
    stop: 'Ustavi',
    dismiss: 'Opusti',
    exit: code => `izhod ${code}`,
    coding: {
      title: 'Delovno drevo',
      noBranch: 'Brez veje',
      detached: 'ločeno',
      clean: 'Čisto',
      changed: count => `${count} spremenjenih`,
      ahead: count => `${count} naprej`,
      behind: count => `${count} zadaj`,
      review: 'Preglej',
      close: 'Zapri',
      openChanges: 'Odpri spremembe',
      openFile: 'Odpri datoteko',
      stage: 'Pripravi',
      unstage: 'Odpni',
      stageAll: 'Pripravi vse',
      viewAsTree: 'Prikaži kot drevo',
      viewAsList: 'Prikaži kot seznam',
      revert: 'Povrni',
      revertAll: 'Povrni vse',
      revertConfirm:
        'Zavrži spremembe te datoteke in jo obnovi v stanje zadnje potrditve? Tega ni mogoče razveljaviti.',
      revertAllConfirm:
        'Zavrži vse spremembe in obnovi datoteke v stanje zadnje potrditve? Tega ni mogoče razveljaviti.',
      staged: 'Pripravljeno',
      noChanges: 'Ni sprememb',
      notRepo: 'Ni git repozitorij',
      noDiff: 'Ni razlik za prikaz',
      scopeUncommitted: 'Nepotrjeno',
      scopeBranch: 'Veja',
      scopeLastTurn: 'Zadnji krog',
      commit: 'Potrdi',
      commitAndPush: 'Potrdi in potisni',
      commitPlaceholder: 'Sporočilo (⌘↵ za potrditev)',
      generateCommitMessage: 'Ustvari sporočilo potrditve',
      stopGenerating: 'Ustavi ustvarjanje',
      createPr: 'Ustvari PR',
      openPr: 'Odpri PR',
      ghMissing: 'Namesti GitHub CLI (gh) in se prijavi za odpiranje PR-jev',
      agentShip: 'Prosi OpenAmer, naj odpre PR',
      agentShipPrompt:
        'Preglej trenutne spremembe, jih zabeleži z jasnim sporočilom po konvenciji commitov, potisni vejo in odpri zahtevek za poteg',
      newBranch: 'Nova veja',
      branchOffFrom: base => `Nova veja iz ${base}`,
      switchTo: branch => `Preklopi na ${branch}`,
      switchFailed: branch => `Ni bilo mogoče preklopiti na ${branch}`,
      worktrees: 'Delovna drevesa'
    }
  },
  updates: {
    stages: {
      idle: 'Pripravljam se …',
      prepare: 'Pripravljam se …',
      fetch: 'Prenašam …',
      pull: 'Skoraj smo …',
      pydeps: 'Zaključujem …',
      update: 'Posodabljam OpenAmer …',
      rebuild: 'Ponovno gradim namizno aplikacijo …',
      restart: 'Ponovno zaganjam OpenAmer …',
      done: 'Posodobitev končana',
      manual: 'Posodobi iz terminala',
      guiSkew: 'Posodobi namizno aplikacijo',
      error: 'Posodobitev je ustavljena'
    },
    checking: 'Iskanje posodobitev…',
    checkFailedTitle: 'Posodobitev ni bilo mogoče preveriti',
    tryAgain: 'Poskusi znova',
    notAvailableTitle: 'Posodobitev ni na voljo',
    unsupportedMessage: 'Ta različica OpenAmer se ne more posodobiti znotraj aplikacije.',
    connectionRetry: 'Preveri povezavo in poskusi znova.',
    latestBody: 'Uporabljaš najnovejšo različico.',
    latestBodyBackend: 'Zaledni sistem uporablja najnovejšo različico.',
    allSetTitle: 'Vse je pripravljeno',
    availableTitle: 'Na voljo je nova posodobitev',
    availableBody: 'Nova različica OpenAmer je pripravljena za namestitev.',
    availableTitleBackend: 'Na voljo je posodobitev zaledja',
    availableBodyBackend: 'Novejša različica povezanega zaledja OpenAmer je pripravljena za namestitev.',
    availableBodyNoChangelog:
      'Novejša različica je pripravljena. Opombe ob izdaji niso na voljo za to vrsto namestitve.',
    updateNow: 'Posodobi zdaj',
    maybeLater: 'Morda pozneje',
    moreChanges: count => `+ vključena je še ${count} ${count === 1 ? 'sprememba' : 'spremembe'}.`,
    manualTitle: 'Posodobi iz terminala',
    manualBody: 'OpenAmer si namestil iz ukazne vrstice, zato se posodobitve izvajajo tam. To prilepi v terminal:',
    manualPickedUp: 'OpenAmer bo novo različico prevzel ob naslednjem zagonu.',
    guiSkewTitle: 'Posodobi namizno aplikacijo',
    guiSkewBody:
      'Zaledje je bilo posodobljeno, paket te namizne aplikacije pa se ni spremenil. Posodobite ali znova namestite namizno aplikacijo OpenAmer (vaš AppImage / .deb / .rpm), da se ujema.',
    copy: 'Kopiraj',
    copied: 'Kopirano',
    done: 'Končano',
    applyingBody:
      'Posodabljalnik OpenAmer prevzame nadzor v svojem oknu in po končanju samodejno znova odpre OpenAmer. Med posodabljanjem OpenAmer ne odpirajte sami.',
    applyingBodyBackend:
      'Oddaljeno zaledje izvaja posodobitev in se bo znova zagnalo. OpenAmer se samodejno znova poveže, ko bo spet na voljo.',
    applyingClose: 'To okno se bo med posodobitvijo zaprlo, nato pa se OpenAmer sam znova odpre.',
    errorTitle: 'Posodobitev se ni dokončala',
    errorBody: 'Brez skrbi — nič ni bilo izgubljeno. Poskusite lahko znova.',
    notNow: 'Ne zdaj',
    applyStatus: {
      preparing: 'Posodabljanje zaledja…',
      pulling: 'Zaledje se posodablja…',
      restarting: 'Zaledje se znova zaganja za nalaganje posodobitve…',
      notAvailable: 'Posodobitev za to zaledje ni na voljo.',
      failed: 'Posodobitev zaledja ni uspela.',
      noReturn:
        'Zaledje ni znova postalo dosegljivo. Posodobitev morda ni bila dokončana — preverite gostitelja zaledja.'
    },
    appErrors: {
      updateLocked:
        'Posodobitev prekinjena: drugo okno OpenAmer ali terminal, v katerem teče openamer, zadržuje to namestitev odprto. Zaprite ga in poskusite znova.',
      updateFailed: 'Posodobitev se ni dokončala. Brez skrbi — nič ni bilo izgubljeno. Poskusite lahko znova.'
    }
  },
  install: {
    stageStates: {
      pending: 'V čakanju',
      running: 'Namestitev',
      succeeded: 'Končano',
      skipped: 'Preskočeno',
      failed: 'Neuspešno'
    },
    oneTimeTitle: 'OpenAmer je treba enkrat namestiti',
    unsupportedDesc: platform =>
      `Samodejna namestitev ob prvem zagonu na ${platform} še ni na voljo. Odprite Terminal in zaženite spodnji ukaz, nato znova zaženite to aplikacijo. Naslednji zagoni bodo ta korak preskočili.`,
    installCommand: 'Ukaz za namestitev',
    copyCommand: 'Kopiraj ukaz',
    viewDocs: 'Ogled dokumentacije za namestitev',
    installTo: 'Namestilo se bo v',
    retryAfterRun: 'Zagnal sem ga -- poskusi znova',
    setupChoiceTitle: 'Nastavite OpenAmer Desktop',
    setupChoiceDesc:
      'Povežite to aplikacijo z že delujočim prehodom OpenAmer ali namestite OpenAmer lokalno na tem računalniku.',
    connectExistingTitle: 'Poveži z obstoječim OpenAmer',
    connectExistingShort: 'Poveži obstoječe',
    connectExistingDesc:
      'Uporabite oddaljeno zaledje z žetonom seje ali prijavo v brskalniku. Lokalna namestitev se ne bo začela.',
    installLocalTitle: 'Namesti OpenAmer lokalno',
    installLocalDesc: 'Prenesite OpenAmer, ustvarite njegovo okolje Python in zaženite zaledje na tem računalniku.',
    localStartUnavailable:
      'Lokalne namestitve ni bilo mogoče začeti. Znova zaženite OpenAmer Desktop in poskusite znova.',
    remoteSetupTitle: 'Poveži se z obstoječim OpenAmer',
    remoteSetupDesc:
      'Vnesite URL prehoda. OpenAmer Desktop bo zaznal, ali potrebuje žeton ali prijavo prek brskalnika.',
    remoteUrlTitle: 'URL prehoda',
    remoteUrlDesc: 'Uporabite osnovni URL prehoda OpenAmer, vključno s https://, kadar je oddaljen.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Zaznavanje overjanja prehoda...',
    probeError: 'Tega OpenAmer prehoda ni mogoče doseči.',
    identityProvider: 'vaš ponudnik identitete',
    authTitle: 'Overjanje',
    authNeedsOauth: provider => `Prijavite se z ${provider}, preden preizkusite ta prehod.`,
    authSignedIn: 'Prijava v brskalniku je dokončana.',
    connected: 'Povezano',
    signIn: 'Prijavite se',
    signInWith: provider => `Prijavite se z ${provider}`,
    enterUrlFirst: 'Najprej vnesite URL prehoda.',
    signInIncomplete: 'Okno za prijavo se je zaprlo pred dokončanjem overjanja.',
    tokenTitle: 'Žeton seje',
    tokenDesc: 'Prilepite žeton seje iz datoteke .env oddaljenega prehoda.',
    pasteSessionToken: 'Prilepite žeton seje',
    incompleteSignInTest: 'Prijavite se pred preizkusom tega prehoda, zaščitenega z OAuth.',
    incompleteTokenTest: 'Pred preizkusom tega prehoda vnesite žeton seje.',
    testConnection: 'Preizkusi povezavo',
    testSucceeded: (baseUrl, version) => `Povezano z ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Uporabi in znova poveži',
    backToSetup: 'Nazaj',
    failedTitle: 'Namestitev ni uspela',
    settingUpTitle: 'Nastavljanje OpenAmer Agenta',
    finishingTitle: 'Zaključevanje',
    failedDesc:
      'Eden od korakov namestitve ni uspel. V sistemu Windows se to lahko zgodi, če deluje druga instanca OpenAmer CLI ali namizne aplikacije. Ustavite vse delujoče instance OpenAmer in poskusite znova. Za celoten zapis preverite podrobnosti spodaj ali dnevnik namizne aplikacije.',
    activeDesc:
      'To je enkratna nastavitev. Namestitveni program OpenAmer prenaša odvisnosti in nastavlja vaš računalnik. Naslednji zagoni bodo ta korak preskočili.',
    progress: (completed, total) => `Opravljenih ${completed} od ${total} korakov`,
    currentStage: stage => ` -- zdaj: ${stage}`,
    fetchingManifest: 'Pridobivanje manifesta namestitvenega programa...',
    error: 'Napaka',
    hideOutput: 'Skrij izpis namestitvenega programa',
    showOutput: 'Prikaži izpis namestitvenega programa',
    lines: count => `${count} ${count === 1 ? 'vrstica' : 'vrstice'}`,
    noOutput: 'Še ni izpisa.',
    cancelling: 'Preklicujem...',
    cancelInstall: 'Prekliči namestitev',
    transcriptSaved: 'Celoten zapis shranjen v',
    copiedOutput: 'Kopirano!',
    copyOutput: 'Kopiraj izhod',
    reloadRetry: 'Ponovno naloži in poskusi znova'
  },
  onboarding: {
    headerTitle: 'Nastavimo OpenAmer Agent',
    headerDesc: 'Povežite ponudnika modelov za začetek klepeta. Večina možnosti zahteva en klik.',
    preparingInstall: 'OpenAmer dokončuje namestitev. Ob prvem zagonu to običajno traja manj kot minuto.',
    starting: 'OpenAmer se zaganja …',
    lookingUpProviders: 'Iskanje ponudnikov...',
    collapse: 'Strni',
    otherProviders: 'Drugi ponudniki',
    haveApiKey: 'Imam API ključ',
    chooseLater: 'Ponudnika izberem pozneje',
    recommended: 'Priporočeno',
    connected: 'Povezano',
    featuredPitch: 'Ena naročnina, 300+ vrhunskih modelov — priporočen način za uporabo OpenAmer',
    fireworksPitch: 'Neposredni API modela — vrhunski modeli, gostovani pri Fireworks',
    openRouterPitch: 'En ključ, stotine modelov — zanesljiva privzeta izbira',
    apiKeyOptions: {
      fireworks: {
        short: 'neposredni API modela',
        description: 'Neposreden dostop do modelov, ki jih gostuje Fireworks AI.'
      },
      openrouter: {
        short: 'en ključ, veliko modelov',
        description: 'Gosti stotine modelov za enim samim ključem. Dobra privzeta izbira za nove namestitve.'
      },
      openai: {
        short: 'Modeli razreda GPT',
        description: 'Neposreden dostop do modelov OpenAI.'
      },
      gemini: {
        short: 'Modeli Gemini',
        description: 'Neposreden dostop do modelov Google Gemini.'
      },
      xai: {
        short: 'Modeli Grok',
        description: 'Neposreden dostop do modelov xAI Grok.'
      },
      local: {
        short: 'lastno gostovanje',
        description:
          'Usmerite OpenAmer na lokalno ali lastno gosteno končno točko, združljivo z OpenAI (vLLM, llama.cpp, Ollama itd.).'
      }
    },
    backToSignIn: 'Nazaj na prijavo',
    getKey: 'Pridobite ključ',
    replaceCurrent: 'Zamenjaj trenutno vrednost',
    pasteApiKey: 'Prilepite ključ API',
    localApiKeyPlaceholder: 'Ključ API (neobvezno — samo če ga vaša končna točka zahteva)',
    couldNotSave: 'Poverilnice ni bilo mogoče shraniti.',
    connecting: 'Povezovanje',
    update: 'Posodobi',
    flowSubtitles: {
      pkce: 'Odpre brskalnik za prijavo in nato nadaljuje tukaj',
      device_code: 'Odpre stran za preverjanje v brskalniku — OpenAmer se poveže samodejno',
      external: 'Prijavite se enkrat v terminalu in se nato vrnite v klepet'
    },
    startingSignIn: provider => `Začenjam prijavo za ${provider}...`,
    verifyingCode: provider => `Preverjam vašo kodo z ${provider}...`,
    connectedProvider: provider => `${provider} je povezan`,
    connectedPicking: provider => `${provider} je povezan. Izbiram privzeti model...`,
    signInFailed: 'Prijava ni uspela. Poskusite znova.',
    pickDifferentProvider: 'Izberite drugega ponudnika',
    signInWith: provider => `Prijavite se z ${provider}`,
    openedBrowser: provider => `Odprli smo ${provider} v vašem brskalniku.`,
    authorizeThere: 'Tam pooblastite OpenAmer.',
    copyAuthCode: 'Kopirajte avtorizacijsko kodo in jo prilepite spodaj.',
    pasteAuthCode: 'Prilepite avtorizacijsko kodo',
    reopenAuthPage: 'Ponovno odprite stran za pooblastitev',
    autoBrowser: provider =>
      `Odprli smo ${provider} v vašem brskalniku. Tam pooblastite OpenAmer in povezava bo vzpostavljena samodejno — ničesar ni treba kopirati ali prilepiti.`,
    reopenSignInPage: 'Ponovno odprite stran za prijavo',
    waitingAuthorize: 'Čakam na vašo pooblastitev...',
    externalPending: provider =>
      `${provider} se prijavi prek lastnega CLI. Zaženite ta ukaz v terminalu, nato se vrnite in izberite »Prijavil sem se«:`,
    signedIn: 'Prijavljen sem',
    deviceCodeOpened: provider => `Odprli smo ${provider} v vašem brisalniku. Vnesite to kodo tja:`,
    reopenVerification: 'Ponovno odpri stran za preverjanje',
    copy: 'Kopiraj',
    defaultModel: 'Privzobani model',
    freeTier: 'Brezplačni načrt',
    pro: 'Profesionalno',
    free: 'Brezplačno',
    price: (input, output) => `${input} vhod / ${output} izhod na Mtok`,
    change: 'Spremeni',
    startChatting: 'Začni',
    docs: provider => `${provider} dokumentacija`
  },
  modelPicker: {
    title: 'Preklopi model',
    current: 'trenutno:',
    unknown: '(neznano)',
    search: 'Filtriraj ponudnike in modele...',
    noModels: 'Modeli niso bili najdeni.',
    addProvider: 'Dodaj ponudnika',
    loadFailed: 'Modelov ni bilo mogoče naložiti',
    noAuthenticatedProviders: 'Ni avtenticiranih ponudnikov.',
    pro: 'Profesionalno',
    proNeedsSubscription: 'Za Pro modele je potrebna plačljiva naročnina na OpenAmer.',
    free: 'Brezplačno',
    freeTier: 'Brezplačni načrt',
    priceTitle: 'Cena vhoda / izhoda na milijon žetonov',
    wasPrice: 'je bil'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Išči modele',
    noAuthenticatedProviders: 'Ni overjenih ponudnikov.',
    addProvider: 'Dodaj ponudnika…'
  },
  shell: {
    windowControls: 'Krmilniki okna',
    paneControls: 'Krmilniki podokna',
    appControls: 'Krmilniki aplikacije',
    modelMenu: {
      search: 'Išči modele',
      noModels: 'Ni najdenih modelov',
      editModels: 'Uredi modele…',
      refreshModels: 'Osveži modele',
      fast: 'Hitro'
    },
    modelOptions: {
      noOptions: 'Ni možnosti za ta model',
      options: 'Možnosti',
      thinking: 'Razmišljanje',
      fast: 'Hitro',
      effort: 'Napor',
      minimal: 'Minimalno',
      low: 'Nizko',
      medium: 'Srednje',
      high: 'Visoko',
      xhigh: 'Zelo visoko',
      max: 'Največ',
      ultra: 'Ultra',
      updateFailed: 'Posodobitev možnosti modela ni uspela',
      fastFailed: 'Posodobitev hitrega načina ni uspela'
    },
    gatewayMenu: {
      gateway: 'Prehod',
      connected: 'Povezano',
      connecting: 'Povezovanje',
      offline: 'Brez povezave',
      inferenceReady: 'Sklepanje je pripravljeno',
      inferenceNotReady: 'Sklepanje ni pripravljeno',
      checkingInference: 'Preverjanje sklepanja',
      disconnected: 'Ni povezano',
      openSystem: 'Odpri sistemsko ploščo',
      connection: label => `Povezava: ${label}`,
      recentActivity: 'Zadnja aktivnost',
      viewAllLogs: 'Prikaži vse dnevnike →',
      messagingPlatforms: 'Platforme za sporočanje'
    },
    approvalMode: {
      title: 'Način odobritve',
      ariaLabel: mode => `Način odobritve: ${mode}`,
      manual: 'Ročno',
      manualDescription: 'Vprašaj pred dejanji, ki zahtevajo odobritev',
      smart: 'Pametno',
      smartDescription: 'Samodejno oceni dejanja in vprašaj, ko je potrebno',
      off: 'Izklopljeno',
      offDescription: 'Deluj brez pozivov za odobritev'
    },
    statusbar: {
      unknown: 'neznano',
      restart: 'znova zaženi',
      update: 'posodobi',
      updateInProgress: 'Posodobitev poteka',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'potrditev' : 'potrditve'} za ${branch}`,
      desktopVersion: version => `OpenAmer Namizje v${version}`,
      backendVersion: version => `Zaledje v${version}`,
      clientLabel: version => `odjemalec v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Oddaljeno: ${host}`,
      connectionCloud: host => `Oblak: ${host}`,
      connectionCloudTooltip: host => `Povezano z OpenAmer v oblaku na ${host} · kliknite za upravljanje`,
      connectionSshTooltip: host => `Povezano prek SSH z ${host} · kliknite za upravljanje`,
      connectionRemoteTooltip: host => `Povezano z oddaljenim zaledjem ${host} · kliknite za upravljanje`,
      backendLabel: version => `zaledje v${version}`,
      commit: sha => `potrditev ${sha}`,
      branch: branch => `veja ${branch}`,
      closeCommandCenter: 'Zapri ukazno središče',
      openCommandCenter: 'Odpri ukazno središče',
      showTerminal: 'Prikaži terminal',
      hideTerminal: 'Skrij terminal',
      gateway: 'Prehod',
      gatewayReady: 'pripravljeno',
      gatewayNeedsSetup: 'potrebna nastavitev',
      gatewayChecking: 'preverjanje',
      gatewayConnecting: 'povezovanje',
      gatewayOffline: 'brez povezave',
      gatewayRestarting: 'ponovni zagon…',
      gatewayTitle: 'Status OpenAmer vhoda za inferenco',
      agents: 'Agenti',
      closeAgents: 'Zapri agente',
      openAgents: 'Odpri agente',
      subagents: count => `${count} ${count === 1 ? 'podagent' : 'podagenti'}`,
      failed: count => `${count} napaka`,
      running: count => `${count} teče`,
      cron: 'Cron',
      openCron: 'Odpri cron naloge',
      webhooks: 'Webhooki',
      openWebhooks: 'Odpri webhooke',
      starmap: 'Graf pomnilnika',
      openStarmap: 'Odpri graf pomnilnika',
      turnRunning: 'Teče',
      currentTurnElapsed: 'Preteklo trenutnega zapisa',
      contextUsage: 'Uporaba konteksta',
      contextUsagePanel: {
        categories: {
          conversation: 'Pogovor',
          mcp: 'MCP',
          memory: 'Pomnilnik',
          rules: 'Pravila',
          skills: 'Veščine',
          subagent_definitions: 'Definicije podagentov',
          system_prompt: 'Sistemski poziv',
          tool_definitions: 'Definicije orodij'
        },
        empty: 'Ni še podatkov o kontekstu',
        loading: 'Nalaganje razčlenitve…',
        percentFull: percent => `${percent}% Polno`,
        title: 'Uporaba konteksta',
        tokenSummary: (used, max) => `${used} / ${max} žetonov`
      },
      openContextUsage: 'Odpri razčlenitev uporabe konteksta',
      session: 'Seja',
      runtimeSessionElapsed: 'Pretečeni čas izvajanja seje',
      yoloOn:
        'YOLO vklopljen — samodejno odobravanje nevarnih ukazov. Kliknite za izklop. Shift+klik preklopi globalno.',
      yoloOff: 'YOLO izklopljen — kliknite za samodejno odobravanje nevarnih ukazov. Shift+klik preklopi globalno.',
      modelNone: 'brez',
      noModel: 'brez modela',
      switchModel: 'Preklopi model',
      openModelPicker: 'Odpri izbirnik modelov',
      modelPinned: 'vaša pripeta izbira; novi klepeti uporabijo to namesto privzete nastavitve',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Desna stranska vrstica',
    panelsAria: 'Plošče desne stranske vrstice',
    files: 'Datotečni sistem',
    terminal: 'Terminal',
    noFolderSelected: 'Ni izbrane mape',
    changeCwdTitle: 'Spremeni delovni imenik',
    remotePickerTitle: 'Izberi oddaljeno mapo',
    remotePickerDescription: 'Brskaj po mapah na povezanem zaledju.',
    remotePickerSelect: 'Izberi mapo',
    folderTip: cwd => `${cwd} — klikni za spremembo mape`,
    openFolder: 'Odpri mapo',
    refreshTree: 'Osveži drevo',
    collapseAll: 'Strni vse mape',
    previewUnavailable: 'Predogled ni na voljo',
    couldNotPreview: path => `Predogled ${path} ni mogoč`,
    noProjectTitle: 'Ni projekta',
    noProjectBody: 'Odprite projekt, da boste lahko brskali po njegovih datotekah in pregledali spremembe.',
    noProjectOpen: 'Ni odprtega projekta',
    noDiffs: 'Ni razlik',
    unreadableTitle: 'Ni mogoče prebrati',
    unreadableBody: error => `Te mape ni mogoče prebrati (${error}).`,
    emptyTitle: 'Prazno',
    emptyBody: 'Ta mapa je prazna.',
    treeErrorTitle: 'Napaka drevesa',
    treeErrorBody: 'Drevo datotek je pri izrisu te mape zaznalo napako.',
    tryAgain: 'Poskusite znova',
    loadingTree: 'Nalaganje drevesa datotek',
    loadingFiles: 'Nalaganje datotek',
    terminalHide: 'Skrij terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Nov terminal',
    terminalCloseOthers: 'Zapri ostale',
    terminalCloseAll: 'Zapri vse',
    addToChat: 'Dodaj v klepet'
  },
  preview: {
    tab: 'Predogled',
    closeTab: label => `Zapri ${label}`,
    closeOthers: 'Zapri druge',
    closeToRight: 'Zapri na desni',
    closeAll: 'Zapri vse',
    closePane: 'Zapri podokno predogleda',
    loading: 'Nalaganje predogleda',
    unavailable: 'Predogled ni na voljo',
    opening: 'Odpiranje ...',
    hide: 'Skrij',
    openPreview: 'Odpri predogled',
    openInBrowser: 'Odpri v brskalniku',
    linkHint: '⌘/Ctrl-klik za podokno predogleda',
    sourceLineTitle: 'Klikni za izbiro · shift-klik za razširitev · povleci v sestavljalnik',
    source: 'VIR',
    renderedPreview: 'PREDOGLED',
    diff: 'RAZLIKA',
    unknownSize: 'neznana velikost',
    binaryTitle: 'To je videti kot binarna datoteka',
    binaryBody: label => `Predogled ${label} lahko prikaže neberljivo besedilo.`,
    largeTitle: 'Ta datoteka je velika',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer bo prikazal samo prvih 512 KB.`,
    previewAnyway: 'Vseeno predogledaj',
    truncated: 'Prikaz prvih 512 KB.',
    noInlineTitle: 'Brez vstavljenega predogleda',
    noInlineBody: mimeType => `${mimeType || 'This file type'} še vedno lahko dodate kot kontekst.`,
    edit: 'Uredi',
    editing: 'Urejanje',
    unsavedChanges: 'Neshranjene spremembe',
    saveFailed: message => `Shranjevanje ni bilo mogoče: ${message}`,
    diskChangedTitle: 'Datoteka na disku se je spremenila',
    diskChangedBody:
      'Ta datoteka se je spremenila od odprtja. Prepišite jo s svojo različico ali zavrnite ureditev in ponovno naložite?',
    overwrite: 'Prepiši',
    discardReload: 'Zavrni in ponovno naloži',
    console: {
      deselect: 'Odvaljaj vnos',
      select: 'Izberi vnos',
      copyFailed: 'Izpis konzole ni bil kopiran',
      copyEntry: 'Kopiraj ta vnos',
      sendEntry: 'Pošlji ta vnos v klepet',
      messages: count => `${count} sporočil konzole`,
      resize: ' Printerska velikost konzole za predogled',
      title: 'Konzola za predogled',
      selected: count => `${count} izbrano`,
      sendToChat: 'Pošlji v klepet',
      copySelected: 'Kopiraj izbrano v odložnik',
      copyAll: 'Kopiraj vse v odložnik',
      copy: 'Kopiraj',
      clear: 'Počisti',
      empty: 'Ni še sporočil konzole.',
      promptHeader: 'Predogledna konzola:',
      sentTitle: 'Poslano v klepet',
      sentMessage: count => `${count} vnos dnevnika${count === 1 ? 'y' : 'ies'} dodan v urejevalnik`
    },
    web: {
      appFailedToBoot: 'Predogledna aplikacija se ni zagnala',
      serverNotFound: 'Strežnik ni najden',
      failedToLoad: 'Predogled se ni naložil',
      tryAgain: 'Poskusi znova',
      restarting: 'OpenAmer se znova zaganja...',
      askRestart: 'Prosi OpenAmer, naj znova zažene strežnik',
      lookingRestart: taskId => `OpenAmer išče predogledni strežnik za ponovni zagon (${taskId})`,
      restartingTitle: 'Ponovno zaganja predogledni strežnik',
      restartingMessage: 'OpenAmer dela v ozadju. Za napredek opazuj predogledno konzolo.',
      startRestartFailed: message => `Ponovnega zagona strežnika ni bilo mogoče začeti: ${message}`,
      restartFailed: 'Ponovni zagon strežnika ni uspel',
      hideConsole: 'Skrij predogledno konzolo',
      showConsole: 'Pokaži predogledno konzolo',
      hideDevTools: 'Skrij predogledne DevTools',
      openDevTools: 'Odpri predogledne DevTools',
      finishedRestarting: message =>
        `OpenAmer je končal ponovni zagon predoglednega strežnika${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ponovni zagon strežnika ni uspel: ${message}`,
      unknownError: 'neznana napaka',
      restartedTitle: 'Predogledni strežnik je bil ponovno zagnan',
      reloadingNow: 'Predogled se ponovno nalaga.',
      restartFailedTitle: 'Ponovni zagon predogleda ni uspel',
      restartFailedMessage: 'OpenAmer ni mogel znova zagnati strežnika.',
      stillWorking:
        'OpenAmer še vedno deluje, vendar rezultat ponovnega zagona še ni prispel. Ukaz strežnika se morda izvaja v ospredju.',
      workspaceReloading: 'Delovni prostor se je spremenil, predogled se ponovno nalaga',
      fileChanged: url => `Datoteka se je spremenila, predogled se ponovno nalaga: ${url}`,
      filesChanged: (count, url) => `${count} sprememb datotek, predogled se ponovno nalaga: ${url}`,
      watchFailed: message => `Ni bilo mogoče spremljati datoteke predogleda: ${message}`,
      moduleMimeDescription:
        'Skripti modulov se strežejo z napačnim tipom MIME. To običajno pomeni, da statični strežnik datotek streže aplikacijo Vite/React namesto razvojnega strežnika projekta.',
      loadFailedConsole: (code, message) => `Nalaganje ni uspelo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Do strani predogleda ni bilo mogoče dostopati.',
      openTarget: url => `Odpri ${url}`,
      fallbackTitle: 'Predogled'
    }
  },
  zones: {
    showHeader: 'Pokaži glavo',
    hideHeader: 'Skrij glavo',
    minimize: 'Minimiziraj',
    restore: 'Obnovi',
    closeRunningTitle: 'Zapreti dejavni zavihek?',
    closeRunningBody:
      'Ta klepet še vedno deluje (ali čaka na vaš vnos). Zaprtje zavihka ga skrije – seja ohrani napredek in jo lahko znova odprete v stranski vrstici.',
    closeRunningConfirm: 'Zapri zavihek',
    closeOthers: 'Zapri druge',
    closeToRight: 'Zapri zavihke na desni',
    closeAll: 'Zapri vse',
    newSessionTab: 'Nov zavihek seje',
    split: dir => `Razdeli ${dir}`,
    move: dir => `Premakni ${dir}`,
    dirUp: 'gor',
    dirDown: 'dol',
    dirLeft: 'levo',
    dirRight: 'desno',
    pluginDisabled: pluginId => `Vtičnik "${pluginId}" je onemogočen`,
    pluginDisabledBody: 'Znova ga omogočite v Nastavitve → Vtičniki, da vrnete podokno.',
    missingPane: paneId => `manjka podokno: ${paneId}`,
    editTitle: 'Postavitve',
    editHint: 'Izberite postavitev ali povlecite podokna med območji. Z desnim klikom na območje ga razdelite.',
    reset: 'Ponastavi',
    templates: 'Predloge',
    custom: 'Po meri',
    newGridLayout: 'Nova mrežna postavitev',
    saveCurrentAs: 'Shrani trenutno razporeditev kot predlogo',
    nameLayoutPlaceholder: 'Poimenujte to postavitev…',
    deletePreset: name => `Izbriši ${name}`,
    zoneEditorTitle: 'Urejevalnik območij',
    editorHintPre: 'kliknite za razdelitev · ',
    editorHintPost:
      ' preobrne črto · povlecite čez območja za združitev · povlecite skupne robove za spremembo velikosti',
    templateColumns: 'Stolpci',
    templateRows: 'Vrstice',
    templateGrid: 'Mreža',
    templatePriority: 'Prednost',
    zoneTag: index => `cona ${index}`,
    mergeZones: count => `Združi ${count} območij`,
    customZoneName: count => `Prilagojeno območje ${count}`,
    layoutNamePlaceholder: fallback => `Ime postavitve (${fallback})`,
    saveApply: 'Shrani in uporabi',
    notExpressible: 'ta razporeditev se prepleta (vetrnica) — še ni mogoče izraziti z gnezdenimi razdelitvami',
    zoneCount: count => `${count} con`
  },
  assistant: {
    thread: {
      loadingSession: 'Nalaganje seje',
      showEarlier: 'Pokaži prejšnja sporočila',
      loadingResponse: 'OpenAmer nalaga odgovor',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Razmišljanje',
      today: time => `Danes, ${time}`,
      yesterday: time => `Včeraj, ${time}`,
      copy: 'Kopiraj',
      refresh: 'Osveži',
      moreActions: 'Več dejanj',
      branchNewChat: 'Razveji v novem klepetu',
      dismissError: 'Zapri napako',
      readAloudFailed: 'Branje na glas ni uspelo',
      preparingAudio: 'Pripravljanje zvoka...',
      stopReading: 'Ustavi branje',
      readAloud: 'Preberi na glas',
      editMessage: 'Uredi sporočilo',
      expandMessage: 'Razširi sporočilo',
      scrollToBottom: 'Pomakni se na dno',
      stop: 'Ustavi',
      restorePrevious: 'Obnovi prejšnjo kontrolno točko',
      restoreCheckpoint: 'Obnovi kontrolno točko',
      restoreFromHere: 'Obnovi kontrolno točko — znova zaženi od tega poziva',
      restoreTitle: 'Obnovi na to kontrolno točko?',
      restoreBody: 'Vse za tem pozivom se odstrani iz pogovora in poziv se znova zažene od tu.',
      restoreConfirm: 'Obnovi in znova zaženi',
      restoreNext: 'Obnovi naslednjo kontrolno točko',
      goForward: 'Pojdi naprej',
      sendEdited: 'Pošlji urejeno sporočilo',
      attachingFile: 'Prilaganje…'
    },
    approval: {
      gatewayDisconnected: 'Prehod OpenAmer ni povezan',
      sendFailed: 'Ni bilo mogoče poslati odgovora za odobritev',
      run: 'Zaženi',
      command: 'Ukaz',
      moreOptions: 'Več možnosti odobritve',
      allowSession: 'Dovoli v tej seji',
      alwaysAllowMenu: 'Vedno dovoli…',
      jumpToApproval: 'Potrebna odobritev',
      reject: 'Zavrni',
      alwaysTitle: 'Vedno dovoli ta ukaz?',
      alwaysDescription: pattern =>
        `To doda vzorec “${pattern}” na vaš trajni seznam dovoljenih (~/.openamer/config.yaml). OpenAmer ne bo več vprašal za takšne ukaze — v tej seji ali kateri koli prihodnji.`,
      alwaysAllow: 'Vedno dovoli'
    },
    clarify: {
      notReady: 'Zahteva za pojasnilo še ni pripravljena',
      gatewayDisconnected: 'Prehod OpenAmer ni povezan',
      sendFailed: 'Ni bilo mogoče poslati odgovora za pojasnilo',
      loadingQuestion: 'Nalaganje vprašanja…',
      other: 'Drugo (vnesite odgovor)',
      placeholder: 'Vnesite odgovor…',
      skip: 'Preskoči',
      skipped: 'Preskočeno',
      continueLabel: 'Nadaljuj',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Pripravi osnutek tega odgovora kot nadaljnje sporočilo',
      lateAnswerHint:
        'To pozivno sporočilo ne čaka več. Izberite možnost, da ga pripravite kot osnutek nadaljnjega sporočila.'
    },
    tool: {
      code: 'Koda',
      copyCode: 'Kopiraj kodo',
      renderingImage: 'Upodabljanje slike',
      copyOutput: 'Kopiraj izhod',
      copyCommand: 'Kopiraj ukaz',
      copyContent: 'Kopiraj vsebino',
      copyUrl: 'Kopiraj URL',
      copyResults: 'Kopiraj rezultate',
      copyQuery: 'Kopiraj poizvedbo',
      copyFile: 'Kopiraj datoteko',
      copyPath: 'Kopiraj pot',
      outputAlt: 'Izhod orodja',
      rawResponse: 'Surov odziv',
      copyActivity: 'Kopiraj dejavnost',
      recoveredOne: 'Obnovljeno po 1 neuspešnem koraku',
      recoveredMany: count => `Obnovljeno po ${count} neuspešnih korakih`,
      failedOne: '1 korak ni uspel',
      failedMany: count => `Neuspešnih korakov: ${count}`,
      statusRunning: 'Izvajanje',
      statusError: 'Napaka',
      statusRecovered: 'Obnovljeno',
      statusDone: 'Končano',
      actions: {
        read: 'Prebrano',
        reading: 'Branje',
        opened: 'Odprto',
        opening: 'Odpiranje',
        failedToOpen: 'Odpiranje ni uspelo',
        searched: 'Preiskano',
        searching: 'Iskanje',
        ran: 'Zagnano',
        running: 'Izvajanje',
        ranCode: 'Zagnana koda',
        runningCode: 'Skriptiranje'
      },
      prefixes: {
        browser: 'Brskalnik',
        web: 'Splet'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Izvajanje ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Izvajanje ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kliknjen element strani',
          pending: 'Klik elementa strani',
          pendingAction: 'Klik'
        },
        browser_fill: {
          done: 'Napolnjeno polje obrazca',
          pending: 'Polnjenje polja obrazca',
          pendingAction: 'Polnjenje'
        },
        browser_navigate: {
          done: 'Odprta stran',
          pending: 'Odpiranje strani',
          pendingAction: 'Odpiranje'
        },
        browser_snapshot: {
          done: 'Zajet posnetek strani',
          pending: 'Zajemanje posnetka strani',
          pendingAction: 'Zajemanje'
        },
        browser_take_screenshot: {
          done: 'Zajet posnetek zaslona',
          pending: 'Zajemanje posnetka zaslona',
          pendingAction: 'Zajemanje'
        },
        browser_type: {
          done: 'Vtipkano na strani',
          pending: 'Tipkanje na strani',
          pendingAction: 'Tipkanje'
        },
        clarify: {
          done: 'Postavljeno vprašanje',
          pending: 'Postavljanje vprašanja',
          pendingAction: 'Spraševanje'
        },
        cronjob: {
          done: 'Cron opravilo',
          pending: 'Razporejanje Cron opravila',
          pendingAction: 'Razporejanje'
        },
        edit_file: {
          done: 'Urejena datoteka',
          pending: 'Urejanje datoteke',
          pendingAction: 'Urejanje'
        },
        execute_code: {
          done: 'Koda izvedena',
          pending: 'Skriptiranje',
          pendingAction: 'Skriptiranje'
        },
        image_generate: {
          done: 'Slika ustvarjena',
          pending: 'Ustvarjanje slike',
          pendingAction: 'Ustvarjanje'
        },
        list_files: {
          done: 'Naštete datoteke',
          pending: 'Naštevanje datotek',
          pendingAction: 'Naštevanje'
        },
        patch: {
          done: 'Datoteka zakrpana',
          pending: 'Krpanje datoteke',
          pendingAction: 'Krpanje'
        },
        read_file: {
          done: 'Datoteka prebrana',
          pending: 'Branje datoteke',
          pendingAction: 'Branje'
        },
        search_files: {
          done: 'Preiskane datoteke',
          pending: 'Iskanje datotek',
          pendingAction: 'Iskanje'
        },
        session_search_recall: {
          done: 'Preiskana zgodovina seje',
          pending: 'Iskanje po zgodovini seje',
          pendingAction: 'Iskanje'
        },
        terminal: {
          done: 'Ukaz izveden',
          pending: 'Izvajanje ukaza',
          pendingAction: 'Izvajanje'
        },
        todo: {
          done: 'Opravila posodobljena',
          pending: 'Posodabljanje opravil',
          pendingAction: 'Posodabljanje'
        },
        vision_analyze: {
          done: 'Slika analizirana',
          pending: 'Analiziranje slike',
          pendingAction: 'Analiziranje'
        },
        web_extract: {
          done: 'Spletna stran prebrana',
          pending: 'Branje spletne strani',
          pendingAction: 'Branje'
        },
        web_search: {
          done: 'Splet preiskan',
          pending: 'Iskanje po spletu',
          pendingAction: 'Iskanje'
        },
        write_file: {
          done: 'Datoteka urejena',
          pending: 'Urejanje datoteke',
          pendingAction: 'Urejanje'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Prehod OpenAmer ni povezan',
    sudoSendFailed: 'Gesla sudo ni bilo mogoče poslati',
    secretSendFailed: 'Skrivnosti ni bilo mogoče poslati',
    sudoTitle: 'Skrbniško geslo',
    sudoDesc:
      'OpenAmer potrebuje vaše geslo sudo za izvajanje privilegiranega ukaza. Poslano bo samo vašemu lokalnemu agentu.',
    sudoPlaceholder: 'geslo sudo',
    secretTitle: 'Skrivnost je obvezna',
    secretDesc: 'OpenAmer za nadaljevanje potrebuje poverilnico.',
    secretPlaceholder: 'vrednost skrivnosti'
  },
  desktop: {
    audioReadFailed: 'Ni bilo mogoče prebrati posnetega zvoka',
    sessionUnavailable: 'Seja ni na voljo',
    createSessionFailed: 'Nove seje ni bilo mogoče ustvariti',
    promptFailed: 'Poziv ni uspel',
    providerCredentialRequired: 'Pred pošiljanjem prvega sporočila dodajte poverilnico ponudnika.',
    emptySlashCommand: 'prazen ukaz s poševnico',
    desktopCommands: 'Namizni ukazi',
    skillCommandsAvailable: count => `${count} ukazov veščin je na voljo.`,
    warningLine: message => `opozorilo: ${message}`,
    yoloArmed: 'YOLO je aktiviran za ta klepet',
    yoloOff: 'YOLO izklopljen',
    yoloSystem: active => `YOLO ${active ? 'vklopljeno' : 'izklopljeno'} za to sejo`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO ni bilo mogoče preklopiti',
    profileStatus: current =>
      `Profil: ${current}. Za začetek klepeta v drugem profilu uporabite /profile <name> ali izbirnik "Nova seja".`,
    unknownProfile: 'Neznan profil',
    noProfileNamed: (target, available) => `Ni profila z imenom "${target}". Na voljo: ${available}`,
    newChatsProfile: name => `Novi klepeti bodo uporabljali profil ${name}.`,
    setProfileFailed: 'Profila ni bilo mogoče nastaviti',
    sttDisabled: 'Pretvorba govora v besedilo je v nastavitvah izklopljena.',
    stopFailed: 'Ustavitev ni uspela',
    regenerateFailed: 'Ponovno ustvarjanje ni uspelo',
    editFailed: 'Urejanje ni uspelo',
    resumeFailed: 'Nadaljevanje ni uspelo',
    resumeStrandedTitle: 'Te seje ni bilo mogoče naložiti',
    resumeStrandedBody:
      'Povezava s to sejo ni uspela in samodejno ponavljanje je prenehalo. Preverite, ali je prehod zagnan, nato poskusite znova.',
    resumeRetry: 'Poskusi znova',
    nothingToBranch: 'Ni česa razvejati',
    branchNeedsChat: 'Začnite ali nadaljujte klepet, preden razvejate.',
    sessionBusy: 'Seja je zasedena',
    branchStopCurrent: 'Ustavite trenutni krog, preden razvejate ta klepet.',
    branchNoText: 'To sporočilo nima besedila za razvejanje.',
    branchTitle: n => `Osnutek: Veja #${n}`,
    branchFailed: 'Razvejanje ni uspelo',
    deleteFailed: 'Brisanje ni uspelo',
    archived: 'Arhivirano',
    archiveFailed: 'Arhiviranje ni uspelo',
    cwdChangeFailed: 'Sprememba delovne mape ni uspela',
    cwdStagedTitle: 'Delovna mapa je pripravljena',
    cwdStagedMessage: 'Znova zaženite namizni backend, da uveljavite spremembe delovne mape za to aktivno sejo.',
    modelSwitchFailed: 'Preklop modela ni uspel',
    sessionExported: 'Seja izvožena',
    sessionExportFailed: 'Seje ni bilo mogoče izvoziti',
    imageSaved: 'Slika shranjena',
    downloadStarted: 'Prenos se je začel',
    restartToUseSaveImage: 'Znova zaženite OpenAmer Desktop, da uporabite Shrani sliko.',
    restartToSaveImages: 'Znova zaženite OpenAmer Desktop za shranjevanje slik',
    imageDownloadFailed: 'Prenos slike ni uspel',
    openImage: 'Odpri sliko',
    downloadImage: 'Prenesi sliko',
    savingImage: 'Shranjevanje slike',
    imagePreviewFailed: 'Predogled slike ni uspel',
    imageAttach: 'Prilaganje slike',
    imageWriteFailed: 'Slike ni bilo mogoče zapisati na disk.',
    imageAttachFailed: 'Prilaganje slike ni uspelo',
    attachImages: 'Priloži slike',
    clipboard: 'Odložišče',
    noClipboardImage: 'V odložišču ni slike',
    clipboardPasteFailed: 'Lepljenje iz odložišča ni uspelo',
    dropFiles: 'Spusti datoteke',
    handoff: {
      pickPlatform: 'Izberi cilj',
      success: platform => `Predano v ${platform}. Tukaj lahko nadaljujete kadar koli.`,
      systemNote: platform => `↻ Predano v ${platform} — tukaj lahko nadaljujete kadar koli.`,
      failed: error => `Predaja ni uspela: ${error}`,
      timedOut: 'Čakanje na prehod je poteklo. Ali je `openamer gateway` zagnan?'
    }
  },
  errors: {
    genericFailure: 'Nekaj je šlo narobe',
    boundaryTitle: 'V vmesniku se je nekaj zlomilo',
    boundaryDesc: 'Pogled je naletel na nepričakovano napako. Vaši pogovori in nastavitve so varni.',
    reloadWindow: 'Ponovno naloži okno',
    openLogs: 'Odpri dnevnike'
  },
  ui: {
    search: {
      clear: 'Počisti iskanje'
    },
    pagination: {
      label: 'paginacija',
      previous: 'Prejšnja',
      previousAria: 'Pojdi na prejšnjo stran',
      next: 'Naslednja',
      nextAria: 'Pojdi na naslednjo stran'
    },
    sidebar: {
      title: 'Stranska vrstica',
      description: 'Prikaže mobilno stransko vrstico.',
      toggle: 'Preklopi stransko vrstico'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent je pripravljen.',
          'Kaj gradimo danes?',
          'Začni kjerkoli.',
          'Tvoje delovno okolje, le en poziv stran.',
          'Pripravljen, ko si.'
        ],
        bodies: [
          'Postavite vprašanje, prilepite napako ali me usmerite na repozitorij. Lahko berem kodo, izvajam orodja in vam pomagam izstaviti.',
          'Opišite nalogo z lastnimi besedami. Izberem prave orodje, pojasnim načrt in se pred tveganimi koraki udeležim.',
          'Vnesite pot datoteke, sledi napake ali grobo idejo. Preučim, predlagam naslednje korake in ohranim obratljivost.',
          'Iščite v repozitoriju, urejajte datoteke, izvajajte teste, odpirajte PR-je. Povejte mi cilj in bom upravljal mehanizme.',
          'Vnesite nalogo, vprašanje ali izrezek. Zapomnim si sejo, citiram vire in se ustavim, če sem negotov.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ na čem delamo?',
          '*raztegne* pripravljen na kodiranje, nya',
          'mrrp! nova seansa odprta',
          'rep navzgor, pazje zaklenjene',
          'nyaaa~ openamer poročanje'
        ],
        bodies: [
          'prilepite datoteko, ukrepajte na napako ali mi posredujte repozitorij. Vpadam na neuspelo testiranje in pustim čiste razlike, nyan~',
          'opravite nalogo. Popravim, testiram in se navijam nad vaš PR. Previdno - izrežem neuporabljene uvoze!',
          'daj mi cilj in ga bom sledil po kodi. Berem, urejam, izvajam - vse z tresčnim repom.',
          'prilepite napako ali načrt. Odpravljam napake, kot lovim: tiho, temeljito, občasno z zoomom.',
          'povejte besedo in preberem vaše datoteke, izvedem teste in se zložim v vašo vejo z urejenim commitom.'
        ]
      },
      concise: {
        headlines: ['Pripravljen.', 'Čakam na vhod', 'Pojdi.', 'V pripravljenosti', 'Vaš potez'],
        bodies: [
          'Opišite nalogo. Zajam.',
          'Prilepite kodo, napake ali cilj. Kratki odgovori, hitri urejanja.',
          'Vprašajte. Preberem datoteke, izvedem teste, pošljem popravke. Brez zapolnjenja.',
          'En vrstica je dovolj. Razširim le, ko je pomembno.',
          'Ukaz, vprašanje ali pot datoteke. Obeščam preostalo.'
        ]
      },
      creative: {
        headlines: [
          'Prazen repozitorij, čakalni kazalec',
          'Svež platno, topel prevajalnik',
          'Napravi nekaj',
          'Nova datoteka, nove možnosti',
          'Muzej je popravljena'
        ],
        bodies: [
          'Kaj bomo gradili? Prilepite idejo, delno pokvarjeno funkcijo ali sanjo. Narišem jo v obliko.',
          'Dajte mi ogenj - funkcijo, refaktor, divji prototip - in ga bom pretvoril v kodo, ki jo lahko zaženete.',
          'Opišite stvar, ki še ne obstaja. Prinesem teste, datoteke in API-je v delujoči osnutek.',
          'Prinesite namen, ne specifikacijo. Lahko hitro prototipiramo, kasneje izboljšamo in prepišemo svet v robovih.',
          'Povejte, čem sledite. Premešam primere, prilagodim izrezke in pustim urejen commit.'
        ]
      },
      helpful: {
        headlines: [
          'Pripravljen, ko si',
          'Kako vam lahko pomagam danes?',
          'Začnimo',
          'Povejte mi, kaj potrebujete',
          'Živjo, tukaj je OpenAmer'
        ],
        bodies: [
          'Prosim me, da odprem repo, zaženem teste, popravim napako ali pripravim PR. Vodil bom skozi vse korake.',
          'Kažite mi datoteko, prilepite napako ali opišite, kaj gradite. Jaz bom prevzel ostalo.',
          'Poskusite: preglej moj diff, zaženi testno naročje ali razloži to funkcijo. Vprašajte karkoli o svoji kodi.',
          'Lahko urejam datoteke, izvajam ukaze, iščem po spletu in vam pomagam pri zapletenih napakah. Samo opišite nalogo.',
          'Za začetek delite pot do repa ali postavite vprašanje. Odgovori bodo jasni in povezani z datotekami, ki sem jih spremenil.'
        ]
      },
      hype: {
        headlines: [
          'POJMOOOO! PRIPRAVLENI ZA IZPUST!',
          'OPENAMER SPLETEN. LFG.',
          'Nova seja, neskončne zmage',
          'ABSOLUTNO OSREDOTOČEN',
          'Pripravljen. Tako pripravljen. Preveč pripravljen.'
        ],
        bodies: [
          'Prilepi to napako, tisti repo, tisto divjo idejo za funkcijo - SEM OSREDOTOČEN. Čisti diffi. Zeleni testi. TAKOJ.',
          'Vrzi nalogo in poglej, kako kuham. Prebrane datoteke, zaženi testi, odprti PR-ji - danes NE izgubljamo, prijatelj.',
          'Prinesi najhudjo napako, ki jo imaš. Prebral, popravil, pretestiral in commit-al bom, kot bi od tega odviselo moje življenje. POJMO.',
          'Opiši nalogo. Preletim skozi datoteke, pokalim napadelne teste in pustim commit, ki BO BOOM. Gremo, gremo, gremo.',
          'Majhna tipkarska napaka ali ogromen refactor - ni pomembno. Danes izpuščam čisto kodo. Nazovi nalogo in DELAJMO.'
        ]
      },
      kawaii: {
        headlines: [
          'živjooo! pripravljen pomoč! (^_^)',
          'openamer-chan je tukaj! <3',
          'kodirajmo skupaj!! :3',
          'čakam na tvojo željo~',
          'pripravljen in srečen! (>.<)'
        ],
        bodies: [
          'prilepi napako ali pot do datoteke in jo bom super nežno popravil. testi, diffi, PR-ji - vse z ekstra skrbjo! * sparkle*',
          'povej mi, kaj delaš! ljubim refactorje, majhne pomočnike in velike strašne repoje (>w<)',
          'vrzi napako, cilj ali celo mapo. vse uredim z veliko ljubezni in čistim sporočilom za commit!',
          'ena naloga naenkrat, urejeno! lahko zaženem teste, popravim datoteke in naredim, da se tvoj repo spet počuti prijetno <3',
          'reci živjo ali prilepi stack trace! nobena naloga ni previše majhna, noben repo preveč zapleten. razpletva bomo skupaj!'
        ]
      },
      noir: {
        headlines: [
          'Še en repo, še ena dežna noc',
          'Kursor utripa. Jaz prav tako.',
          'OpenAmer. Kodni detektiv.',
          'Tih noc, odprt prompt',
          'Noben primer ni previše majhen'
        ],
        bodies: [
          'Povejte mi, kaj je pokvarjeno. Prebral bom datoteke, poiskal sledi in do jutra pustil diff na mizi.',
          'Imate napako. Jaz imam potrpežljivost in terminal. Nazovite primer in delal bom, dokler ne priznajo.',
          'Prilepite stack trace, sumljivo datoteko, alibi. Berem med vrsticami in se vrnem z resnico.',
          'Vsaka napaka pusti sled. Dajte mi repo in namig - sledil bom, popravil in zaprl težavo.',
          'Tipkarska napaka, segfault, celotna gniljenja arhitektura - dajte mi ključe. Vrnil bom čiste teste.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodirati pomeni spraševati. Vprašajte.',
          'Utripajoč kursor, odprt um',
          'Začnite z enim vprašanjem',
          'Razmislite o kodi, nato govorite',
          'Neiziskan repo ni vreden za zagon'
        ],
        bodies: [
          'Kateri problem stoji pred vami? Opišite ga in bomo raziskali njegovo obliko, vzrok in rešitev.',
          'Vsaka napaka je prikrito vprašanje. Delite svoje; jaz bom prebral, razmisal in vrnil odgovor - ter popravek.',
          'Kaj si želite zgraditi ali razumeti? Razmisal bom iz prvih načel, uredil in preveril s testi.',
          'Opišite cilj, ki ga iščete. Sledil mu bom skozi datoteke, teste in dokumentacijo ter poročal o tem, kaj sem našel.',
          'Delite pot, uganko ali načelo. Sledil bom logiki, predlagal spremembo in utemeljil vsak popravek.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pripravljen na plovbo po repu',
          'OpenAmer na kormilu, arrr',
          'Kakšna je naloga, kapetan?',
          'Sidra gor, tipkovnica pripravljena',
          'Yo ho! Čakam na ukaze'
        ],
        bodies: [
          'Nazovite svoj plač - napako, funkcijo, preklet test - in bom šel v lov, moj drug. Diffi za plenjenje.',
          'Kažite mi na karte (kodo) in bom popravil grmado, odpaliл topove (teste) in dvignil čist PR.',
          'Prilepi napako ali načrt, ti morský pes. Navigiral bom skozi stack trace in prinesel zaklad: zelene teste.',
          'Povej mi, kje je X označil mesto. Berem, urejam in commit-am z disciplino prave posadke, arrr.',
          'Vrzi mi napako, pot do repa ali divjo idejo. Plenil bom dokumentacijo in se vrnil z delujočo kodo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Molim, kakšno nalogo prinašaš?',
          'Čuj! OpenAmer je pripravljen.',
          'Kakšne novice iz tvojega repozitorija?',
          'Oder je pripravljen, kazalka utripa.',
          'Reci, in ukrepal bom.'
        ],
        bodies: [
          'Izreci svojega hrošča, svojo datoteko, svoj utrujeni test, in popravil ga bom z roko učenjaka in poštenim diffom.',
          'Poimenuj kodo, ki te tare. Prebral jo bom, pregledal in ustvaril najbolj pošten in čist popravek.',
          'Predstavi svojo sled sklada ali svoje sanje. Prehodil bom datoteke, zagnal teste in poročal v najpreprostejših verzih.',
          'Opišite svoj namen, spoštovani gospod ali gospa. Vaše branching-e bom okrojil, žužnje pa izgnanal iz kraljestva.',
          'Ena vrstica namere zadošča. Berem, urejam, commit-am – in vašo zgodovino pustim brezmadežno.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, kaj je naloga?',
          'Valovi so čisti, pripravljen na kodiranje',
          "Hangin' ten na promptu",
          'Navdušen nad pomočjo, bro',
          'Pluma je visoka, kursor utripa'
        ],
        bodies: [
          'Vrzi datoteko, žužnja ali grozno stack trace – jaz bom to preplul. Čisti diff-i, zeleni testi, brez potopitev.',
          'Prilepi pot do repozitorija ali žužnja, ki te moti. Zaplavamo noter, popravimo, zaplavamo ven. Enostavno.',
          'Povej mi vibe: feature, refactor, hotfix. Zaženim teste, pošljem patch in vse ostane mellow, brah.',
          'Velik bug? Majhna tipkarska napaka? Cel rewrite? Samo pokaži. Jaz poskrbim za kodo; ti uživaj z rad commit-i.',
          'Naredi nalogo in že greva. Berem, urejam, testiram in pustim commit, ki je gladkejši od zore na plaži.'
        ]
      },
      teacher: {
        headlines: [
          'Urok se začne',
          'Kaj se bomo danes naučili?',
          'Pripravljen sem vas voditi skozi to',
          'Pridite z vprašanjem',
          'Začnimo z osnovami'
        ],
        bodies: [
          'Vprašajte o kateri koli datoteki, konceptu ali napaki. Razložil bom zakaj, ne samo kako popraviti, in pokazal praktičen primer.',
          'Prilepi kodo za pregled, bug za odpravljanje ali koncept za razčlenitev. Vodil bom korak za korakom.',
          'Delite težavo. Razdelil jo bom na dele, razložil vsakega in vas pustil sposobne, da naslednjo rešite sami.',
          'Kodo bova prebrala skupaj, našla koren težave in zgradila mentalni model, ki ga lahko naslednjič ponovite.',
          'Napišite temo ali prilepite izrezek. pričakujte razložka, prose diagrams in vaje.'
        ]
      },
      technical: {
        headlines: [
          'Shell nameščen. Čakam na vnos.',
          'Agent loop v mirovanju',
          'Pripravljen za dispatch',
          'Stdin odprt',
          'Orodja inicializirana'
        ],
        bodies: [
          'Navedite pot do repozitorija, neuspešen test ali stack trace. Orodja: fs, git, exec, search, patch, http.',
          'Pošljite prompt za sprožitev klicev orodij. Podpira urejanje več datotek, zagon testov, git operacije in pridobivanje podatkov s spleta.',
          'Vnesite nalogo. Načrtoval bom, poklical orodja, preveril izhod. Logi tečejo v vrstici; diff-i vrnjeni pred uporabo.',
          'Sprejema naraven jezik ali strukturirane ukaze. Tipičen potek: branje -> načrt -> patch -> test -> poročilo.',
          'filesystem, terminal, git, browser, search. Opišite spremembo; vrnem diff-e in izhod testov.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pripravljen pomagati!',
          'openamer-san posluša',
          '*tihi zvoki tipkovnice*',
          'popravimo stvari skupaj!',
          'čakam na tvoj ukaz!'
        ],
        bodies: [
          'prilepi buggy datoteko ali goaw~ prebral, zapatchal in testiral bom, vse s tiny pawprints na diffu owo',
          'povej mi nalogo, ne glede na to, kako smoww~ obljubim cwean commit-e in gentwe refactor-je, nyuu~',
          'vrzi svojo ewwor sporočilo sem! našel bom krivca, popravil ga in pustil happy test suite za seboj owo',
          'daj mi wepo pot ali buggo in jaz bom poskrbel uwu. gwr at bad code, kind to yu~',
          'lahko zagnam teste, urejam fiwes in odprem pwease-wook PR-je. samo reci da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kaj danes premikamo?',
        'Kaj imate v mislih?',
        'Kaj naj OpenAmer pogleda?',
        'Kje naj začnemo?',
        'Kaj potrebuje pozornost?'
      ],
      bodies: [
        'Pošljite bug, branch, načrt ali grobo idejo. Pregledal bom repozitorij in to spremenil v naslednji konkretni korak.',
        'Pridnite kodo, vprašanje ali del, kjer ste zablokirali. Pred spremembami bom ocenil situacijo.',
        'Pošljite nalogo, neuspešno pot ali polizdelan načrt. Pomagal vam bom to spremeniti v akcijo.',
        'Pridnite težavo, cilj ali datoteko. Najprej bom pregledal in naslednji korak pustil konkretnega.',
        'Pošljite kontekst, ki ga imate. Pomagal vam bom ga razvrstiti v načrt ali popravek.'
      ]
    },
    personaMode: {
      headlines: [
        'Način ${label} je vklopljen. Kaj naj naredimo?',
        'Kaj mora ${label} OpenAmer videti?',
        'Način ${label} je pripravljen.',
        'Kaj naj ${label} OpenAmer reši?',
        'Kje naj začnemo?'
      ],
      bodies: [
        'Pošljite nalogo, datoteko ali grobo idejo. Uporabil bom vaš konfiguriran glas in delo opiral na ta repozitorij.',
        'Pridnite kontekst ali del, kjer ste zablokirali. Prilagodil se bom vaši konfigurirani osebnosti.',
        'Pošljite težavo, datoteko ali idejo. Sledil bom osebnosti, ki ste jo konfigurirali.',
        'Vrzi nalogo sem. Delo bom opiral na repozitorij.',
        'Dajte mi kontekst in odgovoril bom v ${label} načinu.'
      ]
    }
  },
  menu: {
    file: 'Datoteka',
    view: 'Pogled',
    agent: 'Agent',
    help: 'Pomoč',
    newSession: 'Nova seja',
    settings: 'Nastavitve',
    sidebar: 'Stranska vrstica',
    fileBrowser: 'Brskalnik datotek',
    layoutEditor: 'Urejevalnik postavitve',
    skills: 'Veščine',
    cron: 'Načrtovana opravila',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Bližnjice na tipkovnici',
    about: 'O OpenAmer',
    search: 'Iskanje',
    language: 'Jezik',
    theme: 'Tema',
    themeLight: 'Svetla',
    themeDark: 'Temna',
    themeSystem: 'Sistemska'
  }
})
