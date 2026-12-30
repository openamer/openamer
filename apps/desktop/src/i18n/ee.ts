import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ee — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ee = defineLocale({
  common: {
    apply: 'Wɔe',
    back: 'Megbe',
    save: 'Dzra ɖo',
    saving: 'Dzra ɖo wɔm…',
    cancel: 'Te ɖe eŋu',
    change: 'Trɔ',
    choose: 'Tia',
    clear: 'Klɔ',
    close: 'Tu',
    collapse: 'Bɔbɔ',
    confirm: 'Ɖo kpe',
    connect: 'Ɖo ka',
    connecting: 'Ɖo ka wɔm…',
    continue: 'Yi edzi',
    copied: 'Wokɔpi',
    copy: 'Kɔpi',
    copyFailed: 'Kɔpi do kpo nu',
    delete: 'Tutu',
    docs: 'Agbalẽwo',
    done: 'Vɔ',
    error: 'Vodada',
    expand: 'Keke',
    failed: 'Dokpo',
    formatJson: 'Wɔ JSON ɖoɖo',
    free: 'Ʋasi',
    loading: 'Ele dzadzam…',
    notSet: 'Womeɖo o',
    refresh: 'Gbugbɔ ŋu',
    remove: 'Ɖe ɖa',
    replace: 'Ɖɔli',
    retry: 'Gbugbɔ te',
    run: 'Wɔ',
    send: 'Ɖo ɖa',
    set: 'Ɖo',
    skip: 'Ƒo to',
    update: 'Wɔ yɔyɔ',
    on: 'Ʋu',
    off: 'Tsi',
    tryHint: term => `Prueba “${term}”`
  },
  fileMenu: {
    revealFileManager: 'Ʋu folda si me e le',
    revealInSidebar: 'Fia le filetree me',
    copyPath: 'Kɔpi mɔ',
    copyRelativePath: 'Kɔpi mɔ si sɔ gbɔ',
    rename: 'Trɔ ŋkɔ…',
    delete: 'Tutu',
    renameTitle: 'Trɔ ŋkɔ',
    renameLabel: 'Ŋkɔ yeye',
    deleteBody: 'Woawɔe yi Trash — àte ŋu atrɔe tso afima.',
    pathCopied: 'Wokɔpi mɔ',
    revealFinder: 'Fia le Finder me',
    revealExplorer: 'Fia le File Explorer me',
    deleteTitle: name => `Eliminar ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop sɔ gbɔ',
    steps: {
      connectingGateway: 'Le kadodo wɔm kple live desktop gateway',
      loadingSettings: 'Le OpenAmer ƒe ɖoɖowo lɔm',
      loadingSessions: 'Le session yeyeawo lɔm',
      startingDesktopConnection: 'Le desktop kadodo gɔme dɔm',
      startingOpenAmerDesktop: 'Le OpenAmer Desktop gɔme dɔm…'
    },
    errors: {
      backgroundExited: 'OpenAmer ƒe background process do go.',
      backgroundExitedDuringStartup: 'OpenAmer ƒe background process do go le gɔmedzedze me.',
      backendStopped: 'Backend tɔ',
      desktopBootFailed: 'Desktop boot kpo',
      gatewayConnectionLost: 'Kadodo ɖe gateway ŋu bu',
      gatewaySignInRequired: 'Gateway ŋkɔ nyiŋi hiã',
      ipcBridgeUnavailable: 'Desktop IPC bridge meli o.'
    },
    failure: {
      signInIncompleteTitle: 'Ŋuɖeɖe eme medzɔ o',
      signInIncompleteMessage: 'Login fesu la tu do ŋgɔ na ŋuɖeɖe eme wu enu.',
      signInFailed: 'Ŋuɖeɖe eme medze o',
      signInToRemoteGateway: 'Ŋu ɖe eme le ʋɔtru didi',
      identityProvider: 'wò ŋkɔɖefiaƒe',
      title: 'OpenAmer mate ŋu adze egɔme o',
      description:
        'Background gateway medze o. Te ɖe ɖɔɖɔɖo ƒe afɔɖeɖewo dometɔ ɖeka ŋu le ete. Nane le afi sia matutu wò nuƒoƒowo alo ɖoɖowo o.',
      remoteTitle: 'Adzɔme gateway ŋkɔ nyiŋi hiã',
      remoteDescription:
        'Wò adzɔme gateway ƒe ɣeyiɣi nu. Gbugbɔ ŋkɔ nyi nàgbɔ kadodo. Nane le afi sia matutu wò nuƒoƒowo alo ɖoɖowo o.',
      retry: 'Gbugbɔ te',
      repairInstall: 'Ɖɔɖɔɖo tsɔtsɔ ɖo',
      useLocalGateway: 'Zã ƒome gateway',
      gatewaySettings: 'Gateway ɖoɖowo',
      back: 'Trɔ yi',
      openLogs: 'Ʋu logs',
      repairHint: 'Ɖɔɖɔɖo gbugbɔ wɔa install eye ate ŋu axɔ aɖabaƒoƒo ʋɛ aɖewo le mɔ̃ yeye dzi.',
      signOutAndSignIn: 'Do go & ŋkɔ nyi',
      remoteFailureHint: 'Kpɔ gateway URL kple ŋkɔ nyiŋi le Gateway ɖoɖowo me, alo trɔ yi ƒome gateway dzi.',
      hideRecentLogs: 'Ɣla logs yeyeawo',
      showRecentLogs: 'Fia logs yeyeawo',
      signedInTitle: 'Ŋkɔ nyi',
      signedInMessage: 'Gbugbɔ fo kadodo ɖe adzɔme gateway ŋu…',
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend incluido.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Error de arranque de escritorio: ${message}`
  },
  notifications: {
    region: 'Nyatakakawo',
    hide: 'Ɣla',
    show: 'Fia',
    clearAll: 'Tutu nuwo katã',
    dismiss: 'Ƒu nyatakaka ɖa',
    details: 'Nya ɖoɖowo',
    copyDetail: 'Kɔpi nya ɖoɖo',
    copyDetailFailed: 'Mate ŋu akɔpi nyatakaka ƒe nya ɖoɖo o',
    backendOutOfDateTitle: 'Megbeŋgɔ xoxo',
    backendOutOfDateMessage:
      'Wò OpenAmer megbeŋgɔ xoxo wu desktop tutu sia eye mate ŋu awɔ dɔ nyuie o. Wɔ eŋu yeyee be woasɔ ɖo.',
    installMethodUnsupportedTitle: 'Install mɔ si womekpena ɖo o',
    updateOpenAmer: 'Wɔ OpenAmer yeye',
    updateReadyTitle: 'Yeyee sɔ',
    seeWhatsNew: 'Kpɔ nu yeyewo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT hiã ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs gbe API safui la (401).',
      gatewayAuthFailed: 'Gateway ƒe ŋkɔnya ɖoɖo do kpoo — kpɔ API_SERVER_KEY.',
      methodNotAllowed: 'Desktop megbe gbe biabia ma (405 Method Not Allowed). Gbugbɔ OpenAmer Desktop dze.',
      microphonePermission: 'Wogbe microphone ƒe mɔɖeɖe.',
      openaiRejectedApiKey: 'OpenAI gbe API safui la.',
      openaiTtsNeedsKey: 'OpenAI TTS hiã VOICE_TOOLS_OPENAI_KEY alo OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Ðo nuƒoƒo-ŋɔŋlɔ ɖoɖo nàtsɔ gbe mode.',
      couldNotStartSession: 'Mate ŋu adze gbeƒoƒo ƒe ɣeyiɣi gɔme o.',
      microphoneAccessDenied: 'Wogbe microphone ƒe mɔ.',
      microphoneConstraintsUnsupported: 'Mɔ̃ sia mesea microphone ƒe ɖoɖo o.',
      microphoneFailed: 'Microphone do kpoo.',
      microphoneInUse: 'App bubu le microphone zazãm xoxo.',
      microphonePermissionDenied: 'Wogbe microphone ƒe mɔɖeɖe.',
      microphoneStartFailed: 'Mate ŋu adze microphone ƒe nuŋlɔɖi gɔme o.',
      microphoneUnsupported: 'Runtime sia mesea microphone ƒe nuŋlɔɖi o.',
      noMicrophone: 'Womekpɔ microphone aɖeke o.',
      noSpeechDetected: 'Womekpɔ nuƒo aɖeke o.',
      playbackFailed: 'Gbe ƒe feƒeɖu do kpoo.',
      recordingFailed: 'Gbe ƒe nuŋlɔɖi do kpoo.',
      transcriptionFailed: 'Gbe ƒe nuŋlɔɖiɖe do kpoo.',
      transcriptionUnavailable: 'Gbe ŋu nuŋɔŋlɔ menɔ anyi haɖe o.',
      tryRecordingAgain: 'Ɖo gbe ake.',
      unavailable: 'Gbe menɔ anyi o'
    },
    native: {
      approvalTitle: 'Wohiã lɔ̃ɖeɖe',
      approveAction: 'Lɔ̃ ɖe edzi',
      rejectAction: 'Gbe',
      inputTitle: 'Wohiã nuŋɔŋlɔ',
      inputBody: 'OpenAmer le ŋku lɔm ɖe ŋuwò.',
      turnDoneTitle: 'OpenAmer wu enu',
      turnDoneBody: 'Ŋuɖoɖoa sɔ gbɔ.',
      turnErrorTitle: 'Zɔzɔa kuna',
      backgroundDoneTitle: 'Dɔ si le megbe wu enu',
      backgroundFailedTitle: 'Dɔ si le megbe kuna',
      creditsTitle: 'Kɔredi'
    },
    more: count => `${count} rohkem ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} uus muudatus${count === 1 ? '' : 's'} saadaval.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kɔredi vɔ',
    fallbackMessage: 'Wò akɔnti me kɔredi vɔ. Tsɔ kɔredi nàyi edzi.',
    openBilling: 'Ʋu gaŋɔɖɔɖo',
    addCredits: 'Tsɔ kɔredi',
    dismiss: 'Ɖe e ɖa',
    titleProvider: provider => `Sin créditos — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Ɣla laƒe',
    showSidebar: 'Fia axa ƒe akpa',
    search: 'Di',
    searchTitle: 'Di kpekpewo, nukpɔkpɔwo kple dɔwɔwɔwo',
    swapSidebarSides: 'Ɖɔli axa ƒe akpawo',
    swapSidebarSidesTitle: 'Ɖɔli kpekpewo kple fael dzikpɔla ƒe akpawo',
    hideRightSidebar: 'Ɣla ɖusime axa ƒe akpa',
    showRightSidebar: 'Fia ɖusime axa ƒe akpa',
    muteHaptics: 'Tsi asi ƒe nɔnɔme',
    unmuteHaptics: 'Ɖe asi ƒe nɔnɔme ɖe go',
    openSettings: 'ʋu ɖoɖowo',
    openStarmap: 'ʋu ŋkuɖodzinu nɔnɔmetata',
    openKeybinds: 'Klaviatu ƒe mɔkpuiewo',
    layoutEditor: 'Ɖoɖo ɖoɖowɔla',
    layoutEditorTitle: 'Didimbɔ olɔm — ⌘-click di reset didimbɔ',
    minimize: 'Ƒo sue',
    maximize: 'Ƒo gã',
    closeWindow: 'Tu'
  },
  keybinds: {
    title: 'Klaviatu ƒe mɔkpuiewo',
    search: 'Di mɔkpuiewo…',
    rebind: 'Gbugbɔ ka',
    reset: 'Gbugbɔ ɖo gbãtɔ',
    resetAll: 'Gbugbɔ ɖo katã',
    pressKey: 'Te kɔsɔ aɖe…',
    set: 'Ðo',
    categories: {
      composer: 'Nuŋlɔƒe',
      profiles: 'Profailwo',
      session: 'Ðoɖo',
      navigation: 'Mɔzɔzɔ',
      view: 'Nukpɔkpɔ'
    },
    actions: {
      'keybinds.openPanel': 'Ʋu klaviatɔ mɔ kpuiwo',
      'nav.commandPalette': 'Ʋu ɖoɖo palɛt',
      'nav.commandCenter': 'Ʋu ɖoɖo titina',
      'nav.settings': 'Ʋu ɖoɖowo',
      'nav.profiles': 'Ʋu profailwo',
      'nav.skills': 'Ʋu dɔwɔnunyawo',
      'nav.messaging': 'Ʋu duɖiɖiwo',
      'nav.artifacts': 'Ʋu nuwɔwɔwo',
      'nav.cron': 'Ʋu ɖoɖo dɔwo',
      'nav.agents': 'Ʋu dɔwɔlawo',
      'session.new': 'Ðoɖo yeye',
      'session.newTab': 'Ðoɖo yeye tab',
      'session.newWindow': 'Fesre yeye',
      'session.next': 'Ðoɖo si kplɔe ɖo',
      'session.prev': 'Sesion si va do',
      'session.slot.1': 'Trɔ yi sesion yeyea 1',
      'session.slot.2': 'Trɔ yi sesion yeyea 2',
      'session.slot.3': 'Trɔ yi sesion yeyea 3',
      'session.slot.4': 'Trɔ yi sesion yeyea 4',
      'session.slot.5': 'Trɔ yi sesion yeyea 5',
      'session.slot.6': 'Trɔ yi sesion yeyea 6',
      'session.slot.7': 'Trɔ yi sesion yeyea 7',
      'session.slot.8': 'Trɔ yi sesion yeyea 8',
      'session.slot.9': 'Trɔ yi sesion yeyea 9',
      'session.focusSearch': 'Di sesionwo',
      'session.togglePin': 'Klã / ɖe klã sesion fifia',
      'workspace.newWorktree': 'Dɔti yeye',
      'composer.focus': 'Ɖo ŋku ɖe nuŋlɔla ŋu',
      'composer.modelPicker': 'Ʋu mɔdel tiatia',
      'composer.voice': 'Dze / tsi gbe nuƒoƒo',
      'view.toggleSidebar': 'Ʋu / ƒu sesion axa',
      'view.toggleRightSidebar': 'Ʋu / ƒu fael brɔsa',
      'view.toggleReview': 'Ʋu / ƒu kpɔkpɔ axa',
      'view.showFiles': 'Fia fael brɔsa',
      'view.showTerminal': 'Terminal ɖe ɖa/ɣla',
      'view.newTerminal': 'Terminal yeye',
      'view.nextTerminal': 'Terminal si kplɔe ɖo',
      'view.prevTerminal': 'Terminal si do ŋgɔ',
      'view.closeTerminal': 'Xe terminal',
      'view.terminalSelection': 'Ɖo terminal ƒe tiatia ɖe composer',
      'view.closeTab': 'Xe tab',
      'view.reopenTab': 'Gbugbɔ ʋu tab si woxe',
      'view.flipPanes': 'Trɔ sidebar ƒe akpawo',
      'appearance.toggleMode': 'Trɔ kekeli / viviti',
      'profile.default': 'Trɔ yi profile gbãtɔ',
      'profile.switch.1': 'Trɔ yi profile 1',
      'profile.switch.2': 'Trɔ yi profile 2',
      'profile.switch.3': 'Trɔ yi profile 3',
      'profile.switch.4': 'Trɔ yi profile 4',
      'profile.switch.5': 'Trɔ yi profile 5',
      'profile.switch.6': 'Trɔ yi profile 6',
      'profile.switch.7': 'Trɔ yi profile 7',
      'profile.switch.8': 'Trɔ yi profile 8',
      'profile.switch.9': 'Trɔ yi profile 9',
      'profile.switch.10': 'Trɔ yi profail 10',
      'profile.switch.11': 'Trɔ yi profail 11',
      'profile.switch.12': 'Trɔ yi profail 12',
      'profile.switch.13': 'Trɔ yi profail 13',
      'profile.switch.14': 'Trɔ yi profail 14',
      'profile.switch.15': 'Trɔ yi profail 15',
      'profile.switch.16': 'Trɔ yi profail 16',
      'profile.switch.17': 'Trɔ yi profail 17',
      'profile.switch.18': 'Trɔ yi profail 18',
      'profile.next': 'Profail si kplɔe ɖo',
      'profile.prev': 'Profail si do ŋgɔ',
      'profile.toggleAll': 'Trɔ profail katã ƒe nukpɔkpɔ',
      'profile.create': 'Wɔ profail',
      'composer.send': 'Ɖo gbeɖeɖe ɖa',
      'composer.newline': 'De fli yeye eme',
      'composer.steer': 'Ɖu mɔ na turn si le yiyim',
      'composer.queue': 'Ɖo gbeɖeɖe ɖe ɖoɖo me',
      'composer.sendQueued': 'Ɖo turn si kplɔe ɖo le ɖoɖo me ɖa',
      'composer.mention': 'Ɖo nu tso faili, folda, URL ŋu',
      'composer.slash': 'Slash sedede palette',
      'composer.help': 'Kpekpeɖeŋu kabakaba',
      'composer.history': 'Trɔ popover / ŋgɔgbeŋɔŋlɔ',
      'composer.cancel': 'Tu popover · tɔtɔ du'
    },
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  language: {
    label: 'Gbe',
    description: 'Tia gbe na kɔmpiuta ƒe nɔnɔme.',
    saving: 'Ɖo gbe ɖo…',
    saveError: 'Gbe yeyee mewɔ nu o',
    switchTo: 'Trɔ gbe',
    searchPlaceholder: 'Di gbewo…',
    noResults: 'Mekpɔ gbe aɖeke o'
  },
  settings: {
    closeSettings: 'Tu ɖoɖowo',
    exportConfig: 'Ɖe ɖoɖo go',
    importConfig: 'Xɔ ɖoɖo ɖe eme',
    resetToDefaults: 'Trɔ yi nɔnɔme gbãtɔ dzi',
    resetConfirm: 'Trɔ ɖoɖo katã yi OpenAmer ƒe nɔnɔme gbãtɔ dzi?',
    exportFailed: 'Ɖe go mewɔ nu o',
    resetFailed: 'Trɔtrɔ mewɔ nu o',
    nav: {
      providers: 'Nuzɔlawo',
      providerAccounts: 'Akɔntiwo',
      providerApiKeys: 'API safuiwo',
      providerCustomEndpoints: 'Endpoint wòtɔxɛwo',
      gateway: 'Ʋɔtru',
      apiKeys: 'Dɔwɔnuwo kple Safiwo',
      keybinds: 'Klaviatu ƒe mɔkpuiwo',
      keysTools: 'Dɔwɔnuwo',
      keysSettings: 'Ƒoɖoɖowo',
      archivedChats: 'Nuƒoƒo siwo wokɔ ɖe ɖo',
      about: 'Nya tso eŋu',
      billing: 'Fexlẽ',
      notifications: 'Nyatakakawo',
      plugins: 'Pluginwo',
      mcp: 'MCP',
      groups: {
        chat: 'Dzeɖoƒe & ŋuɖoɖowo',
        connect: 'Mɔnukpɔkpɔ & safuiwo',
        behavior: 'Nunɔnɔ',
        surface: 'Nukpɔƒe',
        system: 'Ɖoɖo'
      },
      appearanceViews: {
        display: 'Nukpɔkpɔ',
        language: 'Gbe',
        pet: 'Hati',
        theme: 'Dzedzeme'
      },
      modelViews: {
        main: 'Model kpɔtɔ',
        fallback: 'Model ɣekuɖiɖiwo',
        auxiliary: 'Model kpeɖeŋuwo',
        subagents: 'Agent suewo',
        moa: 'Agentwo ƒe tsakatsa'
      }
    },
    plugins: {
      title: 'Desktop pluginwo',
      blurb:
        'UI ƒe kpekpeɖeŋu siwo wokɔ ɖe app sia me — wokplɔ wo ɖe build la me, alo wotsɔ wo de desktop-plugins folder me (tsɔ kpe ɖe siwo OpenAmer ŋlɔ ŋu). Ne wotɔ eɖe asi le plugin ŋu la, eɖea plugin la ɖa enumake eye wòanɔ anyi le restartwo megbe.',
      openFolder: 'Ƒo pluginwo ƒe folder',
      rescan: 'Gadzro eŋu',
      reveal: 'Fia le faelwo ƒe dɔdzikpɔla me',
      enable: 'Ʋu eɖe',
      disable: 'Tɔ eɖe asi',
      failed: 'do kpo nu',
      empty: 'Womeɖo kɔmpiuta dzi plugin aɖeke haɖe o.',
      kinds: {
        bundled: 'Woƒo ɖekae',
        disk: 'Le diski dzi',
        runtime: 'Wɔwɔ ɣeyiɣi'
      },
      count: n => `${n} paigaldatud`,
      manage: 'Kpɔtɔ agent plugin-wo'
    },
    notifications: {
      title: 'Nyatakakawo',
      intro:
        'Kɔmpiuta dzi nyatakaka ŋutɔŋutɔwo, siwo vɔ tso app me toast ŋu. Esiawo le ɔfɔ ŋutɔ dzi — kɔmpiuta ɖe sia ɖe léa eƒe ɖoɖowo ɖe eŋu.',
      enableAll: 'Da nyatakakawo dɔ',
      enableAllDesc: 'Ʋuɖɔɖɔ gã. Tsi e ɖe be nyatakakawo katã siwo le ete la nɔ ɖiɖi.',
      focusedHint: 'Wuwu nyatakakawo wɔa dɔ ne OpenAmer le megbe ko.',
      kinds: {
        approval: {
          label: 'Ŋuɖoɖo hiã',
          description: 'Se aɖe le lalam be nàŋu ɖo alo nàgbe e.'
        },
        input: {
          label: 'Nuŋlɔɖi hiã',
          description: 'OpenAmer bia nya aɖe alo ehiã nyatakaka ɣaɣla alo nu ɣaɣla.'
        },
        turnDone: {
          label: 'Ŋuɖoɖo le asi',
          description: 'Go aɖe vɔ esime OpenAmer nɔ megbe.'
        },
        turnError: {
          label: 'Go kpo nu',
          description: 'Go aɖe vɔ kple vodada.'
        },
        backgroundDone: {
          label: 'Megbe dɔ vɔ',
          description: 'Terminal se si woɖo ɖe megbe la vɔ.'
        },
        credits: {
          label: 'Kredi nyatakakawo',
          description: 'Krediti ƒe mɔnu wotɔtɔ alo wogbugbɔe.'
        }
      },
      test: 'Ɖo dodokpɔ ƒe nyatakaka ɖa',
      testTitle: 'OpenAmer',
      testBody: 'Nyatakakawo le dɔ wɔm.',
      testSent: 'Wodo dodokpɔ ɖa. Ne naneke medze o, kpɔ wò OS ƒe nyatakaka mɔɖeɖewo kple Focus/Do Not Disturb.',
      testUnsupported: 'Sistem sia mekpena ɖe native nyatakakawo ŋu o.',
      completionSoundTitle: 'Nuwuwu ƒe gbe',
      completionSoundDesc: 'Eƒea gbe ne dɔwɔla ƒe zi wu enu. Tia preset aɖe eye nàkpɔe le afi sia.',
      completionSoundPreview: 'Kpɔe'
    },
    sections: {
      chat: 'Nuƒoƒo',
      appearance: 'Dzedzeme',
      workspace: 'Dɔwɔƒe',
      safety: 'Dzɔdzɔe',
      memory: 'Susu & Nɔnɔme',
      voice: 'Gbe',
      advanced: 'Kpɔtɔ',
      model: 'model'
    },
    searchPlaceholder: {
      about: 'Tso OpenAmer Desktop ŋu',
      config: 'Di nɔnɔmetɔwo...',
      gateway: 'Gateway ƒe kadodo...',
      keys: 'Di API safuiwo...',
      mcp: 'Di MCP serverwo...',
      sessions: 'Di session siwo woxɔ ɖo...'
    },
    modeOptions: {
      light: {
        label: 'Kekeli',
        description: 'Desktop ƒe tame kekeliwo'
      },
      dark: {
        label: 'Viviti',
        description: 'Dɔwɔƒe si me kekeli medze o'
      },
      system: {
        label: 'Sistɛm',
        description: 'Dze OS ƒe nɔnɔme yome'
      }
    },
    appearance: {
      title: 'Nɔnɔme',
      intro:
        'Desktɔp ɖeko ƒe nɔnɔme ɖoɖo woe. Mode ɖu kekeli dzi; nɔnɔme ɖu amadede palette kple chat tame ƒe nɔnɔme dzi.',
      colorMode: 'Amadede Mode',
      colorModeDesc: 'Tia mode tsi alo na OpenAmer nalɔ̃ wò sistɛm ƒe ɖoɖo.',
      toolViewTitle: 'Tool Call ƒe Fiafia',
      toolViewDesc: 'Product ɣla tool payload gbagbe; Technical fia input/output blibo.',
      uiScaleTitle: 'UI ƒe agbɔsɔsɔ',
      translucencyTitle: 'Fesre ƒe kekeli toto',
      translucencyDesc: 'Kpɔ wò desktop le fesre blibo la me. macOS kple Windows ɖeko.',
      backdropTitle: 'Chat ƒe megbe',
      backdropDesc: 'Nyuƒoƒo la megbe legba ƒe nɔnɔme ɖeɖe.',
      embedsTitle: 'Nu siwo woŋlɔ ɖe eme',
      embedsDesc:
        'Nukpɔkpɔ nyuiwo tso ƒuƒoƒo bubuwo (YouTube, X, …) gbɔ. Bia fia teƒe si woatsɔ ɖo ɖe eme va seɖoƒe si nèɖe mɔ na ɖe sia ɖe; Ɣesiaɣi tsɔa wo dea eme ɖokui si; Tutu kea kaɖiwo ko.',
      embedsAsk: 'Bia',
      embedsAlways: 'Ɣesiaɣi',
      embedsOff: 'Tutu',
      product: 'Nuwo',
      productDesc: 'Dɔwɔnu ƒe dɔwɔwɔ si sɔ na amegbetɔ kple nyatakaka kpuiwo.',
      technical: 'Teknikal',
      technicalDesc: 'Ɖo dɔwɔnu ƒe args/results gbãtɔ kple nyatakaka suesuewo ɖe eme.',
      themeTitle: 'Nɔnɔme',
      themeDesc: 'Desktop palette ko. Wozãa mode si wotia la ɖe etame.',
      installTitle: 'Ɖo tso VS Code me',
      installDesc:
        'Lɔ Marketplace extension id (e.g. dracula-theme.theme-dracula) ɖe afi sia be nàtrɔ eƒe amadede nɔnɔme ɖe desktop palette me.',
      installButton: 'Ɖo',
      installing: 'Wole eɖom…',
      installError: 'Mate ŋu aɖo nɔnɔme ma o.',
      removeTheme: 'Ɖe nɔnɔme ɖa',
      importedBadge: 'Wotsɔe tso',
      pet: {
        title: 'Xɔlã',
        intro:
          'Xɔ petdex mascot si zɔna le dzedzeme, si le ʋuʋu le app tame eye wòxɔa nɔnɔme ɖe nu si OpenAmer wɔna ŋu — enɔa du ne dɔwɔnuwo le dɔ wɔm, edoa dzidzɔ ne eme kɔ, eye edoa ku ne vodada ɖu.',
        restartHint:
          'Petwo hiã restart kpui — app si le dɔ wɔm la dze egɔme hafi wòtsɔ nɔnɔme sia kpe ɖe eŋu. Do go le OpenAmer me eye nàgbugbɔ eʋu, emegbe nàgbugbɔ va afi sia.',
        on: 'Ʋu',
        off: 'Tɔ',
        scaleTitle: 'Lolo',
        scaleDesc: 'Trɔ lolo na mascot si le ʋuʋu la. Wɔa dɔ le afi sia afi enumake.',
        roamTitle: 'Zɔzɔ',
        roamDesc: 'Ɖe mɔ na pet la nàzɔ ɖe eɖokui si le fesre la me ne mele dɔ wɔm o.',
        chooseTitle: 'Tia pet aɖe',
        chooseDesc: 'Ne ètia ɖeka la, ewɔa eƒe install (ne ehiã) eye wòna wòdzɔa dɔ.',
        searchPlaceholder: 'Di petwo…',
        unreachable: 'Mate ŋu akpɔ petdex gallery o. Kpɔ wò kadodo ɖa eye nàgbugbɔ ʋu axa sia.',
        installedTag: 'Wodee ɖe eme',
        generatedTag: 'Wotɔe',
        deleteBody: 'Esia tsrɔ̃a pet la ɖaa — mate ŋu agbugbɔ ae ade eme o.',
        deleteConfirm: 'Tsrɔ̃',
        renameTitle: 'Trɔ pet ƒe ŋkɔ',
        renamePlaceholder: 'Nɔ ŋkɔ na wò pet',
        renameSave: 'Dzra',
        noneAvailable: 'Pet aɖeke mele anyi nàte ŋu aʋu ɖo fifia o.',
        turnOnFailed: 'Womate ŋu ʋu lãvi la o.',
        turnOffFailed: 'Womate ŋu tsi lãvi la o.',
        noMatch: query => `No hay mascotas que coincidan con "${query}".`,
        countCapped: (cap, total) => `Mostrando ${cap} de ${total}: escribe para filtrar.`,
        count: n => `${n} lemmikloom${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `Eliminar ${name}?`,
        rename: name => `Renombrar ${name}`,
        exportPet: name => `Ekspordi ${name}`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      embedsReset: (count: number) => `Nulli ${count} lubatud ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Guardado para el perfil ${profile}: cada perfil mantiene su propio tema.`,
      installPlaceholder: 'väljaandja.laiendus',
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neon green dzi dzi black — matrix terminal',
        ember: 'Warm crimson kple bronze — forge vibes',
        midnight: 'Deep blue-violet kple cool accents',
        mono: 'Clean grayscale — minimal kple focused',
        openamer: 'Glass neutrals kple OpenAmer blue accents',
        'openamer-2026': 'Greyvɔvɔ, dzesi si le didi me, pill composer — standard si ƒe 2026',
        slate: 'Slate blue si vɔvɔ — theme na developer-wo',
        'openamer-2027': 'Wɔti kɔva ɖoɖo, obsidian viviti, dzesi blɔ ɖeka — 2027 ƒe dzidzenu'
      },
      themeSearchPlaceholder: 'Lolo wò theme-wo alo VS Code Marketplace…',
      themeMarketplaceTag: 'Efɔ nu tso VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Kɔmpiuta dzi',
      versionUnavailable: 'Ʋɔɖɛ meli o',
      updates: 'Yeyeyiwo',
      checkNow: 'Kpɔ fifia',
      checking: 'Ele kpɔm…',
      seeWhatsNew: 'Kpɔ nu yeyewo',
      updateNow: 'Yeyee fifia',
      releaseNotes: 'Yeyeyi ŋu nyawo',
      onLatest: 'Le ʋɔɖɛ yeyetɔ la dzi.',
      installing: 'Yeyeyi aɖe le tsɔtsɔm ɖe mɔ̃ la dzi.',
      cantUpdate: 'Womate ŋu awɔ mɔ̃ sia yeyee tso app la me o.',
      cantReach: 'Míete ŋu ɖo yeyeyi server la o.',
      tapCheck: 'Zi "Kpɔ fifia" dzi be nàkpɔ yeyeyiwo.',
      justNowSuffix: '· fifia',
      automaticUpdates: 'Ɖokuiwɔwɔ yeyeyiwo',
      automaticUpdatesDesc: 'OpenAmer kpɔa yeyeyiwo ɖokuiwɔwɔ le megbe, eye wònaa wò nya ne ɖeka sɔ.',
      never: 'gbeɖe',
      justNow: 'fifia',
      version: value => `Versioon ${value}`,
      updateReady: count =>
        `Hay una nueva actualización disponible (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `${count} min tagasi`,
      hoursAgo: count => `${count} tundi tagasi`,
      daysAgo: count => `${count} päeva tagasi`
    },
    config: {
      none: 'Naneke',
      noneParen: '(naneke)',
      builtinOnly: 'Si le eme ko',
      notSet: 'Womeɖoe o',
      commaSeparated: 'Nuŋlɔɖi siwo koma ma ɖe vovo',
      loading: 'Le OpenAmer ƒe ɖoɖo lɔm...',
      emptyTitle: 'Naneke mele ɖoɖo ŋu o',
      emptyDesc: 'Akpa sia me ɖoɖo siwo woate ŋu atrɔ meli o.',
      failedLoad: 'Womete ŋu lɔ ɖoɖowo o',
      autosaveFailed: 'Auto-dzraɖo dzo',
      imported: 'Woɖe ɖoɖo eme',
      invalidJson: 'Ɖoɖo JSON mesɔ o',
      keepAwakeTitle: 'Mèna kɔmpiuta nadɔ o',
      keepAwakeDesc:
        'Mèna mɔ̃ sia nadɔ o, ale be dɔ siwo zɔa ɣeyiɣi didi alo zã blibo la nakɔ edzi. Ɖiɖi ate ŋu aɖi ƒu ɖaa.'
    },
    credentials: {
      pasteKey: 'Te safui ɖe eme',
      optional: 'Mehiã o',
      enterValueFirst: 'Ŋlɔ nuŋlɔɖi aɖe gbã.',
      couldNotSave: 'Womete ŋu dzra ŋkɔnyenye ɖo o.',
      remove: 'Ɖe ɖa',
      getKey: 'Xɔ safui',
      saving: 'Ele ewlém',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: 'Ðaseɖiwo ŋu dɔwɔwɔwo',
      manageInKeys: 'Dzikpɔe le API Keys me',
      docs: 'Agbalẽwo',
      hideValue: 'Ɣla asixɔxɔ',
      revealValue: 'Fia asixɔxɔ',
      replace: 'Ðɔli',
      set: 'Ðo',
      clear: 'Klɔ',
      actionsFor: label => `Acciones para ${label}`
    },
    gateway: {
      loading: 'Ele gateway ɖoɖowo wlem...',
      unavailableTitle: 'Gateway ɖoɖowo meli o',
      unavailableDesc: 'Desktop IPC bridge mefia gateway ɖoɖowo o.',
      title: 'Gateway ƒe kadodo',
      envOverride: 'env ƒe tɔtrɔ',
      intro:
        'OpenAmer Desktop dzea eƒe local gateway dzi le ɖoɖo gbãtɔ nu. Zã remote gateway ne èdi be app sia nakpɔ OpenAmer backend si le dɔ wɔm xoxo le mɔ̃ bubu dzi alo le trusted proxy megbe la dzi. Tia profile le ete be nàna eƒe remote host.',
      appliesTo: 'Ewɔa dɔ ɖe',
      allProfiles: 'Profilewo katã',
      defaultConnection: 'Kadodo gbãtɔ na profile ɖe sia ɖe si me eƒe tɔtrɔ mele o.',
      envOverrideTitle: 'Environment variables le desktop session sia dzi kpɔm.',
      envOverrideDesc:
        'Ðe OPENAMER_DESKTOP_REMOTE_URL kple OPENAMER_DESKTOP_REMOTE_TOKEN ɖa be nàzã ɖoɖo si woxe ɖe anyi le ete la.',
      modeTitle: 'Kadodo ƒe nɔnɔme',
      localTitle: 'Afi sia tɔ ʋɔtru',
      localDesc:
        'Dze OpenAmer ƒe megbeƒe ame ŋutɔ tɔ gɔme le localhost dzi. Esia nye gbãtɔ eye wòwɔa dɔ le internet manɔmee.',
      inheritTitle: 'Zã ʋɔtru gbãtɔ',
      inheritDesc: 'Ðe profail sia ƒe tɔtrɔ ɖa eye nàzã kadodo gbãtɔ.',
      remoteTitle: 'Didime ʋɔtru',
      remoteDesc: 'Do desktop ƒe akpa sia kple OpenAmer megbeƒe si le didime.',
      remoteAuthHint:
        'ʋɔtru siwo wolé ɖe dzi zãna OAuth alo zãlaŋkɔ kple nyagbe; siwo ame ŋutɔ lé ɖe eƒe dzi ate ŋu azã session token.',
      cloudDesc:
        'Ge ɖe OpenAmer Cloud eme zi ɖeka eye nàtia le dɔwɔla siwo le wò akɔnta dzi — URL aɖeke meli be nàlɔe ɖe eme o.',
      cloudSignIn: 'Ge ɖe OpenAmer Cloud eme',
      cloudSignedIn: 'Ège ɖe OpenAmer Cloud eme',
      cloudNeedsSignIn: 'Ge ɖe OpenAmer Cloud eme be nàkpɔ dɔwɔla siwo le wò akɔnta dzi.',
      cloudSignedInDesc: 'Ège ɖe eme. Tia dɔwɔla aɖe le ete; session la atrɔ asi le eɖokui si.',
      cloudAgentsTitle: 'Wò dɔwɔlawo',
      cloudOrgPickerTitle: 'Tia habɔbɔ aɖe',
      cloudOrgSelect: 'Tia',
      cloudOrgChange: 'Trɔ habɔbɔ',
      cloudLoadingAgents: 'Wò dɔwɔlawo le lɔlɔ̃m…',
      signOut: 'Do go',
      authTitle: 'Kpeɖodzi',
      authSignedInPassword: 'Gateway sia zãnɔ ŋkɔ zãla kple yameŋu. Ège ɖe eme; session la gbugbɔna eɖokui edziedzi.',
      authSignedInOauth: 'Gateway sia zãnɔ OAuth. Ège ɖe eme; session la gbugbɔna eɖokui edziedzi.',
      authNeedsPassword: 'Gateway sia zãnɔ ŋkɔ zãla kple yameŋu. Ge ɖe eme be nàɖe mɔ na desktop app sia.',
      tokenTitle: 'Session tokin',
      tokenDesc:
        'Dashboard session tokin si wozãna na REST kple WebSocket mɔnu. Gblẽ ɖoƒe ɖe ŋu be nàlé tokin si woŋlɔ ɖo la ɖe asi.',
      savedToken: 'woŋlɔ ɖo',
      pasteSessionToken: 'Lã session tokin ɖe eme',
      testRemote: 'Dodokpɔ remote',
      saveForRestart: 'Ŋlɔ ɖo na gbugbɔgadze si gbɔna',
      saveAndReconnect: 'Ŋlɔ ɖo eye nàgadze kpo',
      diagnostics: 'Dodokpɔ',
      diagnosticsDesc: 'Ɖe desktop.log fia le wò file manager me — enyo ne gateway la medze dze o.',
      openLogs: 'Ʋu logs',
      incompleteTitle: 'Remote gateway mewɔ nu o',
      incompleteSignIn: 'Ŋlɔ remote URL eye nàge ɖe eme hafi atrɔ yi remote.',
      incompleteToken: 'Ŋlɔ remote URL kple session tokin hafi atrɔ yi remote.',
      incompleteSignInTest: 'Ŋlɔ remote URL eye nàge ɖe eme hafi adɔ dodokpɔ.',
      incompleteTokenTest: 'Ŋlɔ remote URL kple session tokin hafi adɔ dodokpɔ.',
      cloudNoAgents: {
        before: 'Womekpɔ dɔwɔla aɖeke le akɔnta sia dzi o. Wɔ ɖeka le',
        linkText: 'OpenAmer ʋɔtru',
        after: ', emegbe gbugbɔ ƒo ƒui.'
      },
      cloudRefresh: 'Ƒo ƒui',
      cloudConnect: 'Ku ɖe eŋu',
      cloudConnecting: 'Ele ku ɖe eŋu…',
      cloudDiscoverFailed: 'Womete ŋu atsɔ wò OpenAmer Cloud dɔwɔlawo va o',
      cloudConnectFailed: 'Womete ŋu aku ɖe dɔwɔla ma ŋu o',
      cloudSignInFailed: 'OpenAmer Cloud gege ɖe eme do kpo nu',
      cloudSignedOutTitle: 'Èdo go le OpenAmer Cloud me',
      cloudSignedOutMessage: 'Wotutu OpenAmer Cloud ƒe nuŋɔŋlɔwo ɖa.',
      cloudConnectedTitle: 'Eku ɖe eŋu',
      cloudConnectedPill: 'Eku ɖe eŋu',
      cloudAgentProvisioning: 'Ele ɖoɖo wɔm…',
      remoteUrlTitle: 'Adzɔge URL',
      remoteUrlDesc: 'Base URL na adzɔge dashboard ƒe megbe. Wokpɔa mɔ ƒe ŋgɔdzedzewo dzi, abe /openamer ene.',
      probing: 'Ele kpɔm ale si gateway sia xɔa ame ɖe eŋu…',
      probeError: 'Mate ŋu aɖo gateway sia gbɔ haɖe o. Kpɔ URL la ɖa — amexɔxɔ mɔnu la adze ne eɖo eŋu.',
      signedIn: 'Ège ɖe eme',
      signIn: 'Ge ɖe eme',
      enterUrlFirst: 'Ŋlɔ adzɔge URL gbã.',
      restartingTitle: 'Gateway kadodo gale gbugbɔ gɔme wɔm',
      savedTitle: 'Woxla Gateway ƒe ɖoɖowo ɖe anyi',
      restartingMessage: 'OpenAmer Desktop agbugbɔ aɖo kadodo to ɖoɖo siwo woxla ɖe anyi dzi — shell la anɔ ʋu.',
      savedMessage: 'Woxla ɖe anyi na gbugbɔ gɔme wɔwɔ si gbɔna.',
      reachableTitle: 'Woate ŋu aɖo adzɔge gateway ŋu',
      signedOutTitle: 'Wodo go',
      signedOutMessage: 'Wotutu adzɔge gateway ƒe session.',
      failedLoad: 'Gateway ƒe ɖoɖowo wɔ kpo le xɔxɔ me',
      signInFailed: 'Ge ɖe eme wɔ kpo',
      signOutFailed: 'Do go wɔ kpo',
      testFailed: 'Adzɔge gateway ƒe dodokpɔ wɔ kpo',
      applyFailed: 'Mate ŋu atsɔ gateway ƒe ɖoɖowo awɔ dɔ o',
      saveFailed: 'Mate ŋu axla gateway ƒe ɖoɖowo ɖe anyi o',
      sshTitle: 'Do kadodo to SSH dzi',
      sshDesc:
        'Wodze OpenAmer gɔme le adzɔge dzi to SSH dzi, eye wotɔe ɖe app sia me — naneke mele be nàdze egɔme alo nàɖe ɖokuiwò ɖe go o. Ebia SSH mɔnukpɔkpɔ si wɔa dɔ to safui dzi ɖe host la ŋu.',
      sshTrustHint: 'Woxɔ host safui gbãtɔ si woɖe fia la dzi se eye wokɔe ɖe anyi; tɔtrɔ siwo gbɔna aƒo kpo.',
      sshHostDesc: 'user@host, alo Host ƒe ŋkɔ tso ~/.ssh/config.',
      sshHostPick: 'Tia host aɖe…',
      sshHostPickDesc: 'Host ŋkɔ tso ~/.ssh/config me, alo Wò ŋutɔ tɔ be nàŋlɔ ɖeka.',
      sshHostCustom: 'Wò ŋutɔ tɔ (ŋlɔ asi me)…',
      sshUserTitle: 'Zãla',
      sshUserDesc: 'Mele nu o = ~/.ssh/config alo zãla si nèle fifia.',
      sshUserPlaceholder: 'tso ~/.ssh/config me',
      sshPortDesc: 'Mele nu o = 22 alo port le ~/.ssh/config me.',
      sshKeyTitle: 'Identity fael',
      sshKeyDesc: 'Private key ƒe mɔ. Mele nu o = ssh-agent alo ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer ƒe mɔ (mehiã o)',
      sshOpenAmerPathDesc: 'Mɔ blibo yi openamer binary le remote dzi. Mele nu o = dɔe ŋutɔ.',
      sshOpenAmerPathPlaceholder: 'dɔe ŋutɔ',
      sshTestConnection: 'Te SSH kpɔ',
      sshConnect: 'Ku ɖe eŋu',
      sshButtonsHint: 'Dzra ɖo awɔ dɔ le gɔmedzedze si gbɔna. Ku ɖe eŋu agadɔ go fifia.',
      sshIncompleteHost: 'Ŋlɔ SSH host hafi aku ɖe eŋu.',
      sshErrUnreachable: 'Mate ŋu aɖo host ma ŋu le SSH dzi o. Kpɔ host, port, kple wò network la ɖa.',
      sshErrAuth:
        'SSH ƒe ɖokuidzedo kuna. Tsɔ wò key la de ssh-agent me (ssh-add) alo ɖo IdentityFile ɖe ~/.ssh/config me — OpenAmer zãa ssh le non-interactive mɔnu dzi.',
      sshErrHostKey:
        'Host key la trɔ tso ƒe si nèku ɖe eŋu mamlea. Kpɔe ɖa be ele be enye nenema, ekema wɔ ssh-keygen -R <host> eye nàgadɔ go.',
      sshErrNotInstalled:
        'Womeɖo OpenAmer ɖe remote host la dzi o. Ɖo e ɖe afima (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) alo ɖo OpenAmer ƒe mɔ.',
      sshErrPlatform:
        'Womexɔ remote platform sia o. OpenAmer Desktop SSH mode tsɔa Linux, macOS kple Windows remote hostwo.',
      sshErrTimeout: 'SSH kadodo wu ɣeyiɣi. Host la mate ŋu akpɔe o alo eɖɔli.',
      sshErrUpdateRequired: 'Ɖo OpenAmer yeyee ɖe remote host dzi hafi azɔ Desktop SSH.',
      sshErrUnknown: 'SSH kadodo do kpo.',
      sshHostTitle: 'host',
      sshHostPickTitle: 'host',
      sshPortTitle: 'port',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elige 'Usar puerta de enlace predeterminada' para eliminar la anulación.`,
      cloudTitle: 'OpenAmer Kɔkɔ',
      cloudSignInTitle: 'OpenAmer Kɔkɔ',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Olek: ${status}`,
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authNeedsOauth: provider =>
        `Esta puerta de enlace utiliza OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      existingToken: value => `Token existente ${value}`,
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`
    },
    keys: {
      loading: 'API safuiwo kple ŋkumeɖeɖewo le xɔxɔm...',
      failedLoad: 'API safuiwo ƒe xɔxɔ do kpo.',
      empty: 'Nu aɖeke medze ɖoɖo ɖe ha sia me haɖe o.'
    },
    mcp: {
      loading: 'MCP serverwo le xɔxɔm...',
      failedLoad: 'MCP config ƒe xɔxɔ do kpo.',
      nameRequiredTitle: 'Ŋkɔ hiã.',
      nameRequiredMessage: 'Na MCP server sia config key.',
      objectRequired: 'Server config nanɔ JSON object.',
      invalidJson: 'MCP JSON mesɔ o.',
      saveFailed: 'Dzra ɖo do kpo.',
      removeFailed: 'Ɖeɖa do kpo.',
      gatewayUnavailableTitle: 'Gateway mele anyi o.',
      gatewayUnavailableMessage: 'Gakpɔ gateway ƒe kadodo hafi agaxɔ MCP.',
      reloadedTitle: 'Wogaxɔ MCP dɔwɔnuwo.',
      reloadedMessage: 'Dɔwɔnu schema yeyewo dzea dɔ ɖe go yeyewo dzi.',
      reloadFailed: 'MCP gbugbɔtsɔ do kuna',
      savedTitle: 'Wodzra MCP server ɖo',
      newServer: 'Server yeye',
      reload: 'Gbugbɔtsɔ MCP',
      reloading: 'Egbugbɔtsɔm...',
      emptyTitle: 'MCP server aɖeke mele o',
      emptyDesc: 'Tsɔ stdio alo HTTP server kpe ɖe eŋu be MCP dɔwɔnuwo naɖe go.',
      disabled: 'wotɔe ɖe',
      editServer: 'Trɔ server la',
      name: 'Ŋkɔ',
      remove: 'Ɖe ɖa',
      saveServer: 'Dzra server ɖo',
      test: 'Kpɔ kadodo',
      testing: 'Ekpɔm...',
      testFailed: 'Kadodo do kuna',
      tabServers: 'Serverwo',
      tabCatalog: 'Katalog',
      catalogLoading: 'MCP katalog le tsɔtsɔm...',
      catalogLoadFailed: 'MCP katalog tsɔtsɔ do kuna',
      catalogEmpty: 'Katalog ƒe nɔnɔme aɖeke meli o.',
      catalogInstalled: 'Wotsɔe ɖo',
      catalogEnabled: 'Wɔe ŋudɔ',
      catalogNeedsInstall: 'Ehiã tute',
      catalogInstall: 'Tsɔe ɖo',
      catalogInstalling: 'Wole e tsɔm ɖo...',
      catalogEnvRequired: 'Xe nɔnɔme siwo hiã me hafi atsɔe ɖo.',
      statusConnecting: 'Wole kadodo wɔm…',
      statusNeedsAuth: 'Ehiã dasesẽ',
      statusError: 'Vodada',
      statusOff: 'Tutu',
      allServers: 'Serverwo katã',
      authenticatedTitle: 'Dasesẽ wɔwɔ',
      waitingForBrowser: 'Wole lalam browser…',
      authenticate: 'Wɔ dasesẽ',
      unsavedConnect: 'Womedzrae ɖo o — dzra mcp.json ɖo be nàdo kadodo.',
      noOutput: 'Output aɖeke meli haɖe o.',
      savedMessage: name => `${name} kehtib pärast MCP uuesti laadimist.`,
      serverJson: 'Sɔvɔ JSON',
      testOk: count => `Ühendatud — ${count} tööriist${count === 1 ? '' : 's'} saadaval`,
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} lubatud — kehtib uutes seansides.`,
      serverDisabled: name => `${name} keelatud — kehtib uutes seansides.`,
      toggleFailed: name => `Error al alternar ${name}`,
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name} nõuab mandaati`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} lubatud`,
      authenticatedMessage: (server, count) => `${server}: ${count} tööriista`,
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`
    },
    model: {
      loading: 'Wole model ƒe ɖoɖo lɔm...',
      appliesDesc: 'Ewɔa dɔ ɖe ɖoɖo yeyewo ŋu. Zã model tiatia le nuŋlɔƒe me be nàtrɔ dzeɖoƒe si le dɔwɔm la enumake.',
      provider: 'Nutsɔla',
      model: 'Modɛl',
      applying: 'Wole etsɔm ɖe dɔwɔwɔ me...',
      defaultsLabel: 'Dzogbenyɔwo',
      reasoning: 'Nusɔsɔ',
      reasoningOff: 'Wui',
      defaultsFailed: 'Womexɔ modɛl dzogbenyɔwo ɖe ɖoɖo me o',
      auxiliaryTitle: 'Kpekpeɖeŋu modɛlwo',
      resetAllToMain: 'Trɔ katã ɖe vevitɔ ŋu',
      auxiliaryDesc:
        'Kpekpeɖeŋu dɔwo zɔna le modɛl vevitɔ dzi le dzogbenyɔ me. Tsɔ modɛl tɔxɛ na dɔ ɖe sia ɖe be nàtrɔ eŋu.',
      setToMain: 'Ɖo ɖe vevitɔ',
      change: 'Trɔ',
      autoUseMain: 'eɖokui · zã modɛl vevitɔ',
      providerDefault: '(dɔwɔla ƒe dzogbenyɔ)',
      fallbackAdd: 'Tsɔ kpekpeɖeŋu ɖe eŋu',
      fallbackEmpty: 'Kpekpeɖeŋu modɛl aɖeke meli o — woazã dzogbenyɔ modɛl negbe ɖe edze anyi o ko.',
      notInCatalog: 'mele dɔwɔla sia ƒe modɛl ŋkɔme o — yɔyɔwo ate ŋu atrɔ ɖe kpekpeɖeŋu ŋu.',
      tasks: {
        vision: {
          label: 'Nukpɔkpɔ',
          hint: 'Nɔnɔmetata numekuku'
        },
        web_extract: {
          label: 'Web nuɖeɖe',
          hint: 'Axa ƒe nuŋɔŋlɔ kpui'
        },
        compression: {
          label: 'Ƒoɖiɖi',
          hint: 'Yɔyɔ ƒe ɖeɖe ɖoɖo'
        },
        skills_hub: {
          label: 'Dɔwɔnukuwo ƒe teƒe',
          hint: 'Dɔwɔnuku ƒe tiatia'
        },
        approval: {
          label: 'Ɖeɖe mɔ',
          hint: 'Nunyala ƒe ɖe mɔ ɖokui'
        },
        mcp: {
          hint: 'MCP dɔwɔnu ƒe mɔɖeɖe',
          label: 'MCP'
        },
        title_generation: {
          label: 'Tanya ɖeɖe',
          hint: 'Kpekpeɖeŋu ƒe tanyawo'
        },
        curator: {
          label: 'Dɔdzikpɔla',
          hint: 'Dɔwɔnuku zazã ƒe dzikpɔkpɔ'
        }
      },
      moaDesc:
        'Ðe preset siwo nye modelwo tso Mixture of Agents provider me. Aggregator nye model si le dɔwɔwɔm — eƒo dɔwɔwɔvɔvɔwo katã eye wòle nu si wòle gbeɖe tso eƒe provider',
      staleAux: (count, names, provider) =>
        `${count} dɔ si le ɖeka me${count === 1 ? '' : 's'} (${names}) mele dɔwɔwɔm be ${provider}, menye wò model gãa o.`,
      otherProviders: 'provider bubuwo',
      setDefault: 'Ðe default',
      addPreset: 'Kpe preset',
      addReference: 'Kpe reference model',
      aggregator: 'Ɖoɖa'
    },
    providers: {
      connectAccount: 'Te ɖe akɔnta ŋu',
      haveApiKey: 'API safui le asiwòa?',
      intro:
        'Ge ɖe eme kple ŋgɔdonya — API safui aɖeke mele nɔnɔme o. OpenAmer wɔa browser ƒe geɖe eme nɔwò, le app sia me.',
      connected: 'Ete ɖe ŋu',
      collapse: 'Ɖe ɖa',
      connectAnother: 'Te ɖe dɔwɔla bubu ŋu',
      otherProviders: 'Dɔwɔla bubuwo',
      disconnect: 'Ɖe le ŋu',
      disconnectInTerminal: 'Ɖe kadodo (wɔa ɖeɖe ɖa ƒe sedede le terminal)',
      removedTitle: 'Woɖe akɔnta ɖa',
      noProviderKeys: 'API safui aɖeke meli na provider o.',
      searchKeys: 'Di providerwo…',
      noKeysMatch: 'Provider aɖeke medɔ kple wò didi o.',
      localEndpoint: {
        title: 'Endpoint teƒe / tɔxɛ',
        description: 'Ɖo OpenAmer ɖe endpoint ɖesiaɖe si sɔ kple OpenAI (Zyphra, vLLM, llama.cpp, Ollama, kple bɔbɔe).'
      },
      loading: 'Le providerwo lɔm...',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} haldatakse selle enda CLI kaudu — eemalda see seal.`,
      removeKeyManaged: provider => `${provider} on konfigureeritud API võtmega. Eemalda see API võtmetest.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando desconexión de ${provider} en la terminal…`,
      removedMessage: provider => `${provider} eemaldati.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`
    },
    sessions: {
      loading: 'Le session siwo wokpa ɖo lɔm…',
      archivedTitle: 'Session siwo wokpa ɖo',
      emptyArchivedTitle: 'Naneke mekpa ɖo o',
      emptyArchivedDesc: 'Kpa chat ɖo be nàɣlae le afi sia.',
      unarchive: 'Ɖe tso kpakpɔ me',
      deletePermanently: 'Ɖe ɖa ɖe mavɔ me',
      restored: 'Wogbugbɔe',
      autoArchiveTitle: 'Auto-kpa chat siwo xɔe ɖo',
      autoArchiveDesc:
        'Auto-kpa chat siwo nème ka asi asi na o le ƒe akpa aɖe me. Chat siwo wokɔ̃ ɖo mekpa ɖo gbeɖe o, eye womekuku naneke ɖa o — chat siwo wokpa ɖo zɔna ɖe afi sia ko.',
      autoArchiveDaysLabel: 'Kpa ɖo le',
      autoArchiveDaysUnit: 'ŋkeke siwo me dɔwɔwɔ aɖeke mele o',
      autoArchiveFailed: 'Mate ŋu atrɔ asi le auto-nuŋlɔɖi ŋu o',
      defaultDirTitle: 'Dɔwɔwɔ ƒe gbɔgblɔ gɔmeɖoanyi',
      defaultDirDesc:
        'Sesion yeyewo dzea egɔme le gbɔgblɔ sia me negbe ɖe ètia bubu o. Mèɖoe ɖe eŋu o ne nàzã wò aƒe ƒe gbɔgblɔ.',
      change: 'Trɔ',
      choose: 'Tia',
      clear: 'Klɔ',
      notSet: 'Womeɖoe ɖe eŋu o',
      failedLoad: 'Mate ŋu alɔ sesion siwo woklɔ ɖo la o',
      unarchiveFailed: 'Nuŋlɔɖi me ɖeɖe kuna',
      deleteFailed: 'Tutu kuna',
      updateDirFailed: 'Mate ŋu atrɔ asi le gbɔgblɔ gɔmeɖoanyi ŋu o',
      clearDirFailed: 'Mate ŋu aklɔ gbɔgblɔ gɔmeɖoanyi o',
      archivedIntro: 'Chat adua da sidɛbɛl kilɔm. Ctrl/⌘-click chat kɔ sidɛbɛl fɔ dekode.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `¿Eliminar permanentemente "${title}"? Esta acción no se puede deshacer.`,
      defaultDirUpdated: 'Projekto didim didi — malɔ chat adua (Ctrl/⌘+N).',
      defaultsTo: label => `Predeterminado a ${label}.`
    },
    toolsets: {
      loadingConfig: 'Ɖoɖo lɔm',
      savedTitle: 'Credential woklɔ ɖo',
      removedTitle: 'Credential woɖe ɖa',
      set: 'Ɖo eŋu',
      notSet: 'Womeɖoe ɖe eŋu o',
      selectedTitle: 'Wotia provider',
      failedLoad: 'Dɔwɔnu ƒe ɖoɖo lɔ kuna',
      noProviderOptions: 'Toolset sia meɖe provider tiatiawo o — wɔe ŋu, eawɔ dɔ kple wò ɖoɖo fifia.',
      noProviders: 'Provider aɖeke meli na toolset sia fifia o.',
      ready: 'Ɖoɖo',
      needsSignIn: 'Ehiã nuŋɔŋlɔ',
      needsSetup: 'Ehiã ɖoɖo',
      openamerIncluded: 'Eli le OpenAmer subscription me — ŋlɔ nu ɖe OpenAmer Portal be nàwɔe ŋu.',
      openamerAuthNeededTitle: 'Ŋlɔ nu ɖe OpenAmer Portal',
      openamerAuthSignIn: 'Ŋlɔ nu',
      openamerAuthDoneTitle: 'OpenAmer Portal ƒo asa',
      openamerAuthDoneMessage: 'Wò subscription megbeƒewo le dɔ wɔm fifia.',
      openamerAuthFailed: 'OpenAmer Portal nuŋɔŋlɔ mewu enu o',
      noApiKeyRequired: 'API key aɖeke mehiã o.',
      postSetupInstalledHint: 'Woɖoe anyi. Gbugbɔ ɖoɖo ko ne nu aɖe gblẽ.',
      postSetupRun: 'Wɔ ɖoɖo',
      postSetupRerun: 'Gbugbɔ ɖoɖo',
      postSetupInstalled: 'Woɖoe anyi',
      postSetupRunning: 'Wole eɖom anyi…',
      postSetupStarting: 'Wole egɔme ƒom…',
      postSetupCompleteTitle: 'Ɖoɖo wu enu',
      postSetupErrorTitle: 'Ɖoɖo wu enu kple vodadawo',
      webCapabilityUnset: 'Womeɖo o',
      webUseForSearch: 'Zã na didi',
      webUseForExtract: 'Zã na ɖeɖe',
      webUsedForSearch: 'Didi ƒe megbeƒe',
      webUsedForExtract: 'Ɖeɖe ƒe megbeƒe',
      loadingModels: 'Wole model katalog lɔm...',
      modelInUse: 'Le zãm',
      modelDefault: 'Zi gbãtɔ',
      modelInactiveHint: 'Te ɖe megbeƒe sia ŋu gbã hafi atrɔ e ƒe model.',
      modelSelectedTitle: 'Wotia model',
      terminalBackend: {
        sectionTitle: 'Wɔwɔ ƒe megbeƒe',
        loading: 'Wole wɔwɔ ƒe megbeƒewo dzidzim…',
        failedLoad: 'Mate ŋu alɔ terminal megbeƒewo o',
        ready: 'Sɔ',
        needsSetup: 'Hiã ɖoɖo',
        unavailable: 'Meli o',
        inUse: 'Le zãm',
        selectedTitle: 'Wotia megbeƒe',
        needsSetupHint: 'Àte ŋu atia megbeƒe sia fifi — seɖoƒewo adze anyi va se ɖe ɖoɖo wu enu.',
        selectedMessage: backend => `Terminal commands ${backend} via run-sté. New sessions-sté apply-sté.`,
        failedSelect: backend => `Failed ${backend} select`
      },
      modelSectionTitle: 'model',
      savedMessage: key => `${key} uuendati.`,
      removedMessage: key => `${key} eemaldati.`,
      failedSave: key => `Error al guardar ${key}`,
      failedRemove: key => `Error al eliminar ${key}`,
      failedReveal: key => `Error al mostrar ${key}`,
      removeConfirm: key => `¿Eliminar ${key} de .env?`,
      selectedMessage: provider => `${provider} active-sté.`,
      failedSelect: provider => `Error al seleccionar ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} saved-sté, OpenAmer Portal sign-in-sté activate-sté.`,
      postSetupHint: step =>
        `Este backend requiere una instalación única (${step}). Se ejecuta en esta máquina; puede tardar unos minutos.`,
      postSetupCompleteMessage: step => `${step} installed-sté.`,
      postSetupErrorMessage: step => `Consulta el registro de ${step}.`,
      postSetupFailed: step => `Error al ejecutar la configuración de ${step}`,
      webSearchActive: backend => `Haku: ${backend}`,
      webExtractActive: backend => `Extraer: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} web ${capability} handle-sté.`,
      failedSelectCapability: provider => `Failed ${provider} set`,
      modelCount: count => `${count} malli${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} new sessions-sté apply-sté.`,
      failedSelectModel: model => `Failed ${model} select`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Endpoint tɔxɛwo',
      delete: 'Tutu endpoint',
      emptyTitle: 'Endpoint tɔxɛ aɖeke meli o',
      emptyDesc: 'Tsɔ endpoint si sɔ kple OpenAI kpe ɖe ete.',
      providerId: 'Provider ƒe ID',
      endpointUrl: 'Endpoint ƒe URL',
      defaultModel: 'Model si woɖo ɖi',
      apiKey: 'API safui',
      useForNewChats: 'Zã ɖe dzeɖoƒe yeyewo me',
      discover: 'Kpɔ modelwo',
      newEndpoint: 'Endpoint vovotrɔ'
    },
    computerUse: {
      checking: 'Le kpɔkpɔ Computer Use status...',
      installHint: 'Kpɔ cua-driver backend le yome be naèakpɔ machine sia kpɔ.',
      screenRecording: 'Ɖoɔŋu Ɖiŋa',
      driverHealth: 'Driver dzidzedze',
      ready: 'Computer Use avɔ̃. Gbia agent wòaɖe app ɖe kpɔ eye wòakliko.'
    },
    uninstall: {
      dangerZone: 'Aɖɔŋu me',
      confirm: 'Kpɔ uninstall kpɔ',
      action: 'Yi OpenAmer',
      guiTitle: 'Uninstall Chat GUI ɖeka',
      guiDesc: 'Kpɔ desktop app sia kpɔ. OpenAmer agent, wò config, kple chatwo nɔm.',
      guiConsequence: 'desktop Chat GUI (app sia kple eya ƒe data)',
      liteTitle: 'Uninstall GUI + agent, dea mi data',
      liteDesc:
        'Kpɔ app sia kple OpenAmer agent kpɔ, gake dea config, chatwo, kple secrets na eyata wòakpɔ eyé wòaxɔ eyé wòatso',
      liteConsequence: 'Chat GUI kple OpenAmer agent (wodea config, chatwo, kple secrets)',
      fullTitle: 'Uninstall nu siawo katã',
      fullDesc: 'Kpɔ app sia, agent sia, kple user data katã kpɔ - config, chatwo, scheduled jobs, secrets, logs.',
      fullConsequence: 'NU KATÃ - Chat GUI, OpenAmer agent, kple wò config, chatwo, secrets, kple logs katã'
    },
    billingUi: {
      threshold: 'Kpee',
      thresholdAria: 'Ŋlɔ ɖi na wɔ eme kpee',
      reloadTo: 'Reload na',
      reloadToAria: 'Ŋlɔ ɖi na wɔ eme ɖi na wɔ',
      turnOffQuestion: 'Ðe auto-refill ɖe?',
      turnOff: 'Ðe ɖe',
      disable: 'Ðe dzo',
      openVerification: 'Kplẽ verification page',
      dismiss: 'Ðe kple',
      waiting: 'Lelãmle verification link…',
      verifyToContinue: 'Verify be nàɖo kple',
      openPortal: 'Kplẽ portal',
      currentPlan: 'Plan si le dzo',
      scheduled: 'Nu si woɖo ɣeti',
      downgrade: 'Ðe plan ɖe susu',
      backToBilling: 'Fiakpe billing',
      plans: 'Plan-wo',
      noPlans: 'Plan siwo nàɖo kpɔtɔ mele nu',
      tryAgain: 'Kpɔ ɖe eme bubu'
    },
    memoryProvider: {
      loadFailed: error => `Memory provider settings meɖo nu: ${error}`,
      retry: 'Kpɔ ɖe eme bubu',
      loading: 'Le loading memory provider settings...',
      settingsTitle: label => `${label} ɖoɖowo`,
      pillSet: label => `Woɖo ${label}`,
      pillUnset: label => `Womeɖo ${label}`,
      fullConfig: 'Configa kaba…'
    }
  },
  skills: {
    tabSkills: 'Dɔwɔnyawo',
    tabToolsets: 'Dɔwɔnuwo',
    tabHub: 'Kpɔ Hub me',
    all: 'Katã',
    searchSkills: 'Di dɔwɔnyawo...',
    searchToolsets: 'Di dɔwɔnuwo...',
    refresh: 'Ɖo dɔwɔnyawo yeyee',
    refreshing: 'Ɖom dɔwɔnyawo yeyee',
    loading: 'Ɖom ŋutetewo me...',
    noSkillsTitle: 'Womekpɔ dɔwɔnya aɖeke o',
    noSkillsDesc: 'Di kpɔɖeŋu alo klasi bubu.',
    noToolsetsTitle: 'Womekpɔ dɔwɔnu ƒu aɖeke o',
    noToolsetsDesc: 'Te didi ƒe nya bubu kpɔ.',
    noDescription: 'Numeɖeɖe aɖeke meli o.',
    configured: 'Eɖoɖo',
    needsKeys: 'Ehiã safuiwo',
    visionModelHint:
      'Nukpɔkpɔ zãa wò kpeɖeŋu model ƒe ɖoɖo — wotiaa model si kpɔa nɔnɔme le afima, menye le provider ɖeɖe le afi sia o.',
    visionModelLink: 'Tia nukpɔkpɔ model le Ɖoɖowo → Modelwo',
    skillsLoadFailed: 'Dɔwɔnyawo mete ŋu ƒo o',
    toolsetsRefreshFailed: 'Dɔwɔnuwo megbugbɔ o',
    skillEnabled: 'Dɔnɔnɔ xɔ dɔ',
    skillDisabled: 'Dɔnɔnɔ mexɔ dɔ o',
    toolsetEnabled: 'Dɔwɔnu xɔ dɔ',
    toolsetDisabled: 'Dɔwɔnu mexɔ dɔ o',
    sortMostUsed: 'Wozãnɛ wu',
    sortMostUsedDesc: '↓ Wozãnɛ wu',
    sortLeastUsedAsc: '↑ Wozãnɛ sue',
    enableAll: 'Xɔ dɔ katã',
    disableAll: 'Xe dɔ katã',
    disableUnused: 'Xe dɔ siwo wozã o',
    bulkNoChange: 'Naneke matrɔ o.',
    provenance: {
      agent: 'Wosrɔ̃e',
      bundled: 'Eme tɔ',
      hub: 'Titina'
    },
    changesApplyNewSessions: 'Trɔtrɔwo wɔ dɔ ɖe seja yeyewo dzi.',
    skillUpdated: 'Wotrɔ dɔnɔnɔ yeyee',
    edit: 'Trɔe',
    archive: 'Xɔe ɖo',
    skillArchivedTitle: 'Dɔwɔnuku ɖo ɖe ɖoɖo me',
    skillArchivedMessage: 'Woatenu atrɔe ɖo to openamer curator restore dzi.',
    hub: {
      searchPlaceholder: 'Di le dɔwɔnuku hub me',
      search: 'Di',
      searching: 'Wole di me...',
      connectingHubs: 'Wole kadonu ge ɖe dɔwɔnuku hub-wo ŋu...',
      connectedHubs: 'Hub-wo siwo kadonu:',
      featured: 'Dɔwɔnuku tɔxɛwo',
      landingHint:
        'Di le hub me be nàkpɔ dɔwɔnuku siwo woate ŋu aɖo ɖe eme tso dzɔdzɔme index, GitHub, kple habɔbɔ tsoƒewo.',
      noResults: 'Womekpɔ dɔwɔnuku si sɔ ɖe hub la me o.',
      installed: 'Woɖoe ɖe eme',
      install: 'Ɖo ɖe eme',
      installing: 'Wole e ɖom ɖe eme...',
      uninstall: 'Ɖe ɖa',
      uninstalling: 'Wole e ɖem ɖa...',
      updateAll: 'Ɖo yeye na e siwo woɖo ɖe eme',
      updating: 'Wole yeye ɖom...',
      preview: 'Kpɔdo',
      scan: 'Dodokpɔ',
      scanning: 'Wole dodokpɔ wɔm...',
      close: 'Tu',
      files: 'Faelawo',
      noReadme: 'Dɔhehe sia me le SKILL.md ƒe ŋgɔdonya aɖeke o.',
      trust: {
        builtin: 'Eme tɔ',
        trusted: 'Wokɔnɔ eŋu',
        community: 'Hame'
      },
      verdictSafe: 'Dede',
      verdictCaution: 'Kɔkɔbɔ',
      verdictDangerous: 'Vɔ̃',
      policyAllow: 'Woɖe mɔ wɔe ɖe eme',
      policyAsk: 'Kpɔe hafi ɖoe',
      policyBlock: 'Se xe mɔ na ɖoɖo',
      noFindings: 'Dedekpɔkpɔ ƒe nukpɔkpɔ aɖeke meli o.',
      updateStarted: 'Le dɔhehe siwo woɖo yeyee...',
      actionFailed: 'Dɔhehe ƒe dɔwɔwɔ do kpo nu',
      actionLog: 'Dɔwɔwɔ ŋkɔnya',
      loadFailed: 'Dɔhehe hub me ʋu o',
      previewFailed: 'Dɔhehe ƒe ŋgɔdonya do kpo nu',
      scanFailed: 'Dedekpɔkpɔ ƒe nukpɔkpɔ do kpo nu',
      searchFailed: 'Hub ƒe nyatata do kpo nu',
      resultCount: (count, ms) => `${count} tulos${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Aika loppui: ${sources}`,
      findings: count => `${count} löydös${count === 1 ? '' : 's'}`,
      installStarted: name => `Asennetaan ${name}...`,
      uninstallStarted: name => `Poistetaan ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets enabled-sté`,
    configureToolset: label => `Määritä ${label}`,
    toggleToolset: label => `Vaihda ${label} työkalusetti`,
    appliesToNewSessions: name => `${name} new sessions-sté apply-sté.`,
    failedToUpdate: name => `Failed ${name} update`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Updated ${count} ${count === 1 ? 'item' : 'items'} new sessions-sté.`,
    usageCount: count => `käytetty ${count}×`,
    emptyNoneFound: noun => `No ${noun} found-sté`,
    emptyNothingMatches: query => `Ei osumia haulle ”${query}”.`,
    emptyNoneAvailable: noun => `No ${noun} available-sté.`,
    tabPlugins: 'Plugin-wo',
    searchPlugins: 'Kpɔ plugin-wo...',
    pluginsCount: n => `${n} pluginwo`,
    pluginsEmptyTitle: 'Mekpɔ plugin ɖeka aɖo',
    pluginsEmptyDesc: 'Kpɔtɔ ɖeka tso Git repository si le dzi — agent plugin-wo meɖo nu anya asiɖe wo',
    pluginsNoMatch: 'Plugin ɖeka meɖo nu kpɔkpɔ sia',
    pluginsLoadFailed: 'Mekpɔ plugin-wo',
    pluginsInstall: 'Tɔ',
    pluginsInstallOk: name => `Woku plugin "${name}" ɖo`,
    pluginsInstallFailed: 'Kukuɖoɖo la megbe',
    pluginsInstallPlaceholder: 'owner/repo alo https://github.com/owner/repo',
    pluginsRescan: 'Kpɔtɔ nubu',
    pluginsRescanFailed: 'Kpɔtɔnubu la megbe',
    pluginsStatusDisabled: 'meɖe nu o',
    pluginsStatusEnabled: 'ɖe nu',
    pluginsSearchFailed: 'GitHub kpɔkpɔ la megbe',
    pluginsDiscoverAction: query => `Kpɔ "${query}" le GitHub dzi`,
    pluginsDiscoverResults: (n, query) => `${n} ɖeɖe le openamer-plugin le "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nuxnu mele GitHub dzi na "${query}" — kpɔkpɔ sia kpɔ repository siwo kple openamer-plugin topic le, eye GitHub kpɔkpɔ si meɖe nu o hia nu. Kpɔtɔ owner/repo si ɖo nu tso dzi`,
    pluginsStatusInactive: 'meɖo nu o',
    pluginsToggleFailed: 'Mekpɔ nu ɖeka aɖo le plugin state la me'
  },
  starmap: {
    title: 'Nukoko ƒe Nyaɖeɖefia',
    close: 'Tu nukoko ƒe nyaɖeɖefia',
    refresh: 'Gbugbɔe',
    memory: 'Nukoko',
    filterAll: 'Katã',
    filterUsed: 'Ezi',
    filterLearned: 'Esrɔ̃',
    viewGraph: 'Nyaɖeɖefia',
    loadFailed: 'Mate ŋu aƒo nukoko ƒe nyaɖeɖefia o',
    loading: 'Le ƒoƒom…',
    emptyTitle: 'Womesrɔ̃ naneke haɖe o',
    emptyDesc: 'Ne OpenAmer le dɔwɔna kple nukokowo tum ɖe wò dɔwɔwɔ ŋu la, woadze le afi sia.',
    share: 'Ma map',
    shareHint:
      'Kɔpi kɔdi la be nàma map sia, alo lã kɔdi aɖe be nàƒo. Etsɔa ɖoɖo ko, menye wò nukoko alo dɔwɔna ŋɔŋlɔ o.',
    shareTitle: 'Tsɔ map va / tsɔ map yi',
    sharePlaceholder: 'Lã map kɔdi…',
    copy: 'Kɔpi map kɔdi',
    copied: 'Wokɔpi!',
    importMap: 'Tsɔ map va',
    importBtn: 'Ƒo',
    importEmpty: 'Tɔ map kɔdi be nàxɔe.',
    importedBadge: 'map si woxɔ ɖe eme',
    resetToMine: 'Trɔ yi nye map gbɔ',
    subtitle: (nodes, clusters) => `${nodes} skills ${clusters} categories-sté`,
    importSuccess: nodes => `Loaded map ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tu dɔwɔlawo',
    title: 'Wɔ ati',
    subtitle: 'Subagent dɔwɔwɔ na turn sia.',
    emptyTitle: 'Live subagent aɖeke mele o',
    emptyDesc: 'Ne turn ɖe tsɔ dɔ de alɔ la, subagent viwo tsɔa woƒe ŋgɔyiyi va afi sia.',
    running: 'Le wɔwɔm',
    failed: 'Kpɔtɔ',
    done: 'Vɔ',
    streaming: 'Le tsɔtsɔm va',
    files: 'Faɛlwo',
    ageNow: 'fifi',
    moreFiles: count => `+${count} tiedostoa lisää`,
    delegation: index => `Delegointi ${index}`,
    workers: count => `${count} työntekijää`,
    workersActive: count => `${count} active-sté`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiivne`,
    failedCount: count => `${count} ebaõnnestus`,
    toolsCount: count => `${count} tööriista`,
    filesCount: count => `${count} faili`,
    updatedAgo: age => `uuenatud ${age}`,
    ageSeconds: seconds => `${seconds}s tagasi`,
    ageMinutes: minutes => `${minutes}m tagasi`,
    ageHours: hours => `${hours}h tagasi`,
    ageDays: days => `${days}p tagasi`,
    durationSeconds: seconds => `${seconds} sekond`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}sek`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Tu command center',
    paletteTitle: 'Dɔdɔ palette',
    back: 'Trɔ yi',
    searchPlaceholder: 'Di session, nukpɔkpɔ kple dɔwɔwɔwo',
    goTo: 'Yi ɖe',
    goToSession: 'Yi ɖe session',
    generatePet: {
      title: 'Wɔ aƒewu',
      placeholder: 'Ƒo nu tso aƒewu ŋu hena wɔwɔ…',
      promptHint: 'Ŋlɔ nuɖɔɖɔ, eye nàzi Enter be nàwɔ nɔnɔme ene.',
      readyHint: 'Zi Enter be nàwɔ nɔnɔme ene tso nuŋlɔɖi la me.',
      generate: 'Wɔ',
      generating: 'Le wɔwɔ me…',
      retry: 'Gbugbɔ te',
      hatch: 'Ʋu',
      spawning: 'Le ʋuʋu me…',
      hatching: 'Le wò aƒewu ʋuʋu me…',
      hatchingSub: 'Le agbe xɔxɔ me…',
      hatched: 'Eʋu!',
      hatchComposing: 'Le eƒoƒu me…',
      hatchSaving: 'Ebu ɖe edzi…',
      namePlaceholder: 'Na ŋkɔ wò aƒewu',
      staleBackend: 'Wɔ OpenAmer yeyee hena aƒewu wɔwɔ.',
      backgroundHint: 'Àte ŋu atu esia — OpenAmer aɖe gbe na wò ne ewɔ nu vɔ.',
      slowProviderHint: 'Esia ate ŋu axɔ miniti ʋɛ aɖewo.',
      remix: 'Gbugbɔ wɔ',
      remixConfirmTitle: 'Gbugbɔ wɔ nɔnɔme siaa?',
      remixConfirmBody: 'Esia wɔa drafts yeye ƒuƒoƒo to esia zãm abe gɔmedzedze ene. Ate ŋu axɔ miniti geɖewo.',
      genericError: 'Wɔwɔ do kpo o — dze agbagba ake alo tia aŋgbaɖoɖo aɖe.',
      referenceImageTooLarge: 'Nɔnɔmetata si woatsɔ awɔ dɔ la lolo ŋutɔ. Zã esi le 16 MB te.',
      referenceImageInvalid: 'Mate ŋu axlẽ nɔnɔmetata si woatsɔ awɔ dɔ ma o. Zã PNG, JPG, WebP, alo GIF.',
      adopt: 'Xɔe',
      startOver: 'Gadze egɔme',
      hatchRow: (_state, done, total) => `Joonestan kaadri ${done} / ${total}…`
    },
    branches: 'Alɔwo',
    commands: 'Dɔwɔnawo',
    commandCenter: 'Dɔwɔna ƒe Teƒe',
    appearance: 'Nɔnɔme',
    settings: 'Ɖoɖowo',
    changeTheme: 'Trɔ dzedzeme',
    changeColorMode: 'Trɔ amadedo ƒe nɔnɔme…',
    pets: {
      title: 'Aƒelãwo',
      placeholder: 'Di aƒelãwo…',
      loading: 'petdex ƒe nɔnɔmetatawo le ʋɔʋɔm…',
      error: 'Mate ŋu aɖo petdex ƒe nɔnɔmetatawo gbɔ o.',
      staleBackend: 'Gadze OpenAmer gɔme be nàzã aƒelãwo — megbeƒe la nɔ anyi hafi nɔnɔme sia.',
      empty: 'Aƒelã siwo sɔ kplii aɖeke meli o.',
      turnOff: 'Dzudzɔ',
      turnOn: 'Ʋu',
      installed: 'Wodoe ɖo',
      generatedTag: 'Wodzrae',
      adoptFailed: 'Mate ŋu axɔ aƒelã ma o.',
      toggleFailed: 'Mate ŋu atrɔ aƒelã la o.',
      noneAvailable: 'Aƒelã aɖeke meli o — tia ɖeka le ete be nàdɔe ɖo.'
    },
    installTheme: {
      title: 'Ɖo nɔnɔme…',
      pageTitle: 'Ɖo nɔnɔme',
      placeholder: 'Dii le VS Code Marketplace...',
      loading: 'Le Marketplace dim...',
      error: 'Mate ŋu aɖo Marketplace o.',
      empty: 'Nɔnɔme aɖeke mesɔ o.',
      install: 'Ɖo',
      installing: 'Le ɖom...',
      installed: 'Woɖoe',
      installs: count => `${count} paigaldust`
    },
    settingsFields: 'Ɖoɖowo ƒe akpawo',
    mcpServers: 'MCP serverwo',
    archivedChats: 'Dzeɖoɖo siwo woŋlɔ ɖo',
    sections: {
      maintenance: 'Ɖɔɖɔɖo',
      sessions: 'Sessionwo',
      system: 'Sistem',
      usage: 'Zazã'
    },
    sectionEntries: {
      usage: {
        title: 'Panel zazã',
        detail: 'Token, ga, kple dɔwɔwɔ'
      },
      sessions: {
        title: 'Sessionwo ƒe panel',
        detail: 'Di, te sessionwo ɖe asi, eye nàɖɔ wo ɖo'
      },
      system: {
        title: 'Sistem ƒe panel',
        detail: 'Gateway ƒe nɔnɔme, ŋkekegbalẽwo, gbugbɔgadze/ŋuɖoɖo'
      }
    },
    providerNavigate: 'Yi',
    providerSessions: 'Sesɔnwo',
    refresh: 'Gbugbɔ ŋu',
    refreshing: 'Egbugbɔ ŋu...',
    noResults: 'Mekpɔ nu si sɔ o.',
    pinSession: 'Klɔ sesɔn ɖe eŋu',
    unpinSession: 'Ɖe sesɔn le eŋu',
    exportSession: 'Ɖo sesɔn ɖe go',
    deleteSession: 'Tutu sesɔn',
    noSessions: 'Sesɔn aɖeke meli haɖe o.',
    gatewayRunning: 'Gbeƒã ʋɔtru le dɔ wɔm',
    gatewayStopped: 'Gbeƒã ʋɔtru tɔ',
    restartGateway: 'Gadze gbeƒã ʋɔtru gɔme',
    gatewayRestartFailed: 'Gbeƒã ʋɔtru gɔmegadzedze do kpo nu.',
    updateOpenAmer: 'Wɔ OpenAmer yeyee',
    actionRunning: 'le dɔ wɔm',
    actionDone: 'Ewu',
    actionFailed: 'do kpo nu',
    sectionDescriptions: {
      maintenance: 'Dzɔdzɔgbalẽ, dzokukuwo, kpɔkplɔla kple ŋkuɖɔɖo ƒe nyatakakawo',
      sessions: 'Di eye nàɖɔ sessionwo ɖo',
      system: 'Nɔnɔme, ŋkekegbalẽwo kple sistem ƒe dɔwɔwɔwo',
      usage: 'Token, gadzɔ kple dɔnukpɔkpɔ ƒe dɔwɔwɔ le ɣeyiɣi me'
    },
    nav: {
      newChat: {
        title: 'Session yeye',
        detail: 'Dze session yeye gɔme'
      },
      settings: {
        title: 'Ƒoɖoɖowo',
        detail: 'Ƒo OpenAmer desktop ɖo'
      },
      skills: {
        title: 'Ŋusẽwo',
        detail: 'Dɔnukpɔkpɔwo, dɔwɔnuwo kple MCP serverwo'
      },
      messaging: {
        title: 'Dɔgbeɖeɖe',
        detail: 'Ƒo Telegram, Slack, Discord kple bubuwo ɖo'
      },
      artifacts: {
        title: 'Nu siwo wowɔ',
        detail: 'Kpɔ nu siwo wowɔ la'
      }
    },
    actionStartedWaiting: 'Nuwɔna dze egɔme, le nɔnɔme lalam...',
    loadingStatus: 'Le nɔnɔme tsɔm...',
    recentLogs: 'Ŋlɔŋlɔ yeyeawo',
    noLogs: 'Wometsɔ ŋlɔŋlɔ aɖeke o haɖe.',
    statSessions: 'Kpekpewo',
    statApiCalls: 'API yɔyɔwo',
    statTokens: 'Token eme/do go',
    statCost: 'Asixɔxɔ si wokpɔ',
    loadingUsage: 'Le zãzã tsɔm...',
    retry: 'Gbugbɔ te',
    dailyTokens: 'Ŋkekewo ƒe tokenwo',
    input: 'Nuɖeɖe',
    output: 'Nudo go',
    noDailyActivity: 'Ŋkekewo me dɔwɔna aɖeke meli o.',
    topModels: 'Model vevitɔwo',
    noModelUsage: 'Womezã model aɖeke o haɖe.',
    topSkills: 'Nunyakpɔ vevitɔwo',
    noSkillActivity: 'Nunyakpɔ dɔwɔna aɖeke meli o haɖe.',
    logFile: 'Ŋlɔŋlɔ faɛl',
    logLevel: 'Ɖoɖo',
    maintenance: {
      curatorNeverRan: 'Womɛ wɔe kpɔ o',
      pause: 'Tɔ te',
      resume: 'Yi edzi',
      runNow: 'Wɔe fifia',
      memoryData: 'Nukae ƒe nyatakaka',
      memoryDataDesc: 'Nukae ƒe faɛl le eme siwo wotsɔna dea sesion ɖesiaɖe me',
      builtinMemory: 'le eme',
      memoryFile: 'Agent ƒe nukae (MEMORY.md)',
      userFile: 'Zãla ƒe ŋkɔnyenye (USER.md)',
      empty: 'Ƒu',
      resetMemory: 'Trɔ nukae',
      resetUser: 'Trɔ ŋkɔnyenye',
      resetAll: 'Trɔ evea katã',
      resetFailed: 'Nukae trɔtrɔ do kpo nu',
      running: 'Le wɔwɔm...',
      viewLog: 'Nuwɔwɔ ƒe nuŋɔŋlɔ',
      runOps: 'Numekuku',
      doctor: 'Wɔ ɖɔkta',
      doctorDesc: 'Kpɔ ɖoɖo, ɖoɖowɔwɔ kple nuzɔlãwo ƒe lãmesẽ',
      securityAudit: 'Dedienɔnɔ ƒe numekuku',
      securityAuditDesc: 'Ƒo ɖoɖowɔwɔ kple dɔwɔnɔwo me kpɔ ɖoɖo vevewo',
      backup: 'Wɔ dzikpɔkpɔ',
      backupDesc: 'Zipe ɖoɖowɔwɔ, ŋkuɖɔɖoɖo, dɔwɔnɔwo kple ɣeyiɣiwo',
      debugShare: 'Ma debug',
      debugShareDesc: 'Ɖo nyatakaka si woɖe nu tso eme + logwo dzi; xɔ link siwo woate ŋu ama (eɖeɖe nu yɔɔ le 6h me)',
      debugShareRunning: 'Wole debug nyatakaka ɖom dzi...',
      debugShareLinks: 'Ma linkwo',
      debugShareFailed: 'Debug ma do kpo nu',
      copyLink: 'Kɔpi link',
      linkCopied: 'Wokɔpi link',
      curator: 'Dɔwɔnɔwo dzikpɔla',
      curatorDesc: 'Dzikpɔkpɔ le megbe si dzra ɖo dɔwɔnɔ xoxo siwo agent wɔ',
      curatorPaused: 'Wotɔ ɖo',
      curatorActive: 'Dɔwɔm',
      curatorDisabled: 'Wotɔ eŋu',
      curatorLastRun: when => `Viimane käivitamine ${when}`,
      memoryProvider: name => `Aktiivne pakkuja: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Kustuta ${target}? See ei saa tagasi pöörata.`,
      resetDone: files => `Kustutatud ${files}.`,
      actionStarted: name => `${name} käivitatud — jälgin logi...`,
      actionFailed: name => `${name} ebaõnnestus käivitada`
    },
    logSearchPlaceholder: 'Ɖe log ŋkɔnyawo me...',
    startInBranch: branch => `Uus vestlus ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiivsed seansid ${count}`,
    days: count => `${count}p`,
    actualCost: cost => `tegelik ${cost}`,
    noUsage: period => `Kasutust ei ole viimastel ${period} päeval.`,
    actions: count => `${count} toimingut`
  },
  messaging: {
    search: 'Dii le gbedasiwo me...',
    loading: 'Le gbedasi teƒe xɔxɔm...',
    loadFailed: 'Gbedasi teƒe xɔxɔ do kpo nu',
    states: {
      connected: 'Edo go',
      connecting: 'Wole kadodo wɔm',
      disabled: 'Wotɔe ɖe go',
      fatal: 'Kuxi',
      gateway_stopped: 'Gbedasi ʋɔtru nɔ anyi',
      not_configured: 'Hia ɖoɖo',
      pending_restart: 'Hia gɔmeɖoɖo',
      retrying: 'Gbeɖegbeɖe tem',
      startup_failed: 'Gɔmeɖoɖo kuna'
    },
    unknown: 'Manyamanya',
    hintPendingRestart: 'Gbugbɔ ʋɔtru la gɔme tso nɔnɔmetata ƒe kpɔtɔ dzi be natsɔ tɔtrɔ sia awɔ dɔ.',
    hintGatewayStopped: 'Dɔ ʋɔtru la gɔme tso nɔnɔmetata ƒe kpɔtɔ dzi be nàkadodo.',
    credentialsSet: 'Dasiɖoɖo wɔe',
    needsSetup: 'Hia ɖoɖo',
    gatewayStopped: 'Gbedasi ʋɔtru nɔ anyi',
    getCredentials: 'Xɔ wò dasiɖoɖowo',
    openSetupGuide: 'Ʋu ɖoɖo mɔfiame',
    required: 'Hia',
    recommended: 'Wokafu',
    noTokenNeeded: 'Teƒe sia mehia dzesi aɖe le afi sia o. Zã ɖoɖo mɔfiame si le dzi la, eye nàna wòawɔ dɔ le ete.',
    enabled: 'Wɔe dɔ',
    disabled: 'Wotɔe',
    unsavedChanges: 'Tɔtrɔ siwo womexɔ ɖo o',
    saving: 'Elexɔ ɖo...',
    saveChanges: 'Xɔ tɔtrɔwo ɖo',
    saved: 'Woxɔ ɖo',
    replaceValue: 'Ɖɔli nu si le fifia',
    openDocs: 'Ʋu dɔkumɛntiwo',
    restartToApply: 'Tɔtrɔ sia adze dɔwɔwɔ gɔme le gateway ƒe gbugbɔgadze megbe.',
    restartToReconnect: 'Nyaŋuɖoɖo yeyewo adze dɔwɔwɔ gɔme le gateway ƒe gbugbɔgadze megbe.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot ƒe token',
        help: 'Wɔ bot kple @BotFather, emegbe ƒu token si wòna la ɖo.',
        placeholder: 'Ƒu Telegram bot ƒe token ɖo'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram zãla ID siwo wode mɔ na',
        help: 'Wokafu. ID xexlẽme siwo le @userinfobot, wotsɔ koma ɖe wo dome. Ne menye nenema o la, ame sia ame ate ŋu aɖo gbe ɖe wò bot.'
      },
      TELEGRAM_PROXY: {
        help: 'Ele hiã ɖeko le netwɔk siwo me woxe Telegram nu la dzi.',
        label: 'ɔfie URL'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot ƒe token',
        help: 'Wɔ application le Discord Developer Portal, tsɔ bot kpe eŋu, emegbe ƒu eƒe token ɖo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord zãla ID siwo wode mɔ na',
        help: 'Wokafu. Discord zãla ID siwo wotsɔ koma ɖe wo dome.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Ŋuɖoɖo ƒe nɔnɔme',
        help: 'gbãtɔ, katã, alo tsi'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ɖe mɔ na Discord zãla katã',
        help: 'Ƒeɖeɖe ko. Ne enye nyateƒe la, ame sia ame ate ŋu aɖo nya ɖe bot ŋu, mɔɖeɖe ƒe ŋkɔxɔ manɔ anyi o.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Aƒe ƒe kana ID',
        help: 'Kana si bot tsɔa ŋgɔdɔnyawo ɖoa ɖa le (cron ƒe tɔtrɔ, ŋkuɖɔɖoɖowo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Aƒe ƒe kana ƒe ŋkɔ',
        help: 'Ŋkɔ si woɖena na aƒe ƒe kana le logs kple status output me.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ɖe mɔ na iMessage zãla katã',
        help: 'Ne enye nyateƒe la, te BlueBubbles ƒe mɔɖeɖe ŋkɔxɔ dzi.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ɖe mɔ na Mattermost zãla katã'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Aƒe ƒe kana'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ɖe mɔ na QQ zãla katã'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ƒe aƒe kana',
        help: 'Kana alo ha si nye doƒo na cron ƒe ɖoɖo.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ƒe aƒe kana ƒe ŋkɔ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot ƒe token',
        help: 'Zã bot ƒe token si tso OAuth & Permissions me le wò Slack app ƒe ɖoɖo megbe.',
        placeholder: 'Klɔ Slack bot ƒe token ɖe afi sia'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app ƒe token',
        help: 'Zã app-level tɔkɛn si hiã na Socket Mode.',
        placeholder: 'Lɔ Slack app tɔkɛn.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack zãla ID siwo woxɔ ɖe edzi',
        help: 'Wokafu. Slack zãla ID siwo woŋlɔ kple koma.'
      },
      MATTERMOST_URL: {
        label: 'Server ƒe URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tɔkɛn'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Zãla ID siwo woxɔ ɖe edzi',
        help: 'Wokafu. Mattermost zãla ID siwo woŋlɔ kple koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver ƒe URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Mɔnukpɔkpɔ tɔkɛn'
      },
      MATRIX_USER_ID: {
        label: 'Bot zãla ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix zãla ID siwo woxɔ ɖe edzi',
        help: 'Wokafu. Zãla ID siwo woŋlɔ kple koma le @user:server fɔmat me.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridge ƒe URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Signal-cli REST bridge si le dɔ wɔm la ƒe URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon nɔmba',
        help: 'Xexlẽdzesi si woŋlɔ ɖo kple wò signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal zãla siwo ŋu mɔ ɖe',
        help: 'Wokafu. Signal dzesi siwo wo ma kple kɔma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ʋu WhatsApp bridge',
        help: 'Toggle si le ete la tsɔa eɖo ɖokui. Mègatsɔ asi aɖe eŋu negbe ne ènya be yé hiãe.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge ƒe mɔnu'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp zãla siwo ŋu mɔ ɖe',
        help: 'Wokafu. Telefon xexlẽdzesi alo WhatsApp ID siwo wo ma kple kɔma.'
      }
    },
    advanced: count => `Täpsemad (${count})`,
    clearField: key => `Tühjenda ${key}`,
    enableAria: name => `Luba ${name}`,
    disableAria: name => `Keela ${name}`,
    platformEnabled: name => `${name} lubatud`,
    platformDisabled: name => `${name} keelatud`,
    setupSaved: name => `${name} seadistus salvestatud`,
    keyCleared: key => `${key} tühjendatud`,
    setupUpdated: name => `${name} seadistus uuendati.`,
    failedUpdate: name => `${name} uuendamine ebaõnnestus`,
    failedSave: name => `${name} salvestamine ebaõnnestus`,
    failedClear: key => `${key} tühjendamine ebaõnnestus`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Di webhooks...',
    loading: 'Ele webhooks lɔ̃m...',
    loadFailed: 'Webhooks me lɔ̃ o',
    hint: 'Subscription ƒe tɔtrɔwo gaa ɖe eŋu enumake ne receiver le dɔ wɔm. Subscription siwo wotɔ ɖe eŋu gbea events siwo gbɔna.',
    empty: 'Webhook subscription aɖeke meli haɖe o.',
    disabledTitle: 'Wotɔ webhook receiver ɖe eŋu.',
    disabledBody:
      'Webhooks nye woa ŋutɔ ƒe gateway platform. Ʋu wo le afi sia be woaxɔ HTTP events siwo gbɔna; chat channels hiã ko ne subscription aɖe tsɔ nu yi Telegram, Discord, Slack alo channel bubu.',
    enable: 'Ʋu webhooks',
    enabling: 'Ele ʋum...',
    enableRow: 'Ʋu',
    disableRow: 'Tɔ ɖe eŋu',
    delete: 'Tutu',
    deleting: 'Le tutu me...',
    deleted: 'Wotutu webhook',
    deleteTitle: 'Tutu webhook la',
    deleteDescPrefix: 'Esia aɖe ɖa tegbee',
    deleteDescSuffix: '. Mate ŋu atrɔe o.',
    newSubscription: 'Subskripsɔn yeye',
    restarting: 'Gateway le egɔme trɔm...',
    restartNeeded: 'Webhooks le dɔwɔm, gake Gateway gakpɔtɔ hiã be woatrɔ dze egɔme hafi xɔxɔla ate ŋu ava online.',
    restartGateway: 'Trɔ dze Gateway gɔme',
    restartingGateway: 'Le egɔme trɔm...',
    enabledRestarting: 'Webhooks le dɔwɔm; Gateway le egɔme trɔm...',
    all: '(katã)',
    deliverOnly: 'tsɔ ɖo ɖa ko',
    createdTitle: 'Wowɔ subskripsɔn',
    createdSecretHint: 'Kɔpi secret la fifia — wofiae zi ɖeka ko.',
    secretOnce: 'Secret (wofiae zi ɖeka)',
    done: 'Vɔ',
    fieldName: 'Ŋkɔ',
    fieldNamePlaceholder: 'kpɔɖeŋu: github-push',
    fieldDescription: 'Nɔnɔme',
    fieldDescriptionPlaceholder: 'Nu si webhook sia wɔna (ate ŋu anɔ anyi)',
    fieldEvents: 'Nu siwo dzɔ',
    fieldEventsPlaceholder: 'Kɔmae; wò anɔ ƒuƒu na esiawo katã',
    fieldSkills: 'Nunyawo',
    fieldSkillsPlaceholder: 'Kɔmae nunya ƒe ŋkɔwo (ate ŋu anɔ anyi)',
    fieldDeliver: 'Ɖo ɖe',
    fieldDeliverOnly: 'Ɖo payload ko ɖe',
    fieldPrompt: 'Nyagbe',
    fieldPromptPlaceholder: 'Mɔfiame na agent la ne webhook sia dzo (ate ŋu anɔ anyi)',
    nameRequired: 'Ŋkɔ hiã',
    create: 'Wɔ',
    creating: 'Le wɔwɔm...',
    created: 'Wo wɔe',
    copy: 'Kɔpi',
    deliverOptions: {
      log: 'Nyaŋlɔ',
      github_comment: 'GitHub nuŋlɔɖi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ilektrik'
    },
    subscriptions: (count: number) => `Tilaukset (${count})`,
    enabled: (name: string) => `Käytössä: "${name}"`,
    disabled: (name: string) => `Poissa käytöstä: "${name}"`,
    deleteFailed: (name: string) => `Poistaminen epäonnistui: "${name}"`,
    toggleFailed: (name: string) => `Päivitys epäonnistui: "${name}"`,
    restartFailed: (detail: string) => `Yhdyskäytävän käynnistys epäonnistui${detail}`,
    webhookUrl: 'wɛbhuk URL',
    createFailed: (detail: string) => `Luominen epäonnistui: ${detail}`
  },
  profiles: {
    close: 'Tu profailwo',
    nameHint: 'Ŋɔŋlɔ suewo, xexlẽdzesiwo, hyphen kple underscore. Nadze egɔme kple ŋɔŋlɔdzesi alo xexlẽdzesi.',
    title: 'Profailwo',
    search: 'Di profailwo...',
    loading: 'Profailwo le tsɔm...',
    newProfile: 'Profail yeye',
    allProfiles: 'Profailwo katã',
    showAllProfiles: 'Fia profailwo katã',
    manageProfiles: 'Kpɔ profailwo dzi…',
    color: 'Amadede…',
    autoColor: 'Ɖe eɖokui',
    noProfiles: 'Profail aɖeke meli haɖe o.',
    selectPrompt: 'Tia profail aɖe be nàkpɔ eƒe nyatakakawo.',
    refresh: 'Gaŋu profailwo',
    refreshing: 'Profailwo le gaŋum',
    default: 'Nɔnɔme',
    defaultBadge: 'Nɔnɔme',
    rename: 'Trɔ ŋkɔ',
    renameMenu: 'Trɔ ŋkɔ…',
    editSoul: 'Trɔ asi le SOUL.md ŋu…',
    copySetup: 'Wɔ ɖoɖo ƒe kpɔɖeŋu',
    copying: 'Wɔm ɖoɖo ƒe kpɔɖeŋu...',
    modelLabel: 'Modɛl',
    skillsLabel: 'Dɔwɔnyawo',
    notSet: 'Womeɖo o',
    soulDesc: 'System prompt kple ame ƒe mɔfiame siwo wotsɔ de profil sia me.',
    soulOptional: 'Menya hiã o',
    soulPlaceholderCloned: 'Wɔ kpɔɖeŋu',
    soulPlaceholderEmpty: 'Mele nu o',
    unsavedChanges: 'Trɔtrɔ siwo womedzra ɖo o',
    loadingSoul: 'Eɖom SOUL.md...',
    emptySoul: 'SOUL.md mele nu o — dze ame ƒe nɔnɔme ŋɔŋlɔ gɔme...',
    saving: 'Edzram ɖo...',
    saveSoul: 'Dzra SOUL.md ɖo',
    deleteTitle: 'Tutu profil?',
    deleteDescPrefix: 'Esia atutu',
    deleteDescMid: 'eye wòaɖe eƒe',
    deleteDescSuffix: 'folda. Womate ŋu atrɔ esia o.',
    deleting: 'Tutui...',
    createDesc: 'Profailwo nye OpenAmer teƒe ɖokuiwo: ɖoɖo, dɔwɔnuku, kple SOUL.md vovovowo.',
    nameLabel: 'Ŋkɔ',
    cloneFrom: 'Klon tso',
    cloneFromNone: 'Ɖeke o (ƒuƒu)',
    cloneFromDesc: 'Ekɔpia ɖoɖo, dɔwɔnukuwo, kple SOUL.md tso profail dzɔtsoƒe si wotia la me.',
    cloneFromDefault: 'Klon tso profail gbãtɔ',
    cloneFromDefaultDesc: 'Kɔpi ɖoɖo, dɔwɔnukuwo, kple SOUL.md tso wò profail gbãtɔ me.',
    nameRequired: 'Ŋkɔ hiã.',
    creating: 'Wɔm...',
    createAction: 'Wɔ profail',
    renameTitle: 'Trɔ profail ŋkɔ',
    renameDescPrefix: 'Ŋkɔtrɔtrɔ trɔa profail folda kple wrapper script ɖeɖe siwo le',
    renameDescSuffix: '.',
    newNameLabel: 'Ŋkɔ yeye',
    renaming: 'Ŋkɔ trɔm...',
    created: 'Wowɔ profail',
    renamed: 'Wotrɔ profail ŋkɔ',
    deleted: 'Wotutu profail',
    setupCopied: 'Wokɔpi ɖoɖo gbe',
    soulSaved: 'SOUL.md dzra ɖo',
    failedLoad: 'Profailwo lɔ me dzɔ o',
    failedDelete: 'Profail tutu me dzɔ o',
    failedCopy: 'Setup sedede kɔpi me dzɔ o',
    failedLoadSoul: 'SOUL.md lɔ me dzɔ o',
    failedSaveSoul: 'SOUL.md dzra ɖo me dzɔ o',
    failedCreate: 'Profail wɔwɔ me dzɔ o',
    failedRename: 'Profail ŋkɔ trɔtrɔ me dzɔ o',
    env: 'envi',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Vaheta ${name}`,
    actionsFor: name => `Tegevused ${name} jaoks`,
    colorFor: name => `Värv ${name} jaoks`,
    setColor: color => `Määra värv ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Süsteemi keele / isiksus selle profiili jaoks.
Jäta tühjaks, et hoida ${mode} vaikimisi.`,
    invalidName: hint => `Vigane nimi. ${hint}`
  },
  cron: {
    close: 'Tu cron',
    title: 'Dɔ siwo woɖo ɖo',
    search: 'Di cron dɔwo...',
    loading: 'Cron dɔwo lɔm...',
    states: {
      enabled: 'eʋu',
      scheduled: 'woɖo ɖo',
      running: 'le dɔ wɔm',
      paused: 'wotɔ te',
      disabled: 'meʋu o',
      error: 'vodada',
      completed: 'wu enu'
    },
    deliveryLabels: {
      local: 'Desktop sia',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Gbe sia gbe',
      weekdays: 'Dɔwɔŋkekewo',
      weekly: 'Kɔsiɖa sia kɔsiɖa',
      monthly: 'Ɣleti sia ɣleti',
      hourly: 'Gaƒoƒo sia gaƒoƒo',
      'every-15-minutes': 'Aɖabaƒoƒo 15 sia 15',
      custom: 'Ŋuɖoɖo'
    },
    scheduleHints: {
      daily: 'Gbe sia gbe le 9:00 ŋdi',
      weekdays: 'Dzoɖa va ɖo Fiɖa le 9:00 ŋdi',
      weekly: 'Dzoɖa sia Dzoɖa le 9:00 ŋdi',
      monthly: 'Ɣleti sia ɣleti ƒe ŋkeke gbãtɔ le 9:00 ŋdi',
      hourly: 'Le gaƒoƒo sia gaƒoƒo ƒe gɔme',
      'every-15-minutes': 'Aɖabaƒoƒo 15 sia 15',
      custom: 'Cron ƒe nuŋɔŋlɔ ɖoɖo alo amegbetɔ ƒe gbe'
    },
    days: {
      '0': 'Kɔsiɖa',
      '1': 'Dzoɖa',
      '2': 'Blaɖa',
      '3': 'Kuɖa',
      '4': 'Yawoɖa',
      '5': 'Fiɖa',
      '6': 'Memleɖa',
      '7': 'Kɔsiɖa'
    },
    topOfHour: 'Le gaƒoƒo ɖesiaɖe ƒe gɔme',
    newCron: 'Cron yeye',
    emptyDescNew:
      'Wɔ ɖoɖo be prompt naƒo le cron expression dzi. OpenAmer aƒo e eye wòatsɔ emetsonuwo ayi afisi nètia.',
    emptyDescSearch: 'Te kpɔ nya gbogbo aɖe si nèdi.',
    emptyTitleNew: 'Wɔɖoɖo dɔwɔna aɖeke meli haɖe o',
    emptyTitleSearch: 'Nu sɔ kplii aɖeke meli o',
    last: 'Mamlɛtɔ:',
    next: 'Eyome:',
    noRuns: 'Duɖu aɖeke meli haɖe o',
    manage: 'Kpɔ edzi',
    showRuns: 'Fia duɖuwo',
    hideRuns: 'Ɣla duɖuwo',
    runHistory: 'Duɖu ƒe ŋutinya',
    actionsTitle: 'Cron dɔwɔnawo ƒe dɔwɔwɔwo',
    resume: 'Yi cron edzi',
    pause: 'Tsi cron nu',
    resumeTitle: 'Yi edzi',
    pauseTitle: 'Tsi nu',
    triggerNow: 'Dze egɔme fifia',
    edit: 'Trɔ cron',
    deleteTitle: 'Ɖe cron dɔ ɖa?',
    deleteDescPrefix: 'Esia aɖe',
    deleteDescSuffix: 'ɖa tegbee. Eatsi dɔwɔwɔ enumake.',
    deleting: 'Ele ɖeɖe ɖa...',
    resumed: 'Wo yi cron edzi',
    paused: 'Wo tsi cron nu',
    triggered: 'Wo dze cron egɔme',
    deleted: 'Wo ɖe cron ɖa',
    created: 'Wo wɔ cron',
    updated: 'Wo trɔ cron',
    failedLoad: 'Womete ŋu lɔ cron dɔwo o',
    failedUpdate: 'Womete ŋu trɔ cron dɔ o',
    failedTrigger: 'Womete ŋu dze cron dɔ egɔme o',
    failedDelete: 'Womete ŋu ɖe cron dɔ ɖa o',
    failedSave: 'Cron dɔ xɔ ɖo do kpo',
    editTitle: 'Trɔ cron dɔ',
    createTitle: 'Cron dɔ yeye',
    editDesc: 'Trɔ ɖoɖo, gbeɖeɖe alo ɖoƒe si woada nu ɖo. Trɔtrɔwo adze dɔ le dɔ si gbɔna me.',
    createDesc: 'Wɔ ɖoɖo be gbeɖeɖe naƒo dɔ ɖe eɖokui si. Zã cron syntax alo gbeɖeɖe abe aƒoƒo 15 ɖesiaɖe ene.',
    nameLabel: 'Ŋkɔ',
    namePlaceholder: 'Ŋdi ƒe nya kpui',
    promptLabel: 'Gbeɖeɖe',
    promptPlaceholder: 'Wɔ nya kpui tso Slack thread siwo mexlẽ o ŋu, eye nàdɔ etɔgbe 5 ɖe email nam...',
    frequencyLabel: 'Ziƒoƒo',
    deliverLabel: 'Da ɖo',
    deliverNeedsHomeChannel: 'Da aƒe ʋɔ ɖo gbɔ',
    modelLabel: 'Kɔmpiuta model',
    modelDefault: 'Gɔmeɖoanyi (model katã)',
    customScheduleLabel: 'Ɖoɖo ɖeɖe',
    customPlaceholder: '0 9 * * * alo kɔsiɖaŋkekewo le ŋdi 9',
    customHint: 'Cron ƒe gbeɖeɖe, alo gbeɖeɖe abe aƒoƒo ɖesiaɖe alo kɔsiɖaŋkekewo le ŋdi 9 ene.',
    optional: 'Mehiã o',
    promptRequired: 'Gbeɖeɖe hiã.',
    promptScheduleRequired: 'Gbeɖeɖe kple ɖoɖo hiã.',
    scheduleRequired: 'Ɖoɖo hiã.',
    scriptOnlyEditHint: 'Dɔ si nye script ko (AI ƒe nyaɖoɖo aɖeke meli o). Dɔ ƒe id:',
    saveChanges: 'Dzra tɔtrɔwo ɖo',
    createAction: 'Wɔ cron',
    tabs: {
      jobs: 'Dɔwo',
      blueprints: 'Nuxlɔ̃amewo'
    },
    blueprints: {
      tab: 'Nuxlɔ̃amewo',
      startFrom: 'Dze egɔme tso',
      custom: 'Ŋutɔŋutɔ',
      subtitle: 'Automation siwo sɔ ɖo',
      dialogDesc: 'De nyawo me eye nàɖo ɖoɖo nɛ.',
      scheduleIt: 'Ɖo ɖoɖo nɛ',
      scheduling: 'Ɖoɖo le wɔwɔm...',
      scheduled: 'Nuxlɔ̃ame ɖo ɖoɖo me',
      loading: 'Nuxlɔ̃amewo le ehehe...',
      failedLoad: 'Nuxlɔ̃amewo mehe o',
      emptyTitle: 'Nuxlɔ̃amewo meli o',
      emptyDesc: 'Automation nuxlɔ̃amewo meli le backend sia dzi o.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `päev ${value}`,
    everyDayAt: time => `Iga päev kell ${time}`,
    weekdaysAt: time => `Nädalapäeviti kell ${time}`,
    everyDayOfWeekAt: (day, time) => `Iga ${day} kell ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kuus päeval ${dayOfMonth} kell ${time}`,
    everyHourAt: minute => `Iga tund :${minute}`,
    actionsFor: title => `Tegevused ${title} jaoks`,
    runOk: 'Ɛnɔ',
    runFailed: 'Edo kpo'
  },
  artifacts: {
    search: 'Di nuwɔwɔwo...',
    refresh: 'Ɖo nuwɔwɔwo gbɔ',
    refreshing: 'Ɖe nuwɔwɔwo yeyee',
    indexing: 'Index wɔm le ɣeyiɣi si va yi me nuwɔwɔwo ŋu',
    tabAll: 'Katã',
    tabImages: 'Nɔnɔmetatawo',
    tabFiles: 'Faɛlwo',
    tabLinks: 'Kadodowo',
    noArtifactsTitle: 'Womekpɔ nuwɔwɔ aɖeke o',
    noArtifactsDesc: 'Nɔnɔmetata siwo wowɔ kple faɛl siwo do goe la ava afi sia ne ɣeyiɣiwo wɔ wo.',
    failedLoad: 'Womete ŋu tsɔ nuwɔwɔwo va o',
    openFailed: 'Womete ŋu ʋu o',
    itemsImage: 'nɔnɔmetatawo',
    itemsLink: 'kadodowo',
    itemsFile: 'faɛlwo',
    itemsGeneric: 'nuwo',
    zero: '0',
    colTitleLink: 'Kadodo ƒe tanya',
    colTitleFile: 'Ŋkɔ',
    colTitleDefault: 'Tanya / ŋkɔ',
    colLocationLink: 'URL',
    colLocationFile: 'Mɔ',
    colLocationDefault: 'Nɔƒe',
    colSession: 'Sesion',
    kindImage: 'nɔnɔmetata',
    kindFile: 'fael',
    kindLink: 'kadodo',
    chat: 'Dzeɖoɖo',
    copyUrl: 'Kɔpi URL',
    copyPath: 'Kɔpi mɔ',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Mine ${itemLabel} lehele ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesion yeye',
      skills: 'Ŋusẽwo',
      messaging: 'Duɖiɖoɖo',
      artifacts: 'Nuwɔwɔwo'
    },
    searchAria: 'Di sesionwo',
    searchPlaceholder: 'Di sesionwo…',
    clearSearch: 'Tutu di',
    results: 'Nu siwo do goe',
    pinned: 'Wokɔ̃ ɖo',
    sessions: 'Sesionwo',
    cronJobs: 'Cron dɔwɔnawo',
    groupAriaGrouped: 'Fia sesionwo abe ŋkɔŋlɔɖi ɖeka ene',
    groupAriaUngrouped: 'Ƒo takpekpewo nu ƒu le dɔwɔƒe nu',
    showProjects: 'Fia dɔwɔnawo',
    showSessions: 'Fia takpekpewo',
    groupTitleGrouped: 'Ɖe takpekpewo ɖa tso ƒuƒoƒo me',
    groupTitleUngrouped: 'Ƒo nu ƒu le dɔwɔƒe nu',
    allPinned: 'Nu siwo katã le afi sia kpe ɖe eŋu. Ðe dzeɖoɖo aɖe ɖa tso kpeɖeŋu me be wòanɔ yeyeawo me.',
    shiftClickHint: 'Zi Shift le dzeɖoɖo ŋu be nàkpe ɖe eŋu',
    noWorkspace: 'Dɔwɔƒe aɖeke meli o',
    noProject: 'Dɔwɔna aɖeke meli o',
    projectEmpty: 'Takpekpe aɖeke meli haɖe o',
    noSessions: 'Takpekpe aɖeke meli haɖe o',
    projects: {
      sectionLabel: 'Dɔwɔnawo',
      newButton: 'Dɔwɔna yeye',
      createTitle: 'Dɔwɔna yeye',
      createDesc: 'Tsɔ ŋkɔ na dɔwɔƒe eye tsɔ folda ɖeka alo wu kpe ɖe eŋu.',
      renameTitle: 'Trɔ dɔwɔna ŋkɔ',
      addFolderTitle: 'Tsɔ folda kpe ɖe eŋu',
      namePlaceholder: 'kpɔɖeŋu: Skunkworks',
      foldersLabel: 'Foldawo',
      ideaLabel: 'Nukpɔsusu',
      ideaPlaceholder: 'Nuka dɔwɔna sia tso? (woe ɖo ɖe IDEA.md me)',
      ideaGenerate: 'Wɔ susu',
      ideaGenerating: 'Ele susu wɔm…',
      ideaShuffle: 'Trɔ templatewo',
      noFolders: 'Womeka tsɔ folder aɖeke ɖe eme o.',
      addFolder: 'Tsɔ folder ɖe eme',
      primaryBadge: 'vevitɔ',
      removeFolder: 'Ɖe ɖa',
      create: 'Wɔ',
      menu: 'Dɔwɔna ƒe nuwɔwɔwo',
      menuRename: 'Trɔ ŋkɔ',
      menuAppearance: 'Nɔnɔme',
      noColor: 'Kɔ aɖeke mele o',
      menuAddFolder: 'Tsɔ folder ɖe eme',
      menuSetActive: 'Wɔe nɔ dɔwɔm',
      menuDelete: 'Tutu',
      reveal: 'Fiae le folder me',
      copyPath: 'Kɔpi mɔ',
      removeFromSidebar: 'Ɣlae tso sidebar',
      createFailed: 'Mate ŋu awɔ dɔwɔna o',
      staleBackend:
        'Ƒo OpenAmer megbeƒe yeyee be wòawɔ dɔwɔɖoɖowo — wò megbeƒe xoxo wu desktop app sia (Ƒoɖoɖowo → Yeyeyewo → Megbeƒe).',
      deleteConfirm: 'Esia ɖea dɔwɔɖoɖo si woda ɖo la ɖa le OpenAmer me. Fae, git repos kple worktree-wo maɖi asi o.',
      startWork: 'Worktree yeye',
      newWorktreeTitle: 'Worktree yeye',
      newWorktreeDesc: 'Ŋlɔ branch ƒe ŋkɔ na worktree sia.',
      branchPlaceholder: 'kpɔɖeŋu: my-feature',
      baseBranchPlaceholder: 'Di branch-wo…',
      baseBranchNone: 'Mekpɔ branch aɖeke o',
      startWorkFailed: 'Mate ŋu awɔ worktree o',
      convertBranch: 'Trɔ branch ɖeka…',
      convertBranchTitle: 'Trɔ branch ɖeka',
      convertBranchDesc: 'Ʋu branch siwo wokplɔ do goe la, alo wɔ worktree na branch si le ablɔ me.',
      convertBranchPlaceholder: 'Di branch-wo…',
      convertBranchInstead: 'Trɔ branch si li xoxo',
      branchOpenExisting: 'ʋu',
      branchSwitchHome: 'trɔ yi aƒeme',
      branchCreateWorktree: 'worktree yeye',
      branchesLoading: 'Le branch-wo lɔlɔm…',
      noBranches: 'Mekpɔ branch aɖeke o',
      removeWorktree: 'Ɖe worktree ɖa',
      removeWorktreeFailed: 'Mate ŋu ɖe worktree ɖa o (tɔtrɔ siwo mekɔ ɖe commit me o?)',
      removeWorktreeConfirm:
        'Ɖe e ɖa le git me (etsɔ worktree directory ɖa; branch la gakpɔtɔ li), alo tsɔ lane ɣla tso sidebar la dzi eye nàtsɔ worktree la anɔ disk dzi.',
      removeWorktreeDirty:
        'Worktree sia ƒe tɔtrɔ siwo mekɔ ɖe commit me o li. Tsɔ ŋusẽ ɖe e ɖa (etsɔ tɔtrɔ mawo ɖa), alo tsɔ lane ɣla eye nàtsɔ e anɔ disk dzi.',
      forceRemove: 'Tsɔ ŋusẽ ɖe e ɖa',
      back: 'Dɔwɔnawo katã',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Ava ${label}`,
      reorder: label => `Järjesta ${label} uuesti`,
      toggle: label => `Vaheta ${label} seansse`
    },
    loading: 'Ele lɔm…',
    loadMore: 'Lɔ nu bubu',
    row: {
      pin: 'Klã',
      unpin: 'Ðe klã ɖa',
      copyId: 'Kɔpi ID',
      export: 'Ɖe go',
      branchFrom: 'Alɔ',
      rename: 'Trɔ ŋkɔ',
      archive: 'Ɖo ɖe xɔme',
      newWindow: 'Fesre yeye',
      hideTabBar: 'Ɣla tab bar',
      openInNewTab: 'Ʋu ɖe tab yeye me',
      openInSplit: 'Ʋu ɖe split me',
      copyIdFailed: 'Mate ŋu akɔpi session ID o',
      sessionActions: 'Session ƒe dɔwɔwɔwo',
      sessionRunning: 'Ɣeyiɣi le sisim',
      needsInput: 'Biaa wò nuŋɔŋlɔ',
      waitingForAnswer: 'Lalam wò ŋuɖoɖo',
      finishedUnread: 'Ewu — mexlẽe o',
      backgroundRunning: 'Dɔ le megbe le sisim',
      renamed: 'Wotrɔ ŋkɔe',
      renameFailed: 'Ŋkɔtrɔ mesɔ o',
      renameTitle: 'Trɔ ɣeyiɣi ŋkɔ',
      renameDesc: 'Na nuƒoƒo sia ŋkɔ nyui. Ƒo ɖe ƒuƒu be nàklɔe.',
      untitledPlaceholder: 'Ɣeyiɣi si ŋkɔ mele o',
      ageNow: 'fifi',
      ageDay: 'ŋk',
      ageHour: 'ga',
      ageMin: 'min',
      actionsFor: title => `Tegevused ${title} jaoks`,
      handoffOrigin: platform => `Üle antud ${platform}lt`,
      ownedByProfile: profile => `Profiil: ${profile}`,
      untitledChat: id => `Vestlus ${id}`
    },
    dateDivider: {
      today: 'Ŋdi sia ŋu',
      yesterday: 'Etsɔ',
      thisWeek: 'Kɔsiɖa sia ƒe gɔme',
      lastWeek: 'Kɔsiɖa si va yi',
      thisMonth: 'Ɣleti sia ƒe gɔme'
    },
    noMatch: query => `Ükski seanss ei vasta „${query}”.`,
    newSessionIn: label => `Uus seanss ${label}s`,
    showMoreIn: (count, label) => `Näita ${count} veel ${label}s`,
    loadCount: step => `Lae ${step} veel`
  },
  composer: {
    placeholderStarting: 'OpenAmer le gɔme dzɔm...',
    placeholderReconnecting: 'Gbugbɔ te ɖo OpenAmer ŋu…',
    placeholderFollowUp: 'Ɖo kpeɖe gbedasi',
    startVoice: 'Dzɔ gbe nuƒoƒo gɔme',
    queueMessage: 'Ɖo gbedasi ɖe ɖoɖo me',
    steer: 'Ɖo mɔ na nu si le yiyim fifia',
    stop: 'Tɔ',
    send: 'Ɖo',
    speaking: 'Le nu ƒom',
    transcribing: 'Le eŋlɔm',
    thinking: 'Le susum',
    muted: 'Wotɔ gbe',
    listening: 'Le to ɖom',
    muteMic: 'Tɔ maikrofon',
    unmuteMic: 'Ʋu maikrofon',
    stopListening: 'Tɔ toɖoɖom eye nàɖo',
    stopShort: 'Tɔ',
    endConversation: 'Wuwu gbe nuƒoƒo',
    endShort: 'Wuwu',
    stopDictation: 'Tɔ nuŋlɔɖi',
    message: 'Nya',
    transcribingDictation: 'Wole nu gbɔgblɔ ŋlɔm',
    voiceDictation: 'Gbe nu gbɔgblɔ',
    speakReplies: 'Xlẽ ŋuɖoɖoawo ɖe go',
    stopSpeakingReplies: 'Ɖe asi xlẽ ŋuɖoɖoawo ɖe go',
    lookupLoading: 'Wole nu dim…',
    lookupNoMatches: 'Nu aɖeke mesɔ o.',
    lookupTry: 'Te',
    lookupOr: 'alo',
    commonCommands: 'Se siwo wozãna',
    hotkeys: 'Mɔ kpuiwo',
    helpFooter: 'ʋua ɖoɖo blibo la · backspace ɖee ɖa',
    commandDescs: {
      '/help': 'sewo katã ƒe ŋkɔŋlɔ + mɔ kpuiwo',
      '/clear': 'dze ɣeyiɣi yeye gɔme',
      '/resume': 'yi edzi le ɣeyiɣi si va yi me',
      '/details': 'ɖo nuŋɔŋlɔ ƒe ɖeɖefia ƒe ɖoɖo',
      '/copy': 'kɔpi nu si wotia alo kpeɖeŋutɔ ƒe nya mamlɛtɔ',
      '/quit': 'do go le openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'dzro faɛlwo, foldawo, urls, git ŋu',
      'composer.slash': 'slash sewo ƒe ŋkɔŋlɔ',
      'composer.help': 'kpekpeɖeŋu kpui sia (delete be nàɖee ɖa)',
      'composer.sendNewline': 'Dɔ · Shift+Enter na fli yeye',
      'composer.sendQueued': 'Dɔ turn si kplɔe ɖo si le queue me',
      'keybinds.openPanel': 'Klaviatu ƒe mɔxenu katã',
      'composer.cancel': 'Xe popover · ɖe asi le run ŋu',
      'composer.history': 'Trɔ popover / ŋutinya'
    },
    attachUrlTitle: 'Klɔ̃ URL ɖe eŋu',
    attachUrlDesc: 'OpenAmer alɔ axa la eye wòatsɔe ade eme be enye context na turn sia.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Tsɔ URL blibo la de eme, be kpɔɖeŋu',
    attach: 'Klɔ̃',
    attachmentOnly: 'Turn si me klɔ̃ɖeŋu koe le',
    emptyTurn: 'Turn ƒuƒu',
    editingInComposer: 'Wole tata wɔm le composer me',
    editingQueuedInComposer: 'Wole turn si le queue me la tata wɔm le composer me',
    queueEdit: 'Trɔ',
    queueSendNext: 'Yi ŋgɔ',
    queueSend: 'Dɔ',
    queueDelete: 'Tutu',
    queueResume: 'Yi edzi',
    queueResumeTip: 'Stop wɔe wòtsi — yi edzi dɔ turn siwo le queue me',
    queueStuckTitle: 'Womeɖo nya si le ɖoɖo me o.',
    queueStuckBody: 'Zɔzɔ si le ɖoɖo me la tsi te ɖoɖo ɖo. Ega le ɖoɖo me — te eƒe ɖoɖo ake.',
    previewUnavailable: 'Nukpɔtɔ meli o.',
    dictating: 'Wole nu ƒom.',
    preparingAudio: 'Wole gbe ɖoɖo.',
    speakingResponse: 'Wole ŋuɖoɖo ƒom.',
    readingAloud: 'Wole nu xlẽm ɖe go.',
    themeSuggestions: 'Kɔmpiuta ƒe nɔnɔmetata ŋu aɖaŋuɖoɖo.',
    noMatchingThemes: 'Nɔnɔmetata siwo sɔ meli o.',
    themeTryPre: 'Te',
    themeTryPost: '.',
    attachLabel: 'Ɖo ɖe eŋu',
    files: 'Faɛl…',
    folder: 'Folda…',
    images: 'Nɔnɔmetatawo…',
    pasteImage: 'Te nɔnɔmetata ɖe',
    promptSnippets: 'Nyaŋuɖoɖo ƒe akpa suewo…',
    tipPre: 'Aɖaŋuɖoɖo: ŋlɔ',
    tipPost: 'be nàɖo faɛl siwo ŋu ɖe eŋu le ŋgɔ.',
    snippetsTitle: 'Gbeɖeɖe ƒe nya kpuiwo',
    snippetsDesc: 'Tia gbeɖeɖe gɔmeɖoɖo nàtsɔ akɔe ɖe nuŋlɔƒe me.',
    dropFiles: 'Ɖo faɛlwo ɖe anyi be woakpe wo ɖo',
    dropSession: 'Ɖo ɖe anyi be nàbla dzeɖoƒe sia ɖo',
    snippets: {
      codeReview: {
        label: 'Kɔdi ƒe kpɔkpɔ',
        description: 'Kpɔ tɔtrɔ si li fifia ɖa le megbe trɔtrɔwo, goɖoɖo-nu siwo bu, kple dodokpɔ siwo mele o ŋu.',
        text: 'Taflatse kpɔ esia ɖa le nu gbegblẽwo, megbe trɔtrɔwo, kple dodokpɔ siwo mele o ŋu.'
      },
      implementationPlan: {
        label: 'Dɔwɔwɔ ƒe ɖoɖo',
        description: 'Gblɔ mɔnu do ŋgɔ hafi ka asi kɔdi ŋu be diff la nanɔ kpɔtɔ.',
        text: 'Taflatse wɔ dɔwɔwɔ ɖoɖo kpui hafi trɔ kɔdi.'
      },
      explainThis: {
        label: 'Gblɔ esia me',
        description: 'Gblɔ ale si kɔdi si wotia la wɔa dɔe la me, eye nàbla ka ɖe faɛl vevitɔwo ŋu.',
        text: 'Taflatse gblɔ ale si esia wɔa dɔe la me, eye nàfia faɛl vevitɔwo mam.'
      }
    },
    wakingProfile: profile => `Äratan ${profile}…`,
    newSessionPlaceholders: [
      'Mida me ehitame?',
      'Anna OpenAmerile ülesanne',
      'Mida sa mõtled?',
      'Kirjelda, mida sa vajad',
      'Mida me peaksime tegema?',
      'Küsi mida tahad',
      'Alusta eesmärgiga'
    ],
    followUpPlaceholders: [
      'Saada järgnevalt',
      'Lisa rohkem konteksti',
      'Täpsusta päringut',
      'Mis järgmisena?',
      'Jätka',
      'Suru edasi',
      'Kohanda või jätka'
    ],
    queued: count => `${count} Ootel`,
    queuedPaused: count => `${count} Ootel — peatatud`,
    attachments: count => `${count} manuse${count === 1 ? '' : 's'}`,
    previewLabel: label => `Eelvaade ${label}`,
    couldNotPreview: label => `Ei saanud eelvaadet ${label}`,
    removeAttachment: label => `Eemalda ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Bibia dɔwɔƒe',
      description: 'Di, dzro tanyawo me, alo dzra wò bibiawo ɖo.',
      searchPlaceholder: 'Di bibiawo',
      saved: 'Bibia siwo wodzra ɖo',
      savedEmpty: 'Womedzra bibia aɖeke ɖo haɖe o',
      topicsTitle: 'Tanyawo',
      showLess: 'Fia ʋɛ',
      showMore: 'Fia geɖe',
      filterAll: 'Katã',
      filterCore: 'OpenAmer',
      filterOwn: 'Tɔnye',
      empty: 'Bibia aɖeke mesɔ o',
      emptyHint: 'Tia tanya bubu alo tutu didia.',
      newPrompt: 'Bibia yeye',
      newPromptTitle: 'Tanya',
      newPromptBody: 'Bibia ƒe nuŋlɔɖi kple [teƒe siwo wotsɔ ɖo ɖa]',
      savePrompt: 'Dzra bibia ɖo',
      cancelPrompt: 'Ɖe asi le',
      bookmark: 'Ɖo bibia ɖe dzesi',
      unsavePrompt: 'Ɖe dzesi ɖa',
      removePrompt: 'Tsrɔ̃ bibia',
      suggestedByCore: 'OpenAmer ɖoe vɛ',
      createdByYou: 'Wò ŋutɔe wɔe',
      insertHint: 'le bibia dzi etsɔe de nuŋlɔƒe me',
      topics: {
        analyze: 'Dzro nu me',
        ask: 'Bia',
        assist: 'Kpe ɖe eŋu',
        followUp: 'Ƒo nu ɖe eŋu',
        code: 'Kɔdi',
        create: 'Wɔ',
        edit: 'Trɔ asi le eŋu',
        learn: 'Srɔ̃',
        optimize: 'Wɔe nyuie',
        personalize: 'Wɔe na ame ŋutɔ',
        prepare: 'Sɔ gbɔ',
        troubleshoot: 'Di kuxi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Tɔ AI kpekpeɖeŋu dzikpɔkpɔ kple asi ƒe dzikpɔkpɔ ɖe [purpose] ŋu: ŋusẽwo, afi siwo dzi womekpɔna o, kple mɔ si dzɔ ɖe nya ɖe sia ɖe ŋu.',
          title: 'Tɔ AI kple asi ƒe dzikpɔkpɔ'
        },
        'compare-options': {
          body: 'Ŋlɔ nyuiewo kple vɔ̃wo tso [Option A] kple [Option B] ŋu na [project] ɖe ɖoɖo ɖeka ma dzi, eye nàɖo aɖaŋu ɖe ɖeka ŋu kple susu.',
          title: 'Lé ŋku ɖe tiatia A kple B ŋu'
        },
        'compare-history': {
          body: 'Tɔ ale si [projects or approaches] wɔ dɔe le [time range] me, eye nàɖe nusɔsrɔ̃ siwo gakɔnta la ɖa.',
          title: 'Tɔ nu siwo va yi ƒe dɔwɔwɔ'
        },
        'summarize-differences': {
          body: 'Xlɔ̃ nu vevi siwo to vovo le [tool 1] kple [tool 2] dome na [use case] ɖe kplɔ̃ dzi: ŋusẽ, ga, dɔwɔwɔ, kple afɔku.',
          title: 'Xlɔ̃ nu siwo to vovo le mɔnuwo dome'
        },
        'root-cause': {
          body: 'Dzra [symptom] me, eye nàma gɔmeɖoanyi kelele kple emenu nu. Na susu ɖe sia ɖe, ŋlɔ nu si nàkpɔe ɖe eŋu be eganye o.',
          title: 'Ma kelele kple dzesi'
        },
        'measure-claim': {
          body: 'Nye nya lae nye [claim]. Gblɔ nu si nàdzidze le eŋu be enye nyateƒe alo o, eye nàwɔe, eye nàƒo nu tso xexlẽme la ŋu.',
          title: 'Trɔ nya la ɖe nu dzidzeƒe me'
        },
        'clarify-scope': {
          body: 'Do ŋgɔ nàwɔ [task] la, bia nyabiase atɔ̃ siwo ƒe ŋuɖoɖo aɖɔli ɖoɖo la wu.',
          title: 'Ɖe nu gɔme hafi nàwɔe'
        },
        'challenge-assumptions': {
          body: 'Liist susuwo katã si plan sia wɔna tso [area] ŋu. own nene si woɖo nu be wonye nyatso na nene siwo nye susuwo.',
          title: 'Fofon susuwo siwo mivaɖe'
        },
        'whats-missing': {
          body: 'Nu ka gbeɖe le sia me be woawoa [goal] be wòvɔ? Liist nu siwo hia le nyatso, tests, docs kple error handling me ɖeka ɖeka.',
          title: 'Nu ka gbeɖe'
        },
        'decision-record': {
          body: 'Wra decision record kpuiɖe na [decision]: context, options si woɖɔ nu nɛ, choice, consequences, kple nu si akabu e.',
          title: 'Wra decision record'
        },
        'second-opinion': {
          body: 'Wɔ nu hlobia tso [plan or code] ŋu. Afi ka nye afi si wòagblẽ first, eye nu ka nye guard si kpuiɖe tso esi me?',
          title: 'Nya nu bubu'
        },
        'plan-my-day': {
          body: 'Sort dɔwɔwɔ siwo gbeɖe le project sia me ayi kple impact eye kpɔ nu etɔ̃ si menye be maewɔ egbe, kple reason na ɖeka ɖeka.',
          title: 'Plan nye ŋkeke'
        },
        'summarize-thread': {
          body: 'Summarize nyigba sia: decisions si woɖo, nyigba siwo gbeɖe, kple nu si akpɔ ɖe eye. Maewɔ wòle words 150 sia me.',
          title: 'Summarize nyigba sia'
        },
        'draft-reply': {
          body: 'Wra reply na [message] le nye voice me: kpuiɖe, factual, eye mave nu si meɖe nu be nu ka. Liist nu ɖeka si mehia tso wo dome.',
          title: 'Wra reply'
        },
        checklist: {
          body: 'Trɔ [goal] wònye ordered checklist kple verification step na nu ɖeka ɖeka, be nu ka mavaɖe be wòvɔ be nyatso mele eme o.',
          title: 'Trɔ sia wònye checklist'
        },
        'meeting-notes': {
          body: 'Trɔ notes siawo wònye action items kple owner eye next step, eye liist nu siwo mavaɖo decision nɛ o.',
          title: 'Notes wònye actions'
        },
        'resume-work': {
          body: 'Xlẽ state si le project sia me eye ɖe nye nu kpuiɖe afi si mivɔ, nu si woɖo nu be nye nyatso, kple next step ɖeka.',
          title: 'Resume afi si mivɔ'
        },
        'find-open-todos': {
          body: 'Search project sia na TODO, FIXME kple code paths si mevɔ o, eye rank wo ayi kple risk ne mivɔ wo o.',
          title: 'Kpɔ nu siwo gbeɖe'
        },
        'recap-session': {
          body: 'Recap session si vɔ tso [topic] ŋu: nu ka trɔ le disk me, nu ka nye nu si woɖo nu nɛ ko, eye nu ka hia proof.',
          title: 'Recap session si vɔ'
        },
        'catch-up-changes': {
          body: 'Fofon nu si trɔ le repo sia me tso [date or commit] eye separate behaviour changes tso refactors kple formatting.',
          title: 'Kuku nu nyanyanyawo'
        },
        'restore-context': {
          body: 'Kpɔ [task] ƒe context tso repo kple notes me: nu si wòwɔna, nu si wòɖo kpɔ wòna, kple afi si wòɖea kpɔtɔna.',
          title: 'Gblɔ̃ nye context'
        },
        'code-review': {
          body: 'Kpɔ nu nyanyanya siwo le dzi mi eye wòkpɔ be nuɖuɖu vovovowo le eme alevi. Gblɔ nu si wòkpɔ tso nu gblẽ ƒe gbegbe, kple file kple line si me wòle.',
          title: 'Nyo kodewo'
        },
        'implementation-plan': {
          body: 'Ŋlɔ nuwɔwɔ ƒe plan gbeɖe tsɔtse be nàɖe asi le code dzi: filewo, nu nyanyanyawo ƒe gɔmeɖoɖo, akpa siwo ƒe nu gblẽna, kple nu si wòkpɔ be wòɖo.',
          title: 'Nuwo si wòawoa'
        },
        'explain-this': {
          body: 'Kpɔtɔ nu si wòwɔna eye wòkpe nye asi ɖe file siwo le nu dzi: entry point, data flow, kple akpa siwo me nu gblẽna',
          title: 'Kpɔ code sia ƒe gɔme'
        },
        'write-tests': {
          body: 'Ŋlɔ tests siwo le dzi mi, kple eye wòɖo kpɔ be wògblẽ tsɔtse be nàɖo wò. Wɔ wò eye wòkpe nye output',
          title: 'Ŋlɔ tests siwo le dzi mi'
        },
        'find-bug': {
          body: 'Kpɔ nu si ta [symptom] ɖea. Ŋlɔ nu si nàkpɔ be wònye nu nyanya, ɖo wò kpɔ, eye wòɖe asi le code dzi',
          title: 'Kpɔ bug'
        },
        'tighten-diff': {
          body: 'Kpɔ be nu nyanyanya sia nàɖe wò ɖe gɔme be wòanye nu si dziɖoɖo le eme. Gblɔ nu si nàdele dome kple ta why',
          title: 'Kpɔ be diff sia nye nu gblẽ'
        },
        'scaffold-feature': {
          body: 'Kpɔ [feature] ƒe scaffold tso gɔme va ɖeka: data model, entry point, tests kple docs. Ŋlɔ file siwɔwo ƒe ŋkɔ',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Ŋlɔ README na project sia: nu si wòwɔna, nu si wòɖo kpɔ wòna, nu si wòkpɔ be wòɖo, kple nu si wòɖea kpɔtɔna',
          title: 'Ŋlɔ README'
        },
        'api-endpoint': {
          body: 'Kpɔ endpoint na [resource]: route, validation, error cases kple test na nu siawo. Wɔ wò ɖe pattern siwo le eme',
          title: 'Kpɔ endpoint'
        },
        'ui-component': {
          body: 'Wɔ [component] kple primitives siwo le eme: states na loading, empty, error kple full, kple keyboard access',
          title: 'Wɔ UI component'
        },
        'sample-data': {
          body: 'Wɔ sample data na [entity]: rows 20 siwo kpɔtɔ nu gblẽ siwo UI sia ɖo kpɔ',
          title: 'Wɔ sample data'
        },
        'rename-across': {
          body: 'Trɔ ŋkɔ [old name] nye [new name] afiawu si woxɔna eŋu, le tests, docs kple config me. Kpe ŋu aɖo liɖeɖe sia le dɔwɔwɔa megbe.',
          title: 'Trɔ ŋkɔwo le codebasea me'
        },
        'extract-function': {
          body: 'Vu [block] ɖe kpukpui nu wònye function si me ŋkɔ le eye wòate ŋu adze test ɖe eŋu. Meyatɔ dɔwɔwɔa eye ɖo reasons si wu be ŋkɔ sia nye nyie.',
          title: 'Vu function ɖe'
        },
        'migrate-api': {
          body: 'Trɔ [call site] wòayi [new API] me. Liɖeɖe nu vevi siwo trɔ eye dze test ɖe nu siawu me.',
          title: 'Trɔ wòayi API yeye la me'
        },
        'update-deps': {
          body: 'Kpɔ be [dependency] le version si nye nyie eye wòli kple nu siwo le eya me, wɔ checks, eye ɖo nu siwo gblẽ kple diff si kplɔ wòɖo.',
          title: 'Kpɔ dependencieswo'
        },
        'format-pass': {
          body: 'Wɔ formatter le [path] me wònye commit ɖeka wòɖe nu siwo trɔle nu kple nu siwo trɔnu. Kpe ŋu aɖo be formatting pɛ nye nu si trɔ.',
          title: 'Wɔ formatter pɛ'
        },
        'tour-codebase': {
          body: 'Kplɔm ayi codebase sia me: fia fia ha five siwo kpe ŋu aɖo nu geɖe, le order si nye nyie me, kple ŋkuɖeɖe ɖeka le nu siawu me.',
          title: 'Kplɔm ayi codebasea me'
        },
        'teach-concept': {
          body: 'Fia [concept] nam tso nu si menya le [related thing] me, kple example ɖeka kple nu si nye gbeɖe.',
          title: 'Fia concept la nam'
        },
        'trace-dataflow': {
          body: 'Kpɔ [value] tso afi si wòayi system la me va afi si wòɖo eye wòɖo eya nu. Na ŋkɔ fiafia siawo le file kple function me.',
          title: 'Kpɔ data flow la'
        },
        'quiz-me': {
          body: 'Bia [topic] ŋu nu five siwo le gbeɖe, eye ɖo nu siwo menya nu eŋu.',
          title: 'Bia nu nam'
        },
        'reading-list': {
          body: 'Na liɖeɖe nu siwo menwu nu le [topic] ŋu: tso nu siwo nye primary sources, eye fia nu si wòɖo ŋku kple nu si wòmeɖo ŋku.',
          title: 'Na liɖeɖe nu siwo menwu nu'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] eye na ŋkɔ nu etɔ̃ siwo ɖu energy geɖe kple numbers. Meyatɔ nuɖeɖe ɖeka va afi si measurement la repeat.',
          title: 'Profile hot path la'
        },
        'reduce-tokens': {
          body: 'Kpɔ be token cost si le [prompt or request] me ayi half wòmeɖe nu siwo trɔ answer la. Kpe ŋu aɖo nu siwo le egbe kple nu siwo trɔ.',
          title: 'Kpɔ be token cost ayi kuku'
        },
        'cache-plan': {
          body: 'Design cache na [call]: key, invalidation, staleness risk kple test si kpe ŋu aɖo be stale read meɖe nu.',
          title: 'Kabu cache'
        },
        'query-tuning': {
          body: 'Ma [query] ayé kaba, eye wòaɖe plan sia tso gbɔme kple emegbe. Ne plan sia meɖɔ o, gblɔ eyé dzo.',
          title: 'Tɔtrɔ query sia'
        },
        'bundle-size': {
          body: 'Ɖe nudidi tso nu si kpɔ [bundle] ƒe gbegbe ɖe [size] eye kpɔtɔ e ɖe le agbagba me be nu meaɖɔ o. Gblɔ gbegbe sia ƒe nkekẽ.',
          title: 'Kpɔtɔ bundle sia'
        },
        'set-tone': {
          body: 'Tso fiá, ɖo nu me le [tone, e.g. blunt and short]. Kpɔtɔ kodewo kple commit-wo le English me.',
          title: 'Ɖo nu gblɔmewo'
        },
        'set-format': {
          body: 'Ɖe eyiatɔ gbã, eye ɖe nuɖiɖi etɔxɔ nu eve alo etɔ̃. Meɖe nu gbeɖe tso gbɔme o, eye meɖe nu gblɔmewo le nuwuwu o.',
          title: 'Ɖo eyiatɔ ƒe nuwɔwɔ'
        },
        'define-boundaries': {
          body: 'Kpɔ nuwo siawo ŋu le project sia me: wòawoa [do this] egbeegbe, eye meawɔ [do that] alakoe. Wɔ wo be mègblɔ nu ɖe nu o.',
          title: 'Ɖe nu si wòawɔ kple si meawɔ o'
        },
        'remember-context': {
          body: 'Kpɔ nu siawo wo le context me: [fact]. Wɔ wòle nuwɔwɔwo me emegbe be mègblɔ nu o.',
          title: 'Kpɔ context sia ŋu'
        },
        'explain-my-style': {
          body: 'Xlẽ nu gblɔmewo si dziɖe eye ɖe nu tso nu si meawɔna le dɔwɔwɔ me le nuɖiɖi itɔ̃ me, eye gblɔ nu si wòaɖɔ be wòagblɔ nu le emegbe.',
          title: 'Xlẽ nuwɔwɔ-style-li'
        },
        'release-checklist': {
          body: 'Wra release checklist na [version]: nu si wònyo, nu si wòaɖo, nu si wòagblɔ, kple nu si wòawɔ ne nu meyi nyuie o.',
          title: 'Ŋuɖeɖe ƒe kpɔkpɔŋkɔ'
        },
        'migration-plan': {
          body: 'Wra migration plan na [change]: nuwɔwɔwo ƒe gɔmeɖoɖo, nu si wòawɔ dvẽ dvẽ be wòayi nyuie, kple nu si wòawɔ be wòanyo nuwɔwɔ ɖeka ɖeka.',
          title: 'Ʋuʋu ƒe ɖoɖo'
        },
        'test-plan': {
          body: 'Wra test plan na [feature]: nuwo si dziɖe, test ɖeka na ɖeka, kple eye wòawɔ eyiatɔ gbã.',
          title: 'Dodokpɔ ƒe ɖoɖo'
        },
        'risk-register': {
          body: 'Li nu gbeɖe si dziɖe le [plan] me kple nu si wòawɔ, nu si wòagblɔ, kple nu gblɔmewo si dziɖe tso gbɔme.',
          title: 'Afɔku ƒe ŋkɔŋlɔ'
        },
        'rollback-plan': {
          body: 'Ŋlɔ trɔyi ƒe ɖoɖo na [change]: mɔɖeɖe pɛpɛwɔwɔ le megbe, nyatakaka kawo la woakpɔ wo ɖo, kple ale si woatsɔ aɖe kpe le be trɔyi la wɔ dɔ.',
          title: 'Trɔyi ƒe ɖoɖo'
        },
        'debug-repro': {
          body: 'Wɔ nɔnɔme si sue wu tso [bug] ŋu eye fia be e kuna. Mègaɖɔe ɖo o hafi nɔnɔmea nanyo.',
          title: 'Wɔ nɔnɔme aɖe'
        },
        'read-stacktrace': {
          body: 'Xlẽ stack trace sia, tsɔ ŋkɔ na frame gbãtɔ si nye mía tɔ, eye gblɔ nɔnɔme si code la le ɣemaɣi.',
          title: 'Xlẽ stack trace la'
        },
        'flaky-test': {
          body: 'Kpɔ nu si tae [test] mede blibo o: ɣeyiɣi, nɔnɔme si wozãna ɖekae, alo nɔnɔme ƒo xlã? Gblɔ ɖaseɖiɖi la, eye ɖɔ nu si tae.',
          title: 'Ɖɔ flaky test ɖo'
        },
        'env-diff': {
          body: 'Tsɔ nɔnɔme si me [thing] wɔa dɔ le la sɔ kple esi me wòkuna le: versiɔnwo, mɔwo, nɔnɔme ƒe nu trɔnawo, mɔɖeɖewo.',
          title: 'Tsɔ nɔnɔmewo sɔ'
        },
        'recover-state': {
          body: 'Nɔnɔme sia gbã: [symptom]. Kpɔ nu si gakpɔtɔ le eme, wɔ eƒe kpɔɖeŋu, eye ɖɔe ɖo kple ɖoɖo ɖeka si woate ŋu akpɔe ɖeka ɖeka.',
          title: 'Gbɔ nɔnɔme si gbã la gbɔ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Dɔwɔlawo',
    running: 'Le dɔ wɔm',
    stop: 'Ɖe asi le eŋu',
    dismiss: 'Ɖe e ɖa',
    coding: {
      title: 'Dɔwɔwɔ ƒe ati',
      noBranch: 'Alɔdze aɖeke mele o',
      detached: 'ete ɖe eɖokui ŋu',
      clean: 'Dzɔ',
      review: 'Ƒo ŋku edzi',
      close: 'Tu',
      openChanges: 'Ʋu tɔtrɔwo',
      openFile: 'Ʋu fael',
      stage: 'Ðo ɖa',
      unstage: 'Ðe le ɖa',
      stageAll: 'Ðo wo katã ɖa',
      viewAsTree: 'Kpɔe abe ati ene',
      viewAsList: 'Kpɔe abe list ene',
      revert: 'Gbugbɔ',
      revertAll: 'Gbugbɔ wo katã',
      revertConfirm: 'Ðe tɔtrɔ siwo le fael sia dzi ɖa, eye nàgbugbɔe ɖo ɖe commit ƒe nɔnɔme? Mate ŋu atrɔe o.',
      revertAllConfirm: 'Ðe tɔtrɔwo katã ɖa, eye nàgbugbɔ faelwo ɖo ɖe commit ƒe nɔnɔme? Mate ŋu atrɔe o.',
      staged: 'Woɖo ɖa',
      noChanges: 'Tɔtrɔ aɖeke meli o',
      notRepo: 'Menye git repository o',
      noDiff: 'Diff aɖeke meli o',
      scopeUncommitted: 'Womewɔ commit o',
      scopeBranch: 'Alɔ',
      scopeLastTurn: 'Nuƒoƒo mamlɛtɔ',
      commit: 'Wɔ commit',
      commitAndPush: 'Wɔ commit & Ʋu ɖa',
      generateCommitMessage: 'Wɔ commit nyatakaka',
      stopGenerating: 'Dzudzɔ dzadzra',
      createPr: 'Wɔ PR',
      openPr: 'Ʋu PR',
      ghMissing: 'Ƒo GitHub CLI (gh) ɖe mɔ̃ dzi, eye nàge ɖe eme be nàʋu PRwo',
      agentShip: 'Bia OpenAmer be wòaʋu PR',
      agentShipPrompt:
        'Kpɔ tɔtrɔ siwo li fifia ɖa, wɔ commit wo kple conventional-commit nyatakaka dzedzeme, Ʋu alɔdze la ɖa, eye nàʋu pull request.',
      newBranch: 'Alɔdze yeye',
      worktrees: 'Dɔwɔƒe atiwo',
      changed: count => `${count} muudetud`,
      ahead: count => `${count} ees`,
      behind: count => `${count} taga`,
      commitPlaceholder: 'Mmisa (⌘↵ di commit)',
      branchOffFrom: base => `Uus haru ${base}-st`,
      switchTo: branch => `Vaheta ${branch}-le`,
      switchFailed: branch => `Ei saanud vahetada ${branch}-le`
    },
    background: count => `${count} Taust`,
    subagents: count => `${count} Alamagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ülesanded ${done}/${total}`,
    exit: code => `välju ${code}`
  },
  updates: {
    stages: {
      idle: 'Wòle ɖoɖo wɔm…',
      prepare: 'Wòle ɖoɖo wɔm…',
      fetch: 'Wòle ɖeɖe ɖa…',
      pull: 'Egbɔ kpuie…',
      pydeps: 'Wòle nuwuwu…',
      update: 'Wòle OpenAmer wɔm yeyee…',
      rebuild: 'Wòle desktop app la gbugbɔ wɔm…',
      restart: 'OpenAmer gbugbɔgɔme…',
      done: 'Yeyegɔ vɔ',
      manual: 'Yeyegɔ tso wò terminal',
      guiSkew: 'Yeyegɔ na desktop app la',
      error: 'Wotɔ yeyegɔ ɖe eme'
    },
    checking: 'Wole yeyegɔwo dim…',
    checkFailedTitle: 'Mete ŋu kpɔ yeyegɔwo o',
    tryAgain: 'Gbugbɔ dze agbagba',
    notAvailableTitle: 'Yeyegɔ meli o',
    unsupportedMessage: 'OpenAmer ƒe version sia mate ŋu awɔ yeyegɔ le app la me o.',
    connectionRetry: 'Kpɔ wò kadodo eye nàgadze agbagba ake.',
    latestBody: 'Èle version yeye la zãm.',
    latestBodyBackend: 'Backend la le version yeye la zãm.',
    allSetTitle: 'Èsɔ ɖo',
    availableTitle: 'Yeyegɔ yeye li',
    availableBody: 'OpenAmer ƒe version yeye sɔ ɖo be woaɖoe.',
    availableTitleBackend: 'Backend yeyegɔ li',
    availableBodyBackend: 'OpenAmer backend si le kadodo me la ƒe version yeye sɔ ɖo be woaɖoe.',
    availableBodyNoChangelog: 'Version yeye sɔ ɖo. Ɖeɖefia ŋɔŋlɔwo meli na install ƒomevi sia o.',
    updateNow: 'Yeyegɔ fifia',
    maybeLater: 'Ɣeyiɣi bubu',
    manualTitle: 'Wɔ yeyee tso wò terminal',
    manualBody:
      'Ètsɔ OpenAmer ɖo ɖe command line dzi, eyata updates wɔa dɔ le afisia hã. Tsɔ esia ƒu ɖe wò terminal me:',
    manualPickedUp: 'OpenAmer axɔ version yeyea ne ègadze eƒe dɔwɔwɔ gbeɖuɖu.',
    guiSkewTitle: 'Wɔ desktop app la yeyee',
    guiSkewBody:
      'Wɔ backend la yeyee, gake desktop app package esia me tɔtrɔ o. Wɔ OpenAmer desktop app la yeyee alo gatsɔe ɖo (wò AppImage / .deb / .rpm) bene wòasɔ kple e.',
    copy: 'Kɔpi',
    copied: 'Wokɔpi',
    done: 'Ewu',
    applyingBody:
      'OpenAmer updater la axɔ dɔwɔwɔ le eƒe window ŋutɔ me eye wòagagblɔ OpenAmer ɖe eɖokui si ne ewɔ nuwuwu. Taflatse mègagblɔ OpenAmer ɖe ŋuwò o ne edze update wɔwɔ gɔme.',
    applyingBodyBackend:
      'Remote backend la le update la wɔwɔm eye wòagadze dɔwɔwɔ gɔme. OpenAmer agaƒo ka ɖe eŋu eɖokui si ne egava.',
    applyingClose: 'Window esia atu ne update la le dɔwɔm, ekema OpenAmer agagblɔ eɖokui si.',
    errorTitle: 'Update la me wu nu o',
    errorBody: 'Mègaʋã o — naneke me bu o. Àte ŋu agadze agbagba fifia.',
    notNow: 'Fifia o',
    applyStatus: {
      preparing: 'Le backend update wɔwɔm…',
      pulling: 'Backend le update wɔwɔm…',
      restarting: 'Backend le dɔwɔwɔ gɔme dzem be wòaxɔ update la…',
      notAvailable: 'Update me li na backend esia o.',
      failed: 'Backend update la me dze o.',
      noReturn: 'Megbeƒe la megatrɔ va intanɛt dzi o. Etɔtrɔ la ate ŋu anya wu enu o — kpɔ megbeƒe host la.'
    },
    appErrors: {
      updateLocked:
        'Wotɔ etɔtrɔ la ɖe eɖi: OpenAmer fesɛ̃ bubu alo terminal si le openamer wɔm lɔ̃ ɖe install sia dzi. Tu eŋu eye nàgadze agbo.',
      updateFailed: 'Etɔtrɔ la mewɔ nu o. Mèkpa fu o — naneke mebɔ o. Àte ŋu agadze agbo fifia.'
    },
    moreChanges: count => `+ ${count} muudatust${count === 1 ? '' : 's'} kaasatud.`
  },
  install: {
    stageStates: {
      pending: 'Le lalam',
      running: 'Le install wɔm',
      succeeded: 'Wuwu',
      skipped: 'Wotɔ eŋu',
      failed: 'Medze o'
    },
    oneTimeTitle: 'OpenAmer hiã install ɣekaɖe ko',
    installCommand: 'Install sedede',
    copyCommand: 'Kɔpi sedede',
    viewDocs: 'Kpɔ install dokumentiwo',
    installTo: 'Ade install ɖe',
    retryAfterRun: 'Mewɔe -- gagadze agbo',
    setupChoiceTitle: 'Ðo OpenAmer Desktop ɖo',
    setupChoiceDesc: 'Tsɔ app sia kpe ɖe OpenAmer gateway si nèwɔm xoxo ŋu, alo install OpenAmer le computer sia dzi.',
    connectExistingTitle: 'Kpe ɖe OpenAmer si li xoxo ŋu',
    connectExistingShort: 'Kpe ɖe si li xoxo ŋu',
    connectExistingDesc: 'Zã megbeƒe adzɔge kple session token alo browser sign-in. Local install aɖeke madze o.',
    installLocalTitle: 'Install OpenAmer le afi sia',
    installLocalDesc: 'Ɖe OpenAmer ɖe anyi, wɔ eƒe Python nɔnɔme, eye nàƒu backend la ɖe go le kɔmpiuta sia dzi.',
    localStartUnavailable:
      'Tsɔƒe ƒe installation mate ŋu dze egɔme o. Gbugbɔ OpenAmer Desktop dze egɔme eye nàgadze ƒe.',
    remoteSetupTitle: 'Ku ɖe OpenAmer si li xoxo ŋu',
    remoteSetupDesc: 'Ŋlɔ wò gateway URL ɖe eme. OpenAmer Desktop akpɔe nenye be token alo browser sign-in hia.',
    remoteUrlTitle: 'Gateway ƒe URL',
    remoteUrlDesc: 'Zã OpenAmer gateway ƒe base URL, eye nàtsɔ https:// kpe ɖe eŋu ne eteɖe xa.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Le gateway authentication kpɔm...',
    probeError: 'Mate ŋu aɖo OpenAmer gateway ma ŋu o.',
    identityProvider: 'wò identity provider',
    authTitle: 'Nyaŋutɔ dodo',
    authSignedIn: 'Browser ƒe sign-in wu enu.',
    connected: 'Eku ɖe eŋu',
    signIn: 'Ge ɖe eme',
    enterUrlFirst: 'Ŋlɔ gateway URL ɖe eme gbã.',
    signInIncomplete: 'Sign-in ƒe fesre la tu va yi hafi authentication wu enu.',
    tokenTitle: 'Session ƒe token',
    tokenDesc: 'Ɖo session token si tso remote gateway ƒe .env file me ɖe eme.',
    pasteSessionToken: 'Ɖo session token ɖe eme',
    incompleteSignInTest: 'Ge ɖe eme hafi adze OAuth-gated gateway sia.',
    incompleteTokenTest: 'Ŋlɔ session token hafi nàdo gateway sia dzikpɔ.',
    testConnection: 'Do kadodo ƒe dzikpɔ',
    applyRemote: 'Wɔe eye nàgadɔ kadodo',
    backToSetup: 'Trɔ yi',
    failedTitle: 'Dɔɖiɖe medze o',
    settingUpTitle: 'Wɔ OpenAmer Agent ɖoɖo',
    finishingTitle: 'Nu wuwu',
    failedDesc:
      'Install ɖoɖo ɖeka do kpoo. Le Windows dzi la, esia ate ŋu adzɔ ne OpenAmer CLI alo desktop instance bubu le dɔ wɔm. Tɔ́ OpenAmer instance siwo le dɔ wɔm la ɖe, eye nàgadze agbagba. Kpɔ nyatakaka siwo le anyi alo desktop log la be nàkpɔ nu siwo katã dzɔ.',
    activeDesc:
      'Esia nye ɖoɖo si wɔa zi ɖeka ko. OpenAmer installer le dependencies dzidzim eye wòle wò machine ɖoɖom. Launches siwo kplɔe ɖo la ato step sia dzi.',
    fetchingManifest: 'Installer manifest lalam...',
    error: 'Kuxi',
    hideOutput: 'Ɣla installer output',
    showOutput: 'Fia installer output',
    noOutput: 'Output aɖeke meli haɖe o.',
    cancelling: 'Ɖe asi le eŋu...',
    cancelInstall: 'Ɖe asi le install ŋu',
    transcriptSaved: 'Wodzra transcript blibo ɖo ɖe',
    copiedOutput: 'Wokɔe!',
    copyOutput: 'Kɔpi output',
    reloadRetry: 'Gadzra eŋu eye nàgadze agbagba',
    unsupportedDesc: platform =>
      `Automatiseeritud esimese käivitamise installimine pole ${platform}-l veel saadaval. Ava Terminal ja käivita allolev käsk, siis käivita see rakendus uuesti. Järgmised käivitused jäavad selle sammu vahele.`,
    authNeedsOauth: provider => `Logi sisse ${provider}-ga enne selle lüüsi testamist.`,
    signInWith: provider => `Logi sisse ${provider}-ga`,
    testSucceeded: (baseUrl, version) => `Ühendatud ${baseUrl}${version ? ` (${version})` : ''}-ga.`,
    progress: (completed, total) => `${completed} ${total} sammust valmis`,
    currentStage: stage => ` -- praegu: ${stage}`,
    lines: count => `${count} rida${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Mina míasɔ ɖoɖo na wò kple OpenAmer Agent',
    headerDesc: 'Do model provider ƒe kadodo be nàdze nuƒoƒo gɔme. Ɖoɖo geɖewo xɔa click ɖeka ko.',
    preparingInstall: 'OpenAmer le install wuwu ge. Esia xɔa aɖabaƒoƒo ɖeka me le gɔmedzedze.',
    starting: 'OpenAmer le gɔmedzedze…',
    lookingUpProviders: 'Le providers dim...',
    collapse: 'Ɖe e ɖe anyi',
    otherProviders: 'Provider bubuwo',
    haveApiKey: 'API safui le asinye',
    chooseLater: 'Maɖo provider aɖe emegbe',
    recommended: 'Wokafu',
    connected: 'Edo kadodo',
    featuredPitch: 'Subscription ɖeka, model 300+ siwo le ŋgɔ — mɔ si wokafu be wòazã OpenAmer',
    fireworksPitch: 'Model API tẽ — model siwo le ŋgɔ siwo Fireworks wɔ',
    openRouterPitch: 'Safui ɖeka, model alafa geɖewo — default sesĩ',
    apiKeyOptions: {
      fireworks: {
        short: 'model API tẽ',
        description: 'Mɔ tẽ yi model siwo Fireworks AI wɔ ŋu.'
      },
      openrouter: {
        short: 'safui ɖeka, model geɖewo',
        description: 'Ewɔa model alafa geɖewo le safui ɖeka megbe. Default nyui na install yeyewo.'
      },
      openai: {
        short: 'GPT-klasi modelwo',
        description: 'Mɔ tẽ yi OpenAI modelwo ŋu.'
      },
      gemini: {
        short: 'Gemini ƒe modelwo',
        description: 'Mɔ tɔxɛ yi Google Gemini modelwo ŋu.'
      },
      xai: {
        short: 'Grok ƒe modelwo',
        description: 'Mɔ tɔxɛ yi xAI Grok modelwo ŋu.'
      },
      local: {
        short: 'wo ŋutɔ ƒe host',
        description:
          'Ɖo OpenAmer ɖe local alo wo ŋutɔ ƒe host OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, kple bubuawo) ŋu.'
      }
    },
    backToSignIn: 'Trɔ yi gege ɖe eme',
    getKey: 'Xɔ safui',
    replaceCurrent: 'Ɖɔli nu si li fifia',
    pasteApiKey: 'Lã API safui',
    localApiKeyPlaceholder: 'API safui (ate ŋu anye — ne wò endpoint bia ɖeka)',
    couldNotSave: 'Mate ŋu axɔ ŋkɔɖeɖe ɖo o.',
    connecting: 'Ele konekt wɔm',
    update: 'Ɖo yeyee',
    flowSubtitles: {
      pkce: 'Ƒu wò browser be nàge ɖe eme, eye wòayi edzi le afi sia',
      device_code: 'Ƒu kpeɖodzi axa ɖe wò browser me — OpenAmer konekt yɔe',
      external: 'Ge ɖe eme zi ɖeka le wò terminal, eye nàtrɔ va chat'
    },
    signInFailed: 'Gege ɖe eme do kpo. Gakpɔ egbɔ.',
    pickDifferentProvider: 'Tia provider bubu',
    authorizeThere: 'Na ɖe mɔ OpenAmer le afi ma.',
    copyAuthCode: 'Ƒo kɔpi mɔɖeɖe kɔd la eye nàŋlɔe ɖe ete.',
    pasteAuthCode: 'Ŋlɔ mɔɖeɖe kɔd ɖe',
    reopenAuthPage: 'Ʋu mɔɖeɖe axa la ake',
    reopenSignInPage: 'Ʋu geɖeɖe axa la ake',
    waitingAuthorize: 'Le lalam be nàɖe mɔ...',
    signedIn: 'Mege ɖe eme',
    reopenVerification: 'Ʋu kpeɖodzinu axa la ake',
    copy: 'Kɔpi',
    defaultModel: 'Model gbãtɔ',
    freeTier: 'Maa ɖoɖo',
    free: 'Maa',
    change: 'Trɔ',
    startChatting: 'Dze egɔme',
    startingSignIn: provider => `Sisselogimine ${provider}-le alustatud...`,
    verifyingCode: provider => `Koodi kontrollimine ${provider}-ga...`,
    connectedProvider: provider => `${provider} ühendatud`,
    connectedPicking: provider => `${provider} ühendatud. Vaikimisi mudeli valimine...`,
    signInWith: provider => `Logi sisse ${provider}-ga`,
    openedBrowser: provider => `Avame ${provider} teie brauseris.`,
    autoBrowser: provider =>
      `Avame ${provider} teie brauseris. Autoriseerige OpenAmer seal ja ühendatakse automaatselt — midagi kopeerida või kleepida.`,
    externalPending: provider =>
      `${provider} logib sisse oma CLI kaudu. Käivitage see käsk terminalis, siis tagasi ja valige "Olen sisse loginud":`,
    deviceCodeOpened: provider => `Avame ${provider} teie brauseris. Sisestage seal see kood:`,
    pro: 'ɛpro',
    price: (input, output) => `${input} sisse / ${output} välja per Mtok`,
    docs: provider => `${provider} dokumendid`
  },
  modelPicker: {
    title: 'Trɔ model',
    current: 'fifia:',
    unknown: '(manyamanya)',
    search: 'Filtre dɔwɔlawo kple modelwo...',
    noModels: 'Womekpɔ model aɖeke o.',
    addProvider: 'Tsɔ dɔwɔla kpe ɖe eŋu',
    loadFailed: 'Mate ŋu lɔ modelwo o',
    noAuthenticatedProviders: 'Provider siwo wokpe ɖo meli o.',
    proNeedsSubscription: 'Pro modelwo biaa OpenAmer subscription si woxe fe na.',
    free: 'Gratis',
    freeTier: 'Gratis ɖoɖo',
    priceTitle: 'Nunana / Nudodo ƒe asixɔxɔ na token miliɔn ɖeka',
    wasPrice: 'nɔ',
    pro: 'ɛpro'
  },
  shell: {
    modelOptions: {
      noOptions: 'Tiatia aɖeke meli na model sia o',
      options: 'Tiatiawo',
      thinking: 'Susu',
      fast: 'Kabakaba',
      effort: 'Agbagbadzedze',
      minimal: 'Suesue',
      low: 'Anyi',
      medium: 'Titina',
      high: 'Kɔkɔ',
      xhigh: 'Kɔkɔ ŋutɔ',
      max: 'Kɔkɔtɔ',
      updateFailed: 'Model ƒe tiatia ɖɔɖɔɖo do kpo nu',
      fastFailed: 'Kabakaba mɔnu ƒe ɖɔɖɔɖo do kpo nu',
      ultra: 'ʊltrɔ'
    },
    gatewayMenu: {
      gateway: 'Mɔxenu',
      connected: 'Edo go',
      connecting: 'Edo gom',
      offline: 'Le kadodo nu o',
      inferenceReady: 'Nunɔnɔ ɖo kpo',
      inferenceNotReady: 'Nunɔnɔ meɖo kpo o',
      checkingInference: 'Nukpɔkpɔ le dzadzram',
      disconnected: 'Mekpɔ asi o',
      openSystem: 'Ʋu system panel',
      recentActivity: 'Dɔwɔwɔ tsɛŋewo',
      viewAllLogs: 'Kpɔ logwo katã →',
      messagingPlatforms: 'Duɖimeɖoɖo teƒewo',
      connection: label => `Ühendus: ${label}`
    },
    windowControls: 'Fesre ƒe dɔdzikpɔlawo',
    paneControls: 'Akpa ƒe dɔdzikpɔlawo',
    appControls: 'App ƒe dɔdzikpɔlawo',
    modelMenu: {
      search: 'Di modelwo',
      noModels: 'Womekpɔ modelwo o',
      editModels: 'Trɔ modelwo…',
      refreshModels: 'Gbɔ modelwo ŋu',
      fast: 'Kabakaba'
    },
    approvalMode: {
      title: 'Mɔɖeɖe mode',
      manual: 'Asi dzi',
      manualDescription: 'Bia hafi wɔ nu siwo hiã mɔɖeɖe',
      smart: 'Nunya',
      smartDescription: 'Kpɔ dɔwo ŋu, eye bia ne ehiã',
      off: 'Tsi',
      offDescription: 'Wɔ dɔ, mɔɖeɖe bia o',
      ariaLabel: mode => `Kinnitamise režiim: ${mode}`
    },
    statusbar: {
      unknown: 'Nya manya',
      restart: 'Gadze egɔme',
      update: 'Yeyidɔ',
      updateInProgress: 'Yeyidɔ le yiyim',
      closeCommandCenter: 'Tu Dɔyɔyɔ ƒe Titina',
      openCommandCenter: 'Ʋu Dɔyɔyɔ ƒe Titina',
      showTerminal: 'Fia terminal',
      hideTerminal: 'Ɣla terminal',
      gateway: 'Mɔʋɔtru',
      gatewayReady: 'Le sɔsɔme',
      gatewayNeedsSetup: 'Hiã ɖoɖo',
      gatewayChecking: 'Le kpɔkpɔ',
      gatewayConnecting: 'Le kadodo wɔm',
      gatewayOffline: 'Mele kadodo me o',
      gatewayRestarting: 'Le gbugbɔ gɔmedzem…',
      gatewayTitle: 'OpenAmer susude mɔʋɔtru ƒe nɔnɔme',
      agents: 'Dɔwɔlawo',
      closeAgents: 'Xe dɔwɔlawo',
      openAgents: 'Ʋu dɔwɔlawo',
      openCron: 'Ʋu Cron dɔwɔwɔwo',
      webhooks: 'Webhookwo',
      openWebhooks: 'Ʋu webhookwo',
      starmap: 'Nukpɔkpɔ nɔnɔmetata',
      openStarmap: 'Ʋu nukpɔkpɔ nɔnɔmetata',
      turnRunning: 'Le wɔwɔm',
      currentTurnElapsed: 'Fifi ɣeyiɣi si va yi',
      contextUsage: 'nyan context',
      contextUsagePanel: {
        categories: {
          conversation: 'nyan',
          memory: 'nyan',
          rules: 'nyan',
          skills: 'nyan',
          subagent_definitions: 'nyan agent nyan',
          system_prompt: 'nyan prompt',
          tool_definitions: 'nyan nyan',
          mcp: 'MCP'
        },
        empty: 'nyan data na',
        loading: 'nyan fahnu nyan…',
        title: 'Kònsèk fè',
        percentFull: percent => `${percent}% Täis`,
        tokenSummary: (used, max) => `${used} / ${max} märgid`
      },
      openContextUsage: 'Kòrò kònsèk fè bèl',
      session: 'Sèshèn',
      runtimeSessionElapsed: 'Lòkòò sèshèn lò',
      yoloOn: 'YOLO nǐ — fè nǐ kònsèk nǐ. Kòrò lò. Shift+click lò bèl.',
      yoloOff: 'YOLO nǐ — Kòrò fè nǐ kònsèk nǐ. Shift+click lò bèl.',
      modelNone: 'kò',
      noModel: 'kò fè',
      switchModel: 'Kòrò fè',
      openModelPicker: 'Kòrò fè pèkè',
      modelPinned: 'kòrò nǐ; fè nǐ lò bèl sès Settings',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} taga ${branch}`,
      desktopVersion: version => `OpenAmer Kɔmpiuta dzi v${version}`,
      backendVersion: version => `Tagavara v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kaugserver: ${host}`,
      connectionCloud: host => `Pilv: ${host}`,
      connectionCloudTooltip: host => `Ühendatud OpenAmer Cloudiga aadressil ${host} · klõpsake haldamiseks`,
      connectionSshTooltip: host => `Ühendatud SSH kaudu ${host}-ga · klõpsake haldamiseks`,
      connectionRemoteTooltip: host => `Ühendatud kaugseadme tagavaraga ${host} · klõpsake haldamiseks`,
      backendLabel: version => `tagavara v${version}`,
      commit: sha => `salvestus ${sha}`,
      branch: branch => `haru ${branch}`,
      subagents: count => `${count} alamagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} ebaõnnestus`,
      running: count => `${count} töötab`,
      cron: 'Cron',
      modelTitle: (provider, model) => `Mudel · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  modelVisibility: {
    title: 'Modelwo',
    search: 'Di modelwo',
    noAuthenticatedProviders: 'Provider siwo wokpe ɖo meli o.',
    addProvider: 'Tsɔ provider kpe ɖe eŋu…'
  },
  rightSidebar: {
    emptyTitle: 'Ƒuƒu',
    emptyBody: 'Folda sia meƒuƒu.',
    treeErrorTitle: 'Ati ƒe vodada',
    treeErrorBody: 'Faɛl ati la kpɔ vodada le folda sia ɖeɖefia me.',
    tryAgain: 'Te eŋu ake',
    loadingTree: 'Faɛl ati le eɣlẽm',
    loadingFiles: 'Faɛlwo le eɣlẽm',
    terminalHide: 'Ɣla terminal',
    terminalsAria: 'Terminalwo',
    terminalNew: 'Terminal yeye',
    terminalCloseOthers: 'Klɔ bubuwo',
    terminalCloseAll: 'Klɔ wo katã',
    addToChat: 'Tsɔe ɖe dzeɖoɖo me',
    openFolder: 'kóó fórór',
    refreshTree: 'kóó tóó',
    collapseAll: 'kóó fórór fórór',
    previewUnavailable: 'kóó tóó búú',
    noProjectTitle: 'kóó fórór búú',
    noProjectBody: 'kóó fórór búú kóó tóó fórór búú kóó tóó búú',
    noProjectOpen: 'kóó fórór búú',
    noDiffs: 'kóó tóó búú',
    unreadableTitle: 'kóó búú',
    changeCwdTitle: 'Kpojit nɔtɔ',
    remotePickerTitle: 'Kpojit folder nɔtɔ',
    remotePickerDescription: 'Kpojit folder nɔtɔ nɔtɔ',
    remotePickerSelect: 'Kpojit folder',
    aria: 'kò bèl bèl',
    panelsAria: 'kò bèl bèl bèl',
    files: 'fè lòkòò',
    terminal: 'Tìmìnàl',
    noFolderSelected: 'kò fè bèl fòr lò',
    folderTip: cwd => `${cwd} — klõpsake kausta muutmiseks`,
    couldNotPreview: path => `Ei saanud eelvaadet ${path}`,
    unreadableBody: error => `Ei saanud lugeda seda kausta (${error}).`
  },
  preview: {
    tab: 'Nukpɔkpɔ',
    closeOthers: 'Klɔ bubuwo',
    closeToRight: 'Klɔ siwo le ɖusime',
    closeAll: 'Klɔ wo katã',
    closePane: 'Klɔ nukpɔkpɔ pane',
    loading: 'Nukpɔkpɔ le eɣlẽm',
    unavailable: 'Nukpɔkpɔ mele anyi o',
    opening: 'kóó tóó...',
    hide: 'kóó búú',
    openPreview: 'kóó tóó',
    openInBrowser: 'kóó fórór',
    sourceLineTitle: 'kóó tóó · shift-click kóó tóó tóó · drag kóó composer',
    source: 'KAM',
    renderedPreview: 'tóó',
    diff: 'tóó',
    unknownSize: 'búú búú',
    binaryTitle: 'Káá kóó búú fórór bíí',
    console: {
      copyAll: 'Kopya aa clipboard',
      copy: 'Kopya',
      clear: 'Kpo',
      empty: 'Nii nso nso nso.',
      promptHeader: 'Konsul preku:',
      sentTitle: 'Senti ti chat.',
      deselect: 'Kpojit nɔtɔ',
      select: 'Kpojit nɔtɔ',
      copyFailed: 'Kpojit nɔtɔ nɔtɔ',
      copyEntry: 'Nɔtɔ nɔtɔ',
      sendEntry: 'Sènsu yii fè kòntò',
      resize: 'Kòntò kònsè yii',
      title: 'Kònsè yii',
      sendToChat: 'Sènsu yii fè kòntò',
      copySelected: 'Kòpí yii fè kòpí',
      messages: count => `${count} konsooli sõnumit`,
      selected: count => `${count} valitud`,
      sentMessage: count => `${count} logi kirje ${count === 1 ? 'y' : 'ies'} lisatud kompositorisse`
    },
    web: {
      appFailedToBoot: 'Konsul app nso nso nso.',
      serverNotFound: 'Sèrvi nso nso.',
      failedToLoad: 'Konsul nso nso nso.',
      tryAgain: 'Ngi nso nso.',
      restarting: 'OpenAmer nso nso nso.',
      askRestart: 'Ngi nso nso OpenAmer nso nso sèrvi.',
      restartingTitle: 'Konsul nso nso nso.',
      restartingMessage: 'OpenAmer nso nso nso ti nso nso. Kanti konsul preview nso nso.',
      restartFailed: 'Sèrvi nso nso nso.',
      hideConsole: 'Kanti na konsul preview.',
      showConsole: 'Kanti konsul preview.',
      hideDevTools: 'Kanti na konsul DevTools.',
      openDevTools: 'Kanti konsul DevTools.',
      unknownError: 'nsu nso nso.',
      restartedTitle: 'Preview server fè',
      reloadingNow: 'Reloading preview ní',
      restartFailedTitle: 'Preview restart ní fè',
      restartFailedMessage: 'OpenAmer kò fè server.',
      stillWorking: 'OpenAmer still working, no restart result yet. Server command running in foreground.',
      workspaceReloading: 'Tíng fè, preview fè',
      moduleMimeDescription:
        'Module scripts wrong MIME type. Static server serving Vite/React app instead of dev server.',
      unreachableDescription: 'Preview page ní fè.',
      fallbackTitle: 'Kònsè',
      lookingRestart: taskId => `OpenAmer otsib taaskäivitamiseks eelvaate serverit (${taskId})`,
      startRestartFailed: message => `Serveri taaskäivitust ei saanud alustada: ${message}`,
      finishedRestarting: message =>
        `OpenAmer lõpetas eelvaate serveri taaskäivitamise${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serveri taaskäivitus ebaõnnestus: ${message}`,
      fileChanged: url => `Fail muudeti, laadin eelvaate uuesti: ${url}`,
      filesChanged: (count, url) => `${count} faili muudatust, laadin eelvaate uuesti: ${url}`,
      watchFailed: message => `Eelvaate faili jälgimine ebaõnnestus: ${message}`,
      loadFailedConsole: (code, message) => `Laadimine ebaõnnestus${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Ava ${url}`
    },
    largeTitle: 'Nɔtɔ yɔ̀',
    previewAnyway: 'Preview yɔ̀',
    truncated: 'Kpojit yɔ̀ 512 KB',
    noInlineTitle: 'Nɔ pane yɔ̀',
    edit: 'Kpojit',
    editing: 'Kpojit nɔtɔ',
    unsavedChanges: 'Kpojit nɔtɔ',
    diskChangedTitle: 'Nɔtɔ nɔtɔ nɔtɔ',
    diskChangedBody: 'Nɔtɔ yɔ̀ nɔtɔ nɔtɔ Kpojit nɔtɔ yɔ̀ tɔ nɔtɔ nɔtɔ nɔtɔ',
    overwrite: 'Kpojit nɔtɔ',
    discardReload: 'tɔ & nɔtɔ',
    closeTab: label => `Sulge ${label}`,
    linkHint: '⌘/Ctrl-click fɔ preview pane',
    binaryBody: label => `${label} eelvaade võib näidata loetamatut teksti.`,
    largeBody: (label, size) => `${label} on ${size}. OpenAmer näitab ainult esimese 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} saab siiski lisada kontekstina.`,
    saveFailed: message => `Ei saanud salvestada: ${message}`
  },
  desktop: {
    yoloToggleFailed: 'Mate ŋu atrɔ YOLO o',
    unknownProfile: 'Profaɖi manya',
    setProfileFailed: 'Profaɖi ɖoɖo do kpo nu',
    sttDisabled: 'Wotu nuƒoƒo ɖe nuŋɔŋlɔ ɖe eŋu le ɖoɖowo me.',
    stopFailed: 'Tɔtɔ do kpo nu',
    regenerateFailed: 'Gadzɔe do kpo nu',
    editFailed: 'Trɔtrɔ do kpo nu',
    resumeFailed: 'Yi edzi do kpo nu',
    resumeStrandedTitle: 'Mate ŋu alɔ sesiɔn sia o',
    resumeStrandedBody:
      'Kadodoa ɖe sesiɔn sia do kpo nu eye eɖokui dzi ɖoɖo gadzɔgadzɔe tsi. Kpɔ eŋu be gateway le dɔwɔm, eyome gadzɔe ake.',
    resumeRetry: 'Gadzɔe ake',
    nothingToBranch: 'Naneke meli na alɔ o',
    branchNeedsChat: 'Dze dzeɖoɖo gɔme alo yi edzi hafi aƒo alɔ.',
    sessionBusy: 'Sesiɔn le dɔ wɔm',
    branchStopCurrent: 'Tɔ tsi na ɣeyiɣi sia hafi aƒo alɔ ɖe dzeɖoɖo sia.',
    branchNoText: 'Nya sia me nuŋɔŋlɔ aɖeke meli be woaƒo alɔ tso eŋu o.',
    branchFailed: 'Alɔƒoƒo do kpo nu',
    deleteFailed: 'Tutu do kpo nu',
    archived: 'Wotsɔe ɖo ɖi',
    archiveFailed: 'Tsɔ ɖo ɖi do kpo nu',
    cwdChangeFailed: 'Dɔwɔƒe fɔlda tɔtrɔ do kpo nu',
    cwdStagedTitle: 'Dɔwɔƒe fɔlda ɖo ɖe te',
    cwdStagedMessage: 'Gbugbɔ dze desktop backend egɔme be cwd tɔtrɔwo nanɔ seshɔn si le dɔwɔm sia me.',
    modelSwitchFailed: 'Model tɔtrɔ do kpo nu',
    sessionExported: 'Seshɔn ɖe go',
    sessionExportFailed: 'Mate ŋu aɖe seshɔn go o',
    imageSaved: 'Nɔnɔmetata xɔ ɖe te',
    downloadStarted: 'Tsɔ ɖe anyi dze egɔme',
    restartToUseSaveImage: 'Gbugbɔ dze OpenAmer Desktop egɔme be nàtsɔ Dzra Nɔnɔmetata Ɖo.',
    restartToSaveImages: 'Gbugbɔ dze OpenAmer Desktop egɔme be nàdzra nɔnɔmetatawo ɖo',
    imageDownloadFailed: 'Nɔnɔmetata tsɔ ɖe anyi do kpo nu',
    openImage: 'Ʋu nɔnɔmetata',
    downloadImage: 'Tsɔ nɔnɔmetata ɖe anyi',
    savingImage: 'Nɔnɔmetata xɔxɔ ɖe te',
    imagePreviewFailed: 'Nɔnɔmetata ŋkutsɔ do kpo nu',
    imageAttach: 'Nɔnɔmetata ku ɖe eŋu',
    imageWriteFailed: 'Mate ŋu aŋlɔ nɔnɔmetata ɖe disk dzi o.',
    imageAttachFailed: 'Nɔnɔmetata ku ɖe eŋu do kpo nu',
    attachImages: 'Ku nɔnɔmetatawo ɖe eŋu',
    clipboard: 'Kplɔbɔd',
    audioReadFailed: 'Daabi a kɔ recorded audio',
    sessionUnavailable: 'Session dɔa',
    createSessionFailed: 'Daabi a kɔ new session',
    promptFailed: 'Prompt daabi',
    providerCredentialRequired: 'Sie provider nkrɛma kɔ jɛ kã first message.',
    emptySlashCommand: 'Slash command pɛ',
    desktopCommands: 'dɛsktɐp kɔmando',
    skillCommandsAvailable: count => `${count} oskuse käsku saadaval.`,
    warningLine: message => `hoiatus: ${message}`,
    yoloArmed: 'YOLO gɔ be kã chat yi',
    yoloOff: 'YOLO kɔ',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} selle sessiooni jaoks`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profiil: ${current}. Kasuta /profile <nimi> või "Uus sessioon" valikut, et alustada vestlust teises profiilis.`,
    noProfileNamed: (target, available) => `Profiili nimega "${target}" pole. Saadaval: ${available}`,
    newChatsProfile: name => `Uued vestlused kasutavad profiili ${name}.`,
    branchTitle: n => `Mustand: Haru #${n}`,
    noClipboardImage: 'Image daabi kɔ clipboard',
    clipboardPasteFailed: 'Clipboard paste daabi',
    dropFiles: 'da fáílì',
    handoff: {
      pickPlatform: 'Kopé kafara',
      success: platform => `Üle antud ${platform}. Jätka siin igal ajal.`,
      systemNote: platform => `↻ Üle antud ${platform} — jätka siin igal ajal.`,
      failed: error => `Üleandmine ebaõnnestus: ${error}`,
      timedOut: 'Nunu adi wo nu la anam? `openamer gateway` da na?'
    }
  },
  zones: {
    showHeader: 'Tíng fè',
    hideHeader: 'Tíng kò',
    closeRunningTitle: 'Kò fè táb?',
    closeRunningBody: 'Chat still working. Closing tab hides it — session keeps progress, reopen from sidebar.',
    closeRunningConfirm: 'Kò táb',
    closeOthers: 'Kò tó',
    closeToRight: 'Kò tó tó',
    closeAll: 'Kò tó tó',
    newSessionTab: 'Nì session táb',
    saveApply: 'Kpo a pinwheel — kɔ̀nɔ̀ a nɔ̀nɔ̀ yu',
    notExpressible: 'Kpo a pinwheel — kɔ̀nɔ̀ a nɔ̀nɔ̀ yu',
    minimize: 'Mìnìsì',
    restore: 'Rèstòr',
    pluginDisabledBody: 'Kòntò yii fè yii nǔn fè kònsè Settings → Plugins fè yii pànsè yii',
    editTitle: 'Lòtò',
    editHint: 'Kòntò yii fè yii tè pànsè nǔn zòn. Kòp kòntò yii nǔn fè pànsè',
    reset: 'Kòntò yii fè yii',
    templates: 'Lòtò',
    custom: 'Kòntò',
    newGridLayout: 'Lòtò kònsè yii',
    saveCurrentAs: 'Kòntò yii fè yii lòtò lòtò',
    split: dir => `Jaga ${dir}`,
    move: dir => `Liiguta ${dir}`,
    dirUp: 'Si ɔp',
    dirDown: 'Si ɔdɔn',
    dirLeft: 'Si ɛf',
    dirRight: 'Si ɛr',
    pluginDisabled: pluginId => `Plug-in "${pluginId}" keelatud`,
    missingPane: paneId => `puuduv paan: ${paneId}`,
    nameLayoutPlaceholder: 'Kopu didi didimbɔ…',
    deletePreset: name => `Kustuta ${name}`,
    zoneEditorTitle: 'Zone olɔm',
    editorHintPre: 'Kpɔ pɛ ·',
    editorHintPost: 'Yɛ okpaa · Gɔ dzɔ ka tohɔnu · Gɔ akɔ ka sɛd',
    templateColumns: 'Aku',
    templateRows: 'Ruo',
    templateGrid: 'Gri',
    templatePriority: 'Pri',
    zoneTag: index => `tsoon ${index}`,
    mergeZones: count => `Ühenda ${count} tsooni`,
    customZoneName: count => `Kohandatud ${count}-tsoon`,
    layoutNamePlaceholder: fallback => `Paigutuse nimi (${fallback})`,
    zoneCount: count => `${count} tsooni`
  },
  assistant: {
    thread: {
      loadingSession: 'kɔ̀nɔ̀ sesiyon',
      showEarlier: 'fɔ sesiyon ye wo',
      loadingResponse: 'OpenAmer kɔ̀nɔ̀ a fɔ a respons',
      thinking: 'fɔ̀',
      copy: 'kpo',
      refresh: 'fɔ̀',
      moreActions: 'ye akpɔ́',
      branchNewChat: 'fɔ̀ a ye chat',
      dismissError: 'kɔ̀nɔ̀ kɔ̀',
      readAloudFailed: 'fɔ̀ a kɔ̀ kɔ̀nɔ̀',
      preparingAudio: 'kɔ̀nɔ̀ audio...',
      stopReading: 'kɔ̀ fɔ̀',
      readAloud: 'fɔ̀ a kɔ̀',
      editMessage: 'fɔ̀ messeg',
      expandMessage: 'fɔ̀ messeg',
      scrollToBottom: 'fɔ̀ a kɔ̀',
      stop: 'kɔ̀',
      restorePrevious: 'kɔ̀nɔ̀ ye kɔ̀',
      restoreCheckpoint: 'Koré pípí',
      restoreFromHere: 'Koré pípí — kóshóun fíí yéé yéé',
      restoreTitle: 'Koré pípí fíí yéé yéé?',
      restoreBody: 'Kóshóun fíí yéé yéé wéé fíí yéé yéé wéé wéé',
      restoreConfirm: 'Koré & kóshóun',
      restoreNext: 'Koré pípí níí yéé yéé',
      goForward: 'Koré fíí',
      sendEdited: 'Koré sín fíí mésí fíí fíí',
      attachingFile: 'OpenAmer gateway wéé fíí yéé yéé',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Täna, ${time}`,
      yesterday: time => `Eile, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Kóshóun sín fíí mésí fíí fíí',
      sendFailed: 'Kóshóun sín fíí mésí fíí fíí',
      run: 'Koré run',
      command: 'Fihi',
      moreOptions: 'Fihi fíí fihi fíí',
      allowSession: 'Fihi yéé yéé',
      alwaysAllowMenu: 'Fihi wéé…',
      jumpToApproval: 'Fíí fíí',
      reject: 'Kóshóun',
      alwaysTitle: 'Fihi wéé yéé yéé fihi…',
      alwaysAllow: 'Fihi wéé',
      alwaysDescription: pattern =>
        `See lisab „${pattern}“ mustri teie püsivale lubanimekirja (~/.openamer/config.yaml). OpenAmer ei küs enam selliste käskude kohta — selles sessioonis ega mingis tulevases.`
    },
    clarify: {
      notReady: 'Pidji a bèk a kúntí',
      gatewayDisconnected: 'OpenAmer gateway bèk a kúntí',
      sendFailed: 'Bèk a sèns pèdy a bèk a kúntí',
      loadingQuestion: 'Kòntí pèdy',
      other: 'Níyá (pèdy a bèk a)',
      placeholder: 'pèdy a bèk a…',
      skip: 'Bèk',
      skipped: 'Bèk',
      continueLabel: 'Sèk',
      lateAnswerTip: 'Bèk a pèdy a níyá fòlúú',
      lateAnswerHint: 'Pèdy a bèk a kòntí. Bèk a níyá fòlúú.',
      lateAnswer: (question, choice) => `Re: "${question}" — minu vastus: ${choice}`
    },
    tool: {
      code: 'Kòd',
      copyCode: 'Bèk a kòd',
      renderingImage: 'Bèk a pèdy a',
      copyOutput: 'Bèk a pèdy a',
      copyCommand: 'Bèk a kòd',
      copyContent: 'Bèk a pèdy a',
      copyUrl: 'Bèk a URL',
      copyResults: 'Bèk a pèdy a',
      copyQuery: 'Bèk a pèdy a',
      copyFile: 'Kpo fɔ',
      copyPath: 'Kpo pɔ',
      outputAlt: 'Tɔr fɔ',
      rawResponse: 'Raw xɔ',
      copyActivity: 'Kpo aɔcti',
      recoveredOne: 'Kpo na 1 fɔɔ xɔ',
      failedOne: '1 xɔ fɔɔ',
      statusRunning: 'Nɔrɔ',
      statusError: 'Xɔ',
      statusRecovered: 'Kpo',
      statusDone: 'Kpo',
      actions: {
        read: 'Kpo',
        reading: 'Kpo xɔ',
        opened: 'Kpo',
        opening: 'Kpo xɔ',
        failedToOpen: 'fɔɔ kpo',
        searched: 'Kpo xɔ',
        searching: 'Kpo xɔ',
        ranCode: 'Kpojil kode',
        runningCode: 'Sikri',
        ran: 'rɛn',
        running: 'Kɔm'
      },
      prefixes: {
        browser: 'Brouxer',
        web: 'Wep'
      },
      titles: {
        browser_click: {
          done: 'Kpojil pèy',
          pending: 'Kpojil pèy',
          pendingAction: 'Kpojil'
        },
        browser_fill: {
          done: 'Kpojil fèe fè',
          pending: 'Kpojil fèe',
          pendingAction: 'Kpojil fèe'
        },
        browser_navigate: {
          done: 'Kpojil pèy',
          pending: 'Kpojil pèy',
          pendingAction: 'Kpojil pèy'
        },
        browser_snapshot: {
          done: 'Kpojil pèy sɔ̚ɔ',
          pending: 'Kpojil sɔ̚ɔ',
          pendingAction: 'Kpojil sɔ̚ɔ'
        },
        browser_take_screenshot: {
          done: 'Kpojil pèy sɔ̚ɔ',
          pending: 'Kpojil sɔ̚ɔ',
          pendingAction: 'Kpojil sɔ̚ɔ'
        },
        browser_type: {
          done: 'Kpojil tɔ̚ pèy',
          pending: 'Kpaa ni a',
          pendingAction: 'Kpaa'
        },
        clarify: {
          done: 'Aksa kpe',
          pending: 'Aksa kpe',
          pendingAction: 'Aksa'
        },
        cronjob: {
          done: 'Cron tsoo',
          pending: 'Sɔɔ tsoo',
          pendingAction: 'Sɔɔ'
        },
        edit_file: {
          done: 'Kpaa fɔ',
          pending: 'Kpaa fɔ',
          pendingAction: 'Kpaa fɔ'
        },
        execute_code: {
          done: 'Kpaa kɔdɔ',
          pending: 'Kɔdɔ',
          pendingAction: 'Kɔdɔ'
        },
        image_generate: {
          done: 'Kɔɔ kɔ',
          pending: 'Kɔɔ kɔ',
          pendingAction: 'Kɔɔ'
        },
        list_files: {
          done: 'Kɔɔ fɔ',
          pending: 'Kɔɔ fɔ',
          pendingAction: 'Kɔɔ'
        },
        patch: {
          done: 'Fay patɛd',
          pending: 'Fay pɛtɛ',
          pendingAction: 'Pɛtɛ'
        },
        read_file: {
          done: 'Kpaa fay',
          pending: 'Kpaa fay',
          pendingAction: 'Kpaa'
        },
        search_files: {
          done: 'Sɛkɔ fay',
          pending: 'Sɛkɔ fay',
          pendingAction: 'Sɛkɔ'
        },
        session_search_recall: {
          done: 'Sɛkɔ sesin ahɔm',
          pending: 'Sɛkɔ sesin ahɔm',
          pendingAction: 'Mafakɔ'
        },
        terminal: {
          done: 'Yọ akwam',
          pending: 'Yọ akwam',
          pendingAction: 'Yọ'
        },
        todo: {
          done: 'Wɔ asiwa',
          pending: 'Asiwa',
          pendingAction: 'Asiwa'
        },
        vision_analyze: {
          done: 'Wɔ teɔme sɛfɔ',
          pending: 'Teɔme sɛfɔ',
          pendingAction: 'Teɔme'
        },
        web_extract: {
          done: 'Wɔ kɔ ate',
          pending: 'Kɔ ate',
          pendingAction: 'Kɔ'
        },
        web_search: {
          done: 'Wɔ mafa web',
          pending: 'Mafa web',
          pendingAction: 'Mafakɔ'
        },
        write_file: {
          done: 'Wɔ sɛ file',
          pending: 'Sɛ file',
          pendingAction: 'Sɛ'
        }
      },
      recoveredMany: count => `Taastatud pärast ${count} ebaõnnestunud sammuga`,
      failedMany: count => `${count} sammu ebaõnnestus`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Käivitan ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Käivitan ${action.toLowerCase()}`
      }
    }
  },
  ui: {
    pagination: {
      label: 'paginaa',
      previous: 'Pèv',
      previousAria: 'Wo pèv pèg',
      next: 'Nèk',
      nextAria: 'Nèk pèg'
    },
    sidebar: {
      title: 'sidbar',
      description: 'Wóó pèw sidbar',
      toggle: 'Wóó sidbar'
    },
    search: {
      clear: 'Twi switsa'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  prompts: {
    gatewayDisconnected: '`OpenAmer` gateway da adzokwa',
    sudoSendFailed: 'Daabi a sie nkrɛma sudo',
    secretSendFailed: 'Daabi a sie nkrɛma',
    sudoTitle: 'Nkrɛma Administrator',
    sudoDesc: 'OpenAmer dɔa nkrɛma sudo nsa aho nne kɔ jɛ command pɛ. O si nsa kɔ agent aho nne.',
    sudoPlaceholder: 'Nkrɛma sudo',
    secretTitle: 'Nkrɛma dɔa',
    secretDesc: 'OpenAmer dɔa nkrɛma kɔ jɛ.',
    secretPlaceholder: 'Nkrɛma value'
  },
  errors: {
    genericFailure: 'Ame a melẽ',
    boundaryTitle: 'Ame a melẽ na interface',
    boundaryDesc: 'View na ame a melẽ. Chats nye settings da safe.',
    reloadWindow: 'Sɛ fenw',
    openLogs: 'Sɛ logs'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ɖo nu.',
          'Nu kae kpe ɖe míawo dzi egbe?',
          'ƃe tso anyiɖe.',
          'Wɔaa nu tso prompt ɖeka me.',
          'Meɖo nu be maɖo nu'
        ],
        bodies: [
          'Bisa nu, kpe error ɖo, alo kpɔtɔ repo ɖeka. Makpɔ code, na tools-wo ayã, eye maɖo wò nu',
          'Kpɔtɔ dɔwɔna la le wò nu. Makpɔ tools si ɖo nu, makpɔ nu la akpɔ, eye mabi nu tsãtseã',
          'Kpe file path, traceback, alo kpɔtɔ nu si meɖo nu o. Makpɔ nu la, makpɔ nu si wòawo ayã, eye madi be nu siawo nanɔ vovovovo',
          'Kpɔ repo la, ɖɔ file-wo, na tests-wo ayã, eye fafa PR-wo. Gblɔ goal la na me eye madi dɔwɔnawo',
          'Kpɔtɔ dɔwɔna, bisa, alo snippet. Mebɔ session la, makpɔ nu si meɖo nu o, eye mabi nu ne meɖo nu o'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nu kae kpe ɖe míawo dzi?',
          '*stretches* meɖo nu be maku code, nya',
          'mrrp! session yeye ɖo nu',
          'dzidzi tso, dzo dzo dzo',
          'nyaaa~ openamer ɖo nu'
        ],
        bodies: [
          'kpe file ɖo, kpɔ bug ɖeka, alo kpɔtɔ repo na me. madi tests siwo megbe eye madi clean diffs, nyan~',
          'kpɔtɔ dɔwɔna la. madi patch, test, eye madi purr le wò PR dzi. kpɔtɔ — madi nu le unused imports dzi!',
          'na goal na me eye madi dɔwɔna le codebase la me. reads, edits, runs - kple tail si le twitching',
          'kpe error alo plan ɖo. me-debug nu enyemenye nu si meɖo nu o: le kuku me, kple zoomie ɖeka',
          'gblɔ nu la eye makpɔ wò file-wo, na wò tests-wo ayã, eye madi curl up le wò branch me kple tidy commit'
        ]
      },
      concise: {
        headlines: ['Meɖo nu.', 'Mele nu-kpɔkpɔ me', 'ƃe.', 'Mele nu-kpɔkpɔ me', 'Wò gbe'],
        bodies: [
          'Kpɔtɔ dɔwɔna la. Mawɔ e',
          'Kpe code, error, alo goal ɖo. mɔkpɔkpɔ siawo, edits siwo vã',
          'Bisa. Makpɔ file-wo, na tests-wo ayã, eye madi patches. Meɖo nu',
          'Line ɖeka ɖo nu. Makpɔ nu vã ne eɖo nu',
          'Command, bisa, alo file path. Mawɔ nu siwo gɔme'
        ]
      },
      creative: {
        headlines: [
          'Repo si meɖo nu o, cursor si le nu-kpɔkpɔ me',
          'Canvas yeye, compiler si ɖo nu',
          'Míaɖe nu ɖeka',
          'File yeye, nuxnu yeye',
          'Muse la dɔ le'
        ],
        bodies: [
          'Nu kae míaɖe? Kpe idea, function si meɖo nu o, alo dream ɖo. Makpɔ e akpɔ',
          'Na me spark ɖeka - feature, refactor, alo wild prototype - eye madi code si nàna ayã',
          'Kpɔtɔ nu si meɖo nu o. Makpɔ tests, file-wo, eye API-wo na working draft',
          'Fi intent vã, menye spec o. Míaɖe prototype vã, míaɖɔ e ɖe hã, eye míaɖe nu le margins me',
          'Gblɔ nu si nàkpɔ. Makpɔ examples, adapt snippets, eye madi tidy commit'
        ]
      },
      helpful: {
        headlines: [
          'Meɖo nu ne wò ɖo nu',
          'Nu ka nye nyèakpɔ kpɔm egbe?',
          'Míedze dzi',
          'Ɖe mɔnu nu si wòle be wòade',
          'Hi, OpenAmer nye nyè'
        ],
        bodies: [
          'Gbi be nyèekpe repo, nyèedze tests dzi, nyèetɔtrɔ bug, alo nyèedze PR dzi. Nyèakpɔ mɔwo kple wò.',
          'Kplɔ nyè yi file ɖeka, fa error ɖo, alo ɖe nu si wòle be wòawɔ mɔnu. Nyèakpɔ eɖokui tso eyi.',
          'Kpɔ: review-è nyè ƒe diff, dze test suite dzi, alo ɖe function sia mɔnu. Bia nu siɖeɖe tso wò ƒe code me.',
          'Nyèakpɔ file-wo, nyèedze command-wo dzi, nyèo web dzi, eye nyèakpɔ mɔwo le bug-wo me. Ɖe dɔwɔwɔa mɔnu ko.',
          'Kpɔ repo path alo bia bi be wòadze dzi. Nyèade blaa eye nyèakplɔ wò yi file siwo nyètɔtrɔ.'
        ]
      },
      hype: {
        headlines: [
          'MIÐO GBE! WÒNUWO WÒN DZRA!',
          'OpenAmer LE ONLINE. MIÐO GBE.',
          'Seshen yeye, dɔwawate gãwo',
          'ME DZRA DZRA',
          'Me dzi. Me dzi ŋutɔ. Me dzi ɣa.'
        ],
        bodies: [
          'Fa bug sia, repo sia, alo kpɔkpɔ yeye sia va - ME DZRA DZRA. Diff siwo tsɔ. Test siwo vɔ. NEƲME.',
          'Na wò dɔwɔna va eye nàkpɔ ŋu me. Filewo wòxlẽ, testwo wòdzra, PRwo wòɖo - MÍGÀNÀ AGBA GBE FIE, xɔlɔ̃.',
          'Fi bug gãtɔ si wòɖokui kpɔ. Mèaxlẽ, mèsẽ, mɛdzra test, eye mɛɖo commit nu ene be agbe me le eme. MIÐO GBE.',
          'Kpɔ dɔwɔna sia tso. Mèaxlẽ filewo kaba, mɛdzra test siwo meɖo nu o, eye mɛɖo commit si nye dɔwawate gã. Yι yι yι.',
          'Typo vovovovo alo refactor gã - emele nuɖiɖi nu o. Mèaxɔ code si tsɔ ɖo go egbe. Na dɔwɔna sia ŋkɔ eye míaÐO DƆ.'
        ]
      },
      kawaii: {
        headlines: [
          'Haa! me dzi be mada nu kpɔ!',
          'openamer-chan va le ha! <3',
          'míedze dzesi kaba!! :3',
          'melí mɔkpɔm na wò lɔlɔ̃~',
          'mela dzesi eye meɖo dzidzɔ! (>.<)'
        ],
        bodies: [
          'na bug alo file path aɖe eye melaa wò kaba. tests, diffs, PRs - kpe kpe kpe! *sparkle*',
          'gblɔ nu si nèlelɔm na me! melɔ̃ refactors, dzesi helpers, kple repo gãwo (>w<)',
          'na error, goal, alo folder aɖe. melaa wò kaba kple commit message si tsɔ!',
          'dɔ ɖeka ɖeka, eye wòdzɔ kaba! menye tests, patch files, eye mela wò repo be wòadzɔ <3',
          'gblɔ hi alo na stack trace! dɔ aɖeke meɖo kuku be wòanɔ gã, repo aɖeke meɖo kuku be wòanɔ gã. míedze dzesi kaba!'
        ]
      },
      noir: {
        headlines: [
          'Repo bubu, zã kple tsa bubu',
          'Cursor la le blinks. Meyi kaba.',
          'OpenAmer. Code xɔxɔmela.',
          'Zã si meɖo kuku, open prompt',
          'Mexɔnu aɖeke meɖo kuku'
        ],
        bodies: [
          'Ɖe go tso nu si gblẽna. Mawu dzesi fiafilewo, fia mɔkpɔkpɔwo, eye mawu vɔvɔna le desk dzi egbe',
          'Gblẽdzinu le nuwɔwɔwo me. Mawu patience kple terminal. Ɖe nu gblẽna la ŋkɔ, eye mawu awɔ nu async asi',
          'Fa stack trace, file si nɔ anyi kpɔkpɔ, kple alibi la. Mawu xlẽ nu si le nuwo dome eye mawu awɔ nu',
          'Gblẽdzinu siawo katã dea mɔ. Na mawu repo kple mɔkpɔkpɔ - mawu awɔ nu, awɔ patch, eye mawu adzo file la',
          'Typo, segfault, alo architecture si gblẽ pɛpɛpɛ - na mawu kleywo. Mawu awɔ tests siwo tsɔ'
        ]
      },
      philosopher: {
        headlines: [
          'Nuwɔwɔ nye nubiavɔvɔ. Bia',
          'Cursor si le blink-na, susu si ɖe dzo',
          'ƃe nuwɔwɔ kple nubia ɖeka',
          'Susu nuwɔwɔwo, eye nàgblɔ',
          'Repo si menye nuɖiɖi na eya o, menye nu si nɔ anyi na nuwɔwɔ o'
        ],
        bodies: [
          'Problem kae le dzo? Ɖe eŋu go, eye mibuawɔ nu ɖe eya, nu si dzi eƒe gblẽna, kple mɔ si mawu awɔ nu',
          'Bug siawo katã nye nubiawo le nufiafia me. Na wòtɔ; nye xɔ̃u, nye susu, eye nyeawo na wò - kple patching.',
          'Nu ka nèlɔ̃ be nàɖɔ, alo nàkpɔ ŋuɖuɖu nenu? Nye susu tso gɔme, nye ɖeɖe, eye nye xɔ̃u kple tests.',
          'Ɖe nu si nàdi tso nu sia me. Nye kpɔ nu sia le files, tests, kple docs me, eye nyeawo na wò nu si nye xɔ̃u.',
          'Na path, puzzle, alo principle. Nye kpɔ logic sia, nye gbeɖeɖe nu si wòɖe, eye nyeɖe nu sia.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Nye xɔ̃u be nàdzra repo sia',
          'OpenAmer le steering-a, arrr',
          "Nu ka nye dɔwɔwɔa, cap'n?",
          'Lolo dzo, keyboard wò',
          'Yo ho! Nye xɔ̃u be nàna order'
        ],
        bodies: [
          'Yɔ nu si nàdi - bug, feature, alo test si me nu gbe - eye nyedzra eɖe, matey. Diffs na plunder.',
          'Kplɔ nye yi charts (code) me eye nyeɖe hull-a, nyeɖu cannons (tests), eye nyeɖo PR si dzi',
          'Na error alo plan, ye scurvy dog. Nyedzra stack trace sia eye nyeawo treasure: green tests.',
          'Kpɔtɔm tsi X le afi. Me xlẽna, me ɖɔna, eye me commit-na kple dɔwɔwɔ nyuie, arrr.',
          'Na me bug ɖeka, repo path, alo kpɔkpɔrɔnu. Me xlẽna docs-wo eye me ayi kple code si wòawoa.'
        ]
      },
      shakespeare: {
        headlines: [
          'Meɖe kuku, dɔ ka nèvɔna?',
          'Míete! OpenAmer wòle nuwusi',
          'Gbe ka nèyɔna tso wò repository?',
          'Nuwo wòle nuwusi, cursor blinks',
          'Sɔ gbe, eye me ayra'
        ],
        bodies: [
          'Sɔ gbe tso wò bug, wò file, wò test si gbea, eye me ayra eñe kple xɔla ƒe asi eye me ayra diff nyuie.',
          'Kpɔtɔm code si le vovome. Me xlẽna, me ɖɔna, eye me ayra patch si nye nyuie eye wòle dzidzi.',
          'Na me wò stack trace alo wò mɔnu. Me ayi tso file-wo me, me ayra test-wo, eye me agblɔ eñe le gbe nyuie me.',
          'Gblɔ wò mɔnu, aƒetɔ nyuie. Wò branches-wo ayi, eye wò bugs-wo ayi tso afia.',
          'Gblɔ nu si nèdi. Me xlẽna, me ɖɔna, me commit-na - eye me agblẽ wò history o.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, dɔ ka nèvɔna?',
          'Atitsitsiwo wòle dzidzi, ready to code',
          "Hangin' ten le prompt",
          'Me lola adze wò agbelẽ, xɔ̃',
          'Tide le dzi, cursor le blinking'
        ],
        bodies: [
          'Na file ɖeka, bug, alo stack trace - me ayra eñe. Clean diffs, green tests, no wipeouts.',
          'Paste wò repo path alo bug si le vovome. Míayi, míadzra eñe, eye míagblẽ. Easy.',
          'Gblɔ vibe eñe: feature, refactor, hotfix. Me ayra test-wo, me ayra patch eñe, eye me agblẽ eñe, brah.',
          'Big bug? Little typo? Whole rewrite? Kpɔtɔm. Me dɔna kple code; wòe nɔ agogo kple rad commits.',
          'Gblɔ dɔ eñe eye míayi. Me xlẽna, me ɖɔna, me test-na, eye me commit-na nyuie'
        ]
      },
      teacher: {
        headlines: [
          'Class wòle nuwusi',
          'Nu ka míaxɔna ŋkɔm egbe?',
          'Meklẽ be maɖo wòtso',
          'Na me bi',
          'Míedzra nu tso basics-wo'
        ],
        bodies: [
          'Bi nu tso file, concept, alo error ɖeka. Me agblɔ why eñe, menye fix ɖeka ko o, eye me ayra example.',
          'Paste code na review, bug na debug, alo concept. Me ayra wò step by step.',
          'Kpɔtɔm problem eñe. Me ayra eñe ɖeka ɖeka, me agblɔ eñe, eye me agblẽ wò be nàdzra eñe ɖeka.',
          'Míexlẽna code eñe ekpɔ, míekpɔ root cause eñe, eye míewɔ mental model si nàɖo ŋu hã',
          'Gblɔ topic eñe alo paste snippet. Miɖo ŋu explanations, diagrams, eye practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell woxɔ. Mele nuɖoɖuwo nɔnɔ',
          'Agent loop le dodo',
          'Kpɔkpɔ dɔ wɔ dzra',
          'Stdin kpɔ',
          'Tools sia kpɔkpɔ'
        ],
        bodies: [
          'Na repo path, failing test, alo stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send prompt na tool calls. Supports multi-file edits, test runs, git ops, eye web fetches.',
          'Enter task. Me ayra plan, me ayra tools, me verify output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language alo structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Gblɔ change eñe; me ayra diffs eye test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu kpɔkpɔ dɔ wɔ sɔ!',
          'OpenAmer-san le wɔ wɔ',
          '*keyboard susu ketekete*',
          'Míawɔ dzɔ nutinya sia catu!',
          'mele dzeo wò gbe!'
        ],
        bodies: [
          'paste a buggy fiwe alo goaw~ me xlẽna, patch, eye test, aww with tiny pawprints on the diff owo',
          'teww me the task, no matter how smoww~ i pwomise cwean commits eye gentwe refactors, nyuu~',
          'dwop yur ewwor message hewe! me kpɔ cuwprit eñe, me dzra eñe, eye me ayra happy test suite owo',
          'give me a wepo path ow a buggo eye me ayra eñe uwu. gwr at bad code, kind to yu~',
          'me wun tests, edit fiwes, eye open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Nu ka míedzra egbe?',
        'Nu ka le wò susu me?',
        'Nu ka OpenAmer ayra?',
        'Afi ka míedzra?',
        'Nu ka le dzi?'
      ],
      bodies: [
        'ɖe bug, branch, plan, alo susu vava. Meaxlẽ repo la eye meaxɔ eya ɖe dɔ siwo nye nu nyuie.',
        'ƃa kodea, biabia, alo beavenu. Maele nuwo kpɔpɔ gbeɖeɖe egbe maɖe nuwo ɖe.',
        'ƃa dɔwɔna, nzɔme si me nu vɔ̃, alo plan si meɖe nu. Maɖo wòkpe ɖe be wòazu dɔwɔna.',
        'ƃa gbeɖeɖe, meta, alo file. Maele nuwo kpɔpɔ gbeɖeɖe egbe maɖe nuwo ɖe.',
        'ƃa nu si nɔ anyi. Maɖo wòkpe ɖe be maɖo nuwo ɖe anyi alo maɖe nuwo ɖe.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode le nyi. Nu kae mibu dɔ ɖe?',
        'Nu kae ${label} OpenAmer nɔ be wòakpɔ?',
        '${label} mode le nyi.',
        'Nu kae ${label} OpenAmer nɔ be wòawɔ?',
        'Fi kae mibu tso?'
      ],
      bodies: [
        'ƃa dɔwɔna, file, alo kpɔkpɔ. Makawɔ dɔ kple wò nu be dɔa nɔ anyi le repo sia me.',
        'ƃa nu si nɔ anyi alo beavenu. Maɖo dɔa ɖe wò nu me.',
        'ƃa gbeɖeɖe, file, alo kpɔkpɔ. Makawɔ dɔ kple wò nu.',
        'Tsɔ dɔa ɖe afi sia. Mado kpɔ dɔa le repo la me.',
        'Na nya siwo gbɔ wòtso nam, eye maɖu eŋu le ${label} ƒe ɖoɖo me.'
      ]
    }
  },
  menu: {
    file: 'Faɛl',
    view: 'Nukpɔkpɔ',
    agent: 'Dɔwɔla',
    help: 'Kpekpeɖeŋu',
    newSession: 'Ɖoɖo yeye',
    settings: 'Ɖoɖowo',
    sidebar: 'Akpaɖi',
    fileBrowser: 'Faɛl dzikpɔƒe',
    layoutEditor: 'Ɖoɖo trɔla',
    skills: 'Nunyanyawo',
    cron: 'Ɣeyiɣi ɖoɖo dɔwo',
    profiles: 'Nɔnɔmewo',
    agents: 'Dɔwɔlawo',
    artifacts: 'Nuwɔwɔwo',
    keybinds: 'Kpadala mɔ kpuiwo',
    about: 'OpenAmer ŋu',
    search: 'Di',
    language: 'Gbe',
    theme: 'Dzedzeme',
    themeLight: 'Kekea',
    themeDark: 'Vɔvɔ',
    themeSystem: 'Ɖoɖo'
  }
})
