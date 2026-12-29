import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ig — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ig = defineLocale({
  common: {
    apply: 'Tinye',
    back: 'Laghachi',
    save: 'Chekwaa',
    saving: 'Na-echekwa…',
    cancel: 'Kagbuo',
    change: 'Gbanwee',
    choose: 'Họrọ',
    clear: 'Kpochapụ',
    close: 'Mechie',
    collapse: 'Kpachie',
    confirm: 'Kwenye',
    connect: 'Jikọọ',
    connecting: 'Na-ejikọ',
    continue: "Gaa n'ihu",
    copied: 'Edetuola',
    copy: 'Detuo',
    copyFailed: 'Detuo dara',
    delete: 'Hichapụ',
    docs: 'Akwụkwọ',
    done: 'Emeela',
    error: 'Njehie',
    expand: 'Gbasaa',
    failed: 'Dara',
    formatJson: 'Hazie JSON',
    free: "N'efu",
    loading: 'Na-ebu…',
    notSet: 'Edebeghị',
    refresh: 'Megharịa',
    remove: 'Wepụ',
    replace: 'Dochie',
    retry: 'Nwaa ọzọ',
    run: 'Gbaa',
    send: 'Zipụ',
    set: 'Tọọ',
    skip: 'Mafee',
    update: 'Melite',
    on: 'Gbanyere',
    off: 'Gbanyụrụ',
    tryHint: term => `Nnwale “${term}”`
  },
  fileMenu: {
    revealFinder: 'Gosi na Finder',
    revealExplorer: 'Gosi na File Explorer',
    revealFileManager: 'Mepee folda nwere ya',
    revealInSidebar: 'Gosi na osisi faịlụ',
    copyPath: 'Detuo ụzọ',
    copyRelativePath: 'Detuo ụzọ ntụnyere',
    rename: 'Gbanwee aha…',
    delete: 'Hichapụ',
    renameTitle: 'Gbanwee aha',
    renameLabel: 'Aha ọhụrụ',
    deleteBody: 'A ga-ebuga ya na Trash — ị nwere ike weghachite ya ebe ahụ.',
    pathCopied: 'E detuola ụzọ',
    deleteTitle: name => `Kpochaa ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop adịla njikere',
    steps: {
      connectingGateway: 'Na-ejikọ gateway desktop dị ndụ',
      loadingSettings: 'Na-ebu ntọala OpenAmer',
      loadingSessions: 'Na-ebu nnọkọ ndị na-adịbeghị anya',
      startingDesktopConnection: 'Na-amalite njikọ desktop',
      startingOpenAmerDesktop: 'Na-amalite OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Usoro ndabere OpenAmer kwụsịrị.',
      backgroundExitedDuringStartup: 'Usoro ndabere OpenAmer kwụsịrị mgbe ọ na-amalite.',
      backendStopped: 'Backend kwụsịrị',
      desktopBootFailed: 'Mmalite desktop dara',
      gatewayConnectionLost: 'Efunahụla njikọ na gateway',
      gatewaySignInRequired: 'Achọrọ ịbanye na gateway',
      ipcBridgeUnavailable: 'Àkwà mmiri IPC desktọpụ adịghị.'
    },
    failure: {
      title: 'OpenAmer enweghị ike ịmalite',
      description:
        "Gateway ndabere amaliteghị. Nwaa otu n'ime usoro mgbake dị n'okpuru. Ọnweghị ihe ebe a na-ehichapụ mkparịta ụka ma ọ bụ ntọala gị.",
      remoteTitle: 'Achọrọ ịbanye na gateway dịpụrụ adịpụ',
      remoteDescription:
        'Oge nnọkọ gateway dịpụrụ adịpụ gị agwụla. Banye ọzọ iji jikọọ ọzọ. Ọnweghị ihe ebe a na-ehichapụ mkparịta ụka ma ọ bụ ntọala gị.',
      retry: 'Nwaa ọzọ',
      repairInstall: 'Rụkwaa nwụnye',
      useLocalGateway: 'Jiri gateway mpaghara',
      gatewaySettings: 'Ntọala gateway',
      back: 'Laghachi',
      openLogs: 'Mepee ndekọ',
      repairHint: 'Rụkwaa na-emegharị ihe nwụnye ma nwee ike were nkeji ole na ole na igwe ọhụrụ.',
      signOutAndSignIn: 'Pụọ & banye',
      remoteFailureHint:
        "Lelee URL gateway na ịbanye n'okpuru Ntọala gateway, ma ọ bụ gbanwee gaa na gateway mpaghara.",
      hideRecentLogs: 'Zoo ndekọ ndị na-adịbeghị anya',
      showRecentLogs: 'Gosi ndekọ ndị na-adịbeghị anya',
      signedInTitle: 'Abanyela',
      signedInMessage: 'Na-ejikọọ ọzọ na gateway dịpụrụ adịpụ…',
      signInIncompleteTitle: 'Mbanye ezughị ezu',
      signInIncompleteMessage: 'Window mbanye mechiri tupu nkwenye njirimara agwụcha.',
      signInFailed: 'Mbanye dara',
      signInToRemoteGateway: 'Banye na gateway dị anya',
      identityProvider: 'onye na-enye njirimara gị',
      remoteSignInHint: signInLabel =>
        `Na-apụ n'ime remote browser session achekwara, wee meghaa ${signInLabel}. Jiri local gateway gbanwee gaa na bundled backend.`,
      signInWithProvider: provider => `Banye na ${provider}`
    },
    desktopBootFailedWithMessage: message => `Mmega desktop efu: ${message}`
  },
  notifications: {
    region: 'Ọkwa',
    hide: 'Zoo',
    show: 'Gosi',
    clearAll: 'Hichaa niile',
    dismiss: 'Wepụ ọkwa',
    details: 'Nkọwa',
    copyDetail: 'Detuo nkọwa',
    copyDetailFailed: 'Enweghị ike detuo nkọwa ọkwa',
    backendOutOfDateTitle: 'Backend agwụla oge',
    backendOutOfDateMessage:
      'Backend OpenAmer gị dị ochie karịa ụdị desktop a, o nwere ike ọ gaghị arụ ọrụ nke ọma. Melite ya ka ha kwekọọ.',
    installMethodUnsupportedTitle: 'Usoro nwụnye akwadoghị',
    updateOpenAmer: 'Melite OpenAmer',
    updateReadyTitle: 'Mmelite dị njikere',
    seeWhatsNew: 'Lelee ihe ọhụrụ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT chọrọ ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs jụrụ igodo API (401).',
      gatewayAuthFailed: 'Nyocha njirimara Gateway dara — lelee API_SERVER_KEY gị.',
      methodNotAllowed: 'Backend desktop jụrụ arịrịọ ahụ (405 Usoro anabataghị). Nwaa ịmaliteghachi OpenAmer Desktop.',
      microphonePermission: 'Agọnarị ikike igwe okwu.',
      openaiRejectedApiKey: 'OpenAI jụrụ igodo API.',
      openaiTtsNeedsKey: 'OpenAI TTS chọrọ VOICE_TOOLS_OPENAI_KEY ma ọ bụ OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ajụrụ API key ahụ (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Hazie ntụgharị okwu-ga-ederede ka ọ jiri ụdị olu.',
      couldNotStartSession: 'Enweghị ike ịmalite nnọkọ olu',
      microphoneAccessDenied: 'Agọnarị ohere igwe okwu.',
      microphoneConstraintsUnsupported: 'Ngwa a anaghị akwado mmachi igwe okwu.',
      microphoneFailed: 'Igwe okwu dara',
      microphoneInUse: 'Otu ngwa ọzọ na-eji igwe okwu ugbu a.',
      microphonePermissionDenied: 'Agọnarị ikike igwe okwu.',
      microphoneStartFailed: 'Enweghị ike ịmalite ndekọ igwe okwu.',
      microphoneUnsupported: 'Runtime a anaghị akwado ndekọ igwe okwu.',
      noMicrophone: 'Ahụghị igwe okwu ọ bụla.',
      noSpeechDetected: 'Achọpụtaghị okwu',
      playbackFailed: 'Mkpọghachi olu dara',
      recordingFailed: 'Ndekọ olu dara',
      transcriptionFailed: 'Ntụgharị olu dara',
      transcriptionUnavailable: 'Ntụgharị olu adịghị ugbu a.',
      tryRecordingAgain: 'Nwaa idekọ ọzọ.',
      unavailable: 'Olu adịghị.'
    },
    native: {
      approvalTitle: 'Achọrọ nkwado.',
      approveAction: 'Kwado',
      rejectAction: 'Jụ',
      inputTitle: 'Achọrọ ntinye.',
      inputBody: 'OpenAmer na-eche azịza gị.',
      turnDoneTitle: 'OpenAmer agwụla.',
      turnDoneBody: 'Azịza dị njikere.',
      turnErrorTitle: 'Ntụgharị dara.',
      backgroundDoneTitle: 'Ọrụ ndabere agwụla.',
      backgroundFailedTitle: 'Ọrụ ndabere dara.',
      creditsTitle: 'Kredit'
    },
    more: count => `${count} ọzọ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} mgbanwe ọhụrụ${count === 1 ? '' : 's'} dị.`
  },
  billingBlock: {
    titleOpenamer: 'Kredit OpenAmer agwụla.',
    fallbackMessage: "Akaụntụ gị agwụla kredit. Tinye kredit ka ịga n'ihu.",
    openBilling: 'Mepee ụgwọ',
    addCredits: 'Tinye kredit',
    dismiss: 'Hapụ',
    titleProvider: provider => `Credit agwụla — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Zoo ogwe akụkụ',
    showSidebar: 'Gosi akụkụ',
    search: 'Chọọ',
    searchTitle: 'Chọọ nnọkọ, nlele, na omume',
    swapSidebarSides: "Gbanwee akụkụ gaa n'akụkụ ọzọ",
    swapSidebarSidesTitle: 'Gbanwee akụkụ nnọkọ na ihe nchọgharị faịlụ',
    hideRightSidebar: 'Zoo akụkụ aka nri',
    showRightSidebar: 'Gosi akụkụ aka nri',
    muteHaptics: 'Gbanyụọ mmetụ aka',
    unmuteHaptics: 'Gbanye mmetụ aka',
    openSettings: 'Mepee ntọala',
    openStarmap: 'Mepee eserese ncheta',
    openKeybinds: 'Mkpirisi mkpịsị ahụ',
    layoutEditor: 'Onye ndezi nhazi',
    layoutEditorTitle: 'Onye ndezi nhazi — ⌘-click na-eweghachi nhazi ahụ',
    minimize: 'Belata',
    maximize: 'Bawanye',
    closeWindow: 'Mechie'
  },
  keybinds: {
    title: 'Mkpirisi mkpịsị ahụ',
    search: 'Chọọ mkpirisi…',
    rebind: 'Jikọọ ọzọ',
    reset: 'Megharịa na ndabara',
    resetAll: 'Megharịa niile',
    pressKey: 'Pịa otu mkpịsị…',
    set: 'Tọọ',
    categories: {
      composer: 'Odee ozi',
      profiles: 'Profaịlụ',
      session: 'Seshọọn',
      navigation: 'Nchọgharị',
      view: 'Nlele'
    },
    actions: {
      'keybinds.openPanel': 'Mepee ụzọ mkpirisi ahụigodo',
      'nav.commandPalette': 'Mepee paleti iwu',
      'nav.commandCenter': 'Mepee etiti iwu',
      'nav.settings': 'Mepee ntọala',
      'nav.profiles': 'Mepee profaịlụ',
      'nav.skills': 'Mepee nka',
      'nav.messaging': 'Mepee ozi',
      'nav.artifacts': 'Mepee ihe arụpụtara',
      'nav.cron': 'Mepee ọrụ oge',
      'nav.agents': 'Mepee ndị nnọchiteanya',
      'session.new': 'Seshọọn ọhụrụ',
      'session.newTab': 'Taabụ seshọọn ọhụrụ',
      'session.newWindow': 'Windọ ọhụrụ',
      'session.next': 'Seshọọn na-esote',
      'session.prev': 'Seshọn gara aga',
      'session.slot.1': 'Gbanwee gaa na seshọn 1 na-adịbeghị anya',
      'session.slot.2': 'Gbanwee gaa na seshọn 2 na-adịbeghị anya',
      'session.slot.3': 'Gbanwee gaa na seshọn 3 na-adịbeghị anya',
      'session.slot.4': 'Gbanwee gaa na seshọn 4 na-adịbeghị anya',
      'session.slot.5': 'Gbanwee gaa na seshọn 5 na-adịbeghị anya',
      'session.slot.6': 'Gbanwee gaa na seshọn 6 na-adịbeghị anya',
      'session.slot.7': 'Gbanwee gaa na seshọn 7 na-adịbeghị anya',
      'session.slot.8': 'Gbanwee gaa na seshọn 8 na-adịbeghị anya',
      'session.slot.9': 'Gbanwee gaa na seshọn 9 na-adịbeghị anya',
      'session.focusSearch': 'Chọọ seshọn',
      'session.togglePin': 'Kpọgidere / wepụ seshọn ugbu a',
      'workspace.newWorktree': 'Worktree ọhụrụ',
      'composer.focus': 'Tinye uche na composer',
      'composer.modelPicker': 'Mepee ihe nhọrọ model',
      'composer.voice': 'Malite / kwụsị mkparịta ụka olu',
      'view.toggleSidebar': 'Gbanwee akụkụ seshọn',
      'view.toggleRightSidebar': 'Gbanwee ihe nchọgharị faịlụ',
      'view.toggleReview': 'Gbanwee akụkụ nyocha',
      'view.showFiles': 'Gosi ihe nchọgharị faịlụ',
      'view.showTerminal': 'Gbanwee terminal',
      'view.newTerminal': 'Terminal ọhụrụ',
      'view.nextTerminal': 'Terminal na-esote',
      'view.prevTerminal': 'Terminal gara aga',
      'view.closeTerminal': 'Mechie terminal',
      'view.terminalSelection': 'Zipu nhọrọ terminal na composer',
      'view.closeTab': 'Mechie taabụ',
      'view.reopenTab': 'Mepegharịa taabụ mechiri emechi',
      'view.flipPanes': 'Gbanwee akụkụ saịdba',
      'appearance.toggleMode': 'Gbanwee ìhè / ọchịchịrị',
      'profile.default': 'Gaa na profaịlụ ndabara',
      'profile.switch.1': 'Gaa na profaịlụ 1',
      'profile.switch.2': 'Gaa na profaịlụ 2',
      'profile.switch.3': 'Gaa na profaịlụ 3',
      'profile.switch.4': 'Gaa na profaịlụ 4',
      'profile.switch.5': 'Gaa na profaịlụ 5',
      'profile.switch.6': 'Gaa na profaịlụ 6',
      'profile.switch.7': 'Gaa na profaịlụ 7',
      'profile.switch.8': 'Gaa na profaịlụ 8',
      'profile.switch.9': 'Gaa na profaịlụ 9',
      'profile.switch.10': 'Gbanwee gaa na profaịlụ 10',
      'profile.switch.11': 'Gbanwee gaa na profaịlụ 11',
      'profile.switch.12': 'Gbanwee gaa na profaịlụ 12',
      'profile.switch.13': 'Gbanwee gaa na profaịlụ 13',
      'profile.switch.14': 'Gbanwee gaa na profaịlụ 14',
      'profile.switch.15': 'Gbanwee gaa na profaịlụ 15',
      'profile.switch.16': 'Gbanwee gaa na profaịlụ 16',
      'profile.switch.17': 'Gbanwee gaa na profaịlụ 17',
      'profile.switch.18': 'Gbanwee gaa na profaịlụ 18',
      'profile.next': 'Profaịlụ ọzọ',
      'profile.prev': 'Profaịlụ gara aga',
      'profile.toggleAll': 'Gbanwee ngosipụta profaịlụ niile',
      'profile.create': 'Mepụta profaịlụ',
      'composer.send': 'Zipu ozi',
      'composer.newline': 'Fanye ahịrị ọhụrụ',
      'composer.steer': 'Duzie ntụgharị na-agba',
      'composer.queue': "Tinye ozi n'ahịrị",
      'composer.sendQueued': "Zipu ntụgharị ọzọ n'ahịrị",
      'composer.mention': 'Rụtụ aka na faịlụ, folda, URL',
      'composer.slash': 'Palet iwu slash',
      'composer.help': 'Enyemaka ngwa ngwa',
      'composer.history': 'Gbanwee obere windo / akụkọ ihe mere eme',
      'composer.cancel': 'Mechie obere windo · kagbuo mmezu'
    },
    subtitle: open => `Plica shortcut iji mee ka ọ rụọ ọrụ ọhụrụ · ${open} na-emeghe panel a ọzọ.`,
    conflictWith: label => `A kotiwakwa ya na “${label}”`
  },
  language: {
    label: 'Asụsụ',
    description: 'Họrọ asụsụ maka ihu ngwa desktọpụ.',
    saving: 'Na-echekwa asụsụ…',
    saveError: 'Mmelite asụsụ dara',
    switchTo: 'Gbanwee asụsụ',
    searchPlaceholder: 'Chọọ asụsụ…',
    noResults: 'Ahụghị asụsụ ọ bụla'
  },
  settings: {
    closeSettings: 'Mechie ntọala',
    exportConfig: 'Bupụ nhazi',
    importConfig: 'Bubata nhazi',
    resetToDefaults: 'Tọgharịa na ndabara',
    resetConfirm: 'Tọgharịa ntọala niile na ndabara OpenAmer?',
    exportFailed: 'Mbupụ dara',
    resetFailed: 'Ntọgharị dara',
    nav: {
      providers: 'Ndị na-enye',
      providerAccounts: 'Akaụntụ',
      providerApiKeys: 'Igodo API',
      providerCustomEndpoints: 'Njedebe Ahaziri',
      gateway: 'Ụzọ Mbata',
      apiKeys: 'Ngwa & Igodo',
      keybinds: 'Mkpirisi Igodo',
      keysTools: 'Ngwa',
      keysSettings: 'Ntọala',
      archivedChats: 'Mkparịta ụka echekwara',
      about: 'Gbasara',
      billing: 'Ụgwọ',
      notifications: 'Ọkwa',
      plugins: 'Ngwa mgbakwunye',
      mcp: 'MCP',
      groups: {
        chat: 'Mkparịta ụka na azịza',
        connect: 'Nnweta na igodo',
        behavior: 'Omume',
        surface: 'Ihu',
        system: 'Usoro'
      },
      appearanceViews: {
        display: 'Ngosi',
        language: 'Asụsụ',
        pet: 'Onye ibe',
        theme: 'Isiokwu'
      },
      modelViews: {
        main: 'Isi model',
        fallback: 'Model ndabere',
        auxiliary: 'Model enyemaka',
        subagents: 'Ndị nnọchite obere',
        moa: 'Ngwakọta ndị nnọchite'
      }
    },
    plugins: {
      empty: 'Enwebeghị ngwa mgbakwunye desktọpụ arụnyere.',
      kinds: {
        bundled: 'gụnyere',
        disk: 'na diski',
        runtime: 'oge ọrụ'
      },
      title: 'Ngwa mgbakwunye desktọpụ',
      blurb:
        "Mgbakwunye UI etinyere n'ime ngwa a — jikọtara ya na build, ma ọ bụ tinye ya na folda desktop-plugins (gụnyere ndị OpenAmer dere). Ịgbanyụọ na-ewepụ plugin ozugbo ma na-adịgide mgbe mmalite ọzọ.",
      openFolder: 'Mepee folda ngwa mgbakwunye',
      rescan: 'Nyochaa ọzọ',
      reveal: 'Gosi na njikwa faịlụ',
      enable: 'Gbanye',
      disable: 'Gbanyụọ',
      failed: 'dara ada',
      count: n => `Awụnyela ${n}`,
      manage: 'Hụkọta plugin agent'
    },
    notifications: {
      title: 'Ọkwa',
      intro:
        "Ọkwa desktọpụ ọdịnala, dị iche na toast dị n'ime ngwa. Ndị a bụ nke ngwaọrụ — kọmputa ọ bụla na-ejide ntọala nke ya.",
      enableAll: 'Gbanye ọkwa',
      enableAllDesc: "Isi ngbanwe. Gbanyụọ nke a iji mechie ọkwa niile dị n'okpuru.",
      focusedHint: 'Ọkwa mmecha na-eme naanị mgbe OpenAmer nọ na ndabere.',
      kinds: {
        approval: {
          label: 'Achọrọ nkwado',
          description: 'Otu iwu na-eche ka ị kwado ya ma ọ bụ jụ ya.'
        },
        input: {
          label: 'Achọrọ ntinye',
          description: 'OpenAmer jụrụ ajụjụ ma ọ bụ chọọ paswọọdụ ma ọ bụ ihe nzuzo.'
        },
        turnDone: {
          label: 'Nzaghachi dị njikere',
          description: 'Otu ntụgharị mechara mgbe OpenAmer nọ na ndabere.'
        },
        turnError: {
          label: 'Ntụgharị dara',
          description: 'Ntụgharị kwụsịrị na njehie.'
        },
        backgroundDone: {
          label: 'Ọrụ ndabere mechara',
          description: 'Iwu terminal e mere na ndabere mechara.'
        },
        credits: {
          label: 'Ọkwa kredit',
          description: 'Ohere kredit akwụsịtụrụ ma ọ bụ eweghachiri.'
        }
      },
      test: 'Ziga ọkwa nnwale',
      testTitle: 'OpenAmer',
      testBody: 'Ọkwa na-arụ ọrụ.',
      testSent:
        'Ezitere nnwale. Ọ bụrụ na ọ nweghị ihe pụtara, lelee ikike ọkwa OS gị yana Nlekwasị anya/Adịghị akpaghasị.',
      testUnsupported: 'Sistemụ a anaghị akwado ọkwa ọdịnala.',
      completionSoundTitle: 'Ụda Mmecha',
      completionSoundDesc: 'Na-akụ mgbe ntụgharị onye nnọchite anya gwụchara. Họrọ nhazi mbụ ma lelee ya ebe a.',
      completionSoundPreview: 'Nlele'
    },
    sections: {
      model: 'Ụdị',
      chat: 'Nkata',
      appearance: 'Ọdịdị',
      workspace: 'Ebe Ọrụ',
      safety: 'Nchekwa',
      memory: 'Ncheta & Gburugburu',
      voice: 'Olu',
      advanced: 'Nke dị elu'
    },
    searchPlaceholder: {
      about: 'Banyere OpenAmer Desktop',
      config: 'Chọọ ntọala...',
      gateway: 'Njikọ ọnụ ụzọ...',
      keys: 'Chọọ igodo API...',
      mcp: 'Chọọ sava MCP...',
      sessions: 'Chọọ nnọkọ echekwara...'
    },
    modeOptions: {
      light: {
        label: 'Ìhè',
        description: 'Elu desktọpụ na-egbuke egbuke'
      },
      dark: {
        label: 'Ọchịchịrị',
        description: 'Ebe ọrụ nwere obere ìhè'
      },
      system: {
        label: 'Sistemụ',
        description: 'Soro ọdịdị OS'
      }
    },
    appearance: {
      title: 'Ọdịdị',
      intro:
        'Nke a bụ mmasị ngosi desktọpụ naanị. Ụdị na-achịkwa ìhè; isiokwu na-achịkwa palette agba na ụdị elu mkparịta ụka.',
      colorMode: 'Ụdị Agba',
      colorModeDesc: 'Họrọ ụdị a kapịrị ọnụ ma ọ bụ kwe ka OpenAmer soro ntọala sistemụ gị.',
      toolViewTitle: 'Ngosi Oku Ngwaọrụ',
      toolViewDesc: 'Ngwaahịa na-ezochi ibu data ngwaọrụ mbụ; Nkà na ụzụ na-egosi ntinye/mmepụta zuru ezu.',
      uiScaleTitle: 'Nha UI',
      translucencyTitle: 'Ịhụ site na Window',
      translucencyDesc: 'Hụ desktọpụ gị site na window niile. Naanị macOS na Windows.',
      backdropTitle: 'Ndabere Mkparịta Ụka',
      backdropDesc: "Foto akpụrụ akpụ na-adịghị ahụ nke ọma n'azụ mkparịta ụka.",
      pet: {
        intro:
          "Nabata ihe nnọchianya petdex na-emegharị ahụ nke na-ese n'elu ngwa ahụ ma na-emeghachi omume n'ihe OpenAmer na-eme — na-agba ọsọ mgbe ngwa ọrụ na-arụ ọrụ, na-enwe ọṅụ mgbe ihe gara nke ọma, na-ewe iwe mgbe enwere njehie.",
        restartHint:
          'Anụ ụlọ chọrọ mmalite ọzọ ngwa ngwa — ngwa na-agba ọsọ malitere tupu agbakwunye atụmatụ a. Hapụ ma mepee OpenAmer ọzọ, wee laghachite ebe a.',
        on: 'Gbanye',
        off: 'Gbanyụọ',
        scaleTitle: 'Nha',
        scaleDesc: "Gbanwee nha ihe nnọchianya na-ese n'elu. Ọ na-emetụta ebe niile ozugbo.",
        roamTitle: 'Gagharịa',
        roamDesc: "Kwe ka anụ ụlọ na-agagharị na windo n'onwe ya mgbe ọ nọghị arụ ọrụ.",
        chooseTitle: 'Họrọ anụ ụlọ',
        chooseDesc: 'Ịhọrọ otu na-awụnye ya (ọ bụrụ na ọ dị mkpa) ma mee ka ọ rụọ ọrụ.',
        searchPlaceholder: 'Chọọ anụ ụlọ…',
        unreachable: 'Enweghị ike iru ụlọ ngosi petdex. Lelee njikọ gị ma mepee peeji a ọzọ.',
        installedTag: 'awụnyere',
        generatedTag: 'Emepụtara',
        deleteBody: 'Nke a na-ehichapụ anụ ụlọ ahụ kpamkpam — enweghị ike iwụnye ya ọzọ.',
        deleteConfirm: 'Hichapụ',
        renameTitle: 'Degharịa aha anụ ụlọ',
        renamePlaceholder: 'Nye anụ ụlọ gị aha',
        renameSave: 'Chekwaa',
        noneAvailable: 'Ọnweghị anụ ụlọ dị ugbu a ị ga-agbanye.',
        turnOnFailed: 'Enweghị ike ịgbanye anụ ụlọ.',
        turnOffFailed: 'Enweghị ike ịgbanyụ anụ ụlọ.',
        title: 'Anụ ụlọ',
        noMatch: query => `Anaghị ahụ ụyo ọ bụla nke "${query}".`,
        countCapped: (cap, total) => `Na-egosi ${cap} n'ime ${total} — dee ihe iji chọta ya.`,
        count: n => `${n} anụ ụlọ${n === 1 ? '' : 's'}.`,
        uninstall: name => `Wepụ ${name}`,
        delete: name => `Kpochaa ${name}`,
        deleteTitle: name => `Kpochaa ${name}?`,
        rename: name => `Gbanwee aha ${name}`,
        exportPet: name => `Bupụ ${name}`,
        adoptFailed: slug => `Enweghị ike ịnabata ${slug}`,
        uninstallFailed: slug => `Enweghị ike iwepụ ${slug}`,
        renameFailed: slug => `Enweghị ike ịgbanwe aha ${slug}`,
        exportFailed: slug => `Enweghị ike imepụta ${slug}`
      },
      embedsTitle: "Mgbakwunye n'ahịrị",
      embedsDesc:
        'Nlele ọgaranya na-esi na saịtị ndị ọzọ (YouTube, X, …) buba. Jụọ na-egosi ihe nnọchi ruo mgbe ị kwenyere nke ọ bụla; Mgbe niile na-ebu ha na-akpaghị aka; Gbanyụọ na-edebe njikọ nkịtị.',
      embedsAsk: 'Jụọ',
      embedsAlways: 'Mgbe niile',
      embedsOff: 'Gbanyụọ',
      product: 'Ngwaahịa',
      productDesc: 'Omume ngwá ọrụ dị mfe na nchịkọta dị mkpirikpi.',
      technical: 'Teknụzụ',
      technicalDesc: 'Gụnye arụmụka/nsonaazụ ngwá ọrụ mbụ na nkọwa ọkwa ala.',
      themeTitle: 'Isiokwu',
      themeDesc: "Palette desktọpụ naanị. A na-etinye ọnọdụ ahọpụtara n'elu.",
      installTitle: 'Wụnye site na VS Code',
      installDesc:
        'Mado id mgbakwunye Marketplace (dịka dracula-theme.theme-dracula) iji gbanwee isiokwu agba ya ka ọ bụrụ palette desktọpụ.',
      installButton: 'Wụnye',
      installing: 'Na-awụnye…',
      installError: 'Enweghị ike ịwụnye isiokwu ahụ.',
      removeTheme: 'Wepụ isiokwu',
      importedBadge: 'Ebubatara',
      installPlaceholder: 'onye mbipụta.ndọtị',
      uiScaleDesc: (percent: number) =>
        `Na-agbanwe size nke ederede na controls n'ime app niile. Cmd/Ctrl na +, - na 0 na-arụkwa ọrụ. Ugbu a: ${percent}%.`,
      embedsReset: (count: number) => `Tọgharịa ${count} ekwenyere ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Achekwara ya maka profile ${profile} — profile ọ bụla nwere theme ya.`,
      installed: name => `Enyere “${name}”.`,
      themeDescriptions: {
        cyberpunk: "Green neon n'elu igwe — ọdụụla matrix",
        ember: 'Crimson dị ọtụrụ na bronze — mmanụm ụlọ akị',
        midnight: 'Blue-violet ukwu na ncha jụ',
        mono: 'Grayscale dị họrọ — nke nta na nke mere',
        openamer: "Nchara ọtụrụ n'ime igwe na ncha blue OpenAmer",
        'openamer-2026': 'Isi awọ na-anọpụ iche, omume fọrọ nso oji, ihe nchịkọta pill — ọkọlọtọ 2026',
        slate: 'Slate blue dị jụụ — isiokwu onye mmepe lekwasịrị anya',
        'openamer-2027': 'Nkita ụda ụda, obi-oji obi-oji, one ncheta alu - standard 2027'
      },
      themeSearchPlaceholder: 'Chọọ isiokwu gị ma ọ bụ VS Code Marketplace…',
      themeMarketplaceTag: 'Site na VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Desktọpụ',
      versionUnavailable: 'Ụdị adịghị.',
      updates: 'Mmelite',
      checkNow: 'Lelee ugbu a',
      checking: 'Na-enyocha…',
      seeWhatsNew: 'Hụ ihe ọhụrụ',
      updateNow: 'Melite ugbu a',
      releaseNotes: 'Ndetu ntọhapụ',
      onLatest: 'Ị nọ na ụdị kachasị ọhụrụ.',
      installing: 'A na-etinye mmelite ugbu a.',
      cantUpdate: "Nhazi a enweghị ike imelite onwe ya n'ime ngwa.",
      cantReach: 'Anyị enweghị ike iru sava mmelite.',
      tapCheck: 'Pịa "Lelee ugbu a" iji chọọ mmelite.',
      justNowSuffix: '· ugbu a',
      automaticUpdates: 'Mmelite akpaka',
      automaticUpdatesDesc: "OpenAmer na-enyocha mmelite na-akpaka n'azụ ma na-agwa gị mgbe otu dị njikere.",
      never: 'ọ dịghị mgbe',
      justNow: 'ugbu a',
      version: value => `Ụdị ${value}`,
      updateReady: count => `Update ọhụrụ adịla njikere (${count} mgbanwe${count === 1 ? '' : 's'} emere).`,
      lastChecked: age => `Nlele ikpeazụ ${age}`,
      branchCommit: (branch, commit) => `Akara ${branch} · Nzuzo ${commit}`,
      minAgo: count => `Nkeji ${count} gara aga`,
      hoursAgo: count => `Awa ${count} gara aga`,
      daysAgo: count => `Ụbọchị ${count} gara aga`
    },
    config: {
      none: 'Ọnweghị',
      noneParen: '(Ọnweghị)',
      builtinOnly: 'Naanị nke arụnyere',
      notSet: 'Edeghị',
      commaSeparated: 'ụkpụrụ kewara na kọma',
      loading: 'Na-ebu nhazi OpenAmer...',
      emptyTitle: 'Ọnweghị ihe a ga-ahazi',
      emptyDesc: 'Ngalaba a enweghị ntọala a pụrụ ịgbanwe.',
      failedLoad: 'Enweghị ike ibute ntọala',
      autosaveFailed: 'Nchekwa akpaaka dara',
      imported: 'Ewebatara nhazi',
      invalidJson: 'JSON nhazi adịghị mma',
      keepAwakeTitle: 'Debe kọmputa na-eteta',
      keepAwakeDesc:
        'Gbochie igwe a ịrahụ ụra ka ọ na-aga ogologo oge ma ọ bụ na-agba abalị dum. Ihuenyo ka nwere ike ịda.'
    },
    credentials: {
      pasteKey: 'Tinye igodo',
      optional: 'Nhọrọ',
      enterValueFirst: 'Tinye uru mbụ.',
      couldNotSave: 'Enweghị ike ichekwa nkwenye.',
      remove: 'Wepu',
      getKey: 'Nweta igodo',
      saving: 'Na-echekwa',
      pasteLabelKey: label => `Tinye ${label} key`
    },
    envActions: {
      credentialActions: 'Omume njirimara',
      manageInKeys: 'Jikwaa na Igodo API',
      docs: 'Akwụkwọ',
      hideValue: 'Zoo uru',
      revealValue: 'Kpughee uru',
      replace: 'Dochie',
      set: 'Tọọ',
      clear: 'Hichapụ',
      actionsFor: label => `Omume maka ${label}`
    },
    gateway: {
      loading: 'Na-ebu ntọala ọnụ ụzọ...',
      unavailableTitle: 'Ntọala ọnụ ụzọ adịghị',
      unavailableDesc: 'Àkwà mmiri IPC desktọpụ anaghị ekpughe ntọala ọnụ ụzọ.',
      title: 'Njikọ ọnụ ụzọ',
      envOverride: 'ndochi env',
      intro:
        "OpenAmer Desktop na-amalite ọnụ ụzọ mpaghara nke ya na ndabara. Jiri ọnụ ụzọ dịpụrụ adịpụ mgbe ị chọrọ ka ngwa a jikwaa backend OpenAmer na-agba ọsọ na igwe ọzọ ma ọ bụ n'azụ proxy a tụkwasịrị obi. Họrọ profaịlụ dị n'okpuru ka inye ya host dịpụrụ adịpụ nke ya.",
      appliesTo: 'Na-emetụta',
      allProfiles: 'Profaịlụ niile',
      defaultConnection: 'Njikọ ndabara maka profaịlụ ọ bụla na-enweghị ndochi nke ya.',
      envOverrideTitle: 'Mgbanwe gburugburu ebe obibi na-achịkwa nnọkọ desktọpụ a.',
      envOverrideDesc:
        "Wepụ OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN ka i jiri ntọala echekwara n'okpuru.",
      cloudNoAgents: {
        before: 'Ahụghị agent ọ bụla na akaụntụ a. Mepụta otu na',
        linkText: 'Portal OpenAmer',
        after: ', wee megharịa.'
      },
      cloudRefresh: 'Megharịa',
      cloudConnect: 'Jikọọ',
      cloudConnecting: 'Na-ejikọ…',
      cloudDiscoverFailed: 'Enweghị ike ibudata ndị agent OpenAmer Cloud gị',
      cloudConnectFailed: 'Enweghị ike ijikọ na agent ahụ',
      cloudSignInFailed: 'Nbanye OpenAmer Cloud dara',
      cloudSignedOutTitle: 'Apụọla na OpenAmer Cloud',
      cloudSignedOutMessage: 'Ehichapụla nnọkọ OpenAmer Cloud.',
      cloudConnectedTitle: 'Ejikọrọ',
      cloudConnectedPill: 'Ejikọrọ',
      cloudAgentProvisioning: 'Na-akwadebe…',
      remoteUrlTitle: 'URL dị anya',
      remoteUrlDesc: 'Base URL maka backend dashboard dị anya. A na-akwado prefix ụzọ, dịka ọmụmaatụ /openamer.',
      probing: 'Na-elele otú gateway a si akwado njirimara…',
      probeError: 'Enwebeghị ike iru gateway a. Lelee URL — usoro njirimara ga-apụta ozugbo ọ zara.',
      signedIn: 'Abanyela',
      signIn: 'Banye',
      signOut: 'Pụọ',
      authTitle: 'Nyocha njirimara',
      authSignedInPassword:
        'Ọnụ ụzọ a na-eji aha njirimara na paswọọdụ. I banyela; nnọkọ na-emegharị onwe ya na-akpaghị aka.',
      authSignedInOauth: 'Ọnụ ụzọ a na-eji OAuth. I banyela; nnọkọ na-emegharị onwe ya na-akpaghị aka.',
      authNeedsPassword: 'Ọnụ ụzọ a na-eji aha njirimara na paswọọdụ. Banye ka i nye ikike ngwa desktọpụ a.',
      tokenTitle: 'Token nnọkọ',
      tokenDesc: 'Token nnọkọ dashbọọdụ a na-eji abanye REST na WebSocket. Hapụ ya tọgbọrọ iji debe token echekwara.',
      savedToken: 'echekwara',
      pasteSessionToken: 'Tinye token nnọkọ',
      testRemote: 'Nwalee nke dị anya',
      saveForRestart: 'Chekwaa maka mmalite ọzọ',
      saveAndReconnect: 'Chekwaa ma jikọọ ọzọ',
      diagnostics: 'Nyocha nsogbu',
      diagnosticsDesc: 'Kpughee `desktop.log` na njikwa faịlụ gị — ọ bara uru mgbe ọnụ ụzọ na-adaghị ịmalite.',
      openLogs: 'Mepee ndekọ',
      incompleteTitle: 'Ọnụ ụzọ dị anya ezughị ezu',
      incompleteSignIn: 'Tinye URL dị anya ma banye tupu ịgbanwe gaa na nke dị anya.',
      incompleteToken: 'Tinye URL dị anya na token nnọkọ tupu ịgbanwe gaa na nke dị anya.',
      incompleteSignInTest: 'Tinye URL dị anya ma banye tupu ịnwale.',
      incompleteTokenTest: 'Tinye URL dị anya na token nnọkọ tupu ịnwale.',
      sshHostPickTitle: 'Onye nbata',
      sshHostPickDesc: 'Aha njirimara Onye nbata sitere na ~/.ssh/config, ma ọ bụ Ahaziri onwe iji dee otu.',
      sshHostCustom: 'Ahaziri onwe (tinye ya aka)…',
      sshUserTitle: 'Onye ọrụ',
      sshUserDesc: 'Efu = ~/.ssh/config ma ọ bụ onye ọrụ gị ugbu a.',
      sshUserPlaceholder: 'site na ~/.ssh/config',
      sshPortTitle: 'Pọtụ',
      sshPortDesc: 'Efu = 22 ma ọ bụ pọtụ ~/.ssh/config.',
      sshKeyTitle: 'Faịlụ njirimara',
      sshKeyDesc: 'Ụzọ igodo nzuzo. Efu = ssh-agent ma ọ bụ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ụzọ OpenAmer (nhọrọ)',
      sshOpenAmerPathDesc: 'Ụzọ zuru ezu gaa na openamer binary dịpụrụ adịpụ. Efu = chọpụta akpaka.',
      sshOpenAmerPathPlaceholder: 'chọpụta akpaka',
      sshTestConnection: 'Nwalee SSH',
      sshConnect: 'Jikọọ',
      sshButtonsHint: 'Chekwa na-arụ ọrụ na mmalite ọzọ. Jikọọ na-ejikọghachi ugbu a.',
      sshIncompleteHost: 'Tinye Onye nbata SSH tupu ijikọ.',
      sshErrUnreachable: 'Enweghị ike iru Onye nbata ahụ site na SSH. Lelee Onye nbata, pọtụ, na netwọk gị.',
      sshErrAuth:
        'Nyocha SSH dara. Tinye igodo gị na ssh-agent (ssh-add) ma ọ bụ tọọ IdentityFile na ~/.ssh/config — OpenAmer na-agba ssh na-enweghị mmekọrịta.',
      sshErrHostKey:
        'Igodo Onye nbata AGBANWELA kemgbe ijikọrọ ikpeazụ. Nyochaa na nke a bụ ihe a tụrụ anya, wee gbaa ssh-keygen -R <host> ma jikọọ ọzọ.',
      sshErrNotInstalled:
        'Etinyeghị OpenAmer na host dịpụrụ adịpụ. Wụnye ya ebe ahụ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ma ọ bụ tọọ ụzọ OpenAmer.',
      sshErrPlatform:
        'Platform dịpụrụ adịpụ akwadoghị. Ụdị Desktop SSH nke OpenAmer na-akwado host Linux, macOS, na Windows dịpụrụ adịpụ.',
      sshErrTimeout: 'Njikọ SSH agwụla oge. Enwere ike ghara iru host ahụ ma ọ bụ ọ na-ehi ụra.',
      sshErrUpdateRequired: 'Melite OpenAmer na host dịpụrụ adịpụ tupu ijikọ na Desktop SSH.',
      sshErrUnknown: 'Njikọ SSH dara.',
      modeTitle: 'Ụdị njikọ',
      localTitle: 'Ọnụ ụzọ mpaghara',
      localDesc:
        'Malite sistemu azụ OpenAmer nke onwe na localhost. Nke a bụ ndabara ma na-arụ ọrụ na-enweghị ịntanetị.',
      inheritTitle: 'Jiri ọnụ ụzọ ndabara',
      inheritDesc: 'Wepụ ndochi profaịlụ a ma jiri njikọ ndabara.',
      remoteTitle: 'Ọnụ ụzọ dị anya',
      remoteDesc: 'Jikọọ shei desktọpụ a na sistemu azụ OpenAmer dị anya.',
      remoteAuthHint:
        "Ọnụ ụzọ ndị a na-akwado na-eji OAuth ma ọ bụ aha njirimara na paswọọdụ; ndị a na-akwado n'onwe ha nwere ike iji token nnọkọ.",
      cloudDesc:
        'Banye otu ugboro na OpenAmer Cloud ma họrọ site na ndị nnọchite anya na akaụntụ gị — enweghị URL ịpịnye.',
      cloudSignIn: 'Banye na OpenAmer Cloud',
      cloudSignedIn: 'Abanyela na OpenAmer Cloud',
      cloudNeedsSignIn: 'Banye na OpenAmer Cloud iji chọpụta ndị nnọchite anya na akaụntụ gị.',
      cloudSignedInDesc: "Ịbanyela. Họrọ onye nnọchite anya n'okpuru; nnọkọ na-emegharị onwe ya.",
      cloudAgentsTitle: 'Ndị nnọchite anya gị',
      cloudOrgPickerTitle: 'Họrọ otu nzukọ',
      cloudOrgSelect: 'Họrọ',
      cloudOrgChange: 'Gbanwee nzukọ',
      cloudLoadingAgents: 'Na-ebu ndị nnọchite anya gị…',
      enterUrlFirst: 'Tinye URL dị anya na mbụ.',
      restartingTitle: 'Njikọ ọnụ ụzọ ntanetị na-amalitegharị',
      savedTitle: 'Echekwara ntọala ọnụ ụzọ ntanetị',
      restartingMessage: 'OpenAmer Desktop ga-ejikọghachi site na ntọala echekwara — sheel ga-anọgide mepere emepe.',
      savedMessage: 'Echekwara maka ịmalitegharị ọzọ.',
      reachableTitle: 'Enwere ike iru ọnụ ụzọ ntanetị dị anya',
      signedOutTitle: 'Apụọla',
      signedOutMessage: 'Ehichapụrụ nnọkọ ọnụ ụzọ ntanetị dị anya.',
      failedLoad: 'Ibudata ntọala ọnụ ụzọ ntanetị dara',
      signInFailed: 'Nbanye dara',
      signOutFailed: 'Ịpụ dara',
      testFailed: 'Nnwale ọnụ ụzọ ntanetị dị anya dara',
      applyFailed: 'Enweghị ike itinye ntọala ọnụ ụzọ ntanetị',
      saveFailed: 'Enweghị ike ichekwa ntọala ọnụ ụzọ ntanetị',
      sshTitle: 'Jikọọ site na SSH',
      sshDesc:
        'A na-amalite OpenAmer na ebe dị anya site na SSH ma na-ebugharị ya gaa na ngwa a — ọ dịghị ihe ị ga-amalite ma ọ bụ gosipụta onwe gị. Ọ chọrọ ohere SSH na-arụ ọrụ site na igodo gaa na host.',
      sshTrustHint: 'A tụkwasịrị obi ma kpọgide igodo host mbụ e gosipụtara; mgbanwe ndị ọzọ na-ada mechiri.',
      sshHostTitle: 'Onye nnabata',
      sshHostDesc: 'user@host, ma ọ bụ aha ọzọ Host si na ~/.ssh/config.',
      sshHostPick: 'Họrọ onye nnabata…',
      cloudTitle: 'OpenAmer Igwe Ojii',
      cloudSignInTitle: 'OpenAmer Igwe Ojii',
      profileConnection: profile =>
        `A na-eji connection a naanị mgbe “${profile}” bụ profile na-arụ ọrụ. Họrọ 'Use default gateway' iji wepụ ya.`,
      cloudOrgRole: role => `Ọrụ: ${role}`,
      cloudConnectedTo: name => `Ejikọrọ na ${name}.`,
      cloudStatusLabel: status => `Ọnọdụ: ${status}`,
      signInWith: provider => `Banye na ${provider}`,
      authNeedsOauth: provider => `Gateway a na-eji OAuth. Banye na ${provider} iji nye ikike desktop app a.`,
      existingToken: value => `Token dịla ${value}`,
      connectedTo: (baseUrl, version) => `Ejikọrọ na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `A hụrụ ya: ${host} (${platform}) — a hụrụ OpenAmer`
    },
    keys: {
      loading: 'Na-ebu igodo API na ihe akaebe...',
      failedLoad: 'Nbudata igodo API dara.',
      empty: "Onwebeghị ihe ahaziri n'ụdị a."
    },
    mcp: {
      loading: 'Na-ebu sava MCP...',
      failedLoad: 'Nbudata nhazi MCP dara.',
      nameRequiredTitle: 'Achọrọ aha.',
      nameRequiredMessage: 'Nye sava MCP a igodo nhazi.',
      objectRequired: 'Nhazi sava ga-abụrịrị ihe JSON.',
      invalidJson: 'MCP JSON ezighi ezi.',
      saveFailed: 'Nchekwa dara.',
      removeFailed: 'Mwepụ dara.',
      gatewayUnavailableTitle: 'Ọnụ ụzọ adịghị.',
      gatewayUnavailableMessage: 'Jikọọ ọzọ na ọnụ ụzọ tupu ibudata MCP ọzọ.',
      reloadedTitle: 'Ebudatara ngwaọrụ MCP ọzọ.',
      reloadedMessage: 'Atụmatụ ngwaọrụ ọhụrụ na-emetụta ntụgharị ọhụrụ.',
      reloadFailed: 'Megharị MCP dara',
      savedTitle: 'Echekwara sava MCP',
      newServer: 'Sava ọhụrụ',
      reload: 'Megharịa MCP',
      reloading: 'Na-megharị...',
      emptyTitle: 'Enweghị sava MCP',
      emptyDesc: 'Tinye sava stdio ma ọ bụ HTTP iji kpughee ngwaọrụ MCP.',
      disabled: 'gbanyụrụ',
      editServer: 'Dezie sava',
      name: 'Aha',
      serverJson: 'JSON sava',
      remove: 'Wepụ',
      saveServer: 'Chekwaa sava',
      test: 'Nwalee njikọ',
      testing: 'Na-anwale...',
      testFailed: 'Njikọ dara',
      tabServers: 'Sava',
      tabCatalog: 'Katalọgụ',
      catalogLoading: 'Na-ebu katalọgụ MCP...',
      catalogLoadFailed: 'Katalọgụ MCP adaghị ibute',
      catalogEmpty: 'Enweghị ndenye katalọgụ dị.',
      catalogInstalled: 'Awụnyere',
      catalogEnabled: 'Agbanyere',
      catalogNeedsInstall: 'Chọrọ owuwu',
      catalogInstall: 'Wụnye',
      catalogInstalling: 'Na-awụnye...',
      catalogEnvRequired: 'Dejupụta ụkpụrụ achọrọ tupu ịwụnye.',
      statusConnecting: 'Na-ejikọ…',
      statusNeedsAuth: 'Chọrọ nkwenye',
      statusError: 'Njehie',
      statusOff: 'Agbanyụọ',
      allServers: 'Sava niile',
      authenticatedTitle: 'Ekwenyela',
      waitingForBrowser: 'Na-eche ihe nchọgharị…',
      authenticate: 'Kwenye',
      unsavedConnect: 'Echekwabeghị — chekwaa mcp.json iji jikọọ.',
      noOutput: 'Enweghị mmepụta ma.',
      savedMessage: name => `${name} na-emetụta mgbe eweghachiri MCP.`,
      testOk: count => `Ejikọrọ — ${count} tool${count === 1 ? '' : 's'} dị njikere`,
      enableServer: name => `Mepee ${name}`,
      disableServer: name => `Mechie ${name}`,
      serverEnabled: name => `${name} gbanyere — na-emetụta nnọkọ ọhụrụ.`,
      serverDisabled: name => `${name} gbanyụrụ — na-emetụta nnọkọ ọhụrụ.`,
      toggleFailed: name => `Enweghị ike ịgbanwe ${name}`,
      catalogInstallStarted: name => `Na-etinye ${name}... ọ ga-arụ ọrụ na sessions ọhụrụ mgbe ọ gachara.`,
      catalogInstallFailed: name => `Enweghị ike itinye ${name}`,
      catalogEnvPrompt: name => `${name} chọrọ njirimara nbanye`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} gbanyere`,
      authenticatedMessage: (server, count) => `${server}: ${count} ngwaọrụ`,
      enableTool: tool => `Mepee ${tool}`,
      disableTool: tool => `Mechie ${tool}`
    },
    model: {
      loading: 'Na-ebu nhazi model...',
      appliesDesc:
        'Na-emetụta nnọkọ ọhụrụ. Jiri ihe nhọrọ model dị na composer gbanwee mkparịta ụka na-arụ ọrụ ozugbo.',
      provider: 'Onye na-enye',
      model: 'Modụl',
      applying: 'Na-etinye...',
      defaultsLabel: 'Ndabara',
      reasoning: 'Echiche',
      reasoningOff: 'Gbanyụọ',
      defaultsFailed: 'Ịchekwa ndabara modụl dara',
      auxiliaryTitle: 'Modụl enyemaka',
      resetAllToMain: 'Tọgharia niile na isi',
      auxiliaryDesc: 'Ọrụ enyemaka na-agba na modụl isi na ndabara. Kenye modụl pụrụ iche na ọrụ ọ bụla iji dochie ya.',
      setToMain: 'Tọọ na isi',
      change: 'Gbanwee',
      autoUseMain: 'akpaaka · jiri modụl isi',
      providerDefault: '(ndabara onye na-enye)',
      fallbackAdd: 'Tinye ndabere',
      fallbackEmpty: 'Enweghị modụl ndabere — a na-eji modụl ndabara belụsọ ma ọ daa.',
      notInCatalog: 'adịghị na ndepụta modụl nke onye na-enye a — oku nwere ike ịdaba na ndabere.',
      tasks: {
        vision: {
          label: 'Ọhụụ',
          hint: 'Nyocha onyonyo'
        },
        web_extract: {
          label: 'Mwepụta web',
          hint: 'Nchịkọta ibe'
        },
        compression: {
          label: 'Mkpakọ',
          hint: 'Mkpakọ ọnọdụ'
        },
        skills_hub: {
          label: 'Ebe nka',
          hint: 'Chọọ nka'
        },
        approval: {
          label: 'Nkwado',
          hint: 'Nkwado akpaaka amamihe'
        },
        mcp: {
          hint: 'Nhazi ụzọ ngwa MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Mepụta aha',
          hint: 'Aha nnọkọ'
        },
        curator: {
          label: 'Onye nhazi',
          hint: 'Nyocha ojiji nka'
        }
      },
      moaDesc:
        "Hazie nhazi njikere ndị nwere aha na-apụta dị ka ụdị n'okpuru onye na-enye Ngwakọta Ndị Nnọchiteanya. Onye nchịkọta bụ ụdị na-arụ ọrụ - ọ na-agba nzọụkwụ ọ bụla nke okirikiri ngwá ọrụ, a na-agụkwa ọtụtụ ọnụ ahịa ọsọ ahụ nye onye na-enye ya.",
      staleAux: (count, names, provider) =>
        `${count} ọrụ enyemaka ${count === 1 ? '' : 's'} (${names}) ka na-agba na ${provider}, ọ bụghị ụdị isi gị.`,
      otherProviders: 'ndị na-enye ndị ọzọ',
      setDefault: 'Tọọ ndabara',
      addPreset: 'Tinye nhazi njikere',
      addReference: 'Tinye ụdị nrụtụ aka',
      aggregator: 'Onye nchịkọta'
    },
    providers: {
      disconnectInTerminal: 'Kwụpụ njikọ (na-agba iwu iwepụ na terminal)',
      removedTitle: 'Ewepụrụ akaụntụ',
      noProviderKeys: 'Ọnweghị igodo API ndị na-enye ọrụ.',
      searchKeys: 'Chọọ ndị na-enye ọrụ…',
      noKeysMatch: 'Ọnweghị onye na-enye ọrụ dabara nchọọ gị.',
      localEndpoint: {
        title: 'Ebe njedebe mpaghara / ahaziri iche',
        description: 'Duzi OpenAmer gaa na ebe njedebe ọ bụla dakọtara OpenAI (Zyphra, vLLM, llama.cpp, Ollama, wdg).'
      },
      loading: 'Na-ebu ndị na-enye ọrụ...',
      connectAccount: 'Jikọọ akaụntụ',
      haveApiKey: 'Ị nwere igodo API kama?',
      intro:
        'Banye site na ndenye aha — enweghị igodo API ị detuo. OpenAmer na-eme nbanye ihe nchọgharị maka gị, ebe a na ngwa.',
      connected: 'Ejikọtara',
      collapse: 'Mechie',
      connectAnother: 'Jikọọ onye na-eweta ọzọ',
      otherProviders: 'Ndị na-eweta ọzọ',
      disconnect: 'Kwụsị njikọ',
      removeConfirm: provider => `Wepụ ${provider}?`,
      removeExternalGeneric: provider => `${provider} na-achịkwa site na CLI nke ya — wepụ ya ebe ahụ.`,
      removeKeyManaged: provider => `A na-ahazi ${provider} site na igodo API. Wepụ ya na Igodo API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kpochaa njikọ ${provider}? Nke a na-agba "${command}" na terminal iji epụ credential ahụ.`,
      removeTerminalRunning: provider => `Na-agba ${provider} disconnect na terminal…`,
      removedMessage: provider => `E wepụrụ ${provider}.`,
      failedRemove: provider => `Enweghị ike iwepụ ${provider}`
    },
    sessions: {
      loading: 'Na-ebu nnọkọ ndị echekwara…',
      archivedTitle: 'Nnọkọ ndị echekwara',
      emptyArchivedTitle: 'Ọnweghị ihe echekwara',
      emptyArchivedDesc: 'Chekwaa mkparịta ụka iji zoo ya ebe a.',
      unarchive: 'Wepụ na nchekwa',
      deletePermanently: 'Hichapụ kpamkpam',
      restored: 'Eweghachiri',
      autoArchiveTitle: 'Chekwaa mkparịta ụka ochie akpaghị aka',
      autoArchiveDesc:
        "Chekwaa mkparịta ụka akpaghị aka nke ịmetụghị aka n'oge na-adịbeghị anya. A naghị echekwa mkparịta ụka ndị agbakwunyere kpamkpam, ọ nweghịkwa ihe a na-ehichapụ — mkparịta ụka echekwara na-akwaga ebe a.",
      autoArchiveDaysLabel: 'Chekwaa mgbe',
      autoArchiveDaysUnit: 'ụbọchị enweghị ọrụ',
      autoArchiveFailed: 'Enweghị ike imelite nchekwa akpaaka',
      defaultDirTitle: 'Folda ndabere nke ọrụ',
      defaultDirDesc:
        'Seshọn ọhụrụ na-amalite na folda a ma ọ bụrụ na ị họrọ nke ọzọ. Hapụ ya enweghị ntọala iji jiri folda ụlọ gị.',
      change: 'Gbanwee',
      choose: 'Họrọ',
      clear: 'Hichapụ',
      notSet: 'Edobeghị',
      failedLoad: 'Enweghị ike ibudata seshọn echekwara',
      unarchiveFailed: 'Wepụ na nchekwa dara',
      deleteFailed: 'Nhichapụ dara',
      updateDirFailed: 'Enweghị ike imelite folda ndabere',
      clearDirFailed: 'Enweghị ike ihichapụ folda ndabere',
      archivedIntro:
        'A na-ezochi mkparịta ụka echekwara na ogwe akụkụ mana ha na-edebe ozi ha niile. Ctrl/⌘-click mkparịta ụka na ogwe akụkụ iji chekwaa ya.',
      defaultDirUpdated: 'Emelitere ndekọ ọrụ ndabara — malite mkparịta ụka ọhụrụ (Ctrl/⌘+N) ka ọ nwee mmetụta',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Kpochaa "${title}" ozugbo? Enweghị ike ime nke a ọzọ.`,
      defaultsTo: label => `Default bụ ${label}.`
    },
    toolsets: {
      loadingConfig: 'Na-ebu nhazi',
      savedTitle: 'Echekwara nzere',
      removedTitle: 'Ewepụrụ nzere',
      set: 'Tọọ',
      notSet: 'Edobeghị',
      selectedTitle: 'Ahọpụtara onye na-enye',
      failedLoad: 'Ibudata nhazi ngwa ọrụ dara',
      noProviderOptions: 'Ngwa ọrụ a enweghị nhọrọ ndị na-enye — gbanye ya, ọ ga-arụkwa ọrụ na nhazi gị ugbu a.',
      noProviders: 'Enweghị ndị na-enye ọrụ maka ngwa ọrụ a ugbu a.',
      ready: 'Dị njikere',
      needsSignIn: 'Chọrọ nbanye',
      needsSetup: 'Chọrọ nhazi',
      openamerIncluded: 'Gụnyere na ndenye aha OpenAmer — banye na OpenAmer Portal iji kwado ya.',
      openamerAuthNeededTitle: 'Banye na OpenAmer Portal',
      openamerAuthSignIn: 'Banye',
      openamerAuthDoneTitle: 'Ejikọtara OpenAmer Portal',
      openamerAuthDoneMessage: 'Ndị azụ azụ ndenye aha gị na-arụ ọrụ ugbu a.',
      openamerAuthFailed: 'Nbanye OpenAmer Portal emechaghị.',
      noApiKeyRequired: 'A chọghị igodo API.',
      postSetupInstalledHint: 'Awụnyere. Megharịa nhazi naanị ma ọ bụrụ na ihe mebiri.',
      postSetupRun: 'Mee nhazi',
      postSetupRerun: 'Megharịa nhazi',
      postSetupInstalled: 'Awụnyere',
      postSetupRunning: 'Na-awụnye…',
      postSetupStarting: 'Na-amalite…',
      postSetupCompleteTitle: 'Emechara nhazi',
      postSetupErrorTitle: 'Nhazi mechara na njehie',
      webCapabilityUnset: 'Edozighị',
      webUseForSearch: 'Jiri maka Nchọ',
      webUseForExtract: 'Jiri maka Mwepụta',
      webUsedForSearch: 'Azụ nchọ',
      webUsedForExtract: 'Azụ mwepụta',
      loadingModels: 'Na-ebu katalọgụ ụdị...',
      modelSectionTitle: 'Ụdị',
      modelInUse: 'A na-eji',
      modelDefault: 'ndabara',
      modelInactiveHint: 'Họrọ azụ a na mbụ iji gbanwee ụdị ya.',
      modelSelectedTitle: 'Ahọpụtara ụdị',
      terminalBackend: {
        sectionTitle: 'Azụ mmezu',
        loading: 'Na-enyocha azụ mmezu…',
        failedLoad: 'Enweghị ike ibudata azụ terminal',
        ready: 'Dị njikere',
        needsSetup: 'Chọrọ nhazi',
        unavailable: 'Adịghị',
        inUse: 'A na-eji',
        selectedTitle: 'Ahọpụtara azụ',
        needsSetupHint: 'Ị nwere ike họrọ azụ a ugbu a — iwu ga-ada ruo mgbe nhazi gwụchara.',
        selectedMessage: backend => `Iwu terminal na-agba ugbu a site na ${backend}. Ọ na-emetụta ọhụrụ session.`,
        failedSelect: backend => `O nweghị ike ịhọrọ ${backend}`
      },
      savedMessage: key => `Emelitere ${key}.`,
      removedMessage: key => `Ewepụrụ ${key}.`,
      failedSave: key => `Enweghị ike ichebe ${key}`,
      failedRemove: key => `Enweghị ike iwepụ ${key}`,
      failedReveal: key => `Enweghị ike igosi ${key}`,
      removeConfirm: key => `Wepụ ${key} site na .env?`,
      selectedMessage: provider => `${provider} na-arụ ọrụ ugbu a.`,
      failedSelect: provider => `Enweghị ike ịhọrọ ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Echekwara ${provider} mana ọ gaghị arụ ọrụ ruo mgbe ị banyere na OpenAmer Portal.`,
      postSetupHint: step =>
        `Backend a chọrọ installation otu ugboro (${step}). Ọ na-arụ ọrụ na machine a — ọ nwere ike itwe nkeji ole na ole.`,
      postSetupCompleteMessage: step => `Awụnyere ${step}.`,
      postSetupErrorMessage: step => `Lee log ${step}.`,
      postSetupFailed: step => `Enweghị ike ịgba ${step} setup`,
      webSearchActive: backend => `Chọọ: ${backend}`,
      webExtractActive: backend => `Wepụta: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} na-ahụ maka web ${capability} ugbu a.`,
      failedSelectCapability: provider => `O nweghị ike iji ${provider} mee ihe`,
      modelCount: count => `${count} ụdị${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} na-emetụta nnọkọ ọhụrụ.`,
      failedSelectModel: model => `O nweghị ike ịhọrọ ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Ebe njedebe omenala',
      delete: 'Hichapụ ebe njedebe',
      emptyTitle: 'Enweghị ebe njedebe omenala',
      emptyDesc: "Tinye ebe njedebe dakọtara OpenAI n'okpuru.",
      providerId: 'ID onye na-enye',
      endpointUrl: 'URL ebe njedebe',
      defaultModel: 'Model ndabara',
      apiKey: 'Igodo API',
      useForNewChats: 'Jiri maka mkparịta ụka ọhụrụ',
      discover: 'Chọta iheejiri',
      newEndpoint: 'Endpoint ọhụrụ'
    },
    computerUse: {
      checking: 'Ịlele Computer Use ọnọdụ…',
      installHint: "Wụọn cua-driver backend dị n'okpuru iji drive igwe a.",
      screenRecording: 'Ịdekọ iheekwu',
      driverHealth: 'Ọnọdụ driver',
      ready: 'Computer Use dọla njikere. Rịọ agent ka ọ capture app wee pịa ebe ọ dị.'
    },
    uninstall: {
      dangerZone: 'Ọtụtụ egwu',
      confirm: 'Kwado ịwụọ',
      action: 'Wụọ OpenAmer',
      guiTitle: 'Wụọ Chat GUI naanị',
      guiDesc: 'Wụọ app desktop a. Agent OpenAmer, config gị, na chats niile ga-anaghị.',
      guiConsequence: 'Chat GUI desktop (app a na data ya)',
      liteTitle: 'Wụọ GUI + agent, hụ data m',
      liteDesc: "Wụọ app na agent OpenAmer, mana hụ config, chats, na secrets maka reinstall n'otu ọzọ.",
      liteConsequence: 'Chat GUI na agent OpenAmer (a ga-echere config, chats, na secrets)',
      fullTitle: 'Wụọ ihe niile',
      fullDesc: 'Wụọ app, agent, na data onye ọrụ niile - config, chats, ọrụ akụkọ, secrets, logs.',
      fullConsequence: 'IHE NIILE - Chat GUI, agent OpenAmer, na config, chats, secrets, na logs gị niile'
    },
    billingUi: {
      threshold: 'Oke',
      thresholdAria: 'Oke mgbo akụkọ',
      reloadTo: 'Ịlaghachi na',
      reloadToAria: 'Oke ọnụọgụ mgbo akụkọ ịlaghachi na',
      turnOffQuestion: 'Tụọ mgbo akụkọ?',
      turnOff: 'Tụọ',
      disable: 'Kwụọ',
      openVerification: 'Mepe peeji nkwenye',
      dismiss: 'Kwado',
      waiting: 'Na-echere njikọ nkwenye…',
      verifyToContinue: "Kwado ka ị gaa n'ihu",
      openPortal: 'Mepe ọrụ ọzọ',
      currentPlan: 'Atụmatụ ugbu a',
      scheduled: 'Ebe akịkọ',
      downgrade: "Kwụọ n'elu",
      backToBilling: 'Laghachi na ịkwụụ ohu',
      plans: 'Atụmatụ',
      noPlans: 'Enweghị atụmatụ ị gbanwe ugbu a.',
      tryAgain: 'Laghachi ịbanye'
    },
    memoryProvider: {
      loadFailed: error => `Enweghị ikebuwe ntọghata onye ọrụ nchekwa: ${error}`,
      retry: 'Banye ọzọ',
      loading: 'Na-ebunye ntọghata onye ọrụ nchekwa...',
      settingsTitle: label => `${label} ntọghata`,
      pillSet: label => `${label} akọwa`,
      pillUnset: label => `${label} natọghata`,
      fullConfig: 'Ntọghata zuru oke…'
    }
  },
  skills: {
    skillArchivedTitle: 'Echekwara nkà',
    skillArchivedMessage: 'Enwere ike iweghachi ya site na openamer curator restore.',
    hub: {
      searchPlaceholder: "Chọọ n'ọdụ nkà",
      search: 'Chọọ',
      searching: 'Na-achọ...',
      connectingHubs: 'Na-ejikọ na ọdụ nkà...',
      connectedHubs: 'Ọdụ ejikọrọ:',
      featured: 'Nkà ahọpụtara',
      landingHint:
        "Chọọ n'ọdụ ahụ iji nyochaa nkà enwere ike ịwụnye site na ndeksi gọọmenti, GitHub, na isi mmalite obodo.",
      noResults: 'Ahụghị nkà dabara na ọdụ.',
      installed: 'Ewụnyere',
      install: 'Wụnye',
      installing: 'Na-awụnye...',
      uninstall: 'Wepụ',
      uninstalling: 'Na-ewepụ...',
      updateAll: 'Melite ndị ewụnyere',
      updating: 'Na-emelite...',
      preview: 'Nlele',
      scan: 'Nyochaa',
      scanning: 'Na-enyocha...',
      close: 'Mechie',
      files: 'Faịlụ',
      noReadme: 'Nka a enweghị nlele SKILL.md.',
      trust: {
        builtin: 'arụnyere',
        trusted: 'ntụkwasị obi',
        community: 'obodo'
      },
      verdictSafe: 'Nchebe',
      verdictCaution: 'Kpachara anya',
      verdictDangerous: 'Dị ize ndụ',
      policyAllow: 'A kwadoro nrụnye',
      policyAsk: 'Nyochaa tupu ịrụnye',
      policyBlock: 'Iwu gbochiri nrụnye',
      noFindings: 'Enweghị nchọpụta nchekwa.',
      updateStarted: 'Na-emelite nka arụnyere...',
      actionFailed: 'Omume nka dara',
      actionLog: 'Ndekọ omume',
      loadFailed: 'Hub nka adịghị ebufe',
      previewFailed: 'Nlele nka dara',
      scanFailed: 'Nyocha nchekwa dara',
      searchFailed: 'Ọchụchọ hub dara',
      resultCount: (count, ms) => `${count} nsonaazụ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Oge gwụrụ: ${sources}`,
      findings: count => `${count} nchọpụta${count === 1 ? '' : 's'}`,
      installStarted: name => `Na-etinye ${name}...`,
      uninstallStarted: name => `Na-ewepụ ${name}...`
    },
    tabSkills: 'Nkà',
    tabToolsets: 'Ngwa ọrụ',
    tabHub: 'Nyochaa Hub',
    all: 'Nile',
    searchSkills: 'Chọọ nkà...',
    searchToolsets: 'Chọọ ngwa ọrụ...',
    refresh: 'Megharịa nkà',
    refreshing: 'Na-emegharị nkà',
    loading: 'Na-ebu ikike...',
    noSkillsTitle: 'Ahụghị nkà ọ bụla',
    noSkillsDesc: 'Nwaa nyocha sara mbara ma ọ bụ ngalaba dị iche.',
    noToolsetsTitle: 'Ahụghị ngwa ọrụ ọ bụla',
    noToolsetsDesc: 'Nwaa ajụjụ nyocha sara mbara.',
    noDescription: 'Enweghị nkọwa.',
    configured: 'Ahaziri',
    needsKeys: 'Chọrọ igodo',
    visionModelHint:
      "Vision na-eji nhazi ụdị enyemaka gị — a na-ahọrọ ụdị nwere ike onyonyo ebe ahụ, ọ bụghị site n'onye na-eweta nke ọ bụla ebe a.",
    visionModelLink: 'Họrọ ụdị ọhụụ na Ntọala → Ụdị',
    skillsLoadFailed: 'Ọdịda ibufe nkà',
    toolsetsRefreshFailed: 'Ndị ngwaọrụ emeliteghị',
    skillEnabled: 'Nkà agbanyela',
    skillDisabled: 'Nkà agbanyụrụ',
    toolsetEnabled: 'Ngwaọrụ agbanyela',
    toolsetDisabled: 'Ngwaọrụ agbanyụrụ',
    sortMostUsed: 'Kachasị eji',
    sortMostUsedDesc: '↓ Kachasị eji',
    sortLeastUsedAsc: '↑ Kachasị obere eji',
    enableAll: 'Gbanye niile',
    disableAll: 'Gbanyụọ niile',
    disableUnused: 'Gbanyụọ ndị a na-ejighị',
    bulkNoChange: 'Ọnweghị ihe ga-agbanwe',
    provenance: {
      agent: 'Amụtara',
      bundled: "Dị n'ime",
      hub: 'Ebe njikọ'
    },
    changesApplyNewSessions: 'Mgbanwe metụtara nnọkọ ọhụrụ.',
    skillUpdated: 'Emelitere nkà',
    edit: 'Dezie',
    archive: 'Nchekwa',
    sortAlpha: 'A ruo Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Agbanyere ngwa ọrụ ${enabled}/${total}`,
    configureToolset: label => `Hapụ ${label} dị mma`,
    toggleToolset: label => `Gbanwee toolset ${label}`,
    appliesToNewSessions: name => `${name} na-emetụta nnọkọ ọhụrụ.`,
    failedToUpdate: name => `O nweghị ike imezu ${name}`,
    bulkUpdated: count => `Emelitere ${count} ${count === 1 ? 'item' : 'items'} maka nnọkọ ọhụrụ.`,
    usageCount: count => `e jiri ${count}×`,
    emptyNoneFound: noun => `A hụghị ${noun}`,
    emptyNothingMatches: query => `Ọ dịghị ihe dabara na “${query}”.`,
    emptyNoneAvailable: noun => `Ọ dịghị ${noun} dị available ugbu a.`,
    tabPlugins: 'Plugin',
    searchPlugins: 'Chọọ plugin...',
    pluginsCount: n => `${n} ngwa mgbakwunye`,
    pluginsEmptyTitle: 'Ahịghị plugin ọ bụla',
    pluginsEmptyDesc:
      "Hụkọta otu site na repository Git n'elu — plugin agent anaghị arụ ọrụ ruo mgbe a sịrị ya 'enabled'.",
    pluginsNoMatch: 'Ọ dịghị plugin kwekọrọ na nyocha a',
    pluginsLoadFailed: 'Enweghị ike ịload plugin',
    pluginsInstall: 'Wụnye',
    pluginsInstallOk: name => `Emeela installation nke plugin "${name}"`,
    pluginsInstallFailed: 'Installation efu',
    pluginsInstallPlaceholder: 'owner/repo ma ọ bụ https://github.com/owner/repo',
    pluginsRescan: 'Nyochaa ọzọ',
    pluginsRescanFailed: 'Nyocha ọzọ efu',
    pluginsStatusDisabled: 'anaghị arụ ọrụ',
    pluginsStatusEnabled: 'na-arụ ọrụ',
    pluginsSearchFailed: 'Nyocha GitHub efu',
    pluginsDiscoverAction: query => `Chọọ "${query}" na GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} ebe nchekwa koodu nwere mkpado openamer-plugin maka "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ọ dịghị ihe na GitHub maka "${query}" — nyocha a na-achọ naanị repository nwere topic 'openamer-plugin', nyocha GitHub na-enweghị authentication nwekwara oke. Tinye owner/repo kpọmkwem n'elu.`,
    pluginsStatusInactive: 'anaghị agba',
    pluginsToggleFailed: 'Enweghị ike ịgbanwe ọnọdụ plugin'
  },
  starmap: {
    title: 'Eserese Ncheta',
    close: 'Mechie eserese ncheta',
    refresh: 'Megharịa',
    memory: 'Ncheta',
    filterAll: 'Nile',
    filterUsed: 'Ejirila',
    filterLearned: 'Amụtara',
    viewGraph: 'Eserese',
    loadFailed: 'Enweghị ike ibudata eserese ncheta',
    loading: 'Na-ebu…',
    emptyTitle: 'Ọnweghị ihe amụtara',
    emptyDesc: 'Ka OpenAmer na-ewulite nkà na ncheta maka ọrụ gị, ha na-apụta ebe a.',
    share: 'Kesaa maapụ',
    shareHint:
      'Detuo koodu iji kesaa maapụ a, ma ọ bụ tapawa otu iji buo ya. Ọ na-agụnye naanị nhazi ahụ, ọ bụghị ncheta gị ma ọ bụ ederede nkà.',
    shareTitle: 'Bubata / Bupụ maapụ',
    sharePlaceholder: 'Tapawa koodu maapụ…',
    copy: 'Detuo koodu maapụ',
    copied: 'Edetuoala!',
    importMap: 'Bubata maapụ',
    importBtn: 'Buo',
    importEmpty: 'Tinye koodu maapụ iji buo ya.',
    importedBadge: 'maapụ ebubatara',
    resetToMine: 'Laghachi na maapụ m',
    subtitle: (nodes, clusters) => `${nodes} nka n'ime ${clusters} ụdị`,
    importSuccess: nodes => `E debere map nwere ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Mechie ndị nnọchi anya',
    title: 'Mepụta osisi',
    subtitle: 'Omume ndị nnọchi anya nta dị ndụ maka ntụgharị ugbu a.',
    emptyTitle: 'Enweghị ndị nnọchi anya nta dị ndụ',
    emptyDesc: 'Mgbe ntụgharị na-enyefe ọrụ, ndị nnọchi anya ụmụ na-agbasa ọganihu ha ebe a.',
    running: 'Na-agba',
    failed: 'Dara ada',
    done: 'Emechara',
    streaming: 'Na-agbasa',
    files: 'Faịlụ',
    ageNow: 'ugbu a',
    moreFiles: count => `+${count} faịlụ ndị ọzọ`,
    delegation: index => `Nnyefe ${index}`,
    workers: count => `${count} ndị ọrụ`,
    workersActive: count => `${count} na-arụ ọrụ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} na-arụ ọrụ`,
    failedCount: count => `${count} dara ada`,
    toolsCount: count => `${count} ngwaọrụ`,
    filesCount: count => `${count} faịlụ`,
    updatedAgo: age => `emere update ${age}`,
    ageSeconds: seconds => `${seconds} sekọnd gara aga`,
    ageMinutes: minutes => `${minutes} nkeji gara aga`,
    ageHours: hours => `${hours} awa gara aga`,
    ageDays: days => `${days} ụbọchị gara aga`,
    durationSeconds: seconds => `${seconds} sekọnd`,
    durationMinutes: (minutes, seconds) => `${minutes}n ${seconds}s`,
    tokens: value => `${value} akara`
  },
  commandCenter: {
    close: 'Mechie ebe iwu',
    paletteTitle: 'Paleti iwu',
    back: 'Laghachi',
    searchPlaceholder: 'Chọọ nnọkọ, nlele, na omume',
    goTo: 'Gaa na',
    goToSession: 'Gaa na nnọkọ',
    branches: 'Alaka',
    commands: 'Iwu',
    commandCenter: 'Ebe Iwu',
    appearance: 'Ọdịdị',
    settings: 'Ntọala',
    changeTheme: 'Gbanwee isiokwu',
    changeColorMode: 'Gbanwee ụdị agba…',
    pets: {
      title: 'Anụ ụlọ',
      placeholder: 'Chọọ anụ ụlọ…',
      loading: 'Na-ebu ọba petdex…',
      error: 'Enweghị ike iru ọba petdex.',
      staleBackend: 'Malitegharịa OpenAmer iji jiri anụ ụlọ — backend dị tupu njirimara a.',
      empty: 'Ọnweghị anụ ụlọ dabara.',
      turnOff: 'Gbanyụọ',
      turnOn: 'Gbanye',
      installed: 'Arụnyere',
      generatedTag: 'Emepụtara',
      adoptFailed: 'Enweghị ike ịnabata anụ ụlọ ahụ.',
      toggleFailed: 'Enweghị ike ịgbanwe anụ ụlọ ahụ.',
      noneAvailable: "Ọnweghị anụ ụlọ dị — họrọ otu n'okpuru iji rụnye."
    },
    generatePet: {
      title: 'Mepụta anụ ụlọ',
      placeholder: 'Kọwaa anụ ụlọ ị ga-emepụta…',
      promptHint: 'Pịnye nkọwa, pịa Enter iji depụta ọdịdị anọ.',
      readyHint: 'Pịa Enter iji depụta ọdịdị anọ site na nkọwa gị.',
      generate: 'Mepụta',
      generating: 'Na-emepụta…',
      retry: 'Nwaa ọzọ',
      hatch: 'Gbawaa',
      spawning: 'Na-amụpụta…',
      hatching: 'Na-akpụpụta anụ ụlọ gị…',
      hatchingSub: 'Na-eme ka ọ dị ndụ…',
      hatched: 'Ọ gbawara!',
      hatchComposing: 'Na-ejikọta ya ọnụ…',
      hatchSaving: 'Ọ fọrọ nta…',
      namePlaceholder: 'Nye anụ ụlọ gị aha',
      staleBackend: 'Melite OpenAmer iji mepụta anụ ụlọ.',
      backgroundHint: 'Ị nwere ike imechi nke a — OpenAmer ga-agwa gị mgbe ọ mechara.',
      slowProviderHint: 'Nke a nwere ike were ọtụtụ nkeji',
      remix: 'Megharịa',
      remixConfirmTitle: 'Megharịa ọdịdị a?',
      remixConfirmBody:
        'Nke a na-emepụta ndepụta edemede ọhụrụ na-eji nke a dị ka mmalite. Ọ nwere ike were ọtụtụ nkeji.',
      genericError: 'Mmepụta dara — nwaa ọzọ ma ọ bụ họrọ aro.',
      referenceImageTooLarge: 'Onyonyo ntụaka buru oke ibu. Jiri nke na-erughị 16 MB.',
      referenceImageInvalid: 'Enweghị ike ịgụ onyonyo ntụaka ahụ. Nwaa PNG, JPG, WebP, ma ọ bụ GIF.',
      adopt: 'Nabata',
      startOver: 'Malite ọzọ',
      hatchRow: (_state, done, total) => `Na-agba sketch frame ${done} n'ime ${total}…`
    },
    installTheme: {
      title: 'Wụnye isiokwu…',
      pageTitle: 'Wụnye isiokwu',
      placeholder: 'Chọọ na VS Code Marketplace...',
      loading: 'Na-achọ na Marketplace...',
      error: 'Enweghị ike iru Marketplace.',
      empty: 'Enweghị isiokwu dabara.',
      install: 'Wụnye',
      installing: 'Na-wụnye...',
      installed: 'Awụnyela',
      installs: count => `${count} ntụhapụ`
    },
    settingsFields: 'Ubi ntọala',
    mcpServers: 'Sava MCP',
    archivedChats: 'Mkparịta ụka echekwara',
    sections: {
      maintenance: 'Mmezi',
      sessions: 'Seshọn',
      system: 'Sistemu',
      usage: 'Ojiji'
    },
    sectionDescriptions: {
      maintenance: 'Nyocha nsogbu, ndabere, onye nlekọta, na data ncheta',
      sessions: 'Chọọ ma jikwaa nnọkọ',
      system: 'Ọnọdụ, ndekọ, na omume sistemu',
      usage: 'Token, ụgwọ, na ọrụ nka ka oge na-aga'
    },
    nav: {
      newChat: {
        title: 'Nnọkọ ọhụrụ',
        detail: 'Malite nnọkọ ọhụrụ'
      },
      settings: {
        title: 'Ntọala',
        detail: 'Hazie desktọpụ OpenAmer'
      },
      skills: {
        title: 'Ikike',
        detail: 'Nka, ngwa ọrụ, na sava MCP'
      },
      messaging: {
        title: 'Nzipu ozi',
        detail: 'Hazie Telegram, Slack, Discord, na ndị ọzọ'
      },
      artifacts: {
        title: 'Ihe arụpụtara',
        detail: 'Chọgharịa ihe arụpụtara'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel nnọkọ',
        detail: 'Chọọ, tụnye, ma jikwaa nnọkọ'
      },
      system: {
        title: 'Panel sistemu',
        detail: 'Ọnọdụ Gateway, ndekọ, malite ọzọ/melite'
      },
      usage: {
        title: 'Panel ojiji',
        detail: 'Token, ụgwọ, na mmemme nka'
      }
    },
    providerNavigate: 'Gaa',
    providerSessions: 'Seshọn',
    refresh: 'Megharịa',
    refreshing: 'Na-emegharị...',
    noResults: 'Enweghị nsonaazụ dabara.',
    pinSession: 'Pịn seshọn',
    unpinSession: 'Wepụ pịn seshọn',
    exportSession: 'Bupụ seshọn',
    deleteSession: 'Hichapụ seshọn',
    noSessions: 'Ọnwebeghị seshọn.',
    gatewayRunning: 'Ọnụ ụzọ ozi na-arụ ọrụ',
    gatewayStopped: 'Ọnụ ụzọ ozi kwụsịrị',
    restartGateway: 'Malitegharịa ọnụ ụzọ ozi',
    gatewayRestartFailed: 'Malitegharịa ọnụ ụzọ ozi dara.',
    updateOpenAmer: 'Melite OpenAmer',
    actionRunning: 'na-arụ ọrụ',
    actionDone: 'emechara',
    actionFailed: 'dara',
    actionStartedWaiting: 'Omume amalitela, na-eche ọnọdụ...',
    loadingStatus: 'Na-ebu ọnọdụ...',
    recentLogs: 'Ndekọ ndị na-adịbeghị anya',
    noLogs: 'Enwebeghị ndekọ ebuwete.',
    statSessions: 'Nnọkọ',
    statApiCalls: 'Oku API',
    statTokens: 'Tokens nbata/mpụta',
    statCost: 'Ego echere',
    loadingUsage: 'Na-ebu ojiji...',
    retry: 'Nwaa ọzọ',
    dailyTokens: 'Tokens kwa ụbọchị',
    input: 'ndenye',
    output: 'mpụta',
    noDailyActivity: 'Enweghị ọrụ kwa ụbọchị.',
    topModels: 'Models kachasị',
    noModelUsage: 'Enwebeghị ojiji model.',
    topSkills: 'Nka kachasị',
    noSkillActivity: 'Enwebeghị ọrụ nka.',
    logFile: 'Faịlụ ndekọ',
    logLevel: 'Ọkwa',
    logSearchPlaceholder: 'Họrọ ahịrị ndekọ...',
    maintenance: {
      runOps: 'Nchọpụta nsogbu',
      doctor: 'Gbaa dọkịta',
      doctorDesc: 'Nyochaa ahụike nwụnye, nhazi na ndị na-enye',
      securityAudit: 'Nyocha nchekwa',
      securityAuditDesc: 'Nyochaa nhazi na nkà maka ntọala dị ize ndụ',
      backup: 'Mepụta ndabere',
      backupDesc: 'Zipu nhazi, ncheta, nkà na nnọkọ',
      debugShare: 'Kesaa ndozi nsogbu',
      debugShareDesc: "Bulite akụkọ e wepụrụ ihe nzuzo + ndekọ, nweta njikọ ikekọ (na-ehichapụ onwe ya n'ime awa 6)",
      debugShareRunning: 'Na-ebugo akụkọ ndozi nsogbu...',
      debugShareLinks: 'Njikọ ikekọ',
      debugShareFailed: 'Kesaa ndozi nsogbu dara',
      copyLink: 'Detuo njikọ',
      linkCopied: 'Edetuo njikọ',
      curator: 'Onye na-elekọta nkà',
      curatorDesc: 'Nyocha ndabere na-edebe nkà ochie ndị nnọchite mepụtara',
      curatorPaused: 'Kwụsịtụrụ',
      curatorActive: 'Na-arụ ọrụ',
      curatorDisabled: 'Agbanyụrụ',
      curatorNeverRan: 'Ọ gbabeghị',
      pause: 'Kwụsịtụ',
      resume: "Gaa n'ihu",
      runNow: 'Gbaa ugbu a',
      memoryData: 'Data nchekwa',
      memoryDataDesc: 'Faịlụ nchekwa arụnyere na-abanye na nnọkọ ọ bụla',
      builtinMemory: 'arụnyere',
      memoryFile: 'Ebe nchekwa onye nnọchite anya (MEMORY.md)',
      userFile: 'Profaịlụ onye ọrụ (USER.md)',
      empty: 'tọgbọrọ chakoo',
      resetMemory: 'Tọgharịa ebe nchekwa',
      resetUser: 'Tọgharịa profaịlụ',
      resetAll: 'Tọgharịa ha abụọ',
      resetFailed: 'Tọgharịa ebe nchekwa dara',
      running: 'Na-agba...',
      viewLog: 'Ndekọ omume',
      curatorLastRun: when => `Oge nke ikpeazụ ${when}`,
      memoryProvider: name => `Onye cungu active: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Kpughee ${target}? Enweghị ike icheghị nke a.`,
      resetDone: files => `E kpughee ${files}.`,
      actionStarted: name => `${name} malitere — na-eso ndekọ...`,
      actionFailed: name => `${name} enweghị ike ịmalite`
    },
    startInBranch: branch => `Nkwa okwu ọhụrụ na ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Oge ndị dị ndụ ${count}`,
    days: count => `${count}ụb`,
    actualCost: cost => `ezie ${cost}`,
    noUsage: period => `Ọ dịghị iji ya mee ihe n'ime ụbọchị ${period} gara aga.`,
    actions: count => `${count} omume`
  },
  messaging: {
    search: 'Chọọ ozi...',
    loading: 'Na-ebu usoro ozi...',
    loadFailed: 'Ibu usoro ozi dara',
    states: {
      connected: 'Ejikọrọ',
      connecting: 'Na-ejikọ',
      disabled: 'Agbanyụrụ',
      fatal: 'Njehie',
      gateway_stopped: 'Ọnụ ụzọ ozi kwụsịrị',
      not_configured: 'Chọrọ nhazi',
      pending_restart: 'Achọrọ ịmalite ọzọ',
      retrying: 'Na-anwale ọzọ',
      startup_failed: 'Mmalite dara'
    },
    unknown: 'Amaghị',
    hintPendingRestart: 'Malite ọnụ ụzọ ọzọ site na ogwe ọkwa iji tinye mgbanwe a.',
    hintGatewayStopped: 'Malite ọnụ ụzọ site na ogwe ọkwa iji jikọọ.',
    credentialsSet: 'Edobere nzere',
    needsSetup: 'Chọrọ nhazi',
    gatewayStopped: 'Ọnụ ụzọ ozi kwụsịrị',
    getCredentials: 'Nweta nzere gị',
    openSetupGuide: 'Mepee ntuziaka nhazi',
    required: 'Achọrọ',
    recommended: 'Atụrụ aro',
    noTokenNeeded: "Ikpo okwu a achọghị token ebe a. Jiri ntuziaka nhazi dị n'elu, wee gbanye ya n'okpuru.",
    enabled: 'Gbanyere',
    disabled: 'Agbanyụrụ',
    unsavedChanges: 'Mgbanwe ndị na-echekwabeghị',
    saving: 'Na-echekwa...',
    saveChanges: 'Chekwaa mgbanwe',
    saved: 'Echekwara',
    replaceValue: 'Dochie uru dị ugbu a',
    openDocs: 'Mepee ntuziaka',
    restartToApply: 'Mgbanwe a ga-adị irè mgbe eweghachiri gateway.',
    restartToReconnect: 'Nbanye ọhụrụ ga-adị irè mgbe eweghachiri gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Mepụta bot na @BotFather, wee fanye token ọ na-enye gị.',
        placeholder: 'Fanye token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID ndị ọrụ Telegram akwadoro',
        help: 'Akwadoro. ID ọnụọgụgụ ndị kewapụrụ site na rikoma sitere na @userinfobot. Na-enweghị nke a, onye ọ bụla nwere ike izipu bot gị ozi.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Achọrọ ya naanị na netwọk ebe egbochiri Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Mepụta ngwa na Discord Developer Portal, tinye bot, wee fanye token ya.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID ndị ọrụ Discord akwadoro',
        help: 'Akwadoro. ID ndị ọrụ Discord kewapụrụ site na rikoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Ụdị nzaghachi',
        help: 'mbụ, niile, ma ọ bụ gbanyụọ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kwe ka ndị ọrụ Discord niile',
        help: 'Naanị mmepe. Mgbe ọ bụ eziokwu, onye ọ bụla nwere ike iziga bot ozi nzuzo na-enweghị ndepụta nkwenye.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ọwa ụlọ',
        help: "Ọwa ebe bot na-eziga ozi n'onwe ya (mmepụta cron, ihe ncheta)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Aha ọwa ụlọ',
        help: 'Aha ngosi maka ọwa ụlọ na ndekọ na mmepụta ọkwa.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kwe ka ndị ọrụ iMessage niile',
        help: 'Mgbe ọ bụ eziokwu, wụfee ndepụta nkwenye BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kwe ka ndị ọrụ Mattermost niile'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ọwa ụlọ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kwe ka ndị ọrụ QQ niile'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Ọwa ụlọ QQ',
        help: 'Ọwa ma ọ bụ otu ndabere maka nnyefe cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Aha ọwa ụlọ QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Jiri token bot si OAuth & Permissions mgbe wụnyechara ngwa Slack gị.',
        placeholder: 'Mado token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ngwa Slack',
        help: 'Jiri token ọkwa ngwa dị mkpa maka Socket Mode.',
        placeholder: 'Tapịa token ngwa Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'Nọmba edebanyere na àkwà mmiri signal-cli gị.',
        label: 'Nọmba ekwentị'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ndị ọrụ Signal ekwenyere',
        help: 'A tụrụ aro. Njirimara Signal kewara site na kọma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Gbanye àkwà mmiri WhatsApp',
        help: "A na-edozi ya na-akpaghị aka site na toggle dị n'okpuru. Hapụ ya ọ gwụla ma ị ma na ị chọrọ ya."
      },
      WHATSAPP_MODE: {
        label: 'Ụdị àkwà mmiri'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ndị ọrụ WhatsApp ekwenyere',
        help: 'A tụrụ aro. Nọmba ekwentị ma ọ bụ ID WhatsApp kewara site na kọma.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID ndị ọrụ Slack ekwenyere',
        help: 'Akwadoro. ID ndị ọrụ Slack kewapụrụ na kọma.'
      },
      MATTERMOST_URL: {
        label: 'URL sava',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID ndị ọrụ ekwenyere',
        help: 'Akwadoro. ID ndị ọrụ Mattermost kewapụrụ na kọma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token nnweta'
      },
      MATRIX_USER_ID: {
        label: 'ID onye ọrụ bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID ndị ọrụ Matrix ekwenyere',
        help: "Akwadoro. ID ndị ọrụ kewapụrụ na kọma n'ụdị @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bridge Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL nke bridge REST signal-cli na-arụ ọrụ.'
      }
    },
    advanced: count => `Nke dị elu (${count})`,
    clearField: key => `Hapụ ${key} dị ọcha`,
    enableAria: name => `Mepee ${name}`,
    disableAria: name => `Mechie ${name}`,
    platformEnabled: name => `${name} agbanyela`,
    platformDisabled: name => `${name} agbanyụọla`,
    setupSaved: name => `Echekwara ntọala ${name}`,
    keyCleared: key => `${key} ekpochapụrụ`,
    setupUpdated: name => `Emelitere nhazi ${name}.`,
    failedUpdate: name => `O nweghị ike imezu ${name}`,
    failedSave: name => `O nweghị ike ibede ${name}`,
    failedClear: key => `O nweghị ike ịhọrọ ${key} dị ọcha`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Chọọ webhooks...',
    loading: 'Na-ebu webhooks...',
    loadFailed: 'Webhooks adaghị ibu',
    hint: 'Mgbanwe ndenye aha na-ebugharị ozugbo onye nnata na-arụ ọrụ. Ndenye aha agbanyụrụ na-ajụ ihe omume na-abata.',
    empty: 'Enweghị ndenye aha webhook ọ bụla.',
    disabledTitle: 'Agbanyụrụ onye nnata webhook',
    disabledBody:
      'Webhooks bụ ikpo okwu ọnụ ụzọ nke ha. Gbanye ha ebe a iji nabata ihe omume HTTP na-abata; a chọrọ ọwa mkparịta ụka naanị mgbe ndenye aha na-ebuga na Telegram, Discord, Slack, ma ọ bụ ọwa ọzọ.',
    enable: 'Gbanye webhooks',
    enabling: 'Na-agbanye...',
    enableRow: 'Gbanye',
    disableRow: 'Gbanyụọ',
    delete: 'Hichapụ',
    deleting: 'Na-ehichapụ...',
    deleted: 'Ehichapụrụ webhook',
    deleteTitle: 'Hichapụ webhook',
    deleteDescPrefix: 'Nke a ga-ewepụ kpamkpam',
    deleteDescSuffix: '. Enweghị ike ịlaghachi azụ.',
    newSubscription: 'Ndenye aha ọhụrụ',
    restarting: 'Gateway na-amalitegharị...',
    restartNeeded: "Agbanyere webhooks, mana gateway ka chọrọ ịmalitegharị tupu onye nnata abanye n'ịntanetị.",
    restartGateway: 'Malitegharịa gateway',
    restartingGateway: 'Na-amalitegharị...',
    enabledRestarting: 'Agbanyere webhooks; gateway na-amalitegharị...',
    all: '(niile)',
    deliverOnly: 'naanị nyefee',
    createdTitle: 'Emepụtara ndenye aha',
    createdSecretHint: 'Detuo ihe nzuzo ugbu a — a na-egosi ya naanị otu ugboro.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Ihe nzuzo (egosiri otu ugboro)',
    done: 'Emechara',
    fieldName: 'Aha',
    fieldNamePlaceholder: 'dịka ọmụmaatụ github-push',
    fieldDescription: 'Nkọwa',
    fieldDescriptionPlaceholder: 'Ihe webhook a na-eme (nhọrọ)',
    fieldEvents: 'Ihe omume',
    fieldEventsPlaceholder: 'jiri rikoma kewaa, hapụ efu maka ha niile',
    fieldSkills: 'Nkà',
    fieldSkillsPlaceholder: 'aha nka ndị jiri rikoma kewaa (nhọrọ)',
    fieldDeliver: 'Nyefee na',
    fieldDeliverOnly: 'Nyefee naanị ibu ozi',
    fieldPrompt: 'Mkpali',
    fieldPromptPlaceholder: 'Ntụziaka maka onye ọrụ mgbe webhook a kpaliri (nhọrọ)',
    nameRequired: 'Achọrọ aha',
    create: 'Mepụta',
    creating: 'Na-emepụta...',
    created: 'Emepụtara',
    copy: 'Detuo',
    deliverOptions: {
      log: 'Ndekọ',
      email: 'Ozi ịntanetị',
      github_comment: 'Nkọwa GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Ndebanye aha (${count})`,
    enabled: (name: string) => `Agbanyere: "${name}"`,
    disabled: (name: string) => `Agbanyụrụ: "${name}"`,
    deleteFailed: (name: string) => `O nweghị ike ikpughee "${name}"`,
    toggleFailed: (name: string) => `O nweghị ike imezu "${name}"`,
    restartFailed: (detail: string) => `Nmalite gateway efu${detail}`,
    createFailed: (detail: string) => `O nweghị ike imepụta: ${detail}`
  },
  profiles: {
    renameMenu: 'Nyegharịa aha…',
    editSoul: 'Dezie SOUL.md…',
    copySetup: 'Detuo nhazi',
    copying: 'Na-edetu...',
    modelLabel: 'Nlereanya',
    skillsLabel: 'Nkà',
    notSet: 'Esetịghị',
    soulDesc: 'Ntụziaka sistemụ na persona etinyere na profaịl a.',
    soulOptional: 'Nhọrọ',
    soulPlaceholderCloned: 'Eṅomiri',
    soulPlaceholderEmpty: 'Efu',
    unsavedChanges: 'Mgbanwe echekwabeghị',
    loadingSoul: 'Na-ebu SOUL.md...',
    emptySoul: 'SOUL.md tọgbọrọ chakoo — malite ide persona...',
    saving: 'Na-echekwa...',
    saveSoul: 'Chekwaa SOUL.md',
    deleteTitle: 'Hichapụ profaịl?',
    deleteDescPrefix: 'Nke a ga-ehichapụ',
    deleteDescMid: 'ma wepụ',
    deleteDescSuffix: 'folda ya. Enweghị ike ịkagbu nke a.',
    deleting: 'Na-ehichapụ...',
    createDesc: 'Profaịlụ bụ gburugburu OpenAmer nọọrọ onwe ha: nhazi, nka, na SOUL.md dị iche iche.',
    nameLabel: 'Aha',
    cloneFrom: 'Detuo site na',
    cloneFromNone: 'Ọ dịghị (oghere)',
    cloneFromDesc: 'Na-edetu nhazi, nka, na SOUL.md site na profaịlụ isi mmalite ahọpụtara.',
    cloneFromDefault: 'Detuo site na ndabara',
    cloneFromDefaultDesc: 'Detuo nhazi, nka, na SOUL.md site na profaịlụ ndabara gị.',
    nameRequired: 'Aha dị mkpa.',
    creating: 'Na-emepụta...',
    createAction: 'Mepụta profaịlụ',
    renameTitle: 'Nyegharịa aha profaịlụ',
    renameDescPrefix: 'Nyegharịa aha na-emelite folda profaịlụ na script mkpuchi ọ bụla dị na',
    renameDescSuffix: '.',
    newNameLabel: 'Aha ọhụrụ',
    renaming: 'Na-nyegharịa aha...',
    created: 'Emepụtara profaịlụ',
    renamed: 'A gbanwere aha profaịlụ',
    deleted: 'Ehichapụrụ profaịlụ',
    setupCopied: 'E detuola iwu nhazi',
    soulSaved: 'Echekwara SOUL.md',
    failedLoad: 'Enweghị ike ibudata profaịlụ',
    failedDelete: 'Enweghị ike ihichapụ profaịlụ',
    failedCopy: 'Enweghị ike iṅomi iwu nhazi',
    failedLoadSoul: 'Enweghị ike ibudata SOUL.md',
    failedSaveSoul: 'Enweghị ike ichekwa SOUL.md',
    failedCreate: 'Enweghị ike ịmepụta profaịlụ',
    failedRename: 'Enweghị ike ịgbanwe aha profaịlụ',
    close: 'Mechie profaịlụ',
    nameHint: 'Mkpụrụ edemede nta, nọmba, akara njikọ, na akara okpuru. Ga-amalite na mkpụrụ edemede ma ọ bụ nọmba.',
    title: 'Profaịlụ',
    search: 'Chọọ profaịlụ...',
    loading: 'Na-ebu profaịlụ...',
    newProfile: 'Profaịlụ ọhụrụ',
    allProfiles: 'Profaịlụ niile',
    showAllProfiles: 'Gosi profaịlụ niile',
    manageProfiles: 'Jikwaa profaịlụ…',
    color: 'Agba…',
    autoColor: 'Akpaka',
    noProfiles: 'Enwebeghị profaịlụ.',
    selectPrompt: 'Họrọ profaịlụ ka ị lee nkọwa ya.',
    refresh: 'Megharịa profaịlụ',
    refreshing: 'Na-emegharị profaịlụ',
    default: 'ndabara',
    defaultBadge: 'Ndabara',
    rename: 'Degharịa aha',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Gbanwee gaa na ${name}`,
    actionsFor: name => `Omume maka ${name}`,
    colorFor: name => `Agba maka ${name}`,
    setColor: color => `Hapụ agba ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'gburugburu',
    soulPlaceholder: mode => `System prompt / persona maka profile a.
Kpeghee ya ka ọ nọrọ na ${mode} default.`,
    invalidName: hint => `Aha anaghị ekwe. ${hint}`
  },
  cron: {
    close: 'Mechie cron',
    title: 'Ọrụ akwadoro',
    search: 'Chọọ ọrụ cron...',
    loading: 'Na-ebu ọrụ cron...',
    states: {
      enabled: 'Agbanyere',
      scheduled: 'Akwadoro',
      running: 'Na-agba',
      paused: 'Akwụsịtụrụ',
      disabled: 'Agbanyụrụ',
      error: 'Njehie',
      completed: 'Emechara'
    },
    deliveryLabels: {
      local: 'Desktọpụ a',
      email: 'Ozi-elektronik',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    resume: 'Malite cron ọzọ',
    pause: 'Kwụsịtụ cron',
    resumeTitle: 'Malite ọzọ',
    pauseTitle: 'Kwụsịtụ',
    triggerNow: 'Kpalite ugbu a',
    edit: 'Dezie cron',
    deleteTitle: 'Hichapụ ọrụ cron?',
    deleteDescPrefix: 'Nke a ga-ewepụ',
    deleteDescSuffix: 'kpamkpam. Ọ ga-akwụsị ịgba ọkụ ozugbo.',
    deleting: 'Na-ehichapụ...',
    resumed: 'Emeghachiri cron',
    paused: 'Cron kwụsịtụrụ',
    triggered: 'A kpalitere cron',
    deleted: 'Ehichapụrụ cron',
    created: 'Emepụtara cron',
    updated: 'Emelitere cron',
    failedLoad: 'Ịbudata ọrụ cron dara',
    failedUpdate: 'Ịmelite ọrụ cron dara',
    failedTrigger: 'Ịkpalite ọrụ cron dara',
    failedDelete: 'Ịhichapụ ọrụ cron dara',
    days: {
      '0': 'Sọnde',
      '1': 'Mọnde',
      '2': 'Tuzde',
      '3': 'Wenzde',
      '4': 'Tọzde',
      '5': 'Fraịde',
      '6': 'Satọde',
      '7': 'Sọnde'
    },
    topOfHour: "N'isi awa ọ bụla",
    newCron: 'Cron ọhụrụ',
    emptyDescNew: "Hazie ntụziaka ka ọ gbaa na okwu cron. OpenAmer ga-agba ya ma nyefee nsonaazụ n'ebe ị họrọ.",
    emptyDescSearch: 'Nwaa okwu ọchụchọ sara mbara karị.',
    emptyTitleNew: 'Enwebeghị ọrụ akwadoro',
    emptyTitleSearch: 'Enweghị ihe dabara',
    last: 'Ikpeazụ:',
    next: 'Na-esote:',
    noRuns: 'Enwebeghị mmezu',
    manage: 'Jikwaa',
    showRuns: 'Gosi mmezu',
    hideRuns: 'Zoo mmezu',
    runHistory: 'Akụkọ mmezu',
    actionsTitle: 'Omume ọrụ cron',
    failedSave: 'Enweghị ike ichekwa ọrụ cron',
    editTitle: 'Dezie ọrụ cron',
    createTitle: 'Ọrụ cron ọhụrụ',
    editDesc: 'Melite usoro oge, arịrịọ, ma ọ bụ ebe nnyefe. Mgbanwe ga-emetụta na ọrụ ọzọ.',
    createDesc: 'Hazie arịrịọ ka ọ gbaa na-akpaghị aka. Jiri usoro cron ma ọ bụ okwu nkịtị dị ka "kwa nkeji 15".',
    nameLabel: 'Aha',
    namePlaceholder: 'Nchịkọta ụtụtụ',
    promptLabel: 'Arịrịọ',
    promptPlaceholder: 'Chịkọta eriri Slack m na-agụbeghị ma zitere m ise kacha elu...',
    frequencyLabel: 'Ugboro',
    deliverLabel: 'Nyefee na',
    deliverNeedsHomeChannel: 'Buru ụzọ tọọ ọwa ụlọ',
    modelLabel: 'Ụdị',
    modelDefault: 'Ndabere (ụdị zuru ụwa ọnụ)',
    customScheduleLabel: 'Usoro oge ahaziri iche',
    customPlaceholder: "0 9 * * * ma ọ bụ ụbọchị izu n'elekere 9 nke ụtụtụ",
    customHint: 'Okwu cron, ma ọ bụ ahịrịokwu dị ka "kwa awa" ma ọ bụ "ụbọchị izu n\'elekere 9 nke ụtụtụ".',
    optional: 'Nhọrọ',
    promptRequired: 'Arịrịọ dị mkpa.',
    promptScheduleRequired: 'Arịrịọ na usoro oge dị mkpa.',
    scheduleRequired: 'A chọrọ nhazi oge.',
    scriptOnlyEditHint: 'Ọrụ naanị script (enweghị ntụzịaka AI). ID ọrụ:',
    saveChanges: 'Chekwaa mgbanwe',
    createAction: 'Mepụta cron',
    tabs: {
      jobs: 'Ọrụ',
      blueprints: 'Atụmatụ'
    },
    blueprints: {
      tab: 'Atụmatụ',
      startFrom: 'Malite site na',
      custom: 'Nkeonwe',
      subtitle: 'Usoro akpaka dị njikere',
      dialogDesc: 'Dejupụta nkọwa ma hazie ya.',
      scheduleIt: 'Hazie ya',
      scheduling: 'Na-ahazi...',
      scheduled: 'Atụmatụ ahaziela',
      loading: 'Na-ebu atụmatụ...',
      failedLoad: 'Ibu atụmatụ dara',
      emptyTitle: 'Ọnweghị atụmatụ dị',
      emptyDesc: 'Ọnweghị atụmatụ automation dị na backend a.'
    },
    scheduleLabels: {
      daily: 'Kwa ụbọchị',
      weekdays: 'Ụbọchị ọrụ',
      weekly: 'Kwa izu',
      monthly: 'Kwa ọnwa',
      hourly: 'Kwa awa',
      'every-15-minutes': 'Kwa nkeji 15',
      custom: 'Ahaziri ahazi'
    },
    scheduleHints: {
      daily: "Kwa ụbọchị n'elekere 9:00 nke ụtụtụ",
      weekdays: "Mọnde ruo Fraịdee n'elekere 9:00 nke ụtụtụ",
      weekly: "Kwa Mọnde n'elekere 9:00 nke ụtụtụ",
      monthly: "Ụbọchị mbụ nke ọnwa ọ bụla n'elekere 9:00 nke ụtụtụ",
      hourly: "N'isi awa ọ bụla",
      'every-15-minutes': 'Kwa nkeji 15',
      custom: 'Cron syntax ma ọ bụ asụsụ nkịtị'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ụbọchị ${value}`,
    everyDayAt: time => `K’asa ụbọchị na ${time}`,
    weekdaysAt: time => `Ụbọchị ọrụ na ${time}`,
    everyDayOfWeekAt: (day, time) => `K’asa ${day} na ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ọnwa na ụbọchị ${dayOfMonth} na ${time}`,
    everyHourAt: minute => `K’asa awa na :${minute}`,
    actionsFor: title => `Omume maka ${title}`,
    runOk: 'Ọ dị mma',
    runFailed: 'Ọ dara'
  },
  artifacts: {
    search: 'Chọọ ihe arụpụtara...',
    refresh: 'Megharịa ihe arụpụtara',
    colLocationDefault: 'Ebe',
    colSession: 'Nnọkọ',
    kindImage: 'Onyonyo',
    kindFile: 'Faịlụ',
    kindLink: 'Njikọ',
    chat: 'Mkparịta ụka',
    copyUrl: 'Detuo URL',
    copyPath: 'Detuo ụzọ',
    refreshing: 'Na-emegharị ihe arụpụtara',
    indexing: 'Na-edepụta ihe arụpụtara nnọkọ ọhụrụ',
    tabAll: 'Niile',
    tabImages: 'Onyonyo',
    tabFiles: 'Faịlụ',
    tabLinks: 'Njikọ',
    noArtifactsTitle: 'Ahụghị ihe arụpụtara',
    noArtifactsDesc: 'Onyonyo na mmepụta faịlụ e mepụtara ga-apụta ebe a ka nnọkọ na-emepụta ha.',
    failedLoad: 'Ebudataghị ihe arụpụtara',
    openFailed: 'Mepeghị',
    itemsImage: 'onyonyo',
    itemsLink: 'njikọ',
    itemsFile: 'faịlụ',
    itemsGeneric: 'ihe',
    zero: '0',
    colTitleLink: 'Aha njikọ',
    colTitleFile: 'Aha',
    colTitleDefault: 'Isi okwu / aha',
    colLocationLink: 'URL',
    colLocationFile: 'Ụzọ',
    rangeOf: (start, end, total) => `${start}-${end} n'ime ${total}`,
    goToPage: (itemLabel, page) => `Gaa na ${itemLabel} peeji ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nnọkọ ọhụrụ',
      skills: 'Ikike',
      messaging: 'Ozi',
      artifacts: 'Ihe arụpụtara'
    },
    searchAria: 'Chọọ nnọkọ',
    searchPlaceholder: 'Chọọ nnọkọ…',
    clearSearch: 'Hichapụ ọchụchọ',
    results: 'Nsonaazụ',
    pinned: 'Akpọnyere',
    sessions: 'Nnọkọ',
    cronJobs: 'Ọrụ Cron',
    groupAriaGrouped: "Gosi nnọkọ n'otu ndepụta",
    groupAriaUngrouped: 'Chịkọta nnọkọ site na oghere ọrụ',
    showProjects: 'Gosi ọrụ',
    showSessions: 'Gosi nnọkọ',
    groupTitleGrouped: 'Tọpụ nnọkọ',
    groupTitleUngrouped: 'Chịkọta site na oghere ọrụ',
    allPinned: 'Ihe niile ebe a apịnịrị. Wepụ mkparịta ụka na pịn ka ọ pụta na ndị na-adịbeghị anya.',
    shiftClickHint: 'Pịa Shift na mkparịta ụka iji pịn',
    noWorkspace: 'Enweghị oghere ọrụ',
    noProject: 'Enweghị ọrụ',
    projectEmpty: 'Enweghị nnọkọ ka',
    noSessions: 'Enweghị nnọkọ ka',
    projects: {
      sectionLabel: 'Ọrụ',
      newButton: 'Ọrụ ọhụrụ',
      createTitle: 'Ọrụ ọhụrụ',
      createDesc: 'Nye oghere ọrụ aha ma tinye otu ma ọ bụ karịa folda.',
      renameTitle: 'Nyegharịa aha ọrụ',
      addFolderTitle: 'Tinye folda',
      namePlaceholder: 'dịka Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Echiche',
      ideaPlaceholder: 'Gịnị bụ isi okwu ọrụ a? (echekwara na IDEA.md)',
      ideaGenerate: 'Mepụta echiche',
      ideaGenerating: 'Na-emepụta…',
      ideaShuffle: 'Gwakọta ndebiri',
      noFolders: 'Enwebeghị folda agbakwunyere.',
      addFolder: 'Tinye folda',
      primaryBadge: 'isi',
      removeFolder: 'Wepụ',
      create: 'Mepụta',
      menu: 'Omume ọrụ',
      menuRename: 'Nyegharịa aha',
      menuAppearance: 'Ọdịdị',
      noColor: 'Enweghị agba',
      menuAddFolder: 'Tinye folda',
      menuSetActive: 'Tọọ ka ọ na-arụ ọrụ',
      menuDelete: 'Hichapụ',
      reveal: 'Gosipụta na folda',
      copyPath: 'Detuo ụzọ',
      removeFromSidebar: 'Zoo na ogwe akụkụ',
      createFailed: 'Enweghị ike ịmepụta ọrụ',
      staleBackend:
        'Melite backend OpenAmer iji mepụta ọrụ — backend gị ochie karịa ngwa desktọpụ a (Ntọala → Mmelite → Backend).',
      deleteConfirm: 'Nke a na-ewepụ ọrụ echekwara na OpenAmer. Faịlụ, git repos, na worktrees agaghị emetụ aka.',
      startWork: 'Worktree ọhụrụ',
      newWorktreeTitle: 'Worktree ọhụrụ',
      newWorktreeDesc: 'Kpọọ alaka maka worktree a.',
      branchPlaceholder: 'dịka ọmụmaatụ my-feature',
      baseBranchPlaceholder: 'Chọọ alaka…',
      baseBranchNone: 'Ahụghị alaka ọ bụla',
      startWorkFailed: 'Enweghị ike ịmepụta worktree',
      convertBranch: 'Tụgharịa alaka…',
      convertBranchTitle: 'Tụgharịa alaka',
      convertBranchDesc: 'Mepee alaka ndị a checked-out, ma ọ bụ mepụta worktree maka alaka nweere onwe.',
      convertBranchPlaceholder: 'Chọọ alaka…',
      convertBranchInstead: 'Tụgharịa alaka dị adị',
      branchOpenExisting: 'mepee',
      branchSwitchHome: 'gbanwee ụlọ',
      branchCreateWorktree: 'worktree ọhụrụ',
      branchesLoading: 'Na-ebu alaka…',
      noBranches: 'Ahụghị alaka ọ bụla',
      removeWorktree: 'Wepụ worktree',
      removeWorktreeFailed: 'Enweghị ike iwepụ worktree (mgbanwe a na-emebeghị commit?)',
      removeWorktreeConfirm:
        'Wepụ ya na git (na-ehichapụ ndekọ worktree; alaka ahụ ga-anọgide), ma ọ bụ zoo lane ahụ na sidebar ma hapụ worktree na diski.',
      removeWorktreeDirty:
        "Worktree a nwere mgbanwe a na-emebeghị commit. Wepụ ya n'ike (na-atụfu mgbanwe ndị ahụ), ma ọ bụ zoo lane ma debe ya na diski.",
      forceRemove: "Wepụ n'ike",
      back: 'Ọrụ niile',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Mepee ${label}`,
      reorder: label => `Hapụ ${label} n'usoro`,
      toggle: label => `Gbanwee sessions ${label}`
    },
    loading: 'Na-ebu…',
    loadMore: 'Bụkwuo ihe',
    row: {
      pin: 'Tinye ntụtụ',
      unpin: 'Wepụ ntụtụ',
      copyId: 'Detuo ID',
      export: 'Bupụ',
      branchFrom: 'Alaka',
      rename: 'Gbanwee aha',
      archive: 'Chekwaa',
      newWindow: 'Window ọhụrụ',
      hideTabBar: 'Zoo ogwe tab',
      openInNewTab: 'Mepee na tab ọhụrụ',
      openInSplit: 'Mepee na nkewa',
      copyIdFailed: 'Enweghị ike idetuo session ID',
      sessionActions: 'Omume nnọkọ',
      sessionRunning: 'Nnọkọ na-agba',
      needsInput: 'Chọrọ ntinye gị',
      waitingForAnswer: 'Na-eche azịza gị',
      finishedUnread: 'Emechara — agụghị',
      backgroundRunning: 'Ọrụ ndabere na-agba',
      renamed: 'Agbanweela aha',
      renameFailed: 'Ịgbanwe aha dara',
      renameTitle: 'Gbanwee aha nnọkọ',
      renameDesc: 'Nye mkparịta ụka a aha a na-echeta. Hapụ efu iji kpochapụ.',
      untitledPlaceholder: 'Nnọkọ na-enweghị aha',
      ageNow: 'ugbu a',
      ageDay: 'ụb',
      ageHour: 'awa',
      ageMin: 'nkej',
      actionsFor: title => `Omume maka ${title}`,
      handoffOrigin: platform => `Enyefere site na ${platform}`,
      ownedByProfile: profile => `Profaịl: ${profile}`,
      untitledChat: id => `Mkparịta ụka ${id}`
    },
    dateDivider: {
      today: "N'isi ụbọchị taa",
      yesterday: 'Ụnyaahụ',
      thisWeek: "N'isi izu a",
      lastWeek: 'Izu gara aga',
      thisMonth: "N'isi ọnwa a"
    },
    noMatch: query => `Ọ dịghị session dabara na “${query}”.`,
    newSessionIn: label => `Session ọhụrụ na ${label}`,
    showMoreIn: (count, label) => `Gosi ${count} ndị ọzọ na ${label}`,
    loadCount: step => `Bunye ${step} ọzọ`
  },
  composer: {
    message: 'Ozi',
    placeholderStarting: 'Na-amalite OpenAmer...',
    placeholderReconnecting: 'Na-ejikọghachi na OpenAmer…',
    placeholderFollowUp: 'Zipu ozi nsochi',
    startVoice: 'Malite mkparịta ụka olu',
    queueMessage: "Tinye ozi n'ahịrị",
    steer: 'Duzie ọsọ dị ugbu a',
    stop: 'Kwụsị',
    send: 'Zipu',
    speaking: 'Na-ekwu okwu',
    transcribing: 'Na-detuo okwu',
    thinking: 'Na-eche echiche',
    muted: 'Agbachiri olu',
    listening: 'Na-ege ntị',
    muteMic: 'Gbanyụọ igwe okwu',
    unmuteMic: 'Gbanwuo igwe okwu',
    stopListening: 'Kwụsị ige ntị ma zipu',
    stopShort: 'Kwụsị',
    endConversation: 'Kwụsị mkparịta ụka olu',
    endShort: 'Kwụsị',
    stopDictation: 'Kwụsị ndetu okwu',
    hotkeyDescs: {
      'composer.sendNewline': 'ziga · Shift+Enter maka ahịrị ọhụrụ',
      'composer.sendQueued': "ziga ntụgharị ọzọ dị n'ahịrị",
      'keybinds.openPanel': 'ụzọ mkpirisi ahụigodo niile',
      'composer.cancel': 'mechie popover · kagbuo ọsọ',
      'composer.history': 'tụgharịa popover / akụkọ ihe mere eme',
      'composer.mention': 'rụtụ aka na faịlụ, folda, urls, git',
      'composer.slash': 'palette iwu slash',
      'composer.help': 'enyemaka ngwa ngwa a (delete iji mechie)'
    },
    attachUrlTitle: 'Tinye URL',
    attachUrlDesc: 'OpenAmer ga-eweta ibe ahụ ma tinye ya dị ka ihe ndabere maka ntụgharị a.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Tinye URL zuru ezu, dịka ọmụmaatụ',
    attach: 'Tinye',
    attachmentOnly: 'Ntụgharị naanị mgbakwunye',
    emptyTurn: 'Ntụgharị tọgbọrọ chakoo',
    editingInComposer: 'Na-edezi na composer',
    editingQueuedInComposer: "Na-edezi ntụgharị dị n'ahịrị na composer",
    queueEdit: 'Dezie',
    queueSendNext: 'Ọzọ',
    queueSend: 'Ziga',
    queueDelete: 'Hichapụ',
    queueResume: 'Maliteghachi',
    queueResumeTip: "Akwụsịrị site na Stop — maliteghachi iziga ntụgharị ndị dị n'ahịrị",
    transcribingDictation: 'Na-edekọ okwu a na-ekwu',
    voiceDictation: "Ndekọ okwu n'olu",
    speakReplies: "Gụọ azịza n'olu",
    stopSpeakingReplies: "Kwụsị ịgụ azịza n'olu",
    lookupLoading: 'Na-achọ…',
    lookupNoMatches: 'Enweghị ihe dabara.',
    lookupTry: 'Nwaa',
    lookupOr: 'ma ọ bụ',
    commonCommands: 'Iwu ndị a na-ahụkarị',
    hotkeys: 'Igodo mkpirisi',
    helpFooter: 'na-emepe panel zuru ezu · backspace na-emechi',
    commandDescs: {
      '/help': 'ndepụta zuru ezu nke iwu + igodo mkpirisi',
      '/clear': 'malite nnọkọ ọhụrụ',
      '/resume': "gaa n'ihu nnọkọ gara aga",
      '/details': 'jikwaa ọkwa nkọwa ndekọ okwu',
      '/copy': 'detuo nhọrọ ma ọ bụ ozi onye enyemaka ikpeazụ',
      '/quit': 'pụọ na openamer'
    },
    snippetsTitle: 'Iberibe nkwalite',
    snippetsDesc: "Họrọ nkwalite mmalite iji tụba n'ime igbe ederede.",
    dropFiles: 'Tụba faịlụ iji tinye',
    dropSession: 'Tụba iji jikọọ mkparịta ụka a',
    snippets: {
      codeReview: {
        label: 'Nyocha koodu',
        description: 'Nyochaa mgbanwe dị ugbu a maka nlọghachi azụ, ọnọdụ nsọtụ echefuru, na ule na-efu.',
        text: 'Biko nyochaa nke a maka mmejọ, nlọghachi azụ, na ule na-efu.'
      },
      implementationPlan: {
        label: 'Atụmatụ mmejuputa',
        description: 'Tụpụta ụzọ tupu imetụ koodu aka ka ndịiche ahụ lekwasị anya.',
        text: 'Biko mepụta atụmatụ mmejuputa dị nkenke tupu ịgbanwe koodu.'
      },
      explainThis: {
        label: 'Kọwaa nke a',
        description: 'Kọwaa otú koodu ahọpụtara si arụ ọrụ ma jikọọ na faịlụ ndị isi.',
        text: 'Biko kọwaa otú nke a si arụ ọrụ ma rụtụ aka na faịlụ ndị isi.'
      }
    },
    queueStuckTitle: "Ozi dị n'ahịrị ezipụghị",
    queueStuckBody: "Ntụgharị dị n'ahịrị nọgidere na-ada n'izipu. Ọ ka dị n'ahịrị — nwaa izipu ya ọzọ.",
    previewUnavailable: 'Nlele mbụ adịghị',
    dictating: "Na-ede n'olu",
    preparingAudio: 'Na-akwado ọdịyo',
    speakingResponse: 'Na-ekwu nzaghachi',
    readingAloud: "Na-agụ n'olu",
    themeSuggestions: 'Aro isiokwu desktọpụ',
    noMatchingThemes: 'Enweghị isiokwu dabara.',
    themeTryPre: 'Nwaa',
    themeTryPost: '.',
    attachLabel: 'Gbakwunye',
    files: 'Faịlụ…',
    folder: 'Folda…',
    images: 'Onyonyo…',
    pasteImage: 'Mado onyonyo',
    promptSnippets: 'Iberibe okwu nkwalite…',
    tipPre: 'Ndụmọdụ: pịnye',
    tipPost: "iji zoo aka na faịlụ n'ahịrị.",
    url: 'URL…',
    wakingProfile: profile => `Na-eteta ${profile}…`,
    newSessionPlaceholders: [
      'Gịnị ka anyị na-ewu?',
      'Nye OpenAmer ọrụ',
      "Gịnị dị gị n'uche?",
      'Kọwaa ihe ị chọrọ',
      'Gịnị ka anyị ga-edozi?',
      'Jụọ ihe ọ bụla',
      'Malite na ebumnobi'
    ],
    followUpPlaceholders: [
      'Ziga nkwughachi',
      'Tinye ihe ndị ọzọ gbara ya gburugburu',
      'Mezie arịrịọ ahụ',
      'Gịnị na-esote?',
      "Gaa n'ihu",
      "Kwalite ya n'ihu",
      "Mezie ma ọ bụ gaa n'ihu"
    ],
    queued: count => `${count} Na-eche`,
    queuedPaused: count => `${count} Na-eche — kwụsịtụrụ`,
    attachments: count => `${count} mgbakwunye${count === 1 ? '' : 's'}`,
    previewLabel: label => `Nlele ${label}`,
    couldNotPreview: label => `Enweghị ike ịlele ${label}`,
    removeAttachment: label => `Wepu ${label}`,
    promptLab: {
      title: 'Ụlọ nyocha ntụziaka',
      description: "Chọọ, gagharịa n'isiokwu, ma ọ bụ chekwaa ntụziaka gị.",
      searchPlaceholder: 'Chọta ntụziaka',
      saved: 'Ntụziaka echekwara',
      savedEmpty: 'Enweghị ntụziaka echekwara ka',
      topicsTitle: 'Isiokwu',
      showLess: 'Gosi ntakịrị',
      showMore: 'Gosi karịa',
      filterAll: 'Niile',
      filterCore: 'OpenAmer',
      filterOwn: 'Nke m',
      empty: 'Enweghị ntụziaka dabara',
      emptyHint: 'Họrọ isiokwu ọzọ ma ọ bụ kpochapụ ọchụchọ.',
      newPrompt: 'Ntụziaka ọhụrụ',
      newPromptTitle: 'Aha',
      newPromptBody: 'Ederede ntụziaka nwere [ebe nnọchi]',
      savePrompt: 'Chekwaa ntụziaka',
      cancelPrompt: 'Kagbuo',
      bookmark: 'Debe akara ntụziaka',
      unsavePrompt: 'Wepụ akara',
      removePrompt: 'Hichapụ ntụziaka',
      suggestedByCore: 'OpenAmer tụrụ aro',
      createdByYou: 'Ị mepụtara ya',
      insertHint: "na ntụziaka na-etinye ya n'ime ebe ide ihe",
      topics: {
        analyze: 'Nyochaa',
        ask: 'Jụọ',
        assist: 'Nyere aka',
        followUp: 'Soro ya',
        code: 'Koodu',
        create: 'Mepụta',
        edit: 'Dezie',
        learn: 'Mụta',
        optimize: 'Meziwanye',
        personalize: 'Hazie nkeonwe',
        prepare: 'Kwadebe',
        troubleshoot: 'Chọpụta nsogbu'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Tụnyere nyocha AI na-enyere aka na nyocha aka maka [purpose]: ike, ebe ọ na-ahụghị, na usoro nke na-emeri n'ọnọdụ nke ọ bụla.",
          title: 'Tụnyere AI na nyocha aka'
        },
        'compare-options': {
          body: "Depụta uru na ọghọm nke [Option A] na [Option B] maka [project] n'otu ụkpụrụ, wee tụọ aro otu ya na ihe mere.",
          title: 'Tụlee nhọrọ A na B'
        },
        'compare-history': {
          body: "Tụnyere otú [projects or approaches] siri rụọ ọrụ n'ime [time range], wepụta ihe mmụta ndị ka bara uru.",
          title: 'Tụnyere arụmọrụ gara aga'
        },
        'summarize-differences': {
          body: "Chịkọta isi ọdịiche dị n'etiti [tool 1] na [tool 2] maka [use case] na tebụl: ike, ụgwọ, mgbalị, ihe egwu.",
          title: 'Chịkọta ọdịiche ngwá ọrụ'
        },
        'root-cause': {
          body: 'Nyochaa [symptom] wee kewaa isi ihe kpatara ya na mmetụta ya. Maka echiche ọ bụla, kpọọ nlele ga-egosi na ọ bụghị eziokwu.',
          title: 'Kewaa ihe kpatara na mgbaàmà'
        },
        'measure-claim': {
          body: 'Nkwupụta m bụ [claim]. Kọwaa kpọmkwem ihe nlele ga-egosi na ọ bụ eziokwu ma ọ bụ ụgha, wee mee ya ma kọọ ọnụọgụgụ.',
          title: 'Gbanwee nkwupụta ka ọ bụrụ ihe nlele'
        },
        'clarify-scope': {
          body: 'Tupu i mejuputa [task], jụọ m ajụjụ ise ndị azịza ha ga-agbanwe imewe ahụ kacha.',
          title: 'Kọwaa nke ọma tupu i wuo'
        },
        'challenge-assumptions': {
          body: 'Kwuocha mkpa ọtụla onye ọ anyị na-eme maka [area]. Markee nke a anyị na-emeka ihe aka na nke a bụ atamata.',
          title: 'Kpọta mkpa ọtụla ezoro'
        },
        'whats-missing': {
          body: "Kedu ihe na-efu ebe a ka a ga-akpọ [goal] ka emesịrị? Kwuocha oghiri n'ime ihe aka, ulemma, akwụkwọ na njikọ njehie nke ọ dị iche.",
          title: 'Kedu ihe na-akọrụghị'
        },
        'decision-record': {
          body: "Dee akụkọ mkpechi dị mkpa n'ime [decision]: ihe mere, nhọrọ tụọrị, nhọrọ, ihe si n'ime ya, na ihe ga-atụghata ya.",
          title: 'Dee akụkọ mkpechi'
        },
        'second-opinion': {
          body: "Jiri ọ dị ka onye na-enweghị ntụkọrọ na-eme [plan or code]. Ebee ka ị ga-atụ akụkụ na-agbadata ebe ahụ, na kedu ihe bụ ọkpụrụ nchekwa dị ọtụtụ n'ihu n'ya?",
          title: 'Nweta ebe ọzọ'
        },
        'plan-my-day': {
          body: "Hazighị ọrụ na-emeghe n'ime ọrụ a site na mba ụfọdụ, wee họrọ atọ ọtụtụ ihe ọ ga-eme taa, na ihe mere maka nke ọ bụ ọ dị.",
          title: 'Dee atụ ụbọchị m'
        },
        'summarize-thread': {
          body: "Nkechi okwu a: mkpechi emere, ajụjụ na-emeghe, na ihe ga-eme ọzọ. Jiri n'okpuru 150 okwu.",
          title: 'Nkechi ọzọ okwu a'
        },
        'draft-reply': {
          body: 'Dee nzaghị dị [message] na ọnụdụ m: dị mkpa, dị ezi, enweghị ihe ọtụrụ. Kwuocha ihe ọ dị otu ọ ga-achọrụ m na ha.',
          title: 'Dee nzaghị'
        },
        checklist: {
          body: "Họta [goal] ka ọ bụrụ nke dọrị edo na nwere ọzọ nlaka n'ime ihe ọ bụla, ka ọ dị ọtụtụ ike ị ga-akpọ emesịrị na-enweghị ihe aka.",
          title: 'Họta nke a ka ọ bụrụ nke dọrị edo'
        },
        'meeting-notes': {
          body: 'Họta nkezi a ka ọ bụrụ ihe ọ ga-eme, nwere onye ọ nwere na nzọ ọzọ, wee kwuocha ihe na-atụghị ọzọ.',
          title: 'Nkezi ka ihe ọ ga-eme'
        },
        'resume-work': {
          body: 'Readela ọnọdụ ugbu a nke ọrụ a, gwa m kpọrụ ebe anyị kwụsịrị, ihe a na-emeka ihe aka, na nzọ ọzọ otu.',
          title: 'Laghata ebe anyị kwụsịrị'
        },
        'find-open-todos': {
          body: "Chọta n'ime ọrụ a maka TODO, FIXME na ụzọ koodu na-agbụghị, wee ha rank ha site na ihe ọ ga-eme ma ọ bụrụ na a hapụ ha.",
          title: 'Chọta ndị na-emeghe'
        },
        'recap-session': {
          body: "Nkechi nnọkọ nke ọzọ n'elu [topic]: ihe gbanweere na diski, ihe na-akpọrụrụ naanị, na ihe na-achọrụrụ ihe aka ọzọ.",
          title: 'Nkechi nnọkọ nke ọzọ'
        },
        'catch-up-changes': {
          body: "Gwa m ihe gbanweere n'ime repo a mgbe [date or commit], wee hapụ mgbanwe n'ime ọrụ site na mgbanwe koodu n'akụkụ na nhọrọ edo.",
          title: 'Legharị mgbanwe ndị ahụ'
        },
        'restore-context': {
          body: 'Rụọ okwu m maka [task] site na repo na ntụgharị: ihe ọ na-eme, otu e si eyere ya ntụle, na ebe ọ na-akpọ mgbe niile.',
          title: 'Wezigha okwu m'
        },
        'code-review': {
          body: 'Nyochaa mgbanwe ugbu a maka regressions, edge cases ndị efu na ụdị ntụle ndị na-enweghị. Report ihe ị chọpụtara site na severity, na faịlụ na ahịrị ya.',
          title: 'Nyocha koodu'
        },
        'implementation-plan': {
          body: 'Dee usoro mmepe mkpirikpi tupu ị metụ koodu aka: faịlụ, usoro mgbanwe, ihe egwu, na otu e si nyochaa nke each step.',
          title: 'Usoro mmepe'
        },
        'explain-this': {
          body: 'Kọwaa otu nke a si arụ ọrụ ma gosie m faịlụ ndị dị mkpa: entry point, data flow, na akụkụ na-enweghị mmetụta.',
          title: 'Kọwaa koodu a'
        },
        'write-tests': {
          body: 'Dee ntụle ndị mgbanwe a na-enweghị, gụnyere otu na-anaghị arụ ọrụ tupu nrume. Mea ha ma gosie nsonaazụ ya.',
          title: 'Dee ntụle ndị na-enweghị'
        },
        'find-bug': {
          body: "Chọpụta ihe kpatara [symptom] ji mee. Mepee otu hypothesis n'otu oge, gbaa ya ume ma ọ bụ gbuo ya site na nyocha, mgbe ahụ ka ị gbanwee koodu.",
          title: 'Chọpụta bug ahụ'
        },
        'tighten-diff': {
          body: 'Belata mgbanwe a ka ọ bụrụ diff kacha nta nke na-enye ntuziaka maka nsogbu ahụ. Dee ihe ị ga-ewepụ na ihe kpatara ya.',
          title: 'Kee diff ahụ obere'
        },
        'scaffold-feature': {
          body: 'Rụọ [feature] site na njem: data model, entry point, ntụle na akwụkwọ nduzi. Gụnyere aha faịlụ ọ bụla ị mepụtara.',
          title: 'Rụọ feature'
        },
        'write-readme': {
          body: 'Dee README maka project a: ihe ọ na-eme, otu e si agba ya, otu e si nyochaa na ọ na-arụ ọrụ, na oke ndị a maara.',
          title: 'Dee README'
        },
        'api-endpoint': {
          body: 'Tinye endpoint maka [resource]: route, validation, error cases na ntụle maka nke each case. Soro usoro ndị dị',
          title: 'Tinye endpoint'
        },
        'ui-component': {
          body: 'Rụọ [component] site na primitives ndị dị: states maka loading, empty, error na full, na njem keyboard.',
          title: 'Rụọ UI component'
        },
        'sample-data': {
          body: 'Meputa data sample nke kwesịrị ekwesị maka [entity]: 20 rows nke na-egosi edge cases UI ga-agba mbọ ịdị.',
          title: 'Meputa data sample'
        },
        'rename-across': {
          body: 'Jọọ [old name] ka [new name] ebe ọ bụ ebe a na-akpọ ya, gụnyere nchọpụta, akwụkwọ na nhọọ. Gịnị nchọpụta tupu ịgbanwe.',
          title: 'Jọọ na koodu niile'
        },
        'extract-function': {
          body: 'Wụọ [block] ka ọ bụrụ ọrụ nke were aha nwere nchọpụta. Nọọ mma dịka ọ dị ma kọọ ihe mere nke aha kọọrụ.',
          title: 'Wụọ ọrụ'
        },
        'migrate-api': {
          body: 'Ịbanye [call site] gaa na [new API]. Nọọ niile dị ọrụ dị ọtụtụ ma nwoke ha niile nwere nchọpụta.',
          title: 'Ịbanye na API ọhụrụ'
        },
        'update-deps': {
          body: 'Melite [dependency] ka ọ bụrụ ụdị ọhụrụ dịka ya, gbaa nchọpụta, ma gịnị ihe mere na nke a mere ya.',
          title: 'Melite nchọọdụ'
        },
        'format-pass': {
          body: 'Gbaa nhọrọ ahụ na [path] dịka ọrụ dị ọtụtụ ka mgbanwe ọzọ dị ọhụrụ dịka ọ dịrị ọgụgụ. Gịnị ihe mere na nke a naanị nhọrọ ahụ.',
          title: 'Ịgụọ ahụ naanị'
        },
        'tour-codebase': {
          body: "Nye m ọkọ ntọaka akwụkwọ nke koodu a: ise faịlụ ase explains ya kama, n'ime ọrụ dị mma, otu ahụrụ maka onye ọ bụla.",
          title: 'Ịgbaa ntọaka koodu'
        },
        'teach-concept': {
          body: 'Kụọ m [concept] site na ihe m na-akọ banyere [related thing], nwere otu atụ anya na otu ọgbọ.',
          title: 'Kụọ m echere'
        },
        'trace-dataflow': {
          body: 'Soro [value] site ebe ọ banye na sistemu ruo ebe a na-echekwa ya na igbu ya. Kpọta ọzọ ọ bụla site na faịlụ na ọrụ.',
          title: 'Soro mmempe data'
        },
        'quiz-me': {
          body: 'Kpọtụ m ajụjụ [topic] ise ajụjụ na-eme ka anyị dị ike, mgbe ahụ kọọ ihe m na-aghaghị.',
          title: 'Kpọtụ m ajụjụ'
        },
        'reading-list': {
          body: 'Nye m nchọpụta akwụkwọ dị mkpa na [topic]: ebe mmadụnke mbụ, maka onye ọ bụla ihe ọ na-anya na ihe ọ na-aghaghị ịnya.',
          title: 'Ịrụ nchọpụta akwụkwọ'
        },
        'profile-hotpath': {
          body: 'Bụrụ [path or function] ma kpọta atọọ ọtụtụ atọ na nke ukwuu na nọọrụ. Agbanwe ihe ọ bụla ruo mgbe a na-eme nchọpụta ọzọ.',
          title: "Bụrụ ọzọ na-akpọ n'ime"
        },
        'reduce-tokens': {
          body: "Belata ọnụgụ token nke [prompt or request] site n'ime ọzọ na-aghaghị ịtọghata ihe na-agbanwe answere. Gịnị ihe dị mbụ na ihe dị mgbe.",
          title: 'Belata ọnụgụ token'
        },
        'cache-plan': {
          body: 'Tọghata cache nke [call]: key, invalidation, ihe ọrụ na ọ bụrụ ochie, na nchọpụta na-eme ka ọ gịnị ọ bụla ọhụrụ ochie.',
          title: 'Tinye cache'
        },
        'query-tuning': {
          body: 'Mee ka [query] gbaa ọsọ ọsọ ma gosie usoro tupu na mgbe e mechara. Ọ bụrụ na usoro ahụ agbanweghị, kwuo ya ma kwụsị.',
          title: 'Hapụ query ahụ'
        },
        'bundle-size': {
          body: "Kọwaa ihe mere [bundle] ji baa ukwu site na [size] ma wepụ ya n'enweghị mgbanwe na omume. Gosi difference size ahụ.",
          title: 'Belata bundle ahụ'
        },
        'set-tone': {
          body: "Site ugbu a zaa na [tone, e.g. blunt and short]. Debe koodu na commits n'asụsụ Bekee.",
          title: 'Hapụ tone ahụ'
        },
        'set-format': {
          body: "Zaa site na nsonaazụ mbụ, mgbe ahụ dee aha atụleghị karịrị ahịrị atọ. Enweghị preamble, enweghị nchịkọta n'ikpeazụ.",
          title: 'Hapụ usoro nzaghachi'
        },
        'define-boundaries': {
          body: "Cheta ụkpụrụ ndị a maka project a: mgbe niile [mee nke a], ọtọghị mgbe niile [mee nke ahụ]. Jiri ha mee ihe n'enweghị ịjụjụ ọzọ.",
          title: 'Kọwaa ihe a ga-eme na ihe a gaghị eme'
        },
        'remember-context': {
          body: "Debe nke a dịka okwu na-adịgide: [fact]. Jiri ya mee ihe na session ndị na-abịa n'enweghị ịjụjụ.",
          title: 'Cheta okwu a'
        },
        'explain-my-style': {
          body: 'Gụọ ozi m nke ikpeazụ ma kọwaa usoro ọrụ m na isi ise, mgbe ahụ gwa m ihe ị ga-agbanwe iji dabere na ya.',
          title: 'Gụọ style m'
        },
        'release-checklist': {
          body: 'Dee checklist release maka [version]: ihe a nyocharala, ihe ga-apụ, ihe a kwupụtara, na rollback trigger.',
          title: 'Checklist release'
        },
        'migration-plan': {
          body: "Dee usoro migration maka [change]: usoro steps, ihe na-agba ugboro abụọ n'udo, na otu e si nyochaa stage each.",
          title: 'Usoro migration'
        },
        'test-plan': {
          body: 'Dee usoro ntụle maka [feature]: cases ndị dị mkpa, otu ntụle maka each, na nke ị ga-ede mbụ.',
          title: 'Usoro ntụle'
        },
        'risk-register': {
          body: 'Dee ihe egwu nke [plan] na likelihood, impact na signal kacha ọnụ ala maka each.',
          title: 'Register ihe egwu'
        },
        'rollback-plan': {
          body: 'Dee usoro rollback maka [change]: steps kpọrọ nkpọrọ laghachi, data ndị ga-adị, na otu e si gosi na rollback ahụ rụrụ ọrụ.',
          title: 'Usoro rollback'
        },
        'debug-repro': {
          body: 'Wuo ihe nlere kacha nta nke [bug] ma gosi na ọ na-ada. Enweghị ndozi tupu ihe nlere ahụ aghọọ ihe a pụrụ ịtụkwasị obi.',
          title: 'Wuo ihe nlere'
        },
        'read-stacktrace': {
          body: "Gụọ usoro stack a, kpọọ aha freemu mbụ nke anyị, ma kwuo ọnọdụ koodu nọ na ya n'oge ahụ.",
          title: 'Gụọ usoro stack'
        },
        'flaky-test': {
          body: 'Chọpụta ihe mere [test] ji agbanwe agbanwe: oge, ọnọdụ nkekọrịta ka ọ bụ gburugburu? Kọọ ihe akaebe, mezie ihe kpatara ya.',
          title: 'Dọọ ule na-agbanwe agbanwe'
        },
        'env-diff': {
          body: 'Tụnyere gburugburu ebe [thing] na-arụ ọrụ na nke ọ na-ada: nsụgharị, ụzọ, mgbanwe gburugburu, ikike.',
          title: 'Tụnyere gburugburu'
        },
        'recover-state': {
          body: "Ọnọdụ a mebiri emebi: [symptom]. Chọpụta ihe ka dị mma, chekwaa ya, wee dozie ya n'otu nzọụkwụ a pụrụ ịnwapụta n'otu oge.",
          title: 'Weghachi ọnọdụ mebiri emebi'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ndị ọrụ',
    running: 'Na-agba',
    stop: 'Kwụsị',
    dismiss: 'Wepụ',
    coding: {
      title: 'Osisi ọrụ',
      noBranch: 'Enweghị alaka',
      detached: 'ewepụtara',
      clean: 'Dị ọcha',
      review: 'Nyochaa',
      close: 'Mechie',
      openChanges: 'Mepee mgbanwe',
      openFile: 'Mepee faịlụ',
      stage: 'Debe',
      unstage: 'Wepụ',
      stageAll: 'Debe niile',
      viewAsTree: 'Lelee dị ka osisi',
      viewAsList: 'Lelee dị ka ndepụta',
      revert: 'Weghachite',
      revertAll: 'Weghachite niile',
      revertConfirm: "Tụfuo mgbanwe na faịlụ a ma weghachite ya n'ọnọdụ e debanyere? Enweghị ike iweghachi nke a.",
      revertAllConfirm: "Tụfuo mgbanwe ọ bụla ma weghachite faịlụ n'ọnọdụ e debanyere? Enweghị ike iweghachi nke a.",
      staged: 'Edebere',
      noChanges: 'Enweghị mgbanwe',
      notRepo: 'Ọ bụghị ebe nchekwa git',
      noDiff: 'Enweghị ọdịiche ịgosi',
      scopeUncommitted: 'Edebanyeghị',
      scopeBranch: 'Alaka',
      scopeLastTurn: 'Ntụgharị ikpeazụ',
      commit: 'Kọmiti',
      commitAndPush: 'Kọmiti & Kwalite',
      generateCommitMessage: 'Mepụta ozi kọmiti',
      stopGenerating: 'Kwụsị imepụta',
      createPr: 'Mepụta PR',
      openPr: 'Meghee PR',
      ghMissing: 'Wụnye GitHub CLI (gh) wee banye iji meghee PR',
      agentShip: 'Gwa OpenAmer ka o meghee PR',
      agentShipPrompt:
        'Nyochaa mgbanwe ndị dị ugbu a, kọmiti ha na ozi kọmiti ọkọlọtọ doro anya, kwalite alaka ahụ, ma meghee arịrịọ nbanye.',
      newBranch: 'Alaka ọhụrụ',
      worktrees: 'Osisi ọrụ',
      commitPlaceholder: 'Ozi (⌘↵ iji kwado)',
      changed: count => `${count} gbanwere`,
      ahead: count => `${count} n'ihu`,
      behind: count => `${count} n'azụ`,
      branchOffFrom: base => `Alaka ọhụrụ site na ${base}`,
      switchTo: branch => `Gbanwee gaa na ${branch}`,
      switchFailed: branch => `Enweghị ike ịgbanwe gaa na ${branch}`
    },
    background: count => `${count} Ndabere`,
    subagents: count => `${count} Onye enyemaka${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ọrụ ${done}/${total}`,
    exit: code => `pụọ ${code}`
  },
  updates: {
    stages: {
      idle: 'Na-akwadore…',
      prepare: 'Na-akwadore…',
      fetch: 'Na-ebudata…',
      pull: 'Ọ fọrọ nta…',
      pydeps: 'Na-emecha…',
      update: 'Na-emelite OpenAmer…',
      rebuild: 'Na-ewugharị ngwa desktọpụ…',
      restart: 'Na-amaliteghachi OpenAmer…',
      done: 'Mmelite agwụla',
      manual: 'Melite site na terminal gị',
      guiSkew: 'Melite ngwa desktọpụ',
      error: 'Mmelite kwụsịrị nwa oge'
    },
    checking: 'Na-achọ mmelite…',
    checkFailedTitle: 'Enweghị ike ịlele mmelite',
    tryAgain: 'Nwaa ọzọ',
    notAvailableTitle: 'Mmelite adịghị',
    unsupportedMessage: "Ụdị OpenAmer a enweghị ike imelite onwe ya n'ime ngwa ahụ.",
    connectionRetry: 'Lelee njikọ gị ma nwaa ọzọ.',
    latestBody: 'Ị na-eji ụdị kachasị ọhụrụ.',
    latestBodyBackend: 'Backend na-eji ụdị kachasị ọhụrụ.',
    allSetTitle: 'Ị dịla njikere',
    availableTitle: 'Mmelite ọhụrụ dị',
    availableBody: 'Ụdị ọhụrụ nke OpenAmer dị njikere ịwụnye.',
    availableTitleBackend: 'Mmelite backend dị',
    availableBodyBackend: 'Ụdị ọhụrụ nke backend OpenAmer ejikọrọ dị njikere ịwụnye.',
    availableBodyNoChangelog: 'Ụdị ọhụrụ dị njikere. Ndetu mwepụta adịghị maka ụdị nrụnye a.',
    updateNow: 'Melite ugbu a',
    maybeLater: 'Ikekwe mgbe e mesịrị',
    manualTitle: 'Melite site na teminal gị',
    manualBody: "I tinyere OpenAmer site n'ahịrị iwu, yabụ mmelite na-agbakwa ebe ahụ. Mado nke a n'ime teminal gị:",
    manualPickedUp: 'OpenAmer ga-ewere ụdị ọhụrụ ahụ oge ọzọ ị malitere ya.',
    guiSkewTitle: 'Melite ngwa desktọpụ',
    guiSkewBody:
      'Emelitere azụ azụ, ma ngwugwu ngwa desktọpụ a agbanweghị. Melite ma ọ bụ tinyegharịa ngwa desktọpụ OpenAmer (AppImage / .deb / .rpm gị) ka ọ kwekọọ.',
    copy: 'Detuo',
    copied: 'Edeturu',
    done: 'Emechara',
    applyingBody:
      "Onye mmelite OpenAmer na-eweghara na windo nke ya ma mepee OpenAmer ọzọ na-akpaghị aka mgbe ọ mechara. Biko emepegharịla OpenAmer n'onwe gị mgbe ọ na-emelite.",
    applyingBodyBackend:
      'Azụ azụ dịpụrụ adịpụ na-etinye mmelite ahụ ma ga-amalitegharị. OpenAmer na-ejikọghachi na-akpaghị aka mgbe ọ laghachiri.',
    applyingClose: "Windo a ga-emechi ka mmelite na-aga, ma OpenAmer ga-emepeghachi n'onwe ya.",
    errorTitle: 'Mmelite agwụghị',
    errorBody: 'Enweghị nsogbu — ọ nweghị ihe furu efu. Ị nwere ike ịnwale ọzọ ugbu a.',
    notNow: 'Ọ bụghị ugbu a',
    applyStatus: {
      preparing: 'Na-emelite azụ azụ…',
      pulling: 'Azụ azụ na-emelite…',
      restarting: 'Azụ azụ na-amalitegharị iji buo mmelite…',
      notAvailable: 'Mmelite adịghị maka azụ azụ a.',
      failed: 'Mmelite azụ azụ dara.',
      noReturn: "Backend alọghachighị n'ịntanetị. Mmelite ahụ nwere ike ọ gaghị emecha — lelee host backend."
    },
    appErrors: {
      updateLocked:
        'Akagburu mmelite: windo OpenAmer ọzọ ma ọ bụ terminal na-agba openamer na-egbochi nwụnye a imechi. Mechie ya ma nwaa ọzọ.',
      updateFailed: 'Mmelite ahụ emechaghị. Echegbula — ọ nweghị ihe furu efu. Ị nwere ike nwaa ọzọ ugbu a.'
    },
    moreChanges: count => `+ Agụnyere ${count} mgbanwe ọzọ${count === 1 ? '' : 's'}.`
  },
  install: {
    stageStates: {
      pending: 'Na-echere',
      running: 'Na-awụnye',
      succeeded: 'Emechara',
      skipped: 'Ehapụrụ',
      failed: 'Dara ada'
    },
    oneTimeTitle: 'OpenAmer chọrọ nwụnye otu oge',
    installCommand: 'Iwu nwụnye',
    copyCommand: 'Detuo iwu',
    viewDocs: 'Lee akwụkwọ nwụnye',
    installTo: 'Ga-awụnye na',
    retryAfterRun: 'Agbaala m ya -- nwaa ọzọ',
    setupChoiceTitle: 'Hazie OpenAmer Desktop',
    setupChoiceDesc: 'Jikọọ ngwa a na gateway OpenAmer ị na-agba ugbu a, ma ọ bụ wụnye OpenAmer na kọmputa a.',
    connectExistingTitle: 'Jikọọ na OpenAmer dị adị',
    connectExistingShort: 'Jikọọ nke dị adị',
    connectExistingDesc:
      'Jiri backend dị anya nwere token nnọkọ ma ọ bụ banye site na browser. Ọ nweghị nwụnye mpaghara ga-amalite.',
    installLocalTitle: 'Wụnye OpenAmer na kọmputa a',
    installLocalDesc: 'Budata OpenAmer, mepụta gburugburu Python ya, ma gbaa backend na kọmputa a.',
    localStartUnavailable: 'Nwụnye mpaghara enweghị ike ịmalite. Malitegharịa OpenAmer Desktop ma nwaa ọzọ.',
    remoteSetupTitle: 'Jikọọ na OpenAmer dị adị',
    remoteSetupDesc:
      'Tinye URL ọnụ ụzọ gị. OpenAmer Desktop ga-achọpụta ma ọ chọrọ token ma ọ bụ nbanye na ihe nchọgharị.',
    remoteUrlTitle: 'URL ọnụ ụzọ',
    remoteUrlDesc: "Jiri URL ntọala nke ọnụ ụzọ OpenAmer, gụnyere https:// mgbe ọ dị n'ebe dị anya.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Na-achọpụta nkwenye ọnụ ụzọ...',
    probeError: 'Enweghị ike iru ọnụ ụzọ OpenAmer ahụ.',
    identityProvider: 'onye na-enye njirimara gị',
    authTitle: 'Nyocha njirimara',
    authSignedIn: 'Nbanye na ihe nchọgharị emechaala.',
    connected: 'Ejikọtara',
    signIn: 'Banye',
    enterUrlFirst: 'Tinye URL ọnụ ụzọ na mbụ.',
    signInIncomplete: 'Windọ nbanye mechiri tupu nyocha njirimara emechaa.',
    tokenTitle: 'Token nnọkọ',
    tokenDesc: "Mado token nnọkọ site na faịlụ .env nke ọnụ ụzọ dị n'ebe dị anya.",
    pasteSessionToken: 'Mado token nnọkọ',
    incompleteSignInTest: 'Banye tupu ịnwale ọnụ ụzọ a nke OAuth na-eche.',
    incompleteTokenTest: 'Tinye token nnọkọ tupu ịnwale ọnụ ụzọ a.',
    testConnection: 'Nwale njikọ',
    applyRemote: 'Tinye ma jikọọ ọzọ',
    backToSetup: 'Laghachi',
    failedTitle: 'Nwụnye dara',
    settingUpTitle: 'Na-edozi OpenAmer Agent',
    finishingTitle: 'Na-emecha',
    failedDesc:
      "Otu n'ime usoro nwụnye dara. Na Windows, nke a nwere ike ime ma ọ bụrụ na OpenAmer CLI ọzọ ma ọ bụ ihe omume desktọpụ na-agba. Kwụsị ihe omume OpenAmer ọ bụla na-agba, wee nwaa ọzọ. Lelee nkọwa dị n'okpuru ma ọ bụ ndekọ desktọpụ maka ederede zuru ezu.",
    activeDesc:
      'Nke a bụ nhazi otu oge. Ihe nwụnye OpenAmer na-ebudata ihe ndị ọ chọrọ ma na-ahazi igwe gị. Mmalite ndị ọzọ ga-amafe usoro a.',
    fetchingManifest: 'Na-eweta manifest nke ihe nwụnye...',
    error: 'Njehie',
    hideOutput: 'Zoo mpụta ihe nwụnye',
    showOutput: 'Gosi mpụta ihe nwụnye',
    noOutput: 'Enwebeghị mpụta.',
    cancelling: 'Na-akagbu...',
    cancelInstall: 'Kagbuo nwụnye',
    transcriptSaved: 'Echekwara ederede zuru ezu na',
    copiedOutput: 'Eṅomiri!',
    copyOutput: 'ṅomiri mpụta',
    reloadRetry: 'Megharịa ma nwaa ọzọ',
    unsupportedDesc: platform =>
      `Nwụnye akpaaka na mmalite mbụ adịghị na ${platform} ugbu a. Mepee Ogwe Iwu ma gbaa iwu dị n'okpuru, wee malitegharịa ngwa a. Mmalite ndị ọzọ ga-ahapụ nzọụkwụ a.`,
    authNeedsOauth: provider => `Banye na ${provider} tupu ịnwale ọnụ ụzọ a.`,
    signInWith: provider => `Banye na ${provider}`,
    testSucceeded: (baseUrl, version) => `Ejikọrọ na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Emechara ${completed} n'ime ${total} nzọụkwụ`,
    currentStage: stage => ` -- ugbu a: ${stage}`,
    lines: count => `${count} ahịrị${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ka anyị hazie gị na OpenAmer Agent',
    headerDesc: 'Jikọọ onye na-enye model iji malite mkparịta ụka. Ọtụtụ nhọrọ na-ewe otu pịa.',
    preparingInstall: 'OpenAmer na-emecha nwụnye. Nke a na-ewekarị ihe na-erughị otu nkeji na mbido mbụ.',
    starting: 'Na-amalite OpenAmer…',
    lookingUpProviders: 'Na-achọ ndị na-enye ọrụ...',
    collapse: 'Belata',
    otherProviders: 'Ndị na-enye ọrụ ndị ọzọ',
    haveApiKey: 'Enwere m igodo API',
    chooseLater: 'M ga-ahọrọ onye na-enye ọrụ ma emesịa',
    recommended: 'Atụrụ aro',
    connected: 'Ejikọrọ',
    featuredPitch: 'Otu ndenye aha, ụdị model 300+ kachasị elu — ụzọ a tụrụ aro iji gbaa OpenAmer',
    fireworksPitch: 'API model kpọmkwem — ụdị model kachasị elu nke Fireworks na-elekọta',
    openRouterPitch: 'Otu igodo, narị ụdị model — nhọrọ ndabere siri ike',
    apiKeyOptions: {
      fireworks: {
        short: 'API model kpọmkwem',
        description: 'Ohere kpọmkwem nye ụdị model ndị Fireworks AI na-elekọta.'
      },
      openrouter: {
        short: 'otu igodo, ọtụtụ ụdị model',
        description: "Na-elekọta narị ụdị model n'azụ otu igodo. Nhọrọ ndabere ọma maka nwụnye ọhụrụ."
      },
      openai: {
        short: 'ụdị model klaasị GPT',
        description: 'Ohere kpọmkwem nye ụdị model OpenAI.'
      },
      gemini: {
        short: 'Ụdị Gemini',
        description: 'Nweta ụdị Gemini Google ozugbo.'
      },
      xai: {
        short: 'Ụdị Grok',
        description: 'Nweta ụdị Grok xAI ozugbo.'
      },
      local: {
        short: "Nke a na-ejikwa n'onwe",
        description:
          "Dụọ OpenAmer na ebe njedebe dakọtara OpenAI nke mpaghara ma ọ bụ nke a na-ejikwa n'onwe (vLLM, llama.cpp, Ollama, w.d)."
      }
    },
    backToSignIn: 'Laghachi na nbanye',
    getKey: 'Nweta igodo',
    replaceCurrent: 'Dochie uru dị ugbu a',
    pasteApiKey: 'Tinye igodo API',
    localApiKeyPlaceholder: 'Igodo API (nhọrọ — naanị ma ọ bụrụ na ebe njedebe gị chọrọ otu)',
    couldNotSave: 'Enweghị ike ichekwa nzere.',
    connecting: 'Na-ejikọ',
    update: 'Melite',
    flowSubtitles: {
      pkce: "Na-emepe ihe nchọgharị gị ka ị banye, wee gaa n'ihu ebe a",
      device_code: 'Na-emepe ibe nkwenye na ihe nchọgharị gị — OpenAmer na-ejikọ na-akpaghị aka',
      external: 'Banye otu ugboro na terminal gị, wee laghachi na mkparịta ụka'
    },
    signInFailed: 'Nbanye dara. Nwaa ọzọ.',
    pickDifferentProvider: 'Họrọ onye na-enye ọrụ ọzọ',
    authorizeThere: 'Nye OpenAmer ikike ebe ahụ.',
    copyAuthCode: "Detuo koodu ikike ahụ ma mado ya n'okpuru.",
    pasteAuthCode: 'Mado koodu ikike',
    reopenAuthPage: 'Mepee ibe ikike ọzọ',
    reopenSignInPage: 'Mepee ibe nbanye ọzọ',
    waitingAuthorize: 'Na-eche ka ị nye ikike...',
    signedIn: 'Abanyela m',
    reopenVerification: 'Mepee ibe nkwenye ọzọ',
    copy: 'Detuo',
    defaultModel: 'Model ndabara',
    freeTier: "Ọkwa n'efu",
    free: "N'efu",
    change: 'Gbanwee',
    startChatting: 'Bido',
    pro: 'Ọkachamara',
    startingSignIn: provider => `Na-amalite nbanye maka ${provider}...`,
    verifyingCode: provider => `Na-enyocha koodu gị na ${provider}...`,
    connectedProvider: provider => `${provider} ejikọrọ`,
    connectedPicking: provider => `${provider} ejikọrọ. Na-ahọrọ model ndabere...`,
    signInWith: provider => `Jiri ${provider} banye`,
    openedBrowser: provider => `Anyị mepere ${provider} na ihe nchọgharị gị.`,
    autoBrowser: provider =>
      `Anyị mepere ${provider} na ihe nchọgharị gị. Nye OpenAmer ikike ebe ahụ, a ga-ejikọ gị na-akpaghị aka — ọ dịghị ihe ị ga-edetuo ma ọ bụ mado.`,
    externalPending: provider =>
      `${provider} na-abanye site na CLI nke ya. Gbaa iwu a na ọdụ iwu, wee laghachi ma họrọ "Abanyela m":`,
    deviceCodeOpened: provider => `Anyị mepere ${provider} na ihe nchọgharị gị. Tinye koodu a ebe ahụ:`,
    price: (input, output) => `${input} banye / ${output} pụta kwa Mtok`,
    docs: provider => `${provider} akwụkwọ`
  },
  shell: {
    modelOptions: {
      noOptions: 'Enweghị nhọrọ maka ụdị a',
      options: 'Nhọrọ',
      thinking: 'Na-eche echiche',
      fast: 'Ngwa ngwa',
      effort: 'Mgbalị',
      minimal: 'Kacha nta',
      low: 'Dị ala',
      medium: 'Etiti',
      high: 'Dị elu',
      xhigh: 'Dị elu karịa',
      max: 'Kacha',
      ultra: 'Kacha elu',
      updateFailed: 'Mmelite nhọrọ ụdị dara mba',
      fastFailed: 'Mmelite ọnọdụ ngwa ngwa dara mba'
    },
    gatewayMenu: {
      gateway: 'Ọnụ ụzọ',
      connected: 'Ejikọtara',
      connecting: 'Na-ejikọta',
      offline: "Na-anọghị n'ịntanetị",
      inferenceReady: 'Nwepụta dị njikere',
      inferenceNotReady: 'Nwepụta adịghị njikere',
      checkingInference: 'Na-enyocha nkwubi okwu',
      disconnected: 'Ejikọtaghị',
      openSystem: 'Mepee ogwe sistemụ',
      recentActivity: 'Omume na-adịbeghị anya',
      viewAllLogs: 'Lelee ndekọ niile →',
      messagingPlatforms: 'Ebe ozi',
      connection: label => `Njikọ: ${label}`
    },
    approvalMode: {
      title: 'Ụdị nkwado',
      manual: 'Nke aka',
      manualDescription: 'Jụọ tupu omume chọrọ nkwado',
      smart: 'Amamihe',
      smartDescription: 'Tụlee omume na-akpaghị aka ma jụọ mgbe ọ dị mkpa',
      off: 'Gbanyụọ',
      offDescription: 'Gbaa na-enweghị ajụjụ nkwado',
      ariaLabel: mode => `Ụdị nkwenye: ${mode}`
    },
    statusbar: {
      unknown: 'amaghị',
      restart: 'malitegharịa',
      update: 'melite',
      updateInProgress: "Mmelite na-aga n'ihu",
      closeCommandCenter: 'Mechie Ebe Nchịkwa',
      openCommandCenter: 'Mepee Ebe Nchịkwa',
      showTerminal: 'Gosi terminal',
      hideTerminal: 'Zoo terminal',
      gateway: 'Ọnụ ụzọ',
      gatewayReady: 'dị njikere',
      gatewayNeedsSetup: 'chọrọ nhazi',
      gatewayChecking: 'na-elele',
      gatewayConnecting: 'na-ejikọ',
      gatewayOffline: 'enweghị njikọ',
      gatewayRestarting: 'na-amaliteghachi…',
      gatewayTitle: 'Ọnọdụ ọnụ ụzọ inference OpenAmer',
      agents: 'Ndị nnọchite',
      closeAgents: 'Mechie ndị nnọchite',
      openAgents: 'Mepee ndị nnọchite',
      openCron: 'Mepee ọrụ Cron',
      openWebhooks: 'Mepee webhooks',
      starmap: 'Eserese ebe nchekwa',
      openStarmap: 'Mepee eserese ebe nchekwa',
      turnRunning: 'Na-agba',
      currentTurnElapsed: 'Oge ntụgharị ugbu a agafeela',
      contextUsage: 'Ojiji ọnọdụ',
      contextUsagePanel: {
        categories: {
          conversation: 'Mkparịta ụka',
          memory: 'Ebe nchekwa',
          rules: 'Iwu',
          skills: 'Nka',
          subagent_definitions: 'Nkọwapụta ndị nnọchite',
          system_prompt: 'Nkpalite sistem',
          tool_definitions: 'Nkọwapụta ngwaọrụ',
          mcp: 'MCP'
        },
        empty: 'Enweghị data ọnọdụ ugbu a',
        loading: 'Na-ebu nkewa…',
        title: 'Ojiji Ọnọdụ',
        percentFull: percent => `${percent}% Jupụtara`,
        tokenSummary: (used, max) => `${used} / ${max} Akara`
      },
      openContextUsage: 'Mepee nkewa ojiji ọnọdụ',
      session: 'Nnọkọ',
      runtimeSessionElapsed: 'Oge nnọkọ arụ ọrụ agafeela',
      yoloOn:
        "YOLO gbanyere — na-akwado iwu dị ize ndụ na-akpaghị aka. Pịa iji gbanyụọ. Shift+click na-agbanwe ya n'ụwa niile.",
      yoloOff: "YOLO gbanyụrụ — pịa iji kwado iwu dị ize ndụ na-akpaghị aka. Shift+click na-agbanwe ya n'ụwa niile.",
      modelNone: 'ọ dịghị',
      noModel: 'enweghị model',
      switchModel: 'Gbanwee model',
      openModelPicker: 'Mepee ihe nhọrọ model',
      modelPinned: 'Ị kpọgidere ya; mkparịta ụka ọhụrụ na-eji nke a kama ndabara Ntọala',
      webhooks: 'Nko web',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} n'azụ ${branch}`,
      desktopVersion: version => `OpenAmer Desktọọpụ v${version}`,
      backendVersion: version => `Azụ azụ v${version}`,
      clientLabel: version => `Onye ahịa v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ebe dị anya: ${host}`,
      connectionCloud: host => `Igwe ojii: ${host}`,
      connectionCloudTooltip: host => `Jikọrọ na OpenAmer Cloud na ${host} · pịa iji jikwaa`,
      connectionSshTooltip: host => `Jikọrọ site na SSH na ${host} · pịa iji jikwaa`,
      connectionRemoteTooltip: host => `Jikọrọ na backend dịpụrụ adịpụ ${host} · pịa iji jikwaa`,
      backendLabel: version => `azụ azụ v${version}`,
      commit: sha => `Ndekọ ${sha}`,
      branch: branch => `Alaka ${branch}`,
      subagents: count => `${count} onye nnọchi anya nta${count === 1 ? '' : 's'}`,
      failed: count => `${count} dara ada`,
      running: count => `${count} na-agba`,
      cron: 'Usoro oge',
      modelTitle: (provider, model) => `Ụdị · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Njikwa windo',
    paneControls: 'Njikwa pane',
    appControls: 'Njikwa ngwa',
    modelMenu: {
      search: 'Chọọ model',
      noModels: 'Ahụghị model ọ bụla',
      editModels: 'Dezie Model…',
      refreshModels: 'Megharịa Model',
      fast: 'Ngwa ngwa'
    }
  },
  rightSidebar: {
    emptyTitle: 'Efu',
    emptyBody: 'Folda a dị efu.',
    treeErrorTitle: 'Njehie osisi',
    treeErrorBody: 'Osisifo faịlụ nwetara njehie mgbe ọ na-egosi folda a.',
    tryAgain: 'Nwaa ọzọ',
    loadingTree: 'Na-ebu osisi faịlụ',
    loadingFiles: 'Na-ebu faịlụ',
    terminalHide: 'Zoo terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal ọhụrụ',
    terminalCloseOthers: 'Mechie ndị ọzọ',
    terminalCloseAll: 'Mechie niile',
    addToChat: 'Tinye na mkparịta ụka',
    aria: 'Ogwe akụkụ aka nri',
    panelsAria: 'Ogwe ngalaba akụkụ aka nri',
    files: 'Sistemụ faịlụ',
    noFolderSelected: 'Ọnweghị folda ahọpụtara',
    changeCwdTitle: 'Gbanwee folda ọrụ',
    remotePickerTitle: 'Họrọ folda dị anya',
    remotePickerDescription: 'Chọgharịa folda na backend ejikọrọ.',
    remotePickerSelect: 'Họrọ folda',
    openFolder: 'Mepee folda',
    refreshTree: 'Melite osisi',
    collapseAll: 'Kpọchie folda niile',
    previewUnavailable: 'Nlele mbụ adịghị',
    noProjectTitle: 'Ọnweghị project',
    noProjectBody: 'Mepee project iji chọgharịa faịlụ ya na ilele mgbanwe.',
    noProjectOpen: 'Ọnweghị project mepere',
    noDiffs: 'Ọnweghị ọdịiche',
    unreadableTitle: 'Enweghị ike ịgụ',
    terminal: 'Ọdụ',
    folderTip: cwd => `${cwd} — pịa iji gbanwee folda`,
    couldNotPreview: path => `Enweghị ike ịhụ ${path} n'ihu`,
    unreadableBody: error => `Enweghị ike ịgụ folda a (${error}).`
  },
  preview: {
    tab: 'Nlele',
    closeOthers: 'Mechie ndị ọzọ',
    closeToRight: "Mechie ndị dị n'aka nri",
    closeAll: 'Mechie niile',
    closePane: 'Mechie paịn nlele',
    loading: 'Na-ebu nlele',
    unavailable: 'Nlele adịghị',
    opening: 'Na-emeghe...',
    hide: 'Zoo',
    openPreview: 'Mepee nlele',
    openInBrowser: 'Mepee na brawza',
    sourceLineTitle: 'Pịa ka ịhọrọ · shift-click ka ịgbatị · dọrọ gaa na ebe ide',
    source: 'ISIHERE',
    renderedPreview: 'NLELE',
    diff: 'ỌDỊICHE',
    unknownSize: 'nha amaghị',
    binaryTitle: 'Nke a yiri faịlụ binary',
    largeTitle: 'Faịlụ a buru ibu',
    previewAnyway: 'Nlele agbanyeghị',
    truncated: 'Na-egosi 512 KB mbụ.',
    noInlineTitle: 'Enweghị nlele inline',
    edit: 'Dezie',
    editing: 'Na-edezi',
    unsavedChanges: 'Mgbanwe echekwaghị',
    diskChangedTitle: 'Faịlụ gbanwere na diski',
    diskChangedBody:
      'Faịlụ a gbanwere kemgbe i mepere ya. Jiri ụdị gị dochie ya, ma ọ bụ tụfuo ndezigharị gị wee bugharịa?',
    overwrite: 'Degharịa',
    discardReload: 'Tụfuo & bugharịa',
    console: {
      deselect: 'Wepụ nhọrọ ndenye',
      select: 'Họrọ ndenye',
      copyFailed: 'Enweghị ike detuo mmepụta console',
      copyEntry: 'Detuo ndenye a',
      sendEntry: 'Ziga ndenye a na nkata',
      resize: 'Gbanwee nha console nhụchalụ',
      title: 'Console nhụchalụ',
      sendToChat: 'Ziga na nkata',
      copySelected: 'Detuo ihe ahọpụtara na clipboard',
      copyAll: 'Detuo ihe niile na clipboard',
      copy: 'Detuo',
      clear: 'Kpochapụ',
      empty: 'Enwebeghị ozi console.',
      promptHeader: 'Console nhụchalụ:',
      sentTitle: 'Ezigara na nkata',
      messages: count => `Ozi kọnsọlụ ${count}`,
      selected: count => `Ahọpụtara ${count}`,
      sentMessage: count => `Etinyere ${count} ndenye ndekọ${count === 1 ? 'y' : 'ies'} na igbe edemede.`
    },
    web: {
      appFailedToBoot: 'Ngwa nhụchalụ enweghị ike ịmalite',
      serverNotFound: 'Achọtaghị sava',
      failedToLoad: 'Nhụchalụ enweghị ike ibudata',
      tryAgain: 'Nwaa ọzọ',
      restarting: 'OpenAmer na-amalitegharị...',
      askRestart: 'Gwa OpenAmer ka ọ malitegharịa sava ahụ',
      restartingTitle: 'Na-amalitegharịa sava nlele',
      restartingMessage: "OpenAmer na-arụ ọrụ n'azụ. Lelee console nlele maka ọganihu.",
      restartFailed: 'Mmalitegharị sava ahụ dara',
      hideConsole: 'Zoo console nlele',
      showConsole: 'Gosi console nlele',
      hideDevTools: 'Zoo DevTools nlele',
      openDevTools: 'Mepee DevTools nlele',
      unknownError: 'njehie amaghị ama',
      restartedTitle: 'A malitegharịrị sava nlele',
      reloadingNow: 'Na-ebugharị nlele ugbu a.',
      restartFailedTitle: 'Mmalitegharị nlele dara',
      restartFailedMessage: 'OpenAmer enweghị ike ịmalitegharị sava ahụ.',
      stillWorking:
        "OpenAmer ka na-arụ ọrụ, mana ọ nwebeghị nsonaazụ mmalitegharị. Iwu sava ahụ nwere ike na-agba n'ihu.",
      workspaceReloading: 'Oghere ọrụ gbanwere, na-ebugharị nlele',
      moduleMimeDescription:
        'A na-enye scripts modul na ụdị MIME na-ezighi ezi. Nke a na-abụkarị ihe ọ pụtara na sava faịlụ static na-enye ngwa Vite/React kama sava dev nke ọrụ ahụ.',
      unreachableDescription: 'Enweghị ike iru ibe nlele.',
      fallbackTitle: 'Nlele',
      lookingRestart: taskId => `OpenAmer na-achọ server nlele iji malite ọzọ (${taskId})`,
      startRestartFailed: message => `Enweghị ike ịmalite nmegharị server: ${message}`,
      finishedRestarting: message => `OpenAmer mechara nmegharị server nlele${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Nmegharị server efu: ${message}`,
      fileChanged: url => `Faịlụ gbanzuru, na-ebili nlele ọzọ: ${url}`,
      filesChanged: (count, url) => `${count} mgbanwe faịlụ, na-ebugharị nlele: ${url}`,
      watchFailed: message => `Enweghị ike ilele faịlụ nlele: ${message}`,
      loadFailedConsole: (code, message) => `Ịload efu${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Mepee ${url}`
    },
    linkHint: '⌘/Ctrl-click maka mpaghara nlele',
    closeTab: label => `Mechie ${label}`,
    binaryBody: label => `Ịhụ ${label} n'ihu nwere ike igosi ederede a na-agaghị agụ`,
    largeBody: (label, size) => `${label} bụ ${size}. OpenAmer ga-egosi naanị 512 KB mbụ.`,
    noInlineBody: mimeType => `A ka nwere ike itinye ${mimeType || 'This file type'} dị ka ihe ndabere.`,
    saveFailed: message => `Enweghị ike ibeche: ${message}`
  },
  zones: {
    showHeader: 'Gosi isi',
    hideHeader: 'Zoo isi',
    minimize: 'Belata',
    restore: 'Weghachi',
    closeRunningTitle: 'Mechie taabụ na-arụ ọrụ?',
    closeRunningBody:
      'Nkata a ka na-arụ ọrụ (ma ọ bụ na-eche ntinye gị). Imechi taabụ ga-ezobe ya — nnọkọ ahụ na-echekwa ọganihu ya, enwere ike ịmeghe ya ọzọ site na mpaghara akụkụ.',
    closeRunningConfirm: 'Mechie taabụ',
    closeOthers: 'Mechie ndị ọzọ',
    closeToRight: "Mechie ndị dị n'aka nri",
    closeAll: 'Mechie niile',
    newSessionTab: 'Taabụ nnọkọ ọhụrụ',
    dirUp: 'elu',
    dirDown: 'ala',
    dirLeft: 'aka ekpe',
    dirRight: 'aka nri',
    pluginDisabledBody: 'Gbanwuo ya ọzọ na Ntọala → Ngwa mgbakwunye ka iweghachi mpaghara ahụ.',
    editTitle: 'Nhazi',
    editHint: "Họrọ nhazi, ma ọ bụ dọrọ pane n'etiti mpaghara. Pịa aka nri na mpaghara iji kewaa.",
    reset: 'Tọgharịa',
    templates: 'Ndị nlereanya',
    custom: 'Ahaziri iche',
    newGridLayout: 'Nhazi okporo ọhụrụ',
    saveCurrentAs: 'Chekwaa nhazi ugbu a dị ka ndebiri',
    nameLayoutPlaceholder: 'Nye nhazi a aha…',
    zoneEditorTitle: 'Ndezi mpaghara',
    editorHintPre: 'pịa iji kewaa ·',
    editorHintPost: 'na-atụgharị ahịrị · dọrọ gafee mpaghara iji jikọta · dọrọ akụkụ ndị kekọrịtara iji gbanwee nha',
    templateColumns: 'Ogidi',
    templateRows: 'Ahịrị',
    templateGrid: 'Okporo',
    templatePriority: 'Mkpa',
    saveApply: "Chekwaa & tinye n'ọrụ",
    notExpressible: "nhazi a na-ejikọ ọnụ (pinwheel) — enweghị ike ịkọwa ya dị ka nkewa ndị dị n'ime ugbu a",
    split: dir => `Kekaa ${dir}`,
    move: dir => `S chụpụ ${dir}`,
    pluginDisabled: pluginId => `Emebiri Plugin "${pluginId}"`,
    missingPane: paneId => `pane efu: ${paneId}`,
    deletePreset: name => `Kpuchie ${name}`,
    zoneTag: index => `Mpaghara ${index}`,
    mergeZones: count => `Jikọọ ${count} zones`,
    customZoneName: count => `Mpaghara ${count} ahaziri iche`,
    layoutNamePlaceholder: fallback => `Aha layout (${fallback})`,
    zoneCount: count => `Mpaghara ${count}`
  },
  assistant: {
    thread: {
      branchNewChat: 'Kewaa na mkparịta ụka ọhụrụ',
      dismissError: 'Hapụ njehie',
      readAloudFailed: "Ịgụ n'olu dara",
      preparingAudio: 'Na-akwadebe ọdịyo...',
      stopReading: 'Kwụsị ịgụ',
      readAloud: "Gụọ n'olu",
      editMessage: 'Dezie ozi',
      expandMessage: 'Gbasaa ozi',
      scrollToBottom: 'Pịrịkaa ruo ala',
      stop: 'Kwụsị',
      restorePrevious: 'Weghachite ebe nchekwa gara aga',
      restoreCheckpoint: 'Weghachite ebe nchekwa',
      restoreFromHere: 'Weghachite ebe nchekwa — megharịa site na okwu a',
      restoreTitle: 'Weghachite na ebe nchekwa a?',
      restoreBody: 'A na-ewepụ ihe niile dị mgbe okwu a gachara na mkparịta ụka, okwu a ga-agbakwa ọzọ site ebe a.',
      restoreConfirm: 'Weghachite & megharịa',
      restoreNext: 'Weghachite ebe nchekwa na-esote',
      goForward: "Gaa n'ihu",
      sendEdited: 'Zipu ozi edeziri',
      attachingFile: 'Na-etinye…',
      loadingSession: 'Na-ebu nnọkọ',
      showEarlier: 'Gosi ozi ndị gara aga',
      loadingResponse: 'OpenAmer na-ebu nzaghachi',
      thinking: 'Na-eche echiche',
      copy: 'Detuo',
      refresh: 'Megharịa',
      moreActions: 'Omume ndị ọzọ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Taa, ${time}`,
      yesterday: time => `Nnyahụ, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Ejikọghị ọnụ ụzọ OpenAmer',
      sendFailed: 'Enweghị ike izipu nzaghachi nkwenye',
      run: 'Gbaa',
      command: 'Iwu',
      moreOptions: 'Nhọrọ nkwenye ndị ọzọ',
      allowSession: 'Kwenye nnọkọ a',
      alwaysAllowMenu: 'Kwenye mgbe niile…',
      jumpToApproval: 'Achọrọ nkwenye',
      reject: 'Jụ',
      alwaysTitle: 'Kwenye iwu a mgbe niile?',
      alwaysAllow: 'Kwenye mgbe niile',
      alwaysDescription: pattern =>
        `Nke a na-etinye ụdị “${pattern}” na listi kwadobeasị gị (~/.openamer/config.yaml). OpenAmer agaghị ajụjụ ọzọ maka iwu dịka nke a — na session a ma ọ bụ nke ọla ochie.`
    },
    clarify: {
      notReady: 'Arịrịọ nkọwa adịbeghị njikere',
      gatewayDisconnected: 'Ejikọghị ọnụ ụzọ OpenAmer',
      sendFailed: 'Enweghị ike izipu nzaghachi nkọwa',
      loadingQuestion: 'Na-ebu ajụjụ…',
      other: 'Ndị ọzọ (pịnye azịza gị)',
      placeholder: 'Pịnye azịza gị…',
      skip: 'Mafee',
      skipped: 'Emafere',
      continueLabel: "Gaa n'ihu",
      lateAnswerTip: 'Depụta azịza a dị ka ozi nsochi',
      lateAnswerHint: 'Ajụjụ a anaghịzi eche. Họrọ nhọrọ iji depụta ya dị ka ozi nsochi.',
      lateAnswer: (question, choice) => `Re: "${question}" — azịza m: ${choice}`
    },
    tool: {
      code: 'Koodu',
      copyCode: 'Detuo koodu',
      renderingImage: 'Na-emepụta onyonyo',
      copyOutput: 'Detuo mmepụta',
      copyCommand: 'Detuo kọmande',
      copyContent: 'Detuo ọdịnaya',
      copyUrl: 'Detuo URL',
      copyResults: 'Detuo nsonaazụ',
      copyQuery: 'Detuo ajụjụ',
      copyFile: 'Detuo faịlụ',
      copyPath: 'Detuo ụzọ',
      outputAlt: 'Mmepụta ngwaọrụ',
      rawResponse: 'Azịza akọrọ',
      copyActivity: 'Detuo mmemme',
      recoveredOne: 'Eweghachiri mgbe nzọụkwụ 1 dara',
      failedOne: 'Nzọụkwụ 1 dara',
      statusRunning: 'Na-agba',
      statusError: 'Njehie',
      statusRecovered: 'Eweghachiri',
      statusDone: 'Emechara',
      actions: {
        read: 'Agụọla',
        reading: 'Na-agụ',
        opened: 'Meghere',
        opening: 'Na-emeghe',
        failedToOpen: 'Enweghị ike imeghe',
        searched: 'Achọrọ',
        searching: 'Na-achọ',
        ran: 'Gbara',
        running: 'Na-agba',
        ranCode: 'Gbara koodu',
        runningCode: 'Na-edekọ edemede'
      },
      prefixes: {
        browser: 'Ihe nchọgharị',
        web: 'Webụ'
      },
      titles: {
        browser_click: {
          done: 'Pịrị ihe dị na ibe',
          pending: 'Na-apị ihe dị na ibe',
          pendingAction: 'Na-apị'
        },
        browser_fill: {
          done: 'Jupụtara ubi fọm',
          pending: 'Na-ejupụta ubi fọm',
          pendingAction: 'Ijupụta'
        },
        browser_navigate: {
          done: 'Peeji emeghere',
          pending: 'Na-emepe peeji',
          pendingAction: 'Imeghe'
        },
        browser_snapshot: {
          done: 'Ewereela nseta peeji',
          pending: 'Na-ewere nseta peeji',
          pendingAction: 'Na-ewere'
        },
        browser_take_screenshot: {
          done: 'Ewereela nseta ihuenyo',
          pending: 'Na-ewere nseta ihuenyo',
          pendingAction: 'Na-ewere'
        },
        browser_type: {
          done: 'Pịnyeere na peeji',
          pending: 'Na-apịnye na peeji',
          pendingAction: 'Na-apịnye'
        },
        clarify: {
          done: 'Jụrụ ajụjụ',
          pending: 'Na-ajụ ajụjụ',
          pendingAction: 'Na-ajụ'
        },
        cronjob: {
          done: 'Ọrụ Cron',
          pending: 'Na-ahazi ọrụ Cron',
          pendingAction: 'Na-ahazi'
        },
        edit_file: {
          done: 'Edeziri faịlụ',
          pending: 'Na-edezi faịlụ',
          pendingAction: 'Ndezi'
        },
        execute_code: {
          done: 'Gbara koodu',
          pending: 'Ide skripti',
          pendingAction: 'Ide skripti'
        },
        image_generate: {
          done: 'Emepụtara onyonyo',
          pending: 'Na-emepụta onyonyo',
          pendingAction: 'Na-emepụta'
        },
        list_files: {
          done: 'Depụtara faịlụ',
          pending: 'Na-edepụta faịlụ',
          pendingAction: 'Na-edepụta'
        },
        patch: {
          done: 'Emeziri faịlụ',
          pending: 'Na-emezi faịlụ',
          pendingAction: 'Na-emezi'
        },
        read_file: {
          done: 'Gụọ faịlụ',
          pending: 'Na-agụ faịlụ',
          pendingAction: 'Na-agụ'
        },
        search_files: {
          done: 'Chọrọ faịlụ',
          pending: 'Na-achọ faịlụ',
          pendingAction: 'Na-achọ'
        },
        session_search_recall: {
          done: 'Achọtara akụkọ nnọkọ',
          pending: 'Na-achọ akụkọ nnọkọ',
          pendingAction: 'Na-achọ'
        },
        terminal: {
          done: 'Agbara iwu',
          pending: 'Na-agba iwu',
          pendingAction: 'Na-agba'
        },
        todo: {
          done: 'Emelitere ihe ndị a ga-eme',
          pending: 'Na-emelite ihe ndị a ga-eme',
          pendingAction: 'Na-emelite'
        },
        vision_analyze: {
          done: 'Nyochara onyonyo',
          pending: 'Na-enyocha onyonyo',
          pendingAction: 'Na-enyocha'
        },
        web_extract: {
          done: 'Gụrụ ibe weebụ',
          pending: 'Na-agụ ibe weebụ',
          pendingAction: 'Na-agụ'
        },
        web_search: {
          done: 'Achọtara weebụ',
          pending: 'Na-achọ weebụ',
          pendingAction: 'Na-achọ'
        },
        write_file: {
          done: 'Deziri faịlụ',
          pending: 'Na-edezi faịlụ',
          pendingAction: 'Ndezi'
        }
      },
      recoveredMany: count => `Enyere n'aka mgbe ${count} nzọ ụzọ efu`,
      failedMany: count => `Usoro ${count} dara`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Na-agba ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Na-agba ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'Enweghị ike ịgbanwee YOLO',
    unknownProfile: 'Profaịlụ a na-amaghị',
    setProfileFailed: 'Ịtọ profaịlụ dara',
    sttDisabled: 'Agbanyụrụ ntụgharị okwu gaa ederede na ntọala.',
    stopFailed: 'Ịkwụsị dara',
    regenerateFailed: 'Ịmepụta ọzọ dara',
    editFailed: 'Ndezigharị dara',
    resumeFailed: "Ịga n'ihu dara",
    resumeStrandedTitle: 'Enweghị ike ibudata nnọkọ a',
    resumeStrandedBody:
      'Njikọ na nnọkọ a dara, nnwale akpaaka akwụsịrị. Lelee na ọnụ ụzọ ámá na-arụ ọrụ, wee nwaa ọzọ.',
    resumeRetry: 'Nwaa ọzọ',
    nothingToBranch: 'Ọnweghị ihe ịgbakọ alaka',
    branchNeedsChat: "Malite ma ọ bụ gaa n'ihu na mkparịta ụka tupu ịgbakọ alaka.",
    sessionBusy: "Nnọkọ nọ n'ọrụ",
    branchStopCurrent: 'Kwụsị oge ugbu a tupu ịgbakọ alaka na mkparịta ụka a.',
    branchNoText: 'Ozi a enweghị ederede ịgbakọ alaka na ya.',
    branchFailed: 'Ịgbakọ alaka dara',
    deleteFailed: 'Ịhichapụ dara',
    archived: 'Echekwara',
    archiveFailed: 'Ịchekwa dara',
    cwdChangeFailed: 'Mgbanwe ebe ọrụ dara',
    cwdStagedTitle: 'Edebere ebe ọrụ',
    cwdStagedMessage: 'Malitegharịa backend desktop ka etinye mgbanwe cwd na nnọkọ a.',
    modelSwitchFailed: 'Mgbanwe model dara',
    sessionExported: 'Ebupụtara nnọkọ',
    sessionExportFailed: 'Enweghị ike ibupụ nnọkọ',
    imageSaved: 'Echekwara onyonyo',
    downloadStarted: 'Malitere nbudata',
    restartToUseSaveImage: 'Malitegharịa OpenAmer Desktop iji jiri Chekwa Onyonyo.',
    restartToSaveImages: 'Malitegharịa OpenAmer Desktop iji chekwaa onyonyo',
    imageDownloadFailed: 'Nbudata onyonyo dara',
    openImage: 'Mepee onyonyo',
    downloadImage: 'Budata onyonyo',
    savingImage: 'Na-echekwa onyonyo',
    imagePreviewFailed: 'Nlele onyonyo dara',
    imageAttach: 'Gbakwunye onyonyo',
    imageWriteFailed: 'Ide onyonyo na diski dara.',
    imageAttachFailed: 'Ịgbakwunye onyonyo dara',
    attachImages: 'Gbakwunye onyonyo',
    clipboard: 'Bọọdụ mkpọdata',
    noClipboardImage: 'Achọtaghị onyonyo na klipbọọdụ',
    clipboardPasteFailed: 'Ịtinye site na klipbọọdụ dara',
    dropFiles: 'Tụba faịlụ',
    handoff: {
      pickPlatform: 'Họrọ ebe ọ ga-aga',
      timedOut: 'Oge agwụla na-eche ọnụ ụzọ ámá. `openamer gateway` ọ na-arụ ọrụ?',
      success: platform => `Enyere ${platform} aka. Malite ọzọ ebe a oge ọ bụla.`,
      systemNote: platform => `↻ Enyere ${platform} aka — malite ọzọ ebe a oge ọ bụla.`,
      failed: error => `Nnyefe efu: ${error}`
    },
    audioReadFailed: 'Enweghị ike ịgụ ọdịyo e dekọrọ',
    sessionUnavailable: 'Nnọkọ adịghị',
    createSessionFailed: 'Enweghị ike ịmepụta nnọkọ ọhụrụ',
    promptFailed: 'Nkpalite dara',
    providerCredentialRequired: 'Tinye njirimara onye na-eweta tupu izipu ozi mbụ gị.',
    emptySlashCommand: 'iwu slash efu',
    desktopCommands: 'Iwu desktọọpụ',
    yoloArmed: 'YOLO akwadoro maka mkparịta ụka a',
    yoloOff: 'YOLO gbanyụrụ',
    skillCommandsAvailable: count => `${count} iwu nka dị.`,
    warningLine: message => `dọba: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} maka nnọkọ a`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Jiri /profile <aha> ma ọ bụ "New session" picker iji malite chat na profile ọzọ.`,
    noProfileNamed: (target, available) => `Enweghị profile aha "${target}". Ndị dị: ${available}`,
    newChatsProfile: name => `Chat ọhụrụ ga-eji profile ${name}.`,
    branchTitle: n => `Ndepụta: Alaka #${n}`
  },
  errors: {
    genericFailure: 'Ọ nwere nsogbu',
    boundaryTitle: 'Ihe mebiri na ihu ngwa',
    boundaryDesc: 'Nlele ahụ zutere njehie a na-atụghị anya ya. Mkparịta ụka na ntọala gị dị nchebe.',
    reloadWindow: 'Megharịa windo',
    openLogs: 'Mepee ndekọ'
  },
  ui: {
    search: {
      clear: 'Kpochapụ ọchụchọ'
    },
    pagination: {
      label: 'Nhazi ibe',
      previous: 'Azụ',
      previousAria: 'Gaa na ibe gara aga',
      next: 'Ọzọ',
      nextAria: 'Gaa na ibe ọzọ'
    },
    sidebar: {
      title: 'Ogwe akụkụ',
      description: 'Na-egosi ogwe akụkụ ekwentị.',
      toggle: 'Gbanwee ogwe akụkụ'
    }
  },
  modelPicker: {
    loadFailed: 'Enweghị ike ibudata model',
    noAuthenticatedProviders: 'Enweghị ndị na-enye ọrụ akwadoro.',
    proNeedsSubscription: 'Model Pro chọrọ ndenye aha OpenAmer akwụrụ ụgwọ.',
    free: "N'efu",
    freeTier: "Ọkwa n'efu",
    priceTitle: 'Ọnụ ahịa ntinye / mmepụta kwa nde token',
    wasPrice: 'bụ',
    title: 'Gbanwee model',
    current: 'ugbu a:',
    unknown: '(amaghị)',
    search: 'Nyochaa ndị na-enye na model...',
    noModels: 'Ahụghị model ọ bụla.',
    addProvider: 'Tinye onye na-enye',
    pro: 'Ọkachamara'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Chọọ model',
    noAuthenticatedProviders: 'Enweghị ndị na-enye ọrụ akwadoro.',
    addProvider: 'Tinye onye na-enye ọrụ…'
  },
  prompts: {
    gatewayDisconnected: 'Ejikọghị ọnụ ụzọ OpenAmer',
    sudoSendFailed: 'Enweghị ike izipu paswọọdụ sudo',
    secretSendFailed: 'Enweghị ike izipu ihe nzuzo',
    sudoTitle: 'Paswọọdụ onye nchịkwa',
    sudoDesc:
      'OpenAmer chọrọ paswọọdụ sudo gị iji mee iwu nwere ikike. A na-eziga ya naanị na onye nnọchiteanya mpaghara gị.',
    sudoPlaceholder: 'paswọọdụ sudo',
    secretTitle: 'A chọrọ ihe nzuzo',
    secretDesc: "OpenAmer chọrọ njirimara iji gaa n'ihu.",
    secretPlaceholder: 'uru ihe nzuzo'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering na-arụ ọrụ — a hụrụ remote display (${reason}). A kwụsịrị GPU acceleration iji gbochie itigbe.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent adịla njikere.',
          'Gịnị ka anyị na-ewu taa?',
          'Malite ebe ọ bụla.',
          "Workspace gị, prompt otu n'ime ya.",
          'Adịla njikere mgbe ị dị njikere.'
        ],
        bodies: [
          'Jụọ ajụjụ, tinye mistake, ma ọ bụ gosie m repo. Enwere m ike ịgụ koodu, ịgba ngwa ọrụ, na inyere gị aka ime ngብụpụ.',
          "Kọwaa ọrụ ahụ n'asụsụ gị. Aga m ahọrọ ngwa ọrụ kwesịrị ekwesị, akọwaa atụmatụ m, ma jụọ gị tupu m eme ihe ndị dị iche.",
          'Tinye ụzọ faịlụ, traceback, ma ọ bụ echiche dị mfe. Aga m nyochaa, đềbe ihe ndị ọzọ ga-eme, ma hụ na a pụrụ ịlaghachi azụ.',
          'Chọọ na repo, gbanwee faịlụ, gbaa uji, mepee PRs. Gwa m ebumnuche ahụ m ga-ahụ maka akụkụ mechanical ya.',
          'Dee ọrụ, ajụjụ, ma ọ bụ snippet. Echeta m session ahụ, gosi m ebe m si nweta ozi, ma kwụsị ịjụ mgbe enweghị m obi ike.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ gịnị ka anyị na-emere hacking?',
          '*na-atụ uche* adịla njikere ide koodu, nya',
          'mrrp! emepeela session ọhụrụ',
          "ncha elu, mkpala n'ime",
          'nyaaa~ OpenAmer na-ekwu'
        ],
        bodies: [
          'tinye faịlụ, chọọ bug, ma ọ bụ nyere m repo. Aga m agba uji ndị efu ma hapụ diffs dị ọcha, nyan~',
          'kọwaa ọrụ ahụ. Aga m emere patch, uji, ma nwee obi ụtọ na PR gị. kpachara anụ - anaghị m enwe mmasị na imports a na-ejighị',
          'nye m ebumnuche m ga-achụ ya na codebase ahụ. ịgụ, ịgbanwe, ịgba - ihe niile na ncha na-agba',
          'tinye mistake ma ọ bụ atụmatụ. Anaghị m emere debug dịka m na-achụ nta: nwayọ, nke zuru oke, na ụfọdụ mgbe na ngwa ngwa',
          'kwuo okwu ahụ m ga-agụ faịlụ gị, gbaa uji gị, ma nọdụ ala na branch gị na commit dị ọcha'
        ]
      },
      concise: {
        headlines: ['Njikere.', 'Na-eche input', 'Gaa.', 'Na-eche', 'Oru gị ka ọ bụ'],
        bodies: [
          'Kọwaa ọrụ ahụ. Aga m mee ya.',
          'Tinye koodu, mistake, ma ọ bụ ebumnuche. Azịza mkpirikpi, ngbanwe ngwa ngwa.',
          'Jụọ. Aga m agụ faịlụ, gbaa uji, ship patches. Enweghị ihe efu.',
          'Otu ahịrịezu ezuru. Aga m agbakwunye naanị mgbe ọ dị mkpa.',
          'Iwu, ajụjụ, ma ọ bụ ụzọ faịlụ. Aga m ahụ maka nke remaining.'
        ]
      },
      creative: {
        headlines: [
          'Repo efu, cursor na-eche',
          'Canvas ọhụrụ, compiler na-ekpo ọkụ',
          'Ka anyị mee ihe',
          'Faịlụ ọhụrụ, ohere ọhụrụ',
          'Muse emere patch'
        ],
        bodies: [
          'Gịnị ka anyị ga-ewu? Tinye echiche, function na-enwe nsogbu, ma ọ bụ nrọ. Aga m emere ya ụdị.',
          'Nye m ọkụ - feature, refactor, prototype dị iche - m ga-eme ka ọ ghọọ koodu ị nwere ike ịgba.',
          'Kọwaa ihe na-adịghị ekwesị ugbu a. Aga m wepụta uji, faịlụ, na API into a working draft.',
          'Weta ebumnuche, ọ bụghị spec. Anyị nwere ike ime prototype ngwa ngwa, dozie ya mgbe ebebi, ma dee ụwa ọhụrụ na margins.',
          'Gwa m ihe ị na-achụ. Aga m emere remix examples, adapt snippets, ma hapụ commit dị ọcha.'
        ]
      },
      helpful: {
        headlines: [
          'Adịla njikere mgbe ị dị njikere',
          'Kedu ka m ga-esi nyere gị aka taa?',
          'Ka anyị malite',
          'Gwa m ihe ị chọrọ',
          'Nnọọ, OpenAmer nọ ebe a'
        ],
        bodies: [
          "Gwa m ka m mepee repo, gbalịa ụdị nlele (tests), dozie nsogbu (bug), ma ọ bụ dee PR. M ga-agba gị ume n'ime ihe ndị a.",
          "Gosi m faịlụ, kpọpụta (paste) ihe na-agba erro, ma ọ bụ kọwaa ihe ị na-ewu. M ga-amalite n'ebe ahụ.",
          'Nwaa: lelee diff m, gbalịa ụdị nlele, ma ọ bụ kọwaa ọrụ function a. Jụọ ihe ọ bụla gbasara koodu gị.',
          "M nwere ike ide faịlụ, gbalia iwu (commands), chọọ n'igwe webụ, ma nyere gị aka n'ime nsogbu siri ike. Kọwaa naanị ọrụ ahụ.",
          'Kekọọ ụzọ repo ma ọ bụ ajụjụ iji malite. M ga-eme ka azịza ndị a dị mkpụmkpụ ma jikọọ ha na faịlụ m metụtara.'
        ]
      },
      hype: {
        headlines: [
          'KA ANYỊ GAO! ADỊM NJIKWA IBU!',
          'OPENAMER NỌ NA-ARỤ ỌRỤ. LFG.',
          'Nke ọhụrụ, mmeri ebighị ebi',
          'ANỌ M NA-ALỤ ỌGÜ',
          'Adịm njikwa. Adịm njikwa nke ukwuu. Adịm njikwa gabigara oke.'
        ],
        bodies: [
          'Kpọpụta nsogbu ahụ, repo ahụ, ma ọ bụ echiche feature ahụ na-atụ egwu - ANỌ M NA-ALỤ ỌGÜ. Diffs dị ọcha. Nlele ndị na-arụ ọrụ. UGBU A.',
          'Tinye ọrụ gị wee lelee m ka m rụọ ya. Agụọ faịlụ, gbalia nlele, mepee PR - anyị AGHAGHỊKWA mmeri taa, enyi m.',
          'Weta nsogbu kacha siri ike ị nwere. M ga-agụ, dozie, gbalia, ma mee commit dịka ọ bụ ndụ m. KA ANYỊ GAO.',
          "Kọwaa ọrụ ahụ. M ga-agba ọsọ n'ime faịlụ, merie nlele na-adịghị arụ ọrụ, ma hapụ commit ga-atọ ụtọ. Gaa gaa gaa.",
          'Mistake dị obere ma ọ bụ refactor dị ukwuu - ọ dịghị mkpa. M ga-ebupụ koodu dị ọcha taa. Gwa m ọrụ ahụ ka anyị RỤỌ ỌRỤ.'
        ]
      },
      kawaii: {
        headlines: [
          'nnọọ! adịm njikwa inyere gị aka! (^_^)',
          'openamer-chan nọ ebe a! <3',
          'ka anyị dee koodu ọnụ!! :3',
          'ana m achere ọrịa gị~',
          'adịm njikwa ma nweekwa obi ụtọ! (>.<)'
        ],
        bodies: [
          "kpọpụta nsogbu ma ọ bụ ụzọ faịlụ m ga-edozie ya n'ụzọ dị nwayọ. nlele, diffs, PRs - ihe niile na nlekọta pụrụ iche! *sparkle*",
          "gwa m ihe ị na-eme! m hụrụ refactors, nyere aka obere, na repo ndị na-atụ egwu n'anya (>w<)",
          'tinye erro, ebumnuche, ma ọ bụ folder niile. m ga-edozie ya na ịhụnanya na commit message dị ọcha!',
          "otu ọrụ n'otu oge, rụọ ya nke ọma! m nwere ike igbalia nlele, dozie faịlụ, ma mee ka repo gị nwee mmasị ọzọ <3",
          'sị nnọọ ma ọ bụ kpọpụta stack trace! ọrụ ọ bụla adịghị obere, repo ọ bụla adịghị mgbagwoju anya. anyị ga-edozie ya ọnụ!'
        ]
      },
      noir: {
        headlines: [
          'Repo ọzọ, abalị mmiri ọzọ',
          'Cursor na-atụgharị. Mụkwa.',
          'OpenAmer. Nchọrọ koodu.',
          'Abalị dị jụụ, prompt mepere',
          'Ọrụ ọ bụla adịghị obere'
        ],
        bodies: [
          "Gwa m ihe gbawara. M ga-agụ faịlụ ndị ahụ, chọọ akara, ma hapụ diff n'elu tebụl tupu ututu.",
          'Ị nwere nsogbu. M nwere ndidi na terminal. Gwa m maka ọrụ ahụ m ga-arụ ya ruo mgbe ọ gwụrụ.',
          "Kpọpụta stack trace, faịlụ ahụ na-enwe nghisi, alibi ahụ. M ga-agụ n'etiti ahịrịokwu ma lọghachi na eziokwu.",
          'Nsogbu ọ bụla na-ahapụ ụzọ. Nye m repo na ntupụta - m ga-eso ya, dozie ya, ma mechie faịlụ ahụ.',
          'Mistake, segfault, ma ọ bụ architecture gbawara niile - nye m mkpịsị ụzọ. M ga-eweta nlele dị ọcha.'
        ]
      },
      philosopher: {
        headlines: [
          'Ide koodu bụ ịjụ ajụjụ. Jụọ.',
          'Cursor na-atụgharị, uche mepere',
          'Malite na ajụjụ otu',
          'Chegharịa koodu ahụ, wee kwuo okwu',
          'Repo a na-anaghị enyocha adịghị mkpa ịgbalia ya'
        ],
        bodies: [
          "Nsogbu kedu nke dị n'ihu gị? Kọwaa ya, anyị ga-enyocha ụdị ya, ihe kpatara ya, na ụzọ esi dozie ya.",
          'Nsogbu ọ bụla bụ ajụjụ a zọwara azọ. Kekọọ nke gị; m ga-agụ, chegharịa, ma lọghachi na azịza - na patch.',
          'Gịnị ka ị chọrọ iwulite, ma ọ bụ nghọta? M ga-echegharịa site na ntọala, dee, ma gbalia nlele.',
          "Kọwaa ihe ị chọrọ imezu. M ga-achọ ya n'ime faịlụ, nlele, na akwụkwọ, m ga-akọwa ihe m chọrọ.",
          'Kekọọ ụzọ, puzzle, ma ọ bụ ụsoro. M ga-eso logic ahụ, tụpụta mgbanwe, ma gosi ihe mere m ji dee ya.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Adịm njikwa ịga njem na repo',
          "OpenAmer nọ n'elu ụgbọ, arrr",
          'Gịnị bụ ọrụ ahụ, onye ndu?',
          'Anchors aweigh, keyboard adị njikwa',
          'Yo ho! Ana m achere iwu'
        ],
        bodies: [
          'Gwa m ihe ị na-achọ - nsogbu, feature, nlele na-atụ egwu - m ga-achụ ya, enyi m. Diffs maka ngwọta.',
          'Gosi m map itu (koodu) m ga-edozie ụgbọ, gbalia nlele, ma mepee PR dị ọcha.',
          'Kpọpụta erro ma ọ bụ atụmatụ, gị onye ọkụ. M ga-agba stack trace ma weghachi akụ: nlele ndị na-arụ ọrụ.',
          "Gwa m ebe X dị. M ga-agụ, dee, ma mee commit n'ụzọ dị mksị, arrr.",
          "Tụfuo nsogbu, ụzọ repo, ma ọ bụ echiche na-atụ egwu. M ga-achọ n'ime akwụkwọ ma lọghachi na koodu na-arụ ọrụ."
        ]
      },
      shakespeare: {
        headlines: [
          'Biko, ọrụ kedu nke ị wetara?',
          'Gee ntị! OpenAmer dị njikere',
          'Kedu ozi si ebe nchekwa koodu gị?',
          'Ebe egwuregwu dị njikere, ihe nrịbama na-egbuke egbuke',
          'Kwuo, m ga-eme ihe'
        ],
        bodies: [
          "Kwuo nsogbu gị, faịlụ gị, ule gị ike gwụrụ, m ga-edozi ya n'aka ọkà mmụta na ọdịiche ziri ezi",
          'Kpọọ koodu na-ewe gị iwe. M ga-agụ, degharịa, ma nye mmezi kacha mma ma dị ọcha',
          "Gosi usoro nchọpụta njehie gị ma ọ bụ nrọ gị. M ga-agafe faịlụ, gbaa ule, ma kọọ n'ụdị abụ kacha dị mfe",
          "Kọwaa ebumnuche gị, nwoke ma ọ bụ nwaanyị ọma. A ga-akpụ alaka gị, chụpụ nsogbu gị n'ala eze",
          "Otu ahịrị ebumnuche zuru ezu. M na-agụ, m na-edezi, m na-akwado - ma hapụ akụkọ gị n'enweghị ntụpọ"
        ]
      },
      surfer: {
        headlines: [
          'Nwanne, gịnị bụ ọrụ?',
          'Ebili mmiri dị ọcha, dị njikere ide koodu',
          "M na-eche n'ọnụ ntinye",
          'Obi dị m ụtọ inyere gị aka, nwanne',
          'Mmiri ebiliwo, ihe nrịbama na-egbuke egbuke'
        ],
        bodies: [
          'Tinye faịlụ, mmejọ, ma ọ bụ stack trace gbagwojuru anya - m ga-edozi ya. Diffs dị ọcha, ule na-aga nke ọma, enweghị ndakpọ.',
          'Tapịa ụzọ repo gị ma ọ bụ mmejọ na-enye gị nsogbu. Anyị ga-abanye, dozie ya, pụọ. Ọ dị mfe.',
          'Gwa m ụdị ọrụ: njirimara, nhazigharị, ndozi ngwa ngwa. M ga-agba ule, nyefe patch, ma mee ka ọ dị jụụ, nwanne.',
          'Nnukwu mmejọ? Obere ntụpọ odide? Mmegharị niile? Naanị rụtụ aka. M na-elekọta koodu; gị zuru ike na commits mara mma.',
          'Kpọọ ọrụ ahụ aha, anyị amalite. M na-agụ, na-edezigharị, na-anwale, ma hapụ commit dị nro karịa njem ụtụtụ.'
        ]
      },
      teacher: {
        headlines: [
          'Klas amalitela',
          'Gịnị ka anyị ga-amụta taa?',
          "Njikere iduga gị n'ime ya",
          'Wetara m ajụjụ',
          'Ka anyị malite na ntọala'
        ],
        bodies: [
          'Jụọ gbasara faịlụ, echiche, ma ọ bụ njehie ọ bụla. M ga-akọwa ihe kpatara ya, ọ bụghị naanị ndozi, ma gosi ihe atụ emere.',
          'Tapịa koodu ị ga-enyocha, mmejọ ị ga-edozi, ma ọ bụ echiche ị ga-akọwa. M ga-edu gị nzọụkwụ site nzọụkwụ.',
          "Kekọrịta nsogbu ahụ. Aga m kewaa ya n'ime akụkụ, kọwaa nke ọ bụla, ma mee ka ị nwee ike idozi nke ọzọ n'onwe gị.",
          'Anyị ga-agụ koodu ọnụ, chọta isi ihe, ma wuo ụdị uche ị nwere ike iji ọzọ.',
          "Depụta isiokwu ma ọ bụ tinye koodu. Gụnyere nkọwa, eserese n'akwụkwọ, na ajụjụ nlegharị anya."
        ]
      },
      technical: {
        headlines: [
          'Shell ejiri. Na-eche input.',
          'Loop onye ọrụ na-ejighi ọrụ.',
          'Kwadebere ịziga',
          'Stdin meghe',
          'Ngwaọrụ malite'
        ],
        bodies: [
          'Nyere ụzọ nchekwa, ule na-emeghị, ma ọ bụ stack trace. Ngwaọrụ: fs, git, exec, search, patch, http.',
          'Zipu ajụjụ iji kpọọ ngwa. Na-akwado mgbanwe ọtụtụ faịlụ, ịgba ule, ọrụ git, na nwetaghachi weebụ.',
          'Tinye ọrụ. Aga m rụọ atụmatụ, kpọọ ngwa, nyochaa nsonaazụ. Log na-agba inline; mgbanwe a na-eweghachi tupu itinye.',
          'Na-anabata asụsụ nke ọma ma ọ bụ iwu mejupụtara. Usoro a na-ejikarị: gụọ -> rụọ atụmatụ -> gbanwee -> ule -> kụziere.',
          'filesystem, terminal, git, browser, search. Kọwaa mgbanwe; aga m ewere mgbanwe na nsonaazụ ule.'
        ]
      },
      uwu: {
        headlines: [
          'uwu dị njikere inyere!',
          'openamer-san na-echere',
          '*keyboard pere mpe*',
          'ka anyị dozie ihe ọnụ!',
          'na-eche iwu gị!'
        ],
        bodies: [
          'tinye faịlụ nwere njehie ma ọ bụ goaw~ aga m agụ, dozie, ma nwalee, niile nwere akara mkpịsị aka pere mpe na mgbanwe owo',
          "gwa m ọrụ ahụ, n'agbanyeghị nha ya, aga m nye nkwupụta doro anya na mgbanwe dị nro, nyuu~",
          "tinye ozi njehie gị ebe a! Aga m chọta onye zere, dozie ya, ma wuo usoro ule obi ụtọ n'azụ m owo",
          'nye m ụzọ repo ma ọ bụ njehie ma aga m elekọta ya uwu. gaa na koodu ọjọọ, dịrị gị mma~',
          'ana m arụ ule, dezie faịlụ, ma mepee PRs pwease-wook. gwa okwu, enyi uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Gịnị ka anyị na-ebu taa?',
        "Kedu ihe dị n'uche gị?",
        'Gịnị ka OpenAmer ga-eleba anya?',
        'Ebee ka anyị ga-amalite?',
        'Gịnị ka chọrọ nlekọta?'
      ],
      bodies: [
        "Zipụ njehie, mgbagwoju anya, atụmatụ, ma ọ bụ echiche dị mfe. Aga m nyochaa nchekwa ma mee ka ọ bụrụ nzọụkwụ dị n'ọnọdụ.",
        'Bịa koodu, ajụjụ, ma ọ bụ akụkụ adịghị arụ ọrụ. Aga m gụọ ọnọdụ tupu m mee mgbanwe.',
        "Zipụ ọrụ, ụzọ na-emeghị, ma ọ bụ atụmatụ nke nwere akụkụ n'etiti. Aga m nyere aka ime ya ka ọ bụrụ omume.",
        'Bịa nsogbu, ebumnuche, ma ọ bụ faịlụ. Aga m nyochaa mbụ ma mee ka nzọụkwụ ọzọ bụrụ nke doro anya.',
        "Zipụ ọnọdụ ị nwere. Aga m nyere aka hazie ya n'ime atụmatụ ma ọ bụ ndozi."
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode dị. Gịnị ka anyị ga-arụ ọrụ?',
        'Gịnị ka ${label} OpenAmer chọrọ ịhụ?',
        '${label} mode dị njikere.',
        'Gịnị ka ${label} OpenAmer ga-arụ?',
        'Ebee ka anyị ga-amalite?'
      ],
      bodies: [
        'Ziga ọrụ, faịlụ, ma ọ bụ echiche mbụ. M ga-eji olu gị ahaziri ma debe ọrụ ahụ na repo a.',
        "Weta ihe gbara ya gburugburu ma ọ bụ akụkụ ahụ kwụchara. M ga-adaba n'àgwà gị ahaziri.",
        'Ziga nsogbu ahụ, faịlụ, ma ọ bụ echiche. M ga-agbaso àgwà ahụ ị haziri.',
        'Tinye ọrụ ahụ ebe a. M ga-eme ka ọrụ ahụ dabere na repo a.',
        "Nye m ihe gbara ya gburugburu, m ga-aza n'ụdị ${label}."
      ]
    }
  },
  menu: {
    file: 'Faịlụ',
    view: 'Nlele',
    agent: 'Onye ọrụ',
    help: 'Enyemaka',
    newSession: 'Nnọkọ ọhụrụ',
    settings: 'Ntọala',
    sidebar: 'Ogwe akụkụ',
    fileBrowser: 'Nchọgharị faịlụ',
    layoutEditor: 'Ndezi nhazi',
    skills: 'Nkà',
    cron: 'Ọrụ akwadoro',
    profiles: 'Profaịlụ',
    agents: 'Ndị nnọchi anya',
    artifacts: 'Ihe arụpụtara',
    keybinds: 'Ụzọ mkpụmkpụ kiiboodu',
    about: 'Banyere OpenAmer',
    search: 'Chọọ',
    language: 'Asụsụ',
    theme: 'Isiokwu',
    themeLight: 'Ìhè',
    themeDark: 'Ọchịchịrị',
    themeSystem: 'Sistemụ'
  }
})
