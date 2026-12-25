import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ng — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ng = defineLocale({
  common: {
    error: 'Oshikalo',
    expand: 'Kuumbulisa',
    failed: 'Ku shikula',
    formatJson: 'Shungula JSON',
    free: 'Iyina',
    loading: 'Ikotanga…',
    notSet: 'Ahisetu',
    refresh: 'Tsikumuna',
    remove: 'Rikumuna',
    replace: 'Shindila',
    retry: 'Shikula',
    run: 'Tumba',
    send: 'Yeta',
    set: 'Bika',
    skip: 'Yika',
    update: 'Likana',
    on: 'Ku tula',
    off: 'Ku fiha',
    apply: 'Singisha',
    back: 'Kujika',
    save: 'Salva',
    saving: 'Salva…',
    cancel: 'Hitha',
    change: 'Yeta',
    choose: 'Sunga',
    clear: 'Pheha',
    close: 'Fumba',
    collapse: 'Fumbikila',
    confirm: 'Kambisela',
    connect: 'Linka',
    connecting: 'Linka…',
    continue: 'Qimela',
    copied: 'Kokopiwa',
    copy: 'Kopela',
    copyFailed: 'Kokopela akulekele',
    delete: 'Fikisa',
    docs: "Mikand'u",
    done: 'Kuna',
    tryHint: term => `“${term}” thử xem`
  },
  fileMenu: {
    revealFinder: 'Monha mu `Finder`',
    revealExplorer: 'Monha mu `File Explorer`',
    revealFileManager: 'Ovula folda e na',
    revealInSidebar: 'Songo muna muk wa mafayile',
    copyPath: 'Kopita nzila',
    copyRelativePath: 'Kopita nzila ya nhemba',
    rename: 'Chindikisa…',
    delete: 'Fima',
    renameTitle: 'Chindikisa',
    renameLabel: 'Zina ley ipula',
    deleteBody: 'Katobolekwa lixakulo — ungahuumba lapho.',
    pathCopied: 'Nzila ekopitwa',
    deleteTitle: name => `Xóa ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop kupumbeka',
    steps: {
      connectingGateway: 'Katambula lixaka lya desktop lya live',
      loadingSettings: 'Katandeka tungula ya OpenAmer',
      loadingSessions: 'Katandeka mikando ya nkando',
      startingDesktopConnection: 'Katandeka ukuxhumana kwa desktop',
      startingOpenAmerDesktop: 'Katandeka OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process isondile.',
      backgroundExitedDuringStartup: 'OpenAmer background process isondile nkondo ye ku tandeka.',
      backendStopped: 'Backend imeye',
      desktopBootFailed: 'Desktop kubeha',
      gatewayConnectionLost: 'Kueka xigandzo',
      gatewaySignInRequired: 'Xigandzo ximisekane',
      ipcBridgeUnavailable: 'Ponte ya IPC ya desktop ilipo.'
    },
    failure: {
      signInIncompleteTitle: 'Ondjila inopandela',
      signInIncompleteMessage: 'Muholholo wu ondjila wupumbere hinkwino ye tuyekeleti.',
      signInFailed: 'Ondjila inahwana',
      signInToRemoteGateway: 'Djidja ekateway ekale',
      identityProvider: 'wam kambela wu uhemba',
      title: 'OpenAmer nga tomboka',
      description:
        'Xigandzo xomisekani nga pfumelika. Yumba nzela zimwe zokupuluka eziti. Awala kutana awu ku zidhouti na zisetelo.',
      remoteTitle: 'Kusayika xigandzo yapatu',
      remoteDescription:
        'Musika wako wa xigandzo yapatu wa hela. Yanda ko tala ko ulongana. Awala kutana awu ku zidhouti na zisetelo.',
      retry: 'Yumba',
      repairInstall: 'Lulama okukweta',
      useLocalGateway: 'Yambula xigandzo yomatundu',
      gatewaySettings: 'Zisetelo za xigandzo',
      back: 'Buya',
      openLogs: 'Yunga mavilo',
      repairHint: 'Kululama kululamba uka installer futhi kumwe kutwala iminutsu eyingi emashinini atsakana.',
      signOutAndSignIn: 'Tuma ko & yanda ko',
      remoteFailureHint: 'Tala URL ya xigandzo nu-kusayika ku Zisetelo za Xigandzo, kana yambula xigandzo yomatundu.',
      hideRecentLogs: 'Hisa mavilo a tala',
      showRecentLogs: 'Yintha mavilo a tala',
      signedInTitle: 'Wakudikana',
      signedInMessage: 'Ulaka ku tala ko ulongana xigandzo yapatu…',
      remoteSignInHint: signInLabel =>
        `Đăng xuất khỏi phiên trình duyệt từ xa đã lưu, sau đó mở ${signInLabel}. Sử dụng gateway cục bộ để chuyển sang backend đi kèm.`,
      signInWithProvider: provider => `Đăng nhập bằng ${provider}`
    },
    desktopBootFailedWithMessage: message => `Khởi động desktop thất bại: ${message}`
  },
  notifications: {
    region: 'Tshegi-ti',
    hide: 'Taleka',
    show: 'Tumbuka',
    clearAll: 'Yima hinkwino',
    dismiss: 'Tala tshegi-ti',
    details: 'Tinonso',
    copyDetail: 'Kopya tinonso',
    copyDetailFailed: 'Akwali kutoma tinonso tshegi-ti',
    backendOutOfDateTitle: 'Muvelekele ya lihwile',
    backendOutOfDateMessage:
      'Muvelekele wa OpenAmer wa kulala kulwile neni desktop build yi one, futo anga sikwele faha. Lulama ku tshimbelela.',
    installMethodUnsupportedTitle: 'Ndlela yo pakisha inashambulwa',
    updateOpenAmer: 'Lulama OpenAmer',
    updateReadyTitle: 'Lulama lulundilile',
    seeWhatsNew: 'Tala mintshwa leyintshwa',
    errors: {
      elevenLabsNeedsKey: 'STT ya ElevenLabs ifuna ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'OpenAmer yatana ndi chave ya API (401).',
      gatewayAuthFailed: 'Ulemb wa authentication wa gateway yaheta — tala API_SERVER_KEY wako.',
      methodNotAllowed:
        'Backend ya desktop yatana request yoyo (405 Method Not Allowed). Ygeresa ku restart OpenAmer Desktop.',
      microphonePermission: 'Permission ya microphone yakatana.',
      openaiRejectedApiKey: 'OpenAI yatana ndi chave ya API.',
      openaiTtsNeedsKey: 'OpenAI TTS efunika VOICE_TOOLS_OPENAI_KEY kana OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI từ chối khóa API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Yongola speech-to-text wukutambula voice mode.',
      couldNotStartSession: 'Kwakutandika voice session',
      microphoneAccessDenied: 'Kufika kwa microphone kukatana.',
      microphoneConstraintsUnsupported: 'Mikano ya microphone tayi supported pa device yoyi.',
      microphoneFailed: 'Microphone yaheta',
      microphoneInUse: 'Microphone iri kunungunzika hi app idanda.',
      microphonePermissionDenied: 'Permission ya microphone yakatana.',
      microphoneStartFailed: 'Kwakutandika kufundisha microphone.',
      microphoneUnsupported: 'Runtime yoyi tayi support kufundisha microphone.',
      noMicrophone: 'Hatana microphone.',
      noSpeechDetected: 'Hatana speech',
      playbackFailed: 'Kuyvela kwa voice kaheta',
      recordingFailed: 'Kufundisha voice kaheta',
      transcriptionFailed: 'Kutoma voice kaheta',
      transcriptionUnavailable: 'A transcrição vocal ainda não está disponível.',
      tryRecordingAgain: 'Tenta gravar novamente.',
      unavailable: 'Voz indisponível'
    },
    native: {
      approvalTitle: 'É preciso aprovar',
      approveAction: 'Aprovar',
      rejectAction: 'Rejeitar',
      inputTitle: 'É preciso fornecer dados',
      inputBody: 'OpenAmer está à espera da tua resposta.',
      turnDoneTitle: 'OpenAmer terminou',
      turnDoneBody: 'A resposta está pronta.',
      turnErrorTitle: 'A tentativa falhou',
      backgroundDoneTitle: 'A tarefa em segundo plano terminou',
      backgroundFailedTitle: 'A tarefa em segundo plano falhou',
      creditsTitle: 'Créditos'
    },
    more: count => `${count} mo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} new change${count === 1 ? '' : 's'} dey available.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ficou sem créditos',
    fallbackMessage: 'A tua conta está sem créditos. Adiciona créditos para continuar.',
    openBilling: 'Abrir a facturação',
    addCredits: 'Adicionar créditos',
    dismiss: 'Dispensar',
    titleProvider: provider => `Hết tín dụng — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Ocultar a barra lateral',
    showSidebar: 'Mostrar barra lateral',
    search: 'Buscar',
    searchTitle: 'Buscar sesiones, vistas y acciones',
    swapSidebarSides: 'Invertir lados de la barra lateral',
    swapSidebarSidesTitle: 'Invertir los lados de sesiones y explorador de archivos',
    hideRightSidebar: 'Ocultar barra lateral derecha',
    showRightSidebar: 'Mostrar barra lateral derecha',
    muteHaptics: 'Silenciar vibraciones',
    unmuteHaptics: 'Activar vibraciones',
    openSettings: 'Abrir ajustes',
    openStarmap: 'Abrir grafo de memoria',
    openKeybinds: 'Atajos de teclado',
    layoutEditor: 'Editor de diseño',
    layoutEditorTitle: 'Moeditela ya layout â€” âŒ˜-click uulike layout',
    minimize: 'Okushunitha',
    maximize: 'Okukulisa',
    closeWindow: 'Dhiga'
  },
  keybinds: {
    title: 'Atajos de teclado',
    search: 'Buscar atajos…',
    rebind: 'Volver a asignar',
    reset: 'Restablecer al valor predeterminado',
    resetAll: 'Restablecer todo',
    pressKey: 'Presiona una tecla…',
    set: 'Yeka',
    categories: {
      composer: 'Mufundisi',
      profiles: 'Mikwama',
      session: 'Nkoka',
      navigation: 'Indlela',
      view: 'Loha'
    },
    actions: {
      'keybinds.openPanel': 'Vula mifumo yekibod',
      'nav.commandPalette': 'Vula paleta yemiyalo',
      'nav.commandCenter': 'Vula tsakala yemiyalo',
      'nav.settings': 'Vula mikwama',
      'nav.profiles': 'Vula mikwama yemitima',
      'nav.skills': 'Vula makota',
      'nav.messaging': 'Vula makhumho',
      'nav.artifacts': 'Vula mikombiso',
      'nav.cron': 'Vula mito yantlhabo',
      'nav.agents': 'Vula mitimali',
      'session.new': 'Nkoka entsha',
      'session.newTab': 'Ithebhu lenkoka litsha',
      'session.newWindow': 'Ifumba lintsafu',
      'session.next': 'Nkoka olulandelayo',
      'session.prev': 'Kipindi kilopita',
      'session.slot.1': 'Shuka kweni kipindi kya makon 1',
      'session.slot.2': 'Shuka kweni kipindi kya makon 2',
      'session.slot.3': 'Shuka kweni kipindi kya makon 3',
      'session.slot.4': 'Shuka kweni kipindi kya makon 4',
      'session.slot.5': 'Shuka kweni kipindi kya makon 5',
      'session.slot.6': 'Shuka kweni kipindi kya makon 6',
      'session.slot.7': 'Shuka kweni kipindi kya makon 7',
      'session.slot.8': 'Shuka kweni kipindi kya makon 8',
      'session.slot.9': 'Shuka kweni kipindi kya makon 9',
      'session.focusSearch': 'Tala kipindi',
      'session.togglePin': 'Pina / unpin kipindi kya makon',
      'workspace.newWorktree': 'Kibale kipya',
      'composer.focus': 'Lungisa muhandisi',
      'composer.modelPicker': 'Vula choosha ya mizela',
      'composer.voice': 'Yaza / yimishe inzalo',
      'view.toggleSidebar': 'Sungula nyumba yobeni ya kipindi',
      'view.toggleRightSidebar': 'Sungula tsogetsa ya fayili',
      'view.toggleReview': 'Sungula tsogetsa ya kukanza',
      'view.showFiles': 'Tsonga tsogetsa ya fayili',
      'view.showTerminal': 'Huluka terminal',
      'view.newTerminal': 'Terminal xina',
      'view.nextTerminal': 'Terminal ya olandhela',
      'view.prevTerminal': 'Terminal ya shanguluka',
      'view.closeTerminal': 'Pfuma terminal',
      'view.terminalSelection': 'Yi ndhemu ya terminal ku compositor',
      'view.closeTab': 'Pfuma tab',
      'view.reopenTab': 'Pfumagaini tab leyi pfumiwahi',
      'view.flipPanes': 'Hlambana makonde ya nkande',
      'appearance.toggleMode': 'Huluka buyise / nyama',
      'profile.default': 'Hlandukisa ndlopfu ya ximari',
      'profile.switch.1': 'Hlandukisa ndlopfu 1',
      'profile.switch.2': 'Hlandukisa ndlopfu 2',
      'profile.switch.3': 'Hlandukisa ndlopfu 3',
      'profile.switch.4': 'Hlandukisa ndlopfu 4',
      'profile.switch.5': 'Hlandukisa ndlopfu 5',
      'profile.switch.6': 'Hlandukisa ndlopfu 6',
      'profile.switch.7': 'Hlandukisa ndlopfu 7',
      'profile.switch.8': 'Hlandukisa ndlopfu 8',
      'profile.switch.9': 'Hlandukisa ndlopfu 9',
      'profile.switch.10': 'Muna perfil 10',
      'profile.switch.11': 'Muna perfil 11',
      'profile.switch.12': 'Muna perfil 12',
      'profile.switch.13': 'Muna perfil 13',
      'profile.switch.14': 'Muna perfil 14',
      'profile.switch.15': 'Muna perfil 15',
      'profile.switch.16': 'Muna perfil 16',
      'profile.switch.17': 'Muna perfil 17',
      'profile.switch.18': 'Muna perfil 18',
      'profile.next': 'Perfil oyo ekulandela',
      'profile.prev': 'Perfil oyo ekusoma',
      'profile.toggleAll': 'Yunga/totela mitale mitantu',
      'profile.create': 'Salа perfil',
      'composer.send': 'Tuma mokuzi',
      'composer.newline': 'Somba mokata mumwe',
      'composer.steer': 'Tambula mokolo oyo ekitobela',
      'composer.queue': 'Pika mokuzi',
      'composer.sendQueued': 'Tuma mokolo oyo ekusoma',
      'composer.mention': 'Tandika mifile, matandala, URL',
      'composer.slash': 'Paleta ya slash command',
      'composer.help': 'Aidja eseku',
      'composer.history': 'Pindulula popover / historia',
      'composer.cancel': 'Sika popover · kansela uwambo'
    },
    subtitle: open => `Nhấp vào phím tắt để gán lại · ${open} mở lại bảng này.`,
    conflictWith: label => `Đồng thời được gán cho “${label}”`
  },
  language: {
    label: 'Limi',
    description: 'Limi ye desktop interface.',
    saving: 'Limi esiku…',
    saveError: 'Limi yi fa nguni',
    switchTo: 'Vambula limi',
    searchPlaceholder: 'Tala malimi…',
    noResults: 'A si talile malimi'
  },
  settings: {
    closeSettings: 'Sika mapuluketo',
    exportConfig: 'Tuma config',
    importConfig: 'Ingisa config',
    resetToDefaults: 'Seta ku mituku',
    resetConfirm: 'Seta hinkwavo mapuluketo ku mituku ya `OpenAmer`?',
    exportFailed: 'Tuma ilundile',
    resetFailed: 'Seta ilundile',
    nav: {
      providers: 'Aimeekuli',
      providerAccounts: 'Akaunthe',
      providerApiKeys: 'Maki ya API',
      providerCustomEndpoints: 'Mapendzila a Xwirikaro',
      gateway: 'Sithubiso',
      apiKeys: 'Tyimboet & Mipindu',
      keybinds: 'Mfumukae tika',
      keysTools: 'Tyimboet',
      keysSettings: 'Tindila',
      archivedChats: 'Makambale eka Malunghana',
      about: 'Mupulavula',
      billing: 'Malipi',
      notifications: 'Mataleliko',
      plugins: 'Mawutsem',
      mcp: 'MCP',
      groups: {
        chat: 'Okupopya na iiyamukulo',
        connect: 'Okupitilila na iikeyi',
        behavior: 'Omikalo',
        surface: 'Okutalelapo',
        system: 'Ehangano'
      },
      appearanceViews: {
        display: 'Okumonika',
        language: 'Elaka',
        pet: 'Omukwathi',
        theme: 'Oshishani'
      },
      modelViews: {
        main: 'Omodelo gwopokati',
        fallback: 'Omodelo dhokugaluka',
        auxiliary: 'Omodelo dhokuyambidha',
        subagents: 'Omaagento gokohi',
        moa: 'Omuvangano gwomaagento'
      }
    },
    plugins: {
      empty: 'Caha, hakuna plugins ka desktop ehenguleni.',
      kinds: {
        bundled: 'ehanguleni',
        disk: 'pali disiki',
        runtime: 'ndjalo'
      },
      title: 'Mawutsem eka Desktop',
      blurb:
        'Mawedekelo ya UI leyi a lulamisiwe kunkopela — a bundelidziwe na lopoka, ko osi a la swakudzumiseke eka folda ya desktop-plugins (leyi OpenAmer a yianga). Ku y disablea kuvula mawutsem hiku eka sedeni hape mwiko wu hiku xika.',
      openFolder: 'Yikula folda ya mawutsem',
      rescan: 'Hindika',
      reveal: 'Bonisa eka mula wu kutala',
      enable: 'Yuma',
      disable: 'Kaleka',
      failed: 'Ku lopa',
      count: n => `${n} instalado`,
      manage: 'Longela i-plugin dya agent'
    },
    notifications: {
      title: 'Tumise',
      intro:
        'Tumise t desktop dya native, edi tali na toasts dya app. Di local kya sikoro — sikoro yohoko yohimaka eputasilo yayo.',
      enableAll: 'Yimela tumise',
      enableAllDesc: 'K switch lya nkaku. Yimise kuti ku yise tumise yohoko eyana.',
      focusedHint: 'Tumise dya ku fika dina ha yi nkwa OpenAmer nga pakati.',
      kinds: {
        approval: {
          label: 'Kudimeka kwa ku pfumela',
          description: 'Murundo u wimise ha u fimbu ku pfumela ku wana.'
        },
        input: {
          label: 'Linput yahinga',
          description: 'OpenAmer u yise ndjalo ya ku yeba nkoco ku tika ya password.'
        },
        turnDone: {
          label: 'Lukwalovo lwase fika',
          description: 'Luhambo lwase heta nga OpenAmer a nga pakati.'
        },
        turnError: {
          label: 'Luhambo lwa fa',
          description: 'Luhambo lwa heta na error.'
        },
        backgroundDone: {
          label: 'Murundo wapapata oheta',
          description: 'Murundo wa terminal o papata oheta.'
        },
        credits: {
          label: 'Tumise dya credit',
          description: 'Kulamba kwa kutanga kwakoma kuatala.'
        }
      },
      test: 'Tuma nduwiso yoyelela',
      testTitle: 'OpenAmer',
      testBody: 'Nduwiso zikutanga bwino.',
      testSent: 'Nduwiso yotumwa. Eshi taka kanafundulula, ongela wotumela wosystemu neFocus/Do Not Disturb.',
      testUnsupported: 'Osystemu oyu tayi supportinga nduwiso zya native.',
      completionSoundTitle: 'Tundila yotuna',
      completionSoundDesc: 'Tundila yotuna epwepo kana mwala wa mulungu wimala. Sala omosaka mwe oyeye.',
      completionSoundPreview: 'Onela'
    },
    sections: {
      model: 'Kibiyiso',
      chat: 'Komolo',
      appearance: 'Ndimbo',
      workspace: 'Mbandu',
      safety: 'Kikalangiso',
      memory: 'Kuyowola neKontekisto',
      voice: 'Lukwi',
      advanced: 'Yambawuka'
    },
    searchPlaceholder: {
      about: 'Lukwa-Lukwa lwa OpenAmer Desktop',
      config: 'Sindika...',
      gateway: 'Uhambo lwa gateway...',
      keys: 'Tala mifungiyela ya API...',
      mcp: 'Tala mizungu ya MCP...',
      sessions: 'Tala miphinga mikokosa...'
    },
    modeOptions: {
      light: {
        label: 'Ndimuka',
        description: 'Mifukidi ye kompyuta monanga'
      },
      dark: {
        label: 'Mpofeto',
        description: 'Mhalo ya iki epangalanga'
      },
      system: {
        label: 'Sistema',
        description: 'Landa kiipimika ya sistema'
      }
    },
    appearance: {
      title: 'Kipimika',
      intro:
        'Aya mipangiwa yekimyika ya kompyuta. Mokonde ulongo monanga; nkima yonganga yachitundu ki masundu nkima ya majongajongo.',
      colorMode: 'Mokonde ya masundu',
      colorModeDesc: 'Sala mokonde wuk 定 ka OpenAmer alanda kiipimika ya sistema.',
      toolViewTitle: 'Lemo la kufikilela ka thamasho',
      toolViewDesc: 'Product alisa masundu a thamasho; Technical alongo misekelo yonganga yepulukila.',
      uiScaleTitle: 'Ukombwa wa UI',
      translucencyTitle: 'Độ trong suốt của cửa sổ',
      translucencyDesc: 'Landa kompyuta yenu mu kipimisha konjila. macOS ni Windows kete.',
      backdropTitle: 'Mfunduko ya majongajongo',
      backdropDesc: 'Mifwana ya mstatue epi ekwela ulandela.',
      pet: {
        intro:
          'Tambeka mudyondzili wa swilima wa petdex uya tambula ponse OpenAmer ni kambuka, a ta yendeleela loko ku hola, a ta tika loko ku bengela.',
        restartHint:
          'Vamudyondzili vya mapefo vihurheleke ku tala — OpenAmer leyi ya ku kambuka e yi ku sungulela feature yi. Yika OpenAmer uyindulule, u tshame kwalaho.',
        on: 'Vhika',
        off: 'Sika',
        scaleTitle: 'Bunene',
        scaleDesc: 'Badelisa bunene ya mudyondzili wa ku tambula. Shambela hinkwako poshi.',
        roamTitle: 'Dambuka',
        roamDesc: 'Ayi nga a dambuka mu window hini a nga tshame.',
        chooseTitle: 'Keta mudyondzili',
        chooseDesc: 'Ku keta kwa wu kutambeka, ku futulela ku ambula.',
        searchPlaceholder: 'Tala vamudyondzili…',
        unreachable:
          'Kape na okuthika ko petdex gallery. Tala okukwatagana kwoye ndele u patulule omukanda nguka vali.',
        installedTag: 'Wakambekela',
        generatedTag: 'Kendwa',
        deleteBody: 'Hi yi fuma mudyondzili wu ku kongoma — a nga ka tambekwa.',
        deleteConfirm: 'Fuma',
        renameTitle: 'Tinika zina ra mudyondzili',
        renamePlaceholder: 'Tshita zina ra mudyondzili wu',
        renameSave: 'Salisa',
        noneAvailable: 'A kuna vamudyondzili vo tana ku vhika poshi.',
        turnOnFailed: 'Não foi possível ligar o bichinho.',
        turnOffFailed: 'Não foi possível desligar o bichinho.',
        title: 'Ehambo',
        noMatch: query => `Không có thú cưng nào khớp với "${query}".`,
        countCapped: (cap, total) => `Đang hiển thị ${cap} trên ${total} — nhập để thu hẹp kết quả.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Gỡ cài đặt ${name}`,
        delete: name => `Xóa ${name}`,
        deleteTitle: name => `Xóa ${name}?`,
        rename: name => `Đổi tên ${name}`,
        exportPet: name => `Xuất ${name}`,
        adoptFailed: slug => `Không thể nhận ${slug}`,
        uninstallFailed: slug => `Không thể gỡ cài đặt ${slug}`,
        renameFailed: slug => `Không thể đổi tên ${slug}`,
        exportFailed: slug => `Không thể xuất ${slug}`
      },
      embedsTitle: 'Mbumba t Privatiki',
      embedsDesc:
        'Etangolo likulungu lialoadwa kwawebusaiti vovitili (YouTube, X, …). Vambula liyimwe placeholder mumwe wovapambela; Alwasi lialoadwa ngokutautonoma; Yimwe likatela tikula tanzila.',
      embedsAsk: 'Vambula',
      embedsAlways: 'Alwasi',
      embedsOff: 'Yimwe',
      product: 'Yambula',
      productDesc: 'Umushang wa mashina okulumbuka omitungi no matandala matokoteka.',
      technical: 'Teknika',
      technicalDesc: 'Shuna maparembe nemivaro ya mashina no tushila tshinene.',
      themeTitle: 'Mbuno',
      themeDesc: 'Mapula yedesktop kanye. Omode uyaukatelwa unene.',
      installTitle: 'Shuna okutamwa eVS Code',
      installDesc:
        'Namuna id ya Marketplace extension (e.g. dracula-theme.theme-dracula) uku utoloke mbuno wawo wamana uyutone ku mapula adesktop.',
      installButton: 'Tamuna',
      installing: 'Iitambulwa…',
      installError: 'Sha likatela kutamwa mbuno lowo.',
      removeTheme: 'Fikisa mbuno',
      importedBadge: 'Iimportiwa',
      installPlaceholder: 'mofumekea.ekisenzão',
      uiScaleDesc: (percent: number) =>
        `Thay đổi tỷ lệ văn bản và điều khiển trong toàn bộ ứng dụng. Cmd/Ctrl cùng với +, - và 0 cũng có tác dụng. Hiện tại: ${percent}%.`,
      embedsReset: (count: number) => `Reiniciar ${count} permitido ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Đã lưu cho hồ sơ ${profile} — mỗi hồ sơ giữ chủ đề riêng.`,
      installed: name => `Đã cài đặt “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Green ya neon nge black — terminal ya matrix',
        ember: 'Crimson ya warm na bronze — mood ya forge',
        midnight: 'Blue-violet ya deep na makonde ya cool',
        mono: 'Grayscale ya pumbukirwa — minimal na eku kondisa',
        openamer: 'Neutrals ya glass na makonde ya blue ya OpenAmer',
        'openamer-2026': 'Omputu omneutro, amashilongo akakoteka, omusungi womupilula — omuyekelo womwaka 2026',
        slate: 'Omutala womubisi womudundo — omutala womupangululo omuyengulela'
      },
      themeSearchPlaceholder: 'Shuna omutala womwina kana i VS Code Marketplace…',
      themeMarketplaceTag: 'Eshi VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer para Ambiente de Trabalho',
      versionUnavailable: 'Versão indisponível',
      updates: 'Atualizações',
      checkNow: 'Verificar agora',
      checking: 'A verificar…',
      seeWhatsNew: 'Ver o que há de novo',
      updateNow: 'Atualizar agora',
      releaseNotes: 'Notas de versão',
      onLatest: 'Está na versão mais recente.',
      installing: 'Uma atualização está a ser instalada.',
      cantUpdate: 'Esta versão não pode atualizar-se a partir da aplicação.',
      cantReach: 'Não foi possível contactar o servidor de atualizações.',
      tapCheck: 'Toque em "Verificar agora" para procurar atualizações.',
      justNowSuffix: '· agora mesmo',
      automaticUpdates: 'Atualizações automáticas',
      automaticUpdatesDesc:
        'O OpenAmer procura atualizações automaticamente em segundo plano e avisa quando uma estiver disponível.',
      never: 'nunca',
      justNow: 'agora mesmo',
      version: value => `Phiên bản ${value}`,
      updateReady: count => `Một bản cập nhật mới đã sẵn sàng (bao gồm ${count} thay đổi${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kiểm tra lần cuối ${age}`,
      branchCommit: (branch, commit) => `Nhánh ${branch} · Commit ${commit}`,
      minAgo: count => `${count} ominute dha pita`,
      hoursAgo: count => `${count} iita ya pita`,
      daysAgo: count => `${count} omasiku ga pita`
    },
    config: {
      none: 'Kashila',
      noneParen: '(Kashila)',
      builtinOnly: 'Kokila kwa ndji',
      notSet: 'Seyi',
      commaSeparated: 'Tinyana tixululome',
      loading: 'Ku tshika ndemela ya OpenAmer...',
      emptyTitle: 'Kushila konovera',
      emptyDesc: 'Sehasha sino sina tindzexe ti replaceka.',
      failedLoad: 'Kutshika tindzexe ku fela',
      autosaveFailed: 'Ku savinga hi ku fela',
      imported: 'Ndemela ya katswayo',
      invalidJson: 'JSON ya ndemela leyi nga yi nandziha',
      keepAwakeTitle: 'Leyika khomputa yi nga lali',
      keepAwakeDesc:
        'Susa khomputa ukutala i lali, swa nkarhi lowu tika swi nkarhi lowu tika yi ndzi ku endla. Skrini a nga titimela.'
    },
    credentials: {
      pasteKey: 'Namela ki',
      optional: 'Ndi ya nkoka',
      enterValueFirst: 'Nyingula ndzi swa sungula.',
      couldNotSave: 'A nga swi kota ku savinga password.',
      remove: 'Susa',
      getKey: 'Kuma ki',
      saving: 'Kuikonga',
      pasteLabelKey: label => `Dán khóa ${label}`
    },
    envActions: {
      credentialActions: 'Milimo ya madungi',
      manageInKeys: 'Lawula kokuari makiye la API',
      docs: 'Makumbo',
      hideValue: 'Tumbuka nhangi',
      revealValue: 'Eshi nhangi',
      replace: 'Pindulula',
      set: 'Heta',
      clear: 'Halisa',
      actionsFor: label => `Hành động cho ${label}`
    },
    gateway: {
      loading: 'Ku karéka mikwambiliro ya kiyingeli...',
      unavailableTitle: 'Mikwambiliro ya kiyingeli ilandali',
      unavailableDesc: 'Isitalo ya IPC desktop ilandela mikwambiliro ya kiyingeli.',
      title: 'Ukulandana kwa kiyingeli',
      envOverride: 'Kusefula kwa siphiwo sya nambwalo',
      intro:
        'OpenAmer Desktop ota tameke gateway yayo yopamukunda paushimba. Longitha gateway yokokule ngele owa hala app ndjika yi lawule OpenAmer backend tayi longo nale momashina umwe nenge komeho lyoproxy ya inikilwa. Hoolola profile pevi opo u pe yo host yayo yokokule.',
      appliesTo: 'Ambanza ku',
      allProfiles: 'Mokulo wohi',
      defaultConnection: 'Ukulandana wa pakelo kwa mokulo wohi wina onse asinene ku sefula siphiwo sya nambwalo.',
      envOverrideTitle: 'Siphiwo sya nambwalo zilongo sesita yi desktop.',
      envOverrideDesc:
        'Hana OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN u shikule mikwambiliro ya kuikonga enaku eyila.',
      cloudNoAgents: {
        before: 'Não foram encontrados agentes nesta conta. Crie um no',
        linkText: 'portal OpenAmer',
        after: ', depois atualize.'
      },
      cloudRefresh: 'Atualizar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'Não foi possível carregar os seus agentes OpenAmer Cloud',
      cloudConnectFailed: 'Não foi possível conectar a esse agente',
      cloudSignInFailed: 'A autenticação no OpenAmer Cloud falhou',
      cloudSignedOutTitle: 'Sessão do OpenAmer Cloud terminada',
      cloudSignedOutMessage: 'Sessão do OpenAmer Cloud limpa.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudAgentProvisioning: 'A provisionar…',
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL base para o backend do painel remoto. São suportados prefixos de caminho, por exemplo /openamer.',
      probing: 'A verificar como este gateway autentica…',
      probeError:
        'Ainda não foi possível alcançar este gateway. Verifique o URL — o método de autenticação aparecerá depois de este responder.',
      signedIn: 'Sessão iniciada',
      signIn: 'Iniciar sessão',
      signOut: 'Tupa sessão',
      authTitle: 'Uku landila',
      authSignedInPassword:
        'Gateway iyi itumia zina lyomutuma ni fasiwoti. Ni landile; sessão yi hulikiswa hi ku colekisa.',
      authSignedInOauth: 'Gateway iyi itumia OAuth. Ni landile; sessão yi hulikiswa hi ku colekisa.',
      authNeedsPassword: 'Gateway iyi itumia zina lyomutuma ni fasiwoti. Landila ku hana app ya kompyuta.',
      tokenTitle: 'Tokeni yo sessão',
      tokenDesc:
        'Tokeni yo sessão yo dashboard o ri hikwambela ku fiha REST ni WebSocket. Sala eka ku pakela token o pakelwe.',
      savedToken: 'O pakelwe',
      pasteSessionToken: 'Bika tokeni yo sessão',
      testRemote: 'Kulumba gateway ya remote',
      saveForRestart: 'Pakela onge sessão itumbulwe',
      saveAndReconnect: 'Pakela u landulise',
      diagnostics: 'Olongulo',
      diagnosticsDesc: 'Yana `desktop.log` mu mulongoli wa mafayelo — hikuwa ya nkoba gateway.',
      openLogs: 'Vula mabondelo',
      incompleteTitle: 'Gateway ya remote ayi kulungili',
      incompleteSignIn: 'Landila URL ya remote u landile ngambili yi ku landulela gateway.',
      incompleteToken: 'Landila URL ya remote ni tokeni yo sessão ngambili yi ku landulela gateway.',
      incompleteSignInTest: 'Landila URL ya remote u landile ngambili yi ku kulumba.',
      incompleteTokenTest: 'Landila URL ya remote ni tokeni yo sessão ngambili yi ku kulumba.',
      enterUrlFirst: 'Pamba URL ya kule.',
      restartingTitle: 'Koneksaun ya gateway ekulukula.',
      savedTitle: 'Settings ya gateway salwa.',
      restartingMessage: 'OpenAmer Desktop u hlanganekela nge settings salwa — shell ekala.',
      savedMessage: 'Salwa ku restart esekulula.',
      reachableTitle: 'Gateway ya kule eshitshika.',
      signedOutTitle: 'Wakulukene.',
      signedOutMessage: 'Sessão ya gateway ya kule yakangwa.',
      failedLoad: 'Akwafana ku loading settings ya gateway.',
      signInFailed: 'Kulomesha kwakwanana.',
      signOutFailed: 'Kulomesha kununa.',
      testFailed: 'Teste ya gateway ya kule yakwafana.',
      applyFailed: 'Akwafana ku kendisha settings ya gateway.',
      saveFailed: 'Akwafana ku salwa settings ya gateway.',
      sshTitle: 'Konekta nge SSH.',
      sshDesc:
        'OpenAmer e launchiwanga kule nge SSH futhi tunneliwanga kuna app hii — hakuna into oyofanela ku starta wala ku wana. Efunika kuva ni SSH access esekuluka nge key kuma host.',
      sshTrustHint: 'Host key yal first yat trusted futhi pinwanga; shikulusho kakuhemu kinuna.',
      sshHostTitle: 'Muchima',
      sshHostDesc: 'user@host, kana alias ya Host yakwa ~/.ssh/config.',
      sshHostPick: 'Chagua muchima…',
      sshHostPickTitle: 'Hosa',
      sshHostPickDesc: 'Atundu ya Hosa eka ~/.ssh/config, kana Eyambula nyika.',
      sshHostCustom: 'Eyambula (tambula nande)…',
      sshUserTitle: 'Munyanya',
      sshUserDesc: 'Ikuwa = ~/.ssh/config kana umunyanya wa sweswo.',
      sshUserPlaceholder: 'Kue ~/.ssh/config',
      sshPortTitle: 'Porta',
      sshPortDesc: 'Ikuwa = 22 kana porta ya ~/.ssh/config.',
      sshKeyTitle: 'Dosi ya identity',
      sshKeyDesc: 'Endala ya mokinya wa nprivado. Ikuwa = ssh-agent kana ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Endala ya OpenAmer (faka)',
      sshOpenAmerPathDesc: 'Endala yoponona ya openamer ya kule. Ikuwa = funa nande.',
      sshOpenAmerPathPlaceholder: 'funa nande',
      sshTestConnection: 'Ingima SSH',
      sshConnect: 'Kalula',
      sshButtonsHint: 'Sala ufumbe kombo ya mbo. Kalula ule uli kalula pakalule.',
      sshIncompleteHost: 'Tambula hosa ya SSH kombo wa kalula.',
      sshErrUnreachable: 'Akwatali ku fika eka hosa eka SSH. Kuna hosa, porta, ni mnetiwa yakwe.',
      sshErrAuth:
        'SSH authentication i lundile. Fula mokinya yakwe eka ssh-agent (ssh-add) kana u pandeke IdentityFile eka ~/.ssh/config — OpenAmer u kondisa ssh ngative ko soroma.',
      sshErrHostKey:
        'Mokinya wa hosa u ndjidrile nimwe uli kalula. Kuna ko kwalula, ndala u tambula ssh-keygen -R <host> uli kalula shili.',
      sshErrNotInstalled:
        'O OpenAmer não está instalado no anfitrião remoto. Instale-o lá (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ou defina o caminho do OpenAmer.',
      sshErrPlatform:
        'Plataforma remota não suportada. O modo SSH do OpenAmer Desktop suporta anfitriões remotos Linux, macOS e Windows.',
      sshErrTimeout: 'A ligação SSH expirou por tempo limite. O anfitrião pode estar inacessível ou em suspensão.',
      sshErrUpdateRequired: 'Atualize o OpenAmer no anfitrião remoto antes de ligar com o Desktop SSH.',
      sshErrUnknown: 'Falha na ligação SSH.',
      modeTitle: 'Oshikwananike',
      localTitle: 'Oshiseko oshi kwa Ndongo',
      localDesc: 'Tungula OpenAmer omuyikeshi omushina ku localhost. Yeno ye ntungu eshi kongelwa eshike.',
      inheritTitle: 'Shiisa omushiseko omuduku',
      inheritDesc: 'Katika ushike wuwe u override woshifana, shiisa omushiseko omuduku.',
      remoteTitle: 'Oshiseko oshi kwa kuleyo',
      remoteDesc: 'Tambula omuyikeshi wa desktop ku OpenAmer omuyikeshi okwa kuleyo.',
      remoteAuthHint:
        'Oshiseko oshi sha ku hosting oshi shiisa ne OAuth kana ushinoma no pasiwondi; oshi shinikela eshike nga shiisa ne token ya session.',
      cloudDesc: 'Tungula OpenAmer Cloud kumwe ukwike, yuna omashiki a ku mulongo wuwe — hatii URL yo ku paste.',
      cloudSignIn: 'Tungula ku OpenAmer Cloud',
      cloudSignedIn: 'Wotunga ku OpenAmer Cloud',
      cloudNeedsSignIn: 'Tungula ku OpenAmer Cloud wulola omashiki a ku mulongo wuwe.',
      cloudSignedInDesc: 'Wotunga. Yuna omushiki omulala; session yakutumbuka awiho.',
      cloudAgentsTitle: 'Omashiki a wuwe',
      cloudOrgPickerTitle: 'Yuna omulongo',
      cloudOrgSelect: 'Yikana',
      cloudOrgChange: 'Shikulisa omulongo',
      cloudLoadingAgents: 'Mitumbiko yomitanga â€¦',
      cloudTitle: 'OpenAmer Mpungululo',
      cloudSignInTitle: 'OpenAmer Mpungululo',
      profileConnection: profile =>
        `Kết nối chỉ được sử dụng khi “${profile}” là hồ sơ hoạt động. Chọn Sử dụng gateway mặc định để xóa ghi đè.`,
      cloudOrgRole: role => `Vai trò: ${role}`,
      cloudConnectedTo: name => `Đã kết nối với ${name}.`,
      cloudStatusLabel: status => `Oshilele: ${status}`,
      signInWith: provider => `Đăng nhập bằng ${provider}`,
      authNeedsOauth: provider =>
        `Gateway này sử dụng OAuth. Đăng nhập bằng ${provider} để ủy quyền cho ứng dụng desktop này.`,
      existingToken: value => `Token hiện có ${value}`,
      connectedTo: (baseUrl, version) => `Đã kết nối với ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Có thể tiếp cận: ${host} (${platform}) — Tìm thấy OpenAmer`
    },
    keys: {
      loading: 'A carregar chaves de API e credenciais...',
      failedLoad: 'Falha ao carregar as chaves de API',
      empty: 'Ainda não há nada configurado nesta categoria.'
    },
    mcp: {
      loading: 'A carregar servidores MCP...',
      failedLoad: 'Falha ao carregar a configuração do MCP',
      nameRequiredTitle: 'Nome obrigatório',
      nameRequiredMessage: 'Dê a este servidor MCP uma chave de configuração.',
      objectRequired: 'A configuração do servidor deve ser um objeto JSON',
      invalidJson: 'JSON do MCP inválido',
      saveFailed: 'Falha ao salvar',
      removeFailed: 'Falha ao remover',
      gatewayUnavailableTitle: 'Gateway indisponível',
      gatewayUnavailableMessage: 'Volte a ligar o gateway antes de recarregar o MCP.',
      reloadedTitle: 'Ferramentas MCP recarregadas',
      reloadedMessage: 'Os novos esquemas de ferramentas aplicam-se a turnos novos.',
      reloadFailed: 'MCP itola la cilafu',
      savedTitle: 'Sivu ya MCP yo ikwama',
      newServer: 'Sivu lya shambwe',
      reload: 'Tola MCP la shambwe',
      reloading: 'MCP itola...',
      emptyTitle: 'A ku na sivu ya MCP',
      emptyDesc: 'Yikwisa sivu ya stdio kana HTTP ku veula maka ya MCP.',
      disabled: 'ku kumina',
      editServer: 'Lungisa sivu',
      name: 'Dzina',
      serverJson: 'JSON ya sivu',
      remove: 'Susa',
      saveServer: 'Ikwama sivu',
      test: 'Kokesha ekhashisinyi',
      testing: 'ku kokesha...',
      testFailed: 'Ekhashisinyi ya cilafu',
      tabServers: 'Sivu',
      tabCatalog: 'Kataloga',
      catalogLoading: 'Kataloga ya MCP ikaatela...',
      catalogLoadFailed: 'Kataloga ya MCP ya cilafu ku katela',
      catalogEmpty: 'Tadala ta katalogi tetiyela.',
      catalogInstalled: 'Ehambo',
      catalogEnabled: 'Kambiselwa',
      catalogNeedsInstall: 'Ekwala ku sesha',
      catalogInstall: 'Ehambo',
      catalogInstalling: 'Ku ehambela...',
      catalogEnvRequired: 'Dika mitila eya kwanikela emilango ehova usefa kumbe hokwale.',
      statusConnecting: 'Ku lulamika…',
      statusNeedsAuth: 'Ekwala ku tumeka authentication',
      statusError: 'Ndyikulo',
      statusOff: 'Kole',
      allServers: 'Maserver ake',
      authenticatedTitle: 'Ku tumeke authentication',
      waitingForBrowser: 'Ku lintwela browser…',
      authenticate: 'Tuma authentication',
      unsavedConnect: 'Kutalongana — bika `mcp.json` ku lulamika.',
      noOutput: 'Tadala yeti ka output.',
      savedMessage: name => `${name} otashi longo konima sho MCP ya tulululwa.`,
      testOk: count => `Đã kết nối — có sẵn ${count} công cụ${count === 1 ? '' : 's'}`,
      enableServer: name => `Bật ${name}`,
      disableServer: name => `Tắt ${name}`,
      serverEnabled: name => `${name} ya pitikwa — otashi longo momathimbo omape.`,
      serverDisabled: name => `${name} ya imbiwa — otashi longo momathimbo omape.`,
      toggleFailed: name => `Không thể chuyển đổi ${name}`,
      catalogInstallStarted: name => `Đang cài đặt ${name}... sẽ áp dụng cho các phiên mới sau khi hoàn tất.`,
      catalogInstallFailed: name => `Cài đặt ${name} thất bại`,
      catalogEnvPrompt: name => `${name} oya pumbwa omauyelele gokwiingila`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ya pitikwa`,
      authenticatedMessage: (server, count) => `${server}: iilongitho ${count}`,
      enableTool: tool => `Bật ${tool}`,
      disableTool: tool => `Tắt ${tool}`
    },
    model: {
      loading: 'Ku loadela mtulilo wa modeli...',
      appliesDesc:
        'Otayi kwatela mo oosesheni yipe. Longitha oshipilwa shokuhoolola model mokomposer opo u shintule mbala chat tayi longo.',
      provider: 'Mupovideri',
      model: 'Modelo',
      applying: 'A aplicar...',
      defaultsLabel: 'Predefinições',
      reasoning: 'Raciocínio',
      reasoningOff: 'Desligado',
      defaultsFailed: 'Falha ao guardar as predefinições do modelo',
      auxiliaryTitle: 'Modelos auxiliares',
      resetAllToMain: 'Redefinir todos para o principal',
      auxiliaryDesc:
        'As tarefas auxiliares são executadas no modelo principal por predefinição. Atribua um modelo dedicado a qualquer tarefa para substituir.',
      setToMain: 'Definir como principal',
      change: 'Alterar',
      autoUseMain: 'automático · usar o modelo principal',
      providerDefault: '(predefinição do fornecedor)',
      fallbackAdd: 'Adicionar alternativa',
      fallbackEmpty: 'Não há modelos alternativos — o modelo predefinido é utilizado a menos que falhe.',
      notInCatalog:
        'não consta na lista de modelos deste fornecedor — as chamadas podem recorrer a um modelo de reserva.',
      tasks: {
        vision: {
          label: 'Visão',
          hint: 'Análise de imagens'
        },
        web_extract: {
          label: 'Extração da web',
          hint: 'Resumo da página'
        },
        compression: {
          label: 'Kunungama',
          hint: 'Kununga kontexto'
        },
        skills_hub: {
          label: 'Khubo ya skills',
          hint: 'Kuroka skills'
        },
        approval: {
          label: 'Kusimukwa',
          hint: 'Kusimuka intelligent'
        },
        mcp: {
          hint: 'Kupambuza zinkumbuso za MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kupanga titulu',
          hint: 'Titulu za sesaun'
        },
        curator: {
          label: 'Mucurátor',
          hint: 'Kongorola kusekisa ya skills'
        }
      },
      moaDesc:
        'Yunga omutala womulongo omuna omizana eyiitavela omumodelo ku Mixture of Agents. Omufungulelo ndi omumodelo ohuna omushilongo — oye ekanda omutale womushini wonimikondo, nomuyele womulongo womutale uulililwa kumudili wowo.',
      staleAux: (count, names, provider) =>
        `${count} omutale womuyambekida${count === 1 ? '' : 's'} (${names}) uye ekanda ku ${provider}, ngoye omumodelo womwina.`,
      otherProviders: 'amadili enge',
      setDefault: 'Yumba omuyekelo',
      addPreset: 'Yongera omutala',
      addReference: 'Yongera omumodelo womudundo',
      aggregator: 'Omufungulelo'
    },
    providers: {
      disconnectInTerminal: 'Desconectar (executa o comando de remoção no terminal)',
      removedTitle: 'Conta removida',
      noProviderKeys: 'Nenhuma chave de API de provedores disponível.',
      searchKeys: 'Procurar provedores…',
      noKeysMatch: 'Nenhum provedor corresponde à sua pesquisa.',
      localEndpoint: {
        title: 'Endpoint local / personalizado',
        description:
          'Aponte o OpenAmer para qualquer endpoint compatível com OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'A carregar provedores...',
      connectAccount: 'Kongeka akonti',
      haveApiKey: 'Une chave ya API?',
      intro:
        'Dondoka ne subskripsaun — akwanga chave ya API ya kunika. OpenAmer yadondoka brauser kuje, kaha muna app.',
      connected: 'Kongekwa',
      collapse: 'Femba',
      connectAnother: 'Kongeka moto ozimwe',
      otherProviders: 'Moto izimwe',
      disconnect: 'Katana',
      removeConfirm: provider => `Xóa ${provider}?`,
      removeExternalGeneric: provider => `${provider} otayi pangelwa ku CLI yayo — yi kuthamo kwinya.`,
      removeKeyManaged: provider => `${provider} oya longekidhwa noshapi sha API. Yi kuthamo mIiyapi ya API.`,
      removeTerminalConfirm: (provider, command) =>
        `Ngắt kết nối ${provider}? Thao tác này sẽ chạy "${command}" trong terminal để xóa thông tin xác thực.`,
      removeTerminalRunning: provider => `Đang chạy ngắt kết nối ${provider} trong terminal…`,
      removedMessage: provider => `${provider} oya kuthwamo.`,
      failedRemove: provider => `Không thể xóa ${provider}`
    },
    sessions: {
      loading: 'A carregar sessões arquivadas…',
      archivedTitle: 'Sessões arquivadas',
      emptyArchivedTitle: 'Nada arquivado',
      emptyArchivedDesc: 'Arquive uma conversa para a ocultar aqui.',
      unarchive: 'Desarquivar',
      deletePermanently: 'Eliminar permanentemente',
      restored: 'Restaurado',
      autoArchiveTitle: 'Arquivar automaticamente conversas inativas',
      autoArchiveDesc:
        'Arquive automaticamente conversas em que não interage há algum tempo. As conversas fixadas nunca são arquivadas e nada é eliminado — as conversas arquivadas apenas mudam para aqui.',
      autoArchiveDaysLabel: 'Arquivar após',
      autoArchiveDaysUnit: 'dias de inatividade',
      autoArchiveFailed: 'Kuakola ku songulela ku yola ngudekere',
      defaultDirTitle: 'Diresiõ ya porojekite eyi ya ntoko',
      defaultDirDesc:
        'Matalula a ma sungula ena kati komi komu nga utate kutola ena. Sala leyi nkonde ku yiseka dikani ya wanda.',
      change: 'Tindika',
      choose: 'Yula',
      clear: 'Seka',
      notSet: 'Isekile',
      failedLoad: 'Kuakola ku loadila matalula a ya arquivada',
      unarchiveFailed: 'Kuakola ku fuma ku arquiva',
      deleteFailed: 'Kuakola ku fuma',
      updateDirFailed: 'Kuakola ku songulela diretório ya ntoko',
      clearDirFailed: 'Kuakola ku seka diretório ya ntoko',
      archivedIntro:
        'Omitumba yookapama ihidingike monsitebe ya mutala, kodese mesilong hinkwoco yeetokoka. Ctrl/âŒ˜-click ombika monsitebe ya mutala ndokutambula.',
      defaultDirUpdated:
        'Mufolodolo wa projeke default uutambululwe â€” tambula ombika mpya (Ctrl/âŒ˜+N) mokutadhana kuishaka',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Xóa vĩnh viễn "${title}"? Hành động này không thể hoàn tác.`,
      defaultsTo: label => `Mặc định là ${label}.`
    },
    toolsets: {
      noProviderOptions: 'Uyi mbuyangu ulina gonaha — yiseka wu fika neka yilwilo yoko.',
      noProviders: 'Aashi gonaha gonapewo gonopalula mbuyangu wu.',
      ready: 'Ku kwalwa',
      needsSignIn: 'U shuna oku dhinga',
      needsSetup: 'U shuna kusetupa',
      openamerIncluded: 'U kambincludedwa nesubscription ya OpenAmer — dhinga ku OpenAmer Portal wu activate.',
      openamerAuthNeededTitle: 'Dhinga ku OpenAmer Portal',
      openamerAuthSignIn: 'Dhinga',
      openamerAuthDoneTitle: 'OpenAmer Portal u kambconnecta',
      openamerAuthDoneMessage: 'Subscription yoko backends o mitumbuka yoko.',
      openamerAuthFailed: 'OpenAmer Portal wu dhinga hakuna ku fikela.',
      noApiKeyRequired: 'Aashi API key yilongo.',
      postSetupInstalledHint: 'U fikisite. Shuna kusetupa nokutuna shiku u shuna.',
      postSetupRun: 'Shuna kusetupa',
      postSetupRerun: 'Shuna kusetupa',
      postSetupInstalled: 'U fikisite',
      postSetupRunning: 'U fikisa…',
      postSetupStarting: 'U tartanga…',
      postSetupCompleteTitle: 'U fikisite',
      postSetupErrorTitle: 'U fikisite, kombeline shiku u kuna',
      loadingConfig: 'Ku loadila kuongola',
      savedTitle: 'Ukuatulamo w hulile',
      removedTitle: 'Ukuatulamo w fumbiwe',
      set: 'Yika',
      notSet: 'Isekile',
      selectedTitle: 'Mucungulume w yatambulwa',
      failedLoad: 'Kuakola ku loadila kuongola kwa maturuki',
      webCapabilityUnset: 'Não definido',
      webUseForSearch: 'Usar para pesquisa',
      webUseForExtract: 'Usar para extração',
      webUsedForSearch: 'Backend de pesquisa',
      webUsedForExtract: 'Backend de extração',
      loadingModels: 'A carregar o catálogo de modelos...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'Em uso',
      modelDefault: 'predefinido',
      modelInactiveHint: 'Selecione primeiro este backend para alterar o seu modelo.',
      modelSelectedTitle: 'Modelo selecionado',
      terminalBackend: {
        sectionTitle: 'Backend de execução',
        loading: 'A verificar os backends de execução…',
        failedLoad: 'Não foi possível carregar os backends de terminal',
        ready: 'Pronto',
        needsSetup: 'Precisa de configuração',
        unavailable: 'Indisponível',
        inUse: 'Em uso',
        selectedTitle: 'Backend selecionado',
        needsSetupHint: 'Pode selecionar este backend agora — os comandos falharão até a configuração estar concluída.',
        selectedMessage: backend =>
          `Omalombwelo goshikaha shomalombwelo otaga longithwa ngashingeyi okupitila mu ${backend}. Osha guma omathimbo gomilonga omape.`,
        failedSelect: backend => `Osha nyengwa okuhoolola ${backend}`
      },
      savedMessage: key => `${key} oya tulwa pethimbo.`,
      removedMessage: key => `${key} oya kuthwa mo.`,
      failedSave: key => `Lưu ${key} thất bại`,
      failedRemove: key => `Xóa ${key} thất bại`,
      failedReveal: key => `Không thể hiển thị ${key}`,
      removeConfirm: key => `Xóa ${key} khỏi .env?`,
      selectedMessage: provider => `${provider} otayi longo ngashingeyi.`,
      failedSelect: provider => `Không thể chọn ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} oya pungulwa, ihe itayi tameke okulonga sigo wa ninga elogelo mOmweelo gwaOpenAmer.`,
      postSetupHint: step => `Backend này cần cài đặt một lần (${step}). Chạy trên máy này — có thể mất vài phút.`,
      postSetupCompleteMessage: step => `${step} oya tulwa mo.`,
      postSetupErrorMessage: step => `Kiểm tra nhật ký ${step}.`,
      postSetupFailed: step => `Chạy thiết lập ${step} thất bại`,
      webSearchActive: backend => `Konga: ${backend}`,
      webExtractActive: backend => `Kutha mo: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} otayi ungaunga ngashingeyi na ${capability} yointaneta.`,
      failedSelectCapability: provider => `Okutula ${provider} osha ndopa`,
      modelCount: count => `${count} omodela${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} otayi longo momathimbo omape gokulonga.`,
      failedSelectModel: model => `Osha nyengwa okuhoolola ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Omithika gopaumwene',
      delete: 'Dhimina omuthika',
      emptyTitle: 'Kape na omithika gopaumwene',
      emptyDesc: 'Gwedha omuthika OpenAI-compatible kohi.',
      providerId: 'ID yomugandji',
      endpointUrl: 'URL yomuthika',
      defaultModel: 'Omodelo gwonena',
      apiKey: 'Okeyi yAPI',
      useForNewChats: 'Longitha momapopyo mape',
      discover: 'Tseka mohlaka',
      newEndpoint: 'Motho o ntšha'
    },
    computerUse: {
      checking: 'Go hlola seemo ya Computer Use…',
      installHint: 'Fala cua-driver backend o fa tlase ho laola mochine oo.',
      screenRecording: 'Go rekota skrini',
      driverHealth: 'Bokelo ba driver',
      ready: "Computer Use o lokile. Kopa agent hore a nke kopo eo 'me a click hae."
    },
    uninstall: {
      dangerZone: 'Sebetsa sa kotsi',
      confirm: 'Bekga go fana',
      action: 'Fana OpenAmer',
      guiTitle: 'Fana Chat GUI feela',
      guiDesc: 'Tloha kopo ena ya desktop. OpenAmer agent, config ya hao le dithata di dula.',
      guiConsequence: 'Chat GUI ya desktop (kopo ena le data ya hao)',
      liteTitle: 'Fana GUI + agent, boloka data ya hao',
      liteDesc:
        'Tloha kopo le OpenAmer agent, empa boloka config, dithata le secrets bakeng sa ho fana ka nako e tlang.',
      liteConsequence: 'Chat GUI le OpenAmer agent (config, dithata le secrets di a bolokwa)',
      fullTitle: 'Fana tsohle',
      fullDesc:
        'Tloha kopo, agent le data yohle ya mosebelisi - config, dithata, mesebetsi e hlokomileng, secrets, logs.',
      fullConsequence: 'TSOHLE - Chat GUI, OpenAmer agent, le config, dithata, secrets le logs tsa hao tsohle'
    },
    billingUi: {
      threshold: 'Khatello',
      thresholdAria: 'Khatello ya ho refill a kotobela',
      reloadTo: 'Hlohela ho fihlela',
      reloadToAria: 'Boholo ba ho hlohela bo refill a kotobela',
      turnOffQuestion: 'Ho refill a kotobela a ka o tla?',
      turnOff: 'Kha',
      disable: 'Kundika',
      openVerification: 'Opena ipa ye kuongonja',
      dismiss: 'Vonga',
      waiting: 'Ulindila komana ye kuongonja…',
      verifyToContinue: 'Ongonja uute',
      openPortal: 'Opena owili',
      currentPlan: 'Plan yalioko',
      scheduled: 'Yatokotwa',
      downgrade: 'Kandika',
      backToBilling: 'Ronga ku mafiku a mali',
      plans: 'Mipangwa',
      noPlans: 'A si mipangwa yaliyo ku shuna ko ndembo.',
      tryAgain: 'Tala ko sha'
    },
    memoryProvider: {
      loadFailed: error => `Iisetingi yomugandji wedhimbulukwa oya kana okutaambulwa: ${error}`,
      retry: 'Tameko hape',
      loading: 'Ku load-a settings dya memory provider...',
      settingsTitle: label => `Omayalulo ga ${label}`,
      pillSet: label => `${label} yalulwa`,
      pillUnset: label => `${label} inaayi yalulwa`,
      fullConfig: 'Config yontoko…'
    }
  },
  skills: {
    skillArchivedTitle: 'Uehombo ukakapitikwa',
    skillArchivedMessage: 'Ushakutshwa ngo `openamer curator restore`.',
    hub: {
      searchPlaceholder: 'Shuna ehubha yoehombo',
      search: 'Shuna',
      searching: 'Tshuna...',
      connectingHubs: 'Tshipika kumahubha...',
      connectedHubs: 'Mahubha atshitikwa:',
      featured: 'Uehombo tshokopeshika',
      landingHint: 'Shuna ehubha uku tala u eh ombo dya kokonwa, dza GitHub, dza mizila ya moshengula.',
      noResults: 'Hakukonopikana u eh ombo ehubha.',
      installed: 'Uekonywa',
      install: 'Konywa',
      installing: 'Konywa...',
      uninstall: 'Kambela',
      uninstalling: 'Kambela...',
      updateAll: 'Shuna uuliku',
      updating: 'Shuna uuliku...',
      preview: 'Tala',
      scan: 'Tsha',
      scanning: 'Tsha...',
      close: 'Funga',
      files: 'Faila',
      noReadme: 'Habilidade este tangiku ekunduluka ya SKILL.md.',
      trust: {
        builtin: 'Ya kutumina',
        trusted: 'Ya kukwama',
        community: 'Ya kijiji'
      },
      verdictSafe: 'Tungavika',
      verdictCaution: 'Yimvwika',
      verdictDangerous: 'Yilungu',
      policyAllow: 'Ukufuma kunkeha',
      policyAsk: 'Talula momo u fuma',
      policyBlock: 'Ukufuma kuyimizwa',
      noFindings: 'Hatonguki ya ku tokwa.',
      updateStarted: 'Ukuyendisa habilidade ezifumiswe...',
      actionFailed: 'Vitendo ya habilidade kwafana',
      actionLog: 'Muku wa vitendo',
      loadFailed: 'Hubu ya habilidade yafumana ku landulwa',
      previewFailed: 'Ekunduluka ya habilidade yafumana',
      scanFailed: 'Kuchafuka ya ku tokwa kwafumana',
      searchFailed: 'Tambula ya hubu yafumana',
      resultCount: (count, ms) => `${count} iizemo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Hết thời gian chờ: ${sources}`,
      findings: count => `${count} oshimonika${count === 1 ? '' : 's'}`,
      installStarted: name => `Đang cài đặt ${name}...`,
      uninstallStarted: name => `Đang gỡ cài đặt ${name}...`
    },
    tabSkills: 'Mikundji',
    tabToolsets: 'Tshipi',
    tabHub: 'Tala Hub',
    all: 'Hikwalaho',
    searchSkills: 'Shindikila mikundji...',
    searchToolsets: 'Shindikila tshipi...',
    refresh: 'Mupya mikundji',
    refreshing: 'Mikundji ikilshikilwa ku mupya',
    loading: 'Mikundji ikilshikilwa...',
    noSkillsTitle: 'A kunene mikundji',
    noSkillsDesc: 'Shindikila monene kana ye category.',
    noToolsetsTitle: 'A kunene mbumba ya tshipi',
    noToolsetsDesc: 'Shindikila monene.',
    noDescription: 'Cimo cikashili.',
    configured: 'Yikwathise',
    needsKeys: 'Efuna emilwandzi',
    visionModelHint:
      'Kuona kushikila modolo yako ya nkundzi — modolo oyomonjwela itulwa kwoko, hakusi kwa mupe wa mupangi ngonye.',
    visionModelLink: 'Salula modolo ya kuona ku Mfungamano → Modolo',
    skillsLoadFailed: 'Mikundji taila kunweka',
    toolsetsRefreshFailed: 'Falha na atualização das ferramentas',
    skillEnabled: 'Competência ativada',
    skillDisabled: 'Competência desativada',
    toolsetEnabled: 'Conjunto de ferramentas ativado',
    toolsetDisabled: 'Conjunto de ferramentas desativado',
    sortMostUsed: 'Mais usados',
    sortMostUsedDesc: '↓ Mais usados',
    sortLeastUsedAsc: '↑ Menos usados',
    enableAll: 'Ativar todos',
    disableAll: 'Desativar todos',
    disableUnused: 'Desativar os não utilizados',
    bulkNoChange: 'Nada para alterar.',
    provenance: {
      agent: 'Aprendida',
      bundled: 'Integrada',
      hub: 'Central'
    },
    changesApplyNewSessions: 'As alterações aplicam-se a novas sessões.',
    skillUpdated: 'Competência atualizada',
    edit: 'Editar',
    archive: 'Arquivar',
    sortAlpha: 'A sigo Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Omaputu gwiilongitho ${enabled}/${total} oga vulu okulongithwa`,
    configureToolset: label => `Longekidha ${label}`,
    toggleToolset: label => `Patulula/pata ep utu lyiilongitho ${label}`,
    appliesToNewSessions: name => `${name} osha guma omathimbo gomilonga omape.`,
    failedToUpdate: name => `Osha nyengwa okuhuulula ${name}`,
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} oya huululwa omathimbo gomilonga omape.`,
    usageCount: count => `đã dùng ${count}×`,
    emptyNoneFound: noun => `Không tìm thấy ${noun}`,
    emptyNothingMatches: query => `Không có kết quả cho “${query}”.`,
    emptyNoneAvailable: noun => `Chưa có ${noun} nào khả dụng.`,
    tabPlugins: 'I-plugin',
    searchPlugins: 'Sakila i-plugin...',
    pluginsCount: n => `${n} iigwedhwa`,
    pluginsEmptyTitle: 'Kuna i-plugin naye ya muna',
    pluginsEmptyDesc: 'Tala i-plugin moka Git repository ponye — i-plugin dya agent ka di longelwa sigo di vutulwa.',
    pluginsNoMatch: 'Kuna i-plugin naye ya sakilwa',
    pluginsLoadFailed: 'Ka ku vulwa i-plugin',
    pluginsInstall: 'Tula',
    pluginsInstallOk: name => `I-plugin "${name}" ya tula`,
    pluginsInstallFailed: 'Okutula ka ku konda',
    pluginsInstallPlaceholder: 'owner/repo nenge https://github.com/owner/repo',
    pluginsRescan: 'Sakila ongele',
    pluginsRescanFailed: 'Okusakila ongele ka ku konda',
    pluginsStatusDisabled: 'ka vutulwa',
    pluginsStatusEnabled: 'ya vutulwa',
    pluginsSearchFailed: 'Okusakila GitHub ka ku konda',
    pluginsDiscoverAction: query => `Sakila GitHub kuli "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} oorepository dha tagwa openamer-plugin dha "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kuna nanye moka GitHub kuli "${query}" — okusakila ka muna owala i-repository moka mu na topic ya openamer-plugin, na okusakila GitHub okwa na omukalo gwokukala. Tula owner/repo ya muna ponye.`,
    pluginsStatusInactive: 'ka longwa',
    pluginsToggleFailed: 'Ka ku vulwa okuchincha omukalo gw i-plugin'
  },
  starmap: {
    title: 'Gráfico de memória',
    close: 'Fechar gráfico de memória',
    refresh: 'Actualizar',
    memory: 'Memória',
    filterAll: 'Tudo',
    filterUsed: 'Usado',
    filterLearned: 'Aprendido',
    viewGraph: 'Gráfico',
    loadFailed: 'Não foi possível carregar o gráfico de memória',
    loading: 'A carregar…',
    emptyTitle: 'Nada aprendido ainda',
    emptyDesc: 'À medida que OpenAmer constrói competências e memórias para o seu trabalho, elas aparecem aqui.',
    share: 'Partilhar mapa',
    shareHint:
      'Copie o código para partilhar este mapa, ou cole um código para o carregar. Apenas inclui a disposição, não o texto das suas memórias ou competências.',
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Cole um código de mapa…',
    copy: 'Copiar código do mapa',
    copied: 'Copiado!',
    importMap: 'Importar um mapa',
    importBtn: 'Carregar',
    importEmpty: 'Cole um código de mapa para o carregar.',
    importedBadge: 'mapa importado',
    resetToMine: 'Voltar ao meu mapa',
    subtitle: (nodes, clusters) => `${nodes} uunongo miiꞌkwata ${clusters}`,
    importSuccess: nodes => `Omapa ndjoka yi na ${nodes} ${nodes === 1 ? 'node' : 'nodes'} oya longwa.`
  },
  agents: {
    close: 'Fechar agentes',
    title: 'Criar árvore',
    subtitle: 'Atividade ao vivo dos subagentes neste turno.',
    emptyTitle: 'Sem subagentes ao vivo',
    emptyDesc: 'Quando um turno delega trabalho, os agentes subordinados mostram aqui o seu progresso.',
    running: 'A executar',
    failed: 'Falhou',
    done: 'Concluído',
    streaming: 'A transmitir',
    files: 'Ficheiros',
    ageNow: 'agora',
    moreFiles: count => `+${count} tệp khác`,
    delegation: index => `Ủy quyền ${index}`,
    workers: count => `aalongi ${count}`,
    workersActive: count => `${count} taya longo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} taya longo`,
    failedCount: count => `${count} ya ndopa`,
    toolsCount: count => `iilongitho ${count}`,
    filesCount: count => `omafayela ${count}`,
    updatedAgo: age => `đã cập nhật ${age}`,
    ageSeconds: seconds => `omasekonde ${seconds} ga piti`,
    ageMinutes: minutes => `oominute ${minutes} dha piti`,
    ageHours: hours => `oowili ${hours} dha piti`,
    ageDays: days => `omasiku ${days} ga piti`,
    durationSeconds: seconds => `${seconds} osekonde`,
    durationMinutes: (minutes, seconds) => `${minutes} ominute ${seconds} osekonde`,
    tokens: value => `${value} iitopolwa`
  },
  commandCenter: {
    close: 'Fechar centro de comando',
    paletteTitle: 'Paleta de comandos',
    back: 'Voltar',
    searchPlaceholder: 'Procurar sessões, visualizações e ações',
    goTo: 'Ir para',
    goToSession: 'Ir para a sessão',
    generatePet: {
      title: "Yongora u'bichu",
      placeholder: "Tsalusa u'bichu uya kuyongorwa…",
      promptHint: "Tsala, emwima, kutwela Enter uyongore mise eneyi y'omoyo.",
      readyHint: "Twela Enter uyongore mise eneyi y'omoyo wako.",
      generate: 'Yongora',
      generating: 'Ku yongora…',
      retry: 'Yongora yetango',
      hatch: 'Choca',
      spawning: 'Ku choca…',
      hatching: "Uchoca u'bichu wako…",
      hatchingSub: "Kuyunga ku m'bicho…",
      hatched: 'Uchocu!',
      hatchComposing: 'Kuungana…',
      hatchSaving: 'Use kwai ku fika…',
      namePlaceholder: "Tia u'bichu wako",
      staleBackend: "Yongora mise y'OpenAmer uyongore bichu.",
      backgroundHint: 'Ukwala kutangha — OpenAmer uyakulavula awi ashi yeendji.',
      slowProviderHint: 'Iyi ndlela yakatanga mizuzu',
      remix: 'Yambula nkhalo',
      remixConfirmTitle: 'Yambula nkhalo iyi?',
      remixConfirmBody: 'Kuyungula seti ya makwila, u singa esyo ashingu. Kondja nkondo yoonana.',
      genericError: 'Kutwisa kwambana — tala ko nkondo to tala nsangu.',
      referenceImageTooLarge: 'Shili shina luzalulo nongo. Yilisha shili ekwalaho ka 16 MB.',
      referenceImageInvalid: 'Tayekeleli kuyetela shili esho. Yanda PNG, JPG, WebP, to GIF.',
      adopt: 'Tambula',
      startOver: 'Yandala',
      hatchRow: (_state, done, total) => `Đang phác thảo khung ${done} trên ${total}…`
    },
    branches: 'Makahi',
    commands: 'Emisango',
    commandCenter: 'Ekangolo lya Emisango',
    appearance: 'Unene',
    settings: 'Lilungo',
    changeTheme: 'Shinjikisa ntopic',
    changeColorMode: 'Shinjikisa mode ya mitindu…',
    pets: {
      title: 'Makalilo',
      placeholder: 'Tindisha makalilo…',
      loading: 'Kuambelela sine ya petdex…',
      error: 'Hatungekele ku fikela ku sine ya petdex.',
      staleBackend: 'Yambula OpenAmer u sheleke makalilo — backend yo talula na feature oyo.',
      empty: 'Hamana makalilo alikwatsana.',
      turnOff: 'Sikisa',
      turnOn: 'Yambula',
      installed: 'Ihetwe',
      generatedTag: 'Igangulwe',
      adoptFailed: 'Hatungekele ku adopta shilikambo shoo.',
      toggleFailed: 'Hatungekele ku shikisha shilikambo.',
      noneAvailable: 'Hamana makalilo — tsha omulilo omu wena u hete.'
    },
    installTheme: {
      title: 'Yika tema…',
      pageTitle: 'Yika tema',
      placeholder: 'Kûngula maketi ya VS Code...',
      loading: 'U kûngula maketi...',
      error: 'Tayekeleli kukwata maketi.',
      empty: 'Hamana tema.',
      install: 'Yika',
      installing: 'U yika...',
      installed: 'I yikidi',
      installs: count => `${count} omatulomo`
    },
    settingsFields: 'Mabuku ya masetar',
    mcpServers: 'Maseveri ya MCP',
    archivedChats: 'Maconversa ya simbiliwa',
    sections: {
      maintenance: 'Yanteya',
      sessions: 'Masessão',
      system: 'Sistemo',
      usage: 'Uushiku'
    },
    sectionDescriptions: {
      maintenance: 'Uunopola, mapeke, rondor, ni data ya memoria',
      sessions: 'Pakha u kutola sesa',
      system: 'Sistemo, mafuku, ni tushilo twa sistema',
      usage: 'Tukambeka, ndondo, uushambo wa mali, ni twilongo twa uunongo'
    },
    nav: {
      newChat: {
        title: 'Sesa omanawa',
        detail: 'Katula sesa omanawa'
      },
      settings: {
        title: 'Uushike',
        detail: 'Shuna OpenAmer desktop'
      },
      skills: {
        title: 'Inakutala',
        detail: 'Uunongo, tulambo, ni mapa wa MCP'
      },
      messaging: {
        title: 'Uupfumela',
        detail: 'Shuna Telegram, Slack, Discord, ni tshipa'
      },
      artifacts: {
        title: 'Vihengo',
        detail: 'Tala vihengo'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Penalo ya sesa',
        detail: 'Pakha, fikisha, u kutola sesa'
      },
      system: {
        title: 'Penalo ya sistema',
        detail: 'Sistemo, mafuku, ongela/ngulula'
      },
      usage: {
        title: 'Paneli ya mat usage',
        detail: 'Mombo ya token, kosti ni lwimo lwa uinge'
      }
    },
    providerNavigate: 'Fambisa',
    providerSessions: 'Emiseho',
    refresh: 'Tlhabusa',
    refreshing: 'I tlhabula...',
    noResults: 'Hakukwatavela hitilayo.',
    pinSession: 'Tamba emiseho',
    unpinSession: 'Sulula emiseho',
    exportSession: 'Kirimisa emiseho',
    deleteSession: 'Faya emiseho',
    noSessions: 'Hakuna emiseho yetu.',
    gatewayRunning: 'Lwandle la messaging li isebela',
    gatewayStopped: 'Lwandle la messaging lime imisile',
    restartGateway: 'Alula lwandle',
    gatewayRestartFailed: 'Kululamo lwa lwandle ku fela.',
    updateOpenAmer: 'Lungisa OpenAmer',
    actionRunning: 'Isebela',
    actionDone: 'Iphelile',
    actionFailed: 'Ku fela',
    actionStartedWaiting: 'Uunike uutangi, uutadili posa...',
    loadingStatus: 'Uulikulo womomo...',
    recentLogs: 'Makumbululo yaulikulo',
    noLogs: 'Aulikulo ngaashike yeti.',
    statSessions: 'Aipfunengo',
    statApiCalls: 'Aikulo dI API',
    statTokens: 'Aitokeni akaineng/kuumineng',
    statCost: 'Avu yoolopota',
    loadingUsage: 'Uulikulo wokusigulila...',
    retry: 'Geelela',
    dailyTokens: 'Aitokeni aa mokomoka',
    input: 'Okuisisemo',
    output: 'Okuvelekesa',
    noDailyActivity: 'Aishungi moila.',
    topModels: 'Aimodeli aa hoolawo',
    noModelUsage: 'Aishedengele shimodeli.',
    topSkills: 'Aitalu aa hoolawo',
    noSkillActivity: 'Aishedengele shitalu.',
    logFile: 'Ofishi yeelikulo',
    logLevel: 'Uhuno',
    logSearchPlaceholder: 'Filtrar linhas de registo...',
    maintenance: {
      runOps: 'Diagnóstico',
      doctor: 'Executar verificação',
      doctorDesc: 'Verificar instalação, configuração e fornecedores',
      securityAudit: 'Auditoria de segurança',
      securityAuditDesc: 'Analisar configurações e habilidades em busca de definições perigosas',
      backup: 'Criar cópia de segurança',
      backupDesc: 'Compactar configurações, memórias, habilidades e sessões',
      debugShare: 'Partilha de depuração',
      debugShareDesc:
        'Carregar relatório censurado + registos, obter ligações partilháveis (elimina automaticamente em 6h)',
      debugShareRunning: 'A carregar relatório de depuração...',
      debugShareLinks: 'Ligações partilháveis',
      debugShareFailed: 'A partilha de depuração falhou',
      copyLink: 'Copiar ligação',
      linkCopied: 'Ligação copiada',
      curator: 'Curador de habilidades',
      curatorDesc: 'Revisão em segundo plano que arquiva habilidades antigas criadas por agentes',
      curatorPaused: 'Em pausa',
      curatorActive: 'Ativa',
      curatorDisabled: 'Desativada',
      curatorNeverRan: 'Cakula kosala',
      pause: 'Imumina',
      resume: 'Ehulisa',
      runNow: 'Kashila ngoye',
      memoryData: "Data d'omemoria",
      memoryDataDesc: "Mfika d'omemoria yi mela yo fikela ku sesiti yohili",
      builtinMemory: 'yi mela',
      memoryFile: "Omemoria y'omuyakula (MEMORY.md)",
      userFile: 'Nd profiles ya mushi (USER.md)',
      empty: 'ipula',
      resetMemory: 'Longa omemoria',
      resetUser: 'Longa nd profiles',
      resetAll: 'Longa byoonhela',
      resetFailed: 'Omemoria alongi',
      running: 'Kashila...',
      viewLog: "Mfumo d'eshikilo",
      curatorLastRun: when => `Lần chạy cuối ${when}`,
      memoryProvider: name => `Nhà cung cấp đang hoạt động: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Xóa ${target}? Hành động này không thể hoàn tác.`,
      resetDone: files => `Đã xóa ${files}.`,
      actionStarted: name => `${name} sha tameke — taku landulwa ehokololo...`,
      actionFailed: name => `${name} ina tameka`
    },
    startInBranch: branch => `Cuộc hội thoại mới trong ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Phiên hoạt động ${count}`,
    days: count => `${count} masiku`,
    actualCost: cost => `thực tế ${cost}`,
    noUsage: period => `Không có lượt sử dụng trong ${period} ngày qua.`,
    actions: count => `${count} iilonga`
  },
  messaging: {
    search: 'Tala mizambiko...',
    loading: "Pakatela mapfumo d'omizambiko...",
    loadFailed: "Mapfumo d'omizambiko akalongozi ku pakateka",
    states: {
      connected: 'Kakonekela',
      connecting: 'Uutwala',
      disabled: 'Ulikana',
      fatal: 'Oshinduko',
      gateway_stopped: 'Omulongo wimeno wooneng uulikile',
      not_configured: 'Ushike ongali',
      pending_restart: 'Ushike omulilo',
      retrying: 'Uutadimba',
      startup_failed: 'Okutumbuka kwalepulupulo kulundika'
    },
    unknown: 'Oshikwa',
    hintPendingRestart: 'Omulongo wimeno wooneng uulikile ongali kokuseela eshi shikulikile.',
    hintGatewayStopped: 'Omulongo wimeno wooneng utumbukile kokutwala.',
    credentialsSet: 'Izimbolo zokusinga zisetele',
    needsSetup: 'Ushike ongali',
    gatewayStopped: 'Omulongo wimeno wooneng uulikile',
    getCredentials: 'Tambeka izimbolo zokusinga',
    openSetupGuide: 'Vika ombiki wokupanga',
    required: 'Shikula',
    recommended: 'Ikombolo',
    noTokenNeeded:
      'Eshi likulundili eshina omushini hena. Shikula ombiki wokupanga womwange, ngambelela koonena eshi ongene.',
    enabled: 'Koonena',
    disabled: 'Uikulikile',
    unsavedChanges: 'Iikolo ipula',
    saving: 'Okutwala...',
    saveChanges: 'Okutwala iikolo',
    saved: 'Okutwalwa',
    replaceValue: 'Vika n value leyi yi niseyo',
    openDocs: 'Yigula makondolo',
    restartToApply: 'Iikolo ina shimikila olye gateway oyitifululwa.',
    restartToReconnect: 'Iiteko tshitika tshimikila olye gateway oyitifululwa.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Yikula bot na @BotFather, huna namulela token eye a ku hana.',
        placeholder: 'Namulela token ya Telegram bot'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs ya wanu wa Telegram dza vokelwa',
        help: 'Ndikilikelwa. IDs dza numeric omu @userinfobot. Ku nina hii, munene onke a tshokana na bot yenu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Ishiki konyima kwi mitandao leyi Telegram yi tivikwa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Yikula kalandela mu Discord Developer Portal, yikula bot, huna namulela token yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs ya wanu wa Discord dza vokelwa',
        help: 'Ndikilikelwa. IDs ya Discord dza iikomo dza comma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Uunike ulitika',
        help: 'olule, hinkwvo, kana shuti'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Yimela vakwetike ke yena veDiscord',
        help: 'Vetilike vekuongo. Koko tshikulungunike, unena o nguro bot nande ha allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya channel ya makaya',
        help: 'Channel ina bot yi tumisa mela (zoutput ya cron, matukundo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Zita lya channel ya makaya',
        help: 'Zita lya kuvela channel ya makaya mumauka na fumepo ya status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Yimela vakwetike ke yena veiMessage',
        help: 'Yika allowlist ya BlueBubbles'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Yimela vakwetike ke yena veMattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel ya makaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Yimela vakwetike ke yena veQQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel ya makaya ya QQ',
        help: 'Channel kana group ya default ya kuisa cron'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Zita lya channel ya makaya ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Upamba wa bot ya Slack',
        help: 'Shumisa upamba wa bot ova OAuth & Permissions wupaho oshi installerela Slack app yenu.',
        placeholder: 'Namulela upamba wa bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Upamba wa app ya Slack',
        help: 'Tambula o token yi appi yo niveli oyo Socket Mode e funenganga.',
        placeholder: 'Namunela o token yi Slack yi appi.'
      },
      SIGNAL_ACCOUNT: {
        help: 'O nomoru registadu ku signal-cli.',
        label: 'Numero ya telefoni.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuários do Signal permitidos',
        help: 'Recomendado. Identificadores do Signal separados por vírgulas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ativar a ponte do WhatsApp',
        help: 'Definidu automaticamente pelu interruptor abaixo. Deixá cumo está a não ser que saiba que precisa.'
      },
      WHATSAPP_MODE: {
        label: 'Modu da ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuários do WhatsApp permitidos',
        help: 'Recomendado. Números de telefone ou IDs do WhatsApp separados por vírgulas.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs ya Slack ezakulungeleka.',
        help: 'Kokonyama. IDs ya Slack ezidatikanwa oyo comma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya sevisa.',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token yi boti.'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs yi valumwa ezakulungeleka.',
        help: 'Kokonyama. IDs ya Mattermost ezidatikanwa oyo comma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserveri.',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya kufika.'
      },
      MATRIX_USER_ID: {
        label: 'ID yi valumwa yi boti.',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs ya Matrix ezakulungeleka.',
        help: 'Kokonyama. IDs yi valumwa ezidatikanwa oyo comma, mu format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya pontinhe yi Signal.',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya pontinhe yi signal-cli REST oyo ikatama.'
      }
    },
    advanced: count => `Nâng cao (${count})`,
    clearField: key => `Xóa ${key}`,
    enableAria: name => `Bật ${name}`,
    disableAria: name => `Tắt ${name}`,
    platformEnabled: name => `${name} sha pitikwa`,
    platformDisabled: name => `${name} sha indik­wa`,
    setupSaved: name => `Omalongekidho ga ${name} ga pungulwa`,
    keyCleared: key => `${key} osha yoololwa`,
    setupUpdated: name => `Elongekidho lya ${name} olya ningwa epe.`,
    failedUpdate: name => `Cập nhật ${name} thất bại`,
    failedSave: name => `Lưu ${name} thất bại`,
    failedClear: key => `Xóa ${key} thất bại`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Procurar webhooks...',
    loading: 'A carregar webhooks...',
    loadFailed: 'Falha ao carregar webhooks',
    hint: 'As mudanças de subscrição recarregam-se automaticamente assim que o receptor estiver em execução. As subscrições desativadas rejeitam eventos recebidos.',
    empty: 'Ainda não há subscrições de webhook.',
    disabledTitle: 'Receptor de webhooks desativado',
    disabledBody:
      'Os webhooks são a sua própria plataforma de gateway. Ative-os aqui para receber eventos HTTP; os canais de chat só são necessários quando uma subscrição é entregue ao Telegram, Discord, Slack ou a outro canal.',
    enable: 'Ativar webhooks',
    enabling: 'A ativar...',
    enableRow: 'Ativar',
    disableRow: 'Desativar',
    delete: 'Eliminar',
    deliverOptions: {
      github_comment: 'Komenta ya GitHub',
      log: 'Registo',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Siphano (si komborwa marungu)',
    done: 'Ku heta',
    fieldName: 'Dzina',
    fieldNamePlaceholder: 'ngatandukwa github-push',
    fieldDescription: 'Mpfumeleke',
    fieldDescriptionPlaceholder: 'Lwi swi webhook ni swa endzi (hi ya vhiki)',
    fieldEvents: 'Milekano',
    fieldEventsPlaceholder: 'hi ya milkano, tsala kupeka ya hinkwavo',
    fieldSkills: 'Vuwona',
    fieldSkillsPlaceholder: 'dzina ra vuwona hi ya milkano (hi ya vhiki)',
    fieldDeliver: 'Yisa eka',
    fieldDeliverOnly: 'Yisa data pe',
    fieldPrompt: 'Tindzila',
    fieldPromptPlaceholder: 'Tindzila ta mudyimenti loko webhook yi huma (hi ya vhiki)',
    nameRequired: 'Dzina ri funengwa',
    create: 'Keta',
    creating: 'Ku keta...',
    created: 'Ketari',
    copy: 'Kopana',
    all: 'hinkwayo',
    deliverOnly: 'kahise',
    createdTitle: 'Xikheso xi vulavulwa',
    createdSecretHint: 'Kopana sekrete leyi hiyo xwilo — xi hanya yi tsadisa.',
    deleting: 'Okutambulula...',
    deleted: 'Webhook etambululwe',
    deleteTitle: 'Tambula webhook',
    deleteDescPrefix: 'Uko kutotambulula nokuyimilika',
    deleteDescSuffix: '. Uko hakutambululwa.',
    newSubscription: 'Đăng ký mới',
    restarting: 'Gateway ipya...',
    restartNeeded: 'Webhooksenablede, kodese gateway ipya hikatere mo receiver yonline.',
    restartGateway: 'Reiniciar o gateway',
    restartingGateway: 'A reiniciar...',
    enabledRestarting: 'Webhooks ativados; gateway a reiniciar...',
    subscriptions: (count: number) => `Đăng ký (${count})`,
    enabled: (name: string) => `Sha pitikwa: "${name}"`,
    disabled: (name: string) => `Inashi pitikwa: "${name}"`,
    deleteFailed: (name: string) => `Xóa "${name}" thất bại`,
    toggleFailed: (name: string) => `Cập nhật "${name}" thất bại`,
    restartFailed: (detail: string) => `Khởi động lại cổng kết nối thất bại${detail}`,
    createFailed: (detail: string) => `Tạo thất bại: ${detail}`
  },
  profiles: {
    renameMenu: 'Renomear…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuração',
    copying: 'A copiar...',
    modelLabel: 'Modelo',
    skillsLabel: 'Competências',
    notSet: 'Não definido',
    soulDesc: 'O prompt do sistema e as instruções da persona integradas neste perfil.',
    soulOptional: 'opcional',
    soulPlaceholderCloned: 'clonado',
    soulPlaceholderEmpty: 'vazio',
    unsavedChanges: 'Alterações não guardadas',
    loadingSoul: 'A carregar SOUL.md...',
    emptySoul: 'SOUL.md vazio — comece a escrever a persona...',
    saving: 'A guardar...',
    saveSoul: 'Guardar SOUL.md',
    deleteTitle: 'Apagar perfil?',
    deleteDescPrefix: 'Isto apagará',
    deleteDescMid: 'e removerá o seu',
    deleteDescSuffix: 'diretório. Isto não pode ser anulado.',
    close: 'Songa tshipimo',
    nameHint: 'Mavoko maduku, tinomora, hyphens, tshigongongwana. U fanele ku kongoma swa karhi swa malembe.',
    title: 'Tshipimo',
    search: 'Tala tshipimo...',
    loading: 'Katjikopa tshipimo...',
    newProfile: 'Tshipimo tshintsho',
    allProfiles: 'Tshipimo hinkwatu',
    showAllProfiles: 'Onana tshipimo hinkwatu',
    manageProfiles: 'Pambula tshipimo…',
    color: 'Rukwa…',
    autoColor: 'Konyima',
    noProfiles: 'A kunene tshipimo.',
    selectPrompt: 'Selecta tshipimo u yone milwaku.',
    refresh: 'Iula tshipimo',
    refreshing: 'Iula tshipimo',
    default: 'lukalelo',
    env: 'mhungu',
    defaultBadge: 'Lukalelo',
    rename: 'Shika zimwe',
    deleting: 'Ku erundela...',
    createDesc: 'Mapundurakulo a ya OpenAmer a titimela: config, skills, SOUL.md a ntseho.',
    nameLabel: 'Dzina',
    cloneFrom: 'Kopana eka',
    cloneFromNone: 'Tshina (blank)',
    cloneFromDesc: 'Kopana config, skills, SOUL.md ku endzhila ya mwandji yo hlengeletwa.',
    cloneFromDefault: 'Kopana eka ya ntambirhi',
    cloneFromDefaultDesc: 'Kopana config, skills, SOUL.md ku endzhila yenu ya ntambirhi.',
    nameRequired: 'Dzina liafunikwa.',
    creating: 'Ku sala...',
    createAction: 'Sala endzhila',
    renameTitle: 'Tandavula dzina la endzhila',
    renameDescPrefix: 'Kutandavula kutavhula lilaka ya endzhila na mitsheketo ya kotela ku',
    renameDescSuffix: '.',
    newNameLabel: 'Dzina litshwa',
    renaming: 'Ku tandavula...',
    created: 'Endzhila isaliwa',
    renamed: 'Dzina la endzhila litandavulwa',
    deleted: 'Endzhila yerundelwa',
    setupCopied: 'Command ya kuseta ikopane',
    soulSaved: 'SOUL.md saluwa',
    failedLoad: 'Kulunga ku zongala profili',
    failedDelete: 'Kulunga ku futana profili',
    failedCopy: 'Kulunga ku kopia comando de configuração',
    failedLoadSoul: 'Kulunga ku zongala SOUL.md',
    failedSaveSoul: 'Kulunga ku saluwa SOUL.md',
    failedCreate: 'Kulunga ku kula profili',
    failedRename: 'Kulunga ku muda profili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Chuyển sang ${name}`,
    actionsFor: name => `Hành động cho ${name}`,
    colorFor: name => `Màu cho ${name}`,
    setColor: color => `Đặt màu ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Câu lệnh hệ thống / persona cho hồ sơ này.
Để trống để giữ mặc định của ${mode}.`,
    invalidName: hint => `Tên không hợp lệ. ${hint}`
  },
  cron: {
    close: 'Fechar cron',
    title: 'Trabalhos agendados',
    search: 'Procurar trabalhos de cron...',
    loading: 'A carregar trabalhos de cron...',
    states: {
      enabled: 'ativado',
      scheduled: 'agendado',
      running: 'em execução',
      paused: 'em pausa',
      disabled: 'desativado',
      error: 'erro',
      completed: 'concluído'
    },
    deliveryLabels: {
      local: 'Este ambiente de trabalho',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Sikundu',
      '1': 'Mumb wa Dinyatis',
      '2': 'Otuesday',
      '3': 'Omughebera',
      '4': 'Omukwai',
      '5': 'Omuyengolo',
      '6': 'Omongorongo',
      '7': 'Otandeka'
    },
    topOfHour: 'Ku-oshi ondjikwa',
    newCron: 'Cron mpya',
    emptyDescNew: 'Yeta prompt kusumba ku-konyama ye-cron. OpenAmer ta run nokulikila emilapo esimwe unenguliro.',
    emptyDescSearch: 'Tula ukuseka kusinga.',
    emptyTitleNew: 'Hamikana mashiti asekalogara',
    emptyTitleSearch: 'Hamikana',
    last: 'Omutima:',
    next: 'Oshakulela:',
    noRuns: 'Hamikana kusumba',
    manage: 'Yeta',
    showRuns: 'Eka kusumba',
    hideRuns: 'Ihika kusumba',
    runHistory: 'Ukusumba history',
    actionsTitle: 'Vitendo vya cron',
    resume: 'Kandika cron',
    pause: 'Misa cron',
    resumeTitle: 'Kandika',
    pauseTitle: 'Misa',
    triggerNow: 'Bulisa ngoku',
    edit: 'Kanzula cron',
    deleteTitle: 'Xana mushito wa cron?',
    deleteDescPrefix: 'Kuti uo rulobe',
    deleteDescSuffix: 'kakhwini. Tita emisa ku xeka.',
    deleting: 'Ku xana...',
    resumed: 'Cron wakandikile',
    paused: 'Cron wamisisile',
    triggered: 'Cron wabulisile',
    deleted: 'Cron waxanile',
    created: 'Cron watiwa',
    updated: 'Cron wovondzile',
    failedLoad: 'Ha ku landelelwanga mashito ya cron',
    failedUpdate: 'Ha ku vondzelwanga mushito wa cron',
    failedTrigger: 'Ha ku buliswanga mushito wa cron',
    failedDelete: 'Ha ku xanwanga mushito wa cron',
    scheduleRequired: 'O agendamento é obrigatório.',
    scriptOnlyEditHint: 'Trabalho apenas com script (sem prompt de IA). ID do trabalho:',
    saveChanges: 'Guardar alterações',
    createAction: 'Criar cron',
    tabs: {
      jobs: 'Trabalhos',
      blueprints: 'Modelos'
    },
    blueprints: {
      tab: 'Modelos',
      startFrom: 'Começar a partir de',
      custom: 'Personalizado',
      subtitle: 'Automações prontas',
      dialogDesc: 'Preencha os detalhes e agende-o.',
      scheduleIt: 'Agendar',
      scheduling: 'Agendando...',
      scheduled: 'Modelo agendado',
      loading: 'A carregar modelos...',
      failedLoad: 'Falha ao carregar modelos',
      emptyTitle: 'Não há modelos disponíveis',
      emptyDesc: 'Não há modelos de automação disponíveis neste servidor.'
    },
    failedSave: 'Ku lulwe ku save cron job',
    editTitle: 'Edita cron job',
    createTitle: 'Cron job mpya',
    editDesc:
      'Fikisa schedule, mpandla, kana hinkwavo hiku yi yundiswa ku. Shintsho shita apply laha pa run ya landula.',
    createDesc: 'Tsakela mpandla eyi ku run awi. Use cron syntax, kana mukweaver wa xikwatsa wo ta u kila minuta 15.',
    nameLabel: 'Dzina',
    namePlaceholder: 'Ndzangu ya makanga',
    promptLabel: 'Mpandla',
    promptPlaceholder: 'Tsanga mitula ya Slack anga yi fundikweni ni yundzisa mini email eyi hika hiwitsanaka ya 5...',
    frequencyLabel: 'Ntseko',
    deliverLabel: 'Yundzisa ku',
    deliverNeedsHomeChannel: 'Beka home channel u landula',
    modelLabel: 'Mfundzaka',
    modelDefault: 'Fikiso (model ya ximumu)',
    customScheduleLabel: 'Tsakelo ya xikwatsa',
    customPlaceholder: '0 9 * * * kana meyana a 9am',
    customHint: 'Matumbolo ya cron, kana majitandukelo a ta “kila awa” kana “meyana a 9am”.',
    optional: 'Ndi na yi fanelanga',
    promptRequired: 'Mpandla u funikiwa.',
    promptScheduleRequired: 'Mpandla na schedule zi funikiwa.',
    scheduleLabels: {
      daily: 'Ku siku',
      weekdays: 'Siku za musulo',
      weekly: 'Ku musulo',
      monthly: 'Ku mwezi',
      hourly: 'Ku awora',
      'every-15-minutes': 'Awora yimongo 15',
      custom: 'Yalula'
    },
    scheduleHints: {
      daily: 'Ku siku nkoka 9:00 AM',
      weekdays: 'Sanduku ku Kuama nkoka 9:00 AM',
      weekly: 'Ku Sanduku nkoka 9:00 AM',
      monthly: 'Siku oyande yomwezi nkoka 9:00 AM',
      hourly: 'Ku makaya nhlefu',
      'every-15-minutes': 'Pa 15 wa minuto',
      custom: 'Sintaxi ya Cron kana lwandila'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ngày ${value}`,
    everyDayAt: time => `Mỗi ngày vào lúc ${time}`,
    weekdaysAt: time => `Ngày trong tuần vào lúc ${time}`,
    everyDayOfWeekAt: (day, time) => `Mỗi ${day} vào lúc ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Hàng tháng vào ngày ${dayOfMonth} lúc ${time}`,
    everyHourAt: minute => `Mỗi giờ vào lúc :${minute}`,
    actionsFor: title => `Hành động cho ${title}`
  },
  artifacts: {
    search: 'Procurar artefatos...',
    refresh: 'Atualizar artefatos',
    refreshing: 'Kuwela mbumba',
    indexing: 'Ku sorra mbumba ya posakulo eshando',
    tabAll: 'Hikwalaho',
    tabImages: 'Mifana',
    tabFiles: 'Mifile',
    tabLinks: 'Mihokano',
    noArtifactsTitle: 'Hakuna mbumba',
    noArtifactsDesc: 'Mifana nemifile leyi a endli okutenda mosakulo yi ku mona hiku.',
    failedLoad: 'Mbumba eyi ku lala oshilo',
    openFailed: 'Ku lala oshilo',
    itemsImage: 'mifana',
    itemsLink: 'mihokano',
    itemsFile: 'mifile',
    itemsGeneric: 'zintyatyambo',
    zero: '0',
    colTitleLink: 'Eshina yehokano',
    colTitleFile: 'Eshina',
    colTitleDefault: 'Etitulo / eshina',
    colLocationLink: 'URL',
    colLocationFile: 'Inzila',
    colLocationDefault: 'Xitimela',
    colSession: 'Sesiti',
    kindImage: 'Ximagini',
    kindFile: 'Dossi',
    kindLink: 'Xihambana',
    chat: 'Xitshekiso',
    copyUrl: 'Kopye URL',
    copyPath: 'Kopye ndlela',
    rangeOf: (start, end, total) => `${start}-${end} ya ${total}`,
    goToPage: (itemLabel, page) => `Kenda kopele ${itemLabel} oopele ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesiti leyintshwa',
      skills: 'Mfanakalo',
      messaging: 'Uthumeka',
      artifacts: 'Tisebenzi'
    },
    searchAria: 'Tadi sesiti',
    searchPlaceholder: 'Tadi sesiti…',
    clearSearch: 'Fula tidi',
    results: 'Tshemanga',
    pinned: 'Bopiniwa',
    sessions: 'Sesiti',
    cronJobs: 'Misindo ya Cron',
    groupAriaGrouped: 'Tisa sesiti exindeni',
    groupAriaUngrouped: 'Gwilana mazala mumwanya',
    showProjects: 'Tumbuka eprojekiti',
    showSessions: 'Tumbuka mazala',
    groupTitleGrouped: 'Huna mazala',
    groupTitleUngrouped: 'Gwilana mumwanya',
    allPinned: 'Shuwa yonkaha tshikiningu. Shaikulamo chat opo ushune mumwanya wezohembwe.',
    shiftClickHint: 'Shift-click nge chat opo ushininge',
    noWorkspace: 'Huna mwanya',
    noProject: 'Huna projekiti',
    projectEmpty: 'Huna mazala',
    noSessions: 'Huna mazala',
    projects: {
      sectionLabel: 'Eprojekiti',
      newButton: 'Eprojekiti esha',
      createTitle: 'Eprojekiti esha',
      createDesc: 'Wana mwanya uye onge emakonde emiliku.',
      renameTitle: 'Hindika projekiti',
      addFolderTitle: 'Onge ekonde',
      namePlaceholder: 'mba Skunkworks',
      foldersLabel: 'Emakonde',
      ideaLabel: 'Uudji',
      removeWorktreeFailed: 'Não foi possível remover a árvore de trabalho (alterações não confirmadas?)',
      removeWorktreeConfirm:
        'Remova-o do git (elimina o diretório da árvore de trabalho; o ramo permanece), ou apenas oculte a faixa da barra lateral e deixe a árvore de trabalho no disco.',
      removeWorktreeDirty:
        'Esta árvore de trabalho tem alterações não confirmadas. Force a remoção (descarta essas alterações), ou apenas oculte a faixa e mantenha-a no disco.',
      forceRemove: 'Forçar remoção',
      back: 'Todos os projetos',
      staleBackend:
        'Upenda backend ya OpenAmer kuti utule misaka — backend yo ya sinyanya kuna app ya desktop (Saila → Mupdates → Backend).',
      deleteConfirm:
        'Eshi lisumika misaka lya OpenAmer. Madodye, repositório ya git ni matilise ya mabasa hinkwavo yafambula.',
      startWork: 'Mtilise ya mabasa',
      newWorktreeTitle: 'Mtilise ya mabasa',
      newWorktreeDesc: 'Eshanga lya njinga ya mtilise ya mabasa.',
      branchPlaceholder: 'ndowa: njinga-ya-mabasa',
      baseBranchPlaceholder: 'Tshuna njinga…',
      baseBranchNone: 'Aha njinga',
      startWorkFailed: 'Aho ku utule mtilise ya mabasa',
      convertBranch: 'Muvula njinga…',
      convertBranchTitle: 'Muvula njinga',
      convertBranchDesc: 'Vula njinga zilizwatsemi, kana utule mtilise ya mabasa kwa njinga ya ku free.',
      convertBranchPlaceholder: 'Tshuna njinga…',
      convertBranchInstead: 'Muvula njinga ekhathariki',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'yendela home',
      branchCreateWorktree: 'mtilise ya mabasa',
      branchesLoading: 'Tshuna njinga…',
      noBranches: 'Aha njinga',
      removeWorktree: 'Kutula mtilise ya mabasa',
      menuDelete: 'Ehimba',
      reveal: 'Mononga mupandji',
      copyPath: 'Kopala indimbi',
      removeFromSidebar: 'Yeiwona mumbandji',
      createFailed: 'Akwala kutumbulula phanduko',
      ideaPlaceholder: 'Ulo nkande u ka hana pandu? (uSALINDAWA ku IDEA.md)',
      ideaGenerate: 'Yunga idea',
      ideaGenerating: 'Ku yunga…',
      ideaShuffle: 'Hafukela tshipa',
      noFolders: 'A si na folda yo adzaddedzi.',
      addFolder: 'Yika folda',
      primaryBadge: 'Mokongu',
      removeFolder: 'Ticula',
      create: 'Tala',
      menu: 'Mikandzu ya nkande',
      menuRename: 'Tika dinene',
      menuAppearance: 'Kuoneka',
      noColor: 'A si na karis',
      menuAddFolder: 'Yika folda',
      menuSetActive: 'Bika ku shangwa',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Mở ${label}`,
      reorder: label => `Sắp xếp lại ${label}`,
      toggle: label => `Bật/tắt các phiên ${label}`
    },
    loading: 'A carregar…',
    loadMore: 'Carregar mais',
    row: {
      pin: 'Fixar',
      unpin: 'Desafixar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Ramo',
      rename: 'Mudar o nome',
      archive: 'Arquivar',
      newWindow: 'Nova janela',
      hideTabBar: 'Ocultar barra de separadores',
      openInNewTab: 'Abrir num novo separador',
      openInSplit: 'Abrir dividido',
      copyIdFailed: 'Não foi possível copiar o ID da sessão',
      sessionActions: 'Ações da sessão',
      sessionRunning: 'Seshoni inetika',
      needsInput: 'Ekwala inpindi yako',
      waitingForAnswer: 'Pakulindela mpululo yako',
      finishedUnread: 'Ihimila — ikatalwa',
      backgroundRunning: 'Ipili ntse inconkwa',
      renamed: 'Eshitikwa',
      renameFailed: 'Kutumbulula shina eku fana',
      renameTitle: 'Shinja seshoni',
      renameDesc: 'Shika seshoni eyi titulu ya ku kanwa. Yei ukutumbulula.',
      untitledPlaceholder: 'Seshoni esina titulu',
      ageNow: 'ntse',
      actionsFor: title => `Iilonga ya ${title}`,
      handoffOrigin: platform => `Sha gandjwa okuza ku ${platform}`,
      ownedByProfile: profile => `Omauyelele: ${profile}`,
      untitledChat: id => `Epopi ${id}`,
      ageDay: 'omathiku',
      ageHour: 'oowili',
      ageMin: 'oominute'
    },
    dateDivider: {
      today: 'Kule ka ntse',
      yesterday: 'Eshi',
      thisWeek: 'Mashi omulilo',
      lastWeek: 'Omulilo wopeye',
      thisMonth: 'Mashi omvika'
    },
    noMatch: query => `Không có phiên nào khớp với “${query}”.`,
    newSessionIn: label => `Oshikako oshipe mu ${label}`,
    showMoreIn: (count, label) => `Ulika ${count} iilwe mu ${label}`,
    loadCount: step => `Tula ${step} iilwe`
  },
  composer: {
    placeholderStarting: 'Ku sukela OpenAmer...',
    placeholderReconnecting: 'Ku hlambulela OpenAmer…',
    placeholderFollowUp: 'Tuma nhambano',
    startVoice: 'Thohisa ndzo',
    queueMessage: 'Nyaya mesi',
    steer: 'Tsika ndziwongo',
    stop: 'Yima',
    send: 'Tuma',
    speaking: 'Kufambula',
    transcribing: 'Ku hatisa',
    thinking: 'Ku ehleketa',
    muted: 'Kuti',
    listening: 'Ku lalela',
    muteMic: 'Yima sikama',
    unmuteMic: 'Bula sikama',
    stopListening: 'Yima ku lalela u tuma',
    stopShort: 'Yima',
    endConversation: 'Hakela ndzo',
    endShort: 'Hakela',
    stopDictation: 'Yima ku hatisa',
    transcribingDictation: 'Kutambula',
    voiceDictation: 'Kudikisa inkaka',
    speakReplies: 'Kuyongonela mavwalela',
    stopSpeakingReplies: 'Kuyimisa kuyongonela mavwalela',
    lookupLoading: 'Kutshimbela…',
    lookupNoMatches: 'Tali kufumana.',
    lookupTry: 'Kambela',
    lookupOr: 'namosi',
    commonCommands: 'Mitemo yepango',
    hotkeys: 'Makiyi',
    helpFooter: 'yikulula paneli yose · backspace ufumishi',
    commandDescs: {
      '/help': 'lisitela yemitu yose + makiyi',
      '/clear': 'kutumbula sessão yapya',
      '/resume': 'kuyobela sessão yapasho',
      '/details': 'kulawula udzimba wa transcript',
      '/copy': 'kukopola eshi swakudwa kana message ya mupandisi yekulast',
      '/quit': 'kuvela openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'kutuma mizila, maj folders, urls, git',
      'composer.slash': 'palette ya mitemo /',
      'composer.help': 'helpu iyi (delete ufumishi)',
      'composer.sendNewline': 'tuma · Shift+Enter eyitela emibula',
      'composer.sendQueued': 'tuma eturnu elikwele elengeza',
      'keybinds.openPanel': 'tutatu ti njila ti keyboard',
      'composer.cancel': 'funga popover · amata ukusebenzisa',
      'composer.history': 'sundidila popover / hisitoria'
    },
    attachUrlTitle: 'Bambeka URL',
    attachUrlDesc: 'OpenAmer itoola peji futi ayivale ekilondjila ya eturnu ye.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kinsula URL yontima, ngakuti:',
    attach: 'Bambeka',
    attachmentOnly: 'eturnu ye tambokwika kaka',
    emptyTurn: 'eturnu ilengele',
    editingInComposer: 'Ku kulungisa mumundilulo',
    editingQueuedInComposer: 'Ku kulungisa eturnu elikwele mumundilulo',
    queueEdit: 'Lungisa',
    queueSendNext: 'Ogeza',
    queueSend: 'Tuma',
    queueDelete: 'Fimana',
    queueResume: 'Kongela',
    queueResumeTip: 'Imisile nge Stop — kongela kutuma eturnu elikwele',
    snippetsTitle: 'Tandula yongu',
    snippetsDesc: 'Seta tandula yo sungula yoyowola.',
    dropFiles: 'Tika mafayela eyokana ku yambidwa.',
    dropSession: 'Tika lili ku xanisa monanga owu.',
    snippets: {
      codeReview: {
        label: 'Kundihila kodhi',
        description: 'Chumina shindula yongu matundu, mavaka ari ku mpande ni mapuro ari ekaholela.',
        text: 'Ndondise kundihila ono matundu, mavaka ari ku mpande ni mapuro ari ekaholela.'
      },
      implementationPlan: {
        label: 'Plano yofana',
        description: 'Sobola ndlela yoyokana ku sungula kodhi.',
        text: 'Ndondise plano yofana yo sungula kodhi.'
      },
      explainThis: {
        label: 'Tambulula ono',
        description: 'Tambulula kodhi yo sedula ni mafayela asenguluki.',
        text: 'Tambulula ndlela oni shid functioning no ndondise mafayela asenguluki.'
      }
    },
    message: 'Ekakwataniko',
    queueStuckTitle: 'Ekakwataniko ekali mu lisela ekina kutuma',
    queueStuckBody: 'Iliso ekali mu lisela lali lika lihingi likutuma. Hamana enda ko leno mu lisela — yoola kutuma.',
    previewUnavailable: 'Kopelelo haikwemanikira',
    dictating: 'Uushikila',
    preparingAudio: 'Uulikiseka omutindo',
    speakingResponse: 'Uupulika ekis responding',
    readingAloud: 'Uutwala makwi',
    themeSuggestions: 'Matapa desktop',
    noMatchingThemes: 'Hamana matapa anga hantu.',
    themeTryPre: 'Yoola',
    themeTryPost: '.',
    attachLabel: 'Fikisa',
    files: 'Omeendo…',
    folder: 'Ofoldera…',
    images: 'Omafoto…',
    pasteImage: 'Sumbeka mfô',
    promptSnippets: 'Mithangu ya prompt…',
    tipPre: 'Nongolo: fumba',
    tipPost: 'kuti utambulule madokumenta ngomulandela.',
    url: 'URL…',
    wakingProfile: profile => `Ta pendula ${profile}…`,
    newSessionPlaceholders: [
      'Otatu tungu shike?',
      'Pa OpenAmer oshinakugwanithwa',
      'Owu na shike momadhiladhilo?',
      'Fatulula shoka wa pumbwa',
      'Otu na okuninga shike?',
      'Pula kehe shimwe',
      'Tameka neshilalakanenwa'
    ],
    followUpPlaceholders: [
      'Tuma etumwalaka lyokulanda ko',
      'Gweda po uuyelele',
      'Yambulula eindilo',
      'Oshike tashi landula?',
      'Tsikila natango',
      'Shi twala komeho',
      'Lundulula nenge tsikila'
    ],
    queued: count => `${count} Ya tulwa momukweyo`,
    queuedPaused: count => `${count} Ya tulwa momukweyo — ya thikamithwa`,
    attachments: count => `${count} oshinamathelwa${count === 1 ? '' : 's'}`,
    previewLabel: label => `Tala tango ${label}`,
    couldNotPreview: label => `Inashi vulika okutala tango ${label}`,
    removeAttachment: label => `Kutha po ${label}`,
    promptLab: {
      title: 'Oshakwela lya prompt',
      description: 'Shuna, tala shikongo, osha shika prompt dho geyi.',
      searchPlaceholder: 'Tala prompt',
      saved: 'Prompt eshikwembo',
      savedEmpty: 'Hakuna prompt eshikwembo yi fala',
      topicsTitle: 'Shikongo',
      showLess: 'Tumbuka kidi',
      showMore: 'Tumbuka makhi',
      filterAll: 'Hikwalaho',
      filterCore: 'OpenAmer',
      filterOwn: 'Ame',
      empty: 'Hakuna prompt ye likana',
      emptyHint: 'Pika shikongo eshike osha kutala onkalo.',
      newPrompt: 'Prompt oshili',
      newPromptTitle: 'Etyambo',
      newPromptBody: 'Eshiki lya prompt eshili na [izimiseko]',
      savePrompt: 'Shika prompt',
      cancelPrompt: 'Hishika',
      bookmark: 'Shikwemba prompt',
      unsavePrompt: 'Fikula oshikwembo',
      removePrompt: 'Fikula prompt',
      suggestedByCore: 'Ehumbeko lya OpenAmer',
      createdByYou: 'Oshikwembo lya geyi',
      insertHint: 'po nkondo ye prompt, oushikisa mo composer',
      topics: {
        analyze: 'Katoloka',
        ask: 'Vula',
        assist: 'Yima',
        followUp: 'Shuna',
        code: 'Kode',
        create: 'Tumbika',
        edit: 'Likila',
        learn: 'Dura',
        optimize: 'Tungula',
        personalize: 'Personalisa',
        prepare: 'Yumba',
        troubleshoot: 'Vula mbuyamo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Tala uulikulo ohuwa AI-oshikwele no uulikulo omanuali [purpose]: matundu, mbuyamo, no methoda owinengi omwanya.',
          title: 'Tala AI no uulikulo omanuali'
        },
        'compare-options': {
          body: 'Tanga matundu no mizana ya [Option A] no [Option B] [project] nga criteria zimwe, ndipo tika omwe no tshika.',
          title: 'Tala A no B'
        },
        'compare-history': {
          body: 'Tala omwanya [projects or approaches] wa [time range] no uutole emuyego eshili shikwembela.',
          title: 'Tala ukusefekela kwalula'
        },
        'summarize-differences': {
          body: 'Fupula matundu aleyu [tool 1] no [tool 2] [use case] mu tafule: uusike, uuvi, uushete, uuko.',
          title: 'Fupula matundu aatooli'
        },
        'root-cause': {
          body: 'Analyza [symptom] no uukwanye omwanya omuwanzo nombuyamo. Mo hipotesi yohi, taamba ongopho oyinene eyakutotola.',
          title: 'Ukwanye omwanya nombuyamo'
        },
        'measure-claim': {
          body: 'Oshakwata ka [claim]. Define uupimwe oluukwathile olufakaza olufakaza, ndipo usise no uutike nomunumber.',
          title: 'Shuna oshakwata kuupimwe'
        },
        'clarify-scope': {
          body: 'Moshikila wu [task], vula imilongo mitano leyitotola ukutumba upangiko.',
          title: 'Fupula mombila wuumbile'
        },
        'challenge-assumptions': {
          body: 'Lista todas as premissas que este plano faz sobre [area]. Indica quais são verificadas e quais são apenas suposições.',
          title: 'Revela as premissas ocultas'
        },
        'whats-missing': {
          body: 'O que falta aqui para considerar [goal] concluído? Indica as lacunas em evidências, testes, documentação e tratamento de erros separadamente.',
          title: 'O que ainda falta'
        },
        'decision-record': {
          body: 'Escreve um registo de decisão curto para [decision]: contexto, opções consideradas, escolha, consequências e o que a reverteria.',
          title: 'Escreve um registo de decisão'
        },
        'second-opinion': {
          body: 'Age como revisor cético de [plan or code]. Onde é que apostarias que falha primeiro, e qual é a protecção mais barata contra isso?',
          title: 'Obtém uma segunda opinião'
        },
        'plan-my-day': {
          body: 'Ordena o trabalho pendente deste projecto por impacto e escolhe as três coisas que devo fazer hoje, com a razão de cada uma.',
          title: 'Planeia o meu dia'
        },
        'summarize-thread': {
          body: 'Resume esta conversa: decisões tomadas, perguntas em aberto e o que acontece a seguir. Mantém abaixo de 150 palavras.',
          title: 'Resume este tópico'
        },
        'draft-reply': {
          body: 'Redige uma resposta a [message] no meu tom: curta, factual, sem enchimento. Indica a única coisa que ainda preciso deles.',
          title: 'Redige uma resposta'
        },
        checklist: {
          body: 'Transforma [goal] numa lista de verificação ordenada com um passo de verificação por item, para que nada possa ser marcado como concluído sem evidências.',
          title: 'Transforma isto numa lista de verificação'
        },
        'meeting-notes': {
          body: 'Transforma estas notas em tarefas com responsável e próximo passo, e depois lista o que ainda está por decidir.',
          title: 'Notas em tarefas'
        },
        'resume-work': {
          body: 'Lê o estado actual deste projecto e diz-me exactamente onde parámos, o que está verificado e o único próximo passo.',
          title: 'Retoma onde parámos'
        },
        'find-open-todos': {
          body: 'Procura neste projecto por TODO, FIXME e caminhos de código por terminar, e depois ordena-os pelo risco se ficarem por tratar.',
          title: 'Encontra os pontos em aberto'
        },
        'recap-session': {
          body: 'Resume a última sessão sobre [topic]: o que mudou em disco, o que foi apenas afirmado e o que ainda precisa de prova.',
          title: 'Resume a última sessão'
        },
        'catch-up-changes': {
          body: 'Mostra-me o que mudou neste repositório desde [date or commit] e separa as mudanças de comportamento das refatorações e da formatação.',
          title: 'Kupenda okuhongwa'
        },
        'restore-context': {
          body: 'Rebuild my context for [task] from the repo and the notes: what it does, how it is tested, and where it usually breaks.',
          title: 'Restore my context'
        },
        'code-review': {
          body: 'Review the current change for regressions, dropped edge cases and missing tests. Report findings by severity, with the file and line.',
          title: 'Code review'
        },
        'implementation-plan': {
          body: 'Write a short implementation plan before touching code: files, order of changes, risks, and how each step is verified.',
          title: 'Implementation plan'
        },
        'explain-this': {
          body: 'Explain how this works and point me to the key files: entry point, data flow, and the non-obvious part.',
          title: 'Explain this code'
        },
        'write-tests': {
          body: 'Write the tests this change is missing, including one that fails before the fix. Run them and show the output.',
          title: 'Write the missing tests'
        },
        'find-bug': {
          body: 'Find why [symptom] happens. Form one hypothesis at a time, prove or kill it with a measurement, and only then change code.',
          title: 'Find the bug'
        },
        'tighten-diff': {
          body: 'Reduce this change to the smallest diff that solves the problem. List what you would leave out and why.',
          title: 'Keep the diff small'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests and docs. Name every file you create.',
          title: 'Scaffold a feature'
        },
        'write-readme': {
          body: 'Write a README for this project: what it does, how to run it, how to verify it works, and the known limits.',
          title: 'Write the README'
        },
        'api-endpoint': {
          body: 'Add an endpoint for [resource]: route, validation, error cases and a test per case. Follow the existing patterns.',
          title: 'Add an endpoint'
        },
        'ui-component': {
          body: 'Build [component] with the existing primitives: states for loading, empty, error and full, plus keyboard access.',
          title: 'Build a UI component'
        },
        'sample-data': {
          body: 'Generate realistic sample data for [entity]: 20 rows that expose the edge cases the UI must survive.',
          title: 'Generate sample data'
        },
        'rename-across': {
          body: 'Londulula edina [old name] li kale [new name] opeke moku li longithwa, okutala miiyalo, omishandiko nokukonfigura. Shila olisiti shendunge shelongwa.',
          title: 'Londulula moshandiko yoshitopolwa'
        },
        'extract-function': {
          body: 'Kutha [block] u li shitelele mofunkshon ya na edina naayiyalo. Ilonga ngoka gwa li nokutula po omitukulwa dhedina.',
          title: 'Kutha funkshon'
        },
        'migrate-api': {
          body: 'Utula [call site] ku [new API]. Shila omishandiko adje dhi na uupitilo nokutula po iiyalo koka.',
          title: 'Utula ku API yashitukulwa'
        },
        'update-deps': {
          body: 'Update [dependency] ku version yashitukulwa, longitha iiyalo, nokulombwela shoka sha pwa na diff ya londa.',
          title: 'Update dependencies'
        },
        'format-pass': {
          body: 'Longitha formatter ku [path] komitutulo dhi na commit yashitukulwa opo oshilongwa shashitukulwa shi shale shitelele. Shila kutya diff oyi formatting tuu.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Longitha okulesha oshandiko shika: oifailu tananu dhi na omalondweloko, moshitukulwa shashitukulwa, naashitukulwa shimwe shomutse.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Longitha [concept] okuza moshitukulwa shoka nda shiya [related thing], naashitukulwa shimwe shokulonga noshitukulwa shimwe shokupitila.',
          title: 'Longitha concept'
        },
        'trace-dataflow': {
          body: 'Tala [value] okuza moshitukulwa shoka sha piti moshandiko okuza moshitukulwa shoka sha tula po. Longitha edina lyoifailu nofunkshon.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Nangele ndje [topic] naashitukulwa tananu tashi pitile moshitukulwa shashitukulwa, ndele longitha omalondweloko moshitukulwa shoka nda pwa.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Pa ndje olisiti yokulesha [topic]: omishandiko dhashitukulwa tatekela, naashitukulwa shimwe shoka sha hambulula noshoka sha pwa.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] nokutula po omitukulwa tananu dhashitukulwa naashitukulwa. Inga shoka sha pwa sase londa measurement.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Kutha token cost ya [prompt or request] ku halfu tashi pitile moshitukulwa shoka sha hambulula omalondweloko. Shila shoka sha li noshoka sha pwa.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Design cache ya [call]: key, invalidation, staleness risk naayiyalo shoka sha pwa kutya stale read itayi pitile.',
          title: 'Ongeza omutumba'
        },
        'query-tuning': {
          body: 'Shuna [query] uutike omulando ombali ongashi. Omulando omeeho ungaashitilwa, uulike woo kutanga.',
          title: 'Yungula omulando'
        },
        'bundle-size': {
          body: 'Yulandula ongeko [bundle] ekwii [size] uutike uupotokolo. Fikula omulando omeeho uutike uupotokolo.',
          title: 'Shuna ombundle'
        },
        'set-tone': {
          body: 'Tulambela unga ulandula mu [tone, e.g. blunt and short]. Sala omulando nemitima yiEnglish.',
          title: 'Yeta omulando'
        },
        'set-format': {
          body: 'Yulandula nemuuvha ombali, omwasha unga emilongo eshiku eshiku. Hamu nena, hape heshikila ombali.',
          title: 'Yeta omulando wokulandula'
        },
        'define-boundaries': {
          body: 'Iikula emilongo yiili yomulando uu: unga [do this] nande, hape [do that] nande. Shambula shii hamu yiulandula.',
          title: "Yulandula ongeko yi 'shii' no 'shii nande'"
        },
        'remember-context': {
          body: 'Sala shii omulando uu wa kokutanga: [fact]. Shambula shii mu mitima yiilongo yiilongo, hamu yiulandula.',
          title: 'Iikula omulando uu'
        },
        'explain-my-style': {
          body: 'Sala emilongo yami yoolongo uutike uulandula indaba yami yokoongu yiingi, omwasha unga ulandula ongeko uushii uutengula.',
          title: 'Sala indaba yami'
        },
        'release-checklist': {
          body: 'Yikula omulando woombo [version]: ongeko yiishikilwe, ongeko yiishuna, ongeko yiishikulwa, nomulando wookutuma ombali.',
          title: 'Omulando woombo'
        },
        'migration-plan': {
          body: 'Yikula omulando woombo [change]: omulando wemilongo, ongeko yiishuna katyolwo, no ongeko yiishikila omulando ngoka.',
          title: 'Omulando wokutuma'
        },
        'test-plan': {
          body: 'Yikula omulando wemilongo [feature]: emilongo eshili eshili, omulando mumwe ngoka, no omulando womuulandula ongashi.',
          title: 'Omulando wemilongo'
        },
        'risk-register': {
          body: 'Yulandula emilongo yoombo [plan] pamwe no kutanga, no ombali, no omulando omutango woombo.',
          title: 'Omulando woombo'
        },
        'rollback-plan': {
          body: 'Yikula omulando wokutuma ombali [change]: emilango yiilongo yookutuma, omulando uushii uupambela, no ongeko yiishikila omulando wookutuma ombali.',
          title: 'Omulando wokutuma ombali'
        },
        'debug-repro': {
          body: 'Construa a menor reprodução de [bug] e mostre-a a falhar. Nenhuma correção antes de a reprodução ser fiável.',
          title: 'Construir uma reprodução'
        },
        'read-stacktrace': {
          body: 'Leia este stack trace, indique o primeiro frame que nos pertence e diga em que estado o código estava nesse momento.',
          title: 'Ler o stack trace'
        },
        'flaky-test': {
          body: 'Descubra porque é que [test] é instável: é tempo, estado partilhado ou o ambiente? Relate as provas e depois corrija a causa.',
          title: 'Domar um teste instável'
        },
        'env-diff': {
          body: 'Compare o ambiente onde [thing] funciona com aquele onde falha: versões, caminhos, variáveis de ambiente, permissões.',
          title: 'Comparar ambientes'
        },
        'recover-state': {
          body: 'Este estado está quebrado: [symptom]. Determine o que ainda está intacto, faça cópia de segurança e depois repare com um passo verificável de cada vez.',
          title: 'Recuperar um estado quebrado'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ejente',
    running: 'Kuseka',
    stop: 'Yima',
    dismiss: 'Kana',
    coding: {
      title: 'Miti yongu',
      noBranch: 'Kambula kunyingi',
      detached: 'A ku fihika',
      clean: 'Puka',
      review: 'Funa',
      close: 'Tanga',
      openChanges: 'Pula linyukelo',
      openFile: 'Pula ndambo',
      stage: 'Yika',
      unstage: 'Cisha',
      stageAll: 'Yika hinkwiyi',
      viewAsTree: 'Tala unave',
      viewAsList: 'Tala unondo',
      revert: 'Sesula',
      revertAll: 'Sesula hinkwiyi',
      revertConfirm: 'U tila linyukelo leli ndambo uyise emaxulweni a lulamukelo? A nga kuni kukwatombola.',
      revertAllConfirm: 'U tila linyukelo hinkwiyi wulise emaxulweni a lulamukelo? A nga kuni kukwatombola.',
      staged: 'Ishikile',
      noChanges: 'A kuna linyukelo',
      notRepo: 'A si kona lekwatitulo la Git',
      noDiff: 'A kuna moxu wa ku sosetela',
      scopeUncommitted: 'A si lamukelwe',
      scopeBranch: 'Tala',
      scopeLastTurn: 'Turn ya kunene',
      commit: 'Kumbika',
      commitAndPush: 'Kumbika u tuma',
      generateCommitMessage: 'Yunga mbumba ya kumbika',
      stopGenerating: 'Tama ku yunga',
      createPr: 'Vumba PR',
      openPr: 'Tsanga PR',
      ghMissing: 'Installa GitHub CLI (gh) u kwendelela ku tsanga PR',
      agentShip: 'Eyanga OpenAmer etsange PR',
      agentShipPrompt:
        'Tala minguana yoko ya nkawa, yikumbike na mbumba ya conventional-commit e yil clear, utume branch, u tsange pull request.',
      newBranch: 'Branch ya nkawa',
      worktrees: 'Mikambu',
      commitPlaceholder: 'Mensagem (âŒ˜â†µ para confirmar)',
      changed: count => `${count} sha lundululwa`,
      ahead: count => `${count} komeho`,
      behind: count => `${count} konima`,
      branchOffFrom: base => `Etayi epe okuza ku ${base}`,
      switchTo: branch => `Shintela ku ${branch}`,
      switchFailed: branch => `Inashi vulika okushintela ku ${branch}`
    },
    background: count => `${count} Monima`,
    subagents: count => `${count} Omukwathi omushona${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Iilonga ${done}/${total}`,
    exit: code => `pitamo ${code}`
  },
  updates: {
    stages: {
      idle: 'Kulungiselela…',
      prepare: 'Kulungiselela…',
      fetch: 'Kukoka…',
      pull: 'Ku fika ha…',
      pydeps: 'Kupela…',
      update: 'Kusinja OpenAmer…',
      rebuild: 'Kuvumba app ya desktop…',
      restart: 'Kutandula OpenAmer…',
      done: 'Kuveta kwapelula',
      manual: 'Kuveta ku-terminal',
      guiSkew: "Kuveta app y'edesktop",
      error: 'Kuveta imisimene'
    },
    checking: 'Tindila kuveta…',
    checkFailedTitle: 'Hatungeveta ku kontrola kuveta',
    tryAgain: 'Kandula ulandile',
    notAvailableTitle: 'Teki ku-ana kuveta',
    unsupportedMessage: 'OpenAmer ena yaka hatakwanisa ku veta esi ku mukwendi wa app.',
    connectionRetry: 'Kontola tambeka yoko, kandula ulandile.',
    latestBody: 'Wena ukinga ku-ana novutha.',
    latestBodyBackend: 'Mu backend okutalika ku-ana novutha.',
    allSetTitle: 'Ukulungulela',
    availableTitle: 'Ku-ana novutha',
    availableBody: 'OpenAmer ena yimwe novutha ilanda ku instalala.',
    availableTitleBackend: 'Ku-ana novutha kwa backend',
    availableBodyBackend: 'Novutha yo backend ya OpenAmer eyi kukutana ilanda ku instalala.',
    availableBodyNoChangelog: 'Novutha yo posa ilanda. Release notes tekis ku-ana ku type ena ya instalala.',
    updateNow: 'Veta endje',
    maybeLater: 'Mokwela',
    manualTitle: 'Yungula ku terminal',
    manualBody: 'U lisulile OpenAmer ku command line, ndapulelo zi kona ukwisa ngafuko. Sala eshi ku terminal yi nuni:',
    manualPickedUp: 'OpenAmer ita ku teka version leyi ngu eulamba nokutulika esiku u yi vulisa.',
    guiSkewTitle: 'Yungula OpenAmer desktop app',
    guiSkewBody:
      'Backend wa yungulwa, ndati desktop app ya OpenAmer yinona ku cilula. Yungula kana ulisele OpenAmer desktop app (AppImage / .deb / .rpm yi nuni) ku hana na backend.',
    copy: 'Kopayela',
    copied: 'I kopayelwe',
    done: 'Iini',
    applyingBody:
      'OpenAmer updater ita ku tula eshinyimwe eyi yake, ndati ita ku vulisa OpenAmer ku automa ngokuheta. Unga vulisi OpenAmer veye wena nokuba ita yungula.',
    applyingBodyBackend:
      'Backend leyi ku iko ita ku fika ku yungula ndati ita ku fula ko tala. OpenAmer ita ku huluka ko automa ngokuyi humba.',
    applyingClose: 'Eshi shindowa shi ta ku closedha loko yungula yi humba, ndati OpenAmer ita ku vuliva yi fulela.',
    errorTitle: 'Yungula yinona ku heta',
    errorBody: 'Hikwalaho yini — a ku fali nga yini. U nga ha trya komu sha now.',
    notNow: 'Mutani',
    applyStatus: {
      preparing: 'Backend ita yungula…',
      pulling: 'Backend ita yungula…',
      restarting: 'Backend ita ku fula ko tala kutela yungula…',
      notAvailable: 'Yungula ilundile ku backend leyi.',
      failed: 'Yungula ya backend yi tala.',
      noReturn: 'Backend nominalu ta ku shelekela online. Update inavala eshila — shadhi server ye backend.'
    },
    appErrors: {
      updateLocked:
        'Update yambelika: window yimwe ya OpenAmer edi, kana terminal edi running openamer, eleka install yei open. Yimbelika u yishe u keulela.',
      updateFailed: 'Update inavala ku completion. Hamu shike — hakuna shilongo. U sesha ko yena ko tala ko shuna.'
    },
    moreChanges: count => `+ ${count} omalunduluko gamwe${count === 1 ? '' : 's'} ga gwedhwa mo.`
  },
  install: {
    stageStates: {
      pending: 'Tulondela',
      running: 'Ku installa',
      succeeded: 'Yambelelwa',
      skipped: 'Yikalikana',
      failed: 'Yakala'
    },
    oneTimeTitle: 'OpenAmer ehitana ekainstalli ekandjila',
    installCommand: 'Command yo ekainstalli',
    copyCommand: 'Kopya command',
    viewDocs: 'Tala matomeko gokainstalli',
    installTo: 'Tafika ekainstalli ku',
    retryAfterRun: 'Ndiashona ko yena — sesha ko',
    setupChoiceTitle: 'Yungula OpenAmer Desktop',
    setupChoiceDesc:
      'Tambeka app eshi ku gateway ya OpenAmer owa shona ku itana, kana installa OpenAmer ku computer eno.',
    connectExistingTitle: 'Tambeka ku OpenAmer ekalready',
    connectExistingShort: 'Tambeka ekalready',
    connectExistingDesc:
      'Shamba backend ek remote hili token ya session kana ulile ku browser. Ekainstalli ye local inangulile.',
    installLocalTitle: 'Installa OpenAmer ku computer eno',
    installLocalDesc: "Shuna OpenAmer, yeta thimuni yi Python, ni phupa backend k'kompyuta shin.",
    localStartUnavailable: 'Ushungi lomapeho la lopala ashili. Sala OpenAmer Desktop upakutunda.',
    remoteSetupTitle: "Hulika k'OpenAmer eyi khale",
    remoteSetupDesc: "Peta URL ya gateway. OpenAmer Desktop itambula ko ono uyana hita token kana nyoka k'browser.",
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Yambula URL ya OpenAmer gateway, kuikela https:// kana ku khale.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kutambula uukwathil wa gateway...',
    probeError: 'Ashili ku kula gateway ya OpenAmer eyo.',
    identityProvider: "muholisi w'identity",
    authTitle: 'Uukwathil',
    authSignedIn: "Nyoka k'browser ku heta.",
    connected: 'Hulile',
    signIn: 'Nyoka',
    enterUrlFirst: 'Peta URL ya gateway ku pakutala.',
    signInIncomplete: 'Dhinti loku nyoka loputuka nga ku heta uukwathil.',
    tokenTitle: 'Token ya session',
    tokenDesc: "Kambela token ya session kutoka k'omutumba .env wa gateway ekutumba ku khale.",
    pasteSessionToken: 'Kambela token ya session',
    incompleteSignInTest: 'Nyoka pakutala uyu gateway ewolishwa nga OAuth.',
    incompleteTokenTest: 'Tambula omutokolo wa seshoni nga uula nokutestha ongeghe.',
    testConnection: 'Testa ekonnekisi',
    applyRemote: 'Tambula futi uhambeleke',
    backToSetup: 'Ehangu',
    failedTitle: 'Ombuyambeko owaifana ku omulilo',
    settingUpTitle: 'Okutumbuka OpenAmer Agent',
    finishingTitle: 'Okupeta',
    failedDesc:
      'Nimwe shikambo shombuyambeko shilifa ku endunge. Mwindows, ongeghe ombuyambeko wOpenAmer CLI ka desktop unga ukutwala. Hofika OpenAmer yohinti yohikwale, ndala uyike. Tala emililo eyi kona koongoye ka desktop nokuhoola kutwala.',
    activeDesc:
      'Kali kutumbuka kokulomu. Ombuyambeko wa OpenAmer oondjendela izise ngomizila futi ootumbula omushini wuwe. Okuvulika okutanga komuliku kutala kokushuna eshimo shino.',
    fetchingManifest: 'Oku kondisa matanifesti ombuyambeko...',
    error: 'Mfoola',
    hideOutput: 'Fika olupando lombuyambeko',
    showOutput: 'Tala olupando lombuyambeko',
    noOutput: 'Talii olupando nolyatokoyo.',
    cancelling: 'Okuhana...',
    cancelInstall: 'Hana ombuyambeko',
    transcriptSaved: 'Ukutala kwalutuku lolutali lwimwe hooli ku',
    copiedOutput: 'Iikopolelwa!',
    copyOutput: 'Kopola olupando',
    reloadRetry: 'Shikambela futi ubike',
    unsupportedDesc: platform =>
      `Okutula po kwopaulumati pokutameka oshikando shotango inaku monika ku ${platform} natango. Egulula oshiyakulilo shomalombwelo, ninga elombwelo lya landula, e to tameke ishewe opoloyama ndjika. Pootango dhi na okuya, etampulo ndika otali thigwa po.`,
    authNeedsOauth: provider => `Inga mo na ${provider} manga ino makela omweelo nguka.`,
    signInWith: provider => `Kota mo na ${provider}`,
    testSucceeded: (baseUrl, version) => `Wa kwatakanithwa na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Oonkatu ${completed} dha manithwa moonkatu ${total}`,
    currentStage: stage => ` -- ngashingeyi: ${stage}`,
    lines: count => `${count} omusinda${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Tuyeyela ndokutala neOpenAmer wa nhlanhla',
    headerDesc: 'Ehulisa mokupa wa modelo uyeye uyashoma. Tinene tshikona to tika ha click imwe.',
    preparingInstall: 'OpenAmer i ku shelekela. Inga tsala nokwana wo ha kota lizhangu lya onkoma.',
    starting: 'OpenAmer o longa…',
    lookingUpProviders: 'Tshika mopupa…',
    collapse: 'Fumba',
    otherProviders: 'Awo matanga',
    haveApiKey: 'Ni na key ya API',
    chooseLater: 'Ndilulela engezu',
    recommended: 'Eyimwe',
    connected: 'Ehulile',
    featuredPitch: 'Mfumanyeni unumero, modelo 300+ dza mpambwanyu — ndlela eyimwe ye ku run OpenAmer',
    fireworksPitch: 'API yemodelo o monotokela — modelo dza mpambwanyu dzi Fireworks a hostingi',
    openRouterPitch: 'Key imwe, makhumi wa modelo — nkondo nzima',
    apiKeyOptions: {
      fireworks: {
        short: 'API yemodelo o monotokela',
        description: 'Kufikela monotokela ku modelo dzi Fireworks AI a hostingi.'
      },
      openrouter: {
        short: 'key imwe, modelo idzi',
        description: 'Fireworks AI i hostingi makhumi wa modelo nge key imwe. Nkondo nzima ku makalelo matsha.'
      },
      openai: {
        short: 'Modelo dza GPT',
        description: 'Kufikela monotokela ku modelo dza OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acesso direto aos modelos Google Gemini.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acesso direto aos modelos xAI Grok.'
      },
      local: {
        short: 'Auto-hospedado',
        description:
          'Aponte o OpenAmer para um destino local ou auto-hospedado compatível com OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Voltar para iniciar sessão',
    getKey: 'Obter uma chave',
    replaceCurrent: 'Substituir o valor atual',
    pasteApiKey: 'Colar a chave da API',
    localApiKeyPlaceholder: 'Chave da API (opcional — apenas se o seu destino exigir uma)',
    couldNotSave: 'Não foi possível guardar a credencial.',
    connecting: 'A conectar',
    update: 'Atualizar',
    flowSubtitles: {
      pkce: 'Abre o navegador para iniciar sessão e depois continua aqui',
      device_code: 'Abre uma página de verificação no navegador — o OpenAmer liga-se automaticamente',
      external: 'Inicie sessão uma vez no terminal e depois volte para conversar'
    },
    signInFailed: 'Não foi possível iniciar sessão. Tente novamente.',
    pickDifferentProvider: 'Escolher outro fornecedor',
    authorizeThere: 'Autorize o OpenAmer lá.',
    copyAuthCode: 'Copie o código de autorização e cole-o abaixo.',
    pasteAuthCode: 'Cole o código de autorização',
    reopenAuthPage: 'Reabrir a página de autorização',
    reopenSignInPage: 'Reabrir a página de entrada',
    waitingAuthorize: 'À espera da sua autorização...',
    signedIn: 'Já entrei',
    reopenVerification: 'Reabrir a página de verificação',
    copy: 'Copiar',
    defaultModel: 'Modelo predefinido',
    freeTier: 'Plano gratuito',
    pro: 'Profissional',
    free: 'Gratuito',
    change: 'Alterar',
    startChatting: 'Iniciar',
    startingSignIn: provider => `Otatu tameke okukota mo na ${provider}...`,
    verifyingCode: provider => `Otatu konakona okode yoye na ${provider}...`,
    connectedProvider: provider => `${provider} wa kwatakanithwa`,
    connectedPicking: provider => `${provider} wa kwatakanithwa. Otatu hogolola omudhingoloko gwopetameko...`,
    signInWith: provider => `Kota mo na ${provider}`,
    openedBrowser: provider => `Otu egulula ${provider} momutaleli gwoye gwointaneta.`,
    autoBrowser: provider =>
      `Otu egulula ${provider} momutaleli gwoye gwointaneta. Pitikalela OpenAmer mpoka opo wu kwatakanithwe owala — kape na shoka wu na okukopa nenge okunambeka.`,
    externalPending: provider =>
      `${provider} oha yi mo okupitila mu CLI yayo. Enditha elombwelo ndika moshikankulitho shoomilandu, opo wu galuke nokuhogolola "Onda ya mo":`,
    deviceCodeOpened: provider => `Otwa egulula ${provider} momukonakonitumbuti gwoye. Tula mo okakode haka mpoka:`,
    price: (input, output) => `${input} mo / ${output} pondje kehe Mtok`,
    docs: provider => `Omambo ga ${provider}`
  },
  modelPicker: {
    title: 'Mudar de modelo',
    current: 'atual:',
    unknown: '(desconhecido)',
    search: 'Filtrar provedores e modelos...',
    noModels: 'Nenhum modelo encontrado.',
    addProvider: 'Adicionar provedor',
    loadFailed: 'Kutombwela ku fula meyela akupongene',
    noAuthenticatedProviders: "A kunyingi vaprovideeri van'holi.",
    pro: 'Nhambo',
    proNeedsSubscription: 'Meyela yeNhambo yilanga subskripsaun yo OpenAmer yo kulipela.',
    free: 'Kimal',
    freeTier: 'Nível kimal',
    priceTitle: 'Ntoko ya Dyaku na Kuhaba kwa milione ya tókeni',
    wasPrice: 'waxa'
  },
  modelVisibility: {
    title: 'Meyela',
    search: 'Soma meyela',
    noAuthenticatedProviders: "A kunyingi vaprovideeri van'holi.",
    addProvider: 'Yika vaprovideeri…'
  },
  shell: {
    windowControls: 'Tindikilo ta windowa',
    paneControls: 'Tindikilo ta pane',
    appControls: 'Tindikilo ta app',
    modelMenu: {
      search: 'Soma meyela',
      noModels: 'Kutana meyela',
      editModels: 'Langu meyela…',
      refreshModels: 'Fula meyela',
      fast: 'Luviki'
    },
    modelOptions: {
      noOptions: 'Hanga tano ta ku model',
      options: 'Tano',
      thinking: 'Ku chanelela',
      fast: 'Ngeha',
      effort: 'Mabuye',
      minimal: 'Epakeka tokutoma',
      low: 'Epakeka',
      medium: 'Epakata',
      high: 'Epandela',
      xhigh: 'Epandela yonge',
      max: 'Kinene',
      ultra: 'Kale',
      updateFailed: 'Kutuna ku lajila heta tano ya model',
      fastFailed: 'Kutuna ku lajila heta ndimi ya ngeha'
    },
    gatewayMenu: {
      gateway: 'Porte',
      connected: 'Okutwama',
      connecting: 'Okutamatama',
      offline: 'Hausana internet',
      inferenceReady: 'Kutuna kulungile',
      inferenceNotReady: 'Kutuna akulungile',
      checkingInference: 'Verificação da inferência',
      disconnected: 'Desconectado',
      openSystem: 'Abrir painel do sistema',
      recentActivity: 'Atividade recente',
      viewAllLogs: 'Ver todos os registos →',
      messagingPlatforms: 'Plataformas de mensagens',
      connection: label => `Ekwatathano: ${label}`
    },
    approvalMode: {
      title: 'Modo de aprovação',
      manual: 'Feito à mão',
      manualDescription: 'Perguntar antes de ações que exigem aprovação',
      smart: 'Inteligente',
      smartDescription: 'Avaliar automaticamente as ações e perguntar quando necessário',
      off: 'Desligado',
      offDescription: 'Executar sem solicitações de aprovação',
      ariaLabel: mode => `Omukalo gwepitiko: ${mode}`
    },
    statusbar: {
      unknown: 'Desconhecido',
      restart: 'Reiniciar',
      update: 'Atualizar',
      updateInProgress: 'Atualização em curso',
      closeCommandCenter: 'Fechar Centro de Comando',
      openCommandCenter: 'Abrir Centro de Comando',
      showTerminal: 'Mostrar terminal',
      hideTerminal: 'Fika terminali',
      gateway: 'Erevangelo',
      gatewayReady: 'ululise',
      gatewayNeedsSetup: 'ohika ku longelwa',
      gatewayChecking: 'nda checka',
      gatewayConnecting: 'nda connecta',
      gatewayOffline: 'online nola',
      gatewayRestarting: 'nda restart…',
      gatewayTitle: "Imo yerevangelo l'ekelelo lOpenAmer",
      agents: 'Ageti',
      closeAgents: 'Fika ageti',
      openAgents: 'Fula ageti',
      cron: 'Mabindi',
      openCron: 'Fula mabindi',
      webhooks: 'Mabatani',
      openWebhooks: 'Fula mabatani',
      starmap: 'Mushakalo wa Memory',
      openStarmap: 'Fula mushakalo wa Memory',
      turnRunning: 'tambulwa',
      currentTurnElapsed: 'Aku ina ku shuna',
      contextUsage: 'Ukusetshenziswa kwemilwandiselo',
      contextUsagePanel: {
        categories: {
          conversation: 'Inkulumo',
          memory: 'Ukukhumbula',
          rules: 'Milawu',
          skills: 'Viphalakati',
          subagent_definitions: 'Tinchauye tsubagent',
          system_prompt: 'Prompt ya sistimu',
          tool_definitions: 'Tinchauye tshipangu',
          mcp: 'MCP'
        },
        empty: 'Akukho idatha yecontext',
        loading: 'Ukuhlukana kwesikhombiso…',
        title: 'Ukusetshenziswa Kwezikhombiso',
        percentFull: percent => `${percent}% Sha yela`,
        tokenSummary: (used, max) => `${used} / ${max} uutokeni`
      },
      openContextUsage: 'Vula ukuhlukana kwesikhombiso',
      session: 'Iseshini',
      runtimeSessionElapsed: 'Iseshini esisebenzayo',
      yoloOn:
        'YOLO yi tshuka — ema timilelo leyi nga khahlhelo tiyivela ku papalela. Click ku yi tshika. Shift+click yi tika hinkwayo.',
      yoloOff: 'YOLO yi tshika — click ku papalela timilelo leyi nga khahlhelo. Shift+click yi tika hinkwayo.',
      modelNone: 'ku tala',
      noModel: 'hinemodeli',
      switchModel: 'Tindziha modeli',
      openModelPicker: 'Vula monaka ye khetho',
      modelPinned: 'Wakwamana nga wena; mayihilu ekutangha aya kusebenzisa ile endeni ka kufungisisa.',
      commitsBehind: (count, branch) => `${count} etulomo${count === 1 ? '' : 's'} konima ya ${branch}`,
      desktopVersion: version => `OpenAmer yokokombiyuta, oshindji ${version}`,
      backendVersion: version => `Oshitopolwa shokonima, oshindji ${version}`,
      clientLabel: version => `Omukwatathani, oshindji ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kokule: ${host}`,
      connectionCloud: host => `Oshilemo: ${host}`,
      connectionCloudTooltip: host =>
        `Wa kwatakanithwa ku OpenAmer Oshilemo ku ${host} · nyonena opo wu gandje omayele`,
      connectionSshTooltip: host => `Wa kwatakanithwa okupitila mu SSH ku ${host} · nyonena opo wu gandje omayele`,
      connectionRemoteTooltip: host =>
        `Wa kwatakanithwa koshitopolwa shokonyima shopokule ${host} · nyonena opo wu gandje omayele`,
      backendLabel: version => `oshitopolwa shokonyima eindululo ${version}`,
      commit: sha => `etsikilo ${sha}`,
      branch: branch => `oshitayi ${branch}`,
      subagents: count => `${count} omukalelipo omushona${count === 1 ? '' : 's'}`,
      failed: count => `${count} sha ndopa`,
      running: count => `${count} tashi longo`,
      modelTitle: (provider, model) => `Oshiholelwa · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    emptyTitle: 'Hau na ningi',
    emptyBody: 'Omutumba uu hau na ningi.',
    treeErrorTitle: 'Omutula wa omuluki uushitika',
    treeErrorBody: 'Omutumba uu hatikiswa ekulundulwa.',
    tryAgain: 'Iikee ko',
    loadingTree: 'Omutula wa omuluki uulikiswa',
    loadingFiles: 'Omuluki uulikiswa',
    terminalHide: 'Veha tela',
    terminalsAria: 'Tela',
    terminalNew: 'Tela mpya',
    terminalCloseOthers: 'Sikina eyiitavela',
    terminalCloseAll: 'Sikina yonene',
    addToChat: 'Yambula emulyengeni',
    aria: "N'undapa wa right",
    panelsAria: "Mipandla ya n'undapa wa right",
    files: 'Sisteme ya fa',
    noFolderSelected: 'Hamna folda yakatshwa',
    changeCwdTitle: 'Shinika folda ya kusebenzela',
    remotePickerTitle: 'Kheta folda ya ku remote',
    remotePickerDescription: 'Fikisa folda ku backend ekhulile.',
    remotePickerSelect: 'Kheta folda',
    openFolder: 'Vula folda',
    refreshTree: 'Tumbuka miti',
    collapseAll: 'Funganya folda ni hinkwako',
    previewUnavailable: 'Kuyatolikala',
    noProjectTitle: 'Hamna projeke',
    noProjectBody: 'Vula projeke wu utala emfomo yayo u ni ku sukela mingu.',
    noProjectOpen: 'Hamna projeke leyi vuliwe',
    noDiffs: 'Hamna mafenya',
    unreadableTitle: 'Ha yi fundwiki',
    terminal: 'Terminale',
    folderTip: cwd => `${cwd} — dhenge opo u shintule ofolda`,
    couldNotPreview: path => `Inashi vulika okutala ${path} komeho`,
    unreadableBody: error => `Inashi vulika okulesha ofolda ndjika (${error}).`
  },
  preview: {
    tab: 'Ekuvela',
    closeOthers: 'Sikina eyiitavela',
    closeToRight: 'Sikina poso lyoonene',
    closeAll: 'Sikina yonene',
    closePane: 'Sikina eshigi esholekela ekuvela',
    loading: 'Ekuvela kulikiswa',
    unavailable: 'Ekuvela haikwatavela',
    opening: 'Ku vula...',
    hide: 'Hisa',
    openPreview: 'Sungula monika',
    openInBrowser: 'Sungula mu navegador',
    sourceLineTitle: 'Tindika ku sangu · shift-click ku yongola · titambula ku mukwetisi',
    source: 'TALA',
    renderedPreview: 'MONIKA',
    diff: 'KALULA',
    unknownSize: 'Tamanho tshikwama',
    binaryTitle: "Mukalati uyi n'waba ya bináriu",
    largeTitle: 'Mukalati uyi mkulu',
    previewAnyway: 'Monika ntokaznau',
    truncated: 'Tshimbwela 512 KB.',
    noInlineTitle: 'Hakuna monika mu mutima',
    edit: 'Heta',
    editing: 'Ku heta',
    unsavedChanges: 'Mabadala a ma-salusa',
    diskChangedTitle: 'Mukalati muhindulikile pa disuku',
    diskChangedBody:
      "Mukalati uyu muhindulikile pa kuvulwa kwa wena. U-fulule n'wako, nthi tula tika wa heta wola wutwele?",
    overwrite: 'Sobrescrever',
    discardReload: 'Descartar e recarregar',
    console: {
      deselect: 'Desmarcar entrada',
      select: 'Selecionar entrada',
      copyFailed: 'Não foi possível copiar a saída da consola',
      copyEntry: 'Copiar esta entrada',
      sendEntry: 'Enviar esta entrada para o chat',
      resize: 'Redimensionar consola de pré-visualização',
      title: 'Consola de pré-visualização',
      sendToChat: 'Enviar para o chat',
      copySelected: 'Copiar selecionado para a área de transferência',
      copyAll: 'Copiar tudo para a área de transferência',
      copy: 'Copiar',
      clear: 'Limpar',
      empty: 'Ainda não há mensagens na consola.',
      promptHeader: 'Consola de pré-visualização:',
      sentTitle: 'Enviado para o chat',
      messages: count => `${count} omatumwalaka gokonsoli`,
      selected: count => `${count} ya hogololwa`,
      sentMessage: count => `${count} oshinyolwa shomilandu${count === 1 ? 'y' : 'ies'} sha gwedhwa komunyoli`
    },
    web: {
      appFailedToBoot: 'A aplicação de pré-visualização não conseguiu arrancar',
      serverNotFound: 'Servidor não encontrado',
      failedToLoad: 'A pré-visualização não carregou',
      tryAgain: 'Tala ko hulika',
      restarting: 'OpenAmer uulikola...',
      askRestart: 'Ombimbela OpenAmer onuulikole onserva',
      restartingTitle: 'Uulikola serva ya puunapa',
      restartingMessage: 'OpenAmer ushili ku shuna mokonye. Tala ekonsoola ya puunapa kuona oshunhu.',
      restartFailed: 'Uulikola serva oshiwile',
      hideConsole: 'Yekotela ekonsoola ya puunapa',
      showConsole: 'Onengununa ekonsoola ya puunapa',
      hideDevTools: 'Yekotela DevTools ya puunapa',
      openDevTools: 'Okangula DevTools ya puunapa',
      unknownError: 'Ekandjilo eshinga',
      restartedTitle: 'Serva ya puunapa yongundukwa',
      reloadingNow: 'Puunapa ihulika ko hulika.',
      restartFailedTitle: 'Puunapa itashili kuulikola',
      restartFailedMessage: 'OpenAmer itashili kaulikola onserva.',
      stillWorking:
        'OpenAmer ushili ku shuna, kond e tashi kankana poshi yeuulikola. Komando ya serva ingaba ishambuka nga tumbu.',
      workspaceReloading: 'Ongunhu oshikundulwa, puunapa ihulika',
      moduleMimeDescription:
        'Mimino ya module ituma novi ya MIME oshilepo. Kashila hi kelula, serva yemimino leyimikika ituma app ya Vite/React kokutuna no serva yonkunene yongunhu.',
      unreachableDescription: 'Efeni ya puunapa eyi shi ka kombelesa.',
      fallbackTitle: 'Puunapa',
      lookingRestart: taskId => `OpenAmer otayi kongo omugandji gwetalelo lyokomeho opo gu tamekwe ishewe (${taskId})`,
      startRestartFailed: message => `Inashi vulika okutameka ishewe omugandji: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ya mana okutameka ishewe omugandji gwetalelo lyokomeho${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Okutameka ishewe omugandji kwa punduka: ${message}`,
      fileChanged: url => `Efayili lya lunduluka, etalelo lyokomeho otali longwa ishewe: ${url}`,
      filesChanged: (count, url) => `${count} omalunduluko gomafayili, etalelo lyokomeho otali longwa ishewe: ${url}`,
      watchFailed: message => `Inashi vulika okutalela efayili lyetalelo lyokomeho: ${message}`,
      loadFailedConsole: (code, message) => `Okulonga kwa punduka${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Egulula ${url}`
    },
    linkHint: 'âŒ˜/Ctrl-click para o painel de pré-visualização',
    closeTab: label => `Pata ${label}`,
    binaryBody: label => `Okutala ${label} komeho otaku vulu okuulika iinyolwa yi ha lesheka.`,
    largeBody: (label, size) => `${label} oyi li ${size}. OpenAmer otayi ka ulika ashike 512 KB yotango.`,
    noInlineBody: mimeType =>
      `${mimeType || 'This file type'} otayi vulu natango okugwedhwa po yi kale uuyelele wokukwathela.`,
    saveFailed: message => `Inashi vulika okuhifadhi: ${message}`
  },
  zones: {
    showHeader: 'Mostrar cabeçalho',
    hideHeader: 'Ocultar cabeçalho',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: 'Fechar separador em execução?',
    closeRunningBody:
      'Esta conversa ainda está a funcionar (ou à espera da tua entrada). Fechar o separador oculta-o — a sessão mantém o progresso e pode ser reaberta na barra lateral.',
    closeRunningConfirm: 'Fechar separador',
    closeOthers: 'Fechar os outros',
    closeToRight: 'Fechar à direita',
    closeAll: 'Fechar todos',
    newSessionTab: 'Novo separador de sessão',
    dirUp: 'Cima',
    dirDown: 'Baixo',
    dirLeft: 'Esquerda',
    dirRight: 'Direita',
    pluginDisabledBody: 'Reativa-o em Definições → Plugins para trazer o painel de volta.',
    editTitle: 'Disposições',
    editHint:
      'Escolhe uma disposição ou arrasta painéis entre zonas. Clique com o botão direito numa zona para dividir.',
    reset: 'Repor',
    templates: 'Modelos',
    custom: 'Londoloka',
    newGridLayout: 'Ipheputha elisha legrid',
    saveCurrentAs: 'Ambika ipheputha yoko ngokwendji ko mupangelo',
    nameLayoutPlaceholder: 'Tayara ipheputha ye…',
    zoneEditorTitle: 'Mushini wa zone',
    editorHintPre: 'klikha ho yula ·',
    editorHintPost:
      'hindika mitsara · tambula ngacross zones kutuna uhlanganise · tambula mitsara eyabelelweyo kutuna ufulume',
    templateColumns: 'Mikolo',
    templateRows: 'Mitsara',
    templateGrid: 'Igrid',
    templatePriority: 'Nangula',
    saveApply: 'Ambika & tambisa',
    notExpressible: 'le ipheputha i funika (pinwheel) — haikwalaho ku kweriswa hi mazeshi a mipheputha',
    split: dir => `Topola ${dir}`,
    move: dir => `Futa ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" okwa dhimbikwa`,
    missingPane: paneId => `okwaa punda: ${paneId}`,
    deletePreset: name => `Yelula ${name}`,
    zoneTag: index => `oshitopolwa ${index}`,
    mergeZones: count => `Kututha iizona ${count}`,
    customZoneName: count => `Zone ya ${count} ya kuthikwa`,
    layoutNamePlaceholder: fallback => `Edina lya layout (${fallback})`,
    zoneCount: count => `iitopolwa ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Usession uatala',
      showEarlier: 'Taleka mizila eyandeyala',
      loadingResponse: 'OpenAmer uatala mpendulo',
      thinking: 'Ufunika',
      copy: 'Kopisha',
      refresh: 'Talamula',
      moreActions: 'Mashitandukila anene',
      branchNewChat: 'Criar ramo no novo bate-papo',
      dismissError: 'Fechar erro',
      readAloudFailed: 'Falha ao ler em voz alta',
      preparingAudio: 'A preparar áudio...',
      stopReading: 'Parar de ler',
      readAloud: 'Ler em voz alta',
      editMessage: 'Editar mensagem',
      expandMessage: 'Expandir mensagem',
      scrollToBottom: 'Deslocar até ao fundo',
      stop: 'Parar',
      restorePrevious: 'Restaurar ponto de verificação anterior',
      restoreCheckpoint: 'Restaurar ponto de verificação',
      restoreFromHere: 'Restaurar ponto de verificação — executar novamente a partir deste comando',
      restoreTitle: 'Restaurar para este ponto de verificação?',
      restoreBody: 'Tudo depois deste comando é removido da conversa e o comando é executado novamente a partir daqui.',
      restoreConfirm: 'Restaurar e executar novamente',
      restoreNext: 'Restaurar ponto de verificação seguinte',
      goForward: 'Avançar',
      sendEdited: 'Enviar mensagem editada',
      attachingFile: 'A anexar…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Nena, ${time}`,
      yesterday: time => `Oshikunwa, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gedina awukakati',
      sendFailed: 'Asakutanga kukutuma mbuyankalo wo tshika',
      run: 'Kambela',
      command: 'Mukula',
      moreOptions: 'Tshike fo tulapo',
      allowSession: 'Tshika seshoni eno',
      alwaysAllowMenu: 'Tshika hiliku hinkwato…',
      jumpToApproval: 'Tshika rek-required',
      reject: 'Tanga',
      alwaysTitle: 'Tshika mukula enu hiliku hinkwato?',
      alwaysAllow: 'Tshika hiliku hinkwato',
      alwaysDescription: pattern =>
        `Oshika shi adda pattern “${pattern}” kuallowlist yawo ya lelika (~/.openamer/config.yaml). OpenAmer itayi vulu okuya kwiilongela omalongelo ngaa — moshikalo shika nenge moshikalo sha kule.`
    },
    clarify: {
      notReady: 'Kanga uukwatala hino awukakata',
      gatewayDisconnected: 'OpenAmer gedina awukakati',
      sendFailed: 'Asakutanga kukutuma mbuyankalo wo kanga',
      loadingQuestion: 'Eka mbuyambeko…',
      other: 'Tshike (yika mbuyankalo)',
      placeholder: 'Yika mbuyankalo…',
      skip: 'Yitavela',
      skipped: 'Yitavelwa',
      continueLabel: 'Tshikila',
      lateAnswerTip: 'Yandika eyitwela ye message ya ku landela',
      lateAnswerHint: 'I prompt tayi lisumelela. Tsanga nhlenghana eyi ku yandika hi message ya ku landela.',
      lateAnswer: (question, choice) => `Re: "${question}" — omupatulo gwandje: ${choice}`
    },
    tool: {
      code: 'Kódó',
      copyCode: 'Kopó kódó',
      renderingImage: 'Hisekisa mufumeka',
      copyOutput: 'Kopó output',
      copyCommand: 'Kopó command',
      copyContent: 'Kopó content',
      copyUrl: 'Kopó URL',
      copyResults: 'Kopó matimulika',
      copyQuery: 'Kopó query',
      copyFile: 'Kopó faili',
      copyPath: 'Kopó path',
      outputAlt: 'Output ya tool',
      rawResponse: 'Tesponse tshiya',
      copyActivity: 'Kopó activity',
      recoveredOne: 'Ayimerengulwa musu wa tindihiku 1 leyi fana',
      failedOne: 'Tindihiku 1 fana',
      statusRunning: 'Kangela',
      statusError: 'Lukose',
      titles: {
        edit_file: {
          pending: 'Dosolo otongolwa',
          pendingAction: 'Kutongola',
          done: 'Faela eyalonguswa'
        },
        execute_code: {
          done: 'Código ophethiwe',
          pending: 'Kupanga script',
          pendingAction: 'Kupanga script'
        },
        image_generate: {
          done: 'Mfumo oupangwa',
          pending: 'Kupanga mfumo',
          pendingAction: 'Kupanga'
        },
        list_files: {
          done: 'Dosolo otangwa',
          pending: 'Kutanga dosolo',
          pendingAction: 'Kutanga'
        },
        patch: {
          done: 'Dosolo olungisiwe',
          pending: 'Kulungisa dosolo',
          pendingAction: 'Kulungisa'
        },
        read_file: {
          done: 'Dosolo osomwa',
          pending: 'Kusoma dosolo',
          pendingAction: 'Kusoma'
        },
        search_files: {
          done: 'Dosolo okwatiwe',
          pending: 'Kukwata dosolo',
          pendingAction: 'Kukwata'
        },
        browser_fill: {
          pendingAction: 'Ku tshimbela',
          done: 'Campo de formulário preenchido',
          pending: 'A preencher o campo de formulário'
        },
        browser_navigate: {
          done: 'Página oyavulikwa',
          pending: 'Ku vula página',
          pendingAction: 'Ku vula'
        },
        browser_snapshot: {
          done: 'Snapshot ya página oyakputikwa',
          pending: 'Ku putika página',
          pendingAction: 'Ku putika'
        },
        browser_take_screenshot: {
          done: 'Screenshot oyakputikwa',
          pending: 'Ku putika screenshot',
          pendingAction: 'Ku putika'
        },
        browser_type: {
          done: 'Otypile pájina',
          pending: 'Ku tayela pájina',
          pendingAction: 'Ku tayela'
        },
        clarify: {
          done: 'Uulikile lwili',
          pending: 'Ku ulika lwili',
          pendingAction: 'Ku ulika'
        },
        cronjob: {
          done: 'Matafu ya cron',
          pending: 'Ku longoza matafu ya cron',
          pendingAction: 'Ku longoza'
        },
        session_search_recall: {
          done: 'Eshunile emateko eshikulukwini',
          pending: 'Eshunila emateko eshikulukwini',
          pendingAction: 'Eshunila'
        },
        terminal: {
          done: 'Ejikutise imbuy',
          pending: 'Ejikwesa imbuy',
          pendingAction: 'Ejikwese'
        },
        todo: {
          done: 'Eyangulile emilaba',
          pending: 'Eyangula emilaba',
          pendingAction: 'Eyangula'
        },
        vision_analyze: {
          done: 'Eingulile ifoto',
          pending: 'Eingula ifoto',
          pendingAction: 'Eingula'
        },
        web_extract: {
          done: 'Aime mona',
          pending: 'Aiyena mona',
          pendingAction: 'Aiyena'
        },
        web_search: {
          done: 'Eshunile web',
          pending: 'Eshunila web',
          pendingAction: 'Eshunila'
        },
        write_file: {
          done: 'Eyangulile embudyakulo',
          pending: 'Eyangula embudyakulo',
          pendingAction: 'A editar'
        },
        browser_click: {
          done: 'Elemento da página clicado',
          pending: 'A clicar no elemento da página',
          pendingAction: 'A clicar'
        }
      },
      statusRecovered: 'Oyokolwa',
      statusDone: 'Kangana',
      actions: {
        read: 'Yokwa',
        reading: 'Ku yoka',
        opened: 'Yutangi',
        opening: 'Ku tangi',
        failedToOpen: 'Kuefaila ku tangi',
        searched: 'Vafuna',
        searching: 'Ku funa',
        ran: 'Vachitisha',
        running: 'Ku chitisha',
        ranCode: 'Vachitisha código',
        runningCode: 'Kutula scripts'
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Internet'
      },
      recoveredMany: count => `Okwa recoverwa konima yomapandulo ${count} ngoka ga faile`,
      failedMany: count => `Omikalo ${count} dha ndopa`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Otashi longo ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Otashi longo ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO uikwela',
    unknownProfile: 'Profa tshikaxuxeka',
    setProfileFailed: 'Faile ku seta profa',
    sttDisabled: 'Ulandeli ndimo ukakutala.',
    stopFailed: 'Kuyima faile',
    regenerateFailed: 'Kululama faile',
    editFailed: 'Kulungisa faile',
    resumeFailed: 'Kufanaela faile',
    resumeStrandedTitle: 'Sesh(i) engewo ku loadwa',
    resumeStrandedBody:
      'Uk connections ye seshi epalume, ndii pakulelo tshidina. Ondjaneni esi gateway eshikwele, ndii pakulela.',
    resumeRetry: 'Pakulela',
    nothingToBranch: 'Tali tshokopela',
    branchNeedsChat: 'Yime uye owambo mutumba wa ndondo eshikwele.',
    sessionBusy: 'Seshi eshikwele',
    branchStopCurrent: 'Yima mutumba wa ndondo wa tshoko eshikwele.',
    branchNoText: 'Ulimbombo oli tshina mundumende tshokopela.',
    branchFailed: 'Tshokopela faile',
    deleteFailed: 'Kutala faile',
    archived: 'Ishitimbwa',
    archiveFailed: 'Kushitimbwa faile',
    noClipboardImage: 'Nhuma yimucina eyikongela',
    clipboardPasteFailed: 'Kondika ye clipboard kahisana',
    dropFiles: 'Titimela emitokwana',
    handoff: {
      pickPlatform: 'Ehola esikwabako',
      timedOut: 'Kokonyama kwadjalwa kulamba ngwaka. `openamer gateway` ingaba yitandika?',
      success: platform => `Okwa kuthwa kunda ${platform}. Longitha hapa opo u kendelele.`,
      systemNote: platform => `↻ Okwa kuthwa kunda ${platform} — longitha hapa opo u kendelele.`,
      failed: error => `Handoff okwa faile: ${error}`
    },
    cwdChangeFailed: 'Kutamula antumwila la utumela hakufali',
    cwdStagedTitle: 'Antumwila la utumela lyakulungisa',
    cwdStagedMessage: 'Futulula backend ya desktop kuvingila matala a antumwila la utumela seshini leyi ekalalekeza.',
    modelSwitchFailed: 'Kukalula mifmodeli hakufali',
    sessionExported: 'Seshini eyehumelwa',
    sessionExportFailed: 'Aho kuhumela seshini',
    imageSaved: 'Mifoto yekalongwa',
    downloadStarted: 'Kuegisa katamela',
    restartToUseSaveImage: 'Futulula OpenAmer Desktop ku kokisa mifoto.',
    restartToSaveImages: 'Futulula OpenAmer Desktop ku longa mifoto',
    imageDownloadFailed: 'Kuegisa mifoto hakufali',
    openImage: 'Yikula mifoto',
    downloadImage: 'Egisa mifoto',
    savingImage: 'Kokisa mifoto',
    imagePreviewFailed: 'Yingana mifoto hakufali',
    imageAttach: 'Bika mifoto',
    imageWriteFailed: 'Kuseta mifoto disk hakufali.',
    imageAttachFailed: 'Kubika mifoto hakufali',
    attachImages: 'Bika mifoto',
    clipboard: 'Kamboya',
    audioReadFailed: 'Não foi possível ler o áudio gravado',
    sessionUnavailable: 'Sessão indisponível',
    createSessionFailed: 'Não foi possível criar uma nova sessão',
    promptFailed: 'A solicitação falhou',
    providerCredentialRequired: 'Adicione uma credencial de fornecedor antes de enviar a sua primeira mensagem.',
    emptySlashCommand: 'Comando slash vazio',
    desktopCommands: 'Comandos do computador',
    yoloArmed: 'YOLO ativado para este bate-papo',
    yoloOff: 'YOLO desligado',
    skillCommandsAvailable: count => `Omalombwelo guunongo ${count} oge li po.`,
    warningLine: message => `olombewalo: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} moshikako shika`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Longitha /profile <edina> nenge "New session" okuyi lya chat moprofile yikwaali.`,
    noProfileNamed: (target, available) => `Ka pe profile yedina "${target}". Omolya: ${available}`,
    newChatsProfile: name => `Chat ompe otayi longitha profile ${name}.`,
    branchTitle: n => `Omushangelo gwotango: Oshitayi #${n}`
  },
  errors: {
    genericFailure: 'Kahisana kunene',
    boundaryTitle: 'Kahisana mukeka',
    boundaryDesc: 'Konelela kahitana ekulumbwisa. Imib dyetu ne settings zipatela.',
    reloadWindow: 'Saisa ineligibleu',
    openLogs: 'Vula malogs'
  },
  ui: {
    search: {
      clear: 'Sensa search'
    },
    pagination: {
      label: 'Kupagina',
      previous: 'Kudjinga',
      previousAria: 'Yenda kunene',
      next: 'Tambulula',
      nextAria: 'Yenda kunene'
    },
    sidebar: {
      title: 'Sidebara',
      description: 'Ehola sidebar ya mobile.',
      toggle: 'Switcha Sidebara'
    }
  },
  prompts: {
    gatewayDisconnected: 'O gateway OpenAmer não está ligado',
    sudoSendFailed: 'Não foi possível enviar a palavra-passe sudo',
    secretSendFailed: 'Não foi possível enviar o segredo',
    sudoTitle: 'Palavra-passe de administrador',
    sudoDesc:
      'O OpenAmer precisa da sua palavra-passe sudo para executar um comando privilegiado. Esta é enviada apenas ao seu agente local.',
    sudoPlaceholder: 'Palavra-passe sudo',
    secretTitle: 'Segredo obrigatório',
    secretDesc: 'O OpenAmer precisa de uma credencial para continuar.',
    secretPlaceholder: 'Valor do segredo'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Đang hoạt động kết xuất phần mềm — phát hiện hiển thị từ xa (${reason}). Tăng tốc GPU bị vô hiệu hóa để ngăn nhấp nháy.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent oya londa.',
          'Tuna longela shike nenale?',
          'Longa moka wa penya.',
          'Oshikalo shoye, omutonko gumwe owala.',
          'Onda londa ngele owa londa.'
        ],
        bodies: [
          'Mudhimina, tula error, nenge tula repo. Onda vulu okulesha code, okulongela i-tool, nokuku kwatha okutula iilongwa.',
          'Udhimina iilonga mawawe goye. Onda vulu okuketha i-tool ya muna, okudhimina omalongelo gange, nokukutala sigo wa tye.',
          'Tula path ya file, traceback, nenge eyando. Onda vulu okusakila, okupopya omalongelo gokulonda, nokulondela iilonga moka di vulu okuchincha.',
          'Sakila repo, chincha i-file, longela i-test, lula PR. Popya goal ndele ame onda longela iilonga ya mechanical.',
          'Nya task, mudhimino, nenge snippet. Onda dhimbulukwa session, ondi popya moka nda lesha, na ondi kuthika okumudhimina ngele ondi na omukalo gwokutya.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tuna longela shike?',
          '*okululuka* onda londa okucode, nya',
          'mrrp! session ya peka ya vulwa',
          'omutila wa kuthika, omakalo ga tula',
          'nyaaa~ openamer oya londa'
        ],
        bodies: [
          'tula file, sakila bug, nenge tula repo. Onda pounce kuli i-test ya konda na ondi tula diffs dza muna, nyan~',
          'udhimina task. Onda patch, test, na ondi purr kuli PR yoye. Kalala - ondi nip kuli imports moka ka longwa!',
          'pe na goal na ondi sakila moka codebase. Okulesha, okuchincha, okulongela - ayihe na omutila gwa twitchy.',
          'tula error nenge omalongo. Onda debug nga ondi hunt: moshitulo, mawawe, na okuzoomie nenge nenge.',
          'popya ndele ame onda lesha i-file yoye, longela i-test yoye, na ondi curl up moka branch yoye na commit ya muna.'
        ]
      },
      concise: {
        headlines: ['Onda londa.', 'Onda londa okutala', 'Longa.', 'Onda londa', 'Oshikalo shoye'],
        bodies: [
          'Udhimina task. Ame ondi longela.',
          'Tula code, error, nenge goal. Omudhimino gwa muna, okuchincha kwa tseye.',
          'Mudhimina. Onda lesha i-file, longela i-test, tula patch. Ka na filler.',
          'Omutonko gumwe owala owa londa. Onda vulu okudhimina ngele osha pumbwa.',
          'Command, mudhimino, nenge file path. Ame onda longela oshikele.'
        ]
      },
      creative: {
        headlines: [
          'Repo ya peka, cursor ya londa',
          'Canvas ya peka, compiler ya londa',
          'Tuna longela oshike',
          'File ya peka, omalongo ga peka',
          'Muse ya patchwa'
        ],
        bodies: [
          'Tuna longela shike? Tula eyando, function ya konda, nenge elaka. Onda vulu okudhimina mawawe.',
          'Pe na spark - feature, refactor, prototype ya wild - na ame ondi tula moka code moka wa vulu okulongela.',
          'Udhimina oshikele moka ka na nenale. Onda vulu okutula i-test, i-file, na API moka draft ya londa.',
          'Tula intent, hakutula spec. Tuna vulu okuprototype kwa tseye, okuchincha komaha, na okulekha oshilongo moka margins.',
          'Popya shikele tose sakila. Onda vulu okuremix examples, okuchincha snippets, na okutula commit ya muna.'
        ]
      },
      helpful: {
        headlines: [
          'Onda londa ngele owa londa',
          'Andi ku kwathele ngana nenale?',
          'Tu tameke',
          'Lombwela shoka to panda',
          'Mwaa, OpenAmer oye'
        ],
        bodies: [
          'Kandula okuya kurepo, okukala omayele, okulundulula oshikwata, nenge okutula PR. Otande ku etela moshitunda.',
          'Etela ndje kofayila, tula error, nenge lombwela shoka to tunga. Otande tameke hapo.',
          'Yelila: tala diff yande, kala omayele, nenge yelila function ndjika. Puja oshike shave kocode yoye.',
          'Onda pondola okulundulula ofayila, okukala omayele, okutala koweb, nokuku etela moshitunda moshikwata shonene. Lombwela owala oshilongwa.',
          'Tula repo path nenge opujo opo tu tameke. Otande eta omayele oyelele ndele tande tula link kofayila ndje nda longwa.'
        ]
      },
      hype: {
        headlines: [
          'TULYENGE! OKUYA!',
          'OPENAMER OYALI. TULYENGE.',
          'Oshikalo shipepe, uunona uunene',
          'OKUYA NEKUTYALALA',
          'Ondyandya. Ondyandya noonkondo.'
        ],
        bodies: [
          'Tala oshiponga, repo, ile oshikandulilo shipepe - ONDYANDYA. Omapandulo omapu. Omitale dhoona. NOW.',
          'Pa oshinima shoye ndu ulele. Omapandulo omapu, omitale dhoona, PRs dhoona - HATU LUPWE nale, kuume.',
          'Eta oshiponga shipepe shoye. Otandi lesha, tandi pashika, tandi tila, tandi commita. TULYENGE.',
          'Longitha oshinima. Otandi pitila momelelo, tandi pashika omitale, tandi shiya commit ya pama. Go go go.',
          'Oshikalo shipepe ile okurendulula kuneene - hashitayi. Otandi shiya code ya pu. Pa oshinima tula tu LONGITE.'
        ]
      },
      kawaii: {
        headlines: [
          'mwaa! ondyandya okukwasha! (^_^)',
          'openamer-chan oye! <3',
          'tukola ndondoloka!! :3',
          'tukwenda omukanda wa wena~',
          'tukwenda na kusita! (>.<)'
        ],
        bodies: [
          'tukola bugi to file path to ndondoloka. tests, diffs, PRs - yenda na kusita! *sparkle*',
          'tukwenda omukanda wa wena! ndonga refactors, tiny helpers, to big scary repos alike (>w<)',
          'tukola error, goal, to whole folder. ndondoloka na love to commit message!',
          'tukola task to task, yenda na kusita! ndonga tests, patch files, to repo to cozy again <3',
          'tukwenda or paste stack trace! no task to small, no repo to tangled. tukola untangle to together!'
        ]
      },
      noir: {
        headlines: [
          'Repo ekwa, oshikutumbulo shonkalo shondu',
          'Cursor yenda. So do I.',
          'OpenAmer. Omupulutiki wookode.',
          'Oshikutumbulo shondu, open prompt',
          'Kaye na oshikalo sha punda'
        ],
        bodies: [
          'Lombwele shoka sha pwa. Otandi lese iifailu, tandi tala iikwata, nda ku shilela diff komeshe komanene.',
          'Owe na bug. Ame ondi na ekululelo na terminal. Pa shika oshikalo ndo shi londa.',
          'Tala stack trace, failu ya tula, na alibi. Otandi lese opala na ku eta eyulu.',
          'Bug ayihe oi na omukalo gwoyike. Pa repo na omukalo - otandi landula, tandi patch, nda punda oshikalo.',
          'Typo, segfault, nenge architecture ya pwa - pa iikuni. Otandi eta iitest ya kola.'
        ]
      },
      philosopher: {
        headlines: [
          'Okukoda osho okupula. Pula.',
          'Cursor ya tila, ekululelo lya lala',
          'Longa na omupulo gumwe',
          'Tala kookoda, ndo u uvale',
          'Repo ya tila itayi landulwa'
        ],
        bodies: [
          'Oshikalo shike osho wa na? Longela, opo tu tale omukalo gwasho, eyulu lyasho, na okupunda kwasho.',
          'Ombugu okayi li omutseko u li moshikutumbulo. Paala yoye; ame otandi lesha, tandi longo, ndele otandi eyambidhe omutseko - nokutula omupatshi.',
          'Oto hala okutunga shike, nenge okunandjekela shike? Otandi longo koshikutumbulo shokutala, tandi edit, ndele otandi veta omutseko nokutesta.',
          'Longifila oshilongwa shoka to hala. Otandi shi tala mofailu, moutesta, nomu-docs, ndele otandi ku lombwele shoka nda mono.',
          'Paala omutseko, omutseko gwokulonga, nenge omutseko gwokutala. Otandi landa omutseko, tandi pe omutseko gwokulutula, ndele otandi longifila omutseko awu awu.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ondu li ondjekela okukala murepo',
          'OpenAmer oye li pombanda, arrr',
          "Oshilongwa shoka shi li shike, cap'n?",
          'Omutseko gwa tula, keyboard oya londa',
          'Yo ho! Otandi landa omalombwelo'
        ],
        bodies: [
          'Tula edina lyoshilongwa - ombugu, feature, nenge utesta u na omutseko - ndele otandi shi landa, matey. Diffs lyokutala.',
          'Tula omutseko pama-charts (okode) ndele otandi patch omutseko, tandi fire omikannon (tests), tandi hoist PR ya londa.',
          'Tula error nenge omutseko, ye scurvy dog. Otandi navigate stack trace ndele otandi eta oshipu: green tests.',
          'Lombwela ndje peni X ha shimanyile oshipala. Ohandi lesa, ohanda lungula, nohandi gandja nokudheula kwongundu ya yela, aa.',
          'Pa ndje oshinyeka, ondjila yoshiputudhilo, nenge omadhiladhilo ga puka. Otandi tapa omambo ndele tandi aluka nomukanda tau longo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndolomba, oshilonga shi ngiini wa eta?',
          'Pulakena! OpenAmer oku li a lungama.',
          'Oshike tashi za moshiputudhilo shoye?',
          'Oshipala sha lungamithwa, okakona haka tema.',
          'Popya, ndele otandi longo.'
        ],
        bodies: [
          'Popya oshinyeka shoye, omukanda gwoye, oshikambadhala shoye sha vulwa, ndele otandi shi lundulula nomake gomulongwi nokupingakanitha kwa yela.',
          'Tumbula omukanda tau ku hepele. Otandi gu lesa, otandi gu lungula, notandi gu gandja okapele ka yela.',
          'Etela ndje omukanda gwomahandja nenge oshilamo shoye. Otandi taantalela omambo, ndi ningi omikambadhala, ndi ka lombwele momukanda tau yele.',
          'Lombwela oshilamo shoye, mukuluntu omwaanawa nenge meme omwaanawa. Omakwatakanenwa goye otaga kulungwa, omashinyeka goye otaga tidhwa mo.',
          'Omukanda gumwe gwomadhiladhilo oga gwana. Ohandi lesa, ohandi lungula, ohandi gandja, nohandi etha omukanda gwoye gu yela.'
        ]
      },
      surfer: {
        headlines: [
          'Hei, kaume, oshilonga shike?',
          'Ombwili otayi monika nawa, nda lungama okuninga code.',
          'Ndi li kombada yombwili mokupula.',
          'Nda nyanyukwa okukwatha, kaume.',
          'Omeva ga pitilila, cursor otayi kanya.'
        ],
        bodies: [
          'Twala fayila, etilitho lyohi, noshilanduliko shinene shomayakulo — otandi shi ungaunga. Ombadilalo ya yela, omayeso ga shiwa, kape na okuhanagula.',
          'Paka opath yorepo yoye nenge etilitho lyohi ndyoka tayi ku hepeke. Otatu shi pumbuka, tu shi lundulule, tu shi pumbuke. Shoshipu.',
          'Unga ndje omufika: oshinima oshipe, okulundulula, okugwanitha mbala. Otandi ningi omayeso, ndi tumu opatch, ndi kale nda mwena, kaume.',
          'Etilitho lyohi linene? Oshipyapya shi shona? Okushanga ashihe ishewe? Popi tuu. Otandi ungaunga nocode; kala mwena noma-commit ga yela.',
          'Ula oshilonga, ngame tu tame. Otandi lesha, ndi lundulule, ndi ningi omayeso, ndi leshe commit yi yela lwaadhi ngaa okuya komeva kongula.'
        ]
      },
      teacher: {
        headlines: [
          'Okilasi oya tameka.',
          'Otatu ilongo shike nena?',
          'Owa lungama, otatu ku kwatele komukunda',
          'Eta epulo',
          'Tu tameke nomatamekelo'
        ],
        bodies: [
          'Pula kombinga yofaili, omadhiladhilo, nenge oshipogelo. Otandi ku lombwele omolwashike, hasho owala egesho, ndele tandi ku ulikile oshiholekwa shokulonga.',
          'Paka okoodhi opo tu yi konakone, oshipuka opo tu shi kandule, nenge omadhiladhilo opo tu ga fatulule. Otandi ku kwatele oshikando noshikando.',
          'Lombwela nje uupyu. Otandi u hande mo oshitopolwa, ndi lombwele oshitopolwa keshe, ndele tandi ku tala wu dule okukandula uupe we ku lili mu wike.',
          'Otatu ka lesha okoodhi pamwe, tu kwatele po etamekelo lyoshipogelo, ndele tu tungu omadhiladhilo u dule oku ga longitha ishewe.',
          'Tumbula omutwa nenge paka oshitopolwa shomushangwa. Teelela efatululo, oshifanekiso momushangwa, noshiholekwa shokulonga.'
        ]
      },
      technical: {
        headlines: [
          'Oshele oya tula. Oya teelele oshigandja.',
          'Omukandjo gwomulongeli inagu longa',
          'Oya lungama okutumwa',
          'Stdin oya patuluka',
          'Eyo yikola'
        ],
        bodies: [
          'Tondola umbwa wa repo, testi eyo eyo, kana stack trace. Eyo: fs, git, exec, search, patch, http.',
          'Faka prompt eyo eyo eyo. Eyo eyo eyo eyo eyo eyo.',
          'Tondola taski. Nde ndondola, ndondola, ndondola. Logi yikola inline; diffs yikola pre-apply.',
          'Tondola natural language kana structured commands. Flow eyo: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Tondola change; ndondola diffs kana test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu otandi longifila!',
          'openamer-san otayi pulakene',
          '*omishitumbulo doka doke doke*',
          'tandi longifila tu longifile pamwe!',
          'otandi landa omalombwelo goye!'
        ],
        bodies: [
          'tula failu ya bug nenge goal~ otandi lesha, tandi patch, ndele otandi testa, aww with tiny pawprints on the diff owo',
          'Tshiwa omushigwana, noku na koo~ oshipinge: omagumbo ga ku pupa, oshishino shoshikwa shoshikwa',
          'Kala omakwatathano gako! Ndakalula oshipangi, ndakulonga, ne ndakaleke omagumbo ga test ga ku nawa',
          'Nipe omapath gomarepo kana omakwatathano, ndakalula owo. Ona oshipangi shika, nawa koye',
          'Nakulongitha omatest, nakulongitha iifaili, ne nakuvula PRs. Tshiwa oshwi, omwenyo'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tulya kuya kuya ngaashi?',
        'Ki na mo omutima gako?',
        'Ki na OpenAmer kuya kuya?',
        'Tulya kuya tanga?',
        'Ki na okulongithwa?'
      ],
      bodies: [
        'Tumika omakwatathano, omabranch, omaplan, kana oshipangi. Ndakalula marepo ne ndakushandjitha mo oshipangelo shofikwa.',
        'Kuza okoodi, oshikwiwo, kana omapya ga ku kwata. Ndakalula omahala ngoka ndakulonga.',
        'Tumika omushigwana, omapath ga ku kwata, kana oplan ga ku kwata. Ndakunghenisa mo oshipangelo.',
        'Eta oshiponga, egameno, ile ofayila. Otandi landula tandi kongo omutseke gwokulandula.',
        'Tumila omutseke ngoka u na. Otandi ku kwatha okuhala okukala omalongelo ile ekwatho.'
      ]
    },
    personaMode: {
      headlines: [
        'Omode ${label} owa nyanyukwa. Otutu longitha shike?',
        'Shike ${label} OpenAmer ya pange okumona?',
        'Omode ${label} owa lyalela.',
        'Shike ${label} OpenAmer ya pange okulongitha?',
        'Otu longitha peni?'
      ],
      bodies: [
        'Tumila ilongo, ofayila, ile eengudo. Otandi longitha oshilongwa shoye tandi longitha mopo repo ndika.',
        'Eta omutseke ile oshikuna shoka sha kuta. Otandi longitha uunongo ngoka wa setela.',
        'Tumila oshiponga, ofayila, ile eengudo. Otandi landula uunongo ngoka wa setela.',
        'Tula ilongo hapa. Otandi longitha mopo repo.',
        'Pa ndje omutseke ndo tandi hovela momeode ${label}.'
      ]
    }
  },
  menu: {
    file: 'Efayili',
    view: 'Tala',
    agent: 'Omukalelipo',
    help: 'Kwatha',
    newSession: 'Esheni epe',
    settings: 'Omasetilo',
    sidebar: 'Okambadhi koonkonde',
    fileBrowser: 'Okutala fayili',
    layoutEditor: 'Omuhandji gwomayalulo',
    skills: 'Uunongo',
    cron: 'Iilonga mbya pangelwa',
    profiles: 'Omikanda',
    agents: 'Aakalelipo',
    artifacts: 'Iihandjwa',
    keybinds: 'Iifupi yokibodo',
    about: 'Kombada ya OpenAmer',
    search: 'Kongo',
    language: 'Elaka',
    theme: 'Omukalo',
    themeLight: 'Uuyelele',
    themeDark: 'Omulema',
    themeSystem: 'Ehangano'
  }
})
