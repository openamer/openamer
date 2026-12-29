import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ny — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ny = defineLocale({
  common: {
    apply: 'Gwira',
    back: 'Kubwerera',
    save: 'Sunganya',
    saving: 'Kusunga…',
    cancel: 'Kukanwa',
    change: 'Sinthiza',
    choose: 'Sankhani',
    clear: 'Chotsa',
    close: 'Tseka',
    collapse: 'Bunganya',
    confirm: 'Onetsetsa',
    connect: 'Lumikira',
    connecting: 'Kulumikira',
    continue: 'Pitirira',
    copied: 'Kopiyedwa',
    copy: 'Kopeya',
    copyFailed: 'Kopeya kwathetsa',
    delete: 'Fafanula',
    docs: 'Malidokhumenti',
    done: 'Zachita',
    error: 'Zolakosa',
    expand: 'Onjulisa',
    failed: 'Kulepheleka',
    formatJson: 'Panga JSON',
    free: 'Yaulere',
    loading: 'Tikupangiza…',
    notSet: 'Sikhazikitsidwa',
    refresh: 'Yambitsa',
    remove: 'Chotsa',
    replace: 'Chimbirira',
    retry: 'Yesayina',
    run: 'Thandiza',
    send: 'Tumiza',
    set: 'Yakhazikisa',
    skip: 'Rungu',
    update: 'Sinthiza',
    on: 'Yake',
    off: 'Izi',
    tryHint: term => `Geekoza “${term}”`
  },
  fileMenu: {
    revealFinder: 'Onuluka mu Finder',
    revealExplorer: 'Onuluka mu File Explorer',
    revealFileManager: 'Tsegula Folda Yozikwiriza',
    revealInSidebar: 'Onyesani mu mtengo wa mafayilo',
    copyPath: 'Nakopirani Njira',
    copyRelativePath: 'Nakopirani Njira Yoyenera',
    rename: 'Sinthirani…',
    delete: 'Chotsani',
    renameTitle: 'Sinthirani',
    renameLabel: 'Dzina latsopano',
    deleteBody: 'Idzachotsedwa ku Chindi—mutha kuchibwerutsa kuchokera kuchindi.',
    pathCopied: 'Njira yoperekwa',
    deleteTitle: name => `Susa ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Kutumanidwa ndi gwifti',
      gatewaySignInRequired: 'Kuyankhula kwa gwifti kofunika',
      ipcBridgeUnavailable: 'Bridge ya IPC ya desktop siapezeka.',
      backgroundExited: 'Ntchito ya background ya OpenAmer imafika.',
      backgroundExitedDuringStartup: 'Ntchito ya background ya OpenAmer imafika pomwamba.',
      backendStopped: 'Backend imasiima',
      desktopBootFailed: 'Kuyamba kwa desktop kwatileka'
    },
    failure: {
      title: 'OpenAmer sinatheza kuyamba',
      description:
        'Gwifti ya ndani siidabwira. Yesayezani njira zotsiriza za kuchirekebetha. Palibe pano chotsa maulendo kapena zikhala zanu.',
      remoteTitle: 'Kuyankhula kwa gwifti ya kumbukira kofunika',
      remoteDescription:
        'Gaon la gwifti yako ya kumbukira limeela. Ulandire kuchonjoka. Palibe pano chotsa maulendo kapena zikhala zanu.',
      retry: 'Yesayezani',
      repairInstall: 'Kuchirekebetha kwa kukhazikisha',
      useLocalGateway: 'Gwambirira gwifti ya pa locality',
      gatewaySettings: 'Zikhala za gwifti',
      back: 'Chani',
      openLogs: 'Ona malembe',
      repairHint: 'Kuchirekebetha kukhazikisha instalira kachidzi ndipo kucherekeza makina.',
      signOutAndSignIn: 'Tulukani & ulandire',
      remoteFailureHint: 'Onani URL ya gwifti ndi kuyankhula mu Zikhala za gwifti, kapena switch to the local gateway.',
      hideRecentLogs: 'Bisani malembe ya posachedwa',
      showRecentLogs: 'Onetsani malembe ya posachedwa',
      signedInTitle: 'Mwalandire',
      signedInMessage: 'Akulandanira kuchonjoka kwa gwifti ya kumbukira…',
      signInIncompleteTitle: 'Kusainikila kwathu kwadetsedwa',
      signInIncompleteMessage: 'Dirisa la kulumana lidalatsewa asilani kusainikila.',
      signInFailed: 'Kusainikila kwathu kwapatala',
      signInToRemoteGateway: 'Sainikira kumlango wa kwalikukwai',
      identityProvider: 'kampani yako ya kuzindikira',
      remoteSignInHint: signInLabel =>
        `Okusula mu session y'ebrowuza ery'enjawulo eryasavudde, n'oluvanyuma okuggulira ${signInLabel}. Kokozesa gateway y'omuwendo okukyusa okugenda ku backend ey'omuwendo.`,
      signInWithProvider: provider => `Yingira n' ${provider}`
    },
    ready: 'OpenAmer Desktop yatayera',
    steps: {
      connectingGateway: 'Kulumikiza kuwad wa desktop wa nthawi',
      loadingSettings: 'Kulowetsa mawedwe a OpenAmer',
      loadingSessions: 'Kulowetsa mapangano aposandali',
      startingDesktopConnection: 'Kuyambitsa kulumikana kwa desktop',
      startingOpenAmerDesktop: 'Kuyambitsa OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Okutira ku desktop kwakukweka: ${message}`
  },
  notifications: {
    region: 'Zina za ujawi',
    hide: 'Bisani',
    show: 'Onetsani',
    clearAll: 'Futa zonse',
    dismiss: 'Futa ujawi',
    details: 'Tsambiri',
    copyDetail: 'Nakalira tsambiri',
    copyDetailFailed: 'Sizingatheke kunakalira tsambiri la ujawi',
    backendOutOfDateTitle: 'Seva ya kumbiri nyuma yatala',
    backendOutOfDateMessage:
      'Seva yako ya OpenAmer ndiyo ya older kuposa desktop build yanu ndipo sizingabwe ntchito bwino. Sinthitsani kuti zipange zofanana.',
    installMethodUnsupportedTitle: 'Njira yoyika siyothandizidwa',
    updateOpenAmer: 'Sinthani OpenAmer',
    updateReadyTitle: 'Kusintha kwabwera',
    seeWhatsNew: 'Onetsani zatsopano',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT imafuna ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yankhula API key (401).',
      gatewayAuthFailed: 'Uthentication ya Gateway yasfailed — onani API_SERVER_KEY yanu.',
      methodNotAllowed:
        'Backend ya desktop yankhula omwewo (405 Method Not Allowed). Yesayini kuyamba OpenAmer Desktop.',
      microphonePermission: 'Kupelewa kwa maikrofoni kukanidwa.',
      openaiRejectedApiKey: 'OpenAI yankhula API key.',
      openaiTtsNeedsKey: 'OpenAI TTS ilemba VOICE_TOOLS_OPENAI_KEY kapena OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI gakyuse API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Sungani speech-to-text kuti isambe njira ya mawu.',
      couldNotStartSession: 'Sizingatheke kuyamba nthawi ya mawu',
      microphoneAccessDenied: 'Kupelewa kwa maikrofoni kukanidwa.',
      microphoneConstraintsUnsupported: 'Mawu a sikulu ya maikrofoni si supportwa ndi device iyi.',
      microphoneFailed: 'Maikrofoni yasfailed',
      microphoneInUse: 'Maikrofoni ili ntchito ya app ina.',
      microphonePermissionDenied: 'Kupelewa kwa maikrofoni kukanidwa.',
      microphoneStartFailed: 'Sizingatheke kuyamba kurekoda.',
      microphoneUnsupported: 'Runtime iyi isasupporta kurekoda maikrofoni.',
      noMicrophone: 'Palibe maikrofoni opezedwa.',
      noSpeechDetected: 'Palibe mawu opezedwa',
      playbackFailed: 'Kuswerera mawu kwatsfailed',
      recordingFailed: 'Kurekoda kwatsfailed',
      transcriptionFailed: 'Kusamutsa mawu kwatsfailed',
      transcriptionUnavailable: 'Kusayansi ya mawu siikupezekekana.',
      tryRecordingAgain: 'Yesetsani kurekorda tshangu.',
      unavailable: 'Mawu siapezekeka'
    },
    native: {
      approvalTitle: 'Kusinwa kwa chilolezo',
      approveAction: 'Sindikiza',
      rejectAction: 'Kana',
      inputTitle: 'Kusinwa kwa zoperewa',
      inputBody: '`OpenAmer` ikulindira yankho lanu.',
      turnDoneTitle: '`OpenAmer` itaona',
      turnDoneBody: 'Yankho likho.',
      turnErrorTitle: 'Kuyerekeza kwapatala',
      backgroundDoneTitle: 'Ntchito ya nthawi yonse itha',
      backgroundFailedTitle: 'Ntchito ya nthawi yonse yatheka',
      creditsTitle: 'Makhati'
    },
    more: count => `${count} enanso ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Pali kusintha kwatsopano ${count}${count === 1 ? '' : 's'}.`
  },
  titlebar: {
    showSidebar: 'Onyesani barasi',
    search: 'Takatuka',
    searchTitle: 'Takatuka majokonzo, mawonekero ndi ntchito',
    swapSidebarSides: 'Zunganiza mbali za barasi',
    swapSidebarSidesTitle: 'Zunganiza mbali za majokonzo ndi kivinjari cha mafayilo',
    hideRightSidebar: 'Bisani barasi ya kumani',
    showRightSidebar: 'Onyesani barasi ya kumani',
    muteHaptics: 'Maza mtikisiko',
    unmuteHaptics: 'Yonkesa mtikisiko',
    openSettings: 'Fungula zinthu zopangira',
    openStarmap: 'Fungula graph ya kumbukumbuko',
    openKeybinds: 'Njuchi za kiyoni',
    layoutEditor: 'Mkonzi wa mawonekero',
    hideSidebar: 'Bisani bar ya mbali',
    layoutEditorTitle: 'Mphero wotsatsa — ⌘-click yadzutsa layout',
    minimize: 'Chepetsa',
    maximize: 'Kulitsa',
    closeWindow: 'Tseka'
  },
  keybinds: {
    title: 'Njuchi za kiyoni',
    search: 'Takatuka njuchi…',
    rebind: 'Bambana',
    reset: 'Bwerera ku makhalia',
    resetAll: 'Bwerera zonse',
    pressKey: 'Bonyani mfungulo…',
    set: 'Seta',
    categories: {
      composer: 'Mqunji',
      profiles: 'Zokhudza',
      session: 'Kufinyika',
      navigation: 'Kuyendeka',
      view: 'Ona'
    },
    actions: {
      'keybinds.openPanel': 'Funa makiyi ochepeseka',
      'nav.commandPalette': 'Funa paleti yamagwiri',
      'nav.commandCenter': 'Funa centuri yamagwiri',
      'nav.settings': 'Funa zopangwa',
      'nav.profiles': 'Funa zokhudza',
      'nav.skills': 'Funa zophunzira',
      'nav.messaging': 'Funa kuthumira',
      'nav.artifacts': 'Funa zopangwa',
      'nav.cron': 'Funa ntchito zotsogotedwa',
      'nav.agents': 'Funa ochitse',
      'session.new': 'Kufinyika kotsopano',
      'session.newTab': 'Tabulo ya kufinyika kotsopano',
      'session.newWindow': 'Windownyu wotsopano',
      'session.next': 'Kufinyika kotsogota',
      'view.showTerminal': 'Bwasamba terminali',
      'view.newTerminal': 'Terminali yatsopano',
      'view.nextTerminal': 'Terminali yotsatira',
      'view.prevTerminal': 'Terminali yoyamba',
      'view.closeTerminal': 'Funga terminali',
      'view.terminalSelection': 'Tumira zosankha za terminali kwa wopanga',
      'view.closeTab': 'Funga tabo',
      'view.reopenTab': 'Tsegulira tabo yofungwa',
      'view.flipPanes': 'Chinja mbali za bar ya kuchokera',
      'appearance.toggleMode': 'Bwasamba motima / ci darkness',
      'profile.default': 'Switsa ku profile yoyambika',
      'profile.switch.1': 'Switsa ku profile 1',
      'profile.switch.2': 'Switsa ku profile 2',
      'profile.switch.3': 'Switsa ku profile 3',
      'profile.switch.4': 'Switsa ku profile 4',
      'profile.switch.5': 'Switsa ku profile 5',
      'profile.switch.6': 'Switsa ku profile 6',
      'profile.switch.7': 'Switsa ku profile 7',
      'profile.switch.8': 'Switsa ku profile 8',
      'profile.switch.9': 'Switsa ku profile 9',
      'profile.switch.10': 'Switsani ku mbiri wa 10',
      'profile.switch.11': 'Switsani ku mbiri wa 11',
      'profile.switch.12': 'Switsani ku mbiri wa 12',
      'profile.switch.13': 'Switsani ku mbiri wa 13',
      'profile.switch.14': 'Switsani ku mbiri wa 14',
      'profile.switch.15': 'Switsani ku mbiri wa 15',
      'profile.switch.16': 'Switsani ku mbiri wa 16',
      'profile.switch.17': 'Switsani ku mbiri wa 17',
      'profile.switch.18': 'Switsani ku mbiri wa 18',
      'profile.next': 'Mbiri yotsatira',
      'profile.prev': 'Mbiri yaprezidi',
      'profile.toggleAll': 'Bwasitsani kuwonetsa mbiri zonse',
      'profile.create': 'Panga mbiri',
      'composer.send': 'Tuma ujmessage',
      'composer.newline': 'Chotsa mzati',
      'composer.steer': 'Kuwongera pa ntchito yomiri',
      'composer.queue': 'Panga ujmessage olandirila',
      'composer.sendQueued': 'Tuma ntchito yotsatira yolandirila',
      'composer.mention': 'Zotsamvera mafayilo, matafoloda, ma URL',
      'composer.slash': 'Paleti ya maamanda a slash',
      'composer.help': 'Mphamvu yathu',
      'composer.history': 'Zunguza popover / history',
      'composer.cancel': 'Tseka popover · Hairani kukhuta',
      'session.prev': 'Sesheni yapita',
      'session.slot.1': 'SwITCH to posome session 1',
      'session.slot.2': 'SwITCH to posome session 2',
      'session.slot.3': 'SwITCH to posome session 3',
      'session.slot.4': 'SwITCH to posome session 4',
      'session.slot.5': 'SwITCH to posome session 5',
      'session.slot.6': 'SwITCH to posome session 6',
      'session.slot.7': 'SwITCH to posome session 7',
      'session.slot.8': 'SwITCH to posome session 8',
      'session.slot.9': 'SwITCH to posome session 9',
      'session.togglePin': 'Pindikitsa / thonza sesheni ya pakali',
      'workspace.newWorktree': 'Worktree yatsopano',
      'composer.focus': 'Fokusa ndikopera',
      'composer.voice': 'Yamba / imisira pokopano la ndemanga',
      'view.toggleSidebar': 'Sinthiza sidebar ya sesheni',
      'view.toggleRightSidebar': 'Sinthiza kidadyidwe cha faili',
      'view.toggleReview': 'Sinthiza pane ya kuonera',
      'view.showFiles': 'Onetsa kidadyidwe cha faili',
      'session.focusSearch': 'Sesa malawi',
      'composer.modelPicker': 'Vula chosankha cha modeli'
    },
    subtitle: open => `Kikka shortcut okugisala okusobola okukozesa nate · ${open} eggya panel ino.`,
    conflictWith: label => `Kizibadde nate ku “${label}”`
  },
  billingBlock: {
    titleOpenamer: 'Makhati a `OpenAmer` atapera',
    fallbackMessage: 'Akaunti yanu yatopa makhati. Onjezani makhati kuti muchite.',
    openBilling: 'Tsegulani malipiro',
    addCredits: 'Onjezani makhati',
    dismiss: 'Funsani',
    titleProvider: provider => `Ebisalutirwa bizize — ${provider}`
  },
  language: {
    label: 'Chilimi',
    description: 'Sankhani chilimi cha interface ya desktop.',
    saving: 'Kuwekha chilimi…',
    saveError: 'Kusintha chilimi kwakhala',
    switchTo: 'Sinthisa chilimi',
    searchPlaceholder: 'Onani chilimi…',
    noResults: 'Palibe chilimi chapeza'
  },
  settings: {
    closeSettings: 'Tseka masintho',
    exportConfig: 'Tumiza mwconfiguration',
    importConfig: 'Lulamo mwconfiguration',
    resetToDefaults: 'Bweretsa kuzoyambira',
    resetConfirm: 'Bweretsa masintho onse kuzoyambira za OpenAmer?',
    exportFailed: 'Kutumiza kwakhala',
    resetFailed: 'Kubweretsa kwakhala',
    nav: {
      providers: 'Opereja',
      providerAccounts: 'Maakaunti',
      providerApiKeys: 'Makiyi a API',
      providerCustomEndpoints: 'Maliri Okondzeka',
      gateway: 'Kizindikizo',
      apiKeys: 'Zida ndi Makiyi',
      keybinds: 'Njira Zojumphisha',
      keysTools: 'Zida',
      keysSettings: 'Zikhazikizo',
      archivedChats: 'Majokhano Osechedwa',
      about: 'Za',
      billing: 'Lipiro',
      notifications: 'Obizo',
      plugins: 'Maplugwe',
      mcp: 'MCP',
      groups: {
        chat: 'Kucheza ndi mayankho',
        connect: 'Kufikira ndi makiyi',
        behavior: 'Khalidwe',
        surface: 'Mawonekedwe',
        system: 'Dongosolo'
      },
      appearanceViews: {
        display: 'Chiwonetsero',
        language: 'Chilankhulo',
        pet: 'Mnzako',
        theme: 'Mutu'
      },
      modelViews: {
        main: 'Modelo waukulu',
        fallback: 'Modelo zothandizira',
        auxiliary: 'Modelo zowonjezera',
        subagents: "Maagent ang'ono",
        moa: 'Kusakaniza kwa maagent'
      }
    },
    plugins: {
      empty: 'Paliku plugins za desktop yoyonse.',
      kinds: {
        bundled: 'Zophatikizwa',
        disk: 'Pa diski',
        runtime: 'Nthawi yowera'
      },
      title: 'Maplugwe za Desktop',
      blurb:
        'Ma extensioni a UI omwe alip-loaded mu app iyi — omwe a bundled pamwamba pa build, kapena omwe aponyedwa mu foda ya desktop-plugins (pamwamba pa omwe OpenAmer alemba). Kuyimitsa kumal-load plugin nthawi ya siku ndipo kumalibana pambiri pa kuvomera.',
      openFolder: 'Tsegula Foda ya Maplugwe',
      rescan: 'Skanowa Pon',
      reveal: 'Onyesha Mu Kasiti wa Fayilo',
      enable: 'Yatse',
      disable: 'Yimitsa',
      failed: 'Kuleka',
      count: n => `${n} yaikidwa`,
      manage: "Yang'anira mapulagini a agent"
    },
    notifications: {
      title: 'Zoletera',
      intro:
        'Zoletera za desktop za ndali, zosiyanirana ndi zotumira za mkati mwa app. Zili pa chipangalamo chokha — kompyuta iliyonse imakhala ndi makhalidwe ake.',
      enableAll: 'Yatsa zoletera',
      enableAllDesc: 'Switches yenkulu. Yimangire kuti zoletera zonse zotsatira ziime.',
      focusedHint: 'Malangizo a malimbikilo amangowoneka nthawi ya OpenAmer ikakhala mmangamnga.',
      kinds: {
        approval: {
          label: 'Kuvomereza kofunika',
          description: 'Kamanda imatengera kuti muyivomere kapena muyikane.'
        },
        input: {
          label: 'Kuyambika kofunika',
          description: 'OpenAmer yadali ndi funo kapena imafuna nambala kapena chinsinsi.'
        },
        turnDone: {
          label: 'Mayankho ali okonzeka',
          description: 'Kuzungulira kwatha nthawi ya OpenAmer ikakhala mmangamnga.'
        },
        turnError: {
          label: 'Kuzungulira kwathana',
          description: 'Kuzungulira kwathana ndi cholakwitsa.'
        },
        backgroundDone: {
          label: 'Ntchito ya mmangamnga yapimanga',
          description: 'Kamanda ya terminal ya mmangamnga yapimanga.'
        },
        credits: {
          label: 'Malangizo a kukwera',
          description: 'Ufikiaji wa credit umasimama au umerudiwa.'
        }
      },
      test: 'Tuma ujumbe wa jaribio',
      testTitle: 'OpenAmer',
      testBody: 'Ujumbe wa chuma unafanya kazi.',
      testSent:
        'Ujumbe wa jaribio umetumwa. Ikiwa hakuna kilichoonekana, angalia kibali cha OS cha ujumbe wa chuma na Focus/Do Not Disturb.',
      testUnsupported: 'Mfumo huu hausaidizi ujumbe wa chuma wa asili.',
      completionSoundTitle: 'Sauti ya kumaliza',
      completionSoundDesc: 'Inapigwa mwisho wa zamu ya muwoyereji. Chagua mpangilio na uwasilishie hapa.',
      completionSoundPreview: 'Onyesho'
    },
    sections: {
      model: 'Modeli',
      chat: 'Majazo',
      appearance: 'Mwonekano',
      workspace: 'Eneo la kazi',
      safety: 'Usalama',
      memory: 'Kumbukumbu & Muktadha',
      voice: 'Lalami',
      advanced: 'Maendeleo'
    },
    searchPlaceholder: {
      about: 'Kuhusu OpenAmer Desktop',
      config: 'Tafuta mipangilio...',
      gateway: 'Kunganisho kwa Gateway...',
      keys: 'Funsa fungo za API...',
      mcp: 'Funsa seva za MCP...',
      sessions: 'Funsa mapangano olembedwa...'
    },
    appearance: {
      pet: {
        intro:
          'Adopti mascot ya petdex yoyima, imayamba pomwe OpenAmer ikuchita ntchito, ikafestila patafule, ndipo ikalinganyira pa zolakalaka.',
        restartHint:
          'Zochepa zimafuna kuyambirizwa komwe — app yomwa yathandizwa ndi ntchito yatsopano. Onetsani ndipo muyambirize OpenAmer, ndipo bweretsani pano.',
        on: 'Pa',
        off: 'Zimangamanga',
        scaleTitle: 'Kukula',
        scaleDesc: 'Sinjikiza kukula kwa mascot yoyima. Zimagwera nthawi zonse nthawi imodzi.',
        roamTitle: 'Yeerera',
        roamDesc: 'Pereza chinyu choyima kuti chizungure muwindowe payokha pomwe sichichita ntchito.',
        chooseTitle: 'Sankhulapo chinyu',
        chooseDesc: 'Kusankha chimakutha ku paisa ndipo kuchipatsa mphatso.',
        searchPlaceholder: 'Sakatula zochepa…',
        unreachable: 'Sinakwanikana ndi galeri ya petdex. Onetsani internet ndipo muyambirize tsopano tsope.',
        installedTag: 'zapachikwa',
        generatedTag: 'Zapambwa',
        deleteBody: 'Kuchotsa chinyu kwa nthawi zonse — sichingachipangikwenso.',
        deleteConfirm: 'Chotsa',
        renameTitle: 'Bina chinyu',
        renamePlaceholder: 'Pembera dzina la chinyu',
        renameSave: 'Sungula',
        noneAvailable: 'Palibe zochepa zilipo zoyatsa pakati pano.',
        title: 'Mbwa',
        turnOnFailed: 'Sizinalungu kuyatsa mnyama.',
        turnOffFailed: 'Sizinalungu kuzimutha mnyama.',
        noMatch: query => `Tewali pet ey'enjawulo egifaanana n' "${query}".`,
        countCapped: (cap, total) => `Kulaga ${cap} okuva mu ${total} — wandiika okuggyako ebirala.`,
        count: n => `${n} chiweto${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ggyako ${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Susa ${name}?`,
        rename: name => `Kyusa eryino ${name}`,
        exportPet: name => `Tumizani ${name}`,
        adoptFailed: slug => `Twasobola okuzza ${slug}`,
        uninstallFailed: slug => `Twasobola okuggyako ${slug}`,
        renameFailed: slug => `Twasobola okukyusa eryino ${slug}`,
        exportFailed: slug => `Twasobola okuggya ${slug} okugenda enjawulo`
      },
      title: 'Mawone',
      intro:
        'Izi ndizokhala za kusewerera zomwe zingakhonza desktop. Njira imalembedwa brightness; theme imalembedwa palette ya accent ndi stylization ya chat surface.',
      colorMode: 'Njira ya mawone',
      colorModeDesc: 'Sankhani njira yomwe yake kapena letsani `OpenAmer` itsogele makina yanu.',
      toolViewTitle: 'Chisononono cha Tool Call',
      toolViewDesc: 'Product imatsebula payload zoyambwa zwa tool; Technical imawonetsa input/output yonse.',
      uiScaleTitle: 'Kukula kwa UI',
      translucencyTitle: 'Kuwoneka kwa Windows',
      translucencyDesc: 'Onani desktop yanu mu window yonse. macOS ndi Windows okha.',
      backdropTitle: 'Background ya Chat',
      backdropDesc: 'Chithuzi cha statue chofowwa kukhala pa mazungulukiro.',
      embedsTitle: 'Mabembedi a mizati',
      embedsDesc:
        'Maonesho okulondela atochokera kwa masayensi a wina (YouTube, X, …). Funza zikuonyeza mpaka uloleze; Nthawi zonse ziku-loadswa motswa; Zimangamanga zimatengamira ulandiri wa wina.',
      embedsAsk: 'Funza',
      embedsAlways: 'Nthawi zonse',
      embedsOff: 'Zimangamanga',
      product: 'Zinthu',
      productDesc: 'Ntchito ya ziputa yoyera bwino ndi mafupafupi.',
      technicalDesc: 'Onjezes zipani za ziputa ndi zotsatanthau za ntchito.',
      themeTitle: 'Mutheji',
      themeDesc: 'Maphazi a desktop okha. Modi yosankhiridwa imagwiridwa pamwamba.',
      installTitle: 'Kuchokera pa VS Code',
      installDesc:
        'Namzani wa extension ya Marketplace (m.f. dracula-theme.theme-dracula) kuti mutheji wawo wa mtiro uikhwe ndipo maphazi a desktop.',
      installButton: 'Kuchokera',
      installing: 'Kuichokera…',
      installError: 'Kusathe kuchokera muthejiwo.',
      removeTheme: 'Kuchoka mutheji',
      importedBadge: 'Walembedwa',
      technical: 'Tekinikali',
      installPlaceholder: 'wopambwa.extension',
      uiScaleDesc: (percent: number) =>
        `Okuggya obunene bw'ebigambo n'ebikozesebwa mu app yonna. Cmd/Ctrl n' +, - ne 0 nabyo bikola. Okumanyikwa: ${percent}%.`,
      embedsReset: (count: number) => `Bwezeretsani ${count} zololedwa ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Byasavudde ku profile ya ${profile} — profile buli imu egikuumira theme eyayo.`,
      installed: name => `Byasikidde “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Chobiriwira cha neon pa chakuda — terminal ya matrix',
        ember: 'Chofiira chofunda ndi bronze — mawonekedwe a forge',
        midnight: 'Bulu-violet wakuzama ndi mawonekedwe ozizira',
        mono: 'Grayscale yoyera — yochepa ndi yolunjika',
        openamer: 'Mitundu ya galasi yosalowerera ndi mawonekedwe a bulu a OpenAmer',
        'openamer-2026': 'Matali otona, zinthu zopanda black, composer ya pill — standard ya 2026',
        slate: 'Buluu ya slate yozola — theme ya wopangira',
        'openamer-2027': 'Kamwala chifukwa cha mphepo, obsidian dark, siginali yone blue — standard ya 2027'
      },
      themeSearchPlaceholder: 'Tsimba mitu yanu kapena VS Code Marketplace…',
      themeMarketplaceTag: 'Kuchokera ku VS Code Marketplace'
    },
    config: {
      none: 'Paloponse',
      noneParen: '(paloponse)',
      builtinOnly: 'Zomweza tokha',
      notSet: 'Tewali kyasikidde',
      commaSeparated: 'Maganizo atsopano ndi comma',
      loading: 'Kupeta makusintha a `OpenAmer`...',
      emptyTitle: 'Paloponse choyenera kusintha',
      emptyDesc: 'Ga ya ga silipoponse zosinthika.',
      failedLoad: 'Kulemezwa kwapeta makusintha',
      autosaveFailed: 'Kusintha kwa nthawi kukhala kwatalala',
      imported: 'Makusintha adabwera',
      invalidJson: 'JSON ya kusintha siy valid',
      keepAwakeTitle: "M'mazwe khompyuta kukhala",
      keepAwakeDesc: 'Simu zokhala kuyimitsa kuti much machine uzikambe usangwana. Chinscreen chingakhoza kuthimika.'
    },
    credentials: {
      pasteKey: 'Bika mfungulo',
      optional: 'Mposita',
      enterValueFirst: 'Pamba mtengo.',
      couldNotSave: 'Sizingathe kuweka zidziwa.',
      remove: 'Chotsa',
      getKey: 'Pata mfungulo',
      saving: 'Kuzungwa',
      pasteLabelKey: label => `Sika ${label} key`
    },
    envActions: {
      credentialActions: 'Zochita za chokhulupitsa',
      manageInKeys: 'Sinthizani mu Makiyi a API',
      docs: 'Zokhulupitsa',
      hideValue: 'Bisani mtengo',
      revealValue: 'Onetsani mtengo',
      replace: 'Sinthizani',
      set: 'Khazikani',
      clear: 'Futsani',
      actionsFor: label => `Ebikolwa bya ${label}`
    },
    gateway: {
      loading: 'Kulowetsa zikhazikwa za gateway...',
      unavailableTitle: 'Zikhazikwa za gateway sizikupezeka',
      unavailableDesc: 'Bridges ya IPC ya desktop sichimaputidwa zikhazikwa za gateway.',
      title: 'Kulumikizana kwa Gateway',
      envOverride: 'Mabadilikiro a mazingira alilenga',
      intro:
        'OpenAmer Desktop imayamba gateway yake ya ndaniwa mokwerera. Gwiritsani gateway ya kuwambirira mukafuna kuti app iyi ikontroli OpenAmer backend yomwe ikulimbikira pa makina ena kapena kuseri kwa proxy yomwe unyamuka. Chofani profile panshingu ilipo kuti ipambe makina yake ya kuwambirira.',
      appliesTo: 'Zomwe zimagwiritsedwa',
      allProfiles: 'Ma profile onse',
      defaultConnection: 'Kulumikizana kwakwerera kwa profile yoyonse isopanda override yake.',
      envOverrideTitle: 'Mabadilikiro a mazingira omwe alikontroli sesheni yoyi ya desktop.',
      envOverrideDesc:
        'Futsani OPENAMER_DESKTOP_REMOTE_URL ndi OPENAMER_DESKTOP_REMOTE_TOKEN kuti muzike chidzikizo chosungwa panshingu ilipo.',
      signOut: 'Tuluka',
      authTitle: 'Uthawirizani',
      authSignedInPassword:
        'Chowani izi zimagwiritsa dzina la mtumiri ndi pasiwedwe. Mwalowani; sesini imasintha mwokonye.',
      authSignedInOauth: 'Chowani izi zimagwiritsa OAuth. Mwalowani; sesini imasintha mwokonye.',
      authNeedsPassword:
        'Chowani izi zimagwiritsa dzina la mtumiri ndi pasiwedwe. Lowani kuti kulole app ya desktop izi.',
      tokenTitle: 'Tokeni ya sesini',
      tokenDesc:
        'Tokeni ya sesini yotchedwa pa dashboard yomwe imagwiritsa REST ndi WebSocket. Siyani pempty kuti tokeni yopulumika ipone.',
      savedToken: 'yopulumika',
      pasteSessionToken: 'Bwerani tokeni ya sesini',
      testRemote: 'Yesani kuwatala',
      saveForRestart: 'Sungani kuti muyambilo wotsatira',
      saveAndReconnect: 'Sungani ndi muconnectani',
      diagnostics: 'Zotsatsa',
      diagnosticsDesc:
        'Onzani `desktop.log` mu manager yako ya mafayilo — izi zimathandula chowani chikakhale kusiyangana.',
      openLogs: 'Onzani maliwo',
      incompleteTitle: 'Chowani kuwatala siakwanirana',
      incompleteSignIn: 'Ts alani URL ya kuwatala ndipo mwalowani musanwasinthe ku chowani kuwatala.',
      incompleteToken: 'Ts alani URL ya kuwatala ndi tokeni ya sesini musanwasinthe ku chowani kuwatala.',
      incompleteSignInTest: 'Ts alani URL ya kuwatala ndipo mwalowani musanwasayese kuwatala.',
      incompleteTokenTest: 'Ts alani URL ya kuwatala ndi tokeni ya sesini musanwasayese kuwatala.',
      sshHostPickTitle: 'Masewere',
      sshHostPickDesc: 'Ulimi wa masewere kuchokera ku ~/.ssh/config, kapena Zinthawi kuti uyike.',
      sshHostCustom: 'Zinthawi (lowani manually)…',
      sshUserTitle: 'Mogawiri',
      sshUserDesc: 'Chopha = ~/.ssh/config kapena ogawiri wawe tsopano.',
      sshUserPlaceholder: 'kuchokera ku ~/.ssh/config',
      sshPortTitle: 'Porti',
      sshPortDesc: 'Chopha = 22 kapena porti ya ~/.ssh/config.',
      sshKeyTitle: 'Fayilo ya chizindikizo',
      sshKeyDesc: 'Njira ya sitolo yachinshe. Chopha = ssh-agent kapena ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Njira ya OpenAmer (yokupwa)',
      sshOpenAmerPathDesc: 'Njira yonkhwaya ku openamer binary ya kumbali. Chopha = chizindikiza.',
      sshOpenAmerPathPlaceholder: 'Chizindikiza',
      sshTestConnection: 'Bweretsa SSH',
      sshConnect: 'Lumikizani',
      sshButtonsHint: 'Kuchita kumatseka pa kutenganyika kotsogola. Lumikizani kutsegula nthawi yaonse.',
      sshIncompleteHost: 'Lowani masewere a SSH asanulume.',
      sshErrUnreachable: 'Sinakwanikana kufikira masewerewo pa SSH. Onani masewere, porti ndiye network yanu.',
      sshErrAuth:
        'Kuthandikira kwa SSH kwathali. Wezani sitolo yanu mu ssh-agent (ssh-add) kapena setani IdentityFile mu ~/.ssh/config — OpenAmer imapangira ssh mwapake.',
      sshErrHostKey:
        'Chidzi cha masewere chasintha ch since unalumikizana nthawi yopita. Onani ngati izi zikulindiridwa, ndipo pitani ssh-keygen -R <host> ndipo mulumikizane.',
      sshErrNotInstalled:
        'OpenAmer sinapezeru kwa pakati pa mbiri ya mbali. Iyakhupangira kwayo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kapana muyenso wa OpenAmer.',
      sshErrPlatform:
        'Nsolo ya mbali siyathandwa. Nsolo ya SSH ya OpenAmer Desktop imathandira pakati pa Linux, macOS, ndi Windows.',
      sshErrTimeout: 'Ndibogela lya SSH latalepha. Nthawi yake ya kukhala ndi ya kusonkhana nthawi yake.',
      sshErrUpdateRequired:
        'Yinthawire OpenAmer kwa pakati pa mbiri ya mbali musanayambe nthawi yoyankhira ndi Desktop SSH.',
      sshErrUnknown: 'Ndibogela lya SSH lasepwalwa.',
      modeTitle: 'Njira ya chuma',
      localTitle: 'Chuma cha m’biri',
      localDesc: 'Yambitsa mulungu wa OpenAmer wa k PRIVAT pa localhost. Izi ndi zomwe ndipo zimagwirira pa intaneti.',
      inheritTitle: 'Gwira chuma chokoma',
      inheritDesc: 'Chotsa chidyokezo cha mbiri iyi ndipo gwira chuma chokoma.',
      remoteTitle: 'Chuma cha kuntchipa',
      remoteDesc: 'Lumikiza shell iyi ya desktop ku mulungu wa OpenAmer wa kuntchipa.',
      remoteAuthHint:
        'Zuma zotsogola zimagwiritsedwa zimagwiritsa OAuth kapena dzina la mt-user ndi pasiwedwe; zozi zoyamwikiridwa nokwa zingagwira ntchito ya kuchita.',
      cloudDesc:
        'Lowera kamodzi mu OpenAmer Cloud ndipo sankula ochiputa omuli mu akaunti yanu — palibe URL yomwe muyenera kuika.',
      cloudSignIn: 'Lowera mu OpenAmer Cloud',
      cloudSignedIn: 'Mwalowa mu OpenAmer Cloud',
      cloudNeedsSignIn: 'Lowera mu OpenAmer Cloud kuti upeze ochiputa omuli mu akaunti yanu.',
      cloudSignedInDesc: 'Mwalowa. Sankula ochiputa uili pansati; nthawi yake yatsogola yatsogolera.',
      cloudAgentsTitle: 'Ochiputa ananu',
      cloudOrgPickerTitle: 'Sankula bungo',
      cloudOrgSelect: 'Sankula',
      cloudOrgChange: 'Sinjira bungo',
      cloudLoadingAgents: 'Kutengera ochiputa ananu…',
      cloudNoAgents: {
        before: 'Palibe ogwirawo pa akaunti yanu. Pangani chimodzi mu',
        linkText: 'tsogolo la OpenAmer',
        after: ', nthawi yake yobwerekera.'
      },
      cloudRefresh: 'Bwerekera',
      cloudConnect: 'Lungana',
      cloudConnecting: 'Kulungana…',
      cloudDiscoverFailed: 'Sikunatheza kutengera ogwirawo a OpenAmer Cloud ake',
      cloudConnectFailed: 'Sikunatheza kulungana ndi ogwirawo olewo',
      cloudSignInFailed: 'Kulowa mu OpenAmer Cloud kwalepha',
      cloudSignedOutTitle: 'Walamwa mu OpenAmer Cloud',
      cloudSignedOutMessage: 'Kufafanitsa sesioni ya OpenAmer Cloud.',
      cloudConnectedTitle: 'Kulungana',
      cloudConnectedPill: 'Kulungana',
      cloudAgentProvisioning: 'Kupanga…',
      remoteUrlTitle: 'URL ya kuri',
      remoteUrlDesc:
        'URL ya msangi ya dashibodi ya kuri. Matanzilo a njira zimathandathana ndi zinthu, ngati /openamer.',
      probing: 'Kuwunika njira yoyovomera ya pamu iyi…',
      probeError:
        'Sikunatheza kufikira pamu iyi nthawi imothali. Onani URL — njira yovomera itsweru pakati it responded.',
      signedIn: 'Mwalowa',
      signIn: 'Lowa',
      enterUrlFirst: 'Peleza URL ya kwal mbali.',
      restartingTitle: 'Kulumikizana kwa geeti kuendulwa',
      savedTitle: 'Mipangiri ya geeti yasungwa',
      restartingMessage:
        'OpenAmer Desktop idzabwerana kulumikizana ndichifukwa cha mipangiri yosungwa — shell yake imatsegula.',
      savedMessage: 'Zasungwa kuti zikagwira nthawi yotsogopa.',
      reachableTitle: 'Geeti ya kwal mbali yafikika',
      signedOutTitle: 'Watuluka',
      signedOutMessage: 'Nthawi ya kulumikizana ndi geeti ya kwal mbali yafafanitsidwa.',
      failedLoad: 'Mipangiri ya geeti sinaliweka',
      signInFailed: 'Kulowa kwa akaunti kwathungwa',
      signOutFailed: 'Kutuluka kwa akaunti kwathungwa',
      testFailed: 'Kuyesa geeti ya kwal mbali kwathungwa',
      applyFailed: 'Sinatheka kugwiritsa mipangiri ya geeti',
      saveFailed: 'Sinatheka kukhanda mipangiri ya geeti',
      sshTitle: 'Kulumikizana ndichifukwa cha SSH',
      sshDesc:
        'OpenAmer imayendetsedwa kwa kwal mbali ndichifukwa cha SSH ndipo imatsogola kwa njira kwa app iyi — palibe zoyenera kuyamba kapena kudziona. Zofunikira kufikira kwa SSH ndiye key kwa host.',
      sshTrustHint:
        'Kiyi yoyamba ya host yomwe yawonetsedwa ndi yodalirika ndipo yakhazikika; zosintha pambuyo pake zimalephera motetezeka.',
      sshHostTitle: 'Seva',
      sshHostDesc: 'user@host, kapena alias ya Host kuchokera mu `~/.ssh/config`.',
      sshHostPick: 'Seva…',
      cloudTitle: 'OpenAmer pa Mvula',
      cloudSignInTitle: 'OpenAmer pa Mvula',
      profileConnection: profile =>
        `Connection ekikozesebwa lyonna “${profile}” nga profile ekola. Londa Use default gateway okuggyako okukyusa kwayo.`,
      cloudOrgRole: role => `Udindo: ${role}`,
      cloudConnectedTo: name => `Kizibadde n' ${name}.`,
      cloudStatusLabel: status => `Mkhalidwe: ${status}`,
      signInWith: provider => `Yingira n' ${provider}`,
      authNeedsOauth: provider => `Gateway ino ekozesa OAuth. Yingira n' ${provider} okuggya app ino ya desktop.`,
      existingToken: value => `Token egizize ${value}`,
      connectedTo: (baseUrl, version) => `Kizibadde n' ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Kizibadde: ${host} (${platform}) — OpenAmer egizibadde`
    },
    mcp: {
      reloadFailed: 'Kulezereka MCP kwakhala',
      savedTitle: 'MCP server yasungwa',
      newServer: 'Server yatsopano',
      reload: 'Lazerere MCP',
      reloading: 'Kulazereza...',
      emptyTitle: 'Palibe MCP server',
      emptyDesc: 'Ongeza server ya stdio kapena HTTP kuti adziwe zida za MCP.',
      disabled: 'Yatsewa',
      editServer: 'Hariri server',
      name: 'Dzina',
      serverJson: 'JSON ya server',
      remove: 'Chotsa',
      saveServer: 'Sunga server',
      test: 'Yesa kubungana',
      testing: 'Kuyesa...',
      testFailed: 'Kubungana kwakhala',
      tabServers: 'Ma server',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Kupeta katalogo ya MCP...',
      catalogLoadFailed: 'Kuloleka kwa katalogo ya MCP',
      loading: 'Tikuchinja ma server a MCP...',
      failedLoad: 'Makonzedwe a MCP alephera kutsegula',
      nameRequiredTitle: 'Dzina lalembedwa',
      nameRequiredMessage: 'Perekeyi server iyi ya MCP mphatso ya kasinthidwe.',
      objectRequired: 'Mawonekedwe a server atayenera kukhala JSON object',
      invalidJson: 'JSON ya MCP yovomera',
      saveFailed: 'Kupanga kwasepwalwa',
      removeFailed: 'Kuchotsa kwasepwalwa',
      gatewayUnavailableTitle: 'Gateway siapezekeka',
      gatewayUnavailableMessage: 'Lumikizaninso chipata musanatsitsenso MCP.',
      reloadedTitle: 'Zida za MCP zauchikidwa',
      reloadedMessage: 'Malipoti atsopano a zida azagwiritsa mu nthawi zatsopano.',
      catalogEmpty: 'Palibe zinthu zokhala mukatalogi.',
      catalogInstalled: 'Zakhazikwa',
      catalogEnabled: 'Yathandizidwa',
      catalogNeedsInstall: 'Zimfunika kuti zike',
      catalogInstall: 'Sungana',
      catalogInstalling: 'Sungana...',
      catalogEnvRequired: 'Tsimbanidze zonse zofunika musungane.',
      statusConnecting: 'Kulambalira…',
      statusNeedsAuth: 'Zimfunika kuthawiritsa',
      statusError: 'Cholakosa',
      statusOff: 'Kutsegula',
      allServers: 'Masewera onse',
      authenticatedTitle: 'Wathawiritsedwa',
      waitingForBrowser: 'Kudikira ms-browser…',
      authenticate: 'Thawiritsa',
      unsavedConnect: 'Sizachikidwa — kupeza `mcp.json` kuti ulambe.',
      noOutput: 'Palibe zotuluka.',
      savedMessage: name => `${name} iyamba kugwira ntchito MCP ikatsegulidwanso.`,
      testOk: count => `Kizibadde — ${count} tool${count === 1 ? '' : 's'} ziriko`,
      enableServer: name => `Kola ${name}`,
      disableServer: name => `Ziyiza ${name}`,
      serverEnabled: name => `${name} yayatsidwa — igwira ntchito m'magawo atsopano.`,
      serverDisabled: name => `${name} yazimitsidwa — igwira ntchito m'magawo atsopano.`,
      toggleFailed: name => `Twasobola okukyusa ${name}`,
      catalogInstallStarted: name => `Okusika ${name}... bikola ku session empya nga bizize.`,
      catalogInstallFailed: name => `Twasobola okusika ${name}`,
      catalogEnvPrompt: name => `${name} ikufuna zidziwitso zolowera`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} yayatsidwa`,
      authenticatedMessage: (server, count) => `${server}: zida ${count}`,
      enableTool: tool => `Kola ${tool}`,
      disableTool: tool => `Ziyiza ${tool}`
    },
    keys: {
      loading: 'Tikuchinja makhithi a API ndi zidziwino...',
      failedLoad: 'Makiyi a API alephera kutsegula',
      empty: 'Palibe zopangika pakati pa m Category iyi.'
    },
    model: {
      loading: 'Ku-load kasinthidwa kwa modeli...',
      appliesDesc:
        'Zimathandira kuzizinkhondo zatsopano. Gwiritsani njira yosintha kwa modeli mu composer kuti musinthane mwawona wogwira ntchito.',
      provider: 'Wopanga',
      model: 'Modeli',
      applying: 'Kukhombwa...',
      defaultsLabel: 'Zokuzokera',
      reasoning: 'Kufanana',
      reasoningOff: 'Choff',
      defaultsFailed: 'Kulephera kuchengera zokuzokera za modeli',
      auxiliaryTitle: 'Modeli othandiza',
      resetAllToMain: 'Bweretsa zonse ku modeli yaikulu',
      auxiliaryDesc:
        'Ntchito zothandiza zimagwiritsedwa pa modeli yaikulu by default. Assigna modeli yake kwa ntchito iliyonse kuti uchoverride.',
      setToMain: 'Yakhulamu ku modeli yaikulu',
      change: 'Sinthira',
      autoUseMain: 'okwanza · gwitsa modeli yaikulu',
      providerDefault: '(default ya provider)',
      fallbackAdd: 'Onjezani modeli yoyaleka',
      fallbackEmpty: 'Palibe modeli yoyaleka — modeli ya default idzagwiritsedwa pokana itangale.',
      notInCatalog: 'siye pa listi ya modeli ya provider iyi — kuyankhura kwa modeli kutha kugwira modeli yoyaleka.',
      tasks: {
        vision: {
          label: 'Kuona',
          hint: 'Kusanthula zithuthi'
        },
        web_extract: {
          label: 'Kuchotsa pa web',
          hint: 'Kupanga chidziwiro cha tsamba'
        },
        compression: {
          label: 'Kudimbwa',
          hint: 'Kuchinja ntchito'
        },
        skills_hub: {
          label: 'Hub ya malaka',
          hint: 'Kuyerekeza malaka'
        },
        approval: {
          label: 'Kuvomereza',
          hint: 'Kuvomereza makSmart'
        },
        mcp: {
          hint: 'Kupangika kwa zida za MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kutengera mawu',
          hint: 'Mawu a nthawi'
        },
        curator: {
          label: 'Mkonzi',
          hint: 'Kusawula ntchito ya malaka'
        }
      },
      moaDesc:
        'Sungani presets zotchedwa ziziwoneka ngati models mu Mixture of Agents provider. Aggregator ndi model yomwe imagwira ntchito — imayendetsa tsogolo lililonse la tool loop, ndipo mtengo wambiri wa ntchito ulowerengedwa kwa provider yake.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) zimapita nthawi ya${provider}, osati model yanu yoyambirira.`,
      otherProviders: 'mapewa ena',
      setDefault: 'Yika ya default',
      addPreset: 'Ongeza preset',
      addReference: 'Ongeza model yotsogola',
      aggregator: 'Chosonkhanitsa'
    },
    providers: {
      disconnectInTerminal: 'Kutana',
      removedTitle: 'Akaunti yachotsedwa',
      noProviderKeys: 'Palibe makiyi a API a opewida.',
      searchKeys: 'Onse opewida…',
      noKeysMatch: 'Palibe opewida yolingana ndi yotafuna.',
      localEndpoint: {
        title: 'Tshepano ya nd locality / yaulere',
        description: 'Anza OpenAmer pa tshepano iliyonse yoyenera OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ndi zina).'
      },
      loading: 'Ku-load opewida...',
      connectAccount: 'Lumikiza akaunti',
      haveApiKey: "Muli ndi kiyi ya API m'malo mwake?",
      intro:
        'Ingiri ndi kuyobetsedwa — palibe kiyi ya API yoyenera kukopiywa. OpenAmer imachita kuingira kwa msinyape mwa chokomo cha app.',
      connected: 'Yalumikizwa',
      collapse: 'Zanganya',
      connectAnother: 'Lumikiza mwinga wina',
      otherProviders: 'Minga ina',
      disconnect: 'Thana',
      removeConfirm: provider => `Ggyako ${provider}?`,
      removeExternalGeneric: provider => `${provider} imayendetsedwa ndi CLI yake — ichotseni kumeneko.`,
      removeKeyManaged: provider => `${provider} yakonzedwa ndi kiyi ya API. Ichotseni pa Makiyi a API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kuggyako ${provider}? Kino kikola "${command}" mu terminal okuggyako ebisalutirwa.`,
      removeTerminalRunning: provider => `Okukola ${provider} disconnect mu terminal…`,
      removedMessage: provider => `${provider} yachotsedwa.`,
      failedRemove: provider => `Twasobola okuggyako ${provider}`
    },
    sessions: {
      loading: 'Ku-load sesesani zotsungwa...',
      archivedTitle: 'Sesesani zotsungwa',
      emptyArchivedTitle: 'Palibe chats zotsungwa',
      emptyArchivedDesc: 'Sunga chat kuti ibwine apa.',
      unarchive: 'Onsunga',
      deletePermanently: 'Fukuta nthawi zonse',
      restored: 'Zabweredwa',
      autoArchiveTitle: 'Sunga chats zolekera atomatically',
      autoArchiveDesc:
        'Sunga chats omwe simunthu wawaleke atomatically. Chats zothungidwa sichotsungwa kamwe, ndipo palibe chat yofukutwa—chats zotsungwa zimafuna kuwoneka apa.',
      autoArchiveDaysLabel: 'Sunga mushure',
      autoArchiveDaysUnit: 'tsiku za mmalo',
      autoArchiveFailed: 'Sizingathekanga kuyimitsa kuzisunga pagomeka',
      defaultDirTitle: 'FOLDER ya projekiti yotani',
      defaultDirDesc:
        'Ma chats atsopano amayamba mu folda iyi pokama muyankhule yina. Siyirani pachikwini kuti mugwiritse folda ya nyumba yanu.',
      change: 'Sinthasa',
      choose: 'Sankhani',
      clear: 'Futangaza',
      notSet: 'Sinapezulidwa',
      failedLoad: 'Sizingathekanga kuchatsa ma chats opezidwa',
      unarchiveFailed: 'Kuyimitsa kuchotsa chats pa archive kwalephu',
      deleteFailed: 'Kufuta chats kwalephu',
      updateDirFailed: 'Sizingathekanga kuyimitsa folda yotani',
      clearDirFailed: 'Sizingathekanga kufutangaza folda yotani',
      archivedIntro:
        'Malingaliro adzakhala akugwirizana ndi sidebar, koma mawu awo akugwirizana. Ctrl/⌘-click lingaliro mu sidebar kuti adzakhala akugwirizana.',
      defaultDirUpdated:
        'Dizani la projekiti la thupi lathandizidwa — tsegulani lingaliro latsopano (Ctrl/⌘+N) kuti likhale lophatikizika.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Susa "${title}" emirembe? Kino tekisobola okuzzawo.`,
      defaultsTo: label => `Kizibadde ku ${label}.`
    },
    toolsets: {
      loadingConfig: 'Kuchatsa setup',
      savedTitle: 'Chidokolo chizikumwa',
      removedTitle: 'Chidokolo chachotsedwa',
      set: 'Peka',
      notSet: 'Sinapezulidwa',
      selectedTitle: 'Wopanga wosankhidwa',
      failedLoad: 'Sizingathekanga kuchatsa setup ya zida',
      noProviderOptions:
        'Chitoolset chichi chinalibe njira zokopera — yatse ndipo chigwira ntchito ndi kukhonzeka kwanu komwe.',
      noProviders: 'Palibe njira zokopera zopambiri pa chitoolset chichi.',
      ready: 'Njiri',
      needsSignIn: 'Chimfunira kukalembeka',
      needsSetup: 'Chimfunira kukhonzeka',
      openamerIncluded:
        'Chimapachidwa ndi kupambana kwa OpenAmer — lowani kukalembeka mu OpenAmer Portal kuti yathandizike.',
      openamerAuthNeededTitle: 'Lowani kukalembeka mu OpenAmer Portal',
      openamerAuthSignIn: 'Lowani kukalembeka',
      openamerAuthDoneTitle: 'OpenAmer Portal yagwira',
      openamerAuthDoneMessage: 'Mabackend a kupambana kwenu tsopano akayenda.',
      openamerAuthFailed: 'Kukalembeka mu OpenAmer Portal kunalepha',
      noApiKeyRequired: 'Palibe kiyi ya API yofunikira.',
      postSetupInstalledHint: 'Kwathana. Chitanani kukhonzeka nthawi yaime ngati pangali zonse zopanda.',
      postSetupRun: 'Yambirani kukhonzeka',
      postSetupRerun: 'Chitanani kukhonzeka',
      postSetupInstalled: 'Kwathana',
      postSetupRunning: 'Kuyambira…',
      postSetupStarting: 'Kuyamba…',
      postSetupCompleteTitle: 'Kukhonzeka kwathana',
      postSetupErrorTitle: 'Kukhonzeka kwatha ndi zopanda',
      webCapabilityUnset: 'Atchisidwa',
      webUseForSearch: 'Gwira ntchito ya kupeza',
      webUseForExtract: 'Gwira ntchito ya kuchotsa',
      webUsedForSearch: 'Backend ya kupeza',
      webUsedForExtract: 'Backend ya kuchotsa',
      loadingModels: 'Katenga catalog ya modeli...',
      modelSectionTitle: 'Modeli',
      modelInUse: 'Yagwiriwa ntchito',
      modelDefault: 'Mwanchera',
      modelInactiveHint: 'Sankhula backend iyi nthawi yoyamba kuti ungosinthire modeli yake.',
      modelSelectedTitle: 'Modeli yasankhidwa',
      terminalBackend: {
        sectionTitle: 'Backend ya kuchita',
        loading: 'Kuwunika backends za kuchita...',
        failedLoad: 'Sikuleza kupeza backends za terminali',
        ready: 'Yokonzeka',
        needsSetup: 'Amasuliwa kusetupa',
        unavailable: 'Simapezeka',
        inUse: 'Yagwiriwa ntchito',
        selectedTitle: 'Backend yasankhidwa',
        needsSetupHint:
          'Mungatheka kusankhula backend iyi tsopano — malcommand atsopano atzakuleka mpaka setup itakwaniritsidwa.',
        selectedMessage: backend =>
          `Malamulo a pa zenera la malamulo tsopano amayenda kudzera mwa ${backend}. Zimagwira ntchito m'magawo atsopano.`,
        failedSelect: backend => `Zalephera kusankha ${backend}`
      },
      savedMessage: key => `${key} yasinthidwa.`,
      removedMessage: key => `${key} yachotsedwa.`,
      failedSave: key => `Twasobola okusava ${key}`,
      failedRemove: key => `Twasobola okuggyako ${key}`,
      failedReveal: key => `Twasobola okulaga ${key}`,
      removeConfirm: key => `Ggyako ${key} okuva mu .env?`,
      selectedMessage: provider => `${provider} yayamba kugwira ntchito.`,
      failedSelect: provider => `Twasobola okulonda ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} yasungidwa koma siyamba kugwira ntchito mpaka mutalowa mu Tsamba la OpenAmer.`,
      postSetupHint: step =>
        `Backend ino eyetaaga okusikibwa emirembe (${step}). Ekola ku mashini ino — kisobola okutwala eddaakiika ebimalu.`,
      postSetupCompleteMessage: step => `${step} yakhazikitsidwa.`,
      postSetupErrorMessage: step => `Lola log ya ${step}.`,
      postSetupFailed: step => `Twasobola okukola setup ya ${step}`,
      webSearchActive: backend => `Sakani: ${backend}`,
      webExtractActive: backend => `Tulutsani: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} tsopano imayang'anira ${capability} ya pa intaneti.`,
      failedSelectCapability: provider => `Kusintha ${provider} kwalephera`,
      modelCount: count => `${count} mtundu wa nzeru zopangira${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} imagwira ntchito m'magawo atsopano.`,
      failedSelectModel: model => `Kusankha ${model} kwalephera`
    },
    modeOptions: {
      light: {
        label: 'Mvula',
        description: 'Mawone osewera a desktop'
      },
      dark: {
        label: 'Mdark',
        description: 'Workspace yopanda glare'
      },
      system: {
        label: 'Sistimu',
        description: 'Tsogoza mawone a OS'
      }
    },
    about: {
      versionUnavailable: 'Version siyopepezeka',
      updates: 'Kusintha',
      checkNow: 'Onganani tsopano',
      checking: 'Kuongana…',
      seeWhatsNew: 'Onani zopya zatsopano',
      updateNow: 'Sinthani tsopano',
      releaseNotes: 'Zolemba zokubweretsa',
      onLatest: 'Mukusintha kwaposachedwa.',
      installing: 'Kusintha kwaposanyika pano.',
      cantUpdate: 'Build iyi sinathe kuikoka imva mu app.',
      cantReach: 'Sitinalowe kufikira pa seva ya kusintha.',
      tapCheck: 'Dinda "Onganani tsopano" kuti muone zinthandzo.',
      justNowSuffix: '· chifuku cha pano',
      automaticUpdates: 'Kusintha kwa makina',
      automaticUpdatesDesc:
        "OpenAmer imafuna zinthandzo zokupeleka m'mchinthu ndi kukuzumiza nthawi yopanda kusintha kwaposanyika.",
      never: 'Palibe',
      justNow: 'chifuku cha pano',
      heading: 'OpenAmer pa Kompyuta',
      version: value => `Mtundu ${value}`,
      updateReady: count => `Update empya egizize (${count} kyakyusa${count === 1 ? '' : 's'} bikwata ku kino).`,
      lastChecked: age => `Okunoonya okusembereza ${age}`,
      branchCommit: (branch, commit) => `Nthambi ${branch} · Kusintha kosungidwa ${commit}`,
      minAgo: count => `Mphindi ${count} zapitazo`,
      hoursAgo: count => `Maola ${count} apitawo`,
      daysAgo: count => `Masiku ${count} apitawo`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Ma endpoint makonda',
      delete: 'Chotsani endpoint',
      emptyTitle: 'Palibe ma endpoint makonda',
      emptyDesc: 'Onjezani endpoint yogwirizana ndi OpenAI pansipa.',
      providerId: 'ID ya wothandizira',
      endpointUrl: 'URL ya endpoint',
      defaultModel: 'Modelo wokhazikika',
      apiKey: 'Kiyi ya API',
      useForNewChats: 'Gwiritsani ntchito pa macheza atsopano',
      discover: 'Ona ntchito',
      newEndpoint: 'Endpoint yatsopano'
    },
    computerUse: {
      checking: 'Kuona momwe wa Computer Use…',
      installHint: 'Kukhwasanya backend ya cua-driver pansipa kuti mugwiritshe makina awa.',
      screenRecording: 'Kujambula Screen',
      driverHealth: 'Momwe wa driver',
      ready: 'Computer Use yatayika. Omulani ndi agent kuti ajambule app ndi kuyendayenda.'
    },
    uninstall: {
      dangerZone: 'Zone ya chiwango',
      confirm: 'Ona kutsopana',
      action: 'Kutsopana OpenAmer',
      guiTitle: 'Kutsopana Chat GUI yokha',
      guiDesc: 'Chotsa app ya desktop iyi. Agent ya OpenAmer, config yanu, ndi malankhulidwa onse omalimbirira.',
      guiConsequence: 'Chat GUI ya desktop (app iyi ndi data yake)',
      liteTitle: 'Kutsopana GUI + agent, ndi kusunga data yangu',
      liteDesc:
        'Chotsa app ndi agent ya OpenAmer, koma sungani config, malankhulidwa, ndi zinsolo kuti muchotsere ndi kukhwasanya.',
      liteConsequence: 'Chat GUI ndi agent ya OpenAmer (config, malankhulidwa, ndi zinsolo zimakhala)',
      fullTitle: 'Kutsopana zonse',
      fullDesc:
        'Chotsa app, agent, ndi data yonse ya wogawira - config, malankhulidwa, ntchito zotsopano, zinsolo, ndi logs.',
      fullConsequence: 'ZONSE - Chat GUI, agent ya OpenAmer, ndi config yanu yonse, malankhulidwa, zinsolo, ndi logs'
    },
    billingUi: {
      threshold: 'Mlinganiro',
      thresholdAria: 'Mlinganiro wa kudzaza tokwa',
      reloadTo: 'Kudzaza mpaka',
      reloadToAria: 'Ndalama yopangwa kudzaza tokwa',
      turnOffQuestion: 'Muzimbe kudzaza tokwa?',
      turnOff: 'Muzimbe',
      disable: 'Letsani',
      openVerification: 'Tsegulani tsamba latsimikiziro',
      dismiss: 'Tsekani',
      waiting: 'Tikudikira ulalo watsimikiziro…',
      verifyToContinue: 'Tsimikizirani kuti mupitirize',
      openPortal: 'Tsegulani portal',
      currentPlan: 'Pulani wamakono',
      scheduled: 'Zokonzedwa',
      downgrade: 'Chepetsani',
      backToBilling: 'Bwererani ku malipiro',
      plans: 'Mapulani',
      noPlans: 'Palibe mapulani oti musinthe nawo pakadali pano.',
      tryAgain: 'Yesaninso'
    },
    memoryProvider: {
      loadFailed: error => `Zokonda za wothandizira wa kukumbukira zalephera kutsitsa: ${error}`,
      retry: 'Yesaninso',
      loading: 'Tikutsitsa zokonda za wothandizira wa kukumbukira...',
      settingsTitle: label => `Zokonda za ${label}`,
      pillSet: label => `${label} yakhazikitsidwa`,
      pillUnset: label => `${label} sizinakhazikitsidwe`,
      fullConfig: 'Kasinthidwe kathunthu…'
    }
  },
  skills: {
    skillArchivedTitle: 'Luzi yatenganywa',
    skillArchivedMessage: 'Izi zitha kubwerwerwa ndabweru `openamer curator restore`.',
    hub: {
      searchPlaceholder: 'Tafuta hub ya luzi',
      search: 'Tafuta',
      searching: 'Kutafuta...',
      connectingHubs: 'Kulungana kwa hub ya luzi...',
      connectedHubs: 'Hubs zolunganidwa:',
      featured: 'Luzi zapamwamba',
      landingHint:
        'Tafuta hub kuti uone luzi zingapangidwa kuchokera kuzindiki yoyambirira, GitHub ndi mir sources ya anthu.',
      noResults: 'Palibe luzi zofanana mu hub.',
      installed: 'Zapangidwa',
      install: 'Pangiza',
      installing: 'Kupangiza...',
      uninstall: 'Chotsa',
      uninstalling: 'Kuchotsa...',
      updateAll: 'Tsamirira luzi zapangidwa',
      updating: 'Kutsamirira...',
      preview: 'Ona',
      scan: 'Skana',
      scanning: 'Kuskana...',
      close: 'Onseka',
      files: 'Fayili',
      noReadme: 'Lili lili cha lino alibe choyerekeza cha `SKILL.md`.',
      trust: {
        builtin: 'Yomangiririra',
        trusted: 'Yovikwayirira',
        community: 'Ya dongwerani'
      },
      verdictSafe: 'Yotetezeka',
      verdictCaution: 'Yachenekeza',
      verdictDangerous: 'Yopatsa',
      policyAllow: 'Kuyika kuli kulolekedwa',
      policyAsk: 'Onanani musanaye kuyika',
      policyBlock: 'Kuyika kwatsimeka nzeru',
      noFindings: 'Palibe zotsopana zotetezeka.',
      updateStarted: 'Kusintha masikili omalirana...',
      actionFailed: 'Ntchito ya masikili kulewalikira',
      actionLog: 'Logi ya ntchito',
      loadFailed: 'Hub ya masikili kulewalikira kuti itangulire',
      previewFailed: 'Choyerekeza cha masikili kulewalikira',
      scanFailed: 'K scans ya chotetezeka kulewalikira',
      searchFailed: 'K searches ya hub kulewalikira',
      resultCount: (count, ms) => `Zotsatira ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nthawi yatha: ${sources}`,
      findings: count => `Zomwe zapezeka ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `Kukhazikitsa ${name}...`,
      uninstallStarted: name => `Kuchotsa ${name}...`
    },
    tabSkills: 'Malangwana',
    tabToolsets: 'Zida',
    tabHub: 'Fufunsa Hub',
    all: 'Zonse',
    searchSkills: 'Fufunsa malangwana...',
    searchToolsets: 'Fufunsa zida...',
    refresh: 'Sasanya malangwana',
    refreshing: 'Kusasanya malangwana',
    loading: 'Kupeza zinthu zothandizwa...',
    noSkillsTitle: 'Palibe malangwana opezedwa',
    noSkillsDesc: 'Yesaya kufufusa kwambiri kapena mtundu wina.',
    noToolsetsTitle: 'Palibe zokera zida opezedwa',
    noToolsetsDesc: 'Yesaya kufufusa ndi fungulowo lalikulu.',
    noDescription: 'Palibe waonekero.',
    configured: 'Yakhonza',
    needsKeys: 'Amafuna makiyi',
    visionModelHint:
      'Kuona kumagwiritsa ntchito ndi khope ya modeli yanu yochatsa — modeli yomwe imayamba kuti iganize zithani imasankhidwa kuchokera, si ya m-provider iliyonse hapa.',
    visionModelLink: 'Sankhulikira modeli ya kuona mu Zokukhulikira → Modeli',
    skillsLoadFailed: 'Malangwana analepha kupeza',
    toolsetsRefreshFailed: 'Sets za zida zotsa zasinthidwa',
    skillEnabled: 'Chiluso chatayikitsidwa',
    skillDisabled: 'Chiluso chasakatizwa',
    toolsetEnabled: 'Seti ya zida yatayikitsidwa',
    toolsetDisabled: 'Seti ya zida yasakatizwa',
    sortMostUsed: 'Zomugwiritswa kwambiri',
    sortMostUsedDesc: '↓ Zomugwiritswa kwambiri',
    sortLeastUsedAsc: '↑ Zomugwiritswa zochita kwambiri',
    enableAll: 'Yatayikitsa zonse',
    disableAll: 'Yasakatiza zonse',
    disableUnused: 'Yasakatiza zosagwiritswa',
    bulkNoChange: 'Palibe zofunika kusintha.',
    provenance: {
      agent: 'Zophunzidwa',
      bundled: 'Zomangirizwa',
      hub: 'Khubu'
    },
    changesApplyNewSessions: 'Kusintha kumagwiritsidwa kuzokambirana zatsopano.',
    skillUpdated: 'Chiluso chasinthidwa',
    edit: 'Sintha',
    archive: 'Sunga',
    sortAlpha: 'A mpaka Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Magulu a zida ${enabled}/${total} ayatsidwa`,
    configureToolset: label => `Konzani ${label}`,
    toggleToolset: label => `Yatsani kapena zimitsani gulu la zida la ${label}`,
    appliesToNewSessions: name => `${name} igwira ntchito m'magawo atsopano.`,
    failedToUpdate: name => `Zalephera kusintha ${name}`,
    bulkUpdated: count =>
      `${count} ${count === 1 ? 'item' : 'items'} zasinthidwa kuti zigwire ntchito m'magawo atsopano.`,
    usageCount: count => `yagwiritsidwa ntchito ${count}×`,
    emptyNoneFound: noun => `Palibe ${noun} yapezeka`,
    emptyNothingMatches: query => `Palibe chofanana ndi “${query}”.`,
    emptyNoneAvailable: noun => `Palibe ${noun} pakadali pano.`,
    tabPlugins: 'Mapulagini',
    searchPlugins: 'Fufuzani mapulagini...',
    pluginsCount: n => `${n} mapulagini`,
    pluginsEmptyTitle: 'Palibe mapulagini omwe apezeka',
    pluginsEmptyDesc:
      'Khazikitsani chimodzi kuchokera ku Git repository pamwambapa — mapulagini a agent samagwira ntchito mpaka atayambitsidwa.',
    pluginsNoMatch: 'Palibe pulagini yomwe ygwirizana ndi kufufuzaku',
    pluginsLoadFailed: 'Kulephera kulodha mapulagini',
    pluginsInstall: 'Ikani',
    pluginsInstallOk: name => `Pulagini "${name}" yakhazikitsidwa`,
    pluginsInstallFailed: 'Kukhazikitsa kulephera',
    pluginsInstallPlaceholder: 'owner/repo kapena https://github.com/owner/repo',
    pluginsRescan: 'Fufuzani kachiwiri',
    pluginsRescanFailed: 'Kufufuza kachiwiri kulephera',
    pluginsStatusDisabled: 'yozimitsidwa',
    pluginsStatusEnabled: 'yoyambitsidwa',
    pluginsSearchFailed: 'Kufufuza ku GitHub kulephera',
    pluginsDiscoverAction: query => `Fufuzani "${query}" ku GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} ma repository otchedwa openamer-plugin a "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Palibe chilichonse ku GitHub cha "${query}" — kufufuzaku kumapeza repositories zomwe zili ndi topic ya openamer-plugin, ndipo kufufuza kwa GitHub kosalembetsa kuli ndi malire. Khazikitsani owner/repo yeniyeni pamwambapa m'malo mwake.`,
    pluginsStatusInactive: 'yosagwira ntchito',
    pluginsToggleFailed: 'Kulephera kusintha mkhalidwe wa pulagini'
  },
  starmap: {
    title: 'Grafu ya Kumbukumbu',
    close: 'Funga grafu ya kumbukumbu',
    refresh: 'Yatsa upya',
    memory: 'Kumbukumbu',
    filterAll: 'Zonse',
    filterUsed: 'Zagwiritsidwa',
    filterLearned: 'Zaphunzitsidwa',
    viewGraph: 'Grafu',
    loadFailed: 'Sitinathe kutsegula graph ya kukumbukira',
    loading: 'Kupakia…',
    emptyTitle: 'Palibe zophunzitsidwa',
    emptyDesc: 'Momodzi OpenAmer akakamba ntchito ndi kujenga luso ndi kumbukumbu, zidzawoneka apa.',
    share: 'Gawanya mapu',
    shareHint:
      'Kopita khodi kuti ugawanye mapu awa, koma ulambe khodi kuti uipake. Izi ziphumirapo ndabango wa mapu, osati kumbukumbu wanu kapena mawu a luso lanu.',
    shareTitle: 'Ingiza / ongoza mapu',
    sharePlaceholder: 'Bambika khodi ya mapu…',
    copy: 'Kopita khodi ya mapu',
    copied: 'Kopita!',
    importMap: 'Ingiza mapu',
    importBtn: 'Pakia',
    importEmpty: 'Bambiza khodi ya mapu kuti it-loaded.',
    importedBadge: 'mapu yol-imported',
    resetToMine: 'Bwerani ku mapu yangu',
    subtitle: (nodes, clusters) => `Maluso ${nodes} m'magulu ${clusters}`,
    importSuccess: nodes => `Mapu okhala ndi ${nodes} ${nodes === 1 ? 'node' : 'nodes'} atsegulidwa.`
  },
  agents: {
    close: 'Tseza ma-agents',
    title: 'Mbambe mtondo',
    subtitle: 'Ntchito ya ma-subagents yoyo pa turn yapatsa.',
    emptyTitle: 'Palibe ma-subagents aoyo',
    emptyDesc: 'Pamene turn imaperekeza ntchito, ma-subagents awa-onseza momve pa tsopano.',
    running: 'Iku-chenda',
    failed: 'Yataseka',
    done: 'Yachita',
    streaming: 'Ikatenga',
    files: 'Mafayilo',
    ageNow: 'tsopano',
    moreFiles: count => `Mafayilo ena +${count}`,
    delegation: index => `Kugawira ntchito ${index}`,
    workers: count => `Ogwira ntchito ${count}`,
    workersActive: count => `${count} zikugwira ntchito`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} zikugwira ntchito`,
    failedCount: count => `${count} zalephera`,
    toolsCount: count => `Zida ${count}`,
    filesCount: count => `Mafayilo ${count}`,
    updatedAgo: age => `Zasinthidwa ${age}`,
    ageSeconds: seconds => `Masekondi ${seconds} apitawo`,
    ageMinutes: minutes => `Mphindi ${minutes} zapitazo`,
    ageHours: hours => `Maola ${hours} apitawo`,
    ageDays: days => `Masiku ${days} apitawo`,
    durationSeconds: seconds => `Masekondi ${seconds}`,
    durationMinutes: (minutes, seconds) => `Mphindi ${minutes} masekondi ${seconds}`,
    tokens: value => `${value} zizindikiro`
  },
  commandCenter: {
    close: 'Tseza kumbuklela ya malongelezo',
    paletteTitle: 'Barani ya malongelezo',
    back: 'Bwerani',
    searchPlaceholder: 'Tseka ma-session, ma-view ndi ntchito',
    goTo: 'Pitani',
    goToSession: 'Pitani kwa sesheni',
    branches: 'Masekazi',
    commands: 'Malangwa',
    commandCenter: 'Pakiti Lamalangwa',
    appearance: 'Mawonezero',
    settings: 'Zopulumwa',
    changeTheme: 'Sinthasithati mawonezero',
    changeColorMode: 'Sinthasithati njira ya mtindo…',
    pets: {
      title: 'Zwinyama',
      placeholder: 'Tseruza zwinyama…',
      loading: 'Ku-load galeri ya petdex…',
      error: 'Sitingafike galeri ya petdex.',
      staleBackend: 'Yambitsa OpenAmer kuti ugwire ntchito ya zwinyama — backend ndi ya kale pa ntchitidwe izi.',
      empty: 'Palibe zwinyama zofanana.',
      turnOff: 'Thiriza',
      turnOn: 'Yatsa',
      installed: 'Zakhazikitsidwa',
      generatedTag: 'Zapambwa',
      adoptFailed: 'Sitingathe kupewa mnyamaye wolo.',
      toggleFailed: 'Sitingathe kusintha mtundo wa mnyamaye wolo.',
      noneAvailable: 'Palibe zwinyama zopezekwa — sankhula chimene chotsatira kuti chakhazikitsidwe.'
    },
    generatePet: {
      title: 'Pangani pets',
      placeholder: 'Onafotani pets kuti ipangike…',
      promptHint: 'Lembani tsambizo, ndiye dinse Enter kuti apange mawonekano awili.',
      readyHint: 'Dinse Enter kuti apange mawonekano awili okhala tsambizo yanu.',
      generate: 'Pangani',
      generating: 'Akupanga…',
      retry: 'Yesabata',
      hatch: 'Kuwombera',
      spawning: 'Akubwerera…',
      hatching: 'Akubombera pets yanu…',
      hatchingSub: 'Akuyankhira…',
      hatched: 'Kwombera!',
      hatchComposing: 'Akuzipatukirira…',
      hatchSaving: 'Pafupi…',
      namePlaceholder: 'Pemberani pets yanu',
      staleBackend: 'Bweretsani OpenAmer kuti apange pets.',
      backgroundHint: 'Muthu angalidwe — OpenAmer azakulimbikitsa pomwe ntchito itafike.',
      slowProviderHint: "Izi zingatake minsesang'ino",
      remix: 'Chikwaso',
      remixConfirmTitle: 'Chikwaso cha mawonekano awino?',
      remixConfirmBody:
        'Izi zimapanga seti yatsopano ya ndokotale pogwiritsa iyi nthawi yoyambirira. Zit-take nthawi yambiri.',
      genericError: 'Kusintha kwatalonse—yesayinso kapena chosekero.',
      referenceImageTooLarge: 'Chithuzi chokumbali kwauchuma. Gwitsani imodzi yotsogoka pa 16 MB.',
      referenceImageInvalid: 'Sitinalowe kuthena chithuzi chofumbwa. Yesayinso PNG, JPG, WebP, kapena GIF.',
      adopt: 'Adoptera',
      startOver: 'Yambitsa anew',
      hatchRow: (_state, done, total) => `Kujambula furemu ${done} mwa ${total}…`
    },
    installTheme: {
      title: 'Kukhwasikira theme…',
      pageTitle: 'Kukhwasikira theme',
      placeholder: 'Yembakuza mu Marketplace ya VS Code...',
      loading: 'Kuseka mu Marketplace...',
      error: 'Sitinalowe kufika mu Marketplace.',
      empty: 'Palibe theme yoyenerana.',
      install: 'Kukhwasikira',
      installing: 'Kuikhirikira...',
      installed: 'Kukhwasikiridwa',
      installs: count => `${count} zoyika`
    },
    settingsFields: 'Mawu a tsintho',
    mcpServers: 'Ma server a MCP',
    archivedChats: 'Chats zozimbwa',
    sections: {
      maintenance: 'Kusamala',
      sessions: 'Ma sesheni',
      system: 'Dongosolo',
      usage: 'Kagwiritsa ntchito'
    },
    sectionDescriptions: {
      maintenance: 'Kuwunika, kusunga zok backup, kasintha ndi kukumbuka',
      sessions: 'Kutengera ndi kusamagana ndi zokonza',
      system: 'Ma status, malogowazi ndi ntchito za dongosolo',
      usage: 'Token, mtengo ndi ntchito ya lusozi pagwerengera'
    },
    nav: {
      newChat: {
        title: 'Zokonza latsopano',
        detail: 'Yambitsa zokonza latsopano'
      },
      settings: {
        title: 'Zokonza',
        detail: 'Konfigurera OpenAmer desktop'
      },
      skills: {
        title: 'Zilunzo',
        detail: 'Lusozi, zida ndi ma server a MCP'
      },
      messaging: {
        title: 'Kuyankhula',
        detail: 'Panga Telegram, Slack, Discord ndi zina'
      },
      artifacts: {
        title: 'Zopangulwa',
        detail: 'Onani zopangulwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paneli ya zokonza',
        detail: 'Tengera, khoma ndi kusamagana ndi zokonza'
      },
      system: {
        title: 'Paneli ya dongosolo',
        detail: 'Ma status a gateway, malogowazi, kuyambitsa/kusintha'
      },
      usage: {
        title: 'Paneli ya ntchito',
        detail: 'Ntchito za token, ndalama ndi woyu'
      }
    },
    providerNavigate: 'Yenda',
    providerSessions: 'Mapangano',
    refresh: 'Yatsa',
    refreshing: 'Yatsa...',
    noResults: 'Palibe zotserekeza.',
    pinSession: 'Bambika mapangano',
    unpinSession: 'Khambika mapangano',
    exportSession: 'Tumiza mapangano',
    deleteSession: 'Chotsa mapangano',
    noSessions: 'Palibe mapangano.',
    gatewayRunning: 'Mlango wa mauthumuzi ukuyenda',
    gatewayStopped: 'Mlango wa mauthumuzi waima',
    restartGateway: 'Yambirizani mlango',
    gatewayRestartFailed: 'Kuyambiriza mlango kulepheleka.',
    updateOpenAmer: 'Onjezani OpenAmer',
    actionRunning: 'akuyenda',
    actionDone: 'zachita',
    actionFailed: 'walepheleka',
    actionStartedWaiting: 'Nthawi yambayidwa, kulandira momve...',
    loadingStatus: 'Kulamba momve...',
    recentLogs: 'Mapepu a posonyedwa',
    noLogs: 'Palibe mapepu omwe adalembwa.',
    statSessions: 'Masokiti',
    statApiCalls: 'Mapemanga a API',
    statTokens: 'Ma token oyamba / otsa',
    statCost: 'Mtengo wotsetsa',
    loadingUsage: 'Kulamba kagwiritsedwe...',
    retry: 'Yesayina',
    dailyTokens: 'Ma token a tsiku',
    input: 'Kuyamba',
    output: 'Kutha',
    noDailyActivity: 'Palibe ntchito ya tsiku.',
    topModels: 'Mafomo omwambwa',
    noModelUsage: 'Palibe kagwiritsedwe ka mfomo.',
    topSkills: 'Matala omwambwa',
    noSkillActivity: 'Palibe ntchito ya talo.',
    logFile: 'Fayili ya logi',
    logLevel: 'Mlinganiro',
    logSearchPlaceholder: 'Chuja mizere ya logi...',
    maintenance: {
      runOps: 'Kuwunika',
      doctor: 'Panga ukagwirani',
      doctorDesc: 'Ona mphamvu ya kuchigwa, kusintha ndi opewula',
      securityAudit: 'Kuwunika chikwangwa',
      securityAuditDesc: 'Skanini kusintha ndi malinala onyengera zop danger',
      backup: 'Panga backupi',
      backupDesc: 'Bofyani kusintha, kumbukumbu, malinala ndi mapangali',
      debugShare: 'Kugawana pakubweru',
      debugShareDesc: 'Kwezera taarifa yobambwa + logi, pezera mizere ya kugawana (idafana kwa awa 6)',
      debugShareRunning: 'Kukwezera taarifa ya pakubweru...',
      debugShareLinks: 'Mizere ya kugawana',
      debugShareFailed: 'Kugawana pakubweru kwalepo',
      copyLink: 'Kopera mzere',
      linkCopied: 'Mzere wakoperawa',
      curator: 'Msimamizi wa malinala',
      curatorDesc: 'Kuwunika kwa msuso zomwe zopangwa ndi wa agent zolemedwa zimachitika',
      curatorPaused: 'Imasitika',
      curatorActive: 'Ya ntchito',
      curatorDisabled: 'Yatayathiwa',
      curatorNeverRan: 'Palibe kuimbwa',
      pause: 'Imbomisi',
      resume: 'Pitirizani',
      runNow: 'Thonani pano',
      memoryData: 'Zokumbukira',
      memoryDataDesc: 'Madindo a kukumbukira omangochangera ombwiridwa mu gawo lililonse',
      builtinMemory: 'zangochangera',
      memoryFile: 'Kukumbukira kwa wothu (MEMORY.md)',
      userFile: 'Profile ya wogwira (USER.md)',
      empty: 'pempty',
      resetMemory: 'Bwererani kukumbukira',
      resetUser: 'Bwererani profile',
      resetAll: 'Bwererani zonse',
      resetFailed: 'Kukanambwa kukumbukira',
      running: 'Kuimbwa...',
      viewLog: 'Logi ya ntchito',
      curatorLastRun: when => `Kuyendetsa komaliza ${when}`,
      memoryProvider: name => `Wopereka amene akugwira ntchito: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Chotsani ${target}? Izi sizingabwezedwe.`,
      resetDone: files => `${files} yachotsedwa.`,
      actionStarted: name => `${name} yayamba — kuyang'anira zolemba...`,
      actionFailed: name => `${name} yalephera kuyamba`
    },
    startInBranch: branch => `Zokambirana zatsopano mu ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Magawo omwe akugwira ntchito ${count}`,
    days: count => `${count} masiku`,
    actualCost: cost => `zenizeni ${cost}`,
    noUsage: period => `Palibe kugwiritsa ntchito m'masiku ${period} apitawa.`,
    actions: count => `${count} zochita`
  },
  messaging: {
    search: 'Tsererani njira za uthumwa...',
    loading: 'Kutengera njira za uthumwa...',
    loadFailed: 'Zopanda kutengera njira za uthumwa',
    states: {
      connected: 'Walumikana',
      connecting: 'Kuomba',
      disabled: 'Yatayikitsa',
      fatal: 'Ndemanga',
      gateway_stopped: 'Uphungwa wa uthenga wauyime',
      not_configured: 'Zofuna kusintha',
      pending_restart: 'Kusinthidwa pakoma',
      retrying: 'Yabweza',
      startup_failed: 'Kuchotsedwa kwa nthawi yoyambirira'
    },
    unknown: 'Siku know',
    hintPendingRestart:
      'Yambitsaninso chipata kuchokera pa bala la momwe zinthu zilili kuti kusinthaku kugwire ntchito.',
    hintGatewayStopped: "Yambitsa uw gateway wa uthenga kuchokera pa bar ya momang'ambo kuti uchoteke.",
    credentialsSet: 'Zakhazikitsa zakhazikitsidwa',
    needsSetup: 'Zofuna kusintha',
    gatewayStopped: 'Uphungwa wa uthenga wauyime',
    getCredentials: 'Pezani zakhazikitsa zanu',
    openSetupGuide: 'Funsha kalatili ya kusintha',
    required: 'Yofunikira',
    recommended: 'Yovimbwa',
    noTokenNeeded:
      'Izi nsangwane zosintha zopanda tokenu. Gwetsani kalatili ya kusintha pamwamba, ndiyeno yatayikitsani izi pansana.',
    enabled: 'Yatayikitsa',
    disabled: 'Yatsemwa',
    unsavedChanges: 'Zintha zotsala',
    saving: 'Kusungana...',
    saveChanges: 'Sungani zintha',
    saved: 'Zasungwa',
    replaceValue: 'Sinthani mtengo wapano',
    openDocs: 'Tsegula ndemu',
    restartToApply: 'Kusintha uku kumakhala mukuyambitsa kwa gateway.',
    restartToReconnect: 'Zadidwa zatsopano zikumakhala mukuyambitsa kwa gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Pangani bot ndi @BotFather, kenako bambani token yake.',
        placeholder: 'Bambani token ya Telegram bot'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs za ogwira wa Telegram oyovumiridwa',
        help: 'Yambiriwe. IDs za mankhwala zodzizedwa kwa commas, zonse za @userinfobot. Panda izi, aliyense akhoza kukulumana ndi bot yanu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Yambiriwe pokulanda kweni ntchito Telegram yoletsedwa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Pangani ntchito mu Discord Developer Portal, onjezani bot, kenako bambani token yake.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs za ogwira wa Discord oyovumiridwa',
        help: 'Yambiriwe. IDs za ogwira wa Discord zodzizedwa kwa commas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mayankhuliro',
        help: 'yoyamba, zonse, kapena.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Bwera ogwiriza Discord onse',
        help: 'Kwa ntchito yopanga nthawi. Chokuthi chonyamula, aliyense aonza kuthumira DM kwa bot popanda lisiti ya alowed.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya channel ya nyumba',
        help: 'Channel yotumira malawi oyamba ndi bot (zotuluka pa cron, mikuthao).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Dzina la channel ya nyumba',
        help: 'Dzina la channel ya nyumba lomwe la kuonikitsa mu zolemba ndi zotuluka za status'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Bwera ogwiriza iMessage onse',
        help: 'Ratsa lisiti ya BlueBubbles yolowera.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Bwera ogwiriza Mattermost onse'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel ya nyumba'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Bwera ogwiriza QQ onse'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel ya nyumba ya QQ',
        help: 'Channel kapena gulu yoyambirira yotumira malawi a cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Dzina la channel ya nyumba ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya Slack bot',
        help: 'Gwanda token ya bot kuchokera pa OAuth & Permissions mutha kuikitsa app ya Slack.',
        placeholder: 'Bika token ya Slack bot'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya Slack app',
        help: 'Gwatsa token ya app-level yoyambira pa Socket Mode.',
        placeholder: 'Gwatsa token ya app ya Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'Nambali y rejestriridwa ndi signal-cli bridge.',
        label: 'Nambala ya foni'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ogwerangedwa Signal',
        help: 'Zalopedwa. Maidentifika a Signal olekanidwa ndi comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Yambwe WhatsApp bridge',
        help: 'Zakhonzerwa ndi toggle panshila. Musiyeze ngakhale pokana muli wa.'
      },
      WHATSAPP_MODE: {
        label: 'Njinga ya bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ogwerangedwa WhatsApp',
        help: 'Zalopedwa. Namba za telefoni kapena ma ID a WhatsApp, olekanidwa ndi comma.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs za ogwira ntchito za Slack zovomwekedwa',
        help: 'Zovomwekedwa. IDs za ogwira ntchito za Slack zotandukanidwa ndi koma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs za ogwira ntchito zovomwekedwa',
        help: 'Zovomwekedwa. IDs za ogwira ntchito za Mattermost zotandukanidwa ndi koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya kupeza'
      },
      MATRIX_USER_ID: {
        label: 'ID ya bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs za ogwira ntchito za Matrix zovomwekedwa',
        help: 'Zovomwekedwa. IDs za ogwira ntchito zotandukanidwa ndi koma mu mtundu wa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya bridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya signal-cli REST bridge yoyendera.'
      }
    },
    advanced: count => `Zapamwamba (${count})`,
    clearField: key => `Chotsani ${key}`,
    enableAria: name => `Yatsani ${name}`,
    disableAria: name => `Zimitsani ${name}`,
    platformEnabled: name => `${name} yayatsidwa`,
    platformDisabled: name => `${name} yazimitsidwa`,
    setupSaved: name => `Zokonda za ${name} zasungidwa`,
    keyCleared: key => `${key} yachotsedwa`,
    setupUpdated: name => `Kasinthidwe ka ${name} kasinthidwa.`,
    failedUpdate: name => `Kulekugwa okuggya ${name}`,
    failedSave: name => `Kulekugwa okusiba ${name}`,
    failedClear: key => `Kulekugwa okusiba ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Tseru webhooks...',
    loading: 'Kupanganya webhooks...',
    loadFailed: 'Webhooks adalephelka kupeza.',
    hint: 'Kusintha kwa subscriptions kumangochikiza hot-reload mu nthawi yoyenda receiver. Subscriptions zopatswa zimagomba zobwera.',
    empty: 'Palibe subscriptions za webhook pakalipo.',
    disabledTitle: 'Receiver yopatswa',
    disabledBody:
      'Webhooks ndi platform yawo yoyenda. Yawale ndipo kuti kulandira ziga za HTTP zobwera; chat channels zimafunikira pokalipo subscription itumira kwa Telegram, Discord, Slack, kapena channel ina.',
    enable: 'Yambwe webhooks',
    enabling: 'Kuyambwa',
    enableRow: 'Yambwe',
    disableRow: 'Yimangire',
    delete: 'Chotsa',
    deleting: 'Kukutoma...',
    deleted: 'Webhook yachafutwa',
    deleteTitle: 'Chafuta webhook',
    deleteDescPrefix: 'Idzi zizachafutwa nthawi zonse',
    deleteDescSuffix: '. Izi sizikusinthidwa.',
    newSubscription: 'Kusintha kwa subscription',
    restarting: 'Gateway imayamba...',
    restartNeeded: 'Webhooks zazikwacha, koma kuyambawamo kwa gateway ndipo kuti receiver ipone.',
    restartGateway: 'Yambawamo gateway',
    restartingGateway: 'Kuyambawamo...',
    enabledRestarting: 'Webhooks zazikwacha; gateway iyambawamo...',
    all: '(zonse)',
    deliverOnly: 'Peleka chokha',
    createdTitle: 'Subscription yatengenezwa',
    createdSecretHint: 'Kope secret tsopano — imaoneka kamwe.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Secret (imaoneka kamwe)',
    done: 'Zachita',
    fieldName: 'Dzina',
    fieldNamePlaceholder: 'mwanya: github-push',
    fieldDescription: 'Zonse',
    fieldDescriptionPlaceholder: 'Zomwe webhook ikulandila (optional)',
    fieldEvents: 'Zochitika',
    fieldEventsPlaceholder: 'wotambaedwa ndi malungu, asiye pachipande chonse',
    fieldSkills: 'Mapangano',
    fieldSkillsPlaceholder: 'mayina a mapangano (optional)',
    fieldDeliver: 'Peleka kwa',
    fieldDeliverOnly: 'Peleka payload yawo',
    fieldPrompt: 'Malangizo',
    fieldPromptPlaceholder: 'Malangizo a osew nthawi webhook ikayandikira (optional)',
    nameRequired: 'Dzina limafunikira',
    create: 'Panga',
    creating: 'Kupanga...',
    created: 'Zapangidwa',
    copy: 'Nakopza',
    deliverOptions: {
      log: 'Chatalogi',
      email: 'Imelo',
      github_comment: 'Ndemanga ya GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Okusaba (${count})`,
    enabled: (name: string) => `Yatsegulidwa: "${name}"`,
    disabled: (name: string) => `Yatsekedwa: "${name}"`,
    deleteFailed: (name: string) => `Kulekugwa okusiba "${name}"`,
    toggleFailed: (name: string) => `Kulekugwa okuggya "${name}"`,
    restartFailed: (detail: string) => `Okutandika gateway kulekugwa${detail}`,
    createFailed: (detail: string) => `Kulekugwa okukola: ${detail}`
  },
  profiles: {
    renameMenu: 'Bungwe dzina…',
    editSoul: 'Gwiritsa SOUL.md…',
    copySetup: 'Kopani setup',
    copying: 'Kukopana...',
    modelLabel: 'Mawone',
    skillsLabel: 'Matalaw',
    notSet: 'Palibe',
    soulDesc: 'Prompt ya dongosolo ndi malangizo wa persona omwera mu profile iyi.',
    soulOptional: 'mosakana',
    soulPlaceholderCloned: 'akopandwa',
    soulPlaceholderEmpty: 'opanda',
    unsavedChanges: 'Kusintha kosungwa',
    loadingSoul: 'Kulenga SOUL.md...',
    emptySoul: 'SOUL.md opanda — yandani persona yanu...',
    saving: 'Kuchikwa...',
    saveSoul: 'Chikiza SOUL.md',
    deleteTitle: 'Kufafanula profile?',
    deleteDescPrefix: 'Izi zafafanula',
    deleteDescMid: 'ndipo kuchotsa',
    deleteDescSuffix: 'directory. Izi sizingathe kuthekwa.',
    deleting: 'Kub deletesa...',
    createDesc: 'Maprofali ndi ntchito zokhazimika za `OpenAmer`: mawonekera, maluso ndi `SOUL.md` oziwale.',
    nameLabel: 'Dzina',
    cloneFrom: 'Koperani kuchokera',
    cloneFromNone: 'Palibe (wopanda zina)',
    cloneFromDesc: 'Amabweru mawonekera, maluso ndi `SOUL.md` ochokera pa profaili yoy-selected.',
    cloneFromDefault: 'Koperani kuchokera kwa profaili yotcha',
    cloneFromDefaultDesc: 'Amabweru mawonekera, maluso ndi `SOUL.md` ochokera pa profaili yanu yotcha.',
    nameRequired: 'Dzina ndilombwa.',
    creating: 'Amapanga...',
    createAction: 'Panga profaili',
    renameTitle: 'Sinthiza dzina la profaili',
    renameDescPrefix: 'Kusintha dzina kumusintha directory ya profaili ndi maloko a wrapper ongaku pa',
    renameDescSuffix: '.',
    newNameLabel: 'Dzina latsopano',
    renaming: 'Kusintha dzina...',
    created: 'Profaili yopangwa',
    renamed: 'Dzina la profaili lasinthwa',
    deleted: 'Profaili yachotsedwa',
    setupCopied: 'Command ya setup y copieredwa',
    soulSaved: 'SOUL.md yasungwa',
    failedLoad: 'Kulegerwa kwaopanda',
    failedDelete: 'Kufafanira kwaopanda',
    failedCopy: 'Kukopera lamulo kwaopanda',
    failedLoadSoul: 'Kulegerwa kwaopanda',
    failedSaveSoul: 'Kusungwa kwaopanda',
    failedCreate: 'Kupanga profile kwaopanda',
    failedRename: 'Kubadilisa dzina la profile kwaopanda',
    close: 'Funda mbiri',
    nameHint: 'Herufi zoz lower-case, manambwe, ndi underscores. MALE mt chidziwi choyamba.',
    title: 'Mbiri',
    search: 'Tafuta mbiri...',
    loading: 'Kupangiza mbiri...',
    newProfile: 'Mbiri yatsopano',
    allProfiles: 'Mbiri zonse',
    showAllProfiles: 'Onyesha mbiri zonse',
    manageProfiles: 'Pamene mbiri…',
    color: 'Rangi…',
    autoColor: 'Zokwanza',
    noProfiles: 'Palibe mbiri.',
    selectPrompt: 'Sankula mbiri kuti uone tsambulo lake.',
    refresh: 'Sewerani mbiri',
    refreshing: 'Kusewerani mbiri',
    default: 'chachayo',
    env: 'mazingira',
    defaultBadge: 'Chachayo',
    rename: 'Sinthiza jina',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Genda ku ${name}`,
    actionsFor: name => `Ebikolwa bya ${name}`,
    colorFor: name => `Rangi ya ${name}`,
    setColor: color => `Siba rangi ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Okulaba okutandika / persona y'omulimu guno.
Leeka okuba kwagalala okuleka ${mode} nga bwe kiri.`,
    invalidName: hint => `Erinya terikoleka. ${hint}`
  },
  cron: {
    close: 'Funzira cron',
    title: 'Mirogo yoyokera',
    search: 'Kusearcha mirogo yoyokera...',
    loading: 'Kutsogela mirogo yoyokera...',
    states: {
      enabled: 'yothanditsa',
      scheduled: 'oyokera',
      running: 'yayenda',
      paused: 'yasiimwa',
      disabled: 'oyatsedwa',
      error: 'cholakwira',
      completed: 'kwamalizira'
    },
    deliveryLabels: {
      local: 'Desktop iyi',
      email: 'Imelo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Sondani',
      '1': 'Mponda',
      '2': 'Lolo',
      '3': 'Lachimo',
      '4': 'Alhumberu',
      '5': 'Irija',
      '6': 'Mukalenga',
      '7': 'Lidzi'
    },
    topOfHour: 'Pa kuyambira kwa nthawi yonse ya ola',
    newCron: 'Cron yatsopano',
    emptyDescNew:
      'Panga prompt kuti ipyise pa cron expression. OpenAmer idzayipyisa ndi kuwerekezera zotsogola m-chiphumizo mwach-selected.',
    emptyDescSearch: 'Yesani ndi kufuna funa lalikulu.',
    emptyTitleNew: 'Palibe ntchito zake za cron',
    emptyTitleSearch: 'Palibe zofanana',
    last: 'Otsala:',
    next: 'Ndiyoyera:',
    noRuns: 'Palibe ntchito zopita',
    manage: 'Onanani',
    showRuns: 'Onetsani ntchito zopita',
    hideRuns: 'Bisani ntchito zopita',
    runHistory: 'Mbiri ya ntchito zopita',
    actionsTitle: 'Zinthu za cron job',
    resume: 'Yambiritsa cron',
    pause: 'Imitsa cron',
    resumeTitle: 'Yambiritsa',
    pauseTitle: 'Imitsa',
    triggerNow: 'Kuwombera tsopano',
    edit: 'Edani cron',
    deleteTitle: 'Kuchotsa ntchito ya cron?',
    deleteDescPrefix: 'Kuchotsa',
    deleteDescSuffix: 'nthawi yonse. Idzasiyima ntchito nthawi yonse.',
    deleting: 'Kuchotsa...',
    resumed: 'Cron yambiritsidwa',
    paused: 'Cron imitsidwa',
    triggered: 'Cron yathandizwa',
    deleted: 'Cron yachotsedwa',
    created: 'Cron yapambwa',
    updated: 'Cron yasinthidwa',
    failedLoad: 'Kulepha kutopa ntchito za cron',
    failedUpdate: 'Kulepha kusintha ntchito ya cron',
    failedTrigger: 'Kulepha kuwombera ntchito ya cron',
    failedDelete: 'Kulepha kuchotsa ntchito ya cron',
    scheduleRequired: 'Nyanza yafunika.',
    scriptOnlyEditHint: 'Ntchito ya scripti yokha (palibe prompt ya AI). ID ya ntchito:',
    saveChanges: 'Sungula zosintha',
    createAction: 'Panga cron',
    tabs: {
      jobs: 'Mimi',
      blueprints: 'Mipangidzo'
    },
    blueprints: {
      tab: 'Mipangidzo',
      startFrom: 'Yambwe',
      custom: 'Chokomo',
      subtitle: 'Malangwa a automation a operekedwa',
      dialogDesc: 'Onani zambiri ndi kulonganza nthawi yake.',
      scheduleIt: 'Panga nthawi yake',
      scheduling: 'Kupanga nthawi...',
      scheduled: 'Mipangidzo yalongengerwa nthawi',
      loading: 'Kulamba mipangidzo...',
      failedLoad: 'Kulekera kwa mipangidzo',
      emptyTitle: 'Palibe mipangidzo',
      emptyDesc: 'Palibe mapangidzo a automation opezeka pa backend iyi.'
    },
    scheduleLabels: {
      daily: 'Tsiku tsiku',
      weekdays: 'Masiku a ntchitatu',
      weekly: 'Masiku',
      monthly: 'Mwezi',
      hourly: 'Tsiku la ora',
      'every-15-minutes': 'Mphindi 15 ziliku',
      custom: 'Chokera'
    },
    scheduleHints: {
      daily: 'Tsiku tsiku at 9:00 AM',
      weekdays: 'Mponda kupita Mulo at 9:00 AM',
      weekly: 'Mponda tsiku tsiku at 9:00 AM',
      monthly: 'Tsiku ya chiyambi ya mwezi uli at 9:00 AM',
      hourly: 'Mphindi ya onsetsi ya ora iliyonse',
      'every-15-minutes': 'Mphindi 15 ziliku',
      custom: 'Maonekero a Cron kapena mawu a omaliza'
    },
    failedSave: 'Kulekaleka ku savesa ntchito wa cron',
    editTitle: 'Edani ntchito wa cron',
    createTitle: 'Ntchito yatsopano ya cron',
    editDesc: 'Sinjirani zonakuza, malangizo, kapo kapo. Kusintha kukhala pa ntchito yotsatira.',
    createDesc:
      'Zamana kuti malangizo ayambe ntchito. Gwirtsa syntax ya cron kapo mphrase mwakuti “tsogolo nthawi 15”.',
    nameLabel: 'Dzina',
    namePlaceholder: 'Uthenga wa as dawn',
    promptLabel: 'Malangizo',
    promptPlaceholder: 'Fufananya mitambo ya Slack yosiyidwa ndi ndipemberere email ndi yopachulu 5...',
    deliverLabel: 'Peleka kwa',
    deliverNeedsHomeChannel: 'Choyamba seti home channel',
    modelDefault: 'Default (model yapadzika)',
    customScheduleLabel: 'Zonakuza zapadera',
    customPlaceholder: '0 9 * * * kapo madziku as 9',
    customHint: 'Expression ya cron, kapo mzinzi mwakuti “tsogolo nthawi” kapo “madziku as 9”.',
    optional: 'Muli wa ntchito',
    promptRequired: 'Malangizo ndi ofunika.',
    promptScheduleRequired: 'Malangizo ndi zonakuza ndi zofunika.',
    modelLabel: 'Modeli',
    frequencyLabel: 'Maw_frequency',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `olunaku ${value}`,
    everyDayAt: time => `Buli lunaku ku ${time}`,
    weekdaysAt: time => `Olunaku lw'omulimu ku ${time}`,
    everyDayOfWeekAt: (day, time) => `Buli ${day} ku ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Buli mwezi ku lunaku ${dayOfMonth} ku ${time}`,
    everyHourAt: minute => `Buli saawa ku :${minute}`,
    actionsFor: title => `Ebikolwa bya ${title}`,
    runOk: 'Chabwino',
    runFailed: 'Zalephera'
  },
  artifacts: {
    search: 'Tafuna zopangwa...',
    refresh: 'Onjezera zopangwa',
    colLocationDefault: 'Malo',
    colSession: 'Seshani',
    kindImage: 'Chifukwa',
    kindFile: 'Fayili',
    kindLink: 'Ulalo',
    chat: 'Majwi',
    copyUrl: 'Nakopera URL',
    copyPath: 'Nakopera njira',
    refreshing: 'Kufulutira zinthu',
    indexing: 'Kuindexa zinthu za posonali yaposonyeza',
    tabAll: 'Zonse',
    tabImages: 'Zimagini',
    tabFiles: 'Mafayilo',
    tabLinks: 'Maulere',
    noArtifactsTitle: 'Nopeza zinthu',
    noArtifactsDesc: 'Zimagini zopangwa ndi zotsatiraza za mafayilo zidzawoneka apa mosesheni zikapanga.',
    failedLoad: 'Zinthu zinalephela kuchikwera',
    openFailed: 'Kufunguka kulefukika',
    itemsImage: 'zimagini',
    itemsLink: 'maulere',
    itemsFile: 'mafailo',
    itemsGeneric: 'zinthu',
    zero: '0',
    colTitleLink: 'Mutu wa ulere',
    colTitleFile: 'Dzina',
    colTitleDefault: 'Mutu / dzina',
    colLocationLink: 'URL',
    colLocationFile: 'Njira',
    rangeOf: (start, end, total) => `${start}-${end} mwa ${total}`,
    goToPage: (itemLabel, page) => `Genda ku peyiji ya ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Seshani yatsopano',
      skills: 'Mphamvu',
      messaging: 'Ulimikidzi',
      artifacts: 'Zopangakukhala'
    },
    searchAria: 'Seseshani zonse',
    searchPlaceholder: 'Onjeseni seshani…',
    clearSearch: 'Onyeretse kutsogola',
    results: 'Zotsatila',
    pinned: 'Zokhazamika',
    sessions: 'Maseshani',
    cronJobs: 'Masega a cron',
    groupAriaGrouped: 'Onyonye maseshani motchere',
    projects: {
      ideaPlaceholder: 'Uchokera pa projekiti? (zakhazikwa mu IDEA.md)',
      ideaGenerate: 'Panga idea',
      ideaGenerating: 'Kupanga…',
      ideaShuffle: 'Phoshaniza machitemplate',
      noFolders: 'Palibe mafoda awonayikwa.',
      addFolder: 'Ongeza foda',
      primaryBadge: 'yoyambila',
      removeFolder: 'Chotsa',
      create: 'Panga',
      menu: 'Zochita za projekiti',
      menuRename: 'Chimaliza ndi',
      menuAppearance: 'Maonekero',
      noColor: 'Palibe mtundu',
      menuAddFolder: 'Ongeza foda',
      menuSetActive: 'Yika akale',
      menuDelete: 'Fukuta',
      reveal: 'Onyesha mu foda',
      copyPath: 'Kopera njira',
      removeFromSidebar: 'Bisani pa sidebar',
      createFailed: 'Sinathe kupanga projekiti',
      sectionLabel: 'Ntchito',
      newButton: 'Ntchito yatsopano',
      createTitle: 'Ntchito yatsopano',
      createDesc: 'Pembedzani malo ogwirira ntchito ndiwononge mafolder oseke kaposonkhala.',
      renameTitle: 'Sinzina ntchito',
      addFolderTitle: 'Ongezeni folder',
      namePlaceholder: 'Mwa tsogolo: Skunkworks',
      foldersLabel: 'Mafolder',
      ideaLabel: 'Wisanisi',
      staleBackend:
        'Sinjiriza seva ya pakati ya OpenAmer kuti uipange ntchito — seva yanu ya pakati ndi ya tsika ndi app yanu ya desktop (Mawedwe → Kusintha → Seva ya pakati).',
      deleteConfirm:
        'Ichi chotsa ntchito yopulumikizidwa mu OpenAmer. Mafayilo, repositori za git, ndi ntchito zotsopano zimasiyidwa mokhalanidwa.',
      startWork: 'Ntchito yatsopano',
      newWorktreeTitle: 'Ntchito yatsopano',
      newWorktreeDesc: 'Tawandira njira ya ntchito yatsopano iyi.',
      branchPlaceholder: 'mw. my-feature',
      baseBranchPlaceholder: 'Tseruza njira…',
      baseBranchNone: 'Palibe njira zopezeka',
      startWorkFailed: 'Sikatheza kupanga ntchito yatsopano',
      convertBranch: 'Sinjiriza njira…',
      convertBranchTitle: 'Sinjiriza njira',
      convertBranchDesc: 'Tsegula njira zomwe zatsimutwa, kapena panga ntchito yatsopano kwa njira yopanda ntchito.',
      convertBranchPlaceholder: 'Tseruza njira…',
      convertBranchInstead: 'Sinjiriza njira yomwe ilipo',
      branchOpenExisting: 'Tsegula',
      branchSwitchHome: 'Swerera nyumbani',
      branchCreateWorktree: 'Ntchito yatsopano',
      branchesLoading: 'Njira zikulikulika…',
      noBranches: 'Palibe njira zopezeka',
      removeWorktree: 'Chotsa ntchito yatsopano',
      removeWorktreeFailed: 'Sikhathala kuchotsa worktree (ali masintha aotsalika?)',
      removeWorktreeConfirm:
        'Chotsa pa git (kuchotsa chindo cha worktree; branch imabala), kapena chinsinga cha njira ku bar ya kumanja ndipo usiukire worktree ku diski.',
      removeWorktreeDirty:
        'Worktree iyi ali masintha aotsalika. Chotsa ndiye (kuyamula masintha), kapena chinsinga cha njira ndipo uyise ku diski.',
      forceRemove: 'Chotsa ndiye',
      back: 'Mapiri onse',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Yulula ${label}`,
      reorder: label => `Ggya ${label}`,
      toggle: label => `Yulula ${label} sessions`
    },
    groupAriaUngrouped: 'Grupani malogesi ndikugwirira malo ogwirira ntchito',
    showProjects: 'Onyesani ntchito',
    showSessions: 'Onyesani malogesi',
    groupTitleGrouped: 'Thawani malogesi kugrubu',
    groupTitleUngrouped: 'Grupani malogesi ndikugwirira malo ogwirira ntchito',
    allPinned: 'Palibe zake zonse zomangwa. Thawani kuzanga chati kuti zionekere pakaleka.',
    shiftClickHint: 'Shift-kudindani chati kuzanga',
    noWorkspace: 'Palibe malo ogwirira ntchito',
    noProject: 'Palibe ntchito',
    projectEmpty: 'Palibe malogesi yateto',
    noSessions: 'Palibe malogesi yateto',
    loading: 'Zikupangika…',
    loadMore: 'Pangulani zina',
    row: {
      pin: 'Panga',
      unpin: 'Thetsa panga',
      copyId: 'Kopera ID',
      export: 'Kutengereza',
      branchFrom: 'Rama',
      rename: 'Chitenga anew',
      archive: 'Sunganiza',
      newWindow: 'Fasititsa yatsopano',
      hideTabBar: 'Bisani bar ya tab',
      openInNewTab: 'Yatsegulira mu tab yatsopano',
      openInSplit: 'Yatsegulira split',
      copyIdFailed: 'Sikhathala kukopera ID ya session',
      sessionActions: 'Zochita za session',
      sessionRunning: 'Njindo ikugwira',
      needsInput: 'Zima funa kulowa',
      waitingForAnswer: 'Tikulungira koyankula',
      finishedUnread: 'Kwathera — osatiyowerenga',
      backgroundRunning: 'Nthawi yotsogola ikugwira ntchito',
      renamed: 'Dzina chigitchedwa',
      renameFailed: 'Kutsogola dzina kwatsoka',
      renameTitle: 'Bweretsa dzina la njindo',
      renameDesc: "Pang'a njindo iyi dzina lopadzikidwa. Siyirani kuti muyime.",
      untitledPlaceholder: 'Njindo yopanda dzina',
      ageNow: 'tsopano',
      ageDay: 'dzu',
      ageHour: 'aw',
      ageMin: 'min',
      actionsFor: title => `Ebikolwa bya ${title}`,
      handoffOrigin: platform => `Kulekugwa okuva mu ${platform}`,
      ownedByProfile: profile => `Mbiri: ${profile}`,
      untitledChat: id => `Okulira ${id}`
    },
    dateDivider: {
      today: "M'malomo",
      yesterday: 'Dzu',
      thisWeek: "M'malomo pa njinga iyi",
      lastWeek: 'Nyanda zapita',
      thisMonth: "M'malomo m'monthi iyi"
    },
    noMatch: query => `Tewali session ey'okuggya “${query}”.`,
    newSessionIn: label => `Session empya mu ${label}`,
    showMoreIn: (count, label) => `Yulula ${count} endala mu ${label}`,
    loadCount: step => `Yulula ${step} endala`
  },
  composer: {
    message: 'Ulimuzi',
    placeholderStarting: 'Kuyamba OpenAmer...',
    placeholderReconnecting: 'Kulimbikira OpenAmer…',
    placeholderFollowUp: 'Tuma nkho ya',
    startVoice: 'Yamba mkulungano waulere',
    queueMessage: 'Chereza mesaji',
    steer: 'Kuwongola ntchito yapano',
    stop: 'Imirira',
    send: 'Tuma',
    speaking: 'Kulankhula',
    transcribing: 'Kulemba',
    thinking: 'Kufikira',
    muted: 'Yachinja',
    listening: 'Kumvetsera',
    muteMic: 'Chinja mikrofooni',
    unmuteMic: 'Yambwira mikrofooni',
    stopListening: 'Imirira kumsamva ndipo tuma',
    stopShort: 'Imirira',
    endConversation: 'Malizani mkulungano waulere',
    endShort: 'Maliza',
    stopDictation: 'Imirira kuandika',
    transcribingDictation: 'Kusayikiza zokhumwa',
    voiceDictation: 'Kusayikiza ndiwi',
    speakReplies: 'Yankhula mayankho',
    stopSpeakingReplies: 'Yima kuyankhula mayankho',
    lookupLoading: "Kuyang'uta…",
    lookupNoMatches: 'Palibe zofanana.',
    lookupTry: 'Yesa',
    lookupOr: 'kapo',
    commonCommands: 'Malinkedwe oyambirira',
    hotkeys: 'Mafunkisi othandithwa',
    helpFooter: 'otsegula paneli yonse · backspace ufula',
    commandDescs: {
      '/help': 'ndandanda yonse ya malinkedwe + mafunkisi',
      '/clear': 'yamba sesoni mpya',
      '/resume': 'bweretsa sesoni yoyamba kale',
      '/details': 'ongera leveli ya tsatanthu',
      '/copy': 'kopani chosankwa kapena uthumunilo otsala lwa mthumunili',
      '/quit': 'toka `OpenAmer`'
    },
    hotkeyDescs: {
      'composer.mention': 'zotengera mafayilo, mawindo, ma url, git',
      'composer.slash': 'bwalo la malinkedwe a slash',
      'composer.help': 'thandizoili ili (delete kuti ufulwe)',
      'composer.sendNewline': 'tumira · Shift+Enter ya mzali wa mzari',
      'composer.sendQueued': 'tumira njiti yotsatira yoyerekezwa',
      'keybinds.openPanel': 'njanji zote za keyboardi',
      'composer.cancel': 'funga popover · khazimisa kuyenda',
      'composer.history': 'badilira popover / history'
    },
    attachUrlTitle: 'Batanidza URL',
    attachUrlDesc: "`OpenAmer` idzafuta tsamba ndikuipwe ndipo iphathe m'thundwa",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Onjezani URL yathu, mwatanthu',
    attach: 'Batanidza',
    attachmentOnly: 'Jambani lomangwa la zinthu zotsatana ndi',
    emptyTurn: 'Jambani lopanda',
    editingInComposer: 'Kukonza mu composer',
    editingQueuedInComposer: 'Kukonza njiti yoyerekezwa mu composer',
    queueEdit: 'Konza',
    queueSendNext: 'Zotsatira',
    queueSend: 'Tumira',
    queueDelete: 'Chotsa',
    queueResume: 'Yambirira',
    queueResumeTip: 'Yatseidwa ndi `Stop` — yambirira kutumira njiti zoyerekezwa',
    queueStuckTitle: 'Ulimessage owa muqueue siyatumidwa',
    queueStuckBody: 'Turn owa muqueue yakeulala kutumidwa. Kuli muqueue — yesa kuyatumiza poneregamo.',
    previewUnavailable: 'Chinthu choyenera kuoneka sichikhalikale',
    dictating: 'Kuchonga',
    preparingAudio: 'Kulungiza audio',
    speakingResponse: 'Kuyankhula ndiyankhulo',
    readingAloud: 'Kwerenga moteveka',
    themeSuggestions: 'Zopulumba za mitima ya desktop',
    noMatchingThemes: 'Palibe mitima yoyenera.',
    themeTryPre: 'Yesa',
    themeTryPost: '.',
    attachLabel: 'Bambika',
    files: 'Mafile…',
    folder: 'Foda…',
    images: 'Zithunzi…',
    pasteImage: 'Yoyika chithunzi',
    promptSnippets: 'Ziduntside za prompt…',
    tipPre: 'Tip: lekani',
    tipPost: 'kuti m援ire mafile m’bali.',
    snippetsTitle: 'Zidule za malangizo',
    snippetsDesc: "Sankalako la prompt yoyamba yakuika m'chati.",
    dropFiles: 'Tsamuzani mafayilo kuwambatira',
    dropSession: 'Tsamuzani kuti mulambe chati',
    snippets: {
      codeReview: {
        label: 'Kuwunika khodi',
        description: 'Onani kusintha kwa tsopano kuti uwone zotsokera, milanzo yotserwa, ndiye mayesowa.',
        text: 'Ndiyoni bwino kuti mulambe zotsokera, zotsokera ndi zotsopano.'
      },
      implementationPlan: {
        label: 'Ndandale wa kuchita',
        description: 'Zerere momwe mukuyimitsa ndandale wa kuchita.',
        text: 'Panga ndandale wa kuchita waufupi.'
      },
      explainThis: {
        label: 'Onetsani',
        description: 'Onetsani momwe khodi yake yake yake.',
        text: 'Ndiyoni momwe izi zimagwirira ndipo ndiuzse mafayilo oyimportanti.'
      }
    },
    url: 'URL…',
    wakingProfile: profile => `Okutandika ${profile}…`,
    newSessionPlaceholders: [
      'Tukola ki?',
      'Wa OpenAmer omulimu',
      'Olulizeki ki?',
      'Gamba bye oyagala',
      'Tukola ki kati?',
      'Buza kyonna',
      "Tandika n'ekigendererwa"
    ],
    followUpPlaceholders: [
      'Yongera okubuuza',
      'Yongera ebikwata ku kino',
      'Ggya okusaba',
      'Kiki ekiggye?',
      'Kiggyeko',
      'Kiggyeko okusinga',
      'Kyusa oba weyongere'
    ],
    queued: count => `${count} Zayikidwa pamzere`,
    queuedPaused: count => `${count} Zayikidwa pamzere — zaimitsidwa`,
    attachments: count => `${count} cholumikizidwa${count === 1 ? '' : 's'}`,
    previewLabel: label => `Onani mwachidule ${label}`,
    couldNotPreview: label => `Kulekugwa okulaba ${label}`,
    removeAttachment: label => `Ggya ${label}`,
    promptLab: {
      title: 'Labu ya malangizo',
      description: "Sakani, fufuzani m'mitu, kapena sungani malangizo anu.",
      searchPlaceholder: 'Pezani malangizo',
      saved: 'Malangizo osungidwa',
      savedEmpty: 'Palibe malangizo osungidwa mpaka pano',
      topicsTitle: 'Mitu',
      showLess: 'Onetsani zochepa',
      showMore: 'Onetsani zambiri',
      filterAll: 'Zonse',
      filterCore: 'OpenAmer',
      filterOwn: 'Zanga',
      empty: 'Palibe malangizo ofanana',
      emptyHint: 'Sankhani mutu wina kapena chotsani kusaka.',
      newPrompt: 'Malangizo atsopano',
      newPromptTitle: 'Mutu',
      newPromptBody: 'Zolemba za malangizo ndi [malo osungira]',
      savePrompt: 'Sungani malangizo',
      cancelPrompt: 'Lekani',
      bookmark: 'Yikani chizindikiro pa malangizo',
      unsavePrompt: 'Chotsani chizindikiro',
      removePrompt: 'Chotsani malangizo',
      suggestedByCore: 'Yoperekedwa ndi OpenAmer',
      createdByYou: 'Yopangidwa ndi inu',
      insertHint: 'pa malangizo imalowetsa mu komposa',
      topics: {
        analyze: 'Santhulani',
        ask: 'Funsani',
        assist: 'Thandizani',
        followUp: 'Tsatirani',
        code: 'Khodi',
        create: 'Pangani',
        edit: 'Sinthani',
        learn: 'Phunzirani',
        optimize: 'Konzani',
        personalize: 'Sinthani kuti zikhale zanu',
        prepare: 'Konzani',
        troubleshoot: 'Kuthetsa Mavuto'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Yiyananizani kusanthula kwa AI ndi kusanthula kwa m'manja kwa [purpose]: mphamvu, zinthu zosaiwala, ndi njira yomwe imapambana pa chilichonse.",
          title: "Yiyananizani AI ndi kusanthula kwa m'manja"
        },
        'compare-options': {
          body: 'Tchulani ubwino ndi zoipa za [Option A] ndi [Option B] pa [project] pogwiritsa ntchito mfundo zomwezo, kenako pangani malangizo a imodzi ndi chifukwa chake.',
          title: 'Yiyananizani zosankha A ndi B'
        },
        'compare-history': {
          body: 'Yiyananizani momwe [projects or approaches] zagwirira ntchito pa [time range] ndipo tsegulani maphunziro omwe akugwirabe ntchito.',
          title: 'Yiyananizani kagwiridwe ka ntchito kakale'
        },
        'summarize-differences': {
          body: 'Chulukitsani kusiyana kwakukulu pakati pa [tool 1] ndi [tool 2] pa [use case] mu tebulo: mphamvu, mtengo, khama, ndi chiopsezo.',
          title: 'Chulukitsani kusiyana kwa zida'
        },
        'root-cause': {
          body: 'Santhulani [symptom] ndipo pawulitsani chifukwa chenicheni ku zotsatira zake. Pa hypothesis iliyonse, tchulani njira yoyezera yomwe ingatsimikize kapena kuphika.',
          title: 'Pawulitsani chifukwa ku symptom'
        },
        'measure-claim': {
          body: 'Maganizo anga ndi [claim]. Fotokozani mayeso enieni omwe angatsimikize kapena kuphika izi, kenako chitani ndipo lipotsani chiwerengero.',
          title: 'Sinthani maganizo kukhala mayeso'
        },
        'clarify-scope': {
          body: 'Kisanayambe kukhazikitsa [task], andikirani mafunso asanu omwe mayankho awo angasinthe kwambiri kapangidwe kake.',
          title: 'Yambitsani kufotokoza kusanayambe kupanga'
        },
        'challenge-assumptions': {
          body: "Listani zonse zotsimira izomwe plani iyi ipanga pa [area]. Markani zomwe zathanditsidwa ndi zomwe zake ndizong'oma.",
          title: 'Onetsani zotsimira zotsindika'
        },
        'whats-missing': {
          body: 'Chakuchengedwa here kuti [goal] ichikome? Ntchani zoperekana pa evidence, tests, docs ndi error handling.',
          title: 'Chakuchengedwa'
        },
        'decision-record': {
          body: 'Sikilani decision record yaifupi ya [decision]: context, njira zomwe zinengedwa, kusankha, zotsatizana, ndi zomwe zingabweruzira.',
          title: 'Sikilani decision record'
        },
        'second-opinion': {
          body: 'Khumbani monga wotsimira wa [plan or code]. Kumwe mukulu womwe mukuchuluka, ndi chotani chotche? Ndipo ndi chani chotche chokwanirana ndi kuchiteteza?',
          title: 'Pezani malingaliro a chiwiri'
        },
        'plan-my-day': {
          body: 'Pangirani ntchito zotsogola mu project iyi malinga ndi zotsatizana, ndipo sankhani zinthu zitatu zomwe ndiye ndiichone lero, ndi chifukwa cha iliyonse.',
          title: 'Pangirani tsiku langa'
        },
        'summarize-thread': {
          body: "Perekani mukupangula wa mkupangula uwu: decisions zomwe zapangwa, mafunso otseguka, ndi zomwe zidzachitika tsopano. Mukhale m'words 150.",
          title: 'Perekani mukupangula wa thread iyi'
        },
        'draft-reply': {
          body: 'Sikilani impendulo ya [message] mu liliyoni langa: yifupi, ya zotsimika, palibe filler. Ntchani imodzi yomwe ndiyifunira kwa iwo.',
          title: 'Sikilani impendulo'
        },
        checklist: {
          body: 'Sinthani [goal] kukhala checklist ya ndime yake, ndi verification step pa chinthu chinse, kuti palibe chomwe chingamchedwe kuti chachita popanda evidence.',
          title: 'Sinthani izi kukhala checklist'
        },
        'meeting-notes': {
          body: 'Sinthani ma notes awa kukhala action items ndi owner ndi next step, ndipo ndizani zomwe zisati zinengedwa.',
          title: 'Ma notes kukhala actions'
        },
        'resume-work': {
          body: 'Werengani momwe project iyi ilili ndi kulandila mwera womwe tasiima, zomwe zathanditsidwa, ndi step imodzi yotsogola.',
          title: 'Yambirani kpomwe tasiima'
        },
        'find-open-todos': {
          body: 'Tseyani project iyi kwa TODO, FIXME ndi code paths zotsala, ndipo muyangeni malinga ndi chiopa.',
          title: 'Pezani zotsala'
        },
        'recap-session': {
          body: 'Perekani mukupangula wa session yapita pa [topic]: zomwe zinasintha pa disk, zomwe zinangoudzwa, ndi zomwe zisati zina proof.',
          title: 'Perekani mukupangula wa session yapita'
        },
        'catch-up-changes': {
          body: 'Onetsani zomwe zinasintha mu repo iyi kuyambira [date or commit], ndipo muzitse zosintha za behaviour ndi refactors ndi formatting.',
          title: 'Onjezesani kusintha'
        },
        'restore-context': {
          body: 'Bweruzani ndikhale langwa [task] kuchokera mu repo ndi zolemba: chimachikita, chimachikhalidwa, ndi chokuti nthawi zake nthawi zake.',
          title: 'Bweruzani ndikhale langwa'
        },
        'code-review': {
          body: 'Ongani kusintha kwathawali kwa zotsi zatsopano, edge cases zotsaika ndi zotsatila zopanda. Pembedzani zotsatila zake ndipo mu dzale mafayilo ndi nambala.',
          title: 'Kuwunika khodi'
        },
        'implementation-plan': {
          body: 'Lembani plan ya kuchita khodi yoyera: mafayilo, dongelo la kusintha, zotsopano, ndi momwe gawo lililonse lingavalidiridwa.',
          title: 'Plan ya kuchita khodi'
        },
        'explain-this': {
          body: 'Fotokozani momwe izi zimagwirira ndipo ndiuzule kufayilo key: entry point, data flow, ndi gawo losoboneka.',
          title: 'Fotokozani khodi iyi'
        },
        'write-tests': {
          body: 'Lembani zotsatila zopanda mu kusintha uku, kuphatikapo imodzi imangwa failire isanayambe kukonza. Zinthunzire ndipo ndikhonze zake.',
          title: 'Lembani zotsatila zopanda'
        },
        'find-bug': {
          body: 'Pezani chifukwa chomwe [symptom] zichitika. Formani hypothesis imodzi nthawi imodzi, ithone kapena iphelule ndi kuyesa, ndiyeno nthawi yake mutha kusintha khodi.',
          title: 'Pezani tseroko'
        },
        'tighten-diff': {
          body: 'Chekeretsani kusintha uku kukhala diff yoyera yothandula nkhalakale. Lembani zomwe mungakhale ndi chifukwa chake.',
          title: 'Chekeretsani diff kukhala yoyera'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] yonse: data model, entry point, zotsatila ndi zolemba. Ntchite mafayilo onse omwe muwamanga.',
          title: 'Scaffold yamphatso'
        },
        'write-readme': {
          body: 'Lembani README ya projekiti iyi: chimachikita, momwe mungayendere, momwe mungayerekeza kuti zigwira, ndi malire ake.',
          title: 'Lembani README'
        },
        'api-endpoint': {
          body: 'Ongezerani endpoint ya [resource]: route, kuyesa, zotsopana ndi zotsatila pazotsopana zake. Tsatirani njira zilipo.',
          title: 'Ongezerani endpoint'
        },
        'ui-component': {
          body: 'Zengeni [component] ndi zinthu zilipo: zinthu za loading, empty, error ndi full, ndi kufikira ndi keyboard.',
          title: 'Zengeni UI component'
        },
        'sample-data': {
          body: 'Pangani data ya sampuli ya [entity]: mizana 20 yotsaika edge cases omwe UI yoyenera kupirana.',
          title: 'Pangani data ya sampuli'
        },
        'rename-across': {
          body: 'Sinthani dzina [old name] kukhala [new name] kulikonse komwe kuli, kuphatikiza mayeso, zolemba ndi config. Onetsani mndandanda asanachitike kusintha.',
          title: "Sinthani dzina m'code yonse"
        },
        'extract-function': {
          body: 'Tulutsani [block] kukhala function yodziwika ndi dzina pamodzi ndi yerezo. Sungani khalidwe lomwemo ndipo fotokozani chifukwa chake dzinalo ndi loyenera.',
          title: 'Tulutsani function'
        },
        'migrate-api': {
          body: 'Samutsani [call site] kupita ku [new API]. Tchulani kusiyana kwa khalidwe lililonse ndipo pezani yerezo la lililonse.',
          title: 'Samutsani ku API yatsopano'
        },
        'update-deps': {
          body: 'Sinthani [dependency] kukhala version yatsopano yomwe ikugwirizana, chitani mayeso, ndipo lipotsani zomwe zasokoneza pamodzi ndi diff yomwe yakuconeza.',
          title: 'Sinthani dependencies'
        },
        'format-pass': {
          body: 'Chitani formatter pa [path] monga commit yapadera kuti kusintha kwatsopano kukhale kosavuta kuwerenga. Povetsani kuti diff ndi ya formatting yokha.',
          title: 'Kusintha formatting kokha'
        },
        'tour-codebase': {
          body: "Nditsogolereni kuwerenga code iyi: mafayilo asanu omwe akufotokoza zambiri, m'ndondomeko yolondola, ndi chiganizo chimodzi chilichonse.",
          title: 'Ulendo wa codebase'
        },
        'teach-concept': {
          body: 'Ndiphunzitse [concept] kuyambira pa zomwe ndidziwa kale za [related thing], ndi chitsanzo chimodzi chomwe chachitika ndi chigomwe chimodzi.',
          title: 'Ndiphunzitse concept'
        },
        'trace-dataflow': {
          body: 'Tsatirani [value] kuyambira pomwe imalowera mu system mpaka pomwe imasungidwa ndi kuonekera. Tchulani gawo lililonse ndi fayilo ndi function.',
          title: 'Tsatirani kuyenda kwa data'
        },
        'quiz-me': {
          body: 'Ndifunseni mafunso pa [topic] asanu omwe akupita kukula, kenako fotokozani omwe ndalephera kuyankha.',
          title: 'Ndifunseni'
        },
        'reading-list': {
          body: 'Ndipatseni mndandanda wa zolemba zazifupi pa [topic]: zoyamba zikhale izinsinsi, ndipo pa imodzi imodzi fotokozani zomwe imayankha ndi zomwe sikutankha.',
          title: 'Konzani mndandanda wa zolemba'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] ndipo tchulani zinthu zitatu zomwe zikudya zambiri ndi manambala. Musasinthe chilichonse mpaka kuyerekeza kudzachitidwanso.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Chepetsani mtengo wa token wa [prompt or request] ndi haphu popanda kutaya zigawo zomwe zimasintha yankho. Onetsani zomwe zinali poyamba ndi zomwe zakhala.',
          title: 'Chepetsani mtengo wa token'
        },
        'cache-plan': {
          body: 'Konzani cache ya [call]: key, kuchotsa kukhala wovomerezeka, chiopsezo cha zinthu zakale ndiponso yerezo lomwe limaproveza kuti kulemba zinthu zakale sikutheka.',
          title: 'Onjezera cache'
        },
        'query-tuning': {
          body: 'Changuza [query] kukhala ndiyangu komanso wonyezera dongosolo pakati ndi pambere. Ngati dongosolo sichingi, nganu ndiyime.',
          title: 'Yungula query'
        },
        'bundle-size': {
          body: 'Fotokezani zomwe zopanga [bundle] kukhala ndi [size] muchipukulu, ndiyichulire popanda kusintha kayese. Onetsani kuti [size] yasintha.',
          title: 'Chekerani bundle'
        },
        'set-tone': {
          body: 'Kuchokera pano yankhani mu [tone, e.g. blunt and short]. Keep code ndi commits mu Chingerezi.',
          title: 'Panga tone'
        },
        'set-format': {
          body: 'Yankhani ndi zotsatza poyamba, ndiyime ndi mitatu ya zothandiza. Palibe preamble, palibe summary pambire.',
          title: 'Panga mtundu wa yankho'
        },
        'define-boundaries': {
          body: 'Kumbuka mawu awa a projekitiyi: nthawi zonse [do this], nthawi zonse osati [do that]. Gwiritsani popanda kufunsa.',
          title: 'Tanani zomwe muyenera ndi zomwe simuyenera'
        },
        'remember-context': {
          body: 'Sungani izi ngati context yol lasting: [fact]. Gwiritsani mu mikuto yotsogira popanda kufunsa.',
          title: 'Kumbuka context iyi'
        },
        'explain-my-style': {
          body: 'Werengani malembo anga otsala ndi mulandile momwe ndili ndi ntchito mu mitatu ya zopita, ndiyankhieni ndi zomwe muyenera kusintha kuti ndi fit.',
          title: 'Werengani mtundu wanga'
        },
        'release-checklist': {
          body: 'Lembani checklist ya release ya [version]: zomwe zachekezwa, zomwe zopambana, zomwe zolembedza, ndi chofukwa chobwerera.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Lembani dongosolo la migration ya [change]: dongosolo la zotsogila, zomwe zina nthawi yaulere, ndi momwe onyezera gawo lililonse.',
          title: 'Dongosolo la migration'
        },
        'test-plan': {
          body: 'Lembani dongosolo la test ya [feature]: maye omwe ali of importance, test imodzi ya iliyonse, ndi imodzi oyenera kulembela.',
          title: 'Dongosolo la test'
        },
        'risk-register': {
          body: 'Lengani ngozi za [plan] ndi kutheka, kukhudza, ndi chizindikiro cha earliest chachipa cha iliyonse.',
          title: 'Rejista ya ngozi'
        },
        'rollback-plan': {
          body: 'Lembani dongosolo la rollback ya [change]: zotsogila zenene zobwerera, data zomwe zimuyenera kusungwa, ndi momwe onyezera kuti rollback yagwira.',
          title: 'Dongosolo la rollback'
        },
        'debug-repro': {
          body: 'Jenga reproduction yoyambwa kwambiri ya [bug] ndipo onyesani kuti imangwa. Kusintha kulibe panzati reproduction ikakhala ndiye yodalikira.',
          title: 'Jenga reproduction'
        },
        'read-stacktrace': {
          body: 'Werenga stack trace iyi, ndiye frame yoyamba yomwe ndizathu, ndipo ndiye kuti code inali mu state wanji nthawi imeneyo.',
          title: 'Werenga stack trace'
        },
        'flaky-test': {
          body: 'Pezesani chifukwa [test] imakhala osintha: ndiye nthawi, state yogawana kapena environment? Raportani uthumber, ndipo kuthetsa chifukwa.',
          title: 'Bweretsa test yosintha'
        },
        'env-diff': {
          body: 'Thoanani environment pomwe [thing] imagwira ndiye pomwe imangwa: versions, paths, env vars, permissions.',
          title: 'Thoanani environments'
        },
        'recover-state': {
          body: 'State iyi yonseka: [symptom]. Pézani zomwe zake zopanda, panga backup yake, ndipo kukonza pangwa pangwa limodzi lomwe lino.',
          title: 'Bweretsa state yonseka'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Onyalandikira',
      review: 'Kuwunika',
      close: 'Zimitsa',
      openChanges: 'Tsegula Zosintha',
      openFile: 'Tsegula Faili',
      stage: 'Sunganidwa',
      unstage: 'Onyokoledwa',
      stageAll: 'Sunganidwa zonse',
      viewAsTree: 'Ona ngati mtengo',
      viewAsList: 'Ona ngati ndandanda',
      revert: "Bwerera m'mbu",
      revertAll: "Bwerera zonse m'mbu",
      revertConfirm: 'Ga zosintha za faili ili ndibwerere ku state yomwa yopherekwa? Sichitha kuthekera.',
      revertAllConfirm: 'Ga zonse zosintha ndibwerere mafaili ku state yomwa yopherekwa? Sichitha kuthekera.',
      staged: 'Zosunganidwa',
      noChanges: 'Palibe zosintha',
      notRepo: 'Izi si khosi ya Git',
      noDiff: 'Palibe chid differences kuwonetsa',
      scopeUncommitted: 'Zopanda kukhazikidwa',
      scopeBranch: 'Mgawe',
      scopeLastTurn: 'Dzike yotsala',
      commit: 'Kuthenga',
      commitAndPush: 'Kuthenga ndi Kutumiza',
      generateCommitMessage: 'Panga ulimuzi wa kuthenga',
      stopGenerating: 'Aime kupanga',
      createPr: 'Panga PR',
      openPr: 'Funtana PR',
      ghMissing: 'Funsani GitHub CLI (gh) ndipo ulogele kuti ufuntane PR',
      agentShip: 'Pempho `OpenAmer` kuti ifuntane PR',
      agentShipPrompt: "Laba okukyusa okuli, siba n'obuwanga obulungi, tunda branch, era yulula pull request.",
      newBranch: 'Branch yatsopano',
      worktrees: 'Malo a ntchito',
      title: 'Nthawi ya ntchito',
      noBranch: 'Palopano',
      detached: 'Wachidetached',
      commitPlaceholder: 'Mawu (⌘↵ kuti mukambukire)',
      changed: count => `${count} zasintha`,
      ahead: count => `${count} patsogolo`,
      behind: count => `${count} kumbuyo`,
      branchOffFrom: base => `Branch empya okuva mu ${base}`,
      switchTo: branch => `Genda ku ${branch}`,
      switchFailed: branch => `Kulekugwa okugenda ku ${branch}`
    },
    agents: 'Othumwa',
    running: 'Kuyenda',
    stop: 'Yima',
    dismiss: 'Onetsa',
    background: count => `${count} Kumbuyo`,
    subagents: count => `${count} Wothandizira wamng'ono${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Emirimu ${done}/${total}`,
    exit: code => `ggya ${code}`
  },
  updates: {
    stages: {
      idle: 'Kukonzekera…',
      prepare: 'Kukonzekera…',
      fetch: 'Kutsamuka…',
      pull: 'Pafupi…',
      pydeps: 'Kupeleka…',
      update: 'Kusintha `OpenAmer`…',
      rebuild: 'Kupanga app ya desktop…',
      restart: 'Kuundulira OpenAmer…',
      done: 'Kusintha kwamalizira',
      manual: 'Sintha kuchokera pa terminali',
      guiSkew: 'Sintha app ya desktop',
      error: 'Kusintha kwa nthawi'
    },
    checking: 'Kutafuta kusintha…',
    checkFailedTitle: 'Sichakwenda kuyangalanga kusintha',
    tryAgain: 'Yesayinena',
    notAvailableTitle: 'Palibe kusintha',
    unsupportedMessage: 'Mtundu wapatali wa OpenAmer sichakwenda kusintha tokha mu app.',
    connectionRetry: 'Ongani intaneti yake ndiyesayinena.',
    latestBody: 'Ulikulungwa pa mtundu wapatali.',
    latestBodyBackend: 'Backend ikulungwa pa mtundu wapatali.',
    allSetTitle: 'Zonse ziliokayikira',
    availableTitle: 'Kusintha kwatsopano kuli kuchokera',
    availableBody: 'Mtundu wapatali wa OpenAmer uli okonzeka kuti watsogoke.',
    availableTitleBackend: 'Kusintha kwa backend kuli kuchokera',
    availableBodyBackend: 'Mtundu wapatali wa backend wa OpenAmer wolumikizana ukonzeka kuti watsogoke.',
    availableBodyNoChangelog: 'Mtundu wapatali ukonzeka. Zolemba za mtundu hazilipo kwa njira oyu ya kuyiika.',
    updateNow: 'Sintha tsopano',
    maybeLater: 'Muli nthawi',
    manualTitle: 'Kusintha kuchokera pa terminal yanu',
    manualBody:
      'Mukapanga OpenAmer kuchokera pa mfulangizo wa lamulo, chifukwa chake kusintha kumachita koonera. Bwerani izi mu terminal yanu:',
    manualPickedUp: 'OpenAmer idzapanga mtengo wa tsopano nthawi yoyamba utachotsa.',
    guiSkewTitle: 'Kusintha app ya desktop',
    guiSkewBody:
      'Backend yosinthidwa, koma package ya app ya desktop sinasinthidwa. Sinthani kapo ndikayikisani app ya desktop ya OpenAmer (AppImage yanu / .deb / .rpm) kuti ipange.',
    copy: 'Nakopera',
    copied: 'Yakopera',
    done: 'Zathauka',
    applyingBody:
      'Mtsintha wa OpenAmer udzayangwa mu windows yake ndipo adzafungula OpenAmer okweka nthawi yachita. Musafungule OpenAmer mwenyewe pomwe akusintha.',
    applyingBodyBackend:
      'Backend ya kutsogera ikusintha ndipo idzayambuka. OpenAmer idzapatcha tokha nthawi yidabwera.',
    applyingClose: 'Windows iyi idzakhala pomwe kusintha kukamba, ndipo OpenAmer idzafungula yake.',
    errorTitle: 'Kusintha kwathauka',
    errorBody: 'Ndi fune — chalicitse. Muthere nthawi yonse kuyesa.',
    notNow: 'Osati pano',
    applyStatus: {
      preparing: 'Kusintha backend…',
      pulling: 'Backend ikusintha…',
      restarting: 'Backend ikubwera kuti ityeke mtengo…',
      notAvailable: 'Kusintha sikupanga kwa backend iyi.',
      failed: 'Kusintha kwa backend kwathauka.',
      noReturn: 'Sewera sinabwerera kukhala pa intaneti. Kusintha kongenda kuthe ndipo — onani host ya sewera.'
    },
    appErrors: {
      updateLocked:
        'Kusintha kwathanitsidwa: window ya OpenAmer yinawe yake kapena terminala omwe imakwamba openamer ikuleza kuyika kwa OpenAmer. Yitse ndipo yeranenso.',
      updateFailed: 'Kusintha sikukwanira. Palibe nkhangala — nothing was lost. Muthi uyesere ndipo.'
    },
    moreChanges: count => `+ Zosintha zina ${count}${count === 1 ? '' : 's'} zaphatikizidwa.`
  },
  install: {
    stageStates: {
      pending: 'Yemwaitika',
      running: 'Kuyika',
      succeeded: 'Kwatha',
      skipped: 'Yalondwa',
      failed: 'Kwathana'
    },
    oneTimeTitle: 'OpenAmer imafuna kuyikwa kamwe',
    installCommand: 'Lamulo ya kuyika',
    copyCommand: 'Kopera lamulo',
    viewDocs: 'Ona zolemba za kuyika',
    installTo: 'Kuyika pa',
    retryAfterRun: 'Ndimalimbikitsa - yeranenso',
    setupChoiceTitle: 'Yika OpenAmer Desktop',
    setupChoiceDesc:
      'Lumikizana programu iyi ndi chitebo cha OpenAmer chomwe mumachitira, kapena yike OpenAmer lokalisi pa kompyuta iyi.',
    connectExistingTitle: 'Lumikizana ndi OpenAmer yopezeka',
    connectExistingShort: 'Lumikizana ndi yopezeka',
    connectExistingDesc:
      'Tumira backend yakutali ndi token ya nthawi kapena kulowa mu browser. Kuyika kwa lokalisi kutayamba.',
    installLocalTitle: 'Yika OpenAmer lokalisi',
    installLocalDesc: 'Download OpenAmer, tsogana mazinga ake a Python, ndipo yendetsa backend pa kompyuta yapano.',
    localStartUnavailable: 'Kusanayambe kuyamba kwawo. Yambirirani OpenAmer Desktop ndipo yesayinso.',
    remoteSetupTitle: 'Lumana ndi OpenAmer yopezekalayo',
    remoteSetupDesc:
      'Enterani URL ya gateway yanu. OpenAmer Desktop adzawona ngati imafuna token kapena kuyenteredwa pa browser.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Gwetsani URL ya OpenAmer gateway, kuphatikiza https:// pomwe ndi kuthumira.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuwona authentication ya gateway...',
    probeError: 'Sinakufuna kufika ku gateway ya OpenAmer yoyo.',
    identityProvider: 'mopewu wa identity yanu',
    authTitle: 'Kuwera',
    authSignedIn: 'Kuyenteredwa kwa browser kwathera.',
    connected: 'Yalumana',
    signIn: 'Kuyenteredwa',
    enterUrlFirst: 'Enterani URL ya gateway ya.',
    signInIncomplete: 'Window ya kuyenteredwa id closure isanangweru authentication.',
    tokenTitle: 'Token ya sesheni',
    tokenDesc: 'Bwerani token ya sesheni kuchokera mu .env file ya gateway yothumira.',
    pasteSessionToken: 'Bwerani token ya sesheni',
    incompleteSignInTest: 'Kuyenteredwa musanayese gateway iyi ya OAuth.',
    incompleteTokenTest: 'Chofunika kupeza token ya sesheni musanayambe kuyesa kulumba iyi.',
    testConnection: 'Yesa kulumba',
    applyRemote: 'Yambiri ndikulumbirizana panzima',
    backToSetup: 'Nkhanza',
    failedTitle: 'Kusintha kwathalibe',
    settingUpTitle: 'Kuyambila OpenAmer Agent',
    finishingTitle: 'Kukwanza',
    failedDesc:
      'Chimwanga china cha kusintha chidalibe. Pa Windows, izi zingachitike ngati OpenAmer CLI ndi desktop instance zina zina. Zimitsani OpenAmer zina zozenda, ndikuyese tsopano. Onani tsopano kapena log ya desktop kuti muone transcript yotlema.',
    activeDesc:
      'Iyi ndi kusintha kwonce. Installer ya OpenAmer ik downloadira zinto ndikupanga makina anu. Mipangano yotsogela itafulira izi.',
    fetchingManifest: 'Kukwerana manifest ya installer...',
    error: 'Zoposa',
    hideOutput: 'Bisongani zotuluka za installer',
    showOutput: 'Onyesani zotuluka za installer',
    noOutput: 'Palibe zotuluka.',
    cancelling: 'Kusiya...',
    cancelInstall: 'Sizani kusintha',
    transcriptSaved: 'Transcript yotlema yabwerwa kuchokera',
    copiedOutput: 'Yatobwerwa!',
    copyOutput: 'Nakopani zotuluka',
    reloadRetry: 'Tsikulani ndikuyese tsopano',
    unsupportedDesc: platform =>
      `Okutandika okusiba okusaasanyizibwa tekuli ku ${platform} kati. Yulula Terminal era okole omulimu ogw'ensi, oluvanyuma yulula app eno. Okutandika okuggya kulekugwa.`,
    authNeedsOauth: provider => `Yingira n' ${provider} okusooka okugerageza gateway eno.`,
    signInWith: provider => `Yingira n' ${provider}`,
    testSucceeded: (baseUrl, version) => `Yikuddwa ku ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Masitepe ${completed} mwa ${total} atha`,
    currentStage: stage => ` -- tsopano: ${stage}`,
    lines: count => `Mizere ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Tiyikhulume tikhonzerani ndi OpenAmer Agent',
    headerDesc: 'Lumikirani ndi mtundu wa modeli kuti muyambe kuyankhula. Nthawi zambiri zitengera click imodzi.',
    preparingInstall: 'OpenAmer ikumwa kuti ithane. Izi nthawi zambiri zimatenga sekondi ya 60 pa koyamba.',
    starting: 'OpenAmer ikuyamba…',
    lookingUpProviders: 'Kufuna mapewani…',
    collapse: 'Kupunganya',
    otherProviders: 'Opaleka othiri',
    haveApiKey: 'Ndine API key',
    chooseLater: 'Ndidzatisola opaleka tsogolo',
    recommended: 'Zovomerezeka',
    connected: 'Yakopana',
    featuredPitch: 'Subscription imodzi, mitopu 300+ ya frontier — njira yovomerezeka yoyendetsa OpenAmer',
    fireworksPitch: 'API ya modeli mofula — mitopu ya frontier yoyendetsedwa ndi Fireworks',
    openRouterPitch: 'Key imodzi, mazana mamano a modeli — kusintha kwakabeya',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modeli mofula',
        description: 'Kufikira mofula ku modeli omwe Fireworks AI imayamba.'
      },
      openrouter: {
        short: 'Key imodzi, mitopu yambiri',
        description:
          'Imayamba mazana mamano a modeli ndi key imodzi. Kusintha kwabeya kwa kuyakhwa kwa nthawi ya koyamba.'
      },
      openai: {
        short: 'Mitopu ya kilasi ya GPT',
        description: 'Kufikira mofula ku mitopu ya OpenAI.'
      },
      gemini: {
        short: 'Maderi a Gemini',
        description: 'Kufikira kwathu kwa maderi a Google Gemini.'
      },
      xai: {
        short: 'Maderi a Grok',
        description: 'Kufikira kwathu kwa maderi a xAI Grok.'
      },
      local: {
        short: 'yoyangwa paokho',
        description:
          'Lembitsa OpenAmer kwa endpoint yomwe kapena yoyongwa paokho yomwe imatayikira ndi OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Bwerani kuzakhulamuka',
    getKey: 'Pezani fungulo',
    replaceCurrent: 'Bwerani ndi mtundu wotsopano',
    pasteApiKey: 'Bwerani ndi fungulo ya API',
    localApiKeyPlaceholder: 'Fungulo ya API (yokoma — chifoonani ngati endpoint yanu ila fungu)',
    couldNotSave: 'Sungulani chidziwalo.',
    connecting: 'Kulumikana',
    update: 'Sinthirani',
    flowSubtitles: {
      pkce: 'Iatsegula msinyi wanu kuzakhulamuka, ndiyeno bwerani apa',
      device_code: 'Iatsegula tsogolo la kutsimika mu msinyi wanu — OpenAmer imalumikana yokha',
      external: 'Lowani kamodzi mu terminal yanu, kenako bwererani ku chat'
    },
    signInFailed: 'Zakhulamuka kwalephera. Yesayini nthawi yake.',
    pickDifferentProvider: 'Sankhani wopangiwa wosiyana',
    authorizeThere: 'Lumilizani OpenAmer pali.',
    copyAuthCode: 'Kopanya khodi yavomera ndipo yikhome munsi.',
    pasteAuthCode: 'Khoma khodi yavomera',
    reopenAuthPage: 'Funga tsamba yavomera',
    reopenSignInPage: 'Funga tsamba yolowera',
    waitingAuthorize: 'Tikulandirani kuvomera...',
    signedIn: 'Ndazolowera',
    reopenVerification: 'Funga tsamba yotsiliza',
    copy: 'Kopanya',
    defaultModel: 'Modeli yoyamba',
    freeTier: 'Mulingo waulere',
    free: 'Yaulere',
    change: 'Sinthasa',
    startChatting: 'Yamba',
    pro: 'Wapangi',
    startingSignIn: provider => `Kuyamba kulowa ndi ${provider}...`,
    verifyingCode: provider => `Kutsimikizira khodi yanu ndi ${provider}...`,
    connectedProvider: provider => `${provider} yalumikizidwa`,
    connectedPicking: provider => `${provider} yalumikizidwa. Kusankha modeli yokhazikika...`,
    signInWith: provider => `Lowani ndi ${provider}`,
    openedBrowser: provider => `Tatsegula ${provider} mu msakatuli wanu.`,
    autoBrowser: provider =>
      `Tatsegula ${provider} mu msakatuli wanu. Lolani OpenAmer kumeneko ndipo mudzalumikizidwa zokha — palibe chokopera kapena kumata.`,
    externalPending: provider =>
      `${provider} imalowetsa kudzera mu CLI yake. Yendetsani lamuloli mu potengerapo malamulo, kenako bwererani ndi kusankha "Ndalowa":`,
    deviceCodeOpened: provider => `Tatsegula ${provider} mu msakatuli wanu. Lowetsani khodi iyi kumeneko:`,
    price: (input, output) => `${input} zolowetsa / ${output} zotulutsa pa ma tokeni miliyoni`,
    docs: provider => `Zolemba za ${provider}`
  },
  modelPicker: {
    loadFailed: 'Sikachita kutengula maodeli',
    noAuthenticatedProviders: 'Palibe opati zotsimikizwa.',
    pro: 'Chamakomo',
    proNeedsSubscription: 'Maodeli a chamakomo amafuna OpenAmer yolipira.',
    free: 'Ulimfree',
    freeTier: 'Mulungu waulere',
    priceTitle: 'Mtengo wa kulowa / kutulira pa mayikumi milioni ya tokeni',
    wasPrice: 'unkhadzi',
    title: 'Switsa modeli',
    current: 'pakalino:',
    unknown: '(osakwiwa)',
    search: 'Chuja mpulamikira ndiye modeli...',
    noModels: 'Palibe modeli yopezeka.',
    addProvider: 'Onza mpulamikira'
  },
  modelVisibility: {
    title: 'Maodeli',
    search: 'Tafuna maodeli',
    noAuthenticatedProviders: 'Palibe opati zotsimikizwa.',
    addProvider: 'Onjezani opati…'
  },
  shell: {
    windowControls: 'Zigwirizo za windo',
    paneControls: 'Zigwirizo za pane',
    appControls: 'Zigwirizo za app',
    modelMenu: {
      search: 'Tafuna maodeli',
      noModels: 'Palibe maodeli omapezeka',
      editModels: 'Sinzani Maodeli…',
      refreshModels: 'Tsitsani Maodeli',
      fast: 'Mwamsanga'
    },
    modelOptions: {
      noOptions: 'Palibe njira za modolo iyi',
      options: 'Njira',
      thinking: 'Kufikira',
      fast: 'Changu',
      effort: 'Kukhetsa',
      minimal: 'Zochulika',
      low: 'Zotsala',
      medium: 'Zakati',
      high: 'Zapitangire',
      xhigh: 'Zapitangire kwambiri',
      max: 'Zoperewera',
      ultra: 'Zoperewera kwambiri',
      updateFailed: 'Kusintha kwa njira ya modolo kulopileka',
      fastFailed: 'Kusintha kwa njira yachangu kulopileka'
    },
    gatewayMenu: {
      gateway: 'Kipezo',
      connected: 'Yakalumikizidwa',
      connecting: 'Yakumikizwa',
      offline: 'Palinode',
      inferenceReady: 'Kuyerekeza kwa kukhala',
      inferenceNotReady: 'Kuyerekeza kwa kusalira',
      checkingInference: 'Kuyanguna kuweruza',
      disconnected: 'Kuchingamana',
      openSystem: 'Kutsegula paneli ya dongosolo',
      recentActivity: 'Zochita zapatsa',
      viewAllLogs: 'Ona maf logs onse →',
      messagingPlatforms: 'Mapulatformi a uthumaji',
      connection: label => `Kulumikizana: ${label}`
    },
    approvalMode: {
      title: 'Njira ya kuvomereza',
      manual: 'Panyamuka',
      manualDescription: 'Funsha musati wochita zinthu zomwe zimafuna kuvomereza',
      smart: 'Njera',
      smartDescription: 'Weruza zinthu zokha ndipo funsha nthawi zofunikira',
      off: 'Kuzimwa',
      offDescription: 'Yendetsa bila mafunso a kuvomereza',
      ariaLabel: mode => `Njira yovomerezera: ${mode}`
    },
    statusbar: {
      unknown: 'Osazi kupeza',
      restart: 'Yambitsa',
      update: 'Sinjira',
      updateInProgress: 'Sinjira ili ya',
      closeCommandCenter: 'Funga Khosi ya Amri',
      openCommandCenter: 'Vatula Khosi ya Amri',
      showTerminal: 'Ona terminali',
      openModelPicker: 'Opena khopeji ya modeli',
      modelPinned: 'Wachokwedwa ndiwe; chats idzi zimagwirira izi motsede pa Zikhazikizo',
      hideTerminal: 'Patsa terminali',
      gateway: 'Chowankha',
      gatewayReady: 'Okulamba',
      gatewayNeedsSetup: 'Imafuna kukhazikitsa',
      gatewayChecking: 'Kuona',
      gatewayConnecting: 'Kukhulana',
      gatewayOffline: 'Kuzidwa',
      gatewayRestarting: 'Kuambirira…',
      gatewayTitle: 'Maumodzi a chowankha ya inference ya OpenAmer',
      agents: 'Othandila',
      closeAgents: 'Funa othandila',
      openAgents: 'Khulula othandila',
      cron: 'Nchito za Cron',
      openCron: 'Khulula nchito za Cron',
      webhooks: 'Mabanja a web',
      openWebhooks: 'Khulula mabanja a web',
      starmap: 'Chitemapu cha kumbukumbu',
      openStarmap: 'Khulula chitemapu cha kumbukumbu',
      turnRunning: 'Kuyenda',
      currentTurnElapsed: 'Nthawi yoyenda ya mzungu',
      contextUsage: 'Kugwiritsa ntchito',
      contextUsagePanel: {
        categories: {
          conversation: 'Mpokola',
          memory: 'Kukumbuka',
          rules: 'Mirairo',
          skills: 'Map skills',
          subagent_definitions: 'Definationsi ya othu subagent',
          system_prompt: 'Prompt ya sistema',
          tool_definitions: 'Definationsi ya zida',
          mcp: 'MCP'
        },
        empty: 'Palibe data ya ntchito yetu',
        loading: 'Ikutsegula tsatanetsatane…',
        title: 'Kugwiritsa ntchito',
        percentFull: percent => `${percent}% yadzaza`,
        tokenSummary: (used, max) => `${used} / ${max} matokeni`
      },
      openContextUsage: 'Open momwe wa kugwiritsa ntchito',
      session: 'Seshini',
      runtimeSessionElapsed: 'Nthawi yochita ya seshini ya runtime',
      yoloOn: 'YOLO yatayambwa — akhazikira amri owopsa. Dindani kuzimangaliza. Shift+click imayatsogola padera.',
      yoloOff: 'YOLO yatayambwa — dindani kuzipindikira amri owopsa. Shift+click imayatsogola padera.',
      modelNone: 'Palibe',
      noModel: 'Palibe modeli',
      switchModel: 'Sinthasitani modeli',
      commitsBehind: (count, branch) => `Kutsalira ndi zosintha ${count}${count === 1 ? '' : 's'} pa ${branch}`,
      desktopVersion: version => `OpenAmer ya pakompyuta mtundu ${version}`,
      backendVersion: version => `Gawo lakumbuyo mtundu ${version}`,
      clientLabel: version => `kasitomala mtundu ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kutali: ${host}`,
      connectionCloud: host => `Mtambo: ${host}`,
      connectionCloudTooltip: host => `Yalumikizidwa ku Mtambo wa OpenAmer pa ${host} · dinani kuti muyang'anire`,
      connectionSshTooltip: host => `Yalumikizidwa kudzera pa SSH ku ${host} · dinani kuti muyang'anire`,
      connectionRemoteTooltip: host => `Yalumikizidwa ku seva yakutali ${host} · dinani kuti muyang'anire`,
      backendLabel: version => `seva mtundu ${version}`,
      commit: sha => `zosintha zosungidwa ${sha}`,
      branch: branch => `nthambi ${branch}`,
      subagents: count => `${count} wothandizira wang'ono${count === 1 ? '' : 's'}`,
      failed: count => `${count} zalephera`,
      running: count => `${count} zikugwira ntchito`,
      modelTitle: (provider, model) => `Mtundu · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Bar ya kumanzere',
    panelsAria: 'Mapangowani a bar ya kumanzere',
    files: 'Dongosi la faili',
    terminal: 'Terminali',
    noFolderSelected: 'Palibe folda yoyambidwa',
    changeCwdTitle: 'Sinjira kati ka folda yoyenda',
    remotePickerTitle: 'Sankula folda ya kumbukila',
    remotePickerDescription: 'Onjongera folda pa backend oyagwirizana.',
    remotePickerSelect: 'Sankula folda',
    openFolder: 'Fungula folda',
    refreshTree: 'Onjerezani mtandao',
    collapseAll: 'Bofunza folda zonse',
    previewUnavailable: 'Onesani silikupezeka',
    noProjectTitle: 'Palibe projekiti',
    noProjectBody: 'Fungula projekiti kuti uonjongere faili ndi kuyangalire kusintha.',
    noProjectOpen: 'Palibe projekiti yoyamba',
    noDiffs: 'Palibe zinthu zosinthika',
    unreadableTitle: 'Yasungwana kuyerekana',
    emptyTitle: 'Opanda',
    emptyBody: 'FOLDERiyi ndiopanda.',
    treeErrorTitle: 'Cholakwera cha mtengo wa mafayilo',
    treeErrorBody: "Mtengo wa mafayilo wakhala ndi cholakwera pakuyang'anya fOLDERiyi.",
    tryAgain: 'Yesayinani',
    loadingTree: 'Kutangwa mtengo wa mafayilo',
    loadingFiles: 'Kutangwa mafayilo',
    terminalHide: 'Bisani terminali',
    terminalsAria: 'Ma terminali',
    terminalNew: 'Terminali yatsopano',
    terminalCloseOthers: 'Funsani zina',
    terminalCloseAll: 'Funsani zonse',
    addToChat: 'Ongezerani mu chat',
    folderTip: cwd => `${cwd} — dinani kuti musinthe foda`,
    couldNotPreview: path => `Sizinathe kuoneratu ${path}`,
    unreadableBody: error => `Sizinathe kuwerenga foda iyi (${error}).`
  },
  preview: {
    tab: 'Chisonyezo',
    closeOthers: 'Funsani zina',
    closeToRight: 'Funsani zokumanza',
    closeAll: 'Funsani zonse',
    closePane: 'Funsani paneli ya chisonyezo',
    loading: 'Kutangwa chisonyezo',
    unavailable: 'Chisonyezo sichipezeka',
    opening: 'Kutsegula...',
    hide: 'Bisani',
    openPreview: 'Onzani preview',
    openInBrowser: 'Onzani mu browser',
    sourceLineTitle: 'Bofyani kuti muyese · shift-click kuti muongeze · kukhokera kwa composer',
    source: 'CHIMBWANSO',
    renderedPreview: 'ONZANI',
    diff: 'YOSIANA',
    unknownSize: 'Kukoma kwake kukwacha',
    binaryTitle: 'Izidi fayili ya binary',
    largeTitle: 'Fayili ikulu',
    previewAnyway: 'Onzani anywaysi',
    truncated: 'Kuononja 512 KB yoyamba.',
    noInlineTitle: 'Palibe onzani mu rowa',
    edit: 'Lembani',
    editing: 'Kulemba',
    unsavedChanges: 'Kusintha kosungidwa',
    diskChangedTitle: 'Fayili yasintha pa disiki',
    diskChangedBody: 'Fayili inasintha muthawi unatsegula. Mulembe ndi yanu, kapena tirani kusintha kwenu ndikuchajwe?',
    overwrite: 'Samba',
    discardReload: 'Chotsa ndiyambuka',
    console: {
      deselect: 'Sankhulika zinthu',
      select: 'Sankhulika zinthu',
      copyFailed: 'Sikopani kutengera zotsatira za console',
      copyEntry: 'Tengera zinthu izi',
      sendEntry: 'Peleka zinthu izi kuz-chat',
      resize: "Yung'anika console ya kuonera",
      title: 'Console ya Kuonera',
      sendToChat: 'Peleka kuz-chat',
      copySelected: 'Tengera zosankhulika kuch-Clipboard',
      copyAll: 'Tengera zonse kuch-Clipboard',
      copy: 'Tengera',
      clear: 'Fyererani',
      empty: 'Palibe njira za console pano.',
      promptHeader: 'Console ya kuonera:',
      sentTitle: 'Zapelekwa kuz-chat',
      messages: count => `Mauthenga ${count} a konsolo`,
      selected: count => `${count} zasankhidwa`,
      sentMessage: count => `Zolemba ${count} za chipika${count === 1 ? 'y' : 'ies'} zawonjezedwa polembera`
    },
    web: {
      appFailedToBoot: 'App ya kuonera sinayambe.',
      serverNotFound: 'Seva siyapezeka',
      failedToLoad: 'Choonera chatsindika.',
      tryAgain: 'Dzugerani again',
      restarting: 'OpenAmer ikuchikuka...',
      askRestart: 'Funsani OpenAmer kuchikukwa seva',
      restartingTitle: 'Kuchikukwa seva ya kuonera',
      restartingMessage:
        'OpenAmer ikugwira ntchito mu nthawi ya nyuma. Tontoneri console ya kuonera kuti ntchito ipitabe.',
      restartFailed: 'Kuchikukwa kwa seva kwatsiliza',
      hideConsole: 'Zisa console ya kuonera',
      showConsole: 'Onyesani console ya kuonera',
      hideDevTools: 'Zisa DevTools ya kuonera',
      openDevTools: 'Openani DevTools ya kuonera',
      unknownError: 'Cholakwilo chatsopano',
      restartedTitle: 'Seva ya kuonera yachikukwa',
      reloadingNow: 'Kupangula tsopano tsambali la kuonera.',
      restartFailedTitle: 'Kuchikukwa kwa seva ya kuonera kwatsiliza',
      restartFailedMessage: 'OpenAmer sinachathe kuchikukwa seva.',
      stillWorking:
        "OpenAmer sinakugwira ntchito, koma boma kuchikukwa tsopano tsinali. Command ya seva ingathe kuendeka m'mawalo.",
      workspaceReloading: 'Malopo a ntchito adasinthiwa, kupangulanso tsambali la kuonera',
      moduleMimeDescription:
        "Ma module scripts amapewa ndi MIME type yoyipa. Mwambiri izimatanthauza kuti seva ya static files ikapewa app ya Vite/React m'malo mwake wa project dev server.",
      unreachableDescription: 'Tsambali la kuonera tsinalingatheke kufikika.',
      fallbackTitle: 'Kuonera',
      lookingRestart: taskId => `OpenAmer ikufunafuna seva yowoneratu kuti iyambitsenso (${taskId})`,
      startRestartFailed: message => `Sizinathe kuyamba kuyambitsanso seva: ${message}`,
      finishedRestarting: message => `OpenAmer yamaliza kuyambitsanso seva yowoneratu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kuyambitsanso seva kwalephera: ${message}`,
      fileChanged: url => `Fayilo yasintha, ikutsegulanso zowoneratu: ${url}`,
      filesChanged: (count, url) => `Zosintha ${count} za mafayilo, ikutsegulanso zowoneratu: ${url}`,
      watchFailed: message => `Sizinathe kuyang'anira fayilo yowoneratu: ${message}`,
      loadFailedConsole: (code, message) => `Kutsegula kwalephera${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Tsegulani ${url}`
    },
    linkHint: '⌘/Ctrl-click kuti mupeze pane yotsatsa',
    closeTab: label => `Tsekani ${label}`,
    binaryBody: label => `Kuoneratu ${label} kungasonyeze mawu osatheka kuwerenga.`,
    largeBody: (label, size) => `${label} ndi ${size}. OpenAmer isonyeza 512 KB zoyambirira zokha.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ikhoza kulumikizidwabe monga mfundo zothandizira.`,
    saveFailed: message => `Sizinathe kusunga: ${message}`
  },
  zones: {
    showHeader: 'Onyesani header',
    hideHeader: 'Bibale header',
    minimize: 'Finyeza',
    restore: 'Bwezeresha',
    closeRunningTitle: 'Funda tab ya ntchito?',
    closeRunningBody:
      'Ichat iyi ikugwira ntchito (kapo ikulindira mulungiro wako). Kufunda tab kumubeka — ntchito yake imasungiridwa ndipo imabwerengwa patsogolo pa menyu kumbali.',
    closeRunningConfirm: 'Funda tab',
    closeOthers: 'Funda zina',
    closeToRight: 'Funda kumanse',
    closeAll: 'Funda zonse',
    newSessionTab: 'Tab ya nthawi yatsopano',
    dirUp: 'mmwanya',
    dirDown: 'munsi',
    dirLeft: 'kumanse',
    dirRight: 'kumanse',
    pluginDisabledBody: 'Yizyenzeseni mu Zikhazintho → Zopulagino kuti muyeletse mpande uwoneke.',
    editTitle: 'Masintho',
    editHint: 'Sankwiniza masintho, kapo kuchoka mawindo pakati pa minda. Dinse minda kuti muyigawane.',
    reset: 'Yakhazinthiranshilo',
    templates: 'Mipangidwe',
    custom: 'Mwatsampoka',
    newGridLayout: 'Mpangano wa gridi wopya',
    saveCurrentAs: 'Sungana njira yobwino ya tsopano ngati template',
    nameLayoutPlaceholder: 'Tanza mpangano uyu…',
    zoneEditorTitle: 'Mwandisi wa magaere',
    editorHintPre: 'Dinda kuti uyagawanywe ·',
    editorHintPost: "zosintha mzere · kukoka pamene pa magaere kuti awereke · kukoka m'malire awo kuti awesize",
    templateColumns: 'Mizati',
    templateRows: 'Mizere',
    templateGrid: 'Gridi',
    templatePriority: 'Nthawi',
    saveApply: 'Sungana & ntumbirira',
    notExpressible: 'njira iyi imalimbana (pinwheel) — sichikuza kuonyeza ngati kugawa kotsogokera',
    split: dir => `Gawani ${dir}`,
    move: dir => `Sunthani ${dir}`,
    pluginDisabled: pluginId => `Chowonjezera "${pluginId}" chazimitsidwa`,
    missingPane: paneId => `gawo likusowa: ${paneId}`,
    deletePreset: name => `Chotsani ${name}`,
    zoneTag: index => `dera ${index}`,
    mergeZones: count => `Phatikizani madera ${count}`,
    customZoneName: count => `Madera ${count} osinthidwa mwamakonda`,
    layoutNamePlaceholder: fallback => `Dzina la masanjidwe (${fallback})`,
    zoneCount: count => `Madera ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Kufinyika kwa nthawi',
      showEarlier: 'Onetsa mauthawi omwera',
      loadingResponse: 'OpenAmer ikufinyika tikawereke',
      thinking: 'Kuthinkinga',
      copy: 'Nakopera',
      refresh: 'Bwezerani',
      moreActions: 'Ndithu zambiri',
      branchNewChat: 'Tsegula mu chatsipano',
      dismissError: 'Ndotsa cholakwacho',
      readAloudFailed: 'Kuwerenga moti kwathale kwagweru',
      preparingAudio: 'Kulambira audio...',
      stopReading: 'Yima kuwerenga',
      readAloud: 'Werekeza moti',
      editMessage: 'Edani uthenga',
      expandMessage: 'Onjezani uthenga',
      scrollToBottom: 'Kutsogola pansipa',
      stop: 'Yima',
      restorePrevious: 'Bweresera chekepointi yapatali',
      restoreCheckpoint: 'Bweresera chekepointi',
      restoreFromHere: 'Bweresera chekepointi — yambirizirani kuchokera pa prompti ili',
      restoreTitle: 'Bweresera pa chekepointi ili?',
      restoreBody: 'Zonse zotsatila pa prompti ili zachotsedwa mu chats, ndipo prompti imayambira kuchokera apa.',
      restoreConfirm: 'Bweresera & yambirizira',
      restoreNext: 'Bweresera chekepointi yotsatila',
      goForward: 'Pitani patu',
      sendEdited: 'Tumani uthenga owakonzedwa',
      attachingFile: 'Kuakwatanira...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Lero, ${time}`,
      yesterday: time => `Dzulo, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Gateway ya OpenAmer siyolumikwa',
      sendFailed: 'Sikatheza kutumira mayankho oluvomereza',
      run: 'Yambitsa',
      command: 'Lamulo',
      moreOptions: 'Mikuswa yambiri yolerekeza',
      allowSession: 'Lerani sesoni iyi',
      alwaysAllowMenu: 'Lerani nthawila…',
      jumpToApproval: 'Kuli kuyenera kuvomereza',
      reject: 'Chana',
      alwaysTitle: 'Lerani lamulo ili nthawila?',
      alwaysAllow: 'Lerani nthawila',
      alwaysDescription: pattern =>
        `Izi zikuwonjezera ndondomeko ya “${pattern}” pamndandanda wanu wololeza wokhazikika (~/.openamer/config.yaml). OpenAmer sidzafunsanso za malamulo ngati awa — pagawoli kapena pagawo lina lililonse mtsogolo.`
    },
    clarify: {
      notReady: 'Funsilo lowufulutsa silinasakidwa',
      gatewayDisconnected: 'Gateway ya OpenAmer siyolumikwa',
      sendFailed: 'Sikatheza kutumira mayankho ofunsa',
      loadingQuestion: 'Kupanga funsilo…',
      other: 'Zina (lembani mayankho anu)',
      placeholder: 'Lembani mayankho anu…',
      skip: 'RCoal',
      skipped: 'Yatilidwa',
      continueLabel: 'Yambirira',
      lateAnswerTip: 'Sungani imalongwire ndili yotsatira',
      lateAnswerHint: 'Ufunsho hunu siupali kuendelea. Sankhulani njira kuuandika ndili yotsatira.',
      lateAnswer: (question, choice) => `Za: "${question}" — yankho langa: ${choice}`
    },
    tool: {
      code: 'Kodi',
      copyCode: 'Kopani kodi',
      renderingImage: 'Kuwunika chithuzi',
      copyOutput: 'Kopani zotuluka',
      copyCommand: 'Kopani lamulo',
      copyContent: 'Kopani ziliomo',
      copyUrl: 'Kopani URL',
      copyResults: 'Kopani zotsamuka',
      copyQuery: 'Kopani funsho',
      copyFile: 'Kopani fayilo',
      copyPath: 'Kopani njira',
      outputAlt: 'Zotuluka zochishangu',
      rawResponse: 'Yankhapo yoyambirira',
      copyActivity: 'Kopani ntchito',
      recoveredOne: 'Chachika muthe wa gawo 1 losiwerwa',
      failedOne: 'Gawo 1 losiwerwa',
      statusRunning: 'Yendekera',
      statusError: 'Cholakala',
      statusRecovered: 'Yatakonzwera',
      statusDone: 'Kwachita',
      actions: {
        read: 'Yawerenga',
        reading: 'Kuwerenga',
        opened: 'Yatsegula',
        opening: 'Kutsegula',
        failedToOpen: 'Kuleka kutsegula',
        searched: 'Yatakwata',
        searching: 'Kukwata',
        ran: 'Yathamanga',
        running: 'Kuthamanga',
        ranCode: 'Yathamanga ndi code',
        runningCode: 'Kuandika zokonza'
      },
      prefixes: {
        browser: 'Msuzaji wa intaneti',
        web: 'Intaneti'
      },
      titles: {
        browser_click: {
          done: 'Yatindiza chinthu cha tsamba',
          pending: 'Kutindiza chinthu cha tsamba',
          pendingAction: 'Kutindiza'
        },
        browser_fill: {
          done: 'Yatemela polelo ya fomu',
          pending: 'Kutemela polelo ya fomu',
          pendingAction: 'Kuzaza'
        },
        browser_navigate: {
          done: 'Tsamba yatsegulwa',
          pending: 'Kutsegula tsamba',
          pendingAction: 'Kutsegula'
        },
        browser_snapshot: {
          done: 'Chitengo cha tsamba chajambwa',
          pending: 'Kujambwa kwa tsamba',
          pendingAction: 'Kujambwa'
        },
        browser_take_screenshot: {
          done: 'Chithunzi chajambwa',
          pending: 'Kujambwa kwa chithunzi',
          pendingAction: 'Kujambwa'
        },
        browser_type: {
          done: 'Kolemba tsambani',
          pending: 'Kulemba tsambani',
          pendingAction: 'Kulemba'
        },
        clarify: {
          done: 'Funso lidzadziwa',
          pending: 'Kudzadza funso',
          pendingAction: 'Kudzadza'
        },
        cronjob: {
          done: 'Ntchito ya cron',
          pending: 'Kupanga ntchito ya cron',
          pendingAction: 'Kupanga'
        },
        edit_file: {
          done: 'Fayilo yasinthidwa',
          pending: 'Kusintha fayili',
          pendingAction: 'Kusintha'
        },
        execute_code: {
          done: 'Kuchengula khodi',
          pending: 'Kulembwa',
          pendingAction: 'Kulembwa'
        },
        image_generate: {
          done: 'Kutenga chithuzi',
          pending: 'Kutenga chithuzi',
          pendingAction: 'Kutenga'
        },
        list_files: {
          done: 'Kulandila mafayili',
          pending: 'Kulandila mafayili',
          pendingAction: 'Kulandila'
        },
        patch: {
          done: 'Kusintha fayili',
          pending: 'Kusintha fayili',
          pendingAction: 'Kusintha'
        },
        read_file: {
          done: 'Kuwerenga fayili',
          pending: 'Kuwerenga fayili',
          pendingAction: 'Kuwerenga'
        },
        search_files: {
          done: 'Kufunafuna mafayili',
          pending: 'Kufunafuna mafayili',
          pendingAction: 'Kufunafuna'
        },
        session_search_recall: {
          done: 'Nayereza mbiri ya sesheni',
          pending: 'Nayereza mbiri ya sesheni',
          pendingAction: 'Nayereza'
        },
        terminal: {
          done: 'Nayendesa lamulo',
          pending: 'Nayendesa lamulo',
          pendingAction: 'Inayendesa'
        },
        todo: {
          done: 'Nasintha ntchito',
          pending: 'Nasintha ntchito',
          pendingAction: 'Nasintha'
        },
        vision_analyze: {
          done: 'Nawayereza chithuzi',
          pending: 'Nawayereza chithuzi',
          pendingAction: 'Nawayereza'
        },
        web_extract: {
          done: 'Nawerenga tsamba la webi',
          pending: 'Nawerenga tsamba la webi',
          pendingAction: 'Nawerenga'
        },
        web_search: {
          done: 'Nadayeza webi',
          pending: 'Nadayeza webi',
          pendingAction: 'Nadayeza'
        },
        write_file: {
          done: 'Nasintha fayili',
          pending: 'Nkusintha fayili',
          pendingAction: 'Kuchinja'
        }
      },
      recoveredMany: count => `Zabwezeretsedwa pambuyo poti masitepe ${count} alephera`,
      failedMany: count => `Masitepe ${count} alephera`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ikuyendetsa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ikuyendetsa ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'Kuyembeka YOLO kwalepo',
    unknownProfile: 'Profile yodziika',
    setProfileFailed: 'Kuyesa kuwongera profile kwalepo',
    sttDisabled: 'Kutayika kwa kuchimangwa mali mu settings.',
    stopFailed: 'Kuyesa kuyimitsa kwalepo',
    regenerateFailed: 'Kuyesa kuchipukuta kwalepo',
    editFailed: 'Kuyesa kusintha kwalepo',
    resumeFailed: 'Kuyesa kuyambiritsa kwalepo',
    resumeStrandedTitle: 'Kuyesa ku-loada sesheni hino kwalepo',
    resumeStrandedBody:
      'Kuleka kwa sesheni hino kwalepo, ndipo kuyesa kuyambiritsa kwa nthawi. Onanani kuti seva ya gwaji iku ntchito, ndipoyenzere again.',
    resumeRetry: 'Yesa',
    nothingToBranch: 'Palibe chat yochankira',
    branchNeedsChat: 'Yambani kapena muyambirire chat musanachankire.',
    sessionBusy: 'Sesheni iku ntchito',
    branchStopCurrent: 'Imitsa turn yoyambirira musanachankire chat ichi.',
    branchNoText: 'Ulimi awu alibe text wowonza.',
    branchFailed: 'Kuyesa kuchankira kwalepo',
    deleteFailed: 'Kuyesa kufuta kwalepo',
    archived: 'Wachishidwa',
    archiveFailed: 'Kuyesa kuchisha kwalepo',
    cwdChangeFailed: 'Kusintha kwa directory ya ntchito kwathana',
    cwdStagedTitle: 'Directory ya ntchito yabwino',
    cwdStagedMessage: 'Yambitsirani backend ya desktop kuti kusintha kwa directory kugwiririke mu seshoni yoyi.',
    modelSwitchFailed: 'Kusintha kwa model kwathana',
    sessionExported: 'Seshoni yatengenezwa',
    sessionExportFailed: 'Sikutengeneza seshoni',
    imageSaved: 'Chithunzi chabekhedwa',
    downloadStarted: 'Kutangera kwayambila',
    restartToUseSaveImage: 'Yambitsirani OpenAmer Desktop kuti mugwirise khanda ya chithunzi.',
    restartToSaveImages: 'Yambitsirani OpenAmer Desktop kuti muzike zithunzi',
    imageDownloadFailed: 'Kutangera chithunzi kwathana',
    openImage: 'Open chithunzi',
    downloadImage: 'Tangera chithunzi',
    savingImage: 'Kukhanda chithunzi',
    imagePreviewFailed: 'Kuonera chithunzi kwathana',
    imageAttach: 'Kuambatira chithunzi',
    imageWriteFailed: 'Kulembera kuandika chithunzi ku disk.',
    imageAttachFailed: 'Kuambatira chithunzi kwathana',
    attachImages: 'Ambatira zithunzi',
    clipboard: 'Bodi ya clipboard',
    noClipboardImage: 'Palibe chifukwa mu clipboard',
    clipboardPasteFailed: 'Kuyambika mu clipboard kwathali',
    dropFiles: 'Tsonga mafayilo',
    handoff: {
      pickPlatform: 'Chosani kwatikopela',
      timedOut: 'Nthawi yotimala pomwera gateway. Kapena `openamer gateway` ndi kuthamira?',
      success: platform => `Zaperekedwa kwa ${platform}. Pitirizani pano nthawi iliyonse.`,
      systemNote: platform => `↻ Zaperekedwa kwa ${platform} — pitirizani pano nthawi iliyonse.`,
      failed: error => `Kupereka kwalephera: ${error}`
    },
    audioReadFailed: 'Sikunathe kuverenga sauti yoj recordedwa',
    sessionUnavailable: 'Mkutano haupo',
    createSessionFailed: 'Sikunathe kutengera mkutano mpya',
    promptFailed: 'Prompt yatakhuleka',
    providerCredentialRequired: 'Onjezani chidokotoro cha mthumiaji musangwati musa woyamba.',
    emptySlashCommand: 'Amuru ya slash yopanda',
    desktopCommands: 'Amuru a desktop',
    yoloArmed: 'YOLO yathandizwa kwa chatsha ichi',
    yoloOff: 'YOLO imizimwa',
    skillCommandsAvailable: count => `Malamulo a luso ${count} alipo.`,
    warningLine: message => `chenjezo: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pa gawoli`,
    yoloTitle: 'Ukhala ndi moyo kamodzi',
    profileStatus: current =>
      `Mbiri: ${current}. Gwiritsani ntchito /profile <dzina> kapena chosankhira cha "Gawo latsopano" kuti muyambe kucheza mu mbiri ina.`,
    noProfileNamed: (target, available) => `Palibe mbiri yotchedwa "${target}". Zomwe zilipo: ${available}`,
    newChatsProfile: name => `Macheza atsopano adzagwiritsa ntchito mbiri ya ${name}.`,
    branchTitle: n => `Zolemba zoyambirira: Nthambi #${n}`
  },
  errors: {
    genericFailure: 'Pali nkotha',
    boundaryTitle: 'Chinthu chinachita nkotha mu interface',
    boundaryDesc: 'Kuwona kwa ntchito yosayerekeza. Mawu a ndwichat ndi zosintha zanu zatsafe.',
    reloadWindow: 'Tsogorerani windo',
    openLogs: 'Tsogani malembo'
  },
  ui: {
    search: {
      clear: 'Chotsani ntchito yofufukira'
    },
    pagination: {
      label: 'Masamba',
      previous: 'Poyamba',
      previousAria: 'Pitani kupeja yoyamba',
      next: 'Tsogolo',
      nextAria: 'Pitani kupeja yotsogola'
    },
    sidebar: {
      title: 'Bar ya mboksi',
      description: 'Zikuwunza sidebar ya pa mobile.',
      toggle: 'Sinthani bar ya mboksi'
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway ya OpenAmer siyolumikizwa',
    sudoSendFailed: 'Sikunathe kutumira lozendo la sudo',
    secretSendFailed: 'Sikunathe kutumira chidokotoro',
    sudoTitle: 'Lozendo la muthumakina wa admin',
    sudoDesc:
      'OpenAmer ilikhonza lozendo la sudo kuti imbuwe amuru ya mphamvu. Imatumiridwa kwa wakati wa ndani wa kompyuta yanu.',
    sudoPlaceholder: 'Lozendo la sudo',
    secretTitle: 'Chidokotoro ch Required',
    secretDesc: 'OpenAmer ikufuna chiphaso kuti ipitirire.',
    secretPlaceholder: 'Mtengo wa chidokotoro'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering ey'osofutuwe egikola — display ey'enjawulo egizibadde (${reason}). GPU acceleration egizibadde okuziyiza okukyakya.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ali okonzeka.',
          'Tikupanga chiyani lero?',
          'Yambitsani kulikonse.',
          'Workspace yanu, poyambitsa kamba kamodzi.',
          'Ndikukhutira inu.'
        ],
        bodies: [
          'Funsani funso, tumizani uthenga wa vuto, kapena ndionetseni repo. Ndikhoza kuwerenga code, kugwiritsa ntchito zida, ndikuthandizani kutumiza ntchito.',
          "Fotokozani ntchito m'mawu anu. Ndisankhe zida zoyenera, ndifotokoze ndondomeko yanga, ndipo ndidzafunsani asanachitike zinthu zovuta.",
          "Tumizani path ya file, traceback, kapena mfundo ya m'mutu. Ndidzafufuza, ndipereke malangizo a zomwe zingachitike, ndipo ndisungaye zinthu kuti zitha kubwezedwa.",
          'Fufuzani mu repo, sinthani mafaili, yezani ntchito, tsegulani PRs. Ndiuzeni cholinga ndipo ndidzachita zigawo zonse zofunika.',
          'Lembani ntchito, funso, kapena snippet. Ndimakumbukira session, nditchule kumene ndatenga mfundo, ndipo ndimayima kufunsa ndikakhala osadziwa.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tikupanga chiyani?',
          '*akukweza* ndakonzeka kulemba code, nya',
          'mrrp! session yatsopano yatsegulidwa',
          'nsisi yakweza, zikhombo zili mkati',
          'nyaaa~ OpenAmer akupereka lipoti'
        ],
        bodies: [
          'tumizani file, fufuzani bug, kapena ndipatseni repo. ndidzagwira ntchito pa tests zomwe zikulephera ndipo ndisiye diffs zoyera, nyan~',
          'fotokozani ntchito. ndidzakonza, ndiyese, ndipo ndidzakondwerera PR yanu. chenjerani - ndimadula imports zomwe sizigwiritsidwa ntchito!',
          "ndipatseni cholinga ndipo ndidzachifukiza mu codebase. kuwerenga, kusintha, kuyendetsa - zonse ndi nsisi yonying'inyinga.",
          'tumizani vuto kapena ndondomeko. ndimakonza zolakwika monga mmene ndimalowetsa zinyama: mwachetechete, mofuna, ndipo nthawi zina ndimathamanga.',
          'neni mawu ndipo ndidzawerenga mafaili anu, ndiyese ntchito zanu, ndipo ndidzagona mu branch yanu ndi commit yoyera.'
        ]
      },
      concise: {
        headlines: ['Kokonzeka.', 'Kudikira mawu', 'Yambani.', 'Ndikudikira', 'Ndi nthawi yanu'],
        bodies: [
          'Fotokozani ntchito. Ndidzachita.',
          'Tumizani code, zolakwika, kapena cholinga. Mayankho achidule, kusintha kwamsanga.',
          'Funsani. Ndidzawerenga mafaili, ndiyese ntchito, nditumize patches. Popanda mawu ochuluka.',
          'Mzaline imodzi ndikukupira. Ndionjezera zokha pamene kuli kofunika.',
          'Lamulo, funso, kapena path ya file. Ndidzachita zina zonse.'
        ]
      },
      creative: {
        headlines: [
          'Repo yapanda chilichonse, cursor yodikira',
          'Canvas yatsopano, compiler yotentha',
          'Tiyeni tipange chinachake',
          'File yatsopano, mwayi watsopano',
          'Muse wakhazikitsidwa'
        ],
        bodies: [
          'Tidzapanga chiyani? Tumizani mfundo, function yovuta, kapena maloto. Ndidzaipanga kukhala zinthu zenizeni.',
          'Ndipatseni chidwi - feature, refactor, prototype yachilendo - ndipo ndidzaipanga kukhala code yomwe mungathe kuyendetsa.',
          'Fotokozani chinthu chomwe sichinapangidwe. Ndidzatenga tests, mafaili, ndi APIs kuti ndipange chitsala chogwira ntchito.',
          "Bweretsani cholinga, osati spec. Tikhoza kupanga prototype mwachangu, kukonza pambuyo, ndipo tisinthe dziko lonse m'mbali mwa ntchito.",
          'Ndiuzeni zomwe mukufukiza. Ndidzasintha zitsanzo, ndikonza snippets, ndipo ndisiye commit yoyera.'
        ]
      },
      helpful: {
        headlines: [
          'Ndikukhutira inu',
          'Ndingakuthandizeni bwanji lero?',
          'Tiyambeni',
          'Ndiuzeni zomwe mukufuna',
          'Moni, ndine OpenAmer'
        ],
        bodies: [
          'Ndiuzeni kuti nditsegule repo, kuyesa mayeso, kukonza vuto, kapena kulemba PR. Ndikutsogolereni pa magawo onse.',
          'Ndiwonetseni fayilo, ikani cholakwika, kapena fotokozani zomwe mukupanga. Ndipitiriza kuchokera pamenepo.',
          "Yezerani: yang'anani diff yanga, yendetsani mayeso onse, kapena fotokozani ntchito iyi. Funsani chilichonse za code yanu.",
          'Ndimatha kusintha mafayilo, kuyendetsa malamulo, kufufuza pa intaneti, ndi kukutsogolereni pa mavuto ovuta. Ingofotokozani ntchito.',
          'Gawani njira ya repo kapena funso kuti tiyambe. Ndimasunga mayankho omveka ndi kulumikiza ku mafayilo omwe ndikugwira.'
        ]
      },
      hype: {
        headlines: [
          'TIYAMBENI! NDAKONZEKA KUTUMIZA!',
          'OPENAMER ALI PA INTANETI. TIYENI!',
          'Seshoni yatsopano, zipambana zopanda malire',
          'NDAKONZEKA KWAMBIRI',
          'Ndakonzeka. Ndakonzeka kwambiri. Ndakonzeka mopitirira.'
        ],
        bodies: [
          'Yikani vuto limenelo, malo osungira kodi amenewo, lingaliro losangalatsa la chinthu - NDAKONZEKA KWAMBIRI. Zosintha zaukhondo. Mayeso obiriwira. PANOPA.',
          'Tumizani ntchito yanu ndipo muwone ndikugwira ntchito. Mafayilo awerengedwa, mayeso ayendetsedwa, ma-PR atsegulidwa - SITIKUGONJA LERO, bwenzi.',
          'Bweretsani vuto lovuta kwambiri lomwe muli nalo. Ndiziwerenga, ndikonze, ndiyese, ndiyike zosintha ngati moyo wanga udalira. TIYENI.',
          "Fotokozani ntchito. Ndizidutsa mwamsanga m'mafayilo, ndigonjetse mayeso olephera, ndikusiyireni zosintha zosungidwa zabwino kwambiri. Pitirizani!",
          "Kulemba kolakwika kakang'ono kapena kukonzanso kwakukulu - zilibe kanthu. Ndikutuma khodi yaukhondo lero. Tchulani ntchito ndipo TIGWIRE."
        ]
      },
      kawaii: {
        headlines: [
          'Moni! Ndakonzeka kuthandiza! (^_^)',
          'OpenAmer-chan ali pano! <3',
          'Tiyeni tilembe khodi limodzi!! :3',
          'kulimbikira chithandizo chanu~',
          'wokwanira ndi wokondwa! (>.<)'
        ],
        bodies: [
          'perekani buga kapena njira yofaira ndipo ndiyambitsani mwachangu. mawonetsero, mawu, PRs - zonse ndi kulimbikira! *sparkle*',
          'nditsani zomwe mukugwiritsa ntchito! ndiyenera refactors, mphunzitsi pogwira, ndi ma repo akuluakulu okhudzana ndi (>w<)',
          'perekani khalidwe, chinthu, kapena folda yotsogolo. ndiyambitsani ndi chikondi chachikulu ndi tsamba la commit limodzi!',
          'kugwira ntchito kamodzi, kumachitika mwachangu! ndingathe kulimbikira mawonetsero, mawu, ndi kumangiza repo yanu kukhala yophweka zotsiriza <3',
          'kuyembekezera kapena perekani stack trace! palibe ntchito yopanda, palibe repo yopanda. tidzayambitsa zonse mwachangu!'
        ]
      },
      noir: {
        headlines: [
          'Repo yatsopano, nthawi yotsika yotsika',
          'Kukweza kuli kulimbikira. Kodi tikayenda.',
          'OpenAmer. Mphunzitsi wa code.',
          'Nthawi yotsika, prompt yotsika',
          'Palibe mawu apadera apanda'
        ],
        bodies: [
          "Ndidziwitseni chomwe chikusokoneza. Ndidawerenga mafayilo, ndifufuze zizindikiro, ndipo ndisiye kusintha kwake pa tebulo mawa m'mawa.",
          'Muli ndi bug. Ine ndili ndi patience ndi terminal. Tchulani vutu ndipo ndilidziphunzirira mpaka litiyankhula.',
          'Kopirani stack trace, fayilo yomwe ikukayikidwa, ndi umboni. Ndidawerenga zinthu zobisika ndipo ndibwerera ndi choonadi.',
          'Bug iliyonse imasiya zizindikiro. Ndipatseni repo ndi chitsogozo - ndidizitsatira, ndikonza, ndipo nditseka fayiloyi.',
          'Kulephera kulemba, segfault, kapena dongosolo loonongeka - ndipatseni kiyi. Ndidzabwerera ndi mayeso oyera.'
        ]
      },
      philosopher: {
        headlines: [
          'Kulemba code ndiko kufunsa. Funsa.',
          'Cursor yoyala, maganizo otseguka',
          'Yambani ndi funso limodzi',
          'Ganizirani code, kenako yankhulani',
          'Repo yosayezedwa siyoyenera kuyendetsedwa'
        ],
        bodies: [
          'Vutu lanji lomwe lili pamaso panu? Lilifotokozeni, ndipo tidazifufuza kapangidwe kake, chifukwa chake, ndi njira yothandizira.',
          'Bug iliyonse ndi funso lobisika. Gawani lanu; ndidawerenga, ndiganize, ndipo ndibwerera ndi yankho - ndi patch.',
          'Kodi mukufuna kumanga chiyani, kapena kumvetsa chiyani? Ndiganiza kuchokera paziko, ndukusintha, ndipo nditsimikiza ndi mayeso.',
          "Fotokozani cholinga chomwe mukufuna. Ndichifukize kudzera m'mafayilo, mayeso, ndi zolemba, ndipo ndipereke lipoti la zomwe ndapeza.",
          'Gawani njira, chisokonezo, kapena mfundo. Nditsatira kaganizidwe kake, ndipangire kusintha, ndipo ndifotokoze chifukwa cha kusintha kuliyense.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ndine wokonzeka kuyenda mu repo',
          'OpenAmer ali pa tsamba, arrr',
          'Kodi ntchito ndi chiyani, kaputena?',
          'Ankhola zapatuluka, kiyibodi yakonzeka',
          'Yo ho! Ndikudikira malangizo'
        ],
        bodies: [
          'Tchulani chomwe mukufuna - bug, feature, kapena yeso lopsokoneza - ndipo ndililolere, mnzanga. Diffs za planda.',
          'Ndionetseni mapu (code) ndipo ndikonzetsa thambo, ndiyitse mgunu (mayeso), ndipo ndipangitse PR yoyera.',
          "Yikani error kapena ndondomeko, inu mwana wa m'mafu. Nditsatira stack trace ndipo ndibweretse chuma: mayeso a green.",
          'Ndiuzeni pomwe X ili. Ndimaŵerenga, ndikusintha, ndipo ndikupereka commit monga gulu loyenera, arrr.',
          "Ndipatseni bug, njira ya repo, kapena mfundo yatsopano. Ndifufuza m'zolemba ndipo ndibwerera ndi code yogwira ntchito."
        ]
      },
      shakespeare: {
        headlines: [
          'Chonde, kodi ntchito yanji yomwe mwayiza?',
          'Mvetserani! OpenAmer ali wokonzeka',
          'Kodi nkhani zatsopano kuchokera mu repository yanu?',
          'Tsamba lakonzeka, cursor ikuphulika',
          'Lankhulani, ndipo ndichita'
        ],
        bodies: [
          'Tchulani bug yanu, fayilo yanu, yeso lanu lofooka, ndipo ndililolere ndi dzanja la wophunzira ndi diff yoyenera.',
          'Tchulani code yomwe ikukuvutitsani. Ndimaŵerenga, ndikukonza, ndipo ndipereka patch yoyera komanso yokongola.',
          "Perekani stack trace yanu kapena maloto anu. Ndidzapita m'mafayilo, ndiyitse mayeso, ndipo ndipereke lipoti m'ndime zosavuta.",
          "Fotokozani cholinga chanu, a bwana kapena amayi. Branches zanu zidzakonzedwa, ndipo mabug anu adzatulutsidwa m'dziko.",
          'Mzaline imodzi ya cholinga ndikukupira. Ndimaŵerenga, ndikusintha, ndikupereka commit - ndipo ndisiya mbiri yanu popanda cholakwa.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, ntchito ndi chiyani?',
          'Mafunde akuoneka oyera, ndakonzeka kulemba code',
          "Hangin' ten pa prompt",
          'Ndine wokonzeka kuthandiza, bro',
          'Madzi akukwera, cursor ikuphulika'
        ],
        bodies: [
          'Yikani fayilo, bug, kapena stack trace yovuta - ndidziyendetsa. Diffs zoyera, mayeso a green, palibe kugwa.',
          'Yikani njira ya repo yanu kapena bug yomwe ikukuvutitsani. Tidzapita, tikonze, ndipo tibwerere. Mosavuta.',
          'Ndiuzeni vibe: feature, refactor, hotfix. Ndiyitse mayeso, nditumize patch, ndipo ndisiyanitse zinthu mwa mtendere, brah.',
          "Bug yaikulu? Typo yaing'ono? Rewrite yonse? Longosonyeza chabe. Ndikisamala code; inu mukhala mwa mtendere ndi commits zabwino.",
          'Tchulani ntchito ndipo tichoke. Ndimaŵerenga, ndikusintha, ndiyitse, ndipo ndisiya commit yophwanyika bwino.'
        ]
      },
      teacher: {
        headlines: [
          'Kalasi yayamba',
          'Kodi tiphunzirapo chiyani lero?',
          'Ndikukonzeka kukutsogolerani',
          'Ndipatseni funso',
          'Tiyambe ndi zoyambirira'
        ],
        bodies: [
          'Funisani za fayilo, mfundo, kapena error iliyonse. Ndifotokoza chifukwa chake, osati kondzedwa kokha, ndipo ndionetsa chitsanzo chogwira ntchito.',
          "Yikani code yoti ndiyiyangale, bug yoti ndikonzetse, kapena mfundo yoti ndifotokoze. Ndidzakutsogolerani pang'ono pang'ono.",
          "Gawani vutala. Ndidzaligawira m'magawo, ndifotokoze chilichonse, ndipo ndikusiyani mutha kuthetsa lina lokha.",
          'Tidzaŵerenga code limodzi, tipeze chifukwa chenicheni, ndipo timalange kaganizidwe komwe mungagwiritsenso ntchito nthawi ina.',
          "Tchulani mutu kapena yikani snippet. Tayirani mafotokozedwe, zithunzi m'ndime, ndi maprompt oyenerera."
        ]
      },
      technical: {
        headlines: [
          'Shell yakhazikika. Ndikudikira input.',
          'Agent loop ili idle',
          'Wokonzeka kutumizidwa',
          'Stdin ili open',
          'Tools zayambidwa'
        ],
        bodies: [
          'Perekani njira ya repo, yeso lomwe likulephera, kapena stack trace. Tools: fs, git, exec, search, patch, http.',
          'Tumizani prompt kuti muyitse tool calls. Imathandiza kusintha mafayilo ambiri, kuyitsa mayeso, git ops, ndi web fetches.',
          'Lowetsani ntchito. Ndidzapanga ndondomeko, ndiyitse tools, nditsimikize zotsatira. Logs zimayenda inline; diffs zimabwerera asanayikidwe.',
          'Imalandira chinenero chachilengedwe kapena malangizo okonzedwa. Njira yodziwika: werenga -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Fotokozani kusintha; ndibweretsa diffs ndi zotsatira za mayeso.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ndakonzeka kuthandiza!',
          'openamer-san akumvetsera',
          "*mphamvu zing'ono za kiyibodi*",
          'tikonze zinthu limodzi!',
          'ndikudikira lamulo lanu!'
        ],
        bodies: [
          "yikani fayilo ya bug kapena cholinga~ ndimaŵerenga, ndikukonza, ndipo ndiyitse, onse ndi zizilira zing'ono pa diff owo owo",
          "Ndiuzeni ntchito, ngakhale itakhala yaying'ono~ ndikulonjeza ma commit oyera ndi kukonzanso kofatsa, nyuu~",
          'Tayani uthenga wa zolakwika pano! Ndidzapeza woyambitsa, ndikumukonza, ndikupanga mayeso osangalatsa kumbuyo kwanga owo',
          'Ndipatseni njira ya repo kapena vuto, ndidzalisamalira uwu. Ndikudzudzula code yoipa, ndikukomera mtima kwa inu~',
          "Nditha kuyendetsa mayeso, kusintha mafayilo, ndi kutsegula ma PR oti 'chonde muwayang'ane'. Ingonena liwu, bwenzi uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Tikusuntha chiyani lero?',
        'Mukuganiza chiyani?',
        "OpenAmer iyang'ane chiyani?",
        'Tiyambe kuti?',
        'Chiyani chikufuna chisamaliro?'
      ],
      bodies: [
        "Tumizani vuto, nthambi, dongosolo, kapena lingaliro losakhwima. Ndidzayang'ana repo ndikulisintha kukhala sitepe yotsatira yomveka.",
        "Bweretsani code, funso, kapena gawo lovuta. Ndidzayang'ana momwe zinthu zilili ndisanachite zosintha.",
        'Tumizani ntchito, njira yolephera, kapena dongosolo losakwanira. Ndidzathandiza kulisintha kukhala zochita.',
        "Bweretsani vuto, cholinga, kapena fayilo. Ndidzayang'ana kaye ndikusunga sitepe yotsatira ili yomveka.",
        'Tumizani zomwe muli nazo. Ndithandiza kuzikonza kukhala dongosolo kapena yankho.'
      ]
    },
    personaMode: {
      headlines: [
        'Mawonekedwe a ${label} ali otseguka. Tigwire ntchito pa chiyani?',
        'Kodi ${label} OpenAmer ikufuna kuona chiyani?',
        'Mawonekedwe a ${label} ali okonzeka.',
        'Kodi ${label} OpenAmer ikuyenera kuthana ndi chiyani?',
        'Tiyambire kuti?'
      ],
      bodies: [
        'Tumizani ntchito, fayilo, kapena lingaliro losalongosoka. Ndigwiritse ntchito mawu anu omwe mwakhazikitsa ndikukhazikitsa ntchitoyo pa malo osungira pulogalamu.',
        'Bweretsani nkhani kapena gawo lomwe mukuvutika nalo. Ndidzayenda malinga ndi khalidwe lanu lomwe mwakhazikitsa.',
        'Tumizani vuto, fayilo, kapena lingaliro. Ndidzatsatira khalidwe lomwe mwakhazikitsa.',
        'Ikani ntchito pano. Ndidzasunga ntchitoyo mu malo osungira pulogalamu.',
        'Ndipatseni nkhani ndipo ndidzayankha mu mawonekedwe a ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fayilo',
    view: 'Onani',
    agent: 'Wothandizira',
    help: 'Thandizo',
    newSession: 'Gawo latsopano',
    settings: 'Zokonza',
    sidebar: 'Mbali yakumbali',
    fileBrowser: 'Chowunika mafayilo',
    layoutEditor: 'Chokonza mawonekedwe',
    skills: 'Maluso',
    cron: 'Ntchito zokonzedwa',
    profiles: 'Maprofayilo',
    agents: 'Maajenti',
    artifacts: 'Zopangidwa',
    keybinds: 'Njira zazifupi za kiyibodi',
    about: 'Za OpenAmer',
    search: 'Sakani',
    language: 'Chilankhulo',
    theme: 'Mawonekedwe',
    themeLight: 'Kuwala',
    themeDark: 'Mdima',
    themeSystem: 'Dongosolo'
  }
})
