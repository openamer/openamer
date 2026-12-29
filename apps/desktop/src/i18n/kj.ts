import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kj — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kj = defineLocale({
  boot: {
    failure: {
      signInIncompleteTitle: 'Okunyingena inakuwanifwa',
      signInIncompleteMessage: 'Oshitelo shokunyingena sha pata manga okuholola inakuwanifwa.',
      signInFailed: 'Okunyingena kwa nyona',
      signInToRemoteGateway: 'Nyingena koshivelo shokule',
      identityProvider: 'omupauli womukalo woye',
      title: 'OpenAmer kai dulu okutameka',
      description:
        'Oshivelo shokonima inashi fika po. Linga imwe yomikalo yokuyambulula ei i li pevi. Kapa na shimwe apa tashi dimi omapopyo ile omalandulopo.',
      remoteTitle: 'Okupita moshivelo shokule otaku pumbiwa',
      remoteDescription:
        'Oshipui shoshivelo shokule sha pwe. Pita vali mo opo u kwatakane vali. Kapa na shimwe apa tashi dimi omapopyo ile omalandulopo.',
      retry: 'Linga vali',
      repairInstall: 'Yambulula okutula',
      useLocalGateway: 'Longifa oshivelo shomomukunda',
      gatewaySettings: 'Omalandulopo eshivelo',
      back: 'Shuna',
      openLogs: 'Pashula omalogo',
      repairHint: 'Okuyambulula otaku pitukile okutula nokwa dulu okupita omaminute adike komputa ipe.',
      signOutAndSignIn: 'Dja mo & pita mo',
      remoteFailureHint:
        'Konakona URL yoshivelo nokupita mo koshi yomalandulopo eshivelo, ile lundulula koshivelo shomomukunda.',
      hideRecentLogs: 'Holeka omalogo epe',
      showRecentLogs: 'Ulika omalogo epe',
      signedInTitle: 'Wa pita mo',
      signedInMessage: 'Okukwatakana vali noshivelo shokule…',
      remoteSignInHint: signInLabel =>
        `Okutula ekutulwa moku-browser ya remote ya hupilwa, ndele okutula ${signInLabel}. Longitha local gateway okuti ulongithe bundled backend.`,
      signInWithProvider: provider => `Longeka na ${provider}`
    },
    errors: {
      gatewayConnectionLost: 'Okukwatakanisa noshivelo kwa kanifa',
      gatewaySignInRequired: 'Okupita moshivelo otaku pumbiwa',
      ipcBridgeUnavailable: 'Ombada ye-IPC yokomputa kai li po.',
      backgroundExited: 'OpenAmer background process oshita.',
      backgroundExitedDuringStartup: 'OpenAmer background process oshita mu okuteeka.',
      backendStopped: 'Backend okwama',
      desktopBootFailed: 'Desktop boot okwakwata'
    },
    ready: 'OpenAmer Desktop omalume',
    desktopBootFailedWithMessage: message => `Okutula desktop okwa falla: ${message}`,
    steps: {
      connectingGateway: 'Okukwamana ne live desktop gateway',
      loadingSettings: 'Okulaya disetungile dze OpenAmer',
      loadingSessions: 'Okulaya session otikisa',
      startingDesktopConnection: 'Okuteeka desktop connection',
      startingOpenAmerDesktop: 'Okuteeka OpenAmer Desktop…'
    }
  },
  notifications: {
    region: 'Omahoololo',
    hide: 'Holeka',
    show: 'Holola',
    clearAll: 'Kosola aishe',
    dismiss: 'Tinda oshihoololo',
    details: 'Uuyelele',
    copyDetail: 'Kopa uuyelele',
    copyDetailFailed: 'Inaku dula okukopa uuyelele woshihoololo',
    backendOutOfDateTitle: 'Backend ya kulupa',
    backendOutOfDateMessage:
      'Backend yoye ya OpenAmer ya kulupa okupitila meduliko ndika lya desktop no itai dula okulonga nawa. Lundulula opo i yele.',
    installMethodUnsupportedTitle: 'Omukalo wokutula inagu kwatelwa',
    updateOpenAmer: 'Lundulula OpenAmer',
    updateReadyTitle: 'Okulundulula kwa lungama',
    seeWhatsNew: 'Tala oshipe',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT oi pumbwa ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs oya anya okhiye yAPI (401).',
      gatewayAuthFailed: 'Okukonakona kwa Gateway kwa fya — kona API_SERVER_KEY yoye.',
      methodNotAllowed:
        'Backend yedesktop oya anya okupula oko (405 Method Not Allowed). Lika okutameka vali OpenAmer Desktop.',
      microphonePermission: 'Epemiso lomakrofoni ola anywa.',
      openaiRejectedApiKey: 'OpenAI oya anya okhiye yAPI.',
      openaiTtsNeedsKey: 'OpenAI TTS oyi pumbwa VOICE_TOOLS_OPENAI_KEY ile OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI okwa kanela API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Longa okushanga ewi ku longife omukalo wewi.',
      couldNotStartSession: 'Ina ku dula okutameka osesheni yewi.',
      microphoneAccessDenied: 'Okulongifa omakrofoni kwa anywa.',
      microphoneConstraintsUnsupported: 'Omakrofoni ina ga kwatelwa koshikomo eshi.',
      microphoneFailed: 'Omakrofoni oga fya.',
      microphoneInUse: 'Omakrofoni oge li okulongifwa nale ka app imwe.',
      microphonePermissionDenied: 'Epemiso lomakrofoni ola anywa.',
      microphoneStartFailed: 'Ina ku dula okutameka okukopa omakrofoni.',
      microphoneUnsupported: 'Runtime ei ina yi kwatelwa okukopa omakrofoni.',
      noMicrophone: 'Kapa na omakrofoni a monika.',
      noSpeechDetected: 'Kapa na ewi la monika.',
      playbackFailed: 'Okupwilikifa ewi kwa fya.',
      recordingFailed: 'Okukopa ewi kwa fya.',
      transcriptionFailed: 'Okushanga ewi kwa fya.',
      transcriptionUnavailable: 'Okushanga ondaka kape na natango.',
      tryRecordingAgain: 'Kambeni okuhoka vali.',
      unavailable: 'Ondaka kai li po'
    },
    native: {
      approvalTitle: 'Okuziminwa otaku pumbiwa',
      approveAction: 'Zimina',
      rejectAction: 'Tinda',
      inputTitle: 'Okugandja otaku pumbiwa',
      inputBody: 'OpenAmer ota teelele enyamukulo loye.',
      turnDoneTitle: 'OpenAmer okwa mana',
      turnDoneBody: 'Enyamukulo oli lungama.',
      turnErrorTitle: 'Okutanta kwa hala',
      backgroundDoneTitle: 'Oshilongwa shomokati sha mana',
      backgroundFailedTitle: 'Oshilongwa shomokati sha hala',
      creditsTitle: 'Oikrediti'
    },
    more: count => `${count} imwe vali ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} elunduluko lipe${count === 1 ? '' : 's'} oli li po.`
  },
  billingBlock: {
    titleOpenamer: 'Oikrediti yOpenAmer oya pwa',
    fallbackMessage: 'Akaunti yoye oya pwa oikrediti. Wedha oikrediti opo u tsikile.',
    openBilling: 'Patala okufuta',
    addCredits: 'Wedha oikrediti',
    dismiss: 'Xulifa',
    titleProvider: provider => `Oma-credit okwa pwa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Holeka okambamba',
    showSidebar: 'Ulika okambinga',
    search: 'Konga',
    searchTitle: 'Konga omafimbo, omaulikilo nomalongwa',
    swapSidebarSides: 'Pingana ombinga yokambinga',
    swapSidebarSidesTitle: 'Pingana ombinga yomafimbo netokelo lomafailo',
    hideRightSidebar: 'Holeka okambinga kokulyo',
    showRightSidebar: 'Ulika okambinga kokulyo',
    muteHaptics: 'Dima okupulapula',
    unmuteHaptics: 'Tidha okupulapula',
    openSettings: 'Patulula omalongekidho',
    openStarmap: 'Patulula ografo yomadhidhiliko',
    openKeybinds: 'Ondjila dhifupi dhokipandanda',
    layoutEditor: 'Omulongeli womapangalalo',
    layoutEditorTitle: 'Mupangi wa mokelo — ⌘-click okupanga mokelo ovambe',
    minimize: 'Kukutula',
    maximize: 'Kuluula',
    closeWindow: 'Funga'
  },
  keybinds: {
    title: 'Ondjila dhifupi dhokipandanda',
    search: 'Konga ondjila dhifupi…',
    rebind: 'Tula vali',
    reset: 'Alula komalongekidho okwotete',
    resetAll: 'Alula ayihe',
    pressKey: 'Peta okipatiti…',
    set: 'Tula',
    categories: {
      composer: 'Omuhangi',
      profiles: 'Omaprofila',
      session: 'Oshikando',
      navigation: 'Okweenda',
      view: 'Okutala'
    },
    actions: {
      'keybinds.openPanel': 'Patulula omalanduliko okibodo',
      'nav.commandPalette': 'Patulula oshifo shomalombwelo',
      'nav.commandCenter': 'Patulula oshinano shomalombwelo',
      'nav.settings': 'Patulula omayelulo',
      'nav.profiles': 'Patulula omaprofila',
      'nav.skills': 'Patulula ounongo',
      'nav.messaging': 'Patulula omatumwalaka',
      'nav.artifacts': 'Patulula oinima yokuhanga',
      'nav.cron': 'Patulula oilonga yalukwa',
      'nav.agents': 'Patulula omaagent',
      'session.new': 'Oshikando shipe',
      'session.newTab': 'Oshikopa shipe shoshikando',
      'session.newWindow': 'Oshikende shipe',
      'session.next': 'Oshikando shokulandula',
      'session.prev': 'Oshikando sha pita',
      'session.slot.1': 'Lunduluka koshikando sho pita ko 1',
      'session.slot.2': 'Lunduluka koshikando sho pita ko 2',
      'session.slot.3': 'Lunduluka koshikando sho pita ko 3',
      'session.slot.4': 'Lunduluka koshikando sho pita ko 4',
      'session.slot.5': 'Lunduluka koshikando sho pita ko 5',
      'session.slot.6': 'Lunduluka koshikando sho pita ko 6',
      'session.slot.7': 'Lunduluka koshikando sho pita ko 7',
      'session.slot.8': 'Lunduluka koshikando sho pita ko 8',
      'session.slot.9': 'Lunduluka koshikando sho pita ko 9',
      'session.focusSearch': 'Konga iikando',
      'session.togglePin': 'Kwatela / mangulula oshikando shonena',
      'workspace.newWorktree': 'Omuti womulimo upe',
      'composer.focus': 'Tula mo okanya kokunyola',
      'composer.modelPicker': 'Patala okuhoolola omodela',
      'composer.voice': 'Tameka / kandula okupopya nomulaka',
      'view.toggleSidebar': 'Lundulula okuma kiikando',
      'view.toggleRightSidebar': 'Lundulula omukonangi womafailo',
      'view.toggleReview': 'Lundulula okuma kokutalulapo',
      'view.showFiles': 'Holola omukonangi womafailo',
      'view.showTerminal': 'Shimbulula oterminal',
      'view.newTerminal': 'Oterminal ipe',
      'view.nextTerminal': 'Oterminal tai landula',
      'view.prevTerminal': 'Oterminal tai tetekele',
      'view.closeTerminal': 'Patela oterminal',
      'view.terminalSelection': 'Tuma oshihoololo shometerminal komuhangi',
      'view.closeTab': 'Patela otaba',
      'view.reopenTab': 'Patulula otaba ya patelwa',
      'view.flipPanes': 'Shimbulula omikunda yosidebar',
      'appearance.toggleMode': 'Shimbulula ouyelele / omudile',
      'profile.default': 'Shimbulula kuprofilo yokukala',
      'profile.switch.1': 'Shimbulula kuprofilo 1',
      'profile.switch.2': 'Shimbulula kuprofilo 2',
      'profile.switch.3': 'Shimbulula kuprofilo 3',
      'profile.switch.4': 'Shimbulula kuprofilo 4',
      'profile.switch.5': 'Shimbulula kuprofilo 5',
      'profile.switch.6': 'Shimbulula kuprofilo 6',
      'profile.switch.7': 'Shimbulula kuprofilo 7',
      'profile.switch.8': 'Shimbulula kuprofilo 8',
      'profile.switch.9': 'Shimbulula kuprofilo 9',
      'profile.switch.10': 'Lundulukila ku profila 10',
      'profile.switch.11': 'Lundulukila ku profila 11',
      'profile.switch.12': 'Lundulukila ku profila 12',
      'profile.switch.13': 'Lundulukila ku profila 13',
      'profile.switch.14': 'Lundulukila ku profila 14',
      'profile.switch.15': 'Lundulukila ku profila 15',
      'profile.switch.16': 'Lundulukila ku profila 16',
      'profile.switch.17': 'Lundulukila ku profila 17',
      'profile.switch.18': 'Lundulukila ku profila 18',
      'profile.next': 'Profila tayi landa',
      'profile.prev': 'Profila ya pita',
      'profile.toggleAll': 'Shunitha okutala omaprofila aehe',
      'profile.create': 'Shita profila',
      'composer.send': 'Tuma etumwalaka',
      'composer.newline': 'Tula omukunda mupe',
      'composer.steer': 'Twaala ekwatefano li li mo',
      'composer.queue': 'Tula etumwalaka molondo',
      'composer.sendQueued': 'Tuma ekwatefano tali landa molondo',
      'composer.mention': 'Tumbula omafaili, omafolda, URLs',
      'composer.slash': 'Opaleta yomilomino ya slash',
      'composer.help': 'Omukwafo mbwa',
      'composer.history': 'Temba popover / oihistoria',
      'composer.cancel': 'Pata popover · kanifa okuninga'
    },
    subtitle: open => `Klicka shortcut okuti u-rebind · ${open} okwa tula panel nda.`,
    conflictWith: label => `Okwa bindilwa nokutya “${label}”`
  },
  language: {
    label: 'Elaka',
    description: 'Hoolola elaka lomayakulo edesktop.',
    saving: 'Okuyeta elaka…',
    saveError: 'Okuyambulula elaka kwa fya',
    switchTo: 'Shintula elaka',
    searchPlaceholder: 'Konga oilaka…',
    noResults: 'Kape na oilaka ya monika'
  },
  settings: {
    closeSettings: 'Pata oipango',
    exportConfig: 'Pitisa omapangulo',
    importConfig: 'Eta omapangulo',
    resetToDefaults: 'Yalula komapangulo okatango',
    resetConfirm: 'Yalula oipango ayihe komapangulo okatango aOpenAmer?',
    exportFailed: 'Okupitisa kwa fya',
    resetFailed: 'Okuyalula kwa fya',
    nav: {
      providers: 'Aavapi',
      providerAccounts: 'Omaakaunti',
      providerApiKeys: 'Oikhiye yAPI',
      providerCustomEndpoints: 'Omaendpoint oo e lihongwelwa',
      gateway: 'Oshivelo',
      apiKeys: 'Oishilongifo nomifito',
      keybinds: 'Oikwafifo yokombunda',
      keysTools: 'Oishilongifo',
      keysSettings: 'Omalongekidho',
      archivedChats: 'Omapulo a tuvikwa',
      about: 'Kombada',
      billing: 'Okufuta',
      notifications: 'Omaziviso',
      plugins: 'Oiplagini',
      mcp: 'MCP',
      groups: {
        chat: 'Omapopyo nomanyamukulo',
        connect: 'Ufikilo nookiya',
        behavior: 'Ombikalo',
        surface: 'Oshikwatakaniso',
        system: 'Oshipanganyo'
      },
      appearanceViews: {
        display: 'Okuholola',
        language: 'Elaka',
        pet: 'Omukwathi',
        theme: 'Oshikalo'
      },
      modelViews: {
        main: 'Oshimoni shomukulu',
        fallback: 'Oishimoni yokulandula',
        auxiliary: 'Oishimoni yokukwatha',
        subagents: 'Oishikwathi',
        moa: 'Omuxungo wovakwathi'
      }
    },
    plugins: {
      title: 'Oiplagini yodesktop',
      blurb:
        'Omaendelelo oUI a pangelwa moshiapplikeshi shika — a kwatelwa pamwe noshishitwa, ile a tuldwa mofolda yodesktop-plugins (hamo oo OpenAmer ha shanga). Okudima ohaku kufa oiplagini manga tai longo nokuhupu okwali vali.',
      openFolder: 'Oula ofolda yoiplagini',
      rescan: 'Skena vali',
      reveal: 'Holola momufindalela womafayila',
      enable: 'Efa',
      disable: 'Dima',
      failed: 'kwa nyika',
      empty: 'Kape na omaplugini okompyuta a tulwa natango.',
      kinds: {
        bundled: 'a kwatelwa pamwe',
        disk: 'mudisko',
        runtime: 'ethimbo lyokulonga'
      },
      count: n => `${n} sha tulwa mo`,
      manage: 'Longela i-plugin ya agent'
    },
    notifications: {
      title: 'Omatseyitho',
      intro:
        'Omatseyitho okompyuta sho shili, a yooloka komatseyitho gomokati. Agaa oge koshinano — kehe kompyuta oku na omayetwamo gago.',
      enableAll: 'Pandula omatseyitho',
      enableAllDesc: 'Oshikwatelwa shinene. Dima eshi opo uha uvu omatseyitho agehe kopevi.',
      focusedHint: 'Omatseyitho okumana otaga pitithwa apa OpenAmer a li kombunda.',
      kinds: {
        approval: {
          label: 'Epitiko la pumbiwa',
          description: 'Omulombwelo otau ku teelele opo u u pitike nenge u u tinde.'
        },
        input: {
          label: 'Okutula sha kwa pumbiwa',
          description: 'OpenAmer okwa pula epulo nenge okwa pumbwa oshiholekwa nenge oshidila.'
        },
        turnDone: {
          label: 'Eyamukulo la wana',
          description: 'Oshikando sha mana apa OpenAmer a li kombunda.'
        },
        turnError: {
          label: 'Oshikando sha pumbuka',
          description: 'Oshikando sha mana noshihomo.'
        },
        backgroundDone: {
          label: 'Oshilonga kombunda sha mana',
          description: 'Omulombwelo woterminal wa tulwa kombunda owa mana.'
        },
        credits: {
          label: 'Omatseyitho okrediti',
          description: 'Epemiso lokulandifa ola pauswa nenge ola yelulwa.'
        }
      },
      test: 'Tuma oshidimbulukifo shokuyelela',
      testTitle: 'OpenAmer',
      testBody: 'Omidimbulukifo oda li okulonga.',
      testSent:
        'Oshiyelelwa sha tumwa. Ngeenge inashi monika, kona omapemiso omidimbulukifo yOS yoye nosho yo Ekwameno/Ino kangha.',
      testUnsupported: 'Efimbano eli itali kwatele omidimbulukifo yomunhu.',
      completionSoundTitle: 'Oshihomo shokuhanga',
      completionSoundDesc: 'Oshi imbi eshi okweenda komonamalunga kwa hanga. Hoolola oshihopelwa ndele oshi tala apa.',
      completionSoundPreview: 'Tala'
    },
    sections: {
      model: 'Omodela',
      chat: 'Okukundafana',
      appearance: 'Efano',
      workspace: 'Ondunda yokulonga',
      safety: 'Ekwameno',
      memory: 'Omadimbulukwa nOmukunda',
      voice: 'Ewi',
      advanced: 'Komeho'
    },
    searchPlaceholder: {
      about: 'Kombada yOpenAmer Desktop',
      config: 'Konga omayetwelo...',
      gateway: 'Okwamatela koshivelo...',
      keys: 'Konga oikiliki yAPI...',
      mcp: 'Konga ooseva dhaMCP...',
      sessions: 'Konga oosesheni dha tulwa po...'
    },
    modeOptions: {
      light: {
        label: 'Epenya',
        description: 'Omapandja oshitulo shokompyuta a penya'
      },
      dark: {
        label: 'Omudile',
        description: 'Oshilandulilo shihe na okupenya'
      },
      system: {
        label: 'Osisitema',
        description: 'Landula okumoneka kwOS'
      }
    },
    appearance: {
      title: 'Okumoneka',
      intro:
        'Oyo omahoololo okumoneka oshitulo shokompyuta auke. Omukalo wu lawula epenya; otheme tai lawula opaleta yomuvulala nokushongekwa kwomapandja okupopya.',
      colorMode: 'Omukalo wOmivulala',
      colorModeDesc: 'Hoolola omukalo wa tulwa po ile etha OpenAmer a landule osettingi yosisitema yoye.',
      toolViewTitle: 'Okuulika Okuita kwOshilongwa',
      toolViewDesc: 'Oshinima tashi hole omapeya oshilongwa; Uunongo tau ulike input/output ayihe.',
      uiScaleTitle: 'Oshikalo shUI',
      translucencyTitle: 'Okuwawa kwOshitenga',
      translucencyDesc: 'Tala oshitulo shokompyuta shoye okupitila moshitenga ashihe. macOS na Windows auke.',
      backdropTitle: 'Oshihaka shOkupopya',
      backdropDesc: 'Oshifanekiso shomukwaniilwa sha nyanyala shi li konima yokupopya.',
      embedsTitle: 'Oma-embed okati',
      embedsDesc:
        'Omapreviyu omanene otai kufwa mo koompito domoipangelo (YouTube, X, …). Pula otai ulike oshifo mpaka u pitikile kehe imwe; Aluhe otai kufe mo ove; Dima otai fiya po omalink a yuka.',
      embedsAsk: 'Pula',
      embedsAlways: 'Aluhe',
      embedsOff: 'Dima',
      product: 'Oshilonga',
      productDesc: 'Iilonga yomitooli tai kala povanhu noomwaada omwaifupi.',
      technical: 'Uunongo',
      technicalDesc: 'Kwatela mo omaarg noompidi yomitooli inai longwa nawa pamwe noomwaada domepoka.',
      themeTitle: 'Omukalo',
      themeDesc: 'Omapaleti edesktop ashike. Omukalo wa hoololwa tau kala kombada.',
      installTitle: 'Instola okuza ku VS Code',
      installDesc:
        'Pasta id yokunyula maMarketplace (oshitukulwa: dracula-theme.theme-dracula) opo u shunike omukalo wayo womamanya moopaleti yedesktop.',
      installButton: 'Instola',
      installing: 'Otai instola…',
      installError: 'Inai dulu okustola omukalo oo.',
      removeTheme: 'Kufa po omukalo',
      importedBadge: 'Ya pitilizwa mo',
      pet: {
        title: 'Oshimuna',
        intro:
          'Tambula oshimuna shepetdex shi na omwenyo tashi tanta kombada yeprograma ndele tashi nyamukula kwaasho OpenAmer ta ningi — tashi matuka manga iilongifo tai longwa, tashi hafele eshi sha dula, tashi kala oluhodi pomapuka.',
        restartHint:
          'Iimuna oi na okupitilila okupenduka mbala — epograma tali longo ola tameka fiyo ashike oinima ei inai wedhwa. Dile OpenAmer nokuli okupatulula vali, ndele u aluka okuno.',
        on: 'Kuna',
        off: 'Dima',
        scaleTitle: 'Ounene',
        scaleDesc: 'Lundulula ounene woshimuna tashi tanta. Otashi longa mombada ayihe mbala.',
        roamTitle: 'Endaenda',
        roamDesc: 'Efa oshimuna shi endeende momfinda yo mwene manga inashi longa.',
        chooseTitle: 'Hoolola oshimuna',
        chooseDesc: 'Okuhoolola imwe otashi shi tula (ngeenge sha pumbiwa) ndele tashi shi ningi shi longe.',
        searchPlaceholder: 'Konga iimuna…',
        unreachable:
          'Inashi dula okufika kogalari yepetdex. Kona omukalo woye wokukwatagana nokupatulula vali epandja eli.',
        installedTag: 'sha tulwa',
        generatedTag: 'sha shitwa',
        deleteBody: 'Oshinima eshi otashi dimi oshimuna alushe — itashi dulu okutulwa vali.',
        deleteConfirm: 'Dima',
        renameTitle: 'Lundulula edina loshimuna',
        renamePlaceholder: 'Edina loshimuna shoye',
        renameSave: 'Hulitha',
        noneAvailable: 'Kape na iimuna tai dulu okukuna paife.',
        turnOnFailed: 'Inashi dula okupatula oshimuna.',
        turnOffFailed: 'Inashi dula okudimina oshimuna.',
        noMatch: query => `Kuna pets hano hoka ha match "${query}".`,
        countCapped: (cap, total) => `Okutula ${cap} moka ${total} — nyola okuti u-narrow it down.`,
        count: n => `${n} oshinamwenyo shopongulu${n === 1 ? '' : 's'}.`,
        uninstall: name => `Kufa mo ${name}`,
        delete: name => `Hulika ${name}`,
        deleteTitle: name => `Hulika ${name}?`,
        rename: name => `Lutula edina lya ${name}`,
        exportPet: name => `Tumina pondje ${name}`,
        adoptFailed: slug => `Kuna vulila okutula ${slug}`,
        uninstallFailed: slug => `Kuna vulila okutula uninstall ${slug}`,
        renameFailed: slug => `Kuna vulila okutula rename ${slug}`,
        exportFailed: slug => `Kuna vulila okutula export ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Okutula omaleti nokutula controls moka app yahe. Cmd/Ctrl na +, - nokutya 0 okwa longa nokutya. Okutula: ${percent}%.`,
      embedsReset: (count: number) => `Shunulula ${count} sha pitikwa ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile =>
        `Oshihupilwa moka profile ya ${profile} — profile imwe na imwe okwa hupila theme yawo.`,
      installPlaceholder: 'omunyanyangidi.oshixwedela',
      installed: name => `Okwa installilwa “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neonu greeni, blacki — matrixu terminali',
        ember: 'Crimsonu warmi, bronzi — forgeu vibe',
        midnight: 'Blue-violetu doko, accentu cooli',
        mono: 'Grayscaleu pure — minimali, focusi',
        openamer: 'Glassu neutrali, OpenAmer bluei accenti',
        'openamer-2026': 'Grisa neutra, akci negri, pila kompozitor — la norma de 2026',
        slate: 'Blua ardiya freska — tema fokusata de developera',
        'openamer-2027': 'Kanyamwe kanyamwe, obsidian dark, one blue signal — the 2027 standard'
      },
      themeSearchPlaceholder: 'Serka en tus temas o en la Merketa de VS Code…',
      themeMarketplaceTag: 'De la Merketa de VS Code'
    },
    about: {
      versionUnavailable: 'Oshikando inashi monika.',
      updates: 'Omaelulo',
      checkNow: 'Konakona paife',
      checking: 'Okukonakona…',
      seeWhatsNew: 'Tala oshipe',
      updateNow: 'Yelula paife',
      releaseNotes: 'Omanotsi okuyandja',
      onLatest: 'Oli moshikando shipe.',
      installing: 'Oshiyelulo otashi tulwa po paife.',
      cantUpdate: 'Oshitwa eshi itashi dula okuyelula mwene mokati koshiapp.',
      cantReach: 'Katu shi dula okumona oseva yomaelulo.',
      tapCheck: 'Kuma "Konakona paife" opo u tale omaelulo.',
      justNowSuffix: '· paife',
      automaticUpdates: 'Omaelulo okweefuta',
      automaticUpdatesDesc: 'OpenAmer oha konakona omaelulo okweefuta momukokomoko noha ku lombwele uuna limwe la twa.',
      never: 'nande',
      justNow: 'paife',
      heading: 'OpenAmer yokombiyuta',
      version: value => `Oludi ${value}`,
      updateReady: count => `Update eyi yapele okwa londa (${count} change${count === 1 ? '' : 's'} okwa hupilwa).`,
      lastChecked: age => `Okwa checkilwa lwa hula ${age}`,
      branchCommit: (branch, commit) => `Oshita ${branch} · Eshangelo ${commit}`,
      minAgo: count => `Ominuta ${count} da pita`,
      hoursAgo: count => `Oiri ${count} da pita`,
      daysAgo: count => `Omafiku ${count} a pita`
    },
    config: {
      none: 'Kape na',
      noneParen: '(kape na)',
      builtinOnly: 'Shi li momukati ashike',
      notSet: 'Inaashi tulwa',
      commaSeparated: 'omavalulo a yapululwa nokoma',
      loading: 'Oku pakela epangulo lyaOpenAmer...',
      emptyTitle: 'Kape na sha sho ku panga',
      emptyDesc: 'Oshitayi eshi kashi na omapangulo a pangeka.',
      failedLoad: 'Omapangulo inaa dulu okupakwa',
      autosaveFailed: 'Okuholola mwene kwa fuda',
      imported: 'Epangulo lya etwa mo',
      invalidJson: 'Epangulo JSON lya puka',
      keepAwakeTitle: 'Fyaala okompyuta ya penduka',
      keepAwakeDesc: 'Kumuna omashina ngaa okulala, opo i twale ko uuku. Oshimoni otashi dulu natango okudima.'
    },
    credentials: {
      pasteKey: 'Paka okiyi',
      optional: 'Kashi na oshilonga',
      enterValueFirst: 'Tula omuvalu tango.',
      couldNotSave: 'Inaashi dulu okuholola oumbangi.',
      remove: 'Kufa mo',
      getKey: 'Wana okiyi',
      saving: 'Okuyaka',
      pasteLabelKey: label => `Nambeka oshapi sha ${label}`
    },
    envActions: {
      credentialActions: 'Iilonga yomafikililo',
      manageInKeys: 'Pangela mu API Keys',
      docs: 'Ombapila',
      hideValue: 'Holeka ondando',
      revealValue: 'Holola ondando',
      replace: 'Shintula',
      set: 'Tula',
      clear: 'Pangula',
      actionsFor: label => `Actions moka ${label}`
    },
    gateway: {
      loading: 'Okuyeta iipangelo yongwayo...',
      unavailableTitle: 'Iipangelo yongwayo itai monika',
      unavailableDesc: 'Oshitambo she IPC shodesktop kashi hololi iipangelo yongwayo.',
      title: 'Ekwatakano lyongwayo',
      envOverride: 'Okupitilila kwenv',
      intro:
        'OpenAmer Desktop otai tameka ongwayo yayo yopamwe petameko. Longifa ongwayo yokule ngeenge wa hala oshiapp eshi tai pangele OpenAmer backend tai longo nale koshimina shikwawo ile konima ya proxy ineekelelwa. Hoola omaprofile kohi opo u i pe host yayo yokule.',
      appliesTo: 'Otai kwatele kwa',
      allProfiles: 'Omaprofile aehe',
      defaultConnection: 'Ekwatakano lyopetameko komaprofile aehe aana kape na okupitilila kwayo mwene.',
      envOverrideTitle: 'Oivariyabli yomudilinga otai pangele oshikondo shodesktop eshi.',
      envOverrideDesc:
        'Kufa po OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN opo u longife iipangelo yayakwa kohi.',
      modeTitle: 'Omukalo wokukwatana',
      localTitle: 'Oshivelo shokomukunda',
      localDesc: 'Tameka backend yopamwepe yOpenAmer ku localhost. Eshi osho shokudilila no shi longo inaashi kwatana.',
      inheritTitle: 'Longa oshivelo shokudilila',
      inheritDesc: 'Kufa po okupitilila kwoprofile ei ndele longa okukwatana kwokudilila.',
      remoteTitle: 'Oshivelo shokokule',
      remoteDesc: 'Kwatana shell yedesktop ei ku backend yOpenAmer yokokule.',
      remoteAuthHint:
        'Eeshivelo da kwatelwa otadi longa OAuth ile edina lomulongifi nokusalula; edi da kwatelwa lwomwene otadi dulu okulonga token yesesheni.',
      cloudDesc:
        'Ingila lumwe mu OpenAmer Cloud ndele hoola mo kumaagent a li koakaunta yoye — kape na URL ndi u na okumaneka.',
      cloudSignIn: 'Ingila mu OpenAmer Cloud',
      cloudSignedIn: 'Wa ingila mu OpenAmer Cloud',
      cloudNeedsSignIn: 'Ingila mu OpenAmer Cloud opo u shakalife aagent a li koakaunta yoye.',
      cloudSignedInDesc: 'Wa ingila. Hoola aagent a li pevi; osesheni otai yeweleleka yooke.',
      cloudAgentsTitle: 'Aagent yoye',
      cloudOrgPickerTitle: 'Hoola oshikwatelo',
      cloudOrgSelect: 'Hoola',
      cloudOrgChange: 'Lundulula oshikwatelo',
      cloudLoadingAgents: 'Otai paka aagent yoye…',
      sshHostPickTitle: 'Omuhapi',
      sshHostPickDesc: 'Eshina lomuhapi okudja mu ~/.ssh/config, ile Osho wa hala opo u shange.',
      sshHostCustom: 'Osho wa hala (shanga mwene)…',
      sshUserTitle: 'Omulongifi',
      sshUserDesc: 'Inashi shangwa = ~/.ssh/config ile omulongifi woye woku li po.',
      sshUserPlaceholder: 'okudja mu ~/.ssh/config',
      sshPortTitle: 'Oshipala',
      sshPortDesc: 'Inashi shangwa = 22 ile oshipala sha ~/.ssh/config.',
      sshKeyTitle: 'Efayilo lounamwene',
      sshKeyDesc: 'Ondjila yokii yopokati. Inashi shangwa = ssh-agent ile ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ondjila yaOpenAmer (ngeenge wa hala)',
      sshOpenAmerPathDesc: 'Ondjila ayihe ku openamer yokule. Inashi shangwa = okumona kene.',
      sshOpenAmerPathPlaceholder: 'okumona kene',
      sshTestConnection: 'Kambeka SSH',
      sshConnect: 'Kwatelapo',
      sshButtonsHint: 'Hoola otaku landula mokuhanga kwoku landula. Kwatelapo otaku kwatelapo ngaho.',
      sshIncompleteHost: 'Shanga omuhapi SSH manga inoo kwatelapo.',
      sshErrUnreachable: 'Ina ku dulu okufika komuhapi oo paSSH. Kambeka omuhapi, oshipala, netiweka yoye.',
      sshErrAuth:
        'Okupitila kwaSSH kwa nyanyuka. Tula okii yoye mu ssh-agent (ssh-add) ile shanga IdentityFile mu ~/.ssh/config — OpenAmer ota longifa ssh kaye na okupulwa.',
      sshErrHostKey:
        'Okii yomuhapi ya SHANDUKA okudja eshi wa kwatelapo lwahugunina. Kambeka ngeenge osho sha teelelwa, nduno ninga ssh-keygen -R <host> ndele kwatelapo vali.',
      enterUrlFirst: 'Tokota URL yokule tete.',
      restartingTitle: 'Ekwatakano lye-Gateway tali tamekwa vali',
      savedTitle: 'Omalongekidho e-Gateway a xupifwa',
      restartingMessage:
        'OpenAmer Desktop ota ka kwatakana vali nomalongekidho a xupifwa — shell ota kala ya patuluka.',
      savedMessage: 'A xupifwa kokutameka vali kwokomesho.',
      reachableTitle: 'Gateway yokule oya hangika',
      signedOutTitle: 'Wa pita mo',
      signedOutMessage: 'Session yegateway yokule ya imunwa.',
      failedLoad: 'Omalongekidho e-Gateway inaa taambwa',
      signInFailed: 'Okupitila mo kwa nyona',
      signOutFailed: 'Okupita mo kwa nyona',
      testFailed: 'Omayelelo e-Gateway yokule a nyona',
      applyFailed: 'Inaashi dula okutula omalongekidho e-Gateway',
      saveFailed: 'Inaashi dula okuxupifwa omalongekidho e-Gateway',
      sshTitle: 'Kwatakana okupitila mu SSH',
      sshDesc:
        'OpenAmer ota tamekwa kokule okupitila mu SSH ndele tai tunnelwa ko-app ei — kape na shoka to tameke ile to holole. Oku pumbwa okukwatakana kwa SSH kwokushilipaleka nge oshike?',
      sshTrustHint: 'Oshidjemo shotete shohost key osha ekelwa nokupinwa; omalunduluko vali otaa nyona.',
      sshHostTitle: 'Omuhandji',
      sshHostDesc: 'user@host, ile Host alias kuma ~/.ssh/config.',
      sshHostPick: 'Hoolola host…',
      sshErrNotInstalled:
        'OpenAmer ina i tulwa ko host yokule. I tula mo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ile u tule ondjila ya OpenAmer.',
      sshErrPlatform:
        'Platform yokule ina i kwatelwa. OpenAmer Desktop SSH mode oyi shii okulongifa Linux, macOS, na Windows host dokule.',
      sshErrTimeout: 'Okukwata SSH kwa pwa efimbo. Host yokule ina yi adika ile oyi kofa.',
      sshErrUpdateRequired: 'Hanga ino kwata Desktop SSH, tula peva OpenAmer ko host yokule.',
      sshErrUnknown: 'Okukwata SSH kwa fya.',
      profileConnection: profile =>
        `Connection okwa longwa ashike ngele “${profile}” okwa profile ya active. Kelela Use default gateway okuti u-remove override yawo.`,
      cloudTitle: 'Oshilemo shaOpenAmer',
      cloudSignInTitle: 'Oshilemo shaOpenAmer',
      cloudOrgRole: role => `Oshinakuwanifwa: ${role}`,
      cloudNoAgents: {
        before: 'Ha ku na agente kwi konti eyi. Kola omu kwi',
        linkText: 'OpenAmer omnyango',
        after: ', kaze landisa.'
      },
      cloudRefresh: 'Landisa',
      cloudConnect: 'Nangana',
      cloudConnecting: 'Nanganawa…',
      cloudDiscoverFailed: 'Ha ku na mande okulanda agente za OpenAmer Cloud',
      cloudConnectFailed: 'Ha ku na mande okunangana na agente oyo',
      cloudSignInFailed: 'Kuvalwa ha OpenAmer Cloud',
      cloudSignedOutTitle: 'Uvaliwe ha OpenAmer Cloud',
      cloudSignedOutMessage: 'Okwakwa session ya OpenAmer Cloud.',
      cloudConnectedTitle: 'Nanganile',
      cloudConnectedPill: 'Nanganile',
      cloudConnectedTo: name => `Okwa connectilwa ku ${name}.`,
      cloudAgentProvisioning: 'Kupangisa…',
      cloudStatusLabel: status => `Onkalo: ${status}`,
      remoteUrlTitle: 'URL ya kumene',
      remoteUrlDesc:
        'URL ya mokelo ya backend ya dashboard ya kumene. Prefixes za nzila zi supportwa, ngokufana na /openamer.',
      probing: 'Ri wona nge omnyango okuwona…',
      probeError: 'Ha ri na kuona omnyango kakati. Wona URL — endlela yokuwona yozala nga iyola.',
      signedIn: 'Wapita',
      signIn: 'Pita',
      signOut: 'Phuma',
      signInWith: provider => `Longeka na ${provider}`,
      authTitle: 'Okuwona',
      authSignedInPassword: 'Omnyango okufuna omagha nenghwilo. Wapita — oshikwete yopya ngokwawo.',
      authSignedInOauth: 'Omnyango okufuna OAuth. Wapita — oshikwete yopya ngokwawo.',
      authNeedsPassword: 'Omnyango okufuna omagha nenghwilo. Pita uku vumela desktop app.',
      authNeedsOauth: provider =>
        `Gateway nda okwa longitha OAuth. Longeka na ${provider} okuti u-authorize desktop app nda.`,
      tokenTitle: 'Oshikwete oshitiki',
      tokenDesc: 'Oshitiki shoshikwete shoshisholo sha REST na WebSocket. Shishi mushongo uku lunga oshitiki olungile.',
      existingToken: value => `Token ya hupilwa ${value}`,
      savedToken: 'Olungile',
      pasteSessionToken: 'Dibanisa oshitiki',
      testRemote: 'Linganisa kude',
      saveForRestart: 'Lunga okupya',
      saveAndReconnect: 'Lunga na kupanga',
      diagnostics: 'Oshiwilo',
      diagnosticsDesc: 'Vumbisha desktop.log kwa omushili wamagha — okufuna nge omnyango ka qala.',
      openLogs: 'Pula oshifundi',
      incompleteTitle: 'Omnyango kude ka pili',
      incompleteSignIn: 'Nda URL ye kure na u saina kanshi u shintja ku kure.',
      incompleteToken: 'Nda URL ye kure na session token kanshi u shintja ku kure.',
      incompleteSignInTest: 'Nda URL ye kure na u saina kanshi u landela.',
      incompleteTokenTest: 'Nda URL ye kure na session token kanshi u landela.',
      connectedTo: (baseUrl, version) => `Okwa connectilwa ku ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Okwa monika: ${host} (${platform}) — OpenAmer okwa monika`
    },
    keys: {
      loading: 'Oku palula API keys noma credentials...',
      failedLoad: 'API keys ina ya palulwa',
      empty: 'Kapa na shimwe sha tulwa mokategoria ei natango.'
    },
    mcp: {
      loading: 'Oku palula MCP servers...',
      failedLoad: 'MCP config ina ya palulwa',
      nameRequiredTitle: 'Edina la pumbiwa',
      nameRequiredMessage: 'Pa MCP server ei config key.',
      objectRequired: 'Server config i na okukala JSON object',
      invalidJson: 'MCP JSON ina yi pumbiwa',
      saveFailed: 'Okuhoola kwa fya',
      removeFailed: 'Okukufa kwa fya',
      gatewayUnavailableTitle: 'Gateway kai po',
      gatewayUnavailableMessage: 'Kwata vali gateway hanga ino palula vali MCP.',
      reloadedTitle: 'MCP tools ya palulwa vali',
      reloadedMessage: 'Tool schemas mape aya kwatelwa mo turn mape.',
      catalogEmpty: 'Kape na omalembo okatalogi.',
      catalogInstalled: 'Ya tulwa',
      catalogEnabled: 'Ya eanifwa',
      catalogNeedsInstall: 'Oku pumbiwa okutunga',
      catalogInstall: 'Tula',
      catalogInstalling: 'Otai tulwa...',
      catalogEnvRequired: 'Uxula omandjuululwa a pumbiwa manga ino tula.',
      statusConnecting: 'Otai kwatela...',
      statusNeedsAuth: 'Oku pumbiwa okumonika',
      statusError: 'Eifo',
      statusOff: 'Kwa dimwa',
      allServers: 'Oiseva adishe',
      authenticatedTitle: 'Ya monikwa',
      waitingForBrowser: 'Otai teelele omukonakoni…',
      authenticate: 'Monika',
      unsavedConnect: 'Inai hankwa — hanka mcp.json opo u kwate.',
      noOutput: 'Kape na oshiloko natango.',
      reloadFailed: 'Okupindula MCP kwa nyona',
      savedTitle: 'Omuseva wa MCP owa xupifwa',
      newServer: 'Omuseva ompe',
      reload: 'Pindula MCP',
      reloading: 'Oku pindula...',
      emptyTitle: 'Kape na ovaseva va MCP',
      emptyDesc: 'Wedha omuseva wa stdio ile HTTP opo u ulike oitooli ya MCP.',
      disabled: 'Kwa imwa',
      editServer: 'Lundulula omuseva',
      name: 'Edhina',
      remove: 'Kufa po',
      saveServer: 'Xupifa omuseva',
      test: 'Testa omukwato',
      testing: 'Oku testa...',
      testFailed: 'Omukwato kwa nyona',
      tabServers: 'Ovaseva',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Oku pakula katalogo ya MCP...',
      catalogLoadFailed: 'Katalogo ya MCP kwa nyona okupakulwa',
      savedMessage: name => `${name} otashi longifwa konima eshi MCP ya tulululwa vali.`,
      serverJson: 'Seva JSON',
      testOk: count => `Okwa connectilwa — ${count} tool${count === 1 ? '' : 's'} okwa vulila`,
      enableServer: name => `Kala ${name}`,
      disableServer: name => `Kutula ${name}`,
      serverEnabled: name => `${name} ya longifwa — otashi longo momafimbo mape okulongifa.`,
      serverDisabled: name => `${name} ya dimwa — otashi longo momafimbo mape okulongifa.`,
      toggleFailed: name => `Okwa falla okutula toggle ${name}`,
      catalogInstallStarted: name => `Okwa installa ${name}... okwa longa moka sessions dhipe ngele okwa manana.`,
      catalogInstallFailed: name => `Okwa falla okutula install ${name}`,
      catalogEnvPrompt: name => `${name} oya pumbwa omauyelele okuliyandja`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ya longifwa`,
      authenticatedMessage: (server, count) => `${server}: oilongifo ${count}`,
      enableTool: tool => `Kala ${tool}`,
      disableTool: tool => `Kutula ${tool}`
    },
    model: {
      loading: 'Otai pakuwa okonfigurasi yomodela...',
      appliesDesc:
        'Otai kala po komasesheni made. Longifa omuhooli womodela mokomposa opo u lundulule mbala ochat i kala po.',
      provider: 'Omugandji',
      model: 'Omodela',
      applying: 'Oku tula mo...',
      defaultsLabel: 'Oipango yopamwe',
      reasoning: 'Okudiladila',
      reasoningOff: 'Dhimwa',
      defaultsFailed: 'Kwa hala okuhangula oipango yopamwe yomodela',
      auxiliaryTitle: 'Omodela dokukwafela',
      resetAllToMain: 'Tula ayihe pehovelo komodela omukulu',
      auxiliaryDesc:
        'Oilonga yokukwafela oi longifwa komodela omukulu opamwe. Pa oshilonga keshe omodela yaye mwene opo u shi lundulule.',
      setToMain: 'Tula komodela omukulu',
      change: 'Lundulula',
      autoUseMain: 'auto · longifa omodela omukulu',
      providerDefault: '(opamwe yomufindiki)',
      fallbackAdd: 'Wedha okukalapo',
      fallbackEmpty: 'Kape na omodela dokukalapo — omodela opamwe oi longifwa kakele ngeenge tai hala.',
      notInCatalog: 'kai mo molista yomodela yomufindiki ou — oifono oi na okushuna komukalapo.',
      tasks: {
        vision: {
          label: 'Okumona',
          hint: 'Okukonakona efano'
        },
        web_extract: {
          label: 'Okukupa mo kwa web',
          hint: 'Okupendula epandja'
        },
        compression: {
          label: 'Okukanyuna',
          hint: 'Okukanyuna kwomukalo'
        },
        skills_hub: {
          label: 'Ondaho yomayelelo',
          hint: 'Okukona omayelelo'
        },
        approval: {
          label: 'Okulumbatira',
          hint: 'Okulumbatira okuyendela'
        },
        mcp: {
          hint: 'Omutungululo woshinangwalikishi sha MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Okutunga omitwe',
          hint: 'Omitwe domakundi'
        },
        curator: {
          label: 'Omukulili',
          hint: 'Okutala oshikando shomayelelo'
        }
      },
      moaDesc:
        'Konfigura preajustas nomatas ke apareka komo modelos sub la provedora Miksatura de Agentes. El agregador es el modelo aktora — el ekzekuta kada paso del buks de ilas, e plu del kosto del eksekusion se faktura a su provedora.',
      staleAux: (count, names, provider) =>
        `${count} tasko auxiliaro ${count === 1 ? '' : 's'} (${names}) ankora se ekzekuta en ${provider}, no en tu modelo principa.`,
      otherProviders: 'altra provedoras',
      setDefault: 'Defini komo predeterminata',
      addPreset: 'Adja preajusta',
      addReference: 'Adja modelo de referenca',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Okutwala akaunti',
      haveApiKey: 'Ove u na okukiina API?',
      intro:
        'Okwingila nosubscription — kape na API key yokukopa. OpenAmer ota ningi sign-in yo browser kwoove, apa mwa app.',
      connected: 'Okwatwa',
      collapse: 'Okuhwama',
      connectAnother: 'Okutwala omufindishi umwe',
      otherProviders: 'Ovafindishi vanhu',
      disconnect: 'Okukutula',
      disconnectInTerminal: 'Kutula (ota di ningine okomanda yokukufa po moterminal)',
      removedTitle: 'Akaunta a kufwa po',
      noProviderKeys: 'Kape na oofititi dha API dhomugandji dha kala po.',
      searchKeys: 'Konga ovagandji…',
      noKeysMatch: 'Kape na ovagandji tava wanifa okukonga kwoye.',
      localEndpoint: {
        title: 'Epelulo lyopamwe / lyokuhoolola',
        description:
          'Pangula OpenAmer kepelulo keshe lya wana na OpenAI-compatible (Zyphra, vLLM, llama.cpp, Ollama, nokuli).'
      },
      loading: 'Okuveta ovagandji...',
      removeConfirm: provider => `Hana ${provider}?`,
      removeExternalGeneric: provider => `${provider} ota pangelwa ku CLI yayo — i kusha mo omwo.`,
      removeKeyManaged: provider => `${provider} oya longekidwa neshapi la API. I kusha mo mOshapi sha API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Okwa longitha "${command}" moka terminal okuti u-clear credential.`,
      removeTerminalRunning: provider => `Okwa longitha ${provider} disconnect moka terminal…`,
      removedMessage: provider => `${provider} oya kushwa mo.`,
      failedRemove: provider => `Kuna vulila okutula remove ${provider}`
    },
    sessions: {
      loading: 'Okuveta oosesheni dha hongwa…',
      archivedTitle: 'Oosesheni dha hongwa',
      emptyArchivedTitle: 'Kape na sha sha hongwa',
      emptyArchivedDesc: 'Honga echati opo u li holeke apa.',
      unarchive: 'Kufa mo mokuhongwa',
      deletePermanently: 'Kufa po alushe',
      restored: 'A shunwa po',
      autoArchiveTitle: 'Honga owini oochat dha kulupa',
      autoArchiveDesc:
        'Honga nowini oochat odo uhe na okudhi kwata efimbo lile. Oochat dha kwatwa itadhi hongwa nande, ndele kape na sha ta ka kufwa po — oochat dha hongwa otadhi ka kala apa.',
      autoArchiveDaysLabel: 'Honga konima',
      autoArchiveDaysUnit: 'omafiku okuhawa',
      autoArchiveFailed: 'Inaashi dula okwalula auto-archive',
      defaultDirTitle: 'Oshifo shoprojekti shopetameko',
      defaultDirDesc:
        'Omashendjo mape ohaa tameka moshifo eshi ngeenge ino hoolola shimwe. Shi fiye shihe na okusetwa opo u longife oshifo shoye shokukala.',
      change: 'Kwalu',
      choose: 'Hoolola',
      clear: 'Pangula',
      notSet: 'Inaashi setwa',
      failedLoad: 'Omashendjo aa adilwa inaa dula okutulwa',
      unarchiveFailed: 'Okushuna mokati kwa nyona',
      deleteFailed: 'Okudhima kwa nyona',
      updateDirFailed: 'Inaashi dula okwalula oshifo shopetameko',
      clearDirFailed: 'Inaashi dula okupangula oshifo shopetameko',
      archivedIntro:
        'Okukwetha okugodiswe kafihelwe ku lukandu kodhi shila oshipo zao zose. Ctrl/⌘-click okukwetha ku lukandu okuya ku godisa.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Hulika permanently "${title}"? Okwa vulila okutula undo.`,
      defaultDirUpdated: 'Direktori yeprojekti yokupili shashintjwa — za okukwetha omusha (Ctrl/⌘+N) okuya oku kola',
      defaultsTo: label => `Defaults ku ${label}.`
    },
    toolsets: {
      loadingConfig: 'Otayi tula omasetelo',
      savedTitle: 'Oukwafelwa wa xupifwa',
      removedTitle: 'Oukwafelwa wa kufwa',
      set: 'Setwa',
      notSet: 'Inaashi setwa',
      selectedTitle: 'Omugandji a hoololwa',
      failedLoad: 'Omasetelo oshilongifo inaa dula okutulwa',
      noProviderOptions:
        'Oshilongifo eshi kashi na oishomo yovagandji — shi pe enghono, noshi longa nokupangwa kwoye kwopaife.',
      noProviders: 'Kape na ovagandji va hangika koshilongifo eshi paife.',
      ready: 'Owa yaluka',
      needsSignIn: 'Owa pumbwa okunyola mo',
      needsSetup: 'Owa pumbwa okupangwa',
      openamerIncluded: 'Oshi li mosubskripsion ya OpenAmer — nyola mo ku OpenAmer Portal opo u shi tule mo.',
      openamerAuthNeededTitle: 'Nyola mo ku OpenAmer Portal',
      openamerAuthSignIn: 'Nyola mo',
      openamerAuthDoneTitle: 'OpenAmer Portal ya kwatakanifwa',
      openamerAuthDoneMessage: 'Oikwatafano yosubskripsion yoye oya kala i na enghono paife.',
      openamerAuthFailed: 'Okunyola mo ku OpenAmer Portal inaku wanifwa',
      noApiKeyRequired: 'Kape na oshifiniko shAPI sha pumbiwa.',
      postSetupInstalledHint: 'Kwa tulwa po. Ninga okupanga vali ashike ngeenge oshinima sha teka.',
      postSetupRun: 'Ninga okupanga',
      postSetupRerun: 'Ninga okupanga vali',
      postSetupInstalled: 'Kwa tulwa po',
      postSetupRunning: 'Ota tulwa po…',
      postSetupStarting: 'Ota tameka…',
      postSetupCompleteTitle: 'Okupanga kwa wanifwa',
      postSetupErrorTitle: 'Okupanga kwa manena nomapuko',
      webCapabilityUnset: 'inai tulwa',
      webUseForSearch: 'Longifa okukonga',
      webUseForExtract: 'Longifa okupalula',
      webUsedForSearch: 'Backend yokukonga',
      webUsedForExtract: 'Backend yokupalula',
      loadingModels: 'Okuuta katalog yomodela…',
      modelSectionTitle: 'Modela',
      modelInUse: 'I li mokulongifa',
      modelDefault: 'yopetameko',
      modelInactiveHint: 'Hoolola backend ei tete opo u lundulule modela yayo.',
      modelSelectedTitle: 'Modela ya hoololwa',
      terminalBackend: {
        sectionTitle: 'Backend yokukatuka',
        loading: 'Oku konakona backends yokukatuka…',
        failedLoad: 'Kaku na eshi tashi dulu okuuta backends yoterminal',
        ready: 'Tayari',
        needsSetup: 'Oya pumbwa okutulwa',
        unavailable: 'Kai li ko',
        inUse: 'I li mokulongifa',
        selectedTitle: 'Backend ya hoololwa',
        needsSetupHint: 'Oto dulu okuhoolola backend ei paife — omando itai longa fiyo okutulwa kwa pwa.',
        selectedMessage: backend => `Omalunde gokulundulula ngashika ${backend}. Okukala koshitika koshitika shasha.`,
        failedSelect: backend => `Kwashitika okuhulula ${backend}`
      },
      savedMessage: key => `${key} oya yambululwa.`,
      removedMessage: key => `${key} oya kushwa mo.`,
      failedSave: key => `Okwa falla okutula save ${key}`,
      failedRemove: key => `Okwa falla okutula remove ${key}`,
      failedReveal: key => `Okwa falla okutula reveal ${key}`,
      removeConfirm: key => `Remove ${key} moka .env?`,
      selectedMessage: provider => `${provider} otai longo paife.`,
      failedSelect: provider => `Okwa falla okutula select ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} oya xupifwa, ashike itai tameke okulonga manga ino hovela mOmweelo wa OpenAmer.`,
      postSetupHint: step =>
        `Backend nda okwa pumbula install ya shimwe (${step}). Okwa longa moka machine nda — okwa vulila okutula minutes dhipe.`,
      postSetupCompleteMessage: step => `${step} oya tulwa mo.`,
      postSetupErrorMessage: step => `Check log lya ${step}.`,
      postSetupFailed: step => `Okwa falla okutula run ${step} setup`,
      webSearchActive: backend => `Konga: ${backend}`,
      webExtractActive: backend => `Kutula: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} otashi ungaunga ngashingeyi na ${capability} yomonhele.`,
      failedSelectCapability: provider => `Kwashitika okukala ${provider}`,
      modelCount: count => `${count} oshihopaenenwa${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} otashi longo momafimbo mape oilonga.`,
      failedSelectModel: model => `Kwashitika okuhulula ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Oikando yokuhoolola',
      delete: 'Kufa po oshikando',
      emptyTitle: 'Kape na oikando yokuhoolola',
      emptyDesc: 'Wedha oshikando tashi kambadanapo na OpenAI pwaashi.',
      providerId: 'ID yomugandji',
      endpointUrl: 'URL yoshikando',
      defaultModel: 'Oshimoni shokutanga',
      apiKey: 'Okiya yAPI',
      useForNewChats: 'Longifa moipopyo ipe',
      discover: 'Tanga nzembo',
      newEndpoint: 'Endpoint mpya'
    },
    computerUse: {
      checking: 'Kutanga nzembo ya Computer Use…',
      installHint: 'Installa backend ya cua-driver kuze emona mashine oyo.',
      screenRecording: 'Kufika screene',
      driverHealth: 'Woyo wa driver',
      ready: 'Computer Use ilyo tayeba. Soba agent awuka app mpi kanda ahawana.'
    },
    uninstall: {
      dangerZone: 'Mbandu ya hatari',
      confirm: 'Kondimela kupimpa',
      action: 'Pimpa OpenAmer',
      guiTitle: 'Pimpa Chat GUI kaka',
      guiDesc: 'Pimpa app oyo ya desktop. Agent ya OpenAmer, config mpi chats yote ebombana.',
      guiConsequence: 'Chat GUI ya desktop (app oyo mpi data yayo)',
      liteTitle: 'Pimpa GUI + agent, bomba data yangu',
      liteDesc: 'Pimpa app mpi agent ya OpenAmer, kansi bomba config, chats, mpi secrets for reinstall nao.',
      liteConsequence: 'Chat GUI mpi agent ya OpenAmer (config, chats, mpi secrets ebombana)',
      fullTitle: 'Pimpa nyonso',
      fullDesc: 'Pimpa app, agent, mpi data nyonso ya user - config, chats, jobs za schedule, secrets, logs.',
      fullConsequence: 'NYONSO - Chat GUI, agent ya OpenAmer, mpi config, chats, secrets, mpi logs yote ya wowe.'
    },
    billingUi: {
      threshold: 'Ngowano',
      thresholdAria: 'Ngowano ya auto-refill',
      reloadTo: 'Reload kino',
      reloadToAria: 'Milingi ya reload-to ya auto-refill',
      turnOffQuestion: 'Simbisa auto-refill?',
      turnOff: 'Simbisa',
      disable: 'Kansaha',
      openVerification: 'Sohara peja kaiha',
      dismiss: 'Sohaha',
      waiting: 'Kaiha linku roroba…',
      verifyToContinue: 'Kaiha kaha terobu',
      openPortal: 'Sohara porta kaiha',
      currentPlan: 'Planu yote',
      scheduled: 'Yotepu',
      downgrade: 'Kansaha planu',
      backToBilling: 'Billingi kuaraha',
      plans: 'Planu',
      noPlans: 'Planu naiha terobu yote.',
      tryAgain: 'Sesa terobu'
    },
    memoryProvider: {
      loadFailed: error => `Omayetwalulo omugandjifi womemoria ina a pakulwa: ${error}`,
      retry: 'Sesa terobu',
      loading: 'Memory provideru setiti kaiheraha...',
      settingsTitle: label => `Oipindi ya ${label}`,
      pillSet: label => `${label} ya tulwa`,
      pillUnset: label => `${label} inai tulwa`,
      fullConfig: 'Configu yote…'
    }
  },
  skills: {
    tabSkills: 'Uunongo',
    tabToolsets: 'Iilongifo',
    tabHub: 'Tala Hub',
    all: 'Aishe',
    searchSkills: 'Konga uunongo...',
    searchToolsets: 'Konga iilongifo...',
    refresh: 'Vuyulula uunongo',
    refreshing: 'Okuvuyulula uunongo',
    loading: 'Oku pakela oonkondo...',
    noSkillsTitle: 'Kape na uunongo wa monika',
    noSkillsDesc: 'Kambafana okukonga kwa hafa nenge omukandjo wa lwa.',
    noToolsetsTitle: 'Kape na iilongifo ya monika',
    noToolsetsDesc: 'Kambafana okukonga kwa hafa.',
    noDescription: 'Kape na efatululo.',
    configured: 'Ya longekidwa',
    needsKeys: 'Oku pumbwa oonkey',
    visionModelHint:
      'Okumona oku longifa epangulilo lyoye lyomodelo yekwafo — omodelo i wapa okumona efano oyo i hoololwa mbo, hasho ko-provider apa.',
    visionModelLink: 'Hoolola omodelo yokumona mu Omapangulilo → Oomodelo',
    skillsLoadFailed: 'Uunongo kwa nyatuka oku pakelwa.',
    skillArchivedTitle: 'Ounongo wa pakwa',
    skillArchivedMessage: 'Otashi dulu okushuna okupitila mo openamer curator restore.',
    hub: {
      searchPlaceholder: 'Konga muhub wounongo',
      search: 'Konga',
      searching: 'Oku konga...',
      connectingHubs: 'Oku kwatanisha noohub dounongo...',
      connectedHubs: 'Oohub da kwatanishwa:',
      featured: 'Ounongo wa hoololwa',
      landingHint:
        'Konga muhub opo u mone ounongo tau dulu okutulwa okuza kofindex yopambelela, GitHub, nomishangomwa yomoshitukulwa.',
      noResults: 'Kape na ounongo wa faafana wa monika muhub.',
      installed: 'Wa tulwa',
      install: 'Tula',
      installing: 'Oku tula...',
      uninstall: 'Kufa',
      uninstalling: 'Oku kufa...',
      updateAll: 'Yelula wa tulwa',
      updating: 'Oku yelula...',
      preview: 'Tala komeho',
      scan: 'Skena',
      scanning: 'Oku skena...',
      close: 'Pata',
      files: 'Omafaela',
      noReadme: 'Ounongo ou kau na etalelopo lya SKILL.md.',
      trust: {
        builtin: 'Kwatelwa mo',
        trusted: 'Lineekelwa',
        community: 'Oshigwana'
      },
      verdictSafe: 'Shihe noshiponga',
      verdictCaution: 'Koleka',
      verdictDangerous: 'Oshiponga',
      policyAllow: 'Okukwatela mo kwa pitikwa',
      policyAsk: 'Tala po manga inoo kwatela mo',
      policyBlock: 'Okukwatela mo kwa idilwa kompango',
      noFindings: 'Kape na omalimbililo gokugamena.',
      updateStarted: 'Okuyendula omounongo ya kwatelwa mo...',
      actionFailed: 'Oshilonga shounongo sha ndopa.',
      actionLog: 'Efutilo lyomilonga',
      loadFailed: 'Onganda younongo ya ndopa okutulwa.',
      previewFailed: 'Etalelopo lyounongo lya ndopa.',
      scanFailed: 'Okukonakona okugamena kwa ndopa.',
      searchFailed: 'Okukonga monganda younongo kwa ndopa.',
      resultCount: (count, ms) => `${count} oshizemo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Oshikalo sha pwa: ${sources}`,
      findings: count => `${count} oshimonekwa${count === 1 ? '' : 's'}`,
      installStarted: name => `Okukala ${name}...`,
      uninstallStarted: name => `Okutula ${name}...`
    },
    toolsetsRefreshFailed: 'Oishilongitho itai dulu okupyaululwa',
    skillEnabled: 'Ounongo wa pitikwa',
    skillDisabled: 'Ounongo wa kandelwa',
    toolsetEnabled: 'Oshilongitho sha pitikwa',
    toolsetDisabled: 'Oshilongitho sha kandelwa',
    sortMostUsed: 'Yi longithwa unene',
    sortMostUsedDesc: '↓ Yi longithwa unene',
    sortLeastUsedAsc: '↑ Yi longithwa kashona',
    enableAll: 'Pitika ayihe',
    disableAll: 'Kandela ayihe',
    disableUnused: 'Kandela inai longithwa',
    bulkNoChange: 'Kape na shimwe tashi hindulwa.',
    provenance: {
      agent: 'Sha lihongwa',
      bundled: 'Sha kwatelwa mo',
      hub: 'Oshikondo'
    },
    changesApplyNewSessions: 'Oihinduka otai kwatela mo oiseshini ipe.',
    skillUpdated: 'Ounongo wa pyaululwa',
    edit: 'Lundulula',
    archive: 'Kaleka',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} omaputu oilongifo okwa tandavelwa`,
    configureToolset: label => `Longolola ${label}`,
    toggleToolset: label => `Kutula/Kala omalundululo ga ${label}`,
    appliesToNewSessions: name => `${name} ota longifwa momafimbo mape.`,
    failedToUpdate: name => `Kwashitika okulongolola ${name}`,
    sortAlpha: 'Okuza A fiyo Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} oya yambululwa omolweenghundafana dipe.`,
    usageCount: count => `okulongekidha ${count}×`,
    emptyNoneFound: noun => `Kwashitika ${noun}`,
    emptyNothingMatches: query => `Kuna oshikelele sha ${query}.`,
    emptyNoneAvailable: noun => `Kuna oshikelele sha ${noun} shashika.`,
    tabPlugins: 'I-plugin',
    searchPlugins: 'Zuva i-plugin...',
    pluginsCount: n => `${n} oikwafo`,
    pluginsEmptyTitle: 'Kuna i-plugin ya zualwa',
    pluginsEmptyDesc:
      'Sila i-plugin okuza mu Git repository oku kwi — i-plugin ya agent haku liya okukala ya tula po sigo ya vutulwe.',
    pluginsNoMatch: 'Kuna i-plugin ya zualwa moku zuvila',
    pluginsLoadFailed: 'Haku vutulwa okulodha i-plugin',
    pluginsInstall: 'Kusenda',
    pluginsInstallOk: name => `I-plugin "${name}" ya silwa`,
    pluginsInstallFailed: 'Okusila kwa fela',
    pluginsInstallPlaceholder: 'owner/repo hoku https://github.com/owner/repo',
    pluginsRescan: 'Zuva uupya',
    pluginsRescanFailed: 'Okuzuva uupya kwa fela',
    pluginsStatusDisabled: 'ya tula po',
    pluginsStatusEnabled: 'ya vutulwa',
    pluginsSearchFailed: 'Okuzuva mu GitHub kwa fela',
    pluginsDiscoverAction: query => `Zuva mu GitHub i-plugin "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositories te yikila openamer-plugin te "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kuna nenge mu GitHub ya "${query}" — okuzuva oku zualela owala i-repository moka mu na topic ya openamer-plugin, nokuzuva mu GitHub okwa tula po limit. Sila owner/repo ya hala oku kwi.`,
    pluginsStatusInactive: 'ya tula po',
    pluginsToggleFailed: 'Haku vutulwa okunyanola oshimo sha i-plugin'
  },
  starmap: {
    title: 'Graf yomadimbulukwa',
    close: 'Patela graf yomadimbulukwa',
    refresh: 'Pivilula',
    memory: 'Omadimbulukwa',
    filterAll: 'Aeshe',
    filterUsed: 'Ya longifwa',
    filterLearned: 'Ya lilongwa',
    viewGraph: 'Graf',
    loadFailed: 'Ita i dula okututila graf yomadimbulukwa',
    loading: 'Otai tutilwa…',
    emptyTitle: 'Kape na sha shi lilongwa natango',
    emptyDesc: 'Ngaashi OpenAmer ta tungu ounongo nomadimbulukwa omolwoilonga yoye, otai monika apa.',
    share: 'Yandja mapa',
    shareHint:
      'Kopa okoodi opo u yandje mapa ndino, ile u dope imwe opo i tutilwe. Oyo i kwata ashike okupangwa, haina omadimbulukwa ile otesti younongo yoye.',
    shareTitle: 'Eta / pitifa mapa',
    sharePlaceholder: 'Dopa okoodi yemapa…',
    copy: 'Kopa okoodi yemapa',
    copied: 'Ya kopwa!',
    importMap: 'Eta mapa',
    importBtn: 'Tutila',
    importEmpty: 'Pachika okoodi yomapa opo u i tule.',
    importedBadge: 'Omapa ya etwa',
    resetToMine: 'Shuna komapa ange',
    subtitle: (nodes, clusters) => `Omaukonentu ${nodes} momaludi ${clusters}`,
    importSuccess: nodes => `Okaalita ke na ${nodes} ${nodes === 1 ? 'node' : 'nodes'} oka longwa.`
  },
  agents: {
    close: 'Vala aagent',
    title: 'Tumbula omuti',
    subtitle: 'Iilonga yomukwathi omunini yopethimbo lyokweenda kwapaife.',
    emptyTitle: 'Kape na oma-subagent a na omwenyo',
    emptyDesc: 'Uuna okweenda taku gandja iilonga, aana aakwathi otai tuma enkondolo lyawo mpaka.',
    running: 'Otai i',
    failed: 'Kwa kandwa',
    done: 'Kwa mana',
    streaming: 'Otai tuma',
    files: 'Omafayilo',
    ageNow: 'ngashingeyi',
    moreFiles: count => `+${count} omapala ga hingu`,
    delegation: index => `Okulundulula ${index}`,
    workers: count => `Ovanailonga ${count}`,
    workersActive: count => `${count} tai longo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} tai longo`,
    failedCount: count => `${count} ya dopa`,
    toolsCount: count => `Oilongifo ${count}`,
    filesCount: count => `omafayela ${count}`,
    updatedAgo: age => `kwalongolola ${age}`,
    ageSeconds: seconds => `osekonde ${seconds} da pita`,
    ageMinutes: minutes => `ominute ${minutes} da pita`,
    ageHours: hours => `omawola ${hours} a pita`,
    ageDays: days => `omafiku ${days} a pita`,
    durationSeconds: seconds => `osekonde ${seconds}`,
    durationMinutes: (minutes, seconds) => `ominute ${minutes} nosekonde ${seconds}`,
    tokens: value => `oitukulwa ${value}`
  },
  commandCenter: {
    close: 'Vala osenta yokomanda',
    paletteTitle: 'Opaleta yokomanda',
    back: 'Shuna',
    searchPlaceholder: 'Konga oomasession, oomaview, niilonga',
    goTo: 'I ku',
    goToSession: 'I ku osession',
    branches: 'Iitayi',
    commands: 'Omapango',
    commandCenter: 'Oshikondo shOmapango',
    appearance: 'Emonikilo',
    settings: 'Omashendjo',
    changeTheme: 'Shandula thema',
    changeColorMode: 'Shandula omukalo womalwa…',
    pets: {
      title: 'Iimuna yomeumbo',
      placeholder: 'Konga iimuna yomeumbo…',
      loading: 'Okupakula oshigongi shepetdex…',
      error: 'Inashi dula okufika koshigongi shepetdex.',
      staleBackend: 'Hululula OpenAmer opo u longife iimuna — backend oya tetekela oilonga ei.',
      empty: 'Kape na iimuna tai iwana.',
      turnOff: 'Dima',
      turnOn: 'Kwatela',
      installed: 'Ya tulwa',
      generatedTag: 'Ya shitwa',
      adoptFailed: 'Inashi dula okukufa oshimuna osho.',
      toggleFailed: 'Inashi dula okushandula oshimuna.',
      noneAvailable: 'Kape na iimuna yi li po — hoolola imwe pevi opo u i tule.'
    },
    generatePet: {
      title: 'Hanga oshimakuwa',
      placeholder: 'Hokolola oshimakuwa opo u shi hange…',
      promptHint: 'Shanga ehokololo, ndele to tinya Enter opo u hange omikalo ine.',
      readyHint: 'Tinya Enter opo u hange omikalo ine okudja mehokololo loye.',
      generate: 'Hanga',
      generating: 'Oku hange…',
      retry: 'Linga vali',
      hatch: 'Kuva',
      spawning: 'Oku kuva…',
      hatching: 'Oku kuva oshimakuwa shoye…',
      hatchingSub: 'Oku shi pe omwenyo…',
      hatched: 'Oshi kuva!',
      hatchComposing: 'Oku shi tungu…',
      hatchSaving: 'Opu shi popepi…',
      namePlaceholder: 'Pa oshimakuwa shoye edhina',
      staleBackend: 'Yelula OpenAmer opo i hange iimakuwa.',
      backgroundHint: 'Oto dulu oku shi patela — OpenAmer otai ku lombwele ngeenge ya mana.',
      slowProviderHint: 'Otashi dulu okukwata omaminute mahapu',
      remix: 'Hanga vali',
      remixConfirmTitle: 'Hanga vali omukalo uu?',
      remixConfirmBody: 'Eshi otashi etifa omatopo mape, taa tameke na eshi. Otashi kala omaminuti mahapu.',
      genericError: 'Okushita kwa nyona — edula vali ile hoolola omayele.',
      referenceImageTooLarge: 'Efano lokutalifa oli kulu unene. Longifa imwe i li koshi yoo 16 MB.',
      referenceImageInvalid: 'Kape na okulesha efano lokutalifa. Longifa PNG, JPG, WebP ile GIF.',
      adopt: 'Tambula',
      startOver: 'Tameka vali',
      hatchRow: (_state, done, total) => `Okutula eframu ${done} m ${total}…`
    },
    installTheme: {
      title: 'Tula po otheme…',
      pageTitle: 'Tula po otheme',
      placeholder: 'Konga mo VS Code Marketplace...',
      loading: 'Oku konga mo Marketplace...',
      error: 'Kape na okumona Marketplace.',
      empty: 'Kape na otheme tai fanana.',
      install: 'Tula po',
      installing: 'Oku tula po...',
      installed: 'Ya tulwa po',
      installs: count => `omatulo ${count}`
    },
    settingsFields: 'Omapulapula omayalulo',
    mcpServers: 'Aaseva MCP',
    archivedChats: 'Omapopyo a tuvikwa',
    sections: {
      maintenance: 'Okukaleka po',
      sessions: 'Omasessioni',
      system: 'Ehangano',
      usage: 'Okulongifa'
    },
    sectionEntries: {
      usage: {
        title: 'Opanel yokushandja',
        detail: 'Token, ondando nomakwatakaneno ounongo'
      },
      sessions: {
        title: 'Opanel yooseshini',
        detail: 'Konga, panga, no pangelako ooseshini'
      },
      system: {
        title: 'Opanel yehangano',
        detail: 'Omukalo gwegateway, omalogi, okutameka/okuyelula'
      }
    },
    providerNavigate: 'Enda',
    providerSessions: 'Omasheso',
    refresh: 'Hemba',
    refreshing: 'Okuhemba...',
    noResults: 'Kape na omizizilo tayi wilana.',
    pinSession: 'Kakatela osesheni',
    unpinSession: 'Kufa okukakatela osesheni',
    exportSession: 'Tuma osesheni pondje',
    deleteSession: 'Dima osesheni',
    noSessions: 'Kape na osesheni natango.',
    gatewayRunning: 'Oshivelo shomiyalu tashi longo',
    gatewayStopped: 'Oshivelo shomiyalu sha thikama',
    restartGateway: 'Patulula oshivelo',
    gatewayRestartFailed: 'Okupatulula oshivelo kwa ha pondola.',
    updateOpenAmer: 'Hemba OpenAmer',
    actionRunning: 'tashi longo',
    actionDone: 'sha wanifwa',
    actionFailed: 'kwa ha pondola',
    sectionDescriptions: {
      maintenance: 'Omafatululo, omafumbelo, omupangi, nedata lyomadidiliko',
      sessions: 'Konga no pangelako ooseshini',
      system: 'Omukalo, omalogi, nomalongakano ehangano',
      usage: 'Token, ondando, nomalongakano eshongo pethimbo'
    },
    nav: {
      newChat: {
        title: 'Oseshini yipe',
        detail: 'Tameka oseshini yipe'
      },
      settings: {
        title: 'Omalongekelo',
        detail: 'Longeka oshitako shOpenAmer'
      },
      skills: {
        title: 'Omaunamashongo',
        detail: 'Omashongo, oitooli, noomaserver oMCP'
      },
      messaging: {
        title: 'Omatumwalaka',
        detail: 'Longeka Telegram, Slack, Discord, nokunye'
      },
      artifacts: {
        title: 'Oinyolwa',
        detail: 'Tala oinima ya shitwa'
      }
    },
    actionStartedWaiting: 'Oshilonga sha tameka, otashi teelele omukalo...',
    loadingStatus: 'Okupakula omukalo...',
    recentLogs: 'Omadokomenta okomesho',
    noLogs: 'Kape na omadokomenta a pakulwa natango.',
    statSessions: 'Omasikona',
    statApiCalls: 'Omaito API',
    statTokens: 'Omatokeni mo/kunze',
    statCost: 'Ondando yelekwa',
    loadingUsage: 'Okupakula okulongifa...',
    retry: 'Kambela vali',
    dailyTokens: 'Omatokeni esiku',
    input: 'okutula',
    output: 'okupitifa',
    noDailyActivity: 'Kape na oshilonga esiku.',
    topModels: 'Oimodeli yopombanda',
    noModelUsage: 'Kape na okulongifa oimodeli natango.',
    topSkills: 'Omaunongo opombanda',
    noSkillActivity: 'Kape na oshilonga shomaunongo natango.',
    logFile: 'Ofaila yomadokomenta',
    logLevel: 'Oshikando',
    maintenance: {
      curatorNeverRan: 'Ina pu ningwa',
      pause: 'Pausa',
      resume: 'Kontinua',
      runNow: 'Ninga paife',
      memoryData: 'Data yememoria',
      memoryDataDesc: 'Omafina ememoria a kwatela mo a yandjwa mo omasheso aeshe',
      builtinMemory: 'sho kwatela mo',
      memoryFile: 'Ememoria lyomuyakuli (MEMORY.md)',
      userFile: 'Oprofila yomulongifi (USER.md)',
      empty: 'sha hala',
      resetMemory: 'Lundulula ememoria',
      resetUser: 'Lundulula oprofila',
      resetAll: 'Lundulula ivali',
      resetFailed: 'Okulundulula ememoria kwa puka',
      running: 'Otai ningwa...',
      viewLog: 'Log yoilonga',
      runOps: 'Omadiagnostika',
      doctor: 'Tameka omudokotola',
      doctorDesc: 'Kona onkalo yokutula mo, omayandjulo, novayandji',
      securityAudit: 'Okukona oukwamini',
      securityAuditDesc: 'Kona omayandjulo neendjebo omolwomayandjulo oikedi',
      backup: 'Panga oshiyandjwa',
      backupDesc: 'Zip omayandjulo, omadimbulukwa, eendjebo, neengudumo',
      debugShare: 'Yandja okukona oshilokwa',
      debugShareDesc: 'Tuma report ya hulithwa + omalog, pewa eelink zokuyandja (otai imwa po yo vene moula 6)',
      debugShareRunning: 'Otai tumwa report yokukona oshilokwa...',
      debugShareLinks: 'Eelink zokuyandja',
      debugShareFailed: 'Okuyandja okukona oshilokwa kwa fya',
      copyLink: 'Kopa eelink',
      linkCopied: 'Eelink ya kopwa',
      curator: 'Omukuluntu weendjebo',
      curatorDesc: 'Okutala ko lopedu otaku tula eendjebo da pangelwa komupangi da kulu',
      curatorPaused: 'Ya yekwa po',
      curatorActive: 'Tai longo',
      curatorDisabled: 'Ya imwa po',
      curatorLastRun: when => `Okulundulula lwa pwa ${when}`,
      memoryProvider: name => `Okulongesha: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Hana ${target}? Oshikelele shika tashi vulu okukala.`,
      resetDone: files => `Kwahana ${files}.`,
      actionStarted: name => `${name} ya hovela — taku landulwa oshinyolwa shoilonga...`,
      actionFailed: name => `${name} inai dula okuhovela`
    },
    logSearchPlaceholder: 'Hoolola eengodi domalog...',
    startInBranch: branch => `Oshikalo shasha m ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Oshitika shashika ${count}`,
    days: count => `${count}maf`,
    actualCost: cost => `shashika ${cost}`,
    noUsage: period => `Kuna okulongesha m oimali ya ${period} ya pwa.`,
    actions: count => `Oilonga ${count}`
  },
  messaging: {
    search: 'Konga omatumwalaka...',
    loading: 'Otai paka omatokolo omatumwalaka...',
    loadFailed: 'Okupaka omatokolo omatumwalaka kwa puka',
    states: {
      connected: 'Kwa kwatelwa',
      connecting: 'Okukwatakanisa',
      disabled: 'Inaashi longwa',
      fatal: 'Epuko',
      gateway_stopped: 'Oshivelo shomaimbila sha kankama',
      not_configured: 'Oshi pumbwa okulongekidwa',
      pending_restart: 'Oku pumbwa okutameka vali',
      retrying: 'Oku kambadhala vali',
      startup_failed: 'Okutameka kwa nyona'
    },
    unknown: 'Kaashi shiivike',
    hintPendingRestart: 'Tameka vali oshivelo shomaimbila oko ku status bar opo u longithe omalunduluko aa.',
    hintGatewayStopped: 'Tameka oshivelo shomaimbila oko ku status bar opo u kwatakane.',
    credentialsSet: 'Omalongekido okulogina a tulwa',
    needsSetup: 'Oshi pumbwa okulongekidwa',
    gatewayStopped: 'Oshivelo shomaimbila sha kankama',
    getCredentials: 'Kufa omalongekido oye okulogina',
    openSetupGuide: 'Peula omukanda wokulongekida',
    required: 'Sha pumbiwa',
    recommended: 'Sha lukilwa',
    noTokenNeeded:
      'Oshifika shika inashi pumbwa token apa. Longitha omukanda wokulongekida ku li kombada, ndele to shi pe efudo pevi.',
    enabled: 'Sha longwa',
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Omukalo wokuyamukula',
        help: 'tete, ayihe, nenge dima'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Twiila aveshe valongifi vaDiscord',
        help: 'Ehangano derike. Ngeenge oshili, keshe umwe ota dulu okutumina bot kape na olista yokutwiila.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID yoshitambi shokumbo',
        help: 'Oshitambi moka bot hai tumu omatumwalaka opo (cron output, omadhidhiliko).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Edina loshitambi shokumbo',
        help: 'Edina lokuliholola loshitambi shokumbo momaloga nokomutumbo wostatus.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Twiila aveshe valongifi vaiMessage',
        help: 'Ngeenge oshili, pitilila olista yokutwiila yaBlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Twiila aveshe valongifi vaMattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Oshitambi shokumbo'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Twiila aveshe valongifi vaQQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Oshitambi shokumbo shaQQ',
        help: 'Oshitambi nenge oshigongwa shokutuma cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Edina loshitambi shokumbo shaQQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token yobot yaSlack',
        help: 'Longifa token yobot okudja kuOAuth & Permissions konima yokutula app yoye yaSlack.',
        placeholder: 'Tula token yobot yaSlack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token yapp yaSlack',
        help: 'Longifa token yapp yopamwene i pumbiwa yoSocket Mode.',
        placeholder: 'Paka token yapp ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID dhomulongifi dha pitikwa dha Slack',
        help: 'Sha kumikwa. ID dhomulongifi dha Slack dha tukululwa nokoma.'
      },
      MATTERMOST_URL: {
        label: 'URL yoserver',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token yobot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID dhomulongifi dha pitikwa',
        help: 'Sha kumikwa. ID dhomulongifi dha Mattermost dha tukululwa nokoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL yoHomeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token yokupita'
      },
      MATRIX_USER_ID: {
        label: 'ID yomulongifi yobot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID dhomulongifi dha Matrix dha pitikwa',
        help: 'Sha kumikwa. ID dhomulongifi dha tukululwa nokoma mofomat yo @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL yobridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL yobridge ya signal-cli REST i li po.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Onomola yofon',
        help: 'Onomola ya shangithwa nomulambo woye wa signal-cli.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokene yobot',
        help: 'Ninga bot na @BotFather, ndele to dheke tokene oyo tai ku pe.',
        placeholder: 'Dheka tokene yobot yTelegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Oma ID ovalongifi vaTelegram a pitikwa',
        help: 'Sha lungamenwa. Oma ID omanamba a tulwa ko na komma okudja ku @userinfobot. Ngeenge inashi ningwa, keshe umwe e na okutuma omahapu ku bot yoye.'
      },
      TELEGRAM_PROXY: {
        label: 'URL yoproxy',
        help: 'Otai pumbiwa ashike moonetwo omo Telegram ya imwa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokene yobot',
        help: 'Ninga oprograma mo Discord Developer Portal, weda ko bot, ndele to dheke tokene yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Oma ID ovalongifi vaDiscord a pitikwa',
        help: 'Sha lungamenwa. Oma ID ovalongifi vaDiscord a tulwa ko na komma.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ovalongifi va Signal va pitikwa',
        help: 'Sha pumbiwa. Omaidentifai aSignal a tukanifwa nokoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Pitika omulambo wa WhatsApp',
        help: 'Ya tulwa kautomatika kokutogola kwo pevi. Shi fiye po ngaashi u shii shi pumbiwa.'
      },
      WHATSAPP_MODE: {
        label: 'Omukalo womulambo'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ovalongifi va WhatsApp va pitikwa',
        help: 'Sha pumbiwa. Oonomola domafono ile omaID aWhatsApp a tukanifwa nokoma.'
      }
    },
    disabled: 'Kwa imwa',
    unsavedChanges: 'Omayalulo inaa hulithwa',
    saving: 'Oku hulitha...',
    saveChanges: 'Hulitha omayalulo',
    saved: 'Awa hulithwa',
    replaceValue: 'Shintula ondando i li po',
    openDocs: 'Fungula omadokumente',
    restartToApply: 'Oyalulo ei otai kala mo konima yokutameka vali gateway.',
    restartToReconnect: 'Oiholela yipe otai kala mo konima yokutameka vali gateway.',
    advanced: count => `Okulongolola ( ${count} )`,
    clearField: key => `Hana ${key}`,
    enableAria: name => `Kala ${name}`,
    disableAria: name => `Kutula ${name}`,
    platformEnabled: name => `${name} oya tulwa miilonga`,
    platformDisabled: name => `${name} oya kufwa miilonga`,
    setupSaved: name => `Omauyukifo a ${name} oa kalekwa`,
    keyCleared: key => `${key} oya kombolwa`,
    setupUpdated: name => `Omalongekido a ${name} okwa yambululwa.`,
    failedUpdate: name => `Kwashitika okulongolola ${name}`,
    failedSave: name => `Kwashitika okuhifikila ${name}`,
    failedClear: key => `Kwashitika okuhana ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Konga owebhook...',
    loading: 'Oku londa owebhook...',
    loadFailed: 'Owebhook kwa hana okulonda',
    hint: 'Omaundululo osubscription otaa londa mbala ngeenge omutaambi ta longo. Omasubscription a kandifwa otaa anya omatokolwa taa uya.',
    empty: 'Kape na omasubscription owebhook natango.',
    disabledTitle: 'Omutaambi wowebhook okwa kandifwa.',
    disabledBody:
      'Owebhook osho oplatform yovene yegateway. Pitika ko apa opo u taambe omatokolwa aHTTP taa uya; omachannel okupopya otaa pumbiwa ashike ngeenge osubscription tai twala kuTelegram, Discord, Slack, ile kuchannel imwe.',
    enable: 'Pitika owebhook',
    enabling: 'Oku pitika...',
    enableRow: 'Pitika',
    disableRow: 'Kandifa',
    delete: 'Dima',
    deleting: 'Okufuta po...',
    deleted: 'Webhook ya futwa po',
    deleteTitle: 'Futa po webhook',
    deleteDescPrefix: 'Osho otashi ka kufa po alushe',
    deleteDescSuffix: '. Osho itashi vulu okushunithwa.',
    newSubscription: 'Oshikwatelo shipe',
    restarting: 'Gateway otai tameka vali...',
    restartNeeded: 'Webhook oda pitikwa, ndele gateway oi na okutamekwa vali opo omukwati a ye pomuline.',
    restartGateway: 'Tameka vali gateway',
    restartingGateway: 'Otai tameka vali...',
    enabledRestarting: 'Webhook da pitikwa; gateway otai tameka vali...',
    all: '(aishe)',
    deliverOnly: 'tuma ashike',
    createdTitle: 'Oshikwatelo sha hanganwa',
    createdSecretHint: 'Kopa oshiholekwa paife — osha hololwa lumwe ashike.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Oshiholekwa (sha hololwa lumwe)',
    done: 'Sha mana',
    fieldName: 'Edina',
    fieldNamePlaceholder: 'oshihopaenenwa: github-push',
    fieldDescription: 'Efatululo',
    fieldDescriptionPlaceholder: 'Osho webhook ei tai ningi (ngeenge wa hala)',
    fieldEvents: 'Iiningwanima',
    fieldEventsPlaceholder: 'Yi topolwa nge komma, etha ihe na sha opo ayihe',
    fieldSkills: 'Uunongo',
    fieldSkillsPlaceholder: 'omadina oounongo ya topolwa nge komma (ngeenge wa hala)',
    fieldDeliver: 'Yandja ku',
    fieldDeliverOnly: 'Yandja owala oshinyolwa',
    fieldPrompt: 'Oshiteelelwa',
    fieldPromptPlaceholder: 'Omalombwelo omulongeli ngeenge webhook ei tai ningi (ngeenge wa hala)',
    nameRequired: 'Edina ola pumbwa',
    create: 'Shita',
    creating: 'Tai shitwa...',
    created: 'Oya shitwa',
    copy: 'Kopa',
    deliverOptions: {
      log: 'Oshinyolwa',
      email: 'Oimeili',
      github_comment: 'Omukanda waGitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Okulongekidha (${count})`,
    enabled: (name: string) => `Sha tulwa miilonga: "${name}"`,
    disabled: (name: string) => `Sha kufwa miilonga: "${name}"`,
    deleteFailed: (name: string) => `Kwashitika okuhana "${name}"`,
    toggleFailed: (name: string) => `Kwashitika okulongolola "${name}"`,
    restartFailed: (detail: string) => `Okukala kwa gateway kwashitika${detail}`,
    createFailed: (detail: string) => `Kwashitika okukala: ${detail}`
  },
  profiles: {
    close: 'Finda omaprofile',
    nameHint: 'Omaletela omanini, omadigiti, omahyphen nomahifolo. Otashi tameka naletela ile digiti.',
    title: 'Omaprofile',
    search: 'Konga omaprofile...',
    loading: 'Okuta omaprofile...',
    newProfile: 'Oprofile ompe',
    allProfiles: 'Omaprofile aeshe',
    showAllProfiles: 'Ulikitha omaprofile aeshe',
    manageProfiles: 'Pangulula omaprofile…',
    color: 'Ombala…',
    autoColor: 'Okuyandja',
    noProfiles: 'Kape na omaprofile natango.',
    selectPrompt: 'Hoolola oprofile opo u tale omauyelele ayo.',
    refresh: 'Yambulula omaprofile',
    refreshing: 'Okuyambulula omaprofile',
    default: 'shokutameka',
    env: 'omudhingilila',
    defaultBadge: 'Shokutameka',
    rename: 'Lidhina',
    deleting: 'Okudima...',
    createDesc: 'Omaprofaile omayalulo aalikolwa wOpenAmer: okonfigilesha, ounghulungu, naSOUL.md yadwa.',
    nameLabel: 'Edina',
    cloneFrom: 'Kopisha okuza ku',
    cloneFromNone: 'Kape na (pwaa)',
    cloneFromDesc: 'Ota kopishe okonfigilesha, ounghulungu, naSOUL.md okuza keprofaile lyomulo lya hololwa.',
    cloneFromDefault: 'Kopisha okuza keprofaile lyopokati',
    cloneFromDefaultDesc: 'Kopisha okonfigilesha, ounghulungu, naSOUL.md okuza keprofaile lyoye lyopokati.',
    nameRequired: 'Edina ola pumbiwa.',
    creating: 'Oku shita...',
    createAction: 'Shita eprofaile',
    renameTitle: 'Lundula edina leprofaile',
    renameDescPrefix: 'Okulundula edina otaku lundula odirectory yeprofaile noma script aeshe oku',
    renameDescSuffix: '.',
    newNameLabel: 'Edina lipe',
    renaming: 'Okulundula edina...',
    created: 'Eprofaile la shitwa',
    renamed: 'Eprofaile la lundulwa edina',
    deleted: 'Eprofaile la dimwa',
    setupCopied: 'Oshilombwelo shokuyalula sha kopishwa',
    renameMenu: 'Lukisa edina…',
    editSoul: 'Lungula SOUL.md…',
    copySetup: 'Kopa omalongekido',
    copying: 'Okukopa...',
    modelLabel: 'Omodela',
    skillsLabel: 'Ounongo',
    notSet: 'Inashi tulwa',
    soulDesc: 'Omushangwa wosisteme nomayele opersona a kwatelwa moprofile ei.',
    soulOptional: 'ngeenge wa hala',
    soulPlaceholderCloned: 'kwa kopwa',
    soulPlaceholderEmpty: 'shihe na sha',
    unsavedChanges: 'Omalukisiko inaaya gidhwa',
    loadingSoul: 'Okulonda SOUL.md...',
    emptySoul: 'SOUL.md shihe na sha — hovela okushanga persona...',
    saving: 'Okugidha...',
    saveSoul: 'Gidha SOUL.md',
    deleteTitle: 'Dhaa oprofile?',
    deleteDescPrefix: 'Shika otashi ke dhaa',
    deleteDescMid: 'no okukufa po',
    deleteDescSuffix: 'odirectory yayo. Shika itashi vulu okulundululwa.',
    soulSaved: 'SOUL.md ya hupithwa',
    failedLoad: 'Okukondwa okutula oomprofila',
    failedDelete: 'Okukondwa okudhima omprofila',
    failedCopy: 'Okukondwa okukopa okomanda yokutula',
    failedLoadSoul: 'Okukondwa okutula SOUL.md',
    failedSaveSoul: 'Okukondwa okuhupitha SOUL.md',
    failedCreate: 'Okukondwa okushita omprofila',
    failedRename: 'Okukondwa okuluka edhina lomprofila',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Lundulula ku ${name}`,
    actionsFor: name => `Omalundululo ga ${name}`,
    colorFor: name => `Efano lya ${name}`,
    setColor: color => `Kala efano ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Omalundululo ga system / persona yondjila ndjika.
Shiyele shiku okukala ${mode} sha default.`,
    invalidName: hint => `Edina lya pwa. ${hint}`
  },
  cron: {
    close: 'Dhika cron',
    title: 'Iilonga ya longekidwa',
    search: 'Konga iilonga ya cron...',
    loading: 'Otai tula iilonga ya cron...',
    states: {
      enabled: 'ya pitikwa',
      scheduled: 'ya longekidwa',
      running: 'tai longo',
      paused: 'ya kelelwa',
      disabled: 'ya imwa',
      error: 'epuko',
      completed: 'ya mana'
    },
    deliveryLabels: {
      local: 'Desktop eli',
      email: 'O-email',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Efiku keshe',
      weekdays: 'Omafiku oshiwike',
      weekly: 'Oshiwike keshe',
      monthly: 'Omwedi keshe',
      hourly: 'Oshita keshe',
      'every-15-minutes': 'Ominute 15 keshe',
      custom: 'Osho wa hala'
    },
    scheduleHints: {
      daily: 'Efiku keshe po 9:00 AM',
      weekdays: 'Omaandaha okudja kuFriday po 9:00 AM',
      weekly: 'Omaandaha keshe po 9:00 AM',
      monthly: 'Esiku lotete lomwedi keshe po 9:00 AM',
      hourly: 'Komutwe woshita keshe',
      'every-15-minutes': 'Ominute 15 keshe',
      custom: 'Oshitya shaCron ile elaka lyovanhu'
    },
    days: {
      '0': 'Oshisungo',
      '1': 'Omaandaha',
      '2': 'Onali',
      '3': 'Ohatu',
      '4': 'Otine',
      '5': 'Otanu',
      '6': 'Omafiku',
      '7': 'Olyapenga'
    },
    topOfHour: 'Kombada yeyovi keshe',
    newCron: 'Cron ipe',
    emptyDescNew:
      'Panga prompt yi ninge pa cron expression. OpenAmer ote ke yi ninga nokutuma oipiyanana kwaasho wa hoolola.',
    emptyDescSearch: 'Kambadhala okonakona kwaalala',
    emptyTitleNew: 'Kape na oipango yopangwa natango',
    emptyTitleSearch: 'Kape na okufanana',
    last: 'Yahugunina:',
    next: 'Yokuya:',
    noRuns: 'Kape na okuninga natango',
    manage: 'Panga',
    showRuns: 'Holola okuninga',
    hideRuns: 'Holeka okuninga',
    runHistory: 'Ondjokonona yokuninga',
    actionsTitle: 'Oikwafo yocron job',
    resume: 'Kwateshamo cron',
    pause: 'Etha po cron',
    resumeTitle: 'Kwateshamo',
    pauseTitle: 'Etha po',
    triggerNow: 'Endifa ngashingeyi',
    edit: 'Lundulula cron',
    deleteTitle: 'Dhimapo oshilonga shocron?',
    deleteDescPrefix: 'Osho tashi ka kutha po',
    deleteDescSuffix: 'fiyo alushe. Otashi ka etha okulonga mbala.',
    deleting: 'Tashi dhimapo...',
    resumed: 'Cron ya kwateshamo',
    paused: 'Cron ya ethwa po',
    triggered: 'Cron ya endifwa',
    deleted: 'Cron ya dhimapwa',
    created: 'Cron ya shitwa',
    updated: 'Cron ya lundululwa',
    failedLoad: 'Inashi pondola okupaka iilonga yocron',
    failedUpdate: 'Inashi pondola okulundulula oshilonga shocron',
    failedTrigger: 'Inashi pondola okwendifa oshilonga shocron',
    failedDelete: 'Inashi pondola okudhimapo oshilonga shocron',
    failedSave: 'Kwa hala okuholola omulimo wa cron',
    editTitle: 'Lundulula omulimo wa cron',
    createTitle: 'Omulimo mupe wa cron',
    editDesc: 'Lundulula oshikafo, epulo nosho okuyandja. Omalunduluko a ta ka landula okweenda kwashi landula.',
    createDesc:
      'Panga epulo li enda ngaho. Longa cron syntax ile ondjovo yomunhu ngaashi "efimbo keshe lomominiti 15".',
    nameLabel: 'Edina',
    namePlaceholder: 'Ehekeleko lomangulukilo',
    promptLabel: 'Epulo',
    promptPlaceholder: 'Pukulula omitwe dhaSlack dhandi ha dha leshwa ndi tumine imelo 5 dhopombanda...',
    frequencyLabel: 'Oshikando',
    deliverLabel: 'Yandja ku',
    deliverNeedsHomeChannel: 'tula oshikondo shomonganda petameko',
    modelLabel: 'Modela',
    modelDefault: 'Omayelekero (modela yoposholi)',
    customScheduleLabel: 'Oshikafo shoye mwene',
    customPlaceholder: '0 9 * * * ile omasiku opokati pa 9am',
    customHint: 'Ondjokonona yaCron, ile omapulo ngaashi "efimbo keshe" ile "omasiku opokati pa 9am".',
    optional: 'Kashi na okukala',
    promptRequired: 'Epulo la pumbiwa.',
    promptScheduleRequired: 'Epulo noshikafo oya pumbiwa.',
    scheduleRequired: 'Okupanga oshilonga oku pumbiwa.',
    scriptOnlyEditHint: 'Oshilonga shoshinyolwa ashike (kape na okupula kwa AI). Id yoshilonga:',
    saveChanges: 'Hupitha omalunduluko',
    createAction: 'Panga cron',
    tabs: {
      jobs: 'Omilonga',
      blueprints: 'Omapangwa'
    },
    blueprints: {
      tab: 'Omapangwa',
      startFrom: 'Tameka ku',
      custom: 'Yoye mwene',
      subtitle: 'Omilonga yomeke ya pangiwa nale',
      dialogDesc: 'Zaleka omauyelele nokupanga oshilonga.',
      scheduleIt: 'Panga oshilonga',
      scheduling: 'Oku panga oshilonga...',
      scheduled: 'Oshipangwa sha pangiwa',
      loading: 'Oku kufa omapangwa...',
      failedLoad: 'Kwa nyona oku kufa omapangwa',
      emptyTitle: 'Kape na omapangwa a monika',
      emptyDesc: 'Kape na omapangwa omilonga yomeke a monika ko backend ei.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `efiku ${value}`,
    everyDayAt: time => `Efiku lilika pa ${time}`,
    weekdaysAt: time => `Oimali yefiku pa ${time}`,
    everyDayOfWeekAt: (day, time) => `Efiku lilika ${day} pa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Omukalo wa efiku ${dayOfMonth} pa ${time}`,
    everyHourAt: minute => `Owoora lilika pa :${minute}`,
    actionsFor: title => `Omalundululo ga ${title}`,
    runOk: 'Ee',
    runFailed: 'Sha puka'
  },
  artifacts: {
    search: 'Konga omikanda...',
    refresh: 'Pukulula omikanda',
    colLocationDefault: 'Omukunda',
    colSession: 'Oshikando',
    kindImage: 'Efano',
    kindFile: 'Ofaili',
    kindLink: 'Ekwato',
    chat: 'Epopyo',
    copyUrl: 'Kopa URL',
    copyPath: 'Kopa ondjila',
    refreshing: 'Okuvandula oinyolwa',
    indexing: 'Okulongekida oinyolwa yosesioni yapepe',
    tabAll: 'Aishe',
    tabImages: 'Oifano',
    tabFiles: 'Oifailo',
    tabLinks: 'Oikwafa',
    noArtifactsTitle: 'Kape na oinyolwa ya monika',
    noArtifactsDesc: 'Oifano noifailo ya longwa otai ka monika apa ngeenge oisesioni tai di',
    failedLoad: 'Oinyolwa ina ya dula okulandwa',
    openFailed: 'Okufutuka kwa nyona',
    itemsImage: 'oifano',
    itemsLink: 'oikwafa',
    itemsFile: 'oifailo',
    itemsGeneric: 'oinima',
    zero: '0',
    colTitleLink: 'Oshito sholukwafa',
    colTitleFile: 'Edina',
    colTitleDefault: 'Oshito / edina',
    colLocationLink: 'URL',
    colLocationFile: 'Ondjila',
    rangeOf: (start, end, total) => `${start}-${end} mwa ${total}`,
    goToPage: (itemLabel, page) => `Kala ku ${itemLabel} epala ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Oshikando shipe',
      skills: 'Omaano',
      messaging: 'Omatumwalaka',
      artifacts: 'Oinima'
    },
    searchAria: 'Konga ooshikando',
    searchPlaceholder: 'Konga ooshikando…',
    clearSearch: 'Kutha okukonga',
    results: 'Omatokolo',
    pinned: 'Oya pinwa',
    sessions: 'Ooshikando',
    cronJobs: 'Oilonga yoCron',
    groupAriaGrouped: 'Holola ooshikando ngaashi olista imwe',
    groupAriaUngrouped: 'Longanya oompito pashilonga',
    showProjects: 'Ulika omaproyeka',
    showSessions: 'Ulika oompito',
    groupTitleGrouped: 'Tateka oompito',
    groupTitleUngrouped: 'Longanya pashilonga',
    allPinned: 'Aishe apa oya kakatelwa. Kakatula okupopya opo ku ulike momafimbo ashikulu.',
    shiftClickHint: 'Shift-click okupopya opo ku kakatela',
    noWorkspace: 'Kape na shilonga',
    noProject: 'Kape na projeka',
    projectEmpty: 'Kape na oompito natango',
    noSessions: 'Kape na oompito natango',
    projects: {
      sectionLabel: 'Omaproyeka',
      newButton: 'Projeka ipe',
      createTitle: 'Projeka ipe',
      createDesc: 'Tumbula oshilonga ndele to weda po oofolda imwe nenge ihapu.',
      renameTitle: 'Lukulula edina loproyeka',
      addFolderTitle: 'Weda po folda',
      namePlaceholder: 'Oshihopaenenwa: Skunkworks',
      foldersLabel: 'Oofolda',
      ideaLabel: 'Omadiladilo',
      ideaPlaceholder: 'Oshike eshi shi na sha nomudimo ou? (sha hulukilwa mu IDEA.md)',
      ideaGenerate: 'Shita ediladilo',
      ideaGenerating: 'Oku shita ediladilo…',
      ideaShuffle: 'Lundulula omatemplate',
      noFolders: 'Kape na oifolda ya wedhwa natango.',
      addFolder: 'Wedha ofolda',
      primaryBadge: 'Oshokutanga',
      removeFolder: 'Kufa po',
      create: 'Shita',
      menu: 'Oilonga yomudimo',
      menuRename: 'Lundulula edina',
      menuAppearance: 'Eholokelo',
      noColor: 'Kape na ombala',
      menuAddFolder: 'Wedha ofolda',
      menuSetActive: 'Tula koshilonga',
      menuDelete: 'Dhipa',
      reveal: 'Holola mofolda',
      copyPath: 'Kopa ondjila',
      removeFromSidebar: 'Holeka ko osidebar',
      createFailed: 'Ina ku dulu okushita omudimo',
      staleBackend:
        'Hongwena okombada yaOpenAmer opo i shite oiprojekta — okombada yoye i kulu po kwa app ei yokomputa (Omatwalekpo → Omalunduluko → Okombada).',
      deleteConfirm:
        'Oshi kufa po oprojekta ya yolekwa moOpenAmer. Omafila, oma-repo e-git, na worktree ina yi kwatwa.',
      startWork: 'Worktree ompe',
      newWorktreeTitle: 'Worktree ompe',
      newWorktreeDesc: 'Tumbula edina lotavi yoworktree ei.',
      branchPlaceholder: 'oshihopaenenwa: my-feature',
      baseBranchPlaceholder: 'Konga omatavi…',
      baseBranchNone: 'Kape na omatavi a monika',
      startWorkFailed: 'Ina ku dulu okushita worktree',
      convertBranch: 'Lundulula otavi…',
      convertBranchTitle: 'Lundulula otavi',
      convertBranchDesc: 'Ipatulula omatavi a kufwa, ile shita worktree yotavi inai kufwa.',
      convertBranchPlaceholder: 'Konga omatavi…',
      convertBranchInstead: 'Lundulula otavi i li po',
      branchOpenExisting: 'ipatulula',
      branchSwitchHome: 'Shandula keumbo',
      branchCreateWorktree: 'Worktree ompe',
      branchesLoading: 'Oku londa omatavi…',
      noBranches: 'Kape na omatavi a monika',
      removeWorktree: 'Kufa po worktree',
      removeWorktreeFailed: 'Itashi dulika okukutula worktree (omalunduluko inaa tulwa?)',
      removeWorktreeConfirm:
        'Kutula mo ku git (tashi dhima odhairekitori yeworktree; oshitayi tashi kala), nenge holeka olukalo mopaite ndele leka worktree modisk.',
      removeWorktreeDirty:
        'Worktree ei ina omalunduluko inaa tulwa. Kutula nokunene (tashi imba omalunduluko), nenge holeka olukalo ndele i leke modisk.',
      forceRemove: 'Kutula nokunene',
      back: 'Omaprojeka aeshe',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Vula ${label}`,
      reorder: label => `Landula ${label}`,
      toggle: label => `Togola iipangelo ya ${label}`
    },
    loading: 'Otashi londa…',
    loadMore: 'Londa vali',
    row: {
      pin: 'Pina',
      unpin: 'Pina po',
      copyId: 'Kopa ID',
      export: 'Lifa mo',
      branchFrom: 'Oshitayi',
      rename: 'Pa edhina lipe',
      archive: 'Akaiva',
      newWindow: 'Owindo ipe',
      hideTabBar: 'Holeka tab bar',
      openInNewTab: 'Patulula metab lipe',
      openInSplit: 'Patulula mo split',
      copyIdFailed: 'Itashi dulika okukopa ID yesession',
      sessionActions: 'Omaitapo esession',
      sessionRunning: 'Esheni otayi longwa',
      needsInput: 'Ota pumbwa eendjovo doye',
      waitingForAnswer: 'Otayi teelela eyamukulo loye',
      finishedUnread: 'Pya — ina shi leswa',
      backgroundRunning: 'Oshilonga shokonima otashi longwa',
      renamed: 'Edina la lundululwa',
      renameFailed: 'Okulundulula edina kwa hapa',
      renameTitle: 'Lundulula edina lesheni',
      renameDesc: 'Pa omapopyo aa omutwe tau dimbulukwa. Etha owina u shi kufe.',
      untitledPlaceholder: 'Esheni ina yi na edina',
      ageNow: 'paife',
      ageDay: 'ef',
      ageHour: 'osh',
      ageMin: 'om',
      actionsFor: title => `Omayele gwa ${title}`,
      handoffOrigin: platform => `Opewa kutya ${platform}`,
      ownedByProfile: profile => `Omapopyo omunhu: ${profile}`,
      untitledChat: id => `Okuholela ${id}`
    },
    dateDivider: {
      today: 'Kwa pita nena',
      yesterday: 'Zimo',
      thisWeek: 'Kwa pita oshivike eshi',
      lastWeek: 'Oshivike sha pita',
      thisMonth: 'Kwa pita omwedhi uu'
    },
    noMatch: query => `Iipangelo lyi li hana “${query}”.`,
    newSessionIn: label => `Ipangelo lipya mu ${label}`,
    showMoreIn: (count, label) => `Onakalisa ${count} oshipi mu ${label}`,
    loadCount: step => `Iita ${step} oshipi`
  },
  composer: {
    placeholderStarting: 'Okuhovela OpenAmer...',
    placeholderReconnecting: 'Oku tangununa okukwatakanifa na OpenAmer…',
    placeholderFollowUp: 'Tuma elandulo',
    startVoice: 'Hovela okukundafana lewi',
    queueMessage: 'Paka etumwalaka',
    steer: 'Lifa okufenda oku li po',
    stop: 'Fita',
    send: 'Tuma',
    speaking: 'Okupopya',
    transcribing: 'Okushangula',
    thinking: 'Okudiladila',
    muted: 'Ewi la futikwa',
    listening: 'Okupulakena',
    muteMic: 'Futika omakrofoni',
    unmuteMic: 'Futulula omakrofoni',
    stopListening: 'Fita okupulakena nokutuma',
    stopShort: 'Fita',
    endConversation: 'Xulifa okukundafana lewi',
    endShort: 'Xulifa',
    stopDictation: 'Fita okudikita',
    message: 'Etumwalaka',
    transcribingDictation: 'Okushanga okudikta',
    voiceDictation: 'Okudikta nomwiwa',
    speakReplies: 'Lesha omayamukulo nomwiwa',
    stopSpeakingReplies: 'Hulifa okulesha omayamukulo nomwiwa',
    lookupLoading: 'Oku konga…',
    lookupNoMatches: 'Inaku monika sha.',
    lookupTry: 'Edila',
    lookupOr: 'nenge',
    commonCommands: 'Omilombo dha tseyika',
    hotkeys: 'Omafungo okwangu',
    helpFooter: 'oku patulula epaneli alihe · backspace oku li xulifa',
    commandDescs: {
      '/help': 'odikilila ayihe yomilombo + omafungo okwangu',
      '/clear': 'tameka osesheni ipe',
      '/resume': 'twikila osesheni yokwale',
      '/details': 'pulonga oshitwa shotranscript',
      '/copy': 'kopa oshitwa osho wa hoolola nenge osheendo shahugunina shomukwathi',
      '/quit': 'pita mo openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'tala komafayila, komafodela, koourl, git',
      'composer.slash': 'epaleti lomilombo ya slash',
      'composer.help': 'oku kwatha okwangu (delete oku shi xulifa)',
      'composer.sendNewline': 'Tuma · Shift+Enter omukalo uupe',
      'composer.sendQueued': 'Tuma omukalo wa landula wa teelelwa',
      'keybinds.openPanel': 'omatokoso aeshe okombongolo',
      'composer.cancel': 'Pata epopover · kanifa okuninga',
      'composer.history': 'Lundulula epopover / omilandu'
    },
    attachUrlTitle: 'Hangeka URL',
    attachUrlDesc: 'OpenAmer ota ka kufa omukanda ndika noku u kwatela onga omukalo wokupopya womukalo uu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kufa URL iyeelele, onga',
    attach: 'Hangeka',
    attachmentOnly: 'Omukalo wokuhangeka andike',
    emptyTurn: 'Omukalo wa faula',
    editingInComposer: 'Edidiliko mekomposer',
    editingQueuedInComposer: 'Edidiliko lomukalo wa teelelwa mekomposer',
    queueEdit: 'Didilika',
    queueSendNext: 'Landula',
    queueSend: 'Tuma',
    queueDelete: 'Dima',
    queueResume: 'Hululula',
    queueResumeTip: 'Ya thikilwa kOkuyimba — hululula okutuma omikalo nde dhi teelelwa',
    queueStuckTitle: 'Etumwalaka lya kala molaini inali tumwa',
    queueStuckBody: 'Otumbo ya kala molaini inai pondola okutuma. Oi li natango molaini — kambadala okutuma vali.',
    previewUnavailable: 'Ehololo kali po',
    dictating: 'Okutumbula',
    preparingAudio: 'Okuyapula ondaka',
    speakingResponse: 'Okupopya eyamukulo',
    readingAloud: 'Okulesha okule',
    themeSuggestions: 'Omayele ethema lyokomputa',
    noMatchingThemes: 'Kape na othema tai yele.',
    themeTryPre: 'Lika',
    themeTryPost: '.',
    attachLabel: 'Kwatela',
    files: 'Omafayela…',
    folder: 'Ofolda…',
    images: 'Omafano…',
    pasteImage: 'Manya efano',
    promptSnippets: 'Omafupi okupula…',
    tipPre: 'Omayele: shanga',
    tipPost: 'okutumbula omafayela mokati.',
    snippetsTitle: 'Omapulo omapupi',
    snippetsDesc: 'Hoolola epulo lyokutameka u li tule mokuhandja.',
    dropFiles: 'Tula omafaila opo u kwatele.',
    dropSession: 'Tula opo u hanganife oshipopiwa eshi.',
    snippets: {
      codeReview: {
        label: 'Okutala okoodi',
        description: 'Konakona omalundululo ano: omapita pehi, omalupulo a kanifwa, nomayeso a pumbiwa.',
        text: 'Kutya tala eshi: omambudi, omapita pehi, nomayeso a pumbiwa.'
      },
      implementationPlan: {
        label: 'Omukululo wokuninga',
        description: 'Holola ondjila opo u ninge okoodi, opo okudifekela ku kale kwa yelela.',
        text: 'Kutya panga omukululo wokuninga muule, opo u lundulule okoodi.'
      },
      explainThis: {
        label: 'Holola eshi',
        description: 'Yelela nghee okoodi ya hoololwa hai longa, u hanganife nomafaila a simana.',
        text: 'Kutya yelela nghee eshi hai longa, u ndjulise komafaila a simana.'
      }
    },
    wakingProfile: profile => `Okuluka ${profile}…`,
    newSessionPlaceholders: [
      'Tatu kongela ini?',
      'Pe OpenAmer omulungu',
      'Ke na ini mu oshipembe shawo?',
      'Tondoka oshike u na',
      'Tatu mona ini?',
      'Kala nombo',
      'Tangala nomulongwa'
    ],
    followUpPlaceholders: [
      'Tumela olanditho',
      'Kongesha oshipembe',
      'Lungulula ombango',
      'Ke na ini oshoka?',
      'Landula mo',
      'Sita mo naludhi',
      'Lungulula kana landula'
    ],
    queued: count => `${count} Momukweyo`,
    queuedPaused: count => `${count} Momukweyo — ya fikamifwa`,
    attachments: count => `${count} oshinamathelwa${count === 1 ? '' : 's'}`,
    previewLabel: label => `Tala ko tango ${label}`,
    couldNotPreview: label => `Oka kala mona ngoso ${label}`,
    removeAttachment: label => `Sita ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Kamboka labora',
      description: 'Tafuta, tafuta mu mata, ko sava ewe kamboka pe.',
      searchPlaceholder: 'Tafuta kamboka',
      saved: 'Kamboka save',
      savedEmpty: 'Tena kamboka save',
      topicsTitle: 'Mata',
      showLess: 'Tafuta vitsi',
      showMore: 'Tafuta motsi',
      filterAll: 'Vose',
      filterCore: 'OpenAmer',
      filterOwn: 'Yangu',
      empty: 'Tena kamboka match',
      emptyHint: 'Sala mata vakwe ko clear ewe tafuta.',
      newPrompt: 'Kamboka vitsi',
      newPromptTitle: 'Nene',
      newPromptBody: 'Kamboka teni ewe [placeholders]',
      savePrompt: 'Sava kamboka',
      cancelPrompt: 'Hafu',
      bookmark: 'Bukuma kamboka',
      unsavePrompt: 'Kana bukuma',
      removePrompt: 'Kana kamboka',
      suggestedByCore: 'OpenAmer ewe suggest',
      createdByYou: 'Wekwe ewe create',
      insertHint: 'kliku kamboka e inu ewe kamboka yuvu',
      topics: {
        analyze: 'Analiza',
        ask: 'Funsa',
        assist: 'Thandilira',
        followUp: 'Chatshita',
        code: 'Lembitsa',
        create: 'Panga',
        edit: 'Chinthusa',
        learn: 'Phunza',
        optimize: 'Bwino',
        personalize: 'Kuchita',
        prepare: 'Konzekha',
        troubleshoot: 'Kuthetsa'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Yerekanisa kusanthula kwa AI ndi kusanthula kwa anthu pa [purpose]: mphamvu, zinthu zosagwirizika, ndi njira imbwino pa mtundu uli onse.',
          title: 'Yerekanisa AI ndi kusanthula kwa anthu'
        },
        'compare-options': {
          body: 'Tanthuliza zopanda ndi zotshabwa za [Option A] ndi [Option B] pa [project] ndipo zofanana, ndiye upendule imodzi ndi chifukwa chake.',
          title: 'Linganiza njira A ndi B'
        },
        'compare-history': {
          body: 'Yerekanisa momwe [projects or approaches] zinalimbikira mu [time range] ndipo toseru zomwe zomwe zinalingana.',
          title: 'Yerekanisa zotsatira zapast'
        },
        'summarize-differences': {
          body: 'Sunganiza zosiyana zofunikira pakati pa [tool 1] ndi [tool 2] pa [use case] mu tebulo: kutha, mtengo, khazi, ndi chiopanzo.',
          title: 'Sunganiza zosiyana za zida'
        },
        'root-cause': {
          body: 'Kusanthula [symptom] ndipo wotenga nthawi yoyambirira ndi zotsatira. Pa hypothesis iliyonse, dzina la kuyesa komwe lingakumangalitse.',
          title: 'Tenga nthawi yoyambirira ndi zizangalino'
        },
        'measure-claim': {
          body: 'Matuza anga ndi [claim]. Tchula kuyesa komwe kwenyewu komwe kukalula ndi kutsimphira, ndiye kuyesa ndi kuwa nambala.',
          title: 'Sunganiza matuza kukhala kuyesa'
        },
        'clarify-scope': {
          body: 'Musananje wopanga [task], funsa mafunzo atanu omwe mayerekeza mpang wa ntchito.',
          title: 'Fukula kale musanange'
        },
        'challenge-assumptions': {
          body: 'Lista koe asumia que iste plania fakia de [area]. Marka kwe es verifita e kwe es spekula.',
          title: 'Ekspona okulta asumia'
        },
        'whats-missing': {
          body: 'Kio manka he pro nombra [goal] fakta? Nombra hiatum en evidentia, testa, dokumenta e trata de erra separata.',
          title: 'Kio ankora manka'
        },
        'decision-record': {
          body: 'Skriba breva decidia pro [decision]: kontexta, opzia konsiderata, elekta, konsekventia, e kio reverteret ea.',
          title: 'Skriba decidia'
        },
        'second-opinion': {
          body: 'Agira kiel skeptika revisora de [plan or code]. Ubi tu apostet ke fraktura prima, e kio minima guardia kontra ea?',
          title: 'Akire secunda opinia'
        },
        'plan-my-day': {
          body: 'Sorta la labora aperta en iste projekta per impactoo e elekta la tria kosa ke tu debe fakia hodie, kun razoa pro kako.',
          title: 'Plania mea dia'
        },
        'summarize-thread': {
          body: 'Summa iste konversatia: decidia fakia, questia aperta, e kio okure. Konserva ea sub 150 verba.',
          title: 'Summa iste filum'
        },
        'draft-reply': {
          body: 'Redakta responsa a [message] en mea voka: breva, faktika, sin plenika. Nombra la unika kosa ke mi ankora necesa de illi.',
          title: 'Redakta responsa'
        },
        checklist: {
          body: 'Konverta [goal] en ordina kontrolista kun pasa verifikatio per ero, tal ke nihil pote es markata fakta sin evidentia.',
          title: 'Konverta iste en kontrolista'
        },
        'meeting-notes': {
          body: 'Konverta iste nota en aktia ero kun posedora e proxima pasa, poste lista kio ankora nedecidia.',
          title: 'Nota en aktia'
        },
        'resume-work': {
          body: 'Lega la aktuala stato de iste projekta e dika mi precise ubi nos halta, kio es verifita, e la unika proxima pasa.',
          title: 'Rezuma ubi nos halta'
        },
        'find-open-todos': {
          body: 'Serka iste projekta pro TODO, FIXME e semifinita kodo pasa, poste ordina illi per risco si lasita sola.',
          title: 'Trova aperta finia'
        },
        'recap-session': {
          body: 'Rekapa la ultima sessia de [topic]: kio muta en disko, kio nur afirmata, e kio ankora prova necesa.',
          title: 'Rekapa la ultima sessia'
        },
        'catch-up-changes': {
          body: 'Monstra mi kio muta en iste repo desde [date or commit] e separa komportamenta muta de refaktoria e formata.',
          title: 'Kupenda ku changa'
        },
        'restore-context': {
          body: 'Yandula ekutululiko lyandye lyopashika [task] okuza moku repo nokutala omanyolo: eyi i longita shike, i testwa ngana, nokutala hapo ha pwa.',
          title: 'Yandula ekutululiko lyandye'
        },
        'code-review': {
          body: 'Tala oshinima sha longwa nokutala ngele oi na omalunduluko, omashongo ga shala, noshike sha shala okutestwa. Pa omanyolo gopashika, nokutala efailu noshinyangala.',
          title: 'Okutala kode'
        },
        'implementation-plan': {
          body: 'Nyola opano ya kufila okulongela kode: amafailu, omulongo gomalundululiko, omashongo, nokutala ngana oshinima sha longwa nawa.',
          title: 'Opano ya kufila okulongela'
        },
        'explain-this': {
          body: 'Ulukula ngana eyi i longita shike nokutala amafailu a simana: hapo ha tila, omulongo gokulonga, noshike sha shala okutala.',
          title: 'Ulukula kode eyi'
        },
        'write-tests': {
          body: 'Nyola omapyalo (tests) ngoka ga shala, nokutala ngele oshinima sha pwa. Longita omapyalo ngoka nokutala omanyolo.',
          title: 'Nyola omapyalo ngoka ga shala'
        },
        'find-bug': {
          body: 'Tala kutya fupi [symptom] i tula. Longita omukalo gumwe gokutala, pumba ngele osho shika, nokutala omanyolo, ngele osho shika ndoka ndulula kode.',
          title: 'Tala oshikongwa'
        },
        'tighten-diff': {
          body: 'Lundulula oshinima sha longwa okutala ngele oshi li shipala shoka sha pumba okutala. Pa omanyolo gopashika shoka wa shala nokutala fupi.',
          title: 'Kala oshinima sha lundululwa shipala'
        },
        'scaffold-feature': {
          body: 'Longita [feature] okuza kutya i tila hapo ha pwa: omukalo gokutala, hapo ha tila, omapyalo nomanyolo. Pa edina lya efailu lyoye lyonye.',
          title: 'Longita feature'
        },
        'write-readme': {
          body: 'Nyola README yopashika: eyi i longita shike, i longitwa ngana, i testwa ngana, nomashongo ga shala.',
          title: 'Nyola README'
        },
        'api-endpoint': {
          body: 'Yandula endpoint yopashika [resource]: route, validation, omashongo nokutala omapyalo. Longita omukalo wa longwa kale.',
          title: 'Yandula endpoint'
        },
        'ui-component': {
          body: 'Longita [component] nokutala omukalo wa longwa kale: states yokuloda, oshikongwa, omashongo nokutala keyboard access.',
          title: 'Longita UI component'
        },
        'sample-data': {
          body: 'Longita omanyolo ga sample data gopashika [entity]: omulongo gwa 20 okutala omashongo ngoka UI i pumba okutala.',
          title: 'Longita sample data'
        },
        'rename-across': {
          body: 'Vambula [old name] ku [new name] kwo ku shingekanya ku shikisha, mbuyevo, ndocu na config. Shonanda mbuyevo oyo ku mbele ya kukonza.',
          title: 'Vambula mu codebase yonse'
        },
        'extract-function': {
          body: 'Tambula [block] mu function ya zina, ono mbuyevo. Tambula mabanga, kisha tondya ngana ya kuti zina li bwino.',
          title: 'Tambula function'
        },
        'migrate-api': {
          body: 'Chinda [call site] ku [new API]. Tondya mabanga alula oyo atandika, funila mbuyevo oyo.',
          title: 'Chinda ku API mpya'
        },
        'update-deps': {
          body: 'Yesa [dependency] ku version mpya ino inoendana, shikisha mbuyevo, kisha tondya oyo vabuka ku diff oyo ya kukonza.',
          title: 'Yesa dependencies'
        },
        'format-pass': {
          body: 'Shikisha formatter ku [path] mu commit ya wukwelu, mba oyo shanduko ino ya kusoma. Tondya ku diff iyo ni ku formatu faka.',
          title: 'Pass ya formatter faka'
        },
        'tour-codebase': {
          body: 'Nipale tour ya kusoma ya codebase onu: file mitano ino tondya zimwe zake, mu order ino, na sentensi imwe kwa file.',
          title: 'Nipale tour ya codebase'
        },
        'teach-concept': {
          body: 'Fundisha [concept] eka ku eyo oyo nkoyo ku [related thing], na example imwe ya kushikisha na mbu imwe.',
          title: 'Fundisha concept'
        },
        'trace-dataflow': {
          body: 'Landa [value] eka aho yinga mu system kuye ku ayo stored na ku painted. Tondya nzila zonsa mu file na function.',
          title: 'Landa data flow'
        },
        'quiz-me': {
          body: 'Funza ku [topic] na mibuzo mitano inoanda, kisha tondya ezi oyo nashindwa.',
          title: 'Funza'
        },
        'reading-list': {
          body: 'Nipale mbuyevo fupi ya kusoma ku [topic]: masources ashinga, kwa source imwe tondya oyo i answered na oyo ishindi.',
          title: 'Yonanga mbuyevo ya kusoma'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] kisha tondya mitatu ya vocha za ntopo ku numbers. Kosola chintu hadi measurement is repeated.',
          title: 'Profile nzela ya ku shikisha'
        },
        'reduce-tokens': {
          body: 'Fyela token cost ya [prompt or request] ku nusu kosola ezi zingaba zino zikwata nsanswer. Shonanda oyo ku mbele na oyo ku mumwe.',
          title: 'Fyela token cost'
        },
        'cache-plan': {
          body: 'Design cache ya [call]: key, invalidation, danger ya ku kubana, na mbuyevo oyo tondya ku kuti read ya kubana ishiwe ku happen.',
          title: 'Yangele cache'
        },
        'query-tuning': {
          body: 'Kola [query] ya yila, kuta onga onandjila ya punda konima nokonima. Nge onandjila itayi longoka, lombwele nokupitila.',
          title: 'Longola query'
        },
        'bundle-size': {
          body: 'Hulila kutya eyali li [bundle] lya kuta [size] nokuli lya, ohayi longoka ongalye. Longishe kutya size ya lungwa.',
          title: 'Kutula bundle'
        },
        'set-tone': {
          body: 'Kutya nena hamba mwa [tone, e.g. blunt and short]. Code nokomit commit kuta mEnglish.',
          title: 'Yangele tone'
        },
        'set-format': {
          body: 'Hamba mwa result konima, nokutya mivila itatu ya punda. Inga mwa preamble, nokutya summary konima.',
          title: 'Yangele format ya hamba'
        },
        'define-boundaries': {
          body: 'Ilongela omilandu ndika mprojekt ndika: hamba hila [do this], inga hila [do that]. Longishe inga uyi pula.',
          title: 'Yangele eyilo nokutya inga'
        },
        'remember-context': {
          body: 'Yangele ndika onga context: [fact]. Longishe mivila ya punda inga uyi pula.',
          title: 'Ilongela context ndika'
        },
        'explain-my-style': {
          body: 'Lesha omivila yange ya punda nokulombela onga nda longa mivila yaanana, nokutya ulongola kutya ulongishe onga.',
          title: 'Lesha style yange'
        },
        'release-checklist': {
          body: 'Nyola checklist ya release ya [version]: eyali li lya verify-wa, eyali li ya ship-wa, eyali li ya announce-wa, nokutya rollback trigger.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Nyola onandjila ya migration ya [change]: onandjila ya steps, eyali li ya run-wa kaali, nokutya uverify-la stage yila.',
          title: 'Onandjila ya migration'
        },
        'test-plan': {
          body: 'Nyola onandjila ya test ya [feature]: omikalo ya punda, test yila moka, nokutya ulongola konima.',
          title: 'Onandjila ya test'
        },
        'risk-register': {
          body: 'Yangele omikalo ya risk ya [plan] nokutya likelihood, impact nokutya early signal ya punda.',
          title: 'Omulongo gomasongo'
        },
        'rollback-plan': {
          body: 'Nyola onandjila ya rollback ya [change]: steps ya punda, data ya punda, nokutya ulongishe kutya rollback ya longoka.',
          title: 'Onandjila ya rollback'
        },
        'debug-repro': {
          body: 'Jenga reproduksi ndogo zaidi ya [bug] na onyesha ikishindwa. Hakuna ukingozi kabla ya reproduksi kuwa imaminika.',
          title: 'Jenga reproduksi'
        },
        'read-stacktrace': {
          body: 'Soma rufano hii ya stack, taja frame ya kwanza inayotumika yetu, na sema hali ya msimbo ilikuwa wakati huo.',
          title: 'Soma rufano ya stack'
        },
        'flaky-test': {
          body: 'Pata sabini [test] ni ya kutoweka: ni muda, hali iliyoshirikiwa, au mazingira? Ripoti ushahidi, kisha rekebisha chanzo.',
          title: 'Dhibiti testi ya kutoweka'
        },
        'env-diff': {
          body: 'Linganisha mazingira ambapo [thing] inafanya kazi na ile inayoshindwa: toleo, njia, env vars, ruhusa.',
          title: 'Linganisha mazingira'
        },
        'recover-state': {
          body: 'Hali hii imeharibika: [symptom]. Onyesha kile kinachobaki kikiwa sawa, kifanyie backup, kisha rekebisha hatua moja inayothibitishwa kwa wakati.',
          title: 'Rejesha hali iliyoharibika'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aakwati',
    running: 'Tai longa',
    stop: 'Finda',
    dismiss: 'Kanifa',
    coding: {
      title: 'Omuti wokulonga',
      noBranch: 'Kape na oshityi',
      detached: 'Ya pambulwa',
      clean: 'Sala',
      changed: count => `${count} ya lundululwa`,
      ahead: count => `${count} komesho`,
      behind: count => `${count} konima`,
      review: 'Landa',
      close: 'Vala',
      openChanges: 'Vula oshitwayo',
      openFile: 'Vula fayili',
      stage: 'Sama',
      unstage: 'Kasaama',
      stageAll: 'Sama zose',
      viewAsTree: 'Mona njenge omuti',
      viewAsList: 'Mona njenge oluwimi',
      revert: 'Koma',
      revertAll: 'Koma zose',
      revertConfirm: 'Saza oshitwayo lwe fayili uyu na u buye ku mhonga watsalwe? Oku kana kongiwe.',
      revertAllConfirm: 'Ukenge osho ondhima yose kandi uwike efayilo ku mupo wo gongwa? Ha ku ganisiki.',
      staged: 'Zifakwe',
      noChanges: 'Ha kune ondhima',
      notRepo: 'Ha yi git repository',
      noDiff: 'Ha kune diff yo vhangwa',
      scopeUncommitted: 'Haikagongwiwi',
      scopeBranch: 'Eshambo',
      scopeLastTurn: 'Okupiwa okwa koka',
      commit: 'Gonga',
      commitAndPush: 'Gonga & Push',
      commitPlaceholder: 'Omutuzo (⌘↵ u gonge)',
      generateCommitMessage: 'Kola omutuzo wo gongwa',
      stopGenerating: 'Yeka ukukola',
      createPr: 'Kola PR',
      openPr: 'Vhula PR',
      ghMissing: 'Faka GitHub CLI (gh) no u ngene u vhule PR',
      agentShip: 'Bisa OpenAmer u vhule PR',
      agentShipPrompt:
        'Shila ondhima ya kaha, gonga osho ne omutuzo wo gongwa owa muve, push eshambo, no vhula pull request',
      newBranch: 'Eshambo esha',
      branchOffFrom: base => `Omhadhi mpe mu ${base}`,
      switchTo: branch => `Guwanisa ku ${branch}`,
      switchFailed: branch => `Oka kala guwanisa ku ${branch}`,
      worktrees: 'Omiti yo mosebenzi'
    },
    background: count => `${count} Omonima`,
    subagents: count => `${count} Omukalelipo omushona${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Omilungu ${done}/${total}`,
    exit: code => `kuya ${code}`
  },
  updates: {
    maybeLater: 'Mbela konima',
    manualTitle: 'Pupalifa okudja mu terminal yoye',
    manualBody:
      'Owa tula OpenAmer okudja komukanda womayetelo, ongaashi omapupalifo ohaa ningwa ko vali. Kopa eshi mu terminal yoye:',
    manualPickedUp: 'OpenAmer oka kwata oshipa shipe pethimbo u ke shi patula vali.',
    guiSkewTitle: 'Pupalifa app yodesktop',
    guiSkewBody:
      'Backend oya pupalifwa, ndele opakete yapp yodesktop inai hindurwa. Pupalifa nenge tula vali OpenAmer desktop app (AppImage / .deb / .rpm) yoye opo yi kale pamwe.',
    copy: 'Kopa',
    copied: 'Osha kopwa',
    done: 'Osha mana',
    applyingBody:
      'Epupalifo lyaOpenAmer otali kwata ko mowindo yalo yene nokupatulula OpenAmer yene uuna lya mana. Ino patulula OpenAmer yoye mwene uuna li li mokupupalifa.',
    applyingBodyBackend:
      'Backend yokukule oyi li mokupupalifa noya ka tameka vali. OpenAmer ota ka kwatana vali yene uuna ya aluka.',
    applyingClose: 'Owindo ndino otayi ka pata uuna epupalifo tali ningwa, ndele OpenAmer otayi ka patuluka yene.',
    errorTitle: 'Epupalifo inali mana',
    errorBody: 'Kape na uupyakadhi — kape na sha shi kanifa. Oto dulu okuninga vali paife.',
    notNow: 'Kashi fi paife',
    applyStatus: {
      preparing: 'Oku pupalifa backend…',
      pulling: 'Backend oyi li mokupupalifa…',
      restarting: 'Backend oyi li okutameka vali opo yi tule epupalifo…',
      notAvailable: 'Epupalifo kape na ko kwa backend ndjino.',
      failed: 'Epupalifo lya backend inali pondola.',
      noReturn: 'Backend ina iya vali online. Update ina iya okukala ya mana — tala host yobackend.'
    },
    appErrors: {
      updateLocked:
        'Update ya diminwa: window imwe yoOpenAmer ile terminal tai endifa openamer oyo tai kwate install ei. Pata yo, ndele linga vali.',
      updateFailed:
        'Update ina iya okukala ya mana. Ino kala noudjuu — kape na sha sha kana. Oto dulu okulinga vali ngashingeyi.'
    },
    stages: {
      idle: 'Ku lungisa…',
      prepare: 'Ku lungisa…',
      fetch: 'Ku fetisha…',
      pull: 'Ku ri nawa…',
      pydeps: 'Ku fela…',
      update: 'Ku pandula OpenAmer…',
      rebuild: 'Ku ghana programi ya desktop…',
      restart: 'Ku zana OpenAmer…',
      done: 'Ku pandula ku fela',
      manual: 'Ku pandula ku terminal yenu',
      guiSkew: 'Pandula programi ya desktop',
      error: 'Ku pandula ku lala'
    },
    checking: 'Ku funa pandula…',
    checkFailedTitle: 'Ha ku na kufunda pandula',
    tryAgain: 'Zanya noshili',
    notAvailableTitle: 'Ha ku na pandula',
    unsupportedMessage: 'Version iyi ya OpenAmer ha i na kupandula yona ku shishini programi.',
    connectionRetry: 'Funda connection yenu na zanya noshili.',
    latestBody: 'Wa na version ya kudhika.',
    latestBodyBackend: 'Backend i na version ya kudhika.',
    allSetTitle: 'O wa malenga.',
    availableTitle: 'Olungilo loshisho li kwa.',
    availableBody: 'Eshe oshisho ya OpenAmer e wa malenga okufakwa.',
    availableTitleBackend: 'Olungilo lwe backend li kwa.',
    availableBodyBackend: 'Eshe oshisho ya OpenAmer backend e dhamamile e wa malenga okufakwa.',
    availableBodyNoChangelog: 'Eshe oshisho e wa malenga. Amateeka a olungilo ha kwa mo eshe oyi ya kufakwa.',
    updateNow: 'Olunga nawa.',
    moreChanges: count => `+ ${count} oshindje${count === 1 ? '' : 's'} okukelelwa.`
  },
  install: {
    stageStates: {
      pending: 'Otai teelele',
      running: 'Otai tula',
      succeeded: 'Kwa mana',
      skipped: 'Kwa pitililwa',
      failed: 'Kwa pumbwa'
    },
    oneTimeTitle: 'OpenAmer oi pumbwa okutulwa lumwe',
    installCommand: 'Komanda yokutula',
    copyCommand: 'Kopa komanda',
    viewDocs: 'Tala omadokumente okutula',
    installTo: 'Otai ka tula mu',
    retryAfterRun: 'Nda i ninga -- linga vali',
    setupChoiceTitle: 'Longekida OpenAmer Desktop',
    setupChoiceDesc: 'Hanganifa app ei ku gateway yoOpenAmer u na vali, ile tula OpenAmer mokomputa ei.',
    connectExistingTitle: 'Hanganifa kuOpenAmer u na vali',
    connectExistingShort: 'Hanganifa u na vali',
    connectExistingDesc:
      'Longifa backend yokule ne token yosesheni ile okuningina mubrowser. Itai ka tameka install yomokomputa ei.',
    installLocalTitle: 'Tula OpenAmer mokomputa ei',
    incompleteTokenTest: 'Tula token yosession manga ino yeleka oshivelo eshi.',
    testConnection: 'Yeleka ekwato',
    applyRemote: 'Tula mo nokukwatakanisha vali',
    backToSetup: 'Shuna',
    failedTitle: 'Okutula mo kwa fya',
    settingUpTitle: 'Okulongekida OpenAmer Agent',
    finishingTitle: 'Okumana',
    failedDesc:
      'Imwe yomikanda dokutula mo ya fya. Ku Windows, eshi otashi dulu okuyaluka ngeenge OpenAmer CLI imwe ile desktop instance tai longo. Kaleka po OpenAmer instance adihe tadi longo, ndele linga vali. Tala ouyelele wopokati pevi ile desktop log opo u mone oshileshwa ashihe.',
    activeDesc:
      'Eshi okulongekida kwomukando umwe. Omulongekidi wa OpenAmer oku downloda omikanda yokukwafela nokulongekida omashina oye. Omafembi vali otaa pitilila oshikando eshi.',
    fetchingManifest: 'Oku landa manifest yomulongekidi...',
    error: 'Oshihuna',
    hideOutput: 'Holeka oshilombo shomulongekidi',
    showOutput: 'Holola oshilombo shomulongekidi',
    noOutput: 'Kapa na oshilombo natango.',
    cancelling: 'Oku kansela...',
    cancelInstall: 'Kansela okutula mo',
    transcriptSaved: 'Oshileshwa ashihe sha savekwa mu',
    copiedOutput: 'Sha kopa!',
    copyOutput: 'Kopa oshilombo',
    reloadRetry: 'Pinda vali ndele linga vali',
    unsupportedDesc: platform =>
      `Okugongela kombinga yoku taya ha ke na po mu ${platform} nokutya. Vula Terminal u uke omayele ngoka, oshoka oku taya okutangela mboka. Omitango eyi ikala ya kala ya kala iipangelo.`,
    installLocalDesc: "Dhaanika OpenAmer, okukola Python yake environment, n'okukola backend pa kombiu oyi.",
    localStartUnavailable: "Okufakwa okwa kona ha kwa tangi. Tangisa OpenAmer Desktop n'ozanye.",
    remoteSetupTitle: 'Dhamara OpenAmer e li.',
    remoteSetupDesc: 'Tsaya omwango URL yako. OpenAmer Desktop twa dhaana okuwa yi kwa token okanye browser sign-in.',
    remoteUrlTitle: 'Omwango URL',
    remoteUrlDesc: 'Senzisa base URL ya OpenAmer omwango, nokukwatapo https:// kuwa remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Dhaana omwango okukwamisha...',
    probeError: 'Ha kwa dhaana OpenAmer omwango oyo.',
    identityProvider: 'identity provider yako',
    authTitle: 'Okukwamisha.',
    authNeedsOauth: provider => `Kenisa na ${provider} mbala okuvika oshipamba shi.`,
    authSignedIn: 'Browser sign-in o wa malenga.',
    connected: 'Dhamama.',
    signIn: 'Angisa.',
    signInWith: provider => `Kenisa na ${provider}`,
    enterUrlFirst: 'Ngenisa URL ye gateway okokuva.',
    signInIncomplete: 'Ifawo yokungena yavalwa ngaphambi kokuqediwe kokukholwa.',
    tokenTitle: 'Ithokheni yeseshini',
    tokenDesc: 'Ngatisa ithokheni yeseshini kufile ye .env ye gateway ekude.',
    pasteSessionToken: 'Ngatisa ithokheni yeseshini',
    incompleteSignInTest: 'Ngena ngaphambi kokuvavanya le gateway ye-OAuth.',
    testSucceeded: (baseUrl, version) => `Okukelelwa na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Omatambi ${completed} momatambi ${total} a manwa`,
    currentStage: stage => ` -- nokutya: ${stage}`,
    lines: count => `${count} omusinda${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Oimodela yaGemini',
        description: 'Okufika pauyuki koimodela yaGoogle Gemini'
      },
      xai: {
        short: 'Oimodela yaGrok',
        description: 'Okufika pauyuki koimodela yaGrok yaxAI'
      },
      local: {
        short: 'yaumwene',
        description:
          'Twala OpenAmer ku endpoint yokoshitukulwa ile yaumwene tai yukifa OpenAI (vLLM, llama.cpp, Ollama, nok.)'
      },
      fireworks: {
        short: 'API yomodeli yokuyuka',
        description: 'Okufikama kwa yuka komamodeli vana okuhashwa kwaFireworks AI.'
      },
      openrouter: {
        short: 'okiyi imwe, ovamodeli vahapu',
        description: 'Ota kala novamodeli omasatui konima yokiyi imwe. Oshihoolwa sha pama komalongekido mape.'
      },
      openai: {
        short: 'ovamodeli vomukunda waGPT',
        description: 'Okufikama kwa yuka komamodeli vaOpenAI.'
      }
    },
    backToSignIn: 'Shuna kokunyakula',
    getKey: 'Kufa okiyi',
    replaceCurrent: 'Shintula ondando yokunena',
    pasteApiKey: 'Namika okiyi yaAPI',
    localApiKeyPlaceholder: 'Okiyi yaAPI (kayishikila — ashike nge endpoint yoye tai i pumbiwa)',
    couldNotSave: 'Ina ku pondola okuhonena oumbangi.',
    connecting: 'Tai kwatela',
    update: 'Pendula',
    flowSubtitles: {
      pkce: 'Tai patulula browser yoye u nokunyakula, ndele tai twikile apa',
      device_code: 'Tai patulula omukanda wokumanyuna mubrowser yoye — OpenAmer tai kwatela yene',
      external: 'Nyiikila lumwe mwa terminal yoye, ndele shuna kokutya'
    },
    signInFailed: 'Okunyakula kwa fya. Linge vali.',
    pickDifferentProvider: 'Hoolola omufidi umwe',
    authorizeThere: 'Pitifa OpenAmer mpo.',
    headerTitle: 'Tu ku longekide na OpenAmer Agent',
    headerDesc: 'Kwataneka omuhandiki womodeli opo u hovale okupopya. Omahoololo mahapu otaa kutha okukona kumwe.',
    preparingInstall: 'OpenAmer ota mana okulongeka. Osho oshi na okukala pansi kokaminuti pehovelo.',
    starting: 'Otai hovela OpenAmer…',
    lookingUpProviders: 'Ohandi kongo ovahandiki...',
    collapse: 'Hanya',
    otherProviders: 'Ovahandiki vamwe',
    haveApiKey: 'Ondi na okiyi yAPI',
    chooseLater: 'Ohandi ka hoola omuhandiki konima',
    recommended: 'Sha tayelelwa',
    connected: 'Kwa kwatanekwa',
    featuredPitch: 'Oshifuta shimwe, ovamodeli 300+ vomonena — ondjila ya tayelelwa yokulongifa OpenAmer',
    fireworksPitch: 'API yomodeli yokuyuka — ovamodeli vomonena vana okuhashwa kwaFireworks',
    openRouterPitch: 'Okiyi imwe, ovamodeli omasatui — oshihoolwa sha pama',
    startingSignIn: provider => `Okutangela okenisa kwa ${provider}...`,
    verifyingCode: provider => `Okulongitha okoodi yawo na ${provider}...`,
    connectedProvider: provider => `${provider} ya kwatakanifwa`,
    connectedPicking: provider => `${provider} ya kwatakanifwa. Ohahoolola omufolomo wopaushito...`,
    signInWith: provider => `Kenisa na ${provider}`,
    openedBrowser: provider => `Otwe vula ${provider} mu browser yawo.`,
    copyAuthCode: 'Khopya ikhodi yokuvumelwa futhi ngatise ilase.',
    pasteAuthCode: 'Ngatisa ikhodi yokuvumelwa',
    reopenAuthPage: 'Vula kanye iphepha lokuvumelwa',
    autoBrowser: provider =>
      `Otwe vula ${provider} mu browser yawo. Epesha OpenAmer mo noo u ke na okukelelwa automaatilishe — ihe ke na okukopiya kana okupasita.`,
    reopenSignInPage: 'Vula kanye iphepha yokungena',
    waitingAuthorize: 'Kulindele ukuthi uvumelele...',
    externalPending: provider =>
      `${provider} oha nghenifa okupitila mu CLI yayo yene. Longifa elombwelo eli moshikandjo shomalombwelo, ndele aluka u hoolole "Onda nghena":`,
    signedIn: 'Ngangenile',
    deviceCodeOpened: provider => `Otwe vula ${provider} mu browser yawo. Kenisa oshiikoodi shi mo:`,
    reopenVerification: 'Vula kanye iphepha yokukholwa',
    copy: 'Khopya',
    defaultModel: 'Imodeli ejwayelekile',
    freeTier: 'Inqanaba lemahhala',
    pro: 'Yopaungoti',
    free: 'Mahhala',
    price: (input, output) => `${input} a twa mo / ${output} a dja mo komatokeni omiliyona`,
    change: 'Shintsha',
    startChatting: 'Qala',
    docs: provider => `omatokumende ${provider}`
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'Okukonakona ediladilo',
      disconnected: 'Kwa tundwa',
      openSystem: 'Futa epandela losisteme',
      recentActivity: 'Iilonga ya pwa ko',
      viewAllLogs: 'Tala omakumbulo aeshe →',
      messagingPlatforms: 'Omapulatifoma okutuma omatumwalaka',
      gateway: 'Omweelo',
      connected: 'Okukelelwa',
      connecting: 'Otai kwatakanifwa',
      offline: 'I na ekwatathano',
      inferenceReady: 'Okutokola okwa longekidwa',
      inferenceNotReady: 'Okutokola inaku longekidwa',
      connection: label => `Ekwatathano: ${label}`
    },
    approvalMode: {
      title: 'Omukalo wokupitika',
      manual: 'Omake',
      manualDescription: 'Pula manga iilonga tai pumbwa okupitikwa',
      smart: 'Uunongo',
      smartDescription: 'Nokwiiyenga tala iilonga nokupula ngeenge kwa pumbiwa',
      off: 'Kwa dima',
      offDescription: 'Endifa nokuhapula okupitika',
      ariaLabel: mode => `Omukalo wokupitika: ${mode}`
    },
    statusbar: {
      unknown: 'Kashi shiwike',
      restart: 'Patulula',
      update: 'Pupalifa',
      updateInProgress: 'Okupupalifa ku li po',
      closeCommandCenter: 'Finda Omola yOmalombwelo',
      openCommandCenter: 'Futa Omola yOmalombwelo',
      showTerminal: 'Tala oterminala',
      contextUsage: 'Okulandifa kwomukalo',
      contextUsagePanel: {
        categories: {
          conversation: 'Okupopya',
          memory: 'Edimbuluko',
          rules: 'Oompango',
          skills: 'Ounongo',
          subagent_definitions: 'Omafatululo omukwafele',
          system_prompt: 'Ompulo yosystema',
          tool_definitions: 'Omafatululo oishilonga',
          mcp: 'MCP'
        },
        empty: 'Kape na data yomukalo natango',
        loading: 'Okufulula omafatululo…',
        title: 'Okulandifa kwomukalo',
        percentFull: percent => `${percent}% ya yadi`,
        tokenSummary: (used, max) => `${used} / ${max} Oitopolwa`
      },
      openContextUsage: 'Patulula omafatululo okulandifa kwomukalo',
      session: 'Oshikando',
      runtimeSessionElapsed: 'Oshikando shokulonga sha pitilila',
      yoloOn:
        'YOLO ya patuka — okutambula paumwene omaetwaliko oufembanghenda. Klikka okudimifa. Shift+click osho shi lundulula komafano agehe.',
      yoloOff:
        'YOLO ya dima — klikka okutambula paumwene omaetwaliko oufembanghenda. Shift+click osho shi lundulula komafano agehe.',
      modelNone: 'kape na',
      noModel: 'kape na omodela',
      switchModel: 'Lundulula omodela',
      hideTerminal: 'Holeka oterminal',
      gateway: 'Oshivelo',
      gatewayReady: 'Lungama',
      gatewayNeedsSetup: 'Pumbiwa elongekidho',
      gatewayChecking: 'Okukonakona',
      gatewayConnecting: 'Okukwatagana',
      gatewayOffline: 'Kape na kwatagano',
      gatewayRestarting: 'Okutameka vali…',
      gatewayTitle: 'Oshimo shoshivelo shokudimina shOpenAmer',
      agents: 'Aatumwa',
      closeAgents: 'Vala aatumwa',
      openAgents: 'Patulula aatumwa',
      openCron: 'Patulula iilonga yaCron',
      webhooks: 'Iihooke yewebhu',
      openWebhooks: 'Patulula iihooke yewebhu',
      starmap: 'Oshigrafo shomadidiliko',
      openStarmap: 'Patulula oshigrafo shomadidiliko',
      turnRunning: 'Oku longa',
      currentTurnElapsed: 'Efimbo lyoshikando shano lya pita',
      openModelPicker: 'Patulula okuhoolola omodela',
      modelPinned: 'ya pinwa koye; omapopyo mape otai longifa eshi pefimbo lokuhandja komalukeno',
      commitsBehind: (count, branch) => `${count} etulo leendjendululo${count === 1 ? '' : 's'} konima ya ${branch}`,
      desktopVersion: version => `OpenAmer yomeza, olupe ${version}`,
      backendVersion: version => `Oshitukulwa shokonima, olupe ${version}`,
      clientLabel: version => `Omukwatathani, olupe ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kuremote: ${host}`,
      connectionCloud: host => `Eumbo: ${host}`,
      connectionCloudTooltip: host => `Okututhuka na OpenAmer Cloud kona ${host} · kuta okukonkola`,
      connectionSshTooltip: host => `Okututhuka na SSH kona ${host} · kuta okukonkola`,
      connectionRemoteTooltip: host => `Okututhuka na backend ya remote ${host} · kuta okukonkola`,
      backendLabel: version => `oshikondo shokonima oshinyolwa ${version}`,
      commit: sha => `okwatelwa ${sha}`,
      branch: branch => `omhadhi ${branch}`,
      subagents: count => `${count} omukalelipo omushona${count === 1 ? '' : 's'}`,
      failed: count => `${count} ya dopa`,
      running: count => `${count} tai longo`,
      cron: 'Oilonga ya longekidwa',
      modelTitle: (provider, model) => `Oshihopaenenwa · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Zilawulo zifasitela',
    paneControls: 'Zilawulo zipane',
    appControls: 'Oshipangelo shApp',
    modelMenu: {
      search: 'Kutha imodelo',
      noModels: 'Imodelo i li ke na',
      editModels: 'Lungulula Imodelo…',
      refreshModels: 'Onakalisa Imodelo',
      fast: 'Kwindja'
    },
    modelOptions: {
      noOptions: 'Iikwata i li ke na pethimbo ino',
      options: 'Omahogololo',
      thinking: 'Okuhinga',
      fast: 'Kwindja',
      effort: 'Eenghendabala',
      minimal: 'Shinini lela',
      low: 'Kandje',
      medium: 'Etali',
      high: 'Heke',
      xhigh: 'Heke oshipi',
      max: 'Shinene lela',
      ultra: 'Shinene unene',
      updateFailed: 'Okulungulula ikwata lye modelo oka lunda',
      fastFailed: 'Okulungulula mode ya kwindja oka lunda'
    }
  },
  rightSidebar: {
    aria: 'Okapandja kokululyo',
    panelsAria: 'Omapandja okokululyo',
    files: 'Ehangano lomafayila',
    terminal: 'Oteminolo',
    noFolderSelected: 'Kape na fayila ya hoololwa',
    changeCwdTitle: 'Shandula omukunda wokulonga',
    remotePickerTitle: 'Hoolola fayila yokule',
    remotePickerDescription: 'Tala omafayila kunkombwele eli lya kwatwa.',
    remotePickerSelect: 'Hoolola fayila',
    openFolder: 'Patulula fayila',
    refreshTree: 'Vululula omuti',
    collapseAll: 'Hindila omafayila aeshe',
    previewUnavailable: 'Okutala kaku li po',
    noProjectTitle: 'Kape na opolojeka',
    noProjectBody: 'Patulula opolojeka u tale omafayila ayo noku talulula omashandululo.',
    noProjectOpen: 'Kape na opolojeka ya patululwa',
    noDiffs: 'Kape na omandululo',
    unreadableTitle: 'Kaku shi lesheka',
    folderTip: cwd => `${cwd} — fina opo u shintule ofolda`,
    couldNotPreview: path => `Hakuvanukwa okutala ${path}`,
    unreadableBody: error => `Hakuvanukwa okulesha efolder eli (${error}).`,
    emptyTitle: 'Eli li empty',
    emptyBody: 'Efolder eli li empty.',
    treeErrorTitle: 'Oshonakwiya yotree',
    treeErrorBody: 'Oshonakwiya yotree ya kuta okutula efolder eli.',
    tryAgain: 'Longeka nayi',
    loadingTree: 'Okulodha efile tree',
    loadingFiles: 'Okulodha efile',
    terminalHide: 'Hisha terminal',
    terminalsAria: 'Oterminali',
    terminalNew: 'Terminal eyi ipya',
    terminalCloseOthers: 'Fila dhingi',
    terminalCloseAll: 'Fila adhihe',
    addToChat: 'Yangele mo chat'
  },
  preview: {
    overwrite: 'Shanga kombada',
    discardReload: 'Taya & londa vali',
    console: {
      deselect: 'Kufa po oshinima',
      select: 'Hoolola oshinima',
      copyFailed: 'Inaashi dulu okukopa ezipulo lya konsola',
      copyEntry: 'Kopa oshinima eshi',
      sendEntry: 'Tuma oshinima eshi kokukundafana',
      resize: 'Lulika konsola yokutala komeho',
      title: 'Konsola yokutala komeho',
      sendToChat: 'Tuma kokukundafana',
      copySelected: 'Kopa eshoololwa ku clipboard',
      copyAll: 'Kopa ayihe ku clipboard',
      copy: 'Kopa',
      clear: 'Pangula',
      empty: 'Kape na omatumwalaka a konsola natango.',
      promptHeader: 'Konsola yokutala komeho:',
      sentTitle: 'Kwa tumwa kokukundafana',
      messages: count => `Omatumwalaka ${count} okonsola`,
      selected: count => `${count} ya hoololwa`,
      sentMessage: count => `Omanyolo ${count} ologi${count === 1 ? 'y' : 'ies'} a wedwa moshitungi shomanyolo`
    },
    web: {
      appFailedToBoot: 'App yokutala komeho inai dulu okutameka',
      serverNotFound: 'Seva inai monika',
      failedToLoad: 'Okutala komeho inaashi londa',
      tryAgain: 'Longeka nayi',
      restarting: 'OpenAmer oye li okukala nayi...',
      askRestart: 'Yelela OpenAmer okuya nayi server',
      lookingRestart: taskId => `OpenAmer oye li okutala preview server okukala nayi (${taskId})`,
      restartingTitle: 'Okukala nayi preview server',
      restartingMessage: 'OpenAmer oye li okushila mo background. Tala mo preview console okutala omutseko.',
      startRestartFailed: message => `Hakuvanukwa okutala server okukala nayi: ${message}`,
      restartFailed: 'Okukala nayi server okwa fela',
      hideConsole: 'Hisha preview console',
      showConsole: 'Tula preview console',
      hideDevTools: 'Hisha preview DevTools',
      openDevTools: 'Lila preview DevTools',
      finishedRestarting: message =>
        `OpenAmer oye wa mantha okukala nayi preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Okukala nayi server okwa fela: ${message}`,
      unknownError: 'oshonakwiya ya shi shivike',
      restartedTitle: 'Preview server okwa kala nayi',
      reloadingNow: 'Okulodha preview nayi.',
      restartFailedTitle: 'Preview restart okwa fela',
      restartFailedMessage: 'OpenAmer hakuvanukwa okukala nayi server.',
      stillWorking:
        'OpenAmer oye li okushila, ndele haku na result ya restart ya fika. Server command okutala okukala mo foreground.',
      workspaceReloading: 'Workspace oyatshintuka, okulodha preview nayi',
      fileChanged: url => `Efile lyatshintuka, okulodha preview nayi: ${url}`,
      filesChanged: (count, url) => `Omalunduluko ${count} efayile, etalelo lomeho otali twikwa natango: ${url}`,
      watchFailed: message => `Hakuvanukwa okutala preview file: ${message}`,
      moduleMimeDescription:
        'Module scripts oya lodhwa na MIME type ya fela. Shika oshikwanu kutya static file server oye li okutula Vite/React app panyake na project dev server.',
      loadFailedConsole: (code, message) => `Okulodha okwa fela${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Hakuvanukwa okufika ko preview page.',
      openTarget: url => `Lila ${url}`,
      fallbackTitle: 'Etalelo lomeho'
    },
    tab: 'Tala ko tango',
    closeTab: label => `Fila ${label}`,
    closeOthers: 'Vala ezinye',
    closeToRight: 'Vala kwesokudla',
    closeAll: 'Vala zoonke',
    closePane: 'Vala ipane yokuwona',
    loading: 'Kulayisha okuwona',
    unavailable: 'Okuwona okungakho',
    opening: 'Kuvula...',
    hide: 'Fihla',
    openPreview: 'Vula okuwona',
    openInBrowser: 'Vula kwi-browser',
    linkHint: '⌘/Ctrl-click ku-ipane yokuwona',
    sourceLineTitle: 'Klikha ukukhetha · shift-click ukwandisa · draka kwi-composer',
    source: 'OMTHOMBO',
    renderedPreview: 'OKUWONA',
    diff: 'OKWAHULUKANA',
    unknownSize: 'Ibanga elingaziwa',
    binaryTitle: 'Lokhu kufana ne-ifayili yebinary',
    binaryBody: label => `Okutala ${label} okutala okutala omashitwa ngoka hauleshwe.`,
    largeTitle: 'Lokhu ifayili likhulu',
    largeBody: (label, size) => `${label} oyi na ${size}. OpenAmer otai ulike ashike 512 KB yotango.`,
    previewAnyway: 'Bonisa okuwona jalo',
    truncated: 'Kukhombiswa okuqala 512 KB.',
    noInlineTitle: 'Haku na inline preview',
    noInlineBody: mimeType =>
      `${mimeType || 'This file type'} otai dulu natango okugwedhwa ko i kale omauyelele gokukwafela.`,
    edit: 'Edita',
    editing: 'Okuedita',
    unsavedChanges: 'Omashitwa ngoka haasavwa',
    saveFailed: message => `Hakuvanukwa okusava: ${message}`,
    diskChangedTitle: 'Efile lyatshintuka mo disk',
    diskChangedBody:
      'Efile eli lyatshintuka okuza hano wa li wa lila. Ovu na okutula version yoye, nenge ovu na okufila omashitwa goye ndele olodha nayi?'
  },
  assistant: {
    approval: {
      gatewayDisconnected: 'Omulyango wa OpenAmer kape na okukwatakanwa',
      sendFailed: 'Kapa dula okutuma eyamukiso lokudimina',
      run: 'Tameka',
      command: 'Elombwelo',
      moreOptions: 'Omikalo ihapu yokudimina',
      allowSession: 'Dimina oshikando eshi',
      alwaysAllowMenu: 'Dimina alushe…',
      jumpToApproval: 'Okudimina kwa pumbiwa',
      reject: 'Tinda',
      alwaysTitle: 'Dimina alushe elombwelo eli?',
      alwaysAllow: 'Dimina alushe',
      alwaysDescription: pattern =>
        `Eshi otashi wedela omukalo “${pattern}” kolushangomwa lwoye lwomapitikilo a alushe (~/.openamer/config.yaml). OpenAmer itai pula vali omapitikilo eendombwelo da tya ngaha — mekwatafano eli ile momakwao taa uya.`
    },
    clarify: {
      notReady: 'Okupula okweeshiva kaku li tayi',
      gatewayDisconnected: 'Omulyango wa OpenAmer kape na okukwatakanwa',
      sendFailed: 'Kapa dula okutuma eyamukiso lokweeshiva',
      loadingQuestion: 'Okuyamba epulo…',
      other: 'Imwe (shanga eyamukiso loye)',
      placeholder: 'Shanga eyamukiso loye…',
      skip: 'Pita',
      skipped: 'Kwa pitwa',
      continueLabel: 'Twikila',
      lateAnswerTip: 'Shanga eyamukulo eli ngaashi etumwalaka loku landula',
      lateAnswerHint:
        'Epulo eli itali teelele vali. Hoola oshinima opo u shange eyamukulo ngaashi etumwalaka loku landula.',
      lateAnswer: (question, choice) => `Kombinga ya “${question}” — enyamukulo lange: ${choice}`
    },
    tool: {
      code: 'Okoodi',
      copyCode: 'Kopa okoodi',
      renderingImage: 'Okuholola efano',
      copyOutput: 'Kopa eshi tashi piti',
      copyCommand: 'Kopa omulombo',
      copyContent: 'Kopa eshi shi mukati',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa oshizitwa',
      copyQuery: 'Kopa epulo',
      copyFile: 'Kopa ofaili',
      copyPath: 'Kopa ondjila',
      outputAlt: 'Eshi tashi piti moshilongifo',
      rawResponse: 'Eyamukulo lya pamba',
      copyActivity: 'Kopa iilonga',
      recoveredOne: 'Kwa pulukwa konima yoshinima shimwe sha xwa',
      failedOne: 'Oshinima shimwe sha xwa',
      statusRunning: 'Otashi enda',
      statusError: 'Oshifo',
      titles: {
        edit_file: {
          pending: 'Okulongulula efaili',
          pendingAction: 'Okulongulula',
          done: 'Wa lundulula ofaela'
        },
        execute_code: {
          done: 'Okoodi ya ningwa',
          pending: 'Okushanga oskript',
          pendingAction: 'Okushanga oskript'
        },
        image_generate: {
          done: 'Oshifwanekwa sha shitwa',
          pending: 'Okushita oshifwanekwa',
          pendingAction: 'Okushita'
        },
        list_files: {
          done: 'Omafaili a tangwa',
          pending: 'Okutanga omafaili',
          pendingAction: 'Okutanga'
        },
        patch: {
          done: 'Efaili lya patchwa',
          pending: 'Okupatcha efaili',
          pendingAction: 'Okupatcha'
        },
        read_file: {
          done: 'Efaili lya leswa',
          pending: 'Okulesa efaili',
          pendingAction: 'Okulesa'
        },
        search_files: {
          done: 'Omafaili a kongwa',
          pending: 'Okukonga omafaili',
          pendingAction: 'Okukonga'
        },
        session_search_recall: {
          done: 'Kwa konakona omukokoto woshikando',
          pending: 'Okukonakona omukokoto woshikando',
          pendingAction: 'Okukonakona'
        },
        terminal: {
          done: 'Kwa endwa omulombwelo',
          pending: 'Okuendwa omulombwelo',
          pendingAction: 'Okuendwa'
        },
        todo: {
          done: 'Kwa pumbululwa omilonga',
          pending: 'Okupumbulula omilonga',
          pendingAction: 'Okupumbulula'
        },
        vision_analyze: {
          done: 'Kwa konakonwa efano',
          pending: 'Okukonakona efano',
          pendingAction: 'Okukonakona'
        },
        web_extract: {
          done: 'Kwa leshwa efu lyoweb',
          pending: 'Okulesha efu lyoweb',
          pendingAction: 'Okulesha'
        },
        web_search: {
          done: 'Kwa konakona oweb',
          pending: 'Okukonakona oweb',
          pendingAction: 'Okukonakona'
        },
        write_file: {
          done: 'Kwa lundululwa efayili',
          pending: 'Okulundulula efayili',
          pendingAction: 'Ota lundulula'
        },
        browser_click: {
          done: 'Oshitukulwa shepandja osha fininwa',
          pending: 'Otaku fininwa oshitukulwa shepandja',
          pendingAction: 'Otaku fininwa'
        },
        browser_fill: {
          done: 'Onhele yefoloma ya yadifwa',
          pending: 'Okuyadifa onhele yefoloma',
          pendingAction: 'Okuyadifa'
        },
        browser_navigate: {
          done: 'Epandja la patululwa',
          pending: 'Okupatulula epandja',
          pendingAction: 'Okupatulula'
        },
        browser_snapshot: {
          done: 'Efano lepandja la kwatwa',
          pending: 'Okukwata efano lepandja',
          pendingAction: 'Okukwata'
        },
        browser_take_screenshot: {
          done: 'Efano loshihengeti la kwatwa',
          pending: 'Okukwata efano loshihengeti',
          pendingAction: 'Okukwata'
        },
        browser_type: {
          done: 'Wa shanga kepandja',
          pending: 'Ota shanga kepandja',
          pendingAction: 'Ota shanga'
        },
        clarify: {
          done: 'Wa pula epulo',
          pending: 'Ota pula epulo',
          pendingAction: 'Ota pula'
        },
        cronjob: {
          done: 'Oshilonga shopakafimbo',
          pending: 'Ota longekida oshilonga shopakafimbo',
          pendingAction: 'Ota longekida'
        }
      },
      recoveredMany: count => `Sha alululwa konima yomatambuloko ${count} a dopa`,
      failedMany: count => `Omatambuloko ${count} a dopa`,
      statusRecovered: 'Sha alululwa',
      statusDone: 'Sha pwa',
      actions: {
        read: 'Sha leshwa',
        reading: 'Otashi leshwa',
        opened: 'Sha patululwa',
        opening: 'Otashi patululwa',
        failedToOpen: 'Sha nyengwa okupatululwa',
        searched: 'Sha kongwa',
        searching: 'Otashi kongwa',
        ran: 'Sha ningwa',
        running: 'Otashi ningwa',
        ranCode: 'Ekode la ningwa',
        runningCode: 'Okunyola omahongo'
      },
      prefixes: {
        browser: 'Oshitaleli shoiinternet',
        web: 'Ointernet'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Otashi longo ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Otashi longo ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ta longifa oshikako',
      showEarlier: 'Ulikila etumwalaka la tetekela',
      loadingResponse: 'OpenAmer ota longifa enyamukulo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ta diladila',
      today: time => `Nena, ${time}`,
      yesterday: time => `Ohela, ${time}`,
      copy: 'Kopa',
      refresh: 'Peulula',
      moreActions: 'Oilinga imwe',
      branchNewChat: 'Tameka oshitayi momukundafano mupe',
      dismissError: 'Dima epuko',
      readAloudFailed: 'Okulesha nezwi la kula okwa dopa',
      preparingAudio: 'Ezwi otali longekidwa...',
      stopReading: 'Efa okulesha',
      readAloud: 'Lesha nezwi la kula',
      editMessage: 'Pukulula etumwalaka',
      expandMessage: 'Nenepeka etumwalaka',
      scrollToBottom: 'Shunuka kopexulilo',
      stop: 'Efa',
      restorePrevious: 'Shunifa onhele yokuxupifa ya tetekela',
      restoreCheckpoint: 'Shunifa onhele yokuxupifa',
      restoreFromHere: 'Shunifa po ponhele yokukaleka — ninga vali okuza kelombwelo eli',
      restoreTitle: 'Shunifa po ponhele yokukaleka ei?',
      restoreBody:
        'Ashishe sha landula elombwelo eli otashi kufwa mo momapopyo, nelombwelo otali ningwa vali okuza apa.',
      restoreConfirm: 'Shunifa po nokuninga vali',
      restoreNext: 'Shunifa po ponhele yokukaleka tai landula',
      goForward: 'Twikila komeho',
      sendEdited: 'Tuma etumwalaka la lundululwa',
      attachingFile: 'Wedela ko…'
    }
  },
  desktop: {
    yoloToggleFailed: 'Ina dula okulundulula YOLO',
    unknownProfile: 'Profila kai shivikwa',
    setProfileFailed: 'Okutula profila kwa hala',
    sttDisabled: 'Okupopya ku tekst kwa imwa mo momashepe.',
    stopFailed: 'Okukandula kwa hala',
    regenerateFailed: 'Okuninga vali kwa hala',
    editFailed: 'Okulundulula kwa hala',
    resumeFailed: 'Okutameka vali kwa hala',
    resumeStrandedTitle: 'Ina dula okulanda seshoni ei',
    resumeStrandedBody:
      'Okuhangana koseshoni ei kwa hala nokuninga vali kwautomatiki kwa mana. Tala kutya gateway oyi li mo, ndele linga vali.',
    resumeRetry: 'Linga vali',
    nothingToBranch: 'Kapa na sha shoku taulula',
    branchNeedsChat: 'Tameka ile twikila nechat fimbo ino taulula.',
    sessionBusy: 'Seshoni i li moilonga',
    branchStopCurrent: 'Kandula okupita kwopaife fimbo ino taulula chat ei.',
    branchNoText: 'Omukanda uu kau na text oku taulula mo.',
    branchFailed: 'Okutaulula kwa hala',
    deleteFailed: 'Okudima kwa hala',
    archived: 'Kwa tuvikwa',
    archiveFailed: 'Okutuvika kwa hala',
    cwdChangeFailed: 'Okushinka kwedirectory yokulonga kwa nyama',
    cwdStagedTitle: 'Directory yokulonga ya tulwa po',
    cwdStagedMessage:
      'Pandulula backend yodesktop opo u longife okushinka kwedirectory yokulonga mesession eli lya aktivwa.',
    modelSwitchFailed: 'Okulundulula model kwa nyama',
    sessionExported: 'Session ya pitifiwa',
    sessionExportFailed: 'Okupitifa session kwa nyama',
    imageSaved: 'Efano lya tulwa',
    downloadStarted: 'Okukoka kwa tameka',
    restartToUseSaveImage: 'Pandulula OpenAmer Desktop opo u longife Tula Efano.',
    restartToSaveImages: 'Pandulula OpenAmer Desktop opo u tule eefano',
    imageDownloadFailed: 'Okukoka efano kwa nyama',
    openImage: 'Patula efano',
    downloadImage: 'Koka efano',
    savingImage: 'Okutula efano',
    imagePreviewFailed: 'Okutala efano kwa nyama',
    imageAttach: 'Okukwata efano',
    imageWriteFailed: 'Okunyola efano kodisk kwa nyama.',
    imageAttachFailed: 'Okukwata efano kwa nyama',
    attachImages: 'Kwata eefano',
    clipboard: 'Oclipboard',
    audioReadFailed: 'Inashi dimi okulesha ewi la kwatwa',
    sessionUnavailable: 'Onghundafana ihai wanika',
    createSessionFailed: 'Inashi dimi okutota onghundafana ipe',
    promptFailed: 'Elombwelo inali pondola',
    providerCredentialRequired: 'Ongela oshipangelo sha provider ngoka oshike shoku tuma omakwatathano gawo ga tango.',
    emptySlashCommand: 'omukalo woslash wopudhigu',
    desktopCommands: 'Omakwatathano ga Desktop',
    skillCommandsAvailable: count => `Omalombwelo ${count} ounongo otaa monika.`,
    warningLine: message => `omakwatathano: ${message}`,
    yoloArmed: 'YOLO ya kongwa po oshipangelwa shanu',
    yoloOff: 'YOLO ya dimwa',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} po shikesho shanu`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Landula /profile <omukalo> okwa "New session" picker okutangela oshipangelwa momuprofile momwe.`,
    noProfileNamed: (target, available) => `Kape na profile ye le omukalo "${target}". Kwa li: ${available}`,
    newChatsProfile: name => `Oshipangelwa shesha otaya landula profile ${name}.`,
    branchTitle: n => `Eshangelo lotete: Otai #${n}`,
    noClipboardImage: 'Kape na ombelewa okwa monika moclipboard',
    clipboardPasteFailed: 'Okugwedha moclipboard okwa lwa po',
    dropFiles: 'Dula iifayela',
    handoff: {
      pickPlatform: 'Tola omunhu gwa kwata',
      success: platform => `Ope na ${platform}. Yandje mo nokando.`,
      systemNote: platform => `↻ Ope na ${platform} — yandje mo nokando.`,
      failed: error => `Okugwedha okwa lwa po: ${error}`,
      timedOut: 'Oshikwa shi kwata. Oshike `openamer gateway` ya kala ya dula?'
    }
  },
  common: {
    apply: 'Senzisa',
    back: 'Buyela',
    save: 'Sinda',
    saving: 'Kusinda…',
    cancel: 'Yima',
    change: 'Shintsha',
    choose: 'Khetha',
    clear: 'Pulula',
    close: 'Cila',
    collapse: 'Kondola',
    confirm: 'Inza',
    connect: 'Xarisa',
    connecting: 'Kuxarisa',
    continue: 'Yela',
    copied: 'Icopiwe',
    copy: 'Kopa',
    copyFailed: 'Kopa akaphumeleli',
    delete: 'Susa',
    docs: 'Amadokhumenti',
    done: 'Phelile',
    error: 'Oshilelo',
    expand: 'Okwanyisa',
    failed: 'Okafila',
    formatJson: 'Fomatha JSON',
    free: 'Omahala',
    loading: 'Okulayisha…',
    notSet: 'Ha o sethe',
    refresh: 'Okupulula',
    remove: 'Okusuza',
    replace: 'Okushintsha',
    retry: 'Okupindula',
    run: 'Okukushika',
    send: 'Okutuma',
    set: 'Okusethe',
    skip: 'Okudoka',
    update: 'Okulungisa',
    tryHint: term => `Leka “${term}”`,
    on: 'Ona',
    off: 'Kala'
  },
  fileMenu: {
    revealFinder: 'Okufunula kuFinder',
    revealExplorer: 'Okufunula kuFile Explorer',
    revealFileManager: 'Vula oshikwelo okwakwamukilaho',
    revealInSidebar: 'Bonisa mu omuti wa mafayili',
    copyPath: 'Kopa ondjongo',
    copyRelativePath: 'Kopa ondjongo okwakambana',
    rename: 'Pesha izina…',
    delete: 'Suna',
    renameTitle: 'Pesha izina',
    renameLabel: 'Izina oshike',
    deleteTitle: name => `Hulika ${name}?`,
    deleteBody: 'Ozo tshiwa ku omusikilo — wa kwanima okuzwiša kwavela.',
    pathCopied: 'Ondjongo okopiwa'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering okwa longa — remote display okwa monika (${reason}). GPU acceleration okwa dhimbilwa okuti i-screen i kale ya tula.`
  },
  modelPicker: {
    title: 'Shandja modela',
    current: 'okwaluko:',
    unknown: '(okungakweti)',
    search: 'Sala omapangi namodela...',
    noModels: 'Amodela hakange afumanika.',
    addProvider: 'Ongedza omupangi',
    loadFailed: 'Haikwamise amodela.',
    noAuthenticatedProviders: 'Hakange omapangi akwetekile.',
    pro: 'Ongushu yopombada',
    proNeedsSubscription: 'Amodela a-Pro akweta okuthelwa okuhlo kwa OpenAmer.',
    free: 'Mahala',
    freeTier: 'Ipele lomahala',
    priceTitle: 'Omhonga wokungenwa / okukolwa nga zigidi zama token',
    wasPrice: 'kwakuba'
  },
  modelVisibility: {
    title: 'Amodela',
    search: 'Funa amodela',
    noAuthenticatedProviders: 'Hakange omapangi akwetekile.',
    addProvider: 'Ongedza omupangi…'
  },
  zones: {
    showHeader: 'Tula header',
    hideHeader: 'Holeka omutse',
    minimize: 'Nyikifa',
    restore: 'Shunifa',
    closeRunningTitle: 'Pata oshitopolwa tashi longo?',
    closeRunningBody:
      'Eenghundafana edi otadi longo natango (ile tadi teelele enyolo loye). Okupata oshitopolwa otaku shi holeke — oshikako otashi kelele eshikulafano lasho, nokashi dulu okuyeululwa vali momukweyo wokombinga.',
    closeRunningConfirm: 'Pata oshitopolwa',
    closeOthers: 'Pata ikwao',
    closeToRight: 'Pata oyo yokolulyo',
    closeAll: 'Pata aishe',
    newSessionTab: 'Oshitopolwa shoshikako shipe',
    split: dir => `Topola ${dir}`,
    move: dir => `Shundula ${dir}`,
    dirUp: 'kombada',
    dirDown: 'koshi',
    dirLeft: 'kolumosho',
    dirRight: 'kolulyo',
    pluginDisabled: pluginId => `Oshitopolwa shokuwedapo "${pluginId}" sha dimwa`,
    pluginDisabledBody: 'Shi tameka vali mOmalongekido → Oitopolwa yokuwedapo opo oshitopolwa shi shune po.',
    missingPane: paneId => `oshitopolwa sha pumba: ${paneId}`,
    editTitle: 'Omalongekido',
    editHint:
      'Hogolola elongekido, ile kokela oitopolwa pokati koitukulwa. Nyola oshitukulwa nepitikilo lolulyo opo u shi tukule.',
    reset: 'Shunifa po',
    templates: 'Oihopaenenwa',
    custom: 'Sha longekidilwa',
    newGridLayout: 'Elongekido lipe longodi',
    saveCurrentAs: 'Kaleka elongekido la paife li ninge oshihopaenenwa',
    nameLayoutPlaceholder: 'Pa elongekido eli edina…',
    deletePreset: name => `Dima ${name}`,
    zoneEditorTitle: 'Olundululilo lwoitukulwa',
    editorHintPre: 'dinda opo u tukule · ',
    editorHintPost:
      ' shituna omusinda · kokela wa pitila moitukulwa opo u i hangakanife · kokela omilinda da hangana opo u lundulule ounene',
    templateColumns: 'Omitunha',
    templateRows: 'Omalandulafano',
    templateGrid: 'Olutanda',
    templatePriority: 'Ekwatelokomesho',
    zoneTag: index => `oshitukulwa ${index}`,
    mergeZones: count => `Hangakanifa oitukulwa ${count}`,
    customZoneName: count => `Sha lundululwa shoitukulwa ${count}`,
    layoutNamePlaceholder: fallback => `Edina lelandulafano (${fallback})`,
    saveApply: 'Kaleka nokutula moilonga',
    notExpressible:
      'elongeko eli ola kwatakanifwa (okavilinga) — inali dula natango okuulikwa ngaashi ehandukulo li li mehandukulo',
    zoneCount: count => `${count} oitukulwa`
  },
  prompts: {
    gatewayDisconnected: 'Oshivelo sha OpenAmer inashi kwatakanifwa',
    sudoSendFailed: 'Inashi dimi okutuma oshitya sheholeko shomuwiliki',
    secretSendFailed: 'Inashi dimi okutuma oshiholekwa',
    sudoTitle: 'Oshitya sheholeko shomuwiliki',
    sudoDesc:
      'OpenAmer oya pumbwa oshitya shoye sheholeko shomuwiliki opo i ninge elombwelo tali pula eenghono domuwiliki. Otashi tumwa ashike komukalelipo a li mokompiuta yoye.',
    sudoPlaceholder: 'Oshitya sheholeko shomuwiliki',
    secretTitle: 'Oshiholekwa osha pumbiwa',
    secretDesc: 'OpenAmer oya pumbwa ouyelele wokutambulwa opo i twikile.',
    secretPlaceholder: 'Ondando yoshiholekwa'
  },
  errors: {
    genericFailure: 'Oshike oshi lwa po',
    boundaryTitle: 'Oshike oshi haramoka mointerface',
    boundaryDesc: 'Ondelela yi monika oshipangelo eshi ka kwatwa. Oshipangelwa shawo nomakwatathano gawo ga kwata.',
    reloadWindow: 'Yandje ombinga',
    openLogs: 'Vula omalog'
  },
  ui: {
    search: {
      clear: 'Pudhigela okukalula'
    },
    pagination: {
      label: 'Etukulo lomepandja',
      previous: 'Paru',
      previousAria: 'Ya ku peji ya paru',
      next: 'Ena',
      nextAria: 'Ya ku peji ya ena'
    },
    sidebar: {
      title: 'Okapandja kokombinga',
      description: 'Onakulula sidebar yomobile.',
      toggle: 'Uliulula nenge holeka okapandja kokombinga'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent okwa hongo.',
          'Oshike hatu tungile nenale?',
          'Tanga pameke.',
          'Oshikuta shoye, okutanga okuli pameke.',
          'Okwa hongo sigo owa hongo.'
        ],
        bodies: [
          'Udila oudhimo, tula po error, hoku udila repo. Onda vutulwa okulesha code, okukala na tools, nokuku kwatha okushitila.',
          'Udila oshilonga pameke peendjila dhoye. Onda zualela tools dho hala, nda udila plan yange, nokukutanya sigo nda longa iinima ya risk.',
          'Tula po file path, traceback, hoku idea ya pameke. Onda zualela, nda udila iinima ya landula, nokukala na iinima ya vutulwa.',
          'Zuva repo, nyanola i-file, longa tests, lula PRs. Udila goal yoye nda longa iinima ya mechanical.',
          'Tanga oshilonga, oudhimo, hoku snippet. Onda dhimbulukila session, nda udila moka nda zualela, nokutanga sigo nda tula po.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ oshike hatu hacka?',
          '*stretches* okwa hongo okucode, nya',
          'mrrp! session naya ya lulwa',
          'omukwa gwa kala, iikamba iifike',
          'nyaaa~ openamer okwa hongo'
        ],
        bodies: [
          "tula po file, paw at a bug, hoku toss me a repo. i'll pounce on failing tests and leave clean diffs, nyan~",
          'dhulula omulongi. ndele ke kala oku patch, test, ne purr over ou PR. kala na ule - ndele ke kala oku nip at unused imports!',
          'ndele omwenyo ndele nge ke ku chase momarepo. reads, edits, runs - all with a twitchy tail.',
          'faka oshikandjelo okwa omulongi. ndele ke kala oku debug like ndele hunt: quietly, thoroughly, with the occasional zoomie.',
          'kopa oshipangelo ndele nge ke ku soma omapya ou, shita omegendo ou, ne curl up momabranch ou with a tidy commit.'
        ]
      },
      concise: {
        headlines: ['Okwa hongo.', 'Okulindila input', 'Longa.', 'Okulindila', 'Oshikuta shoye'],
        bodies: [
          'Udila oshilonga. Onda longa.',
          'Tula po code, errors, hoku goal. Oundhimo uupupi, okunyanola okwa hongo.',
          'Udila. Onda lesha i-file, longa tests, ship patches. No filler.',
          'Ondhila imwe okwa hongo. Onda nyanola sigo okwa hongo.',
          'Command, oudhimo, hoku file path. Onda longa iinima ya landula.'
        ]
      },
      creative: {
        headlines: [
          'Repo ya tula po, cursor okwa lindila',
          'Canvas naya, compiler ya hongo',
          'Hatu longe oshike',
          'File naya, iinima naya',
          'Omuse oifakile'
        ],
        bodies: [
          'Oshike hatu tungile? Tula po idea, function ya fela, hoku dream. Onda nyanola pameke.',
          'Ndelele omukwa - ofeature, orefactor, omuprototype owa kala — ne ndele ke ku gui momwe okode ou na u shita.',
          'Dhulula oshinima shi ka po. Nge ke ku kala omites, omapya, ne APIs momwe draft owa shita.',
          'Kwata omwenyo, kauka espec. Twa kala oku prototype fast, refine later, ne ku andjaba omulunda momahafu.',
          'Ndelele oshinima ou na u kala. Nge ke ku remix examples, adapt snippets, ne ku shika commit otavi.'
        ]
      },
      helpful: {
        headlines: [
          'Okwa hongo sigo owa hongo',
          'Ndi ku kwathele ngana?',
          'Tula tula',
          'Lombwela shoka wa pumbwa',
          'Mwaa, OpenAmer oye'
        ],
        bodies: [
          'Lombwela nda kulela repo, nuu tests, nuu bug, ile nuu PR. Otandi ku kwathela mokuya.',
          'Tula nda file, paste error, ile lombwela shoka u li ku tula. Otandi tula po.',
          'Leka: review diff yange, nuu test suite, ile lombwela shoka function ndji yi li. Pula oshike pe code yoye.',
          'Ondi vulu okukutula po files, nuu commands, search web, nokuku kwathela mokuu bug. Lombwela shoka u pumbwa.',
          'Tula repo path ile pulpula opo tu tye. Otandi hongo omayambidho nokulinkela files ndje nda kutula po.'
        ]
      },
      hype: {
        headlines: [
          'TULA TULA! OKUYA!',
          'OPENAMER OYI ONLINE. LFG.',
          'Oshikalo shasha, uwinu uunene',
          'NDI LONDOKELA',
          'Ondyala. Ondyala noonkondo. Ondyala liuunene.'
        ],
        bodies: [
          'Tula po oshikalo shoka, repo shoka, oshikalo shoka shonandunge - NDI LONDOKELA. Diffs dhole. Testu dhole. NOW.',
          'Tula po oshikalo shoye ndu uvale. File hano, testu hano, PR hano - itatu lunduluka namenho, kuume.',
          'Eta oshinima shoka shonandunge. Ndi lese, ndi lundulule, ndi teste, ndi committe oku na uunene. TUYENGE.',
          'Lombwela oshikalo. Ndi lundulule file, ndi pule testu, ndu tula commit ya pama. Enda enda enda.',
          'Oshikalo shashane ile oshikalo shinene - hashikwata. Ndi tula po code ya pama namenho. Lombwela oshikalo tu LUKENGE.'
        ]
      },
      kawaii: {
        headlines: [
          'mwaaa! ndyala oku kwashika! (^_^)',
          'openamer-chan oye u li hapa! <3',
          'tu luke code pamwe!! :3',
          'ndi lundulela oshikalo shoye~',
          'Ndi na mambu! (>.<)'
        ],
        bodies: [
          'Teka bugu to ndila ya fayilo, ndiyokesa na mambu. Testi, diffs, PRs - yina na mambu! *sparkle*',
          'Teya nomba! Niyokesa refactors, bantu ndoto, to repos mambu (>w<)',
          'Teka error, lenda, to ndila. Ndiyokesa na mambu, commit message yina.',
          'Kati kantu, yina! Ndiyokesa testi, patchi, to repo yina <3',
          'Teya, to stack trace! Kati kantu, repo yina. Tiyokesa.'
        ]
      },
      noir: {
        headlines: [
          'Repo yina, yina yina.',
          'Cursor yina. Yina yina.',
          'OpenAmer. Omukonakoni wokode.',
          'Yina yina, open prompt',
          'Kati kantu'
        ],
        bodies: [
          'Teya nomba. Ndiyokesa fayilo, dusti, to diff yina.',
          'Ona ndikila. Nde ndikila ndikila na terminal. Namba ndikila na ndikila, ndikila ndikila ndikila.',
          'Namba stack trace, ndikila ndikila, ndikila ndikila. Nde ndikila ndikila ndikila ndikila.',
          'Ona ndikila ndikila. Namba repo ndikila ndikila - ndikila ndikila ndikila ndikila.',
          'Ona ndikila, ndikila, ndikila ndikila ndikila. Namba ndikila ndikila ndikila ndikila.'
        ]
      },
      philosopher: {
        headlines: [
          'Ona ndikila ndikila. Namba ndikila.',
          'Ona ndikila ndikila ndikila.',
          'Namba ndikila ndikila.',
          'Namba ndikila ndikila ndikila.',
          'Ona ndikila ndikila ndikila ndikila.'
        ],
        bodies: [
          'Ona ndikila ndikila ndikila ndikila ndikila ndikila ndikila ndikila.',
          'Ona ndikila ndikila ndikila ndikila ndikila ndikila ndikila ndikila.',
          'Ona ndikila ndikila ndikila ndikila ndikila ndikila ndikila ndikila.',
          'Andika eyandulilo lyoye. Handi nda li talavela mofailu, momelelo, nomishitulo, nda ku lombwele shoka nda mono.',
          'Kula ndila, oshikundululo, nenge omalundululo. Handi talavela omalundululo, nda pelele omalundululo, nda pelele omalundululo.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ondu li ondjeka yokutala repo',
          'OpenAmer oye omukulu, arrr',
          "Oshike oshilongwa, kap'n?",
          'Ondjeka ya londa, keyboard ya londa',
          'Yo ho! Ondu li okutala omalundululo'
        ],
        bodies: [
          'Tala shoka to tala - oshikundululo, oshilongwa, nenge omekelelo - handi li talavela, matey. Diffs yokutala.',
          'Tala ndila (kode) handi lundulule, handi telele (tests), handi pelele PR ya londa.',
          'Andika oshikundululo nenge omalundululo. Handi talavela stack trace nda ku pelele oshikundululo: tests dya londa.',
          'Tala ndila shoka X ya londa. Handi lese, handi lundulule, handi commit na omalundululo, arrr.',
          'Pelele oshikundululo, ndila yrepo, nenge eyandulilo. Handi lese docs nda ku pelele kode ya londa.'
        ]
      },
      shakespeare: {
        headlines: [
          'Oshike upelele okuya?',
          'Yee! OpenAmer oye okwa hamba',
          'Oshiketse sha repository yoye?',
          'Oshikalo osha longwa, cursor ota kuta',
          'Longa, ndaa longa'
        ],
        bodies: [
          'Longa omalunduluko, efailu, nenge otest yoye, ndaa ya lungama nokulunduluka kwashona',
          'Tala kodi ya ku kuta. Ndaa ya lesha, ya lundulula, nokupana patch ya nawa',
          'Tala stack trace nenge ekoto loye. Ndaa lesha efailu, ya longa otest, nokupana omalyalo',
          'Longa oshike upelele, omukulu. Branch yoye ya lundululwa, omalunduluko ga nyanyukwa',
          'Oshikalo shimwe sha longwa osha simana. Ndaa lesha, ndaa lundulula, ndaa commit - nokulya history yoye ya nawa'
        ]
      },
      surfer: {
        headlines: [
          'Yee mwaana, oshike task?',
          'Waves ta londa, okwa hamba okukoda',
          'Kuhamba ten ku prompt',
          'Ndeke ku help, bro',
          'Tide yenda, cursor yenda'
        ],
        bodies: [
          'Teka file, bug, stack trace - Ndeke ku ride. Diff yenda, test yenda, no wipeouts.',
          'Paste repo path or bug yenda. Teka, fix, paddle out. Easy.',
          'Tell me vibe: feature, refactor, hotfix. Ndeke run tests, ship patch, keep mellow, brah.',
          'Bug yenda? Typo yenda? Rewrite yenda? Just point. Ndeke handle code; you chill with rad commits.',
          'Name task, we off. Ndeke read, edit, test, commit smoother than dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Class yenda.',
          'Tenda yenda?',
          'Ready ku walk you through it',
          'Bring me question',
          'Natu tameke noinima yokutameka'
        ],
        bodies: [
          'Tiiwila ku yenda, kenda, kana kenda. Nde ndikila ndikila, ndikila ndikila, ndikila ndikila, ndikila ndikila.',
          'Tiiwila kenda, kenda, kana kenda. Nde ndikila ndikila, ndikila ndikila.',
          'Tiiwila kenda. Nde ndikila ndikila, ndikila ndikila, ndikila ndikila.',
          'Tiiwila kenda, ndikila ndikila, ndikila ndikila, ndikila ndikila.',
          'Tiiwila kenda kana kenda. Nde ndikila ndikila, ndikila ndikila, ndikila ndikila.'
        ]
      },
      technical: {
        headlines: [
          'Shell ya tula. Okulila omalondweloko.',
          'Agent loop ya lala',
          'Okulila okutumwa',
          'Stdin ya puluka',
          'Ovanu ya longithwa'
        ],
        bodies: [
          'Paa oupala wa repo, ekutest okwa fela, nenge stack trace. Ovanu: fs, git, exec, search, patch, http.',
          'Tuma omalondweloko okukutula ovanu. Okutulula okulongwa kofailu dhonene, okutesta, git ops, nokukula koweb.',
          'Ingela kazi. Nitakuandaa, nikawita zana, nikathibitisha matokeo. Logi zinatokea ndani; tofauti zinarudi kabla ya kutekeleza.',
          'Inakubali lugha ya asili au maagizo yaliyo sanifu. Mtiririko wa kawaida: soma -> mpango -> mabadiliko -> jaribio -> ripoti.',
          'Mfaili, terminali, git, kivinjari, utafutaji. Eleza mabadiliko; ninarudisha tofauti na matokeo ya jaribio.'
        ]
      },
      uwu: {
        headlines: [
          'uwu tayari kusaidia!',
          'openamer-san inasubiri',
          '*sauti ndogo za kibodi*',
          'tuko kurekebisha vitu pamoja!',
          'inatarajia amri yako!'
        ],
        bodies: [
          'bandika faili yenye makosa au goaw~ nitakuandika, kurekebisha, na kutathibitisha, na alama ndogo ndogo kwenye tofauti owo',
          'tuma kazi, bila kujali jinsi ndogo~ ninakuhakikishia majaribio safi na marekebisho, nyuu~',
          'tupa ujumbe wako hapa! nitapata kipengele, nikarekebisha, na kuleta seti ya jaribio yenye furaha nyuma yangu owo',
          'nipe njia ya repo au bug na nitahusika nayo uwu. gwara kwa code mbaya, mwema kwa wewe~',
          "ndi pu na okutesta, okulongela ofailu, nokupula PR dho 'pwease-wook'. lombwela fwend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Olye hatu tula po nale?',
        'Olye li moshindji lyoye?',
        'OpenAmer oye na okutala shike?',
        'Hatu tula po peni?',
        'Olye na okutalwa?'
      ],
      bodies: [
        'Tuma bug, branch, plan, nenge eyandjilo. Otandi tala repo nokutula po ekutula kwokulonga.',
        'Tula po code, omupulo, nenge omuthalo okwa kwata. Otandi tala peni nale sheshi tandi longitha.',
        'Tuma ekutula, oupala okwa fela, nenge plan ya tula po. Otandi kwatha okutula po ekutula.',
        'Tula po oshikula, goal, nenge ofailu. Otandi tala peni nale nokutula po ekutula kwokulonga.',
        'Tuma omalondweloko oye na. Otandi kwatha okutula po plan nenge okulongitha.'
      ]
    },
    personaMode: {
      headlines: [
        'Omode ${label} owa tula. Otwa longitha shike?',
        'OpenAmer ${label} oye na okutala shike?',
        'Omode ${label} owa londa.',
        'OpenAmer ${label} oye na okulongela shike?',
        'Hatu tula po peni?'
      ],
      bodies: [
        'Tuma ekutula, ofailu, nenge eyandjilo. Otandi longitha omwenyo oye wa tula po nokutula po ekutula murepo ndjika.',
        'Tula po omalondweloko nenge omuthalo okwa kwata. Otandi longitha omwenyo oye wa tula po.',
        'Tuma oshikula, ofailu, nenge eyandjilo. Otandi longitha omwenyo oye wa tula po.',
        'Tula po ekutula peni. Otandi longitha repo ndjika.',
        'Paa omalondweloko nokutandi hula moshindji ly${label}.'
      ]
    }
  },
  menu: {
    file: 'Efayilo',
    view: 'Tala',
    agent: 'Omukwafeli',
    help: 'Ekwafo',
    newSession: 'Oshirongo shipe',
    settings: 'Omapangululo',
    sidebar: 'Ombaala yokuma',
    fileBrowser: 'Okutala omayefayilo',
    layoutEditor: 'Omuhandjiki gwomapangulo',
    skills: 'Omaunongo',
    cron: 'Iilonga yokufimbwa',
    profiles: 'Omikalo',
    agents: 'Aayakuli',
    artifacts: 'Oinima ya shitwa',
    keybinds: 'Iikwafo yokukandeka',
    about: 'Kombada ya OpenAmer',
    search: 'Konga',
    language: 'Elaka',
    theme: 'Omukalo',
    themeLight: 'Uuyelele',
    themeDark: 'Omilema',
    themeSystem: 'Ehangano'
  }
})
