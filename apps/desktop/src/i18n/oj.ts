import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// oj — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const oj = defineLocale({
  keybinds: {
    actions: {
      'composer.help': 'Wewiib wiidookawin',
      'composer.history': "Aanji' popover / gaa-gii-izhichigeng",
      'composer.cancel': "Gibaakwa'odan popover · booni' apii-izhichigeng",
      'keybinds.openPanel': "Baakoda'an wewiib-izhiwinan keyboard",
      'nav.commandPalette': "Baakoda'an command palette",
      'nav.commandCenter': "Baakoda'an command center",
      'nav.settings': "Baakoda'an izhichigewinan",
      'nav.profiles': "Baakoda'an izhiwebiziwinan",
      'nav.skills': "Baakoda'an gikendaasowinan",
      'nav.messaging': "Baakoda'an ikidowinan",
      'nav.artifacts': "Baakoda'an artifacts",
      'nav.cron': "Baakoda'an cron jobs",
      'nav.agents': "Baakoda'an agents",
      'session.new': 'Oshki wiindamaagewin',
      'session.newTab': 'Oshki wiindamaagewin baakwaagan',
      'session.newWindow': 'Oshki waasechigan',
      'session.next': 'Niigaan wiindamaagewin',
      'session.prev': 'Giiwedan wiindamaagewin',
      'session.slot.1': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 1",
      'session.slot.2': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 2",
      'session.slot.3': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 3",
      'session.slot.4': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 4",
      'session.slot.5': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 5",
      'session.slot.6': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 6",
      'session.slot.7': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 7",
      'session.slot.8': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 8",
      'session.slot.9': "Aanji' iwidi wiindamaagewin gaa-boonaagoshkang 9",
      'session.focusSearch': 'Nandodan wiindamaagewinan',
      'session.togglePin': "Ganawendan / booni' wiindamaagewin noongom",
      'workspace.newWorktree': 'Oshki worktree',
      'composer.focus': "Aabida' giin ozhibii'igewin",
      'composer.modelPicker': "Baakoda'an model picker",
      'composer.voice': "Maajii / booni' voice ikidowinan",
      'view.toggleSidebar': 'Aanji-izhitoon ashkwaachigan wiindamaagewinan',
      'view.toggleRightSidebar': "Aanji-izhitoon mazina'igan browser",
      'view.toggleReview': 'Aanji-izhitoon review pane',
      'view.showFiles': "Waabandan mazina'igan browser",
      'view.showTerminal': 'Aanji-izhitoon terminal',
      'view.newTerminal': 'Oshki terminal',
      'view.nextTerminal': 'Niigaan terminal',
      'view.prevTerminal': 'Giiwedan terminal',
      'view.closeTerminal': "Gibaakwa' terminal",
      'view.terminalSelection': "Nagadawin terminal selection iwidi ozhibii'igewin",
      'view.closeTab': "Gibaakwa' baakwaagan",
      'view.reopenTab': "Baakoda'an baakwaagan gaa-gibaakwa'igaadeg",
      'view.flipPanes': 'Aanji-izhitoons ashkwaachiganan',
      'appearance.toggleMode': 'Aanji-izhitoon waaseyaa / dibikad',
      'profile.default': "Aanji' iwidi default izhiwebiziwin",
      'profile.switch.1': "Aanji' iwidi izhiwebiziwin 1",
      'profile.switch.2': "Aanji' iwidi izhiwebiziwin 2",
      'profile.switch.3': "Aanji' iwidi izhiwebiziwin 3",
      'profile.switch.4': "Aanji' iwidi izhiwebiziwin 4",
      'profile.switch.5': "Aanji' iwidi izhiwebiziwin 5",
      'profile.switch.6': "Aanji' iwidi izhiwebiziwin 6",
      'profile.switch.7': "Aanji' iwidi izhiwebiziwin 7",
      'profile.switch.8': "Aanji' iwidi izhiwebiziwin 8",
      'profile.switch.9': "Aanji' iwidi izhiwebiziwin 9",
      'profile.switch.10': "Aanji' iwidi izhiwebiziwin 10",
      'profile.switch.11': "Aanji' iwidi izhiwebiziwin 11",
      'profile.switch.12': "Aanji' iwidi izhiwebiziwin 12",
      'profile.switch.13': "Aanji' iwidi izhiwebiziwin 13",
      'profile.switch.14': "Aanji' iwidi izhiwebiziwin 14",
      'profile.switch.15': "Aanji' iwidi izhiwebiziwin 15",
      'profile.switch.16': "Aanji' iwidi izhiwebiziwin 16",
      'profile.switch.17': "Aanji' iwidi izhiwebiziwin 17",
      'profile.switch.18': "Aanji' iwidi izhiwebiziwin 18",
      'profile.next': 'Niigaan izhiwebiziwin',
      'profile.prev': 'Giiwedan izhiwebiziwin',
      'profile.toggleAll': "Aanji-izhitoon waabanda'iwin gakina izhiwebiziwinan",
      'profile.create': 'Ozhitoon izhiwebiziwin',
      'composer.send': 'Nagadawin ikidowin',
      'composer.newline': "Aabida' oshki line",
      'composer.steer': "Aanji' turn gaa-maajii-izhichigeng",
      'composer.queue': "Aabida' ikidowin iwidi queue",
      'composer.sendQueued': 'Nagadawin niigaan turn queue',
      'composer.mention': "Wiindan mazina'iganan, mazina'iganiiwinan, URLs",
      'composer.slash': "Slash command mazina'igan"
    },
    title: 'Wewiib-izhiwinan keyboard',
    subtitle: open => `Dazhimaage wewiib-izhiwin ji-aanji-aabida'ang · ${open} baakoda'an miinawaa onowe panel.`,
    search: 'Nandodan wewiib-izhiwinan…',
    rebind: "Aanji-aabida'",
    reset: 'Giiwedan iwidi default',
    resetAll: "Giiweda' gakina",
    pressKey: 'Dazhimaage bezhig key…',
    set: 'Izhitoon',
    conflictWith: label => `Miinawaa aabide iwidi “${label}”`,
    categories: {
      composer: "Ozhibii'igewin",
      profiles: 'Izhiwebiziwinan',
      session: 'Wiindamaagewin',
      navigation: 'Bimosewin',
      view: "Waabanda'iwin"
    }
  },
  language: {
    label: 'Inwewin',
    description: 'Ondodan inwewin gaa-izhiwebak desktop.',
    saving: "Mazina'igaade inwewin…",
    saveError: 'Gaawiin gii-minozhiwebisiinoon inwewin',
    switchTo: "Aanji'in inwewin",
    searchPlaceholder: 'Nandodan inwewinan…',
    noResults: 'Gaawiin gii-mikwasiinoon inwewinan'
  },
  settings: {
    closeSettings: "Gibaakwa'odan izhichigewinan",
    exportConfig: 'Giiwejitoon izhichigewin',
    importConfig: 'Biindigetoon izhichigewin',
    resetToDefaults: 'Aanjitoon gaa-niigaanizhing',
    resetConfirm: 'Aanjitoon gakina izhichigewinan gaa-niigaanizhing OpenAmer?',
    exportFailed: 'Giiwanisiinoon giiwejitoon',
    resetFailed: 'Giiwanisiinoon aanjitoon',
    nav: {
      providers: 'Ganawendangig',
      providerAccounts: 'Akawaanag',
      providerApiKeys: 'API gizhiibinan',
      providerCustomEndpoints: 'Ganandawendan ishkwaa-izhaawinan',
      gateway: 'Bimosediiwin',
      apiKeys: 'Doodaaganan miinawaa Gizhiibinan',
      keybinds: 'Mazinaakizigan gabaadiziwinan',
      keysTools: 'Doodaaganan',
      keysSettings: 'Izhichigewinan',
      archivedChats: 'Gaa-ganawendang Giigidowinan',
      about: 'Gaa-izhiwebak',
      billing: "Mazina'igewin",
      notifications: 'Gikendamaagewinan',
      plugins: "Bii'igewinan",
      mcp: 'ᒪᒃᐱ',
      groups: {
        chat: 'ᐄᐣᑇ ᐄᐣᑇ',
        connect: 'ᐊᐣᑇ ᐄᐣᑇ',
        behavior: 'ᐊᐣᑇ',
        surface: 'ᐃᐣᑇ',
        system: 'ᐄᐣᑇ'
      },
      appearanceViews: {
        display: 'ᐃᐣᑇ',
        language: 'ᐊᐣᑇ',
        pet: 'ᐊᐣᑇ',
        theme: 'ᐃᐣᑇ'
      },
      modelViews: {
        main: 'ᐊᐣᑇ',
        fallback: 'ᐃᐣᑇ',
        auxiliary: 'ᐃᐣᑇ',
        subagents: 'ᐊᐣᑇ',
        moa: 'ᐊᐣᑇ'
      }
    },
    plugins: {
      title: "Desktop bii'igewinan",
      blurb:
        "UI bii'igewinan biindigetoonong o'ow app — gii-adaawang gii-ozhichigeng, gaye gii-biindanookii desktop-plugins masinaakoning (geyaabi gaa-ozhitood OpenAmer). Boonitooyan bii'igewin, gii-boonitoong apii, miinawaa gii-izhiwebad gii-aanjibii'igeng.",
      openFolder: "Bagidone bii'igewinan masinaakoning",
      rescan: 'Ganawaabidan minawaa',
      reveal: 'Waabandan mazinaakizon-ganawendang',
      enable: 'Noojitoon',
      disable: 'Boonitoon',
      failed: 'Giiwanisiinoon',
      empty: 'Gaawiin ge-go mazinaabikiwebinigan-biidaasigewinan ayaasinoon.',
      kinds: {
        bundled: 'gii-ayaamagad',
        disk: 'diskong',
        runtime: 'epiichi-ayaamagak'
      },
      count: n => `${n} aabide`,
      manage: 'Agent plugin-animigiiyag waabamigewin'
    },
    notifications: {
      title: 'Wiindamawinan',
      intro:
        'Mazinaabikiwebinigan-wiindamawinan, maagizhaa go biindig-ayaamagadon wiindamawinan. Ayaamagadon mazinaabikiwebiniganing — awiiya mazinaabikiwebinigan gii-ayaamagadon besho izhichigewinan.',
      enableAll: 'Aayaamagadoon wiindamawinan',
      enableAllDesc: "Gichi-onaabidawin. Aabida'adoon onowe ji-bizaanide'adoon ago wiindamawinan.",
      focusedHint: "Gikina'amagadoon eta go epiichi-ayaamagak OpenAmer mazinaabikiwebiniganing.",
      kinds: {
        approval: {
          label: 'Miinendamowin ayaamagad',
          description: 'Ikidowin datibingotam ji-miinandaman gemaa ji-mazhiendaman.'
        },
        input: {
          label: 'Biindigewin ayaamagad',
          description: 'OpenAmer gii-gagwedwi gemaa baakinigewin gemaa gaawiin-waawiindamagwak ayaamagad.'
        },
        turnDone: {
          label: "Aazhawa'iwewin gii-ayaamagad",
          description: "Gii-gikina'amagad epiichi-ayaamagak OpenAmer mazinaabikiwebiniganing."
        },
        turnError: {
          label: 'Gii-mazhi-ayaamagad',
          description: "Gii-gikina'amagad gii-mazhi-ayaamagak."
        },
        backgroundDone: {
          label: "Mazinaabikiwebiniganing gizichigan gii-gikina'amagad",
          description: "Mazinaabikiwebiniganing terminal ikidowin gii-gikina'amagad."
        },
        credits: {
          label: 'Mamionowewin-maamakaadendaagwad',
          description: "Mamionowewin biindigewin gii-aabida'agad gemaa gii-ayaanim."
        }
      },
      test: "Azhitow gikinoo'amagak wiindamawin",
      testTitle: 'OpenAmer',
      testBody: 'Wiindamawinan aayaamagadon.',
      testSent:
        "Gii-azhitow gikinoo'amagak. Gaawiin gegoo naagozi, gikendan OS wiindamawin miinendamowinan miinawaa Focus/Do Not Disturb.",
      testUnsupported: 'Onowe mazinaabikiwebinigan gaawiin miinwendanziin wiindamawinan.',
      completionSoundTitle: "Gikina'amagak Nibaajimowin",
      completionSoundDesc:
        "Nibaajimong epiichi-gikina'amagak naadamaage onaabidawin. Aabidaw gii-ayaamagadon ji-naagadoon odena.",
      completionSoundPreview: 'Naagadoon'
    },
    sections: {
      model: "Gikinoo'amaagewin",
      chat: 'Gaagiigidowin',
      appearance: 'Naagoziwin',
      workspace: 'Gizichigewin',
      safety: 'Ganawendamowin',
      memory: 'Mikwendamowin & Ayaamagak',
      voice: 'Inwewin',
      advanced: 'Gikendaasowin'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop ezhi-ayaamagak',
      config: 'Nanda-gikendan izhichigewinan...',
      gateway: 'Gateway biindigewin...',
      keys: 'Nandodan API keys…',
      mcp: 'Nandodan MCP servers…',
      sessions: 'Nandodan wiindamaagewinan gaa-ganawendamang…'
    },
    providers: {
      disconnectInTerminal: 'Booni-izhise (terminaling gii-ozhitoon gaa-naazikang command)',
      removedTitle: "Gii-izhiseg ozhibii'igan",
      noProviderKeys: 'Gaawiin ganawenjiged API ishkwandamowinan atewinoon.',
      searchKeys: 'Nandawenjigedan ganawenjiged…',
      noKeysMatch: 'Gaawiin ganawenjiged gaa-izhi-nandawenjigeyan.',
      localEndpoint: {
        title: 'Dazhiikang / gaa-ozhitooyan endpoint',
        description: 'Izhinikazo OpenAmer iwidi OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Maajii-ayaamagad ganawenjiged...',
      connectAccount: "Mamawizhi' bezhig account",
      haveApiKey: 'Aabide API key iwidi giin?',
      intro:
        "Mazinaakize miinawaa subscription — gaawiin API key ji-ozhibii'ang. OpenAmer izhichige browser mazinaakizigewin iwidi giin, omaa iwidi app.",
      connected: "Gii-mamawizhi'igaade",
      collapse: "Aabaakoda'",
      connectAnother: "Mamawizhi' agoding ozhitood",
      otherProviders: 'Agoding ozhitoodag',
      disconnect: "Booni' connection",
      removeConfirm: provider => `Mamoona' ${provider}?`,
      removeExternalGeneric: provider => `${provider} ganawendam wiin CLI — mamoona' iwidi.`,
      removeKeyManaged: provider => `${provider} gii-izhichigaade iwidi API key. Mamoona' iwidi API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Booni' connection ${provider}? Onowe izhichige “${command}” iwidi terminal ji-bakina'ang mazinaakizigan.`,
      removeTerminalRunning: provider => `Izhichige ${provider} disconnect iwidi terminal…`,
      removedMessage: provider => `Gii-mamoona'igaade ${provider}.`,
      failedRemove: provider => `Gaawiin gii-mamoonaadesinoon ${provider}`
    },
    sessions: {
      loading: 'Maajii-ayaamagad gaa-ganawenjigaadeg sessions…',
      archivedTitle: 'Gaa-ganawenjigaadeg izhichigewinan',
      emptyArchivedTitle: 'Gaawiin gegoo gaa-ganawenjigaadeg',
      emptyArchivedDesc: 'Ganawenjige chat gii-gaachinaagwad omaa.',
      unarchive: 'Booni-ganawenjige',
      deletePermanently: 'Piichinaagwad apane',
      restored: 'Gii-azhegiiwedin',
      autoArchiveTitle: 'Aanji-ganawenjige stale chats',
      autoArchiveDesc:
        'Aanji-ganawenjige chats gaa-pi-izhi-ayaamagad. Pinned chats gaawiin apane da-ganawenjigaadesinoon, gaawiin gegoo da-piichinaagwasinoon — gaa-ganawenjigaadeg chats omaa da-izhaawag.',
      autoArchiveDaysLabel: 'Ganawenjige pii',
      autoArchiveDaysUnit: 'gizhigoon gaa-izhichigesiin',
      autoArchiveFailed: 'Gaawiin gii-izhi-ozhitoon aanji-ganawenjige',
      defaultDirTitle: 'Gaa-izhi-ayaamagad project directory',
      defaultDirDesc:
        'Gii-ozhitooyan sessions maajii-ayaawag omaa folder, giishpin gaawiin awiye gaa-ozhitooyan. Booni-izhise gii-izhi-ayaamagad gii-ozhitooyan home directory.',
      change: 'Aanji',
      choose: 'Nandawenjige',
      clear: 'Boonito',
      notSet: 'Gaawiin gii-ozhitoosiin',
      failedLoad: 'Gaawiin gii-izhi-ozhitoon gaa-ganawenjigaadeg sessions',
      unarchiveFailed: 'Booni-ganawenjige gii-izhise',
      deleteFailed: 'Piichinaagwad gii-izhise',
      updateDirFailed: 'Gaawiin gii-izhi-ozhitoon gaa-izhi-ayaamagad directory',
      clearDirFailed: 'Gaawiin gii-izhi-ozhitoon boonito gaa-izhi-ayaamagad directory',
      archivedIntro:
        'Archived chats kagaanoon iwidi ashkwaachigan, miinawaa ganawendan gakina ikidowinan. Ctrl/Cmd-dazhimaage chat iwidi ashkwaachigan ji-archived.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'} ikidowinan`,
      deleteConfirm: title => `Gaasiinan gakina apii “${title}”? Gaawiin da-giiwedanzii.`,
      defaultDirUpdated:
        'Gii-oshki-izhichigaade default project directory — maajii-izhitoon oshki chat (Ctrl/Cmd+N) ji-aabichigaadeg',
      defaultsTo: label => `Default ${label}.`
    },
    toolsets: {
      loadingConfig: 'Maajii-ayaamagad configuration',
      savedTitle: 'Gii-ganawenjigaade credential',
      removedTitle: 'Gii-piichinaagwad credential',
      set: 'Izhitooyan',
      notSet: 'Gaawiin gii-ozhitoosiin',
      selectedTitle: 'Gii-nandawenjigaade provider',
      failedLoad: 'Tool configuration gii-izhise',
      savedMessage: key => `Gii-oshki-izhichigaade ${key}.`,
      removedMessage: key => `Gii-mamoona'igaade ${key}.`,
      failedSave: key => `Gaawiin gii-ganawendamasinoon ${key}`,
      failedRemove: key => `Gaawiin gii-mamoonaadesinoon ${key}`,
      failedReveal: key => `Gaawiin gii-waabanda'igaadesinoon ${key}`,
      removeConfirm: key => `Mamoona' ${key} iwidi .env?`,
      selectedMessage: provider => `Aabide ${provider} noongom.`,
      failedSelect: provider => `Gaawiin gii-onadamasinoon ${provider}`,
      noProviderOptions:
        "Gaawiin provider options iwidi onowe toolset — aabida', miinawaa da-izhichige miinawaa giin setup.",
      noProviders: 'Gaawiin providers aabidesinoon iwidi onowe toolset noongom.',
      ready: 'Biijigaade',
      needsSignIn: 'Aabide mazinaakizigewin',
      needsSetup: 'Aabide setup',
      openamerIncluded:
        'Aabide miinawaa OpenAmer subscription — mazinaakize iwidi OpenAmer Portal ji-maajii-izhichigeng.',
      openamerAuthNeededTitle: 'Mazinaakize iwidi OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `Gii-ganawendam ${provider}, miinawaa da-gaawiin maajii-izhichigesinoon apii mazinaakizeg iwidi OpenAmer Portal.`,
      openamerAuthSignIn: 'Mazinaakize',
      openamerAuthDoneTitle: "Gii-mamawizhi'igaade OpenAmer Portal",
      openamerAuthDoneMessage: 'Aabide giin subscription backends noongom.',
      openamerAuthFailed: 'Gaawiin gii-ishkwaasinoon OpenAmer Portal mazinaakizigewin',
      noApiKeyRequired: 'Gaawiin API key aabidesinoon.',
      postSetupHint: step =>
        `Aabide onowe backend bezhig install (${step}). Izhichige iwidi onowe machine — daa-niibowa apii.`,
      postSetupInstalledHint: "Gii-aabida'igaade. Aanji-izhichige setup eta apii wanichigeng.",
      postSetupRun: 'Izhichige setup',
      postSetupRerun: 'Aanji-izhichige setup',
      postSetupInstalled: "Gii-aabida'igaade",
      postSetupRunning: "Aabida'ang…",
      postSetupStarting: 'Maajii-izhichigaade…',
      postSetupCompleteTitle: 'Gii-ishkwaa setup',
      postSetupCompleteMessage: step => `Gii-aabida'igaade ${step}.`,
      postSetupErrorTitle: 'Gii-ishkwaa setup miinawaa wanichigewinan',
      postSetupErrorMessage: step => `Nandodan ${step} log.`,
      postSetupFailed: step => `Gaawiin gii-izhichigesinoon ${step} setup`,
      webSearchActive: backend => `Nandodan: ${backend}`,
      webExtractActive: backend => `Mamoona': ${backend}`,
      webCapabilityUnset: 'gaawiin gii-aabidaadesinoon',
      webUseForSearch: "Aabida' iwidi nandodamang",
      webUseForExtract: "Aabida' iwidi mamoona'ang",
      webUsedForSearch: 'Nandodan backend',
      webUsedForExtract: "Mamoona' backend",
      webCapabilitySelectedMessage: (provider, capability) =>
        `Aabide ${provider} ganawendan web ${capability} noongom.`,
      failedSelectCapability: provider => `Gaawiin gii-izhitoonsinoon ${provider}`,
      loadingModels: 'Bidoode model catalog...',
      modelSectionTitle: "Gikinoo'amaagewin",
      modelCount: count => `${count}${count === 1 ? '' : 's'} gikinoo'amaagewinan`,
      modelInUse: 'Aabajichigaade',
      modelDefault: 'gaa-aabidesig',
      modelInactiveHint: "Onadin onowe backend iwidi ji-aanji-izhitoojin wiin gikinoo'amaagewin.",
      modelSelectedTitle: "Gii-onadamaage gikinoo'amaagewin",
      modelSelectedMessage: model => `${model} aabichigaade iwidi oshki wiindamaagewinan.`,
      failedSelectModel: model => `Gaawiin gii-onadamasinoon ${model}`,
      terminalBackend: {
        sectionTitle: 'Izhichigewin backend',
        loading: 'Nandodan execution backends…',
        failedLoad: 'Gaawiin gii-bidoodesinoon terminal backends',
        ready: 'Biijigaade',
        needsSetup: 'Aabide setup',
        unavailable: 'Gaawiin aabidesinoon',
        inUse: 'Aabajichigaade',
        selectedTitle: 'Gii-onadamaage backend',
        selectedMessage: backend =>
          `Terminal commands izhichige iwidi ${backend} noongom. Aabichigaade iwidi oshki wiindamaagewinan.`,
        failedSelect: backend => `Gaawiin gii-onadamasinoon ${backend}`,
        needsSetupHint: 'Daa-onadin onowe backend noongom — commands da-wanichige apii ishkwaag setup.'
      }
    },
    modeOptions: {
      light: {
        label: 'Waaseyaa',
        description: 'Waaseyaa desktop surfaces'
      },
      dark: {
        label: 'Dibikad',
        description: 'Dibikad workspace'
      },
      system: {
        label: 'ᐄᐣᑇ',
        description: 'Naazikaw OS appearance'
      }
    },
    appearance: {
      title: 'Izhinaagowin',
      intro:
        "Onowe desktop eta waabanda'iwinan. Mode izhiwebak waaseyaa; theme izhiwebak accent palette miinawaa chat surface styling.",
      colorMode: 'Mode waaseyaa',
      colorModeDesc: "Onadin bezhig mode gaa-aabidesig, odoon booni' OpenAmer ji-naazikawang system setting.",
      toolViewTitle: "Waabanda'iwin tool call",
      toolViewDesc: 'Product kagaanoon raw tool payloads; Technical waabandan gakina input/output.',
      uiScaleTitle: 'UI minik',
      uiScaleDesc: (percent: number) =>
        `Aanji-izhitoons mazina'igan miinawaa controls iwidi gakina app. Cmd/Ctrl miinawaa +, - miinawaa 0 daa-izhichige. Noongom: ${percent}%.`,
      translucencyTitle: 'Waasechigan translucency',
      translucencyDesc: 'Waabandan giin desktop iwidi waasechigan. macOS miinawaa Windows eta.',
      backdropTitle: 'Chat backdrop',
      backdropDesc: "Aw statue mazinaabii'igan gaa-aabideg iwidi wiindamaagewin.",
      embedsTitle: 'Inline embeds',
      embedsDesc:
        "Rich previews bi-dagoshing iwidi third-party sites (YouTube, X, …). Ask waabandan placeholder apii aabida'ang bezhig; Always bidoode gakina; Off ganawendan plain links.",
      embedsAsk: 'Gagwedwe',
      embedsAlways: 'Gakina apii',
      embedsOff: 'Aabidesinoon',
      embedsReset: (count: number) => `Giiweda' ${count} aabide ${count === 1 ? 'service' : 'services'}`,
      product: 'Ganawaabiiwin',
      productDesc: 'Tool izhichigewin ji-anishinaabewiyang, miinawaa wewiib gikendaasowinan.',
      technical: 'Aanike-gikendan',
      technicalDesc: "Aabida' raw tool args/results miinawaa low-level gikendaasowinan.",
      themeTitle: 'Izhinaagowin waaseyaa',
      themeDesc: 'Desktop palettes eta. Aabideg mode aabichigaade iwidi.',
      themeProfileNote: profile =>
        `Ganawendam iwidi ${profile} izhiwebiziwin — bezhig izhiwebiziwin ganawendan wiin theme.`,
      installTitle: "Aabida' iwidi VS Code",
      installDesc:
        "Aabida' Marketplace extension id (dracula-theme.theme-dracula) ji-aanjitooyin color theme iwidi desktop palette.",
      installPlaceholder: 'ᐱᐱᐣᐣᐣᐣᐣᐣ',
      installButton: "Aabida'",
      installing: "Aabida'ang…",
      installError: 'Gaawiin gii-aabidaadesinoon iwidi theme.',
      installed: name => `Gii-aabida'igaade “${name}”.`,
      removeTheme: "Mamoona' theme",
      importedBadge: 'Gii-bi-dagoshing',
      pet: {
        title: 'Bwaan',
        intro:
          "Aabida' animated petdex mascot gaa-bimibideg iwidi app, miinawaa aanji-izhichige apii OpenAmer izhichiged — bimose apii tools izhichigeng, minwendam apii minozhiwebak, ganoonidi apii wanichigeng.",
        restartHint:
          "Bwaanan aabide wewiib maajii-izhichigewin — gii-maajii-izhichige app apii gaa-aabidesig onowe izhichigewin. Booni' miinawaa baakoda'an OpenAmer, miinawaa bi-giiwedan omaa.",
        on: 'Aabide',
        off: 'Aabidesinoon',
        scaleTitle: 'Minik',
        scaleDesc: 'Aanji-izhitoons minik mascot gaa-bimibideg. Izhichigaade gakina iwidi wewiib.',
        roamTitle: 'Bimose',
        roamDesc: "Booni' bwaan ji-bimosed iwidi waasechigan apii aabidesig izhichigewin.",
        chooseTitle: 'Onadin bezhig bwaan',
        chooseDesc: "Onadaman bezhig, da-aabida'igaade (apii aabidesig), miinawaa da-aabide.",
        searchPlaceholder: 'Nandodan bwaanan…',
        unreachable:
          "Gaawiin gii-mikwasiinoon petdex gallery. Nandodan giin connection, miinawaa baakoda'an onowe mazina'igan miinawaa.",
        noMatch: query => `Gaawiin bwaan gaa-naaskawaadizisig “${query}”.`,
        installedTag: "gii-aabida'igaade",
        generatedTag: 'Gii-ozhichigaade',
        countCapped: (cap, total) => `Waabanda'iwin ${cap} iwidi ${total} — ozhibii'an ji-besho-izhiwebak.`,
        count: n => `${n}${n === 1 ? '' : 's'} bwaanan.`,
        uninstall: name => `Mamoona' ${name}`,
        delete: name => `Gaasiinan ${name}`,
        deleteTitle: name => `Gaasiinan ${name}?`,
        deleteBody: "Gaasiinang bwaan gakina apii — gaawiin da-aabida'igaadesinoon miinawaa.",
        deleteConfirm: 'Gaasiinan',
        rename: name => `Aanji-izhinikaazan ${name}`,
        renameTitle: 'Aanji-izhinikaazan bwaan',
        renamePlaceholder: 'Izhinikaazan giin bwaan',
        renameSave: 'Ganawendan',
        exportPet: name => `Mamoona' ${name} iwidi agoding`,
        adoptFailed: slug => `Gaawiin gii-aabidaadesinoon ${slug}`,
        uninstallFailed: slug => `Gaawiin gii-mamoonaadesinoon ${slug}`,
        renameFailed: slug => `Gaawiin gii-aanji-izhinikaazansinoon ${slug}`,
        exportFailed: slug => `Gaawiin gii-mamoonaadesinoon ${slug} iwidi agoding`,
        noneAvailable: "Gaawiin bwaan aabidesinoon noongom ji-aabida'ang.",
        turnOnFailed: 'Gaawiin gii-aabidaadesinoon bwaan.',
        turnOffFailed: "Gaawiin gii-booni'igaadesinoon bwaan."
      },
      themeDescriptions: {
        cyberpunk: "Neon giizis zaaga'igan miigwanon — matrix terminal",
        ember: 'Gichi-miswaabi ishkwaandeg — forge vibes',
        midnight: 'Gichi-oziibi-miigwanon — cool accents',
        mono: 'Gichi-waabishk — minimal and focused',
        openamer: 'Glass neutrals OpenAmer miigwanon',
        'openamer-2026': 'Neutral greys, near-black actions, pill composer — 2026 standard',
        slate: 'Cool slate blue — developer theme',
        'openamer-2027':
          "Bii'ibii'igaade mazinaakizigan, makadewaa, bezhig ozhaawashko-waabanda'iwewin — 2027 inaakonigewin"
      },
      themeSearchPlaceholder: 'Baabaa-izhi-wiidookaa-aan…',
      themeMarketplaceTag: 'VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ᐄᐣᐣᐣᐣᐣᐣ',
      version: value => `ᐄᐣᐣᐣᐣᐣᐣ ${value}`,
      versionUnavailable: 'Gaawiin aabidesinoon version',
      updates: 'Oshkitoonsowinan',
      checkNow: 'Nandodan noongom',
      checking: 'Nandodan…',
      seeWhatsNew: 'Waabandan oshki gegoo',
      updateNow: 'Oshki-izhitoon noongom',
      releaseNotes: "Mazina'iganan oshkitoonsowin",
      onLatest: 'Giin aabide iwidi oshki version.',
      installing: "Aabide oshkitoonsowin aabida'ang noongom.",
      cantUpdate: 'Gaawiin daa-oshki-izhitoonzii onowe build iwidi app.',
      cantReach: 'Gaawiin gii-mikwasiinoon update server.',
      tapCheck: 'Dazhimaage “Nandodan noongom” ji-nandodamang oshkitoonsowinan.',
      updateReady: count =>
        `Biijigaade oshki oshkitoonsowin (${count}${count === 1 ? '' : 's'} aanji-izhichigewinan aabide).`,
      lastChecked: age => `Gii-nandodamang ${age}`,
      justNowSuffix: ' · noongom eta',
      automaticUpdates: 'Oshkitoonsowinan wiin-izhichigeng',
      automaticUpdatesDesc:
        'OpenAmer nandodan oshkitoonsowinan iwidi background, miinawaa wiindamaw apii bezhig biijigaadeg.',
      branchCommit: (branch, commit) => `Izhichigaade Branch ${branch} · Commit ${commit}`,
      never: 'Gaawiin apii',
      justNow: 'Noongom eta',
      minAgo: count => `${count} min gaa-boonaagoshkang`,
      hoursAgo: count => `${count} diba'iganan gaa-boonaagoshkang`,
      daysAgo: count => `${count} giizhigoon gaa-boonaagoshkang`
    },
    config: {
      none: 'Gaawiin gegoo',
      noneParen: '(gaawiin gegoo)',
      builtinOnly: 'Gaa-aabideg eta',
      notSet: 'Gaawiin gii-aabidaadesinoon',
      commaSeparated: 'values gaa-aabideg commas',
      loading: 'Bidoode OpenAmer configuration...',
      emptyTitle: 'Gaawiin gegoo ji-izhitooyin',
      emptyDesc: 'Gaawiin izhichigewinan ji-aanji-izhitooyin iwidi onowe section.',
      failedLoad: 'Gaawiin gii-bidoodesinoon izhichigewinan',
      autosaveFailed: 'Gaawiin gii-ganawendamasinoon',
      imported: 'Gii-bi-dagoshing config',
      invalidJson: 'Gaawiin minozhiwebsii config JSON',
      keepAwakeTitle: 'Ganawendan computer ji-bwaabiid',
      keepAwakeDesc: "Booni' machine ji-nibaawe, ji-aanikeng apii niibowa odoon dibikad. Daa-dibikad waasechigan eta."
    },
    credentials: {
      pasteKey: "Aabida' key",
      pasteLabelKey: label => `Aabida' ${label} key`,
      optional: 'Gaawiin aabidesinoon',
      enterValueFirst: "Ozhibii'an bezhig value iwidi.",
      couldNotSave: 'Gaawiin gii-ganawendamasinoon mazinaakizigan.',
      remove: "Mamoona'",
      getKey: 'Nandodan bezhig key',
      saving: 'Ganawendaman'
    },
    envActions: {
      actionsFor: label => `Izhichigewinan iwidi ${label}`,
      credentialActions: 'Izhichigewinan mazinaakizigan',
      manageInKeys: 'Ganawendan iwidi API Keys',
      docs: "Mazina'iganan",
      hideValue: 'Kagaanoon value',
      revealValue: 'Waabandan value',
      replace: "Aanji-aabida'",
      set: 'Izhitoon',
      clear: "Bakina'"
    },
    gateway: {
      loading: 'Bidoode izhichigewinan gateway...',
      unavailableTitle: 'Gaawiin aabidesinoon izhichigewinan gateway',
      unavailableDesc: 'Gaawiin waabandanzii desktop IPC bridge izhichigewinan gateway.',
      title: "Mamawizhi'ang gateway",
      envOverride: "env aabida'ang",
      intro:
        "OpenAmer Desktop maajii-izhichige wiin local gateway iwidi default. Aabida' remote gateway apii wii-aabajitooyin onowe app ji-ganawendang OpenAmer backend gaa-maajii-izhichiged iwidi agoding machine odoon iwidi trusted proxy. Onadin bezhig izhiwebiziwin iwidi below ji-aabida'ang wiin remote host.",
      appliesTo: 'Aabichigaade iwidi',
      allProfiles: 'Gakina izhiwebiziwinan',
      defaultConnection: 'Default connection iwidi gakina izhiwebiziwin gaa-aabidesig override.',
      profileConnection: profile =>
        `Connection aabichigaade eta apii “${profile}” aabideg. Onadin Aabida' default gateway ji-mamoona'ang override.`,
      envOverrideTitle: 'Environment variables ganawendan onowe desktop wiindamaagewin.',
      envOverrideDesc:
        "Mamoona' OPENAMER_DESKTOP_REMOTE_URL miinawaa OPENAMER_DESKTOP_REMOTE_TOKEN ji-aabajitooyin saved setting iwidi below.",
      modeTitle: 'Mode connection',
      localTitle: 'Omaa gateway',
      localDesc: 'Maajii-izhitoon private OpenAmer backend iwidi localhost. Onowe default miinawaa izhichige offline.',
      inheritTitle: "Aabida' default gateway",
      inheritDesc: "Mamoona' onowe izhiwebiziwin override, miinawaa aabida' default connection.",
      remoteTitle: 'Waasa gateway',
      remoteDesc: "Mamawizhi' onowe desktop shell iwidi remote OpenAmer backend.",
      remoteAuthHint:
        "Hosted gateways aabida' OAuth odoon username miinawaa password; self-hosted daa-aabida' session token.",
      cloudTitle: 'OpenAmer ᐄᐣᐣᐣᐣᐣᐣ',
      cloudDesc:
        "Mazinaakize bezhig apii iwidi OpenAmer Cloud, miinawaa onadin agents iwidi giin account — gaawiin URL ji-aabida'ang.",
      cloudSignInTitle: 'OpenAmer ᐄᐣᐣᐣᐣᐣᐣ',
      cloudSignIn: 'Mazinaakize iwidi OpenAmer Cloud',
      cloudSignedIn: 'Gii-mazinaakize iwidi OpenAmer Cloud',
      cloudNeedsSignIn: 'Mazinaakize iwidi OpenAmer Cloud ji-mikamang agents iwidi giin account.',
      cloudSignedInDesc: 'Gii-mazinaakize. Onadin bezhig agent iwidi below; wiindamaagewin aanji-izhichigaade wiin.',
      cloudAgentsTitle: 'Giin agents',
      cloudOrgPickerTitle: 'Onadin bezhig organization',
      cloudOrgSelect: 'Onadin',
      cloudOrgChange: "Aanji' org",
      cloudOrgRole: role => `Izhichigewin: ${role}`,
      cloudLoadingAgents: 'Bidoode giin agents…',
      cloudNoAgents: {
        before: 'Gaawiin agent gii-mikwasiinoon iwidi onowe account. Ozhitoon bezhig iwidi ',
        linkText: 'OpenAmer biindigewin',
        after: ', miinawaa aanji-izhichigaade.'
      },
      cloudRefresh: 'Aanji-izhichigaade',
      cloudConnect: "Mamawizhi'",
      cloudConnecting: "Mamawizhi'ang…",
      cloudDiscoverFailed: 'Gaawiin gii-bidoodesinoon giin OpenAmer Cloud agents',
      cloudConnectFailed: "Gaawiin gii-mamawizhi'sinoon iwidi agent",
      cloudSignInFailed: 'Gaawiin gii-izhichigesinoon OpenAmer Cloud mazinaakizigewin',
      cloudSignedOutTitle: 'Gii-giiwedan iwidi OpenAmer Cloud',
      cloudSignedOutMessage: "Gii-bakina'igaade OpenAmer Cloud wiindamaagewin.",
      cloudConnectedTitle: "Gii-mamawizhi'igaade",
      cloudConnectedPill: "Gii-mamawizhi'igaade",
      cloudConnectedTo: name => `Gii-mamawizhi'igaade ${name}.`,
      cloudAgentProvisioning: 'Izhitoon…',
      cloudStatusLabel: status => `Izhinaagowin: ${status}`,
      remoteUrlTitle: 'Waasa URL',
      remoteUrlDesc: 'Base URL iwidi remote dashboard backend. Path prefixes naaskawaadiziwag, /openamer.',
      probing: 'Nandodan izhi-mazinaakiziged onowe gateway…',
      probeError:
        "Gaawiin gii-mikwasiinoon onowe gateway apii noongom. Nandodan URL — auth method da-waabanda'igaade apii naaskawaadizid.",
      signedIn: 'Gii-mazinaakize',
      signIn: 'Mazinaakize',
      signOut: 'Giiwedan',
      signInWith: provider => `Mazinaakize ${provider}`,
      authTitle: 'Mazinaakizigewin',
      authSignedInPassword:
        "Onowe gateway aabida' username miinawaa password. Gii-mazinaakize; wiindamaagewin aanji-izhichigaade wiin.",
      authSignedInOauth: "Onowe gateway aabida' OAuth. Gii-mazinaakize; wiindamaagewin aanji-izhichigaade wiin.",
      authNeedsPassword:
        "Onowe gateway aabida' username miinawaa password. Mazinaakize ji-naaskawaadizid onowe desktop app.",
      authNeedsOauth: provider =>
        `Onowe gateway aabida' OAuth. Mazinaakize ${provider} ji-naaskawaadizid onowe desktop app.`,
      tokenTitle: 'Wiindamaagewin token',
      tokenDesc:
        "Dashboard session token aabichigaade iwidi REST miinawaa WebSocket. Booni' blank ji-ganawendamang saved token.",
      existingToken: value => `Token gaa-aabideg ${value}`,
      savedToken: 'gii-ganawendam',
      pasteSessionToken: "Aabida' session token",
      testRemote: 'Gegwejin remote',
      saveForRestart: 'Ganawendan iwidi niigaan maajii-izhichigewin',
      saveAndReconnect: "Ganawendan miinawaa mamawizhi'",
      diagnostics: 'Gikendamowinan',
      diagnosticsDesc:
        'Waabandan desktop.log iwidi giin file manager — wiidookaw apii gateway gaa-maajii-izhichigesig.',
      openLogs: "Baakoda'an log",
      incompleteTitle: 'Gaawiin gii-ishkwaasinoon remote gateway',
      incompleteSignIn: "Ozhibii'an remote URL miinawaa mazinaakize iwidi remote.",
      incompleteToken: "Ozhibii'an remote URL miinawaa session token iwidi remote.",
      incompleteSignInTest: "Ozhibii'an remote URL miinawaa mazinaakize iwidi gegwejiyang.",
      incompleteTokenTest: "Ozhibii'an remote URL miinawaa session token iwidi gegwejiyang.",
      enterUrlFirst: "Ozhibii'an remote URL iwidi.",
      restartingTitle: 'Aanji-maajii-izhichigaade gateway connection',
      savedTitle: 'Gii-ganawendam izhichigewinan gateway',
      restartingMessage: "OpenAmer Desktop da-mamawizhi' miinawaa aabida' saved settings — shell da-aabide.",
      savedMessage: 'Gii-ganawendam iwidi niigaan maajii-izhichigewin.',
      connectedTo: (baseUrl, version) => `Gii-mamawizhi'igaade ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote gateway gii-mikwasiinoon',
      signedOutTitle: 'Gii-giiwedan',
      signedOutMessage: "Gii-bakina'igaade remote gateway wiindamaagewin.",
      failedLoad: 'Gaawiin gii-bidoodesinoon izhichigewinan gateway',
      signInFailed: 'Gaawiin gii-izhichigesinoon mazinaakizigewin',
      signOutFailed: 'Gaawiin gii-izhichigesinoon giiwedang',
      testFailed: 'Gaawiin gii-minozhiwebsii remote gateway gegwejiwin',
      applyFailed: 'Gaawiin gii-aabidaadesinoon izhichigewinan gateway',
      saveFailed: 'Gaawiin gii-ganawendamasinoon izhichigewinan gateway',
      sshTitle: "Mamawizhi' iwidi SSH",
      sshDesc:
        'OpenAmer maajii-izhichigaade iwidi remote iwidi SSH, miinawaa tunneled iwidi onowe app — gaawiin gegoo ji-maajii-izhitoojin. Aabide key-based SSH access iwidi host.',
      sshTrustHint:
        "Host key gii-waabanda'igaade iwidi, gii-naaskawaadizid miinawaa gii-pinned; aanji-izhichigewin iwidi naago da-gaawiin naaskawaadizisinoon.",
      sshHostTitle: 'ᐄᐣᐣᐣᐣᐣᐣ',
      sshHostDesc: 'user@host, odoon Host alias iwidi ~/.ssh/config.',
      sshHostPick: 'Onadin bezhig host…',
      sshHostPickTitle: 'ᐄᐣᐣᐣᐣᐣᐣ',
      sshHostPickDesc: "Host alias iwidi ~/.ssh/config, odoon Custom ji-ozhibii'ang bezhig.",
      sshHostCustom: "Custom (ozhibii'an giin)…",
      sshUserTitle: 'Aabajitod',
      sshUserDesc: 'Blank = ~/.ssh/config odoon giin noongom aabajitod.',
      sshUserPlaceholder: 'iwidi ~/.ssh/config',
      sshPortTitle: 'ᐄᐣᐣᐣᐣᐣᐣ',
      sshPortDesc: 'Blank = 22 odoon ~/.ssh/config port.',
      sshKeyTitle: "Mazina'igan identity",
      sshKeyDesc: 'Izhiwin private key. Blank = ssh-agent odoon ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Izhiwin OpenAmer (gaawiin aabidesinoon)',
      sshOpenAmerPathDesc: 'Gakina izhiwin iwidi remote openamer binary. Blank = auto-detect.',
      sshOpenAmerPathPlaceholder: 'wiin-nandodan',
      sshTestConnection: 'Gegwejin SSH',
      sshConnect: "Mamawizhi'",
      sshButtonsHint: "Ganawendan aabichigaade iwidi niigaan maajii-izhichigewin. Mamawizhi' aanji-mamawizhi' noongom.",
      sshReachable: (host, platform) => `Gii-mikwasiinoon: ${host} (${platform}) — gii-mikwasiinoon OpenAmer`,
      sshIncompleteHost: "Ozhibii'an SSH host iwidi mamawizhi'ang.",
      sshErrUnreachable: 'Gaawiin gii-mikwasiinoon iwidi host iwidi SSH. Nandodan host, port, miinawaa giin network.',
      sshErrAuth:
        "Gaawiin gii-izhichigesinoon SSH authentication. Aabida' giin key iwidi ssh-agent (ssh-add) odoon izhitoon IdentityFile iwidi ~/.ssh/config — OpenAmer izhichige ssh non-interactively.",
      sshErrHostKey:
        "Gii-aanji-izhichigaade host key iwidi gaa-boonaagoshkang. Nandodan naaskawaadizid, miinawaa izhichige ssh-keygen -R <host>, miinawaa mamawizhi' miinawaa.",
      sshErrNotInstalled:
        "Gaawiin aabidesinoon OpenAmer iwidi remote host. Aabida' iwidi (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) odoon izhitoon izhiwin OpenAmer.",
      sshErrPlatform:
        'Gaawiin naaskawaadizisinoon remote platform. OpenAmer Desktop SSH mode naaskawaadiziwag Linux, macOS, miinawaa Windows remote hosts.',
      sshErrTimeout: 'Gii-ishkwaa apii SSH connection. Daa-gaawiin mikwasiinoon host odoon daa-nibaa.',
      sshErrUpdateRequired: 'Oshki-izhitoon OpenAmer iwidi remote host iwidi Desktop SSH.',
      sshErrUnknown: 'Gaawiin gii-izhichigesinoon SSH connection.'
    },
    keys: {
      loading: 'Bidoode API keys miinawaa mazinaakiziganan...',
      failedLoad: 'Gaawiin gii-bidoodesinoon API keys',
      empty: 'Gaawiin gegoo gii-izhitoon iwidi onowe category apii noongom.'
    },
    mcp: {
      loading: 'Bidoode MCP servers...',
      failedLoad: 'Gaawiin gii-bidoodesinoon MCP config',
      nameRequiredTitle: 'Aabide izhinikaazowin',
      nameRequiredMessage: "Aabida' onowe MCP server bezhig config key.",
      objectRequired: 'Server config da-aabide JSON object',
      invalidJson: 'Gaawiin minozhiwebsii MCP JSON',
      saveFailed: 'Gaawiin gii-ganawendamasinoon',
      removeFailed: 'Gaawiin gii-mamoonaadesinoon',
      gatewayUnavailableTitle: 'Gaawiin aabidesinoon gateway',
      gatewayUnavailableMessage: "Mamawizhi' gateway miinawaa iwidi bidoode MCP.",
      reloadedTitle: 'Gii-bidoode miinawaa MCP tools',
      reloadedMessage: 'Oshki tool schemas aabichigaade iwidi oshki turns.',
      reloadFailed: 'Gaawiin gii-minozhiwebsii MCP reload',
      savedTitle: 'Gii-ganawendam MCP server',
      savedMessage: name => `${name} aabichigaade naago MCP reload.`,
      newServer: 'Oshki server',
      reload: 'Bidoode MCP miinawaa',
      reloading: 'Bidoode miinawaa...',
      emptyTitle: 'Gaawiin MCP servers',
      emptyDesc: "Aabida' stdio odoon HTTP server ji-waabanda'ang MCP tools.",
      disabled: "gii-booni'igaade",
      editServer: 'Aanji-izhitoon server',
      name: 'Izhinikaazowin',
      serverJson: "Server JSON mazina'igan",
      remove: "Mamoona'",
      saveServer: 'Ganawendan server',
      test: 'Gegwejin connection',
      testing: 'Gegwejin...',
      testOk: count => `Gii-mamawizhi'igaade — ${count}${count === 1 ? '' : 's'} tools aabide`,
      testFailed: 'Gaawiin gii-minozhiwebsii connection',
      enableServer: name => `Aabida' ${name}`,
      disableServer: name => `Booni' ${name}`,
      serverEnabled: name => `Gii-aabida'igaade ${name} — aabichigaade iwidi oshki wiindamaagewinan.`,
      serverDisabled: name => `Gii-booni'igaade ${name} — aabichigaade iwidi oshki wiindamaagewinan.`,
      toggleFailed: name => `Gaawiin gii-minozhiwebsii aanji-izhichigaadeg ${name}`,
      tabServers: 'Serverag',
      tabCatalog: "Gikendamowin mazina'igan",
      catalogLoading: 'Bidoode MCP catalog...',
      catalogLoadFailed: 'Gaawiin gii-bidoodesinoon MCP catalog',
      catalogEmpty: 'Gaawiin catalog entries aabidesinoon.',
      catalogInstalled: "Gii-aabida'igaade",
      catalogEnabled: 'Aabide',
      catalogNeedsInstall: 'Aabide build',
      catalogInstall: "Aabida'",
      catalogInstalling: "Aabida'ang...",
      catalogInstallStarted: name => `Aabida'ang ${name}... aabichigaade iwidi oshki wiindamaagewinan apii ishkwaag.`,
      catalogInstallFailed: name => `Gaawiin gii-aabidaadesinoon ${name}`,
      catalogEnvPrompt: name => `${name} aabida' mazinaakiziganan`,
      catalogEnvRequired: "Ozhibii'an values gaa-aabidesig iwidi aabida'ang.",
      capabilitySummary: (tools, prompts, resources) =>
        `Aabide: ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      statusConnecting: "Mamawizhi'ang…",
      statusNeedsAuth: 'Aabide mazinaakizigewin',
      statusError: 'Wanichigewin',
      statusOff: 'Aabidesinoon',
      allServers: 'Gakina servers',
      authenticatedTitle: 'Gii-mazinaakize',
      authenticatedMessage: (server, count) => `${server}: ${count} ᐊᓂᐣᐣᐣᐣᐣᐣ`,
      waitingForBrowser: 'Babaamendan browser…',
      authenticate: 'Mazinaakize',
      unsavedConnect: "Gaawiin gii-ganawendamasinoon — ganawendan mcp.json iwidi mamawizhi'ang.",
      enableTool: tool => `Aabida' ${tool}`,
      disableTool: tool => `Booni' ${tool}`,
      noOutput: 'Gaawiin output apii noongom.'
    },
    model: {
      loading: 'Bidoode model configuration...',
      appliesDesc:
        "Aabichigaade iwidi oshki wiindamaagewinan. Aabida' model picker iwidi composer ji-aanjitooyin active chat.",
      provider: 'Ozhitood',
      model: "Gikinoo'amaagewin",
      applying: "Aabida'ang...",
      defaultsLabel: 'Default',
      reasoning: 'Naanaagadawendamowin',
      reasoningOff: 'Aabidesinoon',
      defaultsFailed: 'Gaawiin gii-ganawendamasinoon model defaults',
      auxiliaryTitle: "Wiidookaagewin gikinoo'amaagewinan",
      resetAllToMain: "Giiweda' gakina iwidi main",
      auxiliaryDesc:
        "Wiidookaagewin izhichigewinan izhichige iwidi main model iwidi default. Aabida' bezhig gikinoo'amaagewin iwidi gakina izhichigewin ji-aanji-izhitoojin.",
      setToMain: 'Izhitoon iwidi main',
      change: "Aanji'",
      autoUseMain: "auto · aabida' main gikinoo'amaagewin",
      providerDefault: '(ozhitood default)',
      fallbackAdd: "Aabida' fallback",
      fallbackEmpty:
        "Gaawiin fallback gikinoo'amaagewinan — default gikinoo'amaagewin aabichigaade apii gaa-wanichigesig.",
      notInCatalog: "gaawiin aabidesinoon iwidi onowe ozhitood model list — calls daa-aabida' backup.",
      tasks: {
        vision: {
          label: 'Waabamaang',
          hint: "Nandodan mazinaabii'igan"
        },
        web_extract: {
          label: "Mamoona' web",
          hint: "Naanaagadawendan mazina'igan"
        },
        compression: {
          label: "Aabaakoda'igaade",
          hint: "Aabaakoda'igaade context"
        },
        skills_hub: {
          label: 'Gikendaasowin hub',
          hint: 'Nandodan gikendaasowinan'
        },
        approval: {
          label: 'Naaskawaadiwin',
          hint: 'Nibwaakaawin wiin-naaskawaa'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP tool izhiwin'
        },
        title_generation: {
          label: 'Ozhitoon izhinikaazowin',
          hint: 'Wiindamaagewin izhinikaazowinan'
        },
        curator: {
          label: 'Ganawendang',
          hint: 'Nandodan gikendaasowin aabajichigaadeg'
        }
      },
      moaDesc:
        "Maajidaabii'an gaa-izhinikaadeg gikendaagwadoon gaa-izhi-mookideg izhinamowinan anaamayi'ii Mixture of Agents gaa-miinang. Gaa-mamawinamowaad o'ow gaa-anokiiwaad izhinamowin - onjidaabii'ige endaso-bimosewin tool loop, miinawaa gichi-niibowa o'ow diba'amaagewin gaa-izhi-miinind gaa-miinang.",
      staleAux: (count, names, provider) =>
        `${count} ᐊᓂᐣᐣᐣᐣᐣᐣ ${count === 1 ? '' : 's'} (${names}) ᐄᐣᐣᐣᐣᐣᐣ ${provider}, ᐊᓂᐣᐣᐣᐣᐣᐣ.`,
      otherProviders: 'eiyandawen',
      setDefault: 'Gikendamanen',
      addPreset: 'Aandizewin',
      addReference: 'ᐊᑐᐣ ᐊᓂᔅᐣ ᒧᐣᐣᐣ',
      aggregator: 'ᐊᑲᐣᐣᐣ'
    },
    customEndpoints: {
      title: 'ᐃᐣᑇ',
      delete: 'ᐃᐣᑇ',
      emptyTitle: 'ᐊᓂᔑᐃᔅᐠ ᐊᓂᔅᐠ',
      emptyDesc: 'ᐊᑐᐠ OpenAI-compatible ᐊᓂᔅᐠ ᐊᓂᔅᐠ.',
      providerId: 'ᐊᓂᔅᐠ ᐊᐃᐣᐠ',
      endpointUrl: 'ᐊᓂᔅᐠ URL',
      defaultModel: 'ᐊᓂᔅᐠ ᒧᐣᐣᐠ',
      apiKey: 'API ᐠᐠᐠ',
      useForNewChats: 'ᐊᑐᐠ ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      discover: 'ᐊᓂᔅᐠ ᒧᐣᐣᐠ',
      newEndpoint: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ'
    },
    computerUse: {
      checking: 'ᐊᓂᔅᐠ Computer Use ᐊᓂᔅᐠ…',
      installHint: 'ᐊᑐᐠ cua-driver ᐊᓂᔅᐠ ᐊᓂᔅᐠ.',
      screenRecording: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      driverHealth: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      ready: 'Computer Use ᐊᓂᔅᐠ. ᐊᓂᔅᐠ ᐊᓂᔅᐠ.'
    },
    uninstall: {
      dangerZone: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      confirm: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      action: 'OpenAmer ᐊᓂᔅᐠ',
      guiTitle: 'Chat GUI ᐊᓂᔅᐠ',
      guiDesc: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ. OpenAmer ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ ᐊᓂᔅᐠ.',
      guiConsequence: 'Chat GUI ᐊᓂᔅᐠ (ᐊᓂᔅᐠ ᐊᓂᔅᐠ)',
      liteTitle: 'GUI + agent ᐊᓂᔅᐠ, ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      liteDesc: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ OpenAmer agent, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ ᐊᓂᔅᐠ.',
      liteConsequence: 'Chat GUI ᐊᓂᔅᐠ OpenAmer agent (ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ ᐊᓂᔅᐠ)',
      fullTitle: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ',
      fullDesc: 'ᐊᓂᔅᐠ ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ ᐊᓂᔅᐠ - ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ, ᐊᓂᔅᐠ.',
      fullConsequence: 'ᐊᓂᔅᐣ-ᐊᓂᔅᐣ - ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ, OpenAmer ᐊᓂᔅᐣ, ᐊᓂᔅᐣ-ᐊᓂᔅᐣ ᐯᐣ-ᐯᐣ, ᐯᐣ-ᐯᐣ, ᐯᐣ-ᐯᐣ, ᐊᓂᔅᐣ-ᐊᓂᔅᐣ'
    },
    billingUi: {
      threshold: 'ᐯᐣ-ᐯᐣ',
      thresholdAria: 'ᐊᓂᔅᐣ-ᐊᓂᔅᐣ ᐯᐣ-ᐯᐣ',
      reloadTo: 'ᐯᐣ-ᐯᐣ',
      reloadToAria: 'ᐊᓂᔅᐣ-ᐊᓂᔅᐣ ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      turnOffQuestion: 'ᐊᓂᔅᐣ-ᐊᓂᔅᐣ ᐯᐣ-ᐯᐣ?',
      turnOff: 'ᐯᐣ-ᐯᐣ',
      disable: 'ᐯᐣ-ᐯᐣ',
      openVerification: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      dismiss: 'ᐯᐣ-ᐯᐣ',
      waiting: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ…',
      verifyToContinue: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      openPortal: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      currentPlan: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      scheduled: 'ᐯᐣ-ᐯᐣ',
      downgrade: 'ᐯᐣ-ᐯᐣ',
      backToBilling: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ',
      plans: 'ᐯᐣ-ᐯᐣ',
      noPlans: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ.',
      tryAgain: 'ᐯᐣ-ᐯᐣ'
    },
    memoryProvider: {
      loadFailed: error => `ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ: ${error}`,
      retry: 'ᐯᐣ-ᐯᐣ',
      loading: 'ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ ᐯᐣ-ᐯᐣ...',
      settingsTitle: label => `${label} ᐯᐣ-ᐯᐣ`,
      pillSet: label => `${label} ᐯᐣ-ᐯᐣ`,
      pillUnset: label => `${label} ᐊᓂᔅᐣᐣ`,
      fullConfig: 'Gikendamanen…'
    }
  },
  commandCenter: {
    branches: 'Waanakag',
    commands: 'Izhichigewinan',
    commandCenter: 'Izhichigewin Endaawad',
    appearance: 'Izhinaagozin',
    settings: 'Gikendaasowinan',
    changeTheme: "Aanji' mazinaakizigan",
    changeColorMode: "Aanji' mazinaatesijigan…",
    pets: {
      title: 'Awesiiyag',
      placeholder: 'Nandawaabam awesiiyag…',
      loading: 'Nitamising petdex mazinaakizigan…',
      error: 'Gaawiin ganoonziin petdex mazinaakizigan.',
      staleBackend: "Mashi OpenAmer dash gikinoo'amaagozin awesiiyag — backend naanaagadawendaan.",
      empty: 'Gaawiin awesiiyag gii-izhinaagozisinoon.',
      turnOff: "Aazhide'an",
      turnOn: "Aazhide'ong",
      installed: 'Gii-izhichigaade',
      generatedTag: 'Gii-onjibigaade',
      adoptFailed: 'Gaawiin gii-ganawenjigaadesinoon awesii.',
      toggleFailed: 'Gaawiin gii-aanjichigaadesinoon awesii.',
      noneAvailable: 'Gaawiin awesiiyag — nandawaabam bezhig omaa ji-izhichigaadeg.'
    },
    generatePet: {
      title: 'Onjibidoon awesii',
      placeholder: 'Wiindamaw awesii ji-onjibidooyin…',
      promptHint: "Mazina'ibidoon wiindamaagewin, mii dash Enter ji-ozhitoon niiwin inaagozinan.",
      readyHint: 'Enter ji-ozhitoon niiwin inaagozinan minj gii-wiindamaagewin.',
      generate: 'Onjibidoon',
      generating: 'Onjibidoong…',
      retry: 'Aanjitooyan',
      hatch: 'Baashkisin',
      spawning: 'Mamoonjising…',
      hatching: 'Baashkisin awesii…',
      hatchingSub: 'Izhichige ji-pimatisiid…',
      hatched: 'Gii-baashkisin!',
      hatchComposing: 'Mamawizhigaade…',
      hatchSaving: 'Weweni besho…',
      namePlaceholder: 'Zhinikaazoon awesii',
      staleBackend: 'Mashi OpenAmer ji-onjibidooyin awesiiyag.',
      backgroundHint: 'Gidaa-gibidonan — OpenAmer giga-wiindamoon awe gii-izhichigaadeg.',
      slowProviderHint: "Niiwin daso-diba'iganan eta go.",
      remix: 'Aanjitooyan',
      remixConfirmTitle: "Aanjitooyan o'ow inaagozin?",
      hatchRow: (_state, done, total) => `Ozhibii'an frame ${done} iwidi ${total}…`,
      remixConfirmBody: 'Ozhitoon oshki drafts aabajichigaadeg onowe iwidi maajiiwin. Daa-niibowa apii.',
      genericError: 'Gaawiin gii-minozhiwebsii generation — gegwejin miinawaa odoon onadin bezhig suggestion.',
      referenceImageTooLarge: "Niibowa reference image. Aabida' bezhig iwidi 16 MB.",
      referenceImageInvalid: 'Gaawiin gii-agindanzii reference image. Gegwejin PNG, JPG, WebP, odoon GIF.',
      adopt: "Aabida'",
      startOver: 'Maajii miinawaa'
    },
    close: "Gibaakwa' command center",
    paletteTitle: "Command mazina'igan",
    back: 'Giiwedan',
    searchPlaceholder: "Nandodan wiindamaagewinan, waabanda'iwinan, miinawaa izhichigewinan",
    goTo: 'Izhaa iwidi',
    goToSession: 'Izhaa iwidi wiindamaagewin',
    startInBranch: branch => `Oshki ikidowinan iwidi ${branch}`,
    installTheme: {
      title: "Aabida' theme…",
      pageTitle: "Aabida' theme",
      placeholder: 'Nandodan VS Code Marketplace...',
      loading: 'Nandodan Marketplace...',
      error: 'Gaawiin gii-mikwasiinoon Marketplace.',
      empty: 'Gaawiin naaskawaadizisig themes.',
      install: "Aabida'",
      installing: "Aabida'ang...",
      installed: "Gii-aabida'igaade",
      installs: count => `${count} aabida'iganan`
    },
    settingsFields: 'Izhichigewinan fields',
    mcpServers: 'MCP serverag',
    archivedChats: 'Gaa-ganawendamang ikidowinan',
    sections: {
      maintenance: 'Ganawendamowin',
      sessions: 'Wiindamaagewinan',
      system: 'ᓯᔅᐣᐣᐣ',
      usage: 'Aabajichigewin'
    },
    sectionDescriptions: {
      maintenance: 'Gikendamowinan, backups, ganawendang, miinawaa gikendamowin data',
      sessions: 'Nandodan miinawaa ganawendan wiindamaagewinan',
      system: 'Izhinaagowin, logs, miinawaa system izhichigewinan',
      usage: 'Token, cost, miinawaa gikendaasowin izhichigewin iwidi apii'
    },
    nav: {
      newChat: {
        title: 'Oshki wiindamaagewin',
        detail: 'Maajii-izhitoon oshki wiindamaagewin'
      },
      settings: {
        title: 'Izhichigewinan',
        detail: 'Izhitoon OpenAmer desktop'
      },
      skills: {
        title: 'Aabajichiganan',
        detail: 'Gikendaasowinan, tools, miinawaa MCP servers'
      },
      messaging: {
        title: 'Ikidowinan',
        detail: 'Izhitoon Telegram, Slack, Discord, miinawaa agoding'
      },
      artifacts: {
        title: 'ᐊᓂᔅᐣᐣᐣ',
        detail: 'Nandodan gaa-ozhichigaadeg outputs'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Wiindamaagewin panel',
        detail: 'Nandodan, ganawendan, miinawaa ganawendan wiindamaagewinan'
      },
      system: {
        title: "System waabanda'igan",
        detail: 'Gateway izhinaagowin, logs, aanji-maajii / oshki-izhitoon'
      },
      usage: {
        title: 'Aabajichigewin panel',
        detail: 'Token, cost, miinawaa gikendaasowin izhichigewin'
      }
    },
    providerNavigate: 'Bimose',
    providerSessions: 'Wiindamaagewinan',
    refresh: 'Aanji-izhichigaade',
    refreshing: 'Aanji-izhichigaade...',
    noResults: 'Gaawiin naaskawaadizisig results gii-mikwasiinoon.',
    pinSession: 'Ganawendan wiindamaagewin',
    unpinSession: "Booni' ganawendang wiindamaagewin",
    exportSession: "Mamoona' wiindamaagewin iwidi agoding",
    deleteSession: 'Gaasiinan wiindamaagewin',
    noSessions: 'Gaawiin wiindamaagewinan apii noongom.',
    gatewayRunning: 'Izhichige messaging gateway',
    gatewayStopped: "Gii-booni'izhichige messaging gateway",
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aabide wiindamaagewinan ${count}`,
    restartGateway: 'Aanji-maajii-izhitoon gateway',
    gatewayRestartFailed: 'Gaawiin gii-minozhiwebsii gateway restart.',
    updateOpenAmer: 'Oshki-izhitoon OpenAmer',
    actionRunning: 'izhichige',
    actionDone: 'izhichigaade',
    actionFailed: 'gii-wanichige',
    actionStartedWaiting: 'Gii-maajii izhichigewin, babaamendan status...',
    loadingStatus: 'Bidoode status...',
    recentLogs: 'Logs gaa-boonaagoshkang',
    noLogs: 'Gaawiin logs gii-bidoodesinoon apii noongom.',
    days: count => `${count}д`,
    statSessions: 'Wiindamaagewinan',
    statApiCalls: 'API gagwedwewinan',
    statTokens: "Tokens bidoode / mamoona'igaade",
    statCost: 'Cost gaa-naanaagadawendamang',
    actualCost: cost => `gii-izhichigaade ${cost}`,
    loadingUsage: 'Bidoode aabajichigewin...',
    noUsage: period => `Gaawiin aabajichigewin iwidi ${period} giizhigoon gaa-boonaagoshkang.`,
    retry: 'Aanji-gegwejiwe',
    dailyTokens: 'Tokens giizhigong',
    input: 'bidoode',
    output: "mamoona'igaade",
    noDailyActivity: 'Gaawiin giizhigong izhichigewin.',
    topModels: "Niigaan gikinoo'amaagewinan",
    noModelUsage: "Gaawiin gikinoo'amaagewin aabajichigaadesinoon apii noongom.",
    topSkills: 'Niigaan gikendaasowinan',
    noSkillActivity: 'Gaawiin gikendaasowin izhichigewin apii noongom.',
    actions: count => `${count} izhichigewinan`,
    logFile: "Log mazina'igan",
    logLevel: 'Minik',
    logSearchPlaceholder: 'Nandodan log lines...',
    maintenance: {
      runOps: 'Gikendamowinan',
      doctor: 'Izhichige doctor',
      doctorDesc: 'Nandodan install, config, miinawaa ozhitoodag',
      securityAudit: 'Nandodan security',
      securityAuditDesc: 'Nandodan config miinawaa gikendaasowinan iwidi risky settings',
      backup: 'Ozhitoon backup',
      backupDesc: 'Zip config, gikendamowinan, gikendaasowinan, miinawaa wiindamaagewinan',
      debugShare: 'Wiindamaw debug',
      debugShareDesc: "Aabida' redacted report + logs, nandodan shareable links (wiin-gaasiinang iwidi 6h)",
      debugShareRunning: "Aabida'ang debug report...",
      debugShareLinks: 'Wiindamaw links',
      debugShareFailed: 'Gaawiin gii-minozhiwebsii debug share',
      copyLink: "Ozhibii'an link",
      linkCopied: "Gii-ozhibii'igaade link",
      curator: 'Gikendaasowin ganawendang',
      curatorDesc: 'Background nandodamowin gaa-ganawendang gete gikendaasowinan gaa-ozhichigaadeg agent',
      curatorPaused: "Gii-gibaakwa'igaade",
      curatorActive: 'Aabide',
      curatorDisabled: "Gii-booni'igaade",
      curatorLastRun: when => `Gii-izhichige ${when}`,
      curatorNeverRan: 'Gaawiin apii gii-izhichigesinoon',
      pause: "Gibaakwa'",
      resume: 'Aanike',
      runNow: 'Izhichige noongom',
      memoryData: 'Gikendamowin data',
      memoryDataDesc: "Gaa-aabideg gikendamowin mazina'iganan aabichigaade iwidi gakina wiindamaagewin",
      memoryProvider: name => `Aabide ozhitood: ${name}`,
      builtinMemory: 'gaa-aabideg',
      memoryFile: 'Agent gikendamowin (MEMORY.md)',
      userFile: 'Aabajitod izhiwebiziwin (USER.md)',
      bytes: size => size,
      empty: 'gaawiin gegoo',
      resetMemory: "Giiweda' gikendamowin",
      resetUser: "Giiweda' izhiwebiziwin",
      resetAll: "Giiweda' niizhing",
      resetConfirm: target => `Gaasiinan ${target}? Gaawiin da-giiwedanzii.`,
      resetDone: files => `Gii-gaasiinang ${files}.`,
      resetFailed: 'Gaawiin gii-minozhiwebsii gikendamowin reset',
      actionStarted: name => `Gii-maajii ${name} — nandodan log...`,
      actionFailed: name => `Gaawiin gii-maajii-izhichigesinoon ${name}`,
      running: 'Izhichige...',
      viewLog: 'Log izhichigewin'
    }
  },
  sidebar: {
    groupAriaUngrouped: 'Maawandoon ganoonigewinan gaa-izhichigeyan',
    showProjects: 'Waabandaanan niigaan-izhichigewinan',
    showSessions: 'Waabandaanan ganoonigewinan',
    groupTitleGrouped: 'Maasinadoon ganoonigewinan',
    groupTitleUngrouped: 'Maawandoon bezhig izhichigewin',
    allPinned: "Akeniin omaa giba'igaade. Bijiwebidoon ganoonigewin ji-waabandaman noonda.",
    shiftClickHint: "Shift-click ganoonigewin ji-giba'igaadeg",
    noWorkspace: 'Gaawiin izhichigewin',
    noProject: 'Gaawiin niigaan-izhichigewin',
    projectEmpty: 'Gaawiin ganoonigewinan endogo',
    noSessions: 'Gaawiin ganoonigewinan endogo',
    projects: {
      sectionLabel: 'Niigaan-izhichigewinan',
      newButton: 'Oshki niigaan-izhichigewin',
      createTitle: 'Oshki niigaan-izhichigewin',
      createDesc: "Zhiwiingan izhichigewin, ashidabin bezhig gemaa noso mazina'iganan.",
      renameTitle: 'Aano-zhiwiingan niigaan-izhichigewin',
      addFolderTitle: "Ashidabin mazina'igan",
      namePlaceholder: 'Booch igo Skunkworks',
      foldersLabel: "Mazina'iganan",
      ideaLabel: 'Inaabandamowin',
      ideaPlaceholder: "Aaniin dino niigaan-izhichigewin? (mazina'igaade IDEA.md)",
      ideaGenerate: 'Ozhito inaabandamowin',
      ideaGenerating: 'Ozhitoo…',
      ideaShuffle: "Aano-izhiwebidoon mazina'iganan",
      noFolders: "Gaawiin mazina'iganan ashidabinoon endogo.",
      addFolder: "Ashidabin mazina'igan",
      primaryBadge: 'Niigaan',
      removeFolder: 'Maajidoon',
      create: 'Ozhito',
      menu: 'Niigaan-izhichigewin izhichigewinan',
      menuRename: 'Aano-zhiwiingan',
      menuAppearance: 'Inaabidan',
      noColor: 'Gaawiin mazinaakizigan',
      menuAddFolder: "Ashidabin mazina'igan",
      menuSetActive: 'Ozhito izhichiged',
      menuDelete: 'Nakwetoon',
      reveal: "Waabandaan mazina'iganing",
      copyPath: 'Mazinaakizigan miikana',
      removeFromSidebar: 'Gaanaajitoon ashidabewin',
      createFailed: 'Gaawiin gii-ozhitoosiin niigaan-izhichigewin',
      staleBackend:
        'Oshki-izhitoon OpenAmer backend ji-ozhitooyin projects — gete giin backend iwedi onowe desktop app (Izhichigewinan → Oshkitoonsowinan → Backend).',
      deleteConfirm:
        "Mamoona'ang saved project iwidi OpenAmer. Mazina'iganan, git repos, miinawaa worktrees da-aabide.",
      startWork: 'Oshki worktree',
      newWorktreeTitle: 'Oshki worktree',
      newWorktreeDesc: 'Izhinikaazan branch iwidi onowe worktree.',
      branchPlaceholder: 'my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Nandodan branches…',
      baseBranchNone: 'Gaawiin branches gii-mikwasiinoon',
      startWorkFailed: 'Gaawiin gii-ozhitoonsinoon worktree',
      convertBranch: 'Aanji-izhitoon branch…',
      convertBranchTitle: 'Aanji-izhitoon branch',
      convertBranchDesc: "Baakoda'an checked-out branches, odoon ozhitoon worktree iwidi free branch.",
      convertBranchPlaceholder: 'Nandodan branches…',
      convertBranchInstead: 'Aanji-izhitoon branch gaa-aabideg',
      branchOpenExisting: "baakoda'an",
      branchSwitchHome: "aanji' home",
      branchCreateWorktree: 'oshki worktree',
      branchesLoading: 'Bidoode branches…',
      noBranches: 'Gaawiin branches gii-mikwasiinoon',
      removeWorktree: "Mamoona' worktree",
      removeWorktreeFailed: 'Gaawiin gii-mamoonaadesinoon worktree (uncommitted changes?)',
      removeWorktreeConfirm:
        "Mamoona' iwidi git (gaasiinang worktree directory; branch da-aabide), odoon kagaanoon eta lane iwidi ashkwaachigan, miinawaa booni' worktree iwidi disk.",
      removeWorktreeDirty:
        "Aabide uncommitted changes iwidi onowe worktree. Mamoona' mashkawiziiwin (mamoona'ang onowe aanji-izhichigewinan), odoon kagaanoon eta lane miinawaa ganawendan iwidi disk.",
      forceRemove: "Mamoona' mashkawiziiwin",
      enter: label => `Baakoda'an ${label}`,
      reorder: label => `Aanji-izhitoons ${label}`,
      toggle: label => `Aanji-izhitoon ${label} wiindamaagewinan`,
      back: 'Gakina projects'
    },
    nav: {
      'new-session': 'Oshki wiindamaagewin',
      skills: 'Aabajichiganan',
      messaging: 'Ikidowinan',
      artifacts: "Mazina'iganan"
    },
    searchAria: 'Nandodan wiindamaagewinan',
    searchPlaceholder: 'Nandodan wiindamaagewinan…',
    clearSearch: "Bakina' nandodamowin",
    noMatch: query => `Gaawiin wiindamaagewin naaskawaadizisinoon “${query}”.`,
    results: 'Naajichigewinan',
    pinned: 'Gii-ganawendam',
    sessions: 'Wiindamaagewinan',
    cronJobs: 'Cron izhichigewinan',
    groupAriaGrouped: 'Waabandan wiindamaagewinan bezhig list',
    newSessionIn: label => `Oshki wiindamaagewin iwidi ${label}`,
    showMoreIn: (count, label) => `Waabandan ${count} miinawaa iwidi ${label}`,
    loading: 'Bidoode…',
    loadMore: 'Bidoode miinawaa',
    loadCount: step => `Bidoode ${step} miinawaa`,
    row: {
      pin: 'Ganawendan',
      unpin: "Booni' ganawendang",
      copyId: "Ozhibii'an ID",
      export: "Mamoona' iwidi agoding",
      branchFrom: 'Onaabaniigan',
      rename: 'Aanji-izhinikaazan',
      archive: 'Ganawendan',
      newWindow: 'Oshki waasechigan',
      hideTabBar: 'Kagaanoon tab bar',
      openInNewTab: "Baakoda'an iwidi oshki baakwaagan",
      openInSplit: "Baakoda'an iwidi split",
      copyIdFailed: "Gaawiin gii-ozhibii'igaadesinoon wiindamaagewin ID",
      actionsFor: title => `Izhichigewinan iwidi ${title}`,
      sessionActions: 'Wiindamaagewin izhichigewinan',
      sessionRunning: 'Izhichige wiindamaagewin',
      needsInput: "Aabide giin ozhibii'igewin",
      waitingForAnswer: 'Babaamendan giin ikidowin',
      finishedUnread: 'Gii-ishkwaa — gaawiin gii-agindanzii',
      backgroundRunning: 'Izhichige background task',
      handoffOrigin: platform => `Gii-nagadawind ${platform}`,
      ownedByProfile: profile => `Izhiwebiziwin: ${profile}`,
      renamed: 'Gii-aanji-izhinikaazigaade',
      renameFailed: 'Gaawiin gii-minozhiwebsii rename',
      renameTitle: 'Aanji-izhinikaazan wiindamaagewin',
      renameDesc: "Aabida' onowe ikidowin bezhig izhinikaazowin ji-mikwendaman. Booni' gaawiin gegoo ji-bakina'ang.",
      untitledPlaceholder: 'Wiindamaagewin gaawiin izhinikaazosinoon',
      untitledChat: id => `Ikidowinan ${id}`,
      ageNow: 'noongom',
      ageDay: 'g',
      ageHour: 'd',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Noongom gaa-boonaagoshkang',
      yesterday: 'Bijiinago',
      thisWeek: 'Onowe anango-giizhigong gaa-boonaagoshkang',
      lastWeek: 'Gaa-boonaagoshkang anango-giizhigong',
      thisMonth: 'Onowe giizisong gaa-boonaagoshkang'
    }
  },
  composer: {
    queueStuckTitle: 'Ikidowin gaa-ganoonind gaawiin gii-izhinaagwasinoon',
    queueStuckBody:
      'Bezhig gaa-ganoonind gii-izhinaagwasinoon. Aano gonda gaa-ganoonind — gwech bizhishig izhinaagwad.',
    previewUnavailable: 'Gaawiin waabandasiin',
    dictating: 'Ikidowige',
    preparingAudio: 'Mamaajitoon noondamowin',
    speakingResponse: 'Ikidowige ezhi-ganoonind',
    readingAloud: 'Mazinaakizon ganoonige',
    themeSuggestions: 'Nandagikendan izhinamowin',
    noMatchingThemes: 'Gaawiin izhinamowin gagwedwe.',
    themeTryPre: 'Gwech',
    themeTryPost: '.',
    attachLabel: 'Apinad',
    files: "Mazina'iganan…",
    folder: "Mazina'iganii-makak…",
    images: 'Mazinaakiziganan…',
    pasteImage: 'Ashitaw mazinaakizigan',
    promptSnippets: "Nandagikendan mazina'iganensan…",
    tipPre: 'Mamoona: dibaajimon',
    tipPost: "ji-izhichiged mazina'iganan eta-go.",
    snippetsTitle: "Nandagikendan mazina'iganensan",
    snippetsDesc: "Ondinam bezhig nandagikendan ji-izhinaagwak mazina'igan.",
    dropFiles: "Ponendan mazina'iganan ji-apinad",
    dropSession: "Ponendan ji-izhinaagwak o'ow ganoodiwin",
    snippets: {
      codeReview: {
        label: "Mazina'igan naanaagadawendan",
        description: "Naanaagadawendan o'ow gaa-aanjitooyan ji-onadamaagwak, gaa-wanishin, gaawiin gii-gagwedwesiin.",
        text: "Naanaagadawendan o'ow ji-mikang gaa-aanjitooyan, gaa-onadamaagwak, gaawiin gii-gagwedwesiin."
      },
      implementationPlan: {
        label: 'Izhichigewin gaa-nandagikendang',
        description: "Mazina'igan izhichigewin bijiinago ji-dazhiikang mazina'igan, ji-eta-go waabandan diff.",
        text: "Mazina'igan besho izhichigewin bijiinago ji-aanjitooyan mazina'igan."
      },
      explainThis: {
        label: "Wiindamaw o'ow",
        description: "Wiindamaw gaa-izhichiged mazina'igan gaa-ondinind, miinawaa apinad mazina'iganan.",
        text: "Wiindamaw gaa-izhichiged o'ow, miinawaa wiindamaw mazina'iganan."
      }
    },
    message: 'Ikidowin',
    wakingProfile: profile => `Goshkozi ${profile}…`,
    placeholderStarting: 'Maajii-izhichigaade OpenAmer...',
    placeholderReconnecting: "Aanji-mamawizhi'ang OpenAmer…",
    placeholderFollowUp: 'Nagadawin miinawaa ikidowin',
    newSessionPlaceholders: [
      'Aaniin e-ozhitooyang?',
      "Aabida' OpenAmer bezhig izhichigewin",
      'Aaniin e-naanaagadawendaman?',
      'Wiindan aaniin e-aabidaman',
      'Aaniin e-izhichigeyang?',
      'Gagwedwe gakina gegoo',
      'Maajii iwidi bezhig goal'
    ],
    followUpPlaceholders: [
      'Nagadawin miinawaa ikidowin',
      "Aabida' niibowa context",
      'Aanji-izhitoon request',
      'Aaniin iwidi niigaan?',
      'Aanike',
      'Aanike niigaan',
      "Aanji' odoon aanike"
    ],
    startVoice: 'Maajii-izhitoon voice ikidowinan',
    queueMessage: "Aabida' ikidowin iwidi queue",
    steer: "Aanji' run gaa-aabideg",
    stop: "Booni'",
    send: 'Nagadawin',
    speaking: 'Gaagiigido',
    transcribing: "Ozhibii'an ikidowin",
    thinking: 'Naanaagadawendam',
    muted: "Gii-gibaakwa'igaade",
    listening: 'Noondam',
    muteMic: "Gibaakwa' microphone",
    unmuteMic: "Baakoda'an microphone",
    stopListening: "Booni' noondang, miinawaa nagadawin",
    stopShort: "Booni'",
    endConversation: 'Ishkwaa voice ikidowinan',
    endShort: 'Ishkwaa',
    stopDictation: "Booni' dictation",
    transcribingDictation: "Ozhibii'an dictation",
    voiceDictation: "Ikidowin ozhibii'igan",
    speakReplies: 'Agindan replies.',
    stopSpeakingReplies: "Booni' agindang replies.",
    lookupLoading: 'Nandodan…',
    lookupNoMatches: 'Gaawiin naaskawaadizisig.',
    lookupTry: 'Gegwejin',
    lookupOr: 'odoon',
    commonCommands: 'Gakina commands',
    hotkeys: 'Wewiib-izhiwinan',
    helpFooter: "baakoda'an gakina panel · backspace gibaakwa'an",
    commandDescs: {
      '/help': 'gakina list commands + hotkeys',
      '/clear': 'maajii-izhitoon oshki wiindamaagewin',
      '/resume': 'aanike wiindamaagewin gaa-boonaagoshkang',
      '/details': 'ganawendan transcript minik gikendamowinan',
      '/copy': "ozhibii'an gaa-onadindeg odoon assistant ikidowin gaa-boonaagoshkang",
      '/quit': "booni' openamer"
    },
    hotkeyDescs: {
      'composer.mention': "wiindan mazina'iganan, mazina'iganiiwinan, URLs, git",
      'composer.slash': 'Slash command palette',
      'composer.help': "onowe wewiib wiidookawin (gaasiinan ji-gibaakwa'ang)",
      'composer.sendNewline': 'nagadawin · Shift+Enter iwidi oshki line',
      'composer.sendQueued': 'nagadawin niigaan turn queue',
      'keybinds.openPanel': 'gakina wewiib-izhiwinan keyboard',
      'composer.cancel': "gibaakwa' popover · booni' run",
      'composer.history': "aanji' popover / gikendamowin"
    },
    attachUrlTitle: "Aabida' bezhig URL",
    attachUrlDesc: "OpenAmer da-bidoode mazina'igan, miinawaa da-aabida' iwidi context iwidi onowe turn.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Aabida' gakina URL, ",
    attach: "Aabida'",
    queued: count => `${count} iwidi queue`,
    queuedPaused: count => `${count} iwidi queue — gii-gibaakwa'igaade`,
    attachmentOnly: 'Turn miinawaa attachment eta',
    emptyTurn: 'Gaawiin gegoo turn',
    attachments: count => `${count}${count === 1 ? '' : 's'} attachments`,
    editingInComposer: "Aanji-izhitoon iwidi ozhibii'igewin",
    editingQueuedInComposer: "Aanji-izhitoon queued turn iwidi ozhibii'igewin",
    queueEdit: 'Aanji-izhitoon',
    queueSendNext: 'Niigaan',
    queueSend: 'Nagadawin',
    queueDelete: 'Gaasiinan',
    queueResume: 'Aanike',
    queueResumeTip: "Gii-gibaakwa'igaade iwidi Booni' — aanike nagadawin queued turns",
    previewLabel: label => `Waabandan ${label} iwidi`,
    couldNotPreview: label => `Gaawiin gii-waabanda'igaadesinoon ${label}`,
    removeAttachment: label => `Mamoona' ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'ᐊᐱᐣᓯᒧᐣ ᒫᑲᐣ',
      description: 'ᐄᐣᓯᒧᐣ, ᐊᐱᐣᓯᒧᐣ ᐊᑐᐣ, ᐄᐣᓯᒧᐣ ᐊᐱᐣᓯᒧᐣ ᐊᐣᐣᐣ',
      searchPlaceholder: 'ᐊᐱᐣᓯᒧᐣ ᐄᐣᓯᒧᐣ',
      saved: 'ᐄᐣᓯᒧᐣ ᐊᐱᐣᓯᒧᐣ',
      savedEmpty: 'ᐊᐣᐣᐣ ᐄᐣᓯᒧᐣ ᐊᐱᐣᓯᒧᐣ',
      topicsTitle: 'ᐊᐱᐣᓯᒧᐣ ᐊᑐᐣ',
      showLess: 'ᐊᑲᐣ ᐄᐣᓯᒧᐣ',
      showMore: 'ᐊᑲᐣ ᐊᐱᐣᓯᒧᐣ',
      filterAll: 'ᐊᐣᐣᐣ',
      filterCore: 'OpenAmer',
      filterOwn: 'ᐊᓂᐣ',
      empty: 'ᐊᐣᐣᐣ ᐊᐱᐣᓯᒧᐣ',
      emptyHint: 'ᐊᐱᐣᓯᒧᐣ ᐊᑐᐣ ᐄᐣᓯᒧᐣ',
      newPrompt: 'ᐊᐱᐣᓯᒧᐣ ᐄᐣᓯᒧᐣ',
      newPromptTitle: 'ᐊᐱᐣᓯᒧᐣ ᐊᐣᐣᐣ',
      newPromptBody: 'ᐊᐱᐣᓯᒧᐣ ᐄᐣᓯᒧᐣ [ᐊᐣᐣᐣ]',
      savePrompt: 'ᐄᐣᓯᒧᐣ ᐊᐱᐣᓯᒧᐣ',
      cancelPrompt: 'ᐊᑲᐣ',
      bookmark: 'ᐊᐱᐣᓯᒧᐣ ᐄᐣᓯᒧᐣ',
      unsavePrompt: 'ᐊᑲᐣ ᐊᐱᐣᓯᒧᐣ',
      removePrompt: 'ᐊᐱᐣᓯᒧᐣ ᐊᑲᐣ',
      suggestedByCore: 'OpenAmer ᐊᐱᐣᓯᒧᐣ',
      createdByYou: 'ᐊᓂᐣ ᐊᐱᐣᓯᒧᐣ',
      insertHint: 'ᐊᐱᐣᓯᒧᐣ ᐊᑐᐣ ᐊᐣᐣᐣ',
      topics: {
        analyze: 'ᐊᐱᐣᓯᒧᐣ ᐊᑐᐣ',
        ask: 'ᒫᒫᐄ',
        assist: 'ᐃᑲᐄᐣ',
        followUp: 'ᐄᐣᐄᐣ',
        code: 'ᐄᐣᐄᐣ',
        create: 'ᒫᒫᐄ',
        edit: 'ᒫᒫᐄ',
        learn: 'ᒫᒫᐄ',
        optimize: 'ᒫᒫᐄ',
        personalize: 'ᒫᒫᐄ',
        prepare: 'ᒫᒫᐄ',
        troubleshoot: 'ᒫᒫᐄ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI-assisted analysis ᐊᓂᐄ manual analysis [purpose]: ᒫᒫᐄ, ᒫᒫᐄ, ᐊᓂᐄ ᒫᒫᐄ.',
          title: 'AI ᐊᓂᐄ manual analysis'
        },
        'compare-options': {
          body: '[Option A] ᐊᓂᐄ [Option B] [project]: ᒫᒫᐄ, ᒫᒫᐄ, ᐊᓂᐄ ᒫᒫᐄ.',
          title: 'Option A ᐊᓂᐄ B'
        },
        'compare-history': {
          body: '[projects or approaches] [time range]: ᒫᒫᐄ, ᒫᒫᐄ.',
          title: 'ᒫᒫᐄ'
        },
        'summarize-differences': {
          body: '[tool 1] ᐊᓂᐄ [tool 2] [use case]: ᒫᒫᐄ, ᒫᒫᐄ, ᒫᒫᐄ, ᒫᒫᐄ.',
          title: 'ᒫᒫᐄ'
        },
        'root-cause': {
          body: '[symptom]: ᒫᒫᐄ, ᒫᒫᐄ.',
          title: 'ᒫᒫᐄ'
        },
        'measure-claim': {
          body: '[claim]: ᒫᒫᐄ, ᒫᒫᐄ.',
          title: 'ᒫᒫᐄ'
        },
        'clarify-scope': {
          body: '[task]: ᒫᒫᐄ.',
          title: 'ᒫᒫᐄ'
        },
        'challenge-assumptions': {
          body: 'ᐊᓂᔑᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐣᐣ ᐣᐣ [area]. ᐊᓂᔑᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'whats-missing': {
          body: 'ᐊᓂᔑᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [goal]? ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'decision-record': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [decision]: ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'second-opinion': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [plan or code]. ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'plan-my-day': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'summarize-thread': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ: ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'draft-reply': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [message]: ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        checklist: {
          body: 'ᐊᐣᐣ [goal] ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'meeting-notes': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'resume-work': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'find-open-todos': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ TODO, FIXME ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'recap-session': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [topic]: ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ'
        },
        'catch-up-changes': {
          body: 'ᐊᐣᐣ ᐊᑲᐣᐣ ᐊᐣᐣ ᐊᐣᐣ [date or commit] ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ ᐊᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐊᓯᔮᐣ'
        },
        'restore-context': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ [task] ᐣᐣᐣ ᐣᐣᐣ: ᐊᓂᔑᐣ ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ'
        },
        'code-review': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐣᐣᐣ ᐣᐣᐣ'
        },
        'implementation-plan': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ: ᐣᐣᐣ, ᐣᐣᐣ, ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐣᐣᐣ ᐣᐣᐣ'
        },
        'explain-this': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ: ᐣᐣᐣ, ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'write-tests': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'find-bug': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ [symptom]. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'tighten-diff': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'scaffold-feature': {
          body: 'ᐊᓂᔑᐣ [feature] ᐣᐣᐣ: ᐣᐣᐣ, ᐣᐣᐣ, ᐣᐣᐣ ᐊᓂᔑᐣ ᐣᐣᐣ. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'write-readme': {
          body: 'ᐊᓂᔑᐣ README ᐣᐣᐣ: ᐣᐣᐣ, ᐣᐣᐣ, ᐣᐣᐣ, ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ README'
        },
        'api-endpoint': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ [resource]: ᐣᐣᐣ, ᐣᐣᐣ, ᐣᐣᐣ ᐊᓂᔑᐣ ᐣᐣᐣ. ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'ui-component': {
          body: 'ᐊᓂᔑᐣ [component] ᐣᐣᐣ: ᐣᐣᐣ, ᐣᐣᐣ, ᐣᐣᐣ ᐊᓂᔑᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ UI ᐣᐣᐣ'
        },
        'sample-data': {
          body: 'ᐊᓂᔑᐣ ᐣᐣᐣ [entity]: ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ.',
          title: 'ᐊᓂᔑᐣ ᐣᐣᐣ ᐣᐣᐣ'
        },
        'rename-across': {
          body: '[old name] ᐊᓂᔥᐣ [new name] ᐊᐣᐄ ᐊᐣᐄ ᐊᐣᐄ, ᑕᐱᔥᐣ ᑕᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐊᐣᐄ ᐊᐣᐄ ᐊᐣᐄ ᐊᐣᐄ'
        },
        'extract-function': {
          body: '[block] ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'migrate-api': {
          body: '[call site] ᐣᐄᐣᐄ [new API]. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'update-deps': {
          body: '[dependency] ᐣᐄᐣᐄ ᐣᐄᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'format-pass': {
          body: '[path] ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'tour-codebase': {
          body: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ: ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'teach-concept': {
          body: '[concept] ᐣᐄᐣᐄ [related thing], ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'trace-dataflow': {
          body: '[value] ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'quiz-me': {
          body: '[topic] ᐣᐄᐣᐄ ᐣᐄᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'reading-list': {
          body: '[topic] ᐣᐄᐣᐄ ᐣᐄᐣᐄ: ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'profile-hotpath': {
          body: '[path or function] ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ᐣᐄᐣᐄ ᐣᐄᐣᐄ. ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'ᐣᐄᐣᐄ ᐣᐄᐣᐄ'
        },
        'cache-plan': {
          body: '[call] ᐣᐄᐣᐄ: ᐣᐄᐣᐄ, ᐣᐄᐣᐄ, ᐣᐄᐣᐄ ᐣᐄᐣᐄ.',
          title: 'Recover a broken state'
        },
        'query-tuning': {
          body: 'ᒫᑲᐣ [query] ᐊᓂᐣ ᐊᑲᐣ. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐣᐣᐣ [query]'
        },
        'bundle-size': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [bundle] ᐊᓂᐣ ᐊᑲᐣ [size] ᐊᓂᐣ ᐊᑲᐣ. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'set-tone': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [tone, e.g. blunt and short]. ᐊᓂᐣ ᐊᑲᐣ English.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'set-format': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'define-boundaries': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ: ᐊᓂᐣ ᐊᑲᐣ [do this], ᐊᓂᐣ ᐊᑲᐣ [do that]. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'remember-context': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ: [fact]. ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'explain-my-style': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'release-checklist': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [version]: ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'migration-plan': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [change]: ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'test-plan': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [feature]: ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'risk-register': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [plan] ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'rollback-plan': {
          body: 'ᐊᓂᐣ ᐊᑲᐣ [change]: ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ, ᐊᓂᐣ ᐊᑲᐣ.',
          title: 'ᐊᓂᐣ ᐊᑲᐣ ᐊᓂᐣ ᐊᑲᐣ'
        },
        'debug-repro': {
          body: 'Wawaamigizhi [bug] gichi-apiitig ane-gikendamigwad. Gikendamigwad gichi-apiitig nindaa-apiitig.',
          title: 'Wawaamigizhi apiitig'
        },
        'read-stacktrace': {
          body: 'Wawaamigizhi stack trace, aazhaawag gichi-apiitig, nindaa-apiitig gichi-apiitig.',
          title: 'Wawaamigizhi stack trace'
        },
        'flaky-test': {
          body: 'Gikendamigwad [test] waasa-apiitig: timing, shared state, aaniishii environment? Gikendamigwad, nindaa-apiitig.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'env-diff': {
          body: 'Wawaamigizhi [thing] aaniishii environment: versions, paths, env vars, permissions.',
          title: 'Wawaamigizhi environments'
        },
        'recover-state': {
          body: 'Aaniishii state: [symptom]. Gikendamigwad aaniishii intact, back it up, nindaa-apiitig.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Izhichigewininiwag',
    running: 'Izhichige',
    stop: 'Boogidin',
    dismiss: 'Maajaa',
    coding: {
      title: "Mazina'igan mitig",
      noBranch: 'Gaawiin mitigwaa',
      detached: 'gaa-maajaad',
      clean: "Bakina'igaade",
      changed: count => `${count} gii-aanji'igaade`,
      ahead: count => `${count} niigaan`,
      behind: count => `${count} naago`,
      review: 'Nandodan',
      close: "Gibaakwa'",
      openChanges: "Baakoda'an aanji-izhichigewinan",
      openFile: "Baakoda'an mazina'igan",
      stage: "Aabida'",
      unstage: "Mamoona'",
      stageAll: "Aabida' gakina",
      viewAsTree: 'Waabandan iwidi mitig',
      viewAsList: 'Waabandan iwidi list',
      revert: 'Giiwedan',
      revertAll: "Giiweda' gakina",
      revertConfirm:
        "Mamoona' aanji-izhichigewinan iwidi onowe mazina'igan, miinawaa giiweda' iwidi committed state? Gaawiin da-giiwedanzii.",
      revertAllConfirm:
        "Mamoona' gakina aanji-izhichigewinan miinawaa giiweda' mazina'iganan iwidi committed state? Gaawiin da-giiwedanzii.",
      staged: "Gii-aabida'igaade",
      noChanges: 'Gaawiin aanji-izhichigewinan',
      notRepo: 'Gaawiin git repository',
      noDiff: "Gaawiin diff ji-waabanda'ang",
      scopeUncommitted: 'Gaawiin gii-commitsinoon',
      scopeBranch: 'Onaabaniigan',
      scopeLastTurn: 'Turn gaa-boonaagoshkang',
      commit: 'Gichi-inendamowin',
      commitAndPush: 'Commit & nagadawin',
      commitPlaceholder: 'Ikidowin (Cmd+Enter ji-commit)',
      generateCommitMessage: 'Ozhitoon commit ikidowin',
      stopGenerating: "Booni' ozhitang",
      createPr: 'Ozhitoon PR',
      openPr: "Baakoda'an PR",
      ghMissing: "Aabida' GitHub CLI (gh), miinawaa mazinaakize ji-baakoda'ang PRs",
      agentShip: "Gagwedwe OpenAmer ji-baakoda'ang PR",
      agentShipPrompt:
        "Nandodan aanji-izhichigewinan noongom, commit miinawaa wewiib conventional-commit ikidowin, push branch, miinawaa baakoda'an pull request.",
      newBranch: 'Oshki branch',
      branchOffFrom: base => `Oshki branch iwidi ${base}`,
      switchTo: branch => `Aanji' iwidi ${branch}`,
      switchFailed: branch => `Gaawiin gii-aanji'sinoon iwidi ${branch}`,
      worktrees: 'Worktreeag'
    },
    background: count => `${count} iwidi background`,
    subagents: count => `${count}${count === 1 ? '' : 's'} subagents`,
    todos: (done, total) => `Izhichigewinan ${done}/${total}`,
    exit: code => `booni' ${code}`
  },
  modelPicker: {
    loadFailed: 'Gaawiin gii-odaapinanoon modeelag',
    noAuthenticatedProviders: 'Gaawiin gii-naagadawaasinoon providag.',
    proNeedsSubscription: 'Modeelag Pro atoonowag dibaakonigewin OpenAmer.',
    free: 'Miinigozi',
    freeTier: 'Miinigozi apatchigan',
    priceTitle: 'Pashkinewin / Mazinaakizowin dibaakonigewin million tokenag',
    wasPrice: 'gii-ayaamagad',
    title: 'Aanji-izhiwebadog model',
    current: 'noongom:',
    unknown: '(gaawiin gikendanziin)',
    search: 'Nandagikendan provideran miinawaa modelan...',
    noModels: 'Gaawiin modelan gii-mikosiin.',
    addProvider: 'Ashidaw provider',
    pro: "Gikinoo'amaage"
  },
  modelVisibility: {
    title: 'Modeelag',
    search: 'Nandodan modeelag',
    noAuthenticatedProviders: 'Gaawiin gii-naagadawaasinoon providag.',
    addProvider: 'Atoon provider…'
  },
  shell: {
    windowControls: 'Waasechigan dibaakonigewinan',
    paneControls: 'Paan dibaakonigewinan',
    appControls: 'Ap dibaakonigewinan',
    modelMenu: {
      search: 'Nandodan modeelag',
      noModels: 'Gaawiin modeelag gii-mikwendanzinoon',
      editModels: 'Aazhitoon modeelag…',
      refreshModels: 'Noozhitoon modeelag',
      fast: 'Wiikwad'
    },
    modelOptions: {
      noOptions: 'Gaawiin gaganoonadiwinan odo-modeel',
      options: 'Gaganoonadiwinan',
      thinking: 'Naanaagadawendam',
      fast: 'Wiikwad',
      effort: 'Nokiwin',
      minimal: 'Agajing',
      low: 'Bangi',
      medium: 'Naasaab',
      high: 'Ishpendag',
      xhigh: 'Gichi-ishpendag',
      max: 'Aapiji',
      ultra: 'Aapiji gichi',
      updateFailed: 'Modeel gaganoonadiwin gii-wanisinon',
      fastFailed: 'Wiikwad izhiwin gii-wanisinon'
    },
    gatewayMenu: {
      gateway: 'Ishkwaandem',
      connected: 'Mamawinidiwan',
      connecting: 'Mamawinidiwang',
      offline: 'Gaawiin mamawinidiisii',
      inferenceReady: 'Naanaagadawendamowin gii-ayaamagad',
      inferenceNotReady: 'Gaawiin naanaagadawendamowin gii-ayaasinoon',
      checkingInference: 'Nandodan inference',
      disconnected: "Gaawiin gii-mamawizhi'igaadesinoon",
      openSystem: "Baakoda'an system panel",
      connection: label => `Mamawizhi'ang: ${label}`,
      recentActivity: 'Izhichigewin gaa-boonaagoshkang',
      viewAllLogs: 'Waabandan gakina logs →',
      messagingPlatforms: 'Ikidowin platforms'
    },
    statusbar: {
      contextUsage: 'Dibaajimowin apachichigan',
      contextUsagePanel: {
        categories: {
          conversation: 'Giigidowin',
          memory: 'Mikwendamowin',
          rules: 'Inaakonigewin',
          skills: 'Nitaawichigewin',
          subagent_definitions: 'Aanike-wiijiiwaagan izhiwebadizowin',
          system_prompt: 'Izhichigewin ikidowin',
          tool_definitions: 'Apachichigan dibaajimowin',
          mcp: 'MCP'
        },
        empty: 'Gaawiin geyaabi dibaajimowin',
        loading: 'Bimishkaa maamawi…',
        title: 'Dibaajimowin apachichigan',
        percentFull: percent => `${percent}% gii-mooshkinamaagad`,
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: 'Pakaan dibaajimowin apachichigan maamawi',
      session: 'Anokiiwin',
      runtimeSessionElapsed: 'Gii-pi-izhise epiichi-anokiiwin',
      yoloOn:
        'YOLO izhi — gagwejitood naagotawin inaakonigewinan. Gizhiibiin ji-aabitaa-izhichiged. Shift+click izhi-gagwejitoon maamawi.',
      yoloOff:
        'YOLO gaawiin izhi — gizhiibiin ji-gagwejitood naagotawin inaakonigewinan. Shift+click izhi-gagwejitoon maamawi.',
      modelNone: 'Gaawiin',
      noModel: 'Gaawiin izhiwebizid',
      switchModel: 'Aanji-izhiwebizid',
      openModelPicker: 'Pakaan nandodamowin izhiwebizid',
      modelPinned: 'Gii-takobidoon; oshki giigidowinan apachitoowag odena Izhichigewin gaa-izhiwebak.',
      unknown: 'gaawiin gikendanzii',
      restart: 'aanji-maajii',
      update: 'oshki-izhitoon',
      updateInProgress: 'Oshki-izhichigewin aabide',
      commitsBehind: (count, branch) => `${count}${count === 1 ? '' : 's'} commits naago ${branch}`,
      desktopVersion: version => `OpenAmer Miziwe v${version}`,
      backendVersion: version => `Wiikobijigan v${version}`,
      clientLabel: version => `Wiindamaage v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Waasa: ${host}`,
      connectionCloud: host => `Ishpiming: ${host}`,
      connectionCloudTooltip: host => `Gii-mamawizhi'igaade iwidi OpenAmer Cloud ${host} · dazhimaage ji-ganawendaman`,
      connectionSshTooltip: host => `Gii-mamawizhi'igaade iwidi SSH ${host} · dazhimaage ji-ganawendaman`,
      connectionRemoteTooltip: host => `Gii-mamawizhi'igaade iwidi remote backend ${host} · dazhimaage ji-ganawendaman`,
      backendLabel: version => `wiikobijigan v${version}`,
      commit: sha => `gichi-inendamowin ${sha}`,
      branch: branch => `onaabaniigan ${branch}`,
      closeCommandCenter: "Gibaakwa' Command Center",
      openCommandCenter: "Baakoda'an Command Center",
      showTerminal: 'Waabandan terminal',
      hideTerminal: 'Kagaanoon terminal',
      gateway: 'Miikana',
      gatewayReady: 'biijigaade',
      gatewayNeedsSetup: 'aabide setup',
      gatewayChecking: 'nandodan',
      gatewayConnecting: "mamawizhi'ang",
      gatewayOffline: 'gaawiin aabidesinoon',
      gatewayRestarting: 'aanji-maajii-izhichigaade…',
      gatewayTitle: 'OpenAmer inference gateway izhinaagowin',
      agents: 'Ozhiitaag',
      closeAgents: "Gibaakwa' agents",
      openAgents: "Baakoda'an agents",
      subagents: count => `${count}${count === 1 ? '' : 's'} subagents`,
      failed: count => `${count} gii-wanichige`,
      running: count => `${count} izhichige`,
      cron: 'ᑯᓐ',
      openCron: "Baakoda'an cron jobs",
      webhooks: 'ᐌᐱᐦᐅᑯᐠ',
      openWebhooks: "Baakoda'an webhooks",
      starmap: 'Gikendamowin graph',
      openStarmap: "Baakoda'an gikendamowin graph",
      turnRunning: 'Izhichige',
      currentTurnElapsed: 'Noongom turn gii-ishkwaa apii',
      modelTitle: (provider, model) => `Gikinoo'amaagewin · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'Mode naaskawaadiwin',
      ariaLabel: mode => `Mode naaskawaadiwin: ${mode}`,
      manual: 'Giin-izhichige',
      manualDescription: 'Gagwedwe iwidi izhichigewinan gaa-aabidesig naaskawaadiwin',
      smart: 'Nibwaakaawin',
      smartDescription: 'Wiin-nandodan izhichigewinan, miinawaa gagwedwe apii aabidesig',
      off: 'Aabidesinoon',
      offDescription: 'Izhichige gaawiin naaskawaadiwin prompts'
    }
  },
  rightSidebar: {
    aria: 'Gichinik asedaabik',
    panelsAria: "Gichinik asedaabik mazina'iganan",
    files: "Mazina'igan izhichigewin",
    noFolderSelected: "Gaawiin gii-ozhibii'an mazina'igan",
    changeCwdTitle: "Aanji-izhichige anokiiwin mazina'igan",
    remotePickerTitle: "Nandotam waasa mazina'igan",
    remotePickerDescription: "Ganawendan mazina'iganan gaa-mamawiniged backend.",
    remotePickerSelect: "Ozhibii'an mazina'igan",
    openFolder: "Pakaan mazina'igan",
    refreshTree: 'Oshki-izhichige mitig',
    collapseAll: "Aabitaa-izhichige mazina'iganan",
    previewUnavailable: 'Gaawiin nanaagadawendamowin',
    noProjectTitle: 'Gaawiin anokiiwin',
    noProjectBody: "Pakaan anokiiwin ji-ganawendaman mazina'iganan ji-nanaagadawendaman aanji-izhichigewinan.",
    noProjectOpen: 'Gaawiin pakaan anokiiwin',
    noDiffs: 'Gaawiin aanji-izhichigewinan',
    unreadableTitle: 'Gaawiin gikendaagwad',
    terminal: 'Akinoomaage',
    folderTip: cwd => `${cwd} — dazhimaage ji-aanji'ang mazina'iganiiwin`,
    couldNotPreview: path => `Gaawiin gii-waabanda'igaadesinoon ${path}`,
    unreadableBody: error => `Gaawiin gii-agindanzii onowe mazina'iganiiwin (${error}).`,
    emptyTitle: 'Gaawiin gegoo',
    emptyBody: "Gaawiin gegoo iwidi onowe mazina'iganiiwin.",
    treeErrorTitle: 'Mitig wanichigewin',
    treeErrorBody: "Gii-wanichige mazina'igan mitig apii waabanda'ang onowe mazina'iganiiwin.",
    tryAgain: 'Gegwejin miinawaa',
    loadingTree: "Bidoode mazina'igan mitig",
    loadingFiles: "Bidoode mazina'iganan",
    terminalHide: 'Kagaanoon terminal',
    terminalsAria: 'Terminalan',
    terminalNew: 'Oshki terminal',
    terminalCloseOthers: "Gibaakwa' agoding",
    terminalCloseAll: "Gibaakwa' gakina",
    addToChat: "Aabida' iwidi ikidowin"
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini modelan',
        description: 'Google Gemini modelan gii-izhi-odaapinang.'
      },
      xai: {
        short: 'Grok modelan',
        description: 'xAI Grok modelan gii-izhi-odaapinang.'
      },
      local: {
        short: 'gidizhi-ganawendang',
        description:
          'OpenAmer izhi-ganawendan dazhiikang gaye gidizhi-ganawendang OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      },
      fireworks: {
        short: "direct gikinoo'amaagewin API",
        description: "Direct access iwidi gikinoo'amaagewinan iwidi Fireworks AI."
      },
      openrouter: {
        short: "bezhig key, niibowa gikinoo'amaagewinan",
        description: "Niibowa gikinoo'amaagewinan iwidi bezhig key. Mino default iwidi oshki installs."
      },
      openai: {
        short: "GPT-class gikinoo'amaagewinan",
        description: "Direct access iwidi OpenAI gikinoo'amaagewinan."
      }
    },
    backToSignIn: 'Giiwedan izhi-odaapinige',
    getKey: 'Naadag gashkibidaagan',
    replaceCurrent: 'Aanji-izhiwebadog noongom gikendaasowin',
    pasteApiKey: 'Ashange API gashkibidaagan',
    localApiKeyPlaceholder: 'API gashkibidaagan (gaa-dibishkoon — eta go giishpin gida-endpoint naadamaaged)',
    couldNotSave: 'Gaawiin gii-ganawendanziin gashkibidaagan.',
    connecting: 'Gii-izhi-maamawidoong',
    update: 'Aanji-izhiwebadog',
    flowSubtitles: {
      pkce: 'Gidaa-open browser izhi-odaapinige, miinawaa giiwedan omaa',
      device_code: 'Gidaa-open verification page in browser — OpenAmer gii-izhi-maamawidoon',
      external: 'Izhi-odaapinige bezhig in terminal, miinawaa giiwedan chat'
    },
    signInFailed: 'Gaawiin gii-izhi-odaapinigosiin. Miinawaa ganoonidi.',
    pickDifferentProvider: 'Naabidaw aanind provider',
    authorizeThere: 'Ogii-izhi-dazhiikanaawaa OpenAmer.',
    copyAuthCode: "Ozhibii'an authorization code miinawaa ashange naashi.",
    pasteAuthCode: 'Ashange authorization code',
    reopenAuthPage: 'Miinawaa open authorization page',
    reopenSignInPage: 'Miinawaa open izhi-odaapinige page',
    waitingAuthorize: 'Gii-kanoonaaz gii-izhi-dazhiikaman...',
    signedIn: 'Ni-gii-izhi-odaapinige',
    reopenVerification: 'Miinawaa open verification page',
    copy: "Ozhibii'an",
    defaultModel: 'Gaa-izhiwebadog model',
    freeTier: "Gaa-diba'iged tier",
    free: "Gaa-diba'iged",
    change: 'Aanji-izhiwebadog',
    startChatting: 'Maajitaa',
    headerTitle: 'Maajii-izhichigedon iwidi OpenAmer Agent',
    headerDesc: "Mamawizhi' bezhig model ozhitood ji-maajii-ikidoyin. Niibowa options bezhig dazhimaage.",
    preparingInstall: 'Ishkwaa OpenAmer install. Wewiib eta apii nitam izhichigeng.',
    starting: 'Maajii-izhichigaade OpenAmer…',
    lookingUpProviders: 'Nandodan ozhitoodag...',
    collapse: "Aabaakoda'",
    otherProviders: 'Agoding ozhitoodag',
    haveApiKey: 'Aabide niin API key',
    chooseLater: 'Da-onadin ozhitood naago',
    recommended: 'Gii-naanaagadawendam',
    connected: "Gii-mamawizhi'igaade",
    featuredPitch:
      "Bezhig subscription, 300+ frontier gikinoo'amaagewinan — gii-naanaagadawendam ji-izhichiged OpenAmer",
    fireworksPitch: "Direct model API — frontier gikinoo'amaagewinan iwidi Fireworks",
    openRouterPitch: "Bezhig key, niibowa gikinoo'amaagewinan — mino default",
    startingSignIn: provider => `Maajii-izhichige mazinaakizigewin iwidi ${provider}...`,
    verifyingCode: provider => `Nandodan giin code iwidi ${provider}...`,
    connectedProvider: provider => `Gii-mamawizhi'igaade ${provider}`,
    connectedPicking: provider => `Gii-mamawizhi'igaade ${provider}. Onadin default gikinoo'amaagewin...`,
    signInWith: provider => `Mazinaakize ${provider}`,
    openedBrowser: provider => `Gii-baakoda'ang ${provider} iwidi giin browser.`,
    autoBrowser: provider =>
      `Gii-baakoda'ang ${provider} iwidi giin browser. Naaskawaa OpenAmer iwidi, miinawaa da-mamawizhi'igaadeyeg wiin — gaawiin gegoo ji-ozhibii'ang.`,
    externalPending: provider =>
      `${provider} mazinaakize iwidi wiin CLI. Izhichige onowe command iwidi terminal, miinawaa bi-giiwedan, miinawaa onadin “Gii-mazinaakize”:`,
    deviceCodeOpened: provider => `Gii-baakoda'ang ${provider} iwidi giin browser. Ozhibii'an onowe code iwidi:`,
    pro: "Gikinoo'amaage",
    price: (input, output) => `${input} bidoode / ${output} mamoona'igaade per Mtok`,
    docs: provider => `${provider} mazina'iganan`
  },
  preview: {
    overwrite: "Giiyaabi ozhibii'an",
    discardReload: 'Webinan & maajitaan',
    console: {
      deselect: 'Webinan gaa-dibaabandang',
      select: 'Dibaabandan owe dibaajimowin',
      copyFailed: 'Gaawiin gii-kopii-gaadesinoon console-izhiwebad',
      copyEntry: 'Kopii owe dibaajimowin',
      sendEntry: 'Azhiwin owe ji-gaagiidoowin',
      resize: 'Gidagoo niigaanin console',
      title: 'Niigaanin Console',
      sendToChat: 'Azhiwin ji-gaagiidoowin',
      copySelected: 'Kopii gaa-dibaabandang ji-clipboard',
      copyAll: 'Kopii getin ji-clipboard',
      copy: 'Kopii',
      clear: "Biina'andoon",
      empty: 'Gaawiin gegoo console dibaajimowinan',
      promptHeader: 'Niigaanin console:',
      sentTitle: 'Gii-azhiwewin gaagiidoowin',
      messages: count => `${count} console ikidowinan`,
      selected: count => `${count} gii-onadindeg`,
      sentMessage: count => `${count}${count === 1 ? 'y' : 'ies'} log entries aabide iwidi ozhibii'igewin`
    },
    web: {
      appFailedToBoot: 'Niigaanin app gii-maajitaasinoon',
      serverNotFound: 'Server gii-mikosiinoon',
      failedToLoad: 'Niigaanin gii-biindigesisinoon',
      tryAgain: 'Miinawaa andodan',
      restarting: 'OpenAmer maajitaawaan...',
      askRestart: 'Gagwejim OpenAmer ji-maajitaad server',
      restartingTitle: 'Maajitaawaan niigaanin server',
      restartingMessage: 'OpenAmer aniikishkaw. Nabwaach niigaanin console.',
      restartFailed: 'Server gii-maajitaasinoon',
      hideConsole: 'Gaachinaan niigaanin console',
      showConsole: 'Wabandaan niigaanin console',
      hideDevTools: 'Gaachinaan niigaanin DevTools',
      openDevTools: 'Gibiinaan niigaanin DevTools',
      unknownError: 'Gaawiin gikendanziin aakoziwin',
      restartedTitle: 'Niigaanin server gii-maajitaa',
      reloadingNow: 'Maajitaan niigaanin noongom.',
      restartFailedTitle: 'Niigaanin gii-maajitaasinoon',
      restartFailedMessage: 'OpenAmer gii-maajitaasinoon server',
      stillWorking: 'OpenAmer aniikishkaw, gaawiin maajitaa-izhiwebad. Server command gii-ayaamagad niigaan.',
      workspaceReloading: 'Workspace gii-aabadak; maajitaan niigaanin',
      moduleMimeDescription:
        'Module scripts gii-ayaawag giiwaniji MIME type. Akawe static file server gii-ayaamagad Vite/React app, gaawiin project dev server.',
      unreachableDescription: 'Gaawiin gii-ayaasiinoon niigaanin page.',
      fallbackTitle: 'Niigaanin',
      lookingRestart: taskId => `Nandodan OpenAmer preview server ji-aanji-maajii-izhitoojin (${taskId})`,
      startRestartFailed: message => `Gaawiin gii-maajii-izhitoonsinoon server restart: ${message}`,
      finishedRestarting: message =>
        `Gii-ishkwaa OpenAmer aanji-maajii-izhitoon preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Gaawiin gii-minozhiwebsii server restart: ${message}`,
      fileChanged: url => `Gii-aanji-izhichigaade mazina'igan, bidoode preview miinawaa: ${url}`,
      filesChanged: (count, url) => `${count} mazina'igan aanji-izhichigewinan, bidoode preview miinawaa: ${url}`,
      watchFailed: message => `Gaawiin gii-ganawendanzii preview mazina'igan: ${message}`,
      loadFailedConsole: (code, message) => `Gaawiin gii-bidoodesinoon${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Baakoda'an ${url}`
    },
    tab: 'Waabandan iwidi',
    closeTab: label => `Gibaakwa' ${label}`,
    closeOthers: "Gibaakwa' agoding",
    closeToRight: "Gibaakwa' gichinameyiing",
    closeAll: "Gibaakwa' gakina",
    closePane: "Gibaakwa' preview pane",
    loading: 'Bidoode preview',
    unavailable: 'Gaawiin aabidesinoon preview',
    opening: "Baakoda'ang...",
    hide: 'Kagaanoon',
    openPreview: "Baakoda'an preview",
    openInBrowser: "Baakoda'an iwidi browser",
    linkHint: 'Cmd/Ctrl-dazhimaage iwidi preview pane',
    sourceLineTitle: "Dazhimaage ji-onadaman · shift-dazhimaage ji-mamoona'ang · drag iwidi ozhibii'igewin",
    source: "MAZINA'IGAN",
    renderedPreview: "WAABANDA'IWIN",
    diff: "Oshki-mazina'igan",
    unknownSize: 'gaawiin gikendanzii minik',
    binaryTitle: "Binary mazina'igan gaa-izhinizowang onowe",
    binaryBody: label => `Waabanda'ang ${label} daa-waabandan mazina'igan gaa-agindanzii.`,
    largeTitle: "Niibowa onowe mazina'igan",
    largeBody: (label, size) => `Niibowa ${label} — ${size}. OpenAmer da-waabandan eta nitam 512 KB.`,
    previewAnyway: 'Waabandan iwidi eta',
    truncated: "Waabanda'iwin nitam 512 KB.",
    noInlineTitle: 'Gaawiin inline preview',
    noInlineBody: mimeType => `${mimeType || 'This file type'} daa-aabida'igaade iwidi context.`,
    edit: 'Aanji-izhitoon',
    editing: 'Aanji-izhitoon',
    unsavedChanges: 'Gaawiin gii-ganawendamasinoon aanji-izhichigewinan',
    saveFailed: message => `Gaawiin gii-ganawendamasinoon: ${message}`,
    diskChangedTitle: "Gii-aanji-izhichigaade mazina'igan iwidi disk",
    diskChangedBody:
      "Gii-aanji-izhichigaade onowe mazina'igan naago gaa-baakoda'ang. Aanji-aabida' giin version, odoon mamoona' giin aanji-izhichigewinan miinawaa bidoode miinawaa?"
  },
  common: {
    apply: "Aabida'",
    back: 'Giiwedan',
    save: 'Ganawendan',
    saving: 'Ganawendaman…',
    cancel: "Booni'",
    change: "Aanji'",
    choose: 'Onadin',
    clear: "Bakina'",
    close: "Gibaakwa'",
    collapse: "Aabaakoda'",
    confirm: 'Naaskawaadan',
    connect: "Mamawizhi'",
    connecting: "Mamawizhi'ang",
    continue: 'Aanike',
    copied: "Gii-ozhibii'igaade",
    copy: "Ozhibii'an",
    copyFailed: "Gaawiin gii-ozhibii'igaadesinoon",
    delete: 'Gaasiinan',
    docs: "Mazina'iganan",
    done: 'Izhichigaade',
    error: 'Wanichigewin',
    expand: "Baakoda'",
    failed: 'Gii-wanichige',
    formatJson: 'Izhitoon JSON',
    free: 'Gadoonzosii',
    loading: 'Bidoode…',
    notSet: 'Gaawiin gii-aabidaadesinoon',
    refresh: 'Aanji-izhichigaade',
    remove: "Mamoona'",
    replace: "Aanji-aabida'",
    retry: 'Aanji-gegwejiwe',
    run: 'Izhichige',
    send: 'Nagadawin',
    set: 'Izhitoon',
    skip: 'Aazhawi',
    update: 'Oshki-izhitoon',
    tryHint: term => `Gegwejin “${term}”`,
    on: 'Aabide',
    off: 'Aabidesinoon'
  },
  fileMenu: {
    revealFinder: 'Waabandan iwidi Finder',
    revealExplorer: 'Waabandan iwidi File Explorer',
    revealFileManager: "Baakoda'an mazina'iganiiwin gaa-izhi-ayaamagak",
    revealInSidebar: "Waabandan iwidi mazina'iganii-mitig",
    copyPath: "Ozhibii'an izhiwin",
    copyRelativePath: "Ozhibii'an besho-izhiwin",
    rename: 'Aanji-izhinikaazan…',
    delete: 'Gaasiinan',
    renameTitle: 'Aanji-izhinikaazan',
    renameLabel: 'Oshki izhinikaazowin',
    deleteTitle: name => `Gaasiinan ${name}?`,
    deleteBody: 'Da-aabajichigaade iwidi Trash — da-giiwedan iwidi miinawaa.',
    pathCopied: "Gii-ozhibii'igaade izhiwin"
  },
  boot: {
    ready: 'OpenAmer Desktop biijigaade',
    desktopBootFailedWithMessage: message => `Gaawiin gii-maajii-izhichigesinoon desktop: ${message}`,
    steps: {
      connectingGateway: "Mamawizhi'ang live desktop gateway",
      loadingSettings: 'Bidoode izhichigewinan OpenAmer',
      loadingSessions: 'Bidoode wiindamaagewinan gaa-boonaagoshkang',
      startingDesktopConnection: "Maajii-mamawizhi'ang desktop",
      startingOpenAmerDesktop: 'Maajii-izhichigaade OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Gii-booni-izhichige OpenAmer background process.',
      backgroundExitedDuringStartup: 'Gii-booni-izhichige OpenAmer background process apii gaa-maajii-izhichigeng.',
      backendStopped: 'Gii-booni-izhichige backend',
      desktopBootFailed: 'Gaawiin gii-maajii-izhichigesinoon desktop',
      gatewayConnectionLost: 'Gii-wanishin gateway connection',
      gatewaySignInRequired: 'Mazinaakizige apii gateway',
      ipcBridgeUnavailable: 'IPC bridge gaawiin aabidesinoon.'
    },
    failure: {
      title: 'Gaawiin gii-maajii-izhichigesinoon OpenAmer',
      description:
        'Gaawiin gii-bi-dagoshing background gateway. Gegwejin bezhig onowe wiidookawinan. Gaawiin maa gegoo gaasiinang giin wiindamaagewinan odoon izhichigewinan.',
      remoteTitle: 'Aabide mazinaakizigewin apii remote gateway',
      remoteDescription:
        "Gii-ishkwaa giin remote gateway wiindamaagewin. Aanji-mazinaakizige ji-mamawizhi'ang miinawaa. Gaawiin maa gegoo gaasiinang giin wiindamaagewinan odoon izhichigewinan.",
      retry: 'Aanji-gegwejiwe',
      repairInstall: 'Nashkitoons install',
      useLocalGateway: "Aabida' local gateway",
      gatewaySettings: 'Izhichigewinan gateway',
      back: 'Giiwedan',
      openLogs: "Baakoda'an log",
      repairHint: 'Nashkitoons aanji-izhichige installer, miinawaa daa-niibowa apii apii oshki mazinaabikiiwin.',
      remoteSignInHint: signInLabel =>
        `Giiwedan iwidi gii-ganawendamang remote browser session, miinawaa baakoda'an ${signInLabel}. Aabida' local gateway ji-aanjitooyin iwidi bundled backend.`,
      signOutAndSignIn: 'Giiwedan miinawaa mazinaakizige',
      remoteFailureHint:
        'Nandodan gateway URL miinawaa mazinaakizigewin iwidi Izhichigewinan gateway, odoon aanjin iwidi local gateway.',
      hideRecentLogs: 'Kagaanoon log gaa-boonaagoshkang',
      showRecentLogs: 'Waabandan log gaa-boonaagoshkang',
      signedInTitle: 'Gii-mazinaakizige',
      signedInMessage: "Aanji-mamawizhi'ang iwidi remote gateway…",
      signInIncompleteTitle: 'Gaawiin gii-ishkwaasinoon mazinaakizigewin',
      signInIncompleteMessage: "Gii-gibaakwa'igaade login waasechigan apii gaa-boonaagoshkang mazinaakizigewin.",
      signInFailed: 'Gaawiin gii-izhichigesinoon mazinaakizigewin',
      signInToRemoteGateway: 'Mazinaakizige iwidi remote gateway',
      signInWithProvider: provider => `Mazinaakizige ${provider}`,
      identityProvider: 'giin identity provider'
    }
  },
  notifications: {
    region: 'Nagishkawaawinan',
    hide: 'Kagaanoon',
    show: 'Waabandan',
    more: count => `Miinawaa ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: "Bakina' gakina",
    dismiss: "Booni' nagishkawaawin",
    details: 'Gikendamowinan',
    copyDetail: "Ozhibii'an gikendamowin",
    copyDetailFailed: "Gaawiin gii-ozhibii'igaadesinoon nagishkawaawin gikendamowin",
    backendOutOfDateTitle: 'Backend gete',
    backendOutOfDateMessage:
      'Gete OpenAmer backend iwedi desktop build, miinawaa daa-gaawiin minozhiwebsii. Oshki-izhitoon ji-naaskawaadiziyang.',
    installMethodUnsupportedTitle: 'Gaawiin naaskawaadizisinoon install method',
    updateOpenAmer: 'Oshki-izhitoon OpenAmer',
    updateReadyTitle: 'Oshkitoonsowin biijigaade',
    updateReadyMessage: count => `Miinawaa ${count}${count === 1 ? '' : 's'} oshki aanji-izhichigewinan bi-dagoshing.`,
    seeWhatsNew: 'Waabandan oshki gegoo',
    errors: {
      elevenLabsNeedsKey: "ElevenLabs STT aabida' ELEVENLABS_API_KEY.",
      elevenLabsRejectedKey: 'Gaawiin gii-naaskawaasinoon ElevenLabs API key (401).',
      gatewayAuthFailed: 'Gaawiin gii-minozhiwebsii gateway authentication — nandodan giin API_SERVER_KEY.',
      methodNotAllowed:
        'Gaawiin gii-naaskawaasinoon desktop backend iwedi request (405 Method Not Allowed). Gegwejin maajii-izhitoon OpenAmer Desktop miinawaa.',
      microphonePermission: 'Gaawiin gii-naaskawaasinoon microphone permission.',
      openaiRejectedApiKey: 'Gaawiin gii-naaskawaasinoon OpenAI API key.',
      openaiRejectedApiKeyWithStatus: status =>
        `Gaawiin gii-naaskawaasinoon OpenAI API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: "OpenAI TTS aabida' VOICE_TOOLS_OPENAI_KEY odoon OPENAI_API_KEY."
    },
    voice: {
      configureSpeechToText: 'Izhitoon speech-to-text ji-aabajitooyin voice mode.',
      couldNotStartSession: 'Gaawiin gii-maajii-izhichigesinoon voice wiindamaagewin',
      microphoneAccessDenied: 'Gaawiin gii-naaskawaasinoon microphone.',
      microphoneConstraintsUnsupported:
        'Gaawiin naaskawaadizisinoon microphone constraints apii onowe mazinaabikiiwin.',
      microphoneFailed: 'Gaawiin gii-minozhiwebsii microphone',
      microphoneInUse: 'Aabajichigaade microphone iwidi agoding app.',
      microphonePermissionDenied: 'Gaawiin gii-naaskawaasinoon microphone permission.',
      microphoneStartFailed: 'Gaawiin gii-maajii-izhichigesinoon microphone recording.',
      microphoneUnsupported: 'Gaawiin naaskawaadizisinoon microphone recording apii onowe runtime.',
      noMicrophone: 'Gaawiin gii-mikwasiinoon microphone.',
      noSpeechDetected: 'Gaawiin gii-noondaagwasinoon ikidowin.',
      playbackFailed: 'Gaawiin gii-minozhiwebsii voice playback',
      recordingFailed: 'Gaawiin gii-minozhiwebsii voice recording',
      transcriptionFailed: 'Gaawiin gii-minozhiwebsii voice transcription',
      transcriptionUnavailable: 'Gaawiin aabidesinoon voice transcription apii noongom.',
      tryRecordingAgain: 'Gegwejin recording miinawaa.',
      unavailable: 'Gaawiin aabidesinoon voice'
    },
    native: {
      approvalTitle: 'Aabide naaskawaadiwin',
      approveAction: 'Naaskawaa',
      rejectAction: 'Gaawiin-inan',
      inputTitle: "Aabide ozhibii'igewin",
      inputBody: 'OpenAmer bi-ganoonigoo apii ikidoyin.',
      turnDoneTitle: 'Gii-ishkwaa OpenAmer',
      turnDoneBody: 'Biijigaade ikidowin.',
      turnErrorTitle: 'Gaawiin gii-minozhiwebsii turn',
      backgroundDoneTitle: 'Gii-ishkwaa background task',
      backgroundFailedTitle: 'Gaawiin gii-minozhiwebsii background task',
      creditsTitle: 'Zhooniyaa'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering aabide — remote display gii-mikwasiinoon (${reason}). GPU acceleration gaawiin aabidesinoon ji-ganawendamang flickering.`
  },
  billingBlock: {
    titleOpenamer: 'Gaawiin zhooniyaa OpenAmer',
    titleProvider: provider => `Gaawiin zhooniyaa — ${provider}`,
    fallbackMessage: "Gaawiin zhooniyaa giin account. Aabida' zhooniyaa ji-aanikeng.",
    openBilling: "Baakoda'an billing",
    addCredits: "Aabida' zhooniyaa",
    dismiss: "Booni'"
  },
  titlebar: {
    hideSidebar: 'Kagaanoon ashkwaachigan',
    showSidebar: 'Waabandan ashkwaachigan',
    search: 'Nandodan',
    searchTitle: "Nandodan wiindamaagewinan, waabanda'iwinan, miinawaa izhichigewinan",
    swapSidebarSides: 'Aanji-izhitoons ashkwaachiganan',
    swapSidebarSidesTitle: "Aanji-izhitoons wiindamaagewinan agamiing miinawaa mazina'igan ashkwaachigan agamiing",
    hideRightSidebar: 'Kagaanoon ashkwaachigan gichinameyiing',
    showRightSidebar: 'Waabandan ashkwaachigan gichinameyiing',
    muteHaptics: "Booni' haptics",
    unmuteHaptics: 'Maajii-izhitoon haptics',
    openSettings: "Baakoda'an izhichigewinan",
    openStarmap: "Baakoda'an memory graph",
    openKeybinds: 'Wewiib-izhiwinan keyboard',
    layoutEditor: 'Aanji-izhitoowin',
    layoutEditorTitle: "Aanji-izhitoowin — Cmd-dazhimaage ji-giiweda'ang layout",
    minimize: 'Agaawaatoo',
    maximize: 'Gichi-ayaatoo',
    closeWindow: 'Giiwebin'
  },
  skills: {
    tabSkills: 'Gikendaasowinan',
    tabToolsets: 'ᐊᒧᐣᐣᐣ',
    tabMcp: 'MCP',
    tabHub: 'Nandodan hub',
    all: 'Gakina',
    searchSkills: 'Nandodan gikendaasowinan...',
    searchToolsets: 'Nandodan tools...',
    refresh: 'Aanji-izhichigaade gikendaasowinan',
    refreshing: 'Aanji-izhichigaade gikendaasowinan',
    loading: 'Bidoode capabilities...',
    noSkillsTitle: 'Gaawiin gikendaasowinan gii-mikwasiinoon',
    noSkillsDesc: 'Gegwejin nandodaman niibowa, odoon agoding category.',
    noToolsetsTitle: 'Gaawiin toolsets gii-mikwasiinoon',
    noToolsetsDesc: 'Gegwejin nandodaman niibowa.',
    noDescription: 'Gaawiin wiindamaagewin.',
    configured: 'Gii-izhichigaade',
    needsKeys: 'Aabide keys',
    visionModelHint:
      "Vision aabida' giin auxiliary model configuration — mazinaabii'igan gikinoo'amaagewin onadamaage iwidi, gaawiin per-provider omaa.",
    visionModelLink: "Onadin vision gikinoo'amaagewin iwidi Izhichigewinan → Gikinoo'amaagewinan",
    toolsetsEnabled: (enabled, total) => `Aabide ${enabled}/${total} toolsets`,
    configureToolset: label => `Izhitoon ${label}`,
    toggleToolset: label => `Aanji-izhitoon ${label} toolset`,
    skillsLoadFailed: 'Gaawiin gii-bidoodesinoon gikendaasowinan',
    toolsetsRefreshFailed: 'Gaawiin gii-aanji-izhichigaadesinoon toolsets',
    skillEnabled: "Gii-aabida'igaade gikendaasowin",
    skillDisabled: "Gii-booni'igaade gikendaasowin",
    toolsetEnabled: "Gii-aabida'igaade toolset",
    toolsetDisabled: "Gii-booni'igaade toolset",
    appliesToNewSessions: name => `${name} aabichigaade iwidi oshki wiindamaagewinan.`,
    failedToUpdate: name => `Gaawiin gii-oshki-izhitoonsinoon ${name}`,
    sortMostUsed: 'Niibowa aabajichigaade',
    sortAlpha: 'A–Z gikendaasowinan',
    sortMostUsedDesc: '↓ Niibowa aabajichigaade',
    sortLeastUsedAsc: '↑ Bangii aabajichigaade',
    enableAll: "Aabida' gakina",
    disableAll: "Booni' gakina",
    disableUnused: "Booni' gaa-aabajichigaadesig",
    bulkUpdated: count =>
      `Gii-oshki-izhichigaade ${count} ${count === 1 ? 'item' : 'items'} iwidi oshki wiindamaagewinan.`,
    bulkNoChange: "Gaawiin gegoo ji-aanji'ang.",
    usageCount: count => `aabajichigaade ${count}×`,
    provenance: {
      agent: 'Gii-gikendam',
      bundled: 'Gaa-aabideg',
      hub: 'ᐄᐣ'
    },
    emptyNoneFound: noun => `Gaawiin ${noun} gii-mikwasiinoon`,
    emptyNothingMatches: query => `Gaawiin gegoo naaskawaadizisinoon “${query}”.`,
    emptyNoneAvailable: noun => `Gaawiin ${noun} aabidesinoon apii noongom.`,
    changesApplyNewSessions: 'Aanji-izhichigewinan aabichigaade iwidi oshki wiindamaagewinan.',
    skillUpdated: 'Gii-oshki-izhichigaade gikendaasowin',
    edit: 'Aanji-izhitoon',
    archive: 'Ganawendan',
    skillArchivedTitle: 'Gii-ganawendam gikendaasowin',
    skillArchivedMessage: "Daa-giiweda' iwidi openamer curator restore.",
    hub: {
      searchPlaceholder: 'Nandodan skill hub',
      search: 'Nandodan',
      searching: 'Nandodan...',
      connectingHubs: "Mamawizhi'ang skill hubs...",
      connectedHubs: "Gii-mamawizhi'igaade hubs:",
      featured: "Gikendaasowinan gaa-waabanda'igaadeg",
      landingHint:
        'Nandodan hub ji-nandodamang installable skills iwidi official index, GitHub, miinawaa community sources.',
      noResults: 'Gaawiin gikendaasowinan gii-mikwasiinoon iwidi hub.',
      resultCount: (count, ms) => `Aabide ${count}${count === 1 ? '' : 's'} results${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Gii-ishkwaa apii: ${sources}`,
      installed: "Gii-aabida'igaade",
      install: "Aabida'",
      installing: "Aabida'ang...",
      uninstall: "Mamoona'",
      uninstalling: "Mamoona'ang...",
      updateAll: "Oshki-izhitoon gaa-aabida'igaadeg",
      updating: 'Oshki-izhitoon...',
      preview: 'Waabandan iwidi',
      scan: 'Nandodan',
      scanning: 'Nandodan...',
      close: "Gibaakwa'",
      files: "Mazina'iganan",
      noReadme: 'Gaawiin SKILL.md preview iwidi onowe gikendaasowin.',
      trust: {
        builtin: 'gaa-aabideg',
        trusted: 'gii-naaskawaadizid',
        community: "mamawizhi'idiwin"
      },
      verdictSafe: 'Minozhiwebak',
      verdictCaution: 'Ganawendan',
      verdictDangerous: 'Maji-izhiwebak',
      policyAllow: "Naaskawaadiziwag aabida'ang",
      policyAsk: "Nandodan iwidi aabida'ang",
      policyBlock: "Gii-gibaakwa'igaade aabida'ang iwidi policy",
      findings: count => `${count}${count === 1 ? '' : 's'} gikendamowinan`,
      noFindings: 'Gaawiin security gikendamowinan.',
      installStarted: name => `Aabida'ang ${name}...`,
      uninstallStarted: name => `Mamoona'ang ${name}...`,
      updateStarted: "Oshki-izhitoon gaa-aabida'igaadeg gikendaasowinan...",
      actionFailed: 'Gaawiin gii-minozhiwebsii gikendaasowin izhichigewin',
      actionLog: 'Log izhichigewin',
      loadFailed: 'Gaawiin gii-bidoodesinoon skill hub',
      previewFailed: 'Gaawiin gii-minozhiwebsii gikendaasowin preview',
      scanFailed: 'Gaawiin gii-minozhiwebsii security scan',
      searchFailed: 'Gaawiin gii-minozhiwebsii hub nandodamowin'
    },
    tabPlugins: 'Plugin-animigiiyag',
    searchPlugins: 'Plugin-animigiiyag gichi-waabamigewin...',
    pluginsCount: n => `${n} ᐱᐣᐣᐣ`,
    pluginsEmptyTitle: 'Plugin-animigiiyag gaa-waabamigewin nishk',
    pluginsEmptyDesc:
      'Git repository-gichigamig nishk-izhi-install-igewin — agent plugin-animigiiyag nishk-izhi-waabamigewin gaa-izhi-enabled-igewin.',
    pluginsNoMatch: 'Plugin-animigiiyag nishk-izhi-waabamigewin',
    pluginsLoadFailed: 'Plugin-animigiiyag gaa-izhi-load-igewin nishk',
    pluginsInstall: 'ᐊᑐᐣ',
    pluginsInstallOk: name => `Plugin "${name}" gaa-install-igewin`,
    pluginsInstallFailed: 'Install-igewin nishk',
    pluginsInstallPlaceholder: 'owner/repo aaniishin https://github.com/owner/repo',
    pluginsRescan: 'Miiwaaswi',
    pluginsRescanFailed: 'Rescan nishk',
    pluginsStatusDisabled: 'mashkikii',
    pluginsStatusEnabled: 'mashkikii',
    pluginsSearchFailed: 'GitHub search nishk',
    pluginsDiscoverAction: query => `GitHub-gichigamig waabamigewin "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ᐊᓂᔅᐣ ᒧᐣᐣᐣ openamer-plugin ᐣᐣ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub-gichigamig nishk "${query}" — openamer-plugin topic-animigiiyag gaa-waabamigewin, aaniishin GitHub search rate limited. Install-igewin owner/repo gaa-izhi-waabamigewin.`,
    pluginsStatusInactive: 'mashkikii',
    pluginsToggleFailed: 'Plugin state gaa-izhi-change-igewin nishk'
  },
  starmap: {
    title: 'Gikendamowin graph',
    subtitle: (nodes, clusters) => `${nodes} gikendaasowinan iwidi ${clusters} categories`,
    close: "Gibaakwa' gikendamowin graph",
    refresh: 'Aanji-izhichigaade',
    memory: 'Gikendamowin',
    filterAll: 'Gakina',
    filterUsed: 'Aabajichigaade',
    filterLearned: 'Gii-gikendam',
    viewGraph: "Graph mazina'igan",
    loadFailed: 'Gaawiin gii-bidoodesinoon gikendamowin graph',
    loading: 'Bidoode…',
    emptyTitle: 'Gaawiin gegoo gii-gikendanzii apii noongom',
    emptyDesc:
      "Apii OpenAmer ozhitood gikendaasowinan miinawaa gikendamowinan iwidi giin izhichigewin, waabanda'igaade omaa.",
    share: 'Wiindamaw map',
    shareHint:
      "Ozhibii'an code ji-wiindamawang onowe map, odoon aabida' bezhig ji-bidoode. Layout eta, gaawiin giin gikendamowin odoon gikendaasowin mazina'igan.",
    shareTitle: "Bi-dagoshing / mamoona' map",
    sharePlaceholder: "Aabida' map code…",
    copy: "Ozhibii'an map code",
    copied: "Gii-ozhibii'igaade!",
    importMap: 'Bi-dagoshing bezhig map',
    importBtn: 'Bidoode',
    importEmpty: "Aabida' map code ji-bidoode.",
    importSuccess: nodes => `Gii-bidoode map miinawaa ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'map gii-bi-dagoshing',
    resetToMine: 'Giiwedan iwidi niin map'
  },
  agents: {
    close: "Gibaakwa' agents",
    title: 'Ozhitoon mitig',
    subtitle: 'Live subagent izhichigewin iwidi noongom turn.',
    emptyTitle: 'Gaawiin live subagents',
    emptyDesc: "Apii turn wiindamaw izhichigewin, child agents waabanda' progress omaa.",
    running: 'Izhichige',
    failed: 'Gii-wanichige',
    done: 'Izhichigaade',
    streaming: 'Bimibide',
    files: "Mazina'iganan",
    moreFiles: count => `+${count} miinawaa mazina'iganan`,
    delegation: index => `Wiindamawin ${index}`,
    workers: count => `${count} ᐱᐣᐣᐣ`,
    workersActive: count => `${count} aabide`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aabide`,
    failedCount: count => `${count} gii-wanichige`,
    toolsCount: count => `${count} ᐊᒧᐣᐣᐣ`,
    filesCount: count => `${count} mazina'iganan`,
    updatedAgo: age => `gii-oshki-izhichigaade ${age}`,
    ageNow: 'noongom',
    ageSeconds: seconds => `${seconds}s gaa-boonaagoshkang`,
    ageMinutes: minutes => `${minutes}m gaa-boonaagoshkang`,
    ageHours: hours => `${hours}h gaa-boonaagoshkang`,
    ageDays: days => `${days}d gaa-boonaagoshkang`,
    durationSeconds: seconds => `${seconds}`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}`,
    tokens: value => `${value} ᑐᐣ`
  },
  messaging: {
    search: 'Nandodan ikidowinan...',
    loading: 'Bidoode messaging platforms...',
    loadFailed: 'Gaawiin gii-bidoodesinoon messaging platforms',
    states: {
      connected: "Gii-mamawizhi'igaade",
      connecting: "Mamawizhi'ang",
      disabled: "Gii-booni'igaade",
      fatal: 'Wanichigewin',
      gateway_stopped: "Gii-booni'izhichige messaging gateway",
      not_configured: 'Aabide setup',
      pending_restart: 'Aabide restart',
      retrying: 'Aanji-gegwejiwe',
      startup_failed: 'Gaawiin gii-maajii-izhichigesinoon'
    },
    unknown: 'Gaawiin gikendanzii',
    hintPendingRestart: 'Aanji-maajii-izhitoon gateway iwidi status bar ji-aabichigaadeg onowe aanji-izhichigewin.',
    hintGatewayStopped: "Maajii-izhitoon gateway iwidi status bar ji-mamawizhi'ang.",
    credentialsSet: "Gii-aabida'igaade mazinaakiziganan",
    needsSetup: 'Aabide setup',
    gatewayStopped: "Gii-booni'izhichige messaging gateway",
    getCredentials: 'Nandodan giin mazinaakiziganan',
    openSetupGuide: "Baakoda'an setup guide",
    required: 'Aabide',
    recommended: 'Gii-naanaagadawendam',
    advanced: count => `Niigaan (${count})`,
    noTokenNeeded:
      "Gaawiin token aabidesinoon omaa iwidi onowe platform. Aabida' setup guide iwidi above, miinawaa aabida' iwidi below.",
    enabled: "Gii-aabida'igaade",
    disabled: "Gii-booni'igaade",
    unsavedChanges: 'Gaawiin gii-ganawendamasinoon aanji-izhichigewinan',
    saving: 'Ganawendaman...',
    saveChanges: 'Ganawendan aanji-izhichigewinan',
    saved: 'Gii-ganawendam',
    replaceValue: "Aanji-aabida' value gaa-aabideg",
    openDocs: "Baakoda'an mazina'iganan",
    clearField: key => `Bakina' ${key}`,
    enableAria: name => `Aabida' ${name}`,
    disableAria: name => `Booni' ${name}`,
    platformEnabled: name => `Gii-aabida'igaade ${name}`,
    platformDisabled: name => `Gii-booni'igaade ${name}`,
    restartToApply: 'Onowe aanji-izhichigewin aabichigaade naago gateway restart.',
    setupSaved: name => `Gii-ganawendam ${name} setup`,
    restartToReconnect: 'Oshki mazinaakiziganan aabichigaade naago gateway restart.',
    keyCleared: key => `Gii-bakina'igaade ${key}`,
    setupUpdated: name => `Gii-oshki-izhichigaade ${name} setup.`,
    failedUpdate: name => `Gaawiin gii-oshki-izhitoonsinoon ${name}`,
    failedSave: name => `Gaawiin gii-ganawendamasinoon ${name}`,
    failedClear: key => `Gaawiin gii-bakina'asinoon ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Telegram bot mazinaakizigan',
        help: "Ozhitoon bot miinawaa @BotFather, miinawaa aabida' token gaa-miizid.",
        placeholder: "Aabida' Telegram bot token"
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag Telegram aabajitod IDs',
        help: 'Gii-naanaagadawendam. Comma-separated numeric IDs iwidi @userinfobot. Gaawiin onowe, awiiya daa-DM giin bot.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy izhiwin',
        help: "Aabide eta iwidi networks gaa-gibaakwa'igaadeg Telegram."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Discord bot mazinaakizigan',
        help: "Ozhitoon application iwidi Discord Developer Portal, aabida' bot, miinawaa aabida' wiin token."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag Discord aabajitod IDs',
        help: 'Gii-naanaagadawendam. Comma-separated Discord aabajitod IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Izhinaagowin reply',
        help: 'first, all, odoon off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Naaskawaa gakina Discord aabajitodag',
        help: 'Development eta. Apii true, awiiya daa-DM bot gaawiin allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Wiigiwaam channel ID',
        help: 'Channel gaa-izhi-nagadawang bot proactive ikidowinan (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Home channel izhinikaazowin',
        help: "Waabanda'iwin izhinikaazowin iwidi home channel iwidi logs miinawaa status output."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Naaskawaa gakina iMessage aabajitodag',
        help: 'Apii true, aazhawi BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Naaskawaa gakina Mattermost aabajitodag'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Wiigiwaam channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Naaskawaa gakina QQ aabajitodag'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ wiigiwaam channel',
        help: 'Default channel odoon group iwidi cron nagadawin.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ home channel izhinikaazowin'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot mazinaakizigan',
        help: "Aabida' bot token iwidi OAuth & Permissions naago aabida'ang giin Slack app.",
        placeholder: "Aabida' Slack bot token"
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app mazinaakizigan',
        help: "Aabida' app-level token gaa-aabidesig iwidi Socket Mode.",
        placeholder: "Aabida' Slack app token"
      },
      SLACK_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag Slack aabajitod IDs',
        help: 'Gii-naanaagadawendam. Comma-separated Slack aabajitod IDs.'
      },
      MATTERMOST_URL: {
        label: 'Server izhiwin',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Mattermost bot mazinaakizigan'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag aabajitod IDs',
        help: 'Gii-naanaagadawendam. Comma-separated Mattermost aabajitod IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver izhiwin',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Biindigewin token'
      },
      MATRIX_USER_ID: {
        label: 'Bot aabajitod ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag Matrix aabajitod IDs',
        help: 'Gii-naanaagadawendam. Comma-separated aabajitod IDs iwidi @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridge izhiwin',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL iwidi signal-cli REST bridge gaa-izhichigeng.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Biiwaabikoojigaans agindasoowin',
        help: 'Number gii-mazinaakizigaade iwidi giin signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag Signal aabajitodag',
        help: 'Gii-naanaagadawendam. Comma-separated Signal identifiers.'
      },
      WHATSAPP_ENABLED: {
        label: "Aabida' WhatsApp bridge",
        help: "Wiin-izhichigaade iwidi toggle below. Booni' eta apii gikendaman aabide."
      },
      WHATSAPP_MODE: {
        label: 'Bridge izhinaagowin'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Naaskawaadiziwag WhatsApp aabajitodag',
        help: 'Gii-naanaagadawendam. Comma-separated phone numbers odoon WhatsApp IDs.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Nandodan webhooks...',
    loading: 'Bidoode webhooks...',
    loadFailed: 'Gaawiin gii-bidoodesinoon webhooks',
    subscriptions: (count: number) => `Ganawendamowinan (${count})`,
    hint: "Subscription aanji-izhichigewinan hot-reload apii receiver izhichiged. Gaa-booni'igaadeg subscriptions gibaakwa'an incoming events.",
    empty: 'Gaawiin webhook subscriptions apii noongom.',
    disabledTitle: "Gii-booni'igaade webhook receiver",
    disabledBody:
      "Webhooks wiin gateway platform. Aabida' omaa ji-naaskawaadizid incoming HTTP events; chat channels aabide eta apii subscription nagadawang iwidi Telegram, Discord, Slack, odoon agoding channel.",
    enable: "Aabida' webhooks",
    enabling: "Aabida'ang...",
    enabled: (name: string) => `Gii-aabida'igaade: “${name}”`,
    disabled: (name: string) => `Gii-booni'igaade: “${name}”`,
    enableRow: "Aabida'",
    disableRow: "Booni'",
    delete: 'Gaasiinan',
    deleting: 'Gaasiinang...',
    deleted: 'Gii-gaasiinang webhook',
    deleteTitle: 'Gaasiinan webhook',
    deleteDescPrefix: "Da-mamoona'ang gakina apii ",
    deleteDescSuffix: '. Gaawiin da-giiwedanzii.',
    deleteFailed: (name: string) => `Gaawiin gii-gaasiinansinoon “${name}”`,
    toggleFailed: (name: string) => `Gaawiin gii-oshki-izhitoonsinoon “${name}”`,
    newSubscription: 'Oshki subscription',
    restarting: 'Aanji-maajii-izhichigaade gateway...',
    restartNeeded: 'Aabide webhooks, miinawaa gateway aabide restart apii receiver da-giiwedang.',
    restartGateway: 'Aanji-maajii-izhitoon gateway',
    restartingGateway: 'Aanji-maajii-izhichigaade...',
    restartFailed: (detail: string) => `Gaawiin gii-minozhiwebsii gateway restart${detail}`,
    enabledRestarting: "Gii-aabida'igaade webhooks; aanji-maajii-izhichigaade gateway...",
    all: '(gakina)',
    deliverOnly: 'nagadawin eta',
    createdTitle: 'Gii-ozhichigaade subscription',
    createdSecretHint: "Ozhibii'an secret noongom — bezhig eta waabanda'igaade.",
    webhookUrl: 'Webhook izhiwin',
    secretOnce: "Secret (bezhig waabanda'igaade)",
    done: 'Izhichigaade',
    fieldName: 'Izhinikaazowin',
    fieldNamePlaceholder: 'github-push',
    fieldDescription: 'Wiindamaagewin',
    fieldDescriptionPlaceholder: 'Izhichigewin onowe webhook (gaawiin aabidesinoon)',
    fieldEvents: 'Izhichigewinan',
    fieldEventsPlaceholder: "comma-separated, booni' gaawiin gegoo iwidi gakina",
    fieldSkills: 'Gikendaasowinan',
    fieldSkillsPlaceholder: 'comma-separated gikendaasowin izhinikaazowinan (gaawiin aabidesinoon)',
    fieldDeliver: 'Nagadawin iwidi',
    fieldDeliverOnly: 'Nagadawin payload eta',
    fieldPrompt: 'Nandodamowin',
    fieldPromptPlaceholder: 'Izhichigewinan iwidi agent apii onowe webhook izhichiged (gaawiin aabidesinoon)',
    nameRequired: 'Aabide izhinikaazowin',
    create: 'Ozhitoon',
    creating: 'Ozhitoon...',
    created: 'Gii-ozhichigaade',
    createFailed: (detail: string) => `Gaawiin gii-ozhitoonsinoon: ${detail}`,
    copy: "Ozhibii'an",
    deliverOptions: {
      log: "Log mazina'igan",
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: "Email mazina'igan",
      github_comment: 'GitHub ikidowin'
    }
  },
  profiles: {
    close: "Gibaakwa' izhiwebiziwinan",
    nameHint:
      'Lowercase letters, digits, hyphens, miinawaa underscores. Aabide ji-maajii-izhichiged miinawaa letter odoon digit.',
    title: 'Izhiwebiziwinan',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Nandodan izhiwebiziwinan...',
    loading: 'Bidoode izhiwebiziwinan...',
    newProfile: 'Oshki izhiwebiziwin',
    allProfiles: 'Gakina izhiwebiziwinan',
    showAllProfiles: 'Waabandan gakina izhiwebiziwinan',
    switchToProfile: name => `Aanji' iwidi ${name}`,
    manageProfiles: 'Ganawendan izhiwebiziwinan…',
    actionsFor: name => `Izhichigewinan iwidi ${name}`,
    color: 'Waaseyaa…',
    colorFor: name => `Waaseyaa iwidi ${name}`,
    setColor: color => `Izhitoon waaseyaa ${color}`,
    autoColor: 'Wiin-izhichige',
    noProfiles: 'Gaawiin izhiwebiziwinan apii noongom.',
    selectPrompt: 'Onadin bezhig izhiwebiziwin ji-waabandaman wiin gikendamowinan.',
    refresh: 'Aanji-izhichigaade izhiwebiziwinan',
    refreshing: 'Aanji-izhichigaade izhiwebiziwinan',
    default: 'gaa-aabidesig',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ᐊᓂᔅᐣ',
    defaultBadge: 'ᐊᓂᔅᐣ',
    rename: 'Aanji-izhinikaazan',
    renameMenu: 'Aanji-izhinikaazan…',
    editSoul: 'Aanji-izhitoon SOUL.md…',
    copySetup: "Ozhibii'an setup",
    copying: "Ozhibii'an...",
    modelLabel: "Gikinoo'amaagewin",
    skillsLabel: 'Gikendaasowinan',
    notSet: 'Gaawiin gii-aabidaadesinoon',
    soulDesc: 'System prompt miinawaa persona izhichigewinan gaa-aabideg iwidi onowe izhiwebiziwin.',
    soulOptional: 'gaawiin aabidesinoon',
    soulPlaceholder: mode => `System prompt / persona iwidi onowe izhiwebiziwin.
Booni' gaawiin gegoo ji-ganawendamang ${mode} default.`,
    soulPlaceholderCloned: "gii-ozhibii'igaade",
    soulPlaceholderEmpty: 'gaawiin gegoo',
    unsavedChanges: 'Gaawiin gii-ganawendamasinoon aanji-izhichigewinan',
    loadingSoul: 'Bidoode SOUL.md...',
    emptySoul: "Gaawiin gegoo SOUL.md — maajii-ozhibii'an persona...",
    saving: 'Ganawendaman...',
    saveSoul: 'Ganawendan SOUL.md',
    deleteTitle: 'Gaasiinan izhiwebiziwin?',
    deleteDescPrefix: 'Da-gaasiinang ',
    deleteDescMid: " miinawaa da-mamoona'ang wiin ",
    deleteDescSuffix: ' directory. Gaawiin da-giiwedanzii.',
    deleting: 'Gaasiinang...',
    createDesc: 'Izhiwebiziwinan wiin OpenAmer environments: separate config, gikendaasowinan, miinawaa SOUL.md.',
    nameLabel: 'Izhinikaazowin',
    cloneFrom: "Ozhibii'an iwidi",
    cloneFromNone: 'Gaawiin gegoo (blank)',
    cloneFromDesc: "Ozhibii'an config, gikendaasowinan, miinawaa SOUL.md iwidi gaa-onadinde source izhiwebiziwin.",
    cloneFromDefault: "Ozhibii'an iwidi default",
    cloneFromDefaultDesc: "Ozhibii'an config, gikendaasowinan, miinawaa SOUL.md iwidi giin default izhiwebiziwin.",
    invalidName: hint => `Gaawiin minozhiwebsii izhinikaazowin. ${hint}`,
    nameRequired: 'Aabide izhinikaazowin.',
    creating: 'Ozhitoon...',
    createAction: 'Ozhitoon izhiwebiziwin',
    renameTitle: 'Aanji-izhinikaazan izhiwebiziwin',
    renameDescPrefix:
      'Aanji-izhinikaazang oshki-izhiton izhiwebiziwin directory miinawaa gakina wrapper scripts iwidi ',
    renameDescSuffix: ' iwidi.',
    newNameLabel: 'Oshki izhinikaazowin',
    renaming: 'Aanji-izhinikaazang...',
    created: 'Gii-ozhichigaade izhiwebiziwin',
    renamed: 'Gii-aanji-izhinikaazigaade izhiwebiziwin',
    deleted: 'Gii-gaasiinang izhiwebiziwin',
    setupCopied: "Gii-ozhibii'igaade setup command",
    soulSaved: 'Gii-ganawendam SOUL.md',
    failedLoad: 'Gaawiin gii-bidoodesinoon izhiwebiziwinan',
    failedDelete: 'Gaawiin gii-gaasiinansinoon izhiwebiziwin',
    failedCopy: "Gaawiin gii-ozhibii'igaadesinoon setup command",
    failedLoadSoul: 'Gaawiin gii-bidoodesinoon SOUL.md',
    failedSaveSoul: 'Gaawiin gii-ganawendamasinoon SOUL.md',
    failedCreate: 'Gaawiin gii-ozhitoonsinoon izhiwebiziwin',
    failedRename: 'Gaawiin gii-aanji-izhinikaazansinoon izhiwebiziwin'
  },
  cron: {
    close: "Gibaakwa' cron",
    title: 'Cron jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Nandodan cron jobs...',
    loading: 'Bidoode cron jobs...',
    states: {
      enabled: "gii-aabida'igaade",
      scheduled: 'gii-izhichigaade',
      running: 'izhichige',
      paused: "gii-gibaakwa'igaade",
      disabled: "gii-booni'igaade",
      error: 'wanichigewin',
      completed: 'gii-ishkwaa'
    },
    deliveryLabels: {
      local: 'Onowe desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: "Email mazina'igan"
    },
    scheduleLabels: {
      daily: 'Giizhigong',
      weekdays: 'Anokii-giizhigoon',
      weekly: 'Anango-giizhigong',
      monthly: 'Giizisong',
      hourly: "Diba'iganong",
      'every-15-minutes': 'Gakina 15 minutes',
      custom: 'Wiin-izhitoon'
    },
    scheduleHints: {
      daily: 'Gakina giizhigong 9:00 AM',
      weekdays: 'Nitam-anokii-giizhigad ishkwaa Naano-giizhigad 9:00 AM',
      weekly: 'Gakina Nitam-anokii-giizhigad 9:00 AM',
      monthly: 'Nitam giizhigad gakina giizisong 9:00 AM',
      hourly: "Nitam diba'iganong gakina",
      'every-15-minutes': 'Gakina 15 minutes',
      custom: 'Cron syntax odoon ikidowinan'
    },
    days: {
      '0': "Anama'e-giizhigad",
      '1': 'Nitam-anokii-giizhigad',
      '2': 'Niizho-giizhigad',
      '3': 'Aabitoose',
      '4': 'Niiyo-giizhigad',
      '5': 'Naano-giizhigad',
      '6': 'Gizhoobii-giizhigad',
      '7': "Anama'e-giizhigad"
    },
    dayFallback: value => `giizhigad ${value}`,
    everyDayAt: time => `Gakina giizhigong ${time}`,
    weekdaysAt: time => `Anokii-giizhigoon ${time}`,
    everyDayOfWeekAt: (day, time) => `Gakina ${day} ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Giizisong giizhigad ${dayOfMonth} ${time}`,
    topOfHour: "Nitam diba'iganong gakina",
    everyHourAt: minute => `Gakina diba'iganong :${minute}`,
    newCron: 'Oshki cron',
    emptyDescNew:
      'Izhitoon prompt ji-izhichiged iwidi cron expression. OpenAmer da-izhichige miinawaa da-nagadawin results iwidi gaa-onadindeg.',
    emptyDescSearch: 'Gegwejin nandodaman niibowa.',
    emptyTitleNew: 'Gaawiin cron jobs apii noongom',
    emptyTitleSearch: 'Gaawiin naaskawaadizisig',
    last: 'Gii-ishkwaa:',
    next: 'Niigaan:',
    noRuns: 'Gaawiin runs apii noongom',
    manage: 'Ganawendan',
    showRuns: 'Waabandan runs',
    hideRuns: 'Kagaanoon runs',
    runHistory: 'Gikendamowin runs',
    actionsFor: title => `Izhichigewinan iwidi ${title}`,
    actionsTitle: 'Cron job izhichigewinan',
    resume: 'Aanike cron',
    pause: "Gibaakwa' cron",
    resumeTitle: 'Aanike',
    pauseTitle: "Gibaakwa'",
    triggerNow: 'Izhichige noongom',
    edit: 'Aanji-izhitoon cron',
    deleteTitle: 'Gaasiinan cron job?',
    deleteDescPrefix: "Da-mamoona'ang ",
    deleteDescSuffix: " gakina apii. Da-booni'izhichige wewiib.",
    deleting: 'Gaasiinang...',
    resumed: 'Gii-aanike cron',
    paused: "Gii-gibaakwa'igaade cron",
    triggered: 'Gii-izhichigaade cron',
    deleted: 'Gii-gaasiinang cron',
    created: 'Gii-ozhichigaade cron',
    updated: 'Gii-oshki-izhichigaade cron',
    failedLoad: 'Gaawiin gii-bidoodesinoon cron jobs',
    failedUpdate: 'Gaawiin gii-oshki-izhitoonsinoon cron job',
    failedTrigger: 'Gaawiin gii-izhitoonsinoon cron job',
    failedDelete: 'Gaawiin gii-gaasiinansinoon cron job',
    failedSave: 'Gaawiin gii-ganawendamasinoon cron job',
    editTitle: 'Aanji-izhitoon cron job',
    createTitle: 'Oshki cron job',
    editDesc: 'Oshki-izhitoon schedule, prompt, odoon nagadawin. Aanji-izhichigewinan aabichigaade iwidi niigaan run.',
    createDesc: "Izhitoon prompt ji-izhichiged wiin. Aabida' cron syntax odoon ikidowinan “gakina 15 minutes”.",
    nameLabel: 'Izhinikaazowin',
    namePlaceholder: 'Giizhigong wiindamaagewin',
    promptLabel: 'Nandodamowin',
    promptPlaceholder: 'Naanaagadawendan niin unread Slack threads, miinawaa email niin top 5...',
    frequencyLabel: 'Minik apii',
    deliverLabel: 'Nagadawin iwidi',
    deliverNeedsHomeChannel: 'izhitoon home channel iwidi',
    modelLabel: "Gikinoo'amaagewin",
    modelDefault: "Default (global gikinoo'amaagewin)",
    customScheduleLabel: 'Wiin-izhitoon schedule',
    customPlaceholder: '0 9 * * * odoon anokii-giizhigoon 9am',
    customHint: "Cron expression, odoon ikidowinan “gakina diba'iganong” odoon “anokii-giizhigoon 9am”.",
    optional: 'Gaawiin aabidesinoon',
    promptRequired: 'Aabide nandodamowin.',
    promptScheduleRequired: 'Aabide nandodamowin miinawaa schedule.',
    scheduleRequired: 'Aabide schedule.',
    scriptOnlyEditHint: 'Script-only job (gaawiin AI prompt). Job id:',
    saveChanges: 'Ganawendan aanji-izhichigewinan',
    createAction: 'Ozhitoon cron',
    tabs: {
      jobs: 'Anokiiwin',
      blueprints: 'Izhitoowinan'
    },
    blueprints: {
      tab: 'Izhitoowinan',
      startFrom: 'Maajii iwidi',
      custom: 'Wiin-izhitoon',
      subtitle: 'Gaa-izhichigaadeg automations',
      dialogDesc: "Ozhibii'an gikendamowinan miinawaa izhitoon schedule.",
      scheduleIt: 'Izhitoon schedule',
      scheduling: 'Izhitoon schedule...',
      scheduled: 'Gii-izhichigaade blueprint schedule',
      loading: 'Bidoode blueprints...',
      failedLoad: 'Gaawiin gii-bidoodesinoon blueprints',
      emptyTitle: 'Gaawiin blueprints aabidesinoon',
      emptyDesc: 'Gaawiin automation blueprints aabidesinoon iwidi onowe backend.'
    },
    runOk: 'Mii go',
    runFailed: 'Giiwanise'
  },
  artifacts: {
    search: 'Nandodan artifacts...',
    refresh: 'Aanji-izhichigaade artifacts',
    refreshing: 'Aanji-izhichigaade artifacts',
    indexing: 'Izhitoon index artifacts gaa-boonaagoshkang wiindamaagewin',
    tabAll: 'Gakina',
    tabImages: "Mazinaabii'iganan",
    tabFiles: "Mazina'iganan",
    tabLinks: "Mamawizhi'iganan",
    noArtifactsTitle: 'Gaawiin artifacts gii-mikwasiinoon',
    noArtifactsDesc:
      "Gaa-ozhichigaadeg mazinaabii'iganan miinawaa file outputs da-waabanda'igaade omaa apii wiindamaagewinan ozhitood.",
    failedLoad: 'Gaawiin gii-bidoodesinoon artifacts',
    openFailed: "Gaawiin gii-baakoda'asinoon",
    itemsImage: "mazinaabii'iganan",
    itemsLink: "mamawizhi'iganan",
    itemsFile: "mazina'iganan",
    itemsGeneric: 'gegoo',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} iwidi ${total}`,
    goToPage: (itemLabel, page) => `Izhaa iwidi ${itemLabel} mazina'igan ${page}`,
    colTitleLink: 'Link izhinikaazowin',
    colTitleFile: 'Izhinikaazowin',
    colTitleDefault: 'Title / izhinikaazowin',
    colLocationLink: 'URL',
    colLocationFile: 'Izhiwin',
    colLocationDefault: 'Gaa-ayaamagak',
    colSession: 'Wiindamaagewin',
    kindImage: "mazinaabii'igan",
    kindFile: "mazina'igan",
    kindLink: "mamawizhi'igan",
    chat: 'Ikidowinan',
    copyUrl: "Ozhibii'an URL",
    copyPath: "Ozhibii'an izhiwin"
  },
  updates: {
    stages: {
      idle: 'Biijigaade…',
      prepare: 'Biijigaade…',
      fetch: 'Bidoode…',
      pull: 'Besho eta…',
      pydeps: 'Ishkwaa…',
      update: 'Oshki-izhitoon OpenAmer…',
      rebuild: 'Aanji-ozhitoon desktop app…',
      restart: 'Aanji-maajii-izhitoon OpenAmer…',
      done: 'Gii-ishkwaa oshki-izhichigewin',
      manual: 'Oshki-izhitoon iwidi giin terminal',
      guiSkew: 'Oshki-izhitoon desktop app',
      error: "Gii-gibaakwa'igaade oshki-izhichigewin"
    },
    checking: 'Nandodan oshkitoonsowinan…',
    checkFailedTitle: 'Gaawiin gii-nandodamanzii oshkitoonsowinan',
    tryAgain: 'Gegwejin miinawaa',
    notAvailableTitle: 'Gaawiin aabidesinoon oshki-izhichigewin',
    unsupportedMessage: 'Gaawiin daa-oshki-izhitoonzii onowe version OpenAmer iwidi app.',
    connectionRetry: 'Nandodan giin connection, miinawaa gegwejin miinawaa.',
    latestBody: 'Aabide giin iwidi oshki version.',
    latestBodyBackend: 'Aabide backend iwidi oshki version.',
    allSetTitle: 'Gii-izhichigaade gakina',
    availableTitle: 'Aabide oshki oshki-izhichigewin',
    availableBody: "Biijigaade oshki version OpenAmer ji-aabida'ang.",
    availableTitleBackend: 'Aabide backend oshki-izhichigewin',
    availableBodyBackend: "Biijigaade oshki version OpenAmer backend gaa-mamawizhi'igaadeg ji-aabida'ang.",
    availableBodyNoChangelog: 'Biijigaade oshki version. Gaawiin release notes aabidesinoon iwidi onowe install type.',
    updateNow: 'Oshki-izhitoon noongom',
    maybeLater: 'Maagizha naago',
    moreChanges: count => `+ ${count}${count === 1 ? '' : 's'} miinawaa aanji-izhichigewinan aabide.`,
    manualTitle: 'Oshki-izhitoon iwidi giin terminal',
    manualBody:
      "Gii-aabida' OpenAmer iwidi command line, miinawaa oshkitoonsowinan izhichige iwidi. Aabida' onowe iwidi giin terminal:",
    manualPickedUp: "OpenAmer da-aabida' oshki version iwidi niigaan maajii-izhichigewin.",
    guiSkewTitle: 'Oshki-izhitoon desktop app',
    guiSkewBody:
      "Gii-oshki-izhichigaade backend, miinawaa gaawiin gii-aanji-izhichigaadesinoon onowe desktop app package. Oshki-izhitoon odoon aanji-aabida' OpenAmer desktop app (giin AppImage / .deb / .rpm) ji-naaskawaadizid.",
    copy: "Ozhibii'an",
    copied: "Gii-ozhibii'igaade",
    done: 'Izhichigaade',
    applyingBody:
      "OpenAmer updater aabida' wiin waasechigan, miinawaa baakoda'an OpenAmer wiin apii ishkwaag. Booni' baakoda'ang OpenAmer giin apii oshki-izhichiged.",
    applyingBodyBackend:
      "Remote backend aabida' oshki-izhichigewin, miinawaa da-aanji-maajii-izhichige. OpenAmer da-mamawizhi' wiin apii giiwedang.",
    applyingClose:
      "Da-gibaakwa'igaade onowe waasechigan apii oshki-izhichigeng, miinawaa da-baakoda'igaade OpenAmer wiin.",
    errorTitle: 'Gaawiin gii-ishkwaasinoon oshki-izhichigewin',
    errorBody: 'Gaawiin gego ji-ganawendaman — gaawiin gegoo gii-wanishin. Daa-gegwejin miinawaa noongom.',
    notNow: 'Gaawiin noongom',
    applyStatus: {
      preparing: 'Oshki-izhitoon backend…',
      pulling: 'Oshki-izhitoon backend…',
      restarting: 'Aanji-maajii-izhitoon backend ji-bidoode oshki-izhichigewin…',
      notAvailable: 'Gaawiin aabidesinoon oshki-izhichigewin iwidi onowe backend.',
      failed: 'Gaawiin gii-minozhiwebsii backend oshki-izhichigewin.',
      noReturn:
        'Gaawiin gii-giiwedansii backend. Maagizha gaawiin gii-ishkwaasinoon oshki-izhichigewin — nandodan backend host.'
    },
    appErrors: {
      updateLocked:
        "Gii-gibaakwa'igaade oshki-izhichigewin: agoding OpenAmer waasechigan odoon terminal gaa-aabajitood openamer ganawendan onowe install. Gibaakwa' iwidi, miinawaa gegwejin miinawaa.",
      updateFailed:
        'Gaawiin gii-ishkwaasinoon oshki-izhichigewin. Gaawiin gego ji-ganawendaman — gaawiin gegoo gii-wanishin. Daa-gegwejin miinawaa noongom.'
    }
  },
  install: {
    stageStates: {
      pending: 'Babaamendan',
      running: "Aabida'ang",
      succeeded: 'Izhichigaade',
      skipped: 'Gii-aazhawigaade',
      failed: 'Gii-wanichige'
    },
    oneTimeTitle: 'Aabide OpenAmer bezhig install',
    unsupportedDesc: platform =>
      `Gaawiin aabidesinoon automated first-launch install iwidi ${platform} apii noongom. Baakoda'an Terminal, izhichige command iwidi below, miinawaa baakoda'an onowe app miinawaa. Niigaan launches da-aazhawi onowe step.`,
    installCommand: "Aabida' command",
    copyCommand: "Ozhibii'an command",
    viewDocs: "Waabandan install mazina'iganan",
    installTo: "Da-aabida' iwidi",
    retryAfterRun: 'Gii-izhichige -- gegwejin miinawaa',
    setupChoiceTitle: 'Izhitoon OpenAmer Desktop',
    setupChoiceDesc:
      "Mamawizhi' onowe app iwidi OpenAmer gateway gaa-aabajitood, odoon aabida' OpenAmer omaa iwidi onowe computer.",
    connectExistingTitle: "Mamawizhi' iwidi OpenAmer gaa-aabideg",
    connectExistingShort: "Mamawizhi' gaa-aabideg",
    connectExistingDesc:
      "Aabida' remote backend miinawaa session token odoon browser mazinaakizigewin. Gaawiin local install da-maajii-izhichigesinoon.",
    installLocalTitle: "Aabida' OpenAmer omaa",
    installLocalDesc:
      'Bidoode OpenAmer, ozhitoon wiin Python environment, miinawaa izhichige backend iwidi onowe computer.',
    localStartUnavailable:
      'Gaawiin gii-maajii-izhichigesinoon local installation. Aanji-maajii-izhitoon OpenAmer Desktop, miinawaa gegwejin miinawaa.',
    remoteSetupTitle: "Mamawizhi' iwidi OpenAmer gaa-aabideg",
    remoteSetupDesc:
      "Ozhibii'an giin gateway URL. OpenAmer Desktop da-nandodan apii aabide token odoon browser mazinaakizigewin.",
    remoteUrlTitle: 'Gateway izhiwin',
    remoteUrlDesc: "Aabida' base URL iwidi OpenAmer gateway, miinawaa https:// apii remote.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Nandodan gateway authentication...',
    probeError: 'Gaawiin gii-mikwasiinoon iwidi OpenAmer gateway.',
    identityProvider: 'giin identity provider',
    authTitle: 'Mazinaakizigewin',
    authNeedsOauth: provider => `Mazinaakize ${provider} miinawaa iwidi gegwejiyang onowe gateway.`,
    authSignedIn: 'Gii-ishkwaa browser mazinaakizigewin.',
    connected: "Gii-mamawizhi'igaade",
    signIn: 'Mazinaakize',
    signInWith: provider => `Mazinaakize ${provider}`,
    enterUrlFirst: "Ozhibii'an gateway URL iwidi.",
    signInIncomplete: "Gii-gibaakwa'igaade mazinaakizigewin waasechigan apii gaa-boonaagoshkang authentication.",
    tokenTitle: 'Wiindamaagewin token',
    tokenDesc: "Aabida' session token iwidi remote gateway .env mazina'igan.",
    pasteSessionToken: "Aabida' session token",
    incompleteSignInTest: 'Mazinaakize miinawaa iwidi gegwejiyang onowe OAuth gateway.',
    incompleteTokenTest: "Ozhibii'an session token miinawaa iwidi gegwejiyang onowe gateway.",
    testConnection: 'Gegwejin connection',
    testSucceeded: (baseUrl, version) => `Gii-mamawizhi'igaade ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: "Aabida' miinawaa mamawizhi'",
    backToSetup: 'Giiwedan',
    failedTitle: 'Gaawiin gii-minozhiwebsii installation',
    settingUpTitle: 'Izhitoon OpenAmer Agent',
    finishingTitle: 'Ishkwaa',
    failedDesc:
      "Bezhig install steps gii-wanichige. Iwidi Windows, daa-izhise apii agoding OpenAmer CLI odoon desktop izhichiged. Booni' gakina OpenAmer gaa-izhichigeng, miinawaa gegwejin miinawaa. Nandodan gikendamowinan iwidi below odoon desktop log iwidi gakina transcript.",
    activeDesc:
      'Bezhig eta setup. OpenAmer installer bidoode dependencies miinawaa izhitoon giin machine. Niigaan launches da-aazhawi onowe step.',
    progress: (completed, total) => `${completed} iwidi ${total} steps gii-ishkwaa`,
    currentStage: stage => ` -- noongom: ${stage}`,
    fetchingManifest: 'Bidoode installer manifest...',
    error: 'Wanichigewin',
    hideOutput: 'Kagaanoon installer output',
    showOutput: 'Waabandan installer output',
    lines: count => `${count}${count === 1 ? '' : 's'} lines`,
    noOutput: 'Gaawiin output apii noongom.',
    cancelling: "Booni'ang...",
    cancelInstall: "Booni' install",
    transcriptSaved: 'Gakina transcript gii-ganawendam iwidi',
    copiedOutput: "Gii-ozhibii'igaade!",
    copyOutput: "Ozhibii'an output",
    reloadRetry: 'Aanji-bidoode miinawaa gegwejin miinawaa'
  },
  zones: {
    showHeader: 'Waabandan header',
    hideHeader: 'Kagaanoon header',
    minimize: "Aabaakoda'",
    restore: 'Giiwedan',
    closeRunningTitle: "Gibaakwa' baakwaagan gaa-izhichigeng?",
    closeRunningBody:
      "Aabide izhichige onowe ikidowin (odoon babaamendan giin ozhibii'igewin). Gibaakwa'ang baakwaagan kagaanoon iwidi — ganawendan wiindamaagewin wiin progress, miinawaa daa-baakoda'igaade iwidi ashkwaachigan.",
    closeRunningConfirm: "Gibaakwa' baakwaagan",
    closeOthers: "Gibaakwa' agoding",
    closeToRight: "Gibaakwa' gichinameyiing",
    closeAll: "Gibaakwa' gakina",
    newSessionTab: 'Oshki wiindamaagewin baakwaagan',
    split: dir => `Baakinigan ${dir}`,
    move: dir => `Mamooshin ${dir}`,
    dirUp: 'ishpiming',
    dirDown: 'nisaakiing',
    dirLeft: 'nangwayiing',
    dirRight: 'gichinameyiing',
    pluginDisabled: pluginId => `Gii-booni'igaade plugin “${pluginId}”`,
    pluginDisabledBody: "Aabida' iwidi Izhichigewinan → Plugins ji-giiwedang pane.",
    missingPane: paneId => `gaawiin pane: ${paneId}`,
    editTitle: 'Layout izhitoowinan',
    editHint:
      'Onadin bezhig layout, odoon drag panes iwidi zones. Gichinameyaa-dazhimaage bezhig zone ji-baakinigaadeg.',
    reset: "Giiweda'",
    templates: "Izhitoowin mazina'iganan",
    custom: 'Wiin-izhitoon',
    newGridLayout: 'Oshki grid layout',
    saveCurrentAs: 'Ganawendan onowe arrangement iwidi template',
    nameLayoutPlaceholder: 'Izhinikaazan onowe layout…',
    deletePreset: name => `Gaasiinan ${name}`,
    zoneEditorTitle: 'Zone aanji-izhitoon',
    editorHintPre: 'dazhimaage ji-baakinigaadeg · ',
    editorHintPost: " aanji'an line · drag zones ji-mamawizhi'ang · drag edges ji-aanji-izhitooyin minik",
    templateColumns: 'Dagwaaganiwinan',
    templateRows: 'Nisaakiing lines',
    templateGrid: "Grid mazina'igan",
    templatePriority: 'Niigaan-izhichigewin',
    zoneTag: index => `Doodem ${index}`,
    mergeZones: count => `Mamawizhi' ${count} zones`,
    customZoneName: count => `Wiin-izhitoon ${count}-zone`,
    layoutNamePlaceholder: fallback => `Layout izhinikaazowin (${fallback})`,
    saveApply: "Ganawendan & aabida'",
    notExpressible:
      "Onowe arrangement interlocks (pinwheel) — gaawiin daa-waabanda'igaadesinoon iwidi nested splits apii noongom",
    zoneCount: count => `${count} doodemag`
  },
  assistant: {
    thread: {
      loadingSession: 'Bidoode wiindamaagewin',
      showEarlier: 'Waabandan ikidowinan gaa-boonaagoshkang',
      loadingResponse: 'Bidoode OpenAmer ikidowin',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Naanaagadawendam',
      today: time => `Noongom, ${time}`,
      yesterday: time => `Bijiinago, ${time}`,
      copy: "Ozhibii'an",
      refresh: 'Aanji-izhichigaade',
      moreActions: 'Miinawaa izhichigewinan',
      branchNewChat: 'Branch iwidi oshki ikidowin',
      dismissError: "Booni' wanichigewin",
      readAloudFailed: 'Gaawiin gii-minozhiwebsii agindang',
      preparingAudio: 'Biijigaade audio...',
      stopReading: "Booni' agindang",
      readAloud: 'Agindan niigaan',
      editMessage: 'Aanji-izhitoon ikidowin',
      expandMessage: "Baakoda'an ikidowin",
      scrollToBottom: 'Bimose iwidi nisaakiing',
      stop: "Booni'",
      restorePrevious: "Giiweda' checkpoint gaa-boonaagoshkang",
      restoreCheckpoint: "Giiweda' checkpoint",
      restoreFromHere: "Giiweda' checkpoint — izhichige miinawaa iwidi onowe prompt",
      restoreTitle: "Giiweda' iwidi onowe checkpoint?",
      restoreBody:
        "Gakina gegoo naago onowe prompt mamoona'igaade iwidi wiindamaagewin, miinawaa prompt izhichige miinawaa omaa.",
      restoreConfirm: "Giiweda' & izhichige miinawaa",
      restoreNext: "Giiweda' niigaan checkpoint",
      goForward: 'Niigaan izhaa',
      sendEdited: 'Nagadawin gaa-aanji-izhitoond ikidowin',
      attachingFile: "Aabida'ang…"
    },
    approval: {
      gatewayDisconnected: "Gaawiin gii-mamawizhi'igaadesinoon OpenAmer gateway",
      sendFailed: 'Gaawiin gii-nagadawinsinoon approval ikidowin',
      run: 'Izhichige',
      command: 'Izhinamowin',
      moreOptions: 'Miinawaa approval options',
      allowSession: 'Naaskawaa onowe wiindamaagewin',
      alwaysAllowMenu: 'Gakina apii naaskawaa…',
      jumpToApproval: 'Aabide naaskawaadiwin',
      reject: 'Gaawiin-inan',
      alwaysTitle: 'Gakina apii naaskawaa onowe command?',
      alwaysDescription: pattern =>
        `Onowe aabida' “${pattern}” pattern iwidi giin gakina apii allowlist (~/.openamer/config.yaml). Gaawiin da-gagwedwenzii OpenAmer miinawaa iwidi commands gaa-izhinizowang — iwidi onowe wiindamaagewin odoon gakina niigaan.`,
      alwaysAllow: 'Gakina apii naaskawaa'
    },
    clarify: {
      notReady: 'Gaawiin biijigaadesinoon clarify request apii noongom',
      gatewayDisconnected: "Gaawiin gii-mamawizhi'igaadesinoon OpenAmer gateway",
      sendFailed: 'Gaawiin gii-nagadawinsinoon clarify ikidowin',
      loadingQuestion: 'Bidoode gagwedwewin…',
      other: "Agoding (ozhibii'an giin ikidowin)",
      placeholder: "Ozhibii'an giin ikidowin…",
      skip: 'Aazhawi',
      skipped: 'Gii-aazhawigaade',
      continueLabel: 'Aanike',
      lateAnswer: (question, choice) => `Re: “${question}” — niin ikidowin: ${choice}`,
      lateAnswerTip: "Ozhibii'an onowe ikidowin iwidi miinawaa ikidowin",
      lateAnswerHint:
        "Gaawiin babaamendansinoon onowe prompt. Onadin bezhig option ji-ozhibii'ang iwidi miinawaa ikidowin."
    },
    tool: {
      code: "Mazina'igan",
      copyCode: "Ozhibii'an code",
      renderingImage: "Ozhitoon mazinaabii'igan",
      copyOutput: "Ozhibii'an output",
      copyCommand: "Ozhibii'an command",
      copyContent: "Ozhibii'an content",
      copyUrl: "Ozhibii'an URL",
      copyResults: "Ozhibii'an results",
      copyQuery: "Ozhibii'an nandodamowin",
      copyFile: "Ozhibii'an mazina'igan",
      copyPath: "Ozhibii'an izhiwin",
      outputAlt: "Tool mamoona'igaade",
      rawResponse: 'Raw ikidowin',
      copyActivity: "Ozhibii'an izhichigewin",
      recoveredOne: 'Gii-giiwedan naago 1 gii-wanichiged step',
      recoveredMany: count => `Gii-giiwedan naago ${count} gii-wanichiged steps`,
      failedOne: '1 step gii-wanichige',
      failedMany: count => `${count} steps gii-wanichige`,
      statusRunning: 'Izhichige',
      statusError: 'Wanichigewin',
      statusRecovered: 'Gii-giiwedan',
      statusDone: 'Izhichigaade',
      actions: {
        read: 'Agindan',
        reading: 'Agindang',
        opened: "Gii-baakoda'igaade",
        opening: "Baakoda'ang",
        failedToOpen: "Gaawiin gii-baakoda'asinoon",
        searched: 'Gii-nandodang',
        searching: 'Nandodang',
        ran: 'Gii-izhichige',
        running: 'Izhichige',
        ranCode: 'Gii-izhichige code',
        runningCode: "Ozhibii'an code"
      },
      prefixes: {
        browser: "Mazina'igan browser",
        web: 'Waabang'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Izhichige ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Izhichige ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Gii-dazhimaage page element',
          pending: 'Dazhimaage page element',
          pendingAction: 'Dazhimaage'
        },
        browser_fill: {
          done: 'Gii-mooshkinatoon form field',
          pending: 'Mooshkinatoon form field',
          pendingAction: 'Mooshkinatoon'
        },
        browser_navigate: {
          done: "Gii-baakoda'an mazina'igan",
          pending: "Baakoda'an mazina'igan",
          pendingAction: "Baakoda'ang"
        },
        browser_snapshot: {
          done: "Gii-aabida'an page snapshot",
          pending: "Aabida'an page snapshot",
          pendingAction: "Aabida'ang"
        },
        browser_take_screenshot: {
          done: "Gii-aabida'an screenshot",
          pending: "Aabida'an screenshot",
          pendingAction: "Aabida'ang"
        },
        browser_type: {
          done: "Gii-ozhibii'an iwidi mazina'igan",
          pending: "Ozhibii'an iwidi mazina'igan",
          pendingAction: "Ozhibii'an"
        },
        clarify: {
          done: 'Gii-gagwedwe',
          pending: 'Gagwedwe',
          pendingAction: 'Gagwedwe'
        },
        cronjob: {
          done: 'Cron izhichigewin',
          pending: 'Izhitoon cron job schedule',
          pendingAction: 'Izhitoon schedule'
        },
        edit_file: {
          done: "Gii-aanji-izhitoon mazina'igan",
          pending: "Aanji-izhitoon mazina'igan",
          pendingAction: 'Aanji-izhitoon'
        },
        execute_code: {
          done: 'Gii-izhichige code',
          pending: "Ozhibii'an code",
          pendingAction: "Ozhibii'an code"
        },
        image_generate: {
          done: "Gii-ozhitoon mazinaabii'igan",
          pending: "Ozhitoon mazinaabii'igan",
          pendingAction: 'Ozhitoon'
        },
        list_files: {
          done: "Gii-waabandan mazina'iganan",
          pending: "Waabandan mazina'iganan",
          pendingAction: 'Waabandan'
        },
        patch: {
          done: "Gii-nashkitoons mazina'igan",
          pending: "Nashkitoons mazina'igan",
          pendingAction: 'Nashkitoons'
        },
        read_file: {
          done: "Gii-agindan mazina'igan",
          pending: "Agindan mazina'igan",
          pendingAction: 'Agindang'
        },
        search_files: {
          done: "Gii-nandodang mazina'iganan",
          pending: "Nandodang mazina'iganan",
          pendingAction: 'Nandodang'
        },
        session_search_recall: {
          done: 'Gii-nandodang wiindamaagewin gikendamowin',
          pending: 'Nandodang wiindamaagewin gikendamowin',
          pendingAction: 'Nandodang'
        },
        terminal: {
          done: 'Gii-izhichige command',
          pending: 'Izhichige command',
          pendingAction: 'Izhichige'
        },
        todo: {
          done: 'Gii-oshki-izhitoon izhichigewinan',
          pending: 'Oshki-izhitoon izhichigewinan',
          pendingAction: 'Oshki-izhitoon'
        },
        vision_analyze: {
          done: "Gii-nandodan mazinaabii'igan",
          pending: "Nandodan mazinaabii'igan",
          pendingAction: 'Nandodan'
        },
        web_extract: {
          done: "Gii-agindan web mazina'igan",
          pending: "Agindan web mazina'igan",
          pendingAction: 'Agindang'
        },
        web_search: {
          done: 'Gii-nandodang web',
          pending: 'Nandodang web',
          pendingAction: 'Nandodang'
        },
        write_file: {
          done: "Gii-aanji-izhitoon mazina'igan",
          pending: "Aanji-izhitoon mazina'igan",
          pendingAction: 'Aanji-izhitoon'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: "Gaawiin gii-mamawizhi'igaadesinoon OpenAmer gateway",
    sudoSendFailed: 'Gaawiin gii-nagadawinsinoon sudo password',
    secretSendFailed: 'Gaawiin gii-nagadawinsinoon secret',
    sudoTitle: 'Ganawendang password',
    sudoDesc:
      'Aabide OpenAmer giin sudo password ji-izhichiged privileged command. Nagadawin eta iwidi giin local agent.',
    sudoPlaceholder: 'sudo gikendamowin',
    secretTitle: 'Aabide secret',
    secretDesc: 'Aabide OpenAmer mazinaakizigan ji-aanikeng.',
    secretPlaceholder: 'mashkiki dibik'
  },
  desktop: {
    audioReadFailed: 'Gaawiin gii-agindanzii recorded audio',
    sessionUnavailable: 'Gaawiin aabidesinoon wiindamaagewin',
    createSessionFailed: 'Gaawiin gii-ozhitoonsinoon oshki wiindamaagewin',
    promptFailed: 'Gaawiin gii-minozhiwebsii prompt',
    providerCredentialRequired: "Aabida' ozhitood mazinaakizigan iwidi nagadawinang giin nitam ikidowin.",
    emptySlashCommand: 'gaawiin gegoo slash command',
    desktopCommands: 'Desktop izhichigewinan',
    skillCommandsAvailable: count => `Aabide ${count} gikendaasowin commands.`,
    warningLine: message => `gikendan: ${message}`,
    yoloArmed: 'YOLO biijigaade iwidi onowe ikidowin',
    yoloOff: 'YOLO aabidesinoon',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} iwidi onowe wiindamaagewin`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Gaawiin gii-aanji-izhitoonsinoon YOLO',
    profileStatus: current =>
      `Izhiwebiziwin: ${current}. Aabida' /profile <name> odoon “Oshki wiindamaagewin” picker ji-maajii-ikidoyin iwidi agoding izhiwebiziwin.`,
    unknownProfile: 'Gaawiin gikendanzii izhiwebiziwin',
    noProfileNamed: (target, available) => `Gaawiin izhiwebiziwin “${target}”. Aabide: ${available}`,
    newChatsProfile: name => `Oshki ikidowinan da-aabida' izhiwebiziwin ${name}.`,
    setProfileFailed: 'Gaawiin gii-izhitoonsinoon izhiwebiziwin',
    sttDisabled: "Gii-booni'igaade speech-to-text iwidi izhichigewinan.",
    stopFailed: 'Gaawiin gii-minozhiwebsii stop',
    regenerateFailed: 'Gaawiin gii-minozhiwebsii regenerate',
    editFailed: 'Gaawiin gii-minozhiwebsii edit',
    resumeFailed: 'Gaawiin gii-minozhiwebsii resume',
    resumeStrandedTitle: 'Gaawiin gii-bidoodesinoon onowe wiindamaagewin',
    resumeStrandedBody:
      "Gaawiin gii-izhichigesinoon connection iwidi onowe wiindamaagewin, miinawaa automatic retries gii-booni'. Nandodan gateway izhichiged, miinawaa gegwejin miinawaa.",
    resumeRetry: 'Aanji-gegwejiwe',
    nothingToBranch: 'Gaawiin gegoo ji-branch',
    branchNeedsChat: 'Maajii-izhitoon odoon aanike ikidowin iwidi branching.',
    sessionBusy: 'Izhichige wiindamaagewin',
    branchStopCurrent: "Booni' noongom turn iwidi branching onowe ikidowin.",
    branchNoText: 'Gaawiin ikidowin iwidi onowe message ji-branch.',
    branchTitle: n => `Ozhibii'igaade: Branch #${n}`,
    branchFailed: 'Gaawiin gii-minozhiwebsii branch',
    deleteFailed: 'Gaawiin gii-minozhiwebsii delete',
    archived: 'Gii-ganawendam',
    archiveFailed: 'Gaawiin gii-minozhiwebsii archive',
    cwdChangeFailed: 'Gaawiin gii-minozhiwebsii working directory aanji-izhichigewin',
    cwdStagedTitle: "Gii-aabida'igaade working directory",
    cwdStagedMessage:
      'Aanji-maajii-izhitoon desktop backend ji-aabichigaadeg cwd aanji-izhichigewinan iwidi onowe aabideg wiindamaagewin.',
    modelSwitchFailed: "Gaawiin gii-minozhiwebsii gikinoo'amaagewin aanji-izhichigewin",
    sessionExported: "Gii-mamoona'igaade wiindamaagewin iwidi agoding",
    sessionExportFailed: 'Gaawiin gii-mamoonaadesinoon wiindamaagewin',
    imageSaved: "Gii-ganawendam mazinaabii'igan",
    downloadStarted: 'Gii-maajii bidoode',
    restartToUseSaveImage: "Aanji-maajii-izhitoon OpenAmer Desktop ji-aabajitooyin Ganawendan Mazinaabii'igan.",
    restartToSaveImages: "Aanji-maajii-izhitoon OpenAmer Desktop ji-ganawendaman mazinaabii'iganan",
    imageDownloadFailed: "Gaawiin gii-minozhiwebsii mazinaabii'igan bidoode",
    openImage: "Baakoda'an mazinaabii'igan",
    downloadImage: "Bidoode mazinaabii'igan",
    savingImage: "Ganawendaman mazinaabii'igan",
    imagePreviewFailed: "Gaawiin gii-minozhiwebsii mazinaabii'igan preview",
    imageAttach: "Aabida' mazinaabii'igan",
    imageWriteFailed: "Gaawiin gii-ozhibii'ansinoon mazinaabii'igan iwidi disk.",
    imageAttachFailed: "Gaawiin gii-minozhiwebsii mazinaabii'igan aabida'ang",
    attachImages: "Aabida' mazinaabii'iganan",
    clipboard: "Ozhibii'iganaak",
    noClipboardImage: "Gaawiin mazinaabii'igan gii-mikwasiinoon iwidi clipboard",
    clipboardPasteFailed: "Gaawiin gii-minozhiwebsii clipboard aabida'ang",
    dropFiles: "Booni' mazina'iganan",
    handoff: {
      pickPlatform: 'Onadin bezhig destination',
      success: platform => `Gii-nagadawind iwidi ${platform}. Aanike omaa gakina apii.`,
      systemNote: platform => `↻ Gii-nagadawind iwidi ${platform} — aanike omaa gakina apii.`,
      failed: error => `Gaawiin gii-minozhiwebsii handoff: ${error}`,
      timedOut: 'Gii-ishkwaa apii babaamendamang gateway. Izhichige `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Gii-wanichige gegoo',
    boundaryTitle: 'Gii-wanishin gegoo iwidi interface',
    boundaryDesc: 'Gii-wanichige view. Gaawiin gii-wanishin giin ikidowinan odoon izhichigewinan.',
    reloadWindow: 'Aanji-bidoode waasechigan',
    openLogs: "Baakoda'an log"
  },
  ui: {
    search: {
      clear: "Bakina' nandodamowin"
    },
    pagination: {
      label: "mazina'igan pagination",
      previous: 'Giiwedan',
      previousAria: "Izhaa iwidi mazina'igan gaa-boonaagoshkang",
      next: 'Niigaan',
      nextAria: "Izhaa iwidi niigaan mazina'igan"
    },
    sidebar: {
      title: 'Ashkwaachigan',
      description: 'Waabandan mobile ashkwaachigan.',
      toggle: 'Aanji-izhitoon ashkwaachigan'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent gaa-izhi-ready-igewin.',
          'Aaniishin gaa-izhi-build-igewin ohmaajigewin?',
          'Aaniishin gaa-izhi-start-igewin.',
          'Workspace-animigiiyag, prompt-animigiiyag gaa-izhi-waabamigewin.',
          'Ready gaa-izhi-waabamigewin.'
        ],
        bodies: [
          'Aka-izhi-amaage, error-animigiiyag paste-igewin, aaniishin repo-animigiiyag waabamigewin. Code-animigiiyag waabamigewin, tools-animigiiyag run-igewin, aaniishin ship-igewin.',
          'Task-animigiiyag gaa-izhi-describe-igewin. Tools-animigiiyag waabamigewin, plan-animigiiyag explain-igewin, aaniishin check-igewin.',
          'File path, traceback, aaniishin idea-animigiiyag paste-igewin. Investigate-igewin, next steps-animigiiyag suggest-igewin.',
          'Repo-animigiiyag waabamigewin, files-animigiiyag edit-igewin, tests-animigiiyag run-igewin, PRs-animigiiyag open-igewin. Goal-animigiiyag aaniishin, aaniishin handle-igewin.',
          'Task, question, aaniishin snippet-animigiiyag type-igewin. Session-animigiiyag remember-igewin, sources-animigiiyag cite-igewin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ aaniishin gaa-izhi-hacking-igewin?',
          '*stretches* ready gaa-izhi-code-igewin, nya',
          'mrrp! new session gaa-open-igewin',
          'biish gichi-biish, gichi-miigwech',
          'nyaaa~ OpenAmer gichi-apiitigwaa'
        ],
        bodies: [
          'fayil-iz gichi-apiitigwaa, bug-iz gichi-apiitigwaa, repo-iz gichi-apiitigwaa. nyan~',
          'wiidookaa. patch-iz, test-iz, PR-iz.!',
          'goal-iz gichi-apiitigwaa. codebase-iz gichi-apiitigwaa.',
          'error-iz gichi-apiitigwaa. debug-iz gichi-apiitigwaa.',
          'wiidookaa. fayil-iz, test-iz, commit-iz.'
        ]
      },
      concise: {
        headlines: ['Gichi-apiitigwaa.', 'Awaatigwaa', 'Gichi-apiitigwaa.', 'Awaatigwaa', 'Nimishin'],
        bodies: [
          'Wiidookaa. Ni-apiitigwaa.',
          'Code-iz, error-iz, goal-iz. Gichi-apiitigwaa.',
          'Wiidookaa. Fayil-iz, test-iz, patch-iz.',
          'Gichi-apiitigwaa. Ni-apiitigwaa.',
          'Command, question, fayil path. Ni-apiitigwaa.'
        ]
      },
      creative: {
        headlines: [
          'Repo-iz, cursor-iz',
          'Canvas-iz, compiler-iz',
          'Ni-apiitigwaa',
          'Fayil-iz, possibilities-iz',
          'Muse-iz gichi-apiitigwaa'
        ],
        bodies: [
          'Aani-wiidookaa? Idea-iz, function-iz, dream-iz.',
          'Spark-iz - feature-iz, refactor-iz, prototype-iz.',
          'Wiidookaa. Test-iz, fayil-iz, API-iz.',
          'Intent-iz. Prototype-iz, refine-iz, rewrite-iz.',
          'Wiidookaa. Remix-iz, adapt-iz, commit-iz.'
        ]
      },
      helpful: {
        headlines: ['Gichi-apiitigwaa', 'Aani-wiidookaa?', 'Ni-apiitigwaa', 'Wiidookaa', 'Booz, OpenAmer ni-izaa'],
        bodies: [
          'Repo-iz, test-iz, bug-iz, PR-iz. Ni-apiitigwaa.',
          'Fayil-iz, error-iz, wiidookaa.',
          'Review-iz, test-iz, function-iz. Wiidookaa.',
          'Edit-iz, command-iz, web-iz, bug-iz. Wiidookaa.',
          'Repo path-iz, question-iz. Ni-apiitigwaa.'
        ]
      },
      hype: {
        headlines: [
          'GICHI-APIITIGWAA! SHIP-IZ!',
          'OpenAmer ᐄᐄᐄᐄ. ᐄᐄᐄᐄ.',
          "Session-iz, W's-iz",
          'DIALED IN',
          'Gichi-apiitigwaa. Gichi-apiitigwaa.'
        ],
        bodies: [
          'Bug-iz, repo-iz, feature-iz - LOCKED IN. Diffs-iz. Tests-iz.',
          'Task-iz. Fayil-iz, test-iz, PR-iz.',
          "Bug-iz. Read-iz, patch-iz, test-iz, commit-iz. LET'S GO.",
          'Wiidookaa. Fayil-iz, test-iz, commit-iz. Go go go.',
          'Typo-iz, refactor-iz. Clean code-iz. WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'boooz! ni-apiitigwaa! (^_^)',
          'openamer-chan ni-izaa! <3',
          'ni-code-iz together!! :3',
          'ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ~',
          'ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ! (>.<)'
        ],
        bodies: [
          'bug-iz, fayil path-iz. fix-iz. tests-iz, diffs-iz, PRs-iz! *sparkle*',
          'wiidookaa! refactors-iz, helpers-iz, repos-iz (>w<)',
          'error-iz, goal-iz, folder-iz. tidy-iz, commit-iz!',
          'one task-iz, neatly! test-iz, patch-iz, repo-iz <3',
          'booz, stack trace-iz! untangle-iz together!'
        ]
      },
      noir: {
        headlines: [
          'Repo-iz, rainy night-iz',
          'Cursor-iz. Ni-izaa.',
          'OpenAmer. Koodizigewin-inaatigewin.',
          'Gichi-biizhigad, open prompt',
          'Aaniishii-biizhigad'
        ],
        bodies: [
          'Aaniishii gichi-biizhigad. Nindaa-niizhigam, nindaa-inaatigam, nindaa-biizhigam.',
          'Bug-izhigad. Nindaa-biizhigam. Aaniishii-biizhigad.',
          'Paste-izhigad stack trace, suspect file, alibi. Nindaa-inaatigam, nindaa-biizhigam.',
          'Bug-izhigad. Repo-izhigad. Nindaa-biizhigam, nindaa-patch-izhigam.',
          'Typo, segfault, architecture - nindaa-biizhigam. Clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodizigewin-inaatigewin. Maajidizhigad.',
          'Blinking cursor, open mind',
          'ᐊᑲᐣ ᐊᑲᐣ ᐊᑲᐣ ᐊᑲᐣ',
          'ᐊᑲᐣ ᐊᑲᐣ, ᐊᑲᐣ ᐊᑲᐣ',
          'ᐊᑲᐣ ᐊᑲᐣ ᐊᑲᐣ ᐊᑲᐣ ᐊᑲᐣ'
        ],
        bodies: [
          'Aaniishii-biizhigad? Describe-izhigad, nindaa-inaatigam.',
          'Bug-izhigad. Share-izhigad; nindaa-inaatigam, nindaa-biizhigam.',
          'Aaniishii-biizhigad? Nindaa-inaatigam, nindaa-edit-izhigam, nindaa-verify-izhigam.',
          'Describe-izhigad. Nindaa-biizhigam files, tests, docs.',
          'Share-izhigad path, puzzle, principle. Nindaa-trace-izhigam, nindaa-propose-izhigam.'
        ]
      },
      pirate: {
        headlines: [
          'Aboozhoo! Gichi-api gaa-izhi-biizhigamig',
          'OpenAmer gaa-izhi-biizhigamig, arrr',
          'Aaniin, aaniin gaa-izhi-biizhigamig, nishgaa?',
          'Gaa-izhi-biizhigamig, keyboard gaa-izhi-biizhigamig',
          'Yo ho! Gaa-izhi-biizhigamig'
        ],
        bodies: [
          'Aaniin gaa-izhi-biizhigamig - bug, feature, aaniin gaa-izhi-biizhigamig - nindaa-izhi-biizhigamig, matey. Diffs gaa-izhi-biizhigamig.',
          'Aaniin gaa-izhi-biizhigamig (code) nindaa-izhi-biizhigamig, fire the cannons (tests), hoist a clean PR.',
          'Paste an error aaniin gaa-izhi-biizhigamig. Nindaa-izhi-biizhigamig stack trace aaniin gaa-izhi-biizhigamig: green tests.',
          'Aaniin gaa-izhi-biizhigamig X marks the spot. Nindaa-izhi-biizhigamig, edit, aaniin commit gaa-izhi-biizhigamig, arrr.',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐄᐣᐣ ᐊᑲᐣᐣ, ᐄᐣᐣ ᐊᑲᐣᐣ. ᐄᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ.'
        ]
      },
      shakespeare: {
        headlines: [
          'Nimishinaabemowin, gii-giizhigad gii-giizhigad?',
          'ᐊᑲᐣᐣ! OpenAmer ᐊᑲᐣᐣ ᐊᑲᐣᐣ',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ?',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ',
          'ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ'
        ],
        bodies: [
          'Gii-giizhigad gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad.',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ. ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ.',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ. ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ.',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ. ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ.',
          'ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ. ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ, ᐊᑲᐣᐣ ᐊᑲᐣᐣ - ᐊᑲᐣᐣ ᐊᑲᐣᐣ ᐊᑲᐣᐣ.'
        ]
      },
      surfer: {
        headlines: [
          'Gii-giizhigad, gii-giizhigad?',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ'
        ],
        bodies: [
          'Gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad. Gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad.',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ'
        ]
      },
      teacher: {
        headlines: [
          'Gii-giizhigad gii-giizhigad',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᒫᒫᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ'
        ],
        bodies: [
          'Gii-giizhigad gii-giizhigad, gii-giizhigad, gii-giizhigad. Gii-giizhigad gii-giizhigad, gii-giizhigad, gii-giizhigad, gii-giizhigad.',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ ᐊᐣᐣᐣ'
        ]
      },
      technical: {
        headlines: [
          'Gii-giizhigad gii-giizhigad. Gii-giizhigad gii-giizhigad.',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ',
          'ᐊᐣᐣᐣ ᐊᐣᐣᐣ'
        ],
        bodies: [
          'Provide repo path, failing test, aaniin stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send a prompt gaa-izhi-biizhigamig tool calls. Supports multi-file edits, test runs, git ops, aaniin web fetches.',
          'Enter task. Nindaa-izhi-biizhigamig plan, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language aaniin structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe the change; nindaa-izhi-biizhigamig diffs aaniin test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu nindaa-izhi-biizhigamig hewp!',
          'openamer-san gaa-izhi-biizhigamig wistening',
          '*agaasaa mazinaakizigan noondaagwadoon*',
          'Mawin igo fix things together!',
          'Andawenim igo command!'
        ],
        bodies: [
          'paste a buggy fiwe aaniin goaw~ nindaa-izhi-biizhigamig wead, patch, aaniin test, aww with tiny pawprints on the diff owo',
          'teww me the task, no matter how smoww~ nindaa-izhi-biizhigamig cwean commits aaniin gentwe refactors, nyuu~',
          'ᐊᑎᐣ ᐊᓂᐄᐣ ᐊᐣᐄᐣ ᐄᐣᐄᐣ! ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ',
          'ᐊᑎᐣ ᐊᓂᐄᐣ ᐊᐣᐄᐣ ᐊᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ. ᓂᐣᐄᐣ ᓂᐣᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ~',
          'ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ. ᐊᑎᐣ ᐊᓂᐄᐣ, ᓂᐣᐄᐣ ᓂᐣᐄᐣ'
        ]
      }
    },
    fallback: {
      headlines: [
        'Gii-giizhigad gii-giizhigad gii-giizhigad?',
        'ᐊᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ?',
        'ᐊᐣᐄᐣ OpenAmer ᓂᐣᐄᐣ ᓂᐣᐄᐣ?',
        'ᐊᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ?',
        'ᐊᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ?'
      ],
      bodies: [
        'Gii-giizhigad gii-giizhigad, gii-giizhigad, gii-giizhigad. Gii-giizhigad gii-giizhigad gii-giizhigad gii-giizhigad.',
        'ᐊᑎᐣ ᐊᓂᐄᐣ, ᐊᓂᐄᐣ, ᐊᓂᐄᐣ. ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ.',
        'ᐊᑎᐣ ᐊᓂᐄᐣ, ᐊᓂᐄᐣ, ᐊᓂᐄᐣ. ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ.',
        'ᐊᑎᐣ ᐊᓂᐄᐣ, ᐊᓂᐄᐣ, ᐊᓂᐄᐣ. ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ ᓂᐣᐄᐣ.',
        'ᐊᓂᔑᐣ ᑲᔑᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ. ᓂᔑᐣ ᓂᔑᐣ ᓂᔑᐣ ᓂᔑᐣ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ᐊᓂᔅᐦᐣ. ᐊᑕᐣ ᐄᐣᐣᐣ ᐣᐣᐣ?',
        'ᐊᓂᔑᐣ ${label} OpenAmer ᐊᓂᔑᐣ ᐊᓂᔑᐣ?',
        '${label} ᐊᓂᔑᐣ ᐊᓂᔑᐣ.',
        'ᐊᓂᔑᐣ ${label} OpenAmer ᐊᓂᔑᐣ ᐊᓂᔑᐣ?',
        'ᐊᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ?'
      ],
      bodies: [
        'Gii-giizhigad gii-giizhigad gii-giizhigad. Gii-giizhigad gii-giizhigad gii-giizhigad gii-giizhigad.',
        'ᐊᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ. ᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ.',
        'ᐊᓂᔑᐣ ᐊᓂᔑᐣ, ᐊᓂᔑᐣ, ᐊᓂᔑᐣ. ᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ.',
        'ᐊᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ. ᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ.',
        'ᐊᓂᔑᐣ ᐊᓂᔑᐣ ᐊᓂᔑᐣ ᓂᔑᐣ ${label} ᐊᓂᔑᐣ.'
      ]
    }
  },
  menu: {
    file: "Mazina'igan",
    view: 'Waabandan',
    agent: 'ᐊᑲᐣᑇ',
    help: 'Wiidookawin',
    newSession: 'Oshki-maajitaawin',
    settings: 'Izhichigewinan',
    sidebar: 'Pakitinaagan',
    fileBrowser: "Mazina'igan Nandawaabandan",
    layoutEditor: 'Izhichigewin Aazhewebinige',
    skills: 'ᐃᑲᐣᑇ',
    cron: 'Gikendamawin Anokiiwinan',
    profiles: 'ᐱᐣᑇ',
    agents: 'ᐊᑲᐣᑇᐣ',
    artifacts: 'ᐊᐣᑇ',
    keybinds: 'Mazinaakizigan Gabaashkizwinan',
    about: 'Noondaagotoon OpenAmer',
    search: 'ᐄᐣᑇ',
    language: 'Inwewin',
    theme: 'Izhinaagoziwin',
    themeLight: 'Waaseyaa',
    themeDark: 'Dibikad',
    themeSystem: 'ᐄᐣᑇ'
  }
})
