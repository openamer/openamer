import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// za — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const za = defineLocale({
  boot: {
    failure: {
      signInIncompleteTitle: 'Dengjlu mbouj caez',
      signInIncompleteMessage: 'Conh dengjlu ganj le gonq yiemzcingq caengz sat.',
      signInFailed: 'Dengjlu satbai',
      signInToRemoteGateway: 'Dengjlu haeuj gvanjgwz gyae',
      identityProvider: 'cangh hawj sienfaenh mwngz',
      title: 'OpenAmer mbouj ndaej hwnj.',
      description:
        'Ganghguei laeng mbouj hwnj. Sawq ndeu ndaw buh gouq laj neix. Giz neix mbouj cawz vah mwngz roxnaeuz sezdingh mwngz.',
      remoteTitle: 'Aek dengjluz ganghguei gyae.',
      remoteDescription:
        'Hoiqva ganghguei gyae mwngz gvaq lo. Dengjluz lij daeuj lienz dauq. Giz neix mbouj cawz vah mwngz roxnaeuz sezdingh mwngz.',
      retry: 'Sawq lij',
      repairInstall: 'Saeu onjang',
      useLocalGateway: 'Yungh ganghguei deihfongh',
      gatewaySettings: 'Sezdingh ganghguei',
      back: 'Dauqlaeng',
      openLogs: 'Hai geiq',
      repairHint: 'Saeu lij hwnj onjang, ndaej aeu geij faen youq gwnz cih moq.',
      signOutAndSignIn: 'Ok bae & dengjluz',
      remoteFailureHint:
        'Cazyawj URL ganghguei caeuq dengjluz youq ndaw Sezdingh ganghguei, roxnaeuz vuenh bae ganghguei deihfongh.',
      hideRecentLogs: 'Aemq geiq gyawj',
      showRecentLogs: 'Hansij geiq gyawj',
      signedInTitle: 'Dengjluz le',
      signedInMessage: 'Lienz dauq daengz ganghguei gyae…',
      remoteSignInHint: signInLabel =>
        `Uphuma kuseshoni yobrawuza olungezantsi olugcinwe, bese uvula ${signInLabel}. Sebenzisa umnyango wasekhaya ukuze uguqule ku-backend obambisene.`,
      signInWithProvider: provider => `Fika nge-${provider}`
    },
    ready: 'OpenAmer Desktop ndei lo',
    steps: {
      connectingGateway: 'Lienz ciep ganghguei desktop sizseiz',
      loadingSettings: 'Cang sezdingh OpenAmer',
      loadingSessions: 'Cang hoiqva gyawj',
      startingDesktopConnection: 'Hwnj lienz ciep desktop',
      startingOpenAmerDesktop: 'Hwnj OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Gohcwngz laeng OpenAmer ok bae lo.',
      backgroundExitedDuringStartup: 'Gohcwngz laeng OpenAmer ok bae youq seiz hwnj.',
      backendStopped: 'Gizlaeng dingz lo.',
      desktopBootFailed: 'Desktop hwnj baih lo.',
      gatewayConnectionLost: 'Deng duenh lienz ciep daengz ganghguei.',
      gatewaySignInRequired: 'Aek dengjluz ganghguei.',
      ipcBridgeUnavailable: 'IPC giuz desktop mbouj ndaej yungh.'
    },
    desktopBootFailedWithMessage: message => `Ukubhuta kwe-desktop kushonile: ${message}`
  },
  notifications: {
    region: 'Tunghzih',
    hide: 'Cangq',
    show: 'Hien',
    clearAll: 'Cawz caez',
    dismiss: 'Cawz tunghzih',
    details: 'Siengqmingz',
    copyDetail: 'Fuk siengqmingz',
    copyDetailFailed: 'Mbouj ndaej fuk siengqmingz tunghzih',
    backendOutOfDateTitle: 'Baihndaw gvaqseiz',
    backendOutOfDateMessage:
      'OpenAmer baihndaw mwngz laux gvaq aen desktop neix, mbouj hix ndaej yungh ndei. Haeujmwh hawj doengz.',
    installMethodUnsupportedTitle: 'Fuengsik an cang mbouj cizciz',
    updateOpenAmer: 'Haeujmwh OpenAmer',
    updateReadyTitle: 'Haeujmwh baenz le',
    seeWhatsNew: 'Yawj aen moq',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT aeu ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs gik yaozsiz API (401).',
      gatewayAuthFailed: 'Gvanjgwz yiemzcingq satbai — yawj API_SERVER_KEY mwngz.',
      methodNotAllowed:
        'Baihndaw desktop gik gij cingqciengz de (405 Method Not Allowed). Lij laengz hwnj OpenAmer Desktop.',
      microphonePermission: 'Cwngci microphone mbouj hawj.',
      openaiRejectedApiKey: 'OpenAI gik yaozsiz API.',
      openaiTtsNeedsKey: 'OpenAI TTS aeu VOICE_TOOLS_OPENAI_KEY roxnaeuz OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `I-OpenAI yaphika i-API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Swhcunh speech-to-text bae yungh fuzsieng mode.',
      couldNotStartSession: 'Mbouj ndaej hwnjgoq fuzsieng',
      microphoneAccessDenied: 'Mbouj ndaej haeuj microphone.',
      microphoneConstraintsUnsupported: 'Aen bouh neix mbouj cizciz gij gijz m microphone.',
      microphoneFailed: 'Microphone satbai',
      microphoneInUse: 'Microphone miz app wnq yungh le.',
      microphonePermissionDenied: 'Cwngci microphone mbouj hawj.',
      microphoneStartFailed: 'Mbouj ndaej hwnjgoq luq microphone.',
      microphoneUnsupported: 'Aen runtime neix mbouj cizciz luq microphone.',
      noMicrophone: 'Mbouj ra ndaej microphone.',
      noSpeechDetected: 'Mbouj ra ndaej fuzsieng',
      playbackFailed: 'Fuzsieng boq satbai',
      recordingFailed: 'Fuzsieng luq satbai',
      transcriptionFailed: 'Fuzsieng bienq vah satbai',
      transcriptionUnavailable: 'Saw sing caengz miz.',
      tryRecordingAgain: 'Lwg gyaemq dem.',
      unavailable: 'Vah mbouj miz.'
    },
    native: {
      approvalTitle: 'Aeu doengj.',
      approveAction: 'Doengj.',
      rejectAction: 'Mbouj doengj.',
      inputTitle: 'Aeu haeuj.',
      inputBody: 'OpenAmer dangj mwngz wng.',
      turnDoneTitle: 'OpenAmer sat leux.',
      turnDoneBody: 'Gij wng baenz leux.',
      turnErrorTitle: 'Baez bai.',
      backgroundDoneTitle: 'Hong laeng sat leux.',
      backgroundFailedTitle: 'Hong laeng bai leux.',
      creditsTitle: 'Ngaenz.'
    },
    more: count => `${count} ezinye ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Ushintsho olusha lwe-${count} ${count === 1 ? '' : 's'} luyakwazi.`
  },
  common: {
    apply: 'Yingqyung',
    back: 'Dauq',
    save: 'Bauguen',
    saving: 'Cingq bauguen…',
    cancel: 'Mbouj guh',
    change: 'Gaij',
    choose: 'Genj',
    clear: 'Cingz',
    close: 'Gven',
    collapse: 'Yep',
    confirm: 'Nyinhdingh',
    connect: 'Lienzciep',
    connecting: 'Cingq lienzciep',
    continue: 'Byaij',
    copied: 'Fuzci lo',
    copy: 'Fuzci',
    copyFailed: 'Fuzci baih',
    delete: 'Cawz',
    docs: 'Vwnzguen',
    done: 'Sat',
    error: 'Loek',
    expand: 'Langh',
    failed: 'Baih',
    formatJson: 'Bienq JSON',
    free: 'Mienhfeiz',
    loading: 'Cingq daih…',
    notSet: 'Mbouj dingh',
    refresh: 'Swenq',
    remove: 'Cawz',
    replace: 'Vuenh',
    retry: 'Cungzsi',
    run: 'Byaij',
    send: 'Soengq',
    set: 'Dingh',
    skip: 'Diuqgvaq',
    update: 'Gengjsaen',
    on: 'Hai',
    off: 'Gven',
    tryHint: term => `Zama “${term}”`
  },
  fileMenu: {
    revealFinder: 'Hai youq Finder',
    revealExplorer: 'Hai youq File Explorer',
    revealFileManager: 'Hai muzluz miz',
    revealInSidebar: 'Hansij ndaw faiz vwnzgen',
    copyPath: 'Fuk loh',
    copyRelativePath: 'Fuk loh sienghdoiq',
    rename: 'Gaiq mingz…',
    delete: 'Cawz',
    renameTitle: 'Gaiq mingz',
    renameLabel: 'Mingz moq',
    deleteBody: 'De aek deng sienq daengz lajbin — mwngz ndaej fuk dauq de youq giz haenx.',
    pathCopied: 'Loh fuk bae lo',
    deleteTitle: name => `Susa ${name}?`
  },
  keybinds: {
    set: 'Sij',
    categories: {
      composer: 'Bienq',
      profiles: 'Bauqmingz',
      session: 'Baez',
      navigation: 'Daih loh',
      view: 'Yawj'
    },
    actions: {
      'keybinds.openPanel': 'Hai loh dinj gienqbonj',
      'nav.commandPalette': 'Hai banj mingzlingh',
      'nav.commandCenter': 'Hai cunghsinh mingzlingh',
      'nav.settings': 'Hai sijcangh',
      'nav.profiles': 'Hai bauqmingz',
      'nav.skills': "Hai gi'naengz",
      'nav.messaging': 'Hai doxgauq',
      'nav.artifacts': 'Hai gij doxgaiq',
      'nav.cron': 'Hai hong anbaiz',
      'nav.agents': 'Hai gij daigawq',
      'session.new': 'Baez moq',
      'session.newTab': 'Tab baez moq',
      'session.newWindow': 'Cangq moq',
      'session.next': 'Baez bae naj',
      'session.prev': 'Baez gonq',
      'session.slot.1': 'Cienq bae baez gyawj 1',
      'session.slot.2': 'Cienq bae baez gyawj 2',
      'session.slot.3': 'Cienq bae baez gyawj 3',
      'session.slot.4': 'Cienq bae baez gyawj 4',
      'session.slot.5': 'Cienq bae baez gyawj 5',
      'session.slot.6': 'Cienq bae baez gyawj 6',
      'session.slot.7': 'Cienq bae baez gyawj 7',
      'session.slot.8': 'Cienq bae baez gyawj 8',
      'session.slot.9': 'Cienq bae baez gyawj 9',
      'session.focusSearch': 'Raq baez',
      'session.togglePin': 'Gyaeng / gej gyaeng baez seizneix',
      'workspace.newWorktree': 'Goekhong moq',
      'composer.focus': 'Cungj diem giz bienq',
      'composer.modelPicker': 'Hai aeu mozdingz',
      'composer.voice': 'Hai / dingz doxgyau sing',
      'view.toggleSidebar': 'Bienq baih baez',
      'view.toggleRightSidebar': 'Bienq yawj faenz',
      'view.toggleReview': 'Bienq baih genj',
      'view.showFiles': 'Yawj faenz',
      'view.showTerminal': 'Bienq cungduen',
      'view.newTerminal': 'Cungduen moq',
      'view.nextTerminal': 'Cungduen baihlaeng',
      'view.prevTerminal': 'Cungduen gonq',
      'view.closeTerminal': 'Gven cungduen',
      'view.terminalSelection': 'Sung gaiqsenj cungduen daengz goujcaux',
      'view.closeTab': 'Gven biaoqien',
      'view.reopenTab': 'Hai biaoqien gvenq',
      'view.flipPanes': 'Vuet baihbingz',
      'appearance.toggleMode': 'Bienq rongh/laep',
      'profile.default': 'Cienz daengz profail dingh',
      'profile.switch.1': 'Cienz daengz profail 1',
      'profile.switch.2': 'Cienz daengz profail 2',
      'profile.switch.3': 'Cienz daengz profail 3',
      'profile.switch.4': 'Cienz daengz profail 4',
      'profile.switch.5': 'Cienz daengz profail 5',
      'profile.switch.6': 'Cienz daengz profail 6',
      'profile.switch.7': 'Cienz daengz profail 7',
      'profile.switch.8': 'Cienz daengz profail 8',
      'profile.switch.9': 'Cienz daengz profail 9',
      'profile.switch.10': 'Cienz daengz profail 10',
      'profile.switch.11': 'Cienz daengz profail 11',
      'profile.switch.12': 'Cienz daengz profail 12',
      'profile.switch.13': 'Cienz daengz profail 13',
      'profile.switch.14': 'Cienz daengz profail 14',
      'profile.switch.15': 'Cienz daengz profail 15',
      'profile.switch.16': 'Cienz daengz profail 16',
      'profile.switch.17': 'Cienz daengz profail 17',
      'profile.switch.18': 'Cienz daengz profail 18',
      'profile.next': 'Profail baihlaeng',
      'profile.prev': 'Profail gonq',
      'profile.toggleAll': 'Bienq yawj cungj profail',
      'profile.create': 'Caux profail',
      'composer.send': 'Sung saenq',
      'composer.newline': 'Caz haengz moq',
      'composer.steer': 'Gaij cingq baez mbin',
      'composer.queue': 'Dui saenq',
      'composer.sendQueued': 'Sung baez dui baihlaeng',
      'composer.mention': 'Ciemq vwnzgen, maegfeiz, URL',
      'composer.slash': 'Bienq mingzlingz slash',
      'composer.help': 'Bang vaiq',
      'composer.history': 'Ciep popover / lizsij',
      'composer.cancel': 'Dup popover · biq run'
    },
    title: 'Banj genj loh gaenj.',
    search: 'Ra loh gaenj…',
    rebind: 'Vuenh genj.',
    reset: 'Dingh gwnq daengz gij cangq.',
    resetAll: 'Dingh gwnq cungj.',
    pressKey: 'Nem aen genj…',
    subtitle: open => `Bosha isiqqi ukuze ulibophe kabusha · ${open} livula kabusha le phanele.`,
    conflictWith: label => `Kunye nobopho lwe-“${label}”`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ngaenz noix leux.',
    fallbackMessage: 'Zhangj mwngz ngaenz noix leux. Gyangj ngaenz daeuj cungj bae.',
    openBilling: 'Hai zhangj.',
    addCredits: 'Gyangj ngaenz.',
    dismiss: 'Gven.',
    titleProvider: provider => `Amakredithi aphelile — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Bik bai houx.',
    showSidebar: 'Hai bai houx.',
    search: 'Ra.',
    searchTitle: 'Ra baez, yawj caeuq hozdung.',
    swapSidebarSides: 'Vuenh bai houx.',
    swapSidebarSidesTitle: 'Vuenh bai baez caeuq vwnzgen yawj.',
    hideRightSidebar: 'Bik bai houx gvaz.',
    showRightSidebar: 'Hai bai houx gvaz.',
    muteHaptics: 'Gven nyoengj.',
    unmuteHaptics: 'Hai nyoengj.',
    openSettings: 'Hai gij dingh.',
    openStarmap: 'Hai doj geiq.',
    openKeybinds: 'Banj genj loh gaenj.',
    layoutEditor: 'Bienj baij.',
    layoutEditorTitle: 'Bienj baij — ⌘-diemj dingh baij gwnq.',
    minimize: 'Zouxzoux',
    maximize: 'Daekdaek',
    closeWindow: '关闭'
  },
  settings: {
    plugins: {
      empty: 'Caengz miz caemyienj cauqmienz ndaej an.',
      kinds: {
        bundled: 'bausangz',
        disk: 'youq cizbanj',
        runtime: 'yunzsingz'
      },
      title: 'Pluginh desktop',
      blurb:
        'Cungj gienhminz UI daeuj ndaej app neix — cangq gwnz build, roxnaeuz coq ndaej desktop-plugins folder (aen OpenAmer sij). Mbouj hoiqdaeuj aen plugin youq ndaej, daeuj bae gvaq restart.',
      openFolder: 'Hai folder plugins',
      rescan: 'Saenq',
      reveal: 'Yawj ndaej file manager',
      enable: 'Hoiqdaeuj',
      disable: 'Hoiqok',
      failed: 'Mbouj baenz',
      count: n => `${n} ifakiwe`,
      manage: 'Quanhly agent plugins'
    },
    notifications: {
      title: 'Dizsingj',
      intro:
        'Dizsingj cauqmienz cingsaenz, mbouj doengz caeuq tojsiz ndaw yingqyungq. Bouhgi neix youq ndaw dianhnauj — dianhnauj cungj miz swhgi bonj de.',
      enableAll: 'Hai dizsingj',
      enableAllDesc: 'Cungj gvanj. Gvanj deuz bouxneix couh mbouj miz sing cungj dizsingj baez laj.',
      focusedHint: 'Gingjbauj sat cij fat seiz OpenAmer youq gwnz laeng.',
      kinds: {
        approval: {
          label: 'Aeu bingjcingz',
          description: 'Miz aen mingqlingh daengj mwngz bingjcingz roxnaeuz mbouj bingjcingz.'
        },
        input: {
          label: 'Aeu yizsu',
          description: 'OpenAmer cam roxnaeuz aeu mizmax roxnaeuz bimiz.'
        },
        turnDone: {
          label: 'Dap ndei lo',
          description: 'Miz baez lunz sat seiz OpenAmer youq gwnz laeng.'
        },
        turnError: {
          label: 'Lunz loek',
          description: 'Baez lunz sat loek.'
        },
        backgroundDone: {
          label: 'Hong laeng sat lo',
          description: 'Mingqlingh duenzdung laeng sat lo.'
        },
        credits: {
          label: 'Gingjbauj sinhyungq',
          description: 'Sawjyungh sinhyungq deng dingz roxnaeuz deng fuk.'
        }
      },
      test: 'Fat dizsingj sawq',
      testTitle: 'OpenAmer',
      testBody: 'Dizsingj yungh ndaej lo.',
      testSent:
        'Sawq fat lo. Beijvangh mbouj miz saekyiengh okdaeuj, cingj cazyawj genzhanh dizsingj OS mwngz caeuq Cungzsim/Mbouj yawjnaeuz.',
      testUnsupported: 'Cihdungj neix mbouj aeu dizsingj cingsaenz.',
      completionSoundTitle: 'Sing sat',
      completionSoundDesc: 'Fat sing seiz baez lunz daijleix sat. Geuj aen yuzsez daeuj yeg youq neix.',
      completionSoundPreview: 'Yeg'
    },
    sections: {
      model: 'Mozingz',
      chat: 'Gangjvah',
      appearance: 'Vaiqgvanj',
      workspace: 'Gungqcoz gih',
      safety: 'Anhcienz',
      memory: 'Gigeiq & Yangzloengz',
      voice: 'Yijyinz',
      advanced: 'Gauhgiz'
    },
    searchPlaceholder: {
      about: 'Gvanhyiz OpenAmer Cauqmienz',
      config: 'Ra swhgi...',
      gateway: 'Liengzciep vangjguanj...',
      keys: 'Ra yaem API...',
      mcp: 'Ra server MCP...',
      sessions: 'Ra session cangh...'
    },
    modeOptions: {
      light: {
        label: 'Bongq',
        description: 'Baih desktop bongq'
      },
      dark: {
        label: 'Laep',
        description: 'Dieg guh hong dangq noix'
      },
      system: {
        label: 'Hid',
        description: 'Daej yiengh OS'
      }
    },
    appearance: {
      title: 'Yiengh',
      intro: 'Gij neix dwg yawj ndaej caengz desktop. Mode guanj bongq; theme guanj saek accent caeuq yiengh naj chat.',
      colorMode: 'Mode Saek',
      colorModeDesc: 'Xaiv aen mode dingh ndeu roxnaeuz hawj OpenAmer daej yiengh hid mwngz.',
      toolViewTitle: 'Yawj Call Tool',
      toolViewDesc: 'Product yaez payload tool raw; Technical yawj input/output caez.',
      uiScaleTitle: 'Cangx UI',
      translucencyTitle: 'Window ndaej loh',
      translucencyDesc: 'Yawj desktop mwngz daeg window baez. Caengz macOS caeuq Windows.',
      backdropTitle: 'Baih Chat',
      backdropDesc: 'Image statue bongq baih laeng conversation.',
      embedsTitle: 'Embeds inline',
      embedsDesc:
        'Preview rich lai daej sites daih sam (YouTube, X, …). Cam yawj placeholder daengz mwngz hawj baez; Cungj lai yiengh; Gvej daej links plain.',
      embedsAsk: 'Cam',
      embedsAlways: 'Cungj',
      embedsOff: 'Gvej',
      productDesc: 'Activity tool vunz nyiengh caeuq summaries gwnz.',
      technicalDesc: 'Caux raw tool args/results caeuq details low-level.',
      themeDesc: 'Palettes desktop caengz. Mode ndaej xaiv beng laj.',
      installTitle: 'Install daej VS Code',
      installDesc:
        'Paste aen id extension Marketplace (e.g. dracula-theme.theme-dracula) daeuj bienq color theme de baenz palette desktop.',
      installButton: 'Cang',
      installing: 'Cang…',
      installError: 'Mbouj ndaej cang theme nwngz.',
      removeTheme: 'Cawz theme',
      importedBadge: 'Ndaej daej',
      pet: {
        intro:
          'Aeu duz daihbiuj petdex miz dongciz mbu youq gwnz aen chengx, wngdak gij OpenAmer guh — byaij deuh gij hong baenz, angqyangz deuh baenz, mbouj angq deuh loek.',
        restartHint:
          'Duzcungj aeu dauq hwnj vaiq — aen chengx dangj yungh hai youq gonq caengz miz gij gungneng neix. Daez OpenAmer, hai dauq, caiq dauq giz neix.',
        on: 'Hwnj',
        off: 'Gvenq',
        scaleTitle: 'Hung iq',
        scaleDesc: 'Bienq hung iq duz daihbiuj mbu. Yungh daengz gij giz doengjseij sikhaek.',
        roamTitle: 'Byaij',
        roamDesc: 'Hawj duz cungj byaij youq ndaw rongz swhgeij, deuh hoengq.',
        chooseTitle: 'Genj aen duz cungj',
        chooseDesc: 'Genj aen ndeu couh an de (beijgij aeu), caiq hawj de hwnj.',
        searchPlaceholder: 'Ra duz cungj…',
        unreachable: 'Mbouj ndaej daengz ranz yawj petdex. Yawj gij lienz mwngz, caiq hai baih neix.',
        installedTag: 'an baenz',
        generatedTag: 'seng baenz',
        deleteBody: 'Aen neix dawz duz cungj bae gyae — mbouj ndaej an dauq.',
        deleteConfirm: 'Cawz',
        renameTitle: 'Bienq mingz duz cungj',
        renamePlaceholder: 'Coh duz cungj mwngz',
        renameSave: 'Dawz',
        noneAvailable: 'Seizneix mbouj miz duz cungj ndaej hwnj.',
        turnOnFailed: 'Mbouj ndaej hawj duz cungj hwnj.',
        turnOffFailed: 'Mbouj ndaej hawj duz cungj gvenq.',
        title: 'Isilwane',
        noMatch: query => `Azikho izilwane ezilingana ne-“${query}”.`,
        countCapped: (cap, total) => `Sibonisa ${cap} ku-${total} — bhala ukuze ubeke buciko.`,
        count: n => `${n} isilwane${n === 1 ? '' : 's'}.`,
        uninstall: name => `Susa ufakelo lwe-${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Susa ${name}?`,
        rename: name => `Guqula igama lwe-${name}`,
        exportPet: name => `Hambisa ${name}`,
        adoptFailed: slug => `Akunako ukuthola ${slug}`,
        uninstallFailed: slug => `Akunako ukususa ufakelo lwe-${slug}`,
        renameFailed: slug => `Akunako ukuguqula igama lwe-${slug}`,
        exportFailed: slug => `Akunako ukuhambisa ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Imeyila umbhalo namalungiselelo kule app yonke. I-Cmd/Ctrl ne-+, - no-0 iyasebenza. Okwamanje: ${percent}%.`,
      embedsReset: (count: number) => `Buyisela ${count} kuyavunyelwa ${count === 1 ? 'service' : 'services'}`,
      product: 'Iphrothi',
      technical: 'Theknikhali',
      themeTitle: 'Isihloko',
      themeProfileNote: profile =>
        `Kugciniwe kuphrofayili lwe-${profile} — ngalinye iphrofayili ligcina isihloko esako.`,
      installPlaceholder: 'vunz fatsingz.gojcwng',
      installed: name => `Ifakiwe “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Lüz neonj daemj — matrix duanlu',
        ember: 'Hoz ndei hoengj doeng — laux lian',
        midnight: 'Dok laux gvangj, vunz laux',
        mono: 'Grah gvangj — gveiz ndei cingz',
        openamer: 'Boz gvangj vunz OpenAmer dok',
        'openamer-2026': 'Griz gvng, gvng gvng-daez, pill composer — 2026 standard',
        slate: 'Blue slate cool — theme developer focus'
      },
      themeSearchPlaceholder: 'Search theme hveiz hveiz VS Code Marketplace…',
      themeMarketplaceTag: 'Gvng VS Code Marketplace'
    },
    closeSettings: 'Dup cunghcawq',
    exportConfig: 'Ok config',
    importConfig: 'Aeu config',
    resetToDefaults: 'Cungj youh baenz gwed',
    resetConfirm: 'Cungj youh buengz cunghcawq baenz gwed OpenAmer?',
    exportFailed: 'Ok mbouj baenz',
    resetFailed: 'Cungj youh mbouj baenz',
    nav: {
      providers: 'Bouxhawj',
      providerAccounts: 'Cangq',
      providerApiKeys: 'API yaek',
      providerCustomEndpoints: 'Ciqswnj gag',
      gateway: 'Gangjdauz',
      apiKeys: 'Hongs & Yaek',
      keybinds: 'Ganqbiq genj',
      keysTools: 'Hongs',
      keysSettings: 'Cunghcawq',
      archivedChats: 'Vah cangq',
      about: 'Aen',
      billing: 'Siuq',
      notifications: 'Cabbau',
      plugins: 'Pluginh',
      mcp: 'MCP',
      groups: {
        chat: 'Doxlwnh & dap',
        connect: 'Ndiep & yaek',
        behavior: 'Hingzvei',
        surface: 'Gaiqmyen',
        system: 'Hidung'
      },
      appearanceViews: {
        display: 'Hienjsi',
        language: 'Vah',
        pet: 'Buhyoux',
        theme: 'Cujdaez'
      },
      modelViews: {
        main: 'Moxhingz cujyau',
        fallback: 'Moxhingz baezlaeng',
        auxiliary: 'Moxhingz fuzhu',
        subagents: 'Fuzdailij',
        moa: 'Hunghab dailij'
      }
    },
    about: {
      heading: 'OpenAmer Daisangj',
      versionUnavailable: 'Mbouj miz banj',
      updates: 'Gaenjmoq',
      checkNow: 'Yawj seizneix',
      checking: 'Dangq yawj…',
      seeWhatsNew: 'Yawj miz gijmaz moq',
      updateNow: 'Gaenjmoq seizneix',
      releaseNotes: 'Saw gangj banj moq',
      onLatest: 'Mwngz youq banj moq daengz.',
      installing: 'Dangq an aen gaenjmoq.',
      cantUpdate: 'Aen banj neix mbouj ndaej gaenjmoq de swhgeij ndaw chengx.',
      cantReach: 'Dou mbouj ndaej daengz aen fuzvuq gaenjmoq.',
      tapCheck: 'Deng "Yawj seizneix" daeuj ra gaenjmoq.',
      justNowSuffix: '· cij seizneix',
      automaticUpdates: 'Gaenjmoq swhgeij',
      automaticUpdatesDesc: 'OpenAmer swhgeij yawj gaenjmoq youq baihlaeng, caiq hawj mwngz rox banj ndeu baenz.',
      never: 'caengz miz',
      justNow: 'cij seizneix',
      version: value => `Inqubo ${value}`,
      updateReady: count => `Ukusasaza olusha kulungile (kufakwe ushintsho lwe-${count} ${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Okugcina kuhololwe ${age}`,
      branchCommit: (branch, commit) => `Umkhakha ${branch} · Isivumelwano ${commit}`,
      minAgo: count => `${count} imizuzu edlule`,
      hoursAgo: count => `${count} amawawa edlule`,
      daysAgo: count => `${count} izinsuku edlule`
    },
    gateway: {
      modeTitle: 'Fungsik lienzciep',
      localTitle: 'Gvanjgwz bendi',
      localDesc:
        "Youq localhost hwnj aen OpenAmer houqdaih cang'yungz ndeu. Neix dwg yizyingz, mbouj miz wangj hix yungh ndaej.",
      inheritTitle: 'Yungh gvanjgwz yizyingz',
      inheritDesc: 'Baez aen ciuzcangz neix dih gizdaiq, yungh lienzciep yizyingz.',
      remoteTitle: 'Gvanjgwz gyae',
      remoteDesc: 'Baez aen shell desktop neix lienzciep daengz aen OpenAmer houqdaih gyae ndeu.',
      remoteAuthHint:
        'Gvanjgwz youq baihrog yungh OAuth roxnaeuz mingzcaet caeuq mima; gvanjgwz gaghwnj ndaej yungh session token.',
      cloudDesc:
        'Dengqninh baez ndeu haeuj OpenAmer Cloud, caiq vienz aen agent youq ndaw zhangh mwngz — mbouj yungh nienz URL.',
      cloudSignIn: 'Dengqninh haeuj OpenAmer Cloud',
      cloudSignedIn: 'Dengqninh haeuj OpenAmer Cloud cingqlaeng',
      cloudNeedsSignIn: 'Dengqninh haeuj OpenAmer Cloud daeuj ra aen agent youq ndaw zhangh mwngz.',
      cloudSignedInDesc: 'Mwngz dengqninh cingqlaeng lo. Vienz aen agent youq laj neix; session cix gag moq bae.',
      cloudAgentsTitle: 'Aen agent mwngz',
      cloudOrgPickerTitle: 'Vienz aen cuzciz',
      cloudOrgSelect: 'Vienz',
      cloudOrgChange: 'Bingj cuzciz',
      cloudLoadingAgents: 'Cingq daiq aen agent mwngz…',
      cloudNoAgents: {
        before: 'Mbouj raen aen agent youq zhangh neix. Hwnj aen ndeu youq ndaw',
        linkText: 'OpenAmer huj',
        after: ', caiq moq.'
      },
      cloudRefresh: 'Moq',
      cloudConnect: 'Lienzciep',
      cloudConnecting: 'Cingq lienzciep…',
      cloudDiscoverFailed: 'Mbouj ndaej daiq aen OpenAmer Cloud agent mwngz',
      cloudConnectFailed: 'Mbouj ndaej lienzciep daengz aen agent haenx',
      cloudSignInFailed: 'Dengqninh haeuj OpenAmer Cloud baih',
      cloudSignedOutTitle: 'Dengqninh ok OpenAmer Cloud',
      cloudSignedOutMessage: 'Cingqswiq session OpenAmer Cloud.',
      cloudConnectedTitle: 'Lienzciep lo',
      cloudConnectedPill: 'Lienzciep lo',
      cloudAgentProvisioning: 'Cingq caux…',
      remoteUrlTitle: 'URL gyae',
      remoteUrlDesc: 'URL gjichuj daeuj aen dashboard houqdaih gyae. Ndaej yungh path prefix, lumjbaengh /openamer.',
      probing: 'Cingq geiq aen gvanjgwz neix yungh cihfap nyinhcing lawz…',
      probeError:
        'Ngoenzneix lij mbouj ndaej daengz gvanjgwz neix. Geiq URL — cihfap nyinhcing (auth) cix hingz daeuj buenq.',
      signedIn: 'Dengqninh cingqlaeng',
      signIn: 'Dengqninh',
      loading: 'Dangq hwnj cangqcig gouhgen...',
      unavailableTitle: 'Cangqcig gouhgen mbouj ndaej yungh',
      unavailableDesc: 'Giuz IPC diannauj neix mbouj hawj cangqcig gouhgen ok.',
      title: 'Gvanjgenz gouhgen',
      envOverride: 'env gvaq gij',
      intro:
        'OpenAmer Desktop hwnj gouhgen deihfueng bonjde daengz by default. Yungh gouhgen gyae daeuj hawj yinghyung neix guenj OpenAmer backend dangq hwnj youq aen gi wnq rox naeuz youq baihlaeng proxy ndaej yungh. Raemx aen profile youq laj hawj de miz remote host bonjde.',
      appliesTo: 'Yingj daengz',
      allProfiles: 'Cungj gij profile',
      defaultConnection: 'Gvanjgenz mwngzdingh hawj cungj profile mbouj miz gvaq gij bonjde.',
      envOverrideTitle: 'Bienliengz huanjing dangq guenj boux ciep diannauj neix.',
      envOverrideDesc:
        'Cawz OPENAMER_DESKTOP_REMOTE_URL caeuq OPENAMER_DESKTOP_REMOTE_TOKEN couh yungh cangqcig baujcwnz youq laj.',
      signOut: 'Dengjok',
      authTitle: 'Yiemzcingq',
      authSignedInPassword: 'Gvanjdau neix yungh mingzcoh caeuq mima. Mwngz dengjlu le; session cungj swhgeij moq.',
      authSignedInOauth: 'Gvanjdau neix yungh OAuth. Mwngz dengjlu le; session cungj swhgeij moq.',
      authNeedsPassword: 'Gvanjdau neix yungh mingzcoh caeuq mima. Dengjlu daeuj soujgen app desktop neix.',
      tokenTitle: 'Daihbiu session',
      tokenDesc:
        'Daihbiu session dashboard yungh daeuj haeuj REST caeuq WebSocket. Laez hawz daeuj caengz daihbiu bauswj.',
      savedToken: 'bauswj le',
      pasteSessionToken: 'Bied daihbiu session',
      testRemote: 'Sawq gyae',
      saveForRestart: 'Bauswj daeuj hai bae',
      saveAndReconnect: 'Bauswj caeuq lienz moq',
      diagnostics: 'Cenhduenq',
      diagnosticsDesc: 'Hai desktop.log youq manager vwnzgen mwngz — miz yungh lai daengz gvanjdau hai mbouj ndaej.',
      openLogs: 'Hai geiqsij',
      incompleteTitle: 'Gvanjdau gyae mbouj caez',
      incompleteSignIn: 'Bienq URL gyae caeuq dengjlu gonq, caiq cwngq bae gyae.',
      incompleteToken: 'Bienq URL gyae caeuq daihbiu session gonq, caiq cwngq bae gyae.',
      incompleteSignInTest: 'Bienq URL gyae caeuq dengjlu gonq, caiq sawq.',
      incompleteTokenTest: 'Bienq URL gyae caeuq daihbiu session gonq, caiq sawq.',
      enterUrlFirst: 'Bienq URL gyae gonq.',
      restartingTitle: 'Gvanjdau lienzciq hai moq',
      savedTitle: 'Gozci gvanjdau bauswj le',
      restartingMessage: 'OpenAmer Desktop yaengx yungh gozci bauswj daeuj lienz moq — shell hix hai youq.',
      savedMessage: 'Bauswj daeuj hai bae.',
      reachableTitle: 'Gvanjdau gyae doeng ndaej',
      signedOutTitle: 'Dengjok le',
      signedOutMessage: 'Cingj gij session gvanjdau gyae le.',
      failedLoad: 'Gozci gvanjdau yiet mbouj ndaej',
      signInFailed: 'Dengjlu mbouj ndaej',
      signOutFailed: 'Dengjok mbouj ndaej',
      testFailed: 'Sawq gvanjdau gyae mbouj ndaej',
      applyFailed: 'Yungh gozci gvanjdau mbouj ndaej',
      saveFailed: 'Bauswj gozci gvanjdau mbouj ndaej',
      sshTitle: 'Lienzciq SSH',
      sshDesc:
        'OpenAmer hai youq gyae dengq SSH le tunnel daeuj app neix — mbouj miz gijmaz aeu mwngz hai rox hawj ok. Aeu miz SSH key yungh ndaej bae daengz host.',
      sshTrustHint: "Aen host key baez daih'it daeuj dengq saenq caeuq dingh le; laenglaeng bienq cungj mbouj ndaej.",
      sshHostDesc: 'user@host, roxnaeuz aen alias Host youq ~/.ssh/config.',
      sshHostPick: 'Ganh aen host…',
      profileConnection: profile =>
        `Uxhumano lusetshenziswa nxa kuphela “${profile}” yiprofaayili eyasebenza. Khetha Use default gateway ukuze ususe ukwehlisa kwalo.`,
      cloudTitle: 'Fwj OpenAmer',
      cloudSignInTitle: 'Fwj OpenAmer',
      cloudOrgRole: role => `Indima: ${role}`,
      cloudConnectedTo: name => `Kuxhunywe ku-${name}.`,
      cloudStatusLabel: status => `Imephu: ${status}`,
      signInWith: provider => `Fika nge-${provider}`,
      authNeedsOauth: provider =>
        `Le gayithi isebenzisa u-OAuth. Fika nge-${provider} ukuze uvumele le app ye-desktop.`,
      existingToken: value => `Ithokhene esekhona ${value}`,
      connectedTo: (baseUrl, version) => `Kuxhunywe ku-${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Umphathi',
      sshHostPickTitle: 'Umphathi',
      sshHostPickDesc: 'Igama elihambisana ne-Host ku-~/.ssh/config, noma Custom ukuba ufake owakho.',
      sshHostCustom: 'Custom (fake ngokwakho)…',
      sshUserTitle: 'Umsebenzisi',
      sshUserDesc: 'Okuvakashiwe = ~/.ssh/config noma umsebenzisi wakho wamanje.',
      sshUserPlaceholder: 'ku-~/.ssh/config',
      sshPortTitle: 'Iphothi',
      sshPortDesc: 'Okuvakashiwe = 22 noma iphothi ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayela lezinkomba',
      sshKeyDesc: 'Indlela yekeyi yasekhaya. Okuvakashiwe = ssh-agent noma ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Indlela ye-OpenAmer (ngokuzithandela)',
      sshOpenAmerPathDesc: 'Indlela ephelele ku-bhinari ye-openamer eqhakazayo. Okuvakashiwe = auto-detect.',
      sshOpenAmerPathPlaceholder: 'outomatiese opsporing',
      sshTestConnection: 'Hlola SSH',
      sshConnect: 'Xhumana',
      sshButtonsHint: 'Ukugcina kuyasebenza ekusukeni kwesilandelo. Xhumana buyaxhumana manje.',
      sshReachable: (host, platform) => `Kufinyelelwe: ${host} (${platform}) — OpenAmer kutholakele`,
      sshIncompleteHost: 'Faka umphathi we-SSH ngaphambi kokuxhumana.',
      sshErrUnreachable: 'Akunafinyeleli kumaphathi lawo nge-SSH. Hlola umphathi, iphothi, nenethiweki yakho.',
      sshErrAuth:
        'Ukuqinisekisa kwe-SSH kushona. Hlwayela ikheyi yakho ku-ssh-agent (ssh-add) noma beka i-IdentityFile ku-~/.ssh/config — OpenAmer ishaya ssh ngaphandle kokuxhumana.',
      sshErrHostKey:
        'Ikeyi yeumphathi IYASHINTSHA sukuba uxhumene kokugcina. Qinisekisa ukuthi lokhu kuzokwenzeka, qhubeka ubeke ssh-keygen -R <host> bese uxhumana kabusha.',
      sshErrNotInstalled:
        'OpenAmer ayifakiwe kumaphathi eqhakazayo. Ifaka khona (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) noma beka indlela ye-OpenAmer.',
      sshErrPlatform:
        'Iphlatifomu eqhakazayo ayinamukeli. Imodi ye-OpenAmer Desktop SSH inamukela ama-host e-Linux, e-macOS, ne-Windows eqhakazayo.',
      sshErrTimeout: 'Isikhathi se-xhumano lwe-SSH siphele. Umphathi angase afikelele noma ulale.',
      sshErrUpdateRequired: 'Yakha OpenAmer esihostu eside ngaphambi kokuxhumana ne-Desktop SSH.',
      sshErrUnknown: 'Uxhumano lwe-SSH lushonile.'
    },
    config: {
      none: 'Mbouj miz',
      noneParen: '(mbouj miz)',
      builtinOnly: 'Cij miz ndaw',
      notSet: 'Mbouj ndaej cah',
      commaSeparated: 'Gij cangzih yungh comma faen',
      loading: 'Dangq hwnj cangqcig OpenAmer...',
      emptyTitle: 'Mbouj miz gij cangqcig',
      emptyDesc: 'Buz neix mbouj miz cangqcig ndaej diuq.',
      failedLoad: 'Cangqcig hwnj mbouj ndaej',
      autosaveFailed: 'Baujcwnz cihdungj mbouj ndaej',
      imported: 'Cangqcig ndaej haeuj',
      invalidJson: 'Cangqcig JSON mbouj hab',
      keepAwakeTitle: 'Hawj diannauj mbouj ninz',
      keepAwakeDesc: 'Gaej hawj aen gi neix ninz, hawj banh nanz caeuq banh haemh gvaq. Bingzmuenj lij ndaej laep.'
    },
    credentials: {
      pasteKey: 'Daej yaek',
      optional: 'Aeu hix ndaej',
      enterValueFirst: 'Cingj haeuj gij cangzih gonq.',
      couldNotSave: 'Baujcwnz cingqsaw mbouj ndaej.',
      remove: 'Cawz',
      getKey: 'Aeu aen yaek',
      saving: 'Dangq baujcwnz',
      pasteLabelKey: label => `Phethisha ${label} ikheyi`
    },
    envActions: {
      credentialActions: 'Hozdung cingqsaw',
      manageInKeys: 'Guanjleix youq API Keys',
      docs: 'Saw',
      hideValue: 'Yup gij cangzih',
      revealValue: 'Hai gij cangzih',
      replace: 'Vuenh',
      set: 'Cah',
      clear: 'Cingj',
      actionsFor: label => `Imisebenzi ye-${label}`
    },
    toolsets: {
      noProviderOptions:
        'Gij gunghcangh neix mbouj miz genjswz cungj hawj — hai bae couh yungh ndaej youq ndaw canghswz seizneix.',
      noProviders: 'Seizneix gij gunghcangh neix mbouj miz cungj hawj yungh ndaej.',
      ready: 'Ndaej yungh',
      needsSignIn: 'Aeu dengqinz',
      needsSetup: 'Aeu canghswz',
      openamerIncluded: 'Youq ndaw dingqyoz OpenAmer bauhamz — dengqinz OpenAmer Portal daeuj hwnj.',
      openamerAuthNeededTitle: 'Dengqinz OpenAmer Portal',
      openamerAuthSignIn: 'Dengqinz',
      openamerAuthDoneTitle: 'OpenAmer Portal caemh lo',
      openamerAuthDoneMessage: 'Laengmbaek dingqyoz mwngz seizneix hwnj lo.',
      openamerAuthFailed: 'Dengqinz OpenAmer Portal mbouj sat',
      noApiKeyRequired: 'Mbouj aeu API key.',
      postSetupInstalledHint: 'Cangh ndei lo. Caenh miz gijmaz baih caiq canghswz.',
      postSetupRun: 'Canghswz',
      postSetupRerun: 'Caiq canghswz',
      postSetupInstalled: 'Cangh ndei lo',
      postSetupRunning: 'Dangq canghswz…',
      postSetupStarting: 'Dangq hwnj…',
      postSetupCompleteTitle: 'Canghswz sat lo',
      postSetupErrorTitle: 'Canghswz sat lo, miz loek',
      webCapabilityUnset: 'mbouj set',
      webUseForSearch: 'Yungh guh ra',
      webUseForExtract: 'Yungh guh daj ok',
      webUsedForSearch: 'Laengmbaek ra',
      webUsedForExtract: 'Laengmbaek daj ok',
      loadingModels: 'Dangq lod muzluz mozing...',
      modelSectionTitle: 'Mozing',
      modelInUse: 'Dangq yungh',
      modelDefault: 'nyinhhaemh',
      modelInactiveHint: 'Genj laengmbaek neix gonq caiq genj mozing de.',
      modelSelectedTitle: 'Genj mozing le',
      terminalBackend: {
        sectionTitle: 'Laengmbaek guh',
        loading: 'Dangq yawj laengmbaek guh…',
        failedLoad: 'Mbouj ndaej lod laengmbaek terminal',
        ready: 'Ndaej yungh',
        needsSetup: 'Aeu canghswz',
        unavailable: 'Mbouj miz',
        inUse: 'Dangq yungh',
        selectedTitle: 'Genj laengmbaek le',
        needsSetupHint: 'Seizneix mwngz ndaej genj laengmbaek neix — daengz canghswz sat, minglingh cungj baih.',
        selectedMessage: backend =>
          `Iminyango yethaminali manje iyasebenza nge-${backend}. Iyamukela izishini ezintsha.`,
        failedSelect: backend => `Kushonile ukukhetha ${backend}`
      },
      loadingConfig: 'Iyalayisha isethingo',
      savedTitle: 'Ikredenshiyali igciniwe',
      savedMessage: key => `${key} yaphatshwe.`,
      removedTitle: 'Ikredenshiyali isusiwe',
      removedMessage: key => `${key} isusiwe.`,
      failedSave: key => `Kungaphumelelanga ukugcina ${key}`,
      failedRemove: key => `Kushonile ukususa ${key}`,
      failedReveal: key => `Kushonile ukubonisa ${key}`,
      removeConfirm: key => `Susa ${key} e-.env?`,
      set: 'Misa',
      notSet: 'Akumisiwe',
      selectedTitle: 'Umnikazi khethiwe',
      selectedMessage: provider => `${provider} manje iyasebenza.`,
      failedSelect: provider => `Kushonile ukukhetha ${provider}`,
      failedLoad: 'Ukuqala kwezinhlelo zethuluzi kushonile',
      openamerAuthNeededMessage: provider =>
        `${provider} igcinile kodwa ayizakuthoma ngaphambi kokungena kwe-Portal lase-OpenAmer.`,
      postSetupHint: step =>
        `Leli backend kudinga ukufakwa kanye (${step}). Lisebenza kule mashini — kungathatha imizuzu emihlanu.`,
      postSetupCompleteMessage: step => `${step} ifakiwe.`,
      postSetupErrorMessage: step => `Hlola iloghu lika-${step}.`,
      postSetupFailed: step => `Kushonile ukuqala isethaphu ka-${step}`,
      webSearchActive: backend => `Sesha: ${backend}`,
      webExtractActive: backend => `Khipha: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} manje ibamba i-webhu ${capability}.`,
      failedSelectCapability: provider => `Kushonile ukumisa ${provider}`,
      modelCount: count => `Imodeli ka-${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} iyamukela izishini ezintsha.`,
      failedSelectModel: model => `Kushonile ukukhetha ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    keys: {
      loading: 'Iyalayisha izinqobo ze-API namathala...',
      failedLoad: 'Izinqobo ze-API zingalayishwa',
      empty: 'Akukho okukonfigyurwe kule khethomthandayo njengamanje.'
    },
    mcp: {
      loading: 'Iyalayisha ama-seva e-MCP...',
      failedLoad: 'Ukonfigyureyshini lwe-MCP lungalayishwa',
      nameRequiredTitle: 'Igama liyadingeka',
      nameRequiredMessage: 'Nika le seva ye-MCP iqhosha lokukonfigyura.',
      objectRequired: 'Ukonfigyureyshini lwe-seva kufanele ube yinto ka-JSON',
      invalidJson: 'I-JSON ye-MCP ayilungile',
      saveFailed: 'Ukugcina kushonile',
      removeFailed: 'Ukususa kushonile',
      gatewayUnavailableTitle: 'I-gateway ayikho',
      gatewayUnavailableMessage: 'Xhumisa kabusha i-gateway ngaphambi kokulayisha kabusha i-MCP.',
      reloadedTitle: 'Amatuluzi e-MCP alayishwe kabusha',
      reloadedMessage: 'Amaskima amatasha amatuluzi ayasetshenziswa ezingeni ezintsha.',
      reloadFailed: 'Ukulayisha kabusha kwe-MCP kushonile',
      savedTitle: 'I-seva ye-MCP igciniwe',
      savedMessage: name => `${name} iyasetshenziswa emva kokulayisha kabusha kwe-MCP.`,
      newServer: 'I-seva entsha',
      reload: 'Layisha kabusha i-MCP',
      reloading: 'Iyalayisha kabusha...',
      emptyTitle: 'Akukho ama-seva e-MCP',
      emptyDesc: 'Engeza i-seva ye-stdio noma ye-HTTPO ukuveza amatuluzi e-MCP.',
      disabled: 'ikhuphiwe',
      editServer: 'Hlela i-seva',
      name: 'Igama',
      serverJson: 'I-JSON ye-seva',
      remove: 'Susa',
      saveServer: 'Gcina i-seva',
      test: 'Hlola uxhumano',
      testing: 'Iyahlolela...',
      testOk: count => `Kuxhunywe — ${count} ithuluzi ${count === 1 ? '' : 's'} ikhona`,
      testFailed: 'Uxhumano lushonile',
      enableServer: name => `Vumela ${name}`,
      disableServer: name => `Khupa ${name}`,
      serverEnabled: name => `${name} kuvunywe — kusetshenziswa ezingeni ezintsha.`,
      serverDisabled: name => `${name} ikhuphiwe — kusetshenziswa ezingeni ezintsha.`,
      toggleFailed: name => `Kushonile ukuguqula ${name}`,
      tabServers: 'Iseva',
      tabCatalog: 'Ikhathalogu',
      catalogLoading: 'Iyapakisha ikhathalogu lika-MCP...',
      catalogLoadFailed: 'Ikhathalogu lika-MCP ayiphakishanga',
      catalogEmpty: 'Akukho izingxenye zekhathalogu ezitholakalayo.',
      catalogInstalled: 'Iyifakiwe',
      catalogEnabled: 'Iyavumelwa',
      catalogNeedsInstall: 'Kudingeka ukwakha',
      catalogInstall: 'Faka',
      catalogInstalling: 'Iyafakwa...',
      catalogInstallStarted: name => `Iyafaka ${name}... iyasebenza kwizishini ezisha uma iphele.`,
      catalogInstallFailed: name => `Ayiphumelelanga ukufaka ${name}`,
      catalogEnvPrompt: name => `${name} kudingeka amaphasiwedi`,
      catalogEnvRequired: 'Gcwalisa izingxenye ezidingekayo ngaphambi kokufaka.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} iyavumelwa`,
      statusConnecting: 'Iyaxhumana…',
      statusNeedsAuth: 'Kudingeka ukwaziswa',
      statusError: 'Iphutha',
      statusOff: 'Ophuziwe',
      allServers: 'Zonke iziseva',
      authenticatedTitle: 'Kwaziwe',
      authenticatedMessage: (server, count) => `${server}: ${count} izixhobo`,
      waitingForBrowser: 'Iyalinda ibrawuza…',
      authenticate: 'Azisa',
      unsavedConnect: 'Akugciniwe — gcina i-mcp.json ukuze uxhumane.',
      enableTool: tool => `Vumela ${tool}`,
      disableTool: tool => `Phula ${tool}`,
      noOutput: 'Akukho umphumela naphakade.'
    },
    model: {
      loading: 'Iyapakisha isethingo somodeli...',
      appliesDesc:
        'Iyasebenza kwizishini ezisha. Sebenzisa ukhethi lomodeli ekhombisweni ukuze uguqule ukuxoxa okuqhutshwa.',
      provider: 'Umnikezi',
      model: 'Imodeli',
      applying: 'Iyasebenzisa...',
      defaultsLabel: 'Okwamava',
      reasoning: 'Ukucabanga',
      reasoningOff: 'Ophuziwe',
      defaultsFailed: 'Ayiphumelelanga ukugcina okwamava komodeli',
      auxiliaryTitle: 'Imodeli yesekelweni',
      resetAllToMain: 'Buyisa zonke ekhona',
      auxiliaryDesc:
        'Imisebenzi yesekelweni iyasebenza komodeli ongumqoka ngokwamava. Nikela imodeli eyodwa nomsebenzi othile ukuze uguqule.',
      setToMain: 'Seta njengomkhulu',
      change: 'Shintsha',
      autoUseMain: 'awuto · sebenzisa umodelo omkhulu',
      providerDefault: '(isethi yomnikazi)',
      fallbackAdd: 'Engeza isiqophamthetho',
      fallbackEmpty: 'Akukho imodelo yokuqophamthetha — imodelo yomnikazi isetshenziswa ngaphandle kwesona siphayo.',
      notInCatalog: 'akukho kule nhlobo yomnikazi — izinkambo zingaqophamthetha kuqiniso.',
      tasks: {
        vision: {
          label: 'Ubonakalo',
          hint: 'Uhlaziyo lwezithombe'
        },
        web_extract: {
          label: 'Ukuphuma kweWebhu',
          hint: 'Ukuchazwa kwekhasi'
        },
        compression: {
          label: 'Ukunciphisa',
          hint: 'Ukunciphisa kobunjalo'
        },
        skills_hub: {
          label: 'Ihaba lezakhono',
          hint: 'Ukuphola izakhono'
        },
        approval: {
          label: 'Imvume',
          hint: 'Ukuvumela kahle awuto'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ukubeka indlela yeMCP'
        },
        title_generation: {
          label: 'Ukudala ikhasi',
          hint: 'Amakhasi eseshini'
        },
        curator: {
          label: 'Umhloli',
          hint: 'Ukuhlolwa kokusetshenziswa kwazakhono'
        }
      },
      moaDesc:
        'Configure preset mings gvng model under Mixture of Agents provider. Aggregator gvng model acting - it run gvng step tool loop hveiz cost bill gvng provider.',
      staleAux: (count, names, provider) =>
        `${count} task auxiliary${count === 1 ? '' : 's'} (${names}) gvng run on ${provider}, maug model main.`,
      otherProviders: 'provider gvng',
      setDefault: 'Cingj default',
      addPreset: 'Cingj preset',
      addReference: 'Cingj moz canz',
      aggregator: 'Cungjmo'
    },
    providers: {
      connectAccount: 'Xhumana ne-akhawunti',
      haveApiKey: 'Unayo i-API key ngaphandle kwale?',
      intro:
        'Faka ngesibhalo — akukho i-API key yokucopisha. OpenAmer ibeka ukufaka nge-browser yakho, lapha khona e-app.',
      connected: 'Kuxhunywe',
      collapse: 'Cwila',
      connectAnother: 'Xhumana nomunye umnikazi',
      otherProviders: 'Abanye abanikazi',
      disconnect: 'Yeka uxhumano',
      disconnectInTerminal: 'Yeka uxhumano (ibeka umyalo wokususa e-terminal)',
      removeConfirm: provider => `Susa ${provider}?`,
      removeExternalGeneric: provider => `${provider} ilawulwa nge-CLI yayo — susa khona.`,
      removeKeyManaged: provider => `${provider} ikhethiwe nge-API key. Susa kwe-API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Yeka uxhumano ${provider}? Lokhu kubeka "${command}" e-terminal ukucima imvume.`,
      removeTerminalRunning: provider => `Kubeka ukuyeka uxhumano lwe-${provider} e-terminal…`,
      removedTitle: 'I-akhawunti isusiwe',
      removedMessage: provider => `${provider} isusiwe.`,
      failedRemove: provider => `Akunaku susa ${provider}`,
      noProviderKeys: 'Akukho amakhodi e-API omenikezela.',
      searchKeys: 'Sesha abanikezeli…',
      noKeysMatch: 'Akukho abanikezeli abalingana neseshu lakho.',
      localEndpoint: {
        title: 'Enda-yindawo yasekhaya / eyenziwe ngokwakho',
        description: 'Jika OpenAmer kuphi na enda-yindawo efanayo ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, njll).'
      },
      loading: 'Iyalayisha abanikezeli...'
    },
    sessions: {
      loading: 'Iyalayisha izishini ezigciniwe…',
      archivedTitle: 'Izishini ezigciniwe',
      archivedIntro:
        'Izinkulumo ezigciniwe ziyimfihlo esayidibani kodwa zigcina yonke imiyalezo yazo. Ctrl/⌘-klika inkulumo esayidibani ukuze ugcine.',
      emptyArchivedTitle: 'Akukho okugciniwe',
      emptyArchivedDesc: 'Gcina inkulumo ukuze uifihle lapha.',
      unarchive: 'Khulula egciniwe',
      deletePermanently: 'Susa ngokugqibelele',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Buyiselwe',
      deleteConfirm: title => `Susa ngokugqibelele "${title}"? Akusayenziwa.`,
      autoArchiveTitle: 'Gcina ngokuzimile izinkulumo ezidala',
      autoArchiveDesc:
        'Gcina ngokuzimile izinkulumo ungazithintanga isikhathi. Izinkulumo ezibekwe phambili azigciniwe, futhi akukho okusushiwe — izinkulumo ezigciniwe ziyahamba lapha.',
      autoArchiveDaysLabel: 'Gcina emva kwa',
      autoArchiveDaysUnit: 'izinsuku zokungasebenzi',
      autoArchiveFailed: 'Akunakuphatshwa ugcino lwokuzimile',
      defaultDirTitle: 'Idirekhithori yephrojekthi yomolayizo',
      defaultDirDesc:
        'Izishini ezisha ziqala kule folda ngaphandle kwakho ukukhetha enye. Shiya ingasetiwe ukuze usebenzise idirekhithori yakho yekhaya.',
      defaultDirUpdated:
        'Idirekhithori yephrojekthi yomolayizo yaphatshwe — qala inkulumo entsha (Ctrl/⌘+N) ukuze isebenze',
      defaultsTo: label => `Iyomolayizo ku-${label}.`,
      change: 'Shintsha',
      choose: 'Khetha',
      clear: 'Khumbula',
      notSet: 'Akusetwe',
      failedLoad: 'Akunaku layisha izishini ezigciniwe',
      unarchiveFailed: 'Ukhululo egciniwe lufeyzile',
      deleteFailed: 'Ukususwa kufeyzile',
      updateDirFailed: 'Akunakuphatshwa idirekhithori yomolayizo',
      clearDirFailed: 'Akunakukhipha idirekhithori yomolayizo'
    },
    customEndpoints: {
      title: 'Mueddiem cihdingh',
      delete: 'Cawz mueddiem',
      emptyTitle: 'Mbouj miz mueddiem cihdingh',
      emptyDesc: 'Daemx mueddiem hab OpenAI youq laj.',
      providerId: 'Cungjok ID',
      endpointUrl: 'Mueddiem URL',
      defaultModel: 'Moxhingz moqdingh',
      apiKey: 'API yaek',
      useForNewChats: 'Yungh youq doxlwnh moq',
      discover: 'Tsoem moz',
      newEndpoint: 'Koz nda'
    },
    computerUse: {
      checking: 'Hauj Computer Use zhuangtai…',
      installHint: 'Cunghgoz cua-driver hauj lienz nde loz hawj cawz nde.',
      screenRecording: 'Cungj lianh',
      driverHealth: 'Driver aen',
      ready: 'Computer Use cungj gwnz. Cingj boux cungj app, caeuq gwnz.'
    },
    uninstall: {
      dangerZone: 'Weiq danger fwenj',
      confirm: 'Gwnz cungyez',
      action: 'Cungyez OpenAmer',
      guiTitle: 'Cungyez Chat GUI cungz nde',
      guiDesc: 'Cawz lienz desktop app nde. OpenAmer boux, config ndei, chat ndei cungz cawz.',
      guiConsequence: 'desktop Chat GUI nde (app nde, data ndei)',
      liteTitle: 'Cungyez GUI + boux, cungz data ndei',
      liteDesc: 'Cawz app nde, OpenAmer boux nde, haeuj cungz config, chat, secrets ndei, cunghgoz weij lai.',
      liteConsequence: 'Chat GUI nde, OpenAmer boux nde (config, chat, secrets cungz cawz)',
      fullTitle: 'Cungyez cungz nde',
      fullDesc: 'Cawz app nde, boux nde, yongh data cungz nde - config, chat, job ndei, secrets, logs.',
      fullConsequence: 'CUNGZ NDE - Chat GUI, OpenAmer boux, config, chat, secrets, logs ndei cungz nde'
    },
    billingUi: {
      threshold: 'Kaej',
      thresholdAria: 'Cunghgoz zauh kaej',
      reloadTo: 'Cunghgoz baenz',
      reloadToAria: 'Cunghgoz zauh cunghgoz baenz ci',
      turnOffQuestion: 'Cauj cunghgoz zauh?',
      turnOff: 'Cauj',
      disable: 'Gvangjaz',
      openVerification: 'Daj yenzvang lienz',
      dismiss: 'Hauj',
      waiting: 'Cingj ndei yenzvang laux…',
      verifyToContinue: 'Yenzvang vah haj raeh',
      openPortal: 'Daj yinzhangz',
      currentPlan: 'Guhciz baenz',
      scheduled: 'Yenqcaz',
      downgrade: 'Ndei baenz',
      backToBilling: 'Hauj daeuj faet cuengh',
      plans: 'Baenz',
      noPlans: 'Guhciz mbouj miz baenz ndei gvangj baenz raeh.',
      tryAgain: 'Cingj haeuj'
    },
    memoryProvider: {
      loadFailed: error => `Ngoz cangj setingz mbouj ndaeng: ${error}`,
      retry: 'Cingj haeuj',
      loading: 'Ngoz cangj setingz ndaeng...',
      settingsTitle: label => `${label} setingz`,
      pillSet: label => `${label} cangj`,
      pillUnset: label => `${label} mbouj cangj`,
      fullConfig: 'Guhciz setingz…'
    }
  },
  language: {
    label: 'Vah',
    description: 'Gaeuj vah hawj gienhminz desktop.',
    saving: 'Cungh vah…',
    saveError: 'Gaenj vah mbouj baenz',
    switchTo: 'Bienq vah',
    searchPlaceholder: 'Ra vah…',
    noResults: 'Mbouj raen vah'
  },
  skills: {
    skillArchivedTitle: 'Ginengz cangq',
    skillArchivedMessage: 'Ndaej dauqma leh openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cimh ginengz cungzsim',
      search: 'Cimh',
      searching: 'Dangq cimh...',
      connectingHubs: 'Dangq ciep gij ginengz cungzsim...',
      connectedHubs: 'Cungzsim ciep le:',
      featured: 'Ginengz daegbied',
      landingHint:
        'Cimh cungzsim daeuj yawj gij ginengz ndaej cang, daeuj guenfueng suijinj, GitHub caeuq sevei gij daeuj.',
      noResults: 'Cungzsim mbouj raen ginengz doxdaengh.',
      installed: 'Cang le',
      install: 'Cang',
      installing: 'Dangq cang...',
      uninstall: 'Dauqcang',
      uninstalling: 'Dangq dauqcang...',
      updateAll: 'Gengq gij cang le',
      updating: 'Dangq gengq...',
      preview: 'Yawjgonq',
      scan: 'Canj',
      scanning: 'Dangq canj...',
      close: 'Gven',
      files: 'Vwnzgen',
      noReadme: 'Ginengz neix mbouj miz SKILL.md yawjgonq.',
      trust: {
        builtin: 'ndawcang',
        trusted: 'sinsim',
        community: 'sevei'
      },
      verdictSafe: "An'cenz",
      verdictCaution: 'Siujsim',
      verdictDangerous: 'Yungyiemj',
      policyAllow: 'Cang ndaej',
      policyAsk: 'Yawjgonq cang',
      policyBlock: 'Cang deng cwngcwz gaz',
      noFindings: "Mbouj miz an'cenz fatcauh.",
      updateStarted: 'Dangq gengq gij ginengz cang le...',
      actionFailed: 'Ginengz guh saeh baih',
      actionLog: 'Rizciq saeh',
      loadFailed: 'Ginengz cungzsim daih baih',
      previewFailed: 'Ginengz yawjgonq baih',
      scanFailed: "An'cenz canj baih",
      searchFailed: 'Cungzsim cimh baih',
      resultCount: (count, ms) => `${count} umphumela${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isikhathi siphelile: ${sources}`,
      findings: count => `${count} kutholwa${count === 1 ? '' : 's'}`,
      installStarted: name => `Kufakwa ${name}...`,
      uninstallStarted: name => `Kususwa ${name}...`
    },
    tabSkills: 'Amakhono',
    tabToolsets: 'Izixhobo',
    tabMcp: 'MCP',
    tabHub: 'Hlola i-Hub',
    all: 'Zonke',
    searchSkills: 'Sesha amakhono...',
    searchToolsets: 'Sesha izixhobo...',
    refresh: 'Vusa amakhono',
    refreshing: 'Kuvuswa amakhono',
    loading: 'Kupakwa ukufeza...',
    noSkillsTitle: 'Akunamkhono atholakile',
    noSkillsDesc: 'Zama ukusesha kangcono noma ikhatheri engenayo.',
    noToolsetsTitle: 'Akunazixhobo zitholakile',
    noToolsetsDesc: 'Zama umbuzo wokusesha ophambene.',
    noDescription: 'Akunencazelo.',
    configured: 'Kusethiwe',
    needsKeys: 'Kudinga amakhiye',
    visionModelHint:
      'UbuBoni busebenzisa ukuhlela kwakho komodeli wesisusa — umodeli onamandla wezithombe kuthathwa khona, hhayi ngokwe-umphakathi lapha.',
    visionModelLink: 'Khetha umodeli wobuboni kuSettings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} izixhobo zivulekile`,
    configureToolset: label => `Hlela ${label}`,
    toggleToolset: label => `Phendula isixhobo sika-${label}`,
    skillsLoadFailed: 'Ubuqeqeshi bungahloli ukufaka',
    toolsetsRefreshFailed: 'Izixhobo zingahloli ukususa kabusha',
    skillEnabled: 'Ubuqeqeshi buvulekile',
    skillDisabled: 'Ubuqeqeshi buvalekile',
    toolsetEnabled: 'Isixhobo sivulekile',
    toolsetDisabled: 'Isixhobo sivalekile',
    appliesToNewSessions: name => `${name} isebenzela izigaba ezintsha.`,
    failedToUpdate: name => `Kungahloli ukususa kabusha ${name}`,
    sortMostUsed: 'Kushicilelwe kakhulu',
    sortAlpha: 'A daengz Z',
    sortMostUsedDesc: '↓ Kushicilelwe kakhulu',
    sortLeastUsedAsc: '↑ Kushicilelwe kancane',
    enableAll: 'Vula zonke',
    disableAll: 'Vala zonke',
    disableUnused: 'Vala ezingasetshenziswanga',
    bulkUpdated: count => `Kusushwe kabusha ${count} ${count === 1 ? 'item' : 'items'} ezigabeni ezintsha.`,
    bulkNoChange: 'Akukho okusha.',
    usageCount: count => `setshenziswe ${count}×`,
    provenance: {
      agent: 'Kufundisiwe',
      bundled: 'Kwakhiwe ngaphakathi',
      hub: 'I-Hub'
    },
    emptyNoneFound: noun => `Akukho ${noun} olutholakele`,
    emptyNothingMatches: query => `Akukho okufanayo ne-“${query}”.`,
    emptyNoneAvailable: noun => `Akukho ${noun} elinokusethenziswa manje.`,
    changesApplyNewSessions: 'Izinguquko zisebenzela izigaba ezintsha.',
    skillUpdated: 'Ubuqeqeshi busushwe kabusha',
    edit: 'Hlela',
    archive: 'Gcina',
    tabPlugins: '插件',
    searchPlugins: 'Caek plugins...',
    pluginsCount: n => `${n} aen pluginh`,
    pluginsEmptyTitle: 'Mouj plugins daekcaek',
    pluginsEmptyDesc: 'Gyak caek Git repository goeng — agent plugins dwk gvaq ndaej gyak caek.',
    pluginsNoMatch: 'Mouj plugin couh caek nih',
    pluginsLoadFailed: 'Mouj dwk loak plugins',
    pluginsInstall: 'Ancang',
    pluginsInstallOk: name => `Plugin "${name}" gyak caek rox`,
    pluginsInstallFailed: 'Gyak caek bouxloek',
    pluginsInstallPlaceholder: 'owner/repo roxnaeuz https://github.com/owner/repo',
    pluginsRescan: 'Hwjcaek',
    pluginsRescanFailed: 'Hwjcaek bouxloek',
    pluginsStatusDisabled: 'Gvangq',
    pluginsStatusEnabled: 'Gvangz',
    pluginsSearchFailed: 'GitHub caek bouxloek',
    pluginsDiscoverAction: query => `Caek GitHub gyaj "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} canggo miz byau openamer-plugin vih "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub gouj mouj "${query}" — caek ndaej caek repository cwj openamer-plugin topic, GitHub caek miz dwk yinzxingz gouj goujloek. Gyak caek owner/repo cwzcwz goeng gyaj.`,
    pluginsStatusInactive: 'Miz gvangz',
    pluginsToggleFailed: 'Mouj dwk mbouj plugin daengzcaz'
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'Mienbanj yungh',
        detail: 'Token, cij, caeuq hozdung gihnwngz'
      },
      sessions: {
        title: 'Benj doihvah',
        detail: 'Caz, dingj caeuq gvanjleix doihvah'
      },
      system: {
        title: 'Mienhbanj hihdungj',
        detail: 'Cinghgaengj dou vangj, ginhloeg, hwnj moq/genghmoq'
      }
    },
    providerNavigate: 'Byaij',
    providerSessions: 'Sesion',
    refresh: 'Cawqmoq',
    refreshing: 'Cawqmoq...',
    noResults: 'Mbouj miz gezgoj doxdaengh.',
    pinSession: 'Dingj sesion',
    unpinSession: 'Gej dingj sesion',
    exportSession: 'Ok sesion',
    deleteSession: 'Cawz sesion',
    noSessions: 'Lij mbouj miz sesion.',
    gatewayRunning: 'Gvengqcanj saenq hozdung',
    gatewayStopped: 'Gvengqcanj saenq dingz',
    restartGateway: 'Haiq gvengqcanj saenq',
    gatewayRestartFailed: 'Haiq gvengqcanj saenq satbai.',
    updateOpenAmer: 'Cawqmoq OpenAmer',
    actionRunning: 'gvaq',
    actionDone: 'sat',
    actionFailed: 'satbai',
    actionStartedWaiting: 'Hozdung hainduj, caj cangdai...',
    loadingStatus: 'Dwk cangdai...',
    recentLogs: 'Gekiengq gyawj',
    noLogs: 'Lij mbouj miz gekiengq dwk.',
    statSessions: 'Sesion',
    statApiCalls: 'API heuh',
    statTokens: 'Token haeuj/ok',
    statCost: 'Cij gvaiq',
    loadingUsage: 'Dwk yungh...',
    retry: 'Caij lwnz',
    dailyTokens: 'Token ngoenz',
    input: 'haeuj',
    output: 'ok',
    noDailyActivity: 'Mbouj miz hozdung ngoenz.',
    topModels: 'Moxing dings',
    noModelUsage: 'Lij mbouj miz yungh moxing.',
    topSkills: 'Gihnwngz dings',
    noSkillActivity: 'Lij mbouj miz hozdung gihnwngz.',
    logFile: 'Vwnzgen gekiengq',
    logLevel: 'Cangj',
    maintenance: {
      resetUser: 'Haej saw yungh',
      resetAll: 'Haej saw songh',
      resetFailed: 'Haej saw hwngq faij',
      running: 'Cungh...',
      viewLog: 'Doz loz',
      runOps: 'Caz bingh',
      doctor: 'Caz bingh seizneix',
      doctorDesc: 'Caz ancienz ancoeng, beiceu, caeuq boux hawj fuzvu',
      securityAudit: 'Sawjcaz ancienz',
      securityAuditDesc: 'Gienzvas boizci caeuq ginwngz, ra sietdingh miz yungzheih',
      backup: 'Hawj bak份',
      backupDesc: 'Yungh Zip dam boizci、geiqwnh、ginwngz caeuq vaqvah',
      debugShare: 'Faenhyiengj baugau diuzsiz',
      debugShareDesc:
        'Cenz baugau aeuz ok sinsik mij caeuq rizceh, ndaej lienzciep faenhyiengj (6 si mwhlaeng swiauh eng)',
      debugShareRunning: 'Cingq cenz baugau diuzsiz...',
      debugShareLinks: 'Lienzciep faenhyiengj',
      debugShareFailed: 'Faenhyiengj baugau diuzsiz mbouj baenz',
      copyLink: 'Dauh lienzciep',
      linkCopied: 'Dauh lienzciep liux',
      curator: 'Bouxbien ginwngz',
      curatorDesc: 'Youq aenlaeng gienzvas, dawz ginwngz gaeuq daihleix gwnz ciengh dauq',
      curatorPaused: 'Dingz seiz le',
      curatorActive: 'Cingq yungh',
      curatorDisabled: 'Gaemh yungh le',
      curatorLastRun: when => `Yungh gyaez gwnz ${when}`,
      curatorNeverRan: 'Mbouj cengz yungh',
      pause: 'Dingz seiz',
      resume: 'Yungh daengz',
      runNow: 'Yungh seizneix',
      memoryData: 'Soqgi geiqniemh',
      memoryDataDesc: 'Vwnzgenh geiqniemh ndaw haeuj moix baez doiqvah',
      memoryProvider: name => `Bouxboux hawj cingq yungh: ${name}`,
      builtinMemory: 'miz ndaw',
      memoryFile: 'Geiqnyiemh daibyauj (MEMORY.md)',
      userFile: 'Cwzliuh bouxyungh (USER.md)',
      bytes: size => size,
      empty: 'hung',
      resetMemory: 'Sietdingh geiqnyiemh dauq',
      resetConfirm: target => `Laux ${target} ma? Mbuengq laux liux couh mbouj ndaej dauq.`,
      resetDone: files => `Laux ${files} liux.`,
      actionStarted: name => `${name} hai liux — cawq doeg nyiedciq...`,
      actionFailed: name => `${name} hai mbouj ndaej`
    },
    close: 'Gvaij cungh lwnh',
    paletteTitle: 'Cungh lwnh',
    back: 'Hiev',
    searchPlaceholder: 'Nyemh haeuj, ndeuq, yil',
    goTo: 'Cung baenz',
    goToSession: 'Cung baenz haeuj',
    branches: 'Lanh',
    commands: 'Lwnh',
    commandCenter: 'Cungh lwnh',
    appearance: 'Loyz',
    settings: 'Ciuq lwnh',
    changeTheme: 'Dangj loyz',
    changeColorMode: 'Dangj moz lienz…',
    pets: {
      title: 'Gvei',
      placeholder: 'Nyemh gvei…',
      loading: 'Haej zfangj gvei…',
      error: 'Mbod mbouj cungh zfangj gvei.',
      staleBackend: 'Cungh qaek OpenAmer vunz gvei — coz gvan cung gvaq ndeq gvei.',
      empty: 'Mbouj yungh gvei.',
      turnOff: 'Gvaij',
      turnOn: 'Cingj',
      installed: 'Cingj baenz',
      generatedTag: 'Bouj',
      adoptFailed: 'Mbod mbouj ci gvei.',
      toggleFailed: 'Mbod mbouj dangj gvei.',
      noneAvailable: 'Mbouj yungh gvei — cienj yungh gvei raeuj.'
    },
    generatePet: {
      title: 'Bouj gvei',
      placeholder: 'Cauj gvei vunz bouj…',
      promptHint: 'Cauj cin, cingj Enter bouj seiq yenz.',
      readyHint: 'Cingj Enter bouj seiq yenz.',
      generate: 'Bouj',
      generating: 'Bouj…',
      retry: 'Cingj bouj',
      hatch: 'Bung',
      spawning: 'Bung…',
      hatching: 'Bung gvei…',
      hatchingSub: 'Hingj gvei…',
      hatched: 'Dit het uitgebroei!',
      hatchRow: (_state, done, total) => `Skets raam ${done} van ${total}…`,
      hatchComposing: 'Sit dit aanmekaar…',
      hatchSaving: 'Byna daar…',
      namePlaceholder: "Gee jou troeteldier 'n naam",
      staleBackend: 'Dateer OpenAmer op om troeteldiere te genereer.',
      backgroundHint: 'Jy kan dit sluit — OpenAmer sal jou kennis gee wanneer dit klaar is.',
      slowProviderHint: "Dit kan 'n paar minute neem",
      remix: 'Cauh youh',
      remixConfirmTitle: 'Remix hierdie voorkoms?',
      remixConfirmBody:
        "Dit genereer 'n vars stel konsepte deur써 hierdie een as beginpunt te gebruik. Dit kan 'n paar minute neem.",
      genericError: "Generasie het misluk — probeer weer of kies 'n voorstel.",
      referenceImageTooLarge: 'Verwysingsbeeld is te groot. Gebruik een onder 16 MB.',
      referenceImageInvalid: "Kon nie daardie verwysingsbeeld lees nie. Probeer 'n PNG, JPG, WebP, of GIF.",
      adopt: 'Adopteer',
      startOver: 'Begin oor'
    },
    startInBranch: branch => `Nuwe gesprek in ${branch}`,
    installTheme: {
      title: 'Installeer tema…',
      pageTitle: 'Installeer tema',
      placeholder: 'Soek in die VS Code Marketplace...',
      loading: 'Soek in die Marketplace...',
      error: 'Kon nie die Marketplace bereik nie.',
      empty: 'Geen ooreenstemmende temas nie.',
      install: 'Cuengq haeuj',
      installing: 'Installeer...',
      installed: 'Geïnstalleer',
      installs: count => `Anhcang ${count} baez`
    },
    settingsFields: 'Instellingsvelde',
    mcpServers: 'Gij fuzvuq MCP',
    archivedChats: 'Gij daez vah haeuj dangq',
    sections: {
      maintenance: 'Veizhoh',
      sessions: 'Gij daez vah',
      system: 'Hihdungj',
      usage: 'Caeuq yungh'
    },
    sectionDescriptions: {
      maintenance: 'Cinzduenh, beiyungh, gvanjleix caeuq soqgiu ndaej geiq',
      sessions: 'Souz caeuq gvanjleix gij daez vah',
      system: 'Canghdai, nizceq caeuq gij cungj hihdungj',
      usage: 'Gij token, feiyungh caeuq gij hozdung ginwngz ciuq seizgan'
    },
    nav: {
      newChat: {
        title: 'Doihvah moq',
        detail: 'Hai doihvah moq'
      },
      settings: {
        title: 'Sietdingh',
        detail: 'Boihci OpenAmer banj cohdaiz'
      },
      skills: {
        title: 'Nengzlig',
        detail: 'Ginengz, gunghgu caeuq MCP fuzvugi'
      },
      messaging: {
        title: 'Siujsik',
        detail: 'Sietdingh Telegram, Slack, Discord caeuq gwnzde'
      },
      artifacts: {
        title: 'Gozsanh',
        detail: 'Lanz neiyungz genjcawh'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Vah daengz doengh ${count}`,
    days: count => `${count} ngoenz`,
    actualCost: cost => `caen ${cost}`,
    noUsage: period => `Mbouj miz yunghliangh youq ${period} ngoenz doengh gvaq.`,
    actions: count => `${count} hanhdung`,
    logSearchPlaceholder: 'Lig hangz ginhloeg...'
  },
  cron: {
    days: {
      '0': 'Nghwz Nyiz',
      '1': 'Nghwz Nwngz',
      '2': 'Singhgiz ngeih',
      '3': 'Singhgiz sam',
      '4': 'Singhgiz seiq',
      '5': 'Singhgiz haj',
      '6': 'Singhgiz loeg',
      '7': 'Singhgiz ngoenz'
    },
    topOfHour: 'Youq gak aen cung hwnj',
    newCron: 'Cron moq',
    emptyDescNew:
      'Anbaih aen prompt hawj guh hong youq gwnz cron expression. OpenAmer yaek guh hong de, caeuq sungsinh gietsig daengz baih mwngz genj.',
    emptyDescSearch: 'Lij yungh aen loeg ra gvangq lai.',
    emptyTitleNew: 'Vanz lij mbouj miz hong anbaih',
    emptyTitleSearch: 'Mbouj miz doxngamj',
    last: 'Baez gonq:',
    next: 'Baez laeng:',
    noRuns: 'Vanz mbouj miz baez guh',
    manage: 'Guanjleix',
    showRuns: 'Yawj baez guh',
    hideRuns: 'Bik baez guh',
    runHistory: 'Lizsij guh hong',
    actionsTitle: 'Dongcok hong cron',
    resume: 'Lienz cron',
    pause: 'Dingz cron',
    resumeTitle: 'Lienz',
    pauseTitle: 'Dingz',
    triggerNow: 'Guh cihneix',
    edit: 'Gaij cron',
    deleteTitle: 'Cawz hong cron?',
    deleteDescPrefix: 'Aen neix yaek cawz',
    deleteDescSuffix: 'daihciengh. De yaek dingz guh cihneix.',
    deleting: 'Cawz yawz...',
    resumed: 'Cron lienz dauq',
    paused: 'Cron dingz',
    triggered: 'Cron guh cihneix',
    deleted: 'Cron cawz',
    created: 'Cron sengj',
    updated: 'Cron gaij',
    failedLoad: 'Hwnj gij hong cron baez bax',
    failedUpdate: 'Gaij hong cron baez bax',
    failedTrigger: 'Guh hong cron baez bax',
    failedDelete: 'Cawz hong cron baez bax',
    close: 'Gvangq cron',
    title: 'Hong dinghseiz',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Ra hong cron...',
    loading: 'Dangq yied hong cron...',
    states: {
      enabled: 'Hai',
      scheduled: 'Dinghseiz',
      running: 'Dangq',
      paused: 'Dingz',
      disabled: 'Gvangq',
      error: 'loek',
      completed: 'sat'
    },
    deliveryLabels: {
      local: 'Daizmienh neix',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Youjden'
    },
    scheduleLabels: {
      daily: 'Ngoenz ngoenz',
      weekdays: 'Ngoenz hong',
      weekly: 'Singhgiz singhgiz',
      monthly: 'Ndwen ndwen',
      hourly: 'Dienj dienj',
      'every-15-minutes': 'Miz 15 funz',
      custom: 'Zingzeng'
    },
    scheduleHints: {
      daily: 'Miz ngyiz 9:00 AM',
      weekdays: 'Monday gae Friday 9:00 AM',
      weekly: 'Miz Monday 9:00 AM',
      monthly: 'Miz ngyiz gae ngyiz gae ngyiz 9:00 AM',
      hourly: 'Miz ngyiz gae ngyiz',
      'every-15-minutes': 'Miz 15 funz',
      custom: 'Cron syntax huen gae ngyiz'
    },
    dayFallback: value => `ngyiz ${value}`,
    everyDayAt: time => `Maix ndei dwg ${time}`,
    weekdaysAt: time => `Maix ndei mbouj rox ${time}`,
    everyDayOfWeekAt: (day, time) => `Maix ${day} dwg ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Dwgiem dinh ${dayOfMonth} dwg ${time}`,
    everyHourAt: minute => `Maix ndei dwg :${minute}`,
    actionsFor: title => `Hanhdoengj daengz ${title}`,
    failedSave: 'Baih loh cunjh cron',
    editTitle: 'Gaij cunjh cron',
    createTitle: 'Cunjh cron moux',
    editDesc: 'Gaij cunjh, prompts, aeu caeuq cungj daengz. Gaij rox dwg cangh ndeu lai.',
    createDesc: 'Cunjh prompts guh tự động. Suj yungh cron syntax loih cauj mbouj dingh, dajbi "maix 15 fanh".',
    nameLabel: 'Mingz',
    namePlaceholder: 'Zau gvau',
    promptLabel: 'Naeuz',
    promptPlaceholder: 'Zonzang gvau mboz Slack threads hnyu gvau email gvau top 5...',
    frequencyLabel: 'Boujdo',
    deliverLabel: 'Song daej',
    deliverNeedsHomeChannel: 'Siet yiz home channel couh',
    modelLabel: 'Mozhing',
    modelDefault: 'Moezde (model global)',
    customScheduleLabel: 'Schedule zidingyi',
    customPlaceholder: '0 9 * * * hnyu weekdays at 9am',
    customHint: 'Cron expression, hnyu phrases like "every hour" hnyu "weekdays at 9am".',
    optional: 'Yizding',
    promptRequired: 'Prompt yaoz.',
    promptScheduleRequired: 'Prompt bae schedule yaoz.',
    scheduleRequired: 'Schedule yaoz.',
    scriptOnlyEditHint: 'Job script-only (no AI prompt). Job id:',
    saveChanges: 'Cunz cingz',
    createAction: 'Daeuj cron',
    tabs: {
      jobs: 'Gungjuz',
      blueprints: 'Mold'
    },
    blueprints: {
      tab: 'Mold',
      startFrom: 'Kaij couh',
      custom: 'Dinfwngz',
      subtitle: 'Automations yizding',
      dialogDesc: 'Tianj details bae schedule it.',
      scheduleIt: 'Daeuj schedule',
      scheduling: 'Dangz daeuj schedule...',
      scheduled: 'Blueprint daeuj schedule',
      loading: 'Dangz loading blueprints...',
      failedLoad: 'Load blueprints failed',
      emptyTitle: 'Miz blueprints available',
      emptyDesc: 'Backend nih miz automation blueprints available'
    }
  },
  sidebar: {
    groupAriaUngrouped: 'Ciuq dieghong faen cuz hoihvah',
    showProjects: 'Yawj hongsaeh',
    showSessions: 'Yawj hoihvah',
    groupTitleGrouped: 'Gej cuz hoihvah',
    groupTitleUngrouped: 'Ciuq dieghong faen cuz',
    allPinned: 'Gij neix cungj dwg dingh. Gej dingh aen vah ndeu daeuj yawj youq gij moq.',
    shiftClickHint: 'Aeu Shift diem aen vah ndeu daeuj dingh',
    noWorkspace: 'Mbouj miz dieghong',
    noProject: 'Mbouj miz hongsaeh',
    projectEmpty: 'Cix mbouj miz hoihvah',
    noSessions: 'Cix mbouj miz hoihvah',
    projects: {
      sectionLabel: 'Hongsaeh',
      newButton: 'Hongsaeh moq',
      createTitle: 'Hongsaeh moq',
      createDesc: 'Sij mingz aen dieghong ndeu caeuq biek aen veizgiz ndeu rox lai.',
      renameTitle: 'Gaiq mingz hongsaeh',
      addFolderTitle: 'Biek veizgiz',
      namePlaceholder: 'lumj Skunkworks',
      foldersLabel: 'Veizgiz',
      ideaLabel: 'Giva',
      ideaPlaceholder: 'Hongsaeh neix gangj gijmaz? (saw youq IDEA.md)',
      ideaGenerate: 'Caux giva',
      ideaGenerating: 'Cingj caux…',
      ideaShuffle: 'Dauqlaeb mubanj',
      noFolders: 'Cix mbouj biek veizgiz.',
      addFolder: 'Biek veizgiz',
      primaryBadge: 'cujyau',
      removeFolder: 'Cawz',
      create: 'Caux',
      menu: 'Dongzcoz hongsaeh',
      menuRename: 'Gaiq mingz',
      menuAppearance: 'Yienghsiengq',
      noColor: 'Mbouj miz saek',
      menuAddFolder: 'Biek veizgiz',
      menuSetActive: 'Sij baenz houzdoengh',
      menuDelete: 'Cawz',
      reveal: 'Hais youq veizgiz',
      copyPath: 'Copi loh',
      removeFromSidebar: 'Yied youq gaiqbian',
      createFailed: 'Caux hongsaeh mbouj ndaej',
      staleBackend:
        'Gaijmoq backend OpenAmer de cauh gij hobwz — backend mwngz lau gvaq app desktop neix (Gvihding → Gaijmoq → Backend).',
      deleteConfirm:
        'Neix dwij gij hobwz caengz caeu youq OpenAmer. Gij faenj, git repos, caeuq worktrees mbouj bienq.',
      startWork: 'Worktree moq',
      newWorktreeTitle: 'Worktree moq',
      newWorktreeDesc: 'Sij mingz ngaz hawj worktree neix.',
      branchPlaceholder: 'lumj my-feature',
      baseBranchPlaceholder: 'Ra ngaz…',
      baseBranchNone: 'Mbouj raen ngaz',
      startWorkFailed: 'Mbouj ndaej cauh worktree',
      convertBranch: 'Bienq ngaz…',
      convertBranchTitle: 'Bienq ngaz',
      convertBranchDesc: 'Hai ngaz hawj ok, roxnaeuz cauh worktree hawj aen ngaz youz ndeu.',
      convertBranchPlaceholder: 'Ra ngaz…',
      convertBranchInstead: 'Bienq aen ngaz miz bailaen',
      branchOpenExisting: 'hai',
      branchSwitchHome: 'Bienq baema ranz',
      branchCreateWorktree: 'worktree moq',
      branchesLoading: 'Yaeuj ngaz…',
      noBranches: 'Mbouj raen ngaz',
      removeWorktree: 'Dwij worktree',
      removeWorktreeFailed: 'Mbouj ndaej dwij worktree (miz gij bienq mbouj caeu?)',
      removeWorktreeConfirm:
        'Dwij de youq git (dwij aen mugluz worktree; ngaz caengz youq), roxnaeuz cij biep aen lane youq sidebar caeuq dwk worktree youq disk.',
      removeWorktreeDirty:
        'Worktree neix miz gij bienq mbouj caeu. Aenq dwij de (vut gij bienq haenx), roxnaeuz cij biep lane caeuq dwk de youq disk.',
      forceRemove: 'Aenq dwij',
      back: 'Gij hobwz cungj',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Hai ${label}`,
      reorder: label => `Baij ${label}`,
      toggle: label => `Cienq ${label} doxgangj`
    },
    loading: 'Yaeuj…',
    loadMore: 'Yaeuj lai',
    row: {
      pin: 'Dingq',
      unpin: 'Dwij dingq',
      copyId: 'Cop ID',
      export: 'Ok',
      branchFrom: 'Ngaz',
      rename: 'Gaij mingz',
      archive: 'Cangq',
      newWindow: 'Lengq moq',
      hideTabBar: 'Biep dab bar',
      openInNewTab: 'Hai youq dab moq',
      openInSplit: 'Hai youq mbaet',
      copyIdFailed: 'Mbouj ndaej cop ID session',
      sessionActions: 'Gij hong session',
      actionsFor: title => `Hong vih ${title}`,
      sessionRunning: 'Doxgangj guh youq',
      needsInput: 'Aeu mwngz haeuj',
      waitingForAnswer: 'Caj mwngz dap',
      finishedUnread: 'Sat — caengz doeg',
      backgroundRunning: 'Hong baihlaeng byaij',
      handoffOrigin: platform => `Gyau daeuj youq ${platform}`,
      ownedByProfile: profile => `Cangq: ${profile}`,
      renamed: 'Gaijmingz',
      renameFailed: 'Gaijmingz satbai',
      renameTitle: 'Gaijmingz ciengz',
      renameDesc: 'Hawj ciengz neix aen mingz ndei geiq. Hoengq couh cingq.',
      untitledPlaceholder: 'Ciengz mbouj miz mingz',
      untitledChat: id => `Ciengz ${id}`,
      ageNow: 'seizneix',
      ageDay: 'ngoenz',
      ageHour: 'cung',
      ageMin: 'faen'
    },
    nav: {
      'new-session': 'Session xin',
      skills: 'Nengzlig',
      messaging: 'Saenq',
      artifacts: 'Cwngzgoj'
    },
    searchAria: 'Caek sessions',
    searchPlaceholder: 'Caek sessions…',
    clearSearch: 'Cingq ra',
    noMatch: query => `Mbouj miz ciengz hab “${query}”.`,
    results: 'Gezgoj',
    pinned: 'Guenj',
    sessions: 'Doxgangj',
    cronJobs: 'Hong Cron',
    groupAriaGrouped: 'Cij doxgangj baenz biuj ndeu',
    newSessionIn: label => `Doxgangj moq youq ${label}`,
    showMoreIn: (count, label) => `Cij lai ${count} youq ${label}`,
    loadCount: step => `Cai ${step} lai`,
    dateDivider: {
      today: 'Ngoenzneix gonq',
      yesterday: 'Ngoenzlwenz',
      thisWeek: 'Singhgiz neix gonq',
      lastWeek: 'Singhgiz gonq',
      thisMonth: 'Ndwen neix gonq'
    }
  },
  composer: {
    transcribingDictation: 'Geiq dingqsij',
    voiceDictation: 'Dingqsij sing',
    speakReplies: 'Doeg wngdap ok sing',
    stopSpeakingReplies: 'Dingz doeg wngdap ok sing',
    lookupLoading: 'Caz…',
    lookupNoMatches: 'Mbouj miz doxdaengq.',
    lookupTry: 'Sawq',
    lookupOr: 'roxnaeuz',
    commonCommands: 'Minghlenh ciengzyungh',
    hotkeys: 'Genjndat',
    helpFooter: 'Hai banj daengx · backspace gven',
    commandDescs: {
      '/help': 'Minghlenh caeuq genjndat daengx bouh',
      '/clear': 'Hai aen doengx moq',
      '/resume': 'Lienz aen doengx gonq',
      '/details': 'Gvanj ceng saeq geiqsing',
      '/copy': 'Cok gaiq genj roxnaeuz saeq bouxbang laeng',
      '/quit': 'Ok openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Canjgauj vwnzgen, maeg, url, git',
      'composer.slash': 'Banj minghlenh slash',
      'composer.help': 'Bang vaiq neix (delete gven)',
      'composer.sendNewline': 'Soengq · Shift+Enter guh hang moq',
      'composer.sendQueued': 'Soengq baez laeh',
      'keybinds.openPanel': 'Genz banj genj daengx bouh',
      'composer.cancel': 'Gven popover · hoiq run',
      'composer.history': 'Lunh popover / lizsij'
    },
    attachUrlTitle: 'Bak aen URL',
    attachUrlDesc: 'OpenAmer bae aeu yiep neix, bauq de daeuj guh yijenq baez neix.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Aeu URL daengx bouh, lumj',
    attach: 'Bak',
    attachmentOnly: 'Baez bak dingh',
    emptyTurn: 'Baez hoengq',
    editingInComposer: 'Gaiq youq composer',
    editingQueuedInComposer: 'Gaiq baez laeh youq composer',
    queueEdit: 'Gaiq',
    queueSendNext: 'Baez laeh',
    queueSend: 'Soengq',
    queueDelete: 'Cawz',
    queueResume: 'Lienz',
    queueResumeTip: 'Dingz daengz — lienz soengq baez laeh',
    message: 'Saenq',
    wakingProfile: profile => `Singj ${profile}…`,
    placeholderStarting: 'Hainduj OpenAmer...',
    placeholderReconnecting: 'Caiq doxgap daengz OpenAmer…',
    placeholderFollowUp: 'Soengq vah dauqlaeng',
    newSessionPlaceholders: [
      'Raeuz caux gijmaz?',
      'Hawj OpenAmer guh aen hong',
      'Mwngz siengj gijmaz?',
      'Gangj ok gij mwngz aeu',
      'Raeuz gaijgiet gijmaz?',
      'Cam gijmaz cungj ndaej',
      'Haih youq aen muzbyau'
    ],
    followUpPlaceholders: [
      'Soengq vah dauqlaeng',
      'Biangj vah gangjmingz',
      'Gaijndei gij yienzgeq',
      'Baezlaeng guh gijmaz?',
      'Cix guh bae',
      'Cix bae naj',
      'Diuzcingj roxnaeuz cix guh'
    ],
    startVoice: 'Hai doxgangj sing',
    queueMessage: 'Bauq youq baiz',
    steer: 'Gaem baez guh seizneix',
    stop: 'Dingz',
    send: 'Soengq',
    speaking: 'Dangj gangj',
    transcribing: 'Dangj geiq',
    thinking: 'Dangj siengj',
    muted: 'Dingz sing',
    listening: 'Dangq nyi',
    muteMic: 'Miz sing maijgohfungh',
    unmuteMic: 'Hai sing maijgohfungh',
    stopListening: 'Dingz nyi caeuq soengq',
    stopShort: 'Dingz',
    endConversation: 'Sat sing doxgyau',
    endShort: 'Sat',
    stopDictation: 'Dingz sij',
    queued: count => `${count} Baiz la`,
    queuedPaused: count => `${count} Baiz la — Dingz`,
    attachments: count => `${count} Fujgen${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'Dauj maz song',
    queueStuckBody: 'Dauj maz song dwg song lo. Noaz dawz hwnj dauj — cak song lai.',
    previewUnavailable: 'Yiengzciengz boudwz',
    previewLabel: label => `Yawj rox ${label}`,
    couldNotPreview: label => `Boudwz yiengzciengz ${label}`,
    removeAttachment: label => `Daih ${label}`,
    dictating: 'Dingz',
    preparingAudio: 'Bouh yamj',
    speakingResponse: 'Gou dah',
    readingAloud: 'Duz daengz',
    themeSuggestions: 'Ciengzciengz miz gouh',
    noMatchingThemes: 'Miz gouh boux couh.',
    themeTryPre: 'Cak ',
    themeTryPost: '.',
    attachLabel: 'Cungj',
    files: 'Wenjjian…',
    folder: 'Munz…',
    images: 'Yiengz…',
    pasteImage: 'Dah yiengz',
    url: 'URL…',
    promptSnippets: 'Dauj doakdoak…',
    tipPre: 'Cingz: da ',
    tipPost: ' rai wenjjian hwnj.',
    snippetsTitle: 'Dauj doakdoak',
    snippetsDesc: 'Gou dauj caq lai da hwnj bouhzauj.',
    dropFiles: 'Daih wenjjian lai cungj',
    dropSession: 'Daih lai lienz neix',
    snippets: {
      codeReview: {
        label: 'Daim caih',
        description: 'Caih cizci gouhcingz rai caizgai, doakdoak maz youq, doak caih maz youq.',
        text: 'Mbouh caih neix rai caizgai, caizgai, doak caih maz youq.'
      },
      implementationPlan: {
        label: 'Sizbingz bouh',
        description: 'Dauh yitiu bouhfa caiz gouh daim, rai diff dawz jingjying.',
        text: 'Mbouh bouh yitiu sizbingz bouh gaizsim caiz gouh daim.'
      },
      explainThis: {
        label: 'Baek neix',
        description: 'Baek daim gouhcingz bouh rai lienz wenjjian yiujyao.',
        text: 'Mbouh baek neix gouhcingz bouh rai gouz wenjjian yiujyao.'
      }
    },
    promptLab: {
      title: 'Prompt yenzfang',
      description: 'Sou, yiu leix, boq cangj yown prompt.',
      searchPlaceholder: 'Souj prompt',
      saved: 'Cangj de prompt',
      savedEmpty: 'Cingj cangj de prompt',
      topicsTitle: 'Leix',
      showLess: 'Ndeu mbouj yil',
      showMore: 'Ndeu yil doz',
      filterAll: 'Dox',
      filterCore: 'OpenAmer',
      filterOwn: 'Gueq yown',
      empty: 'Mbouj youq prompt',
      emptyHint: 'Cingj yil leix, boq soq sou.',
      newPrompt: 'Moq prompt',
      newPromptTitle: 'Biaoj',
      newPromptBody: 'Prompt cwenj [placeholders]',
      savePrompt: 'Cangj prompt',
      cancelPrompt: 'Cingjdiuq',
      bookmark: 'Biaoj prompt',
      unsavePrompt: 'Cingq biaoj',
      removePrompt: 'Cingq prompt',
      suggestedByCore: 'OpenAmer genj',
      createdByYou: 'Ndei cangj',
      insertHint: 'Daj yil prompt, cangj dauq baenz',
      topics: {
        analyze: 'Fenx',
        ask: 'Genz',
        assist: 'Zonz',
        followUp: 'Genz-da',
        code: 'Code',
        create: 'Genz-caiz',
        edit: 'Gau-caiz',
        learn: 'Hau-caiz',
        optimize: 'Gau-caiz-da',
        personalize: 'Genz-caiz-da',
        prepare: 'Genz-caiz-da',
        troubleshoot: 'Gau-caiz-da'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Compare AI with manual analysis'
        },
        'compare-options': {
          body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
          title: 'Weigh options A and B'
        },
        'compare-history': {
          body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
          title: 'Compare past performance'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'Summarize tool differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
          title: 'Separate cause from symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'Turn a claim into a measurement'
        },
        'clarify-scope': {
          body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
          title: 'Clarify before building'
        },
        'challenge-assumptions': {
          body: 'List every assumption this plan makes about [area]. Mark which ones are verified and which are guesses.',
          title: 'Expose hidden assumptions'
        },
        'whats-missing': {
          body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
          title: 'What is still missing'
        },
        'decision-record': {
          body: 'Write a short decision record for [decision]: context, options considered, choice, consequences, and what would reverse it.',
          title: 'Write a decision record'
        },
        'second-opinion': {
          body: 'Act as a skeptical reviewer of [plan or code]. Where would you bet it breaks first, and what is the cheapest guard against that?',
          title: 'Get a second opinion'
        },
        'plan-my-day': {
          body: 'Sort the open work in this project by impact and pick the three things I should do today, with the reason for each.',
          title: 'Plan my day'
        },
        'summarize-thread': {
          body: 'Summarize this conversation: decisions made, open questions, and what happens next. Keep it under 150 words.',
          title: 'Summarize this thread'
        },
        'draft-reply': {
          body: 'Draft a reply to [message] in my voice: short, factual, no filler. Name the one thing I still need from them.',
          title: 'Draft a reply'
        },
        checklist: {
          body: 'Turn [goal] into an ordered checklist with a verification step per item, so nothing can be marked done without evidence.',
          title: 'Turn this into a checklist'
        },
        'meeting-notes': {
          body: 'Turn these notes into action items with owner and next step, then list what is still undecided.',
          title: 'Notes into actions'
        },
        'resume-work': {
          body: 'Read the current state of this project and tell me exactly where we stopped, what is verified, and the single next step.',
          title: 'Resume where we stopped'
        },
        'find-open-todos': {
          body: 'Search this project for TODO, FIXME and half-finished code paths, then rank them by risk if left alone.',
          title: 'Find open ends'
        },
        'recap-session': {
          body: 'Recap the last session on [topic]: what changed on disk, what was only claimed, and what still needs proof.',
          title: 'Recap the last session'
        },
        'catch-up-changes': {
          body: 'Show me what changed in this repo since [date or commit] and separate behaviour changes from refactors and formatting.',
          title: 'Genzing gaez'
        },
        'restore-context': {
          body: 'Gaez [task] gaez gaez repo gaez notes: gaez gaez, gaez gaez, gaez gaez.',
          title: 'Huan gaez'
        },
        'code-review': {
          body: 'Genzing gaez gaez, gaez gaez gaez gaez. Gaez gaez, gaez gaez gaez.',
          title: 'Genzing code'
        },
        'implementation-plan': {
          body: 'Gaez gaez gaez: gaez, gaez, gaez, gaez.',
          title: 'Gaez gaez'
        },
        'explain-this': {
          body: 'Gaez gaez gaez gaez: gaez, gaez, gaez.',
          title: 'Gaez code'
        },
        'write-tests': {
          body: 'Gaez gaez gaez, gaez gaez. Gaez gaez gaez.',
          title: 'Gaez gaez'
        },
        'find-bug': {
          body: 'Gaez gaez [symptom]. Gaez gaez, gaez gaez, gaez gaez.',
          title: 'Gaez bug'
        },
        'tighten-diff': {
          body: 'Gaez gaez gaez gaez. Gaez gaez gaez.',
          title: 'Gaez diff gaez'
        },
        'scaffold-feature': {
          body: 'Gaez [feature] gaez: gaez, gaez, gaez gaez. Gaez gaez.',
          title: 'Gaez feature'
        },
        'write-readme': {
          body: 'Gaez README gaez: gaez, gaez, gaez, gaez.',
          title: 'Gaez README'
        },
        'api-endpoint': {
          body: 'Gaez endpoint [resource]: gaez, gaez, gaez gaez gaez. Gaez gaez.',
          title: 'Gaez endpoint'
        },
        'ui-component': {
          body: 'Gaez [component] gaez: gaez, gaez, gaez gaez, gaez gaez.',
          title: 'Gaez UI component'
        },
        'sample-data': {
          body: 'Gaez gaez [entity]: 20 gaez gaez gaez.',
          title: 'Gaez gaez'
        },
        'rename-across': {
          body: 'Cungj [old name] henz [new name] yiengz cawx gwn, cungj gwn ceiq mung, yiengz gwn sil, yiengz gwn gwnfeiz. Ciuq gwnz lienz henz gwnz saw.',
          title: 'Cungj yiengz gwn code'
        },
        'extract-function': {
          body: 'Ciuq [block] baeuj baenz mingz haeujfun, cungj gwn ceiq mung. Ciuq gwnz yiengh, cungj gwnz saw baenz mingz cawx gwn.',
          title: 'Ciuq baenz haeujfun'
        },
        'migrate-api': {
          body: 'Ciuq [call site] baeuj [new API]. Ciuq gwnz lienz yiengz yiengh gwnz, cungj gwn ceiq mung yiengz yiengh.',
          title: 'Ciuq baeuj API'
        },
        'update-deps': {
          body: 'Cungj [dependency] baeuj baenz yenz nanz cin, ciuq gwnz ceiq mung, cungj gwnz saw cawx gwnz baenz, cungj gwnz saw gwnfeiz baeuj gwnz.',
          title: 'Cungj gwn yiengz'
        },
        'format-pass': {
          body: 'Ciuq gwnz bienzliengh [path] cungj gwnz yiengh commit, cungj gwnz yiengh gwnz cawx gwn. Ciuq gwnz saw gwnfeiz cungj gwnz.',
          title: 'Ciuq gwnz bienzliengh yiengh'
        },
        'tour-codebase': {
          body: 'Cungj kwng yiengz gwn code daeuj: haj ngeiq yiengz sij cawx gwnz yiengh, cungj gwnz lienz, yiengz yiengh yenz.',
          title: 'Daij gwn code'
        },
        'teach-concept': {
          body: 'Ciuq kwng [concept] cungj gwnz gwn kwng gwn [related thing], cungj gwnz yiengh yiengh cawx gwnz, cungj gwnz yiengh yiengh.',
          title: 'Ciuq kwng gwn'
        },
        'trace-dataflow': {
          body: 'Ciuq [value] cungj gwnz dingh baeuj gwnz, ciuq gwnz baeuj cangz gwnz cungj gwnz saw. Ciuq gwnz lienz yiengz yiengh baenz yiengz.',
          title: 'Ciuq gwnz liu'
        },
        'quiz-me': {
          body: 'Ciuq kwng [topic] cungj gwnz haj ngeiq cawx gwnz cungj gwnz cungj gwnz, ciuq gwnz saw kwng gwnz mbouj.',
          title: 'Ciuq kwng'
        },
        'reading-list': {
          body: 'Cungj kwng yiengz gwn [topic] lienz: yiengz yiengh gwnz yiengh, yiengz yiengh cawx gwnz cungj gwnz saw, cungj gwnz saw cawx gwnz mbouj.',
          title: 'Ciuq gwnz lienz'
        },
        'profile-hotpath': {
          body: 'Ciuq gwnz [path or function] cungj gwnz saw haj ngeiq cawx gwnz yiengh, cungj gwnz lienz yiengz yiengh. Ciuq gwnz mbouj gwnz baeuj gwnz, ciuq gwnz saw gwnz yiengh.',
          title: 'Ciuq gwnz cawx gwnz'
        },
        'reduce-tokens': {
          body: 'Ciuq [prompt or request] gwnz token cawx gwnz cungj gwnz cungj gwnz, ciuq gwnz mbouj cawx gwnz cungj gwnz gwnz gwnz baeuj gwnz. Ciuq gwnz saw gwnz cawx gwnz cungj gwnz.',
          title: 'Ciuq gwnz token cawx gwnz'
        },
        'cache-plan': {
          body: 'Ciuq gwnz [call] gwnz cache: gwnz yiengh, gwnz cangj, gwnz gwnz cawx gwnz, cungj gwnz ceiq mung cawx gwnz gwnz mbouj gwnz.',
          title: 'Genzang cache'
        },
        'query-tuning': {
          body: 'Genzang [query] gvax, gvax plan gvax gvax. Gvax plan mbeiz, gvax gvax gvax.',
          title: 'Tuning query'
        },
        'bundle-size': {
          body: 'Gvax [bundle] gvax [size] gvax gvax, gvax gvax. Gvax size gvax.',
          title: 'Gvax bundle'
        },
        'set-tone': {
          body: 'Gvax [tone, e.g. blunt and short]. Code gvax commits gvax English.',
          title: 'Set tone'
        },
        'set-format': {
          body: 'Gvax result gvax, gvax three lines. Gvax preamble, gvax summary.',
          title: 'Set answer format'
        },
        'define-boundaries': {
          body: 'Gvax rules: always [do this], never [do that]. Gvax gvax.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store context: [fact]. Gvax gvax.',
          title: 'Remember context'
        },
        'explain-my-style': {
          body: 'Gvax messages, gvax working style five points, gvax change.',
          title: 'Read style'
        },
        'release-checklist': {
          body: 'Gvax release checklist [version]: verified, ships, announced, rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Gvax migration plan [change]: steps, safe runs, verify stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Gvax test plan [feature]: cases, one test, first write.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'Gvax risks [plan]: likelihood, impact, early signal.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Gvax rollback plan [change]: steps back, data preserved, prove rollback.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'Bauj [bug] yiengh ndei fangz, sawj ndei baenz cuengh. Yungh fangz baenz ndei ndei cingj vih yungh ndei ndei.',
          title: 'Bauj yiengh fangz'
        },
        'read-stacktrace': {
          body: 'Cungj ndei stack trace, cwnz ndei yiengh dik lienz gwnz ngoz, cingj cungj gwnz baenz yiengh ndei baenz.',
          title: 'Cungj stack trace'
        },
        'flaky-test': {
          body: 'Cingj [test] baenz cuengh yiengh: hae ndei yiengh, gwnz yiengh, hox hae? Cungj yiengh yienz, cingj yungh yiengh baenz ndei ndei.',
          title: 'Yungh [test] baenz ndei ndei'
        },
        'env-diff': {
          body: 'Cingj gwnz yiengh',
          title: 'Yungh gwnz baenz cuengh ndei ndei'
        },
        'recover-state': {
          body: 'Gwnz ndei baenz cuengh: [symptom]. Cingj gwnz yiengh cungj ndei, yungh yiengh yiengh, cingj yungh yiengh dik lienz baenz yienz ndei baenz yiengh.',
          title:
            'Cingj gwnz yiengh [thing] ndei baenz ndei ndei, gwnz yiengh ndei baenz cuengh: yungh yiengh, rox, gwnz yiengh, yienz yiengh.'
        }
      }
    }
  },
  modelPicker: {
    loadFailed: 'Mbouj ndaej cang mozhingz',
    noAuthenticatedProviders: 'Mbouj miz boux hawj cingqmingz.',
    pro: 'Canghyienz',
    proNeedsSubscription: 'Mozhingz Canghyienz aeu dingqyiek OpenAmer boiz ngaenz.',
    free: 'Mienxfeiq',
    freeTier: 'Caengz mienxfeiq',
    priceTitle: 'Gijcienz ndaem / ok moix bak fanh token',
    wasPrice: 'gvaq',
    title: 'Vuenh mozing',
    current: 'seizneix:',
    unknown: '(mbouj rox)',
    search: 'Sai vunz hawj caeuq mozing...',
    noModels: 'Mbouj raen mozing.',
    addProvider: 'Gya vunz hawj'
  },
  modelVisibility: {
    title: 'Mozhingz',
    search: 'Cimh mozhingz',
    noAuthenticatedProviders: 'Mbouj miz boux hawj cingqmingz.',
    addProvider: 'Gyah boux hawj…'
  },
  shell: {
    windowControls: 'Guenj cangq',
    paneControls: 'Guenj mienhbanj',
    appControls: 'Guenj yinghyungq',
    modelMenu: {
      search: 'Cimh mozhingz',
      noModels: 'Cimh mbouj raen mozhingz',
      editModels: 'Gaiq mozhingz…',
      refreshModels: 'Swenq moq mozhingz',
      fast: 'Vaij'
    },
    modelOptions: {
      noOptions: 'Mbouj miz gij genj hawj mozhingz neix',
      options: 'Gij genj',
      thinking: 'Ngeix',
      fast: 'Vaij',
      effort: 'Rengz',
      minimal: 'Saeu',
      low: 'Daej',
      medium: 'Cungh',
      high: 'Sang',
      xhigh: 'Sang lai',
      max: 'Daih',
      ultra: 'Daihsang',
      updateFailed: 'Gaiq moq genj mozhingz mbouj baenz',
      fastFailed: 'Gaiq moq hongz vaij mbouj baenz'
    },
    gatewayMenu: {
      gateway: 'Gvanhkouj',
      connected: 'Lienzhaez',
      connecting: 'Cingq lienzhaez',
      offline: 'Mbouj lienz',
      inferenceReady: 'Tuiqleq ndaej',
      inferenceNotReady: 'Tuiqleq mbouj ndaej',
      checkingInference: 'Cazyawj caiq',
      disconnected: 'Mbouj doxgap',
      openSystem: 'Hai banj hidungj',
      connection: label => `Lienzciep: ${label}`,
      recentActivity: 'Hozdung gyawjneix',
      viewAllLogs: 'Yawj cungj geiqloeg →',
      messagingPlatforms: "Bingzdaiz sin'giz"
    },
    approvalMode: {
      title: 'Mozsiz bingjcinj',
      ariaLabel: mode => `Mozsiz bingjcinj: ${mode}`,
      manual: 'Soujgungj',
      manualDescription: 'Cam gonq gij hozdung aeu bingjcinj',
      smart: 'Conghmingz',
      smartDescription: 'Cihdungq bingjdingh hozdung caeuq cam mwh aeu',
      off: 'Gven',
      offDescription: 'Guh mbouj miz doengjjeiz daezsingj'
    },
    statusbar: {
      unknown: 'mbouj rox',
      restart: 'haeuj moq',
      update: 'gaijmoq',
      updateInProgress: 'Gaijmoq cingq guh',
      commitsBehind: (count, branch) => `${count} baez geiq${count === 1 ? '' : 's'} laeng ${branch}`,
      desktopVersion: version => `OpenAmer Gwnzdaiz v${version}`,
      backendVersion: version => `Baihlaeng v${version}`,
      clientLabel: version => `Boux cingj v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Giz gyae: ${host}`,
      connectionCloud: host => `Fwx: ${host}`,
      connectionCloudTooltip: host => `Lwnh ndaw OpenAmer Cloud caeuq ${host} · cih ndaej caiqgij`,
      connectionSshTooltip: host => `Lwnh ndaw SSH caeuq ${host} · cih ndaej caiqgij`,
      connectionRemoteTooltip: host => `Lwnh ndaw backend cawj baenz ${host} · cih ndaej caiqgij`,
      backendLabel: version => `baihlaeng v${version}`,
      commit: sha => `dingh ${sha}`,
      branch: branch => `ngaenz ${branch}`,
      closeCommandCenter: 'Guhpiz Center Minghling',
      openCommandCenter: 'Hownj Center Minghling',
      showTerminal: 'Hienj terminal',
      hideTerminal: 'Dungh terminal',
      gateway: 'Douroen',
      gatewayReady: 'Mbuengj baenz',
      gatewayNeedsSetup: 'aeu anbaiz',
      gatewayChecking: 'youq cazyawj',
      gatewayConnecting: 'youq doxgap',
      gatewayOffline: 'mbouj youq muengx',
      gatewayRestarting: 'youq hwnjdauq…',
      gatewayTitle: 'Canghdai bakdou tuiqlij OpenAmer',
      agents: 'Daihlij',
      closeAgents: 'Gven daihlij',
      openAgents: 'Hai daihlij',
      subagents: count => `${count} daihlij laj${count === 1 ? '' : 's'}`,
      failed: count => `${count} baih`,
      running: count => `${count} youq byaij`,
      cron: 'Seizgan',
      openCron: 'Gae cron jobs',
      webhooks: 'Gouqmuengx',
      openWebhooks: 'Gae webhooks',
      starmap: 'Geiqsing Duz',
      openStarmap: 'Gae memory graph',
      turnRunning: 'Zau gae',
      currentTurnElapsed: 'Siz gae',
      contextUsage: 'Context gae',
      contextUsagePanel: {
        categories: {
          conversation: 'Gau gae',
          mcp: 'MCP',
          memory: 'Geiqsing',
          rules: 'Gvaz',
          skills: 'Gvaz-gong',
          subagent_definitions: 'Subagent gvaz-ding',
          system_prompt: 'Dingh heiqvan',
          tool_definitions: 'Tool gvaz-ding'
        },
        empty: 'Gvaz-daan mien gvaz',
        loading: 'Dangz caih faenh',
        percentFull: percent => `${percent}% Man`,
        title: 'Context gvaz-daan',
        tokenSummary: (used, max) => `${used} / ${max} Duz`
      },
      openContextUsage: 'Open context gvaz-daan breakdown',
      session: 'Cihva',
      runtimeSessionElapsed: 'Seiz yungh gvaq bae',
      yoloOn: 'YOLO hwnj — cihdung doengzeiq mingling youhei. Diemh daeuj gven. Shift+diemh bienq de daengz cienzgiuz.',
      yoloOff: 'YOLO gven — diemh daeuj cihdung doengzeiq mingling youhei. Shift+diemh bienq de daengz cienzgiuz.',
      modelNone: 'mbouj miz',
      noModel: 'mbouj miz mozhingz',
      switchModel: 'Bienq mozhingz',
      openModelPicker: 'Hai genj mozhingz',
      modelPinned: 'Mwngz dingh gveng; doxgang moq yungh neix, mbouj yungh Cezdingh cizdingz.',
      modelTitle: (provider, model) => `Mozhingz · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  messaging: {
    search: 'Sou doz...',
    loading: 'Cingj doz cungh...',
    loadFailed: 'Cingj doz cungh faij',
    states: {
      connected: 'Cungj',
      connecting: 'Cungj',
      disabled: 'Gvaq',
      fatal: 'Faij',
      gateway_stopped: 'Doz cungh gvangj',
      not_configured: 'Daj boz lienz',
      pending_restart: 'Daj hauj gvangj',
      retrying: 'Haej try',
      startup_failed: 'Hauj cungh faij'
    },
    unknown: 'Miz',
    hintPendingRestart: 'Hauj doz cungh hauj gvangj, vunz yiengh vunz.',
    hintGatewayStopped: 'Hauj doz cungh hauj gvangj, cungj.',
    credentialsSet: 'Gauj ciu zoq',
    needsSetup: 'Daj boz lienz',
    gatewayStopped: 'Doz cungh gvangj',
    getCredentials: 'Daj lienz gauj',
    openSetupGuide: 'Haej boz lienz',
    required: 'Gwnz',
    recommended: 'Gwnz',
    noTokenNeeded: 'Yen cungh doz mbouj daj token. Haej boz lienz, vunz hauj gvangj.',
    enabled: 'Hauj',
    disabled: 'Gvaq',
    unsavedChanges: 'Mbouj ciu',
    saving: 'Cingj ciu...',
    saveChanges: 'Ciu vunz',
    saved: 'Ciu zoq',
    replaceValue: 'Vunz yiengh yiengq',
    openDocs: 'Haej dok',
    restartToApply: 'Yen vunz vunz gvangj yiengh hauj doz cungh gvangj.',
    restartToReconnect: 'Gauj ndaengz vunz gvangj yiengh hauj doz cungh gvangj.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        help: 'Haej `@BotFather` ciu bot, vunz vunz token ndei.',
        label: 'Linghbaiz vunz gih',
        placeholder: 'Ndaep linghbaiz vunz gih Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID bouxyungh Telegram aeu ndaej',
        help: 'Genyi yungh. Yungh ID soq daeuj gvaq @userinfobot, yungh dauh ndaek faen raix. Mbouj miz neix, bouxlawz cungj ndaej fat saenq riengz hawj vunz gih mwngz.'
      },
      TELEGRAM_PROXY: {
        label: 'URL daihleix',
        help: 'Cij aeu yungh youq ndaw vangj Telegram ngaiz gvan.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Biauqciq gihsizwng',
        help: 'Youq ndaw Discord Developer Portal caux aen yingyung, dem aen gihsizwng, caemh neix daep biauqciq de.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID bouxyungh Discord ndaej yinyinx',
        help: 'Dozgi. Yungh dauh byauq faen ID bouxyungh Discord.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Yiengh dauqloiz',
        help: "daih'it, sojmiz, roxnaeuz gvan."
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Yinyinx sojmiz bouxyungh Discord',
        help: 'Cij yungh neix fazhanj. Dangq dwg caen, bouxlawz cungj ndaej hawj gihsizwng fasong siusik riengz, mbouj aeu youq ndaw danhmingz yinyinx.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID binzdau roengz',
        help: 'Binzdau gihsizwng yungh fa siusik roengzdoengh (geizgaj dingzseiz okduz, dingzsingj).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Mingz dauq cawj',
        help: 'Mingz dauq cawj aenqneix aeu naeuz roengz giloeg caeuq soh ok cingzangh.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Hawj bouh yungh iMessage daengxboh yungh',
        help: 'Dangh aenqneix dwg caen, mboq ra bouh yungh youq danh hawj yungh BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Hawj bouh yungh Mattermost daengxboh yungh'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Dauq cawj'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Hawj bouh yungh QQ daengxboh yungh'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Dauq cawj QQ',
        help: 'Dauq roxnaeuz coemx moegdingh aeu soengq cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Mingz dauq cawj QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Mamiz gihsaeuh Slack',
        help: 'Cang haeuj aen app Slack mwngz le, aeu mamiz gihsaeuh daeuj OAuth & Gienzhanh.',
        placeholder: 'Dap linghbaiz gihvunz Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Linghbaiz wngqyungh Slack',
        help: 'Yungh linghbaiz gwnz caengz wngqyungh aeu doiq Socket Mode.',
        placeholder: 'Dap linghbaiz wngqyungh Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID boux yungh Slack aeu hawj yungh',
        help: 'Daeznyienh. Yungh dauh fwenjh ID boux yungh Slack.'
      },
      MATTERMOST_URL: {
        label: 'URL gih fugsaeh',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Linghbaiz gihvunz'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID boux yungh aeu hawj yungh',
        help: 'Daeznyienh. Yungh dauh fwenjh ID boux yungh Mattermost.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL gih fugsaeh cawj',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Biuji fangzvaen'
      },
      MATRIX_USER_ID: {
        label: 'ID boux yungh giekai',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID boux yungh Matrix hawj yungh',
        help: 'Cienyi yungh. Yungh dauh douh faen ID boux yungh, ciuq yiengh @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL giuz Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL giuz REST signal-cli dangq guh hong.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Hauh denva',
        help: 'Hauh denva caezgin youq giuz signal-cli mwngz.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Boux yungh Signal hawj yungh',
        help: 'Daeznaeuz yungh. Yungh dauh fwenjgek gij ma daengq Signal.'
      },
      WHATSAPP_ENABLED: {
        label: 'Hai gij gyaeujlienz WhatsApp',
        help: 'Aen cuenqgi baihlaj neix cizdung cawz. Gaej guh gijmaz, cijseiz mwngz rox mwngz aeu de.'
      },
      WHATSAPP_MODE: {
        label: 'Yiengh gyaeujlienz'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Gij vunz yungh WhatsApp aeu ndaej',
        help: 'Daeznaeuz yungh. Yungh dauh fwenjgek soux dienhva roxnaeuz ID WhatsApp.'
      }
    },
    advanced: count => `Gaujgip (${count})`,
    clearField: key => `Laux hung ${key}`,
    enableAria: name => `Hai ${name}`,
    disableAria: name => `Gven ${name}`,
    platformEnabled: name => `${name} dajhai le`,
    platformDisabled: name => `${name} gven le`,
    setupSaved: name => `Sazyangh ${name} baujcun le`,
    keyCleared: key => `${key} cingq de le`,
    setupUpdated: name => `Sazyangh ${name} gaijyiengh le.`,
    failedUpdate: name => `Mbouj ndaej gaijyiengh ${name}`,
    failedSave: name => `Mbouj ndaej baujcun ${name}`,
    failedClear: key => `Mbouj ndaej cingq ${key}`,
    platformIntro: {}
  },
  agents: {
    streaming: 'Liw lai',
    files: 'Doxsoh',
    ageNow: 'Yiet saw',
    close: 'Sluit agente',
    title: 'Spawn-boom',
    subtitle: 'Regstreekse subagent-aktiwiteit vir die huidige beurt.',
    emptyTitle: 'Geen regstreekse subagente nie',
    emptyDesc: "Wanneer 'n beurt werk delegeer, stroom kind-agente hul vordering hier.",
    running: 'Loop',
    failed: 'Het misluk',
    done: 'Klaar',
    moreFiles: count => `+${count} meer lêers`,
    delegation: index => `Delegasie ${index}`,
    workers: count => `${count} daiqleix guh hong`,
    workersActive: count => `${count} cingq hong`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} cingq hong`,
    failedCount: count => `${count} guh mbouj ndaej`,
    toolsCount: count => `${count} gunghgiz`,
    filesCount: count => `${count} vwnzgen`,
    updatedAgo: age => `opgedateer ${age}`,
    ageSeconds: seconds => `${seconds} miuz gonq`,
    ageMinutes: minutes => `${minutes} fun gonq`,
    ageHours: hours => `${hours} diemj gonq`,
    ageDays: days => `${days} ngoenz gonq`,
    durationSeconds: seconds => `${seconds} miuz`,
    durationMinutes: (minutes, seconds) => `${minutes} fun ${seconds} miuz`,
    tokens: value => `${value} cwsuz`
  },
  webhooks: {
    all: '(gya)',
    deliverOnly: 'Cungh ka',
    createdTitle: 'Dingyungh hoengj',
    createdSecretHint: 'Miz gwnjbauj — gwnj ndei miz cieng baenz.',
    secretOnce: 'Miz (cieng baenz)',
    done: 'Gvaq',
    fieldName: 'Mingz',
    fieldNamePlaceholder: 'Lix e.g. github-push',
    fieldDescription: 'Shumshau',
    fieldDescriptionPlaceholder: 'Gwnj webhook yungh (yungh bya)',
    fieldEvents: 'Miz',
    fieldEventsPlaceholder: 'Comma wnq, gya ndei couh cungj',
    fieldSkills: 'Gik',
    fieldSkillsPlaceholder: 'Gik mingz, comma wnq (yungh bya)',
    fieldDeliver: 'Cungj baenz',
    fieldDeliverOnly: 'Cungh payload ka',
    fieldPrompt: 'Gwnj',
    fieldPromptPlaceholder: 'Gwnj agent yungh gwnj webhook (yungh bya)',
    nameRequired: 'Mingz bwq ya',
    create: 'Cungj',
    creating: 'Cungj gwn...',
    created: 'Hoengj',
    copy: 'Copj',
    deliverOptions: {
      log: 'Lod',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Yinli',
      github_comment: 'Gij gangj GitHub'
    },
    search: 'Saeu gij gou lienjvangj...',
    loading: 'Cingq doeg gij gou lienjvangj...',
    loadFailed: 'Doeg gij gou lienjvangj mbouj ndaej',
    subscriptions: (count: number) => `Dingqyied (${count})`,
    hint: 'Gaij dingqyied le, mwh gij aen sou dwg cingq hong, couh gaij daengz eng. Gij dingqyied aeu dingz mbouj sou gij saeh aeu haeuj.',
    empty: 'Vij caengz miz dingqyied gou lienjvangj.',
    disabledTitle: 'Gij sou gouj vangj gvan lo',
    disabledBody:
      'Gouj vangj miz bingzdaiz conghgyan bonjfaenh. Hai de youq dineix, couh ndaej sou gij saehgen HTTP haeujdaeuj; cij miz dingqyuez faet boux dauq Telegram, Discord, Slack roxnaeuz rongz gadaengh, cij aeu rongz daengqvaq.',
    enable: 'Hai gouj vangj',
    enabling: 'Cingq hai...',
    enabled: (name: string) => `Hai lo: "${name}"`,
    disabled: (name: string) => `Gvan lo: "${name}"`,
    enableRow: 'Hai',
    disableRow: 'Gvan',
    delete: 'Coux',
    deleting: 'Cingq coux...',
    deleted: 'Gouj vangj coux lo',
    deleteTitle: 'Coux gouj vangj',
    deleteDescPrefix: 'Nih cwz cwz baek ',
    deleteDescSuffix: '. Nih mouj dwk hwjgoanz.',
    deleteFailed: (name: string) => `Baek "${name}" bouxloek`,
    toggleFailed: (name: string) => `Gengsin "${name}" bouxloek`,
    newSubscription: 'Ciengz dinghzci',
    restarting: 'Gateway hwjkaeuj...',
    restartNeeded: 'Webhooks gvangz rox, daengj gateway ranz dwk hwjkaeuj ciengz goanz dawj receiver dwk loak loak.',
    restartGateway: 'Hwjkaeuj gateway',
    restartingGateway: 'Hwjkaeuj...',
    restartFailed: (detail: string) => `Gateway hwjkaeuj bouxloek${detail}`,
    enabledRestarting: 'Webhooks gvangz; gateway hwjkaeuj...',
    webhookUrl: 'Vebhuk URL',
    createFailed: (detail: string) => `Daeuj ${detail} bouxloek`
  },
  profiles: {
    close: 'Gwnj profiles',
    nameHint: 'Luzgingh, nuq, hyphen, gwn underscore. Byae ndei ciengh lau nuq.',
    search: 'Sauj profiles...',
    loading: 'Profiles loading...',
    newProfile: 'Profile dingh',
    allProfiles: 'Profiles gya',
    showAllProfiles: 'Show profiles gya',
    manageProfiles: 'Profiles management…',
    color: 'Aen…',
    autoColor: 'Dingh gwn',
    noProfiles: 'Cingj mien pꜷofai.',
    selectPrompt: 'Jap pꜷofai dae ndeu cienj.',
    refresh: 'Cingh pꜷofai',
    refreshing: 'Cingh pꜷofai',
    rename: 'Hwnz mingz',
    renameMenu: 'Hwnz mingz…',
    editSoul: 'Hwnz SOUL.md…',
    copySetup: 'Khop setup',
    copying: 'Cingh khop...',
    notSet: 'Cingj caq',
    soulDesc: 'System prompt caq persona instructions, Vunz yungh yienh pꜷofai.',
    soulOptional: 'Gwn yaw',
    soulPlaceholderEmpty: 'Hanh',
    unsavedChanges: 'Haet couh save',
    loadingSoul: 'Daj SOUL.md...',
    emptySoul: 'SOUL.md hanh — cingh cungj vunz...',
    saving: 'Cingh save...',
    deleteTitle: 'Boq pꜷofai?',
    deleteDescPrefix: 'Za cueng boq',
    deleteDescMid: 'caq boq',
    deleteDescSuffix: 'baujham. Za wnq ngaenz.',
    deleting: 'Cingh boq...',
    createDesc: 'Pꜷofai dwg OpenAmer yinh boux: config, skills caq SOUL.md geq goeng.',
    nameLabel: 'Mingz',
    cloneFrom: 'Cungj luaq',
    cloneFromNone: 'Boux (hauh)',
    cloneFromDesc: 'Khop config, skills caq SOUL.md luaq pꜷofai genj.',
    cloneFromDefault: 'Cungj luaq default',
    cloneFromDefaultDesc: 'Khop config, skills caq SOUL.md luaq default pꜷofai.',
    nameRequired: 'Mingz gwn yaeu.',
    creating: 'Cingh cungj...',
    createAction: 'Cungj pꜷofai',
    title: 'Boux',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Hwanh gyaj ${name}`,
    actionsFor: name => `Gyakveiz gyaj ${name}`,
    colorFor: name => `Sek gyaj ${name}`,
    setColor: color => `Dingh sek ${color}`,
    default: '默认',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Vanzgingj',
    defaultBadge: 'Mwhnyinh',
    modelLabel: 'Mozyingz',
    skillsLabel: 'Gigwngz',
    soulPlaceholder: mode => `Nih cwz system prompt / persona gyaj profile.
Liu kongh baez ${mode} moengzcingz.`,
    soulPlaceholderCloned: 'Fuzhi',
    saveSoul: 'Baujcinz SOUL.md',
    invalidName: hint => `Mingz bouxdwk. ${hint}`,
    renameTitle: 'Mboujmingz profile',
    renameDescPrefix: 'Mboujmingz gengsin profile directory cwz naek wrapper scripts gyaj ',
    renameDescSuffix: '.',
    newNameLabel: 'Ciengz mingz',
    renaming: 'Mboujmingz...',
    created: 'Profile daeuj rox',
    renamed: 'Profile mboujmingz rox',
    deleted: 'Profile baek rox',
    setupCopied: 'Setup command fuzhi rox',
    soulSaved: 'SOUL.md cunh rox',
    failedLoad: 'Loak profiles bouxloek',
    failedDelete: 'Baek profile bouxloek',
    failedCopy: 'Fuzhi setup command bouxloek',
    failedLoadSoul: 'Loak SOUL.md bouxloek',
    failedSaveSoul: 'Save SOUL.md mienzau',
    failedCreate: 'Create profile mienzau',
    failedRename: 'Rename profile mienzau'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ukwenziwa kwe-software kusebenza — isiboniso esingenazantsi sitholakele (${reason}). Ukukhazimula kwe-GPU kucinwe ukuze kuthintelwe ukutshabalalisa.`
  },
  starmap: {
    title: 'Umgrafu Wokukhumbula',
    subtitle: (nodes, clusters) => `${nodes} ubuqeqeshi kwezi ${clusters} izigaba`,
    close: 'Sluit geheuegraf',
    refresh: 'Verfris',
    memory: 'Gij geiq',
    filterAll: 'Alles',
    filterUsed: 'Gebruik',
    filterLearned: 'Geleer',
    viewGraph: 'Grafiek',
    loadFailed: 'Kon nie geheuegraf laai nie',
    loading: 'Laai…',
    emptyTitle: 'Nog niks geleer nie',
    emptyDesc: 'Soos OpenAmer vaardighede en herinneringe vir jou werk bou, verskyn hulle hier.',
    share: 'Deel kaart',
    shareHint:
      'Kopieer die kode om hierdie kaart te deel, of plak een om dit te laai. Dit sluit slegs die uitleg in, nie jou geheue- of vaardigheidsteks nie.',
    shareTitle: 'Importeer / eksporteer kaart',
    sharePlaceholder: "Plak 'n kaartkode…",
    copy: 'Kopieer kaartkode',
    copied: 'Gekopieer!',
    importMap: "Importeer 'n kaart",
    importBtn: 'Laai',
    importEmpty: "Plak 'n kaartkode om dit te laai.",
    importSuccess: nodes => `Kaart gelaai met ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'geïmporteerde kaart',
    resetToMine: 'Terug na my kaart'
  },
  artifacts: {
    search: 'Caek artifacts...',
    refresh: 'Roengz artefact',
    refreshing: 'Dangz refresh artifacts',
    indexing: 'Cawq artefact phiên lamh',
    tabAll: 'Gou',
    tabImages: 'Aen dox',
    tabFiles: 'Vwnzgen',
    tabLinks: 'Lienzgiep',
    noArtifactsTitle: 'Miz artifacts found',
    noArtifactsDesc: 'Generated images bae file outputs daej appear here as sessions produce them.',
    failedLoad: 'Artifacts load failed',
    openFailed: 'Hai mbouj ndaej',
    itemsImage: 'siengq',
    itemsLink: 'lienzgiep',
    itemsFile: 'vwnzgen',
    itemsGeneric: 'gienh',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ndaw ${total}`,
    goToPage: (itemLabel, page) => `Daej ${itemLabel} page ${page}`,
    colTitleLink: 'Biuzdiz lienzgez',
    colTitleFile: 'Mingz',
    colTitleDefault: 'Title / mingz',
    colLocationLink: 'URL',
    colLocationFile: 'Loh',
    colLocationDefault: 'Dieg',
    colSession: 'Hoivah',
    kindImage: 'Siengq',
    kindFile: 'Vwnzgen',
    kindLink: 'Lienzgez',
    chat: 'Doxgaiq',
    copyUrl: 'Dauq URL',
    copyPath: 'Dauq loh'
  },
  statusStack: {
    agents: 'Doi',
    background: count => `${count} Genzing`,
    subagents: count => `${count} Bawjcan loih${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Bouh ${done}/${total}`,
    running: 'Dangz bouh',
    stop: 'Ting',
    dismiss: 'Daih',
    exit: code => `caiz ${code}`,
    coding: {
      title: 'Bouhsu',
      noBranch: 'Miz zangz',
      detached: 'Lieng',
      clean: 'Cingz',
      changed: count => `${count} gvau`,
      ahead: count => `${count} baihnaj`,
      behind: count => `${count} baihlaeng`,
      review: 'Caih',
      close: 'Gwnz',
      openChanges: 'Haeq caizgai',
      openFile: 'Haeq wenjjian',
      stage: 'Dangq',
      unstage: 'Daih dangq',
      stageAll: 'Dangq gouh',
      viewAsTree: 'Yiengz ciz su',
      viewAsList: 'Yiengz ciz danz',
      revert: 'Hwjloak',
      revertAll: 'Hwjloak gouh',
      revertConfirm: 'Daih caizgai neix wenjjian rai hwjloak ciz caizgai? Neix boudwz hwjloak.',
      revertAllConfirm: 'Daih gouh caizgai rai hwjloak wenjjian ciz caizgai? Neix boudwz hwjloak.',
      staged: 'Dangqlo',
      noChanges: 'Miz caizgai',
      notRepo: 'Bouz git cangj',
      noDiff: 'Miz diff rai yiengz',
      scopeUncommitted: 'Maz tij',
      scopeBranch: 'Zangz',
      scopeLastTurn: 'Baez gonq',
      commit: 'Haeujgya',
      commitAndPush: 'Haeujgya & Soengq bae',
      commitPlaceholder: 'Saenq (⌘↵ geiq)',
      generateCommitMessage: 'Seng saenq geiq',
      stopGenerating: 'Dingz seng',
      createPr: 'Caux PR',
      openPr: 'Hai PR',
      ghMissing: 'Anh GitHub CLI (gh) caeuq dengjlu bae hai PR',
      agentShip: 'Cam OpenAmer hai PR',
      agentShipPrompt:
        'Yawj gij bienq seizneix, geiq gij neix caeuq saenq geiq biucinj cingcuj, doi nga, caeuq hai PR.',
      newBranch: 'Nga moq',
      branchOffFrom: base => `Nga moq daj ${base}`,
      switchTo: branch => `Cienq bae ${branch}`,
      switchFailed: branch => `Mbouj ndaej cienq bae ${branch}`,
      worktrees: 'Gongzuo-shuzhu'
    }
  },
  updates: {
    stages: {
      idle: 'Zai zhunbei...',
      prepare: 'Zai zhunbei...',
      fetch: 'Zai xiazai...',
      pull: 'Gai dao le...',
      pydeps: 'Zai wanzheng...',
      update: 'Zai gajing OpenAmer...',
      rebuild: 'Zai chong-jian desktop app...',
      restart: 'Zai chong-kai OpenAmer...',
      done: 'Gajing wanzheng',
      manual: 'Zai terminal gajing',
      guiSkew: 'Gajing desktop app',
      error: 'Gajing ting-zhi'
    },
    checking: 'Zai chao-zhao gajing...',
    checkFailedTitle: 'Mien-gao chao-zhao gajing',
    tryAgain: 'Chong-shuo',
    notAvailableTitle: 'Mien-gao gajing',
    unsupportedMessage: 'Gez gajing OpenAmer mien-gao zai app lix gajing.',
    connectionRetry: 'Chao-zhao neng-li, chong-shuo.',
    latestBody: 'Nei zai gajing zui xin ban.',
    latestBodyBackend: 'Backend zai gajing zui xin ban.',
    allSetTitle: 'Nei yau-gao le',
    availableTitle: 'Yau xin gajing',
    availableBody: 'Xin ban OpenAmer yau-gao zai install.',
    availableTitleBackend: 'Backend yau xin gajing',
    availableBodyBackend: 'Backend OpenAmer xin ban yau-gao zai install.',
    availableBodyNoChangelog: 'Xin ban yau-gao le. Gez install type mien-gao release notes.',
    updateNow: 'Zai gajing',
    maybeLater: 'Hou-dian gajing',
    moreChanges: count => `+ ${count} gajing${count === 1 ? '' : 's'} zai lix.`,
    manualTitle: 'Zai terminal gajing',
    manualBody: 'Nei zai command line install OpenAmer, so gajing zai neng-li. Paste gez zai terminal:',
    manualPickedUp: 'OpenAmer zai neiz chong-kai shiz gajing xin ban.',
    guiSkewTitle: 'Gajing desktop app',
    guiSkewBody:
      'Backend yau gajing, but desktop app package mien-gao gajing. Gajing hoen chong-install OpenAmer desktop app (AppImage / .deb / .rpm) zai match.',
    copy: 'Fukceq',
    copied: 'Daet cwz',
    done: 'Wanzheng',
    applyingBody:
      'OpenAmer updater zai gajing, hoen chong-kai OpenAmer. Qiong mien-gao chong-kai OpenAmer zai gajing shiz.',
    applyingBodyBackend: 'Remote backend zai gajing hoen chong-kai. OpenAmer zai chong-lian.',
    applyingClose: 'Gez window zai gajing shiz gao-zau, hoen OpenAmer chong-kai.',
    errorTitle: 'Gajing mien-gao wanzheng',
    errorBody: 'Mien-gao gao-zau — mien-gao shiz. Neiz chong-shuo.',
    notNow: 'Mien-gao zai',
    applyStatus: {
      preparing: 'Zai gajing backend...',
      pulling: 'Backend zai gajing...',
      restarting: 'Backend zai chong-kai gajing...',
      notAvailable: 'Gez backend mien-gao gajing.',
      failed: 'Backend gajing shibai.',
      noReturn: 'Backend mien-gao chong-lian. Gajing mien-gao wanzheng — chao-zhao backend host.'
    },
    appErrors: {
      updateLocked:
        'Gajing ting-zhi: gajing OpenAmer window hoen terminal zai run openamer. Gao-zau gao hoen chong-shuo.',
      updateFailed: 'Gajing mien-gao wanzheng. Mien-gao gao-zau — mien-gao shiz. Neiz chong-shuo.'
    }
  },
  install: {
    stageStates: {
      pending: 'Zai deng',
      running: 'Zai install',
      succeeded: 'Wanzheng',
      skipped: 'Ting-guo',
      failed: 'Shibai'
    },
    oneTimeTitle: 'OpenAmer yao install mied-ci',
    unsupportedDesc: platform =>
      `Automated first-launch install mien-gao zai ${platform}. Kai Terminal run command lix, hoen chong-kai app. Hou-dian kai mien-gao gez step.`,
    installCommand: 'Anz mingzcouh',
    copyCommand: 'Daet mingzcouh',
    viewDocs: 'Vien docs install',
    installTo: 'Install gaez',
    retryAfterRun: 'Gaez run gaez -- retry',
    setupChoiceTitle: 'Caux OpenAmer Desktop',
    setupChoiceDesc: 'Connect app ngen gaez OpenAmer gateway, houx install OpenAmer locally gaez computer ngen.',
    connectExistingTitle: 'Connect gaez OpenAmer',
    connectExistingShort: 'Lienz gij miz',
    connectExistingDesc: 'Use remote backend gaez session token houx browser sign-in. Local install mienzang.',
    installLocalTitle: 'Sai OpenAmer youq bonjdeih',
    installLocalDesc: 'Doiq OpenAmer, baez gijzinh Python ne, caux cingh backend gwnz deihneix ne.',
    localStartUnavailable:
      'Caez ciengq dihcaiz aeu haemq rox ndaej deihcaiz. Haeujh OpenAmer Desktop loih, baez yienh deihcaiz.',
    remoteSetupTitle: 'Cangh ndaw OpenAmer gijyinx',
    remoteSetupDesc: 'Caq URL gateway ndei. OpenAmer Desktop mbouj ndaej raeuj aeu token aeuq singj cingq boux haeuj.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'Aeu URL gwnz gateway OpenAmer, baenz https:// mingz ndaw loih.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Dangj raeuj authentication gateway...',
    probeError: 'Mbouj ndaej daengz gateway OpenAmer ndei.',
    identityProvider: 'boux cungj identity ndei',
    authTitle: 'Nyinhcingq',
    authNeedsOauth: provider => `Haeuj aeu ${provider} rox daeuj cenz gateway neix.`,
    authSignedIn: 'Denglu ndaw browser sat le.',
    connected: 'Gyonq le.',
    signIn: 'Denglu',
    signInWith: provider => `Denglu caeuq ${provider}`,
    enterUrlFirst: 'Aeu sij URL gateway gonq.',
    signInIncomplete: 'Fauciengz denglu gven le gonq yencwng sat.',
    tokenTitle: 'Daih sezwu',
    tokenDesc: 'Boq daih sezwu youq ndaw vwnzgen .env gateway gyae.',
    pasteSessionToken: 'Boq daih sezwu',
    incompleteSignInTest: 'Denglu gonq caiq sawq gateway OAuth gven neix.',
    incompleteTokenTest: 'Aeu sij daih sezwu gonq caiq sawq gateway neix.',
    testConnection: 'Sawq gyonq',
    testSucceeded: (baseUrl, version) => `Gauz gvng ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Gauz gvng gvng',
    backToSetup: 'Gvng gvng',
    failedTitle: 'Gauz gvng mbeiz',
    settingUpTitle: 'Gauz gvng OpenAmer Agent',
    finishingTitle: 'Gauz gvng gvng',
    failedDesc:
      'Gauz gvng mbeiz. Windows, gvng mbeiz gvng OpenAmer CLI hveiz gvng. Gvng gvng OpenAmer, gvng gvng. Gvng gvng gvng gvng.',
    activeDesc: 'Gauz gvng gvng. OpenAmer gvng gvng gvng gvng. Gvng gvng gvng gvng.',
    progress: (completed, total) => `${completed} / ${total} gvng`,
    currentStage: stage => ` -- gvng: ${stage}`,
    fetchingManifest: 'Gvng gvng...',
    error: 'Mbeiz',
    hideOutput: 'Heng installer output',
    showOutput: 'Genz installer output',
    lines: count => `${count} mbaep${count === 1 ? '' : 's'}`,
    noOutput: 'Genz output.',
    cancelling: 'Genzing...',
    cancelInstall: 'Genz install',
    transcriptSaved: 'Saw vah caez cunq daengz',
    copiedOutput: 'Dauqgep!',
    copyOutput: 'Dauqgep gij ok',
    reloadRetry: 'Caiq hai caeuq caiq guh'
  },
  onboarding: {
    headerTitle: 'Raeuz caux mwngz caeuq OpenAmer Agent',
    headerDesc:
      'Doxgiet aen canghgungh mozhingz ndeu, couh ndaej hainduj gangjgoj. Daihbug gij xanyienj cungj aeu bungz mbat ndeu.',
    preparingInstall:
      'OpenAmer dang guh rox caeuq. Diuz ndei neix cungj ndaej doiq daeuj haenx doengh baenz boux ndwen.',
    starting: 'Guhne OpenAmer…',
    lookingUpProviders: 'Gawq cungj cungj ndei...',
    collapse: 'Daeuj doengz',
    otherProviders: 'Cungj ndei doengz',
    haveApiKey: 'Gou miz maeij API',
    chooseLater: 'Gou caeuq ndei cungj ndei hauh',
    recommended: 'Guhne',
    connected: 'Gyaeuj',
    featuredPitch: 'Miz caeuq ndei doengz, 300+ moengx deih — goj soengq ndei deih guh OpenAmer',
    fireworksPitch: 'API moengx deih doengz — moengx deih Fireworks',
    openRouterPitch: 'Maeij doengz, baek cungj moengx deih — goj ndei',
    apiKeyOptions: {
      fireworks: {
        short: 'API mozing cizciep',
        description: 'Cizciep daengz mozing youq Fireworks AI.'
      },
      openrouter: {
        short: 'it aen yaek, lai aen mozing',
        description: 'Daih bak aen mozing youq laeng it aen yaek. Ndei guh yiengh caez cang moq.'
      },
      openai: {
        short: 'mozing cungj GPT',
        description: 'Cizciep daengz mozing OpenAI.'
      },
      gemini: {
        short: 'mozing Gemini',
        description: 'Cizciep daengz mozing Google Gemini.'
      },
      xai: {
        short: 'mozing Grok',
        description: 'Cizciep daengz mozing xAI Grok.'
      },
      local: {
        short: 'swhgeij daih',
        description:
          'Cij OpenAmer bae diem ciep bonjdeih roxnaeuz swhgeij daih hab OpenAI (vLLM, llama.cpp, Ollama, daengz lai).'
      }
    },
    backToSignIn: 'Dauq bae dengj haeuj',
    getKey: 'Aeu aen yauzsi',
    replaceCurrent: 'Vuenh gij gyaq seizneix',
    pasteApiKey: 'Beiq API yauzsi',
    localApiKeyPlaceholder: 'API yauzsi (mbouj engq aeu — cij aeu mwngz gij dieg byot aeu aen ndeu)',
    couldNotSave: 'Mbouj ndaej baujcunz cwngqmingz.',
    connecting: 'Dangj lienzciep',
    update: 'Gaij moq',
    flowSubtitles: {
      pkce: 'Haiq boujlanj mwngz bae dengj haeuj, caiq daengz gizneix',
      device_code: 'Haiq aen yienh cwngqmingz youq boujlanj mwngz — OpenAmer cihdoeng lienzciep',
      external: 'Dengj haeuj baez ndeu youq duenzdung mwngz, caiq dauq ma doxgaiq'
    },
    startingSignIn: provider => `Hainduj dengj haeuj vih ${provider}...`,
    verifyingCode: provider => `Cingq yungh ${provider} genjniemh daima mwngz...`,
    connectedProvider: provider => `${provider} ciep ndaej lo`,
    connectedPicking: provider => `${provider} ciep ndaej lo. Cingq genj aen mozingz cwzdingh...`,
    signInFailed: 'Denglu mbouj baenz. Guh dem.',
    pickDifferentProvider: 'Genj aen bouhcanj wnq',
    signInWith: provider => `Yungh ${provider} denglu`,
    openedBrowser: provider => `Raeuz hai ${provider} youq ndaw liujlanj mwngz.`,
    authorizeThere: 'Hawknyinh OpenAmer youq de.',
    copyAuthCode: 'Fuk daima hawknyinh, nyap bae youq laj.',
    pasteAuthCode: 'Nyap daima hawknyinh',
    reopenAuthPage: 'Hai dem yieb hawknyinh',
    autoBrowser: provider =>
      `Raeuz hai ${provider} youq ndaw liujlanj mwngz. Hawknyinh OpenAmer youq de, mwngz couh ndaej ciep cihdungq — mbouj yungh fuk, hix mbouj yungh nyap.`,
    reopenSignInPage: 'Hai lwnh mienh dengbwz',
    waitingAuthorize: 'Daengz mwngz cinjswz...',
    externalPending: provider =>
      `${provider} dengbwz doenggvaq CLI bonj de. Youq aen gizmingzlingh bae guh mingzlingh neix, yenq cij dauq daeuj cienj "Gou dengbwz lo":`,
    signedIn: 'Gou dengbwz lo',
    deviceCodeOpened: provider => `Dou hai ${provider} youq ndaw liulanz mwngz. Aeu diuz maz neix bae youq de:`,
    reopenVerification: 'Hai lwnh mienh cwngmingz',
    copy: 'Fuk',
    defaultModel: 'Mozhingz mohyinz',
    freeTier: 'Ceng mienhfeiz',
    pro: 'Cwngyez',
    free: 'Mienhfeiz',
    price: (input, output) => `${input} haeuj / ${output} ok baez Mtok`,
    change: 'Gaij',
    startChatting: 'Hainduj',
    docs: provider => `${provider} saw`
  },
  rightSidebar: {
    aria: 'Bienhen baihgvaz',
    panelsAria: 'Banj bienhen baihgvaz',
    files: 'Sistem vwnzgen',
    terminal: 'Cungduen',
    noFolderSelected: 'Caengz genj muzluz',
    changeCwdTitle: 'Bienq muzluz gunghcoz',
    remotePickerTitle: 'Genj muzluz gyae',
    remotePickerDescription: 'Yawj muzluz youq haeuhdai doxlienz.',
    remotePickerSelect: 'Genj muzluz',
    folderTip: cwd => `${cwd} — diemj daeuj bienq muzluz`,
    openFolder: 'Hai muzluz',
    refreshTree: 'Cawq moq faex',
    collapseAll: 'Rwt gij muzluz caez',
    previewUnavailable: 'Yawjgonq mbouj miz',
    couldNotPreview: path => `Yawjgonq mbouj ndaej ${path}`,
    noProjectTitle: 'Mbouj miz hongsaeh',
    noProjectBody: 'Hai aen hongsaeh ndeu daeuj yawj gij vwnzgen de caeuq yawj gij gaijbienq.',
    noProjectOpen: 'Mbouj miz hongsaeh hai',
    noDiffs: 'Mbouj miz gij gaijbienq',
    unreadableTitle: 'Doeg mbouj ndaej',
    unreadableBody: error => `Doeg mbouj ndaej aen vwnzgen'gyap neix (${error}).`,
    emptyTitle: 'Hoengq',
    emptyBody: "Aen vwnzgen'gyap neix hoengq.",
    treeErrorTitle: 'Faex vwnzgen miz loek',
    treeErrorBody: "Faex vwnzgen ok loek seiz hien aen vwnzgen'gyap neix.",
    tryAgain: 'Sawq dem',
    loadingTree: 'Gyahcai vwnzgen faex',
    loadingFiles: 'Gyahcai vwnzgen',
    terminalHide: 'Yinzcangz cungjdvan',
    terminalsAria: 'Cungjdvan',
    terminalNew: 'Cungjdvan moq',
    terminalCloseOthers: 'Gven gij wnq',
    terminalCloseAll: 'Gven cungj',
    addToChat: 'Gyah haeuj doxyaeng'
  },
  preview: {
    tab: 'Yawh',
    closeTab: label => `Gven ${label}`,
    closeOthers: 'Gven gij wnq',
    closeToRight: 'Gven baihnde',
    closeAll: 'Gvan caez',
    closePane: 'Gvan bien yawj gonq',
    loading: 'Dangq ciep yawj gonq',
    unavailable: 'Yawj gonq mbouj miz',
    opening: 'Dangq hai...',
    hide: 'Cangz',
    openPreview: 'Hai yawj gonq',
    openInBrowser: 'Hai youq daih yawj',
    linkHint: '⌘/Ctrl-diemj coh bien yawj gonq',
    sourceLineTitle: 'Diemj daeuj genj · shift-diemj daeuj gya · rag bae daengz dieg sij',
    source: 'GOEK',
    renderedPreview: 'YAWJ GONQ',
    diff: 'CAUHLAIH',
    unknownSize: 'guh roeng',
    binaryTitle: 'Cih neix an cuj dawz guh ndeu',
    binaryBody: label => `Gyaez ${label} mbouj ndaej daengz cawx swz bae.`,
    largeTitle: 'Doi neix daih',
    largeBody: (label, size) => `${label} dwg ${size}. OpenAmer caeuq cix caenh ndaej miz boux 512 KB daeuj.`,
    previewAnyway: 'Gyaez caeuq',
    truncated: 'Dangj gyaez boux 512 KB daeuj.',
    noInlineTitle: 'Mbouj miz gyaez ndaej',
    noInlineBody: mimeType => `${mimeType || 'This file type'} hoengh ndaej gaij guh cawq.`,
    edit: 'Gaij',
    editing: 'Dangj gaij',
    unsavedChanges: 'Genzing mienz gaez',
    saveFailed: message => `Gaez mienz mien: ${message}`,
    diskChangedTitle: 'File zaiz disk zaiz',
    diskChangedBody: 'File neng gaez mienz. Gaez mienz gaez, houx gaez mienz gaez?',
    overwrite: 'Gaez mienz',
    discardReload: 'Gaez mienz & gaez mienz',
    console: {
      deselect: 'Gaez mienz',
      select: 'Select mienz',
      copyFailed: 'Gaez mienz console output',
      copyEntry: 'Copy mienz',
      sendEntry: 'Send mienz to chat',
      messages: count => `${count} gaujseiq bangj`,
      resize: 'Gae gae preview console',
      title: 'Gwnz deih heiqvan',
      selected: count => `${count} gae`,
      sendToChat: 'Gae gae chat',
      copySelected: 'Copy gae gae clipboard',
      copyAll: 'Copy maza gae clipboard',
      copy: 'Doiq',
      clear: 'Gae gae',
      empty: 'Yau console messages.',
      promptHeader: 'Gwnz deih heiqvan:',
      sentTitle: 'Gae gae chat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} gae gae composer`
    },
    web: {
      appFailedToBoot: 'Yinghyungj yawjgonq mbouj hwnj',
      serverNotFound: 'Mbouj raen fuzvuzgi',
      failedToLoad: 'Yawjgonq mbouj ndaej hai',
      tryAgain: 'Caiq guh',
      restarting: 'OpenAmer dangj caiq hwnj...',
      askRestart: 'Cam OpenAmer caiq hwnj fuzvuzgi',
      lookingRestart: taskId => `OpenAmer dangj ra fuzvuzgi yawjgonq ndeu bae caiq hwnj (${taskId})`,
      restartingTitle: 'Dangj caiq hwnj fuzvuzgi yawjgonq',
      restartingMessage: 'OpenAmer dangj guh hong youq baihlaeng. Yawj daiz yawjgonq daeuj yawj cinbu.',
      startRestartFailed: message => `Mbouj ndaej caiq hwnj fuzvuzgi: ${message}`,
      restartFailed: 'Fuzvuzgi caiq hwnj mbouj baenz',
      hideConsole: 'Cangq daiz yawjgonq',
      showConsole: 'Hienh gwnz deih heiqvan',
      hideDevTools: 'Giz gwnz deih DevTools',
      openDevTools: 'Dungz gwnz deih DevTools',
      finishedRestarting: message => `OpenAmer restartzinh preview server ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Fuzvuq cungzcij saetbai: ${message}`,
      unknownError: 'loek mbouj rox',
      restartedTitle: 'Yizlanj fuzvuq cungzcij le',
      reloadingNow: 'Seizneix cungzai yizlanj.',
      restartFailedTitle: 'Yizlanj cungzcij saetbai',
      restartFailedMessage: 'OpenAmer mbouj ndaej cungzcij fuzvuq.',
      stillWorking:
        'OpenAmer lij youq guh hong, hoeng cungzcij gezgoj caengz daengz. Minglengz fuzvuq hoznengz youq baihnaj deuh.',
      workspaceReloading: 'Gungzcoz gih bienq le, cungzai yizlanj',
      fileChanged: url => `Vwnzgen bienq le, cungzai yizlanj: ${url}`,
      filesChanged: (count, url) => `${count} aen vwnzgen bienq, cungzai yizlanj: ${url}`,
      watchFailed: message => `Mbouj ndaej yawj yizlanj vwnzgen: ${message}`,
      moduleMimeDescription:
        'Module script gaez gaez MIME type mienz. Gaez gaez static file server gaez Vite/React app, mienz mienz project dev server.',
      loadFailedConsole: (code, message) => `Load gaez ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Preview page mienz mienz.',
      openTarget: url => `Haeuj ${url}`,
      fallbackTitle: 'Dauq'
    }
  },
  zones: {
    showHeader: 'Genzing tou',
    hideHeader: 'Ying tou',
    minimize: 'Zun',
    restore: 'Huan',
    closeRunningTitle: 'Genzing gao tab?',
    closeRunningBody:
      'Chat gaez gaez (hoen gaez input). Close tab gaez hide — session gaez progress, gaez open sidebar.',
    closeRunningConfirm: 'Genzing tab',
    closeOthers: 'Goeb gij wnq',
    closeToRight: 'Goeb baihgvaz',
    closeAll: 'Goeb caez',
    newSessionTab: 'Tab coih moq',
    split: dir => `Faenk ${dir}`,
    move: dir => `Dwen ${dir}`,
    dirUp: 'gwnz',
    dirDown: 'laj',
    dirLeft: 'swix',
    dirRight: 'gvaz',
    pluginDisabled: pluginId => `Bujlienj "${pluginId}" mbouj yungh`,
    pluginDisabledBody: 'Youq Cwngz → Bujlienj yungh de dem, couh ndaej hawj banj ma.',
    missingPane: paneId => `Vengq mbouj raen: ${paneId}`,
    editTitle: 'Baiz',
    editHint: 'Genj aen baiz ndeu, roxnaeuz rag vengq youq gyang gij dieg. Diemj baih ndaem aen dieg ndeu daeuj faen.',
    reset: 'Dauqlaeng',
    templates: 'Mofanj',
    custom: 'Gag yiengh',
    newGridLayout: 'Baiz mangj moq',
    saveCurrentAs: 'Baujcunz baiz neix baenz mofanj',
    nameLayoutPlaceholder: 'Sij mingz baiz neix…',
    deletePreset: name => `Cawz ${name}`,
    zoneEditorTitle: 'Bienjcaep dieg',
    editorHintPre: 'Diemj daeuj faen · ',
    editorHintPost: 'neuz laiha · cungh guh baih hangq deih lai doxcap · cungh bienq doxgyaeg lai gaenq lumj',
    templateColumns: 'Hienq',
    templateRows: 'Hangq',
    templateGrid: 'Gauq',
    templatePriority: 'Youq',
    zoneTag: index => `deih ${index}`,
    mergeZones: count => `Doxcap ${count} deih`,
    customZoneName: count => `Bujuh ${count}-deih`,
    layoutNamePlaceholder: fallback => `Mingh bujuh (${fallback})`,
    saveApply: 'Baezcunz & yungh',
    notExpressible: 'bujuh neix doxhaeuj (vunzdoengq) — caeuq gwnz daengz gwnz deih mbouj ndaej baenz laebneix',
    zoneCount: count => `${count} deih`
  },
  assistant: {
    thread: {
      loadingSession: 'Dangz ciet',
      showEarlier: 'Yawj vah gong',
      loadingResponse: 'OpenAmer dangz hoizdap',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Dangj siengj',
      today: time => `Ngoenzneix, ${time}`,
      yesterday: time => `Ngoenzlwenz, ${time}`,
      copy: 'Fuk',
      refresh: 'Cengq',
      moreActions: 'Vihsaeh lai',
      branchNewChat: 'Faen youq vah moq',
      dismissError: 'Gvenj loek',
      readAloudFailed: 'Doeg ok sing baih',
      preparingAudio: 'Cingjbeiz singyinh...',
      stopReading: 'Dingz doeg',
      readAloud: 'Doeg sing',
      editMessage: 'Gaij saenq',
      expandMessage: 'Yied saenq',
      scrollToBottom: 'Gied daengz laj',
      stop: 'Dingz',
      restorePrevious: 'Fukyienz diemj cazyawj gonq',
      restoreCheckpoint: 'Fukyienz diemj cazyawj',
      restoreFromHere: 'Fukyienz diemj cazyawj — dauq lingz youq daesiz neix',
      restoreTitle: 'Fukyienz daengz diemj cazyawj neix?',
      restoreBody: 'Gij laeng daesiz neix cungj dawz bae youq ndaw hoizvah, daesiz dauq lingz youq giz neix.',
      restoreConfirm: 'Fuk & yunzheng dauq',
      restoreNext: 'Fuk aen genjcazdiemj baihnaj',
      goForward: 'Bae baihnaj',
      sendEdited: 'Sonq siuqsik gaij',
      attachingFile: 'Dangq gyaep…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway mbouj doxlienz',
      sendFailed: 'Mbouj ndaej sonq dap pijcinj',
      run: 'Yunzheng',
      command: 'Mingling',
      moreOptions: 'Genz pijcinj lai',
      allowSession: 'Yunz aen hoihva neix',
      alwaysAllowMenu: 'Cungj yunz…',
      jumpToApproval: 'Genzing gaez',
      reject: 'Gaez',
      alwaysTitle: 'Zing gaez gaez gaez?',
      alwaysDescription: pattern =>
        `Gaez “${pattern}” gaez ~/.openamer/config.yaml. OpenAmer mien gaez gaez gaez — gaez gaez gaez.`,
      alwaysAllow: 'Zing gaez'
    },
    clarify: {
      notReady: 'Gaez gaez gaez',
      gatewayDisconnected: 'OpenAmer gaez mien gaez',
      sendFailed: 'Gaez gaez gaez',
      loadingQuestion: 'Gaez gaez…',
      other: 'Gaez (gaez gaez)',
      placeholder: 'Gaez gaez…',
      skip: 'Gaez',
      skipped: 'Bawh',
      continueLabel: 'Baej',
      lateAnswer: (question, choice) => `Re: "${question}" — caenz daih: ${choice}`,
      lateAnswerTip: 'Cawx daih geij deih aen cih gwnz',
      lateAnswerHint:
        'Aen cih neix mbouj dwg dangjdaengz lo. Doxgiet aen byaij mbouj doengz lai cawx deih aen cih gwnz.'
    },
    tool: {
      code: 'Mwngz',
      copyCode: 'Caoj mwngz',
      renderingImage: 'Dingq ciengq aen deih',
      copyOutput: 'Caoj aen gwnz',
      copyCommand: 'Caoj aen mingh',
      copyContent: 'Caoj aen dungz',
      copyUrl: 'Caoj URL',
      copyResults: 'Cop cwngzgoj',
      copyQuery: 'Cop cam',
      copyFile: 'Cop vwnzgen',
      copyPath: 'Cop loh',
      outputAlt: 'Gij ok hong',
      rawResponse: 'Dap ndip',
      copyActivity: 'Cop huzdung',
      recoveredOne: 'Fuk ndei baihlaeng 1 bouh bai',
      recoveredMany: count => `Fuk ndei baihlaeng ${count} bouh bai`,
      failedOne: '1 bouh bai',
      failedMany: count => `${count} bouh bai`,
      statusRunning: 'Yinzhingz',
      statusError: 'Loek',
      statusRecovered: 'Dauq ndei',
      statusDone: 'Guh sat',
      actions: {
        read: 'Doeg',
        reading: 'Dangq doeg',
        opened: 'Hai le',
        opening: 'Dangq hai',
        failedToOpen: 'Hai mbouj ndaej',
        searched: 'Ra le',
        searching: 'Dangq ra',
        ran: 'Guh le',
        running: 'Dangq guh',
        ranCode: 'Guh daimaj',
        runningCode: 'Guh saw'
      },
      prefixes: {
        browser: 'Liulanzgi',
        web: 'Vangj'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Dangqguh ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Dangqguh ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Diemj yienzsu yieb',
          pending: 'Dangq diemj yienzsu yieb',
          pendingAction: 'Dangq diemj'
        },
        browser_fill: {
          done: 'Dieg biuj rim',
          pending: 'Dangq rim dieg biuj',
          pendingAction: 'Dangq rim'
        },
        browser_navigate: {
          done: 'Yiep hai',
          pending: 'Dangq hai yiep',
          pendingAction: 'Dangq hai'
        },
        browser_snapshot: {
          done: 'Gaem siengq yiep',
          pending: 'Dangq gaem siengq yiep',
          pendingAction: 'Dangq gaem'
        },
        browser_take_screenshot: {
          done: 'Gaem siengq bingz',
          pending: 'Dangq gaem siengq bingz',
          pendingAction: 'Gyaep'
        },
        browser_type: {
          done: 'Sij youq baj',
          pending: 'Dangq sij youq baj',
          pendingAction: 'Dangq sij'
        },
        clarify: {
          done: 'Cam vah',
          pending: 'Dangq cam vah',
          pendingAction: 'Dangq cam'
        },
        cronjob: {
          done: 'Hong cron',
          pending: 'Anbaiz hong cron',
          pendingAction: 'Anbaiz'
        },
        edit_file: {
          done: 'Gaij vwnzgei',
          pending: 'Dangq gaij vwnzgei',
          pendingAction: 'Genzing'
        },
        execute_code: {
          done: 'Zon code',
          pending: 'Sij daimaj',
          pendingAction: 'Sij daimaj'
        },
        image_generate: {
          done: 'Zon gvau',
          pending: 'Zon gvau',
          pendingAction: 'Zon'
        },
        list_files: {
          done: 'Zon file',
          pending: 'Zon file',
          pendingAction: 'Zon'
        },
        patch: {
          done: 'Patch file',
          pending: 'Patch file',
          pendingAction: 'Patch'
        },
        read_file: {
          done: 'Duk file',
          pending: 'Read file',
          pendingAction: 'Read'
        },
        search_files: {
          done: 'Zon file',
          pending: 'Zon file',
          pendingAction: 'Zon'
        },
        session_search_recall: {
          done: 'Zon session history',
          pending: 'Zon session history',
          pendingAction: 'Zon'
        },
        terminal: {
          done: 'Zon command',
          pending: 'Zon command',
          pendingAction: 'Zon'
        },
        todo: {
          done: 'Update todo',
          pending: 'Update todo',
          pendingAction: 'Update'
        },
        vision_analyze: {
          done: 'Analyze gvau',
          pending: 'Analyze gvau',
          pendingAction: 'Analyze'
        },
        web_extract: {
          done: 'Duk webpage',
          pending: 'Read webpage',
          pendingAction: 'Read'
        },
        web_search: {
          done: 'Zon web',
          pending: 'Zon web',
          pendingAction: 'Zon'
        },
        write_file: {
          done: 'Edit file',
          pending: 'Edit file',
          pendingAction: 'Edit'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway mien gvau',
    sudoSendFailed: 'Mien gvau send sudo password',
    secretSendFailed: 'Mien gvau send secret',
    sudoTitle: 'Gij boux haenh',
    sudoDesc: 'OpenAmer yaeng sudo password gvau zon privileged command. Gvau send gvau neng local agent.',
    sudoPlaceholder: 'sudo haenh',
    secretTitle: 'Yaeng secret',
    secretDesc: 'OpenAmer yaeng credential gvau zon.',
    secretPlaceholder: 'cienq boux'
  },
  desktop: {
    audioReadFailed: 'Mien gvau read recorded audio',
    sessionUnavailable: 'Session mien gvau',
    createSessionFailed: 'Mien gvau create new session',
    promptFailed: 'Cienq mbouj',
    providerCredentialRequired: 'Daengq cienq boux daih boux boux',
    emptySlashCommand: 'mbouj slash goj',
    desktopCommands: 'Mingz ndei gwnz deih',
    skillCommandsAvailable: count => `Dingh ndei ${count} mingz gwnz deih baenz yungh.`,
    warningLine: message => `Guhsoq: ${message}`,
    yoloArmed: 'YOLO cawj ndaej diuz chat neix',
    yoloOff: 'YOLO caeuq',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} cangh neix`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Daengz ndei caeuq YOLO',
    profileStatus: current =>
      `Mingz cangh: ${current}. Yungh /profile <mingz> bae doiq, angq yungh sawj "Cangh ndeu rox" deihbae daengz cangh ndeu miz mingz doek.`,
    unknownProfile: 'Mingz cangh mbouj miz',
    noProfileNamed: (target, available) => `Mbouj miz cangh miz mingz "${target}". Miz: ${available}`,
    newChatsProfile: name => `Cangh ndeu rox mbouj yungh mingz cangh ${name}.`,
    setProfileFailed: 'Set profile mien gae',
    sttDisabled: 'Settings leizangzang speech-to-text',
    stopFailed: 'Stop mien gae',
    regenerateFailed: 'Regenerate mien gae',
    editFailed: 'Edit mien gae',
    resumeFailed: 'Resume mien gae',
    resumeStrandedTitle: 'Load session mien gae',
    resumeStrandedBody: 'Session connection mien gae, automatic retry mien gae. Check gateway, then try again.',
    resumeRetry: 'Zai-shing',
    nothingToBranch: 'Meiz gae branch',
    branchNeedsChat: 'Start huen resume chat before branching.',
    sessionBusy: 'Session mang',
    branchStopCurrent: 'Dingz dah ranz gwnz cinz swx caet doakbyaenz.',
    branchNoText: 'Daiz cakbyaenz ndi mieuz sawndwg caet doakbyaenz.',
    branchTitle: n => `Caetgoak: Doakbyaenz #${n}`,
    branchFailed: 'Doakbyaenz faj',
    deleteFailed: 'Baek faj',
    archived: 'Caetgoak cwj',
    archiveFailed: 'Caetgoak faj',
    cwdChangeFailed: 'Gizbing bouxloak mbouj faj',
    cwdStagedTitle: 'Gizbing bouxloak daengz',
    cwdStagedMessage: 'Ciengzloak desktop backend raeuz yongz cwd mbouj daeuj daiz session hoakgaj.',
    modelSwitchFailed: 'Model mbouj faj',
    sessionExported: 'Session dawhcauj',
    sessionExportFailed: 'Mbouj ndaej daezok hoihvah',
    imageSaved: 'Siengq baucunz le',
    downloadStarted: 'Roengz hainduj le',
    restartToUseSaveImage: 'Lingh hainduj OpenAmer Desktop daeuj yungh Baucunz Siengq.',
    restartToSaveImages: 'Lingh hainduj OpenAmer Desktop daeuj baucunz siengq',
    imageDownloadFailed: 'Roengz siengq mbouj baenz',
    openImage: 'Hai siengq',
    downloadImage: 'Roengz siengq',
    savingImage: 'Dang baucunz siengq',
    imagePreviewFailed: 'Yawjgonq siengq mbouj baenz',
    imageAttach: 'Nem siengq',
    imageWriteFailed: 'Sij siengq haeuj denhgik mbouj baenz.',
    imageAttachFailed: 'Nem siengq mbouj baenz',
    attachImages: 'Nem siengq',
    clipboard: 'Banjdiep',
    noClipboardImage: 'Youq banjdiep mbouj raen siengq',
    clipboardPasteFailed: 'Diep youq banjdiep mbouj baenz',
    dropFiles: 'Cuengq vwnzgen',
    handoff: {
      pickPlatform: 'Genj dieg bae',
      success: platform => `Gyau hawj ${platform}. Youq gizneix lingz bae baez lawz hix ndaej.`,
      systemNote: platform => `↻ Gyau hawj ${platform} — youq gizneix lingz bae baez lawz hix ndaej.`,
      failed: error => `Gyau hawj mbouj baenz: ${error}`,
      timedOut: 'Caj dougvangj gvaq seiz lo. `openamer gateway` lij youq diuq?'
    }
  },
  errors: {
    genericFailure: 'Miz saeh loeng lo',
    boundaryTitle: 'Dingh raeuj di loih di muengh',
    boundaryDesc: 'Di muengh rox doengq ndei. Lienh haij caeuq dingh raeuj ndeu dwg onq.',
    reloadWindow: 'Zaemh loih di muengh',
    openLogs: 'Hongh fanh roengz'
  },
  ui: {
    search: {
      clear: 'Cingq cazyawj'
    },
    pagination: {
      label: 'faenmbaw',
      previous: 'Gonq',
      previousAria: 'Bae mbaw gonq',
      next: 'Baiqlaeng',
      nextAria: 'Bae daengz bien laeng'
    },
    sidebar: {
      title: 'Bien ba',
      description: 'Hien ok bien ba soujgi.',
      toggle: 'Vuenh Bien ba'
    }
  },
  menu: {
    file: '文件',
    view: '看',
    agent: 'Dailij',
    help: 'Bouzsw',
    newSession: 'Ciengz sin',
    settings: '设置',
    sidebar: 'Bianhmya',
    fileBrowser: 'Wenhjian daenghcaek',
    layoutEditor: 'Buzloek bianhji',
    skills: 'Gijcangz',
    cron: 'Dinghzci gvangz',
    profiles: "Dang'an",
    agents: 'Daihlij',
    artifacts: 'Doxgaiq',
    keybinds: 'Banqim duanhdau',
    about: 'Gvendaengz OpenAmer',
    search: 'Caz',
    language: '语言',
    theme: '主题',
    themeLight: '亮色',
    themeDark: '暗色',
    themeSystem: 'Hidungz'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent dwg baenz raeuj.',
          'Doxnaeuz yaek cawjmaz?',
          'Daeuj baenzmaz cungj ndei.',
          'Di gwnzndei, ndeu naeuz dwg ndei.',
          'Daeuj baenz raeuj.'
        ],
        bodies: [
          'Doiq cawjndei, dat daeuj loih, youq loih baenz repo. Gaej ndaej fanh cawj, caeuq gyoengj cungj, caeuq bang ndeu ndaej cawj.',
          'Gvanh cawjnaeuz yaek bae gwnz. Gaej ndaej gaij cawj cungj, cawj gij gwnz, caeuq cawj fwn cawj ndaw gwnz.',
          'Cawj cawj daengz file path, traceback, maexguh cawj. Gaej ndaej cawj, cawj cawj goengj daeuj, caeuq ndeu gwnz cungj doengq baenz gaij.',
          'Sauk repo, gaeh venz, run test, open PR. Gaeh mbeiz, gaeh gvau gvau gvau.',
          'Taeh gvau, gvau, hvei gvau. Gaeh gvau gvau, gvau gvau, gvau gvau.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ gvau gvau gvau?',
          '*stretches* gvau gvau, nya',
          'mrrp! gvau gvau gvau',
          'gvau gvau, gvau gvau',
          'nyaaa~ OpenAmer gvau gvau'
        ],
        bodies: [
          'gvau gvau, gvau gvau, gvau gvau. gvau gvau, nyan~',
          'gvau gvau. gvau gvau, gvau gvau. gvau gvau!',
          'gvau gvau gvau gvau. gvau, gaeh, run - gvau gvau.',
          'gvau gvau. gvau gvau: gvau, gvau, gvau.',
          'gvau gvau gvau gvau, run gvau, gvau gvau gvau.'
        ]
      },
      concise: {
        headlines: ['Baenz.', 'Caj saw daeuj.', 'Bae.', 'Caj youq.', 'Daengz mwngz.'],
        bodies: [
          'Gangj hong. Gou guh.',
          'Dieb daihmaj, loek, roxnaeuz mubyauj. Dap dinj, gaij vaiq.',
          'Cam. Gou doeg vwnzgen, guh sawq, sung buqdingj. Mbouj gangj byom.',
          'Hangs ndeu gaeux. Gou gvangq danh youq seiz miz yungh.',
          'Mingzlingh, cam, roxnaeuz lujging vwnzgen. Gou guh caemh.'
        ]
      },
      creative: {
        headlines: [
          'Aen cangq hoengq, aen gvanghbyau caj.',
          'Baj moq, bienyizgi raeuj.',
          'Gauv gwen gae gae',
          'File maug, gae gae gae',
          'Muse ya gwen gae'
        ],
        bodies: [
          'Gauv gwen gae? Paste gae gae, gae gae, hve gae. Gae gwen gae.',
          'Gae gae - gae, gae, gae - gae gwen gae.',
          'Gae gae gae. Gae gwen gae.',
          'Gae gae, gae gae. Gae gwen gae, gae gae, gae gae.',
          'Gae gae. Gae gwen gae, gae gae, gae gae.'
        ]
      },
      helpful: {
        headlines: ['Gae gwen gae', 'Gae gwen gae?', 'Gauv gwen gae', 'Gae gwen gae', 'Mboq, OpenAmer neix'],
        bodies: [
          'Haih yaw guh kaiz repo, cing test, cawj bug, aeuq caeuq PR. Gou bae doxgaiq gwnz boux boux.',
          'Cawz gou daengz file, doengh error, aeuq doengj gouh cingz yienh. Gou caeuq aeuq daeuj.',
          'Doiq: review my diff, cing test suite, aeuq gaijngoenz function neix. Hwnj caez cing code yaw.',
          'Gou ndaej gaij file, cing command, ceiq web, aeuq doengj yaw gwnz bug doengh. Daeuj doengj cingz yaw.',
          'Caez path repo aeuq cingz ywz daeuj. Gou giq dap cingz, aeuq gyoengj daengz file gou gaij.'
        ]
      },
      hype: {
        headlines: [
          'BAE GOU! SAIH GOU CUNGQ!',
          'OpenAmer ONLINE. LFG.',
          'Session ndeu, W ndeu',
          'CINGZ HAEUJ LO!',
          'Sic. Sic daengz. Sic gyaeuj.'
        ],
        bodies: [
          'Doengh bug, repo aeuq idea feature doengh de - GOU HAEUJ LO. Diff cing. Test green. HIC DAENGZ.',
          'Drop ciz gwn me cai. Fay raem, cien, PRs gwn. Goj mbouj gwnz daih, gwn.',
          'Cien gwnz bug. Gwn raem, patch, cien, commit gwnz gwnz. GON!',
          'Ciz ciz. Gwn raem fay, cien gwnz, commit gwnz. Go go go.',
          'Typo gwnz refactor - mbouj gwnz. Gwn code daih. Ciz ciz, goj WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! raem gwn! (^_^)',
          'openamer-chan goj! <3',
          'GON code gwnz!! :3',
          'Gwnz wish~',
          'raem gwn! (>.<)'
        ],
        bodies: [
          'Paste bug gwnz fay path, gwn raem. Cien, diffs, PRs - gwnz gwnz! *sparkle*',
          'Ciz gwnz gwnz! Gwn refactor, typo, repo gwnz (>w<)',
          'Drop error, goal, folder. Gwn raem gwnz!',
          'dung caiz daih doeng, baenz ndeu ndeu! gou ndaej run test, patch file, daj baenz repo ndei ndeu ndei <3',
          'cauq sawj ndei aeu mbouj ndaej paste stack trace! ndei dwg gwnz mbouj ndei, repo gyoengq caeuq ndei. gouq ndei bae gyoengq!'
        ]
      },
      noir: {
        headlines: [
          'Repo ndeu, youq ndei youq ndei',
          'Cursor roengz, gou miz roengz.',
          'OpenAmer. Gyoengq goek code.',
          'Youq ndei, prompt hawj hoih',
          'Miz ndei mbouj dwg ndei'
        ],
        bodies: [
          'Gauj gouq raeujneix dwg doeng. Gou haeuj saw, ndaej raeuz print, baenz diff roengz taeuq youq ngoenz daih.',
          'Miz bug. Gou miz patience caeuq terminal. Mbit ndei baenz case, gouq bae roengz baenz ndei.',
          'Paste stack trace, file suspect, alibi. Gou doek ndei gyaeuj, daj ndaw roengz truth.',
          'Bug daih ndeu hawj trail. Hauj repo caeuq lead - gou bae ndaej, patch, caeuq close file.',
          'Typo ndeu, segfault ndeu, architecture roek - hawj gou key. Gou dauqndaej test rene.'
        ]
      },
      philosopher: {
        headlines: [
          'Bieng code jiu si bieng gung. Gung.',
          'Yit gae blink-blink cursor, yit gae gung-sim',
          'Gau-shing gae yit gae gung-mun',
          'Gung-sim code, liou-shing gae',
          'Mao-gung gae repo m-gaiz run'
        ],
        bodies: [
          'Mei-gaiz gae gung-zeu? Gung-shing, gae-gaiz gae gung-zaiz, gae gung-zaiz, gae gung-gaiz.',
          'Mei-gaiz bug jiu si yit gae gung-mun. Gung-shing; gae-gaiz gae, gung-sim, gae-gaiz gung-mun - gae yit gae patch.',
          'Mei-gaiz gung-sim bieng, houx-gaiz gung-sim? Gae-gaiz gae gung-sim, edit, gae-gaiz test.',
          'Gung-shing gae gung-zaiz. Gae-gaiz gae files, tests, gae docs, gae-gaiz gae gung-zaiz.',
          'Gung-shing yit gae path, yit gae puzzle, houx-gaiz yit gae principle. Gae-gaiz gae logic, propose yit gae change, gae-gaiz mei-gaiz edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Gae gae gvun repo',
          'OpenAmer vae miz ndangding, arr',
          "Mei-gaiz gae task, cap'n?",
          'Cingh leih, bonjbaenz gaj ndaej',
          'Yo ho! Dangz cungj mingh'
        ],
        bodies: [
          'Gung-shing gae quarry - yit gae bug, yit gae feature, yit gae cursed test - gae-gaiz chase it down, matey. Diffs for plunder.',
          'Daengz gou bae doengh doengh (code), gou ndaej cenz baenz roengz (tests), hangz PR ndeu cingh cingh.',
          'Dapq baenzhaeuj error aeu plan, gou ndaej doengh. Gou ndaej rox stack trace, daengz bae daeuj treasure: tests hong.',
          'Gouz gou baenz lawz X ndaej haeuj. Gou rox doxndei, sieng, commit doengh discipline crew ndeu, arr.',
          'Daej gou bug, repo path, aeu yiengh yiengh naeuz. Gou ndaej plunder docs, daeuj hawj code hong.'
        ]
      },
      shakespeare: {
        headlines: [
          'Gouz, ndaw ndei baenz dawz?',
          'Hark! OpenAmer bae ready',
          'Gouj raeuz repo youz daeuj miz simh?',
          'Ciz boux, cieng gwnz',
          'Gwn, goj'
        ],
        bodies: [
          'Gwn bug, fae, test, goj',
          'Gij code, raen, patch',
          'Cieng stack trace, goj dream. Goj fae, run test, rap',
          'Gij aim, goj branch, bug',
          'Line intent, raen, edit, commit'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, goj task?',
          'Waves clean, goj code',
          'Hang ten prompt',
          'Stoked help, bro',
          'Tide up, cursor blink'
        ],
        bodies: [
          'Caeuj boux, boux, boux boux - goj goj. Cienq boux, boux, boux, boux.',
          'Paste boux boux boux, boux boux boux. Gwnz boux, goj boux, goj boux.',
          'Caeuj boux: feature, refactor, hotfix. Gwnz boux, goj boux, goj boux.',
          'Boux boux? Boux boux? Boux boux? Gwnz boux, goj boux.',
          'Caeuj boux, goj boux, goj boux, goj boux.'
        ]
      },
      teacher: {
        headlines: ['Caeuj boux', 'Mei-gaiz gae gung-sim gae-gaiz?', 'Caeuj boux', 'Caeuj boux', 'Caeuj boux'],
        bodies: [
          'Gung-shing gae file, concept, houx-gaiz error. Gae-gaiz gae why, m-gaiz jiu si gae fix, gae-gaiz yit gae example.',
          'Caeuj boux',
          'Gung-shing gae gung-zeu. Gae-gaiz gae break it into parts, explain each, gae-gaiz gae solve the next one alone.',
          'Gouq hawj dox bae nduj code, caeuq ndaej gaen ndeu, daengz cingq gij rox youq sim ndei ndaej yungh lai cih.',
          'Gung-shing gae topic houx-gaiz paste the snippet. Expect explanations, diagrams in prose, and practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell daengz cawq. Doiq ndaej cingq.',
          'Agent loop ndei',
          'Doiq cingq aeu cawj',
          'Stdin ndaej',
          'Gij gungj daengz cingq'
        ],
        bodies: [
          'Aeu repo path, test guh baenz, aeu stack trace. Gij gungj: fs, git, exec, search, patch, http.',
          'Cingq prompt aeu daengz gij gungj. Daeuj multi-file, run test, git ops, caeuq web fetch.',
          'Cingq gij cawj. Gouj plan, yungh gij gungj, gyaeuj output. Log stream youq ndaw; diff daengz pre-apply.',
          'Ndengz gij vah ndeu aeu structured command. Gij byawj: read -> plan -> patch -> test -> report.',
          'sistem fail, terminal, git, browser, cawca, Ndat saeh coh cangz; gouq gyoengq fanh daih ndaej rox caeuq cingjgoj test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ndei haenq!',
          'OpenAmer-san dwg dingq',
          '*soengh loeg banjfueng*',
          'raeuz daeuj gaij ndeu!',
          'dingq youq linghmingh!'
        ],
        bodies: [
          'daengz faenh fail ndeu miz bug, caeuq dingh ndeu~ gouj sawj, gaij, caeuq test, byaij lumj mbouj dangq neix, aww, couh yiengh neix owo',
          'gouj gaemh cingjgoj, mbouj lungh raeuz~ gouj cungj cingjgoj commits caeuq gaijndei gent le, nyuu~',
          'daengz youq message ewwor neix! gouj ndaej fanzgik, gaij, caeuq laiss daengq test suite hwnj owo',
          'haeuj path repo ndeu rox buggo ndeu, gouj bae hawj goq uwu. gwr doek code, deih ndeu rangh yu~',
          'gouj ndaej run tests, gaij fiwes, caeuq hong PRs. baengh cungj sawj, aen cih fawz, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Banjneix raeuz yienghneix daej?',
        'Genzing mbeiz?',
        'OpenAmer gaoz gvax mbeiz?',
        'Gaoz gvax gvax?',
        'Mbeiz gaoz gvax?'
      ],
      bodies: [
        'Gvax bug, branch, plan, hveiz gvax. Gvax gvax repo hveiz gvax concrete step.',
        'Gvax code, gvax, hveiz gvax. Gvax gvax gvax hveiz gvax changes.',
        'Gvax task, failing path, hveiz plan. Gvax gvax gvax action.',
        'Gvax problem, goal, hveiz file. Gvax gvax gvax hveiz concrete step.',
        'Gvax context. Gvax gvax plan hveiz fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode gvax. Gaoz gvax mbeiz?',
        '${label} OpenAmer gaoz gvax mbeiz?',
        '${label} mode gvax.',
        '${label} OpenAmer aeu guh gijmaz?',
        'Raeuz aeu hwnj gizlawz?'
      ],
      bodies: [
        'Soengq hong, vwnzgeiz, roxnaeuz yijgen daeuj. Gou aeu yungh sing mwngz dingh, caeuq hawj hong youq ndaw cangh neix.',
        'Daiq yijgingz roxnaeuz bouh hoj daeuj. Gou aeu hab mwngz singq dingh.',
        'Soengq vwnzdez, vwnzgeiz, roxnaeuz yijgen. Gou aeu riengz singq mwngz dingh.',
        'Cuengq hong youq neix. Gou aeu hawj hong youq ndaw cangh neix.',
        'Hawj gou yijgingz, gou aeu hoiz youq ${label} fungsik.'
      ]
    }
  }
})
