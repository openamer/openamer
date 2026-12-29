import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// lg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lg = defineLocale({
  common: {
    apply: 'Ssa mu nkola',
    back: 'Ddayo',
    save: 'Tereka',
    saving: 'Kutereka…',
    cancel: 'Sazaamu',
    change: 'Kyusa',
    choose: 'Londa',
    clear: 'Jjako',
    close: 'Ggalawo',
    collapse: 'Kendeeza',
    confirm: 'Kakasa',
    connect: 'Yungako',
    connecting: 'Kuyungako',
    continue: 'Genda mu maaso',
    copied: 'Kikoppiddwa',
    copy: 'Koppa',
    copyFailed: 'Okukoppa kulemese',
    delete: 'Sangula',
    docs: 'Ebiwandiiko',
    done: 'Kiwedde',
    error: 'Ensobi',
    expand: 'Gaziwa',
    failed: 'Kiremese',
    formatJson: 'Tegeka JSON',
    free: 'Kya bwereere',
    loading: 'Kutikka…',
    notSet: 'Tekiteekeddwa',
    refresh: 'Zzaako',
    remove: 'Jjako',
    replace: 'Dda mu kifo',
    retry: 'Ddamu ogezeeko',
    run: 'Kola',
    send: 'Weereza',
    set: 'Teeka',
    skip: 'Buuka',
    update: 'Zuza',
    tryHint: term => `Gezaako “${term}”`,
    on: 'Kikola',
    off: 'Tekikola'
  },
  fileMenu: {
    revealFinder: 'Laga mu Finder',
    revealExplorer: 'Laga mu File Explorer',
    revealFileManager: 'Ggulawo ekifo ekirimu',
    revealInSidebar: "Laga mu muti gw'ebiwandiiko",
    copyPath: 'Koppa ekkubo',
    copyRelativePath: 'Koppa ekkubo eririraanye',
    rename: 'Kyusa erinnya…',
    delete: 'Sangula',
    renameTitle: 'Kyusa erinnya',
    renameLabel: 'Erinnya eddpya',
    deleteTitle: name => `Sangula ${name}?`,
    deleteBody: 'Kijja kuteekebwa mu Kasanduuko — osobola okukizzaayo okuva eyo.',
    pathCopied: 'Ekkubo kikoppiddwa'
  },
  boot: {
    ready: 'OpenAmer Desktop etegefu',
    desktopBootFailedWithMessage: message => `Okutandika Desktop kulemese: ${message}`,
    steps: {
      connectingGateway: 'Kuyungako gateway ya Desktop obutereevu',
      loadingSettings: 'Kutikka entegeka za OpenAmer',
      loadingSessions: 'Kutikka emirimu egyaakabaga',
      startingDesktopConnection: 'Okutandika okunyonyola kwa Desktop',
      startingOpenAmerDesktop: 'Okutandika OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Entambula ya OpenAmer ey'emabega ewedde.",
      backgroundExitedDuringStartup: "Entambula ya OpenAmer ey'emabega ewedde mu kutandika.",
      backendStopped: 'Seva eyimiridde',
      desktopBootFailed: 'Okutandika Desktop kulemese',
      gatewayConnectionLost: 'Okukwatagana ne gateway kubuze',
      gatewaySignInRequired: 'Kyetagisa okuyingira mu gateway',
      ipcBridgeUnavailable: 'Olutindo lwa IPC lwa Desktop teruliiko.'
    },
    failure: {
      title: 'OpenAmer tesobodde kutandika',
      description:
        "Gateway ey'emabega teyinze. Gezaako emu ku nkola z'okuddaabiriza wammanga. Wano tewali kikuggyako ebikwata oba entegeka zo.",
      remoteTitle: "Kyetagisa okuyingira mu gateway ey'ewala",
      remoteDescription:
        "Omukutu gwo ogw'ewala guwedde. Yingira nate okukwatagana. Wano tewali kikuggyako ebikwata oba entegeka zo.",
      retry: 'Ddamu ogezeeko',
      repairInstall: 'Ddaabiriza okuteeka',
      useLocalGateway: "Kozesa gateway y'awaka",
      gatewaySettings: 'Entegeka za gateway',
      back: 'Ddayo',
      openLogs: 'Ggulawo ebikwata',
      repairHint: 'Okuddaabiriza kuddamu okuteeka era kiyinza okutwala eddakiika nnya ku kyuma ekiggya.',
      remoteSignInHint: signInLabel =>
        `Kuggya ku mukutu ogw'ewala ogwaterekebwa, oluvannyuma kiggulawo ${signInLabel}. Kozesa gateway y'awaka okudda ku seva ey'omunda.`,
      signOutAndSignIn: 'Ffuluma era yingira',
      remoteFailureHint: "Kebera URL ya gateway n'okuyingira mu ntegeka za gateway, oba kyuusa ku gateway y'awaka.",
      hideRecentLogs: 'Kweka ebikwata ebipya',
      showRecentLogs: 'Laga ebikwata ebipya',
      signedInTitle: 'Oyingidde',
      signedInMessage: "Okuddamu okukwatagana ne gateway ey'ewala…",
      signInIncompleteTitle: 'Okuyingira tekujjudde',
      signInIncompleteMessage: "Iddirisa ly'okuyingira lyaggalawo nga okukakasa tekunnaggwa.",
      signInFailed: 'Okuyingira kulemese',
      signInToRemoteGateway: "Yingira mu gateway ey'ewala",
      signInWithProvider: provider => `Yingira ne ${provider}`,
      identityProvider: "omuwa w'ebikukwatako"
    }
  },
  notifications: {
    region: 'Ebikutegeeza',
    hide: 'Kweka',
    show: 'Laga',
    more: count => `${count} endala ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Jjako byonna',
    dismiss: 'Ggyawo okutegeeza',
    details: 'Ebisingawo',
    copyDetail: 'Koppa ebisingawo',
    copyDetailFailed: "Tesobodde kukoppa ebisingawo by'okutegeeza",
    backendOutOfDateTitle: 'Seva enyise',
    backendOutOfDateMessage:
      'Seva yo ya OpenAmer ya kale okusinga Desktop eno era eyinza obutakola bulungi. Zuza okutereeza.',
    installMethodUnsupportedTitle: "Enkola y'okuteeka etakkirizibbwa",
    updateOpenAmer: 'Zuza OpenAmer',
    updateReadyTitle: 'Okuzuza kwetegefu',
    updateReadyMessage: count => `${count} enkyukakyuka empya ${count === 1 ? '' : 's'} eziriwo.`,
    seeWhatsNew: 'Laba ebipya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT yeetaaga ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yagaana API key (401).',
      gatewayAuthFailed: 'Okukakasa kwa gateway kulemese — kebera API_SERVER_KEY yo.',
      methodNotAllowed:
        'Seva ya Desktop yagaana okusaba kuno (405 Method Not Allowed). Gezaako okuddamu okutandika OpenAmer Desktop.',
      microphonePermission: 'Olukusa lwa maikulofooni lwagaanyisibwa.',
      openaiRejectedApiKey: 'OpenAI yagaana API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yagaana API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS yeetaaga VOICE_TOOLS_OPENAI_KEY oba OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: "Tegeka okufuula eddoboozi mu biwandiiko okukozesa enkola y'eddoboozi.",
      couldNotStartSession: "Tesobodde kutandika omukutu gw'eddoboozi",
      microphoneAccessDenied: 'Okukozesa maikulofooni kwagaanyisibwa.',
      microphoneConstraintsUnsupported: 'Ekyuma kino tekkiriza bisanyo bya maikulofooni.',
      microphoneFailed: 'Maikulofooni elemese',
      microphoneInUse: 'Maikulofooni ekozesebwa app endala.',
      microphonePermissionDenied: 'Olukusa lwa maikulofooni lwagaanyisibwa.',
      microphoneStartFailed: 'Tesobodde kutandika okukwata maikulofooni.',
      microphoneUnsupported: 'Entambula eno tekkiriza kukwata maikulofooni.',
      noMicrophone: 'Tewali maikulofooni ezuliddwa.',
      noSpeechDetected: 'Tewali ddoboozi lizuliddwa',
      playbackFailed: 'Okukuba eddoboozi kulemese',
      recordingFailed: 'Okukwata eddoboozi kulemese',
      transcriptionFailed: 'Okufuula eddoboozi mu biwandiiko kulemese',
      transcriptionUnavailable: 'Okufuula eddoboozi mu biwandiiko tekunnabaawo.',
      tryRecordingAgain: 'Gezaako okukwata nate.',
      unavailable: 'Eddoboozi teririiwo'
    },
    native: {
      approvalTitle: 'Kyetagisa kukakasibwa',
      approveAction: 'Kakasa',
      rejectAction: 'Gaana',
      inputTitle: 'Kyetagisa ekiyinzokuddamu',
      inputBody: 'OpenAmer elinda okuddamu kwo.',
      turnDoneTitle: 'OpenAmer ewedde',
      turnDoneBody: 'Okuddamu kwetegefu.',
      turnErrorTitle: 'Omukolo gulemese',
      backgroundDoneTitle: "Omulimu gw'emabega guwedde",
      backgroundFailedTitle: "Omulimu gw'emabega gulemese",
      creditsTitle: 'Kirediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Okulaga kwa software kukola — kyalagidwa ekifaananyi ky'ewala (${reason}). Okwanguya kwa GPU kuzikiddwa okuziyiza okunyeenya.`
  },
  billingBlock: {
    titleOpenamer: 'Kirediti kya OpenAmer kiwedde',
    titleProvider: provider => `Kirediti kiwedde — ${provider}`,
    fallbackMessage: 'Akawunti yo tekirina kirediti. Yongera kirediti okugenda mu maaso.',
    openBilling: 'Ggulawo ebisale',
    addCredits: 'Yongera kirediti',
    dismiss: 'Ggyawo'
  },
  titlebar: {
    hideSidebar: "Kweka olubaawo lw'ebweru",
    showSidebar: "Laga olubaawo lw'ebweru",
    search: 'Noonya',
    searchTitle: "Noonya emirimu, endabika n'ebikolwa",
    swapSidebarSides: "Kyusa ebweru by'olubaawo",
    swapSidebarSidesTitle: "Kyusa ebweru by'emirimu n'ebweru by'ebiwandiiko",
    hideRightSidebar: 'Kweka olubaawo lwa ddyo',
    showRightSidebar: 'Laga olubaawo lwa ddyo',
    muteHaptics: 'Zikira okunyeganyega',
    unmuteHaptics: 'Zzaa okunyeganyega',
    openSettings: 'Ggulawo entegeka',
    openStarmap: "Ggulawo ekkubo ly'ebijjukizo",
    openKeybinds: "Enkola z'akabanga",
    layoutEditor: "Enkyusa y'enteeeketeeke",
    layoutEditorTitle: "Enkyusa y'enteeeketeeke — ⌘-nyiga okuddamu enteeeketeeke",
    minimize: 'Kendeeza',
    maximize: 'Kuza',
    closeWindow: 'Ggala'
  },
  keybinds: {
    title: "Enkola z'akabanga",
    subtitle: open => `Nyiga enkola okugikyusa · ${open} eddamu okuggulawo akatiba kano.`,
    search: 'Noonya enkola…',
    rebind: 'Kyusa',
    reset: 'Zzaa ku nkola ya butongole',
    resetAll: 'Zzaa byonna',
    pressKey: 'Nyiga akabanga…',
    set: 'kiteekeddwa',
    conflictWith: label => `Kikwataganyizibwa ne “${label}”`,
    categories: {
      composer: 'Ekiwandiiko',
      profiles: 'Ebika',
      session: 'Omukutu',
      navigation: 'Okutambula',
      view: 'Endabika'
    },
    actions: {
      'keybinds.openPanel': "Ggulawo enkola z'akabanga",
      'nav.commandPalette': "Ggulawo olukalala lw'ebiragiro",
      'nav.commandCenter': "Ggulawo ekitebe ky'ebiragiro",
      'nav.settings': 'Ggulawo entegeka',
      'nav.profiles': 'Ggulawo ebika',
      'nav.skills': 'Ggulawo obusobozi',
      'nav.messaging': 'Ggulawo obubaka',
      'nav.artifacts': 'Ggulawo ebikolebwa',
      'nav.cron': 'Ggulawo emirimu egyategekeddwa',
      'nav.agents': 'Ggulawo bammirimu',
      'session.new': 'Omukutu omupya',
      'session.newTab': "Akatiba akapya k'omukutu",
      'session.newWindow': 'Iddirisa eddpya',
      'session.next': 'Omukutu oguddako',
      'session.prev': 'Omukutu ogwakayita',
      'session.slot.1': 'Dda ku mukutu ogwakabaga 1',
      'session.slot.2': 'Dda ku mukutu ogwakabaga 2',
      'session.slot.3': 'Dda ku mukutu ogwakabaga 3',
      'session.slot.4': 'Dda ku mukutu ogwakabaga 4',
      'session.slot.5': 'Dda ku mukutu ogwakabaga 5',
      'session.slot.6': 'Dda ku mukutu ogwakabaga 6',
      'session.slot.7': 'Dda ku mukutu ogwakabaga 7',
      'session.slot.8': 'Dda ku mukutu ogwakabaga 8',
      'session.slot.9': 'Dda ku mukutu ogwakabaga 9',
      'session.focusSearch': 'Noonya emirimu',
      'session.togglePin': 'Kuma / ggyaako okukuma omukutu guno',
      'workspace.newWorktree': "Omuti gw'omulimu omupya",
      'composer.focus': 'Teeka essira ku kiwandiiko',
      'composer.modelPicker': 'Ggulawo olonda lwa model',
      'composer.voice': "Tandika / yimiriza emboozi y'eddoboozi",
      'view.toggleSidebar': "Zikira/ggula olubaawo lw'emirimu",
      'view.toggleRightSidebar': "Zikira/ggula olubaawo lw'ebiwandiiko",
      'view.toggleReview': "Zikira/ggula akatiba k'okukebera",
      'view.showFiles': "Laga olubaawo lw'ebiwandiiko",
      'view.showTerminal': 'Zikira/ggula terminal',
      'view.newTerminal': 'Terminal empya',
      'view.nextTerminal': 'Terminal eddako',
      'view.prevTerminal': 'Terminal eyakayita',
      'view.closeTerminal': 'Ggalawo terminal',
      'view.terminalSelection': 'Weereza ekyalondeddwa mu terminal ku kiwandiiko',
      'view.closeTab': 'Ggalawo akatiba',
      'view.reopenTab': 'Ddamu oggule akatiba akaggiddwawo',
      'view.flipPanes': "Kyusa ebweru by'olubaawo",
      'appearance.toggleMode': 'Kyusa kitangaala / kizikiza',
      'profile.default': 'Dda ku kika kya butongole',
      'profile.switch.1': 'Dda ku kika 1',
      'profile.switch.2': 'Dda ku kika 2',
      'profile.switch.3': 'Dda ku kika 3',
      'profile.switch.4': 'Dda ku kika 4',
      'profile.switch.5': 'Dda ku kika 5',
      'profile.switch.6': 'Dda ku kika 6',
      'profile.switch.7': 'Dda ku kika 7',
      'profile.switch.8': 'Dda ku kika 8',
      'profile.switch.9': 'Dda ku kika 9',
      'profile.switch.10': 'Dda ku kika 10',
      'profile.switch.11': 'Dda ku kika 11',
      'profile.switch.12': 'Dda ku kika 12',
      'profile.switch.13': 'Dda ku kika 13',
      'profile.switch.14': 'Dda ku kika 14',
      'profile.switch.15': 'Dda ku kika 15',
      'profile.switch.16': 'Dda ku kika 16',
      'profile.switch.17': 'Dda ku kika 17',
      'profile.switch.18': 'Dda ku kika 18',
      'profile.next': 'Kika ekiddako',
      'profile.prev': 'Kika ekyakayita',
      'profile.toggleAll': "Zikira/laga endabika y'ebika byonna",
      'profile.create': 'Kola ekika',
      'composer.send': 'Weereza obubaka',
      'composer.newline': 'Teeka olunyiriri olupya',
      'composer.steer': 'Kyusa omukolo ogugenda',
      'composer.queue': 'Teeka obubaka mu lunya',
      'composer.sendQueued': 'Weereza omukolo oguddako oguli mu lunya',
      'composer.mention': 'Yogerako ku biwandiiko, ebikola, URL',
      'composer.slash': "Olukalala lw'ebiragiro lwa /",
      'composer.help': 'Obuyambi obwangu',
      'composer.history': 'Kyusa popover / ebyakayita',
      'composer.cancel': 'Ggalawo popover · sazaamu okukola'
    }
  },
  language: {
    label: 'Olulimi',
    description: 'Londa olulimi lwa Desktop.',
    saving: 'Kutereka olulimi…',
    saveError: 'Okuzuza olulimi kulemese',
    switchTo: 'Kyusa olulimi',
    searchPlaceholder: 'Noonya ennimi…',
    noResults: 'Tewali lulimi luzuliddwa'
  },
  settings: {
    closeSettings: 'Ggalawo entegeka',
    exportConfig: 'Fulumya entegeka',
    importConfig: 'Yingiza entegeka',
    resetToDefaults: 'Zzaa ku nkola ya butongole',
    resetConfirm: 'Zzaa entegeka zonna ku nkola ya butongole ya OpenAmer?',
    exportFailed: 'Okufulumya kulemese',
    resetFailed: 'Okuzzaa kulemese',
    nav: {
      providers: "Bawa b'obuyambi",
      providerAccounts: 'Akawunti',
      providerApiKeys: 'Ebikwakkiriza API',
      providerCustomEndpoints: 'Ebikomererwa ebya njawulo',
      gateway: 'Ekkango',
      apiKeys: "Ebikolwa n'ebikwakkiriza",
      keybinds: "Enkola z'akabanga",
      keysTools: 'Ebikolwa',
      keysSettings: 'Entegeka',
      mcp: 'MCP',
      archivedChats: 'Emboozi eziterekeddwa',
      about: 'Ebikukwatako',
      billing: 'Ebisale',
      notifications: 'Ebikutegeeza',
      plugins: 'Ebikongerwako',
      groups: {
        chat: "Okwogerako n'ebiddamu",
        connect: "Okuyingira n'ebisumuluzo",
        behavior: 'Enkola',
        surface: 'Omukutu',
        system: 'Sisitemu'
      },
      appearanceViews: {
        display: 'Okulaga',
        language: 'Olulimi',
        pet: 'Mukwano',
        theme: 'Ekika'
      },
      modelViews: {
        main: 'Modeli enkulu',
        fallback: "Modeli z'okudda",
        auxiliary: "Modeli z'omuyambi",
        subagents: 'Abakungu abato',
        moa: "Omutabiro gw'Abakungu"
      }
    },
    plugins: {
      title: 'Plugins za Desktop',
      blurb:
        "Ebikwataganyizibwa ku ndabika ebiyingiziddwa mu app eno — ebiri mu kuteeka, oba ebiteekeddwa mu kifo desktop-plugins (n'ebyo OpenAmer ewandiika). Okuzikira kiggyawo plugin obutereevu era kibeerawo oluvannyuma lw'okuddamu okutandika.",
      count: n => `${n} kiteekeddwa`,
      openFolder: 'Ggulawo ekifo kya plugins',
      rescan: 'Ddamu okukebera',
      reveal: "Laga mu kitawo ky'ebiwandiiko",
      enable: 'Kkiriza',
      disable: 'Zikira',
      failed: 'kiremese',
      empty: 'Tewali plugin ya Desktop nateekeddwa.',
      kinds: {
        bundled: 'eri mu kuteeka',
        disk: 'ku diski',
        runtime: 'entambula'
      },
      manage: "Kubala plugins z'agent"
    },
    notifications: {
      title: 'Ebikutegeeza',
      intro:
        "Ebikutegeeza bya Desktop eby'omunda, byawukanira ku by'omu app. Bino bya kyuma — buli kyuma kitereka entegeka yaakyo.",
      enableAll: 'Kkiriza ebikutegeeza',
      enableAllDesc: 'Ssulira yonna. Zikira kino okusirisa okutegeeza kwonna okuli wammanga.',
      focusedHint: "Obubaka bw'okumaliriza bukola bukya OpenAmer ali mu mabega.",
      kinds: {
        approval: {
          label: 'Kyetagisa kukakasibwa',
          description: 'Ekiragiro kirinda okukikakasa oba okukigaana.'
        },
        input: {
          label: 'Kyetagisa ekiyinzokuddamu',
          description: 'OpenAmer yabuza ekibuuzo oba yeetaaga ekikweka.'
        },
        turnDone: {
          label: 'Okuddamu kwetegefu',
          description: 'Omukolo gwaggwa nga OpenAmer ali mu mabega.'
        },
        turnError: {
          label: 'Omukolo gulemese',
          description: "Omukolo gwaggwa n'ensoobi."
        },
        backgroundDone: {
          label: "Omulimu gw'emabega guwedde",
          description: "Ekiragiro kya terminal eky'emabega kiwedde."
        },
        credits: {
          label: 'Obubaka bwa kirediti',
          description: 'Okukozesa kirediti kuyimiriziddwa oba kuzziddwa.'
        }
      },
      test: "Weereza okutegeeza okw'okugezesa",
      testTitle: 'OpenAmer',
      testBody: 'Ebikutegeeza bikola.',
      testSent:
        "Okugezesa kuweereddwa. Bwe kitabalabika, kebera olukusa lw'ebikutegeeza mu sisitemu yo ne Focus/Do Not Disturb.",
      testUnsupported: "Sisitemu eno teyamba ebikutegeeza by'omunda.",
      completionSoundTitle: "Eddoboozi ly'okumaliriza",
      completionSoundDesc: 'Likuba omukolo gwa agent bwe guwedde. Londa ekiteekeddwa era kilabe wano.',
      completionSoundPreview: 'Laba'
    },
    sections: {
      model: 'Kigambo',
      chat: 'Emboozi',
      appearance: 'Endabika',
      workspace: "Ekifo ky'omulimu",
      safety: 'Obukuumi',
      memory: "Ebijjukizo n'ebikwatagana",
      voice: 'Eddoboozi',
      advanced: 'Ebya waggulu'
    },
    searchPlaceholder: {
      about: 'Ebikukwatako OpenAmer Desktop',
      config: 'Noonya mu ntegeka...',
      gateway: 'Okukwatagana ne gateway...',
      keys: 'Noonya ebikwakkiriza API...',
      mcp: 'Noonya seva za MCP...',
      sessions: 'Noonya emirimu egiterekeddwa...'
    },
    modeOptions: {
      light: {
        label: 'Kitangaala',
        description: "Obuso bw'amasanyalaze ku Desktop"
      },
      dark: {
        label: 'Kizikiza',
        description: "Ekifo ky'omulimu ekitakaluba"
      },
      system: {
        label: 'Sisitemu',
        description: 'Gwata endabika ya sisitemu'
      }
    },
    appearance: {
      title: 'Endabika',
      intro: "Bino bya Desktop bwokka. Enkola etegeka obutangaavu; theme etegeka langi n'endabika y'emboozi.",
      colorMode: 'Enkola ya langi',
      colorModeDesc: 'Londa enkola etakyuka oba leka OpenAmer egwate sisitemu yo.',
      toolViewTitle: 'Okulaga okukozesa ebikolwa',
      toolViewDesc: "Product ekweka eby'omunda by'ebikolwa; Technical elaga byonna ebiyingira n'ebifuluma.",
      uiScaleTitle: "Enkula y'endabika",
      uiScaleDesc: (percent: number) =>
        `Kigaziwa ebiwandiiko n'ebikwatibwa mu app yonna. Cmd/Ctrl ne +, - ne 0 nayo ekola. Kati: ${percent}%.`,
      translucencyTitle: "Okwerabisa kw'iddirisa",
      translucencyDesc: 'Laba Desktop yo mu ddirisa lyonna. macOS ne Windows bwokka.',
      backdropTitle: "Eky'emabega ky'emboozi",
      backdropDesc: "Ekifaananyi ky'ekisisira eky'emabega w'emboozi.",
      embedsTitle: 'Ebiteekeddwa mu mboozi',
      embedsDesc:
        "Endabika ennungi ziva ku sita za balala (YouTube, X, …). Ask elaga ekifo kya nnaku okutuusa lw'okikkiriza; Always ezitikka zokka; Off esigaza ebikwataganyizibwa bya butereevu.",
      embedsAsk: 'Buuza',
      embedsAlways: 'Bulijjo',
      embedsOff: 'Tekikola',
      embedsReset: (count: number) => `Zzaa ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'Bulijjo',
      productDesc: "Ebikolwa by'ebikozesebwa mu ngeri ennyangu n'ebifaanana.",
      technical: 'Kya tekinika',
      technicalDesc: "Teekamu eby'omunda by'ebikozesebwa n'ebisingawo ebya wansi.",
      themeTitle: 'Tema',
      themeDesc: 'Langi za Desktop bwokka. Enkola eyalondeddwa eteekebwa waggulu.',
      themeProfileNote: profile => `Kiterekeddwa ku kika ${profile} — buli kika kitereka theme yaakyo.`,
      installTitle: 'Teeka okuva mu VS Code',
      installDesc:
        'Teekamu id ya Marketplace (nga dracula-theme.theme-dracula) okufuula theme ya langi ye mu langi za Desktop.',
      installPlaceholder: 'omukozeseza.ekitundu',
      installButton: 'Teeka',
      installing: 'Kutteeka…',
      installError: 'Tesobodde kuteeka theme eyo.',
      installed: name => `Kiteekeddwa “${name}”.`,
      removeTheme: 'Jjako theme',
      importedBadge: 'Kyingiziddwa',
      pet: {
        title: 'Kanyonyi',
        intro:
          "Kkiriza kanyonyi ka petdex akatambula waggulu w'app era keeyisa nga OpenAmer bw'ekola — kidduka ng'ebikozesebwa bikola, kijaganya ku buwanguzi, kinyiiga ku nsobi.",
        restartHint:
          'Banyonyi beetaaga okuddamu okutandika — app egenda etandise nga ekintu kino tekinnateekebwa. Ffuluma oddemu oggule OpenAmer, oluvannyuma dda wano.',
        on: 'Kikola',
        off: 'Tekikola',
        scaleTitle: 'Bunene',
        scaleDesc: 'Kyusa bunene bwa kanyonyi akatambula. Kikola buli wamu obutereevu.',
        roamTitle: 'Okutambula',
        roamDesc: 'Leka kanyonyi katambule mu ddirisa kyokka nga tewali kikola.',
        chooseTitle: 'Londa kanyonyi',
        chooseDesc: 'Okulonda kuteeka (bwe kyetagisa) era kikakasa.',
        searchPlaceholder: 'Noonya banyonyi…',
        unreachable: 'Tesobodde kutuuka ku galeri ya petdex. Kebera okukwatagana kwo oddemu oggule omukutu guno.',
        noMatch: query => `Tewali kanyonyi akwatagana ne "${query}".`,
        installedTag: 'kiteekeddwa',
        generatedTag: 'Kikolebwa',
        countCapped: (cap, total) => `Kilaga ${cap} ku ${total} — wandiika okukendeeza.`,
        count: n => `${n} ekisolo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ggyaako ${name}`,
        delete: name => `Sangula ${name}`,
        deleteTitle: name => `Sangula ${name}?`,
        deleteBody: 'Kino kisangula kanyonyi emirembe gyonna — tekisobola kuddamu kuteekebwa.',
        deleteConfirm: 'Sangula',
        rename: name => `Kyusa erinnya ${name}`,
        renameTitle: 'Kyusa erinnya lya kanyonyi',
        renamePlaceholder: 'Tuuma erinnya lya kanyonyi ko',
        renameSave: 'Tereka',
        exportPet: name => `Fulumya ${name}`,
        adoptFailed: slug => `Tesobodde kukkiriza ${slug}`,
        uninstallFailed: slug => `Tesobodde kuggyaako ${slug}`,
        renameFailed: slug => `Tesobodde kukyusa erinnya ${slug}`,
        exportFailed: slug => `Tesobodde kufulumya ${slug}`,
        noneAvailable: 'Tewali nyonyi eriwo okukoleza kati.',
        turnOnFailed: 'Tesobodde okukoleza kanyonyi.',
        turnOffFailed: 'Tesobodde okuzikira kanyonyi.'
      },
      themeDescriptions: {
        cyberpunk: 'Kikolo kya neon ku kitambi — terminal ya matrix',
        ember: "Kikolo kya crimson n'obuzibu ku mubali — mulye gwa forge",
        midnight: "Kitambi kya buluu-violet n'obudde bw'obweggulo",
        mono: "Grayscale nggafu — ntuukale n'ekigendererwa",
        openamer: "Kitambi kwa glass n'obudde bw'OpenAmer blue",
        'openamer-2026':
          'Ebirangi ebitali bya maanyi, ebikolwa ebiriraanye ebiddugavu, omuwandiisi wa pill — ekipimo kya 2026',
        slate: 'Bulu ya slate ennyogoga — theme ya developer eyeetegereza',
        'openamer-2027': "Kikimu y'okusekka kagazi, obsidian dark, enyi bulu — 2027 standard"
      },
      themeSearchPlaceholder: 'Noonya theme zaako oba VS Code Marketplace…',
      themeMarketplaceTag: 'Okuva mu VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ku Kompyuta',
      version: value => `Enkula ${value}`,
      versionUnavailable: 'Enkula teriwo',
      updates: 'Ebizziddwa',
      checkNow: 'Kebera kati',
      checking: 'Kukebera…',
      seeWhatsNew: 'Laba ebipya',
      updateNow: 'Zuza kati',
      releaseNotes: "Ebiwandiiko by'enkula",
      onLatest: 'Oli ku nkula esembayo.',
      installing: 'Okuzuza kutandise.',
      cantUpdate: 'Enkula eno tesobola kwezuza okuva mu app.',
      cantReach: "Tesobodde kutuuka ku seva ey'okuzuza.",
      tapCheck: 'Nyiga "Kebera kati" okunoonya ebizziddwa.',
      updateReady: count =>
        `Okuzuza kuggya kwetegefu (${count} enkyukakyuka ${count === 1 ? '' : 's'} eziteekeddwamu).`,
      lastChecked: age => `Kukeberebwa okusembayo ${age}`,
      justNowSuffix: ' · kati',
      automaticUpdates: 'Okuzuza otomatiki',
      automaticUpdatesDesc: 'OpenAmer ekebera ebizziddwa otomatiki mu mabega era ekutegeeza bwe kimaze okwetegeka.',
      branchCommit: (branch, commit) => `Ettabi ${branch} · Commit ${commit}`,
      never: 'tewali',
      justNow: 'kati',
      minAgo: count => `${count} min eziyise`,
      hoursAgo: count => `${count} ssaawa eziyise`,
      daysAgo: count => `${count} nnaku eziyise`
    },
    config: {
      none: 'Tewali',
      noneParen: '(tewali)',
      builtinOnly: 'Bya munda bwokka',
      notSet: 'Tekiteekeddwa',
      commaSeparated: 'ebitundu ebyawukanibwa ne kakoma',
      loading: 'Kutikka entegeka ya OpenAmer...',
      emptyTitle: 'Tewali kyokutegeka',
      emptyDesc: 'Ekitundu kino tekirina ntegeka zikyusibwa.',
      failedLoad: 'Entegeka ziremese okutikka',
      autosaveFailed: 'Okutereka otomatiki kulemese',
      imported: 'Entegeka zyingiziddwa',
      invalidJson: 'JSON ya ntegeka etali ntuufu',
      keepAwakeTitle: 'Kuuma kompyuta nga etunula',
      keepAwakeDesc: 'Ziyiza kyuma kino okwebaka bulungi oba ekiro okugenda mu maaso. Ekirabirwa kisobola okukendeeza.'
    },
    credentials: {
      pasteKey: 'Teekamu ekikwakkiriza',
      pasteLabelKey: label => `Teekamu ekikwakkiriza kya ${label}`,
      optional: 'Kya kwesalirawo',
      enterValueFirst: 'Sooka oteekemu ekigambo.',
      couldNotSave: 'Tesobodde kutereka ekikweka.',
      remove: 'Jjako',
      getKey: 'Funa ekikwakkiriza',
      saving: 'Kutereka'
    },
    envActions: {
      actionsFor: label => `Ebikolwa bya ${label}`,
      credentialActions: "Ebikolwa by'ebikweka",
      manageInKeys: 'Manedja mu Bikwakkiriza API',
      docs: 'Ebiwandiiko',
      hideValue: 'Kweka ekigambo',
      revealValue: 'Laga ekigambo',
      replace: 'Dda mu kifo',
      set: 'Teeka',
      clear: 'Jjako'
    },
    gateway: {
      loading: 'Kutikka entegeka za gateway...',
      unavailableTitle: 'Entegeka za gateway teziriwo',
      unavailableDesc: 'Olutindo lwa IPC lwa Desktop telaga ntegeka za gateway.',
      title: 'Okukwatagana ne gateway',
      envOverride: 'okukyusa kwa env',
      intro:
        "OpenAmer Desktop etandika gateway yayo ey'awaka. Kozesa gateway ey'ewala bw'oyagala app eno etereze seva ya OpenAmer egenda mu nkola ku kyuma kirala oba emabega wa proxi eyeesigika. Londa ekika wammanga okuwa kyo ekifo kyakyo eky'ewala.",
      appliesTo: 'Kikola ku',
      allProfiles: 'Ebika byonna',
      defaultConnection: 'Okukwatagana okwa butongole eri buli kika ekitalina kukyusa kwakyo.',
      profileConnection: profile =>
        `Okukwatagana okukozesebwa bwokka “${profile}” bw'aba kika ekikola. Londa Kozesa gateway eya butongole okujjako okukyusa kwayo.`,
      envOverrideTitle: "Ebyawandiikibwa by'ekifo bikwasiza omukutu guno gwa Desktop.",
      envOverrideDesc:
        'Jjako OPENAMER_DESKTOP_REMOTE_URL ne OPENAMER_DESKTOP_REMOTE_TOKEN okukozesa entegeka eterekeddwa wammanga.',
      modeTitle: "Enkola y'okukwatagana",
      localTitle: "Gateway ey'awaka",
      localDesc: "Tandika seva ya OpenAmer ey'ekyama ku localhost. Eno ya butongole era ekola nga tewali yintaneeti.",
      inheritTitle: 'Kozesa gateway eya butongole',
      inheritDesc: 'Jjako okukyusa kwa kika kino okukozesa okukwatagana okwa butongole.',
      remoteTitle: "Gateway ey'ewala",
      remoteDesc: "Yungako olubaawo luno lwa Desktop ku seva ya OpenAmer ey'ewala.",
      remoteAuthHint:
        "Gateway ezirina omukuumi zikozesa OAuth oba erinnya ly'okukozesa n'ekikweka; ezzeekozesa zisobola okukozesa token y'omukutu.",
      cloudTitle: 'OpenAmer mu Kire',
      cloudDesc:
        'Yingira omulundi gumu mu OpenAmer Cloud olonde ku bammirimu abali ku akawunti yo — tewali URL ya kuteekamu.',
      cloudSignInTitle: 'OpenAmer mu Kire',
      cloudSignIn: 'Yingira mu OpenAmer Cloud',
      cloudSignedIn: 'Oyingidde mu OpenAmer Cloud',
      cloudNeedsSignIn: 'Yingira mu OpenAmer Cloud okuzuula bammirimu abali ku akawunti yo.',
      cloudSignedInDesc: 'Oyingidde. Londa mmirimu wammanga; omukutu guddamu okutikka gwokka.',
      cloudAgentsTitle: 'Bammirimu bo',
      cloudOrgPickerTitle: 'Londa ekitongole',
      cloudOrgSelect: 'Londa',
      cloudOrgChange: 'Kyusa ekitongole',
      cloudOrgRole: role => `Omulimu: ${role}`,
      cloudLoadingAgents: 'Kutikka bammirimu bo…',
      cloudNoAgents: {
        before: 'Tewali mmirimu azuuliddwa ku akawunti eno. Kola omu mu ',
        linkText: 'olubaawo lwa OpenAmer',
        after: ', oluvannyuma zzaako.'
      },
      cloudRefresh: 'Zzaako',
      cloudConnect: 'Yungako',
      cloudConnecting: 'Kuyungako…',
      cloudDiscoverFailed: 'Tesobodde kutikka bammirimu bo ba OpenAmer Cloud',
      cloudConnectFailed: 'Tesobodde okuyungako ku mmirimu oyo',
      cloudSignInFailed: 'Okuyingira mu OpenAmer Cloud kulemese',
      cloudSignedOutTitle: 'Offuluma mu OpenAmer Cloud',
      cloudSignedOutMessage: 'Omukutu gwa OpenAmer Cloud gujjiddwa.',
      cloudConnectedTitle: 'Oyungidde',
      cloudConnectedPill: 'Oyungidde',
      cloudConnectedTo: name => `Oyungidde ku ${name}.`,
      cloudAgentProvisioning: 'Kutegeka…',
      cloudStatusLabel: status => `Embeera: ${status}`,
      remoteUrlTitle: "URL ey'ewala",
      remoteUrlDesc: "URL eya butongole ya seva ya dashboard ey'ewala. Ebitundu by'ekkubo bikkirizibwa, nga /openamer.",
      probing: "Kukebera engeri gateway eno gy'ekakasa…",
      probeError: "Tunnatuuka ku gateway eno. Kebera URL — enkola y'okukakasa ejja kulabika bw'enadda.",
      signedIn: 'Oyingidde',
      signIn: 'Yingira',
      signOut: 'Ffuluma',
      signInWith: provider => `Yingira ne ${provider}`,
      authTitle: 'Okukakasa',
      authSignedInPassword:
        "Gateway eno ekola n'erinnya ly'okukozesa n'ekikweka. Oyingidde; omukutu guddamu okutikka gwokka.",
      authSignedInOauth: 'Gateway eno ekola ne OAuth. Oyingidde; omukutu guddamu okutikka gwokka.',
      authNeedsPassword: "Gateway eno ekola n'erinnya ly'okukozesa n'ekikweka. Yingira okuwa app eno olukusa.",
      authNeedsOauth: provider => `Gateway eno ekola ne OAuth. Yingira ne ${provider} okuwa app eno olukusa.`,
      tokenTitle: "Token y'omukutu",
      tokenDesc:
        "Token y'omukutu gwa dashboard ekozesebwa mu REST ne WebSocket. Leka nga njeru okusiga token eterekeddwa.",
      existingToken: value => `Token eriwo ${value}`,
      savedToken: 'eterekeddwa',
      pasteSessionToken: "Teekamu token y'omukutu",
      testRemote: "Gezesa ey'ewala",
      saveForRestart: 'Tereka ku kuddamu okutandika okuddako',
      saveAndReconnect: 'Tereka oddemu oyungako',
      diagnostics: 'Okukebera',
      diagnosticsDesc: "Laga desktop.log mu kitawo ky'ebiwandiiko — kiyamba gateway bw'erekeddwa okutandika.",
      openLogs: 'Ggulawo ebikwata',
      incompleteTitle: "Gateway ey'ewala tejjudde",
      incompleteSignIn: "Teekamu URL ey'ewala oyingire nga tonnakyusa ku ey'ewala.",
      incompleteToken: "Teekamu URL ey'ewala ne token y'omukutu nga tonnakyusa ku ey'ewala.",
      incompleteSignInTest: "Teekamu URL ey'ewala oyingire nga tonnagezesa.",
      incompleteTokenTest: "Teekamu URL ey'ewala ne token y'omukutu nga tonnagezesa.",
      enterUrlFirst: "Sooka oteekemu URL ey'ewala.",
      restartingTitle: 'Okukwatagana ne gateway kuddamu okutandika',
      savedTitle: 'Entegeka za gateway terekeddwa',
      restartingMessage:
        "OpenAmer Desktop eddamu okukwatagana n'entegeka eziterekeddwa — olubaawo lusigala nga luggiye.",
      savedMessage: 'Kitekeddwa ku kuddamu okutandika okuddako.',
      connectedTo: (baseUrl, version) => `Oyungidde ku ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: "Gateway ey'ewala etuukikako",
      signedOutTitle: 'Offuluma',
      signedOutMessage: "Omukutu gwa gateway ey'ewala gujjiddwa.",
      failedLoad: 'Entegeka za gateway ziremese okutikka',
      signInFailed: 'Okuyingira kulemese',
      signOutFailed: 'Okufuluma kulemese',
      testFailed: "Okugezesa gateway ey'ewala kulemese",
      applyFailed: 'Tesobodde okukozesa entegeka za gateway',
      saveFailed: 'Tesobodde kutereka ntegeka za gateway',
      sshTitle: 'Yungako ne SSH',
      sshDesc:
        "OpenAmer etandikibwa ku kyuma eky'ewala ne SSH era etwalibwa mu app eno — tewali ky'otandika oba okulaga. Kyetaagisa okukozesa SSH n'ekikwakkiriza ekikola ku kyuma.",
      sshTrustHint:
        'Ekikwakkiriza kya kyuma ekisooka kyesigibwa era kikwatibwa; enkyukakyuka eziddako zirema okuggala.',
      sshHostTitle: 'Kyuma',
      sshHostDesc: 'user@host, oba Host alias okuva mu ~/.ssh/config.',
      sshHostPick: 'Londa kyuma…',
      sshHostPickTitle: 'Kyuma',
      sshHostPickDesc: 'Host alias okuva mu ~/.ssh/config, oba Custom okuteeka omu.',
      sshHostCustom: "Custom (teekamu n'omukono)…",
      sshUserTitle: 'Akukozesa',
      sshUserDesc: 'Njeru = ~/.ssh/config oba akukozesa kati.',
      sshUserPlaceholder: 'okuva mu ~/.ssh/config',
      sshPortTitle: 'Ekifo',
      sshPortDesc: 'Njeru = 22 oba ekifo kya ~/.ssh/config.',
      sshKeyTitle: "Ekiwandiiko ky'obukakasa",
      sshKeyDesc: "Ekkubo ly'ekikwakkiriza eky'ekyama. Njeru = ssh-agent oba ~/.ssh/config.",
      sshOpenAmerPathTitle: 'Ekkubo lya OpenAmer (kya kwesalirawo)',
      sshOpenAmerPathDesc: "Ekkubo lyonna erya openamer ey'ewala. Njeru = kizuulwa kyokka.",
      sshOpenAmerPathPlaceholder: 'kizuulwa kyokka',
      sshTestConnection: 'Gezesa SSH',
      sshConnect: 'Yungako',
      sshButtonsHint: 'Tereka kikola ku kutandika okuddako. Yungako eddamu okukwatagana kati.',
      sshReachable: (host, platform) => `Kituukikako: ${host} (${platform}) — OpenAmer azuuliddwa`,
      sshIncompleteHost: 'Teekamu kyuma kya SSH nga tonnayungako.',
      sshErrUnreachable: 'Tesobodde kutuuka ku kyuma ekyo ne SSH. Kebera kyuma, ekifo ne yintaneeti yo.',
      sshErrAuth:
        'Okukakasa kwa SSH kulemese. Teekamu ekikwakkiriza kyo mu ssh-agent (ssh-add) oba teeka IdentityFile mu ~/.ssh/config — OpenAmer ekola ssh nga tebuuzizza.',
      sshErrHostKey:
        "Ekikwakkiriza kya kyuma KIKYUKIDDE okuva lw'oyungidde okusembayo. Kakasa nti kino kisuubirwa, oluvannyuma kola ssh-keygen -R <host> oddemu oyungako.",
      sshErrNotInstalled:
        "OpenAmer teteekeddwa ku kyuma eky'ewala. Kiteeke eyo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oba teeka ekkubo lya OpenAmer.",
      sshErrPlatform:
        "Kyuma ky'ewala etakkiriziddwa. Enkola ya SSH ya OpenAmer Desktop ekkiriza Linux, macOS ne Windows.",
      sshErrTimeout: 'Okukwatagana kwa SSH kuwedde obudde. Kyuma kiyinza obutatuukikako oba kwebase.',
      sshErrUpdateRequired: "Zuza OpenAmer ku kyuma eky'ewala nga tonnayungako ne SSH ya Desktop.",
      sshErrUnknown: 'Okukwatagana kwa SSH kulemese.'
    },
    keys: {
      loading: "Kutikka ebikwakkiriza API n'ebikweka...",
      failedLoad: 'Ebikwakkiriza API biremese okutikka',
      empty: 'Tewali kitegekeddwa mu kitundu kino.'
    },
    mcp: {
      loading: 'Kutikka seva za MCP...',
      failedLoad: 'Entegeka ya MCP eremese okutikka',
      nameRequiredTitle: 'Erinnya lyetaagisa',
      nameRequiredMessage: "Wa seva eno ya MCP ekikwakkiriza ky'entegeka.",
      objectRequired: 'Entegeka ya seva erina okuba ekintu kya JSON',
      invalidJson: 'JSON ya MCP etali ntuufu',
      saveFailed: 'Okutereka kulemese',
      removeFailed: 'Okujjako kulemese',
      gatewayUnavailableTitle: 'Gateway teriwo',
      gatewayUnavailableMessage: 'Ddamu oyungako gateway nga tonnatikka MCP.',
      reloadedTitle: 'Ebikozesebwa bya MCP bidamu okutikka',
      reloadedMessage: "Endabika empya z'ebikozesebwa zikola ku mikolo emipya.",
      reloadFailed: 'Okuddamu okutikka MCP kulemese',
      savedTitle: 'Seva ya MCP eterekeddwa',
      savedMessage: name => `${name} ekola oluvannyuma lw'okuddamu okutikka MCP.`,
      newServer: 'Seva empya',
      reload: 'Ddamu otikke MCP',
      reloading: 'Okuddamu okutikka...',
      emptyTitle: 'Tewali seva za MCP',
      emptyDesc: 'Yongera seva ya stdio oba HTTP okulaga ebikozesebwa bya MCP.',
      disabled: 'kizikiddwa',
      editServer: 'Kyusa seva',
      name: 'Erinnya',
      serverJson: 'JSON ya seva',
      remove: 'Jjako',
      saveServer: 'Tereka seva',
      test: 'Gezesa okukwatagana',
      testing: 'Kugezesa...',
      testOk: count => `Oyungidde — ${count} ekikozesebwa ${count === 1 ? '' : 's'} kiriiwo`,
      testFailed: 'Okukwatagana kulemese',
      enableServer: name => `Kkiriza ${name}`,
      disableServer: name => `Zikira ${name}`,
      serverEnabled: name => `${name} ekkiriziddwa — kikola ku mirimu emipya.`,
      serverDisabled: name => `${name} ezikiddwa — kikola ku mirimu emipya.`,
      toggleFailed: name => `Kiremese okukyusa ${name}`,
      tabServers: 'Seva',
      tabCatalog: 'Olukalala',
      catalogLoading: 'Kutikka olukalala lwa MCP...',
      catalogLoadFailed: 'Olukalala lwa MCP lulemese okutikka',
      catalogEmpty: 'Tewali kitundu kya lukalala kiriiwo.',
      catalogInstalled: 'Kiteekeddwa',
      catalogEnabled: 'Kikkiriziddwa',
      catalogNeedsInstall: 'Kyetaaga okuzimbibwa',
      catalogInstall: 'Teeka',
      catalogInstalling: 'Kutteeka...',
      catalogInstallStarted: name => `Kutteeka ${name}... kikola ku mirimu emipya bwe kimala.`,
      catalogInstallFailed: name => `Kiremese okuteeka ${name}`,
      catalogEnvPrompt: name => `${name} yeetaaga ebikweka`,
      catalogEnvRequired: 'Jjuza ebitundu ebyetaagisa nga tonnateeka.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} kikkiriziddwa`,
      statusConnecting: 'Kuyungako…',
      statusNeedsAuth: 'Kyetaaga okukakasa',
      statusError: 'Ensobi',
      statusOff: 'Tekikola',
      allServers: 'Seva zonna',
      authenticatedTitle: 'Kikakasiddwa',
      authenticatedMessage: (server, count) => `${server}: ${count} ebikozesebwa`,
      waitingForBrowser: 'Kilinda navegatori…',
      authenticate: 'Kakasa',
      unsavedConnect: 'Tetereddwa — tereka mcp.json okuyungako.',
      enableTool: tool => `Kkiriza ${tool}`,
      disableTool: tool => `Zikira ${tool}`,
      noOutput: 'Tewali bifuluma nate.'
    },
    model: {
      loading: 'Kutikka entegeka ya model...',
      appliesDesc: 'Kikola ku mirimu emipya. Kozesa olonda lwa model mu kiwandiiko okukyusa emboozi ekola.',
      provider: 'Omuwa',
      model: 'Modeli',
      applying: 'Kukozesa...',
      defaultsLabel: 'Ebya butongole',
      reasoning: 'Okulowooza',
      reasoningOff: 'Tekikola',
      defaultsFailed: 'Kiremese okutereka ebya butongole bya model',
      auxiliaryTitle: 'Model za kyeyambisibwa',
      resetAllToMain: 'Zzaa byonna ku nkulu',
      auxiliaryDesc: 'Emirimu egikyeyambisa gikola ku model enkulu. Wa omulimu gwonna model eya njawulo okugikyusa.',
      setToMain: 'Teeka ku nkulu',
      change: 'Kyusa',
      autoUseMain: 'otomatiki · kozesa model enkulu',
      providerDefault: '(ya butongole ya muwa)',
      fallbackAdd: 'Yongera eddiza',
      fallbackEmpty: "Tewali model za ddiiza — model ya butongole ekozesebwa okutuusa bw'erekeddwa.",
      notInCatalog: 'teri ku lukalala lwa model lwa muwa ono — okukuba kuyinza okudda ku ddiza.',
      tasks: {
        vision: {
          label: 'Okulaba',
          hint: 'Okwekenneenya ekifaananyi'
        },
        web_extract: {
          label: 'Okuggya ku web',
          hint: 'Okufunza omukutu'
        },
        compression: {
          label: 'Okukendeeza',
          hint: 'Okukendeeza ebikwatagana'
        },
        skills_hub: {
          label: "Ekitebe ky'obusobozi",
          hint: 'Okunoonya obusobozi'
        },
        approval: {
          label: 'Okukakasa',
          hint: "Okukakasa otomatiki okw'amagezi"
        },
        mcp: {
          label: 'MCP',
          hint: 'Okutambuza ebikozesebwa bya MCP'
        },
        title_generation: {
          label: 'Okukola omutwe',
          hint: "Emitwe gy'emirimu"
        },
        curator: {
          label: 'Omukuumi',
          hint: 'Okukebera okukozesa obusobozi'
        }
      },
      moaDesc:
        "Tegeka presets ezirina amannya ezirabika ng'emodeli wansi wa provider ya Mixture of Agents. Omukung'aani y'emodeli ekola - edduka buli mutendera mu loop ya tool era ebisinga ku bisale by'okudduka bikubibwa ku provider yaayo.",
      staleAux: (count, names, provider) =>
        `${count} omulimu omuyambi${count === 1 ? '' : 's'} (${names}) gukyadduka ku ${provider}, si modeli yo enkulu.`,
      otherProviders: 'providers endala',
      setDefault: 'Tegeka default',
      addPreset: 'Yongera preset',
      addReference: "Yongera modeli ey'okulabirako",
      aggregator: "Omukung'aani"
    },
    providers: {
      connectAccount: 'Yungako akawunti',
      haveApiKey: 'Olina ekikwakkiriza API mu kifo?',
      intro:
        "Yingira n'okwewandiisa — tewali kikwakkiriza API kya kukoppa. OpenAmer ekukolera okuyingira mu navegatori, wano mu app.",
      connected: 'Oyungidde',
      collapse: 'Kendeeza',
      connectAnother: 'Yungako omuwa mulala',
      otherProviders: 'Bawa abalala',
      disconnect: 'Yawukana',
      disconnectInTerminal: "Yawukana (ekola ekiragiro ky'okujjako mu terminal)",
      removeConfirm: provider => `Jjako ${provider}?`,
      removeExternalGeneric: provider => `${provider} emanedjibwa CLI yaayo — ggyako eyo.`,
      removeKeyManaged: provider => `${provider} etegekeddwa n'ekikwakkiriza API. Ggyako mu Bikwakkiriza API.`,
      removeTerminalConfirm: (provider, command) =>
        `Yawukana ne ${provider}? Kino kikola "${command}" mu terminal okujjako ekikweka.`,
      removeTerminalRunning: provider => `Kukola okwawukana kwa ${provider} mu terminal…`,
      removedTitle: 'Akawunti ejjiddwa',
      removedMessage: provider => `${provider} ejjiddwa.`,
      failedRemove: provider => `Tesobodde kujjako ${provider}`,
      noProviderKeys: 'Tewali bikwakkiriza API bya muwa biriiwo.',
      searchKeys: 'Noonya bawa…',
      noKeysMatch: "Tewali muwa akwatagana n'okunoonya kwo.",
      localEndpoint: {
        title: "Ekikomererwa ky'awaka / ekya njawulo",
        description:
          "Kkomerera OpenAmer ku kikomererwa kyonna ekikola ne OpenAI (Zyphra, vLLM, llama.cpp, Ollama, n'ebirala)."
      },
      loading: 'Kutikka bawa...'
    },
    sessions: {
      loading: 'Kutikka emirimu egiterekeddwa…',
      archivedTitle: 'Emirimu egiterekeddwa',
      archivedIntro:
        "Emboozi eziterekeddwa zikwekeddwa ku lubaawo lw'ebweru naye zisigaza obubaka bwonna. Ctrl/⌘-nyiga ku mboozi ku lubaawo lw'ebweru okugitereka.",
      emptyArchivedTitle: 'Tewali kiterekddwa',
      emptyArchivedDesc: 'Tereka emboozi okugikweka wano.',
      unarchive: 'Jjako okutereka',
      deletePermanently: 'Sangula emirembe gyonna',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kizziddwa',
      deleteConfirm: title => `Sangula emirembe gyonna "${title}"? Tekisobola kuddamu.`,
      autoArchiveTitle: 'Tereka otomatiki emboozi enkadde',
      autoArchiveDesc:
        "Tereka otomatiki emboozi z'otakwatangako kumala. Emboozi ezikume ziteerekebwa, era tewali kisangulwa — emboozi eziterekeddwa zijja wano.",
      autoArchiveDaysLabel: 'Tereka oluvannyuma lwa',
      autoArchiveDaysUnit: 'nnaku ezitaweebwa',
      autoArchiveFailed: 'Tesobodde kukyusa okutereka otomatiki',
      defaultDirTitle: 'Ekifo kya purojekiti eya butongole',
      defaultDirDesc:
        "Emirimu emipya gitandikira mu kifo kino okugyako bw'olonda kirala. Leka nga kiteekeddwa okukozesa ekifo kyo eky'awaka.",
      defaultDirUpdated: 'Ekifo kya purojekiti ekya butongole kikyusiddwa — tandika emboozi empya (Ctrl/⌘+N) kikkole.',
      defaultsTo: label => `Ya butongole: ${label}.`,
      change: 'Kyusa',
      choose: 'Londa',
      clear: 'Jjako',
      notSet: 'Tekiteekeddwa',
      failedLoad: 'Tesobodde kutikka emirimu egiterekeddwa',
      unarchiveFailed: 'Okujjako okutereka kulemese',
      deleteFailed: 'Okusangula kulemese',
      updateDirFailed: 'Tesobodde kukyusa ekifo kya butongole',
      clearDirFailed: 'Tesobodde kujjako ekifo kya butongole'
    },
    toolsets: {
      loadingConfig: 'Kutikka entegeka',
      savedTitle: 'Ekikweka kiterekeddwa',
      savedMessage: key => `${key} kikyusiddwa.`,
      removedTitle: 'Ekikweka kijjiddwa',
      removedMessage: key => `${key} kijjiddwa.`,
      failedSave: key => `Kiremese okutereka ${key}`,
      failedRemove: key => `Kiremese okujjako ${key}`,
      failedReveal: key => `Kiremese okulaga ${key}`,
      removeConfirm: key => `Jjako ${key} mu .env?`,
      set: 'Teeka',
      notSet: 'Tekiteekeddwa',
      selectedTitle: 'Omuwa alondeddwa',
      selectedMessage: provider => `${provider} kati akola.`,
      failedSelect: provider => `Kiremese okulonda ${provider}`,
      failedLoad: "Entegeka y'ebikozesebwa eremese okutikka",
      noProviderOptions:
        "Ekitebe kino ky'ebikozesebwa tekirina kulonda kwa muwa — kikkiriza era kikola n'entegeka yo kati.",
      noProviders: 'Tewali muwa ariwo ku kitebe kino kati.',
      ready: 'Kyetegefu',
      needsSignIn: 'Kyetaaga okuyingira',
      needsSetup: 'Kyetaaga kutegekebwa',
      openamerIncluded: "Kirimu n'okwewandiisa kwa OpenAmer — yingira mu Portal ya OpenAmer okukikakasa.",
      openamerAuthNeededTitle: 'Yingira mu Portal ya OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} eterekeddwa naye terikola okutuusa lw'oyingira mu Portal ya OpenAmer.`,
      openamerAuthSignIn: 'Yingira',
      openamerAuthDoneTitle: 'Portal ya OpenAmer eyungiddwa',
      openamerAuthDoneMessage: "Seva zo z'okwewandiisa kati zikola.",
      openamerAuthFailed: 'Okuyingira mu Portal ya OpenAmer tekujjudde',
      noApiKeyRequired: 'Tewali kikwakkiriza API kya kwetaagisa.',
      postSetupHint: step =>
        `Seva eno yeetaaga okuteekebwa omulundi gumu (${step}). Ekola ku kyuma kino — kiyinza okutwala eddakiika.`,
      postSetupInstalledHint: 'Kiteekeddwa. Ddamu okutegeka bwokka bwe wabaawo ekiremeddwa.',
      postSetupRun: 'Kola okutegeka',
      postSetupRerun: 'Ddamu okutegeka',
      postSetupInstalled: 'Kiteekeddwa',
      postSetupRunning: 'Kutteeka…',
      postSetupStarting: 'Kutandika…',
      postSetupCompleteTitle: 'Okutegeka kuwedde',
      postSetupCompleteMessage: step => `${step} kiteekeddwa.`,
      postSetupErrorTitle: "Okutegeka kuwedde n'ensoobi",
      postSetupErrorMessage: step => `Kebera ekiwandiiko kya ${step}.`,
      postSetupFailed: step => `Kiremese okukola okutegeka kwa ${step}`,
      webSearchActive: backend => `Okunoonya: ${backend}`,
      webExtractActive: backend => `Okuggya: ${backend}`,
      webCapabilityUnset: 'tekiteekeddwa',
      webUseForSearch: 'Kozesa mu kunoonya',
      webUseForExtract: 'Kozesa mu kuggya',
      webUsedForSearch: "Seva y'okunoonya",
      webUsedForExtract: "Seva y'okuggya",
      webCapabilitySelectedMessage: (provider, capability) => `${provider} kati akola ${capability} ya web.`,
      failedSelectCapability: provider => `Kiremese okuteeka ${provider}`,
      loadingModels: 'Kutikka olukalala lwa model...',
      modelSectionTitle: 'Modeli',
      modelCount: count => `${count} modeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Ekozesebwa',
      modelDefault: 'ya butongole',
      modelInactiveHint: 'Sooka olonde seva eno okukyusa model yaayo.',
      modelSelectedTitle: 'Model elondeddwa',
      modelSelectedMessage: model => `${model} ekola ku mirimu emipya.`,
      failedSelectModel: model => `Kiremese okulonda ${model}`,
      terminalBackend: {
        sectionTitle: "Seva y'okukola",
        loading: "Kukebera seva z'okukola…",
        failedLoad: 'Tesobodde kutikka seva za terminal',
        ready: 'Kyetegefu',
        needsSetup: 'Kyetaaga kutegekebwa',
        unavailable: 'Teriwo',
        inUse: 'Ekozesebwa',
        selectedTitle: 'Seva elondeddwa',
        selectedMessage: backend => `Ebiragiro bya terminal kati bikola ne ${backend}. Kikola ku mirimu emipya.`,
        failedSelect: backend => `Kiremese okulonda ${backend}`,
        needsSetupHint: "Osobola okulonda seva eno kati — ebiragiro bijja kurema okutuusa okutegeka lw'okuggwa."
      }
    },
    customEndpoints: {
      title: "Enkomerero ez'omukozesa",
      delete: 'Sazaamu enkomerero',
      emptyTitle: "Tewali nkomerero z'omukozesa",
      emptyDesc: 'Yongera enkomerero ekwatagana ne OpenAI wansi.',
      providerId: "ID y'omuweereza",
      endpointUrl: "URL y'enkomerero",
      defaultModel: 'Modeli eya bulijjo',
      apiKey: 'Ekisumuluzo kya API',
      useForNewChats: 'Kozesa ku kwogerako okupya',
      discover: 'Yoonyoola amodeli',
      newEndpoint: 'Endpoint empya'
    },
    computerUse: {
      checking: 'Okunoonya obutambala bwa Computer Use…',
      installHint: 'Sika cua-driver backend wansi okutambula omushini guno.',
      screenRecording: 'Okuyita ekkasa ekkasa',
      driverHealth: 'Obulamu bwa Driver',
      ready: "Computer Use gyendi. Gamba agent okuzimba app n'okukola click."
    },
    uninstall: {
      dangerZone: 'Ekizibu',
      confirm: 'Kkubiriza okusika',
      action: 'Sika OpenAmer',
      guiTitle: 'Sika Chat GUI yokka',
      guiDesc: "Ggya app guno gwa desktop. Agent wa OpenAmer, config yo, n'ebisanyulwa byonna bibeerawo.",
      guiConsequence: "Chat GUI ya desktop (app guno n'ebintu byayo)",
      liteTitle: "Sika GUI n'agent, weka data yange",
      liteDesc: "Ggya app n'agent wa OpenAmer, naye weka config, ebisanyulwa, n'ebisirise okusika omulimu omulala.",
      liteConsequence: "Chat GUI n'agent wa OpenAmer (config, ebisanyulwa, n'ebisirise bibeerawo)",
      fullTitle: 'Sika byonna',
      fullDesc:
        "Ggya app, agent, n'ebintu byonna by'omukozesa - config, ebisanyulwa, emirimu egitegeka, ebisirise, n'ebisanyulwa by'okukozesa.",
      fullConsequence:
        "BYONNA - Chat GUI, agent wa OpenAmer, n'ebintu byonna byo bya config, ebisanyulwa, ebisirise, n'ebisanyulwa by'okukozesa"
    },
    billingUi: {
      threshold: 'Ekikomo',
      thresholdAria: "Ekikomo ky'okuzimba kyokka",
      reloadTo: 'Yongera okutuusa',
      reloadToAria: "Omuwendo gw'okuzimba kyokka ogw'okuyongera",
      turnOffQuestion: 'Zizya okuzimba kyokka?',
      turnOff: 'Zizya',
      disable: 'Kikayaza',
      openVerification: 'Fumba olunaku lwa kukebera',
      dismiss: 'Bika',
      waiting: 'Tindiriza olunaku lwa kukebera…',
      verifyToContinue: 'Kinyereza okutandika',
      openPortal: 'Fumba olunaku lwa mubiri',
      currentPlan: 'Ennaku enkadde',
      scheduled: "Y'obudde",
      downgrade: 'Kannya ennaku',
      backToBilling: 'Doolo ku ssente',
      plans: 'Ennaku',
      noPlans: 'Tewali ennaku ezibweru okunyalukirwa ka kati.',
      tryAgain: 'Yero ko omuliro'
    },
    memoryProvider: {
      loadFailed: error => `Eby'obukugu by'omukulembeze bitadde okusanyizibwa: ${error}`,
      retry: 'Yero ko omuliro',
      loading: "Ttitika ennaku z'omutwala w'ekyobuko...",
      settingsTitle: label => `Enteekateeka za ${label}`,
      pillSet: label => `${label} kiteekeddwa`,
      pillUnset: label => `${label} tekiteekeddwa`,
      fullConfig: 'Ennaku yonna…'
    }
  },
  skills: {
    tabSkills: 'Obusobozi',
    tabToolsets: 'Ebikozesebwa',
    tabMcp: 'MCP',
    tabHub: 'Kebera Hub',
    all: 'Byonna',
    searchSkills: 'Noonya obusobozi...',
    searchToolsets: 'Noonya ebikozesebwa...',
    refresh: 'Zzaako obusobozi',
    refreshing: 'Okuzzaako obusobozi',
    loading: 'Kutikka obusobozi...',
    noSkillsTitle: 'Tewali busobozi buzuliddwa',
    noSkillsDesc: 'Gezaako okunoonya okugazi oba ekitundu kirala.',
    noToolsetsTitle: 'Tewali kibe kya bikozesebwa kizuliddwa',
    noToolsetsDesc: 'Gezaako okunoonya okugazi.',
    noDescription: 'Tewali nnyinyonnyola.',
    configured: 'Kitegekeddwa',
    needsKeys: 'Kyetaaga ebikwakkiriza',
    visionModelHint:
      "Okulaba kukozesa entegeka ya model ey'omunda — model esobola okulaba ekifaananyi elondeddwa eyo, tekiri ku muwa wano.",
    visionModelLink: "Londa model y'okulaba mu Ntegeka → Model",
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} bibe by'ebikozesebwa bikkiriziddwa`,
    configureToolset: label => `Tegeka ${label}`,
    toggleToolset: label => `Kyusa ekitebe ${label}`,
    skillsLoadFailed: 'Obusobozi buremese okutikka',
    toolsetsRefreshFailed: "Ebitebe by'ebikozesebwa biremese okuzzaako",
    skillEnabled: 'Obusobozi bukuumiibwa',
    skillDisabled: 'Obusobozi buzikiddwa',
    toolsetEnabled: 'Ekitebe kikkiriziddwa',
    toolsetDisabled: 'Ekitebe kizikiddwa',
    appliesToNewSessions: name => `${name} ekola ku mirimu emipya.`,
    failedToUpdate: name => `Kiremese okuza ${name}`,
    sortMostUsed: 'Ekozesebwa ennyo',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Ekozesebwa ennyo',
    sortLeastUsedAsc: '↑ Ekozesebwa kitono',
    enableAll: 'Kkiriza byonna',
    disableAll: 'Zikira byonna',
    disableUnused: 'Zikira ebiteekozeseddwa',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} kikyusiddwa ku mirimu emipya.`,
    bulkNoChange: 'Tewali kyokukyusa.',
    usageCount: count => `ekozeseddwa ${count}×`,
    provenance: {
      agent: 'Byeyigidde',
      bundled: 'Bya munda',
      hub: 'Ekifo'
    },
    emptyNoneFound: noun => `Tewali ${noun} zuliddwa`,
    emptyNothingMatches: query => `Tewali kikwatagana ne “${query}”.`,
    emptyNoneAvailable: noun => `Tewali ${noun} eriwo nate.`,
    changesApplyNewSessions: 'Enkyukakyuka zikola ku mirimu emipya.',
    skillUpdated: 'Obusobozi bukyusiddwa',
    edit: 'Kyusa',
    archive: 'Tereka',
    skillArchivedTitle: 'Obusobozi buterekeddwa',
    skillArchivedMessage: 'Busobola okuzzibwa ne openamer curator restore.',
    hub: {
      searchPlaceholder: "Noonya mu kitebe ky'obusobozi",
      search: 'Noonya',
      searching: 'Kunoonya...',
      connectingHubs: "Kuyungako ku bitebe by'obusobozi...",
      connectedHubs: 'Ebitebe ebyungiddwa:',
      featured: 'Obusobozi obulondeddwa',
      landingHint:
        "Noonya mu kitebe okukebera obusobozi obusobola okuteekebwa okuva ku lukalala olw'omunda, GitHub n'ebyanjula by'abantu.",
      noResults: 'Tewali busobozi bukwatagana mu kitebe.',
      resultCount: (count, ms) => `${count} ekivudde ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kuwedde obudde: ${sources}`,
      installed: 'Kiteekeddwa',
      install: 'Teeka',
      installing: 'Kutteeka...',
      uninstall: 'Ggyaako',
      uninstalling: 'Kuggyaako...',
      updateAll: 'Zuza ebiteekeddwa',
      updating: 'Okuzuza...',
      preview: 'Laba',
      scan: 'Kebera',
      scanning: 'Kukebera...',
      close: 'Ggalawo',
      files: 'Ebiwandiiko',
      noReadme: 'Obusobozi buno tebulina kulaga SKILL.md.',
      trust: {
        builtin: 'kya munda',
        trusted: 'kyesigika',
        community: "ky'abantu"
      },
      verdictSafe: 'Kya mukisa',
      verdictCaution: 'Weegendereze',
      verdictDangerous: 'Kya bulabe',
      policyAllow: 'Okuteeka kukkiriziddwa',
      policyAsk: 'Kebera nga tonnateeka',
      policyBlock: "Okuteeka kuziyiziddwa n'amateeka",
      findings: count => `${count} okuzuula${count === 1 ? '' : 's'}`,
      noFindings: 'Tewali kizuliddwa mu bukumi.',
      installStarted: name => `Kutteeka ${name}...`,
      uninstallStarted: name => `Kuggyaako ${name}...`,
      updateStarted: 'Okuzuza obusobozi obuttekeddwa...',
      actionFailed: "Ekikolwa ky'obusobozi kiremese",
      actionLog: "Ekiwandiiko ky'ebikolwa",
      loadFailed: "Ekitebe ky'obusobozi kiremese okutikka",
      previewFailed: 'Okulaga obusobozi kulemese',
      scanFailed: 'Okukebera obukumi kulemese',
      searchFailed: 'Okunoonya mu kitebe kulemese'
    },
    tabPlugins: 'Pulagini',
    searchPlugins: 'Noonya plugins...',
    pluginsCount: n => `${n} pulagini`,
    pluginsEmptyTitle: 'Tewali plugin eyasobye',
    pluginsEmptyDesc: "Sika emu okuva mu Git repository ey'olugero — plugins z'agent tezikola okutuusa bwe zifungulwa.",
    pluginsNoMatch: "Tewali plugin efananagana n'eno",
    pluginsLoadFailed: 'Twasobola okutandika plugins',
    pluginsInstall: 'Teeka',
    pluginsInstallOk: name => `Plugin "${name}" esikiddwa`,
    pluginsInstallFailed: 'Okusika kwafuna okuleka',
    pluginsInstallPlaceholder: 'owner/repo oba https://github.com/owner/repo',
    pluginsRescan: 'Noonya nate',
    pluginsRescanFailed: 'Okunoonya nate kwafuna okuleka',
    pluginsStatusDisabled: 'eziziddwa',
    pluginsStatusEnabled: 'ezifungulwa',
    pluginsSearchFailed: 'Okunoonya ku GitHub kwafuna okuleka',
    pluginsDiscoverAction: query => `Noonya ku GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoriyo eziriko akabonero openamer-plugin ku "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Tewali kyonna ku GitHub ku "${query}" — okunoonya kunoonya repositories ezina topic ey'openamer-plugin, era okunoonya ku GitHub okutali na kitiibwa kulimiddwa. Sika owner/repo ennyangu waggulu.`,
    pluginsStatusInactive: 'etali mu kukola',
    pluginsToggleFailed: 'Twasobola okukyusa obume bwa plugin'
  },
  starmap: {
    title: "Ekifaananyi ky'ebijjukizo",
    subtitle: (nodes, clusters) => `${nodes} obusobozi mu ${clusters} ebitundu`,
    close: "Ggalawo ekifaananyi ky'ebijjukizo",
    refresh: 'Zzaako',
    memory: 'Ebijjukizo',
    filterAll: 'Byonna',
    filterUsed: 'Ebikozeseddwa',
    filterLearned: 'Ebyeyigidde',
    viewGraph: 'Ekifaananyi',
    loadFailed: "Tesobodde kutikka kifaananyi ky'ebijjukizo",
    loading: 'Kutikka…',
    emptyTitle: 'Tewali kyeyigidde nate',
    emptyDesc: "Nga OpenAmer ezimba obusobozi n'ebijjukizo by'omulimu gwo, bijja kulabika wano.",
    share: 'Gabana ekifaananyi',
    shareHint:
      "Koppa koodi okugabana ekifaananyi kino, oba teekamu emu okutikka. Kirimu enteeeketeeke bwokka, tewali bijjukizo byo oba biwandiiko by'obusobozi.",
    shareTitle: 'Yingiza / fulumya ekifaananyi',
    sharePlaceholder: "Teekamu koodi y'ekifaananyi…",
    copy: "Koppa koodi y'ekifaananyi",
    copied: 'Kikoppiddwa!',
    importMap: 'Yingiza ekifaananyi',
    importBtn: 'Tikka',
    importEmpty: "Teekamu koodi y'ekifaananyi okukitikka.",
    importSuccess: nodes => `Kikiddwa ekifaananyi ne ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'kifaananyi kyingiziddwa',
    resetToMine: 'Ddayo ku kifaananyi kyange'
  },
  agents: {
    close: 'Ggalawo bammirimu',
    title: "Omuti gw'okuzzaala",
    subtitle: "Obukola bwa bammirimu ab'omunda ku mukolo guno.",
    emptyTitle: "Tewali mmirimu w'omunda akola",
    emptyDesc: 'Omukolo bwe guwa omulimu, bammirimu abaana balaga ebikoleddwa wano.',
    running: 'Bakola',
    failed: 'Balemese',
    done: 'Bawedde',
    streaming: 'Batambuza',
    files: 'Ebiwandiiko',
    moreFiles: count => `+${count} ebiwandiiko ebirala`,
    delegation: index => `Okuwa omulimu ${index}`,
    workers: count => `${count} bakola`,
    workersActive: count => `${count} bakola`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} bakola`,
    failedCount: count => `${count} balemese`,
    toolsCount: count => `${count} ebikozesebwa`,
    filesCount: count => `${count} ebiwandiiko`,
    updatedAgo: age => `kikyusiddwa ${age}`,
    ageNow: 'kati',
    ageSeconds: seconds => `${seconds} s eziyise`,
    ageMinutes: minutes => `${minutes} min eziyise`,
    ageHours: hours => `${hours} h eziyise`,
    ageDays: days => `${days} nnaku eziyise`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} akabonero`
  },
  commandCenter: {
    close: "Ggalawo ekitebe ky'ebiragiro",
    paletteTitle: "Olukalala lw'ebiragiro",
    back: 'Ddayo',
    searchPlaceholder: "Noonya emirimu, endabika n'ebikolwa",
    goTo: 'Genda ku',
    goToSession: 'Genda ku mukutu',
    branches: 'Ebitabi',
    commands: 'Ebiragiro',
    startInBranch: branch => `Emboozi empya mu ${branch}`,
    commandCenter: "Ekitebe ky'ebiragiro",
    appearance: 'Endabika',
    settings: 'Entegeka',
    changeTheme: 'Kyusa theme',
    changeColorMode: 'Kyusa enkola ya langi…',
    pets: {
      title: 'Banyonyi',
      placeholder: 'Noonya banyonyi…',
      loading: 'Kutikka galeri ya petdex…',
      error: 'Tesobodde kutuuka ku galeri ya petdex.',
      staleBackend: 'Ddamu otandike OpenAmer okukozesa banyonyi — seva ya kale okusinga ekintu kino.',
      empty: 'Tewali nyonyi ikwatagana.',
      turnOff: 'Zikira',
      turnOn: 'Koleza',
      installed: 'Kiteekeddwa',
      generatedTag: 'Kikolebwa',
      adoptFailed: 'Tesobodde kukkiriza kanyonyi oyo.',
      toggleFailed: 'Tesobodde kukyusa kanyonyi.',
      noneAvailable: 'Tewali nyonyi eriwo — londa emu wammanga okuteeka.'
    },
    generatePet: {
      title: 'Kola kanyonyi',
      placeholder: 'Nnyonnyola kanyonyi akolebwe…',
      promptHint: 'Wandiika ennyinyonnyola, oluvannyuma nyiga Enter okukola endabika nnya.',
      readyHint: 'Nyiga Enter okukola endabika nnya okuva ku nnyinyonnyola yo.',
      generate: 'Kola',
      generating: 'Kukola…',
      retry: 'Ddamu ogezeeko',
      hatch: 'Zaawo',
      spawning: 'Kuzzaala…',
      hatching: 'Kuzzaala kanyonyi ko…',
      hatchingSub: 'Kumuwa obulamu…',
      hatched: 'Azaddwa!',
      hatchRow: (_state, done, total) => `Kuteebereza ekifaananyi ${done} ku ${total}…`,
      hatchComposing: 'Okugattika…',
      hatchSaving: 'Kiri kumpi…',
      namePlaceholder: 'Tuuma erinnya lya kanyonyi ko',
      staleBackend: 'Zuza OpenAmer okukola banyonyi.',
      backgroundHint: 'Osobola okuggala kino — OpenAmer ejja kukutegeeza bwe kinaamala.',
      slowProviderHint: 'Kino kiyinza okutwala eddakiika nnyingi',
      remix: 'Kola endala',
      remixConfirmTitle: "Kola endala ey'endabika eno?",
      remixConfirmBody:
        'Kino kikola endabika mpya nga kino kye kikozesebwa okutandika. Kiyinza okutwala eddakiika nnyingi.',
      genericError: 'Okukola kulemese — ddamu ogezeeko oba londa ekiyinzokukozesebwa.',
      referenceImageTooLarge: "Ekifaananyi ky'okwegererako kinene nnyo. Kozesa ekiri wansi wa 16 MB.",
      referenceImageInvalid: 'Tesobodde kusoma ekifaananyi ekyo. Gezaako PNG, JPG, WebP oba GIF.',
      adopt: 'Kkiriza',
      startOver: 'Ddamu otandike'
    },
    installTheme: {
      title: 'Teeka theme…',
      pageTitle: 'Teeka theme',
      placeholder: 'Noonya mu Marketplace ya VS Code...',
      loading: 'Kunoonya mu Marketplace...',
      error: 'Tesobodde kutuuka ku Marketplace.',
      empty: 'Tewali theme ikwatagana.',
      install: 'Teeka',
      installing: 'Kutteeka...',
      installed: 'Kiteekeddwa',
      installs: count => `${count} okuteeka`
    },
    settingsFields: "Ebitundu by'entegeka",
    mcpServers: 'Seva za MCP',
    archivedChats: 'Emboozi eziterekeddwa',
    sections: {
      maintenance: 'Okuddaabiriza',
      sessions: 'Emirimu',
      system: 'Sisitemu',
      usage: 'Okukozesa'
    },
    sectionDescriptions: {
      maintenance: "Okukebera, okutereka, omukuumi n'ebijjukizo",
      sessions: 'Noonya era manedja emirimu',
      system: "Embeera, ebikwata n'ebikolwa bya sisitemu",
      usage: "Token, ebisale n'obukola bw'obusobozi mu budde"
    },
    nav: {
      newChat: {
        title: 'Omukutu omupya',
        detail: 'Tandika omukutu omupya'
      },
      settings: {
        title: 'Entegeka',
        detail: 'Tegeka OpenAmer desktop'
      },
      skills: {
        title: 'Obusobozi',
        detail: 'Obusobozi, ebikozesebwa ne seva za MCP'
      },
      messaging: {
        title: 'Obubaka',
        detail: "Tegeka Telegram, Slack, Discord n'ebirala"
      },
      artifacts: {
        title: 'Ebikolebwa',
        detail: 'Kebera ebifuluma ebikolebwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: "Akatiba k'emirimu",
        detail: 'Noonya, kuma era manedja emirimu'
      },
      system: {
        title: 'Akatiba ka sisitemu',
        detail: 'Embeera ya gateway, ebikwata, okuddamu okutandika/okuzuza'
      },
      usage: {
        title: "Akatiba k'okukozesa",
        detail: "Token, ebisale n'obukola bw'obusobozi"
      }
    },
    providerNavigate: 'Tambula',
    providerSessions: 'Emirimu',
    refresh: 'Zzaako',
    refreshing: 'Okuzzaako...',
    noResults: 'Tewali bivuddeko bikwatagana.',
    pinSession: 'Kuma omukutu',
    unpinSession: 'Ggyaako okukuma omukutu',
    exportSession: 'Fulumya omukutu',
    deleteSession: 'Sangula omukutu',
    noSessions: 'Tewali mukutu nate.',
    gatewayRunning: "Gateway y'obubaka ekola",
    gatewayStopped: "Gateway y'obubaka eyimiridde",
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Emirimu egikola ${count}`,
    restartGateway: 'Ddamu otandike gateway',
    gatewayRestartFailed: 'Okuddamu okutandika gateway kulemese.',
    updateOpenAmer: 'Zuza OpenAmer',
    actionRunning: 'ekola',
    actionDone: 'kiwedde',
    actionFailed: 'kiremese',
    actionStartedWaiting: 'Ekikolwa kitandise, kilinda embeera...',
    loadingStatus: 'Kutikka embeera...',
    recentLogs: 'Ebikwata ebyakayita',
    noLogs: 'Tewali kikwata kitikkiddwa nate.',
    days: count => `${count} n`,
    statSessions: 'Emirimu',
    statApiCalls: 'Okukuba API',
    statTokens: 'Token eziyingira/ezifuluma',
    statCost: 'Ebisale ebigerekebwa',
    actualCost: cost => `ddala ${cost}`,
    loadingUsage: 'Kutikka okukozesa...',
    noUsage: period => `Tewali kukozesa mu ${period} nnaku eziyise.`,
    retry: 'Ddamu ogezeeko',
    dailyTokens: 'Token za buli lunaku',
    input: 'ekiyingira',
    output: 'ekifuluma',
    noDailyActivity: 'Tewali bukola bwa buli lunaku.',
    topModels: 'Model ezisinga',
    noModelUsage: 'Tewali kukozesa model nate.',
    topSkills: 'Obusobozi obusinga',
    noSkillActivity: "Tewali bukola bw'obusobozi nate.",
    actions: count => `${count} ebikolwa`,
    logFile: "Ekiwandiiko ky'ebikwata",
    logLevel: 'Omutendera',
    logSearchPlaceholder: "Filtra ennyiriri z'ebikwata...",
    maintenance: {
      runOps: 'Okukebera',
      doctor: 'Kola doctor',
      doctorDesc: "Kebera obukumi bw'okuteeka, entegeka n'ebawa",
      securityAudit: 'Okukebera obukumi',
      securityAuditDesc: "Kebera entegeka n'obusobozi ku ntegeka ez'obulabe",
      backup: 'Kola okutereka',
      backupDesc: "Zipa entegeka, ebijjukizo, obusobozi n'emirimu",
      debugShare: 'Okugabana debug',
      debugShareDesc: 'Teeka alipoota ennungi + ebikwata, funa ebikwataganyizibwa (kisangulwa kyokka mu ssaawa 6)',
      debugShareRunning: 'Kutteeka alipoota ya debug...',
      debugShareLinks: "Ebikwataganyizibwa by'okugabana",
      debugShareFailed: 'Okugabana debug kulemese',
      copyLink: 'Koppa ekikwataganyizibwa',
      linkCopied: 'Ekikwataganyizibwa kikoppiddwa',
      curator: "Omukuumi w'obusobozi",
      curatorDesc: 'Okukebera mu mabega okutereka obusobozi obukadde obwakolebwa agent',
      curatorPaused: 'Buyimiriziddwa',
      curatorActive: 'Bukola',
      curatorDisabled: 'Buzikiddwa',
      curatorLastRun: when => `Okukola okusembayo ${when}`,
      curatorNeverRan: 'Tekunnakola',
      pause: 'Yimiriza',
      resume: 'Ddamu',
      runNow: 'Kola kati',
      memoryData: 'Ebijjukizo',
      memoryDataDesc: "Ebiwandiiko by'ebijjukizo ebya munda ebiteekebwa mu buli mukutu",
      memoryProvider: name => `Omuwa akola: ${name}`,
      builtinMemory: 'kya munda',
      memoryFile: 'Ebijjukizo bya agent (MEMORY.md)',
      userFile: "Eby'akukozesa (USER.md)",
      bytes: size => size,
      empty: 'njeru',
      resetMemory: 'Zzaa ebijjukizo',
      resetUser: "Zzaa eby'akukozesa",
      resetAll: 'Zzaa byombi',
      resetConfirm: target => `Sangula ${target}? Tekisobola kuddamu.`,
      resetDone: files => `Kisanguddwa ${files}.`,
      resetFailed: 'Okuzzaa ebijjukizo kulemese',
      actionStarted: name => `${name} etandise — kukebera ekiwandiiko...`,
      actionFailed: name => `${name} eremese okutandika`,
      running: 'Kukola...',
      viewLog: "Ekiwandiiko ky'ebikolwa"
    }
  },
  messaging: {
    search: 'Noonya mu bubaka...',
    loading: "Kutikka sefula z'obubaka...",
    loadFailed: "Sefula z'obubaka ziremese okutikka",
    states: {
      connected: 'Eyungiddwa',
      connecting: 'Kuyungako',
      disabled: 'Kizikiddwa',
      fatal: 'Ensobi',
      gateway_stopped: "Gateway y'obubaka eyimiridde",
      not_configured: 'Kyetaaga kutegekebwa',
      pending_restart: 'Kyetaaga okuddamu okutandika',
      retrying: 'Eddamu okugezaako',
      startup_failed: 'Okutandika kulemese'
    },
    unknown: 'Tekimanyiddwa',
    hintPendingRestart: "Ddamu otandike gateway okuva ku lubaawo lw'embeera okukozesa enkyukakyuka eno.",
    hintGatewayStopped: "Tandika gateway okuva ku lubaawo lw'embeera okuyungako.",
    credentialsSet: 'Ebikweka biteekeddwa',
    needsSetup: 'Kyetaaga kutegekebwa',
    gatewayStopped: "Gateway y'obubaka eyimiridde",
    getCredentials: 'Funa ebikweka byo',
    openSetupGuide: "Ggulawo ekirabirizi ky'okutegeka",
    required: 'Kyetaagisa',
    recommended: 'Kikubiriziddwa',
    advanced: count => `Ebya waggulu (${count})`,
    noTokenNeeded:
      "Sefula eno teyeetaaga token wano. Kozesa ekirabirizi ky'okutegeka waggulu, oluvannyuma kikkirize wammanga.",
    enabled: 'Kikkiriziddwa',
    disabled: 'Kizikiddwa',
    unsavedChanges: 'Enkyukakyuka eziterekeddwa',
    saving: 'Kutereka...',
    saveChanges: 'Tereka enkyukakyuka',
    saved: 'Kiterekeddwa',
    replaceValue: "Dda mu kifo ky'ekigambo kati",
    openDocs: 'Ggulawo ebiwandiiko',
    clearField: key => `Jjako ${key}`,
    enableAria: name => `Kkiriza ${name}`,
    disableAria: name => `Zikira ${name}`,
    platformEnabled: name => `${name} ekkiriziddwa`,
    platformDisabled: name => `${name} ezikiddwa`,
    restartToApply: "Enkyukakyuka eno ekola ng'oddemu okutandika gateway.",
    setupSaved: name => `Okutegeka kwa ${name} kuterekeddwa`,
    restartToReconnect: "Ebikweka ebipya bikola ng'oddemu okutandika gateway.",
    keyCleared: key => `${key} kijjiddwa`,
    setupUpdated: name => `Okutegeka kwa ${name} kukyusiddwa.`,
    failedUpdate: name => `Kiremese okuza ${name}`,
    failedSave: name => `Kiremese okutereka ${name}`,
    failedClear: key => `Kiremese okujjako ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: "Kola bot ne @BotFather, oluvannyuma teekamu token gy'akuwa.",
        placeholder: 'Teekamu token ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID z'abakozesa Telegram abakkiriziddwa",
        help: 'Kikubiriziddwa. ID za namba ezawukanibwa ne kakoma okuva ku @userinfobot. Awatali kino, omuntu yenna asobola okuweereza bot yo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxi',
        help: "Kyetaagisa bwokka ku yintaneeti Telegram gy'eziziyiziddwa."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Kola app mu Portal ya Badefi ba Discord, yongeramu bot, oluvannyuma teekamu token yaayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID z'abakozesa Discord abakkiriziddwa",
        help: "Kikubiriziddwa. ID z'abakozesa Discord ezawukanibwa ne kakoma."
      },
      DISCORD_REPLY_TO_MODE: {
        label: "Enkola y'okuddamu",
        help: 'first, all, oba off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kkiriza abakozesa Discord bonna',
        help: "Ky'okwongera bwokka. Bwe kiba ddala, omuntu yenna asobola okuweereza bot awatali lukalala."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID ya olusenge lw'awaka",
        help: 'Olusenge gye bot eweereza obubaka obukolebwa (ebifuluma bya cron, ebijjukiza).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Erinnya ly'olusenge lw'awaka",
        help: "Erinnya ly'okulaga ery'olusenge lw'awaka mu bikwata n'embeera."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kkiriza abakozesa iMessage bonna',
        help: 'Bwe kiba ddala, buuka olukalala lwa BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kkiriza abakozesa Mattermost bonna'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Olusenge lw'awaka"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kkiriza abakozesa QQ bonna'
      },
      QQBOT_HOME_CHANNEL: {
        label: "Olusenge lw'awaka QQ",
        help: 'Olusenge oba ekibiina kya butongole okutuusa cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Erinnya ly'olusenge lw'awaka QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: "Kozesa token ya bot okuva mu OAuth & Permissions ng'omaze okuteeka app yo ya Slack.",
        placeholder: 'Teekamu token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Kozesa token ya app eyetaagisa ku nkola ya Socket.',
        placeholder: 'Teekamu token ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: "ID z'abakozesa Slack abakkiriziddwa",
        help: "Kikubiriziddwa. ID z'abakozesa Slack ezawukanibwa ne kakoma."
      },
      MATTERMOST_URL: {
        label: 'URL ya seva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID z'abakozesa abakkiriziddwa",
        help: "Kikubiriziddwa. ID z'abakozesa Mattermost ezawukanibwa ne kakoma."
      },
      MATRIX_HOMESERVER: {
        label: "URL ya seva ey'awaka",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token y'okukozesa"
      },
      MATRIX_USER_ID: {
        label: "ID y'akukozesa bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID z'abakozesa Matrix abakkiriziddwa",
        help: "Kikubiriziddwa. ID z'abakozesa ezawukanibwa ne kakoma mu nkola @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya lutindo lwa Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya lutindo lwa REST signal-cli olukola.'
      },
      SIGNAL_ACCOUNT: {
        label: "Ennamba y'essimu",
        help: 'Ennamba eteekeddwa ku lutindo lwo lwa signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abakozesa Signal abakkiriziddwa',
        help: 'Kikubiriziddwa. Ebimanyisa Signal ebyawukanibwa ne kakoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Kkiriza olutindo lwa WhatsApp',
        help: "Kiteekebwa otomatiki n'ekyusa wammanga. Leka nga bwe kiri okugyako bw'omanya nti okikyetaaga."
      },
      WHATSAPP_MODE: {
        label: 'Enkola ya lutindo'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abakozesa WhatsApp abakkiriziddwa',
        help: "Kikubiriziddwa. Ennamba z'essimu oba ID za WhatsApp ezawukanibwa ne kakoma."
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Noonya webhooks...',
    loading: 'Kutikka webhooks...',
    loadFailed: 'Webhooks ziremese okutikka',
    subscriptions: (count: number) => `Okuwandiika (${count})`,
    hint: "Enkyukakyuka z'okuwandiika zidam okutikka obutereevu ng'omufuna akola. Okuwandiika okuzikiddwa kugaana ebijja.",
    empty: 'Tewali kuwandiika kwa webhook nate.',
    disabledTitle: 'Omufuna wa webhook azikiddwa',
    disabledBody:
      "Webhooks ze sefula yaayo ya gateway. Zikkirize wano okukkiriza ebijja bya HTTP; olusenge lw'emboozi lukyetaagisa bwokka ng'okuwandiika kutuusa ku Telegram, Discord, Slack oba olusenge lulala.",
    enable: 'Kkiriza webhooks',
    enabling: 'Kukkiriza...',
    enabled: (name: string) => `Kikkiriziddwa: "${name}"`,
    disabled: (name: string) => `Kizikiddwa: "${name}"`,
    enableRow: 'Kkiriza',
    disableRow: 'Zikira',
    delete: 'Sangula',
    deleting: 'Kusangula...',
    deleted: 'Webhook esanguddwa',
    deleteTitle: 'Sangula webhook',
    deleteDescPrefix: 'Kino kijja kujjako emirembe gyonna ',
    deleteDescSuffix: '. Tekisobola kuddamu.',
    deleteFailed: (name: string) => `Kiremese okusangula "${name}"`,
    toggleFailed: (name: string) => `Kiremese okuza "${name}"`,
    newSubscription: 'Okuwandiika kuppya',
    restarting: 'Gateway eddamu okutandika...',
    restartNeeded: 'Webhooks zikkiriziddwa, naye gateway ekyetaaga okuddamu okutandika nga omufuna tannaba kukola.',
    restartGateway: 'Ddamu otandike gateway',
    restartingGateway: 'Okuddamu okutandika...',
    restartFailed: (detail: string) => `Okuddamu okutandika gateway kulemese${detail}`,
    enabledRestarting: 'Webhooks zikkiriziddwa; gateway eddamu okutandika...',
    all: '(byonna)',
    deliverOnly: 'tuusa bwokka',
    createdTitle: 'Okuwandiika kukolebwa',
    createdSecretHint: 'Koppa ekikweka kati — kilagibwa omulundi gumu bwokka.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Ekikweka (kilagibwa omulundi gumu)',
    done: 'Kiwedde',
    fieldName: 'Erinnya',
    fieldNamePlaceholder: 'nga github-push',
    fieldDescription: 'Ennyinyonnyola',
    fieldDescriptionPlaceholder: 'Kye kikola webhook eno (kya kwesalirawo)',
    fieldEvents: 'Ebintu',
    fieldEventsPlaceholder: 'byawukanibwa ne kakoma, leka nga njeru ku byonna',
    fieldSkills: 'Obusobozi',
    fieldSkillsPlaceholder: "amannya g'obusobozi agawukanibwa ne kakoma (kya kwesalirawo)",
    fieldDeliver: 'Tuusa ku',
    fieldDeliverOnly: 'Tuusa ebirimu bwokka',
    fieldPrompt: 'Ekiragiro',
    fieldPromptPlaceholder: "Ebiragiro eri agent webhook eno bw'ekola (kya kwesalirawo)",
    nameRequired: 'Erinnya lyetaagisa',
    create: 'Kola',
    creating: 'Kukola...',
    created: 'Kikolebwa',
    createFailed: (detail: string) => `Kiremese okukola: ${detail}`,
    copy: 'Koppa',
    deliverOptions: {
      log: 'Ekiwandiiko',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili',
      github_comment: 'Ekirowoozo kya GitHub'
    }
  },
  profiles: {
    close: 'Ggalawo ebika',
    nameHint: "Ennukuta entono, namba, obukuta n'obusittale. Kirina okutandika n'ennukuta oba namba.",
    title: 'Ebika',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Noonya ebika...',
    loading: 'Kutikka ebika...',
    newProfile: 'Ekika kippya',
    allProfiles: 'Ebika byonna',
    showAllProfiles: 'Laga ebika byonna',
    switchToProfile: name => `Dda ku ${name}`,
    manageProfiles: 'Manedja ebika…',
    actionsFor: name => `Ebikolwa bya ${name}`,
    color: 'Langi…',
    colorFor: name => `Langi ya ${name}`,
    setColor: color => `Teeka langi ${color}`,
    autoColor: 'Otomatiki',
    noProfiles: 'Tewali kika nate.',
    selectPrompt: 'Londa ekika okulaba ebikikwatako.',
    refresh: 'Zzaako ebika',
    refreshing: 'Okuzzaako ebika',
    default: 'ya butongole',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Obudde',
    defaultBadge: 'Ya butongole',
    rename: 'Kyusa erinnya',
    renameMenu: 'Kyusa erinnya…',
    editSoul: 'Kyusa SOUL.md…',
    copySetup: 'Koppa okutegeka',
    copying: 'Kukoppa...',
    modelLabel: 'Modelo',
    skillsLabel: 'Obusobozi',
    notSet: 'Tekiteekeddwa',
    soulDesc: "Ekiragiro kya sisitemu n'ebiragiro bya persona ebiteekeddwa mu kika kino.",
    soulOptional: 'kya kwesalirawo',
    soulPlaceholder: mode => `Ekiragiro kya sisitemu / persona ya kika kino.
Leka nga njeru okusiga ya butongole ${mode}.`,
    soulPlaceholderCloned: 'koppiddwa',
    soulPlaceholderEmpty: 'njeru',
    unsavedChanges: 'Enkyukakyuka eziterekeddwa',
    loadingSoul: 'Kutikka SOUL.md...',
    emptySoul: 'SOUL.md njeru — tandika okuwandiika persona...',
    saving: 'Kutereka...',
    saveSoul: 'Tereka SOUL.md',
    deleteTitle: 'Sangula ekika?',
    deleteDescPrefix: 'Kino kijja kusangula ',
    deleteDescMid: ' era kijjako ekifo kyakyo ',
    deleteDescSuffix: '. Tekisobola kuddamu.',
    deleting: 'Kusangula...',
    createDesc: "Ebika by'environimenti za OpenAmer eziteesigamye: entegeka, obusobozi ne SOUL.md bya njawulo.",
    nameLabel: 'Erinnya',
    cloneFrom: 'Koppa okuva mu',
    cloneFromNone: 'Tewali (njeru)',
    cloneFromDesc: 'Koppa entegeka, obusobozi ne SOUL.md okuva mu kika ekyalondeddwa.',
    cloneFromDefault: 'Koppa okuva mu kya butongole',
    cloneFromDefaultDesc: 'Koppa entegeka, obusobozi ne SOUL.md okuva mu kika kyo ekya butongole.',
    invalidName: hint => `Erinnya etali ttuufu. ${hint}`,
    nameRequired: 'Erinnya lyetaagisa.',
    creating: 'Kukola...',
    createAction: 'Kola ekika',
    renameTitle: "Kyusa erinnya ly'ekika",
    renameDescPrefix: "Okukyusa erinnya kukyusa ekifo ky'ekika ne scripts z'okwetooloola mu ",
    renameDescSuffix: '.',
    newNameLabel: 'Erinnya eddpya',
    renaming: 'Kukyusa erinnya...',
    created: 'Ekika kikolebwa',
    renamed: 'Ekika kikyusiddwa erinnya',
    deleted: 'Ekika kisanguddwa',
    setupCopied: "Ekiragiro ky'okutegeka kikoppiddwa",
    soulSaved: 'SOUL.md etereddwa',
    failedLoad: 'Kiremese okutikka ebika',
    failedDelete: 'Kiremese okusangula ekika',
    failedCopy: "Kiremese okukoppa ekiragiro ky'okutegeka",
    failedLoadSoul: 'Kiremese okutikka SOUL.md',
    failedSaveSoul: 'Kiremese okutereka SOUL.md',
    failedCreate: 'Kiremese okukola ekika',
    failedRename: "Kiremese okukyusa erinnya ly'ekika"
  },
  cron: {
    close: 'Ggalawo cron',
    title: 'Emirimu egyategekeddwa',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Noonya emirimu gya cron...',
    loading: 'Kutikka emirimu gya cron...',
    states: {
      enabled: 'kikkiriziddwa',
      scheduled: 'kitegekeddwa',
      running: 'kikola',
      paused: 'kiyimiriziddwa',
      disabled: 'kizikiddwa',
      error: 'nsobi',
      completed: 'kiwedde'
    },
    deliveryLabels: {
      local: 'Desktop eno',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili'
    },
    scheduleLabels: {
      daily: 'Buli lunaku',
      weekdays: "Ennaku z'omulimu",
      weekly: 'Buli sabbiiti',
      monthly: 'Buli mwezi',
      hourly: 'Buli ssaawa',
      'every-15-minutes': 'Buli ddakiika 15',
      custom: 'Kya njawulo'
    },
    scheduleHints: {
      daily: 'Buli lunaku ku 9:00 AM',
      weekdays: 'Okuva ku Balaza okutuuka ku Lwakutaano ku 9:00 AM',
      weekly: 'Buli Balaza ku 9:00 AM',
      monthly: 'Olunaku olusooka owa buli mwezi ku 9:00 AM',
      hourly: 'Ku ntandikwa ya buli ssaawa',
      'every-15-minutes': 'Buli ddakiika 15',
      custom: 'Enkola ya cron oba olulimi lwa bulijjo'
    },
    days: {
      '0': 'Ssabbiiti',
      '1': 'Balaza',
      '2': 'Lwakubiri',
      '3': 'Lwakusatu',
      '4': 'Lwakuna',
      '5': 'Lwakutaano',
      '6': 'Lwamukaaga',
      '7': 'Ssabbiiti'
    },
    dayFallback: value => `lunaku ${value}`,
    everyDayAt: time => `Buli lunaku ku ${time}`,
    weekdaysAt: time => `Ennaku z'omulimu ku ${time}`,
    everyDayOfWeekAt: (day, time) => `Buli ${day} ku ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Buli mwezi ku lunaku ${dayOfMonth} ku ${time}`,
    topOfHour: 'Ku ntandikwa ya buli ssaawa',
    everyHourAt: minute => `Buli ssaawa ku :${minute}`,
    newCron: 'Cron mpya',
    emptyDescNew:
      "Tegeka ekiragiro okukola ku nkola ya cron. OpenAmer ejja kikola era kituusa ebivuddeko ku kifo ky'olonda.",
    emptyDescSearch: 'Gezaako okunoonya okugazi.',
    emptyTitleNew: 'Tewali mulimu gutegekeddwa nate',
    emptyTitleSearch: 'Tewali kikwatagana',
    last: 'Eyasembayo:',
    next: 'Eddako:',
    noRuns: 'Tewali kukola nate',
    manage: 'Manedja',
    showRuns: 'Laga okukola',
    hideRuns: 'Kweka okukola',
    runHistory: "Ebyafaayo by'okukola",
    actionsFor: title => `Ebikolwa bya ${title}`,
    actionsTitle: "Ebikolwa by'omulimu gwa cron",
    resume: 'Ddamu cron',
    pause: 'Yimiriza cron',
    resumeTitle: 'Ddamu',
    pauseTitle: 'Yimiriza',
    triggerNow: 'Kola kati',
    edit: 'Kyusa cron',
    deleteTitle: 'Sangula omulimu gwa cron?',
    deleteDescPrefix: 'Kino kijja kujjako ',
    deleteDescSuffix: ' emirembe gyonna. Kijja kuleka okukola obutereevu.',
    deleting: 'Kusangula...',
    resumed: 'Cron eddiddwa',
    paused: 'Cron eyimiriziddwa',
    triggered: 'Cron ekoledwa',
    deleted: 'Cron esanguddwa',
    created: 'Cron ekolebwa',
    updated: 'Cron ekyusiddwa',
    failedLoad: 'Kiremese okutikka emirimu gya cron',
    failedUpdate: 'Kiremese okuza omulimu gwa cron',
    failedTrigger: 'Kiremese okukola omulimu gwa cron',
    failedDelete: 'Kiremese okusangula omulimu gwa cron',
    failedSave: 'Kiremese okutereka omulimu gwa cron',
    editTitle: 'Kyusa omulimu gwa cron',
    createTitle: 'Omulimu gwa cron omupya',
    editDesc: "Zuza entegeka, ekiragiro oba kifo ky'okutuusa. Enkyukakyuka zikola ku kukola okuddako.",
    createDesc:
      'Tegeka ekiragiro okukola kyokka. Kozesa enkola ya cron oba ekigambo kya bulijjo nga "buli ddakiika 15".',
    nameLabel: 'Erinnya',
    namePlaceholder: 'Alipoota ya ku makya',
    promptLabel: 'Ekiragiro',
    promptPlaceholder: 'Funza emboozi zange za Slack ze sinalaba era mpeereze 5 ezisinga...',
    frequencyLabel: 'Emirundi',
    deliverLabel: 'Tuusa ku',
    deliverNeedsHomeChannel: "sooka oteeke olusenge lw'awaka",
    modelLabel: 'Endala',
    modelDefault: 'Ya butongole (model ya nsi yonna)',
    customScheduleLabel: 'Entegeka ya njawulo',
    customPlaceholder: '0 9 * * * oba weekdays at 9am',
    customHint: 'Enkola ya cron, oba ebigambo nga "every hour" oba "weekdays at 9am".',
    optional: 'Kya kwesalirawo',
    promptRequired: 'Ekiragiro kyetaagisa.',
    promptScheduleRequired: "Ekiragiro n'entegeka byetaagisa.",
    scheduleRequired: 'Entegeka yeetaagisa.',
    scriptOnlyEditHint: "Omulimu gwa script bwokka (tewali kiragiro kya AI). ID y'omulimu:",
    saveChanges: 'Tereka enkyukakyuka',
    createAction: 'Kola cron',
    tabs: {
      jobs: 'Emirimu',
      blueprints: 'Enteekateeka'
    },
    blueprints: {
      tab: 'Enteekateeka',
      startFrom: 'Tandika okuva ku',
      custom: 'Kya njawulo',
      subtitle: 'Otomatiki zitegekeddwa',
      dialogDesc: 'Jjuza ebikikwatako era kitegeke.',
      scheduleIt: 'Kitegeke',
      scheduling: 'Kutegeka...',
      scheduled: 'Enteekateeka etegekeddwa',
      loading: 'Kutikka enteekateeka...',
      failedLoad: 'Kiremese okutikka enteekateeka',
      emptyTitle: 'Tewali nteekateeka eriwo',
      emptyDesc: 'Tewali nteekateeka ya otomatiki eriwo ku seva eno.'
    },
    runOk: 'Kale',
    runFailed: 'Kulemererwa'
  },
  artifacts: {
    search: 'Noonya ebikolebwa...',
    refresh: 'Zzaako ebikolebwa',
    refreshing: 'Okuzzaako ebikolebwa',
    indexing: "Okutegeka ebikolebwa by'emirimu egyakayita",
    tabAll: 'Byonna',
    tabImages: 'Ebifaananyi',
    tabFiles: 'Ebiwandiiko',
    tabLinks: 'Ebikwataganyizibwa',
    noArtifactsTitle: 'Tewali kikolebwa kizuliddwa',
    noArtifactsDesc: "Ebifaananyi ebikolebwa n'ebifuluma bya biwandiiko bijja kulabika wano nga emirimu gibikola.",
    failedLoad: 'Ebikolebwa biremese okutikka',
    openFailed: 'Okuggulawo kulemese',
    itemsImage: 'ebifaananyi',
    itemsLink: 'ebikwataganyizibwa',
    itemsFile: 'ebiwandiiko',
    itemsGeneric: 'ebintu',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ku ${total}`,
    goToPage: (itemLabel, page) => `Genda ku ${itemLabel} olupapula ${page}`,
    colTitleLink: "Omutwe gw'ekikwataganyizibwa",
    colTitleFile: 'Erinnya',
    colTitleDefault: 'Omutwe / erinnya',
    colLocationLink: 'URL',
    colLocationFile: 'Ekkubo',
    colLocationDefault: 'Ekifo',
    colSession: 'Omukutu',
    kindImage: 'ekifaananyi',
    kindFile: 'ekiwandiiko',
    kindLink: 'ekikwataganyizibwa',
    chat: 'Emboozi',
    copyUrl: 'Koppa URL',
    copyPath: 'Koppa ekkubo'
  },
  sidebar: {
    nav: {
      'new-session': 'Omukutu omupya',
      skills: 'Obusobozi',
      messaging: 'Obubaka',
      artifacts: 'Ebikolebwa'
    },
    searchAria: 'Noonya emirimu',
    searchPlaceholder: 'Noonya emirimu…',
    clearSearch: 'Jjako okunoonya',
    noMatch: query => `Tewali mukutu gukwatagana ne “${query}”.`,
    results: 'Ebivuddeko',
    pinned: 'Bikumed',
    sessions: 'Emirimu',
    cronJobs: 'Emirimu gya cron',
    groupAriaGrouped: 'Laga emirimu nga olukalala lumu',
    groupAriaUngrouped: "Gabanya emirimu ku kifo ky'omulimu",
    showProjects: 'Laga purojekiti',
    showSessions: 'Laga emirimu',
    groupTitleGrouped: 'Taataanya emirimu',
    groupTitleUngrouped: "Gabanya ku kifo ky'omulimu",
    allPinned: 'Byonna wano bikumed. Ggyaako okukuma emboozi okulaga mu ezakayita.',
    shiftClickHint: 'Shift-nyiga ku mboozi okugikuma',
    noWorkspace: "Tewali kifo ky'omulimu",
    noProject: 'Tewali purojekiti',
    projectEmpty: 'Tewali mukutu nate',
    noSessions: 'Tewali mukutu nate',
    projects: {
      sectionLabel: 'Purojekiti',
      newButton: 'Purojekiti mpya',
      createTitle: 'Purojekiti mpya',
      createDesc: "Tuuma ekifo ky'omulimu era yongeramu ekifo kimu oba ebisinga.",
      renameTitle: 'Kyusa erinnya lya purojekiti',
      addFolderTitle: 'Yongeramu ekifo',
      namePlaceholder: 'nga Skunkworks',
      foldersLabel: 'Ebifo',
      ideaLabel: 'Ekirowoozo',
      ideaPlaceholder: 'Purojekiti eno ekwata ku ki? (kiterekeddwa mu IDEA.md)',
      ideaGenerate: 'Kola ekirowoozo',
      ideaGenerating: 'Kukola…',
      ideaShuffle: 'Kyusa enteekateeka',
      noFolders: 'Tewali kifo kiyongeddwamu nate.',
      addFolder: 'Yongeramu ekifo',
      primaryBadge: "ky'okusooka",
      removeFolder: 'Jjako',
      create: 'Kola',
      menu: 'Ebikolwa bya purojekiti',
      menuRename: 'Kyusa erinnya',
      menuAppearance: 'Endabika',
      noColor: 'Tewali langi',
      menuAddFolder: 'Yongeramu ekifo',
      menuSetActive: 'Teeka ekikola',
      menuDelete: 'Sangula',
      reveal: 'Laga mu kifo',
      copyPath: 'Koppa ekkubo',
      removeFromSidebar: "Kweka ku lubaawo lw'ebweru",
      createFailed: 'Tesobodde kukola purojekiti',
      staleBackend:
        'Zuza seva ya OpenAmer okukola purojekiti — seva yo ya kale okusinga app eno (Entegeka → Ebizziddwa → Seva).',
      deleteConfirm:
        "Kino kijjako purojekiti eterekeddwa mu OpenAmer. Ebiwandiiko, depo za git n'emiti gy'omulimu bisigala nga biri.",
      startWork: "Omuti gw'omulimu omupya",
      newWorktreeTitle: "Omuti gw'omulimu omupya",
      newWorktreeDesc: "Tuuma ettabi lya muti guno gw'omulimu.",
      branchPlaceholder: 'nga my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Noonya ebitabi…',
      baseBranchNone: 'Tewali ttabi lizuliddwa',
      startWorkFailed: "Tesobodde kukola omuti gw'omulimu",
      convertBranch: 'Kyusa ettabi…',
      convertBranchTitle: 'Kyusa ettabi',
      convertBranchDesc: "Ggulawo ebitabi ebikkiddwa, oba kola omuti gw'omulimu ku ttabi ery'eddembe.",
      convertBranchPlaceholder: 'Noonya ebitabi…',
      convertBranchInstead: 'Kyusa ettabi eririwo',
      branchOpenExisting: 'ggulawo',
      branchSwitchHome: 'kyusa awaka',
      branchCreateWorktree: "omuti gw'omulimu omupya",
      branchesLoading: 'Kutikka ebitabi…',
      noBranches: 'Tewali ttabi lizuliddwa',
      removeWorktree: "Jjako omuti gw'omulimu",
      removeWorktreeFailed: "Tesobodde kujjako omuti gw'omulimu (enkyukakyuka ezitateekeddwa?)",
      removeWorktreeConfirm:
        "Ggya mu git (kisangula ekifo ky'omuti; ettabi lisigala), oba kweka olunyiriri ku lubaawo lw'ebweru era leka omuti ku diski.",
      removeWorktreeDirty:
        "Omuti guno gulina enkyukakyuka ezitateekeddwa. Gujjeko n'amannyi (kisuula enkyukakyuka ezo), oba kweka olunyiriri oguleke ku diski.",
      forceRemove: "Jjako n'amannyi",
      enter: label => `Ggulawo ${label}`,
      reorder: label => `Kyusa enteekateeka ya ${label}`,
      toggle: label => `Kyusa emirimu gya ${label}`,
      back: 'Purojekiti zonna'
    },
    newSessionIn: label => `Omukutu omupya mu ${label}`,
    showMoreIn: (count, label) => `Laga ${count} ebirala mu ${label}`,
    loading: 'Kutikka…',
    loadMore: 'Tikka ebirala',
    loadCount: step => `Tikka ${step} ebirala`,
    row: {
      pin: 'Kuma',
      unpin: 'Ggyaako okukuma',
      copyId: 'Koppa ID',
      export: 'Fulumya',
      branchFrom: 'Ettabi',
      rename: 'Kyusa erinnya',
      archive: 'Tereka',
      newWindow: 'Iddirisa eddpya',
      hideTabBar: "Kweka olubaawo lw'amatiba",
      openInNewTab: 'Ggulawo mu tiba ddya',
      openInSplit: 'Ggulawo mu kutwalira',
      copyIdFailed: "Tesobodde kukoppa ID y'omukutu",
      actionsFor: title => `Ebikolwa bya ${title}`,
      sessionActions: "Ebikolwa by'omukutu",
      sessionRunning: 'Omukutu gukola',
      needsInput: 'Kyetaaga ekiyinzokuddamu kyo',
      waitingForAnswer: 'Kilinda okuddamu kwo',
      finishedUnread: 'Kiwedde — tekinnasomwa',
      backgroundRunning: "Omulimu gw'emabega gukola",
      handoffOrigin: platform => `Kiyisiddwa okuva ku ${platform}`,
      ownedByProfile: profile => `Ekika: ${profile}`,
      renamed: 'Kikyusiddwa erinnya',
      renameFailed: 'Okukyusa erinnya kulemese',
      renameTitle: "Kyusa erinnya ly'omukutu",
      renameDesc: 'Wa emboozi eno omutwe ogujjukika. Leka nga njeru okujjako.',
      untitledPlaceholder: 'Omukutu ogutalina mutwe',
      untitledChat: id => `Emboozi ${id}`,
      ageNow: 'kati',
      ageDay: 'n',
      ageHour: 's',
      ageMin: 'd'
    },
    dateDivider: {
      today: 'Kati ku makya',
      yesterday: 'Jjo',
      thisWeek: 'Ku sabbiiti eno ewedde',
      lastWeek: 'Sabbiiti ewedde',
      thisMonth: 'Ku mwezi guno oguwedde'
    }
  },
  composer: {
    message: 'Obubaka',
    wakingProfile: profile => `Okuzuukusa ${profile}…`,
    placeholderStarting: 'Kutandika OpenAmer...',
    placeholderReconnecting: 'Okuddamu okuyungako ku OpenAmer…',
    placeholderFollowUp: 'Weereza ekiddako',
    newSessionPlaceholders: [
      'Kiki kye tuzimba?',
      'Wa OpenAmer omulimu',
      'Kiki ekiri mu birowoozo byo?',
      'Nnyonnyola kye weetaaga',
      'Kiki kye tulwanyisa?',
      'Buuza kyonna',
      "Tandika n'ekigendererwa"
    ],
    followUpPlaceholders: [
      'Weereza ekiddako',
      'Yongeramu ebikwatagana',
      'Longosa okusaba',
      'Kiki ekiddako?',
      'Kigende mu maaso',
      'Kisinze ku maaso',
      'Kyusa oba genda mu maaso'
    ],
    startVoice: "Tandika emboozi y'eddoboozi",
    queueMessage: 'Teeka obubaka mu lunya',
    steer: 'Kyusa okukola kati',
    stop: 'Yimiriza',
    send: 'Weereza',
    speaking: 'Ayogera',
    transcribing: 'Akufulumya mu biwandiiko',
    thinking: 'Alowooza',
    muted: 'Azikiddwa',
    listening: 'Awuliriza',
    muteMic: 'Zikira maikulofooni',
    unmuteMic: 'Zzaa maikulofooni',
    stopListening: 'Yimiriza okuwuliriza oweereze',
    stopShort: 'Yimiriza',
    endConversation: "Maliriza emboozi y'eddoboozi",
    endShort: 'Maliriza',
    stopDictation: 'Yimiriza okwogera mu biwandiiko',
    transcribingDictation: 'Akufulumya ebigambiddwa mu biwandiiko',
    voiceDictation: 'Okwogera mu biwandiiko',
    speakReplies: "Soma ebiddiddwamu ku ddoboozi ly'aggulu",
    stopSpeakingReplies: 'Yimiriza okusoma ebiddiddwamu',
    lookupLoading: 'Kukebera…',
    lookupNoMatches: 'Tewali kikwatagana.',
    lookupTry: 'Gezaako',
    lookupOr: 'oba',
    commonCommands: 'Ebiragiro ebikozesebwa',
    hotkeys: "Enkola z'akabanga",
    helpFooter: 'kiggulawo olubaawo lonna · backspace kijjako',
    commandDescs: {
      '/help': "olukalala lonna lw'ebiragiro + enkola",
      '/clear': 'tandika omukutu omupya',
      '/resume': 'ddamu omukutu ogwakayita',
      '/details': "tegeka omutendera gw'ebikwatagana",
      '/copy': 'koppa ekitalondeddwa oba obubaka bwa agent obusembayo',
      '/quit': 'fuluma mu openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'riferer ebiwandiiko, ebifo, urls, git',
      'composer.slash': "olukalala lw'ebiragiro lwa /",
      'composer.help': 'obuyambi buno obwangu (sangula okujjako)',
      'composer.sendNewline': 'weereza · Shift+Enter ku lunyiriri',
      'composer.sendQueued': 'weereza omukolo oguddako oguli mu lunya',
      'keybinds.openPanel': "enkola zonna z'akabanga",
      'composer.cancel': 'ggalawo popover · sazaamu okukola',
      'composer.history': 'kyusa popover / ebyafaayo'
    },
    attachUrlTitle: 'Teekamu URL',
    attachUrlDesc: 'OpenAmer ejja kuleeta omukutu era kiguteeke mu bikwatagana ku mukolo guno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Teekamu URL enjuvu, nga ',
    attach: 'Teekamu',
    queued: count => `${count} mu lunya`,
    queuedPaused: count => `${count} mu lunya — kiyimiriziddwa`,
    attachmentOnly: 'Omukolo gwa kutteekamu bwokka',
    emptyTurn: 'Omukolo gunjeru',
    attachments: count => `${count} ekyongerwako${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kukyusa mu kiwandiiko',
    editingQueuedInComposer: 'Kukyusa omukolo oguli mu lunya mu kiwandiiko',
    queueEdit: 'Kyusa',
    queueSendNext: 'Kiddako',
    queueSend: 'Weereza',
    queueDelete: 'Sangula',
    queueResume: 'Ddamu',
    queueResumeTip: 'Kiyimiriziddwa ne Yimiriza — ddamu oweereze emikolo egiri mu lunya',
    queueStuckTitle: 'Obubaka obuli mu lunya tebuweereddwa',
    queueStuckBody:
      'Omukolo oguli mu lunya gweyongera okulema okuweerezebwa. Gukyali mu lunya — gezaako okuguweereza nate.',
    previewUnavailable: 'Okulaga tekuliwo',
    previewLabel: label => `Laba ${label}`,
    couldNotPreview: label => `Tesobodde kulaga ${label}`,
    removeAttachment: label => `Jjako ${label}`,
    dictating: 'Kwogera',
    preparingAudio: 'Kutegeka eddoboozi',
    speakingResponse: 'Okuddamu ku ddoboozi',
    readingAloud: "Okusoma ku ddoboozi ly'aggulu",
    themeSuggestions: 'Enteekateeka za theme za Desktop',
    noMatchingThemes: 'Tewali theme ikwatagana.',
    themeTryPre: 'Gezaako ',
    themeTryPost: '.',
    attachLabel: 'Teekamu',
    files: 'Ebiwandiiko…',
    folder: 'Ekifo…',
    images: 'Ebifaananyi…',
    pasteImage: 'Teekamu ekifaananyi',
    url: 'URL…',
    promptSnippets: "Ebitundu by'ekiragiro…",
    tipPre: 'Amagezi: wandiika ',
    tipPost: ' okuriferera ebiwandiiko mu lunyiriri.',
    snippetsTitle: "Ebitundu by'ekiragiro",
    snippetsDesc: "Londa ekiragiro ky'okutandika okukiteeka mu kiwandiiko.",
    dropFiles: 'Suula ebiwandiiko okubiteekamu',
    dropSession: 'Suula okulomya emboozi eno',
    snippets: {
      codeReview: {
        label: 'Okukebera code',
        description: "Kebera enkyukakyuka kati ku regressions, embeera ezisigadde n'enkyukakyuka ezitagendereddwa.",
        text: "Kebera kino ku nsobi, regressions n'enkyukakyuka ezitagendereddwa."
      },
      implementationPlan: {
        label: "Enteekateeka y'okukola",
        description: "Teebereza enkola nga tonnatukako code k'ekyusa kibeere kiseera.",
        text: "Kola enteekateka y'okukola ennyimpi nga tonnakyusa code."
      },
      explainThis: {
        label: 'Nnyonnyola kino',
        description: "Nnyonnyola engeri code eyalondeddwa gy'ekola era ondage ebiwandiiko ebikulu.",
        text: 'Nnyonnyola engeri kino gye kikola era ondage ebiwandiiko ebikulu.'
      }
    },
    promptLab: {
      title: "Labu y'ebiragiro",
      description: 'Noonya, tunula ku nsonga, oba tereka ebiragiro byo.',
      searchPlaceholder: 'Noonya ebiragiro',
      saved: 'Ebiragiro ebiterekeddwa',
      savedEmpty: 'Tewali biragiro biterekeddwa',
      topicsTitle: 'Ensonga',
      showLess: 'Laga ebitono',
      showMore: 'Laga ebisingawo',
      filterAll: 'Byonna',
      filterCore: 'OpenAmer',
      filterOwn: 'Ebyange',
      empty: 'Tewali kiragiro kikwatagana',
      emptyHint: 'Londa ensonga endala oba jjako okunoonya.',
      newPrompt: 'Ekiragiro ekiggya',
      newPromptTitle: 'Omutwe',
      newPromptBody: "Ekiwandiiko ky'ekiragiro n'[ebifo eby'okujjuza]",
      savePrompt: 'Tereka ekiragiro',
      cancelPrompt: 'Sazaamu',
      bookmark: 'Teeka ekiragiro ku bookmarks',
      unsavePrompt: 'Jjako bookmark',
      removePrompt: 'Sangula ekiragiro',
      suggestedByCore: 'Kiteesebwa OpenAmer',
      createdByYou: 'Kikolebwa ggwe',
      insertHint: 'ku kiragiro kikiteeka mu kiwandiiko',
      topics: {
        analyze: 'Kwekenneenya',
        ask: 'Buza',
        assist: 'Yamba',
        followUp: 'Okukwataganya',
        code: 'Koodi',
        create: 'Yonga',
        edit: 'Kola',
        learn: 'Yiga',
        optimize: 'Ggyazo',
        personalize: 'Kola okusaasaana',
        prepare: 'Tegeka',
        troubleshoot: 'Kola okukolawo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Geraageranya okwekenneenya okukozesebwa AI n'okwekenneenya okw'omukono ku [purpose]: obusobozi, ebifo ebikkutirwa, n'engeri ki esinga mu mbeera ki.",
          title: "Geraageranya AI n'okwekenneenya okw'omukono"
        },
        'compare-options': {
          body: "Teeka ku lukalala ebirungi n'ebibi bya [Option A] ne [Option B] ku [project] ku bipimo kye kimu, oluvannyuma laga kimu n'ensonga.",
          title: 'Pima ebirondobwa A ne B'
        },
        'compare-history': {
          body: 'Geraageranya engeri [projects or approaches] gye zaakolamu mu [time range] era oggyeemu ebisomo ebikyali mu nkola.',
          title: 'Geraageranya engeri gye byakolamu emabega'
        },
        'summarize-differences': {
          body: "Nnyonnyola mu bumpi enjawulo ezikulu wakati wa [tool 1] ne [tool 2] ku [use case] mu tebbulo: obusobozi, ssente, amaanyi, n'obulabe.",
          title: "Nnyonnyola mu bumpi enjawulo z'ebikozesebwa"
        },
        'root-cause': {
          body: "Kenneenya [symptom] era wawule ensibuko y'ekizibu n'ebivaamu ebitagendereddwa. Ku buli ndowooza, teeka okukebera okunaakikakasa nti si kituufu.",
          title: 'Wawula ensibuko ku kabonero'
        },
        'measure-claim': {
          body: 'Okwogera kwange kwe kuno: [claim]. Nnyonnyola ekipimo ekituufu ekyandikakasizza oba ekyandikikyoleka nti si kituufu, oluvannyuma kikole era otegeeze omuwendo.',
          title: 'Fuula okwogera kibe kipimo'
        },
        'clarify-scope': {
          body: 'Nga tonnatandika [task], mbuuza ebibuuzo ttaano ebiryasinga okukyusa enteekateeka.',
          title: 'Nnyonnyola nga tonyaakuzimba'
        },
        'challenge-assumptions': {
          body: 'Soroba buli kye kitondo ekigendererwa [area]. Waakaza ebyaweredde ddala nga bwe bali ebya kateekateekwa.',
          title: "Waakaza emitendere y'ekigendererwa"
        },
        'whats-missing': {
          body: "Ekiwongo oku here k'okumaliriza [goal]? Waakaza ebyaweredde mu bisinga, mu kizibuza, mu ebyandikwa n'okutwala ebizibuza nga bwe bali.",
          title: 'Ekiwongo okusobola'
        },
        'decision-record': {
          body: "Wandika ebbaluwa y'okusala nga mpe [decision]: ebyaaliwo, ebyaaliwo bwe bakaakateekwa, ekisajja, ebizibuza, n'ekikwata ku kikolo.",
          title: "Wandika ebbaluwa y'okusala"
        },
        'second-opinion': {
          body: 'Kola nga mukakuzza wa [plan or code]. Wa kukola kuzza ku koma? Era ekikwata ekisobola okuzza?',
          title: 'Funa opinion ya kabiri'
        },
        'plan-my-day': {
          body: "Panga emirimu egisobola mu kikino kikino nga oku kuuka ekikwata, era ong'ola ebintu bibiri by'okukola leero, n'ebizibuza kwa kila kintu.",
          title: 'Teekateeka lunaku lwange'
        },
        'summarize-thread': {
          body: "Summarize enggamba yino: ebyaasala, ebibuzibu, n'ekigenda okulondoba. Kanga okuba munsi wa magwanga 150.",
          title: 'Summarize enggamba yino'
        },
        'draft-reply': {
          body: 'Yandika okuddiba ku [message] nga nkaze: mpigufu, nga bwe bali ebyaaliwo, nga kifo. Waakaza ekintu ekisobola kukyaba okuva kubo.',
          title: 'Yandika okuddiba'
        },
        checklist: {
          body: "Gya [goal] mu lusaali lw'okulondoba nga buli kintu kirina kisesenguse ky'okuteekateeka, nga kino kitakukirizibwa okuba kumalirizidde nga kina bwe bali ebizibuza.",
          title: 'Gya kino mu lusaali'
        },
        'meeting-notes': {
          body: "Gya ebyaandikwa bino mu bintu by'okukola nga buli kintu kirina munyereza n'ekisobola okulondoba, era oluuza ebikwata okusobola.",
          title: "Ebyaandikwa mu bintu by'okukola"
        },
        'resume-work': {
          body: "Soma ekisobola kya kikino kikino era ndobe nga bwe twaliwo, ekiwalyo, n'ekisobola okulondoba.",
          title: 'Koomera awo twaliwo'
        },
        'find-open-todos': {
          body: "Nooza mu kikino kikino amagambo TODO, FIXME n'emyala eng'ekikolo ekitakikwata, era oluuza nga oku kuuka obuzibu bwa bwe bali.",
          title: 'Funa emiryango egisobola'
        },
        'recap-session': {
          body: "Summarize sessa ya nkumbera ku [topic]: ekyaliindiruka ku disiki, ekyali gye kikomo, n'ekisobola okukyabazako.",
          title: 'Summarize sessa ya nkumbera'
        },
        'catch-up-changes': {
          body: "Nnyonnyola ekyaliindiruka mu kino repo okuva ku [date or commit], era wawula ebikyaliindiruka mu bimiru ebikola n'ebikola nga kino nga bwe bali ebyaandikwa.",
          title: 'Teeberera enkyukakyuka'
        },
        'restore-context': {
          body: "Zzaawo omusingi gwange ku [task] okuva mu repo n'ebiwandiiko: kye kikola, kigerezebwa kitya, era gye kitera okulema.",
          title: 'Zzaawo omusingi gwange'
        },
        'code-review': {
          body: "Kebera enkyukakyuka eziriwo ku regressions, edge cases ezagiddwawo ne tests ezibulwa. Tegeeza ebizuuliddwa okusinziira ku buzito, n'failo ne layini.",
          title: 'Okukebera code'
        },
        'implementation-plan': {
          body: "Wandiika pulani ennyimpi ey'okukola nga tonnakwatako code: failo, enteekateeka y'enkyukakyuka, obulabe, n'engeri buli mutendera gye kukakasibwa.",
          title: "Pulani y'okukola"
        },
        'explain-this': {
          body: "Nnyonnyola engeri kino gye kikola era onjulize failo ezikulu: we kuyingira, entambula ya data, n'ekitakirabika mangu.",
          title: 'Nnyonnyola code eno'
        },
        'write-tests': {
          body: "Wandiika tests ezibulwa mu nkyukakyuka eno, mw'otwalidde n'emu elema nga tennategeezebwa. Zikwase era olage ebivaamu.",
          title: 'Wandiika tests ezibulwa'
        },
        'find-bug': {
          body: "Zuula leeka [symptom] gye kibaawo. Kola endowooza emu ku mulundi, kakasa oba komeka eyo n'okupima, era oluvannyuma kyokka kyusa code.",
          title: 'Zuula ekizibu'
        },
        'tighten-diff': {
          body: "Kendeeza enkyukakyuka eno ku diff esinga obutono etuukana n'ekizibu. Wandiika kye wandirekeddeko ne kyewava.",
          title: 'Kuuma diff nga ntono'
        },
        'scaffold-feature': {
          body: "Kola scaffold ya [feature] okuva ku ntandikwa okutuuka ku nkomerero: model ya data, we kuyingira, tests ne docs. Yita buli failo gy'otonda.",
          title: 'Kola scaffold ya feature'
        },
        'write-readme': {
          body: "Wandiika README ya pulojekiti eno: kye ekola, engeri y'okugitandika, engeri y'okukakasa nti kikola, n'ensalo ezimanyiddwa.",
          title: 'Wandiika README'
        },
        'api-endpoint': {
          body: "Yongera endpoint ya [resource]: route, validation, embeera z'ebisobyo ne test ku buli mbeera. Goberera enkola eziriwo.",
          title: 'Yongera endpoint'
        },
        'ui-component': {
          body: "Kola [component] n'ebintu ebiriwo: embeera za loading, empty, error ne full, awamu n'okukozesa keyboard.",
          title: 'Kola component ya UI'
        },
        'sample-data': {
          body: "Kola data ey'okulabirako ey'amazima ku [entity]: rows 20 eziraga edge cases UI gy'eteekwa okugumira.",
          title: "Kola data ey'okulabirako"
        },
        'rename-across': {
          body: 'Kyala [old name] okuba [new name] buli wano, mu tests, docs ne config. Lowesa olukutu okusaasira.',
          title: 'Kyala mu codebase yonna'
        },
        'extract-function': {
          body: "Gaanula [block] mu function ey'ekisa n'okugerizibwa. Kuuma enkolere nga gye n'ogamba lwaki erinnya eryo lirungi.",
          title: 'Gaanula function'
        },
        'migrate-api': {
          body: "Kuukiza [call site] okugenda ku [new API]. Lowesa buli nkyukakyuka y'enkolere era ogereze buli eyonna.",
          title: 'Kuukiza ku API empya'
        },
        'update-deps': {
          body: "Kukiza [dependency] okuba version esinga okuganda, kola okugerizibwa, era gaba byonna ebikadde n'enkyukakyuka ezizikize.",
          title: 'Kukiza dependencies'
        },
        'format-pass': {
          body: "Kola formatter ku [path] nga commit ey'enjawulo okusobola okusoma enkyukakyuka ezijja. Laga nti enkyukakyuka eri ku formatting kyokka.",
          title: 'Okukola formatting kyokka'
        },
        'tour-codebase': {
          body: "Nnyonnyola codebase ino: fayiro ttaano ezinyonnyola ebintu bingi, mu ntegeka ennungi, n'olugero lumu ku buli eyonna.",
          title: 'Okulaba codebase'
        },
        'teach-concept': {
          body: "Nyigiriza [concept] okugenda ku ky'omanyi ku [related thing], n'okulaga ekirungi kumala n'eky'okulaba.",
          title: 'Nyigiriza concept'
        },
        'trace-dataflow': {
          body: "Kola [value] okuva weyinjira mu system okutuusa wegyowereka era wegyonnyolwa. G'ana buli kkubo nga g'ana fayiro ne function.",
          title: "Kola okugenda kw'edata"
        },
        'quiz-me': {
          body: "Nfumbiriza ku [topic] n'ebibuuzo ttaano ebizikiza, oluvanyuma onnyonnyola bye nnyise.",
          title: 'Nfumbiriza'
        },
        'reading-list': {
          body: "Mpa olukutu lw'ebitabo ebifupi ku [topic]: ebikulu okusooka, era ku buli lumu g'onnyonnyola ky'itaba ne ky'etaba.",
          title: "Kutegeka olukutu lw'ebitabo"
        },
        'profile-hotpath': {
          body: "Profile [path or function] era g'ana ebintu bisatu ebikola emirimu mingi n'omuwalo. Tokyusa kyonna okutuusa lwaki okugerizibwa kwakola kabise.",
          title: 'Profile okugenda okusinga okukola'
        },
        'reduce-tokens': {
          body: "Kukiza omugalo gw'etoken ku [prompt or request] okuba hafu okusaasira ebintu ebikyusa ekijudde. Laga ebikadde n'ebikyuse.",
          title: "Kukiza omugalo gw'etoken"
        },
        'cache-plan': {
          body: "Tegera cache ya [call]: key, okukola invalidation, obuzibu bw'okuba stale ne test eyilaga nti okusoma okuba stale tekisoboka.",
          title: 'Ongera cache'
        },
        'query-tuning': {
          body: "Yongera amaani ga [query] era olongele plan okugenda mu maaso n'okudda emmotoka. Bwe plan etaganyi, gyamba era weyimirize.",
          title: 'Tuna query'
        },
        'bundle-size': {
          body: "Sondeka ekireeta okukula kwa [bundle] mu [size] era gikuleke okutakyusa ngeri gy'okukola. Laga enkyukakyuka y'obunene.",
          title: 'Ggya bundle'
        },
        'set-tone': {
          body: "Okuva kati yonda mu [tone, e.g. blunt and short]. Code n'okukomaamu (commits) bigume mu Lungereza.",
          title: 'Teeka tone'
        },
        'set-format': {
          body: "Yonda n'ekifaananyi ky'ekiggya okusooka, oluvannyuma olongele emirongo gy'okuggya okutuusa ku ssatu. Twekola nnyanjula, era twekola okufundikira.",
          title: "Teeka format y'okuyonda"
        },
        'define-boundaries': {
          body: "Jjukira emirimo gino ku projekiti eno: bulijjo [kola kino], tewali lwase [tokola kino]. Gikole okutali kw'okubuuza nate.",
          title: "Teeka ebikolwa n'ebitakolwa"
        },
        'remember-context': {
          body: "Sula kino nga context etaganyi: [fact]. Gikole mu biwandiiko ebijja okutali kw'okubuuza.",
          title: 'Jjukira context eno'
        },
        'explain-my-style': {
          body: "Soma amakyalo gange agasooka era olongele ngeri gy'nkola mu ngeri tano, oluvannyuma onnyoleze ky'olina okukyusa okuggya nnyo.",
          title: 'Soma style gyange'
        },
        'release-checklist': {
          body: "Wandiika checklist y'okuleeta [version]: ekizikiriziddwa, ekigenda, ekitegeeziddwa, n'ekizimba okudda emmotoka.",
          title: "Checklist y'okuleeta"
        },
        'migration-plan': {
          body: "Wandiika plan y'okukyusa [change]: ennyanja y'ebikolwa, ekikola kabiri mu bwete, n'engeri gy'okukola okukola okukola buli kigalo.",
          title: "Plan y'okukyusa"
        },
        'test-plan': {
          body: "Wandiika plan y'okugeriza [feature]: ebikolwa ebikulu, ekigeriza kimu buli kimu, n'eky'okutandika okukola okusooka.",
          title: "Plan y'okugeriza"
        },
        'risk-register': {
          body: "Longele obulabe bwa [plan] n'obukulu bwawo, ekikola n'engeri eyampula okumanya okusooka.",
          title: "Register y'obulabe"
        },
        'rollback-plan': {
          body: "Wandiika plan y'okudda emmotoka ku [change]: ebikolwa eby'okudda, ebintu ebikwete okukuuma, n'engeri gy'okulaga nti okudda emmotoka kukoledde.",
          title: "Plan y'okudda emmotoka"
        },
        'debug-repro': {
          body: 'Yonga ekikubiriza ekitono ky’ [bug] era olongeere nti tekikolaga. Tewali kusinga okuggya okusooka okukola ekikubiriza eky’amaanyi.',
          title: 'Yonga ekikubiriza'
        },
        'read-stacktrace': {
          body: 'Soma stack trace eno, yita frame ey’okusooka ey’ewaffe, era ogambe nti code yali mu mbeera ki mu kaseera ako.',
          title: 'Soma stack trace'
        },
        'flaky-test': {
          body: 'Yiga lwaki [test] etali ya bulungi: kya timing, state esangiddwa, oba environment? Tegeza obukakafu, oluvanyuma gyala ekikola.',
          title: 'Ggya test etali ya bulungi'
        },
        'env-diff': {
          body: 'Compare environment gy’ [thing] ekolagamu n’ey’okukuba: versions, paths, env vars, permissions.',
          title: 'Geraageranya embeera'
        },
        'recover-state': {
          body: 'State eno eyononeka: [symptom]. Ggya ekikyakola, kiggyeko, oluvanyuma gyala mu ngeri ey’okukakanya okutono okutono.',
          title: 'Ggya state eyononeka'
        }
      }
    }
  },
  statusStack: {
    agents: 'Bammirimu',
    background: count => `${count} mu mabega`,
    subagents: count => `${count} Omukozi omuto${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Emirimu ${done}/${total}`,
    running: 'Kukola',
    stop: 'Yimiriza',
    dismiss: 'Ggyawo',
    exit: code => `fuluma ${code}`,
    coding: {
      title: "Omuti gw'omulimu",
      noBranch: 'Tewali ttabi',
      detached: 'kyesibiddwa',
      clean: 'Kiyonjo',
      changed: count => `${count} kikyusiddwa`,
      ahead: count => `${count} kiri mu maaso`,
      behind: count => `${count} kiri emabega`,
      review: 'Kebera',
      close: 'Ggalawo',
      openChanges: 'Ggulawo enkyukakyuka',
      openFile: 'Ggulawo ekiwandiiko',
      stage: 'Teeka ku mwanjo',
      unstage: 'Ggya ku mwanjo',
      stageAll: 'Teeka byonna ku mwanjo',
      viewAsTree: 'Laba nga omuti',
      viewAsList: 'Laba nga olukalala',
      revert: 'Zzaa',
      revertAll: 'Zzaa byonna',
      revertConfirm: 'Suula enkyukakyuka ku kiwandiiko kino era kizzeko ku mbeera eteekeddwa? Tekisobola kuddamu.',
      revertAllConfirm: 'Suula enkyukakyuka zonna era zzeza ebiwandiiko ku mbeera eteekeddwa? Tekisobola kuddamu.',
      staged: 'Kiteekeddwa ku mwanjo',
      noChanges: 'Tewali nkyukakyuka',
      notRepo: 'Si depo ya git',
      noDiff: 'Tewali njawulo ya kulaga',
      scopeUncommitted: 'Etateekeddwa',
      scopeBranch: 'Ettabi',
      scopeLastTurn: 'Omukolo ogusembyeyo',
      commit: 'Teeka',
      commitAndPush: 'Teeka era sindika',
      commitPlaceholder: 'Obubaka (⌘↵ okuteeka)',
      generateCommitMessage: "Kola obubaka bw'okuteeka",
      stopGenerating: 'Yimiriza okukola',
      createPr: 'Kola PR',
      openPr: 'Ggulawo PR',
      ghMissing: 'Teeka CLI ya GitHub (gh) oyingire okuggulawo PR',
      agentShip: 'Saba OpenAmer aggule PR',
      agentShipPrompt:
        "Kebera enkyukakyuka kati, ziteeke n'obubaka bwa conventional-commit obweyolefu, sindika ettabi, era ggulawo pull request.",
      newBranch: 'Ettabi ddya',
      branchOffFrom: base => `Ettabi ddya okuva ku ${base}`,
      switchTo: branch => `Dda ku ${branch}`,
      switchFailed: branch => `Tesobodde kudda ku ${branch}`,
      worktrees: "Emiti gy'omulimu"
    }
  },
  updates: {
    stages: {
      idle: 'Kwetegeka…',
      prepare: 'Kwetegeka…',
      fetch: 'Kuteeka…',
      pull: 'Kiri kumpi…',
      pydeps: 'Kumaliriza…',
      update: 'Okuzuza OpenAmer…',
      rebuild: 'Okuzimba nate app ya Desktop…',
      restart: 'Okuddamu okutandika OpenAmer…',
      done: 'Okuzuza kuwedde',
      manual: 'Zuza okuva mu terminal yo',
      guiSkew: 'Zuza app ya Desktop',
      error: 'Okuzuza kuyimiriziddwa'
    },
    checking: 'Kunoonya ebizziddwa…',
    checkFailedTitle: 'Tesobodde kukebera ebizziddwa',
    tryAgain: 'Ddamu ogezeeko',
    notAvailableTitle: 'Okuzuza tekuliwo',
    unsupportedMessage: 'Enkula eno ya OpenAmer tesobola kwezuza okuva mu app.',
    connectionRetry: 'Kebera okukwatagana kwo oddemu ogezeeko.',
    latestBody: 'Okola ku nkula esembayo.',
    latestBodyBackend: 'Seva ekola ku nkula esembayo.',
    allSetTitle: 'Byonna bitegekeddwa',
    availableTitle: 'Okuzuza kuppya kuliiwo',
    availableBody: 'Enkula mpya ya OpenAmer yetegekeddwa okuteekebwa.',
    availableTitleBackend: 'Okuzuza kwa seva kuliiwo',
    availableBodyBackend: 'Enkula mpya ya seva ya OpenAmer eyungiddwa yetegekeddwa okuteekebwa.',
    availableBodyNoChangelog: "Enkula mpya yetegekeddwa. Ebiwandiiko by'enkula tebiriiwo ku nkola eno y'okuteeka.",
    updateNow: 'Zuza kati',
    maybeLater: 'Kiyinza okuba oluvannyuma',
    moreChanges: count => `+ ${count} more change${count === 1 ? '' : 's'} eziteekeddwamu.`,
    manualTitle: 'Zuza okuva mu terminal yo',
    manualBody: 'Wateekera OpenAmer okuva ku kiragiro, don okuzuza kukolera eyo. Teekamu kino mu terminal yo:',
    manualPickedUp: "OpenAmer ejja kukkiriza enkula mpya omulundi oguddako gw'oyitandikira.",
    guiSkewTitle: 'Zuza app ya Desktop',
    guiSkewBody:
      'Seva yaziddwa, naye pakeji ya app eno ya Desktop tekyusiddwa. Zuza oba ddamu oteeke app ya Desktop ya OpenAmer (AppImage / .deb / .rpm yo) kigette.',
    copy: 'Koppa',
    copied: 'Kikoppiddwa',
    done: 'Kiwedde',
    applyingBody:
      "Omuzuza wa OpenAmer akwata mu ddirisa lye era addamu aggule OpenAmer otomatiki bw'aba amaze. Nsaba totaddamu kuggula OpenAmer wekka nga kuzuza.",
    applyingBodyBackend:
      "Seva ey'ewala ekola okuzuza era eddamu okutandika. OpenAmer eddamu okuyungako otomatiki bw'edda.",
    applyingClose: 'Iddirisa lino lijja kuggala nga okuzuza kugenda, oluvannyuma OpenAmer eddamu okugguka yokka.',
    errorTitle: 'Okuzuza tekwaggwa',
    errorBody: 'Tewali kutya — tewali kizibu. Osobola okuddamu ogezeeko kati.',
    notNow: 'Nte kati',
    applyStatus: {
      preparing: 'Okuzuza seva…',
      pulling: 'Seva ezuza…',
      restarting: 'Seva eddamu okutandika okutikka okuzuza…',
      notAvailable: 'Okuzuza tekuliwo ku seva eno.',
      failed: 'Okuzuza kwa seva kulemese.',
      noReturn: 'Seva teddiridda ku mukutu. Okuzuza kiyinza obutaggwa — kebera kyuma kya seva.'
    },
    appErrors: {
      updateLocked:
        'Okuzuza kusaziddwaamu: iddirisa lya OpenAmer eddala oba terminal ekola openamer ekutte okuteeka kuno. Kiggale oddemu ogezeeko.',
      updateFailed: 'Okuzuza tekwaggwa. Tewali kutya — tewali kizibu. Osobola okuddamu ogezeeko kati.'
    }
  },
  install: {
    stageStates: {
      pending: 'Kilinda',
      running: 'Kutteeka',
      succeeded: 'Kiwedde',
      skipped: 'Kibuusiddwa',
      failed: 'Kiremese'
    },
    oneTimeTitle: 'OpenAmer yeetaaga okuteekebwa omulundi gumu',
    unsupportedDesc: platform =>
      `Okuteeka otomatiki ku ntandikwa y'okusooka tekuliwo ku ${platform} nate. Ggulawo Terminal okole ekiragiro kino wammanga, oluvannyuma ddamu otandike app eno. Okutandika okuddako kujja kubusya musomo guno.`,
    installCommand: "Ekiragiro ky'okuteeka",
    copyCommand: 'Koppa ekiragiro',
    viewDocs: "Laba ebiwandiiko by'okuteeka",
    installTo: 'Kijja kuteekebwa mu',
    retryAfterRun: 'Nkikoze -- ddamu ogezeeko',
    setupChoiceTitle: 'Tegeka OpenAmer Desktop',
    setupChoiceDesc: "Yungako app eno ku gateway ya OpenAmer gy'okola ddala, oba teeka OpenAmer ku kompyuta eno.",
    connectExistingTitle: 'Yungako ku OpenAmer eriwo',
    connectExistingShort: 'Yungako eriwo',
    connectExistingDesc:
      "Kozesa seva ey'ewala ne token y'omukutu oba okuyingira mu navegatori. Tewali kuteeka kw'awaka kutandika.",
    installLocalTitle: 'Teeka OpenAmer ku kyuma kino',
    installLocalDesc: 'Tikka OpenAmer, kola environminti yaayo ya Python, era kola seva ku kompyuta eno.',
    localStartUnavailable: "Okuteeka kw'awaka tekusobodde kutandika. Ddamu otandike OpenAmer Desktop oddemu ogezeeko.",
    remoteSetupTitle: 'Yungako ku OpenAmer eriwo',
    remoteSetupDesc:
      'Teekamu URL ya gateway yo. OpenAmer Desktop ejja kumanya oba yeetaaga token oba okuyingira mu navegatori.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: "Kozesa URL eya butongole ya gateway ya OpenAmer, nga mweteekamu https:// bw'eba ey'ewala.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kumanya okukakasa kwa gateway...',
    probeError: 'Tesobodde kutuuka ku gateway eyo ya OpenAmer.',
    identityProvider: "omuwa w'ebikukwatako",
    authTitle: 'Okukakasa',
    authNeedsOauth: provider => `Yingira ne ${provider} nga tonnagezesa gateway eno.`,
    authSignedIn: 'Okuyingira mu navegatori kuwedde.',
    connected: 'Oyungidde',
    signIn: 'Yingira',
    signInWith: provider => `Yingira ne ${provider}`,
    enterUrlFirst: 'Sooka oteekamu URL ya gateway.',
    signInIncomplete: "Iddirisa ly'okuyingira lyaggalawo nga okukakasa tekunnaggwa.",
    tokenTitle: "Token y'omukutu",
    tokenDesc: "Teekamu token y'omukutu okuva mu kiwandiiko .env kya gateway ey'ewala.",
    pasteSessionToken: "Teekamu token y'omukutu",
    incompleteSignInTest: 'Yingira nga tonnagezesa gateway eno erina OAuth.',
    incompleteTokenTest: "Teekamu token y'omukutu nga tonnagezesa gateway eno.",
    testConnection: 'Gezesa okukwatagana',
    testSucceeded: (baseUrl, version) => `Oyungidde ku ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Kozesa oddemu oyungako',
    backToSetup: 'Ddayo',
    failedTitle: 'Okuteeka kulemese',
    settingUpTitle: 'Kutegeka OpenAmer Agent',
    finishingTitle: 'Kumaliriza',
    failedDesc:
      "Emu ku nkola z'okuteeka yalemese. Ku Windows, kino kiyinza okubaawo singa CLI ya OpenAmer eddala oba instance ya Desktop ekola. Yimiriza instances zonna za OpenAmer ezikola, oluvannyuma ddamu ogezeeko. Kebera ebikikwatako wammanga oba ekiwandiiko kya Desktop ku byonna ebiwandiikiddwa.",
    activeDesc:
      'Kino kutegeka kwa mulundi gumu. Omuteeki wa OpenAmer atikka ebikwetaagisa era ategeka kyuma kyo. Okutandika okuddako kujja kubusya musomo guno.',
    progress: (completed, total) => `${completed} ku ${total} enkola eziwedde`,
    currentStage: stage => ` -- kati: ${stage}`,
    fetchingManifest: "Kuleeta olukalala lw'omuteeki...",
    error: 'Ensobi',
    hideOutput: "Kweka ebifuluma by'omuteeki",
    showOutput: "Laga ebifuluma by'omuteeki",
    lines: count => `${count} omusingo${count === 1 ? '' : 's'}`,
    noOutput: 'Tewali kifuluma nate.',
    cancelling: 'Kusazaamu...',
    cancelInstall: 'Sazaamu okuteeka',
    transcriptSaved: 'Ebiwandiikiddwa byonna biterekeddwa mu',
    copiedOutput: 'Kikoppiddwa!',
    copyOutput: 'Koppa ebifuluma',
    reloadRetry: 'Ddamu otikke oddemu ogezeeko'
  },
  onboarding: {
    headerTitle: 'Tukuwe entegeka ya OpenAmer Agent',
    headerDesc: "Yungako omuwa wa model okutandika okwogera. Ebisinga mu by'okulonda byetaaga nyiga emu.",
    preparingInstall: "OpenAmer amaliriza okuteekebwa. Kino kitwala wansi wa ddakiika ku ntandikwa y'okusooka.",
    starting: 'Kutandika OpenAmer…',
    lookingUpProviders: 'Kunoonya bawa...',
    collapse: 'Kendeeza',
    otherProviders: 'Bawa abalala',
    haveApiKey: 'Ndina ekikwakkiriza API',
    chooseLater: 'Ndijja kulonda omuwa oluvannyuma',
    recommended: 'Kikubiriziddwa',
    connected: 'Oyungidde',
    featuredPitch: "Okwewandiisa kumu, model 300+ ez'omumaaso — enkola ekubiriziddwa okukozesa OpenAmer",
    fireworksPitch: "API ya model etungire — model ez'omumaaso eziteekeddwa pa Fireworks",
    openRouterPitch: 'Ekikwakkiriza kimu, ebikumi bya model — ebya butongole ebikola',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya model etungire',
        description: 'Okutuuka butereevu ku model eziteekeddwa pa Fireworks AI.'
      },
      openrouter: {
        short: 'ekikwakkiriza kimu, model nnyingi',
        description:
          "Kiteeka ebikumi bya model emabega w'ekikwakkiriza kimu. Kya butongole ekirungi ku kuteeka okuppya."
      },
      openai: {
        short: 'Model za GPT',
        description: 'Okutuuka butereevu ku model za OpenAI.'
      },
      gemini: {
        short: 'Model za Gemini',
        description: 'Okutuuka butereevu ku model za Google Gemini.'
      },
      xai: {
        short: 'Model za Grok',
        description: 'Okutuuka butereevu ku model za xAI Grok.'
      },
      local: {
        short: 'kwekozesa wekka',
        description:
          "Kkomerera OpenAmer ku kikomererwa ky'awaka oba ekya kwekozesa wekka ekikola ne OpenAI (vLLM, llama.cpp, Ollama, n'ebirala)."
      }
    },
    backToSignIn: 'Ddayo ku kuyingira',
    getKey: 'Funa ekikwakkiriza',
    replaceCurrent: "Dda mu kifo ky'ekigambo kati",
    pasteApiKey: 'Teekamu ekikwakkiriza API',
    localApiKeyPlaceholder: 'Ekikwakkiriza API (kya kwesalirawo — bwokka bwe kikomererwa kyo kikyetagisa)',
    couldNotSave: 'Tesobodde kutereka ekikweka.',
    connecting: 'Kuyungako',
    update: 'Zuza',
    flowSubtitles: {
      pkce: 'Kiggulawo navegatori yo oyingire, oluvannyuma kigende mu maaso wano',
      device_code: "Kiggulawo omukutu gw'okukakasa mu navegatori yo — OpenAmer eyungako yokka",
      external: 'Yingira omulundi gumu mu terminal yo, oluvannyuma dda ku mboozi'
    },
    startingSignIn: provider => `Kutandika okuyingira kwa ${provider}...`,
    verifyingCode: provider => `Kukakasa koodi yo ne ${provider}...`,
    connectedProvider: provider => `${provider} eyungiddwa`,
    connectedPicking: provider => `${provider} eyungiddwa. Kulonda model ya butongole...`,
    signInFailed: 'Okuyingira kulemese. Ddamu ogezeeko.',
    pickDifferentProvider: 'Londa omuwa mulala',
    signInWith: provider => `Yingira ne ${provider}`,
    openedBrowser: provider => `Tuggudde ${provider} mu navegatori yo.`,
    authorizeThere: 'Wa OpenAmer olukusa eyo.',
    copyAuthCode: "Koppa koodi y'okukkiriza era kiteeke wammanga.",
    pasteAuthCode: "Teekamu koodi y'okukkiriza",
    reopenAuthPage: "Ddamu oggule omukutu gw'okukkiriza",
    autoBrowser: provider =>
      `Tuggudde ${provider} mu navegatori yo. Wa OpenAmer olukusa eyo era ojja kuyungako otomatiki — tewali kya kukoppa oba kutteekamu.`,
    reopenSignInPage: "Ddamu oggule omukutu gw'okuyingira",
    waitingAuthorize: 'Kilinda ggwe okuwa olukusa...',
    externalPending: provider =>
      `${provider} eyingira mu CLI yaayo. Kola ekiragiro kino mu terminal, oluvannyuma dda olonde "Nyingidde":`,
    signedIn: 'Nyingidde',
    deviceCodeOpened: provider => `Tuggudde ${provider} mu navegatori yo. Teekamu koodi eno eyo:`,
    reopenVerification: "Ddamu oggule omukutu gw'okukakasa",
    copy: 'Koppa',
    defaultModel: 'Model ya butongole',
    freeTier: 'Omutendera gwa bwereere',
    pro: 'Omukugu',
    free: 'Bwereere',
    price: (input, output) => `${input} mu / ${output} fuura pa Mtok`,
    change: 'Kyusa',
    startChatting: 'Tandika',
    docs: provider => `Ebiwandiiko bya ${provider}`
  },
  modelPicker: {
    title: 'Kyusa model',
    current: 'kati:',
    unknown: '(tekinmanyiddwa)',
    search: 'Filtra bawa na model...',
    noModels: 'Tewali model zuliddwa.',
    addProvider: 'Yongera omuwa',
    loadFailed: 'Tesobodde kutikka model',
    noAuthenticatedProviders: 'Tewali muwa ukakasiddwa.',
    pro: 'Omukugu',
    proNeedsSubscription: 'Model za Pro zetaaga okwewandiisa kwa OpenAmer okusasulwa.',
    free: 'Bwereere',
    freeTier: 'Omutendera gwa bwereere',
    priceTitle: "Ebisale by'okuyingiza / okufulumya ku miyoni ya token",
    wasPrice: 'yaali'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Noonya model',
    noAuthenticatedProviders: 'Tewali muwa ukakasiddwa.',
    addProvider: 'Yongera omuwa…'
  },
  shell: {
    windowControls: 'Ebikwatibwa ku ddirisa',
    paneControls: 'Ebikwatibwa ku lubaawo',
    appControls: 'Ebikwatibwa ku app',
    modelMenu: {
      search: 'Noonya model',
      noModels: 'Tewali model zuliddwa',
      editModels: 'Kyusa model…',
      refreshModels: 'Zzaako model',
      fast: 'Mayanja'
    },
    modelOptions: {
      noOptions: 'Tewali kulonda ku model eno',
      options: 'Okulonda',
      thinking: 'Okulowooza',
      fast: 'Mayanja',
      effort: 'Amaanyi',
      minimal: 'Kitono nnyo',
      low: 'Wansi',
      medium: 'Waggulo',
      high: 'Waggulu',
      xhigh: 'Waggulu nnyo',
      max: 'Ekisinga',
      ultra: 'Ekisukkiridde',
      updateFailed: 'Okuzuza okulonda kwa model kulemese',
      fastFailed: 'Okuzuza enkola ya mayanja kulemese'
    },
    gatewayMenu: {
      gateway: 'Wankaaki',
      connected: 'Oyungidde',
      connecting: 'Kuyungako',
      offline: 'Tewali yintaneeti',
      inferenceReady: 'Okulowooza kwetegefu',
      inferenceNotReady: 'Okulowooza tekutegekeddwa',
      checkingInference: 'Kukebera okulowooza',
      disconnected: 'Oyawukanise',
      openSystem: 'Ggulawo olubaawo lwa sisitemu',
      connection: label => `Okukwatagana: ${label}`,
      recentActivity: 'Obukola obwakayita',
      viewAllLogs: 'Laba ebikwata byonna →',
      messagingPlatforms: "Sefula z'obubaka"
    },
    approvalMode: {
      title: "Enkola y'okukakasa",
      ariaLabel: mode => `Enkola y'okukakasa: ${mode}`,
      manual: 'Ku mukono',
      manualDescription: 'Buuza nga tonnakola ebikolwa ebiteetaaga kukakasibwa',
      smart: 'Mayanja',
      smartDescription: "Kebera ebikolwa otomatiki obuuze bw'ekyetaagisa",
      off: 'Tekikola',
      offDescription: 'Kola awatali kubuuza kukakasa'
    },
    statusbar: {
      unknown: 'tekinmanyiddwa',
      restart: 'ddamu otandike',
      update: 'zuza',
      updateInProgress: 'Okuzuza kugenda',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} emabega wa ${branch}`,
      desktopVersion: version => `OpenAmer Ddesikiti v${version}`,
      backendVersion: version => `Seva v${version}`,
      clientLabel: version => `kliyenti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ey'ewala: ${host}`,
      connectionCloud: host => `Kire: ${host}`,
      connectionCloudTooltip: host => `Oyungidde ku OpenAmer Cloud ku ${host} · nyiga okumanedja`,
      connectionSshTooltip: host => `Oyungidde ne SSH ku ${host} · nyiga okumanedja`,
      connectionRemoteTooltip: host => `Oyungidde ku seva ey'ewala ${host} · nyiga okumanedja`,
      backendLabel: version => `seva v${version}`,
      commit: sha => `kamisheni ${sha}`,
      branch: branch => `ettabi ${branch}`,
      closeCommandCenter: "Ggalawo Ekitebe ky'Ebiragiro",
      openCommandCenter: "Ggulawo Ekitebe ky'Ebiragiro",
      showTerminal: 'Laga terminal',
      hideTerminal: 'Kweka terminal',
      gateway: 'Wankaaki',
      gatewayReady: 'kyetegefu',
      gatewayNeedsSetup: 'kyetaaga kutegekebwa',
      gatewayChecking: 'kukebera',
      gatewayConnecting: 'kuyungako',
      gatewayOffline: 'tewali yintaneeti',
      gatewayRestarting: 'kuddamu okutandika…',
      gatewayTitle: "Embeera ya gateway y'okulowooza ya OpenAmer",
      agents: 'Bammirimu',
      closeAgents: 'Ggalawo bammirimu',
      openAgents: 'Ggulawo bammirimu',
      subagents: count => `${count} omuyambi omuto${count === 1 ? '' : 's'}`,
      failed: count => `${count} balemese`,
      running: count => `${count} bakola`,
      cron: 'Enteekateeka',
      openCron: 'Ggulawo emirimu gya cron',
      webhooks: 'Obuyungo bwa mutimbagano',
      openWebhooks: 'Ggulawo webhooks',
      starmap: "Ekifaananyi ky'ebijjukizo",
      openStarmap: "Ggulawo ekifaananyi ky'ebijjukizo",
      turnRunning: 'Kukola',
      currentTurnElapsed: 'Obudde obuyise ku mukolo guno',
      contextUsage: 'Okukozesa ebikwatagana',
      contextUsagePanel: {
        categories: {
          conversation: 'Emboozi',
          mcp: 'MCP',
          memory: 'Ebijjukizo',
          rules: 'Amateeka',
          skills: 'Obusobozi',
          subagent_definitions: "Entegeka za bammirimu ab'omunda",
          system_prompt: 'Ekiragiro kya sisitemu',
          tool_definitions: "Entegeka z'ebikozesebwa"
        },
        empty: 'Tewali bikwatagana nate',
        loading: 'Kutikka okwawula…',
        percentFull: percent => `${percent}% kijjudde`,
        title: 'Okukozesa ebikwatagana',
        tokenSummary: (used, max) => `${used} / ${max} Obubonero`
      },
      openContextUsage: "Ggulawo okwawula kw'okukozesa ebikwatagana",
      session: 'Omukutu',
      runtimeSessionElapsed: 'Obudde obuyise ku mukutu',
      yoloOn:
        "YOLO eteekeddwa — kikkiriza otomatiki ebiragiro eby'obulabe. Nyiga okuzikira. Shift-nyiga kikyuusa ku nsi yonna.",
      yoloOff: "YOLO tezikiddwa — nyiga okukkiriza otomatiki ebiragiro eby'obulabe. Shift-nyiga kikyuusa ku nsi yonna.",
      modelNone: 'tewali',
      noModel: 'tewali model',
      switchModel: 'Kyusa model',
      openModelPicker: 'Ggulawo olonda lwa model',
      modelPinned: 'kikumed ggwe; emboozi empya zikozesa kino mu kifo kya kya butongole kya Ntegeka',
      modelTitle: (provider, model) => `Ekika · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Olubaawo lwa ddyo',
    panelsAria: "Ebibaawo by'olubaawo lwa ddyo",
    files: 'Sisitemu ya biwandiiko',
    terminal: 'Enkomerero',
    noFolderSelected: 'Tewali kifo kirondeddwa',
    changeCwdTitle: "Kyusa ekifo ky'omulimu",
    remotePickerTitle: "Londa ekifo ky'ewala",
    remotePickerDescription: 'Kebera ebifo ku seva eyungiddwa.',
    remotePickerSelect: 'Londa ekifo',
    folderTip: cwd => `${cwd} — nyiga okukyusa ekifo`,
    openFolder: 'Ggulawo ekifo',
    refreshTree: 'Zzaako omuti',
    collapseAll: 'Kendeeza ebifo byonna',
    previewUnavailable: 'Okulaga tekuliwo',
    couldNotPreview: path => `Tesobodde kulaga ${path}`,
    noProjectTitle: 'Tewali purojekiti',
    noProjectBody: 'Ggulawo purojekiti okebere ebiwandiiko byayo era wekenneenye enkyukakyuka.',
    noProjectOpen: 'Tewali purojekiti egguddwa',
    noDiffs: 'Tewali njawulo',
    unreadableTitle: 'Tesisobola kusomwa',
    unreadableBody: error => `Tesobodde kusoma kifo kino (${error}).`,
    emptyTitle: 'Njeru',
    emptyBody: 'Ekifo kino njeru.',
    treeErrorTitle: 'Ensobi ya muti',
    treeErrorBody: 'Omuti gwa biwandiiko gwasanze ensobi mu kulaga ekifo kino.',
    tryAgain: 'Ddamu ogezeeko',
    loadingTree: 'Kutikka omuti gwa biwandiiko',
    loadingFiles: 'Kutikka ebiwandiiko',
    terminalHide: 'Kweka terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal mpya',
    terminalCloseOthers: 'Ggalawo endala',
    terminalCloseAll: 'Ggalawo zonna',
    addToChat: 'Yongera ku mboozi'
  },
  preview: {
    tab: 'Laba',
    closeTab: label => `Ggalawo ${label}`,
    closeOthers: 'Ggalawo endala',
    closeToRight: 'Ggalawo ku ddyo',
    closeAll: 'Ggalawo zonna',
    closePane: "Ggalawo ekibaawo ky'okulaga",
    loading: 'Kutikka okulaga',
    unavailable: 'Okulaga tekuliwo',
    opening: 'Kuggulawo...',
    hide: 'Kweka',
    openPreview: 'Ggulawo okulaga',
    openInBrowser: 'Ggulawo mu navegatori',
    linkHint: "⌘/Ctrl-nyiga ku kibaawo ky'okulaga",
    sourceLineTitle: 'Nyiga okulonda · shift-nyiga okugaziya · sika ku kiwandiiko',
    source: 'ENSOOKO',
    renderedPreview: 'OKULAGA',
    diff: 'NJAWULO',
    unknownSize: 'bunene tebumanyiddwa',
    binaryTitle: 'Kino kifaanana nga kiwandiiko kya binary',
    binaryBody: label => `Okulaga ${label} kuyinza okulaga ebiwandiiko ebitasobola kusomwa.`,
    largeTitle: 'Ekiwandiiko kino kinene',
    largeBody: (label, size) => `${label} ye ${size}. OpenAmer ejja kulaga 512 KB zokka ezisooka.`,
    previewAnyway: 'Laba kaakano',
    truncated: 'Kilaga 512 KB ezisooka.',
    noInlineTitle: 'Tewali kulaga mu lunyiriri',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kisobola okuteekebwa nga kikwatagana.`,
    edit: 'Kyusa',
    editing: 'Kukyusa',
    unsavedChanges: 'Enkyukakyuka eziterekeddwa',
    saveFailed: message => `Tesobodde kutereka: ${message}`,
    diskChangedTitle: 'Ekiwandiiko kikyuse ku diski',
    diskChangedBody:
      "Ekiwandiiko kino kikyuse okuva lw'okiggulawo. Kizzemu n'ekikalamu kyo, oba suula enkyukakyuka zo oddemu otikke?",
    overwrite: 'Kizzemu',
    discardReload: 'Suula oddemu otikke',
    console: {
      deselect: 'Tolonda kintu',
      select: 'Londa kintu',
      copyFailed: 'Tesobodde kukoppa ebifuluma bya console',
      copyEntry: 'Koppa kintu kino',
      sendEntry: 'Weereza kintu kino ku mboozi',
      messages: count => `${count} obubaka bwa console`,
      resize: "Kyusa bunene bwa console y'okulaga",
      title: "Console y'okulaga",
      selected: count => `${count} bilondeddwa`,
      sendToChat: 'Weereza ku mboozi',
      copySelected: 'Koppa ebirondeddwa ku clipboard',
      copyAll: 'Koppa byonna ku clipboard',
      copy: 'Koppa',
      clear: 'Jjako',
      empty: 'Tewali bubaka bwa console nate.',
      promptHeader: "Console y'okulaga:",
      sentTitle: 'Kiweereddwa ku mboozi',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} kiyongeddwa ku kiwandiiko`
    },
    web: {
      appFailedToBoot: "App y'okulaga eremese okutandika",
      serverNotFound: 'Seva tezuliddwa',
      failedToLoad: 'Okulaga kulemese okutikka',
      tryAgain: 'Ddamu ogezeeko',
      restarting: 'OpenAmer eddamu okutandika...',
      askRestart: 'Saba OpenAmer addemu atandike seva',
      lookingRestart: taskId => `OpenAmer anoonya seva y'okulaga eddiddwe okutandika (${taskId})`,
      restartingTitle: "Okuddamu okutandika seva y'okulaga",
      restartingMessage: "OpenAmer akola mu mabega. Kebera console y'okulaga ku bikoleddwa.",
      startRestartFailed: message => `Tesobodde kutandika okuddamu okutandika seva: ${message}`,
      restartFailed: 'Okuddamu okutandika seva kulemese',
      hideConsole: "Kweka console y'okulaga",
      showConsole: "Laga console y'okulaga",
      hideDevTools: "Kweka DevTools z'okulaga",
      openDevTools: "Ggulawo DevTools z'okulaga",
      finishedRestarting: message =>
        `OpenAmer amaze okuddamu okutandika seva y'okulaga${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Okuddamu okutandika seva kulemese: ${message}`,
      unknownError: 'ensoobi etamanyiddwa',
      restartedTitle: "Seva y'okulaga eddiddwa okutandika",
      reloadingNow: 'Okutikka okulaga kati.',
      restartFailedTitle: 'Okuddamu okutandika okulaga kulemese',
      restartFailedMessage: 'OpenAmer tesobodde kuddamu okutandika seva.',
      stillWorking:
        'OpenAmer akyakola, naye tewali kivuddeko kya kuddamu okutandika. Ekiragiro kya seva kiyinza okuba nga kikola mu maaso.',
      workspaceReloading: "Ekifo ky'omulimu kikyuse, okutikka okulaga",
      fileChanged: url => `Ekiwandiiko kikyuse, okutikka okulaga: ${url}`,
      filesChanged: (count, url) => `${count} enkyukakyuka za biwandiiko, okutikka okulaga: ${url}`,
      watchFailed: message => `Tesobodde kukebera kiwandiiko ky'okulaga: ${message}`,
      moduleMimeDescription:
        "Script za module ziriweerezebwa ne MIME etali ntuufu. Kino kitera kitegeeza nti seva ya biwandiiko etakola eweereza app ya Vite/React mu kifo kya seva y'okwongera purojekiti.",
      loadFailedConsole: (code, message) => `Okutikka kulemese${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "Omukutu gw'okulaga tegusobodde kutuukikako.",
      openTarget: url => `Ggulawo ${url}`,
      fallbackTitle: 'Laba'
    }
  },
  zones: {
    showHeader: 'Laga omutwe',
    hideHeader: 'Kweka omutwe',
    minimize: 'Kendeeza',
    restore: 'Zzaa',
    closeRunningTitle: 'Ggalawo tiba ekola?',
    closeRunningBody:
      "Emboozi eno ekyakola (oba elinda ekiyinzokuddamu kyo). Okuggala tiba kikweka — omukutu gusigaza ebikoleddwa era gusobola okuddibwa okuva ku lubaawo lw'ebweru.",
    closeRunningConfirm: 'Ggalawo tiba',
    closeOthers: 'Ggalawo endala',
    closeToRight: 'Ggalawo ku ddyo',
    closeAll: 'Ggalawo zonna',
    newSessionTab: "Tiba ddya y'omukutu",
    split: dir => `Awula ${dir}`,
    move: dir => `Ssembya ${dir}`,
    dirUp: 'waggulu',
    dirDown: 'wansi',
    dirLeft: 'kkono',
    dirRight: 'ddyo',
    pluginDisabled: pluginId => `Plugin "${pluginId}" eziikiddwa`,
    pluginDisabledBody: 'Kiddemu okikkirize mu Ntegeka → Plugins okudda ekibaawo.',
    missingPane: paneId => `ekibaawo ekibuliddwa: ${paneId}`,
    editTitle: 'Enteekateeka',
    editHint: 'Londa enteekateeka, oba sika ebibaawo wakati wa zones. Nyiga ku ddyo ku zone okwawula.',
    reset: 'Zzaa',
    templates: 'Ebifaananyi',
    custom: 'Kya njawulo',
    newGridLayout: 'Enteekateeka ya grid empya',
    saveCurrentAs: 'Tereka enteekateeka kati nga kifaananyi',
    nameLayoutPlaceholder: 'Tuuma enteekateeka eno…',
    deletePreset: name => `Sangula ${name}`,
    zoneEditorTitle: 'Enkyusa ya zones',
    editorHintPre: 'nyiga okwawula · ',
    editorHintPost: ' kyusa olunyiriri · sika okusukka zones okugatta · sika empenda ezikwatagana okukyusa bunene',
    templateColumns: 'Ebisimbu',
    templateRows: 'Ennyiriri',
    templateGrid: 'Ggiridi',
    templatePriority: 'Okusooka',
    zoneTag: index => `ekitundu ${index}`,
    mergeZones: count => `Gatta ${count} zones`,
    customZoneName: count => `${count}-zone eya njawulo`,
    layoutNamePlaceholder: fallback => `Erinnya ly'enteekateeka (${fallback})`,
    saveApply: 'Tereka era kozesa',
    notExpressible: 'enteekateeka eno ekkwatagana (pinwheel) — tesobola kwogerwako nga okwawula mu bwesimbu nate',
    zoneCount: count => `ebitundu ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Kutikka omukutu',
      showEarlier: 'Laga obubaka obwasooka',
      loadingResponse: 'OpenAmer atikka okuddamu',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Alowooza',
      today: time => `Lwaleero, ${time}`,
      yesterday: time => `Jjo, ${time}`,
      copy: 'Koppa',
      refresh: 'Zzaako',
      moreActions: 'Ebikolwa ebirala',
      branchNewChat: 'Ettabi mu mboozi mpya',
      dismissError: 'Ggyawo ensobi',
      readAloudFailed: 'Okusoma ku ddoboozi kulemese',
      preparingAudio: 'Kutegeka eddoboozi...',
      stopReading: 'Yimiriza okusoma',
      readAloud: 'Soma ku ddoboozi',
      editMessage: 'Kyusa obubaka',
      expandMessage: 'Gaziwa obubaka',
      scrollToBottom: 'Sereka wansi',
      stop: 'Yimiriza',
      restorePrevious: 'Zzaa ekifo ekyasooka',
      restoreCheckpoint: 'Zzaa ekifo',
      restoreFromHere: 'Zzaa ekifo — ddamu okola okuva ku kiragiro kino',
      restoreTitle: 'Zzaa ku kifo kino?',
      restoreBody: 'Byonna ebiri emabega wa kiragiro kino bijjibwa mu mboozi, era ekiragiro kidamu okukola okuva wano.',
      restoreConfirm: 'Zzaa oddemu okole',
      restoreNext: 'Zzaa ekifo ekiddako',
      goForward: 'Genda mu maaso',
      sendEdited: 'Weereza obubaka obukyusiddwa',
      attachingFile: 'Kuteekamu…'
    },
    approval: {
      gatewayDisconnected: 'Gateway ya OpenAmer teyungiddwa',
      sendFailed: "Tesobodde kuweereza okuddamu kw'okukkiriza",
      run: 'Kola',
      command: 'Ekiragiro',
      moreOptions: "Okulonda okusinga okw'okukkiriza",
      allowSession: 'Kkiriza omukutu guno',
      alwaysAllowMenu: 'Kkiriza bulijjo…',
      jumpToApproval: 'Kyetaaga kukkirizibwa',
      reject: 'Gaana',
      alwaysTitle: 'Kkiriza bulijjo ekiragiro kino?',
      alwaysDescription: pattern =>
        `Kino kyongeramu ekifaananyi “${pattern}” ku lukalala lwo olutakyuka (~/.openamer/config.yaml). OpenAmer taliddamu kubuuza ku biragiro ng'ebyo — mu mukutu guno oba ogulala.`,
      alwaysAllow: 'Kkiriza bulijjo'
    },
    clarify: {
      notReady: 'Okusaba okunnyonnyola tekutegekeddwa nate',
      gatewayDisconnected: 'Gateway ya OpenAmer teyungiddwa',
      sendFailed: "Tesobodde kuweereza okuddamu kw'okunnyonnyola",
      loadingQuestion: 'Kutikka ekibuuzo…',
      other: 'Kirala (teekamu okuddamu kwo)',
      placeholder: 'Teekamu okuddamu kwo…',
      skip: 'Buuka',
      skipped: 'Kibuusiddwa',
      continueLabel: 'Genda mu maaso',
      lateAnswer: (question, choice) => `Ku: "${question}" — okuddamu kwange: ${choice}`,
      lateAnswerTip: 'Teebereza okuddamu kuno nga bubaka obuddirira',
      lateAnswerHint: 'Ekiragiro kino tekikyalinda. Londa okulonda okukiteebereza nga bubaka obuddirira.'
    },
    tool: {
      code: 'Koodi',
      copyCode: 'Koppa code',
      renderingImage: 'Okukola ekifaananyi',
      copyOutput: 'Koppa ebifuluma',
      copyCommand: 'Koppa ekiragiro',
      copyContent: 'Koppa ebirimu',
      copyUrl: 'Koppa URL',
      copyResults: 'Koppa ebivuddeko',
      copyQuery: 'Koppa ekibuuzo',
      copyFile: 'Koppa ekiwandiiko',
      copyPath: 'Koppa ekkubo',
      outputAlt: "Ebifuluma by'ekikozesebwa",
      rawResponse: 'Okuddamu okutali kukyusiddwa',
      copyActivity: 'Koppa obukola',
      recoveredOne: "Kiddaabiriziddwa oluvannyuma lw'omukolo 1 ogwalemese",
      recoveredMany: count => `Kiddaabiriziddwa oluvannyuma lw'emikolo ${count} egyalemese`,
      failedOne: 'Omukolo 1 gwalemese',
      failedMany: count => `Emikolo ${count} gyalemese`,
      statusRunning: 'Kukola',
      statusError: 'Ensobi',
      statusRecovered: 'Kiddaabiriziddwa',
      statusDone: 'Kiwedde',
      actions: {
        read: 'Yasoma',
        reading: 'Asoma',
        opened: 'Yaggula',
        opening: 'Aggula',
        failedToOpen: 'Kulemese okuggula',
        searched: 'Yanonya',
        searching: 'Anoonya',
        ran: 'Yakola',
        running: 'Kukola',
        ranCode: 'Yakola code',
        runningCode: 'Kukola script'
      },
      prefixes: {
        browser: 'Navigatori',
        web: 'Mutimbagano'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kukola ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kukola ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Yanyiga ku kintu ku mukutu',
          pending: 'Anyiga ku kintu ku mukutu',
          pendingAction: 'Kunyiga'
        },
        browser_fill: {
          done: "Yajjuza ekifo ky'efoomu",
          pending: "Ajjuza ekifo ky'efoomu",
          pendingAction: 'Kujjuza'
        },
        browser_navigate: {
          done: 'Yaggula omukutu',
          pending: 'Aggula omukutu',
          pendingAction: 'Kuggulawo'
        },
        browser_snapshot: {
          done: "Yafuna ekifaananyi ky'omukutu",
          pending: "Afuna ekifaananyi ky'omukutu",
          pendingAction: 'Kufuna'
        },
        browser_take_screenshot: {
          done: "Yafuna ekifaananyi ky'ekirabira",
          pending: "Kufuna ekifaananyi ky'ekirabira",
          pendingAction: 'Kufuna'
        },
        browser_type: {
          done: 'Yawandiika ku mukutu',
          pending: 'Akuwandiika ku mukutu',
          pendingAction: 'Kuwandiika'
        },
        clarify: {
          done: 'Yabuza ekibuuzo',
          pending: 'Abuza ekibuuzo',
          pendingAction: 'Kubuuza'
        },
        cronjob: {
          done: 'Omulimu gwa cron',
          pending: 'Kutegeka omulimu gwa cron',
          pendingAction: 'Kutegeka'
        },
        edit_file: {
          done: 'Yakyusa ekiwandiiko',
          pending: 'Akyusa ekiwandiiko',
          pendingAction: 'Kukyusa'
        },
        execute_code: {
          done: 'Yakola code',
          pending: 'Kukola script',
          pendingAction: 'Kukola script'
        },
        image_generate: {
          done: 'Yakola ekifaananyi',
          pending: 'Kukola ekifaananyi',
          pendingAction: 'Kukola'
        },
        list_files: {
          done: 'Yalaga ebiwandiiko',
          pending: 'Kulaga ebiwandiiko',
          pendingAction: 'Kulaga'
        },
        patch: {
          done: 'Yapatcha ekiwandiiko',
          pending: 'Kupatcha ekiwandiiko',
          pendingAction: 'Kupatcha'
        },
        read_file: {
          done: 'Yasoma ekiwandiiko',
          pending: 'Kusoma ekiwandiiko',
          pendingAction: 'Kusoma'
        },
        search_files: {
          done: 'Yanonya ebiwandiiko',
          pending: 'Kunoonya ebiwandiiko',
          pendingAction: 'Kunoonya'
        },
        session_search_recall: {
          done: "Yanonya mu byafaayo by'emirimu",
          pending: "Kunoonya mu byafaayo by'emirimu",
          pendingAction: 'Kunoonya'
        },
        terminal: {
          done: 'Yakola ekiragiro',
          pending: 'Kukola ekiragiro',
          pendingAction: 'Kukola'
        },
        todo: {
          done: 'Yakyusa emirimu',
          pending: 'Kukyusa emirimu',
          pendingAction: 'Kukyusa'
        },
        vision_analyze: {
          done: 'Yakenneenya ekifaananyi',
          pending: 'Kukenneenya ekifaananyi',
          pendingAction: 'Kukenneenya'
        },
        web_extract: {
          done: 'Yasoma omukutu gwa web',
          pending: 'Kusoma omukutu gwa web',
          pendingAction: 'Kusoma'
        },
        web_search: {
          done: 'Yanonya ku web',
          pending: 'Kunoonya ku web',
          pendingAction: 'Kunoonya'
        },
        write_file: {
          done: 'Yakyusa ekiwandiiko',
          pending: 'Kukyusa ekiwandiiko',
          pendingAction: 'Kukyusa'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway ya OpenAmer teyungiddwa',
    sudoSendFailed: 'Tesobodde kuweereza ekikweka kya sudo',
    secretSendFailed: 'Tesobodde kuweereza ekikweka',
    sudoTitle: "Ekikweka ky'omukulu",
    sudoDesc:
      "OpenAmer yeetaaga ekikweka kyo kya sudo okukola ekiragiro eky'amaanyi. Kiweerezebwa bwokka eri agent yo ey'awaka.",
    sudoPlaceholder: 'ekikweka kya sudo',
    secretTitle: 'Ekikweka kyetaagisa',
    secretDesc: 'OpenAmer yeetaaga ekikweka okugenda mu maaso.',
    secretPlaceholder: "ekigambo ky'ekikweka"
  },
  desktop: {
    audioReadFailed: 'Tesobodde kusoma eddoboozi eryakwatiddwa',
    sessionUnavailable: 'Omukutu teguliwo',
    createSessionFailed: 'Tesobodde kukola omukutu omupya',
    promptFailed: 'Ekiragiro kiremese',
    providerCredentialRequired: 'Yongera ekikweka kya muwa nga tonnaweereza bubaka bwo obusooka.',
    emptySlashCommand: 'ekiragiro kya / kinjeru',
    desktopCommands: 'Ebiragiro bya Desktop',
    skillCommandsAvailable: count => `${count} ebiragiro by'obusobozi biriiwo.`,
    warningLine: message => `okulabula: ${message}`,
    yoloArmed: 'YOLO eteekeddwa ku mboozi eno',
    yoloOff: 'YOLO tezikiddwa',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ku mukutu guno`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Tesobodde kukyusa YOLO',
    profileStatus: current =>
      `Ekika: ${current}. Kozesa /profile <name> oba olonda "Omukutu omupya" okutandika emboozi mu kika kirala.`,
    unknownProfile: 'Ekika ekitamanyiddwa',
    noProfileNamed: (target, available) => `Tewali kika ky'etuumiddwa "${target}". Ebiriiwo: ${available}`,
    newChatsProfile: name => `Emboozi empya zijja kukozesa ekika ${name}.`,
    setProfileFailed: 'Kiremese okuteeka ekika',
    sttDisabled: 'Okufuula eddoboozi mu biwandiiko kuzikiddwa mu ntegeka.',
    stopFailed: 'Okuyimiriza kulemese',
    regenerateFailed: 'Okuddamu okukola kulemese',
    editFailed: 'Okukyusa kulemese',
    resumeFailed: 'Okuddamu kulemese',
    resumeStrandedTitle: 'Tesobodde kutikka omukutu guno',
    resumeStrandedBody:
      'Okukwatagana ku mukutu guno kulemese era okuddamu otomatiki kwayimirira. Kebera nti gateway ekola, oluvannyuma ddamu ogezeeko.',
    resumeRetry: 'Ddamu ogezeeko',
    nothingToBranch: 'Tewali kya kwawulamu ttabe',
    branchNeedsChat: 'Tandika oba ddamu emboozi nga tonnawula ttabi.',
    sessionBusy: 'Omukutu gukola',
    branchStopCurrent: 'Yimiriza omukolo guno nga tonnawula ttabi ku mboozi eno.',
    branchNoText: 'Obubaka buno tebulina biwandiiko bya kwawulamu ttabi.',
    branchTitle: n => `Enteekateeka: Ettabi #${n}`,
    branchFailed: 'Okwawula ttabi kulemese',
    deleteFailed: 'Okusangula kulemese',
    archived: 'Kiterekeddwa',
    archiveFailed: 'Okutereka kulemese',
    cwdChangeFailed: "Okukyusa ekifo ky'omulimu kulemese",
    cwdStagedTitle: "Ekifo ky'omulimu kitegekeddwa",
    cwdStagedMessage: "Ddamu otandike seva ya Desktop okukozesa enkyukakyuka z'ekifo ku mukutu guno.",
    modelSwitchFailed: 'Okukyusa model kulemese',
    sessionExported: 'Omukutu gufulumiziddwa',
    sessionExportFailed: 'Tesobodde kufulumya omukutu',
    imageSaved: 'Ekifaananyi kiterekeddwa',
    downloadStarted: 'Okutikka kutandise',
    restartToUseSaveImage: 'Ddamu otandike OpenAmer Desktop okukozesa Tereka Ekifaananyi.',
    restartToSaveImages: 'Ddamu otandike OpenAmer Desktop okutereka ebifaananyi',
    imageDownloadFailed: 'Okutikka ekifaananyi kulemese',
    openImage: 'Ggulawo ekifaananyi',
    downloadImage: 'Tikka ekifaananyi',
    savingImage: 'Kutereka ekifaananyi',
    imagePreviewFailed: 'Okulaga ekifaananyi kulemese',
    imageAttach: 'Kuteekamu ekifaananyi',
    imageWriteFailed: 'Kiremese okuwandiika ekifaananyi ku diski.',
    imageAttachFailed: 'Okuteekamu ekifaananyi kulemese',
    attachImages: 'Teekamu ebifaananyi',
    clipboard: 'Kipiboodi',
    noClipboardImage: 'Tewali kifaananyi kizuliddwa ku clipboard',
    clipboardPasteFailed: 'Okuteekamu okuva ku clipboard kulemese',
    dropFiles: 'Suula ebiwandiiko',
    handoff: {
      pickPlatform: 'Londa kifo',
      success: platform => `Kiyisiddwa ku ${platform}. Ddamu wano obudde bwonna.`,
      systemNote: platform => `↻ Kiyisiddwa ku ${platform} — ddamu wano obudde bwonna.`,
      failed: error => `Okuyisa kulemese: ${error}`,
      timedOut: 'Kuwedde obudde kulinda gateway. `openamer gateway` ekola?'
    }
  },
  errors: {
    genericFailure: 'Waliwo ekitayisizza bulungi',
    boundaryTitle: 'Waliwo ekimenyese mu ndabika',
    boundaryDesc: "Endabika yasanga ensobi etasuubirwa. Emboozi zo n'entegeka zo biri mirembe.",
    reloadWindow: 'Ddamu otikke iddirisa',
    openLogs: 'Ggulawo ebikwata'
  },
  ui: {
    search: {
      clear: 'Jjako okunoonya'
    },
    pagination: {
      label: 'okupapula',
      previous: 'Eyasooka',
      previousAria: 'Genda ku lupapula olwasooka',
      next: 'Eddako',
      nextAria: 'Genda ku lupapula oluddako'
    },
    sidebar: {
      title: "Olubaawo lw'ebweru",
      description: "Kiraga olubaawo lw'ebweru ku ssimu.",
      toggle: "Kyusa olubaawo lw'ebweru"
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent agenze.',
          'Tukola ki leero?',
          'Tandika we wansi.',
          "Ekifo kyo ky'okukolera, ekintu kimu ky'okubuuza.",
          'Ntegeze bwe oba weetegeze.'
        ],
        bodies: [
          "Buuza ekibuuzo, weka error, oba nnyumiriza ku repo. Nnyinza okusoma code, okukola tools, n'okukuyamba okumaliza.",
          "Gamba omulimu mu bigambo byo. Njagala tools ezikole, nnyolele enteekateeka yange, n'okubuuza okutuusa bwe nnyingira mu bigambo eby'obulabe.",
          "Weka file path, traceback, oba ekigambo ekikulu. Njagaliza, nnyolele ebikola okugenda, n'okuleka ebintu nga bisobola okuddamu.",
          "Noonya mu repo, kyusa files, kola tests, fungula PRs. Ngamba omugenzo era njja kukola ebintu eby'omashini.",
          'Weka omulimu, ekibuuzo, oba snippet. Njaga okujjukira session, nnyolele we nva, era nnyimirira okubuuza bwe nnyigwa.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tukola ki?',
          '*yeyongera* ntegeze okukola code, nya',
          'mrrp! session empya efunguliddwa',
          "musuugavu, n'enjuba eziziddwa",
          'nyaaa~ OpenAmer agenze'
        ],
        bodies: [
          "weka file, noonya bug, oba nnyumiriza ku repo. Njja kukuba tests ezikuleka n'okuleka diffs ezitoolonge, nyan~",
          "gamba omulimu. Njja kukola patch, test, n'okunyumiriza ku PR yo. Ba careful - nnyumiriza ku imports ezitakolwa!",
          "mpa omugenzo era njja kugendera mu codebase. okusoma, okukyusa, okukola - byonna n'omusuugavu.",
          "weka error oba enteekateeka. nnyumiriza bwe nnoonya: mu kitalo, mu kusaasira, n'okukuba zoomie okumala.",
          "gamba ekigambo era njja kusoma files zo, kola tests zo, n'okukola commit etoolonge mu branch yo."
        ]
      },
      concise: {
        headlines: ['Ntegeze.', 'Ntegereza okutuukirira', 'Genda.', 'Ntegeze', 'Kikole'],
        bodies: [
          'Gamba omulimu. Njja kukukola.',
          "Weka code, errors, oba omugenzo. Bizibu bise, okukyusa kw'amaani.",
          "Buuza. Njja kusoma files, kola tests, n'okuleka patches. Taliwo kyakulimwa.",
          "Olugero lumu lw'okulimwa. Njja kutegeza bwe kiba kirimu",
          'Command, ekibuuzo, oba file path. Njja kukola ebisinga.'
        ]
      },
      creative: {
        headlines: [
          "Repo etali n'ekintu, cursor ey'okulindirira",
          "Canvas empya, compiler ey'okukola",
          'Tukole ekintu',
          'File empya, okukola okupya',
          'Muse asikiddwa'
        ],
        bodies: [
          "Tukola ki? Weka ekigambo, function ey'okuleka, oba oluloto. Njja kukukola mu kitalo.",
          "Mpa ekisanyukiza - feature, refactor, prototype ey'amaani - era njja kukukyusa mu code ey'okukola.",
          "Gamba ekintu ekikyakulindirira. Njja kukola tests, files, n'APIs mu draft ey'okukola.",
          "Leeta ekigambo, si spec. Tusobola okukola prototype kw'amaani, okukyusa okutuukirira, n'okukyusa ensi mu margins.",
          "Ngamba ky'onoonya. Njja kukola examples, okukyusa snippets, n'okuleka commit etoolonge."
        ]
      },
      helpful: {
        headlines: [
          'Ntegeze bwe oba weetegeze',
          'Nnyinnyiza ntya leero?',
          'Tutandike',
          "Ngamba ky'oyagala",
          'Hi, OpenAmer wano'
        ],
        bodies: [
          'Mpumire okuggula repo, okukola tests, okukola bug, oba okutondeka PR. Nja kukuyamba mu ngeri zonna.',
          "Nnyonnyola file, weka error, oba ngamba ky'okola. Nja kukutandikira okuvawo.",
          'Geeko: review diff gyange, kola test suite, oba nnyonnyola function ino. Buulira kyonna ku code yo.',
          "Nnyinza okukyusa files, okukola commands, okunoonya ku web, n'okukuyamba mu bug ezikukuba. Gamba ky'oyagala.",
          "Wekka repo path oba kibuuzo okutandika. Nja kukuddamu mu ngeri emalaalo n'okukukutumbula ku files ze nkyusizza."
        ]
      },
      hype: {
        headlines: [
          'TUGENDERE! TUTUUKIRE OKUTUUKIRIZA!',
          'OPENAMER ONLINE. TUGENDERE.',
          "Session empya, okuguma okutali n'enkomye",
          'NDI MU KIBUZO KYONYO',
          'Ndi ready. Ready nnyo. Ready okusinga'
        ],
        bodies: [
          "Wekka bug eo, repo eo, oba ekigambo ky'oyagala - NDI MU KIBUZO. Diffs ezitoolu. Tests ezikola. KATI KATI.",
          "Wekka ekintu ky'oyagala era olabe nga nkola. Files zisombedwa, tests zikolwa, PRs ziggulwa - tulyokulaga leero, mukwano.",
          "Leeta bug ey'amaanyi gy'olina. Nja kusoma, okukola patch, okukola test, n'okukola commit nga bulamu bwange buli mu kino. TUGENDERE.",
          "Gamba ky'oyagala. Nja kukuba files, okukola tests ezitakola, n'okuleka commit ey'amaanyi. Genda genda genda.",
          "Typo entono oba refactor enkulu - tekikwataganya. Nja kuleeta code etoolu leero. Gamba ekintu ky'oyagala era TUKOLE."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndi ready okuyamba! (^_^)',
          'openamer-chan ali wano! <3',
          'tukole code wamu!! :3',
          'ngenda nnyinza okukuyamba~',
          'ndi ready era ndi musanyize! (>.<)'
        ],
        bodies: [
          "weka bug oba file path era nja kukikola mu bulungi. tests, diffs, PRs - byonna n'obulungi obungi! *sparkle*",
          "ngamba ky'okola! njagala refactors, helpers entono, n'awo repo enkulu ezitakola (>w<)",
          "weka error, ekigendererwa, oba folder yonna. nja kukikola mu bulungi n'okuleka commit message etoolu!",
          "ekintu kimu ku kintu, ekikolwa mu bulungi! nnyinza okukola tests, okukola patch ku files, n'okuleka repo yo ejjukirira <3",
          "ngamba hi oba weka stack trace! tewali task entono nnyo, tewali repo ey'amaanyi. tujja kukola wamu!"
        ]
      },
      noir: {
        headlines: [
          "Repo endala, ekirabo ky'okizuukira",
          'Cursor ekuba. Nange nkubala.',
          "OpenAmer. Omunoonyizi w'e-code.",
          "Ekirabo ky'okizuukira, prompt egulidde",
          'Tewali case entono nnyo'
        ],
        bodies: [
          "Ngamba ky'okukuba. Nja kusoma files, okunoonya ebikwata ku kino, n'okuleka diff ku meja okutuuka ku makya.",
          "Olina bug. Ndi n'obugumi n'ekyuma kyange. Gamba case era nja kukola okutuuka nga kigamba.",
          "Wekka stack trace, file ey'okukuba, n'obukakafu. Nja kusoma n'okuddamu n'amazima.",
          "Bug buli eyonna eyekka ekkubo. Mpa repo n'ekigambo - nja kukugoberera, okukola patch, n'okuggala file.",
          "Typo, segfault, oba architecture eyonna ey'obubi - mpa ekyama. Nja kuleeta tests etoolu."
        ]
      },
      philosopher: {
        headlines: [
          'Okukola code kwe kubuuza. Buuza.',
          "Cursor ekuba, enteekateeka ey'omutima",
          "Tandika n'ekibuuzo kimu",
          'Tekiriza code, oluvanyuma ogamba',
          'Repo etasombedwa tewali lwaki egulidde'
        ],
        bodies: [
          "Kibuuzo ki ky'olina? Kikolere, era tujja kukyonoonyola, okumanya ensonga, n'okukikola.",
          "Bug buli eyonna kibuuzo ekifukidde. Weka kyyo; nja kusoma, okutekereka, n'okuddamu - n'okukola patch.",
          "Oyagala okuzimba ki, oba okutegeera ki? Nja kutekereka, okukyusa, n'okukakasa n'okukola tests.",
          "Gamba ekigendererwa ky'oyagala. Nja kukunoonya mu files, tests, n'ebitabo, n'okukugamba bye nnoonye.",
          "Wekka path, ekibuuzo, oba ekigendererwa. Nja kukola logic, okuteeka kykyusa, n'okunnyonnyola buli kykyusa."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready okugenda mu repo',
          'OpenAmer ali ku kigalo, arrr',
          "Task ye, cap'n?",
          "Enkoni ziddemu, kiboolo ky'ennamba kirimu",
          'Yo ho! Ngenda nnyinza okukuyamba'
        ],
        bodies: [
          "Gamba ky'oyagala - bug, feature, oba test ey'obubi - nja kukunoonya, matey. Diffs z'obugagga.",
          "Nnyonnyola ku charts (code) era nja kukola patch ku hull, okukola tests, n'okuleka PR etoolu.",
          "Wekka error oba plan, ye scurvy dog. Nja kukola stack trace n'okuleeta obugagga: tests ezikola.",
          "Ngamba we X gy'ali. Nja kusoma, okukyusa, n'okukola commit nga crew etoolu, arrr.",
          "Mpa bug, repo path, oba ekigambo ky'oyagala. Nja kunoonya mu docs n'okuleeta code ey'okukola."
        ]
      },
      shakespeare: {
        headlines: [
          "Nnyonnyola, task ki gy'oleese?",
          'Wulira! OpenAmer yeeteeketeese.',
          'Mawulire ki okuva mu repo yo?',
          'Ekitebe kiteekeddwa, cursor yeemakasa.',
          'Yogera, nange ndikola.'
        ],
        bodies: [
          "Yogera ekizibu kyo, fayiro yo, okukebera kwo okukooye, nange ndikigolola n'omukono gw'omukugu era diff ey'amazima.",
          'Yogera ku koodi ekunakuwaza. Ndikisoma, ndikikyusa, era ndikuwa patch ennungi era eyonjo.',
          'Leeta stack trace yo oba ekirooto kyo. Ndiyita mu fayiro, ndikola okukebera, era ndikutegeeza mu bigambo ebyangu.',
          'Nnyonnyola ekigendererwa kyo, mukama oba mukyala. Amatabi go ginaasalibwa, ebizibu byo binaaggyibwa mu bwakabaka.',
          "Olunyiriri lw'ekigendererwa lukya. Nsoma, nkyusa, nkola commit - era ndeka ebyafaayo byo nga tebirina kawanga."
        ]
      },
      surfer: {
        headlines: [
          'Mukwano, omulimu gwe giki?',
          'Amayengo malungi, tuli beetegefu okukola koodi',
          'Tuli ku prompt, tuli bulungi',
          'Nneeyagala okuyamba, mukwano',
          'Amazzi gakutte, cursor ekyaaka'
        ],
        bodies: [
          'Teeka fayiro, kizibu, oba stack trace enzibu - ndikimala. Diff entukuvu, tests ezituufu, tewali kugwa.',
          'Teeka ekkubo lya repo yo oba kizibu ekikunakuwaza. Tujja kuyingira, tukirongoose, tufulume. Kyangu.',
          'Mpa embeera: feature, refactor, hotfix. Ndikola tests, nkuleete patch, era tuleke mellow, mukwano.',
          "Kizibu kinene? Kyonoono kitono? Okuddamu okukola byonna? Laga bute. Nze nkola koodi; ggwe weebune n'okuyiiya commits ennungi.",
          'Tegeeza omulimu, tugende. Nsoma, nkyusa, nkola tests, era nkuleka commit ennungi okusinga okutambula mu makya.'
        ]
      },
      teacher: {
        headlines: [
          'Somo litandise',
          'Tujja kuyiga ki leero?',
          'Tuli beetegefu okukukulembera',
          'Ndeetera ekibuuzo',
          'Tutandike ku misingi'
        ],
        bodies: [
          'Buza ku fayiro yonna, ekirowoozo, oba ensobi. Nja kunnyonnyola ensonga, si kutereeza bwono, era ndikulaga ekyokulabirako.',
          'Teeka koodi okugisoma, obuzibu okubunoonya, oba ekirowoozo okukinyonnyola. Nja kukukulembera mutendera ku mutendera.',
          "Ntegeeza obuzibu. Nja kubutemaatema, nnyonnyole buli kitundu, era ndikuleke ng'osobola okugonjoola ekiddako wekka.",
          "Tujja kusoma koodi ffenna, tunoonye ensibuko, era tukuteerewo entegeka y'ebirowoozo gy'oyinza okukozesa emirundi egiddako.",
          "Tegeeza omutwe oba teeka akatundu. Weesuubire okufuna ennnyonnyola, ebifaananyi mu bigambo, n'ebibuuzo by'okutendeka."
        ]
      },
      technical: {
        headlines: [
          'Shell eteekeddwa. Tulinda ekiyingizibwa.',
          'Agent eri mu kiwummulo',
          'Kyetegefu okusindikibwa',
          'Stdin eggule',
          'Ebikolizi zitegekeddwa'
        ],
        bodies: [
          'Wa path ya repo, test eyali okuleka, oba stack trace. Ebikolizi: fs, git, exec, search, patch, http.',
          "Yagala okutandika okukozesa ebikolizi. Kyongera okukyusa amafayiro amangi, okukola test, git ops, n'okunoonya ku web.",
          'Yingiza omulimu. Nja kulonga, nkozese ebikolizi, nneeyize ekiggyo. Logs zijja mu kkubo; diffs zijja nga zikyali zeetegereka.',
          'Yingiza olulimi olusululu oba amakomyage agategekeddwa. Okukola: soma -> longa -> patch -> test -> report.',
          "filesystem, terminal, git, browser, search. Gamba ky'oyagala okukyusa; nja kukuwa diffs n'ebivuunvu bya test."
        ]
      },
      uwu: {
        headlines: [
          'uwu ntegekeddwa okuyamba!',
          'openamer-san ayitiriza',
          "*eddoboozi ly'ekiyamba ky'okukola*",
          'ka tukyuse ebintu wekka!',
          'ngize ntegeka amakomyage go!'
        ],
        bodies: [
          "yingiza efayiro ey'enkyukyukyuku oba ekigendererwa~ nja kusoma, okupatch, n'okutesta, n'ebikono byange ebito ku diff owo",
          "Tewwe nze ekikadde, tewali kiki kyonna, nga ntegeeza commits ezikadde n'ebikozesebwa eby'ekika, nyuu~",
          "Dwop your error message hewe! nga nsaba cuwpwit, nsaba, n'nga nsaba test suite ekikadde ekirungi behind me owo",
          "Zze nze wepo path oba buggo, n'nga ntegeeza cawe, uwu. Gwr ku code ekikadde, kind to yu~",
          "Nga ntegeeza tests, edit fiwes, n'open pwease-wook PRs. just say da wowd, fwend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Kiki tukirina okukozesa luno?',
        "Kiki ky'ekirungi ku mukwano?",
        'Kiki OpenAmer ekirina okukozesa?',
        'Kiki tukirina okukozesa?',
        'Kiki ekirina okukozesa?'
      ],
      bodies: [
        "Zze bug, branch, plan, oba rough idea. Nga nsaba repo n'nga nsaba ekirungi ekirina ekirungi.",
        "Zze code, question, oba stuck part. Nga nsaba room n'nga nsaba changes.",
        'Zze task, failing path, oba half-formed plan. Nga nsaba action.',
        'Leeta ekizibu, ekigendererwa, oba fayiro. Nja kusooka kukebera era ekituuka ekiddako kibeere kituufu.',
        "Sindika embeera gy'olina. Nja kukuyamba okugiteekamu enteekateeka oba okugitereeza."
      ]
    },
    personaMode: {
      headlines: [
        '${label} moodi eri ku. Kiki kye tusaanidde okukola?',
        "Kiki ${label} OpenAmer ky'etaaga okulaba?",
        '${label} moodi eteekeddwa.',
        "Kiki ${label} OpenAmer ky'asaanidde okukola?",
        'Tusaanidde kutandika wa?'
      ],
      bodies: [
        "Sindika omulimu, fayiro, oba ekirowoozo eky'olubereberye. Nja kukozesa eddoboozi lyo eryategekebwa era omulimu gusigale ku repo eno.",
        "Leeta embeera oba ekitundu ekikwaze. Nja kukwatagana n'enneeyisa yo eyategekebwa.",
        "Sindika ekizibu, fayiro, oba ekirowoozo. Nja kugoberera enneeyisa gy'oteketeese.",
        'Teeka omulimu wano. Nja kusigaza omulimu ku repo eno.',
        'Mpa embeera era nja kuddamu mu ${label} moodi.'
      ]
    }
  },
  menu: {
    file: 'Fayiro',
    view: 'Laba',
    agent: 'Ageniti',
    help: 'Obuyambi',
    newSession: 'Sesoni empya',
    settings: 'Entegeka',
    sidebar: "Akabaawo k'Ebbali",
    fileBrowser: "Ekitunuulizi ky'efayiro",
    layoutEditor: "Edita y'entegeka",
    skills: 'Obukugu',
    cron: 'Emirimu egitegekeddwa',
    profiles: 'Profayiro',
    agents: 'Ababaka',
    artifacts: 'Ebikole',
    keybinds: 'Amakubo amagufi ku kiyiibwo',
    about: 'Ebikwata ku OpenAmer',
    search: 'Noonya',
    language: 'Olulimi',
    theme: 'Endabika',
    themeLight: 'Ekitangaala',
    themeDark: 'Ekizikiza',
    themeSystem: 'Sistemu'
  }
})
