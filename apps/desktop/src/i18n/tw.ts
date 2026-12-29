import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tw — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tw = defineLocale({
  common: {
    apply: 'Di dwuma',
    back: 'San kɔ',
    save: 'Sie',
    saving: 'Ɛresie…',
    cancel: 'Twa so',
    change: 'Sesa',
    choose: 'Paw',
    clear: 'Popa',
    close: 'Ka',
    collapse: 'Ka mu',
    confirm: 'Si pi',
    connect: 'Ka bom',
    connecting: 'Ɛreka bom',
    continue: 'Toa so',
    copied: 'Wakɔpi',
    copy: 'Kɔpi',
    copyFailed: 'Kɔpi antumi',
    delete: 'Pepa',
    docs: 'Nwoma',
    done: 'Awie',
    error: 'Mfomsoɔ',
    expand: 'Trɛ mu',
    failed: 'Ɛnkɔɔ yie',
    formatJson: 'Siesie JSON',
    free: 'Kwa',
    loading: 'Ɛresɔ…',
    notSet: 'Ɛnhyɛ',
    refresh: 'San hyehyɛ',
    remove: 'Yi',
    replace: 'Si ananmu',
    retry: 'San yɛ',
    run: 'Di',
    send: 'Soma',
    set: 'Hyɛ',
    skip: 'Twam',
    update: 'Foforɔ',
    on: 'Sɔ',
    off: 'Dum',
    tryHint: term => `Prɔb “${term}”`
  },
  fileMenu: {
    revealFinder: 'Kyerɛ wɔ Finder mu',
    revealExplorer: 'Kyerɛ wɔ File Explorer mu',
    revealFileManager: 'Yɛde Folder a ɛwɔ mu no bue',
    revealInSidebar: 'Kyerɛ wɔ filetree mu',
    copyPath: 'Fa Path',
    copyRelativePath: 'Fa Path a ɛbɛyɛ',
    rename: 'Sesa din…',
    delete: 'Paapaa',
    renameTitle: 'Sesa din',
    renameLabel: 'Din foforɔ',
    deleteTitle: name => `Wopɛ sɛ wopaapaa ${name}?`,
    deleteBody: 'Ɛbɛkɔ Trash mu — wubetumi agyegye ase wɔ hɔ.',
    pathCopied: 'Path a yɛakopy'
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Gateway no nkitahodi ayera',
      gatewaySignInRequired: 'Ɛsɛ sɛ wohyɛn gateway no mu',
      ipcBridgeUnavailable: 'Desktop IPC bridge no nni hɔ.',
      backgroundExited: 'OpenAmer background process agya.',
      backgroundExitedDuringStartup: 'OpenAmer background process agya wɔ mfiase.',
      backendStopped: 'Backend agya',
      desktopBootFailed: 'Desktop boot mfere'
    },
    failure: {
      title: 'OpenAmer antumi anfi ase',
      description:
        'Background gateway no amma so. Sɔ akwan a wɔfa so siesie no mu biako a ɛwɔ ase ha. Hwee a ɛwɔ ha nsɛe wo nkɔmmɔbɔ anaa settings.',
      remoteTitle: 'Ɛsɛ sɛ wohyɛn remote gateway no mu',
      remoteDescription:
        'Wo remote gateway session no awie. San hyɛn mu bio na woasan aka. Hwee a ɛwɔ ha nsɛe wo nkɔmmɔbɔ anaa settings.',
      retry: 'San sɔ',
      repairInstall: 'Siesie install',
      useLocalGateway: 'Fa local gateway di dwuma',
      back: 'San kɔ',
      openLogs: 'Bue logs',
      repairHint: 'Repair san yɛ installer no, na ɛbɛtumi afa simma kakra wɔ kɔmputa foforɔ so.',
      signOutAndSignIn: 'Fi mu & hyɛn mu',
      remoteFailureHint: 'Hwɛ gateway URL no ne sign-in no wɔ Gateway settings mu, anaa dan kɔ local gateway no so.',
      hideRecentLogs: 'Fa logs a ɛyɛ foforɔ sie',
      showRecentLogs: 'Kyerɛ logs a ɛyɛ foforɔ',
      signedInTitle: 'Woahyɛn mu',
      signedInMessage: 'Wosan reka remote gateway no ho…',
      signInIncompleteTitle: 'Kɔ mu no ammwie',
      signInIncompleteMessage: 'Login window no to mu ansa na nokorɛdie no awie.',
      signInFailed: 'Kɔ mu no antumi',
      signInToRemoteGateway: 'Kɔ mu kɔ gateway a ɛwɔ akyirikyiri',
      identityProvider: 'wo nokorɛdie provider',
      gatewaySettings: 'Nkitahodi pon nhyehyɛe',
      remoteSignInHint: signInLabel =>
        `Siesie remote browser session a yɛasave no, na ɛbue ${signInLabel}. Fa local gateway na edie bundled backend no.`,
      signInWithProvider: provider => `Yɛhyɛ mu mma ${provider}`
    },
    ready: 'OpenAmer Desktop asiesie',
    desktopBootFailedWithMessage: message => `Desktop boot mfere: ${message}`,
    steps: {
      connectingGateway: 'Yɛredie live desktop gateway so',
      loadingSettings: 'Yɛrekyekyere OpenAmer settings',
      loadingSessions: 'Yɛrekyekyere sessions a ɛyɛ foforɔ',
      startingDesktopConnection: 'Yɛrehyɛ desktop connection ase',
      startingOpenAmerDesktop: 'Yɛrehyɛ OpenAmer Desktop ase…'
    }
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs poo API key no (401).',
      gatewayAuthFailed: 'Gateway authentication antumi — hwɛ wo API_SERVER_KEY.',
      methodNotAllowed: 'Desktop backend no poo saa request no (405 Method Not Allowed). San hyɛ OpenAmer Desktop ase.',
      microphonePermission: 'Wɔammpene microphone so.',
      openaiRejectedApiKey: 'OpenAI poo API key no.',
      openaiTtsNeedsKey: 'OpenAI TTS hia VOICE_TOOLS_OPENAI_KEY anaasɛ OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT hia ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI amgye API key no (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Hyehyɛ speech-to-text ma ɛmfa voice mode.',
      couldNotStartSession: 'Antumi anfi voice session ase.',
      microphoneAccessDenied: 'Wɔammpene microphone so.',
      microphoneConstraintsUnsupported: 'Saa device yi nnye microphone constraints.',
      microphoneFailed: 'Microphone no antumi.',
      microphoneInUse: 'App bi foforo de microphone no reyɛ adwuma.',
      microphonePermissionDenied: 'Wɔammpene microphone so.',
      microphoneStartFailed: 'Antumi anfi microphone recording ase.',
      microphoneUnsupported: 'Saa runtime yi nnye microphone recording.',
      noMicrophone: 'Wɔannya microphone biara.',
      noSpeechDetected: 'Wɔannhunuu kasa biara.',
      playbackFailed: 'Voice playback antumi.',
      recordingFailed: 'Voice recording antumi.',
      transcriptionFailed: 'Voice transcription antumi.',
      transcriptionUnavailable: 'Nne nkyerɛase nni hɔ da.',
      tryRecordingAgain: 'San sɔ nne bio.',
      unavailable: 'Nne nni hɔ'
    },
    region: 'Nkrabea',
    hide: 'Sie',
    show: 'Kyerɛ',
    clearAll: 'Popa nyinaa',
    dismiss: 'Yi nkrabea',
    details: 'Nsɛm pɔtee',
    copyDetail: 'Kɔpi nsɛm pɔtee',
    copyDetailFailed: 'Antumi ankɔpi nkrabea nsɛm pɔtee',
    backendOutOfDateTitle: 'Backend no abɛyɛ deda',
    backendOutOfDateMessage:
      'Wo OpenAmer backend no yɛ deda sen desktop build yi, na ebetumi anyɛ adwuma yie. San yɛ update ma wɔn hyia.',
    installMethodUnsupportedTitle: 'Install method a wɔnnye ntom',
    updateOpenAmer: 'San yɛ OpenAmer update',
    updateReadyTitle: 'Update no ayɛ krado',
    seeWhatsNew: 'Hwɛ deɛ ɛyɛ foforɔ',
    native: {
      approvalTitle: 'Penkɔ hia',
      approveAction: 'Penkɔ',
      rejectAction: 'Po',
      inputTitle: 'Hia nsɛm',
      inputBody: 'OpenAmer retwɛn wo mmuae.',
      turnDoneTitle: 'OpenAmer awie.',
      turnDoneBody: 'Mmuae no ayɛ krado.',
      turnErrorTitle: 'Ntwa no ankɔ yie',
      backgroundDoneTitle: 'Akyi adwuma awie',
      backgroundFailedTitle: 'Akyi adwuma ankɔ yie',
      creditsTitle: 'Krɛdit'
    },
    more: count => `${count} foforo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Nsakrae foforo ${count} wɔ hɔ${count === 1 ? '' : 's'}.`
  },
  keybinds: {
    set: 'Hyɛ',
    categories: {
      composer: 'Nkyerɛwbea',
      profiles: 'Profail',
      session: 'Nhyiam',
      navigation: 'Akwan',
      view: 'Hwɛ'
    },
    actions: {
      'keybinds.openPanel': 'Bue kibɔde nkwan tiawa',
      'nav.commandPalette': 'Bue ahyɛde palette',
      'nav.commandCenter': 'Bue ahyɛde beae',
      'nav.settings': 'Bue nhyehyɛe',
      'nav.profiles': 'Bue profail',
      'nav.skills': 'Bue nyansa',
      'nav.messaging': 'Bue nkɔmmɔbɔ',
      'nav.artifacts': 'Bue nneɛma',
      'nav.cron': 'Bue adwuma a wɔahyehyɛ',
      'nav.agents': 'Bue asomfo',
      'session.new': 'Nhyiam foforo',
      'session.newTab': 'Nhyiam foforo tab',
      'session.newWindow': 'Tokuro foforo',
      'session.next': 'Nhyiam a edi hɔ',
      'session.prev': 'Sɛso a etwaam',
      'session.slot.1': 'Dane kɔ sɛso 1 a ɛbaa so',
      'session.slot.2': 'Dane kɔ sɛso 2 a ɛbaa so',
      'session.slot.3': 'Dane kɔ sɛso 3 a ɛbaa so',
      'session.slot.4': 'Dane kɔ sɛso 4 a ɛbaa so',
      'session.slot.5': 'Dane kɔ sɛso 5 a ɛbaa so',
      'session.slot.6': 'Dane kɔ sɛso 6 a ɛbaa so',
      'session.slot.7': 'Dane kɔ sɛso 7 a ɛbaa so',
      'session.slot.8': 'Dane kɔ sɛso 8 a ɛbaa so',
      'session.slot.9': 'Dane kɔ sɛso 9 a ɛbaa so',
      'session.focusSearch': 'Hwɛ sɛso',
      'session.togglePin': 'Fa sɛso a ɛwɔ hɔ si so / yi so',
      'workspace.newWorktree': 'Worktree fofor',
      'composer.focus': 'Kɔ composer so',
      'composer.modelPicker': 'Bue model pawbea',
      'composer.voice': 'Hyɛ ase / gyae nne nkɔmmɔ',
      'view.toggleSidebar': 'Dane sɛso nkyɛnmu',
      'view.toggleRightSidebar': 'Dane fael hwɛbea',
      'view.toggleReview': 'Dane nhwɛso pane',
      'view.showFiles': 'Kyerɛ fael hwɛbea',
      'composer.help': 'Mmoa ntɛm',
      'composer.history': 'Sesa popover / abakɔsɛm',
      'composer.cancel': 'Ka popover to mu · gyae nkɔso',
      'view.showTerminal': 'Sesa terminal',
      'view.newTerminal': 'Terminal foforɔ',
      'view.nextTerminal': 'Terminal a ɛdi so',
      'view.prevTerminal': 'Terminal a ɛdi kan',
      'view.closeTerminal': 'Gyina terminal',
      'view.terminalSelection': 'Kyerɛ terminal selection no ma composer',
      'view.closeTab': 'Gyina tab',
      'view.reopenTab': 'Bue tab a wagyina no bio',
      'view.flipPanes': 'Sesa sidebar baako',
      'appearance.toggleMode': 'Sesa light / dark',
      'profile.default': 'Kɔ profael a wɔahyɛ ato hɔ no so',
      'profile.switch.1': 'Kɔ profael 1 so',
      'profile.switch.2': 'Kɔ profael 2 so',
      'profile.switch.3': 'Kɔ profael 3 so',
      'profile.switch.4': 'Kɔ profael 4 so',
      'profile.switch.5': 'Kɔ profael 5 so',
      'profile.switch.6': 'Kɔ profael 6 so',
      'profile.switch.7': 'Kɔ profael 7 so',
      'profile.switch.8': 'Kɔ profael 8 so',
      'profile.switch.9': 'Kɔ dwumadi nhyehyɛe 9 so',
      'profile.switch.10': 'Kɔ dwumadi nhyehyɛe 10 so',
      'profile.switch.11': 'Kɔ dwumadi nhyehyɛe 11 so',
      'profile.switch.12': 'Kɔ dwumadi nhyehyɛe 12 so',
      'profile.switch.13': 'Kɔ dwumadi nhyehyɛe 13 so',
      'profile.switch.14': 'Kɔ dwumadi nhyehyɛe 14 so',
      'profile.switch.15': 'Kɔ dwumadi nhyehyɛe 15 so',
      'profile.switch.16': 'Kɔ dwumadi nhyehyɛe 16 so',
      'profile.switch.17': 'Kɔ dwumadi nhyehyɛe 17 so',
      'profile.switch.18': 'Kɔ dwumadi nhyehyɛe 18 so',
      'profile.next': 'Dwumadi nhyehyɛe a edi hɔ',
      'profile.prev': 'Dwumadi nhyehyɛe a edi kan',
      'profile.toggleAll': 'Sesa ɔdefo ho nsɛm nyinaa hwɛbea',
      'profile.create': 'Yɛ ɔdefo ho nsɛm foforo',
      'composer.send': 'Soma nkra',
      'composer.newline': 'Hyɛ nkyerɛwde foforo ase',
      'composer.steer': 'Kyerɛ kyɛfa a ɛrekɔ so no kwan',
      'composer.queue': 'Fa nkra to twɛn',
      'composer.sendQueued': 'Soma kyɛfa a edi hɔ a ɛretwɛn no',
      'composer.mention': 'Twe adwene si fael, folda ne URL so',
      'composer.slash': '/ ahyɛde pawbea'
    },
    title: 'Kibɔɔd akwan tiawa',
    subtitle: open => `Fi shortcut bi na sesa no · ${open} bue saa panel yi bio.`,
    search: 'Hwehwɛ shortcuts…',
    rebind: 'Sesa',
    reset: 'Siesie mfiase',
    resetAll: 'Siesie nyinaa',
    pressKey: 'Mi key bi…',
    conflictWith: label => `Wɔde “${label}” ayɛ no nso`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer krɛdit asa',
    fallbackMessage: 'Wo akonta krɛdit asa. Fa krɛdit ka ho na kɔ so.',
    openBilling: 'Bue billing',
    addCredits: 'Ka krɛdit ho',
    dismiss: 'Popa',
    titleProvider: provider => `Credits awie — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sie sidebar',
    showSidebar: 'Kyerɛ sidebar',
    search: 'Hwehwɛ',
    searchTitle: 'Hwehwɛ sessions, views, ne actions',
    swapSidebarSides: 'Sesa sidebar baako',
    swapSidebarSidesTitle: 'Sesa sessions ne file browser baako',
    hideRightSidebar: 'Hye right sidebar',
    showRightSidebar: 'Kyerɛ right sidebar',
    muteHaptics: 'Yɛ haptics kom',
    unmuteHaptics: 'Yɛ haptics dwen',
    openSettings: 'Bue settings',
    openStarmap: 'Bue memory graph',
    openKeybinds: 'Kibɔɔd akwan tiawa',
    layoutEditor: 'Nhyehyɛe sesafo',
    layoutEditorTitle: 'Layout editor — ⌘-click siesie layout no',
    minimize: 'Yɛ ketewa',
    maximize: 'Yɛ kɛse',
    closeWindow: 'Ka mu'
  },
  language: {
    label: 'Kasa',
    description: 'Paw kasa ma desktop interface no.',
    saving: 'Ɛrekora kasa…',
    saveError: 'Kasa nsesae no antumi',
    switchTo: 'Sesa kasa',
    searchPlaceholder: 'Hwehwɛ kasa…',
    noResults: 'Kasa biara nni hɔ'
  },
  settings: {
    closeSettings: 'Ka nhyehyɛe to mu',
    exportConfig: 'Yi nhyehyɛe adi',
    importConfig: 'Fa nhyehyɛe bra',
    resetToDefaults: 'San kɔ ahyɛase so',
    resetConfirm: 'San nhyehyɛe nyinaa kɔ OpenAmer ahyɛase so?',
    exportFailed: 'Yi adi no antumi',
    resetFailed: 'San kɔ no antumi',
    nav: {
      providers: 'Adehyɛfo',
      providerAccounts: 'Akonta',
      providerApiKeys: 'API safoa',
      providerCustomEndpoints: 'Nkitahodi awiee mmeae a woahyɛ',
      gateway: 'Ɔpon',
      apiKeys: 'Nnwinnade ne Nsafoa',
      keybinds: 'Keyboard akwan tiawa',
      keysTools: 'Nnwinnade',
      keysSettings: 'Nhyehyɛe',
      mcp: 'MCP',
      archivedChats: 'Nkɔmmɔ a wɔde asie',
      about: 'Ho nsɛm',
      billing: 'Ka ho akontaabu',
      notifications: 'Amanneɛbɔ',
      plugins: 'Nka ho dwumadi',
      groups: {
        chat: 'Nkɔmmɔ & mmuae',
        connect: 'Kwan & nsafoa',
        behavior: 'Suban',
        surface: 'Nkitahodie',
        system: 'Nhyehyɛe'
      },
      appearanceViews: {
        display: 'Nhwɛso',
        language: 'Kasa',
        pet: 'Aboafo',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model titiriw',
        fallback: 'Model ananmu',
        auxiliary: 'Model aboafo',
        subagents: 'Aboafo nketewa',
        moa: 'Aboafo afra'
      }
    },
    plugins: {
      empty: 'Desktop plugin biara nni hɔ a wɔasɛn.',
      kinds: {
        bundled: 'Wɔabɔ mu',
        disk: 'Wɔ disk so',
        runtime: 'Berɛ a ɛyɛ adwuma'
      },
      title: 'Kɔmputa so nka ho dwumadi',
      blurb:
        'Nneɛma a ɛtrɛw dwumadi yi anim a wɔde ahyɛ mu — wɔde ka ho bere a wɔyɛe, anaa wɔde guu desktop-plugins faelkorabea no mu (nea OpenAmer kyerɛw ka ho). Sɛ wudum nka ho dwumadi bi a, ɛgyae adwuma ntɛm ara, na ɛkɔ so dum bere a wosan hyɛ ase mpo.',
      count: n => `Wɔde ${n} ahyɛ mu`,
      openFolder: 'Bue nkaho no folda',
      rescan: 'San hwehwɛ',
      reveal: 'Kyerɛ wɔ fael sohwɛfo mu',
      enable: 'Ma ɛnyɛ adwuma',
      disable: 'Gyae adwuma',
      failed: 'Anyɛ yiye',
      manage: 'Hua agent plugins'
    },
    notifications: {
      title: 'Amanneɛ',
      intro:
        'Desktop amanneɛ a ɛfiri device no mu, a ɛsono app mu toast ho. Eyinom wɔ device no so — kɔmputa biara kora ne nhyehyɛe ankasa.',
      enableAll: 'Sɔ amanneɛ ano',
      enableAllDesc: 'Switch titiriw. Dɔm no so na amanneɛ a ɛwɔ ase ha nyinaa nnyɛ kɔ.',
      focusedHint: 'Awie ho amanneɛ bɛba aberɛ a OpenAmer wɔ background nko ara.',
      kinds: {
        approval: {
          label: 'Wohia apene',
          description: 'Command bi retwɛn wo sɛ wopene so anaa wopɔ no.'
        },
        input: {
          label: 'Wohia nneɛma a wode bɛhyɛ mu',
          description: 'OpenAmer abisa asɛm bi anaa ɔhia password anaa kokoram bi.'
        },
        turnDone: {
          label: 'Mmuaɛ asi',
          description: 'Nkɔso bi awie aberɛ a OpenAmer wɔ background.'
        },
        turnError: {
          label: 'Nkɔso no kɔɔ basaa',
          description: 'Nkɔso bi baa awiei wɔ mfomso mu.'
        },
        backgroundDone: {
          label: 'Background adwuma awie',
          description: 'Terminal command bi a wɔde kɔɔ background awie.'
        },
        credits: {
          label: 'Kredi ho amanneɛ',
          description: 'Sika ho kwan no agyae anaa wɔasane abue.'
        }
      },
      test: 'Soma sɔhwɛ nkra',
      testTitle: 'OpenAmer',
      testBody: 'Nkra no reyɛ adwuma.',
      testSent: 'Wɔasoma sɔhwɛ. Sɛ biribiara mpue a, hwɛ wo OS nkra ho kwan ne Focus/Do Not Disturb.',
      testUnsupported: 'Saa nhyehyɛe yi nnye native nkra.',
      completionSoundTitle: 'Awiei Nne',
      completionSoundDesc: 'Ɛbɔ berɛ a ɔyɛfo adwuma wie. Paw preset na hwɛ no wɔ ha.',
      completionSoundPreview: 'Hwɛ ansa'
    },
    sections: {
      model: 'Nhwɛso',
      chat: 'Nkɔmmɔ',
      appearance: 'Sɛnea ɛte',
      workspace: 'Adwumabea',
      safety: 'Ahobammɔ',
      memory: 'Nkae & Nsɛm a ɛfa ho',
      voice: 'Nne',
      advanced: 'Nkɔso'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop ho nsɛm',
      config: 'Hwehwɛ nhyehyɛe...',
      gateway: 'Gateway nkitahodi...',
      keys: 'Hwehwɛ API nsafoa...',
      mcp: 'Hwehwɛ MCP somfo...',
      sessions: 'Hwehwɛ nhyiam a wɔakora so...'
    },
    appearance: {
      embedsTitle: 'Nneɛma a wɔhyɛ mu',
      embedsDesc:
        'Nhwɛso fɛfɛ fi wɛbsaet afoforo so (YouTube, X, …). Bisa kyerɛ beae a wɔde si anan mu kosi sɛ wobɛma kwan ma biara; Bere nyinaa de no ba nkwa so; Dum gya links a ɛyɛ mfe.',
      embedsAsk: 'Bisa',
      embedsAlways: 'Bere nyinaa',
      embedsOff: 'Dum',
      product: 'Adeyɛ',
      productDesc: 'Nnwuma a wɔde yɛ adwuma, a ɛyɛ mmerɛw ma nnipa, ne nkɔmmɔ tiawa.',
      technical: 'Mfiridwuma',
      technicalDesc: 'Fa nnwuma args/results a ɛnyɛ nsusui ne nsɛm a ɛwɔ fam.',
      themeTitle: 'Tema',
      themeDesc: 'Desktop palette nko ara. Wɔde mode a wɔapaw no to so.',
      installTitle: 'Fa fi VS Code mu si',
      installDesc:
        'Fa Marketplace extension id (e.g. dracula-theme.theme-dracula) hyɛ mu na dane ne color theme no yɛ desktop palette.',
      installButton: 'Fa si',
      installing: 'Ɛresi so…',
      installError: 'Entumi mfa theme no nsi.',
      removeTheme: 'Yi theme no',
      importedBadge: 'Wɔde aba',
      pet: {
        title: 'Aboa',
        intro:
          'Fa petdex mascot a ɛyɛ animated a ɛtɛtɛ app no so, na ɛyɛ nneɛma a OpenAmer yɛ no so adwuma — ɔtɔ mmirika bere a tools redi, ɔdi nkonimdie bere a biribi yɛ yiye, na ɔyɛ abaw bere a mfomso ba.',
        restartHint:
          'Mmoa hia restart ntɛm — app a ɛredi no fii ase ansa na wɔde feature yi aba. Fi OpenAmer mu na san bue, na san bra ha.',
        on: 'So',
        off: 'Dum',
        scaleTitle: 'Kɛse',
        scaleDesc: 'Sesa mascot a ɛtɛtɛ no kɛse. Ɛyɛ adwuma wɔ baabiara ntɛm ara.',
        roamTitle: 'Kɔ akyinnye',
        roamDesc: 'Ma mmoa no ntete kɔ window no mu n’ankasa bere a ɛnnyɛ hwee.',
        chooseTitle: 'Yi mmoa',
        chooseDesc: 'Sɛ woyi bi a, ɛde no si hɔ (sɛ ɛho hia) na ɛma no yɛ adwuma.',
        searchPlaceholder: 'Hwehwɛ mmoa…',
        unreachable: 'Entumi nkɔ petdex gallery no so. Hwɛ wo connection na san bue page yi.',
        installedTag: 'wɔde asi hɔ',
        generatedTag: 'Wɔyɛe',
        deleteBody: 'Yei pepa mmoa no koraa — wontumi mfa nsi hɔ bio.',
        deleteConfirm: 'Pepa',
        renameTitle: 'San to mmoa din',
        renamePlaceholder: 'To wo mmoa din',
        renameSave: 'Sie',
        noneAvailable: 'Mmoa biara nni hɔ a wobetumi aso no seesei.',
        turnOnFailed: 'Yɛantumi ansɔ pet no.',
        turnOffFailed: 'Yɛantumi andum pet no.',
        noMatch: query => `Ofie aboa biara ne "${query}" nhyia.`,
        countCapped: (cap, total) => `Wɔrekyerɛ ${cap} wɔ ${total} mu — kyerɛw na paw no mu.`,
        count: n => `${n} ofie aboa${n === 1 ? '' : 's'}.`,
        uninstall: name => `Yi ${name} fi mu`,
        delete: name => `Yi ${name} fi hɔ`,
        deleteTitle: name => `Yi ${name} fi hɔ?`,
        rename: name => `Sesa ${name} din`,
        exportPet: name => `Fa ${name} kɔ abɔnten`,
        adoptFailed: slug => `Antumi amfa ${slug} anni dwuma`,
        uninstallFailed: slug => `Antumi anyi ${slug} amfi afiri no so`,
        renameFailed: slug => `Antumi ansesa ${slug} din`,
        exportFailed: slug => `Antumi amfa ${slug} ankɔ abɔnten`
      },
      title: 'Animdi',
      intro:
        'Yinom yɛ sɛnea nneɛma da adi ho nhyehyɛe a ɛyɛ kɔmputa so nko ara. Tebea no hwɛ hann so; kɔla nhyehyɛe no hwɛ kɔla titiriw ne nkɔmmɔbea no animdi so.',
      colorMode: 'Kɔla Tebea',
      colorModeDesc: 'Paw tebea pɔtee bi anaa ma OpenAmer nni wo kɔmputa nhyehyɛe akyi.',
      toolViewTitle: 'Adwinnade Frɛ Nkyerɛkyerɛ',
      toolViewDesc:
        'Dwumadi tebea no sie adwinnade no nsɛm a wɔnsiesiei; Mfiridwuma tebea no kyerɛ nea ɛkɔ mu ne nea efi mu nyinaa.',
      uiScaleTitle: 'Animdi Kɛseyɛ',
      uiScaleDesc: (percent: number) =>
        `Ɛsesa nkyerɛwee ne nneɛma a wode di dwuma no kɛseyɛ wɔ dwumadi no nyinaa mu. Cmd/Ctrl ne +, - ne 0 nso yɛ adwuma. Mprempren: ${percent}%.`,
      translucencyTitle: 'Mfɛnsere mu a ɛma wohu akyi',
      translucencyDesc: "Hwɛ w'adwuma pon fa mfɛnsere no nyinaa mu. macOS ne Windows nkutoo.",
      backdropTitle: 'Nkɔmmɔbɔ akyi mfonini',
      backdropDesc: 'Ohoni mfonini a ano nyɛ den wɔ nkɔmmɔbɔ no akyi.',
      embedsReset: (count: number) => `San hyɛ ase ${count} wɔma ho kwan ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Wɔakora so ama ${profile} ho nsɛm — obiara ho nsɛm kura n'ankasa ahosiesie.`,
      installPlaceholder: 'ɔmantamfo.ntrɛwmu',
      installed: name => `Wɔde “${name}” ahyɛ mu.`,
      themeDescriptions: {
        cyberpunk: 'Neon green wɔ black so — matrix terminal',
        ember: 'Crimson dɔte ne bronze — forge adom',
        midnight: 'Blue-violet dɔte a ɛwɔ ne cool accents',
        mono: 'Grayscale clean — kakraa ne a ɛka',
        openamer: 'Glass neutrals ne OpenAmer blue accents',
        'openamer-2026': 'Grey akyerɛ, akoma black nkyerɛ, pill composer — 2026 standard',
        slate: 'Slate blue akyerɛ — developer theme a nsɔhwɛfo',
        'openamer-2027': 'Krataa a wɔasoa so kanvas, obsidian tuntum, sɛnkyerɛnne bruu baako — 2027 gyinapɛn no'
      },
      themeSearchPlaceholder: 'Hwehwɛ wo themes anaa VS Code Marketplace…',
      themeMarketplaceTag: 'Efi VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Version no nni hɔ.',
      updates: 'Nsesae',
      checkNow: 'Hwɛ seesei',
      checking: 'Ɛrehwɛ…',
      seeWhatsNew: 'Hwɛ deɛ ɛyɛ foforɔ',
      updateNow: 'Sakra seesei',
      releaseNotes: 'Nsɛm a ɛwɔ nsakrae no mu',
      onLatest: 'Wowɔ version foforɔ no so.',
      installing: 'Nsakrae bi rehyɛ seesei.',
      cantUpdate: 'Build yi ntumi nsakra ne ho fi app no mu.',
      cantReach: 'Yɛantumi andu update server no so.',
      tapCheck: 'Mia "Hwɛ seesei" sɛ wohwɛ nsakrae.',
      justNowSuffix: '· seesei ara',
      automaticUpdates: 'Nsakrae a ɛba no ara',
      automaticUpdatesDesc: 'OpenAmer hwɛ nsakrae a ɛba no ara wɔ akyi, na ɛka kyerɛ wo sɛ bi ayɛ krado.',
      never: 'da',
      justNow: 'seesei ara',
      heading: 'OpenAmer Kɔmputa So',
      version: value => `Nkyerɛase ${value}`,
      updateReady: count => `Nsakrae foforo ayɛ krado (nsakrae ${count}${count === 1 ? '' : 's'} ka ho).`,
      lastChecked: age => `Wɔhwɛɛ mu nea etwa to ${age}`,
      branchCommit: (branch, commit) => `Baa ${branch} · Nsakyerae ${commit}`,
      minAgo: count => `Simma ${count} a atwam`,
      hoursAgo: count => `Nnɔnhwerew ${count} a atwam`,
      daysAgo: count => `Nna ${count} a atwam`
    },
    config: {
      none: 'Hwee',
      noneParen: '(hwee)',
      builtinOnly: 'Deɛ ɛwɔ mu nko ara',
      notSet: 'Wɔnnhyɛɛ',
      commaSeparated: 'Nneɛma a wɔde comma akyekyere',
      loading: 'Ɛreloa OpenAmer nhyehyɛe...',
      emptyTitle: 'Hwee nni hɔ a wɔbɛhyehyɛ',
      emptyDesc: 'Saa ɔfa yi nni nhyehyɛe a wotumi sesa.',
      failedLoad: 'Nhyehyɛe no antumi anloa',
      autosaveFailed: 'Nkankyee sie no antumi',
      imported: 'Wɔde nhyehyɛe no aba',
      invalidJson: 'Nhyehyɛe JSON no nyɛ',
      keepAwakeTitle: 'Ma kɔmputa no nda',
      keepAwakeDesc:
        'Bɔ mfiri yi ho ban mma ɛnda, na adwuma tenten anaa anadwo adwuma no nkɔ so. Hwɛbea no da so tumi yɛ sum.'
    },
    credentials: {
      pasteKey: 'Tare kii',
      optional: 'Sɛ wopɛ',
      enterValueFirst: 'Kyerɛw biribi kan.',
      couldNotSave: 'Antumi ansie nsɛm a ɛfa kwan ho no.',
      remove: 'Yi',
      getKey: 'Nya kii',
      saving: 'Ɛrekora',
      pasteLabelKey: label => `Fa ${label} safoa no hyɛ ha`
    },
    envActions: {
      credentialActions: 'Tumi nsɛm ho nneyɛe',
      manageInKeys: 'Hwɛ so wɔ API Keys mu',
      docs: 'Nkrataa',
      hideValue: 'Fa boɔ no sie',
      revealValue: 'Da boɔ no adi',
      replace: 'Sesa',
      set: 'Hyɛ',
      clear: 'Popa',
      actionsFor: label => `Nneyɛe ma ${label}`
    },
    gateway: {
      loading: 'Ɛrelood gateway nhyehyɛe...',
      unavailableTitle: 'Gateway nhyehyɛe nni hɔ',
      unavailableDesc: 'Desktop IPC bridge no mma gateway nhyehyɛe no adi.',
      title: 'Gateway Nkitahodie',
      envOverride: 'env di so',
      intro:
        'OpenAmer Desktop fi ase di ne gateway a ɛwɔ ha so nkutoo ɛnam so. Fa gateway a ɛwɔ akyirikyiri di dwuma bere a wopɛ sɛ saa app yi hwɛ OpenAmer backend a ɛreyɛ adwuma dedaw wɔ afiri foforo so anaa proxy a wogye to mu no so. Paw profile a ɛwɔ ase ha ma ɛnya ne remote host ankasa.',
      appliesTo: 'Ɛfa ho',
      allProfiles: 'Profile nyinaa',
      defaultConnection: 'Nkitahodie a ɛyɛ default ma profile biara a onni ne ankasa override.',
      envOverrideTitle: 'Environment variables na ɛhwɛ desktop session yi so.',
      envOverrideDesc:
        'Yi OPENAMER_DESKTOP_REMOTE_URL ne OPENAMER_DESKTOP_REMOTE_TOKEN fi hɔ na fa nhyehyɛe a wɔasie no a ɛwɔ ase ha di dwuma.',
      modeTitle: 'Nkitahodi kwan',
      localTitle: 'Mpɔtam kwan',
      localDesc: 'Hyɛ OpenAmer backend a ɛyɛ kokoam ase wɔ localhost. Eyi yɛ default na ɛyɛ adwuma a intanɛt nni hɔ.',
      inheritTitle: 'Fa kwan default no di dwuma',
      inheritDesc: 'Yi profile yi nsakrae no fi hɔ na fa nkitahodi default no di dwuma.',
      remoteTitle: 'Kwan a ɛwɔ akyirikyiri',
      remoteDesc: 'Fa desktop shell yi bɔ OpenAmer backend a ɛwɔ akyirikyiri.',
      remoteAuthHint:
        'Gateway a wɔhwɛ so no de OAuth anaa username ne password di dwuma; nea woara hwɛ so no betumi de session token adi dwuma.',
      cloudDesc: 'Kɔ mu pɛn baako wɔ OpenAmer Cloud na paw agents a ɛwɔ wo account so — ɛnhia sɛ wotwa URL gu so.',
      cloudSignIn: 'Kɔ mu wɔ OpenAmer Cloud',
      cloudSignedIn: 'Wokɔɔ mu wɔ OpenAmer Cloud',
      cloudNeedsSignIn: 'Kɔ mu wɔ OpenAmer Cloud na hwehwɛ agents a ɛwɔ wo account so.',
      cloudSignedInDesc: 'Wokɔɔ mu. Paw agent bi a ɛwɔ ase ha; session no sesa no ankasa.',
      cloudAgentsTitle: 'Wo agents',
      cloudOrgPickerTitle: 'Paw ekuo bi',
      cloudOrgSelect: 'Paw',
      cloudOrgChange: 'Sesa ekuo',
      cloudLoadingAgents: 'Ɛreloa wo agents…',
      cloudNoAgents: {
        before: 'Yennya adwumayɛfo biara wɔ akaunt yi so. Bɔ bi wɔ',
        linkText: 'OpenAmer kwan',
        after: ', na san hyɛ.'
      },
      cloudRefresh: 'San hyɛ',
      cloudConnect: 'Ka bom',
      cloudConnecting: 'Ɛreka bom…',
      cloudDiscoverFailed: 'Yentumi anloɔd OpenAmer Cloud adwumayɛfo no',
      cloudConnectFailed: 'Yentumi anka adwumayɛfo no ho',
      cloudSignInFailed: 'OpenAmer Cloud kɔ mu antumi',
      cloudSignedOutTitle: 'Wofii OpenAmer Cloud mu',
      cloudSignedOutMessage: 'Wopepaa OpenAmer Cloud session no.',
      cloudConnectedTitle: 'Aka bom',
      cloudConnectedPill: 'Aka bom',
      cloudAgentProvisioning: 'Ɛresiesie…',
      remoteUrlTitle: 'URL akyirikyiri',
      remoteUrlDesc:
        'URL fapem ma dashboard backend a ɛwɔ akyirikyiri no. Yɛde path prefixes di dwuma, sɛ nhwɛso /openamer.',
      probing: 'Yɛresɔ hwɛ sɛnea gateway yi si bɔ mu…',
      probeError: 'Yentumi amma gateway yi so da. Hwɛ URL no — auth method bɛda adi bere a ɛbɛgye so.',
      signedIn: 'Woakɔ mu',
      signIn: 'Kɔ mu',
      signOut: 'Fi mu',
      authTitle: 'Nhwehwɛmu',
      authSignedInPassword: 'Saa gateway yi de username ne password di dwuma. Wokɔɔ mu; session no sesa no ankasa.',
      authSignedInOauth: 'Saa gateway yi de OAuth di dwuma. Wokɔɔ mu; session no sesa no ankasa.',
      authNeedsPassword: 'Saa gateway yi de username ne password di dwuma. Kɔ mu na ma desktop app yi kwan.',
      tokenDesc: 'Dashboard session token a wɔde fa REST ne WebSocket mu. Gya no mpan na wokora token a wɔasave no.',
      savedToken: 'wɔasave',
      pasteSessionToken: 'Tare session token',
      testRemote: 'Sɔ remote hwɛ',
      saveForRestart: 'Sie ma restart a ɛdi hɔ',
      saveAndReconnect: 'Sie na san kɔ',
      diagnostics: 'Nhwehwɛmu',
      diagnosticsDesc: 'Kyerɛ desktop.log wɔ wo file manager mu — ɛboa bere a gateway no antumi anhyɛ ase.',
      openLogs: 'Bue logs',
      incompleteTitle: 'Remote gateway no nwiee',
      incompleteSignIn: 'Ka remote URL gu mu na kɔ mu ansa na woadan akɔ remote.',
      incompleteToken: 'Ka remote URL ne session token gu mu ansa na woadan akɔ remote.',
      incompleteSignInTest: 'Ka remote URL gu mu na kɔ mu ansa na wosɔ hwɛ.',
      incompleteTokenTest: 'Ka remote URL ne session token gu mu ansa na wosɔ hwɛ.',
      enterUrlFirst: 'Hyɛ URL a ɛwɔ akyiri no kan.',
      restartingTitle: 'Gateway nkitahodi resan fii ase.',
      savedTitle: 'Wɔasie Gateway nhyehyɛe no.',
      restartingMessage: 'OpenAmer Desktop bɛsan akɔ nkitahodi mu de nhyehyɛe a wɔasie no — shell no bɛkɔ so abue.',
      savedMessage: 'Wɔasie ama nsan fii ase a edi hɔ.',
      reachableTitle: 'Wobetumi adu remote gateway no ho.',
      signedOutTitle: 'Woafii mu.',
      signedOutMessage: 'Wɔapepa remote gateway session no.',
      failedLoad: 'Gateway nhyehyɛe no antumi anloa.',
      signInFailed: 'Sign-in antumi anyɛ yie.',
      signOutFailed: 'Sign-out antumi anyɛ yie.',
      testFailed: 'Remote gateway sɔhwɛ no antumi anyɛ yie.',
      applyFailed: 'Antumi de gateway nhyehyɛe no anni dwuma.',
      saveFailed: 'Antumi ansie gateway nhyehyɛe no.',
      sshTitle: 'Fa SSH bɔ nkitahodi.',
      sshDesc:
        'Wɔde SSH hyɛ OpenAmer ase wɔ remote so na wɔde tunnel ba app yi mu — ɛnhia sɛ wobɛhyɛ biribiara ase anaasɛ bɛda no adi. Ɛhwehwɛ SSH key access a ɛyɛ adwuma wɔ host no so.',
      sshTrustHint:
        'Host key a edi kan a wɔde bɛba no, wɔde bɛgye no adi na wɔapin no; nsakrae a ɛba akyire no bɛma wɔasiw kwan.',
      sshHostDesc: 'user@host, anaasɛ Host alias a efi ~/.ssh/config.',
      sshHostPick: 'Yi host bi…',
      sshHostPickTitle: 'Hɔst',
      sshHostPickDesc: 'Host alias a efi ~/.ssh/config mu, anaasɛ Custom na kyerɛw bi.',
      sshHostCustom: 'Custom (kyerɛw no ankasa)…',
      sshUserTitle: 'Ɔdefo',
      sshUserDesc: 'Ɛhwee = ~/.ssh/config anaasɛ wo ɔdefo a ɔwɔ hɔ nnɛ.',
      sshUserPlaceholder: 'efi ~/.ssh/config',
      sshPortTitle: 'Pɔt',
      sshPortDesc: 'Ɛhwee = 22 anaasɛ ~/.ssh/config pɔt.',
      sshKeyTitle: 'Nimdeɛ fael',
      sshKeyDesc: 'Private key kwan. Ɛhwee = ssh-agent anaasɛ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer kwan (sɛ wopɛ)',
      sshOpenAmerPathDesc: 'Kwan a ɛkɔ openamer binary a ɛwɔ akyirikyiri no so. Ɛhwee = auto-detect.',
      sshOpenAmerPathPlaceholder: 'hunu no ankasa',
      sshTestConnection: 'Sɔ SSH hwɛ',
      sshConnect: 'Ka bom',
      sshButtonsHint: 'Sie bɛyɛ adwuma wɔ launch a ɛdi hɔ no. Ka bom san bɔ mu nnɛ.',
      sshIncompleteHost: 'Kyerɛw SSH host ansa na woka bom.',
      sshErrUnreachable: 'Yɛantumi anndu host no so wɔ SSH so. Hwɛ host, pɔt, ne wo network.',
      sshErrAuth:
        'SSH authentication antumi. Fa wo key gu ssh-agent (ssh-add) mu anaasɛ hyɛ IdentityFile wɔ ~/.ssh/config mu — OpenAmer yɛ ssh a ɛnyɛ interactive.',
      sshErrHostKey:
        'Host key no ASAKYERA fi bere a wokaa bom no. Hwɛ sɛ eyi yɛ nea wotɔ sɛ ɛbɛba, na tu ssh-keygen -R <host> na san ka bom.',
      sshErrNotInstalled:
        'Wɔninstall OpenAmer wɔ remote host no so. Install no hɔ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) anaasɛ hyɛ OpenAmer path no.',
      sshErrPlatform:
        'Remote platform no nnyɛ supported. OpenAmer Desktop SSH mode boa Linux, macOS, ne Windows remote hosts.',
      sshErrTimeout: 'SSH connection no kɔɔ time out. Ebia wontumi nka host no anaasɛ ɔda.',
      sshErrUpdateRequired: 'Update OpenAmer wɔ remote host no so ansa na Desktop SSH aka.',
      sshErrUnknown: 'SSH connection no anyɛ yie.',
      profileConnection: profile =>
        `Wɔde nkitahodi yi di dwuma bere a “${profile}” nkutoo ne nhyehyɛe a ɛreyɛ adwuma. Paw Fa kwan a wɔahyɛ ato hɔ di dwuma na yi nhyehyɛe soronko no fi hɔ.`,
      cloudTitle: 'OpenAmer Mununkum',
      cloudSignInTitle: 'OpenAmer Mununkum',
      cloudOrgRole: role => `Dwumadi: ${role}`,
      cloudConnectedTo: name => `Wɔde akɔka ${name} ho.`,
      cloudStatusLabel: status => `Tebea: ${status}`,
      signInWith: provider => `Fa ${provider} kɔ mu`,
      authNeedsOauth: provider =>
        `Saa kwanpon yi de OAuth na ɛyɛ adwuma. Fa ${provider} kɔ mu na ma saa kɔmputa so app yi kwan.`,
      tokenTitle: 'Nhyiam ahyɛnsode',
      existingToken: value => `Ahyɛnsode a ɛwɔ hɔ ${value}`,
      connectedTo: (baseUrl, version) => `Ɛne ${baseUrl}${version ? ` · OpenAmer ${version}` : ''} anya nkitahodi`,
      sshHostTitle: 'Ɔsomfo',
      sshReachable: (host, platform) => `Wotumi du hɔ: ${host} (${platform}) — Wɔahu OpenAmer`
    },
    mcp: {
      reloadFailed: 'MCP san hyɛ no annyɛ yie',
      savedTitle: 'Wɔasie MCP sɛva no',
      newServer: 'Sɛva foforo',
      reload: 'San hyɛ MCP',
      reloading: 'Ɛresan hyɛ...',
      emptyTitle: 'MCP sɛva biara nni hɔ',
      emptyDesc: 'Fa stdio anaasɛ HTTP sɛva ka ho ma MCP mfidie da adi.',
      disabled: 'Wɔadum',
      editServer: 'Sesa sɛva',
      name: 'Din',
      serverJson: 'Sɛva JSON',
      remove: 'Yi',
      saveServer: 'Sie sɛva',
      test: 'Sɔ nkitahodi',
      testing: 'Ɛresɔ...',
      testFailed: 'Nkitahodi no annyɛ yie',
      tabServers: 'Sɛva',
      tabCatalog: 'Katalɔg',
      catalogLoading: 'Ɛrehyɛ MCP katalɔg...',
      catalogLoadFailed: 'MCP katalɔg no antumi anhyɛ',
      loading: 'Ɛreloa MCP servers...',
      failedLoad: 'MCP config no anloa.',
      nameRequiredTitle: 'Din ho hia.',
      nameRequiredMessage: 'Fa config key ma MCP server yi.',
      objectRequired: 'Ɛsɛ sɛ server config no yɛ JSON object.',
      invalidJson: 'MCP JSON no nnyɛ valid.',
      saveFailed: 'Save no anyɛ yie.',
      removeFailed: 'Remove no anyɛ yie.',
      gatewayUnavailableTitle: 'Gateway no nni hɔ.',
      gatewayUnavailableMessage: 'San connect gateway no ansa na woareload MCP.',
      reloadedTitle: 'Wɔasan reload MCP tools no.',
      reloadedMessage: 'Tool schemas foforo no bɛyɛ adwuma wɔ turns foforo mu.',
      catalogEmpty: 'Katalɔg mu nneɛma biara nni hɔ.',
      catalogInstalled: 'Asi hɔ',
      catalogEnabled: 'Wɔabue',
      catalogNeedsInstall: 'Hia siesie',
      catalogInstall: 'Fa si hɔ',
      catalogInstalling: 'Ɛresisi...',
      catalogEnvRequired: 'Hyɛ nneɛma a wɔhia ansa na wɔresi.',
      statusConnecting: 'Ɛrekɔka ho…',
      statusNeedsAuth: 'Hia nokorɛdie',
      statusError: 'Mfomso',
      statusOff: 'Dum',
      allServers: 'Sɛva nyinaa',
      authenticatedTitle: 'Woakɔ mu',
      waitingForBrowser: 'Ɛretwɛn brawsa…',
      authenticate: 'Gye nokorɛdie',
      unsavedConnect: 'Wɔansie — sie mcp.json na ɛnkɔka.',
      noOutput: 'Biribiara mpuee.',
      savedMessage: name => `${name} bɛyɛ adwuma bere a wɔasan ahyɛ MCP mu.`,
      testOk: count => `Nkitahodi aba — nnwinnade ${count}${count === 1 ? '' : 's'} wɔ hɔ`,
      enableServer: name => `Ma ${name} nyɛ adwuma`,
      disableServer: name => `Gyae ${name} adwuma`,
      serverEnabled: name => `Wɔama ${name} ayɛ adwuma — ɛfa nhyiam foforo ho.`,
      serverDisabled: name => `Wɔadum ${name} — ɛfa dwumadi bere foforo ho.`,
      toggleFailed: name => `Antumi ansesa ${name} tebea`,
      catalogInstallStarted: name => `Wɔrehyɛ ${name}... sɛ ɛba awiei a, ɛbɛfa dwumadi bere foforo ho.`,
      catalogInstallFailed: name => `Antumi anhyɛ ${name}`,
      catalogEnvPrompt: name => `${name} hia akɔmhyɛn ho nsɛm`,
      capabilitySummary: (tools, prompts, resources) =>
        `Wɔasɔ ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      authenticatedMessage: (server, count) => `${server}: nnwinnade ${count}`,
      enableTool: tool => `Sɔ ${tool}`,
      disableTool: tool => `Dum ${tool}`
    },
    keys: {
      loading: 'Ɛreloa API keys ne credentials...',
      failedLoad: 'API keys no anloa.',
      empty: 'Wɔnhyehyɛɛ biribiara wɔ category yi mu da.'
    },
    model: {
      loading: 'Ɛrelɔd model nhyehyɛe...',
      appliesDesc: 'Ɛfa session foforo ho. Fa model picker a ɛwɔ composer mu no sesa chat a ɛrekɔ so no ntɛm.',
      provider: 'Nea ɔde ma',
      model: 'Nhwɛso',
      applying: 'Ɛrekɔ so...',
      defaultsLabel: 'Nneɛma a wɔahyɛ',
      reasoning: 'Adwene',
      reasoningOff: 'Dum',
      defaultsFailed: 'Wɔantumi anka nhwɛso default no',
      auxiliaryTitle: 'Nhwɛso a ɛboa',
      resetAllToMain: 'San si nyinaa wɔ nhwɛso titiriw',
      auxiliaryDesc: 'Adwuma a ɛboa no di nhwɛso titiriw so default. Yi nhwɛso pɔtee ma adwuma biara sɛ wobɛsesa.',
      setToMain: 'Hyɛ wɔ nhwɛso titiriw',
      change: 'Sesa',
      autoUseMain: 'auto · fa nhwɛso titiriw di dwuma',
      providerDefault: '(nea provider ahyɛ)',
      fallbackAdd: 'Ka fallback ho',
      fallbackEmpty: 'Fallback nhwɛso biara nni hɔ — wɔde nhwɛso default no di dwuma gye sɛ ɛnyɛ adwuma.',
      notInCatalog: 'nni provider yi nhwɛso list mu — wɔfrɛ no betumi asan akɔ backup so.',
      tasks: {
        vision: {
          label: 'Nhwɛ',
          hint: 'Mfonini nhwehwɛmu'
        },
        web_extract: {
          label: 'Web mu yi',
          hint: 'Page tɔ tiawa'
        },
        compression: {
          label: 'Ntini',
          hint: 'Asɛm a ɛfa ho ntini'
        },
        skills_hub: {
          label: 'Nimdeɛ bea',
          hint: 'Nimdeɛ hwehwɛ'
        },
        approval: {
          label: 'Apeneso',
          hint: 'Nyansa apeneso a ɛno ara yɛ'
        },
        mcp: {
          hint: 'MCP adwuma kwan',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ti din yɛ',
          hint: 'Nhyiam ti din'
        },
        curator: {
          label: 'Hwɛfo',
          hint: 'Nimdeɛ dwumadie nhwɛ'
        }
      },
      moaDesc:
        'Sɛntɔ presets a wɔn nyina a ɛbɛ sɛ sɛ models wɔn Mixture of Agents provider ase. Aggregator ye model a ɛyɛ adwuma — ɛyɛ tool loop mu nnansa nyinaa na run cost a ɛpɔ pɔn de bɛ billed kɔ provider a ɛfɔ no so.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) bɛkɔ so sɛ ɛyɛ ${provider} so, ɛnyɛ wo main model.`,
      otherProviders: 'providers ahaa',
      setDefault: 'Bɛ default',
      addPreset: 'Yɛ preset ka',
      addReference: 'Yɛ reference model ka',
      aggregator: 'Ɛhoɔfoɔ'
    },
    providers: {
      connectAccount: 'Bɔ akaunt',
      haveApiKey: 'Wo wɔ API key mmom?',
      intro:
        'Fa subscription ka mu — API key biara nni hɔ a wobɛtwerɛ. OpenAmer yɛ browser sign-in no ma wo, wɔ app yi mu ara.',
      connected: 'Wɔabɔ',
      collapse: 'Ka mu',
      connectAnother: 'Bɔ provider foforɔ',
      otherProviders: 'Providers foforɔ',
      disconnect: 'Twa mu',
      disconnectInTerminal: 'Tew mu (ɛyɛ yi command no wɔ terminal mu)',
      removedTitle: 'Wɔayi account no',
      noProviderKeys: 'Provider API keys biara nni hɔ.',
      searchKeys: 'Hwehwɛ providers…',
      noKeysMatch: 'Provider biara nhyia wo hwehwɛ no.',
      localEndpoint: {
        title: 'Ɛha / endpoint a w’ayɛ',
        description: 'Kyerɛ OpenAmer OpenAI-compatible endpoint biara so (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Ɛreloa providers...',
      removeConfirm: provider => `Yi ${provider} fi hɔ?`,
      removeExternalGeneric: provider => `${provider} ankasa CLI na ɛhwɛ so — yi fi hɔ wɔ hɔ.`,
      removeKeyManaged: provider => `Wɔde API safoa na ahyehyɛ ${provider}. Yi fi API Nsafoa mu.`,
      removeTerminalConfirm: (provider, command) =>
        `Pue ${provider} fi hɔ? Eyi bɛyɛ "${command}" wɔ terminal mu de siesie credential no.`,
      removeTerminalRunning: provider => `Woretu ${provider} fi hɔ wɔ terminal mu…`,
      removedMessage: provider => `Wɔayi ${provider} afi hɔ.`,
      failedRemove: provider => `Yɛampɛ sɛ yɛyi ${provider} fii hɔ`
    },
    sessions: {
      autoArchiveFailed: 'Antumi nsesa nkoraa a ɛyɛ no ara',
      defaultDirTitle: 'Project directory a ɛyɛ default',
      defaultDirDesc:
        'Sɛ wofi ase sesion foforo a, ɛbɛhyɛ folder yi mu gye sɛ wopaw foforo. Gyae no sɛ ɛnyɛ set na fa wo home directory.',
      defaultDirUpdated: 'Wɔasesa default project directory — fi ase chat foforo (Ctrl/⌘+N) ma ɛnnyɛ adwuma',
      change: 'Sesa',
      choose: 'Paw',
      clear: 'Popa',
      notSet: 'Ɛnyɛ set',
      failedLoad: 'Antumi nfa sessions a wɔakora aba',
      unarchiveFailed: 'Yi fi archive annyɛ yie',
      deleteFailed: 'Popa annyɛ yie',
      updateDirFailed: 'Antumi nsesa default directory',
      clearDirFailed: 'Antumi mpopa default directory',
      loading: 'Ɛreloa sessions a wɔasie…',
      archivedTitle: 'Sessions a wɔasie',
      archivedIntro:
        'Wɔde chats a wɔasie no asie fi sidebar so, nanso wɔkura wɔn messages nyinaa. Ctrl/⌘-click chat bi wɔ sidebar mu na sie.',
      emptyArchivedTitle: 'Wɔasie hwee',
      emptyArchivedDesc: 'Sie chat bi na fa sie ha.',
      unarchive: 'Yi fi archive mu',
      deletePermanently: 'Yi no daa',
      restored: 'Wɔasane no',
      autoArchiveTitle: 'Auto-sie chats a atwa',
      autoArchiveDesc:
        'Sie chats a woamfa wo nsa anto so bere tenten. Wɔnsie pinned chats da, na wɔnyi hwee mfi hɔ — chats a wɔasie no kɔ ha.',
      autoArchiveDaysLabel: 'Sie akyi',
      autoArchiveDaysUnit: 'nna a wɔnnyɛ hwee',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Pue "${title}" fi hɔ daa? Wotumi asiesie eyi bio.`,
      defaultsTo: label => `Ɛyɛ ${label} mma ɛnna.`
    },
    toolsets: {
      loadingConfig: 'Ɛreloa configuration',
      savedTitle: 'Wɔasie credential',
      removedTitle: 'Wɔayi credential',
      set: 'Hyɛ',
      notSet: 'Ɛnyɛ set',
      selectedTitle: 'Wapaw provider',
      failedLoad: 'Antumi nfa tool configuration aba',
      noProviderOptions:
        'Saa adwuma nneɛma yi nni provider nhyehyɛe — sɔ no na ɛbɛyɛ adwuma wɔ wo nhyehyɛe a ɛwɔ hɔ yi mu.',
      noProviders: 'Provider biara nni hɔ ma saa adwuma nneɛma yi seesei.',
      ready: 'Ɛasiesie',
      needsSignIn: 'Ɛhwehwɛ sɛ wokɔ mu',
      needsSetup: 'Ɛhwehwɛ nhyehyɛe',
      openamerIncluded: 'Wɔde aka OpenAmer subscription ho — kɔ OpenAmer Portal mu na hyɛ no nkwa.',
      openamerAuthNeededTitle: 'Kɔ OpenAmer Portal mu',
      openamerAuthSignIn: 'Kɔ mu',
      openamerAuthDoneTitle: 'OpenAmer Portal aka ho',
      openamerAuthDoneMessage: 'Wo subscription backends no ayɛ adwuma seesei.',
      openamerAuthFailed: 'OpenAmer Portal sign-in no anwie',
      noApiKeyRequired: 'Wonhwehwɛ API key biara.',
      postSetupInstalledHint: 'Wɔasɔ no. San yɛ setup nko ara sɛ biribi asɛe.',
      postSetupRun: 'Yɛ setup',
      postSetupRerun: 'San yɛ setup',
      postSetupInstalled: 'Wɔasɔ no',
      postSetupRunning: 'Wɔresɔ…',
      postSetupStarting: 'Ɛrefi ase…',
      postSetupCompleteTitle: 'Setup awie',
      postSetupErrorTitle: 'Setup awie na mfomsoɔ wɔ mu.',
      webCapabilityUnset: 'Ɛnnhyɛ',
      webUseForSearch: 'Fa ma Nhwehwɛmu',
      webUseForExtract: 'Fa ma Yi',
      webUsedForSearch: 'Nhwehwɛmu akyi',
      webUsedForExtract: 'Yi akyi',
      loadingModels: 'Nhwɛso nhoma reba...',
      modelSectionTitle: 'Nhwɛso',
      modelInUse: 'Wɔde di dwuma',
      modelDefault: 'Nea ɛwɔ hɔ',
      modelInactiveHint: 'Paw akyi yi kan na woasesa ne nhwɛso.',
      modelSelectedTitle: 'Wapaw nhwɛso',
      terminalBackend: {
        sectionTitle: 'Dwumadiyɛ akyi',
        loading: 'Ɛrehwɛ dwumadiyɛ akyi…',
        failedLoad: 'Antumi annya terminal akyi',
        ready: 'Krado',
        needsSetup: 'Hia nhyehyɛe',
        unavailable: 'Nni hɔ',
        inUse: 'Wɔde di dwuma',
        selectedTitle: 'Wapaw akyi',
        needsSetupHint: 'Wobetumi apaw akyi yi seesei — ahyɛde bɛyɛ sɛe kosi sɛ nhyehyɛe bɛwie.',
        selectedMessage: backend =>
          `Terminal commands no yɛ adwuma wɔ ${backend} mu seesei. Ɛyɛ adwuma ma session foforo.`,
        failedSelect: backend => `Yɛampɛ sɛ yɛpaa ${backend}`
      },
      savedMessage: key => `Wɔayɛ ${key} foforo.`,
      removedMessage: key => `Wɔayi ${key} afi hɔ.`,
      failedSave: key => `Yɛampɛ sɛ yɛsave ${key}`,
      failedRemove: key => `Yɛampɛ sɛ yɛyi ${key} fii hɔ`,
      failedReveal: key => `Yɛampɛ sɛ yɛda ${key} adi`,
      removeConfirm: key => `Yi ${key} fii .env mu?`,
      selectedMessage: provider => `${provider} reyɛ adwuma seesei.`,
      failedSelect: provider => `Yɛampɛ sɛ yɛpaa ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Wɔakora ${provider} so, nanso ɛrenyɛ adwuma kosi sɛ wobɛkɔ OpenAmer Apon no mu.`,
      postSetupHint: step =>
        `Backend yi hia install pɛ pɛpɛpɛ (${step}). Ɛyɛ adwuma wɔ saa machine yi so — ɛbɛtumi agyina mmisa mmoa.`,
      postSetupCompleteMessage: step => `Wɔde ${step} asi afiri no so.`,
      postSetupErrorMessage: step => `Hwɛ ${step} log no.`,
      postSetupFailed: step => `Yɛampɛ sɛ yɛyɛ ${step} setup`,
      webSearchActive: backend => `Hwehwɛ: ${backend}`,
      webExtractActive: backend => `Fa firi mu: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} di wɛb ${capability} ho dwuma seesei.`,
      failedSelectCapability: provider => `Yɛampɛ sɛ yɛset ${provider}`,
      modelCount: count => `${count} nhwɛso${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} fa nhyiam foforo ho.`,
      failedSelectModel: model => `Yɛampɛ sɛ yɛpaa ${model}`
    },
    modeOptions: {
      light: {
        label: 'Hann',
        description: 'Kɔmputa adwumapon a ɛhyerɛn'
      },
      dark: {
        label: 'Esum',
        description: 'Adwumayɛbea a ɛnhyerɛn pii'
      },
      system: {
        label: 'Kɔmputa nhyehyɛe',
        description: 'Di kɔmputa no nhyehyɛe animdi akyi'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: "Endpoint a w'ayɛ",
      delete: 'Yi endpoint',
      emptyTitle: "Endpoint a w'ayɛ biara nni hɔ",
      emptyDesc: 'Ka endpoint a ɛne OpenAI bɔ mu ho wɔ ase ha.',
      providerId: 'ID nyɛhwɛfoɔ',
      endpointUrl: 'URL endpoint',
      defaultModel: 'Model a ɛyɛ default',
      apiKey: 'API safoa',
      useForNewChats: 'Fa di dwuma ma nkɔmmɔ fofor',
      discover: 'Hunu mmɔdel',
      newEndpoint: 'Endpoint foforɔ'
    },
    computerUse: {
      checking: 'Ɛrehwɛ Kompyuta Adwuma tebea…',
      installHint: 'Si cua-driver backend a ɛwɔ aseɛ yi na ɛntu saa ɛnkɔmpɔta yi.',
      screenRecording: 'Ɛkran so kyerɛw',
      driverHealth: 'Driver apɔmuden',
      ready: 'Kompyuta Adwuma ayɛ krado. Ka kyerɛ agent no sɛ ɔnkye app bi na ɔnkliki mfa so.'
    },
    uninstall: {
      dangerZone: 'Beaeɛ a ɛyɛ hu',
      confirm: 'Si yi firi hɔ so dua',
      action: 'Yi OpenAmer firi hɔ',
      guiTitle: 'Yi Chat GUI nko ara firi hɔ',
      guiDesc: 'Yi saa desktop app yi firi hɔ. OpenAmer agent, wo config, ne wo nkɔmmɔbɔ nyinaa bɛtena hɔ.',
      guiConsequence: 'desktop Chat GUI (saa app yi ne ne data)',
      liteTitle: 'Yi GUI + agent firi hɔ, kora me data so',
      liteDesc:
        'Yi app no ne OpenAmer agent no firi hɔ, nanso kora config, nkɔmmɔbɔ, ne secrets so ma reinstall a ɛbɛba daakye.',
      liteConsequence: 'Chat GUI ne OpenAmer agent no (wokora config, nkɔmmɔbɔ, ne secrets so)',
      fullTitle: 'Yi biribiara firi hɔ',
      fullDesc:
        'Yi app no, agent no, ne user data nyinaa firi hɔ - config, nkɔmmɔbɔ, adwuma a wɔahyehyɛ, secrets, ne logs.',
      fullConsequence: 'BIRIBIARA - Chat GUI, OpenAmer agent, ne wo config, nkɔmmɔbɔ, secrets, ne logs nyinaa'
    },
    billingUi: {
      threshold: 'Ɛhyeɛ',
      thresholdAria: 'Auto-refill ɛhyeɛ',
      reloadTo: 'San kɔ',
      reloadToAria: 'Auto-refill reload-to dodoɔ',
      turnOffQuestion: 'Dum auto-refill?',
      turnOff: 'Dum',
      disable: 'Ɛmu',
      openVerification: 'Bue page nhwehwɛmu',
      dismiss: 'Twa',
      waiting: 'Ɛretu link nhwehwɛmu no...',
      verifyToContinue: 'Nhwehwɛ bɛkɔ akɔsi',
      openPortal: 'Bue portal',
      currentPlan: 'Plan a ɛwɔ no',
      scheduled: 'A nsɛnkyerɛ',
      downgrade: 'Soro kyerɛ',
      backToBilling: 'Baka kɔ billing',
      plans: 'Plan',
      noPlans: 'Plans bi a ɛwɔ sɛ wɔbɛkyerɛ kɔ wɔn nyɛ ara.',
      tryAgain: 'Yɛ no bio'
    },
    memoryProvider: {
      loadFailed: error => `Nhyira nyia settings bi nyɛ load: ${error}`,
      retry: 'Yɛ bio',
      loading: 'Nhyira nyia settings a ɛka load...',
      settingsTitle: label => `${label} Nhyehyɛe`,
      pillSet: label => `${label} Hyɛ`,
      pillUnset: label => `${label} nyɛ set`,
      fullConfig: 'Config nyinaa…'
    }
  },
  skills: {
    tabSkills: 'Nimdeɛ',
    tabToolsets: 'Nnwinnade',
    tabHub: 'Hwɛ Hub',
    all: 'Nyinaa',
    searchSkills: 'Hwehwɛ nimdeɛ...',
    searchToolsets: 'Hwehwɛ nnwinnade...',
    refresh: 'Frefɛ nimdeɛ',
    refreshing: 'Ɛrefrefɛ nimdeɛ',
    loading: 'Ɛreloa tumi...',
    noSkillsTitle: 'Nimdeɛ biara nni hɔ',
    noSkillsDesc: 'Sɔ hwɛ a ɛtrɛw anaasɛ ekuo a ɛsono.',
    noToolsetsTitle: 'Nnwinnade akuo biara nni hɔ',
    noToolsetsDesc: 'Sɔ hwehwɛ a ɛtrɛw.',
    noDescription: 'Nkyerɛase biara nni hɔ.',
    configured: 'Wɔasiesie',
    needsKeys: 'Hia nsafoa',
    visionModelHint:
      'Mfonini hwɛ de wo boafo model nhyehyɛe di dwuma — wɔpaw model a etumi hwɛ mfonini wɔ hɔ, ɛnyɛ provider biara mu wɔ ha.',
    visionModelLink: 'Paw mfonini hwɛ model wɔ Nhyehyɛe → Model',
    skillsLoadFailed: 'Nimdeɛ antumi anloa',
    toolsetsRefreshFailed: 'Nnwinnade akuo antumi anyɛ foforɔ',
    skillEnabled: 'Nimdeɛ yɛ adwuma',
    skillDisabled: 'Nimdeɛ nnyɛ adwuma',
    toolsetEnabled: 'Nnwinnade akuo yɛ adwuma',
    toolsetDisabled: 'Nnwinnade akuo nnyɛ adwuma',
    sortMostUsed: 'Deɛ wɔtaa de',
    sortMostUsedDesc: '↓ Deɛ wɔtaa de',
    sortLeastUsedAsc: '↑ Deɛ wɔntaa nnye',
    enableAll: 'Ma nyinaa nyɛ adwuma',
    disableAll: 'Ma nyinaa nnyɛ adwuma',
    disableUnused: 'Si deɛ wɔmfa nni dwuma ano',
    bulkNoChange: 'Biribiara nni hɔ a ɛsɛ sɛ wɔsesa.',
    provenance: {
      agent: 'Wɔasua',
      bundled: 'Wɔde sii hɔ',
      hub: 'Beaeɛ'
    },
    changesApplyNewSessions: 'Nsakraeɛ no bɛka sɛɛsiɔn foforɔ.',
    skillUpdated: 'Nimdeɛ anyɛ foforɔ',
    edit: 'Sesa',
    archive: 'Sie',
    skillArchivedTitle: 'Wɔasie nimdeɛ no',
    skillArchivedMessage: 'Wobɛtumi asan fa openamer curator restore.',
    hub: {
      searchPlaceholder: 'Hwehwɛ nimdeɛ hub no mu',
      search: 'Hwehwɛ',
      searching: 'Ɛrehwehwɛ...',
      connectingHubs: 'Ɛreka skill hubs ho...',
      connectedHubs: 'Hubs a wɔaka ho:',
      featured: 'Nimdeɛ a wɔayi',
      landingHint: 'Hwehwɛ hub no mu hwɛ nimdeɛ a wobɛtumi de asi hɔ a efi official index, GitHub, ne mpɔtam beae.',
      noResults: 'Wɔanhu nimdeɛ biara a ɛne no hyia wɔ hub no mu.',
      installed: 'Wɔde asi hɔ',
      install: 'Fa si hɔ',
      installing: 'Ɛresi hɔ...',
      uninstall: 'Yi fi hɔ',
      uninstalling: 'Ɛreyi fi hɔ...',
      updateAll: 'Bɔ nea wɔde asi hɔ no so',
      updating: 'Ɛrebɔ so...',
      preview: 'Hwɛ ansa',
      scan: 'Hwɛ mu',
      scanning: 'Ɛrehwɛ mu...',
      close: 'Kata',
      files: 'Fael',
      noReadme: 'Saa nimdeɛ yi nni SKILL.md nhwɛso.',
      trust: {
        builtin: 'Ɛwɔ mu',
        trusted: 'Agye atom',
        community: 'Mpɔtam'
      },
      verdictSafe: 'Ahobammɔ',
      verdictCaution: 'Kɔkɔbɔ',
      verdictDangerous: 'Asiane',
      policyAllow: 'Wɔama install kwan',
      policyAsk: 'Hwɛ ansa na wɔinstɔl',
      policyBlock: 'Mmara asi install kwan',
      noFindings: 'Ahobammɔ nsɛm biara nni hɔ.',
      updateStarted: 'Wɔresesa nimdeɛ a wɔinstɔl...',
      actionFailed: 'Nimdeɛ adwuma no anyɛ yie.',
      actionLog: 'Adwuma nsɛm',
      loadFailed: 'Skill hub no antumi anbue.',
      previewFailed: 'Skill nhwɛso no anyɛ yie.',
      scanFailed: 'Ahobammɔ scan no anyɛ yie.',
      searchFailed: 'Hub hwehwɛ no anyɛ yie.',
      resultCount: (count, ms) => `${count} nea afi mu aba${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Agyina: ${sources}`,
      findings: count => `${count} nea wɔahu${count === 1 ? '' : 's'}`,
      installStarted: name => `Woretu ${name}...`,
      uninstallStarted: name => `Woreyi ${name} fii hɔ...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Wɔasɔ nnwinnade akuw ${enabled}/${total}`,
    configureToolset: label => `Siesie ${label}`,
    toggleToolset: label => `Sesa ${label} toolset`,
    appliesToNewSessions: name => `${name} fa dwumadi bere foforo ho.`,
    failedToUpdate: name => `Yɛampɛ sɛ yɛupdate ${name}`,
    sortAlpha: 'A kosi Z',
    bulkUpdated: count => `Wɔayɛ ${count} ${count === 1 ? 'item' : 'items'} foforo ama nhyiam foforo.`,
    usageCount: count => `aka ${count}×`,
    emptyNoneFound: noun => `Yɛanhwe ${noun} biara`,
    emptyNothingMatches: query => `Hwee nni hɔ a ɛte sɛ “${query}”.`,
    emptyNoneAvailable: noun => `Yɛannya ${noun} biara seesei.`,
    tabPlugins: 'Afra',
    searchPlugins: 'Hwehwɛ plugins...',
    pluginsCount: n => `${n} afra`,
    pluginsEmptyTitle: 'Enni plugins bi a yɛahwehwɛ ahu',
    pluginsEmptyDesc:
      'Sɔre baako fi Git repository a ɛwɔ ansa kyerɛ yi — agent plugins no nnyɛ hwee kosi sɛ wode yɛ active.',
    pluginsNoMatch: 'Hwee nni hɔ a ɛyɛ saa search yi',
    pluginsLoadFailed: 'Yɛantumi ampue plugins no',
    pluginsInstall: 'Fa gu so',
    pluginsInstallOk: name => `Yɛasɔre plugin "${name}"`,
    pluginsInstallFailed: 'Sɔre no ayɛ mfomso',
    pluginsInstallPlaceholder: 'owner/repo anaa https://github.com/owner/repo',
    pluginsRescan: 'Hwehwɛ bio',
    pluginsRescanFailed: 'Hwehwɛ bio no ayɛ mfomso',
    pluginsStatusDisabled: 'ayɛ inactive',
    pluginsStatusEnabled: 'ayɛ active',
    pluginsSearchFailed: 'GitHub search ayɛ mfomso',
    pluginsDiscoverAction: query => `Hwehwɛ "${query}" wɔ GitHub so`,
    pluginsDiscoverResults: (n, query) => `${n} repositories a wɔde openamer-plugin ahyɛ so ama "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hwee nni GitHub so ma "${query}" — search yi huhu repositories a wɔde openamer-plugin topic asaa, na GitHub search a onni ayɛn nni hɔ no wɔ limit. Sɔre owner/repo a ɛyɛ pɛ wɔ ansa kyerɛ yi.`,
    pluginsStatusInactive: 'nnkyerɛ',
    pluginsToggleFailed: 'Yɛantumi ansesa plugin state no'
  },
  starmap: {
    importEmpty: 'Pete map koodu na fa gu mu.',
    importedBadge: 'map a wɔatwe aba',
    resetToMine: 'San kɔ me map so',
    title: 'Nkae Graf',
    close: 'Kata nkae graf',
    refresh: 'San hwɛ',
    memory: 'Nkae',
    filterAll: 'Nyinaa',
    filterUsed: 'Dii dwuma',
    filterLearned: 'Suaa',
    viewGraph: 'Graf',
    loadFailed: 'Antumi ammbue nkae graf',
    loading: 'Ɛrebue…',
    emptyTitle: 'Wɔnsuaa hwee da',
    emptyDesc: 'Bere a OpenAmer resi nimdeɛ ne nkae ma wo adwuma no, wɔpue ha.',
    share: 'Kyɛ map',
    shareHint:
      'Ka koodu no so na kyɛ map yi, anaasɛ tare bi na ebue. Ɛka layout no nko ara, ɛnyɛ wo nkae anaa nimdeɛ nsɛm.',
    shareTitle: 'Fa map ba / fa map kɔ',
    sharePlaceholder: 'Tare map koodu…',
    copy: 'Ka map koodu so',
    copied: 'Waka so!',
    importMap: 'Fa map ba',
    importBtn: 'Bue',
    subtitle: (nodes, clusters) => `Nimdeɛ ${nodes} wɔ akuo ${clusters} mu`,
    importSuccess: nodes => `Wɔde asase mfonini a ${nodes} ${nodes === 1 ? 'node' : 'nodes'} wom aba.`
  },
  agents: {
    close: 'To agents no mu',
    title: 'Bɔ tree',
    subtitle: 'Subagent adwuma a ɛrekɔ so wɔ turn yi mu.',
    emptyTitle: 'Live subagents biara nni hɔ',
    emptyDesc: 'Sɛ turn de adwuma ma, child agents de wɔn nkɔso bɛstream ha.',
    running: 'Ɛrekɔ so',
    failed: 'Ankɔ yie',
    done: 'Awie',
    streaming: 'Ɛrestream',
    files: 'Fael',
    ageNow: 'seisei',
    moreFiles: count => `+${count} foforo`,
    delegation: index => `Ma ${index} ho`,
    workers: count => `Adwumayɛfoɔ ${count}`,
    workersActive: count => `${count} reyɛ adwuma`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} reyɛ adwuma`,
    failedCount: count => `${count} antumi anyɛ adwuma`,
    toolsCount: count => `Nnwinnadeɛ ${count}`,
    filesCount: count => `Nkrataa ${count}`,
    updatedAgo: age => `ayɛ foforo ${age}`,
    ageSeconds: seconds => `Sɛkɛnd ${seconds} a atwam`,
    ageMinutes: minutes => `Simma ${minutes} a atwam`,
    ageHours: hours => `Nnɔnhwerew ${hours} a atwam`,
    ageDays: days => `Nna ${days} a atwam`,
    durationSeconds: seconds => `Sɛkɛnd ${seconds}`,
    durationMinutes: (minutes, seconds) => `Simma ${minutes} sɛkɛnd ${seconds}`,
    tokens: value => `Ntɔken ${value}`
  },
  commandCenter: {
    close: 'To command center no mu',
    back: 'San',
    searchPlaceholder: 'Hwehwɛ sessions, views, ne actions mu',
    goTo: 'Kɔ',
    goToSession: 'Kɔ session so',
    branches: 'Nnua',
    commands: 'Ahyɛdeɛ',
    commandCenter: 'Ahyɛdeɛ Beaeɛ',
    appearance: 'Nhwɛsodeɛ',
    settings: 'Nhyehyɛeɛ',
    changeTheme: 'Sesa tema',
    changeColorMode: 'Sesa kɔla tebea…',
    pets: {
      title: 'Mmoa',
      placeholder: 'Hwehwɛ mmoa…',
      loading: 'Ɛresɔ petdex mfoni…',
      error: 'Yɛantumi annduru petdex mfoni so.',
      staleBackend: 'San hyɛ OpenAmer ase na fa mmoa di dwuma — backend no di kan sen adeyɛ yi.',
      empty: 'Mmoa a ɛhyia biara nni hɔ.',
      turnOff: 'Dum',
      turnOn: 'Sɔ',
      installed: 'Wɔde ahyɛ',
      generatedTag: 'Wɔayɛ',
      adoptFailed: 'Yɛantumi anngye aboa no.',
      toggleFailed: 'Yɛantumi ansesa aboa no.',
      noneAvailable: 'Mmoa biara nni hɔ — paw bi a ɛwɔ ase ha na fa hyɛ.'
    },
    generatePet: {
      remixConfirmBody: 'Eyi de eyi di kan yɛ nkyerɛw foforo. Ebetumi agye simma pii.',
      genericError: 'Nkɔso no antumi — san bɔ mmɔden anaa paw adwene.',
      referenceImageTooLarge: 'Referɛns mfonini no kɛse dodo. Fa bi a ɛba fam sen 16 MB.',
      referenceImageInvalid: 'Antumi ankenkan referɛns mfonini no. Sɔ PNG, JPG, WebP, anaa GIF.',
      adopt: 'Gye tom',
      startOver: 'Fi ase bio',
      title: 'Bɔ mmoa',
      placeholder: 'Kyerɛ mmoa a wobɛbɔ…',
      promptHint: 'Twerɛ nkyerɛmu, na pia Enter na ɛnyɛ nhwɛso ɛnan.',
      readyHint: 'Pia Enter na ɛnyɛ nhwɛso ɛnan fi wo nkyerɛmu mu.',
      generate: 'Bɔ',
      generating: 'Ɛrebɔ…',
      retry: 'San yɛ',
      hatch: 'Fi mu',
      spawning: 'Ɛrefi…',
      hatching: 'Wo mmoa refi…',
      hatchingSub: 'Ɛregyɛ nkwa…',
      hatched: 'Ɛafi!',
      hatchComposing: 'Ɛrekabɔ…',
      hatchSaving: 'Aka kakra…',
      namePlaceholder: 'Ma wo mmoa din',
      staleBackend: 'Sesa OpenAmer ma ɛbɔ mmoa.',
      backgroundHint: 'Wobɛtumi aka yi mu — OpenAmer bɛbɔ wo amanneɛ sɛ ɛwie.',
      slowProviderHint: 'Eyi bɛtumi akyɛ simma pii.',
      remix: 'Sesa',
      remixConfirmTitle: 'Sesa nhwɛso yi?',
      hatchRow: (_state, done, total) => `Woreka frame ${done} firi ${total} mu…`
    },
    installTheme: {
      title: 'Fa theme si hɔ…',
      pageTitle: 'Fa theme si hɔ',
      placeholder: 'Hwehwɛ VS Code Marketplace...',
      loading: 'Wɔrehwehwɛ Marketplace...',
      error: 'Antumi andu Marketplace so.',
      empty: 'Theme a ɛfata biara nni hɔ.',
      install: 'Fa si hɔ',
      installing: 'Wɔresi hɔ...',
      installed: 'Asi hɔ',
      installs: count => `${count} a wɔde ahyɛ mu`
    },
    settingsFields: 'Nhyehyɛe afã',
    mcpServers: 'MCP sɛva',
    archivedChats: 'Nkɔmmɔ a wɔasie',
    sections: {
      maintenance: 'Nsiesie',
      sessions: 'Nhyiam',
      system: 'Sistem',
      usage: 'Nnwuma'
    },
    actionStartedWaiting: 'Nneyɛe afi ase, ɛretwɛn tebea...',
    loadingStatus: 'Ɛreloa tebea...',
    recentLogs: 'Logs foforɔ',
    noLogs: 'Logs biara nnloaa.',
    statSessions: 'Nhyiamu',
    statApiCalls: 'API nfrɛ',
    statTokens: 'Nsɛnkyerɛnne ba/kɔ',
    statCost: 'Ɛboɔ a wɔabu',
    loadingUsage: 'Ɛreloa dwumadie...',
    retry: 'San bɔ mmɔden',
    dailyTokens: 'Nsɛnkyerɛnne da biara',
    input: 'de ba',
    output: 'de kɔ',
    noDailyActivity: 'Dwumadie biara nni da biara.',
    topModels: 'Nhwɛsoɔ a ɛsen biara',
    noModelUsage: 'Nhwɛsoɔ dwumadie biara nni hɔ.',
    topSkills: 'Nyansa a ɛsen biara',
    noSkillActivity: 'Nyansa dwumadie biara nni hɔ.',
    logFile: 'Log fael',
    logLevel: 'Gyinapɛn',
    sectionDescriptions: {
      maintenance: 'Nhwehwɛmu, backup, ɔhwɛfo ne kae data',
      sessions: 'Hwehwɛ na di sessions so',
      system: 'Tebea, logs ne sistem nneyɛe',
      usage: 'Token, boɔ ne nimdeɛ nneyɛe wɔ bere mu'
    },
    nav: {
      newChat: {
        title: 'Session foforo',
        detail: 'Bɔ session foforo ase'
      },
      settings: {
        title: 'Nhyehyɛe',
        detail: 'Siesie OpenAmer desktop'
      },
      skills: {
        title: 'Tumideɛ',
        detail: 'Nimdeɛ, nneuma ne MCP servers'
      },
      messaging: {
        title: 'Nkɔmmɔbɔ',
        detail: 'Siesie Telegram, Slack, Discord ne nea ɛka ho'
      },
      artifacts: {
        title: 'Nneuma a wɔayɛ',
        detail: 'Hwɛ nea wɔayɛ'
      }
    },
    sectionEntries: {
      sessions: {
        detail: 'Hwehwɛ, pin na di sessions so',
        title: 'Sesa paneli'
      },
      system: {
        title: 'Sistem panel',
        detail: 'Gateway tebea, logs, san hyɛ ase/nsakrae'
      },
      usage: {
        title: 'Yɛdeɛ paneli',
        detail: 'Token, sika, ne skill adwuma'
      }
    },
    maintenance: {
      curatorNeverRan: 'Ɛnnii dwuma da',
      pause: 'Twa so',
      resume: 'Toa so',
      runNow: 'Di dwuma seesei',
      memoryData: 'Nkae nsɛm',
      memoryDataDesc: 'Nkae fael a ɛwɔ mu a wɔde hyɛ nhyiam biara mu',
      builtinMemory: 'Ɛwɔ mu',
      memoryFile: 'Agent nkae (MEMORY.md)',
      userFile: 'Ɔdefo ho nsɛm (USER.md)',
      empty: 'Hwee nni mu',
      resetMemory: 'San hyɛ nkae',
      resetUser: 'San hyɛ profile',
      resetAll: 'San hyɛ abien no',
      resetFailed: 'Nkae san hyɛ ankɔ yie',
      running: 'Ɛrekɔ so...',
      viewLog: 'Nneyɛe log',
      runOps: 'Ɔhaw nhwehwɛmu',
      doctor: 'Fi ɔhaw nhwehwɛmu ase',
      doctorDesc: 'Hwɛ sɛ nhyehyɛe, nhyehyɛmu ne dwumadie mafo no yɛ adwuma yiye',
      securityAudit: 'Ahobammɔ nhwehwɛmu',
      securityAuditDesc: 'Hwehwɛ nhyehyɛmu ne nimdeɛ mu hwehwɛ nea ebetumi de asiane aba',
      backup: 'Yɛ nsɛso sie',
      backupDesc: 'Ka nhyehyɛmu, nkae, nimdeɛ ne dwumadi mmere bom wɔ fael a wɔamia mu',
      debugShare: 'Kyɛ mfomso nhwehwɛmu',
      debugShareDesc:
        'Fa amanneɛbɔ a wɔayi emu nsɛm bi afi mu ne dwumadi kyerɛwtohɔ kɔ, na nya nkitahodi a wubetumi akyɛ (ɛbɛpopa ne ho wɔ nnɔnhwerew 6 akyi)',
      debugShareRunning: 'Wɔde mfomso nhwehwɛmu amanneɛbɔ rekɔ...',
      debugShareLinks: 'Kyɛ nkitahodi',
      debugShareFailed: 'Mfomso nhwehwɛmu kyɛ ankɔ yiye',
      copyLink: 'Fa nkitahodi no bi',
      linkCopied: 'Wɔafa nkitahodi no bi',
      curator: 'Ahokokwaw sohwɛfo',
      curatorDesc: 'Nhwehwɛmu a ɛkɔ so wɔ akyi na ɛkora ahokokwaw a aboafo ayɛ a ɛnnyɛ adwuma bio',
      curatorPaused: 'Wɔatwɛn',
      curatorActive: 'Ɛreyɛ adwuma',
      curatorDisabled: 'Wɔadum',
      curatorLastRun: when => `Bere a etwa to a ɛyɛɛ adwuma ${when}`,
      memoryProvider: name => `Adefo a edi dwuma: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Popa ${target}? Wuntumi nsan nnya bio.`,
      resetDone: files => `Wɔapopa ${files}.`,
      actionStarted: name => `${name} afi ase — woredi dwumadi kyerɛwtohɔ akyi...`,
      actionFailed: name => `${name} antumi amfi ase`
    },
    paletteTitle: 'Ma kwan nneɛma',
    startInBranch: branch => `Asɛm foforo wɔ ${branch} mu`,
    providerNavigate: 'Kɔ',
    providerSessions: 'Nhyiam ahorow',
    refresh: 'Yɛ foforo',
    refreshing: 'Woreyɛ foforo...',
    noResults: 'Yɛannya hwee a ɛte sɛ saa.',
    pinSession: 'Kɔ sesa',
    unpinSession: 'Fii sesa ho',
    exportSession: 'Fi sesa kɔ hɔ',
    deleteSession: 'Yi session no fii hɔ',
    noSessions: 'Sessions nni hɔ seesei.',
    gatewayRunning: 'Messaging gateway no reyɛ adwuma',
    gatewayStopped: 'Messaging gateway no agyina',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesa a wɔreka ${count}`,
    restartGateway: 'Yɛ gateway no foforo',
    gatewayRestartFailed: 'Gateway no nnyɛ adwuma foforo.',
    updateOpenAmer: 'Sesa OpenAmer',
    actionRunning: 'reyɛ adwuma',
    actionDone: 'awie',
    actionFailed: 'anyɛ adwuma',
    days: count => `${count}da`,
    actualCost: cost => `ne ${cost} paa`,
    noUsage: period => `Hwee nni hɔ wɔ mmoa ${period} a ɛakɔ.`,
    actions: count => `nneyɛe ${count}`,
    logSearchPlaceholder: 'Siesie log lines...'
  },
  messaging: {
    search: 'Hwehwɛ nkrasɛm...',
    loading: 'Ɛreloa nkrasɛm mmeae...',
    loadFailed: 'Nkrasɛm mmeae no antumi anloa',
    states: {
      connected: 'Ɛabɔ mu',
      connecting: 'Ɛrebɔ nkitahodie',
      disabled: 'Wɔato mu',
      fatal: 'Mfomso',
      gateway_stopped: 'Nkrasɛm kwan no agyina',
      not_configured: 'Ɛhia nhyehyɛe',
      pending_restart: 'Ɛhia san hyɛase',
      retrying: 'Ɛresan sɔ',
      startup_failed: 'Hyɛase antumi'
    },
    unknown: 'Wonnim',
    hintPendingRestart: 'San hyɛ gateway no ase fi status bar no so na nsakrae yi nyɛ adwuma.',
    hintGatewayStopped: 'Hyɛ gateway no ase fi status bar no so na bɔ nkitahodie.',
    credentialsSet: 'Wo nkrataa asi',
    needsSetup: 'Ɛhia nhyehyɛe',
    gatewayStopped: 'Nkrasɛm kwan no agyina',
    getCredentials: 'Nya wo nkrataa',
    openSetupGuide: 'Bue nhyehyɛe kwan',
    required: 'Ɛhia',
    recommended: 'Wɔkamfo',
    noTokenNeeded: 'Platform yi nhia token wɔ ha. Fa nhyehyɛe akwankyerɛ a ɛwɔ soro no, na afei ma kwan wɔ ase.',
    enabled: 'Wɔama kwan',
    disabled: 'Ennyɛ adwuma',
    unsavedChanges: 'Nsakrae a wɔnnsiee',
    saving: 'Ɛresie...',
    saveChanges: 'Sie nsakrae',
    saved: 'Wɔasie',
    replaceValue: 'Si bo a ɛwɔ hɔ ananmu',
    openDocs: 'Bue nwoma',
    restartToApply: 'Sɛ wɔsan bue gateway a, nsakrae yi bɛyɛ adwuma.',
    restartToReconnect: 'Sɛ wɔsan bue gateway a, credentials foforo bɛyɛ adwuma.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        help: 'Yɛ bot wɔ @BotFather, na fa token a ɛbɛma wo no hyɛ mu.',
        placeholder: 'Fa Telegram bot token hyɛ mu',
        label: 'Bot no ahyɛnsode'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram user ID a wɔama kwan',
        help: 'Wɔkamfo. ID a wɔde comma akyekyere a ɛyɛ nɔma, fi @userinfobot. Sɛ eyi nni hɔ a, obiara betumi de DM abrɛ wo bot.'
      },
      TELEGRAM_PROXY: {
        help: 'Wohia no wɔ network a wɔasi Telegram kwan so nkutoo.',
        label: 'Ntamgyinafo URL'
      },
      DISCORD_BOT_TOKEN: {
        help: 'Yɛ application wɔ Discord Developer Portal, fa bot ka ho, na fa ne token hyɛ mu.',
        label: 'Bot no ahyɛnsode'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord user ID a wɔama kwan',
        help: 'Wɔkamfo. Discord user ID a wɔde comma akyekyere.'
      },
      SLACK_APP_TOKEN: {
        help: 'Fa app-level token a ɛho hia ma Socket Mode.',
        placeholder: 'Fa Slack app token gu so',
        label: 'Slack dwumadi no ahyɛnsode'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user ID a wɔagye atom',
        help: 'Wɔkamfo. Slack user ID a comma na ɛkyekyɛ.'
      },
      MATTERMOST_URL: {
        label: 'Ɔsomfo URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User ID a wɔagye atom',
        help: 'Wɔkamfo. Mattermost user ID a comma na ɛkyekyɛ.'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'Fie somfo URL'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token a wɔde kɔ mu'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user ID a wɔagye atom',
        help: 'Wɔkamfo. User ID a comma na ɛkyekyɛ wɔ @user:server fɔmat mu.'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL a ɛwɔ signal-cli REST bridge a ɛreyɛ adwuma so.',
        label: 'Signal nkitahodi URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon nɔma',
        help: 'Nɔma a wɔakyerɛw no wɔ wo signal-cli bridge so.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mmuae kwan',
        help: 'nea edi kan, nyinaa, anaasɛ dum'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ma Discord dwumadifo nyinaa kwan',
        help: 'Nkɔso nko ara. Sɛ ɛyɛ nokware a, obiara betumi asoma DM ama bot no a wonni allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Fie channel ID',
        help: 'Channel a bot no soma nkra a ɛfiri ne ara so (cron output, nkae).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Fie channel din',
        help: 'Din a wɔde kyerɛ fie channel no wɔ logs ne status output mu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ma iMessage dwumadifo nyinaa kwan',
        help: 'Sɛ ɛyɛ nokware a, twa BlueBubbles allowlist no.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ma Mattermost dwumadifo nyinaa kwan'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Fie channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ma QQ dwumadifo nyinaa kwan'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ fie channel',
        help: 'Channel anaa group a wɔde di dwuma ma cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ fie channel din'
      },
      SLACK_BOT_TOKEN: {
        help: 'Fa bot token a ɛwɔ OAuth & Permissions mu di dwuma akyi sɛ woasɔ wo Slack app no.',
        placeholder: 'Fa Slack bot token no hyɛ ha.',
        label: 'Slack bot no ahyɛnsode'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal dwumadifo a wɔwɔ hokwan',
        help: 'Yɛkamfo. Signal IDs a wɔde comma akyekyɛ wɔn.'
      },
      WHATSAPP_ENABLED: {
        label: 'Bue WhatsApp bridge',
        help: 'Wɔde toggle a ɛwɔ ase ha na ɛhyɛ no. Nnya no ho gye sɛ wonim sɛ wuhia.'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp dwumadifo a wɔwɔ hokwan',
        help: 'Yɛkamfo. Telefon nɔma anaa WhatsApp IDs a wɔde comma akyekyɛ wɔn.'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot no ahyɛnsode'
      },
      MATRIX_USER_ID: {
        label: 'Afiri dwumayɛfo ID',
        placeholder: '@openamer:example.org'
      },
      WHATSAPP_MODE: {
        label: 'Nkitahodi kwan'
      }
    },
    advanced: count => `Nkɔanim (${count})`,
    clearField: key => `Pepa ${key}`,
    enableAria: name => `Ma ${name} nyɛ adwuma`,
    disableAria: name => `Ma ${name} nnyae adwuma`,
    platformEnabled: name => `${name} reyɛ adwuma`,
    platformDisabled: name => `${name} agyae adwuma`,
    setupSaved: name => `Wɔakora ${name} nhyehyɛe so`,
    keyCleared: key => `Wɔapepa ${key}`,
    setupUpdated: name => `Wɔayɛ ${name} nhyehyɛe no foforo.`,
    failedUpdate: name => `Antumi anyɛ ${name} foforo`,
    failedSave: name => `Antumi ankora ${name} so`,
    failedClear: key => `Antumi ampepa ${key}`,
    platformIntro: {}
  },
  webhooks: {
    deleting: 'Ɛrepepa...',
    deleted: 'Wɔapepa webhook no',
    deleteTitle: 'Pepa webhook no',
    deleteDescPrefix: 'Eyi bɛyi afi hɔ daa',
    deleteDescSuffix: '. Entumi nsan nnyɛ biara.',
    newSubscription: 'Subscription foforɔ',
    restarting: 'Gateway no resan rehyɛ ase...',
    restartNeeded:
      'Webhooks no ayɛ adwuma, nanso gateway no da so hia sɛ wosan hyɛ ase ansa na receiver no betumi aba online.',
    restartGateway: 'San hyɛ gateway no ase',
    restartingGateway: 'Ɛresan rehyɛ ase...',
    enabledRestarting: 'Webhooks no ayɛ adwuma; gateway no resan rehyɛ ase...',
    all: '(nyinaa)',
    deliverOnly: 'Fa kɔ nkutoo',
    createdTitle: 'Wɔayɛ subscription no',
    createdSecretHint: 'Kɔpi secret no seisei — wɔkyerɛ no pɛnkoro.',
    secretOnce: 'Secret (wɔkyerɛ no pɛnkoro)',
    done: 'Wie',
    fieldName: 'Din',
    fieldNamePlaceholder: 'sɛ nhwɛsoɔ github-push',
    fieldDescription: 'Nkyerɛkyerɛmu',
    fieldDescriptionPlaceholder: 'Deɛ webhook yi yɛ (ɛnyɛ hia)',
    fieldEvents: 'Nsɛm a ɛsi',
    fieldEventsPlaceholder: 'Wɔakyɛ wɔ comma mu, gyaw no hunu ma nyinaa',
    fieldSkills: 'Nimdeɛ',
    fieldSkillsPlaceholder: 'Nimdeɛ din a wɔakyɛ wɔ comma mu (ɛnyɛ hia)',
    fieldDeliver: 'Kɔma',
    fieldDeliverOnly: 'Fa payload nko ara',
    fieldPrompt: 'Nhyɛso',
    fieldPromptPlaceholder: 'Akwankyerɛ ma ɔyɛfo no bere a webhook yi bɛba (ɛnyɛ hia)',
    nameRequired: 'Wɔhia din',
    create: 'Bɔ',
    creating: 'Ɛrebɔ...',
    created: 'Wɔabɔ',
    copy: 'Kopi',
    deliverOptions: {
      log: 'Nkyerɛw',
      github_comment: 'GitHub nsɛm',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ɛlɛtrɔnik krataa'
    },
    search: 'Hwehwɛ webhooks...',
    loading: 'Ɛreloa webhooks...',
    loadFailed: 'Webhooks antumi anloa',
    hint: 'Subscription nsakrae yɛ hot-reload sɛ receiver no fi ase yɛ adwuma. Subscription a wɔadum no po events a ɛreba.',
    empty: 'Webhook subscription biara nni hɔ.',
    disabledTitle: 'Wɔadum webhook receiver no.',
    disabledBody:
      'Webhooks yɛ gateway platform a ɛyɛ wɔn ara dea. Bue wɔn ha na wonye HTTP events a ɛreba; chat channels ho hia ara kyerɛ sɛ subscription de kɔ Telegram, Discord, Slack, anaa channel foforo.',
    enable: 'Bue webhooks',
    enabling: 'Ɛrebue...',
    enableRow: 'Bue',
    disableRow: 'Dum',
    delete: 'Yi',
    subscriptions: (count: number) => `Nkra a woakyerɛw wo din agye (${count})`,
    enabled: (name: string) => `Wɔasɔ: "${name}"`,
    disabled: (name: string) => `Wɔadum: "${name}"`,
    deleteFailed: (name: string) => `Antumi anpopa "${name}"`,
    toggleFailed: (name: string) => `Antumi anyɛ "${name}" foforo`,
    restartFailed: (detail: string) => `Nkitahodi pon no sɔ bio anyɛ yiye${detail}`,
    webhookUrl: 'Wɛb nkra URL',
    createFailed: (detail: string) => `Antumi anyɛ: ${detail}`
  },
  profiles: {
    close: 'Kata profail so',
    nameHint: 'Nkrataa nketewa, nnɔma, hyphen, ne underscore. Ɛsɛ sɛ ɛhyɛ ase wɔ nkrataa anaa nnɔma so.',
    title: 'Profail',
    search: 'Hwehwɛ profail...',
    loading: 'Profail reba...',
    newProfile: 'Profail foforo',
    allProfiles: 'Profail nyinaa',
    showAllProfiles: 'Kyerɛ profail nyinaa',
    manageProfiles: 'Hwɛ profail so…',
    color: 'Kɔla…',
    autoColor: 'Ɛno ara',
    noProfiles: 'Profail biara nni hɔ mprɛ.',
    selectPrompt: 'Paw profail bi na hwɛ ne nsɛm.',
    refresh: 'San hwɛ profail',
    refreshing: 'Ɛresan hwɛ profail',
    default: 'mfitiase',
    defaultBadge: 'Mfitiase',
    rename: 'Bɔ din foforo',
    renameMenu: 'Bɔ din foforo…',
    editSoul: 'Sesa SOUL.md…',
    copySetup: 'Kopii nhyehyɛe',
    copying: 'Ɛrekopii...',
    modelLabel: 'Nhwɛso',
    skillsLabel: 'Nimdeɛ',
    notSet: 'Ennhyɛe',
    soulDesc: 'System prompt ne persona akwankyerɛ a wɔde hyɛɛ profael yi mu.',
    soulOptional: 'sɛ wopɛ',
    soulPlaceholderCloned: 'Wɔakopii',
    soulPlaceholderEmpty: 'Hwee',
    unsavedChanges: 'Nsakrae a wɔnnsiee',
    loadingSoul: 'Ɛreloa SOUL.md...',
    emptySoul: 'SOUL.md yɛ hwee — fi ase kyerɛw persona no...',
    saving: 'Ɛresie...',
    saveSoul: 'Sie SOUL.md',
    deleteTitle: 'Pepe profael no?',
    deleteDescPrefix: 'Eyi bɛpepe',
    deleteDescMid: 'na ɛbɛyi ne',
    deleteDescSuffix: 'folda. Yei rentumi nnyɛ bio.',
    deleting: 'Ɛrepepa...',
    createDesc: 'Profile ahodoɔ yɛ OpenAmer mmeae a ɛyɛ wɔn ankasa: config, skills, ne SOUL.md a ɛsono.',
    nameLabel: 'Din',
    cloneFrom: 'Klon fi',
    cloneFromNone: 'Hwee (nni mu)',
    cloneFromDesc: 'Ɛfa config, skills, ne SOUL.md fi profile fibea a wopaw no mu.',
    cloneFromDefault: 'Klon fi default',
    cloneFromDefaultDesc: 'Fa config, skills, ne SOUL.md fi wo default profile mu.',
    nameRequired: 'Din hia.',
    creating: 'Ɛrebɔ...',
    createAction: 'Bɔ profile',
    renameTitle: 'Dane profile din',
    renameDescPrefix: 'Dane din no sesa profile directory ne wrapper scripts biara a ɛwɔ',
    renameDescSuffix: '.',
    newNameLabel: 'Din foforo',
    renaming: 'Ɛredane din...',
    created: 'Wɔabɔ profile',
    renamed: 'Wɔadane profile din',
    deleted: 'Wɔapepa profile',
    setupCopied: 'Wɔakopee setup command no.',
    soulSaved: 'SOUL.md asie',
    failedLoad: 'Antumi anlɔd profail',
    failedDelete: 'Antumi apepa profail',
    failedCopy: 'Antumi ankɔpi setup hyɛde no',
    failedLoadSoul: 'Antumi anlɔd SOUL.md',
    failedSaveSoul: 'Antumi asie SOUL.md',
    failedCreate: 'Antumi ayɛ profail',
    failedRename: 'Antumi asesa profail din',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Dan kɔ ${name}`,
    actionsFor: name => `Nneyɛe ma ${name}`,
    colorFor: name => `Ahosuo ma ${name}`,
    setColor: color => `Hyɛ ahosuo ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'atenae',
    soulPlaceholder: mode => `Nhyehyɛe no akwankyerɛ / nipasu ma saa ho nsɛm yi.
Gyae mu hɔ na fa ${mode} de a wɔahyɛ ato hɔ no di dwuma.`,
    invalidName: hint => `Edin no nni mu. ${hint}`
  },
  cron: {
    close: 'Ka cron to',
    title: 'Adwuma a wɔahyɛ da',
    search: 'Hwehwɛ cron adwuma...',
    loading: 'Ɛrelɔd cron adwuma...',
    states: {
      enabled: 'Ɛyɛ adwuma',
      scheduled: 'Wɔahyɛ da',
      running: 'Ɛrekɔ',
      paused: 'Agyae',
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
      weekdays: 'Dapɛn mu nna',
      weekly: 'Dapɛn biara',
      monthly: 'Bosome biara',
      hourly: 'Dɔnhwer biara',
      'every-15-minutes': 'Miniti 15 biara',
      custom: 'Nea wopɛ'
    },
    scheduleHints: {
      daily: 'Da biara wɔ anɔpa 9:00',
      weekdays: 'Dwoada kosi Fiada wɔ anɔpa 9:00',
      weekly: 'Dwoada biara wɔ anɔpa 9:00',
      monthly: 'Bosome biara da a ɛdi kan wɔ anɔpa 9:00',
      hourly: 'Dɔnhwer biara mfiase',
      'every-15-minutes': 'Miniti 15 biara',
      custom: 'Cron syntax anaa kasa a ɛda hɔ'
    },
    days: {
      '0': 'Kwasiada',
      '1': 'Dwoada',
      '2': 'Benada',
      '3': 'Wukuada',
      '4': 'Yawoada',
      '5': 'Fiada',
      '6': 'Memeneda',
      '7': 'Kwesida'
    },
    topOfHour: 'Dɔnhwer biara ahyɛase',
    newCron: 'Cron foforo',
    emptyDescNew:
      'Hyehyɛ asɛmmisa ma ɛnkɔ so wɔ cron expression so. OpenAmer bɛyɛ no na ɛde nsunsuanso bɛkɔ baabi a wopɛ.',
    emptyDescSearch: 'Sɔ hwɛ hwehwɛmu a ɛtrɛw',
    emptyTitleNew: 'Wɔnnhyehyɛɛ adwuma biara da',
    emptyTitleSearch: 'Nhyiamu biara nni hɔ',
    last: 'Nea etwaam:',
    next: 'Nea ɛdi hɔ:',
    noRuns: 'Wɔanyɛ biara da',
    manage: 'Hwɛ so',
    showRuns: 'Kyerɛ nea ɛkɔɔ so',
    hideRuns: 'Sie nea ɛkɔɔ so',
    runHistory: 'Abakɔsɛm a ɛkɔɔ so',
    actionsTitle: 'Cron adwuma nneyɛe',
    resume: 'San hyɛ cron ase',
    pause: 'Gyina cron hɔ',
    resumeTitle: 'San hyɛ ase',
    pauseTitle: 'Gyina hɔ',
    triggerNow: 'Kanyan seesei',
    edit: 'Sesa cron',
    deleteTitle: 'Pepa cron adwuma?',
    deleteDescPrefix: 'Eyi bɛpepa',
    deleteDescSuffix: 'no afebɔɔ. Ɛbɛgyae n’adwuma ntɛm ara.',
    deleting: 'Ɛrepepa...',
    resumed: 'Wɔasan cron ase',
    paused: 'Wɔagyina cron hɔ',
    triggered: 'Wɔakanyan cron',
    deleted: 'Wɔapepa cron',
    created: 'Wɔabɔ cron',
    updated: 'Wɔasesa cron',
    failedLoad: 'Antumi anlɔd cron adwuma',
    failedUpdate: 'Antumi ansaesa cron adwuma',
    failedTrigger: 'Antumi ankanyan cron adwuma',
    failedDelete: 'Antumi anpepa cron adwuma',
    failedSave: 'Antumi ansie cron adwuma no',
    editTitle: 'Sesa cron adwuma no',
    createTitle: 'Cron adwuma foforo',
    editDesc: 'Bɔ nhyehyɛe, nkra, anaa beae a wɔde kɔ no so. Nsakrae bɛyɛ adwuma wɔ nkɔsoɔ a ɛdi hɔ.',
    createDesc: "Hyehyɛ nkra ma ɛndi dwuma ankasa. Fa cron syntax anaa kasa te sɛ 'simma 15 biara'.",
    nameLabel: 'Din',
    namePlaceholder: 'Anɔpa nsɛm tiawa',
    promptLabel: 'Nkra',
    promptPlaceholder: 'Bɔ me Slack nsɛm a mennkenkanee no tiawa na fa 5 a ɛsen biara soma me email...',
    frequencyLabel: 'Mpɛn',
    deliverLabel: 'Soma kɔ',
    deliverNeedsHomeChannel: 'Hyehyɛ fie channel ansa',
    modelLabel: 'Nhwɛso',
    modelDefault: 'Nea ɛyɛ kwan (nhwɛso wiase nyinaa)',
    customScheduleLabel: 'Nhyehyɛe soronko',
    customPlaceholder: '0 9 * * * anaa adwuma nna 9am',
    customHint: "Cron nsɛm, anaa kasa te sɛ 'dɔnhwerew biara' anaa 'adwuma nna 9am'.",
    optional: 'Wopɛ a',
    promptRequired: 'Nkra no ho hia.',
    promptScheduleRequired: 'Nkra ne nhyehyɛe no ho hia.',
    scheduleRequired: 'Nhyehyɛe ho hia.',
    scriptOnlyEditHint: 'Adwuma a ɛyɛ script nko (AI nhyɛso nni ho). Adwuma id:',
    saveChanges: 'Sie nsakrae',
    createAction: 'Bɔ cron',
    tabs: {
      jobs: 'Adwuma',
      blueprints: 'Nhwɛso'
    },
    blueprints: {
      tab: 'Nhwɛso',
      startFrom: 'Fi ase firi',
      custom: 'Woankasa',
      subtitle: 'Automation a asiesie',
      dialogDesc: 'Hyɛ nsɛm no gu mu na hyehyɛ no.',
      scheduleIt: 'Hyehyɛ no',
      scheduling: 'Wɔrehyehyɛ...',
      scheduled: 'Wɔahyehyɛ nhwɛso no.',
      loading: 'Nhwɛso reba...',
      failedLoad: 'Wɔantumi annye nhwɛso.',
      emptyTitle: 'Nhwɛso biara nni hɔ',
      emptyDesc: 'Automation nhwɛso biara nni backend yi so.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `da ${value}`,
    everyDayAt: time => `Da biara wɔ ${time}`,
    weekdaysAt: time => `Dwumadi nna wɔ ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} biara wɔ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ɔsram biara da ${dayOfMonth} wɔ ${time}`,
    everyHourAt: minute => `Dɔnhwerew biara wɔ :${minute}`,
    actionsFor: title => `${title} ho nneyɛe`,
    runOk: 'Yoo',
    runFailed: 'Ɛfaa'
  },
  artifacts: {
    search: 'Hwehwɛ nneɛma...',
    refresh: 'San hwɛ nneɛma',
    refreshing: 'Rehyɛ nneɛma',
    indexing: 'Reindex nneɛma a wɔayɛ wɔ nhyiam a etwa so',
    tabAll: 'Nyinaa',
    tabImages: 'Mfonini',
    tabFiles: 'Fael',
    tabLinks: 'Nkitahodi',
    noArtifactsTitle: 'Wɔanhu nneɛma biara',
    noArtifactsDesc: 'Mfonini ne fael a ɛfiri mu aba bɛba ha bere a nhyiam bɛyɛ no.',
    failedLoad: 'Nneɛma antumi anloa',
    openFailed: 'Bue antumi',
    itemsImage: 'mfonini',
    itemsLink: 'nkitahodi',
    itemsFile: 'fael',
    itemsGeneric: 'nneɛma',
    zero: '0',
    colTitleLink: 'Nkitahodi din',
    colTitleFile: 'Din',
    colTitleDefault: 'Atifi asɛm / din',
    colLocationLink: 'URL',
    colLocationFile: 'Kwan',
    colLocationDefault: 'Beae',
    colSession: 'Nhyiam',
    kindImage: 'Mfonini',
    kindFile: 'Fael',
    kindLink: 'Link',
    chat: 'Nkɔmmɔ',
    copyUrl: 'Kɔpi URL',
    copyPath: 'Kɔpi ɛkwan',
    rangeOf: (start, end, total) => `${start}-${end} wɔ ${total} mu`,
    goToPage: (itemLabel, page) => `Kɔ ${itemLabel} kratafa ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nhyiam foforɔ',
      skills: 'Tumidie',
      messaging: 'Nkrasɛm',
      artifacts: 'Nneɛma'
    },
    searchAria: 'Hwehwɛ nhyiam',
    searchPlaceholder: 'Hwehwɛ nhyiam…',
    clearSearch: 'Popa hwehwɛ',
    results: 'Nsunsuansoɔ',
    pinned: 'Ato hɔ',
    sessions: 'Nhyiam',
    cronJobs: 'Cron adwuma',
    groupAriaGrouped: 'Kyerɛ nhyiam sɛ nnidisoɔ baako',
    groupAriaUngrouped: 'Bɔ nhyiam mu wɔ adwumayɛbea so',
    showProjects: 'Kyerɛ nnwuma',
    showSessions: 'Kyerɛ nhyiam',
    groupTitleGrouped: 'Tete nhyiam mu',
    groupTitleUngrouped: 'Bɔ mu wɔ adwumayɛbea so',
    allPinned: 'Biribiara wɔ ha asi so. Yi nkɔmmɔ fi so na ɛda adi wɔ nnansa yi.',
    shiftClickHint: 'Shift-klik nkɔmmɔ bi so na ɛsi so',
    noWorkspace: 'Adwumayɛbea biara nni hɔ',
    noProject: 'Adwuma biara nni hɔ',
    projectEmpty: 'Nhyiam biara nni hɔ da',
    noSessions: 'Nhyiam biara nni hɔ da',
    projects: {
      sectionLabel: 'Nnwuma',
      newButton: 'Adwuma foforo',
      createTitle: 'Adwuma foforo',
      createDesc: 'Bɔ adwumayɛbea din na ka folda baako anaa nea ɛboro so ho',
      renameTitle: 'Bɔ adwuma din foforo',
      addFolderTitle: 'Ka folda ho',
      namePlaceholder: 'kp. Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Adwene',
      ideaPlaceholder: 'Saa adwuma yi fa dɛn ho? (wɔasie wɔ IDEA.md)',
      ideaGenerate: 'Bɔ adwene',
      ideaGenerating: 'Ɛrebɔ adwene…',
      ideaShuffle: 'Sesa nhwɛso',
      noFolders: 'Wɔnkaa folda biara ho da.',
      addFolder: 'Ka folda ho',
      primaryBadge: 'titiriw',
      removeFolder: 'Yi',
      create: 'Bɔ',
      menu: 'Adwuma nneyɛe',
      menuRename: 'Sesa din',
      menuAppearance: 'Nhwɛsode',
      noColor: 'Kɔla nni hɔ',
      menuAddFolder: 'Ka folda ho',
      menuSetActive: 'Fa yɛ adwuma',
      menuDelete: 'Pepa',
      reveal: 'Kyerɛ no wɔ folda mu',
      copyPath: 'Kopɛ kwan',
      removeFromSidebar: 'Sie no fi nkyɛnmu',
      createFailed: 'Wɔantumi anyɛ adwuma',
      staleBackend:
        'Sakra OpenAmer backend no na ɛbɛtumi abɔ projects — wo backend no yɛ deda sen desktop app yi (Nhyehyɛe → Nsakrae → Backend).',
      deleteConfirm:
        'Yei yi project a wɔasie no fi OpenAmer so. Files, git repos, ne worktrees no bɛtena hɔ a wɔrenka ho.',
      startWork: 'Worktree foforo',
      newWorktreeTitle: 'Worktree foforo',
      newWorktreeDesc: 'Bɔ branch no din ma worktree yi.',
      branchPlaceholder: 'sɛ nhwɛso: my-feature',
      baseBranchPlaceholder: 'Hwehwɛ branch…',
      baseBranchNone: 'Wɔanhu branch biara',
      startWorkFailed: 'Entumi mmɔ worktree',
      convertBranch: 'Dane branch…',
      convertBranchTitle: 'Dane branch',
      convertBranchDesc: 'Bue branches a wɔacheckout no, anaasɛ bɔ worktree ma branch a ɛho wɔ hɔ.',
      convertBranchPlaceholder: 'Hwehwɛ branch…',
      convertBranchInstead: 'Dane branch a ɛwɔ hɔ dedaw',
      branchOpenExisting: 'bue',
      branchSwitchHome: 'Sakra kɔ home',
      branchCreateWorktree: 'worktree foforo',
      branchesLoading: 'Ɛreload branch…',
      noBranches: 'Wɔanhu branch biara',
      removeWorktree: 'Yi worktree',
      removeWorktreeFailed: 'Ɛntumi anyi worktree (nsakrae a wɔnsii so?)',
      removeWorktreeConfirm:
        'Yi no fi git mu (ɛyi worktree directory no; branch no ka hɔ), anaasɛ sie lane no fi sidebar mu na gyaw worktree no wɔ disk so.',
      removeWorktreeDirty:
        'Worktree yi wɔ nsakrae a wɔnsii so. Yi no wɔ ahoɔden so (ɛto nsakrae no gu), anaasɛ sie lane no na gyaw no wɔ disk so.',
      forceRemove: 'Yi wɔ ahoɔden so',
      back: 'Projekti nyinaa',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Bue ${label}`,
      reorder: label => `San hyehyɛ ${label}`,
      toggle: label => `Sesa ${label} nhyiam no tebea`
    },
    row: {
      sessionRunning: 'Sɛshɔn no rekɔ so',
      needsInput: 'Ɛhia wo adwene',
      waitingForAnswer: 'Ɛretwɛn wo mmuae',
      finishedUnread: 'Awie — wɔnnkenkan',
      backgroundRunning: 'Adwuma a ɛkɔ so wɔ akyi',
      renamed: 'Wɔasesa din',
      renameFailed: 'Wɔantumi ansessa din',
      renameTitle: 'Sesa sɛshɔn din',
      renameDesc: 'Ma saa nkɔmmɔ yi din a ɛyɛ nkae. Gya no hunu de pepa.',
      untitledPlaceholder: 'Sɛshɔn a ɛnni din',
      ageNow: 'seisei',
      ageDay: 'da',
      ageHour: 'dwh',
      ageMin: 'sim',
      pin: 'Sɔ',
      unpin: 'Yi sɔ',
      copyId: 'Kopɛ ID',
      export: 'Yi kɔ',
      branchFrom: 'Aba',
      rename: 'Sesa din',
      archive: 'Sie',
      newWindow: 'Windɔ fofro',
      hideTabBar: 'Sie tab bar',
      openInNewTab: 'Bue wɔ tab fofro mu',
      openInSplit: 'Bue wɔ split mu',
      copyIdFailed: 'Ɛntumi ankopɛ session ID',
      sessionActions: 'Session dwumadie',
      actionsFor: title => `Nneyɛe a ɛfa ${title} ho`,
      handoffOrigin: platform => `Wɔde fii ${platform} nkyɛn brɛɛ ha`,
      ownedByProfile: profile => `Wo ho nsɛm: ${profile}`,
      untitledChat: id => `Nkɔmmɔ ${id}`
    },
    dateDivider: {
      today: 'Nnɛ bere a etwaam',
      yesterday: 'Nnɛra',
      thisWeek: 'Dapɛn yi bere a etwaam',
      lastWeek: 'Dapɛn a etwaam',
      thisMonth: 'Bosome yi bere a etwaam'
    },
    loading: 'Ɛreloa…',
    loadMore: 'Loa pii',
    noMatch: query => `Nhyiam biara ne “${query}” nhyia.`,
    newSessionIn: label => `Hyɛ nhyiam foforo ase wɔ ${label}`,
    showMoreIn: (count, label) => `Kyerɛ ${count} bio wɔ ${label}`,
    loadCount: step => `Twe ${step} bio`
  },
  composer: {
    placeholderStarting: 'Ɛrefiri OpenAmer ase...',
    placeholderReconnecting: 'Ɛresan ka OpenAmer ho…',
    placeholderFollowUp: 'Soma ntoaso',
    startVoice: 'Fi kasa nkɔmmɔ ase',
    queueMessage: 'To nkrasɛm no kwan so',
    steer: 'Kyerɛ adeyɛ a ɛrekɔ so no kwan',
    stop: 'Gyae',
    send: 'Soma',
    speaking: 'Ɛrekasa',
    transcribing: 'Ɛretwerɛ ase',
    thinking: 'Ɛredwen',
    muted: 'Mumu',
    listening: 'Ɛretie',
    muteMic: 'Mum mikrofon no',
    unmuteMic: 'Bue mikrofon no',
    stopListening: 'Gyae tie na soma',
    stopShort: 'Gyae',
    endConversation: 'Bɔ kasa nkɔmmɔ no awiei',
    endShort: 'Sie',
    stopDictation: 'Gyae kasa a wɔkyerɛw',
    message: 'Nkrasɛm',
    queueStuckTitle: 'Nkrasɛm a ɛwɔ queue mu no, wɔantumi anmɔ',
    queueStuckBody: 'Nkrasɛm a ɛwɔ queue mu no antumi ankɔ so. Ɛda so wɔ queue mu — sɔ hwɛ san mɔ.',
    previewUnavailable: 'Preview nni hɔ',
    dictating: 'Worekasa kyerɛw',
    preparingAudio: 'Woreyɛ audio no krado',
    speakingResponse: 'Worekasa mmuae no',
    readingAloud: 'Worekenkan den',
    themeSuggestions: 'Desktop theme nsusuwii',
    noMatchingThemes: 'Themes a ɛhyia biara nni hɔ.',
    themeTryPre: 'Sɔ hwɛ',
    themeTryPost: '.',
    attachLabel: 'Bata',
    files: 'Fael…',
    folder: 'Folda…',
    images: 'Mfonini…',
    pasteImage: 'Tare mfonini',
    promptSnippets: 'Prompt nsɛm tiawa…',
    tipPre: 'Afotu: kyerɛw',
    tipPost: 'de kyerɛ fael a ɛwɔ lain.',
    transcribingDictation: 'Wɔrekyerɛw kasa a wɔkae',
    voiceDictation: 'Kasa a wɔka kyerɛ',
    speakReplies: 'Kenkan mmuae no wɔ kasa mu',
    stopSpeakingReplies: 'Gyae mmuae no kenkan wɔ kasa mu',
    lookupLoading: 'Wɔrehwehwɛ…',
    lookupNoMatches: 'Nnyeso biara nni hɔ.',
    lookupTry: 'Sɔ hwɛ',
    lookupOr: 'anaa',
    commonCommands: 'Ahyɛde a ɛtaa ba',
    hotkeys: 'Ntɛm so ahyɛde',
    helpFooter: 'bue panel no nyinaa · Backspace si no',
    commandDescs: {
      '/help': 'Ahyɛde + ntɛm so ahyɛde nyinaa',
      '/clear': 'Bɔ session foforo ase',
      '/resume': 'Kɔ so wɔ session a atwam mu',
      '/details': 'Hwɛ transcript no nsɛm dodoɔ',
      '/copy': 'Kɔpi nea wɔapaw anaasɛ assistant message a ɛtwa toɔ',
      '/quit': 'Fi OpenAmer mu'
    },
    hotkeyDescs: {
      'composer.mention': 'Ka files, folders, urls, git ho asɛm',
      'composer.slash': 'slash ahyɛde palette',
      'composer.help': 'Mmoa ntɛm yi (Delete si no)',
      'composer.sendNewline': 'Soma · Shift+Enter ma lain foforo',
      'composer.sendQueued': 'Soma berɛ a ɛdi hɔ a wɔato hɔ',
      'keybinds.openPanel': 'Kibɔd so nkwan tiawa nyinaa',
      'composer.cancel': 'Ka popover no to mu · twa run no so',
      'composer.history': 'Dane popover / abakɔsɛm'
    },
    attachUrlTitle: 'Fa URL bɔ ho',
    attachUrlDesc: 'OpenAmer bɛfa krataafa no na ɛde aka ho sɛ nkyerɛmu ma berɛ yi.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Fa URL no nyinaa ka ho, sɛ nhwɛso',
    attach: 'Bɔ ho',
    attachmentOnly: 'Berɛ a nneɛma a wɔabɔ ho nko ara wom',
    emptyTurn: 'Berɛ hunu',
    editingInComposer: 'Wɔresesa wɔ nkyerɛwbea mu',
    editingQueuedInComposer: 'Wɔresesa berɛ a wɔato hɔ wɔ nkyerɛwbea mu',
    queueEdit: 'Sesa',
    queueSendNext: 'Kɔ so',
    queueSend: 'Soma',
    queueDelete: 'Pepa',
    queueResume: 'Toa so',
    queueResumeTip: 'Stop na ɛpaee no — san toa so soma berɛ a wɔato hɔ no',
    snippetsTitle: 'Nhyɛ ntiantiaa',
    snippetsDesc: 'Paw nhyɛ mfiase na fa gu nkyerɛwbea mu.',
    dropFiles: 'Hwie fael gu so na ka ho.',
    dropSession: 'Hwie gu so na ka saa nkɔmmɔ yi ho.',
    snippets: {
      codeReview: {
        label: 'Koodu hwɛ mu',
        description: 'Hwɛ nsakrae a ɛwɔ hɔ yi mu yie wɔ akyi kɔ, nsɛm a ɛwɔ nkyɛn a wɔagyaw, ne nsɔhwɛ a ɛnnihɔ ho.',
        text: 'Yɛsrɛ wo, hwɛ eyi mu wɔ mfikyiri, akyi kɔ, ne nsɔhwɛ a ɛnnihɔ ho.'
      },
      implementationPlan: {
        label: 'Nhyehyɛe a wɔbɛyɛ',
        description: 'Kyerɛ ɔkwan ansa na wɔaka koodu ho, na diff no nni asɛm foforo so.',
        text: 'Yɛsrɛ wo, yɛ nhyehyɛe tiawa a wɔbɛyɛ ansa na wɔasesa koodu.'
      },
      explainThis: {
        label: 'Kyerɛ eyi',
        description: 'Kyerɛ sɛnea koodu a wɔapaw no di dwuma na ka fael titiriw no ho.',
        text: 'Yɛsrɛ wo, kyerɛ sɛnea eyi di dwuma na kyerɛ me fael titiriw no.'
      }
    },
    wakingProfile: profile => `Ɛrekanyan ${profile}…`,
    newSessionPlaceholders: [
      'Dɛn na yɛresi?',
      'Ma OpenAmer adwuma bi',
      "Dɛn na ɛwɔ w'adwenem?",
      'Kyerɛ nea wuhia mu',
      'Dɛn na yɛnyɛ ho adwuma?',
      'Bisa biribiara',
      'Fa botae bi fi ase'
    ],
    followUpPlaceholders: [
      'Fa nkrasɛm foforo di akyi',
      'Fa nsɛm foforo ka ho',
      'Ma abisade no mu nna hɔ',
      'Dɛn na edi hɔ?',
      'Toa so',
      'Fa kɔ akyiri',
      'Sesa anaa toa so'
    ],
    queued: count => `${count} Wɔde ahyɛ ntoatoaso mu`,
    queuedPaused: count => `${count} Wɔato ahyɛ ntoatoaso mu — wɔagyae kakra`,
    attachments: count => `${count} fael a wɔde abata ho${count === 1 ? '' : 's'}`,
    previewLabel: label => `Hwɛ ${label} ansa`,
    couldNotPreview: label => `Antumi anhwɛ ${label} ansa`,
    removeAttachment: label => `Yi ${label} fi hɔ`,
    url: 'Ɛ́kyerɛ…',
    promptLab: {
      title: 'Nhyɛsoɔ adwumayɛbea',
      description: 'Hwehwɛ, hwɛ asɛmti so, anaasɛ sie wo nhyɛsoɔ ankasa.',
      searchPlaceholder: 'Hwehwɛ nhyɛsoɔ',
      saved: 'Nhyɛsoɔ a wasie',
      savedEmpty: 'Nhyɛsoɔ a wasie biara nni hɔ',
      topicsTitle: 'Asɛmti',
      showLess: 'Kyerɛ kakra',
      showMore: 'Kyerɛ pii',
      filterAll: 'Nyinaa',
      filterCore: 'OpenAmer',
      filterOwn: 'Me deɛ',
      empty: 'Nhyɛsoɔ biara nhyia',
      emptyHint: 'Paw asɛmti foforo anaasɛ popa hwehwɛ no.',
      newPrompt: 'Nhyɛsoɔ foforo',
      newPromptTitle: 'Ti',
      newPromptBody: 'Nhyɛsoɔ nsɛm a [placeholders] wɔ mu',
      savePrompt: 'Sie nhyɛsoɔ',
      cancelPrompt: 'Twa mu',
      bookmark: 'Hyɛ nhyɛsoɔ nkae',
      unsavePrompt: 'Yi nhyɛsoɔ nkae',
      removePrompt: 'Popa nhyɛsoɔ',
      suggestedByCore: 'OpenAmer na ɛkyerɛ',
      createdByYou: 'Wo na woyɛe',
      insertHint: 'wɔ nhyɛsoɔ so de no hyɛ nsɛm kyerɛwbea mu',
      topics: {
        analyze: 'Hwehwɛ mu',
        ask: 'Bisa',
        assist: 'Boa',
        followUp: 'Asɔre',
        code: 'Koodu',
        create: 'Yɛ',
        edit: 'Sesa',
        learn: 'Sua',
        optimize: 'Yɛ ma ɛyɛ',
        personalize: 'Yɛ ma ɛyɛ wo ara de',
        prepare: 'Saa',
        troubleshoot: 'Sɔre mmoa'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Kyerɛ AI mmoa ne nsa mmoa nsonsonoeɛ ma [purpose]: ne dɛm, ne baabi a ɛnyɛ, ne nea ɛyɛ yie ma hwee.',
          title: 'Kyerɛ AI ne nsa mmoa nsonsonoeɛ'
        },
        'compare-options': {
          body: 'Tɔ [Option A] ne [Option B] ho nneɛma a ɛyɛ yie ne a ɛnyɛ yie ma [project] wɔ asɛm baako so, na kyerɛ nea ɛyɛ yie ne nea nti.',
          title: 'Twerɛ Option A ne B ho nsonsonoeɛ'
        },
        'compare-history': {
          body: 'Kyerɛ sɛnea [projects or approaches] yɛɛ adwuma wɔ [time range] mu na fa nsɛm a yɛbɛsua afiri mu.',
          title: 'Kyerɛ amanehane a ɛyɛyɛɛ'
        },
        'summarize-differences': {
          body: 'Kyerɛ [tool 1] ne [tool 2] nsonsonoeɛ titiriw ma [use case] wɔ table mu: adwuma, sika, mmerɛ, ne nsɔhwɛ.',
          title: 'Kyerɛ tool nsonsonoeɛ'
        },
        'root-cause': {
          body: 'Hwehwɛ [symptom] na kyerɛ neade a ɛde ba ne nea ɛyɛ nea ɛba akyi. Ma hypothesis biara no kyerɛ sɛnea yɛbɛhu sɛ ɛnyɛ nokware.',
          title: 'Kyerɛ nea de ba ne nea ɛba akyi'
        },
        'measure-claim': {
          body: 'Me asɛm ne [claim]. Kyerɛ nea yɛbɛka ho asɛm a ɛbɛkyerɛ sɛ ɛyɛ nokware anaa ɛnyɛ, na yɛ adwuma no na ka namba no.',
          title: 'Sesa asɛm ma ɛyɛ namba'
        },
        'clarify-scope': {
          body: 'Ansa na wode [task] no ayɛ, bisa me nsɛm ansã a ne gyae bɛsesa nea yɛreka no.',
          title: 'Hwehwɛ asɛm no mu ansa na woyɛ adwuma no'
        },
        'challenge-assumptions': {
          body: 'Twa nneɛma a plan yi dwene ho fa [area] ho. Kyerɛ nea ayɛ adeɛ ne nea ɛyɛ dwene.',
          title: 'Kyerɛ nneɛma a wɔahwehwɛ'
        },
        'whats-missing': {
          body: 'Dɛn na ɛnni ha na [goal] ayɛ fɛ? Kyerɛ nneɛma a ɛnni ho nyinasoɔ, tests, docs ne error handling.',
          title: 'Nea ɛda so nni ha'
        },
        'decision-record': {
          body: 'Twerɛ decision record tiawa fa [decision] ho: context, options, choice, consequences, ne nea bɛsesa no.',
          title: 'Twerɛ decision record'
        },
        'second-opinion': {
          body: 'Yɛ obi a ɔhwɛ [plan or code] mu yie. Dɛn na wode bɛka sɛ ɛbɛsɛe ansa na wode dɛn abɔ ho ban?',
          title: 'Hwehwɛ obi foforo adwene'
        },
        'plan-my-day': {
          body: 'Susu dwuma a ɛda so wɔ project yi mu na paa nea ɛho hia kɛse, na paa nneɛma mmiɛnsa a mɛyɛ nnɛ ne nea nti.',
          title: 'Plan me da'
        },
        'summarize-thread': {
          body: 'Yɛ saa nkɔmɔ yi summary: decisions, nsonsom a ɛda so, ne nea ɛbɛba akyi. Ma no nnyɛ mmiensa 150 words.',
          title: 'Yɛ saa thread yi summary'
        },
        'draft-reply': {
          body: 'Twerɛ mmuae ma [message] wɔ me kasa mu: tiawa, nokware, na amma nneɛma a ɛnni honyɛ mmuae. Kyerɛ nea mɛpɛ firi wɔn hɔ.',
          title: 'Twerɛ mmuae'
        },
        checklist: {
          body: "Sesa [goal] ma ɛnyɛ checklist a ɛwɔ order ne verification step, na ama adeɛ biara annyɛ 'done' gye sɛ wode nneɛma kyerɛ.",
          title: 'Sesa yi ma ɛnyɛ checklist'
        },
        'meeting-notes': {
          body: 'Sesa saa notes yi ma ɛnyɛ action items a obi wɔ ho ne next step, na kyerɛ nea yɛannya decision ho.',
          title: 'Sesa notes ma ɛnyɛ actions'
        },
        'resume-work': {
          body: 'Kenkan project yi state seesei na ka kyerɛ me baabi a yɛgyina, nea ayɛ adeɛ, ne next step baako.',
          title: 'Kɔ so baabi a yɛgyina'
        },
        'find-open-todos': {
          body: 'Hwehwɛ TODO, FIXME ne code a ɛnnyɛ complete wɔ project yi mu, na rank wɔn sɛnea wɔyɛ risk.',
          title: 'Hwehwɛ nneɛma a ɛda so'
        },
        'recap-session': {
          body: 'Ka nea ɛsii wɔ session a ɛtwa anim fa [topic] ho: nea ɔsesa wɔ disk so, nea wɔkae kɛkɛ, ne nea ɛhia proof.',
          title: 'Ka session a ɛtwa anim ho'
        },
        'catch-up-changes': {
          body: 'Kyerɛ me nea ɔsesa wɔ repo yi mu firi [date or commit] na sesa behaviour changes firi refactors ne formatting.',
          title: 'Fa nsɛnnennen ho'
        },
        'restore-context': {
          body: 'Bɔ me ho adwene foforo ma [task] fi repo ne nsɛm no mu: dɛn na ɛyɛ, dɛn na ɛyɛ adwene, ne baabi a ɛyɛ den.',
          title: 'San ma me ho adwene'
        },
        'code-review': {
          body: 'Hwɛ nsakrae no ho ma regressions, edge cases a wosii ne tests a wosii. Ka ho asɛm ma severity, ne file ne line.',
          title: 'Code hwɛ'
        },
        'implementation-plan': {
          body: 'Twerɛ krataa a ɛfa implementation ho kakra ansa na wo de code no bɛtɔ: files, order of changes, risks, ne sɛnea step biara bɛyɛ verification.',
          title: 'Implementation krataa'
        },
        'explain-this': {
          body: 'Kyerɛ me sɛnea ɛyɛ adwuma na ma me kyerɛ key files: entry point, data flow, ne non-obvious part.',
          title: 'Kyerɛ code no'
        },
        'write-tests': {
          body: 'Twerɛ tests a nsakrae no mfa ho, fa bi a ɛtɔ wo ho ansa na fix no. Tɔ wɔn na ma output no.',
          title: 'Twerɛ missing tests'
        },
        'find-bug': {
          body: 'Hwehwɛ adɛn nti [symptom] ba. Fa hypothesis biako biara, di ho adwene, ma measurement, na ɛno akyi de code no bɛtɔ.',
          title: 'Hwehwɛ bug no'
        },
        'tighten-diff': {
          body: 'Sesa nsakrae no kɔ smallest diff a ɛma problem no gye. Kyerɛ nea wo bɛma wo ne adɛn.',
          title: 'Sesa diff no kɔ small'
        },
        'scaffold-feature': {
          body: 'Bɔ scaffold [feature] end to end: data model, entry point, tests ne docs. Twerɛ din ma file biara a wo bɛyɛ.',
          title: 'Bɔ scaffold feature'
        },
        'write-readme': {
          body: 'Twerɛ README ma project no: dɛn na ɛyɛ, dɛn na wo de bɛyɛ, dɛn na wo de bɛhwɛ ne adwuma, ne limits a ɛwɔ.',
          title: 'Twerɛ README'
        },
        'api-endpoint': {
          body: 'Add endpoint ma [resource]: route, validation, error cases ne test biara ma case. Di existing patterns no.',
          title: 'Add endpoint'
        },
        'ui-component': {
          body: 'Build [component] ma existing primitives: states ma loading, empty, error ne full, plus keyboard access.',
          title: 'Build UI component'
        },
        'sample-data': {
          body: 'Generate realistic sample data ma [entity]: 20 rows a ɛma edge cases UI no bɛsurvive.',
          title: 'Yɛ nhwɛso data'
        },
        'rename-across': {
          body: 'Sesa [old name] kɔ [new name] baabiara a wɔde adi dwuma, efisɛ tests, docs ne config. Kyere asɛm no ansa na woasesa.',
          title: 'Sesa din wɔ codebase no nyinaa'
        },
        'extract-function': {
          body: 'Yi [block] firi mu na ma no din sɛ function a ɛwɔ test. Ma ne nyansa mma mu nsesa na ka nea nti a din no yɛ pɛ.',
          title: 'Yi function firi mu'
        },
        'migrate-api': {
          body: 'Sesa [call site] kɔ [new API]. Kyere nyansa a ɛsesa nyinaa na ma test bi ma biara.',
          title: 'Sesa kɔ API foforo no'
        },
        'update-deps': {
          body: 'Sesa [dependency] kɔ version a ɛyɛ foforo na ɛyɛ pɛ, yɛ checks no, na ka nea ɛyɛɛ yaw ne diff a siesieɛ no yɛɛ.',
          title: 'Sesa dependencies'
        },
        'format-pass': {
          body: 'Yɛ formatter wɔ [path] so sɛ commit koro na nea ɛreba a ɛyɛ nsesa pa no ayɛ kɛse. Kyere sɛ diff no yɛ formatting nkoaa.',
          title: 'Yɛ formatter nkoaa'
        },
        'tour-codebase': {
          body: 'Kyerɛ me codebase yi: nkyerɛwee nsusuansusuo mmienu a ɛkyerɛ nea ɛwɔ mu, wɔ ne nyinaa mu, ne asɛm baako ma biara.',
          title: 'Hwɛ codebase no'
        },
        'teach-concept': {
          body: 'Kyerɛ me [concept] firi nea mehu mpo wɔ [related thing] ho, ma nhwɛso baako ne nea ɛtumi yɛ ayie.',
          title: 'Kyerɛ me concept no'
        },
        'trace-dataflow': {
          body: 'Hwe [value] firi baabi a ɛba system no mu kɔ baabi a wɔde sie na wɔkyerɛ. Ma file ne function a ɛfa ho din.',
          title: 'Hwɛ data flow no'
        },
        'quiz-me': {
          body: 'Bisa me nsɛm mmienu wɔ [topic] ho a ɛyɛ den, na akyire no kyerɛ me nea mampaw.',
          title: 'Bisa me nsɛm'
        },
        'reading-list': {
          body: 'Ma me nkyerɛwee nkyekyɛm tiawa wɔ [topic] ho: nea ɛyɛ titiriw ansa, na ma biara nea ɛkyerɛ ne nea ɛnkyerɛ.',
          title: 'Yɛ nkyerɛwee nkyekyɛm'
        },
        'profile-hotpath': {
          body: 'Hwɛ [path or function] na kyere nea ɛde mmerɛ pii mmienu ne nnombo. Mmsesa hwee kosi sɛ woahwɛ no bio.',
          title: 'Hwɛ hot path no'
        },
        'reduce-tokens': {
          body: 'Tia [prompt or request] token cost no kɔ mma mmienu a ɛrensesa mmuae no. Kyere nea ɛyɛɛ ansa ne akyire.',
          title: 'Tia token cost'
        },
        'cache-plan': {
          body: 'Yɛ cache design ma [call]: key, invalidation, staleness risk ne test a ɛkyerɛ sɛ stale read ntumi nsi.',
          title: 'Fa ka cache'
        },
        'query-tuning': {
          body: 'Fa [query] yɛ mmra, na ɛkyerɛ plan no so nhyɛ ne nnansa. Sɛ plan no bɛkyerɛ, ka won so na gyae.',
          title: 'Tune query no'
        },
        'bundle-size': {
          body: 'Kyerɛ deɛ na fa [bundle] hu kɛ [size] na yi a ɛma no ansa na ɛyɛ nneɛma bɛkyerɛ. Fa aban ne nyasa a ɛkyerɛ.',
          title: 'Sɔ bundle no nhyɛ'
        },
        'set-tone': {
          body: 'Ama nyɛ se, bɛka ase w [tone, e.g. blunt and short] mu. Fa code ne commits sie w English.',
          title: 'Bɛ tone no'
        },
        'set-format': {
          body: 'Bɛka ne nsɛm a ɛfiri ase, na ɛyɛ nkyerɛmma nna nnansa. Nnyɛ nsɛm a ɛdi ase, nnyɛ nkontihuru a ɛdi nhyɛ.',
          title: 'Bɛ ase no nhwehwɛm'
        },
        'define-boundaries': {
          body: 'Memorialise nnansa mmɔndeɛn yi adesua no: daa [do this], daa [do that] mmɔ. Tumi no ansa na wɔbisa.',
          title: 'Kyerɛ deɛ a ɛsɛ ye na ɛsɛ ye nnyɛ'
        },
        'remember-context': {
          body: 'Fa yi sie w nnansa a ɛbɛ aban: [fact]. Deɛ a ɛfa yi w mmɔndeɛn a ɛbɛ yi ase ansa na wɔbisa.',
          title: 'Memorialise yi ase no'
        },
        'explain-my-style': {
          body: 'Read mmɛ messages a ɛfa me nkyerɛ, na kyerɛ deɛ a ɛfa me bɛka ase kwan in nnansa, na ka me deɛ a ɛsɛ sɛ ɛbɛkyerɛ no.',
          title: 'Read me bɛka ase kwan no'
        },
        'release-checklist': {
          body: 'Kyerɛw checklist a ɛfa release a ɛfa [version]: deɛ a ɛgyina, deɛ a ɛkɔ, deɛ a ɛda kasa, ne rollback trigger.',
          title: 'Checklist a ɛfa release'
        },
        'migration-plan': {
          body: 'Kyerɛw plan a ɛfa migration a ɛfa [change]: nnansa nhyehwɛm, deɛ a ɛbɛ sɛ ɛyɛ nna mmɔndeɛn, ne deɛ a ɛfa ɛkyerɛ nnansa bi.',
          title: 'Plan a ɛfa migration'
        },
        'test-plan': {
          body: 'Kyerɛw plan a ɛfa test a ɛfa [feature]: akwan a ɛfa nnansa, test bi da each, ne deɛ a ɛfa ɛkyerɛw dada.',
          title: 'Plan a ɛfa test'
        },
        'risk-register': {
          body: 'Kyerɛw adesua a ɛfa [plan] ne nnansa: deɛ a ɛbɛ sɛ yɛ, deɛ a ɛbɛ sɛ ɛde, ne nnyɛnsa a ɛbɛ kwan a ɛfa nnansa bi.',
          title: 'Nkyerɛɛn a ɛfa adesua'
        },
        'rollback-plan': {
          body: 'Kyerɛw plan a ɛfa rollback a ɛfa [change]: nnansa a ɛbɛ kwan yi, deɛ a ɛsɛ sɛ ɛgyina, ne deɛ a ɛfa ɛkyerɛ sɛ rollback no aye.',
          title: 'Plan a ɛfa rollback'
        },
        'debug-repro': {
          body: "Yɛ [bug] no ketewaa a ɛkyerɛ nea ɛresen ansa na w'akyerɛ sɛ ɛnyɛ yie. Mma fix biara mma ansa na repro no ayɛ den.",
          title: 'Yɛ reproduction'
        },
        'read-stacktrace': {
          body: 'Kenkan stack trace yi, ma frame a ɛdi kan a ɛyɛ yɛn dea din, na ka nea code no gyina so wɔ saa berɛ no.',
          title: 'Kenkan stack trace no'
        },
        'flaky-test': {
          body: "Hwehwɛ nea ma [test] no reyɛ 'flaky': ɛyɛ timing, shared state anaa environment? Ka ntease no, na faa mu yɛ fix.",
          title: 'Siesie flaky test'
        },
        'env-diff': {
          body: 'Twa environment a [thing] no nyɛ yie mu ne baa a ɛyɛ yie mu: versions, paths, env vars, permissions.',
          title: 'Twa environments'
        },
        'recover-state': {
          body: 'Saa state yi asɛe: [symptom]. Hwehwɛ nea ɛda so, fa kyɛw, na siesie mu mpoa mpoa a yɛbetumi ahwɛ mu.',
          title: 'Siesie asɛe state'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Te so',
      review: 'Hwɛ mu',
      close: 'Kata so',
      openChanges: 'Bue nsesae',
      openFile: 'Bue fael',
      stage: 'Fa to hɔ',
      unstage: 'Yi fi hɔ',
      stageAll: 'Fa biara to hɔ',
      viewAsTree: 'Hwɛ sɛ dua',
      viewAsList: 'Hwɛ sɛ nnidiso',
      revert: 'San kɔ',
      revertAll: 'San kɔ biara',
      revertConfirm: 'Tow fael yi nsesae na san fa no kɔ tebea a wɔasie? Wontumi nsan nni eyi so.',
      revertAllConfirm: 'Tow nsesae nyinaa na san fa fael nyinaa kɔ tebea a wɔasie? Wontumi nsan nni eyi so.',
      staged: 'Wɔato hɔ',
      noChanges: 'Nsesae biara nni hɔ',
      notRepo: 'Ɛnyɛ git repository',
      noDiff: 'Diff biara nni hɔ a wɔbɛkyerɛ',
      scopeUncommitted: 'Wɔansie',
      scopeBranch: 'Brane',
      title: 'Adwuma dua',
      noBranch: 'Ɛdan biara nni hɔ',
      detached: 'Wɔate fi so',
      scopeLastTurn: 'Berɛ a etwa so',
      commit: 'Kɔmmiti',
      commitAndPush: 'Kɔmmiti & Pɔɔ',
      commitPlaceholder: 'Nsɛm (⌘↵ de kɔmmiti)',
      generateCommitMessage: 'Bɔ kɔmmiti nsɛm',
      stopGenerating: 'Gyae bɔ',
      createPr: 'Bɔ PR',
      openPr: 'Bue PR',
      ghMissing: 'Fa GitHub CLI (gh) sie na kɔ mu na bue PRs',
      agentShip: 'Bisa OpenAmer sɛ ɔnbue PR',
      agentShipPrompt:
        'Hwɛ nsakrae a ɛwɔ hɔ nnɛ, kɔmmiti wɔn wɔ conventional-commit nsɛm a ɛyɛ pefee mu, pɔɔ branch no, na bue pull request.',
      newBranch: 'Branch foforo',
      worktrees: 'Adwuma nnua',
      changed: count => `${count} asesa`,
      ahead: count => `${count} di anim`,
      behind: count => `${count} aka akyi`,
      branchOffFrom: base => `Baa foforo fi ${base}`,
      switchTo: branch => `Dan kɔ ${branch}`,
      switchFailed: branch => `Antumi annan ankɔ ${branch}`
    },
    agents: 'Adwumayɛfo',
    running: 'Ɛrekɔ so',
    stop: 'Gyae',
    dismiss: 'Yi fi hɔ',
    background: count => `${count} Akyi`,
    subagents: count => `${count} Boafo kumaa${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Nnwuma ${done}/${total}`,
    exit: code => `fi mu ${code}`
  },
  updates: {
    stages: {
      idle: 'Ɛresiesie…',
      prepare: 'Ɛresiesie…',
      fetch: 'Ɛretwe ba…',
      pull: 'Ɛaka kakra…',
      pydeps: 'Ɛrewie…',
      update: 'Ɛresan hyehyɛ OpenAmer…',
      rebuild: 'Ɛresan si desktop app no…',
      restart: 'OpenAmer no resan ase…',
      done: 'Nsesa no awie',
      manual: 'Nsesa fi wo terminal mu',
      guiSkew: 'Nsesa desktop app no',
      error: 'Nsesa no agyina'
    },
    checking: 'Rehwehwɛ nsesa…',
    checkFailedTitle: 'Antumi anhwɛ nsesa',
    tryAgain: 'Sɔ hwɛ bio',
    notAvailableTitle: 'Nsesa nni hɔ',
    unsupportedMessage: 'OpenAmer version yi ntumi nsesa no ankasa fi app no mu.',
    connectionRetry: 'Hwɛ wo connection na sɔ hwɛ bio.',
    latestBody: 'Woreyɛ adwuma wɔ version foforɔ no mu.',
    latestBodyBackend: 'Backend no reyɛ adwuma wɔ version foforɔ no mu.',
    allSetTitle: 'Woasiesie wo ho',
    availableTitle: 'Nsesa foforɔ bi wɔ hɔ',
    availableBody: 'OpenAmer version foforɔ bi asiesie sɛ wɔde bɛhyɛ.',
    availableTitleBackend: 'Backend nsesa bi wɔ hɔ',
    availableBodyBackend: 'OpenAmer backend a wɔasɔ mu no version foforɔ asiesie sɛ wɔde bɛhyɛ.',
    availableBodyNoChangelog: 'Version foforɔ asiesie. Nkyerɛmu a ɛfa nsesa ho nni hɔ ma install type yi.',
    updateNow: 'Nsesa seisei',
    applyStatus: {
      noReturn: 'Backend no san amma intanɛt so. Ebia nsesae no anwie — hwɛ backend host no.',
      preparing: 'Wɔresesa backend…',
      pulling: 'Backend no resesa…',
      restarting: 'Backend no resan hyɛ ase de agye update no…',
      notAvailable: 'Update yi nni hɔ ma backend yi.',
      failed: 'Backend update no ante.'
    },
    appErrors: {
      updateLocked:
        'Wogyae nsesae: OpenAmer window foforo anaasɛ terminal a ɛreyɛ openamer no da so ara kura install yi mu. Ka no na san bɔ mmɔden.',
      updateFailed: 'Nsesae no anwie. Ɛnyɛ hwee — biribiara anyera. Wubetumi asan abɔ mmɔden seesei.'
    },
    maybeLater: 'Ebia akyire',
    manualTitle: 'Sesa fi wo terminal so',
    manualBody: 'Wofaa command line so sii OpenAmer, enti nsesa no bɛyɛ adwuma wɔ hɔ nso. Fa eyi kɔ gu wo terminal mu:',
    manualPickedUp: 'OpenAmer bɛnya version foforɔ no bere a wobɛbue no.',
    guiSkewTitle: 'Sesa desktop app no',
    guiSkewBody:
      'Wɔasesa backend no, nanso desktop app package yi anyɛ nsesa. Sesa anaasɛ san si OpenAmer desktop app no (wo AppImage / .deb / .rpm) ma ɛne no nhyia.',
    copy: 'Kopii',
    copied: 'Wɔakopii',
    done: 'Ayɛ',
    applyingBody:
      'OpenAmer updater no bɛkɔ so wɔ ne window ankasa mu, na sɛ ɛwie a, ɛbɛsan abue OpenAmer ankasa. Mepa wo kyɛw, nsan nni OpenAmer ankasa wɔ bere a ɛresesa no.',
    applyingBodyBackend:
      'Remote backend no reyɛ update no na ɛbɛsan ahyɛ ase. OpenAmer bɛsan aka ho ankasa bere a ɛba bio.',
    applyingClose: 'Window yi bɛto mu wɔ bere a update no rekɔ so, na akyire yi OpenAmer bɛsan abue no ankasa.',
    errorTitle: 'Nsesa no anwie',
    errorBody: 'Ɛnyɛ hwee — biribiara anyɛ hwere. Wobɛtumi asan abɔ mmɔden seesei.',
    notNow: 'Ɛnyɛ seesei',
    moreChanges: count => `+ nsakrae ${count} foforo${count === 1 ? '' : 's'} ka ho.`
  },
  install: {
    stageStates: {
      pending: 'Ɛretwɛn',
      running: 'Ɛrehyɛ',
      succeeded: 'Awie',
      skipped: 'Wɔatwa so',
      failed: 'Efui'
    },
    oneTimeTitle: 'OpenAmer hia install bere biako',
    installCommand: 'Install ahyɛde',
    copyCommand: 'Kopɛ ahyɛde',
    viewDocs: 'Hwɛ install docs',
    installTo: 'Wɔbɛhyɛ wɔ',
    retryAfterRun: 'Madi no -- san bɔ mmɔden',
    setupChoiceTitle: 'Hyehyɛ OpenAmer Desktop',
    setupChoiceDesc: 'Bɔ app yi ho nkɔ OpenAmer gateway a wodi no deda so, anaasɛ hyɛ OpenAmer wɔ computer yi so.',
    connectExistingTitle: 'Bɔ ho nkɔ OpenAmer a ɛwɔ hɔ',
    connectExistingShort: 'Bɔ deɛ ɛwɔ hɔ ho',
    connectExistingDesc:
      'Fa backend a ɛwɔ akyirikyiri di dwuma, a ɛwɔ session token anaasɛ browser sign-in. Local install biara renhyɛ ase.',
    installLocalTitle: 'Hyɛ OpenAmer wɔ ha',
    installLocalDesc: 'Twe OpenAmer, bɔ Python environment, na ma backend no nyɛ adwuma wɔ kɔmputa yi so.',
    localStartUnavailable: 'Local installation antumi anfi ase. San hyɛ OpenAmer Desktop ase na sɔ hwɛ bio.',
    remoteSetupTitle: 'Fa kɔ OpenAmer a ɛwɔ hɔ dedaw no so',
    remoteSetupDesc: 'Hyɛ wo gateway URL. OpenAmer Desktop bɛhunu sɛ ɛhia token anaasɛ browser sign-in.',
    remoteUrlDesc: 'Fa OpenAmer gateway no base URL di dwuma, ka https:// ho bere a ɛwɔ remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ɛrehwehwɛ gateway authentication...',
    probeError: 'Antumi anka OpenAmer gateway no.',
    identityProvider: 'wo identity provider',
    authTitle: 'Nokware a wɔde si hɔ',
    authSignedIn: 'Browser sign-in no aba awie.',
    connected: 'Abɔ so',
    signIn: 'Kɔ mu',
    enterUrlFirst: 'Hyɛ gateway URL kan.',
    signInIncomplete: 'Sign-in window no toɔw ansa na authentication no aba awie.',
    tokenDesc: 'Fa session token a ɛwɔ remote gateway .env file no mu no hyɛ.',
    pasteSessionToken: 'Fa session token hyɛ',
    incompleteSignInTest: 'Kɔ mu ansa na woasɔ OAuth-gated gateway yi hwɛ.',
    incompleteTokenTest: 'Hyɛ session token ansaa sɔ gateway yi',
    testConnection: 'Sɔ nkitahodi',
    applyRemote: 'Fa di dwuma na san kɔka',
    backToSetup: 'Kɔ akyi',
    failedTitle: 'Instɔl no anyɛ yie',
    settingUpTitle: 'Rehyehyɛ OpenAmer Agent',
    finishingTitle: 'Rewie',
    failedDesc:
      'Instɔl akwan no mu biako antumi. Windows so, wei bɛtumi asi bere a OpenAmer CLI anaa desktop instance foforo reyɔ adwuma. Gyae OpenAmer instances nyinaa a ɛreyɔ adwuma, na san sɔ. Hwɛ nsɛm a ɛwɔ ase ha anaa desktop log no ma transcript nyinaa.',
    activeDesc:
      'Wei yɛ nhyehyɛe a wɔyɛ no pɛnkoro. OpenAmer installer no reba dependencies na ɛresiesie wo machine. Nneɛma a ɛbɛba akyi bɛfa saa step yi so.',
    fetchingManifest: 'Repɛ installer manifest...',
    error: 'Mfomso',
    hideOutput: 'Sie installer output',
    showOutput: 'Kyerɛ installer output',
    noOutput: 'Output biara nni hɔ',
    cancelling: 'Regyae...',
    cancelInstall: 'Gyae instɔl',
    transcriptSaved: 'Transcript nyinaa wɔasie akɔ',
    copiedOutput: 'Wɔakɔpi!',
    copyOutput: 'Kɔpi output',
    reloadRetry: 'San bue na san sɔ',
    unsupportedDesc: platform =>
      `Sɛ wubue nea edi kan a, nhyehyɛe a ɛde ne ho si no nni ${platform} so seesei. Bue Ahyɛdebea na fa ahyɛde a ɛwɔ ase ha no di dwuma, na afei san bue saa app yi. Sɛ wosan bue bio a, ɛremfa saa anammɔn yi mu.`,
    remoteUrlTitle: 'Ɔkwanpon URL',
    authNeedsOauth: provider => `Fa ${provider} kɔ mu ansa na woasɔ ɔkwanpon yi ahwɛ.`,
    signInWith: provider => `Fa ${provider} kɔ mu`,
    tokenTitle: 'Bere yi mu nkyerɛwde',
    testSucceeded: (baseUrl, version) => `Woasɔne ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Wɔawie anammɔn ${completed} wɔ ${total} mu`,
    currentStage: stage => ` -- seesei: ${stage}`,
    lines: count => `Nkyerɛwde ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Yɛnsiesie wo ma OpenAmer Agent',
    headerDesc: 'Bɔ model provider mu na fi ase kasa. Nhyehyɛe pii hia click baako.',
    preparingInstall: 'OpenAmer rewie install. Wei taa gye simma a ɛba fam wɔ bere a edi kan.',
    starting: 'OpenAmer refi ase…',
    lookingUpProviders: 'Ɛrehwehwɛ provider ahodoɔ...',
    collapse: 'Kata so',
    otherProviders: 'Provider foforɔ',
    haveApiKey: 'Mewɔ API key',
    chooseLater: 'Mebɛpaw provider bi akyiri yi',
    recommended: 'Wɔkamfo',
    connected: 'Abɔ mu',
    featuredPitch: 'Subscription baako, model 300+ a ɛwɔ anim — kwan a wɔkamfo kyerɛ sɛ wobɛfa so ayɛ OpenAmer',
    fireworksPitch: 'Model API tee — model a Fireworks hwɛ so',
    openRouterPitch: 'Key baako, model ɔha pii — default pa',
    apiKeyOptions: {
      fireworks: {
        short: 'model API tee',
        description: 'Kwan tee a wobɛfa akɔ model a Fireworks AI hwɛ so.'
      },
      openrouter: {
        short: 'key baako, model pii',
        description: 'Ɛhwɛ model ɔha pii so wɔ key baako akyi. Default pa ma install foforɔ.'
      },
      openai: {
        short: 'GPT-class model ahodoɔ',
        description: 'Kwan tee a wobɛfa akɔ OpenAI model so.'
      },
      gemini: {
        short: 'Gemini nhwɛso',
        description: 'Kwan tẽẽ kɔ Google Gemini nhwɛso so'
      },
      xai: {
        short: 'Grok nhwɛso',
        description: 'Kwan tẽẽ kɔ xAI Grok nhwɛso so'
      },
      local: {
        short: 'Wo ankasa host',
        description:
          'Kyerɛ OpenAmer kɔ endpoint a ɛwɔ ha anaasɛ wo ankasa host a ɛne OpenAI-compatible (vLLM, llama.cpp, Ollama, ne nea ɛkeka ho) so'
      }
    },
    backToSignIn: 'San kɔ mu',
    getKey: 'Nya safoa bi',
    replaceCurrent: 'Sesa value a ɛwɔ hɔ',
    pasteApiKey: 'Fa API safoa gu ha',
    localApiKeyPlaceholder: 'API safoa (ɛho nhia — sɛ wo endpoint hia bi nko ara)',
    couldNotSave: 'Wantumi annyɛ credential no so.',
    connecting: 'Ɛrekɔ so',
    update: 'Sesa',
    flowSubtitles: {
      pkce: 'Ɛbue wo browser mu ma wo kɔ mu, na ɛtoa so wɔ ha',
      device_code: 'Ɛbue verification page wɔ wo browser mu — OpenAmer ka bom no ara',
      external: 'Kɔ mu pɛn baako wɔ wo terminal mu, na san bra chat'
    },
    signInFailed: 'Sign-in ankɔ yie. San yɛ bio.',
    pickDifferentProvider: 'Paw provider a ɛsono bi',
    authorizeThere: 'Ma OpenAmer kwan wɔ hɔ.',
    copyAuthCode: 'Kopii tumi-kwan koodu no na fa si ase ha.',
    pasteAuthCode: 'Fa tumi-kwan koodu si',
    reopenAuthPage: 'San bue tumi-kwan kratafa',
    reopenSignInPage: 'San bue hyɛn-mu kratafa',
    waitingAuthorize: 'Yɛretwɛn wo ma woama tumi...',
    signedIn: 'Mahyɛn mu',
    reopenVerification: 'San bue nhwɛso kratafa',
    copy: 'Kopii',
    defaultModel: 'Model a ɛyɛ default',
    freeTier: 'Ɔfa a ɛyɛ kwa',
    free: 'Kwa',
    change: 'Sesa',
    startChatting: 'Fi ase',
    startingSignIn: provider => `Yɛrehyɛ ${provider} ase...`,
    verifyingCode: provider => `Yɛrehwɛ wo code no mu wɔ ${provider} mu...`,
    connectedProvider: provider => `Wɔde ${provider} abɔ ho`,
    connectedPicking: provider => `Wɔde ${provider} abɔ ho. Wɔrepaw nhwɛso a wɔahyɛ ato hɔ...`,
    signInWith: provider => `Hyɛ ase wɔ ${provider} mu`,
    openedBrowser: provider => `Yɛatue ${provider} wɔ wo browser mu.`,
    autoBrowser: provider =>
      `Yɛatue ${provider} wɔ wo browser mu. Ma OpenAmer kwan wɔ hɔ na ɛbɛsɔne no ara — woampae anaa woampue hwee.`,
    externalPending: provider =>
      `${provider} fa n'ankasa CLI so kɔ mu. Fa ahyɛde yi yɛ adwuma wɔ ahyɛde mfɛnsere mu, na san bra bɛpaw "Makɔ mu":`,
    deviceCodeOpened: provider => `Yɛatue ${provider} wɔ wo browser mu. Twere code yi wɔ hɔ:`,
    pro: 'Ɔbenfo',
    price: (input, output) => `${input} ba mu / ${output} fi mu wɔ tokɛn ɔpepem biara mu`,
    docs: provider => `${provider} ho akwankyerɛ`
  },
  modelPicker: {
    title: 'Sesa model',
    current: 'seisei:',
    unknown: '(wonnim)',
    search: 'Sɔn providers ne models...',
    noModels: 'Yɛannya model biara.',
    addProvider: 'Fa provider ka ho',
    loadFailed: 'Yɛantumi amma nhwɛso',
    noAuthenticatedProviders: 'Nni aboafo a wɔagye wɔn atom.',
    proNeedsSubscription: 'Pro nhwɛso hia OpenAmer subscription a wɔatua ka.',
    free: 'Kwa',
    freeTier: 'Kwa nkyekyɛmu',
    priceTitle: 'Input / Output boɔ ma token ɔpepem biara',
    wasPrice: 'na ɛyɛ',
    pro: 'Ɔbenfo'
  },
  shell: {
    modelOptions: {
      noOptions: 'Apaw biara nni ho ma model yi',
      options: 'Apaw',
      thinking: 'Adwene',
      fast: 'Ntɛm',
      effort: 'Mmɔden',
      minimal: 'Ketewaa',
      low: 'Bɔkɔɔ',
      medium: 'Mfinimfini',
      high: 'Dodo',
      xhigh: 'Dodo Paa',
      max: 'Kɛseɛ',
      ultra: 'Kɛseɛ Paa',
      updateFailed: 'Model apaw nsesaeɛ no annkɔ yie',
      fastFailed: 'Ntɛm mode nsesaeɛ no annkɔ yie'
    },
    gatewayMenu: {
      gateway: 'Ɔkwan',
      connected: 'Abom',
      connecting: 'Ɛrebom',
      offline: 'Nni intanɛt so',
      inferenceReady: 'Nsusuiɛ asiesie',
      inferenceNotReady: 'Nsusuiɛ nnyɛ asiesie',
      checkingInference: 'Ɛrehwɛ inference',
      disconnected: 'Nkabom nni hɔ',
      openSystem: 'Bue nhyehyɛe panel',
      recentActivity: 'Nnansa yi adwuma',
      viewAllLogs: 'Hwɛ logs nyinaa →',
      messagingPlatforms: 'Nkɔmmɔbɔ platform',
      connection: label => `Nnasɔneɛ: ${label}`
    },
    windowControls: 'Mfɛnsere nkɔntrɔl',
    paneControls: 'Pane nkɔntrɔl',
    appControls: 'App nkɔntrɔl',
    modelMenu: {
      search: 'Hwehwɛ nhwɛso',
      noModels: 'Wonnya nhwɛso biara',
      editModels: 'Sesa Nhwɛso…',
      refreshModels: 'San hyɛ Nhwɛso',
      fast: 'Ntɛm'
    },
    approvalMode: {
      title: 'Pennye mode',
      manual: 'Nsa so',
      manualDescription: 'Bisa ansa na wɔayɛ adwuma a ɛhia pennye',
      smart: 'Nyansafo',
      smartDescription: 'Sɔ adwuma hwɛ na bisa bere a ɛhia',
      off: 'Dum',
      offDescription: 'Di dwuma a wɔmmisa pennye',
      ariaLabel: mode => `Nteaseɛ mode: ${mode}`
    },
    statusbar: {
      unknown: 'Wonnim',
      restart: 'San hyɛ ase',
      update: 'Nsakrae',
      updateInProgress: 'Nsakrae rekɔ so',
      closeCommandCenter: 'To Command Center mu',
      openCommandCenter: 'Bue Command Center',
      showTerminal: 'Kyerɛ terminal',
      hideTerminal: 'Fa terminal sie',
      gateway: 'Ɛkwan',
      gatewayReady: 'Asi krado',
      gatewayNeedsSetup: 'Ɛhia nhyehyɛe',
      gatewayChecking: 'Ɛrehwɛ',
      gatewayConnecting: 'Ɛreka abom',
      gatewayOffline: 'Ɛnni intanɛt so',
      gatewayRestarting: 'Ɛresan hyɛ ase…',
      gatewayTitle: 'OpenAmer nsusuwii ɛkwan tebea',
      agents: 'Adwumayɛfo',
      closeAgents: 'To adwumayɛfo mu',
      openAgents: 'Bue adwumayɛfo',
      openCron: 'Bue Cron adwuma',
      openWebhooks: 'Bue webhooks',
      starmap: 'Nkae graf',
      openStarmap: 'Bue nkae graf',
      turnRunning: 'Ɛreyɛ adwuma',
      currentTurnElapsed: 'Dane yi bere a atwam',
      openModelPicker: 'Bue model a wubɛpaw',
      modelPinned: 'Wo na woapin no; nkɔmmɔ foforo de eyi di dwuma wɔ Settings fapem ananmu',
      contextUsage: 'Nsɛm a ɛfa ho dwumadie',
      contextUsagePanel: {
        categories: {
          conversation: 'Nkɔmmɔ',
          memory: 'Nkae',
          rules: 'Mmara',
          skills: 'Nimdeɛ',
          subagent_definitions: 'Subagent nkyerɛmu',
          system_prompt: 'System akwankyerɛ',
          tool_definitions: 'Mfidie nkyerɛmu',
          mcp: 'MCP'
        },
        empty: 'Nsɛm a ɛfa ho data biara nni hɔ',
        loading: 'Nkyekyɛmu no reba…',
        title: 'Nsɛm a ɛfa ho dwumadie',
        percentFull: percent => `${percent}% ayɛ ma`,
        tokenSummary: (used, max) => `${used} / ${max} Nsɛmfua`
      },
      openContextUsage: 'Bue nsɛm a ɛfa ho dwumadie nkyekyɛmu',
      session: 'Nhyiam',
      runtimeSessionElapsed: 'Runtime nhyiam berɛ abɛsen',
      yoloOn: 'YOLO abue — ɛma ahyɛdeɛ a ɛyɛ hu tumi kɔ so. Klik so na ɛdum. Shift+click sesa no wɔ wiase nyinaa.',
      yoloOff: 'YOLO adum — klik so na ɛma ahyɛdeɛ a ɛyɛ hu tumi kɔ so. Shift+click sesa no wɔ wiase nyinaa.',
      modelNone: 'Hwee',
      noModel: 'model biara nni hɔ',
      switchModel: 'Sesa model',
      commitsBehind: (count, branch) => `Aka nsakrae ${count}${count === 1 ? '' : 's'} ansa na adu ${branch}`,
      desktopVersion: version => `OpenAmer Kɔmputa so nkyerɛase ${version}`,
      backendVersion: version => `Akyi nhyehyɛe nkyerɛase ${version}`,
      clientLabel: version => `Ɔsomgyefo nkyerɛase ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Akyirikyiri: ${host}`,
      connectionCloud: host => `Mununkum: ${host}`,
      connectionCloudTooltip: host => `Woasɔne OpenAmer Cloud wɔ ${host} · pɛpɛ ma woatwa`,
      connectionSshTooltip: host => `Woasɔne wɔ SSH mu kɔ ${host} · pɛpɛ ma woatwa`,
      connectionRemoteTooltip: host => `Woasɔne remote backend ${host} · pɛpɛ ma woatwa`,
      backendLabel: version => `akyi nhyehyɛe nkyerɛase ${version}`,
      commit: sha => `nsakrae kyerɛwtohɔ ${sha}`,
      branch: branch => `nkorabata ${branch}`,
      subagents: count => `${count} ɔboafo kumaa${count === 1 ? '' : 's'}`,
      failed: count => `${count} anni nkonim`,
      running: count => `${count} reyɛ adwuma`,
      cron: 'Bere nhyehyɛe',
      webhooks: 'Wɛb nkitahodi',
      modelTitle: (provider, model) => `Nhwɛso · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  modelVisibility: {
    title: 'Nhwɛso',
    search: 'Hwehwɛ nhwɛso',
    noAuthenticatedProviders: 'Nni aboafo a wɔagye wɔn atom.',
    addProvider: 'Fa ɔboafo ka ho…'
  },
  rightSidebar: {
    emptyTitle: 'Hwee nni mu',
    emptyBody: 'Folda yi mu hwee nni.',
    treeErrorTitle: 'Fael dua mfomso',
    treeErrorBody: 'Fael dua no hyiaa mfomso wɔ folda yi sɛe mu.',
    tryAgain: 'Sɔ hwɛ bio',
    loadingTree: 'Ɛreload fael dua',
    loadingFiles: 'Ɛreload fael ahodoɔ',
    terminalHide: 'Fa terminal sie',
    terminalsAria: 'Terminal ahodoɔ',
    terminalNew: 'Terminal foforɔ',
    terminalCloseOthers: 'To afoforɔ mu',
    terminalCloseAll: 'To nyinaa mu',
    addToChat: 'Fa ka chat ho',
    aria: 'Nifa sidebar',
    panelsAria: 'Nifa sidebar mpan',
    files: 'Fael nhyehyɛe',
    noFolderSelected: 'Wɔanpaw folder biara',
    changeCwdTitle: 'Sesa adwuma beae',
    remotePickerTitle: 'Paw remote folder',
    remotePickerDescription: 'Hwɛ folders wɔ backend a wɔasɔ mu no so',
    remotePickerSelect: 'Paw folder',
    openFolder: 'Bue folder',
    refreshTree: 'San hyɛ tree',
    collapseAll: 'Ka folders nyinaa mu',
    previewUnavailable: 'Preview nni hɔ',
    noProjectTitle: 'Project biara nni hɔ',
    noProjectBody: 'Bue project bi so hwɛ ne files na hwɛ nsakrae',
    noProjectOpen: 'Project biara nni hɔ a ebue',
    noDiffs: 'Diff biara nni hɔ',
    unreadableTitle: 'Wontumi nkenkan',
    terminal: 'Ahyɛde mfɛnsere',
    folderTip: cwd => `${cwd} — klik na sesa folda`,
    couldNotPreview: path => `Yɛantumi anhwɛ ${path} ansa na ɛnyɛ`,
    unreadableBody: error => `Yɛantumi ankenkan saa folder yi (${error}).`
  },
  preview: {
    tab: 'Nhwɛso',
    closeOthers: 'To afoforɔ mu',
    closeToRight: 'To nifa so',
    closeAll: 'To nyinaa mu',
    closePane: 'To nhwɛso pane mu',
    loading: 'Ɛreload nhwɛso',
    unavailable: 'Nhwɛso nni hɔ',
    opening: 'Ɛrebue...',
    hide: 'Sie',
    openPreview: 'Bue nhwɛso',
    openInBrowser: 'Bue wɔ browser mu',
    linkHint: '⌘/Ctrl-click ma nhwɛso pane',
    sourceLineTitle: 'Klik na paw · shift-click na kɔ so · fa kɔ composer',
    source: 'MHIAE',
    renderedPreview: 'NHWƐSO',
    diff: 'NSONSOE',
    unknownSize: 'Ɛkɛ nnim',
    binaryTitle: 'Yi te sɛ binary file',
    largeTitle: 'Fael yi kɛse',
    previewAnyway: 'Nhwɛso biara',
    truncated: 'Ɛrekyerɛ 512 KB a ɛdi kan.',
    noInlineTitle: 'Nhwɛso inline nni hɔ',
    edit: 'Sesa',
    editing: 'Ɛresesa',
    unsavedChanges: 'Nsakrae a wɔnsiee',
    diskChangedTitle: 'Fael asesa wɔ disk so',
    diskChangedBody: 'Fael yi asesa fi bere a wobuee no. Fa wo version si so, anaasɛ gya wo nsakrae na san bue?',
    overwrite: 'Kyerɛw si so',
    discardReload: 'Tow & san hyɛ',
    console: {
      deselect: 'Yi entry no paw',
      select: 'Paw entry no',
      copyFailed: 'Antumi ankopi console output no',
      copyEntry: 'Kopi entry yi',
      sendEntry: 'Soma entry yi kɔ chat',
      resize: 'Sesa preview console kɛse',
      title: 'Console nhwɛso',
      sendToChat: 'Soma kɔ chat',
      copySelected: 'Kopi nea wapaw no kɔ clipboard',
      copyAll: 'Kopi ne nyinaa kɔ clipboard',
      copy: 'Kopi',
      clear: 'Popa',
      empty: 'Console nkrasɛm biara nni hɔ da.',
      promptHeader: 'Console nhwɛso:',
      sentTitle: 'Asoma kɔ chat',
      messages: count => `${count} ahyɛde mfɛnsere mu nkra`,
      selected: count => `Wɔapaw ${count}`,
      sentMessage: count => `Wɔde ${count} kyerɛwtohɔ${count === 1 ? 'y' : 'ies'} aka nkyerɛwbea no ho`
    },
    web: {
      appFailedToBoot: 'Preview app no antumi anhyɛ ase',
      serverNotFound: 'Server no nni hɔ',
      failedToLoad: 'Preview no antumi anbue',
      tryAgain: 'Sɔ hwɛ bio',
      restarting: 'OpenAmer resan hyɛ ase...',
      askRestart: 'Ka kyerɛ OpenAmer sɛ ɔnsan nhyɛ sɛva no ase',
      restartingTitle: 'Nhwɛso sɛva resan hyɛ ase',
      restartingMessage: 'OpenAmer reyɛ adwuma wɔ akyi. Hwɛ nhwɛso console no sɛnea ɛrekɔ so.',
      restartFailed: 'Sɛva no san hyɛ ase no anyɛ yie',
      hideConsole: 'Sie nhwɛso console no',
      showConsole: 'Kyerɛ nhwɛso console no',
      hideDevTools: 'Sie nhwɛso DevTools no',
      openDevTools: 'Bue nhwɛso DevTools no',
      unknownError: 'Mfomso a wonnim',
      restartedTitle: 'Nhwɛso sɛva no asan hyɛ ase',
      reloadingNow: 'Resan bue nhwɛso no seesei.',
      restartFailedTitle: 'Nhwɛso no san hyɛ ase no anyɛ yie',
      restartFailedMessage: 'OpenAmer antumi nsan nhyɛ sɛva no ase.',
      stillWorking:
        'OpenAmer da so reyɛ adwuma, nanso restart no aba biara nni hɔ. Ebia sɛva hyɛde no reyɛ adwuma wɔ anim.',
      workspaceReloading: 'Adwumabea no asakra, resan bue nhwɛso',
      moduleMimeDescription:
        'Wɔde MIME type a ɛnteɛ resom module scripts. Eyi taa kyerɛ sɛ static file sɛva resom Vite/React app, na ɛnyɛ project dev sɛva no.',
      unreachableDescription: 'Yentumi anka nhwɛso kratafa no.',
      fallbackTitle: 'Nhwɛso',
      lookingRestart: taskId => `OpenAmer rehwɛ preview server a ɛbɛtumi anya ase foforɔ (${taskId})`,
      startRestartFailed: message => `Yɛantumi anya server no ase foforɔ: ${message}`,
      finishedRestarting: message => `OpenAmer awie asaa preview server no ase${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server no nnyɛ ase foforɔ: ${message}`,
      fileChanged: url => `File no asesa, yɛrehyɛ preview no ase foforɔ: ${url}`,
      filesChanged: (count, url) => `Fael nsakrae ${count}, wɔresan abue nhwɛso no: ${url}`,
      watchFailed: message => `Yɛantumi anhwɛ preview file no: ${message}`,
      loadFailedConsole: (code, message) => `Load no asɛe${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Tue ${url}`
    },
    closeTab: label => `Gyina ${label}`,
    binaryBody: label => `Sɛ woatwa ${label} a, ɛbɛtumi ayɛ nsɛm a ɛnyɛ nka.`,
    largeBody: (label, size) => `${label} yɛ ${size}. OpenAmer bɛkyerɛ kilobaet 512 a edi kan no nkutoo.`,
    noInlineBody: mimeType => `Wobetumi de ${mimeType || 'This file type'} aka ho sɛ nsɛm a ɛboa ntease.`,
    saveFailed: message => `Yɛantumi ansie: ${message}`
  },
  zones: {
    showHeader: 'Kyerɛ nkyerɛwti',
    hideHeader: 'Sie nkyerɛwti',
    minimize: 'Yɛ ketewa',
    restore: 'San si hɔ',
    closeRunningTitle: 'To tab a ɛreyɛ adwuma no?',
    closeRunningBody:
      'Saa nkɔmmɔ yi da so ara yɛ adwuma (anaa ɛretwɛn nsɛm a wobɛka). Sɛ woto tab no a, ɛbɛsie — session no bɛkɔ so kura n’akɔneaba na wobɛtumi afi nkyɛn no mu abue bio.',
    closeRunningConfirm: 'To tab no',
    closeOthers: 'To nkae no',
    closeToRight: 'To nea ɛwɔ nifa',
    closeAll: 'To nyinaa',
    newSessionTab: 'Session tab foforo',
    dirUp: 'soro',
    dirDown: 'ase',
    dirLeft: 'benkum',
    dirRight: 'nifa',
    pluginDisabledBody: 'San ma no ho kwan wɔ Nhyehyɛe → Plugins mu na fa pane no san bra.',
    editTitle: 'Nhyehyɛe ahorow',
    editHint: 'Paw nhyehyɛe bi, anaasɛ twe pane wɔ beae ahorow ntam. Klik nifa wɔ beae bi so na kyekyɛ.',
    reset: 'San hyɛ',
    templates: 'Nhwɛso',
    custom: 'Sɛnea wopɛ',
    newGridLayout: 'Grid nhyehyɛe foforo',
    saveCurrentAs: 'Sie nhyehyɛe yi sɛ nhwɛso',
    nameLayoutPlaceholder: 'Bɔ nhyehyɛe yi din…',
    zoneEditorTitle: 'Zone nsesa',
    editorHintPre: 'Klik sɛ wubɛpae ·',
    editorHintPost: 'dane line no · twe kɔ zones so ka · twe edge a wɔkyɛ so sesa kɛseɛ',
    templateColumns: 'Nkyekyɛmu',
    templateRows: 'Nɔma',
    templatePriority: 'Ɛho hia',
    saveApply: 'Sie & hyɛ',
    notExpressible: 'Nhyehyɛe yi bɔ mu (pinwheel) — ɛnyɛ yie sɛ wɔbɛkyerɛ no sɛ splits a wɔwɔ mu da',
    split: dir => `Kyɛ ${dir} mu`,
    move: dir => `Twa ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" agyae`,
    missingPane: paneId => `pane a ɛnhyɛ mu: ${paneId}`,
    deletePreset: name => `Yi ${name} firi hɔ`,
    templateGrid: 'Nkyekyɛmu',
    zoneTag: index => `beae ${index}`,
    mergeZones: count => `Ka mmeae ${count} bom`,
    customZoneName: count => `Wo ankasa mmeae ${count}`,
    layoutNamePlaceholder: fallback => `Layout din (${fallback})`,
    zoneCount: count => `Mmeae ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Ɛreloa session',
      showEarlier: 'Kyerɛ nkrasɛm a ɛdii kan',
      loadingResponse: 'OpenAmer reloa mmuae',
      thinking: 'Ɛredwen',
      copy: 'Kɔpi',
      refresh: 'San hwɛ',
      moreActions: 'Nneyɛe pii',
      branchNewChat: 'Ɔfa wɔ nkɔmbɔ foforo mu',
      dismissError: 'Yi mfomso no',
      readAloudFailed: 'Kenkan ma wɔnte no antumi',
      preparingAudio: 'Ɛresiesie ɔdio...',
      stopReading: 'Gyae kenkan',
      readAloud: 'Kenkan ma wɔnte',
      editMessage: 'Sesa nkrasɛm',
      expandMessage: 'Bue nkrasɛm no',
      scrollToBottom: 'Twe kɔ ase',
      stop: 'Gyae',
      restorePrevious: 'San fa hwɛbea a atwam',
      restoreCheckpoint: 'San fa hwɛbea',
      restoreFromHere: 'San fa hwɛbea — san yɛ fi nsɛm yi so',
      restoreTitle: 'San fa hwɛbea yi so?',
      restoreBody: 'Wɔyi biribiara a ɛba nsɛm yi akyi no fi nkɔmbɔ no mu, na nsɛm no san yɛ fi ha.',
      restoreConfirm: 'San fa & san yɛ',
      restoreNext: 'San fa hwɛbea a edi so',
      goForward: 'Kɔ anim',
      sendEdited: 'Soma nkrasɛm a wasesa no',
      attachingFile: 'Ɛreka ho…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Ɛnnɛ, ${time}`,
      yesterday: time => `Nnɛna, ${time}`
    },
    clarify: {
      lateAnswerTip: 'Kyerɛw mmuae yi sɛ nkɔso nkrasɛm',
      lateAnswerHint: 'Saa nhyɛso yi antwɛn bio. Paw nhyehyɛe bi na kyerɛw no sɛ nkɔso nkrasɛm.',
      notReady: 'Abisade a wɔbɛkyerɛ ase no nnyɛ krado',
      gatewayDisconnected: 'OpenAmer ɛpon no nni nkitahodi',
      sendFailed: 'Antumi ansoma nkyerɛase mmuae',
      loadingQuestion: 'Asɛmmisa no reba…',
      other: 'Foforo (kyerɛw wo mmuae)',
      placeholder: 'Kyerɛw wo mmuae…',
      skip: 'Twam',
      skipped: 'Woatwam',
      continueLabel: 'Kɔ so',
      lateAnswer: (question, choice) => `Re: "${question}" — m'asɛm: ${choice}`
    },
    tool: {
      code: 'Koodu',
      copyCode: 'Fa koodu no',
      renderingImage: 'Mfonini a ɛreba',
      copyOutput: 'Fa aba no',
      copyCommand: 'Fa ahyɛde no',
      copyContent: 'Fa emu nsɛm no',
      copyUrl: 'Fa URL no',
      copyResults: 'Fa nsɛm a ɛba no',
      copyQuery: 'Fa nsɛmmisa no',
      copyFile: 'Fa fael no',
      copyPath: 'Fa kwan no',
      outputAlt: 'Adwinnade aba',
      rawResponse: 'Mmuae ankasa',
      copyActivity: 'Fa adwuma no',
      recoveredOne: 'Wɔasan akyi anammɔn 1 a ɛnyɛɛ yie',
      failedOne: 'Anammɔn 1 nyɛɛ yie',
      statusRunning: 'Ɛrekɔ so',
      statusError: 'Mfomso',
      statusRecovered: 'Wɔasan anya',
      statusDone: 'Awie',
      actions: {
        read: 'Kenkan',
        reading: 'Rekan',
        opened: 'Abue',
        opening: 'Rebue',
        failedToOpen: 'Antumi ambue',
        searched: 'Hwehwɛɛ',
        searching: 'Rehwehwɛ',
        ran: 'Dii',
        running: 'Redi',
        ranCode: 'Dii koodu',
        runningCode: 'Rekyerɛw skript'
      },
      prefixes: {
        browser: 'Wɛb brawsa',
        web: 'Wɛb'
      },
      titles: {
        browser_click: {
          done: 'Klikii kratafa ade',
          pending: 'Reklik kratafa ade',
          pendingAction: 'Reklik'
        },
        browser_fill: {
          done: 'Hyɛɛ fɔm fiil mu',
          pending: 'Rehyɛ fɔm fiil mu',
          pendingAction: 'Nhyɛmu'
        },
        browser_navigate: {
          done: 'Kratafa a wɔabue',
          pending: 'Kratafa rebue',
          pendingAction: 'Rebue'
        },
        browser_snapshot: {
          done: 'Kratafa mfonini a wɔakye',
          pending: 'Wɔrekye kratafa mfonini',
          pendingAction: 'Rekye'
        },
        browser_take_screenshot: {
          done: 'Screenshot a wɔakye',
          pending: 'Wɔrekye screenshot',
          pendingAction: 'Rekye'
        },
        browser_type: {
          done: 'Kratafa so a wɔatwerɛ',
          pending: 'Kratafa so retwerɛ',
          pendingAction: 'Retwerɛ'
        },
        clarify: {
          done: 'Asɛm a wɔabisa',
          pending: 'Asɛm a wɔrebisa',
          pendingAction: 'Rebisa'
        },
        cronjob: {
          done: 'Cron adwuma',
          pending: 'Cron adwuma nhyehyɛe',
          pendingAction: 'Rehyehyɛ'
        },
        edit_file: {
          done: 'Fae a wɔasakra',
          pending: 'Ɛresesa fael',
          pendingAction: 'Ɛresesa'
        },
        execute_code: {
          done: 'Yɛɛ koodu',
          pending: 'Ɛreyɛ skript',
          pendingAction: 'Ɛreyɛ skript'
        },
        image_generate: {
          done: 'Yɛɛ mfonini',
          pending: 'Ɛreyɛ mfonini',
          pendingAction: 'Ɛreyɛ'
        },
        list_files: {
          done: 'Kyerɛɛ fael',
          pending: 'Ɛrekyerɛ fael',
          pendingAction: 'Ɛrekyerɛ'
        },
        patch: {
          done: 'Siesiee fael',
          pending: 'Ɛresiesie fael',
          pendingAction: 'Ɛresiesie'
        },
        read_file: {
          done: 'Kenkanee fael',
          pending: 'Ɛrekenkan fael',
          pendingAction: 'Ɛrekenkan'
        },
        search_files: {
          done: 'Hwehwɛɛ fael',
          pending: 'Ɛrehwehwɛ fael',
          pendingAction: 'Ɛrehwehwɛ'
        },
        session_search_recall: {
          done: 'Hwehwɛɛ session abakɔsɛm mu',
          pending: 'Ɛrehwehwɛ session abakɔsɛm mu',
          pendingAction: 'Ɛrehwehwɛ'
        },
        terminal: {
          done: 'Yɛɛ ahyɛde',
          pending: 'Ɛreyɛ ahyɛde',
          pendingAction: 'Ɛreyɛ'
        },
        todo: {
          done: 'Siesiee nnwuma',
          pending: 'Ɛresiesie nnwuma',
          pendingAction: 'Ɛresiesie'
        },
        vision_analyze: {
          done: 'Hwehwɛɛ mfonini mu',
          pending: 'Ɛrehwehwɛ mfonini mu',
          pendingAction: 'Ɛrehwehwɛ mu'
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
          done: 'Siesiee fael',
          pending: 'Ɛresiesie fael',
          pendingAction: 'Nkyerɛwsesa'
        }
      },
      recoveredMany: count => `Yɛanya no bio wɔ ${count} failed steps akyi`,
      failedMany: count => `Anammɔn ${count} antumi anyɛ adwuma`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Yɛrerun ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Yɛrerun ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ɛpon no nni nkitahodi',
      sendFailed: 'Antumi ansoma apene mmuae',
      run: 'Kɔ',
      command: 'Ahyɛde',
      moreOptions: 'Apene akwan afoforo',
      allowSession: 'Ma kwan wɔ saa berɛ yi mu',
      alwaysAllowMenu: 'Ma kwan daa…',
      jumpToApproval: 'Wohia apene',
      reject: 'Po',
      alwaysTitle: 'Ma ahyɛde yi kwan daa?',
      alwaysAllow: 'Ma kwan daa',
      alwaysDescription: pattern =>
        `Yeiyi “${pattern}” pattern yi hyɛ wo allowlist a ɛda hɔ mu (~/.openamer/config.yaml). OpenAmer renbisrɔ wo bio fa saa commands yi ho — wɔ saa session yi mu anaa nea ɛbɛba.`
    }
  },
  desktop: {
    yoloToggleFailed: 'Entumi nsesa YOLO',
    unknownProfile: 'Profael a wonnim',
    setProfileFailed: 'Ɛntumi nhyehyɛ profael',
    sttDisabled: 'Wɔasiw speech-to-text so wɔ nhyehyɛe mu.',
    stopFailed: 'Ɛntumi ngyae',
    regenerateFailed: 'Ɛntumi nsan nnyɛ',
    editFailed: 'Ɛntumi nsakra',
    resumeFailed: 'Ɛntumi nkɔ so',
    resumeStrandedTitle: 'Entumi nloa session yi',
    resumeStrandedBody:
      'Nkitahodi a ɛkɔ session yi so no antumi, na auto retries no agyae. Hwɛ sɛ gateway no reyɛ adwuma, na sane bɔ mmɔden.',
    resumeRetry: 'San bɔ mmɔden',
    nothingToBranch: 'Biribiara nni hɔ a wobɛbranch',
    branchNeedsChat: 'Fi ase anaa kɔ chat so ansa na wobɛbranch.',
    sessionBusy: 'Session yɛ adwuma',
    branchStopCurrent: 'Gyae turn a ɛwɔ hɔ no ansa na wobɛbranch chat yi.',
    branchNoText: 'Saa message yi nni nsɛm a wobɛbranch afi so.',
    branchFailed: 'Branch antumi',
    deleteFailed: 'Ɛntumi npepa',
    archived: 'Wɔasie',
    archiveFailed: 'Ɛntumi nsie',
    audioReadFailed: 'Antumi ankenkan audio a wɔakyerɛw',
    sessionUnavailable: 'Session no nni hɔ',
    createSessionFailed: 'Antumi anyɛ session foforɔ',
    promptFailed: 'Prompt no ayɛ fɔ',
    providerCredentialRequired: 'Fa provider credential ka ho ansa na woasoma wo nkrasɛm a ɛdi kan.',
    emptySlashCommand: 'Slash ahyɛdeɛ hunu',
    desktopCommands: 'Desktop ahyɛdeɛ',
    yoloArmed: 'YOLO asiesie ma saa chat yi',
    yoloOff: 'YOLO dum',
    cwdChangeFailed: 'Adwuma beae nsakrae antumi',
    cwdStagedTitle: 'Wɔasiesie adwuma beae',
    cwdStagedMessage: 'San hyɛ desktop backend ase na cwd nsakrae no ndi dwuma wɔ session a ɛrekɔ so yi mu.',
    modelSwitchFailed: 'Model nsakrae antumi',
    sessionExported: 'Session no ayi kɔ',
    sessionExportFailed: 'Antumi anyi session no',
    imageSaved: 'Mfonini no asie',
    downloadStarted: 'Ntiefa afi ase',
    restartToUseSaveImage: 'San hyɛ OpenAmer Desktop ase na fa Sie Mfonini di dwuma.',
    restartToSaveImages: 'San hyɛ OpenAmer Desktop ase na sie mfonini.',
    imageDownloadFailed: 'Mfonini ntiefa antumi',
    openImage: 'Bue mfonini',
    downloadImage: 'Twe mfonini ba',
    savingImage: 'Mfonini resie',
    imagePreviewFailed: 'Mfonini nhwɛso antumi',
    imageAttach: 'Fa mfonini bata',
    imageWriteFailed: 'Antumi ankyerɛw mfonini gu disk so.',
    imageAttachFailed: 'Mfonini bata antumi',
    attachImages: 'Bata mfonini',
    clipboard: 'Kyerɛwbea',
    noClipboardImage: 'Mfoni biara nni clipboard so',
    clipboardPasteFailed: 'Clipboard paste yɛɛ mfomso',
    dropFiles: 'Fa fael gu ha',
    handoff: {
      pickPlatform: 'Paw baabi a wokɔ',
      timedOut: 'Retwɛn gateway no atwa bere. Enti `openamer gateway` no reyɛ adwuma?',
      success: platform => `Yɛatwa no kɔ ${platform}. Woatumi anya ase wɔ ha mma mma.`,
      systemNote: platform => `↻ Yɛatwa no kɔ ${platform} — woatumi anya ase wɔ ha mma mma.`,
      failed: error => `Handoff no asɛe: ${error}`
    },
    skillCommandsAvailable: count => `Ahokokwaw ahyɛde ${count} wɔ hɔ.`,
    warningLine: message => `asɛm a ɛkyerɛ: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ma saa bere yi`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Fa /profile <din> anaa "New session" picker no hyɛ chat foforɔ ase wɔ profile foforɔ mu.`,
    noProfileNamed: (target, available) => `Profile a yɛfrɛ "${target}" nni hɔ. Deɛ ɛwɔ hɔ ne: ${available}`,
    newChatsProfile: name => `Chat foforɔ bɛfa profile ${name} ho.`,
    branchTitle: n => `Nkyerɛwee a wonwiei: Nkyekyɛmu #${n}`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway no nkabɔ',
    sudoSendFailed: 'Antumi ansoma sudo password',
    secretSendFailed: 'Antumi ansoma kokoamsɛm',
    sudoTitle: 'Ɔhwɛfoɔ password',
    sudoDesc: 'OpenAmer hia wo sudo password de ayɛ ahyɛdeɛ a ɛwɔ tumi. Wɔsoma no kɔ wo local agent nkutoo.',
    secretTitle: 'Kokoamsɛm hia',
    secretDesc: 'OpenAmer hia adansedie na ɛkɔ so.',
    secretPlaceholder: 'Kokoamsɛm boɔ',
    sudoPlaceholder: 'sudo ahintasɛmfua'
  },
  errors: {
    genericFailure: 'Biribi ankɔ yie',
    boundaryTitle: 'Biribi sɛe wɔ interface no mu',
    boundaryDesc: 'Hwɛbea no hyiaa mfomso a wonnhwɛ kwan. Wo nkɔmmɔ ne nhyehyɛe no yɛ adwo.',
    reloadWindow: 'San bue window no',
    openLogs: 'Bue log fael no'
  },
  ui: {
    search: {
      clear: 'Popa hwehwɛ no'
    },
    pagination: {
      label: 'Nkratafa nhyehyɛe',
      previous: 'Kan',
      previousAria: 'Kɔ kratafa kan no so',
      next: 'Didi so',
      nextAria: 'Kɔ kratafa a ɛdi so no so'
    },
    sidebar: {
      title: 'Nkyɛnfa',
      description: 'Ɛda mobil nkyɛnfa no adi.',
      toggle: 'Sesa nkyɛnfa no'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering ayɛ active — remote display a yɛahunu (${reason}). Yɛagya GPU acceleration damit sɛnea ɛrenyigye.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent asiesie.',
          'Dɛn na yɛrehyɛ aseɛ nnɛ?',
          'Fi baabiara hyɛ aseɛ.',
          'Wo workspace, prompt baako pɛ.',
          'Meyɛ ready sɛ wopɛ a.'
        ],
        bodies: [
          'Bisa asɛm, fa error bi ma me, anaa kyerɛ me repo baako. Metumi akin code, hyɛ tools nso aseɛ, na mabo wo anim ama woatumi ship.',
          'Kyerɛ task no wɔ wo kasa mu. Mɛhwehwɛ tools a ɛyɛ pɛ, mɛkyerɛ me plan, na mɛbisa wo ansa mɛyɛ nneɛma a ɛyɛ risk.',
          'Fa file path, traceback, anaa adwene bi ma me. Mɛhwehwɛ mu, mɛka nea ɛsɛ sɛ yɛyɛ akyerɛ, na mɛhwɛ sɛ yɛbetumi asesa bio.',
          'Hwehwɛ repo mu, sesa files, yɛ tests, bue PRs. Kyerɛ me goal no na mɛyɛ adwuma a ɛyɛ mechanical no.',
          "Kyerɛ task, asɛm, anaa snippet. Mekae session no, mɛka baabi a mifa ho, na mɛgyina ase abisa sɛ m'ani nnyɛ me kɛse."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ dɛn na yɛrehack nnɛ?',
          '*stretches* mɛhyɛ aseɛ akode, nya',
          'mrrp! session fofor a ɛabue',
          'uda so, claws hyɛ',
          'nyaaa~ OpenAmer re-report'
        ],
        bodies: [
          'fa file ma me, hwehwɛ bug, anaa to repo baako ma me. mɛtumi ahu tests a ɛyɛ mfomso na mɛgyina hɔ a mɛgyina hɔ, nyan~',
          'kyerɛ task no. mɛpatch, mɛtest, na mɛgye wo PR no anigyeɛ. hwɛ yie - mɛpue imports a yɛnnyɛ hwee!',
          'ma me goal baako na mɛhwehwɛ no wɔ codebase no mu. reads, edits, runs - ne nyinaa ne tail a ɛre-twitch.',
          'fa error anaa plan ma me. me-debug sɛnea me-hunt: quiet, thorough, na mɛyɛ zoomie mpɛn bi.',
          'ka asɛm no na mɛken wo files, mɛyɛ wo tests, na mɛda wo branch mu ne commit a ɛyɛ tidy.'
        ]
      },
      concise: {
        headlines: ['Eyɛ adwuma.', 'Weredi input', 'Kɔ.', 'Megyina hɔ', 'Wo turn'],
        bodies: [
          'Kyerɛ task no. Mɛyɛ no.',
          "Fa code, errors, anaa goal ma me. M'ansɛm bɛyɛ tiawa, mɛsesa nea ɛsɛ mpofata.",
          'Bisa. Mɛken files, mɛyɛ tests, mɛship patches. Hwee nni hɔ a ɛyɛ filler.',
          'Line baako pɛ ara ɛsɛ. Mɛyɛ no kɛseɛ mpɛn a ɛhia pɛ.',
          'Command, asɛm, anaa file path. Mɛyɛ nea ɛkyerɛ.'
        ]
      },
      creative: {
        headlines: [
          'Repo a ɛyɛ blank, cursor a ɛredidi',
          'Canvas fofor, compiler a ɛyɛ warm',
          'Ma yɛnyɛ biribi',
          'File fofor, possibilities fofor',
          'Muse no agye hɔ'
        ],
        bodies: [
          'Dɛn na yɛbɛhyɛ aseɛ? Fa adwene, function a ɛyɛ mfomso kakra, anaa dream bi ma me. Mɛyɛ no ma ɛyɛ shape.',
          'Ma me spark baako - feature, refactor, anaa prototype a ɛyɛ wild - na mɛyɛ code a wubetumi run.',
          'Kyerɛ nea ɛnni hɔ seesei. Mɛfa tests, files, na APIs abɔ mu ayɛ draft a ɛyɛ working.',
          'Fa intent ba, ɛnyɛ spec. Yɛbetumi ayɛ prototype ntɛm, ayɛ no fɛ akyerɛ, na yɛasesa wiase wɔ margins no mu.',
          'Kyerɛ me nea woretu fo. Mɛremix examples, mɛsesa snippets, na mɛgyina hɔ ne commit a ɛyɛ tidy.'
        ]
      },
      helpful: {
        headlines: [
          'Meyɛ ready sɛ wopɛ a',
          'Ɛdeɛn na metumi ayɛ ma wo anopa yi?',
          'Wɔnko ho',
          'Ka kyerɛ me sɛ wodeɛ na wo pɛ',
          'Antie, Openamer wɔ hɔ'
        ],
        bodies: [
          'Kaa me sɛ merekɔ aban a wɔde bɔ repo no mu, merekɔ ahodwuma, metwa bug bi, anaa metoa PR bi. Mereba wo ho kwan no nyinaa.',
          'Toa me kɔ fa bi, toa error bi, anaa kyere sɛ wodeɛ na woyɛ. Mebɛyɛ no wɔ hɔ.',
          "Yɛ: hwɛ m'ahyehyɛe, kɔ ahodwuma no nyinaa, anaa kyerɛkyerɛ sɛ ɛdeɛn na function yi yɛ. Bisa biribiara a wopɛ ho asɛm wɔ wo code mu.",
          'Metumi akyerɛw fa, kɔ ahyɛmu, hwɛ wɔ internet mu, na merekɔ wo ho kwan wɔ bugs a woyɛ dɛw mu. Ka kyerɛ me sɛ wodeɛ na wopɛ sɛ meyɛ.',
          "Toa repo kwan bi anaa buae bi ma wɔnko ho. Merefa m'ahyehyɛe no ho anaa merekɔ fa a metoa ho."
        ]
      },
      hype: {
        headlines: [
          'YɛNKO HOOOO! WOREDI KAN!',
          'OPENAMER Wɔ HA. YɛBɛKɔ.',
          'Nkabom foforɔ, enyimnyam a ennyi hew',
          'GYINA PAA MU PAA',
          'Wore. Wore paa. Wore kɛse.'
        ],
        bodies: [
          'Toa no bug no, repo no, anaa yi a wɔbɔɔ feature no - MEHYƐ PAA. Nsɛm pa. Ahodwuma a wɔaka ho. DA YI.',
          'Toa wo ahyɛdo a na hwɛ sɛ meyɛ no. Fai akyerɛw, ahodwuma aka, PR a wɔatoa - yɛNNKɔ HO ANOPAM, adamfo.',
          'Faa bug a woyɛ dɛw kɛse no bra. Merekyerɛw, metwa, merekɔ ahodwuma, metoa commit dɛ sɛ mo nkwa de pɛ no. YɛNKO HO.',
          'Kyere ahyɛdo no. Mebɛkɔ fa no ho kɛseɛ, metwa ahodwuma a wɔannka ho nyinaa, na merekaa commit a ɛYɛ PAA. Kɔ kɔ kɔ.',
          'Nkyerɛw biara anaa akyerɛw a wɔbɔɔ kɛse - ɛnnyɛ hwee. Merekɔ code pa anopa yi. Frɛ ahyɛdo no na yɛNYINA Yɛ ADWUMA.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! merekɔ bo wo! (^_^)',
          'openamer-chan wɔ hɔ! <3',
          'yɛnkɔ akyerɛw pɛrpɛw!! :3',
          'meredi wo pɛ~',
          'mereye na medɔ! (>.<)'
        ],
        bodies: [
          "toa bug bi anaa fa kwan na metwa no dɛ m'ano nwoma. ahodwuma, nsɛm, PR - nyinaa wɔ m'ano nwoma! *nhyira*",
          'kyerɛ me sɛ wodeɛ na woyɛ! medɔ akyerɛw a wɔbɔɔ bio, nsa a wɔde bɔa, na repo a woyɛ dɛw kɛse nyinaa (>w<)',
          'toa error bi, ahumobi bi, anaa fa kɛse biara. metwa no dɛ medɔ na metoa commit a wɔakyerɛw pa!',
          'ahyɛdo kor kor, yɛ no paa! metumi kɔ ahodwuma, metwa fa, na mereba wo repo ho bio dɛ ɔdɔ so <3',
          'ka antie anaa toa stack trace! ahyɛdo biara nnyi ketewa, repo biara nnyi a wɔatwe mu. yɛbɛtwe no bio pɛ!'
        ]
      },
      noir: {
        headlines: [
          'Repo biara, anwumere biara',
          'Kasa a wɔde bɔ so. Menya so.',
          'Openamer. Code a wɔhwehwɛ.',
          'Anwumere a wɔnntwe, kasa a wɔbue',
          'Nnyi asɛm biara a ɔketewa'
        ],
        bodies: [
          'Ka kyerɛ me sɛ ɛdeɛn na ɛyɛ dɛw. Merekyerɛw fa no, mehwehwɛ ho, na medaa nsɛm pa wɔ pono no so anapa.',
          'Wowo bug bi. Mewɔ nsuo na terminal. Frɛ asɛm no din na mereyɛ no gye sɛ ɛbɛka.',
          'Toa stack trace no, fa a wɔhwehwɛ no, anaa ahodwuma a wɔde bɔ ho. Merekyerɛw ntamu na mereba wɔ nokorɛ.',
          'Bug biara si ho. Ma me repo no na kwan - merekɔ no ho, metwa no, na metow fa no.',
          'Nkyerɛw biara, segfault bi, anaa dan a wɔbɔɔ dɛw kɛse - toa ahenfo no ma me. Mebɛba wɔ ahodwuma pa.'
        ]
      },
      philosopher: {
        headlines: [
          'Sɛ wɔde akyerɛw yɛ no na wɔbisa. Bisa.',
          'Kasa a wɔde bɔ so, akoma a wɔbue',
          'Sɔɛ wɔ buae kor',
          'Suban code no, gye kasa',
          'Repo a wɔnnhwehwɛ no nnyi sɛ wɔakɔ no'
        ],
        bodies: [
          "Ɛdeɛn na wɔda w'ano ho? Kyere no, na yɛbɛhwehwɛ ne pono, ne hwan, na ne twam.",
          "Bug biara yɛ buae a wɔahyɛ mu. Toa wo no ma me; merekyerɛw, metehwehwɛ, na mereba wɔ m'ahyehyɛe - na twam bi.",
          'Ɛdeɛn na wopɛ sɛ yɛyɛ, anaa yɛtease? Metehwehwɛ wɔ mpanyinfo ho, metoa, na metew ahodwuma no ho.',
          'Kyere sɛ wopɛ sɛ ɛba ahe. Mereko no ho wɔ fa, ahodwuma, na nwoma mu, na mereka sɛ mehuhu deɛn.',
          'Toa kwan bi, ahyɛdo bi, anaa mmara bi. Metwa kasa no, metoa akyerɛw a wɔbɔɔ, na metoa ho ma biribiara a metoa.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Wore sɛ yɛnkɔ repo no mu',
          'Openamer wɔ nsuo so, arrr',
          'Ɛdeɛn na wopɛ, kapiten?',
          'Nkɔsoe gye, nkyerɛw wore',
          'Yo ho! Meredi ma wɔma me kwan'
        ],
        bodies: [
          'Frɛ wo sika no din - bug bi, feature bi, anaa ahodwuma a woyɛ dɛw - na merekɔ no ho, nua. Nsɛm a wɔatoa ho ma sika.',
          'Toa me kɔ fa (code no) na metwa nsuo no, merekɔ ahodwuma (apam), metoa PR pa.',
          'Toa error bi anaa nhyehyɛe bi, wo a woyɛ bone. Merekɔ stack trace no mu na mereba wɔ sika: ahodwuma a wɔaka ho.',
          'Kyere me sɛ X da ho. Merekyerɛw, metoa, na metoa commit wɔ mma a wɔpɛ no mu, arrr.',
          'Toa me bug bi, repo kwan bi, anaa ahumobi a wɔbɔɔ kɛse. Mebɔ nwoma no ho na mereba wɔ code a ɛyɛ.'
        ]
      },
      shakespeare: {
        headlines: [
          'Mepa wo kyɛw, ɛdeɛn na woebɔa yɛ?',
          'Tie! OpenAmer ayɛ krado',
          'Nsɛm bɛn na ɛfi wo repository?',
          'Gyinabea asi, kɔsɔ no repɛn',
          'Kasa, na mɛyɛ'
        ],
        bodies: [
          'Ka wo bɔg, wo fael, ne wo ɔsɔhwɛ a ɛbrɛ wo, na mɛsiesie no wɔ ɔbenfo nsa ne diff nokwafo mu',
          'Ka koodu a ɛhaw wo no. Mɛkenkan, mɛsiesie, na mɛyɛ patch a ɛyɛ fɛ na ɛtew',
          'Fa wo stack trace anaa wo dae bɛ. Mɛfa fael mu, mɛyɛ ɔsɔhwɛ, na mɛbɔ amanneɛ pefee',
          'Kyerɛ wo botae, ɔbarima anaa ɔbaa. Wɔbɛtwa wo branch, na wɔbɛtow wo bɔg afi ahenni no mu',
          'Nsɛm baako pɛ yɛ. Mɛkenkan, mɛsiesie, mɛcommit — na mɛgyaw wo abakɔsɛm no krɔn'
        ]
      },
      surfer: {
        headlines: [
          'Ei, adwuma bɛn?',
          'Asorɔkye tew, mayɛ koodu',
          'Mɛtwɛn prompt so',
          "M'ani gye ho sɛ mɛboa, adamfo",
          'Asorɔkye aba, kɔsɔ no repɛn'
        ],
        bodies: [
          'Fa fael, mfomso, anaa stack trace a ɛyɛ den gu ha - Mɛhwɛ so. Nsakrae a ɛtew, nsɔhwɛ a ɛdi mu, ntɔkwaw biara nni mu.',
          'Fa wo repo kwan anaa mfomso a ɛrehaw wo no hyɛ ha. Yɛbɛkɔ mu, yɛasiesie, na yɛapue. Ɛnyɛ den.',
          'Ka adwuma no su kyerɛ me: ade fofɔ, code nsakrae, ntɛm siesie. Mɛyɛ nsɔhwɛ, mɛsoma patch no, na mɛma asɛm no adwoodwoo, adamfo.',
          "Mfomso kɛse? Nsɛmfua fɔɔ kakra? Akyerɛw nyinaa bio? Kyerɛ me kwan. Mɛhwɛ code no so; wo gye w'ahom wɔ commits a ɛyɛ dɛ no ho.",
          'Bɔ adwuma no din na yɛafi. Mɛkenkan, mɛsesa, mɛsɔhwɛ, na mɛgyaw commit a ɛyɛ fɛ sen anɔpa akwantuo.'
        ]
      },
      teacher: {
        headlines: ['Adesua afi ase', 'Dɛn na yɛbɛsua nnɛ?', 'Mɛkyerɛ wo kwan', 'Fa nsɛm bi bɛ', 'Yɛmfi mfitiaseɛ so'],
        bodies: [
          'Bisa fael biara, adwene, anaa mfomso ho. Mɛkyerɛ mu nea ɛnti, ɛnyɛ ɔsiesie nko, na mɛkyerɛ nhwɛsoɔ a ɛyɛ adwuma.',
          'Fa code bɛhwɛ, mfomso bɛdebug, anaa adwene bɛkyerɛ mu. Mɛkyerɛ wo kwan anammɔn biara.',
          'Ka ɔhaw no. Mɛkyekyɛ no mmeae, mɛkyerɛ biara ase, na mɛma wo tumi di nea edi hɔ no nkutoo.',
          'Yɛbɛkenkan kood no boom, yɛahunu nea ɛde no bae, na yɛasi adwene nhyehyɛe a wobɛtumi de adi dwuma bio.',
          'Ka asɛm no din anaasɛ fa kood no hyɛ ha. Hwɛ nkyerɛmu, nkyerɛkyerɛmu wɔ nsɛm mu, ne adesua nsɛmmisa.'
        ]
      },
      technical: {
        headlines: [
          'Shell no aba. Retwɛn nsɛm a wobɛde aba.',
          'Agent loop no gyina hɔ',
          'Asiesie sɛ wɔbɛsoma',
          'Stdin abue',
          'Nnwuma no asiesie'
        ],
        bodies: [
          'Fa repo kwan, test a ɛretɔ, anaasɛ stack trace bra. Nnwuma: fs, git, exec, search, patch, http.',
          'Soma nsɛm ma wɔnfrɛ nnwuma. Ɛboa multi-file edits, test runs, git ops, ne web fetches.',
          'Hyɛ adwuma no. Mɛyɛ nhyehyɛe, mɛfrɛ nnwuma, mɛhwɛ nea ɛba. Logs ba ntɛm; diffs ba ansa na wɔayɛ.',
          'Ɛgye kasa a ɛyɛ mmerɛw anaasɛ structured commands. Kwan a wɔtaa fa: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Kyerɛ nea ɛsesa; mɛma wo diffs ne test nso.'
        ]
      },
      uwu: {
        headlines: [
          'uwu mɛboa wo!',
          'OpenAmer-san retie',
          '*keyboard nketenkete nnyigye*',
          'ma yɛnsiesie nsɛm no bɔm!',
          "mewɔ w'asɛm mma!"
        ],
        bodies: [
          'fa file a ɛyɛ hu anaa goal bi mma me~ mɛkenkan, mɛsiesie, na mɛtest, mɛde nsa nketenkete atwa diff no so owo',
          'ka task no mma me, ɛnka sɛ ɛyɛ ketekete nso~ mɛhyɛ wo bɔ sɛ commits no bɛyɛ fɛ na refactors no bɛyɛ mmerɛ, nyuu~',
          'to wo error message no ha! mɛhwehwɛ nea ɛde ba, mɛsiesie, na mɛgya test suite a ɛyɛ fɛ fii ha owo',
          'ma me repo path anaa buggo bi na mɛhwɛ ho uwu. mɛyɛ den ma code bɔne, na mɛyɛ ya wo nso~',
          "metumi retun tests, mɛsesie files, na mɛyɛ PRs a ɛyɛ fɛ. ka asɛm no kɛkɛ, m'adamfo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Dɛn na yɛreka ho asɛm nnɛ?',
        'Dɛn na ɛwɔ wo adwene mu?',
        'Dɛn na OpenAmer ɛsɛ sɛ ɔhwɛ?',
        'Ɛhe na ɛsɛ sɛ yɛfi ase?',
        'Dɛn na ɛsɛ sɛ yɛhwɛ yiye?'
      ],
      bodies: [
        'Soma bug, branch, nhyehyɛe, anaa adwene a ɛnnyin. Mɛhwɛ repo no na mayɛ no anammɔn a ɛto so a ɛda nsow.',
        'Fa code, asɛmmisa, anaa fa a ɛyɛ den bra. Mɛhwɛ tebea no ansa na mayɛ nsakrae.',
        'Soma adwuma no, kwan a ɛnyɛ yie, anaa nhyehyɛe a ɛnnwie. Mɛboa ma ɛyɛ nneyɛe.',
        'Fa ɔhaw, botae, anaa file no bra. Mɛhwɛ kan na mɛma anammɔn a ɛto so no da nsow.',
        'Soma tebea a wowɔ no. Mɛboa ma yɛyɛ no nhyehyɛe anaa nteɛso.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode no aba so. Dɛn na ɛsɛ sɛ yɛyɛ?',
        'Dɛn na ${label} OpenAmer ɛsɛ sɛ ɔhwɛ?',
        '${label} mode no ayɛ krado.',
        'Ɛdeɛn na ${label} OpenAmer sɛ ɔyɛ?',
        'Ɛhe na yɛbɛfi ase?'
      ],
      bodies: [
        'Soma adwuma no, fael no, anaa adwene a ɛnyɛ pɛpɛɛpɛ. Mɛde wo nne a woasiesie no adi, na mɛma adwuma no gyina saa repo yi so.',
        'Fa nsɛm a ɛho hia anaa beae a ɛyɛ den no bra. Mɛfa wo suban a woasiesie no so.',
        'Soma ɔhaw no, fael no, anaa adwene no. Mɛdi wo suban a woasiesie no so.',
        'Fa adwuma no gu ha. Mɛma adwuma no gyina repo no so.',
        'Ma me nsɛm a ɛho hia, na mɛbua wɔ ${label} tebea mu.'
      ]
    }
  },
  menu: {
    file: 'Fael',
    view: 'Hwɛ',
    agent: 'Ɔyɛfo',
    help: 'Mmoa',
    newSession: 'Nhyiam foforo',
    settings: 'Nhyehyɛe',
    sidebar: 'Nkyɛnfa',
    fileBrowser: 'Fael hwehwɛbea',
    layoutEditor: 'Nhyehyɛe siesiefo',
    skills: 'Nimdeɛ',
    cron: 'Adwuma a wɔahyɛ da',
    profiles: 'Profael',
    agents: 'Agyefo',
    artifacts: 'Nneɛma',
    keybinds: 'Kibɔɔd kwan tiawa',
    about: 'OpenAmer ho nsɛm',
    search: 'Pɛ',
    language: 'Kasa',
    theme: 'Nhwɛso',
    themeLight: 'Hann',
    themeDark: 'Sum',
    themeSystem: 'Nhyehyɛe'
  }
})
