import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ty — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ty = defineLocale({
  fileMenu: {
    revealFileManager: 'Tātara i te piha e mau ra',
    revealInSidebar: "Fa'aite i roto i te tumu puta",
    copyPath: "Kope i te arata'a",
    copyRelativePath: "Kope i te arata'a fa'ata'ita'i",
    rename: "Fa'a'i'oa…",
    delete: "Tāpe'a",
    renameTitle: "Fa'a'i'oa",
    renameLabel: "I'oa apī",
    deleteBody: "E nene'i hia i roto i te Piahi — e nehenehe te fa'aho'i mai i reira.",
    pathCopied: "Ua kope hia te arata'a",
    revealFinder: "Fa'a'ite i roto i Finder",
    revealExplorer: "Fa'a'ite i roto i File Explorer",
    deleteTitle: name => `Fa’anoho ${name}?`
  },
  boot: {
    ready: "Ua mā'iti OpenAmer Desktop",
    steps: {
      connectingGateway: "Te fa'atū'ati ra i te tomora'a papa mahi ora",
      loadingSettings: "Te uta ra i te mau fa'atano'ara'a OpenAmer",
      loadingSessions: "Te uta ra i te mau tīrāra'a tata",
      startingDesktopConnection: "Te tāmata ra i te fa'atū'ati papa mahi",
      startingOpenAmerDesktop: 'Te tāmata ra i te OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Ua puta te fa'anahora'a muri o OpenAmer.",
      backgroundExitedDuringStartup: "Ua puta te fa'anahora'a muri o OpenAmer i te tāmata-ra'a.",
      backendStopped: "Ua fa'ati'a te pae muri",
      desktopBootFailed: "Ua hapa te tāmata-ra'a papa mahi",
      gatewayConnectionLost: "Ua motu te ha'atū'atūra'a i te vā'ava'a",
      gatewaySignInRequired: "E ti'a te tāpa'o i te vā'ava'a",
      ipcBridgeUnavailable: "Aita te piriti IPC no te papahi'ira'a e vai nei."
    },
    failure: {
      title: "Aita i nehenehe ia OpenAmer ia ha'amata",
      description:
        "Aita te vā'ava'a i muri i ara mai. 'A tamata i te hoê o te mau ta'ahira'a fa'aora i raro nei. Aita e mea i nei e fa'a'ore i tō mau parau e tō mau fa'anahora'a.",
      remoteTitle: "E ti'a te tāpa'o i te vā'ava'a mamao",
      remoteDescription:
        "Ua 'ore tō'ou taime no te vā'ava'a mamao. 'A tāpa'o fa'ahou no te ha'atū'atū fa'ahou. Aita e mea i nei e fa'a'ore i tō mau parau e tō mau fa'anahora'a.",
      retry: "Tamata fa'ahou",
      repairInstall: "Fa'aora i te fa'apiti",
      useLocalGateway: "Fa'a'ohipohe i te vā'ava'a o roto nei",
      gatewaySettings: "Mau fa'anahora'a vā'ava'a",
      back: "Ho'i",
      openLogs: "Vevi i te mau fa'ahitira'a",
      repairHint:
        "Ma te fa'aora e ha'amata fa'ahou i te taata fa'aura'a, e e rave paha i te mau minuti i ni'a i te hoê rave'a 'āpī.",
      signOutAndSignIn: "Puta i waho & tāpa'o",
      remoteFailureHint:
        "A hi'opo'a i te URL o te vā'ava'a e te tāpa'o i roto i mau fa'anahora'a vā'ava'a, aore rā a huri i te vā'ava'a o roto nei.",
      hideRecentLogs: "Huna i te mau fa'ahitira'a tata",
      showRecentLogs: "Fa'a'ite i te mau fa'ahitira'a tata",
      signedInTitle: "Ua tāpa'o",
      signedInMessage: "Te ha'atū'atū fa'ahou nei i te vā'ava'a mamao…",
      signInIncompleteTitle: "Tū'atira'a aita i oti",
      signInIncompleteMessage: "Ua pāpū te re'a tū'ati hou te oti te ha'apāpūtira'a.",
      signInFailed: "Tū'atira'a manuïa ore",
      signInToRemoteGateway: "Tū'ati i te pūha'a mamao",
      identityProvider: "to 'oe ta'ata ha'apāpū",
      remoteSignInHint: signInLabel =>
        `Fa’atā i te session browser remote, a pu’uri ${signInLabel}. A fa’aa i te gateway local no a hō’ē i te backend bundled.`,
      signInWithProvider: provider => `Fa’atā i te ${provider}`
    },
    desktopBootFailedWithMessage: message => `Boot desktop i te fa’atā: ${message}`
  },
  common: {
    apply: "Fa'ao",
    back: "Ho'i",
    save: "Fa'asao",
    saving: "Te fa'asao nei…",
    cancel: "Fa'arue",
    change: 'Taui',
    choose: "Ma'iti",
    clear: "Fa'amā",
    close: 'Puni',
    collapse: "Fa'apoto",
    confirm: "Fa'apapū",
    connect: 'Tāpiri',
    connecting: 'Te tāpiri nei…',
    continue: "Fa'aaui",
    copied: 'Ua tārua',
    copy: 'Tārua',
    copyFailed: 'Ua hape te tārua',
    delete: 'Tāmate',
    docs: 'Papea',
    done: 'Ua oti',
    error: 'Hapa',
    expand: 'Faarahi',
    failed: 'Ua hapa',
    formatJson: "Fa'anahonaho JSON",
    free: 'Tiamā',
    loading: "Te fa'a'apu nei…",
    notSet: "Aita i fa'ata'ahia",
    refresh: "Fa'aapî",
    remove: "Fa'a'ore",
    replace: 'Mono',
    retry: "Tamata fa'ahou",
    run: 'Haere',
    send: 'Tono',
    set: "Fa'ata'a",
    skip: "Fa'ahopo",
    update: "Fa'aapî",
    on: "Fa'aara",
    off: "Fa'apō",
    tryHint: term => `Ta’ato “${term}”`
  },
  notifications: {
    region: "Fa'āra'ara'a",
    hide: 'Huna',
    show: "Fa'aite",
    clearAll: "Tāmā ato'a",
    dismiss: "Pūpū i te fa'āra'ara'a",
    details: "Mau tuha'a",
    copyDetail: "Tārua i te tuha'a",
    copyDetailFailed: "Aita i nehenehe i te tārua i te tuha'a fa'āra'ara'a",
    backendOutOfDateTitle: 'Backend tahito',
    backendOutOfDateMessage:
      "Ua tahito tō OpenAmer backend i teie fa'atūra'a desktop, eita paha e rave maita'i. A fa'ahou i te fa'atano.",
    installMethodUnsupportedTitle: "Ra'era'a fa'atuha'a ore e turuhia",
    updateOpenAmer: "Fa'ahou iā OpenAmer",
    updateReadyTitle: "Kua rite te fa'ahoura'a",
    seeWhatsNew: "A hi'o i te mea apī",
    errors: {
      elevenLabsNeedsKey: "E mea ti'a iā ElevenLabs STT te ELEVENLABS_API_KEY.",
      elevenLabsRejectedKey: 'Ua patiti ElevenLabs i te API key (401).',
      gatewayAuthFailed: "Ua hape te ha'apāpūira'a o Gateway — hi'o i tō API_SERVER_KEY.",
      methodNotAllowed:
        "Ua patiti te backend desktop i taua anira'a ra (405 Method Not Allowed). A tamata i te fa'aterera'a fa'ahou i OpenAmer Desktop.",
      microphonePermission: "Ua patiti te fa'atere'a o te microphone.",
      openaiRejectedApiKey: 'Ua patiti OpenAI i te API key.',
      openaiTtsNeedsKey: "E hina'aro OpenAI TTS iā VOICE_TOOLS_OPENAI_KEY 'aore rā OPENAI_API_KEY.",
      openaiRejectedApiKeyWithStatus: status => `OpenAI i fa’atā i te API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: "Fa'atere i te speech-to-text no te fa'a'a'o i te voice mode.",
      couldNotStartSession: "Aita i nehenehe i te ha'amatara i te voice session.",
      microphoneAccessDenied: "Ua patiti te fa'a'a'era'a i te microphone.",
      microphoneConstraintsUnsupported: 'Aita teie taputapu e turu ra i te mau constraint o te microphone.',
      microphoneFailed: 'Ua hape te microphone.',
      microphoneInUse: "Te fa'a'a'o ra te tahi app i te microphone.",
      microphonePermissionDenied: "Ua patiti te fa'atere'a o te microphone.",
      microphoneStartFailed: "Aita i nehenehe i te ha'amatara i te recording microphone.",
      microphoneUnsupported: 'Aita teie runtime e turu ra i te recording microphone.',
      noMicrophone: 'Aita i itea te microphone.',
      noSpeechDetected: 'Aita te reo i itea.',
      playbackFailed: "Ua hape te ha'apāpa'a i te reo.",
      recordingFailed: 'Ua hape te recording i te reo.',
      transcriptionFailed: 'Ua hape te transcription i te reo.',
      transcriptionUnavailable: 'Aita te tāpaʻo reo i tei roa i teie nei.',
      tryRecordingAgain: 'Tamata faʻahou i te tāpaʻo.',
      unavailable: 'Aita te reo i tei roa.'
    },
    native: {
      approvalTitle: 'Titau te faʻatāraʻa.',
      approveAction: 'Faʻatāraʻa',
      rejectAction: 'Faʻaere',
      inputTitle: 'Titau te faʻauru.',
      inputBody: 'Te tiai nei ʻo OpenAmer i tō ʻoe pāhonoraa.',
      turnDoneTitle: 'Ua oti ʻo OpenAmer.',
      turnDoneBody: 'Ua rite te pāhonoraa.',
      turnErrorTitle: 'Aita i manuia te tānaʻo.',
      backgroundDoneTitle: 'Ua oti te ʻohipa papamuri.',
      backgroundFailedTitle: 'Aita te ʻohipa papamuri i manuia.',
      creditsTitle: 'Faufaʻa'
    },
    more: count => `${count} atu ā ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Tē vai ra ${count} tauira'a 'āpī${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'Aita e faufaʻa OpenAmer.',
    fallbackMessage: 'Aita e faufaʻa i tō ʻoe pūnaʻo. Faʻaʻuna mai i te faufaʻa nō te haere tonu.',
    openBilling: 'Ihi i te faʻaueraa.',
    addCredits: 'Faʻaʻuna i te faufaʻa.',
    dismiss: 'Faʻaore',
    titleProvider: provider => `Hī’ai i te credits — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Huna i te pae ʻaoʻao.',
    showSidebar: "Fa'aite i te pae taha",
    search: "Hi'opoa",
    searchTitle: "Hi'opoa i ngā nohoraa, ngā tirohanga, e ngā ohipa",
    swapSidebarSides: "Fa'aafaro i ngā pae o te pae taha",
    swapSidebarSidesTitle: "Fa'aafaro i ngā pae o ngā nohoraa e te pereo'o puta",
    hideRightSidebar: 'Huna i te pae taha ʻatau',
    showRightSidebar: "Fa'aite i te pae taha ʻatau",
    muteHaptics: "Ha'apu i te hāpetika",
    unmuteHaptics: "Fa'aara i te hāpetika",
    openSettings: "Iriti i te fa'aturaniraa",
    openStarmap: "Iriti i te hōho'a ha'amanoraa",
    openKeybinds: 'Ngā ruta poto o te pāpā',
    layoutEditor: "Fa'atere fa'anohoraa",
    layoutEditorTitle: 'Editor layout — ⌘-click no a fa’a-reset i te layout',
    minimize: "Fa'aiti",
    maximize: "Fa'arahi",
    closeWindow: 'Pāpū'
  },
  keybinds: {
    title: 'Ngā ruta poto o te pāpā',
    search: "Hi'opoa i ngā ruta poto…",
    rebind: "Fa'apiri fa'ahou",
    reset: "Fa'ata'a i te ta'atiraa",
    resetAll: "Fa'ata'a i te mau mea atoa",
    pressKey: "Pā'i i te taviri…",
    set: 'Faataa',
    categories: {
      composer: "Taioha'a",
      profiles: 'Hioraa',
      session: 'Tairururaa',
      navigation: 'Faatereraa',
      view: "Hi'oraa"
    },
    actions: {
      'keybinds.openPanel': "Iriti i te mau pota'a poto o te papa pata",
      'nav.commandPalette': "Iriti i te pota'a faaue",
      'nav.commandCenter': 'Iriti i te pu faaue',
      'nav.settings': 'Iriti i te mau faanahoraa',
      'nav.profiles': 'Iriti i te mau hioraa',
      'nav.skills': 'Iriti i te mau aravihi',
      'nav.messaging': 'Iriti i te haapapauraa',
      'nav.artifacts': 'Iriti i te mau mea hamanihia',
      'nav.cron': 'Iriti i te mau ohipa faataahia',
      'nav.agents': 'Iriti i te mau tavini',
      'session.new': 'Tairururaa apī',
      'session.newTab': 'Pā tairururaa apī',
      'session.newWindow': 'Faaiteraa apī',
      'session.next': 'Tairururaa i muri',
      'session.prev': 'Putuputuraa mua',
      'session.slot.1': 'Huri ki te putuputuraa tata nei 1',
      'session.slot.2': 'Huri ki te putuputuraa tata nei 2',
      'session.slot.3': 'Huri ki te putuputuraa tata nei 3',
      'session.slot.4': 'Huri ki te putuputuraa tata nei 4',
      'session.slot.5': 'Huri ki te putuputuraa tata nei 5',
      'session.slot.6': 'Huri ki te putuputuraa tata nei 6',
      'session.slot.7': 'Huri ki te putuputuraa tata nei 7',
      'session.slot.8': 'Huri ki te putuputuraa tata nei 8',
      'session.slot.9': 'Huri ki te putuputuraa tata nei 9',
      'session.focusSearch': 'Imi i te putuputuraa',
      'session.togglePin': 'Piri / taa i te putuputuraa o teie nei',
      'workspace.newWorktree': 'Vāhi rave hou',
      'composer.focus': "Fa'aaravihi i te papa parau",
      'composer.modelPicker': "Iriti i te tīpapa hi'oraa",
      'composer.voice': "Haamata / fa'aoti i te parau reo",
      'view.toggleSidebar': 'Huri i te pae putuputuraa',
      'view.toggleRightSidebar': 'Huri i te imi puta',
      'view.toggleReview': "Huri i te pae hi'opo'araa",
      'view.showFiles': "Fa'aite i te imi puta",
      'view.showTerminal': "Fa'ahuri i te tāmiti",
      'view.newTerminal': "Tāmiti 'āpī",
      'view.nextTerminal': "Tāmiti muri a'e",
      'view.prevTerminal': 'Tāmiti i mua',
      'view.closeTerminal': 'Tāpuni i te tāmiti',
      'view.terminalSelection': "Tāuru i te ma'itiraa o te tāmiti i te composer",
      'view.closeTab': "Tāpuni i te tāpa'a",
      'view.reopenTab': "Ta'ō fa'ahou i te tāpa'a i tāpunihia",
      'view.flipPanes': 'Taui i ngā pae o te pae taha',
      'appearance.toggleMode': "Fa'ahuri i te mārama / pōuri",
      'profile.default': "Taui ki te pū'āhua tumu",
      'profile.switch.1': "Taui ki te pū'āhua 1",
      'profile.switch.2': "Taui ki te pū'āhua 2",
      'profile.switch.3': "Taui ki te pū'āhua 3",
      'profile.switch.4': "Taui ki te pū'āhua 4",
      'profile.switch.5': "Taui ki te pū'āhua 5",
      'profile.switch.6': "Taui ki te pū'āhua 6",
      'profile.switch.7': "Taui ki te pū'āhua 7",
      'profile.switch.8': "Taui ki te pū'āhua 8",
      'profile.switch.9': "Taui ki te pū'āhua 9",
      'profile.switch.10': 'Huri ki te porofita 10',
      'profile.switch.11': 'Huri ki te porofita 11',
      'profile.switch.12': 'Huri ki te porofita 12',
      'profile.switch.13': 'Huri ki te porofita 13',
      'profile.switch.14': 'Huri ki te porofita 14',
      'profile.switch.15': 'Huri ki te porofita 15',
      'profile.switch.16': 'Huri ki te porofita 16',
      'profile.switch.17': 'Huri ki te porofita 17',
      'profile.switch.18': 'Huri ki te porofita 18',
      'profile.next': 'Porofita i muri',
      'profile.prev': 'Porofita i mua',
      'profile.toggleAll': "Huri i te hi'ora'a o te mau porofita ato'a",
      'profile.create': "Fa'atupu i te porofita",
      'composer.send': 'Tono i te parau',
      'composer.newline': "Fa'aô i te raina apî",
      'composer.steer': "Fa'atere i te ta'ira'a e rave nei",
      'composer.queue': "Fa'apae i te parau",
      'composer.sendQueued': "Tono i te ta'ira'a i muri i te pae",
      'composer.mention': "Fa'ahiti i te mau puta, mau fata, URL",
      'composer.slash': "Papa fa'aueraa slash",
      'composer.help': 'Tauturu oioi',
      'composer.history': 'Huri i te pāti / hītori',
      'composer.cancel': "Pani i te pāti · fa'apa'u i te horo'a"
    },
    subtitle: open => `Pā’i i tahi shortcut no a fa’a-rebind — ${open} no a pu’uri i te panel nei.`,
    conflictWith: label => `Fa’aa i te “${label}”`
  },
  language: {
    label: 'Reo',
    description: "Ma'iti i te reo nō te fa'ahita'ira'a o te papa.",
    saving: "Te fa'apa'o nei i te reo…",
    saveError: "Ua hapa te fa'apa'ohia o te reo",
    switchTo: 'Huri i te reo',
    searchPlaceholder: 'A imi i te mau reo…',
    noResults: 'Aita e reo i itehia'
  },
  settings: {
    closeSettings: "Pani i te mau fa'atere'ra'a",
    exportConfig: "Fa'aere atu i te fa'anahora'a",
    importConfig: "Fa'aō mai i te fa'anahora'a",
    resetToDefaults: "Fa'aho'i i te mau fa'anahora'a matamua",
    resetConfirm: "Fa'aho'i i te mau fa'atere'ra'a ato'a i te mau parau matamua o OpenAmer?",
    exportFailed: "Ua hapa te fa'aere atu",
    resetFailed: "Ua hapa te fa'aho'i",
    nav: {
      providers: "Mau rave'a",
      providerAccounts: "Mau fa'aterera'a",
      providerApiKeys: 'Mau kī API',
      providerCustomEndpoints: "Mau pūnaha fa'ahitihia",
      gateway: "Vāha'a",
      apiKeys: "Mauha'a & Mau Pāpā",
      keybinds: 'Pōtoru o te Pātuhi',
      keysTools: "Mauha'a",
      keysSettings: "Fa'atere-ra'a",
      archivedChats: "Mau Paraparau i Fa'ata'ahia",
      about: "Nō ni'a",
      billing: "Te fa'ahau",
      notifications: "Mau Fa'aarara'a",
      plugins: "Mau pū'āpī",
      mcp: 'MCP',
      groups: {
        chat: 'Aparauraa & mau pahonoraa',
        connect: 'Tomoraa & mau taviri',
        behavior: 'Huru',
        surface: 'Mata',
        system: 'Faatereraa'
      },
      appearanceViews: {
        display: 'Faahitiraa',
        language: 'Reo',
        pet: 'Hoa',
        theme: 'Tumu'
      },
      modelViews: {
        main: "Hoho'a matamua",
        fallback: "Mau hoho'a tuuraa",
        auxiliary: "Mau hoho'a tauturu",
        subagents: 'Mau tavini iti',
        moa: 'Taapuraa tavini'
      }
    },
    plugins: {
      title: "Mau pū'āpī rorohiko",
      blurb:
        "Te mau fa'aaura'a UI i fa'aôhia i roto i tēnei fa'anahonahora'a — tei roto i te tātarahapa, aore ra i fa'aurihia i roto i te wāhanga desktop-plugins (e tae noa'tu ki te mau mea e papaihia e OpenAmer). Te ha'apau i te ho'ē plugin i te vaira'a tonu e e vai tonu i muri i te ha'apau-hou-ra'a.",
      openFolder: "A iriti i te wāhanga pū'āpī",
      rescan: "A tātari fa'ahou",
      reveal: "A fa'a'ite i roto i te fa'atere putuputura'a",
      enable: "A fa'aô",
      disable: "A ha'apau",
      failed: 'ua hapa',
      empty: "Aita â te mau plugin desktop i tâmau'ahia.",
      kinds: {
        bundled: "tâmau'ahia",
        disk: 'i runga i te disk',
        runtime: 'taime haere'
      },
      count: n => `Ua ha'amauhia ${n}`,
      manage: "Fa'aputua'a na plugin agent"
    },
    notifications: {
      title: "Fa'āra'ara'a",
      intro:
        "Mau fa'āra'ara'a desktop maori, taa ê i te mau toast i roto i te app. E no te rave'a nei — e tia'i te mau rorouira i to ratou mau fa'anahonaho.",
      enableAll: "Fa'ati'a i te mau fa'āra'ara'a",
      enableAllDesc: "Fa'atere rahi. Fa'ati'a mâ'ohi no te ha'apu i te mau fa'āra'ara'a ato'a i raro nei.",
      focusedHint: "E ha'uti noa te mau fa'āra'ara'a o te oti i te taime e noho OpenAmer i muri.",
      kinds: {
        approval: {
          label: "E titau fa'ati'a",
          description: "Te tia'i nei te hoê fa'auera'a ia oe no te fa'ati'a aore râ no te patoi."
        },
        input: {
          label: "E titau fa'auru",
          description: "Ua ani OpenAmer i te hoê uira'a aore râ e titau i te hoê password aore râ i te hoê mea huna."
        },
        turnDone: {
          label: "Ua rite te pahonora'a",
          description: 'Ua oti te hoê taime i te taime e noho OpenAmer i muri.'
        },
        turnError: {
          label: 'Ua hapa te taime',
          description: 'Ua hope te hoê taime ma te hoê hapa.'
        },
        backgroundDone: {
          label: 'Ua oti te ohipa i muri',
          description: "Ua oti te hoê fa'auera'a terminal i muri."
        },
        credits: {
          label: "Fa'āra'ara'a credit",
          description: "Ua tāpū aore rā ua fa'aho'ihia te uru i te crédit."
        }
      },
      test: "Fa'aere i te fa'aarara'a fa'ata'ita'i",
      testTitle: 'OpenAmer',
      testBody: "E rave noa te mau fa'aarara'a.",
      testSent:
        "Ua fa'aerehia te fa'ata'ita'ira'a. Mai te mea 'aore e 'itea, hi'opo'a i te mau fa'atere fa'aarara'a o te OS e te Focus/Do Not Disturb.",
      testUnsupported: "Eita teie fa'anahonaho e turu i te mau fa'aarara'a maori.",
      completionSoundTitle: "Te 'eo o te fa'aotira'a",
      completionSoundDesc: "E ta'ata'i ana e hope te huringa a te agent. Ma'iti i te preset e hi'opo'a i konei.",
      completionSoundPreview: "Hi'opo'a"
    },
    sections: {
      model: 'Te model',
      chat: "Parira'a",
      appearance: 'Te huru',
      workspace: 'Vāhi rave',
      safety: 'Te paruru',
      memory: "Te ha'amanora'a & Te horopū",
      voice: 'Te reo',
      advanced: 'Te pae teitei'
    },
    searchPlaceholder: {
      about: 'No OpenAmer Desktop',
      config: "A imi i te mau fa'atere...",
      gateway: "Te ta'atira'a i te Gateway...",
      keys: 'Imi i nā taviri API...',
      mcp: 'Imi i nā server MCP...',
      sessions: "Imi i nā session i fa'atāpūhia..."
    },
    modeOptions: {
      light: {
        label: 'Mārama',
        description: "Nā mata mārama o te papa'ira'a"
      },
      dark: {
        label: 'Pōuri',
        description: 'Vāhi rave mārama iti'
      },
      system: {
        label: 'Pūnaha',
        description: 'A pee i te huru o OS'
      }
    },
    appearance: {
      title: 'Huru',
      intro:
        "E mau mana'o fa'a'ite no te papa'ira'a ana'e ēnei. Na te fa'ahuru e fa'atonu i te māramarama; na te huru e fa'atonu i te pālète tae e te huru o te vāhi aparau.",
      colorMode: "Fa'ahuru tae",
      colorModeDesc:
        "Ma'itihia te ho'e fa'ahuru maura'a, e aore rā, a vaiho ia OpenAmer e pee i tō fa'atonora'a pūnaha.",
      toolViewTitle: "Fa'a'itera'a piira'a mauha'a",
      toolViewDesc:
        "Te 'ohipa e huna i te mau payload mauha'a mā'ohi; te huru tauturu e fa'a'ite i te input/output ta'ato'a.",
      uiScaleTitle: "Fa'arahira'a UI",
      translucencyTitle: 'Māramarama o te hāpaina',
      translucencyDesc: "A hi'o i tō papa'ira'a na roto i te hāpaina ta'ato'a. macOS e Windows ana'e.",
      backdropTitle: "Papara'a aparau",
      backdropDesc: "Te hōho'a ti'aturi mārama i muri i te aparau.",
      embedsTitle: 'Tāpiri i roto',
      embedsDesc:
        'E uta mai te mau hi‘oraa mā‘ohi nō te mau puna tētahi atu (YouTube, X, …). E fa‘aite te Ani i te vāhi pāpa‘i ‘ia fa‘atiai ‘oe i tēnā, tēnā; e uta noa te Mau taime ato‘a; e fa‘atiai noa te Aita i te mau hono noa.',
      embedsAsk: 'Ani',
      embedsAlways: 'Mau taime ato‘a',
      embedsOff: 'Aita',
      product: 'Hua',
      productDesc: 'Ohipa mauhaa mā‘ohi no te taata, ma te mau fa‘ata‘itiraa poto.',
      technical: 'Tekiniki',
      technicalDesc: 'Tāpiri i te mau parau mata e te mau hua o te mauhaa, e te mau fa‘amāramarama tōroa.',
      themeTitle: 'Huru',
      themeDesc: 'No te mau paleti o te papahī noa. E fa‘a‘oihia te huru i mā‘itihia i ni‘a.',
      installTitle: 'Fa‘aô mai VS Code',
      installDesc:
        'Tāpiri i te id o te tāpiri Marketplace (p. ex. dracula-theme.theme-dracula) no te huri i tōna huru i roto i te paleti o te papahī.',
      installButton: 'Fa‘aô',
      installing: 'Te fa‘aô nei…',
      installError: '‘Aita i nehenehe e fa‘aô i taua huru.',
      removeTheme: 'Tāpū i te huru',
      importedBadge: 'Tāpiri mai',
      pet: {
        title: 'Pōti‘i',
        intro:
          'Fāriʻi i tētahi mascotte petdex animé e maʻue i runga i te app ʻe e vai ki te mau o OpenAmer — e horoʻa i te mauhaʻa, e ʻoa i te manuia, e ʻiri i te hape.',
        restartHint:
          'E mea hōʻē te mau pēto i te haamata arapi — ua haamata te app e horo nei na mua i te faaôraa i tēnei faanahoraa. A faʻaruʻe ʻe a ʻohi faahou i OpenAmer, a hoʻi mai ai i ʻonei.',
        on: 'Māramarama',
        off: 'Pōiri',
        scaleTitle: 'Rahi',
        scaleDesc: 'Faʻarahi i te mascotte e maʻue nei. E faʻaôhia i nā vāhi atoa i te vave.',
        roamTitle: 'Haere noa',
        roamDesc: 'A faʻatiʻa i te pēto e haere noa i roto i te faʻamaramarama i te wā e noho noa ana.',
        chooseTitle: 'A māʻiti i tētahi pēto',
        chooseDesc: 'Ma te māʻiti i tētahi, e faʻaôhia te reira (mai te mea e tiʻa) ʻe e faʻaau i te reira.',
        searchPlaceholder: 'A imi i nā pēto…',
        unreachable: 'ʻAita i niʻa i te fare petdex. A hiʻopoʻi i tō taʻatiraa ʻe a ʻohi faahou i tēnei ʻapi.',
        installedTag: 'Faʻaôhia',
        generatedTag: 'Faʻatupuhia',
        deleteBody: 'E faʻaore roa tēnei i te pēto — ʻaita e nehenehe e faʻaô faahou.',
        deleteConfirm: 'Faʻaore',
        renameTitle: 'Faʻaiʻo pēto',
        renamePlaceholder: 'A faʻaiʻo i tō pēto',
        renameSave: 'Faʻaû',
        noneAvailable: 'ʻAita e pēto e noa no te faʻaau i teie taime.',
        turnOnFailed: "'Aita i nehenehe ia faaora i te animara.",
        turnOffFailed: "'Aita i nehenehe ia tinei i te animara.",
        noMatch: query => `A’ore i tahi pet e match "${query}".`,
        countCapped: (cap, total) => `Fa’a’amu ${cap} i te ${total} — tū’u i te text no a narrow it down.`,
        count: n => `${n} 'animara fa'a'amu${n === 1 ? '' : 's'}.`,
        uninstall: name => `Tatara ${name}`,
        delete: name => `Fa’anoho ${name}`,
        deleteTitle: name => `Fa’anoho ${name}?`,
        rename: name => `Fa’a-rename ${name}`,
        exportPet: name => `Fa'ahō'ē i rāpae ia ${name}`,
        adoptFailed: slug => `A’ore i taea te adopt ${slug}`,
        uninstallFailed: slug => `A’ore i taea te uninstall ${slug}`,
        renameFailed: slug => `A’ore i taea te rename ${slug}`,
        exportFailed: slug => `A’ore i taea te export ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Fa’a-scale i te text e te controls i te app atoa. Cmd/Ctrl i te +, - e te 0 e fa’aa atu. Current: ${percent}%.`,
      embedsReset: (count: number) => `Reset ${count} i fa’atā i te ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Fa’atā i te profile ${profile} — i tahi theme i tahi profile.`,
      installPlaceholder: "ta'ata_nene'i.fa'arahira'a",
      installed: name => `I fa’atā i te “${name}”.`,
      themeDescriptions: {
        cyberpunk: "Verdi mā'ō'ō i runga i te pō — te terminal matrix",
        ember: 'Ura ʻula māʻomi me te bronzi — te hau o te ari',
        midnight: 'Ura lanu mōlō lelei me ngā makatea māʻomi',
        mono: 'Ura ʻula māʻomi māʻomi — fōku',
        openamer: 'Ngā ʻula tiare māʻomi me ngā makatea ura OpenAmer',
        'openamer-2026': 'Gris neutre, actions quasi noires, composeur en pilules — la norme 2026',
        slate: 'Bleu ardoise froid — thème développeur ciblé',
        'openamer-2027': "Papa pepa pa'apa'a, toki pouri, ho'e tohu ninamu — te faito 2027"
      },
      themeSearchPlaceholder: 'Recherchez vos thèmes ou le VS Code Marketplace…',
      themeMarketplaceTag: 'Depuis le VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Aita te veresio e roaa',
      updates: 'Faaapîraa',
      checkNow: "Hi'opo'a i teie nei",
      checking: "Te hi'opo'a ra…",
      seeWhatsNew: "A hi'opo'a i te mea apî",
      updateNow: 'Faaapî i teie nei',
      releaseNotes: 'Parau faaite no te faaapîraa',
      onLatest: "Tei runga 'oe i te veresio apî roa.",
      installing: 'Te faaô ra te hoê faaapîraa i teie nei.',
      cantUpdate: "Aita teie veresio e nehenehe ia faaapî ia'na iho mai roto i te ravea.",
      cantReach: 'Aita matou i nehenehe ia tapae atu i te server faaapîraa.',
      tapCheck: "A taparo i te « Hi'opo'a i teie nei » no te hi'opo'a i te mau faaapîraa.",
      justNowSuffix: '· i teie nei',
      automaticUpdates: 'Faaapîraa matimati',
      automaticUpdatesDesc:
        "Te hi'opo'a noa ra OpenAmer i te mau faaapîraa i roto i te pae i muri, e te faaite atu ia 'oe ia rite ana hoê.",
      never: "'Aita roa",
      justNow: 'i teie nei',
      heading: 'OpenAmer nō te rorouira',
      version: value => `Nene'ira'a ${value}`,
      updateReady: count => `I tahi update ready (${count} change${count === 1 ? '' : 's'} i tō’ō).`,
      lastChecked: age => `Hi'opo'ara'a hope'a ${age}`,
      branchCommit: (branch, commit) => `Ama'a ${branch} · Tāpa'ora'a ${commit}`,
      minAgo: count => `${count} miniti i ma'iri`,
      hoursAgo: count => `${count} hora i ma'iri`,
      daysAgo: count => `${count} mahana i ma'iri`
    },
    config: {
      none: 'Aita',
      noneParen: '(aita)',
      builtinOnly: 'No roto noa',
      notSet: 'Aita i faataa',
      commaSeparated: "mau faufa'a i faataa i te virgule",
      loading: 'Te uta nei i te faanahonahoraa OpenAmer...',
      emptyTitle: 'Aita e mea e faanahonaho',
      emptyDesc: 'Aita e faanahonahoraa e nehenehe ai e faataa i roto i teie tuhaa.',
      failedLoad: 'Aita i manuïa te uta i te faanahonahoraa',
      autosaveFailed: 'Aita i manuïa te faaora aunoa',
      imported: 'Ua faaôhia te faanahonahoraa',
      invalidJson: 'Faanahonahoraa JSON tia ore',
      keepAwakeTitle: 'A faaara i te rorouira',
      keepAwakeDesc:
        'A faaea i teie mihini i te moe, ia haere noa te mau ohipa roa e te po. E nehenehe noa te faaiteraa e faaere.'
    },
    credentials: {
      pasteKey: 'A faaô i te piri',
      optional: 'Au noa',
      enterValueFirst: "A tuu i te faufa'a na mua.",
      couldNotSave: 'Aita i nehenehe i te faaora i te parau huna.',
      remove: 'A iriti',
      getKey: 'A rave i te piri',
      saving: "Te fa'asao",
      pasteLabelKey: label => `Paste i te key ${label}`
    },
    envActions: {
      credentialActions: "Mau ohipa ha'apao",
      manageInKeys: "Fa'ahaere i roto i te mau kī API",
      docs: 'Mau papai',
      hideValue: 'Huna i te uara',
      revealValue: "Fa'aite i te uara",
      replace: 'Mono',
      set: "Fa'ata'a",
      clear: 'Tāmā',
      actionsFor: label => `Actions no ${label}`
    },
    gateway: {
      loading: "Te fa'auta'a nei i te mau fa'aterera'a gateway...",
      unavailableTitle: "Aita e mau fa'aterera'a gateway e noa'a",
      unavailableDesc: "Aita te piriti IPC desktop e fa'aite nei i te mau fa'aterera'a gateway.",
      title: "Tomora'a gateway",
      envOverride: "fa'aoroo env",
      intro:
        "E ha'amata OpenAmer Desktop i tōna iho gateway i roto i te vāhi nei ma te peu mā'ohi. A fa'aaoa i te gateway atea mai te mea e hina'aro ana 'oe ia fa'ahaere teie app i te backend OpenAmer e rave nei i mua, i nia i te tahi mīhini aore rā i muri i te proxy fa'atā'ano. A tīpapa i te hō'ē profil i raro nei no te horo'a i tōna iho vāhi atea.",
      appliesTo: 'E pā ana ki',
      allProfiles: "Te mau profil ato'a",
      defaultConnection: "Tomora'a mā'ohi no te mau profil ato'a aita e fa'aoroo o tōna iho.",
      envOverrideTitle: "Te mau variable o te vāhi te fa'ahaere nei i teie vāhi desktop.",
      envOverrideDesc:
        "A tāmā i te OPENAMER_DESKTOP_REMOTE_URL e te OPENAMER_DESKTOP_REMOTE_TOKEN no te fa'aaoa i te fa'aterera'a i fa'asaoina i raro nei.",
      modeTitle: "Huru fa'atā'atira'a",
      localTitle: "Vāha'a no roto",
      localDesc:
        "Ha'amata i te OpenAmer backend tā'ata i runga i localhost. O te fa'aaura'a matamua teie e e rave i te aroā.",
      inheritTitle: "Fa'a'o i te vāha'a matamua",
      inheritDesc: "Tatami i te override o teie profile e fa'a'o i te fa'atā'atira'a matamua.",
      remoteTitle: "Vāha'a no waho",
      remoteDesc: "Fa'atā'ati i teie desktop shell i te OpenAmer backend no waho.",
      remoteAuthHint:
        "Te vāha'a fa'ata'ita'i e fa'a'o i OAuth aore rā i te i'oa e te parau huna; te vāha'a no'na iho e fa'a'o i te token tāvāna.",
      cloudDesc:
        "Fa'a'ō i te ho'ē taime i OpenAmer Cloud e tīpai i te mau agent i runga i tō'u account — 'aore e URL e fa'apiri.",
      cloudSignIn: "Fa'a'ō i OpenAmer Cloud",
      cloudSignedIn: "Ua fa'a'ō i OpenAmer Cloud",
      cloudNeedsSignIn: "Fa'a'ō i OpenAmer Cloud no te ite i te mau agent i runga i tō'u account.",
      cloudSignedInDesc: "Ua fa'a'ō 'oe. Tīpai i te ho'ē agent i raro; e fa'afou noa te tāvāna.",
      cloudAgentsTitle: "Tō'u mau agent",
      cloudOrgPickerTitle: "Tīpai i te ho'ē organization",
      cloudOrgSelect: 'Tīpai',
      cloudOrgChange: 'Huri i te org',
      cloudLoadingAgents: "Te uta nei i tō'u mau agent…",
      cloudNoAgents: {
        before: 'ʻAita e tavini i ʻitea i niʻa i tēnei rētita. Hāmani i te hoʻē i roto i te',
        linkText: 'tomoraʻa OpenAmer',
        after: ', ā muri aʻe, faʻaʻāpī.'
      },
      cloudRefresh: 'Faʻaʻāpī',
      cloudConnect: 'Faʻatū',
      cloudConnecting: 'Te faʻatū ra…',
      cloudDiscoverFailed: 'ʻAita i nehenehe i te faʻauta i tō mau tavini OpenAmer Cloud',
      cloudConnectFailed: 'ʻAita i nehenehe i te faʻatū i taua tavini ra',
      cloudSignInFailed: 'ʻAita i manuïa te tōmoʻiraʻa i OpenAmer Cloud',
      cloudSignedOutTitle: 'Ua puta atu i OpenAmer Cloud',
      cloudSignedOutMessage: 'Ua faʻaʻore i te tāvāna OpenAmer Cloud.',
      cloudConnectedTitle: 'Ua faʻatū',
      cloudConnectedPill: 'Ua faʻatū',
      cloudAgentProvisioning: 'Te faʻainaha ra…',
      remoteUrlTitle: 'URL mamao',
      remoteUrlDesc:
        'URL tumu no te pae faʻaʻite mamao o muri. E turu te mau tomoraʻa o te ara, no te hiʻoraʻa /openamer.',
      probing: 'Te hiʻopoa ra i te huru o te haʻapāpūraʻa o tēnei vāravai…',
      probeError:
        'ʻAita i nehenehe i te tāpaʻi atu i tēnei vāravai i teie nei. Hiʻopoa i te URL — e ʻitea te raveʻa haʻapāpūraʻa ia pāhonu mai.',
      signedIn: 'Ua tōmoʻi',
      signIn: 'Tōmoʻi',
      signOut: 'Haere atu',
      authTitle: "Ha'apapaura'a",
      authSignedInPassword:
        "Te fa'ao'a nei teie tomotanga i te i'oa ta'ata e te parau huna. Ua tomo 'oe; e fa'apoi noa te tau'apara'a.",
      authSignedInOauth: "Te fa'ao'a nei teie tomotanga i te OAuth. Ua tomo 'oe; e fa'apoi noa te tau'apara'a.",
      authNeedsPassword:
        "Te fa'ao'a nei teie tomotanga i te i'oa ta'ata e te parau huna. Tomo mai no te fa'atiai i teie porotarama papa.",
      tokenTitle: "Tāpā tau'apara'a",
      tokenDesc:
        "Te tāpā tau'apara'a o te dashboard e fa'ao'a hia no REST e WebSocket. A vai noa ma te 'ānō no te vai te tāpā i fa'asao.",
      savedToken: "ua fa'asao",
      pasteSessionToken: "Tāpiri i te tāpā tau'apara'a",
      testRemote: "Ho'ata i te mamao",
      saveForRestart: "Fa'asao no te fa'ati'a a muri",
      saveAndReconnect: "Fa'asao e tāpiri fa'ahou",
      diagnostics: "Hi'opo'ara'a",
      diagnosticsDesc:
        "A fa'aite i desktop.log i roto i to 'oe fa'atonu puta — e mea faufaa ia 'ore te tomotanga e ha'amata.",
      openLogs: 'Ihi i te mau puta',
      incompleteTitle: "Tomotanga mamao e 'ore i oti",
      incompleteSignIn: "Tāpiri i te URL mamao e tomo mai i mua o te ha'afari'i i te mamao.",
      incompleteToken: "Tāpiri i te URL mamao e te tāpā tau'apara'a i mua o te ha'afari'i i te mamao.",
      incompleteSignInTest: "Tāpiri i te URL mamao e tomo mai i mua o te ho'ata.",
      incompleteTokenTest: "Tāpiri i te URL mamao e te tāpā tau'apara'a i mua o te ho'ata.",
      enterUrlFirst: "Pā'i i te URL atea nā mua.",
      restartingTitle: "Te ha'amatara'ahia ra te hono Gateway",
      savedTitle: "Ua fa'ahitihia te mau fa'aaura'a Gateway",
      restartingMessage: "E hono fa'ahou OpenAmer Desktop ma te mau fa'aaura'a i fa'ahitihia — e vai mā'ohi te shell.",
      savedMessage: "Ua fa'ahitihia no te ha'amatara'ahia fa'ahou.",
      reachableTitle: 'E tae atu te gateway atea',
      signedOutTitle: 'Ua haere atu',
      signedOutMessage: "Ua tāmā'ahia te session o te gateway atea.",
      failedLoad: "Aita i uta'ahia te mau fa'aaura'a Gateway",
      signInFailed: 'Ua hāwe te tāpiri mai',
      signOutFailed: 'Ua hāwe te puta atu',
      testFailed: "Ua hāwe te tāmata'ara'a i te gateway atea",
      applyFailed: "Aita i taea te fa'a'o i te mau fa'aaura'a Gateway",
      saveFailed: "Aita i taea te fa'ahiti i te mau fa'aaura'a Gateway",
      sshTitle: 'Hono mā SSH',
      sshDesc:
        "E ha'amata'ahia OpenAmer i te pae atea na SSH e e tunneled i teie app — aita e mea e ha'amata aore e fa'aite ia 'oe iho. E titau i te access SSH e ohipa ma te kī i te host.",
      sshTrustHint: "E ti'aturi'ahia e e pin i te kī host i fa'aitehia i mua; e hāwe te mau taui i muri a'e.",
      sshHostTitle: "Pū'āvae",
      sshHostDesc: 'user@host, aore rā te inoa taui Host no roto i te `~/.ssh/config`.',
      sshHostPick: "Mā'iti i te ho'e pū'āvae…",
      sshHostPickTitle: "Pū'āvae",
      sshHostPickDesc: "Te ingoa tee'a Pū'āvae mai ~/.ssh/config, aore rā Custom nō te tāpao i te hoê.",
      sshHostCustom: "Tahua (tāpao iā 'oe iho)…",
      sshUserTitle: "Ta'ata",
      sshUserDesc: "Aita = ~/.ssh/config aore rā tō ta'ata o teie nei.",
      sshUserPlaceholder: 'mai ~/.ssh/config',
      sshPortTitle: 'Pōta',
      sshPortDesc: 'Aita = 22 aore rā te pōta ~/.ssh/config.',
      sshKeyTitle: "Putuā fa'aite",
      sshKeyDesc: "Te ara o te kī mo'ehā. Aita = ssh-agent aore rā ~/.ssh/config.",
      sshOpenAmerPathTitle: "Te ara OpenAmer (titau 'ore)",
      sshOpenAmerPathDesc: "Te ara ta'ato'a i te openamer binary mamao. Aita = 'imi aunoa.",
      sshOpenAmerPathPlaceholder: "'Imi aunoa",
      sshTestConnection: "Tā'ati'a SSH",
      sshConnect: "Fa'ahono",
      sshButtonsHint: "E tau te fa'asave i te haamatara'a a muri. E fa'ahono fa'ahou te Connect i teie nei.",
      sshIncompleteHost: "Tāpao i te hoê Pū'āvae SSH na mua i te fa'ahono.",
      sshErrUnreachable: "Aita i taea te Pū'āvae ra na roto i SSH. Tā'ati'a i te pū'āvae, te pōta, e tō network.",
      sshErrAuth:
        "Aita i manuïa te fa'aiteraa SSH. Hō'ē i tō kī i roto i te ssh-agent (ssh-add) aore rā e ha'apao i te IdentityFile i roto i ~/.ssh/config — e fa'a'ere te OpenAmer i te ssh ma te 'ore e fa'aui.",
      sshErrHostKey:
        "Ua huri te kī o te Pū'āvae mai tō fa'ahonoraa hopea. Fa'aite e mea ti'aturi, e fa'a'ere i ssh-keygen -R <host> e fa'ahono fa'ahou.",
      sshErrNotInstalled:
        "Aita OpenAmer i fa'apipi'i i ni'a i te host mamao. Fa'apipi'i i reira (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) aore ra a fa'ata'atia te e'a OpenAmer.",
      sshErrPlatform:
        'Aita e turu i te platform mamao. Te turu nei te OpenAmer Desktop SSH i te mau host mamao Linux, macOS e Windows.',
      sshErrTimeout: "Ua roa roa te ta'araa SSH. Peneia'e eita e hihi'aia te host e moe rānei.",
      sshErrUpdateRequired: "Fa'ano'ano'ohia OpenAmer i ni'a i te host mamao hou a ta'ata'i ai ma te Desktop SSH.",
      sshErrUnknown: "Aita te ta'araa SSH i manuïa.",
      profileConnection: profile =>
        `Connection i fa’aa i te “${profile}” e active te profile. Fa’aa i te Use default gateway no a remove i te override.`,
      cloudTitle: 'Ata OpenAmer',
      cloudSignInTitle: 'Ata OpenAmer',
      cloudOrgRole: role => `Ti'ara'a: ${role}`,
      cloudConnectedTo: name => `Connected i te ${name}.`,
      cloudStatusLabel: status => `Huru: ${status}`,
      signInWith: provider => `Fa’atā i te ${provider}`,
      authNeedsOauth: provider =>
        `Gateway nei e fa’aa OAuth. Fa’atā i te ${provider} no a authorize i te desktop app nei.`,
      existingToken: value => `Token existing ${value}`,
      connectedTo: (baseUrl, version) => `Connected i te ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Reachable: ${host} (${platform}) — i kite i OpenAmer`
    },
    keys: {
      loading: "Te fa'auta nei i te mau taviri API e te mau parau huna...",
      failedLoad: "Aita i manuïa te fa'autaraa i te mau taviri API",
      empty: "Aita ihoā e mea i fa'ata'atia i roto i teie pūra'a."
    },
    mcp: {
      loading: "Te fa'auta nei i te mau server MCP...",
      failedLoad: "Aita i manuïa te fa'autaraa i te config MCP",
      nameRequiredTitle: "E ti'a te i'oa",
      nameRequiredMessage: "A horo'a i teie server MCP i te taviri config.",
      objectRequired: "E ti'a te config server e mea JSON.",
      invalidJson: 'JSON MCP tano ore',
      saveFailed: "Aita i manuïa te fa'asao",
      removeFailed: "Aita i manuïa te fa'aore",
      gatewayUnavailableTitle: "Aita te gateway e noa'a",
      gatewayUnavailableMessage: "A ta'ata'i hou i te gateway hou a fa'auta hou ai i te MCP.",
      reloadedTitle: "Ua fa'auta hou te mau mauha'a MCP",
      reloadedMessage: "E fa'a'aplika te mau schema mauha'a apî i te mau huringa apî.",
      reloadFailed: "Ua tia ore te fa'ahou MCP",
      savedTitle: "Ua fa'asave'ia te rave'a MCP",
      newServer: "Rave'a apī",
      reload: "Fa'ahou MCP",
      reloading: "Te fa'ahou ra...",
      emptyTitle: "Aita e rave'a MCP",
      emptyDesc: "Fa'aapī i te rave'a stdio e HTTP no te fa'aite i nā mauha'a MCP.",
      disabled: "fa'aorehia",
      editServer: "Fa'atano i te rave'a",
      name: "I'oa",
      serverJson: "Rave'a JSON",
      remove: "Fa'aore",
      saveServer: "Fa'asave i te rave'a",
      test: "Fa'ata'ata'a i te fa'atura'a",
      testing: "Te fa'ata'ata'a ra...",
      testFailed: "Ua tia ore te fa'atura'a",
      tabServers: "Nā rave'a",
      tabCatalog: "Pū'ohu",
      catalogLoading: "Te fa'auta ra i te pū'ohu MCP...",
      catalogLoadFailed: "Ua tia ore te fa'auta i te pū'ohu MCP",
      catalogEmpty: 'Aita e mea i roto i te putuputuraa.',
      catalogInstalled: 'Ua faaôhia',
      catalogEnabled: 'Ua faatiahia',
      catalogNeedsInstall: "E ti'a ia hamani",
      catalogInstall: 'Faaô',
      catalogInstalling: 'Te faaô ra...',
      catalogEnvRequired: "A faaî i te mau faufaa e ti'a na mua i te faaô.",
      statusConnecting: 'Te faaau ra…',
      statusNeedsAuth: "E ti'a ia haapapu",
      statusError: 'Hapera',
      statusOff: 'Aore',
      allServers: 'Te mau server atoa',
      authenticatedTitle: 'Ua haapapuhia',
      waitingForBrowser: 'Te tiai ra i te browser…',
      authenticate: 'Haapapu',
      unsavedConnect: 'Aita i faaorahia — a faaora i mcp.json no te faaau.',
      noOutput: 'Aita e faahitiraa i teie nei.',
      savedMessage: name => `E mana te ${name} i muri a'e i te fa'auta-fa'ahou-ra'a i te MCP.`,
      testOk: count => `Ua tūhonohia — e ${count} mauha'a${count === 1 ? '' : 's'} e vai ra`,
      enableServer: name => `Fa'a'ohipa i te ${name}`,
      disableServer: name => `Fa'aea i te fa'a'ohipa i te ${name}`,
      serverEnabled: name => `Ua fa'a'ohipahia te ${name} — e mana nō te mau tau tūhonora'a 'āpī.`,
      serverDisabled: name => `Ua fa'aeahia te fa'a'ohipara'a i te ${name} — e mana nō te mau tau tūhonora'a 'āpī.`,
      toggleFailed: name => `Failed i te toggle ${name}`,
      catalogInstallStarted: name => `Installing ${name}... e fa’aa i te session hou i te fa’atā.`,
      catalogInstallFailed: name => `Failed i te install ${name}`,
      catalogEnvPrompt: name => `E tītau ${name} i te mau ha'amāramaramara tū'atira'a`,
      capabilitySummary: (tools, prompts, resources) =>
        `Ua fa'a'ohipahia ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      authenticatedMessage: (server, count) => `${server}: ${count} mau mauha'a`,
      enableTool: tool => `Fa'atere ${tool}`,
      disableTool: tool => `Fa'atā ${tool}`
    },
    model: {
      loading: 'Te uta ra i te faanahoraa o te model...',
      appliesDesc:
        'E faaôhia i te mau session api. A rave i te maiti model i roto i te composer no te taui oioi i te chat e rave ra.',
      provider: "Taata horo'a",
      model: "Hōho'a",
      applying: "Te fa'atono nei...",
      defaultsLabel: 'Mau tumu',
      reasoning: 'Feruri',
      reasoningOff: 'Aita',
      defaultsFailed: "Aita i mafai i te fa'atāmu i te mau tumu hōho'a",
      auxiliaryTitle: "Mau hōho'a tauturu",
      resetAllToMain: "Fa'aho'i atoa i te tumu",
      auxiliaryDesc:
        "E rave te mau ohipa tauturu i ni'a i te hōho'a tumu ma te fa'anahoraa. Fa'atano i te hōho'a tāpiri no te mau ohipa atoa no te fa'atoparaa.",
      setToMain: "Fa'atano i te tumu",
      change: 'Taui',
      autoUseMain: "auto · fa'a'a'a i te hōho'a tumu",
      providerDefault: "(tumu o te rave'a)",
      fallbackAdd: "Fa'a'ati i te hōho'a tāpiri",
      fallbackEmpty: "Aita e hōho'a tāpiri — e fa'a'a'a te hōho'a tumu ia 'aita e manu'a.",
      notInCatalog:
        "Aita i roto i te tabula hōho'a o teie rave'a — e nehenehe te mau pii e fa'aho'i i te hōho'a tāpiri.",
      tasks: {
        vision: {
          label: "Hi'opo'a",
          hint: "Hi'opo'araa hōho'a"
        },
        web_extract: {
          label: 'Tiriti upe',
          hint: "Fa'a'apotoraa api"
        },
        compression: {
          label: "Fa'apirira'a",
          hint: "Fa'apirira'a o te totonu"
        },
        skills_hub: {
          label: 'Vahi aravihi',
          hint: 'Imi aravihi'
        },
        approval: {
          label: "Fa'ati'a",
          hint: "Fa'ati'a maramarama noa"
        },
        mcp: {
          hint: "Fa'ahoro taputapu MCP",
          label: 'MCP'
        },
        title_generation: {
          label: "Fa'atupu tumu",
          hint: "Tumu o te mau putuputura'a"
        },
        curator: {
          label: "Ta'ata fa'atere",
          hint: "Hi'opo'ara'a i te fa'aorara'a i te aravihi"
        }
      },
      moaDesc:
        "Configurez des préréglages nommés qui apparaissent comme modèles sous le fournisseur Mixture of Agents. L'agrégateur est le modèle actif - il exécute chaque étape de la boucle d'outils et la majeure partie du coût d'exécution est facturée à son fournisseur.",
      staleAux: (count, names, provider) =>
        `${count} ohipa tauturu${count === 1 ? '' : 's'} (${names}) e haere noa i ni'a i ${provider}, eiaha i to oe model tumu.`,
      otherProviders: 'autres fournisseurs',
      setDefault: 'Définir par défaut',
      addPreset: 'Ajouter un préréglage',
      addReference: 'Ajouter un modèle de référence',
      aggregator: 'Agrégateur'
    },
    providers: {
      connectAccount: "Fa'afatatia te ho'ē fa'amo",
      haveApiKey: "E taviri API tō 'oe?",
      intro:
        "Tāpiri ma te ho'ē fa'amo — 'aore e taviri API e pāpa'i. Na OpenAmer e fa'atere te tāpiri i roto i te punavai mā 'oe, i konei roa i roto i te fa'anahonaho.",
      connected: 'Ua tāpiri',
      collapse: "Fa'apoto",
      connectAnother: "Fa'afatatia te tahi ta'ata hōro'a",
      otherProviders: "Te tahi mau ta'ata hōro'a",
      disconnect: "Fa'aore i te tāpiri",
      disconnectInTerminal: "Fa'ata'a (e fa'ahaere i te fa'aore i roto i te terminal)",
      removedTitle: "Ua afa'ihia te tai'o",
      noProviderKeys: "Aita e tāviri API rave'a e vai ra.",
      searchKeys: "A imi i te mau rave'a…",
      noKeysMatch: "Aita e rave'a e tano ana i ta 'oe imiraa.",
      localEndpoint: {
        title: 'Endpoint no te vahi / no te tono',
        description: "A fa'atū OpenAmer i te endpoint e tano ana OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc)."
      },
      loading: "Te fa'auta'a nei i te mau rave'a...",
      removeConfirm: provider => `Fa'aumu ${provider}?`,
      removeExternalGeneric: provider => `E fa'aterehia ${provider} e tāna iho CLI — a tātara i reira.`,
      removeKeyManaged: provider =>
        `Ua fa'anahohia ${provider} nā roto i te hō'ē tāviri API. A tātara i roto i te mau tāviri API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? E fa’aa "${command}" i te terminal no a clear i te credential.`,
      removeTerminalRunning: provider => `Running ${provider} disconnect i te terminal…`,
      removedMessage: provider => `Ua tātarahia ${provider}.`,
      failedRemove: provider => `A’ore i taea te remove ${provider}`
    },
    sessions: {
      autoArchiveFailed: "Aita i nehenehe i te fa'afou i te ha'aputu aunoa",
      defaultDirTitle: "Pū'ohu porojete ta'a",
      defaultDirDesc:
        "E ha'amata te mau fa'ahitera 'āpī i roto i tēnei pū'ohu, mā te 'ore e ma'iti i te tahi atu. A vaiiho e aita i fa'ata'ahia no te fa'a'a'o i to 'oe pū'ohu fare.",
      change: 'Taui',
      choose: "Ma'iti",
      clear: "Fa'amā",
      notSet: "Aita i fa'ata'ahia",
      failedLoad: "Aita i nehenehe i te fa'auta i te mau fa'ahitera i ha'aputuhia",
      unarchiveFailed: "Aita i manuïa te fa'aore i te ha'aputu",
      deleteFailed: "Aita i manuïa te fa'aore",
      updateDirFailed: "Aita i nehenehe i te fa'afou i te pū'ohu ta'a",
      clearDirFailed: "Aita i nehenehe i te fa'amā i te pū'ohu ta'a",
      loading: "Te fa'auta'a nei i te mau tairuraa ha'apa'ohia…",
      archivedTitle: "Mau tairuraa ha'apa'ohia",
      emptyArchivedTitle: "Aita e mea ha'apa'ohia",
      emptyArchivedDesc: "Ha'apa'o i te paraparau no te huna iho i konei.",
      unarchive: "Fa'aore i te ha'apa'o",
      deletePermanently: "Afa'i roa",
      restored: "Ua fa'ati'ahia",
      autoArchiveTitle: "Ha'apa'o aunoa i te mau paraparau tahito",
      autoArchiveDesc:
        "E ha'apa'o aunoa i te mau paraparau aita 'oe i rā'i i roto i te ho'i taime. 'Aita roa e ha'apa'ohia te mau paraparau i tāpiritia, e 'aita e mea e afa'ihia — e ne'e noa te mau paraparau ha'apa'ohia i konei.",
      autoArchiveDaysLabel: "Ha'apa'o i muri i te",
      autoArchiveDaysUnit: 'mau mahana aita e ohipa',
      archivedIntro:
        'Chat archived e hī’ai i te sidebar a’ore, a e mau ana i te messages atoa. Ctrl/⌘-click i tahi chat i te sidebar no a archive.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Fa’anoho permanently "${title}"? A’ore e taea te undo.`,
      defaultDirUpdated: 'Directory project default i update — pu’uri i tahi chat hou (Ctrl/⌘+N) no a take effect',
      defaultsTo: label => `Default i te ${label}.`
    },
    toolsets: {
      loadingConfig: "Te fa'auta ra i te fa'ata'iraa",
      savedTitle: "Kua fa'ahitihia te parau ti'araa",
      removedTitle: "Kua fa'aorehia te parau ti'araa",
      set: "Fa'ata'ahia",
      notSet: "Aita i fa'ata'ahia",
      selectedTitle: "Kua ma'itihia te rave'a",
      failedLoad: "Aita i nehenehe te fa'ata'iraa o te mau taputapu i te fa'auta",
      noProviderOptions:
        "Aita e mā'itira no te mau fa'ahoro'a i roto i tēnei pūha'a rave — fa'aōhia, e rave nō i tō fa'anahonaho o tēnei taime.",
      noProviders: "Aita e mau fa'ahoro'a e vai ra no tēnei pūha'a rave i tēnei taime.",
      ready: 'Ua rite',
      needsSignIn: "E ti'a i te tomo atu",
      needsSetup: "E ti'a i te fa'anahonaho",
      openamerIncluded: "E vai nei i roto i te ha'api'ira'a OpenAmer — tomo atu i OpenAmer Portal no te fa'aō.",
      openamerAuthNeededTitle: 'Tomo atu i OpenAmer Portal',
      openamerAuthSignIn: 'Tomo atu',
      openamerAuthDoneTitle: 'Ua hono OpenAmer Portal',
      openamerAuthDoneMessage: "Ua fa'aōhia tō mau tuha'a hope o te ha'api'ira'a i tēnei taime.",
      openamerAuthFailed: 'Aita i oti te tomo atu i OpenAmer Portal',
      noApiKeyRequired: "Aita e pāpā'ira'a API e hina'aro.",
      postSetupInstalledHint: "Ua fa'atūhia. Rave fa'ahou i te fa'anahonaho ia ino ana te tahi mea.",
      postSetupRun: "Rave i te fa'anahonaho",
      postSetupRerun: "Rave fa'ahou i te fa'anahonaho",
      postSetupInstalled: "Ua fa'atūhia",
      postSetupRunning: "Te fa'atū ra…",
      postSetupStarting: "Te ha'amata ra…",
      postSetupCompleteTitle: "Ua oti te fa'anahonaho",
      postSetupErrorTitle: "Ua oti te fa'anahonaho me te mau hape",
      webCapabilityUnset: "aita i fa'ataahia",
      webUseForSearch: "Fa'aohipa no te mā'imi",
      webUseForExtract: "Fa'aohipa no te tītī",
      webUsedForSearch: "Tuhaa muri mā'imi",
      webUsedForExtract: 'Tuhaa muri tītī',
      loadingModels: "Te uta nei i te tāpura hi'oraa...",
      modelSectionTitle: "Hi'oraa",
      modelInUse: "Fa'aohipahia",
      modelDefault: "Fa'atumu",
      modelInactiveHint: "Ma'iti i teie tuhaa muri i mua no te taui i tōna hi'oraa.",
      modelSelectedTitle: "Hi'oraa ma'itihia",
      terminalBackend: {
        sectionTitle: "Tuhaa muri ha'apa'oraa",
        loading: "Te hi'opo'a nei i te mau tuhaa muri ha'apa'oraa…",
        failedLoad: 'Aita i nehenehe i te uta i te mau tuhaa muri terminal',
        ready: 'Ua rite',
        needsSetup: "Ti'a i te fa'atere",
        unavailable: 'Aita e mauraa',
        inUse: "Fa'aohipahia",
        selectedTitle: "Ua ma'itihia te tuhaa muri",
        needsSetupHint:
          "E nehenehe oe e ma'iti i teie tuhaa muri i teie nei — e topa te mau fa'aueraa e tae roa i te oti o te fa'atere.",
        selectedMessage: backend => `E fa'atere nei ngā parau terminal via ${backend}. No te mau session hou.`,
        failedSelect: backend => `E 'ēnei te ho'oira ${backend}`
      },
      savedMessage: key => `Ua faʻaʻāpīhia ${key}.`,
      removedMessage: key => `Ua tatarahia ${key}.`,
      failedSave: key => `Failed i te save ${key}`,
      failedRemove: key => `Failed i te remove ${key}`,
      failedReveal: key => `Failed i te reveal ${key}`,
      removeConfirm: key => `Remove ${key} i te .env?`,
      selectedMessage: provider => `Te ʻohipa nei ${provider} i teie nei.`,
      failedSelect: provider => `Failed i te select ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Ua haʻaputuhia ${provider}, eita rā e ʻohipa hou a tomo ai ʻoe i te tomoraʻa OpenAmer.`,
      postSetupHint: step =>
        `Backend nei e hī’ai i tahi install (${step}). E run i te machine nei — e fa’atā i tahi minū.`,
      postSetupCompleteMessage: step => `Ua tāutahia ${step}.`,
      postSetupErrorMessage: step => `Hō'ē 'āpī ${step}.`,
      postSetupFailed: step => `E 'ēnei te fa'atere ${step}`,
      webSearchActive: backend => `ʻImi: ${backend}`,
      webExtractActive: backend => `Fa'aumu: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Nā ${provider} e haʻapaʻo nei i te ${capability} o te natirara.`,
      failedSelectCapability: provider => `E 'ēnei te fa'atere ${provider}`,
      modelCount: count => `Hōhoʻa ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `E tano ${model} i te mau tuhaʻa ohipa ʻāpī.`,
      failedSelectModel: model => `E 'ēnei te ho'oira ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Mau pito taa ê',
      delete: 'Tāpū pito',
      emptyTitle: 'Aita e pito taa ê',
      emptyDesc: 'Tāpiri i te pito e tano e OpenAI i raro nei.',
      providerId: 'ID o te rave',
      endpointUrl: 'URL pito',
      defaultModel: "Hoho'a taumata",
      apiKey: 'Taviri API',
      useForNewChats: 'Faaoa no te mau aparauraa api',
      discover: 'Hura i nā modelua',
      newEndpoint: 'Te endpoint mō hou'
    },
    computerUse: {
      checking: 'Te hia i te ātea o Computer Use…',
      installHint: 'Installa i te backend cua-driver i raro nei i te whakawhere i tēnei mīhini.',
      screenRecording: 'Te tuhi i te mata',
      driverHealth: 'Te ora o te driver',
      ready: 'Ua rite Computer Use. Pēhea atu i te agent i te hopu i tētahi app ma te pā i te haere.'
    },
    uninstall: {
      dangerZone: 'Te zōne utua',
      confirm: 'Hapū i te uninstall',
      action: 'Uninstall i OpenAmer',
      guiTitle: 'Uninstall i te Chat GUI anake',
      guiDesc: 'Tango i tēnei app desktop. Te agent OpenAmer, tōu config, me nā kōrero, e tāpau.',
      guiConsequence: 'te Chat GUI desktop (tēnei app me tōna rara)',
      liteTitle: 'Uninstall i te GUI + te agent, e faaapa i tōu rara',
      liteDesc:
        'Tango i te app me te agent OpenAmer, engari e faaapa i te config, nā kōrero, me nā mīraka no te reinstall a muri ake.',
      liteConsequence: 'te Chat GUI me te agent OpenAmer (te config, nā kōrero, me nā mīraka e faaapā)',
      fullTitle: 'Uninstall i te mea katoa',
      fullDesc:
        'Tango i te app, te agent, me nā rara katoa a te whakamahi - config, kōrero, ngā mahi kōtiti, mīraka, ripo.',
      fullConsequence:
        'TE MEA KATOA - te Chat GUI, te agent OpenAmer, me nā config, kōrero, mīraka, me nā ripo katoa a āu'
    },
    billingUi: {
      threshold: 'Te hia',
      thresholdAria: 'Te hia o te refill aunoa',
      reloadTo: 'Te uta hou ki te',
      reloadToAria: 'Te nuinga o te uta hou o te refill aunoa',
      turnOffQuestion: 'Huri i te refill aunoa?',
      turnOff: 'Huri',
      disable: "Ta'a",
      openVerification: 'Tōpū i te peue a te hōro',
      dismiss: 'Horo',
      waiting: 'Te tatari i te haohao a te hōro…',
      verifyToContinue: 'Hōro i te haere mai',
      openPortal: 'Tōpū i te pōtara',
      currentPlan: 'Te mahere o nāianei',
      scheduled: "Fa'ari'ia",
      downgrade: "Te pō'ohi i te mahere",
      backToBilling: 'Hoki i te fatura',
      plans: 'Ngā mahere',
      noPlans: "Ua ore te mahere e hā rere i te hō'ohō i tēnei manawa.",
      tryAgain: "Nānea tā'ō"
    },
    memoryProvider: {
      loadFailed: error => `Aita i manuïa te uta i te mau fa'anahoraa o te rāve'a e horo'a i te ha'amana'o: ${error}`,
      retry: "Nānea tā'ō",
      loading: 'Te uta i ngā tātā o te kaiti memory...',
      settingsTitle: label => `${label} mau faanahoraa`,
      pillSet: label => `${label} ua faanahohia`,
      pillUnset: label => `${label} aita i faanahohia`,
      fullConfig: 'Te tātā pū...'
    }
  },
  skills: {
    tabSkills: 'Mau pūai',
    tabToolsets: 'Mau mea rave',
    tabHub: 'Hio i te Hub',
    all: 'Atoa',
    searchSkills: 'A imi i te mau pūai...',
    searchToolsets: 'A imi i te mau mea rave...',
    refresh: "A fa'apa'ari i te mau pūai",
    refreshing: "Te fa'apa'ari nei i te mau pūai",
    loading: "Te fa'auta nei i te mau pūai...",
    noSkillsTitle: 'Aita mau pūai i itea',
    noSkillsDesc: "A tamata i te imiraa lau ārave'a aore rā te tahi va'a tu'u.",
    noToolsetsTitle: 'Aita mau mea rave i itea',
    noToolsetsDesc: "A tamata i te imiraa lau ārave'a.",
    noDescription: "Aita te fa'amāramarama.",
    configured: "Ua fa'atano'ohia",
    needsKeys: "E ti'a te mau tāviri",
    visionModelHint:
      "Te hi'oraa e fa'aau nei i tō fa'atano'ohia rave'a tauturu — te rave'a nehenehe i te hi'oraa e mā'itihia i reira, 'aore i te mau rave'a fa'ata'ahia i nei.",
    visionModelLink: "A mā'iti i te rave'a hi'oraa i roto i te Fa'atano'ohia → Mau rave'a",
    skillsLoadFailed: "Ua topa te fa'auta i te mau pūai",
    toolsetsRefreshFailed: 'ʻAita te mau pūpū taputapu i ʻapī',
    skillEnabled: 'Ua faʻaʻohipa te aravihi',
    skillDisabled: 'Ua faʻaʻore te aravihi',
    toolsetEnabled: 'Ua faʻaʻohipa te pūpū taputapu',
    toolsetDisabled: 'Ua faʻaʻore te pūpū taputapu',
    sortMostUsed: 'Faʻaʻohipa pinepine',
    sortMostUsedDesc: '↓ Faʻaʻohipa pinepine',
    sortLeastUsedAsc: '↑ Faʻaʻohipa iti',
    enableAll: 'Faʻaʻohipa atoʻa',
    disableAll: 'Faʻaʻore atoʻa',
    disableUnused: 'Faʻaʻore i te mau mea ʻore i faʻaʻohipa',
    bulkNoChange: 'ʻAita e mea e taui.',
    provenance: {
      agent: 'Ua haʻapiʻi',
      bundled: 'Roto noa',
      hub: 'Pū'
    },
    changesApplyNewSessions: 'E tau te mau tauiraa i te mau haʻamata apī.',
    skillUpdated: 'Ua faʻaʻapī te aravihi',
    edit: 'Taui',
    archive: 'Putaʻa',
    hub: {
      close: 'Tāpuni',
      files: 'Mau putu',
      noReadme: "Aita e hi'opo'ara'a SKILL.md no teie aravihi.",
      trust: {
        builtin: 'I roto',
        trusted: "Ti'aturi",
        community: 'Huiraatira'
      },
      verdictSafe: 'Pāpū',
      verdictCaution: "Ha'apao",
      verdictDangerous: "Mata'u",
      policyAllow: "Fa'atano e fa'ati'a",
      policyAsk: "Hi'opo'a hou i mua i te fa'atano",
      policyBlock: "Fa'atano tapū e te ture",
      noFindings: 'Aita e fifi paruru i itehia.',
      updateStarted: "Te fa'afou nei i te mau aravihi i fa'atanohia...",
      actionFailed: 'Ua rave ore te ohipa aravihi',
      actionLog: "Pape'a ohipa",
      loadFailed: "Ua rave ore te huita aravihi i te fa'auta",
      previewFailed: "Ua rave ore te hi'opo'ara'a aravihi",
      scanFailed: "Ua rave ore te hi'opo'ara'a paruru",
      searchFailed: "Ua rave ore te 'imi i roto i te huita",
      searchPlaceholder: 'Amuna i te skill hub',
      search: 'Imi',
      searching: 'Amuna nei...',
      connectingHubs: "Fa'atere nei i te skill hubs...",
      connectedHubs: "Hub i fa'atere:",
      featured: "Skill maita'i",
      landingHint: "Amuna i te hub ia kite i te mau skill e fa'atere mai te index official, GitHub, e te community.",
      noResults: 'Aita i kite i te skill i te hub.',
      resultCount: (count, ms) => `${count} fa’ahope’ara’a${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ua mutu te wa: ${sources}`,
      installed: "Fa'atere",
      install: 'Tāuta',
      installing: "Fa'atere nei...",
      uninstall: "Fa'aumu",
      uninstalling: "Fa'aumu nei...",
      updateAll: "Update i fa'atere",
      updating: 'Update nei...',
      preview: "Hi'ora'a nā mua",
      scan: 'Tirohia',
      scanning: 'Scan nei...',
      findings: count => `${count} mea i 'itehia${count === 1 ? '' : 's'}`,
      installStarted: name => `Fa'atere ${name}...`,
      uninstallStarted: name => `Fa'aumu ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} pūʻohu mauhaʻa e faʻaohipahia nei`,
    configureToolset: label => `Fa'atere ${label}`,
    toggleToolset: label => `Hō'ē ${label} toolset`,
    appliesToNewSessions: name => `E tano ${name} i te mau tuhaʻa ohipa ʻāpī.`,
    failedToUpdate: name => `E 'ēnei te fa'atere ${name}`,
    sortAlpha: 'Mai te A i te Z',
    bulkUpdated: count => `Ua fa‘āpīhia ${count} ${count === 1 ? 'item' : 'items'} nō te mau tau tū‘atira‘a ‘āpī.`,
    usageCount: count => `fa'a'amu ${count}×`,
    emptyNoneFound: noun => `Aita i ho'oira ${noun}`,
    emptyNothingMatches: query => `Aita i ho'oira “${query}”.`,
    emptyNoneAvailable: noun => `Aita i ho'oira ${noun} i nei.`,
    skillArchivedTitle: "Skill i fa'atā",
    skillArchivedMessage: "E fa'atere via openamer curator restore.",
    tabPlugins: 'Na plugin',
    searchPlugins: 'Hamu na plugin...',
    pluginsCount: n => `${n} mau plugin`,
    pluginsEmptyTitle: 'Aita i te mau plugin',
    pluginsEmptyDesc:
      "Fa'aputua'a tahi mai i tahi Git repository i luna — e noho inert na plugin agent a’a eia i te fa'a'aputua'a.",
    pluginsNoMatch: 'Aita i te plugin e hapa i teie hamu',
    pluginsLoadFailed: "E 'aita i te fa'atere na plugin",
    pluginsInstall: "Fa'atū",
    pluginsInstallOk: name => `Plugin "${name}" ua fa'aputua'a`,
    pluginsInstallFailed: "Fa'aputua'a i te hapa",
    pluginsInstallPlaceholder: "owner/repo a'a e https://github.com/owner/repo",
    pluginsRescan: 'Hamu anuanuanu',
    pluginsRescanFailed: 'Hamu anuanuanu i te hapa',
    pluginsStatusDisabled: "fa'a'aputua'a 'aita",
    pluginsStatusEnabled: "fa'a'aputua'a",
    pluginsSearchFailed: 'Hamu GitHub i te hapa',
    pluginsDiscoverAction: query => `Hamu GitHub no "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} mau repository i tāpēhia openamer-plugin no "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Aita i te mea i GitHub no "${query}" — e hamu noa i na repository e mau i te topic openamer-plugin, e te hamu GitHub 'aita i te fa'atere e mau i te limit. Fa'aputua'a tahi i te owner/repo i luna.`,
    pluginsStatusInactive: 'eita e oho',
    pluginsToggleFailed: "E 'aita i te fa'a'aputua'a i te plugin"
  },
  starmap: {
    title: "Hōho'a haamana'oraa",
    close: "Pōhi i te hōho'a haamana'oraa",
    refresh: "Fa'ahou",
    memory: "Haamana'oraa",
    filterAll: 'Atoa',
    filterUsed: 'Faaohipahia',
    filterLearned: 'Haapii',
    viewGraph: "Hōho'a",
    loadFailed: "Aita i nehenehe i te uta i te hōho'a haamana'oraa",
    loading: 'Te uta nei…',
    emptyTitle: 'Aita e mea i haapii',
    emptyDesc:
      "Ia ha'amau nei OpenAmer i te mau aravihi e te mau haamana'oraa no ta oe ohipa, e itehia mai ai ratou i reira.",
    share: "Fa'ati i te mapi",
    shareHint:
      "A papi i te kode no te fa'ati i teie mapi, aore ra a fa'apiri i te ho'e no te uta. E vai noa te huru o te fa'anahoraa, aita te mau haamana'oraa e te mau aravihi.",
    shareTitle: "Fa'aau / fa'atau i te mapi",
    sharePlaceholder: "Fa'apiri i te kode mapi…",
    copy: 'Papi i te kode mapi',
    copied: 'Ua papi!',
    importMap: "Fa'aau i te mapi",
    importBtn: 'Uta',
    importEmpty: "Tāpiri i te papa'i mapi nō te fa'aū.",
    importedBadge: 'Mapi i tāpiri mai',
    resetToMine: "Ho'i i tō'u mapi",
    subtitle: (nodes, clusters) => `${nodes} 'aravihi i roto i te ${clusters} pupu`,
    importSuccess: nodes => `Ua fa‘autahia te hōho‘a fenua e ${nodes} ${nodes === 1 ? 'node' : 'nodes'} tō roto.`
  },
  agents: {
    close: 'Tāpuni i te mau tavini',
    title: "Fa'atupu i te rā'au",
    subtitle: 'Te ohipa ora a te mau tavini nō roto no teie taime.',
    emptyTitle: 'Aita e mau tavini nō roto ora',
    emptyDesc: "Ia tu'u te ho'ē taime i te ohipa, e anavai te mau tavini tamari'i i tā rātou ha'ere i 'ōnei.",
    running: 'Te rave',
    failed: 'Ua hapa',
    done: 'Ua oti',
    streaming: 'Te anavai',
    files: 'Mau putu',
    ageNow: 'Teie nei',
    moreFiles: count => `+${count} mau file`,
    delegation: index => `Mana ${index}`,
    workers: count => `${count} rave 'ohipa`,
    workersActive: count => `${count} e 'ohipa ra`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} e tere nei`,
    failedCount: count => `${count} i manuïa 'ore`,
    toolsCount: count => `${count} mau tauiha'a`,
    filesCount: count => `${count} mau putu'ite`,
    updatedAgo: age => `fa'atere ${age}`,
    ageSeconds: seconds => `${seconds} tetoni i ma'iri`,
    ageMinutes: minutes => `${minutes} minuti i ma'iri`,
    ageHours: hours => `${hours} hora i ma'iri`,
    ageDays: days => `${days} mahana i ma'iri`,
    durationSeconds: seconds => `${seconds} tetoni`,
    durationMinutes: (minutes, seconds) => `${minutes} minuti ${seconds} tetoni`,
    tokens: value => `${value} tāpa'o`
  },
  commandCenter: {
    close: "Tāpuni i te pu fa'atere",
    paletteTitle: "Papa fa'atere",
    back: "Ho'i",
    searchPlaceholder: "A imi i te mau taime, mau hi'oraa, e mau ohipa",
    goTo: 'Haere i',
    goToSession: 'Haere i te taime',
    branches: "Mau āma'a",
    commands: "Mau fa'auera'a",
    commandCenter: "Vāhi Fa'auera'a",
    appearance: "Hoho'a",
    settings: "Mau fa'atere",
    changeTheme: "Ho'e i te tumu hoho'a",
    changeColorMode: "Ho'e i te huru 'ū…",
    pets: {
      title: "Mau pōti'are",
      placeholder: "Rapa'a i te mau pōti'are…",
      loading: "Te uta ra i te fare hō'ē'ē petdex…",
      error: "Aita i nehenehe i te tae atu i te fare hō'ē'ē petdex.",
      staleBackend: "Tāmata fa'ahou iā OpenAmer no te mau pōti'are — e mea mua te backend i tēnei fa'anahora'a.",
      empty: "Aita e pōti'are e tano ana.",
      turnOff: 'Tāpū',
      turnOn: "Fa'aora",
      installed: "Ua fa'atū",
      generatedTag: "Ua fa'atupu",
      adoptFailed: "Aita i nehenehe i te fāri'i i tēnā pōti'are.",
      toggleFailed: "Aita i nehenehe i te huri i te pōti'are.",
      noneAvailable: "Aita e pōti'are e vai ra — ma'itihia te ho'ē i raro nei no te fa'atū."
    },
    generatePet: {
      title: "Fa'atupu i te ho'e animara",
      placeholder: "Fa'ata'a i te ho'e animara e fa'atupu…",
      promptHint: "Tāpa'o i te fa'ata'ara'a, e pēhi iā Enter no te fa'ata'a i 'e māha hi'ora'a.",
      readyHint: "Pēhi iā Enter no te fa'ata'a i 'e māha hi'ora'a mai ta 'oe fa'ata'ara'a.",
      generate: "Fa'atupu",
      generating: "Te fa'atupu nei…",
      retry: "Fa'aau fa'ahou",
      hatch: "Pū'ā",
      spawning: 'Te fanau nei…',
      hatching: "Te pū'ā nei i ta 'oe animara…",
      hatchingSub: "Te fa'aora nei iāna…",
      hatched: "Ua pū'ā!",
      hatchComposing: "Te fa'ata'ahia nei…",
      hatchSaving: 'Fatata roa…',
      namePlaceholder: "Fa'a'ī'oa i ta 'oe animara",
      staleBackend: "Fa'afou iā OpenAmer no te fa'atupu i te mau animara.",
      backgroundHint: "E nehenehe 'oe e pāpū i te mea nei — e fa'ārave mai OpenAmer iā 'oe i te taime e oti ai.",
      slowProviderHint: "E rave paha teie i te mau minuti e rave'a.",
      remix: "Fa'ano'ano",
      remixConfirmTitle: "Fa'ano'ano i teie hi'ora'a?",
      remixConfirmBody: "Te fa'atupu nei teie i te mau hira'a apî ma teie ei ti'ara'a. E mau minuti paha.",
      genericError: "Ua mania te fa'atupura'a — tamata fa'ahou aore râ, maiti i te hoê mana'o.",
      referenceImageTooLarge: "Ua rahi roa te hoho'a ti'ara'a. Fa'aaoa i te hoê i raro a'e i te 16 MB.",
      referenceImageInvalid:
        "Aita i nehenehe i te tai'o i taua hoho'a ti'ara'a ra. Tamata i te PNG, JPG, WebP, aore râ GIF.",
      adopt: "Fari'i",
      startOver: 'Haamata faahou',
      hatchRow: (_state, done, total) => `Sketching frame ${done} i te ${total}…`
    },
    installTheme: {
      title: "Fa'atu'u i te tema…",
      pageTitle: "Fa'atu'u i te tema",
      placeholder: 'A imi i te VS Code Marketplace...',
      loading: 'Te imi nei i te Marketplace...',
      error: 'Aita i nehenehe i te tapae atu i te Marketplace.',
      empty: 'Aita e tema e tau ana.',
      install: "Fa'atu'u",
      installing: "Te fa'atu'u nei...",
      installed: "Ua fa'atu'u",
      installs: count => `${count} ha'amaura'a`
    },
    settingsFields: "Mau apoo o te fa'atano'a",
    mcpServers: 'Mau tavini MCP',
    archivedChats: "Mau aparaura'a i tai'apahia",
    sections: {
      maintenance: "Fa'atere",
      sessions: "Mau tau'ara'a",
      system: "Fa'anahora'a",
      usage: 'Amui'
    },
    maintenance: {
      curatorNeverRan: 'Aita i ravehia',
      pause: "Ha'apu",
      resume: "Fa'aaui",
      runNow: 'Rave i teie nei',
      memoryData: "Rau'eraa ha'amanō",
      memoryDataDesc: "Te mau puta ha'amanō i roto noa e tu'uhia i roto i te mau vāhi atoa",
      builtinMemory: 'i roto noa',
      memoryFile: "Ha'amanō a te tavini (MEMORY.md)",
      userFile: "Papa'iraa ta'ata (USER.md)",
      empty: "ta'ere",
      resetMemory: "Fa'ahanau ha'amanō",
      resetUser: "Fa'ahanau papa'iraa",
      resetAll: "Fa'ahanau ia raua",
      resetFailed: "Aita fa'ahanau ha'amanō i manuïa",
      running: 'Te rave ra...',
      viewLog: 'Tapura ohipa',
      runOps: 'Tirotiro',
      doctor: "Ha'ere i te taote",
      doctorDesc: "Tirotiro ora i te ha'utiraa, fa'anahoraa, e te mau ravea",
      securityAudit: 'Tirotiro paruru',
      securityAuditDesc: "Tirotiro fa'anahoraa e aravihi no te mau fifi",
      backup: "Hamani ha'aputuraa",
      backupDesc: "Fa'apipi'i i te fa'anahoraa, ha'amanoraa, aravihi, e tau'araa",
      debugShare: "Fa'a'ite hape",
      debugShareDesc:
        "Fa'apa'ehia te parau tirotiro ha'apau e te mau parau, a noaa te mau reta fa'a'ite (e iriti noa i roto 6h)",
      debugShareRunning: "Te fa'apa'ehia nei te parau tirotiro hape...",
      debugShareLinks: "Mau reta fa'a'ite",
      debugShareFailed: "Ua hapa te fa'a'ite hape",
      copyLink: 'Kopii i te reta',
      linkCopied: 'Ua kopiihia te reta',
      curator: 'Tiaki aravihi',
      curatorDesc: "Tirotiro i muri nei e fa'aputu i te mau aravihi tahito i hamanihia e te tāvini",
      curatorPaused: "Ua fa'ata'ahia",
      curatorActive: "Ua ha'ere",
      curatorDisabled: "Ua fa'apou",
      curatorLastRun: when => `Te huli muri ${when}`,
      memoryProvider: name => `Provider active: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Horo ${target}? E kore e taea e fa'aoti atu.`,
      resetDone: files => `Kua horo ${files}.`,
      actionStarted: name => `Ua ha’amata ${name} — te tai’ohia ra te mau ha’apāpāra’a ’āpī...`,
      actionFailed: name => `’Aita ${name} i ha’amata`
    },
    logSearchPlaceholder: 'Tātari i te mau rārangi parau...',
    startInBranch: branch => `Conversation hou i ${branch}`,
    sectionDescriptions: {
      maintenance: 'Diagnostics, backups, curator, e memory data',
      sessions: "Amuna e fa'atere i te mau session",
      system: 'Status, logs, e system actions',
      usage: 'Token, cost, e skill activity'
    },
    nav: {
      newChat: {
        title: 'Session hou',
        detail: "Fa'atere i te session hou"
      },
      settings: {
        title: "Fa'atanora'a",
        detail: "Fa'atere OpenAmer desktop"
      },
      skills: {
        title: 'Ahuatanga',
        detail: 'Skills, tools, e MCP servers'
      },
      messaging: {
        title: "Te mau poro'i",
        detail: "Fa'atere Telegram, Slack, Discord, e a'o"
      },
      artifacts: {
        title: 'Te mau mea i hāmanihia',
        detail: 'Kite i te mau output'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sessions',
        detail: "Amuna, pin, e fa'atere i te mau session"
      },
      system: {
        title: "Pāpa'i o te fa'anahora'a",
        detail: "Huru o te 'ūputa, mau parau pāpa'i, fa'a'ohipa fa'ahou/fa'a'āpī"
      },
      usage: {
        title: "Paepae fa'a'ohipara'a",
        detail: "Te mau tāpa'o, te ha'amāu'ara'a, e te 'ohipara'a o te mau 'aravihi"
      }
    },
    providerNavigate: 'Haere',
    providerSessions: "Te mau tuha'a 'ohipara'a",
    refresh: "Fa'a'āpī",
    refreshing: "Te fa'a'āpīhia ra...",
    noResults: "'Aita e fa'ahope'ara'a e tano i te mā'imira'a.",
    pinSession: "Tāpe'a i te tuha'a 'ohipara'a",
    unpinSession: "Tātara i te tāpe'ara'a o te tuha'a 'ohipara'a",
    exportSession: "Fa'ahōpoi i te tuha'a 'ohipara'a i rāpae",
    deleteSession: "Tūmā i te tuha'a 'ohipara'a",
    noSessions: "'Aita ā e tuha'a 'ohipara'a.",
    gatewayRunning: 'E rere ana te gateway messaging',
    gatewayStopped: 'Kua mutu te gateway messaging',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Na session active ${count}`,
    restartGateway: 'Restart i te gateway',
    gatewayRestartFailed: 'Kua hapa te restart i te gateway.',
    updateOpenAmer: 'Update i OpenAmer',
    actionRunning: 'e rere ana',
    actionDone: 'kua oti',
    actionFailed: 'kua hapa',
    actionStartedWaiting: 'Kua haere te action, e tatari ana i te status...',
    loadingStatus: 'E loading ana te status...',
    recentLogs: 'Log recent',
    noLogs: 'Aita rava e loading ana nā log.',
    days: count => `${count}m`,
    statSessions: 'Te mau tau tū’atira’a',
    statApiCalls: 'Te mau karapu API',
    statTokens: 'Token i reneru/i puta',
    statCost: 'Cost est.',
    actualCost: cost => `mono'i ${cost}`,
    loadingUsage: 'E loading ana te usage...',
    noUsage: period => `Aita e usage i te ${period} rā i muri atu.`,
    retry: "Fa'aou",
    dailyTokens: 'Token daily',
    input: "ma'i",
    output: 'puta',
    noDailyActivity: 'Aita e activity daily.',
    topModels: 'Model top',
    noModelUsage: 'Aita e usage model i nei.',
    topSkills: 'Skill top',
    noSkillActivity: 'Aita e activity skill i nei.',
    actions: count => `${count} ’ohipa`,
    logFile: "Te fa'ateni tuhituhi",
    logLevel: "Te ta'ataha"
  },
  messaging: {
    search: 'A imi i te mau poroi...',
    loading: 'Te uta ra i te mau vāhi poroi...',
    loadFailed: 'Aita i manuïa te uta i te mau vāhi poroi',
    states: {
      connected: "Ua fa'atitia",
      connecting: 'Te tāpiri nei',
      disabled: "Tape'ahia",
      fatal: 'Hape',
      gateway_stopped: "Ua ta'oto te faitoto'a ha'aporo'i",
      not_configured: "E ti'a fa'anaho",
      pending_restart: "E ti'a e ha'amata fa'ahou",
      retrying: "Te tamata fa'ahou nei",
      startup_failed: "Ua hape te ha'amata"
    },
    unknown: "Aita i 'ite",
    hintPendingRestart: "A ha'amata fa'ahou i te faitoto'a mai te pae tū'aro'a no te fa'ao'o i tēnei tauira'a.",
    hintGatewayStopped: "A ha'amata i te faitoto'a mai te pae tū'aro'a no te tāpiri.",
    credentialsSet: "Ua fa'atū te mau parau ha'amau",
    needsSetup: "E ti'a fa'anaho",
    gatewayStopped: "Ua ta'oto te faitoto'a ha'aporo'i",
    getCredentials: "A rave i tō mau parau ha'amau",
    openSetupGuide: "A iriti i te arata'i fa'anaho",
    required: "E ti'a",
    recommended: "E fa'aitoito",
    noTokenNeeded:
      "Aita teie pupu e ti'a i te token i 'onei. A fa'a'ō i te arata'i fa'anaho i runga, e a fa'atū iāna i raro.",
    enabled: "Ua fa'atū",
    disabled: 'Tāpūhia',
    unsavedChanges: "Huringa 'aita i fa'atihahia",
    saving: "Te fa'ati'a nei...",
    saveChanges: "Fa'ati'a i te mau huringa",
    saved: "Ua fa'atihahia",
    replaceValue: 'Mono i te faura o teie nei',
    openDocs: "Apre i te mau ve'a",
    restartToApply: 'E rave teie huringa i muri i te haamataraa o te gateway.',
    restartToReconnect: "E rave te mau ti'araa 'āpī i muri i te haamataraa o te gateway.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: "Hamanihia te bot ma @BotFather, a muri iho tāpura i te token e horo'a mai.",
        placeholder: 'Tāpura i te token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Mau ID ta'ata fa'atihahia Telegram",
        help: "Fa'ahemo. Mau ID numera i fa'ata'ahia i te virgula mai @userinfobot. Aita teie, e nehenehe te tahi ta'ata e DM i tō bot."
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: "E mea ti'a noa i roto i te mau reta i reira te Telegram e tāpūhia."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: "Hamanihia te mau rave'a i roto i te Discord Developer Portal, tāpirihia te bot, a muri iho tāpura i tōna token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "Mau ID ta'ata fa'atihahia Discord",
        help: "Fa'ahemo. Mau ID ta'ata Discord i fa'ata'ahia i te virgula."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Huru pahonoraa',
        help: 'Matamua, atoa, aore ranei e tamate.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: "Faati'a i te mau taata atoa Discord",
        help: "Faarooraa ana'e. Ia mau, e nehenehe te mau taata atoa e DM i te bot ma te aore e tabula faati'a."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ravea fare',
        help: 'Ravea e hapono ai te bot i te mau poroi faaitoito (te faaiteraa a cron, te mau faahaamanaoraa).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "I'oa o te ravea fare",
        help: "I'oa faaite no te ravea fare i roto i te mau log e te faaiteraa o te huru."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Faati'a i te mau taata atoa iMessage",
        help: "Ia mau, e faarue i te tabula faati'a BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: "Faati'a i te mau taata atoa Mattermost"
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ravea fare'
      },
      QQ_ALLOW_ALL_USERS: {
        label: "Faati'a i te mau taata atoa QQ"
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Ravea fare QQ',
        help: 'Ravea matamua aore ranei pupu no te haponoraa a cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "I'oa o te ravea fare QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: "Faaohipa i te token bot no OAuth & Permissions i muri a'e i te faaapiraa i ta oe app Slack.",
        placeholder: 'Faapiri i te token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: "Aparahi i te token app-level e hia'ai nei no te Socket Mode.",
        placeholder: 'Paste i te Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: "Slack user ID e fa'atiraia",
        help: "E recommended. Slack user ID e fa'atiraia, fa'a'apa'o i te comma."
      },
      MATTERMOST_URL: {
        label: 'Te URL fare hui',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Te token Bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "User ID e fa'atiraia",
        help: "E recommended. Mattermost user ID e fa'atiraia, fa'a'apa'o i te comma."
      },
      MATRIX_HOMESERVER: {
        label: 'Te URL fare hui matua',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Te token ma'a"
      },
      MATRIX_USER_ID: {
        label: 'Te ID Bot user',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Matrix user ID e fa'atiraia",
        help: "E recommended. User ID e fa'atiraia, fa'a'apa'o i te comma i te format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'Te URL fare vaerevaere Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL no te signal-cli REST bridge e rere ana.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numera phone',
        help: 'Te numera e register ana i tō signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: "Signal users e fa'atiraia",
        help: "E recommended. Signal identifiers e fa'atiraia, fa'a'apa'o i te comma."
      },
      WHATSAPP_ENABLED: {
        label: "Fa'a'ohipa i te tū'atira'a WhatsApp",
        help: "E fa'ata'ahia iho e te pātene i raro nei. 'Eiaha e taui maori rā 'ua 'ite 'oe e mea tītauhia."
      },
      WHATSAPP_MODE: {
        label: "'Aratau tū'atiraa"
      },
      WHATSAPP_ALLOWED_USERS: {
        label: "Feiā fa'a'ohipa WhatsApp i fa'ati'ahia",
        help: "Fa'aitoitohia. Fa'ata'a i te mau numera niuniu aore rā te mau tāpa'o WhatsApp i te tāpa'o « , »."
      }
    },
    advanced: count => `Fa'aaoro (${count})`,
    clearField: key => `Faa'ma ${key}`,
    enableAria: name => `Fa'ara'a ${name}`,
    disableAria: name => `Fa'ati'a ${name}`,
    platformEnabled: name => `${name} fa'a'ohipahia`,
    platformDisabled: name => `${name} fa'aeahia`,
    setupSaved: name => `Ua fa'ahereherehia te fa'anahora'a o ${name}`,
    keyCleared: key => `Ua tāmāhia ${key}`,
    setupUpdated: name => `Ua fa'a'āpīhia te fa'anahora'a o ${name}.`,
    failedUpdate: name => `Kua hapa te update i ${name}`,
    failedSave: name => `Kua hapa te save i ${name}`,
    failedClear: key => `Kua hapa te clear i ${key}`,
    platformIntro: {}
  },
  webhooks: {
    deleting: 'Te tāpū nei...',
    deleted: 'Ua tāpūhia te webhook',
    deleteTitle: 'Tāpū i te webhook',
    deleteDescPrefix: 'E tāpū roa tēnei i',
    deleteDescSuffix: '. E ore e taea te faʻahoʻi.',
    newSubscription: 'Faʻaputuraa apī',
    restarting: 'Te haʻamata-faʻahou nei te gateway...',
    restartNeeded:
      'Ua faʻatītihia te mau webhook, engari e tiʻa ia haʻamata-faʻahou te gateway ia tae te fāʻatiʻiraa i te iteneti.',
    restartGateway: 'Haʻamata-faʻahou i te gateway',
    restartingGateway: 'Te haʻamata-faʻahou nei...',
    enabledRestarting: 'Ua faʻatītihia te mau webhook; te haʻamata-faʻahou nei te gateway...',
    all: '(atoa)',
    deliverOnly: 'faʻaave noa',
    createdTitle: 'Ua hamanihia te faʻaputuraa',
    createdSecretHint: 'Kope i te parau huna i teie nei — e faʻaite noa i te hoʻe taime.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Parau huna (faʻaite hoʻe taime)',
    done: 'Ua oti',
    fieldName: 'Iʻoa',
    fieldNamePlaceholder: 'hei hiʻoraʻa: github-push',
    fieldDescription: "Fa'amatalara'a",
    fieldDescriptionPlaceholder: 'Te ohipa o teie webhook (ma te hinaaro)',
    fieldEvents: "Te mau tupura'a",
    fieldEventsPlaceholder: "Fa'ata'ata'a i te mau ve'a, vaiho noa no te mau mea ato'a",
    fieldSkills: 'Aravihi',
    fieldSkillsPlaceholder: "Te mau i'oa aravihi i fa'ata'ata'a i te mau ve'a (ma te hinaaro)",
    fieldDeliver: "Fa'aoo i",
    fieldDeliverOnly: "Fa'aoo noa i te payload",
    fieldPrompt: "Fa'aarahi",
    fieldPromptPlaceholder: "Te mau fa'aarahira'a no te agent ia tupu teie webhook (ma te hinaaro)",
    nameRequired: "E ti'a te i'oa",
    create: 'Hamani',
    creating: 'Te hamani ra...',
    created: 'Ua hamani',
    copy: 'Tārua',
    deliverOptions: {
      log: 'Puta ohipa',
      email: 'Reta uira',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      github_comment: "Mana'o i ni'a ia GitHub"
    },
    search: "'Imi i te mau pi'ira'a tahua...",
    loading: "Te fa'autahia ra te mau pi'ira'a tahua...",
    loadFailed: "'Aita i manuia te fa'autara'a i te mau pi'ira'a tahua",
    subscriptions: (count: number) => `Mau tāpa'ora'a (${count})`,
    hint: "E fa'a'ohipa-oioi-hia te mau tauira'a o te mau tāpa'ora'a 'ia tere te pū fāri'i. E pāto'i te mau tāpa'ora'a i fa'a'orehia i te mau 'ohipa e tomo mai.",
    empty: "'Aita ā e tāpa'ora'a pi'ira'a tahua.",
    disabledTitle: "Ua fa'a'orehia te pū fāri'i pi'ira'a tahua",
    disabledBody:
      "E tahua tomo ta'a 'ē tō te mau pi'ira'a tahua. Fa'ati'a i te reira i'ō nei nō te fāri'i i te mau 'ohipa HTTP e tomo mai; e hina'arohia te mau 'avei'a 'āparaura'a mai te peu noa e hāpono te hō'ē tāpa'ora'a i ni'a i Telegram, Discord, Slack, aore rā i te tahi atu 'avei'a.",
    enable: "Fa'ati'a i te mau pi'ira'a tahua",
    enabling: "Te fa'aora ra...",
    enabled: (name: string) => `Ua fa'aorahia: "${name}"`,
    disabled: (name: string) => `Ua fa'apohehia: "${name}"`,
    enableRow: "Fa'aora",
    disableRow: "Fa'apohe",
    delete: 'Tūmā',
    deleteFailed: (name: string) => `Aita i manuia te tūmāra'a ia "${name}"`,
    toggleFailed: (name: string) => `Aita i manuia te fa'a'āpīra'a ia "${name}"`,
    restartFailed: (detail: string) => `Aita i manuia te ha'amatara'a fa'ahou i te 'ūputa${detail}`,
    createFailed: (detail: string) => `Aita i manuia te hāmanira'a: ${detail}`
  },
  profiles: {
    renameMenu: "Hō'ē i te i'oa…",
    editSoul: "Fa'ahiti i SOUL.md…",
    copySetup: "Tapa'o i te fa'anohora'a",
    copying: "Te tāpa'o nei…",
    modelLabel: 'Motela',
    skillsLabel: 'Aravihi',
    notSet: "Aita i fa'atano",
    soulDesc: "Te fa'a'ō'ero'a pūnaha e te mau fa'auera'a persona i roto i tēnei fa'anohora'a.",
    soulOptional: 'eita e titauhia',
    soulPlaceholderCloned: "i tāpa'o",
    soulPlaceholderEmpty: 'mā',
    unsavedChanges: "Tauira'a aita i tapa'o",
    loadingSoul: 'Te uta nei i SOUL.md…',
    emptySoul: "SOUL.md mā — ha'amata i te papa'i i te persona…",
    saving: "Te tapa'o nei…",
    saveSoul: "Tapa'o i SOUL.md",
    deleteTitle: "Tāpe'a i te fa'anohora'a?",
    deleteDescPrefix: "E tāpe'a tēnei i",
    deleteDescMid: "e tāpe'a i tōna",
    deleteDescSuffix: "pū'ohu. Eita e nehenehe e fa'ata'ira.",
    deleting: "Te tāpe'a nei...",
    createDesc: "E mau taiao OpenAmer tū'ati te mau profile: e tū'ati te fa'anahora'a, te mau aravihi e te SOUL.md.",
    nameLabel: "I'oa",
    cloneFrom: "Ha'apapa mai",
    cloneFromNone: "'Aita (mea 'ore)",
    cloneFromDesc:
      "Te ha'apapa nei i te fa'anahora'a, te mau aravihi e te SOUL.md mai roto i te profile matapuna i mā'itihia.",
    cloneFromDefault: "Ha'apapa mai i te mātāmua",
    cloneFromDefaultDesc: "Ha'apapa i te fa'anahora'a, te mau aravihi e te SOUL.md mai roto i tō profile mātāmua.",
    nameRequired: "E ti'a te i'oa.",
    creating: 'Te hamani nei...',
    createAction: 'Hamani i te profile',
    renameTitle: "Fa'ai'oa i te profile",
    renameDescPrefix: "Te fa'ai'oa nei e fa'afou i te pū'āfata profile e te mau script wrapper i roto i",
    renameDescSuffix: '.',
    newNameLabel: "I'oa 'āpī",
    renaming: "Te fa'ai'oa nei...",
    created: 'Ua hamani te profile',
    renamed: "Ua fa'ai'oa te profile",
    deleted: "Ua tāpe'a te profile",
    setupCopied: "Ua ha'apapa i te fa'auera'a",
    soulSaved: "Ua fa'ahitihia SOUL.md",
    failedLoad: "Aita i manuia i te uta i te mau hoho'a",
    failedDelete: "Aita i manuia i te tāpū i te hoho'a",
    failedCopy: "Aita i manuia i te tāpa'o i te fa'auera'a fa'atupu",
    failedLoadSoul: 'Aita i manuia i te uta i SOUL.md',
    failedSaveSoul: "Aita i manuia i te fa'ahiti i SOUL.md",
    failedCreate: "Aita i manuia i te hamani i te hoho'a",
    failedRename: "Aita i manuia i te taui i te i'oa o te hoho'a",
    close: "Tāpiri i te mau parau ta'ata",
    nameHint: "Mau reta na'ina'i, mau mati, mau tā'amu e mau reni i raro. E ha'amata i te hō'ē reta aore rā mati.",
    title: "Mau parau ta'ata",
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: "'Imi i te mau parau ta'ata...",
    loading: "Te fa'autahia ra te mau parau ta'ata...",
    newProfile: "Parau ta'ata 'āpī",
    allProfiles: "Te mau parau ta'ata ato'a",
    showAllProfiles: "Fa'a'ite i te mau parau ta'ata ato'a",
    switchToProfile: name => `Huri i ni'a ia ${name}`,
    manageProfiles: "Fa'atere i te mau fa'anahora'a…",
    actionsFor: name => `Mau 'ohipa no ${name}`,
    color: 'Rēni…',
    colorFor: name => `Rēni no ${name}`,
    setColor: color => `Fa'ata'a i te rēni ${color}`,
    autoColor: 'Aunoa',
    noProfiles: "Aita ā e fa'anahora'a.",
    selectPrompt: "Mā'iti i te hō'ē fa'anahora'a no te hi'o i tōna mau ha'amāramaramara'a.",
    refresh: "Fa'a'āpī i te mau fa'anahora'a",
    refreshing: "Te fa'a'āpīhia ra te mau fa'anahora'a",
    default: "i fa'ata'ahia",
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Heipuni',
    defaultBadge: 'Mātauhia',
    rename: "Taui i te i'oa",
    soulPlaceholder: mode => `Te fa'auera'a a te fa'anahora'a / te huru ta'ata nō teie 'ā'amu.
Vaiiho 'ore nō te fa'a'ohipa i te fa'ata'ara'a mātauhia a ${mode}.`,
    invalidName: hint => `E i'oa tano 'ore. ${hint}`
  },
  cron: {
    close: 'Tapuni i te cron',
    title: "Te mau ohipa i fa'atū",
    search: 'A imi i te mau ohipa cron...',
    loading: 'Te uta nei i te mau ohipa cron...',
    states: {
      enabled: "fa'aora",
      scheduled: "fa'atū",
      running: "horo'a",
      paused: "ti'a",
      disabled: "fa'a'ore",
      error: "ha'apea",
      completed: 'oti'
    },
    deliveryLabels: {
      local: 'Teie vahi o te rorohiko',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Rata uira'
    },
    days: {
      '0': 'Tāpati',
      '1': 'Monire',
      '2': 'Māre',
      '3': 'Mete',
      '4': 'Tiare',
      '5': 'Vare',
      '6': "Mahana mā'a",
      '7': 'Tapati'
    },
    topOfHour: "I te ha'amatara o te hora tā'ato'a",
    newCron: "Cron 'āpī",
    emptyDescNew:
      "Fa'anaho i tētahi parau a'oa'o e rave i runga i tētahi cron expression. Na OpenAmer e rave e e fa'ati'a i te mau fa'ahopearaa i te vahi e mā'iti ai 'oe.",
    emptyDescSearch: "A tamata i tētahi rapu'iraa āva'e a'e.",
    emptyTitleNew: "Aita ā e mau ohipa fa'anahonahohia.",
    emptyTitleSearch: "Aita e mea i tue'a.",
    last: 'Hopea:',
    next: 'Muri:',
    noRuns: 'Aita ā e mau raveraa.',
    manage: "Fa'atere",
    showRuns: "Fa'aite i te mau raveraa",
    hideRuns: 'Huna i te mau raveraa',
    runHistory: 'Parau o te mau raveraa',
    actionsTitle: 'Mau raveraa o te ohipa cron',
    resume: "Fa'aaui i te cron",
    pause: "Fa'ata'a i te cron",
    resumeTitle: "Fa'aaui",
    pauseTitle: "Fa'ata'a",
    triggerNow: "Fa'atupu i teie nei",
    edit: "Fa'atano i te cron",
    deleteTitle: 'Tāpū i te ohipa cron?',
    deleteDescPrefix: 'E tāpū teie i',
    deleteDescSuffix: "roa. E fa'ata'a oioi i te fa'atupu.",
    deleting: 'Tē tāpū ra...',
    resumed: "Ua fa'aaui fa'ahou te cron",
    paused: "Ua fa'ata'a te cron",
    triggered: "Ua fa'atupu te cron",
    deleted: 'Ua tāpūhia te cron',
    created: 'Ua hamanihia te cron',
    updated: "Ua fa'atanohia te cron",
    failedLoad: "Aita i manuïa te fa'auta i te mau ohipa cron",
    failedUpdate: "Aita i manuïa te fa'atano i te ohipa cron",
    failedTrigger: "Aita i manuïa te fa'atupu i te ohipa cron",
    failedDelete: 'Aita i manuïa te tāpū i te ohipa cron',
    scheduleRequired: "E ti'a te taberaa.",
    scriptOnlyEditHint: "Ohipa script ana'e (aita e fa'aue AI). ID ohipa:",
    saveChanges: "Fa'asave i te mau tauiraa",
    createAction: "Fa'atupu i te cron",
    tabs: {
      jobs: 'Mau ohipa',
      blueprints: 'Mau mahere'
    },
    blueprints: {
      tab: 'Mau mahere',
      startFrom: 'Haamata mai i',
      custom: 'Taa ê',
      subtitle: 'Mau automate hamanihia',
      dialogDesc: "A fa'atano i te mau haapapuraa e a fa'atano i te taberaa.",
      scheduleIt: "Fa'atano i te taberaa",
      scheduling: "Te fa'atano ra i te taberaa...",
      scheduled: "Ua fa'atano te mahere",
      loading: 'Te uta ra i te mau mahere...',
      failedLoad: 'Aita i manuïa i te uta i te mau mahere',
      emptyTitle: 'Aita e mahere e roaa',
      emptyDesc: 'Aita e mahere automate e roaa i nia i te backend nei.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    scheduleLabels: {
      daily: "I te mau mahana ato'a",
      weekdays: "Te mau mahana 'ohipa",
      weekly: "I te mau hepetoma ato'a",
      monthly: "I te mau 'āva'e ato'a",
      hourly: "I te mau hora ato'a",
      'every-15-minutes': "I te mau 15 minuti ato'a",
      custom: "Fa'atanohia"
    },
    scheduleHints: {
      daily: "I te mau mahana ato'a i te hora 9:00 i te po'ipo'i",
      weekdays: "Mai te monire e tae atu i te mahana pae i te hora 9:00 i te po'ipo'i",
      weekly: "I te mau monire ato'a i te hora 9:00 i te po'ipo'i",
      monthly: "I te mahana mātāmua o te mau 'āva'e ato'a i te hora 9:00 i te po'ipo'i",
      hourly: "I te ha'amatara'a o te mau hora ato'a",
      'every-15-minutes': "I te mau 15 minuti ato'a",
      custom: "Te pāpa'ira'a o te tārena 'ohipa aore rā te reo mātauhia"
    },
    dayFallback: value => `mahana ${value}`,
    everyDayAt: time => `I te mau mahana ato'a i te hora ${time}`,
    weekdaysAt: time => `Mai te monire e tae atu i te pae i te hora ${time}`,
    everyDayOfWeekAt: (day, time) => `I te mau ${day} ato'a i te hora ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `I te mau 'āva'e ato'a i te mahana ${dayOfMonth} i te hora ${time}`,
    everyHourAt: minute => `I te mau hora ato'a i te minuti ${minute}`,
    actionsFor: title => `Te mau ravera'a nō ${title}`,
    failedSave: "'Aita i nehenehe e fa'aherehere i te 'ohipa tārenahia",
    editTitle: "Fa'ahuru 'ē i te 'ohipa tārenahia",
    createTitle: '’Ohipa fa’anahora ’āpī',
    editDesc:
      'Fa’ahou i te tāpura, te fa’auera’a aore rā te vāhi haponora’a. E mana te mau tauiraa i te fa’aotira’a i muri iho.',
    createDesc:
      'Fa’anaho i te hō’ē fa’auera’a ia ravehia iho. Fa’a’ohipa i te papa’ira’a cron aore rā i te hō’ē parau mai te « i te mau 15 minuti ato’a ».',
    nameLabel: 'I’oa',
    namePlaceholder: 'Ha’apotora’a parau nō te po’ipo’i',
    promptLabel: 'Fa’auera’a',
    promptPlaceholder:
      'Ha’apoto i tā’u mau ’āparaura’a Slack ’aita ā i tai’ohia, ’e hapono mai nā te rata uira i nā mea faufa’a roa a’e e 5...',
    frequencyLabel: 'Pinepinera’a',
    deliverLabel: 'Hapono i',
    deliverNeedsHomeChannel: 'fa’ata’a nā mua i te hō’ē rāve’a fāri’ira’a tumu',
    modelLabel: 'Hōho’a',
    modelDefault: 'Fa’ata’ahia (hōho’a nō te tā’āto’ara’a)',
    customScheduleLabel: 'Hōʻē rāpū',
    customPlaceholder: '0 9 * * * a i te 9am i te mau rā mahi',
    customHint: 'Hōʻē pēʻē cron, a i te mau parau pēʻē "i te mau ura" a i te "mau rā mahi i te 9am".',
    optional: 'E hōʻē',
    promptRequired: 'E mea tāmāha te prompt.',
    promptScheduleRequired: 'E mea tāmāha te prompt e te rāpū.',
    runOk: "Maita'i",
    runFailed: 'Ua hape'
  },
  artifacts: {
    search: "A hi'o i te mau artifacts...",
    refresh: "A fa'aapî i te mau artifacts",
    colLocationDefault: 'Vāhi',
    colSession: "Tāpa'oraa",
    kindImage: "hōho'a",
    kindFile: 'puta',
    kindLink: "hono'araa",
    chat: 'Aparauraa',
    copyUrl: 'Tārua URL',
    copyPath: "Tārua e'a",
    refreshing: 'Faʻaora i te mau artifact',
    indexing: 'Faʻaere i te mau artifact i te mau session',
    tabAll: 'Atō',
    tabImages: "Mau hōho'a",
    tabFiles: 'Mau putuite',
    tabLinks: 'Mau hono',
    noArtifactsTitle: 'Aita i kite i te mau artifact',
    noArtifactsDesc: 'E hōʻē i te mau imāge e te mau file e hōʻē i te mau session.',
    failedLoad: 'Aita i ravea mai te mau artifact',
    openFailed: 'Aita i puai',
    itemsImage: "mau hōho'a",
    itemsLink: 'mau hono',
    itemsFile: 'mau putu',
    itemsGeneric: "mau tuha'a",
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} nō roto i te ${total}`,
    goToPage: (itemLabel, page) => `Haʻamaro i te pēʻē ${itemLabel} pēʻē ${page}`,
    colTitleLink: 'Tītara link',
    colTitleFile: 'Inoa',
    colTitleDefault: 'Tītara / inoa',
    colLocationLink: 'URL',
    colLocationFile: 'Ārahi'
  },
  sidebar: {
    nav: {
      'new-session': "Tāpa'oraa hou",
      skills: 'Mana',
      messaging: "Ha'aporoi",
      artifacts: "Faufa'a"
    },
    searchAria: "Imi tāpa'oraa",
    searchPlaceholder: "Imi tāpa'oraa…",
    clearSearch: 'Tāmā imiraa',
    results: "Ti'araa",
    pinned: 'Tāpiri',
    sessions: "Tāpa'oraa",
    cronJobs: 'Ohipa Cron',
    groupAriaGrouped: "Fa'aite i nā tāpa'oraa ma te rārā ho'ē",
    groupAriaUngrouped: "Fa'ahu'i i nā parau i roto i te vāhi hiro'a",
    showProjects: "Fa'aite i nā opuaraa",
    showSessions: "Fa'aite i nā parau",
    groupTitleGrouped: "Fa'ata'ata'a i nā parau",
    groupTitleUngrouped: "Fa'ahu'i i te vāhi hiro'a",
    allPinned: "Ua pīna te mau mea atoa i ine. A tataru i te parau no te fa'aite i roto i te mau mea apiti.",
    shiftClickHint: "A pā'i ma te Shift i te parau no te pīna",
    noWorkspace: "Aita e vāhi hiro'a",
    noProject: 'Aita e opuaraa',
    projectEmpty: 'Aita atoa e parau',
    noSessions: 'Aita atoa e parau',
    projects: {
      sectionLabel: 'Nā opuaraa',
      newButton: 'Opuaraa api',
      createTitle: 'Opuaraa api',
      createDesc: "A pāpa'i i te i'oa o te vāhi hiro'a e a fa'aô i te ho'ē aore ra e rave a'e vāhi fa'aô.",
      renameTitle: "A taui i te i'oa o te opuaraa",
      addFolderTitle: "A fa'aô i te vāhi fa'aô",
      namePlaceholder: "Hi'ora'a: Skunkworks",
      foldersLabel: "Nā vāhi fa'aô",
      ideaLabel: "Mana'o",
      ideaPlaceholder: "E aha te tumu o teie opuaraa? (fa'ahitihia i roto i te IDEA.md)",
      ideaGenerate: "Fa'atupu mana'o",
      ideaGenerating: "Te fa'atupu ra…",
      ideaShuffle: "Ha'apeu i te mau fa'ata'iraa",
      noFolders: "Aita e piha i fa'aopihia.",
      addFolder: "Fa'aopiha i te piha",
      primaryBadge: 'matamua',
      removeFolder: 'Ravea',
      create: 'Hamanihia',
      menu: 'Mau ohipa o te opuaraa',
      menuRename: "Tapa'i i te i'oa",
      menuAppearance: 'Te huru',
      noColor: 'Aita e peni',
      menuAddFolder: "Fa'aopiha i te piha",
      menuSetActive: "Fa'aohipa",
      menuDelete: 'Tatara',
      reveal: "Fa'aite i roto i te piha",
      copyPath: "Tāpa'i i te ara",
      removeFromSidebar: 'Huna i te pae taha',
      createFailed: "Aita i nehenehe i te fa'atupu i te opuaraa",
      staleBackend:
        "Fa'afou i te pae muri OpenAmer no te hanga i te mau poroiti — mea tahito tō pae muri i teie tāpura pātarama (Fa'atano'araa → Fa'afouraa → Pae muri).",
      deleteConfirm:
        "E iriti teie i te poroiti i fa'ata'ahia i roto i OpenAmer. E vai noa te mau file, te mau repo git, e te mau tumu rave ma te rave'orehia.",
      startWork: "Tumu rave fa'ahou",
      newWorktreeTitle: "Tumu rave fa'ahou",
      newWorktreeDesc: "Papa'i i te i'oa o te amaa no teie tumu rave.",
      branchPlaceholder: "hi'oraa: my-feature",
      baseBranchPlaceholder: 'A imi i te mau amaa…',
      baseBranchNone: 'Aita e amaa i itehia',
      startWorkFailed: 'Aita i rauka i te hanga i te tumu rave',
      convertBranch: 'A huri i te amaa…',
      convertBranchTitle: 'A huri i te amaa',
      convertBranchDesc: 'A iriti i te mau amaa i ravehia, aore ra a hanga i te hoê tumu rave no te hoê amaa tiamâ.',
      convertBranchPlaceholder: 'A imi i te mau amaa…',
      convertBranchInstead: 'A huri i te hoê amaa e vai ra',
      branchOpenExisting: 'iriti',
      branchSwitchHome: 'Huri i te fare',
      branchCreateWorktree: "tumu rave fa'ahou",
      branchesLoading: "Te fa'auta ra i te mau amaa…",
      noBranches: 'Aita e amaa i itehia',
      removeWorktree: 'A tâtâ i te tumu rave',
      removeWorktreeFailed: "'Aita i ravea te iriti i te worktree (te mau tauira'a 'aore i ha'apā'ō?)",
      removeWorktreeConfirm:
        "Iriti i te reira mai git (e iriti i te mauha'a worktree; e vai noa te branch), aore ra e huna noa i te lane mai te pae 'ao'ao e vai noa te worktree i ni'a i te disk.",
      removeWorktreeDirty:
        "Teie worktree te mau tauira'a 'aore i ha'apā'ō. Iriti fa'aito i te reira (e iriti i taua mau tauira'a ra), aore ra e huna noa i te lane e vai noa i ni'a i te disk.",
      forceRemove: "Iriti fa'aito",
      back: "Te mau porotita ato'a",
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Puai ${label}`,
      reorder: label => `Faʻaere ${label}`,
      toggle: label => `Hōʻē ${label} session`
    },
    loading: 'Te uta nei…',
    loadMore: 'Uta atu',
    row: {
      pin: 'Tāpiri',
      unpin: 'Iriti tāpiri',
      copyId: 'Tārua ID',
      export: "Fa'ata'a",
      branchFrom: "Mā'a",
      rename: "Fa'a'ōu i'oa",
      archive: "Ha'aputu",
      newWindow: "Mata'ihi 'āpī",
      hideTabBar: 'Huna i te pae tab',
      openInNewTab: "Tātara i roto i te tab 'āpī",
      openInSplit: 'Tātara i roto i te vāhi',
      copyIdFailed: "'Aita i ravea te tārua i te ID o te session",
      sessionActions: 'Te mau ohipa o te session',
      sessionRunning: 'Te haere nei te session',
      needsInput: "E titau ana i tāu fa'auru",
      waitingForAnswer: 'Te tiai nei i tō pāhonoraa',
      finishedUnread: "Ua oti — aita i hi'o",
      backgroundRunning: 'Te haere nei te ohipa i muri',
      renamed: "Ua taui i te i'oa",
      renameFailed: "Aita i manuïa te taui i'oa",
      renameTitle: "Taui i te i'oa o te session",
      renameDesc: "E horoa i te i'oa e ha'amana'o ai no tēnei 'aparauraa. A fa'are'a no te tāviri.",
      untitledPlaceholder: "Session i'oa 'ore",
      ageNow: 'i teie nei',
      actionsFor: title => `Actions no ${title}`,
      handoffOrigin: platform => `Nā ${platform} i hoʻo`,
      ownedByProfile: profile => `Parau ta'ata: ${profile}`,
      untitledChat: id => `'Āparaura'a ${id}`,
      ageDay: 'mahana',
      ageHour: 'hora',
      ageMin: 'miniti'
    },
    dateDivider: {
      today: 'I mua i tēnei mahana',
      yesterday: 'I nanahi',
      thisWeek: 'I mua i tēnei hepetoma',
      lastWeek: 'I te hepetoma i mua',
      thisMonth: 'I mua i tēnei marama'
    },
    noMatch: query => `Aita i kite i te mau session pēʻē “${query}”.`,
    newSessionIn: label => `Session mīʻau i ${label}`,
    showMoreIn: (count, label) => `Faʻaite ${count} atu i ${label}`,
    loadCount: step => `Ravea ${step} atu`
  },
  composer: {
    message: 'Parau',
    placeholderStarting: 'Te haamata nei OpenAmer...',
    placeholderReconnecting: 'Te hono faahou nei i OpenAmer…',
    placeholderFollowUp: 'Tono i te pahonoraa',
    startVoice: 'Haamata i te aparauraa reo',
    queueMessage: "Faati'a i te parau",
    steer: 'Aratai i te tereraa o teie nei',
    stop: 'Faaea',
    send: 'Tono',
    speaking: 'Te paraparau nei',
    transcribing: "Te papa'i nei",
    thinking: "Te mana'o nei",
    muted: 'Haapourihia',
    listening: 'Te faaroo nei',
    muteMic: 'Haapouri i te mīkoro',
    unmuteMic: 'Haamārama i te mīkoro',
    stopListening: 'Faaea i te faaroo e tono',
    stopShort: 'Faaea',
    endConversation: 'Faaea i te aparauraa reo',
    endShort: 'Oti',
    stopDictation: 'Faaea i te tāpapai',
    transcribingDictation: "Te papa'i i te ha'apuanahia",
    voiceDictation: "Ha'apuanahia nā te reo",
    speakReplies: 'A taio i ngā pāhonoraa ma te reo',
    stopSpeakingReplies: "A fa'aea i te taio ma te reo",
    lookupLoading: "Te hi'opo'a nei…",
    lookupNoMatches: 'Aita e mea tano.',
    lookupTry: 'A tamata',
    lookupOr: 'aore rā',
    commonCommands: "Ngā fa'aueraa noa",
    hotkeys: 'Ngā pātā tere',
    helpFooter: "e iriti i te papa taatoa · e fa'aea te backspace",
    commandDescs: {
      '/help': "Te rārāraa taatoa o ngā fa'aueraa + ngā pātā tere",
      '/clear': "A ha'amata i te ti'araa apī",
      '/resume': "A ha'amau i te ti'araa i mua",
      '/details': "A fa'atere i te āhua o te papa'i",
      '/copy': "A tārua i te mea i mā'ohia aore rā i te parau hopea a te tauturu",
      '/quit': 'A haere atu i openamer'
    },
    hotkeyDescs: {
      'composer.mention': "A fa'ahiti i ngā pāpa'i, ngā pūtē, ngā url, git",
      'composer.slash': "Te papa'iraa fa'aueraa slash",
      'composer.help': "tēnei tauturu tere (delete e fa'aea)",
      'composer.sendNewline': 'tono · Shift+Enter no te rīni hou',
      'composer.sendQueued': 'tono i te taime i muri i te rārō',
      'keybinds.openPanel': "te mau pōto'i poto atoa",
      'composer.cancel': "puni i te popover · fa'ati'a i te horo",
      'composer.history': "huri i te popover / ā'amu"
    },
    attachUrlTitle: 'Tāpiri i te URL',
    attachUrlDesc: "E tītau OpenAmer i te 'ao'ao, e tāpiri ai ei fa'aaura'a no tēnei taime.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Tāpiri i te URL ta'ato'a, pēnei:",
    attach: 'Tāpiri',
    attachmentOnly: "Taime tāpiri ana'e",
    emptyTurn: "Taime 'aore",
    editingInComposer: "Te fa'atiti i roto i te papa tito",
    editingQueuedInComposer: "Te fa'atiti i te taime i te rārō i roto i te papa tito",
    queueEdit: "Fa'atiti",
    queueSendNext: "Muri a'e",
    queueSend: 'Tono',
    queueDelete: 'Tāpū',
    queueResume: "Fa'aaui",
    queueResumeTip: "Ua fa'ati'a e te Fa'ati'a — fa'aaui i te tono i te mau taime i te rārō",
    queueStuckTitle: 'Aita te parau i roto i te rururaa i tono',
    queueStuckBody:
      "Ua mau te hoê taime i roto i te rururaa i te tono e aita i manuïa. Tei roto ato'a i te rururaa — tamata i te tono fa'ahou.",
    previewUnavailable: "Aita te hi'opo'ara'a e roa'a",
    dictating: "Te papara'u",
    preparingAudio: "Te fa'aineine i te reo",
    speakingResponse: 'Te parau i te pahonoraa',
    readingAloud: "Te tai'o ma te reo",
    themeSuggestions: "Mau mana'o no te tumu o te tabula",
    noMatchingThemes: 'Aita e tumu e taurite ana.',
    themeTryPre: 'Tamata',
    themeTryPost: '.',
    attachLabel: "Fa'apiri",
    files: "Mau putuputura'a…",
    folder: "Mau pu'ohu…",
    images: "Mau hoho'a…",
    pasteImage: "Fa'apiri i te hoho'a",
    promptSnippets: "Mau tuha'a fa'a'ora'a…",
    tipPre: "A'oraa: papa'i",
    tipPost: "no te fa'ahiti i te mau putuputura'a i roto i te parau.",
    snippetsTitle: "Mau fa'aoro'o poto",
    snippetsDesc: "Ma'iti i te fa'aoro'o haamata no te tu'u i roto i te vahi papai.",
    dropFiles: "Tu'u i te mau faila no te fa'apiri.",
    dropSession: "Tu'u no te fa'ahonohono i teie aparau.",
    snippets: {
      codeReview: {
        label: "Hi'opo'ara'a i te code.",
        description:
          "A hi'opo'a i te tauiraa o teie nei no te mau fa'ahoki, mau hi'ora'a taehau i vaiiho e mau test e nava'i.",
        text: "A hi'opo'a i teie no te mau bug, mau fa'ahoki e mau test e nava'i."
      },
      implementationPlan: {
        label: "Mahere fa'atopura'a.",
        description: "A fa'ata'i i te rave'a hou ra pa'i i te code ia vai noa te diff i ni'a i te tumu.",
        text: "A rave i te mahere fa'atopura'a poto hou ra taui i te code."
      },
      explainThis: {
        label: "Fa'amāramarama i teie.",
        description: "A fa'ata'a i te rave'a e ohipa ai te code i ma'itihia e a fa'ahonohono i te mau faila faufaa.",
        text: "A fa'amāramarama i te rave'a e ohipa ai teie e a fa'aite mai i te mau faila faufaa."
      }
    },
    wakingProfile: profile => `Faʻaora ${profile}…`,
    newSessionPlaceholders: [
      'Ē aita tātou e hōʻē?',
      'Aumai hōʻē mahi no OpenAmer',
      'Ē aita te mea e hōʻē i tō vaiora?',
      'Faʻaite i te mea e hīva',
      'Ē aita tātou e mahi?',
      'Tāmāha i te mea',
      'Hōʻē i hōʻē goal'
    ],
    followUpPlaceholders: [
      'Ena hōʻē follow-up',
      'Aumai atu i te context',
      'Faʻaere i te request',
      'Ē aita te mea i muri?',
      'Faʻaore i te mahi',
      'Faʻaere atu',
      'Faʻaere a i te mau'
    ],
    queued: count => `${count} Te tīa'i ra`,
    queuedPaused: count => `${count} Te tīa'i ra — fa'afa'aea`,
    attachments: count => `${count} 'āpitira'a${count === 1 ? '' : 's'}`,
    previewLabel: label => `Hi'o na mua i te ${label}`,
    couldNotPreview: label => `Aita i kite i te preview ${label}`,
    removeAttachment: label => `Faʻaere ${label}`,
    url: 'URL…',
    promptLab: {
      title: "Piha fa'atonu",
      description: "A imi, a hi'o ma te tumu parau, 'aore rā a fa'asave i tā 'oe mau fa'atonu.",
      searchPlaceholder: "A imi fa'atonu",
      saved: "Fa'atonu i fa'asavehia",
      savedEmpty: "Aita 'e fa'atonu i fa'asavehia",
      topicsTitle: 'Tumu parau',
      showLess: "Fa'a'ite i te mea poto",
      showMore: "Fa'a'ite i te mea rahi",
      filterAll: 'Atoa',
      filterCore: 'OpenAmer',
      filterOwn: "Tā'u",
      empty: "Aita 'e fa'atonu e tano",
      emptyHint: "A ma'iti i tētahi tumu parau 'aore rā a fa'amā i te imi.",
      newPrompt: "Fa'atonu apī",
      newPromptTitle: "Ti'atira'a",
      newPromptBody: "Parau fa'atonu me te [mau vāhi]",
      savePrompt: "Fa'asave fa'atonu",
      cancelPrompt: "A fa'atere",
      bookmark: "Fa'ailoga fa'atonu",
      unsavePrompt: "Tāpe'a fa'ailoga",
      removePrompt: "Tāpe'a fa'atonu",
      suggestedByCore: "I fa'ata'ahia e OpenAmer",
      createdByYou: "I hamanihia e 'oe",
      insertHint: "i nia i te fa'atonu e tu'u i roto i te piha fa'aui",
      topics: {
        analyze: 'Tātari',
        ask: 'Oruru',
        assist: 'Aroha',
        followUp: "Horo'a",
        code: 'Tāpura',
        create: 'Hana',
        edit: "Fa'atere",
        learn: "A'o",
        optimize: "Fa'atere",
        personalize: "Fa'atere",
        prepare: "Fa'atere",
        troubleshoot: "Fa'atere"
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Fa'atere ana te analysis AI e te analysis manu'a no te [purpose]: te mau strengths, te mau blind spots, e te method e win no te case.",
          title: "Fa'atere AI e te analysis manu'a"
        },
        'compare-options': {
          body: "Fa'atere te pros e te cons no te [Option A] e te [Option B] no te [project] i te criteria, a recommended na te tahi e te reason.",
          title: "Fa'atere te options A e B"
        },
        'compare-history': {
          body: "Fa'atere e aha te [projects or approaches] i te [time range] e extract te lessons.",
          title: "Fa'atere te performance i mua"
        },
        'summarize-differences': {
          body: 'Summarize te mau differences key between [tool 1] e te [tool 2] no te [use case] i te table: capability, cost, effort, risk.',
          title: 'Summarize te mau tool differences'
        },
        'root-cause': {
          body: "Analyze [symptom] e separate te root cause na te side effect. No te hypothesis, name te check e falsify i'a.",
          title: 'Separate te cause na te symptom'
        },
        'measure-claim': {
          body: "Te claim nō vau [claim]. Define te measurement e prove a'e e disprove i'a, a run i'a e report te number.",
          title: "Fa'atere te claim i te measurement"
        },
        'clarify-scope': {
          body: 'Aori e implement [task], oruru vau i te lima questions e change te design.',
          title: 'Clarify aori e build'
        },
        'challenge-assumptions': {
          body: "Fa'atātau i te mau manihī nei no te [area]. Fa'atātau i te mau mea ua fa'atātau e te mau mea e no'ono'o nei.",
          title: "Fa'aora i te mau manihī huna"
        },
        'whats-missing': {
          body: "E aha te mau mea e kore nei i tenei no te fa'atātau i te [goal]? Fa'atātau i te mau hapa i te mau pūrua, te mau tūrua, te mau pūrua e te mau hapa.",
          title: 'E aha te mau mea e kore nei'
        },
        'decision-record': {
          body: "Tūruhi i te mau fa'ai'ai no te [decision]: te tūruhi, te mau hapa, te fa'ai'ai, te mau hua, e te mau mea e fa'aoti i te fa'ai'ai.",
          title: "Tūruhi i te fa'ai'ai"
        },
        'second-opinion': {
          body: "Tūruhi i te [plan or code]. E fea te mea e fa'aoti i te hapa, e aha te mau mea e fa'aora i te hapa?",
          title: "A'amu i tēnei fa'ai'ai"
        },
        'plan-my-day': {
          body: "Fa'atātau i te mau mahi i tēnei pūrua i te mau hua e fa'atātau i te toru mau mea e tūruhi i tēnei rā, me te fa'atātau i te mau mea.",
          title: "Fa'atātau i tōku rā"
        },
        'summarize-thread': {
          body: "Fa'atātau i tēnei parau: te mau fa'ai'ai, te mau parau e kore i fa'ai'ai, e te mau mea e tūruhi i te aho. Fa'atātau i te mau parau i raro i te 150.",
          title: "Fa'atātau i tēnei parau"
        },
        'draft-reply': {
          body: "Tūruhi i te parau no te [message] i tōku reo: poto, pūrua, aore i te parau hapa. Fa'atātau i te mea e kore nei i tēnei.",
          title: 'Tūruhi i te parau'
        },
        checklist: {
          body: "Fa'atātau i te [goal] i te mau mahi i te mau tūrua me te fa'atātau i te mau mea, i te mea e kore i te fa'ai'ai i te mau pūrua.",
          title: "Fa'atātau i tēnei i te mau mahi"
        },
        'meeting-notes': {
          body: "Fa'atātau i tēnei mau parau i te mau mahi me te mau mea e fa'ai'ai, na'e fa'atātau i te mau mea e kore i fa'ai'ai.",
          title: 'Parau i te mau mahi'
        },
        'resume-work': {
          body: "A'amu i te tūruhi o tēnei pūrua e fa'atātau i te mea e fa'ai'ai, te mau mea ua fa'atātau, e te mau mahi e tūruhi.",
          title: "Fa'aora i te mea ua fa'ai'ai"
        },
        'find-open-todos': {
          body: "A'amu i tēnei pūrua no te TODO, FIXME e te mau mahi e kore i fa'ai'ai, na'e fa'atātau i te mau hapa.",
          title: "A'amu i te mau hapa"
        },
        'recap-session': {
          body: "Fa'atātau i te mau parau i te [topic]: te mau mea ua fa'atātau, te mau mea ua parau, e te mau mea e kore i te pūrua.",
          title: "Fa'atātau i te mau parau"
        },
        'catch-up-changes': {
          body: "Fa'atātau i te mau mea ua fa'atātau i tēnei pūrua mai te [date or commit] e fa'atātau i te mau hapa i te mau fa'atātau e te mau parau.",
          title: 'Hau i nā hōrō'
        },
        'restore-context': {
          body: 'Hau i te āpōpō o [task] mai i te repo ia te nāti: tōna hana, te āpōpō o te nati, ia te wahi e pakari ai.',
          title: 'Hoki i te āpōpō o au'
        },
        'code-review': {
          body: 'Tākaro i te hōrō i nā pakari, nā pūʻā i tākaro ʻole, ia te nāti hōʻere. Faʻaite i nā hā o te ʻino, me te faila ia te laina.',
          title: 'Tākaro i te code'
        },
        'implementation-plan': {
          body: 'Tatuhi i te mahere fahi poto i mua i te hōpū i te code: nā faila, te hōʻono o nā hōrō, nā māori, ia te āpōpō o te whakaari i ia hōrō.',
          title: 'Mahere fahi'
        },
        'explain-this': {
          body: 'Faʻaite mea ā tēnei hana, ia e tautohu i nā faila matua: te wahi hoʻoko, te rere o te ʻōrara, ia te wahi i tākaro ʻole ai.',
          title: 'Faʻaite i tēnei code'
        },
        'write-tests': {
          body: 'Tatuhi i nā nati hōʻere o tēnei hōrō, me tetahi e hāʻere ʻole i mua i te pakari. Horo ia ā te faʻaite i te putuputu.',
          title: 'Tatuhi i nā nati hōʻere'
        },
        'find-bug': {
          body: 'Rapu i te hōpū i [symptom]. E hana ʻoe i te manaʻo hoʻokahi i te hōrō, e whaka tautohu ai ia me te fua, ʻaore noa te hōrō i te code.',
          title: 'Rapu i te pakari'
        },
        'tighten-diff': {
          body: 'Hoʻohiki tēnei hōrō ki te hōrō iti rawa e whakatika i te raruraru. Faʻaite i nā mea e waiho ʻoe ai, ia te hōpū.',
          title: 'E iti te hōrō'
        },
        'scaffold-feature': {
          body: 'Hau i [feature] mai ia ia: te tauira ʻōrara, te wahi hoʻoko, nā nati ia te nāti. Faʻaite i ia faila ā e hana ʻoe ai.',
          title: 'Hau i tētahi ʻōrara'
        },
        'write-readme': {
          body: 'Tatuhi i te README o tēnei papahana: tōna hana, te āpōpō o te horo, te āpōpō o te whakaari, ia nā tepenga mōhio.',
          title: 'Tatuhi i te README'
        },
        'api-endpoint': {
          body: 'Tāpoki i tētahi wahi horo no [resource]: te ara, te nātau, nā pūʻā hapa, me tetahi nati no ia pūʻā. E follow i nā ʻano hōʻē.',
          title: 'Tāpoki i tētahi wahi horo'
        },
        'ui-component': {
          body: 'Hau i [component] me nā ʻōrara hōʻē: nā ʻano no te uta, te hāʻere, te hapa, te piha, me te ʻākoʻa ki te papapihi.',
          title: 'Hau i tētahi ʻōrara UI'
        },
        'sample-data': {
          body: 'Hau i nā ʻōrara hoʻokahi no [entity]: 20 laina e whakaatu i nā pūʻā tapatapi e tāea te UI.',
          title: 'Hau i nā ʻōrara hoʻokahi'
        },
        'rename-across': {
          body: 'Hono [old name] i [new name] i roto i te mau mea katoa, e ana mau titiro, ana mau pūpū, e ana mau hō‘ē’a. Fa‘aite te papu a’o te fa‘aoti.',
          title: 'Hono i roto i te pūpū hō‘ē’a'
        },
        'extract-function': {
          body: 'Fa‘aoti [block] i roto i tahi atu hō‘ē’a i te titiro. Fa‘atere te mea e hō‘ē’a, e fa‘aite tēnei i te mea e tika tēnei iro.',
          title: 'Fa‘aoti tahi atu hō‘ē’a'
        },
        'migrate-api': {
          body: 'Fa‘aoti [call site] i [new API]. Fa‘aite te mau mea e opa, e fa‘aoti tahi atu titiro i te mau mea katoa.',
          title: 'Fa‘aoti i te API hou'
        },
        'update-deps': {
          body: 'Fa‘aoti [dependency] i te version hou e tika, fa‘atere te mau titiro, e fa‘aite te mau mea e opa i te diff e fa‘aoti i tēnei.',
          title: 'Fa‘aoti te mau dependency'
        },
        'format-pass': {
          body: 'Fa‘atere te formatter i [path] i tahi commit, ia maita’i te titiro i te change hou. Fa‘aite e te formatting noa tēnei diff.',
          title: 'Formatter noa'
        },
        'tour-codebase': {
          body: 'Fa‘aite mai te pūpū hō‘ē’a: na five file e fa‘aite te mau mea katoa, i te order e tika, i tahi sentence i te mau file.',
          title: 'Titiro i te pūpū hō‘ē’a'
        },
        'teach-concept': {
          body: 'A’o mai vau i [concept] i te mea vau e a’o e toreia [related thing], i tahi example e tahi mea e tūpuna.',
          title: 'A’o mai te concept'
        },
        'trace-dataflow': {
          body: 'Titiro [value] i te mea e hō‘ē’a i te system a’o te mea e fa‘atere e fa‘aite. Fa‘aite te mau file e te mau hō‘ē’a.',
          title: 'Titiro i te data flow'
        },
        'quiz-me': {
          body: 'Fa‘atere mai tahi quiz i [topic] i na five question e opa, a’o mai vau i te mau mea vau e opa’ē.',
          title: 'Quiz mai'
        },
        'reading-list': {
          body: 'Fa‘aite mai tahi papu a’o te reading i [topic]: na primary sources i te mua, e fa‘aite te mea e hō‘ē’a e te mea e opa’ē.',
          title: 'Fa‘aoti tahi reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] e fa‘aite na three cost e opa, i te numbers. Fa‘aoti ‘ēnei i te mea e repeat te measurement.',
          title: 'Profile te hot path'
        },
        'reduce-tokens': {
          body: 'Fa‘aoti te token cost o [prompt or request] i te half, ia ‘ē’ē tēnei i te answer. Fa‘aite te before e te after.',
          title: 'Fa‘aoti te token cost'
        },
        'cache-plan': {
          body: 'Design te cache no [call]: key, invalidation, staleness risk e te titiro e fa‘aite e ‘ē’ē tēnei i te stale read.',
          title: 'Apoti i te hū'
        },
        'query-tuning': {
          body: "Hau i te [query] e te fa'iteitei i te mahere i mua i muri. Ki te ore te mahere i te hā, i tohe e te hā, e tu.",
          title: 'Nanonotu i te [query]'
        },
        'bundle-size': {
          body: "Hau i te mea i fa'āna'ā i te [bundle] i te [size], e tapehi i te ia i te ore te hā. I tei tei i te rahi i te [size].",
          title: 'Fiti i te [bundle]'
        },
        'set-tone': {
          body: "Mai teie nei, e tautohu i te [tone, e.g. blunt and short]. E fa'apao i te code i te commit i te reo Ingari.",
          title: "Fa'atau i te huru"
        },
        'set-format': {
          body: "Tautohu i te hua i mua, a muri i tei te piti a toru i te lau tautohu. Ore i te hama mua, ore i te fa'otira i te muta.",
          title: "Fa'atau i te ʻano o te tautohu"
        },
        'define-boundaries': {
          body: "Fa'ahuru i teie nei ture no teie nei projeti: hoki [do this], ore [do that]. Apoti i teie nei, ore e farii hou.",
          title: "Fa'atau te mea e tae e te mea e ore"
        },
        'remember-context': {
          body: "Stō i teie nei hei hōpū mau: [fact]. Fa'apao i teie nei i te sesoi i muri a nei, ore e farii.",
          title: "Fa'ahuru i teie nei hōpū"
        },
        'explain-my-style': {
          body: "E rere i au i teie nei pehe, e fa'aha i te ʻano o au i te mahina i te rima, a muri i tohe i te mea e hia au e huri i te hā.",
          title: 'E rere i te ʻano o au'
        },
        'release-checklist': {
          body: "Tuk i te rārangi o te [version]: te mea i verifia, te mea e rere, te mea i fa'ahuru, me te hā i te huri mai.",
          title: "Rārangi o te fa'ari'ari"
        },
        'migration-plan': {
          body: "Tuk i te mahere o te huri mai no te [change]: te hōteʻo o te ʻāpiti, te mea e rere rua i te ha'apao, me te ʻano e verifia ai i tē tae atu.",
          title: 'Mahere o te huri mai'
        },
        'test-plan': {
          body: 'Tuk i te mahere o te [feature]: te hōpū e āpau ai, i te hōpū tē tae atu, me te hōpū tē e tuk mua ʻoe.',
          title: 'Mahere o te nōpō'
        },
        'risk-register': {
          body: 'Tuk i te rīnga o te [plan] i te ʻano e hā ai, te pōpō, me te hōpū mua rahi rahi no tē tae atu.',
          title: 'Rēkini o te rīnga'
        },
        'rollback-plan': {
          body: "Tuk i te mahere o te hoki mai no te [change]: te ʻāpiti tino i te hoki mai, te dātā e tāvai i te fa'apao, me te ʻano e pōpō ai i te hoki mai.",
          title: 'Mahere o te hoki mai'
        },
        'debug-repro': {
          body: "Huna te mea iti raa e fa'atā [bug] e fa'aora te hapa. 'Aita e fa'apuna a’a a’o te repro e tū mau.",
          title: "Fa'atā te hapa"
        },
        'read-stacktrace': {
          body: "Pāpia te stack trace nei, ho'ōra te frame mu’a e nō mātou, e parau tē tēia te state na te code i tēia ta'atara.",
          title: 'Pāpia te stack trace'
        },
        'flaky-test': {
          body: "Aroha te hapa na [test] e tū vāru: timing, shared state, a’o te environment? Fa'aora te pūna'a, na fa'apuna te hapa.",
          title: "Fa'apuna te test vāru"
        },
        'env-diff': {
          body: "Fa'atā te environment e tū [thing] i te environment e hapa: versions, paths, env vars, permissions.",
          title: "Fa'atā te environment"
        },
        'recover-state': {
          body: "Tē tēia te state e tū: [symptom]. A’oa te mea e tū mau, fa'atā iho, na fa'apuna i te hapa i te ta'atara e ta'atara.",
          title: "Fa'aora te state hapa"
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: "Fa'amā",
      review: "Hi'opo'a",
      close: 'Pōhi',
      openChanges: "Hura'i i te mau taui",
      openFile: "Hura'i i te puta",
      stage: "Fa'atū",
      unstage: "Fa'atū 'ore",
      stageAll: "Fa'atū i te mau mea atoa",
      viewAsTree: "Hi'opo'a mai te tumu",
      viewAsList: "Hi'opo'a mai te tabula",
      revert: "Fa'aho'i",
      revertAll: "Fa'aho'i i te mau mea atoa",
      revertConfirm:
        "E tā'iri i te mau tauira'a o tenei puta e e fa'aho'i i te puta i te tū'āra'a i fa'atumuhia? E 'ore e nehenehe e fa'aho'i.",
      revertAllConfirm:
        "E tā'iri i te mau tauira'a atoa e e fa'aho'i i te mau puta i te tū'āra'a i fa'atumuhia? E 'ore e nehenehe e fa'aho'i.",
      staged: "Ua fa'atūhia",
      noChanges: "Aita e tauira'a",
      notRepo: "Eita teie e vāhi fa'atū'ura'a git",
      noDiff: "Aita e tāfa'itira'a e fa'aite",
      scopeUncommitted: "Aita i fa'atumuhia",
      scopeBranch: "Mā'a",
      title: 'Vahi ohipa',
      noBranch: 'Aita e parani',
      detached: "Ta'aē",
      scopeLastTurn: 'Huri hopea',
      commit: 'Tāpaʻo',
      commitAndPush: 'Tāpaʻo & Pana',
      generateCommitMessage: 'Faʻatupu i te poroi tāpaʻo',
      stopGenerating: 'Faʻaore i te faʻatupu',
      createPr: 'Hamani PR',
      openPr: 'Tātara PR',
      ghMissing: 'Faʻatāʻu i te GitHub CLI (gh) e tomo nō te tātara i ngā PR',
      agentShip: 'A ani iā OpenAmer e tātara i te PR',
      agentShipPrompt:
        'A hiʻopoʻo i ngā tauiraʻa o teienei, tāpaʻo iā rāua me te poroi tāpaʻo mārama e mau i te ture tāpaʻo, pana i te amaʻa, e tātara i te aniraʻa huti.',
      newBranch: 'Amaʻa api',
      worktrees: 'Rāʻau hana',
      changed: count => `${count} i tauihia`,
      ahead: count => `${count} i mua`,
      behind: count => `${count} i muri`,
      commitPlaceholder: 'Message (⌘↵ no te commit)',
      branchOffFrom: base => `Branch mīʻau nā ${base}`,
      switchTo: branch => `Hoʻi i ${branch}`,
      switchFailed: branch => `Aita i ravea i ${branch}`
    },
    agents: 'Mau agent',
    running: 'Te ohipa nei',
    stop: "A fa'amau",
    dismiss: 'A pana',
    background: count => `${count} I muri`,
    subagents: count => `${count} Ti‘a tauturu${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Te mau ‘ohipa ${done}/${total}`,
    exit: code => `haere i rāpae ${code}`
  },
  updates: {
    stages: {
      idle: 'Te faʻatano nei…',
      prepare: 'Te faʻatano nei…',
      fetch: 'Te huti mai nei…',
      pull: 'Fatata roa…',
      pydeps: 'Te faʻaoti nei…',
      update: 'Te faʻafou nei iā OpenAmer…',
      rebuild: 'Te patu faʻou nei i te faʻaʻohipa desktop…',
      restart: 'Te haʻamata faʻahou nei iā OpenAmer…',
      done: 'Ua oti te faʻaapī',
      manual: 'Faʻaapī mai i tō terminal',
      guiSkew: 'Faʻaapī i te app desktop',
      error: 'Ua tū te faʻaapī'
    },
    maybeLater: "A muri a'e paha",
    manualTitle: "Fa'afou mai i tō terminal",
    manualBody:
      "Ua fa'apipi'i 'oe iā OpenAmer mai roto i te command line, no reira e fa'afou ana i reira. Fa'apiri i teie i roto i tō terminal:",
    manualPickedUp: "E rave OpenAmer i te huru'āpī i tō 'oe hāmata i te reira i te tahi taime.",
    guiSkewTitle: "Fa'afou i te app desktop",
    guiSkewBody:
      "Ua fa'afouhia te backend, 'aore rā teie pū'ohu app desktop i tauihia. Fa'afou a fa'apipi'i fa'ahou i te app desktop OpenAmer (tō AppImage / .deb / .rpm) 'ia taurite.",
    copy: 'Tārua',
    copied: 'Ua tāruahia',
    done: 'Ua oti',
    applyingBody:
      "E rave te fa'afou OpenAmer i te fa'aterera'a i roto i tōna iho pūha'i, e iriti fa'ahou iā OpenAmer ma te 'ore e rō'ai i te pae, 'a oti. E 'ia 'ore 'oe e iriti fa'ahou iā OpenAmer iā 'oe iho i te taime e fa'afou ana.",
    applyingBodyBackend:
      "Te backend mamao e fa'afou ana, e hāmata fa'ahou. E fa'atūhonu OpenAmer ma te 'ore e rō'ai ia hoki mai.",
    applyingClose: "E pāpuni teie pūha'i i te taime e fa'afou ana, e iriti fa'ahou OpenAmer iāna iho.",
    errorTitle: "Aita i oti te fa'afou",
    errorBody: "Aita e pe'ape'a — aita e mea i mou. E nehenehe 'oe e tamata fa'ahou i teie nei.",
    notNow: 'Aita i teie nei',
    applyStatus: {
      preparing: "Te fa'afou nei i te backend…",
      pulling: "Te fa'afou nei te backend…",
      restarting: "Te hāmata fa'ahou nei te backend no te rave i te fa'afou…",
      notAvailable: "Aita te fa'afou e noaa no teie backend.",
      failed: "Aita i manuïa te fa'afou backend.",
      noReturn:
        '‘Aita te backend i ho‘i mai i runga i te reta. ‘Aita paha te fa‘afana‘o i oti — hi‘opo‘a i te host backend.'
    },
    checking: 'Te imi nei i te mau faʻaapī…',
    checkFailedTitle: 'ʻAita i nehenehe te hiʻo i te mau faʻaapī',
    tryAgain: 'Tāmata faʻahou',
    notAvailableTitle: 'ʻAita e faʻaapī e noa',
    unsupportedMessage: 'ʻAita e nehenehe i tēnei putanga o OpenAmer e faʻaapī iā ia iho mai roto i te app.',
    connectionRetry: 'Hiʻo i tō taʻatiraʻa e tāmata faʻahou.',
    latestBody: 'Te horoʻa nei ʻoe i te putanga ʻāpī roa.',
    latestBodyBackend: 'Te horoʻa nei te backend i te putanga ʻāpī roa.',
    allSetTitle: 'Ua rite',
    availableTitle: 'E faʻaapī ʻāpī e noa',
    availableBody: 'Ua rite te hoʻe putanga ʻāpī o OpenAmer e faʻaua.',
    availableTitleBackend: 'E faʻaapī no te backend e noa',
    availableBodyBackend: 'Ua rite te hoʻe putanga ʻāpī aʻe o te backend OpenAmer i taʻatihia e faʻaua.',
    availableBodyNoChangelog: 'Ua rite te hoʻe putanga ʻāpī aʻe. ʻAita e mau nota faʻaite e noa no tēnei huru faʻaua.',
    updateNow: 'Faʻaapī ʻānō',
    appErrors: {
      updateLocked:
        'Ua fa‘amutuhia te fa‘afana‘o: te vai ra te hoê atu piha OpenAmer aore ra te hoê terminal e fa‘ahaere ra i openamer, e tape‘a ra i teie fa‘anohora‘a. Pani i te reira e tamata fa‘ahou.',
      updateFailed:
        '‘Aita te fa‘afana‘o i oti. ‘Aita e măhimahira‘a — ‘aita e mea i mou. E nehenehe ia oe e tamata fa‘ahou i teie nei.'
    },
    moreChanges: count => `+ ${count} atu i te mau change${count === 1 ? '' : 's'} i hōʻē.`
  },
  install: {
    stageStates: {
      pending: 'Tia‘ihia',
      running: 'Te fa‘anoho ra',
      succeeded: 'Ua oti',
      skipped: 'Ua pe‘ape‘a',
      failed: 'Ua hapa'
    },
    oneTimeTitle: 'E mea titau ia OpenAmer te hoê fa‘anohora‘a hoê noa.',
    installCommand: 'Fa‘auera‘a fa‘anoho',
    copyCommand: 'Tāpa‘o i te fa‘auera‘a',
    viewDocs: 'Hi‘o i te mau papai fa‘anoho',
    installTo: 'E fa‘anoho i roto i',
    retryAfterRun: 'Ua fa‘ahaere au i te reira -- tamata fa‘ahou',
    setupChoiceTitle: 'Fa‘anoho iā OpenAmer Desktop',
    setupChoiceDesc:
      'Fa‘a‘ati i teie app ki te hoê gateway OpenAmer tei fa‘ahaerehia e oe, aore ra e fa‘anoho iā OpenAmer i runga i teie roro‘i.',
    connectExistingTitle: 'Fa‘a‘ati ki OpenAmer te vai ra',
    connectExistingShort: 'Fa‘a‘ati i te mea te vai ra',
    connectExistingDesc:
      'Fa‘a‘a‘u i te hoê backend atea ma te token session aore ra ma te tomo i roto i te browser. ‘Aita e fa‘anoho i te roro‘i e haamata.',
    installLocalTitle: 'Fa‘anoho iā OpenAmer i runga i teie roro‘i',
    installLocalDesc:
      "Tahuti OpenAmer, fa'atupu i tōna vāhi Python, e fa'ahaere i te backend i runga i tēnei rorohiko.",
    localStartUnavailable:
      "Aita i nehenehe ia haamata te fa'anoho i te vāhi. Haamata faahou i OpenAmer Desktop e tamata faahou.",
    remoteSetupTitle: 'Taapiri atu i te OpenAmer e vai ra',
    remoteSetupDesc:
      "Tāpiri i tō URL o te vāhi tāpiri. Ka hi'opo'a OpenAmer Desktop e mea faufa'a anei te token, aore anei te tomo i roto i te puta'ati.",
    remoteUrlTitle: 'URL o te vāhi tāpiri',
    remoteUrlDesc: "A faao'o i te URL tumu o te vāhi tāpiri OpenAmer, e tae atu i te https:// ma te maua atu.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Te hi'opo'a nei i te ha'apaoa o te vāhi tāpiri...",
    probeError: 'Aita i nehenehe ia tae atu i tērā vāhi tāpiri OpenAmer.',
    identityProvider: 'tō vāhi hōmai i te id',
    authTitle: "Ha'apaoa",
    authSignedIn: "Ua oti te tomo i roto i te puta'ati.",
    connected: 'Ua taapiri',
    signIn: 'Tomo',
    enterUrlFirst: 'Tāpiri i te URL o te vāhi tāpiri na mua.',
    signInIncomplete: "Ua pāpuni te fa'amaramarama tomo i mua i te oti o te ha'apaoa.",
    tokenTitle: 'Token o te session',
    tokenDesc: 'Tāpiri i te token o te session no roto i te puta .env o te vāhi tāpiri atea.',
    pasteSessionToken: 'Tāpiri i te token o te session',
    incompleteSignInTest: 'Tomo na mua i te tamata i tēnei vāhi tāpiri e titau ra i OAuth.',
    incompleteTokenTest: "Tāuru i te token o te tāpa'ora'a hou e tāmata ai i tēnei tomokanga.",
    testConnection: "Tāmata i te fāriira'a",
    applyRemote: "Fa'a'oa e fāri'i fa'ahou",
    backToSetup: "Ho'i",
    failedTitle: "Ua hapa te fa'avae",
    settingUpTitle: "Te fa'avae ra i te OpenAmer Agent",
    finishingTitle: "Te ho'opau ra",
    failedDesc:
      "Ua hapa tētahi o te mau ta'a'ara'a fa'avae. I nia i Windows, e teitei teie na te mea teie e te tahi OpenAmer CLI aore rā te tahi fa'anahora'a desktop e rave ra. Fa'a'ore i te mau OpenAmer e rave ra, i muri iho e tāmata fa'ahou. Hi'o i te mau fa'amaufa'a i raro nei aore rā i te log desktop no te mau parau ta'ato'a.",
    activeDesc:
      "E fa'avae ho'okahi noho tēnei. Te rave nei te installer OpenAmer i te mau mea e hina'aro ai e te fa'atano i to oe mīhini. I te mau ha'amata'a i muri, e fa'aseke teie ta'a'ara'a.",
    fetchingManifest: 'Te rave ra i te manifest o te installer...',
    error: 'Hapa',
    hideOutput: "Hūnā i te fa'a'itera'a a te installer",
    showOutput: "Fa'aite i te fa'a'itera'a a te installer",
    noOutput: "Aita e fa'a'itera'a i teie nei.",
    cancelling: "Te fa'a'ore ra...",
    cancelInstall: "Fa'a'ore i te fa'avae",
    transcriptSaved: "Ua fa'ata'ahia te mau parau ta'ato'a i",
    copiedOutput: "Ua tāpa'ohia!",
    copyOutput: "Tāpa'o i te fa'a'itera'a",
    reloadRetry: "Fa'ahou e tāmata fa'ahou",
    unsupportedDesc: platform =>
      `Aita i te mau automated first-launch install i ${platform} i tēnei mau rā. Puai i te Terminal e hōʻē i te command i muri, a puai anuanuanu i tēnei app. Te mau puai i muri e aita e hōʻē i tēnei step.`,
    authNeedsOauth: provider => `Sign in i ${provider} i muri i te test i tēnei gateway.`,
    signInWith: provider => `’A tomo na roto i te ${provider}`,
    testSucceeded: (baseUrl, version) => `Ua tū’ati i te ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} taahiraa i oti i ni’a i te ${total}`,
    currentStage: stage => ` -- i teie nei: ${stage}`,
    lines: count => `${count} rēni${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: "E fa'atano iā 'oe nā OpenAmer Agent",
    headerDesc:
      "Fa'afatira'i i te ho'ē ta'ata horo'a fa'ata'ira'a nō te ha'amatara i te 'ōrero. Ho'ē pā'ira'a noa te rahira'a o te mau mā'itira'a.",
    preparingInstall:
      "Te fa'aoti nei OpenAmer i te fa'anohonoho. I te rahira'a, e iti a'e i te ho'ē minuti i te 'āfa'i matamua.",
    starting: "Te ha'amatara nei OpenAmer…",
    lookingUpProviders: "Te 'imi nei i te mau ta'ata horo'a...",
    collapse: "Fa'apu'u",
    otherProviders: "Te tahi mau ta'ata horo'a",
    haveApiKey: "E taviri API tō'u",
    chooseLater: "E mā'iti au i te ho'ē ta'ata horo'a i muri a'e",
    recommended: "Tei mā'itihia",
    connected: "Ua fa'afatira'i",
    featuredPitch:
      "Ho'ē ha'apiira'a, hau atu i te 300 fa'ata'ira'a matamua — te rave'a i mā'itihia nō te fa'atere iā OpenAmer",
    fireworksPitch: "API fa'ata'ira'a tonu — fa'ata'ira'a matamua i fa'aterehia e Fireworks",
    openRouterPitch: "Ho'ē taviri, hānere mau fa'ata'ira'a — ho'ē mā'itira'a matamua pāpū",
    apiKeyOptions: {
      fireworks: {
        short: "API fa'ata'ira'a tonu",
        description: "Te 'īritira'a tonu i te mau fa'ata'ira'a i fa'aterehia e Fireworks AI."
      },
      openrouter: {
        short: "ho'ē taviri, e rave rahi fa'ata'ira'a",
        description:
          "Te fa'atere nei i te hānere mau fa'ata'ira'a i muri a'e i te ho'ē taviri. Ho'ē mā'itira'a maita'i nō te mau fa'anohonoho 'āpī."
      },
      openai: {
        short: "Fa'ata'ira'a huru GPT",
        description: "Te 'īritira'a tonu i te mau fa'ata'ira'a OpenAI."
      },
      gemini: {
        short: "Ngā hōho'a Gemini",
        description: "Uru atu i ngā hōho'a Google Gemini"
      },
      xai: {
        short: "Ngā hōho'a Grok",
        description: "Uru atu i ngā hōho'a xAI Grok"
      },
      local: {
        short: "Tei tō 'oe iho",
        description:
          "Fa'atū iā OpenAmer i tētahi pō'a e tano iā OpenAI i te pae o tō 'oe mā'i te mea tei tō 'oe iho (vLLM, llama.cpp, Ollama, etc)."
      }
    },
    copyAuthCode: "Ha'uti i te code fa'atere e tā'iri i raro.",
    pasteAuthCode: "Tā'iri i te code fa'atere",
    reopenAuthPage: "Ha'atāpā'a i te 'api fa'atere",
    reopenSignInPage: "Ha'atāpā'a i te 'api tā'u",
    waitingAuthorize: "Tāria to 'oe fa'atere...",
    signedIn: "Ua tā'u au",
    reopenVerification: "Ha'atāpā'a i te 'api ha'apāpū",
    copy: "Ha'uti",
    defaultModel: 'Model tāmau',
    freeTier: "Tuha'a faufaa 'ore",
    free: "Faufaa 'ore",
    change: "Fa'ahuri",
    startChatting: "Ha'amatara",
    backToSignIn: "Ho'i i te tāpa'o",
    getKey: 'Tiki i te kī',
    replaceCurrent: 'Tāviri i te uara o nāianei',
    pasteApiKey: 'Tāpiri i te kī API',
    localApiKeyPlaceholder: "Kī API (ti'apa — mai te mea e ti'a i tētahi i tō pō'a)",
    couldNotSave: "Aita i nehenehe i te fa'atere i te parau huna.",
    connecting: "Te fa'atūtū ra",
    update: "Fa'ahou",
    flowSubtitles: {
      pkce: "E tātara i tō pāno'i no te tāpa'o, e ho'i mai ai i 'ōnei",
      device_code: "E tātara i te 'api ha'apāpapāra'a i tō pāno'i — e fa'atūtū noa 'o OpenAmer",
      external: "Tāpa'o hō'ē taime i tō matini, e ho'i mai i te 'ō'ā"
    },
    signInFailed: "Aita i tia te tāpa'o. 'Ārehu fa'ahou.",
    pickDifferentProvider: "Tīpai i tētahi rave'a 'ē",
    authorizeThere: "Fa'atītau iā OpenAmer i reira.",
    startingSignIn: provider => `Te haamata ra i te tomoraa no te ${provider}...`,
    verifyingCode: provider => `Te hi’opo’a ra i tā ’oe numera huna i te ${provider}...`,
    connectedProvider: provider => `Ua tū‘ati ${provider}`,
    connectedPicking: provider => `Ua tū‘ati ${provider}. Tē mā‘iti nei i te hō‘ē hōho‘a tumu...`,
    signInWith: provider => `Tomo nā roto ia ${provider}`,
    openedBrowser: provider => `Ua tātara mātou ia ${provider} i roto i tā ‘oe pū hi‘opo‘a ‘itenati.`,
    autoBrowser: provider =>
      `Ua tātara mātou ia ${provider} i roto i tā ‘oe pū hi‘opo‘a ‘itenati. Fa‘ati‘a ia OpenAmer i reira, e e tū‘ati ‘ōhie ‘oe — ‘aita e mea e tārua aore rā e tapiri.`,
    externalPending: provider =>
      `E tomo ${provider} nā roto i tāna iho CLI. Fa‘atere i teie fa‘auera‘a i roto i te hō‘ē pū fa‘auera‘a, ‘a ho‘i mai ai e mā‘iti « Ua tomo vau »:`,
    deviceCodeOpened: provider =>
      `Ua tātara mātou ia ${provider} i roto i tā ‘oe pū hi‘opo‘a ‘itenati. Pāpa‘i i teie tāpa‘o i reira:`,
    pro: '‘Aivāna‘a',
    price: (input, output) => `${input} tomo / ${output} rāpae i te Mtok`,
    docs: provider => `Parau ha‘amāramarama nō ${provider}`
  },
  modelPicker: {
    title: "Fa'ahuri i te model",
    current: 'teie nei:',
    unknown: '(aita i itea)',
    search: "Tātari i te mau rave'a e te mau model...",
    noModels: 'Aita e model i itea.',
    addProvider: "Tāpiri i te rave'a",
    loadFailed: 'Aita i nehenehe i uta i te mau model',
    noAuthenticatedProviders: 'Aita e mau taata horoa i faatitauhia.',
    proNeedsSubscription: "E titau te mau model Pro i te fa'ati'a OpenAmer i te moni.",
    free: 'Noa',
    freeTier: 'Papa noa',
    priceTitle: "Moni no te fa'aô / te faaite i te hoê miliona token",
    wasPrice: 'tei',
    pro: '‘Aivāna‘a'
  },
  modelVisibility: {
    title: 'Mau model',
    search: 'A imi i te mau model',
    noAuthenticatedProviders: 'Aita e mau taata horoa i faatitauhia.',
    addProvider: 'A tapiri i te taata horoa…'
  },
  shell: {
    windowControls: "Mau faatere no te fa'ahoro'a",
    paneControls: 'Mau faatere no te tuhaa',
    appControls: 'Mau faatere no te app',
    modelMenu: {
      search: 'A imi i te mau model',
      noModels: 'Aita e mau model i roaa',
      editModels: 'A taui i te mau model…',
      refreshModels: 'A faaapî i te mau model',
      fast: 'Vite'
    },
    modelOptions: {
      noOptions: "Aita e opitara nō teie hoho'a",
      options: 'Nga opitara',
      thinking: 'Feruriraa',
      fast: 'Vitiviti',
      effort: "Fa'aitoito",
      minimal: 'Iti roa',
      low: 'Raro',
      medium: 'Vaenga',
      high: 'Teitei',
      xhigh: 'Teitei rahi',
      max: 'Rahi roa',
      ultra: 'Teitei roa',
      updateFailed: "Ua hema te fa'apito o te opitara hoho'a",
      fastFailed: "Ua hema te fa'apito o te rave vitiviti"
    },
    gatewayMenu: {
      gateway: 'Vāhi uru',
      connected: "Ua ta'atū",
      connecting: "Te ta'atū ra",
      offline: "Aita e ta'atū",
      inferenceReady: 'Ua rite te feruriraa',
      inferenceNotReady: 'Aita te feruriraa i rite',
      checkingInference: "Te hi'opo'a i te fa'ai'ora'a",
      disconnected: "Aita e ta'atira'a",
      openSystem: "A iriti i te tabula rave'a",
      recentActivity: 'Ohipa no muri nei',
      viewAllLogs: "A hi'opo'a i te mau fa'ahitira'a →",
      messagingPlatforms: "Mau turu poro'i",
      connection: label => `Tū‘atira‘a: ${label}`
    },
    approvalMode: {
      title: "Fa'atere fa'aaura'a",
      manual: 'Na rima',
      manualDescription: "A ani i mua i te mau ohipa e ti'a ai te fa'aaura'a",
      smart: 'Maramarama',
      smartDescription: "A hi'opo'a i te mau ohipa e a ani ana e ti'a",
      off: 'Pohe',
      offDescription: "A rave ma te ore e ani fa'aaura'a",
      ariaLabel: mode => `Huru ha’ati’ara’a: ${mode}`
    },
    statusbar: {
      unknown: 'Aita i ite',
      restart: "Ha'amata fa'ahou",
      update: "Fa'aho'ou",
      updateInProgress: "Te fa'aho'ou ra",
      closeCommandCenter: "A piti i te Pu Fa'atere",
      openCommandCenter: "A iriti i te Pu Fa'atere",
      showTerminal: "A fa'aite i te tabula fa'aterera'a",
      hideTerminal: 'Huna i te terminal',
      gateway: "Vaha'a",
      gatewayReady: 'Rite',
      gatewayNeedsSetup: "Ti'a fa'anahoraa",
      gatewayChecking: "Te hi'opo'a ra",
      gatewayConnecting: 'Te tāpiri ra',
      gatewayOffline: 'Aita i te rēti',
      gatewayRestarting: "Te ha'amata fa'ahou ra…",
      gatewayTitle: "Tūra'a o te vaha'a inference OpenAmer",
      agents: 'Tavini',
      closeAgents: 'Puni i te tavini',
      openAgents: 'Iriti i te tavini',
      openCron: 'Iriti i te mau ohipa Cron',
      openWebhooks: 'Iriti i te mau Webhooks',
      starmap: "Graph ha'amana'oraa",
      openStarmap: "Iriti i te graph ha'amana'oraa",
      turnRunning: 'Te horo ra',
      currentTurnElapsed: "Ua te'a te taime o teie tāvahi",
      contextUsage: "Fa'a'ora'a o te tū'āpī",
      contextUsagePanel: {
        categories: {
          conversation: "Ha'api'ira'a",
          memory: "Ha'ama'ora'a",
          rules: 'Ture',
          skills: "Māta'u",
          subagent_definitions: "Fa'atū'apara o te mau subagent",
          system_prompt: "Fa'a'ō'ōra'a pūnaha",
          tool_definitions: "Fa'atū'apara o te mau tūtā",
          mcp: 'MCP'
        },
        empty: "Aita e tū'āpī fa'atū'apara",
        loading: "Te fa'ata'a'o i te fa'a'otira'a…",
        title: "Fa'a'ora'a o te Tū'āpī",
        percentFull: percent => `${percent}% 'ī`,
        tokenSummary: (used, max) => `${used} / ${max} tāpa'o`
      },
      openContextUsage: "Iriti te fa'a'otira'a o te fa'a'ora'a tū'āpī",
      session: "Tau'a",
      runtimeSessionElapsed: "Te tau'a fa'a'a'ora'a i hipa",
      yoloOn:
        "YOLO i rā — te fa'ati'a i te mau fa'a'ō'ōra'a mō'ai. Pā'i no te tāpū. Shift+click e fa'a'āpī i te ao ato'a.",
      yoloOff: "YOLO tāpū — pā'i no te fa'ati'a i te mau fa'a'ō'ōra'a mō'ai. Shift+click e fa'a'āpī i te ao ato'a.",
      modelNone: 'aita',
      noModel: "aita e hōho'a",
      switchModel: "Huri i te hōho'a",
      openModelPicker: "Iri i te mā'itira'a hi'opo'a",
      modelPinned: "na 'oe i fa'ahere; e fa'aao te mau paraparau apī i tēnei, 'aore i te faufaa o te mau Fa'aaura'a",
      commitsBehind: (count, branch) => `${count} ha’apāpūra’a${count === 1 ? '' : 's'} i muri ia ${branch}`,
      desktopVersion: version => `OpenAmer nō te rorouira, huru ${version}`,
      backendVersion: version => `Pūnaha i muri, huru ${version}`,
      clientLabel: version => `Pūmanawa ta’ata fa’a’ohipa, huru ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ātea: ${host}`,
      connectionCloud: host => `Ata: ${host}`,
      connectionCloudTooltip: host => `Tū’atihia i te ata OpenAmer i ${host} · pāto’i nō te fa’atere`,
      connectionSshTooltip: host => `Tū’atihia nā roto i te SSH i ${host} · pāto’i nō te fa’atere`,
      connectionRemoteTooltip: host => `Tū’atihia i te pūnaha ātea i muri ${host} · pāto’i nō te fa’atere`,
      backendLabel: version => `pūnaha i muri, huru ${version}`,
      commit: sha => `ha'apāpūra'a ${sha}`,
      branch: branch => `'āma'a ${branch}`,
      subagents: count => `${count} ti'a tauturu${count === 1 ? '' : 's'}`,
      failed: count => `${count} 'aita i manuia`,
      running: count => `${count} te tere ra`,
      cron: "'Ohipa fa'atārenahia",
      webhooks: "Fa'aarara'a natirara",
      modelTitle: (provider, model) => `Hōho'a · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Pae matau',
    panelsAria: 'Mau pane pae matau',
    files: "Fa'anahora'a mau puta",
    terminal: 'Teremina',
    noFolderSelected: "Aita e pūtē i mā'itihia",
    changeCwdTitle: "Fa'aue i te pūtē ohipa",
    remotePickerTitle: "Mā'iti i te pūtē mamao",
    remotePickerDescription: "Hi'opo'a i te mau pūtē i runga i te tu'atira i ta'atihia.",
    remotePickerSelect: "Mā'iti pūtē",
    openFolder: 'Iri pūtē',
    refreshTree: "Fa'aapī i te tumu",
    collapseAll: "Tāpuni i te mau pūtē ato'a",
    previewUnavailable: "Aita te hi'opo'ara'a e roa'a",
    noProjectTitle: "Aita e opuara'a",
    noProjectBody: "Iri i te ho'e opuara'a no te hi'opo'a i tōna mau puta e no te hi'opo'a i te mau tauira'a.",
    noProjectOpen: "Aita e opuara'a i irihia",
    noDiffs: "Aita e tauira'a",
    unreadableTitle: "Aita e tai'o",
    emptyTitle: 'Aita',
    emptyBody: 'Aita e mea i roto i teie piha.',
    treeErrorTitle: 'Hape i te tumu',
    treeErrorBody: "Ua hape te tumu o te mau puta i te fa'a'ite i teie piha.",
    tryAgain: "Tāmata fa'ahou",
    loadingTree: 'Te uta ra i te tumu o te mau puta',
    loadingFiles: 'Te uta ra i te mau puta',
    terminalHide: "Huna i te vāhi fa'a'ō'ō",
    terminalsAria: "Mau vāhi fa'a'ō'ō",
    terminalNew: "Vāhi fa'a'ō'ō 'āpī",
    terminalCloseOthers: 'Pani i te tahi atu',
    terminalCloseAll: "Pani ato'a",
    addToChat: "Tu'u i roto i te paraparau",
    folderTip: cwd => `${cwd} — pāomi nō te taui i te pūtē`,
    couldNotPreview: path => `‘Aita i nehenehe e fa‘a‘ite i te hi‘ora‘a o ${path}`,
    unreadableBody: error => `‘Aita i nehenehe e tai‘o i teie pūtē (${error}).`
  },
  preview: {
    tab: "Hi'opo'ara'a",
    closeOthers: 'Pani i te tahi atu',
    closeToRight: "Pani i te 'atau",
    closeAll: "Pani ato'a",
    closePane: "Pani i te vāhi hi'opo'ara'a",
    loading: "Te uta ra i te hi'opo'ara'a",
    unavailable: "Aita te hi'opo'ara'a e noa'a",
    opening: 'Te iriti nei...',
    hide: 'Huna',
    openPreview: "Iriti hi'opo'ara'a",
    openInBrowser: 'Iriti i roto i te pūnaevē',
    sourceLineTitle: "Pitia no te mā'itira'a · shift-click no te fa'aro'o · tō i te vāhi fa'atere",
    source: 'PŪ',
    renderedPreview: "HI'OPO'ARA'A",
    diff: "TAU'ĒRA'A",
    unknownSize: "Rahi ite-'ore-hia",
    binaryTitle: 'Teie e au nei i te puta rua',
    largeTitle: 'E rahi teie puta',
    previewAnyway: "Hi'opo'a noa",
    truncated: "Te fa'aite nei i te 512 KB matamua.",
    noInlineTitle: "Aita e hi'opo'ara'a i roto",
    edit: "Fa'atano",
    editing: "Te fa'atano nei",
    unsavedChanges: "Mau tauira'a 'ore i te fa'aputu",
    diskChangedTitle: 'Ua taui te puta i runga i te pāpā',
    diskChangedBody:
      "Ua taui teie puta mai tō iritira'a. Pāpā i te reira me tō hō'ēra'a, aore rā e fa'aru'e i tā'u mau fa'atano e tā'ūru fa'ahou?",
    overwrite: "Pāpa'i i runga",
    discardReload: "Tāpe'a & huti fa'ahou",
    console: {
      deselect: "Fa'ati'a i te mā'iti",
      select: "Mā'iti i te mea",
      copyFailed: "'Aita i rauka i te tāpa'i i te puta o te console",
      copyEntry: "Tāpa'i i tēnei mea",
      sendEntry: 'Tono i tēnei mea i te chat',
      resize: "Fa'arahi i te console hi'opo'a",
      title: "Console hi'opo'a",
      sendToChat: 'Tono i te chat',
      copySelected: "Tāpa'i i te mea mā'iti i roto i te papa'u",
      copyAll: "Tāpa'i i te mau mea ato'a i roto i te papa'u",
      copy: "Tāpa'i",
      clear: 'Tāmā',
      empty: "'Aita ā e parau console i teie nei.",
      promptHeader: "Console hi'opo'a:",
      sentTitle: 'Ua tono i te chat',
      messages: count => `${count} poro‘i o te papa fa‘auera‘a`,
      selected: count => `${count} tei mā‘itihia`,
      sentMessage: count => `${count} tāpa‘ora‘a ${count === 1 ? 'y' : 'ies'} tei tāpirihia i te vāhi pāpa‘ira‘a`
    },
    web: {
      appFailedToBoot: "Ua rauka 'ore te app hi'opo'a i te matara",
      serverNotFound: "'Aita i itea te server",
      failedToLoad: "Ua rauka 'ore te hi'opo'a i te huti",
      tryAgain: 'Tamata faahou',
      restarting: 'Te haamata faahou nei o OpenAmer...',
      askRestart: 'A ani iā OpenAmer e haamata faahou i te server',
      restartingTitle: 'Te haamata faahou nei i te server hiʻoraa',
      restartingMessage:
        'Te ohipa nei o OpenAmer i te pae muri. A hiʻo i te pahu faaite hiʻoraa no te haereraa o te ohipa.',
      restartFailed: 'Ua hapa te haamata faahou i te server',
      hideConsole: 'A huna i te pahu faaite hiʻoraa',
      showConsole: 'A faaite i te pahu faaite hiʻoraa',
      hideDevTools: 'A huna i te DevTools hiʻoraa',
      openDevTools: 'A iriti i te DevTools hiʻoraa',
      unknownError: 'Hapa ite ore',
      restartedTitle: 'Ua haamata faahou te server hiʻoraa',
      reloadingNow: 'Te uta faahou nei i te hiʻoraa i teie nei.',
      restartFailedTitle: 'Ua hapa te haamata faahou i te hiʻoraa',
      restartFailedMessage: 'Aita i nehenehe iā OpenAmer e haamata faahou i te server.',
      stillWorking:
        'Te ohipa tonu nei o OpenAmer, aita rā te faahoparaa o te haamata faahou i tae mai. Te faaueraa server paha te haere nei i mua.',
      workspaceReloading: 'Ua taui te vahi ohipa, te uta faahou nei i te hiʻoraa',
      moduleMimeDescription:
        'Te horoʻa nei i te mau script module ma te MIME type hapa. Te auraa ra, te horoʻa nei te server file tamau i te app Vite/React eiaha rā i te server dev o te poroʻiraa.',
      unreachableDescription: 'Aita i tae atu i te api hiʻoraa.',
      fallbackTitle: 'Hiʻoraa',
      lookingRestart: taskId =>
        `Te 'imi nei OpenAmer i te hō'ē tāvini hi'ora'a nā mua nō te ha'amata fa'ahou (${taskId})`,
      startRestartFailed: message => `'Aita i nehenehe e ha'amata fa'ahou i te tāvini: ${message}`,
      finishedRestarting: message =>
        `Ua oti tā OpenAmer ha'amatara'a fa'ahou i te tāvini hi'ora'a nā mua${message ? `: ${message}` : ''}`,
      failedRestarting: message => `'Aita i manuia te ha'amatara'a fa'ahou i te tāvini: ${message}`,
      fileChanged: url => `Ua taui te putu'ite, te fa'auta-fa'ahou-hia nei te hi'ora'a nā mua: ${url}`,
      filesChanged: (count, url) => `${count} tauira'a putu'ite, te fa'auta-fa'ahou-hia nei te hi'ora'a nā mua: ${url}`,
      watchFailed: message => `'Aita i nehenehe e hi'opo'a i te putu'ite hi'ora'a nā mua: ${message}`,
      loadFailedConsole: (code, message) => `'Aita i manuia te fa'autara'a${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Hu'e ${url}`
    },
    closeTab: label => `Ōpani ${label}`,
    linkHint: '⌘/Ctrl-pāomi nō te papa hi‘ora‘a',
    binaryBody: label => `E nehenehe te hi‘ora‘a o ${label} e fa‘a‘ite i te pāpa‘ira‘a e ‘ore e tai‘ohia.`,
    largeBody: (label, size) => `${label} ʻo ${size}. E faʻaite noa ʻo OpenAmer i te 512 KB matamua.`,
    noInlineBody: mimeType => `E nehenehe noa e tāpiri iā ${mimeType || 'This file type'} ‘ei ha‘amāramaramara‘a.`,
    saveFailed: message => `‘Aita i nehenehe e fa‘aherehere: ${message}`
  },
  zones: {
    showHeader: "Fa'aite i te upo'o",
    hideHeader: "Fa'ahuna i te upo'o",
    minimize: "Fa'aiti",
    restore: "Fa'aho'i",
    closeRunningTitle: 'Puni i te poto e horo nei?',
    closeRunningBody:
      "Kei te mahi tonu tēnei aparau (e tīari'i ana paha i tā 'oe tuha'a). Ma te puni i te poto, e huna ai — e mau tonu te ha'uti i tōna ha'ere, e nehenehe e iriti fa'ahou mai te pae taha.",
    closeRunningConfirm: 'Puni i te poto',
    closeOthers: 'Puni i te tahi atu',
    closeToRight: "Puni i te pae 'atau",
    closeAll: "Puni i te ta'ato'a",
    newSessionTab: "Poto ha'uti 'āpī",
    dirUp: "nī'a",
    dirDown: 'raro',
    dirLeft: "'aui",
    dirRight: "'atau",
    pluginDisabledBody: "Fa'aite fa'ahou i te reira i roto i te Fa'aterehau → Pūpū ta'apī no te fa'aho'i mai i te pae.",
    editTitle: "Mau fa'atano",
    editHint:
      "Ma'iti i te ho'ē fa'atano, aore rā e huti i te mau pae i waenga i te mau vāhi. Riri 'atau i te ho'ē vāhi no te tītore.",
    reset: "Ha'amata fa'ahou",
    templates: "Mau fa'ata'ira'a",
    custom: "Mā'itihia",
    newGridLayout: "Fa'anahonaho matarau hou",
    saveCurrentAs: "Fa'ata'atia te fa'anahonaho o teie nei ei hi'oraa",
    nameLayoutPlaceholder: "I'oa i teie fa'anahonaho…",
    zoneEditorTitle: "Fa'atonu vāhi",
    editorHintPre: "pā'i no te vāhi ·",
    editorHintPost: "ho'e i te raina · tōhi i roto i nā vāhi no te tāmau · tōhi i nā pae no te fa'arahi",
    templateColumns: 'Nā pou',
    templateRows: 'Nā rārā',
    templateGrid: 'Matarau',
    templatePriority: "Fa'amu'a",
    saveApply: "Fa'ata'atia & fa'a'ohipa",
    notExpressible: "e fa'atāpiri teie fa'anahonaho (taviri) — 'aita i nehenehe i teie nei ma te vāhi'a i roto",
    split: dir => `Vāhi ${dir}`,
    move: dir => `Fa'anu'u ${dir}`,
    pluginDisabled: pluginId => `Ua fa'a'ea-hia te 'āpitira'a "${pluginId}"`,
    missingPane: paneId => `Tuha’a e mo’e nei: ${paneId}`,
    deletePreset: name => `Tūmā ${name}`,
    zoneTag: index => `vāhi ${index}`,
    mergeZones: count => `’Āmui i nā vāhi e ${count}`,
    customZoneName: count => `Fa’anahora’a ta’a ’ē e ${count} vāhi`,
    layoutNamePlaceholder: fallback => `I’oa o te fa’anahora’a (${fallback})`,
    zoneCount: count => `${count} vāhi`
  },
  assistant: {
    thread: {
      loadingSession: "Te uta nei i te ha'utira'a",
      showEarlier: "Fa'aite i nā poroi mua a'e",
      loadingResponse: "Te uta nei o OpenAmer i te pāhonora'a",
      thinking: 'Te feruri nei',
      copy: "Tāpa'o",
      refresh: "Fa'ahou",
      moreActions: 'Ohipa atu',
      branchNewChat: 'Peka i roto i te tāparau apī',
      dismissError: 'Tapuni i te hape',
      readAloudFailed: "Ua hape te ta'i'o",
      preparingAudio: "Te fa'atano nei i te reo...",
      stopReading: "A fa'ati'a i te ta'i'o",
      readAloud: "A ta'i'o nā te reo",
      editMessage: "A fa'atano i te parau",
      expandMessage: "A fa'arahi i te parau",
      scrollToBottom: 'A tere ki raro',
      stop: "A fa'ati'a",
      restorePrevious: "A fa'aho'i i te tā'īra'a mua",
      restoreCheckpoint: "A fa'aho'i i te tā'īra'a",
      restoreFromHere: "A fa'aho'i i te tā'īra'a — a ha'apa'a fa'ahou mai teie fa'auera'a",
      restoreTitle: "E fa'aho'i i teie tā'īra'a?",
      restoreBody:
        "E iriti te mau mea ato'a i muri i teie fa'auera'a i roto i te tāparau, e e ha'apa'a fa'ahou te fa'auera'a mai nei.",
      restoreConfirm: "Fa'aho'i & ha'apa'a fa'ahou",
      restoreNext: "A fa'aho'i i te tā'īra'a i muri",
      goForward: "A ne'e i mua",
      sendEdited: "A tono i te parau i fa'atano'ohia",
      attachingFile: "Te fa'apiri nei...",
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `I teie mahana, ${time}`,
      yesterday: time => `Inanahi, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Aita te tomokanga OpenAmer i hono',
      sendFailed: 'Aita i nehenehe i tono i te pahonoraa faatiaraa',
      run: 'Rere',
      command: 'Faaueraa',
      moreOptions: 'Te tahi atu mau maitiraa faatiaraa',
      allowSession: "Faati'a i tenei taime",
      alwaysAllowMenu: "Faati'a i te mau taime atoa…",
      jumpToApproval: "E ti'a te faatiaraa",
      reject: 'Faarue',
      alwaysTitle: "Faati'a i te mau taime atoa i tenei faaueraa?",
      alwaysAllow: "Faati'a i te mau taime atoa",
      alwaysDescription: pattern =>
        `E tu’u teie i te hōho’a « ${pattern} » i roto i tā ’oe tāpura fa’ati’ara’a tāmau (~/.openamer/config.yaml). E ’ore fa’ahou OpenAmer e ani i te fa’ati’ara’a nō teie huru fa’auera’a — i teie tau ’ohipara’a aore rā i te tahi atu a muri a’e.`
    },
    clarify: {
      notReady: 'Aita te aniraa faataa i rite',
      gatewayDisconnected: 'Aita te tomokanga OpenAmer i hono',
      sendFailed: 'Aita i nehenehe i tono i te pahonoraa faataa',
      loadingQuestion: 'Te uta ra i te uiraa…',
      other: 'Te tahi atu (papai i ta oe pahonoraa)',
      placeholder: 'Papai i ta oe pahonoraa…',
      skip: 'Pari',
      skipped: 'Ua pari',
      continueLabel: 'Tamau',
      lateAnswerTip: 'A papaʻi i tēnei pahonora ei poroi hope',
      lateAnswerHint: 'Aita teie aniraa e tiai ra. A maiti i te hoê ravea no te papaʻi i te reira ei poroi hope.',
      lateAnswer: (question, choice) => `Nō « ${question} » — tā’u pāhonora’a: ${choice}`
    },
    tool: {
      code: 'Tāpura',
      copyCode: 'A tārua i te tāpura',
      renderingImage: 'Te faahohoʻaraa i te hohoʻa',
      copyOutput: 'A tārua i te tuiraa',
      copyCommand: 'A tārua i te faaueraa',
      copyContent: 'A tārua i te mea roto',
      copyUrl: 'A tārua i te URL',
      copyResults: 'A tārua i te mau faahopearaa',
      copyQuery: 'A tārua i te uiraa',
      copyFile: 'A tārua i te puta',
      copyPath: 'A tārua i te eʻa',
      outputAlt: 'Tuiraa a te mauhaa',
      rawResponse: 'Pahonora mata',
      copyActivity: 'A tārua i te ohipa',
      recoveredOne: 'Ua faaora mai i muri i te hoē taahiraa manu',
      failedOne: 'Ua manu te hoē taahiraa',
      statusRunning: 'Te haere nei',
      statusError: 'Hape',
      statusRecovered: "Kua 'oa'a",
      statusDone: 'Kua oti',
      actions: {
        read: "Kua tai'o",
        reading: "Te tai'o nei",
        opened: 'Kua vāhi',
        opening: 'Te vāhi nei',
        failedToOpen: 'Kua hape te vāhi',
        searched: 'Kua imi',
        searching: 'Te imi nei',
        ran: 'Kua horo',
        running: 'Te horo nei',
        ranCode: "Kua fa'atere i te papa'ira'a",
        runningCode: "Te papa'ira'a"
      },
      prefixes: {
        browser: "Matahi'o",
        web: "Upe'a"
      },
      titles: {
        browser_click: {
          done: "Kua pā i te mā'a o te 'ape",
          pending: "Te pā nei i te mā'a o te 'ape",
          pendingAction: 'Te pā nei'
        },
        browser_fill: {
          done: "Kua fa'ai i te āputa o te papa",
          pending: "Te fa'ai nei i te āputa o te papa",
          pendingAction: "Te fa'a'ī"
        },
        browser_navigate: {
          done: "'Api i hāmama",
          pending: "Te hāmama 'api",
          pendingAction: 'Te hāmama'
        },
        browser_snapshot: {
          done: "Hōho'a 'api i hopu",
          pending: "Te hopu hōho'a 'api",
          pendingAction: 'Te hopu'
        },
        browser_take_screenshot: {
          done: "Hōho'a mata i hopu",
          pending: "Te hopu hōho'a mata",
          pendingAction: 'Te hopu'
        },
        browser_type: {
          done: "I pāpa'i i te 'api",
          pending: "Te pāpa'i i te 'api",
          pendingAction: "Te pāpa'i"
        },
        clarify: {
          done: "I ui i te uira'a",
          pending: "Te ui i te uira'a",
          pendingAction: 'Te ui'
        },
        cronjob: {
          done: 'Ohipa cron',
          pending: "Te fa'atūtū i te ohipa cron",
          pendingAction: "Te fa'atūtū"
        },
        edit_file: {
          done: "Puta i fa'atitau",
          pending: "Fa'atitau putu",
          pendingAction: "Fa'atitau"
        },
        execute_code: {
          done: 'Ua rave i te ture',
          pending: "Papa'i ture",
          pendingAction: "Papa'i ture"
        },
        image_generate: {
          done: "Hoho'a i fa'atupu",
          pending: "Te fa'atupu ra i te hoho'a",
          pendingAction: "Fa'atupu"
        },
        list_files: {
          done: "Mau putu papa'i",
          pending: "Te papa'i ra i te mau putu",
          pendingAction: "Papa'i"
        },
        patch: {
          done: "Putu fa'amau",
          pending: "Fa'amau putu",
          pendingAction: "Fa'amau"
        },
        read_file: {
          done: 'Tatau putu',
          pending: 'Te tatau ra i te putu',
          pendingAction: 'Tatau'
        },
        search_files: {
          done: "Mau putu hi'opo'a",
          pending: "Te hi'opo'a ra i te mau putu",
          pendingAction: "Hi'opo'a"
        },
        session_search_recall: {
          done: "Ua 'imi i te hītori o te tau'araa",
          pending: "Te 'imi nei i te hītori o te tau'araa",
          pendingAction: "Te 'imi nei"
        },
        terminal: {
          done: "Ua fa'atere i te fa'aueraa",
          pending: "Te fa'atere nei i te fa'aueraa",
          pendingAction: "Te fa'atere nei"
        },
        todo: {
          done: "Ua fa'a'āpī i te mau mea e rave",
          pending: "Te fa'a'āpī nei i te mau mea e rave",
          pendingAction: "Te fa'a'āpī nei"
        },
        vision_analyze: {
          done: "Ua tātari i te hoho'a",
          pending: "Te tātari nei i te hoho'a",
          pendingAction: 'Te tātari nei'
        },
        web_extract: {
          done: "Ua taio i te 'api rorouira",
          pending: "Te taio nei i te 'api rorouira",
          pendingAction: 'Te taio nei'
        },
        web_search: {
          done: "Ua 'imi i te rorouira",
          pending: "Te 'imi nei i te rorouira",
          pendingAction: "Te 'imi nei"
        },
        write_file: {
          done: "Ua fa'anō i te puta",
          pending: "Te fa'anō nei i te puta",
          pendingAction: "Te fa'atata'u"
        }
      },
      recoveredMany: count => `Ua fa’aho’ihia i muri a’e i te manuia-’ore-ra’a o nā ta’ahira’a e ${count}`,
      failedMany: count => `’Aita e ${count} ta’ahira’a i manuia`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Te fa’aterehia ra ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Te fa’aterehia ra ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "Aita i fa'atūtū te faitoto'a OpenAmer",
    sudoSendFailed: "Aita i nehenehe i fa'aune i te 'ōro'a sudo",
    secretSendFailed: "Aita i nehenehe i fa'aune i te mea huna",
    sudoTitle: "'Ōro'a o te ta'atere",
    sudoDesc:
      "E titau nei OpenAmer i tō 'ōro'a sudo nō te fa'atere i te fa'auera'a mana. E fa'aunehia ana i tō 'ā'enta i roto noa.",
    sudoPlaceholder: "'Ōro'a sudo",
    secretTitle: 'E mea huna e titauhia',
    secretDesc: "E titau nei OpenAmer i te ha'apā'ora'a nō te ha'ere i mua.",
    secretPlaceholder: 'uara huna'
  },
  desktop: {
    audioReadFailed: "Aita i nehenehe i taio i te reo i fakatāpa'ohia",
    sessionUnavailable: "Aita te nohorā'a i tei reira",
    createSessionFailed: "Aita i nehenehe i hāmani i te ho'e nohorā'a 'āpī",
    promptFailed: 'Aita te titau i manuia',
    providerCredentialRequired: "Tāpiri i te ha'apā'ora'a o te rave'a i mua i te fa'aune i tō poro'i matamua.",
    emptySlashCommand: "fa'auera'a slash 'ore",
    desktopCommands: "Fa'auera'a no te papa",
    yoloArmed: 'Ua hāpai te YOLO no teie tauturu',
    yoloOff: 'YOLO tinei',
    yoloToggleFailed: 'Aita i huri i te YOLO',
    unknownProfile: 'Profil ite ore',
    setProfileFailed: 'Aita i faataa i te profil',
    sttDisabled: 'Aita te parau-ia-papa i faatiahia i roto i te mau faanahoraa.',
    stopFailed: 'Aita i rave te faaea',
    regenerateFailed: 'Aita i rave te faatupu faahou',
    editFailed: 'Aita i rave te faatuiraa',
    resumeFailed: 'Aita i rave te haamata faahou',
    resumeStrandedTitle: 'Aita i uta i teie putuputuraa',
    resumeStrandedBody:
      "Aita i manu te taapuraa i teie putuputuraa e ua faaea te mau tamata faahou noa. A hi'o e te haere ra te gateway, a tamata faahou.",
    resumeRetry: 'Tamata faahou',
    nothingToBranch: 'Aita e mea no te amaa',
    branchNeedsChat: 'A haamata a haamata faahou ranei i te hoê taatiraa i mua i te amaa.',
    sessionBusy: 'Te ohipa ra te putuputuraa',
    branchStopCurrent: 'A faaea i te taime o teie taatiraa i mua i te amaa.',
    branchNoText: 'Aita e parau no teie poroi no te amaa.',
    branchFailed: 'Aita i rave te amaa',
    deleteFailed: 'Aita i rave te tapuraa',
    archived: 'Ua faaherehia',
    archiveFailed: 'Aita i rave te faahereraa',
    cwdChangeFailed: 'Ua manuia ore te taui i te rēperetia o te mahi',
    cwdStagedTitle: "Ua fa'atanoa te rēperetia o te mahi",
    cwdStagedMessage:
      "Tīmata fa'ahou i te tuhaa muri o te papa mahi nō te fa'a'ī i te mau tauiraa cwd i tēnei tāpura mahi.",
    modelSwitchFailed: 'Ua manuia ore te taui i te model',
    sessionExported: "Ua fa'aere i waho te tāpura mahi",
    sessionExportFailed: "Aita i nehenehe i te fa'aere i waho i te tāpura mahi",
    imageSaved: "Ua fa'apa'u te hōho'a",
    downloadStarted: "Ua tīmata te ho'o mai",
    restartToUseSaveImage: "Tīmata fa'ahou i te OpenAmer Desktop nō te fa'a'ī i te Fa'apa'u Hōho'a.",
    restartToSaveImages: "Tīmata fa'ahou i te OpenAmer Desktop nō te fa'apa'u i te mau hōho'a",
    imageDownloadFailed: "Ua manuia ore te ho'o mai i te hōho'a",
    openImage: "A'ī i te hōho'a",
    downloadImage: "Ho'o mai i te hōho'a",
    savingImage: "Te fa'apa'u ra i te hōho'a",
    imagePreviewFailed: "Ua manuia ore te hi'oraa o te hōho'a",
    imageAttach: "Fa'apiti i te hōho'a",
    imageWriteFailed: "Ua manuia ore te papa'i i te hōho'a i roto i te pāpa'i.",
    imageAttachFailed: "Ua manuia ore te fa'apiti i te hōho'a",
    attachImages: "Fa'apiti i te mau hōho'a",
    clipboard: 'Papa parau',
    noClipboardImage: "Aita e hōho'a i roto i te clipboard",
    clipboardPasteFailed: 'Ua hape te tāpiri i te clipboard',
    dropFiles: "Tā'iri i nā fa'aili",
    handoff: {
      pickPlatform: "Mā'iti i te vāhi",
      timedOut: 'Ua roa te tiai i te gateway. E rave ana anei `openamer gateway`?',
      success: platform => `Ua tuʻuhia iā ${platform}. A tāmau i ʻaneʻi i te taime e hinaʻaro ai.`,
      systemNote: platform => `↻ Ua tuʻuhia iā ${platform} — a tāmau i ʻaneʻi i te taime e hinaʻaro ai.`,
      failed: error => `ʻAita i manuia te tuʻuraʻa: ${error}`
    },
    skillCommandsAvailable: count => `E ${count} fa’auera’a ’aravihi e vai ra.`,
    warningLine: message => `fa’aarara’a: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} nō teie ’āparaura’a`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Hōho’a: ${current}. ’A fa’a’ohipa i te /profile <i’oa> ’aore rā i te mā’itira’a « ’Āparaura’a ’āpī » nō te ha’amata i te hō’ē ’āparaura’a i roto i te tahi atu hōho’a.`,
    noProfileNamed: (target, available) => `ʻAita e faʻanahoraʻa te iʻoa "${target}". E vai ra: ${available}`,
    newChatsProfile: name => `E faʻaohipa te mau ʻāparauraʻa ʻāpī i te faʻanahoraʻa ${name}.`,
    branchTitle: n => `ʻŌpuaraʻa: ʻĀmaʻa #${n}`
  },
  errors: {
    genericFailure: 'Ua hape te tahi mea',
    boundaryTitle: 'Ua parari te tahi mea i roto i te interface',
    boundaryDesc: "Ua roohi te hi'oraa i te hape eita i mana'o. E paruru ana to mau tau'para e to mau fa'atonu.",
    reloadWindow: "Huri fa'ou i te haharo",
    openLogs: 'Iriti i nā papai'
  },
  ui: {
    search: {
      clear: "Fa'a'ore i te pō'a"
    },
    pagination: {
      label: "Fa'a'ō'ōraa i nā 'api",
      previous: 'Tōmua',
      previousAria: "Haere i te 'api tōmua",
      next: 'Muri',
      nextAria: "Haere i te 'api i muri"
    },
    sidebar: {
      title: "Pā'ō",
      description: "E fa'a'ite ana i te pā'ō mobile.",
      toggle: "Huri i te pā'ō"
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software i te fa’aa — i kite i te display remote (${reason}). I fa’atā i te GPU acceleration no a ‘ore i te flickering.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ua ruru.',
          "E aha tātou e fa'a'aputua'a i teie rā?",
          'E haere i te mea i te mea.',
          'Ō oe workspace, tahi prompt',
          'Ready i te mea e ready vau.'
        ],
        bodies: [
          "Fa'atere tahi i tahi pātai, fa'aputua'a tahi i tahi hapa, a'a e huna mai i tahi repo. Te au au e pūpū code, fa'atere tools, e āpuapu iā 'oe.",
          "Fa'amārama i te mahi i ō oe kupu. Te au au e huna i na tools e tika, fa'amārama i tōku plan, e pātai i mua i na steps risky.",
          "Fa'aputua'a tahi i tahi file path, tahi traceback, a'a e tahi idea. Te au au e huna, suggest i na steps e tika, e fa'atere i te mea e reversible.",
          "Hamu i te repo, edit i na file, run i na tests, open i na PR. Fa'amārama i te goal e te au au e fa'atere i na mechanical parts.",
          "Type i tahi mahi, pātai, a'a e tahi snippet. Te au au e mārū i te session, cite i na sources, e pātai a'a e au e 'aita."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ e aha tātou e hacking?',
          '*e tū tū* ready ai e code, nya',
          'mrrp! session hou ua open',
          'te hano i luna, te nī’a i roto',
          'nyaaa~ e reporting OpenAmer'
        ],
        bodies: [
          "paste i tahi file, paw i tahi bug, a'a e toss mai i tahi repo. Te au au e pounce i na tests e hapa e fa'aputua'a i na diffs clean, nyan~",
          "fa'amārama i te mahi. Te au au e patch, test, e purr i tō oe PR. Careful - te au au e nip i na imports 'aita i fa'a'aputua'a!",
          'give mai i tahi goal e te au au e chase i te codebase. reads, edits, runs - all with a twitchy tail.',
          "paste i tahi hapa a'a e tahi plan. Te au au e debug like i te hunt: quietly, thoroughly, with the occasional zoomie.",
          'say i te word e te au au e pūpū i ō oe files, run i ō oe tests, e curl up i tō oe branch i tahi tidy commit.'
        ]
      },
      concise: {
        headlines: ['Ua rite.', 'E tū tū i te input', 'Haere.', 'E tū tū', 'Nō oe te move'],
        bodies: [
          "Fa'amārama i te mahi. Te au au e fa'atere.",
          "Paste code, hapa, a'a e tahi goal. Short answers, fast edits.",
          'Pātai. Te au au e pūpū files, run tests, ship patches. No filler.',
          "Tahi line e tika. Te au au e expand a'a e ia e matter.",
          "Command, pātai, a'a e file path. Te au au e fa'atere i te maha."
        ]
      },
      creative: {
        headlines: [
          'Te repo vāru, te cursor e tū tū',
          'Canvas hou, compiler māhana',
          'E fa’amu’amu tātou i te mea',
          'Fā’iti hou, possibilities hou',
          'Kua patched i te muse'
        ],
        bodies: [
          "E aha tātou e build? Paste i tahi idea, tahi function half-broken, a'a e tahi dream. Te au au e sketch i te shape.",
          'Give mai i tahi spark - tahi feature, tahi refactor, tahi wild prototype - e te au au e turn i te code e run.',
          "Fa'amārama i te mea 'aita i te exist yet. Te au au e pull i na tests, files, e APIs i tahi working draft.",
          "Bring i tahi intent, 'aita i tahi spec. Te au au e prototype fast, refine later, e rewrite i te world i na margins.",
          "Fa'amārama mai i te mea e chase."
        ]
      },
      helpful: {
        headlines: [
          'Ready i te mea e ready vau',
          'E aha te help i te rā nei?',
          'E haere tātou',
          'E parau mai i te mea e hī’ai oe',
          'Ia ora, OpenAmer nei'
        ],
        bodies: [
          'E parau mai i te open i te repo, run i te tests, fix i te bug, a’e draft i te PR. E haere vau i te steps i tō oe taha.',
          'E fa’atere mai i te fā’iti, paste i te error, a’e parau mai i te mea e fa’amu’amu oe. E haere vau i te mea.',
          'E ta’ata: review i tō’u diff, run i te test suite, a’e explain i te function nei. E parau mai i te mea i tō’u code.',
          'E edit vau i te fā’iti, run i te commands, search i te web, a’e haere vau i te bugs pō’i. E parau mai i te task.',
          'Share i te repo path a’e te question i te haere. E mā’a vau i te replies a’e link i te fā’iti vau e touch.'
        ]
      },
      hype: {
        headlines: [
          'E HAERE TĀTOU! READY AI E SHIP!',
          'OPENAMER I TE RETI. LFG.',
          "Session hou, infinite W's",
          "E MA'ATA'IA MA'IA",
          'Ready. Ready ra’a. Ready ra’a tāmāha.'
        ],
        bodies: [
          'Paste i te bug, te repo, te wild feature idea - I AM LOCKED IN. Clean diffs. Green tests. RIGHT NOW.',
          'Drop i tō task a’e titiro mai i vau e cook. Fā’iti read, tests run, PRs opened - e kore tātou e lose i te rā nei, e hoa.',
          'Aumai te gnarliest bug e hī’ai oe. E read, patch, test, commit vau i te mea e depend tō’u ora i te mea. E HAERE TĀTOU.',
          'Parau mai i te task. E blitz vau i te fā’iti, crush i te failing tests, a’e leave i te commit e SLAPS. Haere haere haere.',
          'Tiny typo a’e huge refactor - e kore e matter. E ship vau i te clean code i te rā nei. Parau mai i te task a’e e WORK tātou.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ready ai e help! (^_^)',
          'openamer-chan e here! <3',
          'e code tātou i te mea!! :3',
          'e tū tū i tō’u wish~',
          'ready a’e happy! (>.<)'
        ],
        bodies: [
          'paste i te bug a’e te file path a’e e fix vau i te mea i te gentle ra’a. tests, diffs, PRs - e tāmāha te care! *sparkle*',
          'parau mai i te mea e fa’amu’amu oe! e love vau i te refactors, tiny helpers, a’e big scary repos (>w<)',
          'drop i te error, te goal, a’e te folder. E tidy vau i te mea i te love a’e te clean commit message!',
          'one task i te mea, done i te neat! e run vau i te tests, patch i te fā’iti, a’e fa’atere i tō repo i te cozy <3',
          'parau hi a’e paste i te stack trace! e kore e small te task, e kore e tangled te repo. E untangle tātou i te mea!'
        ]
      },
      noir: {
        headlines: [
          'Repo ē a’e, pō rainy ē a’e',
          'E blink te cursor. E blink vau au a’e.',
          'OpenAmer. Te tātari code.',
          'Pō quiet, open prompt',
          'E kore e small te case'
        ],
        bodies: [
          'Parau mai i te mea e broken. E read vau i te fā’iti, dust i te prints, a’e leave i te diff i te desk i te morning.',
          'E bug tō oe. E patience a’e te terminal tō’u. Parau mai i te case a’e e work vau i te mea i te mea e parau mai',
          'Paste i te stack trace, te suspect file, te alibi. E read vau i te lines a’e return vau i te truth.',
          'Every bug e leave i te trail. Aumai te repo a’e te lead - e follow vau, patch vau, a’e close vau i te file.',
          'Te typo, te segfault, te whole rotten architecture - aumai te keys. E bring vau i te clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Te code, e inquire.',
          'Te blinking cursor, te open mind',
          'Haere i te single question',
          'Consider i te code, a’e parau',
          'Te unexamined repo, e kore e worth running'
        ],
        bodies: [
          'Tēnei tū’ā’a e tū’ā’a i oe? Faʻatere mai, e hīra’a tātou i tōna form, tōna cause, e tōna solution.',
          "E tau bug te tiare i te pātipa. Fa'atāhara mai; e a'ere au, e ha'amanau, e ho'i mai i tēnei tane - e tēnei patch.",
          "E aha te mea e hīrau vau e hāere, a e māu? E ha'amanau au i te pūpū, e fa'atere, e fa'atere i te tēuteu.",
          "Fa'atāhara i te mea e hīrau vau. E hāere au i roto i te fāiti, te tēuteu, e te pūpū, e fa'atāhara i te mea i mau.",
          "Fa'atāhara i te ara, te pūpū, a e te pūpū. E ha'amanau au i te loia, e fa'atere i te fa'atere, e fa'atāhara i te fa'atere."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready e hāere i te repo',
          'OpenAmer i te pūpū, arrr',
          "E aha te mahi, cap'n?",
          "Eia te va'a, te keyboard ua ready",
          'Yo ho! E tūrei i te orders'
        ],
        bodies: [
          'Aita i te hīrau - he bug, he feature, he tēuteu - e hāere au i te hīrau, matey. Diffs i te plunder.',
          "Fa'atāhara mai i te charts (te code) e hāere au i te hull, e pāpa i te cannons (tests), e hoist i te PR.",
          "Paste i te error a e te plan, ye scurvy dog. E hāere au i te stack trace e ho'i mai i te treasure: green tests.",
          "Fa'atira mai i te mea e hīreireira nei. Te a'a'a, te fa'atere, e te commit nei au me te rā'au o te hō'ē crew, arrr.",
          "Ata'i mai i te bug, i te path o te repo, a i te hō'ē mana'o. Te piha nei au i te docs e te ho'ē code e mahi nei."
        ]
      },
      shakespeare: {
        headlines: [
          'E aha te mahi e ārahi mai nei oe?',
          "Fa'itau! Te tū ready nei OpenAmer",
          "E aha te hō'ē news mai i tō repo?",
          'Te tū ready nei te stage, te blink nei te cursor',
          'Parau mai, e aha nei au'
        ],
        bodies: [
          "Parau mai i tō bug, tō file, tō test e maita'i nei, e fa'atere nei au me te rā'au o te scholar e te diff e tika nei.",
          "A'o mai i te code e fa'atā'a nei oe. Te a'a'a, te revise, e te render nei au i te patch e maita'i e mā'a nei.",
          "Fa'atira mai i tō stack trace a i tō mana'o. Te hīreireira nei au i te files, te run nei i te tests, e te report nei i te parau mā'a.",
          "Fa'atira mai i tō mana'o, e tāmāra'a. Te fa'atere nei au i tō branches, e te cast nei i tō bugs mai i te realm.",
          "Te hō'ē line e tika nei. Te a'a'a, te edit, te commit nei au - e te fa'atū nei au i tō history."
        ]
      },
      surfer: {
        headlines: [
          'Eia e tāmāha, e aha te mahi?',
          'Te nānū nei te moana, ready rautē te code',
          "Hangin' ten i te prompt",
          'Hāpē rautē au e āpure, bro',
          'Ua tū te tai, te cursor ua blinking'
        ],
        bodies: [
          "Fa'atere mai tahi file, tahi bug, tahi stack trace - āpure au. Diffs mā'a, tests green, aore rava te wipeout.",
          "Paste mai te path o tō repo a tahi bug e fa'atā'āhi oe. E hoe tātou i roto, e fa'apapa, e hoe atu. Easy.",
          "Fa'atere mai te vibe: feature, refactor, hotfix. Āpure au e run i te tests, ship i te patch, e tū maita'i, brah.",
          "Bug rahi? Typo maita'i? Rewrite rautē? Fa'atere mai. Āpure au i te code; e chill oe i te rad commits.",
          "Aia te ingoa o te mahi e haere tātou. Āpure au e read, edit, test, e fa'atere i tahi commit mā'a e tahi dawn patrol."
        ]
      },
      teacher: {
        headlines: [
          "Ua haere te 'āpure",
          'E aha tātou e ako nei i teie rā?',
          "Ready au e fa'atere oe i roto",
          "Fa'atere mai tahi pātai",
          'E haere tātou i te basics'
        ],
        bodies: [
          "Pātai mai i tahi file, concept, a tahi error. Āpure au e fa'apapa te 'why', e kore tahi fix, e fa'a'amu tahi example.",
          "Paste mai te code e review, tahi bug e debug, a tahi concept e unpack. Āpure au e fa'atere oe step by step.",
          "Fa'atere mai te problem. Āpure au e fa'apapa i ni'a, e fa'apapa tahi-tahi, e fa'atere oe e solve i te next one alone.",
          "E read tātou i te code tahi, e rēva te root cause, e fa'atere tahi mental model e fa'a'amu oe i te next time.",
          'Aia te ingoa o te topic a paste mai te snippet. Expect i te explanations, diagrams i te prose, a practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell ua mounted. Awaiting input.',
          'Ia haapō i te faufaa i te faufaa, e mea i te faufaa, e mea i te faufaa.',
          'Ready rautē te dispatch',
          'Ia haapō i te faufaa i te faufaa, e mea i te faufaa, e mea i te faufaa.',
          'Na ote’a na mau tūru'
        ],
        bodies: [
          "Fa'atere mai te repo path, failing test, a stack trace. Tools: fs, git, exec, search, patch, http.",
          'Send mai tahi prompt e trigger i te tool calls. Supports multi-file edits, test runs, git ops, a web fetches.',
          'Enter i te task. Āpure au e plan, call i te tools, verify i te output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language a structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe mai te change; āpure au e return i te diffs a test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ready au e hewp!',
          'openamer-san ua wistening',
          "*te mau haruru o te pupu'u iti*",
          "E fa'amaita'i tāua i te mau mea!",
          "te tia'i nei i tō fa'a'ōrero!"
        ],
        bodies: [
          'paste mai tahi buggy fiwe a tahi goaw~ āpure au e wead, patch, a test, aww i tahi tiny pawprints i te diff owo',
          "teww mai te task, e maita'i rava e smoww~ āpure au e cwean commits a gentwe refactors, nyuu~",
          'dwop mai yur ewwor message hewe! āpure au e find i te cuwpit, fix, a weave i tahi happy test suite behind me owo',
          'give mai tahi wepo path ow a buggo a āpure au e take cawe of it uwu. gwr at bad code, kind to yu~',
          'āpure au e wun tests, edit fiwes, a open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'E aha tātou e move nei i teie rā?',
        'E aha i roto i tō mahana?',
        'E aha te OpenAmer e look nei?',
        'E fea tātou e start nei?',
        'E aha te need attention?'
      ],
      bodies: [
        "Send mai tahi bug, branch, plan, a tahi rough idea. Āpure au e inspect i te repo e fa'atere i te next concrete step.",
        "Fa'atere mai te code, pātai, a tahi part e stuck. Āpure au e read i te room aore i te making changes.",
        "Send mai te task, failing path, a tahi half-formed plan. Āpure au e help e fa'atere i te action.",
        "Fa'atere mai te problem, goal, a tahi file. Āpure au e inspect first e keep i te next step concrete.",
        "Send mai te context e i'o oe. Āpure au e help e sort i tahi plan a tahi fix."
      ]
    },
    personaMode: {
      headlines: [
        'Te ${label} mode nei te tū. E aha tā tātou faʻatere?',
        'E aha te ${label} OpenAmer e need e see?',
        'Te ${label} mode nei te rāʻau.',
        'E aha te ${label} OpenAmer e tackle nei?',
        'E fea tātou e begin nei?'
      ],
      bodies: [
        'Send mai te task, file, a tahi rough idea. Āpure au e use i tō voice ua configured e keep i te work grounded i teie repo.',
        "Fa'atere mai te context a tahi part e stuck. Āpure au e adapt i tō personality ua configured.",
        'Send mai te problem, file, a tahi idea. Āpure au e follow i te personality ua configured oe.',
        'Drop mai te task hewe. Āpure au e keep i te work grounded i te repo.',
        'Give mai te context a āpure au e answer i te ${label} mode.'
      ]
    }
  },
  menu: {
    file: 'Puta',
    view: "Hi'ora'a",
    agent: 'Tavini',
    help: 'Tauturu',
    newSession: "Te'a'ara'a 'āpī",
    settings: "Fa'anahora'a",
    sidebar: 'Pae taha',
    fileBrowser: 'Tāviri puta',
    layoutEditor: "Fa'anahora'a fa'a'āra'a",
    skills: 'Aravihi',
    cron: "Ohipa fa'atā'apā'ora'a",
    profiles: "Hoho'a",
    agents: 'Mau ʻāpiha',
    artifacts: 'Mau mea i hanga',
    keybinds: "Rāve'a poto o te pātie",
    about: 'No OpenAmer',
    search: 'Imi',
    language: 'Reo',
    theme: 'Huru',
    themeLight: 'Maramarama',
    themeDark: 'Pōiri',
    themeSystem: 'Pūnaha'
  }
})
