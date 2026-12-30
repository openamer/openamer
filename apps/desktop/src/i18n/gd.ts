import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// gd — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const gd = defineLocale({
  common: {
    apply: 'Cuir an sàs',
    back: 'Air ais',
    save: 'Sàbhail',
    saving: "A' sàbhaladh…",
    cancel: 'Sguir',
    change: 'Atharraich',
    choose: 'Tagh',
    clear: 'Glan',
    close: 'Dùin',
    collapse: 'Lùb',
    confirm: 'Dearbh',
    connect: 'Ceangail',
    connecting: "A' ceangal",
    continue: 'Lean air',
    copied: 'Air a chopaigeadh',
    copy: 'Dèan lethbhreac',
    copyFailed: "Dh'fhàillig dèanamh lethbhreic",
    delete: 'Sguab às',
    docs: 'Sgrìobhainnean',
    done: 'Dèanta',
    error: 'Mearachd',
    expand: 'Leudaich',
    failed: "Dh'fhàillig",
    formatJson: 'Fòrmataich JSON',
    free: 'Saor',
    loading: "A' luchdachadh…",
    notSet: 'Gun shuidheachadh',
    refresh: 'Ath-nuadhaich',
    remove: 'Thoir air falbh',
    replace: 'Cuir an àite',
    retry: 'Feuch a-rithist',
    run: 'Ruith',
    send: 'Cuir',
    set: 'Suidhich',
    skip: 'Leig seachad',
    update: 'Ùraich',
    on: 'Air',
    off: 'Dheth',
    tryHint: term => `Feuch “${term}”`
  },
  fileMenu: {
    revealFinder: 'Noch ann an Finder',
    revealExplorer: 'Noch ann an File Explorer',
    revealFileManager: 'Fosgail am pasgan anns a bheil e',
    revealInSidebar: 'Taisbean sa chraobh-fhaidhle',
    copyPath: 'Dèan lethbhreac den t-slighe',
    copyRelativePath: 'Dèan lethbhreac den t-slighe choibhneil',
    rename: 'Ath-ainmich…',
    delete: 'Sguab às',
    renameTitle: 'Ath-ainmich',
    renameLabel: 'Ainm ùr',
    deleteBody: "Thèid a ghluasad dhan Sgudal — 's urrainn dhut a thoirt air ais às a sin.",
    pathCopied: 'Slighe air a lethbhreacadh',
    deleteTitle: name => `An sguab thu às ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: "Cailleadh an ceangal ris a' gheata",
      gatewaySignInRequired: 'Feumar clàradh a-steach don gheata',
      ipcBridgeUnavailable: 'Chan eil drochaid IPC an deasga ri fhaighinn.',
      backgroundExited: 'Thàinig pròiseas cùl-raoin OpenAmer gu crìch.',
      backgroundExitedDuringStartup: 'Thàinig pròiseas cùl-raoin OpenAmer gu crìch rè tòiseachaidh.',
      backendStopped: 'Cùl-chrìoch air stad',
      desktopBootFailed: "Dh'fhàillig tòiseachadh an deasg"
    },
    failure: {
      title: "Cha b' urrainn do OpenAmer tòiseachadh",
      description:
        "Cha tàinig an geata cùl-raoin suas. Feuch aon de na ceumannan ath-shlànachaidh gu h-ìosal. Chan eil dad an seo a' sguabadh às do chòmhraidhean no do roghainnean.",
      remoteTitle: 'Feumar clàradh a-steach don gheata iomallach',
      remoteDescription:
        "Tha an seisean geata iomallach agad air tighinn gu crìch. Clàraich a-steach a-rithist gus ath-cheangal. Chan eil dad an seo a' sguabadh às do chòmhraidhean no do roghainnean.",
      retry: 'Feuch a-rithist',
      repairInstall: 'Càirich an stàladh',
      useLocalGateway: 'Cleachd an geata ionadail',
      gatewaySettings: "Roghainnean a' gheata",
      back: 'Air ais',
      openLogs: 'Fosgail na logaichean',
      repairHint:
        "Bidh càradh ag ath-ruith an stàlaicheir agus dh'fhaodadh e beagan mhionaidean a thoirt air inneal ùr.",
      signOutAndSignIn: 'Clàraich a-mach & clàraich a-steach',
      remoteFailureHint:
        "Thoir sùil air URL a' gheata agus clàradh a-steach fo Roghainnean a' gheata, no tionndaidh chun gheata ionadail.",
      hideRecentLogs: 'Falaich na logaichean o chionn ghoirid',
      showRecentLogs: 'Seall na logaichean o chionn ghoirid',
      signedInTitle: 'Clàraichte a-steach',
      signedInMessage: "Ag ath-cheangal ris a' gheata iomallach…",
      signInIncompleteTitle: 'Clàradh a-steach neo-chrìochnaichte',
      signInIncompleteMessage: 'Dhùin an uinneag clàraidh a-steach mus do chrìochnaich an dearbhadh-aithne.',
      signInFailed: "Dh'fhàillig clàradh a-steach",
      signInToRemoteGateway: 'Clàraich a-steach don gheata iomallach',
      identityProvider: 'do sholaraiche dearbh-aithne',
      remoteSignInHint: signInLabel =>
        `Clàraichidh seo a-mach à seisean sàbhailte a’ bhrabhsair chèin thu is fosglaidh e ${signInLabel} an uair sin. Cleachd an geata ionadail gus atharrachadh dhan bhun-siostam a tha ’na bhroinn.`,
      signInWithProvider: provider => `Clàraich a-steach le ${provider}`
    },
    ready: 'Tha OpenAmer Desktop deiseil',
    steps: {
      connectingGateway: "A' ceangal ri geata beò deasg",
      loadingSettings: "A' luchdachadh roghainnean OpenAmer",
      loadingSessions: "A' luchdachadh seiseanan o chionn ghoirid",
      startingDesktopConnection: "A' tòiseachadh ceangal deasg",
      startingOpenAmerDesktop: "A' tòiseachadh OpenAmer Desktop…"
    },
    desktopBootFailedWithMessage: message => `Dh’fhàillig tòiseachadh an deasga: ${message}`
  },
  notifications: {
    region: 'Brathan',
    hide: 'Falaich',
    show: 'Seall',
    clearAll: 'Falamhaich na h-uile',
    dismiss: 'Cuir air falbh am brath',
    details: 'Mion-fhiosrachadh',
    copyDetail: 'Dèan lethbhreac den mhion-fhios',
    copyDetailFailed: "Cha b' urrainn mion-fhios a' bhrath a lethbhreacadh",
    backendOutOfDateTitle: 'Cùl-sheirbhis seann-fhasanta',
    backendOutOfDateMessage:
      "Tha do chùl-sheirbhis OpenAmer nas sine na an togail deasg seo agus dh'fhaodadh nach obraich i gu ceart. Ùraich gus an co-thaobhaich iad.",
    installMethodUnsupportedTitle: 'Modh stàlaidh gun taic',
    updateOpenAmer: 'Ùraich OpenAmer',
    updateReadyTitle: 'Ùrachadh deiseil',
    seeWhatsNew: 'Faic na tha ùr',
    errors: {
      elevenLabsNeedsKey: 'Feumaidh ElevenLabs STT ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'Dhiùlt ElevenLabs an iuchair API (401).',
      gatewayAuthFailed: "Dh'fhàillig dearbhadh-aithne a' gheata — thoir sùil air API_SERVER_KEY agad.",
      methodNotAllowed:
        'Dhiùlt cùl-chrìoch na deasga an t-iarrtas sin (405 Chan eil an dòigh ceadaichte). Feuch OpenAmer Desktop ath-thòiseachadh.',
      microphonePermission: "Chaidh cead a' mhicreofon a dhiùltadh.",
      openaiRejectedApiKey: 'Dhiùlt OpenAI an iuchair API.',
      openaiTtsNeedsKey: 'Feumaidh OpenAI TTS VOICE_TOOLS_OPENAI_KEY no OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `Dhiùlt OpenAI an iuchair API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Rèitich cainnt-gu-teacsa gus modh gutha a chleachdadh.',
      couldNotStartSession: "Cha b' urrainn dhuinn seisean gutha a thòiseachadh.",
      microphoneAccessDenied: "Chaidh ruigsinneachd a' mhicreofon a dhiùltadh.",
      microphoneConstraintsUnsupported: "Chan eil an inneal seo a' toirt taic do chuingealan a' mhicreofon.",
      microphoneFailed: "Dh'fhàillig a' mhicreofon.",
      microphoneInUse: "Tha a' mhicreofon ga cleachdadh le aplacaid eile mu thràth.",
      microphonePermissionDenied: "Chaidh cead a' mhicreofon a dhiùltadh.",
      microphoneStartFailed: "Cha b' urrainn dhuinn clàradh a' mhicreofon a thòiseachadh.",
      microphoneUnsupported: "Chan eil an àrainneachd-ruith seo a' toirt taic do chlàradh a' mhicreofon.",
      noMicrophone: 'Cha deach micreofon a lorg.',
      noSpeechDetected: 'Cha deach cainnt a lorg.',
      playbackFailed: "Dh'fhàillig ath-chluich gutha.",
      recordingFailed: "Dh'fhàillig clàradh gutha.",
      transcriptionFailed: "Dh'fhàillig tar-sgrìobhadh gutha.",
      transcriptionUnavailable: 'Chan eil tar-sgrìobhadh guth ri fhaighinn fhathast.',
      tryRecordingAgain: 'Feuch ri clàradh a-rithist.',
      unavailable: 'Chan eil guth ri fhaighinn'
    },
    native: {
      approvalTitle: 'Feum air aonta',
      approveAction: 'Ceadaich',
      rejectAction: 'Diùlt',
      inputTitle: 'Feum air inntrigeadh',
      inputBody: "Tha OpenAmer a' feitheamh ri do fhreagairt.",
      turnDoneTitle: 'Tha OpenAmer crìochnaichte',
      turnDoneBody: 'Tha am freagairt deiseil.',
      turnErrorTitle: "Dh'fhàillig a' chuairt",
      backgroundDoneTitle: 'Tha an gnìomh cùil deiseil.',
      backgroundFailedTitle: "Dh'fhàillig an gnìomh cùil.",
      creditsTitle: 'Creideasan'
    },
    more: count => `${count} a bharrachd ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Tha ${count} atharrachadh ùr${count === 1 ? '' : 's'} ri fhaighinn.`
  },
  billingBlock: {
    titleOpenamer: 'Chan eil creideasan OpenAmer air fhàgail',
    fallbackMessage: "Tha do chunntas gun chreideasan. Cuir creideasan ris gus cumail a' dol.",
    openBilling: 'Fosgail bileachadh',
    addCredits: 'Cuir creideasan ris',
    dismiss: 'Dìobair',
    titleProvider: provider => `Chan eil creideasan air fhàgail — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Falaich am bàr-taobh',
    showSidebar: 'Seall am bàr-taobh',
    search: 'Lorg',
    searchTitle: 'Lorg seiseanan, seallaidhean agus gnìomhan',
    swapSidebarSides: "Iomlaid taobhan a' bhàr-taobh",
    swapSidebarSidesTitle: "Iomlaid taobhan nan seiseanan agus a' bhrabhsair fhaidhlichean",
    hideRightSidebar: 'Falaich am bàr-taobh deas',
    showRightSidebar: 'Seall am bàr-taobh deas',
    muteHaptics: 'Mùch haptics',
    unmuteHaptics: 'Dì-mhùch haptics',
    openSettings: 'Fosgail roghainnean',
    openStarmap: 'Fosgail graf cuimhne',
    openKeybinds: 'Ath-ghoiridean meur-chlàir',
    layoutEditor: 'Deasaiche dealbhaidh',
    layoutEditorTitle: 'Deasaiche crutha — cliog ⌘ gus an cruth ath-shuidheachadh',
    minimize: 'Lùghdaich',
    maximize: 'Meudaich',
    closeWindow: 'Dùin'
  },
  keybinds: {
    title: 'Ath-ghoiridean meur-chlàir',
    search: 'Lorg ath-ghoiridean…',
    rebind: 'Ath-cheangal',
    reset: 'Ath-shuidheachadh gu bunaiteach',
    resetAll: 'Ath-shuidheachadh na h-uile',
    pressKey: 'Brùth air iuchair…',
    set: 'Suidhich',
    categories: {
      composer: 'Cumadair',
      profiles: 'Pròifilean',
      session: 'Seisean',
      navigation: 'Seòladh',
      view: 'Sealladh'
    },
    actions: {
      'keybinds.openPanel': "Fosgail geàrr-iuchraichean a' mheur-chlàir",
      'nav.commandPalette': 'Fosgail pailead àithne',
      'nav.commandCenter': 'Fosgail ionad àithne',
      'nav.settings': 'Fosgail roghainnean',
      'nav.profiles': 'Fosgail pròifilean',
      'nav.skills': 'Fosgail sgilean',
      'nav.messaging': 'Fosgail teachdaireachd',
      'nav.artifacts': 'Fosgail artefactan',
      'nav.cron': 'Fosgail obraichean clàraichte',
      'nav.agents': 'Fosgail riochdairean',
      'session.new': 'Seisean ùr',
      'session.newTab': 'Taba seisein ùir',
      'session.newWindow': 'Uinneag ùr',
      'session.next': 'An ath sheisean',
      'session.prev': 'Seisean roimhe',
      'session.slot.1': 'Atharraich gu seisean o chionn ghoirid 1',
      'session.slot.2': 'Atharraich gu seisean o chionn ghoirid 2',
      'session.slot.3': 'Atharraich gu seisean o chionn ghoirid 3',
      'session.slot.4': 'Atharraich gu seisean o chionn ghoirid 4',
      'session.slot.5': 'Atharraich gu seisean o chionn ghoirid 5',
      'session.slot.6': 'Atharraich gu seisean o chionn ghoirid 6',
      'session.slot.7': 'Atharraich gu seisean o chionn ghoirid 7',
      'session.slot.8': 'Atharraich gu seisean o chionn ghoirid 8',
      'session.slot.9': 'Atharraich gu seisean o chionn ghoirid 9',
      'session.focusSearch': 'Lorg seiseanan',
      'session.togglePin': 'Prìne / dì-phrìne an seisean làithreach',
      'workspace.newWorktree': 'Crann-obrach ùr',
      'composer.focus': 'Cuir fòcas air an sgrìobhadair',
      'composer.modelPicker': 'Fosgail tagraiche mhodail',
      'composer.voice': 'Tòisich / stad còmhradh gutha',
      'view.toggleSidebar': 'Togla bàr-taobh nan seisean',
      'view.toggleRightSidebar': 'Togla brabhsair fhaidhlichean',
      'view.toggleReview': 'Togla pannal lèirmheis',
      'view.showFiles': 'Seall brabhsair fhaidhlichean',
      'view.showTerminal': 'Tog teirmeanail',
      'view.newTerminal': 'Teirmeanail ùr',
      'view.nextTerminal': 'An ath theirmeanail',
      'view.prevTerminal': 'An teirmeanail roimhe',
      'view.closeTerminal': 'Dùin teirmeanail',
      'view.terminalSelection': 'Cuir taghadh teirmeanail chun an ionaid sgrìobhaidh',
      'view.closeTab': 'Dùin taba',
      'view.reopenTab': 'Ath-fhosgail taba dùinte',
      'view.flipPanes': "Iomlaid taobhan a' bhàr-taobh",
      'appearance.toggleMode': 'Tog soilleir / dorcha',
      'profile.default': 'Athraich gu pròifil bhunaiteach',
      'profile.switch.1': 'Athraich gu pròifil 1',
      'profile.switch.2': 'Athraich gu pròifil 2',
      'profile.switch.3': 'Athraich gu pròifil 3',
      'profile.switch.4': 'Athraich gu pròifil 4',
      'profile.switch.5': 'Athraich gu pròifil 5',
      'profile.switch.6': 'Athraich gu pròifil 6',
      'profile.switch.7': 'Athraich gu pròifil 7',
      'profile.switch.8': 'Athraich gu pròifil 8',
      'profile.switch.9': 'Athraich gu pròifil 9',
      'profile.switch.10': 'Atharraich gu pròifil 10',
      'profile.switch.11': 'Atharraich gu pròifil 11',
      'profile.switch.12': 'Atharraich gu pròifil 12',
      'profile.switch.13': 'Atharraich gu pròifil 13',
      'profile.switch.14': 'Atharraich gu pròifil 14',
      'profile.switch.15': 'Atharraich gu pròifil 15',
      'profile.switch.16': 'Atharraich gu pròifil 16',
      'profile.switch.17': 'Atharraich gu pròifil 17',
      'profile.switch.18': 'Atharraich gu pròifil 18',
      'profile.next': 'An ath phròifil',
      'profile.prev': "A' phròifil roimhe",
      'profile.toggleAll': 'Toglaich sealladh nan pròifilean uile',
      'profile.create': 'Cruthaich pròifil',
      'composer.send': 'Cuir teachdaireachd',
      'composer.newline': 'Cuir a-steach loidhne ùr',
      'composer.steer': "Stiùir a' chuairt a tha a' ruith",
      'composer.queue': 'Cuir teachdaireachd sa chiudha',
      'composer.sendQueued': 'Cuir an ath chuairt sa chiudha',
      'composer.mention': 'Luaidh air faidhlichean, pasganan, URLan',
      'composer.slash': 'Pailead àitheantan slash',
      'composer.help': 'Cobhair luath',
      'composer.history': 'Cuairtich popover / eachdraidh',
      'composer.cancel': 'Dùin popover · cuir stad air ruith'
    },
    subtitle: open => `Briog air ath-ghoirid gus a h-ath-shònrachadh · Fosglaidh ${open} am panail seo a-rithist.`,
    conflictWith: label => `Sònraichte do “${label}” cuideachd`
  },
  language: {
    label: 'Cànan',
    description: 'Tagh an cànan airson eadar-aghaidh a’ deasga.',
    saving: 'A’ sàbhaladh cànain…',
    saveError: 'Dh’fhàillig ùrachadh a’ chànain',
    switchTo: 'Atharraich cànan',
    searchPlaceholder: 'Lorg cànain…',
    noResults: 'Cha deach cànain a lorg'
  },
  settings: {
    closeSettings: 'Dùin roghainnean',
    exportConfig: 'Às-phortaich rèiteachadh',
    importConfig: 'Ion-phortaich rèiteachadh',
    resetToDefaults: 'Ath-shuidhich gu bunaitean',
    resetConfirm: 'Ath-shuidhich gach roghainn gu bunaitean OpenAmer?',
    exportFailed: 'Dh’fhàillig às-phortadh',
    resetFailed: 'Dh’fhàillig ath-shuidheachadh',
    nav: {
      providers: 'Solaraichean',
      providerAccounts: 'Cunntasan',
      providerApiKeys: 'Iuchraichean API',
      providerCustomEndpoints: 'Puingean-crìche Gnàthaichte',
      gateway: 'Geata',
      apiKeys: 'Innealan & Iuchraichean',
      keybinds: "Ath-ghoiridean a' Mheur-chlàir",
      keysTools: 'Innealan',
      keysSettings: 'Roghainnean',
      archivedChats: 'Còmhraidhean air an Tasgadh',
      about: 'Mu Dhèidhinn',
      billing: 'Bileachadh',
      notifications: 'Brathan',
      plugins: 'Plugain',
      mcp: 'MCP',
      groups: {
        chat: 'Còmhradh & freagairtean',
        connect: 'Cothrom & iuchraichean',
        behavior: 'Giùlan',
        surface: 'Eadar-aghaidh',
        system: 'Siostam'
      },
      appearanceViews: {
        display: 'Taisbeanadh',
        language: 'Cànan',
        pet: 'Companach',
        theme: 'Cuspair'
      },
      modelViews: {
        main: 'Prìomh mhodail',
        fallback: 'Modailean cùl-taic',
        auxiliary: 'Modailean taice',
        subagents: 'Fo-àidseantan',
        moa: 'Measgachadh de àidseantan'
      }
    },
    plugins: {
      empty: 'Chan eil plugain deasg air an stàladh fhathast.',
      kinds: {
        bundled: 'pasgaichte',
        disk: 'air diosg',
        runtime: 'ùine-ruith'
      },
      title: 'Plugain deasg',
      blurb:
        "Leudachain UI air an luchdachadh a-steach don aplacaid seo — air am pasgadh leis an togail, no air an leigeil a-steach don phasgan desktop-plugins (a' gabhail a-steach an fheadhainn a sgrìobhas OpenAmer). Bidh dì-ghnìomhachadh a' dì-luchdachadh plugain gu beò agus mairidh e thar ath-thòiseachadh.",
      openFolder: 'Fosgail pasgan plugan',
      rescan: 'Ath-sganaich',
      reveal: 'Taisbean sa mhanaidsear fhaidhlichean',
      enable: 'Cuir an comas',
      disable: 'Cuir à comas',
      failed: "dh'fhàillig",
      count: n => `${n} air a stàladh`,
      manage: 'Manage plugins an agent'
    },
    notifications: {
      title: 'Fiosan',
      intro:
        'Fiosan deasg dùthchasach, fa leth bho thòstaichean san aplacaid. Tha iad seo ionadail don inneal — cumaidh gach coimpiutair na suidheachaidhean aige fhèin.',
      enableAll: 'Dèan fiosan a chomasachadh',
      enableAllDesc: 'Prìomh suidse. Cuir dheth e gus gach fios gu h-ìosal a shàmhachadh.',
      focusedHint: "Bidh rabhaidhean crìochnachaidh a' dol a-mach a-mhàin nuair a bhios OpenAmer sa chùl.",
      kinds: {
        approval: {
          label: 'Aonta a dhìth',
          description: "Tha òrdugh a' feitheamh ort airson aontachadh no a dhiùltadh."
        },
        input: {
          label: 'Inntrigeadh a dhìth',
          description: "Dh'fhaighnich OpenAmer ceist no tha feum aige air facal-faire no dìomhaireachd."
        },
        turnDone: {
          label: 'Freagairt deiseil',
          description: "Thàinig cuairt gu crìch fhad 's a bha OpenAmer sa chùl."
        },
        turnError: {
          label: "Dh'fhàillig cuairt",
          description: 'Thàinig cuairt gu crìch le mearachd.'
        },
        backgroundDone: {
          label: 'Tasg cùl-raoin deiseil',
          description: 'Chaidh òrdugh teirminail cùl-raoin a chrìochnachadh.'
        },
        credits: {
          label: 'Rabhaidhean creideis',
          description: 'Ruigsinneachd creideis air a stad no air ath-nuadhachadh.'
        }
      },
      test: 'Cuir fios deuchainn',
      testTitle: 'OpenAmer',
      testBody: 'Tha fiosan ag obair.',
      testSent:
        'Chaidh an deuchainn a chur. Mura nochd dad, thoir sùil air ceadan fiosan an t-siostaim-obrachaidh agad agus Fòcas/Na cuir dragh.',
      testUnsupported: "Chan eil an siostam seo a' toirt taic do fhiosan dùthchasach.",
      completionSoundTitle: 'Fuaim crìochnachaidh',
      completionSoundDesc:
        'Cluichidh e nuair a chrìochnaicheas cuairt àidseant. Tagh ro-shuidheachadh agus ro-sheall an seo e.',
      completionSoundPreview: 'Ro-shealladh'
    },
    sections: {
      model: 'Modail',
      chat: 'Còmhradh',
      appearance: 'Coltas',
      workspace: 'Àite-obrach',
      safety: 'Sàbhailteachd',
      memory: 'Cuimhne & Co-theacsa',
      voice: 'Guth',
      advanced: 'Adhartach'
    },
    searchPlaceholder: {
      about: 'Mu dheidhinn OpenAmer Desktop',
      config: 'Lorg roghainnean...',
      gateway: 'Ceangal geata...',
      keys: 'Lorg iuchraichean API...',
      mcp: 'Lorg frithealaichean MCP...',
      sessions: 'Lorg seiseanan tasglainn...'
    },
    modeOptions: {
      light: {
        label: 'Soilleir',
        description: 'Uachdaran deasg soilleir'
      },
      dark: {
        label: 'Dorcha',
        description: 'Àite-obrach gun deàrrsadh'
      },
      system: {
        label: 'Siostam',
        description: 'Lean coltas an t-siostaim-obrachaidh'
      }
    },
    appearance: {
      title: 'Coltas',
      intro:
        'Is roghainnean taisbeanaidh deasg a-mhàin iad seo. Bidh am modh a’ smachdachadh soilleireachd; bidh an tèama a’ smachdachadh a’ phaileid cuideam agus stoidhle uachdar a’ chòmhraidh.',
      colorMode: 'Modh Dath',
      colorModeDesc: 'Tagh modh stèidhichte no leig le OpenAmer leantainn ri suidheachadh an t-siostaim agad.',
      toolViewTitle: 'Taisbeanadh Gairmean Innealan',
      toolViewDesc:
        'Bidh Bathar a’ falach uallaichean inneil amh; bidh Teicnigeach a’ sealltainn làn chur-a-steach/à-mach.',
      uiScaleTitle: 'Sgèile UI',
      translucencyTitle: 'Trìd-shoillse uinneig',
      translucencyDesc: 'Faic do dheasg tron uinneig gu lèir. macOS agus Windows a-mhàin.',
      backdropTitle: 'Cùl-raon a’ chòmhraidh',
      backdropDesc: 'An dealbh fhann den ìomhaigh air cùl a’ chòmhraidh.',
      pet: {
        intro:
          'Gabh mascot beòthail petdex a bhios a’ fleòdradh os cionn na h-aplacaid agus a’ freagairt do na tha OpenAmer a’ dèanamh — a’ ruith nuair a bhios innealan a’ cur an gnìomh, a’ dèanamh gàirdeachais air soirbheachadh, agus a’ gearan air mearachdan.',
        restartHint:
          'Feumaidh peataichean ath-thòiseachadh luath — thòisich an aplacaid a tha a’ ruith mus deach an fheart seo a chur ris. Fàg agus ath-fhosgail OpenAmer, an uair sin thig air ais an seo.',
        on: 'Air',
        off: 'Dheth',
        scaleTitle: 'Meud',
        scaleDesc: 'Ath-mheudaich am mascot fleòdraidh. Bidh e a’ buntainn gach àite sa bhad.',
        roamTitle: 'Cuairtich',
        roamDesc: 'Leig leis a’ pheata falbh air feadh na h-uinneige leis fhèin nuair a tha e saor.',
        chooseTitle: 'Tagh peata',
        chooseDesc: 'Bidh taghadh aon a’ stàladh e (ma tha feum air) agus a’ dèanamh gnìomhach e.',
        searchPlaceholder: 'Lorg peataichean…',
        unreachable:
          'Cha b’ urrainn dhuinn ruighinn air gailearaidh petdex. Thoir sùil air do cheangal agus ath-fhosgail an duilleag seo.',
        installedTag: 'stàlaichte',
        generatedTag: 'Ginnte',
        deleteBody: 'Bidh seo a’ sguabadh às a’ pheata gu maireannach — chan urrainnear a stàladh a-rithist.',
        deleteConfirm: 'Sguab às',
        renameTitle: 'Ath-ainmich peata',
        renamePlaceholder: 'Ainm do pheata',
        renameSave: 'Sàbhail',
        noneAvailable: 'Chan eil peataichean rim faighinn airson an cur air a-nis.',
        turnOnFailed: 'Cha b’ urrainn dhuinn am peata a chur air.',
        turnOffFailed: 'Cha b’ urrainn dhuinn am peata a chur dheth.',
        title: 'Peata',
        noMatch: query => `Chan eil peata sam bith a’ freagairt ri "${query}".`,
        countCapped: (cap, total) => `A’ sealltainn ${cap} à ${total} — sgrìobh gus an liosta a chaolachadh.`,
        count: n => `${n} peata${n === 1 ? '' : 's'}.`,
        uninstall: name => `Dì-stàlaich ${name}`,
        delete: name => `Sguab às ${name}`,
        deleteTitle: name => `A bheil thu airson ${name} a sguabadh às?`,
        rename: name => `Thoir ainm ùr air ${name}`,
        exportPet: name => `Às-phortaich ${name}`,
        adoptFailed: slug => `Cha b’ urrainn dhuinn gabhail ri ${slug}`,
        uninstallFailed: slug => `Cha b’ urrainn dhuinn ${slug} a dhì-stàladh`,
        renameFailed: slug => `Cha b’ urrainn dhuinn ainm ùr a thoirt air ${slug}`,
        exportFailed: slug => `Cha b’ urrainn dhuinn ${slug} às-phortadh`
      },
      embedsTitle: 'Leabachaidhean In-loidhne',
      embedsDesc:
        'Bidh ro-sheallaidhean beairteach a’ luchdachadh bho làraich treas-phàrtaidh (YouTube, X, …). Bidh Faighnich a’ sealltainn àite-coinneachaidh gus an ceadaich thu gach fear; bidh An-còmhnaidh gan luchdachadh gu fèin-ghluasadach; bidh Dheth a’ cumail ceanglaichean lom.',
      embedsAsk: 'Faighnich',
      embedsAlways: 'An-còmhnaidh',
      embedsOff: 'Dheth',
      product: 'Bathar',
      productDesc: 'Gnìomhachd innealan a tha furasta a thuigsinn le geàrr-chunntasan pongail.',
      technical: 'Teicnigeach',
      technicalDesc: 'Cuir a-steach argamaidean/toraidhean inneil amh agus mion-fhiosrachadh ìre ìosal.',
      themeTitle: 'Cuspair',
      themeDesc: 'Paileatan deasg a-mhàin. Cuirear am modh taghte an sàs air a bhàrr.',
      installTitle: 'Stàlaich bho VS Code',
      installDesc:
        'Cuir a-steach ID leudachaidh a’ Mhargaidh (m.e. dracula-theme.theme-dracula) gus a chuspair dhatha a thionndadh gu paileat deasg.',
      installButton: 'Stàlaich',
      installing: 'A’ stàladh…',
      installError: 'Cha b’ urrainn dhuinn an cuspair sin a stàladh.',
      removeTheme: 'Thoir air falbh an cuspair',
      importedBadge: 'Air a thoirt a-steach',
      installPlaceholder: 'foillsichear.leudachadh',
      uiScaleDesc: (percent: number) =>
        `Atharraichidh seo meud an teacsa is nan uidheaman-smachd air feadh na h-aplacaid. Obraichidh Cmd/Ctrl le +, - agus 0 cuideachd. An-dràsta: ${percent}%.`,
      embedsReset: (count: number) => `Ath-shuidhich ${count} ceadaichte ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile =>
        `Air a shàbhaladh dhan phròifil ${profile} — cumaidh gach pròifil an t-ùrlar aice fhèin.`,
      installed: name => `Chaidh “${name}” a stàladh.`,
      themeDescriptions: {
        cyberpunk: 'Uaine neon air dubh — terminal matrix',
        ember: 'Criomhan te is bronz — fàire an àirne',
        midnight: 'Gorm-lila domhainn le cinnte fuar',
        mono: 'Liath-ìomhar glan — minimal agus air an dùn',
        openamer: 'Neutraleach glainne le cinnte gorm OpenAmer',
        'openamer-2026': 'Liath neodrach, gnìomhan faisg air dubh, sgrìobhaiche pill — an inbhe 2026',
        slate: 'Gorm sglèata fionnar — cuspair luchd-leasachaidh le fòcas',
        'openamer-2027': 'Canabhas pàipeir le sreathan, dorcha obsidian, aon chomharra gorm — inbhe 2027'
      },
      themeSearchPlaceholder: 'Lorg do chuspairean no VS Code Marketplace…',
      themeMarketplaceTag: 'Bhon VS Code Marketplace'
    },
    about: {
      heading: 'Deasg OpenAmer',
      versionUnavailable: 'Chan eil an tionndadh ri fhaighinn.',
      updates: 'Ùrachaidhean',
      checkNow: 'Thoir sùil a-nis',
      checking: 'A’ sgrùdadh…',
      seeWhatsNew: 'Faic na tha ùr',
      updateNow: 'Ùraich a-nis',
      releaseNotes: 'Nòtaichean sgaoilidh',
      onLatest: 'Tha thu air an tionndadh as ùire.',
      installing: 'Tha ùrachadh ga stàladh an-dràsta.',
      cantUpdate: 'Chan urrainn don togail seo e fhèin ùrachadh on taobh a-staigh den aplacaid.',
      cantReach: 'Cha b’ urrainn dhuinn ruighinn air an fhrithealaiche ùrachaidh.',
      tapCheck: 'Tap air “Thoir sùil a-nis” gus ùrachaidhean a lorg.',
      justNowSuffix: '· dìreach a-nis',
      automaticUpdates: 'Ùrachaidhean fèin-ghluasadach',
      automaticUpdatesDesc:
        'Bidh OpenAmer a’ sgrùdadh ùrachaidhean gu fèin-ghluasadach sa chùlaibh agus a’ toirt fios dhut nuair a bhios fear deiseil.',
      never: 'A-riamh',
      justNow: 'dìreach a-nis',
      version: value => `Tionndadh ${value}`,
      updateReady: count => `Tha ùrachadh ùr deiseil (${count} atharrachadh${count === 1 ? '' : 's'} na bhroinn).`,
      lastChecked: age => `An sgrùdadh mu dheireadh: ${age}`,
      branchCommit: (branch, commit) => `Meur ${branch} · Com-pàirteachadh ${commit}`,
      minAgo: count => `${count} mion. air ais`,
      hoursAgo: count => `${count} uairean a thìde air ais`,
      daysAgo: count => `${count} làithean air ais`
    },
    config: {
      none: 'Chan eil',
      noneParen: '(chan eil)',
      builtinOnly: 'A-staigh a-mhàin',
      notSet: 'Gun suidheachadh',
      commaSeparated: 'luachan sgaraichte le cromagan',
      loading: "A' luchdachadh rèiteachadh OpenAmer...",
      emptyTitle: 'Chan eil dad ri rèiteachadh',
      emptyDesc: 'Chan eil suidheachaidhean atharrachail san roinn seo.',
      failedLoad: "Dh'fhàillig luchdachadh nan suidheachaidhean",
      autosaveFailed: "Dh'fhàillig fèin-shàbhaladh",
      imported: 'Rèiteachadh air a thoirt a-steach',
      invalidJson: 'JSON rèiteachaidh mì-dhligheach',
      keepAwakeTitle: 'Cum an coimpiutair na dhùisg',
      keepAwakeDesc:
        'Cuir stad air an inneal seo bho chadal gus an lean ruith fhada no thar-oidhche. Faodaidh an taisbeanadh fhathast maolachadh.'
    },
    credentials: {
      pasteKey: 'Cuir iuchair a-steach',
      optional: 'Roghainneil',
      enterValueFirst: 'Cuir a-steach luach an toiseach.',
      couldNotSave: "Cha b' urrainn an teisteas a shàbhaladh.",
      remove: 'Thoir air falbh',
      getKey: 'Faigh iuchair',
      saving: "A' sàbhaladh",
      pasteLabelKey: label => `Cuir ann iuchair ${label}`
    },
    envActions: {
      credentialActions: 'Gnìomhan teisteanais',
      manageInKeys: 'Stiùirich ann an Iuchraichean API',
      docs: 'Sgrìobhainnean',
      hideValue: 'Falaich an luach',
      revealValue: 'Nochd an luach',
      replace: 'Cuir an àite',
      set: 'Suidhich',
      clear: 'Glan',
      actionsFor: label => `Gnìomhan airson ${label}`
    },
    gateway: {
      loading: "A' luchdachadh roghainnean geata...",
      unavailableTitle: 'Chan eil roghainnean geata rim faighinn',
      unavailableDesc: "Chan eil drochaid IPC an deasga a' nochdadh roghainnean geata.",
      title: 'Ceangal geata',
      envOverride: 'tar-sgrìobhadh env',
      intro:
        "Bidh OpenAmer Desktop a' tòiseachadh a gheata ionadail fhèin gu bunaiteach. Cleachd geata air astar nuair a tha thu airson gum bi an aplacaid seo a' stiùireadh cùl-raon OpenAmer a tha mar-thà a' ruith air inneal eile no air cùl proxy earbsach. Tagh pròifil gu h-ìosal gus òstair air astar fhèin a thoirt dhi.",
      appliesTo: "A' buntainn ri",
      allProfiles: 'Gach pròifil',
      defaultConnection: 'Ceangal bunaiteach airson gach pròifil aig nach eil tar-sgrìobhadh fhèin.',
      envOverrideTitle: "Tha caochladairean àrainneachd a' stiùireadh an t-seisein deasga seo.",
      envOverrideDesc:
        'Dì-shuidhich OPENAMER_DESKTOP_REMOTE_URL agus OPENAMER_DESKTOP_REMOTE_TOKEN gus an roghainn shàbhailte gu h-ìosal a chleachdadh.',
      cloudNoAgents: {
        before: 'Cha deach àidseant sam bith a lorg air a’ chunntas seo. Cruthaich fear anns a’',
        linkText: 'phortal OpenAmer',
        after: ', an uair sin ath-nuadhaich.'
      },
      cloudRefresh: 'Ath-nuadhaich',
      cloudConnect: 'Ceangail',
      cloudConnecting: 'A’ ceangal…',
      cloudDiscoverFailed: 'Cha b’ urrainn dhuinn na h-àidseantan OpenAmer Cloud agad a luchdachadh',
      cloudConnectFailed: 'Cha b’ urrainn dhuinn ceangal ris an àidseant sin',
      cloudSignInFailed: 'Dh’fhàillig clàradh a-steach OpenAmer Cloud',
      cloudSignedOutTitle: 'Chaidh clàradh a-mach à OpenAmer Cloud',
      cloudSignedOutMessage: 'Chaidh seisean OpenAmer Cloud a ghlanadh.',
      cloudConnectedTitle: 'Ceangailte',
      cloudConnectedPill: 'Ceangailte',
      cloudAgentProvisioning: 'A’ solarachadh…',
      remoteUrlTitle: 'URL iomallach',
      remoteUrlDesc:
        'URL bunaiteach airson cùl-raon deas-bhòrd iomallach. Tha taic ann airson ro-leasachain slighe, mar eisimpleir /openamer.',
      probing: 'A’ sgrùdadh mar a bhios an geata seo a’ dearbhadh…',
      probeError:
        'Cha b’ urrainn dhuinn a’ gheata seo a ruighinn fhathast. Thoir sùil air an URL — nochdaidh an dòigh-dearbhaidh nuair a fhreagras e.',
      signedIn: 'Clàraichte a-steach',
      signIn: 'Clàraich a-steach',
      signOut: 'Clàraich a-mach',
      authTitle: 'Dearbhadh-aithne',
      authSignedInPassword:
        'Bidh an geata seo a’ cleachdadh ainm-cleachdaidh agus facal-faire. Tha thu clàraichte a-steach; bidh an seisean ag ùrachadh gu fèin-ghluasadach.',
      authSignedInOauth:
        'Bidh an geata seo a’ cleachdadh OAuth. Tha thu clàraichte a-steach; bidh an seisean ag ùrachadh gu fèin-ghluasadach.',
      authNeedsPassword:
        'Bidh an geata seo a’ cleachdadh ainm-cleachdaidh agus facal-faire. Clàraich a-steach gus an aplacaid deasg seo a cheadachadh.',
      tokenTitle: 'Tòcan seisein',
      tokenDesc:
        'An tòcan seisein deas-bhùird a thathar a’ cleachdadh airson ruigsinneachd REST agus WebSocket. Fàg bàn gus an tòcan a chaidh a shàbhaladh a chumail.',
      savedToken: 'air a shàbhaladh',
      pasteSessionToken: 'Cuir tòcan seisein ann',
      testRemote: 'Deuchainn iomallach',
      saveForRestart: 'Sàbhail airson an ath-thòiseachadh',
      saveAndReconnect: 'Sàbhail agus ath-cheangail',
      diagnostics: 'Diagnosachd',
      diagnosticsDesc:
        "Follaich desktop.log ann am manaidsear fhaidhlichean agad — feumail nuair a dh'fhàillicheas an geata ri tòiseachadh.",
      openLogs: 'Fosgail logaichean',
      incompleteTitle: 'Geata iomallach neo-choileanta',
      incompleteSignIn: 'Cuir a-steach URL iomallach agus clàraich a-steach mus tionndaidh thu gu iomallach.',
      incompleteToken: 'Cuir a-steach URL iomallach agus tòcan seisein mus tionndaidh thu gu iomallach.',
      incompleteSignInTest: 'Cuir a-steach URL iomallach agus clàraich a-steach mus dèan thu deuchainn.',
      incompleteTokenTest: 'Cuir a-steach URL iomallach agus tòcan seisein mus dèan thu deuchainn.',
      enterUrlFirst: 'Cuir a-steach URL iomallach an toiseach.',
      restartingTitle: "Ceangal a' gheata ag ath-thòiseachadh",
      savedTitle: "Rèiteachaidhean a' gheata air an sàbhaladh",
      restartingMessage:
        'Nì OpenAmer Desktop ath-cheangal leis na rèiteachaidhean sàbhalaichte — fuirichidh an t-slige fosgailte.',
      savedMessage: 'Air a shàbhaladh airson an ath-thòiseachaidh.',
      reachableTitle: 'Geata iomallach ruigsinneach',
      signedOutTitle: 'Air clàradh a-mach',
      signedOutMessage: "Chaidh seisean a' gheata iomallaich a ghlanadh.",
      failedLoad: "Dh'fhàillig luchdachadh rèiteachaidhean a' gheata",
      signInFailed: "Dh'fhàillig clàradh a-steach",
      signOutFailed: "Dh'fhàillig clàradh a-mach",
      testFailed: "Dh'fhàillig deuchainn a' gheata iomallaich",
      applyFailed: "Cha b' urrainn rèiteachaidhean a' gheata a chur an gnìomh",
      saveFailed: "Cha b' urrainn rèiteachaidhean a' gheata a shàbhaladh",
      sshTitle: 'Ceangail tro SSH',
      sshDesc:
        'Thèid OpenAmer a chur air bhog air an iomallach tro SSH agus a thunail chun na h-aplacaid seo — chan eil càil ri thòiseachadh no ri fhoillseachadh leat fhèin. Feumaidh e ruigsinneachd SSH obrach stèidhichte air iuchair chun an òstair.',
      sshTrustHint:
        "Thathar a' earbsa anns a' chiad iuchair òstair a thèid a thaisbeanadh agus tha i air a prìneadh; fàilligidh atharrachaidhean nas fhaide air adhart gu dùinte.",
      sshHostTitle: 'Òstair',
      sshHostDesc: 'user@host, no ailias Òstair bho ~/.ssh/config.',
      sshHostPick: 'Tagh òstair…',
      sshErrNotInstalled:
        'Chan eil OpenAmer air a chuir a-steach air an òstair iomallach. Cuir a-steach e an sin (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) no suidhich slighe OpenAmer.',
      sshErrPlatform:
        'Àrd-ùrlar iomallach gun taic. Tha modh SSH OpenAmer Desktop a’ toirt taic do òstairean iomallach Linux, macOS agus Windows.',
      sshErrTimeout: 'Dh’fhalbh ùine a’ cheangail SSH. Is dòcha nach ruigear an t-òstair no gu bheil e na chadal.',
      sshErrUpdateRequired: 'Ùraich OpenAmer air an òstair iomallach mus ceangail thu le Desktop SSH.',
      sshErrUnknown: 'Dh’fhàillig ceangal SSH.',
      modeTitle: 'Modh ceangail',
      localTitle: 'Geata ionadail',
      localDesc:
        "Tòisich backend prìobhaideach OpenAmer air localhost. 'S e seo an roghainn bhunaiteach agus bidh e ag obair far-loidhne.",
      inheritTitle: 'Cleachd an geata bunaiteach',
      inheritDesc: 'Thoir air falbh thar-sheachadh na pròifil seo agus cleachd an ceangal bunaiteach.',
      remoteTitle: 'Geata iomallach',
      remoteDesc: 'Ceangail an t-slige deasg seo ri backend iomallach OpenAmer.',
      remoteAuthHint:
        "Bidh geataichean air an aoigheachd a' cleachdadh OAuth no ainm-cleachdaidh agus facal-faire; faodaidh feadhainn fèin-aoigheachd tòcan seisein a chleachdadh.",
      cloudDesc:
        "Clàraich a-steach aon turas gu OpenAmer Cloud agus tagh bho na h-àidsearan air a' chunntas agad — chan eil URL ri phasgadh.",
      cloudSignIn: 'Clàraich a-steach gu OpenAmer Cloud',
      cloudSignedIn: 'Clàraichte a-steach gu OpenAmer Cloud',
      cloudNeedsSignIn: "Clàraich a-steach gu OpenAmer Cloud gus na h-àidsearan air a' chunntas agad a lorg.",
      cloudSignedInDesc:
        'Tha thu clàraichte a-steach. Tagh àidsear gu h-ìosal; ùraicheas an seisean gu fèin-obrachail.',
      cloudAgentsTitle: "D' àidsearan",
      cloudOrgPickerTitle: 'Tagh buidheann',
      cloudOrgSelect: 'Tagh',
      cloudOrgChange: 'Atharraich buidheann',
      cloudLoadingAgents: "A' luchdachadh d' àidsearan…",
      sshHostPickTitle: 'Òstair',
      sshHostPickDesc: 'Alias òstair bho ~/.ssh/config, no Gnàthaichte gus fear a sgrìobhadh.',
      sshHostCustom: 'Gnàthaichte (cuir a-steach le làimh)…',
      sshUserTitle: 'Cleachdaiche',
      sshUserDesc: 'Falamh = ~/.ssh/config no an cleachdaiche làithreach agad.',
      sshUserPlaceholder: 'bho ~/.ssh/config',
      sshPortDesc: 'Falamh = 22 no am port ~/.ssh/config.',
      sshKeyTitle: 'Faidhle dearbh-aithne',
      sshKeyDesc: 'Slighe na h-iuchrach prìobhaidich. Falamh = ssh-agent no ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Slighe OpenAmer (roghnach)',
      sshOpenAmerPathDesc: 'Slighe slàn gu biona openamer cèin. Falamh = Fèin-lorg.',
      sshOpenAmerPathPlaceholder: 'Fèin-lorg',
      sshTestConnection: 'Deuchainn SSH',
      sshConnect: 'Ceangal',
      sshButtonsHint: "Bidh Sàbhail a' tighinn an sàs air an ath thòiseachadh. Bidh Ceangal ag ath-cheangal an-dràsta.",
      sshIncompleteHost: 'Cuir a-steach òstair SSH mus ceangail thu.',
      sshErrUnreachable:
        "Cha b' urrainn dhuinn an t-òstair sin a ruighinn tro SSH. Thoir sùil air an òstair, am port, agus an lìonra agad.",
      sshErrAuth:
        "Dh'fhàillig dearbhachadh SSH. Luchdaich an iuchair agad don ssh-agent (ssh-add) no suidhich IdentityFile ann an ~/.ssh/config — bidh OpenAmer a' ruith ssh gu neo-eadar-ghnìomhach.",
      sshErrHostKey:
        'Tha iuchair an òstair air ATHARRACHADH bho cheangail thu mu dheireadh. Dearbh gu bheil seo mar a bhiodh dùil, an uair sin ruith ssh-keygen -R <host> agus ath-cheangail.',
      cloudTitle: 'OpenAmer Neul',
      cloudSignInTitle: 'OpenAmer Neul',
      profileConnection: profile =>
        `Cha tèid an ceangal a chleachdadh ach nuair a bhios “${profile}” na phròifil ghnìomhach. Tagh Cleachd an geata bunaiteach gus a thar-àithne a thoirt air falbh.`,
      cloudOrgRole: role => `Dreuchd: ${role}`,
      cloudConnectedTo: name => `Ceangailte ri ${name}.`,
      cloudStatusLabel: status => `Staid: ${status}`,
      signInWith: provider => `Clàraich a-steach le ${provider}`,
      authNeedsOauth: provider =>
        `Tha an geata seo a’ cleachdadh OAuth. Clàraich a-steach le ${provider} gus an aplacaid deasg seo ùghdarrachadh.`,
      existingToken: value => `Tòcan làithreach ${value}`,
      connectedTo: (baseUrl, version) => `Ceangailte ri ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Port',
      sshReachable: (host, platform) => `Ruigsinneach: ${host} (${platform}) — chaidh OpenAmer a lorg`
    },
    keys: {
      loading: 'A’ luchdadh iuchraichean API agus teisteanasan...',
      failedLoad: 'Dh’fhàillig luchdadh iuchraichean API',
      empty: 'Chan eil dad air a rèiteachadh san roinn seo fhathast.'
    },
    mcp: {
      loading: 'A’ luchdadh fhrithealaichean MCP...',
      failedLoad: 'Dh’fhàillig luchdadh rèiteachadh MCP',
      nameRequiredTitle: 'Feum air ainm',
      nameRequiredMessage: 'Thoir iuchair rèiteachaidh don fhrithealaiche MCP seo.',
      objectRequired: 'Feumaidh rèiteachadh an fhrithealaiche a bhith na nì JSON',
      invalidJson: 'MCP JSON mì-dhligheach',
      saveFailed: 'Dh’fhàillig sàbhaladh',
      removeFailed: 'Dh’fhàillig toirt air falbh',
      gatewayUnavailableTitle: 'Geata neo-ri fhaighinn',
      gatewayUnavailableMessage: 'Ath-cheangail an geata mus ath-luchdaich thu MCP.',
      reloadedTitle: 'Innealan MCP air an ath-luchdadh',
      reloadedMessage: 'Bidh sgeamaichean innealan ùra a’ buntainn ri cuairtean ùra.',
      reloadFailed: "Dh'fhàillig ath-luchdadh MCP",
      savedTitle: 'Chaidh frithealaiche MCP a shàbhaladh',
      newServer: 'Frithealaiche ùr',
      reload: 'Ath-luchdaich MCP',
      reloading: 'Ag ath-luchdadh...',
      emptyTitle: 'Chan eil frithealaichean MCP ann',
      emptyDesc: 'Cuir ris frithealaiche stdio no HTTP gus innealan MCP a nochdadh.',
      disabled: 'à comas',
      editServer: 'Deasaich frithealaiche',
      name: 'Ainm',
      serverJson: 'JSON frithealaiche',
      remove: 'Thoir air falbh',
      saveServer: 'Sàbhail frithealaiche',
      test: 'Feuch ceangal',
      testing: "A' feuchainn...",
      testFailed: "Dh'fhàillig an ceangal",
      tabServers: 'Frithealaichean',
      tabCatalog: 'Clàr',
      catalogLoading: "A' luchdadh clàr MCP...",
      catalogLoadFailed: "Dh'fhàillig clàr MCP a luchdadh",
      catalogEmpty: 'Chan eil inntrigean catalog rim faighinn.',
      catalogInstalled: 'Stàlaichte',
      catalogEnabled: 'Air a chomasachadh',
      catalogNeedsInstall: 'Feumach air togail',
      catalogInstall: 'Stàlaich',
      catalogInstalling: "A' stàladh...",
      catalogEnvRequired: 'Lìon na luachan riatanach mus stàlaich thu.',
      statusConnecting: "A' ceangal…",
      statusNeedsAuth: 'Feumach air dearbhadh',
      statusError: 'Mearachd',
      statusOff: 'Dheth',
      allServers: 'Na frithealaichean uile',
      authenticatedTitle: 'Dearbhaichte',
      waitingForBrowser: "A' feitheamh ris a' bhrabhsair…",
      authenticate: 'Dearbhaich',
      unsavedConnect: 'Gun sàbhaladh — sàbhail mcp.json gus ceangal.',
      noOutput: 'Chan eil toradh ann fhathast.',
      savedMessage: name => `Bidh ${name} an sàs às dèidh MCP ath-luchdadh.`,
      testOk: count => `Ceangailte — ${count} inneal${count === 1 ? '' : 's'} ri fhaighinn`,
      enableServer: name => `Cuir ${name} an comas`,
      disableServer: name => `Cuir ${name} à comas`,
      serverEnabled: name => `Chaidh ${name} a chur an comas — bidh e an sàs ann an seiseanan ùra.`,
      serverDisabled: name => `Chaidh ${name} a chur à comas — bidh e an sàs ann an seiseanan ùra.`,
      toggleFailed: name => `Cha deach staid ${name} a thogail`,
      catalogInstallStarted: name =>
        `A’ stàladh ${name}... bidh e an sàs ann an seiseanan ùra nuair a bhios e deiseil.`,
      catalogInstallFailed: name => `Cha deach ${name} a stàladh`,
      catalogEnvPrompt: name => `Feumaidh ${name} teisteasan`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} an comas`,
      authenticatedMessage: (server, count) => `${server}: ${count} innealan`,
      enableTool: tool => `Cuir ${tool} an comas`,
      disableTool: tool => `Cuir ${tool} à comas`
    },
    model: {
      loading: "A' luchdachadh rèiteachadh modail...",
      appliesDesc:
        'Buinidh seo do sheiseanan ùra. Cleachd tagraiche a’ mhodail san sgrìobhadair gus a’ chòmhradh ghnìomhach ath-chur gu luath.',
      provider: 'Solaraiche',
      model: 'Modail',
      applying: "A' cur an sàs...",
      defaultsLabel: 'Bunaitean',
      reasoning: 'Reusanachadh',
      reasoningOff: 'Dheth',
      defaultsFailed: "Dh'fhàillich sàbhaladh bhunaitean a' mhodail",
      auxiliaryTitle: 'Modailean cuideachaidh',
      resetAllToMain: 'Ath-shuidhich na h-uile gu prìomh',
      auxiliaryDesc:
        "Bidh gnìomhan cuideachaidh a' ruith air a' phrìomh mhodail gu bunaiteach. Sònraich modail sònraichte do ghnìomh sam bith gus a dhol thairis air.",
      setToMain: 'Suidhich gu prìomh',
      change: 'Atharraich',
      autoUseMain: 'fèin-ghluasadach · cleachd am prìomh mhodail',
      providerDefault: '(bunaiteach an t-solaraiche)',
      fallbackAdd: 'Cuir cùl-mhodail',
      fallbackEmpty: 'Chan eil cùl-mhodailean ann — cleachdar am modail bunaiteach mura fàillig e.',
      notInCatalog:
        "chan eil e ann an liosta mhodailean an t-solaraiche seo — dh'fhaodadh gairmean leum gu cùl-mhodail.",
      tasks: {
        vision: {
          label: 'Lèirsinn',
          hint: 'Mion-sgrùdadh ìomhaigh'
        },
        web_extract: {
          label: 'Tarrainn lìn',
          hint: 'Geàrr-chunntas duilleige'
        },
        compression: {
          label: 'Teannachadh',
          hint: 'Dlùthachadh co-theacsa'
        },
        skills_hub: {
          label: 'Ionad sgilean',
          hint: 'Lorg sgilean'
        },
        approval: {
          label: 'Aonta',
          hint: 'Fèin-aonta ciallach'
        },
        mcp: {
          hint: 'Stiùireadh innealan MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Gineadh tiotal',
          hint: 'Tiotalan seisein'
        },
        curator: {
          label: 'Glèidheadair',
          hint: 'Lèirmheas air cleachdadh sgilean'
        }
      },
      moaDesc:
        "Dèan rèiteachadh air ro-shuidheachaidhean ainmichte a nochdas mar mhodalan fon t-solaraiche Mixture of Agents. Is e an t-agreagadair am modail gnìomhach - bidh e a' ruith gach ceum de lùb nan innealan agus tha a' mhòr-chuid de chosgais na ruith air a bileachadh don t-solaraiche aige.",
      staleAux: (count, names, provider) =>
        `${count} gnìomh taice${count === 1 ? '' : 's'} (${names}) fhathast a' ruith air ${provider}, chan e am prìomh mhodail agad.`,
      otherProviders: 'solaraichean eile',
      setDefault: 'Suidhich mar bhun-roghainn',
      addPreset: 'Cuir ro-shuidheachadh ris',
      addReference: 'Cuir modail iomraidh ris',
      aggregator: 'Agreagadair'
    },
    providers: {
      disconnectInTerminal: "Dì-cheangail (a' ruith àithne toirt air falbh san teirmineal)",
      removedTitle: 'Cunntas air a thoirt air falbh',
      noProviderKeys: 'Chan eil iuchraichean API solaraiche rim faighinn.',
      searchKeys: 'Lorg solaraichean…',
      noKeysMatch: "Chan eil solaraichean a' freagairt do lorg.",
      localEndpoint: {
        title: 'Ceann-uidhe ionadail / gnàthaichte',
        description:
          'Cuir OpenAmer gu ceann-uidhe sam bith co-chòrdail ri OpenAI (Zyphra, vLLM, llama.cpp, Ollama, msaa).'
      },
      loading: "A' luchdachadh solaraichean...",
      connectAccount: 'Ceangail cunntas',
      haveApiKey: 'A bheil iuchair API agad na àite?',
      intro:
        'Clàraich a-steach le fo-sgrìobhadh — chan eil iuchair API ri lethbhreacadh. Bidh OpenAmer a’ ruith clàradh a-steach a’ bhrabhsair dhut, an seo san aplacaid.',
      connected: 'Ceangailte',
      collapse: 'Dùin',
      connectAnother: 'Ceangail solaraiche eile',
      otherProviders: 'Solaraichean eile',
      disconnect: 'Dì-cheangail',
      removeConfirm: provider => `An toir thu ${provider} air falbh?`,
      removeExternalGeneric: provider =>
        `Tha ${provider} ga stiùireadh leis an CLI aige fhèin — thoir air falbh an sin e.`,
      removeKeyManaged: provider =>
        `Tha ${provider} air a rèiteachadh le iuchair API. Thoir air falbh e o Iuchraichean API.`,
      removeTerminalConfirm: (provider, command) =>
        `An dì-cheangail thu ${provider}? Ruithidh seo "${command}" san tèirmineal gus an teisteanas a ghlanadh.`,
      removeTerminalRunning: provider => `A’ ruith dì-cheangal ${provider} san tèirmineal…`,
      removedMessage: provider => `Chaidh ${provider} a thoirt air falbh.`,
      failedRemove: provider => `Cha b’ urrainn dhuinn ${provider} a thoirt air falbh`
    },
    sessions: {
      loading: "A' luchdachadh seiseanan air an tasgadh…",
      archivedTitle: 'Seiseanan air an tasgadh',
      emptyArchivedTitle: 'Chan eil dad air a thasgadh',
      emptyArchivedDesc: 'Tasg còmhradh gus a fhalach an seo.',
      unarchive: 'Dì-thasg',
      deletePermanently: 'Sguab às gu buan',
      restored: 'Air aiseag',
      autoArchiveTitle: 'Fèin-thasg còmhraidhean sean',
      autoArchiveDesc:
        "Tasg còmhraidhean gu fèin-obrachail mura h-eil thu air buntainn riutha o chionn greis. Chan eil còmhraidhean air am prìneadh air an tasgadh a-chaoidh, agus chan eil dad air a sguabadh às — chan eil còmhraidhean air an tasgadh ach a' gluasad an seo.",
      autoArchiveDaysLabel: 'Tasg an dèidh',
      autoArchiveDaysUnit: 'làithean de neo-ghnìomhachd',
      autoArchiveFailed: "Cha b' urrainn fèin-thasglann ùrachadh",
      defaultDirTitle: 'Pasgan pròiseict bunaiteach',
      defaultDirDesc:
        'Tòisichidh seiseanan ùra sa phasgan seo mura tagh thu fear eile. Fàg gun suidheachadh e gus am pasgan dachaigh agad a chleachdadh.',
      change: 'Atharraich',
      choose: 'Tagh',
      clear: 'Falamhaich',
      notSet: 'Gun suidheachadh',
      failedLoad: "Cha b' urrainn seiseanan tasglainn a luchdachadh",
      unarchiveFailed: "Dh'fhàillig dì-thasglann",
      deleteFailed: "Dh'fhàillig sguabadh às",
      updateDirFailed: "Cha b' urrainn pasgan bunaiteach ùrachadh",
      clearDirFailed: "Cha b' urrainn pasgan bunaiteach falamhachadh",
      archivedIntro:
        'Tha còmhraidhean air an tasgadh falaichte bhon bhàr-taobh ach cumaidh iad na teachdaireachdan aca uile. Ctrl/⌘-cliog air còmhradh sa bhàr-taobh gus a thasgadh.',
      defaultDirUpdated:
        'Chaidh am pasgan pròiseict bunaiteach ùrachadh — tòisich air còmhradh ùr (Ctrl/⌘+N) gus an tèid e an sàs',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `A bheil thu airson "${title}" a sguabadh às gu buan? Cha ghabh seo a neo-dhèanamh.`,
      defaultsTo: label => `'S e ${label} a' bhun-roghainn.`
    },
    toolsets: {
      loadingConfig: "A' luchdachadh rèiteachaidh",
      savedTitle: 'Teisteanas air a shàbhaladh',
      removedTitle: 'Teisteanas air a thoirt air falbh',
      set: 'Suidhichte',
      notSet: 'Gun suidheachadh',
      selectedTitle: 'Solaraiche air a thaghadh',
      failedLoad: "Dh'fhàillig luchdachadh rèiteachaidh inneil",
      webCapabilityUnset: 'gun suidheachadh',
      webUseForSearch: 'Cleachd airson Lorg',
      webUseForExtract: 'Cleachd airson Às-tharraing',
      webUsedForSearch: 'Cùl-ghnìomh Lorg',
      webUsedForExtract: 'Cùl-ghnìomh Às-tharraing',
      loadingModels: "A' luchdadh clàr nam modalan...",
      modelSectionTitle: 'Modail',
      modelInUse: 'Ga chleachdadh',
      modelDefault: 'bunaiteach',
      modelInactiveHint: 'Tagh an cùl-ghnìomh seo an toiseach gus am modail aige atharrachadh.',
      modelSelectedTitle: 'Modail air a thaghadh',
      terminalBackend: {
        sectionTitle: 'Cùl-ghnìomh coileanaidh',
        loading: "A' sgrùdadh chùl-ghnìomhan coileanaidh…",
        failedLoad: "Cha b' urrainn cùl-ghnìomhan teirmeanail a luchdadh",
        ready: 'Deiseil',
        needsSetup: 'Feumach air suidheachadh',
        unavailable: 'Neo-fhaighinn',
        inUse: 'Ga chleachdadh',
        selectedTitle: 'Cùl-ghnìomh air a thaghadh',
        needsSetupHint:
          'Faodaidh tu an cùl-ghnìomh seo a thaghadh a-nis — fàilligidh na h-òrdughan gus am bi an suidheachadh deiseil.',
        selectedMessage: backend =>
          `Thèid àitheantan an tèirmineil a ruith tro ${backend} a-nis. Bidh seo an sàs ann an seiseanan ùra.`,
        failedSelect: backend => `Cha deach ${backend} a thaghadh`
      },
      noProviderOptions:
        'Chan eil roghainnean solaraiche aig an t-seata innealan seo — cuir an comas e agus obraichidh e leis an t-suidheachadh làithreach agad.',
      noProviders: 'Chan eil solaraichean sam bith ri fhaighinn airson an t-seata innealan seo an-dràsta.',
      ready: 'Deiseil',
      needsSignIn: 'Feumaidh clàradh a-steach',
      needsSetup: 'Feumaidh suidheachadh',
      openamerIncluded:
        'Air a ghabhail a-steach le ballrachd OpenAmer — clàraich a-steach do OpenAmer Portal gus a ghnìomhachadh.',
      openamerAuthNeededTitle: 'Clàraich a-steach do OpenAmer Portal',
      openamerAuthSignIn: 'Clàraich a-steach',
      openamerAuthDoneTitle: 'OpenAmer Portal ceangailte',
      openamerAuthDoneMessage: 'Tha cùl-sheirbheisean do bhallrachd gnìomhach a-nis.',
      openamerAuthFailed: 'Cha deach clàradh a-steach do OpenAmer Portal a chrìochnachadh',
      noApiKeyRequired: 'Chan eil iuchair API a dhìth.',
      postSetupInstalledHint: 'Air a stàladh. Dèan suidheachadh a-rithist a-mhàin ma tha rudeigin briste.',
      postSetupRun: 'Ruith suidheachadh',
      postSetupRerun: 'Ruith suidheachadh a-rithist',
      postSetupInstalled: 'Air a stàladh',
      postSetupRunning: "A' stàladh…",
      postSetupStarting: "A' tòiseachadh…",
      postSetupCompleteTitle: 'Suidheachadh deiseil',
      postSetupErrorTitle: 'Chrìochnaich suidheachadh le mearachdan',
      savedMessage: key => `Chaidh ${key} ùrachadh.`,
      removedMessage: key => `Chaidh ${key} a thoirt air falbh.`,
      failedSave: key => `Cha deach ${key} a shàbhaladh`,
      failedRemove: key => `Cha deach ${key} a thoirt air falbh`,
      failedReveal: key => `Cha deach ${key} a shealltainn`,
      removeConfirm: key => `An toir thu ${key} air falbh o .env?`,
      selectedMessage: provider => `Tha ${provider} gnìomhach a-nis.`,
      failedSelect: provider => `Cha deach ${provider} a thaghadh`,
      openamerAuthNeededMessage: provider =>
        `Chaidh ${provider} a shàbhaladh ach cha tèid a ghnìomhachadh gus an clàraich thu a-steach gu Portal OpenAmer.`,
      postSetupHint: step =>
        `Feumaidh am backend seo stàladh aon turais (${step}). Ruithidh e air an inneal seo — dh’fhaoidte gun toir e beagan mhionaidean.`,
      postSetupCompleteMessage: step => `Chaidh ${step} a stàladh.`,
      postSetupErrorMessage: step => `Thoir sùil air loga ${step}.`,
      postSetupFailed: step => `Cha deach le rèiteachadh ${step} a ruith`,
      webSearchActive: backend => `Lorg: ${backend}`,
      webExtractActive: backend => `Às-tharraing: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Tha ${provider} a-nis a’ làimhseachadh ${capability} air an lìon.`,
      failedSelectCapability: provider => `Cha deach le ${provider} a shuidheachadh`,
      modelCount: count => `Modail ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `Bidh ${model} an sàs ann an seiseanan ùra.`,
      failedSelectModel: model => `Cha deach le ${model} a thaghadh`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Puingean-crìche gnàthaichte',
      delete: 'Sguab às puing-crìche',
      emptyTitle: 'Gun phuingean-crìche gnàthaichte',
      emptyDesc: 'Cuir puing-crìche co-chòrdail ri OpenAI ris gu h-ìosal.',
      providerId: 'ID solaraiche',
      endpointUrl: 'URL puing-crìche',
      defaultModel: 'Modail bunaiteach',
      apiKey: 'Iuchar API',
      useForNewChats: 'Cleachd airson còmhraidhean ùra',
      discover: 'Rannsaich modailean',
      newEndpoint: 'Ceann-uidhe ùr'
    },
    computerUse: {
      checking: "A' sgrùdadh inbhe Cleachdadh Coimpiutair…",
      installHint: 'Stàlaich cùlaibh cua-driver gu h-ìosal gus an inneal seo a stiùireadh.',
      screenRecording: 'Clàradh sgrìn',
      driverHealth: 'Slàinte an draibhear',
      ready: 'Tha Cleachdadh Coimpiutair deiseil. Iarr air an àidseant aplacaid a ghlacadh agus cliogadh mun cuairt.'
    },
    uninstall: {
      dangerZone: 'Raon cunnairt',
      confirm: 'Dearbhaich dì-stàladh',
      action: 'Dì-stàlaich OpenAmer',
      guiTitle: "Dì-stàlaich GUI a' chabadaich a-mhàin",
      guiDesc:
        "Thoir air falbh an aplacaid deasg seo. Bidh àidseant OpenAmer, an rèiteachadh agad, agus na còmhraidhean uile a' fuireach.",
      guiConsequence: 'GUI cabadaich an deasg (an aplacaid seo agus a dàta)',
      liteTitle: 'Dì-stàlaich GUI + àidseant, cùm mo dhàta',
      liteDesc:
        'Thoir air falbh an aplacaid agus àidseant OpenAmer, ach cùm rèiteachadh, còmhraidhean agus dìomhaireachdan airson ath-stàladh san àm ri teachd.',
      liteConsequence:
        "an GUI a' chabadaich agus àidseant OpenAmer (tha rèiteachadh, còmhraidhean agus dìomhaireachdan air an cumail)",
      fullTitle: 'Dì-stàlaich a h-uile càil',
      fullDesc:
        'Thoir air falbh an aplacaid, an t-àidseant, agus dàta cleachdaiche gu lèir - rèiteachadh, còmhraidhean, obraichean clàraichte, dìomhaireachdan, logaichean.',
      fullConsequence:
        "A H-UILE CÀIL - an GUI a' chabadaich, àidseant OpenAmer, agus do rèiteachadh, còmhraidhean, dìomhaireachdan agus logaichean uile"
    },
    billingUi: {
      threshold: 'Stairsneach',
      thresholdAria: 'Stairsneach fèin-lìonaidh',
      reloadTo: 'Ath-luchdaich gu',
      reloadToAria: 'Meud ath-luchdaidh fèin-lìonaidh',
      turnOffQuestion: 'Cuir fèin-lìonadh dheth?',
      turnOff: 'Cuir dheth',
      disable: 'Cuir à comas',
      openVerification: 'Open an duilleag dhearbhadh',
      dismiss: 'Dhùisich',
      waiting: "A' feitheamh air ceangal dearbhadh…",
      verifyToContinue: 'Dearbhaich gus leanabh air',
      openPortal: 'Open an portal',
      currentPlan: 'An plan gnàthach',
      scheduled: "Air a' chiàthachadh",
      downgrade: 'Ìsleachadh',
      backToBilling: 'Air ais gu cosgais',
      plans: 'Planaichean',
      noPlans: 'Chan eil gin òrain de phlanaichean ri athair an-dràsta.',
      tryAgain: 'Feuch ris a-rithist'
    },
    memoryProvider: {
      loadFailed: error => `Cha b' urrainn roghainnean solaraiche cuimhne a luchdadh: ${error}`,
      retry: 'Feuch ris a-rithist',
      loading: "A' luchdadh reiteachadh an t-solair cuimhne...",
      settingsTitle: label => `Suidheachaidhean ${label}`,
      pillSet: label => `${label} suidhichte`,
      pillUnset: label => `${label} gun suidheachadh`,
      fullConfig: 'Còrrsamhla iomlan…'
    }
  },
  skills: {
    skillArchivedTitle: 'Sgil air a tasgadh',
    skillArchivedMessage: 'Faodar a thoirt air ais le openamer curator restore.',
    hub: {
      searchPlaceholder: 'Lorg am mòr-ionad sgilean',
      search: 'Lorg',
      searching: "A' lorg...",
      connectingHubs: "A' ceangal ri mòr-ionadan sgilean...",
      connectedHubs: 'Mòr-ionadan ceangailte:',
      featured: 'Sgilean sònraichte',
      landingHint:
        'Lorg sa mhòr-ionad gus sgilean a ghabhas stàladh bhon chlàr oifigeil, GitHub, agus stòran coimhearsnachd a bhrabhsadh.',
      noResults: 'Cha deach sgilean maidsidh a lorg sa mhòr-ionad.',
      installed: 'Stàlaichte',
      install: 'Stàlaich',
      installing: "A' stàladh...",
      uninstall: 'Dì-stàlaich',
      uninstalling: "A' dì-stàladh...",
      updateAll: 'Ùraich stàlaichte',
      updating: "A' ùrachadh...",
      preview: 'Ro-shealladh',
      scan: 'Sganaich',
      scanning: "A' sganadh...",
      close: 'Dùin',
      files: 'Faidhlichean',
      noReadme: 'Chan eil ro-shealladh SKILL.md aig an sgil seo.',
      trust: {
        builtin: 'stèidhichte a-staigh',
        trusted: 'earbsach',
        community: 'coimhearsnachd'
      },
      verdictSafe: 'Sàbhailte',
      verdictCaution: 'Rabhadh',
      verdictDangerous: 'Cunnartach',
      policyAllow: 'Stàladh ceadaichte',
      policyAsk: 'Dèan lèirmheas mus stàlaich thu',
      policyBlock: 'Chaidh stàladh a bhacadh le poileasaidh',
      noFindings: 'Chan eil toraidhean tèarainteachd ann.',
      updateStarted: "A' ùrachadh sgilean stàlaichte...",
      actionFailed: "Dh'fhàillig gnìomh an sgìl",
      actionLog: 'Loga gnìomhan',
      loadFailed: "Dh'fhàillig luchdadh ionad-sgilean",
      previewFailed: "Dh'fhàillig ro-shealladh an sgìl",
      scanFailed: "Dh'fhàillig sgan tèarainteachd",
      searchFailed: "Dh'fhàillig rannsachadh an ionaid",
      resultCount: (count, ms) => `${count} toradh${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Dh'fhalbh an ùine: ${sources}`,
      findings: count => `${count} toradh${count === 1 ? '' : 's'}`,
      installStarted: name => `A' stàladh ${name}...`,
      uninstallStarted: name => `A' dì-stàladh ${name}...`
    },
    tabSkills: 'Sgilean',
    tabToolsets: 'Innealan',
    tabHub: 'Brabhsaich an Hub',
    all: 'Uile',
    searchSkills: 'Lorg sgilean...',
    searchToolsets: 'Lorg innealan...',
    refresh: 'Ath-nuadhaich sgilean',
    refreshing: "A' ath-nuadhachadh sgilean",
    loading: "A' luchdachadh comasan...",
    noSkillsTitle: 'Cha deach sgilean a lorg',
    noSkillsDesc: 'Feuch rannsachadh nas fharsainge no roinn eile.',
    noToolsetsTitle: 'Cha deach seataichean innealan a lorg',
    noToolsetsDesc: 'Feuch ceist rannsachaidh nas fharsainge.',
    noDescription: 'Chan eil tuairisgeul.',
    configured: 'Air a rèiteachadh',
    needsKeys: 'Feumaidh iuchraichean',
    visionModelHint:
      "Bidh lèirsinn a' cleachdadh do rèiteachadh modail thaic — thèid am modail a tha comasach air ìomhaighean a thaghadh an sin, chan ann a rèir gach solaraiche an seo.",
    visionModelLink: 'Tagh modail lèirsinn ann an Roghainnean → Modailean',
    skillsLoadFailed: "Dh'fhàillig sgilean a luchdachadh",
    toolsetsRefreshFailed: 'Cha deach seataichean innealan ùrachadh',
    skillEnabled: 'Sgil air a comasachadh',
    skillDisabled: 'Sgil air a cur à comas',
    toolsetEnabled: 'Seata innealan air a chomasachadh',
    toolsetDisabled: 'Seata innealan air a chur à comas',
    sortMostUsed: 'Cleachdte as motha',
    sortMostUsedDesc: '↓ Cleachdte as motha',
    sortLeastUsedAsc: '↑ Cleachdte as lugha',
    enableAll: 'Comasaich na h-uile',
    disableAll: 'Cuir na h-uile à comas',
    disableUnused: 'Cuir neo-chleachdte à comas',
    bulkNoChange: 'Chan eil dad ri atharrachadh.',
    provenance: {
      agent: 'Ionnsaichte',
      bundled: 'Togte a-staigh',
      hub: 'Mol'
    },
    changesApplyNewSessions: "Bidh atharrachaidhean a' buntainn ri seiseanan ùra.",
    skillUpdated: 'Sgil air ùrachadh',
    edit: 'Deasaich',
    archive: 'Tasgail',
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} seataichean innealan an comas`,
    configureToolset: label => `Rèitich ${label}`,
    toggleToolset: label => `Toglaich seata innealan ${label}`,
    appliesToNewSessions: name => `Buinidh ${name} ri seiseanan ùra.`,
    failedToUpdate: name => `Cha deach ${name} ùrachadh`,
    bulkUpdated: count => `Chaidh ${count} ${count === 1 ? 'item' : 'items'} ùrachadh airson seiseanan ùra.`,
    usageCount: count => `air a chleachdadh ${count}×`,
    emptyNoneFound: noun => `Cha deach ${noun} a lorg`,
    emptyNothingMatches: query => `Chan eil dad a’ freagairt ri “${query}”.`,
    emptyNoneAvailable: noun => `Chan eil ${noun} ri fhaighinn fhathast.`,
    tabPlugins: 'Plugain',
    searchPlugins: 'Lorg plugins...',
    pluginsCount: n => `${n} plugain`,
    pluginsEmptyTitle: 'Cha dèanadh plugins',
    pluginsEmptyDesc: 'Stàlaich fear bhon repository Git aig an t-uas',
    pluginsNoMatch: 'Cha robh plugin sam bith a rinn match ris an lorg seo',
    pluginsLoadFailed: 'Cha do rinn e luchdadh plugins',
    pluginsInstall: 'Stàlaich',
    pluginsInstallOk: name => `Tha plugin "${name}" stàlaichte`,
    pluginsInstallFailed: "Dh'fhàil stàladh sàrachadh",
    pluginsInstallPlaceholder: 'owner/repo no https://github.com/owner/repo',
    pluginsRescan: 'Sgaoileadh',
    pluginsRescanFailed: "Dh'fhàil sgaoileadh sàrachadh",
    pluginsStatusDisabled: 'à comas',
    pluginsStatusEnabled: 'an comas',
    pluginsSearchFailed: "Dh'fhàil lorg GitHub sàrachadh",
    pluginsDiscoverAction: query => `Lorg "${query}" air GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} reposaidhean air an tagadh openamer-plugin airson "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Dad air GitHub airson "${query}" — chan eil an lorg ach a' lorg repositories le cus openamer-plugin, agus tha cuiteam air lorg GitHub nach eil authenticate. Stàlaich owner/repo cruinn aig an t-uas an àite`,
    pluginsStatusInactive: 'neo-ghnìomhach',
    pluginsToggleFailed: 'Cha do rinn e atharrachadh staid an plugin'
  },
  starmap: {
    title: 'Graf Cuimhne',
    close: 'Dùin graf na cuimhne',
    refresh: 'Ùraich',
    memory: 'Cuimhne',
    filterAll: 'Uile',
    filterUsed: 'Cleachdte',
    filterLearned: 'Ionnsaichte',
    viewGraph: 'Graf',
    loadFailed: "Cha b' urrainn dhuinn graf na cuimhne a luchdachadh",
    loading: "A' luchdachadh…",
    emptyTitle: 'Chan eil dad air ionnsachadh fhathast',
    emptyDesc: "Mar a bhios OpenAmer a' togail sgilean is cuimhneachan airson d' obrach, nochdaidh iad an seo.",
    share: 'Co-roinn mapa',
    shareHint:
      'Dèan lethbhreac den chòd gus am mapa seo a cho-roinn, no cuir a-steach còd gus a luchdachadh. Chan eil ann ach an co-dhèanamh, chan e do chuimhne no teacsa sgilean.',
    shareTitle: 'Ion-phortaich / Às-phortaich mapa',
    sharePlaceholder: 'Cuir a-steach còd mapa…',
    copy: "Dèan lethbhreac de chòd a' mhapa",
    copied: 'Air a lethbhreacachadh!',
    importMap: 'Ion-phortaich mapa',
    importBtn: 'Luchdaich',
    importEmpty: 'Cuir a-steach còd mapa gus a luchdachadh.',
    importedBadge: 'mapa air a thoirt a-steach',
    resetToMine: 'Air ais dhan mhapa agam',
    subtitle: (nodes, clusters) => `${nodes} sgil ann an ${clusters} roinn-seòrsa`,
    importSuccess: nodes => `Chaidh mapa le ${nodes} ${nodes === 1 ? 'node' : 'nodes'} a luchdadh.`
  },
  agents: {
    close: 'Dùin riochdairean',
    title: 'Cruthaich craobh',
    subtitle: 'Gnìomhachd bheò fo-riochdairean airson an tionndaidh làithreach.',
    emptyTitle: 'Chan eil fo-riochdairean beò',
    emptyDesc: 'Nuair a bheir tionndadh obair seachad, sruthaichidh riochdairean-cloinne an adhartas an seo.',
    running: "A' ruith",
    failed: "Dh'fhàillig",
    done: 'Dèanta',
    streaming: "A' sruthadh",
    files: 'Faidhlichean',
    ageNow: 'a-nis',
    moreFiles: count => `+${count} faidhle eile`,
    delegation: index => `Tiomnadh ${index}`,
    workers: count => `${count} neach-obrach`,
    workersActive: count => `${count} gnìomhach`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} gnìomhach`,
    failedCount: count => `${count} air fàiligeadh`,
    toolsCount: count => `${count} inneal`,
    filesCount: count => `${count} faidhle`,
    updatedAgo: age => `air ùrachadh ${age}`,
    ageSeconds: seconds => `${seconds} diog air ais`,
    ageMinutes: minutes => `${minutes} mionaid air ais`,
    ageHours: hours => `${hours} uair air ais`,
    ageDays: days => `${days} latha air ais`,
    durationSeconds: seconds => `${seconds} diog`,
    durationMinutes: (minutes, seconds) => `${minutes} mionaid ${seconds} diog`,
    tokens: value => `${value} tòcan`
  },
  commandCenter: {
    close: 'Dùin an t-ionad àithne',
    paletteTitle: 'Pailead àithne',
    back: 'Air ais',
    searchPlaceholder: 'Lorg seiseanan, seallaidhean agus gnìomhan',
    goTo: 'Rach gu',
    goToSession: 'Rach gu seisean',
    branches: 'Meuran',
    commands: 'Òrdughan',
    commandCenter: 'Ionad Òrdughan',
    appearance: 'Coltas',
    settings: 'Roghainnean',
    changeTheme: 'Atharraich cuspair',
    changeColorMode: 'Atharraich modh dath…',
    pets: {
      title: 'Peataichean',
      placeholder: 'Lorg peataichean…',
      loading: "A' luchdachadh gailearaidh petdex…",
      error: 'Cha b’ urrainn dhuinn gailearaidh petdex a ruighinn.',
      staleBackend:
        'Ath-thòisich OpenAmer gus peataichean a chleachdadh — tha an cùl-sheirbheis nas sine na an gnìomh seo.',
      empty: 'Chan eil peataichean co-fhreagarrach ann.',
      turnOff: 'Cuir dheth',
      turnOn: 'Cuir air',
      installed: 'Stàlaichte',
      generatedTag: 'Ginichte',
      adoptFailed: 'Cha b’ urrainn dhuinn am peata sin a ghabhail.',
      toggleFailed: 'Cha b’ urrainn dhuinn am peata a thionndadh.',
      noneAvailable: 'Chan eil peataichean rim faighinn — tagh fear gu h-ìosal airson a stàladh.'
    },
    generatePet: {
      title: 'Cruthaich peata',
      placeholder: 'Mìnich peata ri chruthachadh…',
      promptHint: 'Sgrìobh tuairisgeul, an uair sin brùth Enter gus ceithir coltas a dhreachadh.',
      readyHint: 'Brùth Enter gus ceithir coltas a dhreachadh bhon tuairisgeul agad.',
      generate: 'Cruthaich',
      generating: "A' cruthachadh…",
      retry: 'Feuch a-rithist',
      hatch: 'Breith',
      spawning: "A' breith…",
      hatching: "A' breith do pheata…",
      hatchingSub: "A' toirt beatha dha…",
      hatched: 'Thàinig e a-mach às an ugh!',
      hatchComposing: "A' cur ri chèile…",
      hatchSaving: 'Cha mhòr ann…',
      namePlaceholder: 'Ainmich do pheata',
      staleBackend: 'Ùraich OpenAmer gus peataichean a chruthachadh.',
      backgroundHint: 'Faodaidh tu seo a dhùnadh — cuiridh OpenAmer fios thugad nuair a bhios e deiseil.',
      slowProviderHint: 'Faodaidh seo grunn mhionaidean a thoirt.',
      remix: 'Ath-mheasgaich',
      remixConfirmTitle: 'Ath-mheasgaich an coltas seo?',
      remixConfirmBody:
        'Bidh seo a’ gineadh seata ùr de dhreachdan a’ cleachdadh an tè seo mar àite tòiseachaidh. Faodaidh e grunn mhionaidean a thoirt.',
      genericError: 'Dh’fhàillig an gineadh — feuch a-rithist no tagh moladh.',
      referenceImageTooLarge: 'Tha an ìomhaigh iomraidh ro mhòr. Cleachd tè fo 16 MB.',
      referenceImageInvalid: 'Cha b’ urrainn an ìomhaigh iomraidh sin a leughadh. Feuch PNG, JPG, WebP no GIF.',
      adopt: 'Gabh ris',
      startOver: 'Tòisich às ùr',
      hatchRow: (_state, done, total) => `A’ sgeidseadh frèam ${done} à ${total}…`
    },
    installTheme: {
      title: 'Stàlaich cuspair…',
      pageTitle: 'Stàlaich cuspair',
      placeholder: 'Lorg Margaidh VS Code...',
      loading: 'A’ lorg a’ Mhargaidh...',
      error: 'Cha b’ urrainn ruighinn air a’ Mhargaidh.',
      empty: 'Chan eil cuspairean co-fhreagarrach ann.',
      install: 'Stàlaich',
      installing: 'Ag stàladh...',
      installed: 'Stàlaichte',
      installs: count => `${count} stàladh`
    },
    settingsFields: 'Raointean roghainnean',
    mcpServers: 'Frithealaichean MCP',
    archivedChats: 'Còmhraidhean tasgaidh',
    sections: {
      maintenance: 'Cumail suas',
      sessions: 'Seiseanan',
      system: 'Siostam',
      usage: 'Cleachdadh'
    },
    sectionDescriptions: {
      maintenance: 'Diagnòsachd, cùl-taic, neach-glèidhidh, agus dàta cuimhne',
      sessions: 'Lorg is riaghail seiseanan',
      system: 'Inbhe, logaichean, agus gnìomhan siostaim',
      usage: 'Token, cosgais is gnìomhachd sgil thar ùine'
    },
    nav: {
      newChat: {
        title: 'Seisean ùr',
        detail: 'Tòisich seisean ùr'
      },
      settings: {
        title: 'Roghainnean',
        detail: 'Rèitich deasg OpenAmer'
      },
      skills: {
        title: 'Comasan',
        detail: 'Sgilean, innealan, agus frithealaichean MCP'
      },
      messaging: {
        title: 'Teachdaireachdan',
        detail: 'Cuir air dòigh Telegram, Slack, Discord, agus barrachd'
      },
      artifacts: {
        title: 'Artaigealan',
        detail: 'Brabhs toraidhean ginearathte'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pannal seiseanan',
        detail: 'Lorg, prìne is riaghail seiseanan'
      },
      system: {
        title: 'Pannal siostaim',
        detail: 'Inbhe geata, logaichean, ath-thòiseachadh/ùrachadh'
      },
      usage: {
        title: 'Pannal cleachdaidh',
        detail: 'Tòcan, cosgais is gnìomhachd sgil'
      }
    },
    providerNavigate: 'Seòl',
    providerSessions: 'Seiseanan',
    refresh: 'Ath-nuadhaich',
    refreshing: 'Ag ath-nuadhachadh...',
    noResults: 'Cha deach toraidhean co-fhreagarrach a lorg.',
    pinSession: 'Prìne seisean',
    unpinSession: 'Dì-phrìne seisean',
    exportSession: 'Às-phortaich seisean',
    deleteSession: 'Sguab às seisean',
    noSessions: 'Chan eil seiseanan ann fhathast.',
    gatewayRunning: "Geata teachdaireachd a' ruith",
    gatewayStopped: 'Geata teachdaireachd air stad',
    restartGateway: 'Ath-thòisich geata',
    gatewayRestartFailed: "Dh'fhàillig ath-thòiseachadh a' gheata.",
    updateOpenAmer: 'Ùraich OpenAmer',
    actionRunning: "a' ruith",
    actionDone: 'Dèanta',
    actionFailed: "Dh'fhàillig",
    actionStartedWaiting: "Gnìomh air a thòiseachadh, a' feitheamh ri inbhe...",
    loadingStatus: "A' luchdachadh inbhe...",
    recentLogs: 'Logaichean o chionn ghoirid',
    noLogs: 'Chan eil logaichean air an luchdachadh fhathast.',
    statSessions: 'Seiseanan',
    statApiCalls: 'Gairmean API',
    statTokens: 'Tòcan a-steach/a-mach',
    statCost: 'Cosgais mheasta',
    loadingUsage: "A' luchdachadh cleachdaidh...",
    retry: 'Feuch a-rithist',
    dailyTokens: 'Tòcan làitheil',
    input: 'inntrig',
    output: 'toradh',
    noDailyActivity: 'Chan eil gnìomhachd làitheil ann.',
    topModels: 'Prìomh mhodalan',
    noModelUsage: 'Chan eil cleachdadh modail ann fhathast.',
    topSkills: 'Prìomh sgilean',
    noSkillActivity: 'Chan eil gnìomhachd sgile ann fhathast.',
    logFile: 'Faidhle loga',
    logLevel: 'Ìre',
    logSearchPlaceholder: 'Criathraich loidhnichean loga...',
    maintenance: {
      runOps: 'Diagnosachd',
      doctor: 'Ruith an doctair',
      doctorDesc: 'Sùil-shlàinte air stàladh, rèiteachadh is solaraichean',
      securityAudit: 'Sgrùdadh tèarainteachd',
      securityAuditDesc: 'Sganaich rèiteachadh is sgilean airson roghainnean cunnartach',
      backup: 'Cruthaich lethbhreac-glèidhidh',
      backupDesc: 'Dèan zip de rèiteachadh, cuimhneachan, sgilean is seiseanan',
      debugShare: 'Co-roinn dì-bhugachaidh',
      debugShareDesc:
        'Luchdaich suas aithisg dheasaichte + logaichean, faigh ceanglaichean co-roinnidh (fèin-sguabaidh an ceann 6h)',
      debugShareRunning: "A' luchdachadh suas aithisg dì-bhugachaidh...",
      debugShareLinks: 'Ceanglaichean co-roinnidh',
      debugShareFailed: "Dh'fhàillig co-roinn dì-bhugachaidh",
      copyLink: 'Dèan lethbhreac den cheangal',
      linkCopied: 'Chaidh an ceangal a lethbhreacadh',
      curator: 'Glèidheadair sgilean',
      curatorDesc: 'Ath-sgrùdadh cùl-fhiosrachaidh a thasgaidheas sgilean sean a chruthaich àidseant',
      curatorPaused: 'Air a stad',
      curatorActive: 'Gnìomhach',
      curatorDisabled: 'À comas',
      curatorNeverRan: 'Cha do ruith e a-riamh',
      pause: 'Paus',
      resume: 'Lean air',
      runNow: 'Ruith an-dràsta',
      memoryData: 'Dàta cuimhne',
      memoryDataDesc: 'Faidhlichean cuimhne a-staigh air an cuir a-steach do gach seisean',
      builtinMemory: 'a-staigh',
      memoryFile: 'Cuimhne àidseant (MEMORY.md)',
      userFile: 'Pròifil neach-cleachdaidh (USER.md)',
      empty: 'falamh',
      resetMemory: 'Ath-shuidhich cuimhne',
      resetUser: 'Ath-shuidhich pròifil',
      resetAll: 'Ath-shuidhich an dà chuid',
      resetFailed: "Dh'fhàillig ath-shuidheachadh cuimhne",
      running: "A' ruith...",
      viewLog: 'Log gnìomh',
      curatorLastRun: when => `Ruith mu dheireadh ${when}`,
      memoryProvider: name => `Solaraiche gnìomhach: ${name}`,
      bytes: size => size,
      resetConfirm: target => `An sguab thu às ${target}? Cha ghabh seo a neo-dhèanamh.`,
      resetDone: files => `Chaidh ${files} a sguabadh às.`,
      actionStarted: name => `Thòisich ${name} — a’ leantainn an loga...`,
      actionFailed: name => `Cha do thòisich ${name}`
    },
    startInBranch: branch => `Còmhradh ùr ann an ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Seiseanan gnìomhach ${count}`,
    days: count => `${count}l`,
    actualCost: cost => `fìor ${cost}`,
    noUsage: period => `Cha robh cleachdadh ann sna ${period} làithean mu dheireadh.`,
    actions: count => `${count} gnìomh`
  },
  messaging: {
    search: 'Lorg teachdaireachdan...',
    loading: "A' luchdachadh àrd-ùrlaran teachdaireachd...",
    loadFailed: "Dh'fhàillig luchdachadh àrd-ùrlaran teachdaireachd",
    states: {
      connected: 'Ceangailte',
      connecting: "A' ceangal",
      disabled: 'Dì-chomasaichte',
      fatal: 'Mearachd',
      gateway_stopped: 'Geata teachdaireachd air a stad',
      not_configured: 'Feum air rèiteachadh',
      pending_restart: 'Feum air ath-thòiseachadh',
      retrying: "A' feuchainn a-rithist",
      startup_failed: "Dh'fhàillig an tòiseachadh"
    },
    unknown: 'Neo-aithnichte',
    hintPendingRestart: 'Ath-thòisich an geata bhon bhàr inbhe gus an t-atharrachadh seo a chur an sàs.',
    hintGatewayStopped: 'Tòisich an geata bhon bhàr inbhe gus ceangal a dhèanamh.',
    credentialsSet: 'Teisteasan suidhichte',
    needsSetup: 'Feum air rèiteachadh',
    gatewayStopped: 'Geata teachdaireachd air a stad',
    getCredentials: 'Faigh do theisteasan',
    openSetupGuide: 'Fosgail an stiùireadh rèiteachaidh',
    required: 'Riatanach',
    recommended: 'Air a mholadh',
    noTokenNeeded:
      'Chan fheum an t-àrd-ùrlar seo tòcan an seo. Cleachd an stiùireadh rèiteachaidh gu h-àrd, an uairsin cuir comas air gu h-ìosal.',
    enabled: 'Air a chomasachadh',
    disabled: 'À comas',
    unsavedChanges: 'Atharrachaidhean gun sàbhaladh',
    saving: "A' sàbhaladh...",
    saveChanges: 'Sàbhail atharrachaidhean',
    saved: 'Air a shàbhaladh',
    replaceValue: 'Cuir an àite an luach làithreach',
    openDocs: 'Fosgail na sgrìobhainnean',
    restartToApply: "Bidh an t-atharrachadh seo a' tighinn gu buil an dèidh ath-thòiseachadh a' gheata.",
    restartToReconnect: "Bidh teisteasan ùra a' tighinn gu buil an dèidh ath-thòiseachadh a' gheata.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: "Tòcan a' bhot",
        help: 'Cruthaich bot le @BotFather, an uair sin cuir a-steach an tòcan a bheir e dhut.',
        placeholder: 'Cuir a-steach tòcan bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDean luchd-cleachdaidh Telegram ceadaichte',
        help: 'Molaichte. IDean àireamhach air an sgaradh le cromagan bho @userinfobot. Às aonais seo, faodaidh duine sam bith DM a chur chun bhot agad.'
      },
      TELEGRAM_PROXY: {
        label: 'URL progsaidh',
        help: 'Chan eil feum air ach air lìonraidhean far a bheil Telegram air a bhacadh.'
      },
      DISCORD_BOT_TOKEN: {
        label: "Tòcan a' bhot",
        help: 'Cruthaich aplacaid ann an Discord Developer Portal, cuir bot ris, an uair sin cuir a-steach an tòcan aige.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDean luchd-cleachdaidh Discord ceadaichte',
        help: 'Molaichte. IDean luchd-cleachdaidh Discord air an sgaradh le cromagan.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stoidhle freagairt',
        help: "a' chiad, na h-uile, no dheth."
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ceadaich gach neach-cleachdaidh Discord',
        help: "Leasachadh a-mhàin. Nuair a tha e fìor, faodaidh duine sam bith DM a chur chun a' bhot gun liosta ceada."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID sianal dachaigh',
        help: "Sianal far am bi am bot a' cur teachdaireachdan ro-ghnìomhach (toradh cron, cuimhneachain)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ainm sianal dachaigh',
        help: 'Ainm taisbeanaidh airson an t-sianal dachaigh ann an logaichean agus toradh inbhe.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ceadaich gach neach-cleachdaidh iMessage',
        help: 'Nuair a tha e fìor, leig seachad liosta ceada BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ceadaich gach neach-cleachdaidh Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Sianal dachaigh'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ceadaich gach neach-cleachdaidh QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Sianal dachaigh QQ',
        help: 'Sianal no buidheann bunaiteach airson lìbhrigeadh cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ainm sianal dachaigh QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tòcan bot Slack',
        help: "Cleachd tòcan a' bhot bho OAuth & Permissions an dèidh an app Slack agad a stàladh.",
        placeholder: 'Cuir a-steach tòcan bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Tòcan app Slack',
        help: 'Cleachd an tòcan aig ìre na h-apl a tha a dhìth airson Socket Mode.',
        placeholder: 'Cuir a-steach tòcan apl Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'An àireamh a chaidh a chlàradh leis an drochaid signal-cli agad.',
        label: 'Àireamh fòn'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Cleachdaichean Signal ceadaichte',
        help: 'Air a mholadh. Aithnichearan Signal air an sgaradh le cromagan.'
      },
      WHATSAPP_ENABLED: {
        label: 'Cuir drochaid WhatsApp an comas',
        help: 'Air a shuidheachadh gu fèin-ghluasadach leis an tionndadh gu h-ìosal. Na atharraich e mura h-eil fios agad gu bheil feum agad air.'
      },
      WHATSAPP_MODE: {
        label: 'Modh drochaid'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Cleachdaichean WhatsApp ceadaichte',
        help: 'Air a mholadh. Àireamhan fòn no IDan WhatsApp air an sgaradh le cromagan.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs cleachdaiche Slack ceadaichte',
        help: 'Air a mholadh. IDs cleachdaiche Slack air an sgaradh le cromagan.'
      },
      MATTERMOST_URL: {
        label: 'URL an fhrithealaiche',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tòcan bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs cleachdaiche ceadaichte',
        help: 'Air a mholadh. IDs cleachdaiche Mattermost air an sgaradh le cromagan.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL dachaigh-fhrithealaiche',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tòcan inntrigidh'
      },
      MATRIX_USER_ID: {
        label: 'ID cleachdaiche bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs cleachdaiche Matrix ceadaichte',
        help: 'Air a mholadh. IDs cleachdaiche air an sgaradh le cromagan ann an cruth @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL drochaid Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL drochaid REST signal-cli a tha a' ruith."
      }
    },
    advanced: count => `Adhartach (${count})`,
    clearField: key => `Falamhaich ${key}`,
    enableAria: name => `Cuir ${name} an comas`,
    disableAria: name => `Cuir ${name} à comas`,
    platformEnabled: name => `Tha ${name} an comas`,
    platformDisabled: name => `Tha ${name} à comas`,
    setupSaved: name => `Chaidh rèiteachadh ${name} a shàbhaladh`,
    keyCleared: key => `Chaidh ${key} fhalamhachadh`,
    setupUpdated: name => `Chaidh rèiteachadh ${name} ùrachadh.`,
    failedUpdate: name => `Cha deach ${name} ùrachadh`,
    failedSave: name => `Cha deach ${name} a shàbhaladh`,
    failedClear: key => `Cha deach ${key} fhalamhachadh`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Lorg webhooks...',
    loading: "A' luchdachadh webhooks...",
    loadFailed: "Dh'fhàillig luchdachadh webhooks",
    hint: "Bidh atharraichean ballrachd a' ath-luchdachadh sa bhad nuair a bhios an neach-faighinn a' ruith. Bidh ballrachdan à comas a' diùltadh tachartasan a thig a-steach.",
    empty: 'Chan eil ballrachdan webhook ann fhathast.',
    disabledTitle: 'Neach-faighinn webhook à comas',
    disabledBody:
      'Is e webhooks an àrd-ùrlar geata fhèin. Cuir an comas iad an seo gus tachartasan HTTP a thig a-steach a ghabhail; chan eil feum air seanalan còmhraidh ach nuair a lìbhrigeas ballrachd gu Telegram, Discord, Slack no seanal eile.',
    enable: 'Cuir webhooks an comas',
    enabling: "A' cur an comas...",
    enableRow: 'Cuir an comas',
    disableRow: 'Cuir à comas',
    delete: 'Sguab às',
    deleting: 'A’ sguabadh às...',
    deleted: 'Webhook air a sguabadh às',
    deleteTitle: 'Sguab às an webhook',
    deleteDescPrefix: 'Bheir seo air falbh gu buan',
    deleteDescSuffix: '. Chan urrainnear seo a neo-dhèanamh.',
    newSubscription: 'Fo-sgrìobhadh ùr',
    restarting: 'An gateway ag ath-thòiseachadh...',
    restartNeeded:
      'Tha webhooks air an comasachadh, ach feumaidh an gateway ath-thòiseachadh fhathast mus tig an inneal-faighinn air loidhne.',
    restartGateway: 'Ath-thòisich an gateway',
    restartingGateway: 'Ag ath-thòiseachadh...',
    enabledRestarting: 'Webhooks air an comasachadh; an gateway ag ath-thòiseachadh...',
    all: '(uile)',
    deliverOnly: 'lìbhrig a-mhàin',
    createdTitle: 'Fo-sgrìobhadh air a chruthachadh',
    createdSecretHint: 'Dèan lethbhreac den t-sìrinn an-dràsta — chan fhaicear ach aon turas e.',
    webhookUrl: 'URL an webhook',
    secretOnce: 'Sìrinn (air a shealltainn aon turas)',
    done: 'Dèante',
    fieldName: 'Ainm',
    fieldNamePlaceholder: 'm.e. github-push',
    deliverOptions: {
      github_comment: 'Beachd GitHub',
      log: 'Loga',
      email: 'Post-d',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'Tuairisgeul',
    fieldDescriptionPlaceholder: 'Dè a nì an webhook seo (roghainneil)',
    fieldEvents: 'Tachartasan',
    fieldEventsPlaceholder: 'le cromagan, fàg falamh airson na h-uile',
    fieldSkills: 'Sgilean',
    fieldSkillsPlaceholder: 'ainmean sgilean le cromagan (roghainneil)',
    fieldDeliver: 'Lìbhrig gu',
    fieldDeliverOnly: 'Lìbhrig an t-uallach a-mhàin',
    fieldPrompt: 'Brosnachadh',
    fieldPromptPlaceholder: 'Stiùireadh don àidseant nuair a thèid an webhook seo a chur an gnìomh (roghainneil)',
    nameRequired: 'Ainm riatanach',
    create: 'Cruthaich',
    creating: "A' cruthachadh...",
    created: 'Cruthaichte',
    copy: 'Dèan lethbhreac',
    subscriptions: (count: number) => `Fo-sgrìobhaidhean (${count})`,
    enabled: (name: string) => `An comas: "${name}"`,
    disabled: (name: string) => `À comas: "${name}"`,
    deleteFailed: (name: string) => `Cha deach "${name}" a sguabadh às`,
    toggleFailed: (name: string) => `Cha deach "${name}" ùrachadh`,
    restartFailed: (detail: string) => `Tha ath-thòiseachadh a' gheataidh falbh ${detail}`,
    createFailed: (detail: string) => `Cha deach a chruthachadh: ${detail}`
  },
  profiles: {
    close: 'Dùin pròifilean',
    nameHint:
      'Litrichean beaga, figearan, sgrìoban-ceangail, agus fo-loidhnichean. Feumaidh e tòiseachadh le litir no figear.',
    title: 'Pròifilean',
    search: 'Lorg pròifilean...',
    loading: "A' luchdachadh phròifilean...",
    newProfile: 'Pròifil ùr',
    allProfiles: 'Na pròifilean uile',
    showAllProfiles: 'Seall na pròifilean uile',
    manageProfiles: 'Rianaich pròifilean…',
    color: 'Dath…',
    autoColor: 'Fèin-ghluasadach',
    noProfiles: 'Chan eil pròifilean ann fhathast.',
    selectPrompt: 'Tagh pròifil gus a mion-fhiosrachadh fhaicinn.',
    refresh: 'Ath-nuadhaich pròifilean',
    refreshing: "A' ath-nuadhachadh phròifilean",
    default: 'bunaiteach',
    env: 'àrainneachd',
    defaultBadge: 'Bunaiteach',
    rename: 'Ath-ainmich',
    renameMenu: 'Ath-ainmich…',
    editSoul: 'Deasaich SOUL.md…',
    copySetup: 'Leth-bhreac suidheachaidh',
    copying: "A' dèanamh leth-bhreac...",
    modelLabel: 'Modail',
    skillsLabel: 'Sgilean',
    notSet: 'Gun shuidheachadh',
    soulDesc: 'Am brosnachadh siostaim agus an stiùireadh pearsa a tha stèidhichte sa phròifil seo.',
    soulOptional: 'roghainneil',
    soulPlaceholderCloned: 'air a chlonadh',
    soulPlaceholderEmpty: 'falamh',
    unsavedChanges: 'Atharrachaidhean gun sàbhaladh',
    loadingSoul: "A' luchdachadh SOUL.md...",
    emptySoul: "SOUL.md falamh — tòisich air a' phearsa a sgrìobhadh...",
    saving: "A' sàbhaladh...",
    saveSoul: 'Sàbhail SOUL.md',
    deleteTitle: 'Cuir às don phròifil?',
    deleteDescPrefix: 'Cuiridh seo às',
    deleteDescMid: 'agus bheir e air falbh a',
    deleteDescSuffix: 'phasgan. Chan urrainnear seo a neo-dhèanamh.',
    deleting: "A' sguabadh às...",
    createDesc:
      'Tha pròifilean nan àrainneachdan OpenAmer neo-eisimeileach: rèiteachadh, sgilean agus SOUL.md air leth.',
    nameLabel: 'Ainm',
    cloneFrom: 'Dèan lethbhreac bho',
    cloneFromNone: 'Chan eil gin (falamh)',
    cloneFromDesc:
      "Bidh e a' dèanamh lethbhreac de rèiteachadh, sgilean agus SOUL.md bhon phròifil tùsach a thagh thu.",
    cloneFromDefault: 'Dèan lethbhreac bhon bhunaiteach',
    cloneFromDefaultDesc: 'Dèan lethbhreac de rèiteachadh, sgilean agus SOUL.md bhon phròifil bhunaiteach agad.',
    nameRequired: 'Tha ainm a dhìth.',
    creating: "A' cruthachadh...",
    createAction: 'Cruthaich pròifil',
    renameTitle: 'Ath-ainmich pròifil',
    renameDescPrefix:
      "Bidh ath-ainmeachadh a' ùrachadh eòlaire a' phròifil agus sgriobtaichean fillidh sam bith ann an",
    renameDescSuffix: '.',
    newNameLabel: 'Ainm ùr',
    renaming: 'Ag ath-ainmeachadh...',
    created: 'Pròifil air a cruthachadh',
    renamed: 'Pròifil air ath-ainmeachadh',
    deleted: 'Pròifil air a sguabadh às',
    setupCopied: 'Àithne suidheachaidh air a lethbhreacadh',
    soulSaved: 'SOUL.md air a shàbhaladh',
    failedLoad: "Dh'fhàillig luchdachadh phròifilean",
    failedDelete: "Dh'fhàillig sguabadh às a' phròifil",
    failedCopy: "Dh'fhàillig lethbhreacadh àithne rèiteachaidh",
    failedLoadSoul: "Dh'fhàillig luchdachadh SOUL.md",
    failedSaveSoul: "Dh'fhàillig sàbhaladh SOUL.md",
    failedCreate: "Dh'fhàillig cruthachadh pròifil",
    failedRename: "Dh'fhàillig ath-ainmeachadh pròifil",
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Atharraich gu ${name}`,
    actionsFor: name => `Gnìomhan airson ${name}`,
    colorFor: name => `Dath airson ${name}`,
    setColor: color => `Suidhich dath ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `An prompt / persona an t-siostaim airson a' phròifil seo.
Fàg falamh airson a chumail a' bhun-roghainn ${mode}`,
    invalidName: hint => `Ainm mì-dhligheach. ${hint}`
  },
  cron: {
    close: 'Dùin cron',
    title: 'Obraichean clàraichte',
    search: 'Lorg obraichean cron...',
    loading: "A' luchdachadh obraichean cron...",
    states: {
      enabled: 'air a chomasachadh',
      scheduled: 'clàraichte',
      running: "a' ruith",
      paused: 'air a chuir na stad',
      disabled: 'à comas',
      error: 'mearachd',
      completed: 'air a choileanadh'
    },
    deliveryLabels: {
      local: 'An deasg seo',
      email: 'Post-d',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Didòmhnaich',
      '1': 'Diluain',
      '2': 'Dimàirt',
      '3': 'Diciadain',
      '4': 'Diardaoin',
      '5': 'Dihaoine',
      '6': 'Disathairne',
      '7': 'Didòmhnaich'
    },
    topOfHour: 'Aig toiseach gach uair',
    newCron: 'Cron ùr',
    emptyDescNew:
      'Clàraich brosnachadh ri ruith air abairt cron. Ruithidh OpenAmer e agus lìbhrigidh e na toraidhean don cheann-uidhe a thaghas tu.',
    emptyDescSearch: 'Feuch ceist rannsachaidh nas fharsainge.',
    emptyTitleNew: 'Chan eil obraichean clàraichte fhathast.',
    emptyTitleSearch: 'Chan eil co-fhreagairtean ann.',
    last: 'Mu dheireadh:',
    next: 'An ath:',
    noRuns: 'Chan eil ruith ann fhathast.',
    manage: 'Stiùir',
    showRuns: 'Seall ruith',
    hideRuns: 'Falaich ruith',
    runHistory: 'Eachdraidh ruith',
    actionsTitle: 'Gnìomhan obair cron',
    resume: 'Ath-thòisich cron',
    pause: 'Cuir cron na stad',
    resumeTitle: 'Ath-thòisich',
    pauseTitle: 'Cuir na stad',
    triggerNow: 'Cuir gu dol an-dràsta',
    edit: 'Deasaich cron',
    deleteTitle: 'Dubh às obair cron?',
    deleteDescPrefix: 'Bheir seo air falbh',
    deleteDescSuffix: "gu buan. Stadaidh e a' losgadh sa bhad.",
    deleting: "A' dubhadh às...",
    resumed: 'Cron air ath-thòiseachadh',
    paused: 'Cron air a chur na stad',
    triggered: 'Cron air a bhrosnachadh',
    deleted: 'Cron air a dhubhadh às',
    created: 'Cron air a chruthachadh',
    updated: 'Cron air ùrachadh',
    failedLoad: 'Cha deach obraichean cron a luchdadh',
    failedUpdate: "Dh'fhàillig ùrachadh obair cron",
    failedTrigger: 'Cha deach obair cron a bhrosnachadh',
    failedDelete: 'Cha deach obair cron a dhubhadh às',
    failedSave: "Cha b' urrainn obair cron a shàbhaladh",
    editTitle: 'Deasaich obair cron',
    createTitle: 'Obair cron ùr',
    editDesc:
      "Ùraich a' chlàr-ama, am brosnachadh no an targaid lìbhrigidh. Bidh atharrachaidhean a' tighinn an sàs air an ath ruith.",
    createDesc:
      'Clàraich brosnachadh ri ruith gu fèin-ghluasadach. Cleachd co-chòrdadh cron no abairt nàdarrach mar "gach 15 mionaid".',
    nameLabel: 'Ainm',
    namePlaceholder: 'Geàrr-chunntas maidne',
    promptLabel: 'Brosnachadh',
    promptPlaceholder:
      'Dèan geàrr-chunntas air na snàithleanan Slack nach do leugh mi agus cuir post-d thugam leis na 5 as fheàrr...',
    frequencyLabel: 'Tricead',
    deliverLabel: 'Lìbhrig gu',
    deliverNeedsHomeChannel: 'suidhich sianal dachaigh an toiseach',
    modelLabel: 'Modail',
    modelDefault: 'Bunaiteach (modail cruinne)',
    customScheduleLabel: 'Clàr-ama gnàthaichte',
    customPlaceholder: '0 9 * * * no làithean seachdaine aig 9m',
    customHint: 'Abairt cron, no abairtean mar "gach uair" no "làithean seachdaine aig 9m".',
    optional: 'Roghainneil',
    promptRequired: 'Tha brosnachadh riatanach.',
    promptScheduleRequired: 'Tha brosnachadh agus clàr-ama riatanach.',
    scheduleRequired: 'Feumar clàr-ama.',
    scriptOnlyEditHint: 'Obair sgriobt a-mhàin (gun phromp AI). ID na h-obrach:',
    saveChanges: 'Sàbhail atharrachaidhean',
    createAction: 'Cruthaich cron',
    tabs: {
      jobs: 'Obraichean',
      blueprints: 'Dealbhan-gorma'
    },
    blueprints: {
      tab: 'Dealbhan-gorma',
      startFrom: 'Tòisich bho',
      custom: 'Gnàthaichte',
      subtitle: 'Fèin-ghluasadan ullamh',
      dialogDesc: 'Lìon a-steach am mion-fhiosrachadh agus cuir clàr-ama air.',
      scheduleIt: 'Cuir clàr-ama air',
      scheduling: "A' cur clàr-ama...",
      scheduled: 'Dealbh-gorm air a chlàradh',
      loading: "A' luchdachadh dhealbhan-gorma...",
      failedLoad: 'Cha deach dealbhan-gorma a luchdachadh',
      emptyTitle: 'Chan eil dealbhan-gorma rim faighinn',
      emptyDesc: "Chan eil dealbhan-gorma fèin-ghluasaid rim faighinn air a' chùl-raon seo."
    },
    scheduleLabels: {
      daily: 'Gach latha',
      weekdays: 'Làithean seachdaine',
      weekly: 'Gach seachdain',
      monthly: 'Gach mìos',
      hourly: 'Gach uair',
      'every-15-minutes': 'Gach 15 mionaid',
      custom: 'Gnàthaichte'
    },
    scheduleHints: {
      daily: 'Gach latha aig 9:00 sa mhadainn',
      weekdays: 'Diluain gu Dihaoine aig 9:00 sa mhadainn',
      weekly: 'Gach Diluain aig 9:00 sa mhadainn',
      monthly: "A' chiad latha de gach mìos aig 9:00 sa mhadainn",
      hourly: 'Aig toiseach gach uair',
      'every-15-minutes': 'Gach 15 mionaid',
      custom: 'Co-chòrdadh Cron no cànan nàdarra'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `latha ${value}`,
    everyDayAt: time => `Gach latha aig ${time}`,
    weekdaysAt: time => `Lathaichean seachdain aig ${time}`,
    everyDayOfWeekAt: (day, time) => `Gach ${day} aig ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mìosach air latha ${dayOfMonth} aig ${time}`,
    everyHourAt: minute => `Gach uair aig :${minute}`,
    actionsFor: title => `Gnìomhan airson ${title}`,
    runOk: 'Ceart',
    runFailed: "Dh'fhàillig"
  },
  artifacts: {
    search: 'Lorg tàcaran...',
    refresh: 'Ath-nuadhaich tàcaran',
    refreshing: 'Ag ùrachadh artafactan',
    indexing: "A' clàr-innse artafactan seisean o chionn ghoirid",
    tabAll: 'Uile',
    tabImages: 'Ìomhaighean',
    tabFiles: 'Faidhlichean',
    tabLinks: 'Ceanglaichean',
    noArtifactsTitle: 'Cha deach artafactan a lorg',
    noArtifactsDesc: 'Nochdaidh ìomhaighean ginte agus toraidhean faidhle an seo mar a bheir seiseanan a-mach iad.',
    failedLoad: "Dh'fhàillig luchdachadh artafactan",
    openFailed: "Dh'fhàillig fosgladh",
    itemsImage: 'ìomhaighean',
    itemsLink: 'ceanglaichean',
    itemsFile: 'faidhlichean',
    itemsGeneric: 'nithean',
    zero: '0',
    colTitleLink: 'Tiotal ceangail',
    colTitleFile: 'Ainm',
    colTitleDefault: 'Tiotal / ainm',
    colLocationLink: 'URL',
    colLocationFile: 'Slighe',
    colLocationDefault: 'Àite',
    colSession: 'Seisean',
    kindImage: 'dealbh',
    kindFile: 'faidhle',
    kindLink: 'ceangal',
    chat: 'Còmhradh',
    copyUrl: 'Dèan lethbhreac den URL',
    copyPath: 'Dèan lethbhreac den t-slighe',
    rangeOf: (start, end, total) => `${start}–${end} à ${total}`,
    goToPage: (itemLabel, page) => `Rach gun duilleag ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Seisean ùr',
      skills: 'Comasan',
      messaging: 'Teachdaireachd',
      artifacts: 'Artafactan'
    },
    searchAria: 'Lorg seiseanan',
    searchPlaceholder: 'Lorg seiseanan…',
    clearSearch: 'Falamhaich an lorg',
    results: 'Toraidhean',
    pinned: 'Air a phinadh',
    sessions: 'Seiseanan',
    cronJobs: 'Obraichean cron',
    groupAriaGrouped: 'Seall seiseanan mar aon liosta',
    groupAriaUngrouped: 'Buidhnich seiseanan a-rèir àite-obrach',
    showProjects: 'Seall pròiseactan',
    showSessions: 'Seall seiseanan',
    groupTitleGrouped: 'Dì-bhuidhnich seiseanan',
    groupTitleUngrouped: 'Buidhnich a-rèir àite-obrach',
    allPinned: 'Tha gach rud an seo air a phrìneadh. Dì-phrìn còmhradh gus a shealltainn sna rudan as ùire.',
    shiftClickHint: 'Shift-briog air còmhradh gus a phrìneadh',
    noWorkspace: 'Gun àite-obrach',
    noProject: 'Gun phròiseact',
    projectEmpty: 'Gun seiseanan fhathast',
    noSessions: 'Gun seiseanan fhathast',
    projects: {
      sectionLabel: 'Pròiseactan',
      newButton: 'Pròiseact ùr',
      createTitle: 'Pròiseact ùr',
      createDesc: 'Thoir ainm air àite-obrach agus cuir aon phasgan no barrachd ris.',
      renameTitle: 'Ath-ainmich pròiseact',
      addFolderTitle: 'Cuir pasgan ris',
      namePlaceholder: 'm.e. Skunkworks',
      foldersLabel: 'Pasganan',
      ideaLabel: 'Beachd',
      ideaPlaceholder: 'Dè mu dheidhinn a tha am pròiseact seo? (air a shàbhaladh gu IDEA.md)',
      ideaGenerate: 'Gin beachd',
      ideaGenerating: "A' gineadh…",
      ideaShuffle: 'Measgaich teamplaidean',
      noFolders: 'Cha deach pasgan a chur ris fhathast.',
      addFolder: 'Cuir pasgan ris',
      primaryBadge: 'prìomh',
      removeFolder: 'Bain',
      create: 'Cruthaich',
      menu: 'Gnìomhan pròiseict',
      menuRename: 'Ath-ainmich',
      menuAppearance: 'Coltas',
      noColor: 'Gun dath',
      menuAddFolder: 'Cuir pasgan ris',
      menuSetActive: 'Dèan gnìomhach',
      menuDelete: 'Sguab às',
      reveal: 'Taisbean sa phasgan',
      copyPath: 'Dèan lethbhreac den t-slighe',
      removeFromSidebar: 'Falaich bhon bhàr-taobh',
      createFailed: "Cha b' urrainn pròiseact a chruthachadh",
      staleBackend:
        'Ùraich backend OpenAmer gus pròiseactan a chruthachadh — tha an backend agad nas sine na an aplacaid deasg seo (Roghainnean → Ùrachaidhean → Backend).',
      deleteConfirm:
        "Bheir seo a' phròiseact shàbhailte a-mach à OpenAmer. Fanaidh faidhlichean, repos git, agus craobhan-obrach gun suathadh.",
      startWork: 'Craobh-obrach ùr',
      newWorktreeTitle: 'Craobh-obrach ùr',
      newWorktreeDesc: "Ainmich a' mheur airson na craoibhe-obrach seo.",
      branchPlaceholder: 'm.e. my-feature',
      baseBranchPlaceholder: 'Lorg meuran…',
      baseBranchNone: 'Cha deach meuran a lorg',
      startWorkFailed: "Cha b' urrainn craobh-obrach a chruthachadh",
      convertBranch: 'Tionndaidh meur…',
      convertBranchTitle: 'Tionndaidh meur',
      convertBranchDesc: 'Fosgail meuran air an clàradh a-mach, no cruthaich craobh-obrach airson meur saor.',
      convertBranchPlaceholder: 'Lorg meuran…',
      convertBranchInstead: "Tionndaidh meur a th' ann",
      branchOpenExisting: 'fosgail',
      branchSwitchHome: 'atharraich gu dachaigh',
      branchCreateWorktree: 'craobh-obrach ùr',
      branchesLoading: "A' luchdachadh meuran…",
      noBranches: 'Cha deach meuran a lorg',
      removeWorktree: 'Thoir air falbh craobh-obrach',
      removeWorktreeFailed:
        'Cha b’ urrainn dhuinn a’ chraobh-obrach a thoirt air falbh (atharrachaidhean gun ghealladh?)',
      removeWorktreeConfirm:
        'Thoir air falbh bho git i (sguabaidh e às pasgan na craoibhe-obrach; fuirichidh am meur), no dìreach falaich an làna bhon bhàr-taobh agus fàg a’ chraobh-obrach air an diosg.',
      removeWorktreeDirty:
        'Tha atharrachaidhean gun ghealladh air a’ chraoibh-obrach seo. Thoir air falbh gu h-èigneachail i (cuiridh sin às dha na h-atharrachaidhean sin), no dìreach falaich an làna agus cùm air an diosg i.',
      forceRemove: 'Thoir air falbh gu h-èigneachail',
      back: 'A h-uile pròiseact',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Fosgail ${label}`,
      reorder: label => `Ath-rangachadh ${label}`,
      toggle: label => `Toglaich seisean ${label}`
    },
    loading: 'A’ luchdachadh…',
    loadMore: 'Luchdaich barrachd',
    row: {
      pin: 'Prìne',
      unpin: 'Dì-phrìne',
      copyId: 'Dèan lethbhreac den ID',
      export: 'Às-phortaich',
      branchFrom: 'Meur',
      rename: 'Ath-ainmich',
      archive: 'Tasglaich',
      newWindow: 'Uinneag ùr',
      hideTabBar: 'Falaich bàr nan taba',
      openInNewTab: 'Fosgail ann an taba ùr',
      openInSplit: 'Fosgail ann an roinn',
      copyIdFailed: 'Cha b’ urrainn ID an t-seisein a chopaigeadh',
      sessionActions: 'Gnìomhan seisein',
      sessionRunning: "Seisean a' ruith",
      needsInput: 'Feumaidh e do chur-a-steach',
      waitingForAnswer: "A' feitheamh ri do fhreagairt",
      finishedUnread: 'Crìochnaichte — gun leughadh',
      backgroundRunning: "Gnìomh cùil a' ruith",
      renamed: 'Air ath-ainmeachadh',
      renameFailed: "Dh'fhàillig ath-ainmeachadh",
      renameTitle: 'Ath-ainmich seisean',
      renameDesc: "Thoir tiotal cuimhneachail air a' chòmhradh seo. Fàg falamh gus a ghlanadh.",
      untitledPlaceholder: 'Seisean gun tiotal',
      ageNow: 'an-dràsta',
      ageDay: 'l',
      ageHour: 'u',
      actionsFor: title => `Gnìomhan airson ${title}`,
      handoffOrigin: platform => `Air a thoirt seachad bhon ${platform}`,
      ownedByProfile: profile => `Pròifil: ${profile}`,
      untitledChat: id => `Bòthar ${id}`,
      ageMin: 'mion'
    },
    dateDivider: {
      today: 'Na bu thràithe an-diugh',
      yesterday: 'An-dè',
      thisWeek: 'Na bu thràithe an t-seachdain seo',
      lastWeek: 'An t-seachdain sa chaidh',
      thisMonth: 'Na bu thràithe am mìos seo'
    },
    noMatch: query => `Chan eil seisean a' freagairt “${query}”.`,
    newSessionIn: label => `Seisiún ùr ann an ${label}`,
    showMoreIn: (count, label) => `Seall ${count} a bharrachd ann an ${label}`,
    loadCount: step => `Luchdaich ${step} a bharrachd`
  },
  composer: {
    placeholderStarting: "A' tòiseachadh OpenAmer...",
    placeholderReconnecting: 'Ag ath-cheangal ri OpenAmer…',
    placeholderFollowUp: 'Cuir teachdaireachd leantainneach',
    startVoice: 'Tòisich còmhradh gutha',
    queueMessage: 'Cuir teachdaireachd sa chiudha',
    steer: 'Stiùir an ruith làithreach',
    stop: 'Stad',
    send: 'Cuir',
    speaking: "A' bruidhinn",
    transcribing: "A' tar-sgrìobhadh",
    thinking: "A' smaoineachadh",
    muted: 'Mùchte',
    listening: 'Ag èisteachd',
    muteMic: 'Mùch am micreofon',
    unmuteMic: 'Dì-mhùch am micreofon',
    stopListening: 'Stad ag èisteachd agus cuir',
    stopShort: 'Stad',
    endConversation: 'Cuir crìoch air còmhradh gutha',
    endShort: 'Crìoch',
    stopDictation: 'Stad deachdadh',
    transcribingDictation: "A' tar-sgrìobhadh deachdachaidh",
    voiceDictation: 'Deachdadh gutha',
    speakReplies: 'Leugh na freagairtean gu h-àrd',
    stopSpeakingReplies: "Stad a' leughadh nan freagairtean gu h-àrd",
    lookupLoading: "A' lorg…",
    lookupNoMatches: 'Gun maidsean.',
    lookupTry: 'Feuch',
    lookupOr: 'no',
    commonCommands: 'Àithnean cumanta',
    hotkeys: 'Iuchraichean teth',
    helpFooter: "a' fosgladh a' phannail slàn · backspace a' dùnadh",
    commandDescs: {
      '/help': "Liosta slàn de dh'àithnean + iuchraichean teth",
      '/clear': 'Tòisich seisean ùr',
      '/resume': 'Ath-thòisich seisean roimhe',
      '/details': 'Smachdaich ìre mionaideach an tar-sgrìobhaidh',
      '/copy': 'Dèan lethbhreac den taghadh no de theachdaireachd mu dheireadh an neach-cuideachaidh',
      '/quit': 'Fàg openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Iomradh air faidhlichean, pasganan, urls, git',
      'composer.slash': 'Paileat àithnean slais',
      'composer.help': 'An cuideachadh luath seo (delete gus a dùnadh)',
      'composer.sendNewline': 'cuir · Shift+Enter airson loidhne ùr',
      'composer.sendQueued': 'cuir an ath thionndadh sa chiudha',
      'keybinds.openPanel': 'a h-uile ath-ghoirid mheur-chlàir',
      'composer.cancel': 'dùin popover · cuir stad air ruith',
      'composer.history': 'cuairtich popover / eachdraidh'
    },
    attachUrlTitle: 'Ceangail URL',
    attachUrlDesc: 'Bheir OpenAmer an duilleag agus cuiridh e i mar cho-theacsa airson an tionndaidh seo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Cuir a-steach an URL slàn, m.e.',
    attach: 'Ceangail',
    attachmentOnly: 'Tionndadh le ceangal a-mhàin',
    emptyTurn: 'Tionndadh falamh',
    editingInComposer: "A' deasachadh sa bhogsa sgrìobhaidh",
    editingQueuedInComposer: "A' deasachadh tionndaidh sa chiudha sa bhogsa sgrìobhaidh",
    queueEdit: 'Deasaich',
    queueSendNext: 'Air adhart',
    queueSend: 'Cuir',
    queueDelete: 'Sguab às',
    queueResume: 'Lean air adhart',
    queueResumeTip: "Air a chur stad le Stop — lean air adhart a' cur nan tionndadh sa chiudha",
    snippetsTitle: 'Snaidhmean brosnachaidh',
    snippetsDesc: 'Tagh brosnachadh tòiseachaidh airson a chur sa bhogsa sgrìobhaidh.',
    dropFiles: 'Leig sìos faidhlichean ri cheangal',
    dropSession: 'Leig sìos gus an còmhradh seo a cheangal',
    snippets: {
      codeReview: {
        label: 'Lèirmheas còd',
        description:
          'Dèan sgrùdadh air an atharrachadh làithreach airson ath-thilleadh, cùisean iomaill a chaidh seachad, agus deuchainnean a tha a dhìth.',
        text: 'Feuch an dèan thu lèirmheas air seo airson mearachdan, ath-thilleadh, agus deuchainnean a tha a dhìth.'
      },
      implementationPlan: {
        label: 'Plana buileachaidh',
        description: 'Cuir dealbh air dòigh-obrach mus cuir thu làmh ri còd gus am bi an t-eadar-dhealachadh fòcasach.',
        text: 'Feuch an dèan thu plana buileachaidh goirid mus atharraich thu còd.'
      },
      explainThis: {
        label: 'Mìnich seo',
        description: 'Dèan mìneachadh air mar a tha an còd taghte ag obair agus ceangail ris na prìomh fhaidhlichean.',
        text: 'Feuch an mìnich thu mar a tha seo ag obair agus seall dhomh na prìomh fhaidhlichean.'
      }
    },
    message: 'Teachdaireachd',
    queueStuckTitle: 'Cha deach teachdaire sa chiutha a chur',
    queueStuckBody:
      "Bha tionndadh sa chiutha a' fàilligeadh ga chur a-rithist 's a-rithist. Tha e fhathast sa chiutha — feuch ga chur a-rithist.",
    previewUnavailable: 'Chan eil ro-shealladh ri fhaighinn',
    dictating: "A' deachdadh",
    preparingAudio: 'Ag ullachadh fuaim',
    speakingResponse: "A' labhairt freagairt",
    readingAloud: "A' leughadh gu h-àrd",
    themeSuggestions: 'Molaidhean cuspair deasg',
    noMatchingThemes: 'Chan eil cuspairean co-fhreagarrach.',
    themeTryPre: 'Feuch',
    themeTryPost: '.',
    attachLabel: 'Ceangail',
    files: 'Faidhlichean…',
    folder: 'Pasgan…',
    images: 'Ìomhaighean…',
    pasteImage: 'Cuir ìomhaigh',
    promptSnippets: 'Sgeidean brosnachaidh…',
    tipPre: 'Gliocas: sgrìobh',
    tipPost: 'gus faidhlichean a chomharrachadh anns an loidhne.',
    url: 'URL…',
    wakingProfile: profile => `A' òrdugh ${profile}…`,
    newSessionPlaceholders: [
      "Dè tha sinn a' togail?",
      'Cuir OpenAmer obair',
      "Dè tha ann a' bruidhinn?",
      'Mionaidich dè tha thu a dhìth',
      'Dè a bu chòir dhuinn a thogail?',
      'Cuir ceist sam bith',
      'Tòisich le amas'
    ],
    followUpPlaceholders: [
      "Cuir a-steach a' leantainn",
      'Cuir barrachd context',
      "Cuir a-steach a' iarrtas",
      'Dè a leanas?',
      "Cum e a' dol",
      'Tarraing e nas fhaide',
      'Cuir air adhart no leantainn air adhart'
    ],
    queued: count => `${count} Sa chiudha`,
    queuedPaused: count => `${count} Sa chiudha — air stad`,
    attachments: count => `${count} ceanglachan${count === 1 ? '' : 's'}`,
    previewLabel: label => `Ro-sheall ${label}`,
    couldNotPreview: label => `Cha b' urrainn dhuinn ro-shealladh ${label}`,
    removeAttachment: label => `Thoir air falbh ${label}`,
    promptLab: {
      title: 'Labairt pròmpt',
      description: 'Rùn lorg, brobhail le cùis, no sàbhail do phròmptan fhèin.',
      searchPlaceholder: 'Lorg pròmptan',
      saved: 'Pròmptan air a shàbhaladh',
      savedEmpty: 'Chan eil pròmptan air a shàbhaladh fhathast',
      topicsTitle: 'Cùisean',
      showLess: 'Seall nas lugha',
      showMore: 'Seall barrachd',
      filterAll: 'Uile',
      filterCore: 'OpenAmer',
      filterOwn: 'Mo',
      empty: "Chan eil pròmpt a' freagairt",
      emptyHint: 'Tagh cùis eile no glan an lorgadh.',
      newPrompt: 'Pròmpt ùr',
      newPromptTitle: 'Tiotal',
      newPromptBody: 'Text pròmpt le [àiteachan]',
      savePrompt: 'Sàbhail an pròmpt',
      cancelPrompt: 'Cuir àite',
      bookmark: 'Cuir an pròmpt ann an leabhair-màrc',
      unsavePrompt: 'Thoir an leabhair-màrc air faladh',
      removePrompt: 'Sguap an pròmpt',
      suggestedByCore: 'Mholta le OpenAmer',
      createdByYou: 'Chrèata leat',
      insertHint: 'air pròmpt, chuir e ann an t-ùghairr',
      topics: {
        analyze: 'Anailis',
        ask: 'Cuir ceist',
        assist: 'Cuidich',
        followUp: 'Leantain',
        code: 'Còd',
        create: 'Cruthaich',
        edit: 'Deasaich',
        learn: 'Ionn',
        optimize: 'Optamaiz',
        personalize: 'Pearsonaich',
        prepare: 'Uirich',
        troubleshoot: 'Carachdadh'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compareadh anailis airson taic AI ri anailis làthaireach airson [purpose]: neartan, lèirsheallan, agus dè an dòigh a bhuannas ann an gach cùis.',
          title: 'Compareadh AI ri anailis làthaireach'
        },
        'compare-options': {
          body: 'Liostaidh soill agus mi-chùisean [Option A] agus [Option B] airson [project] an aon critèir, an uair sin moladh aon agus an adhbhar.',
          title: 'Cuir roghainnean A agus B an cuideam'
        },
        'compare-history': {
          body: "Compareadh mar a tha [projects or approaches] a' coileanadh thairis [time range], agus thoir na ceithlean a tha fhathast a' buntainn.",
          title: 'Compareadh an coileanadh bho chionn'
        },
        'summarize-differences': {
          body: 'Summarizeadh na h-ath-dhiflean mòra eadar [tool 1] agus [tool 2] airson [use case] ann an clàr: comas, cosg, saothair, cunnart.',
          title: 'Summarizeadh ath-dhiflean nan inneach'
        },
        'root-cause': {
          body: 'Anailisich [symptom] agus dealachadh an adhbhair bho na h-ath-effeachd. Airson gach tomhas, ainmich an dearbhadh a chuir an àite.',
          title: 'Dealachadh an adhbhair bhon symptom'
        },
        'measure-claim': {
          body: 'Mo chùis is [claim]. Mìnich an tomhas chruinn a chòir a chruthachadh no a chur an àite, an uair sin ruith e agus aithris an àireamh.',
          title: 'Cuir cùis gu tomhas'
        },
        'clarify-scope': {
          body: 'Mus a chuir thu [task] an gnìomh, cuir na còig ceistean dhomh a chuir an atharrachadh as motha air an dealbhadh.',
          title: "Soilleirich mus a bhith a' togail"
        },
        'challenge-assumptions': {
          body: 'Liostaich gach uimhneamh a bheir an cuidheann seo mu [area]. Comharraich dè tha dearbhte agus dè tha tomhas.',
          title: 'Foillsich uimhneamhan folaichte'
        },
        'whats-missing': {
          body: 'Dè tha a dhìth an seo gus an còir [goal] a chruthachadh? Ainmich bearnaichean ann an fianais, deuchainn, sgrìobhainne agus lànaireachd air leth.',
          title: 'Dè tha fhathast a dhìth'
        },
        'decision-record': {
          body: 'Scrìobh clàr co-dhùnnaich goirid air [decision]: co-theamh, roghainnean a thúradh, roghnadh, buidhighean, agus dè a chuir e air a chùl.',
          title: 'Scrìobh clàr co-dhùnnaich'
        },
        'second-opinion': {
          body: 'Dèan aithrisiche skeptical air [plan or code]. Àite càite a bhriste e an toiseach, agus dè an t-èidim as motha a chumadh sin?',
          title: 'Faigh beachd eile'
        },
        'plan-my-day': {
          body: 'Cuir an obair fosgailte ann an am pròisekt seo ann òrdeim buaidh, agus tagh na trì rùgan a bu chòir mi a dhèanamh an-diugh, le an adhbhar airson gach aon.',
          title: 'Planadh mo latha'
        },
        'summarize-thread': {
          body: 'Geàrrachdum an choinneachais seo: co-dhùnnaichean a rinneadh, ceistean fosgailte, agus an ath rud. Cuir e fo 150 facal.',
          title: 'Geàrrachdum an t-snàthain seo'
        },
        'draft-reply': {
          body: 'Ceap freagairt gu [message] ann am mo guth: goirid, fìrinneach, gun fhill. Ainmich an aon rud a tha mi fhathast a riaghaint uathu.',
          title: 'Ceap freagairt'
        },
        checklist: {
          body: 'Cuir [goal] ann an liosta riaghaireachd air òrdeim, le ceum dearbhaidh air gach nì, airson nach urrain aon rud a mharcadh mar chrìochnaichte gun fianais.',
          title: 'Cuir seo ann an liosta riaghaireachd'
        },
        'meeting-notes': {
          body: 'Cuir na notaichean seo ann an gairmean gnìomh le uachdarach agus an ath cheum, agus an uair sin liostaich dè tha fhathast gun chinntich.',
          title: 'Notaichean gu gnìomhan'
        },
        'resume-work': {
          body: 'Leugh staid an am pròisekt seo agus innis dhom gu cunbheach a stadadh sinn, dè tha dearbhte, agus an aon ath cheum.',
          title: 'Lean air oir far an stadadh sinn'
        },
        'find-open-todos': {
          body: 'Rùraich am pròisekt seo airson TODO, FIXME agus slighean còd leth-shìthte, agus cuir an òrdeadh ann an rèiteachadh air an dèanann iad.',
          title: 'Find dreuchdan fosgailte'
        },
        'recap-session': {
          body: 'Ath-thusaich an uair mu dheireadh air [topic]: dè a chuir athair air an diall, dè a chàraidh ann an cànan a-mhàin, agus dè a tha fhathast a riaghaint pròif.',
          title: 'Ath-thusaich an uair mu dheireadh'
        },
        'catch-up-changes': {
          body: 'Seòr dhom na tha a chuir athair ann an stòr seo bho [date or commit], agus dealachadh athruithe giùlan bho ath-sgrìobhadh agus cruthachadh.',
          title: 'Cuir an eis air atharrachaidhean'
        },
        'restore-context': {
          body: "Ath-thog mo chùis airson [task] bho na repositoraidh agus na notaichean: dè a tha e a' dèanamh, mar a thèar am fòghlam ann, agus càite a bhriseas e as a' chionn.",
          title: 'Ath-thog mo chùis'
        },
        'code-review': {
          body: "Thoir sùil air an atharrachadh reatha airson regressions, cùisean iomaill air a' leigheasadh agus deuchtaichean a chionn. Aithris na lèirinn air a' chionn, le am faidhle agus an loine.",
          title: 'Sùil air an còd'
        },
        'implementation-plan': {
          body: "Sgrìobh plan goirid de thalachadh mus lean thu an còd: faidhlean, òrdugh nan atharrachaidhean, cùisean, agus mar a thèar gach ceum a' chruthachadh.",
          title: 'Plan thalachadh'
        },
        'explain-this': {
          body: 'Mìnich mar a tha seo ag obair agus thoir orra na faidhlean chud: puirt ionntrigidh, sruth dàta, agus an pàirt nach eil furasta a chleachdadh.',
          title: 'Mìnich an còd seo'
        },
        'write-tests': {
          body: "Sgrìobh na deuchtaichean a tha a chionn air an atharrachadh seo, a' gabhail aon a' chrionn roimh an leigheas. Ruith iad agus thoir na h-àiteachadh.",
          title: 'Sgrìobh na deuchtaichean a chionn'
        },
        'find-bug': {
          body: 'Find cò dè as a thig [symptom]. Foirmich aon bhochdachd aig aon am, cruthach no cuir às e le tomhais, agus atharraich an còd a-mhàin an uair sin.',
          title: 'Find am mearachd'
        },
        'tighten-diff': {
          body: "Lùghdaich an atharrachadh seo chun an eadar-dhealachadh as lugha a tha a' fuireachadh an duilgheadas. Liostaich na tha a chuir thu às agus carson.",
          title: 'Fàigh an eadar-dhealachadh beag'
        },
        'scaffold-feature': {
          body: 'Tog [feature] bho cheann gu cuideachd: môrail dàta, puirt ionntrigidh, deuchtaichean agus sgrìobhainn. Ainmich gach faidhle a chruthachadh.',
          title: 'Tog feart'
        },
        'write-readme': {
          body: "Sgrìobh README airson a' phròject seo: dè a tha e a' dèanamh, mar a ruith thu e, mar a chruthaich thu gu bheil e ag obair, agus na crìochan aithnichte.",
          title: 'Sgrìobh an README'
        },
        'api-endpoint': {
          body: 'Cuir crìoch-air-beinn ris airson [resource]: slighe, dearbhadh, cùisean mhearachd agus deuchtaich airson gach cùis. Lean na patairnean a tha ann.',
          title: 'Cuir crìoch-air-beinn ris'
        },
        'ui-component': {
          body: "Tog [component] leis na bun-stuthan a tha ann: stàitean airson luchdadh, falamh, mearachd agus làn, a thuilleadh ruigsin a' mheàin-lurach.",
          title: 'Tog pàirt de eadar-obair'
        },
        'sample-data': {
          body: "Cruthaich dàta sampadh fìor-ghàidh airson [entity]: 20 sreath a tha a' foillseachadh na cùisean iomaill a tha an t-eadar-obair a' gabhail ris.",
          title: 'Cruthaich dàta sampadh'
        },
        'rename-across': {
          body: 'Athsain [old name] gu [new name] anns a h-uile àite far an annsaidh e, a’ a şekilde tests, sgrìobhainnean agus config. Seall an liosta mus dèanadh atharrachadh.',
          title: 'Athsain thar a’ chòda-bhasis'
        },
        'extract-function': {
          body: 'Tarraing [block] a-mach gu bhith na fhunsan ainmeil le test. Cùm an giùlan an aon agus innis carson a tha an ainm ceart.',
          title: 'Tarraing funsan a-mach'
        },
        'migrate-api': {
          body: 'Lùthaich [call site] gu [new API]. Liosta gach eadar-dhealachas giùilain agus cùm gach aneam le test.',
          title: 'Lùthaich gu an API ùr'
        },
        'update-deps': {
          body: 'Ùirnich [dependency] gu an t-sionead is ùire a tha coimhereach, ruith na sgrùdaidhean, agus innis dè a bhris còmhla ris an diff a chaidh a shocrachadh.',
          title: 'Ùirnich dependencies'
        },
        'format-pass': {
          body: 'Ruith an formatter air [path] mar commit sònraichte gus am bi an atharrachadh fìor earbsa inleigible. Pròbaigh gu bheil an diff a’ buntainn ri formatting amhach.',
          title: 'Pass formatter-amhach'
        },
        'tour-codebase': {
          body: 'Thoir turnas leughaidh dhomh den chòda-bhasis seo: na còig faìlean a mhìnicheas a’ mhòr-chuid dhi, san òrder ceart, le aon sentence gach aneam.',
          title: 'Turnas an chòda-bhasis'
        },
        'teach-concept': {
          body: 'Tèig [concept] dhomh a’ tòiseachadh bho na tha fios agam mu [related thing], le aon eisimpleir obrachail agus aon traip.',
          title: 'Tèig an bun-bheachd dhomh'
        },
        'trace-dataflow': {
          body: 'Lorg [value] bho an àite far an tòisich e anns an t-siostam gu an àite far an tèid e a sàbhaladh agus a thaisbeanadh. Ainmich gach leap air faìle agus funsan.',
          title: 'Lorg sruth an dàta'
        },
        'quiz-me': {
          body: 'Cuir ceist dhomh air [topic] le còig ceistean a tha a’ fàs nas dùisighe, an uair sin mìnich na ceistean a chaidh an cailleadh.',
          title: 'Cuir ceist dhomh'
        },
        'reading-list': {
          body: 'Thoir liosta leughaidh goirid dhomh air [topic]: stòran primary an toiseach, agus airson gach aneam, dè a tha e a’ freagairt agus dè nach eil e a’ freagairt.',
          title: 'Curate liosta leughaidh'
        },
        'profile-hotpath': {
          body: 'Pròifile [path or function] agus ainmich na trì cosgaisean as motha le àireamhan. Na atharraich dad gus am tèid an tomhas ath-aithris.',
          title: 'Pròifile an t-slighe teth'
        },
        'reduce-tokens': {
          body: 'Lugaich cosgais token [prompt or request] gu leth gun caill an t-àitean a tha a’ gluasad an freagairt. Seall an t-àite mus dèanadh agus an dèidh.',
          title: 'Lugaich cosgais token'
        },
        'cache-plan': {
          body: 'Dealbhnaich an cache airson [call]: iuchair, invalidation, cunnart staleness agus an test a phròbaigheas nach urrainn le leughadh stale tachairt.',
          title: 'Cuir cache ris'
        },
        'query-tuning': {
          body: 'Dèan [query] nas luatha agus seòrn an plan roimhe agus às dèidh. Mura atharraich an plan, innis sin agus stad.',
          title: 'Tuna an ceist'
        },
        'bundle-size': {
          body: 'Mìnich dè thug [bundle] air fhaobhadh le [size] agus thoir e air gun atharrachadh ann an giomnach. Dearbhadh an ùidhe eadar-dhealachaidh.',
          title: 'Lùghdaich an pasgan'
        },
        'set-tone': {
          body: 'O seo bho nis air an fhreagairt ann an [tone, e.g. blunt and short]. Thoir còd agus commits ann an Beurla.',
          title: 'Suidhich an tone'
        },
        'set-format': {
          body: 'Freagair leis an toradh an toiseach, uair nach còrr na trì loidhean taic. Gun bhriseadh-tòiseach, gun cho-dhùnadh aig an deireadh.',
          title: 'Suidhich cruth na freagairt'
        },
        'define-boundaries': {
          body: 'Cuimhnich na rioglan sin airson an pròjecta: an-còir [do this], a-riochdach [do that]. Cuir iad an gnìomh gun fhaighneachadh a-rithist.',
          title: 'Sòrhaich na tha agus na nach eil'
        },
        'remember-context': {
          body: 'Suidhich seo mar thèam-pàrta: [fact]. Cleachd e ann an seachdan ri teachdach gun fhaighneachadh.',
          title: 'Cuimhnich an tèam-pàrta seo'
        },
        'explain-my-style': {
          body: 'Leugh na teachdan mu dheireadh agus mìnich an stiùl obair agam ann an còig puing, an uair sin innis dè bu chòir dhuit atharrachadh airson freagairt ri.',
          title: 'Leugh an stiùl agam'
        },
        'release-checklist': {
          body: "Sgrìobh an liosta-sgrùdadh eisidh airson [version]: dè tha air a dhèarbhadh, dè tha a' faladh, dè tha air a chur an comhair, agus an tros-sguabhadh air a thionn.",
          title: 'Liosta-sgrùdadh eisidh'
        },
        'migration-plan': {
          body: "Sgrìobh a' phlan imirce airson [change]: òrdugh nan ceuman, dè a' ruith gu math dà thuras, agus mar a chuir thu gach athairheachd air a dhèarbhadh.",
          title: 'Plan imirce'
        },
        'test-plan': {
          body: "Sgrìobh a' phlan deuchainn airson [feature]: na cùisean a tha càramh, deuchainn air leth dhaibh, agus an tè a sgrìobh thu an toiseach.",
          title: 'Plan deuchainn'
        },
        'risk-register': {
          body: 'Liostaich na cunnartan aig [plan] le dèanadas, buaidh agus an comharra as lugha a tha air a chrath as tù.',
          title: 'Clàr nan cunnartan'
        },
        'rollback-plan': {
          body: "Sgrìobh a' phlan tros-sguabhadh airson [change]: na ceuman ceart air a chùl, dè dàta a tha air a chumail, agus mar a chuir thu an uilleadh air a dhèarbhadh.",
          title: 'Plan tros-sguabhadh'
        },
        'debug-repro': {
          body: 'Cruthaich an ath-atharrang as lugha de [bug] agus seòr e mar a dh’fhàillig. Chan eil ath-chuinge mus an ath-atharrang a bhith cinnteach.',
          title: 'Cruthaich ath-atharrang'
        },
        'read-stacktrace': {
          body: 'Leugh an stac-trace seo, ainmich a’ chiad frèam a tha againn, agus innis dè an staid ann an robh an còd aig an uair sin.',
          title: 'Leugh an stac-trace'
        },
        'flaky-test': {
          body: 'Faigh a-mach carson a tha [test] neo-èireannach: is e an t-ama, an staid roinnte no an àrainneachd? Aithis an t-ionadraideachd, an uair sin ceannaich an adhbhar.',
          title: 'Cum an deuchtest neo-èireannach fo smachd'
        },
        'env-diff': {
          body: 'Coimpiutair an àrainneachd ann an obraich [thing] leis an fhear ann a dh’fhàillig: na dreachdan, na slighean, na h-atharrachdan àrainneachd, na còirichean.',
          title: 'Coimpiutair àrainneachdan'
        },
        'recover-state': {
          body: 'Tha an staid seo briste: [symptom]. Sòrnaich dè a tha fhathast ann an riobachd, dèan còrsairt air, an uair sin ath-chuinge le aon cheum a ghabhas a chinntich.',
          title: 'Ath-chuinge staid briste'
        }
      }
    }
  },
  statusStack: {
    agents: 'Àidseantan',
    running: "A' ruith",
    stop: 'Stad',
    dismiss: 'Dìobair',
    coding: {
      title: 'Craobh-obrach',
      noBranch: 'Gun mheur',
      detached: 'dì-cheangailte',
      clean: 'Glan',
      review: 'Lèirmheas',
      close: 'Dùin',
      openChanges: 'Fosgail atharrachaidhean',
      openFile: 'Fosgail faidhle',
      stage: 'Stàlaich',
      unstage: 'Dì-stàlaich',
      stageAll: 'Stàlaich uile',
      viewAsTree: 'Seall mar chraobh',
      viewAsList: 'Seall mar liosta',
      revert: 'Till',
      revertAll: 'Till uile',
      revertConfirm:
        'Tilg air falbh atharrachaidhean a’ faidhle seo agus cuir air ais e gu staid a chaidh a ghealladh? Chan urrainnear seo a neo-dhèanamh.',
      revertAllConfirm:
        'Tilg air falbh gach atharrachadh agus cuir na faidhlichean air ais gu staid a chaidh a ghealladh? Chan urrainnear seo a neo-dhèanamh.',
      staged: 'Stàlaichte',
      noChanges: 'Chan eil atharrachaidhean',
      notRepo: 'Chan e stòr git a th’ ann',
      noDiff: 'Chan eil diofar ri shealltainn',
      scopeUncommitted: 'Neo-gheallta',
      scopeBranch: 'Meur',
      scopeLastTurn: 'An turas mu dheireadh',
      commit: 'Geall',
      commitAndPush: 'Geall & Puth',
      generateCommitMessage: 'Gin teachdaireachd gheall',
      stopGenerating: "Stad a' gineadh",
      createPr: 'Cruthaich PR',
      openPr: 'Fosgail PR',
      ghMissing: 'Stàlaich an GitHub CLI (gh) agus clàraich a-steach gus PRs fhosgladh',
      agentShip: 'Iarr air OpenAmer PR fhosgladh',
      agentShipPrompt:
        'Dèan lèirmheas air na h-atharrachaidhean làithreach, geall iad le teachdaireachd gheall ghnàthach shoilleir, puth am meur, agus fosgail iarrtas tarraing.',
      newBranch: 'Meur ùr',
      worktrees: 'Craobhan-obrach',
      commitPlaceholder: 'Teachdaireachd (⌘↵ gus a dhearbhadh)',
      changed: count => `${count} air atharrachadh`,
      ahead: count => `${count} air thoiseach`,
      behind: count => `${count} air dheireadh`,
      branchOffFrom: base => `Bràin ùr bhon ${base}`,
      switchTo: branch => `Atharraich gu ${branch}`,
      switchFailed: branch => `Cha b' urrainn dhuinn atharrachadh gu ${branch}`
    },
    background: count => `${count} Cùlaibh`,
    subagents: count => `${count} Fo-àidseant${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Gnìomhan ${done}/${total}`,
    exit: code => `fàg ${code}`
  },
  updates: {
    stages: {
      idle: "A' dèanamh deiseil…",
      prepare: "A' dèanamh deiseil…",
      fetch: "A' luchdachadh sìos…",
      pull: 'Cha mhòr ann…',
      pydeps: "A' crìochnachadh…",
      update: 'Ag ùrachadh OpenAmer…',
      rebuild: 'Ag ath-thogail na h-aplacaid deasg…',
      restart: 'Ag ath-thòiseachadh OpenAmer…',
      done: 'Ùrachadh deiseil',
      manual: 'Ùraich bhon terminal agad',
      guiSkew: 'Ùraich an aplacaid deasg',
      error: 'Ùrachadh air a chur na stad'
    },
    checking: "A' lorg ùrachaidhean…",
    checkFailedTitle: "Cha b' urrainn ùrachaidhean a sgrùdadh",
    tryAgain: 'Feuch a-rithist',
    notAvailableTitle: 'Chan eil ùrachadh ri fhaighinn',
    unsupportedMessage: 'Chan urrainn don dreach seo de OpenAmer e fhèin ùrachadh bhon taobh a-staigh den aplacaid.',
    connectionRetry: "Thoir sùil air a' cheangal agad agus feuch a-rithist.",
    latestBody: "Tha thu a' ruith an dreach as ùire.",
    latestBodyBackend: "Tha an cùl-raon a' ruith an dreach as ùire.",
    allSetTitle: 'Tha thu deiseil',
    availableTitle: 'Ùrachadh ùr ri fhaighinn',
    availableBody: 'Tha dreach ùr de OpenAmer deiseil airson a chuir a-steach.',
    availableTitleBackend: 'Ùrachadh cùl-raoin ri fhaighinn',
    availableBodyBackend: 'Tha dreach nas ùire den chùl-raon OpenAmer ceangailte deiseil airson a chuir a-steach.',
    availableBodyNoChangelog:
      'Tha dreach nas ùire deiseil. Chan eil notaichean sgaoilidh ri fhaighinn airson an t-seòrsa stàlaidh seo.',
    updateNow: 'Ùraich an-dràsta',
    maybeLater: "'S dòcha nas fhaide air adhart",
    manualTitle: 'Ùraich bhon teirmineal agad',
    manualBody:
      "Stàlaich thu OpenAmer bhon loidhne-àithne, mar sin bidh ùrachaidhean a' ruith an sin cuideachd. Cuir seo a-steach don teirmineal agad:",
    manualPickedUp: 'Gheibh OpenAmer an dreach ùr an ath thuras a thòisicheas tu air.',
    guiSkewTitle: 'Ùraich an aplacaid deasg',
    guiSkewBody:
      'Chaidh an cùl-sheirbheis ùrachadh, ach cha deach am pasgan aplacaid deasg seo atharrachadh. Ùraich no ath-stàlaich aplacaid deasg OpenAmer (an AppImage / .deb / .rpm agad) gus a bhith co-ionann.',
    copy: 'Dèan lethbhreac',
    copied: 'Lethbhreac dèanta',
    done: 'Dèanta',
    applyingBody:
      "Gabhaidh ùraichear OpenAmer thairis ann an uinneag fhèin agus fosglaidh e OpenAmer gu fèin-ghluasadach nuair a bhios e deiseil. Feuch nach fosgail thu OpenAmer thu fhèin fhad 's a bhios e ag ùrachadh.",
    applyingBodyBackend:
      "Tha an cùl-sheirbheis air astar a' cur an ùrachaidh an sàs agus ath-thòisichidh e. Nì OpenAmer ath-cheangal gu fèin-ghluasadach nuair a thilleas e.",
    applyingClose:
      "Dùinidh an uinneag seo fhad 's a bhios an t-ùrachadh a' ruith, agus an uair sin fosglaidh OpenAmer e fhèin.",
    errorTitle: 'Cha do chrìochnaich an t-ùrachadh',
    errorBody: 'Na gabh dragh — cha chaill thu dad. Faodaidh tu feuchainn a-rithist an-dràsta.',
    notNow: 'Chan ann an-dràsta',
    applyStatus: {
      preparing: "A' ùrachadh a' chùl-sheirbheis…",
      pulling: "Cùl-sheirbheis a' ùrachadh…",
      restarting: 'An cùl-sheirbheis ag ath-thòiseachadh gus an t-ùrachadh a luchdachadh…',
      notAvailable: "Chan eil an t-ùrachadh ri fhaighinn airson a' chùl-sheirbheis seo.",
      failed: "Dh'fhàillig ùrachadh a' chùl-sheirbheis.",
      noReturn:
        "Cha tàinig an cùl-stòr air ais air-loidhne. Is dòcha nach do chrìochnaich an t-ùrachadh — thoir sùil air òstair a' chùl-stòir."
    },
    appErrors: {
      updateLocked:
        "Chaidh an t-ùrachadh a stad: tha uinneag OpenAmer eile no terminal a' ruith openamer a' cumail an stàlaidh seo fosgailte. Dùin e agus feuch a-rithist.",
      updateFailed:
        'Cha do chrìochnaich an t-ùrachadh. Na gabh dragh — cha chaill càil. Faodaidh tu feuchainn a-rithist an-dràsta.'
    },
    moreChanges: count => `+ ${count} atharrachadh${count === 1 ? '' : 's'} eile air a ghabhail a-steach.`
  },
  install: {
    stageStates: {
      pending: "A' feitheamh",
      running: "A' stàladh",
      succeeded: 'Dèanta',
      skipped: 'Air a leigeil seachad',
      failed: "Dh'fhàillig"
    },
    oneTimeTitle: 'Feumaidh OpenAmer stàladh aon-uaire',
    installCommand: 'Àithne stàlaidh',
    copyCommand: 'Lethbhreacich an àithne',
    viewDocs: 'Seall sgrìobhainnean stàlaidh',
    installTo: 'Thèid a stàladh gu',
    retryAfterRun: 'Tha mi air a ruith -- feuch a-rithist',
    setupChoiceTitle: 'Suidhich OpenAmer Desktop',
    setupChoiceDesc:
      "Ceangail an aplacaid seo ri geata OpenAmer a tha thu a' ruith mu thràth, no stàlaich OpenAmer gu h-ionadail air a' choimpiutair seo.",
    connectExistingTitle: "Ceangail ri OpenAmer a th' ann mu thràth",
    connectExistingShort: "Ceangail an tè a th' ann",
    connectExistingDesc:
      'Cleachd cùl-stòr air astar le tòcan seisein no clàradh a-steach sa bhrabhsair. Cha tòisich stàladh ionadail.',
    installLocalTitle: 'Stàlaich OpenAmer gu h-ionadail',
    installLocalDesc:
      "Luchdaich sìos OpenAmer, cruthaich an àrainneachd Python aige, agus ruith an cùl-innleachd air a' choimpiutair seo.",
    localStartUnavailable:
      "Cha b' urrainn don stàladh ionadail tòiseachadh. Ath-thòisich OpenAmer Desktop agus feuch a-rithist.",
    remoteSetupTitle: "Ceangail ri OpenAmer a th' ann mar-thà",
    remoteSetupDesc:
      "Cuir a-steach URL a' gheata agad. Mothaichidh OpenAmer Desktop am feum e air tòcan no clàradh a-steach sa bhrabhsair.",
    remoteUrlTitle: "URL a' gheata",
    remoteUrlDesc: "Cleachd URL bunaiteach geata OpenAmer, a' gabhail a-steach https:// nuair a tha e iomallach.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "A' lorg fìreanachadh a' gheata...",
    probeError: "Cha b' urrainn dhuinn geata OpenAmer sin a ruighinn.",
    identityProvider: 'an solaraiche dearbh-aithne agad',
    authTitle: 'Fìreanachadh',
    authSignedIn: 'Tha clàradh a-steach sa bhrabhsair deiseil.',
    connected: 'Ceangailte',
    signIn: 'Clàraich a-steach',
    enterUrlFirst: "Cuir a-steach URL a' gheata an toiseach.",
    signInIncomplete: 'Dhùin an uinneag clàraidh a-steach mus deach am fìreanachadh a chrìochnachadh.',
    tokenTitle: 'Tòcan seisein',
    tokenDesc: "Cuir a-steach tòcan an t-seisein bho fhaidhle .env a' gheata iomallaich.",
    pasteSessionToken: 'Cuir a-steach tòcan seisein',
    incompleteSignInTest: "Clàraich a-steach mus dèan thu deuchainn air a' gheata seo a tha fo OAuth.",
    incompleteTokenTest: "Cuir a-steach comharra seisein mus dèan thu deuchainn air a' gheata seo.",
    testConnection: 'Deuchainn ceangail',
    applyRemote: 'Cuir an sàs agus ath-cheangail',
    backToSetup: 'Air ais',
    failedTitle: "Dh'fhàillig an stàladh",
    settingUpTitle: "A' stèidheachadh OpenAmer Agent",
    finishingTitle: "A' crìochnachadh",
    failedDesc:
      "Dh'fhàillig aon de na ceumannan stàlaidh. Air Windows, faodaidh seo tachairt ma tha eisimpleir eile de OpenAmer CLI no deasg a' ruith. Cuir stad air eisimpleirean OpenAmer sam bith a tha a' ruith, agus an uair sin feuch a-rithist. Thoir sùil air na mion-fhiosrachadh gu h-ìosal no air loga an deasg airson an làn chlàr.",
    activeDesc:
      "’S e rèiteachadh aon-ùine a tha seo. Tha an stàlaiche OpenAmer a' luchdachadh eisimeileachdan agus a' rèiteachadh an inneil agad. Leumaidh na h-ath-chur air bhog thairis air a' cheum seo.",
    fetchingManifest: "A' faighinn maniféist an stàlaiche...",
    error: 'Mearachd',
    hideOutput: 'Falaich toradh an stàlaiche',
    showOutput: 'Seall toradh an stàlaiche',
    noOutput: 'Chan eil toradh ann fhathast.',
    cancelling: "A' cur dheth...",
    cancelInstall: 'Cuir dheth an stàladh',
    transcriptSaved: 'Làn chlàr air a shàbhaladh gu',
    copiedOutput: 'Air a chopaigeadh!',
    copyOutput: 'Dèan copaidh den toradh',
    reloadRetry: 'Ath-luchdaich agus feuch a-rithist',
    unsupportedDesc: platform =>
      `Chan eil stàlachadh a' chiad-luchdadh fèin-obrachail ri fhaighinn air ${platform} fhathast. Fosgail Terminal agus ruith a' cho-mhàin a leanas, an uairsin ath-thòisich a' phrògram seo. Leigidh na lùbadh a leanas an ceum seo a mhìneachadh.`,
    authNeedsOauth: provider => `Clàraich a-steach le ${provider} mus dèan thu deuchainn air a' gheataidh seo.`,
    signInWith: provider => `Clàraich a-steach le ${provider}`,
    testSucceeded: (baseUrl, version) => `Ceangailte ri ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} à ${total} ceuman deiseil`,
    currentStage: stage => ` -- an-dràsta: ${stage}`,
    lines: count => `${count} loidhne${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Suidhichidh sinn OpenAmer Agent dhut',
    headerDesc:
      "Ceangail solaraiche mhodail gus tòiseachadh air cabadaich. Chan fheum a' mhòr-chuid de roghainnean ach aon bhriogadh.",
    preparingInstall:
      "Tha OpenAmer a' crìochnachadh an stàlaidh. Mar as trice bheir seo nas lugha na mionaid air a' chiad ruith.",
    starting: 'Ag tòiseachadh OpenAmer…',
    lookingUpProviders: 'Ag lorg sholaraichean...',
    collapse: 'Lùb',
    otherProviders: 'Solaraichean eile',
    haveApiKey: 'Tha iuchair API agam',
    chooseLater: 'Taghaidh mi solaraiche nas fhaide air adhart',
    recommended: 'Air a mholadh',
    connected: 'Ceangailte',
    featuredPitch: "Aon fho-sgrìobhadh, 300+ modail adhartach — an dòigh a thathar a' moladh airson OpenAmer a ruith",
    fireworksPitch: 'API modail dìreach — modailean adhartach air an aoigheachadh le Fireworks',
    openRouterPitch: 'Aon iuchair, ceudan de mhodailean — roghainn bhunaiteach làidir',
    apiKeyOptions: {
      fireworks: {
        short: 'API modail dìreach',
        description: 'Ruigheachd dìreach gu modailean air an aoigheachadh le Fireworks AI.'
      },
      openrouter: {
        short: 'Aon iuchair, mòran mhodailean',
        description:
          "Bidh e a' toirt aoigheachd do cheudan de mhodailean fo aon iuchair. Deagh roghainn bhunaiteach airson stàladh ùr."
      },
      openai: {
        short: 'Modailean aig ìre GPT',
        description: 'Ruigheachd dìreach gu modailean OpenAI.'
      },
      gemini: {
        short: 'Modalan Gemini',
        description: 'Ruigheachd dhìreach air modalan Google Gemini.'
      },
      xai: {
        short: 'Modalan Grok',
        description: 'Ruigheachd dhìreach air modalan xAI Grok.'
      },
      local: {
        short: 'fèin-aoigheachd',
        description:
          'Cuir OpenAmer gu ceann-uidhe co-fhreagarrach ri OpenAI ionadail no fèin-aoigheachd (vLLM, llama.cpp, Ollama, msaa).'
      }
    },
    backToSignIn: 'Air ais gu clàradh a-steach',
    getKey: 'Faigh iuchair',
    replaceCurrent: 'Cuir an àite an luach làithreach',
    pasteApiKey: 'Cuir iuchair API a-steach',
    localApiKeyPlaceholder: 'Iuchair API (roghainneil — a-mhàin ma tha feum aig do cheann-uidhe air tè)',
    couldNotSave: "Cha b' urrainn an teisteanas a shàbhaladh.",
    connecting: "A' ceangal",
    update: 'Ùraich',
    flowSubtitles: {
      pkce: 'Fosglaidh e do bhrabhsair airson clàradh a-steach, an uairsin leanas e air adhart an seo',
      device_code: 'Fosglaidh e duilleag dearbhaidh nad bhrabhsair — ceanglaidh OpenAmer gu fèin-ghluasadach',
      external: 'Clàraich a-steach aon turas nad teirminneal, an uairsin thig air ais dhan chabadaich'
    },
    signInFailed: "Dh'fhàillig clàradh a-steach. Feuch a-rithist.",
    pickDifferentProvider: 'Tagh solaraiche eile',
    authorizeThere: 'Ùghdarrasaich OpenAmer an sin.',
    copyAuthCode: 'Dèan lethbhreac den chòd ùghdarrachaidh agus cuir a-steach gu h-ìosal e.',
    pasteAuthCode: 'Cuir còd ùghdarrachaidh a-steach',
    reopenAuthPage: 'Ath-fhosgail duilleag ùghdarrachaidh',
    reopenSignInPage: 'Ath-fhosgail duilleag clàraidh a-steach',
    waitingAuthorize: "A' feitheamh riut gus ùghdarrachadh...",
    signedIn: 'Chlàraich mi a-steach',
    reopenVerification: 'Ath-fhosgail duilleag dearbhaidh',
    copy: 'Dèan lethbhreac',
    defaultModel: 'Modail bunaiteach',
    freeTier: 'Ìre an-asgaidh',
    free: 'An-asgaidh',
    change: 'Atharraich',
    startChatting: 'Tòisich',
    startingSignIn: provider => `A' tòiseachadh clàraidh a-steach airson ${provider}...`,
    verifyingCode: provider => `A' dearbhadh do chòd le ${provider}...`,
    connectedProvider: provider => `${provider} ceangailte`,
    connectedPicking: provider => `${provider} ceangailte. A’ taghadh modail bunaiteach...`,
    signInWith: provider => `Clàraich a-steach le ${provider}`,
    openedBrowser: provider => `Rinn sinn fosgadh ${provider} ann an do bhrabhsair.`,
    autoBrowser: provider =>
      `Rinn sinn fosgadh ${provider} ann an do bhrabhsair. Ceadachadh OpenAmer ann agus bidh thu ceangailte gu fèin-obrachail — chan eil dad a bhrosnachadh no a chur ann.`,
    externalPending: provider =>
      `Cleachdaidh ${provider} an CLI aige fhèin gus clàradh a-steach. Ruith an àithne seo ann an tèirmineal, an uair sin till agus tagh "Chlàraich mi a-steach":`,
    deviceCodeOpened: provider => `Dh’fhosgail sinn ${provider} sa bhrabhsair agad. Cuir a-steach an còd seo an sin:`,
    pro: 'Proifeiseanta',
    price: (input, output) => `${input} a-steach / ${output} a-mach gach Mtok`,
    docs: provider => `Sgrìobhainnean ${provider}`
  },
  shell: {
    modelOptions: {
      noOptions: "Chan eil roghainnean airson a' mhodail seo",
      options: 'Roghainnean',
      thinking: 'Smaoineachadh',
      fast: 'Luath',
      effort: 'Oidhirp',
      minimal: 'Ìsleach',
      low: 'Ìosal',
      medium: 'Meadhanach',
      high: 'Àrd',
      xhigh: 'Fìor àrd',
      max: 'As àirde',
      ultra: 'Anabarrach',
      updateFailed: "Dh'fhàillig ùrachadh roghainn a' mhodail",
      fastFailed: "Dh'fhàillig ùrachadh modh luath"
    },
    gatewayMenu: {
      gateway: 'Geata',
      connected: 'Ceangailte',
      connecting: "A' ceangal",
      offline: 'Far-loidhne',
      inferenceReady: 'Co-dhùnadh deiseil',
      inferenceNotReady: 'Chan eil co-dhùnadh deiseil',
      checkingInference: "A' sgrùdadh co-dhùnaidh",
      disconnected: 'Neo-cheangailte',
      openSystem: 'Fosgail pannal an t-siostaim',
      recentActivity: 'Gnìomhachd o chionn ghoirid',
      viewAllLogs: 'Seall na logaichean uile →',
      messagingPlatforms: 'Àrd-ùrlaran teachdaireachd',
      connection: label => `Ceangal: ${label}`
    },
    approvalMode: {
      title: 'Modh ceadachaidh',
      manual: 'Làimhe',
      manualDescription: "Faighnich ro ghnìomhan a dh'fheumas cead",
      smart: 'Glic',
      smartDescription: 'Measaich gnìomhan gu fèin-ghluasadach agus faighnich nuair a tha feum air',
      off: 'Dheth',
      offDescription: 'Ruith gun bhrosnachaidhean ceadachaidh',
      ariaLabel: mode => `Modh aontachaidh: ${mode}`
    },
    statusbar: {
      unknown: 'neo-aithnichte',
      restart: 'ath-thòisich',
      update: 'ùraich',
      updateInProgress: "Ùrachadh a' dol",
      closeCommandCenter: 'Dùin Ionad nan Àithnean',
      openCommandCenter: 'Fosgail Ionad nan Àithnean',
      showTerminal: 'Seall an teirmeanail',
      hideTerminal: 'Falaich an teirminneal',
      gateway: 'Geata',
      gatewayReady: 'deiseil',
      gatewayNeedsSetup: 'feum air rèiteachadh',
      gatewayChecking: "a' sgrùdadh",
      gatewayConnecting: "a' ceangal",
      gatewayOffline: 'far-loidhne',
      gatewayRestarting: 'ag ath-thòiseachadh…',
      gatewayTitle: 'Inbhe geata co-dhùnaidh OpenAmer',
      agents: 'Àidseantan',
      closeAgents: 'Dùin àidseantan',
      openAgents: 'Fosgail àidseantan',
      openCron: 'Fosgail obraichean cron',
      openWebhooks: 'Fosgail webhooks',
      starmap: 'Graf cuimhne',
      openStarmap: 'Fosgail graf cuimhne',
      turnRunning: "A' ruith",
      currentTurnElapsed: "Ùine a' chuairt làithrich",
      openModelPicker: 'Fosgail tagraiche modail',
      modelPinned:
        "air a phinnadh leat; bidh còmhraidhean ùra a' cleachdadh seo an àite roghainn-bunaiteach Roghainnean",
      contextUsage: 'Cleachdadh co-theacsa',
      contextUsagePanel: {
        categories: {
          conversation: 'Còmhradh',
          memory: 'Cuimhne',
          rules: 'Riaghailtean',
          skills: 'Sgilean',
          subagent_definitions: 'Mìneachaidhean fo-àidseant',
          system_prompt: 'Brosnachadh siostaim',
          tool_definitions: 'Mìneachaidhean innealan',
          mcp: 'MCP'
        },
        empty: 'Chan eil dàta co-theacsa fhathast',
        loading: "A' luchdachadh mion-sgrùdaidh…",
        title: 'Cleachdadh co-theacsa',
        percentFull: percent => `${percent}% làn`,
        tokenSummary: (used, max) => `${used} / ${max} tòcan`
      },
      openContextUsage: 'Fosgail mion-sgrùdadh cleachdadh co-theacsa',
      session: 'Seisean',
      runtimeSessionElapsed: 'Ùine seisean ruith',
      yoloOn:
        "YOLO air — a' ceadachadh òrduighean cunnartach gu fèin-obrachail. Clic airson a chuir dheth. Bidh Shift+click ga thionndadh gu cruinneil.",
      yoloOff:
        'YOLO dheth — clic airson òrduighean cunnartach a cheadachadh gu fèin-obrachail. Bidh Shift+click ga thionndadh gu cruinneil.',
      modelNone: 'Chan eil gin',
      noModel: 'gun mhodail',
      switchModel: 'Atharraich modail',
      webhooks: 'Dubhain-lìn',
      commitsBehind: (count, branch) => `${count} chlàradh${count === 1 ? '' : 's'} air dheireadh air ${branch}`,
      desktopVersion: version => `OpenAmer Deasg t${version}`,
      backendVersion: version => `Cùl-siostam t${version}`,
      clientLabel: version => `cliant t${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Cèin: ${host}`,
      connectionCloud: host => `Sgòth: ${host}`,
      connectionCloudTooltip: host => `Ceangailte ri Sgòth OpenAmer aig ${host} · briog gus a stiùireadh`,
      connectionSshTooltip: host => `Ceangailte tro SSH ri ${host} · briog gus a stiùireadh`,
      connectionRemoteTooltip: host => `Ceangailte ris a’ chùl-inneal chèin ${host} · briog gus a stiùireadh`,
      backendLabel: version => `cùl-inneal, tionndadh ${version}`,
      commit: sha => `tasgadh ${sha}`,
      branch: branch => `meur ${branch}`,
      subagents: count => `${count} fo-àidseant${count === 1 ? '' : 's'}`,
      failed: count => `${count} air fàiligeadh`,
      running: count => `${count} a’ ruith`,
      cron: 'Clàr-ama',
      modelTitle: (provider, model) => `Modail · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Smachdan uinneig',
    paneControls: 'Smachdan panail',
    appControls: 'Smachdan aplacaid',
    modelMenu: {
      search: 'Lorg modailean',
      noModels: 'Cha deach modailean a lorg',
      editModels: 'Deasaich modailean…',
      refreshModels: 'Ùraich modailean',
      fast: 'Luath'
    }
  },
  rightSidebar: {
    emptyTitle: 'Falamh',
    emptyBody: 'Tha am pasgan seo falamh.',
    treeErrorTitle: 'Mearachd na craoibhe',
    treeErrorBody: "Thachair mearachd le craobh nam faidhle a' dèanamh a' phasgain seo.",
    tryAgain: 'Feuch a-rithist',
    loadingTree: "A' luchdadh craobh nam faidhle",
    loadingFiles: "A' luchdadh nam faidhle",
    terminalHide: 'Falaich an t-terminal',
    terminalsAria: 'Terminalan',
    terminalNew: 'Terminal ùr',
    terminalCloseOthers: 'Dùin càch',
    terminalCloseAll: 'Dùin na h-uile',
    addToChat: "Cuir ris a' chòmhradh",
    aria: 'Bàr-taobh deas',
    panelsAria: "Pannalan a' bhàir-taobh dheis",
    files: 'Siostam fhaidhlichean',
    terminal: 'Teirminneal',
    noFolderSelected: 'Chan eil pasgan air a thaghadh',
    changeCwdTitle: 'Atharraich am pasgan-obrach',
    remotePickerTitle: 'Tagh pasgan cianda',
    remotePickerDescription: "Rannsaich pasganan air a' chùl-raon cheangailte.",
    remotePickerSelect: 'Tagh pasgan',
    openFolder: 'Fosgail pasgan',
    refreshTree: "Ath-nuadhaich a' chraobh",
    collapseAll: 'Fillsig gach pasgan',
    previewUnavailable: 'Chan eil ro-shealladh ri fhaighinn',
    noProjectTitle: 'Gun phròiseact',
    noProjectBody: 'Fosgail pròiseact gus na faidhlichean aige a rannsachadh agus atharrachaidhean a bhreithneachadh.',
    noProjectOpen: 'Chan eil pròiseact fosgailte',
    noDiffs: 'Gun diofaran',
    unreadableTitle: 'Do-leughaidh',
    folderTip: cwd => `${cwd} — briog gus am pasgan atharrachadh`,
    couldNotPreview: path => `Cha b’ urrainn dhuinn ro-shealladh air ${path} a shealltainn`,
    unreadableBody: error => `Cha b’ urrainn dhuinn am pasgan seo a leughadh (${error}).`
  },
  preview: {
    tab: 'Ro-shealladh',
    closeOthers: 'Dùin càch',
    closeToRight: 'Dùin air an taobh cheart',
    closeAll: 'Dùin na h-uile',
    closePane: "Dùin a' phanail ro-sheallaidh",
    loading: "A' luchdadh ro-shealladh",
    unavailable: 'Chan eil ro-shealladh ri fhaighinn',
    opening: "A' fosgladh...",
    hide: 'Falaich',
    openPreview: 'Fosgail ro-shealladh',
    openInBrowser: 'Fosgail sa bhrabhsair',
    sourceLineTitle: 'Briog gus taghadh · shift-click gus leudachadh · slaod gu sgrìobhadair',
    source: 'STÒR',
    renderedPreview: 'RO-SHEALLADH',
    diff: 'EADAR-DHEALACHADH',
    unknownSize: 'meud neo-aithnichte',
    binaryTitle: 'Tha coltas faidhle bìnearach air seo',
    largeTitle: 'Tha am faidhle seo mòr',
    previewAnyway: 'Ro-sheall co-dhiù',
    truncated: "A' sealltainn a' chiad 512 KB.",
    noInlineTitle: 'Gun ro-shealladh in-loidhne',
    edit: 'Deasaich',
    editing: "A' deasachadh",
    unsavedChanges: 'Atharraichean gun sàbhaladh',
    diskChangedTitle: "Dh'atharraich am faidhle air an diosga",
    diskChangedBody:
      "Dh'atharraich am faidhle seo bho fhosgail thu e. Sgrìobh thairis air le do thionndadh, no tilg do dheasachaidhean agus ath-luchdaich?",
    overwrite: 'Sgrìobh thairis',
    discardReload: 'Leig seachad is ath-luchdaich',
    console: {
      deselect: 'Dì-thagh innteart',
      select: 'Tagh innteart',
      copyFailed: "Cha b' urrainn toradh a' chonsoil a chopaigeadh",
      copyEntry: 'Dèan lethbhreac den innteart seo',
      sendEntry: 'Cuir an innteart seo don chòmhradh',
      resize: 'Ath-mheudaich consol an ro-sheallaidh',
      title: 'Consol an ro-sheallaidh',
      sendToChat: 'Cuir don chòmhradh',
      copySelected: 'Dèan lethbhreac den taghadh dhan chlàr-bùird',
      copyAll: 'Dèan lethbhreac den h-uile dhan chlàr-bùird',
      copy: 'Dèan lethbhreac',
      clear: 'Glan',
      empty: 'Chan eil teachdaireachdan consol ann fhathast.',
      promptHeader: 'Consol an ro-sheallaidh:',
      sentTitle: 'Air a chuir don chòmhradh',
      messages: count => `${count} teachdaireachd a’ chonsoil`,
      selected: count => `${count} air a thaghadh`,
      sentMessage: count => `Chaidh ${count} innteart${count === 1 ? 'y' : 'ies'} loga a chur ris an deasaiche`
    },
    web: {
      appFailedToBoot: "Dh'fhàillig aplacaid an ro-sheallaidh a thòiseachadh",
      serverNotFound: 'Cha deach am frithealaiche a lorg',
      failedToLoad: "Dh'fhàillig an ro-shealladh a luchdachadh",
      tryAgain: 'Feuch a-rithist',
      restarting: 'Tha OpenAmer ag ath-thòiseachadh...',
      askRestart: 'Iarr air OpenAmer an fhrithealaiche ath-thòiseachadh',
      restartingTitle: 'Ag ath-thòiseachadh an fhrithealaiche ro-shealladh',
      restartingMessage: "Tha OpenAmer ag obair sa chùlaibh. Cum sùil air consol a' ro-shealladh airson adhartas.",
      restartFailed: "Dh'fhàillig ath-thòiseachadh an fhrithealaiche",
      hideConsole: "Falaich consol a' ro-shealladh",
      showConsole: "Seall consol a' ro-shealladh",
      hideDevTools: "Falaich DevTools a' ro-shealladh",
      openDevTools: "Fosgail DevTools a' ro-shealladh",
      unknownError: 'mearachd neo-aithnichte',
      restartedTitle: "Chaidh frithealaiche a' ro-shealladh ath-thòiseachadh",
      reloadingNow: "Ag ath-luchdadh a' ro-shealladh an-dràsta.",
      restartFailedTitle: "Dh'fhàillig ath-thòiseachadh a' ro-shealladh",
      restartFailedMessage: "Cha b' urrainn do OpenAmer an fhrithealaiche ath-thòiseachadh.",
      stillWorking:
        "Tha OpenAmer fhathast ag obair, ach cha tàinig toradh ath-thòiseachaidh fhathast. Is dòcha gu bheil àithne an fhrithealaiche a' ruith sa bheulaibh.",
      workspaceReloading: "Dh'atharraich an t-àite-obrach, ag ath-luchdadh a' ro-shealladh",
      moduleMimeDescription:
        "Tha sgriobtaichean mòdail gan frithealadh le seòrsa MIME ceàrr. Mar as trice tha seo a' ciallachadh gu bheil frithealaiche fhaidhlichean statach a' frithealadh aplacaid Vite/React an àite frithealaiche leasachaidh a' phròiseict.",
      unreachableDescription: "Cha b' urrainn duilleag a' ro-shealladh a ruighinn.",
      fallbackTitle: 'Ro-shealladh',
      lookingRestart: taskId =>
        `Tha OpenAmer a’ sireadh frithealaiche ro-sheallaidh airson ath-thòiseachadh (${taskId})`,
      startRestartFailed: message => `Cha deach tòiseachadh air ath-thòiseachadh an fhrithealaiche: ${message}`,
      finishedRestarting: message =>
        `Chuir OpenAmer crìoch air ath-thòiseachadh an fhrithealaiche ro-sheallaidh${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Dh’fhàillig ath-thòiseachadh an fhrithealaiche: ${message}`,
      fileChanged: url => `Chaidh faidhle atharrachadh, ag ath-luchdadh an ro-sheallaidh: ${url}`,
      filesChanged: (count, url) => `${count} atharrachadh air faidhlichean, ag ath-luchdadh an ro-sheallaidh: ${url}`,
      watchFailed: message => `Cha b’ urrainn dhuinn sùil a chumail air faidhle an ro-sheallaidh: ${message}`,
      loadFailedConsole: (code, message) => `Dh’fhàillig an luchdadh${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fosgail ${url}`
    },
    linkHint: '⌘/Ctrl-cliog airson panal ro-shealladh',
    closeTab: label => `Dùin ${label}`,
    binaryBody: label => `Dh’fhaoidte gun seall ro-shealladh air ${label} teacsa nach gabh leughadh.`,
    largeBody: (label, size) => `Tha ${label} ${size}. Cha sheall OpenAmer ach a’ chiad 512 KB.`,
    noInlineBody: mimeType => `Gabhaidh ${mimeType || 'This file type'} a cheangal mar cho-theacsa fhathast.`,
    saveFailed: message => `Cha b’ urrainn dhuinn a shàbhaladh: ${message}`
  },
  zones: {
    showHeader: 'Seall am bann-cinn',
    hideHeader: 'Falaich am bann-cinn',
    minimize: 'Lùghdaich',
    restore: 'Aisig',
    closeRunningTitle: "Dùin an taba a tha a' ruith?",
    closeRunningBody:
      "Tha a' chòmhradh seo fhathast ag obair (no a' feitheamh ri do chur a-steach). Bidh dùnadh an taba ga chur am falach — cumaidh an seisean a adhartas agus faodar fhosgladh a-rithist bhon bhàr-taobh.",
    closeRunningConfirm: 'Dùin taba',
    closeOthers: 'Dùin tabaichean eile',
    closeToRight: 'Dùin air an làimh dheis',
    closeAll: 'Dùin na h-uile',
    newSessionTab: 'Taba seisean ùr',
    dirUp: 'suas',
    dirDown: 'sìos',
    dirLeft: 'clì',
    dirRight: 'deas',
    pluginDisabledBody: 'Cuir comas air a-rithist ann an Roghainnean → Plugain gus am panail a thoirt air ais.',
    editTitle: 'Cruthan',
    editHint: 'Tagh cruth, no slaod panalan eadar sònaichean. Dèan briogadh deas air sòn gus a sgaradh.',
    reset: 'Ath-shuidhich',
    templates: 'Teamplaidan',
    custom: 'Gnàthaichte',
    newGridLayout: 'Cruth-clèithe ùr',
    saveCurrentAs: 'Sàbhail an rèiteachadh làithreach mar theamplaid',
    nameLayoutPlaceholder: "Thoir ainm air a' chruth-clèithe seo…",
    zoneEditorTitle: 'Deasaiche raoin',
    editorHintPre: 'cliog gus a sgoltadh ·',
    editorHintPost:
      'tionndaidh an loidhne · tarraing thairis air raointean gus an ceangal · tarraing oirean co-roinnte gus am meud atharrachadh',
    templateColumns: 'Colbhan',
    templateRows: 'Sreathan',
    templateGrid: 'Clèith',
    templatePriority: 'Prìomhachas',
    saveApply: 'Sàbhail & cuir an sàs',
    notExpressible:
      "tha an rèiteachadh seo a' dol an ceangal (cuibhle-ghaoithe) — chan urrainnear a chur an cèill mar sgeoltadh neadaichte fhathast",
    split: dir => `Sgoilt ${dir}`,
    move: dir => `Gluais ${dir}`,
    pluginDisabled: pluginId => `Chaidh am plugan "${pluginId}" a chur à comas`,
    missingPane: paneId => `leòsan a dhìth: ${paneId}`,
    deletePreset: name => `Sguab às ${name}`,
    zoneTag: index => `raon ${index}`,
    mergeZones: count => `Co-aonaich ${count} raointean`,
    customZoneName: count => `Gnàthaichte le ${count} raointean`,
    layoutNamePlaceholder: fallback => `Ainm a’ cho-dhealbhachd (${fallback})`,
    zoneCount: count => `${count} raointean`
  },
  assistant: {
    thread: {
      loadingSession: "A' luchdachadh seisein",
      showEarlier: 'Seall teachdaireachdan nas tràithe',
      loadingResponse: "Tha OpenAmer a' luchdachadh freagairt",
      thinking: "A' smaoineachadh",
      copy: 'Dèan lethbhreac',
      refresh: 'Ath-nuadhaich',
      moreActions: 'Barrachd ghnìomhan',
      branchNewChat: 'Meur ann an còmhradh ùr',
      dismissError: 'Dìobair am mearachd',
      readAloudFailed: "Dh'fhàillig leughadh os àrd",
      preparingAudio: 'Ag ullachadh fuaim...',
      stopReading: 'Stad leughadh',
      readAloud: 'Leugh os àrd',
      editMessage: 'Deasaich teachdaireachd',
      expandMessage: 'Leudaich teachdaireachd',
      scrollToBottom: 'Sgrolaich gu bonn',
      stop: 'Stad',
      restorePrevious: "Aisig a' phuing-seic roimhe",
      restoreCheckpoint: 'Aisig puing-seic',
      restoreFromHere: 'Aisig puing-seic — ath-ruith bhon bhrosnachadh seo',
      restoreTitle: 'Aisig dhan phuing-seic seo?',
      restoreBody:
        "Thèid gach nì às dèidh a' bhrosnachaidh seo a thoirt às a' chòmhradh, agus ruithidh am brosnachadh a-rithist bho seo.",
      restoreConfirm: 'Aisig & ath-ruith',
      restoreNext: 'Aisig an ath phuing-seic',
      goForward: 'Rach air adhart',
      sendEdited: 'Cuir teachdaireachd dheasaichte',
      attachingFile: "A' ceangal…",
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `An-diugh, ${time}`,
      yesterday: time => `An-dè, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Chan eil geata OpenAmer ceangailte',
      sendFailed: "Cha b' urrainn freagairt ceadachaidh a chur",
      run: 'Ruith',
      command: 'Àithne',
      moreOptions: 'Barrachd roghainnean ceadachaidh',
      allowSession: 'Ceadaich an seisean seo',
      alwaysAllowMenu: 'Ceadaich an-còmhnaidh…',
      jumpToApproval: 'Ceadachadh a dhìth',
      reject: 'Diùlt',
      alwaysTitle: 'Ceadaich an àithne seo an-còmhnaidh?',
      alwaysAllow: 'Ceadaich an-còmhnaidh',
      alwaysDescription: pattern =>
        `Cuiridh seo am pàtran “${pattern}” ris an liosta cheadaichte mhaireannach agad (~/.openamer/config.yaml). Chan iarr OpenAmer cead a-rithist airson àitheantan mar seo — san t-seisean seo no ann an seisean sam bith eile.`
    },
    clarify: {
      notReady: 'Chan eil iarrtas soilleireachaidh deiseil fhathast',
      gatewayDisconnected: 'Chan eil geata OpenAmer ceangailte',
      sendFailed: "Cha b' urrainn freagairt soilleireachaidh a chur",
      loadingQuestion: "A' luchdachadh na ceiste…",
      other: 'Eile (sgrìobh do fhreagairt)',
      placeholder: 'Sgrìobh do fhreagairt…',
      skip: 'Leig seachad',
      skipped: 'Air a leigeil seachad',
      continueLabel: 'Lean air adhart',
      lateAnswerTip: 'Dreach an fhreagairt seo mar theachdaireachd leantainneach',
      lateAnswerHint:
        "Chan eil am brosnachadh seo a' feitheamh tuilleadh. Tagh roghainn gus a dhreachadh mar theachdaireachd leantainneach.",
      lateAnswer: (question, choice) => `Mu dheidhinn: "${question}" — mo fhreagairt: ${choice}`
    },
    tool: {
      statusRecovered: 'Air fhaighinn air ais',
      statusDone: 'Dèanta',
      actions: {
        read: 'Leughte',
        reading: "A' leughadh",
        opened: 'Air fhosgladh',
        opening: "A' fosgladh",
        failedToOpen: "Dh'fhàillig fosgladh",
        searched: 'Rannsaichte',
        searching: "A' rannsachadh",
        ran: 'Ruith',
        running: "A' ruith",
        ranCode: 'Ruith còd',
        runningCode: 'Sgriobtadh'
      },
      prefixes: {
        browser: 'Brabhsair',
        web: 'Lìon'
      },
      titles: {
        browser_click: {
          done: 'Chliog eileamaid duilleige',
          pending: "A' cliogadh eileamaid duilleige",
          pendingAction: "A' cliogadh"
        },
        browser_fill: {
          done: 'Lìon raon foirme',
          pending: "A' lìonadh raon foirme",
          pendingAction: "A' lìonadh"
        },
        browser_navigate: {
          done: 'Duilleag air fhosgladh',
          pending: "A' fosgladh duilleige",
          pendingAction: "A' fosgladh"
        },
        browser_snapshot: {
          done: 'Dealbh-duilleige air a ghlacadh',
          pending: "A' glacadh dealbh-duilleige",
          pendingAction: "A' glacadh"
        },
        browser_take_screenshot: {
          done: 'Dealbh-sgrìn air a ghlacadh',
          pending: "A' glacadh dealbh-sgrìn",
          pendingAction: "A' glacadh"
        },
        browser_type: {
          done: 'Sgrìobhte air an duilleig',
          pending: "A' sgrìobhadh air an duilleig",
          pendingAction: "A' sgrìobhadh"
        },
        clarify: {
          done: 'Ceist air a faighneachd',
          pending: "A' faighneachd ceist",
          pendingAction: "A' faighneachd"
        },
        cronjob: {
          done: 'Obair Cron',
          pending: "A' clàradh obair Cron",
          pendingAction: "A' clàradh"
        },
        edit_file: {
          done: 'Faidhle air a dheasachadh',
          pending: "A' deasachadh faidhle",
          pendingAction: "A' deasachadh"
        },
        execute_code: {
          done: 'Chaidh còd a ruith',
          pending: "A' sgriobtadh",
          pendingAction: "A' sgriobtadh"
        },
        image_generate: {
          done: 'Ìomhaigh air a gineadh',
          pending: "A' gineadh ìomhaigh",
          pendingAction: "A' gineadh"
        },
        list_files: {
          done: 'Faidhlichean air an liostadh',
          pending: "A' liostadh faidhlichean",
          pendingAction: "A' liostadh"
        },
        patch: {
          done: 'Faidhle air a phaisteachadh',
          pending: "A' paisteachadh faidhle",
          pendingAction: "A' paisteachadh"
        },
        read_file: {
          done: 'Faidhle air a leughadh',
          pending: "A' leughadh faidhle",
          pendingAction: "A' leughadh"
        },
        search_files: {
          done: 'Faidhlichean air an rannsachadh',
          pending: "A' rannsachadh faidhlichean",
          pendingAction: "A' rannsachadh"
        },
        session_search_recall: {
          done: 'Rannsaich eachdraidh seisein',
          pending: "A' rannsachadh eachdraidh seisein",
          pendingAction: "A' rannsachadh"
        },
        terminal: {
          done: 'Ruith àithne',
          pending: "A' ruith àithne",
          pendingAction: "A' ruith"
        },
        todo: {
          done: 'Todos air an ùrachadh',
          pending: 'Ag ùrachadh todos',
          pendingAction: 'Ag ùrachadh'
        },
        vision_analyze: {
          done: 'Dealbh air a sgrùdadh',
          pending: "A' sgrùdadh dealbh",
          pendingAction: "A' sgrùdadh"
        },
        web_extract: {
          done: 'Duilleag-lìn air a leughadh',
          pending: "A' leughadh duilleag-lìn",
          pendingAction: "A' leughadh"
        },
        web_search: {
          done: 'Rannsaich an lìon',
          pending: "A' rannsachadh an lìn",
          pendingAction: "A' rannsachadh"
        },
        write_file: {
          done: 'Faidhle air a dheasachadh',
          pending: "A' deasachadh faidhle",
          pendingAction: 'Deasachadh'
        }
      },
      code: 'Còd',
      copyCode: 'Dèan lethbhreac den chòd',
      renderingImage: "A' dèanamh ìomhaigh",
      copyOutput: 'Dèan lethbhreac den toradh',
      copyCommand: 'Dèan lethbhreac den àithne',
      copyContent: 'Dèan lethbhreac den t-susbaint',
      copyUrl: 'Dèan lethbhreac den URL',
      copyResults: 'Dèan lethbhreac de na toraidhean',
      copyQuery: 'Dèan lethbhreac den cheist',
      copyFile: 'Dèan lethbhreac den fhaidhle',
      copyPath: 'Dèan lethbhreac den t-slighe',
      outputAlt: 'Toradh inneil',
      rawResponse: 'Freagairt amh',
      copyActivity: 'Dèan lethbhreac den ghnìomhachd',
      recoveredOne: "Air fhaighinn air ais às deidh 1 cheum a dh'fhàillig",
      failedOne: "Dh'fhàillig 1 cheum",
      statusRunning: "A' ruith",
      statusError: 'Mearachd',
      recoveredMany: count => `Air ais an dèidh do ${count} ceumannan fàiligeadh`,
      failedMany: count => `Dh’fhàillig ${count} ceumannan`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `A’ ruith ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `A’ ruith ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: "Cha b' urrainn YOLO a thionndadh",
    unknownProfile: 'Pròifil neo-aithnichte',
    setProfileFailed: "Dh'fhàillig suidheachadh pròifil",
    sttDisabled: 'Tha guth-gu-teacsa à comas sna roghainnean.',
    stopFailed: "Dh'fhàillig stad",
    regenerateFailed: "Dh'fhàillig ath-ghinealachadh",
    editFailed: "Dh'fhàillig deasachadh",
    resumeFailed: "Dh'fhàillig ath-thòiseachadh",
    resumeStrandedTitle: "Cha b' urrainn an seisean seo a luchdachadh",
    resumeStrandedBody:
      "Dh'fhàillig an ceangal ris an t-seisean seo, agus leig na h-ath-oidhirpean fèin-ghluasadach dhìth. Thoir sùil gu bheil an geata a' ruith, agus feuch a-rithist.",
    resumeRetry: 'Feuch a-rithist',
    nothingToBranch: 'Chan eil dad ri mheurachadh',
    branchNeedsChat: 'Tòisich no ath-thòisich còmhradh mus dèan thu meurachadh.',
    sessionBusy: 'Seisean trang',
    branchStopCurrent: "Stad an tionndadh làithreach mus dèan thu meurachadh air a' chòmhradh seo.",
    branchNoText: 'Chan eil teacsa san teachdaireachd seo ri mheurachadh.',
    branchFailed: "Dh'fhàillig meurachadh",
    deleteFailed: "Dh'fhàillig sguabadh às",
    archived: 'Air a thasgadh',
    archiveFailed: "Dh'fhàillig tasgadh",
    cwdChangeFailed: "Dh'fhàillig atharrachadh a' phasgan obrach",
    cwdStagedTitle: 'Pasgan obrach air ullachadh',
    cwdStagedMessage: 'Ath-thòisich cùl-taic deasg gus atharraichean cwd a chur an sàs sa seisean ghnìomhach seo.',
    modelSwitchFailed: "Dh'fhàillig atharrachadh a' mhodail",
    sessionExported: 'Seisean air a thoirt a-mach',
    sessionExportFailed: "Cha b' urrainn an seisean a thoirt a-mach",
    imageSaved: 'Ìomhaigh air a sàbhaladh',
    downloadStarted: 'Thòisich an luchdadh sìos',
    restartToUseSaveImage: 'Ath-thòisich Deasg OpenAmer gus Sàbhail Ìomhaigh a chleachdadh.',
    restartToSaveImages: 'Ath-thòisich Deasg OpenAmer gus ìomhaighean a shàbhaladh',
    imageDownloadFailed: "Dh'fhàillig luchdadh sìos na h-ìomhaigh",
    openImage: 'Fosgail ìomhaigh',
    downloadImage: 'Luchdaich sìos ìomhaigh',
    savingImage: "A' sàbhaladh ìomhaigh",
    imagePreviewFailed: "Dh'fhàillig ro-shealladh na h-ìomhaigh",
    imageAttach: 'Ceangail ìomhaigh',
    imageWriteFailed: "Dh'fhàillig sgrìobhadh na h-ìomhaigh chun an diosg.",
    imageAttachFailed: "Dh'fhàillig ceangal na h-ìomhaigh",
    attachImages: 'Ceangail ìomhaighean',
    clipboard: 'Bòrd-bearraidh',
    noClipboardImage: 'Cha deach dealbh a lorg air a’ bhòrd-ghlacaidh',
    clipboardPasteFailed: "Dh'fhàillig cur ann bhon bhòrd-ghlacaidh",
    dropFiles: 'Leig sìos faidhlichean',
    handoff: {
      pickPlatform: 'Tagh ceann-uidhe',
      timedOut: "Chaidh an ùine a-mach a' feitheamh ris a' gheata. A bheil `openamer gateway` a' ruith?",
      success: platform => `Air a thar-chur gu ${platform}. Lean air an seo uair sam bith.`,
      systemNote: platform => `↻ Air a thar-chur gu ${platform} — lean air an seo uair sam bith.`,
      failed: error => `Dh’fhàillig an tar-chur: ${error}`
    },
    audioReadFailed: "Cha b' urrainn fuaim clàraichte a leughadh",
    sessionUnavailable: 'Chan eil seisean ri fhaighinn',
    createSessionFailed: "Cha b' urrainn seisean ùr a chruthachadh",
    promptFailed: "Dh'fhàillig am brosnachadh",
    providerCredentialRequired: "Cuir teisteas solaraiche ris mus cuir thu a' chiad teachdaireachd agad.",
    emptySlashCommand: 'àithne slash falamh',
    desktopCommands: 'Àithnean deasg',
    yoloArmed: "YOLO armaichte airson a' chòmhraidh seo",
    yoloOff: 'YOLO dheth',
    skillCommandsAvailable: count => `Tha ${count} àitheantan sgilean ri fhaighinn.`,
    warningLine: message => `rabhadh: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} airson an t-seisein seo`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Pròifil: ${current}. Cleachd /profile <ainm> no an roghnaichear "Seisean ùr" gus còmhradh a thòiseachadh ann am pròifil eile.`,
    noProfileNamed: (target, available) => `Chan eil pròifil air a bheil "${target}" ann. Ri fhaighinn: ${available}`,
    newChatsProfile: name => `Cleachdaidh cabadaich ùra a’ phròifil ${name}.`,
    branchTitle: n => `Dreachd: Meur #${n}`
  },
  errors: {
    genericFailure: 'Chaidh rudeigin ceàrr',
    boundaryTitle: 'Bhris rudeigin san eadar-aghaidh',
    boundaryDesc:
      'Thachair mearachd ris nach robh dùil san t-sealladh. Tha na còmhraidhean is na roghainnean agad sàbhailte.',
    reloadWindow: 'Ath-luchdaich an uinneag',
    openLogs: 'Fosgail logaichean'
  },
  ui: {
    search: {
      clear: 'Glan an lorg'
    },
    pagination: {
      label: 'duilleagachadh',
      previous: 'Roimh',
      previousAria: 'Rach don duilleag roimhe',
      next: 'Air adhart',
      nextAria: 'Rach don ath dhuilleag'
    },
    sidebar: {
      title: 'Bàr-taobh',
      description: "A' taisbeanadh a' bhàr-taobh mobile.",
      toggle: 'Toglaich am bàr-taobh'
    }
  },
  modelPicker: {
    title: 'Atharraich modail',
    current: 'làithreach:',
    unknown: '(neo-aithnichte)',
    search: 'Criathraich solaraichean is modailean...',
    noModels: 'Cha deach modail a lorg.',
    addProvider: 'Cuir solaraiche ris',
    loadFailed: "Cha b' urrainn modailean a luchdachadh",
    noAuthenticatedProviders: 'Chan eil solaraichean dearbhte ann.',
    proNeedsSubscription: 'Feumaidh modailean Pro ballrachd OpenAmer pàighte.',
    free: 'An-asgaidh',
    freeTier: 'Ìre an-asgaidh',
    priceTitle: 'Prìs inntrigidh / toraidh gach millean tòcan',
    wasPrice: 'bha',
    pro: 'Proifeiseanta'
  },
  modelVisibility: {
    title: 'Modailean',
    search: 'Lorg modailean',
    noAuthenticatedProviders: 'Chan eil solaraichean dearbhte ann.',
    addProvider: 'Cuir solaraiche ris…'
  },
  prompts: {
    gatewayDisconnected: 'Chan eil geata OpenAmer ceangailte',
    sudoSendFailed: "Cha b' urrainn facal-faire sudo a chur",
    secretSendFailed: "Cha b' urrainn dìomhaireachd a chur",
    sudoTitle: 'Facal-faire rianaire',
    sudoDesc:
      'Feumaidh OpenAmer am facal-faire sudo agad gus àithne le cead àrd a ruith. Cha tèid a chur ach chun àidseant ionadail agad.',
    sudoPlaceholder: 'facal-faire sudo',
    secretTitle: 'Dìomhaireachd a dhìth',
    secretDesc: 'Feumaidh OpenAmer teisteas gus leantainn.',
    secretPlaceholder: 'luach dìomhaireachd'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Tha reandaradh bathar-bog an gnìomh — chaidh uidheam-taisbeanaidh cèin a lorg (${reason}). Tha luathachadh GPU à comas gus priobadh a sheachnadh.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Tha OpenAmer Agent deiseil.',
          "Dè a tha sinn a' togail an-diugh?",
          'Tòisich an own.',
          'An workspace agad, aon prompt air falbh.',
          'Deiseil nuair a bhios tu.'
        ],
        bodies: [
          "Faighnich ceist, cuir copy d'earrach, no cuir mi gu repo. Is urrainn dhomh còd a leughadh, innealan a ruith, agus cuideachadh le bhith a' cur am bathar a-mach.",
          'Cuir an obair an sàs anns an fhìor chànan agad. Taghaidh mi na h-innealan ceart, mìnichidh mi mo phlan, agus nì mi sgrùdadh mus tèid ceuman risky a thòiseachadh.',
          'Cuir slighe faidhle, traceback, no beachd rough an seo. Nì mi sgrùdadh, mìnichidh mi na ceumannan atharbaichte, agus cuiridh mi an t-uile rudea gu bhith atharrachail.',
          "Lorg an repo, atharraich faidhlein, ruith tests, fosgail PRs. Innis dhomh an amas agus bidh mi a' handleachadh na pìosan meachanaigeach.",
          "Sgrìobh obair, ceist, no snippet. Tha mi a' cuimhneachadh an t-seisean, a' luaigh mo thobharnan, agus a' stad gus faighneachd nuair a bhios mi neo-dhearbhaichte."
        ]
      },
      catgirl: {
        headlines: [
          "nya~ dè a tha sinn a' hacking air?",
          '*stretches* deiseil airson còd, nya',
          'mrrp! seisean ùr fosgailte',
          'clàrsach suas, sgrìobhan sàbhailte',
          "nyaaa~ OpenAmer a' cur àithreachas"
        ],
        bodies: [
          "cuir copy de faidhle, paw air bug, no thoir dhomh repo. Bidh mi a' pounce air tests a tha a' fàil thriall agus diffs glan a fhàgail, nyan~",
          "cuir an obair an sàs. Nì mi patch, test, agus purr thar an PR agad. Bi faiceil - bidh mi a' nip air imports nach eil air an cleachdadh!",
          "thoir dhomh amas agus bidh mi a' chase e tro an codebase. Leughadh, atharrachadh, ruith - uile le clàrsach a tha a' gluasad.",
          "cuir copy de h-earrach no phlan. Bidh mi a' debug mar a bhios mi a' hunt: gu sàmhach, gu mionaideach, le zoomie thòisichte uaireannan.",
          'abair an fhacal agus leughaidh mi do fhaidhlein, ruithidh mi do tests, agus cuiridh mi sùil air do branch le commit glan.'
        ]
      },
      concise: {
        headlines: ['Deiseil.', "A' feitheamh air inbhe", 'Tòisich.', "A' feitheamh", "Tha an t-uair a th' ann agad"],
        bodies: [
          'Cuir an obair an sàs. Nì mi e.',
          'Cuir copy de chòd, h-earrach, no amas. Freagairtean goirid, atharrachaidhean luath.',
          'Faighnich. Leughaidh mi faidhlein, ruithidh mi tests, cuiridh mi patches a-mach. Gun rudan nach eil feumail.',
          'Lìne aon tha gu leòr. Nì mi e nas mion nuair a tha e cudromach.',
          "Òrdu, ceist, no slighe faidhle. Bidh mi a' handleachadh an zùis."
        ]
      },
      creative: {
        headlines: [
          "Repo falamh, cursor a' feitheamh",
          'Canvas ùr, compiler blàth',
          'Dènaidh sinn rudeigin',
          'Faidhle ùr, cothroman ùra',
          'Tha an muse patched in'
        ],
        bodies: [
          'Dè a thogamaidh sinn? Cuir copy de bheachd, function leth-bhriste, no bruadar. Nì mi sgeach a dhealbhachadh.',
          'Thoir dhomh spìoch - featur, refactor, prototype fiadhaich - agus cuiridh mi e ann an còd as urrainn dhut ruith.',
          'Cuir an rud nach eil ann fhathast an sàs. Tarraingidh mi tests, faidhlein, agus APIs gu draoft a tha ag obair.',
          'Thoir dhomh intension, chan e spec. Is urrainn dhuinn prototype luath, refine nas dèilgidh, agus an saoghal a sgrìobhadh anns na màngain.',
          "Innis dhomh dè a tha thu a' chase. Nì mi remix eisimpleirean, atharraich snippets, agus fàgaidh mi commit glan."
        ]
      },
      helpful: {
        headlines: [
          'Deiseil nuair a bhios tu',
          'Ciamar as urrainn dhomh cuideachadh an-diugh?',
          'Tòisichidh sinn',
          'Innis dhomh dè tha thu feumach air',
          'Halò, OpenAmer an seo'
        ],
        bodies: [
          "Iarr orm repo a dh'obrig, tests a ruith, bug a chàrad, no PR a sgrìobhadh. Guidh mi thu tro na ceumannan.",
          "Cuir comhairle air faile, cuir copy-paste air botail, no describe dè tha thu a' togail. Thèid mi air adhart bho sin.",
          "Feuch: review air mo diff, ruith an test suite, no mìnich an gnìomh this. Faighnich dad mu d' chòd.",
          'Is urrainn dhomh failean a dheasachadh, òrdughan a ruith, an lìonra a lorg, agus thu a stiùireadh tro bhugan doirbh. Describe dìreach an obair.',
          'Roinn slighe repo no ceist gus tòiseachadh. Bidh na freagairtean soilleir agus na ceanglaichean air an failean a chuir mi ri chèile.'
        ]
      },
      hype: {
        headlines: [
          'TÒISICHINN! DEÀRNAN RI SHIP!',
          'OPENAMER AIR-LÌON. LFG.',
          "Se션 ùr, W's gun crìoch",
          'FOCHAIR GU LEOR',
          'Deiseil. Cho deiseil. Ro dheiseil.'
        ],
        bodies: [
          'Cuir an bug sin, an repo sin, an beachd fiadhaich sin an seo - TAIGHEANAM. Diffs glana. Tests uaine. A-NIS.',
          "Cuir an obair an seo agus faighnich dhomh còsgaidh. Failean leughte, tests ruichte, PRs fosgailte - cha bi sinn a' call an-diugh, charaid.",
          "Tòisich air an bug as doirbh a th' agad. Leughaidh mi, patchaidh mi, testaidheadh mi, agus commitaidh mi mar gum biodh mo bheatha an casualties. TÒISICHINN.",
          "Describe an obair. Bidh mi a' ruith tro fhailean, a' briseadh tests a tha a' fàil thrioblaid, agus commit a leagail a tha SGOUR. Go go go.",
          "Typo beag no refactor mòr - chan eil e mattering. Bidh mi a' ship còd glan an-diugh. Ainmeaich an obair agus leigh sinn."
        ]
      },
      kawaii: {
        headlines: [
          'halòòò! deiseil airson cuideachadh! (^_^)',
          'tha openamer-chan an seo! <3',
          'leigh sinn còd còmhla!! :3',
          "a' feitheamh air do mhiann~",
          'deiseil agus toilichte! (>.<)'
        ],
        bodies: [
          'cuir bug no slighe failean an seo agus caidhleaichidh mi e gu mionaideach. tests, diffs, PRs - uile le cùram sònraichte! *sparkle*',
          "innis dhomh dè tha thu a' dèanamh! tha mi ag gaol air refactors, cuideachaidhean beaga, agus repos mòra eagrach (>w<)",
          'cuir botail, amas, no folder gu lèir an seo. cuiridh mi e gu glan le mòran gaol agus teachdaireachd commit glan!',
          'aon obair aig an aon àm, dèante gu neata! is urrainn dhomh tests a ruith, failean a patchadh, agus do repo a dhèanamh cozy a-rithist <3',
          'abair halò no cuir stack trace an seo! cha bhith obair ro bheag, cha bhith repo ro thangailete. gluasaidheadh iad còmhla!'
        ]
      },
      noir: {
        headlines: [
          'Repo eile, oidhche urainn eile',
          "Tha an cursor a' blinh. Tha mi cuideachd.",
          'OpenAmer. Sgrùdair còda.',
          'Oidhche chiùin, prompt fosgailte',
          'Cha bhith cás ro bheag'
        ],
        bodies: [
          'Innis dhomh dè tha briste. Leughaidh mi na failean, lorgaidh mi clò-meòran, agus leaghaidh mi diff air an desga ro mhadainn.',
          'Tha bug agad. Tha foighidinn agus terminal agam. Ainmeaich an cás agus obrachaidh mi e gus an bruidhinn e.',
          'Cuir an stack trace, an failean amhadanach, an alibi an seo. Leughaidh mi eadar na loidhnichean agus tillidh mi leis an fhìrinn.',
          "Tha gach bug a' fàgail slighe. Thoir dhomh an repo agus clò-mhòr - leuchaidh mi e, patchaidh mi e, agus dùisgaidh mi an failean.",
          'Typo, segfault, architecture rotten gu lèir - thoir na iuchairean dhomh. Tigidh mi air ais le tests glana.'
        ]
      },
      philosopher: {
        headlines: [
          "Còdachadh c's ceisteadh. Faighnich.",
          "Cursor a' blinh, inntinn fosgailte",
          'Tòisich le ceist aonar',
          'Smaoinich air an còd, an uairsin bruidhinn',
          'Chan eil repo nach air sgrùdadh luath gu bhith ruichte'
        ],
        bodies: [
          'Dè tha an duilgheadas romhad? Describe e, agus sgrùdaidh sinn a chraiceann, a chùis, agus a thuasailt.',
          'Tha gach bug na cheist fo chòis. Roinn a leithid; leughaidh mi, smaoinichidh mi, agus thigim air ais le freagairt - agus patch.',
          'Dè tha thu airson togail, no a thuigsinn? Smaoinichidh mi bho phrìomh phrìncipan, lùghdaidh mi, agus dearbhaichidh mi le tests.',
          'Describe an crìoch a tha thu ag iarraidh. Lorgaidh mi e tro fhailean, tests, agus docs, agus cuiridh mi raporad air na lorgaidh mi.',
          'Roinn slighe, puzzle, no prìncip. Leuchaidh mi an loighic, moladh atharrachadh, agus dìreachaichidh mi gach deasachadh.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Deiseil airson seòladh tron repo',
          'OpenAmer aig an stiùir, arrr',
          "Dè am bi an obair, cap'n?",
          'Ancrean suas, claidheamh-clidhe deiseil',
          "Yo ho! A' feitheamh air òrdughan"
        ],
        bodies: [
          'Ainmeaich do chreach - bug, feature, test mallachdach - agus lorgaidh mi e, a charaid. Diffs airson spògail.',
          'Cuir comhairle air na clàran (an còd) agus patchaidh mi an hull, sgaoilaidh mi na cannons (tests), agus tòisichidh mi PR glan.',
          'Cuir botail no plana an seo, a chuileag. Naigidheadh mi tron stack trace agus tigidh mi air ais le tasgaidh: tests uaine.',
          "Innis dhomh càite a tha X a' cur comharra. Leughaidh mi, deasachadh, agus commitaidh mi le dìsgiplin crù, arrr.",
          'Casta bug, slighe repo, no beachd fiadhaich dhomh. Spògaidh mi na docs agus tillidh mi le còd ag obair.'
        ]
      },
      shakespeare: {
        headlines: [
          'Mas e do thoil e, dè an obair a thig thu leis?',
          'Èist! Tha OpenAmer deiseil',
          "Dè naidheachd on a' phasgan agad?",
          "Tha an stad air a shuidheachadh, tha an cursor a' brisgadh",
          "Cuir fios, agus bidh mi a' dèanamh"
        ],
        bodies: [
          "Cuir a-steach do bhròg, do fhaidhle, do dheuchainn a tha a' cur crìoch, agus bidh mi a' leigeil a' dèanamh le làn-dhùrachd agus diff a-mhàin.",
          "Ainm a' chòd a tha a' cur fàs ort. Bidh mi a' leughadh, a' atharrachadh, agus a' toirt seachad patch a tha a' brath air a' bhonadh.",
          "Seall do stac trace no do mhair. Bidh mi a' traversadh faidhlichean, a' ruith deuchainnean, agus a' aithris ann an teacsa fìor shìmpl.",
          'Mìnich do amas, a thighearna no a thighearnaich. Thèid do bhranchaichean a ghoirid, agus do bhròg a thoirt air falbh bhon rìoghachd.',
          "Tha aon loidhne de dh'iomchaidh a' suffaich. Tha mi a' leughadh, a' deasachadh, a' coimhead - agus tha mi a' leigeil do eachdraidh gun crìoch."
        ]
      },
      surfer: {
        headlines: [
          'Halò a charaid, dè an obair?',
          'Tha na tonnan glan, deiseil airson còdachadh',
          "A' cumail sùil air an prompt",
          'Tha mi toilichte a bhith a’ cuideachadh, bràthair',
          'Tha an tide air, a’ bhlaingeadh a’ chursair'
        ],
        bodies: [
          'Cuir faidhle, bug, trace stac gnàraidh – mi a’ dol seachad. Diffan glan, deuchainnean glèidhe, gun bhàtaidhean.',
          'Cuir a-steach slighe repo no bug a tha a’ toirt seachad. Paddaladh a-steach, rèiteach, paddaladh a-mach. Fàgail.',
          'Innis dhomh an t-sgèile: feartan, atharraich, hotfix. Ruith mi deuchainnean, seòladh patch, cumail e sìmplidh, bràthair.',
          'Bug mòr? Typo beag? Ath-sgrìobhadh uile? Cuir a-steach. Tha mi a’ toirt aire don còd; tha thu a’ coimhead le commits rad.',
          'Ainmich an tasg agus tha sinn a’ tòiseachadh. Leugh mi, deasaich, deuchainn, leigidh mi commit nas sgiobalta na patrol a’ ghrian.'
        ]
      },
      teacher: {
        headlines: [
          'Tha a’ chlasa ann.',
          'Dè a thèid a fhiosrachadh an-diugh?',
          'Deònach a bhith a’ toirt seachad.',
          'Cuir dhomh ceist',
          'Tòisichidh sinn le na bun-bun'
        ],
        bodies: [
          'Faighnich mu fhaidhle, bun-bheachd no mearachd sam bith. Mìnichidh mi an adhbhar, chan e dìreach an ceartachadh, agus seallaidh mi eisimpleir obrach.',
          'Cuir a-steach còd ri lèirmheas, buga ri rèiteachadh, no bun-bheachd ri mhìneachadh. Stiùiridh mi thu ceum air cheum.',
          'Roinn an duilgheadas. Brisidh mi na phìosan e, mìnichidh mi gach pìos, agus fàgaidh mi thu comasach air an ath fhear fhuasgladh leat fhèin.',
          "Leughaidh sinn an còd còmhla, lorgaidh sinn a' bhun-adhbhar, agus togaidh sinn modail inntinn as urrainn dhut ath-chleachdadh an ath thuras.",
          'Ainmich an cuspair no cuir a-steach an earrann. Dèan dùil ri mìneachaidhean, diagraman ann an rosg, agus brosnachaidhean eacarsaich.'
        ]
      },
      technical: {
        headlines: [
          "Slige air a chur suas. A' feitheamh ri cur a-steach.",
          'Lùb àidseant dìomhain',
          'Deiseil airson a chur air adhart',
          'Stdin fosgailte',
          'Innealan air an tòiseachadh'
        ],
        bodies: [
          'Thoir slighe repo, deuchainn fhàill, no lorg stac. Innealan: fs, git, exec, search, patch, http.',
          "Cuir brosnachadh gus gairmean innealan a bhrosnachadh. A' toirt taic do dheasachaidhean ioma-fhaidhle, ruith dheuchainnean, obair git, agus fàil bhon lìon.",
          "Cuir an obair a-steach. Nì mi plana, cuir gairm air innealan, agus dearbhaich an toradh. Bidh logs a' sruthadh; bidh diffs air an tilleadh mus tèid iad a chur an sàs.",
          'Ghabhaidh cànan nàdarra no òrdughan structaraichte. Sruth cumhainn: leugh -> plana -> patch -> testa -> rapòrt.',
          'siostam faidhle, terminal, git, bràughsaire, search. Cuir an atharrachadh an sàs; thilleas mi diffs agus toradh testa.'
        ]
      },
      uwu: {
        headlines: [
          'uwu deiseil airson cuideachadh!',
          "tha openamer-san a' èist",
          '*fuaimnean claidheamh-bhòrd beag*',
          'leig dhuinn rudan a chàradh còmhla!',
          "a' feitheamh air an òrdugh agad!"
        ],
        bodies: [
          'cuir faidhle bugach no amas an seo~ leughaidh mi, nì patch, agus testa, uile le lorgan beaga air an diff owo',
          "innis dhomh an obair, ge bheur cho beag 's a tha i~ tha mi a' gealladh commits glana agus refactors socrasach, nyuu~",
          'cuir an teachdaireachd earraidh agad an seo! lorgaidh mi an cuilpach, caoraidh mi e, agus fhàgaidh mi suite testa sona an dèidhm owo',
          'thoir dhomh cuairt repo no buggo agus nì mi aire air e uwu. cruaidh ri còd dona, kindness dhut~',
          "faodaidh mi tests a ruith, faidhlean a dheasachadh, agus PRs 'bi-gu-leas' a dh'fhosgladh. dìreach abair an facal, charaid uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Dè a tha sinn a' gluasad an-diugh?",
        'Dè tha air an inntinn agad?',
        'Dè bu chòir do OpenAmer coimhead air?',
        'Càite bu chòir dhuinn tòiseachadh?',
        'Dè tha feumach air aire?'
      ],
      bodies: [
        'Cuir bug, branch, plana, no beachd rough an seo. Sgrùdaich mi an repo agus tionndaidh e na cheum concrete.',
        'Thoir an còd, an ceist, no an parta stuck an seo. Leughaidh mi an còmharra mus dèan mi atharrachaidhean.',
        "Cuir an obair, an cuairt a tha a' fàil fallas, no plana leth-chrìochte an seo. Cuidichidh mi gus e a thionndadh gu gnìomh.",
        'Thoir an duilgheadas, an amas, no an faidhle. Sgrùdaich mi an toiseach agus cùm an ath cheum concrete.',
        "Cuir an co-thatas a th' agad an seo. Cuidichidh mi gus e a sgrùdadh ann an plana no caoraidh."
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod a tha air a chur air. Dè a bu chòir dhuinn obrachadh?',
        'Dè tha feumach gum faic ${label} OpenAmer?',
        '${label} mod a tha deiseil.',
        'Dè bu chòir do ${label} OpenAmer a ghluasad?',
        'Càite bu chòir dhuinn tòiseachadh?'
      ],
      bodies: [
        'Cuir an obair, an faidhle, no beachd rough an seo. Cleachdaidh mi an guth a chuir thu an sàs agus cùm an obair stèidhichte anns an repo seo.',
        'Thoir an co-thatas no an parta stuck an seo. Adaptaidh mi ris an pearsanailachd a chuir thu an sàs.',
        'Cuir an duilgheadas, an faidhle, no an beachd an seo. Leisgeaidh mi an pearsanailachd a chuir thu an sàs.',
        'Cuir an obair an seo. Cumaidh mi an obair stèidhichte anns an repo.',
        'Thoir dhomh an co-thatas agus freagradh mi ann an mòd ${label}.'
      ]
    }
  },
  menu: {
    file: 'Faidhle',
    view: 'Seall',
    agent: 'Àidseant',
    help: 'Cobhair',
    newSession: 'Seisean ùr',
    settings: 'Roghainnean',
    sidebar: 'Bàr-taobh',
    fileBrowser: 'Brabhsair faidhle',
    layoutEditor: "Deasaiche a' chruth",
    skills: 'Sgilean',
    cron: 'Obraichean clàraichte',
    profiles: 'Pròifilean',
    agents: 'Àidseantan',
    artifacts: 'Artafactan',
    keybinds: 'Ath-ghoiridean meur-chlàir',
    about: 'Mu OpenAmer',
    search: 'Lorg',
    language: 'Cànan',
    theme: 'Cuspair',
    themeLight: 'Soilleir',
    themeDark: 'Dorcha',
    themeSystem: 'Siostam'
  }
})
