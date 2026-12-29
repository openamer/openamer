import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/hu'

// hu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const hu = defineLocale({
  common: {
    apply: 'Alkalmaz',
    back: 'Vissza',
    save: 'Mentés',
    saving: 'Mentés…',
    cancel: 'Mégse',
    change: 'Módosítás',
    choose: 'Válasszon',
    clear: 'Törlés',
    close: 'Bezárás',
    collapse: 'Összecsukás',
    confirm: 'Megerősítés',
    connect: 'Kapcsolódás',
    connecting: 'Kapcsolódás…',
    continue: 'Folytatás',
    copied: 'Másolva',
    copy: 'Másolás',
    copyFailed: 'A másolás sikertelen',
    delete: 'Törlés',
    docs: 'Dokumentáció',
    done: 'Kész',
    error: 'Hiba',
    expand: 'Kibontás',
    failed: 'Sikertelen',
    formatJson: 'JSON formázása',
    free: 'Ingyenes',
    loading: 'Betöltés…',
    notSet: 'Nincs beállítva',
    refresh: 'Frissítés',
    remove: 'Eltávolítás',
    replace: 'Csere',
    retry: 'Újrapróbálás',
    run: 'Futtatás',
    send: 'Küldés',
    set: 'Beállítás',
    skip: 'Kihagyás',
    update: 'Frissítés',
    tryHint: term => `Próbálja: „${term}”`,
    on: 'Be',
    off: 'Ki'
  },
  fileMenu: {
    revealFinder: 'Megjelenítés a Finderben',
    revealExplorer: 'Megjelenítés a Fájlkezelőben',
    revealFileManager: 'Tartalmazó mappa megnyitása',
    revealInSidebar: 'Megjelenítés a fájlfában',
    copyPath: 'Útvonal másolása',
    copyRelativePath: 'Relatív útvonal másolása',
    rename: 'Átnevezés…',
    delete: 'Törlés',
    renameTitle: 'Átnevezés',
    renameLabel: 'Új név',
    deleteTitle: name => `Törli: ${name}?`,
    deleteBody: 'A Kukába kerül — onnan visszaállítható.',
    pathCopied: 'Útvonal másolva'
  },
  boot: {
    ready: 'Az OpenAmer Desktop készen áll',
    desktopBootFailedWithMessage: message => `Az asztal indítása sikertelen: ${message}`,
    steps: {
      connectingGateway: 'Kapcsolódás az asztali gatewayhez',
      loadingSettings: 'OpenAmer beállítások betöltése',
      loadingSessions: 'Legutóbbi munkamenetek betöltése',
      startingDesktopConnection: 'Asztali kapcsolat indítása',
      startingOpenAmerDesktop: 'OpenAmer Desktop indítása…'
    },
    errors: {
      backgroundExited: 'Az OpenAmer háttérfolyamata befejeződött.',
      backgroundExitedDuringStartup: 'Az OpenAmer háttérfolyamata az indítás során befejeződött.',
      backendStopped: 'A backend leállt',
      desktopBootFailed: 'Az asztal indítása sikertelen',
      gatewayConnectionLost: 'Megszakadt a gateway-kapcsolat',
      gatewaySignInRequired: 'Gateway-bejelentkezés szükséges',
      ipcBridgeUnavailable: 'Az asztali IPC-híd nem elérhető.'
    },
    failure: {
      title: 'Az OpenAmer nem tudott elindulni',
      description:
        'A háttérben futó gateway nem indult el. Próbálja ki az alábbi helyreállítási lépések egyikét. Semmi nem törli itt a beszélgetéseit vagy beállításait.',
      remoteTitle: 'Távoli gateway-bejelentkezés szükséges',
      remoteDescription:
        'A távoli gateway-munkamenete lejárt. Jelentkezzen be újra az újracsatlakozáshoz. Semmi nem törli itt a beszélgetéseit vagy beállításait.',
      retry: 'Újrapróbálás',
      repairInstall: 'Telepítés javítása',
      useLocalGateway: 'Helyi gateway használata',
      gatewaySettings: 'Gateway-beállítások',
      back: 'Vissza',
      openLogs: 'Naplófájlok megnyitása',
      repairHint: 'A javítás újrafuttatja a telepítőt, és új gépen néhány percig is eltarthat.',
      remoteSignInHint: signInLabel =>
        `Kijelentkezteti a mentett távoli böngésző-munkamenetből, majd megnyitja: ${signInLabel}. A beépített backendhez való visszatéréshez használja a „Helyi gateway használata” opciót.`,
      signOutAndSignIn: 'Kijelentkezés és bejelentkezés',
      remoteFailureHint:
        'Ellenőrizze az URL-t és a bejelentkezést a gateway-beállításokban, vagy váltson helyi gatewayre.',
      hideRecentLogs: 'Legutóbbi naplók elrejtése',
      showRecentLogs: 'Legutóbbi naplók megjelenítése',
      signedInTitle: 'Bejelentkezve',
      signedInMessage: 'Újracsatlakozás a távoli gatewayhez…',
      signInIncompleteTitle: 'A bejelentkezés nem fejeződött be',
      signInIncompleteMessage: 'A bejelentkezési ablak bezárult, mielőtt a hitelesítés befejeződött volna.',
      signInFailed: 'A bejelentkezés sikertelen',
      signInToRemoteGateway: 'Bejelentkezés a távoli gatewaybe',
      signInWithProvider: provider => `Bejelentkezés ezzel: ${provider}`,
      identityProvider: 'Az Ön identitásszolgáltatója'
    }
  },
  notifications: {
    region: 'Értesítések',
    hide: 'Elrejtés',
    show: 'Megjelenítés',
    more: count => `${count} more ${count === 1 ? 'értesítés' : 'értesítések'}`,
    clearAll: 'Összes törlése',
    dismiss: 'Értesítés elvetése',
    details: 'Részletek',
    copyDetail: 'Részletek másolása',
    copyDetailFailed: 'Az értesítés részletei nem másolhatók',
    backendOutOfDateTitle: 'A backend elavult',
    backendOutOfDateMessage:
      'Az Ön OpenAmer backendje régebbi ennél az asztali verziónál, és nem biztos, hogy megfelelően működik. Frissítse az összehangoláshoz.',
    installMethodUnsupportedTitle: 'Nem támogatott telepítési mód',
    updateOpenAmer: 'OpenAmer frissítése',
    updateReadyTitle: 'A frissítés kész',
    updateReadyMessage: count => `${count} new change${count === 1 ? 'változás' : 'változások'} available.`,
    seeWhatsNew: 'Újdonságok megtekintése',
    errors: {
      elevenLabsNeedsKey: 'Az ElevenLabs STT-hez ELEVENLABS_API_KEY szükséges.',
      elevenLabsRejectedKey: 'Az ElevenLabs elutasította az API-kulcsot (401).',
      gatewayAuthFailed: 'A gateway-hitelesítés sikertelen — ellenőrizze az API_SERVER_KEY-t.',
      methodNotAllowed:
        'Az asztali backend elutasította a kérést (405 Method Not Allowed). Próbálja újraindítani az OpenAmer Desktopot.',
      microphonePermission: 'A mikrofon-engedély megtagadva.',
      openaiRejectedApiKey: 'Az OpenAI elutasította az API-kulcsot.',
      openaiRejectedApiKeyWithStatus: status => `Az OpenAI elutasította az API-kulcsot (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'Az OpenAI TTS-hez VOICE_TOOLS_OPENAI_KEY vagy OPENAI_API_KEY szükséges.'
    },
    voice: {
      configureSpeechToText: 'A hangmód használatához állítsa be a beszédfelismerést.',
      couldNotStartSession: 'A hangmunkamenet nem indítható el',
      microphoneAccessDenied: 'A mikrofon-hozzáférés megtagadva.',
      microphoneConstraintsUnsupported: 'A mikrofonkorlátok nem támogatottak ezen az eszközön.',
      microphoneFailed: 'A mikrofon hibája',
      microphoneInUse: 'A mikrofont már használja egy másik alkalmazás.',
      microphonePermissionDenied: 'A mikrofon-engedély megtagadva.',
      microphoneStartFailed: 'A mikrofonfelvétel nem indítható el.',
      microphoneUnsupported: 'Ez a környezet nem támogatja a mikrofonfelvételt.',
      noMicrophone: 'Nem található mikrofon.',
      noSpeechDetected: 'Nem észlelhető beszéd',
      playbackFailed: 'A hang lejátszása sikertelen',
      recordingFailed: 'A hang rögzítése sikertelen',
      transcriptionFailed: 'A hang átirata sikertelen',
      transcriptionUnavailable: 'A hangátirat még nem érhető el.',
      tryRecordingAgain: 'Próbálja újra rögzíteni.',
      unavailable: 'A hang nem elérhető'
    },
    native: {
      approvalTitle: 'Jóváhagyás szükséges',
      approveAction: 'Jóváhagyás',
      rejectAction: 'Elutasítás',
      inputTitle: 'Bevitel szükséges',
      inputBody: 'Az OpenAmer az Ön válaszára vár.',
      turnDoneTitle: 'Az OpenAmer befejezte',
      turnDoneBody: 'A válasz elkészült.',
      turnErrorTitle: 'A kör meghiúsult',
      backgroundDoneTitle: 'A háttérfeladat befejeződött',
      backgroundFailedTitle: 'A háttérfeladat sikertelen',
      creditsTitle: 'Kreditek'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Szoftveres renderelés aktív — távoli kijelző észlelve (${reason}). A GPU-gyorsítás le van tiltva a villogás elkerülése érdekében.`
  },
  billingBlock: {
    titleOpenamer: 'Elfogytak az OpenAmer-kreditek',
    titleProvider: provider => `Elfogytak a kreditek — ${provider}`,
    fallbackMessage: 'A fiókja kreditei kimerültek. A folytatáshoz adjon hozzá krediteket.',
    openBilling: 'Számlázás megnyitása',
    addCredits: 'Kreditek hozzáadása',
    dismiss: 'Elvetés'
  },
  titlebar: {
    hideSidebar: 'Oldalsáv elrejtése',
    showSidebar: 'Oldalsáv megjelenítése',
    search: 'Keresés',
    searchTitle: 'Munkamenetek, nézetek és műveletek keresése',
    swapSidebarSides: 'Oldalsáv oldalcseréje',
    swapSidebarSidesTitle: 'A munkamenetek és a fájlkezelő oldalainak cseréje',
    hideRightSidebar: 'Jobb oldalsáv elrejtése',
    showRightSidebar: 'Jobb oldalsáv megjelenítése',
    muteHaptics: 'Haptika némítása',
    unmuteHaptics: 'Haptika bekapcsolása',
    openSettings: 'Beállítások megnyitása',
    openStarmap: 'Memóriagrafikon megnyitása',
    openKeybinds: 'Gyorsbillentyűk',
    layoutEditor: 'Elrendezésszerkesztő',
    layoutEditorTitle: 'Elrendezésszerkesztő — ⌘-click visszaállítja az elrendezést',
    minimize: 'Minimalizálás',
    maximize: 'Maximalizálás',
    closeWindow: 'Bezárás'
  },
  keybinds: {
    title: 'Billentyűparancsok',
    subtitle: open => `Kattintson egy billentyűparancsra az újrakötéshez · ${open} újranyitja ezt a panelt.`,
    search: 'Billentyűparancsok keresése…',
    rebind: 'Újrakötés',
    reset: 'Alapértelmezettre visszaállítás',
    resetAll: 'Összes visszaállítása',
    pressKey: 'Nyomjon meg egy gombot…',
    set: 'beállítva',
    conflictWith: label => `Szintén hozzárendelve: „${label}”`,
    categories: {
      composer: 'Szerkesztő',
      profiles: 'Profilok',
      session: 'Munkamenet',
      navigation: 'Navigáció',
      view: 'Nézet'
    },
    actions: {
      'keybinds.openPanel': 'Billentyűparancsok megnyitása',
      'nav.commandPalette': 'Parancspaletta megnyitása',
      'nav.commandCenter': 'Parancsközpont megnyitása',
      'nav.settings': 'Beállítások megnyitása',
      'nav.profiles': 'Profilok megnyitása',
      'nav.skills': 'Készségek megnyitása',
      'nav.messaging': 'Üzenetküldés megnyitása',
      'nav.artifacts': 'Artefaktok megnyitása',
      'nav.cron': 'Ütemezett feladatok megnyitása',
      'nav.agents': 'Ügynökök megnyitása',
      'session.new': 'Új munkamenet',
      'session.newTab': 'Új munkamenet lap',
      'session.newWindow': 'Új ablak',
      'session.next': 'Következő munkamenet',
      'session.prev': 'Előző munkamenet',
      'session.slot.1': 'Váltás a legutóbbi munkamenetre: 1',
      'session.slot.2': 'Váltás a legutóbbi munkamenetre: 2',
      'session.slot.3': 'Váltás a legutóbbi munkamenetre: 3',
      'session.slot.4': 'Váltás a legutóbbi munkamenetre: 4',
      'session.slot.5': 'Váltás a legutóbbi munkamenetre: 5',
      'session.slot.6': 'Váltás a legutóbbi munkamenetre: 6',
      'session.slot.7': 'Váltás a legutóbbi munkamenetre: 7',
      'session.slot.8': 'Váltás a legutóbbi munkamenetre: 8',
      'session.slot.9': 'Váltás a legutóbbi munkamenetre: 9',
      'session.focusSearch': 'Munkamenetek keresése',
      'session.togglePin': 'Aktuális munkamenet kitűzése / kitűzés megszüntetése',
      'workspace.newWorktree': 'Új munkafa',
      'composer.focus': 'Fókusz az üzenetírón',
      'composer.modelPicker': 'Modellválasztó megnyitása',
      'composer.voice': 'Hangbeszélgetés indítása / leállítása',
      'view.toggleSidebar': 'Munkamenetek oldalsáv be-/kikapcsolása',
      'view.toggleRightSidebar': 'Fájlböngésző be-/kikapcsolása',
      'view.toggleReview': 'Ellenőrzőpanel be-/kikapcsolása',
      'view.showFiles': 'Fájlböngésző megjelenítése',
      'view.showTerminal': 'Terminál ki-/bekapcsolása',
      'view.newTerminal': 'Új terminál',
      'view.nextTerminal': 'Következő terminál',
      'view.prevTerminal': 'Előző terminál',
      'view.closeTerminal': 'Terminál bezárása',
      'view.terminalSelection': 'Terminálkijelölés küldése az összeállítóba',
      'view.closeTab': 'Lap bezárása',
      'view.reopenTab': 'Bezárt lap újranyitása',
      'view.flipPanes': 'Oldalsáv oldalának cseréje',
      'appearance.toggleMode': 'Világos / sötét mód váltása',
      'profile.default': 'Váltás az alapértelmezett profilra',
      'profile.switch.1': 'Váltás az 1. profilra',
      'profile.switch.2': 'Váltás a 2. profilra',
      'profile.switch.3': 'Váltás a 3. profilra',
      'profile.switch.4': 'Váltás a 4. profilra',
      'profile.switch.5': 'Váltás az 5. profilra',
      'profile.switch.6': 'Váltás a 6. profilra',
      'profile.switch.7': 'Váltás a 7. profilra',
      'profile.switch.8': 'Váltás a 8. profilra',
      'profile.switch.9': 'Váltás a 9. profilra',
      'profile.switch.10': 'Váltás a 10. profilra',
      'profile.switch.11': 'Váltás a 11. profilra',
      'profile.switch.12': 'Váltás a 12. profilra',
      'profile.switch.13': 'Váltás a 13. profilra',
      'profile.switch.14': 'Váltás a 14. profilra',
      'profile.switch.15': 'Váltás a 15. profilra',
      'profile.switch.16': 'Váltás a 16. profilra',
      'profile.switch.17': 'Váltás a 17. profilra',
      'profile.switch.18': 'Váltás a 18. profilra',
      'profile.next': 'Következő profil',
      'profile.prev': 'Előző profil',
      'profile.toggleAll': 'Összes profil nézet be/ki',
      'profile.create': 'Profil létrehozása',
      'composer.send': 'Üzenet küldése',
      'composer.newline': 'Új sor beszúrása',
      'composer.steer': 'Futó kör irányítása',
      'composer.queue': 'Üzenet sorba állítása',
      'composer.sendQueued': 'Következő sorba állított kör küldése',
      'composer.mention': 'Fájlok, mappák, URLs hivatkozása',
      'composer.slash': 'Perjelparancs-paletta',
      'composer.help': 'Gyors súgó',
      'composer.history': 'Felugró ablak / előzmények váltogatása',
      'composer.cancel': 'Felugró ablak bezárása · futás megszakítása'
    }
  },
  language: {
    label: 'Nyelv',
    description: 'Válassza ki az asztali felület nyelvét.',
    saving: 'Nyelv mentése…',
    saveError: 'A nyelv frissítése sikertelen',
    switchTo: 'Nyelv váltása',
    searchPlaceholder: 'Nyelvek keresése…',
    noResults: 'Nem található nyelv'
  },
  settings: {
    closeSettings: 'Beállítások bezárása',
    exportConfig: 'Konfiguráció exportálása',
    importConfig: 'Konfiguráció importálása',
    resetToDefaults: 'Alapértékek visszaállítása',
    resetConfirm: 'Visszaállítja az összes beállítást az OpenAmer alapértékeire?',
    exportFailed: 'Az exportálás sikertelen',
    resetFailed: 'A visszaállítás sikertelen',
    nav: {
      providers: 'Szolgáltatók',
      providerAccounts: 'Fiókok',
      providerApiKeys: 'API-kulcsok',
      providerCustomEndpoints: 'Egyéni végpontok',
      gateway: 'Átjáró',
      apiKeys: 'Eszközök és kulcsok',
      keybinds: 'Gyorsbillentyűk',
      keysTools: 'Eszközök',
      keysSettings: 'Beállítások',
      mcp: 'MCP',
      archivedChats: 'Archivált beszélgetések',
      about: 'Névjegy',
      billing: 'Számlázás',
      notifications: 'Értesítések',
      plugins: 'Bővítmények',
      groups: {
        chat: 'Csevegés és válaszok',
        connect: 'Hozzáférés és kulcsok',
        behavior: 'Viselkedés',
        surface: 'Felület',
        system: 'Rendszer'
      },
      appearanceViews: {
        display: 'Megjelenítés',
        language: 'Nyelv',
        pet: 'Társ',
        theme: 'Téma'
      },
      modelViews: {
        main: 'Fő modell',
        fallback: 'Tartalék modellek',
        auxiliary: 'Kiegészítő modellek',
        subagents: 'Alügynökök',
        moa: 'Ügynökök keveréke'
      }
    },
    plugins: {
      title: 'Asztali bővítmények',
      blurb:
        'Az ebbe az alkalmazásba betöltött UI-bővítmények — a builddel együtt érkeznek, vagy a desktop-plugins mappába kerülnek (az OpenAmer által írtakat is beleértve). A letiltás élőben eltávolítja a bővítményt, és az újraindítást is túléli.',
      count: n => `${n} telepítve`,
      openFolder: 'Bővítménymappa megnyitása',
      rescan: 'Újraszkennelés',
      reveal: 'Megjelenítés a fájlkezelőben',
      enable: 'Engedélyezés',
      disable: 'Letiltás',
      failed: 'sikertelen',
      empty: 'Még nincsenek asztali beépülők telepítve.',
      kinds: {
        bundled: 'csomagolt',
        disk: 'lemezen',
        runtime: 'futásidő'
      },
      manage: 'Ügynök bővítmények kezelése'
    },
    notifications: {
      title: 'Értesítések',
      intro:
        'Natív asztali értesítések, külön az alkalmazáson belüli felugró értesítésektől. Eszközszintűek — minden számítógép a saját beállításait őrzi.',
      enableAll: 'Értesítések engedélyezése',
      enableAllDesc: 'Fő kapcsoló. Kikapcsolásával az összes alábbi értesítés elnémul.',
      focusedHint: 'A befejezési értesítések csak akkor aktiválódnak, ha az OpenAmer a háttérben van.',
      kinds: {
        approval: {
          label: 'Jóváhagyás szükséges',
          description: 'Egy parancs vár jóváhagyásra vagy elutasításra.'
        },
        input: {
          label: 'Bevitel szükséges',
          description: 'Az OpenAmer kérdést tett fel, vagy jelszóra vagy titokra van szüksége.'
        },
        turnDone: {
          label: 'Válasz kész',
          description: 'Egy kör befejeződött, miközben az OpenAmer a háttérben futott.'
        },
        turnError: {
          label: 'A kör sikertelen',
          description: 'Egy kör hibával fejeződött be.'
        },
        backgroundDone: {
          label: 'Háttérfeladat befejeződött',
          description: 'Egy háttérben futó terminálparancs befejeződött.'
        },
        credits: {
          label: 'Kreditértesítések',
          description: 'A kredithozzáférés szüneteltetve vagy visszaállítva.'
        }
      },
      test: 'Tesztértesítés küldése',
      testTitle: 'OpenAmer',
      testBody: 'Az értesítések működnek.',
      testSent:
        'Teszt elküldve. Ha semmi nem jelenik meg, ellenőrizze az operációs rendszer értesítési engedélyeit és a Fókusz/Ne zavarjon beállítást.',
      testUnsupported: 'Ez a rendszer nem támogatja a natív értesítéseket.',
      completionSoundTitle: 'Befejezési hang',
      completionSoundDesc:
        'Akkor szól, amikor egy ügynök köre befejeződik. Válasszon előbeállítást, és itt hallgassa meg.',
      completionSoundPreview: 'Meghallgatás'
    },
    sections: {
      model: 'Modell',
      chat: 'Csevegés',
      appearance: 'Megjelenés',
      workspace: 'Munkaterület',
      safety: 'Biztonság',
      memory: 'Memória és kontextus',
      voice: 'Hang',
      advanced: 'Speciális'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop névjegye',
      config: 'Beállítások keresése...',
      gateway: 'Átjárókapcsolat...',
      keys: 'API-kulcsok keresése...',
      mcp: 'MCP-kiszolgálók keresése...',
      sessions: 'Archivált munkamenetek keresése...'
    },
    modeOptions: {
      light: {
        label: 'Világos',
        description: 'Világos felületek'
      },
      dark: {
        label: 'Sötét',
        description: 'Kevésbé vakító munkaterület'
      },
      system: {
        label: 'Rendszer',
        description: 'A rendszer megjelenésének követése'
      }
    },
    appearance: {
      title: 'Megjelenés',
      intro:
        'Ezek csak asztali megjelenítési beállítások. A mód a fényerőt, a téma a kiemelő palettát és a csevegés stílusát szabályozza.',
      colorMode: 'Színmód',
      colorModeDesc: 'Válasszon rögzített módot, vagy hagyja, hogy az OpenAmer a rendszerbeállításokat kövesse.',
      toolViewTitle: 'Eszközhívások megjelenítése',
      toolViewDesc: 'A Termék elrejti az eszközök nyers adatait; a Technikai a teljes bemenetet/kimenetet mutatja.',
      uiScaleTitle: 'Felületi skála',
      uiScaleDesc: (percent: number) =>
        `Átméretezi a szöveget és a vezérlőket az egész alkalmazásban. A Cmd/Ctrl +, - és 0 is működik. Jelenlegi: ${percent}%.`,
      translucencyTitle: 'Ablak áttetszősége',
      translucencyDesc: 'Láthatja az asztalát a teljes ablakon át. Csak macOS és Windows.',
      backdropTitle: 'Csevegés háttere',
      backdropDesc: 'A halvány szoborkép a beszélgetés mögött.',
      embedsTitle: 'Beágyazott tartalmak',
      embedsDesc:
        'A gazdag előnézetek harmadik fél oldalairól töltődnek be (YouTube, X, …). A „Kérdezés” helyőrzőt mutat, amíg mindet engedélyezi; a „Mindig” automatikusan betölti; a „Ki” csak sima linkeket tart.',
      embedsAsk: 'Kérdezés',
      embedsAlways: 'Mindig',
      embedsOff: 'Ki',
      embedsReset: (count: number) => `Reset ${count} allowed ${count === 1 ? 'szolgáltatás' : 'szolgáltatások'}`,
      product: 'Termék',
      productDesc: 'Barátságos eszközaktivitás tömör összefoglalókkal.',
      technical: 'Technikai',
      technicalDesc: 'Nyers argumentumokat/eredményeket és alacsony szintű részleteket tartalmaz.',
      themeTitle: 'Téma',
      themeDesc: 'Csak asztali paletták. A kiválasztott mód fölé kerül.',
      themeProfileNote: profile => `Elmentve a(z) ${profile} profilhoz — minden profil saját témát tart.`,
      installTitle: 'Telepítés VS Code-ból',
      installDesc:
        'Illesszen be egy Marketplace-bővítményazonosítót (pl. dracula-theme.theme-dracula), hogy színtémáját asztali palettává alakítsa.',
      installPlaceholder: 'kiadó.kiterjesztés',
      installButton: 'Telepítés',
      installing: 'Telepítés…',
      installError: 'Ez a téma nem telepíthető.',
      installed: name => `Telepítve: „${name}”.`,
      removeTheme: 'Téma eltávolítása',
      importedBadge: 'Importálva',
      pet: {
        title: 'Kisállat',
        intro:
          'Fogadj örökbe egy animált petdex kabalát, amely az alkalmazás fölött lebeg, és reagál arra, amit az OpenAmer csinál — fut, miközben az eszközök végrehajtódnak, ünnepel siker esetén, duzzog hiba esetén.',
        restartHint:
          'A kisállatokhoz gyors újraindítás kell — a futó alkalmazás a funkció hozzáadása előtt indult. Lépj ki az OpenAmerből, nyisd meg újra, majd gyere vissza ide.',
        on: 'Be',
        off: 'Ki',
        scaleTitle: 'Méret',
        scaleDesc: 'Méretezd át a lebegő kabalát. Azonnal mindenhol érvényesül.',
        roamTitle: 'Kóborlás',
        roamDesc: 'Hagyd, hogy a kisállat tétlenség közben magától bejárja az ablakot.',
        chooseTitle: 'Válassz kisállatot',
        chooseDesc: 'A kiválasztás telepíti (ha kell), és aktívvá teszi.',
        searchPlaceholder: 'Kisállatok keresése…',
        unreachable:
          'Nem sikerült elérni a petdex galériát. Ellenőrizd a kapcsolatot, és nyisd meg újra ezt az oldalt.',
        noMatch: query => `Nincs egyező kisállat: "${query}".`,
        installedTag: 'telepítve',
        generatedTag: 'Generált',
        countCapped: (cap, total) => `${cap} / ${total} megjelenítve — gépelj a szűkítéshez.`,
        count: n => `${n} pet${n === 1 ? 'háziállat' : 'háziállatok'}.`,
        uninstall: name => `${name} eltávolítása`,
        delete: name => `${name} törlése`,
        deleteTitle: name => `Törlöd: ${name}?`,
        deleteBody: 'Ez véglegesen törli a kisállatot — nem telepíthető újra.',
        deleteConfirm: 'Törlés',
        rename: name => `${name} átnevezése`,
        renameTitle: 'Kisállat átnevezése',
        renamePlaceholder: 'Nevezd el a kisállatot',
        renameSave: 'Mentés',
        exportPet: name => `${name} exportálása`,
        adoptFailed: slug => `Nem sikerült örökbe fogadni: ${slug}`,
        uninstallFailed: slug => `Nem sikerült eltávolítani: ${slug}`,
        renameFailed: slug => `Nem sikerült átnevezni: ${slug}`,
        exportFailed: slug => `Nem sikerült exportálni: ${slug}`,
        noneAvailable: 'Most nincs bekapcsolható kisállat.',
        turnOnFailed: 'Nem sikerült bekapcsolni a háziállatot.',
        turnOffFailed: 'Nem sikerült kikapcsolni a háziállatot.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon zöld fekete alapon — mátrix terminál',
        ember: 'Meleg karmazsin és bronz — kovácsműhely hangulat',
        midnight: 'Mély kék-lila hideg akcentusokkal',
        mono: 'Tiszta szürkeárnyalatok — minimális és fókuszált',
        openamer: 'Üveges semleges színek OpenAmer kék akcentusokkal',
        'openamer-2026': 'Semleges szürkék, majdnem fekete műveletek, pill alakú szövegmező — a 2026-os standard',
        slate: 'Hideg pala-kék — fókuszált fejlesztői téma',
        'openamer-2027': 'Rétegezett papírvászon, obszidián sötét, egy kék jelzés — a 2027-es szabvány'
      },
      themeSearchPlaceholder: 'Keresés a témáid között vagy a VS Code Marketplace-en…',
      themeMarketplaceTag: 'A VS Code Marketplace-ről'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer asztali',
      version: value => `Verzió ${value}`,
      versionUnavailable: 'Verzió nem elérhető',
      updates: 'Frissítések',
      checkNow: 'Ellenőrzés most',
      checking: 'Ellenőrzés…',
      seeWhatsNew: 'Újdonságok megtekintése',
      updateNow: 'Frissítés most',
      releaseNotes: 'Kiadási megjegyzések',
      onLatest: 'A legfrissebb verziót használja.',
      installing: 'Egy frissítés telepítése folyamatban van.',
      cantUpdate: 'Ez a build nem tudja magát frissíteni az alkalmazásból.',
      cantReach: 'Nem tudtuk elérni a frissítési szervert.',
      tapCheck: 'A frissítések kereséséhez koppintson az „Ellenőrzés most” gombra.',
      updateReady: count =>
        `A new update is ready (${count} change${count === 1 ? 'változás' : 'változások'} included).`,
      lastChecked: age => `Utolsó ellenőrzés: ${age}`,
      justNowSuffix: ' · éppen most',
      automaticUpdates: 'Automatikus frissítések',
      automaticUpdatesDesc: 'Az OpenAmer automatikusan keres frissítéseket a háttérben, és értesít, ha egyik kész.',
      branchCommit: (branch, commit) => `Ág ${branch} · Commit ${commit}`,
      never: 'soha',
      justNow: 'éppen most',
      minAgo: count => `${count} perce`,
      hoursAgo: count => `${count} órája`,
      daysAgo: count => `${count} napja`
    },
    config: {
      none: 'Nincs',
      noneParen: '(nincs)',
      builtinOnly: 'Csak beépített',
      notSet: 'Nincs beállítva',
      commaSeparated: 'vesszővel elválasztott értékek',
      loading: 'OpenAmer konfigurációjának betöltése...',
      emptyTitle: 'Nincs mit beállítani',
      emptyDesc: 'Ebben a szakaszban nincsenek állítható beállítások.',
      failedLoad: 'Nem sikerült betölteni a beállításokat.',
      autosaveFailed: 'Nem sikerült az automatikus mentés.',
      imported: 'Konfiguráció importálva.',
      invalidJson: 'Érvénytelen konfigurációs JSON',
      keepAwakeTitle: 'Számítógép ébren tartása',
      keepAwakeDesc:
        'Akadályozza meg, hogy ez a gép elaludjon, hogy a hosszú vagy éjszakai futások folytatódhassanak. A kijelző továbbra is elsötétülhet.'
    },
    credentials: {
      pasteKey: 'Kulcs beillesztése',
      pasteLabelKey: label => `${label} kulcs beillesztése`,
      optional: 'Nem kötelező',
      enterValueFirst: 'Először adjon meg egy értéket.',
      couldNotSave: 'Nem sikerült menteni a hitelesítő adatot.',
      remove: 'Eltávolítás',
      getKey: 'Kulcs beszerzése',
      saving: 'Mentés'
    },
    envActions: {
      actionsFor: label => `Műveletek ehhez: ${label}`,
      credentialActions: 'Hitelesítő adatok műveletei',
      manageInKeys: 'Kezelés az API-kulcsoknál',
      docs: 'Dokumentáció',
      hideValue: 'Érték elrejtése',
      revealValue: 'Érték megjelenítése',
      replace: 'Lecserélés',
      set: 'Beállítás',
      clear: 'Törlés'
    },
    gateway: {
      loading: 'Átjáró beállításainak betöltése...',
      unavailableTitle: 'Az átjáró beállításai nem érhetők el',
      unavailableDesc: 'Az asztali IPC-híd nem teszi elérhetővé az átjáró beállításait.',
      title: 'Átjáró kapcsolat',
      envOverride: 'környezeti felülírás',
      intro:
        'Az OpenAmer Desktop alapértelmezés szerint saját helyi átjárót indít. Távoli átjárót akkor használjon, ha azt szeretné, hogy ez az alkalmazás egy másik gépen vagy megbízható proxy mögött már futó OpenAmer-háttérrendszert vezéreljen. Válasszon egy profilt lent, hogy saját távoli gazdagépet kapjon.',
      appliesTo: 'Érvényes erre',
      allProfiles: 'Minden profil',
      defaultConnection: 'Alapértelmezett kapcsolat minden olyan profilhoz, amelynek nincs saját felülírása.',
      profileConnection: profile =>
        `Csak akkor használt kapcsolat, amikor a „${profile}” az aktív profil. Válassza az Alapértelmezett átjáró használata lehetőséget a felülírás eltávolításához.`,
      envOverrideTitle: 'Környezeti változók vezérlik ezt az asztali munkamenetet.',
      envOverrideDesc:
        'Törölje az OPENAMER_DESKTOP_REMOTE_URL és OPENAMER_DESKTOP_REMOTE_TOKEN változót, hogy az alább mentett beállítást használja.',
      modeTitle: 'Kapcsolódási mód',
      localTitle: 'Helyi átjáró',
      localDesc:
        'Indítson privát OpenAmer-háttérrendszert a localhoston. Ez az alapértelmezett mód, és offline is működik.',
      inheritTitle: 'Alapértelmezett átjáró használata',
      inheritDesc: 'Távolítsa el ennek a profilnak a felülírását, és használja az alapértelmezett kapcsolatot.',
      remoteTitle: 'Távoli átjáró',
      remoteDesc: 'Kapcsolja ezt az asztali héjat egy távoli OpenAmer-háttérrendszerhez.',
      remoteAuthHint:
        'A hosztolt átjárók OAuthot vagy felhasználónevet és jelszót használnak; a saját hosztolásúak munkamenet-tokent használhatnak.',
      cloudTitle: 'OpenAmer Felhő',
      cloudDesc:
        'Jelentkezzen be egyszer az OpenAmer Cloudba, és válasszon a fiókja ügynökei közül – URL-t nem kell beilleszteni.',
      cloudSignInTitle: 'OpenAmer Felhő',
      cloudSignIn: 'Jelentkezzen be az OpenAmer Cloudba',
      cloudSignedIn: 'Bejelentkezve az OpenAmer Cloudba',
      cloudNeedsSignIn: 'Jelentkezzen be az OpenAmer Cloudba, hogy felfedezze a fiókja ügynökeit.',
      cloudSignedInDesc: 'Be van jelentkezve. Válasszon egy ügynököt alább; a munkamenet automatikusan frissül.',
      cloudAgentsTitle: 'Az ügynökei',
      cloudOrgPickerTitle: 'Válasszon szervezetet',
      cloudOrgSelect: 'Kiválasztás',
      cloudOrgChange: 'Szervezet váltása',
      cloudOrgRole: role => `Szerep: ${role}`,
      cloudLoadingAgents: 'Ügynökök betöltése…',
      cloudNoAgents: {
        before: 'Ezen a fiókon nem találhatók ügynökök. Hozzon létre egyet a ',
        linkText: 'OpenAmer portál',
        after: ', majd frissítsen.'
      },
      cloudRefresh: 'Frissítés',
      cloudConnect: 'Csatlakozás',
      cloudConnecting: 'Kapcsolódás…',
      cloudDiscoverFailed: 'Nem sikerült betölteni az OpenAmer Cloud ügynökeit',
      cloudConnectFailed: 'Nem sikerült kapcsolódni ahhoz az ügynökhöz',
      cloudSignInFailed: 'Az OpenAmer Cloud bejelentkezése sikertelen',
      cloudSignedOutTitle: 'Kijelentkezett az OpenAmer Cloud-ból',
      cloudSignedOutMessage: 'Az OpenAmer Cloud-munkamenet törölve.',
      cloudConnectedTitle: 'Kapcsolódva',
      cloudConnectedPill: 'Kapcsolódva',
      cloudConnectedTo: name => `Kapcsolódva: ${name}.`,
      cloudAgentProvisioning: 'Kiépítés…',
      cloudStatusLabel: status => `Állapot: ${status}`,
      remoteUrlTitle: 'Távoli URL',
      remoteUrlDesc:
        'A távoli irányítópult háttérrendszerének alap URL-je. Az útvonal-előtagok támogatottak, például /openamer.',
      probing: 'Az átjáró hitelesítésének ellenőrzése…',
      probeError:
        'Még nem érhető el ez az átjáró. Ellenőrizze az URL-t — a hitelesítési mód megjelenik, amint válaszol.',
      signedIn: 'Bejelentkezve',
      signIn: 'Bejelentkezés',
      signOut: 'Kijelentkezés',
      signInWith: provider => `Bejelentkezés ezzel: ${provider}`,
      authTitle: 'Hitelesítés',
      authSignedInPassword:
        'Ez az átjáró felhasználónevet és jelszót használ. Ön be van jelentkezve; a munkamenet automatikusan frissül.',
      authSignedInOauth: 'Ez az átjáró OAuthot használ. Be van jelentkezve; a munkamenet automatikusan frissül.',
      authNeedsPassword:
        'Ez az átjáró felhasználónevet és jelszót használ. Jelentkezzen be az asztali alkalmazás engedélyezéséhez.',
      authNeedsOauth: provider =>
        `Ez az átjáró OAuthot használ. Jelentkezzen be a ${provider} használatával az asztali alkalmazás engedélyezéséhez.`,
      tokenTitle: 'Munkamenet-token',
      tokenDesc:
        'Az irányítópult munkamenet-tokenje a REST- és WebSocket-hozzáféréshez. Hagyja üresen a mentett token megtartásához.',
      existingToken: value => `Meglévő token ${value}`,
      savedToken: 'mentve',
      pasteSessionToken: 'Munkamenet-token beillesztése',
      testRemote: 'Távoli kapcsolat tesztelése',
      saveForRestart: 'Mentés a következő újraindításhoz',
      saveAndReconnect: 'Mentés és újracsatlakozás',
      diagnostics: 'Diagnosztika',
      diagnosticsDesc: 'A desktop.log megjelenítése a fájlkezelőben — hasznos, ha az átjáró nem indul el.',
      openLogs: 'Naplók megnyitása',
      incompleteTitle: 'Távoli átjáró hiányos',
      incompleteSignIn: 'Adjon meg egy távoli URL-t, és jelentkezzen be a távolira váltás előtt.',
      incompleteToken: 'Adjon meg egy távoli URL-t és munkamenet-tokent a távolira váltás előtt.',
      incompleteSignInTest: 'Adjon meg egy távoli URL-t, és jelentkezzen be a tesztelés előtt.',
      incompleteTokenTest: 'Adjon meg egy távoli URL-t és munkamenet-tokent a tesztelés előtt.',
      enterUrlFirst: 'Először adjon meg egy távoli URL-t.',
      restartingTitle: 'Az átjáró kapcsolata újraindul',
      savedTitle: 'Az átjáró beállításai mentve',
      restartingMessage: 'Az OpenAmer Desktop a mentett beállításokkal fog újracsatlakozni — a shell nyitva marad.',
      savedMessage: 'Mentve a következő újraindításhoz.',
      connectedTo: (baseUrl, version) => `Csatlakozva: ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'A távoli átjáró elérhető',
      signedOutTitle: 'Kijelentkezve',
      signedOutMessage: 'A távoli átjáró munkamenete törölve.',
      failedLoad: 'Az átjáró beállításainak betöltése nem sikerült',
      signInFailed: 'A bejelentkezés nem sikerült',
      signOutFailed: 'A kijelentkezés nem sikerült',
      testFailed: 'A távoli átjáró tesztje nem sikerült',
      applyFailed: 'Nem sikerült alkalmazni az átjáró beállításait',
      saveFailed: 'Nem sikerült menteni az átjáró beállításait',
      sshTitle: 'Kapcsolódás SSH-n keresztül',
      sshDesc:
        'Az OpenAmer SSH-n keresztül indul a távoli gépen, és alagúton át kapcsolódik ehhez az alkalmazáshoz — semmit nem kell elindítania vagy kitennie. Működő kulcsalapú SSH-hozzáférést igényel a gazdagéphez.',
      sshTrustHint:
        'Az elsőként bemutatott gazdagépkulcs megbízhatóként rögzítésre kerül; a későbbi változások biztonságosan meghiúsulnak.',
      sshHostTitle: 'Gazdagép',
      sshHostDesc: 'user@host, vagy egy Host alias a ~/.ssh/config fájlból.',
      sshHostPick: 'Válasszon gazdagépet…',
      sshHostPickTitle: 'Gazdagép',
      sshHostPickDesc: 'Host alias a ~/.ssh/config fájlból, vagy Custom a kézi beíráshoz.',
      sshHostCustom: 'Custom (kézi megadás)…',
      sshUserTitle: 'Felhasználó',
      sshUserDesc: 'Üresen hagyva = ~/.ssh/config vagy az aktuális felhasználó.',
      sshUserPlaceholder: 'a ~/.ssh/config fájlból',
      sshPortTitle: 'Port',
      sshPortDesc: 'Üresen hagyva = 22 vagy a ~/.ssh/config portja.',
      sshKeyTitle: 'Identitásfájl',
      sshKeyDesc: 'A privát kulcs elérési útja. Üresen hagyva = ssh-agent vagy ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer elérési útja (nem kötelező)',
      sshOpenAmerPathDesc: 'A távoli openamer bináris teljes elérési útja. Üres = automatikus felismerés.',
      sshOpenAmerPathPlaceholder: 'automatikus felismerés',
      sshTestConnection: 'SSH teszt',
      sshConnect: 'Csatlakozás',
      sshButtonsHint: 'A mentés a következő indításkor lép érvénybe. A Csatlakozás azonnal újracsatlakozik.',
      sshReachable: (host, platform) => `Elérhető: ${host} (${platform}) — OpenAmer megtalálva`,
      sshIncompleteHost: 'Adjon meg SSH-gazdagépet csatlakozás előtt.',
      sshErrUnreachable: 'Nem sikerült elérni a gazdagépet SSH-n. Ellenőrizze a gazdagépet, a portot és a hálózatot.',
      sshErrAuth:
        'Az SSH-hitelesítés sikertelen. Töltse be a kulcsát az ssh-agentbe (ssh-add), vagy állítson be IdentityFile-t a ~/.ssh/config fájlban — az OpenAmer nem interaktívan futtatja az ssh-t.',
      sshErrHostKey:
        'A gazdagépkulcs MEGVÁLTOZOTT az utolsó csatlakozás óta. Ellenőrizze, hogy ez várható-e, majd futtassa az ssh-keygen -R <host> parancsot, és csatlakozzon újra.',
      sshErrNotInstalled:
        'Az OpenAmer nincs telepítve a távoli gazdagépen. Telepítse ott (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh), vagy állítsa be az OpenAmer elérési útját.',
      sshErrPlatform:
        'Nem támogatott távoli platform. Az OpenAmer Desktop SSH módja Linux, macOS és Windows távoli gazdagépeket támogat.',
      sshErrTimeout:
        'Az SSH-kapcsolat időtúllépés miatt megszakadt. A gazdagép elérhetetlen vagy alvó állapotban lehet.',
      sshErrUpdateRequired: 'Frissítse az OpenAmeret a távoli gazdagépen, mielőtt Desktop SSH-val csatlakozik.',
      sshErrUnknown: 'Az SSH-kapcsolat sikertelen.'
    },
    keys: {
      loading: 'API-kulcsok és hitelesítő adatok betöltése...',
      failedLoad: 'Nem sikerült betölteni az API-kulcsokat',
      empty: 'Ebben a kategóriában még nincs beállítva semmi.'
    },
    mcp: {
      loading: 'MCP-kiszolgálók betöltése...',
      failedLoad: 'Nem sikerült betölteni az MCP-konfigurációt',
      nameRequiredTitle: 'Név kötelező',
      nameRequiredMessage: 'Adjon konfigkulcsot ehhez az MCP-kiszolgálóhoz.',
      objectRequired: 'A kiszolgáló konfigurációja JSON-objektum kell legyen',
      invalidJson: 'Érvénytelen MCP JSON',
      saveFailed: 'Mentés sikertelen',
      removeFailed: 'Eltávolítás sikertelen',
      gatewayUnavailableTitle: 'Az átjáró nem érhető el',
      gatewayUnavailableMessage: 'Csatlakoztassa újra az átjárót az MCP újratöltése előtt.',
      reloadedTitle: 'MCP-eszközök újratöltve',
      reloadedMessage: 'Az új eszközsémák az új körökben érvényesek.',
      reloadFailed: 'Az MCP újratöltése sikertelen',
      savedTitle: 'MCP-kiszolgáló mentve',
      savedMessage: name => `${name} az MCP újratöltése után lép érvénybe.`,
      newServer: 'Új kiszolgáló',
      reload: 'MCP újratöltése',
      reloading: 'Újratöltés...',
      emptyTitle: 'Nincsenek MCP-kiszolgálók',
      emptyDesc: 'Adjon hozzá stdio- vagy HTTP-kiszolgálót az MCP-eszközök eléréséhez.',
      disabled: 'letiltva',
      editServer: 'Kiszolgáló szerkesztése',
      name: 'Név',
      serverJson: 'Szerver JSON',
      remove: 'Eltávolítás',
      saveServer: 'Szerver mentése',
      test: 'Kapcsolat tesztelése',
      testing: 'Tesztelés...',
      testOk: count => `Connected — ${count} tool${count === 1 ? 'eszköz' : 'eszközök'} available`,
      testFailed: 'Kapcsolódás sikertelen',
      enableServer: name => `${name} engedélyezése`,
      disableServer: name => `${name} letiltása`,
      serverEnabled: name => `${name} engedélyezve — új munkamenetekre vonatkozik.`,
      serverDisabled: name => `${name} letiltva — új munkamenetekre vonatkozik.`,
      toggleFailed: name => `${name} be-/kikapcsolása sikertelen`,
      tabServers: 'Szerverek',
      tabCatalog: 'Katalógus',
      catalogLoading: 'MCP-katalógus betöltése...',
      catalogLoadFailed: 'MCP-katalógus betöltése sikertelen',
      catalogEmpty: 'Nincsenek elérhető katalógusbejegyzések.',
      catalogInstalled: 'Telepítve',
      catalogEnabled: 'Engedélyezve',
      catalogNeedsInstall: 'Összeállítás szükséges',
      catalogInstall: 'Telepítés',
      catalogInstalling: 'Telepítés…',
      catalogInstallStarted: name => `A(z) ${name} telepítése… az új munkamenetekre érvényes, ha elkészült.`,
      catalogInstallFailed: name => `A(z) ${name} telepítése sikertelen`,
      catalogEnvPrompt: name => `A(z) ${name} hitelesítő adatokat igényel`,
      catalogEnvRequired: 'Telepítés előtt töltse ki a kötelező értékeket.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} engedélyezve`,
      statusConnecting: 'Kapcsolódás…',
      statusNeedsAuth: 'Hitelesítés szükséges',
      statusError: 'Hiba',
      statusOff: 'Ki',
      allServers: 'Minden kiszolgáló',
      authenticatedTitle: 'Hitelesítve',
      authenticatedMessage: (server, count) => `${server}: ${count} eszköz`,
      waitingForBrowser: 'Várakozás a böngészőre…',
      authenticate: 'Hitelesítés',
      unsavedConnect: 'Nem mentett — mentse el az mcp.json fájlt a kapcsolódáshoz.',
      enableTool: tool => `${tool} engedélyezése`,
      disableTool: tool => `${tool} letiltása`,
      noOutput: 'Még nincs kimenet.'
    },
    model: {
      loading: 'Modellkonfiguráció betöltése...',
      appliesDesc:
        'Új munkamenetekre érvényes. Az aktív csevegés gyorsváltásához használd a beviteli mező modellválasztóját.',
      provider: 'Szolgáltató',
      model: 'Modell',
      applying: 'Alkalmazás...',
      defaultsLabel: 'Alapértelmezések',
      reasoning: 'Érvelés',
      reasoningOff: 'Ki',
      defaultsFailed: 'Nem sikerült menteni a modell alapértelmezéseit',
      auxiliaryTitle: 'Segédmodellek',
      resetAllToMain: 'Összes visszaállítása főmodellre',
      auxiliaryDesc:
        'A segédfeladatok alapértelmezés szerint a főmodellen futnak. Bármely feladatnál rendelhetsz külön modellt a felülíráshoz.',
      setToMain: 'Főmodellre állítás',
      change: 'Módosítás',
      autoUseMain: 'auto · főmodell használata',
      providerDefault: '(szolgáltatói alapértelmezés)',
      fallbackAdd: 'Tartalék hozzáadása',
      fallbackEmpty: 'Nincs tartalék modell — az alapértelmezett modellt használja, hacsak az nem hibázik.',
      notInCatalog: 'nincs a szolgáltató modelljei között — a hívások tartalékra válthatnak.',
      tasks: {
        vision: {
          label: 'Látás',
          hint: 'Képelemzés'
        },
        web_extract: {
          label: 'Webes kinyerés',
          hint: 'Oldalösszegzés'
        },
        compression: {
          label: 'Tömörítés',
          hint: 'Kontextustömörítés'
        },
        skills_hub: {
          label: 'Készségközpont',
          hint: 'Készségkeresés'
        },
        approval: {
          label: 'Jóváhagyás',
          hint: 'Intelligens automatikus jóváhagyás'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-eszközútválasztás'
        },
        title_generation: {
          label: 'Címgenerálás',
          hint: 'Munkamenetcímek'
        },
        curator: {
          label: 'Kurátor',
          hint: 'Készséghasználat áttekintése'
        }
      },
      moaDesc:
        'Nevezett előbeállítások konfigurálása, amelyek a Mixture of Agents szolgáltató alatt modellekként jelennek meg. Az aggregátor a végrehajtó modell – az eszközhurok minden lépését lefuttatja, és a futtatási költség nagy része az ő szolgáltatójának számlázódik.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary ${count === 1 ? 'feladat' : 'feladatok'} (${names}) still run on ${provider}, not your main model.`,
      otherProviders: 'egyéb szolgáltatók',
      setDefault: 'Alapértelmezett beállítása',
      addPreset: 'Előbeállítás hozzáadása',
      addReference: 'Referenciamodell hozzáadása',
      aggregator: 'Aggregátor'
    },
    providers: {
      connectAccount: 'Fiók csatlakoztatása',
      haveApiKey: 'Inkább API-kulcsa van?',
      intro:
        'Jelentkezzen be előfizetéssel – nem kell API-kulcsot másolni. Az OpenAmer elvégzi a böngészős bejelentkezést Ön helyett, itt az alkalmazásban.',
      connected: 'Csatlakoztatva',
      collapse: 'Összecsukás',
      connectAnother: 'Másik szolgáltató csatlakoztatása',
      otherProviders: 'Egyéb szolgáltatók',
      disconnect: 'Leválasztás',
      disconnectInTerminal: 'Leválasztás (az eltávolítási parancs futtatása a terminálban)',
      removeConfirm: provider => `Eltávolítja: ${provider}?`,
      removeExternalGeneric: provider => `A(z) ${provider} saját CLI-vel kezelhető — ott távolítsa el.`,
      removeKeyManaged: provider => `A(z) ${provider} API-kulccsal van beállítva. Távolítsa el az API-kulcsoknál.`,
      removeTerminalConfirm: (provider, command) =>
        `Leválasztja: ${provider}? Ez a(z) "${command}" parancsot futtatja a terminálban a hitelesítő adat törléséhez.`,
      removeTerminalRunning: provider => `${provider} leválasztás futtatása a terminálban…`,
      removedTitle: 'Fiók eltávolítva',
      removedMessage: provider => `A(z) ${provider} eltávolítva.`,
      failedRemove: provider => `Nem sikerült eltávolítani: ${provider}`,
      noProviderKeys: 'Nincsenek elérhető szolgáltatói API-kulcsok.',
      searchKeys: 'Szolgáltatók keresése…',
      noKeysMatch: 'Nincs a keresésnek megfelelő szolgáltató.',
      localEndpoint: {
        title: 'Helyi / egyéni végpont',
        description:
          'Irányítsa az OpenAmer-t bármely OpenAI-kompatibilis végpontra (Zyphra, vLLM, llama.cpp, Ollama stb.).'
      },
      loading: 'Szolgáltatók betöltése...'
    },
    sessions: {
      loading: 'Archivált munkamenetek betöltése…',
      archivedTitle: 'Archivált munkamenetek',
      archivedIntro:
        'Az archivált csevegések rejtve vannak az oldalsávon, de minden üzenetük megmarad. Ctrl/⌘-kattintás az oldalsávon egy csevegésre archiválja.',
      emptyArchivedTitle: 'Nincs archivált csevegés',
      emptyArchivedDesc: 'Archiváljon egy csevegést, hogy itt rejtve legyen.',
      unarchive: 'Visszaállítás',
      deletePermanently: 'Végleges törlés',
      messages: count => `${count} ${count === 1 ? 'üzenet' : 'üzenetek'}`,
      restored: 'Visszaállítva',
      deleteConfirm: title => `Véglegesen törli a(z) "${title}" elemet? Ez nem vonható vissza.`,
      autoArchiveTitle: 'Inaktív csevegések automatikus archiválása',
      autoArchiveDesc:
        'Automatikusan archiválja azokat a csevegéseket, amelyeket egy ideje nem használt. A kitűzött csevegések soha nem archiválódnak, és semmi nem törlődik — az archivált csevegések csak ide kerülnek.',
      autoArchiveDaysLabel: 'Archiválás ennyi után:',
      autoArchiveDaysUnit: 'nap inaktivitás után',
      autoArchiveFailed: 'Nem sikerült frissíteni az automatikus archiválást',
      defaultDirTitle: 'Alapértelmezett projektkönyvtár',
      defaultDirDesc:
        'Az új munkamenetek ebben a mappában indulnak, hacsak nem választ másikat. Hagyja üresen, ha a saját könyvtárát szeretné használni.',
      defaultDirUpdated:
        'Az alapértelmezett projektkönyvtár frissítve — indítson új csevegést (Ctrl/⌘+N), hogy érvénybe lépjen.',
      defaultsTo: label => `Alapértelmezés: ${label}.`,
      change: 'Módosítás',
      choose: 'Kiválasztás',
      clear: 'Törlés',
      notSet: 'Nincs beállítva',
      failedLoad: 'Az archivált munkamenetek betöltése nem sikerült',
      unarchiveFailed: 'Az archiválás visszavonása nem sikerült',
      deleteFailed: 'A törlés nem sikerült',
      updateDirFailed: 'Az alapértelmezett könyvtár frissítése nem sikerült',
      clearDirFailed: 'Az alapértelmezett könyvtár törlése nem sikerült'
    },
    toolsets: {
      loadingConfig: 'Konfiguráció betöltése',
      savedTitle: 'Hitelesítő adat mentve',
      savedMessage: key => `${key} frissítve.`,
      removedTitle: 'Hitelesítő adat eltávolítva',
      removedMessage: key => `${key} eltávolítva.`,
      failedSave: key => `${key} mentése nem sikerült`,
      failedRemove: key => `${key} eltávolítása nem sikerült`,
      failedReveal: key => `${key} megjelenítése nem sikerült`,
      removeConfirm: key => `Eltávolítja a(z) ${key} bejegyzést a .env fájlból?`,
      set: 'Beállítva',
      notSet: 'Nincs beállítva',
      selectedTitle: 'Szolgáltató kiválasztva',
      selectedMessage: provider => `${provider} most aktív.`,
      failedSelect: provider => `${provider} kiválasztása nem sikerült`,
      failedLoad: 'Az eszközkonfiguráció betöltése nem sikerült',
      noProviderOptions:
        'Ehhez az eszközkészlethez nincsenek szolgáltatói beállítások — kapcsold be, és a jelenlegi beállításokkal működik.',
      noProviders: 'Jelenleg nem érhető el szolgáltató ehhez az eszközkészlethez.',
      ready: 'Kész',
      needsSignIn: 'Bejelentkezés szükséges',
      needsSetup: 'Beállítás szükséges',
      openamerIncluded: 'Egy OpenAmer-előfizetés része — aktiváld az OpenAmer Portalba való bejelentkezéssel.',
      openamerAuthNeededTitle: 'Bejelentkezés az OpenAmer Portalba',
      openamerAuthNeededMessage: provider =>
        `${provider} mentve, de nem aktiválódik, amíg be nem jelentkezel az OpenAmer Portalba.`,
      openamerAuthSignIn: 'Bejelentkezés',
      openamerAuthDoneTitle: 'Az OpenAmer Portal csatlakoztatva',
      openamerAuthDoneMessage: 'Az előfizetéses hátterek most aktívak.',
      openamerAuthFailed: 'Az OpenAmer Portalba való bejelentkezés nem fejeződött be',
      noApiKeyRequired: 'Nem szükséges API-kulcs.',
      postSetupHint: step =>
        `Ez a háttér egyszeri telepítést igényel (${step}). Ezen a gépen fut — néhány percig is eltarthat.`,
      postSetupInstalledHint: 'Telepítve. Csak akkor futtasd újra a beállítást, ha valami hibás.',
      postSetupRun: 'Beállítás futtatása',
      postSetupRerun: 'Beállítás újrafuttatása',
      postSetupInstalled: 'Telepítve',
      postSetupRunning: 'Telepítés…',
      postSetupStarting: 'Indítás…',
      postSetupCompleteTitle: 'Telepítés kész',
      postSetupCompleteMessage: step => `${step} telepítve.`,
      postSetupErrorTitle: 'A telepítés hibákkal fejeződött be',
      postSetupErrorMessage: step => `Ellenőrizd a ${step} naplót.`,
      postSetupFailed: step => `Nem sikerült futtatni a ${step} telepítőt`,
      webSearchActive: backend => `Keresés: ${backend}`,
      webExtractActive: backend => `Kinyerés: ${backend}`,
      webCapabilityUnset: 'nincs beállítva',
      webUseForSearch: 'Használat kereséshez',
      webUseForExtract: 'Használat kinyeréshez',
      webUsedForSearch: 'Keresési háttérrendszer',
      webUsedForExtract: 'Kinyerési háttérrendszer',
      webCapabilitySelectedMessage: (provider, capability) =>
        `A ${provider} mostantól a webes ${capability}-et kezeli.`,
      failedSelectCapability: provider => `Nem sikerült beállítani a ${provider}-t`,
      loadingModels: 'Modellkatalógus betöltése…',
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} ${count === 1 ? 'modell' : 'modellek'}`,
      modelInUse: 'Használatban',
      modelDefault: 'alapértelmezett',
      modelInactiveHint: 'A modell módosításához először válaszd ki ezt a háttérrendszert.',
      modelSelectedTitle: 'Modell kiválasztva',
      modelSelectedMessage: model => `${model} az új munkamenetekre vonatkozik.`,
      failedSelectModel: model => `${model} kiválasztása sikertelen`,
      terminalBackend: {
        sectionTitle: 'Végrehajtási háttér',
        loading: 'Végrehajtási hátterek ellenőrzése…',
        failedLoad: 'Nem sikerült betölteni a terminálháttereket',
        ready: 'Kész',
        needsSetup: 'Beállítást igényel',
        unavailable: 'Nem elérhető',
        inUse: 'Használatban',
        selectedTitle: 'Háttér kiválasztva',
        selectedMessage: backend =>
          `A terminálparancsok mostantól ezen keresztül futnak: ${backend}. Az új munkamenetekre vonatkozik.`,
        failedSelect: backend => `${backend} kiválasztása sikertelen`,
        needsSetupHint:
          'Ezt a hátteret most kiválaszthatja — a parancsok a beállítás befejezéséig sikertelenek lesznek.'
      }
    },
    customEndpoints: {
      title: 'Egyéni végpontok',
      delete: 'Végpont törlése',
      emptyTitle: 'Nincsenek egyéni végpontok',
      emptyDesc: 'Adjon hozzá egy OpenAI-kompatibilis végpontot alább.',
      providerId: 'Szolgáltató ID',
      endpointUrl: 'Végpont URL',
      defaultModel: 'Alapértelmezett modell',
      apiKey: 'API-kulcs',
      useForNewChats: 'Új chatekhez használva',
      discover: 'Modellek felismerése',
      newEndpoint: 'Új végpont'
    },
    computerUse: {
      checking: 'Számítógép-használat állapotának ellenőrzése…',
      installHint: 'Telepítsd az alábbi cua-driver backendet a gép vezérléséhez.',
      screenRecording: 'Képernyőrögzítés',
      driverHealth: 'Illesztőprogram állapota',
      ready:
        'A számítógép-használat készen áll. Kérd meg az ügynököt, hogy rögzítse az alkalmazást és kattintgasson körül.'
    },
    uninstall: {
      dangerZone: 'Veszélyes zóna',
      confirm: 'Eltávolítás megerősítése',
      action: 'OpenAmer eltávolítása',
      guiTitle: 'Csak a Chat GUI eltávolítása',
      guiDesc: 'Távolítsd el ezt a desktop alkalmazást. Az OpenAmer ügynök, a beállításaid és a chatek megmaradnak.',
      guiConsequence: 'a desktop Chat GUI (ez az app és az adatai)',
      liteTitle: 'GUI + ügynök eltávolítása, adataim megtartása',
      liteDesc:
        'Távolítsd el az appot és az OpenAmer ügynököt, de tartsd meg a beállításokat, a chateket és a titkokat a későbbi újratelepítéshez.',
      liteConsequence: 'a Chat GUI és az OpenAmer ügynök (a beállítások, chatek és titkok megmaradnak)',
      fullTitle: 'Minden eltávolítása',
      fullDesc:
        'Távolítsd el az appot, az ügynököt és az összes felhasználói adatot – beállítások, chatek, ütemezett feladatok, titkok, naplók.',
      fullConsequence: 'MINDEN – a Chat GUI, az OpenAmer ügynök és az összes beállításod, chated, titkok és naplók'
    },
    billingUi: {
      threshold: 'Küszöbérték',
      thresholdAria: 'Automatikus feltöltési küszöbérték',
      reloadTo: 'Újratöltés erre',
      reloadToAria: 'Automatikus feltöltés újratöltési célértéke',
      turnOffQuestion: 'Kikapcsolja az automatikus feltöltést?',
      turnOff: 'Kikapcsolás',
      disable: 'Letiltás',
      openVerification: 'Ellenőrző oldal megnyitása',
      dismiss: 'Elvetés',
      waiting: 'Várakozás az ellenőrző linkre…',
      verifyToContinue: 'Ellenőrizze a folytatáshoz',
      openPortal: 'Portál megnyitása',
      currentPlan: 'Jelenlegi csomag',
      scheduled: 'Ütemezve',
      downgrade: 'Lefokozás',
      backToBilling: 'Vissza a számlázáshoz',
      plans: 'Csomagok',
      noPlans: 'Jelenleg nincs váltásra elérhető csomag.',
      tryAgain: 'Újrapróbálás'
    },
    memoryProvider: {
      loadFailed: error => `Nem sikerült betölteni a memóriaszolgáltató beállításait: ${error}`,
      retry: 'Újrapróbálás',
      loading: 'Memóriaszolgáltató beállításainak betöltése...',
      settingsTitle: label => `${label} beállításai`,
      pillSet: label => `${label} beállítva`,
      pillUnset: label => `${label} nincs beállítva`,
      fullConfig: 'Teljes konfiguráció…'
    }
  },
  skills: {
    tabSkills: 'Készségek',
    tabToolsets: 'Eszközök',
    tabMcp: 'MCP',
    tabHub: 'Hub böngészése',
    all: 'Mind',
    searchSkills: 'Készségek keresése...',
    searchToolsets: 'Eszközök keresése...',
    refresh: 'Készségek frissítése',
    refreshing: 'Készségek frissítése folyamatban',
    loading: 'Képességek betöltése...',
    noSkillsTitle: 'Nem található készség',
    noSkillsDesc: 'Próbáljon szélesebb keresést vagy más kategóriát.',
    noToolsetsTitle: 'Nem található eszközkészlet',
    noToolsetsDesc: 'Próbáljon szélesebb keresési kifejezést.',
    noDescription: 'Nincs leírás.',
    configured: 'Beállítva',
    needsKeys: 'Kulcsok szükségesek',
    visionModelHint:
      'A látás a kiegészítő modell beállításait használja — a képes modell ott van kiválasztva, nem itt, szolgáltatónként.',
    visionModelLink: 'Válasszon látásmodellt a Beállítások → Modellek alatt',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} eszközkészlet engedélyezve`,
    configureToolset: label => `${label} beállítása`,
    toggleToolset: label => `${label} eszközkészlet váltása`,
    skillsLoadFailed: 'A készségek betöltése nem sikerült',
    toolsetsRefreshFailed: 'Az eszközkészletek frissítése nem sikerült',
    skillEnabled: 'Készség engedélyezve',
    skillDisabled: 'Készség letiltva',
    toolsetEnabled: 'Eszközkészlet engedélyezve',
    toolsetDisabled: 'Eszközkészlet letiltva',
    appliesToNewSessions: name => `${name} az új munkamenetekre vonatkozik.`,
    failedToUpdate: name => `${name} frissítése nem sikerült`,
    sortMostUsed: 'Leggyakrabban használt',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Leggyakrabban használt',
    sortLeastUsedAsc: '↑ Legritkábban használt',
    enableAll: 'Összes engedélyezése',
    disableAll: 'Összes letiltása',
    disableUnused: 'Nem használtak letiltása',
    bulkUpdated: count => `Updated ${count} ${count === 1 ? 'elem' : 'elemek'} for new sessions.`,
    bulkNoChange: 'Nincs mit módosítani.',
    usageCount: count => `${count}× használva`,
    provenance: {
      agent: 'Tanult',
      bundled: 'Beépített',
      hub: 'Központ'
    },
    emptyNoneFound: noun => `Nem található ${noun}`,
    emptyNothingMatches: query => `Nincs egyezés: „${query}”.`,
    emptyNoneAvailable: noun => `Még nincs elérhető ${noun}.`,
    changesApplyNewSessions: 'A módosítások új munkamenetekre érvényesek.',
    skillUpdated: 'Készség frissítve',
    edit: 'Szerkesztés',
    archive: 'Archiválás',
    skillArchivedTitle: 'Készség archiválva',
    skillArchivedMessage: 'Visszaállítható az openamer curator restore paranccsal.',
    hub: {
      searchPlaceholder: 'Készségközpont keresése',
      search: 'Keresés',
      searching: 'Keresés...',
      connectingHubs: 'Csatlakozás a készségközpontokhoz...',
      connectedHubs: 'Csatlakozott központok:',
      featured: 'Kiemelt készségek',
      landingHint:
        'A központban böngészhet a hivatalos indexből, a GitHubról és közösségi forrásokból telepíthető készségek között.',
      noResults: 'Nem található megfelelő készség a központban.',
      resultCount: (count, ms) =>
        `${count} result${count === 1 ? 'eredmény' : 'eredmények'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Időtúllépés: ${sources}`,
      installed: 'Telepítve',
      install: 'Telepítés',
      installing: 'Telepítés...',
      uninstall: 'Eltávolítás',
      uninstalling: 'Eltávolítás...',
      updateAll: 'Frissítés telepítve',
      updating: 'Frissítés...',
      preview: 'Előnézet',
      scan: 'Vizsgálat',
      scanning: 'Vizsgálás...',
      close: 'Bezárás',
      files: 'Fájlok',
      noReadme: 'Ehhez a készséghez nincs SKILL.md előnézet.',
      trust: {
        builtin: 'beépített',
        trusted: 'megbízható',
        community: 'közösségi'
      },
      verdictSafe: 'Biztonságos',
      verdictCaution: 'Vigyázat',
      verdictDangerous: 'Veszélyes',
      policyAllow: 'Telepítés engedélyezve',
      policyAsk: 'Ellenőrzés telepítés előtt',
      policyBlock: 'A telepítést a házirend blokkolja',
      findings: count => `${count} finding${count === 1 ? 'találat' : 'találatok'}`,
      noFindings: 'Nincs biztonsági megállapítás.',
      installStarted: name => `Telepítés: ${name}...`,
      uninstallStarted: name => `Eltávolítás: ${name}...`,
      updateStarted: 'Telepített készségek frissítése…',
      actionFailed: 'A készségművelet sikertelen',
      actionLog: 'Műveletnapló',
      loadFailed: 'A készségközpont betöltése sikertelen',
      previewFailed: 'A készség előnézetének betöltése sikertelen',
      scanFailed: 'A biztonsági vizsgálat sikertelen',
      searchFailed: 'A központban való keresés sikertelen'
    },
    tabPlugins: 'Bővítmények',
    searchPlugins: 'Bővítmények keresése...',
    pluginsCount: n => `${n} bővítmény`,
    pluginsEmptyTitle: 'Nem található bővítmény',
    pluginsEmptyDesc: 'Telepíts egyet a fenti Git tárházból — a bővítmények inaktívak a bekapcsolásig.',
    pluginsNoMatch: 'Nincs olyan bővítmény, amely megfelelne a keresésnek',
    pluginsLoadFailed: 'Nem sikerült betölteni a bővítményeket',
    pluginsInstall: 'Telepítés',
    pluginsInstallOk: name => `A "${name}" bővítmény telepítve`,
    pluginsInstallFailed: 'A telepítés sikertelen',
    pluginsInstallPlaceholder: 'tulajdonos/tárház vagy https://github.com/tulajdonos/tárház',
    pluginsRescan: 'Újra keresés',
    pluginsRescanFailed: 'Az újrakeresés sikertelen',
    pluginsStatusDisabled: 'letiltva',
    pluginsStatusEnabled: 'bekapcsolva',
    pluginsSearchFailed: 'A GitHub keresés sikertelen',
    pluginsDiscoverAction: query => `Keresés a GitHub-on: "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin címkével ellátott tároló a következőre: "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nincs találat a GitHub-on "${query}" kifejezésre — a keresés csak az openamer-plugin témával ellátott tárházakat találja, és a hitelesítetlen GitHub keresésre korlátozás vonatkozik. Ehelyett adj meg egy pontos tulajdonos/tárház adatot fent.`,
    pluginsStatusInactive: 'inaktív',
    pluginsToggleFailed: 'Nem sikerült módosítani a bővítmény állapotát'
  },
  starmap: {
    title: 'Memóriagráf',
    subtitle: (nodes, clusters) => `${nodes} készség ${clusters} kategóriában`,
    close: 'Memóriagráf bezárása',
    refresh: 'Frissítés',
    memory: 'Memória',
    filterAll: 'Összes',
    filterUsed: 'Használt',
    filterLearned: 'Tanult',
    viewGraph: 'Gráf',
    loadFailed: 'Nem sikerült betölteni a memóriagráfot',
    loading: 'Betöltés…',
    emptyTitle: 'Még nincs tanult elem',
    emptyDesc: 'Ahogy az OpenAmer készségeket és emlékeket épít a munkádhoz, itt jelennek meg.',
    share: 'Térkép megosztása',
    shareHint:
      'Másold ki a kódot a térkép megosztásához, vagy illessz be egyet a betöltéshez. Csak az elrendezést tartalmazza, a memóriádat és a képesség szövegedet nem.',
    shareTitle: 'Térkép importálása / exportálása',
    sharePlaceholder: 'Térképkód beillesztése…',
    copy: 'Térképkód másolása',
    copied: 'Másolva!',
    importMap: 'Térkép importálása',
    importBtn: 'Betöltés',
    importEmpty: 'Illessz be egy térképkódot a betöltéshez.',
    importSuccess: nodes => `Loaded a map with ${nodes} ${nodes === 1 ? 'csomópont' : 'csomópontok'}.`,
    importedBadge: 'importált térkép',
    resetToMine: 'Vissza a saját térképemhez'
  },
  agents: {
    close: 'Ügynökök bezárása',
    title: 'Ügynökfa',
    subtitle: 'Élő alügynök-tevékenység az aktuális körben.',
    emptyTitle: 'Nincsenek élő alügynökök',
    emptyDesc: 'Amikor egy kör munkát delegál, a gyerekügynökök itt jelenítik meg folyamatosan a haladásukat.',
    running: 'Fut',
    failed: 'Sikertelen',
    done: 'Kész',
    streaming: 'Streamelés',
    files: 'Fájlok',
    moreFiles: count => `+${count} további fájl`,
    delegation: index => `Delegálás ${index}`,
    workers: count => `${count} munkavégző`,
    workersActive: count => `${count} aktív`,
    agentsCount: count => `${count} ${count === 1 ? 'ügynök' : 'ügynökök'}`,
    activeCount: count => `${count} aktív`,
    failedCount: count => `${count} sikertelen`,
    toolsCount: count => `${count} eszköz`,
    filesCount: count => `${count} fájl`,
    updatedAgo: age => `frissítve ${age}`,
    ageNow: 'most',
    ageSeconds: seconds => `${seconds} másodperce`,
    ageMinutes: minutes => `${minutes} perce`,
    ageHours: hours => `${hours} órája`,
    ageDays: days => `${days} napja`,
    durationSeconds: seconds => `${seconds} mp`,
    durationMinutes: (minutes, seconds) => `${minutes}p ${seconds}mp`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Parancsközpont bezárása',
    paletteTitle: 'Parancspaletta',
    back: 'Vissza',
    searchPlaceholder: 'Munkamenetek, nézetek és műveletek keresése',
    goTo: 'Ugrás',
    goToSession: 'Ugrás munkamenethez',
    branches: 'Ágak',
    commands: 'Parancsok',
    startInBranch: branch => `Új beszélgetés itt: ${branch}`,
    commandCenter: 'Parancsközpont',
    appearance: 'Megjelenés',
    settings: 'Beállítások',
    changeTheme: 'Téma módosítása',
    changeColorMode: 'Színmód módosítása…',
    pets: {
      title: 'Kisállatok',
      placeholder: 'Kisállatok keresése…',
      loading: 'Petdex-galéria betöltése…',
      error: 'Nem sikerült elérni a petdex-galériát.',
      staleBackend:
        'Indítsd újra az OpenAmer alkalmazást a kisállatok használatához — a háttérrendszer régebbi ennél a funkciónál.',
      empty: 'Nincs megfelelő kisállat.',
      turnOff: 'Kikapcsolás',
      turnOn: 'Bekapcsolás',
      installed: 'Telepítve',
      generatedTag: 'Generálva',
      adoptFailed: 'Nem sikerült örökbe fogadni ezt a kisállatot.',
      toggleFailed: 'Nem sikerült átkapcsolni a kisállatot.',
      noneAvailable: 'Nincs elérhető kisállat — válassz egyet alább a telepítéshez.'
    },
    generatePet: {
      title: 'Kisállat generálása',
      placeholder: 'Írd le a generálandó kisállatot…',
      promptHint: 'Írjon leírást, majd nyomja meg az Enter billentyűt négy változat elkészítéséhez.',
      readyHint: 'Nyomja meg az Enter billentyűt négy változat elkészítéséhez a leírásból.',
      generate: 'Generálás',
      generating: 'Generálás…',
      retry: 'Újra',
      hatch: 'Keltetés',
      spawning: 'Előbukkanás…',
      hatching: 'Kisállatod kikel…',
      hatchingSub: 'Életre kel…',
      hatched: 'Kikelt!',
      hatchRow: (_state, done, total) => `Képkocka vázolása: ${done} / ${total}…`,
      hatchComposing: 'Összerakjuk…',
      hatchSaving: 'Mindjárt kész…',
      namePlaceholder: 'Nevezd el a kedvencedet',
      staleBackend: 'Frissítsd az OpenAmer alkalmazást kisállatok generálásához.',
      backgroundHint: 'Bezárhatod — az OpenAmer értesít, amikor elkészült.',
      slowProviderHint: 'Ez több percig is eltarthat',
      remix: 'Remixelés',
      remixConfirmTitle: 'Átdolgozzuk ezt a megjelenést?',
      remixConfirmBody: 'Ez új piszkozatokat generál, ezt használva kiindulópontként. Ez több percig is eltarthat.',
      genericError: 'A generálás sikertelen volt — próbáld újra, vagy válassz egy javaslatot.',
      referenceImageTooLarge: 'A referenciakép túl nagy. Használj 16 MB-nál kisebbet.',
      referenceImageInvalid: 'Nem sikerült beolvasni a referenciaképet. Próbálj PNG, JPG, WebP vagy GIF fájlt.',
      adopt: 'Örökbefogadás',
      startOver: 'Kezd újra'
    },
    installTheme: {
      title: 'Téma telepítése…',
      pageTitle: 'Téma telepítése',
      placeholder: 'Keresés a VS Code Marketplace-en...',
      loading: 'Keresés a Marketplace-en...',
      error: 'Nem sikerült elérni a Marketplace-t.',
      empty: 'Nincs megfelelő téma.',
      install: 'Telepítés',
      installing: 'Telepítés...',
      installed: 'Telepítve',
      installs: count => `${count} telepítés`
    },
    settingsFields: 'Beállítási mezők',
    mcpServers: 'MCP-kiszolgálók',
    archivedChats: 'Archivált csevegések',
    sections: {
      maintenance: 'Karbantartás',
      sessions: 'Munkamenetek',
      system: 'Rendszer',
      usage: 'Használat'
    },
    sectionDescriptions: {
      maintenance: 'Diagnosztika, biztonsági mentések, kurátor és memóriaadatok',
      sessions: 'Munkamenetek keresése és kezelése',
      system: 'Állapot, naplók és rendszerműveletek',
      usage: 'Token-, költség- és készségaktivitás idővel'
    },
    nav: {
      newChat: {
        title: 'Új munkamenet',
        detail: 'Friss munkamenet indítása'
      },
      settings: {
        title: 'Beállítások',
        detail: 'OpenAmer asztali beállítása'
      },
      skills: {
        title: 'Képességek',
        detail: 'Készségek, eszközök és MCP-kiszolgálók'
      },
      messaging: {
        title: 'Üzenetküldés',
        detail: 'Telegram, Slack, Discord és egyebek beállítása'
      },
      artifacts: {
        title: 'Artefaktumok',
        detail: 'Generált kimenetek böngészése'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Munkamenetek panel',
        detail: 'Munkamenetek keresése, kitűzése és kezelése'
      },
      system: {
        title: 'Rendszerpanel',
        detail: 'Átjáró állapota, naplók, újraindítás/frissítés'
      },
      usage: {
        title: 'Használatpanel',
        detail: 'Token-, költség- és készségaktivitás'
      }
    },
    providerNavigate: 'Navigálás',
    providerSessions: 'Munkamenetek',
    refresh: 'Frissítés',
    refreshing: 'Frissítés...',
    noResults: 'Nincs találat.',
    pinSession: 'Munkamenet kitűzése',
    unpinSession: 'Munkamenet kitűzésének feloldása',
    exportSession: 'Munkamenet exportálása',
    deleteSession: 'Munkamenet törlése',
    noSessions: 'Még nincsenek munkamenetek.',
    gatewayRunning: 'Üzenetátjáró fut',
    gatewayStopped: 'Üzenetátjáró leállítva',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktív munkamenetek ${count}`,
    restartGateway: 'Átjáró újraindítása',
    gatewayRestartFailed: 'Az átjáró újraindítása sikertelen.',
    updateOpenAmer: 'OpenAmer frissítése',
    actionRunning: 'fut',
    actionDone: 'kész',
    actionFailed: 'sikertelen',
    actionStartedWaiting: 'Művelet elindítva, állapotra vár...',
    loadingStatus: 'Állapot betöltése...',
    recentLogs: 'Legutóbbi naplók',
    noLogs: 'Még nincsenek naplók betöltve.',
    days: count => `${count} nap`,
    statSessions: 'Munkamenetek',
    statApiCalls: 'API-hívások',
    statTokens: 'Tokenek be/ki',
    statCost: 'Becsült költség',
    actualCost: cost => `tényleges ${cost}`,
    loadingUsage: 'Használat betöltése...',
    noUsage: period => `Nincs használat az elmúlt ${period} napban.`,
    retry: 'Újra',
    dailyTokens: 'Napi tokenek',
    input: 'bemenet',
    output: 'kimenet',
    noDailyActivity: 'Nincs napi aktivitás.',
    topModels: 'Top modellek',
    noModelUsage: 'Még nincs modellhasználat.',
    topSkills: 'Top skillek',
    noSkillActivity: 'Még nincs skill-tevékenység.',
    actions: count => `${count} művelet`,
    logFile: 'Naplófájl',
    logLevel: 'Szint',
    logSearchPlaceholder: 'Naplósorok szűrése...',
    maintenance: {
      runOps: 'Diagnosztika',
      doctor: 'Orvosi ellenőrzés futtatása',
      doctorDesc: 'Ellenőrizze a telepítést, a konfigurációt és a szolgáltatókat',
      securityAudit: 'Biztonsági audit',
      securityAuditDesc: 'Kockázatos beállítások keresése a konfigurációban és a skillekben',
      backup: 'Biztonsági másolat készítése',
      backupDesc: 'Konfiguráció, memóriák, skillek és munkamenetek tömörítése',
      debugShare: 'Hibakeresés megosztása',
      debugShareDesc:
        'Töltsön fel egy maszkolt jelentést és naplókat, és kapjon megosztható hivatkozásokat (6 óra után automatikusan törlődik)',
      debugShareRunning: 'Hibakeresési jelentés feltöltése...',
      debugShareLinks: 'Megosztási hivatkozások',
      debugShareFailed: 'Hibakeresés megosztása nem sikerült',
      copyLink: 'Hivatkozás másolása',
      linkCopied: 'Hivatkozás másolva',
      curator: 'Készségkurátor',
      curatorDesc: 'Háttér-átvizsgálás, amely archiválja az ügynök által létrehozott elavult készségeket',
      curatorPaused: 'Szüneteltetve',
      curatorActive: 'Aktív',
      curatorDisabled: 'Letiltva',
      curatorLastRun: when => `Utolsó futás ${when}`,
      curatorNeverRan: 'Még nem futott',
      pause: 'Szüneteltetés',
      resume: 'Folytatás',
      runNow: 'Futtatás most',
      memoryData: 'Memóriaadatok',
      memoryDataDesc: 'Beépített memóriafájlok, amelyek minden munkamenetbe bekerülnek',
      memoryProvider: name => `Aktív szolgáltató: ${name}`,
      builtinMemory: 'beépített',
      memoryFile: 'Ügynökmemória (MEMORY.md)',
      userFile: 'Felhasználói profil (USER.md)',
      bytes: size => size,
      empty: 'üres',
      resetMemory: 'Memória visszaállítása',
      resetUser: 'Profil visszaállítása',
      resetAll: 'Mindkettő visszaállítása',
      resetConfirm: target => `Törli: ${target}? Ez nem vonható vissza.`,
      resetDone: files => `Törölve: ${files}.`,
      resetFailed: 'Memóriavisszaállítás sikertelen',
      actionStarted: name => `${name} elindult — napló követése...`,
      actionFailed: name => `${name} nem indult el`,
      running: 'Fut...',
      viewLog: 'Műveletnapló'
    }
  },
  messaging: {
    search: 'Üzenetküldés keresése...',
    loading: 'Üzenetküldő platformok betöltése...',
    loadFailed: 'Üzenetküldő platformok betöltése sikertelen',
    states: {
      connected: 'Csatlakozva',
      connecting: 'Csatlakozás...',
      disabled: 'Letiltva',
      fatal: 'Hiba',
      gateway_stopped: 'Üzenetküldő átjáró leállt',
      not_configured: 'Beállítás szükséges',
      pending_restart: 'Újraindítás szükséges',
      retrying: 'Újrapróbálás...',
      startup_failed: 'Indítás sikertelen'
    },
    unknown: 'Ismeretlen',
    hintPendingRestart: 'A módosítás alkalmazásához indítsd újra az átjárót az állapotsávból.',
    hintGatewayStopped: 'A csatlakozáshoz indítsd el az átjárót az állapotsávból.',
    credentialsSet: 'Hitelesítő adatok beállítva',
    needsSetup: 'Beállítás szükséges',
    gatewayStopped: 'Üzenetküldő átjáró leállítva',
    getCredentials: 'Hitelesítő adatok beszerzése',
    openSetupGuide: 'Beállítási útmutató megnyitása',
    required: 'Kötelező',
    recommended: 'Ajánlott',
    advanced: count => `Speciális (${count})`,
    noTokenNeeded:
      'Ehhez a platformhoz itt nincs szükség tokenre. Használd a fenti beállítási útmutatót, majd engedélyezd alább.',
    enabled: 'Engedélyezve',
    disabled: 'Letiltva',
    unsavedChanges: 'Nem mentett módosítások',
    saving: 'Mentés...',
    saveChanges: 'Módosítások mentése',
    saved: 'Mentve',
    replaceValue: 'Jelenlegi érték cseréje',
    openDocs: 'Dokumentáció megnyitása',
    clearField: key => `Törlés ${key}`,
    enableAria: name => `Engedélyezés ${name}`,
    disableAria: name => `Letiltás ${name}`,
    platformEnabled: name => `${name} engedélyezve`,
    platformDisabled: name => `${name} letiltva`,
    restartToApply: 'A módosítás a gateway újraindítása után lép hatásba.',
    setupSaved: name => `${name} beállítás elmentve`,
    restartToReconnect: 'Az új hitelesítő adatok a gateway újraindítása után lépnek hatásba.',
    keyCleared: key => `${key} törölve`,
    setupUpdated: name => `${name} beállítás frissült.`,
    failedUpdate: name => `Nem sikerült frissíteni ${name}`,
    failedSave: name => `Nem sikerült elmenteni ${name}`,
    failedClear: key => `Nem sikerült törölni ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot hitelesítő kód',
        help: 'Hozzon létre egy botot a @BotFather segítségével, majd illessze be a kapott tokent.',
        placeholder: 'Illessze be a Telegram bot tokenjét'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Engedélyezett Telegram felhasználói azonosítók',
        help: 'Ajánlott. Vesszővel elválasztott számozott azonosítók a @userinfobot-tól. Ennek hiányában bárki üzenetet küldhet a botjának.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxyszerver URL',
        help: 'Csak olyan hálózatokon szükséges, ahol a Telegram le van tiltva.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot hitelesítő kód',
        help: 'Hozz létre egy alkalmazást a Discord Developer Portalon, adj hozzá egy botot, majd illeszd be a tokenjét.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Engedélyezett Discord felhasználói azonosítók',
        help: 'Ajánlott. Vesszővel elválasztott Discord felhasználói azonosítók.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Válaszstílus',
        help: 'first, all vagy off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Minden Discord felhasználó engedélyezése',
        help: 'Csak fejlesztéshez. Ha true, bárki privát üzenetet küldhet a botnak engedélyezési lista nélkül.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Főcsatorna azonosítója',
        help: 'Csatorna, ahová a bot a proaktív üzeneteket küldi (cron kimenet, emlékeztetők).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Főcsatorna neve',
        help: 'A főcsatorna megjelenítési neve a naplókban és az állapotkimenetben.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Minden iMessage felhasználó engedélyezése',
        help: 'Ha true, kihagyja a BlueBubbles engedélyezési listáját.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Minden Mattermost felhasználó engedélyezése'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Főcsatorna'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Minden QQ felhasználó engedélyezése'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ főcsatorna',
        help: 'Alapértelmezett csatorna vagy csoport a cron kézbesítéséhez.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ főcsatorna neve'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot hitelesítő kód',
        help: 'Használja az OAuth & Permissions oldalon található bot tokent a Slack alkalmazás telepítése után.',
        placeholder: 'Slack bot token beillesztése'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack alkalmazás token',
        help: 'Használja a Socket Mode-hoz szükséges alkalmazásszintű tokent.',
        placeholder: 'Slack alkalmazás token beillesztése'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Engedélyezett Slack felhasználói azonosítók',
        help: 'Ajánlott. Vesszővel elválasztott Slack felhasználói azonosítók.'
      },
      MATTERMOST_URL: {
        label: 'Szerver URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot hitelesítő kód'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Engedélyezett felhasználói azonosítók',
        help: 'Ajánlott. Vesszővel elválasztott Mattermost felhasználói azonosítók.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeszerver URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Hozzáférési token'
      },
      MATRIX_USER_ID: {
        label: 'Bot felhasználói azonosító',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Engedélyezett Matrix felhasználói azonosítók',
        help: 'Ajánlott. Vesszővel elválasztott felhasználói azonosítók @user:server formátumban.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-híd URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Egy futó signal-cli REST híd URL-je.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonszám',
        help: 'A signal-cli hídjánál regisztrált szám.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Engedélyezett Signal-felhasználók',
        help: 'Ajánlott. Vesszővel elválasztott Signal-azonosítók.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp-híd engedélyezése',
        help: 'Az alábbi kapcsoló állítja be automatikusan. Ne módosítsa, hacsak nem tudja, hogy szüksége van rá.'
      },
      WHATSAPP_MODE: {
        label: 'Híd mód'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Engedélyezett WhatsApp-felhasználók',
        help: 'Ajánlott. Vesszővel elválasztott telefonszámok vagy WhatsApp-azonosítók.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhookok keresése...',
    loading: 'Webhookok betöltése...',
    loadFailed: 'Webhookok betöltése sikertelen',
    subscriptions: (count: number) => `Feliratkozások (${count})`,
    hint: 'A feliratkozások módosításai azonnal újratöltődnek, amint a fogadó fut. A letiltott feliratkozások elutasítják a beérkező eseményeket.',
    empty: 'Még nincsenek webhook-feliratkozások.',
    disabledTitle: 'Webhook-fogadó letiltva',
    disabledBody:
      'A webhookok saját átjáróplatformmal rendelkeznek. Engedélyezze őket itt a beérkező HTTP-események fogadásához; csevegőcsatornákra csak akkor van szükség, ha egy feliratkozás Telegramra, Discordra, Slackre vagy más csatornára kézbesít.',
    enable: 'Webhookok engedélyezése',
    enabling: 'Engedélyezés...',
    enabled: (name: string) => `Engedélyezve: "${name}"`,
    disabled: (name: string) => `Letiltva: "${name}"`,
    enableRow: 'Engedélyezés',
    disableRow: 'Letiltás',
    delete: 'Törlés',
    deleting: 'Törlés...',
    deleted: 'Webhook törölve',
    deleteTitle: 'Webhook törlése',
    deleteDescPrefix: 'Ez véglegesen eltávolítja: ',
    deleteDescSuffix: '. Ez nem vonható vissza.',
    deleteFailed: (name: string) => `Nem sikerült törölni: "${name}"`,
    toggleFailed: (name: string) => `Nem sikerült frissíteni: "${name}"`,
    newSubscription: 'Új feliratkozás',
    restarting: 'Átjáró újraindítása...',
    restartNeeded:
      'A webhookok engedélyezve vannak, de az átjárót még újra kell indítani, mielőtt a fogadó online állapotba kerülhet.',
    restartGateway: 'Átjáró újraindítása',
    restartingGateway: 'Újraindítás...',
    restartFailed: (detail: string) => `Az átjáró újraindítása nem sikerült: ${detail}`,
    enabledRestarting: 'Webhookok engedélyezve; átjáró újraindítása...',
    all: '(összes)',
    deliverOnly: 'csak kézbesítés',
    createdTitle: 'Feliratkozás létrehozva',
    createdSecretHint: 'Másolja ki a titkot most — csak egyszer látható.',
    webhookUrl: 'Webhorog URL',
    secretOnce: 'Titok (egyszer látható)',
    done: 'Kész',
    fieldName: 'Név',
    fieldNamePlaceholder: 'pl. github-push',
    fieldDescription: 'Leírás',
    fieldDescriptionPlaceholder: 'Mit csinál ez a webhook (nem kötelező)',
    fieldEvents: 'Események',
    fieldEventsPlaceholder: 'vesszővel elválasztva, hagyja üresen az összeshez',
    fieldSkills: 'Készségek',
    fieldSkillsPlaceholder: 'vesszővel elválasztott készségnevek (opcionális)',
    fieldDeliver: 'Kézbesítés ide',
    fieldDeliverOnly: 'Csak payload kézbesítése',
    fieldPrompt: 'Utasítás',
    fieldPromptPlaceholder: 'Utasítások az ügynöknek a webhook aktiválódásakor (opcionális)',
    nameRequired: 'Név kötelező',
    create: 'Létrehozás',
    creating: 'Létrehozás...',
    created: 'Létrehozva',
    createFailed: (detail: string) => `Nem sikerült létrehozni: ${detail}`,
    copy: 'Másolás',
    deliverOptions: {
      log: 'Napló',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'GitHub-hozzászólás'
    }
  },
  profiles: {
    close: 'Profilok bezárása',
    nameHint: 'Kisbetűk, számjegyek, kötőjelek és aláhúzások. Betűvel vagy számjeggyel kell kezdődnie.',
    title: 'Profilok',
    count: count => `${count} ${count === 1 ? 'profil' : 'profilok'}`,
    search: 'Profilok keresése...',
    loading: 'Profilok betöltése...',
    newProfile: 'Új profil',
    allProfiles: 'Összes profil',
    showAllProfiles: 'Összes profil megjelenítése',
    switchToProfile: name => `Váltás erre: ${name}`,
    manageProfiles: 'Profilok kezelése…',
    actionsFor: name => `Műveletek: ${name}`,
    color: 'Szín…',
    colorFor: name => `Szín ehhez: ${name}`,
    setColor: color => `Szín beállítása ${color}`,
    autoColor: 'Automatikus',
    noProfiles: 'Még nincsenek profilok.',
    selectPrompt: 'Válassz profilt a részletek megtekintéséhez.',
    refresh: 'Profilok frissítése',
    refreshing: 'Profilok frissítése…',
    default: 'alapértelmezett',
    skills: count => `${count} ${count === 1 ? 'készség' : 'készségek'}`,
    env: 'környezet',
    defaultBadge: 'Alapértelmezett',
    rename: 'Átnevezés',
    renameMenu: 'Átnevezés…',
    editSoul: 'SOUL.md szerkesztése…',
    copySetup: 'Beállítás másolása',
    copying: 'Másolás...',
    modelLabel: 'Modell',
    skillsLabel: 'Készségek',
    notSet: 'Nincs beállítva',
    soulDesc: 'A profilba beépített rendszerprompt- és persona-utasítások.',
    soulOptional: 'nem kötelező',
    soulPlaceholder: mode => `A profil rendszerpromptja / personája.
Hagyja üresen a ${mode} alapértelmezés megtartásához.`,
    soulPlaceholderCloned: 'klónozott',
    soulPlaceholderEmpty: 'üres',
    unsavedChanges: 'Nem mentett módosítások',
    loadingSoul: 'SOUL.md betöltése...',
    emptySoul: 'Üres SOUL.md — kezdje el írni a personát...',
    saving: 'Mentés...',
    saveSoul: 'SOUL.md mentése',
    deleteTitle: 'Profil törlése?',
    deleteDescPrefix: 'Ez törli a következőt: ',
    deleteDescMid: ' és eltávolítja a hozzá tartozó ',
    deleteDescSuffix: ' könyvtárat. Ez nem vonható vissza.',
    deleting: 'Törlés...',
    createDesc: 'A profilok független OpenAmer-környezetek: külön konfiguráció, készségek és SOUL.md.',
    nameLabel: 'Név',
    cloneFrom: 'Klónozás innen',
    cloneFromNone: 'Nincs (üres)',
    cloneFromDesc: 'A kiválasztott forrásprofilból átmásolja a konfigurációt, a készségeket és a SOUL.md-t.',
    cloneFromDefault: 'Klónozás alapértelmezettből',
    cloneFromDefaultDesc: 'Konfiguráció, készségek és SOUL.md másolása az alapértelmezett profilból.',
    invalidName: hint => `Érvénytelen név. ${hint}`,
    nameRequired: 'A név megadása kötelező.',
    creating: 'Létrehozás...',
    createAction: 'Profil létrehozása',
    renameTitle: 'Profil átnevezése',
    renameDescPrefix: 'Az átnevezés frissíti a profil könyvtárát és az esetleges burkolószkripteket itt: ',
    renameDescSuffix: '.',
    newNameLabel: 'Új név',
    renaming: 'Átnevezés...',
    created: 'Profil létrehozva',
    renamed: 'Profil átnevezve',
    deleted: 'Profil törölve',
    setupCopied: 'Beállítási parancs másolva',
    soulSaved: 'SOUL.md mentve',
    failedLoad: 'Nem sikerült betölteni a profilokat',
    failedDelete: 'Nem sikerült törölni a profilt',
    failedCopy: 'Nem sikerült másolni a beállítási parancsot',
    failedLoadSoul: 'Nem sikerült betölteni a SOUL.md-t',
    failedSaveSoul: 'SOUL.md mentése sikertelen',
    failedCreate: 'Profil létrehozása sikertelen',
    failedRename: 'Profil átnevezése sikertelen'
  },
  cron: {
    close: 'Cron bezárása',
    title: 'Ütemezett feladatok',
    count: count => `${count} ${count === 1 ? 'feladat' : 'feladatok'}`,
    search: 'Cron feladatok keresése...',
    loading: 'Cron feladatok betöltése...',
    states: {
      enabled: 'engedélyezve',
      scheduled: 'ütemezve',
      running: 'fut',
      paused: 'szüneteltetve',
      disabled: 'letiltva',
      error: 'hiba',
      completed: 'befejezve'
    },
    deliveryLabels: {
      local: 'Ez az asztali gép',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Naponta',
      weekdays: 'Hétköznap',
      weekly: 'Hetente',
      monthly: 'Havonta',
      hourly: 'Óránként',
      'every-15-minutes': '15 percenként',
      custom: 'Egyéni'
    },
    scheduleHints: {
      daily: 'Minden nap 9:00-kor',
      weekdays: 'Hétfőtől péntekig 9:00-kor',
      weekly: 'Minden hétfőn 9:00-kor',
      monthly: 'Minden hónap első napján 9:00-kor',
      hourly: 'Minden óra elején',
      'every-15-minutes': '15 percenként',
      custom: 'Cron-szintaxis vagy természetes nyelv'
    },
    days: {
      '0': 'Vasárnap',
      '1': 'Hétfő',
      '2': 'Kedd',
      '3': 'Szerda',
      '4': 'Csütörtök',
      '5': 'Péntek',
      '6': 'Szombat',
      '7': 'Vasárnap'
    },
    dayFallback: value => `nap ${value}`,
    everyDayAt: time => `Minden nap ${time}-kor`,
    weekdaysAt: time => `Hétköznap ${time}-kor`,
    everyDayOfWeekAt: (day, time) => `Minden ${day}-kor, ${time}-kor`,
    monthlyOnDayAt: (dayOfMonth, time) => `Havonta ${dayOfMonth}. napján ${time}-kor`,
    topOfHour: 'Minden óra elején',
    everyHourAt: minute => `Óránként :${minute}-kor`,
    newCron: 'Új cron',
    emptyDescNew:
      'Ütemezz egy promptot cron-kifejezés alapján. Az OpenAmer lefuttatja, és az eredményeket az általad kiválasztott célhelyre továbbítja.',
    emptyDescSearch: 'Próbálj tágabb keresést.',
    emptyTitleNew: 'Még nincsenek ütemezett feladatok',
    emptyTitleSearch: 'Nincs találat',
    last: 'Utolsó:',
    next: 'Következő:',
    noRuns: 'Még nincs futás',
    manage: 'Kezelés',
    showRuns: 'Futások mutatása',
    hideRuns: 'Futások elrejtése',
    runHistory: 'Futási előzmények',
    actionsFor: title => `Műveletek: ${title}`,
    actionsTitle: 'Cron-feladat műveletei',
    resume: 'Cron folytatása',
    pause: 'Cron szüneteltetése',
    resumeTitle: 'Folytatás',
    pauseTitle: 'Szüneteltetés',
    triggerNow: 'Futtatás most',
    edit: 'Cron szerkesztése',
    deleteTitle: 'Törli a Cron-feladatot?',
    deleteDescPrefix: 'Ezzel eltávolítja: ',
    deleteDescSuffix: ' véglegesen. A futás azonnal leáll.',
    deleting: 'Törlés...',
    resumed: 'Cron folytatva',
    paused: 'Cron szüneteltetve',
    triggered: 'Cron elindítva',
    deleted: 'Cron törölve',
    created: 'Cron létrehozva',
    updated: 'Cron frissítve',
    failedLoad: 'Nem sikerült betölteni a Cron-feladatokat',
    failedUpdate: 'Nem sikerült frissíteni az időzített feladatot',
    failedTrigger: 'Nem sikerült elindítani az időzített feladatot',
    failedDelete: 'Nem sikerült törölni az időzített feladatot',
    failedSave: 'Nem sikerült menteni az időzített feladatot',
    editTitle: 'Időzített feladat szerkesztése',
    createTitle: 'Új időzített feladat',
    editDesc:
      'Frissítse az ütemezést, az utasítást vagy a kézbesítési célt. A módosítások a következő futáskor lépnek érvénybe.',
    createDesc:
      'Ütemezzen automatikusan futtatandó utasítást. Használjon cron-szintaxist vagy természetes kifejezést, például „15 percenként”.',
    nameLabel: 'Név',
    namePlaceholder: 'Reggeli összefoglaló',
    promptLabel: 'Kérés',
    promptPlaceholder: 'Foglalja össze az olvasatlan Slack-szálaimat, és e-mailben küldje el a legjobb 5-öt...',
    frequencyLabel: 'Gyakoriság',
    deliverLabel: 'Kézbesítés ide',
    deliverNeedsHomeChannel: 'előbb állítson be egy otthoni csatornát',
    modelLabel: 'Modell',
    modelDefault: 'Alapértelmezett (globális modell)',
    customScheduleLabel: 'Egyéni ütemezés',
    customPlaceholder: '0 9 * * * vagy hétköznapokon 9:00-kor',
    customHint: 'Cron-kifejezés vagy olyan kifejezések, mint „óránként” vagy „hétköznapokon 9:00-kor”.',
    optional: 'Nem kötelező',
    promptRequired: 'A prompt megadása kötelező.',
    promptScheduleRequired: 'A prompt és az ütemezés megadása kötelező.',
    scheduleRequired: 'Az ütemezés megadása kötelező.',
    scriptOnlyEditHint: 'Csak szkriptes feladat (nincs AI-prompt). Feladatazonosító:',
    saveChanges: 'Változások mentése',
    createAction: 'Cron létrehozása',
    tabs: {
      jobs: 'Feladatok',
      blueprints: 'Tervrajzok'
    },
    blueprints: {
      tab: 'Tervrajzok',
      startFrom: 'Kiindulás',
      custom: 'Egyéni',
      subtitle: 'Kész automatizálások',
      dialogDesc: 'Add meg a részleteket, és ütemezd.',
      scheduleIt: 'Ütemezd',
      scheduling: 'Ütemezés...',
      scheduled: 'Tervrajz ütemezve',
      loading: 'Tervrajzok betöltése...',
      failedLoad: 'Nem sikerült betölteni a tervrajzokat',
      emptyTitle: 'Nincsenek elérhető tervrajzok',
      emptyDesc: 'Ezen a háttérrendszeren nincsenek elérhető automatizálási tervrajzok.'
    },
    runOk: 'Rendben',
    runFailed: 'Sikertelen'
  },
  artifacts: {
    search: 'Artefaktumok keresése...',
    refresh: 'Artefaktumok frissítése',
    refreshing: 'Artefaktumok frissítése...',
    indexing: 'A legutóbbi munkamenet artefaktumainak indexelése',
    tabAll: 'Összes',
    tabImages: 'Képek',
    tabFiles: 'Fájlok',
    tabLinks: 'Hivatkozások',
    noArtifactsTitle: 'Nem találhatók artefaktumok',
    noArtifactsDesc: 'A generált képek és fájlkimenetek itt jelennek meg, ahogy a munkamenetek létrehozzák őket.',
    failedLoad: 'Nem sikerült betölteni az artefaktumokat',
    openFailed: 'Nem sikerült megnyitni',
    itemsImage: 'képek',
    itemsLink: 'hivatkozások',
    itemsFile: 'fájlok',
    itemsGeneric: 'elemek',
    zero: '0',
    rangeOf: (start, end, total) => `${start}–${end} / ${total}`,
    goToPage: (itemLabel, page) => `Ugrás a ${itemLabel} oldalra: ${page}`,
    colTitleLink: 'Hivatkozás címe',
    colTitleFile: 'Név',
    colTitleDefault: 'Cím / név',
    colLocationLink: 'URL',
    colLocationFile: 'Útvonal',
    colLocationDefault: 'Hely',
    colSession: 'Munkamenet',
    kindImage: 'kép',
    kindFile: 'fájl',
    kindLink: 'hivatkozás',
    chat: 'Beszélgetés',
    copyUrl: 'URL másolása',
    copyPath: 'Útvonal másolása'
  },
  sidebar: {
    nav: {
      'new-session': 'Új munkamenet',
      skills: 'Képességek',
      messaging: 'Üzenetküldés',
      artifacts: 'Artefaktumok'
    },
    searchAria: 'Munkamenetek keresése',
    searchPlaceholder: 'Munkamenetek keresése…',
    clearSearch: 'Keresés törlése',
    noMatch: query => `Nincs olyan munkamenet, amely megfelel a(z) „${query}” kifejezésnek.`,
    results: 'Eredmények',
    pinned: 'Rögzítve',
    sessions: 'Munkamenetek',
    cronJobs: 'Cron feladatok',
    groupAriaGrouped: 'Munkamenetek megjelenítése egyetlen listában',
    groupAriaUngrouped: 'Munkamenetek csoportosítása munkaterület szerint',
    showProjects: 'Projektek megjelenítése',
    showSessions: 'Munkamenetek megjelenítése',
    groupTitleGrouped: 'Munkamenetek csoportosításának feloldása',
    groupTitleUngrouped: 'Csoportosítás munkaterület szerint',
    allPinned: 'Itt minden rögzítve van. Oldjon fel egy chatet a legutóbbiak között való megjelenítéshez.',
    shiftClickHint: 'Shift-kattintás egy csevegésre a rögzítéshez',
    noWorkspace: 'Nincs munkaterület',
    noProject: 'Nincs projekt',
    projectEmpty: 'Még nincsenek munkamenetek',
    noSessions: 'Még nincsenek munkamenetek',
    projects: {
      sectionLabel: 'Projektek',
      newButton: 'Új projekt',
      createTitle: 'Új projekt',
      createDesc: 'Nevezzen meg egy munkaterületet, és adjon hozzá egy vagy több mappát.',
      renameTitle: 'Projekt átnevezése',
      addFolderTitle: 'Mappa hozzáadása',
      namePlaceholder: 'pl. Skunkworks',
      foldersLabel: 'Mappák',
      ideaLabel: 'Ötlet',
      ideaPlaceholder: 'Miről szól ez a projekt? (mentés az IDEA.md fájlba)',
      ideaGenerate: 'Ötlet generálása',
      ideaGenerating: 'Generálás…',
      ideaShuffle: 'Sablonok keverése',
      noFolders: 'Még nincs hozzáadott mappa.',
      addFolder: 'Mappa hozzáadása',
      primaryBadge: 'elsődleges',
      removeFolder: 'Eltávolítás',
      create: 'Létrehozás',
      menu: 'Projektműveletek',
      menuRename: 'Átnevezés',
      menuAppearance: 'Megjelenés',
      noColor: 'Nincs szín',
      menuAddFolder: 'Mappa hozzáadása',
      menuSetActive: 'Aktívvá tétel',
      menuDelete: 'Törlés',
      reveal: 'Megjelenítés mappában',
      copyPath: 'Útvonal másolása',
      removeFromSidebar: 'Elrejtés az oldalsávból',
      createFailed: 'Nem sikerült létrehozni a projektet',
      staleBackend:
        'Frissítse az OpenAmer háttérszolgáltatást a projektek létrehozásához — a háttérszolgáltatás régebbi, mint ez az asztali alkalmazás (Beállítások → Frissítések → Háttérszolgáltatás).',
      deleteConfirm:
        'Ezzel eltávolítja a mentett projektet az OpenAmerből. A fájlok, a git-adattárak és a munkafák érintetlenek maradnak.',
      startWork: 'Új munkafa',
      newWorktreeTitle: 'Új munkafa',
      newWorktreeDesc: 'Add meg a munkafa ágának nevét.',
      branchPlaceholder: 'pl. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Ágak keresése…',
      baseBranchNone: 'Nem található ág',
      startWorkFailed: 'Nem sikerült létrehozni a munkafát',
      convertBranch: 'Ág átalakítása…',
      convertBranchTitle: 'Ág átalakítása',
      convertBranchDesc: 'Nyisd meg a kivett ágakat, vagy hozz létre munkafát egy szabad ághoz.',
      convertBranchPlaceholder: 'Ágak keresése…',
      convertBranchInstead: 'Meglévő ág átalakítása',
      branchOpenExisting: 'megnyitás',
      branchSwitchHome: 'Kezdőlapra váltás',
      branchCreateWorktree: 'Új munkafa',
      branchesLoading: 'Ágak betöltése…',
      noBranches: 'Nem található ág',
      removeWorktree: 'Munkafa eltávolítása',
      removeWorktreeFailed: 'Nem sikerült eltávolítani a munkafát (nem commitolt változások?)',
      removeWorktreeConfirm:
        'Távolítsd el a gitből (törli a munkafa könyvtárát; az ág megmarad), vagy csak rejtsd el a sávot az oldalsávból, és hagyd a munkafát a lemezen.',
      removeWorktreeDirty:
        'Ennek a munkafának nem commitolt változásai vannak. Kényszerítve távolítsd el (eldobja ezeket a változásokat), vagy csak rejtsd el a sávot, és hagyd a lemezen.',
      forceRemove: 'Kényszerített eltávolítás',
      enter: label => `Megnyitás ${label}`,
      reorder: label => `Átrendezés ${label}`,
      toggle: label => `Munkamenetek váltása ${label}`,
      back: 'Minden projekt'
    },
    newSessionIn: label => `Új munkamenet ekkor: ${label}`,
    showMoreIn: (count, label) => `További ${count} megjelenítése itt: ${label}`,
    loading: 'Betöltés…',
    loadMore: 'Továbbiak betöltése',
    loadCount: step => `${step} további betöltése`,
    row: {
      pin: 'Rögzítés',
      unpin: 'Rögzítés feloldása',
      copyId: 'ID másolása',
      export: 'Exportálás',
      branchFrom: 'Elágazás',
      rename: 'Átnevezés',
      archive: 'Archiválás',
      newWindow: 'Új ablak',
      hideTabBar: 'Lapsáv elrejtése',
      openInNewTab: 'Megnyitás új lapon',
      openInSplit: 'Megnyitás osztott nézetben',
      copyIdFailed: 'Nem sikerült a munkamenet-azonosító másolása',
      actionsFor: title => `Műveletek: ${title}`,
      sessionActions: 'Munkamenet-műveletek',
      sessionRunning: 'Munkamenet fut',
      needsInput: 'Bemenetre vár',
      waitingForAnswer: 'Válaszodra vár',
      finishedUnread: 'Befejezve — olvasatlan',
      backgroundRunning: 'Háttérfeladat fut',
      handoffOrigin: platform => `Átadva innen: ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Átnevezve',
      renameFailed: 'Átnevezés sikertelen',
      renameTitle: 'Munkamenet átnevezése',
      renameDesc: 'Adj ennek a csevegésnek emlékezetes címet. Törléshez hagyd üresen.',
      untitledPlaceholder: 'Névtelen munkamenet',
      untitledChat: id => `Csevegés ${id}`,
      ageNow: 'most',
      ageDay: 'n',
      ageHour: 'ó',
      ageMin: 'p'
    },
    dateDivider: {
      today: 'Korábban ma',
      yesterday: 'Tegnap',
      thisWeek: 'Korábban a héten',
      lastWeek: 'Múlt héten',
      thisMonth: 'Korábban a hónapban'
    }
  },
  composer: {
    message: 'Üzenet',
    wakingProfile: profile => `Ébredés ${profile}…`,
    placeholderStarting: 'OpenAmer indítása...',
    placeholderReconnecting: 'Újracsatlakozás az OpenAmerhez…',
    placeholderFollowUp: 'Követő üzenet küldése',
    newSessionPlaceholders: [
      'Mit építünk?',
      'Adj feladatot az OpenAmernek',
      'Mi jár a fejedben?',
      'Írd le, mire van szükséged',
      'Mivel foglalkozzunk?',
      'Kérdezz bármit',
      'Kezdd egy céllal'
    ],
    followUpPlaceholders: [
      'Küldj követő üzenetet',
      'Adj hozzá több kontextust',
      'Pontosítsd a kérést',
      'Mi következik?',
      'Folytasd',
      'Vidd még tovább',
      'Módosíts vagy folytasd'
    ],
    startVoice: 'Hangbeszélgetés indítása',
    queueMessage: 'Üzenet sorba állítása',
    steer: 'Az aktuális futás irányítása',
    stop: 'Leállítás',
    send: 'Küldés',
    speaking: 'Beszél',
    transcribing: 'Átírás',
    thinking: 'Gondolkodik',
    muted: 'Némítva',
    listening: 'Hallgat',
    muteMic: 'Mikrofon némítása',
    unmuteMic: 'Mikrofon némításának feloldása',
    stopListening: 'Hallgatás leállítása és küldés',
    stopShort: 'Leállítás',
    endConversation: 'Hangbeszélgetés befejezése',
    endShort: 'Befejezés',
    stopDictation: 'Diktálás leállítása',
    transcribingDictation: 'Diktálás átírása',
    voiceDictation: 'Hangdiktálás',
    speakReplies: 'Válaszok felolvasása',
    stopSpeakingReplies: 'Válaszok felolvasásának leállítása',
    lookupLoading: 'Keresés…',
    lookupNoMatches: 'Nincs találat.',
    lookupTry: 'Próbálja',
    lookupOr: 'vagy',
    commonCommands: 'Gyakori parancsok',
    hotkeys: 'Gyorsbillentyűk',
    helpFooter: 'megnyitja a teljes panelt · Backspace bezárja',
    commandDescs: {
      '/help': 'parancsok + gyorsbillentyűk teljes listája',
      '/clear': 'új munkamenet indítása',
      '/resume': 'korábbi munkamenet folytatása',
      '/details': 'az átirat részletességének szabályozása',
      '/copy': 'a kijelölés vagy az utolsó asszisztensüzenet másolása',
      '/quit': 'kilépés az openamerből'
    },
    hotkeyDescs: {
      'composer.mention': 'fájlok, mappák, URL-ek, git hivatkozása',
      'composer.slash': 'perjeles parancspaletta',
      'composer.help': 'ez a gyors súgó (Delete-re bezárul)',
      'composer.sendNewline': 'küldés · Shift+Enter új sorhoz',
      'composer.sendQueued': 'a következő sorban álló kör elküldése',
      'keybinds.openPanel': 'minden gyorsbillentyű',
      'composer.cancel': 'a felugró panel bezárása · futás megszakítása',
      'composer.history': 'Ciklus felugró / előzmények'
    },
    attachUrlTitle: 'URL csatolása',
    attachUrlDesc: 'Az OpenAmer lehívja az oldalt, és kontextusként hozzáadja ehhez a körhöz.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Add meg a teljes URL-t, pl. ',
    attach: 'Csatolás',
    queued: count => `${count} Sorban`,
    queuedPaused: count => `${count} Sorban — szüneteltetve`,
    attachmentOnly: 'Csak mellékletet tartalmazó kör',
    emptyTurn: 'Üres kör',
    attachments: count => `${count} attachment${count === 1 ? 'melléklet' : 'mellékletek'}`,
    editingInComposer: 'Szerkesztés a beviteli mezőben',
    editingQueuedInComposer: 'Sorban álló kör szerkesztése a beviteli mezőben',
    queueEdit: 'Szerkesztés',
    queueSendNext: 'Tovább',
    queueSend: 'Küldés',
    queueDelete: 'Törlés',
    queueResume: 'Folytatás',
    queueResumeTip: 'Leállítás miatt szüneteltetve — folytasd a sorban álló körök küldését',
    queueStuckTitle: 'A sorban álló üzenet nem lett elküldve',
    queueStuckBody:
      'Egy sorban álló kör küldése ismételten meghiúsult. Még mindig a sorban van — próbáld újra elküldeni.',
    previewUnavailable: 'Előnézet nem érhető el',
    previewLabel: label => `Előnézet ${label}`,
    couldNotPreview: label => `Nem sikerült előnézni: ${label}`,
    removeAttachment: label => `${label} eltávolítása`,
    dictating: 'Diktálás',
    preparingAudio: 'Hang előkészítése',
    speakingResponse: 'Válasz felolvasása',
    readingAloud: 'Felolvasás',
    themeSuggestions: 'Asztali témajavaslatok',
    noMatchingThemes: 'Nincs egyező téma.',
    themeTryPre: 'Próbálja ki ',
    themeTryPost: '.',
    attachLabel: 'Csatolás',
    files: 'Fájlok…',
    folder: 'Mappa…',
    images: 'Képek…',
    pasteImage: 'Kép beillesztése',
    url: 'URL…',
    promptSnippets: 'Utasítástöredékek…',
    tipPre: 'Tipp: írja be ',
    tipPost: ' fájlok beágyazott hivatkozásához.',
    snippetsTitle: 'Kéréstöredékek',
    snippetsDesc: 'Válassz kezdőkérést, és szúrd be a szerkesztőbe.',
    dropFiles: 'Húzz ide fájlokat csatoláshoz',
    dropSession: 'Húzd ide a csevegés hivatkozásához',
    snippets: {
      codeReview: {
        label: 'Kódellenőrzés',
        description:
          'Vizsgáld át a jelenlegi változtatást regressziók, kimaradt szélsőséges esetek és hiányzó tesztek szempontjából.',
        text: 'Nézd át ezt hibák, regressziók és hiányzó tesztek szempontjából.'
      },
      implementationPlan: {
        label: 'Megvalósítási terv',
        description: 'Vázolj fel egy megközelítést a kód módosítása előtt, hogy a diff fókuszált maradjon.',
        text: 'Készíts tömör megvalósítási tervet a kód módosítása előtt.'
      },
      explainThis: {
        label: 'Magyarázd el ezt',
        description: 'Mutasd be a kijelölt kód működését, és hivatkozz a kulcsfájlokra.',
        text: 'Magyarázd el, hogyan működik ez, és mutasd meg a kulcsfájlokat.'
      }
    },
    promptLab: {
      title: 'Prompt labor',
      description: 'Keress, böngéssz témák szerint, vagy mentsd el saját promptjaidat.',
      searchPlaceholder: 'Promptok keresése',
      saved: 'Mentett promptok',
      savedEmpty: 'Még nincsenek mentett promptok',
      topicsTitle: 'Témák',
      showLess: 'Kevesebb',
      showMore: 'Több',
      filterAll: 'Összes',
      filterCore: 'OpenAmer',
      filterOwn: 'Sajátjaim',
      empty: 'Nincs találat',
      emptyHint: 'Válassz másik témát, vagy töröld a keresést.',
      newPrompt: 'Új prompt',
      newPromptTitle: 'Cím',
      newPromptBody: 'Prompt szövege [helyőrzőkkel]',
      savePrompt: 'Prompt mentése',
      cancelPrompt: 'Mégse',
      bookmark: 'Prompt könyvjelzőzése',
      unsavePrompt: 'Könyvjelző eltávolítása',
      removePrompt: 'Prompt törlése',
      suggestedByCore: 'OpenAmer javasolta',
      createdByYou: 'Általad létrehozva',
      insertHint: 'egy promptra kattintva beilleszti a szerkesztőbe',
      topics: {
        analyze: 'Elemzés',
        ask: 'Kérdezés',
        assist: 'Segítség',
        followUp: 'Utánkövetés',
        code: 'Kódolás',
        create: 'Létrehozás',
        edit: 'Szerkesztés',
        learn: 'Tanulás',
        optimize: 'Optimalizálás',
        personalize: 'Személyre szabás',
        prepare: 'Előkészítés',
        troubleshoot: 'Hibaelhárítás'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Hasonlítsd össze az AI-támogatott elemzést a manuális elemzéssel [cél] esetén: erősségek, vakfoltok, és melyik módszer nyer melyik esetben.',
          title: 'AI és manuális elemzés összehasonlítása'
        },
        'compare-options': {
          body: 'Sorold fel [A lehetőség] és [B lehetőség] előnyeit és hátrányait [projekt] esetén ugyanazon kritériumok mentén, majd indoklással javasolj egyet.',
          title: 'A és B lehetőség mérlegelése'
        },
        'compare-history': {
          body: 'Hasonlítsd össze, hogyan teljesítettek [projektek vagy megközelítések] [időszak] alatt, és vond ki a még érvényes tanulságokat.',
          title: 'Korábbi teljesítmény összehasonlítása'
        },
        'summarize-differences': {
          body: 'Foglald össze táblázatban [1. eszköz] és [2. eszköz] fő különbségeit [felhasználási eset] esetén: képesség, költség, ráfordítás, kockázat.',
          title: 'Eszközkülönbségek összefoglalása'
        },
        'root-cause': {
          body: 'Elemezd a [tünet] jelenséget, és válaszd szét a kiváltó okot a mellékhatástól. Minden hipotézisnél nevezd meg azt az ellenőrzést, amely megcáfolná.',
          title: 'Ok és tünet szétválasztása'
        },
        'measure-claim': {
          body: 'Az állításom: [állítás]. Határozd meg a pontos mérést, amely bizonyítaná vagy cáfolná, majd hajtsd végre, és add meg a számot.',
          title: 'Állítás méréssé alakítása'
        },
        'clarify-scope': {
          body: 'Mielőtt megvalósítod a [feladat] feladatot, tedd fel nekem az öt kérdést, amelyek válaszai a leginkább befolyásolnák a tervezést.',
          title: 'Tisztázás építés előtt'
        },
        'challenge-assumptions': {
          body: 'Sorold fel az összes feltételezést, amelyet ez a terv [area] területre vonatkoztat. Jelöld, melyek ellenőrzöttek és melyek találgatások.',
          title: 'Tedd láthatóvá a rejtett feltételezéseket'
        },
        'whats-missing': {
          body: 'Mi hiányzik itt ahhoz, hogy [goal] késznek tekintse? Nevezd meg külön a bizonyítékok, a tesztek, a dokumentáció és a hibakezelés hiányosságait.',
          title: 'Mi hiányzik még'
        },
        'decision-record': {
          body: 'Írj rövid döntési jegyzőkönyvet a [decision] döntéshez: kontextus, mérlegelt lehetőségek, választás, következmények és ami visszafordítaná.',
          title: 'Írj döntési jegyzőkönyvet'
        },
        'second-opinion': {
          body: 'Legyél szkeptikus bírálója a [plan or code] elemnek. Hol fogadnál rá, hogy elsőként elhasal, és mi a legolcsóbb védelem ellene?',
          title: 'Kérj második véleményt'
        },
        'plan-my-day': {
          body: 'Rendezd a nyitott munkákat ebben a projektben hatás szerint, és válassz ki három dolgot, amit ma meg kell tennem, mindegyikhez az indoklással.',
          title: 'Tervezd meg a napomat'
        },
        'summarize-thread': {
          body: 'Foglald össze ezt a beszélgetést: meghozott döntések, nyitott kérdések és mi következik. Legfeljebb 150 szó.',
          title: 'Foglald össze ezt a szálat'
        },
        'draft-reply': {
          body: 'Fogalmazz választ a [message] üzenetre a saját hangomban: rövid, tényszerű, töltelék nélkül. Nevezd meg az egyetlen dolgot, amit még tőlük várok.',
          title: 'Fogalmazz választ'
        },
        checklist: {
          body: 'Alakítsd a [goal] célt sorrendbe rendezett ellenőrzőlistává, elemenként egy ellenőrző lépéssel, hogy semmit ne lehessen bizonyíték nélkül késznek jelölni.',
          title: 'Alakítsd ezt ellenőrzőlistává'
        },
        'meeting-notes': {
          body: 'Alakítsd ezeket a jegyzeteket teendőkké tulajdonossal és következő lépéssel, majd sorold fel, ami még nyitott.',
          title: 'Jegyzetekből teendők'
        },
        'resume-work': {
          body: 'Olvasd el a projekt jelenlegi állapotát, és mondd meg pontosan, hol álltunk meg, mi ellenőrzött, és mi a következő egyetlen lépés.',
          title: 'Folytasd ott, ahol abbahagytuk'
        },
        'find-open-todos': {
          body: 'Keresd meg a projektben a TODO, FIXME és félbevágott kódútvonalakat, majd rangsorold őket a kockázatuk szerint, ha magukra hagyjuk.',
          title: 'Találd meg a nyitott szálakat'
        },
        'recap-session': {
          body: 'Foglald össze az utolsó munkamenetet a [topic] témában: mi változott a lemezen, mi csak állítás volt, és mi még bizonyítékot igényel.',
          title: 'Foglald össze az utolsó munkamenetet'
        },
        'catch-up-changes': {
          body: 'Mutasd meg, mi változott ebben a repóban [date or commit] óta, és válaszd el a működési változásokat az átalakításoktól és a formázástól.',
          title: 'Változások áttekintése'
        },
        'restore-context': {
          body: 'Építsd újra a [task] kontextusát a repóból és a jegyzetekből: mit csinál, hogyan tesztelik, és hol szokott elromlani.',
          title: 'Kontextusom visszaállítása'
        },
        'code-review': {
          body: 'Vizsgáld át az aktuális változást regressziók, kihagyott szélső esetek és hiányzó tesztek szempontjából. Jelentsd a megállapításokat súlyosság szerint, fájllal és sorral.',
          title: 'Kódellenőrzés'
        },
        'implementation-plan': {
          body: 'Írj rövid implementációs tervet a kód módosítása előtt: fájlok, változtatások sorrendje, kockázatok, és hogyan ellenőrzöl minden lépést.',
          title: 'Implementációs terv'
        },
        'explain-this': {
          body: 'Magyarázd el, hogyan működik, és mutasd a kulcsfájlokat: belépési pont, adatfolyam, és a nem nyilvánvaló rész.',
          title: 'Magyarázd el ezt a kódot'
        },
        'write-tests': {
          body: 'Írd meg a hiányzó teszteket ehhez a változáshoz, beleértve egy olyat, amely a javítás előtt elbukik. Futtasd őket, és mutasd a kimenetet.',
          title: 'A hiányzó tesztek megírása'
        },
        'find-bug': {
          body: 'Találd meg, miért fordul elő [symptom]. Egyszerre egy hipotézist alkoss, méréssel bizonyítsd vagy cáfold, és csak utána módosítsd a kódot.',
          title: 'A hiba megtalálása'
        },
        'tighten-diff': {
          body: 'Csökkentsd ezt a változást a legkisebb diffre, amely megoldja a problémát. Sorold fel, mit hagynál ki, és miért.',
          title: 'Tartsd kicsinek a diffet'
        },
        'scaffold-feature': {
          body: 'Vázolj fel egy [feature] funkciót végig: adatmodell, belépési pont, tesztek és dokumentáció. Nevezd meg minden létrehozott fájlt.',
          title: 'Funkció vázolása'
        },
        'write-readme': {
          body: 'Írj README-t ehhez a projekthez: mit csinál, hogyan futtatod, hogyan ellenőrzöd, hogy működik, és az ismert korlátok.',
          title: 'A README megírása'
        },
        'api-endpoint': {
          body: 'Adj hozzá egy végpontot a [resource] erőforráshoz: útvonal, validáció, hibás esetek és egy teszt minden esethez. Kövesd a meglévő mintákat.',
          title: 'Végpont hozzáadása'
        },
        'ui-component': {
          body: 'Építsd meg a [component] komponenst a meglévő primitívekkel: betöltési, üres, hiba- és teljes állapot, valamint billentyűzetes elérés.',
          title: 'UI komponens létrehozása'
        },
        'sample-data': {
          body: 'Generálj valósághű mintaadatokat a [entity] entitáshoz: 20 sor, amelyek feltárják azokat a szélső eseteket, amelyeknek a UI-nak el kell viselnie.',
          title: 'Mintaadatok generálása'
        },
        'rename-across': {
          body: 'Nevezd át [old name]-et [new name]-re mindenütt, ahol előfordul, a tesztekben, a dokumentációban és a konfigurációban is. Szerkesztés előtt mutasd a listát.',
          title: 'Átnevezés a kódalapban'
        },
        'extract-function': {
          body: 'Vond ki a [block] blokkot egy elnevezett függvénybe, teszttel együtt. Tartsd változatlanul a viselkedést, és indokold, miért jó a név.',
          title: 'Függvény kivonása'
        },
        'migrate-api': {
          body: 'Migráld a [call site] hívási helyet az [new API]-ra. Sorold fel az összes viselkedésbeli különbséget, és fedj le mindegyiket egy teszttel.',
          title: 'Migrálás az új API-ra'
        },
        'update-deps': {
          body: 'Frissítsd a [dependency] függőséget a legújabb kompatibilis verzióra, futtasd le az ellenőrzéseket, és jelentsd, mi tört el, a javító diff-fel.',
          title: 'Függőségek frissítése'
        },
        'format-pass': {
          body: 'Futtasd le a formázót a [path] útvonalon külön commitként, hogy a következő valódi változtatás olvasható legyen. Bizonyítsd, hogy a diff kizárólag formázási.',
          title: 'Csak formázási kör'
        },
        'tour-codebase': {
          body: 'Adj egy olvasási túrát ehhez a kódalaphoz: az öt fájlt, amelyek a legtöbbet elmagyarázzák, megfelelő sorrendben, mindegyikhez egy mondattal.',
          title: 'Kódalap bejárása'
        },
        'teach-concept': {
          body: 'Taníts meg a [concept] fogalmat abból kiindulva, amit már tudsz a [related thing] kapcsán, egy kidolgozott példával és egy csapdával.',
          title: 'A fogalom megtanítása'
        },
        'trace-dataflow': {
          body: 'Kövesd végig a [value] értékét attól, hol belép a rendszerbe, addig, ahol tárolják és megjelenítik. Nevezd meg minden ugrást fájl és függvény szerint.',
          title: 'Adatfolyam végigkövetése'
        },
        'quiz-me': {
          body: 'Kérdezz rólam öt kérdést a [topic] témában, egyre nehezebbekkel, majd magyarázd el, amelyeket elrontottam.',
          title: 'Kérdezz rólam'
        },
        'reading-list': {
          body: 'Adj egy rövid olvasólistát a [topic] témához: először az elsődleges források, mindegyiknél, hogy mit válaszol meg, és mit nem.',
          title: 'Olvasólista összeállítása'
        },
        'profile-hotpath': {
          body: 'Profilozd a [path or function] útvonalat vagy függvényt, és nevezd meg a három legnagyobb költséget számokkal. Ne változtass semmit, amíg a mérés nem ismétlődik meg.',
          title: 'A forró útvonal profilozása'
        },
        'reduce-tokens': {
          body: 'Feleadd a [prompt or request] tokenköltségét anélkül, hogy elveszítenéd azokat a részeket, amelyek megváltoztatják a választ. Mutasd az előtte és utána állapotot.',
          title: 'Tokenköltség csökkentése'
        },
        'cache-plan': {
          body: 'Tervezd meg a [call] gyorsítótárát: kulcs, érvénytelenítés, elavulási kockázat és az a teszt, amely bizonyítja, hogy elavult olvasás nem fordulhat elő.',
          title: 'Gyorsítótár hozzáadása'
        },
        'query-tuning': {
          body: 'Tedd gyorsabbá a [query] lekérdezést, és mutasd meg a tervet előtte és utána. Ha a terv nem változik, mondd meg, és állj le.',
          title: 'Lekérdezés hangolása'
        },
        'bundle-size': {
          body: 'Magyarázd el, mitől nőtt a [bundle] [size]-tal, és távolítsd el viselkedésváltozás nélkül. Bizonyítsd a méretkülönbséget.',
          title: 'Csomag méretének csökkentése'
        },
        'set-tone': {
          body: 'Mostantól [hangnem, pl. nyers és rövid] stílusban válaszolj. A kód és a commitok maradjanak angolul.',
          title: 'Hangnem beállítása'
        },
        'set-format': {
          body: 'Először az eredménnyel válaszolj, majd legfeljebb három kiegészítő sorral. Se bevezetés, se összefoglaló a végén.',
          title: 'Válaszformátum beállítása'
        },
        'define-boundaries': {
          body: 'Jegyezd meg ezeket a szabályokat ehhez a projekthez: mindig [do this], soha [do that]. Alkalmazd őket újra kérdezés nélkül.',
          title: 'Tennivalók és tiltások meghatározása'
        },
        'remember-context': {
          body: 'Tárold tartós kontextusként: [fact]. Használd a jövőbeli munkamenetekben kérdezés nélkül.',
          title: 'Kontextus megjegyzése'
        },
        'explain-my-style': {
          body: 'Olvasd el az utolsó üzeneteimet, és írd le a munkastílusomat öt pontban, majd mondd meg, min kellene változtatnod, hogy illeszkedj hozzá.',
          title: 'Stílusom kiolvasása'
        },
        'release-checklist': {
          body: 'Írd meg a [version] kiadási ellenőrzőlistáját: mi van ellenőrizve, mi kerül kiadásra, mit hirdetnek meg, és mi a visszaállítási feltétel.',
          title: 'Kiadási ellenőrzőlista'
        },
        'migration-plan': {
          body: 'Írd meg a [change] migrációs tervét: a lépések sorrendje, mi fut le biztonságosan kétszer, és hogyan ellenőrizd az egyes szakaszokat.',
          title: 'Migrációs terv'
        },
        'test-plan': {
          body: 'Írd meg a [feature] teszttervét: a lényeges esetek, egy-egy teszt mindegyikhez, és melyiket írnád meg először.',
          title: 'Tesztterv'
        },
        'risk-register': {
          body: 'Sorold fel a [plan] kockázatait valószínűséggel, hatással és mindegyikhez a legolcsóbb korai jelzéssel.',
          title: 'Kockázati nyilvántartás'
        },
        'rollback-plan': {
          body: 'Írd meg a [change] visszaállítási tervét: a pontos visszalépések, milyen adatokat kell megőrizni, és hogyan bizonyítsd, hogy a visszaállítás működött.',
          title: 'Visszaállítási terv'
        },
        'debug-repro': {
          body: 'Építsd fel a [bug] legkisebb reprodukcióját, és mutasd meg, hogy elbukik. Javítás csak megbízható repro után.',
          title: 'Reprodukció készítése'
        },
        'read-stacktrace': {
          body: 'Olvasd el ezt a stack trace-t, nevezd meg az első hozzánk tartozó frame-et, és mondd meg, milyen állapotban volt a kód akkor.',
          title: 'Stack trace olvasása'
        },
        'flaky-test': {
          body: 'Derítsd ki, miért flaky a [test]: időzítés, megosztott állapot vagy a környezet? Jelentsd a bizonyítékokat, aztán javítsd az okot.',
          title: 'Flaky teszt megzabolázása'
        },
        'env-diff': {
          body: 'Hasonlítsd össze a környezetet, ahol a [thing] működik, azzal, ahol elbukik: verziók, útvonalak, env változók, jogosultságok.',
          title: 'Környezetek összehasonlítása'
        },
        'recover-state': {
          body: 'Ez az állapot sérült: [symptom]. Állapítsd meg, mi van még épen, mentsd biztonságba, majd javítsd egy-egy ellenőrizhető lépéssel.',
          title: 'Sérült állapot helyreállítása'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ügynökök',
    background: count => `${count} Háttér`,
    subagents: count => `${count} Subagent${count === 1 ? 'Alügynök' : 'Alügynökök'}`,
    todos: (done, total) => `Feladatok ${done}/${total}`,
    running: 'Fut',
    stop: 'Leállítás',
    dismiss: 'Elvetés',
    exit: code => `kilépés ${code}`,
    coding: {
      title: 'Munkakönyvtár',
      noBranch: 'Nincs ág',
      detached: 'leválasztott',
      clean: 'Tiszta',
      changed: count => `${count} módosult`,
      ahead: count => `${count} előrébb`,
      behind: count => `${count} lemaradva`,
      review: 'Áttekintés',
      close: 'Bezárás',
      openChanges: 'Módosítások megnyitása',
      openFile: 'Fájl megnyitása',
      stage: 'Stagelés',
      unstage: 'Stagelés visszavonása',
      stageAll: 'Összes stagelése',
      viewAsTree: 'Megjelenítés faként',
      viewAsList: 'Megjelenítés listaként',
      revert: 'Visszavonás',
      revertAll: 'Összes visszavonása',
      revertConfirm: 'Eldobod a fájl módosításait, és visszaállítod a commitolt állapotba? Ezt nem lehet visszavonni.',
      revertAllConfirm:
        'Eldobod az összes módosítást, és visszaállítod a fájlokat a commitolt állapotba? Ezt nem lehet visszavonni.',
      staged: 'Stagelt',
      noChanges: 'Nincs módosítás',
      notRepo: 'Nem git-tár',
      noDiff: 'Nincs megjeleníthető diff',
      scopeUncommitted: 'Commitolatlan',
      scopeBranch: 'Ág',
      scopeLastTurn: 'Utolsó forduló',
      commit: 'Commitolás',
      commitAndPush: 'Commitolás & push',
      commitPlaceholder: 'Üzenet (⌘↵ a commitoláshoz)',
      generateCommitMessage: 'Commitüzenet generálása',
      stopGenerating: 'Generálás leállítása',
      createPr: 'PR létrehozása',
      openPr: 'PR megnyitása',
      ghMissing: 'Telepítsd a GitHub CLI-t (gh), és jelentkezz be a PR-ek megnyitásához',
      agentShip: 'Kérd meg az OpenAmer-t, hogy nyisson PR-t',
      agentShipPrompt:
        'Nézze át a jelenlegi módosításokat, commitolja őket egy egyértelmű conventional commit üzenettel, pusholja az ágat, és nyisson pull requestet.',
      newBranch: 'Új ág',
      branchOffFrom: base => `Új ág ebből: ${base}`,
      switchTo: branch => `Váltás erre: ${branch}`,
      switchFailed: branch => `Nem sikerült erre váltani: ${branch}`,
      worktrees: 'Munkafák'
    }
  },
  updates: {
    stages: {
      idle: 'Felkészülés…',
      prepare: 'Felkészülés…',
      fetch: 'Letöltés…',
      pull: 'Majdnem kész…',
      pydeps: 'Befejezés…',
      update: 'OpenAmer frissítése…',
      rebuild: 'Asztali alkalmazás újraépítése…',
      restart: 'OpenAmer újraindítása…',
      done: 'Frissítés kész',
      manual: 'Frissítés a terminálból',
      guiSkew: 'Asztali alkalmazás frissítése',
      error: 'Frissítés szüneteltetve'
    },
    checking: 'Frissítések keresése…',
    checkFailedTitle: 'Nem sikerült ellenőrizni a frissítéseket',
    tryAgain: 'Próbálja újra',
    notAvailableTitle: 'Frissítés nem érhető el',
    unsupportedMessage: 'Az OpenAmer ezen verziója nem tudja magát frissíteni az alkalmazáson belülről.',
    connectionRetry: 'Ellenőrizze a kapcsolatot, és próbálja újra.',
    latestBody: 'A legújabb verziót futtatja.',
    latestBodyBackend: 'A backend a legfrissebb verziót futtatja.',
    allSetTitle: 'Minden rendben',
    availableTitle: 'Új frissítés elérhető',
    availableBody: 'Az OpenAmer új verziója készen áll a telepítésre.',
    availableTitleBackend: 'Backend frissítés elérhető',
    availableBodyBackend: 'A csatlakoztatott OpenAmer backend újabb verziója készen áll a telepítésre.',
    availableBodyNoChangelog:
      'Újabb verzió áll rendelkezésre. A kiadási jegyzékek nem érhetők el ehhez a telepítési típushoz.',
    updateNow: 'Frissítés most',
    maybeLater: 'Talán később',
    moreChanges: count => `+ ${count} more change${count === 1 ? 'változás' : 'változások'} included.`,
    manualTitle: 'Frissítés a terminálból',
    manualBody:
      'Az OpenAmer-t a parancssorból telepítetted, ezért a frissítések is ott futnak. Illeszd be ezt a terminálba:',
    manualPickedUp: 'Az OpenAmer legközelebbi indításakor felveszi az új verziót.',
    guiSkewTitle: 'Asztali alkalmazás frissítése',
    guiSkewBody:
      'A backend frissült, de az asztali alkalmazás csomagja nem változott. Frissítsd vagy telepítsd újra az OpenAmer asztali alkalmazást (AppImage / .deb / .rpm), hogy egyezzen.',
    copy: 'Másolás',
    copied: 'Másolva',
    done: 'Kész',
    applyingBody:
      'Az OpenAmer frissítő saját ablakban veszi át a folyamatot, és a befejezés után automatikusan újraindítja az OpenAmer-t. Kérjük, ne indítsd újra az OpenAmer-t, amíg frissül.',
    applyingBodyBackend:
      'A távoli backend alkalmazza a frissítést, majd újraindul. Az OpenAmer automatikusan újracsatlakozik, amikor visszatér.',
    applyingClose: 'Ez az ablak bezáródik a frissítés futása közben, majd az OpenAmer magától újra megnyílik.',
    errorTitle: 'A frissítés nem fejeződött be',
    errorBody: 'Ne aggódj — semmi sem veszett el. Most újra próbálhatod.',
    notNow: 'Most nem',
    applyStatus: {
      preparing: 'Backend frissítése…',
      pulling: 'Háttérrendszer frissítése…',
      restarting: 'A háttérrendszer újraindul a frissítés betöltéséhez…',
      notAvailable: 'A frissítés nem érhető el ehhez a háttérrendszerhez.',
      failed: 'A háttérrendszer frissítése nem sikerült.',
      noReturn:
        'A háttérrendszer nem állt vissza. Lehet, hogy a frissítés nem fejeződött be – ellenőrizd a háttérrendszer gazdagépét.'
    },
    appErrors: {
      updateLocked:
        'A frissítés megszakítva: egy másik OpenAmer-ablak vagy egy openamer-t futtató terminál nyitva tartja ezt a telepítést. Zárd be, és próbáld újra.',
      updateFailed: 'A frissítés nem fejeződött be. Semmi baj – semmi sem veszett el. Most újra próbálkozhatsz.'
    }
  },
  install: {
    stageStates: {
      pending: 'Függőben',
      running: 'Telepítés',
      succeeded: 'Kész',
      skipped: 'Kihagyva',
      failed: 'Sikertelen'
    },
    oneTimeTitle: 'Az OpenAmer egyszeri telepítést igényel',
    unsupportedDesc: platform =>
      `Az automatikus telepítés első indításkor még nem érhető el a ${platform} rendszeren. Nyissa meg a Terminált, és futtassa az alábbi parancsot, majd indítsa újra ezt az alkalmazást. A későbbi indítások kihagyják ezt a lépést.`,
    installCommand: 'Telepítési parancs',
    copyCommand: 'Parancs másolása',
    viewDocs: 'Telepítési dokumentáció megtekintése',
    installTo: 'Ide telepít:',
    retryAfterRun: 'Lefuttattam -- újrapróbálás',
    setupChoiceTitle: 'OpenAmer Desktop beállítása',
    setupChoiceDesc:
      'Csatlakoztassa ezt az alkalmazást egy már futtatott OpenAmer-átjáróhoz, vagy telepítse az OpenAmer programot helyben erre a számítógépre.',
    connectExistingTitle: 'Csatlakozás meglévő OpenAmer-hez',
    connectExistingShort: 'Meglévőhöz csatlakozás',
    connectExistingDesc:
      'Távoli háttérrendszer használata munkamenet-tokennel vagy böngészős bejelentkezéssel. Nem indul helyi telepítés.',
    installLocalTitle: 'OpenAmer telepítése helyben',
    installLocalDesc:
      'Töltse le az OpenAmer programot, hozza létre a Python-környezetét, és futtassa a háttérrendszert ezen a számítógépen.',
    localStartUnavailable:
      'A helyi telepítés nem indult el. Indítsa újra az OpenAmer Desktop alkalmazást, és próbálja újra.',
    remoteSetupTitle: 'Csatlakozás meglévő OpenAmer-hez',
    remoteSetupDesc:
      'Adja meg az átjáró URL-címét. Az OpenAmer Desktop felismeri, hogy tokentre vagy böngészős bejelentkezésre van-e szükség.',
    remoteUrlTitle: 'Átjáró URL',
    remoteUrlDesc: 'Használja az OpenAmer-átjáró alap URL-címét, távoli esetén a https:// részt is beleértve.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Az átjáró hitelesítésének felismerése...',
    probeError: 'Nem sikerült elérni azt az OpenAmer átjárót.',
    identityProvider: 'az identitásszolgáltatója',
    authTitle: 'Hitelesítés',
    authNeedsOauth: provider => `Jelentkezzen be ${provider} használatával az átjáró tesztelése előtt.`,
    authSignedIn: 'A böngészős bejelentkezés befejeződött.',
    connected: 'Csatlakozva',
    signIn: 'Bejelentkezés',
    signInWith: provider => `Bejelentkezés ${provider} használatával`,
    enterUrlFirst: 'Először adja meg az átjáró URL-jét.',
    signInIncomplete: 'A bejelentkezési ablak bezárult a hitelesítés befejezése előtt.',
    tokenTitle: 'Munkamenet-token',
    tokenDesc: 'Illessze be a munkamenet-tokent a távoli átjáró .env fájljából.',
    pasteSessionToken: 'Munkamenet-token beillesztése',
    incompleteSignInTest: 'Jelentkezzen be az OAuth-védett átjáró tesztelése előtt.',
    incompleteTokenTest: 'Adjon meg munkamenet-tokent az átjáró tesztelése előtt.',
    testConnection: 'Kapcsolat tesztelése',
    testSucceeded: (baseUrl, version) => `Csatlakozva ehhez: ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Alkalmaz és csatlakozzon újra',
    backToSetup: 'Vissza',
    failedTitle: 'A telepítés sikertelen',
    settingUpTitle: 'OpenAmer Agent beállítása',
    finishingTitle: 'Befejezés',
    failedDesc:
      'Egy telepítési lépés sikertelen volt. Windowson ez akkor fordulhat elő, ha egy másik OpenAmer CLI vagy asztali példány fut. Állítsa le a futó OpenAmer példányokat, majd próbálja újra. Nézze meg az alábbi részleteket vagy az asztali naplót a teljes jegyzőkönyvhöz.',
    activeDesc:
      'Ez egy egyszeri beállítás. Az OpenAmer telepítője letölti a függőségeket, és konfigurálja a gépét. A későbbi indítások kihagyják ezt a lépést.',
    progress: (completed, total) => `${completed} / ${total} lépés teljesítve`,
    currentStage: stage => ` -- most: ${stage}`,
    fetchingManifest: 'Telepítőjegyzék lekérése...',
    error: 'Hiba',
    hideOutput: 'Telepítő kimenetének elrejtése',
    showOutput: 'Telepítő kimenetének megjelenítése',
    lines: count => `${count} line${count === 1 ? 'sor' : 'sorok'}`,
    noOutput: 'Még nincs kimenet.',
    cancelling: 'Megszakítás...',
    cancelInstall: 'Telepítés megszakítása',
    transcriptSaved: 'A teljes jegyzőkönyv mentve ide:',
    copiedOutput: 'Másolva!',
    copyOutput: 'Kimenet másolása',
    reloadRetry: 'Újratöltés és újrapróbálás'
  },
  onboarding: {
    headerTitle: 'Kezdjük el az OpenAmer Agent beállítását.',
    headerDesc: 'Csatlakoztasson egy modellszolgáltatót a csevegéshez. A legtöbb lehetőség egy kattintással elérhető.',
    preparingInstall:
      'Az OpenAmer befejezi a telepítést. Ez első indításkor általában kevesebb mint egy percet vesz igénybe.',
    starting: 'OpenAmer indítása…',
    lookingUpProviders: 'Szolgáltatók keresése...',
    collapse: 'Összecsukás',
    otherProviders: 'Egyéb szolgáltatók',
    haveApiKey: 'Van API-kulcsom',
    chooseLater: 'Később választok szolgáltatót',
    recommended: 'Ajánlott',
    connected: 'Csatlakoztatva',
    featuredPitch: 'Egy előfizetés, 300+ élvonalbeli modell — ez az ajánlott módja az OpenAmer futtatásának',
    fireworksPitch: 'Közvetlen modell API — Fireworks által hosztolt élvonalbeli modellek',
    openRouterPitch: 'Egy kulcs, több száz modell — jó alapértelmezés',
    apiKeyOptions: {
      fireworks: {
        short: 'közvetlen modell API',
        description: 'Közvetlen hozzáférés a Fireworks AI által hosztolt modellekhez.'
      },
      openrouter: {
        short: 'egy kulcs, sok modell',
        description: 'Több száz modellt kínál egyetlen kulcs mögött. Jó alapértelmezés új telepítésekhez.'
      },
      openai: {
        short: 'GPT-szintű modellek',
        description: 'Közvetlen hozzáférés az OpenAI modellekhez.'
      },
      gemini: {
        short: 'Gemini modellek',
        description: 'Közvetlen hozzáférés a Google Gemini modellekhez.'
      },
      xai: {
        short: 'Grok modellek',
        description: 'Közvetlen hozzáférés az xAI Grok modellekhez.'
      },
      local: {
        short: 'saját üzemeltetésű',
        description:
          'Irányítsd az OpenAmer-t egy helyi vagy saját üzemeltetésű, OpenAI-kompatibilis végpontra (vLLM, llama.cpp, Ollama stb.).'
      }
    },
    backToSignIn: 'Vissza a bejelentkezéshez',
    getKey: 'Kulcs beszerzése',
    replaceCurrent: 'Jelenlegi érték cseréje',
    pasteApiKey: 'API-kulcs beillesztése',
    localApiKeyPlaceholder: 'API-kulcs (nem kötelező — csak ha a végpontod kéri)',
    couldNotSave: 'Nem sikerült menteni a hitelesítő adatot.',
    connecting: 'Kapcsolódás',
    update: 'Frissítés',
    flowSubtitles: {
      pkce: 'Megnyitja a böngészőt a bejelentkezéshez, majd itt folytatódik',
      device_code: 'Megnyit egy ellenőrző oldalt a böngésződben — OpenAmer automatikusan csatlakozik',
      external: 'Jelentkezz be egyszer a terminálban, majd térj vissza a csevegéshez'
    },
    startingSignIn: provider => `Bejelentkezés indítása ehhez: ${provider}...`,
    verifyingCode: provider => `Kód ellenőrzése ezzel: ${provider}...`,
    connectedProvider: provider => `${provider} csatlakozva`,
    connectedPicking: provider => `${provider} csatlakozva. Alapértelmezett modell kiválasztása...`,
    signInFailed: 'A bejelentkezés nem sikerült. Próbáld újra.',
    pickDifferentProvider: 'Válassz másik szolgáltatót',
    signInWith: provider => `Bejelentkezés ezzel: ${provider}`,
    openedBrowser: provider => `A böngésződben megnyitottuk: ${provider}.`,
    authorizeThere: 'Ott engedélyezd az OpenAmer-t.',
    copyAuthCode: 'Másold ki az engedélyezési kódot, majd illeszd be alább.',
    pasteAuthCode: 'Engedélyezési kód beillesztése',
    reopenAuthPage: 'Engedélyezési oldal újbóli megnyitása',
    autoBrowser: provider =>
      `A böngésződben megnyitottuk: ${provider}. Ott engedélyezd az OpenAmer-t, és automatikusan csatlakozol — nem kell semmit másolni vagy beilleszteni.`,
    reopenSignInPage: 'Bejelentkező oldal újbóli megnyitása',
    waitingAuthorize: 'Várjuk, hogy engedélyezd...',
    externalPending: provider =>
      `A ${provider} saját CLI-jén keresztül jelentkezik be. Futtasd ezt a parancsot egy terminálban, majd térj vissza, és válaszd a „Bejelentkeztem” lehetőséget:`,
    signedIn: 'Bejelentkeztem',
    deviceCodeOpened: provider => `Megnyitottuk a ${provider} oldalt a böngészőjében. Írja be ezt a kódot:`,
    reopenVerification: 'Ellenőrző oldal újranyitása',
    copy: 'Másolás',
    defaultModel: 'Alapértelmezett modell',
    freeTier: 'Ingyenes szint',
    pro: 'Profi',
    free: 'Ingyenes',
    price: (input, output) => `${input} be / ${output} ki Mtok-onként`,
    change: 'Módosítás',
    startChatting: 'Kezdés',
    docs: provider => `${provider} dokumentum`
  },
  modelPicker: {
    title: 'Modell váltása',
    current: 'aktuális:',
    unknown: '(ismeretlen)',
    search: 'Szolgáltatók és modellek szűrése...',
    noModels: 'Nem található modell.',
    addProvider: 'Szolgáltató hozzáadása',
    loadFailed: 'A modellek betöltése nem sikerült',
    noAuthenticatedProviders: 'Nincs hitelesített szolgáltató.',
    pro: 'Profi',
    proNeedsSubscription: 'A Pro modellekhez fizetős OpenAmer-előfizetés szükséges.',
    free: 'Ingyenes',
    freeTier: 'Ingyenes szint',
    priceTitle: 'Bemenet / kimenet ára millió tokenenként',
    wasPrice: 'volt'
  },
  modelVisibility: {
    title: 'Modellek',
    search: 'Modellek keresése',
    noAuthenticatedProviders: 'Nincsenek hitelesített szolgáltatók.',
    addProvider: 'Szolgáltató hozzáadása…'
  },
  shell: {
    windowControls: 'Ablakvezérlők',
    paneControls: 'Panelvezérlők',
    appControls: 'Alkalmazásvezérlők',
    modelMenu: {
      search: 'Modellek keresése',
      noModels: 'Nem található modell',
      editModels: 'Modellek szerkesztése…',
      refreshModels: 'Modellek frissítése',
      fast: 'Gyors'
    },
    modelOptions: {
      noOptions: 'Nincs beállítás ehhez a modellhez',
      options: 'Beállítások',
      thinking: 'Gondolkodás',
      fast: 'Gyors',
      effort: 'Erőfeszítés',
      minimal: 'Minimális',
      low: 'Alacsony',
      medium: 'Közepes',
      high: 'Magas',
      xhigh: 'Extra magas',
      max: 'Maximum',
      ultra: 'Ultra',
      updateFailed: 'A modellbeállítás frissítése sikertelen',
      fastFailed: 'A gyors mód frissítése sikertelen'
    },
    gatewayMenu: {
      gateway: 'Átjáró',
      connected: 'Csatlakozva',
      connecting: 'Csatlakozás',
      offline: 'Kapcsolat nélküli',
      inferenceReady: 'Inferencia kész',
      inferenceNotReady: 'Inferencia nem kész',
      checkingInference: 'Inferencia ellenőrzése',
      disconnected: 'Kapcsolat bontva',
      openSystem: 'Rendszerpanel megnyitása',
      connection: label => `Kapcsolat: ${label}`,
      recentActivity: 'Legutóbbi tevékenység',
      viewAllLogs: 'Összes napló megtekintése →',
      messagingPlatforms: 'Üzenetküldő platformok'
    },
    approvalMode: {
      title: 'Jóváhagyási mód',
      ariaLabel: mode => `Jóváhagyási mód: ${mode}`,
      manual: 'Kézi',
      manualDescription: 'Kérdezzen a jóváhagyást igénylő műveletek előtt',
      smart: 'Okos',
      smartDescription: 'Automatikusan értékelje a műveleteket, és szükség esetén kérdezzen',
      off: 'Ki',
      offDescription: 'Futtatás jóváhagyási kérések nélkül'
    },
    statusbar: {
      unknown: 'ismeretlen',
      restart: 'újraindítás',
      update: 'frissítés',
      updateInProgress: 'Frissítés folyamatban',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commitok'} behind ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Háttérrendszer v${version}`,
      clientLabel: version => `kliens v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Távoli: ${host}`,
      connectionCloud: host => `Felhő: ${host}`,
      connectionCloudTooltip: host => `Csatlakozva az OpenAmer Felhőhöz itt: ${host} · kattintson a kezeléshez`,
      connectionSshTooltip: host => `SSH-n keresztül csatlakozva: ${host} · kattintson a kezeléshez`,
      connectionRemoteTooltip: host => `Csatlakozva a távoli háttérrendszerhez: ${host} · kattintson a kezeléshez`,
      backendLabel: version => `háttérrendszer v${version}`,
      commit: sha => `véglegesítés ${sha}`,
      branch: branch => `ág ${branch}`,
      closeCommandCenter: 'Parancsközpont bezárása',
      openCommandCenter: 'Parancsközpont megnyitása',
      showTerminal: 'Terminál megjelenítése',
      hideTerminal: 'Terminál elrejtése',
      gateway: 'Átjáró',
      gatewayReady: 'kész',
      gatewayNeedsSetup: 'beállítás szükséges',
      gatewayChecking: 'ellenőrzés',
      gatewayConnecting: 'csatlakozás',
      gatewayOffline: 'kapcsolat nélküli',
      gatewayRestarting: 'újraindítás…',
      gatewayTitle: 'OpenAmer következtetési átjáró állapota',
      agents: 'Ügynökök',
      closeAgents: 'Ügynökök bezárása',
      openAgents: 'Ügynökök megnyitása',
      subagents: count => `${count} subagent${count === 1 ? 'alügynök' : 'alügynökök'}`,
      failed: count => `${count} sikertelen`,
      running: count => `${count} fut`,
      cron: 'Időzítő',
      openCron: 'Cron-feladatok megnyitása',
      webhooks: 'Webhookok',
      openWebhooks: 'Webhookok megnyitása',
      starmap: 'Memóriagráf',
      openStarmap: 'Memóriagráf megnyitása',
      turnRunning: 'Fut',
      currentTurnElapsed: 'Aktuális kör eltelt ideje',
      contextUsage: 'Kontextushasználat',
      contextUsagePanel: {
        categories: {
          conversation: 'Beszélgetés',
          mcp: 'MCP',
          memory: 'Memória',
          rules: 'Szabályok',
          skills: 'Készségek',
          subagent_definitions: 'Alügynök-definíciók',
          system_prompt: 'Rendszerprompt',
          tool_definitions: 'Eszközdefiníciók'
        },
        empty: 'Még nincs kontextusadat',
        loading: 'Részletek betöltése…',
        percentFull: percent => `${percent}% Teljes`,
        title: 'Kontextus használata',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Kontextus használat részletei',
      session: 'Sesszió',
      runtimeSessionElapsed: 'LefutottRUNTIME sesszió',
      yoloOn:
        'YOLO bekapcsolva — veszélyes parancsok automatikus jóváhagyása. Kattintson a kikapcsoláshoz. Shift+click globálisan kapcsolja.',
      yoloOff:
        'YOLO kikapcsolva — Kattintson a veszélyes parancsok automatikus jóváhagyásához. Shift+click globálisan kapcsolja.',
      modelNone: 'nincs',
      noModel: 'nincs modell',
      switchModel: 'Modell váltása',
      openModelPicker: 'Modellválasztó megnyitása',
      modelPinned: 'Ön által rögzítve; az új csevegések ezt használják a Beállítások alapértelmezett értéke helyett',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Jobb oldalsáv',
    panelsAria: 'Jobb oldalsáv panelek',
    files: 'Fájlrendszer',
    terminal: 'Terminál',
    noFolderSelected: 'Nincs kiválasztott mappa',
    changeCwdTitle: 'Munkamappa módosítása',
    remotePickerTitle: 'Távoli mappa választása',
    remotePickerDescription: 'A csatlakoztatott backend mappái böngészése.',
    remotePickerSelect: 'Mappa kiválasztása',
    folderTip: cwd => `${cwd} — kattintson a mappa módosításához`,
    openFolder: 'Mappa megnyitása',
    refreshTree: 'Fa frissítése',
    collapseAll: 'Össze collapse',
    previewUnavailable: 'Előnézet nem érhető el',
    couldNotPreview: path => `Nem sikerült előnézeti megjeleníteni: ${path}`,
    noProjectTitle: 'Nincs projekt',
    noProjectBody: 'Nyisson meg egy projektet a fájlok böngészéséhez és a változtatások áttekintéséhez.',
    noProjectOpen: 'Nincs megnyitott projekt',
    noDiffs: 'Nincsenek különbségek',
    unreadableTitle: 'Nem olvasható',
    unreadableBody: error => `Nem sikerült beolvasni ezt a mappát (${error}).`,
    emptyTitle: 'Üres',
    emptyBody: 'Ez a mappa üres.',
    treeErrorTitle: 'Fa hiba',
    treeErrorBody: 'A fájlfa hiba történt ennek a mappának megjelenítése közben.',
    tryAgain: 'Próbálja újra',
    loadingTree: 'Fájlfa betöltése',
    loadingFiles: 'Fájlok betöltése',
    terminalHide: 'Terminál elrejtése',
    terminalsAria: 'Terminálok',
    terminalNew: 'Új terminál',
    terminalCloseOthers: 'Többiek bezárása',
    terminalCloseAll: 'Összes bezárása',
    addToChat: 'Chathez adása'
  },
  preview: {
    tab: 'Előnézet',
    closeTab: label => `Bezárás ${label}`,
    closeOthers: 'Többi bezárása',
    closeToRight: 'Jobbra lévők bezárása',
    closeAll: 'Összes bezárása',
    closePane: 'Előnézeti panel bezárása',
    loading: 'Előnézet betöltése',
    unavailable: 'Előnézet nem érhető el',
    opening: 'Megnyitás...',
    hide: 'Elrejtés',
    openPreview: 'Előnézet megnyitása',
    openInBrowser: 'Böngészőben megnyitás',
    linkHint: '⌘/Ctrl-kattintás az előnézeti panelhez',
    sourceLineTitle: 'Kattintson a kijelöléshez · shift-kattintás a bővítéshez · húzza a szerkesztőbe',
    source: 'FORRÁS',
    renderedPreview: 'ELŐNÉZET',
    diff: 'KÜLÖNBSÉG',
    unknownSize: 'ismeretlen méret',
    binaryTitle: 'Ez egy bináris fájlnak tűnik',
    binaryBody: label => `A ${label} előnézete olvashatatlan szöveget tartalmazhat.`,
    largeTitle: 'Ez a fájl nagy',
    largeBody: (label, size) => `A ${label} mérete ${size}. Az OpenAmer csak az első 512 KB-ot fogi megjeleníteni.`,
    previewAnyway: 'Előnézetet kérelmezem',
    truncated: 'Az első 512 KB megjelenítése.',
    noInlineTitle: 'Nincs beépített előnézet',
    noInlineBody: mimeType => `A ${mimeType || 'This file type'} fájlt mégis hozzá lehet kapcsolni kontextusként.`,
    edit: 'Szerkesztés',
    editing: 'Szerkesztés folyamatban',
    unsavedChanges: 'Mentetlen módosítások',
    saveFailed: message => `Nem sikerült menteni: ${message}`,
    diskChangedTitle: 'A fájl megváltozott a lemezen',
    diskChangedBody:
      'Ez a fájl megváltozott, mióta megnyitotta. Felülírja a saját verziójával, vagy elveti a módosításait, és újratölti?',
    overwrite: 'Felülírás',
    discardReload: 'Elvetés és újratöltés',
    console: {
      deselect: 'Bejegyzés kijelölésének megszüntetése',
      select: 'Bejegyzés kiválasztása',
      copyFailed: 'Nem sikerült a konzolkimenet másolása',
      copyEntry: 'Bejegyzés másolása',
      sendEntry: 'Bejegyzés küldése csevegésbe',
      messages: count => `${count} konzolüzenet`,
      resize: 'Előnézeti konzol átméretezése',
      title: 'Előnézeti konzol',
      selected: count => `${count} kiválasztva`,
      sendToChat: 'Küldés csevegésbe',
      copySelected: 'Kijelöltek másolása vágólapra',
      copyAll: 'Összes másolása vágólapra',
      copy: 'Másolás',
      clear: 'Kiürítés',
      empty: 'Még nincsenek konzolüzenetek.',
      promptHeader: 'Előnézeti konzol:',
      sentTitle: 'Elküldve csevegésbe',
      sentMessage: count => `${count} naplóbejegyzés ${count === 1 ? 'y' : 'ies'} hozzáadva a bevitelmezőhöz`
    },
    web: {
      appFailedToBoot: 'Az előnézeti alkalmazás nem indult el',
      serverNotFound: 'A kiszolgáló nem található',
      failedToLoad: 'Az előnézet betöltése sikertelen',
      tryAgain: 'Újrapróbálás',
      restarting: 'Az OpenAmer újraindul...',
      askRestart: 'Kérje meg az OpenAmer-t a szerver újraindítására',
      lookingRestart: taskId => `Az OpenAmer előnézeti szervert keres az újraindításhoz (${taskId})`,
      restartingTitle: 'Előnézeti szerver újraindítása',
      restartingMessage: 'Az OpenAmer a háttérben dolgozik. A folyamatot az előnézeti konzolon követheti.',
      startRestartFailed: message => `Nem sikerült elindítani a szerver újraindítását: ${message}`,
      restartFailed: 'A szerver újraindítása sikertelen',
      hideConsole: 'Előnézeti konzol elrejtése',
      showConsole: 'Előnézeti konzol megjelenítése',
      hideDevTools: 'Előnézeti fejlesztői eszközök elrejtése',
      openDevTools: 'Előnézeti fejlesztői eszközök megnyitása',
      finishedRestarting: message =>
        `Az OpenAmer befejezte az előnézeti szerver újraindítását${message ? `: ${message}` : ''}`,
      failedRestarting: message => `A szerver újraindítása sikertelen: ${message}`,
      unknownError: 'ismeretlen hiba',
      restartedTitle: 'Az előnézeti szerver újraindult',
      reloadingNow: 'Az előnézet most újratöltődik.',
      restartFailedTitle: 'Az előnézet újraindítása sikertelen',
      restartFailedMessage: 'Az OpenAmer nem tudta újraindítani a szervert.',
      stillWorking:
        'Az OpenAmer még dolgozik, de az újraindítási eredmény még nem érkezett meg. A szerverparancs az előtérben futhat.',
      workspaceReloading: 'A munkaterület megváltozott, az előnézet újratöltése',
      fileChanged: url => `Fájl módosult, előnézet újratöltése: ${url}`,
      filesChanged: (count, url) => `${count} fájlváltozás, előnézet újratöltése: ${url}`,
      watchFailed: message => `Nem sikerült figyelni az előnézeti fájlt: ${message}`,
      moduleMimeDescription:
        'A modulparancsfájlok rossz MIME-típussal kerülnek kiszolgálásra. Ez általában azt jelenti, hogy egy statikus fájlszerver a Vite/React alkalmazást szolgálja ki a projekt fejlesztői szervere helyett.',
      loadFailedConsole: (code, message) => `Betöltés sikertelen${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Az előnézeti oldal nem érhető el.',
      openTarget: url => `Megnyitás ${url}`,
      fallbackTitle: 'Előnézet'
    }
  },
  zones: {
    showHeader: 'Fejléc megjelenítése',
    hideHeader: 'Fejléc elrejtése',
    minimize: 'Minimalizálás',
    restore: 'Visszaállítás',
    closeRunningTitle: 'Bezárja a futó lapot?',
    closeRunningBody:
      'Ez a csevegés még dolgozik (vagy a bemenetedre vár). A lap bezárása elrejti — a munkamenet megőrzi a haladását, és az oldalsávból újra megnyitható.',
    closeRunningConfirm: 'Lap bezárása',
    closeOthers: 'Többi bezárása',
    closeToRight: 'Jobbra lévő lapok bezárása',
    closeAll: 'Összes bezárása',
    newSessionTab: 'Új munkamenet lap',
    split: dir => `Felosztás ${dir}`,
    move: dir => `Mozgatás ${dir}`,
    dirUp: 'fel',
    dirDown: 'le',
    dirLeft: 'balra',
    dirRight: 'jobbra',
    pluginDisabled: pluginId => `A "${pluginId}" bővítmény letiltva`,
    pluginDisabledBody: 'Engedélyezze újra a Beállítások → Bővítmények menüben, hogy visszakerüljön a panel.',
    missingPane: paneId => `hiányzó panel: ${paneId}`,
    editTitle: 'Elrendezések',
    editHint:
      'Válasszon elrendezést, vagy húzza a paneleket a zónák közé. A felosztáshoz kattintson jobb gombbal egy zónára.',
    reset: 'Visszaállítás',
    templates: 'Sablonok',
    custom: 'Egyéni',
    newGridLayout: 'Új rácsos elrendezés',
    saveCurrentAs: 'A jelenlegi elrendezés mentése sablonként',
    nameLayoutPlaceholder: 'Az elrendezés elnevezése…',
    deletePreset: name => `Törlés ${name}`,
    zoneEditorTitle: 'Zónaszerkesztő',
    editorHintPre: 'kattintson a felosztáshoz · ',
    editorHintPost:
      ' átfordítja a vonalat · húzzon át zónák között az egyesítéshez · a közös szélek húzásával méretezhet',
    templateColumns: 'Oszlopok',
    templateRows: 'Sorok',
    templateGrid: 'Rács',
    templatePriority: 'Prioritás',
    zoneTag: index => `zóna ${index}`,
    mergeZones: count => `${count} zóna egyesítése`,
    customZoneName: count => `Egyedi ${count}-zóna`,
    layoutNamePlaceholder: fallback => `Elrendezés neve (${fallback})`,
    saveApply: 'Mentés és alkalmazás',
    notExpressible: 'ez az elrendezés egymásba kapcsolódik (szélkerék) — beágyazott felosztásként még nem ábrázolható',
    zoneCount: count => `${count} zóna`
  },
  assistant: {
    thread: {
      loadingSession: 'Munkamenet betöltése',
      showEarlier: 'Korábbi üzenetek megjelenítése',
      loadingResponse: 'OpenAmer választ tölt be',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Gondolkodik',
      today: time => `Ma, ${time}`,
      yesterday: time => `Tegnap, ${time}`,
      copy: 'Másolás',
      refresh: 'Frissítés',
      moreActions: 'További műveletek',
      branchNewChat: 'Elágazás új csevegésben',
      dismissError: 'Hiba elvetése',
      readAloudFailed: 'Felolvasás sikertelen',
      preparingAudio: 'Hang előkészítése...',
      stopReading: 'Felolvasás leállítása',
      readAloud: 'Felolvasás',
      editMessage: 'Üzenet szerkesztése',
      expandMessage: 'Üzenet kibontása',
      scrollToBottom: 'Görgetés az aljára',
      stop: 'Leállítás',
      restorePrevious: 'Előző ellenőrzőpont visszaállítása',
      restoreCheckpoint: 'Ellenőrzőpont visszaállítása',
      restoreFromHere: 'Ellenőrzőpont visszaállítása — újrafuttatás ebből az utasításból',
      restoreTitle: 'Visszaállítás erre az ellenőrzőpontra?',
      restoreBody: 'Minden a jelenlegi utasítás után törölve lesz a beszélgetésből, és az utasítás újralefut.',
      restoreConfirm: 'Visszaállítás és újraindítás',
      restoreNext: 'Következő ellenőrlégi pont visszaállítása',
      goForward: 'Tovább',
      sendEdited: 'Szerkesztett üzenet küldése',
      attachingFile: 'Csatolás...'
    },
    approval: {
      gatewayDisconnected: 'Az OpenAmer gateway nem csatlakoztatva',
      sendFailed: 'A jóváhagyási válasz nem küldhető el',
      run: 'Futtatás',
      command: 'Parancs',
      moreOptions: 'További jóváhagyási lehetőségek',
      allowSession: 'Engedélyezés ehhez a munkamenethez',
      alwaysAllowMenu: 'Mindig engedélyezze...',
      jumpToApproval: 'Jóváhagyás szükséges',
      reject: 'Elutasítás',
      alwaysTitle: 'Mindig engedélyezze ezt a parancsot?',
      alwaysDescription: pattern =>
        `Ez hozzáadja a „${pattern}” mintát a maradandó engedélyezési listájához (~/.openamer/config.yaml). Az OpenAmer többé nem fog kérdezni az ilyen parancsokról — sem ebben, sem későbbi munkamenetben.`,
      alwaysAllow: 'Mindig engedélyezze'
    },
    clarify: {
      notReady: 'A pontosító kérés még nincs kész',
      gatewayDisconnected: 'Az OpenAmer gateway nem csatlakoztatva',
      sendFailed: 'A pontosító válasz nem küldhető el',
      loadingQuestion: 'Kérdés betöltése...',
      other: 'Egyéb (írja be a választ)',
      placeholder: 'Írja be a választ...',
      skip: 'Ugrálás',
      skipped: 'Kihagyva',
      continueLabel: 'Folytatás',
      lateAnswer: (question, choice) => `Válasz: "${question}" — a válaszom: ${choice}`,
      lateAnswerTip: 'Piszkozat készítése ebből a válaszból utóüzenetként',
      lateAnswerHint: 'Ez a kérdés már nem várakozik. Válassz egy opciót, és készíts belőle utóüzenet-piszkozatot.'
    },
    tool: {
      code: 'Kód',
      copyCode: 'Kód másolása',
      renderingImage: 'Kép renderelése',
      copyOutput: 'Kimenet másolása',
      copyCommand: 'Parancs másolása',
      copyContent: 'Tartalom másolása',
      copyUrl: 'URL másolása',
      copyResults: 'Eredmények másolása',
      copyQuery: 'Lekérdezés másolása',
      copyFile: 'Fájl másolása',
      copyPath: 'Útvonal másolása',
      outputAlt: 'Eszköz kimenete',
      rawResponse: 'Nyers válasz',
      copyActivity: 'Tevékenység másolása',
      recoveredOne: 'Helyreállt 1 sikertelen lépés után',
      recoveredMany: count => `Helyreállt ${count} sikertelen lépés után`,
      failedOne: '1 lépés sikertelen',
      failedMany: count => `${count} lépés sikertelen`,
      statusRunning: 'Fut',
      statusError: 'Hiba',
      statusRecovered: 'Helyreállítva',
      statusDone: 'Kész',
      actions: {
        read: 'Olvasva',
        reading: 'Olvasás',
        opened: 'Megnyitva',
        opening: 'Megnyitás',
        failedToOpen: 'Megnyitás sikertelen',
        searched: 'Keresés kész',
        searching: 'Keresés',
        ran: 'Futtatva',
        running: 'Futás',
        ranCode: 'Kód futtatva',
        runningCode: 'Szkriptezés'
      },
      prefixes: {
        browser: 'Böngésző',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Fut: ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Fut: ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Oldalelemre kattintva',
          pending: 'Oldalelem kattintása',
          pendingAction: 'Kattintás'
        },
        browser_fill: {
          done: 'Űrlapmező kitöltve',
          pending: 'Űrlapmező kitöltése',
          pendingAction: 'Kitöltés'
        },
        browser_navigate: {
          done: 'Oldal megnyitva',
          pending: 'Oldal megnyitása',
          pendingAction: 'Megnyitás'
        },
        browser_snapshot: {
          done: 'Oldalpillanatkép rögzítve',
          pending: 'Oldalpillanatkép rögzítése',
          pendingAction: 'Rögzítés'
        },
        browser_take_screenshot: {
          done: 'Képernyőkép rögzítve',
          pending: 'Képernyőkép rögzítése',
          pendingAction: 'Rögzítés'
        },
        browser_type: {
          done: 'Az oldalon gépelt',
          pending: 'Gépelés az oldalon',
          pendingAction: 'Gépelés'
        },
        clarify: {
          done: 'Kérdést tett fel',
          pending: 'Kérdés feltevése',
          pendingAction: 'Kérdezés'
        },
        cronjob: {
          done: 'Cron-feladat',
          pending: 'Cron-feladat ütemezése',
          pendingAction: 'Ütemezés'
        },
        edit_file: {
          done: 'Fájl szerkesztve',
          pending: 'Fájl szerkesztése',
          pendingAction: 'Szerkesztés'
        },
        execute_code: {
          done: 'Kód futtatva',
          pending: 'Szkriptelés',
          pendingAction: 'Szkriptelés'
        },
        image_generate: {
          done: 'Kép generálva',
          pending: 'Kép generálása',
          pendingAction: 'Generálás'
        },
        list_files: {
          done: 'Fájlok listázva',
          pending: 'Fájlok listázása',
          pendingAction: 'Listázás'
        },
        patch: {
          done: 'Fájl javítva',
          pending: 'Fájl javítása',
          pendingAction: 'Javítás'
        },
        read_file: {
          done: 'Fájl beolvasva',
          pending: 'Fájl beolvasása',
          pendingAction: 'Beolvasás'
        },
        search_files: {
          done: 'Fájlok keresve',
          pending: 'Fájlok keresése',
          pendingAction: 'Keresés'
        },
        session_search_recall: {
          done: 'Munkamenet-előzmények átkutatva',
          pending: 'Munkamenet-előzmények keresése',
          pendingAction: 'Keresés'
        },
        terminal: {
          done: 'Parancs futtatva',
          pending: 'Parancs futtatása',
          pendingAction: 'Futtatás'
        },
        todo: {
          done: 'Teendők frissítve',
          pending: 'Teendők frissítése',
          pendingAction: 'Frissítés'
        },
        vision_analyze: {
          done: 'Kép elemezve',
          pending: 'Kép elemzése',
          pendingAction: 'Elemzés'
        },
        web_extract: {
          done: 'Weboldal beolvasva',
          pending: 'Weboldal olvasása',
          pendingAction: 'Olvasás'
        },
        web_search: {
          done: 'Webes keresés kész',
          pending: 'Webes keresés',
          pendingAction: 'Keresés'
        },
        write_file: {
          done: 'Fájl szerkesztve',
          pending: 'Fájl szerkesztése',
          pendingAction: 'Szerkesztés'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Az OpenAmer átjáró nincs csatlakoztatva',
    sudoSendFailed: 'Nem sikerült elküldeni a sudo jelszót',
    secretSendFailed: 'Nem sikerült elküldeni a titkot',
    sudoTitle: 'Rendszergazdai jelszó',
    sudoDesc:
      'Az OpenAmernek sudo jelszóra van szüksége egy emelt szintű parancs futtatásához. A jelszót csak a helyi ügynöködnek küldjük el.',
    sudoPlaceholder: 'sudo jelszó',
    secretTitle: 'Titok szükséges',
    secretDesc: 'Az OpenAmernek hitelesítő adatra van szüksége a folytatáshoz.',
    secretPlaceholder: 'titkos érték'
  },
  desktop: {
    audioReadFailed: 'Nem sikerült beolvasni a felvett hangot',
    sessionUnavailable: 'Munkamenet nem elérhető',
    createSessionFailed: 'Nem sikerült új munkamenetet létrehozni',
    promptFailed: 'Utasítás sikertelen',
    providerCredentialRequired: 'Adjon hozzá szolgáltatói hitelesítő adatot az első üzenet elküldése előtt.',
    emptySlashCommand: 'üres perjelparancs',
    desktopCommands: 'Asztali parancsok',
    skillCommandsAvailable: count => `${count} készségparancs érhető el.`,
    warningLine: message => `figyelmeztetés: ${message}`,
    yoloArmed: 'YOLO élesítve ebben a csevegésben',
    yoloOff: 'YOLO kikapcsolva',
    yoloSystem: active => `YOLO ${active ? 'be' : 'ki'} for this session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Nem sikerült átváltani a YOLO-t',
    profileStatus: current =>
      `Profil: ${current}. Használja a /profile <name> parancsot vagy az „Új munkamenet” választót, ha másik profilban szeretne csevegni.`,
    unknownProfile: 'Ismeretlen profil',
    noProfileNamed: (target, available) => `Nincs „${target}” nevű profil. Elérhető: ${available}`,
    newChatsProfile: name => `Az új csevegések a ${name} profilt használják.`,
    setProfileFailed: 'Nem sikerült beállítani a profilt',
    sttDisabled: 'A beszédfelismerés le van tiltva a beállításokban.',
    stopFailed: 'Leállítás sikertelen',
    regenerateFailed: 'Újragenerálás sikertelen',
    editFailed: 'Szerkesztés sikertelen',
    resumeFailed: 'Folytatás sikertelen',
    resumeStrandedTitle: 'Nem sikerült betölteni ezt a munkamenetet',
    resumeStrandedBody:
      'A munkamenethez való kapcsolódás sikertelen volt, és az automatikus újrapróbálkozások feladták. Ellenőrizze, hogy fut az átjáró, majd próbálja újra.',
    resumeRetry: 'Újrapróbálás',
    nothingToBranch: 'Nincs mit elágaztatni',
    branchNeedsChat: 'Elágaztatás előtt indítson vagy folytasson csevegést.',
    sessionBusy: 'A munkamenet foglalt',
    branchStopCurrent: 'Állítsa le az aktuális kört a csevegés elágaztatása előtt.',
    branchNoText: 'Ebben az üzenetben nincs szöveg, amelyből elágaztathatna.',
    branchTitle: n => `Piszkozat: Elágazás #${n}`,
    branchFailed: 'Elágaztatás nem sikerült',
    deleteFailed: 'Törlés nem sikerült',
    archived: 'Archiválva',
    archiveFailed: 'Archiválás nem sikerült',
    cwdChangeFailed: 'A munkakönyvtár módosítása nem sikerült',
    cwdStagedTitle: 'Munkakönyvtár beállítva',
    cwdStagedMessage:
      'Indítsa újra a desktop háttéralkalmazást a munkakönyvtár módosításainak alkalmazásához ebben az aktív munkamenetben.',
    modelSwitchFailed: 'Modellváltás nem sikerült',
    sessionExported: 'Munkamenet exportálva',
    sessionExportFailed: 'A munkamenet exportálása nem sikerült',
    imageSaved: 'Kép mentve',
    downloadStarted: 'Letöltés indítva',
    restartToUseSaveImage: 'Indítsa újra az OpenAmer Desktop alkalmazást a Kép mentése funkció használatához.',
    restartToSaveImages: 'Indítsa újra az OpenAmer Desktop alkalmazást a képek mentéséhez',
    imageDownloadFailed: 'Képletöltés nem sikerült',
    openImage: 'Kép megnyitása',
    downloadImage: 'Kép letöltése',
    savingImage: 'Kép mentése',
    imagePreviewFailed: 'Kép előnézete nem sikerült',
    imageAttach: 'Kép csatolása',
    imageWriteFailed: 'Nem sikerült a képet lemezre írni.',
    imageAttachFailed: 'Kép csatolása nem sikerült',
    attachImages: 'Képek csatolása',
    clipboard: 'Vágólap',
    noClipboardImage: 'Nem található kép a vágólapon',
    clipboardPasteFailed: 'Beillesztés a vágólapról nem sikerült',
    dropFiles: 'Húzza ide a fájlokat',
    handoff: {
      pickPlatform: 'Válasszon útvonalat',
      success: platform => `Átadva: ${platform}. Bármikor folytathatja itt.`,
      systemNote: platform => `↻ Átadva: ${platform} — bármikor folytathatja itt.`,
      failed: error => `Az átadás nem sikerült: ${error}`,
      timedOut: 'Időtúllépés az átjáróra való várakozás közben. Fut a `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Valami hiba történt',
    boundaryTitle: 'Valami elromlott a felületen',
    boundaryDesc: 'A nézet váratlan hibába ütközött. A beszélgetései és beállításai biztonságban vannak.',
    reloadWindow: 'Ablak újratöltése',
    openLogs: 'Naplók megnyitása'
  },
  ui: {
    search: {
      clear: 'Keresés törlése'
    },
    pagination: {
      label: 'lapozás',
      previous: 'Előző',
      previousAria: 'Ugrás az előző oldalra',
      next: 'Következő',
      nextAria: 'Ugrás a következő oldalra'
    },
    sidebar: {
      title: 'Oldalsáv',
      description: 'Megjeleníti a mobil oldalsávot.',
      toggle: 'Oldalsáv váltása'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Az OpenAmer Agent készen áll.',
          'Mit építünk ma?',
          'Kezdj bárhol.',
          'A munkaterületed egyetlen prompt távolságra.',
          'Készen állok, amint te is.'
        ],
        bodies: [
          'Tégy fel egy kérdést, illessz be egy hibát, vagy mutass egy tárházat. Olvasok kódot, futtatok eszközöket és segítek a kiadásban.',
          'Fogalmazd meg a feladatot saját szavaidban. Kiválasztom a megfelelő eszközöket, elmagyarázom a tervet, és egyeztetek veled a kockázatos lépések előtt.',
          'Adj meg egy fájlútvat, egy traceback-et vagy egy vázlatos ötletet. Kinyomozom, javaslom a következő lépéseket, és minden visszafordítható marad.',
          'Keresés a tárházban, fájlok szerkesztése, tesztek futtatása, PR-ok nyitása. Mondd meg a célt, és én intézem a rutinfeladatokat.',
          'Írj egy feladatot, kérdést vagy egy kódrészletet. Emlékszem a munkamenetre, hivatkozom a forrásaimra, és megállok kérdezni, ha nem vagyok biztos.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ mit hackelünk?',
          '*nyújtózkodik* készen állok a kódolásra, nya',
          'mrrp! új munkamenet nyitva',
          'farok fel, karmok behúzva',
          'nyaaa~ OpenAmer jelentkezik'
        ],
        bodies: [
          'illessz be egy fájlt, kapkodj egy hibán, vagy dobj egy tárházat. ráugrom a hibás tesztekre és tiszta diffeket hagyok hátra, nyan~',
          'leírd a feladatot. javítom, tesztelem és dorom a PR-odat. vigyázz - lenyikolom a használatlan importokat!',
          'adj egy célt és én üldözöm azt a kódbázisban. olvasás, szerkesztés, futtatás - mindegyik rángató farokkal.',
          'illessz be egy hibát vagy egy tervet. úgy debugolok, mint ahogy vadászom: csendben, alaposan, és néha hirtelen rohansom',
          'mondd csak egy szót és elolvasom a fájlaidat, futtatom a teszteidet, és egy rendezett committel összegömbölyödöm magam az ágadban.'
        ]
      },
      concise: {
        headlines: ['Kész.', 'Várás a bemenetre', 'Indulás.', 'Készen állok', 'Szerinted'],
        bodies: [
          'Leírd a feladatot. Megcsinálom.',
          'Illessz be kódot, hibákat vagy egy célt. Rövid válaszok, gyors szerkesztések.',
          'Kérdezz. Olvasok fájlokat, futtatom a teszteket, küldöm a javításokat. Nincs töltelékké.',
          'Egy sor is elég. Csak akkor részletezem, ha fontos.',
          'Parancs, kérdés vagy fájlútvonal. A töbit én intézem.'
        ]
      },
      creative: {
        headlines: [
          'Egy üres tárház, egy váró kurzor',
          'Friss vászon, meleg fordító',
          'Készítsünk valamit',
          'Új fájl, új lehetőségek',
          'A múza bekapcsolva'
        ],
        bodies: [
          'Mit építsünk? Illessz be egy ötletet, egy félig törött függvényt vagy egy álmot. Formálomlele',
          'Adj egy szintillálást - egy funkciót, egy refaktort, egy vad prototípust - és kóddá alakítom, amit futtathatsz.',
          'Leírja azt a dolgot, ami még nem létezik. Teszteket, fájlokat és API-kat gyűjtök egy működő vázlatba.',
          'Hozzon egy szándékot, ne specifikációt. Gyorsan prototípozhatunk, később finomítunk, és átírhatjuk a világot a margón',
          'Mondd meg, mit üldözöl. Remixelem a példákat, adaptálom a részleteket, és egy rendezett commitot hagyok hátra.'
        ]
      },
      helpful: {
        headlines: [
          'Készen állok, amint te is',
          'Miben segíthetek ma?',
          'Kezdjük',
          'Mondd, mire van szükséged',
          'Szia, itt az OpenAmer'
        ],
        bodies: [
          'Kérj meg, hogy nyisssak egy repót, futtassak teszteket, javítsak egy hibát vagy készítsek egy PR-tervezetet. Együtt megyünk végig a lépéseken.',
          'Mutass egy fájlt, illessz be egy hibát, vagy írd le, mit építesz. Onnan átveszem.',
          'Próbáld: vérevezessem a diffjeidet, futtassam a tesztcsomagot, vagy magyarázzam el ezt a függvényt. Kérdezz bármit a kódodról.',
          'Szerkeszthetek fájlokat, futtathatok parancsokat, kereshetek a webben, és végigsegíthetek a bonyolult hibákon. Csak írd le a feladatot.',
          'Osztj meg egy repó útvonalat vagy egy kérdést a kezdéshez. Világos válaszokat adok, és linkelek vissza a módosított fájlokhoz.'
        ]
      },
      hype: {
        headlines: [
          'MEGINDULUNK! KÉSZ A KIADÁS!',
          'OPENAMER ONLINE. HAJRÁ!',
          'Új szesszió, végtelen győzelmek',
          'TELJESEN BEÁLLÍTVA',
          'Kész. Nagyon kész. Túlságosan kész.'
        ],
        bodies: [
          'Illessz be azt a hibát, azt a repót, azt a vad funkció ötletet - TELJESEN KONCENTRÁLOK. Tiszta diffek. Zöld tesztek. MOST.',
          'Dobd ide a feladatot, és nézd, ahogy dolgozom. Fájlok elolvasva, tesztek futtatva, PR-ok nyitva - ma NEM veszítünk, barátom.',
          'Hozd a legdurvább hibát, amivel rendelkezel. Olvasok, javítok, tesztelek, commitolok, mintha tőle függene az életem. MEGYÜNK.',
          'Írd le a feladatot. Átrepítek a fájlokon, szétzúzd a hibás teszteket, és egy olyan commitot hagyok, ami KICKAL. Go go go.',
          'Apró elütés vagy hatalmas refaktorálás - mindegy. Ma tiszta kódot szállítok. Nevezd a feladatot, és DOLGOZZUNK.'
        ]
      },
      kawaii: {
        headlines: [
          'sziaaa! készen állok segíteni! (^_^)',
          'openamer-chan itt van! <3',
          'kódoljunk együtt!! :3',
          'várom a kívánságodat~',
          'kész és boldog vagyok! (>.<)'
        ],
        bodies: [
          'illessz be egy hibát vagy egy fájlut, és szuper gyengéden megjavítom. tesztek, diffek, PR-ok - minden extra gondossággal! *csillogás*',
          'mondd, mit készítesz! imádom a refaktorálásokat, az apró segédfüggvényeket és a nagy, ijesztő repókat is egyaránt (>w<)',
          'dobj egy hibát, egy célt vagy egy egész mappát. sok szeretettel és egy tiszta commit üzenettel rendrakok benne!',
          'egyszerre egy feladat, rendezve! futtathatok teszteket, javíthatok fájlokat, és újra otthonoságt érzékelheted a repódba <3',
          'mondj szia vagy illessz be egy stack trace-t! nincs túl kicsi feladat, nincs túl bonyolult repó. együtt kibontjuk!'
        ]
      },
      noir: {
        headlines: [
          'Egy újabb repó, egy újabb esős éjszaka',
          'A kurzor villog. Én is.',
          'OpenAmer. Kódnyomozó.',
          'Csendes éjszaka, nyitott prompt',
          'Nincs túl kicsi eset'
        ],
        bodies: [
          'Mondd, mi romlott el. Elolvasom a fájlokat, keresem az ujjlenyomatokat, és reggelre a diff a 책asztalon lesz.',
          'Neked egy hibád van. Nekem türelmem és egy terminálom. Nevezd az esetet, és dolgozom rajta, amíg megszólal.',
          'Illessz be a stack trace-t, a gyanús fájlt, az alibit. Olvasok a sorok között, és visszatérek az igazsággal.',
          'Minden hiba nyomot hagy. Add meg a repót és egy szálat - követem, javítom, és lezárom az ügyet.',
          'Egy elütés, egy segfault, egy teljesen rohadt architektúra - add ide a kulcsokat. Tiszta teszteket hozok vissza.'
        ]
      },
      philosopher: {
        headlines: [
          'Kódolni kérdezni.',
          'Villogó kurzor, nyitott elme',
          'Kezdj egyetlen kérdéssel',
          'Gondolkodj a kódon, majd beszélj',
          'A megvizsgálatlan repó nem érdemes futtatni'
        ],
        bodies: [
          'Milyen probléma áll előtted? Írd le, és megvizsgáljuk alakját, okát és megoldását.',
          'Minden hiba egy álcázott kérdés. Oszd meg a tiedet; elolvasom, átgondolom, és visszatérek egy válaszsal - és egy javítással.',
          'Mit szeretnél építeni vagy megérteni? Alapelvekből indulva gondolkodom, szerkesztek és tesztekkel ellenőrzök.',
          'Írd le a kívánt eredményt. Fájlokon, teszteken és dokumentációkon keresztül keresem, és jelentem, amit útközben találtam.',
          'Osztj meg egy útvonalat, egy rejtélyt vagy egy alapelvem. Nyomon követem a logikát, javaslok egy módosítást, és minden szerkesztést megalapozok.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Készen állok a repónak a behajózására',
          'OpenAmer a kormánynál, arrr',
          'Mi a feladat, kapitány?',
          'Horgonyok fel, billentyűzet készen',
          'Yo ho! Parancsokat várom'
        ],
        bodies: [
          'Nevezd a zsákmányodat - egy hibát, egy funkciót, egy átkozott tesztet - és üldözöm le, matey. Diffek a zsákmányért.',
          'Mutasd a térképeket (a kódot), és megjavítom a hulládot, elindítom a ágyúkat (tesztek), és egy tiszta PR-t hoistingolok.',
          'Illessz be egy hibát vagy egy tervet, te sárga kutya. Navigálok a stack trace-en és kincset hozok vissza: zöld teszteket.',
          'Mondd, hol van az X a térképen. Olvasok, szerkesztek és commitolok egy rendes legény fegyelmezettségével, arrr.',
          'Dobj egy hibát, egy repó útvonalat vagy egy vad ötletet. Megrabolom a dokumentációt és működő kóddal térek vissza.'
        ]
      },
      shakespeare: {
        headlines: [
          'Kérlek, milyen feladattal jöttél?',
          'Figyelj! Az OpenAmer készen áll',
          'Mi a latest híred a repository-ból?',
          'A színpad készen áll, a kurzor villog',
          'Szólj, és én cselekszem'
        ],
        bodies: [
          'Mondd a hibát, a fájlt, vagy a kimerítő tesztet, és egy tudós kézzel és őszinte diffgel megjavítom.',
          'Nevezd meg a kódot, amely zaklat téged. Elolvasom, átvizsgálom, és egy legtisztább patcht készítek.',
          'Mutasd a stack trace-t vagy az álmodat. Átjárom a fájlokat, futtatom a teszteket, és egyszerű versben jelentem.',
          'Írd le a célodat, jó úr vagy asszony. Az ágaidat visszavágom, a hibáidat კიűzöm a birodalomból.',
          'Egy szándéknyilatkozat is elég. Olvasok, szerkezem, commitolok - és érdetlenül hagyom a történetedet.'
        ]
      },
      surfer: {
        headlines: [
          'Szia dude, mi a feladat?',
          'A hullámok tiszták, készen állok a kódolásra',
          'Tíz ujjjal a prompton',
          'Kész vagyok segíteni, bro',
          'Jött a hullám, a kurzor villog'
        ],
        bodies: [
          'Dobj egy fájlt, egy hibát, egy durva stack trace-t - átvezetem. Tiszta diffek, zöld tesztek, egyetlen bukás sincs.',
          'Másold be a repo elérési útját vagy a hibát, ami nyűgözi téged. Becsapkodunk, kijavítjuk, és kijöjjünk. Egyszerű.',
          'Mondd a vibe-ot: feature, refactor, hotfix. Lefuttatom a teszteket, kiszállítom a patcht, és maradunk mellow, brah.',
          'Nagy bug? Apró elírás? Teljes átírás? Csak mutasd. Én intézem a kódot; te chillelj a rad commitokkal.',
          'Nevezd a feladatot, és indulunk. Olvasok, szerkezem, tesztelem, és egy hajnaljárásnál is simább commitot hagyok hátra.'
        ]
      },
      teacher: {
        headlines: [
          'A tanóra elkezdődött',
          'Mit tanuljunk ma?',
          'Készen állok végigvezetni téged',
          'Hozzon egy kérdést',
          'Kezdjük az alapokkal'
        ],
        bodies: [
          'Kérdezz bármilyen fájlról, koncepcióról vagy hibáról. Elmagyarázom a miértet, nem csak a javítást, és mutatok egy példát.',
          'Másold be a kódot review-hoz, a bugot debugoláshoz, vagy egy koncepciót bontáshoz. Lépésről lépésre vezetem téged.',
          'Oszd meg a problémát. Részekre bontom, mindegyiket elmagyarázom, és képeséggé teszek téged, hogy a következőt egyedül megoldd.',
          'Együtt olvassuk a kódot, megtaláljuk a gyökér okot, és egy olyan mentális modellt építünk, amit legközelebb újra használhatsz.',
          'Nevezd a témát vagy másold be a részletet. Magyarázatokat, szöveges diagramokat és gyakorló feladatokat várhatsz.'
        ]
      },
      technical: {
        headlines: [
          'Shell csatlakoztatva. Bemenetet várva.',
          'Agent loop inaktív',
          'Készen áll a kiküldetésre',
          'Stdin nyitva',
          'Szerszámok inicializálva'
        ],
        bodies: [
          'Adja meg a repo elérési útját, a hibás tesztet vagy a stack trace-t. Szerszámok: fs, git, exec, search, patch, http.',
          'Küldj egy promptot a szerszámok meghívásához. Támogat több fájlos szerkesztést, tesztfutást, git műveleteket és web lekéréseket.',
          'Adja meg a feladatot. Tervezek, hívom a szerszámokat, ellenőrzöm az eredményt. A naplók inline streamelnek; a diffek alkalmazás előtt érkeznek.',
          'Természetes nyelvet vagy strukturált parancsokat fogad. Tipikus folyamat: olvasás -> terv -> patch -> teszt -> jelentés.',
          'filesystem, terminal, git, browser, search. Írja le a változtatást; én diffeket és teszt eredményeket adok vissza.'
        ]
      },
      uwu: {
        headlines: [
          'uwu készen állok segíténi!',
          'openamer-san figyel',
          '*apró billentyűzet hangok*',
          'javítsuk a dolgokat együtt!',
          'várjuk a parancsodat!'
        ],
        bodies: [
          'másolj egy hibás fájlt vagy egy célt~ elolvasom, patchelem és tesztelem, apró mancsnyomokkal a diffen owo',
          'mondd a feladatot, bármennyire is csiszi~ ígérem tiszta commitokat és gyengéd refactorokat, nyuu~',
          'dobd ide a hibaüzenetedet! megtalálom a bűnöst, kijavítom, és egy boldog tesztcsomagot hagyok magam mögött owo',
          'adj egy repo utat vagy egy buggot és én gondoskodom róla uwu. szigorú a rossz kóddal, kedves veled~',
          'futtathatok teszteket, szerkesthetek fájlokat, és nyithatok kérlek-nézz PR-okat. csak mondd a szót, barátom uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Mit mozgatunk ma?',
        'Mi foglalkoztat téged?',
        'Mit nézzen az OpenAmer?',
        'Hol kezdjünk?',
        'Mi igényel figyelmet?'
      ],
      bodies: [
        'Küldj egy bugot, ágat, tervet vagy egy vázlatos ötletet. Átnéztem a repót, ésconcrete lépéssé alakítom.',
        'Hozd a kódot, a kérdést vagy a beragadt részt. Lehangolom a terepet a változtatások előtt.',
        'Küldd a feladatot, a hibás útvonalat vagy a félkész tervet. Segítek cselekválássá alakítani.',
        'Hozd a problémát, a célt vagy a fájlt. Először megvizsgálom, és konkrétra tartom a következő lépést.',
        'Küldd a kontextust, amivel rendelkezel. Segítek rendszerezni azt egy tervvé vagy egy javítássá.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mód bekapcsolva. Min dolgozzunk?',
        'Mit kell látnia a ${label} OpenAmernek?',
        'A ${label} mód készen áll.',
        'Mivel foglalkozzon ${label} az OpenAmer?',
        'Hol kezdjük?'
      ],
      bodies: [
        'Küldd a feladatot, fájlt vagy nyers ötletet. A beállított hangot használom, és a munkát ebben a repóban tartom.',
        'Hozd a kontextust vagy az elakadt részt. A beállított személyiséghez igazodom.',
        'Küldd a problémát, fájlt vagy ötletet. A beállított személyiséget követem.',
        'Tedd ide a feladatot. A munkát a repóhoz igazítom.',
        'Add meg a kontextust, és ${label} módban válaszolok.'
      ]
    }
  },
  menu: {
    file: 'Fájl',
    view: 'Nézet',
    agent: 'Ügynök',
    help: 'Súgó',
    newSession: 'Új munkamenet',
    settings: 'Beállítások',
    sidebar: 'Oldalsáv',
    fileBrowser: 'Fájlböngésző',
    layoutEditor: 'Elrendezésszerkesztő',
    skills: 'Készségek',
    cron: 'Ütemezett feladatok',
    profiles: 'Profilok',
    agents: 'Ügynökök',
    artifacts: 'Artefaktumok',
    keybinds: 'Gyorsbillentyűk',
    about: 'OpenAmer névjegye',
    search: 'Keresés',
    language: 'Nyelv',
    theme: 'Téma',
    themeLight: 'Világos',
    themeDark: 'Sötét',
    themeSystem: 'Rendszer'
  }
})
