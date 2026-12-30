import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/ga'

// ga — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ga = defineLocale({
  common: {
    apply: 'Cuir i bhfeidhm',
    back: 'Ar ais',
    save: 'Sábháil',
    saving: 'Á shábháil…',
    cancel: 'Cealaigh',
    change: 'Athraigh',
    choose: 'Roghnaigh',
    clear: 'Glan',
    close: 'Dún',
    collapse: 'Laghdaigh',
    confirm: 'Deimhnigh',
    connect: 'Ceangail',
    connecting: 'Á cheangal',
    continue: 'Lean ar aghaidh',
    copied: 'Cóipeáladh',
    copy: 'Cóipeáil',
    copyFailed: 'Theip ar an gcóipeáil',
    delete: 'Scrios',
    docs: 'Doiciméadú',
    done: 'Déanta',
    error: 'Earráid',
    expand: 'Leathnaigh',
    failed: 'Theip air',
    formatJson: 'Formáidigh JSON',
    free: 'Saor',
    loading: 'Á lódáil…',
    notSet: 'Níor socraíodh',
    refresh: 'Athnuaigh',
    remove: 'Bain',
    replace: 'Cuir in ionad',
    retry: 'Bain triail eile as',
    run: 'Rith',
    send: 'Seol',
    set: 'Socraigh',
    skip: 'Ná bac leis',
    update: 'Nuashonraigh',
    tryHint: term => `Bain triail as “${term}”`,
    on: 'Ar',
    off: 'As'
  },
  fileMenu: {
    revealFinder: 'Taispeáin in Finder',
    revealExplorer: 'Taispeáin in File Explorer',
    revealFileManager: 'Oscail an fillteán ina bhfuil sé',
    revealInSidebar: 'Taispeáin i gcrann na gcomhad',
    copyPath: 'Cóipeáil conair',
    copyRelativePath: 'Cóipeáil conair choibhneasta',
    rename: 'Athainmnigh…',
    delete: 'Scrios',
    renameTitle: 'Athainmnigh',
    renameLabel: 'Ainm nua',
    deleteTitle: name => `Scrios ${name}?`,
    deleteBody: 'Beidh sé bogtha go dtí an Bosca Bruscar — is féidir é a chur ar ais as sin.',
    pathCopied: 'Cóipeáladh an conair'
  },
  boot: {
    ready: 'Tá OpenAmer Desktop réidh',
    desktopBootFailedWithMessage: message => `Theip ar thosú na deisce: ${message}`,
    steps: {
      connectingGateway: 'Ag ceangal le geata na deisce',
      loadingSettings: 'Socruithe OpenAmer á lódáil',
      loadingSessions: 'Seisiúin le déanaí á lódáil',
      startingDesktopConnection: 'Ag tosú nasc na deisce',
      startingOpenAmerDesktop: 'Ag tosú OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Críoch a bhain leis an bpróiseas cúlbhunaithe OpenAmer.',
      backgroundExitedDuringStartup: 'Críoch a bhain leis an bpróiseas cúlbhunaithe OpenAmer le linn tosaithe.',
      backendStopped: 'Stop an cúlbhunach',
      desktopBootFailed: 'Theip ar thosú na deisce',
      gatewayConnectionLost: 'Cailleadh an nasc leis an ngeata',
      gatewaySignInRequired: 'Teastaíonn síniú isteach sa gheata',
      ipcBridgeUnavailable: 'Níl droichead IPC na deisce ar fáil.'
    },
    failure: {
      title: 'Níorbh fhéidir OpenAmer a thosú',
      description:
        'Níor thosaigh an geata cúlbhunaithe. Bain triail as ceann de na céimeanna athshlánúcháin thíos. Ní scriosann aon rud anseo do chomhráite ná do chuid socruithe.',
      remoteTitle: 'Teastaíonn síniú isteach sa gheata cianda',
      remoteDescription:
        'Chuaigh do sheisiún an gheata cianda in éag. Signáil isteach arís chun athcheangal. Ní scriosann aon rud anseo do chomhráite ná do chuid socruithe.',
      retry: 'Bain triail eile as',
      repairInstall: 'Deisiúigh an t-instealladh',
      useLocalGateway: 'Bain úsáid as geata logánta',
      gatewaySettings: 'Socruithe geata',
      back: 'Ar ais',
      openLogs: 'Oscail logs',
      repairHint: "Ritheann an deisiú an suiteálaí arís agus d'fhéadfadh roinnt nóiméad a thógáil ar mheaisín nua.",
      remoteSignInHint: signInLabel =>
        `Signálann sé amach as an seisiún brabhsálaí cianda sábháilte, agus osclaíonn ${signInLabel} ina dhiaidh sin. Bain úsáid as "Bain úsáid as geata logánta" chun filleadh ar an cúlbhunach comhtháite.`,
      signOutAndSignIn: 'Signáil amach agus isteach',
      remoteFailureHint: 'Seiceáil an URL agus an síniú isteach i socruithe na geata, nó athraigh go geata logánta.',
      hideRecentLogs: 'Folaigh logs le déanaí',
      showRecentLogs: 'Taispeáin logs le déanaí',
      signedInTitle: 'Sínithe isteach',
      signedInMessage: 'Á athcheangal leis an ngeata cianda…',
      signInIncompleteTitle: 'Síniú isteach neamhiomlán',
      signInIncompleteMessage: 'Dúnadh an fhuinneog síniú isteach sula críochnaíodh an fíordheimhniú.',
      signInFailed: 'Theip ar an síniú isteach',
      signInToRemoteGateway: 'Sínigh isteach sa gheata cianda',
      signInWithProvider: provider => `Sínigh isteach le ${provider}`,
      identityProvider: 'do sholáthraí aitheantais'
    }
  },
  notifications: {
    region: 'Fógraí',
    hide: 'Folaigh',
    show: 'Taispeáin',
    more: count => `${count} tuilleadh ${count === 1 ? 'fógra' : 'fógraí'}`,
    clearAll: 'Glan gach rud',
    dismiss: 'Diúltaigh don fhógairt',
    details: 'Sonraí',
    copyDetail: 'Cóipeáil mionsonraí',
    copyDetailFailed: 'Níorbh fhéidir mionsonraí an fhógra a chóipeáil',
    backendOutOfDateTitle: 'Tá an cúlbhunach as dáta',
    backendOutOfDateMessage:
      "Tá do cúlbhunach OpenAmer níos sine ná an leagan deisce seo agus b'fhéidir nach oibreoidh sé i gceart. Nuashonraigh chun iad a ailíniú.",
    installMethodUnsupportedTitle: 'Modh suiteála gan tacaíocht',
    updateOpenAmer: 'Nuashonraigh OpenAmer',
    updateReadyTitle: 'Nuashonrú réidh',
    updateReadyMessage: count => `${count} athrú nua ${count === 1 ? 'athrú' : 'athruithe'} ar fáil.`,
    seeWhatsNew: 'Féach cad atá nua',
    errors: {
      elevenLabsNeedsKey: 'Teastaíonn ELEVENLABS_API_KEY ó ElevenLabs STT.',
      elevenLabsRejectedKey: 'Dhiúltaigh ElevenLabs an eochair API (401).',
      gatewayAuthFailed: 'Theip ar fhíordheimhniú an gheata — seiceáil do API_SERVER_KEY.',
      methodNotAllowed:
        'Dhiúltaigh cúlbhunach na deisce an t-iarratas sin (405 Method Not Allowed). Bain triail as OpenAmer Desktop a atosú.',
      microphonePermission: 'Diúltaíodh cead an mhicreafóin.',
      openaiRejectedApiKey: 'Dhiúltaigh OpenAI an eochair API.',
      openaiRejectedApiKeyWithStatus: status => `Dhiúltaigh OpenAI an eochair API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'Teastaíonn VOICE_TOOLS_OPENAI_KEY nó OPENAI_API_KEY ó OpenAI TTS.'
    },
    voice: {
      configureSpeechToText: 'Cumraigh caint go téacs chun an modh gutha a úsáid.',
      couldNotStartSession: 'Níorbh fhéidir an seisiún gutha a thosú',
      microphoneAccessDenied: 'Diúltaíodh rochtain ar an micreafón.',
      microphoneConstraintsUnsupported: 'Ní thacaíonn an gléas seo le srianta micreafóin.',
      microphoneFailed: 'Theip ar an micreafón',
      microphoneInUse: 'Tá an micreafón in úsáid cheana féin ag feidhmchlár eile.',
      microphonePermissionDenied: 'Diúltaíodh cead an mhicreafóin.',
      microphoneStartFailed: 'Níorbh fhéidir tosú ar thaifeadadh an mhicreafóin.',
      microphoneUnsupported: 'Ní thacaíonn an timpeallacht seo le taifeadadh micreafóin.',
      noMicrophone: 'Níor aimsíodh micreafón.',
      noSpeechDetected: 'Níor braith aon chaint',
      playbackFailed: 'Theip ar athsheinm gutha',
      recordingFailed: 'Theip ar thaifeadadh gutha',
      transcriptionFailed: 'Theip ar aistriú gutha',
      transcriptionUnavailable: 'Níl aistriú gutha ar fáil fós.',
      tryRecordingAgain: 'Bain triail as taifeadadh arís.',
      unavailable: 'Níl an ghuth ar fáil'
    },
    native: {
      approvalTitle: 'Teastaíonn ceadúnas',
      approveAction: 'Ceadúigh',
      rejectAction: 'Diúltaigh',
      inputTitle: 'Teastaíonn ionchur',
      inputBody: 'Tá OpenAmer ag fanacht le do fhreagra.',
      turnDoneTitle: 'Chríochnaigh OpenAmer',
      turnDoneBody: 'Tá an freagra réidh.',
      turnErrorTitle: 'Theip ar an timthriall',
      backgroundDoneTitle: 'Críochnaíodh an tasc cúlbhunaithe',
      backgroundFailedTitle: 'Theip ar an tasc cúlbhunaithe',
      creditsTitle: 'Credíonta'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Tá rindreáil bhogearraí gníomhach — braitheadh taispeáint chianda (${reason}). Tá luasghéarú GPU díchumasaithe chun splancadh a chosc.`
  },
  billingBlock: {
    titleOpenamer: 'Credíonta OpenAmer caillte',
    titleProvider: provider => `Credíonta caillte — ${provider}`,
    fallbackMessage: 'Níl aon credíontas fágtha ar do chuntas. Cuir credíontas leis chun leanúint ar aghaidh.',
    openBilling: 'Oscail billiúint',
    addCredits: 'Cuir credíonta leis',
    dismiss: 'Diúltaigh'
  },
  titlebar: {
    hideSidebar: 'Folaigh an barra taobh',
    showSidebar: 'Taispeáin an barra taobh',
    search: 'Cuardaigh',
    searchTitle: 'Cuardaigh seisiúin, radharcanna agus gníomhartha',
    swapSidebarSides: 'Athraigh taobh an bharr thaobh',
    swapSidebarSidesTitle: 'Malartaigh taobhanna na seisiún agus an bhrabhsálaí comhad',
    hideRightSidebar: 'Folaigh an barra taobh deas',
    showRightSidebar: 'Taispeáin an barra taobh deas',
    muteHaptics: 'Balbhaigh an haptics',
    unmuteHaptics: 'Cuir an haptics ar siúl',
    openSettings: 'Oscail socruithe',
    openStarmap: 'Oscail an ghraf cuimhne',
    openKeybinds: 'Aisceanna méarchláir',
    layoutEditor: 'Eagarthóir leagan amach',
    layoutEditorTitle: 'Eagarthóir leagan amach — cliceáil ⌘ athshocraíonn an leagan amach',
    minimize: 'Íoslaigh',
    maximize: 'Uasmhéadaigh',
    closeWindow: 'Dún'
  },
  keybinds: {
    title: 'Aicearraí méarchláir',
    subtitle: open => `Cliceáil aicearra chun é a athcheangal · Osclaíonn ${open} an painéal seo arís.`,
    search: 'Cuardaigh aicearraí…',
    rebind: 'Athcheangail',
    reset: 'Athshocraigh go réamhshocrú',
    resetAll: 'Athshocraigh gach rud',
    pressKey: 'Brúigh eochair…',
    set: 'socraithe',
    conflictWith: label => `Ceangailte le “${label}” freisin`,
    categories: {
      composer: 'Cumadóir',
      profiles: 'Próifílí',
      session: 'Seisiún',
      navigation: 'Nascleanúint',
      view: 'Amharc'
    },
    actions: {
      'keybinds.openPanel': 'Oscail aicearraí méarchláir',
      'nav.commandPalette': 'Oscail pailéad orduithe',
      'nav.commandCenter': 'Oscail ionad orduithe',
      'nav.settings': 'Oscail socruithe',
      'nav.profiles': 'Oscail próifílí',
      'nav.skills': 'Oscail scileanna',
      'nav.messaging': 'Oscail teachtaireachtaí',
      'nav.artifacts': 'Oscail artifíictí',
      'nav.cron': 'Oscail póilíní sceidealaithe',
      'nav.agents': 'Oscail gníomhaire',
      'session.new': 'Seisiún nua',
      'session.newTab': 'Tab seisiúin nua',
      'session.newWindow': 'Fuinneog nua',
      'session.next': 'An chéad seisiún eile',
      'session.prev': 'An seisiún roimhe seo',
      'session.slot.1': 'Athraigh go seisiún leisiúla 1',
      'session.slot.2': 'Athraigh go seisiún leisiúla 2',
      'session.slot.3': 'Athraigh go seisiún leisiúla 3',
      'session.slot.4': 'Athraigh go seisiún leisiúla 4',
      'session.slot.5': 'Athraigh go seisiún leisiúla 5',
      'session.slot.6': 'Athraigh go seisiún leisiúla 6',
      'session.slot.7': 'Athraigh go seisiún leisiúla 7',
      'session.slot.8': 'Athraigh go seisiún leisiúla 8',
      'session.slot.9': 'Athraigh go seisiún leisiúla 9',
      'session.focusSearch': 'Cuardaigh seisiúin',
      'session.togglePin': 'Pin / dípin seisiún reatha',
      'workspace.newWorktree': 'Crann-obair nua',
      'composer.focus': 'Dírigh ar chomhdhéanaithe',
      'composer.modelPicker': 'Oscail rogha samhail',
      'composer.voice': 'Tosaigh / stop comhrá glaoise',
      'view.toggleSidebar': 'Athraigh sidebar seisiúin',
      'view.toggleRightSidebar': 'Athraigh browseáil comhad',
      'view.toggleReview': 'Athraigh painéal athbhreithnithe',
      'view.showFiles': 'Taispeáin samhlaí comhad',
      'view.showTerminal': 'Athraitear teermhanal',
      'view.newTerminal': 'Teermhanal nua',
      'view.nextTerminal': 'An chéad teermhanal eile',
      'view.prevTerminal': 'An teermhanal roimhe seo',
      'view.closeTerminal': 'Dún teermhanal',
      'view.terminalSelection': 'Seol rogha teermhanail chuig an gcomaire',
      'view.closeTab': 'Dún tab',
      'view.reopenTab': 'Athoscail tab dúnta',
      'view.flipPanes': 'Athraigh taobh na sídeabar',
      'appearance.toggleMode': 'Athraigh solas / dorchadas',
      'profile.default': 'Athraigh go próifíl bunriamh',
      'profile.switch.1': 'Athraigh go próifíl 1',
      'profile.switch.2': 'Athraigh go próifíl 2',
      'profile.switch.3': 'Athraigh go próifíl 3',
      'profile.switch.4': 'Athraigh go próifíl 4',
      'profile.switch.5': 'Athraigh go próifíl 5',
      'profile.switch.6': 'Athraigh go próifíl 6',
      'profile.switch.7': 'Athraigh go próifíl 7',
      'profile.switch.8': 'Athraigh go próifíl 8',
      'profile.switch.9': 'Athraigh go próifíl 9',
      'profile.switch.10': 'Athraigh go próifíl 10',
      'profile.switch.11': 'Athraigh go próifíl 11',
      'profile.switch.12': 'Athraigh go próifíl 12',
      'profile.switch.13': 'Athraigh go próifíl 13',
      'profile.switch.14': 'Athraigh go próifíl 14',
      'profile.switch.15': 'Athraigh go próifíl 15',
      'profile.switch.16': 'Athraigh go próifíl 16',
      'profile.switch.17': 'Athraigh go próifíl 17',
      'profile.switch.18': 'Athraigh go próifíl 18',
      'profile.next': 'An chéad phróifíl eile',
      'profile.prev': 'An phróifíl roimhe seo',
      'profile.toggleAll': 'Scoránaigh amharc na bpróifílí uile',
      'profile.create': 'Cruthaigh próifíl',
      'composer.send': 'Seol teachtaireacht',
      'composer.newline': 'Ionsáigh líne nua',
      'composer.steer': 'Stiúir an cas atá ag rith',
      'composer.queue': 'Cuir teachtaireacht sa scuaine',
      'composer.sendQueued': 'Seol an chéad chas eile ón scuaine',
      'composer.mention': 'Tagair do chomhaid, fillteáin, URLs',
      'composer.slash': 'Pailéad orduithe slais',
      'composer.help': 'Cabhair thapa',
      'composer.history': 'Rothlaigh preabfhuinneog / stair',
      'composer.cancel': 'Dún preabfhuinneog · cealaigh an rith'
    }
  },
  language: {
    label: 'Teanga',
    description: 'Roghnaigh teanga an chomhéadain deisce.',
    saving: 'Á shábháil na teanga…',
    saveError: 'Theip ar nuashonrú na teanga',
    switchTo: 'Athraigh teanga',
    searchPlaceholder: 'Cuardaigh teangacha…',
    noResults: 'Níor aimsíodh teangacha'
  },
  settings: {
    closeSettings: 'Dún socruithe',
    exportConfig: 'Easpórtáil cumraíocht',
    importConfig: 'Iompórtáil cumraíocht',
    resetToDefaults: 'Athshocraigh go réamhshocruithe',
    resetConfirm: 'Athshocraigh na socruithe go léir go dtí réamhshocruithe OpenAmer?',
    exportFailed: 'Theip ar an easpórtáil',
    resetFailed: 'Theip ar an athshocrú',
    nav: {
      providers: 'Soláthraithe',
      providerAccounts: 'Cuntais',
      providerApiKeys: 'Eochracha API',
      providerCustomEndpoints: 'Críochphointí saincheaptha',
      gateway: 'Geata',
      apiKeys: 'Uirlisí agus eochracha',
      keybinds: 'Aisceanna méarchláir',
      keysTools: 'Uirlisí',
      keysSettings: 'Socruithe',
      mcp: 'MCP',
      archivedChats: 'Comhráite cartlainnithe',
      about: 'Maidir leis',
      billing: 'Billiúint',
      notifications: 'Fógraí',
      plugins: 'Breiseáin',
      groups: {
        chat: 'Comhrá & freagraí',
        connect: 'Rochtain & eochracha',
        behavior: 'Iompar',
        surface: 'Comhéadan',
        system: 'Córas'
      },
      appearanceViews: {
        display: 'Taispeáint',
        language: 'Teanga',
        pet: 'Compánach',
        theme: 'Téama'
      },
      modelViews: {
        main: 'Príomh-mhúnla',
        fallback: 'Múnlaí cúltaca',
        auxiliary: 'Múnlaí cúnta',
        subagents: 'Fo-ghníomhairí',
        moa: 'Meascán Gníomhairí'
      }
    },
    plugins: {
      title: 'Breiseáin deisce',
      blurb:
        'Breiseáin UI atá luchtaithe san aip seo — cuachta leis an tógáil, nó scaoilte isteach sa fillteán desktop-plugins (lena n-áirítear iad siúd a scríobhann OpenAmer). Má dhíchumasaítear breiseán, díluchtaítear é go beo agus maireann sé tar éis atosaithe.',
      count: n => `${n} suiteáilte`,
      openFolder: 'Oscail fillteán na mbreiseán',
      rescan: 'Athscanáil',
      reveal: 'Taispeáin i mbainisteoir comhad',
      enable: 'Cumasaigh',
      disable: 'Díchumasaigh',
      failed: 'teipthe',
      empty: 'Níl aon bhreiseáin deisce suiteáilte fós.',
      kinds: {
        bundled: 'cuimsithe',
        disk: 'ar diosca',
        runtime: 'am rite'
      },
      manage: 'Bain cobhroimní gníomhaire ag báille'
    },
    notifications: {
      title: 'Fógraí',
      intro:
        'Fógraí deisce dúchasacha, ar leithligh ó thóstanna san aip. Tá siad seo áitiúil don ghléas — coinníonn gach ríomhaire a shocruithe féin.',
      enableAll: 'Cumasaigh fógraí',
      enableAllDesc: 'Príomhlas. Múch é seo chun gach fógra thíos a chiúnú.',
      focusedHint: 'Ní spreagtar folaird chríochnaithe ach amháin nuair a bhíonn OpenAmer sa chúlra.',
      kinds: {
        approval: {
          label: 'Ceadú de dhíth',
          description: 'Tá ordú ag fanacht leat lena cheadú nó lena dhiúltú.'
        },
        input: {
          label: 'Ionchur de dhíth',
          description: 'Chuir OpenAmer ceist ort nó tá pasfhocal nó rún de dhíth air.'
        },
        turnDone: {
          label: 'Freagra réidh',
          description: 'Chríochnaigh babhta agus OpenAmer sa chúlra.'
        },
        turnError: {
          label: 'Theip ar bhabhta',
          description: 'Chríochnaigh babhta le hearráid.'
        },
        backgroundDone: {
          label: 'Tasc cúlra críochnaithe',
          description: 'Críochnaíodh ordú teirminéil a bhí sa chúlra.'
        },
        credits: {
          label: 'Folaird creidmheasa',
          description: 'Tá rochtain ar chreidmheas curtha ar sos nó athchóirithe.'
        }
      },
      test: 'Seol fógra tástála',
      testTitle: 'OpenAmer',
      testBody: 'Tá na fógraí ag obair.',
      testSent: 'Tástáil seolta. Mura bhfeictear aon rud, seiceáil ceadanna fógraí do OS agus Fócas/Ná Cuir Isteach.',
      testUnsupported: 'Ní thacaíonn an córas seo le fógraí dúchasacha.',
      completionSoundTitle: 'Fuaim críochnaithe',
      completionSoundDesc:
        'Seintear é nuair a chríochnaíonn seal gníomhaire. Roghnaigh réamhshocrú agus déan réamhamharc air anseo.',
      completionSoundPreview: 'Réamhamharc'
    },
    sections: {
      model: 'Samhail',
      chat: 'Comhrá',
      appearance: 'Dealramh',
      workspace: 'Spás oibre',
      safety: 'Sábháilteacht',
      memory: 'Cuimhne agus comhthéacs',
      voice: 'Guth',
      advanced: 'Casta'
    },
    searchPlaceholder: {
      about: 'Maidir le OpenAmer Desktop',
      config: 'Cuardaigh socruithe...',
      gateway: 'Ceangal geata...',
      keys: 'Cuardaigh eochracha API...',
      mcp: 'Cuardaigh freastalaithe MCP...',
      sessions: 'Cuardaigh seisiúin chartlainnithe...'
    },
    modeOptions: {
      light: {
        label: 'Solas',
        description: 'Dromchla geala'
      },
      dark: {
        label: 'Dorcha',
        description: 'Spás oibre le glao méith'
      },
      system: {
        label: 'Córas',
        description: 'Lean dealramh an chórais'
      }
    },
    appearance: {
      title: 'Dealramh',
      intro:
        'Is roghanna taispeána deisce iad seo amháin. Rialaíonn an mód an gile; rialaíonn an téama an phailéad aingneach agus stíl an chomhrá.',
      colorMode: 'Mód dathanna',
      colorModeDesc: 'Roghnaigh mód seasta nó lig do OpenAmer leanúint le do shocrú córais.',
      toolViewTitle: 'Taispeáint glaocha uirlisí',
      toolViewDesc: 'Cuireann an Táirge sonraí amha uirlisí i bhfolach; taispeánann Teicniúil ionchur/aschur iomlán.',
      uiScaleTitle: 'Scála an chomhéadain',
      uiScaleDesc: (percent: number) =>
        `Scálaíonn sé téacs agus rialuithe ar fud an fheidhmchláir go léir. Oibríonn Cmd/Ctrl le +, - agus 0 freisin. Faoi láthair: ${percent}%.`,
      translucencyTitle: 'Trédhearcacht na fuinneoige',
      translucencyDesc: 'Féach ar do dheasc trí fhuinneog iomlán. macOS agus Windows amháin.',
      backdropTitle: 'Cúlra an chomhrá',
      backdropDesc: 'An íomhá dealbh lag taobh thiar den chomhrá.',
      embedsTitle: 'Ábhar suaitheadh',
      embedsDesc:
        'Lódáltar réamhamhairc shaibhre ó shuíomhanna tríú páirtí (YouTube, X, …). Taispeánann Cuir ceist ionadóir go dtí go gceadaíonn tú gach ceann; Lódálann An tAmhan iad go huathoibríoch; As coinneoidh sé naisc ghanna.',
      embedsAsk: 'Cuir ceist',
      embedsAlways: 'An tAmhan',
      embedsOff: 'As',
      embedsReset: (count: number) => `Athshocraigh ${count} ceadúnas ${count === 1 ? 'seirbhís' : 'seirbhísí'}`,
      product: 'Táirge',
      productDesc: 'Gníomhaíocht uirlisí chairdiúil le hachoimrithe gairid.',
      technical: 'Teicniúil',
      technicalDesc: 'Cuimsíonn sé argóintí/torthaí amha agus mionsonraí íseal-leibhéil.',
      themeTitle: 'Téama',
      themeDesc: 'Pailéid deisce amháin. Cuirtear an roghnaithe mód os a chionn.',
      themeProfileNote: profile => `Sábháilte don phróifíl ${profile} — coinníonn gach próifíl a théama féin.`,
      installTitle: 'Suiteáil ó VS Code',
      installDesc:
        'Greamaigh aitheantóir iarratais Marketplace (m.sh. dracula-theme.theme-dracula) chun a théama dathanna a thiontú ina phailéad deisce.',
      installPlaceholder: 'foilsitheoir.síneadh',
      installButton: 'Suiteáil',
      installing: 'Á shuiteáil…',
      installError: 'Níorbh fhéidir an téama sin a shuiteáil.',
      installed: name => `Suiteáladh “${name}”.`,
      removeTheme: 'Bain an téama',
      importedBadge: 'Iompórtáilte',
      pet: {
        title: 'Peata',
        intro:
          'Uchtaigh mascot beoite petdex a shnámhann thar an aip agus a imoibríonn le gníomhartha OpenAmer — ag rith agus uirlisí á gcur i gcrích, ag ceiliúradh ar rath, agus ag déanamh gruama ar earráidí.',
        restartHint:
          'Teastaíonn atosú tapa ó pheataí — cuireadh tús leis an aip atá ag rith sular cuireadh an ghné seo leis. Scoir OpenAmer agus oscail arís é, ansin tar ar ais anseo.',
        on: 'Ar siúl',
        off: 'Múchta',
        scaleTitle: 'Méid',
        scaleDesc: 'Athraigh méid an mhascot shnámhaigh. Cuirtear i bhfeidhm in gach áit láithreach.',
        roamTitle: 'Fánaíocht',
        roamDesc: 'Lig don pheata fánaíocht timpeall na fuinneoige leis féin agus é díomhaoin.',
        chooseTitle: 'Roghnaigh peata',
        chooseDesc: 'Roghnaigh ceann chun é a shuiteáil (más gá) agus a chur ag obair.',
        searchPlaceholder: 'Cuardaigh peataí…',
        unreachable: 'Níorbh fhéidir teacht ar ghailearaí petdex. Seiceáil do nasc agus athoscail an leathanach seo.',
        noMatch: query => `Níl aon pheata ag teacht le "${query}".`,
        installedTag: 'suiteáilte',
        generatedTag: 'Ginte',
        countCapped: (cap, total) => `Ag taispeáint ${cap} as ${total} — clóscríobh chun é a chúngú.`,
        count: n => `${n} ${n === 1 ? 'peata' : 'peataí'}.`,
        uninstall: name => `Díshuiteáil ${name}`,
        delete: name => `Scrios ${name}`,
        deleteTitle: name => `Scrios ${name}?`,
        deleteBody: 'Scriosfaidh seo an peata go buan — ní féidir é a athshuiteáil.',
        deleteConfirm: 'Scrios',
        rename: name => `Athainmnigh ${name}`,
        renameTitle: 'Athainmnigh peata',
        renamePlaceholder: 'Tabhair ainm do do pheata',
        renameSave: 'Sábháil',
        exportPet: name => `Easpórtáil ${name}`,
        adoptFailed: slug => `Níorbh fhéidir ${slug} a uchtú`,
        uninstallFailed: slug => `Níorbh fhéidir ${slug} a dhíshuiteáil`,
        renameFailed: slug => `Níorbh fhéidir ${slug} a athainmniú`,
        exportFailed: slug => `Níorbh fhéidir ${slug} a onnmhairiú`,
        noneAvailable: 'Níl aon pheataí ar fáil le casadh air anois.',
        turnOnFailed: 'Níorbh fhéidir an peata a chasadh air.',
        turnOffFailed: 'Níorbh fhéidir an peata a chasadh as.'
      },
      themeDescriptions: {
        cyberpunk: 'Glas neon ar dhubh — teirminéal Matrix',
        ember: 'Críomhóin the agus cré-umha — giúmar ceárta',
        midnight: 'Doimhneach gorm-violais le accents fuar',
        mono: 'Liath scartha — íosta agus díreach',
        openamer: 'NeUTRais ghloine le accents gorm OpenAmer',
        'openamer-2026': 'Liathais neodrúil, gníomhaí beagnach dubha, ceoltóir pill — caighdeán 2026',
        slate: 'Gorm slate fuar — téama díríochtaíforbraíora',
        'openamer-2027': 'Canbhás páipéir sraitheach, dorcha obsaidean, comhartha gorm amháin — caighdeán 2027'
      },
      themeSearchPlaceholder: 'Cuardaigh do théamaí nó an Marketplace VS Code…',
      themeMarketplaceTag: 'Ó Marketplace VS Code'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Deasc',
      version: value => `Version ${value}`,
      versionUnavailable: 'Níl an leagan ar fáil',
      updates: 'Nuashonruithe',
      checkNow: 'Seiceáil anois',
      checking: 'Á sheiceáil…',
      seeWhatsNew: 'Féach cad atá nua',
      updateNow: 'Nuashonraigh anois',
      releaseNotes: 'Nótaí eisiúna',
      onLatest: 'Tá tú ar an leagan is déanaí.',
      installing: 'Tá nuashonrú á shuiteáil faoi láthair.',
      cantUpdate: 'Ní féidir leis an fhoirgnimh seo é féin a nuashonrú ón bhfeidhmchlár.',
      cantReach: 'Níorbh fhéidir linn an freastalaí nuashonraithe a bhaint amach.',
      tapCheck: 'Tapáil "Seiceáil anois" chun nuashonruithe a chuardach.',
      updateReady: count => `Tá nuashonrú nua réidh (${count} ${count === 1 ? 'athrú' : 'athruithe'} áirithe).`,
      lastChecked: age => `Seiceáil deireanach ${age}`,
      justNowSuffix: ' · anois beag',
      automaticUpdates: 'Nuashonruithe uathoibríocha',
      automaticUpdatesDesc:
        'Seiceálann OpenAmer nuashonruithe go huathoibríoch sa chúlra agus cuireann sé in iúl duit nuair atá ceann réidh.',
      branchCommit: (branch, commit) => `Brainse ${branch} · Tiomnú ${commit}`,
      never: 'riamh',
      justNow: 'anois beag',
      minAgo: count => `${count} nóiméad ó shin`,
      hoursAgo: count => `${count} uair an chloig ó shin`,
      daysAgo: count => `${count} lá ó shin`
    },
    config: {
      none: 'Dada',
      noneParen: '(dada)',
      builtinOnly: 'Ionsuite amháin',
      notSet: 'Gan socrú',
      commaSeparated: 'luachanna scartha le camóga',
      loading: 'Ag lódáil cumraíocht OpenAmer...',
      emptyTitle: 'Níl aon rud le cumrú',
      emptyDesc: 'Níl aon socruithe inchoigeartaithe sa roinn seo.',
      failedLoad: 'Theip ar na socruithe lódáil',
      autosaveFailed: 'Theip ar an uathshábháil',
      imported: 'Iompórtáladh an chumraíocht',
      invalidJson: 'JSON cumraíochta neamhbhailí',
      keepAwakeTitle: 'Coinnigh an ríomhaire ina dhúiseacht',
      keepAwakeDesc:
        'Cuir cosc ar an meaisín seo dul a chodladh ionas go leanfaidh ritheanna fada nó ritheanna thar oíche ar aghaidh. Is féidir leis an taispeáint maolú fós.'
    },
    credentials: {
      pasteKey: 'Greamaigh eochair',
      pasteLabelKey: label => `Pasteáil eochair ${label}`,
      optional: 'Roghnach',
      enterValueFirst: 'Cuir luach isteach ar dtús.',
      couldNotSave: 'Níorbh fhéidir an dintiúir a shábháil.',
      remove: 'Bain',
      getKey: 'Faigh eochair',
      saving: 'Á shábháil'
    },
    envActions: {
      actionsFor: label => `Gníomhartha do ${label}`,
      credentialActions: 'Gníomhartha dintiúir',
      manageInKeys: 'Bainistigh i gcCainéil API',
      docs: 'Doiciméad',
      hideValue: 'Folaigh luach',
      revealValue: 'Nocht luach',
      replace: 'Cuir ina ionad',
      set: 'Socraigh',
      clear: 'Glan'
    },
    gateway: {
      loading: 'Teasáiní an gata á luchtú...',
      unavailableTitle: 'Níl teasáiní an gata ar fáil',
      unavailableDesc: 'Ní nochtann droichead IPC an ríomhaire tábla an teasáiní an gata.',
      title: 'Ceangal an Gata',
      envOverride: 'Sáruithe comhthimpeallacht',
      intro:
        'Tosaíonn OpenAmer Desktop a réimse áitiúil féin de réir réim. Bain úsáid as an ngeata iomchuí nuair a bhfuil fonn agat leis an feidhmchlár seo rialú ar chúlra OpenAmer atá ar siúl cheana féin ar ríomhaire eile nó taobh thiar de phróisfí iontaofa. Roghnigh próifíl thíos chun teascán iomchuin a chur air.',
      appliesTo: 'Cuirtear i gceist do',
      allProfiles: 'Gach próifíl',
      defaultConnection: 'Ceangal réamhshocraithe do gach próifíl nach bhfuil sáruithe dáici féin aici.',
      profileConnection: profile =>
        `Ceangal a úsáidtear amháin nuair is é “${profile}” an próifíl gníomhach. Roghnigh Úsáid an geata réamhshocraithe chun a sáruithe a bhaint.`,
      envOverrideTitle: 'Tá athruithe comhthimpeallacht á rialú an deisiún deisce seo.',
      envOverrideDesc:
        'Unsetáil OPENAMER_DESKTOP_REMOTE_URL agus OPENAMER_DESKTOP_REMOTE_TOKEN chun an socraithe shábháilte thíos a úsáid.',
      modeTitle: 'Mód ceangail',
      localTitle: 'Geata áitiúil',
      localDesc: 'Tosaigh cúlra príobháideach OpenAmer ar localhost. Seo é an réamhshocrú agus oibríonn sé as líne.',
      inheritTitle: 'Úsáid an geata réamhshocraithe',
      inheritDesc: 'Bain sáruithe na próifíle seo agus úsáid an ceangal réamhshocraithe.',
      remoteTitle: 'Geata iomchuí',
      remoteDesc: 'Ceangail an sliabhán deisce seo le cúlra iomchuí OpenAmer.',
      remoteAuthHint:
        "Úsáidann geataí óstaithe OAuth nó ainm úsáideora agus pasfhocal; d'fhéadfaidh geataí féin-óstaithe comhartha seisiúin a úsáid.",
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Logáil isteach le OpenAmer Cloud aon uair amháin agus roghnaigh ó na gníomhairí ar do chuntas — níl URL le pasteáil.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Logáil isteach i OpenAmer Cloud',
      cloudSignedIn: 'Logáilte isteach i OpenAmer Cloud',
      cloudNeedsSignIn: 'Logáil isteach i OpenAmer Cloud chun na húinéirí ar do chuntas a aimshú.',
      cloudSignedInDesc: 'Tá tú logáilte isteach. Roghnaigh úinéir thíos; athnuaitear an seisiún go huathoibríoch.',
      cloudAgentsTitle: 'Do chúnáirí',
      cloudOrgPickerTitle: 'Roghaigh eagraíocht',
      cloudOrgSelect: 'Roghaigh',
      cloudOrgChange: 'Athraigh eag',
      cloudOrgRole: role => `Ról: ${role}`,
      cloudLoadingAgents: 'Teascán do chúnáirí…',
      cloudNoAgents: {
        before: 'Níor aimsíodh aon úinéir ar an guntas seo. Cruthaigh ceann i ',
        linkText: 'Tairseach OpenAmer',
        after: ', ansin athnuigh.'
      },
      cloudRefresh: 'Athnuigh',
      cloudConnect: 'Ceangail',
      cloudConnecting: 'Ag ceangal…',
      cloudDiscoverFailed: 'Níorbh fhéidir do chúnáirí OpenAmer Cloud a luchtú',
      cloudConnectFailed: 'Níorbh fhéidir ceangal leis an úinéir sin',
      cloudSignInFailed: 'Theip ar an logáil isteach i OpenAmer Cloud',
      cloudSignedOutTitle: 'Sínithe amach as OpenAmer Cloud',
      cloudSignedOutMessage: 'Glanadh seisiún OpenAmer Cloud.',
      cloudConnectedTitle: 'Ceangailte',
      cloudConnectedPill: 'Ceangailte',
      cloudConnectedTo: name => `Ceangailte le ${name}.`,
      cloudAgentProvisioning: 'Á sholáthar…',
      cloudStatusLabel: status => `Stádas: ${status}`,
      remoteUrlTitle: 'URL cianda',
      remoteUrlDesc:
        'Bun-URL do chúlsheirbhís an deais chianda. Tacaítear le réimíreanna cosáin, mar shampla /openamer.',
      probing: 'Ag seiceáil conas a fhíordheimhníonn an geata seo…',
      probeError:
        'Níorbh fhéidir teacht ar an ngeata seo fós. Seiceáil an URL — taispeánfar an modh fíordheimhniúcháin nuair a fhreagraíonn sé.',
      signedIn: 'Sínithe isteach',
      signIn: 'Sínigh isteach',
      signOut: 'Sínigh amach',
      signInWith: provider => `Sínigh isteach le ${provider}`,
      authTitle: 'Fíordheimhniú',
      authSignedInPassword:
        'Úsáideann an geata seo ainm úsáideora agus focal faire. Tá tú sínithe isteach; athnuachtar an seisiún go huathoibríoch.',
      authSignedInOauth:
        'Úsáideann an geata seo OAuth. Tá tú sínithe isteach; athnuachtar an seisiún go huathoibríoch.',
      authNeedsPassword:
        'Úsáideann an geata seo ainm úsáideora agus focal faire. Sínigh isteach chun an aip deisce seo a údarú.',
      authNeedsOauth: provider =>
        `Úsáideann an geata seo OAuth. Sínigh isteach le ${provider} chun an aip deisce seo a údarú.`,
      tokenTitle: 'Comhartha seisiúin',
      tokenDesc:
        'An comhartha seisiúin deais a úsáidtear le haghaidh rochtain REST agus WebSocket. Fág folamh chun an comhartha sábháilte a choinneáil.',
      existingToken: value => `Comhartha atá ann cheana ${value}`,
      savedToken: 'sábháilte',
      pasteSessionToken: 'Greamaigh comhartha seisiúin',
      testRemote: 'Tástáil iargúlta',
      saveForRestart: 'Sábháil don chéad atosú eile',
      saveAndReconnect: 'Sábháil agus athnasc',
      diagnostics: 'Diagnóisic',
      diagnosticsDesc:
        'Taispeáin desktop.log i do bhainisteoir comhad — úsáideach nuair a theipeann ar an gheata tosú.',
      openLogs: 'Oscail logaí',
      incompleteTitle: 'Geata iargúlta neamhchomhlán',
      incompleteSignIn: 'Cuir isteach URL iargúlta agus sínigh isteach sula n-athraíonn tú go iargúlta.',
      incompleteToken: 'Cuir isteach URL iargúlta agus comhartha seisiúin sula n-athraíonn tú go iargúlta.',
      incompleteSignInTest: 'Cuir isteach URL iargúlta agus sínigh isteach sula dtástálann tú.',
      incompleteTokenTest: 'Cuir isteach URL iargúlta agus comhartha seisiúin sula dtástálann tú.',
      enterUrlFirst: 'Cuir isteach URL iargúlta ar dtús.',
      restartingTitle: 'Nasc geata á atosú',
      savedTitle: 'Socruithe geata sábháilte',
      restartingMessage:
        'Déanfaidh OpenAmer Desktop athnasc ag baint úsáide as na socruithe sábháilte — fanfaidh an bhlaosc oscailte.',
      savedMessage: 'Sábháilte don chéad atosú eile.',
      connectedTo: (baseUrl, version) => `Ceangailte le ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Geata cianda inrochtana',
      signedOutTitle: 'Sínithe amach',
      signedOutMessage: 'Glanadh seisiún an gheata chianda.',
      failedLoad: 'Theip ar shocruithe an gheata a lódáil',
      signInFailed: 'Theip ar shíniú isteach',
      signOutFailed: 'Theip ar shíniú amach',
      testFailed: 'Theip ar thástáil an gheata chianda',
      applyFailed: 'Níorbh fhéidir socruithe an gheata a chur i bhfeidhm',
      saveFailed: 'Níorbh fhéidir socruithe an gheata a shábháil',
      sshTitle: 'Ceangail trí SSH',
      sshDesc:
        'Seoltar OpenAmer ar an gcianríomhaire trí SSH agus déantar tollánú chuig an aip seo — níl aon rud le tosú ná le nochtadh agat féin. Teastaíonn rochtain SSH oibre bunaithe ar eochair ar an óstach.',
      sshTrustHint:
        'Cuirtear muinín sa chéad eochair óstaigh a thaispeántar agus pinnítear í; teipeann go dúnta ar athruithe ina dhiaidh sin.',
      sshHostTitle: 'Óstach',
      sshHostDesc: 'úsáideoir@óstach, nó ailias Óstach ó ~/.ssh/config.',
      sshHostPick: 'Roghnaigh óstach…',
      sshHostPickTitle: 'Óstach',
      sshHostPickDesc: 'Ailias Óstach ó ~/.ssh/config, nó Saincheaptha chun ceann a chlóscríobh.',
      sshHostCustom: 'Saincheaptha (iontráil de láimh)…',
      sshUserTitle: 'Úsáideoir',
      sshUserDesc: "Folamh = ~/.ssh/config nó d'úsáideoir reatha.",
      sshUserPlaceholder: 'ó ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Folamh = 22 nó an port ~/.ssh/config.',
      sshKeyTitle: 'Comhad aitheantais',
      sshKeyDesc: 'Conair eochair phríobháidigh. Folamh = ssh-agent nó ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Conair OpenAmer (roghnach)',
      sshOpenAmerPathDesc: 'Conair iomlán chuig comhad dénártha openamer cianda. Folamh = uathbhrath.',
      sshOpenAmerPathPlaceholder: 'uathbhrath',
      sshTestConnection: 'Tástáil SSH',
      sshConnect: 'Ceangail',
      sshButtonsHint: 'Cuirtear Sábháil i bhfeidhm ag an gcéad seoladh eile. Athcheanglaíonn Ceangail anois.',
      sshReachable: (host, platform) => `Inrochtana: ${host} (${platform}) — OpenAmer aimsithe`,
      sshIncompleteHost: 'Iontráil óstach SSH roimh cheangal.',
      sshErrUnreachable:
        'Níorbh fhéidir teacht ar an óstach sin trí SSH. Seiceáil an t-óstach, an port agus do líonra.',
      sshErrAuth:
        "Theip ar fhíordheimhniú SSH. Lódáil d'eochair isteach sa ssh-agent (ssh-add) nó socraigh IdentityFile in ~/.ssh/config — ritheann OpenAmer ssh go neamh-idirghníomhach.",
      sshErrHostKey:
        'Tá eochair an óstaigh ATHRAITHE ó cheangail tú go deireanach. Fíoraigh go bhfuil súil leis seo, ansin rith ssh-keygen -R <host> agus athcheangail.',
      sshErrNotInstalled:
        'Níl OpenAmer suiteáilte ar an óstach cianda. Suiteáil ann é (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) nó socraigh conair OpenAmer.',
      sshErrPlatform:
        'Ní thacaítear leis an ardán cianda seo. Tacaíonn mód SSH OpenAmer Desktop le hóstaigh chianda Linux, macOS agus Windows.',
      sshErrTimeout:
        'Teorainn ama sáraithe ag an gceangal SSH. Seans nach féidir teacht ar an óstach nó go bhfuil sé ina chodladh.',
      sshErrUpdateRequired: 'Nuashonraigh OpenAmer ar an óstach cianda sula ndéanfaidh tú ceangal le Desktop SSH.',
      sshErrUnknown: 'Theip ar an gceangal SSH.'
    },
    keys: {
      loading: 'Eochracha API agus dintiúir á lódáil...',
      failedLoad: 'Theip ar lódáil eochracha API',
      empty: 'Níl aon rud cumraithe sa chatagóir seo fós.'
    },
    mcp: {
      loading: 'Freastalaithe MCP á lódáil...',
      failedLoad: 'Theip ar lódáil cumraíochta MCP',
      nameRequiredTitle: 'Ainm ag teastáil',
      nameRequiredMessage: 'Tabhair eochair chumraíochta don fhreastalaí MCP seo.',
      objectRequired: 'Ní mór cumraíocht an fhreastalaí a bheith ina réad JSON',
      invalidJson: 'JSON MCP neamhbhailí',
      saveFailed: 'Theip ar shábháil',
      removeFailed: 'Theip ar bhaint',
      gatewayUnavailableTitle: 'Níl an geata ar fáil',
      gatewayUnavailableMessage: 'Athcheangail an geata sula n-athlódálfaidh tú MCP.',
      reloadedTitle: 'Uirlisí MCP athlódáilte',
      reloadedMessage: 'Cuirfear scéimeanna uirlisí nua i bhfeidhm ar bhabhtaí nua.',
      reloadFailed: 'Theip ar athlódáil MCP',
      savedTitle: 'Freastalaí MCP sábháilte',
      savedMessage: name => `${name} i bhfeidhm tar éis athlódáil MCP.`,
      newServer: 'Freastalaí nua',
      reload: 'Athlódáil MCP',
      reloading: 'Ag athlódáil...',
      emptyTitle: 'Níl aon fhreastalaí MCP ann',
      emptyDesc: 'Cuir freastalaí stdio nó HTTP leis chun uirlisí MCP a nochtadh.',
      disabled: 'díchumasaithe',
      editServer: 'Cuir freastalaí in eagar',
      name: 'Ainm',
      serverJson: 'JSON freastalaí',
      remove: 'Bain',
      saveServer: 'Sábháil freastalaí',
      test: 'Tástáil nasc',
      testing: 'Ag tástáil...',
      testOk: count => `Ceangailte — ${count} ${count === 1 ? 'uirlis' : 'uirlisí'} ar fáil`,
      testFailed: 'Theip ar an nasc',
      enableServer: name => `Cumasaigh ${name}`,
      disableServer: name => `Díchumasaigh ${name}`,
      serverEnabled: name => `${name} cumasaithe — baineann le seisiúin nua.`,
      serverDisabled: name => `${name} díchumasaithe — baineann le seisiúin nua.`,
      toggleFailed: name => `Theip ar ${name} a scor`,
      tabServers: 'Freastalaithe',
      tabCatalog: 'Catalóg',
      catalogLoading: 'Catalóg MCP á lódáil...',
      catalogLoadFailed: 'Theip ar chatalóg MCP a lódáil',
      catalogEmpty: 'Níl aon iontrálacha catalóige ar fáil.',
      catalogInstalled: 'Suiteáilte',
      catalogEnabled: 'Cumasaithe',
      catalogNeedsInstall: 'Teastaíonn tógáil',
      catalogInstall: 'Suiteáil',
      catalogInstalling: 'Á shuiteáil...',
      catalogInstallStarted: name =>
        `Á shuiteáil ${name}... cuirfear i bhfeidhm ar sheisiúin nua nuair a bheidh sé críochnaithe.`,
      catalogInstallFailed: name => `Theip ar shuiteáil ${name}`,
      catalogEnvPrompt: name => `Teastaíonn dintiúir ó ${name}`,
      catalogEnvRequired: 'Líon isteach na luachanna riachtanacha roimh shuiteáil.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} cumasaithe`,
      statusConnecting: 'Ag nascadh…',
      statusNeedsAuth: 'Teastaíonn fíordheimhniú',
      statusError: 'Earráid',
      statusOff: 'Múchta',
      allServers: 'Gach freastalaí',
      authenticatedTitle: 'Fíordheimhnithe',
      authenticatedMessage: (server, count) => `${server}: ${count} uirlisí`,
      waitingForBrowser: 'Ag fanacht leis an mbrabhsálaí…',
      authenticate: 'Fíordheimhnigh',
      unsavedConnect: 'Gan sábháil — sábháil mcp.json le nascadh.',
      enableTool: tool => `Cumasaigh ${tool}`,
      disableTool: tool => `Díchumasaigh ${tool}`,
      noOutput: 'Níl aon aschur fós.'
    },
    model: {
      loading: 'Cumraíocht na samhla á lódáil...',
      appliesDesc:
        'Baineann sé le seisiúin nua. Úsáid an roghnóir samhla sa chomhdhéanóir chun an comhrá gníomhach a mhalartú go beo.',
      provider: 'Soláthraí',
      model: 'Samhail',
      applying: 'Á chur i bhfeidhm...',
      defaultsLabel: 'Réamhshocruithe',
      reasoning: 'Réasúnaíocht',
      reasoningOff: 'Múchta',
      defaultsFailed: 'Theip ar shábháil réamhshocruithe samhla',
      auxiliaryTitle: 'Samhlacha cúnta',
      resetAllToMain: 'Athshocraigh gach rud go príomhshamhail',
      auxiliaryDesc:
        'Ritheann tascanna cúnta ar an bpríomhshamhail de réir réamhshocraithe. Sann samhail thiomnaithe do thasc ar bith chun sárú a dhéanamh.',
      setToMain: 'Socraigh go príomhshamhail',
      change: 'Athraigh',
      autoUseMain: 'uathoibríoch · úsáid príomhshamhail',
      providerDefault: '(réamhshocrú an tsoláthraí)',
      fallbackAdd: 'Cuir cúltaca leis',
      fallbackEmpty: 'Níl samhlacha cúltaca ann — úsáidtear an réamhshamhail mura dteipeann uirthi.',
      notInCatalog: 'níl sé ar liosta samhlacha an tsoláthraí seo — féadfaidh glaonna dul chuig cúltaca.',
      tasks: {
        vision: {
          label: 'Radharc',
          hint: 'Anailís íomhá'
        },
        web_extract: {
          label: 'Eastóscadh gréasáin',
          hint: 'Achoimriú leathanaigh'
        },
        compression: {
          label: 'Comhbhrú',
          hint: 'Dlúthú comhthéacs'
        },
        skills_hub: {
          label: 'Lárionad Scileanna',
          hint: 'Cuardaigh Scileanna'
        },
        approval: {
          label: 'Ceadú',
          hint: 'Uatho-cheadú cliste'
        },
        mcp: {
          label: 'MCP',
          hint: ' Bealtaine uirlisí MCP'
        },
        title_generation: {
          label: 'Úsáid teideal',
          hint: 'Teidil seisiúin'
        },
        curator: {
          label: 'Coimeádóir',
          hint: 'Athbhreithniú úsáide scileanna'
        }
      },
      moaDesc:
        'Cumraigh réamhshocraithe ainmneacha a thagann mar mhodail faoi sholáthraí Mixture of Agents. Is é an tiomsaitheoir an mhódil atá ag gníomhú - ritheann sé gach céim den lúb uirlise agus tá an chost is mó den rith á billeáiltear dá sholáthraí.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary ${count === 1 ? 'tasg' : 'tascaí'} (${names}) still run on ${provider}, not your main model.`,
      otherProviders: 'soláthraití eile',
      setDefault: 'Socraigh mar réamhshocrú',
      addPreset: 'Cuir réamhshocrú leis',
      addReference: 'Cuir móidil tagartha leis',
      aggregator: 'Tiomsaitheoir'
    },
    providers: {
      connectAccount: 'Nascaigh cuntas',
      haveApiKey: 'An bhfuil eochair API agat in ionad sin?',
      intro:
        'Log isteach le subscription — níl gá eochair API a chóipeáil. Ritheann OpenAmer an log isteach an bhraуsear duit, anseo sa hap.',
      connected: 'Nascaithe',
      collapse: 'Collap',
      connectAnother: 'Nascaigh soláthraí eile',
      otherProviders: 'Soláthraí eile',
      disconnect: 'Dínasc',
      disconnectInTerminal: 'Dínasc (ritheann an tioncam removal sa terminal)',
      removeConfirm: provider => `Bain ${provider}?`,
      removeExternalGeneric: provider => `Tá ${provider} bainneáil ag a CLI féin — bain é ansin.`,
      removeKeyManaged: provider => `Tá ${provider} configured ó eochair API. Bain é ó Eochracha API.`,
      removeTerminalConfirm: (provider, command) =>
        `Dínasc ${provider}? Ritheann sé "${command}" sa terminal chun an creidiúint a ghlanadh.`,
      removeTerminalRunning: provider => `Ag rithe dínasc ${provider} sa terminal…`,
      removedTitle: 'Cuntas bailte',
      removedMessage: provider => `Baineadh ${provider}.`,
      failedRemove: provider => `Níorbh fhéidir ${provider} a bhaint`,
      noProviderKeys: 'Níl aon eochracha API soláthraí ar fáil.',
      searchKeys: 'Cuardaigh soláthraithe…',
      noKeysMatch: 'Níl aon soláthraí ag teacht le do chuardach.',
      localEndpoint: {
        title: 'Críochphointe áitiúil / saincheaptha',
        description:
          'Dírigh OpenAmer chuig aon chríochphointe atá comhoiriúnach le OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Ag lódáil soláthraithe...'
    },
    sessions: {
      loading: 'Ag lódáil seisiúin chartlannaithe…',
      archivedTitle: 'Seisiúin chartlannaithe',
      archivedIntro:
        'Tá comhráite cartlannaithe i bhfolach ón mbarra taoibh ach coinníonn siad a dteachtaireachtaí go léir. Cliceáil Ctrl/⌘ ar chomhrá sa mbarra taoibh chun é a chartlannú.',
      emptyArchivedTitle: 'Níl aon rud cartlannaithe',
      emptyArchivedDesc: 'Cartlannaigh comhrá chun é a cheilt anseo.',
      unarchive: 'Díchartlannaigh',
      deletePermanently: 'Scrios go buan',
      messages: count => `${count} ${count === 1 ? 'teachtaireacht' : 'teachtaireachtaí'}`,
      restored: 'Aisghafa',
      deleteConfirm: title => `Scrios "${title}" go buan? Ní féidir é seo a chealú.`,
      autoArchiveTitle: 'Uathchartlannaigh comhráite atá i léig',
      autoArchiveDesc:
        'Cartlannaigh comhráite nach bhfuil tú tar éis teagmháil leo le tamall go huathoibríoch. Ní chartlannaítear comhráite greamaithe riamh, agus ní scriostar aon rud — ní dhéantar ach comhráite cartlannaithe a bhogadh anseo.',
      autoArchiveDaysLabel: 'Cartlannaigh tar éis',
      autoArchiveDaysUnit: 'lá gan ghníomhaíocht',
      autoArchiveFailed: 'Níorbh fhéidir an t-uathchartlannú a nuashonrú',
      defaultDirTitle: 'Comhadlann tionscadail réamhshocraithe',
      defaultDirDesc:
        'Tosaíonn seisiúin nua sa chomhadlann seo mura roghnaíonn tú ceann eile. Fág gan socrú é chun do chomhadlann bhaile a úsáid.',
      defaultDirUpdated:
        'Nuashonraíodh comhadlann tionscadail réamhshocraithe — tosaigh comhrá nua (Ctrl/⌘+N) le go dtiocfaidh sé i bhfeidhm',
      defaultsTo: label => `Is é ${label} an réamhshocrú.`,
      change: 'Athraigh',
      choose: 'Roghnaigh',
      clear: 'Glan',
      notSet: 'Gan socrú',
      failedLoad: 'Níorbh fhéidir seisiúin chartlannaithe a lódáil',
      unarchiveFailed: 'Theip ar dhíchartlannú',
      deleteFailed: 'Theip ar scriosadh',
      updateDirFailed: 'Níorbh fhéidir an t-eolaire réamhshocraithe a nuashonrú',
      clearDirFailed: 'Níorbh fhéidir an t-eolaire réamhshocraithe a ghlanadh'
    },
    toolsets: {
      loadingConfig: 'Ag lódáil cumraíochta',
      savedTitle: 'Sábháladh an dintiúr',
      savedMessage: key => `Nuashonraíodh ${key}.`,
      removedTitle: 'Baineadh an dintiúr',
      removedMessage: key => `Baineadh ${key}.`,
      failedSave: key => `Theip ar ${key} a shábháil`,
      failedRemove: key => `Theip ar ${key} a bhaint`,
      failedReveal: key => `Theip ar ${key} a nochtadh`,
      removeConfirm: key => `Bain ${key} as .env?`,
      set: 'Socraithe',
      notSet: 'Gan socrú',
      selectedTitle: 'Soláthraí roghnaithe',
      selectedMessage: provider => `Tá ${provider} gníomhach anois.`,
      failedSelect: provider => `Theip ar ${provider} a roghnú`,
      failedLoad: 'Theip ar chumraíocht uirlise a lódáil',
      noProviderOptions:
        'Níl aon roghanna soláthraí ag an tsraith uirlisí seo — cumasaigh í agus oibreoidh sí le do shocrú reatha.',
      noProviders: 'Níl aon soláthraithe ar fáil don tsraith uirlisí seo faoi láthair.',
      ready: 'Réidh',
      needsSignIn: 'Teastaíonn síniú isteach',
      needsSetup: 'Teastaíonn socrú',
      openamerIncluded: 'Áirítear é le síntiús OpenAmer — sínigh isteach le OpenAmer Portal chun é a ghníomhachtú.',
      openamerAuthNeededTitle: 'Sínigh isteach le OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `Tá ${provider} sábháilte ach ní ghníomhófar é go dtí go síníonn tú isteach le OpenAmer Portal.`,
      openamerAuthSignIn: 'Sínigh isteach',
      openamerAuthDoneTitle: 'Tá OpenAmer Portal ceangailte',
      openamerAuthDoneMessage: 'Tá innill chúil do shíntiúis gníomhach anois.',
      openamerAuthFailed: 'Níor críochnaíodh síniú isteach OpenAmer Portal',
      noApiKeyRequired: 'Ní teastaíonn eochair API.',
      postSetupHint: step =>
        `Teastaíonn suiteáil aonuaire (${step}) don inneall cúil seo. Ritheann sé ar an meaisín seo — féadfaidh sé cúpla nóiméad a thógáil.`,
      postSetupInstalledHint: 'Suiteáilte. Ná rith an socrú arís ach amháin má tá rud éigin briste.',
      postSetupRun: 'Rith socrú',
      postSetupRerun: 'Rith an socrú arís',
      postSetupInstalled: 'Suiteáilte',
      postSetupRunning: 'Á shuiteáil…',
      postSetupStarting: 'Á thosú…',
      postSetupCompleteTitle: 'Socrú críochnaithe',
      postSetupCompleteMessage: step => `${step} suiteáilte.`,
      postSetupErrorTitle: 'Socrú críochnaithe le hearráidí',
      postSetupErrorMessage: step => `Seiceáil loga ${step}.`,
      postSetupFailed: step => `Theip ar shocrú ${step} a rith`,
      webSearchActive: backend => `Cuardach: ${backend}`,
      webExtractActive: backend => `Eastóscadh: ${backend}`,
      webCapabilityUnset: 'gan socrú',
      webUseForSearch: 'Úsáid don Chuardach',
      webUseForExtract: 'Úsáid don Eastóscadh',
      webUsedForSearch: 'Cúlscoir cuardaigh',
      webUsedForExtract: 'Cúlscoir eastóscadh',
      webCapabilitySelectedMessage: (provider, capability) => `Láimhseálann ${provider} ${capability} gréasáin anois.`,
      failedSelectCapability: provider => `Theip ar ${provider} a shocrú`,
      loadingModels: 'Catalóg múnlaí á lódáil...',
      modelSectionTitle: 'Múnla',
      modelCount: count => `${count} môdel ${count === 1 ? 'samhail' : 'samhlacha'}`,
      modelInUse: 'Á úsáid',
      modelDefault: 'réamhshocraithe',
      modelInactiveHint: 'Roghnaigh an cúlscoir seo ar dtús chun a mhúnla a athrú.',
      modelSelectedTitle: 'Múnla roghnaithe',
      modelSelectedMessage: model => `${model} a bhaineann le seisiúin nua.`,
      failedSelectModel: model => `Theip ar ${model} a roghnú`,
      terminalBackend: {
        sectionTitle: 'Inneall churaithe',
        loading: 'Ag seiceáil inneall churaithe…',
        failedLoad: 'Níorbh fhéidir inneallacha críochnála a luchtú',
        ready: 'Réidh',
        needsSetup: 'Teastaíonn socruithe',
        unavailable: 'Gan bheith ar fáil',
        inUse: 'Á úsáid',
        selectedTitle: 'Inneall roghnaithe',
        selectedMessage: backend =>
          `Ritheann orduithe críochnála anois trí ${backend}. Braitheann sé ar sheisiúin nua.`,
        failedSelect: backend => `Theip ar roghnú ${backend}`,
        needsSetupHint:
          'Is féidir leat an inneall seo a roghnú anois — teipfidh ar orduithe go dtí go mbeidh an socraithe críochnaithe.'
      }
    },
    customEndpoints: {
      title: 'Críochphointí saincheaptha',
      delete: 'Scrios críochphointe',
      emptyTitle: 'Gan críochphointí saincheaptha',
      emptyDesc: 'Cuir críochphointe comhoiriúnach le OpenAI leis thíos.',
      providerId: 'Aitheantas soláthraí',
      endpointUrl: 'URL críochphointe',
      defaultModel: 'Múnla réamhshocraithe',
      apiKey: 'Cláir API',
      useForNewChats: 'Úsáid le haghaidh comhráite nua',
      discover: 'Samhlacha a aimsiú',
      newEndpoint: 'Endpoint nua'
    },
    computerUse: {
      checking: 'Stádas Computer Use á sheiceáil…',
      installHint: 'Suiteáil an cua-driver backend thíos chun an ríomhaire seo a rith.',
      screenRecording: 'Taifeadadh Scáileáin',
      driverHealth: 'Sláinte an driver',
      ready: 'Tá Computer Use réidh. Iarr ar an gníomhaire app a ghabháil agus cliceáil timpeall.'
    },
    uninstall: {
      dangerZone: 'Zon na contúirte',
      confirm: 'Dearbhaigh an uninstalláil',
      action: 'Uninstalláil OpenAmer',
      guiTitle: 'Uninstalláil Chat GUI amháin',
      guiDesc: 'Bain an deascóp app seo. Fanann an OpenAmer gníomhaire, do chumraíocht agus do chomhráite go léir.',
      guiConsequence: 'an Chat GUI deascóip (an app seo agus a chuid sonraí)',
      liteTitle: 'Uninstalláil GUI + gníomhaire, coinnigh mo chuid sonraí',
      liteDesc:
        'Bain an app agus an OpenAmer gníomhaire, ach coinnigh an chumraíocht, na comhráite agus na rúní le haghaidh athshuiteáil amach anseo.',
      liteConsequence:
        'an Chat GUI agus an OpenAmer gníomhaire (tá an chumraíocht, na comhráite agus na rúní coinnithe)',
      fullTitle: 'Uninstalláil gach rud',
      fullDesc:
        'Bain an app, an gníomhaire agus gach sonra úsáideora - cumraíocht, comhráite, poist sceidealaithe, rúní, logáil.',
      fullConsequence:
        'GACH RUD - an Chat GUI, an OpenAmer gníomhaire, agus do chumraíocht, do chomhráite, do rúní agus do logáil go léir'
    },
    billingUi: {
      threshold: 'Tairseach',
      thresholdAria: 'Tairseach athlódála uathoibríoch',
      reloadTo: 'Athlódáil go',
      reloadToAria: 'Méid atlódála an uathoibríoch athlódála',
      turnOffQuestion: 'Cas as athlíonadh uathoibríoch?',
      turnOff: 'Cas as',
      disable: 'Díchumasaigh',
      openVerification: 'Oscail an leathanach fíoraithe',
      dismiss: 'Dún',
      waiting: 'Ag fanacht le nasc fíoraithe…',
      verifyToContinue: 'Fíoraigh chun leanúint',
      openPortal: 'Oscail an tairseach',
      currentPlan: 'An plean reatha',
      scheduled: 'Sceidealaithe',
      downgrade: 'Íosghrádaigh',
      backToBilling: 'Ar ais chuig billeáil',
      plans: 'Pleananna',
      noPlans: 'Níl aon phleananna ar fáil le hathrú chuig anois.',
      tryAgain: 'Bain triail eile as'
    },
    memoryProvider: {
      loadFailed: error => `Theip ar shocruithe soláthraí cuimhne a lódáil: ${error}`,
      retry: 'Atriail',
      loading: 'Ag lódáil socruithe soláthraí cuimhne...',
      settingsTitle: label => `Socruithe ${label}`,
      pillSet: label => `Tá ${label} socraithe`,
      pillUnset: label => `Níl ${label} socraithe`,
      fullConfig: 'Cumraíocht iomlán…'
    }
  },
  skills: {
    tabSkills: 'Scileanna',
    tabToolsets: 'Uirlise',
    tabMcp: 'MCP',
    tabHub: 'Brabhsáil an tIonad',
    all: 'Uile',
    searchSkills: 'Cuardaigh scileanna...',
    searchToolsets: 'Cuardaigh uirlise...',
    refresh: 'Athnuaithe scileanna',
    refreshing: 'Scileanna á n-athnuaithe',
    loading: 'Cumais á lódáil...',
    noSkillsTitle: 'Níor aimsíodh aon scileanna',
    noSkillsDesc: 'Bain triail as cuardach níos leithne nó catagóir eile.',
    noToolsetsTitle: 'Níor aimsíodh aon tacar uirlisí',
    noToolsetsDesc: 'Bain triail as cuardach níos leithne.',
    noDescription: 'Gan tuairisc.',
    configured: 'Cumraithe',
    needsKeys: 'Teastaíonn eochracha',
    visionModelHint:
      'Úsáideann an fhís do chumraíocht mhúnla chúnta — roghnaítear an múnla atá in ann íomhánna a phróiseáil ansin, ní de réir soláthraí anseo.',
    visionModelLink: 'Roghnaigh múnla físe in Socruithe → Múnlaí',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} huilreála cumasaithe`,
    configureToolset: label => `Cumraigh ${label}`,
    toggleToolset: label => `Athraitheáil huilreál ${label}`,
    skillsLoadFailed: 'Éirigh scileanna a luchtú',
    toolsetsRefreshFailed: 'Éirigh huilreála a athnuachan',
    skillEnabled: 'Scile cumasaithe',
    skillDisabled: 'Scile díchumasaithe',
    toolsetEnabled: 'Huilreál cumasaithe',
    toolsetDisabled: 'Huilreál díchumasaithe',
    appliesToNewSessions: name => `Cuirtear ${name} i bhfeidhm ar sheansions nua.`,
    failedToUpdate: name => `Éirigh ${name} a nuashonrú`,
    sortMostUsed: 'Is úsáidte',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Is úsáidte',
    sortLeastUsedAsc: '↑ Is lú úsáidte',
    enableAll: 'Cumasaigh gach',
    disableAll: 'Díchumasaigh gach',
    disableUnused: 'Díchumasaigh neamhúsáidte',
    bulkUpdated: count => `Nuashonraíodh ${count} ${count === 1 ? 'mír' : 'míreanna'} le haghaidh seisiúin nua.`,
    bulkNoChange: 'Níl aon rud le hathrú.',
    usageCount: count => `úsáidte ${count}×`,
    provenance: {
      agent: 'Foghlaimte',
      bundled: 'Tógtha isteach',
      hub: 'Lúb'
    },
    emptyNoneFound: noun => `Ní aimsíodh ${noun}`,
    emptyNothingMatches: query => `Ní mheaitseálann aon rud “${query}”.`,
    emptyNoneAvailable: noun => `Níl aon ${noun} ar fáil fós.`,
    changesApplyNewSessions: 'Baineann na hathruithe le seisiúin nua.',
    skillUpdated: 'Scil nuashonraithe',
    edit: 'Cuir in eagar',
    archive: 'Cartlannaigh',
    skillArchivedTitle: 'Scil cartlannaithe',
    skillArchivedMessage: 'Is féidir é a athchóiriú trí openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cuardaigh an mol scileanna',
      search: 'Cuardaigh',
      searching: 'Ag cuardach...',
      connectingHubs: 'Ag nascadh le moil scileanna...',
      connectedHubs: 'Moil nasctha:',
      featured: 'Scileanna roghnaithe',
      landingHint:
        'Cuardaigh an mol chun scileanna in-suiteála a fhiosrú ón innéacs oifigiúil, GitHub agus ó fhoinsí pobail.',
      noResults: 'Níor aimsíodh aon scileanna meaitseála sa mhol.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'toradh' : 'torthaí'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Teorainn ama sáraithe: ${sources}`,
      installed: 'Suiteáilte',
      install: 'Suiteáil',
      installing: 'Ag suiteáil...',
      uninstall: 'Díshuiteáil',
      uninstalling: 'Ag díshuiteáil...',
      updateAll: 'Nuashonraigh suiteáilte',
      updating: 'Ag nuashonrú...',
      preview: 'Réamhamharc',
      scan: 'Scanáil',
      scanning: 'Ag scanáil...',
      close: 'Dún',
      files: 'Comhaid',
      noReadme: 'Níl réamhamharc SKILL.md ag an scil seo.',
      trust: {
        builtin: 'ionsuite',
        trusted: 'iontaofa',
        community: 'pobail'
      },
      verdictSafe: 'Sábháilte',
      verdictCaution: 'Rabhadh',
      verdictDangerous: 'Contúirteach',
      policyAllow: 'Suiteáil ceadaithe',
      policyAsk: 'Déan athbhreithniú roimh shuiteáil',
      policyBlock: 'Suiteáil blocáilte ag polasaí',
      findings: count => `${count} aimsí ${count === 1 ? 'aimsiú' : 'aimsithe'}`,
      noFindings: 'Níl aon torthaí slándála.',
      installStarted: name => `Ag suiteáil ${name}...`,
      uninstallStarted: name => `Ag díshuiteáil ${name}...`,
      updateStarted: 'Ag nuashonrú scileanna suiteáilte...',
      actionFailed: 'Theip ar ghníomh scile',
      actionLog: 'Loga gníomhartha',
      loadFailed: 'Theip ar lódáil mhol na scileanna',
      previewFailed: 'Theip ar réamhamharc scile',
      scanFailed: 'Theip ar an scanadh slándála',
      searchFailed: 'Theip ar chuardach an mhoil'
    },
    tabPlugins: 'Cobhroimní',
    searchPlugins: 'Cuardaigh cobhroimní...',
    pluginsCount: n => `${n} breiseáin`,
    pluginsEmptyTitle: 'Níor aimsíodh aon chobhroimní',
    pluginsEmptyDesc:
      'Install ceann ó bhainle Git thuas — fanann cobhroimní gníomhaire ina staid neamhghníomhach go dtí go gcuirtear iad i bhfeidhm.',
    pluginsNoMatch: 'Níl aon chobhroimní ag coincided leis an gcuardach seo',
    pluginsLoadFailed: 'Níor féidir cobhroimní a lucháid',
    pluginsInstall: 'Suiteáil',
    pluginsInstallOk: name => `Tá an cobhroimní "${name}" suite`,
    pluginsInstallFailed: 'Éirigh an suiteáil',
    pluginsInstallPlaceholder: 'úinéaleoir/repo nó https://github.com/úinéaleoir/repo',
    pluginsRescan: 'Scanáil arís',
    pluginsRescanFailed: 'Éirigh an athscanáil',
    pluginsStatusDisabled: 'diasaithe',
    pluginsStatusEnabled: 'curtha i bhfeidhm',
    pluginsSearchFailed: 'Éirigh cuardach GitHub',
    pluginsDiscoverAction: query => `Cuardaigh GitHub le "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} stórais a bhfuil clib openamer-plugin orthu le haghaidh "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Níl aon rud ar GitHub do "${query}" — ní aimsíonn an cuardach ach repoí leis an topaic openamer-plugin, agus tá teorainn ar ráta cuardaigh GitHub neamhaithe. Suiteáil úinéaleoir/repo beact thuas ina ionad.`,
    pluginsStatusInactive: 'neamhghníomhach',
    pluginsToggleFailed: 'Níor féidir staid an chobhroimní a athrú'
  },
  starmap: {
    title: 'Graf Cuimhne',
    subtitle: (nodes, clusters) => `${nodes} scile ar fud ${clusters} catagóirí`,
    close: 'Dún graf na cuimhne',
    refresh: 'Athnuaigh',
    memory: 'Cuimhne',
    filterAll: 'Uile',
    filterUsed: 'Úsáidte',
    filterLearned: 'Foghlamtha',
    viewGraph: 'Graf',
    loadFailed: 'Níorbh fhéidir graf na cuimhne a lódáil',
    loading: 'Á lódáil…',
    emptyTitle: 'Níl aon rud foghlamtha fós',
    emptyDesc: 'De réir mar a chruthaíonn OpenAmer scileanna agus cuimhní do do chuid oibre, taispeántar anseo iad.',
    share: 'Roinn léarscáil',
    shareHint:
      'Cóipeáil an cód chun an léarscáil seo a roinnt, nó greamaigh ceann lena lódáil. Ní chuimsíonn sé ach an leagan amach, ní do chuimhne ná do théacs scile.',
    shareTitle: 'Iompórtáil / easpórtáil léarscáil',
    sharePlaceholder: 'Greamaigh cód léarscáile…',
    copy: 'Cóipeáil cód léarscáile',
    copied: 'Cóipeáilte!',
    importMap: 'Iompórtáil léarscáil',
    importBtn: 'Lódáil',
    importEmpty: 'Greamaigh cód léarscáile lena lódáil.',
    importSuccess: nodes => `Díloadadh mapa le ${nodes} ${nodes === 1 ? 'nód' : 'nóid'}.`,
    importedBadge: 'léarscáil iompórtáilte',
    resetToMine: 'Ar ais go dtí mo léarscáil'
  },
  agents: {
    close: 'Dún gníomhairí',
    title: 'Cruthaigh crann',
    subtitle: 'Gníomhaíocht bheo fo-ghníomhairí don seal reatha.',
    emptyTitle: 'Níl fo-ghníomhairí beo',
    emptyDesc: 'Nuair a tharmligeann seal obair, sruthaíonn gníomhairí linbh a ndul chun cinn anseo.',
    running: 'Ag rith',
    failed: 'Teipthe',
    done: 'Déanta',
    streaming: 'Sruthú',
    files: 'Comhaid',
    moreFiles: count => `+${count} comhaid eile`,
    delegation: index => `Tarmligean ${index}`,
    workers: count => `${count} oibrí`,
    workersActive: count => `${count} gníomhach`,
    agentsCount: count => `${count} ${count === 1 ? 'gníomhaire' : 'gníomhairí'}`,
    activeCount: count => `${count} gníomhach`,
    failedCount: count => `${count} theip`,
    toolsCount: count => `${count} uirlise`,
    filesCount: count => `${count} comhaid`,
    updatedAgo: age => `Nuashonraithe ${age}`,
    ageNow: 'anois',
    ageSeconds: seconds => `${seconds} s ó shin`,
    ageMinutes: minutes => `${minutes} nóim ó shin`,
    ageHours: hours => `${hours} u ó shin`,
    ageDays: days => `${days} lá ó shin`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} comh.`
  },
  commandCenter: {
    close: 'Dún an lárionad orduithe',
    paletteTitle: 'Painéal orduithe',
    back: 'Ar ais',
    searchPlaceholder: 'Cuardaigh seisiúin, radhairc agus gníomhartha',
    goTo: 'Téigh chuig',
    goToSession: 'Téigh chuig seisiún',
    branches: 'Brainsí',
    commands: 'Orduithe',
    startInBranch: branch => `Comhrá nua in ${branch}`,
    commandCenter: 'Lárionad Orduithe',
    appearance: 'Dealramh',
    settings: 'Socruithe',
    changeTheme: 'Athraigh téama',
    changeColorMode: 'Athraigh mód datha…',
    pets: {
      title: 'Peataí',
      placeholder: 'Cuardaigh peataí…',
      loading: 'Ag lódáil gailearaí petdex…',
      error: 'Níorbh fhéidir teacht ar ghailearaí petdex.',
      staleBackend: 'Atosaigh OpenAmer chun peataí a úsáid — tá an cúlaobh níos sine ná an ghné seo.',
      empty: 'Níl aon pheataí comhoiriúnacha.',
      turnOff: 'Cas as',
      turnOn: 'Cas air',
      installed: 'Suiteáilte',
      generatedTag: 'Ginte',
      adoptFailed: 'Níorbh fhéidir an peata sin a uchtú.',
      toggleFailed: 'Níorbh fhéidir an peata a scoránú.',
      noneAvailable: 'Níl aon pheataí ar fáil — roghnaigh ceann thíos le suiteáil.'
    },
    generatePet: {
      title: 'Gin peata',
      placeholder: 'Déan cur síos ar pheata le giniúint…',
      promptHint: 'Clóscríobh cur síos, ansin brúigh Enter chun ceithre chuma a dhréachtú.',
      readyHint: 'Brúigh Enter chun ceithre chuma a dhréachtú ó do chur síos.',
      generate: 'Gin',
      generating: 'Ag giniúint…',
      retry: 'Atriail',
      hatch: 'Gor',
      spawning: 'Ag sceitheadh…',
      hatching: 'Ag gor do pheata…',
      hatchingSub: 'Á thabhairt chun beatha…',
      hatched: 'Goradh é!',
      hatchRow: (_state, done, total) => `Ag sceitseáil fráma ${done} de ${total}…`,
      hatchComposing: 'Á chur le chéile…',
      hatchSaving: 'Beagnach críochnaithe…',
      namePlaceholder: 'Ainmnigh do pheata',
      staleBackend: 'Nuashonraigh OpenAmer chun peataí a ghiniúint.',
      backgroundHint: 'Is féidir leat é seo a dhúnadh — cuirfidh OpenAmer fógra chugat nuair a bheidh sé críochnaithe.',
      slowProviderHint: 'Seans go dtógfaidh sé seo roinnt nóiméad.',
      remix: 'Athmheasc',
      remixConfirmTitle: 'Athmheasc an chuma seo?',
      remixConfirmBody:
        'Gineann sé seo sraith nua dréachtaí agus an ceann seo á úsáid mar phointe tosaigh. Seans go dtógfaidh sé roinnt nóiméad.',
      genericError: 'Theip ar an nginiúint — bain triail eile as nó roghnaigh moladh.',
      referenceImageTooLarge: 'Tá an íomhá thagartha rómhór. Úsáid ceann faoi 16 MB.',
      referenceImageInvalid: 'Níorbh fhéidir an íomhá thagartha sin a léamh. Bain triail as PNG, JPG, WebP nó GIF.',
      adopt: 'Glac',
      startOver: 'Tosaigh as an nua'
    },
    installTheme: {
      title: 'Suiteáil téama…',
      pageTitle: 'Suiteáil téama',
      placeholder: 'Cuardaigh i Margadh VS Code...',
      loading: 'Ag cuardach sa Mhargadh...',
      error: 'Níorbh fhéidir teacht ar an Margadh.',
      empty: 'Níl aon téamaí comhoiriúnacha.',
      install: 'Suiteáil',
      installing: 'Ag suiteáil...',
      installed: 'Suiteáilte',
      installs: count => `${count} suiteanna`
    },
    settingsFields: 'Réimsí socruithe',
    mcpServers: 'Freastalaithe MCP',
    archivedChats: 'Comhráite cartlannaithe',
    sections: {
      maintenance: 'Cothabháil',
      sessions: 'Seisiúin',
      system: 'Córas',
      usage: 'Úsáid'
    },
    sectionDescriptions: {
      maintenance: 'Diagnóisic, cúltacaí, coimeádaí agus sonraí cuimhne',
      sessions: 'Cuardaigh agus bainistigh seisiúin',
      system: 'Stádas, logaí agus gníomhartha córais',
      usage: 'Gníomhaíocht comharthaí, costais agus scileanna thar am'
    },
    nav: {
      newChat: {
        title: 'Seisiún nua',
        detail: 'Tosaigh seisiún úr'
      },
      settings: {
        title: 'Socruithe',
        detail: 'Cumraigh deasc OpenAmer'
      },
      skills: {
        title: 'Cumais',
        detail: 'Scileanna, uirlisí agus freastalaithe MCP'
      },
      messaging: {
        title: 'Teachtaireachtaí',
        detail: 'Socraigh Telegram, Slack, Discord agus tuilleadh'
      },
      artifacts: {
        title: 'Déantáin',
        detail: 'Brabhsáil aschuir ghinte'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Painéal na seisiún',
        detail: 'Cuardaigh, pionnáil agus bainistigh seisiúin'
      },
      system: {
        title: 'Painéal an chórais',
        detail: 'Stádas an gheata, logaí, atosaigh/nuashonraigh'
      },
      usage: {
        title: 'Painéal úsáide',
        detail: 'Gníomhaíocht tócan, costas agus scileanna'
      }
    },
    providerNavigate: 'Nascleanúint',
    providerSessions: 'Seisiúin',
    refresh: 'Athnuaigh',
    refreshing: 'Ag athnuachan...',
    noResults: 'Níor aimsíodh aon torthaí comhoiriúnacha.',
    pinSession: 'Pionnáil seisiún',
    unpinSession: 'Díphionnáil seisiún',
    exportSession: 'Easpórtáil seisiún',
    deleteSession: 'Scrios seisiún',
    noSessions: 'Níl aon seisiún fós.',
    gatewayRunning: 'Geata teachtaireachtaí ag rith',
    gatewayStopped: 'Geata teachtaireachtaí stoptha',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Seisiúin ghníomhacha ${count}`,
    restartGateway: 'Atosaigh geata',
    gatewayRestartFailed: 'Theip ar atosú an gheata.',
    updateOpenAmer: 'Nuashonraigh OpenAmer',
    actionRunning: 'ag rith',
    actionDone: 'déanta',
    actionFailed: 'teipthe',
    actionStartedWaiting: 'Tosaíodh gníomh, ag fanacht le stádas...',
    loadingStatus: 'Ag lódáil an stádais...',
    recentLogs: 'Logaí le déanaí',
    noLogs: 'Níor lódáladh aon logaí fós.',
    days: count => `${count}l`,
    statSessions: 'Seisiúin',
    statApiCalls: 'Glaonna API',
    statTokens: 'Comharthaí isteach/amach',
    statCost: 'Costas measta',
    actualCost: cost => `iarbhír ${cost}`,
    loadingUsage: 'Ag lódáil úsáide...',
    noUsage: period => `Níl aon úsáid le ${period} lá anuas.`,
    retry: 'Athtriail',
    dailyTokens: 'Tocain laethúla',
    input: 'ionchur',
    output: 'aschur',
    noDailyActivity: 'Níl aon ghníomhaíocht laethúil.',
    topModels: 'Príomh-mhúnlaí',
    noModelUsage: 'Níl aon úsáid mhúnla fós.',
    topSkills: 'Príomhscileanna',
    noSkillActivity: 'Níl aon ghníomhaíocht scileanna fós.',
    actions: count => `${count} actions`,
    logFile: 'Comhad loga',
    logLevel: 'Leibhéal',
    logSearchPlaceholder: 'Scag línte loga...',
    maintenance: {
      runOps: 'Diagnóisic',
      doctor: 'Rith an dochtúir',
      doctorDesc: 'Seiceáil sláinte an suiteála, an chumraíochta agus na soláthraithe',
      securityAudit: 'Iniúchadh slándála',
      securityAuditDesc: 'Scanáil cumraíocht agus scileanna le haghaidh socruithe riosca',
      backup: 'Cruthaigh cúltaca',
      backupDesc: 'Zip cumraíocht, cuimhní, scileanna agus seisiúin',
      debugShare: 'Comhroinn dífhabhtaithe',
      debugShareDesc: 'Uaslódáil tuarascáil fholaithe + logaí, faigh naisc inroinnte (scriostar go huathoibríoch i 6h)',
      debugShareRunning: 'Ag uaslódáil tuarascála dífhabhtaithe...',
      debugShareLinks: 'Naisc roinnte',
      debugShareFailed: 'Theip ar chomhroinnt dífhabhtaithe',
      copyLink: 'Cóipeáil nasc',
      linkCopied: 'Nasc cóipeáilte',
      curator: 'Coimeádóir scileanna',
      curatorDesc: 'Athbhreithniú cúlra a chartlannaíonn scileanna as dáta cruthaithe ag gníomhairí',
      curatorPaused: 'Sosaithe',
      curatorActive: 'Gníomhach',
      curatorDisabled: 'Díchumasaithe',
      curatorLastRun: when => `An rith deireanach ${when}`,
      curatorNeverRan: 'Níor ritheadh riamh',
      pause: 'Sos',
      resume: 'Atosaigh',
      runNow: 'Rith anois',
      memoryData: 'Sonraí cuimhne',
      memoryDataDesc: 'Comhaid chuimhne ionsuite a instealltar i ngach seisiún',
      memoryProvider: name => `Soláthraí gníomhach: ${name}`,
      builtinMemory: 'ionsuite',
      memoryFile: 'Cuimhne gníomhaire (MEMORY.md)',
      userFile: 'Próifíl úsáideora (USER.md)',
      bytes: size => size,
      empty: 'folamh',
      resetMemory: 'Athshocraigh cuimhne',
      resetUser: 'Athshocraigh próifíl',
      resetAll: 'Athshocraigh an dá cheann',
      resetConfirm: target => `Scrios ${target}? Ní féidir é seo a chealú.`,
      resetDone: files => `Scriosadh ${files}.`,
      resetFailed: 'Theip ar athshocrú na cuimhne',
      actionStarted: name => `Thosaigh ${name} — ag leanúint an loga...`,
      actionFailed: name => `Theip ar ${name} tosú`,
      running: 'Ag rith...',
      viewLog: 'Loga gníomhaíochta'
    }
  },
  messaging: {
    search: 'Cuardaigh teachtaireachtaí...',
    loading: 'Ag lódáil ardán teachtaireachta...',
    loadFailed: 'Theip ar ardáin teachtaireachta a lódáil',
    states: {
      connected: 'Ceangailte',
      connecting: 'Ag ceangal',
      disabled: 'Díchumasaithe',
      fatal: 'Earráid',
      gateway_stopped: 'Stopadh an gheata teachtaireachta',
      not_configured: 'Socrú ag teastáil',
      pending_restart: 'Atosú de dhíth',
      retrying: 'Ag atriail',
      startup_failed: 'Theip ar an tosú'
    },
    unknown: 'Anaithne',
    hintPendingRestart: 'Atosaigh an geata ón mbarra stáitis chun an athrú seo a chur i bhfeidhm.',
    hintGatewayStopped: 'Tosaigh an geata ón mbarra stáitis chun ceangal a dhéanamh.',
    credentialsSet: 'Dintiúir leagtha',
    needsSetup: 'Teastaíonn cumraíocht',
    gatewayStopped: 'Geata teachtaireachtaí stoptha',
    getCredentials: 'Faigh do dintiúir',
    openSetupGuide: 'Oscail an treo cumraíochta',
    required: 'Riachtanach',
    recommended: 'Molta',
    advanced: count => `Ard (${count})`,
    noTokenNeeded:
      'Ní bhraitheann an ardán seo token anseo. Bain úsáid as an treo cumraíochta thuas, ansin éasaigh é thíos.',
    enabled: 'Cumasaithe',
    disabled: 'Díchumasaithe',
    unsavedChanges: 'Athruithe neamhsábháilte',
    saving: 'Á shábháil...',
    saveChanges: 'Sábháil athruithe',
    saved: 'Sábháilte',
    replaceValue: 'Cuir an luach reatha ina n-áit',
    openDocs: 'Oscail na doiciméid',
    clearField: key => `Glan ${key}`,
    enableAria: name => `Cumasaigh ${name}`,
    disableAria: name => `Díchumasaigh ${name}`,
    platformEnabled: name => `${name} cumasaithe`,
    platformDisabled: name => `${name} díchumasaithe`,
    restartToApply: 'Tiocfaidh an t-athrú seo i bhfeidhm tar éis an geata a atosú.',
    setupSaved: name => `Sábháladh socrú ${name}`,
    restartToReconnect: 'Tiocfaidh na dintiúirí nua i bhfeidhm tar éis an geata a atosú.',
    keyCleared: key => `Glanadh ${key}`,
    setupUpdated: name => `Nuashonraíodh socrú ${name}.`,
    failedUpdate: name => `Theip ar nuashonrú ${name}`,
    failedSave: name => `Theip ar shábháil ${name}`,
    failedClear: key => `Theip ar ghlanadh ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Comhartha róbait',
        help: 'Cruthaigh bot le @BotFather, ansin cuir an token a thugann sé duit anseo.',
        placeholder: 'Cuir token bot Telegram anseo'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID'anna úsáideoir Telegram ceadaithe",
        help: "Molta. ID'anna uimhreacha scartha le commas ó @userinfobot. Gan é seo, féachann aon duine DM a sheoladh chuig do bot."
      },
      TELEGRAM_PROXY: {
        label: 'URL seachfhreastalaí',
        help: 'Tá sé seo riachtanach amháin ar líonraí ina bhfuil Telegram coscthe'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Comhartha róbait',
        help: 'Cruthaigh iarratas i bPortáil Forbróra Discord, cuir bot leis, ansin cuir an token a bhaineann leis anseo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID'anna úsáideoir Discord ceadaithe",
        help: "Molta. ID'anna úsáideoir Discord scartha le commas."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stíl freagra',
        help: 'first, all, nó off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ceadaigh gach úsáideoir Discord',
        help: 'Le haghaidh forbartha amháin. Nuair a bhíonn sé seo fíor, féachann aon duine DM a sheoladh chuig an bot gan liosta ceadú.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID cainéal baile',
        help: 'Cainéal ina sheolann an bot teachtaireachtaí próactacha (tascanna cron, meabhrúcháin).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ainm cainéal baile',
        help: 'Ainm taispeála don chainéal baile i logaí agus torthaí staidise'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ceadaigh gach úsáideoir iMessage',
        help: 'Nuair a bhíonn sé seo fíor, léim thar liosta ceadú BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ceadaigh gach úsáideoir Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Cainéal baile'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ceadaigh gach úsáideoir QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Cainéal baile QQ',
        help: 'Cainéal nó grúpa bunriamh le haghaidh seoladh cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ainm príomhchainéil QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Comhartha róbait Slack',
        help: 'Úsáid an token bota ó OAuth & Permissions tar éis d’aip Slack a shuiteáil.',
        placeholder: 'Greamaigh token bota Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aip Slack',
        help: 'Úsáid an token ar leibhéal an aip atá riachtanach do Socket Mode.',
        placeholder: 'Greamaigh token aip Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDanna úsáideora Slack ceadaithe',
        help: 'Molta. IDanna úsáideora Slack scartha le camóga.'
      },
      MATTERMOST_URL: {
        label: 'URL freastalaí',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Comhartha róbait'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDanna úsáideora ceadaithe',
        help: 'Molta. IDanna úsáideora Mattermost scartha le camóga.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL freastalaí baile',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token rochtana'
      },
      MATRIX_USER_ID: {
        label: 'ID úsáideora bota',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDanna úsáideora Matrix ceadaithe',
        help: 'Molta. IDanna úsáideora scartha le camóga i bhformáid @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL droichid Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL droichid REST signal-cli atá ag rith.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Uimhir ghutháin',
        help: 'An uimhir atá cláraithe le do dhroichead signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Úsáideoirí Signal ceadaithe',
        help: 'Molta. Aitheantóirí Signal scartha le camóga.'
      },
      WHATSAPP_ENABLED: {
        label: 'Cumasaigh droichead WhatsApp',
        help: 'Socraítear go huathoibríoch é leis an lasc thíos. Ná bain leis mura bhfuil a fhios agat go bhfuil sé de dhíth ort.'
      },
      WHATSAPP_MODE: {
        label: 'Mód droichid'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Úsáideoirí WhatsApp ceadaithe',
        help: 'Molta. Uimhreacha gutháin nó IDanna WhatsApp scartha le camóga.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cuardaigh webhooks...',
    loading: 'Ag lódáil webhooks...',
    loadFailed: 'Theip ar lódáil webhooks',
    subscriptions: (count: number) => `Síntiúis (${count})`,
    hint: "Athlódáiltear athruithe síntiúis go beo nuair a bhíonn an glacadóir ag rith. Diúltaíonn síntiúis dhíchumasaithe d'imeachtaí teacht isteach.",
    empty: 'Níl aon síntiúis webhook ann fós.',
    disabledTitle: 'Glacadóir webhook díchumasaithe',
    disabledBody:
      'Is ardán geata ar leith iad webhooks. Cumasaigh anseo iad chun imeachtaí HTTP teacht isteach a ghlacadh; ní bhíonn cainéil chomhrá de dhíth ach amháin nuair a sheachadann síniú chuig Telegram, Discord, Slack nó cainéal eile.',
    enable: 'Cumasaigh webhooks',
    enabling: 'Ag cumasú...',
    enabled: (name: string) => `Cumasaithe: "${name}"`,
    disabled: (name: string) => `Díchumasaithe: "${name}"`,
    enableRow: 'Cumasaigh',
    disableRow: 'Díchumasaigh',
    delete: 'Scrios',
    deleting: 'Ag scriosadh...',
    deleted: 'Scriosadh an webhook',
    deleteTitle: 'Scrios webhook',
    deleteDescPrefix: 'Bainfidh sé seo go buan ',
    deleteDescSuffix: '. Ní féidir é seo a chealú.',
    deleteFailed: (name: string) => `Theip ar scriosadh "${name}"`,
    toggleFailed: (name: string) => `Theip ar nuashonrú "${name}"`,
    newSubscription: 'Síntiús nua',
    restarting: 'Ag atosú an gheata...',
    restartNeeded:
      'Tá na webhooks cumasaithe, ach ní mór an geata a atosú fós sula bhféadfaidh an glacadóir teacht ar líne.',
    restartGateway: 'Atosaigh an geata',
    restartingGateway: 'Ag atosú...',
    restartFailed: (detail: string) => `Theip ar atosú an gheata${detail}`,
    enabledRestarting: 'Webhooks cumasaithe; ag atosú an gheata...',
    all: '(uile)',
    deliverOnly: 'seachadadh amháin',
    createdTitle: 'Síntiús cruthaithe',
    createdSecretHint: 'Cóipeáil an rún anois — ní thaispeántar ach uair amháin é.',
    webhookUrl: 'URL Crúca Gréasáin',
    secretOnce: 'Rún (taispeántar uair amháin)',
    done: 'Déanta',
    fieldName: 'Ainm',
    fieldNamePlaceholder: 'm.sh. github-push',
    fieldDescription: 'Cur síos',
    fieldDescriptionPlaceholder: 'Cad a dhéanann an webhook seo (roghnach)',
    fieldEvents: 'Imeachtaí',
    fieldEventsPlaceholder: 'scartha le camóga, fág folamh le haghaidh gach rud',
    fieldSkills: 'Scileanna',
    fieldSkillsPlaceholder: 'ainmneacha scileanna scartha le camóga (roghnach)',
    fieldDeliver: 'Seachadadh chuig',
    fieldDeliverOnly: 'Seachad an t-ualach amháin',
    fieldPrompt: 'Leid',
    fieldPromptPlaceholder: 'Treoracha don ghníomhaire nuair a spreagtar an webhook seo (roghnach)',
    nameRequired: 'Ainm riachtanach',
    create: 'Cruthaigh',
    creating: 'Ag cruthú...',
    created: 'Cruthaithe',
    createFailed: (detail: string) => `Theip ar chruthú: ${detail}`,
    copy: 'Cóipeáil',
    deliverOptions: {
      log: 'Loga',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ríomhphost',
      github_comment: 'Trácht GitHub'
    }
  },
  profiles: {
    close: 'Dún próifílí',
    nameHint: 'Litreacha beaga, digití, fleiscíní agus fostríoca. Caithfidh sé tosú le litir nó digit.',
    title: 'Próifílí',
    count: count => `${count} ${count === 1 ? 'próifíl' : 'próifílí'}`,
    search: 'Cuardaigh próifílí...',
    loading: 'Ag lódáil próifílí...',
    newProfile: 'Próifíl nua',
    allProfiles: 'Gach próifíl',
    showAllProfiles: 'Taispeáin gach próifíl',
    switchToProfile: name => `Athraigh go ${name}`,
    manageProfiles: 'Bainistigh próifílí…',
    actionsFor: name => `Gníomhartha do ${name}`,
    color: 'Dath…',
    colorFor: name => `Dath ar ${name}`,
    setColor: color => `Socraigh dath ${color}`,
    autoColor: 'Uath',
    noProfiles: 'Níl próifílí ar bith fós.',
    selectPrompt: 'Roghnigh próifíl chun a chuid sonraí a fheiceáil.',
    refresh: 'Athnuigh na próifílí',
    refreshing: 'Prófílí á n-athnuadh',
    default: 'réamhshocrúite',
    skills: count => `${count} ${count === 1 ? 'scil' : 'scileanna'}`,
    env: 'timpeallacht',
    defaultBadge: 'Réamhshocrúite',
    rename: 'Athainmnigh',
    renameMenu: 'Athainmnigh…',
    editSoul: 'Cuir SOUL.md in eagar…',
    copySetup: 'Cóipeáil an tsocraíochta',
    copying: 'Á chóipeáil...',
    modelLabel: 'Samhl',
    skillsLabel: 'Scileanna',
    notSet: 'Gan chur',
    soulDesc: 'An t-iomprómt córais agus treoracha pearsanta atá ionsuiteáilte sa phróifíl seo.',
    soulOptional: 'roghnach',
    soulPlaceholder: mode => `An leid chórais / pearsa don phróifíl seo.
Fág bán é chun réamhshocrú ${mode} a choinneáil.`,
    soulPlaceholderCloned: 'clónáilte',
    soulPlaceholderEmpty: 'folamh',
    unsavedChanges: 'Athruithe neamhshábháilte',
    loadingSoul: 'Ag lódáil SOUL.md...',
    emptySoul: 'SOUL.md folamh — tosaigh ag scríobh na pearsan...',
    saving: 'Ag sábháil...',
    saveSoul: 'Sábháil SOUL.md',
    deleteTitle: 'Scrios próifíl?',
    deleteDescPrefix: 'Scriosfaidh sé seo ',
    deleteDescMid: ' agus bainfidh sé a ',
    deleteDescSuffix: ' eolaire. Ní féidir é seo a chur ar ceal.',
    deleting: 'Scriosadh...',
    createDesc: 'Is éagartha neamhspleáchá iad na próifíla OpenAmer: cumraí, scileanna agus SOUL.md dathánacha.',
    nameLabel: 'Ainm',
    cloneFrom: 'Clónáil ó',
    cloneFromNone: 'Ceann ar bith (bán)',
    cloneFromDesc: 'Coplaíonn cumraí, scileanna agus SOUL.md ó an bpróifíl foinse roghnaithe.',
    cloneFromDefault: 'Clónáil ó réimte réamhshocraithe',
    cloneFromDefaultDesc: 'Coplaigh cumraí, scileanna agus SOUL.md ó do réimte réamhshocraithe.',
    invalidName: hint => `Ainm neamhbhailí. ${hint}`,
    nameRequired: 'Tá ainm riachtanach.',
    creating: 'Cruthaithe...',
    createAction: 'Cruthaigh próifíl',
    renameTitle: 'Athainmnigh próifíl',
    renameDescPrefix: 'Athainmniú nuashonraíonn eolaire an phróifíl agus aon scríbht fillte in ',
    renameDescSuffix: '.',
    newNameLabel: 'Ainm nua',
    renaming: 'Athainmniú...',
    created: 'Próifíl cruthaithe',
    renamed: 'Próifíl athainmnithe',
    deleted: 'Próifíl scriosta',
    setupCopied: 'Cóipeáladh ordú socraithe',
    soulSaved: 'Sábháileadh SOUL.md',
    failedLoad: 'Theip ar lódáil próifílí',
    failedDelete: 'Theip ar scriosadh próifíle',
    failedCopy: 'Theip ar chóipeáil ordú socraithe',
    failedLoadSoul: 'Theip ar lódáil SOUL.md',
    failedSaveSoul: 'Theip ar shábháil SOUL.md',
    failedCreate: 'Theip ar chruthú próifíle',
    failedRename: 'Theip ar athainmniú próifíle'
  },
  cron: {
    close: 'Dún cron',
    title: 'Tascanna sceidealta',
    count: count => `${count} ${count === 1 ? 'jab' : 'jabanna'}`,
    search: 'Cuardaigh tascanna cron...',
    loading: 'Ag lódáil tascanna cron...',
    states: {
      enabled: 'cumasaithe',
      scheduled: 'sceidealta',
      running: 'ag rith',
      paused: 'sosaithe',
      disabled: 'díchumasaithe',
      error: 'earráid',
      completed: 'críochnaithe'
    },
    deliveryLabels: {
      local: 'An deasc seo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ríomhphost'
    },
    scheduleLabels: {
      daily: 'Laethúil',
      weekdays: 'Laethanta seachtaine',
      weekly: 'Seachtainiúil',
      monthly: 'Míthúil',
      hourly: 'Uair go chéile',
      'every-15-minutes': 'Gach 15 nóiméad',
      custom: 'Saincheaptha'
    },
    scheduleHints: {
      daily: 'Gach lá ag 9:00 AM',
      weekdays: 'Luan go hAoine ag 9:00 AM',
      weekly: 'Gach Luan ag 9:00 AM',
      monthly: 'An chéad lá de gach mí ag 9:00 AM',
      hourly: 'Ag tús gach uair',
      'every-15-minutes': 'Gach 15 nóiméad',
      custom: 'Coinseáil Cron nó teanga nádúrtha'
    },
    days: {
      '0': 'Domhnach',
      '1': 'Luan',
      '2': 'Máirt',
      '3': 'Céadaoin',
      '4': 'Déardaoin',
      '5': 'Aoine',
      '6': 'Satharn',
      '7': 'Dé Domhnaigh'
    },
    dayFallback: value => `lá ${value}`,
    everyDayAt: time => `Gach lá ag ${time}`,
    weekdaysAt: time => `Laethanta seachtaine ag ${time}`,
    everyDayOfWeekAt: (day, time) => `Gach ${day} ag ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Míosúil ar lá ${dayOfMonth} ag ${time}`,
    topOfHour: 'Ag tús gach uair',
    everyHourAt: minute => `Gach uair ag :${minute}`,
    newCron: 'Cron nua',
    emptyDescNew:
      'Sceidealaigh leid le rith ar shloinneadh cron. Rithfidh OpenAmer é agus seolfaidh sé torthaí chuig an gceann scríbe a roghnaíonn tú.',
    emptyDescSearch: 'Bain triail as cuardach níos leithne.',
    emptyTitleNew: 'Níl aon tasc sceidealta fós',
    emptyTitleSearch: 'Níl aon mheaitseáil',
    last: 'Deireanach:',
    next: 'Ar aghaidh:',
    noRuns: 'Níl aon rith fós',
    manage: 'Bainistigh',
    showRuns: 'Taispeáin rithe',
    hideRuns: 'Folaigh rithe',
    runHistory: 'Stair rithe',
    actionsFor: title => `Gníomhartha do ${title}`,
    actionsTitle: 'Gníomhartha tasc cron',
    resume: 'Atosaigh cron',
    pause: 'Cuir cron ar sos',
    resumeTitle: 'Atosaigh',
    pauseTitle: 'Sos',
    triggerNow: 'Spreag anois',
    edit: 'Cuir cron in eagar',
    deleteTitle: 'Scrios tasc cron?',
    deleteDescPrefix: 'Bainfidh sé seo ',
    deleteDescSuffix: ' go buan. Stopfaidh sé ag spreagadh láithreach.',
    deleting: 'Ag scrios...',
    resumed: 'Atosaíodh cron',
    paused: 'Cron curtha ar sos',
    triggered: 'Cron spreagtha',
    deleted: 'Cron scriosta',
    created: 'Cron cruthaithe',
    updated: 'Cron nuashonraithe',
    failedLoad: 'Níorbh fhéidir cron-tascanna a lódáil',
    failedUpdate: 'Níorbh fhéidir cron-tasc a nuashonrú',
    failedTrigger: 'Níorbh fhéidir cron-tasc a spreagadh',
    failedDelete: 'Níorbh fhéidir cron-tasc a scriosadh',
    failedSave: 'Níorbh fhéidir cron-tasc a shábháil',
    editTitle: 'Cuir cron-tasc in eagar',
    createTitle: 'Job cron nua',
    editDesc:
      'Nuashálaigh an sceideal, an luach, nó an sprioc seolta. Beidh na hathruithe i bhfeidhm an chéad rith eile.',
    createDesc:
      'Sceideal luach chun rith go huathoibríoch. Úsáid sintacs cron nó frása nádúrtha cosúil le "gach 15 nóiméad".',
    nameLabel: 'Ainm',
    namePlaceholder: 'Bríseáil na maidine',
    promptLabel: 'Leid',
    promptPlaceholder:
      'Déan achoimre ar mo shnáitheanna neamhléite Slack agus seol chugam trí ríomhphost an 5 is fearr...',
    frequencyLabel: 'Minéalach',
    deliverLabel: 'Seol chuig',
    deliverNeedsHomeChannel: 'soc channel baile ar dtús',
    modelLabel: 'Samhail',
    modelDefault: 'Réamhlíon (samhail ghlobálach)',
    customScheduleLabel: 'Sceideal pearsanaithe',
    customPlaceholder: '0 9 * * * nó laethanta na seachtaine ag 9am',
    customHint: ' expedite cron, nó frásaí cosúil le "gach uair" nó "laethanta na seachtaine ag 9am".',
    optional: 'Roghnach',
    promptRequired: 'Tá an luach riachtanach.',
    promptScheduleRequired: 'Tá an luach agus an sceideal riachtanach.',
    scheduleRequired: 'Tá an sceideal riachtanach.',
    scriptOnlyEditHint: 'Job script amháin (gan luach AI). Id job:',
    saveChanges: 'Sábháilna athruithe',
    createAction: 'Cruthaigh cron',
    tabs: {
      jobs: 'Tascanna',
      blueprints: 'Pláinteoirí'
    },
    blueprints: {
      tab: 'Pláinteoirí',
      startFrom: 'Tosaigh ó',
      custom: 'Saincheaptha',
      subtitle: 'Uathoibrithe réamhdhéanta',
      dialogDesc: 'Comhlánaigh na sonraí agus sceidealaigh é.',
      scheduleIt: 'Sceidealaigh é',
      scheduling: 'Á sceidealú...',
      scheduled: 'Scáthphlean sceidealaithe',
      loading: 'Ag luchtú gormchlónna...',
      failedLoad: 'Níorbh fhéidir gormchlónna a lódáil',
      emptyTitle: 'Níl aon ghormchló ar fáil',
      emptyDesc: 'Níl aon ghormchló uathoibrithe ar fáil ar an gcúlpháirt seo.'
    },
    runOk: 'Ceart go leor',
    runFailed: 'Theip'
  },
  artifacts: {
    search: 'Cuardaigh déantáin...',
    refresh: 'Athnuaigh déantáin',
    refreshing: 'Ag athnuachan déantán',
    indexing: 'Ag innéacsú déantán seisiúin le déanaí',
    tabAll: 'Uile',
    tabImages: 'Íomhánna',
    tabFiles: 'Comhaid',
    tabLinks: 'Naisc',
    noArtifactsTitle: 'Níor aimsíodh aon déantán',
    noArtifactsDesc: 'Taispeánfar íomhánna ginte agus aschuir chomhad anseo de réir mar a chruthaíonn seisiúin iad.',
    failedLoad: 'Níorbh fhéidir déantáin a lódáil',
    openFailed: 'Theip ar oscailt',
    itemsImage: 'íomhánna',
    itemsLink: 'naisc',
    itemsFile: 'comhaid',
    itemsGeneric: 'míreanna',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} as ${total}`,
    goToPage: (itemLabel, page) => `Téigh go dtí ${itemLabel} leathanach ${page}`,
    colTitleLink: 'Teideal an naisc',
    colTitleFile: 'Ainm',
    colTitleDefault: 'Teideal / ainm',
    colLocationLink: 'URL',
    colLocationFile: 'Cosán',
    colLocationDefault: 'Suíomh',
    colSession: 'Seisiún',
    kindImage: 'íomhá',
    kindFile: 'comhad',
    kindLink: 'nasc',
    chat: 'Comhrá',
    copyUrl: 'Cóipeáil URL',
    copyPath: 'Cóipeáil cosán'
  },
  sidebar: {
    nav: {
      'new-session': 'Seisiún nua',
      skills: 'Cumais',
      messaging: 'Teachtaireachtaí',
      artifacts: 'Déantáin'
    },
    searchAria: 'Cuardaigh seisiúin',
    searchPlaceholder: 'Cuardaigh seisiúin…',
    clearSearch: 'Glan an cuardach',
    noMatch: query => `Níl aon seisiún ag teacht le “${query}”.`,
    results: 'Torthaí',
    pinned: 'Pionnáilte',
    sessions: 'Seisiúin',
    cronJobs: 'Poist cron',
    groupAriaGrouped: 'Taispeáin seisiúin mar aonliosta',
    groupAriaUngrouped: 'Grúpáil seisiúin de réir spás oibre',
    showProjects: 'Taispeáin tionscadail',
    showSessions: 'Taispeáin seisiúin',
    groupTitleGrouped: 'Díghrúpáil seisiúin',
    groupTitleUngrouped: 'Grúpáil de réir spás oibre',
    allPinned: 'Tá gach rud anseo pionnáilte. Díphionnáil comhrá chun é a thaispeáint sna cinn is déanaí.',
    shiftClickHint: 'Shift-cliceáil ar chomhrá chun é a phionnáil',
    noWorkspace: 'Gan spás oibre',
    noProject: 'Gan tionscadal',
    projectEmpty: 'Níl aon seisiún fós',
    noSessions: 'Níl aon seisiún fós',
    projects: {
      sectionLabel: 'Tionscadail',
      newButton: 'Tionscadal nua',
      createTitle: 'Tionscadal nua',
      createDesc: 'Ainmnigh spás oibre agus cuir fillteán amháin nó níos mó leis.',
      renameTitle: 'Athainmnigh tionscadal',
      addFolderTitle: 'Cuir fillteán leis',
      namePlaceholder: 'm.sh. Skunkworks',
      foldersLabel: 'Fillteáin',
      ideaLabel: 'Smaoineamh',
      ideaPlaceholder: 'Cad faoi atá an tionscadal seo? (sábháilte in IDEA.md)',
      ideaGenerate: 'Gin smaoineamh',
      ideaGenerating: 'Á ghiniúint…',
      ideaShuffle: 'Suaith teimpléid',
      noFolders: 'Níl aon fhillteán curtha leis fós.',
      addFolder: 'Cuir fillteán leis',
      primaryBadge: 'príomhúil',
      removeFolder: 'Bain',
      create: 'Cruthaigh',
      menu: 'Gníomhartha tionscadail',
      menuRename: 'Athainmnigh',
      menuAppearance: 'Dealramh',
      noColor: 'Gan dath',
      menuAddFolder: 'Cuir fillteán leis',
      menuSetActive: 'Déan gníomhach',
      menuDelete: 'Scrios',
      reveal: 'Taispeáin san fhillteán',
      copyPath: 'Cóipeáil an chonair',
      removeFromSidebar: 'Folaigh ón tslíbhar',
      createFailed: 'Níorbh fhéidir tionscadal a chruthú',
      staleBackend:
        'Nuashonraigh inneall cúil OpenAmer chun tionscadail a chruthú — tá d’inneall cúil níos sine ná an aip deisce seo (Socruithe → Nuashonruithe → Inneall cúil).',
      deleteConfirm:
        'Baineann sé seo an tionscadal sábháilte ó OpenAmer. Fanann comhaid, stórais git agus crainn oibre gan athrú.',
      startWork: 'Crann oibre nua',
      newWorktreeTitle: 'Crann oibre nua',
      newWorktreeDesc: 'Ainmnigh an brainse don chrann oibre seo.',
      branchPlaceholder: 'm.sh. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cuardaigh brainsí…',
      baseBranchNone: 'Níor aimsíodh aon bhrainsí',
      startWorkFailed: 'Níorbh fhéidir crann oibre a chruthú',
      convertBranch: 'Tiontaigh brainse…',
      convertBranchTitle: 'Tiontaigh brainse',
      convertBranchDesc: 'Oscail craigí complementary, nó cruthaigh crann-obair do chraig saor.',
      convertBranchPlaceholder: 'Cuardaigh craigí…',
      convertBranchInstead: 'Athraigh craig existing',
      branchOpenExisting: 'Oscail',
      branchSwitchHome: 'athraigh baile',
      branchCreateWorktree: 'crann-obair nua',
      branchesLoading: 'Ag lódáil craigí…',
      noBranches: 'Níor aimsíodh aon chraig',
      removeWorktree: 'Bain crann-obair',
      removeWorktreeFailed: 'Ní féidir crann-obair a bhaint (athruithe gan a bheith curtha in iúl?)',
      removeWorktreeConfirm:
        'Bain é as git (scriosann sé catalog crann-obair; fanann an craig), nó foghnaigh an ráine as an gcónaire agus fág an crann-obair ar anndisc.',
      removeWorktreeDirty:
        'Tá athruithe gan a bheith curtha in iúl sa chrann-obair seo. Bain é go fórsa (scriosann sé na hathruithe sin), nó foghnaigh an ráine agus fág é ar anndisc.',
      forceRemove: 'Bain go fórsa',
      enter: label => `Oscail ${label}`,
      reorder: label => `Athraigh ord ${label}`,
      toggle: label => `Athraigh seisiúin ${label}`,
      back: 'Gach tionscadal'
    },
    newSessionIn: label => `Seisiún nua i ${label}`,
    showMoreIn: (count, label) => `Show ${count} more in ${label}`,
    loading: 'Ag lódáil…',
    loadMore: 'Luchtaigh tuilleadh',
    loadCount: step => `Luchtaigh ${step} eile`,
    row: {
      pin: 'Pionnáil',
      unpin: 'Díphionnáil',
      copyId: 'Cóipeáil ID',
      export: 'Easpórtáil',
      branchFrom: 'Brainse',
      rename: 'Athainmnigh',
      archive: 'Cartlannaigh',
      newWindow: 'Fuinneog nua',
      hideTabBar: 'Folaigh barra na gcluaisíní',
      openInNewTab: 'Oscail i gcluaisín nua',
      openInSplit: 'Oscail i scoilteadh',
      copyIdFailed: 'Níorbh fhéidir ID an tseisiúin a chóipeáil',
      actionsFor: title => `Gníomhartha do ${title}`,
      sessionActions: 'Gníomhartha seisiúin',
      sessionRunning: 'Seisiún ag rith',
      needsInput: 'Teastaíonn d’ionchur',
      waitingForAnswer: 'Ag fanacht le do fhreagra',
      finishedUnread: 'Críochnaithe — neamhléite',
      backgroundRunning: 'Tá tasc cúlra ag rith',
      handoffOrigin: platform => `Seoltha ó ${platform}`,
      ownedByProfile: profile => `Próifíl: ${profile}`,
      renamed: 'Athainmnithe',
      renameFailed: 'Éirigh athainmnú',
      renameTitle: 'Seansún athainmnú',
      renameDesc: 'Tug an teideal seo don chat. Fág follaing chun a ghlanadh.',
      untitledPlaceholder: 'Seisiún gan teideal',
      untitledChat: id => `Comhrá ${id}`,
      ageNow: 'anois',
      ageDay: 'l',
      ageHour: 'u',
      ageMin: 'nóim'
    },
    dateDivider: {
      today: 'Níos luaithe inniu',
      yesterday: 'Inné',
      thisWeek: 'Níos luaithe an tseachtain seo',
      lastWeek: 'An tseachtain seo caite',
      thisMonth: 'Níos luaithe an mhí seo'
    }
  },
  composer: {
    message: 'Teachtaireacht',
    wakingProfile: profile => `Ag dúiseacht ${profile}…`,
    placeholderStarting: 'Ag tosú OpenAmer...',
    placeholderReconnecting: 'Ag athnascadh le OpenAmer…',
    placeholderFollowUp: 'Seol leantach',
    newSessionPlaceholders: [
      'Cad atá á thógáil againn?',
      'Tabhair tasc do OpenAmer',
      'Cad atá ar intinn agat?',
      'Déan cur síos ar a bhfuil uait',
      'Cad ba cheart dúinn a dhéanamh?',
      'Fiafraigh aon rud',
      'Tosaigh le sprioc'
    ],
    followUpPlaceholders: [
      'Cuir teachtaireacht leanúnaigh',
      'Cuir níos mó comhthéacs',
      'Feabhsaigh an iarratas',
      'Cad an chéad rud eile?',
      'Coimeád dul chun cinn',
      ' pushing níos giorra',
      'Athrhoplaigh nó lean'
    ],
    startVoice: 'Tosaigh comhrá guth',
    queueMessage: 'Cuir teachtaireacht sa chéile',
    steer: 'Stéir an rún reatha',
    stop: 'Stad',
    send: 'Seol',
    speaking: 'Ag labhairt',
    transcribing: 'Ag tráscripteáil',
    thinking: 'Ag smaoineamh',
    muted: 'Ciú',
    listening: 'Ag éisteacht',
    muteMic: 'Múch micreafón',
    unmuteMic: 'Leasaigh micreafón',
    stopListening: 'Stop ag éisteacht agus seol',
    stopShort: 'Stad',
    endConversation: 'Críochnaigh comhrá glaoise',
    endShort: 'Críochnaigh',
    stopDictation: 'Stop diktáid',
    transcribingDictation: 'Tá diktáid á thrascríobh',
    voiceDictation: 'Diktáid glaoise',
    speakReplies: 'Léigh freagraí go gutach',
    stopSpeakingReplies: 'Stop ag léamh freagraí go gutach',
    lookupLoading: 'Ag lorg…',
    lookupNoMatches: 'Níl aon mhacalla.',
    lookupTry: 'Bain triail as',
    lookupOr: 'nó',
    commonCommands: 'Orduithe coitianta',
    hotkeys: 'Akeysí',
    helpFooter: 'oscailtear an painel iomlán · backspace dúnann',
    commandDescs: {
      '/help': 'liosta iomlán orduithe + akeysí',
      '/clear': 'tosaigh seisiún nua',
      '/resume': 'atosaigh seisiún roimhe seo',
      '/details': 'rialú leibéal mhionsonraithe an chóistais',
      '/copy': 'copaigh an roghnú nó teachtaireacht deireanach an chúnta',
      '/quit': 'fág openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'tagairt comhad, filléad, urls, git',
      'composer.slash': 'paléad orduithe slais',
      'composer.help': 'an cabhair tapa seo (scrios chun é a dhúnadh)',
      'composer.sendNewline': 'seol · Shift+Enter le líne nua',
      'composer.sendQueued': 'seol an chéad seal eile atá sa scódáil',
      'keybinds.openPanel': 'gach aicealt méarchláir',
      'composer.cancel': 'dún an popover · cealaigh an rith',
      'composer.history': 'athshúis an popover / stair'
    },
    attachUrlTitle: 'Nasa URL a nasc',
    attachUrlDesc: 'Beidh OpenAmer ag fáil an leathanach agus é a chur isteach mar chomhthéacs don túr seo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Cuir an URL iomlán isteach, m.sh. ',
    attach: 'Nasc',
    queued: count => `${count} In súil`,
    queuedPaused: count => `${count} Queued — stoptha`,
    attachmentOnly: 'Túr nascáin amháin',
    emptyTurn: 'Babhta folamh',
    attachments: count => `${count} iatás ${count === 1 ? 'ceangaltán' : 'ceangaltáin'}`,
    editingInComposer: 'Ag cur in eagar sa chomhdhéantóir',
    editingQueuedInComposer: 'Ag cur babhta scuaine in eagar sa chomhdhéantóir',
    queueEdit: 'Cuir in eagar',
    queueSendNext: 'Ar aghaidh',
    queueSend: 'Seol',
    queueDelete: 'Scrios',
    queueResume: 'Atosaigh',
    queueResumeTip: 'Curtha ar sos ag Stad — atosaigh ag seoladh na mbabhtaí atá sa scuaine',
    queueStuckTitle: 'Níor seoladh teachtaireacht sa scuaine',
    queueStuckBody:
      'Bhí babhta sa scuaine ag teip ar a sheoladh. Tá sé fós sa scuaine — bain triail eile as a sheoladh.',
    previewUnavailable: 'Níl réamhamharc ar fáil',
    previewLabel: label => `Réamhamharc ${label}`,
    couldNotPreview: label => `Níorbh fhéidir ${label} a réamhamharc`,
    removeAttachment: label => `Bain ${label}`,
    dictating: 'Ag deachtú',
    preparingAudio: 'Ag ullmhú fuaime',
    speakingResponse: 'Freagra á labhairt',
    readingAloud: 'Ag léamh os ard',
    themeSuggestions: 'Moltaí téamaí deisce',
    noMatchingThemes: 'Níl aon téamaí comhoiriúnacha.',
    themeTryPre: 'Triail ',
    themeTryPost: '.',
    attachLabel: 'Ceangail',
    files: 'Comhaid…',
    folder: 'Fillteán…',
    images: 'Íomhánna…',
    pasteImage: 'Greamaigh íomhá',
    url: 'URL…',
    promptSnippets: 'Blúirí leide…',
    tipPre: 'Leid: clóscríobh ',
    tipPost: ' chun comhaid a thagairt go hinlíne.',
    snippetsTitle: 'Blúirí leide',
    snippetsDesc: 'Roghnaigh leid thosaigh le cur sa chomhdhéantóir.',
    dropFiles: 'Scaoil comhaid le ceangal',
    dropSession: 'Scaoil chun an comhrá seo a nascadh',
    snippets: {
      codeReview: {
        label: 'Athbhreithniú cóid',
        description:
          'Iniúch an t-athrú reatha le haghaidh aischéimnithe, cásanna imeallacha caillte, agus tástálacha in easnamh.',
        text: 'Déan athbhreithniú air seo le haghaidh fabhtanna, aischéimnithe, agus tástálacha in easnamh.'
      },
      implementationPlan: {
        label: 'Plean cur chun feidhme',
        description: 'Leag amach cur chuige sula dteagmháiltear le cód ionas go bhfanfaidh an difríocht dírithe.',
        text: 'Déan plean cur chun feidhme gonta sula n-athraítear cód, le do thoil.'
      },
      explainThis: {
        label: 'Mínigh seo',
        description: 'Téigh trí conas a oibríonn an cód roghnaithe agus déan nasc chuig na príomhchomhaid.',
        text: 'Mínigh conas a oibríonn seo agus treoraigh mé chuig na príomhchomhaid, le do thoil.'
      }
    },
    promptLab: {
      title: 'Saotharlann leideanna',
      description: 'Cuardaigh, brabhsáil de réir ábhair, nó sábháil do chuid leideanna féin.',
      searchPlaceholder: 'Aimsigh leideanna',
      saved: 'Leideanna sábháilte',
      savedEmpty: 'Níl aon leid sábháilte fós',
      topicsTitle: 'Ábhair',
      showLess: 'Taispeáin níos lú',
      showMore: 'Taispeáin níos mó',
      filterAll: 'Uile',
      filterCore: 'OpenAmer',
      filterOwn: 'Liomsa',
      empty: 'Níl aon leid ag teacht',
      emptyHint: 'Roghnaigh ábhar eile nó glan an cuardach.',
      newPrompt: 'Leid nua',
      newPromptTitle: 'Teideal',
      newPromptBody: 'Téacs na leide le [ionadaithe]',
      savePrompt: 'Sábháil an leid',
      cancelPrompt: 'Cealaigh',
      bookmark: 'Cuir leabharmharc ar an leid',
      unsavePrompt: 'Bain an leabharmharc',
      removePrompt: 'Scrios an leid',
      suggestedByCore: 'Moltha ag OpenAmer',
      createdByYou: 'Cruthaithe agat',
      insertHint: 'ar leid cuireann sé isteach sa chumadóir é',
      topics: {
        analyze: 'Anailísigh',
        ask: 'Iarr',
        assist: 'Cuir i gcabh',
        followUp: 'Leanbh',
        code: 'Cód',
        create: 'Cruthaigh',
        edit: 'Cuir in eagar',
        learn: 'Foghlaim',
        optimize: 'Optamaigh',
        personalize: 'Pearsonaigh',
        prepare: 'Ullmhúigh',
        troubleshoot: 'Déan diagnóid ar fhadhb'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Déan compáid idir anailis chúntaíte ag AI agus anailis láthairtheoraí le haghaidh [purpose]: neartuithe, pointí dall, agus cathain a bhuaíonn an mhodh é seo.',
          title: 'Déan compáid idir AI agus anailis láthairtheoraí'
        },
        'compare-options': {
          body: 'Liostaigh na buntáiste agus na míbhuantaí de [Option A] agus [Option B] do [project] de réir na gcritéirí céanna, ansin moladh aon cheann acu le cúis.',
          title: 'Déan meá ar roghanna A agus B'
        },
        'compare-history': {
          body: 'Déan compáid ar fhoilíocht [projects or approaches] thar [time range] agus bain na ceachtaí a bhfuil feidhm leo fós.',
          title: 'Déan compáid ar fhoilíocht ó bhí'
        },
        'summarize-differences': {
          body: 'Táblaigh na difríochtaí móra idir [tool 1] agus [tool 2] do [use case]: cumas, costais, iarracht, agus risk.',
          title: 'Táblaigh difríochtaí na n-uirliseí'
        },
        'root-cause': {
          body: 'Anailísigh [symptom] agus dealaigh an cúis bhunathar ón iarmheall. Ainmigh do gach hipitéis an seiceáil a chuirfí i gcoinne.',
          title: 'Dealaigh cúis ó symptom'
        },
        'measure-claim': {
          body: 'Is é mo chuidim [claim]. Sainmhínigh an tomhas beacht a chruthaíonn nó a chuirfí i gcoinne é, ansin déan é agus tuairiscigh an uimhir.',
          title: 'Déan claim ina thomhas'
        },
        'clarify-scope': {
          body: "Sula gcuirtear [task] i bhfeidhm, cuir ceisteanna cúig orm a d'fhreagraí a chuirfí an t-eagar is mó a athrú.",
          title: 'Déan soiléiriú sula dtógann tú'
        },
        'challenge-assumptions': {
          body: 'Liosta gach supóint a dhéanann an plean seo faoi [area]. Cuir marc ar na supóintí fíoraithe agus ar na supóintí speisialta.',
          title: 'Sínigh supóintí fola'
        },
        'whats-missing': {
          body: 'Cad atá ar iarraidh chun [goal] a chríochnú? Ainmnigh na leacáin i bhfianaise, tástálacha, doiciméid agus bainistiú earráidí go roinnte.',
          title: 'Cad atá fós ar iarraidh'
        },
        'decision-record': {
          body: "Scríobh taifead réamhchúrsáide gearr don [decision]: comhthéacs, roghanna, rogha, conas, agus cad a d'athraíonn sé.",
          title: 'Scríobh taifead réamhchúrsáide'
        },
        'second-opinion': {
          body: 'Glac le bheith mar athbhreithnóir cásúil de [plan or code]. Cá bhfuil an t-aistriú is tosaigh, agus cad é an cosaint is íos-aischur?',
          title: 'Faigh tuairim eile'
        },
        'plan-my-day': {
          body: 'Sórtáil an obair oscailte de réir tionchar agus roghnaigh na trí n-ábhar is gá a dhéanamh inniu, le chúis gach ceann.',
          title: 'Pleanáil mo lá'
        },
        'summarize-thread': {
          body: 'Achoimre an conclaice seo: cinntí, ceisteanna oscailte, agus cad a tharlaíonn a thuilleadh. Coinnigh faoi 150 focal.',
          title: 'Achoimre an snámh seo'
        },
        'draft-reply': {
          body: 'Dréagadh freagra do [message] i mo ghuth: gearr, fíor, gan líon. Ainmnigh an aon rud atá fós ag teastáil uainn.',
          title: 'Dréagadh freagra'
        },
        checklist: {
          body: 'Téigh [goal] i gclár seiceála ordaithe le céim fíorú do gach mír, ionas nach féidir aon rud a chomharcadh go críochnaithe gan fhianaise.',
          title: 'Téigh seo i gclár seiceála'
        },
        'meeting-notes': {
          body: 'Téigh na nótaí seo i gníomhachtaí le úinéir agus céim eile, ansin liostaigh cad atá fós gan cinneadh.',
          title: 'Nótaí i gníomhachtaí'
        },
        'resume-work': {
          body: 'Léigh stádas reatha an tionscadail agus abair dom go díreach cá bhfuilimid stop, cad atá fíoraithe, agus an céim seochta.',
          title: 'Lean ort ó áit a stop'
        },
        'find-open-todos': {
          body: 'Cuardaigh an tionscadal seo le TODO, FIXME agus conairí cód leighte, ansin rangáil iad de réir riosca mura bhfuil sé in ann.',
          title: 'Aimsigh críche oscailte'
        },
        'recap-session': {
          body: "Achoimre an seisiún is déanaí ar [topic]: cad a athraigh ar an diosca, cad a d'athraigh ach a d'athraigh, agus cad atá fós ag teastáil le fíorú.",
          title: 'Achoimre an seisiún is déanaí'
        },
        'catch-up-changes': {
          body: 'Taispeáin cad a athraigh sa stór seo ó [date or commit] agus scag na h-athruithe gníomhaíochta ó na hathróga agus formáite.',
          title: 'Léiriú ar na hathruithe'
        },
        'restore-context': {
          body: 'Athchunraigh mo chomhthéacs le haghaidh [task] ón bhailiúchán agus na nótaí: cad a dhéanann sé, conas a thástáiltear, agus cá bhfuil sé ag briseadh go minic.',
          title: 'Athchóirigh mo chomhthéacs'
        },
        'code-review': {
          body: 'Athbhreithnigh an athrú reatha le haghaidh athruithe, cásanna teicniúla caillte agus tástálacha ar iarraidh. Tuairiscigh na fionnachtain de réir an mhéid, le comhad agus líne.',
          title: 'Athbhreithniú cód'
        },
        'implementation-plan': {
          body: 'Scríobh plean iomaíocht roimh ghníomhú ar an gcód: comhaid, ord na hathruithe, rioscaí, agus conas a sheiceáil gach céim.',
          title: 'Plean iomaíocht'
        },
        'explain-this': {
          body: 'Míniú conas a oibríonn sé agus léirigh na comhaid tábhachtacha: point iontrála, sruth sonraí, agus an chuid neamhshonrach.',
          title: 'Míniú ar an gcód seo'
        },
        'write-tests': {
          body: 'Scríobh na tástálacha atá ar iarraidh sa hathrú seo, lena n-áirítear ceann a teipíonn roimh an bhreiseán. Rith iad agus taispeáin an t-aistriúchán.',
          title: 'Scríobh na tástálacha ar iarraidh'
        },
        'find-bug': {
          body: 'Faigh cén fáth a tharlaíonn [symptom]. Cruthaigh iarratas amháin ag am, críochnaigh nó briseadh le measúnú, agus ansin athraigh an cód.',
          title: 'Faigh an botún'
        },
        'tighten-diff': {
          body: 'Laghdaigh an athrú seo go dtí an difrín is lú a réitíonn an fhadhb. Liostaigh cad a fheadhann tú a fhágáil agus cén fáth.',
          title: 'Coinnigh an difrín beag'
        },
        'scaffold-feature': {
          body: 'Scafáil [feature] ó thosú go deireadh: modh sonraí, point iontrála, tástálacha agus doiciméid. Ainmnigh gach comhad a chruthaíonn tú.',
          title: 'Scafáil gné'
        },
        'write-readme': {
          body: 'Scríobh README don tionscadal seo: cad a dhéanann sé, conas é a rith, conas a sheiceáil go bhfuil sé ag obair, agus na teorainneacha atá ar eolas.',
          title: 'Scríobh an README'
        },
        'api-endpoint': {
          body: 'Cuir leagan amach le haghaidh [resource]: seoladh, bailíochtú, cásanna earráide agus tástáil i gcaidreamh le gach cás. Lean na patrúin atá ann.',
          title: 'Cuir leagan amach'
        },
        'ui-component': {
          body: 'Bain úsáid as na prímítí atá ann chun [component] a thógáil: stádas luchtú, folamh, earráid agus lán, chomh maith le rochtain cláirbhóird.',
          title: 'Tóg comhbhrú UI'
        },
        'sample-data': {
          body: 'Giniúint sonraí samplach réaltaí do [entity]: 20 radhán a léiríonn na cásanna teicniúla a bhfuil an UI ag teastáil a shárú.',
          title: 'Giniúint sonraí samplach'
        },
        'rename-across': {
          body: 'Athraigh [old name] go [new name] i ngach áit a úsáidtear, lena n-áirítear tástálacha, doiciméid agus cumraíocht. Taispeáin an liosta roimh mhodhnú.',
          title: 'Athraigh ar fud an bhunachar chód.'
        },
        'extract-function': {
          body: 'Bain [block] amach i fheidhm ainmneach le tástáil. Coinnigh gníomhacht cothrom agus dúirt cén fáth go bhfuil an t-ainm ceart.',
          title: 'Bain fheidhm amach.'
        },
        'migrate-api': {
          body: 'Athraigh [call site] go [new API]. Liostaigh gach difríocht gníomhachta agus dún gach ceann le tástáil.',
          title: 'Athraigh go dtí an API nua.'
        },
        'update-deps': {
          body: 'Nuashonraigh [dependency] go dtí an leagan is nua atá comhoiriúnach, rith na seiceálacha, agus tabhair tuairisc ar cad a bhris le dif a shábháil.',
          title: 'Nuashonraigh caidreamhanna.'
        },
        'format-pass': {
          body: 'Rith an formáiteoir ar [path] mar comitseparáideach ionas go bhfuil an athrú seo a leanas léite. Thabhair go bhfuil an dif amháin formáite.',
          title: 'Rith amháin formáiteoir.'
        },
        'tour-codebase': {
          body: 'Tabhair turas léitheoireachta den bhunachar chód: na cúig comhaid a mhíníonn an chuid is mó, i dteannta ceart, le abairt amháin gach ceann.',
          title: 'Turas ar an bhunachar chód.'
        },
        'teach-concept': {
          body: 'Foghlaim [concept] ó na sonraí atá agam faoi [related thing], le sampla oibrí amháin agus bráth amháin.',
          title: 'Foghlaim an t-ábhar.'
        },
        'trace-dataflow': {
          body: 'Tréigh [value] ó áit a chuireann isteach sa chóras go dtí áit a stórálann agus a thaispeánann. Ainmnigh gach léim le comhad agus fheidhm.',
          title: 'Tréigh an sruth sonraí.'
        },
        'quiz-me': {
          body: "Cuir ceist ar [topic] le cúig cheist atá níos deacra, ansin míniú a thabhairt ar na ceisteanna a d'fhág mé.",
          title: 'Cuir ceist orm.'
        },
        'reading-list': {
          body: 'Tabhair liosta léitheoireachta gearr ar [topic]: foinsí príomha ar dtús, le do gach ceann, cad a fhreagraíonn sé agus cad nach bhfuil sé.',
          title: 'Curraigh liosta léitheoireachta.'
        },
        'profile-hotpath': {
          body: 'Próifíligh [path or function] agus ainmigh na trí chúis is mó le huimhreacha. Ná athraigh ach go dtí go n-athraítear an measúnú.',
          title: 'Próifíligh an t-aistriú te.'
        },
        'reduce-tokens': {
          body: 'Laghdaigh cóst na guthanna de [prompt or request] le haon mhéid gan na chuid a athraíonn an freagra a chailleadh. Taispeáin an roimh agus an tar éis.',
          title: 'Laghdaigh cóst na guthanna.'
        },
        'cache-plan': {
          body: 'Dearbhaigh an taisce le haghaidh [call]: eochair, neamhbhailí, riosca stálaithe agus an tástáil a thaispeánann nach féidir léamh stálaithe a bheith ann.',
          title: 'Cuir cuisc ar fáil'
        },
        'query-tuning': {
          body: 'Déan [query] níos tapa agus taispeáin an plean roimhe agus tar éis. Mura athraíonn an plean, abair é sin agus stop.',
          title: 'Tiúnáil an cheist'
        },
        'bundle-size': {
          body: 'Mínigh cad a fhág [bundle] fásadh [size] agus bain é gan an t-iompar a athrú. Cruthúnigh an difríocht mhéide.',
          title: 'Cúisigh an buncás'
        },
        'set-tone': {
          body: 'Freisin amach, freagair i [tone, e.g. blunt and short]. Coinnigh an chód agus na coimisiúin i mBéarla.',
          title: 'Socraigh an tón'
        },
        'set-format': {
          body: 'Freagair leis an toradh ar dtús, ansin ar a mhéad triúr líne tacaíochta. Níl réamhfhocail, níl achoimre ag an deireadh.',
          title: 'Socraigh formáid an freagra'
        },
        'define-boundaries': {
          body: 'Cuimhnigh na rialacha seo don tionscadal seo: i gcónaí [do this], i gcónaí ná [do that]. Cuir iad i bhfeidhm gan ceann arís a fhiafail.',
          title: 'Sainmhínigh na déan agus ná déan'
        },
        'remember-context': {
          body: 'Sábháil é seo mar chomhthéacs buan: [fact]. Bain úsáid as i seisiúin amach anseo gan fiafail.',
          title: 'Cuimhnigh an comhthéacs seo'
        },
        'explain-my-style': {
          body: 'Léigh mo chuid dealthais deireanach agus cuir síos ar mo stíl oibre i gcúig phointe, ansin telligh mé cad ba cheart duit a athrú chun é a dhéanamh.',
          title: 'Léigh mo stíl'
        },
        'release-checklist': {
          body: 'Scríobh an liosta scaoilte do [version]: cad atá deimhnithe, cad a sheoladh, cad a fógairtear, agus an túsra rollála.',
          title: 'Liosta scaoilte'
        },
        'migration-plan': {
          body: 'Scríobh an plean imirce do [change]: ord na céimeanna, cad a rithíonn faoi dhó go saobhálach, agus conas a chomhchuireadh gach stáge.',
          title: 'Plean imirce'
        },
        'test-plan': {
          body: 'Scríobh an plean tástála do [feature]: na gcásanna a chomhaireamh, tástáil amháin do gach ceann, agus cén tástáil a scríobhfaí tú ar dtús.',
          title: 'Plean tástála'
        },
        'risk-register': {
          body: 'Liostaigh na hriscaí a bhaineann le [plan] le dóchúlacht, tionchar agus an comhartha is saoire go luath do gach ceann.',
          title: 'Clárú na hriscaí'
        },
        'rollback-plan': {
          body: 'Scríobh an plean rollála do [change]: na céimeanna beachta chun filleadh, na sonraí ba cheart a chaomhnú, agus conas a chruthaíonn go bhfuil an rolláil déanta.',
          title: 'Plean rollála'
        },
        'debug-repro': {
          body: 'Tóg an t-atáirgeadh is lú de [bug] agus taispeáin go dteipeann air. Ná deisigh é sula bhfuil an t-atáirgeadh iontaofa.',
          title: 'Tóg atáirgeadh'
        },
        'read-stacktrace': {
          body: 'Léigh an rian cruachta seo, ainmnigh an chéad fhráma is linne, agus abair cén staid a bhí sa chód ag an bpointe sin.',
          title: 'Léigh an rian cruachta'
        },
        'flaky-test': {
          body: 'Faigh amach cén fáth a bhfuil [test] luaineach: an é an t-am, staid chomhroinnte nó an timpeallacht? Tuairiscigh an fhianaise, ansin deisigh an chúis.',
          title: 'Ceansaigh tástáil luaineach'
        },
        'env-diff': {
          body: 'Cuir an timpeallacht ina n-oibríonn [thing] i gcomparáid leis an gceann ina dteipeann sé: leaganacha, cosáin, athróga timpeallachta, ceadanna.',
          title: 'Cuir timpeallachtaí i gcomparáid'
        },
        'recover-state': {
          body: 'Tá an staid seo briste: [symptom]. Aimsigh cad atá slán fós, déan cúltaca de, ansin deisigh é céim amháin in-fhíoraithe ag an am.',
          title: 'Aisghabh staid bhriste'
        }
      }
    }
  },
  statusStack: {
    agents: 'Gníomhairí',
    background: count => `${count} Cúlra`,
    subagents: count => `${count} Foagaiste ${count === 1 ? 'Fo-ghníomhaire' : 'Fo-ghníomhairí'}`,
    todos: (done, total) => `Tascanna ${done}/${total}`,
    running: 'Ag rith',
    stop: 'Stad',
    dismiss: 'Díchuir',
    exit: code => `Scoir ${code}`,
    coding: {
      title: 'Crann oibre',
      noBranch: 'Gan brainse',
      detached: 'dícheangailte',
      clean: 'Glan',
      changed: count => `${count} athraithe`,
      ahead: count => `${count} chun tosaigh`,
      behind: count => `${count} chun deiridh`,
      review: 'Athbhreithnigh',
      close: 'Dún',
      openChanges: 'Oscail Athruithe',
      openFile: 'Oscail Comhad',
      stage: 'Stáitsigh',
      unstage: 'Bain de stád',
      stageAll: 'Cuir gach rud i stád',
      viewAsTree: 'Féach mar chruth',
      viewAsList: 'Féach mar liosta',
      revert: 'Síos',
      revertAll: 'Síos gach rud',
      revertConfirm:
        'Cuir athruithe an chomhad seo ar ceal agus filleadh é go dtí an stát comhartha? Ní féidir seo a chur ar ceal.',
      revertAllConfirm:
        'Cuir gach athrú ar ceal agus filleadh na comhaid go dtí an stát comhartha? Ní féidir seo a chur ar ceal.',
      staged: 'I stád',
      noChanges: 'Gan athruithe',
      notRepo: 'Ní stórasla git é',
      noDiff: 'Níl diff le taispeáint',
      scopeUncommitted: 'Neamhchomhartha',
      scopeBranch: 'Brainse',
      scopeLastTurn: 'An t-imeall deireanach',
      commit: 'Tiomnaigh',
      commitAndPush: 'Tiomnaigh & Brúigh',
      commitPlaceholder: 'Teachtaireacht (⌘↵ chun tiomnóidh)',
      generateCommitMessage: 'Cruthaigh teachtaireacht tiomnaithe',
      stopGenerating: 'Stop a chruthú',
      createPr: 'Cruthaigh PR',
      openPr: 'Oscail PR',
      ghMissing: 'Suiteáil GitHub CLI (gh) agus logáil isteach chun PRanna a oscail',
      agentShip: 'Iarr ar OpenAmer PR a oscail',
      agentShipPrompt:
        'Scrúdaigh na hathruithe reatha, tiomnaigh iad le teachtaireacht shoiléir conventional-commit, brúigh an brainse, agus oscail iarratas tarraingthe.',
      newBranch: 'Craobh nua',
      branchOffFrom: base => `Craobh nua ó ${base}`,
      switchTo: branch => `Athraigh go ${branch}`,
      switchFailed: branch => `Níorbh fhéidir athrú go ${branch}`,
      worktrees: 'Crainn oibre'
    }
  },
  updates: {
    stages: {
      idle: 'Ag ullmhú…',
      prepare: 'Ag ullmhú…',
      fetch: 'Ag íoslódáil…',
      pull: 'Beagnach críochnaithe…',
      pydeps: 'Ag críochnú…',
      update: 'Ag nuashonrú OpenAmer…',
      rebuild: 'Ag atógáil an aip deisce…',
      restart: 'Ag atosú OpenAmer…',
      done: 'Nuashonrú críochnaithe',
      manual: 'Nuashonraigh ó do theirminéal',
      guiSkew: 'Nuashonraigh an aip deisce',
      error: 'Nuashonrú ar sos'
    },
    checking: 'Ag lorg nuashonruithe…',
    checkFailedTitle: 'Níorbh fhéidir nuashonruithe a sheiceáil',
    tryAgain: 'Triail arís',
    notAvailableTitle: 'Níl nuashonrú ar fáil',
    unsupportedMessage: 'Ní féidir leis an leagan seo de OpenAmer é féin a nuashonrú laistigh den aip.',
    connectionRetry: 'Seiceáil do cheangal agus triail arís.',
    latestBody: 'Tá an leagan is déanaí á rith agat.',
    latestBodyBackend: 'Tá an leagan is déanaí á rith ag an gcúlchóras.',
    allSetTitle: 'Tá tú réidh',
    availableTitle: 'Tá nuashonrú nua ar fáil',
    availableBody: 'Tá leagan nua de OpenAmer réidh le suiteáil.',
    availableTitleBackend: 'Tá nuashonrú cúlchórais ar fáil',
    availableBodyBackend: 'Tá leagan níos nuaí den chúlchóras OpenAmer atá ceangailte réidh le suiteáil.',
    availableBodyNoChangelog: 'Tá leagan níos nuaí réidh. Níl nótaí eisithe ar fáil don chineál suiteála seo.',
    updateNow: 'Nuashonraigh anois',
    maybeLater: 'B’fhéidir níos déanaí',
    moreChanges: count => `+ ${count} tuilleadh ${count === 1 ? 'athrú' : 'athruithe'} áirithe.`,
    manualTitle: 'Nuashonraigh ó do theirminéal',
    manualBody:
      'Shuiteáil tú OpenAmer ón líne ordaithe, mar sin ritheann nuashonruithe ansin freisin. Greamaigh seo isteach i do theirminéal:',
    manualPickedUp: 'Tógfaidh OpenAmer an leagan nua an chéad uair eile a sheolann tú é.',
    guiSkewTitle: 'Nuashonraigh an aip deisce',
    guiSkewBody:
      'Nuashonraíodh an cúlcóras, ach níor athraíodh an pacáiste aipe deisce seo. Nuashonraigh nó athshuiteáil aip deisce OpenAmer (do AppImage / .deb / .rpm) chun teacht leis.',
    copy: 'Cóipeáil',
    copied: 'Cóipeáilte',
    done: 'Déanta',
    applyingBody:
      'Téann nuashonróir OpenAmer i gceannas ina fhuinneog féin agus athosclaíonn sé OpenAmer go huathoibríoch nuair a bheidh sé déanta. Ná hathoscail OpenAmer leat féin agus é ag nuashonrú.',
    applyingBodyBackend:
      'Tá an cúlcóras cianda ag cur an nuashonraithe i bhfeidhm agus atosóidh sé. Athcheanglaíonn OpenAmer go huathoibríoch nuair a bheidh sé ar ais.',
    applyingClose: 'Dúnfar an fhuinneog seo le linn an nuashonraithe, ansin athosclaíonn OpenAmer é féin.',
    errorTitle: 'Níor chríochnaigh an nuashonrú',
    errorBody: 'Ná bíodh imní ort — níor cailleadh aon rud. Is féidir leat triail eile a bhaint as anois.',
    notNow: 'Ní anois',
    applyStatus: {
      preparing: 'Ag nuashonrú an chúlcórais…',
      pulling: 'Cúlcóras á nuashonrú…',
      restarting: 'Tá an taobh cúil ag atógáil chun an nuashonrú a luchtú…',
      notAvailable: 'Níl nuashonrú ar fáil don taobh cúil seo.',
      failed: 'Éirigh an nuashonrú ar an taobh cúil.',
      noReturn:
        'Ní tháinig an taobh cúil ar ais ar líne. Seactha nach bhfuil an nuashonrú críochnaithe — seiceáil óstáil an taobh cúil.'
    },
    appErrors: {
      updateLocked:
        'Nuashonrú stoptha: tá fuinneog OpenAmer eile nó terminal ag rith openamer ag coinneáil an suiteáil seo oscailte. Dún sí agus déan iarracht arís.',
      updateFailed:
        'Níor chríochnaigh an nuashonrú. Ná bí buartha — níor chailleadh aon rud. Is féidir leat iarracht a dhéanamh arís anois.'
    }
  },
  install: {
    stageStates: {
      pending: 'Ar feitheamh',
      running: 'Ag suiteáil',
      succeeded: 'Críochnaithe',
      skipped: 'Sgéipte',
      failed: 'Éirigh'
    },
    oneTimeTitle: 'Tá suiteáil aon uair a chéile ag teastáil ó OpenAmer',
    unsupportedDesc: platform =>
      `Níl suiteáil uathoibríoch don chéad launch ar fáil ar ${platform} fós. Oscail Terminal agus rith an ordú thíos, ansin atógáil an app seo. Sgéipfear an céim seo i launchanna eile.`,
    installCommand: 'Ordú suiteála',
    copyCommand: 'Cóipeáil ordú',
    viewDocs: 'Amharc ar dhoiciméad suiteála',
    installTo: 'Suiteálfaidh sé go',
    retryAfterRun: 'Rith mé é -- déan iarracht arís',
    setupChoiceTitle: 'Socrú OpenAmer Desktop',
    setupChoiceDesc:
      'Nasc an app seo le gateway OpenAmer atá ag rith agat cheana, nó suiteáil OpenAmer go háitiúil ar an ríomhaire seo.',
    connectExistingTitle: 'Nasc le OpenAmer existing',
    connectExistingShort: 'Nasc existing',
    connectExistingDesc:
      'Úsáid taobh cúil iarbhonnach le token seisiúin nó sign-in brúiseir. Ní thosófar suiteáil áitiúil.',
    installLocalTitle: 'Suiteáil OpenAmer go háitiúil',
    installLocalDesc:
      'Íoslaodáil OpenAmer, cruthaigh timpeallacht Python aige, agus rith an taobh cúil ar an ríomhaire seo.',
    localStartUnavailable:
      'Níorbh fhéidir an tsuiteáil áitiúil a thosú. Atosaigh OpenAmer Desktop agus bain triail eile as.',
    remoteSetupTitle: 'Ceangail le OpenAmer atá ann cheana',
    remoteSetupDesc:
      'Cuir isteach URL do gheata. Aithneoidh OpenAmer Desktop an dteastaíonn comhartha nó síniú isteach trí bhrabhsálaí uaidh.',
    remoteUrlTitle: 'URL an gheata',
    remoteUrlDesc: 'Úsáid bun-URL gheata OpenAmer, lena n-áirítear https:// nuair a bhíonn sé cianda.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ag aimsigh fíordheimhniú an gheata...',
    probeError: 'Níorbh fhéidir teacht ar an ngeata OpenAmer sin.',
    identityProvider: 'do sholáthraí féiniúlachta',
    authTitle: 'Fíordheimhniú',
    authNeedsOauth: provider => `Sínigh isteach le ${provider} sula dtástálann tú an geata seo.`,
    authSignedIn: 'Críochnaíodh síniú isteach sa bhrabhsálaí.',
    connected: 'Ceangailte',
    signIn: 'Sínigh isteach',
    signInWith: provider => `Sínigh isteach le ${provider}`,
    enterUrlFirst: 'Cuir isteach URL an gheata ar dtús.',
    signInIncomplete: 'Dúnadh an fhuinneog sínithe isteach sula críochnaíodh an fhíordheimhniú.',
    tokenTitle: 'Comhartha seisiúin',
    tokenDesc: 'Greamaigh an comhartha seisiúin ó chomhad .env an gheata chianda.',
    pasteSessionToken: 'Greamaigh comhartha seisiúin',
    incompleteSignInTest: 'Sínigh isteach sula dtástálann tú an geata seo atá cosanta ag OAuth.',
    incompleteTokenTest: 'Cuir isteach comhartha seisiúin sula dtástálann tú an geata seo.',
    testConnection: 'Tástáil nasc',
    testSucceeded: (baseUrl, version) => `Ceangailte le ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Cuir i bhfeidhm agus athcheangail',
    backToSetup: 'Ar ais',
    failedTitle: 'Theip ar an suiteáil',
    settingUpTitle: 'Ag socrú OpenAmer Agent',
    finishingTitle: 'Ag críochnú',
    failedDesc:
      'Theip ar cheann de na céimeanna suiteála. Ar Windows, is féidir é seo a tharlú má tá ásc eile OpenAmer CLI nó deisce ag rith. Stop aon ásc OpenAmer atá ag rith, ansin triail arís. Féach ar na sonraí thíos nó ar log an deisce don tras-scríbhinn iomlán.',
    activeDesc:
      'Is socrú aonuaire é seo. Tá suiteálaí OpenAmer ag íoslódáil spleáchas agus ag cumrú do mheaisín. Déanfaidh seoltaí ina dhiaidh seo an chéim seo a scipeáil.',
    progress: (completed, total) => `${completed} as ${total} céim críochnaithe`,
    currentStage: stage => ` -- anois: ${stage}`,
    fetchingManifest: 'Ag fáil manifeast an tsuiteálaí...',
    error: 'Earráid',
    hideOutput: 'Folaigh aschur an tsuiteálaí',
    showOutput: 'Taispeáin aschur an tsuiteálaí',
    lines: count => `${count} ${count === 1 ? 'líne' : 'línte'}`,
    noOutput: 'Níl aon aschur fós.',
    cancelling: 'Ag cealú...',
    cancelInstall: 'Cealaigh suiteáil',
    transcriptSaved: 'Tras-scríbhinn iomlán sábháilte i',
    copiedOutput: 'Cóipeáilte!',
    copyOutput: 'Cóipeáil aschur',
    reloadRetry: 'Athlódáil agus triail arís'
  },
  onboarding: {
    headerTitle: 'Déanaimis socrú duit le OpenAmer Agent',
    headerDesc: 'Ceangail soláthraí samhla chun comhrá a thosú. Ní thógann formhór na roghanna ach cliceáil amháin.',
    preparingInstall: 'Tá OpenAmer ag críochnú an tsuiteála. De ghnáth tógann sé níos lú ná nóiméad ar an gcéad rith.',
    starting: 'Ag tosú OpenAmer…',
    lookingUpProviders: 'Ag lorg soláthraithe...',
    collapse: 'Laghdaigh',
    otherProviders: 'Soláthraithe eile',
    haveApiKey: 'Tá eochair API agam',
    chooseLater: 'Roghnóidh mé soláthraí níos déanaí',
    recommended: 'Molta',
    connected: 'Ceangailte',
    featuredPitch: 'Síntiús amháin, 300+ múnla ceannródaíoch — an bealach molta chun OpenAmer a rith',
    fireworksPitch: 'API múnla díreach — múnlaí ceannródaíocha arna n-óstáil ag Fireworks',
    openRouterPitch: 'Eochair amháin, na céadta múnlaí — réamhshocrú iontaofa',
    apiKeyOptions: {
      fireworks: {
        short: 'API múnla díreach',
        description: 'Rochtain dhíreach ar mhúnlaí arna n-óstáil ag Fireworks AI.'
      },
      openrouter: {
        short: 'eochair amháin, múnlaí iomadúla',
        description: 'Óstálann sé na céadta múnlaí faoi eochair amháin. Réamhshocrú maith do shuiteálacha nua.'
      },
      openai: {
        short: 'Múnlaí de chineál GPT',
        description: 'Rochtain dhíreach ar mhúnlaí OpenAI.'
      },
      gemini: {
        short: 'Múnlaí Gemini',
        description: 'Rochtain dhíreach ar mhúnlaí Google Gemini.'
      },
      xai: {
        short: 'Múnlaí Grok',
        description: 'Rochtain dhíreach ar mhúnlaí Grok ó xAI.'
      },
      local: {
        short: 'féinóstáilte',
        description:
          'Treoraigh OpenAmer chuig críochphointe comhoiriúnach le OpenAI atá áitiúil nó féinóstáilte (vLLM, llama.cpp, Ollama, srl.).'
      }
    },
    backToSignIn: 'Ar ais chun síniú isteach',
    getKey: 'Faigh eochair',
    replaceCurrent: 'Ionadaigh an luach reatha',
    pasteApiKey: 'Greamaigh eochair API',
    localApiKeyPlaceholder: 'Eochair API (roghnach — ach amháin má theastaíonn ceann ó do chríochphointe)',
    couldNotSave: 'Níorbh fhéidir an dintiúir a shábháil.',
    connecting: 'Ag nascadh',
    update: 'Nuashonraigh',
    flowSubtitles: {
      pkce: 'Osclaíonn do bhrabhsálaí chun síniú isteach, ansin leanann sé ar aghaidh anseo',
      device_code: 'Osclaíonn leathanach fíoraithe i do bhrabhsálaí — nascann OpenAmer go huathoibríoch',
      external: 'Sínigh isteach uair amháin i do theirmineal, ansin fill ar an gcomhrá'
    },
    startingSignIn: provider => `Ag tosú síniú isteach do ${provider}...`,
    verifyingCode: provider => `Ag fíorú do chóid le ${provider}...`,
    connectedProvider: provider => `${provider} nasctha`,
    connectedPicking: provider => `${provider} nasctha. Ag roghnú múnla réamhshocraithe...`,
    signInFailed: 'Theip ar shíniú isteach. Bain triail eile as.',
    pickDifferentProvider: 'Roghnaigh soláthraí eile',
    signInWith: provider => `Sínigh isteach le ${provider}`,
    openedBrowser: provider => `D'oscail muid ${provider} i do bhrabhsálaí.`,
    authorizeThere: 'Údaraigh OpenAmer ansin.',
    copyAuthCode: 'Cóipeáil an cód údaraithe agus greamaigh thíos é.',
    pasteAuthCode: 'Greamaigh an cód údaraithe',
    reopenAuthPage: 'Athoscail an leathanach údaraithe',
    autoBrowser: provider =>
      `D'oscail muid ${provider} i do bhrabhsálaí. Údaraigh OpenAmer ansin agus beidh tú nasctha go huathoibríoch — níl aon rud le cóipeáil ná le greamú.`,
    reopenSignInPage: 'Athoscail an leathanach síniú isteach',
    waitingAuthorize: 'Ag fanacht go n-údaróidh tú...',
    externalPending: provider =>
      `Síníonn ${provider} isteach trína CLI féin. Rith an t-ordú seo i dteirminéal, ansin tar ar ais agus roghnaigh "Tá mé sínithe isteach":`,
    signedIn: 'Tá mé sínithe isteach',
    deviceCodeOpened: provider => `D'oscail muid ${provider} i do bhrabhsálaí. Cuir isteach an cód seo ansin:`,
    reopenVerification: 'Athoscail an leathanach fíoraithe',
    copy: 'Cóipeáil',
    defaultModel: 'Múnla réamhshocraithe',
    freeTier: 'Leibhéal saor in aisce',
    pro: 'Gairmiúil',
    free: 'Saor in aisce',
    price: (input, output) => `${input} isteach / ${output} amach in aghaidh Mtok`,
    change: 'Athraigh',
    startChatting: 'Tosaigh',
    docs: provider => `doiciméad ${provider}`
  },
  modelPicker: {
    title: 'Athraigh samhail',
    current: 'reatha:',
    unknown: '(anaithnidithe)',
    search: 'Scrínaigh soláthraithe agus samhlacha...',
    noModels: 'Níor aimsíodh samhlacha.',
    addProvider: 'Cuir soláthraith leis',
    loadFailed: 'Ní féidir samhní a lódáil',
    noAuthenticatedProviders: 'Níl aon soláthraithe faighthe.',
    pro: 'Gairmiúil',
    proNeedsSubscription: 'Teastaíonn subscription OpenAmer paid do shamhní Pro.',
    free: 'Saor',
    freeTier: 'Sráth saor',
    priceTitle: 'Praghas Input / Output in millón tokens',
    wasPrice: 'bhí'
  },
  modelVisibility: {
    title: 'Samhní',
    search: 'Cuardaigh samhní',
    noAuthenticatedProviders: 'Níl aon soláthraithe faighthe.',
    addProvider: 'Cuir soláthraith leis…'
  },
  shell: {
    windowControls: 'Cealraí fuinneoire',
    paneControls: 'Cealraí páine',
    appControls: 'Cealraí app',
    modelMenu: {
      search: 'Cuardaigh samhní',
      noModels: 'Níor aimsíodh aon shamhní',
      editModels: 'Cuir Samhní in áedít…',
      refreshModels: 'Athnuachan Samhní',
      fast: 'Tapa'
    },
    modelOptions: {
      noOptions: 'Níl aon roghanna don shamhní seo',
      options: 'Roghanna',
      thinking: 'Smaoineamh',
      fast: 'Tapa',
      effort: 'Iarracht',
      minimal: 'Íseal óir',
      low: 'Íseal',
      medium: 'Meán',
      high: 'Ard',
      xhigh: 'An-ard',
      max: 'Uasta',
      ultra: 'Osréidir',
      updateFailed: 'Cuireadh rogha an mhodail ar fails',
      fastFailed: 'Cuireadh mód tapa ar fails'
    },
    gatewayMenu: {
      gateway: 'Geata',
      connected: 'Ceangailte',
      connecting: 'Ag ceangal',
      offline: 'As líne',
      inferenceReady: 'Tuiscint réidh',
      inferenceNotReady: 'Níl an tuiscint réidh',
      checkingInference: 'An tuiscint á sheiceáil',
      disconnected: 'Dícheangailte',
      openSystem: 'Oscail an painéal córais',
      connection: label => `Ceangal: ${label}`,
      recentActivity: 'Gníomhaíocht le déanaí',
      viewAllLogs: 'Féach ar gach taifead →',
      messagingPlatforms: 'Ardáin teachtaireachta'
    },
    approvalMode: {
      title: 'Mód ceadúnaithe',
      ariaLabel: mode => `Mód ceadúnaithe: ${mode}`,
      manual: 'Láthairíoch',
      manualDescription: 'Iarr roimh ghníomh a éilíonn ceadúnú',
      smart: 'Cliste',
      smartDescription: 'Measigh gníomh go huathoibríoch agus iarr nuair is gá',
      off: 'Múchta',
      offDescription: 'Rith gan broimptí ceadúnaithe'
    },
    statusbar: {
      unknown: 'anaithnid',
      restart: 'atosail',
      update: 'nuashonraigh',
      updateInProgress: 'Nuashonrú in earnáil',
      commitsBehind: (count, branch) =>
        `${count} chomhbhrú ${count === 1 ? 'tiomantas' : 'tiomantais'} níos déanaí ná ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Cianda: ${host}`,
      connectionCloud: host => `Scamall: ${host}`,
      connectionCloudTooltip: host => `Ceangailte le OpenAmer Cloud ag ${host} · cliceáil chun bainistiú`,
      connectionSshTooltip: host => `Ceangailte thar SSH go ${host} · cliceáil chun bainistiú`,
      connectionRemoteTooltip: host => `Ceangailte le backend imeallach ${host} · cliceáil chun bainistiú`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `tiomnú ${sha}`,
      branch: branch => `brainse ${branch}`,
      closeCommandCenter: 'Dún Ionad Ordú',
      openCommandCenter: 'Oscail Ionad Ordú',
      showTerminal: 'Taispeáin terminal',
      hideTerminal: 'Foghnaigh terminal',
      gateway: 'Geata',
      gatewayReady: 'réady',
      gatewayNeedsSetup: 'teastaíonn setup',
      gatewayChecking: 'ag seiceáil',
      gatewayConnecting: 'ag ceangail',
      gatewayOffline: 'as líne',
      gatewayRestarting: 'ag atosail…',
      gatewayTitle: 'Stádas gateway inference OpenAmer',
      agents: 'Gníomhaire',
      closeAgents: 'Dún gníomhaire',
      openAgents: 'Oscail gníomhaire',
      subagents: count => `${count} foagaiste ${count === 1 ? 'fo-ghníomhaire' : 'fo-ghníomhairí'}`,
      failed: count => `${count} teip`,
      running: count => `${count} ag rith`,
      cron: 'Cron',
      openCron: 'Oscail pócaí cron',
      webhooks: 'Crúcaí Gréasáin',
      openWebhooks: 'Oscail webhooks',
      starmap: 'Graif Cuimhne',
      openStarmap: 'Oscail graif cuimhne',
      turnRunning: 'Ag Rith',
      currentTurnElapsed: 'Am an touras current',
      contextUsage: 'Úsáid comhthéacs',
      contextUsagePanel: {
        categories: {
          conversation: 'Comhrá',
          mcp: 'MCP',
          memory: 'Cuimhne',
          rules: 'Riail',
          skills: 'Scileanna',
          subagent_definitions: 'Sainmhíniú an t-ionsaora',
          system_prompt: ' banca anCórais',
          tool_definitions: 'Sainmhíniú uirlisí'
        },
        empty: 'Níl aon shonraí comhthéacs fós',
        loading: 'Ag lódáil briseadh…',
        percentFull: percent => `${percent}% Lán`,
        title: 'Úsáid Comhthéacs',
        tokenSummary: (used, max) => `${used} / ${max} Comharthaí`
      },
      openContextUsage: 'Oscail miondealú úsáide comhthéacs',
      session: 'Seisiún',
      runtimeSessionElapsed: 'Am seisiúin rite caite',
      yoloOn:
        'YOLO ar siúl — ag formheas orduithe contúirteacha go huathoibríoch. Cliceáil chun é a mhúchadh. Shift+cliceáil chun é a scoránaigh go domhanda.',
      yoloOff:
        'YOLO as — cliceáil chun orduithe contúirteacha a fhormheas go huathoibríoch. Shift+cliceáil chun é a scoránaigh go domhanda.',
      modelNone: 'dada',
      noModel: 'gan samhail',
      switchModel: 'Athraigh samhail',
      openModelPicker: 'Oscail roghnóir samhla',
      modelPinned: 'pionnáilte agat; úsáideann comhráite nua é seo seachas réamhshocrú na Socruithe',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra taoibh deas',
    panelsAria: 'Painéil bharra taoibh deas',
    files: 'Córas comhad',
    terminal: 'Teirminéal',
    noFolderSelected: 'Gan fillteán roghnaithe',
    changeCwdTitle: 'Athraigh an chomhadlann oibre',
    remotePickerTitle: 'Roghnaigh fillteán cianda',
    remotePickerDescription: 'Brabhsáil fillteáin ar an inneall cúil ceangailte.',
    remotePickerSelect: 'Roghnaigh fillteán',
    folderTip: cwd => `${cwd} — cliceáil chun an fillteán a athrú`,
    openFolder: 'Oscail fillteán',
    refreshTree: 'Athnuaigh crann',
    collapseAll: 'Fill gach fillteán',
    previewUnavailable: 'Níl réamhamharc ar fáil',
    couldNotPreview: path => `Níorbh fhéidir réamhamharc a dhéanamh ar ${path}`,
    noProjectTitle: 'Gan tionscadal',
    noProjectBody: 'Oscail tionscadal chun a chuid comhad a bhrabhsáil agus athruithe a athbhreithniú.',
    noProjectOpen: 'Níl aon tionscadal oscailte',
    noDiffs: 'Gan difríochtaí',
    unreadableTitle: 'Neamh-inléite',
    unreadableBody: error => `Níorbh fhéidir an fillteán seo a léamh (${error}).`,
    emptyTitle: 'Folamh',
    emptyBody: 'Tá an fillteán seo folamh.',
    treeErrorTitle: 'Earráid chrainn',
    treeErrorBody: 'Tharla earráid le crann na gcomhad agus an fillteán seo á thaispeáint.',
    tryAgain: 'Triail arís',
    loadingTree: 'Crann na gcomhad á lódáil',
    loadingFiles: 'Comhaid á lódáil',
    terminalHide: 'Folaigh an teirminéal',
    terminalsAria: 'Teirminéil',
    terminalNew: 'Teirminéal nua',
    terminalCloseOthers: 'Dún na cinn eile',
    terminalCloseAll: 'Dún go léir',
    addToChat: 'Cuir le comhrá'
  },
  preview: {
    tab: 'Réamhamharc',
    closeTab: label => `Dún ${label}`,
    closeOthers: 'Dún na cinn eile',
    closeToRight: 'Dún ar dheis',
    closeAll: 'Dún go léir',
    closePane: 'Dún painéal réamhamhairc',
    loading: 'Réamhamharc á lódáil',
    unavailable: 'Réamhamharc gan fáil',
    opening: 'Ag oscailt...',
    hide: 'Folaigh',
    openPreview: 'Oscail réamhamharc',
    openInBrowser: 'Oscail sa bhrabhsálaí',
    linkHint: '⌘/Ctrl-cliceáil le haghaidh painéal réamhamhairc',
    sourceLineTitle: 'Cliceáil le roghnú · Shift-cliceáil le leathnú · tarraing chuig an gcomhdhéanóir',
    source: 'FOINSE',
    renderedPreview: 'RÉAMHAMHARC',
    diff: 'DIFRÍOCHT',
    unknownSize: 'méid anaithnid',
    binaryTitle: 'Is cosúil gur comhad dénártha é seo',
    binaryBody: label => `Seans go dtaispeánfar téacs doléite agus ${label} á réamhamharc.`,
    largeTitle: 'Tá an comhad seo mór',
    largeBody: (label, size) => `Tá ${label} ${size}. Ní thaispeánfaidh OpenAmer ach an chéad 512 KB.`,
    previewAnyway: 'Réamhamharc mar sin féin',
    truncated: 'Ag taispeáint an chéad 512 KB.',
    noInlineTitle: 'Gan réamhamharc inlíne',
    noInlineBody: mimeType => `Is féidir ${mimeType || 'This file type'} a cheangal mar chomhthéacs go fóill.`,
    edit: 'Cuir in eagar',
    editing: 'Á chur in eagar',
    unsavedChanges: 'Athruithe gan sábháil',
    saveFailed: message => `Theip ar shábháil: ${message}`,
    diskChangedTitle: 'Athraíodh an comhad ar an diosca',
    diskChangedBody:
      "Athraíodh an comhad seo ó d'oscail tú é. Forscríobh le do leagan é, nó caith do chuid athruithe amach agus athlódáil?",
    overwrite: 'Forscríobh',
    discardReload: 'Caith amach & athlódáil',
    console: {
      deselect: 'Díroghnaigh iontráil',
      select: 'Roghnaigh iontráil',
      copyFailed: 'Níorbh fhéidir aschur an chonsóil a chóipeáil',
      copyEntry: 'Cóipeáil an iontráil seo',
      sendEntry: 'Seol an iontráil seo chuig an gcomhrá',
      messages: count => `${count} teachtaireachtaí consóil`,
      resize: 'Athraigh méid chonsól an réamhamhairc',
      title: 'Consól Réamhamhairc',
      selected: count => `${count} roghnaithe`,
      sendToChat: 'Seol chuig comhrá',
      copySelected: 'Cóipeáil na cinn roghnaithe chuig an ngearrthaisce',
      copyAll: 'Cóipeáil gach rud chuig an ngearrthaisce',
      copy: 'Cóipeáil',
      clear: 'Glan',
      empty: 'Níl aon teachtaireacht chonsóil ann fós.',
      promptHeader: 'Consól réamhamhairc:',
      sentTitle: 'Seoladh chuig an gcomhrá',
      sentMessage: count => `${count} iontráil logála ${count === 1 ? 'y' : 'ies'} curtha leis an chomhbhaire`
    },
    web: {
      appFailedToBoot: 'Theip ar aip réamhamhairc tosú',
      serverNotFound: 'Níor aimsíodh an freastalaí',
      failedToLoad: 'Theip ar lódáil an réamhamhairc',
      tryAgain: 'Triail arís',
      restarting: 'Tá OpenAmer ag atosú...',
      askRestart: 'Iarr ar OpenAmer an freastalaí a atosú',
      lookingRestart: taskId => `Tá OpenAmer ag cuardach freastalaí réamhamhairc le hatosú (${taskId})`,
      restartingTitle: 'Ag atosú an fhreastalaí réamhamhairc',
      restartingMessage:
        'Tá OpenAmer ag obair sa chúlra. Féach ar chonsól an réamhamhairc le dul chun cinn a fheiceáil.',
      startRestartFailed: message => `Níorbh fhéidir atosú an fhreastalaí a thosú: ${message}`,
      restartFailed: 'Theip ar atosú an fhreastalaí',
      hideConsole: 'Folaigh consól an réamhamhairc',
      showConsole: 'Taispeáin consól an réamhamhairc',
      hideDevTools: 'Folaigh DevTools an réamhamhairc',
      openDevTools: 'Oscail DevTools an réamhamhairc',
      finishedRestarting: message =>
        `Chríochnaigh OpenAmer atosú an fhreastalaí réamhamhairc${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Theip ar atosú an fhreastalaí: ${message}`,
      unknownError: 'earráid anaithnid',
      restartedTitle: 'Atosaíodh an freastalaí réamhamhairc',
      reloadingNow: 'Ag athlódáil an réamhamhairc anois.',
      restartFailedTitle: 'Theip ar atosú an réamhamhairc',
      restartFailedMessage: 'Níorbh fhéidir le OpenAmer an freastalaí a atosú.',
      stillWorking:
        'Tá OpenAmer fós ag obair, ach níor tháinig aon toradh atosaigh fós. Seans go bhfuil ordú an fhreastalaí ag rith sa tosach.',
      workspaceReloading: 'Athraíodh an spás oibre, ag athlódáil an réamhamhairc',
      fileChanged: url => `Athraíodh an comhad, ag athlódáil an réamhamhairc: ${url}`,
      filesChanged: (count, url) => `${count} athrú comhaid, ag athlódáil an réamhamhairc: ${url}`,
      watchFailed: message => `Níorbh fhéidir faireachán a dhéanamh ar chomhad an réamhamhairc: ${message}`,
      moduleMimeDescription:
        'Tá scripteanna modúil á seirbheáil le cineál MIME mícheart. De ghnáth ciallaíonn sé seo go bhfuil freastalaí comhad statach ag seirbheáil aip Vite/React in ionad fhreastalaí forbartha an tionscadail.',
      loadFailedConsole: (code, message) => `Theip ar an lódáil${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Níorbh fhéidir teacht ar leathanach an réamhamhairc.',
      openTarget: url => `Oscail ${url}`,
      fallbackTitle: 'Réamhamharc'
    }
  },
  zones: {
    showHeader: 'Taispeáin an ceanntásc',
    hideHeader: 'Folaigh an ceanntásc',
    minimize: 'Íoslaghdaigh',
    restore: 'Athchóirigh',
    closeRunningTitle: 'Dún an cluaisín atá ag rith?',
    closeRunningBody:
      "Tá an comhrá seo fós ag obair (nó ag fanacht le d'ionchur). Folaíonn dúnadh an chluaisín é — coinníonn an seisiún a dhul chun cinn agus is féidir é a athoscailt ón mbarra taoibh.",
    closeRunningConfirm: 'Dún an cluaisín',
    closeOthers: 'Dún na cluaisíní eile',
    closeToRight: 'Dún na cinn ar dheis',
    closeAll: 'Dún iad uile',
    newSessionTab: 'Cluaisín seisiúin nua',
    split: dir => `Scoilt ${dir}`,
    move: dir => `Bog ${dir}`,
    dirUp: 'suas',
    dirDown: 'síos',
    dirLeft: 'clé',
    dirRight: 'deas',
    pluginDisabled: pluginId => `Breiseán "${pluginId}" díchumasaithe`,
    pluginDisabledBody: 'Athchumasaigh é in Socruithe → Breiseáin chun an phána a thabhairt ar ais.',
    missingPane: paneId => `pána ar iarraidh: ${paneId}`,
    editTitle: 'Leaganacha amach',
    editHint: 'Roghnaigh leagan amach, nó tarraing pánna idir chriosanna. Cliceáil ar dheis ar chrios chun é a scoilt.',
    reset: 'Athshocraigh',
    templates: 'Teimpléid',
    custom: 'Saincheaptha',
    newGridLayout: 'Leagan amach greille nua',
    saveCurrentAs: 'Sábháil an socrú reatha mar theimpléad',
    nameLayoutPlaceholder: 'Ainmnigh an leagan amach seo…',
    deletePreset: name => `Scrios ${name}`,
    zoneEditorTitle: 'Eagarthóir crios',
    editorHintPre: 'cliceáil le scoilt · ',
    editorHintPost:
      ' casann an líne · tarraing trasna na gcriosanna le cumasc · tarraing imill chomhroinnte le hathrú méide',
    templateColumns: 'Colúin',
    templateRows: 'Sraitheanna',
    templateGrid: 'Greille',
    templatePriority: 'Tosaíocht',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Cumasc ${count} criosanna`,
    customZoneName: count => `Crios saincheaptha ${count}`,
    layoutNamePlaceholder: fallback => `Ainm an leagain (${fallback})`,
    saveApply: 'Sábháil & cuir i bhfeidhm',
    notExpressible: 'tá an socrú seo fite fuaite (rothán) — ní féidir é a chur in iúl mar scoiltí neadaithe go fóill',
    zoneCount: count => `${count} zones`
  },
  assistant: {
    thread: {
      loadingSession: 'Seisiún á lódáil',
      showEarlier: 'Taispeáin teachtaireachtaí níos luaithe',
      loadingResponse: 'Tá OpenAmer ag lódáil freagra',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ag smaoineamh',
      today: time => `Inniu, ${time}`,
      yesterday: time => `Inné, ${time}`,
      copy: 'Cóipeáil',
      refresh: 'Athnuaigh',
      moreActions: 'Tuilleadh gníomhartha',
      branchNewChat: 'Brainse i gcomhrá nua',
      dismissError: 'Dún an earráid',
      readAloudFailed: 'Theip ar an léamh os ard',
      preparingAudio: 'Ag ullmhú fuaime...',
      stopReading: 'Stad ag léamh',
      readAloud: 'Léigh os ard',
      editMessage: 'Cuir teachtaireacht in eagar',
      expandMessage: 'Leathnaigh teachtaireacht',
      scrollToBottom: 'Scrollaigh go bun',
      stop: 'Stad',
      restorePrevious: 'Athchóirigh an seicphointe roimhe seo',
      restoreCheckpoint: 'Athchóirigh seicphointe',
      restoreFromHere: 'Athchuir checkpoint — rith arís ón spréipse seo',
      restoreTitle: 'Athchuir go checkpoint seo?',
      restoreBody: 'Baintear gach rud tar éis an spréipse seo ón comhrá, agus ritheann an spréipse arís ónseo.',
      restoreConfirm: 'Athchuir & rith arís',
      restoreNext: 'Athchuir an chéad checkpoint eile',
      goForward: 'Téigh ar aghaidh',
      sendEdited: 'Cuir teachtaireacht amódáilte',
      attachingFile: 'Ag nascadh…'
    },
    approval: {
      gatewayDisconnected: 'Níl gateway OpenAmer nasctha',
      sendFailed: 'Ní féidir freagra ceadaithe a sheol',
      run: 'Rith',
      command: 'Úrord',
      moreOptions: 'Tuilleadh roghanna ceadaithe',
      allowSession: 'Ceadaigh an seisiún seo',
      alwaysAllowMenu: 'Ceadaigh i gcónaí…',
      jumpToApproval: 'Ceadú ag teastáil',
      reject: 'Diúltaigh',
      alwaysTitle: 'Ceadaigh an úrord seo i gcónaí?',
      alwaysDescription: pattern =>
        `Cuireann sé seo an patrún “${pattern}” i do liosta ceadaithe buan (~/.openamer/config.yaml). Ní iarróidh OpenAmer cead ar úorda cosúil leis seo arís — sa seisiún seo nó i seisiúin amach an óla.`,
      alwaysAllow: 'Ceadaigh i gcónaí'
    },
    clarify: {
      notReady: 'Níl an t-iarratas soiléirithe réidh fós',
      gatewayDisconnected: 'Níl geata OpenAmer ceangailte',
      sendFailed: 'Níorbh fhéidir freagra soiléirithe a sheoladh',
      loadingQuestion: 'Ceist á lódáil…',
      other: 'Eile (clóscríobh do fhreagra)',
      placeholder: 'Clóscríobh do fhreagra…',
      skip: 'Scipeáil',
      skipped: 'Scipeáilte',
      continueLabel: 'Lean ar aghaidh',
      lateAnswer: (question, choice) => `Maidir le: "${question}" — mo fhreagra: ${choice}`,
      lateAnswerTip: 'Dréachtaigh an freagra seo mar theachtaireacht leantach',
      lateAnswerHint:
        'Níl an leid seo ag fanacht a thuilleadh. Roghnaigh rogha chun í a dhréachtú mar theachtaireacht leantach.'
    },
    tool: {
      code: 'Cód',
      copyCode: 'Cóipeáil cód',
      renderingImage: 'Íomhá á rindreáil',
      copyOutput: 'Cóipeáil aschur',
      copyCommand: 'Cóipeáil ordú',
      copyContent: 'Cóipeáil ábhar',
      copyUrl: 'Cóipeáil URL',
      copyResults: 'Cóipeáil torthaí',
      copyQuery: 'Cóipeáil an cheist',
      copyFile: 'Cóipeáil comhad',
      copyPath: 'Cóipeáil cosán',
      outputAlt: 'Aschur uirlise',
      rawResponse: 'Freagairt amh',
      copyActivity: 'Cóipeáil gníomhaíocht',
      recoveredOne: 'Aisghafa tar éis 1 chéim theipthe',
      recoveredMany: count => `Aisghafa tar éis ${count} céim theipthe`,
      failedOne: 'Theip ar 1 chéim',
      failedMany: count => `Theip ar ${count} céim`,
      statusRunning: 'Ag rith',
      statusError: 'Earráid',
      statusRecovered: 'Aisghafa',
      statusDone: 'Déanta',
      actions: {
        read: 'Léite',
        reading: 'Ag léamh',
        opened: 'Oscailte',
        opening: 'Ag oscailt',
        failedToOpen: 'Theip ar oscailt',
        searched: 'Cuardaithe',
        searching: 'Ag cuardach',
        ran: 'Rith',
        running: 'Ag rith',
        ranCode: 'Rith cód',
        runningCode: 'Ag scriptiú'
      },
      prefixes: {
        browser: 'Brabhsálaí',
        web: 'Gréasán'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ag rith ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ag rith ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Cliceáladh eilimint leathanaigh',
          pending: 'Ag cliceáil eilimint leathanaigh',
          pendingAction: 'Ag cliceáil'
        },
        browser_fill: {
          done: 'Líonadh réimse foirme',
          pending: 'Ag líonadh réimse foirme',
          pendingAction: 'Ag líonadh'
        },
        browser_navigate: {
          done: 'Osclaíodh leathanach',
          pending: 'Ag oscailt leathanaigh',
          pendingAction: 'Ag oscailt'
        },
        browser_snapshot: {
          done: 'Gabhadh léargas leathanaigh',
          pending: 'Ag gabháil léargas leathanaigh',
          pendingAction: 'Ag gabháil'
        },
        browser_take_screenshot: {
          done: 'Gabhadh scáileánghrianghraf',
          pending: 'Ag gabháil scáileánghrianghraf',
          pendingAction: 'Ag gabháil'
        },
        browser_type: {
          done: 'Clóscríobhadh ar an leathanach',
          pending: 'Ag clóscríobh ar an leathanach',
          pendingAction: 'Ag clóscríobh'
        },
        clarify: {
          done: 'Cuireadh ceist',
          pending: 'Ag cur ceist',
          pendingAction: 'Ag fiafraí'
        },
        cronjob: {
          done: 'Tasc cron',
          pending: 'Ag sceidealú tasc cron',
          pendingAction: 'Ag sceidealú'
        },
        edit_file: {
          done: 'Cuireadh comhad in eagar',
          pending: 'Ag cur comhad in eagar',
          pendingAction: 'Ag cur in eagar'
        },
        execute_code: {
          done: 'Rith cód',
          pending: 'Ag scriptiú',
          pendingAction: 'Ag scriptiú'
        },
        image_generate: {
          done: 'Íomhá ghinte',
          pending: 'Ag giniúint íomhá',
          pendingAction: 'Ag giniúint'
        },
        list_files: {
          done: 'Comhaid liostaithe',
          pending: 'Ag liostú comhad',
          pendingAction: 'Ag liostú'
        },
        patch: {
          done: 'Comhad paisteáilte',
          pending: 'Ag paisteáil comhaid',
          pendingAction: 'Ag paisteáil'
        },
        read_file: {
          done: 'Comhad léite',
          pending: 'Ag léamh comhaid',
          pendingAction: 'Ag léamh'
        },
        search_files: {
          done: 'Comhaid chuardaithe',
          pending: 'Ag cuardach comhad',
          pendingAction: 'Ag cuardach'
        },
        session_search_recall: {
          done: 'Stair seisiúin cuardaithe',
          pending: 'Ag cuardach stair seisiúin',
          pendingAction: 'Ag cuardach'
        },
        terminal: {
          done: 'Ordú rite',
          pending: 'Ag rith ordú',
          pendingAction: 'Ag rith'
        },
        todo: {
          done: 'Tascanna nuashonraithe',
          pending: 'Tascanna á nuashonrú',
          pendingAction: 'Á nuashonrú'
        },
        vision_analyze: {
          done: 'Íomhá anailísithe',
          pending: 'Íomhá á hanailísiú',
          pendingAction: 'Ag anailísiú'
        },
        web_extract: {
          done: 'Leathanach gréasáin léite',
          pending: 'Leathanach gréasáin á léamh',
          pendingAction: 'Ag léamh'
        },
        web_search: {
          done: 'An gréasán cuardaithe',
          pending: 'An gréasán á chuardach',
          pendingAction: 'Ag cuardach'
        },
        write_file: {
          done: 'Comhad curtha in eagar',
          pending: 'Comhad á chur in eagar',
          pendingAction: 'Á chur in eagar'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Níl geata OpenAmer ceangailte',
    sudoSendFailed: 'Níorbh fhéidir pasfhocal sudo a sheoladh',
    secretSendFailed: 'Níorbh fhéidir rún a sheoladh',
    sudoTitle: 'Pasfhocal an riarthóra',
    sudoDesc:
      'Teastaíonn do phasfhocal sudo ó OpenAmer chun ordú faoi phribhléid a rith. Ní sheoltar é ach chuig do ghníomhaire áitiúil.',
    sudoPlaceholder: 'pasfhocal sudo',
    secretTitle: 'Rún de dhíth',
    secretDesc: 'Tá dintiúr de dhíth ar OpenAmer le leanúint ar aghaidh.',
    secretPlaceholder: 'luach rúnda'
  },
  desktop: {
    audioReadFailed: 'Níorbh fhéidir fuaim thaifeadta a léamh',
    sessionUnavailable: 'Seisiún gan fáil',
    createSessionFailed: 'Níorbh fhéidir seisiún nua a chruthú',
    promptFailed: 'Theip ar an leid',
    providerCredentialRequired: 'Cuir dintiúr soláthraí leis sula seolann tú do chéad teachtaireacht.',
    emptySlashCommand: 'ordú slais folamh',
    desktopCommands: 'Orduithe deisce',
    skillCommandsAvailable: count => `${count} ordú scile ar fáil.`,
    warningLine: message => `rabhadh: ${message}`,
    yoloArmed: 'YOLO armáilte don chomhrá seo',
    yoloOff: 'YOLO as',
    yoloSystem: active => `YOLO ${active ? 'ar' : 'as'} don seisiún seo`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Níorbh fhéidir YOLO a mhalartú',
    profileStatus: current =>
      `Próifíl: ${current}. Úsáid /profile <name> nó an roghnóir "Seisiún nua" chun comhrá a thosú i bpróifíl eile.`,
    unknownProfile: 'Próifíl anaithnid',
    noProfileNamed: (target, available) => `Níl aon phróifíl darb ainm "${target}". Ar fáil: ${available}`,
    newChatsProfile: name => `Úsáidfidh comhráite nua próifíl ${name}.`,
    setProfileFailed: 'Theip ar shocrú na próifíle',
    sttDisabled: 'Tá tiontú cainte go téacs díchumasaithe sna socruithe.',
    stopFailed: 'Theip ar stopadh',
    regenerateFailed: 'Theip ar athghiniúint',
    editFailed: 'Theip ar eagarthóireacht',
    resumeFailed: 'Theip ar atosú',
    resumeStrandedTitle: 'Níorbh fhéidir an seisiún seo a luchtú',
    resumeStrandedBody:
      'Theip ar an nasc leis an seisiún seo agus thug na hatriallacha uathoibríocha suas. Seiceáil go bhfuil an geata ag rith, ansin triail arís.',
    resumeRetry: 'Triail arís',
    nothingToBranch: 'Níl aon rud le brainseáil',
    branchNeedsChat: 'Tosaigh comhrá nó atosaigh é roimh bhrainseáil.',
    sessionBusy: 'Seisiún gnóthach',
    branchStopCurrent: 'Stad an seal reatha sula mbrainseálann tú an comhrá seo.',
    branchNoText: 'Níl aon téacs sa teachtaireacht seo le brainseáil uaidh.',
    branchTitle: n => `Dréacht: Brainse #${n}`,
    branchFailed: 'Theip ar an mbrainse',
    deleteFailed: 'Theip ar scriosadh',
    archived: 'Cartlannaithe',
    archiveFailed: 'Theip ar chartlannú',
    cwdChangeFailed: 'Theip ar athrú na comhadlainne oibre',
    cwdStagedTitle: 'Comhadlann oibre ullmhaithe',
    cwdStagedMessage:
      'Atosaigh inneall cúil an deisce chun athruithe cwd a chur i bhfeidhm ar an seisiún gníomhach seo.',
    modelSwitchFailed: 'Theip ar athrú samhla',
    sessionExported: 'Seisiún easpórtáilte',
    sessionExportFailed: 'Níorbh fhéidir an seisiún a easpórtáil',
    imageSaved: 'Íomhá sábháilte',
    downloadStarted: 'Tosaíodh an íoslódáil',
    restartToUseSaveImage: 'Atosaigh OpenAmer Desktop chun Sábháil Íomhá a úsáid.',
    restartToSaveImages: 'Atosaigh OpenAmer Desktop chun íomhánna a shábháil',
    imageDownloadFailed: 'Theip ar íoslódáil na híomhá',
    openImage: 'Oscail íomhá',
    downloadImage: 'Íoslódáil íomhá',
    savingImage: 'Íomhá á sábháil',
    imagePreviewFailed: 'Theip ar réamhamharc na híomhá',
    imageAttach: 'Ceangail íomhá',
    imageWriteFailed: 'Theip ar an íomhá a scríobh chuig an diosca.',
    imageAttachFailed: 'Theip ar cheangal na híomhá',
    attachImages: 'Ceangail íomhánna',
    clipboard: 'Gearrthábla',
    noClipboardImage: 'Níor aimsíodh íomhá sa ghearrthábla',
    clipboardPasteFailed: 'Theip ar ghreamú ón ngearrthábla',
    dropFiles: 'Scaoil comhaid',
    handoff: {
      pickPlatform: 'Roghnaigh ceann scríbe',
      success: platform => `Tugadh ar aghaidh chuig ${platform} é. Lean ar aghaidh anseo am ar bith.`,
      systemNote: platform => `↻ Tugadh ar aghaidh chuig ${platform} é — lean ar aghaidh anseo am ar bith.`,
      failed: error => `Theip ar an aistriú: ${error}`,
      timedOut: 'Chuaigh sé thar am ag fanacht leis an ngeata. An bhfuil `openamer gateway` ag rith?'
    }
  },
  errors: {
    genericFailure: 'Chuaigh rud éigin mícheart',
    boundaryTitle: 'Bhris rud éigin sa chomhéadan',
    boundaryDesc: 'Bhuail earráid gan choinne an t-amharc. Tá do chomhráite agus do shocruithe sábháilte.',
    reloadWindow: 'Athlódáil an fhuinneog',
    openLogs: 'Oscail logaí'
  },
  ui: {
    search: {
      clear: 'Glan an cuardach'
    },
    pagination: {
      label: 'uimhriú leathanach',
      previous: 'Roimhe seo',
      previousAria: 'Téigh go dtí an leathanach roimhe seo',
      next: 'Ar aghaidh',
      nextAria: 'Téigh go dtí an chéad leathanach eile'
    },
    sidebar: {
      title: 'Barra Taoibh',
      description: 'Taispeánann sé barra taoibh soghluaiste.',
      toggle: 'Scoránaigh Barra Taoibh'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Tá OpenAmer Agent réidh.',
          'Cad atáimid ag tógáil inniu?',
          'Tosaigh an áit ar bith.',
          'Do spás oibre, ceist amháin uait.',
          'Réidh nuair a bhíonn tú.'
        ],
        bodies: [
          'Cuir ceist, greamaigh earráid, nó pointear mé i repo. Is féidir liom cód a léamh, uirlisí a rith, agus cabhrú leat a sheoladh.',
          'Déan cur síos ar an tasc i do chuid focal féin. Roghnaóidh mé na huirlisí cearta, miondealbhaóidh mé mo phlean, agus seiceálfaimh sula ndéanfaimh céimeanna riascacha.',
          'Cuir cosán comhaid, traceback, nó smaoineamh rough ansin. Déanfaimh imscrúdú, mholfaimh chéimeanna eile, agus coinnigh mé rudaí in féidir a athrú.',
          'Cuardaigh an repo, déan eagras ar chomhaid, rith tástálacha, oscail PRí. Inis dom an sprioc agus bainmhaim cúram as na codta meicniúla.',
          'Clódaigh tasc, ceist, nó snippet. Cuimhneóim an seisiún, luaím mo chnoic, agus stopaim chun ceist a chur nuair a bhíonn mé neamhchinnte.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ cad atáimid ag hackáil?',
          '*leathnaíonn* réidh le códáil, nya',
          'mrrp! seisiún nua oscailte',
          'coilte suas, cráidte follaite',
          'nyaaa~ OpenAmer ag tuairisciú'
        ],
        bodies: [
          'greamaigh comhad, tóg bug le paw, nó caith repo chugam. Léim ar thástálacha atá ag teip agus fágfaidh mé diffs glana, nyan~',
          'déan cur síos ar an tasc. patchálfaimh, tástálfaimh, agus purrálfaimh thar do PR. cúram — níonaim na n-importaí neamhúsáideacha!',
          'tabhair sprioc dom agus leanfaimh é tríd an gcódbás. léamh, eagras, rith - gach rud le coilte ag bogadh.',
          'greamaigh earráid nó plean. déanaim debug mar a cheanghaim: go ciúin, go mion, le zoomie an occasional.',
          'abair an focal agus léafaimh do chomhaid, rithfaimh do thástálacha, agus curlálfaimh i do bhránach le commit tidy.'
        ]
      },
      concise: {
        headlines: ['Réidh.', 'Ag fanacht ar ionchúir', 'Téigh.', 'Ag fanacht', 'Do chuid gluaiseachta'],
        bodies: [
          'Déan cur síos ar an tasc. Déanfaimh é.',
          'Greamaigh cód, earráidí, nó sprioc. Freagraí gearra, eagrasaí tapa.',
          'Fiafraigh. Léafaimh comhaid, rithfaimh tástálacha, seolfaidh mé patchaí. Gan filleadh.',
          'Líne amháin is go leor. Leathnaóidh mé di nuair a bhíonn sé tábhachtach.',
          'Ordú, ceist, nó cosán comhaid. Bainmhaim cúram as an own.'
        ]
      },
      creative: {
        headlines: [
          'Repo folum, cursaí ag fanacht',
          'Canvas úr, compairleach te',
          'Déanaimis rud éigin',
          'Comhad nua, possibilities nua',
          'Tá an múis patched in'
        ],
        bodies: [
          'Cad a thógfaimid? Greamaigh smaoineamh, feidhmeann leath-bhriseactha, nó aisling. Scéalfaidh mé é i gcruth.',
          'Tabhair scint dom - gné, refactor, prototype fiáin - agus tioncraóidh mé é ina chód is féidir leat a rith.',
          'Déan cur síos ar an rud nach bhfuil ann fós. Tarraingfaimh tástálacha, comhaid, agus APIí isteach i dréacht oibriúchánach.',
          'Tig le hiontais, ní spec. Is féidir linn prototype go tapa, éifeachtú níos déanaí, agus an domhan a athscríobh sna margins.',
          'Inis dom cad atá tú ag chaseáil. Remixálfaimh samplaí, oiriúnaóidh mé snippetí, agus fágfaidh mé commit tidy taobh thiar.'
        ]
      },
      helpful: {
        headlines: [
          'Réidh nuair a bhíonn tú',
          'Conas is féidir liom cabhrú inniu?',
          'Tosaímid',
          'Inis dom cad is gá duit',
          'Dia duit, OpenAmer anseo'
        ],
        bodies: [
          'Iarr orm repo a oscailt, tests a rith, bug a dheisiú, nó PR a dréachtú. Beidh mé in theicneachas leat tríd an gcéile.',
          'Cuir mé i dtreo comhad, greanaigh earráid, nó déan cur síos ar an méid atá tú ag tógáil. Tabhaifidh mé air ó sin.',
          'Triail: déan athbhreithniú ar mo diff, rith an suite testála, nó mínigh an fhuncuinn seo. Fiafraigh aon rud faoi do chód.',
          'Is féidir liom comhaid a chur i bhfeidhm, ordúcháin a rith, an gríán a scannán, agus tú a stiúradh trí bhuganna casta. Déan cur síos ar an tasc.',
          'Roinn cosán repo nó ceist chun tosnú. Coinním na freagraí soiléir agus nascaim ar ais go dtí na comhaid a thagann mé i dteagmháil leo.'
        ]
      },
      hype: {
        headlines: [
          'TÁMÁID AG TEACHT! RÉADY CHUN SEOLADH!',
          'OPENAMER AR LÍNE. LFG.',
          "Seisiún nua, W's gan teorainn",
          'FIOCALACHMENTA GO HIÓNACH',
          'Réady. An-réady. Ró-réady.'
        ],
        bodies: [
          'Greanaigh an bug sin, an repo sin, an smaoineamh gnólla feature sin - TÁMÉI LÓCÁITE. Diffs glana. Tests glas. ANOIS CHEANA.',
          'Tóg do thasc agus féach orm ag cócaireacht. Comhaid léithe, tests rithithe, PRs oscailte - NÍ beidh muid ag caillte inniu, a chara.',
          'Tóg an bug is déaine a bhfuil agat. Léifidh mé, patchálaifidh mé, testálaifidh mé, commitálaifidh mé mar go mbraitheann mo shaol air. TÁMÁID AG TEACHT.',
          'Déan cur síos ar an tasc. Beidh mé go tapa tríd na comhaid, scriosfaidh mé tests atá aglythe, agus fágfaidh mé commit a THÁTHAI. Téigh téigh téigh.',
          'Typo beag nó athstruchtú mór - ní matter. Beidh mé ag seoladh cód glan inniu. Ainmnigh an tasc agus déanaimis OBRACH.'
        ]
      },
      kawaii: {
        headlines: [
          'haaa! réady chun cabhrú! (^_^)',
          'tá openamer-chan anseo! <3',
          'códaímid le chéile!! :3',
          'ag fanacht ar do mhian~',
          'réady agus sona! (>.<)'
        ],
        bodies: [
          'greanaigh bug nó cosán comhaid agus déanfaidh mé é a dheisiú go lactate. tests, diffs, PRs - go léir le cúram extra! *sparkle*',
          'inis dom cad atá tú ag déanamh! is breá liom athstruchtú, cabhairí beaga, agus repos móra scanracha araon (>w<)',
          'greanaigh earráid, sprioc, nó folder ar fad. chuirfidh mé é in ord le go leor grá agus teachtaireacht commit ghlan!',
          'tasc amháin ag an am, déanta go néata! is féidir liom tests a rith, comhaid a patcháil, agus do repo a dhéanamh cosúil le baile arís <3',
          'deir halo nó greanaigh stack trace! níl tasc ró-bheag, níl repo ró-tangleta. dínfimid é le chéile!'
        ]
      },
      noir: {
        headlines: [
          'Repo eile, oíche bháistí eile',
          'Blincaíonn an cursaíor. Déanaim an chéile.',
          'OpenAmer. Imraiseoir cóid.',
          'Oíche chiúin, prompt oscailte',
          'Níl cás ró-bheag'
        ],
        bodies: [
          'Inis dom cad atá briste. Léifidh mé na comhaid, cuirfidh mé clár ar an méid, agus fágfaidh mé diff ar anndéasc roimh an mbealach.',
          'Tá bug agat. Tá foighne agus terminal agam. Ainmnigh an cás agus obroideoidh mé air go mbeidh sé ag caint.',
          'Greanaigh an stack trace, an comhad amhrasach, an alibi. Léim idir na líneanna agus filleann mé leis an fhírinne.',
          'Fágann gach bug rian. Tabhair dom an repo agus lead - leanfaidh mé é, patchálaifidh mé é, agus dúnfaidh mé an comhad.',
          'Typo, segfault, ailtreacht rotten ar fad - tabhair na eochracha dom. Beidh tests glana agam.'
        ]
      },
      philosopher: {
        headlines: [
          'Códaíocht ná ceisteadh. Fiafraigh.',
          'Cursaíor ag blincáil, intinn oscailte',
          'Tosaigh le ceist amháin',
          'Ceap ar an gcód, ansin labhair',
          'Níl an repo nach bhfuil imscrúdaithe ann luachta rith'
        ],
        bodies: [
          'Cá cunning an fhadhb atá romhat? Déan cur síos air, agus déanfaimid imscrúdú ar a fhoirm, a chúis, agus a réiteach.',
          'Is ceist i gcorp eile gach bug. Roinn do chuid; léifidh mé, reasoning, agus fillefidh mé le freagra - agus patch.',
          'Cad ba mian leat a thógáil, nó a thuiscint? Reasoning ó chéad phrionsipéil, déanfidh mé athruithe, agus déanfaidh mé verify le tests.',
          'Déan cur síos ar an toradh atá tú ag lorg. Pursuitim é tríd na comhaid, tests, agus docs, agus tuigfidh mé an méid a aimsigh mé ar an mbealach.',
          'Roinn cosán, puilse, nó prionsipe. Traceálaifidh mé an loighic, molfaidh mé athrú, agus déanfaidh mé míniú ar gach ceidtear.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Réady chun seoladh tríd an repo',
          'OpenAmer ag an stiúir, arrr',
          "Cad é an tasc, cap'n?",
          'Ancaireacha as an gcur, keyboard réady',
          'Yo ho! Ag fanacht ar orduithe'
        ],
        bodies: [
          'Ainmnigh do chréamh - bug, feature, test mallaithe - agus chaseálaifidh mé é, a mháte. Diffs don phloinsearah.',
          'Cuir mé i dtreo na léirthe (an cód) agus patchálaifidh mé an hull, scaoilfidh mé na cannons (tests), agus seolfaidh mé PR glan.',
          'Greanaigh earráid nó plean, a chú gnáth. Seolfaidh mé tríd an stack trace agus beidh aisling agam: tests glas.',
          'Inis dom cá bhfuil X mar an spáid. Léim, athraím, agus commitálaim le discipline cruinn, arrr.',
          'Caith bug, cosán repo, nó smaoineamh gnólla orm. Pluinsearahfaidh mé na docs agus fillefidh mé le cód ag obair.'
        ]
      },
      shakespeare: {
        headlines: [
          'Le do thoil, cad é an tasc a thabhairt tú?',
          'Éist! Tá OpenAmer réidh',
          'Cá bhfuil na nuacht ó do bhainle?',
          'Tá an stáit shréite, tá an cursaire ag blinc',
          'Labhair, agus déanfaidh mé'
        ],
        bodies: [
          'Inis dom do bhug, do shomríre, do thástáil thuirseach, agus leigfidh mé leat é a theasach le lámh scoláire agus diff onóirach.',
          'Ainmnigh an cód atá ag cur imní ort. Léifidh mé, athbhéalfaidh mé, agus déanfaidh mé patch an-álainn agus glan.',
          'Taispeáin do stack trace nó do aisling. Tabharfaidh mé cuairt ar shomríreacha, reálfaidh mé tástálacha, agus tuigfidh mé i rann shimplí.',
          'Déan cur síos ar do chuspóir, a theachtaire. Beidh do chranna gearrtha, beidh do bhuganna curtha as an ríocht.',
          "Líne amháin d'intinn owna. Léim, áirím, coimeádann mé - agus fágann mé do stair gan smál."
        ]
      },
      surfer: {
        headlines: [
          'A chara, cad é an tasc?',
          'Tá na tonnta glan, réidh le códáil',
          'Ag treochailt ag an prompt',
          'Tógtha le cabhrú, a bhro',
          'Tá an taoide suas, tá an cursaire ag blinc'
        ],
        bodies: [
          'Cuir comhad, bug, nó stack trace gearr - beidh mé in ann é a láimhseáil. Diffanna glana, tástálacha glas, gan milleadh.',
          'Cuir isteach cosán do bhainle nó an bug atá ag cur imní ort. Beidh muid ag dul isteach, é a dheisint, agus ag teacht amach. Éasca.',
          'Inis dom an vibe: gnáthfeature, refactor, hotfix. Reálfaidh mé tástálacha, seolfaidh mé an patch, agus coinnireadh sé mellow, a bhra.',
          'Bug mór? Typo beag? Athscríbhneoú iomlán? Just point. Láimhseálfaidh mé an cód; beidh tú chill leis na commits rad.',
          'Ainmnigh an tasc agus táimid as. Léim, áirím, tástálaim, agus fágann mé commit níos smoother ná patrol na maidne.'
        ]
      },
      teacher: {
        headlines: [
          'Tá an rang in ionad',
          'Cad a fhoghlaimfimid inniu?',
          'Réidh chun dul trí leis',
          'Tig chugam le ceist',
          'Tosaímid leis na bunúsacha'
        ],
        bodies: [
          "Fiafraigh faoi aon shomríre, coincept, nó earráid. Mínighfidh mé an 'cén fáth', ní hamháin an cease, agus taispeánfaidh mé sampla oibre.",
          'Cuir isteach cód le hathbhreithniú, bug le debugáil, nó coincept le dílithe. Treoidfidh mé thú céim ar chéim.',
          'Roinn an fhadhb. Brisefidh mé é ina chuidithe, míníodh gach ceann, agus fágfaidh mé thú in ann an chéad chéim eile a réiteach go huadone.',
          'Léifidh muid an cód le chéile, aimsighfidh muid an cúis bhunúsach, agus tógfaidh muid samhail mheabhrach is féidir leat a úsáid an chéad uair eile.',
          'Ainmnigh an t-ábhar nó greamaigh an blúire. Bí ag súil le mínithe, le léaráidí i bprós, agus le leideanna cleachtaidh.'
        ]
      },
      technical: {
        headlines: [
          'Shell suite. Ag fanacht ar input.',
          'Lúb an gníomhaire socraithe',
          'Réidh le seoladh',
          'Stdin oscailte',
          'Uirlisí initialized'
        ],
        bodies: [
          'Cuir cosán bhainle, tástáil complementarity, nó stack trace. Uirlisí: fs, git, exec, search, patch, http.',
          'Seol prompt chun glaoch ar uirlisí. Tacaíonn sé le h-athruithe il-shomríre, rith tástálacha, oibríochtaí git, agus feths web.',
          'Cuir isteach tasc. Pleanálfaidh mé, glaochfaidh mé uirlisí, dearbhhaidh mé an tairgse. Logaí ag sruthail inline; diffs returned pre-apply.',
          'Glacann sé le teanga nádúrtha nó ordúcháin struchtúratacha. Sreabhadh tipiciúil: léigh -> pleanáil -> patch -> tástáil -> tuig.',
          'filesystem, terminal, git, browser, search. Déan cur síos ar an athrú; cuirfidh mé diffs agus tairgse tástála ar ais.'
        ]
      },
      uwu: {
        headlines: [
          'uwu réidh le cabhrú!',
          'tá openamer-san ag éisteacht',
          '*fuaimneáin c an bheagán de chláirseach*',
          'deisímid rudaí le chéile!',
          'ag fanacht ar do chuaird!'
        ],
        bodies: [
          'cuir isteach comhad buggy nó sprioblach~ léifidh mé, patcháilfidh mé, agus tástálfaidh mé, le footprints beaga ar an diff owo',
          'inis dom an tasc, is cuma cé chomh beag is go bhfuil sé~ geallaim commits glana agus refactors gentle, nyuu~',
          'cuir do theachtaire earráide anseo! aimsighfidh mé an ciontóir, deisbhaidh mé é, agus fágfaidh mé suite tástála sona taobh thiar denominated owo',
          'tabhair dom cosán bhainle nó buggo agus tabharfaidh mé aire dó uwu. gwr ag cód olc, cineálta leat~',
          "is féidir liom tástálacha a rith, comhaid a áireamh, agus PRs 'please-look' a oscailt. díreach abair an focal, a chara uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Cad atá muid ag bogadh inniu?',
        'Cad atá ar do mheabhair?',
        "Cad ba cheart d'OpenAmer a fheiceáil?",
        'Cá bhfuil muid ag tús?',
        'Cad a theastaíonn aire?'
      ],
      bodies: [
        'Seol bug, branch, plean, nó smaoineamh rough. Fioscaigfidh mé an bhainle agus tioncraóidh mé é ina chéad chéim dhéanta.',
        'Tig leis an cód, an ceist, nó an cuid atá stopta. Léifidh mé an room sula ndéanann mé athruithe.',
        'Seol an tasc, an cosán complementarity, nó an plean half-formed. Cabhróidh mé leis é a thioncur ina ghníomh.',
        'Tig leis an fhadhb, an sprioblach, nó an comhad. Fioscaigfidh mé ar dtús agus coinnireadh an chéad chéim eile concrete.',
        'Seol an comhthéacs atá agat. Cabhróidh mé leis é a shórtáil ina phlean nó ina cheas.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mód ar siúl. Cad ba chóir dúinn oibriú air?',
        'Cad ba cheart do ${label} OpenAmer a fheiceáil?',
        '${label} mód réidh.',
        'Cad ba chóir do ${label} OpenAmer tabhairt faoi?',
        'Cá dtosóimid?'
      ],
      bodies: [
        'Seol an tasc, an comhad nó smaoineamh garbh. Úsáidfidh mé an guth atá cumraithe agat agus coinneoidh mé an obair bunaithe sa stór seo.',
        'Tabhair an comhthéacs nó an chuid atá i bhfostú. Oiriúnóidh mé do do phearsantacht chumraithe.',
        'Seol an fhadhb, an comhad nó an smaoineamh. Leanfaidh mé leis an bpearsantacht atá cumraithe agat.',
        'Fág an tasc anseo. Coinneoidh mé an obair bunaithe sa stór.',
        'Tabhair dom an comhthéacs agus freagróidh mé i mód ${label}.'
      ]
    }
  },
  menu: {
    file: 'Comhad',
    view: 'Amharc',
    agent: 'Gníomhaire',
    help: 'Cabhair',
    newSession: 'Seisiún nua',
    settings: 'Socruithe',
    sidebar: 'Barra taoibh',
    fileBrowser: 'Brabhsálaí comhad',
    layoutEditor: 'Eagarthóir leagan amach',
    skills: 'Scileanna',
    cron: 'Poist sceidealaithe',
    profiles: 'Próifílí',
    agents: 'Agenuithe',
    artifacts: 'Airtifacts',
    keybinds: 'Aicearraí méarchláir',
    about: 'Maidir le OpenAmer',
    search: 'Cuardigh',
    language: 'Teanga',
    theme: 'Téama',
    themeLight: 'Geal',
    themeDark: 'Dorcha',
    themeSystem: 'Córas'
  }
})
