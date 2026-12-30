import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// yo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const yo = defineLocale({
  keybinds: {
    set: 'Ṣeto',
    categories: {
      composer: 'Olùkọ̀wé',
      profiles: 'Àwọn profáìlì',
      session: 'Ìpàdé',
      navigation: 'Ìtọ́nisọ́nà',
      view: 'Ìwò'
    },
    actions: {
      'keybinds.openPanel': 'Ṣí àwọn ọ̀nà kíkúrú kíbọ́ọ̀dù',
      'nav.commandPalette': 'Ṣí palẹ́tì àṣẹ',
      'nav.commandCenter': 'Ṣí ibùdó àṣẹ',
      'nav.settings': 'Ṣí àwọn ìtò',
      'nav.profiles': 'Ṣí àwọn profáìlì',
      'nav.skills': 'Ṣí àwọn ọgbọ́n',
      'nav.messaging': 'Ṣí ìránṣẹ́',
      'nav.artifacts': 'Ṣí àwọn átífákítì',
      'nav.cron': 'Ṣí àwọn iṣẹ́ tí a ṣètò',
      'nav.agents': 'Ṣí àwọn aṣojú',
      'session.new': 'Ìpàdé tuntun',
      'session.newTab': 'Tábì ìpàdé tuntun',
      'session.newWindow': 'Fèrèsé tuntun',
      'session.next': 'Ìpàdé tó kàn',
      'session.prev': 'Ìpàdé tó kọjá',
      'session.slot.1': 'Yí padà sí ìpàdé àìpẹ́ 1',
      'session.slot.2': 'Yí padà sí ìpàdé àìpẹ́ 2',
      'session.slot.3': 'Yí padà sí ìpàdé àìpẹ́ 3',
      'session.slot.4': 'Yí padà sí ìpàdé àìpẹ́ 4',
      'session.slot.5': 'Yí padà sí ìpàdé àìpẹ́ 5',
      'session.slot.6': 'Yí padà sí ìpàdé àìpẹ́ 6',
      'session.slot.7': 'Yí padà sí ìpàdé àìpẹ́ 7',
      'session.slot.8': 'Yí padà sí ìpàdé àìpẹ́ 8',
      'session.slot.9': 'Yí padà sí ìpàdé àìpẹ́ 9',
      'session.focusSearch': 'Wá àwọn ìpàdé',
      'session.togglePin': 'Kàn ìpàdé ìsinsìnyí mọ́ / yọ ọ́ kúrò',
      'workspace.newWorktree': 'Igi iṣẹ́ tuntun',
      'composer.focus': 'Fojúsí olùkọ̀wé',
      'composer.modelPicker': 'Ṣí yíyan mọ́dẹ́lì',
      'composer.voice': 'Bẹ̀rẹ̀ / dá ìbánisọ̀rọ̀ ohùn dúró',
      'view.toggleSidebar': 'Tan / pa ẹ̀gbẹ́ àwọn ìpàdé',
      'view.toggleRightSidebar': 'Tan / pa aṣàwákiri fáìlì',
      'view.toggleReview': 'Tan / pa pánẹ́lì àyẹ̀wò',
      'view.showFiles': 'Fi aṣàwákiri fáìlì hàn',
      'view.showTerminal': 'Tan/pa tẹminali',
      'view.newTerminal': 'Tẹminali tuntun',
      'view.nextTerminal': 'Tẹminali tó tẹ̀lé',
      'view.prevTerminal': 'Tẹminali tó ṣáájú',
      'view.closeTerminal': 'Pa tẹminali',
      'view.terminalSelection': 'Fi àyàn tẹminali ránṣẹ́ sí ibi ìkọ̀wé',
      'view.closeTab': 'Pa tab',
      'view.reopenTab': 'Tún tab tí a pa ṣí',
      'view.flipPanes': 'Pààrọ̀ ẹ̀gbẹ́ sidebar',
      'appearance.toggleMode': 'Tan/pa ìmọ́lẹ̀ / òkùnkùn',
      'profile.default': 'Yí sí profáìlì àkọ́kọ́',
      'profile.switch.1': 'Yí sí profáìlì 1',
      'profile.switch.2': 'Yí sí profáìlì 2',
      'profile.switch.3': 'Yí sí profáìlì 3',
      'profile.switch.4': 'Yí sí profáìlì 4',
      'profile.switch.5': 'Yí sí profáìlì 5',
      'profile.switch.6': 'Yí sí profáìlì 6',
      'profile.switch.7': 'Yí sí profáìlì 7',
      'profile.switch.8': 'Yí sí profáìlì 8',
      'profile.switch.9': 'Yí sí profáìlì 9',
      'profile.switch.10': 'Yí sí profáìlì 10',
      'profile.switch.11': 'Yí sí profáìlì 11',
      'profile.switch.12': 'Yí sí profáìlì 12',
      'profile.switch.13': 'Yí sí profáìlì 13',
      'profile.switch.14': 'Yí sí profáìlì 14',
      'profile.switch.15': 'Yí sí profáìlì 15',
      'profile.switch.16': 'Yí sí profáìlì 16',
      'profile.switch.17': 'Yí sí profáìlì 17',
      'profile.switch.18': 'Yí sí profáìlì 18',
      'profile.next': 'Profáìlì tó tẹ̀lé',
      'profile.prev': 'Profáìlì tó ṣáájú',
      'profile.toggleAll': 'Tan/pa ìwò gbogbo profáìlì',
      'profile.create': 'Ṣẹ̀dá profáìlì',
      'composer.send': 'Rán ìfiránṣẹ́',
      'composer.newline': 'Fi ìlà tuntun sí',
      'composer.steer': 'Darí ìyí tó ń lọ',
      'composer.queue': 'Fi ìfiránṣẹ́ sínú ìlà',
      'composer.sendQueued': 'Rán ìyí tó tẹ̀lé nínú ìlà',
      'composer.mention': 'Tọ́ka sí àwọn fáìlì, fódà, URL',
      'composer.slash': 'Pẹpẹ àṣẹ slash',
      'composer.help': 'Ìrànwọ́ kíákíá',
      'composer.history': 'Yí popover / ìtàn',
      'composer.cancel': 'Tì popover · fagilé ìṣe'
    },
    title: 'Àwọn ìró kíbọ́ọ̀dù',
    subtitle: open => `Tẹ ìró kan láti yí i padà · ${open} ṣí panel yìí padà.`,
    search: 'Wá àwọn ìró…',
    rebind: 'Yí padà',
    reset: 'Padà sí àkòtán',
    resetAll: 'Pa gbogbo rẹ̀ padà',
    pressKey: 'Tẹ kókó kan…',
    conflictWith: label => `A tún so mọ́ “${label}”`
  },
  fileMenu: {
    revealFileManager: 'Ṣí folda tó ní í',
    revealInSidebar: 'Fi hàn nínú igi fáìlì',
    copyPath: 'Ṣe ẹ̀dà Ọ̀nà',
    copyRelativePath: 'Ṣe ẹ̀dà Ọ̀nà Ìbátan',
    rename: 'Yí orúkọ padà…',
    delete: 'Paarẹ́',
    renameTitle: 'Yí orúkọ padà',
    renameLabel: 'Orúkọ tuntun',
    deleteBody: 'Yóò lọ sí Apo Idọ́tí — o lè dá a padà látibẹ̀.',
    pathCopied: 'A ti ṣe ẹ̀dà ọ̀nà',
    revealFinder: 'Fi hàn nínú Finder',
    revealExplorer: 'Fi hàn nínú File Explorer',
    deleteTitle: name => `Siba ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop ti ṣetán',
    steps: {
      connectingGateway: 'Ń sopọ̀ mọ́ gateway desktop alààyè',
      loadingSettings: 'Ń gbé ètò OpenAmer',
      loadingSessions: 'Ń gbé àwọn ìsọ̀rọ̀ aipẹ́',
      startingDesktopConnection: 'Ń bẹ̀rẹ̀ ìsopọ̀ desktop',
      startingOpenAmerDesktop: 'Ń bẹ̀rẹ̀ OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Ìlànà abẹ́lẹ̀ OpenAmer ti jáde.',
      backgroundExitedDuringStartup: 'Ìlànà abẹ́lẹ̀ OpenAmer ti jáde nígbà ìbẹ̀rẹ̀.',
      backendStopped: 'Backend ti dúró',
      desktopBootFailed: 'Ìbẹ̀rẹ̀ desktop kùnà',
      gatewayConnectionLost: 'A ti pàdánù ìsopọ̀ sí gateway',
      gatewaySignInRequired: 'Ìwọlé gateway pọn dandan',
      ipcBridgeUnavailable: 'Afárá IPC desktop kò wà.'
    },
    failure: {
      title: 'OpenAmer kò lè bẹ̀rẹ̀',
      description:
        'Gateway abẹ́lẹ̀ kò dìde. Gbìyànjú ọ̀kan lára àwọn ìgbésẹ̀ ìmúpadà ní ìsàlẹ̀. Kò sí nǹkan níbí tí yóò pa àwọn ìsọ̀rọ̀ tàbí ètò rẹ rẹ́.',
      remoteTitle: 'Ìwọlé gateway jíjìnnà pọn dandan',
      remoteDescription:
        'Àkókò ìsọ̀rọ̀ gateway jíjìnnà rẹ ti tán. Tún wọlé láti sopọ̀ mọ́. Kò sí nǹkan níbí tí yóò pa àwọn ìsọ̀rọ̀ tàbí ètò rẹ rẹ́.',
      retry: 'Tún gbìyànjú',
      repairInstall: 'Ìmúpadà ìfiṣe',
      useLocalGateway: 'Lo gateway ìbílẹ̀',
      gatewaySettings: 'Ètò gateway',
      back: 'Padà',
      openLogs: 'Ṣí àwọn àkọsílẹ̀',
      repairHint: 'Ìmúpadà yóò tún ẹ̀rọ ìfiṣe ṣiṣẹ́, ó sì lè gba àwọn ìṣẹ́jú díẹ̀ lórí ẹ̀rọ tuntun.',
      signOutAndSignIn: 'Jáde & wọlé',
      remoteFailureHint: 'Ṣàyẹ̀wò URL gateway àti ìwọlé lábẹ́ Ètò gateway, tàbí yí padà sí gateway ìbílẹ̀.',
      hideRecentLogs: 'Fi àwọn àkọsílẹ̀ aipẹ́ pamọ́',
      showRecentLogs: 'Fi àwọn àkọsílẹ̀ aipẹ́ hàn',
      signedInTitle: 'Ti wọlé',
      signedInMessage: 'Ń tún sopọ̀ mọ́ gateway jíjìnnà…',
      signInIncompleteTitle: 'Ìwọlé kò parí',
      signInIncompleteMessage: 'Ferese ìwọlé ti pa kí ìjẹ́rìí ìdánimọ̀ tó parí.',
      signInFailed: 'Ìwọlé kùnà',
      signInToRemoteGateway: 'Wọlé sí ẹnu-ọ̀nà jíjìn',
      identityProvider: 'Olùpèsè ìdánimọ̀ rẹ',
      remoteSignInHint: signInLabel =>
        `Okuggya mu kaseera ka browser eyasavudde, oluvanyuma okuggula ${signInLabel}. Kokolesa local gateway okukyusa ku bundled backend.`,
      signInWithProvider: provider => `Yingira n' ${provider}`
    },
    desktopBootFailedWithMessage: message => `Okutambula kw'eddesiki kulekese: ${message}`
  },
  notifications: {
    region: 'Àwọn ìfitónilétí',
    hide: 'Pamọ́',
    show: 'Fi hàn',
    clearAll: 'Yọ gbogbo',
    dismiss: 'Fagilé ìfitónilétí',
    details: 'Àlàyé',
    copyDetail: 'Dàkọ àlàyé',
    copyDetailFailed: 'Kò lè dàkọ àlàyé ìfitónilétí',
    backendOutOfDateTitle: 'Backend ti pẹ́',
    backendOutOfDateMessage:
      'Backend OpenAmer rẹ ti pẹ́ ju ẹ̀dá desktop yìí lọ, ó sì lè má ṣiṣẹ́ dáadáa. Ṣe ìmúdójúúrẹ̀ kí wọ́n dọ́gba.',
    installMethodUnsupportedTitle: 'Ọ̀nà ìfiṣẹ́de kò ní àtìlẹ́yìn',
    updateOpenAmer: 'Ṣe ìmúdójúúrẹ̀ OpenAmer',
    updateReadyTitle: 'Ìmúdójúúrẹ̀ ti ṣetán',
    seeWhatsNew: 'Wo ohun tuntun',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nílò ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs kọ API key (401).',
      gatewayAuthFailed: 'Ìjẹ́rìí gateway kùnà — ṣàyẹ̀wò API_SERVER_KEY rẹ.',
      methodNotAllowed:
        'Backend desktop kọ ìbéèrè yẹn (405 Method Not Allowed). Gbìyànjú láti tún OpenAmer Desktop bẹ̀rẹ̀.',
      microphonePermission: 'A kọ ìyọ̀nda maikrofónù.',
      openaiRejectedApiKey: 'OpenAI kọ API key.',
      openaiTtsNeedsKey: 'OpenAI TTS nílò VOICE_TOOLS_OPENAI_KEY tàbí OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI gakyise API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Ṣètò ìyí ọ̀rọ̀ sísọ sí ọ̀rọ̀ kíkọ láti lo ipò ohùn.',
      couldNotStartSession: 'Kò lè bẹ̀rẹ̀ ìpàdé ohùn',
      microphoneAccessDenied: 'A kọ àǹfààní maikrofónù.',
      microphoneConstraintsUnsupported: 'Ẹ̀rọ yìí kò ṣe àtìlẹ́yìn àwọn ààlà maikrofónù.',
      microphoneFailed: 'Maikrofónù kùnà',
      microphoneInUse: 'Àpp mìíràn ti ń lo maikrofónù náà.',
      microphonePermissionDenied: 'A kọ ìyọ̀nda maikrofónù.',
      microphoneStartFailed: 'Kò lè bẹ̀rẹ̀ gbígbà ohùn maikrofónù.',
      microphoneUnsupported: 'Runtime yìí kò ṣe àtìlẹ́yìn gbígbà ohùn maikrofónù.',
      noMicrophone: 'A kò rí maikrofónù kankan.',
      noSpeechDetected: 'A kò gbọ́ ọ̀rọ̀ sísọ',
      playbackFailed: 'Ìtújáde ohùn kùnà',
      recordingFailed: 'Gbígbà ohùn kùnà',
      transcriptionFailed: 'Ìyí ohùn sí ọ̀rọ̀ kùnà',
      transcriptionUnavailable: 'Okukyusa eddoboozi mu maandiko tekikaliwo kati.',
      tryRecordingAgain: 'Geekola okureko nate.',
      unavailable: 'Eddoboozi tekikaliwo'
    },
    more: count => `${count} endirise ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} kyakyusa ${count === 1 ? '' : 's'} kiriko.`,
    native: {
      approvalTitle: 'Okukkiriza kukoledwa',
      approveAction: 'Kkiriza',
      rejectAction: 'Gaana',
      inputTitle: 'Okuyingiza kukoledwa',
      inputBody: 'OpenAmer egendera mu kusuubira okuddamu kwo.',
      turnDoneTitle: 'OpenAmer yakala',
      turnDoneBody: 'Eddoboozi lyaliyise.',
      turnErrorTitle: 'Okukyusa kulekese',
      backgroundDoneTitle: "Omulimu gw'embuta gwakala",
      backgroundFailedTitle: "Omulimu gw'embuta gulekese",
      creditsTitle: "Sente z'okukozesa"
    }
  },
  settings: {
    plugins: {
      empty: 'Kò tíì sí àfikún desktop kankan tí a fi sọ́kẹ̀.',
      kinds: {
        bundled: 'Tí ó wà pẹ̀lú',
        disk: 'Lórí diskì',
        runtime: 'Àkókò ìṣiṣẹ́'
      },
      title: 'Àwọn plugin desktop',
      blurb:
        'Àwọn ìtẹ̀síwájú UI tí a gbé sínú app yìí — tí a so pọ̀ mọ́ build, tàbí tí a sọ sínú folda desktop-plugins (pẹ̀lú àwọn tí OpenAmer kọ). Dídìí máa ń yọ plugin kan lẹ́sẹ̀kẹsẹ̀, yóò sì dúró kọjá àwọn ìtúnbẹ̀rẹ̀.',
      openFolder: 'Ṣí folda plugin',
      rescan: 'Tún ṣàyẹ̀wò',
      reveal: 'Fi hàn nínú olùṣàkóso fáìlì',
      enable: 'Mú ṣiṣẹ́',
      disable: 'Dìí',
      failed: 'kùnà',
      count: n => `A ti fi ${n} sílẹ̀`,
      manage: 'Ṣàkóso àwọn plúgíín ẹjọ́'
    },
    notifications: {
      title: 'Àwọn ìfitónilétí',
      intro:
        'Àwọn ìfitónilétí desktop àbínibí, yàtọ̀ sí àwọn toast inú app. Wọ́n jẹ́ ti ẹrọ — kọ̀mpútà kọ̀ọ̀kan máa ń tọ́jú ètò rẹ̀.',
      enableAll: 'Mú ìfitónilétí ṣiṣẹ́',
      enableAllDesc: 'Switi pátápátá. Pa eyi láti dákẹ́ gbogbo ìfitónilétí tí ó wà nísàlẹ̀.',
      focusedHint: 'Àwọn ìkìlọ̀ ìparí máa ń ṣiṣẹ́ nìkan nígbà tí OpenAmer wà ní abẹ́lẹ̀.',
      kinds: {
        approval: {
          label: 'Ìfọwọ́sí nílò',
          description: 'Àṣẹ kan ń dúró fún ọ láti fọwọ́ sí i tàbí kọ̀ ọ́.'
        },
        input: {
          label: 'Ìtẹ̀wọ́lé nílò',
          description: 'OpenAmer béèrè ìbéèrè tàbí nílò ọ̀rọ̀ìpamọ́ tàbí àṣírí.'
        },
        turnDone: {
          label: 'Ìdáhùn ti ṣetán',
          description: 'Ìyí kan parí nígbà tí OpenAmer wà ní abẹ́lẹ̀.'
        },
        turnError: {
          label: 'Ìyí kùnà',
          description: 'Ìyí kan parí pẹ̀lú àṣìṣe.'
        },
        backgroundDone: {
          label: 'Iṣẹ́ abẹ́lẹ̀ ti parí',
          description: 'Àṣẹ terminal abẹ́lẹ̀ kan ti parí.'
        },
        credits: {
          label: 'Àwọn ìkìlọ̀ kírẹ́dítì',
          description: 'Àǹfààní kírẹ́dítì ti dúró tàbí ti padà.'
        }
      },
      test: 'Fi ìfitónilétí ìdánwò ránṣẹ́',
      testTitle: 'OpenAmer',
      testBody: 'Àwọn ìfitónilétí ń ṣiṣẹ́.',
      testSent:
        'A ti rán ìdánwò. Bí kò bá sí ohun tí ó farahàn, ṣàyẹ̀wò àwọn ìyọ̀nda ìfitónilétí OS rẹ àti Focus/Do Not Disturb.',
      testUnsupported: 'Ètò yìí kò ṣe àtìlẹ́yìn ìfitónilétí àbínibí.',
      completionSoundTitle: 'Ohùn Ìparí',
      completionSoundDesc: 'Á máa dún nígbà tí ìyí aṣojú kan bá parí. Yan ètò àdáṣe kí o sì wo ìgbéwò rẹ̀ níbí.',
      completionSoundPreview: 'Ìgbéwò'
    },
    sections: {
      model: 'Mọ́dẹ́lì',
      chat: 'Ìjíròrò',
      appearance: 'Ìrísí',
      workspace: 'Ààyè iṣẹ́',
      safety: 'Ààbò',
      memory: 'Ìrántí & Àyíká',
      voice: 'Ohùn',
      advanced: 'Ìlọ́tẹ̀'
    },
    searchPlaceholder: {
      about: 'Nípa OpenAmer Desktop',
      config: 'Wá àwọn ètò...',
      gateway: 'Ìsopọ̀ Gateway...',
      keys: 'Wá àwọn kọ́kọ́rọ́ API...',
      mcp: 'Wá àwọn sẹ́bà MCP...',
      sessions: 'Wá àwọn ìsọ̀rọ̀ tí a fipamọ́...'
    },
    closeSettings: 'Tì ètò',
    exportConfig: 'Fi ìṣètò jáde',
    importConfig: 'Gbé ìṣètò wọlé',
    resetToDefaults: 'Padà sí àkọ́kọ́',
    resetConfirm: 'Padà gbogbo ètò sí àkọ́kọ́ OpenAmer?',
    exportFailed: 'Ìjáde kùnà',
    resetFailed: 'Ìpadà kùnà',
    nav: {
      providers: 'Àwọn olùpèsè',
      providerAccounts: 'Àwọn àkọsílẹ̀',
      providerApiKeys: 'Kọ́kọ́rọ́ API',
      providerCustomEndpoints: 'Àwọn endpoint àkànṣe',
      gateway: 'Ẹnubọ̀dà',
      apiKeys: 'Irinṣẹ́ & Kọ́kọ́rọ́',
      keybinds: 'Àwọn shortcut kíbọ́ọ̀dù',
      keysTools: 'Irinṣẹ́',
      keysSettings: 'Ètò',
      archivedChats: 'Chat tí a fipamọ́',
      about: 'Nípa',
      billing: 'Ìsanwó',
      notifications: 'Ìfitónilétí',
      plugins: 'Àwọn plugin',
      mcp: 'MCP',
      groups: {
        chat: 'Ìbáraẹnisọ̀rọ̀ & àwọn ìdáhùn',
        connect: 'Ànfààní & àwọn kọ́kọ́rọ́',
        behavior: 'Ìhùwà',
        surface: 'Ìfarahàn',
        system: 'Ètò'
      },
      appearanceViews: {
        display: 'Ìfihàn',
        language: 'Èdè',
        pet: 'Alábàákẹ́gbẹ́',
        theme: 'Àwòrán'
      },
      modelViews: {
        main: 'Àwòṣe àkọ́kọ́',
        fallback: 'Àwọn àwòṣe àfidípò',
        auxiliary: 'Àwọn àwòṣe olùrànlọ́wọ́',
        subagents: 'Àwọn aṣojú abẹ́lẹ̀',
        moa: 'Àdàpọ̀ àwọn aṣojú'
      }
    },
    modeOptions: {
      light: {
        label: 'Ìmọ́lẹ̀',
        description: 'Àwọn ojú desktop tó mọ́lẹ̀'
      },
      dark: {
        label: 'Òkùnkùn',
        description: 'Àyè iṣẹ́ aláìdán'
      },
      system: {
        label: 'Sístẹ́mù',
        description: 'Tẹ̀lé ìrísí OS'
      }
    },
    appearance: {
      title: 'Ìrísí',
      intro:
        'Àwọn ìfẹ́ ìfihàn orí desktop nìkan ni wọ́n. Ipò ń ṣàkóso ìmọ́lẹ̀; àwòrán ń ṣàkóso àwò àkànṣe àti ọ̀ṣọ́ ojú ìsọ̀rọ̀.',
      colorMode: 'Ipò Àwọ̀',
      colorModeDesc: 'Yan ipò tí ó dúró tàbí jẹ́ kí OpenAmer tẹ̀lé ètò sístẹ́mù rẹ.',
      toolViewTitle: 'Ìfihàn Ìpè Irinṣẹ́',
      toolViewDesc: 'Ọjà ń fi àwọn ẹrù irinṣẹ́ àìsèdá pamọ́; Ìmọ̀-ẹ̀rọ ń fi ìwọlé/ìjáde kíkún hàn.',
      uiScaleTitle: 'Ìwọ̀n UI',
      translucencyTitle: 'Ìtànńjẹ́ Ferese',
      translucencyDesc: 'Wo desktop rẹ láti inú gbogbo fèrèsé. macOS àti Windows nìkan.',
      backdropTitle: 'Ẹ̀yìn Ìsọ̀rọ̀',
      backdropDesc: 'Àwòrán ère tó kò hàn gbangba lẹ́yìn ìsọ̀rọ̀.',
      embedsTitle: 'Àwọn àkóónú tí a fi sínú ìlà',
      embedsDesc:
        'Àwọn àwòrán àkójọpọ̀ ń gbé wọlé láti àwọn ojú-ìwé ẹlẹ́ni-kẹta (YouTube, X, …). Bèèrè ń fi àpèrè hàn títí tí ìwọ yóò fi gbà ọ̀kọ̀ọ̀kan; Nígbà gbogbo ń gbé wọn wọlé fúnra rẹ̀; Pààrẹ́ ń jẹ́ kí àwọn ìjápọ̀ wà bíi tiwọn.',
      embedsAsk: 'Bèèrè',
      embedsAlways: 'Nígbà gbogbo',
      embedsOff: 'Pààrẹ́',
      product: 'Ọjà',
      productDesc: 'Ìṣe irinṣẹ́ tó rọrùn fún ènìyàn pẹ̀lú àwọn àkópọ̀ kúkúrú.',
      technical: 'Ìmọ̀-ẹ̀rọ',
      technicalDesc: 'Fi àwọn àlàyé ìwọlé/àbájáde irinṣẹ́ àìsèdá àti àwọn kúlẹ̀kúlẹ̀ ìpele-kékeré kún un.',
      themeTitle: 'Àwòrán',
      themeDesc: 'Àwọn àwòrán desktop nìkan. Ipò tí a yàn ni a ń fi sí orí.',
      installTitle: 'Fi sínú láti VS Code',
      installDesc:
        'Lẹ̀ ìdánimọ̀ àfikún Marketplace (àpẹẹrẹ: dracula-theme.theme-dracula) láti yí àwòrán àwọ̀ rẹ̀ padà sí àwòrán desktop.',
      installButton: 'Fi sínú',
      installing: 'Ń fi sínú…',
      installError: 'Kò lè fi àwòrán yẹn sínú.',
      removeTheme: 'Yọ àwòrán kúrò',
      importedBadge: 'Ti wọlé',
      pet: {
        title: 'Ẹran-ọ̀sìn',
        intro:
          'Gba mascot petdex aláwòrán kan ti o maa n fo lori app naa ti o si dahun si ohun ti OpenAmer n se — n sare nigba ti awon irinse n sise, n se ayeye nigba aseyori, n koro nigba awon asise.',
        restartHint:
          'Awon ohun osin nilo atunbere kiakia — app ti n sise bere siwaju ki a to fi ẹya yi kun. Pa OpenAmer ki o si tun un ṣii, lẹhinna pada si ibi.',
        on: 'Tan',
        off: 'Pa',
        scaleTitle: 'Iwọn',
        scaleDesc: 'Tun iwọn mascot ti n fo ṣe. O kan gbogbo ibi lẹsẹkẹsẹ.',
        roamTitle: 'Rin kiri',
        roamDesc: 'Jẹ ki ohun osin naa rin kiri ninu ferese funrarẹ nigba ti o ba daduro.',
        chooseTitle: 'Yan ohun osin kan',
        chooseDesc: 'Yiyan ọkan yoo fi sori ẹrọ (ti o ba nilo) ki o si mu ki o ṣiṣẹ.',
        searchPlaceholder: 'Wa awon ohun osin…',
        unreachable: 'Ko le de petdex gallery. Ṣayẹwo asopọ rẹ ki o si tun oju-iwe yii ṣii.',
        installedTag: 'ti fi sori ẹrọ',
        generatedTag: 'Ti ṣẹda',
        deleteBody: 'Eyi yoo pa ohun osin naa rẹ patapata — a ko le fi sori ẹrọ lẹẹkansi.',
        deleteConfirm: 'Paarẹ',
        renameTitle: 'Tun oruko ohun osin ṣe',
        renamePlaceholder: 'Sọ oruko ohun osin rẹ',
        renameSave: 'Fipamọ',
        noneAvailable: 'Ko si ohun osin ti o wa lati tan ni bayi.',
        turnOnFailed: 'Ko le tan ohun osin naa.',
        turnOffFailed: 'Ko le pa ohun osin naa.',
        noMatch: query => `Kò sí ẹyà kankan tó bá "${query}" mu.`,
        countCapped: (cap, total) => `Ń fihàn ${cap} nínú ${total} — tẹ ọ̀rọ̀ láti dín wọn kù.`,
        count: n => `Ẹranko ọ̀sìn ${n}${n === 1 ? '' : 's'}.`,
        uninstall: name => `Yọ ${name} kúrò`,
        delete: name => `Pa ${name} rẹ́`,
        deleteTitle: name => `Ṣé kí á pa ${name} rẹ́?`,
        rename: name => `Yí orúkọ ${name} padà`,
        exportPet: name => `Ṣàgbéjáde ${name}`,
        adoptFailed: slug => `Kò ṣeé ṣe láti gba ${slug} tọ́jú`,
        uninstallFailed: slug => `Kò ṣeé ṣe láti yọ ${slug} kúrò`,
        renameFailed: slug => `Kò ṣeé ṣe láti yí orúkọ ${slug} padà`,
        exportFailed: slug => `Kò ṣeé ṣe láti gbé ${slug} jáde`
      },
      uiScaleDesc: (percent: number) =>
        `Ó ń gbé ọ̀rọ̀ àti àwọn ohun ìṣàkóso tóbi sí i ní gbogbo app. Cmd/Ctrl pẹ̀lú +, - àti 0 tún ń ṣiṣẹ́. Èyí tí ó wà lọ́wọ́: ${percent}%.`,
      embedsReset: (count: number) => `Tún ${count} ààyè ${count === 1 ? 'service' : 'services'} ṣe`,
      themeProfileNote: profile => `A ti sọ́ fún profile ${profile} — profile kọọkan ní theme tirẹ̀.`,
      installPlaceholder: 'olùtẹ̀jáde.àfikún',
      installed: name => `A ti fi “${name}” sínú rẹ̀.`,
      themeDescriptions: {
        cyberpunk: 'Aláàlà green neon lórí ọ̀fẹ́ — ọ̀nà-ìlé matrix',
        ember: 'Crimson àtọ́ àti bronze — ìfẹ́ àwọn ọ̀rọ̀',
        midnight: 'Bú-ìyàlẹ̀ ọ̀kọ́-ìdúgbé pẹ̀lú àwọn àmì òwọ́',
        mono: 'Grayscale mímọ́ — kúrú àti kúnún',
        openamer: 'Àwọn ààlà glass pẹ̀lú àwọn àmì OpenAmer blue',
        'openamer-2026': 'Àwọ̀ àárá ọ̀tọ̀, ìṣe ọ̀nà fẹ́lẹ́, àtúnṣe pill — ìṣàlà 2026',
        slate: 'Búlúú slate aláàárà — àkọ́kọ́ ìṣè́tòsìn fọ́kùs',
        'openamer-2027': 'Iṣẹ́ àpẹ̀kọ́ àpẹ̀lẹ̀ àṣẹ́, àṣẹ́ àṣẹ́kẹ́, ọ̀kan àgbáyé 2027'
      },
      themeSearchPlaceholder: 'Wá àwọ̀ àkọ́kọ́ rẹ̀ tàbí VS Code Marketplace…',
      themeMarketplaceTag: 'Láti VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Ẹya ko si',
      updates: 'Awon imudojuiwọn',
      checkNow: 'Ṣayẹwo bayi',
      checking: 'N ṣayẹwo…',
      seeWhatsNew: 'Wo ohun tuntun',
      updateNow: 'Ṣe imudojuiwọn bayi',
      releaseNotes: 'Awon akọsilẹ itusilẹ',
      onLatest: 'O wa lori ẹya tuntun julọ.',
      installing: 'Imudojuiwọn kan n fi sori ẹrọ lọwọlọwọ.',
      cantUpdate: 'Ẹya yii ko le ṣe imudojuiwọn funrarẹ lati inu app naa.',
      cantReach: 'A ko le de server imudojuiwọn.',
      tapCheck: 'Tẹ "Ṣayẹwo bayi" lati wa awon imudojuiwọn.',
      justNowSuffix: '· ni bayi',
      automaticUpdates: 'Awon imudojuiwọn alaifọwọyi',
      automaticUpdatesDesc:
        'OpenAmer n ṣayẹwo awon imudojuiwọn laifọwọyi ni abẹlẹ ki o si sọ fun ọ nigba ti ọkan ba ṣetan.',
      never: 'rara',
      justNow: 'ni bayi',
      heading: 'OpenAmer fún Kọ̀ǹpútà Orí Tábìlì',
      version: value => `Ẹ̀yà ${value}`,
      updateReady: count => `Ìfihàn tuntun ti ṣe tán (àwọn ìyípadà ${count} ${count === 1 ? '' : 's'} ti wà nínú rẹ̀).`,
      lastChecked: age => `Ìyẹ̀wò tókèrẹ́rẹ́ ${age}`,
      branchCommit: (branch, commit) => `Ẹ̀ka ${branch} · Ìgbésí ayé ${commit}`,
      minAgo: count => `Ìṣẹ́jú ${count} sẹ́yìn`,
      hoursAgo: count => `Wákàtí ${count} sẹ́yìn`,
      daysAgo: count => `Ọjọ́ ${count} sẹ́yìn`
    },
    gateway: {
      probeError: 'A kò tíì le dé ẹnu-ọna yii. Ẹ wo URL — ọ̀nà ìfọwọ́sí yóò hàn ní kété tí ó bá dáhùn.',
      signedIn: 'O ti wọlé',
      signIn: 'Wọlé',
      signOut: 'Jáde',
      authTitle: 'Ìfọwọ́sí',
      authSignedInPassword: 'Ẹnu-ọna yii ń lo orúkọ olùmúlò àti ọ̀rọ̀ ìpamọ́. O ti wọlé; àkókò ìsopọ̀ yóò sọ́tun fúnra rẹ̀.',
      authSignedInOauth: 'Ẹnu-ọna yii ń lo OAuth. O ti wọlé; àkókò ìsopọ̀ yóò sọ́tun fúnra rẹ̀.',
      authNeedsPassword: 'Ẹnu-ọna yii ń lo orúkọ olùmúlò àti ọ̀rọ̀ ìpamọ́. Wọlé láti fọwọ́ sí àpùpọ̀ orí tabili yii.',
      tokenTitle: 'Tọ́kẹ̀n àkókò ìsopọ̀',
      tokenDesc: 'Tọ́kẹ̀n àkókò ìsopọ̀ pánẹ́ẹ̀lì tí a ń lò fún REST àti WebSocket. Fi sí òfo láti tọ́jú tọ́kẹ̀n tí a fipamọ́.',
      savedToken: 'ti fipamọ́',
      pasteSessionToken: 'Lẹ̀ tọ́kẹ̀n àkókò ìsopọ̀ mọ́',
      testRemote: 'Dán ẹnu-ọna jijin wò',
      saveForRestart: 'Fipamọ́ fún ìtúnbẹ̀rẹ̀ tó ń bọ̀',
      saveAndReconnect: 'Fipamọ́ kí o sì tún sopọ̀',
      diagnostics: 'Ìwádìí',
      diagnosticsDesc: 'Fi desktop.log hàn nínú olùṣàkóso fáìlì rẹ — ó wúlò nígbà tí ẹnu-ọna bá kùnà láti bẹ̀rẹ̀.',
      openLogs: 'Ṣí àwọn àkọsílẹ̀',
      incompleteTitle: 'Ẹnu-ọna jijin kò pé',
      incompleteSignIn: 'Tẹ URL jijin kan síi kí o sì wọlé kí o tó yípadà sí jijin.',
      incompleteToken: 'Tẹ URL jijin kan àti tọ́kẹ̀n àkókò ìsopọ̀ síi kí o tó yípadà sí jijin.',
      incompleteSignInTest: 'Tẹ URL jijin kan síi kí o sì wọlé kí o tó dán wò.',
      incompleteTokenTest: 'Tẹ URL jijin kan àti tọ́kẹ̀n àkókò ìsopọ̀ síi kí o tó dán wò.',
      enterUrlFirst: 'Kọ́kọ́ tẹ URL jijin kan síi.',
      restartingTitle: 'Ìsopọ̀ ẹnu-ọna ń tún bẹ̀rẹ̀',
      savedTitle: 'A ti fipamọ́ ètò ẹnu-ọna',
      restartingMessage: 'OpenAmer Desktop yóò tún sopọ̀ ní lílo ètò tí a fipamọ́ — shell yóò dúró sílẹ̀.',
      savedMessage: 'A ti fipamọ́ fún ìtúnbẹ̀rẹ̀ tó ń bọ̀.',
      reachableTitle: 'Ẹnu-ọna jijin ṣeé dé',
      signedOutTitle: 'O ti jáde',
      signedOutMessage: 'A ti nu àkókò ìsopọ̀ ẹnu-ọna jijin kuro.',
      failedLoad: 'Ètò ẹnu-ọna kùnà láti gbé wọlé',
      signInFailed: 'Ìwọlé kùnà',
      signOutFailed: 'Ìjáde kùnà',
      testFailed: 'Ìdánwò ẹnu-ọna jijin kùnà',
      applyFailed: 'A kò le fi ètò ẹnu-ọna sílò',
      saveFailed: 'A kò le fipamọ́ ètò ẹnu-ọna',
      sshTitle: 'Sopọ̀ nípasẹ̀ SSH',
      sshDesc:
        'A ń bẹ̀rẹ̀ OpenAmer lórí ẹ̀rọ jijin nípasẹ̀ SSH, a sì ń gbé e wọ inú àpùpọ̀ yii — kò sí ohun tí ẹ gbọ́dọ̀ bẹ̀rẹ̀ tàbí fi ara yín hàn. Ó nílò àǹfààní SSH tó ń ṣiṣẹ́ tí ó dá lórí kọ́kọ́rọ́ sí host.',
      sshTrustHint: 'A gbára lé kọ́kọ́rọ́ host àkọ́kọ́ tí ó hàn, a sì pinnu rẹ̀; àwọn ìyípadà tó tẹ̀le yóò kùnà tààrà.',
      loading: 'Ń gbé ẹ̀tọ́ àgbègbè sílẹ̀...',
      unavailableTitle: 'Ẹ̀tọ́ àgbègbè kò wà',
      unavailableDesc: 'Ìpinnu IPC dẹskítọ́p kò ṣàlàyé ẹ̀tọ́ àgbègbè.',
      title: 'Ìbànújẹ àgbègbè',
      envOverride: 'env yọ́sí',
      intro:
        'OpenAmer Desktop bẹ́rẹ̀ sí ìpinnu àgbègbè àtijọ́ ṣíi nípa àfikun. Lo ìpinnu àgbègbè àlàáfíà tí ó bá fẹ́ kí ìṣẹ́-ọ̀rọ̀ yì tó ẹ̀dá OpenAmer backend tí a ti bẹ́rẹ̀ lórí ẹ̀dá míràn tabi lórí àfikún tí a gbàgbọ́. Yàn àkọ́lé ní ìsàlẹ̀ láti fún ni ìpinnu àgbègbè àlàáfíà rẹ̀.',
      appliesTo: 'Ṣe fún',
      allProfiles: 'Gbogbo àkọ́lé',
      defaultConnection: 'Ìbànújẹ àfikun fún gbogbo àkọ́lé tí kò ní yọ́sí rẹ̀.',
      profileConnection: profile =>
        `Ìpinnu tí a ṣe afikun nígbà kan nígbà tí “${profile}” ni àpẹrẹ tí a ṣe ṣíṣẹ́. Yàn “Lo ìpinnu kókó” láti fi ìpinnu rẹ̀ sílẹ̀.`,
      envOverrideTitle: 'Àwọn ẹ̀kọ́ àìlerí ṣe ṣàlàyé wíwá àkóso àpẹrẹ àtijọ́ra yìí.',
      envOverrideDesc:
        'Fi OPENAMER_DESKTOP_REMOTE_URL àti OPENAMER_DESKTOP_REMOTE_TOKEN sílẹ̀ láti lo ìpinnu tí a ti fi hàn ní ìsàlẹ̀.',
      modeTitle: 'Àkóso ìpinnu',
      localTitle: 'Ìpinnu àbíyí',
      localDesc:
        'Bẹ́rẹ̀ OpenAmer backend àgbàgbà lórí localhost. Ìyí ni àkóso kókó àti ó ṣe ṣíṣẹ́ láìka ìpinnu ìntánẹ́ẹ́tì.',
      inheritTitle: 'Lo ìpinnu kókó',
      inheritDesc: 'Fi ìtàn àpẹrẹ yìí sílẹ̀ àti lo ìpinnu kókó.',
      remoteTitle: 'Ìpinnu òde',
      remoteDesc: 'Pinnu àkóso àtijọ́ra yìí sí OpenAmer backend òde.',
      remoteAuthHint:
        'Àwọn ìpinnu tí a gbe lórí òkè lo OAuth tabi orúkọ olùṣakóso àti àwọn àkóso; tí a gbe lórí ẹ̀dá lẹ́wa lè lo àkóso ìsìnmi.',
      cloudTitle: 'Àwọsánmà OpenAmer',
      cloudDesc: 'Tẹ́lé sí OpenAmer Cloud kankan àti yàn nípa àwọn agbègbè lórí àkọ́lé rẹ — kò sí URL láti fi sí.',
      cloudSignInTitle: 'Àwọsánmà OpenAmer',
      cloudSignIn: 'Tẹ́lé sí OpenAmer Cloud',
      cloudSignedIn: 'Ti tẹ́lé sí OpenAmer Cloud',
      cloudNeedsSignIn: 'Tẹ́lé sí OpenAmer Cloud láti mọ̀ àwọn agbègbè lórí àkọ́lé rẹ.',
      cloudSignedInDesc: 'Ó ti tẹ́lé. Yàn agbègbè kan ní ìsàlẹ̀; ìsìnmi yóò tún ṣéwá ní àtòkànwá.',
      cloudAgentsTitle: 'Àwọn agbègbè rẹ',
      cloudOrgPickerTitle: 'Yàn ìjọba kan',
      cloudOrgSelect: 'Yàn',
      cloudOrgChange: 'Yí ìjọba padà',
      cloudOrgRole: role => `Ìṣẹ́: ${role}`,
      cloudLoadingAgents: 'Ń gbé àwọn agbègbè rẹ lọ́wọ́…',
      cloudNoAgents: {
        before: 'Kò sí agbègbè tí a rí lórí àkọ́lé yìí. Dá ṣíi kan ní ',
        linkText: 'Portal OpenAmer',
        after: ', ṣùgbọ́n tún ṣíi.'
      },
      cloudRefresh: 'Tún ṣíi',
      cloudConnect: 'Pinnu',
      cloudConnecting: 'Ń pinnu…',
      cloudDiscoverFailed: 'Kò síi lè gbé àwọn agbègbè OpenAmer Cloud rẹ lọ́wọ́',
      cloudConnectFailed: 'Kò síi lè pinnu sí agbègbè yìí',
      cloudSignInFailed: 'Tẹ́lé sí OpenAmer Cloud kò ṣé',
      cloudSignedOutTitle: 'Ti wáyé nípa OpenAmer Cloud',
      cloudSignedOutMessage: 'Ti fi ìsìnmi OpenAmer Cloud sísí.',
      cloudConnectedTitle: 'Ti pinnu',
      cloudConnectedPill: 'Ti pinnu',
      cloudConnectedTo: name => `Ti pinnu sí ${name}.`,
      cloudAgentProvisioning: 'Ń ṣètò…',
      cloudStatusLabel: status => `Ìpinnu: ${status}`,
      remoteUrlTitle: 'URL Alakoso',
      remoteUrlDesc: 'URL ìsìnmi fún backend dásíbò àlàáfíà. Àwọn àfikun ìtànka wà ní àtìlẹ́yin, àpẹẹrẹ /openamer.',
      probing: 'Ṣíwájú bí àbọ́lé yìí ṣe ṣàkóso…',
      signInWith: provider => `Wọlé pẹlu ${provider}`,
      authNeedsOauth: provider => `Àbọ́lé yìí lo OAuth. Wọlé pẹlu ${provider} láti ṣe àfihàn ìṣẹ́ àpẹrẹ dẹskọp yìí.`,
      existingToken: value => `Tóken tí wà ${value}`,
      connectedTo: (baseUrl, version) => `Ti kọ́lé sí ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Alábò',
      sshHostDesc: 'user@host, tabi àlìásì Alábò láti ~/.ssh/config.',
      sshHostPick: 'Yan alábò kankan…',
      sshHostPickTitle: 'Alábò',
      sshHostPickDesc: 'Àlìásì Alábò láti ~/.ssh/config, tabi Custom láti tẹ́ kí ọ́.',
      sshHostCustom: 'Àtúnṣe (wá àtijọ)…',
      sshUserTitle: 'Olùṣe',
      sshUserDesc: 'Bọ́ọ́lù = ~/.ssh/config tabi olùṣe yìí.',
      sshUserPlaceholder: 'láti ~/.ssh/config',
      sshPortTitle: 'Pọ́ọ́tì',
      sshPortDesc: 'Bọ́ọ́lù = 22 tabi pọ́ọ́tì ~/.ssh/config.',
      sshKeyTitle: 'Fáìlì àlàáfíà',
      sshKeyDesc: 'Ìtànka àwọn kíì nípa. Bọ́ọ́lù = ssh-agent tabi ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ìtànka OpenAmer (ìfarapa)',
      sshOpenAmerPathDesc: 'Ìtànka púpọ̀ sí bìnárí openamer àlàáfíà. Bọ́ọ́lù = àtúnṣe-òye.',
      sshOpenAmerPathPlaceholder: 'àtúnṣe-òye',
      sshTestConnection: 'Ìmọ̀lẹ̀ SSH',
      sshConnect: 'Kọ́lé',
      sshButtonsHint: 'Fipamọ́ ṣe àfikun ní ìlànà kẹrinla. Kọ́lé tún kọ́lé síi báyìí.',
      sshReachable: (host, platform) => `Yóò rì: ${host} (${platform}) — OpenAmer ti rí`,
      sshIncompleteHost: 'Tẹ́ alábò SSH kankan ṣíi kọ́lé.',
      sshErrUnreachable: 'Kò sí i rì alábò yìí lórí SSH. Ṣàyéwo alábò, pọ́ọ́tì, àti nẹ́tẹ́wọ́kì rẹ.',
      sshErrAuth:
        'Ìṣàkóso SSH ti kúrò. Fí kíì rẹ̀ sí ssh-agent (ssh-add) tabi bẹ́ IdentityFile ní ~/.ssh/config — OpenAmer ṣe ssh ní àìṣe-ìbànújẹ.',
      sshErrHostKey:
        'Kíì alábò ti YÍ PADA láti ìgbà tí o kọ́lé kẹrinla. Ṣàyéwo pé yóò wà, ṣíi rùn ssh-keygen -R <host> àti kọ́lé síi.',
      sshErrNotInstalled:
        'OpenAmer kò wà ní àlàáfíà. Fipamọ́ síbẹ̀ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) tabi bẹ́ ìtànka OpenAmer.',
      sshErrPlatform:
        'Àpẹrẹ àlàáfíà tí a kò ṣe àtìlẹ́yin. Ìpinnu SSH OpenAmer Desktop ṣe àtìlẹ́yin Linux, macOS, àti Windows àlàáfíà.',
      sshErrTimeout: 'Ìbànújẹ SSH ti kúrò. Alábò lè kò sí wà tabi ń sun.',
      sshErrUpdateRequired: 'Yí OpenAmer padà ní àlàáfíà ṣíi kọ́lé pẹlu Desktop SSH.',
      sshErrUnknown: 'Ìbànújẹ SSH ti kúrò.'
    },
    mcp: {
      gatewayUnavailableMessage: 'Tun ẹnu-ọ̀nà so pọ̀ kí o tó tún MCP gbé.',
      reloadedTitle: 'A tún àwọn irinṣẹ́ MCP gbé',
      reloadedMessage: 'Àwọn àwòṣe irinṣẹ́ tuntun wà fún àwọn ìyí tuntun.',
      reloadFailed: 'Ìtún gbé MCP kùnà',
      savedTitle: 'A ti fi sápà MCP pamọ́',
      newServer: 'Sápà tuntun',
      reload: 'Tún MCP gbé',
      reloading: 'Ń tún gbé...',
      emptyTitle: 'Kò sí sápà MCP',
      emptyDesc: 'Fi sápà stdio tàbí HTTP kún láti fi àwọn irinṣẹ́ MCP hàn.',
      disabled: 'Kò ṣiṣẹ́',
      editServer: 'Ṣàtúnṣe sápà',
      name: 'Orúkọ',
      serverJson: 'JSON sápà',
      remove: 'Yọ kúrò',
      saveServer: 'Fi sápà pamọ́',
      test: 'Dán ìsopọ̀ wò',
      testing: 'Ń dán wò...',
      testFailed: 'Ìsopọ̀ kùnà',
      tabServers: 'Àwọn sápà',
      tabCatalog: 'Kátálọ́gù',
      catalogLoading: 'Ń gbé kátálọ́gù MCP...',
      catalogLoadFailed: 'Kátálọ́gù MCP kò gbé',
      catalogEmpty: 'Kò sí àkọsílẹ̀ kátálọ́gù.',
      catalogInstalled: 'Ti fi sori ẹrọ',
      catalogEnabled: 'Ti ṣiṣẹ́',
      catalogNeedsInstall: 'Nílò ìkọ́',
      catalogInstall: 'Fi sori ẹrọ',
      catalogInstalling: 'Ń fi sori ẹrọ...',
      catalogEnvRequired: 'Kún àwọn iye tí ó nílò kí o tó fi sori ẹrọ.',
      statusConnecting: 'Ń sopọ̀…',
      statusNeedsAuth: 'Nílò ìjẹ́rìí',
      statusError: 'Àṣìṣe',
      statusOff: 'Ti pa',
      allServers: 'Gbogbo sápà',
      authenticatedTitle: 'Ti jẹ́rìí',
      waitingForBrowser: 'Ń dúró de aṣàwákiri…',
      authenticate: 'Jẹ́rìí',
      unsavedConnect: 'A kò tíì pamọ́ — fi mcp.json pamọ́ láti sopọ̀.',
      noOutput: 'Kò tíì sí ìjáde.',
      loading: 'Ń gbé MCP ìṣẹ́lẹ̀...',
      failedLoad: 'Akọ́lé-ṣeto MCP kò gba',
      nameRequiredTitle: 'Orúkọ nílò',
      nameRequiredMessage: 'Fún sílẹ̀kọ́ MCP yìí ní kíì ṣeto.',
      objectRequired: 'Ṣeto sílẹ̀kọ́ gbọdọ̀ jẹ́ ohun-ìní JSON',
      invalidJson: 'MCP JSON kò dára',
      saveFailed: 'Kápọ̀ kò ṣẹ́dáa',
      removeFailed: 'Fífi síwájú kò ṣẹ́dáa',
      gatewayUnavailableTitle: 'Ìbọ̀wọ́ kò wà',
      savedMessage: name => `${name} ṣe àfikún nípa MCP tún gba.`,
      testOk: count => `Ti àbọ̀wọ́ — ${count} ohun-ṣiṣẹ́ ${count === 1 ? '' : 's'} wà`,
      enableServer: name => `Gba ${name}`,
      disableServer: name => `Kí ${name}`,
      serverEnabled: name => `${name} ti gba — ṣe àfikún fún ìpinnu tuntun.`,
      serverDisabled: name => `${name} ti kí — ṣe àfikún fún ìpinnu tuntun.`,
      toggleFailed: name => `Kò ṣẹ́dáa láti yípadà ${name}`,
      catalogInstallStarted: name => `Ń gbé ${name} lórí... ṣe àfikún fún ìpinnu tuntun nígbà tí a bá ti ṣẹ́dáa.`,
      catalogInstallFailed: name => `Kò ṣẹ́dáa láti gbé ${name} lórí`,
      catalogEnvPrompt: name => `${name} nílò àtúnṣe`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ti gba`,
      authenticatedMessage: (server, count) => `${server}: ${count} ohun-ṣiṣẹ́`,
      enableTool: tool => `Gba ${tool}`,
      disableTool: tool => `Kí ${tool}`
    },
    toolsets: {
      notSet: 'Kò tíì ṣètò',
      selectedTitle: 'A ti yan olùpèsè',
      failedLoad: 'Ìṣètò irinṣẹ́ kò gbé wọlé',
      noProviderOptions: 'Ìpèsè irinṣẹ́ yìí kò ní àṣàyàn olùpèsè — mú un ṣiṣẹ́, yóò sì ṣiṣẹ́ pẹ̀lú ìṣètò rẹ lọ́wọ́lọ́wọ́.',
      noProviders: 'Kò sí olùpèsè fún ìpèsè irinṣẹ́ yìí báyìí.',
      ready: 'Ṣetán',
      needsSignIn: 'Nílò ìwọlé',
      needsSetup: 'Nílò ìṣètò',
      openamerIncluded: 'Ó wà pẹ̀lú ìforúkọsílẹ̀ OpenAmer — wọlé sí OpenAmer Portal láti mú ṣiṣẹ́.',
      openamerAuthNeededTitle: 'Wọlé sí OpenAmer Portal',
      openamerAuthSignIn: 'Wọlé',
      openamerAuthDoneTitle: 'OpenAmer Portal ti sopọ̀',
      openamerAuthDoneMessage: 'Àwọn backend ìforúkọsílẹ̀ rẹ ti ṣiṣẹ́ báyìí.',
      openamerAuthFailed: 'Ìwọlé OpenAmer Portal kò parí',
      noApiKeyRequired: 'Kò nílò kọ́kọ́rọ́ API.',
      postSetupInstalledHint: 'Ti fi sórí ẹ̀rọ. Tún ìṣètò ṣe nìkan bí nǹkan kan bàjẹ́.',
      postSetupRun: 'Ṣe ìṣètò',
      postSetupRerun: 'Tún ìṣètò ṣe',
      postSetupInstalled: 'Ti fi sórí ẹ̀rọ',
      postSetupRunning: 'Ń fi sórí ẹ̀rọ…',
      postSetupStarting: 'Ń bẹ̀rẹ̀…',
      postSetupCompleteTitle: 'Ìṣètò parí',
      postSetupErrorTitle: 'Ìṣètò parí pẹ̀lú àṣìṣe',
      webCapabilityUnset: 'kò tíì ṣètò',
      webUseForSearch: 'Lò fún Ìwádìí',
      webUseForExtract: 'Lò fún Yíyọ',
      webUsedForSearch: 'Backend ìwádìí',
      webUsedForExtract: 'Backend yíyọ',
      loadingModels: 'Ń gbé kátálọ́gù mọ́dẹ́lì...',
      modelSectionTitle: 'Mọ́dẹ́lì',
      modelInUse: 'Ń lò ó',
      modelDefault: 'àkọ́kọ́',
      modelInactiveHint: 'Yan backend yìí kọ́kọ́ láti yí mọ́dẹ́lì rẹ̀ padà.',
      modelSelectedTitle: 'A ti yan mọ́dẹ́lì',
      terminalBackend: {
        sectionTitle: 'Backend ìṣiṣẹ́',
        loading: 'Ń ṣàyẹ̀wò àwọn backend ìṣiṣẹ́…',
        failedLoad: 'Kò le gbé àwọn backend terminal wọlé',
        ready: 'Ṣetán',
        needsSetup: 'Nílò ìṣètò',
        unavailable: 'Kò wà',
        inUse: 'Ní ṣíṣẹ́',
        selectedTitle: 'Ìpínlẹ̀ ti yan',
        selectedMessage: backend =>
          `Àwọn àfíkun Ìpinnu àfikun ṣẹ̀dáà ṣíṣẹ́ nípa ${backend}. Ṣe àfikún fún àwọn ìpinnu tuntun.`,
        failedSelect: backend => `Kò ṣeé yan ${backend}`,
        needsSetupHint: 'O lè yan ìpínlẹ̀ yìí báyìí — àwọn àfíkun yóò kúṣẹ́ kó ṣeé to ìpinnu.'
      },
      loadingConfig: 'Ń gbé ìṣètò wọlé',
      savedTitle: 'A fipamọ́ ẹ̀rí',
      removedTitle: 'A yọ ẹ̀rí kúrò',
      set: 'Ṣètò',
      savedMessage: key => `A ti ṣe ${key} lẹ́wa.`,
      removedMessage: key => `A ti fí ${key} sílẹ̀.`,
      failedSave: key => `Kò ṣeé fí ${key} pámọ́`,
      failedRemove: key => `Kò ṣeé fí ${key} sílẹ̀`,
      failedReveal: key => `Kò ṣeé fi ${key} han`,
      removeConfirm: key => `Fí ${key} sílẹ̀ láti .env?`,
      selectedMessage: provider => `${provider} wà ní ṣíṣẹ́ báyìí.`,
      failedSelect: provider => `Kò ṣeé yàn ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} ti pari iwọn ṣíṣẹ́ kí ó lè ṣíṣẹ́ nípa wáyé sí OpenAmer Portal.`,
      postSetupHint: step => `Ìpínlẹ̀ yìí gbọdọ̀ fi sori (${step}) kan. Ó ṣíṣẹ́ ní ẹ̀rọ yìí — lè gba ìṣẹ́jú àwọn ìṣẹ́jú.`,
      postSetupCompleteMessage: step => `Ti fi ${step} sori.`,
      postSetupErrorMessage: step => `Ṣàyéwò ${step} ìtàn.`,
      postSetupFailed: step => `Kò ṣeé ṣe ${step} ìpinnu`,
      webSearchActive: backend => `Wá: ${backend}`,
      webExtractActive: backend => `Gba: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ṣẹ̀dáà ní àkúnya web ${capability}.`,
      failedSelectCapability: provider => `Kò ṣeé ṣe ${provider}`,
      modelCount: count => `Ẹ̀dá ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ṣe àfikún fún àwọn ìpinnu tuntun.`,
      failedSelectModel: model => `Kò ṣeé yan ${model}`
    },
    providers: {
      connectAnother: 'Sopọ́ olùpèsè mìíràn',
      otherProviders: 'Àwọn olùpèsè mìíràn',
      disconnect: 'Yọ asopọ̀',
      disconnectInTerminal: 'Yọ asopọ̀ (ó ń ṣe aṣẹ yíyọ kúrò nínú terminal)',
      removedTitle: 'A ti yọ àkọsílẹ̀ kúrò',
      noProviderKeys: 'Kò sí kọ́kọ́rọ́ API olùpèsè kankan.',
      searchKeys: 'Wá àwọn olùpèsè…',
      noKeysMatch: 'Kò sí olùpèsè tó bá ìwádìí rẹ mu.',
      localEndpoint: {
        title: 'Ibi ìparí àdúgbò / àkànṣe',
        description:
          'Tọ́ OpenAmer sí ibi ìparí èyíkéyìí tó bá OpenAI mu (Zyphra, vLLM, llama.cpp, Ollama, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ).'
      },
      loading: 'Ń gbé àwọn olùpèsè wọlé...',
      connectAccount: 'Pín àkọ́lé',
      haveApiKey: 'Ṣé o ní kí API nípa bẹ́ẹ̀?',
      intro: 'Wọlé pẹ̀lú àfikún — kò sí kí API láti kóipí. OpenAmer ṣe wọlé browser fún ọ, níbíi nínú àplẹ́kẹ́.',
      connected: 'Ti pín',
      collapse: 'Kún',
      removeConfirm: provider => `Fí ${provider} sílẹ?`,
      removeExternalGeneric: provider => `A ṣe àkóso ${provider} pẹ̀lú CLI rẹ̀ — fí sílẹ̀ níbí.`,
      removeKeyManaged: provider => `A ṣe àkúnya ${provider} láti kí API. Fí sílẹ̀ láti API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Fagun ${provider}? Yìí ṣe "${command}" ní terminal láti farapa àǹfààní.`,
      removeTerminalRunning: provider => `Ń ṣe ${provider} fagun ní terminal…`,
      removedMessage: provider => `A ti fí ${provider} sílẹ̀.`,
      failedRemove: provider => `Kò lè fí ${provider} sílẹ̀`
    },
    sessions: {
      loading: 'Ń gbé àwọn ìjíròrò tí a fipamọ́ wọlé…',
      archivedTitle: 'Àwọn ìjíròrò tí a fipamọ́',
      archivedIntro:
        'A fi àwọn ìjíròrò tí a fipamọ́ pamọ́ kúrò ní ọ̀wọ̀ ẹ̀gbẹ́ ṣùgbọ́n wọ́n ní gbogbo àwọn ìfiranṣẹ́ wọn. Tẹ Ctrl/⌘-click ìjíròrò kan ní ọ̀wọ̀ ẹ̀gbẹ́ láti fipamọ́ rẹ̀.',
      emptyArchivedTitle: 'Kò sí ohun tí a fipamọ́',
      emptyArchivedDesc: 'Fipamọ́ ìjíròrò kí o lè fi pamọ́ síbí.',
      unarchive: 'Yọ kúrò nínú ìfipamọ́',
      deletePermanently: 'Paarẹ́ pátápátá',
      restored: 'A mú padà',
      autoArchiveTitle: 'Àfipamọ́ aládàáṣe àwọn ìjíròrò àtijọ́',
      autoArchiveDesc:
        'Fipamọ́ àwọn ìjíròrò tí o kò fọwọ́ kàn fún ìgbà díẹ̀ lọ́nà aládàáṣe. A kì í fipamọ́ àwọn ìjíròrò tí a fín mọ́, a kò sì pa ohunkóhun rẹ́ — àwọn ìjíròrò tí a fipamọ́ kàn ń lọ síbí.',
      autoArchiveDaysLabel: 'Fipamọ́ lẹ́yìn',
      autoArchiveDaysUnit: 'ọjọ́ àìṣiṣẹ́',
      autoArchiveFailed: 'Kò lè ṣe àtúnṣe àfipamọ́ aládàáṣe',
      defaultDirTitle: 'Folda iṣẹ́ àdáṣe',
      defaultDirDesc:
        'Àwọn ìjíròrò tuntun máa ń bẹ̀rẹ̀ nínú folda yìí àyàfi tí o bá yan òmíràn. Fi sílẹ̀ láìṣètò láti lo folda ilé rẹ.',
      defaultDirUpdated: 'A ti ṣe àtúnṣe folda iṣẹ́ àdáṣe — bẹ̀rẹ̀ ìjíròrò tuntun (Ctrl/⌘+N) kí ó lè wúlò',
      change: 'Yí padà',
      choose: 'Yan',
      clear: 'Nu',
      notSet: 'Kò ṣètò',
      failedLoad: 'Kò lè gbé àwọn ìjíròrò tí a fipamọ́ wọlé',
      unarchiveFailed: 'Ìyọkúrò nínú ìfipamọ́ kùnà',
      deleteFailed: 'Ìpaarẹ́ kùnà',
      updateDirFailed: 'Kò lè ṣe àtúnṣe folda àdáṣe',
      clearDirFailed: 'Kò lè nu folda àdáṣe',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Parí "${title}" ní gbogbo igba? Yìí kò lè padà.`,
      defaultsTo: label => `Ṣíṣe fún ${label}.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Kò sí',
      noneParen: '(kò sí)',
      builtinOnly: 'Nínú nikan',
      notSet: 'Kò ṣeto',
      commaSeparated: 'ìtọ́ka kọ́ma',
      loading: 'Ń gbé OpenAmer ẹ̀tọ́ sílẹ̀...',
      emptyTitle: 'Kò sí ohun tó yẹ kí a ṣeto',
      emptyDesc: 'Àkọ́lé yì kò ní ẹ̀tọ́ tó lè ṣeto.',
      failedLoad: 'Ẹ̀tọ́ kò gbé wá',
      autosaveFailed: 'Àtúnṣe kò ṣe',
      imported: 'Ẹ̀tọ́ ti wá',
      invalidJson: 'JSON ẹ̀tọ́ kò ṣe',
      keepAwakeTitle: 'Jẹ́ kí kọ́mputa wá',
      keepAwakeDesc: 'Fi ìpinnu yì sun nínú ìgbà gbogbo tabi lórí ọ̀rọ̀-álé. Ìtàn lè yọ́.'
    },
    credentials: {
      pasteKey: 'Tẹ kí',
      pasteLabelKey: label => `Tẹ ${label} kí`,
      optional: 'Ọ̀fẹ́',
      enterValueFirst: 'Tẹ ẹ̀dá kan sílẹ̀.',
      couldNotSave: 'Kò lè kẹ́ ẹ̀kọ́.',
      remove: 'Fífi',
      getKey: 'Gba kí kan',
      saving: 'Ń kẹ́'
    },
    envActions: {
      actionsFor: label => `Ìṣẹ́ fún ${label}`,
      credentialActions: 'Ìṣẹ́ ẹ̀kọ́',
      manageInKeys: 'Ṣàlàyé ní API Keys',
      docs: 'Àkọ́lé',
      hideValue: 'Fihi ẹ̀dá',
      revealValue: 'Ṣàlàyé ẹ̀dá',
      replace: 'Yí padà',
      set: 'Ṣeto',
      clear: 'Parí'
    },
    keys: {
      loading: 'Ń gbé API kíì àti àfihàn sílẹ̀...',
      failedLoad: 'API kíì kò gbé wá',
      empty: 'Kò sí ìtọ́ka tí a ṣe ní àkọ́lé yìí.'
    },
    model: {
      loading: 'Ń gbé ṣeto àpẹrẹ lórí...',
      appliesDesc: 'Ṣe àfikún fún ìpinnu tuntun. Lo olúṣàlàyé àpẹrẹ ní àkọ́lé kó ṣe àfikún ọ̀rọ̀-ìbànújẹ tí ó ń ṣẹ́dáa.',
      provider: 'Olùfẹ́',
      model: 'Àpẹrẹ',
      applying: 'Ń ṣe àfikún...',
      defaultsLabel: 'Àkóso',
      reasoning: 'Ìròyìn',
      reasoningOff: 'Tì',
      defaultsFailed: 'Kò ṣẹ́dáa láti kápọ̀ àkóso àpẹrẹ',
      auxiliaryTitle: 'Àpẹrẹ àtúnṣe',
      resetAllToMain: 'Tún gbogbo sílẹ̀ pátápátá',
      auxiliaryDesc: 'Ìṣẹ́ àtúnṣe ṣe lórí àpẹrẹ pátápátá ní àkóso. Fí àpẹrẹ tó jẹ́wọ́ fún kíni kankan láti yí padà.',
      setToMain: 'Ṣeto sí pátápátá',
      change: 'Yí padà',
      autoUseMain: 'òtítọ́ · lo àpẹrẹ pátápátá',
      providerDefault: '(àkóso olùfẹ́)',
      fallbackAdd: 'Kun àfikún',
      fallbackEmpty: 'Kò sí àpẹrẹ àfikún — a lo àpẹrẹ àkóso tí a kò bá ṣẹ́dáa.',
      notInCatalog: 'kò wà ní orúkọ ẹ̀dá àwọn mọ́dèl tó wà ní àwọn olùfẹ́yìnmi yìí — ìpinnu lè wáyé sí àfikun tó dá lórí.',
      tasks: {
        vision: {
          label: 'Ìmọ̀rá',
          hint: 'Ìtúpalẹ̀ àwọn àwòrán'
        },
        web_extract: {
          label: 'Gba lórí wẹ́b',
          hint: 'Ìdákẹ́kọ àwọn ewé'
        },
        compression: {
          label: 'Ìfífi',
          hint: 'Ìfífi àkọ́lé'
        },
        skills_hub: {
          label: 'Ọ̀dọ̀ àwọn ìmọ̀',
          hint: 'Wá àwọn ìmọ̀'
        },
        approval: {
          label: 'Ìgbàgbọ́',
          hint: 'Ọlọ́fẹ́ auto-gbagbọ́'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ìpinnu ìṣẹ́ MCP'
        },
        title_generation: {
          label: 'Dá orúkọ',
          hint: 'Àwọn orúkọ ìjọba'
        },
        curator: {
          label: 'Olùdájú',
          hint: 'Ìwádìí lò ìmọ̀'
        }
      },
      moaDesc:
        'Ṣètò àwọn àkọ́kọ́ tí a fún ní orúkọ̀ tí yóò sọ́wọ́ bí àwọn modèlì nísàlẹ̀ àyèáwó Mixture of Agents. Àkójọgún ni modèlì tí ń ṣe àṣẹ — ó ń ṣe gbogbo ìgbésẹ̀ àyà ìrúnṣe ẹ̀yọ́, ọ̀pọ̀ ìyàwó ìṣiṣẹ́ sì jẹ́ ìwọlé sí àyèáwó rẹ̀.',
      staleAux: (count, names, provider) =>
        `${count} ìṣé àfikún ${count === 1 ? '' : 's'} (${names}) kì í ṣe lórí ${provider}, kì í sẹ́ modèlì pàtàkì rẹ.`,
      otherProviders: 'àwọn àyèáwó mìíràn',
      setDefault: 'Ṣètò ìdí àkọ́kọ́',
      addPreset: 'Fi àkọ́kọ́ kún',
      addReference: 'Fi modèlì ìtọ́kasí kún',
      aggregator: 'Àkójọgún'
    },
    customEndpoints: {
      title: 'Àwọn ojú-ọ̀nà àkànṣe',
      delete: 'Yọ ojú-ọ̀nà kúrò',
      emptyTitle: 'Kò sí ojú-ọ̀nà àkànṣe',
      emptyDesc: 'Ṣàfikún ojú-ọ̀nà tó bá OpenAI mu ní ìsàlẹ̀.',
      providerId: 'ID olùpèsè',
      endpointUrl: 'URL ojú-ọ̀nà',
      defaultModel: 'Àwòṣe àdáṣe',
      apiKey: 'Kọ́kọ́rọ́ API',
      useForNewChats: 'Lò fún àwọn ìbáraẹnisọ̀rọ̀ tuntun',
      discover: 'Ṣàwájú àwọn àpò',
      newEndpoint: 'Òpin tuntun'
    },
    computerUse: {
      checking: 'Ṣàyẹ̀wò ipò Computer Use…',
      installHint: 'Fi ìṣẹ́-ẹ̀yìn cua-driver wà nísàlẹ̀ láti ṣakí ẹ̀rọ yìí.',
      screenRecording: 'Ìforúkọsílẹ̀ ọ̀nà',
      driverHealth: 'Ìlààárọ̀ àmì ìtakun',
      ready: 'Computer Use ti tayọ. Béèrè lọ́wọ́ àgéntí láti gba ìṣe pẹ̀lú ẹ̀yí àti tẹ ẹ̀yí káàkiri.'
    },
    uninstall: {
      dangerZone: 'Ìyà àwu',
      confirm: 'Fọwọ́sí ìyọlé',
      action: 'Yọ OpenAmer kúrò',
      guiTitle: 'Yọ Chat GUI nìkan kúrò',
      guiDesc: 'Yọ ìṣe ìtánẹ́tì yìí kúrò. Àgéntí OpenAmer, ètò ìṣàtúnṣe, àti ìjíròrò rẹ gbogbo wà níbẹ̀.',
      guiConsequence: 'Chat GUI ìtánẹ́tì (ìṣe yìí àti dátà rẹ̀)',
      liteTitle: 'Yọ GUI + àgéntí kúrò, fi dátà mi pamọ́',
      liteDesc: 'Yọ ìṣe àti àgéntí OpenAmer kúrò, ṣùgbọ́n fi ètò ìṣàtúnṣe, ìjíròrò, àti ìkọ̀kọ́ pamọ́ fún ìtúnfì sókè.',
      liteConsequence: 'Chat GUI àti àgéntí OpenAmer (ètò ìṣàtúnṣe, ìjíròrò, àti ìkọ̀kọ́ wà ní títì)',
      fullTitle: 'Yọ gbogbo nǹkan kúrò',
      fullDesc: 'Yọ ìṣe, àgéntí, àti gbogbo dátà olùmúlò - ètò ìṣàtúnṣe, ìjíròrò, ìṣẹ́ ìṣètò, ìkọ̀kọ́, àti àkọ̀lẹ̀.',
      fullConsequence: 'GBOGBO NǸKAN - Chat GUI, àgéntí OpenAmer, àti gbogbo ètò ìṣàtúnṣe, ìjíròrò, ìkọ̀kọ́, àti àkọ̀lẹ̀ rẹ'
    },
    billingUi: {
      threshold: 'Àkójò ìyàsọ́tọ̀',
      thresholdAria: 'Àkójò ìyàsọ́tọ̀ ìtúnfì àìfẹ́',
      reloadTo: 'Tún ṣe àkójò sí',
      reloadToAria: 'Iye ìtúnfì àìfẹ́ tí a tún ṣe àkójò sí',
      turnOffQuestion: 'Ṣe ìtúnfì àìfẹ́ níbẹ̀?',
      turnOff: 'Pa',
      disable: 'Pa àkọ́',
      openVerification: 'Ṣí ojú-ìwé ìfẹ̀ríyè',
      dismiss: 'Pa',
      waiting: 'Ňtọ̀ ọ̀nà ìfẹ̀ríyè…',
      verifyToContinue: 'Fẹ̀ríyè láti tẹ̀síwájú',
      openPortal: 'Ṣí ọ̀nà-ìlé',
      currentPlan: 'Ètò lọ́wọ́',
      scheduled: 'Àtúnṣe',
      downgrade: 'Ṣí ẹ̀yẹ̀',
      backToBilling: 'Padà sí ìsanwó',
      plans: 'Ètò',
      noPlans: 'Kò sí ètò tí a lè yí padà sí ní báyìí.',
      tryAgain: 'Gbìyànjú lẹ́ẹ̀kansí'
    },
    memoryProvider: {
      loadFailed: error => `Àwọn ètò olùpèsè ìrántí kùnà láti gbé wọlé: ${error}`,
      retry: 'Tún gbìyànjú',
      loading: 'Ń ṣí àwọn ètò olùpèsè ìrọ̀wọ̀...',
      settingsTitle: label => `Ètò ${label}`,
      pillSet: label => `${label} ti ṣètò`,
      pillUnset: label => `${label} kò tíì ṣètò`,
      fullConfig: 'Ètò kíkún…'
    }
  },
  language: {
    label: 'Èdè',
    description: 'Yan èdè fún ojú-ọ̀nà desktop.',
    saving: 'Ń fi èdè pamọ́…',
    saveError: 'Ìmúdójúìwọ̀n èdè kùnà',
    switchTo: 'Yí èdè',
    searchPlaceholder: 'Wá èdè…',
    noResults: 'Kò rí èdè kankan'
  },
  skills: {
    tabSkills: 'Àwọn ọgbọ́n',
    tabToolsets: 'Àwọn irinṣẹ́',
    tabHub: 'Ṣàwárí Ibùdó',
    all: 'Gbogbo',
    searchSkills: 'Wá àwọn ọgbọ́n...',
    searchToolsets: 'Wá àwọn irinṣẹ́...',
    refresh: 'Tún àwọn ọgbọ́n ṣe',
    refreshing: 'Ń tún àwọn ọgbọ́n ṣe',
    loading: 'Ń gbé àwọn agbára wọlé...',
    noSkillsTitle: 'A kò rí ọgbọ́n kankan',
    noSkillsDesc: 'Gbìyànjú wíwá gbòòrò tàbí ẹ̀ka mìíràn.',
    noToolsetsTitle: 'A kò rí àpapọ̀ irinṣẹ́ kankan',
    noToolsetsDesc: 'Gbìyànjú ìbéèrè wíwá gbòòrò.',
    noDescription: 'Kò sí àpèjúwe.',
    configured: 'Ti ṣètò',
    needsKeys: 'Nílò àwọn kọ́kọ́rọ́',
    visionModelHint:
      'Ìrí ń lo ìṣètò àwòṣe olùrànlọ́wọ́ rẹ — àwòṣe tí ó lè ṣiṣẹ́ pẹ̀lú àwòrán ni a ń yàn níbẹ̀, kì í ṣe fún olùpèsè kọ̀ọ̀kan níbí.',
    visionModelLink: 'Yan àwòṣe ìrí ní Ètò → Àwọn àwòṣe',
    skillsLoadFailed: 'Ó kùnà láti gbé àwọn ọgbọ́n wọlé',
    toolsetsRefreshFailed: 'Ó kùnà láti tún àwọn àpapọ̀ irinṣẹ́ ṣe',
    skillEnabled: 'Ọgbọ́n ti ṣiṣẹ́',
    skillDisabled: 'A ti pa ọgbọ́n',
    toolsetEnabled: 'Àpapọ̀ irinṣẹ́ ti ṣiṣẹ́',
    toolsetDisabled: 'A ti pa àpapọ̀ irinṣẹ́',
    sortMostUsed: 'Tí a lò jùlọ',
    sortMostUsedDesc: '↓ Tí a lò jùlọ',
    sortLeastUsedAsc: '↑ Tí a lò kéré jùlọ',
    enableAll: 'Mú gbogbo rẹ̀ ṣiṣẹ́',
    disableAll: 'Pa gbogbo rẹ̀',
    disableUnused: 'Pa àwọn tí a kò lò',
    bulkNoChange: 'Kò sí nǹkan láti yí padà.',
    provenance: {
      agent: 'Tí a kọ́',
      bundled: 'Àdáni',
      hub: 'Ibùdó'
    },
    changesApplyNewSessions: 'Àwọn ìyípadà máa kan àwọn ìgbà tuntun.',
    skillUpdated: 'Ọgbọ́n ti ṣe àtúnṣe',
    edit: 'Ṣàtúnṣe',
    archive: 'Pamọ́',
    skillArchivedTitle: 'Ọgbọ́n ti fi pamọ́',
    skillArchivedMessage: 'A lè dá a pada nípasẹ̀ openamer curator restore.',
    hub: {
      searchPlaceholder: 'Wá ibudo ọgbọ́n',
      search: 'Wá',
      searching: 'Ń wá...',
      connectingHubs: 'Ń sopọ̀ mọ́ àwọn ibudo ọgbọ́n...',
      connectedHubs: 'Àwọn ibudo tí ó sopọ̀:',
      featured: 'Àwọn ọgbọ́n àfihàn',
      landingHint:
        'Wá ibudo náà láti wo àwọn ọgbọ́n tí a lè fi sórí ẹ̀rọ láti àkójọpọ̀ osise, GitHub, àti àwọn orísun àwùjọ.',
      noResults: 'A kò rí ọgbọ́n tí ó bá mu nínú ibudo náà.',
      installed: 'Ti fi sórí ẹ̀rọ',
      install: 'Fi sórí ẹ̀rọ',
      installing: 'Ń fi sórí ẹ̀rọ...',
      uninstall: 'Yọ kúrò',
      uninstalling: 'Ń yọ kúrò...',
      updateAll: 'Ṣe àtúnṣe àwọn tí ó ti wà',
      updating: 'Ń ṣe àtúnṣe...',
      preview: 'Àfihàn',
      scan: 'Ṣàyẹ̀wò',
      scanning: 'Ń ṣàyẹ̀wò...',
      close: 'Tì',
      files: 'Àwọn fáìlì',
      noReadme: 'Ọgbọ́n yìí kò ní àfihàn SKILL.md.',
      trust: {
        builtin: 'àdáni',
        trusted: 'Tí a gbẹ́kẹ̀lé',
        community: 'àwùjọ'
      },
      verdictSafe: 'Láàbò',
      verdictCaution: 'Ṣọ́ra',
      verdictDangerous: 'Léwu',
      policyAllow: 'A gbà láàyè fi sórí ẹ̀rọ',
      policyAsk: 'Ṣàyẹ̀wò ṣáájú fífi sórí ẹ̀rọ',
      policyBlock: 'Ìlànà dènà fífi sórí ẹ̀rọ',
      noFindings: 'Kò sí àwọn àwárí ààbò.',
      updateStarted: 'Ń ṣe àtúnṣe àwọn ọgbọ́n tí ó ti wà...',
      actionFailed: 'Ìṣe ọgbọ́n kùnà',
      actionLog: 'Àkọsílẹ̀ ìṣe',
      loadFailed: 'Ibudo ọgbọ́n kùnà láti gbé wọlé',
      previewFailed: 'Àfihàn ọgbọ́n kùnà',
      scanFailed: 'Ṣíṣàyẹ̀wò ààbò kùnà',
      searchFailed: 'Ìwá ibudo kùnà',
      resultCount: (count, ms) => `Àkúnya ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ọjọ́ ti pari: ${sources}`,
      findings: count => `${count} n wá${count === 1 ? '' : 's'}`,
      installStarted: name => `Ń fi ${name} sori...`,
      uninstallStarted: name => `Ń gba ${name} wá...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Àwọn ìgbésí ayé ${enabled}/${total} ti wulẹ̀`,
    configureToolset: label => `Ṣètó ${label}`,
    toggleToolset: label => `Yí padà ${label} ìgbésí ayé`,
    appliesToNewSessions: name => `${name} ṣe àfikún fún àwọn ìpinnu tuntun.`,
    failedToUpdate: name => `Kò ṣeé gbé ${name} ga`,
    sortAlpha: 'A sí Z',
    bulkUpdated: count => `Ti gbé ${count} ${count === 1 ? 'item' : 'items'} ga fún àwọn ìpinnu tuntun.`,
    usageCount: count => `ti ṣíṣẹ́ ${count}×`,
    emptyNoneFound: noun => `Kò sí ${noun} ti wá`,
    emptyNothingMatches: query => `Kò sí ohun ti wà pẹ́lú “${query}”.`,
    emptyNoneAvailable: noun => `Kò sí ${noun} ti wà ní báyìí.`,
    tabPlugins: 'Àwọn Plúgíín',
    searchPlugins: 'Wá àwọn plúgíín...',
    pluginsCount: n => `${n} àfikún`,
    pluginsEmptyTitle: 'Kò sí plúgíín kankan tí a rí',
    pluginsEmptyDesc:
      'Fi ọkan kan sínú rẹ̀ láti inú repository Git ní òkè — àwọn plúgíín ẹjọ́ kò ní ṣiṣẹ́ títí tí a ó fi gbé wọn sise.',
    pluginsNoMatch: 'Kò sí plúgíín kankan tí ó bá ìwádìí yìí mu',
    pluginsLoadFailed: 'Kò ṣeé ṣe láti gba àwọn plúgíín',
    pluginsInstall: 'Fi sori ẹrọ',
    pluginsInstallOk: name => `A ti fi plúgíín "${name}" sínú rẹ̀`,
    pluginsInstallFailed: 'Ìfipamọ́ kùnà',
    pluginsInstallPlaceholder: 'onílé/repo tàbí https://github.com/onílé/repo',
    pluginsRescan: 'Ṣé ayẹ̀wò tuntun',
    pluginsRescanFailed: 'Ayẹ̀wò tuntun kùnà',
    pluginsStatusDisabled: 'a kò sise',
    pluginsStatusEnabled: 'a sise',
    pluginsSearchFailed: 'Ìwádìí GitHub kùnà',
    pluginsDiscoverAction: query => `Wá "${query}" lórí GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} àwọn ibi ipamọ́ tí a fi àmì openamer-plugin fún "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kò sí nǹkan kan lórí GitHub fún "${query}" — ìwádìí yìí ń wá àwọn repository tí ó ní topic openamer-plugin nìkan, bẹ́ẹ̀ ni ìwádìí GitHub tí kò ní authentication ní àwọn ìpín tí ó le ṣe. Fi onílé/repo tí ó ṣeéye sínú rẹ̀ ní òkè dípò rẹ̀.`,
    pluginsStatusInactive: 'kò ṣiṣẹ́',
    pluginsToggleFailed: 'Kò ṣeé ṣe láti yí ipò plúgíín náà padà'
  },
  commandCenter: {
    logSearchPlaceholder: 'Ṣe àlẹmọ́ àwọn ìlà àkọsílẹ̀...',
    maintenance: {
      runOps: 'Ìṣàyẹ̀wò',
      doctor: 'Mú dókítà ṣiṣẹ́',
      doctorDesc: 'Ṣàyẹ̀wò ìlera ìgbékalẹ̀, ìṣètò, àti àwọn olùpèsè',
      securityAudit: 'Àyẹ̀wò ààbò',
      securityAuditDesc: 'Ṣàyẹ̀wò ìṣètò àti ọgbọ́n fún àwọn ìṣètò ewu',
      backup: 'Ṣẹ̀dá àkópamọ́',
      backupDesc: 'Ṣe zip ìṣètò, àwọn ìrántí, ọgbọ́n, àti àwọn àpèjọ',
      debugShare: 'Pín àtúnṣe àṣìṣe',
      debugShareDesc: 'Gbé ìròyìn àṣírí + àwọn àkọsílẹ̀ sókè, gba àwọn ìjápọ̀ pínpín (ó máa yọ kúrò lẹ́yìn wákàtí 6)',
      debugShareRunning: 'Ń gbé ìròyìn àtúnṣe àṣìṣe sókè...',
      debugShareLinks: 'Àwọn ìjápọ̀ pínpín',
      debugShareFailed: 'Pínpín àtúnṣe àṣìṣe kùnà',
      copyLink: 'Ṣe àdàkọ ìjápọ̀',
      linkCopied: 'A ti ṣe àdàkọ ìjápọ̀',
      curator: 'Olùtọ́jú ọgbọ́n',
      curatorDesc: 'Àyẹ̀wò ẹ̀yìn tí ó máa kó àwọn ọgbọ́n àtijọ́ tí aṣojú ṣẹ̀dá sínú àkópamọ́',
      curatorPaused: 'A dúró',
      curatorActive: 'Ń ṣiṣẹ́',
      curatorDisabled: 'A dínà',
      curatorNeverRan: 'Kò tíì ṣiṣẹ́ rí',
      pause: 'Dúró',
      resume: 'Tẹ̀síwájú',
      runNow: 'Ṣiṣẹ́ báyìí',
      memoryData: 'Dátà ìrántí',
      memoryDataDesc: 'Àwọn fáìlì ìrántí àbínibí tí a máa fi sínú gbogbo àpèjọ',
      builtinMemory: 'àbínibí',
      memoryFile: 'Ìrántí aṣojú (MEMORY.md)',
      userFile: 'Profáìlì olùṣe (USER.md)',
      empty: 'Ṣofo',
      resetMemory: 'Tún ìrántí ṣe',
      resetUser: 'Tún profáìlì ṣe',
      resetAll: 'Tún mẹ́jèjì ṣe',
      resetFailed: 'Títún ìrántí ṣe kùnà',
      running: 'Ń ṣiṣẹ́...',
      viewLog: 'Àkọsílẹ̀ ìgbésẹ̀',
      curatorLastRun: when => `Àkúnya ${when}`,
      memoryProvider: name => `Alágbè tí ń ṣẹ́dáa: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Pa ${target}? Kò lè padà.`,
      resetDone: files => `Ti pa ${files}.`,
      actionStarted: name => `${name} ti bẹ́rẹ̀ — ń tẹ́kà ìtàn...`,
      actionFailed: name => `${name} kò gbọ́dọ̀ bẹ́rẹ̀`
    },
    paletteTitle: 'Pẹlẹtì àṣẹ',
    back: 'Pada',
    searchPlaceholder: 'Wá àwọn ìpàdé, ojú wo, àti ìṣe',
    goTo: 'Lọ sí',
    goToSession: 'Lọ sí ìpàdé',
    branches: 'Àwọn ẹ̀ka',
    commands: 'Àwọn àṣẹ',
    commandCenter: 'Ibi àṣẹ',
    appearance: 'Ìrísí',
    settings: 'Ètò',
    changeTheme: 'Yí àwòrán',
    changeColorMode: 'Yí ipò àwọ̀…',
    pets: {
      title: 'Àwọn ẹran ọ̀sìn',
      placeholder: 'Wá ẹran ọ̀sìn…',
      loading: 'Ń gbé àwòrán petdex…',
      error: 'Kò lè dé àwòrán petdex.',
      staleBackend: 'Tún OpenAmer bẹ̀rẹ̀ láti lo ẹran ọ̀sìn — ẹ̀yìn ìtẹ́lẹ̀ ti pẹ́ ju ẹ̀yà yìí lọ.',
      empty: 'Kò sí ẹran ọ̀sìn tó bá a mu.',
      turnOff: 'Pa á',
      turnOn: 'Tan án',
      installed: 'Ti fi sílẹ̀',
      generatedTag: 'Ti ṣẹ̀dá',
      adoptFailed: 'Kò lè gba ẹran ọ̀sìn yẹn.',
      toggleFailed: 'Kò lè yí ẹran ọ̀sìn padà.',
      noneAvailable: 'Kò sí ẹran ọ̀sìn — yan ọ̀kan ní ìsàlẹ̀ láti fi sínú.'
    },
    generatePet: {
      title: 'Ṣẹ̀dá ẹran ọ̀sìn',
      placeholder: 'Ṣàpèjúwe ẹran ọ̀sìn láti ṣẹ̀dá…',
      promptHint: 'Tẹ àpèjúwe, kí o sì tẹ Enter láti ṣe àwọn ìrísí mẹ́rin.',
      readyHint: 'Tẹ Enter láti ṣe àwọn ìrísí mẹ́rin láti àpèjúwe rẹ.',
      generate: 'Ṣẹ̀dá',
      generating: 'Ń ṣẹ̀dá…',
      retry: 'Tún gbìyànjú',
      hatch: 'Yọ',
      spawning: 'Ń bí…',
      hatching: 'Ń yọ ẹran ọ̀sìn rẹ…',
      hatchingSub: 'Ń sọ ọ́ di alààyè…',
      hatched: 'Ó yọ!',
      hatchComposing: 'Ń so ó pọ̀…',
      hatchSaving: 'Ó fẹ́rẹ̀ dé…',
      namePlaceholder: 'Sọ orúkọ ẹran ọ̀sìn rẹ',
      hatchRow: (_state, done, total) => `Okugoba ekifuba ${done} okuva mu ${total}…`,
      staleBackend: "Weza OpenAmer okuleeta ebintu eby'okulabirako.",
      backgroundHint: 'Oyinza okifunga — OpenAmer ejikugamba nga wezize.',
      slowProviderHint: "Kino kiyinza okutwala edaki ez'emu",
      remix: 'Kukyusa',
      remixConfirmTitle: 'Okyusa enno?',
      remixConfirmBody:
        "Kino kireeta ebikwata ku nteekateeka empya okukozesa kino nga kitandikiro. Kiyinza okutwala edaki ez'emu.",
      genericError: 'Okuleeta kyasalawo — geerako nate oba tereke ekigambo ekigukuyambako.',
      referenceImageTooLarge: "Ekifaananyi ky'okulabirako kinene nnyo. Kozesa ekikoma ku 16 MB.",
      referenceImageInvalid: 'Tusobola okusoma ekifaananyi kino. Kozesa PNG, JPG, WebP, oba GIF.',
      adopt: 'Kuzza',
      startOver: 'Tandika okusaasa'
    },
    close: 'Funga ekiti kya kutegeka',
    startInBranch: branch => `Okwogamba okusaasa mu ${branch}`,
    installTheme: {
      title: 'Teeka theme…',
      pageTitle: 'Teeka theme',
      placeholder: 'Noonya mu VS Code Marketplace...',
      loading: 'Noonya mu Marketplace...',
      error: 'Tusobola okutuuka mu Marketplace.',
      empty: 'Tewali theme eyaliyo.',
      install: 'Teeka',
      installing: 'Kiteekebwa...',
      installed: 'Kyateekebwa',
      installs: count => `${count} bateekebwa`
    },
    settingsFields: 'Ebikwata ku nteekateeka',
    mcpServers: 'Àwọn sẹ́bà MCP',
    archivedChats: 'Okulabirako okugumiziddwa',
    sections: {
      maintenance: 'Okulungula',
      sessions: 'Ebiseera',
      system: 'Sisitemu',
      usage: 'Okukozesa'
    },
    sectionDescriptions: {
      maintenance: "Okunoonya, okugumiza, omulabirizi, n'ebikwata ku kutegeka",
      sessions: 'Noonya era olungula ebiseera',
      system: 'Ìpinnu, àwọn ìtàn, àti àwọn ìṣẹ́ ọ̀rọ̀',
      usage: 'Tóókùn, ìbáṣe, àti ìṣẹ́ ọ̀rọ̀ nípa àkókò'
    },
    nav: {
      newChat: {
        title: 'Ìpinnu tuntun',
        detail: 'Bẹ́rẹ̀ ìpinnu tuntun'
      },
      settings: {
        title: 'Ẹ̀tọ́',
        detail: 'Ṣètó OpenAmer dẹ́skítọ́p'
      },
      skills: {
        title: 'Àgbègbè',
        detail: 'Ọ̀rọ̀, àwọn ọ̀rọ̀, àti àwọn MCP sẹ́vá'
      },
      messaging: {
        title: 'Ìfọkànsìn',
        detail: 'Ṣètó Telegram, Slack, Discord, àti bẹ́ẹ̀lọ́'
      },
      artifacts: {
        title: 'Àwọn ohun tí a dá',
        detail: 'Wàwá àwọn ìdáyọ̀ tí a dá'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pánẹ̀l ìpinnu',
        detail: 'Wá, fífi pín, àti ṣíṣẹ́ ìpinnu'
      },
      system: {
        title: 'Pánẹ̀l ọ̀rọ̀',
        detail: 'Ìpinnu gẹ́tìwé, àwọn ìtàn, tún ṣíṣẹ́ síi/ìmúdájú'
      },
      usage: {
        title: 'Pánẹ̀l ìlo',
        detail: 'Tóókùn, ìbáṣe, àti ìṣẹ́ ọ̀rọ̀'
      }
    },
    providerNavigate: 'Wá',
    providerSessions: 'Àwọn ìpinnu',
    refresh: 'Tún ṣíṣẹ́ síi',
    refreshing: 'Ń tún ṣíṣẹ́ síi...',
    noResults: 'Kò sí àwọn àfikún tí a rì.',
    pinSession: 'Pín ìpinnu',
    unpinSession: 'Fí pín ìpinnu sílẹ̀',
    exportSession: 'Gbé ìpinnu lọ́jọ́',
    deleteSession: 'Parí ìpinnu',
    noSessions: 'Kò sí ìpinnu títí bayìí.',
    gatewayRunning: 'Gẹ́tìwé ìfọkànsìn ń ṣíṣẹ́',
    gatewayStopped: 'Gẹ́tìwé ìfọkànsìn ti dúró',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Àwọn ìpinnu tí ó ń ṣíṣẹ́ ${count}`,
    restartGateway: 'Tún gẹ́tìwé ṣíṣẹ́ síi',
    gatewayRestartFailed: 'Ìtún gẹ́tìwé ṣíṣẹ́ síi kò ṣé.',
    updateOpenAmer: 'Ìmúdájú OpenAmer',
    actionRunning: 'ń ṣíṣẹ́',
    actionDone: 'ti parí',
    actionFailed: 'kò ṣé',
    actionStartedWaiting: 'Ìṣẹ́ ti bẹ́rẹ̀, ń sùúrù fún ìpinnu...',
    loadingStatus: 'Ń gbé ìpinnu bọ́...',
    recentLogs: 'Àwọn ìtàn àkókò yìí',
    noLogs: 'Kò sí ìtàn tí a ti gbé sílẹ̀.',
    days: count => `${count}ọjọ́`,
    statSessions: 'Àkókò',
    statApiCalls: 'Ìpinnu API',
    statTokens: 'Tóknu jẹ/kó',
    statCost: 'Ìwéyé owo',
    actualCost: cost => `ìtọ́ka ${cost}`,
    loadingUsage: 'Ń gbé ìlo sílẹ̀...',
    noUsage: period => `Kò sí ìlo ní ọjọ́ ${period} kẹrinlá.`,
    retry: 'Ṣe tẹ́lẹ̀',
    dailyTokens: 'Tóknu ọjọ́',
    input: 'ìdáṣilẹ̀',
    output: 'ìdáṣí',
    noDailyActivity: 'Kò sí ìṣẹ́ ọjọ́.',
    topModels: 'Mọ́dúl gàgbà',
    noModelUsage: 'Kò sí ìlo mọ́dúl tẹ́lẹ̀.',
    topSkills: 'Ọgbọ́n gàgbà',
    noSkillActivity: 'Kò sí ìṣẹ́ ọgbọ́n tẹ́lẹ̀.',
    actions: count => `Ìṣẹ́ ${count}`,
    logFile: 'Fáìlì ìtàn',
    logLevel: 'Ìpínlẹ̀'
  },
  messaging: {
    search: 'Wá ìfọ̀rọ̀wérọ̀...',
    loading: 'Ń gbé àwọn pẹ̀tẹ́lì ìfọ̀rọ̀wérọ̀ wọlé...',
    loadFailed: 'Àwọn pẹ̀tẹ́lì ìfọ̀rọ̀wérọ̀ kùnà láti gbé wọlé',
    states: {
      connected: 'A so pọ̀',
      connecting: 'Ń pín',
      disabled: 'Tí a fi sílẹ̀',
      fatal: 'Ìṣọ̀kan',
      gateway_stopped: 'Ìbànújẹ àfikún ti dúró',
      not_configured: 'Fẹ́ Ẹ̀tọ́',
      pending_restart: 'Tún bẹ́rẹ̀ fẹ́',
      retrying: 'Ń ṣe tẹ́lẹ̀',
      startup_failed: 'Ìbẹ́rẹ̀ ti kú'
    },
    unknown: 'Kò mọ́',
    hintPendingRestart: 'Tún àfikún bẹ́rẹ̀ láti àwọn àpẹrẹ ìpinnu kí ó tó ṣe àyíká yìí.',
    hintGatewayStopped: 'Bẹ́rẹ̀ àfikún láti àwọn àpẹrẹ ìpinnu kí ó pín.',
    credentialsSet: 'Àkóso ti wulẹ̀',
    needsSetup: 'Fẹ́ Ẹ̀tọ́',
    gatewayStopped: 'Àfikun ìfọkànsìn ti ku',
    getCredentials: 'Gba àwọn àkóso rẹ',
    openSetupGuide: 'Ká àkúnyẹ àṣẹyọrí',
    required: 'Nìlòye',
    recommended: 'Àkíyèsí',
    advanced: count => `Àpẹrẹ (${count})`,
    noTokenNeeded: 'Ìgbésí ayé yì kò ní láti ní token nibi. Lò àkúnyẹ àṣẹyọrí lórí, ṣugbọn ṣe àfikun nínú.',
    enabled: 'Ti ṣe àfikun',
    disabled: 'Kò ṣe àfikun',
    unsavedChanges: 'Àwọn àtúnṣe tó kò bọwọ́',
    saving: 'Ń bọwọ́...',
    saveChanges: 'Bọwọ́ àtúnṣe',
    saved: 'Ti bọwọ́',
    replaceValue: 'Yí padà ohun tí wà nínú',
    openDocs: 'Ká iwe',
    clearField: key => `Parí ${key}`,
    enableAria: name => `Ṣe àfikun ${name}`,
    disableAria: name => `Kò ṣe àfikun ${name}`,
    platformEnabled: name => `${name} ti ṣe àfikun`,
    platformDisabled: name => `${name} kò ṣe àfikun`,
    restartToApply: 'Àtúnṣe yì ṣe àfikun lẹ́yìn ìtúnṣe síi àfikun.',
    setupSaved: name => `Àṣẹyọrí ${name} ti bọwọ́`,
    restartToReconnect: 'Àwọn àkóso tuntun ṣe àfikun lẹ́yìn ìtúnṣe síi àfikun.',
    keyCleared: key => `${key} ti parí`,
    setupUpdated: name => `Àṣẹyọrí ${name} ti túnṣe.`,
    failedUpdate: name => `Kò ṣe túnṣe ${name}`,
    failedSave: name => `Kò ṣe bọwọ́ ${name}`,
    failedClear: key => `Kò ṣe parí ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bọ́t',
        help: 'Dá bọ́t pẹ́lú @BotFather, ṣugbọn tẹ token tí ó fún ẹ.',
        placeholder: 'Tẹ token bọ́t Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Àwọn ID olùṣe Telegram tí a gba',
        help: 'Àkíyèsí. Àwọn ID nọ́mbà tí a yọ́sí pẹ́lú kọ́ma láti @userinfobot. Láìsí yì, eníkan lè DM bọ́t rẹ.'
      },
      TELEGRAM_PROXY: {
        label: 'URL Proxy',
        help: 'Nikan ní ìlòye ní àwọn nẹ́tìwọ̀kí tí a gba Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bọ́t',
        help: 'Dá ìṣẹ́ ní Pọ́ọ́tì Alábápẹ̀ Discord, fi bọ́t kún, ṣugbọn tẹ token rẹ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Àwọn ID olùṣe Discord tí a gba',
        help: 'Àkíyèsí. Àwọn ID olùṣe Discord tí a yọ́sí pẹ́lú kọ́ma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Àkúnya àdájọ́',
        help: 'akọ́kọ́, gbogbo, tabi kuro.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Gba gbogbo awọn olùṣe Discord',
        help: 'Ìdájọ́ nípa àkọ́lé. Bí ó jẹ́ òótọ́, gbogbo ènìyàn lè DM bọ́tì kò sí lísìtì àlàáfíà.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID àkọ́lé ilera',
        help: 'Àkọ́lé tí bọ́tì ṣe fí ohun-ìtànṣe tó wà ní àfikun ṣí (ìdáṣí cron, ìtànṣe).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Orúkọ àkọ́lé ilera',
        help: 'Orúkọ tí a ṣe fi hàn fún àkọ́lé ilera ní àkọ́lé àti ìdáṣí ìpinnu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Gba gbogbo awọn olùṣe iMessage',
        help: 'Bí ó jẹ́ òótọ́, jẹ́wọ́ lísìtì àlàáfíà BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Gba gbogbo awọn olùṣe Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Àkọ́lé ilera'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Gba gbogbo awọn olùṣe QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Àkọ́lé ilera QQ',
        help: 'Àkọ́lé tabi Ẹgbẹ́ àlàáfíà fún ìfọkùsìn cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Orúkọ àkọ́lé ilera QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tóókùn bọ́tì Slack',
        help: 'Lò tóókùn bọ́tì láti OAuth & Ìlérí nípa bẹ́ẹ̀ kó ṣe fífi Slack app rẹ sílẹ̀.',
        placeholder: 'Tẹ́lẹ̀ tóókùn bọ́tì Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Tóókùn apẹrẹ Slack',
        help: 'Lò tóókùn apẹ̀rẹ tí a nilo fún Ìpinnu Socket.',
        placeholder: 'Tẹ́lẹ̀ tóókùn apẹrẹ Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID olùṣe Slack tí a gba',
        help: 'Ìtàn. ID olùṣe Slack tí a yọ́ kí í jẹ́ kòmà.'
      },
      MATTERMOST_URL: {
        label: 'URL Ìjọba',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tóókùn bọ́tì'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID olùṣe tí a gba',
        help: 'Ìtàn. ID olùṣe Mattermost tí a yọ́ kí í jẹ́ kòmà.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL Ìjọba Ilera',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tóókùn Ìbànújẹ'
      },
      MATRIX_USER_ID: {
        label: 'ID olùṣe bọ́tì',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID olùṣe Matrix tí a gba',
        help: 'Ìtàn. ID olùṣe tí a yọ́ kí í jẹ́ kòmà ní fọ́matì @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL Ìpinnu Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL tí a ṣe lò fún signal-cli REST bridge tí ó ṣe ṣíṣẹ́.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nọ́mbà fóònù',
        help: 'Nọ́mbà tí a fòkànsìn pẹ́lú bridge signal-cli rẹ.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Awọn olùṣà Signal tí a gba',
        help: 'Tó ṣeé ṣe. Awọn àpẹrẹ Signal tí a yọ́sí kóma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ṣe WhatsApp bridge ṣeé ṣe',
        help: 'Ṣeto lẹ́wa lórí ẹ̀rọ̀ ìpínlẹ̀ kẹ́rinlá. Fí sílẹ̀ bí a kò mọ̀ pé o ní fẹ́.'
      },
      WHATSAPP_MODE: {
        label: 'Àkúnṣe bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Awọn olùṣà WhatsApp tí a gba',
        help: 'Tó ṣeé ṣe. Nọ́mbà foonu tí a yọ́sí kóma tabi WhatsApp IDs.'
      }
    },
    platformIntro: {}
  },
  cron: {
    days: {
      '0': 'Ọjọ́-Àìkú',
      '1': 'Ọjọ́-Ajé',
      '2': 'Ọjọ́ Ìsẹ́gun',
      '3': 'Ọjọ́rú',
      '4': 'Ọjọ́bọ',
      '5': 'Ẹtì',
      '6': 'Àbámẹ́ta',
      '7': 'Àìkú'
    },
    topOfHour: 'Ní ìbẹ̀rẹ̀ wákàtí kọ̀ọ̀kan',
    newCron: 'Cron tuntun',
    emptyDescNew:
      'Ṣètò ìtọ́ni láti ṣiṣẹ́ lórí ìfọ̀rọ̀ cron. OpenAmer yóò ṣiṣẹ́ rẹ̀ kí ó sì fi àwọn àbájáde ránṣẹ́ sí ibi tí o bá yàn.',
    emptyDescSearch: 'Gbìyànjú ìwádìí tó gbòòrò.',
    emptyTitleNew: 'Kò sí iṣẹ́ ìṣètò kankan',
    emptyTitleSearch: 'Kò sí ìbámu',
    last: 'Ìkẹ́yìn:',
    next: 'Tó kàn:',
    noRuns: 'Kò sí ìṣiṣẹ́ kankan',
    manage: 'Ṣàkóso',
    showRuns: 'Ṣàfihàn àwọn ìṣiṣẹ́',
    hideRuns: 'Fi àwọn ìṣiṣẹ́ pamọ́',
    runHistory: 'Ìtàn àwọn ìṣiṣẹ́',
    actionsTitle: 'Àwọn ìgbésẹ̀ iṣẹ́ cron',
    resume: 'Tún cron bẹ̀rẹ̀',
    pause: 'Dá cron dúró',
    resumeTitle: 'Tún bẹ̀rẹ̀',
    pauseTitle: 'Dá dúró',
    triggerNow: 'Mú ṣiṣẹ́ báyìí',
    edit: 'Ṣàtúnṣe cron',
    deleteTitle: 'Yọ iṣẹ́ cron kúrò?',
    deleteDescPrefix: 'Èyí yóò yọ',
    deleteDescSuffix: 'pátápátá. Yóò dá ṣiṣẹ́ dúró lẹ́sẹ̀kẹsẹ̀.',
    deleting: 'Ń yọ kúrò...',
    resumed: 'A tún cron bẹ̀rẹ̀',
    paused: 'A dá cron dúró',
    triggered: 'A mú cron ṣiṣẹ́',
    deleted: 'A yọ cron kúrò',
    created: 'A ṣẹ̀dá cron',
    updated: 'A ṣàtúnṣe cron',
    failedLoad: 'Kùnà láti kó àwọn iṣẹ́ cron',
    failedUpdate: 'Kùnà láti ṣàtúnṣe iṣẹ́ cron',
    failedTrigger: 'Kùnà láti mú iṣẹ́ cron ṣiṣẹ́',
    failedDelete: 'Kùnà láti yọ iṣẹ́ cron kúrò',
    close: 'Pa cron',
    title: 'Iṣẹ́ àkíyèsí',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Wá iṣẹ́ àkíyèsí...',
    loading: 'Ń gbé iṣẹ́ àkíyèsí wọlé...',
    states: {
      enabled: 'ṣiṣẹ́',
      scheduled: 'tí a ṣe àkíyèsí',
      running: 'ń ṣiṣẹ́',
      paused: 'ó dúró',
      disabled: 'tí a tì',
      error: 'àṣìṣe',
      completed: 'tí ó pé'
    },
    deliveryLabels: {
      local: 'Kọ̀mputà yìí',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ìmeèlì'
    },
    scheduleLabels: {
      daily: 'Ní gbogbo ọjọ́',
      weekdays: 'Ọjọ́ ìṣẹ́',
      weekly: 'Ní gbogbo ọsẹ̀',
      monthly: 'Ní gbogbo ọṣù',
      hourly: 'Ní gbogbo wákàtí',
      'every-15-minutes': 'Ní gbogbo ìṣẹ́jú mẹ́fà',
      custom: 'Àtọ́kànwá'
    },
    scheduleHints: {
      daily: 'Ní gbogbo ọjọ́ ní 9:00 Ọ̀rọ̀',
      weekdays: 'Ọjọ́-Ajé sí Ọjọ́-Ẹtì ní 9:00 Ọ̀rọ̀',
      weekly: 'Ní gbogbo Ọjọ́-Ajé ní 9:00 Ọ̀rọ̀',
      monthly: 'Ọjọ́ àkọ́kọ́ ní gbogbo ọṣù ní 9:00 Ọ̀rọ̀',
      hourly: 'Lórí gbogbo wákàtí',
      'every-15-minutes': 'Ní gbogbo ìṣẹ́jú mẹ́fà',
      custom: 'Ìtọ́kasí Cron tabi èdè àṣeyọrí'
    },
    dayFallback: value => `ọjọ́ ${value}`,
    everyDayAt: time => `Ní gbogbo ọjọ́ ní ${time}`,
    weekdaysAt: time => `Ọjọ́ ìṣẹ́ ní ${time}`,
    everyDayOfWeekAt: (day, time) => `Gbogbo ${day} ní ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ní gbogbo ọṣù ọjọ́ ${dayOfMonth} ní ${time}`,
    everyHourAt: minute => `Gbogbo wákàtí ní :${minute}`,
    actionsFor: title => `Ìṣẹ́ fún ${title}`,
    failedSave: 'Kò ṣeé lẹ́wa fí Cron job pamọ́',
    editTitle: 'Tún Cron job ṣèlè',
    createTitle: 'Cron job tuntun',
    editDesc: 'Yípadà àkóso, àkúnya, tabi ibi tí a máa fi wá. Ìyípadà yóò ṣe àfikun ní ìpinnu kekere.',
    createDesc: 'Kóso àkúnya láti ṣe ìṣẹ́ lẹ́wa. Lo ìtọ́kasí Cron tabi àkúnya àṣeyọrí bíi "ní gbogbo ìṣẹ́jú mẹ́fà".',
    nameLabel: 'Orúkọ',
    namePlaceholder: 'Ìtàn àárọ̀',
    promptLabel: 'Àkúnya',
    promptPlaceholder: 'Dákun ẹ̀ka Slack tí mo kò kà àti fi ìmẹ́lì fún mi lórí 5...',
    frequencyLabel: 'Pátápátá',
    deliverLabel: 'Fí wá sí',
    deliverNeedsHomeChannel: 'ṣeto kànál àbò ẹ̀kọ́',
    modelLabel: 'Ẹ̀dá',
    modelDefault: 'Àkóso (Ẹ̀dá àgbáyé)',
    customScheduleLabel: 'Àkóso àtọ́kànwá',
    customPlaceholder: '0 9 * * * tabi ọjọ́ ìṣẹ́ ní 9am',
    customHint: 'Àkúnya Cron, tabi àkúnya bíi "ní gbogbo wákàtí" tabi "ọjọ́ ìṣẹ́ ní 9am".',
    optional: 'Iyanfani',
    promptRequired: 'Àkúnya jẹ́ péye.',
    promptScheduleRequired: 'Àkúnya àti àkóso jẹ́ péye.',
    scheduleRequired: 'Àkóso jẹ́ péye.',
    scriptOnlyEditHint: 'Ìṣẹ́ àkọ́lé-ṣíṣe (kò sí àkúnya AI). Id ìṣẹ́:',
    saveChanges: 'Fipamọ̀ àyíká',
    createAction: 'Dá cron',
    tabs: {
      jobs: 'Ìṣẹ́',
      blueprints: 'Àkúnṣe'
    },
    blueprints: {
      tab: 'Àkúnṣe',
      startFrom: 'Bẹ́rẹ̀ ní',
      custom: 'Àtúnṣe',
      subtitle: 'Ìtẹ́lẹ̀-ṣíṣe tí a dá lẹ́wa',
      dialogDesc: 'Tẹ́ àkúnya tóka síi àti kóso ó.',
      scheduleIt: 'Kóso ó',
      scheduling: 'Ń kóso...',
      scheduled: 'Àkúnṣe ti a kóso',
      loading: 'Ń gbé àkúnṣe...',
      failedLoad: 'Kò lè gbé àkúnṣe',
      emptyTitle: 'Kò sí àkúnṣe péye',
      emptyDesc: 'Kò sí àkúnṣe ìtẹ́lẹ̀-ṣíṣe péye ní backend yìí.'
    },
    runOk: 'Ó dára',
    runFailed: 'Kùnà'
  },
  profiles: {
    refreshing: 'Ń sọ àwọn profáìlì di tuntun',
    default: 'àiyipada',
    env: 'àyíká',
    defaultBadge: 'Àiyipada',
    rename: 'Yí orúkọ',
    renameMenu: 'Yí orúkọ…',
    editSoul: 'Ṣàtúnṣe SOUL.md…',
    copySetup: 'Dàákọ ìṣètò',
    copying: 'Ń dàákọ...',
    modelLabel: 'Àwòṣe',
    skillsLabel: 'Àwọn ọgbọ́n',
    notSet: 'A kò ṣètò',
    soulDesc: 'Ìtọ́ni ẹ̀rọ àti àwọn ìtọ́ni ẹni tí a ti fi sínú profáìlì yìí.',
    soulOptional: 'àṣàyàn',
    soulPlaceholderCloned: 'a dàákọ',
    soulPlaceholderEmpty: 'òfo',
    unsavedChanges: 'Àyípadà tí kò fipamọ́',
    loadingSoul: 'Ń gbé SOUL.md wọlé...',
    emptySoul: 'SOUL.md òfo — bẹ̀rẹ̀ sí kọ ẹni...',
    saving: 'Ń fipamọ́...',
    saveSoul: 'Fipamọ́ SOUL.md',
    deleteTitle: 'Paarẹ́ profáìlì?',
    deleteDescPrefix: 'Èyí yóò paarẹ́',
    deleteDescMid: 'ó sì yọ',
    deleteDescSuffix: 'fọ́dà rẹ̀ kuro. A kò lè yí èyí padà.',
    deleting: 'Ń paarẹ́...',
    createDesc: 'Àwọn profáìlì jẹ́ àyíká OpenAmer ọ̀tọ̀ọ̀tọ̀: ìṣètò, àwọn ọgbọ́n, àti SOUL.md ọ̀tọ̀ọ̀tọ̀.',
    nameLabel: 'Orúkọ',
    cloneFrom: 'Dàákọ láti',
    cloneFromNone: 'Kò sí (òfo)',
    cloneFromDesc: 'Ń dàákọ ìṣètò, àwọn ọgbọ́n, àti SOUL.md láti profáìlì orísun tí a yàn.',
    cloneFromDefault: 'Dàákọ láti àiyipada',
    cloneFromDefaultDesc: 'Dàákọ ìṣètò, àwọn ọgbọ́n, àti SOUL.md láti profáìlì àiyipada rẹ.',
    nameRequired: 'Orúkọ pọn dandan.',
    creating: 'Ń ṣẹ̀dá...',
    createAction: 'Ṣẹ̀dá profáìlì',
    renameTitle: 'Yí orúkọ profáìlì',
    renameDescPrefix: 'Yíyí orúkọ máa ń ṣe àtúnṣe fọ́dà profáìlì àti àwọn àkọsílẹ̀ ìdìpọ̀ ní',
    renameDescSuffix: '.',
    newNameLabel: 'Orúkọ tuntun',
    close: 'Pín àwọn àpẹrẹ',
    nameHint: 'Àwọn àlàfíà kẹrin, nọ́mbà, àpẹrẹ, àtì àpẹrẹ tó wà lórí. Yẹ kí ó bẹ́rẹ̀ ní àlàfíà tàbí nọ́mbà.',
    title: 'Àwọn àpẹrẹ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Wá àwọn àpẹrẹ...',
    loading: 'Ń gbé àwọn àpẹrẹ...',
    newProfile: 'Àpẹrẹ tuntun',
    allProfiles: 'Gbogbo àwọn àpẹrẹ',
    showAllProfiles: 'Wá gbogbo àwọn àpẹrẹ',
    switchToProfile: name => `Yí padà sí ${name}`,
    manageProfiles: 'Kò àwọn àpẹrẹ…',
    actionsFor: name => `Ìṣẹ́ fún ${name}`,
    color: 'Àwọn…',
    colorFor: name => `Àwọ́ fún ${name}`,
    setColor: color => `Ṣèt àwọ́ ${color}`,
    autoColor: 'Aifọwọ́sí',
    noProfiles: 'Ko si profaili ní ibẹ̀kọ̀ sí i.',
    selectPrompt: 'Ṣànbọ́ èyí profaili kan láti wo àkọ́kọ́ rẹ̀.',
    refresh: 'Tún awọn profaili ṣe',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Ìtumọ̀ ètò / eniàn fún profaili yìí.
Fi sílẹ̀ ní òfìfo láti pa àǹfàní ${mode} tì.`,
    invalidName: hint => `Orúkọ̀ àìṣe. ${hint}`,
    renaming: 'Ń tún orúkọ̀ ṣe...',
    created: 'Profaili tí a ṣẹ̀dá',
    renamed: 'Profaili tí a tún orúkọ̀ rẹ̀ ṣe',
    deleted: 'Profaili tí a pa',
    setupCopied: 'Ìtọ́ ìṣètò tí a kọ́',
    soulSaved: 'SOUL.md tí a fi pamọ́',
    failedLoad: 'Kùnà láti gbé profaili wọlé',
    failedDelete: 'Kùnà láti pa profaili',
    failedCopy: 'Kùnà láti kọ ìtọ́ ìṣètò',
    failedLoadSoul: 'Kùnà láti gbé SOUL.md wọlé',
    failedSaveSoul: 'Kùnà láti fi SOUL.md pamọ́',
    failedCreate: 'Kùnà láti ṣẹ̀dá profaili',
    failedRename: 'Kùnà láti tún orúkọ̀ profaili ṣe'
  },
  rightSidebar: {
    noProjectTitle: 'Kò sí projekiti',
    noProjectBody: 'Ṣí projekiti láti wo àwọn fáìlì rẹ̀ àti láti ṣàyẹ̀wò àwọn àyípadà.',
    noProjectOpen: 'Kò sí projekiti tí ó ṣí',
    noDiffs: 'Kò sí ìyàtọ̀',
    unreadableTitle: 'Kò ṣeé kà',
    emptyTitle: 'Ṣófo',
    emptyBody: 'Folda yìí ṣófo.',
    treeErrorTitle: 'Àṣìṣe igi',
    treeErrorBody: 'Igi fáìlì ní àṣìṣe nígbà àfihàn folda yìí.',
    tryAgain: 'Tún gbìyànjú',
    loadingTree: 'Ń gbé igi fáìlì',
    loadingFiles: 'Ń gbé àwọn fáìlì',
    terminalHide: 'Fi tẹ́mínà pamọ́',
    terminalsAria: 'Àwọn tẹ́mínà',
    terminalNew: 'Tẹ́mínà tuntun',
    terminalCloseOthers: 'Tì àwọn mìíràn',
    terminalCloseAll: 'Tì gbogbo wọn',
    addToChat: 'Fi kún ìjíròrò',
    aria: 'Apẹrẹ ẹgbẹ ọtun',
    panelsAria: 'Awọn paneli ẹgbẹ ọtun',
    files: 'Eto faili',
    terminal: 'Tẹ́mínà',
    noFolderSelected: 'Ko si folda ti a yan',
    changeCwdTitle: 'Yipada itọsọna iṣẹ',
    remotePickerTitle: 'Yan folda latọna',
    remotePickerDescription: 'Ṣawari awọn folda lori backend ti a so pọ.',
    remotePickerSelect: 'Yan folda',
    folderTip: cwd => `${cwd} — tẹ láti yí fódà`,
    openFolder: 'Ṣii folda',
    refreshTree: 'Tun ṣe igi',
    collapseAll: 'Pa gbogbo folda mọ́',
    previewUnavailable: 'A ko le wo',
    couldNotPreview: path => `Ko le wo ${path}`,
    unreadableBody: error => `Ko le ka folda yii (${error}).`
  },
  preview: {
    tab: 'Àfihàn',
    closeOthers: 'Tì àwọn mìíràn',
    closeToRight: 'Tì àwọn tí ó wà ní ọ̀tún',
    closeAll: 'Tì gbogbo wọn',
    closePane: 'Tì pánẹ́ẹ̀lì àfihàn',
    loading: 'Ń gbé àfihàn',
    unavailable: 'Àfihàn kò wà',
    opening: 'Ń ṣí...',
    hide: 'Pamọ́',
    openPreview: 'Ṣí àfihàn',
    openInBrowser: 'Ṣí nínú aṣàwákiri',
    linkHint: '⌘/Ctrl-click fún pánẹ́ẹ̀lì àfihàn',
    sourceLineTitle: 'Tẹ láti yan · shift-click láti fẹ̀ sí i · fà sí ibi ìkọ̀wé',
    source: 'ORÍSUN',
    renderedPreview: 'ÀFIHÀN',
    diff: 'ÌYÀTỌ̀',
    unknownSize: 'Ìwọ̀n àìmọ̀',
    binaryTitle: 'Èyí dàbí fáìlì bínárì.',
    largeTitle: 'Fáìlì yìí tóbi.',
    previewAnyway: 'Ṣí àfihàn bí ó ti wù kó rí',
    truncated: 'Ń fi 512 KB àkọ́kọ́ hàn.',
    noInlineTitle: 'Kò sí àfihàn tààrà',
    closeTab: label => `Pa ${label}`,
    binaryBody: label => `Wo ${label} le fihan ọrọ ti ko le ka.`,
    largeBody: (label, size) => `${label} jẹ́ ${size}. OpenAmer yóò fi kìkì 512 KB àkọ́kọ́ hàn.`,
    noInlineBody: mimeType => `A ṣì lè so ${mimeType || 'This file type'} mọ́ gẹ́gẹ́ bí àyíká ọ̀rọ̀.`,
    edit: 'Ṣatunkọ',
    editing: 'Ṣatunkọ',
    unsavedChanges: 'Ayipada ti ko fipamọ',
    saveFailed: message => `Ko le fipamọ: ${message}`,
    diskChangedTitle: 'Faili ti yipada lori disiki',
    diskChangedBody:
      'Faili yii yipada lati igba ti o ṣii. Ṣe kọja pẹlu ẹya rẹ, tabi yọ awọn atunṣe rẹ kuro ki o tun gbe?',
    overwrite: 'Kọja',
    discardReload: 'Yọ & tun gbe',
    console: {
      deselect: 'Yọ aṣayan',
      select: 'Yan aṣayan',
      copyFailed: 'Ko le daakọ aṣẹ console',
      copyEntry: 'Daakọ aṣayan yii',
      sendEntry: 'Fi aṣayan yii ranṣẹ si ibaraẹnisọrọ',
      messages: count => `${count} àwọn ìhìn console`,
      resize: 'Yi iwọn console wo',
      title: 'Console wo',
      selected: count => `${count} tí a yàn`,
      sendToChat: 'Fi ranṣẹ si ibaraẹnisọrọ',
      copySelected: 'Daakọ ti a yan si clipboard',
      copyAll: 'Daakọ gbogbo si clipboard',
      copy: 'Daakọ',
      clear: 'Pa',
      empty: 'Ko si ifiranṣẹ console sibẹ.',
      promptHeader: 'Console wo:',
      sentTitle: 'Fi ranṣẹ si ibaraẹnisọrọ',
      sentMessage: count => `${count} ìkọsílẹ̀ inú àkọsílẹ̀ ${count === 1 ? 'y' : 'ies'} ti a fi kun olùkọsílẹ̀`
    },
    web: {
      appFailedToBoot: 'Áàpù àfihàn kùnà láti bẹ̀rẹ̀',
      serverNotFound: 'A kò rí sáfà',
      failedToLoad: 'Àgbéwò kò lè gbé wọlé',
      tryAgain: 'Tún gbìyànjú',
      restarting: 'OpenAmer ń tún bẹ̀rẹ̀...',
      askRestart: 'Sọ fún OpenAmer láti tún sáfà náà bẹ̀rẹ̀',
      lookingRestart: taskId => `OpenAmer ń wá sáfà àgbéwò kan láti tún bẹ̀rẹ̀ (${taskId})`,
      restartingTitle: 'Ń tún sáfà àgbéwò bẹ̀rẹ̀',
      restartingMessage: 'OpenAmer ń ṣiṣẹ́ ní ẹ̀yìn. Wo kọ́ńsólì àgbéwò fún ìtẹ̀síwájú.',
      startRestartFailed: message => `Kò lè bẹ̀rẹ̀ ìtúnbẹ̀rẹ̀ sáfà: ${message}`,
      restartFailed: 'Ìtúnbẹ̀rẹ̀ sáfà kùnà',
      hideConsole: 'Fi kọ́ńsólì àgbéwò pamọ́',
      showConsole: 'Ṣàfihàn kọ́ńsólì àgbéwò',
      hideDevTools: 'Fi irinṣẹ́ ìdàgbàsókè àgbéwò pamọ́',
      openDevTools: 'Ṣí DevTools ìwò',
      finishedRestarting: message => `OpenAmer ti parí àtúnbẹ̀rẹ̀ sápọ́ ìwò${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Àtúnbẹ̀rẹ̀ sápọ́ kùnà: ${message}`,
      unknownError: 'àṣìṣe àìmọ̀',
      restartedTitle: 'Sápọ́ ìwò ti tún bẹ̀rẹ̀',
      reloadingNow: 'Ń tún ìwò gbé wọlé báyìí.',
      restartFailedTitle: 'Àtúnbẹ̀rẹ̀ ìwò kùnà',
      restartFailedMessage: 'OpenAmer kò lè tún sápọ́ bẹ̀rẹ̀.',
      stillWorking: 'OpenAmer ṣì ń ṣiṣẹ́, ṣùgbọ́n kò sí èsì àtúnbẹ̀rẹ̀ tí ó ti dé. Àṣẹ sápọ́ lè ń ṣiṣẹ́ ní iwájú.',
      workspaceReloading: 'Ibi iṣẹ́ yí padà, ń tún ìwò gbé wọlé',
      fileChanged: url => `Fáìlì yí padà, ń tún ìwò gbé wọlé: ${url}`,
      filesChanged: (count, url) => `Ìyípadà fáìlì ${count}, ń tún ìwò gbé wọlé: ${url}`,
      watchFailed: message => `Ko le ṣọ̀ preview fáìlì: ${message}`,
      moduleMimeDescription:
        'À ń pèsè àwọn àfọwọ́kọ modulu pẹ̀lú irú MIME tí kò tọ́. Èyí sábà máa ń túmọ̀ sí pé olupin fáìlì aimi ń pèsè àpù Vite/React dípò olupin ìdàgbàsókè iṣẹ́ náà.',
      loadFailedConsole: (code, message) => `Ìkórajáde kùnà${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'A kò lè dé ojúewé àwòkọ́ṣe náà.',
      openTarget: url => `Ṣí ${url}`,
      fallbackTitle: 'Àwòkọ́ṣe'
    }
  },
  common: {
    apply: 'Lo',
    back: 'Padà',
    save: 'Fipamọ́',
    saving: 'Ń fipamọ́…',
    cancel: 'Fagilé',
    change: 'Yí padà',
    choose: 'Yan',
    clear: 'Nù',
    close: 'Pa',
    collapse: 'Kó pọ̀',
    confirm: 'Jẹ́rìí',
    connect: 'So pọ̀',
    connecting: 'Ń so pọ̀',
    continue: 'Tẹ̀síwájú',
    copied: 'Ti daakọ',
    copy: 'Daakọ',
    copyFailed: 'Daakọ kùnà',
    delete: 'Paarẹ́',
    docs: 'Ìwé',
    done: 'Ti parí',
    error: 'Àṣìṣe',
    expand: 'Fẹ̀',
    failed: 'Kùnà',
    formatJson: 'Fọ́máàtì JSON',
    free: 'Ọ̀fẹ́',
    loading: 'Ń gbé wọlé…',
    notSet: 'A kò ṣètò',
    refresh: 'Sọ̀tun',
    remove: 'Yọ',
    replace: 'Rọ́pò',
    retry: 'Tún gbìyànjú',
    run: 'Ṣiṣẹ́',
    send: 'Fi ránṣẹ́',
    set: 'Ṣètò',
    skip: 'Fo',
    update: 'Ṣàtúnṣe',
    on: 'Tàn',
    off: 'Pa',
    tryHint: term => `Geeko “${term}”`
  },
  sidebar: {
    projects: {
      menuDelete: 'Paarẹ',
      reveal: 'Ṣàfihàn nínú folda',
      copyPath: 'Daakọ ipa-ọ̀nà',
      removeFromSidebar: 'Fi pamọ́ kúrò ní ẹ̀gbẹ́',
      createFailed: 'Kò le ṣẹ̀dá iṣẹ́ akanṣe',
      staleBackend:
        'Ṣe ìmúdójúìwọ̀n ẹ̀yìn OpenAmer láti ṣẹ̀dá àwọn iṣẹ́ akanṣe — ẹ̀yìn rẹ ti pẹ́ ju app desktop yìí lọ (Ètò → Àwọn ìmúdójúìwọ̀n → Ẹ̀yìn).',
      deleteConfirm:
        'Èyí yóò yọ iṣẹ́ akanṣe tí a fipamọ́ kúrò ní OpenAmer. Àwọn fáìlì, àwọn àkójọpọ̀ git, àti àwọn igi iṣẹ́ yóò dúró bí wọ́n ṣe wà.',
      startWork: 'Igi iṣẹ́ tuntun',
      newWorktreeTitle: 'Igi iṣẹ́ tuntun',
      newWorktreeDesc: 'Sọ orúkọ ẹ̀ka fún igi iṣẹ́ yìí.',
      branchPlaceholder: 'àpẹẹrẹ: my-feature',
      baseBranchPlaceholder: 'Wá àwọn ẹ̀ka…',
      baseBranchNone: 'A kò rí ẹ̀ka kankan',
      startWorkFailed: 'Kò le ṣẹ̀dá igi iṣẹ́',
      convertBranch: 'Yí ẹ̀ka padà…',
      convertBranchTitle: 'Yí ẹ̀ka padà',
      convertBranchDesc: 'Ṣí àwọn ẹ̀ka tí a ti yọ jáde, tàbí ṣẹ̀dá igi iṣẹ́ fún ẹ̀ka ọ̀fẹ́.',
      convertBranchPlaceholder: 'Wá àwọn ẹ̀ka…',
      convertBranchInstead: 'Yí ẹ̀ka tó wà tẹ́lẹ̀ padà',
      branchOpenExisting: 'ṣí',
      branchSwitchHome: 'yí sí ilé',
      branchCreateWorktree: 'igi iṣẹ́ tuntun',
      branchesLoading: 'Ń gbé àwọn ẹ̀ka wọlé…',
      noBranches: 'A kò rí ẹ̀ka kankan',
      removeWorktree: 'Yọ igi iṣẹ́ kúrò',
      removeWorktreeFailed: 'Kò le yọ igi iṣẹ́ kúrò (àwọn àyípadà tí kò tíì kọ́míìtì?)',
      removeWorktreeConfirm:
        'Yọ ọ́ kúrò nínú git (yóò pa folda igi iṣẹ́ rẹ́; ẹ̀ka náà yóò wà), tàbí kan fi ọ̀nà pamọ́ kúrò ní ẹ̀gbẹ́ kí o sì fi igi iṣẹ́ sílẹ̀ lórí disiki.',
      removeWorktreeDirty:
        'Igi iṣẹ́ yìí ní àwọn àyípadà tí kò tíì kọ́míìtì. Yọ ọ́ pẹ̀lú ipá (yóò sọ àwọn àyípadà yẹn nù), tàbí kan fi ọ̀nà pamọ́ kí o sì jẹ́ kí ó wà lórí disiki.',
      forceRemove: 'Yọ pẹ̀lú ipá',
      back: 'Gbogbo iṣẹ́ akanṣe',
      sectionLabel: 'Àpapọ̀',
      newButton: 'Àpapọ̀ tuntun',
      createTitle: 'Àpapọ̀ tuntun',
      createDesc: 'Kó ọràn ẹkọ sílẹ̀ àti fi fọlda kan tabi ọpọ̀.',
      renameTitle: 'Tún ọrọ̀ àpapọ̀ sí',
      addFolderTitle: 'Fi fọlda kun',
      namePlaceholder: 'bíi. Skunkworks',
      foldersLabel: 'Fọlda',
      ideaLabel: 'Ìróyìn',
      ideaPlaceholder: 'Kí ni àpapọ̀ yìí nípa? (tí a gba lórí IDEA.md)',
      ideaGenerate: 'Dá ìróyìn',
      ideaGenerating: 'Ń dá…',
      ideaShuffle: 'Yípadà àkọ́lé',
      noFolders: 'Kò sí fọlda tí a ti fi kun.',
      addFolder: 'Fi fọlda kun',
      primaryBadge: 'pátápátá',
      removeFolder: 'Gba',
      create: 'Dá',
      menu: 'Ìṣẹ́ àpapọ̀',
      menuRename: 'Tún ọrọ̀ sí',
      menuAppearance: 'Ẹ̀dá',
      noColor: 'Kò sí àwọn',
      menuAddFolder: 'Fi fọlda kun',
      menuSetActive: 'Tó ṣíṣẹ́',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Hàn ${label}`,
      reorder: label => `Tún ìpínlẹ̀ ${label} sí`,
      toggle: label => `Yípadà ìpinnu ${label}`
    },
    loading: 'Ń gbé wọlé…',
    loadMore: 'Gbé síi',
    row: {
      pin: 'Só mọ́',
      unpin: 'Yọ mọ́',
      copyId: 'Daakọ ID',
      export: 'Gbé jáde',
      branchFrom: 'Ẹ̀ka',
      rename: 'Yí orúkọ padà',
      archive: 'Pamọ́',
      newWindow: 'Ferese tuntun',
      hideTabBar: 'Fífi tábì',
      openInNewTab: 'Hàn ní tábì tuntun',
      openInSplit: 'Hàn ní ìpínlẹ̀',
      copyIdFailed: 'Kò ṣeé lè kópi ID ìpinnu',
      actionsFor: title => `Ìṣẹ́ fún ${title}`,
      sessionActions: 'Ìṣẹ́ ìpinnu',
      sessionRunning: 'Ìpinnu ń ṣíṣẹ́',
      needsInput: 'Wá ọrọ̀ rẹ',
      waitingForAnswer: 'Ń sùnrẹ́ fún ìdáhùn rẹ',
      finishedUnread: 'Ti pari — kò tí ka',
      backgroundRunning: 'Ìṣẹ́ àtijọ́ ń ṣíṣẹ́',
      handoffOrigin: platform => `Tí a fi hàn ${platform}`,
      ownedByProfile: profile => `Àkọ́lé: ${profile}`,
      renamed: 'Ti darí',
      renameFailed: 'Ìdarí kò ṣẹ́dáa',
      renameTitle: 'Darí ìpinnu',
      renameDesc: 'Fún ìbánújẹ yìí ní orí àpẹrẹ. Si bọ́ọ́lù láti pa.',
      untitledPlaceholder: 'Ìpinnu kò ní orí',
      untitledChat: id => `Ìbánújẹ ${id}`,
      ageNow: 'Báyìí',
      ageDay: 'Ọj',
      ageHour: 'Wk',
      ageMin: 'Iṣ'
    },
    nav: {
      'new-session': 'Ìpinnu tuntun',
      skills: 'Àgbègbè',
      messaging: 'Ìfọkànsìn',
      artifacts: 'Àkóso'
    },
    searchAria: 'Wá ìpinnu',
    searchPlaceholder: 'Wá ìpinnu…',
    clearSearch: 'Parí wá',
    noMatch: query => `Kò sí ìpinnu tí ó jẹ́ “${query}”.`,
    results: 'Àkúnya',
    pinned: 'Tí a fì hàn',
    sessions: 'Ìpinnu',
    cronJobs: 'Iṣẹ́ Cron',
    groupAriaGrouped: 'Hàn ìpinnu ní àkọ́lé kan',
    groupAriaUngrouped: 'Gbọ́ ìpinnu ní àgbègbè iṣẹ́',
    showProjects: 'Hàn àpapọ̀',
    showSessions: 'Hàn ìpinnu',
    groupTitleGrouped: 'Yọ̀sí ìpinnu',
    groupTitleUngrouped: 'Gbọ́ ní àgbègbè iṣẹ́',
    allPinned: 'Gbogbo wà níbí ti a fì hàn. Fi hàn chat kó le wà ní àkúnya.',
    shiftClickHint: 'Shift-click chat kó fì hàn',
    noWorkspace: 'Kò sí àgbègbè iṣẹ́',
    noProject: 'Kò sí àpapọ̀',
    projectEmpty: 'Kò sí ìpinnu títí bayìí',
    noSessions: 'Kò sí ìpinnu títí bayìí',
    newSessionIn: label => `Ìpinnu tuntun ní ${label}`,
    showMoreIn: (count, label) => `Hàn ${count} míì sí ${label}`,
    loadCount: step => `Gbé ${step} míì`,
    dateDivider: {
      today: 'Kíákíá lọ́ní',
      yesterday: 'Làánà',
      thisWeek: 'Kíákíá ní ọ̀sẹ̀ yìí',
      lastWeek: 'Ọ̀sẹ̀ òkè',
      thisMonth: 'Kíákíá ní osù yìí'
    }
  },
  statusStack: {
    stop: 'Dúró',
    dismiss: 'Pa tì',
    coding: {
      title: 'Igi iṣẹ́',
      noBranch: 'Kò sí ẹ̀ka',
      detached: 'Ìyàsọ́tọ̀',
      clean: 'Mọ́',
      review: 'Ṣàyẹ̀wò',
      close: 'Tì',
      openChanges: 'Ṣí Àwọn Ìyípadà',
      openFile: 'Ṣí Fáìlì',
      stage: 'Gbé sí àkójọ',
      unstage: 'Yọ kúrò ní àkójọ',
      stageAll: 'Gbé gbogbo sí àkójọ',
      viewAsTree: 'Wo bí igi',
      viewAsList: 'Wo bí àkójọ',
      revert: 'Yí padà',
      revertAll: 'Yí gbogbo padà',
      revertConfirm: 'Kọ àwọn ìyípadà fáìlì yìí nù, kí o sì dá a padà sí ipò àkọsílẹ̀? Kò ṣeé yí padà.',
      revertAllConfirm: 'Kọ gbogbo ìyípadà nù, kí o sì dá àwọn fáìlì padà sí ipò àkọsílẹ̀? Kò ṣeé yí padà.',
      staged: 'Ti gbé sí àkójọ',
      noChanges: 'Kò sí ìyípadà',
      notRepo: 'Kì í ṣe ibi ìpamọ́ git',
      noDiff: 'Kò sí ìyàtọ̀ láti fi hàn',
      scopeUncommitted: 'Kò tíì kọ́ sílẹ̀',
      scopeBranch: 'Ẹ̀ka',
      scopeLastTurn: 'Ìyí tó kẹ́yìn',
      commit: 'Ṣe àkọsílẹ̀',
      commitAndPush: 'Ṣe àkọsílẹ̀ & Tì',
      commitPlaceholder: 'Ọ̀rọ̀ (⌘↵ láti ṣe àkọsílẹ̀)',
      generateCommitMessage: 'Ṣẹ̀dá ọ̀rọ̀ àkọsílẹ̀',
      stopGenerating: 'Dúró ṣíṣe ìdá',
      createPr: 'Ṣẹ̀dá PR',
      openPr: 'Ṣí PR',
      ghMissing: 'Fi GitHub CLI (gh) sínú ẹ̀rọ, kí o sì wọlé láti ṣí àwọn PR',
      agentShip: 'Béèrè lọ́wọ́ OpenAmer láti ṣí PR',
      agentShipPrompt:
        'Ṣàyẹ̀wò àwọn ìyípadà tó wà, kọ wọ́n sílẹ̀ pẹ̀lú ìfiránṣẹ́ conventional-commit tó ṣe kedere, tì ẹ̀ka náà, kí o sì ṣí ìbéèrè pull kan.',
      newBranch: 'Ẹ̀ka tuntun',
      worktrees: 'Àwọn igi iṣẹ́',
      changed: count => `${count} tún`,
      ahead: count => `${count} lórí`,
      behind: count => `${count} lẹ́yìn`,
      branchOffFrom: base => `Ẹ̀ka tuntun láti ${base}`,
      switchTo: branch => `Yí padà sí ${branch}`,
      switchFailed: branch => `Kò lè yí padà sí ${branch}`
    },
    agents: 'Àgbègbè',
    background: count => `${count} Ìtàn`,
    subagents: count => `${count} Àgbègbè ìtọ́kasí${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ìṣẹ́ ${done}/${total}`,
    running: 'Ń ṣíṣe',
    exit: code => `Jadé ${code}`
  },
  updates: {
    stages: {
      idle: 'Ń múra sílẹ̀…',
      prepare: 'Ń múra sílẹ̀…',
      fetch: 'Ń gba sílẹ̀…',
      pull: 'Ó ti wà nípa…',
      pydeps: 'Ń pín…',
      update: 'Ń gùnlẹ̀ OpenAmer…',
      rebuild: 'Ń tún ṣe apù desktop…',
      restart: 'Ń tún bẹ̀rẹ̀ OpenAmer…',
      done: 'Gùnlẹ̀ ti pari',
      manual: 'Gùnlẹ̀ láti ìkúnlẹ̀ rẹ',
      guiSkew: 'Gùnlẹ̀ apù desktop',
      error: 'Gùnlẹ̀ ti kún'
    },
    checking: 'Ń wá gùnlẹ̀…',
    checkFailedTitle: 'Kò lè wá gùnlẹ̀',
    tryAgain: 'Gbiyanju tẹ́lẹ̀',
    notAvailableTitle: 'Gùnlẹ̀ kò wà',
    unsupportedMessage: 'Ìtàn yìí ti OpenAmer kò lè gùnlẹ̀ ara rẹ ní apù',
    connectionRetry: 'Ṣàlàyé ìbáṣepọ̀ rẹ àti gbiyanju tẹ́lẹ̀',
    latestBody: 'O ń ṣíṣe ìtàn akúnya',
    latestBodyBackend: 'Bákẹ́nd ń ṣíṣe ìtàn akúnya',
    allSetTitle: 'O ti darí',
    availableTitle: 'Àkúnṣe tuntun wà',
    availableBody: 'Ìtàn tuntun OpenAmer ti wà láìfẹ́ fífi sílẹ̀.',
    availableTitleBackend: 'Àkúnṣe backend wà',
    availableBodyBackend: 'Ìtàn tuntun síi ti backend OpenAmer tí a ti pín wà láìfẹ́ fífi sílẹ̀.',
    availableBodyNoChangelog: 'Ìtàn tuntun síi ti wà. Àkíyèsí ìṣírí kò wà fún àwọn ìtọ́ka fífi sílẹ̀ yìí.',
    updateNow: 'Ṣe àkúnṣe bayíi',
    maybeLater: 'Lẹ́wa, ọjọ́ míì',
    moreChanges: count => `+ ${count} àyíká ${count === 1 ? '' : 's'} ti wà níní.`,
    manualTitle: 'Ṣe àkúnṣe láti terminal rẹ',
    manualBody:
      'O fífi OpenAmer sílẹ̀ láti àpẹrẹ àwọn orúkọ, nǐtorí náà àkúnṣe ṣe wáyé níbí náà. Fi wáyé yìí sí terminal rẹ:',
    manualPickedUp: 'OpenAmer yóò gba ìtàn tuntun ní ọjọ́ míì tí o bá fi wáyé.',
    guiSkewTitle: 'Ṣe àkúnṣe ohun-ìlò desktop',
    guiSkewBody:
      'Backend ti àkúnṣe, ṣùgbọ́n àkóso ohun-ìlò desktop yìí kò ṣe àyíká. Ṣe àkúnṣe tabi fífi sílẹ̀ ohun-ìlò OpenAmer desktop (AppImage rẹ / .deb / .rpm) láti jẹ́wọ́.',
    copy: 'Kópi',
    copied: 'Ti kópi',
    done: 'Ti bọ́wọ́',
    applyingBody:
      'Olùkúnṣe OpenAmer yóò jẹ́wọ́ ní àpẹrẹ rẹ ati fi OpenAmer wáyé òtítọ́ tí ó ti bọ́wọ́. Ẹ jọ́wọ́ kò fi OpenAmer wáyé ọrẹ́ rẹ nígbà tí ó ń ṣe àkúnṣe.',
    applyingBodyBackend: 'Backend àlàáfíà ń ṣe àkúnṣe yìí ati yóò bẹ́rẹ̀ síi. OpenAmer yóò pín síi òtítọ́ tí ó ti wá.',
    applyingClose: 'Àpẹrẹ yìí yóò dídí nígbà tí àkúnṣe ń ṣe, ṣíi OpenAmer yóò wáyé ọrẹ́ rẹ.',
    errorTitle: 'Àkúnṣe kò bọ́wọ́',
    errorBody: 'Kò sí níṣọ́kan — kò sí ohun tí a lọ. O lè gùnlẹ̀ síi bayíi.',
    notNow: 'Kò sí bayíi',
    applyStatus: {
      preparing: 'Ń ṣe àkúnṣe backend…',
      pulling: 'Backend ń ṣe àkúnṣe…',
      restarting: 'Backend ń bẹ́rẹ̀ síi láti gba àkúnṣe…',
      notAvailable: 'Àkúnṣe kò wà fún backend yìí.',
      failed: 'Àkúnṣe backend kò ṣeé ṣé.',
      noReturn: 'Backend kò wá láìpẹ̀. Àkúnṣe lè kò bọ́wọ́ — wáyé àgbe backend.'
    },
    appErrors: {
      updateLocked:
        'Àkúnṣe ti fi sílẹ̀: àpẹrẹ OpenAmer míì tabi terminal tí ó ń ṣíṣẹ́ openamer ń gba fífi sílẹ̀ yìí wá. Dídí ó ati gùnlẹ̀ síi.',
      updateFailed: 'Àkúnṣe kò bọ́wọ́. Kò sí níṣọ́kan — kò sí ohun tí a lọ. O lè gùnlẹ̀ síi bayíi.'
    }
  },
  install: {
    signInIncomplete: 'Ferese wiwọle ti pa kí ìjẹ́rìí ìdánimọ̀ tó parí.',
    tokenTitle: 'Tọ́kẹ̀n ìpàdé',
    tokenDesc: 'Lẹ tọ́kẹ̀n ìpàdé náà láti fáìlì .env gétíwèì ìjìnnà.',
    pasteSessionToken: 'Lẹ tọ́kẹ̀n ìpàdé',
    incompleteSignInTest: 'Wọlé kí o tó dán gétíwèì OAuth yìí wò.',
    incompleteTokenTest: 'Tẹ tọ́kẹ̀n ìpàdé kan kí o tó dán gétíwèì yìí wò.',
    testConnection: 'Dán ìsopọ̀ wò',
    applyRemote: 'Fi sílẹ̀ kí o sì tún sopọ̀',
    backToSetup: 'Padà',
    failedTitle: 'Ìgbékalẹ̀ kùnà',
    settingUpTitle: 'Ń ṣètò OpenAmer Agent',
    finishingTitle: 'Ń parí',
    failedDesc:
      'Ọ̀kan lára àwọn ìgbésẹ̀ ìgbékalẹ̀ kùnà. Lórí Windows, èyí lè ṣẹlẹ̀ tí OpenAmer CLI tàbí ẹ̀dá desktop mìíràn bá ń ṣiṣẹ́. Dúró àwọn ẹ̀dá OpenAmer tí ń ṣiṣẹ́, kí o sì tún gbìyànjú. Ṣàyẹ̀wò àwọn àlàyé ní ìsàlẹ̀ tàbí lọ́ọ̀gì desktop fún àkọsílẹ̀ kíkún.',
    activeDesc:
      'Ìṣètò yìí ṣẹlẹ̀ lẹ́ẹ̀kan. Ẹ̀rọ ìgbékalẹ̀ OpenAmer ń gba àwọn ohun tó nílò àti ṣètò ẹ̀rọ rẹ. Àwọn ìbẹ̀rẹ̀ tó tẹ̀le yóò fò ìgbésẹ̀ yìí.',
    fetchingManifest: 'Ń gba manifest ìgbékalẹ̀...',
    error: 'Àṣìṣe',
    hideOutput: 'Fi ìjáde ìgbékalẹ̀ pamọ́',
    showOutput: 'Fi ìjáde ìgbékalẹ̀ hàn',
    noOutput: 'Kò tíì sí ìjáde.',
    cancelling: 'Ń fagilé...',
    cancelInstall: 'Fagilé ìgbékalẹ̀',
    transcriptSaved: 'Àkọsílẹ̀ kíkún ti fipamọ́ sí',
    copiedOutput: 'A ti dàákọ́!',
    copyOutput: 'Dàákọ́ ìjáde',
    reloadRetry: 'Tún gbé wọlé, kí o sì tún gbìyànjú',
    stageStates: {
      pending: 'Ítàn',
      running: 'Ń fífi sílẹ̀',
      succeeded: 'Ti bọ́wọ́',
      skipped: 'Ti fi síwájú',
      failed: 'Kò ṣé'
    },
    oneTimeTitle: 'OpenAmer fẹ́ fífi sílẹ̀ kankan',
    unsupportedDesc: platform =>
      `Fífi sílẹ̀ àkókò tí a ṣe dá lórí ${platform} kò wà ní àkúnya. Wá Terminal ati ṣíṣẹ́ àkóso ìsọ̀rọ̀ ìsìnmi, ṣíi fi ohun-ìlò yìí wáyé síi. Ìwáyé tó wá lẹ́wa yóò fi àpẹrẹ yìí síwájú.`,
    installCommand: 'Àkóso fífi sílẹ̀',
    copyCommand: 'Kópi àkóso',
    viewDocs: 'Wo ìwé ìtọ́sọ́nà ìṣínú',
    installTo: 'Yóò fi sínú',
    retryAfterRun: 'Mo ti ṣẹ́ e -- dán an wò mọ́',
    setupChoiceTitle: 'Ṣètò OpenAmer Desktop',
    setupChoiceDesc: 'So app yìí mọ́ OpenAmer gateway tí o ti ń lọ́wọ́ rẹ̀, tàbí fi OpenAmer sínú kọ̀mputá yìí.',
    connectExistingTitle: 'So mọ́ OpenAmer tí ó wà',
    connectExistingShort: 'So mọ́ èyí tí ó wà',
    connectExistingDesc:
      'Lo backend remote pẹ̀lú session token tàbí kí o wọlé pẹ̀lú browser. Kò ní sí ìṣínú local kankan.',
    installLocalTitle: 'Fi OpenAmer sínú kọ̀mputá yìí',
    installLocalDesc: 'Gba OpenAmer sílẹ̀, ṣẹ̀dá Python environment rẹ̀, kí o sì ṣiṣẹ́ backend lórí kọ̀mputá yìí.',
    localStartUnavailable: 'Ìṣínú local kò lè bẹ̀rẹ̀. Bẹ̀rẹ̀ OpenAmer Desktop padà kí o sì dán an wò mọ́.',
    remoteSetupTitle: 'So mọ́ OpenAmer tí ó wà',
    remoteSetupDesc: 'Tẹ URL gateway rẹ. OpenAmer Desktop yóò mọ̀ bóyá ó nílò token tàbí kí o wọlé pẹ̀lú browser.',
    remoteUrlTitle: 'URL Gateway',
    remoteUrlDesc: 'Lo base URL ti OpenAmer gateway, pẹ̀lú https:// tí ó bá jẹ́ remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ń ṣàyẹ̀wò ìdánimọ̀ gateway...',
    probeError: 'Kò ṣeé ṣe láti dé OpenAmer gateway yẹn.',
    identityProvider: 'olùpèsè ìdánimọ̀ rẹ',
    authTitle: 'Ìdánimọ̀',
    authNeedsOauth: provider => `Wọlé pẹ̀lú ${provider} kí o tó dán gateway yìí wò.`,
    authSignedIn: 'Ìwọlé browser ti parí.',
    connected: 'A ti so mọ́',
    signIn: 'Wọlé',
    signInWith: provider => `Wọlé pẹ̀lú ${provider}`,
    enterUrlFirst: 'Tẹ URL gateway rẹ lákọ̀ọ́.',
    testSucceeded: (baseUrl, version) => `A ti so mọ́ ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} nínú ${total} ìgbésẹ̀ ti parí`,
    currentStage: stage => ` -- lọ́wọ́lọ́wọ́: ${stage}`,
    lines: count => `${count} ìlà ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Jẹ́ ká ṣètò OpenAmer Agent fún ọ',
    headerDesc: 'Sopọ̀ olùpèsè àwòṣe kan láti bẹ̀rẹ̀ ìbánisọ̀rọ̀. Ọ̀pọ̀ ààyò gba tẹ̀ lẹ́ẹ̀kan.',
    preparingInstall: 'OpenAmer ń parí ìgbékalẹ̀. Èyí sábà gba kéré sí ìṣẹ́jú kan ní ìgbà àkọ́kọ́.',
    starting: 'Ń bẹ̀rẹ̀ OpenAmer…',
    lookingUpProviders: 'Ń wá àwọn olùpèsè...',
    collapse: 'Kó pamọ́',
    otherProviders: 'Àwọn olùpèsè mìíràn',
    haveApiKey: 'Mo ní kọ́kọ́rọ́ API',
    chooseLater: 'Èmi yóò yan olùpèsè kan lẹ́yìn',
    recommended: 'A gbà á ní ìmọ̀ràn',
    connected: 'Ti sopọ̀',
    featuredPitch: 'Ìforúkọsílẹ̀ kan, àwọn àwòṣe ìlà-ìwájú 300+ — ọ̀nà tí a gbà ní ìmọ̀ràn láti máa lo OpenAmer',
    fireworksPitch: 'API àwòṣe tààrà — àwọn àwòṣe ìlà-ìwájú tí Fireworks ń gbà',
    openRouterPitch: 'Kọ́kọ́rọ́ kan, ọgọ́rọ̀ọ̀rún àwòṣe — àkọ́kọ́ tó dúró ṣinṣin',
    apiKeyOptions: {
      fireworks: {
        short: 'API àwòṣe tààrà',
        description: 'Ìbáṣepọ̀ tààrà sí àwọn models tí Fireworks AI gbé.'
      },
      openrouter: {
        short: 'kókó kan, ọ̀pọ̀lọpọ̀ models',
        description: 'Ó gba ọ̀pọ̀lọpọ̀ àwọn model sínú kọ́ọ́dù kan ṣoṣo. Èyí jẹ́ àyànfẹ́ tí ó dára fún ìfipamọ́ tuntun.'
      },
      openai: {
        short: 'Àwọn model ìpele-GPT',
        description: 'Ìbáṣepọ̀ tààrà sí àwọn model OpenAI.'
      },
      gemini: {
        short: 'Àwọn model Gemini',
        description: 'Ìbáṣepọ̀ tààrà sí àwọn model Google Gemini.'
      },
      xai: {
        short: 'Àwọn model Grok',
        description: 'Ìbáṣepọ̀ tààrà sí àwọn model xAI Grok.'
      },
      local: {
        short: 'ìfipamọ́ ara ẹni',
        description:
          'Tọ́ OpenAmer sí endpoint OpenAI-compatible níbẹ̀ tàbí tí o fipamọ́ ara ẹni (vLLM, llama.cpp, Ollama, ati bẹ́ẹ̀ bẹ́ẹ̀ lọ).'
      }
    },
    backToSignIn: 'Padà sí ìwọlé',
    getKey: 'Gba kọ́ọ́dù',
    replaceCurrent: 'Yí iye tí ó wà níbẹ̀ padà',
    pasteApiKey: 'Fi API key sínú rẹ̀',
    localApiKeyPlaceholder: 'API key (kò compulsory — bí endpoint rẹ bá nílò rẹ̀ nìkan)',
    couldNotSave: 'Kò ṣeé ṣe láti pamọ́ ìdánimọ̀.',
    connecting: 'Ń sopọ̀',
    update: 'Àtúnṣe',
    flowSubtitles: {
      pkce: 'Yóò ṣí browser rẹ láti wọlé, lẹ́yìn náà yóò tẹ̀síwájú níbí',
      device_code: 'Yóò ṣí ojú-ewé ìdánimọ̀ nínú browser rẹ — OpenAmer yóò sopọ̀ nípa ara rẹ̀',
      external: 'Wọlé ní ìgbà kan nínú terminal rẹ, lẹ́yìn náà padà wá sí ìfọ̀rọ̀wérọ̀'
    },
    startingSignIn: provider => `Ń bẹ̀rẹ̀ ìwọlé fún ${provider}...`,
    verifyingCode: provider => `Ń ṣé ayẹ̀wò kọ́ọ́dù rẹ pẹ̀lú ${provider}...`,
    connectedProvider: provider => `${provider} ti sopọ̀`,
    connectedPicking: provider => `${provider} ti sopọ̀. Ń yan awoṣe àkọ́kọ́...`,
    signInFailed: 'Ìwọlé kùnà. Gbìyànjú tuntun.',
    pickDifferentProvider: 'Yan ẹlẹgbẹ́ mìíràn',
    signInWith: provider => `Wọlé pẹ̀lú ${provider}`,
    openedBrowser: provider => `A ti ṣí ${provider} nínú browser rẹ.`,
    authorizeThere: 'Fi OpenAmer gbà àṣẹ níbẹ̀.',
    copyAuthCode: 'Da kọ́ọ́dù ìyẹ́ǹbẹ́ náà jáde kí o sì fi sínú rẹ̀ ní ìsàlẹ̀.',
    pasteAuthCode: 'Fi kọ́ọ́dù ìyẹ́ǹbẹ́ sínú rẹ̀',
    reopenAuthPage: 'Ṣí ojú-ewé ìyẹ́ǹbẹ́ padà',
    autoBrowser: provider =>
      `A ti ṣí ${provider} nínú browser rẹ. Fi OpenAmer gbà àṣẹ níbẹ̀, wàá sì sopọ̀ nípa ara rẹ̀ — kò sí nǹkan kan tí o ní láti da jáde tàbí kí o fi sínú rẹ̀.`,
    reopenSignInPage: 'Ṣí ojú-ewé ìwọlé padà',
    waitingAuthorize: 'Ń dúró fún ìyẹ́ǹbẹ́ rẹ...',
    externalPending: provider =>
      `${provider} ń wọlé nípasẹ̀ CLI tirẹ̀. Ṣe àṣẹ yìí nínú tẹ́mínà, lẹ́yìn náà padà wá yan "Mo ti wọlé":`,
    signedIn: 'Mo ti wọlé',
    deviceCodeOpened: provider => `A ti ṣí ${provider} nínú browser rẹ. Fi kọ́ọ́dù yìí sínú rẹ̀ níbẹ̀:`,
    reopenVerification: 'Ṣí ojú-ewé ìdánimọ̀ padà',
    copy: 'Dàákọ́',
    defaultModel: 'Model àyànfẹ́',
    freeTier: 'Ìpele ọ̀fẹ́',
    pro: 'Alágbára',
    free: 'Ọ̀fẹ́',
    price: (input, output) => `${input} wọlé / ${output} jáde fún Mtok`,
    change: 'Pààrọ̀',
    startChatting: 'Bẹ̀rẹ̀',
    docs: provider => `${provider} àwọn ìwé`
  },
  assistant: {
    tool: {
      titles: {
        browser_click: {
          done: 'Tẹ ẹ̀yà ojú-ìwé',
          pending: 'Títẹ ẹ̀yà ojú-ìwé',
          pendingAction: 'Títẹ'
        },
        browser_fill: {
          done: 'Kún ààyè fọ́ọ̀mù',
          pending: 'Kíkún ààyè fọ́ọ̀mù',
          pendingAction: 'Kíkún'
        },
        browser_navigate: {
          done: 'Ṣí ojú-ìwé',
          pending: 'Ṣíṣí ojú-ìwé',
          pendingAction: 'Ṣíṣí'
        },
        browser_snapshot: {
          done: 'Ya àwòrán ojú-ìwé',
          pending: 'Yíya àwòrán ojú-ìwé',
          pendingAction: 'Yíya'
        },
        browser_take_screenshot: {
          done: 'Ya àwòrán ojú-ìbójú',
          pending: 'Yíya àwòrán ojú-ìbójú',
          pendingAction: 'Yíya'
        },
        browser_type: {
          done: 'Tẹ̀wé lórí ojú-ìwé',
          pending: 'Títẹ̀wé lórí ojú-ìwé',
          pendingAction: 'Títẹ̀wé'
        },
        clarify: {
          done: 'Bèèrè ìbéèrè',
          pending: 'Bíbèèrè ìbéèrè',
          pendingAction: 'Bíbèèrè'
        },
        cronjob: {
          done: 'Iṣẹ́ cron',
          pending: 'Ṣíṣètò iṣẹ́ cron',
          pendingAction: 'Ṣíṣètò'
        },
        edit_file: {
          done: 'Ṣàtúnṣe fáìlì',
          pending: 'Ṣíṣàtúnṣe fáìlì',
          pendingAction: 'Ṣíṣàtúnṣe'
        },
        execute_code: {
          done: 'Ṣe kóòdù',
          pending: 'Ṣíṣe script',
          pendingAction: 'Ṣíṣe script'
        },
        image_generate: {
          done: 'Dá àwòrán',
          pending: 'Dídá àwòrán',
          pendingAction: 'Dídá'
        },
        list_files: {
          done: 'Ṣe àkójọ fáìlì',
          pending: 'Ṣíṣe àkójọ fáìlì',
          pendingAction: 'Ṣíṣe àkójọ'
        },
        patch: {
          done: 'Ṣe patch fáìlì',
          pending: 'Ṣíṣe patch fáìlì',
          pendingAction: 'Ṣíṣe patch'
        },
        read_file: {
          done: 'Ka fáìlì',
          pending: 'Kà faili',
          pendingAction: 'Kà'
        },
        search_files: {
          done: 'Ṣawari faili',
          pending: 'Ṣawari faili',
          pendingAction: 'Ṣawari'
        },
        session_search_recall: {
          done: 'Ṣawari itan ìpade',
          pending: 'Ṣawari itan ìpade',
          pendingAction: 'Ṣawari'
        },
        terminal: {
          done: 'Ṣiṣẹ́ àṣẹ',
          pending: 'Nṣiṣẹ́ àṣẹ',
          pendingAction: 'Nṣiṣẹ́'
        },
        todo: {
          done: 'Ṣàtúnṣe iṣẹ́-ṣiṣe',
          pending: 'Ṣíṣe àtúnṣe iṣẹ́-ṣiṣe',
          pendingAction: 'Ṣíṣe àtúnṣe'
        },
        vision_analyze: {
          done: 'Ṣàtúnṣe àwòrán',
          pending: 'Ṣíṣe àtúnṣe àwòrán',
          pendingAction: 'Ṣíṣe àtúnṣe'
        },
        web_extract: {
          done: 'Ka oju-iwe wẹẹbu',
          pending: 'Kà oju-iwe wẹẹbu',
          pendingAction: 'Kà'
        },
        web_search: {
          done: 'Ṣawari wẹẹbu',
          pending: 'Ṣawari wẹẹbu',
          pendingAction: 'Ṣawari'
        },
        write_file: {
          done: 'Ṣatunkọ faili',
          pending: 'Ṣatunkọ faili',
          pendingAction: 'Ṣatunkọ'
        }
      },
      code: 'Kóòdù',
      copyCode: 'Dáàkọ́ kóòdù',
      renderingImage: 'Ń ṣe àwòrán',
      copyOutput: 'Dáàkọ́ àbájáde',
      copyCommand: 'Dáàkọ́ àṣẹ',
      copyContent: 'Dáàkọ́ àkóónú',
      copyUrl: 'Daakọ URL',
      copyResults: 'Daakọ abajade',
      copyQuery: 'Daakọ ibeere',
      copyFile: 'Daakọ faili',
      copyPath: 'Daakọ ọna',
      outputAlt: 'Àtẹ̀jáde irinṣẹ́',
      rawResponse: 'Idahun airotẹlẹ',
      copyActivity: 'Daakọ iṣẹ́',
      recoveredOne: 'Tun gba pada lẹ́yìn ìgbésẹ̀ tó ṣèdájọ́ 1',
      recoveredMany: count => `Tun gba pada lẹ́yìn ${count} ìgbésẹ̀ tó ṣèdájọ́`,
      failedOne: 'Ìgbésẹ̀ 1 ṣèdájọ́',
      failedMany: count => `Ìgbésẹ̀ ${count} kùnà`,
      statusRunning: 'Nṣiṣẹ́',
      statusError: 'Àṣìṣe',
      statusRecovered: 'Tun gba pada',
      statusDone: 'Ṣe',
      actions: {
        read: 'Ka',
        reading: 'Kà',
        opened: 'Ṣí',
        opening: 'Ṣí',
        failedToOpen: 'Ṣiṣe ṣèdájọ́',
        searched: 'Ṣawari',
        searching: 'Ṣawari',
        ran: 'Ṣiṣẹ́',
        running: 'Nṣiṣẹ́',
        ranCode: 'Ṣiṣẹ́ kóòdù',
        runningCode: 'Ṣiṣẹ́ àkọọlẹ'
      },
      prefixes: {
        browser: 'Bùlùù',
        web: 'Wẹ́ẹ̀bù'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Nṣiṣẹ́ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Nṣiṣẹ́ ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ń gbé ìpàdé',
      showEarlier: 'Fi àwọn ìròyìn àtẹ̀yìnwá hàn',
      loadingResponse: 'OpenAmer ń gbé ìdáhùn',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ń ronú',
      today: time => `Lónìí, ${time}`,
      yesterday: time => `Lánàá, ${time}`,
      copy: 'Dáàkọ́',
      refresh: 'Tún ṣe',
      moreActions: 'Àwọn ìṣe míì',
      branchNewChat: 'Ẹ̀ka nínú ìjíròrò tuntun',
      dismissError: 'Yọ àṣìṣe kúrò',
      readAloudFailed: 'Kíkà ní gbóhùn kùnà',
      preparingAudio: 'Ń pèsè ohùn...',
      stopReading: 'Dá kíkà dúró',
      readAloud: 'Ka ní gbóhùn',
      editMessage: 'Ṣàtúnṣe ìfiránṣẹ́',
      expandMessage: 'Fẹ̀ ìfiránṣẹ́',
      scrollToBottom: 'Gbá lọ sí ìsàlẹ̀',
      stop: 'Dúró',
      restorePrevious: 'Padà sí àmì ìdádúró tó ṣáájú',
      restoreCheckpoint: 'Padà sí àmì ìdádúró',
      restoreFromHere: 'Padà sí àmì ìdádúró — tún ṣiṣẹ́ láti ìtọ́ni yìí',
      restoreTitle: 'Padà sí àmì ìdádúró yìí?',
      restoreBody: 'Gbogbo ohun tó tẹ̀lé ìfiránṣẹ́ yìí ni a yọ kúrò nínú ìjíròrò, ìfiránṣẹ́ náà sì tún bẹ̀rẹ̀ láti ibí.',
      restoreConfirm: 'Mú padà & tún ṣe',
      restoreNext: 'Mú ibi ìdádúró tó kàn padà',
      goForward: 'Lọ síwájú',
      sendEdited: 'Fi ìfiránṣẹ́ tó ṣàtúnṣe ránṣẹ́',
      attachingFile: 'Ń so mọ́…'
    },
    approval: {
      gatewayDisconnected: 'A kò ti so ẹnubodè OpenAmer pọ̀',
      sendFailed: 'Kò ṣeé ṣe láti fi ìdáhùn ìfọwọ́sí ránṣẹ́',
      run: 'Ṣe',
      command: 'Àṣẹ',
      moreOptions: 'Àwọn àṣàyàn ìfọwọ́sí síi',
      allowSession: 'Gbà ìpàdé yìí láàyè',
      alwaysAllowMenu: 'Gbà láàyè nígbà gbogbo…',
      jumpToApproval: 'A nílò ìfọwọ́sí',
      reject: 'Kọ̀',
      alwaysTitle: 'Ṣé kí a gbà àṣẹ yìí láàyè nígbà gbogbo?',
      alwaysDescription: pattern =>
        `Èyí ń fi àpẹẹrẹ “${pattern}” kún àkójọ ìgbàláàyè àìlópin rẹ (~/.openamer/config.yaml). OpenAmer kò ní tún béèrè fún àwọn àṣẹ bí èyí — nínú ìpàdé yìí tàbí èyí tó ń bọ̀.`,
      alwaysAllow: 'Gbà láàyè nígbà gbogbo'
    },
    clarify: {
      notReady: 'Ìbéèrè ìṣàlàyé kò tíì ṣetán',
      gatewayDisconnected: 'Ẹnubodè OpenAmer kò wà ní ìsopọ̀',
      sendFailed: 'A kò lè fi ìdáhùn ìṣàlàyé ránṣẹ́',
      loadingQuestion: 'Ń gbé ìbéèrè…',
      other: 'Òmíràn (kọ ìdáhùn rẹ)',
      placeholder: 'Kọ ìdáhùn rẹ…',
      skip: 'Fò kọjá',
      skipped: 'Ti fò kọjá',
      continueLabel: 'Tẹ̀síwájú',
      lateAnswer: (question, choice) => `Nípa: "${question}" — ìdáhùn mi: ${choice}`,
      lateAnswerTip: 'Kọ ìdáhùn yìí gẹ́gẹ́ bí ìfiránṣẹ́ atẹ̀lé',
      lateAnswerHint: 'Ìbéèrè yìí kò dúró mọ́. Yan àṣàyàn kan láti kọ ọ́ gẹ́gẹ́ bí ìfiránṣẹ́ atẹ̀lé.'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering ekoleka — remote display yazuukidde (${reason}). GPU acceleration gikyuse okuziyiza okukyakya.`
  },
  billingBlock: {
    titleOpenamer: 'Sente za OpenAmer zaziziddwa',
    titleProvider: provider => `Sente zaziziddwa — ${provider}`,
    fallbackMessage: 'Akawunti ko tewali sente. Onga sente okwongera okukozesa.',
    openBilling: 'Ggula okulibwa',
    addCredits: 'Ongera sente',
    dismiss: 'Ggyawo'
  },
  titlebar: {
    hideSidebar: 'Yiba sidebar',
    showSidebar: 'Laga sidebar',
    search: 'Noonya',
    searchTitle: "Noonya kaseera, okulaba, n'ebikolwa",
    swapSidebarSides: 'Kyusa obuku ku sidebar',
    swapSidebarSidesTitle: "Kyusa obuku bw'ekaseera n'efayiro browser",
    hideRightSidebar: "Yiba sidebar ey'oku lwajja",
    showRightSidebar: "Laga sidebar ey'oku lwajja",
    muteHaptics: 'Ziziza haptics',
    unmuteHaptics: 'Yongera haptics',
    openSettings: 'Ggula enteekateeka',
    openStarmap: 'Ṣí graph ìrántí',
    openKeybinds: 'Àwọn ìró kíbọ́ọ̀dù',
    layoutEditor: 'Olùatúnṣe ètò',
    layoutEditorTitle: 'Olùatúnṣe ètò — ⌘-click yí ètò padà sí bí ó ṣe wà',
    minimize: 'Dín kù',
    maximize: 'Mú tóbi',
    closeWindow: 'Tì'
  },
  starmap: {
    title: 'Gráfù Ìtàn',
    subtitle: (nodes, clusters) => `Àwọn ọgbọ́n ${nodes} ní àwọn ẹ̀ka ${clusters}`,
    close: 'Tí gráfù ìtàn',
    refresh: 'Tún ṣíṣẹ́',
    memory: 'Ìtàn',
    filterAll: 'Gbogbo',
    filterUsed: 'Ti a lo',
    filterLearned: 'Ti a kọ',
    viewGraph: 'Girafi',
    loadFailed: 'Ko si le gbe girafi oran',
    loading: 'N gba…',
    emptyTitle: 'Ko si ohun ti a kọ',
    emptyDesc: 'Bi OpenAmer se da agbara ati oran fun ise re, won wa nibi.',
    share: 'Pin mapa',
    shareHint:
      'Kope koodu lati pin mapa yi, tabi fi kan si lati gba. O kan si apere, ko si oran re tabi ohun elo agbara.',
    shareTitle: 'Gba / fi mapa sinmi',
    sharePlaceholder: 'Fi koodu mapa si…',
    copy: 'Kope koodu mapa',
    copied: 'Ti a kope!',
    importMap: 'Gba mapa kan',
    importBtn: 'Gba',
    importEmpty: 'Fi koodu mapa si lati gba.',
    importSuccess: nodes => `Ti gba mapa pẹlu ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mapa ti a gba',
    resetToMine: 'Pada si mapa mi'
  },
  agents: {
    close: 'To agbegbe',
    title: 'Kan igi',
    subtitle: 'Ise agbegbe isokan fun akoko yi.',
    emptyTitle: 'Ko si agbegbe isokan',
    emptyDesc: 'Nigba ti akoko fihan ise, agbegbe omo n fi ipinnu won wa nibi.',
    running: 'N rin',
    failed: 'Ti kusi',
    done: 'Ti pari',
    streaming: 'N firanṣẹ',
    files: 'Faili',
    moreFiles: count => `+${count} faili miran`,
    delegation: index => `Ifihan ${index}`,
    workers: count => `${count} onise`,
    workersActive: count => `${count} ti n ṣe`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ti n ṣe`,
    failedCount: count => `${count} ti kusi`,
    toolsCount: count => `${count} ohun elo`,
    filesCount: count => `${count} faili`,
    updatedAgo: age => `ti tun ${age}`,
    ageNow: 'bayi',
    ageSeconds: seconds => `${seconds} emi`,
    ageMinutes: minutes => `${minutes} min emi`,
    ageHours: hours => `${hours} saawa emi`,
    ageDays: days => `${days} eezu emi`,
    durationSeconds: seconds => `${seconds} emi`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} emi`,
    tokens: value => `${value} tọ́kẹ̀nì`
  },
  webhooks: {
    search: 'Wá webhooks...',
    loading: 'Ń gbé webhooks...',
    loadFailed: 'Webhooks kò gbọdọ̀ gbé',
    subscriptions: (count: number) => `Àfíkun (${count})`,
    hint: 'Àyíká àfíkun jẹ́ hot-reload ní ìgbà tí olùgba ń ṣiṣẹ́. Àfíkun tí a ṣàlàyé yọ́sí àkúnya tí a ti wá.',
    empty: 'Kò sí àfíkun webhook ní bẹ́ẹ̀lọ́.',
    disabledTitle: 'Olùgba webhook ti ṣàlàyé',
    disabledBody:
      'Webhooks jẹ́ àpẹrẹ ọ̀nà ìbáṣepọ̀ wọn. Ṣe wọn ṣeé ṣe níbí láti gba àkúnya HTTP tí a ti wá; àkúnya ìtàn ní wulẹ́ nígbà gbogbo tí àfíkun bá ṣe ìfọkànsìn sí Telegram, Discord, Slack, tabi àkúnya míì.',
    enable: 'Ṣe webhooks ṣeé ṣe',
    enabling: 'Ń ṣeé ṣe...',
    enabled: (name: string) => `Ti ṣeé ṣe: "${name}"`,
    disabled: (name: string) => `Ti ṣàlàyé: "${name}"`,
    enableRow: 'Ṣeé ṣe',
    disableRow: 'Ṣàlàyé',
    delete: 'Pa',
    deleting: 'Ń pa...',
    deleted: 'Webhook ti pa',
    deleteTitle: 'Pa webhook',
    deleteDescPrefix: 'Yí yóò pa ',
    deleteDescSuffix: '. Kò ṣeé lè padà.',
    deleteFailed: (name: string) => `Kò ṣeé lè pa "${name}"`,
    toggleFailed: (name: string) => `Kò ṣeé lè ṣàlàyé "${name}"`,
    newSubscription: 'Àfíkun tuntun',
    restarting: 'Gateway ń padà sílẹ̀...',
    restartNeeded: 'Webhooks ti ṣeé ṣe, ṣùgbọ́n gateway gbọdọ̀ padà sílẹ̀ kí olùgba lè wá online.',
    restartGateway: 'Padà gateway sílẹ̀',
    restartingGateway: 'Ń padà sílẹ̀...',
    restartFailed: (detail: string) => `Padà gateway sílẹ̀ kò ṣeé ṣe${detail}`,
    enabledRestarting: 'Webhooks ti ṣeé ṣe; gateway ń padà sílẹ̀...',
    all: '(gbogbo)',
    deliverOnly: 'fi han níkan',
    createdTitle: 'Àfíkun ti dá',
    createdSecretHint: 'Kó ipa yìí bẹ́ẹ̀lọ́ — ó jẹ́ kí wọ́n ríi kan nikan.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Ìbànújẹ (wáyé kan)',
    done: 'Parí',
    fieldName: 'Orúkọ',
    fieldNamePlaceholder: 'àpẹẹrẹ github-push',
    fieldDescription: 'Àpẹjúwe',
    fieldDescriptionPlaceholder: 'Kíni webhook yìí ṣe (ìṣẹ́lẹ̀)',
    fieldEvents: 'Àkúnya',
    fieldEventsPlaceholder: 'pàtàkì-pàtàkì, kó bọ́ fún gbogbo',
    fieldSkills: 'Ìmọ̀',
    fieldSkillsPlaceholder: 'orúkọ ìmọ̀ pàtàkì-pàtàkì (ìṣẹ́lẹ̀)',
    fieldDeliver: 'Fí sí',
    fieldDeliverOnly: 'Fí payload nikan',
    fieldPrompt: 'Ìbáṣe',
    fieldPromptPlaceholder: 'Ìtọ́ka fún agbègbè nígbà tí webhook yìí bá ṣe ipa (ìṣẹ́lẹ̀)',
    nameRequired: 'Orúkọ yẹ kí',
    create: 'Dá',
    creating: 'Ń dá...',
    created: 'Ti dá',
    createFailed: (detail: string) => `Kò lè dá: ${detail}`,
    copy: 'Kópi',
    deliverOptions: {
      log: 'Ìwé',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ìmẹ́lì',
      github_comment: 'Àkọ́lé GitHub'
    }
  },
  artifacts: {
    search: 'Wá àkúnya...',
    refresh: 'Tún àkúnya ṣí',
    refreshing: 'Ń tún àkúnya ṣí',
    indexing: 'Índéksì àkúnya ìsìnmi àlàáfíà',
    tabAll: 'Gbogbo',
    tabImages: 'Àwọn àwòrán',
    tabFiles: 'Àwọn fáilì',
    tabLinks: 'Àwọn àbẹ́rù',
    noArtifactsTitle: 'Kò sí àkúnya tí a rí',
    noArtifactsDesc: 'Àwòrán tí a dá àti ìdáyọ̀ fáilì yóò wá níbí bí ìsìnmi ṣe dá wọn.',
    failedLoad: 'Àkúnya kò lè gbé',
    openFailed: 'Kò lè ibẹ̀rẹ̀',
    itemsImage: 'àwòrán',
    itemsLink: 'àbẹ́rù',
    itemsFile: 'fáilì',
    itemsGeneric: 'eji',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ní ${total}`,
    goToPage: (itemLabel, page) => `Lọ sí ${itemLabel} ojúewé ${page}`,
    colTitleLink: 'Àkọ́lé àlàáfíà',
    colTitleFile: 'Orúkọ',
    colTitleDefault: 'Àkọ́lé / Orúkọ',
    colLocationLink: 'URL',
    colLocationFile: 'Ọ̀nà',
    colLocationDefault: 'Àbò',
    colSession: 'Ìpinnu',
    kindImage: 'àwòrán',
    kindFile: 'fáìlì',
    kindLink: 'línkì',
    chat: 'Ìbánújẹ',
    copyUrl: 'Kópi URL',
    copyPath: 'Kópi ọ̀nà'
  },
  composer: {
    message: 'Ọ̀rọ̀',
    wakingProfile: profile => `Ń kúrò ${profile}…`,
    placeholderStarting: 'Bére OpenAmer...',
    placeholderReconnecting: 'Ń pàdà sí OpenAmer…',
    placeholderFollowUp: 'Tẹ́lẹ̀ àkúnya',
    newSessionPlaceholders: [
      'Kí ni a ń kọ?',
      'Fún OpenAmer ní iṣẹ́',
      'Kí ni lórí ọkan rẹ?',
      'Ṣàpéjúwe ohun tí o ní fẹ́',
      'Kí ni a yẹ kí a ṣe?',
      'Bẹ́ẹ̀ kí o fẹ́',
      'Bẹ́rẹ̀ ní àfikún'
    ],
    followUpPlaceholders: [
      'Tẹ́lẹ̀ àkúnya',
      'Fi àlàáfíà míi síi',
      'Tún ìbẹ̀rẹ̀ sílẹ̀',
      'Kí ni tó tó?',
      'Máa ṣíṣẹ́',
      'Tó síwájú',
      'Túnṣe tabi jẹ́wọ́'
    ],
    startVoice: 'Bẹ́rẹ̀ ìbánújẹ ọ̀rọ̀',
    queueMessage: 'Pín ọ̀rọ̀',
    steer: 'Tó ǹkan tí a ṣe lọ́wọ́lọ́wọ́',
    stop: 'Dúró',
    send: 'Tẹ́lẹ̀',
    speaking: 'Ń sọ́rọ̀',
    transcribing: 'Kó ipinnu',
    thinking: 'Ró',
    muted: 'Tì',
    listening: 'Gbọ́',
    muteMic: 'Tì míkíròfóónù',
    unmuteMic: 'Kàn míkíròfóónù sílẹ̀',
    stopListening: 'Dúró gbọ́ àti tóka',
    stopShort: 'Dúró',
    endConversation: 'Pín ìbànújẹ ọ̀rọ̀',
    endShort: 'Pín',
    stopDictation: 'Dúró kó ipinnu',
    transcribingDictation: 'Ń kó ipinnu àkóso',
    voiceDictation: 'Àkóso ọ̀rọ̀',
    speakReplies: 'Kà àdájọ́ óró dé ọ́rùn',
    stopSpeakingReplies: 'Dúró kà àdájọ́ óró dé ọ́rùn',
    lookupLoading: 'Ń wáyé…',
    lookupNoMatches: 'Kò sí àfikun.',
    lookupTry: 'Ẹ̀kọ́',
    lookupOr: 'tàbí',
    commonCommands: 'Àwọn àgbègbè àìlòra',
    hotkeys: 'Kí gùnlẹ̀',
    helpFooter: 'Fí pánèl gbogbo wáyé · bákspési fi fo',
    commandDescs: {
      '/help': 'Àkóso gbogbo àwọn àgbègbè + kí gùnlẹ̀',
      '/clear': 'Bẹrẹ̀ ìṣẹ́-ṣíṣe tuntun',
      '/resume': 'Dá ìṣẹ́-ṣíṣe àlàáfíà padà',
      '/details': 'Ṣàlàyé pátápátá àkóso ipinnu',
      '/copy': 'Kópi àyànfẹ́ tàbí ìmọ̀èlò alábàṣepò àìlokú',
      '/quit': 'Jade openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Tọ́ka fáìlì, fọ́lda, URL, git',
      'composer.slash': 'Pálẹ̀tì àgbègbè sláàshì',
      'composer.help': 'Ìrànlọ́wọ́ kíákíá yìí (fo kí ó wáyé)',
      'composer.sendNewline': 'Tóka · Shift+Enter fún ìtàn nípa',
      'composer.sendQueued': 'Tóka ìtàn àtúnṣe kékeré',
      'keybinds.openPanel': 'Gbogbo àfíkun kíbọ́dì',
      'composer.cancel': 'Pín pópọ̀vẹ̀ · kànṣèl rìn',
      'composer.history': 'Tún pópọ̀vẹ̀ / àkóso'
    },
    attachUrlTitle: 'Kún URL kàn',
    attachUrlDesc: 'OpenAmer yóò wá wé́bù àti fi han ní àfikún fún ìtàn yìí.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Han URL gbogbo, dábí ',
    attach: 'Kun',
    queued: count => `${count} Ti a bẹrẹ`,
    queuedPaused: count => `${count} Ti a bẹrẹ — dẹsi`,
    attachmentOnly: 'Ìtàn kún ẹ̀ka nikan',
    emptyTurn: 'Ìtàn bọ́',
    attachments: count => `${count} kún ẹ̀ka${count === 1 ? '' : 's'}`,
    editingInComposer: 'Àpẹrẹ ní composer',
    editingQueuedInComposer: 'Àpẹrẹ ìtàn bẹrẹ ní composer',
    queueEdit: 'Àpẹrẹ',
    queueSendNext: 'Tẹ́lẹ̀',
    queueSend: 'Fí hann',
    queueDelete: 'Parí',
    queueResume: 'Dá lórí',
    queueResumeTip: 'Dẹsi ní Stop — dá lórí fí hann ìtàn ti a bẹrẹ',
    queueStuckTitle: 'Ìtàn ti a bẹrẹ kò tán',
    queueStuckBody: 'Ìtàn bẹrẹ kan ṣe kò lè fí hann. Ó wà nínú àkọ́lé — gbìyànjú fí hann ó síwájú.',
    previewUnavailable: 'Àkọ́lé kò wà',
    previewLabel: label => `Àkọ́lé ${label}`,
    couldNotPreview: label => `Kò lè àkọ́lé ${label}`,
    removeAttachment: label => `Fífi ${label} sílẹ`,
    dictating: 'Kí ní ẹ̀kọ́',
    preparingAudio: 'Ṣèdájú ohùn',
    speakingResponse: 'Sọ àdájọ́',
    readingAloud: 'Kà ní ọ́rọ̀',
    themeSuggestions: 'Àkóso àwọn àpẹrẹ Desktop',
    noMatchingThemes: 'Kò sí àpẹrẹ tí a bá wà.',
    themeTryPre: 'Gbìyànjú ',
    themeTryPost: '.',
    attachLabel: 'Kun',
    files: 'Fáìlì…',
    folder: 'Fọ́lda…',
    images: 'Àwọn àwòrán…',
    pasteImage: 'Tẹ àwòrán',
    url: 'URL…',
    promptSnippets: 'Àkóso àwọn àkọ́lé…',
    tipPre: 'Ìmọ̀ràn: kó ',
    tipPost: ' láti kàn fáìlì ní àpẹrẹ.',
    snippetsTitle: 'Àkóso àwọn àkọ́lé',
    snippetsDesc: 'Yàn àkọ́lé àpẹrẹ kan fún composer.',
    dropFiles: 'Fífi fáìlì sílẹ láti kún',
    dropSession: 'Tẹ́lẹ̀ láti tún ìbànújẹ yìí sí',
    snippets: {
      codeReview: {
        label: 'Ìtẹ́kọ́ kọ́dù',
        description: 'Ṣàlàyé àkúnya yìí fún àtúnṣe, àpẹrẹ tí a fi sílẹ̀, àti ìtọ́kasí tí a kò rí',
        text: 'Jọwọ́ tẹ́kọ́ yìí fún àwọn àkúnya, àtúnṣe, àti ìtọ́kasí tí a kò rí'
      },
      implementationPlan: {
        label: 'Ìlànà ṣètò',
        description: 'Kọ́ àkọ́lé ìṣẹ́ níparí kọ́dù kí diff lè wà ní fókùsì',
        text: 'Jọwọ́ ṣe ìlànà ṣètò tó kànkàn níparí àtúnṣe kọ́dù'
      },
      explainThis: {
        label: 'Ṣàlàyé yìí',
        description: 'Kọ́́rí bí kọ́dù tí a yan ṣe ṣíṣe àti tún àwọn fáilì múlẹ̀ sí',
        text: 'Jọwọ́ ṣàlàyé bí yìí ṣe ṣíṣe àti hàn mí sí àwọn fáilì múlẹ̀'
      }
    },
    promptLab: {
      title: 'Ìṣàfilọ́lẹ̀ ìyẹ̀n',
      description: 'Wá, kọ́kọ́rọ̀ nípa koko, tàbí fi ìyẹ̀n tìrẹ̀ pamọ́.',
      searchPlaceholder: 'Wá ìyẹ̀n',
      saved: 'Ìyẹ̀n tí a fi pamọ́',
      savedEmpty: 'Kò sí ìyẹ̀n tí a fi pamọ́ sí i yìí',
      topicsTitle: 'Koko',
      showLess: 'Fi kúkúrú hàn',
      showMore: 'Fi púpọ̀ hàn',
      filterAll: 'Gbogbo',
      filterCore: 'OpenAmer',
      filterOwn: 'Tìrẹ̀',
      empty: 'Kò sí ìyẹ̀n tí ó bá wá',
      emptyHint: 'Yan koko mìíràn tàbí pa ìwájú rẹ̀.',
      newPrompt: 'Ìyẹ̀n tuntun',
      newPromptTitle: 'Àkọ́lé',
      newPromptBody: 'Ọ̀rọ̀ ìyẹ̀n pẹ̀lú [àwọn àyẹ̀wò]',
      savePrompt: 'Fi ìyẹ̀n pamọ́',
      cancelPrompt: 'Fagilé',
      bookmark: 'Fi àmì sí ìyẹ̀n',
      unsavePrompt: 'Yí àmì kúrọ̀',
      removePrompt: 'Pa ìyẹ̀n rẹ̀',
      suggestedByCore: 'A ṣe àbáṣẹ́ pẹ̀lú OpenAmer',
      createdByYou: 'Tí o ṣẹ̀',
      insertHint: 'títẹ̀ sí ìyẹ̀n kan ó fi sí ojú ìṣàtúnṣe',
      topics: {
        analyze: 'Ṣàyẹ̀wò',
        ask: 'Béèrè',
        assist: 'Rànwọ́',
        followUp: 'Ìtẹ̀lé',
        code: 'Kóòdù',
        create: 'Dá',
        edit: 'Ṣàtúnṣe',
        learn: 'Kọ́',
        optimize: 'Mú dára jù',
        personalize: 'Ṣe àkànṣe',
        prepare: 'Mura',
        troubleshoot: 'Yanjú ìṣòro'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Fi ìtúpalẹ̀ tí AI ṣe ìrànwọ́ wé ìtúpalẹ̀ àfọwọ́ṣe fún [purpose]: àwọn agbára, àwọn ibi tí a kò lè rí, àti ọ̀nà wo ló yẹ fún irú ọ̀ràn wo.',
          title: 'Fi AI wé ìtúpalẹ̀ àfọwọ́ṣe'
        },
        'compare-options': {
          body: 'Ṣe àkójọ àwọn àǹfààní àti àìlera [Option A] àti [Option B] fún [project] lórí àwọn ìpìlẹ̀ kan náà, kí o sì dábàá ọ̀kan pẹ̀lú ìdí.',
          title: 'Wọn àṣàyàn A àti B'
        },
        'compare-history': {
          body: 'Fi bí [projects or approaches] ṣe ṣiṣẹ́ ní [time range] wé ara wọn, kí o sì yọ àwọn ẹ̀kọ́ tí ó ṣì wúlò jáde.',
          title: 'Fi iṣẹ́ àtẹ̀yìnwá wé ara wọn'
        },
        'summarize-differences': {
          body: 'Ṣe àkópọ̀ àwọn ìyàtọ̀ pàtàkì láàrín [tool 1] àti [tool 2] fún [use case] nínú tábìlì: agbára, iye owó, ìsapá, ewu.',
          title: 'Ṣe àkópọ̀ ìyàtọ̀ àwọn irinṣẹ́'
        },
        'root-cause': {
          body: 'Ṣàyẹ̀wò [symptom] kí o sì ya ìdí pàtàkì sọ́tọ̀ kúrò nínú ipa ẹ̀gbẹ́. Fún àrófín kọ̀ọ̀kan, dárúkọ ìdánwò tí yóò fi í hàn pé kò tọ́.',
          title: 'Ya ìdí sọ́tọ̀ kúrò nínú àmì'
        },
        'measure-claim': {
          body: 'Ìdánilójú mi ni [claim]. Ṣàlàyé ìwọ̀n gbáà tí yóò fi í hàn pé ó tọ́ tàbí pé kò tọ́, lẹ́yìn náà ṣe é kí o sì ròyìn nọ́mbà náà.',
          title: 'Sọ ìdánilójú di ìwọ̀n'
        },
        'clarify-scope': {
          body: 'Kí o tó ṣe [task], béèrè àwọn ìbéèrè márùn-ún tí àwọn ìdáhùn wọn yóò yí àpẹẹrẹ padà jùlọ.',
          title: 'Ṣàlàyé kí o tó kọ́'
        },
        'challenge-assumptions': {
          body: 'Jẹ́gbo gbogbo ìgbéyèlé tí ètàn yí dá lórí [area]. Tọ́ka èyí tí a fọwọ́sí dájú àti èyí tí à ń ṣe àmì.',
          title: 'Fi ìgbéyèlé ìpamọ́ kúkúrú'
        },
        'whats-missing': {
          body: 'Kini tí ó fẹ́ níbí yí láti pe [goal] pé? Tọ́ka àwọn àìṣe àti àwọn ìdánwòlé, ìwé ati àwọn ìṣàlàyé àṣìṣe níta ọ̀kọ̀ọ̀kan.',
          title: 'Kini tí ó kù sí i'
        },
        'decision-record': {
          body: 'Kọ ìsọ ẹ̀tàn kúkúrú fún [decision]: ìtọ́sọ́nà, àwọn àṣàyẹ̀wò tí a gbà̀gbà, àṣàyẹ̀wò, àwọn ìtọ́pa, àti ohun tí yóò mú padà.',
          title: 'Kọ ìsọ ẹ̀tàn'
        },
        'second-opinion': {
          body: 'Gbé ìwà ẹ̀tàn ìgbàyẹ̀ jẹ́ òṣìṣẹ́fúnni àti àyẹ̀wò [plan or code]. Ibi tí o bó ṣe àlàáṣe nígbà àkọ́kọ́, àti ohun tí ó ṣe ìrọ̀rùn jùlọ lórí?',
          title: 'Gba ìmọ̀ lẹ́ẹ̀kansí'
        },
        'plan-my-day': {
          body: 'Tópa ìṣẹ́ tí ó ṣẹ́ ṣíṣẹ́ nínú ètàn yí nípa ìtọ́pa, kí o sì yàn àwọn ọ̀kan mẹ́ta tí emi kò gbọ́ ọjọ́ ìwọ, pẹ̀lú ìdí àlàáṣe fún ọ̀kọ̀ọ̀kan.',
          title: 'Ṣètò ìwọ̀ ọjọ́'
        },
        'summarize-thread': {
          body: 'Ṣumárí ìjíròrò yí: àwọn ẹ̀tàn tí a ṣe, àwọn ìbéèrè tí ó ṣẹ́ ṣíṣẹ́, àti ohun tí yóò ṣẹ̀lẹ̀. Rí ó wà nísàlẹ̀ ọ̀rọ̀ 150.',
          title: 'Ṣumárí ìlà yí'
        },
        'draft-reply': {
          body: 'Kọ ìdáhùn sí [message] ní ọ̀rọ̀ mi: kúkúrú, òsun rẹ̀, kò sí àfikún. Tọ́ka ọ̀kan tí mo kò tíì gba lọ́wọ́ wọn.',
          title: 'Kọ ìdáhùn kúkúrú'
        },
        checklist: {
          body: 'Yí [goal] padà sí ìtòjú ìṣàyẹ̀wò tí a tẹ̀lé pẹ̀lú ìgbéyèlé ìfẹ̀rí fún ọ̀kọ̀ọ̀kan, nítorí kò sí ohun tí a lè mà ṣe pé ó ti parí láìsí ìdánwòlé.',
          title: 'Yí èyí padà sí ìtòjú ìṣàyẹ̀wò'
        },
        'meeting-notes': {
          body: 'Yí àwọn àkíyèsí yí padà sí àwọn ìṣẹ́ ìṣàyẹ̀wò pẹ̀lú ẹni tó ní àti ìgbà ìtọ́pa, kí o sì tọ́ka ohun tí ó kù tí a kò tíì pinnu.',
          title: 'Àwọn àkíyèsí sí àwọn ìṣẹ́'
        },
        'resume-work': {
          body: 'Kà ìwà lọ́wọ́lọ́wọ́ ti ètàn yí, kí o sì sọ fún mi ní kedere ibi tí a dúró, ohun tí a fọwọ́sí dájú, àti ìgbà ìtọ́pa kan.',
          title: 'Tẹ̀síwájú ibi tí a dúró'
        },
        'find-open-todos': {
          body: 'Wá ètàn yí fún TODO, FIXME àti àwọn ọ̀nà kóòdù tí ó parí àbẹ́, kí o sì toọ́ wọn nípa ewu tí wọn yóò ní ìwọ́ láìsí ìṣàyẹ̀wò.',
          title: 'Wá àwọn ìparí tí ó ṣẹ́ ṣíṣẹ́'
        },
        'recap-session': {
          body: 'Tún ìjíròrò ìgbà ẹ̀yìn lórí [topic] ní àkíyèsí: ohun tí ó yípadà lórí disiki, ohun tí a sùgbọ́n nìkan, àti ohun tí ó kù tí ó nílò ìdánwòlé.',
          title: 'Tún ìjíròrò ìgbà ẹ̀yìn ní àkíyèsí'
        },
        'catch-up-changes': {
          body: 'Fi ìwà àyípadà tí ó ṣẹ́ nínú ìsọ ayé yí láti [date or commit] hàn fún mi, kí o sì ya àwọn àyípadà ìhùwàsí sọ́tọ̀ àti àwọn àtúnṣe kóòdù àti ìfọ́n níta ọ̀kọ̀ọ̀kan.',
          title: 'Tẹle awọn iyipada'
        },
        'restore-context': {
          body: 'Tún context mi ṣe fun [task] lati repo ati awọn akọsilẹ: ohun ti o n ṣe, bi wọn ṣe n ṣe ayẹwo rẹ, ati nibi ti o nigbagbogbo ti n ba jẹ.',
          title: 'Mu context mi pada'
        },
        'code-review': {
          body: 'Yẹ iyipada lọwọlọwọ wo fun awọn asisoro, awọn ọna ti a gbàgbé, ati awọn ayẹwo ti o kù. Jabo awọn ohun ti o ri gẹgẹbi ipele egbin, pẹlu faili ati laini.',
          title: 'Ayẹwo koodu'
        },
        'implementation-plan': {
          body: 'Kọ etilẹyìn imuse kukuru ki o to fọwọkan koodu: awọn faili, eto awọn iyipada, awọn ewu, ati bi a ṣe n ṣii iṣẹyẹwo fun gbogbo igbesẹ.',
          title: 'Etilẹyìn imuse'
        },
        'explain-this': {
          body: 'Ṣalaye bi eyi ṣe n ṣiṣẹ ki o si tọ mi si awọn faili pataki: oko-isun, isun-data, ati apakan ti koi ṣe kedere.',
          title: 'Ṣalaye koodu yii'
        },
        'write-tests': {
          body: 'Kọ awọn ayẹwo ti iyipada yii n ṣe ami, pẹlu eyi ti o n kù ki a to ṣe atunṣe. Sise wọn ki o si fi esi han.',
          title: 'Kọ awọn ayẹwo ti o kù'
        },
        'find-bug': {
          body: 'Wa idi ti [symptom] fi n ṣẹlẹ. Gbe imọran kan lẹkan naa, pari tabi paa rẹ pẹlu iwọn, lẹhinna ki o tun koodu ṣe.',
          title: 'Wa asisoro'
        },
        'tighten-diff': {
          body: 'Dinku iyipada yii si diff kekere julọ ti o yanju iṣoro naa. Tò ohun ti o yoo fi silẹ ati idi.',
          title: 'Mu ki diff naa kekere'
        },
        'scaffold-feature': {
          body: 'Ṣẹda ipilẹ [feature] lati ibẹrẹ de opin: model data, oko-isun, awọn ayẹwo ati awọn iwe itọsọna. Sọ orukọ gbogbo faili ti o ṣẹda.',
          title: 'Ṣẹda ipilẹ feature'
        },
        'write-readme': {
          body: 'Kọ README fun iṣẹ yii: ohun ti o n ṣe, bi a ṣe n ṣiṣẹ rẹ, bi a ṣe n ṣii iṣẹyẹwo pe o n ṣiṣẹ, ati awọn alafo ti a mọ.',
          title: 'Kọ README'
        },
        'api-endpoint': {
          body: 'Fi endpoint kun fun [resource]: route, idaniloju, awọn ọna asisoro ati ayẹwo kan fun gbogbo ọna. Tẹle awọn eto ti o wa.',
          title: 'Fi endpoint kun'
        },
        'ui-component': {
          body: 'Kọ [component] pẹlu awọn ohun elo ti o wa: awọn ipo fun loading, asan, asisoro ati funnu, pẹlu irisiri keyboard.',
          title: 'Kọ UI component'
        },
        'sample-data': {
          body: 'Ṣẹda data apẹẹre gidi fun [entity]: 20 rows ti o n han awọn ọna ti UI gbọdọ le farada.',
          title: 'Ṣẹda data apẹẹre'
        },
        'rename-across': {
          body: 'Yipada orukọ [old name] si [new name] ni gbogbo ibi ti a lo, pẹlu idanwo, iwe, ati iṣeto. Fi atokọ han ṣaaju atunṣe.',
          title: 'Yipada orukọ ni gbogbo koodu'
        },
        'extract-function': {
          body: 'Yọ [block] sinu iṣẹ ti a npè ni, pẹlu idanwo. Pa ihuwasi mọ́ra, sọ idi ti orukọ naa tọ.',
          title: 'Yọ iṣẹ kan'
        },
        'migrate-api': {
          body: 'Gbe [call site] lọ si [new API]. Jẹ́ ki a ṣe atokọ gbogbo iyatọ ihuwasi, ki a si bo kọọkan pẹlu idanwo.',
          title: 'Gbe lọ si API tuntun'
        },
        'update-deps': {
          body: 'Ṣe imudojuiwọn [dependency] si ẹya tuntun to baamu, ṣiṣe awọn ayẹwo, ki o si ṣe ijabọ ohun ti fọ pẹlu iyatọ ti o ṣatunṣe.',
          title: 'Ṣe imudojuiwọn awọn adirẹsi'
        },
        'format-pass': {
          body: 'Ṣiṣe onigbọwọ lori [path] gẹgẹ bi iforukọsilẹ aladani ki ayipada gidi to nbọ le ka. Fi ẹri pe iyatọ jẹ onigbọwọ nikan.',
          title: 'Igbesẹ onigbọwọ nikan'
        },
        'tour-codebase': {
          body: 'Fihan mi irin-ajo kika ti koodu yii: awọn faili marun ti o ṣalaye pupọ julọ, ni aṣẹ to tọ, pẹlu gbolohun kan kọọkan.',
          title: 'Ṣe irin-ajo koodu'
        },
        'teach-concept': {
          body: 'Kọ mi [concept] lati ohun ti mo mọ tẹlẹ nipa [related thing], pẹlu apẹẹrẹ kan ti a ṣe, ati ikọlu kan.',
          title: 'Kọ mi imọran'
        },
        'trace-dataflow': {
          body: 'Tẹle [value] lati ibiti o wọle si eto si ibiti a fipamọ ati ṣe afihan. Sọ orukọ kọọkan nipasẹ faili ati iṣẹ.',
          title: 'Tẹle ṣiṣan data'
        },
        'quiz-me': {
          body: 'Ṣe idanwo mi lori [topic] pẹlu awọn ibeere marun ti o nira sii, lẹhinna ṣalaye awọn ti emi ko dahun.',
          title: 'Ṣe idanwo mi'
        },
        'reading-list': {
          body: 'Fihan mi atokọ kika kukuru lori [topic]: awọn orisun akọkọ ni akọkọ, fun kọọkan kini o dahun ati kini ko dahun.',
          title: 'Ṣẹda atokọ kika'
        },
        'profile-hotpath': {
          body: 'Ṣe profaili [path or function] ki o si darukọ awọn idiyele mẹta ti o ga julọ pẹlu awọn nọmba. Ma ṣe ayipada ohunkohun titi a o ṣe iwọn lẹẹkansi.',
          title: 'Ṣe profaili ọna gbigbona'
        },
        'reduce-tokens': {
          body: 'Din iye owo token ti [prompt or request] silẹ ni idaji lai padanu awọn apakan ti o yipada idahun. Fihan ṣaaju ati lẹhin.',
          title: 'Din iye owo token'
        },
        'cache-plan': {
          body: 'Ṣe apẹrẹ kaṣe fun [call]: bọtini, iparun, ewu idaduro, ati idanwo ti o fihan pe kika ti o ti parí ko le ṣẹlẹ.',
          title: 'Fi ìpamọ́ kóòkọ́ kún un'
        },
        'query-tuning': {
          body: 'Jẹ́ [query] kí ó sọ̀rù, kí o sì fi ètò náà hàn nípaa àti lẹ́yìn. Bí ètò náà kò bá yípadé, sọ ọ́ sì dúró.',
          title: 'Ṣàtúnṣe ìbéèrè náà'
        },
        'bundle-size': {
          body: 'Ṣàlàyé ohun tí ó mú [bundle] gbinú sí i ní [size], kí o sì yí i kúrò láìsí àyípadé ìhùwàsí. Fọwọ́sí ìyí iwọ̀n náà.',
          title: 'Kékeré ìwọ̀n [bundle] náà'
        },
        'set-tone': {
          body: 'Láti báyìí ṣe àdá ní [tone, e.g. blunt and short]. Máa fi kóòdù àti ìfìrì ní Gẹ̀ẹ́sì.',
          title: 'Ṣètò ọ̀nà ìdáhùn'
        },
        'set-format': {
          body: 'Dá àbá àtúnṣe pẹ̀lú ìlàmarkì, lẹ́yìn náà kí o sì fi ààyè mẹ́ta tàbí kí ó dù. Kò sí ìsàlẹ̀, kò sí àkójọ ní ìparí.',
          title: 'Ṣètò fọ́rmàt ìdáhùn'
        },
        'define-boundaries': {
          body: 'Rántí àwọn ètò wọ̀nyí fún iṣẹ́ yìí: ní gbogbo ìgbà [do this], kí ó má ṣe [do that]. Ṣe àwọn wọ̀nyí láìsí wí kí a béèrè lẹ́ẹ̀kansí.',
          title: 'Ṣàlàyé ohun tí a ṣe àti ohun tí a kò ṣe'
        },
        'remember-context': {
          body: 'Fi èyí pamọ́ gẹ́gẹ́ bí ìtọ́sọ́nà tó tùró: [fact]. Lo àwọn ìjókòó tì í wà lẹ́yìn láìsí wí kí a béèrè.',
          title: 'Rántí ìtọ́sọ́nà yìí'
        },
        'explain-my-style': {
          body: 'Ka àwọn ìránṣẹ́ mi tí ó kẹ́yìn, kí o sì ṣàlàyé ọ̀nà ìṣẹ́ mi ní àkójọ márùn-ún, lẹ́yìn náà sọ fún mi ohun tí o gbọ́dọ̀ yípadé láti bá mu pẹ̀lú rẹ̀.',
          title: 'Ka ọ̀nà ìṣẹ́ mi'
        },
        'release-checklist': {
          body: 'Kọ àkójọ ìtàn ìṣe fún [version]: ohun tí a fọwọ́sí, ohun tí a fi tẹ̀, ohun tí a kékọ̀, àti ìdá ẹ̀yà ìpadà.',
          title: 'Àkójọ ìtàn ìṣe'
        },
        'migration-plan': {
          body: 'Kọ ètò ìgbéyè fún [change]: ètò àwọn àtúnṣe, ohun tí ó lè ṣe ẹ́jì láìsí ìṣekúṣe, àti bí a ṣe fọwọ́sí ìpele kọ̀ọ̀kan.',
          title: 'Ètò ìgbéyè'
        },
        'test-plan': {
          body: 'Kọ ètò ìdánwò fún [feature]: àwọn àpò tí ó ṣe pàtàkì, ìdánwò kan kọ̀ọ̀kan, àti èyí tí o bá kọ̀kọ́.',
          title: 'Ètò ìdánwò'
        },
        'risk-register': {
          body: 'Kọ àwọn ewu [plan] pẹ̀lú ìyíí ṣẹ́lẹ̀, ìyíí àyù, àti ìtọ́ni ìkẹ́kẹ̀ ó sọ̀rù fún kọ̀ọ̀kan.',
          title: 'Àkójọ ewu'
        },
        'rollback-plan': {
          body: 'Kọ ètò ìpadà fún [change]: àwọn àtúnṣe padà ní gbogbo, àwọn dátà tí a gbọ́dọ̀ dá, àti bí a ṣe fọwọ́sí ìpadà ṣe.',
          title: 'Ètò ìpadà'
        },
        'debug-repro': {
          body: 'Ṣe ẹ̀dà tó kéré jùlọ ti [bug] kí o sì fi hàn pé ó ń kùnà. Kò sí àtúnṣe kí ẹ̀dà náà tó dájú.',
          title: 'Ṣe ẹ̀dà'
        },
        'read-stacktrace': {
          body: 'Ka ìtọ́lé ìṣàn yìí, dárúkọ férémù àkọ́kọ́ tí ó jẹ́ tiwa, kí o sì sọ ipò tí kóòdù wà ní àkókò yẹn.',
          title: 'Ka ìtọ́lé ìṣàn'
        },
        'flaky-test': {
          body: 'Wá ìdí tí [test] fi ń ṣe àìdúróṣinṣin: ṣé àkókò, ipò àjọpín tàbí àyíká ni? Sọ ẹ̀rí náà, kí o sì tún ìdí náà ṣe.',
          title: 'Mú ìdánwò àìdúróṣinṣin bá ọ̀rọ̀'
        },
        'env-diff': {
          body: 'Fi àyíká tí [thing] ń ṣiṣẹ́ wé èyí tí ó ń kùnà: àwọn ẹ̀dà, àwọn ọ̀nà, àwọn àyíká oníyipada, àwọn ẹ̀tọ́.',
          title: 'Fi àwọn àyíká wé'
        },
        'recover-state': {
          body: 'Ipò yìí ti bajẹ́: [symptom]. Wádìí ohun tí ó ṣì wà ní àìfarapa, ṣe àpamọ́ rẹ̀, kí o sì tún ṣe pẹ̀lú ìgbésẹ̀ kan tí a lè rí dájú ní ọ̀kan-ọ̀kan.',
          title: 'Gba ipò tí ó bajẹ́ padà'
        }
      }
    }
  },
  modelPicker: {
    title: 'Yí model padà',
    current: 'tí ó wà lọ́wọ́:',
    unknown: '(aìnímọ̀)',
    search: 'Ṣáà àwọn apèsò ati àwòrán...',
    noModels: 'Kò sí àwòrán kankan tí a rí.',
    addProvider: 'Fi apèsò kún',
    loadFailed: 'A kò le gba àwòrán wọ̀nyí',
    noAuthenticatedProviders: 'Kò sí apèsò tí a fi ìdánimọ̀ mú.',
    pro: 'Àgbà',
    proNeedsSubscription: 'Àwòrán Pro nílò owó OpenAmer subscription.',
    free: 'Ọ̀fẹ́',
    freeTier: 'Ipele ọ̀fẹ́',
    priceTitle: 'Iye owó Input / Output fún mílíọ̀nù tokens',
    wasPrice: 'jẹ́'
  },
  modelVisibility: {
    title: 'Àwọn modẹ́ẹ̀lì',
    search: 'Wá àwòrán',
    noAuthenticatedProviders: 'Kò sí apèsò tí a fi ìdánimọ̀ mú.',
    addProvider: 'Fi apèsò kún…'
  },
  shell: {
    windowControls: 'Àwọn ìkápò fún fèré',
    paneControls: 'Àwọn ìkápò fún pane',
    appControls: 'Àwọn ìkápò fún app',
    modelMenu: {
      search: 'Wá àwòrán',
      noModels: 'Kò sí àwòrán kankan tí a rí',
      editModels: 'Ṣàtúnṣe Àwòrán…',
      refreshModels: 'Sọ Àwòrán Di Tuntun',
      fast: 'Yá'
    },
    modelOptions: {
      noOptions: 'Kò sí àwọn àyànmọ́ fún àwòrán yìí',
      options: 'Àwọn àṣàyàn',
      thinking: 'Ìrònú',
      fast: 'Yá',
      effort: 'Ìsapá',
      minimal: 'Kékeré jù',
      low: 'Ẹrẹ̀',
      medium: 'Àárín',
      high: 'Ga',
      xhigh: 'Ga Jù',
      max: 'Tó pọ̀ jù',
      ultra: 'Lágbára jù',
      updateFailed: 'Ìfúnnú ìyípadà àyànmọ́ àwòrán',
      fastFailed: 'Ìfúnnú ìyípadà ìlàná yíyá'
    },
    gatewayMenu: {
      gateway: 'Ẹnubodè',
      connected: 'So pọ̀',
      connecting: 'Ń so pọ̀',
      offline: 'Àìsopọ̀',
      inferenceReady: 'Ìròyìn inference ti ṣe tán',
      inferenceNotReady: 'Ìròyìn inference kò tíì ṣe tán',
      checkingInference: 'Ń yẹ ìròyìn inference wò',
      disconnected: 'Kò so pọ̀',
      openSystem: 'Ṣí panẹlì ètò',
      connection: label => `Ìsopọ̀: ${label}`,
      recentActivity: 'Ìgbéga sẹ́yìn',
      viewAllLogs: 'Wo gbogbo logs →',
      messagingPlatforms: 'Àwọn pẹpé ìfiránṣẹ́'
    },
    approvalMode: {
      title: 'Ìlàná ìfọwọ́sí',
      ariaLabel: mode => `Ìlàná ìfọwọ́sí: ${mode}`,
      manual: 'Afọwọ́ṣe',
      manualDescription: 'Béèrè kí o tó ṣe àwọn ohun tí ó nílò ìfọwọ́sí',
      smart: 'Ọlọ́gbọ́n',
      smartDescription: 'Ṣe àyẹ̀wò àwọn ìgbésẹ̀ nípa ara rẹ̀, kí o sì béèrè nígbà tí ó bá jẹ́ dandan',
      off: 'Kò ṣiṣẹ́',
      offDescription: 'Ṣiṣẹ́ láìsí ìbéèrè fún ìfọwọ́sí'
    },
    statusbar: {
      unknown: 'aìnímọ̀',
      restart: 'bẹ̀rẹ̀ sí',
      update: 'ṣàtúnṣe',
      updateInProgress: 'Ìṣàtúnṣe ń lọ',
      commitsBehind: (count, branch) => `${count} ìfisílẹ̀${count === 1 ? '' : 's'} lẹ́yìn ${branch}`,
      desktopVersion: version => `OpenAmer Tábílì v${version}`,
      backendVersion: version => `Ẹ̀yìn v${version}`,
      clientLabel: version => `Alábàáṣepọ̀ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Làìsí: ${host}`,
      connectionCloud: host => `Àwọsánmà: ${host}`,
      connectionCloudTooltip: host => `So pọ̀ mọ́ OpenAmer Cloud ní ${host} · tẹ láti tọ́jú`,
      connectionSshTooltip: host => `So pọ̀ nípasẹ̀ SSH sí ${host} · tẹ láti tọ́jú`,
      connectionRemoteTooltip: host => `So pọ̀ mọ́ remote backend ${host} · tẹ láti tọ́jú`,
      backendLabel: version => `ẹ̀yìn v${version}`,
      commit: sha => `ìfọwọ́sí ${sha}`,
      branch: branch => `ẹ̀ka ${branch}`,
      closeCommandCenter: 'Tì Ilé Àṣẹ',
      openCommandCenter: 'Ṣí Ilé Àṣẹ',
      showTerminal: 'Fi ibùdó hàn',
      hideTerminal: 'Fi ibùdó pamọ́',
      gateway: 'Ẹnubodè',
      gatewayReady: 'Ṣetán',
      gatewayNeedsSetup: 'Nílò ìṣètò',
      gatewayChecking: 'Ń ṣàyẹ̀wò',
      gatewayConnecting: 'nilo asopọ',
      gatewayOffline: 'pa asopọ',
      gatewayRestarting: 'nilo atunse…',
      gatewayTitle: 'Ipo gateway itumọ OpenAmer',
      agents: 'Àwọn aṣojú',
      closeAgents: 'Pa aṣoju',
      openAgents: 'Ṣii aṣoju',
      subagents: count => `${count} aṣojú abẹ́lẹ̀${count === 1 ? '' : 's'}`,
      failed: count => `${count} kùnà`,
      running: count => `${count} ń ṣiṣẹ́`,
      cron: 'Ìṣètò àkókò',
      openCron: 'Ṣii iṣẹ cron',
      webhooks: 'Àwọn webhook',
      openWebhooks: 'Ṣí àwọn webhook',
      starmap: 'Girafu Ìrántí',
      openStarmap: 'Ṣí girafu ìrántí',
      turnRunning: 'Ń ṣiṣẹ́',
      currentTurnElapsed: 'Àkókò ìyí ti kọjá',
      contextUsage: 'Lílo àyíká',
      contextUsagePanel: {
        categories: {
          conversation: 'Ìjíròrò',
          mcp: 'MCP',
          memory: 'Ìrántí',
          rules: 'Àwọn òfin',
          skills: 'Àwọn ọgbọ́n',
          subagent_definitions: 'Awọn itumọ subagent',
          system_prompt: 'Ibeere eto',
          tool_definitions: 'Awọn itumọ irinṣẹ'
        },
        empty: 'Ko si data ọrọ-ọrọ sibẹ',
        loading: 'Nilo pinpin…',
        percentFull: percent => `${percent}% kún`,
        title: 'Ilo ọrọ-ọrọ',
        tokenSummary: (used, max) => `${used} / ${max} àwọn tọ́kẹ̀nì`
      },
      openContextUsage: 'Ṣii pinpin lilo ọrọ-ọrọ',
      session: 'Ìsopọ̀',
      runtimeSessionElapsed: 'Akoko akoko ṣiṣe ti kọja',
      yoloOn: 'YOLO lori — gbigba aṣẹ ewu laifọwọyi. Tẹ lati pa. Shift+tẹ yipada lori gbogbo.',
      yoloOff: 'YOLO pa — tẹ lati gba aṣẹ ewu laifọwọyi. Shift+tẹ yipada lori gbogbo.',
      modelNone: 'kò sí',
      noModel: 'kò sí awoṣe',
      switchModel: 'Yipada awoṣe',
      openModelPicker: 'Ṣii aṣayan awoṣe',
      modelPinned: 'ti o fi mọ́; awọn ibaraẹnisọrọ tuntun lo eyi dipo aiyipada Eto',
      modelTitle: (provider, model) => `Awoṣe · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  zones: {
    showHeader: 'Fi akọ́lé hàn',
    hideHeader: 'Tọju akọ́lé',
    minimize: 'Dín kù',
    restore: 'Mú padà',
    closeRunningTitle: 'Pa táàbù tó ṣì ń ṣiṣẹ́ mọ́?',
    closeRunningBody:
      'Ìjíròrò yìí ṣì ń ṣiṣẹ́ (tàbí ó ń dúró de ìdáhùn rẹ). Títì táàbù náà yóò fi pamọ́ — ìpàdé náà yóò pa ìlọsíwájú rẹ̀ mọ́, o sì lè tún ṣí i láti ẹ̀gbẹ́ ẹgbẹ́.',
    closeRunningConfirm: 'Pa taabu',
    closeOthers: 'Pa àwọn yòókù',
    closeToRight: 'Pa àwọn ọ̀tún',
    closeAll: 'Pa gbogbo',
    newSessionTab: 'Taabu ìpàdé tuntun',
    split: dir => `Pin ${dir}`,
    move: dir => `Gbé ${dir}`,
    dirUp: 'Sókè',
    dirDown: 'Sílẹ̀',
    dirLeft: 'Sósì',
    dirRight: 'Sọ́tún',
    pluginDisabled: pluginId => `Àfikún "${pluginId}" kò ṣiṣẹ́`,
    pluginDisabledBody: 'Tún un ṣiṣẹ́ ní Ètò → Àwọn àfikún láti dá pánẹ́lì padà.',
    missingPane: paneId => `pánẹ́lì tí ó sọnù: ${paneId}`,
    editTitle: 'Àwọn ìtòlẹ́sẹẹsẹ',
    editHint: 'Yan ìtòlẹ́sẹẹsẹ kan, tàbí fa àwọn pánẹ́lì láàárín àwọn agbègbè. Tẹ-ọ̀tún lórí agbègbè kan láti pín.',
    reset: 'Tún ṣètò',
    templates: 'Àwọn àpẹẹrẹ',
    custom: 'Àdáni',
    newGridLayout: 'Ìtòlẹ́sẹẹsẹ grídì tuntun',
    saveCurrentAs: 'Fi ìṣètò lọ́wọ́lọ́wọ́ pamọ́ gẹ́gẹ́ bí àpẹẹrẹ',
    nameLayoutPlaceholder: 'Fún ìtòlẹ́sẹẹsẹ yìí ní orúkọ…',
    deletePreset: name => `Paarẹ́ ${name}`,
    zoneEditorTitle: 'Olùṣàtúnṣe agbègbè',
    editorHintPre: 'tẹ lati pin · ',
    editorHintPost: 'yipada laini · fa kọja awọn agbegbe lati darapọ · fa awọn igun ti a pin lati yi iwọn',
    templateColumns: 'Ọwọn',
    templateRows: 'Ila',
    templateGrid: 'Àkójọ',
    templatePriority: 'Iṣọkan',
    zoneTag: index => `aago ${index}`,
    mergeZones: count => `Darapọ ${count} aago`,
    customZoneName: count => `Aṣa ${count}-aago`,
    layoutNamePlaceholder: fallback => `Orukọ àtòjọ (${fallback})`,
    saveApply: 'Fipamọ & lo',
    notExpressible: 'ìtòjọ yìí ń ṣọ̀kan (pinwheel) — kò lè ṣàfihàn gẹ́gẹ́ bí ìpín àkúnya tó wà lórí',
    zoneCount: count => `Agbègbè ${count}`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway kò so mọ́',
    sudoSendFailed: 'Kò lè ránṣẹ́ ọrọìwọlé sudo',
    secretSendFailed: 'Kò lè ránṣẹ́ ìkọ̀kọ́',
    sudoTitle: 'Ọrọìwọlé alákóso',
    sudoDesc: 'OpenAmer nilo ọrọìwọlé sudo rẹ̀ láti ṣiṣẹ́ àṣẹ tó ní àṣẹ. A ránṣẹ́ sílẹ̀ sí aṣoju agbegbe rẹ̀ nikan.',
    sudoPlaceholder: 'ọ̀rọ̀ ìpamọ́ sudo',
    secretTitle: 'Àṣírí pọn dandan',
    secretDesc: 'OpenAmer nílò ẹ̀rí láti tẹ̀síwájú.',
    secretPlaceholder: 'iye àṣírí'
  },
  desktop: {
    audioReadFailed: 'Kò le kà ohun afetigbọ́ tí a gbà sílẹ̀',
    sessionUnavailable: 'Ìpàdé kò wà',
    createSessionFailed: 'Kò le ṣẹ̀dá ìpàdé tuntun',
    promptFailed: 'Ìtọ́ni kùnà',
    providerCredentialRequired: 'Ṣàfikún ẹ̀rí olùpèsè kí o tó fi ìfiránṣẹ́ àkọ́kọ́ rẹ ránṣẹ́.',
    emptySlashCommand: 'àṣẹ slash òfìfo',
    desktopCommands: 'Àwọn àṣẹ ojú-iṣẹ́',
    skillCommandsAvailable: count => `${count} àwọn àṣẹ ọ̀gbọ́n wà.`,
    warningLine: message => `ìkíyè: ${message}`,
    yoloArmed: 'YOLO ti yẹ̀ kún un ìjíròrò yìí',
    yoloOff: 'YOLO títì',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} fún ìyàsẹ́ yìí`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kò lè yí YOLO sí i tà',
    profileStatus: current =>
      `Àkọ́lẹ́: ${current}. Lo /profile <name> tàbí àṣàyàwò "Ìyàsẹ́ tuntun" láti bẹ̀rẹ̀ ìjíròrò pẹ̀lú àkọ́lẹ́ mìíràn.`,
    unknownProfile: 'Àkọ́lẹ́ àmọ̀',
    noProfileNamed: (target, available) => `Kò sí àkọ́lẹ́ tí a sún ní "${target}". Wà: ${available}`,
    newChatsProfile: name => `Ìjíròrò tuntun yóò lo àkọ́lẹ́ ${name}.`,
    setProfileFailed: 'Kò lè ṣètò àkọ́lẹ́',
    sttDisabled: 'Ìyí ọ̀rọ̀ sí ìwé ti jẹ́ ìákíyè nínú ètò.',
    stopFailed: 'Ìdúró kùnà',
    regenerateFailed: 'Tún ṣe kùnà',
    editFailed: 'Ṣíṣàtúnṣe kùnà',
    resumeFailed: 'Ìtẹ̀síwájú kùnà',
    resumeStrandedTitle: 'A kò lè gbé ìpàdé yìí wọlé',
    resumeStrandedBody:
      'Ìsopọ̀ sí ìpàdé yìí kùnà, àwọn àtúngbìyànjú aládàáṣe sì ti jáwọ́. Ṣàyẹ̀wò pé ẹnu-ọ̀nà ń ṣiṣẹ́, kí o sì tún gbìyànjú.',
    resumeRetry: 'Tún gbìyànjú',
    nothingToBranch: 'Kò sí ohun láti ṣe ẹ̀ka',
    branchNeedsChat: 'Bẹ̀rẹ̀ tàbí tẹ̀síwájú ìjíròrò kí o tó ṣe ẹ̀ka.',
    sessionBusy: 'Ìpàdé ń dí',
    branchStopCurrent: 'Dúró ìyí lọ́wọ́lọ́wọ́ kí o tó ṣe ẹ̀ka ìjíròrò yìí.',
    branchNoText: 'Ìfiránṣẹ́ yìí kò ní ọ̀rọ̀ láti ṣe ẹ̀ka.',
    branchTitle: n => `Àkọ́kọ́: Ẹ̀ká #${n}`,
    branchFailed: 'Ẹ̀ká kùnà',
    deleteFailed: 'Pípaarẹ́ kùnà',
    archived: 'Ti pamọ́',
    archiveFailed: 'Pípamọ́ kùnà',
    cwdChangeFailed: 'Ìyípadà àkójọpọ̀ iṣẹ́ kùnà',
    cwdStagedTitle: 'A ti gbé àkójọpọ̀ iṣẹ́ sí ìpele',
    cwdStagedMessage: 'Tún ẹ̀yìn tabili ṣe àtúnbẹ̀rẹ̀ láti fi àwọn ìyípadà cwd sílò sí ìpàdé tí ń ṣiṣẹ́ yìí.',
    modelSwitchFailed: 'Ìyípadà àwòṣe kùnà',
    sessionExported: 'A ti gbé ìpàdé jáde',
    sessionExportFailed: 'Kò lè gbé ìpàdé jáde',
    imageSaved: 'A ti fi àwòrán pamọ́',
    downloadStarted: 'Ìgbàsílẹ̀ ti bẹ̀rẹ̀',
    restartToUseSaveImage: 'Tún OpenAmer Desktop bẹ̀rẹ̀ láti lo Fipamọ́ Àwòrán.',
    restartToSaveImages: 'Tún OpenAmer Desktop bẹ̀rẹ̀ láti fipamọ́ àwọn àwòrán',
    imageDownloadFailed: 'Ìgbàsílẹ̀ àwòrán kùnà',
    openImage: 'Ṣí àwòrán',
    downloadImage: 'Gbà àwòrán sílẹ̀',
    savingImage: 'Ń fipamọ́ àwòrán',
    imagePreviewFailed: 'Ìfihàn àwòrán kùnà',
    imageAttach: 'Sọ àwòrán mọ́',
    imageWriteFailed: 'Kùnà láti kọ àwòrán sínú disiki.',
    imageAttachFailed: 'Sísọ àwòrán mọ́ kùnà',
    attachImages: 'Sọ àwọn àwòrán mọ́',
    clipboard: 'Pátákó ẹ̀dà',
    noClipboardImage: 'Kò sí àwòrán nínú pátákó ẹ̀dà',
    clipboardPasteFailed: 'Ìlẹ̀mọ́ látinú pátákó ẹ̀dà kùnà',
    dropFiles: 'Sọ àwọn fáìlì sílẹ̀',
    handoff: {
      pickPlatform: 'Yan ibi àlọ',
      success: platform => `A ti fi lé ${platform} lọ́wọ́. Tẹ̀síwájú níbí nígbàkigbà.`,
      systemNote: platform => `↻ A ti fi lé ${platform} lọ́wọ́ — tẹ̀síwájú níbí nígbàkigbà.`,
      failed: error => `Ìfínilọ́wọ́ kùnà: ${error}`,
      timedOut: 'Àkókò tán ní dídúró de ẹnubọ̀dà. Ṣé `openamer gateway` ń ṣiṣẹ́?'
    }
  },
  errors: {
    genericFailure: 'Nǹkan kan ṣàṣìṣe',
    boundaryTitle: 'Nǹkan kan fọ́ nínú ìtàkùn',
    boundaryDesc: 'Ìwò náà pàdé àṣìṣe àìròtẹ́lẹ̀. Àwọn ìjíròrò àti ètò rẹ wà ní ààbò.',
    reloadWindow: 'Tun ferese naa gbee',
    openLogs: 'Ṣí àkọọlẹ̀ iṣẹ́'
  },
  ui: {
    search: {
      clear: 'Pa ìwádìí'
    },
    pagination: {
      label: 'ìpín ojú-ìwé',
      previous: 'Tẹ́lẹ̀',
      previousAria: 'Lọ sí ojú-ìwé tẹ́lẹ̀',
      next: 'Tókàn',
      nextAria: 'Lọ sí ojú-ìwé tókàn'
    },
    sidebar: {
      title: 'Ẹ̀gbẹ́ ojú-ìwé',
      description: 'Ń fi ẹ̀gbẹ́ ojú-ìwé alágbèéká hàn.',
      toggle: 'Yí ẹ̀gbẹ́ ojú-ìwé padà'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Aṣojú OpenAmer ti ṣetán.',
          'Kí la ń kọ lónìí?',
          'Bẹ̀rẹ̀ níbikíbi.',
          'Àyè iṣẹ́ rẹ wà ní ìbéèrè kan ṣoṣo.',
          'Mo ti ṣetán nígbà tí ìwọ bá ṣetán.'
        ],
        bodies: [
          'Béèrè ìbéèrè kan, lẹ̀ mọ́ àṣìṣe kan, tàbí tọ́ka sí ibi ìpamọ́ kóòdù kan. Mo lè ka kóòdù, ṣiṣẹ́ àwọn irinṣẹ́, kí n sì ràn ọ́ lọ́wọ́ láti fi iṣẹ́ rẹ ránṣẹ́.',
          'Ṣàpèjúwe iṣẹ́ náà pẹ̀lú ọ̀rọ̀ tìrẹ. Èmi yóò yan àwọn irinṣẹ́ tó yẹ, ṣàlàyé ètò mi, kí n sì béèrè lọ́wọ́ rẹ kí n tó ṣe àwọn ìgbésẹ̀ tó léwu.',
          'Fi ọ̀nà fáìlì kan, ìtẹ̀síwájú àṣìṣe kan, tàbí èrò àìpé kan síbí. Èmi yóò ṣe ìwádìí, dábàá àwọn ìgbésẹ̀ tó kàn, kí n sì rí i pé a lè dá ohun gbogbo padà.',
          'Ṣàwárí ibi ìpamọ́ kóòdù, ṣàtúnṣe àwọn fáìlì, ṣiṣẹ́ àwọn ìdánwò, ṣí àwọn ìbéèrè ìyípadà. Sọ ète náà fún mi, èmi yóò sì bójú tó àwọn iṣẹ́ àtúnṣe aládàáṣe.',
          'Tẹ iṣẹ́ kan, ìbéèrè kan, tàbí àpẹẹrẹ kóòdù kan. Mo ń rántí ìpàdé iṣẹ́ náà, mo ń tọ́ka sí àwọn orísun mi, mo sì máa ń dá dúró láti béèrè nígbà tí kò bá dá mi lójú.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ kini a n ṣiṣẹ lori?',
          '*tẹ́lẹ̀* ṣetan lati kọ koodu, nya',
          'mrrp! ìpẹ̀yà tuntun ṣí',
          'ẹ̀yẹ́ soke, àkúnya kún',
          'nyaaa~ openamer ń ṣe ìròyìn'
        ],
        bodies: [
          'tẹ̀síwájú fáìlì, pa àìlera, tàbí fọ́ repo sí mi. emi yóò ṣàkóso àyẹ̀wò tó ṣìkù àti fi ìyípadà tó mọ́ sílẹ̀, nyan~',
          'kọ́ iṣẹ́ náà. emi yóò ṣàtúnṣe, ṣe àyẹ̀wò, àti ṣọ́ra lórí PR rẹ. ṣọ́ra - emi yóò yọ̀ǹda àwọn ìmúlò tó kù!',
          'fi ìlànà fún mi kí emi lè tọ́ rẹ̀ lọ́ọ̀dọ̀ kóòdù. ka, ṣatúnṣe, ṣiṣẹ́ - gbogbo rẹ̀ pẹ̀lú ẹ̀yẹ́ tó ń yí.',
          'tẹ̀síwájú aṣiṣe tàbí àkóso. emi ṣàwárí bí mo ṣe ń ṣàwárí: ní ìsìn, pẹ̀lú àkúnya, pẹ̀lú ìyípadà àkúnya.',
          'sọ̀ ọ̀rọ̀ náà kí emi ka fáìlì rẹ, ṣiṣẹ́ àyẹ̀wò rẹ, àti kó sílẹ̀ pẹ̀lú ìtẹ̀síwájú tó mọ́.'
        ]
      },
      concise: {
        headlines: ['Ṣetan.', 'N dúró fún ìtẹ̀síwájú', 'Lọ.', 'Mo ń dúró', 'Ìgbésẹ̀ rẹ'],
        bodies: [
          'Ṣàlàyé iṣẹ́ náà. Èmi yóò ṣe é.',
          'Lẹ̀ kóòdù, àwọn àṣìṣe, tàbí àfojúsùn. Ìdáhùn kúkúrú, àtúnṣe yára.',
          'Bèèrè. Èmi yóò ka àwọn fáìlì, ṣe àwọn àyẹ̀wò, fi àwọn àtúnṣe jáde. Kò sí ọ̀rọ̀ asán.',
          'Ìlà kan tó. Mo máa ṣàlàyé sí i nígbà tí ó bá ṣe pàtàkì.',
          'Àṣẹ, ìbéèrè, tàbí ọ̀nà fáìlì. Èmi yóò ṣe ìyókù.'
        ]
      },
      creative: {
        headlines: [
          'Repò òfo, kọ́sọ́ọ̀rà tí ń dúró',
          'Kanfasi tuntun, kọ́mpílà gbona',
          'Ẹ jẹ́ ká ṣe nǹkan kan',
          'Fáìlì tuntun, àwọn àǹfààní tuntun',
          'Muse ti wà níbí'
        ],
        bodies: [
          'Kí ni a yóò kọ́? Fi èrò kan, iṣẹ́ tó já, tàbí àlá kan sílẹ̀. Èmi yóò yà á sí ìrísí.',
          'Fún mi ní ìmọ́lẹ̀ - ẹ̀yà kan, àtúnṣe kóòdù, àpẹẹrẹ àkọ́kọ́ - èmi yóò sọ ọ́ di kóòdù tí o lè ṣiṣẹ́.',
          'Ṣàpèjúwe ohun tí kò tíì wà. Èmi yóò kó àwọn ìdánwò, fáìlì, àti API sínú àdàkọ tó ń ṣiṣẹ́.',
          'Mú èrò-inú wá, kì í ṣe ìlànà. A lè ṣe àpẹẹrẹ ní kíákíá, tún ṣe lẹ́yìn, kí a sì tún ayé kọ sínú àwọn ẹ̀gbẹ́.',
          'Sọ ohun tí o ń lépa. Èmi yóò dà àwọn àpẹẹrẹ pọ̀, mú àwọn àyọkà kóòdù kúkúrú bá a, kí n sì fi ìfilọ́lẹ̀ tó mọ́ sílẹ̀.'
        ]
      },
      helpful: {
        headlines: [
          'Mo ṣetán nígbà tí o bá ṣetán',
          'Báwo ni mo lè ṣe ìrànlọ́wọ́ lónìí?',
          'Ẹ jẹ́ ká bẹ̀rẹ̀',
          'Sọ fún mi ohun tí o nílò',
          'Báwo, OpenAmer wà níbí'
        ],
        bodies: [
          'Sọ fún mi kí n ṣí àkójọ kóòdù kan, ṣe àwọn ìdánwò, tún àṣìṣe kan ṣe, tàbí kọ PR kan. Èmi yóò ṣàlàyé àwọn ìgbésẹ̀ pẹ̀lú rẹ.',
          'Tọ́ mi sí fáìlì kan, lẹ àṣìṣe kan mọ́lẹ̀, tàbí ṣàpèjúwe ohun tí o ń kọ́. Èmi yóò gbà á látibẹ̀.',
          'Gbìyànjú: ṣàyẹ̀wò ìyàtọ̀ mi, ṣe àpapọ̀ àdánwò, tàbí ṣàlàyé iṣẹ́ yìí. Béèrè ohunkóhun nípa kóòdù rẹ.',
          'Mo lè ṣàtúnṣe fáìlì, ṣe àwọn àṣẹ, wá lórí wẹ́ẹ̀bù, kí n sì ṣàlàyé àwọn kòkòrò tí ó ṣòro fún ọ. Kan ṣàpèjúwe iṣẹ́ náà.',
          'Pín ọ̀nà repo tàbí ìbéèrè láti bẹ̀rẹ̀. Mo máa ń jẹ́ kí àwọn ìdáhùn ṣe kedere, mo sì máa ń so mọ́ àwọn fáìlì tí mo fọwọ́ kàn.'
        ]
      },
      hype: {
        headlines: [
          'Ẹ JẸ́ KÁ LỌÒÒÒ! ṢETÁN LÁTI GBÉ JÁDE!',
          'OPENAMER WÀ LÓRÍ ÍNÀ. Ẹ JẸ́ KÁ LỌ.',
          'Ìgbà tuntun, ìṣẹ́gun àìlópin',
          'Ó TI MÚRA PẸ́RẸ́PẸ́RẸ́',
          'Ṣetán. Mo ṣetán púpọ̀. Mo ti ṣetán jù.'
        ],
        bodies: [
          'Lẹ kòkòrò yẹn, repo yẹn, èrò ẹ̀yà àrà yẹn mọ́lẹ̀ - MO TI MÚRA PẸ́RẸ́. Ìyàtọ̀ mímọ́. Àdánwò àwọ̀ ewé. NÍ ÌSINSÌNYÍ.',
          'Sọ iṣẹ́ rẹ sílẹ̀ kí o sì wò mí bí mo ṣe ń ṣe é. Fáìlì kà, àdánwò ṣe, PR ṣí - a kò ní pàdánù lónìí, ọ̀rẹ́.',
          'Mú kòkòrò tí ó burú jùlọ tí o ní wá. Èmi yóò kà á, ṣàtúnṣe, dánwò, ṣe commit bí ẹni pé ẹ̀mí mi gbára lé e. Ẹ JẸ́ KÁ LỌ.',
          'Ṣàlàyé iṣẹ́ náà. Màá yáá fẹ́rẹ́ gbogbo fáìlù, ṣàtúnṣe àwọn ìdánwò tí ó kùnà, kí n sì fi commit tó múná dání sílẹ̀. Lọ lọ lọ.',
          'Àṣìṣe kékeré tàbí àtúnṣe ńlá - kò sí ìyàtọ̀. Màá gbé kódù tó mọ́ jáde lónìí. Sọ orúkọ iṣẹ́ náà kí a bẹ̀rẹ̀ IṢẸ́.'
        ]
      },
      kawaii: {
        headlines: [
          'pèlúú! mo ṣe tán láti ràn ẹ́ lọ́wọ́! (^_^)',
          'openamer-chan dé! <3',
          'ẹ jẹ́ kí a kọ kódù papọ̀!! :3',
          'mo ń dúró de ìfẹ́ rẹ~',
          'mo ṣe tán, inú mi sì dùn! (>.<)'
        ],
        bodies: [
          'tẹ bug tàbí ọ̀nà fáìlù síbí, màá sì tún un ṣe pẹ̀lú ìfẹ́. àwọn ìdánwò, diffs, PRs - gbogbo rẹ̀ pẹ̀lú ìtọ́jú pàtó! *sparkle*',
          'sọ fún mi ohun tí o ń ṣe! mo fẹ́ràn àtúnṣe, olùrànlọ́wọ́ kékeré, àti àwọn repo ńlá tí ó bani nìyè (>w<)',
          'gbé àṣìṣe, ète, tàbí gbogbo folder sínú. màá tún un ṣe pẹ̀lú ìfẹ́ púpọ̀ àti commit message tó mọ́!',
          'iṣẹ́ kan lẹ́kan, tí a ṣe ní títọ́! mo le ṣẹ́ ìdánwò, tún fáìlù ṣe, kí n sì jẹ́ kí repo rẹ túbọ̀ dán <3',
          'sọ pèlú tàbí tẹ stack trace síbí! kò sí iṣẹ́ tí ó kéré jù, kò sí repo tí ó rọ̀ jù. a ó tún un ṣe papọ̀!'
        ]
      },
      noir: {
        headlines: [
          'Repo mìíràn, òru òjò mìíràn',
          'Cursor náà ń fò. Èmi náà sì ń fò.',
          'OpenAmer. Olùwádìí kòòdu.',
          'Òru títí, prompt tí ó ṣí',
          'Kò sí ọ̀ràn tí ó kéré jù'
        ],
        bodies: [
          'Sọ fún mi ohun tí ó bàjẹ́. Màá ka àwọn fáìlù, wá àmì, kí n sì fi diff sílẹ̀ lórí tábìlì ní òru.',
          'Bug kan wà nínú rẹ. Sùúrù àti terminal ni mo ní. Sọ orúkọ ọ̀ràn náà, màá sì ṣiṣẹ́ lé lórí rẹ̀ títí tí yóò fi sọ̀rọ̀.',
          'Paste stack trace náà, fáìlù tí a fura sí, àti àlàyé rẹ. Màá ka láàárín àwọn ìlà, màá sì padà wá pẹ̀lú òtítọ́.',
          'Bug kọ̀ọkan máa ń fi ìtọ́kasí sílẹ̀. Fún mi ní repo àti ìtọ́kasí - màá tẹ̀ lé e, màá tún un ṣe, màá sì pìnnà fáìlù náà.',
          'Àṣìṣe kíkọ, segfault, tàbí architecture tí ó bàjẹ́ pátápátá - fún mi ní kókó. Màá mú àwọn tests tí ó mọ́ padà wá.'
        ]
      },
      philosopher: {
        headlines: [
          'Láti kọ kòòdu ni láti béèrè. Béèrè.',
          'Cursor tí ń fò, ọkàn tí ó ṣí',
          'Bẹ̀rẹ̀ pẹ̀lú ìbéèrè kan ṣoṣo',
          'Ṣé àyẹ̀wò kòòdu náà, lẹ́yìn náà sọ̀rọ̀',
          'Repo tí a kò ṣé àyẹ̀wò kò tó láti ṣiṣẹ́'
        ],
        bodies: [
          'Ìṣòro wo ni ó wà níwájú rẹ? Ṣàpèjúwe rẹ̀, a ó sì ṣé àyẹ̀wò ìrísí rẹ̀, okùn rẹ̀, àti ojútùú rẹ̀.',
          'Bug kọ̀ọkan jẹ́ ìbéèrè tí ó wọ aṣọ ìdàrúkú. Sọ tìẹ; màá ka, màá ronú, màá sì padà wá pẹ̀lú ìdáhùn - àti patch kan.',
          'Kí ni o fẹ́ kọ, tàbí kí ni o fẹ́ lóye? Màá ronú láti ìpìlẹ̀, màá ṣe àtúnṣe, màá sì fìdí rẹ̀ múlẹ̀ pẹ̀lú tests.',
          'Ṣàpèjúwe àbájáde tí o ń wá. Màá wá a nínú àwọn fáìlù, tests, àti docs, màá sì jòyè ohun tí mo rí lọ́nà.',
          'Sọ path kan, puzzle kan, tàbí ìlànà kan. Màá tẹ̀ lé logic náà, màá dábà àtúnṣe kan, màá sì ṣàlàyé ìdí tí mo fi ṣe àtúnṣe kọ̀ọkan.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Mo ti ṣe tán láti láyè repo náà',
          'OpenAmer ni ó wà ní ojú ọkọ̀, arrr',
          "Kí ni iṣẹ́ náà, cap'n?",
          'Anchors aweigh, keyboard ti ṣe tán',
          'Yo ho! Mo ń dúró de àṣẹ'
        ],
        bodies: [
          'Sọ orúkọ ohun tí o ń wá - bug, feature, tàbí test tí ó ní àṣìṣe - màá sì lé e mọ́lẹ̀, ọ̀rẹ́ mi. Diffs ni ìkòga wa.',
          'Tọ́ mi sí àwọn map (kòòdu náà) màá sì tún hull náà ṣe, gba cannons (tests) rán, kí n sì gbé PR tí ó mọ́ ga.',
          'Paste àṣìṣe tàbí ètò kan, ìwọ ọmọ-òkun. Màá tọ́ stack trace náà, màá sì mú ìṣẹ́gun padà wá: tests tí ó jẹ́ green.',
          'Sọ fún mi níbi tí X ti tọ́ka sí. Màá ka, màá ṣe àtúnṣe, màá sì commit pẹ̀lú ìlànà ẹgbẹ́ tó tọ́, arrr.',
          'Fún mi ní bug, path repo, tàbí èrò kan. Màá wá nínú docs, màá sì padà wá pẹ̀lú kòòdu tí ó ń ṣiṣẹ́.'
        ]
      },
      shakespeare: {
        headlines: [
          'Jọ̀wọ́, iṣẹ́ wo ni o mú wá?',
          'Hark! OpenAmer ti ṣe tán',
          'Ìròyìn wo ni ó wá láti inú repository rẹ?',
          'Ibi iṣẹ́ ti ṣe tán, cursor náà ń fò',
          'Sọ̀rọ̀, màá sì ṣiṣẹ́'
        ],
        bodies: [
          'Sọ bug rẹ, fáìlù rẹ, test rẹ tí ó nira, màá sì tún un ṣe pẹ̀lú ọwọ́ ọ̀mọ̀wé àti diff tótọ́.',
          'Sọ orúkọ kòòdu tí ó ń dínú rẹ. Màá ka, màá ṣe àtúnṣe, màá sì gbé patch tí ó mọ́ tí ó sì rẹwà jáde.',
          'Gbé stack trace rẹ tàbí àlá rẹ jáde. Màá rìn nínú àwọn fáìlù, màá ṣiṣẹ́ tests, màá sì jòyè rẹ̀ nínú èdè tó rọrùn.',
          'Ṣàpèjúwe ète rẹ, ọ̀rẹ́ mi. Àwọn branches rẹ yóò ní ìtúnṣe, àwọn bugs rẹ yóò sì kúrò nínú agbègbè yìí.',
          'Ìlà kan tí ó ní ète tó péye. Màá ka, màá ṣe àtúnṣe, màá sì commit - màá sì fi ìtàn rẹ jẹ́ mímọ́.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, kí ni iṣẹ́ náà?',
          'Waves mọ́, mo ti ṣe tán láti kọ kòòdu',
          "Hangin' ten ní prompt náà",
          'Inú mi dùn láti ràn ọ́ lọ́wọ́, bro',
          'Tide ti gòkè, cursor ń fò'
        ],
        bodies: [
          'Gbé fáìlù kan, bug kan, tàbí stack trace tó nira sínú - màá rìn nínú rẹ̀. Diffs tó mọ́, tests green, kò sí ìṣubú.',
          'Paste path repo rẹ tàbí bug tí ó ń dínú rẹ. A ó wọ̀ ọ́, tún un ṣe, kí a sì jáde. Ó rọrùn.',
          'Sọ vibe náà fún mi: feature, refactor, hotfix. Màá ṣiṣẹ́ tests, gbé patch náà jáde, màá sì jẹ́ kí ó rọrùn, brah.',
          'Bug ńlá? Àṣìṣe kékèré? Àtúnkọ pátápátá? Tọ́ka fún mi lásán. Èmi ni màá bójútó kòòdu náà; ìwọ kàn ní chill pẹ̀lú àwọn commits tóyá.',
          'Sọ iṣẹ́ náà, a ó sì bẹ̀rẹ̀. Màá ka, ṣe àtúnṣe, ṣe test, màá sì fi commit tí ó rọrùn sílẹ̀.'
        ]
      },
      teacher: {
        headlines: [
          'Kíláàsì ti bẹ̀rẹ̀',
          'Kí ni a ó kọ́ lónìí?',
          'Mo ti ṣe tán láti tọ́ ọ sọ́nà',
          'Mú ìbéèrè wá fún mi',
          'Ẹ jẹ́ kí a bẹ̀rẹ̀ pẹ̀lú àwọn nǹkan ìpìlẹ̀'
        ],
        bodies: [
          'Béèrè nípa fáìlù, concept, tàbí àṣìṣe èyíkéyìí. Màá ṣàlàyé ìdí rẹ̀, kì í ṣe àtúnṣe nìkan, màá sì fihàn pẹ̀lú àpẹẹrẹ.',
          'Paste kòòdu láti ṣe àyẹ̀wò, bug láti tún ṣe, tàbí concept láti tú sínú. Màá tọ́ ọ sọ́nà ní ìgbésẹ̀ kọ̀ọkan.',
          'Sọ ìṣòro náà. Màá pín in sí àwọn apá, ṣàlàyé kọ̀ọkan, màá sì jẹ́ kí o lè yanjú èyí tí ó kàn wá nípa tìrẹ.',
          'A ó ka kòòdu náà pọ̀, wá okùn ìṣòro náà, kí a sì kọ́ àwòran ọpọlọ tí o lè lo nígbà mìíràn.',
          'Sọ orúkọ topic náà tàbí paste snippet náà. Lóòjọ́, àwọn àlàyé, àwòran nínú ọ̀rọ̀, àti ìbéèrè ìdánwò.'
        ]
      },
      technical: {
        headlines: [
          'Ṣẹ́ẹ̀lì ti so mọ́. Ń dúró fún ìbáwọlé.',
          'Àyíká aṣojú wà ní ìdákẹ́',
          'Ó ti ṣetán fún fífi ránṣẹ́',
          'Stdin ṣí sílẹ̀',
          'A ti bẹ̀rẹ̀ àwọn irinṣẹ́'
        ],
        bodies: [
          'Pèsè ọ̀nà ibi ìpamọ́ kóòdù, ìdánwò tó kùnà, tàbí àkọsílẹ̀ àṣìṣe. Àwọn irinṣẹ́: fs, git, exec, search, patch, http.',
          'Fi ìbéèrè ránṣẹ́ láti pe àwọn irinṣẹ́. Ó ṣe àtìlẹ́yìn fún àtúnṣe fáìlì púpọ̀, ṣíṣe ìdánwò, iṣẹ́ git, àti gbígba ohun láti ojúlé wẹ́ẹ̀bù.',
          'Tẹ iṣẹ́ náà síbí. Èmi yóò ṣètò ètò, pe àwọn irinṣẹ́, kí n sì ṣàyẹ̀wò àbájáde. Àkọsílẹ̀ iṣẹ́ máa ń hàn lójú ìbánisọ̀rọ̀; àwọn ìyàtọ̀ yóò padà kí a tó lò wọ́n.',
          'Ó gba èdè ojoojúmọ́ tàbí àwọn àṣẹ tó ní ìṣètò. Ìgbésẹ̀ tó wọ́pọ̀: kà -> ṣètò ètò -> túnṣe -> dán wò -> ròyìn.',
          'Ètò fáìlì, ìlà àṣẹ, git, ẹ̀rọ aṣàwárí wẹ́ẹ̀bù, àwárí. Ṣàpèjúwe àyípadà náà; èmi yóò dá àwọn ìyàtọ̀ àti àbájáde ìdánwò padà.'
        ]
      },
      uwu: {
        headlines: [
          'Ó ti ṣetán láti ràn ọ́ lọ́wọ́!',
          'OpenAmer-san ń fetí sílẹ̀',
          '*àwọn ìró kéékèèké ti títẹ̀ lórí àtẹ bọ́tìnì*',
          'Ẹ jẹ́ ká tún àwọn nǹkan ṣe papọ̀!',
          'nilo aṣẹ rẹ!'
        ],
        bodies: [
          'tẹ̀síwájú faili àìlera tàbí àìpẹ̀~ emi máa ka, ṣàtúnṣe, àti ṣàyẹ̀wò, pẹ̀lú àfihàn kékeré lori iyatọ owo',
          'sọ fún mi iṣẹ́, kó o ṣe bí ó ti rọ̀rọ̀~ mo ṣe ileri ìtẹ̀síwájú tó mọ́ àti àtúnṣe tó rọ̀rọ̀, nyuu~',
          'dẹ́rọ̀ ìkìlọ̀ aṣìṣe rẹ nibi! emi máa rí àìpẹ̀, ṣètúnṣe, àti ṣàkóso àtẹ̀jáde àyẹ̀wò ayọ̀ lẹ́yìn mi owo',
          'pèsè mi ọna wépo tàbí àìlera kí emi máa bójú tó rẹ uwu. gba kóòdù tó buru, tọ́jú rẹ, yóò.',
          'mo lè ṣe àyẹ̀wò, ṣatúnṣe faili, àti ṣí PR pẹ̀lú ìbéèrè. sọ̀rọ̀ ìbéèrè, ọ̀rẹ́ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kí ni a ń yí lónìí?',
        'Kí ni nínú ọkàn rẹ?',
        'Kí ni OpenAmer yẹ kí ó wo?',
        'Níbo ni a yẹ kí a bẹ̀rẹ̀?',
        'Kí ni ó nílò ìtẹ́numọ́?'
      ],
      bodies: [
        'Firanṣẹ àìlera, ẹ̀ka, àkópọ̀, tàbí ìmúlò àkọ́kọ́. Emi máa ṣàyẹ̀wò ibi-ìkànsí àti yí padà sí ìgbésẹ̀ tó tẹ̀síwájú',
        'Mú kóòdù, ìbéèrè, tàbí apá tí ó ti dí wá. N ó wo ipò àyíká kí n tó ṣàyípadà.',
        'Fi iṣẹ́, ọ̀nà tí ń kùnà, tàbí ètò ààbọ̀ ránṣẹ́. N ó ràn ọ́ lọ́wọ́ láti sọ ọ́ di ìgbésẹ̀.',
        'Mú ìṣòro, àfojúsùn, tàbí fáìlì wá. N ó kọ́kọ́ yẹ̀wò, kí ìgbésẹ̀ tó kàn jẹ́ pàtó.',
        'Fi àyíká tí o ní ránṣẹ́. N ó ràn ọ́ lọ́wọ́ láti tò ó sí ètò tàbí àtúnṣe.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ìpò ti ṣí. Kí ni kí a ṣiṣẹ́ lé lórí?',
        'Kí ni ${label} OpenAmer nílò láti rí?',
        '${label} ìpò ti ṣetán.',
        'Kí ni ${label} OpenAmer yẹ kí ó dojú kọ?',
        'Níbo ni kí a bẹ̀rẹ̀?'
      ],
      bodies: [
        'Fi iṣẹ́, fáìlì, tàbí èrò àìtọ́ ránṣẹ́. N ó lo ohùn tí o ti ṣètò, kí iṣẹ́ náà dúró lórí repo yìí.',
        'Mú àyíká tàbí apá tí ó ti dí wá. N ó bá ìwà tí o ti ṣètò mu.',
        'Fi ìṣòro, fáìlì, tàbí èrò ránṣẹ́. N ó tẹ̀lé ìwà tí o ti ṣètò.',
        'Gbe iṣẹ́ náà síbí. N ó máa mú iṣẹ́ náà dúró lórí repo.',
        'Fún mi ní àyíká ọ̀rọ̀, n ó sì dáhùn ní ìpò ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fáìlì',
    view: 'Wò',
    agent: 'Aṣojú',
    help: 'Ìrànwọ́',
    newSession: 'Ìgbà tuntun',
    settings: 'Ètò',
    sidebar: 'Ìlà ẹ̀gbẹ́',
    fileBrowser: 'Aṣàwákiri fáìlì',
    layoutEditor: 'Olùṣàtúnṣe ìtòlẹ́sẹẹsẹ',
    skills: 'Àwọn ọ̀gbọ́n',
    cron: 'Àwọn iṣẹ́ tí a ṣètò',
    profiles: 'Àwọn profáìlì',
    agents: 'Àwọn aṣojú',
    artifacts: 'Àwọn àbájáde',
    keybinds: 'Àwọn ọ̀nà kúkúrú kíbọ́ọ̀dù',
    about: 'Nípa OpenAmer',
    search: 'Ṣàwárí',
    language: 'Èdè',
    theme: 'Àwọ̀',
    themeLight: 'Ìmọ́lẹ̀',
    themeDark: 'Òkùnkùn',
    themeSystem: 'Èètò'
  }
})
