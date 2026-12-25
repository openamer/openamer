import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mh — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mh = defineLocale({
  keybinds: {
    set: 'Kab',
    categories: {
      composer: 'Mwijine',
      profiles: 'Pūrofil',
      session: 'Kio',
      navigation: 'Bwīl',
      view: 'Rab'
    },
    actions: {
      'keybinds.openPanel': 'Bōr ki ko eñap ke kajik',
      'nav.commandPalette': 'Bōr komand palet',
      'nav.commandCenter': 'Bōr komand senta',
      'nav.settings': 'Bōr ōlō',
      'nav.profiles': 'Bōr pūrofil',
      'nav.skills': 'Bōr ṁōl',
      'nav.messaging': 'Bōr mōkwe',
      'nav.artifacts': 'Bōr kejap',
      'nav.cron': 'Bōr kabunñi',
      'nav.agents': 'Bōr ajent',
      'session.new': 'Kio wōt',
      'session.newTab': 'Pān kio wōt',
      'session.newWindow': 'Pōn wōt',
      'session.next': 'Kio mwōr',
      'session.prev': 'Kio ial',
      'session.slot.1': 'Bōr kio 1 tōlō eo',
      'session.slot.2': 'Bōr kio 2 tōlō eo',
      'session.slot.3': 'Bōr kio 3 tōlō eo',
      'session.slot.4': 'Bōr kio 4 tōlō eo',
      'session.slot.5': 'Bōr kio 5 tōlō eo',
      'session.slot.6': 'Bōr kio 6 tōlō eo',
      'session.slot.7': 'Bōr kio 7 tōlō eo',
      'session.slot.8': 'Bōr kio 8 tōlō eo',
      'session.slot.9': 'Bōr kio 9 tōlō eo',
      'session.focusSearch': 'Tōk kio',
      'session.togglePin': 'Kabbū / bōr kabbū kio nii',
      'workspace.newWorktree': 'Wōke wōt',
      'composer.focus': 'Mwijine fōk',
      'composer.modelPicker': 'Bōr mōdel wōpia',
      'composer.voice': 'Bōr / kōt lōj',
      'view.toggleSidebar': 'Bōr / kōt lolōn kio',
      'view.toggleRightSidebar': 'Bōr / kōt file brauza',
      'view.toggleReview': 'Bōr / kōt akentij pane',
      'view.showFiles': 'Bōr file brauza',
      'view.showTerminal': 'Pöl tenminol',
      'view.newTerminal': 'Tenminol tōp',
      'view.nextTerminal': 'Tenminol keid',
      'view.prevTerminal': 'Tenminol mōñ',
      'view.closeTerminal': 'Ṭoạ tenminol',
      'view.terminalSelection': 'Emlel tenminol selection eo composer',
      'view.closeTab': 'Ṭoạ tab',
      'view.reopenTab': 'Buhok tab ekar ṭoạ',
      'view.flipPanes': 'Pōl sidebar',
      'appearance.toggleMode': 'Pöl mal / ṯõk',
      'profile.default': 'Elik profile tōp',
      'profile.switch.1': 'Elik profile 1',
      'profile.switch.2': 'Elik profile 2',
      'profile.switch.3': 'Elik profile 3',
      'profile.switch.4': 'Elik profile 4',
      'profile.switch.5': 'Elik profile 5',
      'profile.switch.6': 'Elik profile 6',
      'profile.switch.7': 'Elik profile 7',
      'profile.switch.8': 'Elik profile 8',
      'profile.switch.9': 'Elik profile 9',
      'profile.switch.10': 'Elik profile 10',
      'profile.switch.11': 'Elik profile 11',
      'profile.switch.12': 'Elik profile 12',
      'profile.switch.13': 'Elik profile 13',
      'profile.switch.14': 'Elik profile 14',
      'profile.switch.15': 'Elik profile 15',
      'profile.switch.16': 'Elik profile 16',
      'profile.switch.17': 'Elik profile 17',
      'profile.switch.18': 'Elik profile 18',
      'profile.next': 'Profile keid',
      'profile.prev': 'Profile mōñ',
      'profile.toggleAll': 'Pöl ālap profile',
      'profile.create': 'Ūmake profile',
      'composer.send': 'Emlel message',
      'composer.newline': 'Dīl newline',
      'composer.steer': 'Kajiled turn eo ilo',
      'composer.queue': 'Emlel message eo ilo',
      'composer.sendQueued': 'Emlel turn queued keid',
      'composer.mention': 'Kwāl files, folders, URLs',
      'composer.slash': 'Palette slash command',
      'composer.help': 'M̧ajeļ ñan',
      'composer.history': 'Popover / m̃i je ko',
      'composer.cancel': 'Popover close · run cancel'
    },
    title: 'Kiitō ʻa Ctrl',
    search: 'Ebwōl kiitō…',
    rebind: 'Sōp',
    subtitle: open => `Klik shortcut n̄an rebind e · ${open} e kōnke panel in.`,
    reset: 'Reset n̄an default',
    resetAll: 'Reset ālikin',
    pressKey: 'Dāde key…',
    conflictWith: label => `Eḷap pād ilo “${label}”`
  },
  fileMenu: {
    revealFileManager: 'Ñepejbo em folder',
    revealInSidebar: 'Kejpeñ em filetree',
    copyPath: 'Åkope path',
    copyRelativePath: 'Åkope path eo ilo',
    rename: 'Kile…',
    delete: 'Ṃoḷi',
    renameTitle: 'Kile',
    renameLabel: 'Kile mới',
    deleteBody: 'E rej ñepejbo Trāoñ — emi kaj ṯok administrator. E kidi am ilo.',
    pathCopied: 'E ākope path',
    revealFinder: 'Ilen Finder',
    revealExplorer: 'Ilen File Explorer',
    deleteTitle: name => `Kakōle ${name}?`
  },
  boot: {
    ready: 'OpenAmer desktop rejepot',
    steps: {
      connectingGateway: 'Emwi connected desktop gātewe',
      loadingSettings: 'Emwi loading OpenAmer settings',
      loadingSessions: 'Emwi loading sessions tōkaj',
      startingDesktopConnection: 'Emwi start desktop connection',
      startingOpenAmerDesktop: 'Emwi start OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process ārij.',
      backgroundExitedDuringStartup: 'OpenAmer background process ārij em startup.',
      backendStopped: 'Backend ātoñ',
      desktopBootFailed: 'Desktop boot āfail',
      gatewayConnectionLost: 'Connection ālōk eo gātewe',
      gatewaySignInRequired: 'Gātewe sign-in kio',
      ipcBridgeUnavailable: 'Desktop IPC bridge tōre mōt.'
    },
    failure: {
      title: 'OpenAmer ākaje kaj start',
      description: 'Background gātewe āutok. Kojprogramming recovery steps tōbu. Kono am tōt del chats mō settings.',
      remoteTitle: 'Remote gātewe sign-in kio',
      remoteDescription:
        'Remote gātewe session eo expire. Sign in mōlōk kaj reconnect. Kono am tōt del chats mō settings.',
      retry: 'Try mōlōk',
      useLocalGateway: 'Uno gātewe',
      gatewaySettings: 'Gātewe settings',
      back: 'Ru',
      openLogs: 'Ñepejbo logs',
      repairHint: 'E rerun installer, mālōlōr minutes ilo machine mới.',
      signOutAndSignIn: 'Sign out mō sign in',
      remoteFailureHint: 'Gātewe URL mō sign-in kāje em Gātewe settings, kō una gātewe.',
      hideRecentLogs: 'Hide logs tōkaj',
      showRecentLogs: 'Show logs tōkaj',
      signedInMessage: 'Reconnecting to remote gātewe…',
      signInIncompleteTitle: 'Jikōl ko',
      signInIncompleteMessage: 'I login window ta Ṇak mokwāl authentication kōt jab.',
      signInFailed: 'Login kōt succeed',
      signInToRemoteGateway: 'Kōlōk nōn remote gateway',
      identityProvider: 'ID provider (ey yours)',
      repairInstall: 'Jino install',
      remoteSignInHint: signInLabel =>
        `Jab kōnke ilo session browser remote ej jino, e kōnke ${signInLabel}. Kōnke local gateway n̄an kōnke ilo bundled backend.`,
      signedInTitle: 'Jino',
      signInWithProvider: provider => `Jino ilo ${provider}`
    },
    desktopBootFailedWithMessage: message => `Desktop boot ej jab: ${message}`
  },
  notifications: {
    region: 'Notifikēsion',
    hide: 'Hiding',
    clearAll: 'Kōt kōt',
    dismiss: 'Kōtik notifikēsion',
    details: 'Detāil',
    copyDetail: 'Kopi detāil',
    copyDetailFailed: 'Ẽmō kopi notifikēsion detāil.',
    backendOutOfDateTitle: 'Backend version jen outdated',
    backendOutOfDateMessage:
      'I OpenAmer backend version jen haijā to desktop build yi nīm, ko penā kōt works properly. Update i kōt make matching.',
    installMethodUnsupportedTitle: 'Install method kōt ñib',
    updateReadyTitle: 'Update reni',
    seeWhatsNew: 'Mōn jen mar',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT kwalọn ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs kweri API key (401).',
      gatewayAuthFailed: 'Gateway authentication kōt succeed — jāj your API_SERVER_KEY.',
      methodNotAllowed: 'Desktop backend kweri request (405 Method kōt Allowed). Jān tok restart OpenAmer Desktop.',
      microphonePermission: 'Mikirofon permission kōt grant.',
      openaiRejectedApiKey: 'OpenAI kweri API key.',
      openaiTtsNeedsKey: 'OpenAI TTS kwalọn VOICE_TOOLS_OPENAI_KEY wallā OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ej jab API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Kōtik speech-to-text i dōl mode.',
      couldNotStartSession: 'Ẽmō start dōl session',
      microphoneAccessDenied: 'Mikirofon access kōt grant.',
      microphoneConstraintsUnsupported: 'Mikirofon constraints kōt ñib nōn device yi nīm.',
      microphoneFailed: 'Mikirofon kōt succeed',
      microphoneInUse: 'Mikirofon ta ban bōd nōn app yi nīm.',
      microphonePermissionDenied: 'Mikirofon permission kōt grant.',
      microphoneStartFailed: 'Ẽmō start mikirofon recording.',
      microphoneUnsupported: 'Runtime yi nīm kōt support mikirofon recording.',
      noMicrophone: 'Mikirofon kōt tōk.',
      noSpeechDetected: 'Kadil kōt tōk',
      playbackFailed: 'Dōl playback kōt succeed',
      recordingFailed: 'Dōl recording kōt succeed',
      transcriptionFailed: 'Dōl transcription kōt succeed',
      transcriptionUnavailable: 'Akōn jōj e nokan.',
      tryRecordingAgain: 'Kapwōl ʻōn akōn.',
      unavailable: 'E nokan akōn'
    },
    native: {
      approvalTitle: 'E kōt ʻōn',
      approveAction: 'ʻŌn',
      rejectAction: 'Emā',
      inputTitle: 'E kōt lō',
      inputBody: 'OpenAmer e liʻi ngāmi.',
      turnDoneTitle: 'OpenAmer e kōtūk',
      turnDoneBody: 'E kōtūk ʻo nō.',
      turnErrorTitle: 'E fail ʻo nō.',
      backgroundDoneTitle: 'E kōtūk ʻo kajō',
      backgroundFailedTitle: 'E fail ʻo kajō',
      creditsTitle: 'Tok'
    },
    show: 'Kāäl',
    more: count => `${count} jeḷā ${count === 1 ? 'notification' : 'notifications'}`,
    updateOpenAmer: 'Jino OpenAmer',
    updateReadyMessage: count => `${count} change ri-jidik ${count === 1 ? '' : 's'} ej pād.`
  },
  billingBlock: {
    titleOpenamer: 'E rōk ʻa OpenAmer tok',
    fallbackMessage: 'E rōk ʻa tok ʻa ʻaka. Fōl tok ʻe ke bōlōk.',
    openBilling: 'Open kōt tok',
    addCredits: 'Fōl tok',
    dismiss: 'Emā',
    titleProvider: provider => `Jab credits — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Hidin ʻa ʻe ʻa',
    showSidebar: 'Wia ʻa ʻe ʻa',
    search: 'Ebwōl',
    searchTitle: 'Ebwōl ʻa ninn, ʻa kil, ʻa kajō',
    swapSidebarSides: 'Sōp ʻa ʻe ʻa',
    swapSidebarSidesTitle: 'Sōp ʻa ʻa ninn ʻa ʻe kil',
    hideRightSidebar: 'Hidin ʻa ʻe ʻa ʻe ʻōm',
    showRightSidebar: 'Wia ʻa ʻe ʻa ʻe ʻōm',
    muteHaptics: 'Em ʻa haptics',
    unmuteHaptics: 'Wia ʻa haptics',
    openKeybinds: 'Kiitō ʻa Ctrl',
    layoutEditor: 'Eddito ʻa layout',
    layoutEditorTitle: 'Eddito ʻa layout — ⌘-click resets the layout',
    openSettings: 'Kōnke settings',
    openStarmap: 'Kōnke memory graph',
    minimize: 'Jino',
    maximize: 'Jino lōn',
    closeWindow: 'Kab'
  },
  common: {
    apply: 'Aplai',
    back: 'Bokae',
    save: 'Kej',
    saving: 'Wākēj…',
    cancel: 'Kansel',
    change: 'Viliit',
    choose: 'Sae',
    clear: 'Kūte',
    close: 'Lap',
    collapse: 'Pūj',
    confirm: 'Kessum',
    connect: 'Konekt',
    connecting: 'Wākonek…',
    continue: 'Dāl',
    copied: 'Koapai',
    copy: 'Koapai',
    copyFailed: 'Koapai em āikini.',
    delete: 'Diliit',
    docs: 'Dokument',
    done: 'Wācōn',
    error: 'Rōkā',
    expand: 'Tōōl',
    failed: 'Aikini',
    formatJson: 'Sāgū JSON',
    free: 'Wokōn',
    loading: 'Ṣa…',
    notSet: 'Em nō',
    refresh: 'Alual',
    remove: 'Elie',
    replace: 'Fāl',
    retry: 'Mij ar',
    run: 'Kōr',
    send: 'Kidi',
    set: 'Nō',
    skip: 'Mōl',
    update: 'Nō al',
    on: 'Wōn',
    off: 'Ael',
    tryHint: term => `Kōnāne “${term}”`
  },
  language: {
    label: 'Kajelle',
    description: 'Kajelle ñan bwbwane ñan teke desktop interface.',
    saving: 'Kajelle eũ…',
    saveError: 'Kajelle update eñjañ',
    switchTo: 'Kajelle swa',
    searchPlaceholder: 'Kajelle Search…',
    noResults: 'Kajelle men koj'
  },
  settings: {
    closeSettings: 'Settings close',
    exportConfig: 'Config export',
    importConfig: 'Config import',
    resetToDefaults: 'Defaults reset',
    resetConfirm: 'Settings ijikọp kōt OpenAmer defaults?',
    exportFailed: 'Export eñjañ',
    resetFailed: 'Reset eñjañ',
    plugins: {
      failed: 'Eñjañ',
      empty: 'Aũba na momaaj te mmej.',
      kinds: {
        bundled: 'ekpakt',
        disk: 'ala disk',
        runtime: 'ala runtime'
      },
      title: 'Desktob pulakin',
      blurb:
        'UI ekstenshin load ilo app in — bundled ilo build, ak dropped ilo desktop-plugins folder (includin eo OpenAmer ej jeḷā). Jaban unload pulakin live ak survives restarts.',
      count: n => `${n} insṭol`,
      openFolder: 'Buk pulakin folder',
      rescan: 'Ri-sken',
      reveal: 'Kōnane ilo māneja file',
      enable: 'Mōnōn',
      disable: 'Jab mōnōn',
      manage: 'Manager plugin in agent'
    },
    notifications: {
      title: 'Na-tok',
      intro: 'Na-tok desktop native, man koũ na-tok app ke. Na-tok ke computer yiko eũ, settings rekadrel lopo.',
      enableAll: 'Kajũ na-tok',
      enableAllDesc: 'Sũr master. Lale ej ke eletal in na-tok ohg kajin.',
      focusedHint: 'Na-tok completion aj jen only OpenAmer background ke.',
      kinds: {
        approval: {
          label: 'Mẽna approval',
          description: 'Command eũ nan tokad ke em ke approve ke reject.'
        },
        input: {
          label: 'Mẽna input',
          description: 'OpenAmer ewi question, password, ke secret mẽna.'
        },
        turnDone: {
          label: 'Answer ḿm ready',
          description: 'Turn opun OpenAmer background ke.'
        },
        turnError: {
          label: 'Turn fail',
          description: 'Turn opun error ke.'
        },
        backgroundDone: {
          label: 'Task background opun',
          description: 'Terminal command background complete.'
        },
        credits: {
          label: 'Na-tok credit',
          description: 'Credit access suspend na restore.'
        }
      },
      test: 'Na-tok test kak',
      testTitle: 'OpenAmer',
      testBody: 'Na-tok kajã.',
      testSent: 'Test kak. Kẽm e nan jã, check notifications permissions ke OS, ke Focus/Do Not Disturb.',
      testUnsupported: 'System hanahan native notifications ke support.',
      completionSoundTitle: 'Sũr completion',
      completionSoundDesc: 'Eũ kaj agent turn lop. Preset jãi ke preview kei.',
      completionSoundPreview: 'Lōk wōt'
    },
    sections: {
      appearance: 'Wõp',
      model: 'Mōdel',
      chat: 'Kōnversēš',
      workspace: 'Wōkspēs',
      safety: 'Sefeti',
      memory: 'Mēmōri & Kontekst',
      voice: 'Vōs',
      advanced: 'Advens'
    },
    config: {
      none: 'Kein',
      noneParen: '(kein)',
      builtinOnly: 'Wōn peke',
      notSet: 'E sett',
      commaSeparated: 'aji comma-we',
      loading: 'OpenAmer konfigarasi E--...',
      emptyTitle: 'Kēn ij konfigure',
      emptyDesc: 'Seccion nan kein se tōna tōre.',
      failedLoad: 'E sett tōre',
      autosaveFailed: 'Autosave E sett',
      imported: 'Konfigarasi import',
      invalidJson: 'JSON konfigarasi E til',
      keepAwakeTitle: 'Computer ekōr',
      keepAwakeDesc: 'Ikalōk computer ānepe no bōk ar pēp. E display ij dim kōn.'
    },
    credentials: {
      pasteKey: 'Key paste',
      enterValueFirst: 'Ij enter wek ap koa.',
      couldNotSave: 'Credential E save.',
      getKey: 'Key aōr',
      saving: 'E save',
      pasteLabelKey: label => `Likūt ki eo ${label}`,
      optional: 'Ej jab jidik',
      remove: 'Kōṃṃool'
    },
    envActions: {
      credentialActions: 'Credential akōn',
      manageInKeys: 'Ij manage ne API Keys',
      hideValue: 'Value kūre',
      revealValue: 'Value bōk',
      actionsFor: label => `Actions n̄e ${label}`,
      docs: 'Pepa in kōmeļeļe ko',
      replace: 'Ukōt',
      set: 'Kōmman',
      clear: 'Karreo'
    },
    gateway: {
      loading: 'Gateway settings E--...',
      unavailableTitle: 'Gateway settings E ōt',
      unavailableDesc: 'Desktop IPC bridge E presented gateway settings.',
      intro:
        'OpenAmer Desktop e aōr make local gateway. Ij aōr remote gateway wek app nan ij control OpenAmer backend e kōt kōjer jen machine wōn akōn wej trusted proxy kōnan. Ij choose profile folo wōn remote host folo kij.',
      allProfiles: 'Profile tōre',
      defaultConnection: 'Default connection kōr profile tōre e toaaj override folo.',
      envOverrideTitle: 'Environment variables e control desktop session nan.',
      envOverrideDesc: 'Ij unset OPENAMER_DESKTOP_REMOTE_URL ak OPENAMER_DESKTOP_REMOTE_TOKEN wek ij aōr setting folo.',
      modeTitle: 'Mode kāṇo',
      localTitle: 'Geilo local',
      localDesc: 'Kālā OpenAmer backend kilṣek on localhost. Nēn ño ño p Repaire.',
      inheritTitle: 'Ilo geilo default',
      inheritDesc: 'Kāṃā profile en kilālōi override, ka ilo geilo default.',
      remoteTitle: 'Geilo remote',
      remoteDesc: 'Kālā desktop shell en connection ṃadei OpenAmer backend remote.',
      remoteAuthHint: 'Geilo hosted eñelow OAuth an username/password; geilo self-hosted eñe session token.',
      cloudDesc: 'Log in kōma kō OpenAmer Cloud ka kōjānaj agent ri account eōr — URL nō ño kōpā.',
      cloudSignIn: 'Log in Ṣidin OpenAmer Cloud',
      cloudSignedIn: 'A signed in OpenAmer Cloud',
      cloudNeedsSignIn: 'Log in Ṣidin OpenAmer Cloud ka kōjānaj agent ri account eōr.',
      cloudSignedInDesc: 'A signed in. Kōjānaj agent ka wonij; session e refresh automatic.',
      cloudAgentsTitle: 'Agent eōr',
      cloudOrgPickerTitle: 'Kōjānaj organization',
      cloudOrgSelect: 'Kōjānaj',
      cloudOrgChange: 'Kōjānaj organization',
      cloudLoadingAgents: 'Agent eōr e loading…',
      cloudNoAgents: {
        before: 'Agent nōlōn ri account en. Kālā nā kō',
        after: ', ka refresh.',
        linkText: 'Kōjem eo an OpenAmer'
      },
      cloudConnect: 'Connection',
      cloudDiscoverFailed: 'Agent ri OpenAmer Cloud e nōtōlō loading',
      cloudConnectFailed: 'Nōtōlō connection ṭō agent en',
      cloudSignInFailed: 'Log in Ṣidin OpenAmer Cloud nōtōlō',
      cloudSignedOutTitle: 'A signed out OpenAmer Cloud',
      cloudSignedOutMessage: 'Session OpenAmer Cloud e kāṃā.',
      cloudConnectedTitle: 'A connected',
      cloudConnectedPill: 'A connected',
      remoteUrlTitle: 'URL remote',
      remoteUrlDesc: 'Base URL ri dashboard backend remote. Path prefixes e supported, kōlā /openamer.',
      probing: 'E check authentication method ri geilo en…',
      probeError: 'Nōtōlō reach geilo en kōk. Check URL — authentication method e ñe kōjen ka geilo e respond.',
      signedIn: 'A signed in',
      signIn: 'Log in',
      signOut: 'Kai akalke',
      authTitle: 'Kōlọ̄p',
      authSignedInPassword: 'E gateway aikini ke username ke password. E sign in; session aijẹ̄k akōlap-ā.',
      authSignedInOauth: 'E gateway aikini ke OAuth. E sign in; session aijẹ̄k akōlap-ā.',
      authNeedsPassword: 'E gateway aikini ke username ke password. Sign in kōlọ̄p app desktop ni.',
      tokenDesc: 'Session token a dashboard ke REST ke WebSocket access. Ij ko emaron token a saved.',
      savedToken: 'Akaile',
      pasteSessionToken: 'Kwāl session token',
      testRemote: 'Jar remote',
      saveForRestart: 'Akaile kōt restart',
      saveAndReconnect: 'Akaile ka reconnect',
      diagnostics: 'Diagnosis',
      diagnosticsDesc: 'Show `desktop.log` nẹ̄ file manager ni — wōn useful kōm gateway ma start.',
      openLogs: 'Ij logs',
      incompleteTitle: 'Remote gateway ma complete',
      incompleteSignIn: 'Remote URL ka sidok ke sign in ko remote ka switch-ā.',
      incompleteToken: 'Remote URL ke session token ka sidok ko remote ka switch-ā.',
      incompleteSignInTest: 'Remote URL ka sidok ke sign in ko test ka jar-ā.',
      incompleteTokenTest: 'Remote URL ke session token ka sidok ko test ka jar-ā.',
      enterUrlFirst: 'Remote URL ka sidok mokw.',
      restartingTitle: 'Gateway connection a restart-ā',
      savedTitle: 'Gateway settings akaile',
      restartingMessage: 'OpenAmer Desktop a reconnect ka settings a saved — shell a ddaŋi.',
      savedMessage: 'Akaile kōt restart.',
      reachableTitle: 'Remote gateway e dik-ā',
      signedOutTitle: 'E akalke',
      signedOutMessage: 'Remote gateway session a clear.',
      failedLoad: 'Gateway settings ma load',
      signInFailed: 'Sign-in ma succeed',
      signOutFailed: 'Sign-out ma succeed',
      testFailed: 'Remote gateway test ma succeed',
      applyFailed: 'Gateway settings ma apply',
      saveFailed: 'Gateway settings ma save',
      sshTitle: 'SSH ka connect',
      sshDesc:
        'OpenAmer a launch-ā remote host ke SSH ko ka tunneled app desktop ni — ij ena start mokw akai wa. E angke SSH key-based access ke working host ni.',
      sshTrustHint: 'Host key a presented mokw e trust ke pin; kōtia ḿ changes fail closed.',
      sshHostDesc: '`user@host`, mokw Host alias ~/.ssh/config ke.',
      sshHostPick: 'Host yiirr…',
      sshHostPickTitle: 'Hōst',
      sshHostPickDesc: 'Hōst alias ko ~/.ssh/config, ke āl Custom ej typed ke.',
      sshHostCustom: 'Custom (kōn ke enter)…',
      sshUserTitle: 'Jerjmelin',
      sshUserDesc: 'Wōn = ~/.ssh/config ke āl kajjo jerjmelin.',
      sshUserPlaceholder: 'ko ~/.ssh/config',
      sshPortTitle: 'Bo Port',
      sshPortDesc: 'Wōn = 22 ke āl ~/.ssh/config port.',
      sshKeyTitle: 'File Identity',
      sshKeyDesc: 'Private key path. Wōn = ssh-agent ke āl ~/.ssh/config.',
      sshOpenAmerPathDesc: 'Full path ko remote openamer binary. Wōn = auto-detect.',
      sshOpenAmerPathPlaceholder: 'Auto-detect',
      sshTestConnection: 'SSH ke Test',
      sshConnect: 'Konekt',
      sshButtonsHint: 'Ebwōl aji ilo launch kachap. Konekt aji ilo konekt kachap.',
      sshIncompleteHost: 'Enter ke ej SSH hōst mōmōaj mōn.',
      sshErrUnreachable: 'Emwi SSH eli reach hōst. Ecc hōst, port, ke network.',
      sshErrAuth:
        'SSH authentication emwi. Load key ke ssh-agent (ssh-add) eli IdentityFile ke ~/.ssh/config — OpenAmer aji run ssh non-interactively.',
      sshErrHostKey:
        'Kien koa kajur e ja lap kajur-ko. Emlapke ko e kajur-ko, nea emwen, ka run ssh-keygen -R <host> ka emwen ko.',
      sshErrNotInstalled:
        'OpenAmer emwi install remote host. Install ke remote (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eli set OpenAmer path.',
      sshErrPlatform:
        'Remote platform emwi support. OpenAmer Desktop SSH mode aji support Linux, macOS, ke Windows remote hosts.',
      sshErrTimeout: 'SSH connection timeout. Hōst emwi reach ke āl emwi kelo.',
      sshErrUpdateRequired: 'Update OpenAmer remote host mōmōaj konekt Desktop SSH.',
      sshErrUnknown: 'SSH connection emwi.',
      title: 'Kobaļo̧k ñan kōjem eo',
      envOverride: 'Ukōt pepe ko an pelaak',
      appliesTo: 'Applies n̄e',
      profileConnection: profile =>
        `Connection ej jino used ñe “${profile}” ej active profile. Kwōj Use default gateway n̄e remove override in.`,
      cloudTitle: 'Kōdo eo an OpenAmer',
      cloudSignInTitle: 'Kōdo eo an OpenAmer',
      cloudOrgRole: role => `Jerbal: ${role}`,
      cloudRefresh: 'Kāāl',
      cloudConnecting: 'Ej koba…',
      cloudConnectedTo: name => `Connected n̄e ${name}.`,
      cloudAgentProvisioning: 'Kōmmane…',
      cloudStatusLabel: status => `Jikin: ${status}`,
      signInWith: provider => `Kōnōn eok ${provider}`,
      authNeedsOauth: provider =>
        `Kōjām in ej kōjerbal OAuth. Deloñ kōn ${provider} ñan kōmālim app in ilo kombūta in.`,
      tokenTitle: 'Token in session',
      existingToken: value => `Token ejjelok ${value}`,
      connectedTo: (baseUrl, version) => `Jab ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Jea',
      sshOpenAmerPathTitle: 'Kōnān in OpenAmer (ejab lōk)',
      sshReachable: (host, platform) => `Lōk: ${host} (${platform}) — OpenAmer lo`
    },
    appearance: {
      pet: {
        intro:
          'Aja māsitōk pēt āne eo karo āi dodo kōrā OpenAmer, āi ṭibode karo OpenAmer — eo dodo āi ṭoōl e kārij, eo mōrō āi kōnono, eo kūlā āi kōrōk.',
        restartHint:
          'Pēt mangū restart tōk — OpenAmer āi dodo āi loo nōn āi kūp āi lōñ karo. Ṭōk OpenAmer āi kō ʻō OpenAmer, āi kō kōrā.',
        on: 'Eñ',
        off: 'Āp',
        scaleTitle: 'Elō',
        scaleDesc: 'Bija elō māsitōk āi eo āilok kōrā.',
        roamTitle: 'Wora',
        roamDesc: 'Ejer māsitōk eo wora āi lōñ windows āi wōnā',
        chooseTitle: 'Aja pēt',
        chooseDesc: 'Aja kū eo install (aite kā mangū) āi kōnono eo active.',
        searchPlaceholder: 'Ṭitiro pēt…',
        unreachable: 'Eto pāiōn pētdex gallery. Ṭitiro āi connection āi kō ʻō kējeu.',
        installedTag: 'Wōdaa',
        generatedTag: 'Wōdaa',
        deleteBody: 'Āi pēt āi wōr lō pāp — eo nōnkej bija install ʻōk.',
        deleteConfirm: 'Wōr',
        renameTitle: 'Bōn nōm pēt',
        renamePlaceholder: 'Nōm māsitōk āk',
        renameSave: 'Kej',
        noneAvailable: 'Eto pēt āilok ke turn on lē.',
        turnOnFailed: 'Eto pēt āi turn on.',
        turnOffFailed: 'Eto pēt āi turn off.',
        title: 'Menin mour',
        noMatch: query => `Ej jab pets im match "${query}".`,
        countCapped: (cap, total) => `Kōṃṃool ${cap} ilo ${total} — type wōt narrow e.`,
        count: n => `${n} menin mour${n === 1 ? '' : 's'}.`,
        uninstall: name => `Jab install ${name}`,
        delete: name => `Kōṃṃool ${name}`,
        deleteTitle: name => `Kōṃṃool ${name}?`,
        rename: name => `New name ${name}`,
        exportPet: name => `Jilkintak ${name}`,
        adoptFailed: slug => `Ej jab adopt ${slug}`,
        uninstallFailed: slug => `Ej jab uninstall ${slug}`,
        renameFailed: slug => `Ej jab rename ${slug}`,
        exportFailed: slug => `Ej jab export ${slug}`
      },
      title: 'Kōnono',
      intro:
        'Einwōt display preferences desktop-only. Mode kōntrōl brightness; theme kōntrōl accent palette im chat surface styling.',
      colorMode: 'Mode Color',
      colorModeDesc: 'Kōnne mode fixed ak kōn OpenAmer kōnono system setting am.',
      toolViewTitle: 'Display Tool Call',
      toolViewDesc: 'Product ej jab raw tool payloads; Technical ej show full input/output.',
      uiScaleTitle: 'Scale UI',
      uiScaleDesc: (percent: number) =>
        `Ej scale text im controls ilo app āl. Cmd/Ctrl ilo +, - im 0 ekkar wōr. Current: ${percent}%.`,
      translucencyTitle: 'Translucency Window',
      translucencyDesc: 'Lōk desktop am ilo window āl. macOS im Windows only.',
      backdropTitle: 'Backdrop Chat',
      backdropDesc: 'Image statue ej jab kōnna ilo conversation.',
      embedsTitle: 'Embeds Inline',
      embedsDesc:
        'Rich previews ej load ilo third-party sites (YouTube, X, …). Ask ej show placeholder ak kōn am allow juon; Always ej load automatic; Off ej jab links plain.',
      embedsAsk: 'Kōn',
      embedsAlways: 'Naan in',
      embedsOff: 'Jab',
      embedsReset: (count: number) => `Reset ${count} ej pād ${count === 1 ? 'service' : 'services'}`,
      product: 'Māin',
      productDesc: 'Tool activity ri-jidik im concise summaries.',
      technical: 'Teknikāl',
      technicalDesc: 'Include raw tool args/results im low-level details.',
      themeTitle: 'Wāween kōmman',
      themeDesc: 'Desktop palettes n̄an. Mode ej kōnke ej applied ilo jino.',
      themeProfileNote: profile => `Jino n̄an ${profile} profile — profile juon kōnke theme in.`,
      installTitle: 'Install ilo VS Code',
      installDesc:
        'Paste Marketplace extension id (e.g. dracula-theme.theme-dracula) n̄an convert color theme in n̄an desktop palette.',
      installPlaceholder: 'rikōjeļļā.kakobaba',
      installButton: 'Likūt',
      installing: 'Ej likūt…',
      installError: 'Jab maroṇ install theme in.',
      installed: name => `Install “${name}”.`,
      removeTheme: 'Kakōle theme',
      importedBadge: 'Impoot',
      themeDescriptions: {
        cyberpunk: 'Neon green on black — terminal in matrix',
        ember: 'Crimson warm and bronze — mood in forge',
        midnight: 'Blue-violet deep ñan accents cool',
        mono: 'Grayscale clean — wañe tok and kadil',
        openamer: 'Neutrals glass ñan accents blue in OpenAmer',
        'openamer-2026': 'Greys neitral, akshon nno-black, pill composer — standard 2026',
        slate: 'Slate blue kōl — theme nne developer'
      },
      themeSearchPlaceholder: 'Sērch theme nne ya VS Code Marketplace…',
      themeMarketplaceTag: 'Kōm OpenAmer VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Deskitōp',
      versionUnavailable: 'Bekun āilok',
      updates: 'Bekun',
      checkNow: 'Ṭitiro lē',
      checking: 'Ṭitiro…',
      seeWhatsNew: 'Eñ karo kōt',
      updateNow: 'Wōdaa bekun lē',
      releaseNotes: 'Nōm release',
      onLatest: 'Kwe āi kō ʻō bekun kōt āilok.',
      installing: 'Bekun kūtōn e install lē.',
      cantUpdate: 'Build āi āilok bija update ʻōk OpenAmer ʻō lok āi.',
      cantReach: 'Eto pāiōn server āi update.',
      tapCheck: 'Ṭōk "Ṭitiro lē" āi ṭitiro update.',
      justNowSuffix: '· nekaj',
      automaticUpdates: 'Update pāp',
      automaticUpdatesDesc:
        'OpenAmer eo ṭitiro update pāp āi lok āi background, āi kōnono ʻōk kwe lē āi karo kūtōn e ready.',
      never: 'Ekar',
      justNow: 'Nekaj',
      version: value => `Jikin ${value}`,
      updateReady: count => `Update ri jidik ej maroṇ (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Jolok checked ${age}`,
      branchCommit: (branch, commit) => `Ra ${branch} · Kōmool ${commit}`,
      minAgo: count => `${count} minit mokta`,
      hoursAgo: count => `${count} awa mokta`,
      daysAgo: count => `${count} raan ko remootļo̧k`
    },
    keys: {
      loading: 'Loading API keys ke credentials...',
      failedLoad: 'API keys emwi load',
      empty: 'Ecc category kachap ej configured.'
    },
    mcp: {
      failedLoad: 'MCP config emwi load',
      nameRequiredTitle: 'Name ewi neke.',
      nameRequiredMessage: 'MCP server eno config key.',
      objectRequired: 'Server config ewi wōn JSON object',
      invalidJson: 'MCP JSON ej invalid',
      saveFailed: 'Save emwi',
      removeFailed: 'Remove emwi',
      gatewayUnavailableTitle: 'Gateway emwi available',
      gatewayUnavailableMessage: 'Konekt gateway kachap mōmōaj reload MCP.',
      reloadedTitle: 'MCP tools reload',
      reloadedMessage: 'New tool schemas aji apply fresh turns.',
      reloadFailed: 'MCP enepato',
      savedTitle: 'MCP server ne:rā',
      newServer: 'Server kōt',
      reload: 'MCP enepato',
      reloading: 'Ailok...',
      emptyTitle: 'MCP servers õtã',
      emptyDesc: 'Wōn e deline stdio nbok HTTP server ka kōlap MCP tools.',
      disabled: 'ëm',
      editServer: 'Server edit',
      name: 'Naj',
      remove: 'Eli',
      saveServer: 'Server ne:rā',
      test: 'Connection test',
      testing: 'Ailok...',
      testFailed: 'Connection fail',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ailok katalog MCP...',
      catalogLoadFailed: 'Katalog MCP fail ka load',
      catalogEmpty: 'Katalog entries õtã.',
      catalogNeedsInstall: 'Build am',
      catalogInstalling: 'Ailok...',
      catalogEnvRequired: 'Values dopol fill kōn install ka.',
      statusConnecting: 'Ka connect…',
      statusNeedsAuth: 'Authentication am',
      allServers: 'Servers bōl',
      waitingForBrowser: 'Ka ru browser…',
      unsavedConnect: 'Mōj ne:rā — save mcp.json ka connect.',
      noOutput: 'Output õtã wōt.',
      loading: 'Lōd MCP server ro…',
      savedMessage: name => `${name} ekkā MCP reload.`,
      serverJson: 'JSON an rikarejar',
      testOk: count => `Jab — ${count} tool${count === 1 ? '' : 's'} lōk`,
      enableServer: name => `Lōk ${name}`,
      disableServer: name => `Jab lōk ${name}`,
      serverEnabled: name => `${name} lōk — ekkā session ro ruar.`,
      serverDisabled: name => `${name} jab lōk — ekkā session ro ruar.`,
      toggleFailed: name => `Jab bōk ${name}`,
      tabServers: 'Server ro',
      catalogInstalled: 'Install',
      catalogEnabled: 'Lōk',
      catalogInstall: 'Likūt',
      catalogInstallStarted: name => `Install ${name}… ekkā session ro ruar ñe fin.`,
      catalogInstallFailed: name => `Jab install ${name}`,
      catalogEnvPrompt: name => `${name} eṃṃan bwebwenato`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} lōk`,
      statusError: 'Kōjab',
      statusOff: 'Jab',
      authenticatedTitle: 'Kōnōn',
      authenticatedMessage: (server, count) => `${server}: ${count} tool ro`,
      authenticate: 'Kōnōn',
      enableTool: tool => `Lōk ${tool}`,
      disableTool: tool => `Jab lōk ${tool}`
    },
    model: {
      loading: 'Ailok model configuration...',
      appliesDesc: 'Ka apply sessions kōt ke. Model picker ka kōj composer e nia active chat hot-swap.',
      provider: 'Jea',
      model: 'Joñak',
      applying: 'Ekkā…',
      defaultsLabel: 'Jikin',
      reasoning: 'Kōjerbal',
      reasoningOff: 'Jab',
      defaultsFailed: 'Jab kōnane model defaults',
      auxiliaryTitle: 'Model ro imweo',
      resetAllToMain: 'Reset ālikin ilo main',
      auxiliaryDesc: 'Task ro helper re jerbal ilo model main ijo. Kāāl model ri kōnane nōn task ia kōnke override.',
      setToMain: 'Kōnane nōn main',
      change: 'Jela',
      autoUseMain: 'auto · kwōj model main',
      providerDefault: '(provider ijo)',
      fallbackAdd: 'Kobaik kein bōbrae',
      fallbackEmpty: 'Jab fallback model — model ijo kwōj jerbal iloñ jab kōnane.',
      notInCatalog: 'Ej jab ilo list model provider in — call ro maroṇ fallback nōn backup.',
      tasks: {
        vision: {
          label: 'Māļap',
          hint: 'Analyze image'
        },
        web_extract: {
          label: 'Extract web',
          hint: 'Summarize page'
        },
        compression: {
          label: 'Kōkadik',
          hint: 'Compaction context'
        },
        skills_hub: {
          label: 'Hub skills',
          hint: 'Search skill'
        },
        approval: {
          label: 'Kōmālim',
          hint: 'Kōmālim make ilo māletlet'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routing tool MCP'
        },
        title_generation: {
          label: 'Gen title',
          hint: 'Title session'
        },
        curator: {
          label: 'Rikōjparok',
          hint: 'Review usage skill'
        }
      },
      moaDesc:
        'Konfigyūr preset nne eōk nne model nne Mixture of Agents provider. Aggregator eo ej model eo ej wōt — ej run kōm kōm step nne tool loop eo iakwe kōm run cost ej bill iakwe provider eo.',
      staleAux: (count, names, provider) =>
        `${count} task auxiliary ${count === 1 ? '' : 's'} (${names}) ej run iakwe ${provider}, nat nno model main eo.`,
      otherProviders: 'provider nne nno',
      setDefault: 'Kōm̧m̧an default',
      addPreset: 'Kōmeddik preset',
      addReference: 'Kōmeddik model in reference',
      aggregator: 'Rikōjjo̧'
    },
    sessions: {
      archivedTitle: 'Iien ko kar kūrāāk',
      archivedIntro:
        'Kōnono ko kar kūrāāk rej kōjab jen ba in peļak ak rej kōjparok aolep ennaan ko aer. Ctrl/⌘-click kōnono eo ilo ba in peļak n̄an kūrāāk.',
      emptyArchivedTitle: 'Jejjo kūrāāk',
      emptyArchivedDesc: 'Kūrāāk kōnono n̄an kōjab e ilo ijin.',
      unarchive: 'Kōtlọk kūrāāk',
      deletePermanently: 'Kōjm̧ļo̧k indeo',
      restored: 'Kar kōbar',
      autoArchiveTitle: 'Otomatik-kūrāāk kōnono ko rūtto',
      autoArchiveDesc:
        'Kūrāāk otomatik kōnono ko kwo jab kar jibwe ilo iien. Kōnono ko kar pin rej jab kūrāāk indeo, ānd ejjeļo̧k men eo ej kōjm̧ļo̧k — kōnono ko kar kūrāāk rej tōlọk n̄an ijin wōt.',
      autoArchiveDaysLabel: 'Kūrāāk ālkin',
      autoArchiveDaysUnit: 'rāān in jab kōm̧m̧an',
      autoArchiveFailed: 'Jab maron̄ ukōt otomatik-kūrāāk',
      defaultDirTitle: 'Directory in project m̧okta',
      defaultDirDesc:
        'Iien ko rej kab jino ilo folder in āinwōt ijjeļo̧k kwo kadiwōj juon. Kōm̧m̧an jab set n̄an jerbal kōn directory in m̧weo.',
      defaultDirUpdated: 'Kar ukōt directory in project m̧okta — jino kōnono eo kāāl (Ctrl/⌘+N) n̄an jerbal',
      change: 'Ukōt',
      choose: 'Kadiwōj',
      clear: 'Kōm̧akūt',
      notSet: 'Jab set',
      failedLoad: 'Jab maron̄ lōōk iien ko kar kūrāāk',
      unarchiveFailed: 'Jab maron̄ kōtlọk kūrāāk',
      deleteFailed: 'Jab maron̄ kōjm̧ļo̧k',
      updateDirFailed: 'Jab maron̄ ukōt directory m̧okta',
      clearDirFailed: 'Jab maron̄ kōm̧akūt directory m̧okta',
      loading: 'Ej bōk ien jerbal ko emōj kōjparok…',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Jab permanently "${title}"? Ej maron jab kōn.`,
      defaultsTo: label => `Defaults ilo ${label}.`
    },
    toolsets: {
      loadingConfig: 'Ej lōōk configuration',
      savedTitle: 'Kar kōjparok credential',
      removedTitle: 'Kar kōjm̧ credential',
      set: 'Kōm̧m̧an',
      notSet: 'Jab kōm̧m̧an',
      selectedTitle: 'Kar kadiwōj provider',
      failedLoad: 'Configuration in tool jab maron̄ lōōk',
      noProviderOptions: 'Toolset in ejjeļo̧k option in provider — kōm̧m̧an bwe en jerbal kōn setup in kiiō.',
      noProviders: 'Ejjeļo̧k provider eo pād n̄an toolset in kiiō.',
      ready: 'Pojak',
      needsSignIn: 'Kōņaan tōlọk',
      needsSetup: 'Kōņaan setup',
      openamerIncluded: 'Pād ilo subscription in OpenAmer — tōlọk ilo OpenAmer Portal n̄an kōm̧m̧an.',
      openamerAuthNeededTitle: 'Tōlọk ilo OpenAmer Portal',
      openamerAuthSignIn: 'Tōlọk',
      openamerAuthDoneTitle: 'OpenAmer Portal kar kōdọk',
      savedMessage: key => `Emōj kōkkāāl ${key}.`,
      removedMessage: key => `${key} jab.`,
      failedSave: key => `Ej jab save ${key}`,
      failedRemove: key => `Ej jab jab ${key}`,
      failedReveal: key => `Ej jab reveal ${key}`,
      removeConfirm: key => `Jab ${key} ilo .env?`,
      selectedMessage: provider => `${provider} active kio.`,
      failedSelect: provider => `Ej jab select ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} saved ak ej jab activate jino kwe sign in ilo OpenAmer Portal.`,
      openamerAuthDoneMessage: 'Subscription backends eo am active kio.',
      openamerAuthFailed: 'OpenAmer Portal sign-in ej jab complete',
      noApiKeyRequired: 'Ej jab API key required.',
      postSetupHint: step =>
        `Backend in ej aikuij one-time install (${step}). Jino ilo machine in — maron jino juon kattil minute.`,
      postSetupInstalledHint: 'Installed. Re-run setup nane something ej broken.',
      postSetupRun: 'Jino karōk',
      postSetupRerun: 'Bar jino karōk',
      postSetupInstalled: 'Emōj likūt',
      postSetupRunning: 'Likūt…',
      postSetupStarting: 'Jino…',
      postSetupCompleteTitle: 'Eṃōj kōpooj',
      postSetupCompleteMessage: step => `Eṃōj likūt ${step}.`,
      postSetupErrorTitle: 'Setup finished ilo errors',
      postSetupErrorMessage: step => `Check log eo ${step}.`,
      postSetupFailed: step => `Ej jab run ${step} setup`,
      webSearchActive: backend => `Kutok: ${backend}`,
      webExtractActive: backend => `Bōk tok: ${backend}`,
      webCapabilityUnset: 'ej jab lōk',
      webUseForSearch: 'Kōnane nōn Sērch',
      webUseForExtract: 'Kōnane nōn Ekstrakt',
      webUsedForSearch: 'Sērch backend',
      webUsedForExtract: 'Ekstrakt backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} kōnke handles web ${capability}.`,
      failedSelectCapability: provider => `Jab lōk ${provider}`,
      loadingModels: 'Lōd model catalog...',
      modelSectionTitle: 'Joñak',
      modelCount: count => `${count} joñak${count === 1 ? '' : 's'}`,
      modelInUse: 'Kōnke',
      modelDefault: 'Ṃokta kōṃṃane',
      modelInactiveHint: 'Kōnne e backend in ijo lōk an jela model in.',
      modelSelectedTitle: 'Model kōnne',
      modelSelectedMessage: model => `${model} lōk nōn session ro ruar.`,
      failedSelectModel: model => `Jab lōk kōnne ${model}`,
      terminalBackend: {
        sectionTitle: 'Jikin kōṃṃan jerbal',
        loading: 'Jino execution backend ro…',
        failedLoad: 'Jab maroṇ lōd terminal backend ro',
        ready: 'Maroṇ',
        needsSetup: 'Kajjit setup',
        unavailable: 'Jab maroṇ',
        inUse: 'Kōnke',
        selectedTitle: 'Backend kōnne',
        selectedMessage: backend => `Terminal command ro kōnke lōk ${backend}. Lōk nōn session ro ruar.`,
        failedSelect: backend => `Jab lōk kōnne ${backend}`,
        needsSetupHint: 'Kwōmaroṇ kōnne backend in ijo — command ro jab lōk nōn setup e lōk.'
      }
    },
    nav: {
      providers: 'Ripāde',
      providerAccounts: 'Kāonto',
      providerApiKeys: 'API ke',
      providerCustomEndpoints: 'Endpoin ko jeḷā',
      gateway: 'Keitwei',
      apiKeys: 'Tool im Ke',
      keybinds: 'Kibōd Shōtkāt',
      keysTools: 'Tool',
      keysSettings: 'Seṭiŋ',
      mcp: 'MCP',
      archivedChats: 'Chats ko arkaib',
      about: 'Jidik',
      billing: 'Biliŋ',
      notifications: 'Nōtifikeiśin',
      plugins: 'Pulakin',
      groups: {
        chat: 'Kōnono & uwaak',
        connect: 'Akses & kī',
        behavior: 'Jōōl',
        surface: 'Intapeis',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Kōjra',
        language: 'Kajin',
        pet: 'Jōkā',
        theme: 'Taim'
      },
      modelViews: {
        main: 'Mōdōl m̧oktata',
        fallback: 'Mōdōl in backup',
        auxiliary: 'Mōdōl in jipañ',
        subagents: 'Ri-kōm in laḷ',
        moa: 'Miksōr in ri-kōm'
      }
    },
    searchPlaceholder: {
      about: 'Jān OpenAmer Desktop',
      config: 'Kāālok kōnfigurēš...',
      gateway: 'Geitwei kōnnekšon...',
      keys: 'Kāālok API kī...',
      mcp: 'Kāālok MCP sēva...',
      sessions: 'Kāālok ākaib seson...'
    },
    modeOptions: {
      light: {
        label: 'Lait',
        description: 'Jikin desktop melele'
      },
      dark: {
        label: 'Pōd',
        description: 'Wōrkspēs ej jab kōnna'
      },
      system: {
        label: 'Sistem',
        description: 'Kōnono OS appearance'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    providers: {
      connectAccount: 'Connect account',
      haveApiKey: 'Kwōj API key ilo?',
      intro:
        'Sign in with subscription — jab API key nōn copy. OpenAmer kwōj jerbal browser sign-in nōn kwō, ilo app in.',
      connected: 'Emōj koba',
      collapse: 'Kadik',
      connectAnother: 'Connect provider nar',
      otherProviders: 'Provider ro nar',
      disconnect: 'Jepel',
      disconnectInTerminal: 'Disconnect (runs command removal ilo terminal)',
      removeConfirm: provider => `Jolok ${provider}?`,
      removeExternalGeneric: provider => `${provider} kwōj managed by CLI ra — remove ilo.`,
      removeKeyManaged: provider => `${provider} kwōj configured from API key. Remove ilo API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? In runs "${command}" ilo terminal nōn clear credential.`,
      removeTerminalRunning: provider => `Jino ${provider} disconnect ilo terminal…`,
      removedTitle: 'Account ej jab',
      removedMessage: provider => `${provider} ej jab.`,
      failedRemove: provider => `Emar jab ${provider}`,
      noProviderKeys: 'Ej jab provider API keys ilo.',
      searchKeys: 'Kutok providers…',
      noKeysMatch: 'Ej jab providers im match kutok eo am.',
      localEndpoint: {
        title: 'Ijin / jikin jemlok eo emōj karōk',
        description: 'Kakōn OpenAmer ilo juon OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Ej bōk ri letok ko...'
    },
    customEndpoints: {
      title: 'Endpoint in kōm̧m̧an',
      delete: 'Kake endpoint',
      emptyTitle: 'Ejjeļo̧k endpoint in kōm̧m̧an',
      emptyDesc: 'Kōtōn̄e juon endpoint in jepaar OpenAI laḷ.',
      providerId: 'ID in provider',
      endpointUrl: 'Jokkun URL',
      defaultModel: 'Mōdōl in default',
      apiKey: 'Kī API',
      useForNewChats: 'Kōjerbal n̄an kōnono kāāl',
      discover: 'Fepbu models',
      newEndpoint: 'Endpoint lap'
    },
    computerUse: {
      checking: 'Computer Use status ka…',
      installHint: 'Cua-driver backend installi make n̄i machine drive.',
      screenRecording: 'Screen kajj',
      driverHealth: 'Driver kepe',
      ready: 'Computer Use ready. Agent etan app capture kee click kōkaj.'
    },
    uninstall: {
      dangerZone: 'Danjer zone',
      confirm: 'Uninstall ka lapwini',
      action: 'OpenAmer uninstalli',
      guiTitle: 'Chat GUI kee uninstalli',
      guiDesc: 'Desktop app nan lap. OpenAmer agent, konfig, chats kee kae.',
      guiConsequence: 'desktop Chat GUI (app nan data)',
      liteTitle: 'GUI + agent uninstalli, data nan keep',
      liteDesc: 'App ke OpenAmer agent lap, kae konfig, chats, ke secrets keep n̄i reinstall bōk.',
      liteConsequence: 'Chat GUI ke OpenAmer agent (konfig, chats, ke secrets kae)',
      fullTitle: 'Kot̄a uninstalli',
      fullDesc: 'App, agent, ke data user kot̄a lap - konfig, chats, jobs schedule, secrets, logs.',
      fullConsequence: 'KOT̄A - Chat GUI, OpenAmer agent, ke konfig, chats, secrets, logs kot̄a'
    },
    billingUi: {
      threshold: 'Kōt',
      thresholdAria: 'Auto-refill kōt',
      reloadTo: 'Reload bōk',
      reloadToAria: 'Auto-refill reload bōk',
      turnOffQuestion: 'Auto-refill kōt?',
      turnOff: 'Kōt',
      disable: 'Kajik',
      openVerification: 'Buil pejjek in kadil',
      dismiss: 'Kajik',
      waiting: 'Rili nan link in kadil…',
      verifyToContinue: 'Kadil ñan dool',
      openPortal: 'Buil portal',
      currentPlan: 'Plan in rili',
      scheduled: 'Karon',
      downgrade: 'Kajik',
      backToBilling: 'Lok ñan kob',
      plans: 'Pepe ko',
      noPlans: 'Wañe plan ñeje ñan change ñan rili.',
      tryAgain: 'Kajik tok'
    },
    memoryProvider: {
      loadFailed: error => `Joñan in provider in keememej ear jab ļotak: ${error}`,
      retry: 'Kajik tok',
      loading: 'Loading settings in provider in memory...',
      settingsTitle: label => `${label} kōm̧m̧an ko`,
      pillSet: label => `${label} kōm̧m̧an`,
      pillUnset: label => `${label} jab kōm̧m̧an`,
      fullConfig: 'Config ñan full…'
    }
  },
  skills: {
    tabSkills: 'Kakwōn',
    tabToolsets: 'Wōn',
    tabHub: 'Wōr Kopol',
    all: 'Pōn',
    searchSkills: 'Tōkilā kakwōn...',
    searchToolsets: 'Tōkilā wōn...',
    refresh: 'Kōt kakwōn',
    refreshing: 'Kōt kakwōn',
    loading: 'Ka kakwōn...',
    noSkillsTitle: 'Kakwōn tōk kē',
    noSkillsDesc: 'Tōkilā lō yōllōn yōt kategōri.',
    noToolsetsTitle: 'Wōn p̄on tōk kē',
    noToolsetsDesc: 'Tōkilā lō yōllōn.',
    noDescription: 'Kōt wonm.',
    configured: 'Eman kōdedũ',
    needsKeys: 'Eman kī',
    visionModelHint: 'Bōjbon e wōi tō mōḷel kōdedũ ko — mōḷel eo bōj lōj kī nōn, kōt em lō provider.',
    visionModelLink: 'Bōjbon mōḷel ē Sēting → Mōḷel',
    skillsLoadFailed: 'Kakwōn kōt ka',
    toolsetsRefreshFailed: 'Wōn p̄on kōt ka',
    skillEnabled: 'Kakwōn eman',
    skillDisabled: 'Kakwōn kōd',
    toolsetEnabled: 'Wōn p̄on eman',
    toolsetDisabled: 'Wōn p̄on kōd',
    sortMostUsed: 'Eman wōi kōp',
    sortMostUsedDesc: '↓ Eman wōi kōp',
    sortLeastUsedAsc: '↑ Eman wōi dik',
    enableAll: 'Eman pōn',
    disableAll: 'Kōd pōn',
    disableUnused: 'Kōd em kōr',
    bulkNoChange: 'Kōt won tō bōj.',
    provenance: {
      agent: 'Wōt',
      bundled: 'Eman',
      hub: 'Kopol'
    },
    changesApplyNewSessions: 'Mōt āpplies e nī sessions.',
    skillUpdated: 'Kakwōn kōt',
    edit: 'Bōj',
    archive: 'Kōp',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets maroṇ`,
    configureToolset: label => `Kōnfigere ${label}`,
    toggleToolset: label => `Ukōt kein jerbal ko an ${label}`,
    appliesToNewSessions: name => `${name} lōk nōn session ro ruar.`,
    failedToUpdate: name => `Jab lōk apdeit ${name}`,
    sortAlpha: 'A ñan Z',
    bulkUpdated: count => `Apdeit ${count} ${count === 1 ? 'item' : 'items'} nōn session ro ruar.`,
    usageCount: count => `kōnke ${count}×`,
    emptyNoneFound: noun => `Jab ${noun} lōk`,
    emptyNothingMatches: query => `Jab juon mejel “${query}”.`,
    emptyNoneAvailable: noun => `Jab ${noun} maroṇ ijo.`,
    skillArchivedTitle: 'Skill archive',
    skillArchivedMessage: 'Restorable ilo openamer curator restore.',
    hub: {
      searchPlaceholder: 'Kōnne skill hub',
      search: 'Pukot',
      searching: 'Kōnne...',
      connectingHubs: 'Connecting nōn skill hubs...',
      connectedHubs: 'Hubs ro connected:',
      featured: 'Skills ro featured',
      landingHint: 'Kōnne hub nōn browse skills ro installable ilo official index, GitHub, ak community sources.',
      noResults: 'Ej jab skills ro matching ilo hub.',
      resultCount: (count, ms) => `${count} kōm̧m̧an${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kōmāne: ${sources}`,
      installed: 'Kōmāne',
      install: 'Kōm̧m̧an',
      installing: 'Kōmāne...',
      uninstall: 'Kōmāne',
      uninstalling: 'Kōmāne...',
      updateAll: 'Kōmāne kōmāne',
      updating: 'Kōmāne...',
      preview: 'Lale m̧okta',
      scan: 'Skan',
      scanning: 'Skan...',
      close: 'Kab',
      files: 'Jikin',
      noReadme: 'Skill in ej jab SKILL.md preview.',
      trust: {
        builtin: 'jikin',
        trusted: 'kautiej',
        community: 'komman'
      },
      verdictSafe: 'Kōmman',
      verdictCaution: 'Kautiej',
      verdictDangerous: 'Mej an kōnnaan',
      policyAllow: 'Kōmāne',
      policyAsk: 'Kaluu ñan kọnaan',
      policyBlock: 'Kōmāne blocked by policy',
      findings: count => `${count} lo${count === 1 ? '' : 's'}`,
      noFindings: 'Ej jab security findings.',
      installStarted: name => `Kọnaan ${name}...`,
      uninstallStarted: name => `Kwijet ${name}...`,
      updateStarted: 'Jela skills ro kọnaan...',
      actionFailed: 'Action in skill ej jab lọọk',
      actionLog: 'Log in action',
      loadFailed: 'Jikin jikuul ej jab lōd',
      previewFailed: 'Prebyū in jikuul ej jab lōk',
      scanFailed: 'Skēn in pād ilo jab lōk',
      searchFailed: 'Serch in hub ej jab lōk'
    },
    tabPlugins: 'Plugin ko',
    searchPlugins: 'Kōnne plugins...',
    pluginsCount: n => `${n} plugin ko`,
    pluginsEmptyTitle: 'Ej jab plugins',
    pluginsEmptyDesc: 'Install juon ilo Git repository ilo ijo — plugin in agent ej jab jino jela enable.',
    pluginsNoMatch: 'Ej jab plugin e kōnne ijo',
    pluginsLoadFailed: 'Ej maroṇ load plugins',
    pluginsInstall: 'Kōmman',
    pluginsInstallOk: name => `Plugin "${name}" emōj kōmman`,
    pluginsInstallFailed: 'Install ej jab lōk',
    pluginsInstallPlaceholder: 'owner/repo ak https://github.com/owner/repo',
    pluginsRescan: 'Kōṃṃan bwil',
    pluginsRescanFailed: 'Rescan ej jab lōk',
    pluginsStatusDisabled: 'jab enable',
    pluginsStatusEnabled: 'enable',
    pluginsSearchFailed: 'GitHub search ej jab lōk',
    pluginsDiscoverAction: query => `Kōnne GitHub nōn "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositori ko rej tag openamer-plugin ñan "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ej jab jikin ilo GitHub nōn "${query}" — search ej kōnne repository ro ilo openamer-plugin topic, ak unauthenticated GitHub search ej rate limited. Install owner/repo exact ilo ijo.`,
    pluginsStatusInactive: 'jab active',
    pluginsToggleFailed: 'Ej maroṇ jino state in plugin'
  },
  profiles: {
    renameMenu: 'Kabweben…',
    editSoul: 'Kabweben SOUL.md…',
    copySetup: 'Kōpwi setup',
    copying: 'E ōpwi...',
    modelLabel: 'Mōdel',
    skillsLabel: 'Abe',
    notSet: 'Eñ jer',
    soulDesc: 'Abe sistema prompt ke persona, ri kōnono nan kei profile.',
    soulOptional: 'Aelõ',
    soulPlaceholderCloned: 'E kōpwi',
    soulPlaceholderEmpty: 'Eñ',
    unsavedChanges: 'Abe ejjer',
    loadingSoul: 'Ōpwi SOUL.md...',
    emptySoul: 'SOUL.md eñ — ijawe persona...',
    saving: 'Ōpwi...',
    saveSoul: 'Ōpwi SOUL.md',
    deleteTitle: 'Kōn profile?',
    deleteDescPrefix: 'Alea ei ka kōn',
    deleteDescMid: 'ka rōk removed rekõy e',
    deleteDescSuffix: 'directory. Eĩ ka kōbweben.',
    deleting: 'E ōpwi kōn...',
    createDesc: 'Kein profil ri OpenAmer einpe eũ: konfigno, abe, ke SOUL.md.',
    nameLabel: 'Etan',
    cloneFrom: 'Kōpwi nan',
    cloneFromNone: 'Eñ (teine)',
    cloneFromDesc: 'E kōpwi konfigno, abe, ke SOUL.md nan profile ri rōkaj.',
    cloneFromDefault: 'Kōpwi nan profile ri default',
    cloneFromDefaultDesc: 'E kōpwi konfigno, abe, ke SOUL.md nan profile ri default.',
    nameRequired: 'Etan aelõ.',
    creating: 'E ōpwi kre...',
    createAction: 'Kre profile',
    renameTitle: 'Kabweben profile',
    renameDescPrefix: 'Kaba profile directory ke wrapper scripts wia',
    renameDescSuffix: '.',
    newNameLabel: 'Etan anew',
    renaming: 'E ōpwi kabweben...',
    created: 'E kre profile',
    renamed: 'E kabweben profile',
    deleted: 'E kōn profile',
    setupCopied: 'E kōpwi setup command',
    soulSaved: 'SOUL.md ḷo',
    failedLoad: 'Eñjŋa e ḷo profiles',
    failedDelete: 'Eñjŋa e ḷo profile',
    failedCopy: 'Eñjŋa e kọ̄ọd setup command',
    failedLoadSoul: 'Eñjŋa e ḷo SOUL.md',
    failedSaveSoul: 'Eñjŋa e wōt SOUL.md',
    failedCreate: 'Eñjŋa e ālan profile',
    failedRename: 'Eñjŋa e sopwōt profile',
    close: 'Kakōje profiles',
    nameHint: 'Lowercase letters, digits, hyphens, ak underscores. Must start with a letter or digit.',
    title: 'Profile ko',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Kōnnaan profile...',
    loading: 'Looj profile...',
    newProfile: 'Profile ri jidik',
    allProfiles: 'Profile ko ṃōttan',
    showAllProfiles: 'Kāāl profile ko ṃōttan',
    switchToProfile: name => `Jela ${name}`,
    manageProfiles: 'Kōmmōn profile ko…',
    actionsFor: name => `Jikin non ${name}`,
    color: 'Kalā…',
    colorFor: name => `Kalā non ${name}`,
    setColor: color => `Jino kalā ${color}`,
    autoColor: 'Aūto',
    noProfiles: 'Ej jab profile ak jidik.',
    selectPrompt: 'Kōnnaan profile non kāāl details eo.',
    refresh: 'Jidik profile ko',
    refreshing: 'Jidik profile ko',
    default: 'jeḷā',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Jukjuk im pād',
    defaultBadge: 'Jeḷā',
    rename: 'Jino jina',
    soulPlaceholder: mode => `Prompt / persona in system non profile in.
Jab jino juon bar juon non jolok ${mode} jeḷā.`,
    invalidName: hint => `Jina ejjelok. ${hint}`
  },
  composer: {
    transcribingDictation: 'Wajil kūjen',
    voiceDictation: 'Kūjen',
    speakReplies: 'Wajil lok',
    stopSpeakingReplies: 'Wōl wajil lok',
    lookupLoading: 'Ālōn…',
    lookupNoMatches: 'Ebwōk kin.',
    lookupTry: 'Jar',
    lookupOr: 'Wōa',
    commonCommands: 'Kāp marok',
    hotkeys: 'Buñ kei kūp',
    helpFooter: 'Eūbe kāp lap kan · Backspace kōm',
    commandDescs: {
      '/help': 'Pe kāp marok + buñ kei kūp',
      '/clear': 'Ṁe kūl ōt',
      '/resume': 'Kajek kūl mōtt',
      '/details': 'Tōk pe kāp',
      '/copy': 'Kōp ñib ri wōn lok kōr i kajeded',
      '/quit': 'Kōm OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'Kaai fail, fojer, URL, git',
      'composer.slash': 'Palette kāp slash',
      'composer.help': 'Kāp jikin kūt (kōmā ñib)',
      'composer.sendNewline': 'Pañ · Shift+Enter ñib',
      'composer.sendQueued': 'Pañ mōn eo tōk',
      'keybinds.openPanel': 'Buñ kei kūp marok',
      'composer.cancel': 'Kōm kūp ālle · kōm kōp',
      'composer.history': 'Pōp kūp ālle / kajeded'
    },
    attachUrlTitle: 'Kabat URL',
    attachUrlDesc: 'OpenAmer e pōd loki e kōpke ñib mōn nan.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kabat URL lap, ke',
    attach: 'Kabat',
    attachmentOnly: 'Mōn eo kak',
    emptyTurn: 'Mōn e pwel',
    editingInComposer: 'Ñib e kajelen',
    editingQueuedInComposer: 'Ñib mōn eo tōk e kajelen',
    queueEdit: 'Ñib',
    queueSendNext: 'Tōk',
    queueSend: 'Pañ',
    queueDelete: 'Kōmā',
    queueResume: 'Kajek',
    queueResumeTip: 'Eor pail kar Stop — kajek ñib mōn marok eo tōk',
    message: 'Naan',
    wakingProfile: profile => `Ej ruj ${profile}…`,
    placeholderStarting: 'Ej jino OpenAmer...',
    placeholderReconnecting: 'Bar kōttōpar ippān OpenAmer…',
    placeholderFollowUp: 'Lọkjet bar kōnono',
    newSessionPlaceholders: [
      'Ta kōj kōm̧m̧an?',
      'Letok juon jerbal ñan OpenAmer',
      'Ta eo kwoj ļōmņak ie?',
      'Kōmeļeļe ta eo kwoj aikuj',
      'Ta eo kōj aikuj kōm̧m̧an?',
      'Kajjitōk kōn men otemjej',
      'Kajim̧we kōn juon m̧wila'
    ],
    followUpPlaceholders: [
      'Lọkjet juon bar kōnono',
      'Kōpiliļo̧k joļo̧k kōmeļeļe',
      'Kōm̧m̧anļo̧k kajjitōk',
      'Ta eo ej itok?',
      'Kōpooḷ wōt',
      'Kōmālim ḷọk',
      'Kajimwe ak kōpooḷ'
    ],
    startVoice: 'Kāāḷḷiḷọk kōn̄a kōn ainikien',
    queueMessage: 'Kōm̧m̧an peej ilo lain',
    steer: 'Jepḷaaktok jerbal eo kiiō',
    stop: 'Kōjjeḷā',
    send: 'Jilkinḷọk',
    speaking: 'Ej kōn̄a',
    transcribing: 'Ej jeje ainikien',
    thinking: 'Ej ļōmņak',
    muted: 'Ejeḷọk ainikien',
    listening: 'Ej roñjake',
    muteMic: 'Kajjeḷọk ainikien maikrofon',
    unmuteMic: 'Kōṃṃan ainikien maikrofon',
    stopListening: 'Kōjemḷọk roñjake im jilkinḷọk',
    stopShort: 'Kōjemḷọk',
    endConversation: 'Kōjemḷọk kōnnaan kōn ainikien',
    endShort: 'Jemḷọk',
    stopDictation: 'Kōjemḷọk jeje kōn ainikien',
    queued: count => `${count} Ej kōttar`,
    queuedPaused: count => `${count} Ej kōttar — ej kōjemḷọk`,
    attachments: count => `${count} kōn${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'Mesej iitokon iokwo ejjāpā kōmāne',
    queueStuckBody: 'Kōmāne iitokon ejjāpā kōmāne. Ej jōjō iitokon — kōmāne iitokon kōmāne.',
    previewUnavailable: 'Preview ejjāpā kōmāne',
    previewLabel: label => `Kōn ${label}`,
    couldNotPreview: label => `Ejjāpā kōmāne preview ${label}`,
    removeAttachment: label => `Kōmāne ${label}`,
    dictating: 'Ej kōmāne',
    preparingAudio: 'Ej kōmāne audio',
    speakingResponse: 'Ej kōmāne response',
    readingAloud: 'Ej kōmāne',
    themeSuggestions: 'Suggestion theme desktop',
    noMatchingThemes: 'Ejjāpā theme ej kōmāne.',
    themeTryPre: 'Kōmāne ',
    themeTryPost: '.',
    attachLabel: 'Kabōn',
    files: 'Fāil…',
    folder: 'Fōlda…',
    images: 'Imēj…',
    pasteImage: 'Kabōn imēj',
    url: 'URL…',
    promptSnippets: 'Snippet in prompt…',
    tipPre: 'Tip: kōmāne ',
    tipPost: ' nike reference files inline.',
    snippetsTitle: 'Snippet ej prompt',
    snippetsDesc: 'Pick starter prompt nike kōmāne iitokon composer.',
    dropFiles: 'Drop files nike attach',
    dropSession: 'Drop nike link chat',
    snippets: {
      codeReview: {
        label: 'Review ej code',
        description: 'Audit change current nike regressions, dropped edge cases, kōmāne tests.',
        text: 'Please review bug, regressions, kōmāne tests.'
      },
      implementationPlan: {
        label: 'Plan ej implementation',
        description: 'Outline approach kōmāne code nike diff ej kōmāne focused.',
        text: 'Please kōmāne concise implementation plan kōmāne code.'
      },
      explainThis: {
        label: 'Kakōṃṃaan in',
        description: 'Walk through code ej kōmāne kōmāne link key files.',
        text: 'Please explain kōmāne ej kōmāne kōmāne point key files.'
      }
    },
    promptLab: {
      title: 'Laboratorium prompt',
      description: 'Ne searches, ilo browse na topic, ke save ke prompts ak.',
      searchPlaceholder: 'Ne searches ke prompts',
      saved: 'Ke prompts te save',
      savedEmpty: 'Wata ke prompt te save',
      topicsTitle: 'Ke topic',
      showLess: 'Ne lapwac ke',
      showMore: 'Ne wonpap ke',
      filterAll: 'Doo',
      filterCore: 'OpenAmer',
      filterOwn: 'Kei',
      empty: 'Wata prompt e match',
      emptyHint: 'Choose topic ije ke, ke clear search.',
      newPrompt: 'Prompt ap',
      newPromptTitle: 'Title',
      newPromptBody: 'Text ke prompt kuno [placeholders]',
      savePrompt: 'Save prompt',
      cancelPrompt: 'Kati',
      bookmark: 'Bookmark ke prompt',
      unsavePrompt: 'Kati bookmark',
      removePrompt: 'Kati prompt',
      suggestedByCore: 'E suggesti nan OpenAmer',
      createdByYou: 'E createi nan ke',
      insertHint: 'Rik a prompt, e bedi ilo composer',
      topics: {
        analyze: 'Analyze',
        ask: 'Abe',
        assist: 'Boke',
        followUp: 'Bujab',
        code: 'Kode',
        create: 'Kojel',
        edit: 'Kadok',
        learn: 'Sik',
        optimize: 'Woki',
        personalize: 'Ale',
        prepare: 'Bok',
        troubleshoot: 'Sik kar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Kojel AI-assisted analysis ne manual analysis [purpose] kepe: mwinono, rona, im method eo kar ke case eo.',
          title: 'Kojel AI ne manual analysis'
        },
        'compare-options': {
          body: 'List [Option A] ne [Option B] mwinono ne rona [project] kepe, criteria eo watek, mwad recommend tok eo ne reason eo.',
          title: 'Kajel options A ne B'
        },
        'compare-history': {
          body: 'Kojel [projects or approaches] wac [time range] kepe im karon lessons eo mwijukmwij still apply.',
          title: 'Kojel performance eo mwij'
        },
        'summarize-differences': {
          body: 'Summarize [tool 1] ne [tool 2] differences eo [use case] kepe table kepe: capability, cost, effort, risk.',
          title: 'Summarize tools eo differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] im kajel root cause ne side effect. Hypothesis eo neun check eo em falsify it.',
          title: 'Kajel cause ne symptom'
        },
        'measure-claim': {
          body: 'Nain claim eo [claim]. Define measurement eo em prove ne disprove it, mwad run it mwad report number eo.',
          title: 'Kojel claim ko measurement'
        },
        'clarify-scope': {
          body: 'Ka [task] implement ko, abe nain five questions eo im answers eo design eo mwijuk change.',
          title: 'Clarify ko build'
        },
        'challenge-assumptions': {
          body: 'Lister ko plan in ko [area] ej ko am lalepe. Kal mark ko ones ko verified ri aj ko ones ko guess ri.',
          title: 'Lalepe ko lalepe ko rilok'
        },
        'whats-missing': {
          body: 'Wape ko missing han ne [goal] ak done? Kal gap ko evidence, ko test, ko documentation, aj ko error handling, wekwe.',
          title: 'Wape ko missing waten'
        },
        'decision-record': {
          body: 'Writim ko decision record bu [decision]: ko context, ko options ko consideration, ko choice, ko consequence, aj ko wape ko ka reverse.',
          title: 'Writim ko decision record'
        },
        'second-opinion': {
          body: 'Dampi ko skeptical reviewer bu [plan or code]. Ko wona ko ka break malem? Aj ko wona ko guard ebilu eo kin?',
          title: 'Ale ko opinion ektin'
        },
        'plan-my-day': {
          body: 'Sortim ko open work in ko project hani ko impact, aj pilim ko tin ko I should do lolo, ko reason ko each.',
          title: 'Plan ko rani'
        },
        'summarize-thread': {
          body: 'Summarize ko conversation hani: ko decisions ko met, ko open questions, aj ko wape ko happen toki. Keep ko under 150 words.',
          title: 'Summarize ko thread hani'
        },
        'draft-reply': {
          body: 'Draft ko reply bu [message] ko lōm: short, factual, no filler. Kal ko tin ko I still need kin ri.',
          title: 'Draft ko reply'
        },
        checklist: {
          body: 'Kōlōm [goal] ko checklist ko ordered, ko verification step bu kach item, bwe ko ena ko ka mark done mwe mōt ko evidence.',
          title: 'Kōlōm hani ko checklist'
        },
        'meeting-notes': {
          body: 'Kōlōm ko notes hani ko action items, ko owner aj ko next step, mokaj kal ko wape ko undecided.',
          title: 'Notes ko actions'
        },
        'resume-work': {
          body: 'Read ko state in ko project hani, aj talōlōlō kin ko wona ko we stop, ko wape ko verified, aj ko next step ektin.',
          title: 'Kōlōm ko wona ko we stop'
        },
        'find-open-todos': {
          body: 'Search ko project hani ko TODO, FIXME, aj ko code paths ko half-finished, mokaj rankim ri ko risk ko bwe ko left alone.',
          title: 'Find ko open ends'
        },
        'recap-session': {
          body: 'Recap ko session ko latest bu [topic]: ko wape ko change on disk, ko wape ko claim waten, aj ko wape ko still need proof.',
          title: 'Recap ko session ko latest'
        },
        'catch-up-changes': {
          body: 'Show kin ko wape ko change in ko repo hani since [date or commit], aj separateim ko behaviour changes ri ko refactors aj ko formatting.',
          title: 'Kajiri emi nan emi kakem'
        },
        'restore-context': {
          body: 'Sakain akwe in [task] nan repo ke imi kajibi: emi kwalok, emi kwalok ju jar tested, imi kwalok emi pilaah.',
          title: 'Sakain akwe inmi'
        },
        'code-review': {
          body: 'Sakain emi kakem in talityar ke emi rikidok, emi kijamij edge case, imi kijamij test. Report emi lili nan severity, imi file ke line.',
          title: 'Sakain code'
        },
        'implementation-plan': {
          body: 'Kwaj emi plan in implementation mwe mokaj ju code: file, emi order nan kakem, risk, imi kwalok emi step in jar verified.',
          title: 'Plan in implementation'
        },
        'explain-this': {
          body: 'Explain kwalok ini works imi kwalj nan key file: entry point, data flow, imi part in emi kijamij kwalok.',
          title: 'Explain code ini'
        },
        'write-tests': {
          body: 'Kwaj test ini kakem in kijamij, imi kwalok ju fail mwe mokaj ju fix. Run ke show emi output.',
          title: 'Kwaj test in kijamij'
        },
        'find-bug': {
          body: 'Sakain kwalok [symptom] in happen. Saka emi hypothesis ju mwe, prove ke kill bu ke measurement, mwe mokaj ju change code.',
          title: 'Sakain bug'
        },
        'tighten-diff': {
          body: 'Sakain kakem ini ju emi diff in talityar emi lili ju solve emi man. List emi kwalok emi tito imi kwalok.',
          title: 'Bok emi diff lili'
        },
        'scaffold-feature': {
          body: 'Saka [feature] nan emi toot: data model, entry point, test ke docs. Lii file karo emi kwalaj.',
          title: 'Saka emi feature'
        },
        'write-readme': {
          body: 'Kwaj README ini project: emi kwalok, emi kwalok ju run, emi kwalok ju verify emi works, imi limit in emi mwan.',
          title: 'Kwaj README'
        },
        'api-endpoint': {
          body: 'Bwili emi endpoint in [resource]: route, validation, error case ke emi test ju mwe ju case. Follow emi pattern in kakain.',
          title: 'Bwili emi endpoint'
        },
        'ui-component': {
          body: 'Saka [component] ke emi primitive in kakain: state in loading, empty, error ke full, imi keyboard access.',
          title: 'Saka emi UI component'
        },
        'sample-data': {
          body: 'Saka sample data in mwijor nan [entity]: 20 row in mwe emi lale edge case in UI in talityar survive.',
          title: 'Saka sample data'
        },
        'rename-across': {
          body: 'Kue renoma [old name] ki [new name] nan kõr totoe, mõõt tests, docs mõõt config ko. Emlõñ list ena kõr kõr edit.',
          title: 'Kue renoma nan codebase ko'
        },
        'extract-function': {
          body: 'Kue kõr [block] ki function mõõt test. Emlõñ kõrõñ mõõt, kajõrõk mõõt name eni ñe right.',
          title: 'Kue kõr function'
        },
        'migrate-api': {
          body: 'Kue migrate [call site] ki [new API]. Emlõñ kõrõk behavior difference totoe, mõõt test mõõm mõõt.',
          title: 'Kue migrate ki API nue'
        },
        'update-deps': {
          body: 'Kue update [dependency] ki version kompatibele ñe upe, run checks, kajõrõk mõõt broke mõõt diff eo ñe fix.',
          title: 'Kue update dependencies'
        },
        'format-pass': {
          body: 'Kue run formatter nan [path] ki commit tokõr, kõrõk change ñe real eni em lõñ. Prove diff eni formatting only.',
          title: 'Formatter only pass'
        },
        'tour-codebase': {
          body: 'Kue ina tour codebase nan reading: files five eo explain most, nan order ñe, mõõt sentence tokõr mõõm.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Kue ina teach [concept] nan start nan [related thing] mõõt know, mõõt example worked mõõt trap tokõr.',
          title: 'Teach me the concept'
        },
        'trace-dataflow': {
          body: 'Kue trace [value] nan start eo enter system ki eo store mõõt render. Kue kajõrõk hop totoe nan file mõõt function.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Kue ina quiz nan [topic] mõõt questions five eo harder kõtõk, kajõrõk mõõt mõõt miss.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Kue ina reading list mõõt [topic]: sources primary ñe, mõõm mõõt answers mõõt mõõt does not.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Kue profile [path or function] kajõrõk costs three ñe upe mõõt numbers. Kue change tokõr mõõt measurement repeat.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Kue reduce token cost nan [prompt or request] mõõt half, mõõt kõrõk mõõt parts eo change answer. Emlõñ before mõõt after.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Kue design cache nan [call]: key, invalidation, staleness risk mõõt test eo prove read stale em lõñ.',
          title: 'Add a cache'
        },
        'query-tuning': {
          body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
          title: 'Tune the query'
        },
        'bundle-size': {
          body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
          title: 'Shrink the bundle'
        },
        'set-tone': {
          body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
          title: 'Set the tone'
        },
        'set-format': {
          body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
          title: 'Set the answer format'
        },
        'define-boundaries': {
          body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
          title: 'Remember this context'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'Read my style'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'Kōm̧m̧an smallest reproduction ne [bug] im kōm̧m̧an eōkōk. Iloj̧ kōm̧m̧an repro eōkōk, ejjābar kōm̧m̧an fix.',
          title: 'Kōm̧m̧an reproduction'
        },
        'read-stacktrace': {
          body: 'Kōm̧m̧an read stack trace nī, kōm̧m̧an name first frame n̄an ejāñin kōm̧m̧an, im kōm̧m̧an say state n̄an code lo.',
          title: 'Read stack trace'
        },
        'flaky-test': {
          body: 'Kōm̧m̧an find out why [test] ej flaky: timing, shared state, im environment? Report evidence, im kōm̧m̧an fix cause.',
          title: 'Tame flaky test'
        },
        'env-diff': {
          body: 'Compare environment [thing] ej work im environment ej fail: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'State nī ej broken: [symptom]. Find out what ej intact, back it up, im repair wāne step at a time.',
          title: 'Recover broken state'
        }
      }
    }
  },
  cron: {
    close: 'Ṭoḷ cron',
    title: 'Kāto kākōj',
    search: 'Cron jobs rōk...',
    loading: 'Cron jobs aldar...',
    states: {
      enabled: 'pōp',
      scheduled: 'kāto',
      running: 'aldar',
      paused: 'wōr',
      disabled: 'e pōp',
      error: 'jik',
      completed: 'aōl'
    },
    deliveryLabels: {
      local: 'Desktop akka',
      email: 'Kēl',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Rii kāto',
      weekdays: 'Mande–Fraide',
      weekly: 'Rii wik',
      monthly: 'Rii month',
      hourly: 'Rii hour',
      'every-15-minutes': 'Rii 15 minutes',
      custom: 'Nok'
    },
    scheduleHints: {
      daily: 'Rii kāto 9:00 AM ka',
      weekdays: 'Mande–Fraide 9:00 AM ka',
      weekly: 'Rii Mande 9:00 AM ka',
      monthly: 'Rii month wōrō kāto 9:00 AM ka',
      hourly: 'Rii hour wōrō',
      'every-15-minutes': 'Rii 15 minutes',
      custom: 'Cron syntax ke kāto kāto'
    },
    days: {
      '0': 'Sande',
      '1': 'Mande',
      '2': 'Juje',
      '3': 'Wōnje',
      '4': 'Taije',
      '5': 'Bōraide',
      '6': 'Jalōde',
      '7': 'Jāde'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `raan ${value}`,
    everyDayAt: time => `Raan ṃōttan ilo ${time}`,
    weekdaysAt: time => `Raan kōṃṃool ilo ${time}`,
    everyDayOfWeekAt: (day, time) => `Ṃōttan ${day} ilo ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Allōn ilo raan ${dayOfMonth} ilo ${time}`,
    topOfHour: 'Ilo jikin juon kōnnaan',
    everyHourAt: minute => `Juon kōnnaan ilo :${minute}`,
    newCron: 'Cron ri jidik',
    emptyDescNew:
      'Kōmmane juon buromōj n̄an kōnnaan ilo juon cron kōnnaan. OpenAmer e kōnnaan e ar tokāin result ko ilo ia eo kwōj kōṃṃane.',
    emptyDescSearch: 'Kāālōt juon search query eo ekkā.',
    emptyTitleNew: 'Ej jab job ko kōmmane ak jidik',
    emptyTitleSearch: 'Ej jab matches',
    last: 'Loin:',
    next: 'Raik:',
    noRuns: 'Ej jab runs ak jidik',
    manage: 'Kōmmane',
    showRuns: 'Kāālōt runs',
    hideRuns: 'Kōjje runs',
    runHistory: 'History eo an runs',
    actionsFor: title => `Action ko n̄an ${title}`,
    actionsTitle: 'Action ko an cron job',
    resume: 'Kōnnaan cron',
    pause: 'Jab kōnnaan cron',
    resumeTitle: 'Kōnnaan',
    pauseTitle: 'Jab kōnnaan',
    triggerNow: 'Kōnnaan kōnkein',
    edit: 'Jino cron',
    deleteTitle: 'Kōjje cron job?',
    deleteDescPrefix: 'In kōjje ',
    deleteDescSuffix: ' permanently. E jabbōk kōnnaan kōnkein.',
    deleting: 'Kōjje...',
    resumed: 'Cron e kōnnaan',
    paused: 'Cron e jab kōnnaan',
    triggered: 'Cron e kōnnaan',
    deleted: 'Cron e kōjje',
    created: 'Cron e jidik',
    updated: 'Cron e jino',
    failedLoad: 'Ej jab load cron jobs',
    failedUpdate: 'Ej jab jino cron job',
    failedTrigger: 'Ej jab trigger cron job',
    failedDelete: 'Ej jab kōjje cron job',
    failedSave: 'Ej jab jolok cron job',
    editTitle: 'Jino cron job',
    createTitle: 'Cron job ri jidik',
    editDesc:
      'Kāālōk laajrak eo, kajjitōk eo, ak jikin jilkinļọk eo. Oktak ko renaaj jerbal ilo iien jerbal eo tok juon.',
    createDesc:
      'Kōlaajrak juon kajjitōk bwe en jerbal make. Kōjerbal kien jeje in cron ak juon naan einwōt "aolep 15 minit".',
    nameLabel: 'Etan',
    namePlaceholder: 'Kōmeļeļe in jibboñ',
    promptLabel: 'Kajjitōk',
    promptPlaceholder: 'Kōmelimļo̧k kōnono ko ijjañin riiti ilo Slack im jilkinwaj ñan e imeļ kōn 5 ko raorōktata...',
    frequencyLabel: 'Ewi joñan an walok',
    deliverLabel: 'Jilkinļo̧k ñan',
    deliverNeedsHomeChannel: 'karōk juon jikin kōnono eo am mokta',
    modelLabel: 'Joñak',
    modelDefault: 'Eo emōj karōke (joñak ñan aolep)',
    customScheduleLabel: 'Jikejōl eo kwōj karōke',
    customPlaceholder: '0 9 * * * ak raan in jerbal ko ilo 9 awa in jibboñ',
    customHint: 'Jeje in Cron, ak naan ko einwōt "kajjojo awa" ak "raan in jerbal ko ilo 9 awa in jibboñ".',
    optional: 'Elōñ am kālet',
    promptRequired: 'Kwōj aikuj likūt juon kajjitōk.',
    promptScheduleRequired: 'Kwōj aikuj likūt juon kajjitōk im juon jikejōl.',
    scheduleRequired: 'Aikuj karōk iien eo.',
    scriptOnlyEditHint: 'Jerbal in jeje wōt (ejjeļọk kajjitōk ñan AI). Nōmba in jerbal:',
    saveChanges: 'Kōjparok oktak ko',
    createAction: 'Kōmman jerbal eo ej bar kōmman ilo iien ko emōj karōki',
    tabs: {
      jobs: 'Jerbal ko',
      blueprints: 'Būlaan ko'
    },
    blueprints: {
      tab: 'Būlaan ko',
      startFrom: 'Jino jān',
      custom: 'Karōk am make',
      subtitle: 'Jerbal ko rej kōmman make im rej pojak',
      dialogDesc: 'Kadedelok meļeļe ko im karōk iien eo.',
      scheduleIt: 'Karōk iien eo',
      scheduling: 'Karōk ien...',
      scheduled: 'Emōj karōk ien ñan pilaen eo',
      loading: 'Bōk pilaen ko...',
      failedLoad: 'Kar jab maroñ bōk pilaen ko',
      emptyTitle: 'Ejjeḷọk pilaen',
      emptyDesc: 'Ejjeḷọk pilaen in jerbal make ilo jikin jerbal in itulik in.'
    }
  },
  install: {
    incompleteTokenTest: 'Ijirim session token ri mokaj test gateway.',
    testConnection: 'Test akōñ',
    applyRemote: 'Kar bu reconnect',
    backToSetup: 'Bōñ',
    failedTitle: 'Installation kōt',
    settingUpTitle: 'Bu setup OpenAmer Agent',
    finishingTitle: 'Bu finiš',
    failedDesc:
      'Iñ step installation emi kōt. Ma Windows, kadi a kwanij OpenAmer CLI wala desktop instance. Bōñ OpenAmer instance emi i ōman, mwe idi retry. Ri details alla wala desktop log ri transcript complete.',
    activeDesc:
      'Kadi a setup ein omwin. OpenAmer installer emi download dependencies, konfigur machine. Launch ri ma rankin emi bōñ kadi step.',
    fetchingManifest: 'Eñaro installer manifest...',
    hideOutput: 'Ijō installer output',
    noOutput: 'Output api.',
    cancelling: 'Bu cancel...',
    cancelInstall: 'Cancel installation',
    transcriptSaved: 'Transcript complete mar diar',
    copiedOutput: 'Kopied!',
    copyOutput: 'Kopied output',
    reloadRetry: 'Reload bu retry',
    stageStates: {
      pending: 'Ejjab bellok',
      running: 'Install ej komman',
      succeeded: 'Emōj',
      skipped: 'Ejjab kōjerbal',
      failed: 'Ekar jab dedelok'
    },
    oneTimeTitle: 'OpenAmer aikuj install juon alen wōt',
    unsupportedDesc: platform =>
      `Install eo an alen jinoin ej jab bellok ilo ${platform} kiiō. Bellok Terminal im run command eo ijin ilal, innem bar jino app in. Jino ko tokālik renaj jab aikuj kōmman men in.`,
    installCommand: 'Command in install',
    copyCommand: 'Kopi komand',
    viewDocs: 'Lale dokument in install',
    installTo: 'Enāj install ñan',
    retryAfterRun: 'Iaar kōmmane -- bar kajjioñ',
    setupChoiceTitle: 'Kōmman OpenAmer Desktop',
    setupChoiceDesc:
      'Kōkajjoñe app in ñan juon OpenAmer gateway eo kwōj kōmmane kiiō, ak install OpenAmer ilo computer in.',
    connectExistingTitle: 'Kōkajjoñe ñan OpenAmer eo epād',
    connectExistingShort: 'Kōkajjoñe eo epād',
    connectExistingDesc:
      'Kōjerbal juon backend remote kōn juon session token ak sign-in ilo browser. Ejjeḷọk local install enāj jino.',
    installLocalTitle: 'Install OpenAmer ilo computer in',
    installLocalDesc: 'Download OpenAmer, kōmman Python environment eo an, im kōmmane backend eo ilo computer in.',
    localStartUnavailable: 'Local installation eo eñak jino. Bar jino OpenAmer Desktop im bar kajjioñ.',
    remoteSetupTitle: 'Kōkajjoñe ñan OpenAmer eo epād',
    remoteSetupDesc:
      'Kōketak URL eo aṃ an gateway. OpenAmer Desktop enaaj etale eḷañe eaikuj token ak browser sign-in.',
    remoteUrlTitle: 'URL eo an Gateway',
    remoteUrlDesc: 'Kōjerbal base URL eo an gateway eo an OpenAmer, kōmļoñ https:// ñe remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ej etale kōmmeļeļe eo an gateway...',
    probeError: 'Eban kar erre ippān gateway eo an OpenAmer.',
    identityProvider: 'provider eo aṃ an identity',
    authTitle: 'Kōmmeļeļe',
    authNeedsOauth: provider => `Kōketak ippān ${provider} ṃokta jān aṃ etale gateway in.`,
    authSignedIn: 'Kōketak ilo browser ekar karōk.',
    connected: 'Ear kōnājne',
    signIn: 'Kōketak',
    signInWith: provider => `Kōnne ilo ${provider}`,
    enterUrlFirst: 'Kōnne URL in gateway ijo.',
    signInIncomplete: 'Window in kōnne ilo e jab jino ǃan ke kileplep e kar wōn.',
    tokenTitle: 'Token in session',
    tokenDesc: 'Jino token in session ilo remote gateway .env file.',
    pasteSessionToken: 'Jino token in session',
    incompleteSignInTest: 'Kōnne ilo ǃan ke test e gateway in OAuth-gated in.',
    testSucceeded: (baseUrl, version) => `Jab jino ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ilo ${total} step kar wōn`,
    currentStage: stage => ` -- ijo: ${stage}`,
    error: 'Bōb',
    showOutput: 'Kāālō output in installer',
    lines: count => `${count} lin${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ka OpenAmer Agent setup',
    headerDesc: 'Konekt model provider ri mokaj chat. Kadi a provider emi juñ click tok.',
    preparingInstall: 'OpenAmer emi finiš installation. Kadi a run ri mokaj 60 seconds tōtō.',
    lookingUpProviders: 'Eñaro providers...',
    otherProviders: 'Providers tōtō',
    haveApiKey: 'Īna ri API key',
    chooseLater: 'Īwa provider mokaj lokje',
    featuredPitch: 'Subscription tok, 300+ frontier model — ri mokaj OpenAmer',
    openRouterPitch: 'Key tok, model kappij hundreds — default mōm',
    apiKeyOptions: {
      fireworks: {
        description: 'Direct access ri model emi Fireworks AI host.',
        short: 'kak model API'
      },
      openrouter: {
        short: 'key tok, model kōtō',
        description: 'Host model hundreds ri key tok. Default mōm ri installation tuta.'
      },
      openai: {
        description: 'Direct access ri OpenAI model.',
        short: 'Model GPT-class'
      },
      gemini: {
        short: 'Model Gemini',
        description: 'kak access to Google Gemini models.'
      },
      xai: {
        short: 'Model Grok',
        description: 'kak access to xAI Grok models.'
      },
      local: {
        short: 'kōnān-eo',
        description: 'Kōmāne OpenAmer ilo local endpoint OpenAI-compatible (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    starting: 'Jap OpenAmer…',
    collapse: 'kak',
    recommended: 'Rekomend',
    connected: 'konekta',
    fireworksPitch: 'kak model API — Fireworks-hosted frontier models',
    backToSignIn: 'Kōmāne iakwe',
    getKey: 'Rūmāne key',
    replaceCurrent: 'Kōmāne value',
    pasteApiKey: 'Peist API key',
    localApiKeyPlaceholder: 'API key (optional — only if endpoint nōmāne)',
    couldNotSave: 'Ejjab kōmāne credential.',
    connecting: 'Konektin',
    update: 'Updeit',
    flowSubtitles: {
      pkce: 'Kōmāne browser nōn sign in, nōn kōmāne ijo',
      device_code: 'Kōmāne verification page ilo browser — OpenAmer ej connect automatically',
      external: 'Kwejbarok juon alen ilo terminal eo am, innem jilkintok wot bwe kwon jab dewōt juon am'
    },
    startingSignIn: provider => `Jino kōnono ilo ${provider}...`,
    verifyingCode: provider => `Etale code eo am ibben ${provider}...`,
    connectedProvider: provider => `${provider} ej kōnaan`,
    connectedPicking: provider => `${provider} ej kōnaan. Kōmadmōde model eo elaplok...`,
    signInFailed: 'Ejjelok kōnaan. Kōnaan bar juon alen.',
    pickDifferentProvider: 'Kōmālim juon provider eo jet',
    signInWith: provider => `Kōnaan ibben ${provider}`,
    openedBrowser: provider => `Kim kōmālim ${provider} ilo browser eo am.`,
    authorizeThere: 'Kōmālim OpenAmer ilo ia.',
    copyAuthCode: 'Copy code eo ñan kōmālim im paste ijin ilo laaj.',
    pasteAuthCode: 'Paste code eo ñan kōmālim',
    reopenAuthPage: 'Re-open pāj authorization',
    autoBrowser: provider =>
      `Kwon kōmāne ${provider} ilo browser nne. Authorize OpenAmer ijo im̧m̧an konekt automatically — kwōj̧̧ jān kōpi atau paste.`,
    reopenSignInPage: 'Re-open pāj sign-in',
    waitingAuthorize: 'Kōmāne authorization...',
    externalPending: provider =>
      `${provider} ej login ilo CLI eo an make. Kommane command in ilo terminal, innem bar eok im jilian "Ij login":`,
    signedIn: 'Kwon sign in',
    deviceCodeOpened: provider => `Kwon kōmāne ${provider} ilo browser nne. Enter kod nne ijo:`,
    reopenVerification: 'Re-open pāj verification',
    copy: 'Kopije',
    defaultModel: 'Model default',
    freeTier: 'Tier free',
    pro: 'Professional',
    free: 'Ejjelok wonnen',
    price: (input, output) => `${input} ilo / ${output} jako ñan kajjojo Mtok`,
    change: 'Ukōt',
    startChatting: 'Jino',
    docs: provider => `${provider} dokument`
  },
  preview: {
    overwrite: 'Kojales',
    discardReload: 'Kaukana &= karon',
    console: {
      deselect: 'Kaukana riak',
      select: 'Kajiri riak',
      copyFailed: 'Ewein la konsol',
      copyEntry: 'Koped riak ine',
      sendEntry: 'Sende riak ine chat',
      resize: 'Kajugwe konsol',
      title: 'Konsol',
      sendToChat: 'Sende chat',
      copySelected: 'Koped riak k clipboard',
      copyAll: 'Koped rekafun k clipboard',
      copy: 'Koped',
      clear: 'Kikau',
      empty: 'Emi jarro konsol melel.',
      promptHeader: 'Konsol:',
      sentTitle: 'Sendeseng ne chat',
      messages: count => `${count} kōnono ko ilo console`,
      selected: count => `Em̧ōj kelet ${count}`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} eokaj kōmāne ijo composer`
    },
    web: {
      appFailedToBoot: 'Ejej la app',
      serverNotFound: 'Emi lap server',
      failedToLoad: 'Ejej la loading',
      tryAgain: 'Doko fulfillment',
      restarting: 'OpenAmer emi restart...',
      askRestart: 'Singe OpenAmer emi server restart',
      restartingTitle: 'Emi restart server',
      restartingMessage: 'OpenAmer emi kajiki wape. Nono konsol ne progress.',
      restartFailed: 'Ejej la server restart',
      hideConsole: 'Hide konsol',
      showConsole: 'Show konsol',
      hideDevTools: 'Hide DevTools',
      openDevTools: 'Open DevTools',
      unknownError: 'Error emi unknown',
      restartedTitle: 'Restart server',
      reloadingNow: 'Emi reload preview dok.',
      restartFailedTitle: 'Ejej la preview restart',
      restartFailedMessage: 'OpenAmer eweinelaij restart server.',
      stillWorking:
        'OpenAmer emi kajiki tok, aban emi result restart emi men arrived. Server command emi men run wape.',
      workspaceReloading: 'Ko workspace e ja lap, emwen ko preview.',
      moduleMimeDescription:
        'Module scripts emi served wrong MIME type. Weti emi static file server emi serve Vite/React app, tababwe emi project dev server.',
      unreachableDescription: 'Emi lap page.',
      lookingRestart: taskId => `OpenAmer ej kōm̧m̧an search preview server nnan restart (${taskId})`,
      startRestartFailed: message => `Ejjabro start server restart: ${message}`,
      finishedRestarting: message => `OpenAmer ej finish restart preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart server emeto: ${message}`,
      fileChanged: url => `File e-kōm̧m̧an change, reloading preview: ${url}`,
      filesChanged: (count, url) => `${count} file change, reloading preview: ${url}`,
      watchFailed: message => `Ejjabro watch preview file: ${message}`,
      loadFailedConsole: (code, message) => `Load emeto ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Bukōt ${url}`,
      fallbackTitle: 'Lale'
    },
    tab: 'Lale ṃokta',
    closeTab: label => `Kōttōm ${label}`,
    closeOthers: 'Kōttōm jet',
    closeToRight: 'Kōttōm ñan anm̧aan',
    closeAll: 'Kōttōm aolep',
    closePane: 'Kōttōm pāne in lale ṃokta',
    loading: 'Ej jibad lale ṃokta',
    unavailable: 'Lale ṃokta ejjelok',
    opening: 'Ej kōjep...',
    hide: 'Kōjab',
    openPreview: 'Kōjep lale ṃokta',
    openInBrowser: 'Kōjep ilo brausa',
    linkHint: '⌘/Ctrl-click nnan preview pane',
    sourceLineTitle: 'Klik nnan select · shift-klik nnan extend · drag nnan composer',
    source: 'SORSOR',
    renderedPreview: 'KADRIL',
    diff: 'ŌKŌJKAN',
    unknownSize: 'size ejjāp kōmāne',
    binaryTitle: 'Inin ej binary file',
    binaryBody: label => `Previewing ${label} ej kōmāne eok n̄an text ejjāp kōmāne`,
    largeTitle: 'File inin ej large',
    largeBody: (label, size) => `${label} ej ${size}. OpenAmer ej kōmāne eok n̄an first 512 KB`,
    previewAnyway: 'Kadril ak',
    truncated: 'Ej kōmāne eok n̄an first 512 KB',
    noInlineTitle: 'Ejjel juon preview ilo lain',
    noInlineBody: mimeType => `${mimeType || 'This file type'} emaroñ bar kobaake einwōt wāween kōmelele.`,
    edit: 'Ukōt',
    editing: 'Kōm̧m̧an ukōt',
    unsavedChanges: 'Ukōt ko rejjab kōjparok',
    saveFailed: message => `Ejjabro save: ${message}`,
    diskChangedTitle: 'File eo em̧ōj ukōt ilo disk',
    diskChangedBody:
      'File inin ej change sossok an kōm̧m̧an open. Overwrite it with your version, or discard your edits and reload?'
  },
  shell: {
    statusbar: {
      contextUsage: 'Uhum',
      contextUsagePanel: {
        categories: {
          conversation: 'Kajeded',
          memory: 'Memori',
          rules: 'Kole',
          skills: 'Kõ',
          subagent_definitions: 'Kõlle',
          system_prompt: 'Kaajit m|pprompt',
          tool_definitions: 'Kaajit jer',
          mcp: 'MCP'
        },
        empty: 'Eñ uhumu detta',
        loading: 'Kabilib,...',
        title: 'Uhumu uhum',
        percentFull: percent => `${percent}% Eōr`,
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Ūm uhumu',
      session: 'Kajeded',
      runtimeSessionElapsed: 'Kajeded aelõ',
      yoloOn: 'YOLO on — emiñ kõjje koommam. Click to turn off. Shift+click toggles it globally.',
      modelNone: 'Eñ',
      noModel: 'Eñ model',
      switchModel: 'Emiñ model',
      openModelPicker: 'Emiñ model',
      modelPinned: 'Kõm dinu; kajeded ñewe to keeni Settings eñ',
      unknown: 'Jaje',
      restart: 'Bar jino',
      update: 'Kōm̧m̧an kāāl',
      updateInProgress: 'Ej kōm̧m̧an kāāl',
      commitsBehind: (count, branch) => `${count} kōm̧m̧an${count === 1 ? '' : 's'} ilōn̄ ${branch}`,
      desktopVersion: version => `OpenAmer tōtō v${version}`,
      backendVersion: version => `Pein jerbal v${version}`,
      clientLabel: version => `Ri kōjerbal v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kōnān: ${host}`,
      connectionCloud: host => `Kōl: ${host}`,
      connectionCloudTooltip: host => `Kuwōt ko OpenAmer Cloud ilo ${host} · kōttōbar ñan loori`,
      connectionSshTooltip: host => `Kuwōt ilo SSH ñan ${host} · kōttōbar ñan loori`,
      connectionRemoteTooltip: host => `Kuwōt ñan remote backend ${host} · kōttōbar ñan loori`,
      backendLabel: version => `tōtō v${version}`,
      commit: sha => `Kōmmit ${sha}`,
      branch: branch => `Raan ${branch}`,
      closeCommandCenter: 'Kōtlok Command Center',
      openCommandCenter: 'Bōk Command Center',
      showTerminal: 'Lale terminal',
      hideTerminal: 'Kōjōk tāminōl',
      gateway: 'Kōjān eḷḷañ',
      gatewayReady: 'Pojak',
      gatewayNeedsSetup: 'Kōṃṃan waj',
      gatewayChecking: 'Ej lale',
      gatewayConnecting: 'Ej kōttōpar',
      gatewayOffline: 'Jab ilo lain',
      gatewayRestarting: 'Ej bar jino…',
      gatewayTitle: 'Tōōl in kōjān eḷḷañ in inferens OpenAmer',
      agents: 'Rūkōṃṃan',
      closeAgents: 'Kōdọọlọk rūkōṃṃan',
      openAgents: 'Kajjok rūkōṃṃan',
      subagents: count => `${count} ri-jerbal ippān${count === 1 ? '' : 's'}`,
      failed: count => `${count} jab tōprak`,
      running: count => `${count} ej jerbal`,
      cron: 'Jouj',
      openCron: 'Kōpeļļo̧k jerbal in Cron',
      webhooks: 'Webhook ko',
      openWebhooks: 'Kōpeļļo̧k webhook ko',
      starmap: 'Graph in Kememej',
      openStarmap: 'Kōpeļļo̧k graph in kememej',
      turnRunning: 'Ej jerbal',
      currentTurnElapsed: 'Iien in kiin eļļā',
      yoloOff: 'YOLO off — klik eo nnan auto-approve dangerous commands. Shift+klik toggles it globally.',
      modelTitle: (provider, model) => `Mōdāl · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Controls eo window',
    paneControls: 'Controls eo pane',
    appControls: 'Controls eo app',
    modelMenu: {
      search: 'Serch models',
      noModels: 'Ej jab model ear lōk',
      editModels: 'Kōm̧m̧an m̧ōdel…',
      refreshModels: 'Kōm̧m̧an mōdel',
      fast: 'Kōm̧m̧an'
    },
    modelOptions: {
      noOptions: 'Ej jab options nōn model in',
      options: 'Kōm̧m̧an',
      thinking: 'Mēļe',
      fast: 'Kōm̧m̧an',
      effort: 'Kōm̧m̧an',
      minimal: 'Kōm̧m̧an',
      low: 'Kōm̧m̧an',
      medium: 'Eḷḷap jidik',
      high: 'Aetok',
      xhigh: 'Aetokļo̧k',
      max: 'Joñan tata',
      ultra: 'Aetoktata',
      updateFailed: 'Model option update ej jab lōk',
      fastFailed: 'Fast mode update ej jab lōk'
    },
    gatewayMenu: {
      gateway: 'Kietwei',
      connected: 'Kōnnekt',
      connecting: 'Kōnnekt',
      offline: 'Jab ilo lain',
      inferenceReady: 'Ej pojak ļōmņak',
      inferenceNotReady: 'Inference ej jab ready',
      checkingInference: 'Check inference',
      disconnected: 'Ej jab kōnnekt',
      openSystem: 'Buka panel system',
      connection: label => `Konek: ${label}`,
      recentActivity: 'Activity recent',
      viewAllLogs: 'Lale aolep log ko →',
      messagingPlatforms: 'Platform ko an kōnnaan'
    },
    approvalMode: {
      title: 'Mood in kōjepḷaak',
      ariaLabel: mode => `Mood in kōjepḷaak: ${mode}`,
      manual: 'Kōn pein',
      manualDescription: 'Kajjitōk ṃaan jerbal ko rej aikuj kōjepḷaak',
      smart: 'Melet',
      smartDescription: 'Kōn make lale kōm̧m̧an ko im kajitōk ñe aikuj',
      off: 'Jōōk',
      offDescription: 'Kōm̧m̧an ejjelok kajitōk ñan kōtōpar'
    }
  },
  rightSidebar: {
    aria: 'Pãlõm',
    panelsAria: 'Pãlõm panel',
    files: 'Failim',
    noFolderSelected: 'Eñ folder',
    changeCwdTitle: 'Emiñ kajeded eno folder',
    remotePickerTitle: 'Emiñ folder',
    remotePickerSelect: 'Emiñ folder',
    openFolder: 'Emiñ folder',
    refreshTree: 'Emiñ tree',
    collapseAll: 'Emiñ folder ñewe',
    previewUnavailable: 'Eñ waહõ',
    noProjectTitle: 'Eñ project',
    noProjectBody: 'Emiñ project kei eno files to review changes.',
    noProjectOpen: 'Eñ project open',
    noDiffs: 'Eñ changes',
    unreadableTitle: 'Eñ waaj',
    terminal: 'Jikin kōmman',
    remotePickerDescription: 'Lale folder ko ilo backend eo emōkaj.',
    folderTip: cwd => `${cwd} — kiliki bwe kwōn ukōt folder`,
    couldNotPreview: path => `Ejjabro preview ${path}`,
    unreadableBody: error => `Ejjabro read folder inin (${error}).`,
    emptyTitle: 'Ejjab wor',
    emptyBody: 'Folder inin ej empty.',
    treeErrorTitle: 'Bōd in tiri',
    treeErrorBody: 'File tree ej m̧aņaņ an rendering folder inin.',
    tryAgain: 'Kajjōkḷọk',
    loadingTree: 'Ej loḷọk tiri in file',
    loadingFiles: 'Ej loḷọk file ko',
    terminalHide: 'Kōpoḷọk tāmināl',
    terminalsAria: 'Tāmināl ko',
    terminalNew: 'Tāmināl kāāl',
    terminalCloseOthers: 'Kōdọọk ko jet',
    terminalCloseAll: 'Kōdọọk aolep',
    addToChat: 'Kōaikujḷọk ñan kōnnaan'
  },
  commandCenter: {
    pinSession: 'Kōpein jejin',
    unpinSession: 'Kōtlọk pein jejin',
    exportSession: 'Kōm̗akūt jejin',
    deleteSession: 'Kōpili jejin',
    noSessions: 'Jaab jejin ñan iien in.',
    gatewayRunning: 'Gateway in kōnnaan ej jerbal',
    gatewayStopped: 'Gateway in kōnnaan ej jab jerbal',
    restartGateway: 'Bar jino gateway',
    gatewayRestartFailed: 'Bar jino gateway ebōd.',
    updateOpenAmer: 'Kōbar OpenAmer',
    actionRunning: 'ej jerbal',
    actionDone: 'eṃṃōj',
    actionFailed: 'ebōd',
    actionStartedWaiting: 'Jerbal ejino, ej kōttar status...',
    loadingStatus: 'Ej lōdin status...',
    recentLogs: 'Bok kāāl',
    noLogs: 'Jaab bok kar lōdin.',
    statSessions: 'Jejin ko',
    statApiCalls: 'Kōnnaan API',
    statTokens: 'Tōken i lowa/i wōj',
    statCost: 'Aeḷōk estimate',
    loadingUsage: 'Ej lōdin jerbal...',
    retry: 'Bar kajion',
    dailyTokens: 'Tōken raan',
    input: 'I lowa',
    output: 'I wōj',
    noDailyActivity: 'Jaab jerbal in raan.',
    topModels: 'Model ko tọp',
    noModelUsage: 'Jaab model kar jerbal.',
    topSkills: 'Skill ko tọp',
    noSkillActivity: 'Jaab skill kar jerbal.',
    logFile: 'File in bok',
    logSearchPlaceholder: 'Filter line in bok...',
    maintenance: {
      runOps: 'Diagnos',
      doctor: 'Jino doctor',
      doctorDesc: 'Kōm̗m̗an health-check install, config, im provider ko',
      securityAudit: 'Audit in security',
      securityAuditDesc: 'Scan config im skill ko ñan setting in risk',
      backup: 'Kōm̗m̗an backup',
      backupDesc: 'Zip jikuul, melele, skill, im sesin',
      debugShare: 'Jidik share',
      debugShareDesc: 'Jidik ripoot + log, lōk link ko share (auto-delete ilo 6h)',
      debugShareRunning: 'Jidik ripoot ak log...',
      debugShareLinks: 'Share link ko',
      debugShareFailed: 'Jidik share jab lomnak',
      copyLink: 'Kopie link',
      linkCopied: 'Link kopie',
      curator: 'Skill kurator',
      curatorDesc: 'Review background im archive skill ko agent ko rej jemlok',
      curatorPaused: 'Jab lomnak',
      curatorActive: 'Lomnak',
      curatorDisabled: 'Jab lomnak',
      curatorLastRun: when => `Kar jerbal āliktata ${when}`,
      curatorNeverRan: 'Jab lomnak',
      pause: 'Jab lomnak',
      resume: 'Lomnak wōt',
      runNow: 'Lomnak kio',
      memoryData: 'Deta memory',
      memoryDataDesc: 'File memory built-in rej inject ilo session ak',
      memoryProvider: name => `Provider lomnak: ${name}`,
      builtinMemory: 'pād ilo',
      memoryFile: 'Memory agent (MEMORY.md)',
      userFile: 'Profile user (USER.md)',
      bytes: size => size,
      empty: 'bwebwe',
      resetMemory: 'Bar jinoe kememej',
      resetUser: 'Bar jinoe meļeļe ko am',
      resetAll: 'Reset ruo',
      resetConfirm: target => `Delete ${target}? Ej jab kommane.`,
      resetDone: files => `Kar joļǫk ${files}.`,
      resetFailed: 'Memory reset jab lomnak',
      actionStarted: name => `${name} start — tailing log...`,
      actionFailed: name => `${name} jab start`,
      running: 'Lomnak...',
      viewLog: 'Laajrak in kōmman'
    },
    close: 'Kab sentā kōmman',
    paletteTitle: 'Palette kōmman',
    back: 'Bōk',
    searchPlaceholder: 'Kāālōk jikin, kāālōk, im kōmmane',
    goTo: 'Lōk i',
    goToSession: 'Lōk i jikin',
    branches: 'Jidik',
    commands: 'Kōmman',
    startInBranch: branch => `Kōnversation nōd in ${branch}`,
    commandCenter: 'Sentā kōmman',
    appearance: 'Mōnā',
    settings: 'Settin',
    changeTheme: 'Jeje mōnā',
    changeColorMode: 'Jeje mōnā kōlō…',
    pets: {
      title: 'Menin',
      placeholder: 'Kāālōk menin…',
      loading: 'Lōd petdex gallery…',
      error: 'Jab lōk lōk petdex gallery.',
      staleBackend: 'Lōk nōd OpenAmer nōn kōmmane menin — backend ej jab jino ijin fīcha in.',
      empty: 'Jab menin melele.',
      turnOff: 'Kab',
      turnOn: 'Jino',
      installed: 'Lōk',
      generatedTag: 'Jino',
      adoptFailed: 'Ej jab kōnnaan adopt pet in.',
      toggleFailed: 'Ej jab kōnnaan toggle pet in.',
      noneAvailable: 'Ej jab pets available — kōṃṃool juon ijin eo ijin kọnaan.'
    },
    generatePet: {
      title: 'Jino pet',
      placeholder: 'Kaluu pet ñan jino…',
      promptHint: 'Type description, eṃọj press Enter ñan draft eoḷ looks.',
      readyHint: 'Press Enter ñan draft eoḷ looks ijin description eo am.',
      generate: 'Jino',
      generating: 'Jino…',
      retry: 'Kwaar',
      hatch: 'Kwaļo̧k',
      spawning: 'Ej kōm̧m̧an…',
      hatching: 'Hatching pet eo am…',
      hatchingSub: 'Kōnnaan e lọọk…',
      hatched: 'E hatch!',
      hatchRow: (_state, done, total) => `Sketching frame ${done} ijin ${total}…`,
      hatchComposing: 'Kōnnaan e lọọk…',
      hatchSaving: 'Jidik…',
      namePlaceholder: 'Eta pet eo am',
      staleBackend: 'Jela OpenAmer ñan jino pets.',
      backgroundHint: 'Kwōmarōn close in — OpenAmer e na notify kwōj ien eo e lọọk.',
      slowProviderHint: 'In e na jidik minutes',
      remix: 'Re-mix',
      remixConfirmTitle: 'Remix look in?',
      remixConfirmBody: 'In e jino set draft ro fresh ijin in ijo ilo start. In e na jidik minutes.',
      genericError: 'Generation ej jab lọọk — kwaar wōt ŋaan kōṃṃool suggestion.',
      referenceImageTooLarge: 'Reference image e laplap. Kōnnaan juon ijin 16 MB.',
      referenceImageInvalid: 'Ej jab kōnnaan read reference image in. Kwaar PNG, JPG, WebP, ŋaan GIF.',
      adopt: 'Kak',
      startOver: 'Start wōt'
    },
    installTheme: {
      title: 'Kọnaan theme…',
      pageTitle: 'Kọnaan theme',
      placeholder: 'Lọk VS Code Marketplace...',
      loading: 'Lọk Marketplace...',
      error: 'Ej jab kōnnaan lọk Marketplace.',
      empty: 'Iakwe e jek ke jek.',
      install: 'Kōmman',
      installing: 'Iakwe…',
      installed: 'Iakwe',
      installs: count => `${count} install`
    },
    settingsFields: 'Fīld in jikuul',
    mcpServers: 'MCP server',
    archivedChats: 'Jabōk kōnversēšin',
    sections: {
      maintenance: 'Kōmmane',
      sessions: 'Sesin',
      system: 'Sistem',
      usage: 'Jino'
    },
    sectionDescriptions: {
      maintenance: 'Daiagnōstik, baekap, kurētōr, im dēta in melele',
      sessions: 'Kāālok im jikuul sesin',
      system: 'Status, lōk, im kōnān sistem',
      usage: 'Tōken, kōt, im kōnān skill ilo jikin'
    },
    nav: {
      newChat: {
        title: 'Sesin ri jidik',
        detail: 'Kamōl sesin ri jidik'
      },
      settings: {
        title: 'Jikuul',
        detail: 'Jikuul OpenAmer desktop'
      },
      skills: {
        title: 'Kabōl',
        detail: 'Skill, tūl, im MCP server'
      },
      messaging: {
        title: 'Mejes',
        detail: 'Jino Telegram, Slack, Discord, im jet'
      },
      artifacts: {
        title: 'Atifak',
        detail: 'Lōk output ro ru jino'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pael sesin',
        detail: 'Kāālok, pin, im jikuul sesin'
      },
      system: {
        title: 'Pael sistem',
        detail: 'Status jēt, lōk, restart/update'
      },
      usage: {
        title: 'Pael jino',
        detail: 'Tōken, kōt, im kōnān skill'
      }
    },
    providerNavigate: 'Kōnān',
    providerSessions: 'Sesin',
    refresh: 'Rifreš',
    refreshing: 'Rifreš...',
    noResults: 'Ej jab kōnān ro ru kāālok.',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesin ro ru kōnān ${count}`,
    days: count => `${count} raan`,
    actualCost: cost => `jet ${cost}`,
    noUsage: period => `Ej jab jino ilo ${period} raan ko relel.`,
    actions: count => `${count} kōnān`,
    logLevel: 'Lebel'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering ej active — remote display ej lōkāt (${reason}). GPU acceleration ej jab n̄an jab flickering.`
  },
  starmap: {
    title: 'Grāf in mejemōj',
    subtitle: (nodes, clusters) => `${nodes} jikuul ilo ${clusters} katejōri`,
    close: 'Kōj grāf in mejemōj',
    refresh: 'Jino',
    memory: 'Mejemōj',
    filterAll: 'Aolep',
    filterUsed: 'Jino',
    filterLearned: 'Lōk',
    viewGraph: 'Grāf',
    loadFailed: 'Ej jab lōd grāf in mejemōj',
    loading: 'Lōd…',
    emptyTitle: 'Jab lōk wōn',
    emptyDesc: 'Iloñ OpenAmer ej buil jikuul im mejemōj non jikuul eo am, ear lōk ilo.',
    share: 'Bōk māp',
    shareHint: 'Kopi kōd non bōk māp in, ak paste juon non lōd. Ej jab komman mejemōj ak text in jikuul eo am.',
    shareTitle: 'Import / export māp',
    sharePlaceholder: 'Paste kōd in māp…',
    copy: 'Kopi kōd in māp',
    copied: 'Kopi!',
    importMap: 'Import juon māp',
    importBtn: 'Lōd',
    importEmpty: 'Paste kōd in māp non lōd.',
    importSuccess: nodes => `Lōd juon māp ilo ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'māp imported',
    resetToMine: 'Bōk ilo māp in'
  },
  agents: {
    close: 'Kōj agents',
    title: 'Trī in spawn',
    subtitle: 'Activity in subagent live non turn eo.',
    emptyTitle: 'Jab subagents live',
    emptyDesc: 'Iloñ turn ej delegate jikuul, agents in leddik ej stream progress ra ilo.',
    running: 'Jino',
    failed: 'Jab lōk',
    done: 'Lōk',
    streaming: 'Jino',
    files: 'Faile',
    moreFiles: count => `+${count} faile ko`,
    delegation: index => `Kōmman ${index}`,
    workers: count => `${count} ri-kōmmane`,
    workersActive: count => `${count} kajjitōk`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} kajjitōk`,
    failedCount: count => `${count} jab lōk`,
    toolsCount: count => `${count} amimōn`,
    filesCount: count => `${count} fail`,
    updatedAgo: age => `lōk ${age}`,
    ageNow: 'iō',
    ageSeconds: seconds => `${seconds}s ijin`,
    ageMinutes: minutes => `${minutes}m ijin`,
    ageHours: hours => `${hours}h ijin`,
    ageDays: days => `${days}d ijin`,
    durationSeconds: seconds => `${seconds} jekon`,
    durationMinutes: (minutes, seconds) => `${minutes} minit ${seconds} jekon`,
    tokens: value => `${value} tōken`
  },
  messaging: {
    search: 'Kabbōk ennaan...',
    loading: 'Ej deļǫñ jikin jilkinlǫk ennaan ko...',
    loadFailed: 'Messaging platforms jab load',
    states: {
      connected: 'Emōj koba',
      connecting: 'Ej koba',
      disabled: 'Emōj bōjrak',
      fatal: 'Bōd',
      gateway_stopped: 'Kōjām in ennaan eo emōj an bōjrak',
      not_configured: 'Aikuj kōpooj',
      pending_restart: 'Aikuj bar jino',
      retrying: 'Ej bar kajjioñ',
      startup_failed: 'Ejjab tōprak an jino'
    },
    unknown: 'Ejjab jeļā',
    hintPendingRestart: 'Bar jinoe kōjām eo jān ra in jekjek ñan kōjerbal oktak in.',
    hintGatewayStopped: 'Jinoe kōjām eo jān ra in jekjek ñan koba.',
    credentialsSet: 'Emōj likūt meļeļe in deļọñ',
    needsSetup: 'Aikuj kōpooje',
    gatewayStopped: 'Emōj an bōjrak kōjām in ennan',
    getCredentials: 'Bōk meļeļe in deļọñ ko am',
    openSetupGuide: 'Ubi bok in tōl ñan kōpooje',
    required: 'Aikuj',
    recommended: 'Rej rōjañ',
    advanced: count => `Eļapļọk (${count})`,
    noTokenNeeded:
      'Jikin jerbal in ejjab aikuj juon tōken ijin. Kōjerbal bok in tōl ñan kōpooje itulōñ, innem kōtlọke itulal.',
    enabled: 'Emōj kōtlọke',
    disabled: 'Emōj bōbrae',
    unsavedChanges: 'Ukoktak ko rejañin kōjparok',
    saving: 'Ej kejparok...',
    saveChanges: 'Kejparok oktak ko',
    saved: 'Emōj kejparok',
    replaceValue: 'Ukōt joñan eo kiiō',
    openDocs: 'Kōppeļļọk peba in kōmeļeļe ko',
    clearField: key => `Jolok ${key}`,
    enableAria: name => `Kōtlok ${name}`,
    disableAria: name => `Bōbrae ${name}`,
    platformEnabled: name => `Emōj kōtlok ${name}`,
    platformDisabled: name => `Emōj bōbrae ${name}`,
    restartToApply: 'Oktak in enaaj jerbal ālikin an kōjām in netwōk eo bar jino.',
    setupSaved: name => `Emōj kejparok karōk ko an ${name}`,
    restartToReconnect: 'Et im kein kadeloñ ko rekāāl renaaj jerbal ālikin an jikin kadeloñ eo bar jino.',
    keyCleared: key => `${key} emōj jolok`,
    setupUpdated: name => `Emōj kōkāāl karōk eo an ${name}.`,
    failedUpdate: name => `Ejjab maroñ kōkāāl ${name}`,
    failedSave: name => `Ejjab maroñ likūt ${name}`,
    failedClear: key => `Ejjab maroñ jolok ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Kōt in ri-jerbal make',
        help: 'Iakwe bot e @BotFather, im jek token i jek.',
        placeholder: 'Jek Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Iakwe Telegram user IDs',
        help: 'Iakwe. Komma-ik tok tok tok. Iakwe, i jek DM bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL eo an proxy.',
        help: 'Iakwe e jek network e Telegram i jek.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token eo an bot.',
        help: 'Iakwe application e Discord Developer Portal, add bot, im jek token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Iakwe Discord user IDs',
        help: 'Iakwe. Komma-ik Discord user IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Style eo an jino',
        help: 'kajur, inen, kein.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Iakwe all Discord users',
        help: 'Development only. When true, i jek DM bot.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID an channel eo im̧ōn',
        help: 'Channel e bot i jek proactive messages.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Etan channel eo im̧ōn',
        help: 'Display name e home channel e logs e status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Iakwe all iMessage users',
        help: 'When true, skip BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Iakwe all Mattermost users'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel im̧ōn'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Iakwe all QQ users'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel im̧ōn an QQ',
        help: 'Default channel or group e cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Etan in kōnāl imōn QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tōken in bōt Slack',
        help: 'Use bot token from OAuth & Permissions after installing Slack app.',
        placeholder: 'Jek Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Tōken in ap Slack',
        help: 'Use app-level token required for Socket Mode.',
        placeholder: 'Jek Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Iakwe Slack user IDs',
        help: 'Iakwe. Komma-ik Slack user IDs.'
      },
      MATTERMOST_URL: {
        label: 'URL servers',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tōken in bōt'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Iakwe user IDs',
        help: 'Iakwe. Komma-ik Mattermost user IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL an homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tokin ilo'
      },
      MATRIX_USER_ID: {
        label: 'ID in bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID in ri-Matrix im maron',
        help: 'Kommol. ID in ri komma-ijjino ilo format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL in bridge in Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL in bridge in signal-cli REST im jerbal.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nanba in telepon',
        help: 'Nanba im register lok bridge in signal-cli eo am.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ri-Signal im maron',
        help: 'Kommol. Identifiers in Signal komma-ijjino.'
      },
      WHATSAPP_ENABLED: {
        label: 'Kakkolok bridge in WhatsApp',
        help: 'Jino automatically by toggle in ioin. Jab kommane ak jabdewot kwonke kwor ke kwaj aikuj.'
      },
      WHATSAPP_MODE: {
        label: 'Mode in bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ri-WhatsApp im maron',
        help: 'Kommol. Nanba in telepon ak ID in WhatsApp komma-ijjino.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Kalu webhooks...',
    loading: 'Ej bōk jokkin weeb ko...',
    loadFailed: 'Webhooks ej jab load',
    subscriptions: (count: number) => `Jikin (${count})`,
    hint: 'Jikin changes hot-reload juon kwaj receiver e jerbal. Jikin im jab maron reject events im kowa.',
    empty: 'Jab webhook subscriptions ak.',
    disabledTitle: 'Receiver in webhook ej jab maron',
    disabledBody:
      'Webhooks ear platform in gateway in ear. Kakkolok ia eo an accept HTTP events im kowa; chat channels ej maron nana kwaj subscription e deliver lok Telegram, Discord, Slack, ak channel in ri-ru.',
    enable: 'Kakkolok webhooks',
    enabling: 'Kakkolok...',
    enabled: (name: string) => `Maron: "${name}"`,
    disabled: (name: string) => `Jab maron: "${name}"`,
    enableRow: 'Kakkolok',
    disableRow: 'Jab kakkolok',
    delete: 'Kilep',
    deleting: 'Kilep...',
    deleted: 'Webhook kilep',
    deleteTitle: 'Kilep webhook',
    deleteDescPrefix: 'In kilep permanently ',
    deleteDescSuffix: '. In jab maron undone.',
    deleteFailed: (name: string) => `Jab kilep "${name}"`,
    toggleFailed: (name: string) => `Jab update "${name}"`,
    newSubscription: 'Jikin subscription',
    restarting: 'Gateway ej restart...',
    restartNeeded: 'Webhooks ear enabled, ak gateway ej jab restart ňan receiver e le online.',
    restartGateway: 'Bar jinoe kōjām eo',
    restartingGateway: 'Ej restart...',
    restartFailed: (detail: string) => `Bar jinoe kōjām eo ejjab tōprak${detail}`,
    enabledRestarting: 'Webhooks enabled; gateway ej restart...',
    all: '(aolep)',
    deliverOnly: 'deliver n̄e',
    createdTitle: 'Subscription ej created',
    createdSecretHint: 'Kopī secret eo kōnān — e jab wōt juon wā.',
    webhookUrl: 'URL in webhook',
    secretOnce: 'Secret (wōt juon wā)',
    done: 'Kōnān',
    fieldName: 'Eta',
    fieldNamePlaceholder: 'waanjoñak, github-push',
    fieldDescription: 'Kilep',
    fieldDescriptionPlaceholder: 'Ta eo webhook in ej kōnān (optional)',
    fieldEvents: 'Kōnān',
    fieldEventsPlaceholder: 'comma-separated, wōjke empty ňan aolep',
    fieldSkills: 'Kakien',
    fieldSkillsPlaceholder: 'Etan kōņaan ko, kōjenol kōn koma (elane kwōkōņaan)',
    fieldDeliver: 'Deliver i',
    fieldDeliverOnly: 'Deliver payload n̄e',
    fieldPrompt: 'Kōmmane',
    fieldPromptPlaceholder: 'Instructions ňan agent ñe webhook in ej fire (optional)',
    nameRequired: 'Eta ej jabrewōt',
    create: 'Kōnān',
    creating: 'Ej kōnān...',
    created: 'Ej kōnān',
    createFailed: (detail: string) => `Kōṃṃane ejjab tōprak: ${detail}`,
    copy: 'Kopī',
    deliverOptions: {
      log: 'Jikin',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeel',
      github_comment: 'Kōmeļeļe ilo GitHub'
    }
  },
  artifacts: {
    search: 'Kabōk men ko emōj kōmmani...',
    refresh: 'Kāāl men ko emōj kōmmani',
    refreshing: 'Kāāl men ko emōj kōmmani',
    indexing: 'Kōmman laajrak in men ko emōj kōmmani ilo ien jerbal ko āliktata',
    tabAll: 'Aolep',
    tabImages: 'Pija ko',
    tabFiles: 'Peba ko',
    tabLinks: 'Kōkkobaba ko',
    noArtifactsTitle: 'Ejjelok jerbal emōj kōmmani emōj loe',
    noArtifactsDesc: 'Pija ko im peba ko emōj kōmmani renaaj walok ijin ilo ien jerbal ko rej kōmmani.',
    failedLoad: 'Kar jab maroñ deļoñ jerbal ko emōj kōmmani',
    openFailed: 'Kar jab maroñ kōppeļļok',
    itemsImage: 'pija ko',
    itemsLink: 'kōkkobaba ko',
    itemsFile: 'peba ko',
    itemsGeneric: 'men ko',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} jen ${total}`,
    goToPage: (itemLabel, page) => `Etal ñan peij ${itemLabel} ${page}`,
    colTitleLink: 'Etan liñk',
    colTitleFile: 'Etan',
    colTitleDefault: 'Etan / etan',
    colLocationLink: 'URL',
    colLocationFile: 'Ial',
    colLocationDefault: 'Jikin',
    colSession: 'Iien jerbal',
    kindImage: 'pija',
    kindFile: 'peba',
    kindLink: 'liñk',
    chat: 'Bwebwenato',
    copyUrl: 'Kape URL',
    copyPath: 'Kape ial eo'
  },
  sidebar: {
    nav: {
      'new-session': 'Iien jerbal ekāāl',
      skills: 'Marōñ ko',
      messaging: 'Jilkinļo̧k ennaan',
      artifacts: 'Men ko emōj kōmmani'
    },
    searchAria: 'Kabōk iien jerbal ko',
    searchPlaceholder: 'Kabōk iien jerbal ko…',
    clearSearch: 'Karreo kabōk eo',
    noMatch: query => `Ejjeļo̧k iien jerbal ej ekkar ñan “${query}”.`,
    results: 'Tokjān kabōk eo',
    pinned: 'Emōj kadebdebi',
    sessions: 'Iien jerbal',
    cronJobs: 'Jerbal ko emōj karōk iien',
    groupAriaGrouped: 'Kwaḷọk iien jerbal ilo juon laajrak',
    groupAriaUngrouped: 'Koba iien jerbal ekkar ñan jikin jerbal',
    showProjects: 'Kwaḷọk būrojeek ko',
    showSessions: 'Kwaḷọk iien jerbal',
    groupTitleGrouped: 'Kōjepel iien jerbal',
    groupTitleUngrouped: 'Koba ekkar ñan jikin jerbal',
    allPinned: 'Men otemjej ijin rej pād wōt. Jolọk bwebwenato jen men ko rej pād wōt bwe en waḷọk ilo ko āliktata.',
    shiftClickHint: 'Depij batoon in ukōt im jiped bwebwenato bwe en pād wōt',
    noWorkspace: 'Ejjeḷọk jikin jerbal',
    noProject: 'Ejjeḷọk būrojeek',
    projectEmpty: 'Ejjañin wōr ien jerbal',
    noSessions: 'Ejjañin wōr ien jerbal',
    projects: {
      sectionLabel: 'Jerbal ko',
      newButton: 'Jerbal ekāāl',
      createTitle: 'Jerbal ekāāl',
      createDesc: 'Etan jikin jerbal eo im kobaik juon ak elōñ bōlta.',
      renameTitle: 'Ukōt etan jerbal eo',
      addFolderTitle: 'Kobaik bōlta',
      namePlaceholder: 'Wanjoñak: Skunkworks',
      foldersLabel: 'Bōlta ko',
      ideaLabel: 'Ļōmņak',
      ideaPlaceholder: 'Ta unin jerbal in? (Kōjparok ilo IDEA.md)',
      ideaGenerate: 'Kōmmane idea',
      ideaGenerating: 'Kōmmane…',
      ideaShuffle: 'Kōjjoj templat',
      noFolders: 'Ej jab folders im ej add ak ņe.',
      addFolder: 'Kōpād folder',
      primaryBadge: 'm̧okta',
      removeFolder: 'Kilep',
      create: 'Kōmmane',
      menu: 'Jerbal in pijek',
      menuRename: 'Jino ūl',
      menuAppearance: 'Bōkūb',
      noColor: 'Ej jab color',
      menuAddFolder: 'Kōpāpā folda',
      menuSetActive: 'Kōm̧m̧an aktib',
      menuDelete: 'Kilep',
      reveal: 'Reveal ilo folder',
      copyPath: 'Kōpe path',
      removeFromSidebar: 'Kōjje ilo sidebar',
      createFailed: 'Eban kōm̧m̧an pijek',
      staleBackend:
        'Kajjinōk backend eo an OpenAmer bwe en kōm̧m̧an projek ko — backend eo aṃ rūttoļo̧k jān desktop app in (Setin → Kajjinōk → Backend).',
      deleteConfirm:
        'In ej kōjjeļo̧k projek eo me kar kōtōpar jān OpenAmer. Fael ko, git repo ko, im worktree ko rōj pād wōt āinwōt kar.',
      startWork: 'Worktree kabou',
      newWorktreeTitle: 'Worktree kabou',
      newWorktreeDesc: 'Kōm̧m̧an āt in branch eo an worktree in.',
      branchPlaceholder: 'āinwōt my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pukōt branch ko…',
      baseBranchNone: 'Ejjeļo̧k branch me kar lo',
      startWorkFailed: 'Ej jab maron̄ kōm̧m̧an worktree',
      convertBranch: 'Ukōt juon branch…',
      convertBranchTitle: 'Ukōt juon branch',
      convertBranchDesc: 'Kepļaak branch ko me kar checked out, ak kōm̧m̧an juon worktree ñan juon branch me ejjeļo̧k an.',
      convertBranchPlaceholder: 'Kappok branch ko…',
      convertBranchInstead: 'Ukweel juon branch eo epād',
      branchOpenExisting: 'kapok',
      branchSwitchHome: 'Ukweel ñan mweo',
      branchCreateWorktree: 'worktree ekāāl',
      branchesLoading: 'Ej lōōl branch ko…',
      noBranches: 'Ejjeḷọk branch eo kar loe',
      removeWorktree: 'Kōmōj worktree',
      removeWorktreeFailed: 'Eban kōmōj worktree (changes eo ej jab commit?)',
      removeWorktreeConfirm:
        'Kōmōj jen git (ej kōmōj worktree directory eo; branch eo ej pād), ak kōttōḷọk wōt lane eo jen sidebar im lōḷọk worktree eo ioon disk.',
      removeWorktreeDirty:
        'Worktree in erūk changes eo ej jab commit. Kōmōj eḷḷañin (ej kōmōj changes ko), ak kōttōḷọk wōt lane eo im lōḷọk ioon disk.',
      forceRemove: 'Kōmōj eḷḷañin',
      enter: label => `Kōpeļļo̧k ${label}`,
      reorder: label => `Kōppaḷa ${label}`,
      toggle: label => `Kōjek ${label} iien`,
      back: 'Aolep pōjek'
    },
    newSessionIn: label => `Iien kāāl in ${label}`,
    showMoreIn: (count, label) => `Kwaļo̧k ${count} bar in ${label}`,
    loading: 'Ej laļo̧k…',
    loadMore: 'Laļo̧k bar',
    loadCount: step => `Laļo̧k ${step} bar`,
    row: {
      pin: 'Kōpin',
      unpin: 'Kōpinļo̧k',
      copyId: 'Kōpi ID',
      export: 'Bōk ilōn̄',
      branchFrom: 'Rān',
      rename: 'Kōm̧m̧an naan',
      archive: 'Kōjparok',
      newWindow: 'Winto̧ kākā',
      hideTabBar: 'Kōjabōd baar in tab',
      openInNewTab: 'Kepo̧po̧l ilo tab kākā',
      openInSplit: 'Kepo̧po̧l ilo pāāt',
      copyIdFailed: 'Ejjeļo̧k an kar maron̄ kōpi ID in iien',
      actionsFor: title => `Kōm̧m̧ani ko ñan ${title}`,
      sessionActions: 'Kōm̧m̧ani ko an iien',
      sessionRunning: 'Iien ej rūm̧m̧an',
      needsInput: 'Ej aikuj am karōke',
      waitingForAnswer: 'Kōttar am uak',
      finishedUnread: 'Emōj — ejjab riiti',
      backgroundRunning: 'Jerbal ilo mejatoto ej wōt wōr',
      handoffOrigin: platform => `Emōj lelok jen ${platform}`,
      ownedByProfile: profile => `Profaul: ${profile}`,
      renamed: 'Emōj ukōt etan',
      renameFailed: 'Kōmman ukōt etan ejjab maroñ',
      renameTitle: 'Ukōt etan kōnono',
      renameDesc: 'Kōmman juon etan kōnono eo emōj lale. Kōtlok bwe en pād boş ñan kōmman bwe en jako.',
      untitledPlaceholder: 'Kōnono ejelok etan',
      untitledChat: id => `Kōnono ${id}`,
      ageNow: 'kiiō',
      ageDay: 'r',
      ageHour: 'a',
      ageMin: 'minit'
    },
    dateDivider: {
      today: 'M̧okta in raan in',
      yesterday: 'Iio',
      thisWeek: 'M̧okta in wiik in',
      lastWeek: 'Wiik eo lok',
      thisMonth: 'M̧okta in allōn in'
    }
  },
  statusStack: {
    agents: 'Ri-kōjerbal',
    background: count => `${count} Ta eo emṃan`,
    subagents: count => `${count} Ri-jerbal eo juon${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Kōṃṃane ${done}/${total}`,
    running: 'Kōrere',
    stop: 'Bōk jikin',
    dismiss: 'Kilep',
    exit: code => `Kōm̄m̄an ${code}`,
    coding: {
      title: 'Jikin jerbal',
      noBranch: 'Jab branch',
      detached: 'Jab jibwe',
      clean: 'Kōṃṃool',
      changed: count => `${count} ukok`,
      ahead: count => `${count} iṃaan`,
      behind: count => `${count} iḷok`,
      review: 'Kakōṃṃaan',
      close: 'Kōpāāt',
      openChanges: 'Bōk changes',
      openFile: 'Bōk file',
      stage: 'Kāālet',
      unstage: 'Kilep stage',
      stageAll: 'Kāālet aolep',
      viewAsTree: 'Lōk wōj tree',
      viewAsList: 'Lōk wōj list',
      revert: 'Bōk bwe',
      revertAll: 'Bōk bwe all',
      revertConfirm: 'Discard changes file kōmāne restore committed state? Ejjāpā kōmāne kōmāne.',
      revertAllConfirm: 'Discard every change kōmāne restore files committed state? Ejjāpā kōmāne kōmāne.',
      staged: 'Im stage',
      noChanges: 'Jab changes',
      notRepo: 'Jab git repository',
      noDiff: 'No diff nike show',
      scopeUncommitted: 'Jab committed',
      scopeBranch: 'Raan',
      scopeLastTurn: 'Mājel in eaar',
      commit: 'Komit',
      commitAndPush: 'Komit im Push',
      commitPlaceholder: 'Melele (⌘↵ ñan komit)',
      generateCommitMessage: 'Kōmman juon melaan komit',
      stopGenerating: 'Bōjrak kōmman',
      createPr: 'Kōmman PR',
      openPr: 'Būkak PR',
      ghMissing: 'Kōmman GitHub CLI (gh) im sign in ñan kōmman PR ko',
      agentShip: 'Kajitok OpenAmer bwe en kōmman PR',
      agentShipPrompt:
        'Kajjitōk kōjerbal oktak ko ilo kiiṃ, komit kaki ilo juon melaan conventional-commit eo eṃṃan, push branch eo, im kōmman juon pull request.',
      newBranch: 'Branch kapeel',
      branchOffFrom: base => `Branch nōkōk ${base}`,
      switchTo: branch => `Kōm̧m̧an ${branch}`,
      switchFailed: branch => `Ejjab kōm̧m̧an ${branch}`,
      worktrees: 'Rak jerbal'
    }
  },
  updates: {
    stages: {
      idle: 'Kōm̧m̧an ready…',
      prepare: 'Kōm̧m̧an ready…',
      fetch: 'Ej daunlōt…',
      pull: 'Kōm̧m̧an kōm̧m̧an…',
      pydeps: 'Kōm̧m̧an kōm̧m̧an…',
      update: 'Ej apdeit OpenAmer…',
      rebuild: 'Rebuilding desktop app…',
      restart: 'Ej bar jino OpenAmer…',
      done: 'Eṃōj an ukōt',
      manual: 'Ukōt jen aṃ jikin kōmeḷeḷe',
      guiSkew: 'Ukōt app eo an desktop',
      error: 'Ear bōjrak ukōt'
    },
    checking: 'Ej kappukot ukōt…',
    checkFailedTitle: 'Ekar jab maron̄ lale ukōt',
    tryAgain: 'Bar kajjikōt',
    notAvailableTitle: 'Ej jab bed ukōt',
    unsupportedMessage: 'Āinwōt in OpenAmer ej jab maron̄ ukōt kōn e make jen lōloet in app eo.',
    connectionRetry: 'Lale aṃ kōttōpar im bar kajjikōt.',
    latestBody: 'Kwōj jerbal kōn āinwōt eo ēmṃaanlōt.',
    latestBodyBackend: 'Jikin eo ilow ej jerbal kōn āinwōt eo ēmṃaanlōt.',
    allSetTitle: 'Em̧maan im eman',
    availableTitle: 'Paak eo ekāāl ej bellok',
    availableBody: 'Juon paak eo ekāāl an OpenAmer ej būkiñ ñan install.',
    availableTitleBackend: 'Paak eo ekāāl an backend ej bellok',
    availableBodyBackend: 'Juon paak eo ekāāl an backend eo ej kālet ñan OpenAmer ej būkiñ ñan install.',
    availableBodyNoChangelog:
      'Juon paak eo ekāāl ej bellok. Wōn̄maanlok ko an paak rejjab bellok ñan wāween install in.',
    updateNow: 'Update kiiō',
    maybeLater: 'M̧ōkaj tok',
    moreChanges: count => `+ ${count} oktak ko jet ${count === 1 ? '' : 's'} rebar im̧aan.`,
    manualTitle: 'Update jen am terminal',
    manualBody:
      'Kwōn install OpenAmer jen am command line, kōnono ko an paak rej kōm̧m̧an ilo ijo bar. Paste ijin ilo am terminal:',
    manualPickedUp: 'OpenAmer enaaj bōk paak eo ekāāl ālikin am kwalok im̧aan lok.',
    guiSkewTitle: 'Apdeit app eo an desktop',
    guiSkewBody:
      'Backend ej update, but desktop app package nej. Update or reinstall the OpenAmer desktop app (your AppImage / .deb / .rpm) to match.',
    copy: 'Kōpi',
    copied: 'Ear kōpi',
    done: 'Eṃōj',
    applyingBody:
      'Updater eo an OpenAmer ej bōk jikin ilo window eo an make, im ālkin an eṃōj ej reopen OpenAmer automatic. Kwōn jab reopen OpenAmer make ilo iien an update.',
    applyingBodyBackend:
      'Remote backend eo ej apply update eo im ej naaj restart. OpenAmer ej reconnect automatic ke ej bar jerbal.',
    applyingClose: 'Window in ej naaj close ilo iien update eo ej run, ālkin ej reopen OpenAmer make.',
    errorTitle: 'Update eo ejjab eṃōj',
    errorBody: 'Jab inepata — ejjelok men eo eṃōj jolok. Kwōn bar try kiiō.',
    notNow: 'Jab kiiō',
    applyStatus: {
      preparing: 'Ej update backend…',
      pulling: 'Backend ej update…',
      restarting: 'Backend ej restart bwe en load update eo…',
      notAvailable: 'Ejjelok update ñan backend in.',
      failed: 'Update eo an backend ejjab jerbal.',
      noReturn: 'Eoar an backend bwe ilo online. Emaroñ kar jab dedelok an update — lale host eo an backend.'
    },
    appErrors: {
      updateLocked:
        'Kallimjek update: juon window an OpenAmer ak terminal eo eij run openamer ear kajeoñ install eo. Kadej eo im bar kōjatdikdik.',
      updateFailed: 'Ekar jab dedelok update eo. Jab inebata — ejelok men eo ear jako. Kwōmaroñ bar kōjatdikdik kiiō.'
    }
  },
  modelPicker: {
    title: 'Jela model',
    current: 'kōnān:',
    unknown: '(ej jab jela)',
    search: 'Filter providers im̧ model...',
    noModels: 'No model found.',
    addProvider: 'Kōpili provider',
    loadFailed: 'Kwon jān load model',
    noAuthenticatedProviders: 'Ej jab providers authenticated.',
    pro: 'Ri-aje',
    proNeedsSubscription: 'Pro models need paid OpenAmer subscription.',
    free: 'Joļo',
    freeTier: 'Tier free',
    priceTitle: 'Price eo input / output per million tokens',
    wasPrice: 'ear'
  },
  modelVisibility: {
    title: 'Model ko',
    search: 'Serch models',
    noAuthenticatedProviders: 'Ej jab providers authenticated.',
    addProvider: 'Kōpāpād provider…'
  },
  zones: {
    showHeader: 'Kadrik header',
    hideHeader: 'Kōj header',
    minimize: 'Jidik',
    restore: 'Kōjparok',
    closeRunningTitle: 'Kōjparok tab eo ej jerbal?',
    closeRunningBody:
      'Chat in ej pād wōt jerbal (ak emōj an jabōk am uwaak). Kōjparok tab eo enaaj kōnaan e — session eo enaaj kōjparok an kōmman im kwōn maron̄ kajitok bar ilo sidebar eo.',
    closeRunningConfirm: 'Kōjparok tab',
    closeOthers: 'Kōjparok tab ko jet',
    closeToRight: 'Kōjparok tab ko ilo kajjojo',
    closeAll: 'Kōjparok aolep',
    newSessionTab: 'Tab in session ekāāl',
    split: dir => `Jibadbad ${dir}`,
    move: dir => `Kōnaan ${dir}`,
    dirUp: 'ilōñ',
    dirDown: 'iṃur',
    dirLeft: 'aōj',
    dirRight: 'rōj',
    pluginDisabled: pluginId => `Plugin "${pluginId}" eōkōk`,
    pluginDisabledBody: 'Kōmāne eōkōk im Settings → Plugins nnan kōmāne pane.',
    missingPane: paneId => `pane ej mōj: ${paneId}`,
    editTitle: 'Pepe ko',
    editHint: 'Kōjāne layout, o kōmāne pane. Right-click zone nnan kōmāne.',
    reset: 'Kōbar',
    templates: 'Tempeḷ ko',
    custom: 'Kōn aō',
    newGridLayout: 'Layout grid ri jidik',
    saveCurrentAs: 'Save arrangement n̄an template',
    nameLayoutPlaceholder: 'Naetan layout in…',
    deletePreset: name => `Kakūt ${name}`,
    zoneEditorTitle: 'Ri-edit zone',
    editorHintPre: 'klik n̄an kōtlok · ',
    editorHintPost: ' ej ukōt lain · tūm̧ lo̧o̧k zones n̄an kōpijo · tūm̧ pedped ko kijer n̄an ukōt būrook',
    templateColumns: 'Kolum ko',
    templateRows: 'Lain ko',
    templateGrid: 'Kirid',
    templatePriority: 'Prioriti',
    zoneTag: index => `Joon ${index}`,
    mergeZones: count => `Kōpijo ${count} zones`,
    customZoneName: count => `Kustom ${count}-zone`,
    layoutNamePlaceholder: fallback => `Et in layout (${fallback})`,
    saveApply: 'Kōjparok & kōm̗m̗an',
    notExpressible: 'Bōkā in ej jepjep (wilwil) — ejjeļo̗k an maron̄ kwaļo̗k āinwōt split ko ippān doon.',
    zoneCount: count => `${count} iej ko`
  },
  assistant: {
    thread: {
      loadingSession: 'Ej kōļļā session',
      showEarlier: 'Kwaļo̗k message ko m̗ok',
      loadingResponse: 'OpenAmer ej kōļļā juon jañ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ej ļōmņak',
      today: time => `Raan in, ${time}`,
      yesterday: time => `Bwilijm̗aan, ${time}`,
      copy: 'Kopi',
      refresh: 'Kāālet',
      moreActions: 'Jerbal ko jet',
      branchNewChat: 'Bōk juon branch ilo juon kōnono kāāḷọk',
      dismissError: 'Kōtlọk error',
      readAloudFailed: 'Read aloud ejjab kōṃṃan',
      preparingAudio: 'Kōṃṃan audio...',
      stopReading: 'Kajjitok kōnono',
      readAloud: 'Ūlāļ',
      editMessage: 'Ukōt message',
      expandMessage: 'Lapḷọk message',
      scrollToBottom: 'Etal ñan turin',
      stop: 'Kajjitok',
      restorePrevious: 'Kajjitok checkpoint eo mokta',
      restoreCheckpoint: 'Bōktok checkpoint',
      restoreFromHere: 'Bōktok checkpoint — bar run jen prompt in',
      restoreTitle: 'Bōktok ñan checkpoint in?',
      restoreBody: 'Aolep men ilikin prompt in ej kōḷọk jen bwebwenato, im prompt ej bar run jen ije.',
      restoreConfirm: 'Bōktok & bar run',
      restoreNext: 'Bōktok checkpoint ilikin',
      goForward: 'Etal ñan iōñ',
      sendEdited: 'Jilkin message ekaālet',
      attachingFile: 'Ej kōdda…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ej jab kōdda',
      sendFailed: 'Ej jab maroñ jilkin uwa in approval',
      run: 'Kōrrun',
      command: 'Kōmman',
      moreOptions: 'Elōñ wāween in kōtōn',
      allowSession: 'Kōtōn iien in',
      alwaysAllowMenu: 'Kōtōn aolep iien…',
      jumpToApproval: 'Kōtōn aorōk',
      reject: 'Jab kōtōn',
      alwaysTitle: 'Kōtōn aolep iien kōmman in?',
      alwaysDescription: pattern =>
        `Ej kōaḷe pattern eo “${pattern}” ñan lōñ in kōtōn eo aṃ ej indeo (~/.openamer/config.yaml). OpenAmer ejjab bar kajitok ñan kōmman ko āinwōt in — iien in ak iien ko tok.`,
      alwaysAllow: 'Kōtōn aolep iien'
    },
    clarify: {
      notReady: 'Kajitok in kōmmeḷeḷe ej jab pojak',
      gatewayDisconnected: 'Gateway in OpenAmer ej jab kōdudu',
      sendFailed: 'Ejjab maroñ jilkinḷọk pejōl in kōmmeḷeḷe',
      loadingQuestion: 'Ej kakōlkōl kapoor…',
      other: 'Jet (taip aṃ ukok)',
      placeholder: 'Taip aṃ ukok…',
      skip: 'Kalimjōk',
      skipped: 'Ekalimjōk',
      continueLabel: 'Kōm̧m̧an wōt',
      lateAnswer: (question, choice) => `Kōn: "${question}" — aō ukok: ${choice}`,
      lateAnswerTip: 'Kōm̧m̧an ukok in bwe en m̧akūtkūt ālkil',
      lateAnswerHint: 'Kapoor in ej jab bar kōttōpar. Kādikdik juon kōtōp bwe en m̧akūtkūt ālkil.'
    },
    tool: {
      code: 'Kood',
      copyCode: 'Kōpi kood',
      renderingImage: 'Ej kōm̧m̧an kōkal',
      copyOutput: 'Kopi output',
      copyCommand: 'Kopi command',
      copyContent: 'Kopi content',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi results',
      copyQuery: 'Kopi query',
      copyFile: 'Kopi file',
      copyPath: 'Kopi path',
      outputAlt: 'Weḷọk in tōōl',
      rawResponse: 'Uāāk peḷaak',
      copyActivity: 'Kopi activity',
      recoveredOne: 'Recovered n̄aan 1 failed step',
      recoveredMany: count => `Ebar jerbal ālkin ${count} peļļo̧k eļļo̧k`,
      failedOne: 'Eļļo̧k juon peļļo̧k',
      failedMany: count => `Eļļo̧k ${count} peļļo̧k`,
      statusRunning: 'Ej jerbal',
      statusError: 'Bōd',
      statusRecovered: 'Ebar jerbal',
      statusDone: 'Eṃōj',
      actions: {
        read: 'Riiti',
        reading: 'Ej riiti',
        opened: 'Ejaak',
        opening: 'Ej kōjaak',
        failedToOpen: 'Eļļo̧k an kōjaak',
        searched: 'Kar kappok',
        searching: 'Ej kappok',
        ran: 'Kar kōm̧m̧an',
        running: 'Ej kōm̧m̧an',
        ranCode: 'Kar kōm̧m̧an kood',
        runningCode: 'Ej kōm̧m̧an jikrip'
      },
      prefixes: {
        browser: 'Brawja',
        web: 'Wep'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Jino ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Jino ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kilik page element',
          pending: 'Kilik page element',
          pendingAction: 'Kilik'
        },
        browser_fill: {
          done: 'Kōmļe form field',
          pending: 'Kōmļe form field',
          pendingAction: 'Kōmļe'
        },
        browser_navigate: {
          done: 'Bukōt page',
          pending: 'Bukōt page',
          pendingAction: 'Bukōt'
        },
        browser_snapshot: {
          done: 'Kōp page snapshot',
          pending: 'Kōp page snapshot',
          pendingAction: 'Kōp'
        },
        browser_take_screenshot: {
          done: 'Kōp screenshot',
          pending: 'Kōp screenshot',
          pendingAction: 'Kōp'
        },
        browser_type: {
          done: 'Tāip ilo page',
          pending: 'Tāip ilo page',
          pendingAction: 'Tāip'
        },
        clarify: {
          done: 'Kōnān ke',
          pending: 'Kōnān ke',
          pendingAction: 'Kōnān'
        },
        cronjob: {
          done: 'Jerbal cron',
          pending: 'Jino cron job',
          pendingAction: 'Jino'
        },
        edit_file: {
          done: 'Jino file',
          pending: 'Jino file',
          pendingAction: 'Jino'
        },
        execute_code: {
          done: 'Jino code',
          pending: 'Ej jeje skrip',
          pendingAction: 'Ej jeje skrip'
        },
        image_generate: {
          done: 'Jino image',
          pending: 'Jino image',
          pendingAction: 'Jino'
        },
        list_files: {
          done: 'Lōk files',
          pending: 'Lōk files',
          pendingAction: 'Lōk'
        },
        patch: {
          done: 'Jino file',
          pending: 'Jino file',
          pendingAction: 'Pātch'
        },
        read_file: {
          done: 'Kōmāne file',
          pending: 'Kōmāne file',
          pendingAction: 'Kōmāne'
        },
        search_files: {
          done: 'Ear puk peij ko',
          pending: 'Ej puk peij ko',
          pendingAction: 'Ej puk'
        },
        session_search_recall: {
          done: 'Ear puk bwebwenato in iien',
          pending: 'Ej puk bwebwenato in iien',
          pendingAction: 'Ej puk'
        },
        terminal: {
          done: 'Ear kōm̧m̧an naan',
          pending: 'Ej kōm̧m̧an naan',
          pendingAction: 'Ej kōm̧m̧an'
        },
        todo: {
          done: 'Ear ukōt men in kōm̧m̧an ko',
          pending: 'Ej ukōt men in kōm̧m̧an ko',
          pendingAction: 'Ej ukōt'
        },
        vision_analyze: {
          done: 'Kar lale aik',
          pending: 'Ej lale aik',
          pendingAction: 'Ej lale'
        },
        web_extract: {
          done: 'Kar riiti peij in wep',
          pending: 'Ej riiti peij in wep',
          pendingAction: 'Ej riiti'
        },
        web_search: {
          done: 'Kar pukot ioon wep',
          pending: 'Ej pukot ioon wep',
          pendingAction: 'Ej pukot'
        },
        write_file: {
          done: 'Kar kakemem fail',
          pending: 'Ej kakemem fail',
          pendingAction: 'Ej kakemem'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway OpenAmer ejjel tōbrak',
    sudoSendFailed: 'Jab maron jilkinlak password in sudo',
    secretSendFailed: 'Jab maron jilkinlak secret',
    sudoTitle: 'Password an administrator',
    sudoDesc:
      'OpenAmer aikuj password in sudo eo am ñan kōmman juon command eo ej aikuj maroñ ko reutiej. Ej jilkinlak wōt ñan agent eo am ilo jukjukin pād eo am.',
    sudoPlaceholder: 'Password in sudo',
    secretTitle: 'Aikuj secret',
    secretDesc: 'OpenAmer aikuj credential ñan kōmman wōt.',
    secretPlaceholder: 'value in secret'
  },
  desktop: {
    audioReadFailed: 'Jab maron read audio eo rekoḷḷe',
    sessionUnavailable: 'Session ejjelok',
    createSessionFailed: 'Jab maron kōmman juon session kāāl',
    promptFailed: 'Prompt ear jab tōprak',
    providerCredentialRequired: 'Kobaik juon kredensial provider mokta jān am jilkinļo̧k aṃ message ĵimor.',
    emptySlashCommand: 'slash command ejjelok',
    desktopCommands: 'Kōmman ko ilo desktop',
    skillCommandsAvailable: count => `${count} kōmman skill rej pād.`,
    warningLine: message => `Kōjjel: ${message}`,
    yoloArmed: 'YOLO ej pojak ñan chat in',
    yoloOff: 'YOLO ej jako',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ñan session in`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ear jab maroñ ukōt YOLO',
    profileStatus: current =>
      `Profaīl: ${current}. Kōjerbal /profile <name> ak picker in "Session Kāāl" ñan jino juon chat ilo bar juon profile.`,
    unknownProfile: 'Profile ejjā',
    noProfileNamed: (target, available) => `Profile "${target}" ejjā. Iakwe: ${available}`,
    newChatsProfile: name => `New chat ejāro kōjāro profile ${name}.`,
    setProfileFailed: 'Profile ejjā kōmāne',
    sttDisabled: 'Speech-to-text ejjā i kōmāne.',
    stopFailed: 'Stop ejjā',
    regenerateFailed: 'Regenerate ejjā',
    editFailed: 'Edit ejjā',
    resumeFailed: 'Resume ejjā',
    resumeStrandedTitle: 'Session ejjā kōmāne',
    resumeStrandedBody: 'Connection i session nī ejjā. Kōjāro gateway ejjāro, n̄aan kōmāne.',
    resumeRetry: 'Kōmāne',
    nothingToBranch: 'Ejjeļo̧k n̄an kōttōpar',
    branchNeedsChat: 'Jino ak bar jino juon kōnono m̧okta jān kōttōpar.',
    sessionBusy: 'Iien kōnono ej bōsy',
    branchStopCurrent: 'Kajem̧ļo̧k iien in m̧okta jān an kōttōpar kōnono in.',
    branchNoText: 'Ejjeļo̧k jeje ilo kōnnaan in n̄an kōttōpar jān.',
    branchTitle: n => `Jeje m̧okta: Kōttōpar #${n}`,
    branchFailed: 'Kōttōpar ear bōd',
    deleteFailed: 'Jālik ear bōd',
    archived: 'Ear kōjparok',
    archiveFailed: 'Kōjparok ear bōd',
    cwdChangeFailed: 'Oktak in directory in jerbal ear bōd',
    cwdStagedTitle: 'Directory in jerbal ear kōm̧m̧an m̧okta',
    cwdStagedMessage: 'Bar jino backend eo an desktop n̄an kōṃṃan ukōt ko an cwd n̄an session in ej jerbal.',
    modelSwitchFailed: 'Ebbōd ukōt model',
    sessionExported: 'Ear kōdiwōj session eo',
    sessionExportFailed: 'Ear jab maron̄ kōdiwōj session eo',
    imageSaved: 'Ear kōjparok kōnāāk eo',
    downloadStarted: 'Ear jino bōk jān internet',
    restartToUseSaveImage: 'Bar jino OpenAmer Desktop n̄an jerbal kōn Kōjparok Kōnāāk.',
    restartToSaveImages: 'Bar jino OpenAmer Desktop n̄an kōjparok kōnāāk ko',
    imageDownloadFailed: 'Ear bōd bōk kōnāāk jān internet',
    openImage: 'Kajeik kōnāāk',
    downloadImage: 'Bōk kōnāāk jān internet',
    savingImage: 'Ej kōjparok kōnāāk',
    imagePreviewFailed: 'Image preview ejelok',
    imageAttach: 'Koba image',
    imageWriteFailed: 'Ejelok in kōjerbal image ilo disk.',
    imageAttachFailed: 'Koba image ejelok',
    attachImages: 'Koba images',
    clipboard: 'Jikin Pija',
    noClipboardImage: 'Ejellok image ilo clipboard',
    clipboardPasteFailed: 'Paste jen clipboard ejelok',
    dropFiles: 'Jolok file ko',
    handoff: {
      pickPlatform: 'Kōjerbal juon jikin kōjerbal',
      success: platform => `Kijerbal ñan ${platform}. Kwōmaron bar wōt jino ijin jabdewōt ien.`,
      systemNote: platform => `↻ Kijerbal ñan ${platform} — bar jino ijin jabdewōt ien.`,
      failed: error => `Handoff iokwe: ${error}`,
      timedOut: 'Kajen kōmāne gateway. Eļ̄ōk `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Eļ̄ōk kōmāne',
    boundaryTitle: 'Eļ̄ōk kōmāne iakwe',
    boundaryDesc: 'Eļ̄ōk kōmāne iakwe. Chat n̄an̄ kōmāne eļ̄ōk.',
    reloadWindow: 'Kōmāne window',
    openLogs: 'Kōmāne logs'
  },
  ui: {
    search: {
      clear: 'Kōjāp search'
    },
    pagination: {
      label: 'Kōm̧m̧an peij',
      previous: 'Kōmāne',
      previousAria: 'Kōmāne page kōjāp',
      next: 'Kōmāne',
      nextAria: 'Etal n̄an peej in ļo̧k'
    },
    sidebar: {
      title: 'Baa in pein',
      description: 'Ej kwalok baa in pein in mobile.',
      toggle: 'Ukōt baa in pein'
    }
  },
  menu: {
    file: 'Fail',
    view: 'Kilok',
    agent: 'Rijerbal',
    help: 'Kōmmane',
    newSession: 'Sesshon jid',
    settings: 'Kōnfig',
    sidebar: 'Pein kōn',
    fileBrowser: 'Browser in jikin',
    layoutEditor: 'Editor in layout',
    skills: 'Jeļā',
    cron: 'Wōrk jen lōkta',
    profiles: 'Profail',
    agents: 'Rijerbal',
    artifacts: 'Men Kōm̧m̧an',
    keybinds: 'Shortcut in keyboard',
    about: 'Jān OpenAmer',
    search: 'Puk',
    language: 'Kajin',
    theme: 'Tema',
    themeLight: 'Mōn̄ōn',
    themeDark: 'Pōd',
    themeSystem: 'Kōm̧m̧an'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent eļ̄ōk.',
          'Ekōkōk kōmāne iakwe?',
          'Kōmāne iakwe.',
          'Workspace n̄an̄ kōmāne.',
          'Eļ̄ōk n̄an̄ kōmāne.'
        ],
        bodies: [
          'Kōmāne eōk, kōmāne eōk eōk, o kōmāne eōk eōk. I kan mān code, run tools, iakwe kōmāne eōk.',
          'Kōmāne eōk eōk. I kōmāne eōk, kōmāne eōk, iakwe kōmāne eōk.',
          'Kōmāne eōk eōk. I kōmāne eōk, kōmāne eōk, iakwe kōmāne eōk.',
          'Search repo, edit files, run tests, open PRs. Kōmāne eōk iakwe kōmāne eōk.',
          'Kōmāne eōk eōk. I kōmāne eōk, kōmāne eōk, iakwe kōmāne eōk.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ejā kōmāne eōk?',
          '*stretches* ready iakwe code, nya',
          'mrrp! new session ejā open',
          'tāle up, klāw sheathed',
          'nyaaa~ OpenAmer ejā reporting'
        ],
        bodies: [
          "paste file, paw bug, o toss repo. i'll pounce failing tests iakwe clean diffs, nyan~",
          "describe task. i'll patch, test, iakwe purr PR. careful - i nip unused imports!",
          'Letok juon kōttōpar im in kajjōjō e ilo kodbeis. Riit, ukōt, kōmman — aolep ikijjeen juon di ej niknik.',
          'Peij juon erro ak juon kōttōpar. In dibag āinwōt aō kōbbōk: jibwi, aolep, im juon zoomie iien iien.',
          'Ba juon naan im in riit am file ko, kōmman am test ko, im jijet ilo am branch ikijjeen juon komit ej kapen.'
        ]
      },
      concise: {
        headlines: ['Epoñ.', 'Ij kōttar input', 'Etal.', 'Ij kōttar.', 'Am iien.'],
        bodies: [
          'Kōnono kōn jerbal eo. In kōmmane.',
          'Peij kod, erro ko, ak juon kōttōpar. Uak jidik, ukōt kabōnōk.',
          'Kajit. In riit file ko, kōmman test ko, im jilkin patch ko. Ejjeḷọk filler.',
          'Juon lain ej emōj. In kōḷapḷọk ñe ej jelōk wōt.',
          'Kommand, kwanok, o file path. Iakwo jipen kōmmanen.'
        ]
      },
      creative: {
        headlines: [
          'Repo jikin kōmman, cursor kōmman',
          'Canvas m̧ajen, compiler m̧ajen',
          'Kōmmanen m̧ajen',
          'File m̧ajen, kōmmanen m̧ajen',
          'Muse eok jipen'
        ],
        bodies: [
          'Eok kōmman? Paste an idea, function eok m̧ajen, o dream. Iakwo kōmmanen.',
          'Give me a spark - feature, refactor, o prototype - iakwo kōmmanen code eok eok kōmman.',
          'Kōmmanen eok m̧ajen. Iakwo kōmmanen tests, files, an APIs.',
          'Bring an intent, not a spec. Kōmmanen prototype fast, refine later, an rewrite the world.',
          'Kōmmanen eok eok kōmman. Iakwo remix examples, adapt snippets, an leave a tidy commit.'
        ]
      },
      helpful: {
        headlines: [
          'Ready ȩj kōm̧m̧an',
          'Eok iakwo help today?',
          'Kōm̧m̧an start',
          'Kōmmanen eok eok m̧ajen',
          'Yokwe, OpenAmer eōkā'
        ],
        bodies: [
          'Ask me to open a repo, run tests, fix a bug, o draft a PR. Iakwo help eok.',
          "Point me at a file, paste an error, o describe what you're building. Iakwo kōmmanen.",
          'Try: review my diff, run the test suite, o explain this function. Ask anything about your code.',
          'Iakwo edit files, run commands, search the web, an help eok with bugs. Describe the task.',
          'Share a repo path o kwanok to start. Iakwo kōmmanen replies clear an link back to files.'
        ]
      },
      hype: {
        headlines: [
          'KŌMĀNE EŌKĀ! READY TO SHIP!',
          'OPENAMER ONLINE. KWAJ JELĀ!',
          "Session m̧ajen, infinite W's",
          'DIALED IN',
          'Ready. Ready. Too ready.'
        ],
        bodies: [
          'Kōtaan bug eo, repo eo, ak menin kamman ñan feature eo—ILOM EJ JIKTŌN. Diff ko ñan kōmman. Test ko rej pass. RAN IN!',
          'Drop your task an watch me cook. Files read, tests run, PRs opened - we are NOT losing today, friend.',
          'Bring bug eo elaplok am kile. Ina read, patch, test, commit, einwōt bwe mour eo aō ej kalijeklok. KŌJ!',
          "Describe the task. I'll blitz through files, crush failing tests, an leave a commit that SLAPS. Go go go.",
          "Tiny typo o huge refactor - doesn't matter. I'm shipping clean code today. Name the task an let's WORK."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! emōj aō būromōj ñan jipañ! (^_^)',
          'openamer-chan ej itok! <3',
          'jen code ilo juon wōt!! :3',
          'ij kōttar am kōnaan~',
          'emōj aō jumae im kōṇaan! (>.<)'
        ],
        bodies: [
          "paste a bug o a file path an i'll fix it super gently. tests, diffs, PRs - all with extra care! *sparkle*",
          "tell me what you're making! i love refactors, tiny helpers, an big scary repos alike (>w<)",
          "drop an error, a goal, o a whole folder. i'll tidy it up with lots of love an a clean commit message!",
          'one task at a time, done neatly! i can run tests, patch files, an make your repo feel cozy again <3',
          "say hi o paste a stack trace! no task too small, no repo too tangled. we'll untangle it together!"
        ]
      },
      noir: {
        headlines: [
          'Repo rūkaki, night meḷḷok rūkaki',
          'Cursor e blink. Ij jab kōnāān.',
          'OpenAmer. Ri-kawālej code.',
          'Night kōnāān, prompt būbū',
          'Ej jab case dik'
        ],
        bodies: [
          'Kōmmanen eok eok broken. Iakwo read files, dust for prints, an leave a diff by morning.',
          "You've got a bug. I've got patience an a terminal. Name the case an I'll work it till it talks.",
          'Paste the stack trace, the suspect file, the alibi. I read between the lines an return with the truth.',
          "Every bug leaves a trail. Give me the repo an a lead - I'll follow it, patch it, an close the file.",
          'I keej, i segfault, i eññan eññan eññan - eññan eññan eññan? I keej eññan eññan.'
        ]
      },
      philosopher: {
        headlines: [
          'I kod eññan eññan. Eññan.',
          'I eññan eññan, i eññan eññan.',
          'I eññan eññan eññan.',
          'I eññan eññan eññan eññan.',
          'I eññan eññan eññan eññan.'
        ],
        bodies: [
          'I eññan eññan eññan eññan eññan eññan.',
          'I eññan eññan eññan eññan eññan eññan.',
          'I eññan eññan eññan eññan eññan eññan.',
          'I eññan eññan eññan eññan eññan eññan.',
          'I eññan eññan eññan eññan eññan eññan.'
        ]
      },
      pirate: {
        headlines: [
          'I eññan eññan eññan eññan eññan eññan.',
          'OpenAmer e ilo ilo, he a!',
          'Ta eo jerbal, kaptan?',
          'Kōtlok leen in, keyboard eo emōkaj',
          'Yo ho! Kwōj menin kōmmane nan kien ko'
        ],
        bodies: [
          'Kajjitōk kain men eo kwōj kōjparok—juon bug, juon feature, ak juon test eo eñin—im bañ kōjparok, roñoul. Diffs nan kakkōl.',
          'Jilkin̄e ñan aujōd ko (code eo), im bañ kōjparok hull eo, kōkōļļā cannon ko (tests), im kakkōļļā PR eo eṃṃan.',
          'Paste juon error ak juon plan, kwōj scurvy dog. Bañ kōjparok stack trace eo im kwalok treasure: tests ko eṃṃan.',
          'Ba ña ia X ej kōnono ia. Bañ riit, ukōt, im commit kōn discipline eo an crew eo emṃan, he a.',
          'Jilkin̄e ñan ña juon bug, juon repo path, ak juon menin kōnono. Bañ kōjparok docs ko im kwalok code eo ej jerbal.'
        ]
      },
      shakespeare: {
        headlines: [
          'Jouj im ba, ta jerbal eo kwōj bōk?',
          'Roñ! OpenAmer eṃṃan im etal',
          'Ta news eo jen repository eo am?',
          'Iakwe, cursor e bblink',
          'Kajokmo, iaak kōmman'
        ],
        bodies: [
          'Kajokmo bug, file, im test, iaak kōmman kōmmanen im kōmman diff.',
          'Kajokmo code. Iaak kōmman read, revise, im patch.',
          'Kajokmo stack trace. Iaak kōmman read file, run test, im report.',
          'Kajokmo aim. Iaak kōmman trim branch im kōmman bug kōmmanen.',
          'Kajokmo intent. Iaak read, edit, im commit - im kōmman history clean.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, eji task?',
          'Waves clean, ready kod',
          "Hangin' ten at prompt",
          'Stoked help, bro',
          'Tide up, cursor bblink'
        ],
        bodies: [
          'Etalọk juon file, juon bug, juon stack trace eo epen — naaj kōm̧m̧an. Diffs rej m̧ōkaj, tests rej lukkun jejjet, ejelọk jorrāān.',
          'Kōpiji repo path eo am ak bug eo ej kōm̧m̧an am bōjrak. Kwōj? Kōj naaj etal, kōm̧m̧an, im roñtal ilo am̧in. Em̧m̧an.',
          'Kōnnaan kin men eo kwōj kōnaan: feature, refactor, ak hotfix. Inaaj run tests, jilkinlok patch eo, im kōm̧m̧an bwe en em̧m̧an, brah.',
          'Bug eo eļap? Typo eo edik? Ukokļọk ko jet? Juon ba. Inaaj kōm̧m̧an code eo; kwōj kōm̧m̧an am̧in kōn commits ko raļļap.',
          'Kajjitōk men eo kwōj kōnaan kōm̧m̧an, im kōj naaj m̧ōkaj. Inaaj read, edit, test, im likūt juon commit eo em̧m̧an ļọk jān patrol eo jinoin raan.'
        ]
      },
      teacher: {
        headlines: [
          'Class eo ej jipañ',
          'Ta eo jej kōnaan jela ijin raan?',
          'Em̧m̧an in kōjparok kwe ilo ien eo',
          'Itok kōn juon kajjitōk',
          'Jej jinoe kōn men ko jino'
        ],
        bodies: [
          'Kajjitōk kin jabrewōt file, meļeļe, ak error. Inaaj kwalok unin, ejjab wōt kōm̧m̧an men eo, im kwalok juon waanjoñak eo em̧m̧an.',
          'Kōpiji code ñan review, bug ñan debug, ak meļeļe ñan kōmeļeļe. Inaaj jibañ kwe kajjojo step.',
          'Kwaļọk problem eo. Inaaj kōjepḷaak ñan jerbal ko, kamelele juon juon, im kōṃṃan bwe kwōn maroñ kōjepḷaak juon ilo iien tok.',
          'Kōj naaj riiti code eo ippān doon, loe root cause, im kōṃṃan juon mental model kwōn maroñ kōjerbal bar ilo iien tok.',
          'Kwaļọk etan topic eo ak paste snippet eo. Naaj wor kamelele ko, diagram ilo kōnnaan, im practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell eo eṃōj kōṃṃan. Kōjernọk ñan input.',
          'Agent loop eo ej jab jerbal.',
          'Kōmat ñan kōjoñ.',
          'Stdin eo epeļļo̧k.',
          'Jerbal ko eṃōj kōṃṃan.'
        ],
        bodies: [
          'Kwaļọk repo path, test eo ej jab tōprak, ak stack trace. Jerbal ko: fs, git, exec, search, patch, http.',
          'Kōjoñ juon prompt ñan kōṃṃan tool calls. Ej maroñ kōṃṃan multi-file edits, test runs, jerbal git, im web fetches.',
          'Kwaļọk task eo. Inaaj plan, kōjañ jerbal ko, kamelele output. Logs rej stream inline; diffs rej return pre-apply.',
          'Ej aṃkōt natural language ak structured commands. Flow eo: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Kōmāneļe eōkāen; i kōmāneļe diffs ej kōmāneļe test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ready ej kōmāneļe hewp!',
          'OpenAmer-san ej kōmāneļe wistening',
          '*ṃōnā keyboard dik*',
          'Kōmmane kajitok!',
          'ej kōmāneļe awaiting yur command!'
        ],
        bodies: [
          "paste a buggy fiwe ow a goaw~ i'll wead, patch, and test, aww with tiny pawprints on the diff owo",
          'Kōn bwe en task, anikkar ke em̗m̗an~ Ij jabōd commits m̗m̗an ak refactors m̗m̗an, nyuu~',
          "dwop yur ewwor message hewe! i'll find the cuwpit, fix it, and weave a happy test suite behind me owo",
          'Kōn repo path ak bug, im ij jabōd e uwu. Gwōt bad code, m̗m̗an kwō~',
          'Ij maroñ wun tests, edit files, ak open PRs. Kwōj kōn juon wōd, frien uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ewiā kōmāneļe eōkāen n̄an m̧ajin today?',
        'Ta eo am lukun am?',
        'Ta eo OpenAmer en lale?',
        'Ia jete jitta?',
        'Ta eo aikuj bwe en lale?'
      ],
      bodies: [
        'Jilkinlok juon bug, branch, plan, ak idea ejejjet. Ejaak repo eo im ukot e ñan juon step eo emaron komman kio.',
        'Bwe code, kajjitok, ak jikin eo ej jab emman. Inaaj read e mol eo mokta jen anij ukot.',
        'Jilkinlok task eo, path eo ej failing, ak plan eo ejjab ded. Inaaj jibañ ukot e ñan action.',
        'Bwe problem eo, goal, ak file eo. Inaaj lale mokta im komman bwe step eo eban jab concrete.',
        'Jilkinlok kontext eo ewōr ibbam. Inaaj jibañ kajjitok bwe en plan ak fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode ej on. Ta eo jitta?',
        'Ta eo OpenAmer aikuj bwe en lale ilo ${label}?',
        '${label} mode ej mol.',
        'Iññan ${label} OpenAmer tackle?',
        'Iññan we begin?'
      ],
      bodies: [
        "Kōmāne task, file, ow rough idea. I'll use your configured voice and keep the work grounded in this repo.",
        "Kōmāne context ow the stuck part. I'll adapt to your configured personality.",
        "Kōmāne problem, file, ow idea. I'll follow the personality you've configured.",
        "Kōmāne task here. I'll keep the work grounded in the repo.",
        "Kōmāne context and I'll answer in ${label} mode."
      ]
    }
  }
})
