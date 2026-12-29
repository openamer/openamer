import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ak — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ak = defineLocale({
  common: {
    error: 'Mfomso',
    expand: 'Trɛw',
    failed: 'Ɛnyɛ yie',
    formatJson: 'Hyehyɛ JSON',
    free: 'Kwa',
    loading: 'Ɛreto mu…',
    notSet: 'Wɔnhyehyɛe',
    refresh: 'San hwɛ',
    remove: 'Yi',
    replace: 'Sesa',
    retry: 'San yɛ',
    run: 'Kɔ',
    send: 'Soma',
    set: 'Hyehyɛ',
    skip: 'Twam',
    update: 'Nsesa',
    on: 'So',
    off: 'Dum',
    apply: 'Fa di dwuma',
    back: 'San kɔ',
    save: 'Sie',
    saving: 'Ɛresie…',
    cancel: 'Twa mu',
    change: 'Sesa',
    choose: 'Paw',
    clear: 'Pepa',
    close: 'To mu',
    collapse: 'Bɔ mu',
    confirm: 'Gye tom',
    connect: 'Bɔ',
    connecting: 'Ɛrebɔ',
    continue: 'Toa so',
    copied: 'Wɔakɔpi',
    copy: 'Kɔpi',
    copyFailed: 'Kɔpi antumi',
    delete: 'Yi',
    docs: 'Nkrataa',
    done: 'Ayɛ',
    tryHint: term => `Sɔ “${term}” hwɛ`
  },
  fileMenu: {
    revealFinder: 'Kyerɛ wɔ Finder mu',
    revealExplorer: 'Kyerɛ wɔ File Explorer mu',
    revealFileManager: 'Bue folda a ɛwom',
    revealInSidebar: 'Kyerɛ wɔ filetree mu',
    copyPath: 'Kopii ɛkwan',
    copyRelativePath: 'Kopii relative ɛkwan',
    rename: 'San frɛ…',
    delete: 'Pepa',
    renameTitle: 'San frɛ',
    renameLabel: 'Din foforo',
    deleteBody: 'Wobɛkɔ no akogu Trash mu — wobɛtumi asan aba.',
    pathCopied: 'Wɔakopii ɛkwan',
    deleteTitle: name => `Popa ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop ayɛ krado',
    steps: {
      connectingGateway: 'Ɛrekɔ live desktop gateway',
      loadingSettings: 'Ɛreloa OpenAmer nhyehyɛe',
      loadingSessions: 'Ɛreloa sessions a ɛbaa nnɛ',
      startingDesktopConnection: 'Ɛrefi ase desktop connection',
      startingOpenAmerDesktop: 'Ɛrefi ase OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process agyae.',
      backgroundExitedDuringStartup: 'OpenAmer background process agyae wɔ startup mu.',
      backendStopped: 'Backend agyae',
      desktopBootFailed: 'Desktop boot antumi',
      gatewayConnectionLost: 'Gateway nkitahodi ayera',
      gatewaySignInRequired: 'Gateway nkɔmɔdi hia',
      ipcBridgeUnavailable: 'Desktop IPC bridge nni hɔ.'
    },
    failure: {
      title: 'OpenAmer antumi anhyɛ ase',
      description:
        'Background gateway no amma. Sɔ recovery steps a ɛwɔ ase ha no bi. Biribiara ha nni wo nkɔmmɔbɔ anaa settings.',
      remoteTitle: 'Remote gateway nkɔmɔdi hia',
      remoteDescription:
        'Wo remote gateway session no atwam. San kɔ mu bio na woasan aka ho. Biribiara ha nni wo nkɔmmɔbɔ anaa settings.',
      retry: 'Sɔ bio',
      repairInstall: 'Siesie install',
      useLocalGateway: 'Fa local gateway',
      gatewaySettings: 'Gateway nhyehyɛe',
      back: 'San kɔ',
      openLogs: 'Bue logs',
      repairHint: 'Repair san yɛ installer no na ebetumi agye simma kakra wɔ machine foforo so.',
      signOutAndSignIn: 'Fi mu & san kɔ mu',
      remoteFailureHint: 'Hwɛ gateway URL ne nkɔmɔdi wɔ Gateway nhyehyɛe mu, anaasɛ fa local gateway.',
      hideRecentLogs: 'Sie recent logs',
      showRecentLogs: 'Kyerɛ recent logs',
      signedInTitle: 'Woakɔ mu',
      signedInMessage: 'Ɛresan aka remote gateway ho…',
      signInIncompleteTitle: 'Nkɔmu no anwie',
      signInIncompleteMessage: 'Nkɔmu tokuro no kaa ansa na nokwarehwɛ no awie.',
      signInFailed: 'Nkɔmu no anyɛ yie',
      signInToRemoteGateway: 'Kɔ mu wɔ gateway a ɛwɔ akyiri',
      identityProvider: 'wo nipasu adwuma',
      remoteSignInHint: signInLabel =>
        `Ɛfi akyirikyiri brawsa no dwumadi a wɔakora so no mu, na afei ebue ${signInLabel}. Fa wo mfiri no pon di dwuma na dannan kɔ akyi nhyehyɛe a ɛka ho no so.`,
      signInWithProvider: provider => `Fa ${provider} hyɛn mu`
    },
    desktopBootFailedWithMessage: message => `Dɛsktop no antumi anhyɛ ase: ${message}`
  },
  notifications: {
    region: 'Amanneɛbɔ',
    hide: 'Sie',
    show: 'Kyerɛ',
    clearAll: 'Popa nyinaa',
    dismiss: 'Yi amanneɛbɔ no',
    details: 'Nkyerɛmu',
    copyDetail: 'Kopee nkyerɛmu',
    copyDetailFailed: 'Entumi ankoppi amanneɛbɔ nkyerɛmu',
    backendOutOfDateTitle: 'Backend no yɛ deda',
    backendOutOfDateMessage:
      'Wo OpenAmer backend no yɛ deda sen desktop build yi, na ebetumi anyɛ adwuma yiye. Nwine so ma wɔn nyinaa bɛyɛ pɛ.',
    installMethodUnsupportedTitle: 'Install kwan a wɔmfa nni dwuma',
    updateOpenAmer: 'Nwine OpenAmer so',
    updateReadyTitle: 'Nwine asiesie',
    seeWhatsNew: 'Hwɛ deɛ ɛyɛ foforɔ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT hiahia ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs po API key no (401).',
      gatewayAuthFailed: 'Gateway nokorɛ hwɛ antumi — hwɛ wo API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend no po saa abisade no (405 Method Not Allowed). Bɔ mmɔden san hyɛ OpenAmer Desktop ase.',
      microphonePermission: 'Wɔampene microphone ho kwan.',
      openaiRejectedApiKey: 'OpenAI po API key no.',
      openaiTtsNeedsKey: 'OpenAI TTS hia VOICE_TOOLS_OPENAI_KEY anaa OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI annye API safoa no (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Hyehyɛ speech-to-text ma ɔmfa voice mode.',
      couldNotStartSession: 'Antumi anhyɛ voice session ase.',
      microphoneAccessDenied: 'Wɔampene microphone ho kwan.',
      microphoneConstraintsUnsupported: 'Saa device yi nnye microphone constraints.',
      microphoneFailed: 'Microphone no antumi.',
      microphoneInUse: 'Microphone no, app foforo redi dwuma.',
      microphonePermissionDenied: 'Wɔampene microphone ho kwan.',
      microphoneStartFailed: 'Antumi anhyɛ microphone recording ase.',
      microphoneUnsupported: 'Saa runtime yi nnye microphone recording.',
      noMicrophone: 'Wonnhunu microphone biara.',
      noSpeechDetected: 'Wonnhunu kasa biara.',
      playbackFailed: 'Voice playback no antumi.',
      recordingFailed: 'Voice recording no antumi.',
      transcriptionFailed: 'Voice transcription no antumi.',
      transcriptionUnavailable: 'Nne kyerɛw nni hɔ nnɛ.',
      tryRecordingAgain: 'San sɔ nne.',
      unavailable: 'Nne nni hɔ'
    },
    native: {
      approvalTitle: 'Wohia nkogye',
      approveAction: 'Gye to mu',
      rejectAction: 'Po',
      inputTitle: 'Wohia nsɛm',
      inputBody: 'OpenAmer retwɛn wo mmuae.',
      turnDoneTitle: 'OpenAmer asa.',
      turnDoneBody: 'Mmuae no asi.',
      turnErrorTitle: 'Ntonton no antumi.',
      backgroundDoneTitle: 'Adwuma akyi no asa.',
      backgroundFailedTitle: 'Adwuma akyi no antumi.',
      creditsTitle: 'Kredi'
    },
    more: count => `${count} ka ho ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Nsakrae foforo ${count}${count === 1 ? '' : 's'} wɔ hɔ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredi asa.',
    fallbackMessage: 'Wo akonta kredi asa. Fa kredi ka ho na kɔ so.',
    openBilling: 'Bue billing',
    addCredits: 'Ka kredi ho',
    dismiss: 'Yi fi hɔ',
    titleProvider: provider => `Wo sika a wode di dwuma no asa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sie sidebar',
    showSidebar: 'Kyerɛ nkyɛnku',
    search: 'Hwehwɛ',
    searchTitle: 'Hwehwɛ sessions, hwɛbea, ne nneyɛe',
    swapSidebarSides: 'Sesa nkyɛnku afa',
    swapSidebarSidesTitle: 'Sesa sessions ne file browser afa',
    hideRightSidebar: 'Sie nkyɛnku nifa',
    showRightSidebar: 'Kyerɛ nkyɛnku nifa',
    muteHaptics: 'Dinn haptics',
    unmuteHaptics: 'Bue haptics',
    openSettings: 'Bue nhyehyɛe',
    openStarmap: 'Bue nkae graph',
    openKeybinds: 'Keyboard akwan tiawa',
    layoutEditor: 'Layout sesafo',
    layoutEditorTitle: 'Nhyehyɛe ɔsesafo — ⌘ klik san hyehyɛ nhyehyɛe no',
    minimize: 'Yɛ ketewa',
    maximize: 'Yɛ kɛse',
    closeWindow: 'To mu'
  },
  keybinds: {
    title: 'Keyboard akwan tiawa',
    search: 'Hwehwɛ akwan tiawa…',
    rebind: 'San bind',
    reset: 'San kɔ default',
    resetAll: 'San hyehyɛ nyinaa',
    pressKey: 'Tia key bi…',
    set: 'Hyɛ',
    categories: {
      composer: 'Kyerɛwbea',
      profiles: 'Profail',
      session: 'Nhyiam',
      navigation: 'Akwan',
      view: 'Hwɛ'
    },
    actions: {
      'keybinds.openPanel': 'Bue klaviatɔ kwan tiawa',
      'nav.commandPalette': 'Bue ahyɛde palɛt',
      'nav.commandCenter': 'Bue ahyɛde kɛnta',
      'nav.settings': 'Bue nhyehyɛe',
      'nav.profiles': 'Bue profail',
      'nav.skills': 'Bue nimdeɛ',
      'nav.messaging': 'Bue nkrasɛm',
      'nav.artifacts': 'Bue artifak',
      'nav.cron': 'Bue adwuma a wɔahyehyɛ',
      'nav.agents': 'Bue agyɛnt',
      'session.new': 'Nhyiam fofor',
      'session.newTab': 'Nhyiam fofor tab',
      'session.newWindow': 'Tokuro fofor',
      'session.next': 'Nhyiam a ɛdi hɔ',
      'session.prev': 'Sɛshyen a atwam',
      'session.slot.1': 'Kɔ sɛshyen a ɛbɛn 1 so',
      'session.slot.2': 'Kɔ sɛshyen a ɛbɛn 2 so',
      'session.slot.3': 'Kɔ sɛshyen a ɛbɛn 3 so',
      'session.slot.4': 'Kɔ sɛshyen a ɛbɛn 4 so',
      'session.slot.5': 'Kɔ sɛshyen a ɛbɛn 5 so',
      'session.slot.6': 'Kɔ sɛshyen a ɛbɛn 6 so',
      'session.slot.7': 'Kɔ sɛshyen a ɛbɛn 7 so',
      'session.slot.8': 'Kɔ sɛshyen a ɛbɛn 8 so',
      'session.slot.9': 'Kɔ sɛshyen a ɛbɛn 9 so',
      'session.focusSearch': 'Hwehwɛ sɛshyen',
      'session.togglePin': 'Pini / yi pini sɛshyen a ɛwɔ hɔ',
      'workspace.newWorktree': 'Worktree fofor',
      'composer.focus': 'Composer adwene',
      'composer.modelPicker': 'Bue model picker',
      'composer.voice': 'Hyɛ ase / gyae nne nkɔmmɔ',
      'view.toggleSidebar': 'Sesa sɛshyen sidebar',
      'view.toggleRightSidebar': 'Sesa fael browser',
      'view.toggleReview': 'Sesa review pane',
      'view.showFiles': 'Kyerɛ fael browser',
      'view.showTerminal': 'Dane terminal',
      'view.newTerminal': 'Terminal foforo',
      'view.nextTerminal': 'Terminal a ɛdi so',
      'view.prevTerminal': 'Terminal a ɛdii kan',
      'view.closeTerminal': 'To terminal mu',
      'view.terminalSelection': 'Soma terminal apaw kɔ composer',
      'view.closeTab': 'To tab mu',
      'view.reopenTab': 'Bue tab a woto mu bio',
      'view.flipPanes': 'Sesa sidebar nkyɛn',
      'appearance.toggleMode': 'Dane hann / sum',
      'profile.default': 'Kɔ default profile',
      'profile.switch.1': 'Kɔ profile 1',
      'profile.switch.2': 'Kɔ profile 2',
      'profile.switch.3': 'Kɔ profile 3',
      'profile.switch.4': 'Kɔ profile 4',
      'profile.switch.5': 'Kɔ profile 5',
      'profile.switch.6': 'Kɔ profile 6',
      'profile.switch.7': 'Kɔ profile 7',
      'profile.switch.8': 'Kɔ profile 8',
      'profile.switch.9': 'Kɔ profile 9',
      'profile.switch.10': 'Dane kɔ profae 10',
      'profile.switch.11': 'Dane kɔ profae 11',
      'profile.switch.12': 'Dane kɔ profae 12',
      'profile.switch.13': 'Dane kɔ profae 13',
      'profile.switch.14': 'Dane kɔ profae 14',
      'profile.switch.15': 'Dane kɔ profae 15',
      'profile.switch.16': 'Dane kɔ profae 16',
      'profile.switch.17': 'Dane kɔ profae 17',
      'profile.switch.18': 'Dane kɔ profae 18',
      'profile.next': 'Profae a ɛba',
      'profile.prev': 'Profae a atwam',
      'profile.toggleAll': 'Dane hwɛ profae nyinaa',
      'profile.create': 'Bɔ profae',
      'composer.send': 'Soma nkrasɛm',
      'composer.newline': 'Fa lain foforo',
      'composer.steer': 'Kyerɛ kwan ma ɛrekɔ so',
      'composer.queue': 'Fa nkrasɛm to queue',
      'composer.sendQueued': 'Soma turn a ɛwɔ queue',
      'composer.mention': 'Kyerɛ fail, folda, URL',
      'composer.slash': 'Slash ahyɛde palette',
      'composer.help': 'Mmoa ntɛm',
      'composer.history': 'Sesa popover / abakɔsɛm',
      'composer.cancel': 'Ka popover · gyae nkɔso'
    },
    subtitle: open => `Klik ɔkwantia bi so na sesa ne safoa · ${open} san bue ɔfã yi.`,
    conflictWith: label => `Wɔde abɔ “${label}” nso`
  },
  language: {
    label: 'Kasa',
    description: 'Paw kasa ma desktop interface no.',
    saving: 'Ɛresie kasa…',
    saveError: 'Kasa nsesaeɛ annyɛ yie',
    switchTo: 'Sesa kasa',
    searchPlaceholder: 'Hwehwɛ kasa…',
    noResults: 'Kasa biara nni hɔ'
  },
  settings: {
    closeSettings: 'Ka nhyehyɛe',
    exportConfig: 'Yi config adi',
    importConfig: 'Fa config ba',
    resetToDefaults: 'San kɔ default',
    resetConfirm: 'San nhyehyɛe nyinaa kɔ OpenAmer default?',
    exportFailed: 'Yi adi antumi',
    resetFailed: 'San kɔ default antumi',
    nav: {
      providers: 'Adwumayɛfo',
      providerAccounts: 'Akontaabu',
      providerApiKeys: 'API safoa',
      providerCustomEndpoints: 'Endpoint a wɔapaw',
      gateway: 'Ɔkwan',
      apiKeys: 'Nneɛma & Nsafea',
      keybinds: 'Nsafea tiawa',
      keysTools: 'Nneɛma',
      keysSettings: 'Nhyehyɛe',
      archivedChats: 'Nkɔmmɔ a wɔasie',
      about: 'Fa ho',
      billing: 'Ntua',
      notifications: 'Nkrabea',
      plugins: 'Ohutuo',
      mcp: 'MCP',
      groups: {
        chat: 'Nkɔmmɔ & mmuae',
        connect: 'Akwanya & nsafoa',
        behavior: 'Suban',
        surface: 'Nkitahodi',
        system: 'Nhyehyɛe'
      },
      appearanceViews: {
        display: 'Nhwɛbea',
        language: 'Kasa',
        pet: 'Adamfo',
        theme: 'Asɛmti'
      },
      modelViews: {
        main: 'Nhwɛso titiriw',
        fallback: 'Nhwɛso akyi',
        auxiliary: 'Nhwɛso mmoa',
        subagents: 'Agyefo nketewa',
        moa: 'Agyefo afra'
      }
    },
    plugins: {
      title: 'Plugins a ɛwɔ desktop so',
      blurb:
        'UI extensions a wɔakɔka abɔ mu wɔ app yi mu — a wɔde aka build no ho, anaasɛ wɔagye agu desktop-plugins folda mu (ka nea OpenAmer kyerɛw no ho). Sɛ wɔsɛn disable a, ɛyi plugin firi mu teɛ na ɛtra restart so.',
      openFolder: 'Bue plugins folda',
      rescan: 'Scan bio',
      reveal: 'Kyerɛ wɔ file manager mu',
      enable: 'Bue kwan',
      disable: 'Si kwan',
      failed: 'Antumi',
      empty: 'Desktop plugin biara nni so da.',
      kinds: {
        bundled: 'Wɔaka abom',
        disk: 'Ɛwɔ disk so',
        runtime: 'Runtime'
      },
      count: n => `Wɔde ${n} ahyɛ mu`,
      manage: 'Kae agent plugins'
    },
    notifications: {
      title: 'Amanneɛ',
      intro:
        'Desktop amanneɛ a ɛfiri system mu, a ɛsonkoro fi app mu toast. Eyinom yɛ device-local — kɔmputa biara kora ne nhyehyɛe.',
      enableAll: 'Ma amanneɛ nkɔ so',
      enableAllDesc: 'Switch titiriw. Dɔ no off na amanneɛ biara a ɛwɔ ase ha nyɛ komm.',
      focusedHint: 'Awie kɔkɔbɔ bɛba ara ber a OpenAmer wɔ background.',
      kinds: {
        approval: {
          label: 'Wohia apene so',
          description: 'Command bi retwɛn wo sɛ wopene so anaasɛ wopɔ so.'
        },
        input: {
          label: 'Wohia input',
          description: 'OpenAmer abisa asɛm bi anaasɛ ɔhia password anaa kokoamsɛm.'
        },
        turnDone: {
          label: 'Mmuae ayɛ krado',
          description: 'Turn bi awie ber a OpenAmer wɔ background.'
        },
        turnError: {
          label: 'Turn no ayɛ nkoguo',
          description: 'Turn bi awie wɔ error mu.'
        },
        backgroundDone: {
          label: 'Background adwuma awie',
          description: 'Terminal command a wɔde too background no awie.'
        },
        credits: {
          label: 'Credit kɔkɔbɔ',
          description: 'Kredi ho kwan agyina anaasɛ wɔasan asiesie.'
        }
      },
      test: 'Soma nsɔhwɛ amanneɛbɔ',
      testTitle: 'OpenAmer',
      testBody: 'Amanneɛbɔ reyɛ adwuma.',
      testSent: 'Wɔasoma nsɔhwɛ. Sɛ biribiara nna adi a, hwɛ wo OS amanneɛbɔ ho kwan ne Focus/Do Not Disturb.',
      testUnsupported: 'Saa system yi nnye amanneɛbɔ a ɛfiri system mu.',
      completionSoundTitle: 'Awie Nnyegye',
      completionSoundDesc: 'Ɛbɔ bere a agent turn wie. Paw preset na hwɛ preview wɔ ha.',
      completionSoundPreview: 'Hwɛ kan'
    },
    sections: {
      chat: 'Nkɔmmɔ',
      appearance: 'Nhwɛso',
      workspace: 'Adwumabea',
      safety: 'Ahobammɔ',
      memory: 'Nkae & Asɛm mu',
      voice: 'Nne',
      advanced: 'Atoaso',
      model: 'Modɛl'
    },
    searchPlaceholder: {
      about: 'Fa OpenAmer Desktop Ho',
      config: 'Hwehwɛ nhyehyɛe...',
      gateway: 'Gateway nkitahodi...',
      keys: 'Hwehwɛ API safoa...',
      mcp: 'Hwehwɛ MCP sɛva...',
      sessions: 'Hwehwɛ sɛshɛn a wɔasie...'
    },
    modeOptions: {
      light: {
        label: 'Hann',
        description: 'Desktop ani a ɛyɛ hann'
      },
      dark: {
        label: 'Dunkwa',
        description: 'Adwuma beae a hann mu yɛ dwo'
      },
      system: {
        label: 'Nhyehyɛe',
        description: 'Di OS hwɛbea akyi'
      }
    },
    appearance: {
      title: 'Nhwɛbea',
      intro: 'Ye desktop nko ara so nhwɛbea. Mode di hann so; theme di accent palette ne chat surface styling so.',
      colorMode: 'Kɔla Mode',
      colorModeDesc: 'Paw mode a ɛwɔ hɔ daa, anaa ma OpenAmer ndi wo nhyehyɛe akyi.',
      toolViewTitle: 'Mfidie Frɛ Nnidi',
      toolViewDesc: 'Product sie mfidie payloads a ɛyɛ raw; Technical kyerɛ input/output nyinaa.',
      uiScaleTitle: 'UI Kɛse',
      translucencyTitle: 'Window a wotumi hwɛ mu',
      translucencyDesc: 'Hwɛ wo desktop wɔ window nyinaa mu. macOS ne Windows nko ara.',
      backdropTitle: 'Nkɔmmɔ akyi',
      backdropDesc: 'Statue mfonini a ɛyɛ dwo wɔ nkɔmmɔ akyi.',
      embedsTitle: 'Nneɛma a wɔde hyɛ mu tẽẽ',
      embedsDesc:
        'Nhwɛso a ɛyɛ fɛ fi wɛbsaet a ɛnyɛ wo de so (YouTube, X, …). Bisa kyerɛ beae a wɔde bɛsi ananmu kosi sɛ wo bɛma biara kwan; Bere nyinaa de bɛba ara kwa; Dum gya link ahorow no.',
      embedsAsk: 'Bisa',
      embedsAlways: 'Bere nyinaa',
      embedsOff: 'Dum',
      product: 'Nneɛma',
      productDesc: 'Adeyɛ a ɛyɛ nnipa de a nsɛm tiawa.',
      technical: 'Mfiridwuma',
      technicalDesc: 'Fa tool args/results a wɔannyɛ no ne nsɛm a ɛwɔ ase.',
      themeTitle: 'Kɔla',
      themeDesc: 'Desktop palette nko ara. Wɔde mode a wɔapaw no bɛka ho.',
      installTitle: 'Fi VS Code si',
      installDesc:
        'Fa Marketplace extension id (te sɛ dracula-theme.theme-dracula) hyɛ mu na ɛdane ne kɔla theme no desktop palette.',
      installButton: 'Si',
      installing: 'Ɛresisi…',
      installError: 'Wantumi ansisi theme no.',
      removeTheme: 'Yi theme no',
      importedBadge: 'Wɔatwe aba',
      pet: {
        title: 'Aboa',
        intro:
          'Fa petdex mascot a ɛkɔ so dware app no so na ɛgyina OpenAmer adeyɛ so — tu mmirika bere a nnwuma redi dwuma, di nkonim wɔ nkonimdie mu, di awu wɔ mfomso mu.',
        restartHint:
          'Mmoa hia san hyɛ ase ntɛm — app a ɛredi dwuma no fii ase ansa na wɔde saa adeyɛ yi aba. Fi mu na san bue OpenAmer, na san bra ha.',
        on: 'So',
        off: 'Dum',
        scaleTitle: 'Kɛse',
        scaleDesc: 'Sesa mascot a ɛdware no kɛse. Ɛyɛ adwuma wɔ baabiara ntɛm ara.',
        roamTitle: 'Antɛm',
        roamDesc: 'Ma mmoa no antɛm wɔ tokuro mu no ara bere a ɛnnyɛ hwee.',
        chooseTitle: 'Paw mmoa',
        chooseDesc: 'Sɛ wopaw baako a, ɛde gu so (sɛ ɛho hia) na ɛma ɛyɛ adwuma.',
        searchPlaceholder: 'Hwehwɛ mmoa…',
        unreachable: 'Entumi nnka petdex gallery no. Hwɛ wo intanɛt na san bue saa kratafa yi.',
        installedTag: 'Agu so',
        generatedTag: 'Wɔayɛ',
        deleteBody: 'Eyi popa mmoa no koraa — wontumi nsa ngu so bio.',
        deleteConfirm: 'Popa',
        renameTitle: 'Sesa mmoa din',
        renamePlaceholder: 'Bɔ wo mmoa din',
        renameSave: 'Sie',
        noneAvailable: 'Mmoa biara nni hɔ a wɔbɛso seesei.',
        turnOnFailed: 'Yɛantumi ansɔ aboa no.',
        turnOffFailed: 'Yɛantumi andum aboa no.',
        noMatch: query => `Ofieboa biara ne "${query}" nhyia.`,
        countCapped: (cap, total) => `Ɛrekyerɛ ${cap} wɔ ${total} mu — kyerɛw na tew nea ɛda adi no so.`,
        count: n => `${n} ofieboa${n === 1 ? '' : 's'}.`,
        uninstall: name => `Yi ${name} fi mu`,
        delete: name => `Pepa ${name}`,
        deleteTitle: name => `Pepa ${name}?`,
        rename: name => `Sesa ${name} din`,
        exportPet: name => `Yi ${name} fi adi`,
        adoptFailed: slug => `Wɔantumi amfa ${slug} anni dwuma`,
        uninstallFailed: slug => `Wɔantumi anyi ${slug} amfi afiri no so`,
        renameFailed: slug => `Wɔantumi ansesa ${slug} din`,
        exportFailed: slug => `Wɔantumi anyi ${slug} amfi adi`
      },
      uiScaleDesc: (percent: number) =>
        `Ɛsesa nkyerɛwee ne nneɛma a wɔde di dwuma no kɛse wɔ app no nyinaa mu. Cmd/Ctrl ne +, - ne 0 nso yɛ adwuma. Mprempren: ${percent}%.`,
      embedsReset: (count: number) => `San hyɛ ${count} a wɔama ho kwan ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Wɔakora so ama ${profile} ho nhyehyɛe — emu biara kura n'ankasa hwɛbea.`,
      installPlaceholder: 'ɔtintimfo.ntrɛwmu',
      installed: name => `Wɔde “${name}” ahyɛ mu.`,
      themeDescriptions: {
        cyberpunk: 'Neon green dɔɔ nkuruku — terminal a matrix',
        ember: 'Crimson a ɛbɔ ne bronze — vibe a forge',
        midnight: 'Blue-violet a ɛfiri ɛtɛre mu ne accents a cool',
        mono: 'Grayscale clean — minimal ne focused',
        openamer: 'Neutrals a glass ne accents a OpenAmer blue',
        'openamer-2026': 'Neutral grey, aduru kusuu, pill composer — 2026 standard',
        slate: 'Cool slate blue — developer theme a ɛfie ase',
        'openamer-2027': 'Ɔdɛm mu nsa, obsidian nkra, nsuo nsuo wo ho nsuo — Ɔda mu nsa 2027'
      },
      themeSearchPlaceholder: 'Hwehwɛ wo themes anaa VS Code Marketplace…',
      themeMarketplaceTag: 'Efi VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Version no nni hɔ.',
      updates: 'Nsesa foforɔ',
      checkNow: 'Hwɛ seesei',
      checking: 'Ɛrehwɛ…',
      seeWhatsNew: 'Hwɛ deɛ ɛyɛ foforɔ.',
      updateNow: 'Nsesa seesei',
      releaseNotes: 'Nsesa ho nsɛm.',
      onLatest: 'Wowɔ version a etwa to no so.',
      installing: 'Wɔreinstall nsesa bi seesei.',
      cantUpdate: 'Saa build yi ntumi nsesa ankasa fi app no mu.',
      cantReach: 'Yɛantumi anndu update server no.',
      tapCheck: "Pia 'Hwɛ seesei' kɔhwɛ nsesa.",
      justNowSuffix: '· seesei ara',
      automaticUpdates: 'Nsesa a ɛkɔ so ara',
      automaticUpdatesDesc: 'OpenAmer hwɛ nsesa ankasa wɔ background na ɛka akyerɛ wo bere a bi asiesie.',
      never: 'da',
      justNow: 'seesei ara',
      heading: 'OpenAmer Deskrop',
      version: value => `Nkyerɛase ${value}`,
      updateReady: count => `Nkɔso foforo ayɛ krado (nsakrae ${count}${count === 1 ? '' : 's'} ka ho).`,
      lastChecked: age => `Bere a etwa to a wɔhwɛɛ mu: ${age}`,
      branchCommit: (branch, commit) => `Baa ${branch} · Nsakrae a wɔakora so ${commit}`,
      minAgo: count => `Simma ${count} a atwam`,
      hoursAgo: count => `Nnɔnhwerew ${count} a atwam`,
      daysAgo: count => `Nna ${count} a atwam`
    },
    config: {
      none: 'Hwee',
      noneParen: '(hwee)',
      builtinOnly: 'Ɛwɔ mu nko',
      notSet: 'Wɔnnhyɛɛ no',
      commaSeparated: 'Nneɛma a koma kyekyɛ',
      loading: 'Ɛreloa OpenAmer nhyehyɛe...',
      emptyTitle: 'Hwee nni hɔ a wɔbɛhyehyɛ',
      emptyDesc: 'Sɛksɛn yi nni nhyehyɛe a wotumi sesa.',
      failedLoad: 'Nhyehyɛe no antumi anloa',
      autosaveFailed: 'Nkora a ɛba no antumi',
      imported: 'Wɔde nhyehyɛe no aba',
      invalidJson: 'JSON nhyehyɛe no nyɛ',
      keepAwakeTitle: 'Ma kɔmputa no ntena so',
      keepAwakeDesc: 'Ma ɛm yi nnna na adwuma a ɛkɔ anadwo no toa so. Ekrān no da so tumi yɛ dundum.'
    },
    credentials: {
      pasteKey: 'Fa kii no hyɛ',
      optional: 'Ɛho nhia',
      enterValueFirst: 'Di kan hyɛ biribi.',
      couldNotSave: 'Wantumi ankora nsɛm no.',
      remove: 'Yi',
      getKey: 'Nya kii',
      saving: 'Ɛrekora',
      pasteLabelKey: label => `Fa ${label} safoa no bata ha`
    },
    envActions: {
      credentialActions: 'Credential nnwuma',
      manageInKeys: 'Hwɛ so wɔ API Keys mu',
      docs: 'Nwoma',
      hideValue: 'Sie bo',
      revealValue: 'Kyerɛ bo',
      replace: 'Sesa',
      set: 'Hyɛ',
      clear: 'Popa',
      actionsFor: label => `${label} ho nneyɛe`
    },
    gateway: {
      loading: 'Ɛreloa gateway nhyehyɛe...',
      unavailableTitle: 'Gateway nhyehyɛe nni hɔ',
      unavailableDesc: 'Desktop IPC bridge no mma gateway nhyehyɛe adi.',
      title: 'Gateway Nkitahodi',
      intro:
        'OpenAmer Desktop fi ase de ne local gateway a ɛwɔ ha di dwuma. Fa remote gateway di dwuma bere a wopɛ sɛ app yi kyerɛ OpenAmer backend a ɛredi dwuma dedaw wɔ ɛfiri foforo so anaasɛ ɛwɔ trusted proxy a wɔagye atom akyi. Paw profile a ɛwɔ ase ha na fa ma no remote host a ɛyɛ ne de.',
      appliesTo: 'Ɛfa ho',
      allProfiles: 'Profiles nyinaa',
      defaultConnection: 'Default nkitahodi ma profile biara a ɛnnni ne override.',
      envOverrideTitle: 'Environment variables na ɛhyɛ desktop session yi so.',
      envOverrideDesc:
        'Yi OPENAMER_DESKTOP_REMOTE_URL ne OPENAMER_DESKTOP_REMOTE_TOKEN fi hɔ na fa nhyehyɛe a wokoraa no wɔ ase ha di dwuma.',
      modeTitle: 'Nkabɔ kwan',
      localTitle: 'Getwei a ɛwɔ ha',
      localDesc: 'Hyɛ OpenAmer backend kokoam ase wɔ localhost. Eyi ne default na ɛyɛ adwuma offline.',
      inheritTitle: 'Fa default getwei di dwuma',
      inheritDesc: 'Yi profile yi override fi hɔ na fa nkabɔ default no di dwuma.',
      remoteTitle: 'Getwei a ɛwɔ akyirikyiri',
      remoteDesc: 'Bɔ desktop shell yi nkabɔ kɔ OpenAmer backend a ɛwɔ akyirikyiri.',
      remoteAuthHint:
        'Getwei a wɔhwɛ so de OAuth anaa username ne password di dwuma; nea woahyɛ no ankasa betumi de session token adi dwuma.',
      cloudDesc: 'Kɔ OpenAmer Cloud mu prɛko na paw agents a ɛwɔ wo account so — ɛnhia URL biara.',
      cloudSignIn: 'Kɔ OpenAmer Cloud mu',
      cloudSignedIn: "W'akɔ OpenAmer Cloud mu",
      cloudNeedsSignIn: 'Kɔ OpenAmer Cloud mu na hwehwɛ agents a ɛwɔ wo account so.',
      cloudSignedInDesc: "W'akɔ mu. Paw agent a ɛwɔ ase ha; session no bɛfofro ara.",
      cloudAgentsTitle: 'Wo agents',
      cloudOrgPickerTitle: 'Paw ahyehyɛde',
      cloudOrgSelect: 'Paw',
      cloudOrgChange: 'Sesa ekuo',
      cloudLoadingAgents: 'Ɛrelɔd wo agents…',
      cloudNoAgents: {
        before: 'Yennya agyɛnt bi wɔ akaunt yi so. Yɛ bi wɔ',
        after: 'mu, na san hyɛ.',
        linkText: 'OpenAmer adesua'
      },
      cloudRefresh: 'San hyɛ',
      cloudConnect: 'Kɔka',
      cloudConnecting: 'Ɛrekɔka…',
      cloudDiscoverFailed: 'Yentumi anlɔd wo OpenAmer Cloud agyɛnt no',
      cloudConnectFailed: 'Yentumi ankɔka agyɛnt no ho',
      cloudSignInFailed: 'OpenAmer Cloud sign-in antumi',
      cloudSignedOutTitle: 'Woapue OpenAmer Cloud mu',
      cloudSignedOutMessage: 'Wɔapepa OpenAmer Cloud session no.',
      cloudConnectedTitle: 'Wɔakɔka',
      cloudConnectedPill: 'Wɔakɔka',
      cloudAgentProvisioning: 'Ɛrehyɛ ase…',
      remoteUrlTitle: 'Akyirikyiri URL',
      remoteUrlDesc: 'Base URL ma dashboard backend a ɛwɔ akyirikyiri. Wɔgye path prefixes, te sɛ /openamer.',
      probing: 'Ɛrehwɛ sɛnea gateway yi bɛhwɛ nokware…',
      probeError: 'Yentumi anka gateway yi ho nkosi. Hwɛ URL no — auth kwan no bɛda adi berɛ a ɛbɛgye so.',
      signedIn: 'Woakɔ mu',
      signIn: 'Kɔ mu',
      signOut: 'Fi mu',
      authTitle: 'Nokorɛ hwɛ',
      authSignedInPassword: 'Saa gateway yi de username ne password di dwuma. Woakɔ mu; session no sesa ne ho ara.',
      authSignedInOauth: 'Saa gateway yi de OAuth di dwuma. Woakɔ mu; session no sesa ne ho ara.',
      authNeedsPassword: 'Saa gateway yi de username ne password di dwuma. Kɔ mu na ma saa desktop app yi kwan.',
      tokenDesc: 'Dashboard session token a wɔde bɛkɔ REST ne WebSocket mu. Gyaw no hunu na kora token a wɔasave no.',
      savedToken: 'Asave',
      pasteSessionToken: 'Fa session token si ha',
      testRemote: 'Sɔ remote hwɛ',
      saveForRestart: 'Save ma restart a ɛdi hɔ',
      saveAndReconnect: 'Save na san kɔ mu',
      diagnostics: 'Nhwehwɛmu',
      diagnosticsDesc: 'Yi desktop.log adi wɔ wo file manager mu — ɛboa bere a gateway ntumi nfiti ase.',
      openLogs: 'Bue logs',
      incompleteTitle: 'Remote gateway no nnwie',
      incompleteSignIn: 'Fa remote URL gu mu na kɔ mu ansa na woasesa akɔ remote.',
      incompleteToken: 'Fa remote URL ne session token gu mu ansa na woasesa akɔ remote.',
      incompleteSignInTest: 'Fa remote URL gu mu na kɔ mu ansa na woasɔ ahwɛ.',
      incompleteTokenTest: 'Fa remote URL ne session token gu mu ansa na woasɔ ahwɛ.',
      enterUrlFirst: 'Hyehyɛ remote URL kan.',
      restartingTitle: 'Gateway nkitahodi resan hyɛ ase',
      savedTitle: 'Wɔasie Gateway nhyehyɛe',
      restartingMessage: 'OpenAmer Desktop bɛsan abɔ nkitaho afa nhyehyɛe a wɔasie no so — shell no bɛkɔ so abue.',
      savedMessage: 'Wasie ama restart a edi hɔ.',
      reachableTitle: 'Remote gateway wɔ hɔ',
      signedOutTitle: 'Wɔafiri mu',
      signedOutMessage: 'Wɔatutu remote gateway session no.',
      failedLoad: 'Gateway nhyehyɛe antumi amma',
      signInFailed: 'Sign-in antumi',
      signOutFailed: 'Sign-out antumi',
      testFailed: 'Remote gateway sɔhwɛ antumi',
      applyFailed: 'Wɔantumi amfa Gateway nhyehyɛe no nni dwuma',
      saveFailed: 'Wɔantumi ansie Gateway nhyehyɛe',
      sshTitle: 'Fa SSH bɔ nkitaho',
      sshDesc:
        'Wɔde SSH hyɛ OpenAmer ase wɔ remote so, na wɔde tunnel ba app yi mu — biribiara nni hɔ a ɛsɛ sɛ wohyɛ ase anaa woyi no adi. Ɛhwehwɛ key-based SSH access a ɛyɛ adwuma wɔ host no so.',
      sshTrustHint: 'Wogye host key a edi kan a wɔde ba no di na wɔapin no; nsakrae a edi hɔ no bɛyɛ fail closed.',
      sshHostDesc: 'user@host, anaa Host alias a efi ~/.ssh/config.',
      sshHostPick: 'Paw host…',
      sshHostPickTitle: 'Ɔhwɛfo',
      sshHostPickDesc: 'Host din foforo fi ~/.ssh/config mu, anaa Custom na kyerɛw bi.',
      sshHostCustom: 'Custom (kyerɛw woara)…',
      sshUserTitle: 'Ɔdefo',
      sshUserDesc: 'Hwee nni mu = ~/.ssh/config anaa wo ɔdefo a ɛwɔ hɔ nnɛ.',
      sshUserPlaceholder: 'fi ~/.ssh/config',
      sshPortDesc: 'Hwee nni mu = 22 anaa ~/.ssh/config port.',
      sshKeyTitle: 'Identity fael',
      sshKeyDesc: 'Private key kwan. Hwee nni mu = ssh-agent anaa ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer kwan (sɛ wopɛ)',
      sshOpenAmerPathDesc: 'Kwan tɛtrɛtɛ kɔ remote openamer binary. Hwee nni mu = hunu woara.',
      sshOpenAmerPathPlaceholder: 'hunu woara',
      sshTestConnection: 'Sɔ SSH hwɛ',
      sshConnect: 'Kɔka',
      sshButtonsHint: 'Sie no bɛyɛ adwuma wɔ bue a ɛdi hɔ. Kɔka no san bɔ mu seesei.',
      sshIncompleteHost: 'Kyerɛ SSH ɔhwɛfo ansa na wokɔka.',
      sshErrUnreachable: 'Entumi nto ɔhwɛfo no so wɔ SSH so. Hwɛ ɔhwɛfo, port, ne wo network.',
      sshErrAuth:
        'SSH nhwɛso antumi. Fa wo key gu ssh-agent (ssh-add) mu, anaa hyɛ IdentityFile wɔ ~/.ssh/config mu — OpenAmer de ssh di dwuma a ɛnyɛ interactive.',
      sshErrHostKey:
        'Ɔhwɛfo key no ASAKYERAEE fi bere a wokɔkaa no. Hwɛ sɛ eyi yɛ deɛ wɔhwɛ kwan, na di ssh-keygen -R <host> na san kɔka.',
      sshErrNotInstalled:
        'OpenAmer nni remote host no so. Si no hɔ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) anaasɛ hyɛ OpenAmer path no.',
      sshErrPlatform: 'Wɔmmoa remote platform yi. OpenAmer Desktop SSH mode boa Linux, macOS ne Windows remote hosts.',
      sshErrTimeout: 'SSH nkitahodi no etwa berɛ. Ebia yɛntumi nka host no ho anaasɛ wada.',
      sshErrUpdateRequired: 'Bɔ OpenAmer fofor wɔ remote host no so ansa na woafa Desktop SSH abɔ.',
      sshErrUnknown: 'SSH nkitahodi no antumi.',
      envOverride: 'env nhkyerɛ',
      tokenTitle: 'token nh sesa',
      sshHostTitle: 'Hoɔst',
      cloudTitle: 'OpenAmer afɔ',
      cloudSignInTitle: 'OpenAmer afɔ',
      sshPortTitle: 'Port nko',
      profileConnection: profile =>
        `Wɔde nkitahodi yi di dwuma bere a “${profile}” nkutoo ne nhyehyɛe a ɛreyɛ adwuma no. Paw Fa ɔkwan a wɔahyɛ ato hɔ no di dwuma na yi nhyehyɛe foforo a ɛhyɛ so no fi hɔ.`,
      cloudOrgRole: role => `Dwumadi: ${role}`,
      cloudConnectedTo: name => `Ɛne ${name} adi nkitaho.`,
      cloudStatusLabel: status => `Tebea: ${status}`,
      signInWith: provider => `Fa ${provider} kɔ mu`,
      authNeedsOauth: provider => `Ɔkwan yi de OAuth na ɛyɛ adwuma. Fa ${provider} kɔ mu na ma kɔmputa so app yi kwan.`,
      existingToken: value => `Tumi krataa a ɛwɔ hɔ ${value}`,
      connectedTo: (baseUrl, version) => `Wɔde akɔka ${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ho`,
      sshReachable: (host, platform) => `Wobetumi adu hɔ: ${host} (${platform}) — Wɔahu OpenAmer`
    },
    keys: {
      loading: 'API keys ne credentials reba...',
      failedLoad: 'API keys no antumi amma.',
      empty: 'Wɔnhyehyɛɛ biribiara wɔ category yi mu da.'
    },
    mcp: {
      loading: 'MCP servers reba...',
      failedLoad: 'MCP config no antumi amma.',
      nameRequiredTitle: 'Din hia.',
      nameRequiredMessage: 'Fa config key ma MCP server yi.',
      objectRequired: 'Server config no ɛsɛ sɛ ɛyɛ JSON object.',
      invalidJson: 'MCP JSON no nnyɛ.',
      saveFailed: 'Save no antumi.',
      removeFailed: 'Yi no antumi.',
      gatewayUnavailableTitle: 'Gateway no nni hɔ.',
      gatewayUnavailableMessage: 'San bɔ gateway no ansa na woasan akɔ MCP.',
      reloadedTitle: 'MCP tools no asan aba.',
      reloadedMessage: 'Tool schemas fofor no bɛfa turns fofor so.',
      reloadFailed: 'MCP reload antumi',
      savedTitle: 'Wɔasie MCP server',
      newServer: 'Server foforo',
      reload: 'San hyɛ MCP',
      reloading: 'Ɛresan hyɛ...',
      emptyTitle: 'MCP server biara nni hɔ',
      emptyDesc: 'Fa stdio anaa HTTP server ka ho ma MCP nnwuma da adi.',
      disabled: 'azim',
      editServer: 'Sesa server',
      name: 'Din',
      remove: 'Yi',
      saveServer: 'Sie server',
      test: 'Sɔ nkitahodi hwɛ',
      testing: 'Ɛresɔ hwɛ...',
      testFailed: 'Nkitahodi antumi',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ɛreloa MCP catalog...',
      catalogLoadFailed: 'MCP catalog antumi loa',
      catalogEmpty: 'Katalɔg mu nneɛma biara nni hɔ.',
      catalogInstalled: 'Wɔasisi',
      catalogEnabled: 'Wɔabue',
      catalogNeedsInstall: 'Ɛhia sɛ wɔsi',
      catalogInstall: 'Sisi',
      catalogInstalling: 'Wɔresisi...',
      catalogEnvRequired: 'Hyɛ nneɛma a ɛhia no mu ansa na woasisi.',
      statusConnecting: 'Wɔrekabɔ...',
      statusNeedsAuth: 'Ɛhia nhwɛso',
      statusError: 'Mfomso',
      statusOff: 'Dum',
      allServers: 'Sɛva nyinaa',
      authenticatedTitle: 'Wɔahwɛ',
      waitingForBrowser: 'Ɛrehwɛ browser...',
      authenticate: 'Hwɛ',
      unsavedConnect: 'Wɔannsie — sie mcp.json na woakabɔ.',
      noOutput: 'Output biara nni hɔ.',
      tabServers: 'Sɛvɛr',
      serverJson: 'Sɛrvɛr JSON',
      savedMessage: name => `${name} bɛyɛ adwuma wɔ MCP sanhyɛ akyi.`,
      testOk: count => `Wɔaka abom — nnwinnade ${count}${count === 1 ? '' : 's'} wɔ hɔ`,
      enableServer: name => `Ma ${name} nyɛ adwuma`,
      disableServer: name => `Gyae ${name} adwumayɛ`,
      serverEnabled: name => `Wɔama ${name} ayɛ adwuma — ɛfa nhyiam foforo ho.`,
      serverDisabled: name => `Wɔagyae ${name} adwumayɛ — ɛfa nhyiam foforo ho.`,
      toggleFailed: name => `Wɔantumi ansesa ${name} tebea`,
      catalogInstallStarted: name => `Wɔrehyɛ ${name}... sɛ ɛwie a, ɛbɛyɛ adwuma wɔ nhyiam foforo mu.`,
      catalogInstallFailed: name => `Wɔantumi anhyɛ ${name}`,
      catalogEnvPrompt: name => `${name} hia akɔwura ho nsɛm`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ayɛ adwuma`,
      authenticatedMessage: (server, count) => `${server}: nnwinnade ${count}`,
      enableTool: tool => `Ma ${tool} nyɛ adwuma`,
      disableTool: tool => `Ma ${tool} nnyae adwuma`
    },
    model: {
      loading: 'Wɔrehyɛ model nhyehyɛe...',
      appliesDesc: 'Ɛfa session foforo ho. Fa model picker a ɛwɔ composer mu no sesa chat a ɛrekɔ so no ntɛm.',
      provider: 'Ɔmafo',
      applying: 'Ɛrehyɛ mu...',
      defaultsLabel: 'Nea ɛwɔ hɔ',
      reasoning: 'Adwene',
      reasoningOff: 'Dum',
      defaultsFailed: 'Model default sie ankɔ yie',
      auxiliaryTitle: 'Boafo models',
      resetAllToMain: 'San fa nyinaa kɔ titiriw',
      auxiliaryDesc:
        'Adwuma a ɛboa no gyina titiriw model so default. Hyehyɛ model a wɔasi ama adwuma biara sɛ wobɛsesa.',
      setToMain: 'Hyehyɛ wɔ titiriw',
      change: 'Sesa',
      autoUseMain: 'auto · fa titiriw model di dwuma',
      fallbackAdd: 'Ka fallback ho',
      fallbackEmpty: 'Fallback models biara nni hɔ — wɔde default model di dwuma gye sɛ ɛno ankɔ yie.',
      notInCatalog: 'nni provider yi model list mu — calls betumi akɔ backup so.',
      tasks: {
        vision: {
          label: 'Anisoade',
          hint: 'Mfonini nhwehwɛmu'
        },
        web_extract: {
          label: 'Web mu yi',
          hint: 'Krataafa asɛm tiawa'
        },
        compression: {
          label: 'Nkabom',
          hint: 'Context nkabom'
        },
        skills_hub: {
          label: 'Nimdie beae',
          hint: 'Nimdie hwehwɛ'
        },
        approval: {
          label: 'Nnyeso',
          hint: 'Nyansafo ara nnyeso'
        },
        mcp: {
          hint: 'MCP adwinnade kwan',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ti yɛ',
          hint: 'Sesion din'
        },
        curator: {
          label: 'Hwɛfo',
          hint: 'Nimdie dwumadie hwɛmu'
        }
      },
      model: 'Modɛl',
      providerDefault: '(wɔɔfɔ nhwehwɛm)',
      moaDesc:
        'Sɛ presets a wɔn nyina a ɛbɛ sɛ models under Mixture of Agents provider. Aggregator no ne model a ɛyɛ adwuma — ɛbɛ run tool loop mu nsɛnkyerɛnne nyinaa, na run cost dɔɔ no bɛ billed wɔ ne provider.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) bɛkɔ so nko ${provider}, ɛnyɛ wo main model.`,
      otherProviders: 'providers mmi',
      setDefault: 'Bɛ no default',
      addPreset: 'Preset bɛka',
      addReference: 'Reference model bɛka',
      aggregator: 'Ɔboaboa'
    },
    providers: {
      connectAccount: 'Ka akaunt bi ho',
      haveApiKey: 'Wowɔ API safoa mmom?',
      intro:
        'Fa ntoboa bra mu — API safoa biara nni hɔ a wobɛkɔpi. OpenAmer na ɛyɛ browser mu bra no ma wo, ha ara wɔ app no mu.',
      connected: 'Wɔaka no ho',
      collapse: 'Bɔ mu',
      connectAnother: 'Ka provider foforo ho',
      otherProviders: 'Providers afoforo',
      disconnect: 'Tew ho',
      disconnectInTerminal: 'Twa mu (ɛde yi command no di dwuma wɔ terminal)',
      removedTitle: 'Wɔayi akonta no',
      noProviderKeys: 'Provider API keys biara nni hɔ.',
      searchKeys: 'Hwehwɛ providers…',
      noKeysMatch: "Provider biara nnhyia w'ahwehwɛ.",
      localEndpoint: {
        title: 'Local / endpoint a woankasa',
        description: 'Kyerɛ OpenAmer endpoint biara a ɛbɔ OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ne nea ɛkeka ho).'
      },
      loading: 'Ɛrelood providers...',
      removeConfirm: provider => `Yi ${provider} fi hɔ?`,
      removeExternalGeneric: provider => `${provider} ankasa CLI na ɛhwɛ so — yi fi hɔ wɔ hɔ.`,
      removeKeyManaged: provider => `Wɔde API safoa na ɛhyehyɛ ${provider}. Yi fi API Nsafoa mu.`,
      removeTerminalConfirm: (provider, command) =>
        `Twa ${provider} nkitahodi mu? Eyi de "${command}" bɛyɛ adwuma wɔ ahyɛde mfɛnsere no mu de apopa ahyɛnsode no.`,
      removeTerminalRunning: provider => `Ɛretwa ${provider} nkitahodi mu wɔ ahyɛde mfɛnsere no mu…`,
      removedMessage: provider => `Wɔayi ${provider} afi hɔ.`,
      failedRemove: provider => `Wantumi anyi ${provider} amfi hɔ`
    },
    sessions: {
      loading: 'Ɛrelood sessions a wɔasie…',
      archivedTitle: 'Sessions a wɔasie',
      emptyArchivedTitle: 'Hwee nni asie',
      emptyArchivedDesc: 'Kora chat bi na sie no ha.',
      unarchive: 'Yi fi asie mu',
      deletePermanently: 'Yi no koraa',
      restored: 'Asane aba',
      autoArchiveTitle: 'Auto-sie chats a aka akyi',
      autoArchiveDesc:
        'Wɔbɛsie chats a woamfa wo nsa anto so akyi no. Wɔnsie pinned chats da, na wɔnyi hwee — archived chats kɔ ha.',
      autoArchiveDaysLabel: 'Sie akyi',
      autoArchiveDaysUnit: 'nna a wɔnnyɛ hwee',
      autoArchiveFailed: 'Entumi nsakra auto-archive',
      defaultDirTitle: 'Project directory a ɛyɛ default',
      defaultDirDesc:
        'Nkɔmmɔ foforɔ fi ase wɔ folder yi mu gye sɛ wopaw foforɔ. Gyae no unset na wo home directory no di dwuma.',
      change: 'Sakra',
      choose: 'Paw',
      clear: 'Popa',
      notSet: 'Ɛnyɛ set',
      failedLoad: 'Entumi nload archived sessions',
      unarchiveFailed: 'Unarchive antumi',
      deleteFailed: 'Delete antumi',
      updateDirFailed: 'Entumi nsakra default directory',
      clearDirFailed: 'Entumi mpopa default directory',
      archivedIntro:
        'Wɔakata nkɔmmɔ a wɔasie so no wɔ fama afa mu, nanso wɔkora wɔn nsɛm nyinaa so. Ctrl/⌘-klik nkɔmmɔ bi wɔ fama afa mu na sie.',
      defaultDirUpdated: 'Adwuma beae a wɔahyɛ no asesa — fi nkɔmmɔ foforo ase (Ctrl/⌘+N) na ɛnyɛ adwuma',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Popa "${title}" koraa? Wuntumi nsan mma eyi.`,
      defaultsTo: label => `Ne mfitiase bo yɛ ${label}.`
    },
    toolsets: {
      loadingConfig: 'Ɛreloa configuration',
      savedTitle: 'Wɔakora credential',
      removedTitle: 'Wɔayi credential',
      set: 'Hyehyɛ',
      notSet: 'Ɛnyɛ set',
      selectedTitle: 'Wɔapaw provider',
      failedLoad: 'Tool configuration antumi nload',
      noProviderOptions:
        'Toolset yi nni provider nhyehyɛe — ma no nyɛ adwuma, na ɛbɛyɛ adwuma wɔ wo nhyehyɛe a ɛwɔ hɔ no mu.',
      noProviders: 'Provider biara nni hɔ ma toolset yi seesei.',
      ready: 'Ɛasiesie',
      needsSignIn: 'Ɛhwehwɛ sɛ wokɔ mu',
      needsSetup: 'Ɛhwehwɛ nhyehyɛe',
      openamerIncluded: 'Ɛka OpenAmer subscription ho — kɔ OpenAmer Portal mu na ma no nyɛ adwuma.',
      openamerAuthNeededTitle: 'Kɔ OpenAmer Portal mu',
      openamerAuthSignIn: 'Kɔ mu',
      openamerAuthDoneTitle: 'OpenAmer Portal aka abɔ',
      openamerAuthDoneMessage: 'Wo subscription backends no reyɛ adwuma seesei.',
      openamerAuthFailed: 'OpenAmer Portal mu kɔ no anwie',
      noApiKeyRequired: 'API key biara nnhia.',
      postSetupInstalledHint: 'Ɛasɔw. San yɛ setup nko sɛ biribi asɛe.',
      postSetupRun: 'Yɛ setup',
      postSetupRerun: 'San yɛ setup',
      postSetupInstalled: 'Ɛasɔw',
      postSetupRunning: 'Ɛresɔw…',
      postSetupStarting: 'Ɛrehyɛ ase…',
      postSetupCompleteTitle: 'Setup awie',
      postSetupErrorTitle: 'Setup awie wɔ mfomsoɔ mu',
      webCapabilityUnset: 'Ɛnnyɛ nhyehyɛe',
      webUseForSearch: 'Fa ma nhwehwɛmu',
      webUseForExtract: 'Fa ma yi',
      webUsedForSearch: 'Nhwehwɛmu backend',
      webUsedForExtract: 'Yi backend',
      loadingModels: 'Ɛreloa model catalog...',
      modelInUse: 'Wɔde di dwuma',
      modelInactiveHint: 'Paw backend yi kan na woasesa ne model.',
      modelSelectedTitle: 'Wɔapaw model',
      terminalBackend: {
        sectionTitle: 'Adwumayɛ backend',
        loading: 'Ɛrehwehwɛ adwumayɛ backends…',
        failedLoad: 'Antumi anloa terminal backends',
        ready: 'Krado',
        needsSetup: 'Ɛhia nhyehyɛe',
        unavailable: 'Ɛnni hɔ',
        inUse: 'Wɔde di dwuma',
        selectedTitle: 'Wɔapaw backend',
        needsSetupHint: 'Wobetumi apaw backend yi seesei — commands bɛyɛ mfomso kosi setup no wie.',
        selectedMessage: backend =>
          `Afei ahyɛde ahorow a wɔkyerɛw no nam ${backend} so yɛ adwuma. Ɛka dwumadi foforo a wobefi ase.`,
        failedSelect: backend => `Antumi anyi ${backend}`
      },
      modelSectionTitle: 'Modɛl',
      modelDefault: 'wɔɔfɔ',
      savedMessage: key => `Wɔayɛ ${key} foforo.`,
      removedMessage: key => `Wɔayi ${key} afi hɔ.`,
      failedSave: key => `Wantumi ankora ${key} so`,
      failedRemove: key => `Wantumi anyi ${key} amfi hɔ`,
      failedReveal: key => `Wantumi ankyerɛ ${key}`,
      removeConfirm: key => `Yi ${key} fi .env mu?`,
      selectedMessage: provider => `${provider} reyɛ adwuma seesei.`,
      failedSelect: provider => `Wantumi anpaw ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Wɔakora ${provider} so, nanso ɛrenyɛ adwuma gye sɛ wokɔ OpenAmer Ɔpon no mu.`,
      postSetupHint: step =>
        `Saa akyi dwumadi yi hia sɛ wode gu so pɛnkoro (${step}). Ɛyɛ adwuma wɔ saa afiri yi so — ebetumi agye simma kakraa bi.`,
      postSetupCompleteMessage: step => `Wɔde ${step} agu so.`,
      postSetupErrorMessage: step => `Hwɛ ${step} dwumadi kyerɛwtohɔ no.`,
      postSetupFailed: step => `Antumi anyɛ ${step} nhyehyɛe no`,
      webSearchActive: backend => `Hwehwɛ: ${backend}`,
      webExtractActive: backend => `Yi fi mu: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `Afei ${provider} na ɛhwɛ wɛb ${capability} so.`,
      failedSelectCapability: provider => `Antumi anhyɛ ${provider}`,
      modelCount: count => `${count} nhwɛso${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ka dwumadi foforo a wobefi ase.`,
      failedSelectModel: model => `Antumi anpaw ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Nkɔnsɔn a wɔapaw',
      delete: 'Yi nkɔnsɔn',
      emptyTitle: 'Nkɔnsɔn a wɔapaw nni hɔ',
      emptyDesc: 'Fa nkɔnsɔn a ɛne OpenAI hyia ka ho wɔ ase.',
      providerId: 'Ɔdebrɛfo ID',
      endpointUrl: 'Nkɔnsɔn URL',
      defaultModel: 'Nhwɛso a wɔde di kan',
      apiKey: 'API safoa',
      useForNewChats: 'Fa di nkɔmmɔ fofor',
      discover: 'Hunu model',
      newEndpoint: 'Endpoint foforo'
    },
    computerUse: {
      checking: 'Ɛrehwɛ Kompyuta Dwumadie tebea…',
      installHint: 'Si cua-driver backend a ɛwɔ ase ha no na fa di saa mfiri yi so.',
      screenRecording: 'Ekran Nkekae',
      driverHealth: 'Driver tebea',
      ready: 'Kompyuta Dwumadie asi krado. Ka kyerɛ agent no sɛ ɔkyere app na ɔklik ha ne ha.'
    },
    uninstall: {
      dangerZone: 'Asiane beae',
      confirm: 'Si uninstall so dua',
      action: 'Yi OpenAmer fi so',
      guiTitle: 'Yi Chat GUI nko ara fi so',
      guiDesc: 'Yi saa desktop app yi fi so. OpenAmer agent, wo config, ne chats nyinaa bɛtena.',
      guiConsequence: 'desktop Chat GUI no (saa app yi ne ne data)',
      liteTitle: 'Yi GUI + agent fi so, gyae me data',
      liteDesc: 'Yi app no ne OpenAmer agent no fi so, nanso sie config, chats, ne secrets ma daakye reinstall.',
      liteConsequence: 'Chat GUI no ne OpenAmer agent no (wɔsie config, chats, ne secrets)',
      fullTitle: 'Yi biribiara fi so',
      fullDesc: 'Yi app no, agent no, ne ɔdefoɔ data nyinaa fi so - config, chats, adwuma a wɔahyehyɛ, secrets, logs.',
      fullConsequence: 'BIRIBIARA - Chat GUI no, OpenAmer agent no, ne wo config, chats, secrets, ne logs nyinaa'
    },
    billingUi: {
      threshold: 'Limiti',
      thresholdAria: 'Auto-refill limiti',
      reloadTo: 'San bue kɔ',
      reloadToAria: 'Auto-refill san-bue kɔ dodoɔ',
      turnOffQuestion: 'Dum auto-refill?',
      turnOff: 'Dum',
      disable: 'Bekɔ',
      openVerification: 'Bue page a ɔnnyɛnyɛnsɛ',
      dismiss: 'Tua',
      waiting: 'Ɛretɛ link a ɔnnyɛnyɛnsɛ…',
      verifyToContinue: 'Nyɛnsɛ kyerɛ ɔdɔ kɔkɔrɔ',
      openPortal: 'Bue portal',
      currentPlan: 'Plan a ɛfiri sɔ',
      scheduled: 'A nsɔhwɛ',
      downgrade: 'Soro ase',
      backToBilling: 'Kɔ billing',
      plans: 'Plan',
      noPlans: 'Ɛnna plan bi da hɔ ɔdɔ wɔ hɔ se wɔbɛ sesa ɛfiri ɛnna.',
      tryAgain: 'Yɛnsɛ nso'
    },
    memoryProvider: {
      loadFailed: error => `Settings a memory provider no bɛ load: ${error}`,
      retry: 'Sɔ nso',
      loading: 'Ɛde settings a memory provider no loading…',
      settingsTitle: label => `${label} Settings`,
      pillSet: label => `${label} a set`,
      pillUnset: label => `${label} nnyɛ set`,
      fullConfig: 'Config nyɛnyɛ…'
    }
  },
  skills: {
    tabSkills: 'Nyansahu',
    tabToolsets: 'Nnwinnade',
    tabHub: 'Hwɛ Hub',
    all: 'Nyinaa',
    searchSkills: 'Hwehwɛ nyansahu...',
    searchToolsets: 'Hwehwɛ nnwinnade...',
    refresh: 'San hyɛ nyansahu',
    refreshing: 'Ɛresan hyɛ nyansahu',
    loading: 'Ɛrelɔde tumi...',
    noSkillsTitle: 'Wonnya nyansahu biara',
    noSkillsDesc: 'Sɔ hwehwɛ a ɛtrɛw anaa akuo foforɔ hwɛ.',
    noToolsetsTitle: 'Wonnya nnwinnade akuw biara',
    noToolsetsDesc: 'Sɔ hwehwɛ a ɛtrɛw hwɛ.',
    noDescription: 'Nkyerɛmu biara nni hɔ.',
    configured: 'Wɔasiesie',
    needsKeys: 'Ɛhwehwɛ safoa',
    visionModelHint:
      'Vision de wo auxiliary model nhyehyɛe di dwuma — mfonini tumi model no, wɔpaw no wɔ hɔ, na ɛnyɛ provider biara mu wɔ ha.',
    visionModelLink: 'Paw vision model wɔ Settings → Models',
    skillsLoadFailed: 'Nyansahu antumi anlɔde',
    toolsetsRefreshFailed: 'Nnwinnade akuw antumi anhyɛ foforo',
    skillEnabled: 'Nimdeɛ yɛ adwuma',
    skillDisabled: 'Nimdeɛ nyɛ adwuma',
    toolsetEnabled: 'Nnwinnade akuw yɛ adwuma',
    toolsetDisabled: 'Nnwinnade akuw nyɛ adwuma',
    sortMostUsed: 'Wɔde yɛ pii',
    sortMostUsedDesc: '↓ Wɔde yɛ pii',
    sortLeastUsedAsc: '↑ Wɔmfa nnyɛ pii',
    enableAll: 'Ma nyinaa nyɛ adwuma',
    disableAll: 'Ma nyinaa nnyɛ adwuma',
    disableUnused: 'Siw de a wɔmfa nnyɛ adwuma ano',
    bulkNoChange: 'Biribiara nni hɔ a ɛsɛ sɛ wɔsesa',
    provenance: {
      agent: 'Wɔasua',
      bundled: 'Wɔde sii mu',
      hub: 'Beae'
    },
    changesApplyNewSessions: 'Nsesa no bɛka nhyiam foforo',
    skillUpdated: 'Nimdeɛ asesa',
    edit: 'Sesa',
    archive: 'Sie',
    skillArchivedTitle: 'Wɔasie nimdeɛ no',
    skillArchivedMessage: 'Wobɛtumi asan ahyɛ den wɔ openamer curator restore mu',
    hub: {
      searchPlaceholder: 'Hwehwɛ nimdeɛ beae no mu',
      search: 'Hwehwɛ',
      searching: 'Ɛrehwehwɛ...',
      connectingHubs: 'Ɛrekɔ abom wɔ nimdeɛ beae ahodoɔ so...',
      connectedHubs: 'Nimdeɛ beae a wɔakɔ abom:',
      featured: 'Nimdeɛ a wɔayi',
      landingHint: 'Hwehwɛ beae no mu kɔhwɛ nimdeɛ a wobɛtumi afa ato fi official index, GitHub, ne mpɔtam hɔ sources.',
      noResults: 'Wonnya nimdeɛ a ɛhyia wɔ beae no mu.',
      installed: 'Wɔafa ato',
      install: 'Fa to',
      installing: 'Ɛrefa ato...',
      uninstall: 'Yi fi',
      uninstalling: 'Ɛreyi fi...',
      updateAll: 'Bɔ nea wɔafa ato no foforɔ',
      updating: 'Ɛrebɔ foforɔ...',
      preview: 'Kɔhwɛ',
      scan: 'Hwɛ',
      scanning: 'Ɛrehwɛ...',
      close: 'Kata',
      files: 'Fael',
      noReadme: 'Sua yi nni SKILL.md nhwɛsode.',
      trust: {
        builtin: 'wɔde asi mu',
        trusted: 'wɔgye di',
        community: 'Mpɔtam'
      },
      verdictSafe: 'Ahobammɔ',
      verdictCaution: 'Kɔkɔbɔ',
      verdictDangerous: 'Ɛyɛ hu',
      policyAllow: 'Wɔma install kwan',
      policyAsk: 'Hwɛ ansa na wofa',
      policyBlock: 'Mmara asi install kwan',
      noFindings: 'Ahobammɔ nsɛm biara nni hɔ.',
      updateStarted: 'Wɔresesa installed skills...',
      actionFailed: 'Skill adeyɛ anyɛ yie',
      actionLog: 'Adeyɛ log',
      loadFailed: 'Skill hub load anyɛ yie',
      previewFailed: 'Skill preview anyɛ yie',
      scanFailed: 'Ahobammɔ scan anyɛ yie',
      searchFailed: 'Hub hwehwɛ anyɛ yie',
      resultCount: (count, ms) => `${count} akyedeɛ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Berɛ no asa: ${sources}`,
      findings: count => `${count} ade a wohuu${count === 1 ? '' : 's'}`,
      installStarted: name => `Ɛrekɔhyɛ ${name} hɔ...`,
      uninstallStarted: name => `Ɛreyi ${name} firi hɔ...`
    },
    sortAlpha: 'A kosi Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} nnwinnade akuw abue`,
    configureToolset: label => `Hyɛ ${label} nhyehyɛe`,
    toggleToolset: label => `Sesa ${label} adwumadeɛ kuo`,
    appliesToNewSessions: name => `${name} fa nhyiam foforo so.`,
    failedToUpdate: name => `Antumi anyɛ ${name} foforɔ`,
    bulkUpdated: count => `Wɔasakra ${count} ${count === 1 ? 'item' : 'items'} ma nhyiam foforo.`,
    usageCount: count => `wɔde ${count}× adi dwuma`,
    emptyNoneFound: noun => `Wonhunu ${noun}`,
    emptyNothingMatches: query => `Ɛbiara nhyia “${query}”.`,
    emptyNoneAvailable: noun => `${noun} nni hɔ da.`,
    tabPlugins: 'Nkae',
    searchPlugins: 'Hwehwɛ plugins...',
    pluginsCount: n => `${n} nkae`,
    pluginsEmptyTitle: 'Enni plugins biara',
    pluginsEmptyDesc:
      'Sɔre baako firi Git repository a ɛwɔ hɔ — agent plugins no nnyɛ hwee kosi sɛ woama wɔayɛ active.',
    pluginsNoMatch: 'Enni plugin biara a ɛne saa hwehwɛ yi ara',
    pluginsLoadFailed: 'Yɛampɛ plugins no',
    pluginsInstall: 'Fa si',
    pluginsInstallOk: name => `Plugin "${name}" ayɛ install`,
    pluginsInstallFailed: 'Install no ayɛ mmerɛ',
    pluginsInstallPlaceholder: 'owner/repo anaa https://github.com/owner/repo',
    pluginsRescan: 'Hwehwɛ bio',
    pluginsRescanFailed: 'Hwehwɛ bio no ayɛ mmerɛ',
    pluginsStatusDisabled: 'agyae',
    pluginsStatusEnabled: 'ayɛ active',
    pluginsSearchFailed: 'GitHub hwehwɛ no ayɛ mmerɛ',
    pluginsDiscoverAction: query => `Hwehwɛ "${query}" wɔ GitHub so`,
    pluginsDiscoverResults: (n, query) => `${n} repository ahodoɔ a wɔaka openamer-plugin ho ma "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hwee nni GitHub so ma "${query}" — hwehwɛ yi hu repositories a wɔde openamer-plugin topic hyɛ mu pɛ, na GitHub hwehwɛ a w'anyɛ login no wɔn hyɛ ho nkyekyɛmu. Sɔre owner/repo a ɛyɛ pɛ wɔ akyirikyiri.`,
    pluginsStatusInactive: 'ennu',
    pluginsToggleFailed: 'Yɛampɛ sɛ yɛsesa plugin no state'
  },
  starmap: {
    title: 'Nkaeɛ Mfonini',
    close: 'To nkaeɛ mfonini mu',
    refresh: 'Foforɔ',
    memory: 'Nkaeɛ',
    filterAll: 'Nyinaa',
    filterUsed: 'Wɔde dii dwuma',
    filterLearned: 'Wosuaa',
    viewGraph: 'Mfonini',
    loadFailed: 'Wɔantumi annya nkaeɛ mfonini',
    loading: 'Ɛreloa…',
    emptyTitle: 'Wonsuaa hwee',
    emptyDesc: "Berɛ a OpenAmer resi akadeɛ ne nkaeɛ ama w'adwuma, wɔda hɔ.",
    share: 'Kyɛ mfonini',
    shareHint:
      "Kopɛ koodu no sɛ wobɛkyɛ mfonini yi, anaasɛ paste bi sɛ wubɛloa. Ɛka layout nko ara, ɛnyɛ w'nkaeɛ anaa akadeɛ nsɛm.",
    shareTitle: 'Import / export mfonini',
    sharePlaceholder: 'Paste mfonini koodu…',
    copy: 'Kopɛ mfonini koodu',
    copied: 'Wɔakopɛ!',
    importMap: 'Fa mfonini ba',
    importBtn: 'Loa',
    importEmpty: 'Fa map koodu si ha na load.',
    importedBadge: 'Map a wɔde aba',
    resetToMine: 'San kɔ me map so',
    subtitle: (nodes, clusters) => `${nodes} nimdie wɔ nkyekyɛmu ${clusters} mu`,
    importSuccess: nodes => `Wɔatwe asase ho mfonini a ɛwɔ ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Ka agents no ano',
    title: 'Bɔ tree',
    subtitle: 'Subagent adwuma a ɛrekɔ so wɔ turn yi mu.',
    emptyTitle: 'Subagents a wɔrekɔ so biara nni hɔ',
    emptyDesc: 'Sɛ turn de adwuma ma, child agents de wɔn nkɔso ba ha.',
    running: 'Ɛrekɔ so',
    failed: 'Efui',
    done: 'Awie',
    streaming: 'Ɛreba',
    files: 'Faeles',
    ageNow: 'seesei',
    moreFiles: count => `+${count} fael foforɔ`,
    delegation: index => `Asomafoɔ ${index}`,
    workers: count => `${count} adwumayɛfo`,
    workersActive: count => `${count} wɔ adwuma mu`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} wɔ adwuma mu`,
    failedCount: count => `${count} antumi`,
    toolsCount: count => `${count} nnwinnadeɛ`,
    filesCount: count => `${count} fael`,
    updatedAgo: age => `${age} ayɛ foforɔ`,
    ageSeconds: seconds => `${seconds}s a atwam`,
    ageMinutes: minutes => `${minutes}m a atwam`,
    ageHours: hours => `${hours}h a atwam`,
    ageDays: days => `${days}d a atwam`,
    durationSeconds: seconds => `${seconds}sɛk`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}sɛk`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Ka command center ano',
    back: 'San',
    searchPlaceholder: 'Hwehwɛ sessions, views, ne actions',
    goTo: 'Kɔ',
    goToSession: 'Kɔ session',
    branches: 'Nkyemu',
    commands: 'Ahyɛdeɛ',
    commandCenter: 'Ahyɛdeɛ Bea',
    appearance: 'Nhwɛsoɔ',
    settings: 'Nhyehyɛeɛ',
    changeTheme: 'Sesa theme',
    changeColorMode: 'Sesa kɔla mode…',
    pets: {
      title: 'Aboa',
      placeholder: 'Hwehwɛ aboa…',
      loading: 'Ɛreload petdex gallery…',
      error: 'Yɛantumi anka petdex gallery.',
      staleBackend: 'San hyɛ OpenAmer ase na fa aboa di dwuma — backend no da hɔ ansa na eyi aba.',
      empty: 'Aboa a ɛfata nni hɔ.',
      turnOff: 'Dum',
      turnOn: 'Sɔ',
      installed: 'Ahyɛ',
      generatedTag: 'Ayɛ',
      adoptFailed: 'Yɛantumi annye aboa no.',
      toggleFailed: 'Yɛantumi ansesa aboa no.',
      noneAvailable: 'Aboa nni hɔ — paw bi a ɛwɔ ase na hyɛ.'
    },
    generatePet: {
      title: 'Yɛ aboa',
      placeholder: 'Kyerɛ aboa a wopɛ sɛ woyɛ…',
      promptHint: 'Kyerɛw nkyerɛmu, na peaa Enter sɛ woyɛ nhwɛso anan.',
      readyHint: 'Peaa Enter sɛ woyɛ nhwɛso anan fi wo nkyerɛmu.',
      generate: 'Yɛ',
      generating: 'Ɛreyɛ…',
      retry: 'Sɔ hwɛ bio',
      hatch: 'Wo',
      spawning: 'Ɛrewo…',
      hatching: 'Ɛrewo wo aboa…',
      hatchingSub: 'Ɛrema no nkwa…',
      hatched: 'Ɛawo!',
      hatchComposing: 'Ɛrekabɔ no…',
      hatchSaving: 'Ɛaka kakra…',
      namePlaceholder: 'Ma wo aboa din',
      staleBackend: 'Siesie OpenAmer sɛ ɛbɛyɛ aboa.',
      backgroundHint: 'Wobetumi ato mu — OpenAmer bɛbɔ wo amanneɛ sɛ ewie.',
      slowProviderHint: 'Ebetumi agye simma pii',
      remix: 'San yɛ',
      remixConfirmTitle: 'San yɛ nhwɛso yi?',
      remixConfirmBody: 'Eyi bɛyɛ nkyerɛwde foforɔ fi eyi so. Ɛbɛgye simma pii.',
      genericError: 'Ɛnyɛɛ yie — san yɛ anaa paw afotu.',
      referenceImageTooLarge: 'Mfonini a wɔde bɛhwɛ no kɛse dodo. Fa deɛ ɛba fam sen 16 MB.',
      referenceImageInvalid: 'Yɛantumi ankenkan mfonini a wɔde bɛhwɛ no. Sɔ PNG, JPG, WebP, anaa GIF hwɛ.',
      adopt: 'Gye tom',
      startOver: 'Fi ase bio',
      hatchRow: (_state, done, total) => `Ɛrekyerɛ frame ${done} wɔ ${total} mu…`
    },
    installTheme: {
      title: 'Fa theme si so…',
      pageTitle: 'Fa theme si so',
      placeholder: 'Hwehwɛ VS Code Marketplace...',
      loading: 'Ɛrehwehwɛ Marketplace...',
      error: 'Yɛantumi andu Marketplace.',
      empty: 'Themes a ɛhyia biara nni hɔ.',
      install: 'Fa si so',
      installing: 'Wɔresisi so...',
      installed: 'Wɔasisi so',
      installs: count => `${count} instɔl`
    },
    settingsFields: 'Nhyehyɛe mu nsɛm',
    archivedChats: 'Nkɔmmɔ a wɔasie',
    sections: {
      maintenance: 'Nsiesie',
      sessions: 'Nhyiam',
      system: 'Sistem',
      usage: 'Nniso'
    },
    sectionDescriptions: {
      maintenance: 'Nsɔhwɛ, backups, curator, ne kae data',
      sessions: 'Hwehwɛ na hwɛ sessions so',
      system: 'Tebea, logs, ne sistem nneyɛe',
      usage: 'Token, bo, ne skill nneyɛe wɔ berɛ mu'
    },
    nav: {
      newChat: {
        title: 'Session foforɔ',
        detail: 'Bɔ session foforɔ ase'
      },
      settings: {
        title: 'Nhyehyɛe',
        detail: 'Hyehyɛ OpenAmer desktop'
      },
      skills: {
        title: 'Tumideɛ',
        detail: 'Skills, tools, ne MCP servers'
      },
      messaging: {
        title: 'Nkrasɛm',
        detail: 'Hyehyɛ Telegram, Slack, Discord, ne nea ɛkeka ho'
      },
      artifacts: {
        title: 'Nneɛma a wɔyɛe',
        detail: 'Hwɛ outputs a wɔayɛ'
      }
    },
    sectionEntries: {
      sessions: {
        detail: 'Hwehwɛ, pin, na hwɛ sessions so',
        title: 'Nhyɛmu paneli'
      },
      system: {
        title: 'Sistem panel',
        detail: 'Gateway tebea, logs, restart/update'
      },
      usage: {
        title: 'Dwuma panel',
        detail: 'Token, bo, ne nyansa adwuma'
      }
    },
    providerNavigate: 'Nante',
    providerSessions: 'Sesion',
    refresh: 'San hyehyɛ',
    refreshing: 'Ɛresan hyehyɛ...',
    noResults: 'Wonnya nea ɛhyia biara.',
    pinSession: 'Si sesion so',
    unpinSession: 'Yi sesion fi so',
    exportSession: 'Yi sesion kɔ',
    deleteSession: 'Pepa sesion',
    noSessions: 'Sesion biara nni hɔ da.',
    gatewayRunning: 'Nkrasɛm ɛpon redi dwuma',
    gatewayStopped: 'Nkrasɛm ɛpon egyae',
    restartGateway: 'San fi ase ɛpon no',
    gatewayRestartFailed: 'Ɛpon san fi ase antumi.',
    updateOpenAmer: 'Siesie OpenAmer',
    actionRunning: 'redi dwuma',
    actionDone: 'awie',
    actionFailed: 'antumi',
    actionStartedWaiting: 'Adeyɛ afi ase, ɛretwɛn tebea...',
    loadingStatus: 'Ɛreloa tebea...',
    recentLogs: 'Logs a ɛyɛ nkyɛe',
    noLogs: 'Wɔnloa logs biara da.',
    statSessions: 'Nhyiam',
    statApiCalls: 'API nfrɛ',
    statTokens: 'Tokens mu/fi',
    statCost: 'Boɔ a wɔsusu',
    loadingUsage: 'Ɛreloa dwumadie...',
    retry: 'San yɛ',
    dailyTokens: 'Tokens da biara',
    input: 'Nhyɛ mu',
    output: 'Firi mu',
    noDailyActivity: 'Dabiara dwuma biara nni hɔ.',
    topModels: 'Models a ɛsen biara',
    noModelUsage: 'Model dwuma biara nni hɔ da.',
    topSkills: 'Nimdeɛ a ɛsen biara',
    noSkillActivity: 'Nimdeɛ dwuma biara nni hɔ da.',
    logFile: 'Log fael',
    logLevel: 'Gyinapɛn',
    logSearchPlaceholder: 'Sɔn log nsɛm...',
    maintenance: {
      runOps: 'Nhwehwɛmu',
      doctor: 'Bɔ doctor',
      doctorDesc: 'Hwɛ install, config, ne providers apɔmuden',
      securityAudit: 'Ahobammɔ nhwehwɛmu',
      securityAuditDesc: 'Hwehwɛ config ne skills mu nsɛnkyerɛnne a ɛyɛ hu',
      backup: 'Yɛ backup',
      backupDesc: 'Zip config, nkae, skills, ne sessions',
      debugShare: 'Kyɛ debug',
      debugShareDesc: 'Fa report a wɔatwa so + logs kɔ soro, nya link a wɔbɛkyɛ (6h akyi ɛbɛpepa)',
      debugShareRunning: 'Debug report rekɔ soro...',
      debugShareLinks: 'Kyɛ link',
      debugShareFailed: 'Kyɛ debug antumi',
      copyLink: 'Kɔpi link',
      linkCopied: 'Wɔakɔpi link',
      curator: 'Skill hwɛfo',
      curatorDesc: 'Background hwɛ a ɛkora agent-created skills a abɔ dɔ',
      curatorPaused: 'Wɔagyae',
      curatorActive: 'Ɛda so',
      curatorDisabled: 'Wɔato mu',
      curatorNeverRan: 'Ɛnyɛɛ adwuma da',
      pause: 'Twa so',
      resume: 'Toa so',
      runNow: 'Yɛ no seesei',
      memoryData: 'Nkae data',
      memoryDataDesc: 'Nkae fael a ɛwɔ mu a wɔde hyɛ session biara mu',
      builtinMemory: 'Wɔde sii mu',
      memoryFile: 'Agent nkae (MEMORY.md)',
      userFile: 'Odefo ho nsɛm (USER.md)',
      empty: 'Hwee',
      resetMemory: 'San nkae',
      resetUser: 'San profile',
      resetAll: 'San abien no nyinaa',
      resetFailed: 'Nkae reset anyɛ yie',
      running: 'Ɛrekɔ so...',
      viewLog: 'Nneyɛe log',
      curatorLastRun: when => `Bere a etwaa so ${when}`,
      memoryProvider: name => `Provider a ɔrekɔ so: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Pepepa ${target}? Yɛntumi nsakraeɛ yi bio.`,
      resetDone: files => `Wɔapepepa ${files}.`,
      actionStarted: name => `${name} ase — deɛɛ log...`,
      actionFailed: name => `${name} no tumi ase`
    },
    paletteTitle: 'Nsae nhyehyɛ menu',
    mcpServers: 'MCP akwanhyɛ',
    startInBranch: branch => `Nkɔmmɔbɔ foforɔ wɔ ${branch} mu`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Nhyiam a ɛrekɔ so ${count}`,
    days: count => `${count}da`,
    actualCost: cost => `ankasa ${cost}`,
    noUsage: period => `Wɔnde biara anni dwuma wɔ nna ${period} a atwam no mu.`,
    actions: count => `${count} ɔdɔ`
  },
  messaging: {
    search: 'Hwehwɛ messaging...',
    loading: 'Ɛrelɔd messaging platforms...',
    loadFailed: 'Messaging platforms antumi anlɔd',
    states: {
      connected: 'Ɛasɔ mu',
      connecting: 'Ɛrekabɔ',
      disabled: 'Wɔasiw',
      fatal: 'Mfomso',
      gateway_stopped: 'Nkrasɛm gateway no agyae',
      not_configured: 'Ɛhia nhyehyɛe',
      pending_restart: 'Ɛhia nsanhyɛase',
      retrying: 'Ɛresɔ hwɛ biom',
      startup_failed: 'Ahyɛase ankɔ yie'
    },
    unknown: 'Wonnim',
    hintPendingRestart: 'San hyɛ gateway no ase fi status bar so na nsesae yi nya nkɔso.',
    hintGatewayStopped: 'Hyɛ gateway no ase fi status bar so na ɛnkabɔ.',
    credentialsSet: 'Wɔahyehyɛ nsɛm a ɛkyerɛ wo',
    needsSetup: 'Ɛhia nhyehyɛe',
    gatewayStopped: 'Nkrasɛm gateway no agyae',
    getCredentials: 'Nya wo nsɛm a ɛkyerɛ wo',
    openSetupGuide: 'Bue nhyehyɛe akwankyerɛ',
    required: 'Ɛhia',
    recommended: 'Wɔkamfo',
    noTokenNeeded: 'Platform yi nhia token wɔ ha. Fa nhyehyɛe akwankyerɛ a ɛwɔ soro no di dwuma, na bue no wɔ ase.',
    enabled: 'Wɔabue',
    disabled: 'Wɔasiw ano',
    unsavedChanges: 'Nsakrae a wɔannsie',
    saving: 'Ɛresie...',
    saveChanges: 'Sie nsakrae',
    saved: 'Wɔasie',
    replaceValue: 'Si bo a ɛwɔ hɔ no ananmu',
    openDocs: 'Bue docs',
    restartToApply: 'Nsakrae yi bɛyɛ adwuma sɛ wɔasan gateway no a.',
    restartToReconnect: 'Credentials foforo bɛyɛ adwuma sɛ wɔasan gateway no a.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        help: 'Yɛ bot wɔ @BotFather so, na fa token a ɛde ma wo no gu so.',
        placeholder: 'Fa Telegram bot token gu so',
        label: 'Bot nka'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram user IDs a wɔagye atom',
        help: 'Wɔkamfo. Nɔma ID a wɔde comma akyekyɛ fi @userinfobot. Sɛ yei nni hɔ a, obiara betumi ade DM abrɛ wo bot.'
      },
      TELEGRAM_PROXY: {
        help: 'Wɔhia no nkutoo wɔ network a wɔasi Telegram ano.',
        label: 'Nkwɔnta URL'
      },
      DISCORD_BOT_TOKEN: {
        help: 'Bɔ application wɔ Discord Developer Portal, fa bot ka ho, na fa ne token no gu so.',
        label: 'Bot nka'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord user IDs a wɔagye atom',
        help: 'Wɔkamfo. Discord user ID a wɔde comma akyekyɛ.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Bua ɔkwan',
        help: 'Ɛdi kan, ne nyinaa, anaasɛ off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ma Discord dwumadifoɔ nyinaa kwan',
        help: 'Development nko ara. Sɛ ɛyɛ nokware a, obiara betumi asoma bot no DM a wonni allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Fie channel ID',
        help: 'Channel a bot no de proactive messages (cron output, reminders) soma.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Fie channel din',
        help: 'Din a wɔda fie channel no adi wɔ logs ne status output mu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ma iMessage dwumadifoɔ nyinaa kwan',
        help: 'Sɛ ɛyɛ nokware a, twa BlueBubbles allowlist no so.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ma Mattermost dwumadifoɔ nyinaa kwan'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Fie channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ma QQ dwumadifoɔ nyinaa kwan'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ fie channel',
        help: 'Default channel anaa group ma cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ fie channel din'
      },
      SLACK_BOT_TOKEN: {
        help: 'Fa bot token a ɛwɔ OAuth & Permissions mu di dwuma wɔ Slack app no install akyi.',
        placeholder: 'Twi Slack bot token',
        label: 'Slack bot nka'
      },
      SLACK_APP_TOKEN: {
        help: 'Fa app-level token a Socket Mode hia.',
        placeholder: 'Fa Slack app token gu ha',
        label: 'Slack app nka'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user ID a wɔma ho kwan',
        help: 'Wɔkamfo. Slack user ID a comma kyekyɛ.'
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Akwanhyɛ URL'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User ID a wɔma ho kwan',
        help: 'Wɔkamfo. Mattermost user ID a comma kyekyɛ.'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'Nhyiam akwanhyɛ URL'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user ID a wɔma ho kwan',
        help: 'Wɔkamfo. User ID a comma kyekyɛ wɔ @user:server fɔmat mu.'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST bridge a ɛrekɔ so no URL.',
        label: 'Signal dua URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon nɔma',
        help: 'Nɔma a wɔakyerɛw no wɔ wo signal-cli bridge no mu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal users a wɔagye atom',
        help: 'Wɔkamfo. Signal IDs a comma kyekyɛ.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ma WhatsApp bridge nni dwuma',
        help: 'Toggle a ɛwɔ ase no na ɛsɛt. Gyae no gye sɛ wonim sɛ wohia no.'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp users a wɔagye atom',
        help: 'Wɔkamfo. Phone nɔma anaa WhatsApp IDs a comma kyekyɛ.'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot nka'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Wɔ mu nka'
      },
      MATRIX_USER_ID: {
        label: 'Bot de yɔde ID',
        placeholder: '@openamer:example.org'
      },
      WHATSAPP_MODE: {
        label: 'Duo mɔdɔ'
      }
    },
    advanced: count => `Kɔ anim (${count})`,
    clearField: key => `Popa ${key}`,
    enableAria: name => `Ma ${name} nyɛ adwuma`,
    disableAria: name => `Ma ${name} nnyɛ adwuma`,
    platformEnabled: name => `A ${name} yɛ ase`,
    platformDisabled: name => `${name} wɔabɔ kwan`,
    setupSaved: name => `${name} nhyehyɛe no asie`,
    keyCleared: key => `${key} wɔapepa`,
    setupUpdated: name => `${name} nhyehyɛe no asakra.`,
    failedUpdate: name => `Antumi anyɛ ${name} foforɔ`,
    failedSave: name => `Antumi asie ${name}`,
    failedClear: key => `Antumi apopa ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Hwehwɛ webhooks...',
    loading: 'Webhooks reba...',
    loadFailed: 'Webhooks antumi anba',
    hint: 'Subscription nsakrae bɛhot-reload bere a receiver no reyɛ adwuma. Subscriptions a wɔazim no bɛpo events a ɛba.',
    empty: 'Webhook subscriptions biara nni hɔ da.',
    disabledTitle: 'Webhook receiver no azim',
    disabledBody:
      'Webhooks yɛ gateway platform a ɛwɔ hɔ. Ma wɔn nni dwuma ha na woagye HTTP events a ɛba; chat channels hia kɛkɛ bere a subscription de kɔ Telegram, Discord, Slack, anaa channel fofor so.',
    enable: 'Ma webhooks nni dwuma',
    enabling: 'Ɛreyɛ enable...',
    enableRow: 'Ma nni dwuma',
    disableRow: 'Zim',
    delete: 'Yi fi hɔ',
    deleting: 'Ɛreyi...',
    deleted: 'Wɔayi webhook',
    deleteTitle: 'Yi webhook',
    deleteDescPrefix: 'Wei bɛyi no daa',
    deleteDescSuffix: '. Wontumi nsan nnyɛ wei.',
    newSubscription: 'Subscription foforo',
    restarting: 'Gateway no resan ase...',
    restartNeeded: 'Webhook abue, nanso ɛsɛ sɛ wosan gateway no ase ansa na receiver no aba online.',
    restartGateway: 'San gateway ase',
    restartingGateway: 'Ɛresan ase...',
    enabledRestarting: 'Webhook abue; gateway no resan ase...',
    all: '(nyinaa)',
    deliverOnly: 'Mena nko ara',
    createdTitle: 'Wɔabɔ subscription',
    createdSecretHint: 'Kopee secret no seesei — wɔkyerɛ no pɛnkoro.',
    secretOnce: 'Secret (wɔkyerɛ no pɛnkoro)',
    done: 'Awie',
    fieldName: 'Din',
    fieldNamePlaceholder: 'te sɛ github-push',
    fieldDescription: 'Nkyerɛmu',
    fieldDescriptionPlaceholder: 'Deɛ webhook yi yɛ (sɛ wopɛ)',
    fieldEvents: 'Nsɛm',
    fieldEventsPlaceholder: 'Fa comma ntam, gyaw hunu ma nyinaa',
    fieldSkills: 'Nimdeɛ',
    fieldSkillsPlaceholder: 'Nimdeɛ din comma ntam (sɛ wopɛ)',
    fieldDeliver: 'Kɔma',
    fieldDeliverOnly: 'Kɔma payload nko ara',
    fieldPrompt: 'Nhyɛ',
    fieldPromptPlaceholder: 'Akwanhyɛ ma agent berɛ webhook yi hyɛ ase (sɛ wopɛ)',
    nameRequired: 'Din ho hia',
    create: 'Bɔ',
    creating: 'Ɛrebɔ...',
    created: 'Wɔabɔ',
    copy: 'Kɔpi',
    deliverOptions: {
      github_comment: 'GitHub nsɛm',
      log: 'Nka',
      email: 'Ɔmail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    webhookUrl: 'URL Webhook',
    subscriptions: (count: number) => `Nneɛma a wɔasɔ (${count})`,
    enabled: (name: string) => `Wɔabue: "${name}"`,
    disabled: (name: string) => `Wɔato mu: "${name}"`,
    deleteFailed: (name: string) => `Antumi apepepa "${name}"`,
    toggleFailed: (name: string) => `Antumi anyɛ "${name}" foforɔ`,
    restartFailed: (detail: string) => `Gateway foforɔ anyɛ yie${detail}`,
    createFailed: (detail: string) => `Antumi abɔ: ${detail}`
  },
  profiles: {
    close: 'Ka profaefo no',
    nameHint: 'Nkrataa nketewa, nɔma, hyphen, ne underscore. Ɛsɛ sɛ ɛfi nkrataa anaa nɔma ase.',
    title: 'Profaefo',
    search: 'Hwehwɛ profaefo...',
    loading: 'Ɛrelɔd profaefo...',
    newProfile: 'Profaefo foforo',
    allProfiles: 'Profaefo nyinaa',
    showAllProfiles: 'Kyerɛ profaefo nyinaa',
    manageProfiles: 'Hwɛ profaefo so…',
    color: 'Kɔla…',
    autoColor: 'Awtomatik',
    noProfiles: 'Profaefo biara nni hɔ.',
    selectPrompt: 'Paw profaefo bi ma wo hwɛ ne nsɛm.',
    refresh: 'Sane hwɛ profaefo',
    refreshing: 'Ɛresane hwɛ profaefo',
    default: 'mfitiase',
    defaultBadge: 'Mfitiase',
    rename: 'Bɔ din foforo',
    renameMenu: 'Dane din…',
    editSoul: 'Sesa SOUL.md…',
    copySetup: 'Kopii nhyehyɛe',
    copying: 'Ɛrekopii...',
    modelLabel: 'Nhwɛso',
    skillsLabel: 'Nimdeɛ',
    notSet: 'Ɛnnhyɛ',
    soulDesc: 'System prompt ne persona akwankyerɛ a wɔde ahyɛ profile yi mu.',
    soulOptional: 'Ɛnyɛ dandan',
    soulPlaceholderCloned: 'Wɔakopii',
    soulPlaceholderEmpty: 'Hwee nni mu',
    unsavedChanges: 'Nsakrae a wɔnnsiee',
    loadingSoul: 'Ɛreloa SOUL.md...',
    emptySoul: 'SOUL.md mu hwee — fi ase kyerɛw persona...',
    saving: 'Ɛresie...',
    saveSoul: 'Sie SOUL.md',
    deleteTitle: 'Pepe profile?',
    deleteDescPrefix: 'Eyi bɛpepe',
    deleteDescMid: 'na yi ne',
    deleteDescSuffix: 'folda no. Wɔntumi nsan nyɛ eyi.',
    deleting: 'Ɛresɛe...',
    createDesc: 'Profael yɛ OpenAmer nhyehyɛe a ɛde ne ho: config, skills, ne SOUL.md a ɛsono.',
    nameLabel: 'Din',
    cloneFrom: 'Klon fi',
    cloneFromNone: 'Hwee (kwa)',
    cloneFromDesc: 'Ɛkopi config, skills, ne SOUL.md fi profael mfitiase a wɔapaw no mu.',
    cloneFromDefault: 'Klon fi default',
    cloneFromDefaultDesc: 'Kopi config, skills, ne SOUL.md fi wo profael default mu.',
    nameRequired: 'Din ho hia.',
    creating: 'Ɛreyɛ...',
    createAction: 'Bɔ profael',
    renameTitle: 'Sesa profael din',
    renameDescPrefix: 'Din a wɔasesa no sesa profael directory ne wrapper scripts biara a ɛwɔ',
    renameDescSuffix: '.',
    newNameLabel: 'Din foforo',
    renaming: 'Ɛresesa din...',
    created: 'Wɔayɛ profael',
    renamed: 'Wɔasesa profael din',
    deleted: 'Wɔasɛe profael',
    setupCopied: 'Wɔakopi setup command',
    soulSaved: 'SOUL.md asie',
    failedLoad: 'Antumi annya profail',
    failedDelete: 'Antumi ampepa profail',
    failedCopy: 'Antumi ankɔpi setup command',
    failedLoadSoul: 'Antumi annya SOUL.md',
    failedSaveSoul: 'Antumi nsie SOUL.md',
    failedCreate: 'Antumi nyɛ profail',
    failedRename: 'Antumi ntintim profail din',
    env: 'fasi',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Kɔ ${name} so`,
    actionsFor: name => `Nneyɛɛ a ɛfa ${name} ho`,
    colorFor: name => `Kɔla a ɛfa ${name} ho`,
    setColor: color => `Hyɛ kɔla ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Nhyehyɛeɛ nsɛm / nipa a ɔwɔ profile yi mu.
Gya hɔ kwa na ${mode} default no nka hɔ.`,
    invalidName: hint => `Din no nyɛ. ${hint}`
  },
  cron: {
    close: 'Ka cron no',
    title: 'Adwuma a wɔahyehyɛ',
    search: 'Hwehwɛ cron adwuma...',
    loading: 'Cron adwuma reba...',
    states: {
      enabled: 'Ɛyɛ adwuma',
      scheduled: 'Wɔahyehyɛ',
      running: 'Ɛregu adwuma',
      paused: 'Agyina',
      disabled: 'Ɛnyɛ adwuma',
      error: 'Mfomso',
      completed: 'Awie'
    },
    deliveryLabels: {
      local: 'Desktop yi',
      email: 'Ɛmeyl',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Da biara',
      weekdays: 'Adwuma nna',
      weekly: 'Dapɛn biara',
      monthly: 'Bosome biara',
      hourly: 'Dɔnhwer biara',
      'every-15-minutes': 'Minit 15 biara',
      custom: 'Wo ankasa'
    },
    scheduleHints: {
      daily: 'Da biara 9:00 Anɔpa',
      weekdays: 'Dwoada kosi Fiada 9:00 Anɔpa',
      weekly: 'Dwoada biara 9:00 Anɔpa',
      monthly: 'Bosome biara da a ɛdi kan 9:00 Anɔpa',
      hourly: 'Dɔnhwer biara ahyɛase',
      'every-15-minutes': 'Minit 15 biara',
      custom: 'Cron syntax anaa kasa a ɛyɛ mmerɛw'
    },
    days: {
      '0': 'Kwesida',
      '1': 'Dwoada',
      '2': 'Benada',
      '3': 'Wukuada',
      '4': 'Yawoada',
      '5': 'Fiada',
      '6': 'Memeneda',
      '7': 'Kwesida'
    },
    topOfHour: 'Dɔnhwer biara mfiase',
    newCron: 'Cron foforo',
    emptyDescNew:
      'Hyehyɛ prompt ma ɛnkɔ so wɔ cron expression so. OpenAmer bɛyɛ no na ɛde nsunsuansoɔ akɔ baabi a wopaw.',
    emptyDescSearch: 'Hwehwɛ nsɛm a ɛtrɛw',
    emptyTitleNew: 'Nnwuma a wɔahyehyɛ no biara nni hɔ',
    emptyTitleSearch: 'Biwara nni hɔ',
    last: 'Nea etwaa:',
    next: 'Nea edi hɔ:',
    noRuns: 'Mpɛn a wɔayɛ no biara nni hɔ',
    manage: 'Hwɛ so',
    showRuns: 'Kyerɛ mpɛn a wɔayɛ',
    hideRuns: 'Sie mpɛn a wɔayɛ',
    runHistory: 'Mpɛn a wɔayɛ abakɔsɛm',
    actionsTitle: 'Cron adwuma nneyɛe',
    resume: 'San kɔ cron so',
    pause: 'Gyae cron',
    resumeTitle: 'Kɔ so',
    pauseTitle: 'Gyae',
    triggerNow: 'Sɔ ano seisei',
    edit: 'Sesa cron',
    deleteTitle: 'Pepa cron adwuma?',
    deleteDescPrefix: 'Eyi bɛyi',
    deleteDescSuffix: 'afebɔɔ. Ɛbɛgyae ntɛm ara.',
    deleting: 'Ɛrepepa...',
    resumed: 'Cron asan kɔ so',
    paused: 'Wagyae cron',
    triggered: 'Wasɔ cron ano',
    deleted: 'Wapepa cron',
    created: 'Wabɔ cron',
    updated: 'Wasesa cron',
    failedLoad: 'Cron adwuma no antumi anba',
    failedUpdate: 'Cron adwuma no antumi ansessa',
    failedTrigger: 'Cron adwuma no antumi ansɔ ano',
    failedDelete: 'Cron adwuma no antumi ampepa',
    failedSave: 'Antumi ansie cron adwuma no',
    editTitle: 'Sesa cron adwuma',
    createTitle: 'Cron adwuma foforɔ',
    editDesc: 'San sesa nhyehyɛe, prompt, anaa baabi a wɔde bɛkɔ. Nsakrae bɛdi dwuma wɔ nkɔso a ɛdi hɔ.',
    createDesc: "Hyehyɛ prompt ma ɛnkɔ so ankasa. Fa cron syntax anaa kasa te sɛ 'every 15 minutes'.",
    nameLabel: 'Din',
    namePlaceholder: 'Anɔpa nsɛm tiawa',
    promptPlaceholder: 'Bɔ me Slack threads a mannkān no nkɔmmɔ na fa top 5 mena me email...',
    frequencyLabel: 'Mpɛn dodow',
    deliverLabel: 'De kɔ',
    deliverNeedsHomeChannel: 'Di kan hyehyɛ home channel',
    modelDefault: 'Nea ɛyɛ default (global model)',
    customScheduleLabel: 'Nhyehyɛe a wopɛ',
    customPlaceholder: '0 9 * * * anaa nnawɔtwe nna so 9am',
    customHint: "Cron expression, anaa nsɛm te sɛ 'every hour' anaa 'weekdays at 9am'.",
    optional: 'Sɛ wopɛ',
    promptRequired: 'Prompt ho hia.',
    promptScheduleRequired: 'Prompt ne nhyehyɛe ho hia.',
    scheduleRequired: 'Nhyehyɛe hia.',
    scriptOnlyEditHint: 'Script adwuma nko ara (AI prompt nni). Adwuma id:',
    saveChanges: 'Sie nsakrae',
    createAction: 'Bɔ cron',
    tabs: {
      jobs: 'Adwuma',
      blueprints: 'Nhyehyɛe'
    },
    blueprints: {
      tab: 'Nhyehyɛe',
      startFrom: 'Hyɛ ase fi',
      custom: 'Woara',
      subtitle: 'Automation a wɔasiesie',
      dialogDesc: 'Hyɛ nsɛm no mu na hyehyɛ no.',
      scheduleIt: 'Hyehyɛ no',
      scheduling: 'Ɛrehyehyɛ...',
      scheduled: 'Wɔahyehyɛ nhyehyɛe no',
      loading: 'Ɛreloa nhyehyɛe...',
      failedLoad: 'Antumi anloa nhyehyɛe',
      emptyTitle: 'Nhyehyɛe biara nni hɔ',
      emptyDesc: 'Automation nhyehyɛe biara nni backend yi so.'
    },
    promptLabel: 'Ɔkasa',
    modelLabel: 'Mɔdel',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `da ${value}`,
    everyDayAt: time => `Da biara wɔ ${time}`,
    weekdaysAt: time => `Nnawɔtwe da biara wɔ ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} biara wɔ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bosome biara da ${dayOfMonth} wɔ ${time}`,
    everyHourAt: minute => `Dɔnhwer biara wɔ :${minute}`,
    actionsFor: title => `Nneyɛɛ a ɛfa ${title} ho`,
    runOk: 'Yoo',
    runFailed: 'Ammɔ yie'
  },
  artifacts: {
    search: 'Hwehwɛ artifacts...',
    refresh: 'San foforɔ artifacts',
    refreshing: 'Ɛrehyɛ nneɛma',
    indexing: 'Ɛreindex nneɛma a etwa so',
    tabAll: 'Nyinaa',
    tabImages: 'Mfonini',
    tabFiles: 'Fael',
    tabLinks: 'Nkitahodi',
    noArtifactsTitle: 'Wonnya nneɛma biara',
    noArtifactsDesc: 'Mfonini ne fael a wɔayɛ no bɛba ha bere a session bɛyɛ no.',
    failedLoad: 'Nneɛma antumi anloa',
    openFailed: 'Ebuee antumi',
    itemsImage: 'mfonini',
    itemsLink: 'nkitahodi',
    itemsFile: 'fael',
    itemsGeneric: 'nneɛma',
    zero: '0',
    colTitleLink: 'Nkitahodi din',
    colTitleFile: 'Din',
    colTitleDefault: 'Atifi din / Din',
    colLocationLink: 'URL',
    colLocationFile: 'Kwan',
    colLocationDefault: 'Beae',
    colSession: 'Nhyiam',
    kindImage: 'mfonini',
    kindFile: 'faɛl',
    chat: 'Nkɔmmɔ',
    copyUrl: 'Kɔpi URL',
    copyPath: 'Kɔpi kwan',
    kindLink: 'Ɛbɔ ase',
    rangeOf: (start, end, total) => `${start}-${end} wɔ ${total} mu`,
    goToPage: (itemLabel, page) => `Kɔ ${itemLabel} kratafa ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nhyiam foforo',
      skills: 'Tumidie',
      messaging: 'Nkɔmmɔbɔ',
      artifacts: 'Nneɛma'
    },
    searchAria: 'Hwehwɛ nhyiam',
    searchPlaceholder: 'Hwehwɛ nhyiam…',
    clearSearch: 'Popa hwehwɛ',
    results: 'Nsunsuansoɔ',
    pinned: 'Akyekyere',
    sessions: 'Nhyiam',
    cronJobs: 'Cron adwuma',
    groupAriaGrouped: 'Kyerɛ nhyiam sɛ list baako',
    groupAriaUngrouped: 'Boa nhyiam mu wɔ adwumabea',
    showProjects: 'Kyerɛ dwumadi',
    showSessions: 'Kyerɛ nhyiam',
    groupTitleGrouped: 'Yi nhyiam fi kuo mu',
    groupTitleUngrouped: 'Boa mu wɔ adwumabea',
    allPinned: 'Biribiara wɔ ha no, wɔasɔ no. Yi kasa bi fi sɔ mu na ɛda adi wɔ nnansa yi mu.',
    shiftClickHint: 'Klik Shift so kasa bi so na sɔ no',
    noWorkspace: 'Adwumabea biara nni hɔ',
    noProject: 'Dwumadi biara nni hɔ',
    projectEmpty: 'Nhyiam biara nni hɔ da',
    noSessions: 'Nhyiam biara nni hɔ da',
    projects: {
      sectionLabel: 'Dwumadi',
      newButton: 'Dwumadi foforo',
      createTitle: 'Dwumadi foforo',
      createDesc: 'Bɔ adwumabea din na ka folda baako anaa nea ɛkɔ so ka ho.',
      renameTitle: 'Bɔ dwumadi din foforo',
      addFolderTitle: 'Ka folda ho',
      namePlaceholder: 'sɛ nhwɛsoɔ Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Adwene',
      ideaPlaceholder: 'Dɛn na saa adwuma yi fa ho? (wɔkora no wɔ IDEA.md)',
      ideaGenerate: 'Bɔ adwene',
      ideaGenerating: 'Ɛrebɔ adwene…',
      ideaShuffle: 'Danesa templates',
      noFolders: 'Wɔnkaa folda biara ho da.',
      addFolder: 'Ka folda ho',
      primaryBadge: 'titiriw',
      removeFolder: 'Yi',
      create: 'Bɔ',
      menu: 'Adwuma nneyɛe',
      menuRename: 'Sesa din',
      menuAppearance: 'Nda adi',
      noColor: 'Kɔla biara nni hɔ',
      menuAddFolder: 'Ka folda ho',
      menuSetActive: 'Ma ɛyɛ adwuma',
      menuDelete: 'Pepa',
      reveal: 'Da no adi wɔ folda mu',
      copyPath: 'Kɔpi kwan',
      removeFromSidebar: 'Sie fi sidebar',
      createFailed: 'Wantumi ammo adwuma',
      staleBackend:
        'Bɔ OpenAmer backend no ama woatumi ayɛ projects — wo backend no yɛ deda sen desktop app yi (Settings → Updates → Backend).',
      deleteConfirm: 'Eyi yi project a wɔasie no fi OpenAmer mu. Files, git repos, ne worktrees no bɛtena hɔ.',
      startWork: 'Worktree foforo',
      newWorktreeTitle: 'Worktree foforo',
      newWorktreeDesc: 'Bɔ branch no din ma worktree yi.',
      branchPlaceholder: 'te sɛ my-feature',
      baseBranchPlaceholder: 'Hwehwɛ branches…',
      baseBranchNone: 'Branch biara nni hɔ',
      startWorkFailed: 'Antumi anyɛ worktree',
      convertBranch: 'Dane branch…',
      convertBranchTitle: 'Dane branch',
      convertBranchDesc: 'Bue branches a wɔayi no, anaasɛ yɛ worktree ma branch a ɛwɔ hɔ.',
      convertBranchPlaceholder: 'Hwehwɛ branches…',
      convertBranchInstead: 'Dane branch a ɛwɔ hɔ',
      branchOpenExisting: 'bue',
      branchSwitchHome: 'Dane kɔ home',
      branchCreateWorktree: 'worktree foforo',
      branchesLoading: 'Ɛreloade branches…',
      noBranches: 'Branch biara nni hɔ',
      removeWorktree: 'Yi worktree',
      removeWorktreeFailed: 'Antumi annyi worktree (nsakrae a wɔnnkɔɔ so?)',
      removeWorktreeConfirm:
        'Yi no fi git mu (ɛpepa worktree directory no; branch no bɛkɔ so), anaasɛ fa lane no sie wɔ sidebar no mu na gyaw worktree no wɔ disk so.',
      removeWorktreeDirty:
        'Worktree yi wɔ nsakrae a wɔnnkɔɔ so. Yi no nteŋ (ɛbɛtow nsakrae no gu), anaasɛ fa lane no sie na gyaw no wɔ disk so.',
      forceRemove: 'Yi nteŋ',
      back: 'Nnwuma nyinaa',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Bue ${label}`,
      reorder: label => `San nhyehyɛe ${label}`,
      toggle: label => `Sesa ${label} nhyiam`
    },
    loading: 'Ɛreloa…',
    loadMore: 'Fa bi foforo',
    row: {
      unpin: 'Yi pin',
      copyId: 'Kopɛ ID',
      export: 'Yi kɔ',
      branchFrom: 'Ɔfa',
      rename: 'San din',
      archive: 'Sie',
      newWindow: 'Window foforo',
      hideTabBar: 'Fa tab bar sie',
      openInNewTab: 'Bue wɔ tab foforo mu',
      openInSplit: 'Bue wɔ split mu',
      copyIdFailed: 'Antumi ankokopɛ session ID',
      sessionActions: 'Session adeyɛ',
      sessionRunning: 'Dwumadie redi so',
      needsInput: 'Ɛhia wo nhyɛmu',
      waitingForAnswer: 'Ɛretwɛn wo mmuae',
      finishedUnread: 'Awie — wɔnnkenkan',
      backgroundRunning: 'Akyi adwuma redi so',
      renamed: 'Wɔasesa din',
      renameFailed: 'Din sesa antumi',
      renameTitle: 'Sesa dwumadie din',
      renameDesc: 'Fa din a ɛyɛ nkae ma saa kasa yi. Gyaw hwee na popa.',
      untitledPlaceholder: 'Dwumadie a din nni ho',
      ageNow: 'seesei',
      pin: 'Tɛnɛ',
      actionsFor: title => `Nneyɛɛ a ɛfa ${title} ho`,
      handoffOrigin: platform => `Wɔde firi ${platform} hɔ aba`,
      ownedByProfile: profile => `Profael: ${profile}`,
      untitledChat: id => `Nkɔmmɔ ${id}`,
      ageDay: 'da',
      ageHour: 'dɔn',
      ageMin: 'sim'
    },
    dateDivider: {
      today: 'Nnɛ a etwaam',
      yesterday: 'Nnera',
      thisWeek: 'Dapɛn yi a etwaam',
      lastWeek: 'Dapɛn a atwam',
      thisMonth: 'Bosome yi a etwaam'
    },
    noMatch: query => `Nhyiam biara nhyia “${query}”.`,
    newSessionIn: label => `Nhyiam foforɔ wɔ ${label} mu`,
    showMoreIn: (count, label) => `Kyerɛ ${count} nso wɔ ${label}`,
    loadCount: step => `Fa ${step} foforɔ bɛ`
  },
  composer: {
    message: 'Nsɛm',
    placeholderStarting: 'OpenAmer refi ase...',
    placeholderReconnecting: 'Ɛresan abɔ OpenAmer…',
    placeholderFollowUp: 'Soma ntoaso',
    startVoice: 'Fi nne nkɔmmɔ ase',
    queueMessage: 'To nsɛm hɔ',
    steer: 'Kyerɛ kwan a ɛrekɔ so',
    stop: 'Gyae',
    send: 'Soma',
    speaking: 'Ɛrekasa',
    transcribing: 'Ɛrekyerɛw',
    thinking: 'Ɛredwen',
    muted: 'Wɔato nne',
    listening: 'Ɛretie',
    muteMic: 'To mikrofon no',
    unmuteMic: 'Bue mikrofon no',
    stopListening: 'Gyae tie na soma',
    stopShort: 'Gyae',
    endConversation: 'Wie nne nkɔmmɔ',
    endShort: 'Wie',
    stopDictation: 'Gyae kyerɛw',
    transcribingDictation: 'Ɛrekyerɛw kasa a wɔka',
    voiceDictation: 'Nne kyerɛw',
    speakReplies: 'Kenkan mmuae no wɔ nne mu',
    stopSpeakingReplies: 'Gyae kenkan mmuae no wɔ nne mu',
    lookupLoading: 'Ɛrehwehwɛ…',
    lookupNoMatches: 'Biribiara nni hɔ.',
    lookupTry: 'Sɔ hwɛ',
    lookupOr: 'anaa',
    commonCommands: 'Ahyɛde a ɛtaa ba',
    hotkeys: 'Ntɛmso ahyɛde',
    helpFooter: 'bue panel no nyinaa · backspace yi no',
    commandDescs: {
      '/help': 'Ahyɛde ne ntɛmso ahyɛde nyinaa',
      '/clear': 'Fi ase session foforo',
      '/resume': 'Toa session a atwam so',
      '/details': 'Hwɛ nkyerɛw no nsɛm dodow',
      '/copy': 'Kopɔ nea wɔapaw anaa ɔboafo nkrasɛm a etwa to',
      '/quit': 'Fi openamer mu'
    },
    hotkeyDescs: {
      'composer.mention': 'Fael, folder, URL, git kyerɛ',
      'composer.slash': 'slash ahyɛde palette',
      'composer.help': 'Mmoa ntɛm yi (delete yi no)',
      'composer.sendNewline': 'Soma · Shift+Enter ma line foforo',
      'composer.sendQueued': 'Soma turn a ɛto so wɔ queue mu',
      'keybinds.openPanel': 'keyboard shortcut nyinaa',
      'composer.cancel': 'Ka popover to mu · twa run no',
      'composer.history': 'Dan popover / abakɔsɛm'
    },
    attachUrlTitle: 'Bata URL',
    attachUrlDesc: 'OpenAmer bɛfa page no na ɛde no abɛka context ho ma turn yi.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Fa URL no nyinaa, te sɛ',
    attach: 'Bata',
    attachmentOnly: 'Turn a ɛyɛ attachment nko ara',
    emptyTurn: 'Turn hunu',
    editingInComposer: 'Woresesa wɔ composer mu',
    editingQueuedInComposer: 'Woresesa turn a ɛwɔ queue no wɔ composer mu',
    queueEdit: 'Sesaa',
    queueSendNext: 'Ato so',
    queueSend: 'Soma',
    queueDelete: 'Yi',
    queueResume: 'Toa so',
    queueResumeTip: 'Stop no gyee no ano — toa so soma queued turns no',
    queueStuckTitle: 'Nkrasɛm a ɛwɔ gyinabea no wɔansoma',
    queueStuckBody: 'Nkrasɛm a ɛwɔ gyinabea no antumi ansoma. Ɛda so wɔ gyinabea no mu — bɔ mmɔden sɛ wobe soma bio.',
    previewUnavailable: 'Nhwɛso nni hɔ',
    dictating: 'Wɔrekyerɛw',
    preparingAudio: 'Wɔresiesie odio',
    speakingResponse: 'Wɔreka mmuae',
    readingAloud: 'Wɔrekenkan wɔ nne mu',
    themeSuggestions: 'Desktop tema a wɔkamfo',
    noMatchingThemes: 'Tema a ɛhyia biara nni hɔ',
    themeTryPre: 'Sɔ hwɛ',
    themeTryPost: '.',
    attachLabel: 'Fa ka ho',
    files: 'Fael…',
    folder: 'Folda…',
    images: 'Mfonini…',
    pasteImage: 'Fa mfonini si ha',
    promptSnippets: 'Prompt nsɛm tiawa…',
    tipPre: 'Afotu: kyerɛw',
    tipPost: 'sɛ wode fael bɛka inline.',
    snippetsTitle: 'Nhyɛ nketewa',
    snippetsDesc: 'Yi nhyɛ a ɛfiri ase de gu composer mu.',
    dropFiles: 'Fa fael gu ha de ka ho',
    dropSession: 'Fa gu ha de bɔ chat yi abom',
    snippets: {
      codeReview: {
        label: 'Koodu hwɛmu',
        description: 'Hwɛ nsakrae a ɛwɔ hɔ yi mu: regressions, edge cases a ayera, ne tests a ɛnnihɔ.',
        text: 'Hwɛ eyi mu ma bugs, regressions, ne tests a ɛnnihɔ.'
      },
      implementationPlan: {
        label: 'Adwuma nhyehyɛe',
        description: 'Kyerɛ kwan ansa na wosusu koodu so, na diff no bɛda hɔ.',
        text: 'Yɛ nhyehyɛe tiawa ansa na wosakra koodu.'
      },
      explainThis: {
        label: 'Kyerɛ eyi ase',
        description: 'Kyerɛ sɛnea koodu a wɔapaw no di dwuma na link kɔ fael titiriw so.',
        text: 'Kyerɛ sɛnea eyi di dwuma na kyerɛ me fael titiriw no.'
      }
    },
    url: 'URL…',
    wakingProfile: profile => `Ɛrekanyan ${profile}…`,
    newSessionPlaceholders: [
      'Dɛn na yɛresi?',
      'Ma OpenAmer adwuma',
      'Dɛn na ɛwɔ wo adwene mu?',
      'Kyerɛkyerɛ nea wohia',
      'Dɛn na ɛsɛ sɛ yɛyɛ?',
      'Bisa biribiara',
      'Fi botae bi ase'
    ],
    followUpPlaceholders: [
      'Soma nkɔsoɔ nsɛm',
      'Ka nsɛm pii ho',
      'Siesie abisadeɛ no',
      'Dɛn na ɛkɔ so?',
      'Kɔ so',
      'Kɔ so kɔ anim',
      'Sesa anaa kɔ so'
    ],
    queued: count => `${count} Wɔ hwɛ mu`,
    queuedPaused: count => `${count} Wɔ hwɛ mu — wɔagyae`,
    attachments: count => `${count} nhoma${count === 1 ? '' : 's'}`,
    previewLabel: label => `Hwɛ ${label}`,
    couldNotPreview: label => `Antumi anhwɛ ${label}`,
    removeAttachment: label => `Yi ${label}`,
    promptLab: {
      title: 'Nsɛm adwumayɛbea',
      description: 'Hwehwɛ, hwɛ nsɛmti so, anaa sie wo nsɛm.',
      searchPlaceholder: 'Hwehwɛ nsɛm',
      saved: 'Nsɛm a wasie',
      savedEmpty: 'Nsɛm a wasie biara nni hɔ',
      topicsTitle: 'Nsɛmti',
      showLess: 'Kyerɛ kakra',
      showMore: 'Kyerɛ pii',
      filterAll: 'Nyinaa',
      filterCore: 'OpenAmer',
      filterOwn: 'Me dea',
      empty: 'Nsɛm a ɛhyia biara nni hɔ',
      emptyHint: 'Paw nsɛmti foforo anaa popa hwehwɛ no.',
      newPrompt: 'Nsɛm foforo',
      newPromptTitle: 'Ti',
      newPromptBody: 'Nsɛm a wode bɛhyɛ [baabi a wobɛhyɛ]',
      savePrompt: 'Sie nsɛm',
      cancelPrompt: 'Twa so',
      bookmark: 'Hyɛ nsɛm agyirae',
      unsavePrompt: 'Yi agyirae no',
      removePrompt: 'Yi nsɛm',
      suggestedByCore: 'OpenAmer abu so',
      createdByYou: 'Wo na woyɛe',
      insertHint: 'Wɔ nsɛm so, ɛde no hyɛ nkyerɛwbea mu.',
      topics: {
        analyze: 'Hwehwɛ mu',
        ask: 'Bisa',
        assist: 'Boa',
        followUp: 'Nkɔso hwɛ',
        code: 'Koodu',
        create: 'Bɔ',
        edit: 'Sesa',
        learn: 'Sua',
        optimize: 'Ma ɛnyɛ sen biara',
        personalize: 'Yɛ no wo de',
        prepare: 'Siesie',
        troubleshoot: 'Hwehwɛ mfomso'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Fa AI mmoa nhwehwɛmu toto nsa so nhwehwɛmu ho ma [purpose]: tumi, beae a ɛnhunu, ne kwan a ɛdi mu wɔ tebea biara mu.',
          title: 'Fa AI toto nsa so nhwehwɛmu ho'
        },
        'compare-options': {
          body: 'Kyerɛ [Option A] ne [Option B] mfaso ne bɔne ma [project] wɔ nhwɛso koro so, na kamfo bi akyerɛ nea enti.',
          title: 'Hwɛ A ne B mu'
        },
        'compare-history': {
          body: 'Fa [projects or approaches] adwuma a wɔyɛɛ wɔ [time range] mu toto ho, na yi nsɛm a ɛda so ara hia.',
          title: 'Fa adwuma a atwam toto ho'
        },
        'summarize-differences': {
          body: 'Bɔ [tool 1] ne [tool 2] nsɛm a ɛsono no tiawa ma [use case] wɔ tabo mu: tumi, boɔ, mmɔden, ne asiane.',
          title: 'Bɔ nnwuma ntam nsɛm tiawa'
        },
        'root-cause': {
          body: 'Yɛ [symptom] nhwehwɛmu na pae ntini ne nkaeɛ mu. Ma hypothesis biara, kyerɛ nhwɛso a ɛbɛkyerɛ sɛ ɛnyɛ nokware.',
          title: 'Pae ntini ne nsɛnkyerɛnne mu'
        },
        'measure-claim': {
          body: 'Me kasa no yɛ [claim]. Kyerɛ measure pɛpɛɛpɛ a ɛbɛkyerɛ sɛ ɛyɛ nokware anaa ɛnyɛ, na yɛ, na bɔ nɔma no.',
          title: 'Dane claim no yɛ nhwɛso'
        },
        'clarify-scope': {
          body: 'Ansa na woayɛ [task], bisa me nsɛmmisa nnum a mmuae bɛsesa nhyehyɛe no kɛse.',
          title: 'Kyerɛ nsɛm mu ansa na woasi'
        },
        'challenge-assumptions': {
          body: 'Listee nyinaa nhwehwɛmu a ɛyɛn plan yi bɛka [area] ho. Hyɛ no nsɛnkyerɛnneɛ a wɔbɛ soɔ no ne a wɔbɛ guess.',
          title: 'Bɛka nhwehwɛmu a wɔbɛ fiam'
        },
        'whats-missing': {
          body: 'Deɛn na ɛte [goal] wɔ se wɔde aseɛ? Ka aseɛtwee a wɔde nhyɛ mu, test, akwankyerɛ ne nhyɛ ho nsɛnkyerɛnneɛ no separately.',
          title: 'Deɛn na ɛte si'
        },
        'decision-record': {
          body: 'Kyerɛw decision record a ɛfiri [decision]: nhwehwɛmu, nhwehwɛ a wɔbɛ kyerɛ, aha, esi a ɛbɛ follow, ne deɛn a ɛbɛ sɛ ɛkyerɛ ase.',
          title: 'Kyerɛw decision record'
        },
        'second-opinion': {
          body: 'Sɛ ɛyɛ ono a ɛgyinaa [plan or code] nhwehwɛ. Afe hɔ na wɔbɛ bet se ɛbɛ b broke first, na deɛn na ɛyɛn yi nso bo a ɛtumi?',
          title: 'Nhyɛ nhwehwɛ a ɛfiri mfrɛ'
        },
        'plan-my-day': {
          body: 'Hyɛ adwuma a ɛda nsɛn mu yi soɔ by impact, na yɛw nnansa deɛn mmiɛnsa a ɛfiri aseɛnde yi, ne deɛn na ɛdeɛn no.',
          title: 'Plan nnansa yi'
        },
        'summarize-thread': {
          body: 'Bɛka nkasa yi: decisions a wɔbɛ yɛ, nsɛnkyerɛnneɛ a ɛda nsɛn mu, ne deɛn a ɛbɛ kɔ soo. Ɛnna ɛw 150 words ase.',
          title: 'Bɛka thread yi nkasa'
        },
        'draft-reply': {
          body: 'Kyerɛw nsɛm a ɛbɛ kɔ [message] soɔ, wɔ nneɛn voice: short, factual, nnyɛ filler bi. Ka deɛn baako a ɛte si a ɛfiri wɔn hɔ.',
          title: 'Kyerɛw nsɛm'
        },
        checklist: {
          body: 'Sɛ [goal] ye checklist a ɛgyinaa nhwehwɛmu, deɛn mu bi a ɛde verification step, ɛnti na hwee bi nnyɛ deɛn a wɔbɛ mark se ɛtumi ase.',
          title: 'Sɛ yi ye checklist'
        },
        'meeting-notes': {
          body: 'Sɛ akwankyerɛ yi ye adwuma, deɛn mu bi a wɔ owner ne next step, na hwɛ deɛn na ɛte si a ɛnyɛ gyinaa.',
          title: 'Akwankyerɛ → adwuma'
        },
        'resume-work': {
          body: 'Kan project yi sebea yi nneɛn yi, na ka kyerɛndeɛn no ara a wɔn gyae, deɛn a wɔbɛ soɔ, ne next step baako.',
          title: 'Kɔ soo a wɔn gyae'
        },
        'find-open-todos': {
          body: 'Hwehwɛ project yi mu hɔ TODO, FIXME ne code paths a ɛhalf nsɔ, na hyɛ no by risk a ɛbɛ bae wɔn gyinaa.',
          title: 'Hwehwɛ adwuma a ɛda nsɛn mu'
        },
        'recap-session': {
          body: 'Bɛka nkasa a ɛkɔ [topic] soɔ: deɛn a ɛbɛ sɛ ɛkyerɛw disk soɔ, deɛn a ɛka nka ara, ne deɛn na ɛte si a ɛdeɛn hɔ nhyɛ.',
          title: 'Bɛka nkasa a ɛkɔ soɔ'
        },
        'catch-up-changes': {
          body: 'Kyerɛndeɛn deɛn a ɛkyerɛw repo yi mu se [date or commit] nii, na no nsɛnkyerɛnneɛ behaviour changes ne refactors ne formatting.',
          title: 'Hwɛ nkyerɛwee foforo'
        },
        'restore-context': {
          body: 'Siesie me nsɛm ho nimdeɛ ma [task] firi repo ne nkyerɛwee mu: neyɛ dɛn, sεnea wɔsɔre no, ne baabi a ɛyɛ mmerɛ.',
          title: 'Siesie me nimdeɛ'
        },
        'code-review': {
          body: 'Hwɛ nkyerɛwee foforo no sɛ ɛde asɛm bi aba, anaa sɛ ɛgyina hɔ pɛ. Ka nkyerɛwee no ho asɛm, fua ne krataa ne line no.',
          title: 'Hwɛ koodu'
        },
        'implementation-plan': {
          body: 'Kyerɛw dwumadie nhyehyɛe tiawa ansa na woaka koodu no: krataa, nkyerɛwee nkyekyɛmu, nsɛm a ɛbɛba, ne sεnea wɔbɛhwehwɛ mu.',
          title: 'Dwumadie nhyehyɛe'
        },
        'explain-this': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Kyerɛ koodu yi'
        },
        'write-tests': {
          body: 'Kyerɛw nsɔhwɛ a nkyerɛwee yi hia, efiri baabi a ɛnyɛ pɛ ansa na woasiesie no. Yɛ nsɔhwɛ no na kyerɛ me nea ɛbaa.',
          title: 'Kyerɛw nsɔhwɛ a ɛhia'
        },
        'find-bug': {
          body: 'Hwehwɛ sεdeɛ [symptom] yi baa. Yɛ adwene koro kakra, hwehwɛ mu anaa gyae no, na ɛnna siesie koodu no.',
          title: 'Hwehwɛ mfomso no'
        },
        'tighten-diff': {
          body: 'Ma nkyerɛwee yi nyɛ ketewa na ɛyɛ asɛm no. Kyerɛ nea wo bɛgya fii hɔ ne nea nti.',
          title: 'Ma diff no nyɛ ketewa'
        },
        'scaffold-feature': {
          body: 'Siesie [feature] firi ase kɔ ase: data model, baabi a ɛfi, nsɔhwɛ ne nkyerɛwee. Ma krataa biara a wobɛyɛ no din.',
          title: 'Siesie feature'
        },
        'write-readme': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Kyerɛw README'
        },
        'api-endpoint': {
          body: 'Yɛ endpoint ma [resource]: route, validation, mfomso ne nsɔhwɛ koro ma biara. Di dwumadie a ɛwɔ hɔ no so.',
          title: 'Yɛ endpoint'
        },
        'ui-component': {
          body: 'Yɛ [component] firi nea ɛwɔ hɔ: loading, empty, error ne full, ne keyboard access.',
          title: 'Yɛ UI component'
        },
        'sample-data': {
          body: 'Yɛ sample data a ɛyɛ nokware ma [entity]: rows 20 a ɛkyerɛ baabi a UI no bɛka ho asɛm.',
          title: 'Yɛ sample data'
        },
        'rename-across': {
          body: 'Sɛ [old name] kɔ [new name] wɔ hɛn na wɔ yɛn nyina, a ɛnka ho nkyerɛwee, akwan nhwehwɛmu ne nhwehwɛmu ase. De nhwehwɛmu no ara kyerɛ de yɛ edit a na ɛyɛ.',
          title: 'Sɛ nkɔ nka code nyina'
        },
        'extract-function': {
          body: 'Yɛ [block] yi mu wɔ function a ɛwɔ din a ɛfa nhɛ. Fa nhwehwɛmu no bɛkɛ no ara na kyerɛ de din no ɛdeɛ.',
          title: 'Yɛ function yi mu'
        },
        'migrate-api': {
          body: 'Fa [call site] kɔ [new API]. De nhwehwɛmu gyegyene a ɛbɛka no nyina ara kyerɛ, na nhɛ bi a ɛfa nhɛ no ara de nhɛ biara nhɛ.',
          title: 'Fa kɔ API a ɛfie'
        },
        'update-deps': {
          body: 'Sɛ [dependency] kɔ nka a ɛfie a ɛbɛka no nhyɛnɛ, yɛ nhwehwɛmu no, na kyerɛ de ah broke a ne diff a de fix no.',
          title: 'Sɛ dependencies'
        },
        'format-pass': {
          body: 'Yɛ formatter no wɔ [path] wɔ commit a ɛfa bi a ɛbɛka no nko ara na wɔ nhwehwɛmu a ɛbɛka no nhyɛnɛ no tumi kyerɛ. Kyerɛ de diff no ye formatting nko ara.',
          title: 'Formatting nko ara pass'
        },
        'tour-codebase': {
          body: 'Ma me nnwuma a ɛbɛka code a yi nkyerɛ: files a ɛbɛnsa nnwuma a ɛfa nka yi mu no, wɔ nhyehwɛm a ɛdeɛ, de biara de ɔdeɛ.',
          title: 'Kyerɛ code a yi nkyerɛ'
        },
        'teach-concept': {
          body: 'Kyerɛ me [concept] a ɛfiri de nnwuma a mete wɔ [related thing] so, de ɛnka ho ɛdeɛ bi a wɔ nyɛ mu, de ɛnka ho ɛdeɛ bi a ɛbɛ ba.',
          title: 'Kyerɛ me nnwuma a'
        },
        'trace-dataflow': {
          body: 'Hwe [value] de ɛfi hɛn na ɛfi bae kɔ hɛn na wɔ a ɛde a wɔ a ɛkyerɛ. De biara a ɛbɛka no din a ɛfa file ne function.',
          title: 'Hwe data a ɛkɔ flow'
        },
        'quiz-me': {
          body: 'Bisa me [topic] de nsɔmfua a ɛbɛnsa a ɛbɛka no yɛ dɔɔ, na kyerɛ de nsɔmfua a mfa.',
          title: 'Bisa me'
        },
        'reading-list': {
          body: 'Ma me nhwehwɛmu a ɛkɔ akwankyerɛ a ɛfiri [topic]: de nhwehwɛmu a ɛfie no ara kyerɛ, de biara a ɛdeɛ no de nnwuma a ɛdeɛ a ɛnye.',
          title: 'Kyerɛ nhwehwɛmu a ɛkɔ akwankyerɛ'
        },
        'profile-hotpath': {
          body: 'Hwɛ [path or function] na kyerɛ de afo a ɛbɛnsa a ɛbɛka no yi ase a ɛfa nka a ɛbɛnsa yi mu abɔn. Sɛ biribi o biribi ara ɛnyɛ kɔ de measurement no de a ɛbɛka no a ɛbɛka no.',
          title: 'Hwɛ path a ɛbɛka no yi mu'
        },
        'reduce-tokens': {
          body: 'Dum token a ɛde [prompt or request] no baako, ɛfa abɔn, ɛgya nnwuma a ɛbɛka a ɛde answer no yɛ. Kyerɛ de ɛna a ɛfiri no ne de ɛna a ɛbae.',
          title: 'Dum token a ɛde'
        },
        'cache-plan': {
          body: 'Design cache a ɛfa [call]: key, invalidation, staleness a ɛbɛ bae, ne nhɛ a ɛkyerɛ de stale read bi a ɛsɛ sɛn.',
          title: 'Yɛbɛka cache'
        },
        'query-tuning': {
          body: 'Yɛbɛ [query] yɛnnyɛ, wɔ nhwehwɛmu plan no nhwehwɛmu na ɛfiri ase ne ase. Sɛ plan no bɛtenkasa a, ka kwan na gyae.',
          title: 'Tune query no'
        },
        'bundle-size': {
          body: 'Kyerɛ deɛ a ɛde [bundle] kɔ [size] yi, na esi no a wɔayɛ nsɔhwɛ. Kyerɛ nkyerɛnkyerɛnkyerɛnkyerɛnkyerɛ a size no differensi.',
          title: 'Yɛnhyɛ bundle no'
        },
        'set-tone': {
          body: 'Ama yɛi ara, ansa wɔ [tone, e.g. blunt and short] mu. Fa code ne commits siei wɔ English.',
          title: 'Bɛ tone no'
        },
        'set-format': {
          body: 'Ansɛ ne result no ansa, na ɛyɛ nkyerɛnkyerɛnkyerɛ nkyerɛ a ɛfa ho. Nnyɛ nhyehyɛɛ, nnyɛ summary wɔ ewi.',
          title: 'Bɛ answer format no'
        },
        'define-boundaries': {
          body: 'Kae deɛ rules a ɛwɔ ha project yi: dɛɛnne [do this] dɛ, [do that] dɛ. Fa no bɛ yɛnnyɛ a wɔbisa akyerɛ.',
          title: 'Kyerɛ deɛ a ɛsɛ ne deɛ a ɛsɛ'
        },
        'remember-context': {
          body: 'Fa ha deɛ wɔ context a ɛbɛ tenetenn: [fact]. Fa no nsɛ wɔ nnansa a ɛbɛkɔ a ɛyɛ nhyia a wɔbisa.',
          title: 'Kae context yi'
        },
        'explain-my-style': {
          body: 'Kan nkyerɛnkyerɛnkyerɛnkyerɛnkyerɛ a ɛdi mu, kyerɛ deɛ a ɛyɛnnyɛ akwankyerɛ ɛnne nkyerɛnkyerɛnkyerɛnkyerɛnkyerɛ mu, na ka me deɛ a ɛsɛ sɛ ɛyɛnnyɛnkyerɛ a ɛbɛ sɛ ɛfa ho.',
          title: 'Kan akwankyerɛ me yi'
        },
        'release-checklist': {
          body: 'Kyerɛ release checklist a ɛwɔ [version]: deɛ a ɛgyinaa ho ahyɛ, deɛ a ɛbɛ kɔ, deɛ a ɛbɛ kyerɛ, ne deɛ a ɛde rollback a.',
          title: 'Ntintim ho nhwɛ'
        },
        'migration-plan': {
          body: 'Kyerɛ migration plan a ɛwɔ [change]: nhwehwɛmua a ɛkɔ akyerɛ, deɛ a ɛbɛ run nna ɛyɛ nhyia, ne deɛ a ɛfa no bɛkyerɛ deɛ a ɛbɛgyinaa ho ahyɛ.',
          title: 'Ntu ho nhyehyɛe'
        },
        'test-plan': {
          body: 'Kyerɛ test plan a ɛwɔ [feature]: cases a ɛbɛ pa a ɛfa, test biako bi a ɛkɔ nnansa, ne deɛ a ɛbɛ kyerɛ ansa.',
          title: 'Nsɔhwɛ ho nhyehyɛe'
        },
        'risk-register': {
          body: 'Kyerɛ [plan] akwankyerɛ a ɛwɔ: deɛ a ɛbɛ sɛ, deɛ a ɛbɛ hwee, ne deɛ a ɛbɛ kyerɛ kwan a ɛkyerɛ deɛnne.',
          title: 'Asiane nhoma'
        },
        'rollback-plan': {
          body: 'Kyerɛ rollback plan a ɛwɔ [change]: nhwehwɛmua a ɛbɛ kɔ akyerɛ, data a ɛsɛ sɛ ɛgyinaa ho ahyɛ, ne deɛ a ɛfa no bɛkyerɛ deɛ rollback no nyɛ adwuma.',
          title: 'Nsankɔ ho nhyehyɛe'
        },
        'debug-repro': {
          body: 'Yɛ [bug] a ɛyɛ ketwaa a ɛkyerɛ asɛm no na kyerɛ sɛ ɛnyɛ adwuma. Mma yɛmfa ho mma ansa na repro no ayɛ den.',
          title: 'Yɛ repro'
        },
        'read-stacktrace': {
          body: 'Kenkan stack trace yi, ma frame a ɛdi kan a ɛyɛ yɛn dea din, na ka sɛ code no wɔ state bɛn wɔ saa berɛ no.',
          title: 'Kenkan stack trace no'
        },
        'flaky-test': {
          body: 'Hwe sɛdeɛ [test] no nni anim: ɛyɛ timing, shared state anaa environment? Ma nyansa a ɛkyerɛ no, na fa ho yɛ ade.',
          title: 'Siesie test a ɛnyɛ den'
        },
        'env-diff': {
          body: 'Twitwa environment a [thing] no yɛ adwuma wɔ hɔ ne baabi a ɛnyɛ adwuma: versions, paths, env vars, permissions.',
          title: 'Twitwa environments'
        },
        'recover-state': {
          body: 'Saa state yi asɛe: [symptom]. Hwe nea ɛda so, fa so, na siesie biara kɛkɛ a wubetumi ahwɛ mu.',
          title: 'Siesie state a asɛe'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agyɛnt',
    running: 'Ɛrekɔ so',
    stop: 'Gyae',
    dismiss: 'Yi firi hɔ',
    coding: {
      title: 'Adwuma dua',
      noBranch: 'Branch biara nni hɔ',
      detached: 'Ate fi',
      clean: 'Tew',
      review: 'Hwɛ mu',
      close: 'Ka',
      openChanges: 'Bue Nsakrae',
      openFile: 'Bue Fael',
      stage: 'Sie',
      unstage: 'Yi firi sie',
      stageAll: 'Sie nyinaa',
      viewAsTree: 'Hwɛ sɛ dua',
      viewAsList: 'Hwɛ sɛ list',
      revert: 'San kɔ',
      revertAll: 'San kɔ nyinaa',
      revertConfirm: 'Po fael yi nsakrae na san fa no si committed tebea? Wontumi nsan nsiw eyi.',
      revertAllConfirm: 'Po nsakrae nyinaa na san fa fael nyinaa si committed tebea? Wontumi nsan nsiw eyi.',
      staged: 'Asie',
      noChanges: 'Nsakrae biara nni hɔ',
      notRepo: 'Ɛnyɛ git repository',
      noDiff: 'Diff biara nni hɔ',
      scopeUncommitted: 'Wɔankɔm',
      scopeBranch: 'Brankyɛ',
      scopeLastTurn: 'Ntwa a etwaa',
      commit: 'Kɔmmit',
      commitAndPush: 'Kɔmmit & Push',
      generateCommitMessage: 'Bɔ kɔmmit asɛm',
      stopGenerating: 'Gyae bɔbɔ',
      createPr: 'Bɔ PR',
      openPr: 'Bue PR',
      ghMissing: 'Fa GitHub CLI (gh) si hɔ na kɔ mu de bue PRs',
      agentShip: 'Bisa OpenAmer ma ɔnbue PR',
      agentShipPrompt:
        'Hwɛ nsakrae a ɛwɔ hɔ, kɔmmit wɔn wɔ conventional-commit nkrasɛm pefee mu, push branch no, na bue pull request.',
      newBranch: 'Branch foforo',
      worktrees: 'Doko adwuma',
      commitPlaceholder: 'Nsɛm (⌘↵ de sie)',
      changed: count => `${count} asesa`,
      ahead: count => `${count} di anim`,
      behind: count => `${count} aka akyi`,
      branchOffFrom: base => `Nsa foforo fi ${base}`,
      switchTo: branch => `Kɔ ${branch} so`,
      switchFailed: branch => `Antumi ankɔ ${branch} so`
    },
    background: count => `${count} Akyiri`,
    subagents: count => `${count} Ɔboafo kumaa${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Adwuma ${done}/${total}`,
    exit: code => `firi mu ${code}`
  },
  updates: {
    stages: {
      idle: 'Yɛrehyɛ ase…',
      prepare: 'Yɛrehyɛ ase…',
      fetch: 'Ɛredownload…',
      pull: 'Yɛabɛn…',
      pydeps: 'Yɛrewie…',
      update: 'Yɛreupdate OpenAmer…',
      rebuild: 'Yɛresan si desktop app no…',
      restart: 'OpenAmer rehyɛ ase bio…',
      done: 'Nsesaeɛ no awie',
      manual: 'Nsesaeɛ fi wo terminal so',
      guiSkew: 'Nsesaeɛ desktop app no',
      error: 'Nsesaeɛ no agyae'
    },
    checking: 'Rehwehwɛ nsesaeɛ…',
    checkFailedTitle: 'Entumi nhwɛ nsesaeɛ',
    tryAgain: 'Sɔ hwɛ bio',
    notAvailableTitle: 'Nsesaeɛ nni hɔ',
    unsupportedMessage: 'OpenAmer version yi ntumi nsesa no ankasa fi app no mu.',
    connectionRetry: 'Hwɛ wo connection na sɔ hwɛ bio.',
    latestBody: 'Woreyɛ adwuma wɔ version foforɔ no so.',
    latestBodyBackend: 'Backend no reyɛ adwuma wɔ version foforɔ no so.',
    allSetTitle: 'Woyɛ krado',
    availableTitle: 'Nsesaeɛ foforɔ wɔ hɔ',
    availableBody: 'OpenAmer version foforɔ ayɛ krado sɛ wɔbɛsɛn.',
    availableTitleBackend: 'Backend nsesaeɛ wɔ hɔ',
    availableBodyBackend: 'OpenAmer backend a wɔabɔ no version foforɔ ayɛ krado sɛ wɔbɛsɛn.',
    availableBodyNoChangelog: 'Version foforɔ ayɛ krado. Release notes nni hɔ ma install type yi.',
    updateNow: 'Nsesaeɛ no seisei',
    maybeLater: 'Ebia akyiri',
    manualTitle: 'Siesie fi wo terminal',
    manualBody: 'Wode OpenAmer sii command line so, enti updates no yɛ adwuma wɔ hɔ nso. Fa eyi gu wo terminal mu:',
    manualPickedUp: 'OpenAmer bɛnya version foforo no bere a wobɛbue no.',
    guiSkewTitle: 'Siesie desktop app no',
    guiSkewBody:
      'Wɔsiesiee backend no, nanso desktop app package yi ansesa. Siesie anaa san si OpenAmer desktop app no (wo AppImage / .deb / .rpm) sɛnea ɛbɛhyia.',
    copy: 'Kɔpi',
    copied: 'Wɔakɔpi',
    done: 'Awie',
    applyingBody:
      'OpenAmer updater no bɛfa so wɔ ne window ankasa mu na ɛbɛbue OpenAmer bio ankasa bere a ɛwie. Yɛsrɛ wo, nnue OpenAmer bio wo ara bere a ɛresiesie no.',
    applyingBodyBackend:
      'Remote backend no de update no reyɛ adwuma na ɛbɛsan ahyɛ ase. OpenAmer bɛsan asɔ mu ankasa bere a ɛaba bio.',
    applyingClose: 'Window yi bɛto mu bere a update no reyɛ adwuma, na OpenAmer bɛbue ankasa.',
    errorTitle: 'Update no anwie',
    errorBody: 'Ɛnyɛ hwee — biribiara anhwere. Wobɛtumi asan asɔ seisei.',
    notNow: 'Ɛnyɛ seisei',
    applyStatus: {
      preparing: 'Wɔresiesie backend…',
      pulling: 'Backend no resiesie…',
      restarting: 'Backend no resan ahyɛ ase sɛ ɛbɛfa update no…',
      notAvailable: 'Update no nni hɔ ma backend yi.',
      failed: 'Backend update no annyɛ yie.',
      noReturn: 'Backend no san ba online. Ebia update no amma awie — hwɛ backend host no.'
    },
    appErrors: {
      updateLocked:
        'Update no agyae: OpenAmer window foforo anaasɛ terminal a ɛresɔ openamer no da so ara kura install yi mu. Ka no na san sɔ hwɛ.',
      updateFailed: 'Update no amma awie. Mma ho mfere — biribiara anyera. Wobɛtumi asɔ hwɛ bio seesei.'
    },
    moreChanges: count => `+ nsakrae foforo ${count}${count === 1 ? '' : 's'} ka ho.`
  },
  install: {
    stageStates: {
      pending: 'Ɛda so',
      running: 'Ɛresɔ install',
      succeeded: 'Awie',
      skipped: 'Wɔatwa so',
      failed: 'Antumi'
    },
    oneTimeTitle: 'OpenAmer hia install prɛko',
    installCommand: 'Install ahyɛde',
    copyCommand: 'Kɔpi ahyɛde',
    viewDocs: 'Hwɛ install docs',
    installTo: 'Bɛsɔ install wɔ',
    retryAfterRun: "M'ayɛ no -- san sɔ hwɛ",
    setupChoiceTitle: 'Siesie OpenAmer Desktop',
    setupChoiceDesc: 'Ka app yi kɔ OpenAmer gateway a wonya no dedaw ho, anaasɛ sɔ OpenAmer wɔ computer yi so.',
    connectExistingTitle: 'Ka OpenAmer a ɛwɔ hɔ dedaw ho',
    connectExistingShort: 'Ka de a ɛwɔ hɔ dedaw',
    connectExistingDesc: 'Fa remote backend a ɛwɔ session token anaasɛ browser sign-in. Local install biara rensi.',
    installLocalTitle: 'Sɔ OpenAmer wɔ local',
    installLocalDesc: 'Twea OpenAmer, bɔ Python environment ma no, na fa backend no di dwuma wɔ kompyuta yi so.',
    localStartUnavailable: 'Local installation no antumi anhyɛ ase. Restart OpenAmer Desktop na san sɔ hwɛ.',
    remoteSetupTitle: 'Ka OpenAmer a ɛwɔ hɔ dedaw no ho.',
    remoteSetupDesc: 'Hyɛ wo gateway URL no mu. OpenAmer Desktop bɛhunu sɛ ɛhia token anaasɛ browser sign-in.',
    remoteUrlDesc: 'Fa OpenAmer gateway no base URL no di dwuma, ka https:// ho bere a ɛwɔ remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ɛrehunu gateway authentication...',
    probeError: 'Antumi andu OpenAmer gateway no so.',
    identityProvider: 'wo identity provider',
    authSignedIn: 'Browser sign-in no awie.',
    connected: 'Wɔaka ho.',
    signIn: 'Kɔ mu',
    enterUrlFirst: 'Hyɛ gateway URL bi mu kan.',
    signInIncomplete: 'Sign-in window no toom ansa na authentication no awie.',
    tokenDesc: 'Paste session token no fi remote gateway .env file no mu.',
    incompleteSignInTest: 'Kɔ mu ansa na woasɔ OAuth-gated gateway yi hwɛ.',
    incompleteTokenTest: 'Hyɛ session token ansa na woasɔ gateway yi hwɛ.',
    testConnection: 'Sɔ nkitahodi hwɛ',
    applyRemote: 'Fa di dwuma na san connect',
    backToSetup: 'San kɔ',
    failedTitle: 'Instɔl antumi anyɛ yie',
    settingUpTitle: 'Wɔrehyehyɛ OpenAmer Agent',
    finishingTitle: 'Wɔredi awiei',
    failedDesc:
      'Instɔl anammɔn no mu biako antumi anyɛ yie. Wɔ Windows so, eyi betumi aba sɛ OpenAmer CLI foforo anaa desktop instance bi reyɛ adwuma. Gyae OpenAmer instance biara a ɛreyɛ adwuma, na san sɔ hwɛ. Hwɛ nsɛm a ɛwɔ ase ha anaa desktop log no mu ma transcript no nyinaa.',
    activeDesc:
      'Eyi yɛ nhyehyɛe a wɔyɛ no prɛko pɛ. OpenAmer installer no redownload dependencies na ɛrehyehyɛ wo mfiri no. Nneɛma a ɛbɛba akyi no bɛfa saa step yi so.',
    fetchingManifest: 'Ɛrete installer manifest...',
    error: 'Mfomso',
    hideOutput: 'Fa installer output sie',
    showOutput: 'Kyerɛ installer output',
    noOutput: 'Output biara nni hɔ daa.',
    cancelling: 'Wɔretwa mu...',
    cancelInstall: 'Twa install no mu',
    transcriptSaved: 'Wɔasie transcript nyinaa wɔ',
    copiedOutput: 'Wɔakɔpi!',
    copyOutput: 'Kopi output',
    reloadRetry: 'San load na san sɔ hwɛ',
    remoteUrlTitle: 'URL ɔfie ɔdɔ',
    authTitle: 'Adanse',
    tokenTitle: 'Tɔken nhyɛm',
    pasteSessionToken: 'Tɔken nhyɛm ha nsɛm',
    unsupportedDesc: platform =>
      `Wɔntumi nyɛ nhyehyɛe no ankasa bere a wubue no nea edi kan wɔ ${platform} so seesei. Bue Ahyɛde Ntamgyinafo na yɛ ahyɛde a ɛwɔ ase ha no, na san bue app yi. Sɛ wosan bue no akyiri yi a, ɛrenhia sɛ woyɛ anammɔn yi.`,
    authNeedsOauth: provider => `Kɔ mu wɔ ${provider} mu ansa na woasɔ gateway yi hwɛ.`,
    signInWith: provider => `Kɔ mu wɔ ${provider} mu`,
    testSucceeded: (baseUrl, version) => `Woaka ${baseUrl}${version ? ` (${version})` : ''} ho.`,
    progress: (completed, total) => `${completed} wɔ ${total} anammɔn mu awie`,
    currentStage: stage => ` -- seisei: ${stage}`,
    lines: count => `${count} nsɛn${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ma yɛnhyehyɛ wo wɔ OpenAmer Agent mu',
    headerDesc: 'Bɔ model provider na fi kasa. Pii yɛ click baako.',
    preparingInstall: 'OpenAmer rewie install. Wei taa gye simma baako ase wɔ first run.',
    starting: 'OpenAmer refi ase…',
    lookingUpProviders: 'Yɛrehwehwɛ providers...',
    collapse: 'Kata so',
    otherProviders: 'Providers afoforo',
    haveApiKey: 'Mewɔ API key',
    chooseLater: 'Mɛpaw provider bi akyiri yi',
    recommended: 'Wɔkamfo',
    connected: 'Wɔabɔ',
    featuredPitch: 'Subscription baako, frontier models 300+ — kwan a wɔkamfo sɛ wɔfa so run OpenAmer',
    fireworksPitch: 'Model API tẽẽ — frontier models a Fireworks hwɛ so',
    openRouterPitch: 'Key baako, models ɔha pii — default pa',
    apiKeyOptions: {
      fireworks: {
        short: 'Model API tẽẽ',
        description: 'Kwan tẽẽ kɔ models a Fireworks AI hwɛ so'
      },
      openrouter: {
        short: 'Key baako, models pii',
        description: 'Ɛhwɛ models ɔha pii so wɔ key baako akyi. Default pa ma install foforo.'
      },
      openai: {
        short: 'GPT ahodoɔ models',
        description: 'Kwan tẽẽ kɔ OpenAI models'
      },
      gemini: {
        short: 'Gemini nhwɛsoɔ',
        description: 'Kwan tẽẽ kɔ Google Gemini nhwɛsoɔ so.'
      },
      xai: {
        short: 'Grok nhwɛsoɔ',
        description: 'Kwan tẽẽ kɔ xAI Grok nhwɛsoɔ so.'
      },
      local: {
        short: 'wo ara host',
        description:
          'Kyerɛ OpenAmer kɔ local anaa wo ara host OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'San kɔ sign in',
    getKey: 'Nya safoa',
    replaceCurrent: 'Sesa value a ɛwɔ hɔ',
    pasteApiKey: 'Paste API safoa',
    localApiKeyPlaceholder: 'API safoa (optional — sɛ wo endpoint hia bi nkoaa)',
    couldNotSave: 'Entumi annye credential no anto.',
    connecting: 'Ɛrekɔ connect',
    update: 'Sesa',
    flowSubtitles: {
      pkce: 'Bue wo browser ma wo sign in, na ɛkɔ so ha',
      device_code: 'Bue verification page wɔ wo browser mu — OpenAmer bɛconnect ara kwa',
      external: 'Sign in pɛ wɔ wo terminal mu, na san bra chat'
    },
    signInFailed: 'Sign-in no antumi. Sɔ hwɛ bio.',
    pickDifferentProvider: 'Yi provider foforɔ',
    authorizeThere: 'Ma OpenAmer kwan wɔ hɔ.',
    copyAuthCode: 'Kɔpi tumi koodu no na paste no ase.',
    pasteAuthCode: 'Paste tumi koodu',
    reopenAuthPage: 'Bue tumi kratafa no bio',
    reopenSignInPage: 'Bue bra mu kratafa no bio',
    waitingAuthorize: 'Yɛretwɛn wo ma woama tumi...',
    signedIn: 'Makɔ mu',
    reopenVerification: 'Bue nhwɛso kratafa no bio',
    copy: 'Kɔpi',
    freeTier: 'Free gyinapɛn',
    change: 'Sesa',
    startChatting: 'Fi ase',
    defaultModel: 'Modɛl a ɛfa',
    free: 'Apatase',
    pro: 'Mfoto',
    startingSignIn: provider => `Yɛrefi ase kɔ mu ama ${provider}...`,
    verifyingCode: provider => `Yɛresɔ wo koodu hwɛ wɔ ${provider} mu...`,
    connectedProvider: provider => `${provider} aka ho`,
    connectedPicking: provider => `${provider} aka ho. Yɛrepaw model a ɛyɛ default...`,
    signInWith: provider => `Kɔ mu wɔ ${provider} mu`,
    openedBrowser: provider => `Isayi ${provider} brauzerda ochdik.`,
    autoBrowser: provider =>
      `Isayi ${provider} brauzerda ochdik. OpenAmer ni u yerda tasdiqlang va avtomatik tarzda ulanasiz — nusxalash yoki joylashtirish shart emas.`,
    externalPending: provider =>
      `${provider} o'zining CLI orqali kiradi. Ushbu buyruqni terminalda ishga tushiring, so'ng qaytib kelib "Kirishni yakunladim" ni tanlang:`,
    deviceCodeOpened: provider => `Isayi ${provider} brauzerda ochdik. Ushbu kodni u yerga kiriting:`,
    price: (input, output) => `Mtok uchun ${input} kirish / ${output} chiqish`,
    docs: provider => `${provider} hujjatlari`
  },
  modelPicker: {
    title: 'Sesa model',
    current: 'seesei:',
    unknown: '(yennim)',
    search: 'Sɔn providers ne models...',
    noModels: 'Yennya model biara.',
    addProvider: 'Ka provider ho',
    loadFailed: 'Antumi amma nhwɛsoɔ',
    noAuthenticatedProviders: 'Aboafoɔ a wɔasi wɔn so dua nni hɔ.',
    proNeedsSubscription: 'Pro nhwɛsoɔ hia OpenAmer subscription a wɔatua ka.',
    free: 'Kwa',
    freeTier: 'Kwa gyinapɛn',
    priceTitle: 'Input / Output boɔ wɔ token ɔpepem biara mu',
    wasPrice: 'na ɛyɛ',
    pro: 'Mfoto'
  },
  modelVisibility: {
    title: 'Nhwɛsoɔ',
    search: 'Hwehwɛ nhwɛsoɔ',
    noAuthenticatedProviders: 'Aboafoɔ a wɔasi wɔn so dua nni hɔ.',
    addProvider: 'Fa ɔboafo ka ho…'
  },
  shell: {
    windowControls: 'Mfɛnsere nkɔntrɔl',
    paneControls: 'Paan nkɔntrɔl',
    appControls: 'App nkɔntrɔl',
    modelMenu: {
      search: 'Hwehwɛ nhwɛsoɔ',
      noModels: 'Wonnya nhwɛsoɔ biara',
      editModels: 'Sesa Nhwɛsoɔ…',
      refreshModels: 'Sɔ nhwɛsoɔ bio',
      fast: 'Ntɛm'
    },
    modelOptions: {
      noOptions: 'Model yi ho nhyehyɛe biara nni hɔ',
      options: 'Nhyehyɛe',
      thinking: 'Adwene',
      fast: 'Ntɛm',
      effort: 'Mmɔden',
      minimal: 'Kakraa bi',
      low: 'Baa',
      medium: 'Mfinimfini',
      high: 'Soro',
      xhigh: 'Soro kɛseɛ',
      max: 'Ɛduru',
      ultra: 'Ɛduru paa',
      updateFailed: 'Model nhyehyɛe nsakrae antumi',
      fastFailed: 'Ntɛm mode nsakrae antumi'
    },
    gatewayMenu: {
      gateway: 'Ɛkwan',
      connected: 'Ɛabɔ',
      connecting: 'Ɛrebɔ',
      inferenceReady: 'Inference ayɛ krado',
      inferenceNotReady: 'Inference nyɛ krado',
      checkingInference: 'Ɛrehwɛ inference',
      disconnected: 'Nkabom nni',
      openSystem: 'Bue system panel',
      recentActivity: 'Nnansa yi nsɛm',
      viewAllLogs: 'Hwɛ logs nyinaa →',
      messagingPlatforms: 'Nkrasɛm platform ahodoɔ',
      offline: 'Anɔpa online',
      connection: label => `Ulanish: ${label}`
    },
    approvalMode: {
      title: 'Penim kwan',
      manual: 'Nsa so',
      manualDescription: 'Bisa ansa na wɔayɛ adwuma a ɛhia nnye',
      smart: 'Nyansafoɔ',
      smartDescription: 'Hwɛ adwuma ankasa na bisa bere a ɛhia',
      off: 'Dum',
      offDescription: 'Di dwuma a wɔmmisa nnye',
      ariaLabel: mode => `Tasdiqlash rejimi: ${mode}`
    },
    statusbar: {
      unknown: 'Wonnim',
      restart: 'San hyɛ aseɛ',
      update: 'Nsesa',
      updateInProgress: 'Nsesa rekɔ so',
      closeCommandCenter: 'Kata Command Center so',
      openCommandCenter: 'Bue Command Center',
      showTerminal: 'Kyerɛ terminal',
      hideTerminal: 'Sie terminal',
      gateway: 'Ɛkwan',
      gatewayReady: 'Krado',
      gatewayNeedsSetup: 'Hia nhyehyɛe',
      gatewayChecking: 'Ɛrehwɛ',
      gatewayConnecting: 'Ɛreka abom',
      gatewayOffline: 'Ɛnni intanɛt so',
      gatewayRestarting: 'Ɛrefi ase bio…',
      gatewayTitle: 'OpenAmer inference gateway tebea',
      agents: 'Agyɛntfoɔ',
      closeAgents: 'Ka agyɛntfoɔ so',
      openAgents: 'Bue agyɛntfoɔ',
      openCron: 'Bue Cron adwuma',
      openWebhooks: 'Bue webhooks',
      starmap: 'Nkae Graph',
      openStarmap: 'Bue nkae graph',
      turnRunning: 'Ɛreyɛ adwuma',
      currentTurnElapsed: 'Ntwe bere atwam',
      contextUsage: 'Context dwumadie',
      contextUsagePanel: {
        categories: {
          conversation: 'Nkɔmmɔ',
          memory: 'Nkae',
          rules: 'Mmara',
          skills: 'Nimdeɛ',
          subagent_definitions: 'Subagent nkyerɛmu',
          system_prompt: 'Nhyehyɛe nhyɛso',
          tool_definitions: 'Adwuma nkyerɛmu',
          mcp: 'MCP'
        },
        empty: 'Context data nni hɔ da',
        loading: 'Ɛreloa nkyekyɛmu…',
        title: 'Context Dwumadie',
        percentFull: percent => `${percent}% Ayɛ ma`,
        tokenSummary: (used, max) => `${used} / ${max} Tokɛn`
      },
      openContextUsage: 'Bue context dwumadie nkyekyɛmu',
      session: 'Nhyiam',
      runtimeSessionElapsed: 'Runtime nhyiam a etwa',
      modelNone: 'Hwee',
      noModel: 'Model nni hɔ',
      switchModel: 'Sesa model',
      openModelPicker: 'Bue model paw',
      modelPinned: 'Wo na woasi no; nkɔmmɔ foforo de eyi di dwuma wɔ Nhyehyɛe default ananmu',
      yoloOn:
        'YOLO on — nsoɔdbo ntɔ mu no adeɛn a ɛbɛ hu na wɔ biribi sorow. Click sɛn nyɛ no ɛdeɛn. Shift+click no ns yɛ no kakra yi biribi wɔ ahenni.',
      yoloOff:
        'YOLO off — click sɛn nyɛ no bɛkyerɛ ase adeɛn a ɛbɛ hu na wɔ biribi sorow. Shift+click no ns yɛ no kakra yi biribi wɔ ahenni.',
      webhooks: 'Ihọk web',
      commitsBehind: (count, branch) => `${count} nsakrae${count === 1 ? '' : 's'} na ɛka ${branch} akyi`,
      desktopVersion: version => `OpenAmer Pono so dwumadi nkyerɛase ${version}`,
      backendVersion: version => `Akyi nhyehyɛe nkyerɛase ${version}`,
      clientLabel: version => `Ɔsom gyefo nkyerɛase ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Akyirikyiri: ${host}`,
      connectionCloud: host => `Mununkum: ${host}`,
      connectionCloudTooltip: host => `Wɔabɔ OpenAmer Cloud so wɔ ${host} · klik sɛ wobɛhwɛ so`,
      connectionSshTooltip: host => `Wɔabɔ SSH so kɔ ${host} · klik sɛ wobɛhwɛ so`,
      connectionRemoteTooltip: host => `Wɔabɔ akyirikyiri akyi adwuma ${host} so · klik sɛ wobɛhwɛ so`,
      backendLabel: version => `akyi adwuma v${version}`,
      commit: sha => `hyɛ mu ${sha}`,
      branch: branch => `aba ${branch}`,
      subagents: count => `${count} ɔboafo ketewaa${count === 1 ? '' : 's'}`,
      failed: count => `${count} annyɛ yie`,
      running: count => `${count} reyɛ adwuma`,
      cron: 'Bere nhyehyɛe',
      modelTitle: (provider, model) => `Nhwɛso · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Nifa sidebar',
    panelsAria: 'Nifa sidebar panels',
    files: 'Fael nhyehyɛe',
    noFolderSelected: 'Wonpaw folder biara',
    changeCwdTitle: 'Sesa adwuma directory',
    remotePickerTitle: 'Paw remote folder',
    remotePickerDescription: 'Hwɛ folders wɔ backend a wɔasɔ no ase',
    remotePickerSelect: 'Paw folder',
    openFolder: 'Bue folder',
    refreshTree: 'San hyɛ tree',
    collapseAll: 'Bɔ folders nyinaa ano',
    previewUnavailable: 'Preview nni hɔ',
    noProjectTitle: 'Projekt biara nni hɔ',
    noProjectBody: 'Bue projekt bi na hwɛ ne fael ne nsakrae',
    noProjectOpen: 'Projekt biara nni hɔ a ɛbue',
    noDiffs: 'Diff biara nni hɔ',
    unreadableTitle: 'Wonntumi nkenkan',
    emptyTitle: 'Hwee nni mu',
    emptyBody: 'Saa folda yi mu hwee nni.',
    treeErrorTitle: 'Dua mfomso',
    treeErrorBody: 'Fael dua no hyiaa mfomso bere a ɛrekyerɛ saa folda yi.',
    tryAgain: 'Sɔ hwɛ bio',
    loadingTree: 'Ɛreloa fael dua',
    loadingFiles: 'Ɛreloa fael',
    terminalHide: 'Sie terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal foforɔ',
    terminalCloseOthers: 'To afoforɔ mu',
    terminalCloseAll: 'To nyinaa mu',
    addToChat: 'Fa ka chat ho',
    terminal: 'Termina',
    folderTip: cwd => `${cwd} — klik sɛ wobɛsesa folda`,
    couldNotPreview: path => `Yɛntumi nnhwɛ ${path}`,
    unreadableBody: error => `Yɛntumi nkenkan folda yi (${error}).`
  },
  preview: {
    tab: 'Nhwɛso',
    closeOthers: 'To afoforɔ mu',
    closeToRight: 'To nifa mu',
    closeAll: 'To nyinaa mu',
    closePane: 'To nhwɛso pane mu',
    loading: 'Nhwɛso reloa',
    unavailable: 'Nhwɛso nni hɔ',
    opening: 'Ɛrebue...',
    hide: 'Sie',
    openPreview: 'Bue nhwɛso',
    openInBrowser: 'Bue wɔ browser mu',
    sourceLineTitle: 'Klik paw · shift-klik trɛw · tene kɔ composer',
    source: 'FONTE',
    renderedPreview: 'NHWƐSO',
    diff: 'NSONSOE',
    unknownSize: 'Kɛse a wonnim',
    binaryTitle: 'Eyi te sɛ binary file',
    largeTitle: 'Saa file yi yɛ kɛse',
    previewAnyway: 'Kɔ so hwɛ',
    truncated: 'Ɛrekyerɛ 512 KB a ɛdi kan.',
    noInlineTitle: 'Inline nhwɛso nni hɔ',
    edit: 'Sesa',
    editing: 'Ɛresesa',
    unsavedChanges: 'Nsakrae a wɔnnsiee',
    diskChangedTitle: 'File no asesa wɔ disk so',
    diskChangedBody:
      'Saa file yi asesa fi bere a wobuee no. Fa wo version no si so, anaasɛ tow gu wo nsakrae no na san load?',
    overwrite: 'Kyerɛw si so',
    discardReload: 'Po na san loode',
    console: {
      deselect: 'Yi nkyerɛw so',
      select: 'Paw nkyerɛw',
      copyFailed: 'Antumi anka console output no',
      copyEntry: 'Ka nkyerɛw yi',
      sendEntry: 'Soma nkyerɛw yi kɔ chat',
      resize: 'Sesa preview console kɛse',
      title: 'Console nhwɛso',
      sendToChat: 'Soma kɔ chat',
      copySelected: 'Ka nea wapaw no kɔ clipboard',
      copyAll: 'Ka nyinaa kɔ clipboard',
      copy: 'Ka',
      clear: 'Pepa',
      empty: 'Console nkrasɛm biara nni hɔ.',
      promptHeader: 'Console nhwɛso:',
      sentTitle: 'Asoma kɔ chat',
      messages: count => `${count} console nsɛm`,
      selected: count => `${count} pɛɛ`,
      sentMessage: count => `${count} log entry${count === 1 ? 'y' : 'ies'} deɛ kɔma composer`
    },
    web: {
      appFailedToBoot: 'App nhwɛso antumi anbue',
      serverNotFound: 'Server no nni hɔ',
      failedToLoad: 'Preview no antumi anloode',
      tryAgain: 'San hwɛ',
      restarting: 'OpenAmer resan rehyɛ ase...',
      askRestart: 'Ka kyerɛ OpenAmer ma ɔnsan nhyɛ server no ase',
      restartingTitle: 'Resan rehyɛ preview server ase',
      restartingMessage: 'OpenAmer reyɛ adwuma wɔ akyi. Hwɛ preview console no ma woahu sɛnea ɛrekɔ so.',
      restartFailed: 'Server no san hyɛ ase no antumi',
      hideConsole: 'Fa preview console no sie',
      showConsole: 'Kyerɛ preview console no',
      hideDevTools: 'Fa preview DevTools no sie',
      openDevTools: 'Bue preview DevTools no',
      unknownError: 'mfomso a wunnim',
      restartedTitle: 'Preview server no asan ahyɛ ase',
      reloadingNow: 'Ɛresan reload preview no seisei.',
      restartFailedTitle: 'Preview no san hyɛ ase no antumi',
      restartFailedMessage: 'OpenAmer antumi ansan anhyɛ server no ase.',
      stillWorking:
        'OpenAmer da so reyɛ adwuma, nanso restart no asɛm biara nnae. Ebia server command no rekɔ wɔ anim.',
      workspaceReloading: 'Workspace no asesa, ɛresan reload preview no',
      moduleMimeDescription:
        'Wɔde MIME type a ɛnyɛ pɛ resi module scripts so. Wei kyerɛ sɛ static file server bi resom Vite/React app wɔ project dev server no ananmu.',
      unreachableDescription: 'Wuntumi anka preview page no.',
      fallbackTitle: 'Nhwɛso',
      lookingRestart: taskId => `OpenAmer rekɔhwɛ preview server a ɛbɛsesa (${taskId})`,
      startRestartFailed: message => `Nntumi mfa server restart: ${message}`,
      finishedRestarting: message => `OpenAmer agye preview server no ato mu bio${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sɛva no antumi ansan anhyɛ ase: ${message}`,
      fileChanged: url => `Fael no asesa, wɔresan abue nhwɛso no: ${url}`,
      filesChanged: (count, url) => `Fael nsakrae ${count}, wɔresan abue nhwɛso no: ${url}`,
      watchFailed: message => `Nntumi hwɛ preview file: ${message}`,
      loadFailedConsole: (code, message) => `Ɛantumi amfa${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Bue ${url}`
    },
    linkHint: '⌘/Ctrl-klik ma nhwɛso afa',
    closeTab: label => `Ka ${label}`,
    binaryBody: label => `Sɛ wohwɛ ${label} a, ebetumi akyerɛ nsɛm a wuntumi nkenkan.`,
    largeBody: (label, size) => `${label} yɛ ${size}. OpenAmer bɛkyerɛ 512 KB a ɛdi kan nko ara.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} betumi deɛ kɔma context.`,
    saveFailed: message => `Nntumi mfa ho: ${message}`
  },
  zones: {
    showHeader: 'Kyerɛ ti',
    hideHeader: 'Sie ti',
    minimize: 'Te so',
    restore: 'San si',
    closeRunningTitle: 'Ka tab a ɛrekɔ so no?',
    closeRunningBody:
      'Saa nkɔmmɔdie yi da so ara reyɛ adwuma (anaa ɛretwɛn wo nhyɛmu). Sɛ woka tab no a, ɛbɛsie — session no bɛkɔ so akura ne nkɔso, na wobɛtumi afi sidebar no mu abue bio.',
    closeRunningConfirm: 'Ka tab no',
    closeOthers: 'Ka afoforo no',
    closeToRight: 'Ka deɛ ɛwɔ nifa no',
    closeAll: 'Ka nyinaa',
    newSessionTab: 'Session tab foforo',
    dirUp: 'soro',
    dirDown: 'ase',
    dirLeft: 'benkum',
    dirRight: 'nifa',
    pluginDisabledBody: 'San ma no kwan wɔ Settings → Plugins mu na san fa pane no bra.',
    editTitle: 'Nhyehyɛe',
    editHint: 'Paw nhyehyɛe bi, anaasɛ fa pane kɔ mmeaeɛ so. Klik nifa wɔ zone so na pa mu.',
    reset: 'San hyehyɛ',
    templates: 'Nhwɛso',
    custom: 'Woara',
    newGridLayout: 'Grid nhyehyɛe foforo',
    saveCurrentAs: 'Sie nhyehyɛe yi sɛ template',
    nameLayoutPlaceholder: 'Bɔ nhyehyɛe yi din…',
    zoneEditorTitle: 'Zone ɔsesafo',
    editorHintPre: 'Klik so na wobɛmu ·',
    editorHintPost: 'Ɛdane nsɛn no · twe fa zones so kɔ ka mu · twe nhyiaa ano kɔ sesa kɛse',
    templateColumns: 'Ntokodwa',
    templateRows: 'Nsɛn',
    templatePriority: 'Prioriti',
    saveApply: 'Sie & fa di dwuma',
    notExpressible: 'Saa nhyehyɛe yi bɔ mu (pinwheel) — ɛntumi nkyerɛ no sɛ nested splits da',
    templateGrid: 'Nkyerɛkyerɛ',
    split: dir => `Kyekyɛ ${dir}`,
    move: dir => `Twe ${dir}`,
    pluginDisabled: pluginId => `Nkabom "${pluginId}" nnyɛ adwuma`,
    missingPane: paneId => `Beae a enni hɔ: ${paneId}`,
    deletePreset: name => `Yi ${name}`,
    zoneTag: index => `beae ${index}`,
    mergeZones: count => `Ka beae ${count} bom`,
    customZoneName: count => `Beae ${count} a wɔayɛ`,
    layoutNamePlaceholder: fallback => `Nhyehyɛe din (${fallback})`,
    zoneCount: count => `beae ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Ɛreloa session',
      showEarlier: 'Kyerɛ nsɛm a etwaam',
      loadingResponse: 'OpenAmer reloa mmuae',
      thinking: 'Ɛredwen',
      copy: 'Kopii',
      refresh: 'San hyɛ',
      moreActions: 'Nneyɛe pii',
      branchNewChat: 'Ɛfa wɔ nkɔmbɔ foforo mu',
      dismissError: 'Yi mfomso no',
      readAloudFailed: 'Kenkan den antumi',
      preparingAudio: 'Ɛresiesie ɔdio...',
      stopReading: 'Gyae kenkan',
      readAloud: 'Kenkan den',
      editMessage: 'Sesa asɛm no',
      expandMessage: 'Bue asɛm no',
      scrollToBottom: 'Twe kɔ ase',
      stop: 'Gyae',
      restorePrevious: 'San kɔ hwɛbea a etwaam',
      restoreCheckpoint: 'San kɔ hwɛbea',
      restoreFromHere: 'San kɔ hwɛbea — san fi prompt yi ase',
      restoreTitle: 'San kɔ hwɛbea yi so?',
      restoreBody: 'Yɛbɛyi biribiara a ɛwɔ prompt yi akyi no afi nkɔmbɔ no mu, na yɛasan ayɛ prompt no fi ha.',
      restoreConfirm: 'San kɔ & san yɛ',
      restoreNext: 'San kɔ hwɛbea a ɛdi hɔ',
      goForward: 'Kɔ nkan',
      sendEdited: 'Soma asɛm a wasesa',
      attachingFile: 'Ɛreka...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Nnɛ, ${time}`,
      yesterday: time => `Nnɛra, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer kwan no nkaa ho',
      sendFailed: 'Antumi ansoma nye mmuae no',
      run: 'Di dwuma',
      command: 'Ahyɛde',
      moreOptions: 'Nye nhyehyɛe foforo',
      allowSession: 'Ma kwan wɔ saa bere yi',
      alwaysAllowMenu: 'Ma kwan bere nyinaa…',
      jumpToApproval: 'Nye ho hia',
      reject: 'Po',
      alwaysTitle: 'Ma kwan ma ahyɛde yi bere nyinaa?',
      alwaysAllow: 'Ma kwan bere nyinaa',
      alwaysDescription: pattern =>
        `Eyi de “${pattern}” nhwɛsoɔ ka wo nnidisoɔ a wogye tom daa (~/.openamer/config.yaml) ho. OpenAmer remmisa bio wɔ ahyɛdeɛ te sɛ eyi ho — wɔ saa berɛ yi mu anaasɛ daakye biara mu.`
    },
    clarify: {
      notReady: 'Nkyerɛmu abisade no nyɛɛ kɔ',
      gatewayDisconnected: 'OpenAmer kwan no nkaa ho',
      sendFailed: 'Antumi ansoma nkyerɛmu mmuae no',
      loadingQuestion: 'Ɛresɔ asɛmmisa…',
      other: 'Foforo (kyerɛw wo mmuae)',
      placeholder: 'Kyerɛw wo mmuae…',
      skip: 'Twa mu',
      skipped: 'Wɔatwa mu',
      continueLabel: 'Toa so',
      lateAnswerTip: 'Kyerɛw mmuae yi sɛ nkrasɛm a ɛba akyi',
      lateAnswerHint: 'Saa prompt yi renntwɛ bio. Paw nhyehyɛe bi na kyerɛw no sɛ nkrasɛm a ɛba akyi.',
      lateAnswer: (question, choice) => `"${question}" ho asɛm — me mmuaeɛ: ${choice}`
    },
    tool: {
      code: 'Koodu',
      copyCode: 'Kopii koodu',
      renderingImage: 'Mfonini a ɛreyɛ',
      copyOutput: 'Kopii de a ɛbae',
      copyCommand: 'Kopii ahyɛde',
      copyContent: 'Kopii emu nsɛm',
      copyUrl: 'Kopii URL',
      copyResults: 'Kopii nsonsoe',
      copyQuery: 'Kopii asɛmmisa',
      copyFile: 'Kopii faele',
      copyPath: 'Kopii kwan',
      outputAlt: 'Adeyɛdze output',
      rawResponse: 'Mmuae ankasa',
      copyActivity: 'Kopii nnwuma',
      recoveredOne: 'Efi anammɔn 1 a ɛfɔe mu asan aba',
      failedOne: 'Anammɔn 1 fɔe',
      statusRunning: 'Ɛrekɔ',
      statusError: 'Mfomso',
      statusRecovered: 'Wɔagye',
      statusDone: 'Awie',
      actions: {
        read: 'Kenkan',
        reading: 'Rekenkan',
        opened: 'Abue',
        opening: 'Rebue',
        failedToOpen: 'Antumi ammue',
        searched: 'Hwehwɛɛ',
        searching: 'Rehwehwɛ',
        ran: 'Yɛɛ',
        running: 'Reyɛ',
        ranCode: 'Yɛɛ koodu',
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Brawsa',
        web: 'Wɛb'
      },
      titles: {
        browser_click: {
          done: 'Klikii kratafa ade',
          pending: 'Reklik kratafa ade',
          pendingAction: 'Reklik'
        },
        browser_fill: {
          done: 'Hyɛɛ fɔm ade',
          pending: 'Rehyɛ fɔm ade',
          pendingAction: 'Rehyɛ mu'
        },
        browser_navigate: {
          done: 'Kratafa a wɔabuee',
          pending: 'Rebue kratafa',
          pendingAction: 'Rebue'
        },
        browser_snapshot: {
          done: 'Kratafa mfonini a wɔatwa',
          pending: 'Retwa kratafa mfonini',
          pendingAction: 'Retwa'
        },
        browser_take_screenshot: {
          done: 'Sɛkrini mfonini a wɔatwa',
          pending: 'Retwa sɛkrini mfonini',
          pendingAction: 'Retwa'
        },
        browser_type: {
          done: 'Wɔatwerɛ kratafa so',
          pending: 'Retwerɛ kratafa so',
          pendingAction: 'Retwerɛ'
        },
        clarify: {
          done: 'Wɔabisa asɛmmisa',
          pending: 'Rebisa asɛmmisa',
          pendingAction: 'Rebisa'
        },
        cronjob: {
          done: 'Cron adwuma',
          pending: 'Cron adwuma nhyehyɛe',
          pendingAction: 'Nhyehyɛe'
        },
        edit_file: {
          done: 'Fael a wɔasesa',
          pending: 'Resesa fael',
          pendingAction: 'Resesa'
        },
        execute_code: {
          done: 'Yɛɛ koodu',
          pending: 'Skript kyerɛw',
          pendingAction: 'Skript kyerɛw'
        },
        image_generate: {
          done: 'Yɛɛ mfonini',
          pending: 'Reyɛ mfonini',
          pendingAction: 'Reyɛ'
        },
        list_files: {
          done: 'Kyerɛɛ fael',
          pending: 'Rekyerɛ fael',
          pendingAction: 'Rekyerɛ'
        },
        patch: {
          done: 'Siesiee fael',
          pending: 'Resiesie fael',
          pendingAction: 'Resiesie'
        },
        read_file: {
          done: 'Kenkanee fael',
          pending: 'Rekenkan fael',
          pendingAction: 'Rekenkan'
        },
        search_files: {
          done: 'Hwehwɛɛ fael',
          pending: 'Rehwehwɛ fael',
          pendingAction: 'Rehwehwɛ'
        },
        session_search_recall: {
          done: 'Hwehwɛɛ nhyiam abakɔsɛm mu',
          pending: 'Ɛrehwehwɛ nhyiam abakɔsɛm mu',
          pendingAction: 'Ɛrehwehwɛ'
        },
        terminal: {
          done: 'Yɛɛ ahyɛde',
          pending: 'Ɛreyɛ ahyɛde',
          pendingAction: 'Ɛreyɛ'
        },
        todo: {
          done: 'Sesaa adwuma ahorow',
          pending: 'Ɛresesa adwuma ahorow',
          pendingAction: 'Ɛresesa'
        },
        vision_analyze: {
          done: 'Kyerɛkyerɛɛ mfonini mu',
          pending: 'Ɛrekyerɛkyerɛ mfonini mu',
          pendingAction: 'Ɛrekyerɛkyerɛ mu'
        },
        web_extract: {
          done: 'Kenkanee wɛb kratafa',
          pending: 'Ɛrekenkan wɛb kratafa',
          pendingAction: 'Ɛrekenkan'
        },
        web_search: {
          done: 'Hwehwɛɛ wɛb mu',
          pending: 'Ɛrehwehwɛ wɛb mu',
          pendingAction: 'Ɛrehwehwɛ'
        },
        write_file: {
          done: 'Sesaa fael',
          pending: 'Ɛresesa fael',
          pendingAction: 'Nsesa'
        }
      },
      recoveredMany: count => `Wɔasan anya ahoɔden wɔ ${count} anammɔn a ɛnyɛɛ yie akyi`,
      failedMany: count => `${count} anammɔn antumi anyɛ yie`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ɛrekɔ so ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ɛrekɔ so ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway no nkabɔ',
    sudoSendFailed: 'Wantumi ansoma sudo password',
    secretSendFailed: 'Wantumi ansoma kokoamsɛm',
    sudoTitle: 'Ɔhwɛfo password',
    sudoDesc: 'OpenAmer hia wo sudo password sɛ ɛbɛyɛ adwuma a ɛwɔ tumi. Wɔsoma no kɔ wo local agent nko.',
    secretTitle: 'Kokoamsɛm hia',
    secretDesc: 'OpenAmer hia adansedi na ɛkɔ so.',
    secretPlaceholder: 'Kokoamsɛm bo',
    sudoPlaceholder: 'password sudo'
  },
  desktop: {
    audioReadFailed: 'Wantumi ankɛnkan audio a wɔakyerɛw',
    sessionUnavailable: 'Session no nni hɔ',
    createSessionFailed: 'Wantumi anyɛ session foforo',
    promptFailed: 'Prompt no antumi',
    providerCredentialRequired: 'Fa provider credential ka ho ansa na wosoma wo nkrasɛm a edi kan.',
    emptySlashCommand: 'slash command hunu',
    desktopCommands: 'Desktop ahyɛde',
    yoloArmed: 'YOLO asiesie ma chat yi',
    yoloToggleFailed: 'Antumi ansesa YOLO',
    unknownProfile: 'Profael a wonnim',
    setProfileFailed: 'Antumi anhyehyɛ profael',
    sttDisabled: 'Wɔadum kasa-kɔ-nkyerɛw wɔ nhyehyɛe mu.',
    stopFailed: 'Gyina annyɛ yie',
    regenerateFailed: 'San yɛ annyɛ yie',
    editFailed: 'Sesa annyɛ yie',
    resumeFailed: 'Kɔ so annyɛ yie',
    resumeStrandedTitle: 'Antumi anbue session yi',
    resumeStrandedBody:
      'Nkabom a ɛkɔ session yi so annyɛ yie, na retry a ɛyɛ no ara no agyae. Hwɛ sɛ gateway no reyɛ adwuma, na san sɔ hwɛ.',
    resumeRetry: 'San sɔ hwɛ',
    nothingToBranch: 'Biribiara nni hɔ ma branch',
    branchNeedsChat: "Fi ase anaa kɔ so wɔ nkɔmmɔ mu ansa na w'abranch.",
    sessionBusy: 'Session no yɛ adwuma',
    branchStopCurrent: "Gyina turn a ɛwɔ hɔ no ansa na w'abranch saa nkɔmmɔ yi.",
    branchNoText: 'Saa nkrasɛm yi nni nsɛm biara a wɔbɛbranch afi mu.',
    branchFailed: 'Branch annyɛ yie',
    deleteFailed: 'Pepa annyɛ yie',
    archived: 'Wɔasie',
    archiveFailed: 'Sie annyɛ yie',
    cwdChangeFailed: 'Adwuma directory nsakrae antumi',
    cwdStagedTitle: 'Adwuma directory asiesie',
    cwdStagedMessage: 'San hyɛ desktop backend ase na cwd nsakrae no nni dwuma wɔ session a ɛrekɔ so yi mu.',
    modelSwitchFailed: 'Model nsakrae antumi',
    sessionExported: 'Wɔayi session no',
    sessionExportFailed: 'Antumi anyi session no',
    imageSaved: 'Mfonini no asie',
    downloadStarted: 'Download afi ase',
    restartToUseSaveImage: 'San hyɛ OpenAmer Desktop ase na fa Sie Mfonini.',
    restartToSaveImages: 'San hyɛ OpenAmer Desktop ase na sie mfonini.',
    imageDownloadFailed: 'Mfonini download antumi',
    openImage: 'Bue mfonini',
    downloadImage: 'Twe mfonini ba',
    savingImage: 'Ɛresie mfonini',
    imagePreviewFailed: 'Mfonini preview antumi',
    imageAttach: 'Fa mfonini ka ho',
    imageWriteFailed: 'Antumi ankyerɛw mfonini no wɔ disk so.',
    imageAttachFailed: 'Mfonini attach antumi',
    attachImages: 'Fa mfonini ka ho',
    noClipboardImage: 'Mfoni biara nni klipbɔd mu',
    clipboardPasteFailed: 'Klipbɔd paste antumi',
    dropFiles: 'Fa files gu ha',
    handoff: {
      pickPlatform: 'Paw beae',
      timedOut: 'Bere twaa ho wɔ gateway no. `openamer gateway` reyɛ adwuma?',
      success: platform => `Wɔde kɔmaa ${platform}. San kɔ so wɔ ha berɛ biara.`,
      systemNote: platform => `↻ Wɔde kɔmaa ${platform} — san kɔ so wɔ ha berɛ biara.`,
      failed: error => `Wɔantumi amfa anhyɛ: ${error}`
    },
    yoloOff: 'YOLO a tumi',
    clipboard: 'Akwapɛn',
    skillCommandsAvailable: count => `${count} nyansa ahyɛdeɛ wɔ hɔ.`,
    warningLine: message => `Kɔkɔbɔ: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ma saa nhyiam yi.`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profaele: ${current}. Fa /profile <name> anaasɛ "Nhyiam foforɔ" yi hyɛ nkɔmmɔ ase wɔ profaele foforɔ mu.`,
    noProfileNamed: (target, available) => `Profaele biara a wɔfrɛ no "${target}" nni hɔ. Nea ɛwɔ hɔ: ${available}`,
    newChatsProfile: name => `Nkɔmmɔ foforɔ bɛfa profaele ${name}.`,
    branchTitle: n => `Drafiti: Ɛfa #${n}`
  },
  errors: {
    genericFailure: 'Biribi ankɔ yie',
    boundaryTitle: 'Biribi asɛe wɔ interface no mu',
    boundaryDesc: 'Nhwɛso no hyiaa mfomso a wanto nsa. Wo nkɔmmɔ ne settings no yɛ safe.',
    reloadWindow: 'San bue window',
    openLogs: 'Bue logs'
  },
  ui: {
    search: {
      clear: 'Popa hwehwɛ'
    },
    pagination: {
      label: 'Nkratafa ahodoɔ',
      previous: 'Kan',
      previousAria: 'Kɔ kratafa a ɛdii kan',
      next: 'Kɔ so',
      nextAria: 'Kɔ kratafa a ɛdi so'
    },
    sidebar: {
      description: 'Ɛda mobile sidebar no adi.',
      toggle: 'Sesa Sidebar',
      title: 'Nkyerɛkyerɛ nkye'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Sɔftwea na ɛreyɛ mfonini no — wɔahu akyirikyiri hwɛbea (${reason}). Wɔadum GPU ahoɔhare ma no sɛnea ɛbɛyɛ a hwɛbea no renhyerɛn ntɛmntɛm.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ayɛ ready.',
          'Dɛn na yɛrehyɛ mu nnɛ?',
          'Fi baabiara.',
          'Wo workspace, prompt baako pɛ.',
          'Meyɛ ready sɛ wopɛ.'
        ],
        bodies: [
          'Bisa asɛm, fa error bi ma me, anaa kyerɛ me repo bi. Metumi kenkan code, yɛ tools, na maboa wo ma wode kɔ',
          'Kyerɛ task no wɔ wo kasa mu. Mɛpawa tools a ɛyɛ pɛ, mɛkyerɛ me plan, na mɛbisa wo ansa na meyɛ nneɛma a ɛyɛ risk.',
          'Fa file path, traceback, anaa adwene bi ma me. Mɛhwehwɛ mu, mɛka nea ɛsɛ sɛ yɛyɛ akyer, na mɛhwɛ sɛ yɛbetumi asesa bio.',
          'Hwehwɛ repo no mu, sesa files, yɛ tests, bue PRs. Kyerɛ me goal no na mɛyɛ adwuma a ɛyɛ mechanical no.',
          "Twere task, asɛm, anaa snippet bi. Mekae session no, meka nea mifa ho, na megyina hɔ bisa wo sɛ m'anyɛ sure."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ dɛn na yɛrehack nnɛ?',
          "*stretches* m'ayɛ ready sɛ mɛyɛ code, nya",
          'mrrp! session foforo akɔra',
          'entirɛ no akyirikyiri, nsa nnyɛ hwee',
          'nyaaa~ openamer reka'
        ],
        bodies: [
          'fa file bi ma me, hwehwɛ bug bi, anaa ma me repo bi. Mɛtumi hwehwɛ tests a ɛyɛ mmerɛ no na mɛgyina hɔ a mɛgyina hɔ, nyan~',
          "kyerɛ task no. mɛpatch, mɛtest, na mɛgye wo PR no. hwɛ yie - mɛtumi hwehwɛ imports a w'ammayɛ use!",
          'ma me goal bi na mɛhwehwɛ no wɔ codebase no mu. kenkan, sesa, yɛ - nea nyinaa ne entirɛ a ɛregyigye.',
          'fa error anaa plan bi ma me. me-debug sɛnea mehunt: kɔm kɔm, yie, na mɛtumi ayɛ zoomie mpɔtee.',
          'ka asɛm no na mɛkenkan wo files, mɛyɛ wo tests, na mɛda wo branch mu ne commit a ɛyɛ tidy.'
        ]
      },
      concise: {
        headlines: ['Eyi ase.', 'Retwɛn input', 'Kɔ.', 'Megyina hɔ', 'Wo nkyekyɛmu'],
        bodies: [
          'Kyerɛ task no. Mɛyɛ no.',
          'Fa code, errors, anaa goal bi ma me. Mmuae tiawa, sesa ntɛm.',
          'Bisa. Mɛkenkan files, mɛyɛ tests, mɛde patches kɔ. Hwee nni mu a ɛnyɛ necessary.',
          'Line baako pɛn ara su. Mɛyɛ no kɛse sɛ ɛho hia.',
          'Command, asɛm, anaa file path. Mɛyɛ nea ɛkyerɛ.'
        ]
      },
      creative: {
        headlines: [
          'Repo a ɛyɛ blank, cursor a ɛretwɛn',
          'Canvas foforo, compiler a ɛyɛ hye',
          'Ma yɛnyɛ biribi',
          'File foforo, kwan foforo',
          'Muse no ayɛ patched'
        ],
        bodies: [
          'Dɛn na yɛbɛhyɛ mu? Fa adwene, function a ɛyɛ mmerɛ, anaa anigye bi ma me. Mɛyɛ no ma ɛyɛ shape.',
          'Ma me spark bi - feature, refactor, prototype a ɛyɛ wild - na mɛyɛ code a wubetumi ayɛ run.',
          'Kyerɛ nea ɛnni hɔ nnɛ. Mɛde tests, files, na APIs hyɛ mu ma ɛyɛ draft a ɛyɛ working.',
          'Fa intent bi bra, ɛnyɛ spec. Yɛbetumi ayɛ prototype ntɛm, yɛsesa akyer, na yɛsesa wiase wɔ margins no mu.',
          'Kyerɛ me nea woretwɛn. Mɛsesa examples, mɛsesa snippets, na mɛgyina hɔ ne commit a ɛyɛ tidy.'
        ]
      },
      helpful: {
        headlines: [
          'Meyɛ ready sɛ wopɛ',
          'Ɛdɛn na mɛma wo adwene?',
          'Mma yɛn nsa so',
          'Ka me ho asɛm a wo hia',
          'Akwabaa, OpenAmer reba'
        ],
        bodies: [
          'Bisa me ma wo bɛbue repo, hyɛ test, san bug, anaa ma PR. Mɛma wo adwene mu.',
          'Fa file bi ma me, kyerɛ error bi, anaa ma me hu wo adwuma no. Mɛfa no mu.',
          'Sɛ wo pɛ review me diff, hyɛ test suite, anaa ma me kyerɛ function no. Bisa biribiara fa wo code ho.',
          'Mɛtumi de files a, hyɛ commands, hwehwɛ web, ne ma wo adwene mu. Fa wo adwene ho asɛm.',
          'Fa repo path anaa asɛmmisa bi ma wo. Mɛma wo adwene mu ne ma wo adwene mu.'
        ]
      },
      hype: {
        headlines: [
          'MA YƐNKƆƆƆ! YƐASIESIE SƐ YƐBƐYI NO!',
          'OPENAMER WƆ ƆNLAYN. MA YƐNKƆ.',
          'Session foforo, W a ɛnni awiei',
          'WƐASIESIE PƐPƐ',
          'Krado. Krado paa. Krado dodo.'
        ],
        bodies: [
          'Tare bug no, repo no, feature adwene a ɛyɛ hu no - MASI ME HO PI. Diff a ɛtew. Nsɔhwɛ a ɛdi mu. SEISEIARA.',
          'Fa wo adwuma to hɔ na hwɛ me sɛ medua. Fael a wɔakenkan, nsɔhwɛ a wɔadi, PRs a wobuee - YƐREMMƆ NNƐ KORA, ADAMFO.',
          'Fa mfomso a ɛyɛ den sen biara a wowɔ bra. Mɛkenkan, mɛsiesie, mɛsɔ hwɛ, na mɛyɛ commit sɛ me nkwa gyina so. MA YƐNKƆ!',
          'Kyerɛ adwuma no. Mɛtwa fael no nyinaa mu ntɛm, mɛbɔ test a ɛnto no ase, na mɛgyaw commit a ɛyɛ dɛ. Kɔ kɔ kɔ.',
          'Mfomso kakra anaa nsiesie kɛse - ɛnyɛ hwee. Mɛde koodu a ɛyɛ fĩ aba nnɛ. Bɔ adwuma no din na YƐNYƐ ADWUMA.'
        ]
      },
      kawaii: {
        headlines: [
          'Hiii! Meyɛ krado sɛ mɛboa! (^_^)',
          'openamer-chan aba ha! <3',
          'Ma yɛnyɛ koodu bom!! :3',
          'Merehwɛ wo pɛ~',
          'Meyɛ krado na me ani gye! (>.<)'
        ],
        bodies: [
          'Fa mfomso anaa fael kwan hyɛ ha, na mɛsiesie no dwoodwoo paa. tests, diffs, PRs - nyinaa wɔ hwɛ kɛse mu! *hyerɛn*',
          'Ka kyerɛ me nea woresi! Mepɛ refactors, mmoa nketewa, ne repos akɛse a ɛyɛ hu pɛpɛɛpɛ (>w<)',
          'Fa error, botae, anaa folder muaa ba. Mɛhyehyɛ no yie wɔ ɔdɔ pii ne commit message a ɛtew mu!',
          'Adwuma baako biara berɛ baako mu, yɛ no yie! Mebetumi ayɛ tests, apatch files, na mama wo repo nte nka sɛ ɛyɛ fɛ bio <3',
          'Ka hello anaasɛ fa stack trace gu ha! Adwuma biara nnyɛ ketewa, repo biara nnyɛ nkɔnkɔn. Yɛbɛyɛ no yie boom!'
        ]
      },
      noir: {
        headlines: [
          'Repo foforɔ, anadwo a osu tɔ foforɔ',
          'Cursor no si kanea. Me nso mesi kanea.',
          'OpenAmer. Koodu nhwehwɛmufo.',
          'Anadwo a ɛdinn, prompt a abue',
          'Asɛm biara nnyɛ ketewa'
        ],
        bodies: [
          'Ka kyerɛ me nea ɛsɛe. Mɛkenkan files no, mɛhwehwɛ nsɛnkyerɛnne, na mɛgyaw diff gu desk so ansa na anɔpa aba.',
          'Wowɔ bug. Mewɔ boasetɔ ne terminal. Ka asɛm no din na mɛyɛ adwuma wɔ so kosi sɛ ɛbɛkasa.',
          'Fa stack trace, file a wosusuw no, ne alibi no gu ha. Mikenkan nsɛm a ɛda nsɛnnanan no ntam, na mɛsane aba ne nokware no.',
          'Ɔhaw biara ma nkyerɛw. Ma me repo ne adwene - mɛkɔ so, mɛma no adwuma, na mɛto file no.',
          'A typo, a segfault, a whole rotten architecture - ma me keys no. Mɛma clean tests no bio.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodu kyerɛw yɛ nsɛmmisa. Bisa.',
          'Cursor a ɛhyerɛn, adwene a ɛbue',
          'Fi ase wɔ asɛmmisa baako so',
          'Hwɛ kod no, na ka ho asɛm',
          'Repo a ɛnni adwene mu no nni hɔ ma wo'
        ],
        bodies: [
          'Dɛn na wo ho hia? Kyerɛ no, na yɛbɛhwehwɛ ne mu, ne ne asɛmpa, ne ne mfaso.',
          'Bug biara yɛ asɛmmisa a ɛda ho. Ka wo ho asɛm; mɛkenkan, mɛma adwene, na mɛma wo adwene foforo - ne patch bi.',
          'Dɛn na wo pɛ sɛ wo bɔ, anaa wo pɛ sɛ wo te? Mɛma adwene fi mmara mu, mɛsesa, na mɛma wo adwene a wo de bɛyɛ adwuma.',
          'Kyerɛ wo pɛ a wo pɛ. Mɛfa ho adwene, mɛma wo adwene a wo de bɛyɛ adwuma, na mɛma wo adwene a wo de bɛyɛ adwuma.',
          'Ka wo ho asɛm, puzzle bi, anaa mmara bi. Mɛfa ho adwene, mɛma wo adwene a wo de bɛyɛ adwuma, na mɛma wo adwene a wo de bɛyɛ adwuma.'
        ]
      },
      pirate: {
        headlines: [
          'Agoo! Yɛasiesie sɛ yɛbɛkɔ repo no so',
          'OpenAmer na ɔda adwuma no anim, arrr',
          'Dɛn ne adwuma no, kapten?',
          'Anchor no asɔre, keyboard no asiesie',
          'Yo ho! Yɛretwɛn ahyɛde'
        ],
        bodies: [
          'Ka deɛ wopɛ sɛ mehwehwɛ - bug, feature, anaa test a wɔadom - na mɛtɔ no, adamfo. Diffs bɛyɛ yɛn asade',
          'Kyerɛ me charts no (code no) na mɛsiesie hull no, mɛbɔ cannons no (tests), na mɛma PR a ɛyɛ fann so',
          'Fa error anaa nhyehyɛe gu ha, wo kraman a wo ho nni. Mɛfa stack trace no so na mɛsan aba ne asade: tests a ɛyɛ green',
          'Ka kyerɛ me baabi a X kyerɛ no. Mɛkenkan, mɛsesa, na mɛcommit sɛ kuw a ɛwɔ nteɛso, arrr',
          'Fa bug, repo path, anaa adwene a ɛyɛ nwonwa to me. Mɛfa docs no mu nneɛma na mɛsan aba ne code a ɛyɛ adwuma'
        ]
      },
      shakespeare: {
        headlines: [
          'Mesrɛ wo, adwuma bɛn na wode aba?',
          'Tie! OpenAmer agyina sɛ ɔasiesie',
          'Asɛm bɛn na ɛwɔ wo repository no mu?',
          'Gyibea no asiesie, na cursor no retwitwa',
          'Kasa, na mɛyɛ'
        ],
        bodies: [
          'Kasa wo bug, wo file, wo test a abrɛ wo no, na mɛsiesie no wɔ ɔbenfo nsa ne diff nokware mu.',
          'Ka code a ɛhaw wo no din. Mɛkenkan, mɛsakra, na mɛyɛ patch fɛfɛ a ɛtew.',
          'Fa wo stack trace anaa wo dae no brɛ me. Mɛfa files mu, mɛyɛ tests, na mɛbɔ amanneɛ wɔ nsɛm a ɛtew mu.',
          'Kyerɛ wo botae, ɔbarima anaa ɔbaa pa. Wɔbɛtwa wo branches, na wɔbɛtow wo bugs afi ahennie no mu.',
          'Line baako a ɛkyerɛ wo botae dɔɔso. Mɛkenkan, mɛsesa, mɛcommit - na mɛgyaw wo abakɔsɛm no sɛ nea ɛtew.'
        ]
      },
      surfer: {
        headlines: [
          'Yo ɔyɔnko, adwuma bɛn na ɛwɔ hɔ?',
          'Waves no tew yie, mayɛ krado sɛ mɛkɔ code',
          'Metwɛn wɔ prompt no so, me nan te fam',
          "M'ani gye sɛ mɛboa, ɔyɔnko",
          'Nsuo no aba, cursor no rehinhim'
        ],
        bodies: [
          'Fa file, bug, anaa stack trace a ɛyɛ den gu ha - mɛfa so. Diffs a ɛtew, tests a ɛyɛ green, na wipeout biara nni hɔ.',
          'Tare wo repo kwan anaa bug a ɛrehaw wo no. Yɛbɛpaddle akɔ mu, yɛasiesie no, na yɛapaddle afi mu. Ɛnyɛ den.',
          'Ka vibe no kyerɛ me: feature, refactor, hotfix. Mɛyɛ tests, mɛsoma patch no, na mɛma no adwo, onua.',
          'Bug kɛse? Typo ketewa? Rewrite nyinaa? Kyerɛ me kwan basaa. Mɛhwɛ code no; wo na kɔhome wɔ commits a ɛyɛ dɛ no ho.',
          'Ka task no din na yɛakɔ. Mɛkenkan, mɛsesa, mɛyɛ test, na mɛagyaw commit a ɛyɛ mmerɛw sen dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Adesua no afi ase',
          'Dɛn na yɛbɛsua nnɛ?',
          'Mɛyɛ krado sɛ mɛbɛkyerɛ wo kwan',
          'Fa asɛmmisa brɛ me',
          'Yɛmfi mfitiaseɛ ase'
        ],
        bodies: [
          'Bisa fa file, concept, anaa error biara ho. Mɛkyerɛkyerɛ nea enti a ɛte saa, ɛnyɛ nnyinasosɛm nko, na mɛkyerɛ nhwɛso a ɛyɛ adwuma.',
          'Paste kod no ma me hwehwɛ, bug bi ma me hwehwɛ, anaa adwene bi ma me hwehwɛ. Mɛma wo adwene a wo de bɛyɛ adwuma.',
          'Ka wo ho asɛm. Mɛma wo adwene a wo de bɛyɛ adwuma, na wo de wo ho adwene a wo de bɛyɛ adwuma.',
          'Yɛbɛkenkan kod no, hwehwɛ asɛmpa no, na yɛbɛma wo adwene a wo de bɛyɛ adwuma.',
          'Ka wo ho asɛm anaa paste snippet no. Mɛma wo adwene a wo de bɛyɛ adwuma, diagram, ne adwene a wo de bɛyɛ adwuma.'
        ]
      },
      technical: {
        headlines: [
          'Shell no afa so. Ɛretwɛ nneɛma a wobɛde aba.',
          'Agent loop no gyina',
          'Krado sɛ wɔbɛsoma',
          'Stdin abue',
          'Wɔasiesie nnade no'
        ],
        bodies: [
          'Ma repo kwan, test a antumi, anaa stack trace. Nnade: fs, git, exec, search, patch, http.',
          'Soma prompt ma wɔfrɛ nnade. Ɛtumi yɛ faayl pii nsakrae, test a wɔyɛ, git adwuma, ne web so nneɛma a wɔfa.',
          'Kyerɛw adwuma. Mɛyɛ nhyehyɛe, mɛfrɛ nnade, mɛsɔ output hwɛ. Logs bɛba tee; wɔde diffs bɛba ansa na wɔayɛ nsakrae.',
          'Ɔno nso nya kasa a yɛde kasa anaa nsɛm a yɛasiesie. Ne kwan a ɛfa so ne: kenkan -> dwene ho -> siesie -> sɔre -> ka ho asɛm.',
          'filesystem, terminal, git, browser, search. Kyerɛ nsakyerae no; mɛma wo diffs ne test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu mɛboa wo!',
          'openamer-san retie',
          '*keyboard nketewa nnyigye*',
          'ma yɛnsiesie nsɛm no bɔ mu!',
          'merete wo nsɛm!'
        ],
        bodies: [
          'fa fayil a ɛyɛ yaw anaa target bi mma me~ mɛkenkan, mɛsiesie, na mɛsɔre, na mɛaka nketewa nso wɔ diff no so owo',
          'ka dwumadie no ama me, ɛnna ɛyɛ ketewa koraa~ mɛhyɛ wo bɔ sɛ mɛyɛ commits a ɛyɛ fɛ ne refactors a ɛyɛ mmerɛ, nyuu~',
          'to wo error message no ha! mɛhwehu nea ɛde baa, mɛsiesie no, na mɛgya test suite a ɛyɛ anigye fii hɔ owo',
          'ma me repo path anaa buggo bi na mɛhwɛ ho uwu. mɛyɛ den wɔ bad code ho, na mɛyɛ wo ayaresɛ~',
          "metumi yɛ tests, mɛsiesie fayils, na mɛyɛ PRs a ɛyɛ fɛ. ka asɛm no pɛ, m'adamfo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Dɛn na yɛrekɔ so nnɛ?',
        'Dɛn na ɛwɔ wo adwene mu?',
        'Dɛn na ɛsɛ sɛ OpenAmer hwɛ?',
        'Ɛhe na ɛsɛ sɛ yɛfi ase?',
        'Dɛn na ɛhia sɛ yɛhwɛ?'
      ],
      bodies: [
        'Soma bug, branch, nhyehyɛe, anaa adwene a ɛnyɛ dadu. Mɛhwɛ repo no mu na mɛdan no ayɛ anammɔn a ɛda hɔ.',
        'Fa code no, asɛmmisa no, anaa fa a ɛyɛ den no bra. Mɛkenkan tebea no ansa na mɛyɛ nsakrae.',
        'Soma adwuma no, ɔkwan a ɛresɛe no, anaa nhyehyɛe a ɛnyɛ pɛpɛɛpɛ. Mɛboa ma ɛadan ayɛ adwuma.',
        'Fa ɔhaw no, botae no, anaa file no bra. Mɛhwɛ kan na mɛma anammɔn a ɛda hɔ no ayɛ pɛpɛɛpɛ.',
        'Soma nsɛm a ɛho hia a wowɔ no. Mɛboa ma yɛahyehyɛ no ayɛ nhyehyɛe anaa sɔreyɛ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode no abɔ so. Dɛn na ɛsɛ sɛ yɛyɛ?',
        'Dɛn na ${label} OpenAmer hia sɛ ɔhwɛ?',
        '${label} tebea no ayɛ krado.',
        'Dɛn na ɛsɛ sɛ ${label} OpenAmer yɛ ho adwuma?',
        'Ɛhe na ɛsɛ sɛ yɛfi ase?'
      ],
      bodies: [
        'Soma adwuma no, file no, anaa adwene a ɛnyɛ pɛpɛɛpɛ. Mɛfa wo nne a woahyehyɛ no na mɛma adwuma no agyina repo yi so.',
        'Fa nsɛm a ɛho hia no anaa ɛfa a ɛyɛ den no bra. Mɛsakra me kwan sɛnea ɛbɛhyia wo suban a woahyehyɛ no.',
        'Soma ɔhaw no, file no, anaa adwene no. Mɛdi wo suban a woahyehyɛ no akyi.',
        'Fa adwuma no to ha. Mɛma adwuma no agyina repo no so.',
        'Ma me nsɛm a ɛho hia no na mɛbua wɔ ${label} tebea mu.'
      ]
    }
  },
  menu: {
    file: 'Fael',
    view: 'Hwɛ',
    agent: 'Ɔyɛfo',
    help: 'Boa',
    newSession: 'Nhyiam fofor',
    settings: 'Nhyehyɛe',
    sidebar: 'Nkyɛn menu',
    fileBrowser: 'Fael hwɛbea',
    layoutEditor: 'Nhyehyɛe sesafo',
    skills: 'Nimdeɛ',
    cron: 'Adwuma a wɔahyehyɛ',
    profiles: 'Nkyerɛmu',
    agents: 'Adwumayɛfo',
    artifacts: 'Nneɛma',
    keybinds: 'Kibɔd so kwan tia',
    about: 'OpenAmer ho nsɛm',
    search: 'Hwehwɛ',
    language: 'Kasa',
    theme: 'Tema',
    themeLight: 'Hann',
    themeDark: 'Sum',
    themeSystem: 'Nhyehyɛe'
  }
})
