import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mi = defineLocale({
  common: {
    error: 'Hapa',
    expand: 'Whakawhānui',
    failed: 'I rahua',
    formatJson: 'Whakahōputu JSON',
    free: 'Kore utu',
    loading: 'Kei te uta…',
    notSet: 'Kāore i tautuhia',
    refresh: 'Whakahou',
    remove: 'Tango',
    replace: 'Whakakapi',
    retry: 'Whakamātau anō',
    run: 'Whakahaere',
    send: 'Tukuna',
    set: 'Tautuhia',
    skip: 'Peke',
    update: 'Whakahou',
    on: 'Kā',
    off: 'Weto',
    apply: 'Zastosuj',
    back: 'Wstecz',
    save: 'Zapisz',
    saving: 'Zapisywanie…',
    cancel: 'Anuluj',
    change: 'Huri',
    choose: 'Wybierz',
    clear: 'Tārua',
    close: 'Zamknij',
    collapse: 'Huri ki raro',
    confirm: 'Whakapūmau',
    connect: 'Hono',
    connecting: 'Hono ana',
    continue: 'Kontynuuj',
    copied: 'Skopiowano',
    copy: 'Tārua',
    copyFailed: 'Kua hē te tārua',
    delete: 'Muku',
    docs: 'Dokumentacja',
    done: 'Gotowe',
    tryHint: term => `Spróbuj „${term}”`
  },
  fileMenu: {
    revealFinder: 'Whakaatu i Finder',
    revealExplorer: 'Whakaatu i File Explorer',
    revealFileManager: 'Hapu i te Folder',
    revealInSidebar: 'Whakaatu i te rākau whāiti',
    copyPath: 'Tārua te Ara',
    copyRelativePath: 'Tārua te Ara Whakawhiti',
    rename: 'Hongoinga…',
    delete: 'Muku',
    renameTitle: 'Hongoinga',
    renameLabel: 'Nowa nazwa',
    deleteTitle: name => `Muku i te ${name}?`,
    deleteBody: 'Ka nekehia ki te Papapapa — ka taea te whakaora i reira.',
    pathCopied: 'Kua tārua te ara'
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Kāore i oti te takiuru',
      signInIncompleteMessage: 'I kati te matapihi takiuru i mua i te mutunga o te whakamana.',
      signInFailed: 'I rahua te takiuru',
      signInToRemoteGateway: 'Takiuru ki te kuwaha mamao',
      identityProvider: 'tō kaiwhakarato tuakiri',
      title: 'Kāore i taea e OpenAmer te tīmata',
      description:
        'Kāore te kuaha o muri i tū. Whakamātautia tētahi o ngā hīkoi whakaora i raro. Kāore he mea i konei e mukua ana ō kōrero, ō tautuhinga rānei.',
      remoteTitle: 'Me takiuru ki te kuaha mamao',
      remoteDescription:
        'Kua mutu tō wā o te kuaha mamao. Takiuru anō kia hono anō. Kāore he mea i konei e mukua ana ō kōrero, ō tautuhinga rānei.',
      retry: 'Whakamātautia anō',
      repairInstall: 'Whakatika tāutanga',
      useLocalGateway: 'Whakamahia te kuaha ā-rohe',
      gatewaySettings: 'Tautuhinga kuaha',
      back: 'Hoki',
      openLogs: 'Whakatuwhera rangitaki',
      repairHint: 'Ka whakahaere anō te whakatika i te pūtāuru, ā, ka roa pea ētahi meneti i runga pūrere hou.',
      signOutAndSignIn: 'Takiputa & takiuru',
      remoteFailureHint:
        'Tirohia te URL kuaha me te takiurunga i ngā tautuhinga Kuaha, ka huri rānei ki te kuaha ā-rohe.',
      hideRecentLogs: 'Huna ngā rangitaki tata',
      showRecentLogs: 'Whakaatu ngā rangitaki tata',
      signedInTitle: 'Kua takiuru',
      signedInMessage: 'E hono anō ana ki te kuaha mamao…',
      remoteSignInHint: signInLabel =>
        `Putanga i te wāhanga pūrua o te pūasa remote, ka muaia te ${signInLabel}. Whakamahia te gateway ā-roa hei huri ki te backend.`,
      signInWithProvider: provider => `Tūruru ki te ${provider}`
    },
    errors: {
      gatewayConnectionLost: 'Kua ngaro te hononga ki te kuaha',
      gatewaySignInRequired: 'Me takiuru ki te kuaha',
      ipcBridgeUnavailable: 'Kāore te piriti IPC papamahi e wātea ana.',
      backgroundExited: 'Kua mutu te tukanga OpenAmer i muri.',
      backgroundExitedDuringStartup: 'Kua mutu te tukanga OpenAmer i muri i te tīmata.',
      backendStopped: 'Backend zatrzymany',
      desktopBootFailed: 'Kua hē te boot desktop'
    },
    ready: 'OpenAmer Desktop jest gotowy',
    desktopBootFailedWithMessage: message => `Kua hē te boot desktop: ${message}`,
    steps: {
      connectingGateway: 'Hono ana ki te gateway desktop live',
      loadingSettings: 'Tārua ana ngā tūtohu OpenAmer',
      loadingSessions: 'Tārua ana ngā wāhanga hou',
      startingDesktopConnection: 'Tīmata ana te hononga desktop',
      startingOpenAmerDesktop: 'Uruchamianie OpenAmer Desktop…'
    }
  },
  notifications: {
    region: 'Ngā whakamōhiotanga',
    hide: 'Huna',
    show: 'Whakaatu',
    clearAll: 'Mukua katoa',
    dismiss: 'Whakakore whakamōhiotanga',
    details: 'Taipitopito',
    copyDetail: 'Tārua taipitopito',
    copyDetailFailed: 'Kāore i taea te tārua i te taipitopito whakamōhiotanga',
    backendOutOfDateTitle: 'Kua tawhito te pūmuri',
    backendOutOfDateMessage:
      'He tawhito tō pūmuri OpenAmer i tēnei hanganga papamahi, ā, kāore pea e mahi tika. Whakahōuhia kia ōrite ai.',
    installMethodUnsupportedTitle: 'Tikanga tāuta kāore i tautokohia',
    updateOpenAmer: 'Whakahōu OpenAmer',
    updateReadyTitle: 'Kua rite te whakahōu',
    seeWhatsNew: 'Tirohia ngā mea hōu',
    errors: {
      elevenLabsNeedsKey: 'Me whai ELEVENLABS_API_KEY a ElevenLabs STT.',
      elevenLabsRejectedKey: 'I whakakahore a ElevenLabs i te kī API (401).',
      gatewayAuthFailed: 'I rahua te whakamotuhēhēnga o te tomokanga — tirohia tō API_SERVER_KEY.',
      methodNotAllowed:
        'I whakakahore te papamuri o te papamahi i tēnā tono (405 Kāore te Tikanga i Whakaaetia). Whakamātautia te tīmata anō i a OpenAmer Desktop.',
      microphonePermission: 'I whakakahoretia te whakaaetanga hopuoro.',
      openaiRejectedApiKey: 'I whakakahore a OpenAI i te kī API.',
      openaiTtsNeedsKey: 'Me whai a OpenAI TTS i a VOICE_TOOLS_OPENAI_KEY, i a OPENAI_API_KEY rānei.',
      openaiRejectedApiKeyWithStatus: status => `Kua tangohia e OpenAI te API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Whiria te huri kōrero-ki-tuhinga kia whakamahi i te aratau reo.',
      couldNotStartSession: 'Kāore i taea te tīmata te wāhanga reo.',
      microphoneAccessDenied: 'Kua whakakahoretia te uru ki te hopuoro.',
      microphoneConstraintsUnsupported: 'Kāore tēnei pūrere e tautoko i ngā herenga hopuoro.',
      microphoneFailed: 'I rahua te hopuoro.',
      microphoneInUse: 'Kei te whakamahia kētia te hopuoro e tētahi atu taupānga.',
      microphonePermissionDenied: 'I whakakahoretia te whakaaetanga hopuoro.',
      microphoneStartFailed: 'Kāore i taea te tīmata te hopu i te hopuoro.',
      microphoneUnsupported: 'Kāore tēnei wā whakahaere e tautoko i te hopu hopuoro.',
      noMicrophone: 'Kāore i kitea he hopuoro.',
      noSpeechDetected: 'Kāore i kitea he kōrero.',
      playbackFailed: 'I rahua te whakatangi reo.',
      recordingFailed: 'I rahua te hopu reo.',
      transcriptionFailed: 'I rahua te tuhinga reo.',
      transcriptionUnavailable: 'Kāore anō te tuhituhi reo i te wātea.',
      tryRecordingAgain: 'Whakamātauria anō te hopu reo.',
      unavailable: 'Kāore te reo i wātea'
    },
    native: {
      approvalTitle: 'E hiahiatia ana te whakaaetanga',
      approveAction: 'Whakaae',
      rejectAction: 'Whakakore',
      inputTitle: 'E hiahiatia ana he whakauru',
      inputBody: 'E tatari ana a OpenAmer ki tō whakautu.',
      turnDoneTitle: 'Kua mutu a OpenAmer',
      turnDoneBody: 'Kua reri te whakautu.',
      turnErrorTitle: 'I rahua te huringa',
      backgroundDoneTitle: 'Kua oti te mahi papamuri',
      backgroundFailedTitle: 'I rahua te mahi papamuri',
      creditsTitle: 'Whiwhinga'
    },
    more: count => `${count} anō ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `E wātea ana ${count} ngā huringa hou${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'Kua pau ngā whiwhinga OpenAmer',
    fallbackMessage: 'Kua pau ngā whiwhinga o tō pūkete. Tāpirihia he whiwhinga kia haere tonu.',
    openBilling: 'Whakatuwhera pire',
    addCredits: 'Tāpiri whiwhinga',
    dismiss: 'Whakakore',
    titleProvider: provider => `Brak kredytów — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Huna te paetaha',
    showSidebar: 'Whakaaturia te paetaha',
    search: 'Rapu',
    searchTitle: 'Rapu wāhanga, tirohanga, mahi',
    swapSidebarSides: 'Whakawhiti taha paetaha',
    swapSidebarSidesTitle: 'Whakawhiti taha o ngā wāhanga me te pūtiro kōnae',
    hideRightSidebar: 'Huna te paetaha matau',
    showRightSidebar: 'Whakaaturia te paetaha matau',
    muteHaptics: 'Whakamū ngā tairongo',
    unmuteHaptics: 'Whakakā ngā tairongo',
    openSettings: 'Tuwhera tautuhinga',
    openStarmap: 'Tuwhera kauwhata mahara',
    openKeybinds: 'Ngā pokatata papapātuhi',
    layoutEditor: 'Kaiwhakatika tahora',
    layoutEditorTitle: 'Kaiwhakawhitinga layout — ⌘-pā hei taiao hou i te layout',
    minimize: 'Whakaiti',
    maximize: 'Whakanui',
    closeWindow: 'Katia'
  },
  keybinds: {
    title: 'Ngā pokatata papapātuhi',
    search: 'Rapu pokatata…',
    rebind: 'Herea anō',
    reset: 'Whakahokia ki te taunoa',
    resetAll: 'Whakahokia katoa',
    pressKey: 'Pēhia tētahi pātuhi…',
    set: 'Tautuhi',
    categories: {
      composer: 'Kaitito',
      profiles: 'Kōtaha',
      session: 'Wā',
      navigation: 'Whakatere',
      view: 'Tirohanga'
    },
    actions: {
      'keybinds.openPanel': 'Whakatuwhera pōtuhi papapātuhi',
      'nav.commandPalette': 'Whakatuwhera papatae whakahau',
      'nav.commandCenter': 'Whakatuwhera pokapū whakahau',
      'nav.settings': 'Whakatuwhera tautuhinga',
      'nav.profiles': 'Whakatuwhera kōtaha',
      'nav.skills': 'Whakatuwhera pūkenga',
      'nav.messaging': 'Whakatuwhera karere',
      'nav.artifacts': 'Whakatuwhera taonga',
      'nav.cron': 'Whakatuwhera mahi whakaritea',
      'nav.agents': 'Whakatuwhera māngai',
      'session.new': 'Wā hou',
      'session.newTab': 'Ripa wā hou',
      'session.newWindow': 'Matapihi hou',
      'session.next': 'Wā whai ake',
      'session.prev': 'Wātū o mua',
      'session.slot.1': 'Whakawhiti ki te wātū tata nei 1',
      'session.slot.2': 'Whakawhiti ki te wātū tata nei 2',
      'session.slot.3': 'Whakawhiti ki te wātū tata nei 3',
      'session.slot.4': 'Whakawhiti ki te wātū tata nei 4',
      'session.slot.5': 'Whakawhiti ki te wātū tata nei 5',
      'session.slot.6': 'Whakawhiti ki te wātū tata nei 6',
      'session.slot.7': 'Whakawhiti ki te wātū tata nei 7',
      'session.slot.8': 'Whakawhiti ki te wātū tata nei 8',
      'session.slot.9': 'Whakawhiti ki te wātū tata nei 9',
      'session.focusSearch': 'Rapua ngā wātū',
      'session.togglePin': 'Pine / wetekina te wātū o nāianei',
      'workspace.newWorktree': 'Rākau mahi hou',
      'composer.focus': 'Arotahi ki te kaitito',
      'composer.modelPicker': 'Whakatuwhera kōwhiringa tauira',
      'composer.voice': 'Tīmata / whakamutu kōrero ā-waha',
      'view.toggleSidebar': 'Takahuri paetaha wātū',
      'view.toggleRightSidebar': 'Takahuri kaitirotiro kōnae',
      'view.toggleReview': 'Takahuri pihanga arotake',
      'view.showFiles': 'Whakaatu kaitirotiro kōnae',
      'view.showTerminal': 'Takahuri tāmina',
      'view.newTerminal': 'Tāmina hou',
      'view.nextTerminal': 'Tāmina whai ake',
      'view.prevTerminal': 'Tāmina o mua',
      'view.closeTerminal': 'Katia tāmina',
      'view.terminalSelection': 'Tukuna te kōwhiringa tāmina ki te kaitito',
      'view.closeTab': 'Katia te ripa',
      'view.reopenTab': 'Whakatuwhera anō i te ripa kua katia',
      'view.flipPanes': 'Whakawhiti taha o te pae taha',
      'appearance.toggleMode': 'Takahuri mārama / pōuri',
      'profile.default': 'Whakawhiti ki te kōtaha taunoa',
      'profile.switch.1': 'Whakawhiti ki te kōtaha 1',
      'profile.switch.2': 'Whakawhiti ki te kōtaha 2',
      'profile.switch.3': 'Whakawhiti ki te kōtaha 3',
      'profile.switch.4': 'Whakawhiti ki te kōtaha 4',
      'profile.switch.5': 'Whakawhiti ki te kōtaha 5',
      'profile.switch.6': 'Whakawhiti ki te kōtaha 6',
      'profile.switch.7': 'Whakawhiti ki te kōtaha 7',
      'profile.switch.8': 'Whakawhiti ki te kōtaha 8',
      'profile.switch.9': 'Whakawhiti ki te kōtaha 9',
      'profile.switch.10': 'Whakawhiti ki te kōtaha 10',
      'profile.switch.11': 'Whakawhiti ki te kōtaha 11',
      'profile.switch.12': 'Whakawhiti ki te kōtaha 12',
      'profile.switch.13': 'Whakawhiti ki te kōtaha 13',
      'profile.switch.14': 'Whakawhiti ki te kōtaha 14',
      'profile.switch.15': 'Whakawhiti ki te kōtaha 15',
      'profile.switch.16': 'Whakawhiti ki te kōtaha 16',
      'profile.switch.17': 'Whakawhiti ki te kōtaha 17',
      'profile.switch.18': 'Whakawhiti ki te kōtaha 18',
      'profile.next': 'Kōtaha whai ake',
      'profile.prev': 'Kōtaha o mua',
      'profile.toggleAll': 'Takahuri tirohanga kōtaha katoa',
      'profile.create': 'Hanga kōtaha',
      'composer.send': 'Tuku karere',
      'composer.newline': 'Whakauru rārangi hou',
      'composer.steer': 'Urungi i te huringa e rere ana',
      'composer.queue': 'Tūrari karere',
      'composer.sendQueued': 'Tuku huringa tūrari e whai ake',
      'composer.mention': 'Tūtohu kōnae, kōpaki, URL',
      'composer.slash': 'Papatae whakahau rītaha',
      'composer.help': 'Āwhina tere',
      'composer.history': 'Hurihuri popover / hītori',
      'composer.cancel': 'Katia te popover · whakakore oma'
    },
    subtitle: open => `Pā ki tētahi shortcut hei huri i tōna hononga · ka whakatuwhera anō te ${open} i tēnei papahā.`,
    conflictWith: label => `Kua hono hoki ki te “${label}”`
  },
  language: {
    label: 'Reo',
    description: 'Whiriwhiria te reo mō te atanga papamahi.',
    saving: 'Kei te tiaki i te reo…',
    saveError: 'I rahua te whakahōu reo',
    switchTo: 'Hurihia te reo',
    searchPlaceholder: 'Rapua ngā reo…',
    noResults: 'Kāore he reo i kitea'
  },
  settings: {
    closeSettings: 'Katia ngā tautuhinga',
    exportConfig: 'Kaweake whirihoranga',
    importConfig: 'Kawemai whirihoranga',
    resetToDefaults: 'Tautuhi anō ki ngā taunoa',
    resetConfirm: 'Tautuhia anō ngā tautuhinga katoa ki ngā taunoa OpenAmer?',
    exportFailed: 'I rahua te kaweake',
    resetFailed: 'I rahua te tautuhi anō',
    nav: {
      providers: 'Ngā kaiwhakarato',
      providerAccounts: 'Ngā pūkete',
      providerApiKeys: 'Ngā kī API',
      providerCustomEndpoints: 'Ngā Pito Mutunga Ritenga',
      gateway: 'Kuwaha',
      apiKeys: 'Ngā Utauta me ngā Kī',
      keybinds: 'Ngā Poka Poto Papapātuhi',
      keysTools: 'Utauta',
      keysSettings: 'Tautuhinga',
      archivedChats: 'Ngā Kōrero Kua Whakaputu',
      about: 'Mō',
      billing: 'Utunga',
      notifications: 'Ngā Whakamōhio',
      plugins: 'Ngā Āpiti',
      mcp: 'MCP',
      groups: {
        chat: 'Kōrero me ngā whakautu',
        connect: 'Uru me ngā kī',
        behavior: 'Whanonga',
        surface: 'Atanga',
        system: 'Pūnaha'
      },
      appearanceViews: {
        display: 'Whakaaturanga',
        language: 'Reo',
        pet: 'Hoa',
        theme: 'Kaupapa'
      },
      modelViews: {
        main: 'Tauira matua',
        fallback: 'Ngā tauira whakakapi',
        auxiliary: 'Ngā tauira āwhina',
        subagents: 'Ngā māngai iti',
        moa: 'Ranunga māngai'
      }
    },
    plugins: {
      title: 'Ngā Āpiti Papamahi',
      blurb:
        'Ko ngā toronga UI kua utaina ki tēnei taupānga — he mea whakauru ki te hanga, he mea maka rānei ki te kōpaki desktop-plugins (tae atu ki ngā mea ka tuhia e OpenAmer). Ka tango te whakakore i tētahi āpiti i te wā tonu, ā, ka mau tonu i ngā whakaara anō.',
      openFolder: 'Whakatuwhera kōpaki āpiti',
      rescan: 'Tirotiro anō',
      reveal: 'Whakaatu i te kaiwhakahaere kōnae',
      enable: 'Whakahohe',
      disable: 'Whakakore',
      failed: 'I rahua',
      empty: 'Kāore anō he āpiti papamahi kia whakaurua.',
      kinds: {
        bundled: 'kua whakaurua tahitia',
        disk: 'kei te kōpae',
        runtime: 'wā whakahaere'
      },
      count: n => `Kua tāutatia a ${n}`,
      manage: 'Whakahaere plugin kaiwhakahaere'
    },
    notifications: {
      title: 'Ngā whakamōhiotanga',
      intro:
        'He whakamōhiotanga papamahi taketake, wehe atu i ngā whakamōhiotanga iti o roto taupānga. Kei te pūrere ake ēnei — ka pupuri ia rorohiko i āna ake tautuhinga.',
      enableAll: 'Whakahohe whakamōhiotanga',
      enableAllDesc: 'Whakakā matua. Whakaweto i tēnei kia mutu ai ngā whakamōhiotanga katoa i raro.',
      focusedHint: 'Ka puta noa ngā matohi whakaotinga ina kei te papamuri a OpenAmer.',
      kinds: {
        approval: {
          label: 'Me whakaae',
          description: 'Kei te tatari tētahi whakahau kia whakaaetia, kia whakakorengia rānei e koe.'
        },
        input: {
          label: 'Kei te hiahiatia he tāuru',
          description: 'Kua pātai a OpenAmer, kei te hiahia rānei i tētahi kupuhipa, muna rānei.'
        },
        turnDone: {
          label: 'Kua rite te whakautu',
          description: 'Kua mutu tētahi huri i a OpenAmer i te papamuri.'
        },
        turnError: {
          label: 'I rahua te huri',
          description: 'I mutu tētahi huri me tētahi hapa.'
        },
        backgroundDone: {
          label: 'Kua mutu te mahi papamuri',
          description: 'Kua oti tētahi whakahau tauranga i whakapapamuri.'
        },
        credits: {
          label: 'Ngā matohi whiwhinga',
          description: 'Kua okioki, kua whakaora rānei te urunga nama.'
        }
      },
      test: 'Tukuna he whakamōhio whakamātautau',
      testTitle: 'OpenAmer',
      testBody: 'Kei te mahi ngā whakamōhio.',
      testSent:
        'Kua tukuna te whakamātautau. Ki te kore he mea e puta, tirohia ngā whakaaetanga whakamōhio o tō OS me Arotahi/Kaua e Whakararuraru.',
      testUnsupported: 'Kāore tēnei pūnaha e tautoko i ngā whakamōhio taketake.',
      completionSoundTitle: 'Oro Whakaoti',
      completionSoundDesc:
        'Ka whakatangihia ina mutu te tahuritanga a te māngai. Kōwhiria he tatūkē, ka tirohia i konei.',
      completionSoundPreview: 'Tirohanga'
    },
    sections: {
      model: 'Tauira',
      chat: 'Kōrerorero',
      appearance: 'Āhua',
      workspace: 'Wāhi Mahi',
      safety: 'Haumaru',
      memory: 'Pūmahara me te Horopaki',
      voice: 'Reo',
      advanced: 'Matatau'
    },
    searchPlaceholder: {
      about: 'Mō te Papamahi OpenAmer',
      config: 'Rapua ngā tautuhinga...',
      gateway: 'Hononga kuwaha...',
      keys: 'Rapua ngā kī API...',
      mcp: 'Rapua ngā tūmau MCP...',
      sessions: 'Rapua ngā wātū pūranga...'
    },
    modeOptions: {
      light: {
        label: 'Mārama',
        description: 'Mata papamahi kanapa'
      },
      dark: {
        label: 'Pōuri',
        description: 'Wāhi mahi iti whiti'
      },
      system: {
        label: 'Pūnaha',
        description: 'Whāia te āhua o te OS'
      }
    },
    appearance: {
      title: 'Āhua',
      intro:
        'He manakohanga whakaatu mō te papamahi anake ēnei. Ka whakahaere te aratau i te kanapa; ka whakahaere te kaupapa i te papatae whakahua me te whakaahua mata o te kōrero.',
      colorMode: 'Aratau Tae',
      colorModeDesc: 'Kōwhiria he aratau pūmau, ka tuku rānei i a OpenAmer kia whai i tō tautuhinga pūnaha.',
      toolViewTitle: 'Whakaatu Waea Utauta',
      toolViewDesc: 'Ka huna te hua i ngā utanga utauta mata; ka whakaatu a Hangarau i te urunga/putanga katoa.',
      uiScaleTitle: 'Āwhata UI',
      translucencyTitle: 'Mārakerake Matapihi',
      translucencyDesc: 'Tirohia tō papamahi mā te matapihi katoa. macOS me Windows anake.',
      backdropTitle: 'Papamuri Kōrero',
      backdropDesc: 'Te whakaahua whakapakoko māmewa kei muri i te kōrerorero.',
      embedsTitle: 'Whakaurunga ā-rārangi',
      embedsDesc:
        'Ka utaina ngā arokite whaihua mai i ngā pae tuatoru (YouTube, X, …). Ka whakaatu a Pātai i tētahi tohu wāhi kia whakaae koe ki ia mea; ka utaina aunoa e Ngā wā katoa; ka pupuri a Wetohia i ngā hononga noa.',
      embedsAsk: 'Pātai',
      embedsAlways: 'Ngā wā katoa',
      embedsOff: 'Wetohia',
      product: 'Hua',
      productDesc: 'Mahinga taputapu pai ki te tangata me ngā whakarāpopoto poto.',
      technical: 'Hangarau',
      technicalDesc: 'Whakaurua ngā whakaurunga/ngā hua taputapu mata me ngā taipitopito taumata iti.',
      themeTitle: 'Kaupapa',
      themeDesc: 'Ngā papatae papamahi anake. Ka whakamahia te aratau kua tīpakohia ki runga.',
      installTitle: 'Tāuta mai i VS Code',
      installDesc:
        'Whakapiria tētahi ID toronga Marketplace (hei tauira, dracula-theme.theme-dracula) kia huri ai tōna kaupapa tae hei papatae papamahi.',
      installButton: 'Tāuta',
      installing: 'E tāuta ana…',
      installError: 'Kāore i taea tērā kaupapa te tāuta.',
      removeTheme: 'Tango kaupapa',
      importedBadge: 'Kua kawemai',
      pet: {
        title: 'Mōkai',
        intro:
          'Whāngaihia he mōkai petdex pūkoro e rewa ana i runga i te taupānga, ā, ka urupare ki ngā mahi a OpenAmer — e oma ana i te wā e mahi ana ngā taputapu, e whakanui ana i te angitu, e pōuri ana i ngā hapa.',
        restartHint:
          'Me whakaara anō ngā mōkai — i tīmata te taupānga e rere ana i mua i te tāpiritanga o tēnei āhuatanga. Whakamutua, whakatuwheratia anō a OpenAmer, kātahi ka hoki mai ki konei.',
        on: 'Kā',
        off: 'Weto',
        scaleTitle: 'Rahi',
        scaleDesc: 'Whakarahitia te mōkai e rewa ana. Ka pā tonu ki ngā wāhi katoa.',
        roamTitle: 'Haereere',
        roamDesc: 'Tukua te mōkai kia haereere noa i te matapihi ina noho puku ana.',
        chooseTitle: 'Kōwhiria he mōkai',
        chooseDesc: 'Ka tāutahia te mea ka kōwhiria (ki te hiahiatia) ā ka whakahohea.',
        searchPlaceholder: 'Rapua ngā mōkai…',
        unreachable:
          'Kāore i taea te toro atu ki te taiwhanga petdex. Tirohia tō hononga, kātahi ka whakatuwhera anō i tēnei whārangi.',
        installedTag: 'kua tāuta',
        generatedTag: 'Kua hangaia',
        deleteBody: 'Ka mukua pūtia tēnei mōkai — kāore e taea te tāuta anō.',
        deleteConfirm: 'Mukua',
        renameTitle: 'Whakaingoa anō i te mōkai',
        renamePlaceholder: 'Whakaingoatia tō mōkai',
        renameSave: 'Tiaki',
        noneAvailable: 'Kāore he mōkai e wātea ana hei whakahohe ināianei.',
        turnOnFailed: 'Kāore i taea te whakakā i te mōkai.',
        turnOffFailed: 'Kāore i taea te whakaweto i te mōkai.',
        noMatch: query => `Kāore he pet i te rite ki a "${query}".`,
        countCapped: (cap, total) => `E whakaatu ana i te ${cap} o te ${total} — tuhia hei whānui ake.`,
        count: n => `${n} mōkai${n === 1 ? '' : 's'}.`,
        uninstall: name => `Odinstaluj ${name}`,
        delete: name => `Muku i te ${name}`,
        deleteTitle: name => `Muku i te ${name}?`,
        rename: name => `Hongoinga i te ${name}`,
        exportPet: name => `Kaweake i a ${name}`,
        adoptFailed: slug => `Kāore e taea te whāngai i te ${slug}`,
        uninstallFailed: slug => `Kāore i taea te wetetāuta i a ${slug}`,
        renameFailed: slug => `Kāore i taea te whakaingoa anō i a ${slug}`,
        exportFailed: slug => `Kāore i taea te kaweake ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Whakawhānui i te tūtohu me ngā whakahaere i roto i te app katoa. Ka mahi hoki te Cmd/Ctrl me te +, - me te 0. Ināianei: ${percent}%.`,
      embedsReset: (count: number) => `Tautuhi anō ${count} kua whakaaetia ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Kua ruruhia mō te pūrua ${profile} — he tūtohu ake tōna i ia pūrua.`,
      installPlaceholder: 'kaiwhakaputa.toronga',
      installed: name => `Zainstalowano „${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Kākāriki neon i runga i te pango — tāpare matatiki',
        ember: 'Whero mahana me te parahi — āhua whare ahi',
        midnight: 'Puru-pāpura hōhonu me ngā whakarei mātao',
        mono: 'Hina mā — iti, arotahi',
        openamer: 'Ngā tae kōata māota me ngā whakarei puru OpenAmer',
        'openamer-2026': 'Kōwhai makariri, mahi pōuri, kaiwhakawhana pill — te paerewa 2026',
        slate: 'Kikorangi pōhatu cool — te kauputu hurihuri a te kaiwhakawhana',
        'openamer-2027': 'Kānape pepa whakapaparanga, pōuri matā, kotahi tohu kikorangi — te paerewa 2027'
      },
      themeSearchPlaceholder: 'Rapu i ā koutou kauputu hurihuri, i te VS Code Marketplace rānei…',
      themeMarketplaceTag: 'Nō te VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Papamahi',
      versionUnavailable: 'Kāore te putanga i te wātea.',
      updates: 'Whakahōutanga',
      checkNow: 'Tirohia ināianei',
      checking: 'E tirotiro ana…',
      seeWhatsNew: 'Tirohia ngā mea hōu',
      updateNow: 'Whakahōutia ināianei',
      releaseNotes: 'Ngā tuhinga tuku',
      onLatest: 'Kei te putanga hou rawa koe.',
      installing: 'Kei te tāuta he whakahōutanga ināianei.',
      cantUpdate: 'Kāore e taea e tēnei hanga te whakahōu i a ia anō mai i roto i te taupānga.',
      cantReach: 'Kāore i taea e mātou te toro atu ki te tūmau whakahōu.',
      tapCheck: 'Pāwhiritia "Tirohia ināianei" ki te rapu whakahōutanga.',
      justNowSuffix: '· ināianei tonu',
      automaticUpdates: 'Whakahōutanga aunoa',
      automaticUpdatesDesc:
        'Ka tirotiro a OpenAmer i ngā whakahōutanga aunoa i te papamuri, ā, ka whakamōhio atu ki a koe ina rite ana tētahi.',
      never: 'kore rawa',
      justNow: 'ināianei tonu',
      version: value => `Putanga ${value}`,
      updateReady: count => `Kua rite tētahi whakahōunga hou (${count} huringa${count === 1 ? '' : 's'} kei roto).`,
      lastChecked: age => `I taki whakamutungatia ${age}`,
      branchCommit: (branch, commit) => `Peka ${branch} · Tukunga ${commit}`,
      minAgo: count => `${count} meneti ki muri`,
      hoursAgo: count => `${count} hāora ki muri`,
      daysAgo: count => `${count} rā ki muri`
    },
    gateway: {
      modeTitle: 'Aratau hononga',
      localTitle: 'Kuaha ā-rohe',
      localDesc: 'Tīmata he tuarā OpenAmer tūmataiti ki localhost. Ko te taunoa tēnei, ka mahi tuimotu.',
      inheritTitle: 'Whakamahia te kuaha taunoa',
      inheritDesc: 'Tangohia te whakarerekētanga o tēnei kōtaha, ka whakamahi i te hononga taunoa.',
      remoteTitle: 'Kuaha ā-tawhiti',
      remoteDesc: 'Honoa tēnei anga papamahi ki tētahi tuarā OpenAmer ā-tawhiti.',
      remoteAuthHint:
        'Ka whakamahi ngā kuaha kua whakahaerehia i OAuth, i tētahi ingoa kaiwhakamahi me tētahi kupuhipa rānei; ka taea e ngā mea whaiaro-whakahaere te whakamahi i tētahi tohu wātū.',
      cloudDesc:
        'Takiuru kia kotahi ki OpenAmer Cloud, kōwhiria mai ngā māngai i tō pūkete — kāore he URL hei whakapiri.',
      cloudSignIn: 'Takiuru ki OpenAmer Cloud',
      cloudSignedIn: 'Kua takiuru ki OpenAmer Cloud',
      cloudNeedsSignIn: 'Takiuru ki OpenAmer Cloud kia kitea ngā māngai i tō pūkete.',
      cloudSignedInDesc: 'Kua takiuru koe. Kōwhiria tētahi māngai i raro nei; ka whakahou aunoa te wātū.',
      cloudAgentsTitle: 'Ōu māngai',
      cloudOrgPickerTitle: 'Kōwhiria tētahi whakahaere',
      cloudOrgSelect: 'Kōwhiri',
      cloudOrgChange: 'Hurihia te whakahaere',
      cloudLoadingAgents: 'E uta ana i ō māngai…',
      sshHostPickTitle: 'Kaihautū',
      sshHostPickDesc: "He ingoa kē mō te kaihautū mai i ~/.ssh/config, rānei 'Ritenga' hei tapa i tētahi.",
      sshHostCustom: 'Ritenga (tāuru ā-ringa)…',
      sshUserTitle: 'Kaiwhakamahi',
      sshUserDesc: 'Wātea = ~/.ssh/config, rānei tō kaiwhakamahi ināianei.',
      sshUserPlaceholder: 'mai i ~/.ssh/config',
      sshPortTitle: 'Tauranga',
      sshPortDesc: 'Wātea = 22, rānei te tauranga ~/.ssh/config.',
      sshKeyTitle: 'Kōnae tuakiri',
      sshKeyDesc: 'Ara o te kī tūmataiti. Wātea = ssh-agent, rānei ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ara OpenAmer (kōwhiringa)',
      sshOpenAmerPathDesc: 'Ara katoa ki te kōnae whakahaere openamer mamao. Wātea = kite aunoa.',
      sshOpenAmerPathPlaceholder: 'kite aunoa',
      sshTestConnection: 'Whakamātautau SSH',
      sshConnect: 'Tūhono',
      sshButtonsHint: 'Ka whakamahia te Tiaki ā te whakarewatanga e whai ake. Ka hono anō a Tūhono ināianei.',
      sshIncompleteHost: 'Whakaurua he kaihautū SSH i mua i te hono.',
      sshErrUnreachable:
        'Kāore i taea te toro atu ki tēnā kaihautū mā SSH. Tirohia te kaihautū, te tauranga, me tō whatunga.',
      sshErrAuth:
        'I rahua te whakamotuhēhē SSH. Utaina tō kī ki te ssh-agent (ssh-add), ka tautuhi rānei i tētahi IdentityFile i ~/.ssh/config — ka whakahaere a OpenAmer i ssh me te kore pāhekoheko.',
      sshErrHostKey:
        'Kua REREKĒ te kī kaihautū mai i tō hono whakamutunga. Whakaūngia e tika ana tēnei, kātahi ka whakahaere i ssh-keygen -R <host> me te hono anō.',
      sshErrNotInstalled:
        'Kāore a OpenAmer i te tāuta i runga i te pūnga mamao. Tāutahia ki reira (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh), whakaritea rānei te ara OpenAmer.',
      sshErrPlatform:
        'Kāore e tautokohia te pae mamao. Ka tautoko te aratau SSH o OpenAmer Desktop i ngā pūnga mamao Linux, macOS, me Windows.',
      sshErrTimeout: 'Kua pau te wā o te hononga SSH. Kāore pea te pūnga e taea, kei te moe rānei.',
      sshErrUpdateRequired: 'Whakahōuhia a OpenAmer i te pūnga mamao i mua i te hono mā Desktop SSH.',
      sshErrUnknown: 'Kua rahua te hononga SSH.',
      loading: 'E uta ana i ngā tautuhinga kūwaha...',
      unavailableTitle: 'Kāore ngā tautuhinga kūwaha i te wātea',
      unavailableDesc: 'Kāore te piriti IPC papamahi e whakarato i ngā tautuhinga kūwaha.',
      title: 'Hononga Kūwaha',
      envOverride: 'whakakorenga taurangi taiao',
      intro:
        'Ka tīmata a OpenAmer Papamahi i tōna ake kūwaha paetata mā te taunoa. Whakamahia he kūwaha mamao kia whakahaere tēnei taupānga i tētahi pūnaha tuarā OpenAmer e haere kē ana i tētahi atu rorohiko, kei muri rānei i tētahi takawaenga whirinaki. Kōwhiria he kōtaha i raro nei hei whakarite i tōna ake kaihautū mamao.',
      appliesTo: 'Ka pā ki',
      allProfiles: 'Ngā kōtaha katoa',
      defaultConnection: 'Te hononga taunoa mō ia kōtaha kāore ōna ake tautuhinga whakakapi.',
      profileConnection: profile =>
        `Ka whakamahia tēnei hononga ina ko “${profile}” te kōtaha hohe anake. Kōwhiria Whakamahia te kūwaha taunoa hei tango i tōna tautuhinga whakakapi.`,
      envOverrideTitle: 'Kei te whakahaere ngā taurangi taiao i tēnei wātū papamahi.',
      envOverrideDesc:
        'Whakakorehia a OPENAMER_DESKTOP_REMOTE_URL me OPENAMER_DESKTOP_REMOTE_TOKEN hei whakamahi i te tautuhinga kua tiakina i raro nei.',
      cloudTitle: 'Kapua OpenAmer',
      cloudSignInTitle: 'Kapua OpenAmer',
      cloudOrgRole: role => `Tūranga: ${role}`,
      cloudNoAgents: {
        before: 'Kāore he māngai i kitea i tēnei pūkete. Waihangatia tētahi ki te ',
        linkText: 'tomokanga OpenAmer',
        after: ', kātahi ka tāmata.'
      },
      cloudRefresh: 'Tāmata',
      cloudConnect: 'Hono',
      cloudConnecting: 'Kei te hono…',
      cloudDiscoverFailed: 'Kāore i taea te uta ō māngai Kapua OpenAmer',
      cloudConnectFailed: 'Kāore i taea te tūhono ki taua māngai',
      cloudSignInFailed: 'I rahua te takiuru ki te Kapua OpenAmer',
      cloudSignedOutTitle: 'Kua takiputa i te Kapua OpenAmer',
      cloudSignedOutMessage: 'Kua ūkuia te wātū Kapua OpenAmer.',
      cloudConnectedTitle: 'Kua tūhono',
      cloudConnectedPill: 'Kua tūhono',
      cloudConnectedTo: name => `Kua tūhono ki ${name}.`,
      cloudAgentProvisioning: 'Kei te whakarite…',
      cloudStatusLabel: status => `Tūnga: ${status}`,
      remoteUrlTitle: 'URL mamao',
      remoteUrlDesc:
        'Te URL pūtake mō te pūnaha tuarā o te papatohu mamao. Ka tautokona ngā kuhimua ara, hei tauira /openamer.',
      probing: 'E taki ana me pēhea tēnei kūwaha e whakamotuhēhē ai…',
      probeError:
        'Kāore anō kia taea te toro atu ki tēnei kūwaha. Tirohia te URL — ka puta te tikanga whakamotuhēhē ina whakautu mai.',
      signedIn: 'Kua takiuru',
      signIn: 'Takiuru',
      signOut: 'Takiputa',
      signInWith: provider => `Takiuru mā ${provider}`,
      authTitle: 'Whakamotuhēhēnga',
      authSignedInPassword:
        'Ka whakamahi tēnei kūwaha i te ingoa kaiwhakamahi me te kupuhipa. Kua takiuru koe; ka tāmata aunoa te wātū.',
      authSignedInOauth: 'Ka whakamahi tēnei kūwaha i te OAuth. Kua takiuru koe; ka tāmata aunoa te wātū.',
      authNeedsPassword:
        'Ka whakamahi tēnei kūwaha i te ingoa kaiwhakamahi me te kupuhipa. Takiuru hei whakamana i tēnei taupānga papamahi.',
      authNeedsOauth: provider =>
        `Ka whakamahi tēnei kūwaha i te OAuth. Takiuru mā ${provider} hei whakamana i tēnei taupānga papamahi.`,
      tokenTitle: 'Waehere wātū',
      tokenDesc:
        'Ko te waehere wātū papatohu e whakamahia ana mō te urunga REST me WebSocket. Waiho kia pātea hei pupuri i te waehere kua tiakina.',
      existingToken: value => `Waehere o nāianei ${value}`,
      savedToken: 'kua tiakina',
      pasteSessionToken: 'Whakapiri waehere wātū',
      testRemote: 'Whakamātau hononga mamao',
      saveForRestart: 'Tiakina mō te tīmatanga anō e whai ake nei',
      saveAndReconnect: 'Tiakina ka tūhono anō',
      diagnostics: 'Tātaritanga',
      diagnosticsDesc: 'Whakaaturia te desktop.log ki tō kaiwhakahaere kōnae — he āwhina ina kore te kūwaha e tīmata.',
      openLogs: 'Whakatuwhera rangitaki',
      incompleteTitle: 'Kāore anō kia oti te kūwaha mamao',
      incompleteSignIn: 'Tāurua he URL mamao, ka takiuru i mua i te huri ki te aratau mamao.',
      incompleteToken: 'Tāurua he URL mamao me tētahi maimai wātū i mua i te whakawhiti ki te aratau mamao.',
      incompleteSignInTest: 'Tāurua he URL mamao, ka takiuru ai i mua i te whakamātau.',
      incompleteTokenTest: 'Tāurua he URL mamao me tētahi maimai wātū i mua i te whakamātau.',
      enterUrlFirst: 'Tāurua he URL mamao i te tuatahi.',
      restartingTitle: 'E tīmata anō ana te hononga kūwaha',
      savedTitle: 'Kua tiakina ngā tautuhinga kūwaha',
      restartingMessage: 'Ka tūhono anō a OpenAmer Papamahi mā ngā tautuhinga kua tiakina — ka tuwhera tonu te anga.',
      savedMessage: 'Kua tiakina mō te tīmatanga anō e whai ake nei.',
      connectedTo: (baseUrl, version) => `Kua tūhono ki ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Ka taea te toro atu ki te kūwaha mamao',
      signedOutTitle: 'Kua takiputa',
      signedOutMessage: 'Kua whakawāteatia te wātū kūwaha mamao.',
      failedLoad: 'Kāore i taea te uta ngā tautuhinga kūwaha',
      signInFailed: 'I rahua te takiuru',
      signOutFailed: 'I rahua te takiputa',
      testFailed: 'I rahua te whakamātautau kūwaha mamao',
      applyFailed: 'Kāore i taea te hoatu ngā tautuhinga kūwaha',
      saveFailed: 'Kāore i taea te tiaki ngā tautuhinga kūwaha',
      sshTitle: 'Tūhono mā SSH',
      sshDesc:
        'Ka whakarewahia a OpenAmer ki te pūrere mamao mā SSH, ka tūhonotia ki tēnei taupānga mā tētahi ara huna — kāore he mea hei tīmata, hei whakatuwhera rānei māu. Me whai urunga SSH ā-kī e mahi ana ki te pūrere hautū.',
      sshTrustHint:
        'Ka whirinakihia, ka mau hoki te kī hautū tuatahi ka whakaaturia; ki te huri ā muri ake, ka aukatia te tūhononga.',
      sshHostTitle: 'Kōpaki',
      sshHostDesc: 'user@host, he alias Kōpaki mai i ~/.ssh/config.',
      sshHostPick: 'Tīpakohia he kōpaki…',
      sshReachable: (host, platform) => `Ka taea te toro: ${host} (${platform}) — kua kitea a OpenAmer`
    },
    keys: {
      loading: 'Kei te uta ngā kī API me ngā whakamana...',
      failedLoad: 'Kua rahua te uta i ngā kī API',
      empty: 'Kāore anō he mea kua whirihorahia i tēnei kāwai.'
    },
    mcp: {
      loading: 'Kei te uta i ngā tūmau MCP...',
      failedLoad: 'Kua rahua te uta i te whirihoranga MCP',
      nameRequiredTitle: 'Me whai ingoa',
      nameRequiredMessage: 'Hoatu he kī whirihoranga ki tēnei tūmau MCP.',
      objectRequired: 'Me ahanoa JSON te whirihoranga tūmau',
      invalidJson: 'He muhu te JSON MCP',
      saveFailed: 'Kua rahua te tiaki',
      removeFailed: 'Kua rahua te tango',
      gatewayUnavailableTitle: 'Kāore te kuwaha e wātea',
      gatewayUnavailableMessage: 'Hono anō ki te kuwaha i mua i te uta anō i te MCP.',
      reloadedTitle: 'Kua uta anō ngā taputapu MCP',
      reloadedMessage: 'Ka pā ngā anga taputapu hou ki ngā hurihanga hou.',
      catalogEmpty: 'Kāore he tūemi pūtāhua e wātea ana.',
      catalogInstalled: 'Kua whakaurua',
      catalogEnabled: 'Kua whakahohea',
      catalogNeedsInstall: 'Me hanga',
      catalogInstall: 'Whakauru',
      catalogInstalling: 'E whakauru ana...',
      catalogEnvRequired: 'Whakakiia ngā uara e hiahiatia ana i mua i te whakauru.',
      statusConnecting: 'E hono ana…',
      statusNeedsAuth: 'Me whakamana',
      statusError: 'Hapa',
      statusOff: 'Weto',
      allServers: 'Ngā tūmau katoa',
      authenticatedTitle: 'Kua whakamanatia',
      waitingForBrowser: 'E tatari ana ki te pūtirotiro…',
      authenticate: 'Whakamana',
      unsavedConnect: 'Kāore i tiakina — tiakina mcp.json kia hono ai.',
      noOutput: 'Kāore anō he putanga.',
      reloadFailed: 'Kua rahu te whakahou MCP',
      savedTitle: 'Kua tiaki te tūmau MCP',
      savedMessage: name => `Ka mana a ${name} i muri i te utanga anō o MCP.`,
      newServer: 'Tūmau hou',
      reload: 'Tōhēa anō MCP',
      reloading: 'E whakahou ana…',
      emptyTitle: 'Kāore he tūmau MCP',
      emptyDesc: 'Tāpiri tūmau stdio rānei HTTP hei whakaatu i ngā taputapu MCP',
      disabled: 'kore',
      editServer: 'Whakatika tūmau',
      name: 'Ingoa',
      serverJson: 'JSON tūmau',
      remove: 'Tango',
      saveServer: 'Tiaki tūmau',
      test: 'Tirohia te hononga',
      testing: 'E tiro ana…',
      testOk: count => `Kua tūhono — ${count} taputapu${count === 1 ? '' : 's'} e wātea ana`,
      testFailed: 'Kua rahu te hononga',
      enableServer: name => `Whakahohe ${name}`,
      disableServer: name => `Monokia ${name}`,
      serverEnabled: name => `Kua whakahohea ${name} — ka pā ki ngā wātū hou.`,
      serverDisabled: name => `Kua monokia ${name} — ka pā ki ngā wātū hou.`,
      toggleFailed: name => `I rahua te takahuri i ${name}`,
      tabServers: 'Tūmau',
      tabCatalog: 'Rārangi',
      catalogLoading: 'Kei te uta i te rārangi MCP...',
      catalogLoadFailed: 'I rahua te uta i te rārangi MCP',
      catalogInstallStarted: name => `Kei te tāuta i ${name}... ka pā ki ngā wātū hou ina oti.`,
      catalogInstallFailed: name => `I rahua te tāuta i ${name}`,
      catalogEnvPrompt: name => `Me whai taipitopito tuakiri a ${name}`,
      capabilitySummary: (tools, prompts, resources) =>
        `Kua whakahohea ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      authenticatedMessage: (server, count) => `${server}: ${count} taputapu`,
      enableTool: tool => `Whakahohe i ${tool}`,
      disableTool: tool => `Monokia a ${tool}`
    },
    model: {
      loading: 'E uta ana i te whirihoranga tauira...',
      appliesDesc:
        'Ka pā ki ngā wātū hou. Whakamahia te kōwhiri tauira i te kaitito ki te whakawhiti tere i te kōrerorero hohe.',
      provider: 'Kaiwhakarato',
      tasks: {
        compression: {
          label: 'Kōpeketanga',
          hint: 'Whakapōtae horopaki'
        },
        skills_hub: {
          label: 'Pūtahi pūkenga',
          hint: 'Rapunga pūkenga'
        },
        approval: {
          label: 'Whakaaetanga',
          hint: 'Whakaaetanga aunoa atamai'
        },
        mcp: {
          hint: 'Whakatere taputapu MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Whakaputa taitara',
          hint: 'Taitara wātū'
        },
        curator: {
          label: 'Kaitiaki',
          hint: 'Arotakenga whakamahinga pūkenga'
        },
        vision: {
          label: 'Tirohanga',
          hint: 'Tātari whakaahua'
        },
        web_extract: {
          label: 'Tangohanga tukutuku',
          hint: 'Whakarāpopoto whārangi'
        }
      },
      model: 'Tauira',
      applying: 'E whakatinana ana...',
      defaultsLabel: 'Taunoa',
      reasoning: 'Whakaaroaro',
      reasoningOff: 'Weto',
      defaultsFailed: 'I rahua te tiaki i ngā taunoa tauira',
      auxiliaryTitle: 'Ngā tauira āwhina',
      resetAllToMain: 'Tautuhi anō katoa ki te matua',
      auxiliaryDesc:
        'Ka rere ngā mahi āwhina i runga i te tauira matua mā te taunoa. Whakaritea he tauira motuhake ki tētahi mahi hei whakakapi.',
      setToMain: 'Tautuhia ki te matua',
      change: 'Whakarerekē',
      autoUseMain: 'aunoa · whakamahia te tauira matua',
      providerDefault: '(taunoa kaiwhakarato)',
      fallbackAdd: 'Tāpiri whakakapi',
      fallbackEmpty: 'Kāore he tauira whakakapi — ka whakamahia te tauira taunoa ki te kore e rahua.',
      notInCatalog: 'kāore i te rārangi tauira a tēnei kaiwhakarato — ka taea ngā karanga te hoki ki tētahi whakakapi.',
      moaDesc:
        'Whakaputa i ngā preset ingoa hei tauira i raro i te kaiwhakawhana Mixture of Agents. Ko te kōtāpoti te tauira e mahi ana - ka rere ia huringi o te kaiwhakawhana, ā ka utua ki tōna kaiwhakawhana te nuinga o te utu.',
      staleAux: (count, names, provider) =>
        `${count} tūmahi āwhina${count === 1 ? '' : 's'} (${names}) ka whakahaere tonu i runga i ${provider}, ehara i tō tauira matua.`,
      otherProviders: 'ētahi atu kaiwhakawhana',
      setDefault: 'Whakatakotoria',
      addPreset: 'Tāpiri preset',
      addReference: 'Tāpiri tauira tohu',
      aggregator: 'Kōtāpoti'
    },
    providers: {
      connectAccount: 'Honoa he pūkete',
      haveApiKey: 'Kei a koe he kī API?',
      intro:
        'Takiuru mā te ohaurunga — kāore he kī API hei tārua. Ka whakahaere a OpenAmer i te takiuru pūtirotiro māu, i konei tonu i te taupānga.',
      connected: 'Kua honoa',
      collapse: 'Whakaiti',
      connectAnother: 'Honoa tētahi atu kaiwhakarato',
      otherProviders: 'Ētahi atu kaiwhakarato',
      disconnect: 'Momotu',
      disconnectInTerminal: 'Wetekina (ka whakahaere i te whakahau tango i te tāpui)',
      removedTitle: 'Kua tangohia te pūkete',
      noProviderKeys: 'Kāore he kī API kaiwhakarato e wātea ana.',
      searchKeys: 'Rapua ngā kaiwhakarato…',
      noKeysMatch: 'Kāore he kaiwhakarato e rite ana ki tāu rapu.',
      localEndpoint: {
        title: 'Pito ā-rohe / pito ritenga',
        description:
          'Tohua a OpenAmer ki tētahi pito e hototahi ana ki OpenAI (Zyphra, vLLM, llama.cpp, Ollama, me ērā atu).'
      },
      loading: 'E uta ana ngā kaiwhakarato...',
      removeConfirm: provider => `Tangohia a ${provider}?`,
      removeExternalGeneric: provider => `Kei te whakahaerehia a ${provider} e tōna ake CLI — tangohia ki reira.`,
      removeKeyManaged: provider => `Kua whirihorahia a ${provider} mā tētahi kī API. Tangohia i Ngā Kī API.`,
      removeTerminalConfirm: (provider, command) =>
        `Momotuhia a ${provider}? Ka whakahaere tēnei i te "${command}" ki te kāpeka hei muku i te taipitopito tuakiri.`,
      removeTerminalRunning: provider => `Kei te whakahaere i te momotunga o ${provider} ki te kāpeka…`,
      removedMessage: provider => `Kua tangohia a ${provider}.`,
      failedRemove: provider => `Kāore i taea te tango i ${provider}`
    },
    sessions: {
      loading: 'E uta ana i ngā wātū kua pūrangatia…',
      archivedTitle: 'Ngā wātū kua pūrangatia',
      emptyArchivedTitle: 'Kāore he mea kua pūrangatia',
      emptyArchivedDesc: 'Pūrangatia tētahi kōrerorero kia hunaia ai i konei.',
      unarchive: 'Wetekina i te pūranga',
      deletePermanently: 'Mukua mō ake tonu',
      restored: 'Kua whakahokia',
      autoArchiveTitle: 'Aunoa-pūrangatia ngā kōrerorero kua roa',
      autoArchiveDesc:
        'Pūrangatia aunoatia ngā kōrerorero kāore koe i pā atu mō te wā. Kāore rawa ngā kōrerorero kua titia e pūrangatia, ā, kāore he mea e mukua — ka nuku noa ngā kōrerorero kua pūrangatia ki konei.',
      autoArchiveDaysLabel: 'Pūrangatia i muri i',
      autoArchiveDaysUnit: 'ngā rā kore mahi',
      autoArchiveFailed: 'Kāore i taea te whakahōu i te pūranga aunoa',
      defaultDirTitle: 'Kōpaki kaupapa taunoa',
      defaultDirDesc:
        'Ka tīmata ngā kōrerorero hou i tēnei kōpaki ki te kore koe e kōwhiri i tētahi atu. Waiho kia kore e tautuhia kia whakamahia ai tō kōpaki kāinga.',
      change: 'Whakarerekē',
      choose: 'Kōwhiria',
      clear: 'Whakawātea',
      notSet: 'Kāore i tautuhia',
      failedLoad: 'Kāore i taea te uta i ngā kōrerorero kua pūrangatia',
      unarchiveFailed: 'I rahua te wetewete i te pūranga',
      deleteFailed: 'I rahua te muku',
      updateDirFailed: 'Kāore i taea te whakahōu i te kōpaki taunoa',
      clearDirFailed: 'Kāore i taea te whakawātea i te kōpaki taunoa',
      archivedIntro:
        'Ka huna ngā kōrerorero kua pūrangatia i te paetaha, engari ka pupuri i ā rātou karere katoa. Pēhia te Ctrl/⌘ ka pāwhiri i tētahi kōrerorero i te paetaha hei pūranga.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Mukua pūmautia a "${title}"? Kāore e taea te whakakore.`,
      defaultDirUpdated:
        'Kua whakahoutia te whaiaronga taunoa o te kaupapa — tīmatahia he kōrerorero hou (Ctrl/⌘+N) kia whai mana ai',
      defaultsTo: label => `Ko ${label} te taunoa.`
    },
    toolsets: {
      loadingConfig: 'Kei te uta i te whirihoranga',
      savedTitle: 'Kua tiakina te tohu whakamana',
      removedTitle: 'Kua tangohia te tohu whakamana',
      set: 'Kua tautuhia',
      notSet: 'Kāore i tautuhia',
      selectedTitle: 'Kua kōwhiria te kaiwhakarato',
      failedLoad: 'I rahua te uta i te whirihoranga taputapu',
      noProviderOptions:
        'Kāore he whiringa kaiwhakarato mō tēnei kāhui taputapu — whakahohehia, ka mahi me tō tautuhinga o nāianei.',
      noProviders: 'Kāore he kaiwhakarato e wātea ana mō tēnei kāhui taputapu ināianei.',
      ready: 'Kua reri',
      needsSignIn: 'Me takiuru',
      needsSetup: 'Me tautuhe',
      openamerIncluded: 'Kei roto i tētahi ohaurunga OpenAmer — takiuru ki OpenAmer Portal hei whakahohe.',
      openamerAuthNeededTitle: 'Takiuru ki OpenAmer Portal',
      openamerAuthSignIn: 'Takiuru',
      openamerAuthDoneTitle: 'Kua honoa a OpenAmer Portal',
      openamerAuthDoneMessage: 'Kua kaha ō pūmuri ohaurunga ināianei.',
      openamerAuthFailed: 'Kāore i oti te takiuru ki OpenAmer Portal',
      noApiKeyRequired: 'Kāore he kī API e hiahiatia ana.',
      postSetupInstalledHint: 'Kua tāuta. Whakahaere anō te tautuhe mena kua pakaru tētahi mea.',
      postSetupRun: 'Whakahaere tautuhe',
      postSetupRerun: 'Whakahaere anō tautuhe',
      postSetupInstalled: 'Kua tāuta',
      postSetupRunning: 'Kei te tāuta…',
      postSetupStarting: 'Kei te tīmata…',
      postSetupCompleteTitle: 'Kua oti te tautuhe',
      postSetupErrorTitle: 'Kua oti te tautuhe me ngā hapa',
      webCapabilityUnset: 'Kāore i tautuhia',
      webUseForSearch: 'Whakamahia mō te Rapu',
      webUseForExtract: 'Whakamahia mō te Tango',
      webUsedForSearch: 'Pūnaha muri Rapu',
      webUsedForExtract: 'Pūnaha muri Tango',
      loadingModels: 'E uta ana i te rārangi tauira...',
      modelSectionTitle: 'Tauira',
      modelInUse: 'Kei te whakamahia',
      modelDefault: 'taunoa',
      modelInactiveHint: 'Tīpakohia tēnei pūnaha muri i te tuatahi kia huri ai tōna tauira.',
      modelSelectedTitle: 'Kua tīpakohia te tauira',
      terminalBackend: {
        sectionTitle: 'Pūnaha muri whakahaere',
        loading: 'E tiro ana i ngā pūnaha muri whakahaere…',
        failedLoad: 'Kāore i taea te uta i ngā pūnaha muri tauranga',
        ready: 'Kua reri',
        needsSetup: 'Me whakarite',
        unavailable: 'Kāore e wātea',
        inUse: 'Kei te whakamahia',
        selectedTitle: 'Kua tīpakohia te pūnaha muri',
        needsSetupHint:
          'Ka taea e koe tēnei pūnaha muri te tīpako ināianei — ka rahua ngā whakahau kia oti rānō te whakarite.',
        selectedMessage: backend =>
          `Kei te haere ngā whakahau terminal mā te ${backend}. Ka whakamahia ki ngā wāhanga hou.`,
        failedSelect: backend => `Kua hē te kōwhiringa i te ${backend}`
      },
      savedMessage: key => `Kua whakahoutia a ${key}.`,
      removedMessage: key => `Kua tangohia a ${key}.`,
      failedSave: key => `I rahua te tiaki i a ${key}`,
      failedRemove: key => `I rahua te tango i a ${key}`,
      failedReveal: key => `I rahua te whakaatu i a ${key}`,
      removeConfirm: key => `Tangohia a ${key} i .env?`,
      selectedMessage: provider => `Kei te hohe a ${provider} ināianei.`,
      failedSelect: provider => `I rahua te tīpako i a ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Kua tiakina a ${provider}, engari kāore e whakahohe kia takiuru koe ki te Tomokanga OpenAmer.`,
      postSetupHint: step =>
        `Me tāuta tēnei pūnaha tuarā kia kotahi anake (${step}). Ka haere ki tēnei rorohiko — he meneti ruarua pea te roa.`,
      postSetupCompleteMessage: step => `Kua tāutatia a ${step}.`,
      postSetupErrorMessage: step => `Tirohia te rangitaki ${step}.`,
      postSetupFailed: step => `I rahua te whakahaere i te tatūnga ${step}`,
      webSearchActive: backend => `Rapu: ${backend}`,
      webExtractActive: backend => `Tango: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Mā ${provider} e whakahaere te ${capability} tukutuku ināianei.`,
      failedSelectCapability: provider => `I rahua te tautuhi i a ${provider}`,
      modelCount: count => `Tauira ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `Ka pā a ${model} ki ngā wātū hou.`,
      failedSelectModel: model => `I rahua te tīpako i a ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Kāore',
      noneParen: '(kāore)',
      builtinOnly: 'Ko ngā mea hanga-roto anake',
      notSet: 'Kāore anō kia tautuhia',
      commaSeparated: 'ngā uara kua wehea ki te piko',
      loading: 'E uta ana i te whirihoranga OpenAmer...',
      emptyTitle: 'Kāore he mea hei whirihora',
      emptyDesc: 'Kāore he tautuhinga hei whakatika i tēnei wāhanga.',
      failedLoad: 'I rahua te uta tautuhinga',
      autosaveFailed: 'I rahua te tiaki aunoa',
      imported: 'Kua kawemai te whirihoranga',
      invalidJson: 'He JSON whirihoranga muhu',
      keepAwakeTitle: 'Kia oho tonu te rorohiko',
      keepAwakeDesc:
        'Āraia tēnei rorohiko kei moe kia haere tonu ngā mahi roa, ngā mahi pō rānei. Ka taea tonu te whakapōuri i te mata.'
    },
    credentials: {
      pasteKey: 'Whakapiri kī',
      pasteLabelKey: label => `Whakapiri kī ${label}`,
      optional: 'Kōwhiringa',
      enterValueFirst: 'Tāurua he uara i te tuatahi.',
      couldNotSave: 'Kāore i taea te tiaki i te taipitopito tuakiri.',
      remove: 'Tango',
      getKey: 'Tikina he kī',
      saving: 'E tiaki ana'
    },
    envActions: {
      actionsFor: label => `Ngā hohenga mō ${label}`,
      credentialActions: 'Ngā hohenga taipitopito tuakiri',
      manageInKeys: 'Whakahaere ki Ngā Kī API',
      docs: 'Ngā tuhinga',
      hideValue: 'Hunaia te uara',
      revealValue: 'Whakaaturia te uara',
      replace: 'Whakakapi',
      set: 'Tautuhi',
      clear: 'Ūkui'
    },
    customEndpoints: {
      title: 'Ngā pito ritenga',
      delete: 'Mukua te pito',
      emptyTitle: 'Kāore he pito ritenga',
      emptyDesc: 'Tāpirihia he pito hototahi ki a OpenAI ki raro nei.',
      providerId: 'ID kaiwhakarato',
      endpointUrl: 'URL pito',
      defaultModel: 'Tauira taunoa',
      apiKey: 'Kī API',
      useForNewChats: 'Whakamahia mō ngā kōrero hou',
      discover: 'Kimihia ngā tauira',
      newEndpoint: 'Pito hou'
    },
    computerUse: {
      checking: 'Kei te tirohia te tūnga o te Whakamahinga Rorohiko…',
      installHint: 'Whakauruhia te tuarā cua-driver i raro nei hei whakahaere i tēnei mīhini.',
      screenRecording: 'Hopukanga Mata',
      driverHealth: 'Oranga pūtāuru',
      ready: 'Kua rite te Whakamahinga Rorohiko. Tonoa te māngai kia hopu i tētahi taupānga, kia pāwhiri haere.'
    },
    uninstall: {
      dangerZone: 'Rohe mōrearea',
      confirm: 'Whakaūngia te tango',
      action: 'Tangohia a OpenAmer',
      guiTitle: 'Tangohia te GUI Kōrero anake',
      guiDesc: 'Tangohia tēnei taupānga papamahi. Ka noho tonu te māngai OpenAmer, tō whirihoranga, me ō kōrero.',
      guiConsequence: 'te GUI Kōrero papamahi (tēnei taupānga me ōna raraunga)',
      liteTitle: 'Tangohia te GUI + māngai, ka mau tonu aku raraunga',
      liteDesc:
        'Tangohia te taupānga me te māngai OpenAmer, engari tiakina te whirihoranga, ngā kōrero, me ngā muna mō tētahi whakaurunga anō ā muri ake.',
      liteConsequence: 'te GUI Kōrero me te māngai OpenAmer (ka tiakina te whirihoranga, ngā kōrero, me ngā muna)',
      fullTitle: 'Tangohia ngā mea katoa',
      fullDesc:
        'Tangohia te taupānga, te māngai, me ngā raraunga kaiwhakamahi katoa - te whirihoranga, ngā kōrero, ngā mahi kua whakaritea, ngā muna, ngā rangitaki.',
      fullConsequence:
        'NGĀ MEA KATOA - te GUI Kōrero, te māngai OpenAmer, me tō whirihoranga katoa, ō kōrero, ō muna, me ō rangitaki'
    },
    billingUi: {
      threshold: 'Paepae',
      thresholdAria: 'Paepae whakakī aunoa',
      reloadTo: 'Whakakī anō ki',
      reloadToAria: 'Te nui o te whakakī anō aunoa',
      turnOffQuestion: 'Whakawetohia te whakakī aunoa?',
      turnOff: 'Whakawetohia',
      disable: 'Whakaweto',
      openVerification: 'Whakatuwhera whārangi manatoko',
      dismiss: 'Whakakore',
      waiting: 'E tatari ana mō te hono manatoko…',
      verifyToContinue: 'Manatoko kia haere tonu',
      openPortal: 'Whakatuwhera tomokanga',
      currentPlan: 'Māhere o nāianei',
      scheduled: 'Kua whakaritea',
      downgrade: 'Whakaheke',
      backToBilling: 'Hoki ki te nama',
      plans: 'Ngā māhere',
      noPlans: 'Kāore he māhere e wātea ana hei whakawhiti ināianei.',
      tryAgain: 'Whakamātau anō'
    },
    memoryProvider: {
      loadFailed: error => `I rahua te uta i ngā tautuhinga kaiwhakarato mahara: ${error}`,
      retry: 'Whakamātau anō',
      loading: 'E uta ana i ngā tautuhinga kaiwhakarato mahara...',
      settingsTitle: label => `${label} tautuhinga`,
      pillSet: label => `${label} kua tautuhia`,
      pillUnset: label => `${label} kāore i tautuhia`,
      fullConfig: 'Whirihoranga katoa…'
    }
  },
  skills: {
    tabSkills: 'Pūkenga',
    tabToolsets: 'Utauta',
    tabHub: 'Tirotiro i te Hub',
    all: 'Katoa',
    searchSkills: 'Rapua ngā pūkenga...',
    searchToolsets: 'Rapua ngā utauta...',
    refresh: 'Whakahoutia ngā pūkenga',
    refreshing: 'E whakahou ana i ngā pūkenga',
    loading: 'E uta ana i ngā āheinga...',
    noSkillsTitle: 'Kāore i kitea he pūkenga',
    noSkillsDesc: 'Me rapu whānui ake, me tētahi kāwai rerekē rānei.',
    noToolsetsTitle: 'Kāore i kitea he huinga utauta',
    noToolsetsDesc: 'Me whakamātau i tētahi uiui rapu whānui ake.',
    noDescription: 'Kāore he whakaahuatanga.',
    configured: 'Kua whirihoratia',
    needsKeys: 'Me whai kī',
    visionModelHint:
      'Ka whakamahia e te tirohanga tō whirihoranga tauira āpiti — ka kōwhiria te tauira āhei ki te whakaahua i reira, ehara i te kaiwhakarato takitahi i konei.',
    visionModelLink: 'Kōwhiria te tauira tirohanga i Tautuhinga → Tauira',
    skillsLoadFailed: 'I rahua te uta i ngā pūkenga',
    toolsetsRefreshFailed: 'I rahua te whakahou i ngā huinga taputapu',
    skillEnabled: 'Kua whakahohea te pūkenga',
    skillDisabled: 'Kua whakawetohia te pūkenga',
    toolsetEnabled: 'Kua whakahohea te huinga taputapu',
    toolsetDisabled: 'Kua whakawetohia te huinga taputapu',
    sortMostUsed: 'Tino whakamahia',
    sortMostUsedDesc: '↓ Tino whakamahia',
    sortLeastUsedAsc: '↑ Iti rawa te whakamahia',
    enableAll: 'Whakahohea katoa',
    disableAll: 'Whakawetohia katoa',
    disableUnused: 'Whakawetohia ngā mea kāore i whakamahia',
    bulkNoChange: 'Kāore he mea hei whakarerekē.',
    provenance: {
      agent: 'Kua akona',
      bundled: 'Ā-roto',
      hub: 'Pokapū'
    },
    changesApplyNewSessions: 'Ka pā ngā huringa ki ngā wātū hou.',
    skillUpdated: 'Kua whakahoutia te pūkenga',
    edit: 'Whakatika',
    archive: 'Pūranga',
    skillArchivedTitle: 'Kua purua te pūkenga',
    skillArchivedMessage: 'Ka taea te whakahoki mā openamer curator restore.',
    hub: {
      searchPlaceholder: 'Rapu i te pūtahi pūkenga',
      search: 'Rapu',
      searching: 'E rapu ana...',
      connectingHubs: 'E hono ana ki ngā pūtahi pūkenga...',
      connectedHubs: 'Ngā pūtahi kua hono:',
      featured: 'Ngā pūkenga kua tohua',
      landingHint:
        'Rapu i te pūtahi ki te tirotiro i ngā pūkenga ka taea te tāuta mai i te rārangi whaimana, GitHub, me ngā puna hapori.',
      noResults: 'Kāore i kitea he pūkenga e hāngai ana i te pūtahi.',
      installed: 'Kua tāuta',
      install: 'Tāuta',
      installing: 'E tāuta ana...',
      uninstall: 'Tango tāuta',
      uninstalling: 'E tango tāuta ana...',
      updateAll: 'Whakahōu kua tāuta',
      updating: 'E whakahōu ana...',
      preview: 'Arokite',
      scan: 'Matawai',
      scanning: 'E matawai ana...',
      close: 'Katia',
      files: 'Ngā kōnae',
      noReadme: 'Kāore he tirohanga SKILL.md mō tēnei pūkenga.',
      trust: {
        builtin: 'ā-roto',
        trusted: 'Whirinaki',
        community: 'Hapori'
      },
      verdictSafe: 'Haumaru',
      verdictCaution: 'Tūpato',
      verdictDangerous: 'Mōrearea',
      policyAllow: 'Ka whakaaetia te tāuta',
      policyAsk: 'Arotake i mua i te tāuta',
      policyBlock: 'Kua aukatia te tāuta e te kaupapa here',
      noFindings: 'Kāore he kitenga haumarutanga.',
      updateStarted: 'Kei te whakahōu i ngā pūkenga kua tāuta...',
      actionFailed: 'I rahua te mahi pūkenga',
      actionLog: 'Rangitaki mahi',
      loadFailed: 'I rahua te uta i te pokapū pūkenga',
      previewFailed: 'I rahua te tirohanga pūkenga',
      scanFailed: 'I rahua te karapa haumaru',
      searchFailed: 'I rahua te rapu pokapū',
      resultCount: (count, ms) => `${count} hua${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kua mutu te wā: ${sources}`,
      findings: count => `${count} kitenga${count === 1 ? '' : 's'}`,
      installStarted: name => `E whakatū ana i te ${name}...`,
      uninstallStarted: name => `E whakawhenua ana i te ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Kua whakahohea ngā huinga utauta ${enabled}/${total}`,
    configureToolset: label => `Whiriwhiria te ${label}`,
    toggleToolset: label => `Huri i te toolset ${label}`,
    appliesToNewSessions: name => `Ka pā ${name} ki ngā wātū hou.`,
    failedToUpdate: name => `Kua hē te whakahou i te ${name}`,
    sortAlpha: 'A ki Z',
    bulkUpdated: count => `Kua whakahou i te ${count} ${count === 1 ? 'item' : 'items'} mō ngā wāhanga hou.`,
    usageCount: count => `i whakamahia ${count}×`,
    emptyNoneFound: noun => `Kāore he ${noun} i kitea`,
    emptyNothingMatches: query => `Kāore he mea e rite ana ki te “${query}”.`,
    emptyNoneAvailable: noun => `Kāore he ${noun} e wātea ana ināianei.`,
    tabPlugins: 'Ngā Plugin',
    searchPlugins: 'Rapu plugin...',
    pluginsCount: n => `${n} pūāpiti`,
    pluginsEmptyTitle: 'Kāore he plugin i kitea',
    pluginsEmptyDesc:
      'Tūruhia tētahi i te paputapu Git i runga — ka noho te plugin kaiwhakahaere i te tūmomo inert kia whakakāria ai.',
    pluginsNoMatch: 'Kāore he plugin e rite ana ki tēnei rapure',
    pluginsLoadFailed: 'Kāore e taea te whakawhānui i ngā plugin',
    pluginsInstall: 'Tāuta',
    pluginsInstallOk: name => `Kua tūruhia te plugin "${name}"`,
    pluginsInstallFailed: 'Kua hē te tūruhia',
    pluginsInstallPlaceholder: 'kaitautautau/repo, tō rānei https://github.com/kaitautautau/repo',
    pluginsRescan: 'Titiro anō',
    pluginsRescanFailed: 'Kua hē te titiro anō',
    pluginsStatusDisabled: 'kua whakakore',
    pluginsStatusEnabled: 'kua whakakā',
    pluginsSearchFailed: 'Kua hē te rapure GitHub',
    pluginsDiscoverAction: query => `Rapu i GitHub mō "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} pātaka kua tapaina ki openamer-plugin mō "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kāore he mea i GitHub mō "${query}" — ka kitea noa ngā paputapu e whai ana i te kaupapa openamer-plugin, ā, he herea te rapure GitHub kāore e whai whakaaetanga. Tūruhia tētahi kaitautautau/repo tika i runga.`,
    pluginsStatusInactive: 'kāore e mahi',
    pluginsToggleFailed: 'Kāore e taea te huri i te tūnga o te plugin'
  },
  starmap: {
    title: 'Kauwhata Mahara',
    close: 'Katia te kauwhata mahara',
    refresh: 'Whakahou',
    memory: 'Mahara',
    filterAll: 'Katoa',
    filterUsed: 'Kua whakamahia',
    filterLearned: 'Kua akohia',
    viewGraph: 'Kauwhata',
    loadFailed: 'Kāore i taea te uta te kauwhata mahara',
    loading: 'Kei te uta…',
    emptyTitle: 'Kāore anō kia akohia',
    emptyDesc: 'I a OpenAmer e hanga ana i ngā pūkenga me ngā mahara mō āu mahi, ka puta mai i konei.',
    share: 'Tohatoha mahere',
    shareHint:
      'Tāruatia te waehere hei tohatoha i tēnei mahere, whakapiria rānei tētahi hei uta. Kei roto anake te whakatakotoranga, kāore ō mahara, ō tuhinga pūkenga rānei.',
    shareTitle: 'Kawemai / kaweake mahere',
    sharePlaceholder: 'Whakapiria he waehere mahere…',
    copy: 'Tāruatia te waehere mahere',
    copied: 'Kua tāruatia!',
    importMap: 'Kawemai he mahere',
    importBtn: 'Uta',
    importEmpty: 'Whakapiri waehere mapi hei uta.',
    importedBadge: 'Mapi kawemai',
    resetToMine: 'Hoki ki taku mapi',
    subtitle: (nodes, clusters) => `${nodes} pūkenga puta noa i ngā kāwai ${clusters}`,
    importSuccess: nodes => `Kua whakawhitinga i tētahi mapi me te ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Katia ngā māngai',
    title: 'Whakaputa rākau',
    subtitle: 'Mahi māngai-iti ora mō tēnei huranga.',
    emptyTitle: 'Kāore he māngai-iti ora',
    emptyDesc: 'Ka tukuna mahi e tētahi huranga, ka rere ā rātou kauneke ki konei.',
    running: 'E whakahaere ana',
    failed: 'I rahua',
    done: 'Kua oti',
    streaming: 'E rere ana',
    files: 'Kōnae',
    ageNow: 'ināianei',
    moreFiles: count => `+${count} atu ngā whāiti`,
    delegation: index => `Tuku ${index}`,
    workers: count => `${count} kaimahi`,
    workersActive: count => `${count} e hohe ana`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} e hohe ana`,
    failedCount: count => `${count} kua rahua`,
    toolsCount: count => `${count} taputapu`,
    filesCount: count => `${count} kōnae`,
    updatedAgo: age => `kua whakahou ${age}`,
    ageSeconds: seconds => `${seconds} hēkona ki muri`,
    ageMinutes: minutes => `${minutes} meneti ki muri`,
    ageHours: hours => `${hours} hāora ki muri`,
    ageDays: days => `${days} rā ki muri`,
    durationSeconds: seconds => `${seconds} hēkona`,
    durationMinutes: (minutes, seconds) => `${minutes} meneti ${seconds} hēkona`,
    tokens: value => `${value} tohu`
  },
  commandCenter: {
    close: 'Katia te pokapū whakahau',
    paletteTitle: 'Papatae whakahau',
    back: 'Hoki',
    searchPlaceholder: 'Rapua ngā wātū, ngā tirohanga, me ngā mahi',
    goTo: 'Haere ki',
    goToSession: 'Haere ki te wātū',
    branches: 'Ngā Peka',
    commands: 'Ngā Whakahau',
    commandCenter: 'Pokapū Whakahau',
    appearance: 'Āhua',
    settings: 'Tautuhinga',
    changeTheme: 'Hurihia te kaupapa',
    changeColorMode: 'Hurihia te aratau tae…',
    pets: {
      title: 'Mōkai',
      placeholder: 'Rapua ngā mōkai…',
      loading: 'Kei te uta i te taiwhanga petdex…',
      error: 'Kāore i taea te toro atu ki te taiwhanga petdex.',
      staleBackend: 'Whakaarahia anō a OpenAmer kia whakamahi mōkai — i mua te pūnaha muri i tēnei āhuatanga.',
      empty: 'Kāore he mōkai e ōrite ana.',
      turnOff: 'Whakaweto',
      turnOn: 'Whakakā',
      installed: 'Kua tāuta',
      generatedTag: 'Kua hangaia',
      adoptFailed: 'Kāore i taea te whāngai i tērā mōkai.',
      toggleFailed: 'Kāore i taea te huri i te mōkai.',
      noneAvailable: 'Kāore he mōkai e wātea ana — kōwhiria tētahi i raro nei hei tāuta.'
    },
    generatePet: {
      title: 'Whakaputa he mōkai',
      placeholder: 'Whakaahuahia he mōkai hei whakaputa…',
      promptHint: 'Patohia he whakaahuatanga, kātahi pēhia Enter ki te whakatakoto i ngā āhua e whā.',
      readyHint: 'Pēhia Enter ki te whakatakoto i ngā āhua e whā mai i tō whakaahuatanga.',
      generate: 'Whakaputa',
      generating: 'E whakaputa ana…',
      retry: 'Whakamātau anō',
      hatch: 'Pao',
      spawning: 'E puta ana…',
      hatching: 'E whakapao ana i tō mōkai…',
      hatchingSub: 'E whakaora ana i a ia…',
      hatched: 'Kua pao!',
      hatchComposing: 'E whakahiato ana…',
      hatchSaving: 'Kua tata…',
      namePlaceholder: 'Whakaingoatia tō mōkai',
      staleBackend: 'Whakahōuhia a OpenAmer ki te whakaputa mōkai.',
      backgroundHint: 'Ka taea tēnei te kati — ka whakamōhio atu a OpenAmer ki a koe ina mutu.',
      slowProviderHint: 'Ka pau pea ētahi meneti maha',
      remix: 'Whakaranu',
      remixConfirmTitle: 'Whakaranu i tēnei āhua?',
      remixConfirmBody:
        'Ka whakaputa tēnei i tētahi huinga tauira hou mā te whakamahi i tēnei hei tīmatanga. Ka roa pea ētahi meneti.',
      genericError: 'I rahua te whakaputa — ngana anō, kōwhiri rānei i tētahi whakaaro.',
      referenceImageTooLarge: 'He nui rawa te atahanga tohutoro. Whakamahia tētahi kei raro i te 16 MB.',
      referenceImageInvalid:
        'Kāore i taea te pānui i tērā atahanga tohutoro. Whakamātauria he PNG, JPG, WebP, GIF rānei.',
      adopt: 'Whakaae',
      startOver: 'Tīmata anō',
      hatchRow: (_state, done, total) => `Tūtohu ana i te frame ${done} o te ${total}…`
    },
    installTheme: {
      title: 'Tāuta kaupapa…',
      pageTitle: 'Tāuta kaupapa',
      placeholder: 'Rapua te VS Code Marketplace...',
      loading: 'E rapu ana i te Marketplace...',
      error: 'Kāore i taea te toro atu ki te Marketplace.',
      empty: 'Kāore he kaupapa e ōrite ana.',
      install: 'Tāuta',
      installing: 'E tāuta ana...',
      installed: 'Kua tāutahia',
      installs: count => `${count} tāutanga`
    },
    settingsFields: 'Ngā āpure tautuhinga',
    mcpServers: 'Ngā tūmau MCP',
    archivedChats: 'Ngā kōrero kua puritia',
    sections: {
      maintenance: 'Tiakitanga',
      sessions: 'Ngā wātū',
      system: 'Pūnaha',
      usage: 'Whakamahinga'
    },
    sectionDescriptions: {
      maintenance: 'Ngā tātaritanga, ngā tārua, te kaitiaki, me ngā raraunga mahara',
      sessions: 'Rapua me te whakahaere wātū',
      system: 'Tūnga, ngā rangitaki, me ngā mahi pūnaha',
      usage: 'Tohu, utu, mahi pūkenga i te wā'
    },
    nav: {
      newChat: {
        title: 'Wātū hou',
        detail: 'Tīmata i tētahi wātū hou'
      },
      settings: {
        title: 'Tautuhinga',
        detail: 'Whirihora i te papamahi OpenAmer'
      },
      skills: {
        title: 'Ngā āheinga',
        detail: 'Ngā pūkenga, ngā taputapu, me ngā tūmau MCP'
      },
      messaging: {
        title: 'Karere',
        detail: 'Whakaritea Telegram, Slack, Discord, me ētahi atu'
      },
      artifacts: {
        title: 'Ngā huānga',
        detail: 'Tirotiro i ngā putanga i hangaia'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paewhiri wātū',
        detail: 'Rapua, pine, whakahaere wātū'
      },
      system: {
        title: 'Paewhiri pūnaha',
        detail: 'Tūnga o te kuwaha, ngā rangitaki, whakaara anō/whakahōu'
      },
      usage: {
        title: 'Paewhiri whakamahinga',
        detail: 'Tohu, utu, me te mahi pūkenga'
      }
    },
    providerNavigate: 'Whakatere',
    providerSessions: 'Ngā wātū',
    refresh: 'Tāwhakahou',
    refreshing: 'E tāwhakahou ana...',
    noResults: 'Kāore i kitea he hua taurite.',
    pinSession: 'Pine i te wātū',
    unpinSession: 'Tango pine i te wātū',
    exportSession: 'Kaweake i te wātū',
    deleteSession: 'Mukua te wātū',
    noSessions: 'Kāore anō he wātū.',
    gatewayRunning: 'Kei te mahi te kuwaha karere',
    gatewayStopped: 'Kua mutu te kuwaha karere',
    restartGateway: 'Whakaara anō i te kuwaha karere',
    gatewayRestartFailed: 'I rahua te whakaara anō i te kuwaha karere.',
    updateOpenAmer: 'Whakahōu i a OpenAmer',
    actionRunning: 'e mahi ana',
    actionDone: 'kua oti',
    actionFailed: 'i rahua',
    actionStartedWaiting: 'Kua tīmata te mahi, e tatari ana mō te tūnga...',
    loadingStatus: 'E uta ana i te tūnga...',
    recentLogs: 'Ngā rangitaki tata',
    noLogs: 'Kāore anō ngā rangitaki kia utaina.',
    statSessions: 'Ngā huinga',
    statApiCalls: 'Ngā tono API',
    statTokens: 'Ngā tohu roto/waho',
    statCost: 'Utu whakatau',
    loadingUsage: 'E uta ana i te whakamahinga...',
    retry: 'Whakamātau anō',
    dailyTokens: 'Ngā tohu ia rā',
    input: 'tāuru',
    output: 'putanga',
    noDailyActivity: 'Kāore he mahi o ia rā.',
    topModels: 'Ngā tauira matua',
    noModelUsage: 'Kāore anō he whakamahinga tauira.',
    topSkills: 'Ngā pūkenga matua',
    noSkillActivity: 'Kāore anō he mahi pūkenga.',
    logFile: 'Kōnae rangitaki',
    logLevel: 'Taumata',
    logSearchPlaceholder: 'Tātari rārangi rangitaki...',
    maintenance: {
      runOps: 'Tātaritanga',
      doctor: 'Whakahaere tākuta',
      doctorDesc: 'Tirohanga hauora o te tāutanga, whirihoranga, me ngā kaiwhakarato',
      securityAudit: 'Arotake haumarutanga',
      securityAuditDesc: 'Tirotiro whirihoranga me ngā pūkenga mō ngā tautuhinga mōrearea',
      backup: 'Waihanga tāruatanga',
      backupDesc: 'Kōpaki whirihoranga, maharatanga, pūkenga, me ngā wātū',
      debugShare: 'Tiri patuiro',
      debugShareDesc: 'Tukuake pūrongo kua hunahia + rangitaki, whiwhi hononga tiritiri (ka muku aunoa i roto i te 6h)',
      debugShareRunning: 'E tukuake ana i te pūrongo patuiro...',
      debugShareLinks: 'Hononga tiritiri',
      debugShareFailed: 'I rahua te tiri patuiro',
      copyLink: 'Tārua hononga',
      linkCopied: 'Kua tāruatia te hononga',
      curator: 'Kaitiaki pūkenga',
      curatorDesc: 'Arotake papamuri e pūranga ana i ngā pūkenga tawhito i hangaia e te māngai',
      curatorPaused: 'Kua whakatahia',
      curatorActive: 'Hohe',
      curatorDisabled: 'Kua whakakorengia',
      curatorNeverRan: 'Kāore anō kia oma',
      pause: 'Whakatā',
      resume: 'Haere tonu',
      runNow: 'Oma ināianei',
      memoryData: 'Raraunga mahara',
      memoryDataDesc: 'Ngā kōnae mahara mau roto ka whakaurua ki ia wāhanga',
      builtinMemory: 'mau roto',
      memoryFile: 'Mahara māngai (MEMORY.md)',
      userFile: 'Kōtaha kaiwhakamahi (USER.md)',
      empty: 'putu',
      resetMemory: 'Tautuhi anō i te mahara',
      resetUser: 'Tautuhi anō i te kōtaha',
      resetAll: 'Tautuhi anō i ngā mea e rua',
      resetFailed: 'I rahua te tautuhi anō i te mahara',
      running: 'E oma ana...',
      viewLog: 'Rangitaki mahi',
      curatorLastRun: when => `Whakahaere whakamutunga ${when}`,
      memoryProvider: name => `Kaiwhakarato hohe: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Mukua a ${target}? Kāore e taea te whakakore.`,
      resetDone: files => `Kua mukua a ${files}.`,
      actionStarted: name => `Kua tīmata a ${name} — e whai ana i te rangitaki...`,
      actionFailed: name => `Kāore a ${name} i tīmata`
    },
    startInBranch: branch => `Kōrero hou i te ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ngā wāhanga active ${count}`,
    days: count => `${count} rā`,
    actualCost: cost => `tūturu ${cost}`,
    noUsage: period => `Kāore he whakamahinga i ngā rā ${period} kua hipa.`,
    actions: count => `${count} hohenga`
  },
  messaging: {
    search: 'Rapua ngā karere...',
    loading: 'E uta ana ngā papa karere...',
    loadFailed: 'I rahua te uta i ngā papa karere',
    states: {
      connected: 'Kua hono',
      connecting: 'E tūhono ana',
      disabled: 'Kua whakawetohia',
      fatal: 'Hapa',
      gateway_stopped: 'Kua mutu te kuaha karere',
      not_configured: 'Me whakarite',
      pending_restart: 'Me whakaara anō',
      retrying: 'E whakamātau anō ana',
      startup_failed: 'I rahua te whakaara'
    },
    unknown: 'Kāore i mōhiotia',
    hintPendingRestart: 'Whakaarahia anō te kuaha mai i te pae tūnga kia whakatinanahia ai tēnei huringa.',
    hintGatewayStopped: 'Tīmatahia te kuaha mai i te pae tūnga kia tūhono ai.',
    credentialsSet: 'Kua whakaritea ngā whakamana',
    needsSetup: 'Me whakarite',
    gatewayStopped: 'Kua mutu te kuaha karere',
    getCredentials: 'Tikina ō whakamana',
    openSetupGuide: 'Whakatuwheratia te aratohu whakarite',
    required: 'E hiahiatia ana',
    recommended: 'E tūtohungia ana',
    noTokenNeeded:
      'Kāore tēnei tūāpapa e hiahia tohu i konei. Whakamahia te aratohu whakarite i runga ake, kātahi whakahohea i raro nei.',
    enabled: 'Kua whakahohea',
    disabled: 'Kua whakawetohia',
    unsavedChanges: 'Ngā huringa kāore i tiakina',
    saving: 'E tiaki ana...',
    saveChanges: 'Tiaki huringa',
    saved: 'Kua tiakina',
    replaceValue: 'Whakakapia te uara o nāianei',
    openDocs: 'Whakatuwhera tuhinga',
    restartToApply: 'Ka whai mana tēnei huringa i muri i te tīmatanga anō o te kūaha.',
    restartToReconnect: 'Ka whai mana ngā whakamana hou i muri i te tīmatanga anō o te kūaha.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tohu bot',
        help: 'Waihangatia he bot mā @BotFather, kātahi ka whakapiri i te tohu ka homai ki a koe.',
        placeholder: 'Whakapiria te tohu bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ngā ID kaiwhakamahi Telegram kua whakaaetia',
        help: 'E taunakitia ana. Ngā ID nama kua wehea ki te piko mai i @userinfobot. Ki te kore tēnei, ka taea e te tangata kē te tuku karere ki tō bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL takawaenga',
        help: 'Ka hiahiatia anake i ngā whatunga e aukatia ana a Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tohu bot',
        help: 'Waihangatia he tono i te Discord Developer Portal, tāpirihia he bot, kātahi ka whakapiri i tōna tohu.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ngā ID kaiwhakamahi Discord kua whakaaetia',
        help: 'E taunakitia ana. Ngā ID kaiwhakamahi Discord kua wehea ki te piko.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kāhua whakautu',
        help: 'tuatahi, katoa, whakaweto ranei.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tukua ngā kaiwhakamahi Discord katoa',
        help: 'Whanaketanga anake. Ina pono, ka taea e te tangata katoa te DM i te bot me te kore rārangi whakaaetanga.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID hongere kāinga',
        help: 'Hongere e tukuna ai e te bot ngā karere whakamōhio (putanga cron, ngā whakamaumaharatanga).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ingoa hongere kāinga',
        help: 'Ingoa whakaatu mō te hongere kāinga i ngā rangitaki me te putanga tūnga.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tukua ngā kaiwhakamahi iMessage katoa',
        help: 'Ina pono, kaua e whakamahi i te rārangi whakaaetanga BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tukua ngā kaiwhakamahi Mattermost katoa'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hongere kāinga'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tukua ngā kaiwhakamahi QQ katoa'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Hongere kāinga QQ',
        help: 'Hongere, rōpū ranei taunoa mō te tuku cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ingoa hongere kāinga QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tohu bot Slack',
        help: 'Whakamahia te tohu bot mai i OAuth & Permissions i muri i te tāuta i tō taupānga Slack.',
        placeholder: 'Whakapiri i te tohu bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Tohu taupānga Slack',
        help: 'Whakamahia te tohu taumata-app e hiahiatia ana mō Socket Mode.',
        placeholder: 'Whakapiri i te tohu app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ngā ID kaiwhakamahi Slack e whakaaetia ana',
        help: 'E tūtohutia ana. Ngā ID kaiwhakamahi Slack kua wehea ki te piko.'
      },
      MATTERMOST_URL: {
        label: 'URL tūmau',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tohu bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ngā ID kaiwhakamahi e whakaaetia ana',
        help: 'E tūtohutia ana. Ngā ID kaiwhakamahi Mattermost kua wehea ki te piko.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL tūmau kāinga',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tohu uru'
      },
      MATRIX_USER_ID: {
        label: 'ID kaiwhakamahi bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ngā ID kaiwhakamahi Matrix e whakaaetia ana',
        help: 'E tūtohutia ana. Ngā ID kaiwhakamahi kua wehea ki te piko i te hōputu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL piriti Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL o tētahi piriti REST signal-cli e rere ana.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nama waea',
        help: 'Te nama kua rēhitatia ki tō piriti signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ngā kaiwhakamahi Signal kua whakaaetia',
        help: 'E taunakitia ana. Ngā tautohu Signal wehea ki te piko.'
      },
      WHATSAPP_ENABLED: {
        label: 'Whakahohe i te piriti WhatsApp',
        help: 'Ka tautuhia aunoatia e te whakawhiti o raro. Waiho noa mena e mōhio ana koe e hiahia ana.'
      },
      WHATSAPP_MODE: {
        label: 'Aratau piriti'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ngā kaiwhakamahi WhatsApp kua whakaaetia',
        help: 'E taunakitia ana. Ngā nama waea, ngā ID WhatsApp rānei kua wehea ki te piko.'
      }
    },
    advanced: count => `Arā Atu Anō (${count})`,
    clearField: key => `Ūkui ${key}`,
    enableAria: name => `Whakahohe ${name}`,
    disableAria: name => `Monokia ${name}`,
    platformEnabled: name => `Kua whakahohea ${name}`,
    platformDisabled: name => `Kua monokia ${name}`,
    setupSaved: name => `Kua tiakina te tatūnga ${name}`,
    keyCleared: key => `Kua ūkuia ${key}`,
    setupUpdated: name => `Kua whakahōutia te tatūnga ${name}.`,
    failedUpdate: name => `I rahua te whakahōu i ${name}`,
    failedSave: name => `I rahua te tiaki i ${name}`,
    failedClear: key => `I rahua te ūkui i ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Rapua ngā webhook...',
    loading: 'E uta ana i ngā webhook...',
    loadFailed: 'I rahua te uta o ngā webhook',
    hint: 'Ka whakahōutia aunoa ngā huringa ohaurunga ina rere te kaiwhiwhi. Ka ākiritia e ngā ohaurunga monokia ngā takahanga taumai.',
    empty: 'Kāore ano he ohaurunga webhook.',
    disabledTitle: 'Kua monokia te kaiwhiwhi webhook',
    disabledBody:
      'He tūāpapa tomokanga motuhake ngā webhook. Whakahohea ki konei kia whakaaetia ngā takahanga HTTP taumai; ka hiahiatia ngā hongere kōrero ina tuku te ohaurunga ki Telegram, Discord, Slack, tētahi atu hongere rānei.',
    enable: 'Whakahohe i ngā webhook',
    enabling: 'E whakahohe ana...',
    enableRow: 'Whakahohe',
    disableRow: 'Whakamono',
    delete: 'Mukua',
    deleting: 'E muku ana...',
    deleted: 'Kua mukua te webhook',
    deleteTitle: 'Mukua te webhook',
    deleteDescPrefix: 'Ka tangohia pūtia e tēnei',
    deleteDescSuffix: '. Kāore e taea te whakahoki.',
    newSubscription: 'Ohaurunga hōu',
    restarting: 'E whakaara anō ana te kuaha...',
    restartNeeded:
      'Kua whakahohehia ngā webhook, engari me whakaara anō tonu te kuaha kia taea ai te kaiwhiwhi te uru mai ki runga ipurangi.',
    restartGateway: 'Whakaara anō i te kuaha',
    restartingGateway: 'E whakaara anō ana...',
    enabledRestarting: 'Kua whakahohehia ngā webhook; e whakaara anō ana te kuaha...',
    all: '(katoa)',
    deliverOnly: 'tuku anake',
    createdTitle: 'Kua waihangatia te ohaurunga',
    createdSecretHint: 'Tāruatia te mea ngaro ināianei — ka whakaaturia kotahi anake.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Mea ngaro (ka whakaaturia kotahi)',
    done: 'Kua oti',
    fieldName: 'Ingoa',
    fieldNamePlaceholder: 'hei tauira, github-push',
    fieldDescription: 'Whakaahuatanga',
    fieldDescriptionPlaceholder: 'He aha te mahi a tēnei webhook (kōwhiringa)',
    fieldEvents: 'Ngā takahanga',
    fieldEventsPlaceholder: 'Wehea ki te piko, waiho kau mō te katoa',
    fieldSkills: 'Pūkenga',
    fieldSkillsPlaceholder: 'Ngā ingoa pūkenga wehea ki te piko (kōwhiringa)',
    fieldDeliver: 'Tuku ki',
    fieldDeliverOnly: 'Tuku i te uta anake',
    fieldPrompt: 'Tohu',
    fieldPromptPlaceholder: 'Ngā tohutohu mō te kaiāwhina ina puta tēnei webhook (kōwhiringa)',
    nameRequired: 'Me whai ingoa',
    create: 'Waihanga',
    creating: 'E waihanga ana...',
    created: 'Kua waihangatia',
    copy: 'Tārua',
    deliverOptions: {
      log: 'Rangitaki',
      email: 'Īmēra',
      github_comment: 'Tākupu GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Ngā ohaurunga (${count})`,
    enabled: (name: string) => `Kua whakahohea: "${name}"`,
    disabled: (name: string) => `Kua monokia: "${name}"`,
    deleteFailed: (name: string) => `Kāore i taea te muku "${name}"`,
    toggleFailed: (name: string) => `Kāore i taea te whakahou "${name}"`,
    restartFailed: (detail: string) => `I rahua te tīmata anō i te tomokanga${detail}`,
    createFailed: (detail: string) => `Kāore i taea te waihanga: ${detail}`
  },
  profiles: {
    close: 'Katia ngā kōtaha',
    nameHint: 'Ngā reta pūriki, ngā mati, ngā tohuhono, me ngā pōkorurangi. Me tīmata ki tētahi reta, mati rānei.',
    title: 'Ngā kōtaha',
    search: 'Rapua ngā kōtaha...',
    loading: 'E uta ana ngā kōtaha...',
    newProfile: 'Kōtaha hou',
    allProfiles: 'Ngā kōtaha katoa',
    showAllProfiles: 'Whakaatuhia ngā kōtaha katoa',
    manageProfiles: 'Whakahaere kōtaha…',
    color: 'Tae…',
    autoColor: 'Aunoa',
    noProfiles: 'Kāore anō he kōtaha.',
    selectPrompt: 'Tīpakohia he kōtaha kia kite i ōna taipitopito.',
    refresh: 'Whakahoungia ngā kōtaha',
    refreshing: 'E whakahou ana i ngā kōtaha',
    default: 'taunoa',
    env: 'taiao',
    defaultBadge: 'Taunoa',
    rename: 'Whakaingoa anō',
    renameMenu: 'Whakaingoatia…',
    editSoul: 'Whakatika SOUL.md…',
    copySetup: 'Tārua tautuhinga',
    copying: 'E tārua ana...',
    modelLabel: 'Tauira',
    skillsLabel: 'Pūkenga',
    notSet: 'Kāore i tautuhia',
    soulDesc: 'Ngā tohutohu pūnaha me ngā tohutohu tuakiri kua whakaurua ki tēnei kōtaha.',
    soulOptional: 'kāore e herea',
    soulPlaceholderCloned: 'kua tāruatia',
    soulPlaceholderEmpty: 'putu',
    unsavedChanges: 'Ngā huringa kāore anō i tiakina',
    loadingSoul: 'E uta ana i SOUL.md...',
    emptySoul: 'SOUL.md putu — tīmata te tuhi i te tuakiri...',
    saving: 'E tiaki ana...',
    saveSoul: 'Tiaki SOUL.md',
    deleteTitle: 'Muku kōtaha?',
    deleteDescPrefix: 'Ka mukua e tēnei',
    deleteDescMid: 'ā, ka tango i tōna',
    deleteDescSuffix: 'kōpaki. Kāore e taea te whakakore.',
    deleting: 'E muku ana...',
    createDesc: 'He taiao OpenAmer motuhake ngā kōtaha: he whirihoranga, he pūkenga, he SOUL.md rerekē.',
    nameLabel: 'Ingoa',
    cloneFrom: 'Tārua mai i',
    cloneFromNone: 'Kore (wātea)',
    cloneFromDesc: 'Ka tāruatia te whirihoranga, ngā pūkenga, me SOUL.md mai i te kōtaha pūtake kua tīpakohia.',
    cloneFromDefault: 'Tārua mai i te taunoa',
    cloneFromDefaultDesc: 'Tāruatia te whirihoranga, ngā pūkenga, me SOUL.md mai i tō kōtaha taunoa.',
    nameRequired: 'Me whai ingoa.',
    creating: 'E hanga ana...',
    createAction: 'Hanga kōtaha',
    renameTitle: 'Whakaingoa anō i te kōtaha',
    renameDescPrefix: 'Ka whakahōutia e te whakaingoa anō te kōpaki kōtaha me ngā hōtuhi kāuta kei roto i',
    renameDescSuffix: '.',
    newNameLabel: 'Ingoa hou',
    renaming: 'E whakaingoa anō ana...',
    created: 'Kua hanga te kōtaha',
    renamed: 'Kua whakaingoatia anō te kōtaha',
    deleted: 'Kua mukua te kōtaha',
    setupCopied: 'Kua tāruatia te whakahau whakarite',
    soulSaved: 'Kua tiakina a SOUL.md',
    failedLoad: 'I rahua te uta i ngā kōtaha',
    failedDelete: 'I rahua te muku i te kōtaha',
    failedCopy: 'I rahua te tārua i te whakahau whakarite',
    failedLoadSoul: 'I rahua te uta i a SOUL.md',
    failedSaveSoul: 'I rahua te tiaki i a SOUL.md',
    failedCreate: 'I rahua te waihanga i te kōtaha',
    failedRename: 'I rahua te whakaingoa anō i te kōtaha',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Huri ki ${name}`,
    actionsFor: name => `Ngā hohenga mō ${name}`,
    colorFor: name => `Te tae mō ${name}`,
    setColor: color => `Tautuhi te tae ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Te tohutohu pūnaha / tuakiri mō tēnei kōtaha.
Waiho kia pātea hei pupuri i te taunoa o ${mode}.`,
    invalidName: hint => `He ingoa muhu. ${hint}`
  },
  cron: {
    close: 'Katia a cron',
    title: 'Ngā mahi kua whakaritea',
    search: 'Rapua ngā mahi cron...',
    loading: 'E uta ana i ngā mahi cron...',
    states: {
      enabled: 'kua whakahohe',
      scheduled: 'kua whakaritea',
      running: 'e mahi ana',
      paused: 'kua whakatārewa',
      disabled: 'kua whakaweto',
      error: 'hapa',
      completed: 'kua oti'
    },
    deliveryLabels: {
      local: 'Tēnei papamahi',
      email: 'Īmēra',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Ia rā',
      weekdays: 'Ngā rā mahi',
      weekly: 'Ia wiki',
      monthly: 'Ia marama',
      hourly: 'Ia haora',
      'every-15-minutes': 'Ia 15 meneti',
      custom: 'Ritenga'
    },
    scheduleHints: {
      daily: 'Ia rā i te 9:00 i te ata',
      weekdays: 'Rāhina–Paraire i te 9:00 i te ata',
      weekly: 'Ia Rāhina i te 9:00 i te ata',
      monthly: 'Te rā tuatahi o ia marama i te 9:00 i te ata',
      hourly: 'I te tīmatanga o ia haora',
      'every-15-minutes': 'Ia 15 meneti',
      custom: 'Tātaitanga Cron, reo ā-tangata rānei'
    },
    days: {
      '0': 'Rātapu',
      '1': 'Rāhina',
      '2': 'Rātū',
      '3': 'Rāapa',
      '4': 'Rāpare',
      '5': 'Rāmere',
      '6': 'Rāhoroi',
      '7': 'Rātapu'
    },
    topOfHour: 'I te tīmatanga o ia haora',
    newCron: 'Cron hou',
    emptyDescNew:
      'Whakatauhia tētahi pāta kia rere mā tētahi kīanga cron. Ka whakahaere a OpenAmer i a ia, ā, ka tuku i ngā hua ki te wāhi ka kōwhiria e koe.',
    emptyDescSearch: 'Whakamātauria tētahi rapunga whānui ake.',
    emptyTitleNew: 'Kāore anō he mahi kua whakaritea',
    emptyTitleSearch: 'Kāore he hua',
    last: 'Whakamutunga:',
    next: 'Whai ake:',
    noRuns: 'Kāore anō he rerenga',
    manage: 'Whakahaere',
    showRuns: 'Whakaatu rerenga',
    hideRuns: 'Huna rerenga',
    runHistory: 'Hītori rerenga',
    actionsTitle: 'Ngā hohenga mahi cron',
    resume: 'Whakaara anō i te cron',
    pause: 'Tārewa i te cron',
    resumeTitle: 'Whakaara anō',
    pauseTitle: 'Tārewa',
    triggerNow: 'Whakaoho ināianei',
    edit: 'Whakatika cron',
    deleteTitle: 'Mukua te mahi cron?',
    deleteDescPrefix: 'Ka mukua e tēnei',
    deleteDescSuffix: 'mō ake tonu. Ka mutu tonu te whakaoho.',
    deleting: 'E mukua ana...',
    resumed: 'Kua whakaara anō te cron',
    paused: 'Kua tārewa te cron',
    triggered: 'Kua whakaoho te cron',
    deleted: 'Kua mukua te cron',
    created: 'Kua hangaia te cron',
    updated: 'Kua whakahoutia te cron',
    failedLoad: 'I rahua te whakauta i ngā mahi cron',
    failedUpdate: 'I rahua te whakahou i te mahi cron',
    failedTrigger: 'I rahua te whakaoho i te mahi cron',
    failedDelete: 'I rahua te muku i te mahi cron',
    failedSave: 'I rahua te tiaki i te mahi cron',
    editTitle: 'Whakatika mahi cron',
    createTitle: 'Mahi cron hou',
    editDesc: 'Whakahōu te hōtaka, te whakahau, te wāhi tuku rānei. Ka pā ngā huringa ā te oma e whai ake.',
    createDesc:
      'Whakarite i tētahi whakahau kia oma aunoa. Whakamahia te wetereo cron, tētahi kīanga māori rānei pēnei i te "ia 15 meneti".',
    nameLabel: 'Ingoa',
    namePlaceholder: 'Pūrongo ata',
    promptLabel: 'Whakahau',
    promptPlaceholder: 'Whakarāpopoto i aku whenu Slack kāore anō kia pānuitia, ā, īmēra mai i ngā 5 tino...',
    frequencyLabel: 'Auau',
    deliverLabel: 'Tuku ki',
    deliverNeedsHomeChannel: 'Me whakarite he hongere kāinga i mua',
    modelLabel: 'Tauira',
    modelDefault: 'Taunoa (tauira ao)',
    customScheduleLabel: 'Hōtaka ritenga',
    customPlaceholder: '0 9 * * * rānei ngā rā mahi i te 9 i te ata',
    customHint: 'Kīanga cron, tētahi kīanga rānei pēnei i te "ia haora" me te "ngā rā mahi i te 9 i te ata".',
    optional: 'Kōwhiringa',
    promptRequired: 'Me whai whakahau.',
    promptScheduleRequired: 'Me whai whakahau me te hōtaka.',
    scheduleRequired: 'E hiahiatia ana te hōtaka.',
    scriptOnlyEditHint: 'Mahi hōtuhi anake (kāore he whakahau AI). ID mahi:',
    saveChanges: 'Tiaki huringa',
    createAction: 'Waihanga cron',
    tabs: {
      jobs: 'Mahi',
      blueprints: 'Mahere'
    },
    blueprints: {
      tab: 'Mahere',
      startFrom: 'Tīmata mai i',
      custom: 'Ritenga',
      subtitle: 'Aunoatanga kua rite',
      dialogDesc: 'Whakakiia ngā taipitopito, ka whakarite hōtaka.',
      scheduleIt: 'Whakaritea',
      scheduling: 'E whakarite ana...',
      scheduled: 'Kua whakaritea te mahere',
      loading: 'E uta ana i ngā mahere...',
      failedLoad: 'I rahua te uta i ngā mahere',
      emptyTitle: 'Kāore he mahere e wātea ana',
      emptyDesc: 'Kāore he mahere aunoatanga e wātea ana i tēnei tuarā.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `rā ${value}`,
    everyDayAt: time => `Ia rā i te ${time}`,
    weekdaysAt: time => `I ngā rā mahi i te ${time}`,
    everyDayOfWeekAt: (day, time) => `Ia ${day} i te ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ia marama i te rā ${dayOfMonth} i te ${time}`,
    everyHourAt: minute => `Ia hāora i te :${minute}`,
    actionsFor: title => `Ngā mahi mō ${title}`,
    runOk: 'ĀE',
    runFailed: 'I rahua'
  },
  artifacts: {
    search: 'Rapua ngā whakaputanga...',
    refresh: 'Whakahou whakaputanga',
    refreshing: 'E whakahōu ana i ngā mea hanga',
    indexing: 'E taupū ana i ngā mea hanga o ngā wātū hou',
    tabAll: 'Katoa',
    tabImages: 'Whakaahua',
    tabFiles: 'Kōnae',
    tabLinks: 'Hononga',
    noArtifactsTitle: 'Kāore i kitea he mea hanga',
    noArtifactsDesc: 'Ka puta mai ngā whakaahua me ngā putanga kōnae ki konei ina whakaputa ngā wātū.',
    failedLoad: 'I rahua te uta o ngā mea hanga',
    openFailed: 'I rahua te whakatuwhera',
    itemsImage: 'whakaahua',
    itemsLink: 'hononga',
    itemsFile: 'kōnae',
    itemsGeneric: 'tūemi',
    zero: '0',
    colTitleLink: 'Taitara hononga',
    colTitleFile: 'Ingoa',
    colTitleDefault: 'Taitara / ingoa',
    colLocationLink: 'URL',
    colLocationFile: 'Ara',
    colLocationDefault: 'Wāhi',
    colSession: 'Tūnga',
    kindImage: 'whakaahua',
    kindFile: 'kōnae',
    kindLink: 'hononga',
    chat: 'Kōrero',
    copyUrl: 'Tārua URL',
    copyPath: 'Tārua ara',
    rangeOf: (start, end, total) => `${start}-${end} o ${total}`,
    goToPage: (itemLabel, page) => `Haere ki te whārangi ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Tūnga hōu',
      skills: 'Ngā āheinga',
      messaging: 'Karere',
      artifacts: 'Ngā hua'
    },
    searchAria: 'Rapua ngā tūnga',
    searchPlaceholder: 'Rapua ngā tūnga…',
    clearSearch: 'Whakawātea rapu',
    results: 'Ngā otinga',
    pinned: 'Kua pine',
    sessions: 'Ngā tūnga',
    cronJobs: 'Ngā mahi Cron',
    groupAriaGrouped: 'Whakaatuhia ngā tūnga hei rārangi kotahi',
    groupAriaUngrouped: 'Whakarōpū ngā wātū mā te wāhi mahi',
    showProjects: 'Whakaatuhia ngā kaupapa',
    showSessions: 'Whakaatuhia ngā wātū',
    groupTitleGrouped: 'Wewete i ngā wātū',
    groupTitleUngrouped: 'Whakarōpū mā te wāhi mahi',
    allPinned: 'Kua titi katoa ngā mea o konei. Wewetia te titi o tētahi kōrero kia kitea ai i ngā mea tata nei.',
    shiftClickHint: 'Pāwhiri Shift i tētahi kōrero kia titi',
    noWorkspace: 'Kāore he wāhi mahi',
    noProject: 'Kāore he kaupapa',
    projectEmpty: 'Kāore anō he wātū',
    noSessions: 'Kāore anō he wātū',
    projects: {
      sectionLabel: 'Ngā kaupapa',
      newButton: 'Kaupapa hou',
      createTitle: 'Kaupapa hou',
      createDesc: 'Whakaingoatia tētahi wāhi mahi, ā, tāpirihia kotahi, neke atu rānei ngā kōpaki.',
      renameTitle: 'Whakaingoatia anō te kaupapa',
      addFolderTitle: 'Tāpiri kōpaki',
      namePlaceholder: 'Hei tauira, Skunkworks',
      foldersLabel: 'Ngā kōpaki',
      ideaLabel: 'Whakaaro',
      ideaPlaceholder: 'He aha tēnei kaupapa? (ka tiakina ki IDEA.md)',
      ideaGenerate: 'Whakaputa whakaaro',
      ideaGenerating: 'E whakaputa ana…',
      ideaShuffle: 'Whakaranu tauira',
      noFolders: 'Kāore anō kia tāpiritia he kōpaki.',
      addFolder: 'Tāpiri kōpaki',
      primaryBadge: 'matua',
      removeFolder: 'Tango',
      create: 'Waihanga',
      menu: 'Ngā mahi kaupapa',
      menuRename: 'Whakaingoa anō',
      menuAppearance: 'Āhua',
      noColor: 'Kāore he tae',
      menuAddFolder: 'Tāpiri kōpaki',
      menuSetActive: 'Tautuhi hohe',
      menuDelete: 'Mukua',
      reveal: 'Whakaatu i roto i te kōpaki',
      copyPath: 'Tārua ara',
      removeFromSidebar: 'Huna mai i te paetaha',
      createFailed: 'Kāore i taea te waihanga kaupapa',
      staleBackend:
        'Whakahōutia te taha muri OpenAmer ki te waihanga kaupapa — he tawhito ake tō taha muri i tēnei taupānga papamahi (Ngā Tautuhinga → Ngā Whakahōutanga → Taha muri).',
      deleteConfirm:
        'Ka tangohia tēnei kaupapa kua tiakina i OpenAmer. Kāore e pāngia ngā konae, ngā pūranga git, me ngā rākau mahi.',
      startWork: 'Rākau mahi hou',
      newWorktreeTitle: 'Rākau mahi hou',
      newWorktreeDesc: 'Whakaingoatia te peka mō tēnei rākau mahi.',
      branchPlaceholder: 'hei tauira, my-feature',
      baseBranchPlaceholder: 'Rapua ngā peka…',
      baseBranchNone: 'Kāore i kitea he peka',
      startWorkFailed: 'Kāore i taea te waihanga rākau mahi',
      convertBranch: 'Hurihia tētahi peka…',
      convertBranchTitle: 'Hurihia tētahi peka',
      convertBranchDesc: 'Whakatuwherahia ngā peka kua tangohia, waihangatia rānei he rākau mahi mō tētahi peka wātea.',
      convertBranchPlaceholder: 'Rapua ngā peka…',
      convertBranchInstead: 'Hurihia tētahi peka tīariari',
      branchOpenExisting: 'whakatuwhera',
      branchSwitchHome: 'Whakawhiti ki te kāinga',
      branchCreateWorktree: 'rākau mahi hou',
      branchesLoading: 'E uta ana ngā peka…',
      noBranches: 'Kāore i kitea he peka',
      removeWorktree: 'Tangohia te rākau mahi',
      removeWorktreeFailed: 'Kāore i taea te tango i te wāhi mahi (ngā huringa kāore anō kia whakapūmau?)',
      removeWorktreeConfirm:
        'Tangohia atu i git (ka mukua te kōpaki wāhi mahi; ka noho tonu te peka), rānei me huna noa te ara mai i te paetaha, ā, waiho te wāhi mahi ki te kōpae.',
      removeWorktreeDirty:
        'He huringa kāore anō kia whakapūmau tēnei wāhi mahi. Tangohia mā te kaha (ka whiua ērā huringa), rānei me huna noa te ara, ā, me noho tonu ki te kōpae.',
      forceRemove: 'Tango mā te kaha',
      back: 'Ngā kaupapa katoa',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Whakatuwhera ${label}`,
      reorder: label => `Whakaraupapa anō i ${label}`,
      toggle: label => `Whakakā, whakaweto rānei i ngā wātū ${label}`
    },
    row: {
      sessionRunning: 'Kei te whakahaere te wātū',
      needsInput: 'E hiahia ana ki tō urunga',
      waitingForAnswer: 'E tatari ana mō tō whakautu',
      finishedUnread: 'Kua oti — kāore i pānuitia',
      backgroundRunning: 'Kei te rere mahi papamuri',
      renamed: 'Kua whakaingoatia',
      renameFailed: 'I rahua te whakaingoa',
      renameTitle: 'Whakaingoatia te wātū',
      renameDesc: 'Hoatu he taitara maumahara ki tēnei kōrerorero. Waiho kia kaua he mea, kia ūkuia ai.',
      untitledPlaceholder: 'Wātū taitara kore',
      ageNow: 'ināianei',
      ageDay: 'r',
      pin: 'Whakamau',
      unpin: 'Tango whakamau',
      copyId: 'Tārua ID',
      export: 'Kaweake',
      branchFrom: 'Peka',
      rename: 'Whakaingoa anō',
      archive: 'Pūranga',
      newWindow: 'Matapihi hou',
      hideTabBar: 'Huna pae ripa',
      openInNewTab: 'Whakatuwhera ki te ripa hou',
      openInSplit: 'Whakatuwhera ki te wehenga',
      copyIdFailed: 'Kāore i taea te tārua i te ID wātū',
      sessionActions: 'Ngā mahi wātū',
      actionsFor: title => `Ngā hohenga mō ${title}`,
      handoffOrigin: platform => `I tukuna mai i ${platform}`,
      ownedByProfile: profile => `Kōtaha: ${profile}`,
      untitledChat: id => `Kōrerorero ${id}`,
      ageHour: 'hāora',
      ageMin: 'meneti'
    },
    dateDivider: {
      today: 'I mua i tēnei rā',
      yesterday: 'Inanahi',
      thisWeek: 'I mua i tēnei wiki',
      lastWeek: 'I tērā wiki',
      thisMonth: 'I mua i tēnei marama'
    },
    loading: 'E uta ana…',
    loadMore: 'Uta atu',
    noMatch: query => `Kāore he wātū e ōrite ana ki “${query}”.`,
    newSessionIn: label => `Wātū hou ki ${label}`,
    showMoreIn: (count, label) => `Whakaatu i ētahi atu ${count} ki ${label}`,
    loadCount: step => `Uta i ētahi atu ${step}`
  },
  composer: {
    message: 'Karere',
    placeholderStarting: 'Kei te tīmata a OpenAmer...',
    placeholderReconnecting: 'Kei te hono anō ki a OpenAmer…',
    placeholderFollowUp: 'Tukuna te whai atu',
    startVoice: 'Tīmata kōrero ā-waha',
    queueMessage: 'Whakarārangi karere',
    steer: 'Ārahi i te oma o nāianei',
    stop: 'Kati',
    send: 'Tukuna',
    speaking: 'E kōrero ana',
    transcribing: 'E whakawhiti kupu ana',
    thinking: 'E whakaaro ana',
    muted: 'Kua wahangū',
    listening: 'E whakarongo ana',
    muteMic: 'Whakangū hopuoro',
    unmuteMic: 'Whakakā i te hopuoro',
    stopListening: 'Kati te whakarongo, tukuna',
    stopShort: 'Kati',
    endConversation: 'Whakamutu kōrero ā-waha',
    endShort: 'Whakamutu',
    stopDictation: 'Kati te tuhi ā-waha',
    transcribingDictation: 'Te tuhi kupu ā-waha',
    voiceDictation: 'Kupu ā-waha',
    speakReplies: 'Pānui whakautu ā-waha',
    stopSpeakingReplies: 'Kati te pānui whakautu ā-waha',
    lookupLoading: 'E rapu ana…',
    lookupNoMatches: 'Kāore he hua.',
    lookupTry: 'Whakamātauria',
    lookupOr: 'rānei',
    commonCommands: 'Ngā whakahau noa',
    hotkeys: 'Pātuhi tere',
    helpFooter: 'ka whakatuwhera i te paepae katoa · ka whakakore a backspace',
    commandDescs: {
      '/help': 'rārangi katoa o ngā whakahau + pātuhi tere',
      '/clear': 'Tīmata he wāhanga hou',
      '/resume': 'Haere tonu i tētahi wāhanga o mua',
      '/details': 'Whakahaere i te taumata taipitopito o te tuhinga',
      '/copy': 'Tārua te tīpakonga, te karere whakamutunga a te kaiāwhina rānei',
      '/quit': 'puta atu i openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'tohutoro kōnae, kōpaki, URL, git',
      'composer.slash': 'papapātuhi whakahau slash',
      'composer.help': 'tēnei āwhina tere (delete hei whakakore)',
      'composer.sendNewline': 'tuku · Shift+Enter mō te rārangi hou',
      'composer.sendQueued': 'tuku i te wā e whai ake nei kua tūruhi',
      'keybinds.openPanel': 'ngā pokatata papapātuhi katoa',
      'composer.cancel': 'katia te poutāpoki · whakakore te oma',
      'composer.history': 'hurihia te poutāpoki / te hītori'
    },
    attachUrlTitle: 'Āpiri he URL',
    attachUrlDesc: 'Ka tīkina e OpenAmer te whārangi, ka whakaurua hei horopaki mō tēnei wā.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Whakaurua te URL katoa, hei tauira:',
    attach: 'Āpiri',
    attachmentOnly: 'Wā āpiri anake',
    emptyTurn: 'Wā kau',
    editingInComposer: 'Whakatika i te kaitito',
    editingQueuedInComposer: 'Whakatika i te wā kua tūruhi i te kaitito',
    queueEdit: 'Whakatika',
    queueSendNext: 'Whai ake',
    queueSend: 'Tuku',
    queueDelete: 'Mukua',
    queueResume: 'Haere tonu',
    queueResumeTip: 'Kua whakamutua e Stop — haere tonu ki te tuku i ngā wā kua tūruhi',
    queueStuckTitle: 'Kāore i tukuna te karere kua tārewa',
    queueStuckBody: 'I hē tonu te tuku i tētahi wā kua tārewa. Kei te tārewa tonu — whakamātauria anō te tuku.',
    previewUnavailable: 'Kāore te arokite e wātea',
    dictating: 'E tuhi ana mā te reo',
    preparingAudio: 'E whakareri ana i te ororongo',
    speakingResponse: 'E kōrero ana i te whakautu',
    readingAloud: 'E pānui ana mā te reo',
    themeSuggestions: 'Ngā whakaaro mō ngā kaupapa papamahi',
    noMatchingThemes: 'Kāore he kaupapa e ōrite ana.',
    themeTryPre: 'Whakamātauria',
    themeTryPost: '.',
    attachLabel: 'Āpiti',
    files: 'Ngā kōnae…',
    folder: 'Kōpaki…',
    images: 'Ngā whakaahua…',
    pasteImage: 'Whakapiri whakaahua',
    promptSnippets: 'Ngā tīpoka whakahau…',
    tipPre: 'Tohutohu: tuhia',
    tipPost: 'hei tautohu kōnae ā-roto.',
    snippetsTitle: 'Ngā pitopito whakahau',
    snippetsDesc: 'Kōwhiria tētahi whakahau tīmata hei whakauru ki te kaitito.',
    dropFiles: 'Makaia ngā kōnae hei āpiti',
    dropSession: 'Makaia hei hono i tēnei kōrero',
    snippets: {
      codeReview: {
        label: 'Arotake waehere',
        description:
          'Arotakengia te huringa o nāianei mō ngā hokinga, ngā take tapa kua mahue, me ngā whakamātautau ngaro.',
        text: 'Tēnā, arotakengia tēnei mō ngā hapa, ngā hokinga, me ngā whakamātautau ngaro.'
      },
      implementationPlan: {
        label: 'Mahere whakatinana',
        description: 'Whakaraupapahia tētahi huarahi i mua i te pā ki te waehere kia arotahi tonu te rerekētanga.',
        text: 'Tēnā, hangaia he mahere whakatinana poto i mua i te huri i te waehere.'
      },
      explainThis: {
        label: 'Whakamāramahia tēnei',
        description: 'Whakamāramahia te mahi o te waehere kua tohua me te hono atu ki ngā kōnae matua.',
        text: 'Tēnā, whakamāramahia te mahi o tēnei, ā, tohua mai ngā kōnae matua.'
      }
    },
    wakingProfile: profile => `E whakahao ana i a ${profile}…`,
    newSessionPlaceholders: [
      'He aha tā tātou e hangai ana?',
      'Hōmai he mahi ki a OpenAmer',
      'He aha tō whakaaro?',
      'Whakamārama i tō hiahia',
      'He aha tā tātou e mahi ana?',
      'Pātai i tētahi mea',
      'Tīmata ki tētahi whāinga'
    ],
    followUpPlaceholders: [
      'Tukuna he whaiwhai',
      'Tāpirihia he kōrero atu',
      'Whakapai ake i te tono',
      'He aha te whaiwhai?',
      'Whaiatia tonu',
      'Whakawhānuitia',
      'Whakatauria, kia haere tonu rānei'
    ],
    queued: count => `${count} Kei te rārangi tatari`,
    queuedPaused: count => `${count} Kei te rārangi tatari — kua whakatārewatia`,
    attachments: count => `${count} āpitihanga${count === 1 ? '' : 's'}`,
    previewLabel: label => `Arokite ${label}`,
    couldNotPreview: label => `Kāore e taea te titiro whakamua ki a ${label}`,
    removeAttachment: label => `Tango ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Taiwhanga tohutohu',
      description: 'Rapua, tirotirohia mā te kaupapa, tiakina rānei āu ake tohutohu.',
      searchPlaceholder: 'Kimihia ngā tohutohu',
      saved: 'Tohutohu kua tiakina',
      savedEmpty: 'Kāore anō he tohutohu kua tiakina',
      topicsTitle: 'Kaupapa',
      showLess: 'Whakaaturia te iti ake',
      showMore: 'Whakaaturia te nui ake',
      filterAll: 'Katoa',
      filterCore: 'OpenAmer',
      filterOwn: 'Āku',
      empty: 'Kāore he tohutohu e hāngai ana',
      emptyHint: 'Kōwhiria tētahi atu kaupapa, whakawāteatia rānei te rapunga.',
      newPrompt: 'Tohutohu hou',
      newPromptTitle: 'Taitara',
      newPromptBody: 'Kuputuhi tohutohu me ngā [wāhi whakakapi]',
      savePrompt: 'Tiaki tohutohu',
      cancelPrompt: 'Whakakore',
      bookmark: 'Tohua te tohutohu',
      unsavePrompt: 'Tangohia te tohu',
      removePrompt: 'Mukua te tohutohu',
      suggestedByCore: 'Nā OpenAmer i tūtohu',
      createdByYou: 'Nāu i hanga',
      insertHint: 'Mā te pā atu ki tētahi tohutohu ka whakaurua ki te wāhi tito',
      topics: {
        analyze: 'Tātari',
        ask: 'Rapua',
        assist: 'Āwhina',
        followUp: 'Tiroa',
        code: 'Kōdhi',
        create: 'Hanga',
        edit: 'Whakatika',
        learn: 'Ako',
        optimize: 'Whakapai',
        personalize: 'Tautuhia',
        prepare: 'Tīmata',
        troubleshoot: 'Tiro raru'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Tirohia te rangahau a AI ki te rangahau manu mō [purpose]: kaha, wāhi māmā, me pēhea te tikanga e tutuki ana mō ia take.',
          title: 'Tirohia AI ki te rangahau manu'
        },
        'compare-options': {
          body: 'Tāpirihia ngā āhuatanga pai me ngā āhuatanga kino o [Option A] me [Option B] mō [project] i runga i te rautaki, ka tūtohu i tētahi me te take.',
          title: 'Tirohia ngā kōwhiringa A me B'
        },
        'compare-history': {
          body: 'Tirohia te mahi a [projects or approaches] i roto i [time range] me tāpiri i ngā mātauranga kei te mau tonu.',
          title: 'Tirohia te mahi o mua'
        },
        'summarize-differences': {
          body: 'Tātarihia ngā rerekētanga nui o [tool 1] me [tool 2] mō [use case] i roto i te tāble: āheinga, utu, kaha, mōrearea.',
          title: 'Tātarihia ngā rerekētanga taputapu'
        },
        'root-cause': {
          body: 'Tirohia [symptom] me wehe i te take matua i te pānga. I ia hipotehi, tāpiri i te tirohi e whakakore i te hipotehi.',
          title: 'Wehe i te take i te raru'
        },
        'measure-claim': {
          body: 'Ko [claim] taku kōrero. Tāpirihia te takahanga tika e whakaatu ana i te mea, ka whakahaere i te mea, ka rapu i te tau.',
          title: 'Tūtohu i te kōrero ki te takahanga'
        },
        'clarify-scope': {
          body: 'Anei te [task], rapua ki a au te rima pātai e hāngai ana ki te huringa nui o te hoahoa.',
          title: 'Whakatuhi i mua i te hanga'
        },
        'challenge-assumptions': {
          body: 'Whakaaturua ngā whakapae katoa o tēnei mahere mō [area]. Tohutohu mai he aha i whakaoraua me he aha i kī mai.',
          title: 'Whakaaturua ngā whakapae huna'
        },
        'whats-missing': {
          body: 'He aha te mea e hapa ana i konei kia kī [goal] hei mahi? Tohutohu mai ngā hapa o te taunakitanga, ngā whakamātau, ngā tuhinga me te whakahaere hapa.',
          title: 'He aha te mea e toe ana e hapa ana'
        },
        'decision-record': {
          body: 'Tuhi tētahi reko taenga poto mō [decision]: te horopu, ngā kōwhiringa i whakaaro, te whakatau, ngā huarahi, me te mea he aha e huriho ai.',
          title: 'Tuhi tētahi reko taenga'
        },
        'second-opinion': {
          body: 'Tohu mai kōtuatanga mō [plan or code]. Kei hea koe e pūrangi ai ka tangi ai i te tuatahi, me te aha te tiaki pai rawa?',
          title: 'Kia whai whakapono tuarua'
        },
        'plan-my-day': {
          body: 'Rārangi ngā mahi e hapa ana o tēnei kaupapa mō te pānga, ka tīpako e toru ngā mea kia mahi ahau i tēnei rā, me te take o ia tātau.',
          title: 'Whakamaheretia taku rā'
        },
        'summarize-thread': {
          body: 'Whakarāpopototia tēnei kōrerotanga: ngā whakatau, ngā pātai e hapa ana, me te mea ka haere ake. Kia noho ki raro i te 150 kupu.',
          title: 'Whakarāpopototia tēnei korero'
        },
        'draft-reply': {
          body: 'Tuhi tētahi whakapono ki [message] i taku reo: poto, mō te tūturu, kore he kī. Tohutohu mai te mea kotahi e hiahia tonu ahau i rātou.',
          title: 'Tuhi tētahi whakapono'
        },
        checklist: {
          body: 'Huri [goal] hei rārangi mahi huarahi, me tētahi hoko whakapono o ia taitai, kia kore e tākaroa te mea kia hua kore he taunakitanga.',
          title: 'Huri tēnei hei rārangi mahi'
        },
        'meeting-notes': {
          body: 'Huri ēnei tuhinga hei ngā mahi me te kaikaha me te hoko muri, kātahi ka tāohutohu mai ngā mea e kore ana i whakatau.',
          title: 'Ngā tuhinga hei mahi'
        },
        'resume-work': {
          body: 'Pānuitia te āianei o tēnei kaupapa, kī mai ki ahau te tūturu o te mea i mutu ai mātou, te mea kua whakaoraua, me te hoko kotahi.',
          title: 'Tākaro mai i te wā i mutu ai mātou'
        },
        'find-open-todos': {
          body: 'Rapu tēnei kaupapa mō TODO, FIXME me ngā ara kōhākohe kua hau tahi, ka rārangi i runga i te mōreatanga ki te rārangi kia noho.',
          title: 'Kimihia ngā mutunga e hapa ana'
        },
        'recap-session': {
          body: 'Whakarāpopototia te wā hope o [topic]: te mea i huri ki te disk, te mea i kī mai anake, me te mea e hiahia tonu te taunakitanga.',
          title: 'Whakarāpopototia te wā hope'
        },
        'catch-up-changes': {
          body: 'Whakaaturua mai te mea i huri i tēnei repo mai i [date or commit], ka wehewehe i ngā huringa ā-huarahi i ngā huringa anō hoki me te whakaputa kōrero.',
          title: 'Tiro atu ki ngā huringa'
        },
        'restore-context': {
          body: 'Arotake anō i taku kōrero mō [task] mai i te repo me ngā tuhinga: aha tāna mahi, pēhea te whakamātautau, me pēhea te wā e hē ana.',
          title: 'Whakahoki taku kōrero'
        },
        'code-review': {
          body: 'Tirohia te huringa o nāianei mō ngā hē, ngā take taketake kua ngaro, me ngā whakamātautau kua ngaro. Rapu i ngā hua mā te taumaha, me te kōnae me te riki.',
          title: 'Tirohanga kōnae'
        },
        'implementation-plan': {
          body: 'Tuhia he mahere īmperatāhi poto i mua i te whakatūpato i te kōnae: kōnae, rārangi o ngā huringa, mōrearea, me pēhea i aunoa i a ia hewa.',
          title: 'Mahere īmperatāhi'
        },
        'explain-this': {
          body: 'Whakamārama i te mahi, ā, tohu mai i ngā kōnae matua: wāhi tuatahi, haere o ngā raraunga, me te wāhi kāore i te mārama.',
          title: 'Whakamārama i tēnei kōnae'
        },
        'write-tests': {
          body: 'Tuhia ngā whakamātautau kua ngaro i te huringa, tae atu ki tētahi e hē i mua i te whakatika. Tira i aua whakamātautau, ā, whakaatu i te hua.',
          title: 'Tuhia ngā whakamātautau kua ngaro'
        },
        'find-bug': {
          body: 'Tiro i te aha i te [symptom] e hāngai ana. Hangaia he hipotehi kotahi i ia wā, whakamātauria, ā, ka huri i te kōnae i muri i te whakatau.',
          title: 'Tiro i te hapa'
        },
        'tighten-diff': {
          body: 'Pūtae i te huringa ki te diff iti rawa e whakatau ana i te raruraru. Whakarārangi i ngā mea ka waiho, me te aha.',
          title: 'Katia te diff'
        },
        'scaffold-feature': {
          body: 'Tāwhāia [feature] i te mutunga ki te mutunga: tauira raraunga, wāhi tuatahi, whakamātautau, me ngā tuhinga. Tūhono i ngā kōnae katoa ka waihanga.',
          title: 'Tāwhāia he āhuatanga'
        },
        'write-readme': {
          body: 'Tuhia he README mō tēnei kaupapa: aha tāna mahi, pēhea te whakahaere, pēhea te whakamātautau, me ngā wero kua mōhio.',
          title: 'Tuhia te README'
        },
        'api-endpoint': {
          body: 'Tāpiri he wāhanga ki te [resource]: rārangi, whakapae, take hē, me te whakamātautau mō ia take. Titiro ki ngā tauira i mua.',
          title: 'Tāpiri he wāhanga'
        },
        'ui-component': {
          body: 'Tāuta [component] me ngā mea matua i mua: āhua mō te loading, wāhi huringa, hē, he nui, me te uru ki te pānui.',
          title: 'Tāuta he wāhanga UI'
        },
        'sample-data': {
          body: 'Hangaia he raraunga tauira whaihua mō te [entity]: 20 riki e whakaatu ana i ngā take taketake e hiahiatia ana e te UI.',
          title: 'Hanga raraunga tauira'
        },
        'rename-across': {
          body: 'Huri ingoa [old name] ki [new name] i ngā wā katoa e whakamahia ana, tae atu ki ngā tūtohu, ngā tuhiwhakaatu me te whakatika. Whakaaturia te rapu i mua i te huri.',
          title: 'Huri ingoa i roto i te codebase'
        },
        'extract-function': {
          body: 'Tangohia [block] hei mahi ingoa me tētahi tūtohu. Kia rite tonu te mahi, kia kī tonu he tika te ingoa.',
          title: 'Tangohia he mahi'
        },
        'migrate-api': {
          body: 'Whakawhitinga [call site] ki [new API]. Tohutuhia ngā rerekētanga katoa o te mahi, kia tūtohuia ngā mea katoa.',
          title: 'Whakawhitinga ki te API hou'
        },
        'update-deps': {
          body: 'Whakahuia [dependency] ki te putanga hou e hāngai ana, whakahaerea ngā tūtohu, kia pūrongoa ngā mea i pakaru me te rerekētanga i whakatika i atu.',
          title: 'Whakahuia ngā pūmanawa'
        },
        'format-pass': {
          body: 'Whakahaerea te formatter ki [path] hei commit motuhake kia māmā te pānui i te huringa whaiake. Whakaatua he formatting anake te rerekētanga.',
          title: 'Pass formatter anake'
        },
        'tour-codebase': {
          body: 'Hōtaka mai he haerenga pānui mō tēnei codebase: ngā rima whāiti e whakamārama ana i te nuinga, i te tūtohu tika, me tētahi rerenga kōrero mō ia.',
          title: 'Haerenga codebase'
        },
        'teach-concept': {
          body: 'Akohia ahau ki [concept] mai i te mea e mōhiotia ana e au mō [related thing], me tētahi tauira mahi me tētahi tūtohu mō te hē.',
          title: 'Akohia te ariā'
        },
        'trace-dataflow': {
          body: 'Whai i [value] mai i te wā e uru ana ki te pūnaha ki te wā e tiakina ana, e whakaaturia ana. Ingoatia ia wāhi mā te whāiti me te mahi.',
          title: 'Whai i te rere o te raraunga'
        },
        'quiz-me': {
          body: 'Pātai ahau mō [topic] me ngā pātai rima e uaua ake ana, kia whakamāramahia ngā mea i hē.',
          title: 'Pātai ahau'
        },
        'reading-list': {
          body: 'Hōtaka mai he rapu pānui poto mō [topic]: ngā puna matua i mua, mō ia tētahi, he aha tana whaiwhai me he aha tana kore e whaiwhai.',
          title: 'Whiriwhiria he rapu pānui'
        },
        'profile-hotpath': {
          body: 'Titiro ki te profile o [path or function] kia ingoatia ngā toru utu nui me ngā tau. Kaua e huri he mea i mua i te whakahere i te inanga.',
          title: 'Profile i te ara wera'
        },
        'reduce-tokens': {
          body: 'Kua whakaiti i te utu token o [prompt or request] ki te hawhe me kaua e ngaro ngā wāhanga e huri ana i te whakautu. Whakaaturia te mua me te muri.',
          title: 'Whakaiti i te utu token'
        },
        'cache-plan': {
          body: 'Hanga te cache mō [call]: te ki, te whakakore, te rerekētanga o te tawhito, me te tūtohu e whakaatu ana e kore e puta he pānui tawhito.',
          title: 'Tāngia he keteroki'
        },
        'query-tuning': {
          body: 'Whakaccelerate [pātai] ka whakaatu i te mahere i mua, i muri. Ki te kore te mahere e huringa, kī mai ka mutu.',
          title: 'Tuninga te pātai'
        },
        'bundle-size': {
          body: 'Whakamārama he aha i tīkina [pūhere] ki te tupu [rahu], ka tangohangia ia me te kore e huringa te kōtuinga. Whakaatu te rerekētanga o te rahi.',
          title: 'Whakaiti i te pūhere'
        },
        'set-tone': {
          body: 'Mai i tēnei wa, whakaponoa i [tangata, hei tauira: poto]. Kia mau te waehere me ngā commit ki te reo Pākehā.',
          title: 'Whakatau i te tangata'
        },
        'set-format': {
          body: 'Whakaponoa me te hua i te tuatahi, katoa hei ake i te toru rārangi tautoko. Kore wakatakinga, kore whakarāpopototanga i te mutunga.',
          title: 'Whakatau i te āhua o te whakapono'
        },
        'define-boundaries': {
          body: 'Memorise ngā ture enei mō tēnei kaupapa: i te ake [mahi i tēnei], i te ake kore [mahi i tērā]. Whakamahi ia me te kore e pātai anō.',
          title: 'Whakatau te mahi me te kore mahi'
        },
        'remember-context': {
          body: 'Rukua tēnei hei mōhio mau: [mōhio]. Whakamahi ia i ngā wā o muri me te kore e pātai.',
          title: 'Memorise tēnei mōhio'
        },
        'explain-my-style': {
          body: 'Pānuitia aku karere o muri, whakaahuatanga i te āhua o taku mahi i te rima ūpoko, katoa kī mai he aha koe hei huringi kia rite ki ia.',
          title: 'Pānuitia taku āhua'
        },
        'release-checklist': {
          body: 'Tuhi i te rārangi tūtuku mō [puta]: he aha kua whakamanatia, he aha ka tukua, he aha ka pānuitia, me te tohu o te hoki.',
          title: 'Rārangi tūtuku'
        },
        'migration-plan': {
          body: 'Tuhi i te mahere neke mō [huringa]: te raupapa o ngā hāhi, he aha ka rere rua me te haumaru, me te pēhea ki te whakamanatia ia tāhanga.',
          title: 'Mahere neke'
        },
        'test-plan': {
          body: 'Tuhi i te mahere whakamātau mō [āhuatanga]: ngā take hei mana, kotahi whakamātau ia, me tēhea koe hei tuhi tuatahi.',
          title: 'Mahere whakamātau'
        },
        'risk-register': {
          body: 'Tohua ngā mōrearea o [mahere] me te tupu, te pānga, me te tohu o mua taonga rawa mō ia.',
          title: 'Rēhita mōrearea'
        },
        'rollback-plan': {
          body: 'Tuhi i te mahere hoki mō [huringa]: ngā hāhi tika ki te hoki, he aha rarautanga me te pupu, me te pēhea ki te whakaatu i te hoki kua pai.',
          title: 'Mahere hoki'
        },
        'debug-repro': {
          body: 'Hangaia te whakaputa iti rawa o [bug] ka whakaatu kia hapa. Kāore he whakatika i mua i te māia o te whakaputa.',
          title: 'Hangaia he whakaputa'
        },
        'read-stacktrace': {
          body: 'Pānutia tēnei rārangi stack, tautohutia te frame tuatahi e tā mātou, ka kī mai he aha te āhua o te waea i taua wā.',
          title: 'Pānutia te rārangi stack'
        },
        'flaky-test': {
          body: 'Kimihia he aha kē [test] e huri rere: ko te wā, ko te āhua tiritiri, kō te taiao? Whakamāoria te taunakitanga, kātahi ka whakatika te take.',
          title: 'Whakatau te whakamātau e huri rere'
        },
        'env-diff': {
          body: 'Whakatauritea te taiao e mahi ai [thing] ki te taiao e hapa ai: ngā putanga, ngā ara, ngā taurangi taiao, ngā whakatau.',
          title: 'Whakatauritea ngā taiao'
        },
        'recover-state': {
          body: 'E hapa tēnei āhua: [symptom]. Whakatau he aha kei te tonu, tākopia, kātahi ka whakatika ma te haere kotahi i te wa e taea te whakamanatia.',
          title: 'Whakaora he āhua hapa'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Mā',
      review: 'Arotake',
      close: 'Kati',
      openChanges: 'Whakatuwhera Huringa',
      openFile: 'Whakatuwhera Kōnae',
      stage: 'Whakarite',
      unstage: 'Whakakore whakarite',
      stageAll: 'Whakarite katoa',
      viewAsTree: 'Tirohia hei rākau',
      viewAsList: 'Tirohia hei rārangi',
      revert: 'Whakahoki',
      revertAll: 'Whakahoki katoa',
      revertConfirm:
        'Whakakore ngā huringa ki tēnei kōnae, ā, whakahokia ki te āhua kua whakapūmautia? Kāore e taea te whakamuri.',
      revertAllConfirm:
        'Whakakore i ngā huringa katoa, ā, whakahokia ngā kōnae ki te āhua kua whakapūmautia? Kāore e taea te whakamuri.',
      staged: 'Kua whakaritea',
      noChanges: 'Kāore he huringa',
      notRepo: 'Ehara i te pūputunga git',
      noDiff: 'Kāore he rerekētanga hei whakaatu',
      scopeUncommitted: 'Kāore i whakapūmautia',
      scopeBranch: 'Peka',
      title: 'Rākau mahi',
      noBranch: 'Kāore he peka',
      detached: 'Kua motuhia',
      scopeLastTurn: 'Huringa whakamutunga',
      commit: 'Tuku',
      commitAndPush: 'Tuku me Pana',
      generateCommitMessage: 'Whakaputa karere tuku',
      stopGenerating: 'Kati te whakaputa',
      createPr: 'Waihanga PR',
      openPr: 'Whakatuwhera PR',
      ghMissing: 'Tāuta te GitHub CLI (gh) ka takiuru hei whakatuwhera PR',
      agentShip: 'Pātai ki a OpenAmer kia whakatuwhera PR',
      agentShipPrompt:
        'Arotake i ngā huringa o nāianei, tuku me tētahi karere tuku tikanga mārama, pana te peka, ā, whakatuwhera i tētahi PR.',
      newBranch: 'Peka hou',
      worktrees: 'Ngā rākau mahi',
      changed: count => `${count} kua panoni`,
      ahead: count => `${count} kei mua`,
      behind: count => `${count} kei muri`,
      commitPlaceholder: 'Kōrero (⌘↵ hei whaiwhai)',
      branchOffFrom: base => `Rāngai hōu mai i ${base}`,
      switchTo: branch => `Huri ki a ${branch}`,
      switchFailed: branch => `Kāore e taea te huri ki a ${branch}`
    },
    agents: 'Ngā māngai',
    running: 'E rere ana',
    stop: 'Kati',
    dismiss: 'Whakakore',
    background: count => `${count} Papamuri`,
    subagents: count => `${count} Māngai iti${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ngā mahi ${done}/${total}`,
    exit: code => `putanga ${code}`
  },
  updates: {
    stages: {
      idle: 'E whakarite ana…',
      prepare: 'E whakarite ana…',
      fetch: 'E tikiake ana…',
      pull: 'Kua tata…',
      pydeps: 'E whakaoti ana…',
      update: 'E whakahōu ana i a OpenAmer…',
      rebuild: 'E hanga anō ana i te taupānga papamahi…',
      restart: 'Kei te tīmata anō a OpenAmer…',
      done: 'Kua oti te whakahōu',
      manual: 'Whakahōu mai i tō raina whakahau',
      guiSkew: 'Whakahōutia te taupānga papamahi',
      error: 'Kua whakatārewa te whakahōu'
    },
    checking: 'Kei te rapu whakahōunga…',
    checkFailedTitle: 'Kāore i taea te tiro whakahōunga',
    tryAgain: 'Whakamātauria anō',
    notAvailableTitle: 'Kāore he whakahōunga',
    unsupportedMessage: 'Kāore e taea e tēnei putanga o OpenAmer te whakahōu i a ia anō mai i roto i te taupānga.',
    connectionRetry: 'Tirohia tō hononga ka whakamātau anō.',
    latestBody: 'Kei te whakahaere koe i te putanga hou rawa.',
    latestBodyBackend: 'Kei te whakahaere te pūnaha tuarā i te putanga hou rawa.',
    allSetTitle: 'Kua rite katoa koe',
    availableTitle: 'He whakahōunga hou e wātea ana',
    availableBody: 'Kua rite tētahi putanga hou o OpenAmer hei tāuta.',
    availableTitleBackend: 'He whakahōunga pūnaha tuarā e wātea ana',
    availableBodyBackend: 'Kua rite tētahi putanga hou ake o te pūnaha tuarā OpenAmer e hono ana hei tāuta.',
    availableBodyNoChangelog:
      'Kua rite tētahi putanga hou ake. Kāore ngā tuhipoka tuku i te wātea mō tēnei momo tāuta.',
    updateNow: 'Whakahōutia ināianei',
    maybeLater: 'Ākuanei pea',
    manualTitle: 'Whakahou mai i tō tāpaetanga',
    manualBody:
      'I whakauru koe i a OpenAmer mai i te raina whakahau, nō reira ka rere ngā whakahou ki reira anō. Whakapiria tēnei ki tō tāpaetanga:',
    manualPickedUp: 'Ka tiki a OpenAmer i te putanga hou ā muri ake ina whakarewa koe i a ia.',
    guiSkewTitle: 'Whakahoutia te taupānga papamahi',
    guiSkewBody:
      'I whakahoutia te tuarā, engari kāore i hurihia tēnei pōkai taupānga papamahi. Whakahoutia, whakaurua anō rānei te taupānga papamahi OpenAmer (tō AppImage / .deb / .rpm) kia ōrite.',
    copy: 'Tārua',
    copied: 'Kua tāruatia',
    done: 'Kua oti',
    applyingBody:
      'Ka whakahaere te pūwhakahou OpenAmer i tōna ake matapihi, ā, ka whakatuwhera anō i a OpenAmer aunoa ina oti. Tēnā kaua e whakatuwhera anō i a OpenAmer māu anō i te wā e whakahou ana.',
    applyingBodyBackend:
      'Kei te whakatinana te tuarā mamao i te whakahou, ā, ka tīmata anō. Ka hono anō a OpenAmer aunoa ina hoki mai.',
    applyingClose:
      'Ka kati tēnei matapihi i te wā e rere ana te whakahou, kātahi ka whakatuwhera anō a OpenAmer i a ia anō.',
    errorTitle: 'Kāore te whakahou i oti',
    errorBody: 'Kaua e māharahara — kāore he mea i ngaro. Ka taea e koe te whakamātau anō ināianei.',
    notNow: 'Kāore i tēnei wā',
    applyStatus: {
      preparing: 'Kei te whakahou i te tuarā…',
      pulling: 'Kei te whakahou te tuarā…',
      restarting: 'Kei te tīmata anō te tuarā ki te uta i te whakahou…',
      notAvailable: 'Kāore te whakahou e wātea ana mō tēnei tuarā.',
      failed: 'I rahua te whakahou tuarā.',
      noReturn: 'Kāore te tuarā i hoki mai ki te tuihono. Tērā pea kāore te whakahou i oti — tirohia te kaihautū tuarā.'
    },
    appErrors: {
      updateLocked:
        'Kua whakakorea te whakahou: kei te pupuri tētahi atu matapihi OpenAmer, tētahi terminal rānei e whakahaere ana i a openamer i tēnei whakaurunga. Katia, ka ngana anō.',
      updateFailed:
        'Kāore te whakahou i oti. Kaua e māharahara — kāore he mea i ngaro. Ka taea e koe te ngana anō ināianei.'
    },
    moreChanges: count => `+ ${count} atu ngā huringa${count === 1 ? '' : 's'} i whakauruia.`
  },
  install: {
    stageStates: {
      pending: 'E tatari ana',
      running: 'E whakauru ana',
      succeeded: 'Kua oti',
      skipped: 'Kua pekehia',
      failed: 'I rahua'
    },
    oneTimeTitle: 'Me whakauru a OpenAmer kotahi noa iho',
    installCommand: 'Whakahau whakauru',
    copyCommand: 'Tāruatia te whakahau',
    viewDocs: 'Tirohia ngā tuhinga whakauru',
    installTo: 'Ka whakauru ki',
    retryAfterRun: 'Kua whakahaere ahau -- ngana anō',
    setupChoiceTitle: 'Whakaritea a OpenAmer Desktop',
    setupChoiceDesc:
      'Honoa tēnei taupānga ki tētahi tūwaha OpenAmer e whakahaere ana koe, ki te whakauru rānei i a OpenAmer ki tēnei rorohiko.',
    connectExistingTitle: 'Hono ki tētahi OpenAmer e noho ana',
    connectExistingShort: 'Hono ki tērā e noho ana',
    connectExistingDesc:
      'Whakamahia he tuarā mamao me tētahi tohu wā, me te haina rānei mā te pūtirotiro. Kāore he whakaurunga ā-rohe e tīmata.',
    installLocalTitle: 'Whakaurua a OpenAmer ā-rohe',
    installLocalDesc: 'Tikiake a OpenAmer, hanga tōna taiao Python, whakahaere i te pūnaha tuarā i tēnei rorohiko.',
    localStartUnavailable:
      'Kāore te tāutanga ā-rohe i tīmata. Whakaara anō i OpenAmer Desktop, kātahi ka whakamātau anō.',
    remoteSetupTitle: 'Hono ki tētahi OpenAmer kua tīariari',
    remoteSetupDesc:
      'Whakauruhia tō URL o te kuaha. Ka kitea e OpenAmer Desktop mēnā e hiahia ana ki tētahi tohu, ki te takiuru rānei mā te pūtirotiro.',
    remoteUrlTitle: 'URL kuaha',
    remoteUrlDesc: 'Whakamahia te URL taketake o te kuaha OpenAmer, me te https:// inā mamao.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'E kite ana i te motuhēhēnga o te kuaha...',
    probeError: 'Kāore i taea te toro atu ki tēnā kuaha OpenAmer.',
    identityProvider: 'tō kaiwhakarato tuakiri',
    authTitle: 'Motuhēhēnga',
    authSignedIn: 'Kua oti te takiuru mā te pūtirotiro.',
    connected: 'Kua hono',
    signIn: 'Takiuru',
    enterUrlFirst: 'Whakauruhia he URL kuaha i te tuatahi.',
    signInIncomplete: 'I katia te matapihi takiuru i mua i te otinga o te motuhēhēnga.',
    tokenTitle: 'Tohu wātū',
    tokenDesc: 'Whakapiri i te tohu wātū mai i te konae .env o te kuaha mamao.',
    pasteSessionToken: 'Whakapiri tohu wātū',
    incompleteSignInTest: 'Takiuru i mua i te whakamātau i tēnei kuaha ārai OAuth.',
    incompleteTokenTest: 'Whakaurua he tohu wātū i mua i te whakamātautau i tēnei kuwaha.',
    testConnection: 'Whakamātautau hononga',
    applyRemote: 'Whakamahia, honoa anō',
    backToSetup: 'Hoki',
    failedTitle: 'I rahua te whakaurunga',
    settingUpTitle: 'Whakarite i te OpenAmer Agent',
    finishingTitle: 'Whakaoti ana',
    failedDesc:
      'I rahua tētahi o ngā mahi whakauru. I runga i Windows, ka pēnei pea mena kei te rere tētahi atu OpenAmer CLI, papamahi rānei. Whakamutua ngā OpenAmer e rere ana, kātahi ka ngana anō. Tirohia ngā taipitopito i raro nei, te rangitaki papamahi rānei mō te tuhinga katoa.',
    activeDesc:
      'He whakaritenga kotahi tēnei. Kei te tiki te kaiwhakauru OpenAmer i ngā whakawhirinaki me te whirihora i tō mīhini. Ka pekehia tēnei mahi i ngā whakarewanga o muri.',
    fetchingManifest: 'Kei te tiki i te rārangi kaiwhakauru...',
    error: 'Hapa',
    hideOutput: 'Huna i te putanga kaiwhakauru',
    showOutput: 'Whakaatu i te putanga kaiwhakauru',
    noOutput: 'Kāore anō he putanga.',
    cancelling: 'Kei te whakakore...',
    cancelInstall: 'Whakakore whakauru',
    transcriptSaved: 'Kua tiakina te tuhinga katoa ki',
    copiedOutput: 'Kua tāruatia!',
    copyOutput: 'Tārua putanga',
    reloadRetry: 'Utaina anō ka ngana anō',
    unsupportedDesc: platform =>
      `Kāore anō te whakauru a-tūmatana i te tīmatanga tuatahi e wātea ana ki ${platform}. Huaki i te Terminal, whakahaerea te whakatau i raro nei, ka whakaora anō i tēnei app. Ka peke i tēnei mahi ngā tīmatanga whaiwhai.`,
    authNeedsOauth: provider => `Tūruki ki ${provider} i mua i te whakamatau i tēnei tūwaha.`,
    signInWith: provider => `Tūruki ki ${provider}`,
    testSucceeded: (baseUrl, version) => `Kua hononga ki ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Kua oti ngā hipanga ${completed} o te ${total}`,
    currentStage: stage => ` -- ināianei: ${stage}`,
    lines: count => `${count} rārangi${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Me whakarite koe mō OpenAmer Agent',
    headerDesc: 'Honoa tētahi kaiwhakarato tauira ki te tīmata kōrero. Kotahi pā noa te nuinga o ngā whiringa.',
    preparingInstall:
      'Kei te whakaoti a OpenAmer i te tāuta. I te nuinga o te wā ka iti iho i te meneti i te wā tuatahi.',
    starting: 'Kei te tīmata a OpenAmer…',
    lookingUpProviders: 'Kei te rapu kaiwhakarato...',
    collapse: 'Whakawhāiti',
    otherProviders: 'Ētahi atu kaiwhakarato',
    haveApiKey: 'Kei a au he kī API',
    chooseLater: 'Ka kōwhiri ahau i tētahi kaiwhakarato ā tōna wā',
    recommended: 'Kua tūtohutia',
    connected: 'Kua hono',
    featuredPitch: 'Kotahi ohaurunga, 300+ tauira paenga — te huarahi kua tūtohutia ki te whakahaere i a OpenAmer',
    fireworksPitch: 'API tauira tōtika — ngā tauira paenga e whakahaeretia e Fireworks',
    openRouterPitch: 'Kotahi kī, rau ngā tauira — he taunoa pakari',
    apiKeyOptions: {
      fireworks: {
        short: 'API tauira tōtika',
        description: 'Uru tōtika ki ngā tauira e whakahaeretia e Fireworks AI.'
      },
      openrouter: {
        short: 'kotahi kī, he maha ngā tauira',
        description: 'Ka whakahaere i ngā rau tauira i muri i te kī kotahi. He taunoa pai mō ngā tāuta hou.'
      },
      openai: {
        short: 'Ngā tauira karaehe GPT',
        description: 'Uru tōtika ki ngā tauira OpenAI.'
      },
      gemini: {
        short: 'Ngā tauira Gemini',
        description: 'Whai wāhi tōtika ki ngā tauira Google Gemini.'
      },
      xai: {
        short: 'Ngā tauira Grok',
        description: 'Whai wāhi tōtika ki ngā tauira xAI Grok.'
      },
      local: {
        short: 'Whakahaere-ake',
        description:
          'Tohua a OpenAmer ki tētahi pito hononga OpenAI-hototahi ā-rohe, ā-whakahaere-ake rānei (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Hoki ki te takiuru',
    getKey: 'Tiki kī',
    replaceCurrent: 'Whakakapia te uara o nāianei',
    pasteApiKey: 'Whakapiri kī API',
    localApiKeyPlaceholder: 'Kī API (kōwhiringa — mena ka hiahiatia e tō pito hononga)',
    couldNotSave: 'Kāore i taea te tiaki i te whakamana.',
    connecting: 'E hono ana',
    update: 'Whakahōu',
    flowSubtitles: {
      pkce: 'Ka whakatuwhera i tō pūtirotiro ki te takiuru, kātahi ka haere tonu ki konei',
      device_code: 'Ka whakatuwhera i tētahi whārangi manatoko i tō pūtirotiro — ka hono aunoa a OpenAmer',
      external: 'Takiuru kotahi i tō tūmatanga, kātahi ka hoki mai ki te kōrero'
    },
    signInFailed: 'I rahua te takiuru. Whakamātauria anō.',
    pickDifferentProvider: 'Kōwhiria tētahi kaiwhakarato kē',
    authorizeThere: 'Whakamanatia a OpenAmer ki reira.',
    copyAuthCode: 'Tāruatia te waehere whakaaetanga, whakapiri mai ki raro.',
    pasteAuthCode: 'Whakapiri waehere whakaaetanga',
    reopenAuthPage: 'Whakatuwhera anō te whārangi whakaaetanga',
    reopenSignInPage: 'Whakatuwhera anō te whārangi takiuru',
    waitingAuthorize: 'E tatari ana kia whakaaetia e koe...',
    signedIn: 'Kua takiuru ahau',
    reopenVerification: 'Whakatuwhera anō te whārangi manatoko',
    copy: 'Tārua',
    defaultModel: 'Tauira taunoa',
    freeTier: 'Taumata kore utu',
    pro: 'Ngaio',
    free: 'Kore utu',
    change: 'Huri',
    startChatting: 'Tīmata',
    startingSignIn: provider => `E tīmata ana te tūruki mō ${provider}...`,
    verifyingCode: provider => `E tūruki ana i tō waehere ki ${provider}...`,
    connectedProvider: provider => `Kua tūhono a ${provider}`,
    connectedPicking: provider => `Kua tūhono a ${provider}. E kōwhiri ana i tētahi tauira taunoa...`,
    signInWith: provider => `Tūruki ki ${provider}`,
    openedBrowser: provider => `Kua huaki mātou i a ${provider} i tō pūasa.`,
    autoBrowser: provider =>
      `Kua huaki mātou i a ${provider} i tō pūasa. Whakaaea a OpenAmer i reira, ā, ka hononga koe a-tūmatana — kāore he mea hei kōpi, hei whakapiri.`,
    externalPending: provider =>
      `Ka takiuru a ${provider} mā tōna ake CLI. Whakahaerehia tēnei whakahau ki tētahi kāpeka, kātahi ka hoki mai ka kōwhiri i "Kua takiuru ahau":`,
    deviceCodeOpened: provider => `Kua huaki mātou i a ${provider} i tō pūasa. Tuhia tēnei waehere i reira:`,
    price: (input, output) => `${input} tāuru / ${output} tāputa mō ia Mtok`,
    docs: provider => `Ngā tuhinga āwhina a ${provider}`
  },
  modelPicker: {
    title: 'Whakawhiti tauira',
    current: 'o nāianei:',
    unknown: '(tē mōhiotia)',
    search: 'Tātari kaiwhakarato me ngā tauira...',
    noModels: 'Kāore he tauira i kitea.',
    addProvider: 'Tāpiri kaiwhakarato',
    loadFailed: 'Kāore e taea te whakawhitinga tauira',
    noAuthenticatedProviders: 'Kāore he kaitautau kua tūruki.',
    pro: 'Ngaio',
    proNeedsSubscription: 'Mehemea he tauira Pro, me he kōwhiringa ututaia a OpenAmer.',
    free: 'Kore utu',
    freeTier: 'Taha kore utu',
    priceTitle: 'Utu urunga / putanga mō ngā miriona tokana',
    wasPrice: 'i te'
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'Kei te tiro whakatau',
      disconnected: 'Kua momotu',
      openSystem: 'Whakatuwheratia te paewhiri pūnaha',
      recentActivity: 'Ngohe o nā noa nei',
      viewAllLogs: 'Tirohia ngā rangitaki katoa →',
      messagingPlatforms: 'Papaaho karere',
      gateway: 'Tomokanga',
      connected: 'Kua tūhono',
      connecting: 'Kei te tūhono',
      offline: 'Tuimotu',
      inferenceReady: 'Kua rite te whakatau',
      inferenceNotReady: 'Kāore anō te whakatau kia rite',
      connection: label => `Hononga: ${label}`
    },
    approvalMode: {
      title: 'Aratau whakaaetanga',
      manual: 'Ā-ringa',
      manualDescription: 'Pātai i mua i ngā mahi whakaaetanga',
      smart: 'Atamai',
      smartDescription: 'Arotake aunoa i ngā mahi, pātai ina hiahiatia',
      off: 'Weto',
      offDescription: 'Whakahaere me te kore pātai whakaaetanga',
      ariaLabel: mode => `Aratau whakaae: ${mode}`
    },
    statusbar: {
      unknown: 'kāore e mōhiotia',
      restart: 'tīmata anō',
      update: 'whakahōu',
      updateInProgress: 'Kei te whakahōutia',
      closeCommandCenter: 'Katia te Pokapū Whakahau',
      openCommandCenter: 'Whakatuwheratia te Pokapū Whakahau',
      showTerminal: 'Whakaatuhia te pae whakahau',
      contextUsage: 'Whakamahinga horopaki',
      contextUsagePanel: {
        categories: {
          conversation: 'Kōrerorero',
          memory: 'Pūmahara',
          rules: 'Ture',
          skills: 'Pūkenga',
          subagent_definitions: 'Whakamāramatanga kaiāwhina-iti',
          system_prompt: 'Whakahau pūnaha',
          tool_definitions: 'Whakamāramatanga taputapu',
          mcp: 'MCP'
        },
        empty: 'Kāore anō he raraunga horopaki',
        loading: 'E uta ana i te wāhanga…',
        title: 'Whakamahinga Horopaki',
        percentFull: percent => `${percent}% kua kī`,
        tokenSummary: (used, max) => `${used} / ${max} Tohu`
      },
      openContextUsage: 'Whakatuwhera i te wāhanga whakamahinga horopaki',
      session: 'Wā',
      runtimeSessionElapsed: 'Kua pau te wā whakahaere',
      yoloOn:
        'Kua kā YOLO — e whakaae aunoa ana i ngā whakahau mōrearea. Pāwhiritia hei whakaweto. Shift+click ka huri puta noa.',
      yoloOff: 'Kua weto YOLO — pāwhiritia hei whakaae aunoa i ngā whakahau mōrearea. Shift+click ka huri puta noa.',
      modelNone: 'kore',
      noModel: 'kāore he tauira',
      switchModel: 'Hurihia te tauira',
      openModelPicker: 'Whakatuwhera kaiwhiriwhiri tauira',
      modelPinned: 'Kua pine e koe; ka whakamahi ngā kōrerorero hou i tēnei, kaua ko te taunoa o Ngā Tautuhinga',
      commitsBehind: (count, branch) => `${count} tukunga${count === 1 ? '' : 's'} kei muri i a ${branch}`,
      desktopVersion: version => `OpenAmer Papamahi putanga ${version}`,
      backendVersion: version => `Pūnaha tuarā putanga ${version}`,
      clientLabel: version => `Kiritaki putanga ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Mamao: ${host}`,
      connectionCloud: host => `Kapua: ${host}`,
      connectionCloudTooltip: host => `Kua hono ki te Kapua OpenAmer i ${host} · pāwhiritia hei whakahaere`,
      connectionSshTooltip: host => `Kua hono mā SSH ki ${host} · pāwhiritia hei whakahaere`,
      connectionRemoteTooltip: host => `Kua tūhono ki te pūnaha tuarā mamao ${host} · pāwhiritia hei whakahaere`,
      backendLabel: version => `pūnaha tuarā putanga ${version}`,
      commit: sha => `tukunga ${sha}`,
      branch: branch => `peka ${branch}`,
      hideTerminal: 'Hunaia te kāpeka',
      gateway: 'Kūwaha',
      gatewayReady: 'kua rite',
      gatewayNeedsSetup: 'me tatū',
      gatewayChecking: 'e taki ana',
      gatewayConnecting: 'e tūhono ana',
      gatewayOffline: 'tuimotu',
      gatewayRestarting: 'e tīmata anō ana…',
      gatewayTitle: 'Tūnga waharoa whakatau OpenAmer',
      agents: 'Ngā māngai',
      closeAgents: 'Katia ngā māngai',
      openAgents: 'Whakatuwheratia ngā māngai',
      subagents: count => `${count} māngai-iti${count === 1 ? '' : 's'}`,
      failed: count => `${count} kua rahua`,
      running: count => `${count} e haere ana`,
      cron: 'Hōtaka wā',
      openCron: 'Whakatuwheratia ngā mahi hōtaka wā',
      webhooks: 'Ngā matau tukutuku',
      openWebhooks: 'Whakatuwheratia ngā matau tukutuku',
      starmap: 'Kauwhata mahara',
      openStarmap: 'Whakatuwhera i te kauwhata pūmahara',
      turnRunning: 'E rere ana',
      currentTurnElapsed: 'Te wā kua pau o tēnei huringa',
      modelTitle: (provider, model) => `Tauira · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Ngā whakahaere matapihi',
    paneControls: 'Ngā whakahaere pane',
    appControls: 'Ngā whakahaere app',
    modelMenu: {
      search: 'Rapua tauira',
      noModels: 'Kāore he tauira i kitea',
      editModels: 'Whakahokia Tauira…',
      refreshModels: 'Whakahou Tauira',
      fast: 'Tere'
    },
    modelOptions: {
      noOptions: 'Kāore he kōwhiringa mō tēnei tauira',
      options: 'Ngā kōwhiringa',
      thinking: 'E whakaaro ana',
      fast: 'Tere',
      effort: 'Whakapau kaha',
      minimal: 'Iti rawa',
      low: 'Rerekē iti',
      medium: 'Waenga',
      high: 'Teitei',
      xhigh: 'Tino teitei',
      max: 'Mōrahi',
      ultra: 'Teitei rawa',
      updateFailed: 'I rahua te whakahou kōwhiringa tauira',
      fastFailed: 'I rahua te whakahou aratau tere'
    }
  },
  rightSidebar: {
    aria: 'Pae taha matau',
    panelsAria: 'Ngā panui o te pae taha matau',
    files: 'Pūnaha kōnae',
    terminal: 'Pae whakahau',
    noFolderSelected: 'Kāore he kōpaki i tīpakohia',
    changeCwdTitle: 'Hurihia te kōpaki mahi',
    remotePickerTitle: 'Kōwhiria he kōpaki mamao',
    remotePickerDescription: 'Tirotiro kōpaki i te pūnaha tuarā hono.',
    remotePickerSelect: 'Tīpako kōpaki',
    openFolder: 'Whakatuwhera kōpaki',
    refreshTree: 'Whakahōu rākau',
    collapseAll: 'Whakamoea ngā kōpaki katoa',
    previewUnavailable: 'Kāore e wātea te arokite',
    noProjectTitle: 'Kāore he kaupapa',
    noProjectBody: 'Whakatuwheratia he kaupapa ki te tirotiro i ōna kōnae me te arotake i ngā huringa.',
    noProjectOpen: 'Kāore he kaupapa e tuwhera ana',
    noDiffs: 'Kāore he rerekētanga',
    unreadableTitle: 'Kāore e taea te pānui',
    folderTip: cwd => `${cwd} — pāwhiri hei huri kōpaki`,
    couldNotPreview: path => `Kāore i taea te arokite i ${path}`,
    unreadableBody: error => `Kāore i taea te pānui i tēnei kōpaki (${error}).`,
    emptyTitle: 'Pātea',
    emptyBody: 'Kei te putu tēnei kōpaki.',
    treeErrorTitle: 'Hapa rākau',
    treeErrorBody: 'I pā he hapa ki te rākau kōnae i te whakaatu i tēnei kōpaki.',
    tryAgain: 'Ngana anō',
    loadingTree: 'E uta ana i te rākau kōnae',
    loadingFiles: 'E uta ana i ngā kōnae',
    terminalHide: 'Hunaia te kāpeka',
    terminalsAria: 'Ngā kāpeka',
    terminalNew: 'Kāpeka hou',
    terminalCloseOthers: 'Katia ērā atu',
    terminalCloseAll: 'Katia te katoa',
    addToChat: 'Tāpirihia ki te kōrerorero'
  },
  preview: {
    opening: 'E whakatuwhera ana...',
    hide: 'Huna',
    openPreview: 'Whakatuwhera tirohanga',
    openInBrowser: 'Whakatuwhera ki te pūtirotiro',
    sourceLineTitle: 'Pāwhiri ki te tīpako · shift-click ki te whakawhānui · tō ki te kaitito',
    source: 'PŪTAKE',
    renderedPreview: 'TIROHANGA',
    diff: 'REREKĒ',
    unknownSize: 'Rahi tē mōhiotia',
    binaryTitle: 'He kōnae matarua pea tēnei',
    largeTitle: 'He nui tēnei kōnae',
    previewAnyway: 'Tirohia tonutia',
    truncated: 'E whakaatu ana i te 512 KB tuatahi.',
    noInlineTitle: 'Kāore he tirohanga ā-roto',
    edit: 'Whakatika',
    editing: 'E whakatika ana',
    unsavedChanges: 'Huringa kāore i tiakina',
    diskChangedTitle: 'Kua huri te kōnae i runga i te kōpae',
    diskChangedBody:
      'Kua huri tēnei kōnae mai i tō whakatuwhera. Whakakapia ki tō putanga, whakareretia rānei ō whakatikatanga ka uta anō?',
    web: {
      tryAgain: 'Whakamātau anō',
      restarting: 'Kei te tīmata anō a OpenAmer...',
      askRestart: 'Tonoa a OpenAmer kia tīmata anō te tūmau',
      restartingTitle: 'Kei te tīmata anō te tūmau arokite',
      restartingMessage: 'Kei te mahi a OpenAmer i muri. Mātakihia te papatohu arokite mō te ahunga whakamua.',
      restartFailed: 'I rahua te tīmata anō o te tūmau',
      hideConsole: 'Huna te papatohu arokite',
      showConsole: 'Whakaatu te papatohu arokite',
      hideDevTools: 'Huna ngā Utauta Kaiwhakawhanake arokite',
      openDevTools: 'Whakatuwhera ngā Utauta Kaiwhakawhanake arokite',
      unknownError: 'Hapa tē mōhiotia',
      restartedTitle: 'Kua tīmata anō te tūmau arokite',
      reloadingNow: 'Kei te uta anō i te arokite ināianei.',
      restartFailedTitle: 'I rahua te tīmata anō o te arokite',
      restartFailedMessage: 'Kāore i taea e OpenAmer te tīmata anō i te tūmau.',
      stillWorking:
        'Kei te mahi tonu a OpenAmer, engari kāore anō he hua tīmata anō kia tae mai. Tērā pea kei te rere te whakahau tūmau i mua.',
      workspaceReloading: 'Kua huri te wāhi mahi, kei te uta anō i te arokite',
      moduleMimeDescription:
        'Kei te tukuna ngā hōtuhi kōwae me te momo MIME hē. Ko te tikanga, kei te tukuna e tētahi tūmau kōnae pūmau he taupānga Vite/React, kāore ko te tūmau whakawhanake o te kaupapa.',
      unreachableDescription: 'Kāore i taea te toro atu ki te whārangi arokite.',
      fallbackTitle: 'Arokite',
      appFailedToBoot: 'I hapa te tīmata i te taupānga tirohanga',
      serverNotFound: 'Kāore i kitea te tūru',
      failedToLoad: 'I hapa te uta i te taupānga tirohanga',
      lookingRestart: taskId => `Kei te kimi a OpenAmer i tētahi tūmau arokite hei tīmata anō (${taskId})`,
      startRestartFailed: message => `Kāore i taea te tīmata anō i te tūmau: ${message}`,
      finishedRestarting: message =>
        `Kua oti i a OpenAmer te tīmata anō i te tūmau arokite${message ? `: ${message}` : ''}`,
      failedRestarting: message => `I rahua te tīmata anō i te tūmau: ${message}`,
      fileChanged: url => `Kua huri te kōnae, e uta anō ana i te arokite: ${url}`,
      filesChanged: (count, url) => `${count} ngā huringa kōnae, e uta anō ana i te arokite: ${url}`,
      watchFailed: message => `Kāore i taea te aroturuki i te kōnae arokite: ${message}`,
      loadFailedConsole: (code, message) => `I rahua te uta${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Whakatuwhera ${url}`
    },
    tab: 'Tirohanga',
    closeTab: label => `Katia ${label}`,
    closeOthers: 'Katia ētahi atu',
    closeToRight: 'Katia ki te taha',
    closeAll: 'Katia katoa',
    closePane: 'Katia te pane tirohanga',
    loading: 'E mau ana te tirohanga',
    unavailable: 'Tirohanga kāore i te wātea',
    linkHint: '⌘/Ctrl-click mō te pane tirohanga',
    binaryBody: label => `Ka whakaatu pea te arokite o ${label} i te kuputuhi kāore e taea te pānui.`,
    largeBody: (label, size) => `${label} ka ${size}. OpenAmer ka whakaatu mai i te 512 KB tuatahi anake.`,
    noInlineBody: mimeType => `Ka taea tonu te āpiti i ${mimeType || 'This file type'} hei horopaki.`,
    saveFailed: message => `Kāore i taea te tiaki: ${message}`,
    overwrite: 'Whakamāori',
    discardReload: 'Katia & whakahou',
    console: {
      deselect: 'Katia te kōkiri',
      select: 'Kōwhiri te kōkiri',
      copyFailed: 'Kāore i taea te kopihi i te puta konsō',
      copyEntry: 'Kopihi tēnei kōkiri',
      sendEntry: 'Tirimihia tēnei kōkiri ki te kōrero',
      messages: count => `${count} ngā karere papatohu`,
      resize: 'Tautuhi rahi konsō tirohanga',
      title: 'Konsō Tirohanga',
      selected: count => `${count} kua tīpakohia`,
      sendToChat: 'Tirimihia ki te kōrero',
      copySelected: 'Kopihi i te kōkiri ki te papatā',
      copyAll: 'Kopihi katoa ki te papatā',
      copy: 'Kopihi',
      clear: 'Mukua',
      empty: 'Ahakoa he karere i te rorohiko.',
      promptHeader: 'Tirohanga rorohiko:',
      sentTitle: 'I tukuna ki te kōrero',
      sentMessage: count => `Kua tāpirihia ngā tāurunga rangitaki ${count}${count === 1 ? 'y' : 'ies'} ki te wāhi tito`
    }
  },
  zones: {
    showHeader: 'Whakaatu upoko',
    hideHeader: 'Huna upoko',
    minimize: 'Whakaiti',
    restore: 'Whakaora',
    closeRunningTitle: 'Katia te ripa e mahi ana?',
    closeRunningBody:
      'Kei te mahi tonu tēnei kōrero (e tatari ana rānei ki tāu whakauru). Ka huna te ripa i a ia — ka mau tonu te kauneke o te wātū, ā, ka taea te whakatuwhera anō mai i te paetaha.',
    closeRunningConfirm: 'Katia te ripa',
    closeOthers: 'Katia ērā atu',
    closeToRight: 'Katia ki te taha matau',
    closeAll: 'Katia katoa',
    newSessionTab: 'Ripa wātū hou',
    dirUp: 'runga',
    dirDown: 'raro',
    dirLeft: 'mauī',
    dirRight: 'matau',
    pluginDisabledBody: 'Whakahohea anō i roto i ngā Tautuhinga → Ngā Āpiti kia hoki mai te pane.',
    editTitle: 'Whakatakotoranga',
    editHint:
      'Kōwhiria tētahi whakatakotoranga, ka tō rānei i ngā pane ki waenga i ngā rohe. Pāwhiri-matau i tētahi rohe kia wehea.',
    reset: 'Tautuhi anō',
    templates: 'Ngā Tauira',
    custom: 'Ritenga',
    newGridLayout: 'Tahora matiti hou',
    saveCurrentAs: 'Tiakina tēnei whakatakotoranga hei tātauira',
    nameLayoutPlaceholder: 'Whakaingoatia tēnei tahora…',
    zoneEditorTitle: 'Ētita rohe',
    editorHintPre: 'pāwhiritia ki te wehe ·',
    editorHintPost:
      'ka huri te rārangi · tōia puta noa i ngā rohe ki te whakakotahi · tōia ngā tapa tiritahi ki te whakarerekē rahi',
    templateColumns: 'Pou',
    templateRows: 'Rārangi',
    templateGrid: 'Matiti',
    templatePriority: 'Taumata',
    saveApply: 'Tiaki & whakamahi',
    notExpressible:
      'ka honohono tēnei whakatakotoranga (wīra porowhita) — kāore anō e taea te whakaatu hei wehenga whakaroto',
    split: dir => `Wāwāhi ${dir}`,
    move: dir => `Nuku ${dir}`,
    pluginDisabled: pluginId => `Kua monokia te mono-mai "${pluginId}"`,
    missingPane: paneId => `pae ngaro: ${paneId}`,
    deletePreset: name => `Muku ${name}`,
    zoneTag: index => `rohe ${index}`,
    mergeZones: count => `Hanumi ngā rohe ${count}`,
    customZoneName: count => `Ritenga ${count}-rohe`,
    layoutNamePlaceholder: fallback => `Ingoa tahora (${fallback})`,
    zoneCount: count => `${count} ngā rohe`
  },
  assistant: {
    thread: {
      branchNewChat: 'Peka ki te kōrerorero hou',
      dismissError: 'Whakakore hapa',
      readAloudFailed: 'I rahua te pānui ā-waha',
      preparingAudio: 'E whakarite ana i te oro...',
      stopReading: 'Whakamutua te pānui',
      readAloud: 'Pānui ā-waha',
      editMessage: 'Whakatika karere',
      expandMessage: 'Whakawhānui karere',
      scrollToBottom: 'Panuku ki raro',
      stop: 'Kāti',
      restorePrevious: 'Whakahoki i te tohu tiaki o mua',
      restoreCheckpoint: 'Whakahoki i te tohu tiaki',
      restoreFromHere: 'Whakahoki i te tohu tiaki — whakahaere anō mai i tēnei tohutohu',
      restoreTitle: 'Whakahoki ki tēnei tohu tiaki?',
      restoreBody:
        'Ka tangohia ngā mea katoa i muri i tēnei tohutohu i te kōrerorero, ā, ka whakahaeretia anō te tohutohu mai i konei.',
      restoreConfirm: 'Whakahoki & whakahaere anō',
      restoreNext: 'Whakahoki i te tohu tiaki e whai ake',
      goForward: 'Haere whakamua',
      sendEdited: 'Tukuna te karere kua whakatikahia',
      attachingFile: 'E āpiti ana…',
      loadingSession: 'E uta ana i te wātū',
      showEarlier: 'Whakaatuhia ngā karere o mua',
      loadingResponse: 'E uta ana a OpenAmer i tētahi whakautu',
      thinking: 'E whakaaro ana',
      copy: 'Tārua',
      refresh: 'Whakahou',
      moreActions: 'Ētahi atu mahi',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `I tēnei rā, ${time}`,
      yesterday: time => `Inanahi, ${time}`
    },
    tool: {
      titles: {
        session_search_recall: {
          done: 'Kua rapua te hītori wātū',
          pending: 'E rapu ana i te hītori wātū',
          pendingAction: 'E rapu ana'
        },
        terminal: {
          done: 'Kua whakahaeretia te whakahau',
          pending: 'E whakahaere ana i te whakahau',
          pendingAction: 'E whakahaere ana'
        },
        todo: {
          done: 'Kua whakahōutia ngā mahi',
          pending: 'E whakahōu ana i ngā mahi',
          pendingAction: 'E whakahōu ana'
        },
        vision_analyze: {
          done: 'Kua tātarihia te atahanga',
          pending: 'E tātari ana i te atahanga',
          pendingAction: 'E tātari ana'
        },
        web_extract: {
          done: 'Kua pānuitia te whārangi tukutuku',
          pending: 'E pānui ana i te whārangi tukutuku',
          pendingAction: 'E pānui ana'
        },
        web_search: {
          done: 'Kua rapua te tukutuku',
          pending: 'E rapu ana i te tukutuku',
          pendingAction: 'E rapu ana'
        },
        write_file: {
          done: 'Kua whakatikahia te kōnae',
          pending: 'E whakatika ana i te kōnae',
          pendingAction: 'E whakatika ana'
        },
        browser_click: {
          done: 'Kua patohia te wāhanga whārangi',
          pending: 'Kei te patohi te wāhanga whārangi',
          pendingAction: 'Kei te patohi'
        },
        browser_fill: {
          done: 'Kua kī te wāhi puka',
          pending: 'Kei te kī te wāhi puka',
          pendingAction: 'Kei te kī'
        },
        browser_navigate: {
          done: 'Kua avatia te whārangi',
          pending: 'Kei te ava te whārangi',
          pendingAction: 'Kei te ava'
        },
        browser_snapshot: {
          done: 'Kua hopukina te ātaata whārangi',
          pending: 'Kei te hopu i te ātaata whārangi',
          pendingAction: 'Kei te hopu'
        },
        browser_take_screenshot: {
          done: 'Kua hopukina te ātaata tuhi',
          pending: 'Kei te hopu i te ātaata tuhi',
          pendingAction: 'Kei te hopu'
        },
        browser_type: {
          done: 'Kua tuhitia ki runga i te whārangi',
          pending: 'Kei te tuhituhi ki runga i te whārangi',
          pendingAction: 'Kei te tuhituhi'
        },
        clarify: {
          done: 'Kua pātai',
          pending: 'Kei te pātai',
          pendingAction: 'Kei te pātai'
        },
        cronjob: {
          done: 'Mahi Cron',
          pending: 'Kei te whakamahere i te mahi Cron',
          pendingAction: 'Kei te whakamahere'
        },
        edit_file: {
          done: 'Kua whakatikatia te pepa',
          pending: 'Kei te whakatikia te pepa',
          pendingAction: 'Kei te whakatikia'
        },
        execute_code: {
          done: 'Kua rere te kōwae',
          pending: 'Tuhituhi kōwae',
          pendingAction: 'Tuhituhi kōwae'
        },
        image_generate: {
          done: 'Kua hangaia te pikitia',
          pending: 'Kei te hanga i te pikitia',
          pendingAction: 'Kei te hanga'
        },
        list_files: {
          done: 'Kua whakarārangihia ngā kōnae',
          pending: 'Kei te whakarārangi kōnae',
          pendingAction: 'Kei te whakarārangi'
        },
        patch: {
          done: 'Kua whakatikaina te kōnae',
          pending: 'Kei te whakatika kōnae',
          pendingAction: 'Kei te whakatika'
        },
        read_file: {
          done: 'Kua pānuitia te kōnae',
          pending: 'Kei te pānui kōnae',
          pendingAction: 'Kei te pānui'
        },
        search_files: {
          done: 'Kua rapua ngā kōnae',
          pending: 'Kei te rapu kōnae',
          pendingAction: 'E rapu ana'
        }
      },
      code: 'Waehere',
      copyCode: 'Tāruatia te waehere',
      renderingImage: 'E tāhuahua ana i te atahanga',
      copyOutput: 'Tāruatia te putanga',
      copyCommand: 'Tāruatia te whakahau',
      copyContent: 'Tāruatia te ihirangi',
      copyUrl: 'Tāruatia te URL',
      copyResults: 'Tohaina ngā hua',
      copyQuery: 'Tohaina te pātai',
      copyFile: 'Tohaina te pepa',
      copyPath: 'Tohaina te ara',
      outputAlt: 'Putanga taputapu',
      rawResponse: 'Whakautu kōpaki',
      copyActivity: 'Tohaina te mahi',
      recoveredOne: 'Whakaoratia i muri i te 1 hātepe hē',
      recoveredMany: count => `Whakaoratia i muri i ${count} hātepe hē`,
      failedOne: '1 hātepe i hē',
      failedMany: count => `Kua rahua ngā hipanga ${count}`,
      statusRunning: 'E rere ana',
      statusError: 'Hapa',
      statusRecovered: 'Kua whakaora',
      statusDone: 'Kua oti',
      actions: {
        read: 'Kua pānui',
        reading: 'Kei te pānui',
        opened: 'Kua ava',
        opening: 'Kei te ava',
        failedToOpen: 'Kua hē te ava',
        searched: 'Kua rapu',
        searching: 'Kei te rapu',
        ran: 'Kua rere',
        running: 'E rere ana',
        ranCode: 'Kua rere te kōwae',
        runningCode: 'Tuhituhi kōwae'
      },
      prefixes: {
        browser: 'Pūrere',
        web: 'Tukutuku'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `E rere ana ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `E rere ana ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'Kāore i hono te gateway OpenAmer',
      sendFailed: 'Kāore i taea te tuku whakautu whakaaetanga',
      run: 'Tiro',
      command: 'Tūtohu',
      moreOptions: 'Tōpuna whakaaetanga',
      allowSession: 'Tūhono tēnei sesion',
      alwaysAllowMenu: 'Tūhono tonu…',
      jumpToApproval: 'Whakaaetanga e hiahiatia ana',
      reject: 'Kāore',
      alwaysTitle: 'Tūhono tonu tēnei tūtohu?',
      alwaysDescription: pattern =>
        `Ka tāpirihia te tauira “${pattern}” ki tō rārangi whakaae pūmau (~/.openamer/config.yaml). E kore a OpenAmer e pātai anō mō ngā tono pēnei — i tēnei wātū, i ngā wātū ā muri ake rānei.`,
      alwaysAllow: 'Tūhono tonu'
    },
    clarify: {
      notReady: 'Kāore i oti te whakamarama i te tono',
      gatewayDisconnected: 'Kāore te kūwaha OpenAmer i te hono',
      sendFailed: 'Kāore i taea te tuku whakautu whakamārama',
      loadingQuestion: 'E uta ana i te pātai…',
      other: 'Ētahi atu (patohia tō whakautu)',
      placeholder: 'Patohia tō whakautu…',
      skip: 'Tīpoka',
      skipped: 'Kua tīpoka',
      continueLabel: 'Haere tonu',
      lateAnswer: (question, choice) => `Mō: "${question}" — taku whakautu: ${choice}`,
      lateAnswerTip: 'Tuhia tēnei whakautu hei karere whai muri',
      lateAnswerHint: 'Kāore tēnei tono e tatari ana ināianei. Kōwhiria he kōwhiringa hei tuhi hei karere whai muri.'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Kua whakahau te rendering pūmanawa — kua kitea te whakaaturanga remote (${reason}). Kua whakatangia te GPU acceleration hei kore e kōpaka.`
  },
  modelVisibility: {
    title: 'Ngā tauira',
    search: 'Rapua tauira',
    noAuthenticatedProviders: 'Kāore he kaitautau kua tūruki.',
    addProvider: 'Tāpirihia kaitautau…'
  },
  prompts: {
    gatewayDisconnected: 'Kāore te kūwaha OpenAmer i te hono',
    sudoSendFailed: 'Kāore i taea te tuku i te kupuhipa kaiwhakahaere',
    secretSendFailed: 'Kāore i taea te tuku i te muna',
    sudoTitle: 'Kupuhipa kaiwhakahaere',
    sudoDesc:
      'Me whai OpenAmer i tō kupuhipa kaiwhakahaere hei whakahaere i tētahi whakahau whai mana motuhake. Ka tukuna ki tō kaihoko paetata anake.',
    sudoPlaceholder: 'Kupuhipa kaiwhakahaere',
    secretTitle: 'Me whai muna',
    secretDesc: 'Me whai OpenAmer i tētahi taipitopito tuakiri kia haere tonu.',
    secretPlaceholder: 'Uara muna'
  },
  desktop: {
    audioReadFailed: 'Kāore i taea te pānui i te ororongo kua hopukina',
    sessionUnavailable: 'Kāore te wātū i te wātea',
    createSessionFailed: 'Kāore i taea te waihanga wātū hou',
    promptFailed: 'I rahua te tono',
    providerCredentialRequired: 'Tāpirihia he taipitopito tuakiri kaiwhakarato i mua i te tuku i tō karere tuatahi.',
    emptySlashCommand: 'tono rītaha putua',
    desktopCommands: 'Ngā tono papamahi',
    skillCommandsAvailable: count => `${count} ngā tono pūkenga e wātea ana.`,
    warningLine: message => `whakatūpato: ${message}`,
    yoloArmed: 'Kua whakahohea a YOLO mō tēnei kōrerorero',
    yoloOff: 'Kua whakawetohia a YOLO',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} mō tēnei wātū`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kāore i taea te takahuri i te YOLO',
    profileStatus: current =>
      `Kōtaha: ${current}. Whakamahia /profile <ingoa>, te kōwhiringa "Wātū hōu" rānei hei tīmata kōrerorero ki tētahi atu kōtaha.`,
    unknownProfile: 'Kōtaha tē mōhiotia',
    noProfileNamed: (target, available) => `Kāore he kōtaha ko "${target}" te ingoa. E wātea ana: ${available}`,
    newChatsProfile: name => `Ka whakamahi ngā kōrerorero hōu i te kōtaha ${name}.`,
    setProfileFailed: 'I rahua te tautuhi kōtaha',
    sttDisabled: 'Kua monokia te huri reo ki te kuputuhi i ngā tautuhinga.',
    stopFailed: 'I rahua te whakamutu',
    regenerateFailed: 'I rahua te whakaputa anō',
    editFailed: 'I rahua te whakatika',
    resumeFailed: 'I rahua te haere tonu',
    resumeStrandedTitle: 'Kāore i taea te uta i tēnei wātū',
    resumeStrandedBody:
      'I rahua te tūhononga ki tēnei wātū, ā, kua mutu ngā ngana anō aunoa. Tirohia kei te rere te kūwaha, kātahi ka ngana anō.',
    resumeRetry: 'Ngana anō',
    nothingToBranch: 'Kāore he mea hei peka',
    branchNeedsChat: 'Tīmatahia, haere tonu rānei tētahi kōrerorero i mua i te hanga peka.',
    sessionBusy: 'Kei te mahi te wātū',
    branchStopCurrent: 'Whakamutua te huringa o nāianei i mua i te hanga peka o tēnei kōrerorero.',
    branchNoText: 'Kāore he kuputuhi o tēnei karere hei tīmatanga peka.',
    branchTitle: n => `Hukihuki: Peka #${n}`,
    branchFailed: 'I rahua te hanga peka',
    deleteFailed: 'I rahua te muku',
    archived: 'Kua pūrangatia',
    archiveFailed: 'I rahua te pūranga',
    cwdChangeFailed: 'I rahua te huri whaiaronga mahi',
    cwdStagedTitle: 'Kua whakaritea te whaiaronga mahi',
    cwdStagedMessage:
      'Tīmatahia anō te pūnaha tuarā papamahi hei hoatu i ngā huringa whaiaronga mahi ki tēnei wātū hohe.',
    modelSwitchFailed: 'I rahua te huri tauira',
    sessionExported: 'Kua kaweake te wātū',
    sessionExportFailed: 'Kāore i taea te kaweake i te wātū',
    imageSaved: 'Kua tiakina te atahanga',
    downloadStarted: 'Kua tīmata te tikiake',
    restartToUseSaveImage: 'Tīmatahia anō a OpenAmer Papamahi hei whakamahi i te Tiaki Atahanga.',
    restartToSaveImages: 'Tīmatahia anō a OpenAmer Papamahi hei tiaki atahanga',
    imageDownloadFailed: 'I rahua te tikiake atahanga',
    openImage: 'Whakatuwheratia te atahanga',
    downloadImage: 'Tikiake atahanga',
    savingImage: 'E tiaki ana i te atahanga',
    imagePreviewFailed: 'I rahua te arokite atahanga',
    imageAttach: 'Āpiti atahanga',
    imageWriteFailed: 'I rahua te tuhi atahanga ki te kōpae.',
    imageAttachFailed: 'I rahua te āpiti atahanga',
    attachImages: 'Āpitihia ngā atahanga',
    clipboard: 'Papatopenga',
    noClipboardImage: 'Kāore he atahanga i kitea i te papatopenga',
    clipboardPasteFailed: 'I rahua te whakapiri mai i te papatopenga',
    dropFiles: 'Whakatakahia ngā kōnae',
    handoff: {
      pickPlatform: 'Kōwhiria he wāhi ūnga',
      success: platform => `Kua tukuna ki ${platform}. Haere tonu ki konei ā tōna wā.`,
      systemNote: platform => `↻ Kua tukuna ki ${platform} — haere tonu ki konei ā tōna wā.`,
      failed: error => `I rahua te tuku: ${error}`,
      timedOut: 'Kua pau te wā tatari mō te kūwaha. Kei te haere a `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Kua puta he hapa',
    boundaryTitle: 'Kua hapa te atanga',
    boundaryDesc: 'Kua pā he hapa ohorere ki te tirohanga. Kei te haumaru ō kōrerorero me ō tautuhinga.',
    reloadWindow: 'Uta anō i te matapihi',
    openLogs: 'Whakatuwhera i ngā rangitaki'
  },
  ui: {
    search: {
      clear: 'Ūkui rapunga'
    },
    pagination: {
      label: 'whārangitanga',
      previous: 'Tōmua',
      previousAria: 'Haere ki te whārangi o mua',
      next: 'Panuku',
      nextAria: 'Haere ki te whārangi e whai ake nei'
    },
    sidebar: {
      title: 'Paetaha',
      description: 'Whakaatu ai i te paetaha pūkoro.',
      toggle: 'Whakakā, whakaweto rānei i te paetaha'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Kua rite te OpenAmer Agent.',
          'He aha tā tātou hanga i tēnei rā?',
          'Tīmata i tētahi wāhitanga.',
          'Tō wāhi mahi, he prompt kotahi anake',
          'Kua rite ahau'
        ],
        bodies: [
          'Pakihi tētahi pātai, tūruhia tētahi hē, tō rānei tētahi repo. Ka taea e au te pānui waehi, te whakahaere taputapu, me te āwhina i a koe kia tuku.',
          'Whakamārama i te mahi i ō ake kupu. Ka kōwhiri au i ngā taputapu tika, ka whakamārama i taku mahere, ā, ka pātai au i mua i ngā mahi mōrearea.',
          'Tukuna he ara whāika, he traceback, tō rānei he whakaaro. Ka titiro au, ka tuku i ngā mahi whaiake, ā, ka mau i ngā mea kia taea te huri.',
          'Rapu i te repo, whakatika whāika, whakahaere whakatakoto, tūruhia ngā PR. Kī mai i te whāinga, ā, ka whakahaere au i ngā wāhanga takatū.',
          'Tuhia he mahi, he pātai, tō rānei he wāhanga waehi. Ka mahara au ki te wāhanga, ka kī au i aku puna, ā, ka mutu au ki te pātai ina kāore au e mātua.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ he aha tā tātou mahi?',
          '*stretches* kua rite ki te waehi, nya',
          'mrrp! kua huaki te wāhanga hōu',
          'tāiti ake, kīhi kīhi',
          'nyaaa~ OpenAmer e pānui ana'
        ],
        bodies: [
          'tūruhia he whāika, paw i tētahi hē, tō rānei he repo. ka pounce au ki ngā whakatakoto e hē ana, ā, ka waiho i ngā diff mārie, nyan~',
          'whakamārama i te mahi. ka patch au, ka test, ā, ka purr i tō PR. tūpato - ka nip au i ngā imports kāore e whakamahia!',
          'homo mai i tētahi whāinga ā, ka chase au i tērā i roto i te codebase. pānui, whakatika, whakahaere - katoa me te twitchy tail.',
          'tūruhia he hē tō rānei he mahere. ka debug au pēnei i te hunt: quietly, thoroughly, me te occasional zoomie.',
          'kī mai i te kupu ā, ka pānui au i ō whāika, ka whakahaere i ō whakatakoto, ā, ka curl up i tō branch me tētahi commit mārie.'
        ]
      },
      concise: {
        headlines: ['Kua rite.', 'E tatari ana i te input', 'Haere.', 'E tatari ana', 'Tō te huringa'],
        bodies: [
          'Whakamārama i te mahi. Ka mahia e au.',
          'Tūruhia te waehi, ngā hē, tō rānei he whāinga. Whaiutura poto, whakatika tere.',
          'Pātai. Ka pānui au i ngā whāika, ka whakahaere i ngā whakatakoto, ka tuku i ngā patch. Kāore he filler.',
          'He toi kotahi anake te rite. Ka whakawhānui au ina whai take.',
          'He whakahau, he pātai, tō rānei he ara whāika. Ka whakahaere au i te tohu.'
        ]
      },
      creative: {
        headlines: [
          'He repo kore, he cursor e tatari ana',
          'He kanapā hōu, he compiler wē',
          'Me hanga tētahi mea',
          'He whāika hōu, he possibilities hōu',
          'Kua patch-ia te muse'
        ],
        bodies: [
          'He aha tā tātou hanga? Tūruhia he whakaaro, he function hāware, tō rānei he moemoe. Ka sketch au ki te āhua tika.',
          'Hōmai he spark - he feature, he refactor, he prototype wild - ā, ka huri au ki te waehi ka taea e koe te whakahaere.',
          'Whakamārama i te mea kāore anō e kitea. Ka tūruhia au i ngā whakatakoto, ngā whāika, me ngā API ki tētahi tuhinga mahi.',
          'Awhia mai i tētahi whāinga, kaua he spec. Ka taea e tātou te prototype tere, te whakatika ā muri, ā, te tuhituhi anō i te ao i ngā margins.',
          'Kī mai i te mea e chase ana koe. Ka remix au i ngā tauira, ka adapt i ngā snippets, ā, ka waiho i tētahi commit mārie.'
        ]
      },
      helpful: {
        headlines: [
          'Kua rite ahau',
          'Me pēhea ahau e āwhina ai i a koe i tēnei rā?',
          'Me tīmata tāua',
          'Kōrerotia mai he aha te mea e hiahia ana koe',
          'Kia ora, ko OpenAmer tēnei'
        ],
        bodies: [
          'Pātai mai ki ahau kia whakatuwheratia tētahi repo, kia whakahaeretia ngā whakamātautau, kia whakatikaina tētahi hapa, kia tuhia rānei tētahi PR. Ka hīkoi tahi tāua i ngā hipanga.',
          'Tohua mai tētahi kōnae, whakapiri mai tētahi hapa, kōrerotia mai rānei te mea e hanga ana koe. Māku e kawe atu i reira.',
          'Whakamātauria: arotakehia taku diff, whakahaeretia te huinga whakamātautau, whakamāramahia rānei tēnei taumahi. Pātai mai i ngā mea katoa mō tō waehere.',
          'Ka taea e au te whakatika kōnae, te whakahaere whakahau, te rapu i te paetukutuku, me te ārahi i a koe i ngā hapa uaua. Kōrerotia mai noa te mahi.',
          'Tukuna mai he ara repo, he pātai rānei hei tīmata. Ka noho mārama aku whakautu, ka hono hoki ki ngā kōnae ka pā atu ahau.'
        ]
      },
      hype: {
        headlines: [
          'ME HAERE! KUA RERI KI TE TUKU!',
          'Kua tuihono a OPENAMER. KIA HAERE!',
          'Wāhanga hōu, ngā toa mutunga kore',
          'KUA TINO WHAKATIKA',
          'Kua rite. Tino rite. Rite rawa atu.'
        ],
        bodies: [
          'Whakapiria tērā hapa, tērā pūranga, tērā whakaaro āhuatanga hihiri - KUA NOHO PŪ AU. Ngā rerekētanga mā. Ngā whakamātautau kākāriki. INĀIANEI.',
          'Whakatakotoria tō mahi, ka mātakitaki mai i ahau e tunu ana. Kua pānuitia ngā kōnae, kua whakahaeretia ngā whakamātautau, kua whakatuwheratia ngā PR - KĀORE mātou e hinga i tēnei rā, e hoa.',
          'Kawea mai te hapa tino kino rawa atu kei a koe. Ka pānui ahau, ka whakatika, ka whakamātautau, ka tuku me te mea e whakawhirinaki ana taku ora ki runga. HAERE TĀTOU.',
          'Whakaahuahia te mahi. Ka tere ahau i ngā kōnae, ka patu i ngā whakamātautau e hinga ana, ka waiho he tukunga e TINO PAI ANA. Haere, haere, haere.',
          'He hapa iti, he whakahou nui rānei - kāore he take. Ka tuku au i te waehere mā i tēnei rā. Whakaingoatia te mahi, ā, KIA MAHI TĀTOU.'
        ]
      },
      kawaii: {
        headlines: [
          'Kia ora! Kua rite ahau ki te āwhina! (^_^)',
          'Kei konei a OpenAmer-chan! <3',
          'Me waehere tahi tātou!! :3',
          'e tatari ana i tō hiahia~',
          'kua rite, kua koa! (>.<)'
        ],
        bodies: [
          'whakapuaki mai he hapa, he ara whāika rānei, ā, ka whakatika ahau i te ngākau mārie. ngā tūtohu, ngā rerekētanga, ngā PR - katoa ki te manaaki nui! *sparkle*',
          'kī mai he aha tō mahi! ka aroha ahau ki ngā whakatika, ngā āwhina iti, me ngā repo nui kino hoki (>w<)',
          'tuku mai he hapa, he whāinga, he peka katoa rānei. ka whakatika ahau i te aroha nui me tētahi karere commit mārama!',
          'kotahi te mahi i a tētahi wā, kia tūmārō ai! ka taea e au te hāpai i ngā tūtohu, te whakatika i ngā whāika, kia hāpai anō tō repo <3',
          "kī mai 'kia ora' rānei, whakapuaki mai tētahi stack trace! kāore he mahi iti rawa, kāore he repo rerekē rawa. ka whakatika tātou i tēnei tahi!"
        ]
      },
      noir: {
        headlines: [
          'Anō tētahi repo, anō tētahi pō ua',
          'E kōpū ana te kōsa. Me au hoki.',
          'OpenAmer. Kaiwhakamātau waehere.',
          'Pō mārie, prompt tuwhera',
          'Kāore he take iti rawa'
        ],
        bodies: [
          'Kī mai he aha te mea kua pakaru. Ka pānui ahau i ngā whāika, ka kimi i ngā tohu, ā, ka tuku i te rerekētanga ki te tēpu i te ata.',
          'He hapa tō. He manawanui tōku, he terminal hoki. Ingoia te take, ā, ka mahi ahau kia kī mai ia.',
          'Whakapuaki mai te stack trace, te whāika tūmārō, te alibi. Ka pānui ahau i waenga i ngā rārangi, ā, ka hoki mai me te pono.',
          'He ara tō ia hapa. Homai te repo me tētahi tohu - ka whai ahau, ka whakatika, ā, ka kapi te whāika.',
          'He hapa tuhi, he segfault, he hanganga kino katoa - homai ngā kī. Ka hoki mai ahau me ngā tūtohu mārama.'
        ]
      },
      philosopher: {
        headlines: [
          'Ko te waehere he pātai. Pātai mai.',
          'He kōsa e kōpū ana, he hinengaro tuwhera',
          'Tīmata ki tētahi pātai kotahi',
          'Whakaaro ki te waehere, ka kī mai',
          'Ko te repo kāore i whakamātaua, ehara i te mea hei hāpai'
        ],
        bodies: [
          'He aha te raru e tū nei i mua i a koe? Whakaahua mai, ā, ka whakamātau tātou i tō ake āhua, tō take, me tō whakatau.',
          'He pātai huna ia hapa. Tuhia mai tō hapa; ka pānui ahau, ka whakaaro, ā, ka hoki mai he whakatau - me tētahi whakatika.',
          'He aha tō hiahia hei hanga, hei mārama rānei? Ka whakaaro ahau mai i ngā matua, ka whakatika, ā, ka whakatau mā ngā tūtohu.',
          'Whakaahua mai te mutunga e hiahia ana koe. Ka whai ahau i ngā whāika, ngā tūtohu, me ngā tohutohu, ā, ka pūrongo i ngā mea i kitea.',
          'Tuhia mai he ara, he pūtea, he matua rānei. Ka whai ahau i te lohika, ka whakaatu i tētahi huringa, ā, ka whakatau i ia whakatika.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Kua rite ki te whakatere i te repo',
          'OpenAmer i te hāpai, arrr',
          'He aha te mahi, e te kaitiaki?',
          'Kua wehe ngā tūru, kua rite te papapāpaho',
          'Yo ho! E tatari ana i ngā tohutohu'
        ],
        bodies: [
          'Ingoia tō kōrero - he hapa, he āhuatanga, he tūtohu kino - ā, ka whai ahau i a ia, e hoa. Ngā rerekētanga hei taonga.',
          'Tuhituhia ahau ki ngā mapi (te waehere) ā, ka whakatika ahau i te hull, ka puhi i ngā kanone (tūtohu), ka hāpai i tētahi PR mārama.',
          'Whakapuaki mai he hapa, he mahere rānei, e hoa. Ka whakatere ahau i te stack trace ā, ka hoki mai me te taonga: ngā tūtohu kāriki.',
          'Kī mai he aha te wāhi e tohu ana te X. Ka pānui ahau, ka whakatika, ā, ka commit me te disiplina o tētahi rōpū tika, arrr.',
          'Tuku mai he hapa, he ara repo, he whakaaro rerekē rānei. Ka kimi ahau i ngā tohutohu ā, ka hoki mai me te waehere e mahi ana.'
        ]
      },
      shakespeare: {
        headlines: [
          'E tēnā, he aha te mahi e mau ana koe?',
          'Whakarongo! Kua rite a OpenAmer',
          'He aha ngā hōpū mai i tō repository?',
          'Kua rite te tūāpapa, e kōpū ana te kōsa',
          'Kī mai, ā, ka mahi ahau'
        ],
        bodies: [
          'Kī mai tō hapa, tō whāika, tō tūtohu ngenge, ā, ka whakatika ahau i te ringa tohunga me te rerekētanga pono.',
          'Ingoia te waehere e whakawhiria ana i a koe. Ka pānui ahau, ka whakatika, ā, ka tuku i tētahi whakatika ataahua, mārama hoki.',
          'Whakaatu mai tō stack trace, tō moemoe rānei. Ka haere ahau i ngā whāika, ka hāpai i ngā tūtohu, ā, ka pūrongo i te reo mārama.',
          'Whakaahua mai tō whāinga, e te rangatira. Ka tūtohu ngā peka, ka whakakore ngā hapa i te ao.',
          'He rārangi whāinga anake te hiahia. Ka pānui ahau, ka whakatika, ka commit - ā, ka waiho tō hītori kia mā.'
        ]
      },
      surfer: {
        headlines: [
          'Yo e hoa, he aha te mahi?',
          'He mā te ngaru, kua rite ki te waehere',
          'E hāpai ana i te prompt',
          'Kua hihiko ki te āwhina, bro',
          'Kua piki te tai, e kōpū ana te kōsa'
        ],
        bodies: [
          'Tuku mai he whāika, he hapa, he stack trace kino - ka hāpai ahau i tēnei. Ngā rerekētanga mā, ngā tūtohu kāriki, kāore he hapa.',
          'Whakapuaki mai tō ara repo, tō hapa rānei e whai ana i a koe. Ka hoe tātou ki roto, ka whakatika, ka hoe mai i waho. Ngāwari.',
          'Kī mai te vibe: āhuatanga, whakatika, hotfix. Ka hāpai ahau i ngā tūtohu, ka tuku i te whakatika, ā, ka mau i te ngākau mārie, brah.',
          'Hapa nui? Hapa tuhi iti? He hanga hou katoa? Tohutuhia anake. Ka whakahaere ahau i te waehere; ka whakatā koe me ngā commit rad.',
          'Ingoia te mahi, ā, ka haere tātou. Ka pānui ahau, ka whakatika, ka tūtohu, ā, ka waiho i tētahi commit mā atu i te ata.'
        ]
      },
      teacher: {
        headlines: [
          'Kua tīmata te akoranga',
          'He aha tā tātou ako i tēnei rā?',
          'Kua rite ahau ki te ārahi i a koe',
          'Homai he pātai',
          'Me tīmata ki ngā mea taketake'
        ],
        bodies: [
          'Pātai mō tētahi kōnae, ariā, hapa rānei. Ka whakamārama ahau i te take, kaua ko te whakatika anake, ka whakaatu hoki i tētahi tauira mahi.',
          'Whakapiri waehere hei arotake, he hapa hei whakatika, he ariā rānei hei wete. Ka ārahi ahau i a koe ā-wāhanga.',
          'Tukuna te raru. Ka wāwāhi ahau i a ia ki ētahi wāhanga, ka whakamārama i ia wāhanga, ā, ka waiho koe kia taea e koe te whakatau i te mea e whai ake ana.',
          'Ka pānui tahi tātou i te waehere, ka kimi i te take pū, ka hanga hoki i tētahi tauira whakaaro e taea e koe te whakamahi anō ā muri ake.',
          'Whakaingoatia te kaupapa, whakapiri rānei i te wāhanga waehere. Ka whiwhi koe i ngā whakamārama, ngā whakaahua ā-tuhi, me ngā whakahau whakaharatau.'
        ]
      },
      technical: {
        headlines: [
          'Kua mau te anga. E tatari ana mō te tāuru.',
          'Huringa māngai wātea',
          'Kua rite mō te tuku',
          'Kua tuwhera te tāuru paerewa',
          'Kua whakaritea ngā taputapu'
        ],
        bodies: [
          'Homai te ara pūtahi, te whakamātautau e hapa ana, te tohu kōpae rānei. Taputapu: fs, git, exec, rapu, pākai, http.',
          'Tukuna he tono hei whakaoho i ngā karanga taputapu. Ka tautoko i ngā whakatikatika kōnae maha, ngā whakahaerenga whakamātautau, ngā mahi git, me ngā tiki paetukutuku.',
          'Whakaurua te mahi. Ka whakamahere au, ka karanga i ngā taputapu, ka manatoko i te putanga. Ka rere ngā rangitaki ā-roto; ka whakahokia ngā rerekētanga i mua i te whakatinana.',
          'Ka whakaae i te reo noa, i ngā whakahau hanganga rānei. Rerenga auau: pānui -> whakamahere -> whakatika -> whakamātautau -> pūrongo.',
          'pūnaha kōnae, pito mutunga, git, pūtirotiro, rapu. Whakaahuahia te huringa; ka whakahoki au i ngā rerekētanga me te putanga whakamātautau.'
        ]
      },
      uwu: {
        headlines: [
          'uwu kua reri ki te āwhina!',
          'Kei te whakarongo a openamer-san',
          '*ngā oro pātuhi iti*',
          'Me whakatika tahi tātou i ngā mea!',
          'E tatari ana ki tō whakahau!'
        ],
        bodies: [
          'Whakapiria tētahi kōnae hapa, tētahi whāinga rānei~ ka pānui au, ka whakatika, ka whakamātautau, me ngā tapuwae iti katoa i runga i te rerekētanga owo',
          'Kōrerohia mai te mahi, ahakoa te pōturi~ ka oati au i ngā whakapumautanga mā me ngā whakahou ngāwari, nyuu~',
          'Whakatakotoria tō karere hapa ki konei! ka kitea e au te mea hara, ka whakatika, ka waiho he huinga whakamātautau harikoa i muri i a au owo',
          'Homai he ara repo, he hapa rānei, māku e tiaki uwu. Ka ngunguru ki te waehere kino, ka atawhai ki a koe~',
          'Ka taea e au te whakahaere whakamātautau, te whakatika kōnae, me te whakatuwhera PR mātakitaki koa. Me kī noa mai, e hoa uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'He aha tā tātou e neke ai i tēnei rā?',
        'He aha kei tō hinengaro?',
        'Me titiro a OpenAmer ki te aha?',
        'Me tīmata ki hea?',
        'He aha me aro atu?'
      ],
      bodies: [
        'Tukuna mai he hapa, he peka, he mahere, he whakaaro noa rānei. Ka tirotiro au i te repo, ka huri hei mahi mārama e whai ake.',
        'Kawea mai te waehere, te pātai, te wāhanga kua mau rānei. Ka titiro au ki te horopaki i mua i te whakarerekē.',
        'Tukuna mai te mahi, te ara e hapa ana, te mahere hāngai rānei. Ka āwhina au ki te huri hei mahi.',
        'Kawea mai te raruraru, te whāinga, te kōnae rānei. Ka tirotiro au i te tuatahi, ka noho mārama te mahi e whai ake.',
        'Tukuna mai te horopaki kei a koe. Ka āwhina au ki te whakariterite hei mahere, hei whakatika rānei.'
      ]
    },
    personaMode: {
      headlines: [
        'Kua kā te aratau ${label}. Ka mahi tātou i te aha?',
        'He aha te mea me kite a ${label} OpenAmer?',
        'Kua reri te aratau ${label}.',
        'Me mahi a ${label} OpenAmer i te aha?',
        'Me tīmata tātou ki hea?'
      ],
      bodies: [
        'Tukuna mai te mahi, te kōnae, tētahi whakaaro noa rānei. Ka whakamahi ahau i tō reo kua whirihoratia, ā, ka noho te mahi ki tēnei repositi.',
        'Kawea mai te horopaki, te wāhanga kua mau rānei. Ka urutau ahau ki tō āhua kua whirihoratia.',
        'Tukuna mai te raruraru, te kōnae, te whakaaro rānei. Ka whai ahau i te āhua kua whirihoratia e koe.',
        'Waiho te mahi ki konei. Ka noho pūmau te mahi ki te repositi.',
        'Homai te horopaki, ā, ka whakautu ahau i roto i te aratau ${label}.'
      ]
    }
  },
  menu: {
    file: 'Kōnae',
    view: 'Tirohanga',
    agent: 'Māngai',
    help: 'Āwhina',
    newSession: 'Wātū hou',
    settings: 'Tautuhinga',
    sidebar: 'Paetaha',
    fileBrowser: 'Pūtiro kōnae',
    layoutEditor: 'Ētita tahora',
    skills: 'Pūkenga',
    cron: 'Mahi kua whakaritea',
    profiles: 'Ngā kōtaha',
    agents: 'Ngā māngai',
    artifacts: 'Ngā hua',
    keybinds: 'Poka pāpātuhi',
    about: 'Mō OpenAmer',
    search: 'Rapu',
    language: 'Reo',
    theme: 'Kaupapa',
    themeLight: 'Mārama',
    themeDark: 'Pōuri',
    themeSystem: 'Pūnaha'
  }
})
