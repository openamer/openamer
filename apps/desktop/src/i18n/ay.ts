import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ay — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ay = defineLocale({
  common: {
    apply: 'Apnaqaña',
    back: "Kutt'aña",
    save: 'Imaña',
    saving: 'Imaña…',
    cancel: 'Jaytaña',
    change: 'Turkaña',
    choose: 'Ajlliña',
    clear: "Ch'usaqaña",
    close: "Jist'antaña",
    collapse: "Jisk'achaña",
    confirm: 'Chiqanchaña',
    connect: 'Jikxataña',
    connecting: 'Jikxatasiña',
    continue: 'Sarantaña',
    copied: "K'opyata",
    copy: "K'opyaña",
    copyFailed: "K'opyaña jan phuqa",
    delete: 'Pichaña',
    docs: 'Qillqanaka',
    done: 'Tukuyata',
    error: 'Pantjawi',
    expand: "Jist'araña",
    failed: 'Pantjata',
    formatJson: "JSON wakicht'aña",
    free: 'Inaki',
    loading: 'Apthapisina…',
    notSet: "Jan wakicht'ata",
    refresh: "Machaqt'ayaña",
    remove: "Apt'aña",
    replace: 'Turkaña',
    retry: "Wasitat yant'aña",
    run: 'Apnaqaña',
    send: 'Apayaniña',
    set: "Wakicht'aña",
    skip: 'Jaltayaña',
    update: "Machaqt'ayaña",
    on: 'Qhantati',
    off: 'Jan qhantati',
    tryHint: term => `Kutay “${term}”`
  },
  fileMenu: {
    revealFinder: "Finder ukan uñt'ayaña",
    revealExplorer: "File Explorer ukan uñt'ayaña",
    revealFileManager: "Uñt'a kichaña",
    revealInSidebar: "Qillqa uñt'ana uñt'ayaña",
    copyPath: 'Thakhi apthapiña',
    copyRelativePath: "Ukch'ata thakhi apthapiña",
    rename: 'Sutichaña…',
    delete: 'Chhaqtayaña',
    renameTitle: 'Sutichaña',
    renameLabel: 'Machaqa suti',
    deleteBody: "Q'upiru apatäni — ukata kutt'ayäta.",
    pathCopied: 'Thakhi apthapita',
    deleteTitle: name => `Boray ${name}?`
  },
  boot: {
    ready: "OpenAmer Desktop wakicht'atawa",
    steps: {
      connectingGateway: "Kawsisa desktop punku mayacht'asixa",
      loadingSettings: "OpenAmer wakichawinaka apkatt'asixa",
      loadingSessions: "Qhipa sesionanaka apkatt'asixa",
      startingDesktopConnection: "Desktop mayacht'awi qalltixa",
      startingOpenAmerDesktop: 'OpenAmer Desktop qalltixa…'
    },
    errors: {
      backgroundExited: 'OpenAmer qhipa proceso mistuwayi.',
      backgroundExitedDuringStartup: 'OpenAmer qhipa proceso qalltawina mistuwayi.',
      backendStopped: "Backend sayt'ata",
      desktopBootFailed: 'Desktop qalltawi jan phuqhkiti',
      gatewayConnectionLost: 'Gateway ukampi jithiqaña chhaqhtata',
      gatewaySignInRequired: 'Gateway ukar mantxaña wakisi',
      ipcBridgeUnavailable: 'Desktop IPC bridge janiwa utjkiti.'
    },
    failure: {
      title: 'OpenAmer jan qalltañjamakiti',
      description:
        "Qhipa Gateway janwa qalltkiti. Aka aynacha askichtawi thakhinakata mä yant'aña. Akan janiwa chats jan ukax settings apaqkiti.",
      remoteTitle: 'Jaya Gateway ukar mantxaña wakisi',
      remoteDescription:
        'Jaya Gateway sesión tukuytata. Wasitat mantxaña jithiqañataki. Akan janiwa chats jan ukax settings apaqkiti.',
      retry: "Wasitat yant'aña",
      repairInstall: 'Instalación askichaña',
      useLocalGateway: 'Local Gateway apnaqaña',
      gatewaySettings: 'Gateway wakichawinaka',
      back: "Kutt'aña",
      openLogs: "Logs jist'antaña",
      repairHint: "Askichaña instalador wasitat qalltasi; machaq mákinana juk'ampi minutonakwa apnaqi.",
      signOutAndSignIn: 'Mistuña & mantxaña',
      remoteFailureHint:
        'Gateway URL ukampi mantxaña Gateway wakichawinakan uñakipaña, jan ukax Local Gateway ukaru turkasiña.',
      hideRecentLogs: 'Qhipa logsnaka imantaña',
      showRecentLogs: 'Qhipa logsnaka uñjaña',
      signedInTitle: 'Mantxata',
      signedInMessage: 'Jaya Gateway ukaru wasitat jithiqi…',
      signInIncompleteTitle: 'Mantawi jan tukuyata',
      signInIncompleteMessage: "Mantawi ventanax chiqanchañax jan tukuykasax jist'antatawa.",
      signInFailed: 'Mantawix jan phuqhata',
      signInToRemoteGateway: 'Jaya punku mantaña',
      identityProvider: 'Juma kikipañ apirima',
      remoteSignInHint: signInLabel =>
        `Sairu muna saved remote browser session, chayay ${signInLabel}. Use local gateway para switch muna bundled backend.`,
      signInWithProvider: provider => `Sign in muna ${provider}`
    },
    desktopBootFailedWithMessage: message => `Escritorio arranque ch'ama: ${message}`
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs API llave jan chaskti (401).',
      gatewayAuthFailed: 'Gateway jikxatasiña jan wakiskiti — API_SERVER_KEY uñakipam.',
      methodNotAllowed:
        'Desktop backend ukax janiw mayïri chaskti (405 Method Not Allowed). OpenAmer Desktop mayamp nakhant’am.',
      microphonePermission: 'Microfono permiso jan chaskti.',
      openaiRejectedApiKey: 'OpenAI API llave jan chaskti.',
      openaiTtsNeedsKey: 'OpenAI TTS ukax VOICE_TOOLS_OPENAI_KEY jan ukax OPENAI_API_KEY munaqi.',
      elevenLabsNeedsKey: 'ElevenLabs STT ELEVENLABS_API_KEY muntawa',
      openaiRejectedApiKeyWithStatus: status => `OpenAI qhipa API llave (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Aru qillqaña (speech-to-text) voice mode apnaqañapataki wakich’am.',
      couldNotStartSession: 'Aru sesión qalltasiñ janiw atkiti.',
      microphoneAccessDenied: 'Microfono manqhar saraña jan chaskti.',
      microphoneConstraintsUnsupported: 'Aka dispositivo ukax microfono limitacionanak janiw yanaptkiti.',
      microphoneFailed: 'Microfono pantjja.',
      microphoneInUse: 'Microfono yaqha app apnaqaski.',
      microphonePermissionDenied: 'Microfono permiso jan chaskti.',
      microphoneStartFailed: 'Microfono grabación qalltasiñ janiw atkiti.',
      microphoneUnsupported: 'Aka runtime ukax microfono grabación janiw yanaptkiti.',
      noMicrophone: 'Janiw microfono jikxatasi.',
      noSpeechDetected: 'Janiw aru ist’atäkiti.',
      playbackFailed: 'Aru ist’ayawi pantjja.',
      recordingFailed: 'Aru grabación pantjja.',
      transcriptionFailed: 'Aru qillqawi pantjja.',
      transcriptionUnavailable: 'Aru qillqawi jan utjkiti.',
      tryRecordingAgain: "Wasitat ist'awim yant'am.",
      unavailable: 'Aru jan utjkiti'
    },
    region: 'Yatiyawinaka',
    hide: 'Imantaña',
    show: 'Uñstayaña',
    clearAll: 'Taqi apaqaña',
    dismiss: 'Yatiyawi apaqaña',
    details: 'Detallenaka',
    copyDetail: 'Detalle kopiaña',
    copyDetailFailed: 'Yatiyawi detalle jan kopiañ atkiti',
    backendOutOfDateTitle: 'Backend jan jichhüki',
    backendOutOfDateMessage:
      'Juma OpenAmer backendax aka desktop buildat jan jichhükiwa, jan chiqapa irnaqaspa. Kikipañataki jichhüchaña.',
    installMethodUnsupportedTitle: "Jan yanapt'ata instalación método",
    updateOpenAmer: 'OpenAmer jichhüchaña',
    updateReadyTitle: 'Jichhüchañax wakichata',
    seeWhatsNew: 'Machaqanaka uñjaña',
    native: {
      approvalTitle: 'Iyawsaña munaña',
      approveAction: 'Iyawsam',
      rejectAction: 'Jani iyawsam',
      inputTitle: 'Mantawi munaña',
      inputBody: 'OpenAmer jaysawim suyti.',
      turnDoneTitle: 'OpenAmer tukuyi',
      turnDoneBody: "Jaysawi wakicht'atawa.",
      turnErrorTitle: 'Turno jani phuqhanti',
      backgroundDoneTitle: 'Qhipa luräwi tukuyi',
      backgroundFailedTitle: 'Qhipa luräwi jani phuqhanti',
      creditsTitle: 'Kredito'
    },
    more: count => `${count} maya ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nuevo cambio${count === 1 ? '' : 's'} disponible.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredito tukusxi',
    fallbackMessage: 'Cuentamax kredito tukusxi. Kredito yapxam sarantañataki.',
    openBilling: "Facturación jist'araña",
    addCredits: 'Kredito yapxam',
    dismiss: 'Jalxam',
    titleProvider: provider => `Créditos qhipa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Barra imam',
    showSidebar: "Sidebar uñt'ay",
    search: 'Thaqha',
    searchTitle: "Sesionanaka, uñt'awinaka, luratanaka thaqha",
    swapSidebarSides: 'Sidebar chiqanaka turka',
    swapSidebarSidesTitle: 'Sesionanaka ukhamaraki archivo uñakipiri chiqanaka turka',
    hideRightSidebar: 'Kupi sidebar imanta',
    showRightSidebar: "Kupi sidebar uñt'ay",
    muteHaptics: 'Hapticos amuya',
    unmuteHaptics: "Hapticos jach'ay",
    openSettings: "Ajustes jist'ara",
    openStarmap: "Memoria grafo jist'ara",
    openKeybinds: 'Teclado atajonaka',
    layoutEditor: 'Layout allichiri',
    layoutEditorTitle: "Uñstawi editor — ⌘-click ukax uñstawi kutt'ayi",
    minimize: "Jisk'achayaña",
    maximize: "Jach'achayaña",
    closeWindow: "Jist'antaña"
  },
  keybinds: {
    title: 'Teclado atajonaka',
    search: 'Atajonaka thaqha…',
    rebind: "Mayampi wakicht'a",
    reset: "Default kutt'ay",
    resetAll: "Taqi kutt'ay",
    pressKey: 'Mä tecla llükï…',
    set: "Wakicht'aña",
    categories: {
      composer: 'Qillqiri',
      profiles: 'Perfilanaka',
      session: 'Sesión',
      navigation: 'Navegación',
      view: 'Uñjaña'
    },
    actions: {
      'keybinds.openPanel': "Teclado jikxatawinaka jist'araña",
      'nav.commandPalette': "Kamachinaka paleta jist'araña",
      'nav.commandCenter': "Kamachi chawpi jist'araña",
      'nav.settings': "Wakichawinaka jist'araña",
      'nav.profiles': "Perfilanaka jist'araña",
      'nav.skills': "Yatxatawinaka jist'araña",
      'nav.messaging': "Mensajenaka jist'araña",
      'nav.artifacts': "Luratanaka jist'araña",
      'nav.cron': "Wakicht'ata irnaqawinaka jist'araña",
      'nav.agents': "Agentenaka jist'araña",
      'session.new': 'Machaq sesión',
      'session.newTab': 'Machaq sesión tab',
      'session.newWindow': 'Machaq ventana',
      'session.next': 'Jutiri sesión',
      'session.prev': 'Nayra sesión',
      'session.slot.1': "Jichha sesión 1 ukar mayjt'ayaña",
      'session.slot.2': "Jichha sesión 2 ukar mayjt'ayaña",
      'session.slot.3': "Jichha sesión 3 ukar mayjt'ayaña",
      'session.slot.4': "Jichha sesión 4 ukar mayjt'ayaña",
      'session.slot.5': "Jichha sesión 5 ukar mayjt'ayaña",
      'session.slot.6': "Jichha sesión 6 ukar mayjt'ayaña",
      'session.slot.7': "Jichha sesión 7 ukar mayjt'ayaña",
      'session.slot.8': "Jichha sesión 8 ukar mayjt'ayaña",
      'session.slot.9': "Jichha sesión 9 ukar mayjt'ayaña",
      'session.focusSearch': 'Sesionanaka thaqhaña',
      'session.togglePin': 'Jichha sesión pinyaña / unpinyaña',
      'workspace.newWorktree': 'Machaq worktree',
      'composer.focus': 'Composer ukar enfoqaña',
      'composer.modelPicker': 'Modelo ajlliñ qhawaña',
      'composer.voice': 'Aru parlapawi qalltaña / tukuyaña',
      'view.toggleSidebar': "Sesionanaka sidebar mayjt'ayaña",
      'view.toggleRightSidebar': "Archivo navegador mayjt'ayaña",
      'view.toggleReview': "Review panel mayjt'ayaña",
      'view.showFiles': "Archivo navegador uñt'ayaña",
      'view.showTerminal': 'Terminal jaltayaña',
      'view.newTerminal': 'Machaqa terminal',
      'view.nextTerminal': 'Jutiri terminal',
      'view.prevTerminal': 'Nayra terminal',
      'view.closeTerminal': "Terminal wisq'araña",
      'view.terminalSelection': 'Terminal ajllita compositoraru apayaña',
      'view.closeTab': "Tab wisq'araña",
      'view.reopenTab': "Wisq'ata tab wastat jist'araña",
      'view.flipPanes': 'Sidebar ladonaka turkaña',
      'appearance.toggleMode': "Qhana / ch'amaka jaltayaña",
      'profile.default': 'Default profilearu jaltayaña',
      'profile.switch.1': 'Profile 1aru jaltayaña',
      'profile.switch.2': 'Profile 2aru jaltayaña',
      'profile.switch.3': 'Profile 3aru jaltayaña',
      'profile.switch.4': 'Profile 4aru jaltayaña',
      'profile.switch.5': 'Profile 5aru jaltayaña',
      'profile.switch.6': 'Profile 6aru jaltayaña',
      'profile.switch.7': 'Profile 7aru jaltayaña',
      'profile.switch.8': 'Profile 8aru jaltayaña',
      'profile.switch.9': 'Profile 9aru jaltayaña',
      'profile.switch.10': "Perfil 10 ukar mayjt'aña",
      'profile.switch.11': "Perfil 11 ukar mayjt'aña",
      'profile.switch.12': "Perfil 12 ukar mayjt'aña",
      'profile.switch.13': "Perfil 13 ukar mayjt'aña",
      'profile.switch.14': "Perfil 14 ukar mayjt'aña",
      'profile.switch.15': "Perfil 15 ukar mayjt'aña",
      'profile.switch.16': "Perfil 16 ukar mayjt'aña",
      'profile.switch.17': "Perfil 17 ukar mayjt'aña",
      'profile.switch.18': "Perfil 18 ukar mayjt'aña",
      'profile.next': 'Qhipa perfil',
      'profile.prev': 'Nayra perfil',
      'profile.toggleAll': "Taqi perfil uñjaw mayjt'aña",
      'profile.create': 'Perfil luraña',
      'composer.send': 'Mensaje apayaña',
      'composer.newline': 'Machaq línea uchaña',
      'composer.steer': 'Apnaqat turno uywaña',
      'composer.queue': 'Mensaje suyupar uchaña',
      'composer.sendQueued': 'Qhipa suyut turno apayaña',
      'composer.mention': "Archivos, carpetas, URLs uñt'ayaña",
      'composer.slash': 'Slash kamachi paleta',
      'composer.help': "Jank'aki yanapa",
      'composer.history': 'Popover / historia muyuyaña',
      'composer.cancel': "Popover jist'anta · apnaqawi chhaqtayaña"
    },
    subtitle: open => `Click shortcut para rebind · ${open} reopens this panel.`,
    conflictWith: label => `Bound muna “${label}”`
  },
  language: {
    label: 'Aru',
    description: 'Escritorio uñstawi aru ajlliña.',
    saving: 'Aru imaqaña…',
    saveError: "Aru mayjt'awi jani phuqhata",
    switchTo: "Aru mayjt'ayaña",
    searchPlaceholder: 'Arunaka thaqhaña…',
    noResults: 'Jani arunaka jikxatanti'
  },
  settings: {
    closeSettings: "Wakichawinaka jist'antaña",
    exportConfig: 'Wakichawi apsuña',
    importConfig: 'Wakichawi apayaña',
    resetToDefaults: 'Default ukaru kutiyäña',
    resetConfirm: 'Taqi wakichawinaka OpenAmer default ukaru kutiyäña?',
    exportFailed: 'Apsuña jani phuqhata',
    resetFailed: 'Kutiyäña jani phuqhata',
    nav: {
      providers: 'Churirinaka',
      providerAccounts: 'Kuentanaka',
      providerApiKeys: 'API llawinaka',
      providerCustomEndpoints: 'Yaqha endpoints',
      gateway: 'Punku',
      apiKeys: 'Yanapirinaka & llaves',
      keybinds: 'Teclado jikxatawinaka',
      keysTools: 'Yanapirinaka',
      keysSettings: 'Wakichawi',
      archivedChats: 'Imata parlayinaka',
      about: 'Yatxataña',
      billing: 'Qullqi churaña',
      notifications: 'Yatiyawinaka',
      plugins: "Yanapt'irinaka",
      mcp: 'MCP',
      groups: {
        chat: 'Aruskipawi & jaysawinaka',
        connect: 'Mantaña & llaves',
        behavior: 'Kawsawi',
        surface: 'Uñtawi',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Uñjaña',
        language: 'Aru',
        pet: 'Yanapa',
        theme: 'Uñna'
      },
      modelViews: {
        main: 'Nayriri modelo',
        fallback: 'Qhipa modelonaka',
        auxiliary: 'Yanapa modelonaka',
        subagents: "Juk'a agentenaka",
        moa: 'Agentenakana tantachawipa'
      }
    },
    plugins: {
      title: "Escritorio yanapt'irinaka",
      blurb:
        "UI extensión-naka aka app-manqhi apnaqata, build ukampi katt'ata, jan ukax desktop-plugins carpeta-manqhi uchata (OpenAmer qillqatanakapampi). Desactivar ukax mä plugin ukxa live apaqi, restart ukhamarak qhiparaqi.",
      openFolder: "Yanapt'iri carpeta jist'araña",
      rescan: 'Kutin uñakipaña',
      reveal: "Archivo apnaqirin uñacht'ayaña",
      enable: "Ch'amanchaña",
      disable: "Jan ch'amanchaña",
      failed: "Jan phuqt'i",
      empty: 'Janiw escritorio plugins instalasqkataynati.',
      kinds: {
        bundled: 'khuskhata',
        disk: 'disco ukan',
        runtime: 'apnaqaña pacha'
      },
      count: n => `${n} instalado`,
      manage: "Agent plugin-naka uñt'ayaña"
    },
    notifications: {
      title: 'Yatiyawinaka',
      intro:
        'Escritorio yatiyawinaka, app ukan toasts ukhamaraki. Akanakax dispositivo ukanwa — sapa computadorax jupan uñstawinakapa apani.',
      enableAll: "Yatiyawinaka ch'amancha",
      enableAllDesc: "Taqi qhantawi. Aka apagayañax taqi yatiyawinaka aynachankir ch'itiyata.",
      focusedHint: 'Tukuyawi yatiyawinakax OpenAmer qhipa ukan jikxatasiñkana ukakiw apnaqasi.',
      kinds: {
        approval: {
          label: 'Iyniñ wakisi',
          description: "Mä kamachix iyniñ jan ukax janiyiñtak suyt'askam."
        },
        input: {
          label: "Yanapt'awi wakisi",
          description: "OpenAmerax jiskt'asi jan ukax contraseña jan ukax asirita muni."
        },
        turnDone: {
          label: "Jaysawi wakicht'ata",
          description: 'Mä turnox tukuyataynawa OpenAmer qhipa ukan jikxatasiñkana.'
        },
        turnError: {
          label: 'Turno pantjasita',
          description: 'Mä turnox pantjasawiwan tukuyataynawa.'
        },
        backgroundDone: {
          label: 'Qhipa lurawi tukuyata',
          description: 'Qhiparuw apnaqat terminal kamachix tukuyataynawa.'
        },
        credits: {
          label: 'Crédito yatiyawinaka',
          description: "Crédito apnaqaña sayt'ata jan ukax kutt'ayata."
        }
      },
      test: "Yant'awi yatiyäwi apayaña",
      testTitle: 'OpenAmer',
      testBody: "Yatiyäwinakax llamk'chaskiwa.",
      testSent:
        "Yant'awi apayatawa. Jani kuna uñstki ukhax, OS yatiyäwi permisunakamax ukhamaraki Focus/Do Not Disturb qhawam.",
      testUnsupported: 'Aka sistemaqax janiw native yatiyäwinaka apnaqkiti.',
      completionSoundTitle: 'Tukusäwi sonido',
      completionSoundDesc: 'Agente turno tukuykixa ukhax wankïxi. Mä preset ajllim ukat aka chiqan uñakipam.',
      completionSoundPreview: 'Uñakipaña'
    },
    sections: {
      model: 'Modelo',
      chat: 'Parliña',
      appearance: 'Uñnaqa',
      workspace: "Llamk'awi chiqa",
      safety: "Jark'aqawi",
      memory: 'Amtawi & Contexto',
      voice: 'Aru',
      advanced: "Juk'ampi"
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop tuqita',
      config: 'Ajustes thaqhaña...',
      gateway: 'Gateway conexión...',
      keys: 'API llawinaka thaqhaña...',
      mcp: 'MCP servidoranaka thaqhaña...',
      sessions: 'Waqaychata sesionanaka thaqhaña...'
    },
    modeOptions: {
      light: {
        label: 'Qhana',
        description: 'Qhana escritorio uñnanaka'
      },
      dark: {
        label: "Ch'amaka",
        description: 'Jan qhana irnaqaña chiqa'
      },
      system: {
        label: 'Sistema',
        description: 'OS uñnaqa arkuña'
      }
    },
    appearance: {
      title: 'Uñnaqa',
      intro:
        'Akanakaxa desktop ukakpacha uñjaña munawinanakawa. Modoxa qhananchawi apnaqi; temaxa accent palette ukhamaraki chat surface estilo apnaqi.',
      colorMode: 'Sami Modo',
      colorModeDesc: "Mä fijo modo ajlliña jan ukax OpenAmer sistema wakicht'äwi arkuñapacha.",
      toolViewTitle: 'Herramienta Jawsaña Uñjaña',
      toolViewDesc: 'Productox raw herramienta payloads imanti; Técnicoxa full input/output uñjayi.',
      uiScaleTitle: 'UI Escala',
      translucencyTitle: 'Ventana Translucidez',
      translucencyDesc: 'Taqi ventanampi escritorio uñjaña. macOS ukhamaraki Windows ukakpacha.',
      backdropTitle: 'Chat Qhipa Uñna',
      backdropDesc: 'Conversación qhipana jan qhana estatua imagen.',
      embedsTitle: "Inline uñt'ayawinaka",
      embedsDesc:
        "Suma uñt'ayawinaka yaqha sitios (YouTube, X, …) jutiriwa. Jiskt'a mä placeholder uñt'ayi sapa mayni jaystañkam; Wiñay kikpacha apnaqi; Jani q'ara enlaces uñt'ayi.",
      embedsAsk: "Jiskt'a",
      embedsAlways: 'Wiñay',
      embedsOff: 'Jani',
      product: 'Lurata',
      productDesc: "Jaqinakar uñt'ayiri herramienta aktivinakax juk'ampi resumenanakampi.",
      technical: 'Técnico',
      technicalDesc: "Herramienta args/resultados q'ara ukat jisk'a detalies uñt'ayäña.",
      themeTitle: 'Tema',
      themeDesc: 'Desktop paleta-anakaki. Ajllita modo patan apnaqasi.',
      installTitle: 'VS Code-n instalaña',
      installDesc:
        'Marketplace extensión id apastaña (e.g. dracula-theme.theme-dracula) ukax color tema desktop paleta-r turkayañataki.',
      installButton: 'Instalaña',
      installing: 'Instalasa…',
      installError: 'Uk tema janiw instalasiñjamäkiti.',
      removeTheme: 'Tema apaqaña',
      importedBadge: 'Apthapit',
      pet: {
        title: 'Uywa',
        intro:
          "Apnaqam mä petdex mascota kawsachiri, app patan jalsuri, OpenAmer lurakanakaru kutt'ayiri — uñstayirinak luraspa jach'añchaña, waliskaspa kusisiña, pantjaspa phutisiña.",
        restartHint:
          "Pets ukax mä jank'aki wasitat qalltaña munjani — aka wakichäwi yapxatäna ukaw app apnaqasïna qalltatäna. OpenAmer apnaqaña jawsaña, wasitat jist'araña, ukat aka chiqaru kutt'am.",
        on: 'Qhantati',
        off: 'Qhantatä',
        scaleTitle: "Jach'apa",
        scaleDesc: "Jalsuri mascot jach'apa mayjt'ayam. Taqichan jank'aki apnaqasi.",
        roamTitle: 'Muyuña',
        roamDesc: 'Uywa samarañkana kikpana ventanan muyunïta.',
        chooseTitle: 'Mä uywa ajllim',
        chooseDesc: 'Mä ajllispa, uka uñstayi (necesario kaspa) ukat apnaqasi.',
        searchPlaceholder: 'Uywanak thaqham…',
        unreachable: "Petdex galería ukaru jani purikti. Conexión uñakipam, aka paninaru wasitat jist'aram.",
        installedTag: 'uñstayata',
        generatedTag: 'wakichata',
        deleteBody: 'Aka uywa wiñayata apaqani — janiw wasitat uñstayañjamäkiti.',
        deleteConfirm: 'Apaqam',
        renameTitle: "Uywa sut mayjt'ayaña",
        renamePlaceholder: 'Uywamar sut churäm',
        renameSave: 'Imaña',
        noneAvailable: 'Jichhax janiw qhantayañ uywanak utjkiti.',
        turnOnFailed: "Uywar janx q'amanchaykiti.",
        turnOffFailed: 'Uywar janx apagaykiti.',
        noMatch: query => `Mascotas qhipa "${query}" qhawana.`,
        countCapped: (cap, total) => `Showing ${cap} of ${total} — type para narrow it down.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Boray ${name}`,
        deleteTitle: name => `Boray ${name}?`,
        rename: name => `Renombrar ${name}`,
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `Adoptar ${slug} qhipa`,
        uninstallFailed: slug => `Desinstalar ${slug} qhipa`,
        renameFailed: slug => `Renombrar ${slug} qhipa`,
        exportFailed: slug => `Exportar ${slug} qhipa`
      },
      uiScaleDesc: (percent: number) =>
        `Scales text and controls muna whole app. Cmd/Ctrl with +, - and 0 works muna. Current: ${percent}%.`,
      embedsReset: (count: number) => `Restablecer ${count} permitido ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Saved muna ${profile} profile — each profile keeps its own theme.`,
      installPlaceholder: 'publicador.extensión',
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: "Neon q'illu yana patxana — matris tukusiwi",
        ember: "Q'uñi puka bronce — jawsa saminaka",
        midnight: "Juk'u larama-wilaqni thaya saminakampi",
        mono: "Q'uma qhanq'a sami — jisk'a ukhamarak amuyt'ata",
        openamer: "Q'ispillu saminaka OpenAmer larama saminakampi",
        'openamer-2026': "K'ullu k'umara, ch'iqi q'illu ak'ana, pill compositor — 2026 kama",
        slate: "Q'illu asna k'umara — developer kama",
        'openamer-2027': 'Lapicisa de papiro apilado, obsidian xul, un signalu azul — el estandar 2027'
      },
      themeSearchPlaceholder: "Kamaxk'ay themes yachak'ut VS Code Marketplace…",
      themeMarketplaceTag: 'VS Code Marketplace mamtani'
    },
    about: {
      versionUnavailable: 'Versión jan utjkiti',
      updates: 'Machaqachäwinaka',
      checkNow: 'Jichhax uñakipam',
      checking: 'Uñakipaski…',
      seeWhatsNew: 'Machaqa kuna utjki uñam',
      updateNow: 'Jichhax machaqachäm',
      releaseNotes: 'Machaqa versión yatiyäwinaka',
      onLatest: 'Jichhax qhipa versiónankiwa.',
      installing: 'Mä machaqachäwi jichhax instalaskhi.',
      cantUpdate: 'Aka versiónax app mankhanki janw machaqachäsi.',
      cantReach: 'Janw machaqachäwi servidoraru puriykapti.',
      tapCheck: "«Jichhax uñakipam» ñut'um, machaqachäwinak uñakipañataki.",
      justNowSuffix: '· jichhaki',
      automaticUpdates: 'Automatik machaqachäwinaka',
      automaticUpdatesDesc:
        "OpenAmerax qhipa tuqin automatikt machaqachäwinak uñakipi, mä machaqachäwi wakicht'atäki ukhax yatiyämtam.",
      never: "jamp'ati",
      justNow: 'jichhaki',
      heading: 'OpenAmer qhathu',
      version: value => `Versión ${value}`,
      updateReady: count => `New update ready (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `hace ${count} min`,
      hoursAgo: count => `hace ${count} horas`,
      daysAgo: count => `hace ${count} días`
    },
    config: {
      none: 'Jani kuna',
      noneParen: '(jani kuna)',
      builtinOnly: 'Utpachata ukhamaki',
      notSet: 'Jani wakiyata',
      commaSeparated: "koma t'aqata ukanaka",
      loading: 'OpenAmer wakichäwi apayaski...',
      emptyTitle: 'Jani kuna wakichañataki',
      emptyDesc: 'Aka chiqanx janiwa wakichañ wakichäwi utjkiti.',
      failedLoad: 'Wakichäwinaka apayaña pantjata',
      autosaveFailed: 'Kikpach imaña pantjata',
      imported: 'Wakichäwi apayata',
      invalidJson: 'JSON wakichäwi jan wakiki',
      keepAwakeTitle: 'Computadora jan ikirüña',
      keepAwakeDesc:
        "Aka máquinax jan ikirüñapataki, ukhamata jaya pacha jan ukax aruma irnaqawinakax sarantañapataki. Uñstawix juk'ampi q'illuyasispa."
    },
    credentials: {
      pasteKey: 'Llave llawaña',
      optional: 'Munaspa',
      enterValueFirst: 'Mä chani qillqam nayraqata.',
      couldNotSave: 'Janiw credencial imañakti.',
      remove: 'Apsuña',
      getKey: 'Mä llave katuqaña',
      saving: 'Imaña',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: 'Iñtawiri luräwinaka',
      manageInKeys: 'API Llaves ukan apnaqaña',
      docs: 'Dokumentunaka',
      hideValue: 'Chani imaña',
      revealValue: 'Chani uñjaña',
      replace: "Mayjt'ayaña",
      set: 'Wakichaña',
      clear: 'Pichsuña',
      actionsFor: label => `Actions muna ${label}`
    },
    gateway: {
      loading: 'Gateway wakichawinaka apkataña...',
      unavailableTitle: 'Gateway wakichawinaka jan utjkiti',
      unavailableDesc: 'Desktop IPC chakaqa gateway wakichawinaka jan qhanañchiti.',
      title: 'Gateway jikxatawi',
      envOverride: "env mayjt'ayaña",
      intro:
        "OpenAmer Desktop kikpachaw local gateway apnaqi. Yaqha maquinana jan ukax atiyiri proxy qhipana apnaqaskiri OpenAmer backend apnaqañataki jayp'u gateway apnaqam. Aqha mä perfil ajllim, ukaruw mä jayp'u host churäta.",
      appliesTo: 'Ukaruw apni',
      allProfiles: 'Taqi perfilnaka',
      defaultConnection: "Taqi perfilataki kikpacha jikxatawi, jan mayjt'ayawinikixa.",
      envOverrideTitle: "Aka desktop sesionaruw pacha mayjt'ayirinakaw kamachixa.",
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL ukat OPENAMER_DESKTOP_REMOTE_TOKEN apaqam; aqha imata wakichaw apnaqañataki.',
      modeTitle: 'Jikxatasiña modo',
      localTitle: 'Local jikxatäwi',
      localDesc:
        "Qalltam mä privado OpenAmer backend localhost ukan. Aka default ukawa, jan internet ukampi llamk'ani.",
      inheritTitle: 'Default jikxatäwi apnaqam',
      inheritDesc: "Aka perfil ch'alltawipa apaqam, default jikxatasiña apnaqam.",
      remoteTitle: 'Karu jikxatäwi',
      remoteDesc: 'Aka desktop shell karu OpenAmer backend ukar jikxattam.',
      remoteAuthHint:
        'Hosted gateways OAuth utawi usuario sutimpi contraseñampi apnaqapxi; self-hosted ukax mä session token apnaqaspa.',
      cloudDesc: "OpenAmer Cloud ukar mä kuti mantam, cuenta ukana agentes ukakpacha ajllim — jan URL ch'uqtañamäti.",
      cloudSignIn: 'OpenAmer Cloud ukar mantam',
      cloudSignedIn: 'OpenAmer Cloud ukar mantata',
      cloudNeedsSignIn: 'OpenAmer Cloud ukar mantam, cuenta ukana agentes ukanak jikxatañataki.',
      cloudSignedInDesc: 'Mantatawa. Aka qhipana mä agente ajllim; sesión ukax kikpachaw machaqantaskani.',
      cloudAgentsTitle: 'Jumana agentes',
      cloudOrgPickerTitle: 'Mä organización ajllim',
      cloudOrgSelect: 'Ajlliña',
      cloudOrgChange: 'Org turkakaña',
      cloudLoadingAgents: 'Jumana agentes apkattaski…',
      signOut: 'Mistuña',
      authTitle: 'Autentikasyun',
      authSignedInPassword:
        "Kay gatewayax mä usuario sutimpi mä contraseñampi apnaqasi. Qillqantatätawa; sesiónax automatiko k'achachasi.",
      authSignedInOauth: "Kay gatewayax OAuth apnaqi. Qillqantatätawa; sesiónax automatiko k'achachasi.",
      authNeedsPassword:
        'Kay gatewayax mä usuario sutimpi mä contraseñampi apnaqasi. Kay desktop app autorizasiñataki qillqantam.',
      tokenTitle: 'Sesión token',
      tokenDesc:
        "Dashboard sesión token REST ukhamaraki WebSocket ukar mantañataki apnaqiri. Imata token qhipayañataki ch'usaq säñam.",
      savedToken: 'imata',
      pasteSessionToken: 'Sesión token apthapim',
      testRemote: 'Jaya pruebaña',
      saveForRestart: 'Qhipa qhantawitaki imaña',
      saveAndReconnect: 'Imaña ukhamaraki wasitat jiksuña',
      diagnostics: 'Diagnostiko',
      diagnosticsDesc: "desktop.log uñt'ayam archivo apnaqirimankam — gateway qhantawi jan phuqhatax wakisi.",
      openLogs: "Logs jist'antam",
      incompleteTitle: 'Jaya gateway jan phuqhata',
      incompleteSignIn: "Jaya URL yant'am ukhamaraki jaya ukar sarayañataki qillqantam.",
      incompleteToken: "Jaya URL ukhamaraki sesión token yant'am jaya ukar sarayañataki.",
      incompleteSignInTest: "Jaya URL yant'am ukhamaraki pruebañataki qillqantam.",
      incompleteTokenTest: "Jaya URL ukhamaraki sesión token yant'am pruebañataki.",
      enterUrlFirst: 'Nayraqata mä URL remoto qillqam.',
      restartingTitle: 'Gateway uñtawix wasitat qalltasi',
      savedTitle: "Gateway wakicht'awinakax imatawa",
      restartingMessage: "OpenAmer Desktop imata wakicht'awinakampi wasitat uñtawini — shell jist'atakiwa.",
      savedMessage: 'Qhipa wasitat qalltawiñataki imatawa.',
      reachableTitle: 'Gateway remoto jikxatasiñawa',
      signedOutTitle: 'Mistuwaytawa',
      signedOutMessage: "Gateway remoto sesióna q'umacht'atawa.",
      failedLoad: "Gateway wakicht'awinakax jani apaskiti",
      signInFailed: 'Mantawi jan phuqhaskiti',
      signOutFailed: 'Mistuwi jan phuqhaskiti',
      testFailed: 'Gateway remoto prueba jan phuqhaskiti',
      applyFailed: "Gateway wakicht'awinaka jani apnaqaskiti",
      saveFailed: "Gateway wakicht'awinaka jani imaskiti",
      sshTitle: 'SSH tuqit uñtawim',
      sshDesc:
        'OpenAmer SSH tuqit remoto patxan qalltasi, aka appar túnel ukampi puri — jani kuna qalltiri, jani kuna uñstiri wakisi. Hostaru llave-mpi SSH mantawi wakisiwa.',
      sshTrustHint: "Nayriri uñstiri host llave ukax iyawsaña ukat p'itatawa; qhipa mayjt'awinakax jani pasarqkiti.",
      sshHostDesc: 'user@host, jan ukax ~/.ssh/config ukata Host alias.',
      sshHostPick: 'Mä host ajllim…',
      sshHostPickDesc: '~/.ssh/config ukhat mä Host alias, jan ukax Custom ukampi qillqaña.',
      sshHostCustom: 'Custom (amparampi qillqaña)…',
      sshUserTitle: 'Apnaqiri',
      sshUserDesc: "Ch'usa = ~/.ssh/config jan ukax jichha apnaqirima.",
      sshUserPlaceholder: '~/.ssh/config ukhat',
      sshPortDesc: "Ch'usa = 22 jan ukax ~/.ssh/config port.",
      sshKeyTitle: 'Identidad arkhivo',
      sshKeyDesc: "Privado llawi thakhi. Ch'usa = ssh-agent jan ukax ~/.ssh/config.",
      sshOpenAmerPathTitle: 'OpenAmer thakhi (opcional)',
      sshOpenAmerPathDesc: "Remoto openamer binario ukana phuqha thakhipa. Ch'usa = auto-detect.",
      sshTestConnection: 'SSH uñakipaña',
      sshConnect: 'Mayachtaña',
      sshButtonsHint: 'Imaña ukax qhipa qalltawin apnaqasi. Mayachtaña ukax jichhaki wasitat mayachti.',
      sshIncompleteHost: 'Jan mayachtañkama, SSH host qillqam.',
      sshErrUnreachable: 'SSH ukampi jan uka host ukar purikti. Host, port, ukhamarak redima uñakipam.',
      sshErrAuth:
        'SSH autentikasyun jan phuqhkti. Llawima ssh-agent (ssh-add) ukaru apanim, jan ukax ~/.ssh/config ukan IdentityFile churañam — OpenAmer ukax ssh jan interactivo ukham apnaqi.',
      sshErrHostKey:
        "Host llawi ukax qhipa mayachtawitpachax CAMBIARATA. Uka ukham suyt'atawa uk uñakipam, ukhatx ssh-keygen -R <host> apnaqam, ukhat wasitat mayachtañam.",
      sshErrNotInstalled:
        'OpenAmer janiw karu hostina instalatäkiti. Ukana instalayam (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) jan ukax OpenAmer thakh churañam.',
      sshErrPlatform:
        "Karu platforma janiw yanapt'atäkiti. OpenAmer Desktop SSH modeqa Linux, macOS, ukhamaraki Windows karu hostanakwa yanapt'i.",
      sshErrTimeout: 'SSH jikxatasiña pacha tukuwayi. Hostax janiw jikxatasiñjamäkiti jan ukax ikisiskasinï.',
      sshErrUpdateRequired: "OpenAmer karu hostina machaqt'ayam, Desktop SSH ukampi jikxatasiñat nayraqata.",
      sshErrUnknown: 'SSH jikxatasiñax janiw phuqhkatänti.',
      cloudNoAgents: {
        before: 'Wixanaka kuntaka mana mayi agente-kuna ti qhawayta. Mayi pi',
        linkText: '`OpenAmer` portal-pa',
        after: ', chaymanta kutiyita.'
      },
      cloudRefresh: 'Kutiyita',
      cloudConnect: 'Wichaqi',
      cloudConnecting: 'Wichaqi…',
      cloudDiscoverFailed: '`OpenAmer Cloud` agente-kunaka mana qhantayati',
      cloudConnectFailed: 'Kay agente-ta wichaychi mana',
      cloudSignInFailed: '`OpenAmer Cloud` -ta yayita mana sutinchi',
      cloudSignedOutTitle: '`OpenAmer Cloud` -manta llallaychi',
      cloudSignedOutMessage: '`OpenAmer Cloud` sesiy-n mana llallaychi.',
      cloudConnectedTitle: 'Wichay',
      cloudConnectedPill: 'Wichay',
      cloudAgentProvisioning: 'Qamañ qhantachkan…',
      remoteUrlTitle: 'URL awaya',
      remoteUrlDesc: "K'umara URL kay awaya dashboard backend-pa. Ruta prefij-kunapas sapanchi, chunk' `/openamer`.",
      probing: 'Kay gateway imayna yayichanki…',
      probeError: 'Kay gateway-ta manaraq kullawaychi. URL-ta qhaway — chay gateway mayi chinkapti qhawayachkan.',
      signedIn: 'Yayita',
      signIn: 'Yayita',
      cloudTitle: 'OpenAmer qillu',
      cloudSignInTitle: 'OpenAmer qillu',
      sshHostTitle: 'juma uta',
      sshHostPickTitle: 'juma uta',
      sshPortTitle: "ch'aki",
      sshOpenAmerPathPlaceholder: 'jikichiri yatiñ',
      profileConnection: profile =>
        `Connection used only when “${profile}” active profile. Choose Use default gateway para remove override.`,
      cloudOrgRole: role => `Ch'amaña: ${role}`,
      cloudConnectedTo: name => `Connected muna ${name}.`,
      cloudStatusLabel: status => `Katu: ${status}`,
      signInWith: provider => `Sign in muna ${provider}`,
      authNeedsOauth: provider => `This gateway uses OAuth. Sign in muna ${provider} para authorize this desktop app.`,
      existingToken: value => `Jiwasa token ${value}`,
      connectedTo: (baseUrl, version) => `Connected muna ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Yapxata: ${host} (${platform}) — OpenAmer qhawana`
    },
    keys: {
      loading: 'API keys ukhamaraki credenciales apkaski...',
      failedLoad: 'API keys apkañax janiw phuqhkatänti.',
      empty: "Aka categoríanxa janiw kuna wakicht'atäkiti."
    },
    mcp: {
      loading: 'MCP servidores apkaski...',
      failedLoad: 'MCP configuración apkañax janiw phuqhkatänti.',
      nameRequiredTitle: 'Sutix munañatakiwa.',
      nameRequiredMessage: 'Aka MCP serverarux mä config key churañam.',
      objectRequired: 'Server config ukax mä JSON objeto ukhamäkispawa.',
      invalidJson: 'MCP JSON janiw wakiskiti.',
      saveFailed: 'Imaña janiw phuqhkatänti.',
      removeFailed: 'Apayiña janiw phuqhkatänti.',
      gatewayUnavailableTitle: 'Gateway janiw jikxatasiñjamäkiti.',
      gatewayUnavailableMessage: 'MCP wasitat apkañat nayraqata, gateway ukampi wasitat jikxatasiñam.',
      reloadedTitle: 'MCP tools wasitat apkattäna.',
      reloadedMessage: 'Machaq tool schemas machaq turnonakana apnaqasini.',
      reloadFailed: 'MCP mayamp apthapiña jan phuqhata',
      savedTitle: 'MCP servidor imata',
      newServer: 'Machaq servidor',
      reload: 'MCP mayamp apthapi',
      reloading: 'Mayamp apthapisk...',
      emptyTitle: 'Jan MCP servidoranaka',
      emptyDesc: 'MCP yanapinaka uñstayañataki stdio jan ukax HTTP servidor yapxata.',
      disabled: 'Jan apnaqata',
      editServer: 'Servidor askichaña',
      name: 'Suti',
      serverJson: 'Servidor JSON',
      remove: 'Apsuña',
      saveServer: 'Servidor imaña',
      test: "Uñt'awi yant'aña",
      testing: "Yant'ask...",
      testFailed: "Uñt'awi jan phuqhata",
      tabServers: 'Servidoranaka',
      tabCatalog: 'Uñakipawi',
      catalogLoading: 'MCP uñakipawi apthapisk...',
      catalogLoadFailed: 'MCP uñakipawi jan apthapita',
      catalogEmpty: 'Jan catalog qillqatanaka utjkiti.',
      catalogInstalled: 'Instalata',
      catalogEnabled: 'Apnaqatäña',
      catalogNeedsInstall: 'Lurasiña muni',
      catalogInstall: 'Instalaña',
      catalogInstalling: 'Instalaskana...',
      catalogEnvRequired: 'Instalañataki munat qillqatanaka phuqhaña.',
      statusConnecting: 'Jikxatasiskana…',
      statusNeedsAuth: "Uñt'ayasiña muni",
      statusError: 'Pantja',
      statusOff: 'Janï',
      allServers: 'Taqi servidoranaka',
      authenticatedTitle: "Uñt'ayasita",
      waitingForBrowser: 'Navegador suyasiski…',
      authenticate: "Uñt'ayasim",
      unsavedConnect: 'Jan waqaychata — mcp.json waqaycham jikxatäñataki.',
      noOutput: 'Jan kunas mistkiti.',
      savedMessage: name => `${name} ch'amapxana MCP reload-ipxana.`,
      testOk: count => `Ch'amapxana — ${count} tool${count === 1 ? '' : 's'} qhawana`,
      enableServer: name => `Ch'amayta ${name}`,
      disableServer: name => `Qhipayta ${name}`,
      serverEnabled: name => `${name} ch'amapxana — uñt'ayañapa ch'amaki.`,
      serverDisabled: name => `${name} qhipapxana — uñt'ayañapa ch'amaki.`,
      toggleFailed: name => `Manq'aña toggle ${name}`,
      catalogInstallStarted: name => `Installing ${name}... applies muna new sessions when done.`,
      catalogInstallFailed: name => `Manq'aña munaña ${name}`,
      catalogEnvPrompt: name => `${name} credenciales mañatakixa`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ch'amapxana`,
      authenticatedMessage: (server, count) => `${server}: ${count} yllk'akuna`,
      enableTool: tool => `Ch'amayta ${tool}`,
      disableTool: tool => `Qhipayta ${tool}`
    },
    model: {
      loading: 'Modelo configuración apaski...',
      appliesDesc: "Machaq sesionanakaruw apnaqi. Composer ukan modelo ajllirampi apnaqat chat mayjt'ayam.",
      provider: 'Churiri',
      model: 'Modelo',
      applying: 'Apnaqaskasin...',
      defaultsLabel: 'Kunanchayirinaka',
      reasoning: "Amuyt'awi",
      reasoningOff: 'Jani',
      defaultsFailed: 'Modelo kunanchayirinaka imañax jan phuqhaskti',
      auxiliaryTitle: 'Yanapa modelonaka',
      resetAllToMain: 'Taqi kunanakax wali modeloruw kutiyña',
      auxiliaryDesc: 'Yanapa tareas wali modelon apnaqasiwa default. Kuna tareas ukax mayja modelo churañama.',
      setToMain: 'Wali modeloruk churaña',
      change: "Mayjt'ayaña",
      autoUseMain: 'auto · wali modelo apnaqaña',
      providerDefault: '(proveedor kunanchawi)',
      fallbackAdd: 'Kutiri yapxataña',
      fallbackEmpty: 'Janiw kutiri modelonakax utjkiti — kunanchayiri modelo apnaqasiwa jan phuqhkama.',
      notInCatalog: 'Janiw aka proveedor modelo listan utjkiti — jawsañax backuparuw kutiwa.',
      tasks: {
        vision: {
          label: 'Uñjawi',
          hint: 'Uñjata uñakipaña'
        },
        web_extract: {
          label: 'Web apsuña',
          hint: "Uñstawi juk'aptaña"
        },
        compression: {
          label: "Ch'iqhiña",
          hint: "Contexto ch'iqhiña"
        },
        skills_hub: {
          label: 'Yatwinaka taypi',
          hint: 'Yatwi thaqhaña'
        },
        approval: {
          label: 'Jaysaña',
          hint: "Amuyt'iri auto jaysaña"
        },
        mcp: {
          hint: 'MCP luraña thakhi',
          label: 'MCP'
        },
        title_generation: {
          label: 'Suti apsuña',
          hint: 'Sesión sutinaka'
        },
        curator: {
          label: 'Uñjiri',
          hint: 'Yatwi apnaqaña uñakipaña'
        }
      },
      moaDesc:
        "Sutinakuy presets sutinakuy, Mixture of Agents provider ukhuri models sutinakuy. Yuq'ichiq sutinakuy, ukhuri ut'ulli — ut'ullinchiy tool loop imak'ana ut'ulli, run ch'ijini ch'ijini k'umara provider sutinakuy.",
      staleAux: (count, names, provider) =>
        `${count} yanapt'iri lurawi${count === 1 ? '' : 's'} (${names}) jichhakama ${provider} ukan apnaqasiñapawa, janiwa juman nayriri modelomäkitï.`,
      otherProviders: "k'awin providers",
      setDefault: 'Default sutinakuy',
      addPreset: "Preset yachak'ut",
      addReference: "Reference model yachak'ut",
      aggregator: "Yuq'ichiq"
    },
    providers: {
      connectAccount: "Cuenta t'inkhaña",
      haveApiKey: '¿API key utjaskakismati?',
      intro:
        'Suscripción ukampi mantxaña — jan API key copiyañakiti. OpenAmerax jumataki navegador mantxaña luraspa, akana app ukana.',
      connected: "T'inkhata",
      collapse: "Ch'uqtaña",
      connectAnother: "Yaqha proveedor t'inkhaña",
      otherProviders: 'Yaqha proveedornaka',
      disconnect: "T'inkhawi p'akhiña",
      disconnectInTerminal: "Jaljt'aña (terminal-na apaqaña comando apnaqi)",
      removedTitle: 'Cuenta apaqata',
      noProviderKeys: 'Jan utjkiti proveedor API llaves.',
      searchKeys: 'Proveedores thaqhaña…',
      noKeysMatch: 'Janiw kuna proveedor jikxatkiti thaqhañamana.',
      localEndpoint: {
        title: 'Local / endpoint personalizado',
        description: 'OpenAmer uñtayam kuna OpenAI-compatible endpoint-ru (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Proveedores apachiyaskaski...',
      removeConfirm: provider => `Qhipayta ${provider}?`,
      removeExternalGeneric: provider => `${provider} CLI-ipxana ch'amapxana — akaqäna qhipayta.`,
      removeKeyManaged: provider => `${provider} API key-ipxana configuradokipa. API Keys-ipxana qhipayta.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? This runs "${command}" muna terminal para clear credential.`,
      removeTerminalRunning: provider => `Running ${provider} disconnect muna terminal…`,
      removedMessage: provider => `${provider} qhiparuxa.`,
      failedRemove: provider => `Manq'aña qhipayaña ${provider}`
    },
    sessions: {
      loading: 'Sesiones archivadas apachiyaskaski…',
      archivedTitle: 'Sesiones archivadas',
      emptyArchivedTitle: 'Jan kuna archivado',
      emptyArchivedDesc: 'Mä chat archivam, akhana imañataki.',
      unarchive: 'Desarchivar',
      deletePermanently: 'Wiñayata apaqaña',
      restored: "Kutt'ayata",
      autoArchiveTitle: 'Auto-archivaña chats jan apnaqat',
      autoArchiveDesc:
        'Automaticamente archivaña chats jan apnaqat mä pachana. Chats fijados janiw archivañkiti, jan kuna apaqañti — chats archivados akharu mistsu.',
      autoArchiveDaysLabel: 'Archivaña qhipa',
      autoArchiveDaysUnit: 'días jan apnaqat',
      autoArchiveFailed: "Janiw auto-archivo mayjt'ayañjamäkiti",
      defaultDirTitle: 'Proyecto directorio predeterminado',
      defaultDirDesc:
        'Machaq sesiones aka carpietan qalltaraki, janiw yaqha ajllkti ukhaxa. Janiw churawti ukhaxa, uta directorio apnaqañataki.',
      change: "Mayjt'aya",
      choose: 'Ajlliña',
      clear: 'Pichaña',
      notSet: 'Janiw churatäkiti',
      failedLoad: 'Janiw archivo sesiones apkatañjamäkiti',
      unarchiveFailed: 'Desarchivo janiw phuqhaskti',
      deleteFailed: 'Pichaña janiw phuqhaskti',
      updateDirFailed: "Janiw directorio predeterminado mayjt'ayañjamäkiti",
      clearDirFailed: 'Janiw directorio predeterminado pichañjamäkiti',
      archivedIntro:
        'Archivados chatsax sidebar ukhamat imantatawa, ukampis taqi mensajes apani. Ctrl/⌘-click sidebar ukana chat ukax archivación.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Permanently boray "${title}"? This cannot be undone.`,
      defaultDirUpdated: "Default proyecto directorio machaqt'ata — machaq chat qallta (Ctrl/⌘+N) ukax apnaqañataki",
      defaultsTo: label => `Defaults muna ${label}.`
    },
    toolsets: {
      loadingConfig: 'Configuración apkataña',
      savedTitle: 'Credencial imata',
      removedTitle: 'Credencial apaqata',
      set: 'Churatä',
      notSet: 'Janiw churatäkiti',
      selectedTitle: 'Proveedor ajllita',
      failedLoad: 'Herramienta configuración janiw apkatañjamäkiti',
      noProviderOptions:
        "Aka herramienta setan janiw proveedor ajllinakax utjkiti — qhantiyam, ukat jichha wakicht'awimpi luräni.",
      noProviders: 'Aka herramienta setarux janiw proveedor ukanakax jichhax utjkiti.',
      ready: "Wakicht'ata",
      needsSignIn: 'Mantaña wakisi',
      needsSetup: "Wakicht'aña wakisi",
      openamerIncluded: 'OpenAmer suscripción ukampi utji — qhantayañataki OpenAmer Portal ukar mantam.',
      openamerAuthNeededTitle: 'OpenAmer Portal ukar mantaña',
      openamerAuthSignIn: 'Mantaña',
      openamerAuthDoneTitle: 'OpenAmer Portal ukax jikxatata',
      openamerAuthDoneMessage: 'Suscripción backend ukanakamax jichhax qhantatäxi.',
      openamerAuthFailed: 'OpenAmer Portal mantañax janiw tukuykanti.',
      noApiKeyRequired: 'Janiw API clave wakiskiti.',
      postSetupInstalledHint: "Instalata. Jan wakiskikix wakicht'aña wasitat apnaqam.",
      postSetupRun: "Wakicht'aña qalltam",
      postSetupRerun: "Wakicht'aña wasitat qalltam",
      postSetupInstalled: 'Instalata',
      postSetupRunning: 'Instalaskasin…',
      postSetupStarting: 'Qalltasin…',
      postSetupCompleteTitle: "Wakicht'añax tukuyata",
      postSetupErrorTitle: "Wakicht'añax pantjasin tukuyata",
      webCapabilityUnset: "Jan wakicht'ata",
      webUseForSearch: 'Thaqhañataki',
      webUseForExtract: 'Apsuñataki',
      webUsedForSearch: 'Thaqhaña backend',
      webUsedForExtract: 'Apsuña backend',
      loadingModels: 'Modelo catálogo apkataña...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'Apnaqaskixa',
      modelDefault: 'qallta',
      modelInactiveHint: "Aka backend ñawpaq ajlliña, modelo mayjt'ayañataki.",
      modelSelectedTitle: 'Modelo ajllita',
      terminalBackend: {
        sectionTitle: 'Ejecución backend',
        loading: 'Ejecución backends uñakipaskixa…',
        failedLoad: 'Terminal backends jan apkatañjamäkiti',
        ready: "Wakicht'ata",
        needsSetup: "Wakicht'aña muni",
        unavailable: 'Jan jikxatkiti',
        inUse: 'Apnaqaskixa',
        selectedTitle: 'Backend ajllita',
        needsSetupHint: "Jichhax aka backend ajlliñamawa — wakicht'awi tukuykama comandos jan phuqhkaniti.",
        selectedMessage: backend =>
          `Terminal mandaduykuna kunaq ${backend} nispi llank'an. Musuq sessionkunapi llank'an.`,
        failedSelect: backend => `Manam atisqachu ${backend} akllay`
      },
      savedMessage: key => `${key} wali ch'amapxana.`,
      removedMessage: key => `${key} qhiparuxa.`,
      failedSave: key => `Manq'aña yatiyaña ${key}`,
      failedRemove: key => `Manq'aña qhipayaña ${key}`,
      failedReveal: key => `Manq'aña qhawana ${key}`,
      removeConfirm: key => `Remove ${key} muna .env?`,
      selectedMessage: provider => `${provider} kashan aktibu.`,
      failedSelect: provider => `Manam atisqachu ${provider} akllay`,
      openamerAuthNeededMessage: provider =>
        `${provider} waqayashan, ichaqa manam aktibu kanchu OpenAmer Portalman yaykuykamuypaq.`,
      postSetupHint: step =>
        `This backend needs one-time install (${step}). Runs muna this machine — may take a few minutes.`,
      postSetupCompleteMessage: step => `${step} installyasqa.`,
      postSetupErrorMessage: step => `Check ${step} log.`,
      postSetupFailed: step => `Manam atisqachu ${step} setup llank'achiy`,
      webSearchActive: backend => `Maskay: ${backend}`,
      webExtractActive: backend => `Lliykuy: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} kunaq web ${capability} llank'achin.`,
      failedSelectCapability: provider => `Manam atisqachu ${provider} allichay`,
      modelCount: count => `${count} modelo${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} musuq sessionkunapi llank'an.`,
      failedSelectModel: model => `Manam atisqachu ${model} akllay`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Propio endpointnaka',
      delete: 'Endpoint pichhaña',
      emptyTitle: 'Janiwa propio endpointanakas utjkiti',
      emptyDesc: "Aka qhiparu OpenAI ukampi mayacht'ata endpoint yapxam.",
      providerId: 'Proveedor ID',
      endpointUrl: 'Tukuyawi URL',
      defaultModel: 'Default modelo',
      apiKey: 'API llave',
      useForNewChats: 'Machaq aruskipawinakataki apnaqam',
      discover: 'Modelonaka uñakipaña',
      newEndpoint: 'Machaq endpoint'
    },
    computerUse: {
      checking: 'Computer Use kunjamsa utji uñakipaski…',
      installHint: 'Aka máquina apnaqañataki, aynacha cua-driver backend instaláña.',
      screenRecording: 'Pantalla grabaña',
      driverHealth: 'Driver sanu',
      ready: "Computer Use wakicht'atawa. Agentemar mayi: mä app katunt'aña ukhamarak klikt'aña."
    },
    uninstall: {
      dangerZone: 'Jan wali zona',
      confirm: 'Uninstalar qhananchaña',
      action: 'OpenAmer uninstalar',
      guiTitle: 'Chat GUI ukaki uninstalar',
      guiDesc: 'Aka escritorio app apaqaña. OpenAmer agent, configuracionema, conversacionemaka qhiparaki.',
      guiConsequence: 'escritorio Chat GUI (aka app ukhamaraki uka datos)',
      liteTitle: 'GUI + agent uninstalar, datosnaka jaytaña',
      liteDesc:
        'App ukhamaraki OpenAmer agent apaqaña, ukampis configuración, conversaciones ukhamaraki secretos qhipaña qhipa reinstalaciónataki.',
      liteConsequence: 'Chat GUI ukhamaraki OpenAmer agent (configuración, conversaciones, secretos qhiparaki)',
      fullTitle: 'Taqpacha uninstalar',
      fullDesc:
        'App, agent ukhamaraki taqpacha usuario datos apaqaña - configuración, conversaciones, programadas tareas, secretos, registros.',
      fullConsequence:
        'TAQPACHA - Chat GUI, OpenAmer agent, ukhamaraki taqpacha configuraciónema, conversacionemaka, secretonemaka, registronemaka'
    },
    billingUi: {
      threshold: 'Límite',
      thresholdAria: 'Auto-rellenado límite',
      reloadTo: "Kutt'ayaña",
      reloadToAria: "Auto-rellenado kutt'ayaña cantidad",
      turnOffQuestion: '¿Auto-rellenado apagaña?',
      turnOff: 'Apagaña',
      disable: 'Jani apnaqaña',
      openVerification: "Qhanancht'awi uñstaw jist'arapiña",
      dismiss: "Qhipt'ayaña",
      waiting: "Qhanancht'awi chhiqhar suyaski…",
      verifyToContinue: "Qhanancht'am sarantañataki",
      openPortal: "Purtal jist'arapiña",
      currentPlan: 'Jichha wakichawi',
      scheduled: "Wakicht'ata",
      downgrade: "Jisk'achayaña",
      backToBilling: "Paguñar kut'aña",
      plans: 'Wakichawinaka',
      noPlans: "Jichhax mayjt'ayañataki janiw wakichawinakax utjkiti.",
      tryAgain: "Mayampi yant'ama"
    },
    memoryProvider: {
      loadFailed: error => `Amuytawi wakichirina wakicht'awinakapa janiw apaqt'kiti: ${error}`,
      retry: "Mayampi yant'ama",
      loading: "Amuytawi wakichirina wakicht'awinakapa apaqaski...",
      settingsTitle: label => `${label} wakicht'awinaka`,
      pillSet: label => `${label} wakicht'ata`,
      pillUnset: label => `${label} jani wakicht'ata`,
      fullConfig: "Taqi wakicht'awi…"
    }
  },
  skills: {
    tabSkills: 'Yachaykuna',
    tabToolsets: 'Irnaqawinaka',
    tabHub: 'Hub uñakipaña',
    all: 'Taqi',
    searchSkills: 'Yachaykuna thaqhaña...',
    searchToolsets: 'Irnaqawinaka thaqhaña...',
    refresh: "Yachaykuna machaqt'ayaña",
    refreshing: "Yachaykuna machaqt'ayaskana",
    loading: 'Atipaykuna apkataña...',
    noSkillsTitle: 'Janiw yachaykuna jikxatasi',
    noSkillsDesc: "Juk'ampi thaqhaña jan ukax yaqha kategoria.",
    noToolsetsTitle: 'Janiw irnaqawi wakichanaka jikxatasi',
    noToolsetsDesc: "Juk'ampi thaqhaña.",
    noDescription: 'Janiw qhananchawixa utjkiti.',
    configured: 'Wakichata',
    needsKeys: 'Llaves munta',
    visionModelHint:
      "Uñjawi yanapt'iri modelo wakichawima apnaqi — uñstawi atipiri modelo ukana ajllitawa, janiw aka chiqana sapa proveedor ukana.",
    visionModelLink: 'Uñjawi modelo ajlliña Wakichawinaka → Modelonaka.',
    skillsLoadFailed: 'Janiw yachaykuna apkatakiti',
    toolsetsRefreshFailed: "Llik'anaka jan machaqantata",
    skillEnabled: "Yatiqawi ch'amanchata",
    skillDisabled: "Yatiqawi jan ch'amanchata",
    toolsetEnabled: "Llik'ana ch'amanchata",
    toolsetDisabled: "Llik'ana jan ch'amanchata",
    sortMostUsed: 'Walja apnaqata',
    sortMostUsedDesc: '↓ Walja apnaqata',
    sortLeastUsedAsc: '↑ Pisi apnaqata',
    enableAll: "Taqi ch'amanchaña",
    disableAll: "Taqi jan ch'amanchaña",
    disableUnused: "Jan apnaqata jan ch'amanchaña",
    bulkNoChange: "Jan mayjt'añajati.",
    provenance: {
      agent: 'Yatiqata',
      bundled: 'Manqhancha',
      hub: 'Taypi'
    },
    changesApplyNewSessions: "Mayjt'awinaka machaq wakichawinakaruw apnaqasi.",
    skillUpdated: 'Yatiqawi machaqantata',
    edit: 'Askichaña',
    archive: 'Waqaychaña',
    skillArchivedTitle: 'Yatxataña arkhiwata',
    skillArchivedMessage: 'openamer curator restore ukampi kutiyachañawa',
    hub: {
      searchPlaceholder: 'Yatxataña hub thaqhaña',
      search: 'Thaqhaña',
      searching: 'Thaqhaski...',
      connectingHubs: "Yatxataña hub-nakaru t'inkhaski...",
      connectedHubs: "T'inkhata hub-naka:",
      featured: 'Qhawanchata yatxatañanaka',
      landingHint:
        'Hub thaqhaña, oficial index, GitHub, ukat comunidad fuente-nakana instalañ yatxatañanaka uñakipaña.',
      noResults: 'Hub-na janiw kikpa yatxatañanaka jikxataskti.',
      installed: 'Instalata',
      install: 'Instalaña',
      installing: 'Instalaski...',
      uninstall: 'Uninstalaña',
      uninstalling: 'Uninstalaski...',
      updateAll: "Instalatanaka jichhach'aña",
      updating: "Jichhach'aski...",
      preview: 'Uñakipaña',
      scan: 'Eskaneña',
      scanning: 'Eskaneaski...',
      close: "Jist'antaña",
      files: 'Qillqanaka',
      noReadme: 'Aka yatichäwix janiw SKILL.md uñakipäwinïkiti.',
      trust: {
        builtin: "Wakt'ata",
        trusted: "Iñt'ata",
        community: 'Ayllu'
      },
      verdictSafe: "Jark'ata",
      verdictCaution: 'Ampiña',
      verdictDangerous: 'Khaxchata',
      policyAllow: 'Churañax kamachitawa',
      policyAsk: 'Janïr churañataki uñakipam',
      policyBlock: "Churañax kamachin jark'atawa",
      noFindings: "Janiw jark'aqawi jikxatasi.",
      updateStarted: 'Churatan yatichäwinaka machaqarächi...',
      actionFailed: 'Yatichäwi lurañax pantjatawa',
      actionLog: 'Lurañ qillqa',
      loadFailed: 'Yatichäwi hubax janiw apaqkiti',
      previewFailed: 'Yatichäwi uñakipäwix pantjatawa',
      scanFailed: "Jark'aqawi uñakipäwix pantjatawa",
      searchFailed: 'Hub thaqhax pantjatawa',
      resultCount: (count, ms) => `${count} resultad${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tiempu tukusqa: ${sources}`,
      findings: count => `${count} tarisq${count === 1 ? '' : 's'}`,
      installStarted: name => `Instalando ${name}...`,
      uninstallStarted: name => `Desinstalando ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets aktibusqa`,
    configureToolset: label => `Allichay ${label}`,
    toggleToolset: label => `Cambyay ${label} toolset`,
    appliesToNewSessions: name => `${name} musuq sessionkunapi llank'an.`,
    failedToUpdate: name => `Manam atisqachu ${name} aktualisay`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Aktualisasqa ${count} ${count === 1 ? 'item' : 'items'} musuq sessionkunapaq.`,
    usageCount: count => `llank'asqa ${count}×`,
    emptyNoneFound: noun => `Manam ${noun} tarisqachu`,
    emptyNothingMatches: query => `Manam imapash ${query} nisqawan t'inkachasqachu.`,
    emptyNoneAvailable: noun => `Manam ${noun} kanchu kunaq.`,
    tabPlugins: 'Plugin-naka',
    searchPlugins: 'Plugin-naka thaqhawa...',
    pluginsCount: n => `${n} yanapirinaka`,
    pluginsEmptyTitle: "Janiw plugin jach'ataw",
    pluginsEmptyDesc: "Git repository-t uñt'ayaña — agent plugin-naka janiw irnaqaskaw juk'amp uñt'ayata jach'atataxa.",
    pluginsNoMatch: 'Janiw kunas thaqhataw',
    pluginsLoadFailed: "Plugin-naka janiw uñt'atäw",
    pluginsInstall: 'Yapxataña',
    pluginsInstallOk: name => `Plugin "${name}" uñt'atäwa`,
    pluginsInstallFailed: "Uñt'ayaña janiw irnaqaway",
    pluginsInstallPlaceholder: "owner/repo ukham uñt'ayaña https://github.com/owner/repo",
    pluginsRescan: 'Thaqhawa',
    pluginsRescanFailed: 'Thaqhawa janiw irnaqaway',
    pluginsStatusDisabled: 'janiw irnaqaskaw',
    pluginsStatusEnabled: 'irnaqaskiw',
    pluginsSearchFailed: 'GitHub thaqhawa janiw irnaqaway',
    pluginsDiscoverAction: query => `GitHub-a thaqhawa "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorios uñt'añanaka openamer-plugin ukax "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub-a kunas janiw jach'ataw "${query}" — thaqhawa openamer-plugin topic-naka uñt'añapuniwa, uñt'ayaña janiw sapa pachatxa. Owner/repo ukham uñt'ayaña.`,
    pluginsStatusInactive: 'janiw irnaqaskaw',
    pluginsToggleFailed: 'Plugin irnaqäwin janiw mayachasiway'
  },
  starmap: {
    title: 'Amtawi grafo',
    close: "Amtawi grafo jist'antaña",
    refresh: "Machaqt'ayaña",
    memory: 'Amtawi',
    filterAll: 'Taqi',
    filterUsed: 'Apnaqata',
    filterLearned: 'Yatxatata',
    viewGraph: 'Grafo',
    loadFailed: 'Amtawi grafo jan apayañjamäkiti',
    loading: 'Apayañask...',
    emptyTitle: 'Janï yatxatatarakiti',
    emptyDesc: 'OpenAmer lurañamataki yatxatawinaka ukhamaraki amtawinaka lurasax, akan uñstani.',
    share: 'Mapa jaljaña',
    shareHint:
      "Kod kopiyam aka mapa jaljañataki, jan ukax mä kod apthapïma apayañataki. Ukax layout ukaki uñt'ayi, jan amtawimax yatxatawimax qillqax utjkiti.",
    shareTitle: 'Mapa apthapiña / apsuña',
    sharePlaceholder: 'Mä mapa kod apthapïma...',
    copy: 'Mapa kod kopiyaña',
    copied: 'Kopiyata!',
    importMap: 'Mä mapa apthapiña',
    importBtn: 'Apayaña',
    importEmpty: "Mä mapa kodigo p'eqt'am, apxatañataki.",
    importedBadge: 'Mapa apxatata',
    resetToMine: "Mapajaru kutt'aña",
    subtitle: (nodes, clusters) => `${nodes} yachaykuna ${clusters} categoríakunapi`,
    importSuccess: nodes => `Huk mapa cargasqa ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  commandCenter: {
    branches: 'Ramas',
    commands: 'Kamachinaka',
    commandCenter: 'Kamachinaka Taypi',
    appearance: 'Uñnaqa',
    settings: 'Wakichawi',
    changeTheme: "Tema mayjt'ayaña",
    changeColorMode: "Sami modo mayjt'ayaña…",
    pets: {
      title: 'Uywanaka',
      placeholder: 'Uywanaka thaqhaña…',
      loading: 'Petdex galería apkataña…',
      error: 'Petdex galeríaru jan puriykiti.',
      staleBackend: 'OpenAmer wasitat qalltaña uywanaka apnaqañataki — backend aka wakichawi nayraqatpachaw.',
      empty: 'Jan uywanaka jikxatatati.',
      turnOff: 'Qhichuña',
      turnOn: 'Qhantayaña',
      installed: 'Churapata',
      generatedTag: 'Uñstayata',
      adoptFailed: 'Jan uka uywa uywañchañakiti.',
      toggleFailed: "Jan uywa mayjt'ayañakiti.",
      noneAvailable: 'Jan uywanaka utjkiti — aka qhipata mä uywa ajlliña churapañataki.'
    },
    close: "Kamachi uta jist'antaña",
    paletteTitle: 'Kamachi paleta',
    back: "Kutt'aña",
    searchPlaceholder: 'Sesiones, vistas, acciones thaqhaña',
    goTo: 'Saraña',
    goToSession: 'Sesionaru saraña',
    generatePet: {
      title: 'Mä uywa uñstiyam',
      placeholder: "Uñstiyañataki mä uywa uñacht'ayam…",
      promptHint: "Mä qillqata qillqt'am, ukat Enter ñit'kïm pusi qhawt'awi lurañataki.",
      readyHint: "Qillqatamata pusi qhawt'awi lurañataki Enter ñit'kïm.",
      generate: 'Uñstiyam',
      generating: 'Uñstiyaskisa…',
      retry: "Wasitat yant'am",
      hatch: "P'isqiyam",
      spawning: 'Uñstiyaskisa…',
      hatching: "Uywama p'isqiyaskisa…",
      hatchingSub: 'Jakañar churaskisa…',
      hatched: "P'isqïna!",
      hatchComposing: 'Mayachaskisa…',
      hatchSaving: "Juk'ampi jant'ata…",
      namePlaceholder: 'Uywamaru sut churä',
      staleBackend: "OpenAmer uywa uñstiyañataki juk'aptam.",
      backgroundHint: "Aka jist'antasma — OpenAmer tukusin yatiyätam.",
      slowProviderHint: 'Aka walja minutonakaw apaqi.',
      remix: 'Wasitat luraña',
      remixConfirmTitle: "Aka qhawt'awi wasitat lurañati?",
      remixConfirmBody: "Aka qalltawimpi machaq borradoranaka lurasi. Juk'ampi minutoswa apnaqaspa.",
      genericError: "Luräwi jani phuqtüti — mayamp yant'am jan ukax maya sugerencia ajllim.",
      referenceImageTooLarge: "Uñt'ayiri imagen jach'a wakisi. 16 MB mankha maya apnaqam.",
      referenceImageInvalid: "Uka uñt'ayiri imagen jani ullaräti. PNG, JPG, WebP jan ukax GIF yant'am.",
      adopt: 'Katuqam',
      startOver: 'Mayamp qalltam',
      hatchRow: (_state, done, total) => `Dibuxando marco ${done} de ${total}…`
    },
    installTheme: {
      title: "Tema apst'am…",
      pageTitle: "Tema apst'am",
      placeholder: 'VS Code Marketplace ukan thaqham...',
      loading: 'Marketplace ukan thaqhaski...',
      error: 'Marketplace ukar jani purintäti.',
      empty: 'Jani kikipa tema utjkiti.',
      install: "Apst'am",
      installing: "Apst'aski...",
      installed: "Apst'ata",
      installs: count => `${count} instalaciones`
    },
    settingsFields: 'Wakichawi kampunaka',
    mcpServers: 'MCP servidoranaka',
    archivedChats: 'Waqaychata aruskipawinaka',
    sections: {
      maintenance: 'Uñakipawi',
      sessions: 'Sesionanaka',
      system: 'Sistema',
      usage: 'Apnaqawi'
    },
    sectionEntries: {
      usage: {
        title: 'Apnaqaña panel',
        detail: 'Token, chanincha, yatiña luräwi'
      },
      sessions: {
        title: 'Sesionanaka panel',
        detail: 'Sesionanaka thaqhaña, fijar ukat apnaqaña'
      },
      system: {
        title: 'Sistema panel',
        detail: 'Gateway estado, registros, reiniciar/actualizar'
      }
    },
    providerNavigate: 'Nawigaña',
    providerSessions: 'Sesiones',
    refresh: 'Machaqachaña',
    refreshing: 'Machaqachaskaski...',
    noResults: "Janiw kikpa jallq'atax utjkiti.",
    pinSession: 'Sesión pinchaña',
    unpinSession: 'Sesión pin apaqaña',
    exportSession: 'Sesión apsuña',
    deleteSession: 'Sesión apaqaña',
    noSessions: 'Janiw sesiones utjkiti.',
    gatewayRunning: 'Mensaje punku apnaqaskaski',
    gatewayStopped: "Mensaje punku sayt'ata",
    restartGateway: "Punku kutt'ayaña",
    gatewayRestartFailed: "Punku kutt'ayañax jan phuqhaskti.",
    updateOpenAmer: 'OpenAmer machaqachaña',
    actionRunning: 'apnaqaskaski',
    actionDone: 'phuqhata',
    actionFailed: 'jan phuqhata',
    sectionDescriptions: {
      maintenance: 'Diagnóstiku, respaldo, curator ukat memoria datos',
      sessions: 'Sesionanaka thaqhaña ukat apnaqaña',
      system: 'Estado, registros ukat sistema lurañanaka',
      usage: 'Token, costo ukat yachaqawi actividad pachana'
    },
    nav: {
      newChat: {
        title: 'Machaq sesión',
        detail: 'Machaq sesión qalltaña'
      },
      settings: {
        title: 'Wakichawi',
        detail: 'OpenAmer escritorio wakichaña'
      },
      skills: {
        title: 'Atiñanaka',
        detail: 'Yachaqawinaka, herramientas ukat MCP servidores'
      },
      messaging: {
        title: 'Mensajería',
        detail: 'Telegram, Slack, Discord ukat yaqha wakichaña'
      },
      artifacts: {
        title: 'Artefactos',
        detail: 'Luratanaka uñakipaña'
      }
    },
    actionStartedWaiting: "Luräwi qalltawayi, estado suyt'asiski...",
    loadingStatus: 'Estado apkataski...',
    recentLogs: 'Qhipa log qillqatanaka',
    noLogs: 'Janiw log qillqatanakas apkatatakiti.',
    statSessions: 'Sesionanaka',
    statApiCalls: 'API jawsañanaka',
    statTokens: 'Token manta/misti',
    statCost: 'Chani chaninchaña',
    loadingUsage: 'Apnaqaña apkataski...',
    retry: "Wasitat yant'aña",
    dailyTokens: 'Sapa uru tokenaka',
    input: 'manta',
    output: 'mistu',
    noDailyActivity: 'Janiw sapa uru luräwikas utjkiti.',
    topModels: 'Nayra modelonaka',
    noModelUsage: 'Janiw modelonaka apnaqatakiti.',
    topSkills: 'Nayra yatxatäwinaka',
    noSkillActivity: 'Janiw yatxatäwinakas utjkiti.',
    logFile: 'Log archivo',
    logLevel: 'Nivel',
    logSearchPlaceholder: "Yatiyäw ch'ullqinaka sut'ayaña...",
    maintenance: {
      runOps: 'Uñakipawi',
      doctor: 'Qulliri apnaqaña',
      doctorDesc: 'Instalación, config, proveedores uñakipaña',
      securityAudit: "Jark'aqawi uñakipawi",
      securityAuditDesc: 'Config, skills uñakipaña: riski wakichäwinaka',
      backup: 'Backup luraña',
      backupDesc: 'Zip: config, memorias, skills, sesiones',
      debugShare: "Debug uñt'ayiña",
      debugShareDesc: "Reporte redactado + logs apayaña, links uñt'ayiri (6h q'ipata)",
      debugShareRunning: 'Debug reporte apayaña...',
      debugShareLinks: "Uñt'ayiri links",
      debugShareFailed: "Debug uñt'ayiña jan phuqati",
      copyLink: 'Link copiaña',
      linkCopied: 'Link copiata',
      curator: 'Skills uñakipiri',
      curatorDesc: 'Qhipa uñakipawi: agent lurasqa skills archivaña',
      curatorPaused: "Sayt'ata",
      curatorActive: 'Apnaqaski',
      curatorDisabled: 'Jan apnaqkati',
      curatorNeverRan: 'Janiw apnaqkiti',
      pause: "Jark'aña",
      resume: 'Sarantaña',
      runNow: 'Jichhax apnaqam',
      memoryData: "Amuyt'awi datos",
      memoryDataDesc: "Uchasqa amuyt'awi archivos sapa sesión ukaru mantayata",
      builtinMemory: 'uchasqa',
      memoryFile: "Agente amuyt'awi (MEMORY.md)",
      userFile: 'Apnaqiri perfil (USER.md)',
      empty: "ch'usa",
      resetMemory: "Amuyt'awi kutt'ayaña",
      resetUser: "Perfil kutt'ayaña",
      resetAll: "Päni kutt'ayaña",
      resetFailed: "Amuyt'awi kutt'ayaña janiw phuqhkiti",
      running: 'Apnaqaski...',
      viewLog: 'Lurañ qillqa',
      curatorLastRun: when => `Última ejecution ${when}`,
      memoryProvider: name => `Proveedor aktibu: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Qhipa ${target}? Chayqa mana yapaña.`,
      resetDone: files => `Qhiparu ${files}.`,
      actionStarted: name => `${name} iniciadu — log qillqañapxi...`,
      actionFailed: name => `${name} mana yapaña iniciaru`
    },
    startInBranch: branch => `Nuevo konversación en ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiones aktibu ${count}`,
    days: count => `${count}u`,
    actualCost: cost => `awki ${cost}`,
    noUsage: period => `Mana usonaka ${period} uru.`,
    actions: count => `${count} acciones`
  },
  agents: {
    close: "Agentes jist'antaña",
    title: 'Quqa uñstayaña',
    subtitle: 'Jichha turno subagente lurawi vivo.',
    emptyTitle: 'Janiw vivo subagente utjkiti',
    emptyDesc: 'Mä turno lurawi churki ukhax, wawa agentes aksa progresonakapa sartayañani.',
    running: 'Lurawiski',
    failed: 'Jan phuqhata',
    done: 'Phuqhata',
    streaming: 'Sartaskaski',
    files: 'Qillqatanaka',
    ageNow: 'Jichha',
    moreFiles: count => `+${count} huk wñaykuna`,
    delegation: index => `Delegación ${index}`,
    workers: count => `${count} llank'aqkuna`,
    workersActive: count => `${count} aktibu`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktibu`,
    failedCount: count => `${count} ch'alla`,
    toolsCount: count => `${count} herrammientas`,
    filesCount: count => `${count} archivos`,
    updatedAgo: age => `actualisadu ${age}`,
    ageSeconds: seconds => `${seconds}s pachapi`,
    ageMinutes: minutes => `${minutes}m pachapi`,
    ageHours: hours => `${hours}h pachapi`,
    ageDays: days => `${days}d pachapi`,
    durationSeconds: seconds => `${seconds} segundu`,
    durationMinutes: (minutes, seconds) => `${minutes} minutu ${seconds} segundu`,
    tokens: value => `${value} token`
  },
  messaging: {
    search: 'Mensajería thaqhaña...',
    loading: 'Mensajería plataformas apaqaski...',
    loadFailed: 'Mensajería plataformas janiw apaqkiti',
    states: {
      connected: 'Wakichata',
      connecting: 'Jikxataski',
      disabled: 'Jan apnaqata',
      fatal: 'Pantjawi',
      gateway_stopped: "Mensaje punku sayt'ata",
      not_configured: 'Wakichaña muni',
      pending_restart: 'Wasitat qalltaña muni',
      retrying: "Wasitat yant'aski",
      startup_failed: 'Qalltawi pantjata'
    },
    unknown: 'Jan yatita',
    hintPendingRestart: "Kay mayjt'awixa phuqhachañataki, estado bar ukakata punku wasitat qalltam.",
    hintGatewayStopped: 'Jikxatasiñataki, estado bar ukakata punku qalltam.',
    credentialsSet: 'Credenciales wakichata',
    needsSetup: 'Wakichaña muni',
    gatewayStopped: "Mensaje punku sayt'ata",
    getCredentials: 'Credenciales-nakama katuqam',
    openSetupGuide: "Wakichaña pusincha jist'am",
    required: 'Wakisiwa',
    recommended: 'Amtayata',
    noTokenNeeded: 'Aka plataformax aka chiqanx token munkiti. Aka wakichaña pusincha apnaqam, ukatx manqhan apnaqam.',
    enabled: 'Apnaqata',
    fieldCopy: {
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "iMessage usuqunkun llapan q'illta",
        help: "Ch'iqi khirinchi, BlueBubbles q'illta sut'ipachata yaqichu."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: "Mattermost usuqunkun llapan q'illta"
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ulla kana'
      },
      QQ_ALLOW_ALL_USERS: {
        label: "QQ usuqunkun llapan q'illta"
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ulla kana',
        help: "Kama kana uta kargachiyana k'ana."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ulla kana suti'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot tokeni',
        help: "Slack apkinta instalasyayata khipa, OAuth & Permissions aymar q'illtañ q'illtañta ima tokeni.",
        placeholder: "Slack bot tokeni q'illta"
      },
      SLACK_APP_TOKEN: {
        label: 'Slack aplikasyani tokeni',
        help: 'Socket Mode aymar munachiyata aplikasyani pata tokeni istiña.',
        placeholder: "Slack aplikasyani tokeni q'illta"
      },
      SLACK_ALLOWED_USERS: {
        label: "Q'illtapas Slack usuqun ID-kuna",
        help: 'Sumaqana. Tupu jalanta Slack usuqun ID-kuna.'
      },
      MATTERMOST_URL: {
        label: 'Servidor URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokeni'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Q'illtapas usuqun ID-kuna",
        help: "Jich'atiña. Coma ch'ixi Mattermost juma qillq'akuna."
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-pi qillqa',
        help: "@BotFather-pi bot jich'aki, jana token-ka jani-ki.",
        placeholder: 'Telegram bot token-ka jani-ki.'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram-pi runakuna ID-ka wali.',
        help: "Wali. @userinfobot-pi numero ID-ka koma-pi juma. Uka-mana, jisk'a runa bot-pi yatiy-ki."
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-pi URL.',
        help: "Telegram-pi red-ka jisk'anaka proxy-ka wali."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-pi qillqa',
        help: "Discord Developer Portal-pi aplikación jich'aki, bot juma, uka token-ka jani-ki."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord-pi runakuna ID-ka wali.',
        help: 'Wali. Discord-pi runakuna ID-ka koma-pi juma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Yatiy-pi manqha.',
        help: 'Chaya, juma, uka-mana.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord-pi runakuna juma wali-ki.',
        help: "Jich'aki jishanaman. Jich'aki-ka, jisk'a runa bot-pi yatiy-ki, wali-ka qillqa-mana."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Wasi-pi channel ID.',
        help: 'Channel-ka bot-pi yatiy-ki (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Wasi-pi channel-pi nacha.',
        help: "Logs-pi status-pi wasi-pi channel-pi nacha-ka jich'aki."
      },
      MATRIX_HOMESERVER: {
        label: 'Uta server URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Jich'aki token"
      },
      MATRIX_USER_ID: {
        label: "Bot juma qillq'a",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Jich'aki Matrix juma qillq'akuna.",
        help: "Jich'atiña. Coma ch'ixi juma qillq'akuna @user:server format-pi."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal puente URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST tukuy puente-pi URL'
      },
      SIGNAL_ACCOUNT: {
        label: "Telefono qillq'a",
        help: "Qillq'akasña signal-cli puente-pi telefono qillq'a."
      },
      SIGNAL_ALLOWED_USERS: {
        label: "Jich'aki Signal juma-kuna.",
        help: "Jich'atiña. Coma ch'ixi Signal uñt'ata-kuna."
      },
      WHATSAPP_ENABLED: {
        label: "WhatsApp puente jich'aña.",
        help: "Jich'aki juma-pi jich'aña. Mana jich'aki, juma jich'aña."
      },
      WHATSAPP_MODE: {
        label: 'Puente wayra'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: "Jich'aki WhatsApp juma-kuna.",
        help: "Jich'atiña. Coma ch'ixi telefono qillq'akuna u WhatsApp qillq'akuna."
      }
    },
    restartToReconnect: "Qillqata jisk'anaka gateway-pi.",
    disabled: "jani uñt'ixpi",
    unsavedChanges: "jani jich'aki uñt'ixpina",
    saving: "jich'aki...",
    saveChanges: "jich'aki uñt'ixpina",
    saved: "jich'aki",
    replaceValue: "juma jich'aki uka jich'aki",
    openDocs: 'qhawina aru',
    restartToApply: "Uka jich'aki juma taypi juma ch'aki juma uñt'ixpi.",
    advanced: count => `Awanqaña (${count})`,
    clearField: key => `Limpiar ${key}`,
    enableAria: name => `Habilitar ${name}`,
    disableAria: name => `Deshabilitar ${name}`,
    platformEnabled: name => `${name} habilitadu`,
    platformDisabled: name => `${name} deshabilitadu`,
    setupSaved: name => `${name} configuración guardadu`,
    keyCleared: key => `${key} limpiadu`,
    setupUpdated: name => `${name} configuración actualisadu.`,
    failedUpdate: name => `Ch'alla actualisar ${name}`,
    failedSave: name => `Ch'alla guardaru ${name}`,
    failedClear: key => `Ch'alla limpiaru ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks-ka sartaña...',
    loading: 'Webhooks-ka kachaña...',
    loadFailed: 'Webhooks-ka kachasinani',
    hint: "Suscripción-ka cambios-ka jiwsa kachaña receiver-ka running-wa. Deshabilitado suscripción-ka qhipa eventos-ka ch'amaña.",
    empty: "Webhook suscripción-ka janiw noch'i.",
    disabledTitle: 'Webhook receiver deshabilitado',
    disabledBody:
      'Webhooks-ka uka gateway platform-wa. Aka muytaña HTTP eventos-ka qalltaña; chat channels-ka chaskañani suscripción-ka Telegram, Discord, Slack, uka channel-ka deliver-wa.',
    enable: 'Webhooks-ka muytaña',
    enabling: 'Muytañando...',
    enableRow: 'Muytaña',
    disableRow: "Ch'amaña",
    delete: 'Janiqaña',
    deleting: 'Janiqañando...',
    deleted: 'Webhook janiqaña',
    deleteTitle: 'Webhook janiqaña',
    deleteDescPrefix: "Aka ch'amaka janiqaña",
    deleteDescSuffix: '. Aka jiwsa qhipa-ru yañataki.',
    newSubscription: 'Suscripción qhipa',
    restarting: 'Gateway jiwsa qalltaña...',
    restartNeeded: "Webhooks-ka muyta-wa, pero gateway-ka noch'i restart chaskañani receiver-ka online-ru qalltañani.",
    restartGateway: 'Musuqmanta chaka',
    restartingGateway: 'Musuqmanta...',
    enabledRestarting: 'Kuntawakama habilita; chaka musuqmanta...',
    all: '(llaw)',
    deliverOnly: 'Kachata phu',
    createdTitle: 'Suscripción yurita',
    createdSecretHint: 'Imasiñe kunan qillqata — mayachala utjini.',
    webhookUrl: 'Kuntawa URL',
    secretOnce: 'Imasiñe (mayachala utjini)',
    done: 'Lixus',
    fieldName: 'Sutin',
    fieldNamePlaceholder: 'kay GitHub-push',
    fieldDescription: 'Yachaw',
    fieldDescriptionPlaceholder: "Imayna kuntawa k'aru (k'ama)",
    fieldEvents: 'Ruwanas',
    fieldEventsPlaceholder: "coma sasqaru, llaw uta q'illu churay",
    fieldSkills: 'Yatini',
    fieldSkillsPlaceholder: "coma sasqaru yatini sutini (k'ama)",
    fieldDeliver: 'Kachata uta',
    fieldDeliverOnly: "Kachata k'ulla phu",
    fieldPrompt: 'Sawasi',
    fieldPromptPlaceholder: "Sawasikuna agenta webhook-qa qhawasnaka (jich'akiman)",
    nameRequired: "Jich'aki qhawasqaman",
    create: 'Utu',
    creating: 'Utunani...',
    created: 'Utwa',
    copy: "Ch'aki",
    deliverOptions: {
      log: 'Qillqa',
      email: 'Qillqa',
      github_comment: 'GitHub qillqa',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Suscripciones (${count})`,
    enabled: (name: string) => `Habilitado: "${name}"`,
    disabled: (name: string) => `Deshabilitado: "${name}"`,
    deleteFailed: (name: string) => `Error al eliminar "${name}"`,
    toggleFailed: (name: string) => `Error al actualizar "${name}"`,
    restartFailed: (detail: string) => `Error al reiniciar la puerta de enlace${detail}`,
    createFailed: (detail: string) => `Error al crear: ${detail}`
  },
  profiles: {
    showAllProfiles: "Mayachat kullata q'illata",
    manageProfiles: "Mayachat llamk'icha…",
    color: "P'aqina…",
    autoColor: 'Kikillay',
    noProfiles: 'Mana mayach kullita.',
    selectPrompt: "Mayach wurq'ayta ch'iqana mayach uk h Details.",
    refresh: 'Mayachat musuqmanta',
    refreshing: 'Mayachat musuqmanta',
    default: 'kikin',
    env: 'entorno',
    defaultBadge: 'Kikin',
    rename: "K'ayuta",
    renameMenu: "K'ayuta…",
    editSoul: "Wirk'ay SOUL.md…",
    copySetup: "Ch'ijt'a imayna",
    copying: 'Imayna...',
    modelLabel: 'Modelo',
    skillsLabel: "Yat'iqin",
    notSet: "Mana q'iwala",
    soulDesc: "Waq'anchat sistema prompt, persona k'usaynin mayach kaypi q'illchasqa.",
    soulOptional: 'opcional',
    soulPlaceholderCloned: "ch'ampt'aya",
    soulPlaceholderEmpty: "ch'usa",
    unsavedChanges: 'Jani qhawana sutichaña',
    loadingSoul: 'SOUL.md kargaña...',
    emptySoul: "Ch'usa SOUL.md — persona qillqaña jayñataki...",
    saving: 'Qhawaña...',
    saveSoul: 'SOUL.md qhawaña',
    deleteTitle: "Perfil ch'allaña?",
    deleteDescPrefix: "Aka ch'allañani",
    deleteDescMid: "ukax ch'allañani",
    deleteDescSuffix: 'direktorio. Aka jan qhawana kutichaña.',
    deleting: "Ch'allaña...",
    createDesc: "Perfilaka OpenAmer qallta uñt'aya: janiw config, skills, ukax SOUL.md.",
    nameLabel: 'Suti',
    cloneFrom: "Ch'ampt'aña",
    cloneFromNone: "Janiw (ch'usa)",
    cloneFromDesc: "Config, skills, ukax SOUL.md ch'ampt'aña qallta perfil ch'ama.",
    cloneFromDefault: "Default-ch'ampt'aña",
    cloneFromDefaultDesc: "Config, skills, ukax SOUL.md ch'ampt'aña qam default perfil.",
    nameRequired: 'Suti ukhamawa.',
    creating: 'Kunsiñani...',
    createAction: 'Perfil kunsiña',
    renameTitle: 'Perfil sutichaña',
    renameDescPrefix: 'Sutichañama perfil direktorioyati wrapper scriptskama actualizata',
    renameDescSuffix: '.',
    newNameLabel: 'Jaya suti',
    renaming: 'Sutichañani...',
    created: 'Perfil kunsiñawa',
    renamed: 'Perfil sutichañawa',
    deleted: 'Perfil janqhachañawa',
    setupCopied: 'Configurar comando kopiawa',
    soulSaved: 'SOUL.md yatiqaña',
    failedLoad: "Perfilakaru apthapi manq'añawa",
    failedDelete: "Perfil janqhachaña manq'añawa",
    failedCopy: "Configurar comando kopiaña manq'añawa",
    failedLoadSoul: "SOUL.md apthapi manq'añawa",
    failedSaveSoul: "SOUL.md yatiqaña manq'añawa",
    failedCreate: "Perfil kunsiña manq'añawa",
    failedRename: "Perfil sutichaña manq'añawa",
    close: "Ch'aki profile-kuna",
    nameHint:
      "Jisk'a qillqatanaka, digitonaka, guionnaka, ukat underscore naka. Qalltañapa mä qillqatanakampi jan ukax digitonakampi.",
    title: 'Perfilnaka',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Perfilnaka thaqhaña...',
    loading: 'Perfilnaka apkataña...',
    newProfile: 'Machaq perfil',
    allProfiles: 'Taqi perfilnaka',
    switchToProfile: name => `Cambiar a ${name}`,
    actionsFor: name => `Acciones para ${name}`,
    colorFor: name => `Color para ${name}`,
    setColor: color => `Definir color ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `El prompt del sistema / persona para este perfil.
Deja en blanco para mantener el predeterminado de ${mode}.`,
    invalidName: hint => `Nombre inválido. ${hint}`
  },
  cron: {
    scheduleLabels: {
      hourly: 'Hora sapa',
      'every-15-minutes': 'Minutu 15 sapa',
      custom: 'Kunana',
      daily: 'Jichañu',
      weekdays: 'Jichañakuna',
      weekly: 'Jichañar',
      monthly: 'Qillañu'
    },
    scheduleHints: {
      daily: 'Uñjacha sapa 9:00 AM',
      weekdays: 'Lunes katu Viernes 9:00 AM',
      weekly: 'Lunes sapa 9:00 AM',
      monthly: 'Phaxsi sapa nayriri uñjacha 9:00 AM',
      hourly: 'Hora nayriri sapa',
      'every-15-minutes': 'Minutu 15 sapa',
      custom: 'Cron sintaxisa ukaxa jaqi arnaqawi'
    },
    days: {
      '0': 'Domingo',
      '1': 'Lunes',
      '2': 'Martes',
      '3': 'Miércoles',
      '4': 'Jueves',
      '5': 'Viernes',
      '6': 'Sábado',
      '7': 'Domingo'
    },
    topOfHour: 'Hora nayriri sapa',
    newCron: 'Cron musu',
    emptyDescNew:
      'Cron expresionanaka prompt ukax utjayapxañataki. OpenAmer ukax sarnaqañataki uka churata ukarukipxañataki.',
    emptyDescSearch: 'Jichha buskanaqañataki.',
    emptyTitleNew: 'Jichha cron pachanakawa.',
    emptyTitleSearch: 'Jichha qhawana.',
    last: "Jayp'u:",
    next: 'Kunka:',
    noRuns: 'Jichha sarnaqanakawa.',
    manage: 'Yatiña',
    showRuns: 'Sarnaqanakax qhawana',
    hideRuns: "Sarnaqanakax ch'amana",
    runHistory: 'Sarnaqanakax yatiña',
    actionsTitle: "Cron pachanaka uñt'ayañani",
    resume: 'Cron qalltaña',
    pause: "Cron ch'amana",
    resumeTitle: 'Qalltaña',
    pauseTitle: "Ch'amana",
    triggerNow: 'Jichhapacha sarnaña',
    edit: 'Cron qillqaña',
    deleteTitle: 'Cron pachax janqhaña?',
    deleteDescPrefix: 'Uka janqhañataki',
    deleteDescSuffix: "Jan qhiparuta. Jichhata ch'amakiw ch'amaqatasa.",
    deleting: "Ch'amaki...",
    resumed: 'Cron qhiparuta',
    paused: "Cron sayt'asi",
    triggered: 'Cron luraki',
    deleted: "Cron ch'amaki",
    created: 'Cron kuna',
    updated: "Cron mayjt'aya",
    failedLoad: 'Cron pachanakawa katuqatani',
    failedUpdate: 'Cron pachanaka qhiparuta katuqatani',
    failedTrigger: 'Cron pachanaka luraki katuqatani',
    failedDelete: "Cron pachanaka ch'amaki katuqatani",
    failedSave: 'Cron pachanaka yatiqaña katuqatani',
    editTitle: "Cron pachanaka mayjt'aya",
    createTitle: 'Cron pachanaka musphaya',
    editDesc: "Qhiparuta churaña, luraki, chaskañ ch'amaqa. Qhiparuta luräw mayjt'ayasa.",
    createDesc: 'Luraki churaña automaticaki luräwipax. Cron sintaxis ukax natural frase ukax "15 minutukäpax".',
    nameLabel: 'Suti',
    namePlaceholder: "Jayp'u informe",
    promptLabel: 'Luraki',
    blueprints: {
      custom: 'Kunka',
      subtitle: "Uñt'aya automatizaciónaka",
      dialogDesc: 'Detallekawi qalltaña yatiyapxañani',
      scheduleIt: 'Yatiyapxañani',
      scheduling: 'Yatiyapxaña...',
      scheduled: 'Plano yatiyapxaña',
      loading: 'Planoaka apthapi...',
      failedLoad: 'Planoaka apthapixwa',
      emptyTitle: 'Planoaka man qhawana',
      emptyDesc: 'Aka backend-ru automatización planoaka man qhawana',
      tab: 'Planos',
      startFrom: 'Iniciar desde'
    },
    promptPlaceholder: "Slack ch'amaki qillqaña, correo 5 ch'ama",
    frequencyLabel: 'Frecuencia',
    deliverLabel: 'Churana',
    deliverNeedsHomeChannel: "Uta kancha qhawana ch'ama",
    modelLabel: 'Modelo',
    modelDefault: 'Defecto (modelo global)',
    customScheduleLabel: 'Horario propio',
    customPlaceholder: '0 9 * * * o semana dias 9am',
    customHint: 'Cron expresión, o frases como "cada hora" o "semana dias 9am"',
    optional: 'Opcional',
    promptRequired: "Prompt ch'ama",
    promptScheduleRequired: "Prompt y horario ch'ama",
    scheduleRequired: "Horario ch'ama",
    scriptOnlyEditHint: 'Trabajo solo script (sin prompt IA). Trabajo id:',
    saveChanges: 'Guardar cambios',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Trabajos',
      blueprints: 'Planos'
    },
    deliveryLabels: {
      slack: 'Slack',
      email: 'Imeyl',
      local: 'Aka escritorio',
      telegram: 'Telegram',
      discord: 'Discord'
    },
    close: "Cron jist'antaña",
    title: 'Programata trabajonaka',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron trabajonaka thaqhaña...',
    loading: 'Cron trabajonaka apkataña...',
    states: {
      enabled: 'apnaqata',
      scheduled: 'programata',
      running: 'apnaqaskiri',
      paused: "sayt'ata",
      disabled: 'jan apnaqata',
      error: 'jan wali',
      completed: 'tukuyata'
    },
    dayFallback: value => `día ${value}`,
    everyDayAt: time => `Cada día a las ${time}`,
    weekdaysAt: time => `Días laborales a las ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a las ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensual el día ${dayOfMonth} a las ${time}`,
    everyHourAt: minute => `Cada hora a las :${minute}`,
    actionsFor: title => `Acciones para ${title}`,
    runOk: 'Waliki',
    runFailed: 'Pantjata'
  },
  artifacts: {
    search: 'Artefactoaka qillqaña...',
    refresh: 'Artefactoaka kutipa',
    refreshing: 'Artefactoaka kutipaña...',
    indexing: 'Jichha session artefactoaka indexaña',
    tabAll: 'Kuna',
    tabImages: 'Retratoaka',
    tabFiles: 'Archivoaka',
    tabLinks: 'Enlaceaka',
    noArtifactsTitle: 'Artefactoaka man qhawana',
    noArtifactsDesc: 'Generado retratoaka y archivo salidaaka aka qhawasqañasa sessionaka produciwa',
    failedLoad: "Wawankus kama q'illtäwäk",
    openFailed: "Kulltäwäk kama q'illtäwäk",
    itemsImage: 'Rikuchawakuna',
    itemsLink: 'Linkikuna',
    itemsFile: 'Archivokuna',
    itemsGeneric: 'Yachaykuna',
    zero: '0',
    colTitleLink: 'Linki sutipa',
    colTitleFile: 'Suti',
    colTitleDefault: 'Titulo / suti',
    colLocationLink: 'URL',
    colLocationFile: 'Uta',
    colLocationDefault: 'Kiwi',
    colSession: 'Sesión',
    kindImage: 'Rikuchawa',
    kindFile: 'Archivo',
    kindLink: 'Linki',
    chat: 'Chata',
    copyUrl: 'URL-ta copiar',
    copyPath: 'Uta-ta copiar',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Iru ${itemLabel} página ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Naya sesion',
      skills: 'Yatiqañanakasa',
      messaging: "Ch'amaña",
      artifacts: 'Artefactos'
    },
    searchAria: 'Sesiynakax qhalltaña',
    searchPlaceholder: 'Sesiynakax qhalltaña…',
    clearSearch: 'Qhalltaña phisqaña',
    results: "Ch'usaqanakasa",
    pinned: 'Wichhita',
    sessions: 'Sesiynakasa',
    cronJobs: "Cron p'eyanaka",
    groupAriaGrouped: "Sesiynakas ukhamaraki listata ch'amaña",
    groupAriaUngrouped: 'Sesiynakas workspace-rupu grupptaña',
    showProjects: "Proyectos ch'amaña",
    showSessions: "Sesiynakas ch'amaña",
    groupTitleGrouped: 'Sesiynakas gruppta phisqaña',
    groupTitleUngrouped: 'Workspace-rupu grupptaña',
    allPinned: "Ukanaka wichhitata. Ch'amaña wichhitata phisqañani recentes-ru.",
    shiftClickHint: "Shift-click ch'amañaru wichhitata",
    noWorkspace: 'Workspace jahisa',
    noProject: 'Janiw proyecto utjkiti',
    projectEmpty: 'Janiw sesionanakax utjkiti',
    noSessions: 'Janiw sesionanakax utjkiti',
    projects: {
      sectionLabel: 'Proyectonaka',
      newButton: 'Machaq proyecto',
      createTitle: 'Machaq proyecto',
      createDesc: 'Mä llamkawi chiqa sutichaña ukat mä jan ukax aski carpetanaka yapxaña.',
      renameTitle: "Proyecto sut mayjt'ayaña",
      addFolderTitle: 'Carpeta yapxaña',
      namePlaceholder: 'Uñanchawi: Skunkworks',
      foldersLabel: 'Carpetanaka',
      ideaLabel: "Amuyt'awi",
      ideaPlaceholder: "Kuna amuyt'awis aka proyecto? (IDEA.md ukaruw qillqata)",
      ideaGenerate: "Amuyt'awi luraña",
      ideaGenerating: 'Luraski…',
      ideaShuffle: "Plantillanaka mayjt'ayaña",
      noFolders: 'Janiw carpetanakax yapxatäkiti.',
      addFolder: 'Carpeta yapxaña',
      primaryBadge: 'Ñawpaq',
      removeFolder: 'Apsuña',
      create: "Uñt'ayaña",
      menu: "Proyecto ch'amampi",
      menuRename: 'Suti qhalltaña',
      menuAppearance: 'Pachakaña',
      noColor: "Ch'iyara manqha",
      menuAddFolder: 'Carpeta qalltaña',
      menuSetActive: "Ch'amampi qhalltaña",
      menuDelete: 'Janqhaña',
      reveal: 'Carpetampi qhawana',
      copyPath: "Ruta ch'amaña",
      removeFromSidebar: "Sidebar-mpi ch'amaña",
      createFailed: "Proyecto uñt'ayani manqha",
      staleBackend:
        "OpenAmer backend qhalltaña proyecto uñt'ayapxañani — backend-ka desktop app-ka qhipa (Settings → Updates → Backend).",
      deleteConfirm: 'Uka OpenAmer-mpi proyecto qallqtaña janqhaña. Files, git repos, worktrees manqha qhipa.',
      startWork: 'Worktree qhipa',
      newWorktreeTitle: 'Worktree qhipa',
      newWorktreeDesc: 'Worktreepi branch-s sutichaña.',
      branchPlaceholder: 'Ukañ: my-feature',
      baseBranchPlaceholder: 'Branch-ka sartaña…',
      baseBranchNone: 'Branch-ka manqha',
      startWorkFailed: 'Worktree qhanañataki',
      convertBranch: "Rama mayjt'aya…",
      convertBranchTitle: "Rama mayjt'aya",
      convertBranchDesc: "Ramas uñacht'aya, ukax worktree qhanaña rama munasqañani.",
      convertBranchPlaceholder: 'Ramas yatiña…',
      convertBranchInstead: "Jiwasa rama mayjt'aya",
      branchOpenExisting: "uñacht'aya",
      branchSwitchHome: "uta mayjt'aya",
      branchCreateWorktree: 'worktree qhipa',
      branchesLoading: 'Ramas apaña…',
      noBranches: 'Ramas qhawqha',
      removeWorktree: 'Worktree qhipaña',
      removeWorktreeFailed: 'Worktree qhipañataki (cambios uncommitted?)',
      removeWorktreeConfirm:
        "Git-ru qhipaña (worktree directori qhipaña; rama jayp'uña), ukax sidebar-ru lane ch'amaña worktree disk-ru jayp'uñani.",
      removeWorktreeDirty:
        "Aka worktree uncommitted cambios jayp'uwa. Fuerza-qhipaña (cambios qhipaña), ukax lane ch'amaña disk-ru jayp'uñani.",
      forceRemove: 'Fuerza qhipaña',
      back: 'Proyectos nayra',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Abrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar sesiones de ${label}`
    },
    loading: 'Apaña…',
    loadMore: 'Mayaqi apaña',
    row: {
      pin: "T'ikacha",
      unpin: "Janiw ch'amakaña",
      copyId: 'ID yapxana',
      export: 'Jichhapxana',
      branchFrom: 'Sayaña',
      rename: 'Sutichaña',
      archive: 'Qhipaqaña',
      newWindow: 'Maya wentana',
      hideTabBar: 'Tab bar amuyana',
      openInNewTab: "Maya pestañaru uñt'ayaña",
      openInSplit: "Ch'allañaru uñt'ayaña",
      copyIdFailed: 'Session ID yapxana man qhilla',
      sessionActions: 'Session amuyu',
      sessionRunning: 'Session sarnaqä',
      needsInput: 'Jumax ruphayiri',
      waitingForAnswer: 'Jumax pasañapx kawkïña',
      finishedUnread: 'Wañchha — jan akta',
      backgroundRunning: "Ch'ama uru sarnaqä",
      renamed: 'Sutichaña wañchha',
      renameFailed: "Sutichaña ch'alla",
      renameTitle: 'Session sutichaña',
      renameDesc: "Uta kullakuchiy titulun yatayachiy. Ch'ustari kullakuchiy.",
      untitledPlaceholder: 'Sin titulun kullaka',
      ageNow: 'Jäsa',
      ageDay: "K'ama",
      ageHour: 'Wacha',
      ageMin: "Mink'a",
      actionsFor: title => `Acciónaka ${title}ru`,
      handoffOrigin: platform => `Entregado desde ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      untitledChat: id => `Ch'amaña ${id}`
    },
    dateDivider: {
      today: "Kunan p'unchaw unay",
      yesterday: "Qayna p'unchaw",
      thisWeek: 'Kunan wiñi unay',
      lastWeek: 'Qayna wiñi',
      thisMonth: 'Kunan qhilla unay'
    },
    noMatch: query => `No hay sesiones que coincidan con “${query}”.`,
    newSessionIn: label => `Nueva sesión en ${label}`,
    showMoreIn: (count, label) => `Mustra ${count} más en ${label}`,
    loadCount: step => `Karga ${step} más`
  },
  composer: {
    speaking: 'Qhapaxaña',
    transcribing: 'Qillqañataki',
    thinking: 'Yatiña',
    muted: "Ch'amawa",
    listening: "Ist'aña",
    muteMic: "Micrófono ch'amata",
    unmuteMic: "Micrófono ch'ama qhipata",
    stopListening: "Ist'aña katista yatiyapxita",
    stopShort: 'Katista',
    endConversation: "Qhapaxa uñacht'aya katista",
    endShort: 'Qhipata',
    stopDictation: 'Dictado katista',
    transcribingDictation: 'Dictado qillqañataki',
    voiceDictation: 'Qhapaxa dictado',
    speakReplies: "Ch'ama jichhapxa",
    stopSpeakingReplies: "Ch'ama jichhapxa katista",
    lookupLoading: 'Sartañapxi…',
    lookupNoMatches: 'Janiw ukataki.',
    lookupTry: 'Ñapxita',
    lookupOr: 'Uka',
    commonCommands: "Uñt'aya lupitaki",
    hotkeys: 'Phisphitañataki',
    helpFooter: "Qallta panela qhaptaña · ch'ama ch'amaña",
    commandDescs: {
      '/help': 'Qallta lupitaki nayra + phisphitañataki',
      '/clear': 'Qallta sesionta qhaptaña',
      '/resume': 'Sesionta qhipa qhaptaña',
      '/details': 'Transcripción detalle nivel controlaña',
      '/copy': "Selección ukat janiw asistente mensaje uñt'aya",
      '/quit': "OpenAmer ch'amaña"
    },
    hotkeyDescs: {
      'composer.mention': 'Archivos, carpetas, urls, git yatiña',
      'composer.slash': 'Slash comandos paleta',
      'composer.help': "Aka yati qhawana (ch'amañataki)",
      'composer.sendNewline': 'Aruña · Shift+Enter qallta línea',
      'composer.sendQueued': 'Qhipa turno cola aruña',
      'keybinds.openPanel': 'Qallta teclado atajos',
      'composer.cancel': "Popover ch'amaña · ejecución ch'amaña",
      'composer.history': 'Popover / historial cikluña'
    },
    attachUrlTitle: "URL ch'amptaña",
    attachUrlDesc: 'OpenAmer página qhaptaña aka turno contextotaki.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL completa ukataki, ukaxa',
    attach: 'Añachi',
    attachmentOnly: 'Añachiri turno',
    emptyTurn: "Ch'usa turno",
    editingInComposer: 'Composer-ru qillqancha',
    editingQueuedInComposer: 'Composer-ru qillqancha cola-ru turno',
    queueEdit: 'Qillqaña',
    queueSendNext: 'Jichha',
    queueSend: 'Aparaña',
    queueDelete: 'Janqhaña',
    queueResume: 'Kutipa',
    queueResumeTip: "Stop-ru kutt'ancha — cola-ru turnukapa aparaña kutipa",
    queueStuckTitle: 'Cola-ru mensaje jan aparancha',
    queueStuckBody: 'Cola-ru turno jan aparancha. Jichhapuni cola-ru — aparaña yatxata.',
    previewUnavailable: 'Previsualización jan qhawqha',
    dictating: 'Willakachancha',
    preparingAudio: 'Audio yatiqañcha',
    speakingResponse: 'Respuesta willakachancha',
    readingAloud: "Uñt'ayaqañcha",
    themeSuggestions: 'Escritorio-ru tema sujerencias',
    snippets: {
      implementationPlan: {
        description: "Código qhipa ch'amaki janiw utjiri, diff ch'amaki janiw ukax utji.",
        text: "Plan implementación ch'amaki qhipa, código ch'amaki janiw ukax utji.",
        label: "Jich'asiña plan"
      },
      explainThis: {
        label: 'Yatiqaña',
        description: "Código aka qhawana uñt'ayañani, archivos principales ukar uñt'ayañani.",
        text: "Aka qhawana uñt'ayañani, archivos principales ukar uñt'ayañani."
      },
      codeReview: {
        label: 'Kodu revisa',
        description: "Ukaman changanakax audita, ukhamanakax, ch'ixi ukañakax, mana pruebaq qhipasiña.",
        text: "Jich'awi ukaman kuduyakax, ukhamanakax, mana pruebaq qhipasiña."
      }
    },
    message: 'Runa yati',
    placeholderStarting: 'OpenAmer qallarichispa...',
    placeholderReconnecting: 'OpenAmer yana katarqispa…',
    placeholderFollowUp: 'Qati yati apachiy',
    startVoice: 'Awa qillqa kullakuchiy',
    queueMessage: 'Runa yati punkuta apachiy',
    steer: 'Kunan purichka tantachiy',
    stop: 'Islariy',
    send: 'Apachiy',
    noMatchingThemes: 'Mana tematikak qhawasirasiña.',
    themeTryPre: 'Jan',
    themeTryPost: '.',
    attachLabel: "T'ikriri",
    files: 'Arkivunak…',
    folder: 'Karpeta…',
    images: 'Imaxenak…',
    pasteImage: 'Imaxen janthaki',
    promptSnippets: "Jich'awi jik'asiñak…",
    tipPre: "Jich'awi: jiska",
    tipPost: "arkivukax jik'asiñanakax jisk'a.",
    snippetsTitle: "Jich'awi jik'asiñak",
    snippetsDesc: "Jich'awi jisk'ata uñt'asiña kompositorax janthaki.",
    dropFiles: "Arkivunak t'ikriri janthaki.",
    dropSession: "Ch'atakax linku janthaki.",
    wakingProfile: profile => `Despertando ${profile}…`,
    newSessionPlaceholders: [
      "Kuna uñt'ayasta?",
      'OpenAmerru tarea ukhamawa',
      "Kuna qam ch'amampi?",
      'Kuna munasqañani qillqawi',
      "Kuna uñt'ayasta?",
      'Kunataw preguntawa',
      "Mawk'arañama objetivo ukhampi"
    ],
    followUpPlaceholders: [
      'Seguimiento ukhamawa',
      'Más contexto yapa',
      'Solicitud yatiqawi',
      'Kuna qhipa?',
      'Jichhapuni',
      'Más allata apawi',
      'Ajustawi uka jichhapta'
    ],
    queued: count => `${count} Qillqaña`,
    queuedPaused: count => `${count} Qillqaña — sayt'aña`,
    attachments: count => `${count} anatawi${count === 1 ? '' : 's'}`,
    previewLabel: label => `Uñt'ayaña ${label}`,
    couldNotPreview: label => `Mana vista previa ${label}`,
    removeAttachment: label => `Qhipawi ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Laboratorio de prompts',
      description: 'Busca, navega por temas o guarda tus propios prompts.',
      searchPlaceholder: 'Buscar prompts',
      saved: 'Prompts guardados',
      savedEmpty: 'Todavía no hay prompts guardados',
      topicsTitle: 'Temas',
      showLess: 'Mostrar menos',
      showMore: 'Mostrar más',
      filterAll: 'Todos',
      filterCore: 'OpenAmer',
      filterOwn: 'Míos',
      empty: 'Ningún prompt coincide',
      emptyHint: 'Elige otro tema o borra la búsqueda.',
      newPrompt: 'Nuevo prompt',
      newPromptTitle: 'Título',
      newPromptBody: 'Texto del prompt con [marcadores]',
      savePrompt: 'Guardar prompt',
      cancelPrompt: 'Cancelar',
      bookmark: 'Añadir a marcadores',
      unsavePrompt: 'Quitar marcador',
      removePrompt: 'Eliminar prompt',
      suggestedByCore: 'Sugerido por OpenAmer',
      createdByYou: 'Creado por ti',
      insertHint: 'en un prompt lo inserta en el compositor',
      topics: {
        analyze: 'Analizar',
        ask: 'Kikich',
        assist: 'Yanapa',
        followUp: 'Qullara',
        code: 'Kodo',
        create: 'Kamay',
        edit: 'Wiri',
        learn: 'Yachay',
        optimize: 'Allinyar',
        personalize: 'Kullakay',
        prepare: 'Qayna',
        troubleshoot: 'Manta'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Kullanta AI-yanapa análisis manu análisis [purpose] ukhuri: kamañchaki, yatiri q'ama, may método graq k'ay caso ukhuri.",
          title: 'Kullanta AI manu análisis'
        },
        'compare-options': {
          body: "Willa [Option A] may [Option B] pro y cons [project] ukhuri kamañchaki kullaka, chaymanta wich'ana may sapaq sïta.",
          title: 'Kullanta A y B opciones'
        },
        'compare-history': {
          body: "Kullanta [projects or approaches] [time range] ukhuri kamañchaki, chaymanta wich'ana lessons may wich'aqta.",
          title: 'Kullanta kullaka kamañchaki'
        },
        'summarize-differences': {
          body: "Willa may q'illqa [tool 1] may [tool 2] [use case] ukhuri kamañchaki tabla: capacidad, costo, esfuerzo, riesgo.",
          title: "Willa may q'illqa herramientas kamañchaki"
        },
        'root-cause': {
          body: "Analiza [symptom] chaymanta apu causa q'ama sïta churay. Kama hipótesis ukhuri sïta q'illqa may falsificana.",
          title: "Apu causa q'ama sïta churay"
        },
        'measure-claim': {
          body: "Naya [claim]. Q'illqa medición exacta may prueba o refuta, chaymanta ejecutar chay número willa.",
          title: 'Afirmación ukhuri medición ukhuri mayru churay'
        },
        'clarify-scope': {
          body: "Qama [task] ruwachayta, kikichme kimsa questions may respuestas diseño ukhuri más k'ayta.",
          title: "Qama q'illqayta q'illqa"
        },
        'challenge-assumptions': {
          body: 'Lista kullakuy sata [area] maymasi. Marka chaymanta qhawayasqa, chaymanta yuyasqa.',
          title: 'Pakasqa maymasikuna quriy'
        },
        'whats-missing': {
          body: "Imayna kulluni [goal] ruwayasqa nispa? Chaymanta wakiichiy, test, doc, error handling k'ayk'akunata apachiy.",
          title: 'Imayna kulluni'
        },
        'decision-record': {
          body: 'Qillqa [decision] sata: marana, samasqa opciones, akllay, chaymanta watiqan, imayna kulluni.',
          title: 'Qillqa akllay qillqata'
        },
        'second-opinion': {
          body: "Qullay manq' qhawaycha sarta kachay [plan or code]. Imaypi mayna khipa llaqtaq, imayna allin q'illu chaymanta?",
          title: 'Maya qhawayta apachiy'
        },
        'plan-my-day': {
          body: "Kay proyecto k'ayk'a llamk'ayta yachayta apachiy, k'ayk'a llamk'ayta kunan.",
          title: "Kunanmanta llamk'ayta qillqa"
        },
        'summarize-thread': {
          body: "Kay rimasqa willay: akllay, k'ayk'a tapuya, imayna watiqan. 150 simi ukh qillqa.",
          title: 'Kay rimasqa willayta willay'
        },
        'draft-reply': {
          body: '[message] sata kullay willayta qillqa: pisi, chiqap, yuyay mana. Paykunamanta imayna kulluni apachiy.',
          title: 'Kullay willayta qillqa'
        },
        checklist: {
          body: '[goal] sata ñiqi checklistta ruway: sapa item sata chuqanchi qhaway, mana wakiichiy mana ruwayasqachu.',
          title: 'Kayta checklistta ruway'
        },
        'meeting-notes': {
          body: "Kay qillqakunata llamk'ayta ruway: llamk'ayta qhaway, watiqan, chaymanta kulluni mana akllayta apachiy.",
          title: "Qillqakunata llamk'ayta ruway"
        },
        'resume-work': {
          body: 'Kay proyecto kunan estado qhaway, imaypi mayna samay, imayna chaymanta qhawayasqa, imayna watiqan apachiy.',
          title: 'Maypi samay chaymanta kachay'
        },
        'find-open-todos': {
          body: "Kay proyecto TODO, FIXME, pisi ruwayasqa codepathkuna huntay, chaymanta k'ayk'a churay riskman k'aykipa rankeay.",
          title: "K'ayk'a quriy"
        },
        'recap-session': {
          body: '[topic] sata qhipa kullaku willay: diskpi imayna tikray, imayna yuyasqa, imayna wakiichiy.',
          title: 'Qhipa kullaku willay'
        },
        'catch-up-changes': {
          body: 'Kay repositorio [date or commit] qhipa imayna tikrayta quriy, chaymanta comportamiento tikrayta refactoring, formatimanta apartay.',
          title: "Cambyachäwinakax uñt'añäni"
        },
        'restore-context': {
          body: "Nayrax [task] ukhampiw repo uñt'añäni ukatxa notanaka: kunasa utjï, kunsat t'aqt'añäni, ukatxa kunasa jach'a jach'añäni.",
          title: "Nayrax uñt'añäni"
        },
        'code-review': {
          body: "Kunanakax jach'añäni, kunakax jach'añäni ukatxa kunakax jach'añäni uñt'añäni. Jach'añäwinakax uñt'añäni, archiw ukatxa linia.",
          title: "Código uñt'añäni"
        },
        'implementation-plan': {
          body: "Código uñt'añäniyäxa jach'a plan uñt'añäni: archinakax, cambyachäwinakax, riskonakax, ukatxa kunasa uñt'añäni.",
          title: 'Phuqhachañ amtawi'
        },
        'explain-this': {
          body: "Kunsat utjï uñt'añäni ukatxa archinakax uñt'añäni: entry point, data flow, ukatxa kunasa jach'a jach'añäni.",
          title: "Código uñt'añäni"
        },
        'write-tests': {
          body: "Testonakax uñt'añäni, ukatxa jach'a jach'añäni. Run ukatxa output uñt'añäni.",
          title: "Testonakax uñt'añäni"
        },
        'find-bug': {
          body: "Kunsat [symptom] utjï uñt'añäni. Hypothesis uñt'añäni, ukatxa measurement uñt'añäni, ukatxa código cambyachañäni.",
          title: "Bug uñt'añäni"
        },
        'tighten-diff': {
          body: "Cambyachäwinakax jach'a jach'añäni. Kunakax jach'a jach'añäni ukatxa kunasa uñt'añäni.",
          title: "Diff jach'a jach'añäni"
        },
        'scaffold-feature': {
          body: "Scaffold [feature] uñt'añäni: data model, entry point, testonakax ukatxa docs. Archinakax uñt'añäni.",
          title: 'Feature scaffold'
        },
        'write-readme': {
          body: "README uñt'añäni: kunasa utjï, kunsat run, kunsat uñt'añäni, ukatxa kunasa jach'a jach'añäni.",
          title: "README uñt'añäni"
        },
        'api-endpoint': {
          body: "Endpoint uñt'añäni [resource]: route, validation, error cases ukatxa testonakax. Pattern uñt'añäni.",
          title: "Endpoint uñt'añäni"
        },
        'ui-component': {
          body: "Build [component] uñt'añäni: states loading, empty, error ukatxa full, ukatxa keyboard access.",
          title: 'UI component build'
        },
        'sample-data': {
          body: "Sample data uñt'añäni [entity]: 20 rows ukatxa edge cases uñt'añäni.",
          title: "Sample data uñt'añäni"
        },
        'rename-across': {
          body: "[old name] uka sutit [new name] sutitkamut juk'ampiw maynïki, jach'a t'antanakapampi, qillqatawipampi, config-ampi. Maynïki uka listat sutit yanapaxa.",
          title: 'Sutit maynïki codebase-na'
        },
        'extract-function': {
          body: "Extract [block] uka sutit function-man, jach'a t'antanakampi. Maynïkiwa uka suti kawkiruw",
          title: 'Extract function'
        },
        'migrate-api': {
          body: "Migrate [call site] uka [new API]-man. Maynïkiwa uka behaviour difference-na, jach'a t'antanakampi.",
          title: 'Migrate new API-man'
        },
        'update-deps': {
          body: "Update [dependency] uka juk'amp compatible version-man, check-naka run-asit, report-asit kawkiruw juk'amp broken-wa diff-ampi.",
          title: 'Wakisiwinak machaqar tukuy'
        },
        'format-pass': {
          body: "Run formatter [path]-na separate commit-man, juk'amp readable-aki. Prove-asit diff-wa formatting-akiwa.",
          title: 'Formateador ukaki sarawi'
        },
        'tour-codebase': {
          body: "Codebase-na reading tour-na: juk'amp five files-na, right order-na, maynïki sentence-ampi.",
          title: 'Tour codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] uka [related thing]-ampi, maynïki worked example-ampi, maynïki trap-ampi.',
          title: 'Teach me concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] uka kawkiruw enters system-na, kawkiruw stored-wa rendered-wa. Name-asit file-ampi function-ampi.',
          title: 'Trace data flow'
        },
        'quiz-me': {
          body: "Quiz me [topic]-na five questions-ampi, juk'amp hard-aki, explain-asit kawkiruw miss-wa.",
          title: "Jiskt'am"
        },
        'reading-list': {
          body: 'Short reading list [topic]-na: primary sources-na, maynïki answers-ampi, kawkiruw janiw answers-wa.',
          title: 'Curate reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] uka top three costs-na numbers-ampi. Change-asit janiw measurement-wa repeated-wa.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Cut token cost [prompt or request]-na half-man, janiw losing-wa parts-na. Show-asit before-ampi after-ampi.',
          title: "Token chanincha jisk'achay"
        },
        'cache-plan': {
          body: 'Design cache [call]-na: key, invalidation, staleness risk, test-ampi prove-asit stale read janiw happen-wa.',
          title: 'Cache yapatayaña'
        },
        'query-tuning': {
          body: "[query] yurañta kullayaña, plan yapaqanchi yapaqinchi kullayaña. Arí plan mana k'unchay, kullayaña uta qillayaña.",
          title: "Query k'aytayaña"
        },
        'bundle-size': {
          body: "Yachayaña imarayku [bundle] [size] yuraqinchita wuchiyaña, k'uncha watañ mana k'unchay. Ch'iqt'a t'inkita ch'iqt'ayaña.",
          title: "Bundle ch'iqt'ayaña"
        },
        'set-tone': {
          body: 'Kaymanta qayna paya [tone, e.g. blunt and short] saphi kullayaña. Code y commit Inglishchi kullayaña.',
          title: 'Saphi kullayaña'
        },
        'set-format': {
          body: "Qillayaña qhipa qayllapi, wataqillata k'ayllata sapaq k'ayllata. Mana qayllapa, mana qhipa suma.",
          title: 'Qillayaña forma kullayaña'
        },
        'define-boundaries': {
          body: "Kay wank'ana kay proyecto uta yatayaña: wataqillata [do this], mana qillay [do that]. Wank'ana mana yichapayaña.",
          title: "Yapayaña y mana yapayaña k'aytayaña"
        },
        'remember-context': {
          body: "Kayta wataq yatayaña: [fact]. Kayta qayna kullk'ana uta kullayaña mana yichapayaña.",
          title: 'Kay wataq yatayaña'
        },
        'explain-my-style': {
          body: "Nit'a qillakunata yatqayaña, llapan kunkatanki pacha ch'awt'ayaña, ch'awt'aqkama llapan imayna k'aytayaña.",
          title: "Nit'a kunkatayna yatqayaña"
        },
        'release-checklist': {
          body: "[version] uta willay checklist qillayaña: imarayku ch'iqt'asqa, imarayku apachisqa, imarayku willayqa, rollback trigger.",
          title: 'Willay checklist'
        },
        'migration-plan': {
          body: "[change] uta migration plan qillayaña: paqaritakuna, imarayku iskay k'ayllapi kullaw, imarayku sapaq taklla ch'iqt'ayaña.",
          title: 'Jaqukipawi amtawi'
        },
        'test-plan': {
          body: "[feature] uta test plan qillayaña: wataqillata imayna, sapaq k'ayllata sapaq test, imarayku qayllapi qillayaña.",
          title: "Yant'awi amtawi"
        },
        'risk-register': {
          body: "[plan] uta riesgo qillayaña: k'ayllata, ch'iqt'ayata, sapaq yuraqinchi signal.",
          title: 'Riesgo registro'
        },
        'rollback-plan': {
          body: "[change] uta rollback plan qillayaña: qayllapa paqaritakuna, imarayku datos wataq kuman, imarayku rollback kullay saphi ch'iqt'ayaña.",
          title: "Kutt'ayiwi amtawi"
        },
        'debug-repro': {
          body: "Uñstayam [bug] jisk'acha uñacht'ayawi, ukat jan wakisiña uñacht'ayam. Jan allichamti uñacht'ayawi chiqapañkama.",
          title: "Uñacht'ayawi uñstayam"
        },
        'read-stacktrace': {
          body: 'Aka stack trace ullam, jiwasanki nayrïr frame suticham, ukat uka pachana code kunjamsa estado jikxatasi uka arsum.',
          title: 'Stack trace ullam'
        },
        'flaky-test': {
          body: "[test] kunats jan chiqapa uka yatxatam: ¿pachasa, estado compartido, jan ukax ambiente? Uñacht'ayawi qillqam, ukat kunats utji uka allicham.",
          title: 'Jan chiqapa test allicham'
        },
        'env-diff': {
          body: '[thing] wakisiña ambiente, ukat jan wakisiña ambiente uñakipam: versiones, thakhinaka, ambient variable, permisos.',
          title: 'Ambientenaka uñakipam'
        },
        'recover-state': {
          body: "Aka estado jan wakisi: [symptom]. Kuna kunas juk'ampi chiqapa uka yatxatam, imant'am, ukat maya maya uñakipañ thakhi allicham.",
          title: "Jan wakisi estado kutt'ayam"
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    running: 'Sarata',
    stop: "Ch'amaki",
    dismiss: 'Janiw qhipaña',
    coding: {
      title: "Ch'ama qhana",
      noBranch: 'Rama janiw',
      detached: "Ch'alla",
      clean: "Q'ipiri",
      review: "Uñt'ayaña",
      close: 'Sarana',
      openChanges: "Cambios uñt'ayaña",
      openFile: "Archivo uñt'ayaña",
      stage: 'Etapa',
      unstage: 'Desetapa',
      stageAll: 'Todo etapa',
      viewAsTree: "Uñt'ayañataki",
      viewAsList: 'Qillqañataki',
      revert: 'Kutipa',
      revertAll: 'Kutipa aka',
      revertConfirm: "Janiw ukax churatawi qillqanaka janiw kutipañani? Jach'a jan kutipañataki.",
      revertAllConfirm: "Janiw ukax churatawi qillqanaka aka janiw kutipañani? Jach'a jan kutipañataki.",
      staged: 'Churata',
      noChanges: "Janiw ch'ama",
      notRepo: 'Git repositoriw jan',
      noDiff: 'Janiw diff ukaruxa',
      scopeUncommitted: 'Jan commitirwa',
      scopeBranch: 'Rama',
      scopeLastTurn: "Jayp'u vuelta",
      commit: 'Commiti',
      commitAndPush: 'Commiti & Push',
      generateCommitMessage: 'Commiti chaski qillqaña',
      stopGenerating: 'Jan qillqañataki',
      createPr: 'PR qillqaña',
      openPr: "PR uñt'ayaña",
      ghMissing: "GitHub CLI (gh) uñstayam, PRs jist'añataki qillqantam",
      agentShip: "OpenAmer ukur PR jist'aña mayim",
      agentShipPrompt:
        "Jichha mayjt'awinaka uñakipam, sut'i conventional-commit qillqampi commit luram, rama push luram, pull request jist'am.",
      newBranch: 'Machaq rama',
      worktrees: "Llamk'aña quqanaka",
      changed: count => `${count} Waliwa`,
      ahead: count => `${count} Nayra`,
      behind: count => `${count} Qhipa`,
      commitPlaceholder: 'Yatiyawi (⌘↵ churañataki)',
      branchOffFrom: base => `Nueva rama ${base} ch'amampi`,
      switchTo: branch => `Cambia ${branch}ru`,
      switchFailed: branch => `Mana cambia ${branch}ru`
    },
    background: count => `${count} Uñt'aya`,
    subagents: count => `${count} Ch'ama apnaq${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tareaka ${done}/${total}`,
    exit: code => `salida ${code}`
  },
  updates: {
    stages: {
      idle: 'Wakichasiskasin…',
      prepare: 'Wakichasiskasin…',
      fetch: 'Apasiskasin…',
      pull: "Juk'ampi…",
      pydeps: 'Tukuyasiskasin…',
      update: 'OpenAmer jaltayasiskasin…',
      rebuild: 'Desktop app wasitat lurasiski…',
      restart: 'OpenAmer wasitat qalltasiski…',
      done: 'Jaltawi tukuyata',
      manual: 'Terminalmat jaltayam',
      guiSkew: 'Desktop app jaltayam',
      error: "Jaltawi sayt'ata"
    },
    checking: 'Jaltawinaka thaqhasiskasin…',
    checkFailedTitle: 'Jaltawinaka jan uñakipkañati',
    tryAgain: "Wasitat yant'am",
    notAvailableTitle: 'Actualizacióniwa manqha',
    unsupportedMessage: "Aka OpenAmer versionaka app chikaw ch'amakiwa manqha",
    connectionRetry: 'Conexión yatxataña yatiña janiw kawkichaña',
    latestBody: "Juma ch'amakiwa versionaka sarnaqaña",
    latestBodyBackend: "Backend ch'amakiwa versionaka sarnaqaña",
    allSetTitle: 'Juma yuspachaña',
    availableTitle: "Ch'ama actualización aka",
    availableBody: "Ch'ama OpenAmer versionaka install chikaw yuspachaña",
    availableTitleBackend: 'Backend actualización aka',
    availableBodyBackend: "Ch'amaq OpenAmer backend uñt'aya versionaka install chikaw yuspachaña",
    availableBodyNoChangelog: "Ch'amaq versionaka yuspachaña. Release notes install tipo chikaw manqha",
    updateNow: "Ch'amakiwa kunana",
    maybeLater: 'Kunaqäspa qhiparuta',
    manualTitle: "Terminal chikaw ch'amakiwa",
    manualBody:
      "Juma command line chikaw OpenAmer install qhaqya, ch'amakiwaka ukax sarnaqaña. Aka terminal chikaw ch'amaña:",
    manualPickedUp: "OpenAmer ch'ama versionaka qhawana sarnax qhiparuta",
    guiSkewTitle: "Desktop app ch'amakiwa",
    guiSkewBody:
      "Backend ch'amakiwa, aka desktop app package ch'amakiwa manqha. OpenAmer desktop app (AppImage / .deb / .rpm) ch'amakiwa janiw install qhiparuta",
    copy: 'Copiar',
    copied: 'Copiado',
    done: 'Wali',
    applyingBody:
      'OpenAmer actualizador ukax chikixa chikipxata, wali chikixa OpenAmer ukarux sarnaqä. Janiw OpenAmer ukarux sarnaqä actualización chikipxatapx.',
    applyingBodyBackend:
      "Backend remoto actualización apnaqä, restart chikipxata. OpenAmer ukarux uñt'ayañataki backend jaqha.",
    applyingClose: "Ventana ukax ch'ama actualización chikipxatapx, OpenAmer ukarux sarnaqä.",
    errorTitle: "Actualización ukax ch'ama wali",
    errorBody: "Janiw ch'inch'a — janiw ch'ama. Kunas nayraxisma.",
    notNow: 'Janiw kunas',
    applyStatus: {
      preparing: "Backend actualizt'a…",
      pulling: "Backend actualizt'a…",
      restarting: 'Backend restart chikipxata actualización apnaqä…',
      notAvailable: 'Actualización backend ukarux janiw chikipxata.',
      failed: "Backend actualización ukax ch'ama.",
      noReturn: "Backend jaqha janiw sarnaqä. Actualización ukax ch'ama wali — backend host ukarux yati."
    },
    appErrors: {
      updateLocked:
        "Actualización ukax ch'ama: OpenAmer ventana chikixa terminal openamer chikixa install ukarux mañt'a. Ch'ama qhipa nayraxisma.",
      updateFailed: "Actualización ukax ch'ama wali. Janiw ch'inch'a — janiw ch'ama. Kunas nayraxisma."
    },
    moreChanges: count => `+ ${count} más cambio${count === 1 ? '' : 's'} incluido.`
  },
  install: {
    stageStates: {
      pending: 'Kunataki',
      running: "Instalart'a",
      succeeded: 'Wali',
      skipped: 'Saltarat',
      failed: "Ch'ama"
    },
    probeError: "Aka OpenAmer gateway-waña ch'amaki.",
    identityProvider: 'juma identity provider',
    authTitle: "Ch'amakaña",
    authSignedIn: 'Navegador-wa sign-in waraqi.',
    connected: 'Kunkaña',
    signIn: "Uñt'ayaña",
    enterUrlFirst: "Gateway URL-wa uñt'ayani.",
    signInIncomplete: "Sign-in ventana-wa naqapi ch'amakaña waraqipax janiraki.",
    tokenTitle: 'Sesión token',
    tokenDesc: "K'acha session token remote gateway .env file-chama.",
    pasteSessionToken: "K'acha session token",
    incompleteSignInTest: "Uñt'ayaña naqapi aka OAuth-gated gateway-wa test.",
    incompleteTokenTest: "Uñt'ayaña session token naqapi aka gateway-wa test.",
    testConnection: 'Kunkaña test',
    applyRemote: 'Chura y kunkaña',
    backToSetup: 'Qhipa',
    failedTitle: "Instalación ch'amaki",
    settingUpTitle: 'OpenAmer Agent configurando',
    finishingTitle: 'Waraqi',
    failedDesc:
      "Instalación paso-wa ch'amaki. Windows-wa, aka OpenAmer CLI u desktop instance correr-wa ch'amaki. OpenAmer instances correr-wa janiraki, qhipa retry. Detalles abajo u desktop log-wa transcript completo-wa ch'amaki.",
    activeDesc:
      'Aka jun chhantasiwi qillqañatakiwa. OpenAmer instalador ukax dependencies-niykiw download-ntañatakiwa, makinanki configurar-ntañatakiwa. Jichha qillqañanakax aka paso-ni jump-ntañatakiwa.',
    fetchingManifest: 'Instalador manifest-ni obtención-ntañatakiwa...',
    error: "Ch'ijchha",
    hideOutput: "Instalador output-ni ch'amtaña",
    showOutput: "Instalador output-ni uñt'ayaña",
    noOutput: 'Jichhawa output-ni janiw.',
    cancelling: 'Cancel-ntañatakiwa...',
    cancelInstall: 'Instalación cancel-ña',
    transcriptSaved: 'Completo transcript guardado-wa',
    copiedOutput: 'Copiado-wa!',
    copyOutput: 'Output-ni copiar-ña',
    reloadRetry: 'Recargar-ña y retry-ña',
    oneTimeTitle: 'OpenAmer mä kuti instalación wakisi',
    installCommand: 'Instalación kamachi',
    copyCommand: 'Kamachi copiaña',
    viewDocs: 'Instalación documentos uñjaña',
    installTo: 'Kawjaru instalará',
    retryAfterRun: "Nayax apnaqawayta -- mayamp yant'aña",
    setupChoiceTitle: 'OpenAmer Desktop wakichaña',
    setupChoiceDesc:
      "Aka app mä OpenAmer gateway jumax apnaqta ukaru qhantayaña, jan ukax aka computadorana OpenAmer local uñt'ayaña.",
    connectExistingTitle: 'Utjiri OpenAmer ukaru qhantayaña',
    connectExistingShort: 'Utjiri qhantayaña',
    connectExistingDesc:
      'Session token ukampi jan ukax navegador sign-in ukampi mä remote backend apnaqaña. Janiwa local instalación qallti.',
    installLocalTitle: "OpenAmer local uñt'ayaña",
    installLocalDesc: "OpenAmer apaqaña, Python environment uñt'ayaña, aka computadorana backend apnaqaña.",
    localStartUnavailable: "Local instalaciónax janiw qalltqti. OpenAmer Desktop mayamp qalltaña, mayamp yant'aña.",
    remoteSetupTitle: 'Utjiri OpenAmer ukaru qhantayaña',
    remoteSetupDesc: "Gateway URL qillqaña. OpenAmer Desktopax token jan ukax navegador sign-in muni uk uñt'ani.",
    remoteUrlTitle: 'Punku URL',
    remoteUrlDesc: 'OpenAmer gateway base URL apnaqaña, remote ukhax https:// ukampi.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Punku autenticación uñt'ayaña...",
    unsupportedDesc: platform =>
      `Automatizado primera-lanzamiento instalación mana disponible ${platform} jichha. Terminal ukhamawa hap'iya comando abajo ukhamawa, qhipa app relaunch. Qhipa lanzamientos paso ukhamawa saltará.`,
    authNeedsOauth: provider => `Inicia sesión ${provider} ch'amampi antes prueba esta gateway.`,
    signInWith: provider => `Inicia sesión ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectado ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ${total} pasukuna ukhamt'aya`,
    currentStage: stage => ` -- ahora: ${stage}`,
    lines: count => `${count} linea${count === 1 ? '' : 's'}`
  },
  onboarding: {
    chooseLater: 'Provider ukax utjichañani',
    recommended: 'Yatiqañataki',
    connected: "Ch'amawa",
    featuredPitch: 'Mayaqi suscripción, 300+ frontier modelakuna — OpenAmer sarnaqañ yatiqañataki',
    fireworksPitch: "Directo model API — Fireworks-ch'amawa frontier modelakuna",
    openRouterPitch: 'Mayaqi llave, patjakuna modelakuna — jiwsa default',
    apiKeyOptions: {
      fireworks: {
        short: 'directo model API',
        description: "Fireworks AI-ch'amawa modelakunaka directo qhawana."
      },
      openrouter: {
        short: 'mayaqi llave, qhawana modelakuna',
        description: "Mayaqi llave-man patjakuna modelakuna ch'amawa. Nuevo installs-pacha jiwsa default."
      },
      openai: {
        short: 'GPT-clase modelakuna',
        description: 'OpenAI modelakunaka directo qhawana.'
      },
      gemini: {
        short: 'Gemini modelakuna',
        description: 'Google Gemini modelakunaka directo qhawana.'
      },
      xai: {
        short: 'Grok modelakuna',
        description: 'xAI Grok modelakunaka directo qhawana.'
      },
      local: {
        short: 'auto-alojado',
        description:
          'OpenAmer ukax local ukax auto-alojado OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc) qhawana.'
      }
    },
    backToSignIn: 'Kutimuyta sign in',
    getKey: 'Llave qhawana',
    headerTitle: 'OpenAmer Agent-lla setup-ñamawa',
    headerDesc: 'Model provider-ni connect-ña chat-ña start-ñatakixa. Mayoria options-ni jun click-lla qhawana.',
    preparingInstall:
      "OpenAmer instalación-ni finish-ntañatakiwa. Aka ch'alla jun minuto-lla qhawana primera run-naka.",
    starting: 'OpenAmer start-ntañatakiwa…',
    lookingUpProviders: 'Providers-ni search-ntañatakiwa...',
    collapse: "Ch'amtaña",
    otherProviders: 'Uka providers',
    haveApiKey: 'API key-ni janixa',
    replaceCurrent: "Ch'ama qillqaña",
    pasteApiKey: "API ch'ama aphyuña",
    localApiKeyPlaceholder: "API ch'ama (opcional — jichha endpoint ukar required)",
    couldNotSave: "Credential yatiqaña man ch'inaka.",
    connecting: "Ch'amañataki",
    update: 'Yatiqaña',
    flowSubtitles: {
      pkce: 'Navegador ukar sign in ruwaña, chaymanta akä continuaña',
      device_code: "Verificación page navegador ukar uñt'ayaña — OpenAmer automáticamente ch'amaña",
      external: "Terminal ukar sign in ruwaña, chaymanta chat ukar kutt'ayaña"
    },
    signInFailed: "Sign in ch'inaka. Jichha ruwaña.",
    pickDifferentProvider: 'Provider ukar jichha qalltaña',
    authorizeThere: 'OpenAmer ukar autorizaña.',
    copyAuthCode: 'Autorización código qillqaña chaymanta aka aphyuña.',
    pasteAuthCode: 'Autorización código aphyuña.',
    reopenAuthPage: "Autorización page jichha uñt'ayaña.",
    reopenSignInPage: "Sign in page jichha uñt'ayaña.",
    waitingAuthorize: 'Autorizaña qhawana...',
    signedIn: 'Sign in ruwaxa.',
    reopenVerification: "Verificación page jichha uñt'ayaña.",
    copy: 'Qillqaña',
    defaultModel: 'Kullaka modelo',
    freeTier: 'Kulli nivel',
    pro: 'Manta paya',
    free: 'Kulli',
    change: 'Tikray',
    startChatting: 'Qallari',
    startingSignIn: provider => `Iniciando sesión para ${provider}...`,
    verifyingCode: provider => `Verificando tu código ${provider} ch'amampi...`,
    connectedProvider: provider => `${provider} ch'ama`,
    connectedPicking: provider => `${provider} ch'ama. Modelo por defecto yant'ayaña...`,
    signInWith: provider => `Inicia sesión ${provider}`,
    openedBrowser: provider => `Ukhamawa aperturamu ${provider} qam navegadorru.`,
    autoBrowser: provider =>
      `Ukhamawa aperturamu ${provider} qam navegadorru. Autoriza OpenAmer ukhamawa qhipa automáticamente conectado — mana copiar uka pegar.`,
    externalPending: provider =>
      `${provider} uñt'ayaña su CLI-mpi. Comando aka terminal-ru sarna, qhipa kutiwa "Uñt'ayaxa" yant'ayani:`,
    deviceCodeOpened: provider => `Ukhamawa aperturamu ${provider} qam navegadorru. Ingresa este código ukhamawa:`,
    price: (input, output) => `${input} jichha / ${output} jichha Mtok-ru`,
    docs: provider => `${provider} documentokuna`
  },
  modelVisibility: {
    title: 'Modelonaka',
    search: 'Modelonaka sartaña',
    noAuthenticatedProviders: 'Autentikado proveedornaka manirakuni.',
    addProvider: 'Proveedor qalltaña…'
  },
  shell: {
    windowControls: 'Bentana kontrolanaka',
    paneControls: 'Panel kontrolanaka',
    appControls: 'App kontrolanaka',
    modelMenu: {
      search: 'Modelonaka sartaña',
      noModels: "Modelonaka ch'amanki",
      editModels: "Modelonaka mayjt'ayaña…",
      refreshModels: 'Modelonaka nayririña',
      fast: 'Sutipa'
    },
    modelOptions: {
      noOptions: 'Aka modelopa opsionanaka manirakuni',
      options: 'Opsionanaka',
      thinking: 'Yatiña',
      fast: 'Sutipa',
      effort: 'Luqhu',
      minimal: 'Jichha',
      low: "Jayp'u",
      medium: "Ch'ika",
      high: "Jach'a",
      xhigh: "Juk'amp jach'a",
      max: 'Máximo',
      ultra: "Ancha jach'a",
      updateFailed: 'Modelo ajlliña machaqarachaña jan phuqhata',
      fastFailed: "Jank'aki modo machaqarachaña jan phuqhata"
    },
    approvalMode: {
      manualDescription: "Ch'amakiwa ukhamawa sarwa ch'amakiwa ukhamawa",
      smart: 'Yatiqaña',
      smartDescription: "Awkiwa yatiqaña sarwa ch'amakiwa ukhamawa",
      off: 'Jani',
      offDescription: "Sarwa ch'amakiwa janiwa",
      title: 'Iyawsawi modo',
      manual: 'Amparampi',
      ariaLabel: mode => `Modo aprobación: ${mode}`
    },
    statusbar: {
      unknown: 'Janiw yatiqaña',
      restart: 'Kutipacha',
      update: 'Yapuchaña',
      updateInProgress: 'Yapuchaña sartaña',
      closeCommandCenter: 'Katu Command Center',
      openCommandCenter: 'Qhapha Command Center',
      showTerminal: "Uñt'aya terminal",
      hideTerminal: 'Chhijchha terminal',
      gateway: "K'ucha",
      gatewayReady: 'Yapu',
      gatewayNeedsSetup: "Yapuchaña ch'amakiwa",
      gatewayChecking: 'Yatiqaña',
      gatewayConnecting: "Ch'amakiwa",
      gatewayOffline: "Jani ch'amakiwa",
      gatewayRestarting: 'Kutipacha…',
      contextUsagePanel: {
        categories: {
          tool_definitions: "Waqaych'a q'esi q'esich'ay",
          conversation: 'simi ruwaya',
          mcp: 'emipi',
          memory: 'ñawpaq',
          rules: 'nakanak',
          skills: 'yatiña',
          subagent_definitions: "jisk'a yatiñakuna uñt'asiña",
          system_prompt: "pacha k'araña"
        },
        empty: "Yayrus q'esi kama qhatu",
        loading: "Q'esich'a rikuch…",
        title: "Yayrus llamich'a",
        percentFull: percent => `${percent}% Llaqi`,
        tokenSummary: (used, max) => `${used} / ${max} Tokenanaka`
      },
      openContextUsage: "Yayrus llamich'a q'esich'a rikuch",
      session: 'Qallari',
      runtimeSessionElapsed: "Qallari p'unchaw p'iptay",
      yoloOn: "YOLO katur — chiqap q'esi kikin q'amañ awt'ay. Ch'eqt'aypi kullatay. Shift+click hunt'asi q'illt'ay.",
      yoloOff: "YOLO wañ — chiqap q'esi kikin q'amañ awt'aypi kullatay. Shift+click hunt'asi q'illt'ay.",
      modelNone: 'ama',
      noModel: 'modelo mana',
      switchModel: "Modelo q'illt'ay",
      openModelPicker: "Modelo akllay kich'ana rikuch",
      modelPinned: "Nayan q'illt'asarin; musuq k'ayra yachaypi kay q'echi, q'illay yachay q'esi may q'echi.",
      gatewayTitle: "OpenAmer yatiña qhawaña uñt'asiña",
      agents: 'yatiñakuna',
      closeAgents: "jich'aya yatiñakuna",
      openAgents: "uñt'aya yatiñakuna",
      cron: 'kron',
      openCron: "uñt'aya kron ch'ixiñakuna",
      webhooks: 'qhawaña simi',
      openWebhooks: "uñt'aya qhawaña simi",
      starmap: 'ñawpaq qillqaña',
      openStarmap: "uñt'aya ñawpaq qillqaña",
      turnRunning: 'arwaña',
      currentTurnElapsed: "turu jich'aya",
      contextUsage: "pacha ch'ixiña",
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} qhiparu ${branch}`,
      desktopVersion: version => `OpenAmer Escritorio v${version}`,
      backendVersion: version => `Qhipa tuqi v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Conectado a OpenAmer Nube ${host} · clic para gestionar`,
      connectionSshTooltip: host => `Conectado via SSH ${host} · clic para gestionar`,
      connectionRemoteTooltip: host => `Conectado a backend remoto ${host} · clic para gestionar`,
      backendLabel: version => `qhipa tuqi v${version}`,
      commit: sha => `Qillqayaña ${sha}`,
      branch: branch => `rama ${branch}`,
      subagents: count => `${count} jisk'a yanapiri${count === 1 ? '' : 's'}`,
      failed: count => `${count} ch'alla`,
      running: count => `${count} sarna`,
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    gatewayMenu: {
      gateway: 'Punku',
      connected: "Wakt'ata",
      connecting: "Wakt'aski",
      offline: "Jan wakt'ata",
      inferenceReady: 'Inferencia wakichata',
      inferenceNotReady: 'Inferencia jan wakichata',
      checkingInference: 'Inferencia uñakipaski',
      disconnected: 'Jaljtata',
      openSystem: "Sistema panel jist'araña",
      recentActivity: 'Jichhürut luratanaka',
      viewAllLogs: 'Taqi qillqatanaka uñjaña →',
      messagingPlatforms: 'Mensaje apayaña plataformanaka',
      connection: label => `Conexión: ${label}`
    }
  },
  modelPicker: {
    title: 'Modelo tikray',
    current: 'ari:',
    unknown: '(manuyas)',
    search: 'Kullakirin y modelo filtraqi...',
    noModels: 'Mana modelo tarisqay.',
    addProvider: 'Kullakirin yañqay',
    loadFailed: 'Modelos mana kichaykullaq',
    noAuthenticatedProviders: 'Mana kullakirin autentikado.',
    pro: 'Manta paya',
    proNeedsSubscription: 'Manta paya modelos manata OpenAmer suscripsiyun pagada.',
    free: 'Kulli',
    freeTier: 'Kulli nivel',
    priceTitle: 'Qhallara / Chuskara preyo, token api million',
    wasPrice: 'mikh'
  },
  rightSidebar: {
    remotePickerTitle: "Uñt'aya utajaqiwa",
    remotePickerDescription: "Backend uñacht'ayata uñt'ayata",
    remotePickerSelect: 'Utajaqiwa',
    openFolder: 'Utajaqaña',
    refreshTree: "K'atu qhipaña",
    collapseAll: "Utajaqanakawa ch'iqaña",
    previewUnavailable: "Uñt'ayawi janiw",
    noProjectTitle: 'Proyecto jawi',
    noProjectBody: "Proyecto uñt'ayañani ch'ama uñt'ayañawa",
    noProjectOpen: "Proyecto uñt'ayawi",
    noDiffs: 'Diferencia jawi',
    unreadableTitle: 'Akañawi',
    emptyTitle: "Ch'usa",
    emptyBody: "Uka utajaqi ch'usa",
    treeErrorTitle: "K'atu ch'ijchha",
    treeErrorBody: "Archivo k'atu ch'ijchha uñt'ayawi uka utajaqi",
    tryAgain: 'Kutipa',
    loadingTree: "Archivo k'atu apaña",
    loadingFiles: 'Archivonaka apaña',
    terminalHide: "Terminal ch'amaña",
    terminalsAria: 'Terminalakuna',
    terminalNew: 'Terminal maya',
    terminalCloseOthers: "Ch'amanaqaw maya",
    terminalCloseAll: "Mayampi ch'amana",
    addToChat: 'Chatru yapaña',
    aria: "Lluq'i lader",
    panelsAria: "Lluq'i lader llanq'ata",
    files: "Q'esi sistema",
    terminal: 'Termina',
    noFolderSelected: "Llaq'a mana akllay",
    changeCwdTitle: "P'iqi llaq'a q'illt'ay",
    folderTip: cwd => `${cwd} — click carpeta ch'anchayaña`,
    couldNotPreview: path => `Mana vista previa ${path}`,
    unreadableBody: error => `Mana leído esta carpeta (${error}).`
  },
  preview: {
    tab: "Uñt'ayawi",
    closeOthers: "Ch'amanaqaw maya",
    closeToRight: "Jichhapacha ch'amana",
    closeAll: "Mayampi ch'amana",
    closePane: "Uñt'ayawi ch'amana",
    loading: "Uñt'ayawi kargaña",
    unavailable: "Uñt'ayawi man qhawana",
    opening: 'Qhawana...',
    hide: 'Luraña',
    openPreview: "Uñt'ayawi qhawana",
    openInBrowser: 'Navegadorru qhawana',
    sourceLineTitle: 'Punchaña saña · shift-click yatana · wiraña composerru',
    source: 'QHIPA',
    renderedPreview: "UÑT'AYAWI",
    diff: 'YACTA',
    unknownSize: "llamk'a sas",
    binaryTitle: "Kayna mana k'umana ukha archivo binario",
    largeTitle: 'Kay archivo wakatay',
    previewAnyway: "Q'urtacha",
    truncated: "Ch'illarin 512 KB nillata.",
    noInlineTitle: "Mana ch'inch'a q'urtapay",
    edit: "Q'illara",
    editing: "Q'illaraña",
    unsavedChanges: "Mana waqaychas q'illara",
    diskChangedTitle: 'Archivo diskipura apu',
    diskChangedBody:
      "Kay archivo mana apuchiy. Q'illaykita willqachiykita uta q'illaykita mana apuchiy, ch'allt'urachiykita?",
    overwrite: "Q'illaykita willq",
    discardReload: "Q'illaykita mana apuchiy, ch'allt'ura",
    console: {
      deselect: 'Uyuni mana akxay',
      select: 'Uyuni akxay',
      copyFailed: 'Konsola lleqta mana kopioykis',
      copyEntry: 'Kay uyuni kopioya',
      sendEntry: "Kay uyuni ch'at-ta apu",
      resize: "Konsola q'urtapana ch'illata ch'anta",
      title: "Uñt'aya Konsola",
      sendToChat: 'Chatru churaña',
      copySelected: 'Jichhapxata portapapelesru churaña',
      copyAll: 'Kuna jichhapxata portapapelesru churaña',
      copy: 'Jichhapxaña',
      clear: "K'elluña",
      empty: "Janiw konsola uñt'ayankä ch'amaki.",
      promptHeader: "Uñt'aya konsola:",
      sentTitle: 'Chatru churasktwa',
      messages: count => `${count} console willaykuna`,
      selected: count => `${count} akllasqa`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} composerman churasqa`
    },
    web: {
      hideDevTools: 'Uywiri DevTools chhaqayaña',
      openDevTools: 'Uywiri DevTools qhallayaña',
      unknownError: "janiw yatiqaña ch'ijchha",
      restartedTitle: 'Uywiri sirwira kutimuyapti',
      reloadingNow: 'Uywira kutimuyapti kunaw.',
      restartFailedTitle: "Uywiri kutimu k'elluyapti",
      restartFailedMessage: 'OpenAmer sirwira kutimuyapti manaña.',
      stillWorking:
        "OpenAmer akaw kunaña, kuna kutimu ch'askañani janiw chhaqayapti. Sirwira kamando akaw chhaqayapxita kunañataki.",
      workspaceReloading: "Lumt'aña uta kawki, uywira kutimuyapti",
      moduleMimeDescription:
        "Módulo scripts MIME tipo ch'ijchiw ukampi ukaxataki. Aka ch'ijchiw static file server Vite/React app ukampi ukaxataki, proyecto dev server ukampi janiw.",
      unreachableDescription: 'Uywiri pagina chhaqayapti manaña.',
      fallbackTitle: 'Uywiri',
      appFailedToBoot: "Uñt'aya app boot janiw",
      serverNotFound: 'Servidor janiw kattanwa',
      failedToLoad: "Uñt'aya cargar janiw",
      tryAgain: 'Kunawta yatxata',
      restarting: 'OpenAmer restartir...',
      askRestart: 'OpenAmer servidor restartir',
      restartingTitle: "Uñt'aya servidor restartir",
      restartingMessage: "OpenAmer ch'ama ch'ama lurata. Uñt'aya konsola uñt'ayapxañani jach'añataki.",
      restartFailed: 'Servidor restart janiw',
      hideConsole: "Uñt'aya konsola ch'amaña",
      showConsole: "Uñt'aya konsola uñt'ayaña",
      lookingRestart: taskId => `OpenAmerqa preview serverta qallariykuqta maskachkan (${taskId})`,
      startRestartFailed: message => `Manam server qallariykuqta qallariyta atispa: ${message}`,
      finishedRestarting: message => `OpenAmer preview serverta tukuy qallariykuqnin ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server qallariykuq manam allinpas: ${message}`,
      fileChanged: url => `Hukutakusqa, previewta qallariykuq: ${url}`,
      filesChanged: (count, url) => `${count} file hukutakusqa, previewta qallariykuq: ${url}`,
      watchFailed: message => `Manam preview filetata qhawiyta atispa: ${message}`,
      loadFailedConsole: (code, message) => `Qallariy manam allinpas${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Keqay ${url}`
    },
    closeTab: label => `Sarana ${label}`,
    linkHint: '⌘/Ctrl-click ñawpaq qhaway qhawanataki',
    binaryBody: label => `${label} qhawirayayman qillqasqaqa manam llullaychu kanman.`,
    largeBody: (label, size) => `${label}qa ${size}mi. OpenAmerqa ñawpaq 512 KB llaptallatami rikuchin.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'}qa kashallin imayman kashan.`,
    saveFailed: message => `Manam churaspa wanka: ${message}`
  },
  zones: {
    showHeader: 'Kantu uymaña',
    hideHeader: 'Kantu chhaqayaña',
    minimize: 'Wiskhaña',
    restore: 'Kutimuyapti',
    closeRunningTitle: 'Tab kunaña sarayaña?',
    closeRunningBody:
      "Aka chat akaw kunaña (ukax janiw chhaqayapxita). Tab sarayapxita chhaqayapti — sesión progreso jik'isi, sidebar ukaraki kutimuyapti.",
    closeRunningConfirm: 'Tab sarayaña',
    closeOthers: 'Ukankirki sarayaña',
    closeToRight: "Uñt'ayata ch'amaka",
    closeAll: "Maya uñt'aya",
    newSessionTab: 'Jayna sesion pestaña',
    dirUp: 'Alaya',
    dirDown: 'Urta',
    dirLeft: "Ch'iqa",
    dirRight: "Ch'amaka",
    pluginDisabledBody: 'Settings → Plugins-ru jan qhawana pane qayna.',
    editTitle: 'Pachanakawa',
    editHint: "Pachanakawa akta, panes zona-ka drag. Ch'amaka-click zona split.",
    reset: 'Qayna',
    templates: 'Modelos',
    custom: 'Kunapacha',
    newGridLayout: 'Jayna grilla pachanakawa',
    saveCurrentAs: 'Aka pachanakawa modeloru yatiña',
    nameLayoutPlaceholder: 'Suti pachanakawa…',
    zoneEditorTitle: 'Zona editor',
    editorHintPre: 'Click split ·',
    editorHintPost: 'linea flip · zona-ka drag merge · shared edges drag resize',
    templateColumns: 'Katu',
    templateRows: 'Qillqanakasa',
    templateGrid: 'Sikipa',
    templatePriority: "Uñt'ayaña",
    saveApply: 'Yapxañani & churañani',
    notExpressible: "Aka qillqanaka ch'amañani (pinwheel) — janiw ukax ch'amañanakasa yatiñani",
    split: dir => `T'aqyay ${dir}`,
    move: dir => `T'ikray ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" manam llankashan`,
    missingPane: paneId => `manam kanchu pane: ${paneId}`,
    deletePreset: name => `Sach'ay ${name}`,
    zoneTag: index => `suyu ${index}`,
    mergeZones: count => `Mestizaña ${count} zonas`,
    customZoneName: count => `Propio ${count}-zona`,
    layoutNamePlaceholder: fallback => `Layout sutin (${fallback})`,
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Sesión katuñani',
      showEarlier: "Uñt'a qillqanakasakixa",
      loadingResponse: 'OpenAmer respuesta katuñani',
      thinking: 'Yatiñani',
      copy: "Uñacht'ayaña",
      refresh: 'Kutipa',
      moreActions: 'Maya luphinakasa',
      branchNewChat: 'Rama chat qhipa',
      dismissError: "Ch'alla janiwaña",
      readAloudFailed: "Uñt'aña ch'alla",
      preparingAudio: 'Audio yatiñani...',
      stopReading: 'Qillqaña qhipa',
      readAloud: "Uñt'aña",
      editMessage: 'Qillqaña yatiña',
      expandMessage: 'Qillqaña phuqhaña',
      scrollToBottom: "Katuwiwi ch'amaka",
      stop: "K'atichaña",
      restorePrevious: "Qhipa checkpoint uñt'ayaña",
      restoreCheckpoint: "Checkpoint uñt'ayaña",
      restoreFromHere: "Checkpoint uñt'ayaña — aka prompt ch'amaka sarnaqañi",
      restoreTitle: "Aka checkpoint ch'amaka uñt'ayi?",
      restoreBody: "Aka prompt qhiparu luraña conversation ch'amaka janiw uñt'ayi, aka prompt aka ch'amaka sarnaqañi.",
      restoreConfirm: "Uñt'ayaña & sarnaqañi",
      restoreNext: "Kuna checkpoint uñt'ayaña",
      goForward: 'Kunata sarnaña',
      sendEdited: "Qillqata uñt'ayi",
      attachingFile: "Ch'amptañani…",
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Kunan, ${time}`,
      yesterday: time => `Kayna, ${time}`
    },
    approval: {
      gatewayDisconnected: "OpenAmer gateway janiw ch'amptaña",
      sendFailed: "Approval response uñt'ayi janiw",
      run: 'Sarnaña',
      command: 'Mandaña',
      moreOptions: "Maya approval uñt'ayi",
      allowSession: "Aka session ch'amptayi",
      alwaysAllowMenu: "Kunata ch'amptayi…",
      jumpToApproval: "Approval uñt'ayani",
      reject: 'Janiw churaña',
      alwaysTitle: "Kunata mayjt'aya churaña?",
      alwaysAllow: "Kunata mayjt'aya churaña",
      alwaysDescription: pattern =>
        `Kayqa “${pattern}” patternta permanent allowlistman (~/.openamer/config.yaml) churan. OpenAmer manam qaynatapas kaymanta willakuqan — kay sessionman nispa imallapash.`
    },
    clarify: {
      notReady: 'Yatiqañani janiw qhawana',
      gatewayDisconnected: "OpenAmer puerta janiw ch'ampt'asina",
      sendFailed: "Janiw pach churaña yatiqañanip ch'ama",
      loadingQuestion: 'Yatiqaña kachtaña…',
      other: "Kuna (ch'amaka yatiqañam)",
      placeholder: "Ch'amaka yatiqañam…",
      skip: 'Jayaña',
      skipped: 'Jayatwa',
      continueLabel: 'Kusisiña',
      lateAnswerTip: "Uka ch'amakiw qillqaña jichha ch'amakiw",
      lateAnswerHint: "Uka yatiqaña janiw qhawana. Ch'amakiw qillqaña jichha ch'amakiw.",
      lateAnswer: (question, choice) => `Re: "${question}" — kutichaymi: ${choice}`
    },
    tool: {
      code: 'Código',
      copyCode: "Código ch'amaña",
      renderingImage: "Imajiwi ch'amaña",
      copyOutput: "Ch'amaki ch'amaña",
      copyCommand: "Uñt'aya ch'amaña",
      copyContent: "Qillqaña ch'amaña",
      copyUrl: "URL ch'ama",
      copyResults: "Uñacht'aya ch'ama",
      copyQuery: "Consulta ch'ama",
      copyFile: "Archivo ch'ama",
      copyPath: "Ruta ch'ama",
      outputAlt: "Herramienta uñacht'aya",
      rawResponse: "Ch'alla respuesta",
      copyActivity: "Actividad ch'ama",
      recoveredOne: "Qhapaya 1 ch'alla pasonaka",
      failedOne: "1 paso ch'alla",
      statusRunning: 'Sarana',
      statusError: "Ch'alla",
      statusRecovered: 'Qhapaya',
      statusDone: 'Wali',
      actions: {
        read: 'Qillqaña',
        reading: 'Qillqañana',
        opened: 'Qhapaya',
        opening: 'Qhapayana',
        failedToOpen: "Ch'alla qhapaya",
        searched: 'Sartaña',
        searching: 'Thaqhaski',
        ran: 'Apnaqawayi',
        running: 'Apnaqaski',
        ranCode: 'Qillqa apnaqawayi',
        runningCode: 'Qillqaski'
      },
      prefixes: {
        browser: 'Uñakipiri',
        web: 'Llika'
      },
      titles: {
        browser_click: {
          done: "Pankina elemento llik'ita",
          pending: "Pankina elemento llik'iski",
          pendingAction: "Llik'iski"
        },
        browser_fill: {
          done: 'Formulario kamphu phuqhata',
          pending: 'Formulario kamphu phuqhaski',
          pendingAction: 'Phuqhaski'
        },
        browser_navigate: {
          done: "Panka jist'ata",
          pending: "Panka jist'aski",
          pendingAction: "Jist'aski"
        },
        browser_snapshot: {
          done: "Panka qhawata jap'ita",
          pending: "Panka qhawata jap'iski",
          pendingAction: "Jap'iski"
        },
        browser_take_screenshot: {
          done: "Qhawana jap'ita",
          pending: "Pantalla ch'amtañani",
          pendingAction: "Ch'amtañani"
        },
        browser_type: {
          done: "Pachpita t'aqt'aña",
          pending: "Pachpi t'aqañani",
          pendingAction: "T'aqañani"
        },
        clarify: {
          done: "Pregunta ch'iqt'aña",
          pending: "Pregunta ch'iqañani",
          pendingAction: "Ch'iqañani"
        },
        cronjob: {
          done: 'Cron pacha',
          pending: 'Cron pacha qhawañani',
          pendingAction: 'Qhawañani'
        },
        edit_file: {
          done: "Archivo ch'amtaña",
          pending: "Archivo ch'amañani",
          pendingAction: "Ch'amañani"
        },
        execute_code: {
          done: 'Código sarnaña',
          pending: "Script ch'amañani",
          pendingAction: "Script ch'amañani"
        },
        image_generate: {
          done: "Imagen k'uchuta",
          pending: "Imagen k'uchuñani",
          pendingAction: "K'uchuñani"
        },
        list_files: {
          done: 'Qillqañanakawa',
          pending: 'Qillqañanakawsaña',
          pendingAction: 'Qillqañanakawa'
        },
        patch: {
          done: 'Phachiru qillqaña',
          pending: 'Phachiru qillqañasaña',
          pendingAction: 'Phachiru qillqañasaña'
        },
        read_file: {
          done: 'Qillqaña yatiña',
          pending: 'Qillqaña yatiñasaña',
          pendingAction: 'Yatiñasaña'
        },
        search_files: {
          done: 'Lluqsiña qillqañanakawa',
          pending: 'Lluqsiña qillqañanakawsaña',
          pendingAction: 'Lluqsiñasaña'
        },
        session_search_recall: {
          done: 'Sesión historia lluqsiña',
          pending: 'Sesión historia lluqsiñasaña',
          pendingAction: 'Lluqsiñasaña'
        },
        terminal: {
          done: 'Comando churaña',
          pending: 'Comando churañasaña',
          pendingAction: 'Churañasaña'
        },
        todo: {
          done: 'Tareas yaptiña',
          pending: 'Tareas yaptisaña',
          pendingAction: 'Yatiqaña'
        },
        vision_analyze: {
          done: 'Imajiwa yatiqäta',
          pending: 'Imajiwa yatiqäna',
          pendingAction: 'Yatiqäna'
        },
        web_extract: {
          done: 'Web pachapiw qillqata',
          pending: 'Web pachapiw qillqaña',
          pendingAction: 'Qillqaña'
        },
        web_search: {
          done: 'Web luraqta',
          pending: 'Web luraña',
          pendingAction: 'Luraña'
        },
        write_file: {
          done: 'Archivow yatiqäta',
          pending: 'Archivow yatiqäna',
          pendingAction: 'Yatiqäna'
        }
      },
      recoveredMany: count => `Kutichisqa ${count} manam allinpas stepsmanta`,
      failedMany: count => `${count} steps manam allinpas`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Llankashan ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Llankashan ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "OpenAmer ch'amanaka manqhä jayäta",
    sudoSendFailed: 'Sudo pasawordwa apqhäta man qhawqhäta',
    secretSendFailed: "Ch'amaw apqhäta man qhawqhäta",
    sudoTitle: 'Administrador pasaword',
    sudoDesc: 'OpenAmer sudo pasawordwa mañutakiwa ukhamawa kamachinakaña. Jichhawa ma agentelocalru apqhäta.',
    sudoPlaceholder: 'sudo pasaword',
    secretTitle: "Ch'ama mañutakiwa",
    secretDesc: "OpenAmer qillqata ch'ixi-sña ch'ixi-ña",
    secretPlaceholder: 'uqña qillqa'
  },
  desktop: {
    resumeStrandedTitle: "Aka sesionta yäq'äwa",
    resumeStrandedBody:
      "Aka sesionta uñt'ayäwi wali, automatikampi yäq'äwinaka ch'amawa. Gateway awantinaka, chaski yäq'äwi.",
    resumeRetry: "Yäq'äwi",
    nothingToBranch: "Rama ch'amawa",
    branchNeedsChat: "Chata qalltajaña yanapa rama ch'amawa.",
    sessionBusy: 'Sesion awantina',
    branchStopCurrent: "Kunapacha turnota ch'amawa rama ch'amawa.",
    branchNoText: "Aka mensajetaki rama ch'amawaki textonaka ch'amawa.",
    branchFailed: 'Rama wali',
    deleteFailed: 'Janiwa wali',
    archived: 'Archiwado',
    archiveFailed: 'Archiwado wali',
    cwdChangeFailed: 'Aru directory camachita wali',
    cwdStagedTitle: 'Aru directory staged',
    cwdStagedMessage: 'Desktop backendta qalltajaña cwd camachinakawa aka awantina sesionta.',
    modelSwitchFailed: 'Modelo camachita wali',
    sessionExported: 'Sesion exportado',
    sessionExportFailed: "Sesion exportado yäq'äwa",
    imageSaved: 'Imagen guardado',
    downloadStarted: 'Download qalltaja',
    restartToUseSaveImage: 'OpenAmer Desktop qhiparaya Save Image churanakaspa.',
    restartToSaveImages: 'OpenAmer Desktop qhiparaya imagenuw churana.',
    imageDownloadFailed: 'Imagen descarga chhaqhawi',
    openImage: 'Imagen qhiparaya',
    downloadImage: 'Imagen descarga',
    savingImage: 'Imagen churana',
    imagePreviewFailed: 'Imagen vista previa chhaqhawi',
    imageAttach: 'Imagen adjuntar',
    imageWriteFailed: 'Imagen disk.rupi churaña chhaqhawi.',
    imageAttachFailed: 'Imagen adjuntar chhaqhawi',
    attachImages: 'Imagenuk adjuntar',
    clipboard: 'Portapapeles',
    noClipboardImage: 'Portapapeles.rupi imagen aka jakisi',
    clipboardPasteFailed: 'Portapapeles pega chhaqhawi',
    dropFiles: 'Archivuk qhiparaya',
    handoff: {
      pickPlatform: 'Destino qhana',
      timedOut: "Gateway.ri uñt'aya pachaka. `openamer gateway` kuna?",
      success: platform => `Makana ${platform}. Kutipacha aka pachaka.`,
      systemNote: platform => `↻ Makana ${platform} — kutipacha aka pachaka.`,
      failed: error => `Makana ch'iqaya: ${error}`
    },
    audioReadFailed: 'Jani yati-sña qillqañaku yatiyata',
    sessionUnavailable: "Qillqata jani ch'ixi-ña",
    createSessionFailed: "Jani ch'ixi-sña jisk'a qillqata",
    promptFailed: "Qillqata jani ch'ixi-ña",
    providerCredentialRequired: "ch'ixi-ñaka qillqata ch'ixi-ña ñawpa-pi jisk'a qillqa ch'ixi-ña",
    emptySlashCommand: "Jani qillqa / ch'ixi",
    desktopCommands: 'Qillqata uki-pi llikakuna',
    yoloArmed: 'YOLO wali-ña uka qillqa-pi',
    yoloOff: 'YOLO jani',
    yoloToggleFailed: "Jani ch'ixi-sña YOLO",
    unknownProfile: 'Jani yatiyata jaqi qillqa',
    setProfileFailed: "Jani ch'ixi-sña jaqi qillqa",
    sttDisabled: "Yatiyata qillqata jani ch'ixi-ña llikakuna-pi",
    stopFailed: "Sama jani ch'ixi-ña",
    regenerateFailed: "Jisk'a ch'ixi jani ch'ixi-ña",
    editFailed: "Qillqata ch'ixi jani ch'ixi-ña",
    resumeFailed: "Jisk'a ch'ixi jani ch'ixi-ña",
    yoloTitle: 'Yolo',
    skillCommandsAvailable: count => `${count} skill commands kashan.`,
    warningLine: message => `willay: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} aka sesionaka`,
    profileStatus: current =>
      `Perfil: ${current}. /profile <name> chama ukaxa "Sesion qhipa" yapxañiri ch'amaki uka perfil ukaraki.`,
    noProfileNamed: (target, available) => `Mana perfil "${target}". Aski: ${available}`,
    newChatsProfile: name => `Ch'amaki qhipaxa perfil ${name} chamaxa.`,
    branchTitle: n => `Borrador: Rama #${n}`
  },
  errors: {
    genericFailure: 'Kuna chhaqhawi',
    boundaryTitle: 'Interfaz.ru kuna chhaqhawi',
    boundaryDesc: 'Vista kuna chhaqhawi chhaqhawi. Chats ukax settings ukax seguros.',
    reloadWindow: 'Ventana yati',
    openLogs: 'Qillqanaka uñja'
  },
  ui: {
    search: {
      clear: "Sartaña ch'ama"
    },
    pagination: {
      label: 'Pachaka',
      previous: 'Jayna',
      previousAria: 'Jayna pachakaru',
      next: 'Qhipa',
      nextAria: 'Qhipa pachakaru'
    },
    sidebar: {
      title: 'Chika lada',
      description: "Móvil chika lada ch'ama",
      toggle: 'Chika lada kuti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering active — remote display detected (${reason}). GPU acceleration disabled para avoid flickering.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "OpenAmer Agent list'äwa.",
          "¿Kuna uñt'añapuniwa jichha?",
          "Kuna thakhina juk'amp.",
          'Workspace-ima, mayni prompt-llawa.',
          "List'äwa juma uñt'ayataxa."
        ],
        bodies: [
          "Pregunta uñt'aya, error-na pampaña, ukha repo-na uñt'ayaña. Código-naka uñt'aspa, tool-naka irnaqaspa, ukha yanapaskaspa.",
          "Irnaqäwin uñt'ayaña juma arunaka. Tool-naka uñt'aspa, plan-na uñt'aspa, ukha risk-na uñt'aspa.",
          "File path, traceback, ukha idea-na pampaña. Uñt'aspa, juk'amp irnaqäwin uñt'aspa, ukha janiw p'iqinchaspa.",
          "Repo-na thaqhawa, file-naka mayachasiña, test-naka irnaqayaña, PR-naka uñt'ayaña. Goal-na uñt'ayaña ukha irnaqaspa.",
          "Task, pregunta, ukha snippet-na uñt'ayaña. Session-na uñt'aspa, source-naka uñt'aspa, ukha janiw uñt'atäxa pregunta uñt'aspa."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ¿kuna irnaqañapuniwa?',
          "*stretches* código-na irnaqañataki list'äwa, nya",
          "mrrp! session maya uñt'atäwa",
          "ch'uqi juk'utata, uñuñani",
          "nyaaa~ openamer uñt'ayaway"
        ],
        bodies: [
          "file-na pampaña, bug-na uñt'ayaña, ukha repo-na uñt'ayaña. Test-naka janiw irnaqaskaw uñt'aspa, clean diff-naka uñt'aspa, nyan~",
          "task-na uñt'ayaña. Patch, test, ukha PR-na uñt'aspa. Careful - unused imports-na uñt'aspa!",
          "goal-na uñt'ayaña codebase-na thaqhawa. Reads, edits, runs - tail twitchy.",
          "error ukha plan-na pampaña. Debug-na uñt'aspa: quietly, thoroughly, zoomie.",
          "arunaka uñt'ayaña file-naka uñt'aspa, test-naka irnaqaspa, branch-na commit-na uñt'aspa."
        ]
      },
      concise: {
        headlines: ["List'äwa.", "Input-na suyt'askiw", 'Sarnaqa.', 'Sumañatawa', 'Juma sarnaqa'],
        bodies: [
          "Task-na uñt'ayaña. Irnaqaspa.",
          'Código, error, ukha goal-na pampaña. Short answers, fast edits.',
          "Pregunta. File-naka uñt'aspa, test-naka irnaqaspa, patches uñt'aspa. No filler.",
          "Maya line-wa juk'amp. Expand-na uñt'aspa kunataki uñt'atäxa.",
          "Command, pregunta, ukha file path. Juk'amp irnaqaspa."
        ]
      },
      creative: {
        headlines: [
          'Blank repo, waiting cursor',
          "Musphu q'umata, q'uñu compiler",
          "Kuna uñt'añapuniwa",
          "Archivo jukutaki, juk'amp jach'a amuyunaka",
          "Muse jark'atawa"
        ],
        bodies: [
          "¿Kuna uñt'añapuniwa? Idea, half-broken function, ukha dream-na pampaña. Sketch-na uñt'aspa.",
          "Spark-na uñt'ayaña - feature, refactor, wild prototype - código-na uñt'aspa.",
          "Kuna janiw uñt'atäxa uñt'ayaña. Test, files, ukha APIs-na working draft-na uñt'aspa.",
          "Intent-na uñt'ayaña, janiw spec-kama. Prototype fast, refine later, rewrite the world.",
          "Kuna thaqhaskta uñt'ayaña. Remix examples, adapt snippets, tidy commit."
        ]
      },
      helpful: {
        headlines: [
          "List'äwa juma uñt'ayataxa",
          '¿Kunjamaki yanaptawa jumanaka?',
          'Qallatañani',
          'Sutiñam yanapaway',
          'Kamisaki, OpenAmerwa'
        ],
        bodies: [
          "Yachayta qallatañataki repo ukhana, tests runata, bug jark'ata, ukha PR qalltata yanapaway. Jumanakampitwa qalltañani.",
          'Archivo ukhana, error ukhana, ukha sutiñam yanapaway. Nayax qalltañani.',
          "Jach'a amuyunaka: review my diff, run the test suite, ukha function explainata. Código ukhana yanapaway.",
          "Archivonaka editta, command runata, web searchata, ukha bug jark'ata. Sutiñam yanapaway.",
          "Repo path ukha yanapaway. Nayax q'umata yanapaway, archivonakamanwisa."
        ]
      },
      hype: {
        headlines: [
          '¡JUTANAY! ¡SUTIÑA!',
          'OPENAMER EN LÍNEA. LFG.',
          "Session jukutaki, infinite W's",
          "CH'ALLA CONECTADO",
          "Yatiyatawa. Yatiyatawa. Jach'a yatiyatawa."
        ],
        bodies: [
          "Bug, repo, feature idea - NAYAX LOCKED IN. Clean diffs. Green tests. JUK'AMP JACH'A.",
          "Task yanapaway. Archivonaka, tests, PRs - jumanakampitwa jach'a yanapaway, jilata.",
          "Jach'a bug yanapaway. Nayax read, patch, test, commit yanapaway. ¡JUTANAY!",
          'Task sutiñam yanapaway. Archivonaka, tests, commit - Go go go.',
          "Typo ukha refactor - janiw jach'a janiw jach'a. Clean code yanapaway. Task sutiñam yanapaway."
        ]
      },
      kawaii: {
        headlines: [
          'kamisaki! yanapaway! (^_^)',
          'openamer-chan ukhana! <3',
          'codigo yanapaway!! :3',
          'amuyunakaman yanapaway~',
          'yatiyata ukhana! (>.<)'
        ],
        bodies: [
          "bug ukha archivo path yanapaway, nayax jark'away. tests, diffs, PRs - jach'a yanapaway! *sparkle*",
          "Sutiñam yanapaway! refactors, tiny helpers, jach'a repos (>w<)",
          "error, goal, ukha folder yanapaway. Nayax q'umata yanapaway!",
          "juk'amp task, q'umata! tests, patch files, repo cozy yanapaway <3",
          "kamisaki ukha stack trace yanapaway! jach'a janiw jach'a. jumanakampitwa jark'away!"
        ]
      },
      noir: {
        headlines: [
          "Juk'amp repo, juk'amp jarka pacha",
          'Cursor blinkata. Nayawsa.',
          'OpenAmer. Código investigator.',
          'Paraki suma, prompt habre',
          "Janiw jach'a janiw jach'a"
        ],
        bodies: [
          'Sutiñam yanapaway. Archivonaka, prints, diff yanapaway.',
          'Bug ukhana. Nayax patience ukhana terminal. Sutiñam yanapaway.',
          'Stack trace, suspect file, alibi yanapaway. Nayax truth yanapaway.',
          'Bug ukhana trail. Repo ukhana lead yanapaway - nayax patch, close file yanapaway.',
          'Typo, segfault, architecture - keys yanapaway. Clean tests yanapaway.'
        ]
      },
      philosopher: {
        headlines: [
          'Código yanapaway. Ask.',
          'Blinking cursor, open mind',
          "Juk'amp question qalltañani",
          'Código amuyaway, ukha speak',
          'Repo revisijani churta jani'
        ],
        bodies: [
          '¿Kuna problem? Sutiñam yanapaway, ukha form, cause, solution amuyaway.',
          'Bug ukhana question. Share yanapaway; nayax read, reason, answer - patch yanapaway.',
          '¿Kuna build, ukha understand? Nayax first principles, edit, tests yanapaway.',
          'Sutiñam yanapaway. Archivonaka, tests, docs, report yanapaway.',
          'Path, puzzle, principle yanapaway. Logic trace, change, edit yanapaway.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo sail yanapaway',
          'OpenAmer helm ukhana, arrr',
          "¿Kuna task, cap'n?",
          'Ancla alza, teclado listo',
          'Yo ho! Orden esperta'
        ],
        bodies: [
          'Sutiñam yanapaway - bug, feature, cursed test - nayax chase yanapaway, matey. Diffs for plunder.',
          'Charts (code) yanapaway, hull patch, cannons (tests), clean PR.',
          "Pañaña uñt'ayäwipa, janiw qhipa. Janiw uñt'ayäwipa, janiw uñt'ayäwipa, janiw uñt'ayäwipa.",
          'Janiw qhipa, janiw qhipa, janiw qhipa.',
          'Janiw qhipa, janiw qhipa, janiw qhipa.'
        ]
      },
      shakespeare: {
        headlines: ['Janiw qhipa.', 'Janiw qhipa.', 'Janiw qhipa.', 'Janiw qhipa.', 'Janiw qhipa.'],
        bodies: [
          'Janiw qhipa.',
          'Janiw qhipa.',
          'Janiw qhipa.',
          'Janiw qhipa.',
          "Janiwa qillqañani. Janiwa qillqañani, janiwa qillqañani, janiwa qillqañani - ukhamaraki qillqañaniwa uñt'ayasiñani."
        ]
      },
      surfer: {
        headlines: [
          'Janiwa, janiwa, janiwa?',
          'Waves qillqañani, qillqañani, qillqañani',
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa'
        ],
        bodies: [
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa',
          'Janiwa, janiwa, janiwa'
        ]
      },
      teacher: {
        headlines: [
          'Janiwa, janiwa, janiwa',
          'Kuna yatiqañani jichha?',
          "Yatiyañataki list'atwa",
          'Ukhamara jutam',
          "Qalltañani jisk'a yatiyäwinakampi"
        ],
        bodies: [
          "Kuna qillqata, yatiyäwi, ukja jach'a falla manq'añatakiy. Kunataki ukja yatiyäma, ukja janiw qalltañakiwa, ukat jach'a yatiyäwinakampi",
          "Qillqata uñt'añataki, falla ch'amachañataki, ukja yatiyäwi yatiqañataki. Mayni mayniy yatiyäma",
          "Jak'aqi ukja falla. Mayni mayniy yatiyäma, ukat juma sapa yatiqañataki",
          "Qillqata t'aqt'añani, falla uñt'añani, ukat juma jach'a yatiyäwi yatiqañataki",
          "Yatiyäwi uñt'añani ukja qillqata. Yatiyäwinaka, uñt'añanaka, ukja yatiqañataki"
        ]
      },
      technical: {
        headlines: [
          "Shell list'atwa. Yatiyäwinakampi",
          'Agent loop janiw irnaqkiti',
          "Irnaqañataki list'atwa",
          'Stdin qillqawi',
          'Taki uñtawi'
        ],
        bodies: [
          "Repo ch'iqi, test janiw ch'iqi, ukax stack trace. Taqi: fs, git, exec, search, patch, http.",
          'Prompt qillqawi tool call uñtawi. Multi-file edit, test run, git op, ukax web fetch uñtawi.',
          'Task qillqawi. Plan janiw, tool call, output uñtawi. Logs stream inline; diffs pre-apply uñtawi.',
          'Natural language ukax, structured command ukax qillqawi. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Change qillqawi; diffs, test output uñtawi.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ready to help!',
          'openamer-san ukax qillqawi.',
          "*q'ipara keyboard sounds*",
          'ukhamaru yanapasiñani!',
          'qillqawi yur command!'
        ],
        bodies: [
          "jakiñataki ukja uñt'añani~ yanapirix uñt'añi, jach'añi, ukatwa t'aqt'añi, jach'a t'aqt'añani owo",
          "uksa sätä, jach'a k'asïta~ qhiläta ukatwa yanapirix jach'añi, nyuu~",
          "uksa sätä! uñt'añani, yanapirix uñt'añi, ukatwa t'aqt'añi owo",
          "repo path uka sätä ukja yanapirix uñt'añi uwu. jach'a k'asïta, yanapirix yanapañani~",
          "t'aqt'añani, uñt'añani, ukatwa PR-naka uñt'añani. sätä, amigox uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Kuna uñt'añani jichha?",
        'Kuna amuyasitaxa?',
        "Kuna uñt'añapa OpenAmer?",
        'Kuna ukan qalltañani?',
        "Kuna yanapawi kutt'añapawa?"
      ],
      bodies: [
        "Bug, branch, plan, ukja sätä. Repo uñt'añani ukatwa yanapirix yanapañani.",
        "Código, jutsa, ukja sätä. Uñt'añani ukatwa yanapirix yanapañani.",
        "Irpaway amtawi, ch'akiñataki path, ukja uñt'atäwina. Yanapañäniy action-man churayapxañataki.",
        "Irpaway jach'a jach'a problem, meta, ukja file. Nayra uñt'añäni ukatwa qhapaq steps-na churañäni.",
        'Irpaway context-na. Yanapañäni plan-man ukja fix-man churayapxañataki.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode yanapawayna. ¿Kuna yanapañäni?',
        "¿Kuna uñt'añäna ${label} OpenAmer?",
        "${label} mode list'unawa.",
        '¿Kuna yanapañäna ${label} OpenAmer?',
        '¿Kuna nayra qalltañäni?'
      ],
      bodies: [
        "Irpaway amtawi, file, ukja uñt'atäwina. Juma konfiguradox voice-na yanapañäni aka repo-na.",
        "Irpaway context ukja ch'akiñataki part-na. Juma konfiguradox personality-na yanapañäni.",
        "Irpaway problem, file, ukja uñt'atäwina. Juma konfiguradox personality-na yanapañäni.",
        'Churaway amtawi-na. Aka repo-na yanapañäni.',
        "Contexto mayt'ita, ukhamata ${label} modo ukhan jaysa."
      ]
    }
  },
  menu: {
    file: 'Qillqa',
    view: 'Uñjaña',
    agent: 'Yanapiri',
    help: 'Yanapa',
    newSession: 'Machaq qalltawi',
    settings: 'Wakichawi',
    sidebar: 'Larama',
    fileBrowser: 'Qillqa uñjaña',
    layoutEditor: 'Uñstawi askhaña',
    skills: 'Atipanaka',
    cron: 'Wakichata lurawinaka',
    profiles: 'Perfilnaka',
    agents: 'Yanapirinaka',
    artifacts: 'Artefaktunaka',
    keybinds: "Teclado jisk'a thakhinaka",
    about: 'OpenAmer tuqita',
    search: 'Thaqhaña',
    language: 'Aru',
    theme: 'Uñnaqa',
    themeLight: 'Qhana',
    themeDark: "Ch'amaka",
    themeSystem: 'Sistema'
  }
})
