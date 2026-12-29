import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ve — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ve = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'Moḓomi a hafidzimi ha swona.',
      tryRecordingAgain: 'Kopima fo.',
      unavailable: 'Moḓomi a nga si hafi',
      configureSpeechToText: 'Vhekanyani u shandula ipfi u ya kha maṅwalwa uri ni shumise maitele a ipfi.',
      couldNotStartSession: 'Zwo kundelwa u thoma dzulo ḽa ipfi',
      microphoneAccessDenied: 'U shumisa maikhirofounu ho hanelwa.',
      microphoneConstraintsUnsupported: 'Ṱhoḓea dza maikhirofounu a dzi tikedzwi nga tshishumiswa itshi.',
      microphoneFailed: 'Maikhirofounu yo kundelwa',
      microphoneInUse: 'Maikhirofounu i khou shumiswa nga iṅwe app.',
      microphonePermissionDenied: 'Thendelo ya maikhirofono yo hanelwa.',
      microphoneStartFailed: 'Zwo kundelwa u thoma u rekhoda nga maikhirofono.',
      microphoneUnsupported: 'Vhupo uhu ha u shumisa a vhu tikedzi u rekhoda nga maikhirofono.',
      noMicrophone: 'A hu na maikhirofono yo wanalaho.',
      noSpeechDetected: 'A hu na u amba ho wanalaho',
      playbackFailed: 'U tamba ipfi ho kundelwa',
      recordingFailed: 'U rekhoda ipfi ho kundelwa',
      transcriptionFailed: 'U shandula ipfi uri ḽi vhe maṅwalwa zwo kundelwa'
    },
    native: {
      approvalTitle: 'Kuvhumela kwa swakudinga',
      approveAction: 'Vhumela',
      rejectAction: 'Dala',
      inputTitle: 'Swakudinga',
      inputBody: 'OpenAmer u yarhele hi ku fula ya wena.',
      turnDoneTitle: 'OpenAmer u fikile',
      turnDoneBody: 'Nkarabo e fikile.',
      turnErrorTitle: 'Moḓomi o fukile',
      backgroundDoneTitle: 'Tiro ya lokwaho e fikile',
      backgroundFailedTitle: 'Tiro ya lokwaho e fukile',
      creditsTitle: 'Tikhodo'
    },
    region: 'Nḓivhadzo',
    hide: 'Dzumba',
    show: 'Sumbedza',
    more: count => `Dziṅwe ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Thutha zwoṱhe',
    dismiss: 'Bvisa nḓivhadzo',
    details: 'Zwidodombedzwa',
    copyDetail: 'Kopani zwidodombedzwa',
    copyDetailFailed: 'Zwo kundikana u kopa zwidodombedzwa zwa ndivhadzo',
    backendOutOfDateTitle: 'Tshipiḓa tsha murahu tsho fhelelwa nga tshifhinga',
    backendOutOfDateMessage:
      'Tshipiḓa tsha murahu tsha OpenAmer yaṋu ndi tsha kale u fhira iyi mbekanyamushumo ya khomphyutha nahone tshi nga si shume zwavhuḓi. Tshi khwinifhadzeni uri zwi tshimbidzane.',
    installMethodUnsupportedTitle: 'Nḓila ya u dzhenisa a i tikedzwi',
    updateOpenAmer: 'Khwinifhadzani OpenAmer',
    updateReadyTitle: 'Khwinifhadzo yo lugela u dzheniswa',
    updateReadyMessage: count => `${count} tshanduko ntswa${count === 1 ? '' : 's'} dzi hone.`,
    seeWhatsNew: 'Vhonani zwi re zwiswa',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT i ṱoḓa ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yo hana khii ya API (401).',
      gatewayAuthFailed: 'U khwaṱhisedza vhuṋe kha gethwei zwo kundelwa — ṱolani API_SERVER_KEY yaṋu.',
      methodNotAllowed:
        'Sisṱeme ya murahu ya desikithopo yo hana khumbelo iyo (405 Maitele ha tendelwi). Lingedzani u thoma hafhu OpenAmer ya Desikithopo.',
      microphonePermission: 'Thendelo ya u shumisa maikhirofounu yo hanelwa.',
      openaiRejectedApiKey: 'OpenAI yo hana khii ya API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yo hana khii ya API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'TTS ya OpenAI i ṱoḓa VOICE_TOOLS_OPENAI_KEY kana OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'U tshite tikwodo tia OpenAmer',
    fallbackMessage: 'Akonitshanga ya wena a nga ni tikwodo. Ndisa tikwodo ku tula.',
    openBilling: 'Vula bilingi',
    addCredits: 'Ndisa tikwodo',
    dismiss: 'Kwayisa',
    titleProvider: provider => `Khiredithi dzo fhela — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Bana sidebar',
    showSidebar: 'Tana sidebar',
    search: 'Tindzela',
    searchTitle: 'Tindzela ditendatshe, mibono, na matshingulu',
    swapSidebarSides: 'Xanisa mahaka ya sidebar',
    swapSidebarSidesTitle: 'Xanisa mahaka ya ditendatshe na browser ya mafayilo',
    hideRightSidebar: 'Bana sidebar ya xime',
    showRightSidebar: 'Tana sidebar ya xime',
    muteHaptics: 'Tundzula maqhameko a haptic',
    unmuteHaptics: 'Vulavula maqhameko a haptic',
    openSettings: 'Vula tshetho',
    openStarmap: 'Vula tshengetedzo ya kuvhumbeleka',
    openKeybinds: 'Tinhwalo tia keyboard',
    layoutEditor: 'Muediti wa mutevhe',
    layoutEditorTitle: 'Mureditori wa leyaoutu — ⌘-click hu vhuyedza leyaoutu',
    minimize: 'Fhungudza',
    maximize: 'Gudulukanya',
    closeWindow: 'Vala'
  },
  keybinds: {
    title: 'Tinhwalo tia keyboard',
    search: 'Tindzela tinhwalo…',
    rebind: 'Bindisa hinkwalo',
    reset: 'Resetisa ku default',
    resetAll: 'Resetisa hinkwalo',
    pressKey: 'Dindzela kiyi…',
    set: 'Seta',
    categories: {
      composer: 'Khomoposa',
      profiles: 'Profayili',
      session: 'Seshoni',
      navigation: 'Ndidelezi',
      view: 'Ndilawo'
    },
    actions: {
      'keybinds.openPanel': 'Vula izitshenziswa sekibondela',
      'nav.commandPalette': 'Vula paleti ya command',
      'nav.commandCenter': 'Vula habangwe ya command',
      'nav.settings': 'Vula setingi',
      'nav.profiles': 'Vula profayili',
      'nav.skills': 'Vula amakhono',
      'nav.messaging': 'Vula uxhumano',
      'nav.artifacts': 'Vula izinto ezenzakele',
      'nav.cron': 'Vula misebenzi ehleleleke',
      'nav.agents': 'Vula abasebenzi',
      'session.new': 'Nthsha seshoni',
      'session.newTab': 'Nthsha theji yaseshoni',
      'session.newWindow': 'Nthsha fasitolo',
      'session.next': 'Seshoni esitandeleke',
      'session.prev': 'Seshoni esesheshentse',
      'session.slot.1': 'Shama kuseshoni esesheshentse 1',
      'session.slot.2': 'Shama kuseshoni esesheshentse 2',
      'session.slot.3': 'Shama kuseshoni esesheshentse 3',
      'session.slot.4': 'Shama kuseshoni esesheshentse 4',
      'session.slot.5': 'Shama kuseshoni esesheshentse 5',
      'session.slot.6': 'Shama kuseshoni esesheshentse 6',
      'session.slot.7': 'Shama kuseshoni esesheshentse 7',
      'session.slot.8': 'Shama kuseshoni esesheshentse 8',
      'session.slot.9': 'Shama kuseshoni esesheshentse 9',
      'session.focusSearch': 'Tika seshoni',
      'session.togglePin': 'Bambelela / ungabambeleli seshoni',
      'workspace.newWorktree': 'Nthsha sekhathi somsebenzi',
      'composer.focus': 'Fokusa khomoposa',
      'composer.modelPicker': 'Vula khethi yemodeli',
      'composer.voice': 'Qala / yima pfunzulo ya ho shoma',
      'view.toggleSidebar': 'Cindzela ebandlela yeseshoni',
      'view.toggleRightSidebar': 'Cindzela buruza yefaayili',
      'view.toggleReview': 'Cindzela iphene lokubuka',
      'view.showFiles': 'Tika buruza yefaayili',
      'composer.help': 'Thuso ya u ṱavhanya',
      'composer.history': 'Tshandukiso ya popover / history',
      'composer.cancel': 'Vala popover · kanseḽa u shuma',
      'view.showTerminal': 'Sumbedza kana dzumba theminala',
      'view.newTerminal': 'Theminala ntswa',
      'view.nextTerminal': 'Theminala i tevhelaho',
      'view.prevTerminal': 'Theminala yo fhiraho',
      'view.closeTerminal': 'Vala theminala',
      'view.terminalSelection': 'Rumelani zwo nangwaho kha theminala kha tshiṅwaleli',
      'view.closeTab': 'Vala thebu',
      'view.reopenTab': 'Vula hafhu thebu yo valwaho',
      'view.flipPanes': 'Tshintsha masia a bara ya thungo',
      'appearance.toggleMode': 'Tshintsha tshedza / swiswi',
      'profile.default': 'Shandukela kha phurofaili yo dzudzanywaho',
      'profile.switch.1': 'Shandukela kha phurofaili 1',
      'profile.switch.2': 'Shandukela kha phurofaiḽi 2',
      'profile.switch.3': 'Shandukela kha phurofaiḽi 3',
      'profile.switch.4': 'Shandukela kha phurofaiḽi 4',
      'profile.switch.5': 'Shandukela kha phurofaiḽi 5',
      'profile.switch.6': 'Shandukela kha phurofaiḽi 6',
      'profile.switch.7': 'Shandukela kha phurofaiḽi 7',
      'profile.switch.8': 'Shandukela kha phurofaiḽi 8',
      'profile.switch.9': 'Shandukela kha phurofaiḽi 9',
      'profile.switch.10': 'Shandukela kha phurofaiḽi 10',
      'profile.switch.11': 'Shandukela kha phurofaiḽi 11',
      'profile.switch.12': 'Shandukela kha phurofaiḽi 12',
      'profile.switch.13': 'Shandukela kha phurofaiḽi 13',
      'profile.switch.14': 'Shandukela kha phurofaili 14',
      'profile.switch.15': 'Shandukela kha phurofaili 15',
      'profile.switch.16': 'Shandukela kha phurofaili 16',
      'profile.switch.17': 'Shandukela kha phurofaili 17',
      'profile.switch.18': 'Shandukela kha phurofaili 18',
      'profile.next': 'Phurofaili i tevhelaho',
      'profile.prev': 'Phurofaili yo fhiraho',
      'profile.toggleAll': 'Tshintsha mbonalo ya phurofaili dzoṱhe',
      'profile.create': 'Sika phurofaili',
      'composer.send': 'Rumela mulaedza',
      'composer.newline': 'Dzhenisa mutaladzi muswa',
      'composer.steer': 'Livhisa nyito ine ya khou tshimbila',
      'composer.queue': 'Vhea mulaedza kha muduba',
      'composer.sendQueued': 'Rumela mulaedza u tevhelaho kha muduba',
      'composer.mention': 'Sumbedza faela, foluda na URLs',
      'composer.slash': 'Phalete ya ndaela dza mutalo wo sendamaho'
    },
    subtitle: open => `Kilikani nḓila ya u ṱavhanya uri ni i vhofhe hafhu · ${open} i vula phanele iyi hafhu.`,
    conflictWith: label => `Yo dovha ya vhofhiwa kha “${label}”`
  },
  settings: {
    plugins: {
      empty: 'Ha yona desktop plugins e.g',
      kinds: {
        bundled: 'ehangiswa',
        disk: 'kwama-disk',
        runtime: 'nako yo tshila'
      },
      title: 'Dziplugini dza desktop',
      blurb:
        'Zwowedzaho zwa UI zwo loadiwaho kha app iyi — zwo bundelwa na build, kana zwo tshimbiswa kha folder ya desktop-plugins (u katela na zwine OpenAmer ya ṅwala). U litsha u tshumisa hu unloada plugin nga u ṱavhanya nahone hu dzula hu tshee hone ngei murahu ha u restart.',
      openFolder: 'Vula folder ya dziplugini',
      rescan: 'Skena hafhu',
      reveal: 'Sumedza kha file manager',
      enable: 'Tshumisa',
      disable: 'Litsha',
      failed: 'ho kundwa',
      count: n => `${n} dzo dzheniswa`,
      manage: 'Londa plagi ya ejenti'
    },
    notifications: {
      title: 'Tizazisi',
      intro:
        "Tizazisi tdesktop-native, ezitsephezweni nemilayezo yenkambanbo. Zi funengwa mudivhengu la computer—computer yin'we iyana iina seteishini yayo.",
      enableAll: 'Vula tizazisi',
      enableAllDesc: 'Switsha nkulu. Yiwela ku tika hiyo wena ku funa tizazisi hinkwato tshiitivha.',
      focusedHint: 'Tizazisi tspamala tshi funa kusebenzisa ha OpenAmer etimela emnyama.',
      kinds: {
        approval: {
          label: 'Ku funiwa kwetendwa',
          description: "Command yin'we ilinde ukwamalula kana kufuniwa kwayo."
        },
        input: {
          label: 'Tshimo to funwa',
          description: 'OpenAmer o bonile nquestion kana o funa password kana secret.'
        },
        turnDone: {
          label: 'Karabo yo tekanwa',
          description: 'Tiro yopela ha OpenAmer etimela emnyama.'
        },
        turnError: {
          label: 'Tiro yo hana',
          description: 'Tiro opela ka errora.'
        },
        backgroundDone: {
          label: 'Tiro yo emnyama yopela',
          description: 'Ndaele ya ṱheminala yo shumiswaho nga murahu yo fhela.'
        },
        credits: {
          label: 'Tizazisi tsa khiredi',
          description: 'Khiredi yotangwa kana yabuyiswa.'
        }
      },
      test: 'Yisa tizazisi ya ndatshe',
      testTitle: 'OpenAmer',
      testBody: 'Tizazisi tshi shamba.',
      testSent: 'Ndatshe yo yiswa. Ha u boni ntshingo, tsakela maru ha OS wena Focus/Ngezi Yo Ku Tika.',
      testUnsupported: 'Sistimu yino hai tsungi native notifications.',
      completionSoundTitle: 'Lwi la kupela',
      completionSoundDesc: 'Lodzwa ha tiro ya watsi ipela. Tsala preset u ndzi itale haha.',
      completionSoundPreview: 'Ita'
    },
    sections: {
      model: 'Mododeli',
      chat: 'Pfunza',
      appearance: 'Mveledzwa',
      workspace: 'Ndu ledo',
      safety: 'Mpilo',
      memory: 'Ngekhodo & Kwalalula',
      voice: 'Lwi',
      advanced: 'Tshi tshibilaka'
    },
    searchPlaceholder: {
      about: 'Ka OpenAmer Desktop',
      config: 'Tshama miseto...',
      gateway: 'Kopano ka Gateway...',
      keys: 'Ṱoḓa khii dza API...',
      mcp: 'Ṱoḓa seva dza MCP...',
      sessions: 'Ṱoḓa zwifhinga zwa mushumo zwo vhulungwaho...'
    },
    gateway: {
      modeTitle: 'Nzila yotambula',
      localTitle: 'Mula ya gwale',
      localDesc:
        'Songula backend ya OpenAmer ya ndi private kha localhost. Enha iyi ndi khonwa na u shuma nga ho nga internet.',
      inheritTitle: 'Shumisa mula ya khonwa',
      inheritDesc: 'Remove phokhothi ya profaili enu u shumise yotambula ya khonwa.',
      remoteTitle: 'Mula ya tshitemela',
      remoteDesc: 'Kana desktop shell enu kha backend ya OpenAmer ya tshitemela.',
      remoteAuthHint:
        'Mula dzi shelefwa dzi shumisa OAuth kana username na password; dzi shelefwa hi vhosted dzi nga shumisa token ya session.',
      cloudDesc: 'Tshelela ka eonce kha OpenAmer Cloud u kha vho vushumisani vha akhaunti yenu — ho nga URL yo paste.',
      cloudSignIn: 'Tshelela kha OpenAmer Cloud',
      cloudSignedIn: 'U tshelelile kha OpenAmer Cloud',
      cloudNeedsSignIn: 'Tshelela kha OpenAmer Cloud u kha vho vushumisani vha akhaunti yenu.',
      cloudSignedInDesc: 'U tshelelile. Kha mushumisani hana u kha otea; session i tshilela hi nuwa.',
      cloudAgentsTitle: 'Vho vushumisani venu',
      cloudOrgPickerTitle: 'Kha nganzhi',
      cloudOrgSelect: 'Kha',
      cloudOrgChange: 'Fambisa nganzhi',
      cloudLoadingAgents: 'Kha tshila vho vushumisani venu…',
      cloudNoAgents: {
        before: 'A ho na vho vushumisani vha ku found kha akhaunti enu. Yonga iya kha',
        linkText: 'poso ya OpenAmer',
        after: ', u shulela kutani.'
      },
      cloudRefresh: 'Tshilaela',
      cloudConnect: 'Kana',
      cloudConnecting: 'E kana…',
      cloudDiscoverFailed: 'A nga swelelwa ku load vho vushumisani vha OpenAmer Cloud',
      cloudConnectFailed: 'A nga swelelwa ku kana kha mushumisani lowo',
      cloudSignInFailed: 'Kana kha OpenAmer Cloud ha kongwi',
      cloudSignedOutTitle: 'U tshelelile kha OpenAmer Cloud',
      cloudSignedOutMessage: 'Session ya OpenAmer Cloud i clearilwe.',
      cloudConnectedTitle: 'Ho kana',
      cloudConnectedPill: 'Ho kana',
      cloudAgentProvisioning: 'E funengwa…',
      remoteUrlTitle: 'URL ya tshitemela',
      remoteUrlDesc:
        'URL ya khonwa ya backend ya dashboard ya tshitemela. Prefix dza path dzi tebulu, kha tshembiso /openamer.',
      probing: 'E tshila te ndlela mula eno ya tshilela…',
      probeError: 'A nga swelelwa ku fikisa mula enu. Tsila URL — ndlela ya tshilela i do teba mutanga i respond.',
      signedIn: 'U tshelelile',
      signIn: 'Tshelela',
      signOut: 'Tshisa',
      authTitle: 'Tinandzila',
      authSignedInPassword: 'Gatedya iyi itshwatsa username na password. U kangantile; sesheni yi funduka hi funduwa.',
      authSignedInOauth: 'Gatedya iyi itshwatsa OAuth. U kangantile; sesheni yi funduka hi funduwa.',
      authNeedsPassword: 'Gatedya iyi itshwatsa username na password. Kangana u tshine app ya desktop.',
      tokenTitle: 'Token ya sesheni',
      tokenDesc:
        'Token ya sesheni ya dashboard ehi tirhisiwa ka REST na WebSocket. Tsala blank u tshambe u tshimbwile token yo tshi savewa.',
      savedToken: 'Yo tshi savewa',
      pasteSessionToken: 'Namela token ya sesheni',
      testRemote: 'Kangana remote',
      saveForRestart: 'Save u tshambe u tula',
      saveAndReconnect: 'Save u kandela',
      diagnostics: 'Tiko',
      diagnosticsDesc:
        'Tombelana desktop.log kumulayisi wa mafayila — yo nga nthusa ha gatedya hi nga pfumelela ku start.',
      openLogs: 'Tumbulana mafayila',
      incompleteTitle: 'Gatedya ya remote ha yi',
      incompleteSignIn: 'Namela URL ya remote u kangane pele u tshimbela ka remote.',
      incompleteToken: 'Namela URL ya remote na token ya sesheni pele u tshimbela ka remote.',
      incompleteSignInTest: 'Namela URL ya remote u kangane pele u kanga.',
      incompleteTokenTest: 'Namela URL ya remote na token ya sesheni pele u kanga.',
      enterUrlFirst: 'Namela URL ya remote.',
      restartingTitle: 'Bambana ya gatedya iya funduka',
      savedTitle: 'Setting ya gatedya iyi savewa',
      restartingMessage: 'OpenAmer Desktop vutshimbela u tshimbele ka setting yo tshi savewa — shell iyi tshi gala.',
      savedMessage: 'Yo tshi savewa ku tula nga tshimo.',
      reachableTitle: 'Gatedya ya remote iyi katelela',
      signedOutTitle: 'U tshisile',
      signedOutMessage: 'Sesheni ya gatedya ya remote yo tshiswa.',
      failedLoad: 'Setting ya gatedya a hi nga lavisi',
      signInFailed: 'Ku kangana ha ku fana',
      signOutFailed: 'Ku tshisa ha ku fana',
      testFailed: 'Ku kanga remote ha ku fana',
      applyFailed: 'A hi nga tshimbise setting ya gatedya',
      saveFailed: 'A hi nga save setting ya gatedya',
      sshTitle: 'Kangana nga SSH',
      sshDesc:
        'OpenAmer i launchwa e host ka SSH na i tunnelwa kwa app iyi — u nga na start na u nga na udavise. E funwa ku tshimbela nga SSH key ehi tirhisiwa ku fana.',
      sshTrustHint: 'Host key ya nga la e tsonga i trustwa na i pinwa; tshinetjho vha tshimbela ha nga pfumelela.',
      sshHostDesc: 'user@host, kana Host alias eha ~/.ssh/config.',
      sshHostPick: 'Keta host…',
      sshHostTitle: 'Muhali',
      sshHostPickTitle: 'Muhali',
      sshHostPickDesc: 'Alias ya muhali u bva kha ~/.ssh/config, kana ya u ḓiitela u ṅwala iṅwe.',
      sshHostCustom: 'Ya u ḓiitela (dzhenisa nga uṋe)…',
      sshUserTitle: 'Mushumisi',
      sshUserDesc: 'Tshifhefho = ~/.ssh/config kana mushumisi wanu wa zwino.',
      sshUserPlaceholder: 'u bva kha ~/.ssh/config',
      sshPortDesc: 'Tshifhefho = 22 kana port ya ~/.ssh/config.',
      sshKeyTitle: 'Faela ya u ḓivhea',
      sshKeyDesc: 'Phathi ya kii ya tshiphiri. Tshifhefho = ssh-agent kana ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Phathi ya OpenAmer (nga u funa)',
      sshOpenAmerPathDesc: 'Phathi yo fhelelaho ya binary ya openamer ya kule. Tshifhefho = u ṱola nga uṋe.',
      sshOpenAmerPathPlaceholder: 'u ṱola nga uṋe',
      sshTestConnection: 'Lingedza SSH',
      sshConnect: 'Tanganya',
      sshButtonsHint: 'Vhulunga zwi shuma kha u thoma luningine. Tanganya i tanganya hafhu zwino.',
      sshIncompleteHost: 'Dzhenisa muhali wa SSH ni sa athu tanganya.',
      sshErrUnreachable: 'A zwo ngo kona u swika kha muhali iyo nga SSH. Ṱola muhali, port, na netiweke yanu.',
      sshErrAuth:
        'U ḓivhulula ha SSH ho kundelwa. Dzhenisa kii yanu kha ssh-agent (ssh-add) kana ni vheele IdentityFile kha ~/.ssh/config — OpenAmer i shumisa ssh nga u sa dzhenelela.',
      sshErrHostKey:
        'Kii ya muhali yo SHANDUKA u bva tshifhinga tsha u fhedza u tanganya. Sedzulusa uri zwi tou teea, nga murahu shumisa ssh-keygen -R <host> ni tanganye hafhu.',
      sshErrNotInstalled:
        'OpenAmer a yo ngo dzheniswa kha muhali wa kule. I dzhenise afho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kana ni vheele phathi ya OpenAmer.',
      sshErrPlatform:
        'Platiformu ya kule a i tshegetshelwi. Modu ya OpenAmer Desktop SSH i tshegetshela mihali ya kule ya Linux, macOS, na Windows.',
      sshErrTimeout: 'U tanganya ha SSH ho fhela tshifhinga. Muhali u nga vha u sa swikeleli kana wo edela.',
      sshErrUpdateRequired: 'Vhuyedza OpenAmer kha muhali wa kule ni sa athu tanganya na Desktop SSH.',
      sshErrUnknown: 'U tanganya ha SSH ho kundelwa.',
      loading: 'Đang tải cài đặt cổng...',
      unavailableTitle: 'Cài đặt cổng không khả dụng',
      unavailableDesc: 'Cầu nối IPC trên máy tính để bàn không hiển thị cài đặt cổng.',
      title: 'Kết nối cổng',
      envOverride: 'điều chỉnh môi trường',
      intro:
        'OpenAmer Desktop mặc định khởi động cổng địa phương riêng. Sử dụng cổng từ xa khi bạn muốn ứng dụng này điều khiển một backend OpenAmer đã chạy trên máy khác hoặc qua một proxy tin cậy. Chọn một hồ sơ dưới đây để cấp cho nó máy chủ từ xa riêng.',
      appliesTo: 'Áp dụng cho',
      allProfiles: 'Tất cả hồ sơ',
      defaultConnection: 'Kết nối mặc định cho mọi hồ sơ không có điều chỉnh riêng.',
      profileConnection: profile =>
        `Kết nối chỉ được sử dụng khi “${profile}” là hồ sơ đang hoạt động. Chọn Sử dụng cổng mặc định để loại bỏ điều chỉnh của nó.`,
      envOverrideTitle: 'Biến môi trường đang điều khiển phiên làm việc trên máy tính này.',
      envOverrideDesc:
        'Bỏ đặt OPENAMER_DESKTOP_REMOTE_URL và OPENAMER_DESKTOP_REMOTE_TOKEN để sử dụng cài đặt đã lưu bên dưới.',
      cloudTitle: 'Gole ḽa OpenAmer',
      cloudSignInTitle: 'Gole ḽa OpenAmer',
      cloudOrgRole: role => `Vai trò: ${role}`,
      cloudConnectedTo: name => `Đã kết nối với ${name}.`,
      cloudStatusLabel: status => `Tshiimo: ${status}`,
      signInWith: provider => `Đăng nhập bằng ${provider}`,
      authNeedsOauth: provider =>
        `Cổng này sử dụng OAuth. Đăng nhập bằng ${provider} để cấp quyền cho ứng dụng trên máy tính này.`,
      existingToken: value => `Token hiện có ${value}`,
      connectedTo: (baseUrl, version) => `Đã kết nối với ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Photho',
      sshReachable: (host, platform) => `Có thể truy cập: ${host} (${platform}) — OpenAmer được tìm thấy`
    },
    toolsets: {
      noProviderOptions:
        'Lunuseti leri ha lina mveledisi dzakho—u nga ri funula naswona u ta tirisa leswi u sivi na kona.',
      noProviders: 'A ku na mveledisi namuntlha.',
      ready: 'Ko lokota',
      needsSignIn: 'E funwa ku ngisa',
      needsSetup: 'E funwa ku gohla',
      openamerIncluded: 'Hyna ku ndzhakho ya OpenAmer—ngisa kwa OpenAmer Portal u yi funengula.',
      openamerAuthNeededTitle: 'Ngisa kwa OpenAmer Portal',
      openamerAuthSignIn: 'Ngisa',
      openamerAuthDoneTitle: 'OpenAmer Portal o bohokile',
      openamerAuthDoneMessage: 'Backend dzakho dzya ndzhakho swa kona di funenguwe.',
      openamerAuthFailed: 'Ku ngisa ka OpenAmer Portal akukatsi nga hola',
      noApiKeyRequired: 'Ha funiwale ki key ya API.',
      postSetupInstalledHint: 'Kufihlidziwe. Gora gohla kathathu kambe ni loko ku nga ri kona nchavo e fo fo.',
      postSetupRun: 'Gora gohla',
      postSetupRerun: 'Gora gohla kathathu',
      postSetupInstalled: 'Kufihlidziwe',
      postSetupRunning: 'Hafisela…',
      postSetupStarting: 'Qala…',
      postSetupCompleteTitle: 'Gohla go hola',
      postSetupErrorTitle: 'Gohla go fikile swiluva',
      webCapabilityUnset: 'Ha si endlelelwe',
      webUseForSearch: 'Tirisa u lava',
      webUseForExtract: 'Tirisa u huma',
      webUsedForSearch: 'Backend ya ku lava',
      webUsedForExtract: 'Backend ya ku huma',
      loadingModels: 'Papila katalogo ya modeli…',
      modelSectionTitle: 'Modeli',
      modelInUse: 'Kusa shumiswa',
      modelDefault: 'Ndiwa ya ntambirhi',
      modelInactiveHint: 'Khetha backend efuna u swika modeli ya vona.',
      modelSelectedTitle: 'Modeli yo endlelelwe',
      terminalBackend: {
        sectionTitle: 'Backend ya ku tirisa',
        loading: 'Vavanya backend dziya ku tirisa…',
        failedLoad: 'A nga swiki terminal backend dzi',
        ready: 'Ko lokota',
        needsSetup: 'E funwa ku gohla',
        unavailable: 'Ha si tebwi',
        inUse: 'Kusa shumiswa',
        selectedTitle: 'Backend yo endlelelwe',
        needsSetupHint: 'U nga kheta backend leyi namuntlha—swikimi swi ta tala ngafana gohla go hola.',
        selectedMessage: backend =>
          `Ndaela dza theminaḽa zwino dzi shuma nga ${backend}. Zwi shuma kha dzisesheni ntswa.`,
        failedSelect: backend => `Zwo kundelwa u nanga ${backend}`
      },
      loadingConfig: 'Hu khou laiswa nzudzanyo',
      savedTitle: 'Zwidodombedzwa zwa u dzhena zwo vhulungwa',
      savedMessage: key => `${key} zwo khwinifhadzwa.`,
      removedTitle: 'Zwidodombedzwa zwa u dzhena zwo bviswa',
      removedMessage: key => `${key} yo bviswa.`,
      failedSave: key => `Zwo kundelwa u vhulunga ${key}`,
      failedRemove: key => `Zwo kundelwa u bvisa ${key}`,
      failedReveal: key => `Zwo kundelwa u sumbedza ${key}`,
      removeConfirm: key => `U bvisa ${key} kha .env?`,
      set: 'Zwo vhewa',
      notSet: 'A zwo ngo vhewa',
      selectedTitle: 'Muṋetshedzi o nangwa',
      selectedMessage: provider => `${provider} i khou shuma zwino.`,
      failedSelect: provider => `Zwo kundelwa u nanga ${provider}`,
      failedLoad: 'Nzudzanyo ya tshishumiswa yo kundelwa u dzheniswa',
      openamerAuthNeededMessage: provider =>
        `${provider} yo vhulungwa, fhedzi a i nga shumi u swika ni tshi dzhena kha Khoro ya OpenAmer.`,
      postSetupHint: step =>
        `Sisiteme iyi ya murahu i ṱoḓa u dzheniswa luthihi (${step}). I shuma kha uyu mutshini — zwi nga dzhia minetse i si gathi.`,
      postSetupCompleteMessage: step => `${step} yo dzheniswa.`,
      postSetupErrorMessage: step => `Ṱolani rekhodo ya ${step}.`,
      postSetupFailed: step => `U dzudzanya ${step} zwo kundelwa`,
      webSearchActive: backend => `Ṱoḓani: ${backend}`,
      webExtractActive: backend => `Bvisani: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} zwino i langa ${capability} ya webe.`,
      failedSelectCapability: provider => `U vhea ${provider} zwo kundelwa`,
      modelCount: count => `${count} modele${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} i shuma kha dzisesheni ntswa.`,
      failedSelectModel: model => `U nanga ${model} zwo kundelwa`
    },
    closeSettings: 'Vala zwiitea',
    exportConfig: 'Khumisela config',
    importConfig: 'Ngenisa config',
    resetToDefaults: 'Vhuyisela kha zwo thomeaho',
    resetConfirm: 'Vhuyisela zwiitea zwoṱhe kha defaults dza OpenAmer?',
    exportFailed: 'U khumisela ho kundwa',
    resetFailed: 'U vhuyisela ho kundwa',
    nav: {
      providers: 'Vhapei',
      providerAccounts: 'Akhawunti',
      providerApiKeys: 'Khi dza API',
      providerCustomEndpoints: 'Endpoints dzawe',
      gateway: 'Gedewei',
      apiKeys: 'Zwiṱirisi na Khi',
      keybinds: 'Zwifhaedzo zwa kibodo',
      keysTools: 'Zwiṱirisi',
      keysSettings: 'Zwiitea',
      archivedChats: 'Mivhigo yo vhulungwaho',
      about: 'Nga ha',
      billing: 'Mbalelwa',
      notifications: 'Ndivhadzo',
      plugins: 'Dziplugini',
      mcp: 'MCP',
      groups: {
        chat: 'U amba na phindulo',
        connect: 'U swikelela na dzikhii',
        behavior: 'Maitwa',
        surface: 'Tshivhumbeo',
        system: 'Sisteme'
      },
      appearanceViews: {
        display: 'Tshisumbedzwa',
        language: 'Luambo',
        pet: 'Mufarisani',
        theme: 'Themo'
      },
      modelViews: {
        main: 'Model ya khulwane',
        fallback: 'Model dza u vhuyelela',
        auxiliary: 'Model dza u thusa',
        subagents: 'Maagent matuku',
        moa: 'Muvhango wa Maagent'
      }
    },
    keys: {
      loading: 'U paka kii dza API na vhuṱanzi...',
      failedLoad: 'Kii dza API dzo kundelwa u pakiwa',
      empty: 'A hu na tsho vheiwaho kha khethekanyo iyi.'
    },
    mcp: {
      loading: 'U paka maseva a MCP...',
      failedLoad: 'Khonifigi ya MCP yo kundelwa u pakiwa',
      nameRequiredTitle: 'Dzina li a ṱoḓea',
      nameRequiredMessage: 'Ṋetshedza sevha iyi ya MCP kii ya khonifigi.',
      objectRequired: 'Khonifigi ya sevha i fanela u vha tshithu tsha JSON',
      invalidJson: 'JSON ya MCP a yo ngo luga',
      saveFailed: 'U vhulunga ho kundelwa',
      removeFailed: 'U bvisa ho kundelwa',
      gatewayUnavailableTitle: 'Gateway a i wanali',
      gatewayUnavailableMessage: 'Kết nối lại cổng trước khi tải lại MCP.',
      reloadedTitle: 'Công cụ MCP đã được tải lại',
      reloadedMessage: 'Mô hình công cụ mới áp dụng cho các vòng mới.',
      reloadFailed: 'Tải lại MCP không thành công',
      savedTitle: 'Máy chủ MCP đã được lưu',
      savedMessage: name => `${name} i shuma musi MCP yo no dovha ya laiswa.`,
      newServer: 'Máy chủ mới',
      reload: 'Tải lại MCP',
      reloading: 'Đang tải lại...',
      emptyTitle: 'Không có máy chủ MCP',
      emptyDesc: 'Thêm một máy chủ stdio hoặc HTTP để hiển thị công cụ MCP.',
      disabled: 'yo dzimiwa',
      editServer: 'Shandukisa seva',
      name: 'Dzina',
      serverJson: 'JSON ya seva',
      remove: 'Bvisa',
      saveServer: 'Vhulunga seva',
      test: 'Linga vhuṱumani',
      testing: 'Hu khou lingwa...',
      testOk: count => `Yo ṱumanywa — zwishumiswa ${count}${count === 1 ? '' : 's'} zwi hone`,
      testFailed: 'U ṱumanya zwo kundelwa',
      enableServer: name => `Tendela ${name}`,
      disableServer: name => `Dzivhela ${name}`,
      serverEnabled: name => `${name} yo tendelwa — zwi shuma kha zwifhinga zwiswa zwa tshumiso.`,
      serverDisabled: name => `${name} yo dzimiwa — zwi shuma kha zwifhinga zwiswa zwa u shumisa.`,
      toggleFailed: name => `Zwo kundelwa u shandula ${name}`,
      tabServers: 'Dziseva',
      tabCatalog: 'Khathalogo',
      catalogLoading: 'I khou dzhenisa khathalogo ya MCP...',
      catalogLoadFailed: 'Khathalogo ya MCP yo kundelwa u dzheniswa',
      catalogEmpty: 'A hu na zwiteṅwa zwa khathalogo.',
      catalogInstalled: 'Yo dzheniswa',
      catalogEnabled: 'Yo tendelwa',
      catalogNeedsInstall: 'I ṱoḓa u fhaṱiwa',
      catalogInstall: 'Dzhenisa',
      catalogInstalling: 'I khou dzhenisa...',
      catalogInstallStarted: name => `Hu khou dzheniswa ${name}... zwi ḓo shuma kha masesheni maswa musi zwo fhela.`,
      catalogInstallFailed: name => `Zwo kundelwa u dzhenisa ${name}`,
      catalogEnvPrompt: name => `${name} i ṱoḓa zwidodombedzwa zwa u dzhena`,
      catalogEnvRequired: 'Ḓadzani zwidodombedzwa zwi ṱoḓeaho ni sa athu dzhenisa.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} yo vulwa`,
      statusConnecting: 'Hu khou ṱumanywa…',
      statusNeedsAuth: 'Hu ṱoḓea u khwaṱhisedza vhuṋe',
      statusError: 'Vhukhakhi',
      statusOff: 'Zwo dzimiwa',
      allServers: 'Seva dzoṱhe',
      authenticatedTitle: 'Vhuṋe ho khwaṱhisedzwa',
      authenticatedMessage: (server, count) => `${server}: zwishumiswa zwa ${count}`,
      waitingForBrowser: 'Ho lindelwa tshiswaswari…',
      authenticate: 'Khwaṱhisedzani vhuṋe',
      unsavedConnect: 'A zwo ngo vhulungwa — vhulungani mcp.json uri ni ṱumane.',
      enableTool: tool => `Tendelani ${tool}`,
      disableTool: tool => `Thivhelani ${tool}`,
      noOutput: 'A hu na mvelelo zwino.'
    },
    modeOptions: {
      light: {
        label: 'Tshedza',
        description: 'Zwipiḓa zwa desikithopo zwi penyaho'
      },
      dark: {
        label: 'Swiswi',
        description: 'Fhethu ha u shumela hu sa penyisesi'
      },
      system: {
        label: 'Sisiṱeme',
        description: 'Tevhelani mbonalo ya OS'
      }
    },
    appearance: {
      title: 'Mbonalo',
      intro:
        'Hedzi ndi khetho dza mbonalo dza app ya khomphiyutha fhedzi. Moudi i langa u penya; thero i langa mivhala ya u khavhisa na tshitaela tsha fhethu ha nyambedzano.',
      colorMode: 'Moudi wa Mivhala',
      colorModeDesc: 'Nangani moudi wo khwaṱhaho kana ni tendele OpenAmer i tshi tevhela nzudzanyo ya sisiṱeme yaṋu.',
      toolViewTitle: 'U Sumbedza u Vhidzwa ha Zwishumiswa',
      toolViewDesc:
        'Tshibveledzwa tshi dzumba datha yo livhaho ya zwishumiswa; Vhuthekiniki vhu sumbedza zwoṱhe zwo dzheniswaho na zwo bviswaho.',
      uiScaleTitle: 'Tshikalo tsha UI',
      uiScaleDesc: (percent: number) =>
        `I shandula vhuhulwane ha maṅwalwa na zwilangi kha app yoṱhe. Cmd/Ctrl na +, - na 0 na zwone zwi a shuma. Zwa zwino: ${percent}%.`,
      translucencyTitle: 'U vhonetshela ha fasiṱere',
      translucencyDesc: 'Vhonani desikithopo yaṋu nga kha fasiṱere ḽoṱhe. Kha macOS na Windows fhedzi.',
      backdropTitle: 'Siangane ya nyambedzano',
      backdropDesc: 'Tshifanyiso tsha tshivhumbeo tshi sa vhonalesiho murahu ha nyambedzano.',
      embedsTitle: 'Zwo dzheniswaho ngomu',
      embedsDesc:
        'Mbonelo dza u thoma dzo pfumaho dzi hwaliwa u bva kha saithi dza vhaṅwe (YouTube, X, …). Vhudzisani i sumbedza tshifaredzi u swika ni tshi tendela iṅwe na iṅwe; Tshifhinga tshoṱhe i dzi hwala nga yoṱhe; Zwo dzimiwa i sia ḽinki dzo ḓoweleaho.',
      embedsAsk: 'Vhudzisani',
      embedsAlways: 'Tshifhinga tshoṱhe',
      embedsOff: 'Zwo dzimiwa',
      embedsReset: (count: number) => `Vhuyedzedzani ${count} zwo tendelwaho ${count === 1 ? 'service' : 'services'}`,
      product: 'Tshibveledzwa',
      productDesc: 'Mishumo ya zwishumiswa i leluwaho u pfesesa, i re na manweledzo mapfufhi.',
      technical: 'Zwa thekiniki',
      technicalDesc:
        'Katela pharamitha na mvelelo dza zwishumiswa zwi songo shandukiswaho na zwidodombedzwa zwa mutheo.',
      themeTitle: 'Tshitaela',
      themeDesc: 'Phalete dza mivhala dza desikithopo fhedzi. Maitele o nangiwaho a shumiswa nṱha hadzo.',
      themeProfileNote: profile =>
        `Yo vhulungelwa phurofaili ya ${profile} — phurofaili iṅwe na iṅwe i na tshitaela tshayo.`,
      installTitle: 'Dzhenisani u bva kha VS Code',
      installDesc:
        'Nambatedzani ID ya nyengedzedzo ya Marketplace (sa dracula-theme.theme-dracula) u shandukisa tshitaela tshayo tsha mivhala uri tshi vhe phalete ya desikithopo.',
      installPlaceholder: 'muandadzi.nyengedzedzo',
      installButton: 'Dzhenisani',
      installing: 'I khou dzheniswa…',
      installError: 'A zwo ngo konadzea u dzhenisa tshenetsho tshitaela.',
      installed: name => `“${name}” yo dzheniswa.`,
      removeTheme: 'Susani thero',
      importedBadge: 'Zwo dzheniswa',
      pet: {
        title: 'Tshifuwo',
        intro:
          'Nangani tshifuwo tsha petdex tshine tsha tshimbila, tsha papamala nṱha ha app na u fhindula kha zwine OpenAmer ya khou ita — tshi gidima musi zwishumiswa zwi tshi khou shuma, tshi pembela musi zwo bvelela, tshi ṱungufhala musi hu na vhukhakhi.',
        restartHint:
          'Zwifuwo zwi ṱoḓa uri app i thomiwe hafhu — app i khou shumaho yo thoma musi tshumelo iyi i sa athu engedzwa. Valani ni dovhe ni vule OpenAmer, ni kone u vhuya hafha.',
        on: 'Zwo vulwa',
        off: 'Zwo valwa',
        scaleTitle: 'Muelo',
        scaleDesc: 'Shandukisani muelo wa tshifuwo tshi papamalaho. Zwi shuma hoṱhe nga u ṱavhanya.',
        roamTitle: 'U mona',
        roamDesc: 'Tendelani tshifuwo tshi tshi mona na fasiṱere nga tshoṱhe musi hu si na zwine tsha khou ita.',
        chooseTitle: 'Nangani tshifuwo',
        chooseDesc: 'U nanga tshithihi zwi a tshi dzhenisa (arali zwi tshi ṱoḓea) zwa ita uri tshi shume.',
        searchPlaceholder: 'Ṱoḓani zwifuwo…',
        unreachable:
          'A zwo ngo konadzea u swikelela galari ya zwifuwo. Ṱolani vhukwamani haṋu ni vule siaṱari iḽi hafhu.',
        noMatch: query => `A hu na zwifuwo zwine zwa elana na "${query}".`,
        installedTag: 'zwo dzheniswaho',
        generatedTag: 'Zwo sikwaho',
        countCapped: (cap, total) => `Hu khou sumbedzwa ${cap} kha ${total} — thaiphani uri ni fhungudze mvelelo.`,
        count: n => `${n} tshifuwo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Bvisani ${name}`,
        delete: name => `Thuthani ${name}`,
        deleteTitle: name => `Thuthani ${name}?`,
        deleteBody: 'Hezwi zwi thutha tshifuwo lwa tshoṱhe — a tshi nga dzheniswi hafhu.',
        deleteConfirm: 'Thuthani',
        rename: name => `Shandulani dzina ${name}`,
        renameTitle: 'Shandulani dzina ḽa tshipuka',
        renamePlaceholder: 'Ṋeani tshipuka tshaṋu dzina',
        renameSave: 'Vhulunga',
        exportPet: name => `Rumela nnḓa ${name}`,
        adoptFailed: slug => `A zwo ngo konadzea u ṱanganedza ${slug}`,
        uninstallFailed: slug => `A zwo ngo konadzea u bvisa ${slug}`,
        renameFailed: slug => `A zwo ngo konadzea u shandula dzina ḽa ${slug}`,
        exportFailed: slug => `A zwo ngo konadzea u rumela nnḓa ${slug}`,
        noneAvailable: 'A hu na zwifuwo zwa u vusa zwino.',
        turnOnFailed: 'Ho kundelwa u vusa tshifuwo.',
        turnOffFailed: 'Ho kundelwa u dzima tshifuwo.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon green ho black — terminal ya matrix',
        ember: 'Crimson warm na bronze — m vibe ya forge',
        midnight: 'Blue-violet ya ntle na maqha a maitshe',
        mono: 'Grayscale o hlogo — ndi ntsongo na e focus',
        openamer: 'Ma neutral a glass na maqha a blue ya OpenAmer',
        'openamer-2026': 'Grei dzine, mishumo ya vhuu, composer ya pill — phanda ya 2026',
        slate: 'Blue ya slate — theme ya vhutsila ha developer',
        'openamer-2027': 'Litera ya vhathu, obsidian dark, u siginali ya u buli — yi 2027 standardi'
      },
      themeSearchPlaceholder: 'Tshimbila theme dzhau kana Marketplace ya VS Code…',
      themeMarketplaceTag: 'Hu bva kha Marketplace ya VS Code'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ya Desikithopo',
      version: value => `Vesheni ${value}`,
      versionUnavailable: 'Vesheni a i wanali',
      updates: 'Khwinifhadzo',
      checkNow: 'Ṱolani zwino',
      checking: 'Hu khou ṱolwa…',
      seeWhatsNew: 'Vhonani zwi re zwiswa',
      updateNow: 'Khwinifhadzani zwino',
      releaseNotes: 'Notsi dza u bviswa',
      onLatest: 'Ni kha nzudzanyo ya zwinozwino.',
      installing: 'Khwiniso i khou dzheniswa zwino.',
      cantUpdate: 'Iyi nzudzanyo a i koni u ḓikhwinisa i ngomu ha mbekanyamushumo.',
      cantReach: 'A ro ngo kona u swikelela seva ya khwiniso.',
      tapCheck: 'Kandani "Ṱolani zwino" u ṱola khwiniso.',
      updateReady: count =>
        `Khwiniso ntswa yo lugela u dzheniswa (${count} tshanduko${count === 1 ? '' : 's'} dzo katelwa).`,
      lastChecked: age => `Yo ṱolwa lwa u fhedzisela ${age}`,
      justNowSuffix: ' · zwino zwino',
      automaticUpdates: 'Khwinifhadzo dza nga dzoṱhe',
      automaticUpdatesDesc:
        'OpenAmer i ṱola khwinifhadzo nga yoṱhe i tshi khou shuma murahu, ya ni ḓivhadza musi khwinifhadzo yo no luga.',
      branchCommit: (branch, commit) => `Davhi ${branch} · U vhulunga ${commit}`,
      never: 'na luthihi',
      justNow: 'vừa rồi',
      minAgo: count => `minetse ya ${count} yo fhiraho`,
      hoursAgo: count => `awara dza ${count} dzo fhiraho`,
      daysAgo: count => `maḓuvha a ${count} o fhiraho`
    },
    config: {
      none: 'Không có',
      noneParen: '(không có)',
      builtinOnly: 'Chỉ có sẵn nội bộ',
      notSet: 'Chưa thiết lập',
      commaSeparated: 'giá trị phân cách bằng dấu phẩy',
      loading: 'Đang tải cấu hình OpenAmer...',
      emptyTitle: 'Không có gì để cấu hình',
      emptyDesc: 'Phần này không có cài đặt có thể điều chỉnh.',
      failedLoad: 'Không tải được cài đặt',
      autosaveFailed: 'Tự động lưu không thành công',
      imported: 'Cấu hình đã được nhập',
      invalidJson: 'JSON cấu hình không hợp lệ',
      keepAwakeTitle: 'Giữ máy tính tỉnh',
      keepAwakeDesc: 'Ngăn máy tính ngủ để các chạy dài hoặc qua đêm tiếp tục. Màn hình vẫn có thể tắt sáng.'
    },
    credentials: {
      pasteKey: 'Dán khóa',
      pasteLabelKey: label => `Dán khóa ${label}`,
      optional: 'Tùy chọn',
      enterValueFirst: 'Nhập một giá trị trước.',
      couldNotSave: 'Không thể lưu thông tin đăng nhập.',
      remove: 'Xóa',
      getKey: 'Lấy một khóa',
      saving: 'Đang lưu'
    },
    envActions: {
      actionsFor: label => `Hành động cho ${label}`,
      credentialActions: 'Hành động thông tin đăng nhập',
      manageInKeys: 'Quản lý trong API Keys',
      docs: 'Tài liệu',
      hideValue: 'Ẩn giá trị',
      revealValue: 'Hiển thị giá trị',
      replace: 'Thay thế',
      set: 'Vheani',
      clear: 'Xóa'
    },
    model: {
      loading: 'Hu khou longelwa nzudzanyo ya modele...',
      appliesDesc:
        'Zwi shuma kha sesheni ntswa. Shumisani tshinangi tsha modele kha tshishumiswa tsha u ṅwala u shandula modele kha nyambedzano i re kushumoni.',
      provider: 'Muṋetshedzi',
      model: 'Modele',
      applying: 'Hu khou shumiswa...',
      defaultsLabel: 'Nzudzanyo dza u thoma',
      reasoning: 'U humbula',
      reasoningOff: 'Yo dzimiwa',
      defaultsFailed: 'Zwo kundikana u vhulunga nzudzanyo dza u thoma dza modele',
      auxiliaryTitle: 'Modele dza thuso',
      resetAllToMain: 'Vhuyedzedzani zwoṱhe kha ya ndeme',
      auxiliaryDesc:
        'Mishumo ya thuso i shumisa modele ya ndeme nga nzudzanyo dza u thoma. Nangani modele yo khetheaho ya mushumo muṅwe na muṅwe u shandula hezwi.',
      setToMain: 'Vheani kha ya ndeme',
      change: 'Shandulani',
      autoUseMain: 'nga yoṱhe · shumisani modele ya ndeme',
      providerDefault: '(nzudzanyo ya u thoma ya muṋetshedzi)',
      fallbackAdd: 'Engedzani ya u dzhiela vhudzulo',
      fallbackEmpty:
        'A hu na modele dza u dzhiela vhudzulo — hu shumiswa modele ya u thoma nga nnḓa ha musi yo kundelwa.',
      notInCatalog:
        'a i ho kha mutevhe wa mimodele wa uyu muṋetshedzi — khumbelo dzi nga shumisa modele ya u ima tshikhalani.',
      tasks: {
        vision: {
          label: 'U vhona',
          hint: 'U sengulusa tshifanyiso'
        },
        web_extract: {
          label: 'U bvisa mafhungo kha webe',
          hint: 'U pfufhifhadza siaṱari'
        },
        compression: {
          label: 'U tsikeledza',
          hint: 'U pfufhifhadza mafhungo a nyimele'
        },
        skills_hub: {
          label: 'Tshisima tsha vhukoni',
          hint: 'U ṱoḓa vhukoni'
        },
        approval: {
          label: 'U tendela',
          hint: 'U tendela nga u ḓiita nga vhuṱali'
        },
        mcp: {
          label: 'MCP',
          hint: 'U livhisa zwishumiswa zwa MCP'
        },
        title_generation: {
          label: 'U bveledza ṱhoho',
          hint: 'Ṱhoho dza madzulo'
        },
        curator: {
          label: 'Mudzudzanyi',
          hint: 'U sedzulusa kushumisele kwa vhukoni'
        }
      },
      moaDesc:
        'Khangela preset dzine dza vha mivhali fhasi ha Mixture of Agents. Aggregator ndi uyo model u shumaho - u vha vhukati ha tshiphiri tshoṱhe nahone mutengo u bva kha uyu provider.',
      staleAux: (count, names, provider) =>
        `${count} mushumo wa u thusa${count === 1 ? '' : 's'} (${names}) u bva kha ${provider}, hu si model yau khulu.`,
      otherProviders: 'provider vhanwe',
      setDefault: 'Seta u vha default',
      addPreset: 'Atadza preset',
      addReference: 'Atadza model ya reference',
      aggregator: 'Mutanganyi'
    },
    providers: {
      connectAccount: 'Ṱumanyani akhaunthu',
      haveApiKey: 'Ni na khii ya API nṱhani hazwo?',
      intro:
        'Dzhenani nga vhuṅwalisi — a hu na khii ya API ine na tea u i kopa. OpenAmer i ni dzhenisa nga tshisevhi, henefha kha apḽikheishini.',
      connected: 'Yo ṱumanywa',
      collapse: 'Ṱukufhadzani',
      connectAnother: 'Ṱumanyani muṅwe muṋetshedzi',
      otherProviders: 'Vhaṅwe vhaṋetshedzi',
      disconnect: 'Ṱumulula',
      disconnectInTerminal: 'Ṱumulula (zwi shumisa ndaela ya u bvisa kha theminali)',
      removeConfirm: provider => `Bvisa ${provider}?`,
      removeExternalGeneric: provider => `${provider} i langulwa nga CLI yayo — i bviseni henefho.`,
      removeKeyManaged: provider => `${provider} yo dzudzanywa nga khii ya API. I bviseni kha Khii dza API.`,
      removeTerminalConfirm: (provider, command) =>
        `Ṱumulula ${provider}? Izwi zwi shumisa "${command}" kha theminali u bvisa zwidodombedzwa zwa u dzhena.`,
      removeTerminalRunning: provider => `Hu khou shumiswa ndaela ya u ṱumulula ${provider} kha theminali…`,
      removedTitle: 'Akhaunthu yo bviswa',
      removedMessage: provider => `${provider} yo bviswa.`,
      failedRemove: provider => `A zwo ngo konadzea u bvisa ${provider}`,
      noProviderKeys: 'A hu na khii dza API dza vhaṋetshedzi.',
      searchKeys: 'Ṱodani vhaṋetshedzi…',
      noKeysMatch: 'A hu na vhaṋetshedzi vhane vha fana na zwe na ṱoḓa.',
      localEndpoint: {
        title: 'Magumo a vhukwamani a henefha / o dzudzanywaho',
        description:
          'Livhisani OpenAmer kha magumo maṅwe na maṅwe a vhukwamani ane a shumisana na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, na zwiṅwe).'
      },
      loading: 'Hu khou dzheniswa vhaṋetshedzi...'
    },
    sessions: {
      loading: 'Hu khou dzheniswa nyambedzano dzo vhulungwaho…',
      archivedTitle: 'Nyambedzano dzo vhulungwaho',
      archivedIntro:
        'Nyambedzano dzo vhulungwaho dzi a dzumbiwa kha bara ya thungo, fhedzi dzi vhulunga milaedza yadzo yoṱhe. Puṱedzani Ctrl/⌘ ni tshi khilikha nyambedzano kha bara ya thungo uri ni i vhulunge.',
      emptyArchivedTitle: 'A hu na zwo vhulungwaho',
      emptyArchivedDesc: 'Vhulungani nyambedzano uri ni i dzumbe hafha.',
      unarchive: 'Bvisani kha zwo vhulungwaho',
      deletePermanently: 'Thuthani lwa tshoṱhe',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Zwo vhuyedzedzwa',
      deleteConfirm: title => `Thutha "${title}" lwa tshoṱhe? Hezwi zwi nga si humiselwe murahu.`,
      autoArchiveTitle: 'Vhulunga nyambedzano dzi sa shumiswi nga othomathiki',
      autoArchiveDesc:
        'Vhulunga nga othomathiki nyambedzano dze na fhedza tshifhinga ni sa dzi shumisi. Nyambedzano dzo ṱumiwaho a dzi vhulungwi, nahone a hu thuthiwi tshithu — nyambedzano dzo vhulungwaho dzi sokou pfuluselwa fhano.',
      autoArchiveDaysLabel: 'Vhulunga nga murahu ha',
      autoArchiveDaysUnit: 'maḓuvha a u sa shumiswa',
      autoArchiveFailed: 'U khwinisa u vhulunga nga othomathiki zwo kundelwa',
      defaultDirTitle: 'Foḽuda ya thandela ya u thoma',
      defaultDirDesc:
        'Zwifhinga zwiswa zwa mushumo zwi thoma kha iyi foḽuda nga nnḓa ha musi ni tshi khetha iṅwe. Ni songo i vhea arali ni tshi ṱoḓa u shumisa foḽuda yaṋu ya hayani.',
      defaultDirUpdated:
        'Foḽuda ya thandela ya u thoma yo khwiniswa — thomani nyambedzano ntswa (Ctrl/⌘+N) uri tshanduko i thome u shuma',
      defaultsTo: label => `I shumisa ${label} arali ni sa khethi tshiṅwe.`,
      change: 'Shandula',
      choose: 'Nangani',
      clear: 'Thuthani',
      notSet: 'A zwo dzudzanywa',
      failedLoad: 'A zwo konadzea u laisa zwifhinga zwa mushumo zwo vhulungwaho',
      unarchiveFailed: 'U bvisa kha zwo vhulungwaho zwo kundelwa',
      deleteFailed: 'U thutha zwo kundelwa',
      updateDirFailed: 'A zwo konadzea u khwinifhadza foludara yo dzudzanywaho',
      clearDirFailed: 'A zwo konadzea u thutha foludara yo dzudzanywaho'
    },
    customEndpoints: {
      title: 'Maendpoint a muthu',
      delete: 'Thutha endpoint',
      emptyTitle: 'A hu na maendpoint a muthu',
      emptyDesc: 'Engedza endpoint i shumanelanaho na OpenAI fhasi.',
      providerId: 'ID ya Mufhulisi',
      endpointUrl: 'URL ya endpoint',
      defaultModel: 'Model ya u thoma',
      apiKey: 'Khii ya API',
      useForNewChats: 'Shandisa kha u amba kuswa',
      discover: 'Tambula modula',
      newEndpoint: 'Muxaga ointsha'
    },
    computerUse: {
      checking: 'Tshimbila ha Computer Use…',
      installHint: 'Installa i-cua-driver backend hansi ha swilo leswaku tlanga.',
      screenRecording: 'Kotambula kwa skrini',
      driverHealth: 'Mutsamo wa driver',
      ready: 'Computer Use o swakama. Kombela i-agent hore a tambe i-app a tshike haho.'
    },
    uninstall: {
      dangerZone: 'Ndawo ya tshaka',
      confirm: 'Tia i-uninstall',
      action: 'Kwedisa OpenAmer',
      guiTitle: 'Kwedisa i-Chat GUI kanye',
      guiDesc: 'Kwedisa i-app ya desktop hii. I-agent ya OpenAmer, i-config yenu, na dithemba di swakama.',
      guiConsequence: 'i-Chat GUI ya desktop (i-app hii na data yayo)',
      liteTitle: 'Kwedisa i-GUI + i-agent, hamba data yangu',
      liteDesc:
        'Kwedisa i-app na i-agent ya OpenAmer, kambe hamba i-config, dithemba, na diphaseko ho ya reinstall ya tshimo.',
      liteConsequence: 'i-Chat GUI na i-agent ya OpenAmer (i-config, dithemba, na diphaseko di a hamba)',
      fullTitle: 'Kwedisa hinkwaho',
      fullDesc:
        'Kwedisa i-app, i-agent, na data yotshi ya mutirhi - i-config, dithemba, misebenzi ya nako, diphaseko, na dinyiko.',
      fullConsequence:
        'HINKWAHO - i-Chat GUI, i-agent ya OpenAmer, na i-config yenu hinkwayo, dithemba, diphaseko, na dinyiko'
    },
    billingUi: {
      threshold: 'Mugangula',
      thresholdAria: 'Mugangula wa auto-refill',
      reloadTo: 'Kreload ha',
      reloadToAria: 'Nduku ya reload ya auto-refill',
      turnOffQuestion: 'Koffa auto-refill?',
      turnOff: 'Koffa',
      disable: 'Kansela',
      openVerification: 'Vula ipeji ya kuverifika',
      dismiss: 'Bali',
      waiting: 'Kulindela khethi ya kuverifika…',
      verifyToContinue: 'Verifika u tswele',
      openPortal: 'Vula iportali',
      currentPlan: 'Plani ya nown',
      scheduled: 'I rulwa',
      downgrade: 'Kana thusa',
      backToBilling: 'Buya kufinansi',
      plans: 'Milao',
      noPlans: "A si na milao yo nga swudzudzwa kufambana nokun'wana.",
      tryAgain: 'Kamba ha ka'
    },
    memoryProvider: {
      loadFailed: error => `Zwivhulungi zwa mupfuri wa memori zwo kundelwa u longiwa: ${error}`,
      retry: 'Kamba ha ka',
      loading: 'K laodisa seta yondzila ya memory provider...',
      settingsTitle: label => `Setingi dza ${label}`,
      pillSet: label => `${label} yo vhekanywa`,
      pillUnset: label => `${label} a yo vhekanywa`,
      fullConfig: 'Config uri hinkwaro…'
    }
  },
  sidebar: {
    groupAriaUngrouped: 'Songulusa vhiki hiwa',
    showProjects: 'Nyela miro',
    showSessions: 'Nyela vhiki',
    groupTitleGrouped: 'Hundulukisa vhiki',
    groupTitleUngrouped: 'Songulusa hiwa',
    allPinned: 'Hinkwino hii yo bohungwa. Unpin a chat to show it in recents.',
    shiftClickHint: 'Shift-click a chat uye u bohungwe',
    noWorkspace: 'A ku na hiwa',
    noProject: 'A ku na muro',
    projectEmpty: 'A ku na vhiki nga ha ri',
    noSessions: 'A ku na vhiki nga ha ri',
    projects: {
      sectionLabel: 'Miro',
      newButton: 'Muro nthati',
      createTitle: 'Muro nthati',
      createDesc: 'Nanga ntlo ya hiwa uye u fambe dokotera nga ri kana ha ri.',
      renameTitle: 'Hindlela zita ya muro',
      addFolderTitle: 'Fambela dokotera',
      namePlaceholder: 'sa wu bona Skunkworks',
      foldersLabel: 'Dokotera',
      ideaLabel: "Lupfun'wa",
      ideaPlaceholder: 'Muro uyi u vhulaka mulatu wa yona? (a ku savesha kwa `IDEA.md`)',
      ideaGenerate: "Tavha lupfun'wa",
      ideaGenerating: 'Yo tavha…',
      ideaShuffle: 'Hundulukisa tshemulete',
      noFolders: 'A ku na dokotera e fambiwaho.',
      addFolder: 'Fambela dokotera',
      primaryBadge: 'tshumba yo sungula',
      removeFolder: 'A thusa',
      create: 'Tenda',
      menu: 'Maitso ya muro',
      menuRename: 'Hindlela zita',
      menuAppearance: 'Ndivho',
      noColor: 'A ku na tshembu',
      menuAddFolder: 'Fambela dokotera',
      menuSetActive: 'Bula e shumiswini',
      menuDelete: 'Sika',
      reveal: 'Nombulela dokotereng',
      copyPath: 'Kopanya tsela',
      removeFromSidebar: 'Tika e sidebarini',
      createFailed: 'A ho kgone ku tenda muro',
      staleBackend:
        'Yelesela backend ya OpenAmer u bveledza phurojeke — backend yavho i khulwane kha app ya desikithopu ino (Maele → Vhupfumedzi → Backend).',
      deleteConfirm:
        'Zwi do sula phurojeke yo vhulungwaho kha OpenAmer. Fayela, repo dza git, na worktrees dzo sala dzo si vhikiwi.',
      startWork: 'Worktree ṋwe',
      newWorktreeTitle: 'Worktree ṋwe',
      newWorktreeDesc: 'Ndi dzina muravha wa worktree ino.',
      branchPlaceholder: 'zwa matsh. nṋe-fichara',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Lola miravha…',
      baseBranchNone: 'A hu na miravha yo fhatuwaho',
      startWorkFailed: 'A si kone u bveledza worktree',
      convertBranch: 'Tshandukisa muravha…',
      convertBranchTitle: 'Tshandukisa muravha',
      convertBranchDesc: 'Vhulisa miravha yo khethiwaho, kana u bveledze worktree ya muravha o sa shumiswaho.',
      convertBranchPlaceholder: 'Lola miravha…',
      convertBranchInstead: 'Tshandukisa muravha o no vhona',
      branchOpenExisting: 'vhulisa',
      branchSwitchHome: 'dovha hayani',
      branchCreateWorktree: 'worktree ṋwe',
      branchesLoading: 'U vhuvha miravha…',
      noBranches: 'A hu na miravha yo fhatuwaho',
      removeWorktree: 'Sula worktree',
      removeWorktreeFailed: 'A si kone u sula worktree (tshindulo dzo sa komitiwaho?)',
      removeWorktreeConfirm:
        'Sula kha git (fhera derekithori ya worktree; muravha u sala), kana fhungudza lane kha sidebar u sa fhedzi worktree kha disk.',
      removeWorktreeDirty:
        'Worktree ino na tshindulo dzo sa komitiwaho. Sula nga tshigwada (sula tshindulo dzoṱhe), kana fhungudza lane u sa fhedzi kha disk.',
      forceRemove: 'Sula nga tshigwada',
      enter: label => `Vhulisa ${label}`,
      reorder: label => `Dovha tshitandululo tsha ${label}`,
      toggle: label => `Dovha ${label} seshini`,
      back: 'Phurojeke dzoṱhe'
    },
    nav: {
      'new-session': 'Seshini ṋwe',
      skills: 'Mafhungo',
      messaging: 'U romela mitheto',
      artifacts: 'Zwibveledzwa'
    },
    searchAria: 'Lola seshini',
    searchPlaceholder: 'Lola seshini…',
    clearSearch: 'Sula u lola',
    noMatch: query => `A hu na seshini dzo linganaho na “${query}”.`,
    results: 'Mvelelo',
    pinned: 'Zwo simiwa',
    sessions: 'Dzeshini',
    cronJobs: 'Mishumo ya Cron',
    groupAriaGrouped: 'Vhonisa seshini nga tshikwama tshinwe',
    newSessionIn: label => `Seshini ṋwe kha ${label}`,
    showMoreIn: (count, label) => `Vhonisa ${count} zwo ḓaho kha ${label}`,
    loading: 'U vhuvha…',
    loadMore: 'Loada zwinzhi',
    loadCount: step => `Loada ${step} zwinzhi`,
    row: {
      pin: 'Pina',
      unpin: 'Bvisa pini',
      copyId: 'Kopisha ID',
      export: 'Bvisa',
      branchFrom: 'Davhi',
      rename: 'Shandula dzina',
      archive: 'Vhulunga',
      newWindow: 'Windo ntsha',
      hideTabBar: 'Fhisa bara ya thebe',
      openInNewTab: 'Vula kha thebe ntsha',
      openInSplit: 'Vula nga khaḓano',
      copyIdFailed: 'Ho kundwa u kopa ID ya seshini',
      actionsFor: title => `Mishumo ya ${title}`,
      sessionActions: 'Mishumo ya seshini',
      sessionRunning: 'Seshini i khou shuma',
      needsInput: 'Zwi ṱoḓa mafhungo aṋu',
      waitingForAnswer: 'Zwi lindela phindulo yavho',
      finishedUnread: 'Zwo fhela — zwo sa vhalwa',
      backgroundRunning: 'Mushumo wa murahu u khou shuma',
      handoffOrigin: platform => `Zwo ṋetshedzwa u bva kha ${platform}`,
      ownedByProfile: profile => `Phurofaḽi: ${profile}`,
      renamed: 'Dzina ḽo shandukiswa',
      renameFailed: 'Ho kundelwa u shandukisa dzina',
      renameTitle: 'Shandukisa dzina la seshini',
      renameDesc: 'Ṋea nyambedzano iyi dzina ḽi humbulelwaho. Tshiya tshi si na tshithu u sula.',
      untitledPlaceholder: 'Seshini isina dzina',
      untitledChat: id => `Nyambedzano ${id}`,
      ageNow: 'zwino',
      ageDay: 'Duvha',
      ageHour: 'a',
      ageMin: 'Nwedzi'
    },
    dateDivider: {
      today: 'Mathomoni a namusi',
      yesterday: 'Mulovha',
      thisWeek: 'Mathomoni a vhege ino',
      lastWeek: 'Vhege yo fhelaho',
      thisMonth: 'Mathomoni a ṅwedzi uno'
    }
  },
  desktop: {
    yoloToggleFailed: 'Ha go swika YOLO',
    unknownProfile: 'Profaele e sa tshwani',
    setProfileFailed: 'Ho loko fa ho swika profaele',
    sttDisabled: 'Ho polokotsoa mozwalwa ho bua ho lokwa.',
    stopFailed: 'Ho loko fa ho emisa',
    regenerateFailed: 'Ho loko fa heta hore',
    editFailed: 'Ho loko fa ho phetoho',
    resumeFailed: 'Ho loko fa ho tsoha',
    resumeStrandedTitle: 'Ha go swika load seshini ena',
    resumeStrandedBody:
      'Khconnectishoni ya seshini ena e lokofile mme maqepho a khahlelwe a lahleheloa. Etsahisise fa gateway e sebetsa, e bile o le pheta.',
    resumeRetry: 'Pheta',
    nothingToBranch: 'Ha ho na seo ho branching',
    branchNeedsChat: 'Qala kana tsoha mmbiyo wa hau pele u branching.',
    sessionBusy: 'Seshini e kghare',
    branchStopCurrent: 'Emisa ngufo e ntšha pele u branching mmbiyo ena.',
    branchNoText: 'Molaodzisi ena e na le teksti e sa branching.',
    branchFailed: 'Ho loko fa branching',
    deleteFailed: 'Ho loko fa ho phendula',
    archived: 'Ho ruga',
    archiveFailed: 'Ho loko fa ho ruga',
    cwdChangeFailed: 'Ho loko fa ho fetola directory ya weru',
    cwdStagedTitle: 'Directory ya weru e hlomiledzwe',
    cwdStagedMessage: 'Tsoha backend ya desktop bona u tshise editse directory ya weru seshini ena e sebetsang.',
    modelSwitchFailed: 'Ho loko fa ho swika modl',
    sessionExported: 'Seshini e roma',
    sessionExportFailed: 'Ha go roma seshini',
    imageSaved: 'Siza e polokotsoa',
    downloadStarted: 'Ho ka downloads ha qale',
    restartToUseSaveImage: 'Tsoha OpenAmer Desktop u shise u shambe Siza.',
    restartToSaveImages: 'Tsoha OpenAmer Desktop u polokotsoe diza',
    imageDownloadFailed: 'Ho loko fa ho downloads siza',
    openImage: 'Vula siza',
    downloadImage: 'Download siza',
    savingImage: 'Ho polokotsoa siza',
    imagePreviewFailed: 'Ho loko fa mulatu wa siza',
    imageAttach: 'Namela siza',
    imageWriteFailed: 'Ho loko fa go write siza disk.',
    imageAttachFailed: 'Ho loko fa ho namela siza',
    attachImages: 'Namela diza',
    clipboard: 'Boekenbori',
    yoloArmed: 'YOLO yo lugiswa kha tshivhidzo itshi',
    yoloOff: 'YOLO yo dzimwa',
    noClipboardImage: 'A hu na tshifanyiso kha clipboard',
    clipboardPasteFailed: 'U namudzela kha clipboard ho kundelwa',
    dropFiles: 'Wisa faela',
    handoff: {
      pickPlatform: 'Nanga fhethu',
      timedOut: 'Tshifhinga tsho fhela ro lindela gateway. `openamer gateway` i khou shuma?',
      success: platform => `U vhiwaho kha ${platform}. U kona u bveledza ha-ha.`,
      systemNote: platform => `↻ Vhudziswaho kha ${platform} — vhuya hone nḓi nḓila.`,
      failed: error => `U vhudziswa ha vhufhio: ${error}`
    },
    audioReadFailed: 'A si kone u vhala mivumo yo ralisiwaho',
    sessionUnavailable: 'Seshini a i na',
    createSessionFailed: 'A si kone u vumba seshini tsha tshifhinga',
    promptFailed: 'Mudzudzanyo wa vhifhaile',
    providerCredentialRequired: 'Dzudzisa tshivhalo tsha munei vhukuma u ruma u ambulela ha wone.',
    emptySlashCommand: 'khamandi ya slashi ya tshifhinga',
    desktopCommands: 'Khamandi dza Desikhithopo',
    skillCommandsAvailable: count => `${count} Zwiṱa zwa u ṱhoma.`,
    warningLine: message => `Tshifhinga: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kha tshifhinga tsha u ṱhoma`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Mphatsheni: ${current}. Vhala /profile <name> kana u ṱhoma "Tshifhinga tsha u ṱhoma" picker u ṱhoma tshifhinga tsha u ṱhoma tsha u ṱhoma.`,
    noProfileNamed: (target, available) => `U sa na Mphatsheni u ṱhoma "${target}". Vhumbela: ${available}`,
    newChatsProfile: name => `Mabvumbelo amasha a do shumisa phurofayili ${name}.`,
    branchTitle: n => `Dirafuti: Tshitwa #${n}`
  },
  language: {
    label: 'Luambo',
    description: 'Khetha luambo lwa interface ya desktop.',
    saving: 'U vhulunga luambo…',
    saveError: 'U khwiniswa ha luambo ho kundwa',
    switchTo: 'Shandukisa luambo',
    searchPlaceholder: 'Sosa luambo…',
    noResults: 'A hu na luambo lwo wanalaho'
  },
  commandCenter: {
    searchPlaceholder: 'Ṱoḓa sesheni, mavone, na nyito',
    goTo: 'Ya kha',
    goToSession: 'Ya kha sesheni',
    branches: 'Mapfura',
    commands: 'Ndaela',
    commandCenter: 'Senthara ya Ndaela',
    appearance: 'Tshivhonelo',
    settings: 'Zwiimiswa',
    changeTheme: 'Shandula themu',
    changeColorMode: 'Shandula modi ya muvhala…',
    pets: {
      title: 'Zwifuwo',
      placeholder: 'Ṱoḓa zwifuwo…',
      loading: 'U loda galari ya petdex…',
      error: 'A ro ngo kona u swika kha galari ya petdex.',
      staleBackend: 'Thoma OpenAmer hafhu u shumisa zwifuwo — sisteme ya murahu yo vha hone phanda ha tshiite itshi.',
      empty: 'A hu na zwifuwo zwi fanaho.',
      turnOff: 'Dzima',
      turnOn: 'Vhulutshedza',
      installed: 'Yo vhewa',
      generatedTag: 'Yo bveledzwa',
      adoptFailed: 'A ro ngo kona u dzhia tshifuwo itsho.',
      toggleFailed: 'A ro ngo kona u shandula tshifuwo.',
      noneAvailable: 'A hu na zwifuwo zwi re hone — nanga tshinwe kha zwi re fhasi u vhea.'
    },
    generatePet: {
      title: 'Bveledza tshifuwo',
      placeholder: 'Talutshedza tshifuwo u bveledza…',
      promptHint: 'ṅwala mafalutshedzo, fhedza nga u pfuṱa Enter u ṅwala zwivhonele zwina.',
      readyHint: 'Pfuṱa Enter u ṅwala zwivhonele zwina u bva kha mafalutshedzo aṋu.',
      generate: 'Bveledza',
      generating: 'U bveledza…',
      retry: 'Linga hafhu',
      hatch: 'Fhata',
      spawning: 'U vhumbisa…',
      hatching: 'U fhata tshifuwo tshau…',
      hatchingSub: 'U tshi pea vhutshilo…',
      hatched: 'Tsho fhata!',
      hatchComposing: 'U tshi vhumbananya…',
      hatchSaving: 'Ndi tsini…',
      namePlaceholder: 'Tha dzina tshifuwo tshau',
      staleBackend: 'Vhuyedza OpenAmer u bveledza zwifuwo.',
      backgroundHint: 'Nga vhara heyi — OpenAmer i ḓo vhudza musi zwi tshi fhela.',
      hatchRow: (_state, done, total) => `Lu khou sketch-a frame ${done} ya ${total}…`,
      slowProviderHint: 'Hezwi zwi nga vha zwi tshi dzhia minite dzo vha hone',
      remix: 'Vhumba hafhu',
      remixConfirmTitle: 'U remix-a vhuvelele vhuu?',
      remixConfirmBody:
        'Hezwi zwi bveledza zwidrafta zwa tshifha zwi tshi shumisa hezwi sa thomo. Zwi nga dzhia minite dzo vha hone.',
      genericError: 'Generation yo shuda — edza hafhu kana u khetha suggestion.',
      referenceImageTooLarge:
        'Tshifanyiso tsha reference tshi vha tshi tshi vha tshi khulu vhukuma. Shumisa tshine tsha vha tshi tshi khou vha khutshane u fhira 16 MB.',
      referenceImageInvalid: 'A lugu u vhala tshifanyiso tsha reference. Edza PNG, JPG, WebP, kana GIF.',
      adopt: 'Tshumisa',
      startOver: 'Thoma hafhu'
    },
    close: 'Vala command center',
    paletteTitle: 'Palethe ya maano',
    back: 'Huvuyela',
    startInBranch: branch => `Tshisandu tshiswa kha ${branch}`,
    installTheme: {
      title: 'Fhisa mbonelo…',
      pageTitle: 'Fhisa mbonelo',
      placeholder: 'Serecha kha VS Code Marketplace...',
      loading: 'Hu khou serechwa kha Marketplace...',
      error: 'A lugu u swika kha Marketplace.',
      empty: 'Ha hu na theme dzine dza vha dzi tshi lingana.',
      install: 'Dzhenisa',
      installing: 'Lu khou install-a...',
      installed: 'Zwo install-wa',
      installs: count => `${count} dzindzheniso`
    },
    settingsFields: 'Mafhele a matsetelo',
    mcpServers: 'Seva dza MCP',
    archivedChats: 'Chat dzine dza vha dzi tshi archived-wa',
    sections: {
      maintenance: 'U lugisa',
      sessions: 'Zwifhinga',
      system: 'Sisteme',
      usage: 'U shumisa'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, backups, curator, na data ya memory',
      sessions: 'Serecha nahone u manadzhia session',
      system: 'Status, logs, na zwiitekanwa zwa system',
      usage: 'Token, cost, na vhutsila ha activity u fhira tshifhinga'
    },
    nav: {
      newChat: {
        title: 'Sesheni ntsha',
        detail: 'Thomani sesheni ntsha'
      },
      settings: {
        title: 'Zwidzudzanyo',
        detail: 'Dzudzanyani desikithopo ya OpenAmer'
      },
      skills: {
        title: 'Zwikoni',
        detail: 'Zwikili, zwishumiswa, na dziservere dza MCP'
      },
      messaging: {
        title: 'Meseji',
        detail: 'Vhea Telegram, Slack, Discord na zwinwe'
      },
      artifacts: {
        title: 'Zwibveledzwa',
        detail: 'Toliula zwibveledzwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Phanele ya dziseshini',
        detail: 'Senga, vhea phini, na u langa dziseshini'
      },
      system: {
        title: 'Phanele ya sisiteme',
        detail: 'Maimo a gateway, milog, u thoma hafhu/u khwinifhadza'
      },
      usage: {
        title: 'Phanele ya tshumiso',
        detail: 'Token, mutengo, na nyito ya zwikili'
      }
    },
    providerNavigate: 'Tshimbila',
    providerSessions: 'Dziseshini',
    refresh: 'Vhuyedza',
    refreshing: 'U khou vusuludzwa...',
    noResults: 'A hu na mvelelo dzi elanaho.',
    pinSession: 'Pini sesheni',
    unpinSession: 'Bvisa pini kha sesheni',
    exportSession: 'Ntsha sesheni',
    deleteSession: 'Phula sesheni',
    noSessions: 'A hu na sesheni u swika zwino.',
    gatewayRunning: 'Getiweyi ya mulaedza i khou shuma',
    gatewayStopped: 'Getiweyi ya mulaedza yo ima',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesheni dzo khou shumaho ${count}`,
    restartGateway: 'Thoma getiweyi hafhu',
    gatewayRestartFailed: 'U thoma getiweyi hafhu ho kundelwa.',
    updateOpenAmer: 'Khwinifhadza OpenAmer',
    actionRunning: 'khou shuma',
    actionDone: 'zwo itwa',
    actionFailed: 'zwo kundelwa',
    actionStartedWaiting: 'Tshiito tsho thoma, tshi khou lindela tshiimo...',
    loadingStatus: 'U longa tshiimo...',
    recentLogs: 'Milog ya zwino',
    noLogs: 'A hu na milog yo longwaho u swika zwino.',
    days: count => `${count} maḓuvha`,
    statSessions: 'Dzisesheni',
    statApiCalls: 'Mifouno ya API',
    statTokens: 'Dzitokini dza ngomu/dza nnda',
    statCost: 'Mutengo wo fanyiswaho',
    actualCost: cost => `ya vhukuma ${cost}`,
    loadingUsage: 'Khou loada kushumiswa...',
    noUsage: period => `A hu na kushumiswa kha ${period} maḓuvha o fhedzaho.`,
    retry: 'Lingedza hafhu',
    dailyTokens: 'Matokheni a ḓuvha',
    input: 'tshivhuyo',
    output: 'tshibvumo',
    noDailyActivity: 'A hu na nyito ya ḓuvha.',
    topModels: 'Zwimodela zwa nṱha',
    noModelUsage: 'A hu athu vha na kushumiswa ha zwimodela.',
    topSkills: 'Zwikili zwa nṱha',
    noSkillActivity: 'Hau na vhutsila ha u shuma zwino.',
    actions: count => `${count} zwiito`,
    logFile: 'Faila ya log',
    logLevel: 'Vhuimo',
    logSearchPlaceholder: 'Filthara laini dza log...',
    maintenance: {
      runOps: 'U ṱola zwithu',
      doctor: 'Shumisa doctor',
      doctorDesc: 'Khenisa u vhona vhuimo ha u vhala, khonfigureshoni, na vha-provider',
      securityAudit: 'U vhona u tshireledzea',
      securityAuditDesc: 'Skena khonfigureshoni na vhutsila kha zwithu zwi nga vha zwi tshi vha khombo',
      backup: 'Vhala backup',
      backupDesc: 'Zip-a khonfigureshoni, zwikumbulo, vhutsila, na sesheni',
      debugShare: 'Kovha ya u ṱola zwiphukha',
      debugShareDesc: 'Upload-a report i vhutshelwaho + log, u wana linki dza u share-a (zwi a fheliswa kha 6h)',
      debugShareRunning: 'Hu khou upload-wa debug report...',
      debugShareLinks: 'Linki dza u share-a',
      debugShareFailed: 'Debug share yo shuda',
      copyLink: 'Kopi-a linki',
      linkCopied: 'Linki yo kopi-wa',
      curator: 'Mulondi wa zwikili',
      curatorDesc: 'U vhona ha vhukati hu vhumbululaho vhutsila ha agent vhu vhu tshi vha vhu tshi khou lala',
      curatorPaused: 'Yo imiswa',
      curatorActive: 'I khou shuma',
      curatorDisabled: 'Yo dzimiwa',
      curatorLastRun: when => `Yo fhedza u shuma ${when}`,
      curatorNeverRan: 'Hai yo vhuya',
      pause: 'Imisa',
      resume: 'Vhuya',
      runNow: 'Shumisa zwino',
      memoryData: 'Data ya zwikumbulo',
      memoryDataDesc: 'Faila dza zwikumbulo dzine dza vha hone dza vhutshelwa kha sesheni iṅwe na iṅwe',
      memoryProvider: name => `Provider i khou shuma: ${name}`,
      builtinMemory: 'yo vhumbiwaho ngomu',
      memoryFile: 'Zwikumbulo zwa Agent (MEMORY.md)',
      userFile: 'Profile ya mushumisi (USER.md)',
      bytes: size => size,
      empty: 'i empty',
      resetMemory: 'Reset-a zwikumbulo',
      resetUser: 'Reset-a profile',
      resetAll: 'Reset-a zwoṱhe',
      resetConfirm: target => `A u fhelisa ${target}? Hezwi a hu athu vhuya.`,
      resetDone: files => `Yo fheliswa ${files}.`,
      resetFailed: 'Memory reset yo shuda',
      actionStarted: name => `${name} yo thoma — u tevhela log...`,
      actionFailed: name => `${name} yo kundelwa u thoma`,
      running: 'Hu khou shuma...',
      viewLog: 'Log ya u shuma'
    }
  },
  profiles: {
    env: 'mupfure',
    defaultBadge: 'Ya mvelaphanzi',
    rename: 'Shandula dzina',
    renameMenu: 'Shandula dzina…',
    editSoul: 'Shandula SOUL.md…',
    copySetup: 'Kopa ndugisiso',
    copying: 'Kho u kopa...',
    modelLabel: 'Modela',
    skillsLabel: 'Zwikili',
    notSet: 'A zwi vhewaho',
    soulDesc: 'Phromptha ya sisiteme na milayelo ya muthu zwo ṅwedzwa kha phurofaile iyi.',
    soulOptional: 'nga u funa',
    soulPlaceholderCloned: 'yo kopiwa',
    soulPlaceholderEmpty: 'fala',
    unsavedChanges: 'Tshanduko dzo sa vhulungwaho',
    loadingSoul: 'Kho u loda SOUL.md...',
    emptySoul: 'SOUL.md fala — thoma u ṅwala muthu...',
    saving: 'Kho u vhulunga...',
    saveSoul: 'Vhulunga SOUL.md',
    deleteTitle: 'Thutha phurofaile?',
    deleteDescPrefix: 'Hezwi zwi ḓo thutha',
    deleteDescMid: 'na u bvisa',
    deleteDescSuffix: 'direkhithori. Hezwi a zwi nga thuthiwi hafhu.',
    deleting: 'Kho u thutha...',
    createDesc: 'Phurofaile ndi mupfure wo fhambanaho wa OpenAmer: config, zwikili, na SOUL.md zwo fhambanaho.',
    nameLabel: 'Dzina',
    cloneFrom: 'Kopa u bva kha',
    cloneFromNone: 'A tshithu (fala)',
    cloneFromDesc: 'I kopa config, zwikili, na SOUL.md u bva kha phurofaile ya tshisima yo nangiwaho.',
    cloneFromDefault: 'Kopa u bva kha ya mvelaphanzi',
    cloneFromDefaultDesc: 'Kopa config, zwikili, na SOUL.md u bva kha phurofaile yau ya mvelaphanzi.',
    nameRequired: 'Dzina li a ṱoḓea.',
    creating: 'Kho u sika...',
    createAction: 'Sika phurofaile',
    renameTitle: 'Shandula dzina la phurofaile',
    renameDescPrefix: 'U shandula dzina zwi shandula direkhithori ya phurofaile na zwiskripta zwa wrapper kha',
    renameDescSuffix: '.',
    newNameLabel: 'Dzina ḽiswa',
    renaming: 'Kho u shandula dzina...',
    created: 'Phurofaile yo sikwa',
    close: 'Vala phurofayil',
    nameHint: 'Mafhungo a vhukati, mainomboro, haifuni, na andasoko. A swaneli u thoma na muvhungo kana nomoro.',
    title: 'Diphurofile',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Lola phurofayil...',
    loading: 'U bvisa phurofayil...',
    newProfile: 'Phurofayil ya tshifhinga',
    allProfiles: 'Phurofayil zwothe',
    showAllProfiles: 'Onisa phurofayil zwothe',
    switchToProfile: name => `Cinca kha ${name}`,
    manageProfiles: 'Lawula phurofayil…',
    actionsFor: name => `Mishumo ya ${name}`,
    color: 'Muḓivha…',
    colorFor: name => `Muḓivha ya ${name}`,
    setColor: color => `Beka muḓivha ${color}`,
    autoColor: 'Nga othomathiki',
    noProfiles: 'A si na phurofayil jo tshifhinga.',
    selectPrompt: 'Tea phurofayil u vhona zwiṋwe zwayo.',
    refresh: 'Vhudza phurofayil',
    refreshing: 'U vhudza phurofayil',
    default: 'khaṱhi',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Mbuelo ya sisiteme / muṋwe wa phurofayil iyi.
Sala fhasi u vhulunga ${mode} khaṱhi.`,
    invalidName: hint => `Maina a si na vhunzhi. ${hint}`,
    renamed: 'Phurofayil yo vhudzisiwaho maina',
    deleted: 'Phurofayil yo sisiwaho',
    setupCopied: 'Maitele a vhupo kopiwaho',
    soulSaved: 'SOUL.md yo vhulungwaho',
    failedLoad: 'U bvisa phurofayil ha vhulelwe',
    failedDelete: 'U sisa phurofayil ha vhulelwe',
    failedCopy: 'U kopa maitele a vhupo ha vhulelwe',
    failedLoadSoul: 'U bvisa SOUL.md ha vhulelwe',
    failedSaveSoul: 'U vhulunga SOUL.md ha vhulelwe',
    failedCreate: 'U vhumba phurofayil ha vhulelwe',
    failedRename: 'U vhudza maina a phurofayil ha vhulelwe'
  },
  statusStack: {
    coding: {
      title: 'Muri wa mushumo',
      noBranch: 'A hu na davhu',
      detached: 'yo khethululwa',
      clean: 'Yo kunakala',
      review: 'Sedzulusa',
      close: 'Vala',
      openChanges: 'Vula tshanduko',
      openFile: 'Vula fhaela',
      stage: 'Vhea',
      unstage: 'Bvisa',
      stageAll: 'Vhea zwoṱhe',
      viewAsTree: 'Vhona sa muri',
      viewAsList: 'Vhona sa mutevhe',
      revert: 'Buyisela',
      revertAll: 'Buyisela zwoṱhe',
      revertConfirm: 'Lahla tshanduko kha fhaela iyi na u i buyisela kha tshimo yo khomekedzwaho? A zwi nga dovhiwa.',
      revertAllConfirm: 'Lahla tshanduko dzoṱhe na u buyisela mafhaela kha tshimo yo khomekedzwaho? A zwi nga dovhiwa.',
      staged: 'Zwo vhewa',
      noChanges: 'A hu na tshanduko',
      notRepo: 'A si repo ya git',
      noDiff: 'A hu na phambano ya u sumbedza',
      scopeUncommitted: 'Zwo sa khomekedzwa',
      scopeBranch: 'Davhu',
      scopeLastTurn: 'Tshifhinga tsha u fhedza',
      commit: 'Khomekhedza',
      commitAndPush: 'Khomekhedza & Sunduzela',
      commitPlaceholder: 'Mulaedza (⌘↵ u khomekhedza)',
      generateCommitMessage: 'Bveledza mulaedza wa khomekhedza',
      stopGenerating: 'Litsha u bveledza',
      createPr: 'Sika PR',
      openPr: 'Vula PR',
      ghMissing: 'Dzhenisa GitHub CLI (gh) na u rina uri u vule ma-PR',
      agentShip: 'Humbela OpenAmer u vula PR',
      agentShipPrompt:
        'Sedzulusa tshanduko dza zwino, dzi khomekhedze na mulaedza wo pfalaho wa conventional-commit, sunduzela davhu, na u vula khumbelo ya u dzhia.',
      newBranch: 'Davhu ḽiswa',
      worktrees: 'Miri ya mushumo',
      changed: count => `${count} zwo shanduka`,
      ahead: count => `${count} phanda`,
      behind: count => `${count} murahu`,
      branchOffFrom: base => `Branch ntswa u bva kha ${base}`,
      switchTo: branch => `Shintela kha ${branch}`,
      switchFailed: branch => `A no kona u shintela kha ${branch}`
    },
    agents: 'Vhareli',
    background: count => `${count} Murahu`,
    subagents: count => `${count} Mureli mutuku${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Mishumo ${done}/${total}`,
    running: 'Khuu vha khou shuma',
    stop: 'Ima',
    dismiss: 'Bvisa',
    exit: code => `bvisa ${code}`
  },
  updates: {
    stages: {
      idle: 'U lugisela…',
      prepare: 'U lugisela…',
      fetch: 'U daunaloda…',
      pull: 'Ho salela zwiṱuku…',
      pydeps: 'Khuu vha khou phetha…',
      update: 'Khuu vha khou update-a OpenAmer…',
      rebuild: 'Khuu vha khou vhaidza hafhu app ya desktop…',
      restart: 'Khuu vha khou thoma hafhu OpenAmer…',
      done: 'Update yo phetha',
      manual: 'Update-a u bva kha terminal yau',
      guiSkew: 'Update-a app ya desktop',
      error: 'Update yo vhaidziwa'
    },
    errorBody: 'Sa khou humbela — a si na nthu yo lahilelwaho. Vha nga tendela u itela ha-no tshifhinga tshivhili.',
    notNow: 'A zwino',
    applyStatus: {
      preparing: 'Vhupdethi ha backend…',
      pulling: 'Backend ya vhupdethi…',
      restarting: 'Backend ya u thoma ha murahu u vhola vhupdethi…',
      notAvailable: 'Vhupdethi a i na ha backend ino.',
      failed: 'Vhupdethi ha backend ya vhifhaile.',
      noReturn:
        'Backend a i bvelela online ha murahu. Vhupdethi vhathu vha vha si vhe vha fhedzile — linga host ya backend.'
    },
    appErrors: {
      updateLocked:
        'Vhupdethi yo bviselwaho: fhestere ya OpenAmer inwe kana thimunali yo shumisaho openamer i bveledza instolo ino. Vhulela yo itela ha murahu.',
      updateFailed:
        'Vhupdethi a i fhedzi. Sa khou humbela — a si na nthu yo lahilelwaho. Vha nga tendela u itela ha-no tshifhinga tshivhili.'
    },
    checking: 'Khuu vha khou vhala update…',
    checkFailedTitle: 'A no kona u vhala update',
    tryAgain: 'Edza hafhu',
    notAvailableTitle: 'Update a i vha hone',
    unsupportedMessage: 'Version iyi ya OpenAmer a i koni u update-a yone yone u bva kha kati ha app.',
    connectionRetry: 'Vhala connection yau nahone u edza hafhu.',
    latestBody: 'U khou shuma nga version ya u fhedza.',
    latestBodyBackend: 'Backend i khou kha vhezheni ya zwino.',
    allSetTitle: 'No luga',
    availableTitle: 'Hu na atshanduko ntswa ine ya wanala',
    availableBody: 'Vhezheni ntswa ya OpenAmer yo lugela u vhewa.',
    availableTitleBackend: 'Atshanduko ya backend i hone',
    availableBodyBackend: 'Vhezheni ntswa ya backend ya OpenAmer yo ṱumanywaho yo lugela u vhewa.',
    availableBodyNoChangelog:
      'Hu na vhezheni ntswa. Mafhungo a u bveledza ha vhezheni a nga si wanale kha nḓila iyi ya u vhewa.',
    updateNow: 'Atshanduko zwino',
    maybeLater: 'Khamusi nga murahu',
    moreChanges: count => `+ ${count} tshanduko${count === 1 ? '' : 's'} yo katelwa.`,
    manualTitle: 'Atshanduko u bva kha terminal yau',
    manualBody:
      'Wo vhea OpenAmer u bva kha laina ya ndaela, ngauralo na atshanduko dzi itwa henefho. Nambatedza izwi kha terminal yau:',
    manualPickedUp: 'OpenAmer vha dzhia vhesheni ntswa nga ntha ya u vula hafhu.',
    guiSkewTitle: 'Vhathutshise app ya desktop',
    guiSkewBody:
      'Backend yo thutshiswa, fhedzi phaketi ya app ya desktop iyi a yo shanduka. Thutshisa kana vhuyedze u vhala OpenAmer app ya desktop (AppImage / .deb / .rpm yau) uri i vhambane.',
    copy: 'Kopi',
    copied: 'Yo kopiwa',
    done: 'Kwo fhela',
    applyingBody:
      'Updater ya OpenAmer i shuma kha windo yayo vhukuma nahone i vhula OpenAmer zwa vhuone khi yo fhela. Nga vhukuma u vhula OpenAmer uine vha khou thutshisa.',
    applyingBodyBackend:
      'Backend ya remote i khou thutshisa nahone i do vhuya. OpenAmer i do vhuyedza u vha na u vhambana zwa vhuone khi yo vhuya.',
    applyingClose: 'Windo iyi i do vhala musi thutshiso i tshi shuma, nahone OpenAmer i do vhula zwa vhuone.',
    errorTitle: 'Thutshiso a i a fhela'
  },
  modelPicker: {
    search: 'Sefa vhafhaṋi na mifanyiso...',
    noModels: 'A hu na mifanyiso yo wanalaho.',
    addProvider: 'Engedza mufhaṋi',
    loadFailed: 'Ho kundwa u loda mifanyiso',
    noAuthenticatedProviders: 'A hu na vhafhaṋi vho netefaliswaho.',
    proNeedsSubscription: 'Mifanyiso ya Pro i ṋoḓa mbadelo ya OpenAmer.',
    free: 'Mahala',
    freeTier: 'Tshigwada tsha mahala',
    priceTitle: 'Mutengo wa tsho dzheniswaho / tsho bvaho kha milioni ya tokens',
    wasPrice: 'yo vha',
    title: 'Dzhienisa modeli',
    current: 'zwino:',
    unknown: '(tshi si zwone)',
    pro: 'Phuro'
  },
  modelVisibility: {
    title: 'Mifanyiso',
    search: 'Todisisa mifanyiso',
    noAuthenticatedProviders: 'A hu na vhafhaṋi vho netefaliswaho.',
    addProvider: 'Engedza mufhaṋi…'
  },
  shell: {
    windowControls: 'Nḓila dza windo',
    paneControls: 'Nḓila dza phane',
    appControls: 'Nḓila dza app',
    modelMenu: {
      search: 'Todisisa mifanyiso',
      noModels: 'A hu na mifanyiso yo wanalaho',
      editModels: 'Lulamisa Mifanyiso…',
      refreshModels: 'Vusuludza Mifanyiso',
      fast: 'Ṱavhanya'
    },
    modelOptions: {
      noOptions: 'A hu na zwikhethwa kha mufanyiso uyu',
      options: 'Zwikhethwa',
      thinking: 'U humbula',
      fast: 'Ṱavhanya',
      effort: 'Maanḓa',
      minimal: 'Tshithihi',
      low: 'Fhasi',
      medium: 'Kati',
      high: 'Nṱha',
      xhigh: 'Nṱha zwihulu',
      max: 'Maksimamu',
      updateFailed: 'U khwinisa zwikhethwa zwa mufanyiso ho kundwa',
      fastFailed: 'U khwinisa modi ya ṱavhanya ho kundwa',
      ultra: 'Ulutra'
    },
    gatewayMenu: {
      gateway: 'Gedi',
      connected: 'Yo ṱanganyiswa',
      connecting: 'I khou ṱanganyisa',
      offline: 'A kha netiweke',
      inferenceReady: 'Inference yo luga',
      inferenceNotReady: 'Inference a yo ngo luga',
      checkingInference: 'I khou sedza inference',
      disconnected: 'Vhukwamani ho fhela',
      openSystem: 'Vula phaneli ya sisiteme',
      recentActivity: 'Mishumo ya zwino',
      viewAllLogs: 'Vhona logs dzoṱhe →',
      messagingPlatforms: 'Pulatifomo dza meseji',
      connection: label => `Vhukonnedzo: ${label}`
    },
    approvalMode: {
      title: 'Modo ya thendelo',
      manual: 'Nga tshanda',
      manualDescription: 'Vhudzisa phambi kwa nyito dzi ṱoḍaho thendelo',
      smart: 'Nga vhuhali',
      smartDescription: 'Sedzulusa nyito nga u tou ita na u vhudzisa musi zwi tshi ṱoḍea',
      off: 'Zwo dzima',
      offDescription: 'Shuma hu si na mivhudziso ya thendelo',
      ariaLabel: mode => `Muvhuso wa u tendedza: ${mode}`
    },
    statusbar: {
      unknown: 'A zwi divhei',
      restart: 'Thoma hafhu',
      update: 'Khwinifhadza',
      updateInProgress: 'Khwinifhadzo i khou itea',
      closeCommandCenter: 'Vala Senthara ya Milaedzo',
      openCommandCenter: 'Vula Senthara ya Milaedzo',
      showTerminal: 'Sumbedza terminal',
      hideTerminal: 'Dzumbisa terminal',
      gateway: 'Gedhi',
      gatewayReady: 'yo luga',
      gatewayNeedsSetup: 'i ṱoḍa u lugiswa',
      gatewayChecking: 'i khou sedza',
      gatewayConnecting: 'i khou tumbuka',
      gatewayOffline: 'a kha netiweke',
      gatewayRestarting: 'i khou thoma hafhu…',
      gatewayTitle: 'Tshimo ya gedhi ya inference ya OpenAmer',
      agents: 'Vhaimeli',
      closeAgents: 'Vala vhaimeli',
      openAgents: 'Vula vhaimeli',
      openCron: 'Vula mishumo ya Cron',
      webhooks: 'Mawebhook',
      openWebhooks: 'Vula mawebhook',
      starmap: 'Grafu ya ndivho',
      openStarmap: 'Vhula grafu ya pfumbelo',
      turnRunning: 'Ri khou sebetshela',
      currentTurnElapsed: 'Tshifhinga tsha zwino tsha u shanduka tshi fhele',
      contextUsage: 'Tshumiso ya matshenzhembo',
      contextUsagePanel: {
        categories: {
          conversation: 'Vhudavhidzani',
          memory: 'Pfumbelo',
          rules: 'Mulayo',
          skills: 'Vhukoni',
          subagent_definitions: 'Thavhanyiso dza vhaofisiri vha tshitlha',
          system_prompt: 'Khumbudzo ya sisiteme',
          tool_definitions: 'Thavhanyiso dza zwishumiswa',
          mcp: 'MCP'
        },
        empty: 'A hu na dza matshenzhembo fhasi',
        loading: 'Ri khou vhula tshikatshikelelo…',
        title: 'Tshumiso ya Matshenzhembo',
        percentFull: percent => `${percent}% yo ḓala`,
        tokenSummary: (used, max) => `${used} / ${max} Dithokhene`
      },
      openContextUsage: 'Vhula tshikatshikelelo tsha tshumiso ya matshenzhembo',
      session: 'Seshini',
      runtimeSessionElapsed: 'Tshifhinga tsha seshini tsha u sebetsela tshi fhele',
      yoloOn:
        'YOLO yo vhulaho — u tendela maano a vhutshili u tothea. Dzhiela u ya fhisa. Shift+click i do dzhienisa ifhio na ifhio.',
      yoloOff:
        'YOLO yo fhisaho — dzhiela u tendela maano a vhutshili u tothea. Shift+click i do dzhienisa ifhio na ifhio.',
      modelNone: 'tshilaho',
      noModel: 'a hu na modeli',
      switchModel: 'Dzhienisa modeli',
      openModelPicker: 'Vhula mutholi wa modeli',
      modelPinned:
        'i bveledzwaho nga wena; vhudavhidzani vha tsha vhutshilo vha shumisa iyi si tshifhinga tsha Settings',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ya vha fhasi ha ${branch}`,
      desktopVersion: version => `OpenAmer Desikhithomu v${version}`,
      backendVersion: version => `mushumo wa khou v${version}`,
      clientLabel: version => `mutengi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `kufhudzwa: ${host}`,
      connectionCloud: host => `mwahlo: ${host}`,
      connectionCloudTooltip: host => `vhuṱuwedzwa ya OpenAmer mwahlo pa ${host} · buka u ṱuṱuwedza`,
      connectionSshTooltip: host => `vhuṱuwedzwa nga SSH ya ${host} · buka u ṱuṱuwedza`,
      connectionRemoteTooltip: host => `vhuṱuwedzwa ya kufhudzwa mushumo wa khou ${host} · buka u ṱuṱuwedza`,
      backendLabel: version => `mushumo wa khou v${version}`,
      commit: sha => `vhuṱuwedza ${sha}`,
      branch: branch => `mushumo ${branch}`,
      subagents: count => `${count} mushumo wa subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} zwo kundelwa`,
      running: count => `${count} zwi khou shuma`,
      cron: 'Tshikhathi',
      modelTitle: (provider, model) => `Modela · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  preview: {
    unsavedChanges: 'Tshanduko dzo sa vhulungwaho',
    diskChangedTitle: 'Faela yo shanduka kha disiki',
    diskChangedBody:
      'Faela iyi yo shanduka u bva tshe no i vula. I vhuedzele nga vhezheni yanu, kana litsha dzanduko dzanu ni dovhe ni i lode?',
    overwrite: 'Vhuedzela',
    discardReload: 'Litsha & loda hafhu',
    console: {
      deselect: 'Litsha u nanga tshivhonele',
      select: 'Nanga tshivhonele',
      copyFailed: 'A yo kona u kopa mvelelo ya khonsole',
      copyEntry: 'Kopa tshivhonele itshi',
      sendEntry: 'Rumela tshivhonele itshi kha tshata',
      resize: 'Shandula saizi ya khonsole ya mbonelo',
      title: 'Khonsole ya Mbonelo',
      sendToChat: 'Rumela kha tshata',
      copySelected: 'Kopa zwo nangiwaho kha klipibodo',
      copyAll: 'Kopa zwoṱhe kha klipibodo',
      copy: 'Kopa',
      clear: 'Sula',
      empty: 'A hu na mulaedza wa khonsole u swika zwino.',
      promptHeader: 'Khonsole ya mbonelo:',
      sentTitle: 'Zwo rumelwa kha tshata',
      messages: count => `Mulaedza wa khonsolo wa ${count}`,
      selected: count => `Ho nangiwa ${count}`,
      sentMessage: count =>
        `${count} tshivhilo tsha log ${count === 1 ? 'y' : 'ies'} tsho engedzwa kha ndawo ya u ṅwala`
    },
    web: {
      appFailedToBoot: 'App ya mbonelo yo kundelwa u thoma',
      serverNotFound: 'Server a yo wanali',
      failedToLoad: 'Mbonelo yo kundelwa u loda',
      tryAgain: 'Lingedza hafhu',
      restarting: 'OpenAmer i khou thoma hafhu...',
      askRestart: 'Humvudza OpenAmer uri i thome server hafhu',
      restartingTitle: 'U thoma hafhu server ya mbonelo',
      restartingMessage: 'OpenAmer i khou shanda nga murahu. Sedzani khonsole ya mbonelo uri ni vhone mvelaphanda.',
      restartFailed: 'U thoma hafhu ha server ho kundelwa',
      hideConsole: 'Fhisa khonsole ya mbonelo',
      showConsole: 'Sumbedza khonsole ya mbonelo',
      hideDevTools: 'Fhisa DevTools ya mbonelo',
      openDevTools: 'Vula DevTools ya mbonelo',
      unknownError: 'Phoso i sa divheiwaho',
      restartedTitle: 'Server ya mbonelo yo thomwa hafhu',
      reloadingNow: 'I khou loda mbonelo zwino.',
      restartFailedTitle: 'U thoma hafhu ha mbonelo ho kundelwa',
      restartFailedMessage: 'OpenAmer a yo kona u thoma server hafhu.',
      stillWorking:
        'OpenAmer i kha shanda, fhedzi mvelelo ya u thoma hafhu a yo swiki. Ndaela ya server i nga vha i khou shanda phanda.',
      workspaceReloading: 'Fhethu ha mushumo ho shanduka, hu khou lodiwa mbonelo hafhu',
      moduleMimeDescription:
        'Skripte dza mudiyulu dzi tshi vhonelwa nga taipu ya MIME isi siyo. Zwi o tshivha zwa uri seva ya fayela ya statiki i tshi vhonela apha ya Vite/React vhukuma i sa fhati seva ya tshumelo ya phurojeke.',
      unreachableDescription: 'Phesha ya vhuvhoni a i swikeleli.',
      fallbackTitle: 'Vhuvhoni',
      lookingRestart: taskId =>
        `OpenAmer i khou ṱoḓa sevhara ya u sumbedza nga phanḓa ine ya ḓo thoma hafhu (${taskId})`,
      startRestartFailed: message => `A yo ngo kona u thoma hafhu sevhara: ${message}`,
      finishedRestarting: message =>
        `OpenAmer yo fhedza u thoma hafhu sevhara ya u sumbedza nga phanḓa${message ? `: ${message}` : ''}`,
      failedRestarting: message => `U thoma hafhu ha sevhara ho kundelwa: ${message}`,
      fileChanged: url => `Faela yo shanduka, i khou reload-a u sumbedza nga phanḓa: ${url}`,
      filesChanged: (count, url) => `${count} zvifambanwa zwa faila, u vhuyela vhulani: ${url}`,
      watchFailed: message => `U nga fhira vhulani faila: ${message}`,
      loadFailedConsole: (code, message) => `U vhuyela u fhira${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Vhula ${url}`
    },
    tab: 'U vhonelela',
    closeOthers: 'Vala vhunzhi',
    closeToRight: 'Vala kha vhudavhi',
    closeAll: 'Vala zwothe',
    closePane: 'Vala pheni ya u vhonelela',
    loading: 'U beba u vhonelela',
    unavailable: 'U vhonelela ha si konaho',
    opening: 'U vhula...',
    hide: 'Siela',
    openPreview: 'Vhula u vhonelela',
    openInBrowser: 'Vhula kha brauzara',
    linkHint: '⌘/Ctrl-klika u vhonelela pheni',
    sourceLineTitle: 'Klika u tevha · shift-klika u fhedza · khoupha u ya kha kompoza',
    source: 'MUTSHENZHE',
    renderedPreview: 'U VHONELELA',
    diff: 'TSHANDUKO',
    unknownSize: 'vhukati ha vhudiwi',
    binaryTitle: 'Zwi a fanana na fayela ya bainari',
    largeTitle: 'Fayela iyi ndehulu',
    previewAnyway: 'Vhone u bva ha vhukati',
    truncated: 'U vhonisa u thoma 512 KB.',
    noInlineTitle: 'A hu na vhuvhoni ha phangami',
    edit: 'Shandukisa',
    editing: 'U shandukisa',
    closeTab: label => `Vala ${label}`,
    binaryBody: label => `U sumbedza nga phanḓa ha ${label} hu nga sumbedza maṅwalwa a sa vhalei.`,
    largeBody: (label, size) => `${label} ndi ${size}. OpenAmer i ḓo sumbedza fhedzi 512 KB ya u thoma.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} i nga kha ḓi ṱumanywa sa mafhungo a kontexti.`,
    saveFailed: message => `A yo ngo kona u vhulunga: ${message}`
  },
  errors: {
    genericFailure: 'Ho khakhea',
    boundaryTitle: 'Ho khakhea kha interface',
    boundaryDesc: 'Tshivhonwa tsho wana vhukhakhi vhu sa lavhelelwaho. Tshivhidzo na setingi zwo tsireledzea.',
    reloadWindow: 'Louda windo',
    openLogs: 'Vula logs'
  },
  ui: {
    search: {
      clear: 'Sula tshunguluso'
    },
    pagination: {
      label: 'phaginesheni',
      previous: 'Murahu',
      previousAria: 'Ya kha sia la murahu',
      next: 'Phanda',
      nextAria: 'Ya kha sia la phanda'
    },
    sidebar: {
      title: 'Bara ya thavha',
      description: 'I sumbedza bara ya thavha ya mobile.',
      toggle: 'Shandukisa bara ya thavha'
    }
  },
  rightSidebar: {
    remotePickerSelect: 'Tevha fholoda',
    openFolder: 'Vhula fholoda',
    refreshTree: 'Vhudzisa mure',
    collapseAll: 'Tshikisa fholoda fhano',
    previewUnavailable: 'U vhonelela ha si konaho',
    noProjectTitle: 'A si phurojeke',
    noProjectBody: 'Vhula phurojeke u vhone mafayela a yo na linganyelo dza zwa tshanduko.',
    noProjectOpen: 'A si phurojeke i vhuleaho',
    noDiffs: 'A si tshanduko',
    unreadableTitle: 'Ha koni u vhalwa',
    emptyTitle: 'Tshihovhi',
    emptyBody: 'Fholoda iyi i tshihovhi.',
    treeErrorTitle: 'Phuphu ya mure',
    treeErrorBody: 'Mure wa mafayela o takala phuphu nga u bveledza fholoda iyi.',
    tryAgain: 'Zwivhile ha murahu',
    loadingTree: 'U beba mure wa mafayela',
    loadingFiles: 'U beba mafayela',
    terminalHide: 'Siela thiminali',
    terminalsAria: 'Thimineli',
    terminalNew: 'Thiminali tsha tshifhinga tshivhili',
    terminalCloseOthers: 'Vala vhunzhi',
    terminalCloseAll: 'Vala zwothe',
    addToChat: 'Dzudza kha buganelo',
    aria: 'Saedibara ya vhunzhi',
    panelsAria: 'Phaenela dza saedibara ya vhunzhi',
    files: 'Sisiteme ya fayela',
    terminal: 'Theminali',
    noFolderSelected: 'A hu na folda yo tewaho',
    changeCwdTitle: 'Dzhienisa derekitori ya u sebetsela',
    remotePickerTitle: 'Teya folda ya vhukati',
    remotePickerDescription: 'Linganisa mafolda a backend yo tanganedzwaho.',
    folderTip: cwd => `${cwd} — tinya u shandula foluda`,
    couldNotPreview: path => `A zwo ngo kona u vhona ${path}`,
    unreadableBody: error => `A zwo ngo kona u vhala foluda iyi (${error}).`
  },
  onboarding: {
    openRouterPitch: 'Thivhi ḓou, zwidzhenzwaho zwi khulwane — thivhi ḓo vhona',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modeli ya u bva ha vhukati',
        description: 'U kona u bva ha vhukati kha zwidzhenzwaho zwa Fireworks AI.'
      },
      openrouter: {
        short: 'Thivhi ḓou, zwidzhenzwaho zwa vhugai',
        description:
          'Vha vha na zwidzhenzwaho zwi khulwane kha thivhi ḓou. Thivhi ḓo vhona zwavhuḓi kha vhunwe ha vhutshilo.'
      },
      openai: {
        short: 'Zwidzhenzwaho zwa GPT',
        description: 'U kona u bva ha vhukati kha zwidzhenzwaho zwa OpenAI.'
      },
      gemini: {
        short: 'Zwidzhenzwaho zwa Gemini',
        description: 'U kona u bva ha vhukati kha zwidzhenzwaho zwa Google Gemini.'
      },
      xai: {
        short: 'Zwidzhenzwaho zwa Grok',
        description: 'U kona u bva ha vhukati kha zwidzhenzwaho zwa xAI Grok.'
      },
      local: {
        short: 'Self-hosted',
        description:
          'Siedza OpenAmer kha endpoint ya OpenAI-compatible ya local kana ya self-hosted (vLLM, llama.cpp, Ollama, zwithu zwa vhugai).'
      }
    },
    backToSignIn: 'Nḓila ya u ya u nguda',
    getKey: 'Thola thivhi',
    replaceCurrent: 'Shandukisa zwikili zwa zwino',
    pasteApiKey: 'Bika API key',
    localApiKeyPlaceholder: 'API key (si zwavhudi — fhedzi arali endpoint yavho inaka)',
    couldNotSave: 'A si kone u vhonala credential.',
    connecting: 'U konekta',
    update: 'Vhupulusi',
    flowSubtitles: {
      pkce: 'Vhula browser yavho u nguda, ipfi ra qhubeka kha',
      device_code: 'Vhula pheji ya u netshisa kha browser yavho — OpenAmer i konekta u bva ha vhukati',
      external: 'Nguda ṋwe kha terminal yavho, ipfi vhuya u amba'
    },
    signInFailed: 'U nguda a hu na mpfumelelo. Ṅwedzisa haṋwe.',
    pickDifferentProvider: 'Tshikhethe munei wa vhugai',
    authorizeThere: 'Netshisa OpenAmer kha.',
    copyAuthCode: 'Kopisha kodi ya u netshisa u bika kha ḓuvha.',
    pasteAuthCode: 'Bika kodi ya u netshisa',
    reopenAuthPage: 'Vhula haṋwe pheji ya u netshisa',
    reopenSignInPage: 'Vhula haṋwe pheji ya u nguda',
    waitingAuthorize: 'U linda u netshisa...',
    signedIn: 'Ndi ngudile',
    reopenVerification: 'Vhula haṋwe pheji ya u netshisa',
    copy: 'Kopisha',
    defaultModel: 'Modeli ya thivhi',
    freeTier: 'Luvhelo lwa mahule',
    free: 'Mahule',
    change: 'Shandukisa',
    startChatting: 'Thoma',
    headerTitle: 'Hezwi u vhona na OpenAmer Agent',
    headerDesc: 'Vhudavhidzana na muṋwali wa model u thoma u amba. Zwothe zwa u tevha zwa tevha khiliki tshinwe.',
    preparingInstall: 'OpenAmer u fhedza u bviswa ha vhupo. Zwi tevha u tshaya minithi ṋwe kha u shumisa u thoma.',
    starting: 'U thoma OpenAmer…',
    lookingUpProviders: 'U lola muṋwali...',
    collapse: 'Khwinya',
    otherProviders: 'Muṋwali wa vhunzhi',
    haveApiKey: 'Ndi na khii ya API',
    chooseLater: 'Ndi do tevha muṋwali kha tshifhinga tsha vhunzhi',
    recommended: 'Zwine zwa vhudzwa',
    connected: 'Vhudavhidzaniwaho',
    featuredPitch: 'Tshikwama tshinwe, modeli 300+ dza frontier — ndila ya vhudzwa ya u shuma OpenAmer',
    fireworksPitch: 'API ya modeli ya u ya ngamunwe — modeli dza frontier dzi vhongwaho nga Fireworks',
    startingSignIn: provider => `U thoma u dzhena kha ${provider}...`,
    verifyingCode: provider => `U netefatsa khoudu yau nga ${provider}...`,
    connectedProvider: provider => `${provider} yo tanganyedzwa`,
    connectedPicking: provider => `${provider} yo tanganyedzwa. U nanga modela ya u thoma...`,
    signInWith: provider => `Dzhena nga ${provider}`,
    openedBrowser: provider => `Ro vhula ${provider} kha burauza yau.`,
    autoBrowser: provider =>
      `Ro vhulula ${provider} kha browser yau. Netifha OpenAmer hone nahone u do vha u khou vha vhutsila — a hu na tshipi ya u kopia kana u paste.`,
    externalPending: provider =>
      `${provider} i ngena nga CLI yayo. Tshimbidza muñwe uyu kha terminal, nahone u vhuwelele u khetha "Ndo ngena":`,
    deviceCodeOpened: provider => `Ro vhulula ${provider} kha browser yau. Ngudza khodo iyi hone:`,
    pro: 'Phuro',
    price: (input, output) => `${input} ya ngena / ${output} ya bva nga Mtok`,
    docs: provider => `ndivho dza ${provider}`
  },
  zones: {
    showHeader: 'Vhonisa mutwe',
    hideHeader: 'Siela mutwe',
    minimize: 'Tshinyanyisa',
    restore: 'Bvisa',
    closeRunningTitle: 'Vala thabe yo shumaho?',
    closeRunningBody:
      'Ndaedzo iyi i sa shuma (kha u tendela maitele a vhone). U vala thabe hu siela — seshini i bva na tshifhinga tshayo na u vhonala hape kha saidibara.',
    closeRunningConfirm: 'Vala thabe',
    closeOthers: 'Vala zwinwe',
    closeToRight: 'Vala vhunzhi ha vhudzieli',
    closeAll: 'Vala zwothe',
    newSessionTab: 'Thabe ya seshini ya tsha',
    dirUp: 'phanda',
    dirDown: 'tlase',
    dirLeft: 'vhuṱavhathu',
    dirRight: 'vhudzieli',
    pluginDisabledBody: 'Tanganya hape kha Setingzwa → Pulaegini u bvisa pheni.',
    editTitle: 'Maitshenziselo',
    editHint: 'Khetha maitshenziselwo, kapa khwiba mapani kha tshifhinga tsha zoni. Klikha nga vhudzieli zoni u bva.',
    reset: 'Vhudzisa',
    templates: 'Themplethe',
    custom: 'Ya vhone',
    newGridLayout: 'Maitshenziselwo ya gridi ya tsha',
    saveCurrentAs: 'Vhulunga tshitanganyiso tshifhinga tshifhinga kha themplethe',
    nameLayoutPlaceholder: 'Fha dzina maitshenziselwo iyi…',
    zoneEditorTitle: 'Mushandukisi wa zoni',
    editorHintPre: 'klikha u bva ·',
    editorHintPost: 'i bvisa mulayo · khwiba kha zoni u xulufhadza · khwiba maṱanzwa a vhathu u shandukisa tshikalo',
    templateColumns: 'Dikholomu',
    templateRows: 'Mitele',
    templateGrid: 'Gridi',
    templatePriority: 'Mveledziso',
    saveApply: 'Vhulunga & shumisa',
    notExpressible: 'zwi tshi vhambedza (pinwheel) — a si vhona u vhumbululwa nga u bviswa ha tshipida',
    split: dir => `Vhumbula ${dir}`,
    move: dir => `Shuma ${dir}`,
    pluginDisabled: pluginId => `Mphulani "${pluginId}" i vhuyela`,
    missingPane: paneId => `Pane i fhira: ${paneId}`,
    deletePreset: name => `Sima ${name}`,
    zoneTag: index => `zoni ${index}`,
    mergeZones: count => `Vhumbula ${count} zoni`,
    customZoneName: count => `Mushumo ${count}-zoni`,
    layoutNamePlaceholder: fallback => `Dzina ḽa nzudzanyo (${fallback})`,
    zoneCount: count => `Zwipiḓa zwa ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'U loda seshini',
      showEarlier: 'Zwivhumbwa zwa u toṱhela',
      loadingResponse: 'OpenAmer i loda mbuelo',
      thinking: 'U pfesesa',
      copy: 'Kopisha',
      refresh: 'Dzhenisa ha tshifhinga tsha',
      moreActions: 'Maitshandzo a vhukuma',
      branchNewChat: 'Mulamu kha ndambo ya tshifhinga tsha',
      dismissError: 'Sula tshaya',
      readAloudFailed: 'U vhala ha vhukuma hu shaya',
      preparingAudio: 'U vhona mavhio...',
      stopReading: 'Tshiya u vhala',
      readAloud: 'Vhala ha vhukuma',
      editMessage: 'Hulisa mbuelo',
      expandMessage: 'Khulisa mbuelo',
      scrollToBottom: 'Rolola kha matshili',
      stop: 'Tshiya',
      restorePrevious: 'Bvisa tshipida tsha u toṱhela',
      restoreCheckpoint: 'Bvisa tshipida',
      restoreFromHere: 'Bvisa tshipida — shumisa ha tshifhinga tsha kha ndivho iyi',
      restoreTitle: 'Bvisa kha tshipida tshili?',
      restoreBody:
        'Zwithu zwoṱhe zwa u bva kha ndivho iyi zwo bviswaho kha ndambo, ndivho i shumisa ha tshifhinga tsha kha ndivho iyi.',
      restoreConfirm: 'Bvisa & shumisa ha tshifhinga tsha',
      restoreNext: 'Bvisa tshipida tsha u landela',
      goForward: 'Ya phambili',
      sendEdited: 'Ruma mbuelo yo hulisiwaho',
      attachingFile: 'U vhambadza…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Ṋamusi, ${time}`,
      yesterday: time => `Mulovha, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Muvhuso wa OpenAmer a si na vhudavhidzani',
      sendFailed: 'A si kone u rumela mbuelo ya u tenda',
      run: 'Shumisa',
      command: 'Mulaedza',
      moreOptions: 'Zwithu zwa vhukuma zwa u tenda',
      allowSession: 'Vhula seshini iyi',
      alwaysAllowMenu: 'Ndi hufhano u vhula…',
      jumpToApproval: 'U tenda a fune',
      reject: 'Kana',
      alwaysTitle: 'Ndi hufhano u vhula mulaedza uyo?',
      alwaysAllow: 'Vhulunga vhathu',
      alwaysDescription: pattern =>
        `Hezwi zwi engedza phetheni ya “${pattern}” kha mutevhe wa thendelo wa tshoṱhe (~/.openamer/config.yaml). OpenAmer a nga tsha dovha a vhudzisa nga ha ndaela dzi fanaho na iyi — kha sesheni iyi kana dziṅwe dza matshelo.`
    },
    clarify: {
      notReady: 'Mbuelo ya u khwinisa a i sa koni',
      gatewayDisconnected: 'Gethi ya OpenAmer a i konektedzi',
      sendFailed: 'A si koni u romela mbuelo ya u khwinisa',
      loadingQuestion: 'U beba mbudziso…',
      other: 'Zwinwe (ou rala mbuelo yavho)',
      placeholder: 'Ou rala mbuelo yavho…',
      skip: 'Tevha',
      skipped: 'Zwa tevhwa',
      continueLabel: 'Qhubeka',
      lateAnswerTip: 'Bhalela mbuelo iyi nga murenzhe wa muṅwe',
      lateAnswerHint: 'Mudzudzisi iyi a i sa linde. Teḓa zwithu u i bhalela nga murenzhe wa muṅwe.',
      lateAnswer: (question, choice) => `Phindulo ya: "${question}" — phindulo yanga: ${choice}`
    },
    tool: {
      code: 'Khoutu',
      copyCode: 'Kopisha khoutu',
      renderingImage: 'U bveledza tshifaniso',
      copyOutput: 'Kopisha mvelelo',
      copyCommand: 'Kopisha mulayo',
      copyContent: 'Kopisha tshigwada',
      copyUrl: 'Kopisha URL',
      copyResults: 'Kopisha mvelelo',
      copyQuery: 'Kopisha mbudziso',
      copyFile: 'Kopisha fayela',
      copyPath: 'Kopisha tshira',
      outputAlt: 'Mvelelo ya tshumelo',
      rawResponse: 'Mbuelo yo sungulaho',
      copyActivity: 'Kopisha mishumo',
      recoveredOne: 'U bva ha tshiteto tsha 1 tsha u shaiwa',
      failedOne: 'Tshiteto 1 tsha shaiwa',
      statusRunning: 'U shumela',
      statusError: 'Tshikadzo',
      statusRecovered: 'Yo bvela',
      statusDone: 'Fhedziwe',
      actions: {
        read: 'Vhalela',
        reading: 'U vhalela',
        opened: 'Vhulungadzwe',
        opening: 'U vhulunga',
        failedToOpen: 'U shaiwa u vhulunga',
        searched: 'Sedzwaho',
        searching: 'U sedza',
        running: 'Rula',
        ranCode: 'Rulile khoveri',
        runningCode: 'Khoveri',
        ran: 'Yo shumiswa'
      },
      titles: {
        list_files: {
          pendingAction: 'U vhala',
          done: 'Faila dzi listwaho',
          pending: 'U lista faila'
        },
        patch: {
          done: 'Faili yo vhumbululwaho',
          pending: 'U vhumbulula faili',
          pendingAction: 'U vhumbulula'
        },
        read_file: {
          done: 'U vhala faili',
          pending: 'U vhala faili',
          pendingAction: 'U vhala'
        },
        search_files: {
          done: 'Faili dzo tewaho',
          pending: 'U tewa faili',
          pendingAction: 'U tewa'
        },
        session_search_recall: {
          done: 'Historia ya sesheni yo tewaho',
          pending: 'U tewa historia ya sesheni',
          pendingAction: 'U tewa'
        },
        terminal: {
          done: 'Khamende yo shumiswaho',
          pending: 'U shumisa khamende',
          pendingAction: 'U shumisa'
        },
        todo: {
          done: 'Zwidzimisa zwo vhumbululwaho',
          pending: 'U vhumbulula zwidzimisa',
          pendingAction: 'U vhumbulula'
        },
        vision_analyze: {
          done: 'Muvhigo wo vhaliwaho',
          pending: 'U vhala muvhigo',
          pendingAction: 'U vhala'
        },
        web_extract: {
          done: 'U vhala pheji ya webhu',
          pending: 'U vhala pheji ya webhu',
          pendingAction: 'U vhala'
        },
        web_search: {
          done: 'Webhu yo tewaho',
          pending: 'U tewa webhu',
          pendingAction: 'U tewa'
        },
        write_file: {
          done: 'Faili yo vhumbululwaho',
          pending: 'U vhumbulula faili',
          pendingAction: 'U vhumbulula'
        },
        browser_click: {
          done: 'Thivhele ya peji',
          pending: 'U thivha thivhele',
          pendingAction: 'U thivha'
        },
        browser_fill: {
          done: 'Fomu i fhisiwaho',
          pending: 'U fhisa fomu',
          pendingAction: 'U fhisa'
        },
        browser_navigate: {
          done: 'Peji i vhulungaho',
          pending: 'U vhulunga peji',
          pendingAction: 'U vhulunga'
        },
        browser_snapshot: {
          done: 'Sinetse ya peji',
          pending: 'U tewa sinetse',
          pendingAction: 'U tewa'
        },
        browser_take_screenshot: {
          done: 'Skrinshothu i tewaho',
          pending: 'U tewa skrinshothu',
          pendingAction: 'U tewa'
        },
        browser_type: {
          done: 'I raliwaho peji',
          pending: 'U rala peji',
          pendingAction: 'U rala'
        },
        clarify: {
          done: 'Ndivho i vhudzwa',
          pending: 'U vhudza ndivho',
          pendingAction: 'U vhudza'
        },
        cronjob: {
          done: 'Mushumo wa Cron',
          pending: 'U bea Cron',
          pendingAction: 'U bea'
        },
        edit_file: {
          done: 'Faila i sedzuluswaho',
          pending: 'U sedzulusa faila',
          pendingAction: 'U sedzulusa'
        },
        execute_code: {
          done: 'Rulile khoveri',
          pending: 'Khoveri',
          pendingAction: 'Khoveri'
        },
        image_generate: {
          done: 'Zwifaniso zwa vhumbwa',
          pending: 'U vhumba zwifaniso',
          pendingAction: 'U vhumba'
        }
      },
      prefixes: {
        browser: 'Brawuza',
        web: 'Webu'
      },
      recoveredMany: count => `Zwo vusuludzwa nga murahu ha maga a ${count} o kundelwaho`,
      failedMany: count => `Maga a ${count} o kundelwa`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `U ṱhoma ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `U ṱhoma ${action.toLowerCase()}`
      }
    }
  },
  install: {
    signIn: 'Ngia',
    enterUrlFirst: 'Isa URL ya gateway kha u thoma.',
    signInIncomplete: 'Fhulungwe ya u ngia i valelwa u bva ha u vhona u fhedzwa.',
    tokenTitle: 'Thokheni ya seshini',
    tokenDesc: 'Bika thokheni ya seshini u bva kha fayela .env ya gateway ya vhukati.',
    pasteSessionToken: 'Bika thokheni ya seshini',
    incompleteSignInTest: 'Ngia kha u thoma u lingisa gateway iyi ya OAuth-gated.',
    incompleteTokenTest: 'Isa thokheni ya seshini kha u thoma u lingisa gateway iyi.',
    testConnection: 'Lingisa vhudavhidzani',
    applyRemote: 'Amba u vhudavhidzana ha tshifhinga tsha vhunzhi',
    backToSetup: 'Nḓila',
    failedTitle: 'U bviswa ha vhupo ha vhunzhi',
    settingUpTitle: 'U vhona OpenAmer Agent',
    finishingTitle: 'U fhedza',
    failedDesc:
      'Nḓila ya u bviswa ha vhupo ha vhunzhi i shaiswa. Kha Windows, zwi nga itea uri OpenAmer CLI na instance ya desktop i vhona i shaya. Thoma zwothe zwine zwa shaya OpenAmer, u bva u lingisa ha tshifhinga tsha vhunzhi. Lingisa zwiṱukiso zwa fhasi na log ya desktop u bva kha transikripiti ya u fhedza.',
    activeDesc:
      'Zwi tshifhinga tsha u bviswa ha vhupo tsha u tevha u tshiṱu tshinwe. Mubvisi wa OpenAmer u bvisa zwine zwa vhuye na u vhona mashini ya wone. U bviswa ha vhunzhi ha u landela ha u tshiṱu tsha u landela ha u bva u shumisa zwiṱukiso zwa u bviswa ha vhupo.',
    fetchingManifest: 'U bvisa manifest ya mubvisi...',
    error: 'Mphephu',
    hideOutput: 'Siela mvelelo ya mubvisi',
    showOutput: 'Onalusa mvelelo ya mubvisi',
    noOutput: 'A hu na mvelelo fhasi.',
    cancelling: 'U khansela...',
    cancelInstall: 'Khansela u bviswa ha vhupo',
    transcriptSaved: 'Transikripiti ya u fhedza i vhonisiwaho kha',
    copiedOutput: 'Zwine zwa kopiwa!',
    copyOutput: 'Kopisa mvelelo',
    reloadRetry: 'Vhudza u lingisa ha tshifhinga tsha vhunzhi',
    stageStates: {
      pending: 'Yo vhilelwaho',
      running: 'Vho instola',
      succeeded: 'Fhedziwe',
      skipped: 'Yo kipisiwaho',
      failed: 'Vhifhaile'
    },
    oneTimeTitle: 'OpenAmer i nga vhoni instolo ya tshifhinga tshinwe',
    installCommand: 'Mulaedzo ya u instola',
    copyCommand: 'Mulaedzo ya u kophiara',
    viewDocs: 'Vhona mafhungo a u instola',
    installTo: 'I do instolwa ku',
    retryAfterRun: 'Ndi a yi shumisa -- tendela ha murahu',
    setupChoiceTitle: 'Vhulunga OpenAmer Desktop',
    setupChoiceDesc:
      'Kongeseta app ino na geyithi ya OpenAmer vha yo shumisa, kana instola OpenAmer local kha khomphyutha ino.',
    connectExistingTitle: 'Kongeseta na OpenAmer yo tou kona',
    connectExistingShort: 'Kongeseta yo tou kona',
    connectExistingDesc:
      'Shumisa backend ya vhukati na thokheni ya seshini kana u nguda kha brouzara. Instolo ya local a i thomi.',
    installLocalTitle: 'Instola OpenAmer local',
    installLocalDesc: 'Dauniloda OpenAmer, vhumba vhupo ha Python ha yone, a u shuma backend kha khomphyutha ino.',
    localStartUnavailable: 'Instolo ya local a i thomi. Thoma ha murahu OpenAmer Desktop a u tendela ha murahu.',
    remoteSetupTitle: 'Kongeseta na OpenAmer yo tou kona',
    remoteSetupDesc:
      'Dzhia URL ya geyithi yavho. OpenAmer Desktop i do linga uri i nga vhoni thokheni kana u nguda kha brouzara.',
    remoteUrlTitle: 'URL ya Geyithi',
    remoteUrlDesc: 'Shumisa URL ya mushumo wa OpenAmer gateway, vhudzulo na https:// ha vha vhukati.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kha u linga u vhona ha geyithi...',
    probeError: 'A si kwashi u fhita geyithi ya OpenAmer iyo.',
    identityProvider: 'mune wa vhupo havho',
    authTitle: 'U vhonwa',
    authSignedIn: 'U nguda kha brouzara fhedziwe.',
    connected: 'Kongesetelwaho',
    unsupportedDesc: platform =>
      `U vhala zwa vhuone ha u thoma ha u vhala a hu athu vha hone kha ${platform}. Vhula Terminal nahone u shumisise command i tevhelaho, u thou vhula hafhu app iyi. U vhula zwa vhuone zwa vhuone zwi do tshipha tshiphila tshi`,
    authNeedsOauth: provider => `Dzhena nga ${provider} u sa athu linga geteweyi iyi.`,
    signInWith: provider => `Dzhena nga ${provider}`,
    testSucceeded: (baseUrl, version) => `Yo tanganyedzwa na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} kha ${total} maga o fhela`,
    currentStage: stage => ` -- zwino: ${stage}`,
    lines: count => `${count} mutevhe${count === 1 ? '' : 's'}`
  },
  prompts: {
    gatewayDisconnected: 'Geithi ya OpenAmer a i konektedzi',
    sudoSendFailed: 'A si kwane u romela phasivhode ya sudo',
    secretSendFailed: 'A si kwane u romela tshilungu',
    sudoTitle: 'Phasivhode ya muvhuseli',
    sudoDesc:
      'OpenAmer inea phasivhode yavho ya sudo u itela u shumisa khamende ya vhukoni. I romelwaho fhedzi kha muhumbuli wavho wa local.',
    sudoPlaceholder: 'phasivhode ya sudo',
    secretTitle: 'Tshilungu tshoneaho',
    secretDesc: 'OpenAmer inea tshivhumbelo u ya phambili.',
    secretPlaceholder: 'tshilungu tsha vhaliu'
  },
  common: {
    apply: 'Tətbiq et',
    back: 'Geri',
    save: 'Yadda saxla',
    saving: 'Yadda saxlanılır…',
    cancel: 'Ləğv et',
    change: 'Shandula',
    choose: 'Seç',
    clear: 'Təmizlə',
    close: 'Bağla',
    collapse: 'Yığ',
    confirm: 'Təsdiqlə',
    connect: ' Qoşul',
    connecting: 'Qoşulur',
    continue: 'Davam et',
    copied: 'Kopyalandı',
    copy: 'Kopa',
    copyFailed: 'Kopyalama uğursuz oldu',
    delete: 'Sil',
    docs: 'Sənədlər',
    done: 'Hazırdır',
    error: 'Vhukhakhi',
    expand: 'Genişləndir',
    failed: 'Uğursuz oldu',
    formatJson: 'JSON formatla',
    free: 'Pulsuz',
    loading: 'Yüklənir…',
    notSet: 'Təyin edilməyib',
    refresh: 'Yenilə',
    remove: 'Kənarlaşdır',
    replace: 'Əvəz et',
    retry: 'Yenidən cəhd et',
    run: 'Tshimbidza',
    send: 'Göndər',
    set: 'Dzudzanya',
    skip: 'Ötür',
    update: 'Khwinifhadza',
    tryHint: term => `“${term}” yoxla`,
    on: 'Açıq',
    off: 'Qapalı'
  },
  fileMenu: {
    revealFinder: 'Finder-də göstər',
    revealExplorer: 'File Explorer-də göstər',
    revealFileManager: 'Qovluğu aç',
    revealInSidebar: 'Fayl ağacında göstər',
    copyPath: 'Yolu kopyala',
    copyRelativePath: 'Nisbi yolu kopyala',
    rename: 'Adını dəyiş…',
    delete: 'Sil',
    renameTitle: 'Adını dəyiş',
    renameLabel: 'Yeni ad',
    deleteTitle: name => `${name} silinsin?`,
    deleteBody: 'O, Zibil qutusuna köçürüləcək — oradan bərpa edə bilərsiniz.',
    pathCopied: 'Yol kopyalandı'
  },
  boot: {
    ready: 'OpenAmer Desktop hazırdır',
    desktopBootFailedWithMessage: message => `Masaüstü yüklənməsi uğursuz oldu: ${message}`,
    steps: {
      connectingGateway: 'Canlı masaüstü şlüzünə qoşulur',
      loadingSettings: 'OpenAmer parametrləri yüklənir',
      loadingSessions: 'Son sessiyalar yüklənir',
      startingDesktopConnection: 'Masaüstü bağlantısı qurulur',
      startingOpenAmerDesktop: 'OpenAmer Desktop başladılır…'
    },
    errors: {
      backgroundExited: 'OpenAmer fon prosesi dayandı.',
      backgroundExitedDuringStartup: 'OpenAmer fon prosesi başladılma zamanı dayandı.',
      backendStopped: 'Backend dayandı',
      desktopBootFailed: 'Masaüstü yüklənməsi uğursuz oldu',
      gatewayConnectionLost: 'Şlüzlə bağlantı kəsildi',
      gatewaySignInRequired: 'Şlüzə giriş tələb olunur',
      ipcBridgeUnavailable: 'Masaüstü IPC körpüsü əlçatmazdır.'
    },
    failure: {
      title: 'OpenAmer yo kundelwa u thoma',
      description:
        'Khoro ya murahu a yo ngo thoma. Lingedzani iṅwe ya nḓila dza u vusulusa dzi re afho fhasi. A hu na tshithu afha tshine tsha thutha nyambedzano kana nzudzanyo dzaṋu.',
      remoteTitle: 'U tea u dzhena kha khoro ya kule',
      remoteDescription:
        'Tshifhinga tshaṋu tsha u shumisa khoro ya kule tsho fhela. Dzhenani hafhu uri ni ṱumane hafhu. A hu na tshithu afha tshine tsha thutha nyambedzano kana nzudzanyo dzaṋu.',
      retry: 'Lingedzani hafhu',
      repairInstall: 'Lugisani u dzhenya',
      useLocalGateway: 'Shumisani khoro ya henefhano',
      gatewaySettings: 'Nzudzanyo dza khoro',
      back: 'Murahu',
      openLogs: 'Vhulani rekhodo',
      repairHint:
        'U lugisa zwi dovha zwa tshimbidza mbekanyamushumo ya u dzhenisa nahone zwi nga dzhia minetse i si gathi kha khomphyutha ntswa.',
      remoteSignInHint: signInLabel =>
        `Zwi bvisa kha dzulo ḽo vhulungwaho ḽa tshiswaswari tsha kule, zwa kona u vula ${signInLabel}. Shumisani khoro ya henefhano uri ni shandukele kha sisiteme ya murahu yo katelwaho.`,
      signOutAndSignIn: 'Bvani ni dovhe ni dzhene',
      remoteFailureHint:
        'Ṱolani URL ya khoro na u dzhena kha Nzudzanyo dza khoro, kana ni shandukele kha khoro ya henefhano.',
      hideRecentLogs: 'Dzumbani rekhodo dza zwino',
      showRecentLogs: 'Sumbedzani rekhodo dza zwino',
      signedInTitle: 'No dzhena',
      signedInMessage: 'Hu khou dovha ha ṱumanywa na khoro ya kule…',
      signInIncompleteTitle: 'U dzhena a hu ngo fhela',
      signInIncompleteMessage: 'Fasiṱere ḽa u dzhena ḽo valiwa khwaṱhisedzo ya vhuṋe i sa athu fhela.',
      signInFailed: 'U dzhena ho kundelwa',
      signInToRemoteGateway: 'Dzhena kha khoro ya kule',
      signInWithProvider: provider => `Dzhena nga ${provider}`,
      identityProvider: 'muṋetshedzi wa vhuṋe haṋu'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `U sumbedza nga sofuthiwee hu khou shuma — ho wanala tshikirini tsha kule (${reason}). U ṱavhanyisa nga GPU ho dzimiwa u thivhela u penya-penya.`
  },
  skills: {
    tabSkills: 'Vhukoni',
    tabToolsets: 'Zwishumiswa',
    tabMcp: 'MCP',
    tabHub: 'Ṱola senthara',
    all: 'Zwoṱhe',
    searchSkills: 'Ṱoḓa vhukoni...',
    searchToolsets: 'Ṱoḓa zwishumiswa...',
    refresh: 'Vusuludza vhukoni',
    refreshing: 'Hu khou vusuludzwa vhukoni',
    loading: 'Hu khou longwa vhukoni...',
    noSkillsTitle: 'A hu na vhukoni ho wanalaho',
    noSkillsDesc: 'Lingedza u bvisisa zwi vhuwene kana kategori ntswa.',
    noToolsetsTitle: 'Ha hu athu vhuwanala toolsets',
    noToolsetsDesc: 'Lingedza u bvisisa nga mafhungudzo a vhuwene.',
    noDescription: 'Huna tshiphambulo.',
    configured: 'Yo londiwa',
    needsKeys: 'Zwi tshi khou lwela khii',
    visionModelHint:
      'Vision i shumisa luvhali lwa model ya u thusa — model yo kona u vhona i nwaywa hone, hu ne vha hu tshi vha hu tshi vhuwanala provider.',
    visionModelLink: 'Khangela vision model kha Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} sete dza zwishumiswa dzo tendelwa`,
    configureToolset: label => `Londa ${label}`,
    toggleToolset: label => `Shintsha vhuimo ha toolset ya ${label}`,
    skillsLoadFailed: 'Skills a athu u londa',
    toolsetsRefreshFailed: 'Toolsets a athu u refresh-wa',
    skillEnabled: 'Skill yo vhulutshelwa',
    skillDisabled: 'Skill yo khutswiwa',
    toolsetEnabled: 'Toolset yo vhulutshelwa',
    toolsetDisabled: 'Toolset yo khutswiwa',
    appliesToNewSessions: name => `${name} i shuma kha dzisesheni ntswa.`,
    failedToUpdate: name => `Zwo shuda u update-a ${name}`,
    sortMostUsed: 'Zwo shumiswaho lutzhi',
    sortAlpha: 'A u swika Z',
    sortMostUsedDesc: '↓ Zwo shumiswaho lutzhi',
    sortLeastUsedAsc: '↑ Zwo shumiswaho lutuku',
    enableAll: 'Vhulutshela zwone',
    disableAll: 'Khutsa zwone',
    disableUnused: 'Thiseka zwi sa shumisiki',
    bulkUpdated: count => `Zwo khwinifhadzwaho ${count} ${count === 1 ? 'item' : 'items'} kha dziseshini ntswa.`,
    bulkNoChange: 'Hazwo ha vhu fanela u shandulwa.',
    usageCount: count => `zwo shumiswa ${count}×`,
    provenance: {
      agent: 'Zwo gudiwa',
      bundled: 'Zwa nga mivhuso',
      hub: 'Tshimiswa'
    },
    emptyNoneFound: noun => `Ha hu vhuwane ${noun}`,
    emptyNothingMatches: query => `Hutsho ha hone ha vhuwane “${query}”.`,
    emptyNoneAvailable: noun => `Ha hu na ${noun} zwo vhalelwaho zwino.`,
    changesApplyNewSessions: 'Shanduluko dzi dzhia sesheni ntswa.',
    skillUpdated: 'Vhuṱali vho vovhedzwa',
    edit: 'Khangula',
    archive: 'Vhala',
    skillArchivedTitle: 'Vhuṱali vho vhalala',
    skillArchivedMessage: 'Zwi nga vuswa nga u shumisa openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sefa kha hub ya vhuṱali',
      search: 'Todisisa',
      searching: 'Hu khou sefwa...',
      connectingHubs: 'Hu khou vhambanyiswa na hub dza vhuṱali...',
      connectedHubs: 'Hub dzwo vhambanyiswa:',
      featured: 'Vhuṱali vhu vha vhu tshiphise',
      landingHint:
        'Sefa kha hub u vhala vhuṱali vhu nga vha vhu vhalelwaho u vha kha index ya official, GitHub, na zwithu zwa tshipida tsha vhathu.',
      noResults: 'Ha hu vhuwane vhuṱali vhu fanaho kha hub.',
      resultCount: (count, ms) => `${count} mvelelo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tshifhinga tsho fhela: ${sources}`,
      installed: 'Zwo vhalelwa',
      install: 'Dzhenisa',
      installing: 'Hu khou vhalelwa...',
      uninstall: 'Bvisa',
      uninstalling: 'Hu khou bviswa...',
      updateAll: 'Vhovhedzo vho vhalelwa',
      updating: 'Hu khou vovhedzwa...',
      preview: 'Mbonalo',
      scan: 'Skena',
      scanning: 'Hu khou skenwa...',
      close: 'Vala',
      files: 'Faila',
      noReadme: 'Vhuṱali vhu ha hu na preview ya SKILL.md.',
      trust: {
        builtin: 'zwa nga mivhuso',
        trusted: 'zwo tshembeka',
        community: 'zwa tshipida tsha vhathu'
      },
      verdictSafe: 'Zwo aluga',
      verdictCaution: 'Kamba',
      verdictDangerous: 'Zwi nga vha zwi nga vha zwi tshinyadza',
      policyAllow: 'U vhalela hu vhovhelwa',
      policyAsk: 'Vhala u thoma u vhalela',
      policyBlock: 'U vhalela ho thivhelwa nga policy',
      findings: count => `${count} tshiwanwa${count === 1 ? '' : 's'}`,
      noFindings: 'Ha hu na zwithu zwa u vha vhuṱali zwo vhuwanala.',
      installStarted: name => `Hu khou vhalelwa ${name}...`,
      uninstallStarted: name => `Hu khou bviswa ${name}...`,
      updateStarted: 'Hu khou vovhedzwa vhuṱali vhu vhalelwaho...',
      actionFailed: 'Tshanduko ya vhuṱali yo shuda',
      actionLog: 'Log ya tshanduko',
      loadFailed: 'Hub ya vhuṱali yo shuda u loda',
      previewFailed: 'Preview ya vhuṱali yo shuda',
      scanFailed: 'Skeno ya u aluga yo shuda',
      searchFailed: 'Sefo la hub lo shuda'
    },
    tabPlugins: 'Plagi',
    searchPlugins: 'Bvumisa plagi...',
    pluginsCount: n => `${n} dziphulagini`,
    pluginsEmptyTitle: 'Ho athu vhuwanala plagi',
    pluginsEmptyDesc: 'Install i nwe kha Git repository i re lethe — plagi dza ejenti dzi shuma musi dzi vhulutshelwa.',
    pluginsNoMatch: 'Hai plagi i vhuwanalaho kha u bvisisa',
    pluginsLoadFailed: 'A zwi athu kona u londa plagi',
    pluginsInstall: 'Isa',
    pluginsInstallOk: name => `Plagi "${name}" yo install-wa`,
    pluginsInstallFailed: 'Install yo shuda',
    pluginsInstallPlaceholder: 'owner/repo kana https://github.com/owner/repo',
    pluginsRescan: 'Sekena hafhu',
    pluginsRescanFailed: 'Rescan yo shuda',
    pluginsStatusDisabled: 'yo khutswiwa',
    pluginsStatusEnabled: 'yo vhulutshelwa',
    pluginsSearchFailed: 'U bvisisa kha GitHub yo shuda',
    pluginsDiscoverAction: query => `Bvisisa kha GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ndaka dzo nangiwaho openamer-plugin ya "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Huna tshithu kha GitHub nga ha "${query}" — u bvisisa hu vhuwana fhedzi repository dzine dza vha na topic ya openamer-plugin, nahone u bvisisa kha GitHub hu na zwivhambanyana. Install owner/repo yo teaho lethe.`,
    pluginsStatusInactive: 'yo vha i sa shume',
    pluginsToggleFailed: 'A zwi athu kona u shintsha vhuimo ha plagi'
  },
  starmap: {
    title: 'Graph ya Memory',
    subtitle: (nodes, clusters) => `${nodes} zwikili kha ${clusters} kategori`,
    close: 'Vala graph ya memory',
    refresh: 'Vhovhedza',
    memory: 'Muhumbulo',
    filterAll: 'Zwothe',
    filterUsed: 'Zwo shumiswa',
    filterLearned: 'Zwo gudiwa',
    viewGraph: 'Gerafu',
    loadFailed: 'A lugu vhutsila ha memory graph',
    loading: 'Lu lavhanywa…',
    emptyTitle: 'Ha hu na tshinwe tsho gudiwa',
    emptyDesc: 'OpenAmer i tshi vhala vhutsila na zwikumbulo zwa mushumo wau, zwi vha zwi tshi vhona hafha.',
    share: 'Kanyisa map',
    shareHint:
      'Kopiya khodo u itela u kanyisa map iyi, kana u paste i itela u i load. I vha na layout fhedzi, hu si zwikumbulo kana vhutsila hwau.',
    shareTitle: 'Tshumisela / isa muvhigo',
    sharePlaceholder: 'Paste khodo ya map…',
    copy: 'Kopiya khodo ya map',
    copied: 'Zwo kopiywa!',
    importMap: 'Import map',
    importBtn: 'Loda',
    importEmpty: 'Paste khodo ya map u itela u i load.',
    importSuccess: nodes => `Ho load-wa map ine ya vha na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'map yo import-waho',
    resetToMine: 'Huvuyela kha map yanga'
  },
  agents: {
    close: 'Vala agents',
    title: 'Bveledza muri',
    subtitle: 'Tshivhumbeo tsha live subagent tsha turn iyi.',
    emptyTitle: 'Ha hu na live subagents',
    emptyDesc:
      'Hu tshi vha na turn ine ya vha i tshi delegation mushumo, child agents zwi sumbedza vhudzhia hazwo hafha.',
    running: 'Lu khou shuma',
    failed: 'Zwo shuda',
    done: 'Zwo fhela',
    streaming: 'Lu khou stream-a',
    files: 'Failasi',
    moreFiles: count => `+${count} failasi dzo vha hone`,
    delegation: index => `U isa matshilo ${index}`,
    workers: count => `${count} vhashumi`,
    workersActive: count => `${count} zwi shumaho`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} zwi shumaho`,
    failedCount: count => `${count} zwo kundelwa`,
    toolsCount: count => `${count} zwishumiswa`,
    filesCount: count => `${count} mafaela`,
    updatedAgo: age => `zwo update-wa ${age}`,
    ageNow: 'zwino',
    ageSeconds: seconds => `${seconds}s yo fhela`,
    ageMinutes: minutes => `${minutes} miniti murahu`,
    ageHours: hours => `${hours} awara murahu`,
    ageDays: days => `${days} duvha murahu`,
    durationSeconds: seconds => `${seconds} sekondo`,
    durationMinutes: (minutes, seconds) => `${minutes} miniti ${seconds} sekondo`,
    tokens: value => `${value} ditokheni`
  },
  messaging: {
    search: 'Serecha mitshelo...',
    loading: 'Hu khou load-wa messaging platforms...',
    loadFailed: 'Messaging platforms dzi shuda u load-wa',
    states: {
      connected: 'Yo vhambanyana',
      connecting: 'Hu khou vhambanyana',
      disabled: 'Zwo tshikafhadzwa',
      fatal: 'Vhukhakhi',
      gateway_stopped: 'Messaging gateway yo imiswa',
      not_configured: 'Hu tea u set-up-wa',
      pending_restart: 'Hu tea u restart-wa',
      retrying: 'Hu khou vhuya',
      startup_failed: 'Startup yo shuda'
    },
    unknown: 'Hai vhuikwi',
    hintPendingRestart: 'Restart-a gateway u bva kha status bar u itela u vha na tshivhutshelwa tshi retshe.',
    hintGatewayStopped: 'Start-a gateway u bva kha status bar u itela u vhambanyana.',
    credentialsSet: 'Credentials dzi set-iwaho',
    needsSetup: 'Hu tea u set-up-wa',
    gatewayStopped: 'Messaging gateway yo imiswa',
    getCredentials: 'Wana credentials dzau',
    openSetupGuide: 'Vula guide ya setup',
    required: 'Zwi tea',
    recommended: 'Zwi khomendedwa',
    advanced: count => `Zwa vhuya (${count})`,
    noTokenNeeded:
      'Platifomu iyi ai kopi token hafhu. Shuma nga ndila ya u set-up i re nga luhala, nahone u i vhumbadza fhasi.',
    enabled: 'Yo tendelwa',
    disabled: 'Zwo thivhelwa',
    unsavedChanges: 'Zwithu zwi vha zwi songo hifhiwa',
    saving: 'Hu khou hifhiwa...',
    saveChanges: 'Hifha zwithu',
    saved: 'Zwo hifhiwa',
    replaceValue: 'Athusa thutho ya zwino',
    openDocs: 'Vula dzokumenti',
    clearField: key => `Ahulula ${key}`,
    enableAria: name => `Vhumbadza ${name}`,
    disableAria: name => `Kunda ${name}`,
    platformEnabled: name => `${name} yo tendelwa`,
    platformDisabled: name => `${name} yo thivhelwa`,
    restartToApply: 'Tshintsho ili li vha li shuma musi gateway yo vhuya u thoma.',
    setupSaved: name => `Mavhekanyele a ${name} o vhulungwa`,
    restartToReconnect: 'Zwithu zwa vhuya u thoma musi gateway yo vhuya u thoma.',
    keyCleared: key => `${key} yo bviswa`,
    setupUpdated: name => `Mavhekanyele a ${name} o khwiniswa.`,
    failedUpdate: name => `Zwo shuda u update-a ${name}`,
    failedSave: name => `Zwo shuda u hifha ${name}`,
    failedClear: key => `Zwo shuda u ahulula ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Sika bot nga @BotFather, nahone u paste-a token ye ya u nika.',
        placeholder: 'Paste-a Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'User ID-zhi dza Telegram dze vha dzi tshi vhovhelwa',
        help: 'Zwi khou khonvhiswa. ID-zhi dza nomboro dzi vhumbadzwaho nga koma u bva kha @userinfobot. Musi zwi tshi vha zwo shuda, muthu vhukati na vhukati a nga DM-a bot yau.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya phuroksi',
        help: 'Zwi tshi khou thivhelwa Telegram kha nethivhukhu.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokeni ya bot',
        help: 'Sika application kha Discord Developer Portal, u vha na bot, nahone u paste-a token yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'User ID-zhi dza Discord dze vha dzi tshi vhovhelwa',
        help: 'Zwi khou khonvhiswa. User ID-zhi dza Discord dzi vhumbadzwaho nga koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Tshifanyiso tsha u pfulusa',
        help: 'u thoma, zwoṱhe, kana u kunda.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vhovhela vha Discord vhoṱhe',
        help: 'Zwa u thoma fhedzi. Musi zwi tshi vha zwavhudi, muthu vhukati na vhukati a nga DM-a bot u songo vha na allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya chaneli ya hayo',
        help: 'Tshanneli he bot i tumela kha yone melaudzo (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Dzina la home channel',
        help: 'Dzina la u vhonala la home channel kha logz na status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vhovhela vha iMessage vhoṱhe',
        help: 'Musi zwi tshi vha zwavhudi, siela BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vhovhela vha Mattermost vhoṱhe'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Tshanela ya hayani'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vhovhela vha QQ vhoṱhe'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Tshanela ya hayani ya QQ',
        help: 'Tshanneli ya u thoma kana group ya u tumela cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Dzina la QQ home channel'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tokeni ya bot ya Slack',
        help: 'Shuma nga bot token u bva kha OAuth & Permissions musi u tshi vha u installa Slack app yau.',
        placeholder: 'Paste-a Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Shuma nga app-level token ye ya vha i tshi khou thivhelwa Socket Mode.',
        placeholder: 'Paste-a Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'User ID-zhi dza Slack dze vha dzi tshi vhovhelwa',
        help: 'Zwi khou khonvhiswa. User ID-zhi dza Slack dzi vhumbadzwaho nga koma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User ID-zhi dze vha dzi tshi vhovhelwa',
        help: 'Zwi khou khonvhiswa. User ID-zhi dza Mattermost dzi vhumbadzwaho nga koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya server ya hayani',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya u swikelela'
      },
      MATRIX_USER_ID: {
        label: 'ID ya mushumisi wa bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'User ID-zhi dza Matrix dze vha dzi tshi vhovhelwa',
        help: 'Zwi khou khonvhiswa. User ID-zhi dzi vhumbadzwaho nga koma kha fomu ya @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya bridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge ya signal-cli ya REST i shumaho.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomboro ya luṱingo',
        help: 'Nomboro yo ṅwaliswaho kha bridge ya signal-cli yavho.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Vhashumisi vha Signal vho tendelwaho',
        help: 'Zwo themendelwaho. Zwidodombedzwa zwa Signal zwo khethululwaho nga khoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Tendelani bhiriji ya WhatsApp',
        help: 'Zwo vhewaho nga u ita zwiṋe nga tshivhuledzisi tshiri fhasi. Tshiyani tsho ralo u sa ita tshithu, ngauri a ni tshi ḓivha arali ni tshi tshi ṱoḓa.'
      },
      WHATSAPP_MODE: {
        label: 'Modo ya bhiriji'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Vhashumisi vha WhatsApp vho tendelwaho',
        help: 'Zwo themendelwaho. Nomboro dza foni kana ma-ID a WhatsApp o khethululwaho nga khoma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Ṱoḓani mawebhook...',
    loading: 'Mawebhook a khou dzheniswa...',
    loadFailed: 'Mawebhook o kundelwa u dzheniswa',
    subscriptions: (count: number) => `Zwidzheniswa (${count})`,
    hint: 'Tshanduko dza zwidzheniswa dzi khou vhuyedzwa nga u ṱavhanya musi mutshimbili wa u ṱanganedza wo no shuma. Zwidzheniswa zwo sa tendelwaho zwi hanedza zwiitwa zwi dzaho.',
    empty: 'A hu athu vha na maṅwalisele a webhook.',
    disabledTitle: 'Mugamuchisi wa webhook o thivhelwa',
    disabledBody:
      'Ma webhook ndi phulatifomo yawo ya gateway. Tendelani afha u ṱanganedza zwiitwa zwa HTTP zwi dzaho; ma channel a chat a ṱoḍea fhedzi musi maṅwalisele a tshi isa kha Telegram, Discord, Slack, kana muṅwe channel.',
    enable: 'Tendela webhooks',
    enabling: 'U tendela...',
    enabled: (name: string) => `Zwo tendelwa: "${name}"`,
    disabled: (name: string) => `Zwo thivhelwa: "${name}"`,
    enableRow: 'Tendela',
    disableRow: 'Thivhela',
    delete: 'Thutha',
    deleting: 'U thutha...',
    deleted: 'Webhook yo thuthiwa.',
    deleteTitle: 'Fhela webhook',
    deleteDescPrefix: 'Iri ri tshumisa tshifhinga ',
    deleteDescSuffix: ' . Iri ri sa nga vhuyela.',
    deleteFailed: (name: string) => `U fhira u fhela "${name}"`,
    toggleFailed: (name: string) => `U fhira u vhudisa "${name}"`,
    newSubscription: 'Muvhumbulo wa u bvelela',
    restarting: 'Gateway i vhuyela...',
    restartNeeded: 'Webhooks dzi vhuya, asi gateway i tshi khou dzhia vhuyela musi u vhona receiver.',
    restartGateway: 'Vhuyela gateway',
    restartingGateway: 'Vhuyela...',
    restartFailed: (detail: string) => `Gateway vhuyela fhira${detail}`,
    enabledRestarting: 'Webhooks vhuya; gateway i vhuyela...',
    all: '(zwoṱhe)',
    deliverOnly: 'tumbulani fela',
    createdTitle: 'Uvhulwane u humbaho',
    createdSecretHint: 'Kopesa tshifhinga khou — tshifhinga tsha u vhona khou tsha u humbaho.',
    webhookUrl: 'URL ya Webhook',
    secretOnce: 'Tshifhinga (tshifhinga tsha u vhona khou)',
    done: 'U humbaho',
    fieldName: 'Zwiṱa',
    fieldNamePlaceholder: 'sengwe. github-push',
    fieldDescription: 'Tshifhinga',
    fieldDescriptionPlaceholder: 'U vhona u shumisa webhook (zwiṱa)',
    fieldEvents: 'Zwiṱa',
    fieldEventsPlaceholder: 'tshithuphuli tsha koma, sala fhasi u no takala zwothe',
    fieldSkills: 'Zwikili',
    fieldSkillsPlaceholder: 'maina a vhushavhi tshithuphuli tsha koma (si swaneli)',
    fieldDeliver: 'Ndululo kha',
    fieldDeliverOnly: 'Ndululo payload fhedzi',
    fieldPrompt: 'Tshivhudzo',
    fieldPromptPlaceholder: 'Maitele a muṋedi xa webhook iyi i bva (si swaneli)',
    nameRequired: 'Zwine zwa maina a swaneli',
    create: 'Vhumba',
    creating: 'Vhumbwa...',
    created: 'Vhumbiwaho',
    createFailed: (detail: string) => `U vhumba ha vhulelwe: ${detail}`,
    copy: 'Kopitsha',
    deliverOptions: {
      log: 'Lugero',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili',
      github_comment: 'Mbuelo ya GitHub'
    }
  },
  cron: {
    close: 'Vala cron',
    title: 'Mishumo yo tanganyelwaho',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Lola mishumo ya cron...',
    loading: 'U bvisa mishumo ya cron...',
    states: {
      enabled: 'yo vhuedzwaho',
      scheduled: 'yo tanganyelwaho',
      running: 'ino shumela',
      paused: 'yo khomisiwaho',
      disabled: 'yo imisiwaho',
      error: 'vhuṱshai',
      completed: 'yo fhedziswaho'
    },
    deliveryLabels: {
      local: 'Desikhitopu iyi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili'
    },
    scheduleLabels: {
      daily: 'Duvha nga duvha',
      weekdays: 'Duvha ḽa vhuvhili',
      weekly: 'Vhuvhili nga vhuvhili',
      monthly: 'Nwedzi nga nwedzi',
      hourly: 'Ura nga ura',
      'every-15-minutes': 'Nga mimunithi ya 15',
      custom: 'Nga ndila yo fhambanaho'
    },
    scheduleHints: {
      daily: 'Nga ḓuvha ḽiṅwe na ḽiṅwe nga 9:00 matshelo',
      weekdays: 'Muvhuro u swika Ḽavhuṱanu nga 9:00 matshelo',
      weekly: 'Muvhuro muṅwe na muṅwe nga 9:00 matshelo',
      monthly: 'Ḓuvha ḽa u thoma ḽa ṅwedzi muṅwe na muṅwe nga 9:00 matshelo',
      hourly: 'Nga u thoma ha awara iṅwe na iṅwe',
      'every-15-minutes': 'Nga miniti dza 15 dzoṅwe na dzoṅwe',
      custom: 'Cron syntax kana luambo lwa mvelo'
    },
    days: {
      '0': 'Sonto',
      '1': 'Musumbuluwo',
      '2': 'Ḽavhuvhili',
      '3': 'Ḽavhuraru',
      '4': 'Ḽavhuṋa',
      '5': 'Ḽavhuṱanu',
      '6': 'Mugivhela',
      '7': 'Sonto'
    },
    dayFallback: value => `duvha ${value}`,
    everyDayAt: time => `Duvha ḽiṅwe na ḽiṅwe nga ${time}`,
    weekdaysAt: time => `Matshelo a vhege nga ${time}`,
    everyDayOfWeekAt: (day, time) => `Nga ${day} inwe na inwe nga ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Nga nwedzi nga duvha ${dayOfMonth} nga ${time}`,
    topOfHour: 'Nga u thoma ha awara inwe na inwe',
    everyHourAt: minute => `Awara inwe na inwe nga :${minute}`,
    newCron: 'Cron ntsha',
    emptyDescNew:
      'Rulanya phrompthi uri i shume nga muvhango wa cron. OpenAmer i do i shuma nahone i ise mvelelo kha fhethu hune wa khetha.',
    emptyDescSearch: 'Linga nyakisiso yo pharalalanaho.',
    emptyTitleNew: 'A hu athu vha na mishumo yo rulanyiswaho.',
    emptyTitleSearch: 'A hu na zwi fanaho.',
    last: 'Ya u fhedzisela:',
    next: 'I tevhelaho:',
    noRuns: 'A hu athu vha na mitshimbilo',
    manage: 'Langa',
    showRuns: 'Sumbedza mitshimbilo',
    hideRuns: 'Fhisa mitshimbilo',
    runHistory: 'Mutevhe wa mitshimbilo',
    actionsFor: title => `Zwiito zwa ${title}`,
    actionsTitle: 'Zwiito zwa mushumo wa Cron',
    resume: 'Thoma hafhu Cron',
    pause: 'Fumudza Cron',
    resumeTitle: 'Thoma hafhu',
    pauseTitle: 'Fumudza',
    triggerNow: 'Thoma zwino',
    edit: 'Lugisani cron',
    deleteTitle: 'Thuthani mushumo wa cron?',
    deleteDescPrefix: 'Hei i ḓo thutha ',
    deleteDescSuffix: ' nga tshifhinga tshoṱhe. I ḓo ima u shuma nga u ṱavhanya.',
    deleting: 'I khou thutha...',
    resumed: 'Cron yo thoma hafhu',
    paused: 'Cron yo imiswa',
    triggered: 'Cron yo thomiwa',
    deleted: 'Cron yo thuthiwa',
    created: 'Cron yo sikiwa',
    updated: 'Cron yo khwinifhadzwa',
    failedLoad: 'Ho kundelwa u ḽa mishumo ya cron',
    failedUpdate: 'Ho kundelwa u khwinifhadza mushumo wa cron',
    failedTrigger: 'Ho kundelwa u tshimbidza mushumo wa cron',
    failedDelete: 'Ho kundelwa u phumula mushumo wa cron',
    failedSave: 'Ho kundelwa u vhulunga mushumo wa cron',
    editTitle: 'U shandula mushumo wa cron',
    createTitle: 'Mushumo mutsva wa cron',
    editDesc:
      'Khwinifhadzani tshifhinga, milayo, kana tshilitshi tsha u isa. Tshanduko dzi shuma kha u tshimbidza ku tevhelaho.',
    createDesc:
      'Rulani milayo uri i tshimbile nga u iṱa. Shumisani syntax ya cron kana maipfi a mveledziso a nga u ralo "minithi dzoṱhe dza 15".',
    nameLabel: 'Dzina',
    namePlaceholder: 'Muvhigo wa matshelo',
    promptLabel: 'Milayo',
    promptPlaceholder: 'Pfufhifhadzani mishumo ya Slack ine ndo sa i vhala, ni nthumele 5 dza ntha nga imeili...',
    frequencyLabel: 'Mukowothe',
    deliverLabel: 'Netshedza kha',
    deliverNeedsHomeChannel: 'Vhea tshanela ya hayani u thoma',
    modelLabel: 'Mudelo',
    modelDefault: 'Mudelo wa u thoma (wa tshilimbani)',
    customScheduleLabel: 'Tshedyule yo itelwaho',
    customPlaceholder: '0 9 * * * kana maduvha a mushumo nga 9am',
    customHint:
      'Tshivhalo tsha Cron, kana mitala ya mafhungo u fana na "nga awara inwe na inwe" kana "maduvha a mushumo nga 9am".',
    optional: 'Zwi sa kombetshedzwi',
    promptRequired: 'Tshivhudziso tshi a kombetshedzwa.',
    promptScheduleRequired: 'Tshivhudziso na tshedyule zwi a kombetshedzwa.',
    scheduleRequired: 'Tshedyule i a kombetshedzwa.',
    scriptOnlyEditHint: 'Mushumo wa skripte fhedzi (a hu na AI prompt). ID ya mushumo:',
    saveChanges: 'Vhulunga tshanduko',
    createAction: 'Sika cron',
    tabs: {
      jobs: 'Mishumo',
      blueprints: 'Maburiphrinte'
    },
    blueprints: {
      tab: 'Maburiphrinte',
      startFrom: 'Thoma kha',
      custom: 'Nga uṱo',
      subtitle: 'Mishumo ya automathiki yo no itwa',
      dialogDesc: 'Dzadzisa mafhungo nahone u i rindele.',
      scheduleIt: 'I rindele',
      scheduling: 'I khou rindelwa...',
      scheduled: 'Phulani yo dzudzanywaho',
      loading: 'U khou loda dziphulani...',
      failedLoad: 'Ho kundelwa u loda dziphulani',
      emptyTitle: 'A huna dziphulani dzi wanalaho',
      emptyDesc: 'A huna dziphulani dza otomesheni dzi wanalaho kha murahu wa sisiteme iyi.'
    },
    runOk: 'Ndi zwone',
    runFailed: 'Zwo kundelwa'
  },
  artifacts: {
    search: 'Sosa zwithu zwo itwaho...',
    refresh: 'Vusuludza zwithu zwo itwaho',
    refreshing: 'U khou vusuludza zwithu zwo itwaho',
    indexing: 'U indeksa zwithu zwo itwaho zwa sesheni ya zwino',
    tabAll: 'Zwoṱhe',
    tabImages: 'Zwifanyiso',
    tabFiles: 'Mafaela',
    tabLinks: 'Makhadelo',
    noArtifactsTitle: 'A hu na zwishumiswa zwo fhatuwaho',
    noArtifactsDesc: 'Mifaniso na mafhungo a fayela a do vhona kha nḓa seshini dzi bveledza.',
    failedLoad: 'Zwishumiswa zwa fhela u vhuvha',
    openFailed: 'U vhuvha kwa fhela',
    itemsImage: 'zwifanyiso',
    itemsLink: 'makhadelo',
    itemsFile: 'fayela',
    itemsGeneric: 'zwishumiswa',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ya ${total}`,
    goToPage: (itemLabel, page) => `Ya kha ${itemLabel} pheshe ${page}`,
    colTitleLink: 'Taitara ya khadelo',
    colTitleFile: 'Dzina',
    colTitleDefault: 'Taitara / Dzina',
    colLocationLink: 'URL',
    colLocationFile: 'Nḓila',
    colLocationDefault: 'Vhupo',
    colSession: 'Sesheni',
    kindImage: 'tshwifanyiso',
    kindFile: 'fayela',
    kindLink: 'khadelo',
    chat: 'Vhudavhidzani',
    copyUrl: 'Kopisha URL',
    copyPath: 'Kopisha nḓila'
  },
  composer: {
    message: 'Mulaedza',
    wakingProfile: profile => `U vhuka ${profile}…`,
    placeholderStarting: 'U thoma OpenAmer...',
    placeholderReconnecting: 'U khou vhuelwa hafhu na OpenAmer…',
    placeholderFollowUp: 'Rumela muvhigo wa u landela',
    newSessionPlaceholders: [
      'Ri khou fha mini?',
      'Netshedza OpenAmer mushumo',
      'U khou humbula mini?',
      'Talutshedza zwine u zwi toda',
      'Ri fanela u ita mini?',
      'Vhudzisa tshothe',
      'Thoma nga tshipikwa'
    ],
    followUpPlaceholders: [
      'Rumela muvhigo wa u landela',
      'Engedza muvhigo',
      'Nthuthuwedza khumbelo',
      'Ndi mini tshi tevhelaho?',
      'Bvela phambili',
      'Zwi ise kule',
      'Lulamisa kana u bvela phambili'
    ],
    startVoice: 'Thoma mbulano ya ipfi',
    queueMessage: 'Vhea mulaedza',
    steer: 'Lulamisa u shuma ha zwino',
    stop: 'Ima',
    send: 'Rumela',
    speaking: 'U amba',
    transcribing: 'U ṅwala ipfi',
    thinking: 'U humbula',
    muted: 'Ho fhiswa',
    listening: 'U thetshelesa',
    muteMic: 'Fhisa maikrofone',
    unmuteMic: 'Vhula maikrofone',
    stopListening: 'Litsha u thetshelesa ni tume',
    stopShort: 'Litsha',
    endConversation: 'Fhelisa muvhigo wa ipfi',
    endShort: 'Fhelisa',
    stopDictation: 'Litsha u ṅwala nga ipfi',
    transcribingDictation: 'U ṅwala zwo bulwaho',
    voiceDictation: 'U ṅwala nga ipfi',
    speakReplies: 'Vhala phindulo nga ipfi',
    stopSpeakingReplies: 'Vhuya u kufhula zvifhune vhukuma',
    lookupLoading: 'Kufhula…',
    lookupNoMatches: 'Ari ndi zwoṱhe.',
    lookupTry: 'Fhela',
    lookupOr: 'ne',
    commonCommands: 'Mafhungo a u ṱuṱuwedza',
    hotkeys: 'Mafhungo a u ṱuṱuwedza',
    helpFooter: 'U vhula paneli ya u ṱuṱuwedza · backspace u vhula',
    commandDescs: {
      '/help': 'Mafhungo a u ṱuṱuwedza + hotkeys',
      '/clear': 'Vhuya tshifhinga tsha u ṱuṱuwedza',
      '/resume': 'Vhuya tshifhinga tsha u ṱuṱuwedza tsha u ṱuṱuwedza',
      '/details': 'Vhuya tshifhinga tsha u ṱuṱuwedza tsha u ṱuṱuwedza',
      '/copy': 'kopisha tsho nangiwaho kana mulaedza wa muthusa wa u fhedza',
      '/quit': 'bva kha OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'sumbelela faela, foloda, URL, git',
      'composer.slash': 'phalete ya ndaela dza slash',
      'composer.help': 'thusedzo iyi ya u ṱavhanya (tshifha u vala)',
      'composer.sendNewline': 'rumela · Shift+Enter u ita mutalelo mutsva',
      'composer.sendQueued': 'rumela tshifhinga tshitevhelaho tsho lindaho',
      'keybinds.openPanel': 'zwiṱaluli zhoṱhe zwa kibodo',
      'composer.cancel': 'vala popover · kanselela mutshimbilo',
      'composer.history': 'tshintsha popover / histori'
    },
    attachUrlTitle: 'Nambatela URL',
    attachUrlDesc: 'OpenAmer i ḓo loda siaṱari nahone i ḓo tshi katela sa muhumbulo wa tshifhinga itshi.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Katela URL yoṱhe, kha tsumbo ',
    attach: 'Namathela',
    queued: count => `${count} Yo lindelwa`,
    queuedPaused: count => `${count} Yo lindelwa — yo imiswa`,
    attachmentOnly: 'Mulaedza wa tshinamathelo fhedzi',
    emptyTurn: 'Mulaedza u si na tshithu',
    attachments: count => `${count} tshinamathelo${count === 1 ? '' : 's'}`,
    editingInComposer: 'U shandula kha fhethu ha u nwala',
    editingQueuedInComposer: 'U shandula mulaedza wo lindelwaho kha fhethu ha u nwala',
    queueEdit: 'Shandula',
    queueSendNext: 'I tevhelaho',
    queueSend: 'Ruma',
    queueDelete: 'Hulisa',
    queueResume: 'Tshimbila hafhu',
    queueResumeTip: 'Yo vha vhaidziwa nga Stop — tshimbisela u ruma zwi vhaidziwaho',
    queueStuckTitle: 'Mmeseji yo vhaidziwa ayo rumiwa',
    queueStuckBody:
      'Tshifhinga yo vhaidziwa yo vha i tshi khou vhaidza u ruma. Yo vha i tshi khou vhaidziwa — edza u i ruma hafhu.',
    previewUnavailable: 'Tshifanyiso a thi khou vha hone',
    previewLabel: label => `Mbonalelo ${label}`,
    couldNotPreview: label => `A no kona u sumbedza ${label}`,
    removeAttachment: label => `Bvisa ${label}`,
    dictating: 'Khuu vha khou amba',
    preparingAudio: 'Khuu vha khou lugisela mutshini wa mivhumbulo',
    speakingResponse: 'Khuu vha khou amba phindulo',
    readingAloud: 'Khuu vha khou vhala nga loudi',
    themeSuggestions: 'Zwi sumbedzaho zwa thimu ya desktop',
    noMatchingThemes: 'Ha hu na thimu dzo linganaho.',
    themeTryPre: 'Edza ',
    themeTryPost: '.',
    attachLabel: 'Nambedza',
    files: 'Failasi…',
    folder: 'Folada…',
    images: 'Zwifanyiso…',
    pasteImage: 'Nambedza tshifanyiso',
    url: 'URL…',
    promptSnippets: 'Zwi vhalaho zwa prompt…',
    tipPre: 'Tshivhumbeo: nwala ',
    tipPost: 'u sumbedza failasi zwi tshi khou vhala.',
    snippetsTitle: 'Zwi vhalaho zwa prompt',
    snippetsDesc: 'Khangela prompt ya u thoma u i vhaidza kha composer.',
    dropFiles: 'Wisa failasi u zwi nambedza',
    dropSession: 'Wisa u vhambanya chat iyi',
    snippets: {
      codeReview: {
        label: 'U vhala khodo',
        description:
          'Vhala tshivhambanyo tsha zwino u vhona zwi tshi khou vhaidza, zwi tshi khou vhaidza zwa edge cases, na test dzo shunya.',
        text: 'Nga vhuenzeli vhu vhalele zwi tshi khou vhaidza, zwi tshi khou vhaidza, na test dzo shunya.'
      },
      implementationPlan: {
        label: 'Plan ya u vhaidza',
        description: 'Lutha ndila ya u shuma u thoma u vhaidza khodo uri diff i vhe i tshi khou vhaidza.',
        text: 'Nga vhuenzeli vhu vhalele plan yo vhaidza ya u shuma u thoma u vhaidza khodo.'
      },
      explainThis: {
        label: 'Tlutshelisa hezwi',
        description: 'Sumbedza ndila ye khodo yo khethiwaho i shuma ngayo nahone u sumbedza failasi dza ndeme.',
        text: 'Nga vhuenzeli vhu vhalele ndila ye hezwi ha shuma ngayo nahone u sumbedza failasi dza ndeme.'
      }
    },
    promptLab: {
      title: 'Labora ya Prompt',
      description: 'Tindzela, tula nga ha mavundu, kana isa prompt dzi nga wena.',
      searchPlaceholder: 'Tula prompt',
      saved: 'Prompt dzi a tshiḱangwa',
      savedEmpty: 'A ku na prompt dzi a tshiḱangwa hafi',
      topicsTitle: 'Mavundu',
      showLess: 'Tombisa ntsongo',
      showMore: 'Tombisa nḓungu',
      filterAll: 'Hinkwwo',
      filterCore: 'OpenAmer',
      filterOwn: 'Ya mina',
      empty: 'A ku na prompt o tshwanelana',
      emptyHint: 'Kha uta topic oṋa kana u hlaye tindzela.',
      newPrompt: 'Prompt ntshwa',
      newPromptTitle: 'Musoro',
      newPromptBody: 'Text ya prompt i na [placeholders]',
      savePrompt: 'Sika prompt',
      cancelPrompt: 'Hetsa',
      bookmark: 'Bukumu prompt',
      unsavePrompt: 'Sesula bukumu',
      removePrompt: 'Dela prompt',
      suggestedByCore: 'Yo khutshwa nga OpenAmer',
      createdByYou: 'Yo ṱangiwa nga wena',
      insertHint: 'Klikha prompt u isa kana composer',
      topics: {
        analyze: 'Anayaza',
        ask: 'Vbudisa',
        assist: 'Ṋaidisa',
        followUp: 'Tambela',
        code: 'Khoda',
        create: 'ṱanga',
        edit: 'Lalisa',
        learn: 'Dzhuda',
        optimize: 'Kagoma',
        personalize: 'Ipersona',
        prepare: 'Lulamisela',
        troubleshoot: 'Kopola'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Dzudza nkato yo AI na nkato ya vhuene [purpose]: matimba, maḓuvha a hovhela, na hure method e ḽangi hokwa case.',
          title: 'Dzudza AI na nkato ya vhuene'
        },
        'compare-options': {
          body: 'Bula matimba na maḓuvha a [Option A] na [Option B] ya [project] hofhela milangana, u vhika hokwa e yi ṱangisela.',
          title: 'Timbula makhato A na B'
        },
        'compare-history': {
          body: 'Dzudza hure [projects or approaches] a tshila [time range], u humula mali a a raha a swika namuntlha.',
          title: 'Dzudza ntsefu ya kale'
        },
        'summarize-differences': {
          body: 'Kopana maḓuvha o key a [tool 1] na [tool 2] ya [use case] tshitaḽo: nḓila, nkho, tshimo, vhaka.',
          title: 'Kopana maḓuvha a tholodo'
        },
        'root-cause': {
          body: 'Kopola [symptom] u agana muthangwa na maḓuvha a sekhafu. U tshi tshila ndzila, ṱangisa nḓila yo tika hokwa e ka ḽangi.',
          title: 'Agana muthangwa na tanda'
        },
        'measure-claim': {
          body: 'Nthembo ya mine ndi [claim]. ṱangisa ndila yo tima hokwa e ka tika kana e ka pfumela, u tima hiqe u ṱanga noma.',
          title: 'Sundula nthembo ku ndila'
        },
        'clarify-scope': {
          body: 'Uya u tshila [task], ndi vbudise milongo ya vhumbeli hinkwato leyi a nga swichela nyandla.',
          title: 'Hlamusa u le haka'
        },
        'challenge-assumptions': {
          body: 'Tsaya makhonavho ote hula ote a hulela nga [area]. Marka hune ho ya vhuthwiha na hune ho nga ntho nga so.',
          title: 'Tombelela makhonavho a a funengwa'
        },
        'whats-missing': {
          body: 'Hiki ho tshi hovha hiku [goal] ya hula? Nanga luvhiki lwa vhutshila, lwa vhuthwiha, lwa maḓaka na lwa ku funa lipho nga ndwandho.',
          title: 'Hiki ho tshi hovha'
        },
        'decision-record': {
          body: 'Sika kambodo kotshili ka [decision]: mafuno, makhonavho a a hulwa, ote a hulwa, maḓara, na hiku ho ka hafana.',
          title: 'Sika kambodo'
        },
        'second-opinion': {
          body: 'Tshimbela u na mufuni yo hana ya [plan or code]. U ka ha tika hiku ho tshi hafana, na hiku ho nga ntse ho hana?',
          title: 'Wana mufuni yo wa ntho'
        },
        'plan-my-day': {
          body: 'Hulisa vhiko o ho shuma kha projekithi hili hi ya vhaḓaka, u hula maṋwe a maṋwe a ndi tika vhiki hili, na mbila yotodwa.',
          title: 'Hula vhiki yami'
        },
        'summarize-thread': {
          body: 'Hula pfumelela hili: makhonavho a a hulwa, mivvula ho tshi kavha, na hiku ho tshi nga ha. Ika hili ka hauḓa ya maḓaka a 150.',
          title: 'Hula mutheki hili'
        },
        'draft-reply': {
          body: 'Sika karabo ya [message] hi ya lizwi lami: kotshili, ya vhuthwiha, ho nga na titho. Nanga ntho ntho o ndi tshi kefula kwa vhone.',
          title: 'Sika karabo'
        },
        checklist: {
          body: 'Hula [goal] u ya vha leni la mabodo, u na nga nḓila yo vhuthwiha ntho ntho, hiku ho nga na ntho e ya vhuthwihwa.',
          title: 'Hula hili u vha leni la mabodo'
        },
        'meeting-notes': {
          body: 'Hula maḓaka a hili u vha mabodo a tika, u na mutangi na nḓila, u hula hiku ho tshi nga ha.',
          title: 'Maḓaka u vha tika'
        },
        'resume-work': {
          body: 'Vha boimo bya projekithi hili u ndombele ndi hiku hini ra tima, hiku ho ya vhuthwiha, na nḓila ntho.',
          title: 'Tima hokwalaho ra tima'
        },
        'find-open-todos': {
          body: 'Tshimbela projekithi hili u funa TODO, FIXME na magede a code a o sa feta, u hulisa hi ya vhunduka nga a tshi bviswa.',
          title: 'Funa mafuno a o sa feta'
        },
        'recap-session': {
          body: 'Hula ntho ya maḓaka a [topic]: hiku ho tshi chinja, hiku ho nga ho tshi riwa fuku, na hiku ho tshi kefula vhutshila.',
          title: 'Hula ntho ya maḓaka'
        },
        'catch-up-changes': {
          body: 'Ndi honyela hiku ho tshi chinja kha repo hili tshimo [date or commit], u hula maḓara a ku tika na a ku hula code na a ku ruluka.',
          title: 'Landelela ndiwo'
        },
        'restore-context': {
          body: 'Haka kontext ya mine ya [task] u bava na maodha: hana i do, i tshi kundwa, na hini i nga tika.',
          title: 'Tsikena kontext ya mine'
        },
        'code-review': {
          body: 'Hleka ndiko yo tshi haka swakha ya tika, maedge a o tshimbulwa na maedza a o nga si kundwa. Reporta u tika hana i humbela, u tika na fayili na mutheme.',
          title: 'Hleka ya code'
        },
        'implementation-plan': {
          body: 'Wanda phambili ya u haka code: mafayili, ndlela ya ndiko, tshikama, na hana nthu ilu ilu i kundwa.',
          title: 'Phambili ya u haka'
        },
        'explain-this': {
          body: 'Hlamusa hana i shaka u tika na mafayili a ma key: entry point, data flow, na tshemu tshi sa tsongo.',
          title: 'Hlamusa code iyi'
        },
        'write-tests': {
          body: 'Wanda maedza a o nga si kundwa, u kaha na o tshi fa hafu. Runa awo u tika na u ponetsa.',
          title: 'Wanda maedza o nga si kundwa'
        },
        'find-bug': {
          body: 'Wana hini [symptom] i humbela. Haka mbono wa tshila, u tika kana u laya nga ndila yo kundwa, u fana nga hao u shaka code.',
          title: 'Wana bug'
        },
        'tighten-diff': {
          body: 'Nganetela ndiko iyi kana ya muthe wa ma diff a o nga lulama. Wanda hana o nga tika u sa shaka na hini.',
          title: 'Tana diff i nga na muthe'
        },
        'scaffold-feature': {
          body: 'Haka [feature] u tika u fika: data model, entry point, maedza na ma docs. Bolelela fayili ilu ilu u haka.',
          title: 'Haka tshimo'
        },
        'write-readme': {
          body: 'Wanda README ya projeki iyi: hana i do, hana u runa, hana u kundwa hana i shaka, na mawu a i tshi ka.',
          title: 'Wanda README'
        },
        'api-endpoint': {
          body: 'Laya endpoint ya [resource]: route, validation, ma case a error na edza kwa case. Landelela ma patterns a o tshi nga.',
          title: 'Laya endpoint'
        },
        'ui-component': {
          body: 'Haka [component] u tika na primitives a o tshi nga: ma state a loading, empty, error na full, na keyboard access.',
          title: 'Haka UI component'
        },
        'sample-data': {
          body: 'Haka data ya mfanakato ya [entity]: mitaladza 20 e i ponetsa ma edge case a UI e fanele u tika.',
          title: 'Kamba datha ya tshembidzo'
        },
        'rename-across': {
          body: 'Thintha [old name] iye [new name] hinkwonyo yei yi shumiswa, ku na tests, docs na config. Tshi nyika liodzi phanda kana u edit.',
          title: 'Thintha kana codebase hinkwonyo'
        },
        'extract-function': {
          body: 'Kuma [block] kana mutlango o tshi nganzwidzo, u na test. Bula mafuno a nga te hana, u ndise mpfhumulo wa ha yi.',
          title: 'Kuma mutlango'
        },
        'migrate-api': {
          body: 'Verha [call site] kana [new API]. Nyika mafuno o a hana a re na ma difere nthi, u funengutya o a nga te hana.',
          title: 'Verha kana API ntshwa'
        },
        'update-deps': {
          body: 'Kunika [dependency] kana version ntshwa o i funengutya, kombela checks, u ndise o ho bira na diff o ho lulamisile.',
          title: 'Kunika dependencies'
        },
        'format-pass': {
          body: 'Kombela formatter kana [path] kana commit nga ha ri, hiku xo tika tshi nga ha te hana dzi nga te hana. Pfumula ha diff ndi formatter furi.',
          title: 'Kushumisa formatter furi'
        },
        'tour-codebase': {
          body: 'Ndi nika kaya ya u tala codebase iyi: mafile a ma nga ta nga e na ma ita a ma funengutya, hi ya nga ha yi, u na muthe wa nthi.',
          title: 'Kaya codebase'
        },
        'teach-concept': {
          body: 'Kundisa [concept] u ya eka na [related thing] o ndzi tshi n know, u na nk example yo shumiswa na trap yo nga.',
          title: 'Kundisa concept'
        },
        'trace-dataflow': {
          body: 'Landela [value] u ya eka hokwa yi nga ta eka kona yi tshi beulwa. Nda ha nthi hinkwonyo hi file na mutlango.',
          title: 'Landela kana datha'
        },
        'quiz-me': {
          body: 'Kundavha [topic] u na mibvunzo ya nga ha raha, mawana a nga ha tambula, u ndise o ndzi nga ha yi.',
          title: 'Kundavha'
        },
        'reading-list': {
          body: 'Ndi nika liodzi dya u tala [topic]: dithuthi dya ha nga eka, hi ya nga ha yi, u na ha i funengutya na ha i nga funengutyi.',
          title: 'Kutana liodzi dya u tala'
        },
        'profile-hotpath': {
          body: 'Kuprofaila [path or function] u na nda ha mafo a ma nga eka a ma nga ha raha, hi ya nga ha yi. U nga tsakele hiku kana kudziva.',
          title: 'Kuprofaila path ya hisa'
        },
        'reduce-tokens': {
          body: 'Dudula mali ya token ya [prompt or request] ha ya nga ha eka, u nga latelangi mafunyo a ma nga eka a ma funengutya. Tshi nyika ya nga eka na ya ndzhila.',
          title: 'Kudzula mali ya token'
        },
        'cache-plan': {
          body: 'Disainelani kheshe ya [call]: khi, u fheliswa, khombo ya data yo fhelaho tshifhinga na muteo une wa sumbedza uri mubulo wa data yo fhelaho tshifhinga a u koni u bvelela.',
          title: 'Vusa cache'
        },
        'query-tuning': {
          body: 'Ita [query] vhukati nahone sumbedza plan phanda na murahu. Arali plan i sa shanduke, amba hone vha tshirele.',
          title: 'Lungisa query'
        },
        'bundle-size': {
          body: 'Tlutshelela zwo ita uri [bundle] i gole nga [size] nahone u i bvisela shango u sa shandulusa mashando. Sumbedza phinyano ya size.',
          title: 'Fhungudza bundle'
        },
        'set-tone': {
          body: 'U bva zwino pfula nga [tone, tsumbo: u vha na vhuuphi nahone u vha muvhutshelani]. Kodhi na commits zwi shale nga English.',
          title: 'Setta tone'
        },
        'set-format': {
          body: 'Pfula nga phindulo phanda, nahone u landisela nga mitshe miraru ya u thusa. Hu nga vhe na u thoma, hu nga vhe na u phetha.',
          title: 'Setta fomu ya phindulo'
        },
        'define-boundaries': {
          body: 'Hulutshelwa milayo iyi ra projekiti iyi: vha [ita izwi], vha sa [ite izwi]. I shumisani u sa vhudzise hafhu.',
          title: 'Define-a zwo tea na zwo sa teayi'
        },
        'remember-context': {
          body: 'Vhumbulula izwi sa context: [fact]. I shumisani kha seshoni dza vhumatshelo u sa vhudzise.',
          title: 'Hulutshelwa context iyi'
        },
        'explain-my-style': {
          body: 'Vhalani mela dza vhumatshelo nahone vha vhavha nḓila ine nda shuma ngayo nga phointhi tshi five, nahone vha ambe zwo tea u shandula u itela u vha na nḓila iyi.',
          title: 'Vhalani style yanga'
        },
        'release-checklist': {
          body: 'Ngalani checklist ya release ya [version]: zwo vhumbululwa, zwo thumelwa, zwo tshetshelwa, na trigger ya rollback.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Ngalani plan ya migration ya [change]: thulungo ya dzikondo, zwo shuma kavhili nga vhukati, na nḓila ya u vhumbulula tshiphiri tshiṅwe na tshiṅwe.',
          title: 'Plan ya migration'
        },
        'test-plan': {
          body: 'Ngalani plan ya test ya [feature]: mikhwa ine ya vha na ndeme, test imuṅwe kha imuṅwe, na ine na vha na u ngala phanda.',
          title: 'Plan ya test'
        },
        'risk-register': {
          body: 'Litshelani mirisiko ya [plan] nga u vha na vhukati, impact na signal ya u thoma ine ya vha i phala.',
          title: 'Register ya mirisiko'
        },
        'rollback-plan': {
          body: 'Ngalani plan ya rollback ya [change]: dzikondo dzo teaho dza u vhuya, data ine ya tea u vhulungwa, na nḓila ya u sumbedza uri rollback yo shuma.',
          title: 'Plan ya rollback'
        },
        'debug-repro': {
          body: 'Vha visa ndilawo nṋithi ya [bug] u tombonise gore e a tika. Ha ku vuli kulamula nyika e si nga si tshembelela.',
          title: 'Vha visa ndilawo'
        },
        'read-stacktrace': {
          body: 'Vha wala ndilawo ya stack, vha bulula furemu ya u thoma e ya rina, u vha bulula gore nyika ya code e a ri ki e byeni.',
          title: 'Vha wala ndilawo ya stack'
        },
        'flaky-test': {
          body: 'Vha wana hafuna [test] e hlangahlanga: ndi nḽo, nyika yo gundidzika kana mafuno? Vha rapula tombodoro, vha lamula mfuno.',
          title: 'Vha tame ndingo e hlangahlanga'
        },
        'env-diff': {
          body: 'Kotana mafuno e [thing] e a shuma na eo e a tika: makhonotso, masede, maribodo, dumiswa.',
          title: 'Kotana mafuno'
        },
        'recover-state': {
          body: 'Nyika iyi ya bvhapukana: [symptom]. Vha lava gore na ho tshelwa, vha yi kopolola, vha lamula nga nḽo ṱaḽo nga ṱaḽo e o te humbula.',
          title: 'Vha lava nyika e ya bvhapukana'
        }
      }
    }
  },
  menu: {
    file: 'Faili',
    view: 'Vhonelelo',
    agent: 'Muimeleli',
    help: 'Thuso',
    newSession: 'Seshani ntswa',
    settings: 'Zwilendisi',
    sidebar: 'Saitibari',
    fileBrowser: 'Muvhali wa faili',
    layoutEditor: 'Mureditori wa leyaoutu',
    skills: 'Zwikili',
    cron: 'Mishumo yo ralohelaho',
    profiles: 'Dzifrofaila',
    agents: 'Vhaagente',
    artifacts: 'Zwibveledzwa',
    keybinds: 'Zwifhungudzo zwa khibodi',
    about: 'Nga ha OpenAmer',
    search: 'Todani',
    language: 'Lulimi',
    theme: 'Thimu',
    themeLight: 'Tshivhaswa',
    themeDark: 'Tshifhifhi',
    themeSystem: 'Sisiteme'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Mushumeli wa OpenAmer o zwino.',
          'Ndi mini tshi tshi itelwaho namusi?',
          'Thoma hufha.',
          'Mushumo wavho, thikhedzo ṋwe inwe.',
          'Ndi zwino arali vhone ni zwino.'
        ],
        bodies: [
          'Bvuma mbudziso, bea phupho, kana ni naledze kha repo. Ndi nga u vhala koudu, shumisa zwishumiswa, u thusa u bveledza.',
          'Sialela mushumo nga mazwi avho. Ndi do khetha zwishumiswa zwavhudi, vhalutsha ndingo yanga, u lingisela nga ha tshifhinga tsha vhupo.',
          'Isa tshiaido tsha faila, tshifhinga tsha u vhuyela, kana pfunzo ya u tovha. Ndi do sedzulusa, vha tshenzhemo maitele a vhufhatu, u vhulunga zwithu zwi sa pfi.',
          'Sedzulusa repo, vhumbula mafaila, shumisa matshiko, vhula PRs. Ndiudze thikho ndi do shumisela mishumo ya masheeni.',
          'Bhala mushumo, mbudziso, kana tshipida. Ndi khou khumbula tshifhinga, vha tshivhidze zwivhumbi zwanga, u ema u bvuma arali ndi sa zwi zwi.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ri tshi khou ita tshifhinga tsha?',
          '*stretches* ri tshi khou ita kodhi, nya',
          'mrrp! tshifhinga tsha vhuṱhuni tsha vhuṱhuni',
          'tshifhinga tsha vhuṱhuni, tshifhinga tsha vhuṱhuni',
          'nyaaa~ OpenAmer ri tshi khou ita tshifhinga'
        ],
        bodies: [
          'beka fayela, khou ya kha bugi, kana u ntsha repo. ndi do khou lwa mavhuvhuso a vhifhauri u bva kha tshitwa na u sala na dzafho dza vhunzhi, nyan~',
          'vhalutsha tshumelo. ndi do vhambadza, vhuvhura, na u vhona PR yavho. khathutshelo - ndi do kuma imports dza vhunzhi!',
          'mpa ndeme na ndi do ya nayo kha khoudebeisi. u vhala, u vhambadza, u shumisa - zwithu hothe na mulenzhe u vhukuma.',
          'beka tshikhaladzo kana mulayo. ndi do debugela sa u lwa: nga vhunzhi, nga vhukuma, na u vhukuma ha zwinwe zwa u vhukuma.',
          'vhudza mafhungo a ndi do vhala mafayela avho, u shumisa mavhuvhuso avho, na u lala kha tshitwa tshavho na komiti ya vhunzhi.'
        ]
      },
      concise: {
        headlines: ['Ndi lingile.', 'Ndi khou linda tshivhumbi', 'Ya.', 'Ndi khou linda', 'Muvheo wavho'],
        bodies: [
          'Vhalutsha tshumelo. Ndi do yi ita.',
          'Beka koude, zwikhaladzo, kana ndeme. Mbuelo dza fhasi, vhambadzo vha vhukuma.',
          'Buza. Ndi do vhala mafayela, u shumisa mavhuvhuso, u isa phaetjhe. A si zwivhumbi zwa vhunzhi.',
          'Mure wa u tee ndi vhone. Ndi do fhatarisa fhethu ha vhudi.',
          'Mulaedza, buvhiselo, kana tshia fayela. Ndi do vhona zwithu zwo tshi sala.'
        ]
      },
      creative: {
        headlines: [
          'Repo ya vhunzhi, khousa ya u linda',
          'Khanvhasi ya vhutshilo, khompayila ya u fhisa',
          'A re ite zwithu',
          'Fayela ya vhutshilo, zwiṱukiso zwa vhutshilo',
          'Muvhuyi u vhiwaho kha phaetjhe'
        ],
        bodies: [
          'Ndi do itela mini? Beka muṱakalo, tshumelo yo vhambadzwaho, kana ndoto. Ndi do i vhumbela tshivhumbeo.',
          'Mpha tshilidzi - tshumelo, u vhambadza, kana phurothotaipi ya vhukuma - na ndi do i vhumbela koude yo shumiswaho.',
          'Vhalutsha zwithu zwo sa vhoni. Ndi do bvisa mavhuvhuso, mafayela, na API dza u vha na drafuti ya u shumiswa.',
          'Isa maitele, a si spekhi. Ri kona u phurothotaipa nga vhukuma, u vhambadza ha madekwana, na u rwala haṱhu ha vhukuma kha maṱanzhe.',
          'Ndivhadze uri o lwa mini. Ndi do vhambadza zwiṱukiso, u teka tshipida, na u sala na komiti ya vhunzhi.'
        ]
      },
      helpful: {
        headlines: [
          'Ndi lingile ha u linga',
          'Ndi nga ku thusa mini namuhla?',
          'A re qale',
          'Ndivhadze uri o do takala mini',
          'Ndaa, OpenAmer ndi hone'
        ],
        bodies: [
          'Buza ndi u vhula repo, u shumisa mavhuvhuso, u vhona bugi, kana u vhumbela PR. Ndi do ya na vho kha maitele.',
          'Ndivhudze fayela, beka tshikhaladzo, kana vhalutsha uri o ita mini. Ndi do ya nayo kha ipfi.',
          'Zwivhumbi: vhona dzafho langa, shumisa seiti ya mavhuvhuso, kana vhalutsha tshumelo tshino. Buza zwithu zvhothe nga koude yavho.',
          'Ndi kona u vhambadza mafayela, u shumisa maṱeṱe, u lola kha web, na u ya na vho kha bugi dza vhukuma. Vhalutsha fhethu tshumelo.',
          'Abelana na tshia repo kana buvhiselo u qala. Mbuelo yanga i a vhonalala na i linganela na mafayela a ndi a thoma.'
        ]
      },
      hype: {
        headlines: [
          'A YA KHA KHA! NDI LINGILE UKU SHIPA!',
          'OPENAMER KHA INTHANETE. NDI KHOU ṰOḒA TSHIGWADA.',
          'Seshini ya vhutshilo, W dza vhunzhi',
          'KHAKHA U DIRIWE',
          'Ndi lingile. Ndi lingile kha khulu. Ndi lingile zwavhuḓi.'
        ],
        bodies: [
          'Beka bugi yoo, repo yoo, muṱakalo wa vhukuma - NDI LOCKED IN. Dzafho dza vhunzhi. Mavhuvhuso a vhudzi. NGA HA MANI.',
          'Beka tshumelo yavho na u vhona ndi khou koka. Mafayela a vhaliwaho, mavhuvhuso a shumisiwaho, PR dza vhuliwaho - a thi do lora namuhla, mufunzi.',
          'Isa bugi ya vhukuma kha vhukuma. Ndi do vhala, vhambadza, vhuvhura, komiti sa u sa vha na u bva kha moya. A YA KHA KHA.',
          'Vhalutsha tshumelo. Ndi do ya nga vhukuma kha mafayela, u vhulaha mavhuvhuso a vhifhauri, na u sala na komiti ya SLAPS. Ya ya ya.',
          'Tayipho ya vhunzhi kana refactor ya khulu - a vhoni. Namuhla ndi khou shipa koude ya vhunzhi. Vhudza tshumelo a re SHUMELE.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndi lingile u thusa! (^_^)',
          'openamer-chan ndi hone! <3',
          'a re koude vhukati!! :3',
          'ndi khou linda tshifhiwa tshavho~',
          'ndi lingile na u farwa! (>.<)'
        ],
        bodies: [
          'beka bugi kana tshia fayela ndi do i vhona nga u fhisa. mavhuvhuso, dzafho, PRs - zwithu hothe na ndeme ya vhukuma! *sparkle*',
          'ndivhadze uri o ita mini! ndi vha na refactors, thusi dza vhunzhi, na repo dza vhukuma zwavhuḓi (>w<)',
          'bvisa tshikhaladzo, ndeme, kana folda yothe. ndi do i vhona nga u fhisa na u vha na u rudo luvhili na muhumbulo wa komiti ya vhunzhi!',
          'tshumelo ṋwe kwa ṋwe, ya itiwaho nga vhunzhi! ndi kona u shumisa mavhuvhuso, u vhambadza mafayela, na u itela repo yavho i vhe na vhuthihi ha tshifhinga tshino <3',
          'vhuya kana beka tshitwa tsha stack! a si tshumelo yo vhunzhi, a si repo ya vhukuma. ri do i vhambadza vhukati!'
        ]
      },
      noir: {
        headlines: [
          'Repo ya vhunzhi, madekwana a vhunzhi a vhula',
          'Khesa i a penya. Na nṋe ndi a penya.',
          'OpenAmer. Mupfumbudzi wa khoudu.',
          'Vhusiku ho dzikaho, mbudziso yo vuleaho',
          'A huna mulandu muṱuku nga maanḓa'
        ],
        bodies: [
          'Ndivhudzani zwine zwa sa shume. Ndi ḓo vhala faela, nda ṱoḓa tswayo dza vhukhakhi, nda sia diff kha desiki nga matsheloni.',
          'Ni na vhukhakhi. Nṋe ndi na u sa fhela nungo na terminal. Mmbudzeni nga ha mulandu, ndi ḓo u shuma u swika u tshi amba.',
          'Nambatedzani stack trace, faela ine ya humbulelwa, na ṱhalutshedzo ya u sa vha hone. Ndi vhala vhukati ha maipfi, nda vhuya na ngoho.',
          'Vhukhakhi vhuṅwe na vhuṅwe vhu sia nḓila. Nṋe niṋe khophasi na mafhungo a u thoma - ndi ḓo tevhela nḓila, nda lugisa, nda vala faela.',
          'Tshinyolo, segfault, kana vhuvha hoṱhe ha sisṱeme ho tshinyalaho - nṋeṋe dzhii makiyi. Ndi ḓo vhuya na dzitesto dzi shumaho zwavhuḓi.'
        ]
      },
      philosopher: {
        headlines: [
          'U khouda ndi u vhudzisa. Vhudzisani.',
          'Muvhisi u vhona, vhathu vhane vha khou vha',
          'Sungani na tshifhinga tsha tshifhinga',
          'Funga kodhi, bva u vhona',
          'Repo ya sa fhulwaho ha khou vha na tshifhinga'
        ],
        bodies: [
          'Ndi tshifhinga tsha u vhona? Funga tshifhinga, na ri fhulwaho tshifhinga tsha tshifhinga, tshifhinga tsha tshifhinga, na tshifhinga tsha tshifhinga.',
          'Bugi lwoṱhe ndi tshifhinga tsha u vhona. Fhela tshifhinga tsha u vhona; ndi khou vhona, khou vhona, na khou vhona tshifhinga - na tshifhinga tsha u vhona.',
          'Ndi khou vhona u vhona, kana u vhona? Ndi khou vhona na tshifhinga tsha u vhona, khou vhona, na khou vhona na tshifhinga tsha u vhona.',
          'Funga tshifhinga tsha u vhona. Ndi khou vhona na tshifhinga tsha u vhona, tshifhinga tsha u vhona, na tshifhinga tsha u vhona, na khou vhona tshifhinga tsha u vhona.',
          'Fhela tshifhinga tsha u vhona, tshifhinga tsha u vhona, kana tshifhinga tsha u vhona. Ndi khou vhona tshifhinga tsha u vhona, khou vhona, na khou vhona tshifhinga tsha u vhona.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Khou vha na tshifhinga tsha u vhona repo',
          'OpenAmer kha tshifhinga tsha u vhona, arrr',
          "Ndi tshifhinga tsha u vhona, cap'n?",
          'Nanga dza zwikepe dzi dzulaho, kiibodo i lugela',
          'Yo ho! Ndi khou lindela ndaela'
        ],
        bodies: [
          'Bulani tshithu tshine na tshi ṱoḓa—bug, tshifhinga tshiswa, kana mulingo u ofhisanaho—ndi ḓo tshi tevhela, khonani. Phambano ndi lupfumo.',
          'Nongedzani kha mepe (khoudu), ndi ḓo lugisa tshikepe, nda lidza zwihulu (milingo), nda ita PR yo kunaho.',
          'Ṅwalani vhukhakhi kana pulane, iwe tshigevhenga. Ndi ḓo tevhela stack trace nda vhuya na lupfumo: milingo yo ṱaḓaho.',
          'Mmbudzeni hune X ya sumbedza hone. Ndi a vhala, u dzudzanya na u ita commit nga nḓila ya mushumo wa vhukuma, arrr.',
          'Nṋetseni bug, nḓila ya repo, kana muhumbulo u songo ḓoweleaho. Ndi ḓo tswa kha ḽiṅwalo nda vhuya na khoudu ine ya shuma.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndi khou humbela, ni na mushumo ufhio?',
          'Thetshelesani! OpenAmer yo lugela',
          'Hu na mafhungo afhio kha repository yaṋu?',
          'Tshiteidzhi tsho dzudzanywa, cursor i khou bvenya',
          'Ambani, ndi ḓo ita'
        ],
        bodies: [
          'Vhuya na phuphu, faili, kana thivhelo ya u lingedza, nahone ndi do i lungisa nga vhutsila na u vha na vhukoni.',
          'Nda khou vhudza khodo ine ya u vha na thaidzo. Ndi do i vhala, u i luvhadza, nahone u bveledza thivhelo ine ya vha khwine.',
          'Nda khou vha na stack trace kana zwi vhumbululwa zwa u luvhadza. Ndi do vhala faili, u lingedza, nahone u vhudza nga ndila yo lungaho.',
          'Vhudza zwiitea zwa u',
          'Tshivhumbeo tsha u vhudza tshaaa lwa u vha na vhukoni. Ndi vhala, ndi luvhadza, ndi commit-a - nahone ndi shiya history yo tshekha.'
        ]
      },
      surfer: {
        headlines: [
          'Heu mufunwa, hugo i vhifha?',
          'Zwithu zwo luga, hu konadza u khoda',
          'Ndi khou lindela kha prompt',
          'Ndi takala u thusa, mufunwa',
          'Tshifhinga tsho vha, cursor i khou phaphatha'
        ],
        bodies: [
          'Anza faili, phuphu, kana stack trace - ndi do i lungisa. Diffs dzo luga, thivhelo dzo vha green, hu athu u vha na thaidzo.',
          'Paste-a path ya repo kana phuphu ine ya u vha na thaidzo. Ri do dzhena, ri lungise, ri bve. Zwi honala.',
          'Ndi vhudze nyimele: nyengedzo, u vhuyedza khoudu, u lugisa nga u ṱavhanya. Ndi do ita milingo, ndi rumela tshilugiso, ndi tshi dzula fhasi, mukalaha.',
          'Vhukhakhi vhukulu? Vhukhakhi vhuṱuku ha u ṅwala? U ṅwala hafhu hoṱhe? Ndi sumbedze fhedzi. Ndi do shuma na khoudu; iwe dzula fhasi na dzikomiti dzi takadzaho.',
          'Vhidza mushumo, ri thome. Ndi do vhala, ndi shandukise, ndi ite milingo, ndi siye komiti i oma u fhira u londa ha matsheloni.'
        ]
      },
      teacher: {
        headlines: [
          'Kilasi ḽo thoma',
          'Ri do guda mini ṋamusi?',
          'Ndi lugelile u ni sumbedza nḓila',
          'Tisa mbudziso',
          'Ri thome nga zwithoma'
        ],
        bodies: [
          'Vhudzisa nga faela, muhumbulo, kana vhukhakhi. Ndi do ṱalutshedza uri ndi ngani, hu si fhedzi tshilugiso, ndi sumbedze tsumbo yo itwaho.',
          'Namela khoudu u itela u sedzuluswa, vhukhakhi u itela u bviswa, kana muhumbulo u itela u ṱalutshedzwa. Ndi do ni livhisa nga luthihi nga luthihi.',
          'Ndi ṋetshedze thaidzo. Ndi do i khaṱula nga zwipiga, ndi ṱalutshedze tshinwe na tshinwe, ndi ni siye ni tshi kona u tandulula iṅwe yoṱhe ni noṱhe.',
          'Ri do vhala khoudu vhoṱhe, ri wane tshivhangi tsha musi, ri fhaṱe muhumbulo une wa nga shumiswa hafhu tshifhinga tshilaho.',
          'Nangani tshifhinga kana u dzula snippet. U fanela tshifhinga, diagram, na ma prompt a u shumisa.'
        ]
      },
      technical: {
        headlines: [
          'Shell i dzula. U fanela input.',
          'Loop ya Agent i vhuya.',
          'I vhuya u shumisa.',
          'Stdin i vhuya.',
          'Tools i vhuya.'
        ],
        bodies: [
          'Nangani tshifhinga tsha repo, test i vhuya, kana stack trace. Tools: fs, git, exec, search, patch, http.',
          'Tsendela prompt u vhuya tool calls. U fanela multi-file edits, test runs, git ops, na web fetches.',
          'Nangani tshifhinga. Ndi fanela plan, call tools, u vhuya output. Logs i vhuya inline; diffs i vhuya pre-apply.',
          'U fanela natural language kana structured commands. Flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Nanga tshifhinga; ndi fanela diffs na output ya test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu i vhuya u hewp!',
          'OpenAmer u a thetshelesa',
          '*mipfa miṱuku ya kibodo*',
          'Kha ri lugise zwithu vheṱhe!',
          'Ndi lindela ndaela yau!'
        ],
        bodies: [
          'Namathisa faele ine ya vha na bug kana tshipikwa~ ndi ḓo vhala, lugisa, na u linga, zwoṱhe na zwifanyiso zwiṱuku zwa tshanda kha diff owo',
          'Ndi vhudze mushumo, hu sa vha na ndavha uri u muṱuku kangafu~ ndi pembela ma-commit o kunakala na refactor dza vhulenda, nyuu~',
          'Wisa mulaedza wau wa vhukhakhi fano! Ndi ḓo wana tshivhangi, ndi tshi lugise, ndi siye test suite i takaho nga murahu anga owo',
          'Ndi ṋetse path ya repo kana buggo ndi ḓo i ṱhogomela uwu. Ndi fhalala kha khoudu i vhihaho, ndi na vhulenda kha iwe~',
          'Ndi a kona u linga, u shandukisa faele, na u vula ma-PR a u sedzwa. Vhudza ipfi fhedzi, khonani uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ndi mini zwine ra zwi shuma ṅwedzi?',
        'U humbula mini?',
        'OpenAmer i fanela u sedza mini?',
        'Ri thome ngafhi?',
        'Nthihi i ṱoḍa ṱhogomelo?'
      ],
      bodies: [
        'Rumela phosho, burotshi, pulani kana muhumbulo wo sa fhelelanga. Ndi ḓo sedza tshifaruwa tsha khodi nda tshi ita mugga u tevhelaho wo khwathaho.',
        'Ḓisa khodi, mbudziso kana tshipiḓa tsho imaho. Ndi ḓo sedza tshiimo phanda ha u ita tshanduko.',
        'Rumela mushumo, nḓila i kundaho kana pulani i sa fhelelanga. Ndi ḓo thusa u i ita nyito.',
        'Ḓisa thaidzo, tshipikwa kana faele. Ndi ḓo sedza u thoma na u ita mugga u tevhelaho wo khwathaho.',
        'Rumela tshiimo tshine na tsho. Ndi ḓo thusa u tshi ita pulani kana u tshi lugisa.'
      ]
    },
    personaMode: {
      headlines: [
        'Mudo wa ${label} u khou shuma. Ri shume kha mini?',
        '${label} OpenAmer i ṱoḍa u vhona mini?',
        'Mudo wa ${label} wo luga.',
        '${label} OpenAmer i fanela u shuma kha mini?',
        'Ri fanela u thoma ngafhi?'
      ],
      bodies: [
        'Rumela mushumo, faela, kana muhumbulo wo sa fheleledzwa. Ndi do shumisa ipfi lavho lo lugisedzwaho, ndi tshi ita uri mushumo u vhe wo disendeka kha repo iyi.',
        'Tisa mvelelo kana tshipiga tsho farwaho. Ndi do dzudzanyela kha vhuthu havho ho lugisedzwaho.',
        'Rumela thaidzo, faela, kana muhumbulo. Ndi do tevhela vhuthu havho he vha lugisedza.',
        'Vhea mushumo afha. Ndi do ita uri mushumo u vhe wo disendeka kha repo.',
        'Ndi nee mvelelo ndi do fhindula nga mufuda wa ${label}.'
      ]
    }
  }
})
