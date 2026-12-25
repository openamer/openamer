import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// cr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const cr = defineLocale({
  common: {
    apply: 'âpacihtâ',
    back: 'kîwê',
    save: 'kanawêyihtam',
    saving: 'kanawêyihtam…',
    cancel: 'pôni',
    change: 'ayawê',
    choose: 'nôcih',
    clear: 'kâhcitin',
    close: 'kipaha',
    collapse: 'kîpê',
    confirm: 'tapwêtam',
    connect: 'nakiskâ',
    connecting: 'nakiskâ…',
    continue: 'mêkwâc',
    copied: 'kî-mâmawinikê',
    copy: 'mâmawinikê',
    copyFailed: 'nama kî-mâmawinikê',
    delete: 'kâhcitin',
    docs: 'masinahikana',
    done: 'kîsi',
    error: 'Mamāhtāwin',
    expand: 'Pāskitā',
    failed: 'Namōya kīsihtāw',
    formatJson: 'Isihtā JSON',
    free: 'Têpiyâk',
    loading: 'Pē-āyāw…',
    notSet: 'Namōya astāw',
    refresh: 'Oskāyihk',
    remove: 'Mācihtā',
    replace: 'Kīhtwām astā',
    retry: 'Kīhtwām kīsihtā',
    run: 'Pimipahtā',
    send: 'Pēhtwā',
    set: 'Astā',
    skip: 'Kwāskwēyihtam',
    update: 'Oskāyihk',
    on: 'Yōhki',
    off: 'Kipahā',
    tryHint: term => `Pokušaj “${term}”`
  },
  fileMenu: {
    revealFinder: 'Wāpātā Finder',
    revealExplorer: 'Wāpātā File Explorer',
    revealFileManager: 'Ohāhta kā-ayāt masinahikanaskiy',
    revealInSidebar: 'Wāpahtah masinahikan-mistikihk',
    copyPath: 'Kipaham meskanaw',
    copyRelativePath: 'Kipaham pēyakwan meskanaw',
    rename: 'Āyisiyihkāson…',
    delete: 'Nashwā',
    renameTitle: 'Āyisiyihkāson',
    renameLabel: 'Oskāyi isiyihkāson',
    deleteBody: 'Ka-āspīpayi nashwākēwinihk — kīkī-ki-isi-kīwē-āpacihtān.',
    pathCopied: 'Kipahcikātēw meskanaw',
    deleteTitle: name => `Izbriši ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop kīhci-ayāw',
    steps: {
      connectingGateway: 'Kā-spayik pimātisiw āpacihcikān iskwāhtēm',
      loadingSettings: 'Kā-pē-isi-āpacihcikātēk OpenAmer isi-āpacihcikēwina',
      loadingSessions: 'Kā-pē-isi-āpacihcikātēk oskāyi māmawācihcikēwina',
      startingDesktopConnection: 'Kā-mācihcikātēk āpacihcikān itōhtēwin',
      startingOpenAmerDesktop: 'Kā-mācihcikātēk OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer kōhtāwī-pimipayiwin kī-pōni-pimipayiw.',
      backgroundExitedDuringStartup: 'OpenAmer kōhtāwī-pimipayiwin kī-pōni-pimipayiw kā-mācihcikātēk.',
      backendStopped: 'Kōhtāwī-āpacihcikēwin kī-pōni-pimipayiw.',
      desktopBootFailed: 'Āpacihcikān mācihcikēwin kī-nōhtē-pōni-pimipayiw.',
      gatewayConnectionLost: 'Wanikē itōhtēwin kīhci-pimohtēwinihk',
      gatewaySignInRequired: 'Kīhci-pimohtēwin: pīhtokēwin kīcihtāw',
      ipcBridgeUnavailable: 'Namōya ayāw Desktop IPC kīhci-pimohtēwin.'
    },
    failure: {
      title: 'Namōya kī-mācihtāw OpenAmer',
      description:
        'Kīhci-pimohtēwin kā-pimācihtāk namōya kī-mācihtāw. Kīhtwām kīkway ōta kā-mēkihtāk. Namōya ōta kā-wanihikēk kī-māmasinahikana ēkwa kī-kiskēyihtamowina.',
      remoteTitle: 'Wāhyaw kīhci-pimohtēwin: pīhtokēwin kīcihtāw',
      remoteDescription:
        'Kīsi-pīhtokēwin wāhyaw kīhci-pimohtēwinihk. Kīhtwām pīhtokē kīhtwām itōhtēwin. Namōya ōta kā-wanihikēk kī-māmasinahikana ēkwa kī-kiskēyihtamowina.',
      retry: 'Kīhtwām',
      repairInstall: 'Mēkihtā asotēwin',
      useLocalGateway: 'Apacihtā ōtē kīhci-pimohtēwin',
      gatewaySettings: 'Kīhci-pimohtēwin kiskēyihtamowina',
      back: 'Kīwē',
      openLogs: 'Pakwāstahk māmasinahikana',
      repairHint: 'Mēkihtā kīhtwām mācihtāw asotēwin; kīhtwām kīkway kā-isi-mācihtāk, kīhtwām nanātohk kīkway.',
      signOutAndSignIn: 'Pōni-pīhtokē ēkwa kīhtwām pīhtokē',
      remoteFailureHint:
        'Kīkihtēyihtēn kīhci-pimohtēwin URL ēkwa pīhtokēwin Kīhci-pimohtēwin kiskēyihtamowinihk, ēkāya kīwē apacihtā ōtē kīhci-pimohtēwin.',
      hideRecentLogs: 'Kākēpēhtahk kēkāc māmasinahikana',
      showRecentLogs: 'Wāpatahk kēkāc māmasinahikana',
      signedInTitle: 'Kīsi-pīhtokē',
      signedInMessage: 'Kīhtwām itōhtēwin wāhyaw kīhci-pimohtēwinihk…',
      signInIncompleteTitle: 'Pīhtokēwin namōya kisīhkīhtam',
      signInIncompleteMessage: 'Kīkipaham pīhtokēwin pāsikōwin, namōya kī-kisīhkīhtam kiskēyihtamowin.',
      signInFailed: 'Pīhtokēwin kī-māyātisi',
      signInToRemoteGateway: 'Pīhtokē wāh-iskwēwin',
      identityProvider: 'kī-kiskēyihtamowin kā-nātamawēt',
      remoteSignInHint: signInLabel =>
        `Odjavi se iz spremljene udaljene sesije preglednika, zatim otvara ${signInLabel}. Koristite lokalni gateway za prebacivanje na ugrađeni backend umjesto toga.`,
      signInWithProvider: provider => `Prijavite se s ${provider}`
    },
    desktopBootFailedWithMessage: message => `Pokretanje radne površine nije uspjelo: ${message}`
  },
  notifications: {
    region: 'Kiskēyihtamowina',
    hide: 'Kāsihtā',
    show: 'Wāpahtah',
    clearAll: 'Kīsihtā kahkiyaw',
    dismiss: 'Kāsihtā kiskēyihtamowin',
    details: 'Kīkī-kiskēyihtamowin',
    copyDetail: 'Mamihcim kīkī-kiskēyihtamowin',
    copyDetailFailed: 'Namōya kī-mamihcim kiskēyihtamowin',
    backendOutOfDateTitle: 'Backend kī-kīkī',
    backendOutOfDateMessage:
      'Kī-OpenAmer backend kī-kīkī nawac ēta ōma desktop build ēkwa namōya kīkway kī-isi-pēhtākwan. Kīkī-āyācikē.',
    installMethodUnsupportedTitle: 'Namōya kī-isi-pēhtākwan kī-āyācikēwin',
    updateOpenAmer: 'Kīkī-āyācikē OpenAmer',
    updateReadyTitle: 'Kīkī-āyācikēwin kī-kisīhkīhtam',
    seeWhatsNew: 'Wāpahtah kīkway kī-ositōhkātēk',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT kī-nātamawēw ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs kī-kwayātawēw API key (401).',
      gatewayAuthFailed: 'Gateway kī-pōni kīhkēyihtamowin — kīhkinōtēn API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend kī-kwayātawēw anima kakwēcimowin (405 Method Not Allowed). Kakwēcihkan kī-mācihtātan OpenAmer Desktop.',
      microphonePermission: 'Microphone kī-kwayātawēw kīhkēyihtamowin.',
      openaiRejectedApiKey: 'OpenAI kī-kwayātawēw API key.',
      openaiTtsNeedsKey: 'OpenAI TTS kīhkinōtēw VOICE_TOOLS_OPENAI_KEY kamāc OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Kīhkinōtēhkan speech-to-text kī-āpatahk voice mode.',
      couldNotStartSession: 'Namōya kī-mācihtākwan voice session.',
      microphoneAccessDenied: 'Microphone kī-kwayātawēw kī-pahkēhtamowin.',
      microphoneConstraintsUnsupported: 'Namōya kī-nanātohkamāk Microphone constraints ōma atoskēwin.',
      microphoneFailed: 'Microphone kī-pōni.',
      microphoneInUse: 'Microphone mēkwāc kī-āpatahk kōta app.',
      microphonePermissionDenied: 'Microphone kī-kwayātawēw kīhkēyihtamowin.',
      microphoneStartFailed: 'Namōya kī-mācihtākwan microphone recording.',
      microphoneUnsupported: 'Ōma runtime namōya kī-nanātohkamāk microphone recording.',
      noMicrophone: 'Namōya kī-miskāw microphone.',
      noSpeechDetected: 'Namōya kī-pēhtākwan pīkiskwēwin.',
      playbackFailed: 'Voice playback kī-pōni.',
      recordingFailed: 'Voice recording kī-pōni.',
      transcriptionFailed: 'Voice transcription kī-pōni.',
      transcriptionUnavailable: 'Namôya mêkwâc pîkiskwêwin masinahikêwin.',
      tryRecordingAgain: 'Kîhtwâm kakêskihkêmohkan.',
      unavailable: 'Namôya pîkiskwêwin.'
    },
    native: {
      approvalTitle: 'Miywâsin kâ-ayâk.',
      approveAction: 'Miywâsin.',
      rejectAction: 'Namôya miywâsin.',
      inputTitle: 'Kîkway kâ-masinahikêk.',
      inputBody: 'OpenAmer pêhon kâ-âcimoyan.',
      turnDoneTitle: 'OpenAmer kî-kîsihtâw.',
      turnDoneBody: 'Kî-kîsihtâw kâ-âcimohk.',
      turnErrorTitle: 'Namôya kî-kaskihtâw.',
      backgroundDoneTitle: 'Kî-kîsihtâw kâ-pimâcihoyêk.',
      backgroundFailedTitle: 'Namôya kî-kaskihtâw kâ-pimâcihoyêk.',
      creditsTitle: 'Acihtâwin.'
    },
    more: count => `${count} više ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Dostupno ${count} nova izmjena${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'Namôya OpenAmer acihtâwin.',
    fallbackMessage: 'Namôya acihtâwin kâ-masinahikêk. Môskine acihtâwin kîhtwâm.',
    openBilling: 'Yîkwan môniyâw masinahikewin.',
    addCredits: 'Môskine acihtâwin.',
    dismiss: 'Pôni.',
    titleProvider: provider => `Nema kredita — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Kâsihtâ kâ-âsitêk.',
    showSidebar: 'Wāpahitā pakitaskīwin',
    search: 'Nānātawāpahtam',
    searchTitle: 'Nānātawāpahtam nīkānīwina, wāpahtamowina, ēkwa itōtamowina',
    swapSidebarSides: 'Mēskōtā pakitaskīwin askīwa',
    swapSidebarSidesTitle: 'Mēskōtā nīkānīwina ēkwa masinahikan nānātawāpahtam askīwa',
    hideRightSidebar: 'Kākīpē kīsihtē pakitaskīwin',
    showRightSidebar: 'Wāpahitā kīsihtē pakitaskīwin',
    muteHaptics: 'Mōcikīw sākwēwin',
    unmuteHaptics: 'Pīkiskwē sākwēwin',
    openSettings: 'Yōhtēn kā-isi-āpacihkēwin',
    openStarmap: 'Yōhtēn kiskēyihtamowin masinahikan',
    openKeybinds: 'Masinahikēsikēwin kinwēsiwina',
    layoutEditor: 'Itāpiwin masinahikēwin',
    layoutEditorTitle: 'Kihtowâw kiyowihikani — ⌘-click nisâkaw kihtowâw',
    minimize: 'Apahkihtâw',
    maximize: 'Misâhtâw',
    closeWindow: 'Kipaham'
  },
  keybinds: {
    title: 'Masinahikēsikēwin kinwēsiwina',
    search: 'Nānātawāpahtam kinwēsiwina…',
    rebind: 'Mēskōtā',
    reset: 'Mīna mācihtā kā-isi-pēyak',
    resetAll: 'Mīna mācihtā kahkiyaw',
    pressKey: 'Apihkē masinahikēwin…',
    set: 'ashtâ',
    categories: {
      composer: 'Masinahikê',
      profiles: 'Awiyasiwêwin',
      session: 'Mâmawinitowin',
      navigation: 'Pimipayiwewin',
      view: 'Wâpahtam'
    },
    actions: {
      'keybinds.openPanel': 'Yawê masinahikanâpisk naskweyihtamowin',
      'nav.commandPalette': 'Yawê itôtamowin masinahikanis',
      'nav.commandCenter': 'Yawê itôtamowin kîhkân',
      'nav.settings': 'Yawê ashtâwin',
      'nav.profiles': 'Yawê awiyasiwêwin',
      'nav.skills': 'Yawê kiskêyihtamowin',
      'nav.messaging': 'Yawê kiskwêwin',
      'nav.artifacts': 'Yawê kâ-ôhcitôtêk',
      'nav.cron': 'Yawê kâ-ashtâyahk itôtamowin',
      'nav.agents': 'Yawê nâkatawêyak',
      'session.new': 'Ôska mâmawinitowin',
      'session.newTab': 'Ôska mâmawinitowin masinahikanis',
      'session.newWindow': 'Ôska wâsêyâhk',
      'session.next': 'Nîkân mâmawinitowin',
      'session.prev': 'Kâyâs mâmawinitowin',
      'session.slot.1': 'Âsôhkamâkê mêkwâc mâmawinitowin 1',
      'session.slot.2': 'Âsôhkamâkê mêkwâc mâmawinitowin 2',
      'session.slot.3': 'Âsôhkamâkê mêkwâc mâmawinitowin 3',
      'session.slot.4': 'Âsôhkamâkê mêkwâc mâmawinitowin 4',
      'session.slot.5': 'Âsôhkamâkê mêkwâc mâmawinitowin 5',
      'session.slot.6': 'Âsôhkamâkê mêkwâc mâmawinitowin 6',
      'session.slot.7': 'Âsôhkamâkê mêkwâc mâmawinitowin 7',
      'session.slot.8': 'Âsôhkamâkê mêkwâc mâmawinitowin 8',
      'session.slot.9': 'Âsôhkamâkê mêkwâc mâmawinitowin 9',
      'session.focusSearch': 'Nâtawâpahtam mâmawinitowina',
      'session.togglePin': 'Kakwêcihcikê / matwê-kakwêcihcikê mêkwâc mâmawinitowin',
      'workspace.newWorktree': 'Oshki atoskêwin-mistik',
      'composer.focus': 'Nâkatam masinahikew',
      'composer.modelPicker': 'Pakwâstam itâpihk-kakwêcikêwin',
      'composer.voice': 'Mâci / kipaha itwêwin-kîkêstamowin',
      'view.toggleSidebar': 'Kîsihtâ mâmawinitowin-asici',
      'view.toggleRightSidebar': 'Kîsihtâ masinahikan-nâtawâpahtam',
      'view.toggleReview': 'Kîsihtâ kîkêstamowin-pâs',
      'view.showFiles': 'Wâpahtam masinahikan-nâtawâpahtam',
      'view.showTerminal': 'Āyāwē tērminal',
      'view.newTerminal': 'Oskāyi tērminal',
      'view.nextTerminal': 'Nīkān tērminal',
      'view.prevTerminal': 'Kī-tērminal',
      'view.closeTerminal': 'Kipaham tērminal',
      'view.terminalSelection': 'Pēhtam tērminal kā-masinahikēt',
      'view.closeTab': 'Kipaham tēp',
      'view.reopenTab': 'Yōhtēn kā-kipahikātēk tēp',
      'view.flipPanes': 'Āyāwē sidebar itē',
      'appearance.toggleMode': 'Āyāwē wāpahk / tipiskāw',
      'profile.default': 'Āyāwē kā-nakāstēk profile',
      'profile.switch.1': 'Āyāwē profile 1',
      'profile.switch.2': 'Āyāwē profile 2',
      'profile.switch.3': 'Āyāwē profile 3',
      'profile.switch.4': 'Āyāwē profile 4',
      'profile.switch.5': 'Āyāwē profile 5',
      'profile.switch.6': 'Āyāwē profile 6',
      'profile.switch.7': 'Āyāwē profile 7',
      'profile.switch.8': 'Āyāwē profile 8',
      'profile.switch.9': 'Āyāwē profile 9',
      'profile.switch.10': 'Āskawē pōpāy 10',
      'profile.switch.11': 'Āskawē pōpāy 11',
      'profile.switch.12': 'Āskawē pōpāy 12',
      'profile.switch.13': 'Āskawē pōpāy 13',
      'profile.switch.14': 'Āskawē pōpāy 14',
      'profile.switch.15': 'Āskawē pōpāy 15',
      'profile.switch.16': 'Āskawē pōpāy 16',
      'profile.switch.17': 'Āskawē pōpāy 17',
      'profile.switch.18': 'Āskawē pōpāy 18',
      'profile.next': 'Nīkān pōpāy',
      'profile.prev': 'Otāskō pōpāy',
      'profile.toggleAll': 'Āskawē kahkiyaw pōpāy wāpahtamowin',
      'profile.create': 'Osihtā pōpāy',
      'composer.send': 'Pēhtam ācimowin',
      'composer.newline': 'Pēhtam mēskanaw',
      'composer.steer': 'Kīkway pimipahtākēwin',
      'composer.queue': 'Āpacihtā ācimowin',
      'composer.sendQueued': 'Pēhtam nīkān ācimowin',
      'composer.mention': 'Wāpahtam masinahikan, masinahikanēkin, URLs',
      'composer.slash': 'Slash itotamowin masinahikan',
      'composer.help': 'Kisiskāci-wīcihitowin',
      'composer.history': 'Pimipayin popowēr / ācimowin',
      'composer.cancel': 'Kipah popowēr · pōni pimipayin'
    },
    subtitle: open => `Kliknite prečac za ponovno vezivanje · ${open} ponovno otvara ovaj panel.`,
    conflictWith: label => `Također vezano uz “${label}”`
  },
  language: {
    label: 'Pīkiskwēwin',
    description: 'Nākatēyihtam pīkiskwēwin kā-āpatahk',
    saving: 'Pīkiskwēwin kā-mākwahk…',
    saveError: 'Pīkiskwēwin kī-pōni-āyākwan',
    switchTo: 'Āyākwan pīkiskwēwin',
    searchPlaceholder: 'Nānātawāpahkē pīkiskwēwina…',
    noResults: 'Namōya pīkiskwēwina kī-miskawin'
  },
  settings: {
    closeSettings: 'Kipah ihtāwinisa',
    exportConfig: 'Itōtam ihtāwinisa',
    importConfig: 'Pēhtāw ihtāwinisa',
    resetToDefaults: 'Rīset ihtāwinisa',
    resetConfirm: 'Rīset kahkiyaw ihtāwinisa OpenAmer kā-āpatahk?',
    exportFailed: 'Itōtam kī-pōni',
    resetFailed: 'Rīset kī-pōni',
    nav: {
      providers: 'Wīcihākēwak',
      providerAccounts: 'Akōntak',
      providerApiKeys: 'API kīskēwinisa',
      providerCustomEndpoints: 'Kā-nōtēyihtamihk kā-itohtēwina',
      gateway: 'Kā-pēhtamākēwin',
      apiKeys: 'Ayinikēwina ikwa spihtōwina',
      keybinds: 'Māmawōhitowina',
      keysTools: 'Ayinikēwina',
      keysSettings: 'Kā-isihtākwanihk',
      archivedChats: 'Kā-kihtēyihtamihk kakēskimowina',
      about: 'Kiskēyihtamowin',
      billing: 'Akihkēwin',
      notifications: 'Kiskēyihtamowina',
      plugins: 'Plākina',
      mcp: 'MCP',
      groups: {
        chat: 'ᑫᐄᐑ ᒫᓂᑐᐤ',
        connect: 'ᐄᐑᐑ ᐑᐄᐑ',
        behavior: 'ᐊᓂᐄᐑ',
        surface: 'ᐄᐑᐑ ᐄᐑ',
        system: 'ᐄᐑᐑ'
      },
      appearanceViews: {
        display: 'ᐄᐑᐑ ᐄᐑ',
        language: 'ᐄᐑᐑ',
        pet: 'ᐄᐑᐑ ᐄᐑ',
        theme: 'ᐄᐑᐑ'
      },
      modelViews: {
        main: 'ᐄᐑᐑ ᐄᐑ',
        fallback: 'ᐄᐑᐑ ᐄᐑ',
        auxiliary: 'ᐄᐑᐑ ᐄᐑ',
        subagents: 'ᐄᐑᐑ',
        moa: 'ᐄᐑᐑ ᐄᐑ'
      }
    },
    plugins: {
      empty: 'Namôya kî-ashtâw desktop pluginan.',
      kinds: {
        bundled: 'mâmaw-asihtâw',
        disk: 'diskihk',
        runtime: 'pimipayiwin'
      },
      title: 'Māsinahtōwin plākina',
      blurb:
        'UI kā-akotēkēcikētēki ōma app — kā-kī-akotēkēcikētēk, ēkwa kā-ahpēhtahk desktop-plugins kīkināhk (kīspin OpenAmer kā-masinahahk). Kā-ksihtākwanihkēk plākin kā-pōni-pēhtamākēk; kā-kihtēyihtamihk kā-pōni-isihtākwanihk.',
      openFolder: 'Yōhtē plākin kīkināhk',
      rescan: 'Kīhtwām nātamākē',
      reveal: 'Wāpahtahkē masinahikana kā-nātamākē',
      enable: 'Āpacihtā',
      disable: 'Pōni-āpacihtā',
      failed: 'Kā-mācihtākwan',
      count: n => `${n} instaliran`,
      manage: 'ᓂᐦᑖ ᐊᑕᐦᑖ ᐱᓂᐦᑕ'
    },
    notifications: {
      title: 'Kiskinohamâkewinan',
      intro:
        'Desktop kiskinohamâkewinan, pêkon ohci in-app toasts. Ôki device-local — awiyak computer kîkway isihtâwinan.',
      enableAll: 'Kiskinohamâkewinan kî-isihtâ',
      enableAllDesc: 'Kihci-ispîhcâwik. Kî-piponahk ôma, namôya kiskinohamâkewinan.',
      focusedHint: 'Kiskinohamâkewinan piko pimipayiw kîspin OpenAmer backgroundihk.',
      kinds: {
        approval: {
          label: 'Itwêwin kîkway',
          description: 'Command kî-pêhon: kî-itwê kîspin kî-pêkonahk.'
        },
        input: {
          label: 'Kîkway kî-ayâw',
          description: 'OpenAmer kî-nakiskawêm; kîkway password kîspin secret.'
        },
        turnDone: {
          label: 'Nakiskawêwin kî-kîsihtâw',
          description: 'Âcimowin kî-kîsihtâw kîspin OpenAmer backgroundihk.'
        },
        turnError: {
          label: 'Âcimowin kî-pônipayiw',
          description: 'Âcimowin kî-kîsihtâw kîkway error.'
        },
        backgroundDone: {
          label: 'Background task kî-kîsihtâw',
          description: 'Terminal command backgroundihk kî-kîsihtâw.'
        },
        credits: {
          label: 'Credit kiskinohamâkewinan',
          description: 'Kredit kâ-isi-kaskêyihtamân kîsi-pâhpiw kamâc kîsi-kîkwêhôw.'
        }
      },
      test: 'Ayinam kocîhcikêwin kiskêyihcikêwin',
      testTitle: 'OpenAmer',
      testBody: 'Miyo-pimâtisiwak kiskêyihcikêwina.',
      testSent:
        'Kocîhcikêwin ayinamâkwan. Kîspin namôya kîkway wâpahtamân, nânâtamaw OS kiskêyihcikêwin wîcihêwin êkwa Focus/Do Not Disturb.',
      testUnsupported: 'Namôya wîcihêw ôma sistêm kihci-kiskêyihcikêwina.',
      completionSoundTitle: 'Kîsihtâwin pêhowin',
      completionSoundDesc: 'Pêhowin kîspin agent kîsihtâw. Nânâtamaw kîkway kâ-isi-pêhowahk êkwa nânâpahtam ôta.',
      completionSoundPreview: 'Nânâpahtam'
    },
    searchPlaceholder: {
      keys: 'Nānātawāpahta API keys...',
      mcp: 'Nānātawāpahta MCP servers...',
      sessions: 'Nānātawāpahta kā-kī-pīkonikātēki sessions...',
      about: 'Kîkway ôma OpenAmer paskwâwi-atoskêwin',
      config: 'Nânâtamaw ispîhcikewina...',
      gateway: 'Gateway kaskêyihtamowin...'
    },
    modeOptions: {
      light: {
        label: 'Wāpāyē',
        description: 'Wāpāyē desktop kīkwaya'
      },
      dark: {
        label: 'Tipiskāw',
        description: 'Kā-nākātēk wāpāyēwin kā-āpacihtāyan'
      },
      system: {
        label: 'Sistēm',
        description: 'Pimipayihta OS isihcikēwin'
      }
    },
    appearance: {
      title: 'Isihcikēwin',
      intro:
        'Ēwakōna desktop-ēha kā-isi-wāpahtahkēcik. Mode kīkway kā-isi-wāpāyēk; theme kīkway kā-isi-itēyihtamihk accent palette ēkwa chat surface styling.',
      colorMode: 'Itēwin Mode',
      colorModeDesc: 'Nānātawāpahta pēyakwan mode āhpo kīkway OpenAmer pimipayihtāk sistēm isihcikēwin.',
      toolViewTitle: 'Tool Call Wāpahtam',
      toolViewDesc: 'Kā-āpacihkēwin kākīsimōw raw tool payloads; Kā-kiskēyihtamihk wāpahtam kīspin input/output.',
      uiScaleTitle: 'UI kā-isi-miyāskisihk',
      translucencyTitle: 'Window kā-pāskāyihk',
      translucencyDesc: 'Wāpahta kī desktop kā-pāskāyihk window. macOS ēkwa Windows ēha.',
      backdropTitle: 'Chat kā-isi-wāpahtahkēcik',
      backdropDesc: 'Kā-nākātēk statue image kā-pimipayihtāk kā-kīkītot.',
      pet: {
        intro:
          'Kî-ayâw pimiskâw petdex mascot ê-pimipayit ôma app ohci, ê-itôtahk OpenAmer — ê-pimipahtât kîkwaya ê-itôtamihk, ê-mâmaskâtêk kî-ispayik, ê-mawimoscik mâyâc-ispayik.',
        restartHint:
          'Pêts kî-ispayin kî-mâcî — app ê-pimipahtât kî-mâcî êsa ôma kîkway kî-ahkamihtâw. Kîsi mîna kî-ohci-mâcî OpenAmer, mîna kî-pîhtâw ôta.',
        on: 'Kîhci',
        off: 'Kîsi',
        scaleTitle: 'Kîkway ê-itakihtêk',
        scaleDesc: 'Mîna isihtâ pimipayit mascot. Kî-ispayin kahkiyaw ôma.',
        roamTitle: 'Pimiskâ',
        roamDesc: 'Pêt pimiskâtê pâskâcikan kî-ayâw kî-ispayik.',
        chooseTitle: 'Nawasôn pêt',
        chooseDesc: 'Nawasônam kî-ahkamihtâw (kîspin kî-ayâw) mîna kî-isîhkâtêw.',
        searchPlaceholder: 'Nâtawâpahta pêts…',
        unreachable:
          'Namôya kî-kaskitâw petdex gallery. Kî-nâtawâpahta kî-itohtêwin mîna kî-ohci-mâcî ôma masinahikan.',
        installedTag: 'Kî-ahkamihtâw',
        generatedTag: 'Kî-ositâw',
        deleteBody: 'Ôma kî-nakinam pêt kâkikê — namôya kî-ahkamihtâw mîna.',
        deleteConfirm: 'Nakinam',
        renameTitle: 'Mîna itwê pêt',
        renamePlaceholder: 'Itwêwin pêt',
        renameSave: 'Kipaham',
        noneAvailable: 'Namôya pêts kî-ayâw kîhcitâkê anohc.',
        title: 'Pēt',
        turnOnFailed: 'Namōya kī-mācihtākwaniwiw pēt.',
        turnOffFailed: 'Namōya kī-kīsihtākwaniwiw pēt.',
        noMatch: query => `Nema kućnih ljubimaca koji odgovaraju "${query}".`,
        countCapped: (cap, total) => `Prikazano ${cap} od ${total} — tipkajte da biste suzili izbor.`,
        count: n => `${n} ljubimac${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Izbriši ${name}`,
        deleteTitle: name => `Izbriši ${name}?`,
        rename: name => `Preimenuj ${name}`,
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Nije moguće usvojiti ${slug}`,
        uninstallFailed: slug => `Nije moguće deinstalirati ${slug}`,
        renameFailed: slug => `Nije moguće preimenovati ${slug}`,
        exportFailed: slug => `Nije moguće izvesti ${slug}`
      },
      embedsTitle: 'Pīhtokēwin Akotēwina',
      embedsDesc:
        'Kā-miywāsiniwanitēk wāpahcikēwina kā-ohcikītēki ohci kotaka wētasiwina (YouTube, X, …). Kakwēcim kā-wāpahkētōt kā-itōtēk kīspin kīkway kā-kakwēcimik; Kākikē kā-ohcikītēki; Kisī kā-tipēyihcikētēki kā-itāsōhkēki.',
      embedsAsk: 'Kakwēcim',
      embedsAlways: 'Kākikē',
      embedsOff: 'Kisī',
      product: 'Mamāhtāwiwin',
      productDesc: 'Nāpēw-āpacihtāwin atoskēwin kā-wīcihākētēki kā-kinwēsīsiniwanitēk.',
      technical: 'Kiskēyihtamowin',
      technicalDesc: 'Āhkami-nākatohkē atoskēwin kā-āpacihtāki kā-māmawōtapēkik ēkwa kā-nōkwāskīsiniwanitēk.',
      themeTitle: 'Itasinahikēwin',
      themeDesc: 'Māmawi-atōskehkamik pāsikonēwina eta. Kā-kīkīstāhk mode kā-akotēkētēk.',
      installTitle: 'Nipāstāw ohci VS Code',
      installDesc:
        'Āpacihtā Marketplace extension id (e.g. dracula-theme.theme-dracula) kā-āyiskōtēk ō-itāsōwin itasinahikēwin kā-māmawi-atōskehkamik pāsikonēwin.',
      installButton: 'Nipāstāw',
      installing: 'Nipāstāw…',
      installError: 'Namōya kī-nipāstāw ānima itasinahikēwin.',
      removeTheme: 'Āsihtē itasinahikēwin',
      importedBadge: 'Kī-pēhtāw',
      installPlaceholder: 'kā-masinahikēt.kā-ispayik',
      uiScaleDesc: (percent: number) =>
        `Povećava tekst i kontrole u cijeloj aplikaciji. Cmd/Ctrl s +, - i 0 također rade. Trenutno: ${percent}%.`,
      embedsReset: (count: number) => `Ponovno postavljanje ${count} dopušteno ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Spremljeno za profil ${profile} — svaki profil zadržava vlastitu temu.`,
      installed: name => `Instalirano “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neon askiwiya kisewahi — matrix terminal',
        ember: 'Misiw mehtasiw, pihkawiya — makhihk mowin',
        midnight: 'Mihkisew manituwiya, misiw mowin',
        mono: 'Kakwihk kisewahihk — kakwihk, pakwenihk',
        openamer: 'Kihci kisewahihk, OpenAmer manituwiya mowin',
        'openamer-2026': 'ᓈᐣᐤᐣ ᐄᐣᐤᐣ, ᐄᐣᐤᐣ ᐄᐣᐤᐣ, ᐄᐣᐤᐣ ᐄᐣᐤᐣ — 2026 ᐋᐣᐤᐣ',
        slate: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ — ᐄᐣᐤᐣ ᐄᐣᐤᐣ'
      },
      themeSearchPlaceholder: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace ᐄᐣᐤᐣ'
    },
    config: {
      none: 'Namôya',
      noneParen: '(namôya)',
      builtinOnly: 'Kâ-ohpikihcikâtêk piko',
      notSet: 'Namôya kî-astêw',
      commaSeparated: 'komas kâ-pâsikôhki itâcihowina',
      loading: 'Kâ-pimipayihk OpenAmer kiskinohamâkêwin...',
      emptyTitle: 'Namôya kîkway kâ-ispîhcikâtêk',
      emptyDesc: 'Namôya kîkway kâ-ispîhcikâtêk ôma ôtê.',
      failedLoad: 'Namôya kî-pimipayiw kiskinohamâkêwina',
      autosaveFailed: 'Namôya kî-kiskisihkâtêw kâ-kiskisihkâtêk',
      imported: 'Kî-pê-astêw kiskinohamâkêwin',
      invalidJson: 'Namôya kwayask kiskinohamâkêwin JSON',
      keepAwakeTitle: 'Kîkiskihtâ mâmawinitowin',
      keepAwakeDesc:
        'Kâkîsi ôma mâmawinitowin kâ-nipâcikêk, kîspin kâ-tipiskâk kâ-pimipayik. Mîna kâ-wâpâtêk kîkway kâ-isi-pimipayik.'
    },
    credentials: {
      pasteKey: 'Mîki pahkisih',
      optional: 'Kîkway kâ-itôtaman',
      enterValueFirst: 'Mâhti itâcihowin astâ.',
      couldNotSave: 'Namôya kî-kiskisihkâtêw kâ-kakwêcihkêmôwin.',
      remove: 'Kâkîsi',
      getKey: 'Mîki nâtâ',
      saving: 'Kīhkinamihk',
      pasteLabelKey: label => `Zalijepi ${label} ključ`
    },
    envActions: {
      credentialActions: 'Kakēcihkēmowin itōhtahkēwina',
      manageInKeys: 'API Keys kīkway itōhtahkē',
      docs: 'Masinahikana',
      hideValue: 'Kākīsinam itācimowin',
      revealValue: 'Wāpahnam itācimowin',
      replace: 'Mēskotam',
      set: 'Asinam',
      clear: 'Pakāsinam',
      actionsFor: label => `Radnje za ${label}`
    },
    gateway: {
      loading: 'Ē-pēsicikēt gateway kihkinamihk...',
      unavailableTitle: 'Gateway kihkinamihk namōya kīhcīyihtākwan',
      unavailableDesc: 'Pītāpān IPC bridge namōya wāpahnam gateway kihkinamihk.',
      title: 'Gateway kīhci-isihtāwin',
      envOverride: 'env kīhci-itohtahkēwin',
      intro:
        'OpenAmer Desktop kīhci-mācihtāw ōta gateway kīhci-isihtāwin. Kīhci-apacihtā wāh-ōte gateway kīhci-nōhtēyan ōma app kīhci-itōhtahkēt ē-itohtahkēt OpenAmer backend pēyak iskotēw ēkwa kīhci-tāpisinowin proxy. Nōhtēhkatē profile ōta kīhci-mīna ōma remote host.',
      appliesTo: 'Kīhci-itōhtahkēw',
      allProfiles: 'Kahkiyaw profile',
      defaultConnection: 'Kīhci-isihtāwin kahkiyaw profile ē-namōya kīhci-itohtahkēwin ōma.',
      envOverrideTitle: 'Environment variables kīhci-itōhtahkēwak ōma pītāpān session.',
      envOverrideDesc:
        'Kīhci-pakāsinam OPENAMER_DESKTOP_REMOTE_URL ēkwa OPENAMER_DESKTOP_REMOTE_TOKEN kīhci-apacihtāyan kīhkinamihk ōta.',
      signOut: 'Mākitohtē',
      authTitle: 'Kakwēcihkēmowin',
      authSignedInPassword:
        'Ōma kīhci-itohtēwin āpacihtāw wīhowin ekwa kakwēcihikēwin. Kikī-pēhtā; session kīhtwām kīkī-oscēyihtam.',
      authSignedInOauth: 'Ōma kīhci-itohtēwin āpacihtāw OAuth. Kikī-pēhtā; session kīhtwām kīkī-oscēyihtam.',
      authNeedsPassword:
        'Ōma kīhci-itohtēwin āpacihtāw wīhowin ekwa kakwēcihikēwin. Pēhtā ta-kīhci-āpacihtāyan ōma desktop app.',
      tokenTitle: 'Session masinahikan',
      tokenDesc:
        'Dashboard session masinahikan āpacihtāw ka-REST ekwa WebSocket. Kākī namōya masinahikē; kīkī-masinahikātēw token.',
      savedToken: 'kīkī-masinahikātēw',
      pasteSessionToken: 'Pēstam session masinahikan',
      testRemote: 'Kakwēcihtā remote',
      saveForRestart: 'Masinahikē ta-kīhtwām-pāskīhtāyan',
      saveAndReconnect: 'Masinahikē ekwa kīhtwām pēhtā',
      diagnostics: 'Nākatēyihtamowin',
      diagnosticsDesc: 'Wāpahki desktop.log kīkī-masinahikanihk — kīhci-āpacihtāw kīkī-pōni-pēhtākwan kīhci-itohtēwin.',
      openLogs: 'Yōhtē masinahikan',
      incompleteTitle: 'Remote kīhci-itohtēwin namōya kīkī-kīhci-āpacihtāw',
      incompleteSignIn: 'Masinahikē remote URL ekwa pēhtā kīhci-itohtēyan remote.',
      incompleteToken: 'Masinahikē remote URL ekwa session masinahikan kīhci-itohtēyan remote.',
      incompleteSignInTest: 'Masinahikē remote URL ekwa pēhtā kīhci-kakwēcihtāyan.',
      incompleteTokenTest: 'Masinahikē remote URL ekwa session masinahikan kīhci-kakwēcihtāyan.',
      cloudNoAgents: {
        before: 'Namôya kîmiskanik aacentak ôta akawntihk. Pêyak ohcihtâ ôta',
        linkText: 'OpenAmer portalihk',
        after: ', êkwa mîna-pimipayin.'
      },
      cloudRefresh: 'Mîna-pimipayin',
      cloudConnect: 'Mâmawâcihtâ',
      cloudConnecting: 'Ê-mâmawâcihtâk…',
      cloudDiscoverFailed: 'Namôya kî-pimipayinwak ki-OpenAmer Cloud aacentak',
      cloudConnectFailed: 'Namôya kî-mâmawâcihtâw êkota aacentahk',
      cloudSignInFailed: 'Kî-pakastin OpenAmer Cloud pîhtokwêwin',
      cloudSignedOutTitle: 'Kî-sipwêhtê OpenAmer Cloud ohci',
      cloudSignedOutMessage: 'Kî-pakistinam OpenAmer Cloud mâmawâkêwin.',
      cloudConnectedTitle: 'Mâmawâcihtâw',
      cloudConnectedPill: 'Mâmawâcihtâw',
      cloudAgentProvisioning: 'Ê-ohcihtâk…',
      remoteUrlTitle: 'Wâsakâm URL',
      remoteUrlDesc:
        'Ohci-URL wâsakâm wâpahkêwin kiskinohamâkêwin. Mêskanâs ohci-masinahikêwin itôtamâkêwak, ita /openamer.',
      probing: 'Ê-nakîhtâk tânsi ôma gateway kiskêyihtamâkê…',
      probeError: 'Namôya kî-kîsitêyihtamân ôma gateway. Nakîhtâ URL — pîhtokwêwin kî-wâpahk êkwa kî-nakîhtam.',
      signedIn: 'Kî-pîhtokwê',
      signIn: 'Pîhtokwê',
      sshHostPickTitle: 'Kâ-pîhtwâkêstahk',
      sshHostPickDesc: 'Kâ-pîhtwâkêstahk iyikohk ohci ~/.ssh/config, kamâc Kâ-tôtahk ta-masinahaman.',
      sshHostCustom: 'Kâ-tôtahk (masinaham)…',
      sshUserTitle: 'Kâ-âpacihtât',
      sshUserDesc: 'Namôya kîkway = ~/.ssh/config kamâc kâ-âpacihtâyin.',
      sshUserPlaceholder: 'ohci ~/.ssh/config',
      sshPortTitle: 'Pôrt',
      sshPortDesc: 'Namôya kîkway = 22 kamâc Pôrt ohci ~/.ssh/config.',
      sshKeyTitle: "Kâ-nisitohtamâk mazina'igan",
      sshKeyDesc: 'Kâ-kîmôci-paskêwihitowin mêskanaw. Namôya kîkway = ssh-agent kamâc ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer mêskanaw (kâ-naskom)',
      sshOpenAmerPathDesc: 'Kîkway mêskanaw ôhi wâhyaw openamer pimipayin. Namôya kîkway = kiskêyihcikê.',
      sshOpenAmerPathPlaceholder: 'kiskêyihcikê',
      sshTestConnection: 'Nakacipayin SSH',
      sshConnect: 'Mâmawinitowin',
      sshButtonsHint: 'Kipaham kîhtwâm kâ-pê-itohtahk. Mâmawinitowin kîhtwâm êkwa.',
      sshIncompleteHost: 'Pakitin SSH kâ-pîhtwâkêstahk kîspin ta-mâmawinitowin.',
      sshErrUnreachable:
        'Namôya kî-itôtamâk ta-itohtahk ôhi kâ-pîhtwâkêstahk SSH. Kiskêyihtam kâ-pîhtwâkêstahk, Pôrt, mîna kâ-âpacihtâyin network.',
      sshErrAuth:
        'SSH kâ-nisitohtamâk namôya kî-itôtamâk. Pakitin ki-paskêwihitowin ôhi ssh-agent (ssh-add) kamâc masinaham IdentityFile ôhi ~/.ssh/config — OpenAmer pimipayin ssh namôya ta-pêhtâkwan.',
      sshErrHostKey:
        'Kâ-pîhtwâkêstahk paskêwihitowin kî-āyiskwēw ohci kî-mâmawinitowin. Kiskêyihtam kîspin kwayask, mîna pimipayin ssh-keygen -R <host> mîna mâmawinitowin.',
      sshErrNotInstalled:
        'OpenAmer namôya kî-ohpikihcikâtêw kîwêtinohk host. Ôta ohpikihcikê (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ikô OpenAmer path kîkway.',
      sshErrPlatform:
        'Namôya kî-nâkatohkêw remote platform. OpenAmer Desktop SSH mode kî-nâkatohkêw Linux, macOS, ikwa Windows remote hosts.',
      sshErrTimeout: 'SSH connection kî-kîsi-môcikêw. Host namôya kî-wîcihtâkwan ikô kî-nipâw.',
      sshErrUpdateRequired: 'OpenAmer kî-mêskotôw kîwêtinohk host ohci kîkway Desktop SSH ohci.',
      sshErrUnknown: 'SSH connection kî-nakacihtâw.',
      modeTitle: 'Itôtamowin isihtâwin',
      localTitle: 'Nawaswê iskwêwikamik',
      localDesc:
        'Mâcihtâ pâhpiwin OpenAmer backend localhost. Ôma kâ-isihtâw êkwa kâ-kaskitêyihtahk namôya ayamihêwin.',
      inheritTitle: 'Âpacihtâ kâ-isihtâw iskwêwikamik',
      inheritDesc: 'Naskwêhtâ ôma profile override êkwa âpacihtâ kâ-isihtâw itôtamowin.',
      remoteTitle: 'Wâtak iskwêwikamik',
      remoteDesc: 'Itôtê ôma desktop shell kîtahtawê wâtak OpenAmer backend.',
      remoteAuthHint:
        'Kâ-wîkihtâw iskwêwikamik âpacihtâw OAuth, wîhowin êkwa kakêpâtisowin; kâ-wîkihtâw kîkway âpacihtâw token.',
      cloudDesc: 'Pîhtwâw pêyakwâw OpenAmer Cloud êkwa nânâtohtâ wîcihêwak ôma account — namôya URL kâ-paskitê.',
      cloudSignIn: 'Pîhtwâw OpenAmer Cloud',
      cloudSignedIn: 'Kî-pîhtwâw OpenAmer Cloud',
      cloudNeedsSignIn: 'Pîhtwâw OpenAmer Cloud kîtahtawê nânâtohtâ wîcihêwak ôma account.',
      cloudSignedInDesc: 'Kî-pîhtwâw. Nânâtohtâ wîcihêw ôta; session kâ-isihtâw.',
      cloudAgentsTitle: 'Kiwîcihêwak',
      cloudOrgPickerTitle: 'Nânâtohtâ kîkway kâ-itôtamohk',
      cloudOrgSelect: 'Nânâtohtâ',
      cloudOrgChange: 'Âyâmitâ itôtamowin',
      cloudLoadingAgents: 'Kâ-pêhtâkwan kiwîcihêwak…',
      enterUrlFirst: 'pîhtokê wâhyaw URL nîkân.',
      restartingTitle: 'kihci-iskwêcan sôhkâtisiwin kîhtwâm mâcihtâw',
      savedTitle: 'kihci-iskwêcan kâ-isi-nahiyikohk kî-kanawêyihcikâtew',
      restartingMessage:
        'OpenAmer Desktop kîhtwâm itôtamâkêw kâ-kanawêyihcikâtêki kâ-isi-nahiyikohk — `shell` kî-ayâw.',
      savedMessage: 'kî-kanawêyihcikâtew kîhtwâm mâcihtâhk.',
      reachableTitle: 'wâhyaw kihci-iskwêcan kâ-itôtamâkêhk',
      signedOutTitle: 'kî-pôni-pîhtokêw',
      signedOutMessage: 'kî-sîkôhkwahâw wâhyaw kihci-iskwêcan kâ-pimâtisihk.',
      failedLoad: 'kihci-iskwêcan kâ-isi-nahiyikohk namôya kî-pêhtâkwan',
      signInFailed: 'pîhtokêwin kî-nôkôhtâw',
      signOutFailed: 'mâcihtâwin kî-nôkôhtâw',
      testFailed: 'wâhyaw kihci-iskwêcan kâ-kakwêcikêhk kî-nôkôhtâw',
      applyFailed: 'namôya kî-kaskitên kihci-iskwêcan kâ-isi-nahiyikohk kâ-isihtâk',
      saveFailed: 'namôya kî-kaskitên kihci-iskwêcan kâ-isi-nahiyikohk kâ-kanawêyihcikâtêki',
      sshTitle: 'SSH ohci itôtamâkê',
      sshDesc:
        'OpenAmer kî-mâcihtâw wâhyaw SSH ohci êkwa kâ-pimêhkâcikâtew ôma app — namôya kîkway kâ-mâcihtâyan êkwa namôya kâ-wanikiskisiyan. Kakwêcihkêw kâ-pimâtisihk mîkisihk-ohci SSH pîhtokêwin kâ-ayât.',
      sshTrustHint: 'kâ-nîkânîstamâhk host key kî-tipêyimêw êkwa kî-pinôhtâw; kîhtwâm kâ-isihtâk namôya kî-kaskitên.',
      sshHostTitle: 'Kâ-ayât',
      sshHostDesc: '`user@host`, êkwa `Host` alias ohci `~/.ssh/config`.',
      sshHostPick: 'nâtam kâ-ayât…',
      cloudTitle: 'OpenAmer Kîsikâw',
      cloudSignInTitle: 'OpenAmer Kîsikâw',
      profileConnection: profile =>
        `Veza se koristi samo kada je „${profile}” aktivan profil. Odaberite Use default gateway da uklonite njegovo preklapanje.`,
      cloudOrgRole: role => `Uloga: ${role}`,
      cloudConnectedTo: name => `Povezano s ${name}.`,
      cloudStatusLabel: status => `Stanje: ${status}`,
      signInWith: provider => `Prijavite se s ${provider}`,
      authNeedsOauth: provider =>
        `Ovaj gateway koristi OAuth. Prijavite se s ${provider} da autorizirate ovu desktop aplikaciju.`,
      existingToken: value => `Postojeći token ${value}`,
      connectedTo: (baseUrl, version) => `Povezano s ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Dostupno: ${host} (${platform}) — OpenAmer pronađen`
    },
    keys: {
      loading: 'API keys ikwa credentials itôskîwak...',
      failedLoad: 'API keys kî-nakacihtâwak itôskîwin.',
      empty: 'Namôya kîkway kî-ohpikihcikâtêw ôhi category.'
    },
    mcp: {
      loading: 'MCP servers itôskîwak...',
      failedLoad: 'MCP config kî-nakacihtâw itôskîwin.',
      nameRequiredTitle: 'Name kî-...',
      nameRequiredMessage: 'Ôhi MCP server config key kî-miyi.',
      objectRequired: 'Server config kî-isi-... JSON object.',
      invalidJson: 'MCP JSON namôya kî-kwayêhtamôw.',
      saveFailed: 'Save kî-nakacihtâw.',
      removeFailed: 'Remove kî-nakacihtâw.',
      gatewayUnavailableTitle: 'Gateway namôya kî-wîcihtâkwan.',
      gatewayUnavailableMessage: 'Gateway kî-... kîkway MCP reload.',
      reloadedTitle: 'MCP tools kî-...',
      reloadedMessage: 'New tool schemas kî-... fresh turns.',
      catalogEmpty: 'Namôya kîkway masinahikanihk.',
      catalogInstalled: 'Kî-astahk',
      catalogEnabled: 'Kî-kaskihtâkwan',
      catalogNeedsInstall: 'Mîna kî-ohpikihk',
      catalogInstall: 'Astah',
      catalogInstalling: 'Astahi...',
      catalogEnvRequired: 'Kîskitâ kîkwaya kî-astahk.',
      statusConnecting: 'Kî-takohtê...',
      statusNeedsAuth: 'Mîna kî-kakwêcihkêmôw',
      statusError: 'Nisihkâc',
      statusOff: 'Kî-pôni',
      allServers: 'Kahkiyaw sêwâ',
      authenticatedTitle: 'Kî-kakwêcihkêmôw',
      waitingForBrowser: 'Pêhô masinahikan...',
      authenticate: 'Kakwêcihkêmô',
      unsavedConnect: 'Namôya kî-masinahâ — masinahâ `mcp.json` kî-takohtê.',
      noOutput: 'Namôya kîkway kî-pê-...',
      reloadFailed: 'MCP kîhtwâm astâ: namôya kî-isihtâw',
      savedTitle: 'MCP server kâ-kî-astâhk',
      newServer: 'oskây server',
      reload: 'kîhtwâm astâ MCP',
      reloading: 'kîhtwâm astâ...',
      emptyTitle: 'namôya MCP serverak',
      emptyDesc: 'mamawacihtâ stdio kamâ HTTP server ê-wâpahk MCP tools.',
      disabled: 'namôya kâ-pimohtêk',
      editServer: 'masinahikê server',
      name: 'itishôwin',
      serverJson: 'server JSON',
      remove: 'kakêpâcihê',
      saveServer: 'astâ server',
      test: 'kîkîstahwêhcikê connection',
      testing: 'kîkîstahwêhcikê...',
      testFailed: 'connection namôya kî-pimohtêw',
      tabServers: 'serverak',
      tabCatalog: 'masinahikan',
      catalogLoading: 'kâ-astêk MCP masinahikan...',
      catalogLoadFailed: 'MCP masinahikan namôya kî-astêk',
      savedMessage: name => `${name} se primenjuje nakon ponovnog učitavanja MCP-a.`,
      testOk: count => `ᒫᒪᐘᐱᑭᓯᐤ — ${count} ᐋᐸᒋᐦᒋᑲᓇ${count === 1 ? '' : 's'} ᐃᐦᑕᑾᓇ`,
      enableServer: name => `Omogući ${name}`,
      disableServer: name => `Onemogući ${name}`,
      serverEnabled: name => `${name} omogućeno — primenjuje se na nove sesije.`,
      serverDisabled: name => `${name} onemogućeno — primenjuje se na nove sesije.`,
      toggleFailed: name => `Neuspjelo prebacivanje ${name}`,
      catalogInstallStarted: name => `Instaliranje ${name}... primjenjuje se na nove sesije kada se završi.`,
      catalogInstallFailed: name => `Neuspjelo instaliranje ${name}`,
      catalogEnvPrompt: name => `${name} zahteva akreditive`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} omogućeno`,
      authenticatedMessage: (server, count) => `${server}: ${count} alata`,
      enableTool: tool => `Omogući ${tool}`,
      disableTool: tool => `Onemogući ${tool}`
    },
    model: {
      loading: 'Kî-pê-... itâpiwin itôtamâkêwin...',
      appliesDesc: 'Kî-itôtamâkêw ôma kî-... . Kî-... itâpiwin kî-... masinahikê kî-... kî-... .',
      provider: 'Kî-...',
      model: 'itāpiskochikēwin',
      applying: 'ē-āpacihtāk...',
      defaultsLabel: 'pēyakwan kīkwaya',
      reasoning: 'māmitonēyihtamowin',
      reasoningOff: 'pōni',
      defaultsFailed: 'namōya kī-kīskīhtam itāpiskochikēwin pēyakwan kīkwaya',
      auxiliaryTitle: 'wīcihikēwin itāpiskochikēwina',
      resetAllToMain: 'māwac kīkwaya kī-āpacihtā kā-pēyakohk itāpiskochikēwin',
      auxiliaryDesc:
        'wīcihikēwin atoskēwina āpacihtāwak kā-pēyakohk itāpiskochikēwin pēyakwan. Āstā itāpiskochikēwin kahkiyaw atoskēwin kī-āyāw.',
      setToMain: 'kā-pēyakohk itāpiskochikēwin āstā',
      change: 'āyāwin',
      autoUseMain: 'āyiskāc · kā-pēyakohk itāpiskochikēwin āpacihtā',
      providerDefault: '(kā-miyikēt pēyakwan)',
      fallbackAdd: 'kīhtwām āpacihtāwin āstā',
      fallbackEmpty:
        'namōya kīhtwām āpacihtāwin itāpiskochikēwina — pēyakwan itāpiskochikēwin kā-āpacihtāk kāka-āhkosit.',
      notInCatalog:
        'namōya astēw ōma kā-miyikēt itāpiskochikēwin masinahikan — kakwēcimowina kīhtwām āpacihtāwin kā-āpacihtāk.',
      tasks: {
        vision: {
          label: 'wāpamowin',
          hint: 'masinahikan māmitonēyihtamowin'
        },
        web_extract: {
          label: 'ayamihcikēwin kīkinam',
          hint: 'masinahikan pīkiskwēwin'
        },
        compression: {
          label: 'Kīhcihtāwin',
          hint: 'Itōhtēwin sōhkīhtāwin'
        },
        skills_hub: {
          label: 'Kiskinohamākosiwin māwacihcikan',
          hint: 'Kiskinohamākosiwin nānātōtamowin'
        },
        approval: {
          label: 'Mīyēyihtamowin',
          hint: 'Kiskēyihtam tōtiskēyihtam mīyēyihtamowin'
        },
        mcp: {
          hint: 'MCP apīhcikēwin pimipayihtāwin',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ayamihtākwan ohcikītēwin',
          hint: 'Kīkītwin ayamihtākwan'
        },
        curator: {
          label: 'Kā-nakayāskawēt',
          hint: 'Kiskinohamākosiwin āpacihtāwin nātawāpacihcikan'
        }
      },
      moaDesc: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ Mixture of Agents ᐄᐣᐤᐣ. ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ — ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ.',
      staleAux: (count, names, provider) =>
        `${count} ᐄᐣᐤᐣ ᐄᐣᐤᐣ ${count === 1 ? '' : 's'} (${names}) ᐄᐣᐤᐣ ᐄᐣᐤᐣ ${provider}, ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ.`,
      otherProviders: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ',
      setDefault: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ',
      addPreset: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ',
      addReference: 'ᐄᐣᐤᐣ ᐄᐣᐤᐣ ᐄᐣᐤᐣ',
      aggregator: 'Mawiyak'
    },
    providers: {
      disconnectInTerminal: 'Kakwēcihcikē (terminal ohci kā-āyimōt command kā-pimipayihtāk)',
      removedTitle: 'Akawnt kā-āyimōtēk',
      noProviderKeys: 'Namōya provider API kī kā-āyāk.',
      searchKeys: 'Nānātawāpahtā providers…',
      noKeysMatch: 'Namōya providers kā-nakātōhtāk kā-nānātawāpahtāyan.',
      localEndpoint: {
        title: 'Lokal / custom endpoint',
        description:
          'OpenAmer kīkway OpenAI-compatible endpoint kā-isi-āpacihtāk (Zyphra, vLLM, llama.cpp, Ollama, ēkwa kotakak).'
      },
      loading: 'Kā-āyākwāk providers...',
      connectAccount: 'Masinahikan sōhkīhtēwin',
      haveApiKey: 'API masinahikan kā-ayāyan ēkā?',
      intro:
        'Pīhtokēwin kā-ohci-masinahikēyan — namōya API masinahikan kā-kāskihkēt. OpenAmer kīkā māmasinahikēwin pīhtokēwin tōtam, ōta pēyakohkēwin.',
      connected: 'Kī-sōhkīhtākwan',
      collapse: 'Pōhkwēyihtāwin',
      connectAnother: 'Kotak kā-mācihtāt sōhkīhtēwin',
      otherProviders: 'Kotak kā-mācihtācik',
      disconnect: 'Nōhtē-sōhkīhtēwin',
      removeConfirm: provider => `Ukloni ${provider}?`,
      removeExternalGeneric: provider => `${provider} se upravlja putem sopstvenog CLI-ja — uklonite ga tamo.`,
      removeKeyManaged: provider => `${provider} je konfigurisano putem API ključa. Uklonite ga iz API ključeva.`,
      removeTerminalConfirm: (provider, command) =>
        `Prekini vezu s ${provider}? Ovo pokreće "${command}" u terminalu da očisti vjerodajnicu.`,
      removeTerminalRunning: provider => `Pokretanje ${provider} disconnect u terminalu…`,
      removedMessage: provider => `${provider} je uklonjeno.`,
      failedRemove: provider => `Nije moguće ukloniti ${provider}`
    },
    sessions: {
      loading: 'Kā-āyākwāk kā-kipahikātēk sessions…',
      archivedTitle: 'Kā-kipahikātēk sessions',
      emptyArchivedTitle: 'Namōya kīkway kā-kipahikātēk',
      emptyArchivedDesc: 'Kipahikē chat kā-nākatōhtāk ōta.',
      unarchive: 'Nōhcipahikē',
      deletePermanently: 'Āyimō kā-mōy kī-āyāk',
      restored: 'Kī-kīhtwāk',
      autoArchiveTitle: 'Auto-kipahikē stale chats',
      autoArchiveDesc:
        'Auto-kipahikē chats kā-mōy kī-āpacihtāyan kēhtē. Kā-pinikātēk chats namōya kī-kipahikātēk, ēkwa namōya kīkway kā-āyimōt — kā-kipahikātēk chats kā-itohtēk ōta.',
      autoArchiveDaysLabel: 'Kipahikē iskō',
      autoArchiveDaysUnit: 'kīsikāw kā-mōy āpacihtāk',
      autoArchiveFailed: 'Namōya kī-kīhci-āyimōw kakēskihkēmowin',
      defaultDirTitle: 'Kīhci-atoskēwin masinahikan',
      defaultDirDesc:
        'Ōta masinahikanihk mācihtāwak kīhtwām ācimowina, namōya kīkway nōhtēhtaman. Namōya astēw, kī-wīkēwin masinahikan kī-itohtēw.',
      change: 'Āyimō',
      choose: 'Nōhtēhtam',
      clear: 'Wēpaham',
      notSet: 'Namōya astēw',
      failedLoad: 'Namōya kī-kīhci-pēhtāw kakēskihkēmowin ācimowina',
      unarchiveFailed: 'Namōya kī-kīhci-awēhēw kakēskihkēmowin',
      deleteFailed: 'Namōya kī-kīhci-kīsitēw',
      updateDirFailed: 'Namōya kī-kīhci-āyimōw kīhci-atoskēwin masinahikan',
      clearDirFailed: 'Namōya kī-kīhci-wēpaham kīhci-atoskēwin masinahikan',
      archivedIntro:
        'Pimiyihtit pîkiskwâtikwân ayâw sîd pânikan nistaw wâpamitak atoskêwak. Ctrl/⌘-click pîkiskwâtikwân sîd pânikan ka-pimiyihtihêt.',
      defaultDirUpdated:
        'Kici-kihtot kiprêjekt kîhtohto kî-kinahikot — ka-nakisîkak pîkiskwâtikwân (Ctrl/⌘+N) ka-pimiyihtihêt.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Trajno izbrisati "${title}"? Ovo se ne može poništiti.`,
      defaultsTo: label => `Zadano je ${label}.`
    },
    toolsets: {
      noProviderOptions:
        'Namōya provider kīkway ōma toolset — kīhci-āpacihtā, ēkwa kīkway kā-atoskēyan kīhci-āpacihtāw.',
      noProviders: 'Namōya provider kā-āpacihtāk ōma toolset anohc.',
      ready: 'Kīhci',
      needsSignIn: 'Kīhci-masinahikēw',
      needsSetup: 'Kīhci-atoskēwin',
      openamerIncluded: 'Ōta OpenAmer subscription — kīhci-masinahikēw OpenAmer Portal ta-kīhci-āpacihtāyan.',
      openamerAuthNeededTitle: 'Kīhci-masinahikēw OpenAmer Portal',
      openamerAuthSignIn: 'Kīhci-masinahikēw',
      openamerAuthDoneTitle: 'OpenAmer Portal kīhci-āpacihtāw',
      openamerAuthDoneMessage: 'Kīhci-āpacihtāwak anohc kā-subscription backends.',
      openamerAuthFailed: 'Namōya kīhci-kīsihtāw OpenAmer Portal kīhci-masinahikēwin.',
      noApiKeyRequired: 'Namōya API key kā-atoskātahk.',
      postSetupInstalledHint: 'Kīhci-āpacihtāw. Mācihtā atoskēwin ētikwē kīkway kā-pōni-āpacihtāk.',
      postSetupRun: 'Mācihtā atoskēwin',
      postSetupRerun: 'Mācihtā atoskēwin anohc',
      postSetupInstalled: 'Kīhci-āpacihtāw',
      postSetupRunning: 'Āpacihtān…',
      postSetupStarting: 'Mācihtān…',
      postSetupCompleteTitle: 'Kīsihtāw atoskēwin',
      postSetupErrorTitle: 'Kīsihtāw atoskēwin ēkwa āyimāwin.',
      loadingConfig: 'Ē-pēhtāk kīhci-masinahikewin',
      savedTitle: 'Kī-kakēskimēw kakēskimowin',
      removedTitle: 'Kī-awēhēw kakēskimowin',
      set: 'Astēw',
      notSet: 'Namōya astēw',
      selectedTitle: 'Kī-nōhtēhtam māmawōhkamākēw',
      failedLoad: 'Namōya kī-kīhci-pēhtāk atoskēwin kīhci-masinahikewin',
      webCapabilityUnset: 'namôya astâw',
      webUseForSearch: 'Apacihtâ nâtamâwasowin',
      webUseForExtract: 'Apacihtâ otinikewin',
      webUsedForSearch: 'Nâtamâwasowin kâ-pimâcihtâk',
      webUsedForExtract: 'Otinikewin kâ-pimâcihtâk',
      loadingModels: 'Kâ-pakwâtinâkosit itâpatâkêwin masinahikan...',
      modelSectionTitle: 'Itâpatâkêwin',
      modelInUse: 'Kâ-apacihtâk',
      modelDefault: 'Kâ-ohci-astâk',
      modelInactiveHint: 'Nâtawih ôhi backend nihâyaw; kîkway ota itâpatâkêwin kâ-astâk.',
      modelSelectedTitle: 'Itâpatâkêwin kâ-nâtawihkâtêk',
      terminalBackend: {
        sectionTitle: 'Pimâcihowin kâ-pimâcihtâk',
        loading: 'Kâ-nâtamâwasohk pimâcihowin kâ-pimâcihtâk…',
        failedLoad: 'Namôya kî-pakwâtinâkosit terminal kâ-pimâcihtâk',
        ready: 'Kîhci',
        needsSetup: 'Kîkihkâtêwin kâ-mâwacihk',
        unavailable: 'Namôya kîhci',
        inUse: 'Kâ-apacihtâk',
        selectedTitle: 'Backend kâ-nâtawihkâtêk',
        needsSetupHint: 'Kîkway nâtawih ôhi backend anohc — namôya kîhci pimâcihtâk kîkihkâtêwin kâ-kîhci.',
        selectedMessage: backend =>
          `Terminalske naredbe sada se izvršavaju putem ${backend}. Primjenjuje se na nove sesije.`,
        failedSelect: backend => `Odabir ${backend} nije uspio`
      },
      savedMessage: key => `${key} ažurirano.`,
      removedMessage: key => `${key} uklonjeno.`,
      failedSave: key => `Neuspjelo spremanje ${key}`,
      failedRemove: key => `Neuspjelo uklanjanje ${key}`,
      failedReveal: key => `Neuspjelo otkrivanje ${key}`,
      removeConfirm: key => `Ukloni ${key} iz .env?`,
      selectedMessage: provider => `${provider} je sada aktivan.`,
      failedSelect: provider => `Neuspjelo odabiranje ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} je spremljen, ali neće se aktivirati dok se ne prijavite na OpenAmer Portal.`,
      postSetupHint: step =>
        `Ovaj backend zahtijeva jednokratnu instalaciju (${step}). Pokreće se na ovom računalu — može potrajati nekoliko minuta.`,
      postSetupCompleteMessage: step => `${step} instaliran.`,
      postSetupErrorMessage: step => `Provjerite ${step} log.`,
      postSetupFailed: step => `Neuspjelo pokretanje ${step} setup`,
      webSearchActive: backend => `Pretraga: ${backend}`,
      webExtractActive: backend => `Izvlačenje: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada rukuje web ${capability}.`,
      failedSelectCapability: provider => `Postavljanje ${provider} nije uspjelo`,
      modelCount: count => `${count} ᐃᔑᓈᑯᓯᐏᐣ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} primjenjuje se na nove sesije.`,
      failedSelectModel: model => `Odabir ${model} nije uspio`
    },
    sections: {
      model: 'Itôtâkwan',
      chat: 'Kâkîsimowin',
      appearance: 'Itâpiwin',
      workspace: 'Atoskêwin',
      safety: 'Nahâwin',
      memory: 'Kiskêyihtamowin & Itwêwin',
      voice: 'Itinwêwin',
      advanced: 'Kihci-kiskêyihcikêwin'
    },
    about: {
      heading: 'OpenAmer Pāskwāwēwin',
      versionUnavailable: 'Wēsiyan namōya kī-wāpahkītākwan.',
      updates: 'Oskāyihtākwan',
      checkNow: 'Kakwēcim mēkwāc',
      checking: 'Ē-kakwēcimak…',
      seeWhatsNew: 'Wāpahtam oskāyihtākwan.',
      updateNow: 'Oskāyihtāh mēkwāc',
      releaseNotes: 'Masinahikan kī-kīsihtāwin',
      onLatest: 'Kī-āpacihān osk-wēsiyan.',
      installing: 'Ē-kī-āpacihtākwan oskāyihtākwan mēkwāc.',
      cantUpdate: 'Namōya kī-ōskāyihtākwan ōma kī-āpacihcikēwin.',
      cantReach: 'Namōya kī-takohtēw oskāyihtākēwin sēwīwan.',
      tapCheck: 'Pāskitā “Kakwēcim mēkwāc” kī-kakwēcimaman oskāyihtākwan.',
      justNowSuffix: '· mēkwāc',
      automaticUpdates: 'Ōtōmatik oskāyihtākwan',
      automaticUpdatesDesc:
        'OpenAmer kakwēcimēw oskāyihtākwan ōtōmatik kōna kī-ōhcitācikēwin, mēkwāc kī-kiskēyihtahk kī-kīsihtācikēwin.',
      never: 'namōya wīhkāc',
      justNow: 'mēkwāc',
      version: value => `Verzija ${value}`,
      updateReady: count => `ᐅᐢᑭ ᐋᐦᑕᐢᑖᐏᐣ ᑮᓯᑖᐤ (${count} ᐋᐦᑕᐢᑖᐏᐣ${count === 1 ? '' : 's'} ᐊᐢᒋᒋᐸᔨᐤ).`,
      lastChecked: age => `Posljednji provjereni ${age}`,
      branchCommit: (branch, commit) => `Nīpēwin ${branch} · Kīhcihtāwin ${commit}`,
      minAgo: count => `prije ${count} min`,
      hoursAgo: count => `prije ${count} sati`,
      daysAgo: count => `prije ${count} dana`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'ᐄᐑᐑ ᐄᐑ',
      delete: 'ᐄᐑᐑ ᐄᐑ',
      emptyTitle: 'ᐄᐑᐑ ᐄᐑ',
      emptyDesc: 'ᐄᐑᐑ ᐄᐑ',
      providerId: 'ᐄᐑᐑ ᐄᐑ',
      endpointUrl: 'ᐄᐑᐑ ᐄᐑ',
      defaultModel: 'ᐄᐑᐑ ᐄᐑ',
      apiKey: 'ᐄᐑᐑ ᐄᐑ',
      useForNewChats: 'ᐄᐑᐑ ᐄᐑ',
      discover: 'mîcisowin kî-wâpamê',
      newEndpoint: 'wâpahtâwêwin'
    },
    computerUse: {
      checking: 'kî-wâpamêwâw Computer Use status…',
      installHint: 'Install cua-driver backend kî-wâpamêwâw kâ-mîcisowin kâ-mîcisowin.',
      screenRecording: 'Sîpîyâwêwin',
      driverHealth: 'Kawinihk kawekanihtasiwin',
      ready: 'Computer Use kî-wâpamêwâw. Ask the agent to capture an app and click around.'
    },
    uninstall: {
      dangerZone: 'Kisihtinihk eskwini',
      confirm: 'Kakwichin itasinihk',
      action: 'Itasin OpenAmer',
      guiTitle: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ',
      guiDesc: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ. OpenAmer ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ.',
      guiConsequence: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ (ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ)',
      liteTitle: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ',
      liteDesc: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ OpenAmer ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ.',
      liteConsequence: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ OpenAmer ᐄᐦᐄᐄᐄ (ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ)',
      fullTitle: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ',
      fullDesc: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ - ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ.',
      fullConsequence: 'ᐄᐦᐄᐄᐄ - ᐄᐦᐄᐄᐄ, OpenAmer ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ, ᐄᐦᐄᐄᐄ'
    },
    billingUi: {
      threshold: 'ᐄᐦᐄᐄᐄ',
      thresholdAria: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ',
      reloadTo: 'ᐄᐦᐄᐄᐄ ᐄᐦᐄᐄᐄ',
      reloadToAria: 'ᐋᑐ-ᐯᐯᐯᐯᐯ ᒫᓂ ᒫᓂ',
      turnOffQuestion: 'ᐋᑐ-ᐯᐯᐯᐯᐯ ᐯᐯᐯᐯ?',
      turnOff: 'ᐯᐯᐯᐯ',
      disable: 'ᐯᐯᐯᐯ',
      openVerification: 'ᐯᐯᐯᐯ ᐯᐯᐯᐯ',
      dismiss: 'ᐯᐯᐯᐯ',
      waiting: 'ᐯᐯᐯᐯ ᐯᐯᐯᐯ…',
      verifyToContinue: 'ᐯᐯᐯᐯ ᐯᐯᐯᐯ',
      openPortal: 'ᐯᐯᐯᐯ ᐯᐯᐯᐯ',
      currentPlan: 'ᐯᐯᐯᐯ ᐯᐯᐯᐯ',
      scheduled: 'ᐯᐯᐯᐯ',
      downgrade: 'ᐯᐯᐯᐯ',
      backToBilling: 'Kihkiminahw manitowapin',
      plans: 'Wahanihk',
      noPlans: 'Kikwayin wahanihk nakisinihk ninin.',
      tryAgain: 'Nakatihk'
    },
    memoryProvider: {
      loadFailed: error => `Kikinihk mawiyak nastawinin ninishtinihk: ${error}`,
      retry: 'Nakatihk',
      loading: 'Kikinihk mawiyak nastawinin ninihk...',
      settingsTitle: label => `${label} ᐋᐧᐯᐧᐯᐧᐯᐧ`,
      pillSet: label => `${label} ᐋᐧᐯᐧᐯᐧᐯᐧ`,
      pillUnset: label => `${label} ᐋᐧᐯᐧᐯᐧᐯᐧ`,
      fullConfig: 'Nastawin kikinihk…'
    }
  },
  skills: {
    skillArchivedTitle: 'Kiskinohamākēwin kī-masinahikātēw.',
    skillArchivedMessage: 'Ka-kī-pē-isihtāw mēkwāc openamer curator restore.',
    hub: {
      searchPlaceholder: 'Nānātawāpahtam kiskinohamākēwin mamawinitowin.',
      search: 'Nānātawāpahtam',
      searching: 'Ē-nānātawāpahtahk...',
      connectingHubs: 'Ē-mamawinitōt kiskinohamākēwin mamawinitowina...',
      connectedHubs: 'Kī-mamawinitōta mamawinitowina:',
      featured: 'Wāpahtahkik kiskinohamākēwina',
      landingHint:
        'Nānātawāpahtam mamawinitowin ē-wāpahtaman kā-kī-pē-osihtākik kiskinohamākēwina ohci kā-kakēskimikātēk masinahikan, GitHub, ēkwa māmawinitowin ohci.',
      noResults: 'Namōya kī-miskikātēw kiskinohamākēwin mamawinitowinihk.',
      installed: 'Kī-pē-osihtāw',
      install: 'Pē-osihtā',
      installing: 'Ē-pē-osihtāt...',
      uninstall: 'Pōni-osihtā',
      uninstalling: 'Ē-pōni-osihtāt...',
      updateAll: 'Kīhci-isihtā kā-kī-pē-osihtāk',
      updating: 'Ē-kīhci-isihtāt...',
      preview: 'Wāpahtam',
      scan: 'Nānātawāpahtam',
      scanning: 'Ē-nānātawāpahtahk...',
      close: 'Kipah',
      files: 'Masinahikana',
      noReadme: 'Namôya SKILL.md nîtawâpamâkêwin ôma kiskinohamâkêwin.',
      trust: {
        builtin: 'Ôhci-osîhtâw',
        trusted: 'Tapwêyimâkwan',
        community: 'Ôtênaw'
      },
      verdictSafe: 'Kwayask',
      verdictCaution: 'Kakwêyihtam',
      verdictDangerous: 'Maci-kîkway',
      policyAllow: 'Asotamâkêwin kâ-kî-itôtamâkêwin',
      policyAsk: 'Nîtawâpahkê kîkisêp asotamâkêwin',
      policyBlock: 'Asotamâkêwin kâ-kipahikâtêk ôhci kiskêyihtamowin',
      noFindings: 'Namôya kakwêcihikêwin kâ-miskikâtêk.',
      updateStarted: 'Kîhtwâm isihtâwak asotamâkêwin kâ-kiskinohamâkêwina...',
      actionFailed: 'Kiskinohamâkêwin kâ-itôtamâkêwin pônipayiw',
      actionLog: 'Itôtamâkêwin masinahikan',
      loadFailed: 'Kiskinohamâkêwin mâmawinitowin pônipayiw kâ-pêhtâkwan',
      previewFailed: 'Kiskinohamâkêwin nîtawâpamâkêwin pônipayiw',
      scanFailed: 'Kakwêcihikêwin kâ-nâtamâkêwin pônipayiw',
      searchFailed: 'Mâmawinitowin kâ-nâtamâkêwin pônipayiw',
      resultCount: (count, ms) => `${count} rezultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vrijeme isteklo: ${sources}`,
      findings: count => `${count} pronalaženje${count === 1 ? '' : 's'}`,
      installStarted: name => `Instaliranje ${name}...`,
      uninstallStarted: name => `Deinstaliranje ${name}...`
    },
    tabSkills: 'Kiskēyihtamowina',
    tabToolsets: 'Ayiwēsiwina',
    tabHub: 'Nānātamākē Māmawinitowin',
    all: 'Kahkiyaw',
    searchSkills: 'Nānātamākē kiskēyihtamowina...',
    searchToolsets: 'Nānātamākē ayiwēsiwina...',
    refresh: 'Mēskotā kiskēyihtamowina',
    refreshing: 'Mēskotākē kiskēyihtamowina',
    loading: 'Pēhtākē kiskēyihtamowina...',
    noSkillsTitle: 'Namōya kiskēyihtamowina kēhkēhtāk',
    noSkillsDesc: 'Nānātamākē kīšīk ēkwa isihcikēwin',
    noToolsetsTitle: 'Namōya ayiwēsiwina kēhkēhtāk',
    noToolsetsDesc: 'Nānātamākē kīšīk',
    noDescription: 'Namōya ācimowin',
    configured: 'Kīkīstahāw',
    needsKeys: 'Wēhtahk kiškihkamak',
    visionModelHint:
      'Wāpēyihtamowin āpacihtāw kī-apōcīhtākwan māmitonēyihtamowin kīkīstahāwin — kā-kīsihtākosit māmitonēyihtamowin kīkway kē-nōtēhtahk, namōya ōta kīkway kā-āpacihtākwan.',
    visionModelLink: 'Kīwēhtah wāpēyihtamowin māmitonēyihtamowin kīkīstahāwin → māmitonēyihtamowina',
    skillsLoadFailed: 'Kiskēyihtamowina namōya kī-pēhtākē',
    toolsetsRefreshFailed: 'Atoskêwina namôya kîhtwâm mâcihtâwak.',
    skillEnabled: 'Mamâhtâwisiwin mâcihtâw.',
    skillDisabled: 'Mamâhtâwisiwin nakatâw.',
    toolsetEnabled: 'Atoskêwin mâcihtâw.',
    toolsetDisabled: 'Atoskêwin nakatâw.',
    sortMostUsed: 'Kihci-âpacihtâw',
    sortMostUsedDesc: '↓ Kihci-âpacihtâw',
    sortLeastUsedAsc: '↑ Namôya kihci-âpacihtâw',
    enableAll: 'Kakikê mâcihtâ',
    disableAll: 'Kakikê nakatâ',
    disableUnused: 'Nakatâ namôya âpacihtâwina',
    bulkNoChange: 'Namôya kîkway kîhtwâm kîskisihtâkwan.',
    provenance: {
      agent: 'Kiskêyihtam',
      bundled: 'Kîsihtâw',
      hub: 'Nâwatin'
    },
    changesApplyNewSessions: 'Kîskisihtâwina kîhtwâm mâcihtâwina itôtâwak.',
    skillUpdated: 'Mamâhtâwisiwin kîhtwâm kîskisihtâw.',
    edit: 'Kîskisihtâ',
    archive: 'Kîsihtâ',
    sortAlpha: 'A–Ž',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} skupova alata omogućen`,
    configureToolset: label => `Konfiguriraj ${label}`,
    toggleToolset: label => `Prebaci ${label} skup alata`,
    appliesToNewSessions: name => `${name} primjenjuje se na nove sesije.`,
    failedToUpdate: name => `Ažuriranje ${name} nije uspjelo`,
    bulkUpdated: count => `Ažurirano ${count} ${count === 1 ? 'item' : 'items'} za nove sesije.`,
    usageCount: count => `korišteno ${count}×`,
    emptyNoneFound: noun => `Nema pronađenih ${noun}`,
    emptyNothingMatches: query => `Ništa ne odgovara „${query}”.`,
    emptyNoneAvailable: noun => `Još nema dostupnih ${noun}.`,
    tabPlugins: 'ᐱᓂᐦᑕ',
    searchPlugins: 'ᐊᐱᓂᐦᑕ ᐱᓂᐦᑕ…',
    pluginsCount: n => `${n} ᐊᔨᔨᓱᐊᒧᐠ`,
    pluginsEmptyTitle: 'ᐱᓂᐦᑕ ᓂᐦᑕ ᐊᐱᓂᐦᑕ',
    pluginsEmptyDesc: 'Git ᓂᐦᑕ ᐱᓂᐦᑕ ᓂᐦᑕ ᐊᐱᓂᐦᑕ ᓂᐦᑕ ᐊᐱᓂᐦᑕ ᓂᐦᑕ ᐊᐱᓂᐦᑕ',
    pluginsNoMatch: 'āniy kīcisowin kīcisow',
    pluginsLoadFailed: 'kīcisowin āniy kīcisow',
    pluginsInstall: 'ᒫᐄᐠᐄᐠ',
    pluginsInstallOk: name => `kīcisowin "${name}" kīcisow`,
    pluginsInstallFailed: 'kīcisowin āniy kīcisow',
    pluginsInstallPlaceholder: 'owner/repo nīcis https://github.com/owner/repo',
    pluginsRescan: 'kīcisow',
    pluginsRescanFailed: 'kīcisow āniy kīcisow',
    pluginsStatusDisabled: 'āniy kīcisow',
    pluginsStatusEnabled: 'kīcisow',
    pluginsSearchFailed: 'GitHub kīcisow āniy kīcisow',
    pluginsDiscoverAction: query => `GitHub kīcisow "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositories tagged openamer-plugin ᐄᐠᐄᐠ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `āniy GitHub "${query}" — kīcisow openamer-plugin topic, GitHub kīcisow āniy kīcisow. owner/repo kīcisow.`,
    pluginsStatusInactive: 'āniy kīcisow',
    pluginsToggleFailed: 'kīcisowin kīcisow āniy kīcisow'
  },
  starmap: {
    title: 'Kiskisowin masinahikan',
    close: 'Kipaha kiskisowin masinahikan',
    refresh: 'Kîhtwâm kâhcitin',
    memory: 'Kiskisowin',
    filterAll: 'Kahkiyaw',
    filterUsed: 'Kâ-âpacihcikâtêki',
    filterLearned: 'Kiskinohamâkosiwin',
    viewGraph: 'Masinahikan',
    loadFailed: 'Namôya kîhcitin kiskisowin masinahikan',
    loading: 'Kâhcitin…',
    emptyTitle: 'Namôya kîkway kâ-kiskinohamâkosit kîta',
    emptyDesc: 'Kîspin OpenAmer kiskêyihtamowina êkwa kiskisowina kâ-osîhtât kâ-atoskêtin, ôta wâpâtik.',
    share: 'Mâmawi-âpacih masinahikan',
    shareHint:
      'Kopîhkan kôda kâ-mâmawi-âpacihcikâtêki ôma masinahikan, êkwa pihkohkan kîkway kâ-kâhcitinaman. Namôya kiskisowin êkwa kiskêyihtamowin masinahikan kâ-âhci; itastêw ôma kâ-âhci.',
    shareTitle: 'Pêhtin / itôta masinahikan',
    sharePlaceholder: 'Pihkohkan masinahikan kôda…',
    copy: 'Kopîhkan masinahikan kôda',
    copied: 'Kîkopîhcikâtêw!',
    importMap: 'Pêhtin masinahikan',
    importBtn: 'Kâhcitin',
    importEmpty: 'Asipēham mēp masinahikan kā-pēhtaman.',
    importedBadge: 'Pēhtamihk mēp masinahikan',
    resetToMine: 'Kīwē nimēp masinahikan',
    subtitle: (nodes, clusters) => `${nodes} vještina u ${clusters} kategorija`,
    importSuccess: nodes => `Učitana karta s ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Kipaham sāpējēntak',
    title: 'Ōhcih mistik',
    subtitle: 'Pimācihiwēwin sāpējēnt mēkwāc kīsihtāwin.',
    emptyTitle: 'Namōya pimācihiwēw sāpējēntak',
    emptyDesc: 'Kīspin kīsihtāwin miyāwēw atoskēwin, awāsisak sāpējēntak pētotēwak ōta.',
    running: 'Pimipayin',
    failed: 'Namōya kī-isihtāw',
    done: 'Kīsihtāw',
    streaming: 'Pētotēwin',
    files: 'Masinahikana',
    ageNow: 'mēkwāc',
    moreFiles: count => `+${count} više datoteka`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} radnika`,
    workersActive: count => `${count} aktivan`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} mislyk`,
    toolsCount: count => `${count} gereedschappe`,
    filesCount: count => `${count} lêers`,
    updatedAgo: age => `opdateer ${age}`,
    ageSeconds: seconds => `${seconds}s gelede`,
    ageMinutes: minutes => `${minutes}m gelede`,
    ageHours: hours => `${hours}u gelede`,
    ageDays: days => `${days}d gelede`,
    durationSeconds: seconds => `${seconds} ᑎᐸᐦᐃᑲᓂᓯᓴ`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}s`,
    tokens: value => `${value} tokena`
  },
  commandCenter: {
    close: 'Kipaham itōhtēwin mīkiwāhp',
    paletteTitle: 'Itōhtēwin masinahikan',
    back: 'Kīwē',
    searchPlaceholder: 'Nānātawāpahkē sēšanak, wāpahkēwinak, itōhtēwinak',
    goTo: 'Itōhtē',
    goToSession: 'Itōhtē sēšan',
    branches: 'Oskanana',
    commands: 'Itotamowina',
    commandCenter: 'Itotamowin Nayaw',
    appearance: 'Itāpisowin',
    settings: 'Kiskinohamākēwina',
    changeTheme: 'Astanē itāpisowin',
    changeColorMode: 'Astanē onākīwin itotamowin…',
    pets: {
      title: 'Pimācihowina',
      placeholder: 'Nātotā pimācihowina…',
      loading: 'Ē-pimipayik petdex itāpisowina…',
      error: 'Namōya kī-takosihk petdex itāpisowina.',
      staleBackend: 'Kīhtwām matwēh OpenAmer ē-wī-āpacihotamāk pimācihowina — kī-pē-onīkānāwiw kā-ohci-pēhtawēk.',
      empty: 'Namōya pimācihowina kī-itēyihtākwan.',
      turnOff: 'Āstēh',
      turnOn: 'Wāpahē',
      installed: 'Kī-astahk',
      generatedTag: 'Kī-itōcikātew',
      adoptFailed: 'Namōya kī-kī-awihtamāk anihi pimācihowina.',
      toggleFailed: 'Namōya kī-kī-āstēhtamāk anihi pimācihowina.',
      noneAvailable: 'Namōya pimācihowina kī-astahk — kīkway kī-āyāwētamāk ōta ē-wī-astahk.'
    },
    generatePet: {
      title: 'Ôsihtâ pisiskiwa',
      placeholder: 'Wêtamô pisiskiwa ka-ôsihtâyahk…',
      promptHint: 'Masinahô wêtamôwin, mêkwâc pahkisihk Enter ohci nêwo itâpiwin.',
      readyHint: 'Pahkisihk Enter ohci nêwo itâpiwin kîchi wêtamôwin.',
      generate: 'Ôsihtâ',
      generating: 'Ê-ôsihtâhk…',
      retry: 'Kîhtwâm koci',
      hatch: 'Pohci',
      spawning: 'Ê-pohcihk…',
      hatching: 'Ê-pohcihk kipisiskiw…',
      hatchingSub: 'Ê-pimâtisihk…',
      hatched: 'Kî-pohciw!',
      hatchComposing: 'Ê-mâmawôsihtâhk…',
      hatchSaving: 'Kêyâpic ôma…',
      namePlaceholder: 'Ishitâ kipisiskiwa',
      staleBackend: 'Âkîhtâ OpenAmer ohci ôsihtâ pisiskiwa.',
      backgroundHint: 'Kipahkisin ôma — OpenAmer kakî wîhtamôk kîspin kîsihtâw.',
      slowProviderHint: 'Nâspic mînitiwa ôma.',
      remix: 'Mînawâcîhtâ',
      remixConfirmTitle: 'Mînawâcîhtâ ôma itâpiwin?',
      remixConfirmBody: 'Ōma mamihcihtāw oskayi masinahikanisa, ōma kā-mācihtāk. Kīhtwām nakinēyihtam.',
      genericError: 'Mamihcihtāwin wanihikātēw — kīhtwām itōtam āta kīkīhtam kīkway.',
      referenceImageTooLarge: 'Nakwatēwin pictōw mistahi. Āpacihtā kā-mwēstāsik 16 MB.',
      referenceImageInvalid: 'Nama kīkī-ayamihtāw ōma nakwatēwin pictōw. Āpacihtā PNG, JPG, WebP, āta GIF.',
      adopt: 'Kīkīhtam',
      startOver: 'Kīhtwām māci',
      hatchRow: (_state, done, total) => `Skets raamwerk ${done} van ${total}…`
    },
    installTheme: {
      title: 'Ashtā itāskonikēwin…',
      pageTitle: 'Ashtā itāskonikēwin',
      placeholder: 'Nānātawāpam VS Code atawēwikamik...',
      loading: 'Nānātawāpamēkēwin VS Code atawēwikamik...',
      error: 'Nama kīkī-itohtēw VS Code atawēwikamik.',
      empty: 'Nama kīkway itāskonikēwin kā-nakwatēk.',
      install: 'Ashtā',
      installing: 'Ashtākē...',
      installed: 'Ashtāw',
      installs: count => `${count} installeerings`
    },
    settingsFields: 'Kīkī-itotamowin masinahikanisa',
    mcpServers: 'MCP kā-atoskēcik',
    archivedChats: 'Kā-kīpahikātēki kīkēwinisa',
    sections: {
      maintenance: 'Nākatēyimowin',
      sessions: 'Atōskēwinisa',
      system: 'Sistêm',
      usage: 'Apatisowin'
    },
    sectionDescriptions: {
      maintenance: 'Nâtawâpihcikêwin, bâkap, kânawêyihtam, kiskisiwin',
      sessions: 'Nâtônâkwâ, kîkway kâ-isi-atoskâtahk sêson',
      system: 'Ispîhcikêwin, masinahikan, atoskêwin sistêm',
      usage: 'Tôken, kîkway kâ-isi-masinahikêhk, kiskinwahamâkosiwin'
    },
    nav: {
      newChat: {
        title: 'Oski sêson',
        detail: 'Mâcihtâ oski sêson'
      },
      settings: {
        title: 'Kîkway kâ-isi-atoskâtahk',
        detail: 'Kîkway kâ-isi-atoskâtahk OpenAmer'
      },
      skills: {
        title: 'Kaskihtâwin',
        detail: 'Kiskinwahamâkosiwin, atoskêwin, MCP sêwâ'
      },
      messaging: {
        title: 'Pîkiskwêwin',
        detail: 'Mâcihtâ Telegram, Slack, Discord, kîkway'
      },
      artifacts: {
        title: 'Kâ-osihtâcik',
        detail: 'Nâtônâkwâ kâ-osihtâcik'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sêson pânêl',
        detail: 'Nâtônâkwâ, pin, kîkway kâ-isi-atoskâtahk sêson'
      },
      system: {
        title: 'Sistêm pânêl',
        detail: 'Gateway ispîhcikêwin, masinahikan, mâcihtâ/oskayihtâ'
      },
      usage: {
        title: 'Āpacihtāwin masinahikan',
        detail: 'Tōkin, tipēyimisowin, kiskēyihtamowin itohtēwin'
      }
    },
    providerNavigate: 'Pimohtē',
    providerSessions: 'Sēšinak',
    refresh: 'Māmawinitohtam',
    refreshing: 'Māmawinitohtam...',
    noResults: 'Namōya kīkway kī-miskaw.',
    pinSession: 'Kakēpinitē sēšin',
    unpinSession: 'Pōni-kakēpinitē sēšin',
    exportSession: 'Pēhci-itohtē sēšin',
    deleteSession: 'Kīhtinē sēšin',
    noSessions: 'Namōya sēšinak.',
    gatewayRunning: 'Pēhtamākēwin iskwāhtēm pimipahtāw',
    gatewayStopped: 'Pēhtamākēwin iskwāhtēm pōni-pimipahtāw',
    restartGateway: 'Māci-pimipahtā iskwāhtēm',
    gatewayRestartFailed: 'Iskwāhtēm māci-pimipahtā namōya kīsihtāw.',
    updateOpenAmer: 'Mēskanawē OpenAmer',
    actionRunning: 'pimipahtāw',
    actionDone: 'kīsihtāw',
    actionFailed: 'namōya kīsihtāw',
    actionStartedWaiting: 'Itōtamowin kīmācihtāw, tāpisinowin kīhtwām...',
    loadingStatus: 'Tāpisinowin kā-pīhtokēk...',
    recentLogs: 'Kētahtawē masinahikana',
    noLogs: 'Namōya masinahikana kā-pīhtokēk.',
    statSessions: 'Mācihtāwinak',
    statApiCalls: 'API tāpicikēwina',
    statTokens: 'Tokena pīhtokē/isihtwā',
    statCost: 'Ītipisotākēwin kīkisēpāya',
    loadingUsage: 'Āpacihtāwin kā-pīhtokēk...',
    retry: 'Kīhtwām',
    dailyTokens: 'Kīkisēpā tokena',
    input: 'Pīhtokēwin',
    output: 'Isihtwāwin',
    noDailyActivity: 'Namōya kīkisēpā itōtamowin.',
    topModels: 'Kīkīcihtā modela',
    noModelUsage: 'Namōya kētahtawē modela āpacihtāwin.',
    topSkills: 'Kīkīcihtā kiskēyihtamowina',
    noSkillActivity: 'Namōya kiskēyihtamowin itōtamowin.',
    logFile: 'Masinahikana masinahikan',
    logLevel: 'Kīkīcihtāwin',
    logSearchPlaceholder: 'Nōtinikē masinahikanēhi...',
    maintenance: {
      runOps: 'Nātawāpikēwin',
      doctor: 'Mācihtā nātawāpikēw',
      doctorDesc: 'Nātawāpikē kā-āpacihcikātēk, kā-nakāstamihk, ēkwa kā-miyācik',
      securityAudit: 'Kīkīwayēwin nātawāpikēwin',
      securityAuditDesc: 'Nātawāpikē kā-nakāstamihk ēkwa kiskēyihtamowina kā-ōhcitākosit',
      backup: 'Ōsihtā kā-kihtēyihtākosit',
      backupDesc: 'Pahkēkinā kā-nakāstamihk, kā-kiskēyihtamān, kiskēyihtamowina, ēkwa kā-mācihtākosit',
      debugShare: 'Pakitin nātawāpikēwin',
      debugShareDesc: 'Pōnihtā masinahikan kā-pāskitēk + masinahikanēhi, nakācikē kā-pakitinikātēk (kā-nipahikātēk 6h)',
      debugShareRunning: 'Pōnihtā nātawāpikēwin masinahikan...',
      debugShareLinks: 'Pakitin masinahikanēhi',
      debugShareFailed: 'Pakitin nātawāpikēwin kā-nōkosit',
      copyLink: 'Kīkinā masinahikan',
      linkCopied: 'Kīkinākātēw masinahikan',
      curator: 'Kiskēyihtamowin kanawēyimikēw',
      curatorDesc: 'Pīhtawāw nātawāpikēwin kā-kihtēyihtākosit kiskēyihtamowina kā-ōsihtācik',
      curatorPaused: 'Pōnihtākwan',
      curatorActive: 'Mācihtākwan',
      curatorDisabled: 'Kā-nipahikātēk',
      curatorNeverRan: 'Namōya kī-ispayin',
      pause: 'Pōni',
      resume: 'Māci',
      runNow: 'Ispayihta anohc',
      memoryData: 'Kiskisiwin itōta',
      memoryDataDesc: 'Kiskisiwin masinahikana kā-akotēki kahkiyaw mācihowin',
      builtinMemory: 'kā-astēki',
      memoryFile: 'Kā-itohtahk kiskisiwin (MEMORY.md)',
      userFile: 'Kā-apahkwāt itāpiwin (USER.md)',
      empty: 'Pakwāhi',
      resetMemory: 'Kīsihtā kiskisiwin',
      resetUser: 'Kīsihtā itāpiwin',
      resetAll: 'Kīsihtā nīsō',
      resetFailed: 'Kiskisiwin kīsihtāwin namōya kī-ispayin',
      running: 'Ispayin...',
      viewLog: 'Itohtāwin masinahikan',
      curatorLastRun: when => `Laaste loop ${when}`,
      memoryProvider: name => `Aktiewe voorsienier: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Verwyder ${target}? Dit kan nie ongedaan gemaak word nie.`,
      resetDone: files => `Verwyder ${files}.`,
      actionStarted: name => `${name} begin — log volg...`,
      actionFailed: name => `${name} het nie begin nie`
    },
    startInBranch: branch => `Nuwe gesprek in ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiewe sessies ${count}`,
    days: count => `${count} ᑮᓯᑳᐘ`,
    actualCost: cost => `werklik ${cost}`,
    noUsage: period => `Geen gebruik in die laaste ${period} dae nie.`,
    actions: count => `${count} aksies`
  },
  messaging: {
    search: 'Nānātohtā masinahikewin...',
    loading: 'Kā-pēhtāk masinahikewin pimācihowina...',
    loadFailed: 'Namōya kī-pēhtāk masinahikewin pimācihowina',
    states: {
      connected: 'Kī-āskawēw',
      connecting: 'Ē-itasinahk',
      disabled: 'Kīsipayihtāw',
      fatal: 'Māyātākwan',
      gateway_stopped: 'Pīkiskwēwin iskwāhtēw kī-nipahihtāw',
      not_configured: 'Kā-mācihitōtamihk',
      pending_restart: 'Kā-kīhci-pimātisinihk',
      retrying: 'Ē-kīhci-kīkwēyihcikēt',
      startup_failed: 'Mācihitōwin kī-nāhihtāw'
    },
    unknown: 'Namōya kiskēyihtākwan',
    hintPendingRestart: 'Kīhci-pimātisin iskwāhtēw kā-nakacipayik ohci, ē-āpacihtāyan ōma kīkway.',
    hintGatewayStopped: 'Mācihitō iskwāhtēw kā-nakacipayik ohci, ē-itasinahk.',
    credentialsSet: 'Kī-astāw masinahikan',
    needsSetup: 'Kā-mācihitōtamihk',
    gatewayStopped: 'Pīkiskwēwin iskwāhtēw kī-nipahihtāw',
    getCredentials: 'Nōtinā ki-masinahikan',
    openSetupGuide: 'Yōhtēn mācihitōwin masinahikan',
    required: 'Kā-nōtēyihtamihk',
    recommended: 'Kā-nahēyihtamihk',
    noTokenNeeded:
      'Ōma kīkway namōya nōtēyihtam token ōta. Āpacihta mācihitōwin masinahikan ispimihk, ēkwa āpacihta ōma nīhtāk.',
    enabled: 'Āpacihtāw',
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Naskomowin isi',
        help: 'nīkān, kākikē, ēkā'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kākikē Discord kā-apacitācik kwayaskwēyihtam',
        help: 'Kā-osīhtāwin ēsa. Kīspin kwayask, awiyak kā-pēhotāt pēhotamākēs ēkā kā-kwayaskwēyihtamihk.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Kīwē-cīmān ID',
        help: 'Cīmān kōtā pēhotamākēs kā-pēhotāt kā-nīkānītōtamākēwin (cron kā-ohpikihk, kā-kiskisōmitākēwin).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Kīwē-cīmān isihowin',
        help: 'Kīwē-cīmān kā-wāpahkihk isihowin kā-masinahikēwin ēkwa kā-wāpahkihk.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kākikē iMessage kā-apacitācik kwayaskwēyihtam',
        help: 'Kīspin kwayask, ēkā BlueBubbles kā-kwayaskwēyihtamihk.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kākikē Mattermost kā-apacitācik kwayaskwēyihtam'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kīwē-cīmān'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kākikē QQ kā-apacitācik kwayaskwēyihtam'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ kīwē-cīmān',
        help: 'Cīmān ēkwa māmawin kā-nīkānītōtamākēk cron kā-ispayik.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ kīwē-cīmān isihowin'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack pēhotamākēs token',
        help: 'Apacihtā pēhotamākēs token OAuth & Permissions kā-ohci, kīspin kī-osīhtāt kī-Slack app.',
        placeholder: 'Pāstē Slack pēhotamākēs token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack kā-ohpikihk token',
        help: 'Apacihtâhkan tôkên app-level kâ-miyikâkopanêk ohci Socket Mode.',
        placeholder: 'Astiâhkan Slack app tôkên'
      },
      SIGNAL_ACCOUNT: {
        help: 'Akihcikēwin kā-masinahikātēk kit-signal-cli bridge',
        label: 'Pêhâw itasinahikan'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal kā-āpacihtācik kā-nakātēk',
        help: 'Kā-naskomē. Comma ohci kā-papākihtēk Signal identifiers'
      },
      WHATSAPP_ENABLED: {
        label: 'Kīhci-āpacihtā WhatsApp bridge',
        help: 'Toggle kā-papāmihtēk kā-isi-masinahikēt. Kīkway kā-kiskēyihtaman ēkā āpacihtā'
      },
      WHATSAPP_MODE: {
        label: 'Bridge isi-āpacihtāwin'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp kā-āpacihtācik kā-nakātēk',
        help: 'Kā-naskomē. Comma ohci kā-papākihtēk phone numbers ēkwa WhatsApp IDs'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot masinahikan',
        help: 'Ōhcihkan bot @BotFather, mīna askihkēhkan masinahikan kā-miyikwēt.',
        placeholder: 'Askihkēhkan Telegram bot masinahikan'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Kā-āpacihtācik Telegram user ID',
        help: 'Kīkway kā-nahēyihtamihk. comma kā-āyācikēcik number ID @userinfobot. Namōya ōma, awiyak kī-DM bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL kā-āpacihtācik',
        help: 'Kīkway piko kā-āpacihtācik network kā-kīhtwām Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot masinahikan',
        help: 'Ōhcihkan application Discord Developer Portal, atoskēhkan bot, mīna askihkēhkan masinahikan.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Kā-āpacihtācik Discord user ID',
        help: 'Kīkway kā-nahēyihtamihk. comma kā-āyācikēcik Discord user ID.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Kâ-naskomint Slack ayisiyiniwak ID',
        help: 'Kâ-naskwahamihk. Slack ayisiyiniwak ID, kâ-pâskisikâtêk ,'
      },
      MATTERMOST_URL: {
        label: 'Sêrvêr URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tôkên'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Kâ-naskomint ayisiyiniwak ID',
        help: 'Kâ-naskwahamihk. Mattermost ayisiyiniwak ID, kâ-pâskisikâtêk ,'
      },
      MATRIX_HOMESERVER: {
        label: 'Kâ-wîkiyân sêrvêr URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Pâhtâk tôkên'
      },
      MATRIX_USER_ID: {
        label: 'Bot ayisiyiniw ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Kâ-naskomint Matrix ayisiyiniwak ID',
        help: 'Kâ-naskwahamihk. Ayisiyiniwak ID, kâ-pâskisikâtêk ,, @user:server kâ-isi-itasinahkêk.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal asikan URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL: signal-cli REST asikan kâ-pimohcikêt.'
      }
    },
    disabled: 'Namōya kī-āpacihtāw',
    unsavedChanges: 'Namōya kī-masinahikātēk',
    saving: 'Ē-masinahikātēk...',
    saveChanges: 'Masinahikēhkan',
    saved: 'Kī-masinahikātēw',
    replaceValue: 'Āswapinikēhkan kā-āyācikēcik',
    openDocs: 'Pakwāstahkēhkan masinahikana',
    restartToApply: 'Ōma kā-āyācikēcik kī-isi-pimācihow kīhtwām kā-mācīhtēk gateway.',
    restartToReconnect: 'Ōhi kā-ōhcihtācik kī-isi-pimācihow kīhtwām kā-mācīhtēk gateway.',
    advanced: count => `Gevorderd (${count})`,
    clearField: key => `Maak ${key} skoon`,
    enableAria: name => `Skakel ${name} in`,
    disableAria: name => `Skakel ${name} uit`,
    platformEnabled: name => `${name} ingeschakel`,
    platformDisabled: name => `${name} uitgeschakel`,
    setupSaved: name => `${name} opstelling gestoor`,
    keyCleared: key => `${key} skoongemaak`,
    setupUpdated: name => `${name} opstelling was bygewerk.`,
    failedUpdate: name => `Nie geluk om ${name} by te werk nie`,
    failedSave: name => `Nie geluk om ${name} te stoor nie`,
    failedClear: key => `Nie geluk om ${key} skoon te maak nie`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks nānātawāpahtam...',
    loading: 'Webhooks kā-pē-pipohk...',
    loadFailed: 'Webhooks kā-kī-pōni-pē-pipohk',
    hint: 'Subscription kā-isi-masinahikātēk kīhci-pipohk kīspin receiver kā-papāmihtēk. Disabled subscriptions kā-pē-ispanik events pōni-pēhtam',
    empty: 'Webhook subscriptions nama mēkwāc',
    disabledTitle: 'Webhook receiver pōni-āpacihtākēw',
    disabledBody:
      'Webhooks kīkway kā-papāmihtēk gateway platform. Ōta kīhci-āpacihtā ta-pē-pēhtahk HTTP events; chat channels kīhci-āpacihtākēw kēkāc subscription kā-pē-... Telegram, Discord, Slack ēkwa kotak channel',
    enable: 'Kīhci-āpacihtā webhooks',
    enabling: 'Kā-kīhci-āpacihtākēk...',
    enableRow: 'Kīhci-āpacihtā',
    disableRow: 'Pōni-āpacihtā',
    delete: 'Naskwēstam',
    deliverOptions: {
      github_comment: 'GitHub itwêwin',
      log: 'Masinahikêwin',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    deleting: 'Ê-siwinahkâtêk...',
    deleted: 'Kî-siwinahkâtêw webhook',
    deleteTitle: 'Siwinahkê webhook',
    deleteDescPrefix: 'Ôma kâkikê wî-kwayâtêw',
    deleteDescSuffix: '. Namôya kîhtwâm kî-isi-astâw.',
    newSubscription: 'Ohci subscription',
    restarting: 'Gateway kîhtwâm ê-mâcîhtêk...',
    restartNeeded: 'Kî-astâw webhookak, êkwa gateway kîhci-kîhtwâm mâcîhtêw êsa receiver kâ-kî-ohpikihk.',
    restartGateway: 'Kîhtwâm mâcîhtê gateway',
    restartingGateway: 'Ê-kîhtwâm-mâcîhtêk...',
    enabledRestarting: 'Webhookak kî-astâw; gateway kîhtwâm ê-mâcîhtêk...',
    all: '(kâkikê)',
    deliverOnly: 'itôhtê mâka',
    createdTitle: 'Kî-ositâw subscription',
    createdSecretHint: 'Mamâhtâw kîmôciwin mêkwâc — pêyakwâw wâpâtêw.',
    webhookUrl: 'Webhook ê-âpacihcikâtêk URL',
    secretOnce: 'Kîmôciwin (pêyakwâw wâpâtêw)',
    done: 'Kîsihtâw',
    fieldName: 'Isihkâson',
    fieldNamePlaceholder: 'tâpiskôc github-push',
    fieldDescription: 'Kiskêyihtamowin',
    fieldDescriptionPlaceholder: 'Kîkwây ôma webhook itôtam (namôya miyâkomin)',
    fieldEvents: 'Kâ-isihkâtêk',
    fieldEventsPlaceholder: 'Comma ohci kîhci; namôya kîkway kîhci = kâkikê',
    fieldSkills: 'Kaskihtâwin',
    fieldSkillsPlaceholder: 'Comma ohci kaskihtâwin isiyihkâson (namôya miyâkomin)',
    fieldDeliver: 'Kâ-itohtahk',
    fieldDeliverOnly: 'Payload eta itohtah',
    fieldPrompt: 'Kiskinohamâkêwin',
    fieldPromptPlaceholder: 'Kiskinohamâkêwin kâ-itôtahk kâ-pêhtahk webhook (namôya miyâkomin)',
    nameRequired: 'Isiyihkâson miyâkomin',
    create: 'Osihtâ',
    creating: 'Osihtâ...',
    created: 'Kî-osihtâw',
    copy: 'Nôhkwê',
    subscriptions: (count: number) => `Pretplate (${count})`,
    enabled: (name: string) => `ᐊᐸᒋᐦᑖᑲᐣ: "${name}"`,
    disabled: (name: string) => `ᑭᐱᑎᓇᐣ: "${name}"`,
    deleteFailed: (name: string) => `ᓇᒨᔭ ᑮ ᑳᓰᐦᐃᑳᑌᐤ "${name}"`,
    toggleFailed: (name: string) => `ᓇᒨᔭ ᑮ ᐅᐢᑭᓇᐦᑖᑲᓂᐤ "${name}"`,
    restartFailed: (detail: string) => `ᓇᒨᔭ ᑮ ᒦᓇ ᒫᒋᐦᑖᑲᓂᐤ ᐱᐦᑐᑫᐏᐣ${detail}`,
    createFailed: (detail: string) => `ᓇᒨᔭ ᑮ ᐅᓯᐦᒋᑳᑌᐤ: ${detail}`
  },
  profiles: {
    close: 'Kîpah itâsowina',
    nameHint:
      'Papâsîs masinahikanisa, akihcikêwinisa, pîkonikana, êkwa asawâpikana. Kîkway kâ-masinahikêt kêhtê masinahikanis kâkî akihcikêwinis.',
    title: 'Itâsowina',
    search: 'Nâtamaw itâsowina...',
    loading: 'Itâsowina pimipayiwa...',
    newProfile: 'Oski itâsowin',
    allProfiles: 'Kahkiyaw itâsowina',
    showAllProfiles: 'Wâpahtah kahkiyaw itâsowina',
    manageProfiles: 'Wîcihitâ itâsowina…',
    color: 'Têwêwin…',
    autoColor: 'Kâ-itôhtît',
    noProfiles: 'Namôya itâsowina êkwa.',
    selectPrompt: 'Nakôn itâsowin kâ-wâpahtaman kiskêyihtamowin.',
    refresh: 'Oskîhtâ itâsowina',
    refreshing: 'Oskîhtâw itâsowina...',
    default: 'kâ-nakâtamôhk',
    env: 'ayâwin',
    defaultBadge: 'Kâ-nakâtamôhk',
    rename: 'Mîna isinikâ',
    renameMenu: 'Āhkami-itēyihcikē…',
    editSoul: 'Māmawinikē SOUL.md…',
    copySetup: 'Kōpīstam kīkīwin',
    copying: 'Kōpīstam...',
    modelLabel: 'Itāpīsim',
    skillsLabel: 'Kiskēyihtamowina',
    notSet: 'Namōya astēw',
    soulDesc: 'Kihci-kakwēcimowin ēkwa itāpīsimowin kiskinohamākēwin kā-astēki ōma itāpīsimowin.',
    soulOptional: 'kakwēcih',
    soulPlaceholderCloned: 'kōpīstākwan',
    soulPlaceholderEmpty: 'namōya kīkway',
    unsavedChanges: 'Namōya kī-kanawēyihtamihk',
    loadingSoul: 'Pētapinam SOUL.md...',
    emptySoul: 'Namōya kīkway SOUL.md — mācihta masinahikē itāpīsimowin...',
    saving: 'Kanawēyihtam...',
    saveSoul: 'Kanawēyihtam SOUL.md',
    deleteTitle: 'Nakatahā itāpīsimowin?',
    deleteDescPrefix: 'Ōma kā-nakatahahk',
    deleteDescMid: 'ēkwa kā-...',
    deleteDescSuffix: 'masinahikēwin. Namōya kīkway kī-...',
    deleting: 'Kā-kwanēstāhk...',
    createDesc:
      'Itāpisiniwina pēyak pēyak OpenAmer pimācihowina: pēyak pēyak āpacihtāwina, kiskēyihtamowina, ikwa SOUL.md.',
    nameLabel: 'Wīhowin',
    cloneFrom: 'Ohci kā-isihtāhk',
    cloneFromNone: 'Namakāw (pakān)',
    cloneFromDesc: 'Isihtāw āpacihtāwina, kiskēyihtamowina, ikwa SOUL.md ohci kā-āyācikātēk itāpisiniwin.',
    cloneFromDefault: 'Ohci kā-āpacihtāhk',
    cloneFromDefaultDesc: 'Isihtā āpacihtāwina, kiskēyihtamowina, ikwa SOUL.md ohci kī-kā-āpacihtāhk itāpisiniwin.',
    nameRequired: 'Wīhowin kīkway kā-āpacihtāhk.',
    creating: 'Kā-osihtāhk...',
    createAction: 'Osihtā itāpisiniwin',
    renameTitle: 'Mēskotā itāpisiniwin',
    renameDescPrefix:
      'Kā-mēskotāhk kīkway kā-isihtākwan itāpisiniwin kīkway kā-āyācikātēk ikwa kīkway kā-āpacihtāhk masinahikanisa isinīkēhk',
    renameDescSuffix: '.',
    newNameLabel: 'Oskāy wīhowin',
    renaming: 'Kā-mēskotāhk...',
    created: 'Kī-osihtāw itāpisiniwin',
    renamed: 'Kī-mēskotāw itāpisiniwin',
    deleted: 'Kī-kwanēstāw itāpisiniwin',
    setupCopied: 'Kī-isihtāw kā-āpacihtāhk itwēwin',
    soulSaved: 'SOUL.md kî-kanawêyihtam',
    failedLoad: 'Namôya kî-nôkwan profiles',
    failedDelete: 'Namôya kî-nâsipitam profile',
    failedCopy: 'Namôya kî-masinaham setup command',
    failedLoadSoul: 'Namôya kî-nôkwan SOUL.md',
    failedSaveSoul: 'Namôya kî-kanawêyihtam SOUL.md',
    failedCreate: 'Namôya kî-osihtâw profile',
    failedRename: 'Namôya kî-ispasinaham profile',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `ᐊᐸᒋᐦᑖ ${name}`,
    actionsFor: name => `ᐃᓯᒋᑫᐏᓇ ᐅᐦᒋ ${name}`,
    colorFor: name => `ᐃᓯᓈᑿᓐ ᐅᐦᒋ ${name}`,
    setColor: color => `ᐊᐢᑕ ᐃᓯᓈᑿᓐ ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ᐃᑕᔓᐍᐏᓐ / ᐃᓯᔨᐦᑳᓱᐏᓐ ᐅᒪ ᐅᐦᒋ ᐊᒋᒧᐏᓐ.
ᓇᑲᑕ ᐁᑳ ᑫᑿᓐ ᒋᐢᑕᔨᐣ ᑭᒋ ᑲᓇᐍᔨᐦᑕᒪᐣ ${mode} ᓃᑳᓂ ᐊᐢᑌᐏᓐ.`,
    invalidName: hint => `ᐁᑳ ᒥᔪᐸᔨᐠ ᐏᔨᐦᒋᑳᓱᐏᓐ. ${hint}`
  },
  cron: {
    close: 'kipaha cron',
    title: 'kî-itôtamâkêwina atoskêwina',
    search: 'nânâpêhcihcikê cron atoskêwina...',
    loading: 'nôkwan cron atoskêwina...',
    states: {
      enabled: 'kî-ohci-pimipayiw',
      scheduled: 'kî-itôtamâkêw',
      running: 'pimipayiw',
      paused: 'pôni-pimipayiw',
      disabled: 'namôya kî-ohci-pimipayiw',
      error: 'mamahcâw',
      completed: 'kî-kîsihtâw'
    },
    deliveryLabels: {
      local: 'ôma desktop',
      email: 'Ēmēl',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Ayamihēwi-kīsikāw',
      '1': 'Pōni-ayamihēwi-kīsikāw',
      '2': 'nîso-kîsikâw',
      '3': 'nisto-kîsikâw',
      '4': 'nêwo-kîsikâw',
      '5': 'niyânan-kîsikâw',
      '6': 'mâtinâwi-kîsikâw',
      '7': 'ayamihêwi-kîsikâw'
    },
    topOfHour: 'kahkiyaw kîkî kihci',
    newCron: 'oski cron',
    emptyDescNew:
      'cron expression ohci itôtamôwin kîkî-ohcîhtâ. OpenAmer ka-âpacihtâw êkwa ka-pêhtâkwanihk kâ-nâtawâcihoyan ita.',
    emptyDescSearch: 'âpacihtâ mâwacihk nânitawâcikan',
    emptyTitleNew: 'namôya mêkwâc kîkî-ohcîhtâwinak',
    emptyTitleSearch: 'namôya itêyihtamihk',
    last: 'kîkî:',
    next: 'nîkân:',
    noRuns: 'namôya mêkwâc âpacihtâwinak',
    manage: 'kîkî-isi-âpacihtâ',
    showRuns: 'wâh-âpacihtâwinak',
    hideRuns: 'kâkî-âpacihtâwinak',
    runHistory: 'âpacihtâwin-âcimowin',
    actionsTitle: 'cron ohcîhtâwin itôtamôwinak',
    resume: 'Cron kîhtwâm mâcihtâ',
    pause: 'Cron kipâ',
    resumeTitle: 'Kîhtwâm mâcihtâ',
    pauseTitle: 'Kipâ',
    triggerNow: 'Mêkwâc mâcihtâ',
    edit: 'Cron pimpahcikê',
    deleteTitle: 'Cron itôtamowin pâskiswâ?',
    deleteDescPrefix: 'Ôma kâ-pêcitot',
    deleteDescSuffix: 'kâkikê. Mêkwâc kâ-kipâtêk.',
    deleting: 'Pâskiswâ...',
    resumed: 'Cron kîhtwâm mâcihtâw',
    paused: 'Cron kipâw',
    triggered: 'Cron mâcihtâw',
    deleted: 'Cron pâskiswâw',
    created: 'Cron ositâw',
    updated: 'Cron pimpahcikâtêw',
    failedLoad: 'Cron itôtamowina namôya kâ-kî-akotêk',
    failedUpdate: 'Cron itôtamowin namôya kâ-kî-pimpahcikâtêk',
    failedTrigger: 'Cron itôtamowin namôya kâ-kî-mâcihtâk',
    failedDelete: 'Cron itôtamowin namôya kâ-kî-pâskiswâtêk',
    failedSave: 'cron job namôya kî-masinahikâtêw',
    editTitle: 'cron job kîhtwâm masinahikê',
    createTitle: 'cron job mamâhtâwi',
    editDesc:
      'Kîhtwâm kîkway kâ-itôtamâkêk, itâpahtamâkêwin, ita kâ-pêhtâkwahk. Kâ-nakiskâtêk kâ-itôtamâkêk kâ-isihtâw.',
    createDesc: "Itâpahtamâkêwin kâ-kisêwâtisit kâ-itôtamâkêk. Cron syntax ohci, tâpiskôc 'âhkami 15 minute'.",
    nameLabel: 'Isihcikêwin',
    namePlaceholder: 'Kîkisêp âcimowin',
    promptLabel: 'Itâpahtamâkêwin',
    promptPlaceholder: 'Slack threads namôya kî-ayamihtâw, email 5 kâ-kîhtwâmâkêk.',
    frequencyLabel: 'Tânitahto',
    deliverLabel: 'Ita kâ-pêhtâkwahk',
    deliverNeedsHomeChannel: 'Home channel nîkân isihtâ',
    modelLabel: 'Itôskâtamâkêwin',
    modelDefault: 'Kâ-ohci-isihtâk (global model)',
    customScheduleLabel: 'Kâ-nitawêyihtaman kîkway kâ-itôtamâkêk',
    customPlaceholder: '0 9 * * * kamâc kîkisêp 9:00 kâ-itôtamâkêk',
    customHint: "Cron expression, kamâc kîkway tâpiskôc 'âhkami pêyak kîkisêp' kamâc 'kîkisêp 9:00 kâ-itôtamâkêk'.",
    optional: 'Kâ-nitawêyihtaman',
    promptRequired: 'Itâpahtamâkêwin kâ-pêtâkwan.',
    promptScheduleRequired: 'Itâpahtamâkêwin kamâc kîkway kâ-itôtamâkêk kâ-pêtâkwan.',
    scheduleRequired: 'Kīkisēpāyihtākwan kīhci-āyāw.',
    scriptOnlyEditHint: 'Atōskēwin script ēsa (namōya AI-prompt). Atōskēwin ID:',
    saveChanges: 'Kīpēhtam kā-āyāsihtākwan',
    createAction: 'Cron ocihtā',
    tabs: {
      jobs: 'Atōskēwinisa',
      blueprints: 'Mācihtāwinisa'
    },
    blueprints: {
      tab: 'Mācihtāwinisa',
      startFrom: 'Ohci māci',
      custom: 'Kā-itōtamān',
      subtitle: 'Kā-kī-ocihtāki itōtamākēwinisa',
      dialogDesc: 'Kīkināhamō kā-isīhtākwan, mēkwa kīkisēpāyihtākwan.',
      scheduleIt: 'Kīkisēpāyihtākwan',
      scheduling: 'Ē-kīkisēpāyihtākwan...',
      scheduled: 'Mācihtāwin kīkisēpāyihtākwan',
      loading: 'Ē-pē-isihtākwan mācihtāwinisa...',
      failedLoad: 'Namōya kī-isihtākwan mācihtāwinisa',
      emptyTitle: 'Namōya mācihtāwinisa kā-āyāki',
      emptyDesc: 'Namōya itōtamākēwin-mācihtāwinisa kā-āyāki ōta backend.'
    },
    scheduleLabels: {
      daily: 'Kīkisēp',
      weekdays: 'Kīsikāwa',
      weekly: 'Kīkisēpāyāw',
      monthly: 'Pīsim',
      hourly: 'Ēkāyāw',
      'every-15-minutes': '15 minit kīkisēp',
      custom: 'Nahitaw'
    },
    scheduleHints: {
      daily: 'Kīkisēp 9:00 AM',
      weekdays: 'Pōni-ayamihēwi-kīsikāw nihito-kīsikāw 9:00 AM',
      weekly: 'Pōni-ayamihēwi-kīsikāw 9:00 AM',
      monthly: 'Pēyak kīsikāw pīsim 9:00 AM',
      hourly: 'Kīkisēp ēkāyāw',
      'every-15-minutes': '15 minit kīkisēp',
      custom: 'Cron masinahikēwin āta iyiniwewin'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ᑮᓯᑳᐤ ${value}`,
    everyDayAt: time => `ᑕᐦᑐᑮᓯᑳᐤ ᐁᑯ ${time}`,
    weekdaysAt: time => `ᐋᑑᐢᑫᐏᑮᓯᑳᐘ ᐁᑯ ${time}`,
    everyDayOfWeekAt: (day, time) => `ᑕᐦᑐ ${day} ᐁᑯ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ᑕᐦᑐᐲᓯᒼ ᑮᓯᑳᐤ ${dayOfMonth} ᐁᑯ ${time}`,
    everyHourAt: minute => `ᑕᐦᑐᑎᐸᐦᐃᑲᐣ ᐁᑯ :${minute}`,
    actionsFor: title => `ᐃᑑᑕᒧᐏᓇ ᐅᐦᒋ ${title}`
  },
  artifacts: {
    search: 'Nānātam kā-ocihtāniwahk...',
    refresh: 'Kīpē-isihtā kā-ocihtāniwahk',
    refreshing: 'Mêkwâc ihtâwina kîkihcikâtêwa',
    indexing: 'Mêkwâc ihtâwina kîkihcikâtêwa',
    tabAll: 'Kahkiyaw',
    tabImages: 'Itâskonikêwina',
    tabFiles: 'Masinahikana',
    tabLinks: 'Itâpihcikana',
    noArtifactsTitle: 'Namôya ihtâwina kî-miskîhtâw',
    noArtifactsDesc: 'Kî-osihtâwina itâskonikêwina êkwa masinahikana kî-wâpahki ôta mêkwâc ihtâwina kî-osihtâwina.',
    failedLoad: 'Ihtâwina namôya kî-pîhtokwêwak',
    openFailed: 'Namôya kî-yôhtêyihtam',
    itemsImage: 'itâskonikêwina',
    itemsLink: 'itâpihcikana',
    itemsFile: 'masinahikana',
    itemsGeneric: 'ihtâwina',
    zero: 'ᒧᓂᔮᐤ',
    colTitleLink: 'Itâpihcikan iswêwin',
    colTitleFile: 'Iswêwin',
    colTitleDefault: 'Iswêwin',
    colLocationLink: 'URL',
    colLocationFile: 'Mêskanaw',
    colLocationDefault: 'Ita',
    colSession: 'Māwacihtowin',
    kindImage: 'Māmiskōcikēwin',
    kindFile: 'Masinahikan',
    kindLink: 'Kīkināstēwin',
    chat: 'Kīkīwēwin',
    copyUrl: 'Māmiskōtam URL',
    copyPath: 'Māmiskōtam mēskanaw',
    rangeOf: (start, end, total) => `${start}-${end} ᐑ ${total}`,
    goToPage: (itemLabel, page) => `ᐃᑐᐦᑌ ${itemLabel} ᐸᐦᑭᐢᑕᐦᐃᑲᐣ ${page}`
  },
  sidebar: {
    groupAriaUngrouped: 'Māmawācikē kīkēwina atoskēwaskiy ohci',
    showProjects: 'Wāpahtah atoskēwina',
    showSessions: 'Wāpahtah kīkēwina',
    groupTitleGrouped: 'Kīskinahi kīkēwina',
    groupTitleUngrouped: 'Māmawācikē atoskēwaskiy ohci',
    allPinned: 'Kahkiyaw ōta kīskinētēw. Kīskinēhi kīkēwin ci-wāpahtahk oski-āyācikēwinihk.',
    shiftClickHint: 'Shift-click kīkēwin ci-kīskinēyahk',
    noWorkspace: 'Namōya atoskēwaskiy',
    noProject: 'Namōya atoskēwin',
    projectEmpty: 'Namōya kīkēwina ēkwa',
    noSessions: 'Namōya kīkēwina ēkwa',
    projects: {
      sectionLabel: 'Atoskēwina',
      newButton: 'Oski atoskēwin',
      createTitle: 'Oski atoskēwin',
      createDesc: 'Isināsikē atoskēwaskiy ēkwa atahk pēyak kapē nānitaw masinahikana.',
      renameTitle: 'Mīna isināsikē atoskēwin',
      addFolderTitle: 'Atahk masinahikan',
      namePlaceholder: 'Tāpiskōc Skunkworks',
      foldersLabel: 'Masinahikana',
      ideaLabel: 'Itēyihtamowin',
      ideaPlaceholder: 'Kīkway ōma atoskēwin? (IDEA.md kisinahikātēw)',
      ideaGenerate: 'Pē-osihtā itēyihtamowin',
      ideaGenerating: 'Ē-pē-osihtāk…',
      ideaShuffle: 'Papāmihtā itōtamowinak',
      noFolders: 'Namōya masinahikanisak kī-asotēkwan.',
      addFolder: 'Asotē masinahikanis',
      primaryBadge: 'nīkān',
      removeFolder: 'Kākīsihtā',
      create: 'Osihtā',
      menu: 'Atoskēwin itōtamowina',
      menuRename: 'Itwēwin osihtā',
      menuAppearance: 'Itākonikēwin',
      noColor: 'Namōya itākwan',
      menuAddFolder: 'Asotē masinahikanis',
      menuSetActive: 'Kakēskihkēm osihtā',
      menuDelete: 'Nēhihtā',
      reveal: 'Wāpēhtā masinahikanisihk',
      copyPath: 'Kisinahikātē mēskanaw',
      removeFromSidebar: 'Kākēpē pāsikwēwinihk',
      createFailed: 'Namōya kī-osihtākwan atoskēwin.',
      staleBackend:
        'Kiskihtam OpenAmer ohci-atoskēwin kīkway e-osihtāyahk atoskēwina — kīwatāw ohci-atoskēwin namōya mācīw tāpiskōc ōma atoskēwin (Kiskihtamowina → Kīkiskihtamowina → Ohci-atoskēwin).',
      deleteConfirm:
        'Ōma kī-asihtāskamēw OpenAmer ohci kī-nipāhtawēwin atoskēwin. Masinahikana, git repos, atoskēwin-mistikwa namōya kī-asihtāskamēwak.',
      startWork: 'Mācīw atoskēwin-mistik',
      newWorktreeTitle: 'Mācīw atoskēwin-mistik',
      newWorktreeDesc: 'Ishinikāsohkan nīpīwin ōma atoskēwin-mistik.',
      branchPlaceholder: 'tāpiskōc my-feature',
      baseBranchPlaceholder: 'Nātamākē nīpīwina…',
      baseBranchNone: 'Namōya nīpīwina kī-miskākw',
      startWorkFailed: 'Namōya kī-osihtāw atoskēwin-mistik',
      convertBranch: 'Āyisīhtam nīpīwin…',
      convertBranchTitle: 'Āyisīhtam nīpīwin',
      convertBranchDesc: 'Yōhtēn nīpīwina kā-kī-otāhocik; ōsihtā atoskēwin-mistik nīpīwin e-pēhtik.',
      convertBranchPlaceholder: 'Nātamākē nīpīwina…',
      convertBranchInstead: 'Āyisīhtam nīpīwin kā-āyāk',
      branchOpenExisting: 'yōhtēn',
      branchSwitchHome: 'āskaw kīwēwin',
      branchCreateWorktree: 'mācīw atoskēwin-mistik',
      branchesLoading: 'Ē-pē-āyācik nīpīwina…',
      noBranches: 'Namōya nīpīwina kī-miskākw',
      removeWorktree: 'Asihtāskamēhkan atoskēwin-mistik',
      removeWorktreeFailed: 'Namōya kī-pēhiton worktree (namōya kī-āyēskwēwin?)',
      removeWorktreeConfirm:
        'Pēhon ohci git (nepinam worktree directory; nīpiy kīwēw), ēkamā kākīsi lane ohci sidebar ēkwa nakatē worktree ohci disk.',
      removeWorktreeDirty:
        'Ōma worktree ayāw namōya kī-āyēskwēwin. Kī-pēhon (nepinam aniki āyēskwēwina), ēkamā kākīsi lane ēkwa nakatē ohci disk.',
      forceRemove: 'Kī-pēhon',
      back: 'Kahkiyaw atoskēwina',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `ᔪᐦᑌᓇ ${label}`,
      reorder: label => `ᒦᓇ ᐊᐢᑕ ${label}`,
      toggle: label => `ᐊᔮᔅᑭᓇᒧᐠ ${label} ᐋᐸᒋᐦᒋᑫᐏᓇ`
    },
    nav: {
      'new-session': 'Māci-māwacihtowin',
      skills: 'Kā-kīcihtāyān',
      messaging: 'Kīkīwēwasowin',
      artifacts: 'Kā-osihtācik'
    },
    searchAria: 'Nānātamākē māwacihtowina',
    searchPlaceholder: 'Nānātamākē māwacihtowina…',
    clearSearch: 'Pēhkihtā nānātamākēwin',
    results: 'Kā-pēhtikwēk',
    pinned: 'Kā-kīkināstēk',
    sessions: 'Māwacihtowina',
    cronJobs: 'Cron atoskēwinisa',
    groupAriaGrouped: 'Wāpatah māwacihtowina pēyak masinahikanihk',
    loading: 'Ē-pimiskātēk…',
    loadMore: 'Pimiskāhi mīna',
    row: {
      pin: 'Akotē',
      unpin: 'Pēhon',
      copyId: 'Māmiskōt ID',
      export: 'Itōtam',
      branchFrom: 'Nīpiy',
      rename: 'Mīna itwē',
      archive: 'Māmasinahikan',
      newWindow: 'Oskāyi pāhpahkwēsikan',
      hideTabBar: 'Kākīsi tab bar',
      openInNewTab: 'Pakwāhi oskāyi tab',
      openInSplit: 'Pakwāhi nāspic',
      copyIdFailed: 'Namōya kī-māmiskōt session ID',
      sessionActions: 'Session itōtamihk',
      sessionRunning: 'Pîkiskwêwin mêkwâc',
      needsInput: 'Kakwêcimitin',
      waitingForAnswer: 'Pêyimitin kî-naskomowin',
      finishedUnread: 'Kîsihtâw — nama kî-ayamihcikâtêw',
      backgroundRunning: 'Itôtamowin mêkwâc',
      renamed: 'Kî-mêskisiyihkâtêw',
      renameFailed: 'Nama kî-mêskisiyihkâtêw',
      renameTitle: 'Mêskisiyihkâtê pîkiskwêwin',
      renameDesc: 'Miyo-kiskisitâkwan isiyihkâson ôma pîkiskwêwin. Nama kî-itôtin, kîwêhtah.',
      untitledPlaceholder: 'Nama isiyihkâtêw pîkiskwêwin',
      ageNow: 'mêkwâc',
      ageDay: 'k',
      actionsFor: title => `Akcie pre ${title}`,
      handoffOrigin: platform => `Odovzdané z ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Kā-wīcihītowin ${id}`,
      ageHour: 'ᑎᐸᐦᐃᑲᓐ',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Kîhci anohc',
      yesterday: 'Otâkosîk',
      thisWeek: 'Kîhci ôma kîkisêp',
      lastWeek: 'Kîkisêp',
      thisMonth: 'Kîhci ôma pîsim'
    },
    noMatch: query => `ᓇᒨᔭ ᐊᐱᐏᓇ ᓇᐱᐢᑕᐤ “${query}”.`,
    newSessionIn: label => `Nová relácia v ${label}`,
    showMoreIn: (count, label) => `Zobraziť ${count} ďalších v ${label}`,
    loadCount: step => `Načítať ${step} ďalších`
  },
  composer: {
    placeholderStarting: 'Ê-mâcihtâk OpenAmer...',
    placeholderReconnecting: 'Ê-kîkîcihtâk OpenAmer…',
    placeholderFollowUp: 'Pehotin kîhtwâm',
    startVoice: 'Mâci pîkiskwêwin',
    queueMessage: 'Kîkinah pîkiskwêwin',
    steer: 'Kîskêyihtam mâcihtâwin',
    stop: 'Pôni',
    send: 'Pehotin',
    speaking: 'Ê-pîkiskwêt',
    transcribing: 'Ê-masinahikêt',
    thinking: 'Ê-itêyihtahk',
    muted: 'Kipahikâtew',
    listening: 'Ê-natohtahk',
    muteMic: 'Kipaha maikrophôn',
    unmuteMic: 'Pakitin maikrophôn',
    stopListening: 'Pôni natohtahk, pehotin',
    stopShort: 'Pôni',
    endConversation: 'Kîsi pîkiskwêwin',
    endShort: 'Kîsi',
    stopDictation: 'Pôni masinahikêwin',
    transcribingDictation: 'Kâ-masinahikâtêk itwêwin',
    voiceDictation: 'Itwêwin masinahikêwin',
    speakReplies: 'Pêhtâkwan naskomowina',
    stopSpeakingReplies: 'Nakin pêhtâkwan naskomowina',
    lookupLoading: 'Nânitawâpahkêwin…',
    lookupNoMatches: 'Namôya kîkway kâ-miskahk.',
    lookupTry: 'Kakwêcihkan',
    lookupOr: 'kamâ',
    commonCommands: 'Kîkîkâk itôtamowina',
    hotkeys: 'Kîkinâhkwanak',
    helpFooter: 'Kâ-yohtêki kîhtwâm masinahikêwin · backspace kâ-pakwêcihkêt',
    commandDescs: {
      '/help': 'Kîhtwâm masinahikan itôtamowina + kîkinâhkwanak',
      '/clear': 'Mâcî kâ-oskây mâmawinitôkân',
      '/resume': 'Kîhtwâm mâcî kâ-kî-mâmawinitôkân',
      '/details': 'Nôkôhtamowin masinahikan kâ-itakohk',
      '/copy': 'Mamâhtâw kâ-naskomakêhk kamâ kâ-mahkâhk wîcihikêwin',
      '/quit': 'Pakwâci openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Kîkway kâ-itakohk: masinahikana, mâmawâcihikana, urls, git',
      'composer.slash': 'slash itôtamowin kâ-nânitawâpahkêwin',
      'composer.help': 'Ôma kîkîkâk wîcihikêwin (delete kâ-pakwêcihkêt)',
      'composer.sendNewline': 'pehotē · Shift+Enter ohci oskayi kā-astēk',
      'composer.sendQueued': 'pehotē kīhtwām kā-pēhtākosit pēhotēwin',
      'keybinds.openPanel': 'kakīkī kā-itohtēhk',
      'composer.cancel': 'kipahā popover · kīsihtā pēhotēwin',
      'composer.history': 'mācīhtā popover / kā-kī-itohtēhk'
    },
    attachUrlTitle: 'Apiskah URL',
    attachUrlDesc: 'OpenAmer kā-natotam ōma masinahikan, ēkwa kā-astēk kā-ohci ōma pēhotēwin.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Astē kahkiyaw URL, pēyakwan.',
    attach: 'Apiskah',
    attachmentOnly: 'Apiskanēwin pēhotēwin',
    emptyTurn: 'pēhotēwin kāyāhtwāw',
    editingInComposer: 'kā-masinahikēt composer',
    editingQueuedInComposer: 'kā-masinahikēt kā-pēhtākosit pēhotēwin composer',
    queueEdit: 'Masinahikē',
    queueSendNext: 'Kīhtwām',
    queueSend: 'Pehotē',
    queueDelete: 'Kīsihtā',
    queueResume: 'Mācīhtā',
    queueResumeTip: 'Kīsihtāw kā-kīsihtāk — mācīhtā pehotē kā-pēhtākosit pēhotēwina',
    snippetsTitle: 'Kakwêcihcikêwin cîkwan',
    snippetsDesc: 'Nâtâ kakwêcihcikêwin kâ-mâcihtâk, astâ ôta masinahikêwinik.',
    dropFiles: 'Astâ masinahikana ôta kâ-pêhâtêki.',
    dropSession: 'Astâ ôta kâ-itasinahk ôma kîkêwin.',
    snippets: {
      codeReview: {
        label: 'Nânâhtawâpêwin masinahikan',
        description:
          'Nânâhtawâpâ ôma kâ-âsitâkôsik: kîkway kâ-kî-pôni-isi-pêhtamâkêwin, kâ-wanihikêtêki kîkway, êkwa kâ-ohci-kîkway kâ-kakwêcicikêtêki.',
        text: 'Nânâhtawâpâ ôma: kîkway kâ-mâyâtisit, kâ-kî-pôni-isi-pêhtamâkêwin, êkwa kâ-ohci-kîkway kâ-kakwêcicikêtêki.'
      },
      implementationPlan: {
        label: 'Kâ-isi-atoskêtêki nîkânasinahikêwin',
        description: 'Nîkânasinahikê kâ-isi-atoskêtêki kayâs ôma kâ-isi-masinahikêyan; kîkinâkwan kâ-âsitâkôsik.',
        text: 'Nîkânasinahikê cîkwan kâ-isi-atoskêtêki kayâs ôma kâ-isi-masinahikêyan.'
      },
      explainThis: {
        label: 'Wêtinam ôma',
        description: 'Wêtinam kâ-isi-atoskêtêki ôma kâ-nâtêk masinahikan, êkwa itasinam kâ-kîkway masinahikana.',
        text: 'Wêtinam kâ-isi-atoskêtêki ôma, êkwa itasinam kâ-kîkway masinahikana.'
      }
    },
    message: 'Ayamihcikêwin',
    queueStuckTitle: 'Ka-āyācit masinahikan namōya itohtēw',
    queueStuckBody: 'Ka-āyācit kīkway kī-pōni-itohtēw. Ēkwa kā-āyācit — kīh-itohtēhkan.',
    previewUnavailable: 'Namōya kī-wāpahtamihk',
    dictating: 'Kī-itwēstamākēw',
    preparingAudio: 'Kī-atoskātam sēwēpicikan',
    speakingResponse: 'Kī-itwēw kā-nākatohkēhk',
    readingAloud: 'Kī-ayamihcikēw',
    themeSuggestions: 'Cīmān itāskonikēwina kī-nākatohkēwina',
    noMatchingThemes: 'Namōya kī-nakacihcikēw itāskonikēwina.',
    themeTryPre: 'Kakwē',
    themeTryPost: '.',
    attachLabel: 'Nākatohkē',
    files: 'Masinahikana…',
    folder: 'Masinahikana-kīkway…',
    images: 'Māmaskācikēwina…',
    pasteImage: 'Kī-akwan māmaskācikan',
    promptSnippets: 'Itwēwinācīm…',
    tipPre: 'Nākatohkēwin: masinahikē',
    tipPost: 'kī-āpacihtā masinahikana.',
    url: 'veza…',
    wakingProfile: profile => `Prebúdza sa ${profile}…`,
    newSessionPlaceholders: [
      'Čo budujeme?',
      'Pridajte OpenAmer úlohu',
      'Čo máte na mysli?',
      'Opíšte, čo potrebujete',
      'Čo vyriešime?',
      'Opýtajte sa na čokoľvek',
      'Začnite s cieľom'
    ],
    followUpPlaceholders: [
      'Odošlite doplňujúcu otázku',
      'Pridajte viac kontextu',
      'Upravte požiadavku',
      'Čo ďalej?',
      'Pokračujte',
      'Posuňte to ďalej',
      'Upravte alebo pokračujte'
    ],
    queued: count => `${count} v rade`,
    queuedPaused: count => `${count} v rade — pozastavené`,
    attachments: count => `${count} príloha${count === 1 ? '' : 's'}`,
    previewLabel: label => `Náhľad ${label}`,
    couldNotPreview: label => `Náhľad ${label} sa nepodaril`,
    removeAttachment: label => `Odstrániť ${label}`,
    promptLab: {
      title: 'ᐄᐯᐤᐣ ᒫᐯᐣ',
      description: 'ᐯᐤᐣᐯᐤᐣ, ᒫᐯᐣ ᐄᐯᐤᐣ, ᐄᐯᐤᐣ ᐄᐯᐤᐣ ᐄᐯᐤᐣ.',
      searchPlaceholder: 'ᐯᐤᐣ ᐄᐯᐤᐣ',
      saved: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      savedEmpty: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      topicsTitle: 'ᒫᐯᐣ',
      showLess: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      showMore: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      filterAll: 'ᒫᐯᐣ',
      filterCore: 'OpenAmer',
      filterOwn: 'ᓂᐣ',
      empty: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      emptyHint: 'ᒫᐯᐣ ᒫᐯᐣ ᐄᐯᐤᐣ.',
      newPrompt: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      newPromptTitle: 'ᐄᐯᐤᐣ',
      newPromptBody: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      savePrompt: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      cancelPrompt: 'ᐄᐯᐤᐣ',
      bookmark: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      unsavePrompt: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      removePrompt: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      suggestedByCore: 'OpenAmer ᐄᐯᐤᐣ',
      createdByYou: 'ᓂᐣ ᐄᐯᐤᐣ',
      insertHint: 'ᐄᐯᐤᐣ ᐄᐯᐤᐣ',
      topics: {
        analyze: 'ᐄᐯᐤᐣ',
        ask: 'Ask',
        assist: 'Assist',
        followUp: 'Follow-up',
        code: 'Code',
        create: 'Create',
        edit: 'Edit',
        learn: 'Learn',
        optimize: 'Optimize',
        personalize: 'Personalize',
        prepare: 'Prepare',
        troubleshoot: 'Troubleshoot'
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
          body: 'ᐄᐑᐠ ᒫᐑᐠ ᐋᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ [area]. ᒫᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐋᐑᐠᐠ'
        },
        'whats-missing': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ [goal] ᐄᐑᐠᐠ? ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'decision-record': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ [decision]: ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'second-opinion': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ [plan or code]. ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ, ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ?',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'plan-my-day': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'summarize-thread': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ: ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ. ᐄᐑᐠᐠ 150 ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'draft-reply': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ [message]: ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ. ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        checklist: {
          body: 'ᐄᐑᐠ [goal] ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'meeting-notes': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ, ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'resume-work': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ, ᐄᐑᐠᐠ ᐄᐑᐠᐠ, ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'find-open-todos': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ TODO, FIXME ᐄᐑᐠᐠ, ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'recap-session': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ [topic]: ᐄᐑᐠᐠ, ᐄᐑᐠᐠ, ᐄᐑᐠᐠ.',
          title: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ'
        },
        'catch-up-changes': {
          body: 'ᐄᐑᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ [date or commit] ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ ᐄᐑᐠᐠ.',
          title: 'ᒫᒫᐯ ᒫᒫᐯᐣ'
        },
        'restore-context': {
          body: 'ᐄᐣᐣᐣ ᒫᒫᐯᐣ [task] ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ: ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᒫᒫᐯᐣ'
        },
        'code-review': {
          body: 'ᐄᐣᐣᐣ ᒫᒫᐯᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'implementation-plan': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'explain-this': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'write-tests': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'find-bug': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ [symptom]. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'tighten-diff': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'scaffold-feature': {
          body: 'ᐄᐣᐣᐣ [feature] ᐄᐣᐣᐣ: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'write-readme': {
          body: 'ᐄᐣᐣᐣ README ᐄᐣᐣᐣ: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ README'
        },
        'api-endpoint': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ [resource]: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ. ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'ui-component': {
          body: 'ᐄᐣᐣᐣ [component] ᐄᐣᐣᐣ: ᐄᐣᐣᐣ, ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ, ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'sample-data': {
          body: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ [entity]: ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ.',
          title: 'ᐄᐣᐣᐣ ᐄᐣᐣᐣ ᐄᐣᐣᐣ'
        },
        'rename-across': {
          body: '[old name] ᒫᓂ [new name] ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ'
        },
        'extract-function': {
          body: '[block] ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'migrate-api': {
          body: '[call site] ᐄᐄᐄ [new API]. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ API'
        },
        'update-deps': {
          body: '[dependency] ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'format-pass': {
          body: '[path] ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'tour-codebase': {
          body: 'ᐄᐄᐄ ᐄᐄᐄ: ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'teach-concept': {
          body: '[concept] ᐄᐄᐄ [related thing], ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'trace-dataflow': {
          body: '[value] ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'quiz-me': {
          body: '[topic] ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'reading-list': {
          body: '[topic] ᐄᐄᐄ: ᐄᐄᐄ ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'profile-hotpath': {
          body: '[path or function] ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ᐄᐄᐄ ᐄᐄᐄ. ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'ᐄᐄᐄ ᐄᐄᐄ'
        },
        'cache-plan': {
          body: '[call] ᐄᐄᐄ: ᐄᐄᐄ, ᐄᐄᐄ, ᐄᐄᐄ ᐄᐄᐄ.',
          title: 'Add a cache'
        },
        'query-tuning': {
          body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
          title: 'Tune the query'
        },
        'bundle-size': {
          body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
          title: 'Shrink the bundle'
        },
        'set-tone': {
          body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
          title: 'Set the tone'
        },
        'set-format': {
          body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
          title: 'Set the answer format'
        },
        'define-boundaries': {
          body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
          title: 'Remember this context'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'Read my style'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'ᐋᐱᐣ ᒫᓂᐣ ᐋᐱᐣᐣᐣ ᒫᐣ [bug] ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ. ᐄᐣᐣ ᐄᐣᐣ ᐋᐱᐣ ᒫᓂᐣ ᐋᐱᐣᐣᐣ ᒫᐣ.',
          title: 'ᐋᐱᐣ ᐋᐱᐣᐣᐣ'
        },
        'read-stacktrace': {
          body: 'ᐄᐣᐣ ᐄᐣᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐋᐱᐣᐣᐣ ᒫᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ ᐄᐣᐣ.',
          title: 'ᐄᐣᐣ ᐄᐣᐣ ᐄᐣᐣ'
        },
        'flaky-test': {
          body: 'ᐋᐱᐣ ᒫᓂᐣ [test] ᐄᐣᐣ: ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ? ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ.',
          title: 'ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ'
        },
        'env-diff': {
          body: 'ᐋᐱᐣ ᒫᓂᐣ [thing] ᐄᐣᐣ ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ: ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ.',
          title: 'ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ'
        },
        'recover-state': {
          body: 'ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ: [symptom]. ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ, ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ.',
          title: 'ᐋᐱᐣ ᒫᓂᐣ ᐄᐣᐣ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Atoskêwak',
    running: 'Ê-pimâtisit',
    stop: 'Pôni',
    dismiss: 'Nakasi',
    coding: {
      title: 'Atoskêwin masinahikan',
      noBranch: 'Namôya nîsôhêwin',
      detached: 'Kâ-pôni-kîkinikêtêk',
      clean: 'Kisīcihtā',
      review: 'Nānācihtā',
      close: 'Kipah',
      openChanges: 'Yōhtēn āyimōhtāwina',
      openFile: 'Yōhtēn masinahikan',
      stage: 'Astā',
      unstage: 'Namōya astā',
      stageAll: 'Kahkiyaw astā',
      viewAsTree: 'Wāpahtam mistik',
      viewAsList: 'Wāpahtam masinahikan',
      revert: 'Kītahipitam',
      revertAll: 'Kahkiyaw kītahipitam',
      revertConfirm: 'Pōnihtā āyimōhtāwina ōma masinahikan ēkwa kītahipitam kīkīcihtātēk? Namōya kīkway kī-itōtamihk.',
      revertAllConfirm:
        'Pōnihtā kahkiyaw āyimōhtāwina ēkwa kītahipitam masinahikana kīkīcihtātēk? Namōya kīkway kī-itōtamihk.',
      staged: 'Astāw',
      noChanges: 'Namōya āyimōhtāwina',
      notRepo: 'Namōya git masinahikan',
      noDiff: 'Namōya kīkway wāpahtam',
      scopeUncommitted: 'Namōya kīkīcihtāw',
      scopeBranch: 'Mistik',
      scopeLastTurn: 'Pêtâcikan pêyak',
      commit: 'Kîkîmaso',
      commitAndPush: 'Kîkîmaso & Pêhon',
      generateCommitMessage: 'Kîkîmasowin itâcimowin kâhcitin',
      stopGenerating: 'Pôni-kâhcitin',
      createPr: 'PR kâhcitin',
      openPr: 'PR yâhkihtâ',
      ghMissing: 'GitHub CLI (gh) pîhtokêhtâ, mîna PR yâhkihtâk êkî pîhtokêyan',
      agentShip: 'OpenAmer itâcimô PR yâhkihtâk',
      agentShipPrompt:
        'Mêkwâc kâ-âyihtakwahk nâkatam, kîkîmaso ohci kîkî conventional-commit itâcimowin, pêhon mîskan, mîna PR yâhkihtâ.',
      newBranch: 'Mêkwâc mîskan',
      worktrees: 'Atoskêwin-mîskanak',
      commitPlaceholder: 'Atoskêw (⌘↵ ka-nîcihowit)',
      changed: count => `${count} zmenené`,
      ahead: count => `${count} vpred`,
      behind: count => `${count} vzad`,
      branchOffFrom: base => `Nouă ramură de la ${base}`,
      switchTo: branch => `Comută la ${branch}`,
      switchFailed: branch => `Nu s-a putut comuta la ${branch}`
    },
    background: count => `${count} pozadie`,
    subagents: count => `${count} podagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Úlohy ${done}/${total}`,
    exit: code => `ukončiť ${code}`
  },
  updates: {
    stages: {
      idle: 'Kîkîmasôwin…',
      prepare: 'Kîkîmasôwin…',
      fetch: 'Pêcikâhtêwin…',
      pull: 'Kêkâc êkwa…',
      pydeps: 'Kîsihtâwin…',
      update: 'OpenAmer kîhcihtâwin…',
      rebuild: 'Pêhtâkwan apacihtâwin kîhtwâm kâhcitin…',
      restart: 'Ka-māci-papāmohtākwan OpenAmer…',
      done: 'Kīsi-pēhtākwahk',
      manual: 'Pēhtākwahk ohci kī-ācimowin',
      guiSkew: 'Pēhtākwahk kī-papāmohtākosiwin',
      error: 'Pōni-pēhtākwahk'
    },
    checking: 'Nānātohta pēhtākwanihk…',
    checkFailedTitle: 'Namōya kī-nānātohtaw pēhtākwanihk',
    tryAgain: 'Nānātohta mīna',
    notAvailableTitle: 'Namōya pēhtākwahk',
    unsupportedMessage: 'Ōma itwēwin OpenAmer namōya kīkway ka-pēhtākwahk ohci kī-papāmohtākosiwin.',
    connectionRetry: 'Nānātohta kī-itēyihtākosiwin, mīna nānātohta.',
    latestBody: 'Kī-papāmohtān kī-miskwāc-itwēwin.',
    latestBodyBackend: 'Kī-papāmohtān kī-māmaw-akohkēwin kī-miskwāc-itwēwin.',
    allSetTitle: 'Kī-kīsi-astā',
    availableTitle: 'Miskwāc pēhtākwahk',
    availableBody: 'Miskwāc itwēwin OpenAmer kī-kīsi-astāw.',
    availableTitleBackend: 'Pēhtākwahk kī-māmaw-akohkēwin',
    availableBodyBackend: 'Miskwāc itwēwin kī-māmaw-akohkēwin OpenAmer kī-kīsi-astāw.',
    availableBodyNoChangelog: 'Miskwāc itwēwin kī-kīsi-astāw. Namōya kī-pēhonikēwin kī-astāw ōma astāwin itācimowin.',
    updateNow: 'Pēhtākwahk mēkwāc',
    maybeLater: 'Itākam pahkī',
    manualTitle: 'Kīkēsihtā terminal ohci',
    manualBody:
      'Kī-āpacihē OpenAmer command line ohci, mēkwāc kīkēsihtāwin ē-ohci-pimipayik. Kīkīhcihtā ōma kī-terminal:',
    manualPickedUp: 'OpenAmer ka-miskam kītahipēhikan mēkwāc kī-pēhtākwan.',
    guiSkewTitle: 'Kīkēsihtā desktop app',
    guiSkewBody:
      'Backend kīkēsihtāw, ēkwa ōma desktop app package namōya kī-āyīsihtāw. Kīkēsihtā ikwa kī-āpacihē OpenAmer desktop app (kī-AppImage / .deb / .rpm) ka-kī-nakāstāk.',
    copy: 'Kīkīhcihtā',
    copied: 'Kīkīhcihtāw',
    done: 'Kīsihtāw',
    applyingBody:
      'OpenAmer updater kā-pē-itōtahk kīkī-window ēkwa OpenAmer ka-mācihtāw kīkēhtwāw kā-kīsihtāk. Kāwit kī-mācihtā OpenAmer kīkēhtwāw mēkwāc ē-kīkēsihtāk.',
    applyingBodyBackend: 'Remote backend kīkēsihtāw ēkwa ka-mācihtāw. OpenAmer ka-mācihtāw kīkēhtwāw kā-pēhtākwan.',
    applyingClose: 'Ōma window ka-kīsihtāw mēkwāc update ē-pimipayik, ēkwa OpenAmer ka-mācihtāw kīkēhtwāw.',
    errorTitle: 'Update namōya kī-kīsihtāw',
    errorBody: 'Kāwit māna — namōya kī-wanihkātēw. Kīkīhtwām kī-mēskotātan ēkwa.',
    notNow: 'Namōya ēkwa',
    applyStatus: {
      preparing: 'Kīkēsihtāw backend…',
      pulling: 'Backend kīkēsihtāw…',
      restarting: 'Backend kā-mācihtāw ka-kī-āpacihtāk update…',
      notAvailable: 'Update namōya kī-miskam ōma backend.',
      failed: 'Backend update namōya kī-kīsihtāw.',
      noReturn:
        'Namōya kī-pēhtawākosiw kā-pēhtawākosit. Kī-āyimōstātōwin ēyikō namōya kī-kīsihtākwan — nātawāpahtē kā-pēhtawākosit kiskinohamākēw.'
    },
    appErrors: {
      updateLocked:
        'Kī-pōnihtākwan kī-āyimōstātōwin: pēyak OpenAmer ācimowin ēkwa terminal kā-oyām openamer kī-okīstākēwin. Kipahē ēkwa kīkī-mācihtā.',
      updateFailed:
        'Namōya kī-kīsihtākwan kī-āyimōstātōwin. Kāya pohatē — namōya kīkway kī-wanihitākwan. Kīkī-mācihtān āya.'
    },
    moreChanges: count => `Incluse încă ${count} modificări${count === 1 ? '' : 's'}.`
  },
  install: {
    installLocalDesc: 'Pēcitin OpenAmer, osihtā Python environment, ēkwa pimipayihtā backend ôma computer.',
    localStartUnavailable: 'Namōya kī-mācihtā local installation. Māci-pimipayihtā OpenAmer Desktop ēkwa kocihtā.',
    remoteSetupTitle: 'Sōhkēpitin kayās OpenAmer',
    remoteSetupDesc: 'Ōhcitin kī-gateway URL. OpenAmer Desktop nisitohtam kī-token ēkwa browser sign-in.',
    remoteUrlTitle: 'Kī-gateway URL',
    remoteUrlDesc: 'Āpacihcikē base URL ôma OpenAmer gateway, itahkamikē https:// kī-remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Nisitohtam gateway itāpisowin...',
    probeError: 'Namōya kī-kīhtin ôma OpenAmer gateway.',
    identityProvider: 'kī-itāpisowin provider',
    authTitle: 'Itāpisowin',
    authSignedIn: 'Browser sign-in kī-kīsihtā.',
    connected: 'Kī-sōhkēpitin',
    signIn: 'Itāpiso',
    enterUrlFirst: 'Ōhcitin gateway URL nīkān.',
    signInIncomplete: 'Itāpiso window kī-akwan nīkān; itāpisowin namōya kī-kīsihtā.',
    tokenTitle: 'Kī-session token',
    tokenDesc: 'Pastē session token ôma remote gateway .env file.',
    pasteSessionToken: 'Pastē session token',
    incompleteSignInTest: 'Itāpiso nīkān kocihtā ôma OAuth-gated gateway.',
    stageStates: {
      pending: 'Kā-pēhtākwan',
      running: 'Kā-okīstākēt',
      succeeded: 'Kī-kīsihtāw',
      skipped: 'Kī-nakātēyihtākwan',
      failed: 'Kī-misiwanācihtākwan'
    },
    oneTimeTitle: 'OpenAmer kī-okīstākēwin pēyakwāw',
    installCommand: 'Okīstākēwin kā-itohtākwan',
    copyCommand: 'Kihci-āpacihcikē kā-itohtākwan',
    viewDocs: 'Wāpahtē okīstākēwin masinahikan',
    installTo: 'Ka-okīstākēw ōtē',
    retryAfterRun: 'Kī-itohtāwān -- kīkī-mācihtā',
    setupChoiceTitle: 'Kī-okīstāw OpenAmer Desktop',
    setupChoiceDesc: 'Kī-āpacihcikē ōma kīkway OpenAmer gateway kā-ayāyan, ēkwa okīstā OpenAmer ōtē kīkway.',
    connectExistingTitle: 'Kī-āpacihcikē OpenAmer kā-ayāk',
    connectExistingShort: 'Kī-āpacihcikē kā-ayāk',
    connectExistingDesc:
      'Āpacihē kā-wāh-ayāk backend session token ēkwa browser sign-in. Namōya ōtē okīstākēwin kā-mācihtākwan.',
    installLocalTitle: 'Okīstā OpenAmer ōtē',
    incompleteTokenTest: 'masinahikē session token kōmā kīkīstahaman ōma gateway.',
    testConnection: 'kīkīstaham itōhtēwin',
    applyRemote: 'āpacihtā mīna itōhtē',
    backToSetup: 'kīwē',
    failedTitle: 'namōya kī-ispayin installation',
    settingUpTitle: 'māmawācihtā OpenAmer Agent',
    finishingTitle: 'kīsihtā',
    failedDesc:
      'pēyak install step namōya kī-ispayin. Windows ohci, ōma kīkway ispayin kīspin pēyak OpenAmer CLI ēkwa desktop instance pimācihow. Pōnihtā kahkiyaw OpenAmer instance pimācihot, mīna kīkīstaham. Nātawāpahtam kīkway ēkwa desktop log.',
    activeDesc:
      'ōma pēyakwāw kīhci-ayāwin. OpenAmer installer kī-nātam dependencies ēkwa kī-māmawācihtā kī-machine. Kīhtwām ta-pēhtamōhē ōma step.',
    fetchingManifest: 'kī-nātam installer manifest...',
    error: 'māyinahk',
    hideOutput: 'kākāpēhē installer output',
    showOutput: 'wāpahtahk installer output',
    noOutput: 'namōya output mēkwāc.',
    cancelling: 'pōnihtā...',
    cancelInstall: 'pōnihtā install',
    transcriptSaved: 'full transcript kī-kīpahikātē',
    copiedOutput: 'kī-kīpahikātē!',
    copyOutput: 'kīpahē output',
    reloadRetry: 'kīhtwām pēhtamōhē mīna kīkīstaham',
    unsupportedDesc: platform =>
      `Instalarea automată la prima lansare nu este disponibilă încă pe ${platform}. Deschide Terminalul și rulează comanda de mai jos, apoi relansează aplicația. Lansările ulterioare vor sări acest pas.`,
    authNeedsOauth: provider => `Autentifică-te cu ${provider} înainte de a testa acest gateway.`,
    signInWith: provider => `Autentifică-te cu ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectat la ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} din ${total} pași finalizați`,
    currentStage: stage => ` -- acum: ${stage}`,
    lines: count => `${count} redak${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'kî-isi-masinahikêyahk OpenAmer Agent',
    headerDesc: 'asowahâh pêyak model-provider kâ-mâci-kakêskimoyahk. mistahi kîkway piko pêyak click.',
    preparingInstall: 'OpenAmer âhkami-masinahikêw. kâkîk pêyak minute nîkân kâ-itôtêk.',
    starting: 'mâci-pimipayin OpenAmer…',
    lookingUpProviders: 'kâ-wâpâhtahk kâ-miyikêht...',
    collapse: 'pâhkwatin',
    otherProviders: 'kotak kâ-miyikêht',
    haveApiKey: 'API key nitayân',
    chooseLater: 'mêkwâc kâ-miyikêht niwî-itîn',
    recommended: 'kâ-nîkânîht',
    connected: 'kî-asowahâtê',
    featuredPitch: 'pêyak masinahikêwin, 300+ nîkân model — kâ-nîkânîht kâ-isi-pimipayinahk OpenAmer',
    fireworksPitch: 'tâpwê model API — Fireworks kâ-kîkway-ayât nîkân model',
    openRouterPitch: 'pêyak key, mitâtahtomitanaw model — kâ-kîhci-kîkway kâ-isi-pimipayinahk',
    apiKeyOptions: {
      fireworks: {
        short: 'tâpwê model API',
        description: 'tâpwê kâ-isi-wâpâhtahk model kâ-kîkway-ayât Fireworks AI.'
      },
      openrouter: {
        short: 'pêyak key, mistahi model',
        description:
          'mitâtahtomitanaw model kâ-kîkway-ayât pêyak key ohci. kâ-kîhci-kîkway kâ-isi-pimipayinahk êkwa kâ-mâci-masinahikêwin.'
      },
      openai: {
        short: 'GPT kâ-isi-itêyihtâkosit model',
        description: 'tâpwê kâ-isi-wâpâhtahk OpenAI model.'
      },
      gemini: {
        short: 'Gemini mamihcimowina',
        description: 'Kwayask kaskihtamowin Google Gemini mamihcimowina.'
      },
      xai: {
        short: 'Grok mamihcimowina',
        description: 'Kwayask kaskihtamowin xAI Grok mamihcimowina.'
      },
      local: {
        short: 'kâ-ohpikihcikêyan',
        description:
          'OpenAmer kîspin kîkway kâ-ohpikihcikêyan ohci OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    copyAuthCode: 'Kopē tapasinikewin kōhtāw, ashtā isihk.',
    pasteAuthCode: 'Ashtā tapasinikewin kōhtāw',
    reopenAuthPage: 'Kīhtwām yōhtē tapasinikewin masinahikan',
    reopenSignInPage: 'Kīhtwām yōhtē pīhtokēwin masinahikan',
    waitingAuthorize: 'Pēhō kā-tapasinikēyan...',
    signedIn: 'Nipīhtokēn',
    reopenVerification: 'Kīhtwām yōhtē naskomowin masinahikan',
    copy: 'Kopē',
    defaultModel: 'Kā-ōhpinikātēk itōhtēwin',
    freeTier: 'Tēpeyimowin aspihtēwin',
    pro: 'Kiskēyihtamowin',
    free: 'Tēpeyimowin',
    change: 'Āyintē',
    startChatting: 'Mācihtā',
    backToSignIn: 'Kîhtwâm kâ-akwanâyin',
    getKey: 'Kîkway kâ-mîyin',
    replaceCurrent: 'Kîhtwâm kâ-isi-masinahikâtêk kîkway kâ-ayâk',
    pasteApiKey: 'API key kâ-pastê',
    localApiKeyPlaceholder: 'API key (kîspin kâ-itôtamân — kîspin mâka kâ-nitawâpihk endpoint kîkway)',
    couldNotSave: 'Namôya kaskihtâkwan kâ-isi-masinahikâtêk.',
    connecting: 'Kâ-isi-mâmawinitohk',
    update: 'Kîhtwâm kâ-isi-masinahikâtêk',
    flowSubtitles: {
      pkce: 'Kâ-isi-pêhtamân browser kâ-akwanâyin, mîna ôta kâ-isi-pimâtisin.',
      device_code: 'Kâ-isi-pêhtamân masinahikan kâ-isi-nakîhtâk browser — OpenAmer kâ-isi-mâmawinitohk.',
      external: 'Pêyak kâ-akwanâyin ôta terminal, mîna kîhtwâm ôta chat kâ-isi-pimâtisin.'
    },
    signInFailed: 'Namôya kaskihtâkwan kâ-akwanâyin. Kîhtwâm kâ-isi-itôtamân.',
    pickDifferentProvider: 'Kîhtwâm kâ-isi-pêhtamân kîkway',
    authorizeThere: 'Kâ-isi-nakîhtâk OpenAmer êkota.',
    startingSignIn: provider => `Inițializare autentificare pentru ${provider}...`,
    verifyingCode: provider => `Verificare cod cu ${provider}...`,
    connectedProvider: provider => `${provider} conectat`,
    connectedPicking: provider => `${provider} conectat. Se selectează modelul implicit...`,
    signInWith: provider => `Autentifică-te cu ${provider}`,
    openedBrowser: provider => `Am deschis ${provider} în browserul tău.`,
    autoBrowser: provider =>
      `Am deschis ${provider} în browserul tău. Autorizează OpenAmer acolo și vei fi conectat automat — nu trebuie să copiezi sau să lipiești nimic.`,
    externalPending: provider =>
      `${provider} se autentifică prin propriul CLI. Rulează această comandă într-un terminal, apoi revino și selectează „M-am autentificat”:`,
    deviceCodeOpened: provider => `Am deschis ${provider} în browserul tău. Introdu acest cod acolo:`,
    price: (input, output) => `${input} intrare / ${output} ieșire per Mtok`,
    docs: provider => `documentație ${provider}`
  },
  modelPicker: {
    title: 'Āyintē itōhtēwin',
    current: 'mēkwāc:',
    unknown: '(namō kiskēyihtamāhk)',
    search: 'Pēhkwēstā pēhtākīwinak ōtē itōhtēwinak...',
    noModels: 'Namō itōhtēwin kēskihtākwan.',
    addProvider: 'Ashtā pēhtākīwin',
    loadFailed: 'Namōya kī-pimipayihtāk mōtēla',
    noAuthenticatedProviders: 'Namōya kā-kī-kakwēcihkēcik kā-miyikēcik.',
    pro: 'Kihci',
    proNeedsSubscription: 'Kihci mōtēla wī-āyāwēwak kī-pēyihkāsōwin OpenAmer.',
    free: 'Namōya pēyihkāsōwin',
    freeTier: 'Namōya pēyihkāsōwin apisinīkēwin',
    priceTitle: 'Pēhtākēwin / pēhtākwēwin pēyihkāsōwin mīlyōn token',
    wasPrice: 'kī-'
  },
  modelVisibility: {
    title: 'Mōtēla',
    search: 'Nānātawāpahtam mōtēla',
    noAuthenticatedProviders: 'Namōya kā-kī-kakwēcihkēcik kā-miyikēcik.',
    addProvider: 'Pēhōhtā kā-miyikēt…'
  },
  shell: {
    windowControls: 'Wīntōw kakwēcihkēwin',
    paneControls: 'Pēn kakwēcihkēwin',
    appControls: 'Ap kakwēcihkēwin',
    modelMenu: {
      search: 'Nānātawāpahtam mōtēla',
      noModels: 'Namōya mōtēla kā-miskahk',
      editModels: 'Ātoskē mōtēla…',
      refreshModels: 'Mācihtā mōtēla',
      fast: 'Kīkēk'
    },
    modelOptions: {
      noOptions: 'Namôya kâ-nâtamihk ôma kiskinohamâkosit',
      options: 'Kâ-nâtamihk',
      thinking: 'Mâmitonêyihtam',
      fast: 'Kîhkwêyâci',
      effort: 'Kakwêcihikêwin',
      minimal: 'Namôya mistahi',
      low: 'Nîcîhtê',
      medium: 'Nawac',
      high: 'Ispîhk',
      xhigh: 'Kihci ispîhk',
      max: 'Mâwac',
      ultra: 'Kihci-mâwac',
      updateFailed: 'Namôya ispayiw kâ-âkwanihk kiskinohamâkosit kâ-nâtamihk',
      fastFailed: 'Namôya ispayiw kâ-âkwanihk kîhkwêyâci kâ-itôtamihk'
    },
    gatewayMenu: {
      gateway: 'Kâ-pêhtâkêhk',
      connected: 'Kî-mâmawâcihtâw',
      connecting: 'Kâ-mâmawâcihtâk',
      offline: 'Namôya kâ-mâmawâcihtâk',
      inferenceReady: 'Kî-kisihtâw kâ-mâmitonêyihtamihk',
      inferenceNotReady: 'Namôya kî-kisihtâw kâ-mâmitonêyihtamihk',
      checkingInference: 'Nānācihtāw itōtamowin',
      disconnected: 'Namōya māmawinitowin',
      openSystem: 'Yōhtēhkwātēw sīstam pānēl',
      recentActivity: 'Mēkwāc itōtamowin',
      viewAllLogs: 'Wāpahtam kahkiyaw masinahikan →',
      messagingPlatforms: 'Ācimostawin pānēl',
      connection: label => `Conexiune: ${label}`
    },
    approvalMode: {
      title: 'Itwēstamākēwin isihcikēwin',
      manual: 'Nākatēyihk',
      manualDescription: 'Nātotinān itwēstamākēwin kā-itōtamēk',
      smart: 'Kiskēyihtam',
      smartDescription: 'Kīkisēpā nānācihtāw itōtamowina, nātotinān kā-ākwanēk',
      off: 'Namōya',
      offDescription: 'Pimācihow namōya nātotināniwan',
      ariaLabel: mode => `Mod aprobare: ${mode}`
    },
    statusbar: {
      unknown: 'Namōya kiskēyihtam',
      restart: 'Kīkisēpā mācīhtā',
      update: 'Kīkisēpā itōtamowin',
      updateInProgress: 'Kīkisēpā itōtamowin ē-mēkwāc itōtamēk',
      closeCommandCenter: 'Kipēhi Itōtamowin Nayēhtāw',
      openCommandCenter: 'Yōhtēhkwātēw Itōtamowin Nayēhtāw',
      showTerminal: 'Wāpahtēhkwātēw nīkānīwin',
      openModelPicker: 'Yohcîhik modêl nipêwin',
      modelPinned: 'Kî-pinihkâtêw kîta; osk-kîkîwina ôhi apacitâwak, namôya Settings kâ-kîkî-itôtamihk.',
      hideTerminal: 'Kakēpēsinam mācihtāwin',
      gateway: 'Iskwāhtēwin',
      gatewayReady: 'Kīhcitāw',
      gatewayNeedsSetup: 'Mācihtāwin ayāw',
      gatewayChecking: 'Nātawāpahkēwin',
      gatewayConnecting: 'Māmawinitowin',
      gatewayOffline: 'Namōya pēhtākwan',
      gatewayRestarting: 'Kīhtwām mācihtāw…',
      gatewayTitle: 'OpenAmer itēyihtamowin iskwāhtēwin itāwin',
      agents: 'Nākatēyimowak',
      closeAgents: 'Kipaha nākatēyimowak',
      openAgents: 'Yōhtē nākatēyimowak',
      openCron: 'Yōhtē Cron atoskēwinisa',
      webhooks: 'Ayāskamākēwinisa',
      openWebhooks: 'Yōhtē ayāskamākēwinisa',
      starmap: 'Kiskisiwin masinahikan',
      openStarmap: 'Yōhtē kiskisiwin masinahikan',
      turnRunning: 'Pimipayiw',
      currentTurnElapsed: 'Mēkwāc kīsihtāw',
      contextUsage: 'Kōntekst āpacihtāwin',
      contextUsagePanel: {
        categories: {
          conversation: 'Kīsimowin',
          memory: 'Kiskisiwin',
          rules: 'Tipēyimowina',
          skills: 'Kaskihtāwina',
          subagent_definitions: 'Subagent wīhtamowina',
          system_prompt: 'Sistēm wīhtamākēwin',
          tool_definitions: 'Āpacihtācikana wīhtamowina',
          mcp: 'MCP'
        },
        empty: 'Mōy kōntekst itēmasinahikewin kēyāpic',
        loading: 'Ē-pimohtēk pāsikōwin…',
        title: 'Kōntekst Āpacihtāwin',
        percentFull: percent => `${percent}% ᓵᑲᔅᑭᓀᐤ`,
        tokenSummary: (used, max) => `${used} / ${max} ᐊᑭᐦᒋᑳᓇ`
      },
      openContextUsage: 'Pakwēhtē kōntekst āpacihtāwin pāsikōwin',
      session: 'Sesiōn',
      runtimeSessionElapsed: 'Kā-pimohtēk sesiōn',
      yoloOn:
        'YOLO āstan — kā-kakwē-kīyāmēyitāhk nanātohk itōtamowina. Tapwēhē ē-kī-āstēhēk. Shift+click kīkway kā-āyāwēstāhk kihci-askiy.',
      yoloOff:
        'YOLO namōya āstan — tapwēhē kā-kakwē-kīyāmēyitāhk nanātohk itōtamowina. Shift+click kīkway kā-āyāwēstāhk kihci-askiy.',
      modelNone: 'mōy',
      noModel: 'mōy mōtēl',
      switchModel: 'Āyāwē mōtēl',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} în urma lui ${branch}`,
      desktopVersion: version => `OpenAmer Mīkis iskwahtēm v${version}`,
      backendVersion: version => `Pimohte v${version}`,
      clientLabel: version => `Wīcihīw v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kakwē: ${host}`,
      connectionCloud: host => `Mistahi: ${host}`,
      connectionCloudTooltip: host => `Conectat la OpenAmer Cloud la ${host} · click pentru gestionare`,
      connectionSshTooltip: host => `Conectat prin SSH la ${host} · click pentru gestionare`,
      connectionRemoteTooltip: host => `Conectat la backend remote ${host} · click pentru gestionare`,
      backendLabel: version => `pimohte v${version}`,
      commit: sha => `Kā-kī-ayamihcikē ${sha}`,
      branch: branch => `ramură ${branch}`,
      subagents: count => `${count} podagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} a eșuat`,
      running: count => `${count} ᐱᒥᐸᔨᐤ`,
      cron: 'ᐃᔑᐱᓯᒧᐏᓂᐦᐠ ᐊᑐᔅᑫᐏᓇ',
      modelTitle: (provider, model) => `ᑖᐱᔅᑰᒋᑲᓐ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Kihci-askaw sidebar',
    panelsAria: 'Kihci-askaw sidebar panêlak',
    files: 'Masinahikan sistêm',
    terminal: 'Têrminal',
    noFolderSelected: 'Namôya folder kâ-nipêhkâtêk',
    changeCwdTitle: 'Âyimihk kâ-itôhkêk directory',
    remotePickerTitle: 'Nipêhik wahyaw folder',
    remotePickerDescription: 'Pâsikôtêhk folderak ôta kâ-astêk backend.',
    remotePickerSelect: 'Nipêhik folder',
    openFolder: 'Yohcîhik folder',
    refreshTree: 'Kîkî-osihtâhk mistik',
    collapseAll: 'Kîkî-minihkwâhk kahkiyaw folderak',
    previewUnavailable: 'Namôya kî-kîkî nâyâcîtâwin',
    noProjectTitle: 'Namôya project',
    noProjectBody: 'Yohcîhik project, pâsikôtêhk ôhi masinahikana, mîna nâyâcîtâhk âyimihcikêwin.',
    noProjectOpen: 'Namôya project kâ-yohcîhk',
    noDiffs: 'Namôya diffak',
    unreadableTitle: 'Namôya kî-ayamihcikâtêk',
    emptyTitle: 'Namōya kīkway',
    emptyBody: 'Namōya kīkway ōma masinahikanāhtik.',
    treeErrorTitle: 'Mistik māyitwēwin',
    treeErrorBody: 'Māyitwēw mistik kā-wāpahtahk ōma masinahikanāhtik.',
    tryAgain: 'Kīhtwām kīhcitā',
    loadingTree: 'Ē-ati-masinahikātēk mistik masinahikana',
    loadingFiles: 'Ē-ati-masinahikātēk masinahikana',
    terminalHide: 'Kāsihtā atoskēwin',
    terminalsAria: 'Atoskēwina',
    terminalNew: 'Oski atoskēwin',
    terminalCloseOthers: 'Kipahā kōtaka',
    terminalCloseAll: 'Kipahā kahkiyaw',
    addToChat: 'Akwanahā pīkiskwēwin',
    folderTip: cwd => `${cwd} — ᓇᒪᐢᑕᐦᐊ ᑭᒋ ᒣᐢᑯᒋᑖᔭᐣ ᒪᓯᓇᐦᐃᑲᓂᐹᐢᑯᓯᑲᐣ`,
    couldNotPreview: path => `ᓇᒧᔭ ᑮ ᓃᑳᐣ ᐙᐸᐦᑎᓂᑳᑌᐤ ${path}`,
    unreadableBody: error => `ᓇᒧᔭ ᑮ ᐊᔭᒥᐦᒋᑳᑌᐤ ᐅᒪ ᒪᓯᓇᐦᐃᑲᓂᐹᐢᑯᓯᑲᐣ (${error}).`
  },
  preview: {
    tab: 'Nīkān-wāpahtam',
    closeOthers: 'Kipahā kōtaka',
    closeToRight: 'Kipahā kihci',
    closeAll: 'Kipahā kahkiyaw',
    closePane: 'Kipahā nīkān-wāpahtahkēwin',
    loading: 'Ē-ati-nīkān-wāpahtahkēk',
    unavailable: 'Namōya ayāw nīkān-wāpahtam',
    opening: 'Ē-yihkwahk...',
    hide: 'Kāsihtā',
    openPreview: 'Yihkwah nitāwāpahtam',
    openInBrowser: 'Yihkwah kā-wāpahtamihk',
    sourceLineTitle: 'Pāskīhtā kā-nihtāwēyihtamān · shift-click kā-kīskwēyihtamān · itōtam kā-masinahikēwin',
    source: 'OHCĪ',
    renderedPreview: 'NITĀWĀPAHTAM',
    diff: 'NĀNITAW',
    unknownSize: 'namōya kiskēyihtamihk tāhtwāw',
    binaryTitle: 'ōma nīso-pīsimasinahikan itāpitam',
    largeTitle: 'ōma masinahikan misāw',
    previewAnyway: 'Nitāwāpahtam kēyāpic',
    truncated: 'Wāpahtam nistam 512 KB.',
    noInlineTitle: 'Namōya nitāwāpahtam pēyakohk',
    edit: 'Masinahikē',
    editing: 'Ē-masinahikēt',
    unsavedChanges: 'Namōya kī-kisēpāyihtamihk āyisiyiniw',
    diskChangedTitle: 'Masinahikan āyisiyiniwiw diskihk',
    diskChangedBody:
      'ōma masinahikan āyisiyiniwiw ohci kī-yihkwahk. Kī-masinahikētan kīya ōma, ēkwa kī-wēpinamān kī-masinahikēwin, ēkwa kī-yihkwahk?',
    overwrite: 'Kī-masinahikē',
    discardReload: 'Kī-pēhtam & rīlōd',
    console: {
      deselect: 'Mōya kwēyāhtam masinahikan',
      select: 'Kwēyāhtam masinahikan',
      copyFailed: 'Mōya kī-kīkīcihcikē konsol kā-pēhtahk',
      copyEntry: 'Kīkīcihcikē ōma masinahikan',
      sendEntry: 'Pamihē ōma masinahikan kītohtowinihk',
      resize: 'Kī-papāhtam wāpatahk konsol',
      title: 'Wāpatahk Konsol',
      sendToChat: 'Pamihē kītohtowinihk',
      copySelected: 'Kīkīcihcikē kā-kwēyāhtahk clipboard',
      copyAll: 'Kīkīcihcikē kahkiyaw clipboard',
      copy: 'Kīkīcihcikē',
      clear: 'Kīsi',
      empty: 'Mōya konsol pēhtamowin',
      promptHeader: 'Wāpatahk konsol:',
      sentTitle: 'Kī-pamihē kītohtowinihk',
      messages: count => `${count} ᐊᑐᐢᑫᐏᒪᓯᓇᐦᐃᑲᓂ ᐋᒋᒧᐏᓇ`,
      selected: count => `${count} ᐅᑎᓂᑳᑌᐤ`,
      sentMessage: count => `${count} ᒪᓯᓇᐦᐃᑲᓂ${count === 1 ? 'y' : 'ies'} ᐋᑕ ᐊᐢᑕᐤ ᒪᓯᓇᐦᐃᑫᐏᓂᐦᒃ`
    },
    web: {
      appFailedToBoot: 'Mōya kī-mācihtā wāpatahk app',
      serverNotFound: 'Mōya kī-wāpatahk server',
      failedToLoad: 'Mōya kī-pēhtam wāpatahk',
      tryAgain: 'Kīhtwām koci',
      restarting: 'OpenAmer kīhtwām mācīhtēw...',
      askRestart: 'Nakiskaw OpenAmer kīhtwām mācīhtāt server',
      restartingTitle: 'Kīhtwām mācīhtēw nīkānāpēhtāwin server',
      restartingMessage: 'OpenAmer atoskēw kōhtāwīmāw. Kanawēyihk nīkānāpēhtāwin console kā-isi-pēhtāk.',
      restartFailed: 'Server kīhtwām mācīhtāw, namōya kaskihtāk',
      hideConsole: 'Kākēpah nīkānāpēhtāwin console',
      showConsole: 'Wāpahkē nīkānāpēhtāwin console',
      hideDevTools: 'Kākēpah nīkānāpēhtāwin DevTools',
      openDevTools: 'Yōhtēh nīkānāpēhtāwin DevTools',
      unknownError: 'Namōya kiskēyihtēkwan',
      restartedTitle: 'Nīkānāpēhtāwin server kīhtwām mācīhtēw',
      reloadingNow: 'Mēkwāc kīhtwām yōhtēh nīkānāpēhtāwin.',
      restartFailedTitle: 'Nīkānāpēhtāwin kīhtwām mācīhtāw, namōya kaskihtāk',
      restartFailedMessage: 'OpenAmer namōya kaskihtāw kīhtwām mācīhtāt server.',
      stillWorking:
        'OpenAmer mēkwāc atoskēw, māka namōya kīhtwām mācīhtāwin kā-pēhtāk. Server command kēya mēkwāc nīkānōhkitēw.',
      workspaceReloading: 'Workspace kīhtwām āhkamihtāw, kīhtwām yōhtēh nīkānāpēhtāwin',
      moduleMimeDescription:
        'Module scripts MIME type namōya kwayask kā-pēhtākwan. Kītawēyihtamākēw kēya: static file server kā-pēhtākwan Vite/React app, namōya project dev server.',
      unreachableDescription: 'Nīkānāpēhtāwin page namōya kaskihtāk kā-pēhtāk.',
      fallbackTitle: 'Nīkānāpēhtāwin',
      lookingRestart: taskId => `OpenAmer ᓇᓇᑐᓇᐤ ᓃᑳᐣ ᐙᐸᐦᑎᓂᑫᐏ ᐊᐦᒐᐦᑯᐢ ᑭᒋ ᑮᐦᑆᐢ ᒫᒋᐦᑖᑦ (${taskId})`,
      startRestartFailed: message => `ᓇᒨᔭ ᑮ ᒫᒋᐦᑖᓂᐘᓐ ᒦᓇ ᒫᒋᐦᑖᐎᓐ: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ᑮ ᑮᓯᐦᑕᒻ ᒦᓇ ᒫᒋᐦᑖᐎᓂᔨᐤ ᓃᐢᑕᒻ ᐙᐸᐦᒋᑲᐎᓂ ᐋᐸᒋᐦᒋᑲᓂᔨᐤ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ᓇᒨᔭ ᑮ ᒦᓇ ᒫᒋᐦᑖᓂᐘᓐ: ${message}`,
      fileChanged: url => `ᒪᓯᓇᐦᐃᑲᓐ ᑮ ᒣᐢᑾᐦᑖᓂᐘᓐ, ᒦᓇ ᐙᐸᐦᑎᓂᑳᑌᐤ: ${url}`,
      filesChanged: (count, url) => `${count} ᒪᓯᓇᐦᐃᑲᓂ ᒣᐢᑾᐦᑖᐎᓇ, ᒦᓇ ᐙᐸᐦᑎᓂᑳᑌᐤ: ${url}`,
      watchFailed: message => `ᓇᒨᔭ ᑮ ᑲᓇᐙᐸᐦᑎᑳᑌᐤ ᓃᐢᑕᒻ ᐙᐸᐦᒋᑲᐎᓂ ᒪᓯᓇᐦᐃᑲᓐ: ${message}`,
      loadFailedConsole: (code, message) => `ᓇᒨᔭ ᑮ ᐲᐦᑕᐦᑎᓂᑳᑌᐤ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ᐋᐸᐦᑕ ${url}`
    },
    linkHint: '⌘/Ctrl-click ka-wâpamihitêk',
    closeTab: label => `ᑭᐸᐦᐊ ${label}`,
    binaryBody: label => `ᓃᑳᐣ ᐙᐸᐦᑕᒥᓂ ${label}᙮ ᒫᐢᑯᐨ ᐁᑳ ᑳ ᐅᐦᒋ ᐊᔭᒥᐦᒋᑳᑌᑭ ᒪᓯᓇᐦᐃᑲᓇ ᑭᑳ ᐙᐸᐦᑌᐣ᙮`,
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ᑫᔮᐱᐨ ᑮ ᐊᑯᒋᐦᒋᑳᑌᐤ ᑭᒋ ᐏᒋᐦᐃᐌᒪᑲᐦᒃ᙮`,
    saveFailed: message => `ᓇᒧᔭ ᑮ ᑲᓇᐌᔨᐦᒋᑳᑌᐤ: ${message}`
  },
  zones: {
    showHeader: 'Wāpahtah ispimihk masinahikan',
    hideHeader: 'Kākīsih ispimihk masinahikan',
    minimize: 'Pakwācihah',
    restore: 'Kīwēhtah',
    closeRunningTitle: 'Kipah tāp e-pimipayik?',
    closeRunningBody:
      'Awa kīkēwin ēsa pimipayiw (ēka ē-pēhitot kī-itōtamān). Kipah tāp, kākīsi wāpahtam; pimipayicikēwin kīkī-pimipayiw, ēkwa kīkī-kīwēhtahikāte sītpar ohci.',
    closeRunningConfirm: 'Kipah tāp',
    closeOthers: 'Kipah kotaka',
    closeToRight: 'Kipah kihcī',
    closeAll: 'Kipah kahkiyaw',
    newSessionTab: 'Oskāyi pimipayicikēwin tāp',
    dirUp: 'ispimihk',
    dirDown: 'tahkāyihk',
    dirLeft: 'kakīskī',
    dirRight: 'kihcī',
    pluginDisabledBody: 'Māci-āpacihtā āhkami-pimipayicikēwin → āpacihtāwina, kīkī-kīwēhtahikāte pān.',
    editTitle: 'Lēawta',
    editHint: 'Awāsi lēawt; māskōc pān ita kīkway. Kihcī-nipāhtā ita kā-pāsikōhikē.',
    reset: 'Kīwēhtah',
    templates: 'Māci-masinahikana',
    custom: 'Kā-itōtamān',
    newGridLayout: 'Ōhci māmawācihtāwin',
    saveCurrentAs: 'Kipēhtēn kā-itōnaw kā-itōnamahk',
    nameLayoutPlaceholder: 'Itācimō ōma kā-itōnaw…',
    zoneEditorTitle: 'Kā-masinahikēt pāmwayēs',
    editorHintPre: 'tāpwe kā-pāskisahk ·',
    editorHintPost:
      'kīwēhtaham kā-masinahikātēk · nōhēstamākē pāmwayēsēkē kā-māmawācihtāk · nōhēstamākē kā-āyācik kā-ispīhk',
    templateColumns: 'Kā-papākihtēk',
    templateRows: 'Kā-pimipayik',
    templateGrid: 'Māmawācihtāwin',
    templatePriority: 'Kā-ispīhk',
    saveApply: 'Kipēhi & āpacihtā',
    notExpressible: 'ōma kā-itōnaw kā-māmawācihtāk (kā-kīwēhtahk) — namōya wīhkāc kā-pāskisamihk',
    split: dir => `ᑖᐦᑎᓇ ${dir}`,
    move: dir => `ᐋᓱᐢᑕ ${dir}`,
    pluginDisabled: pluginId => `ᐋᐸᒋᐦᒋᑲᓐ "${pluginId}" ᑮ ᑭᐸᐦᐃᑳᑌᐤ`,
    missingPane: paneId => `ᓇᒨᔭ ᐃᐦᑕᑾᓐ ᐙᓭᓂᑲᓐ: ${paneId}`,
    deletePreset: name => `ᑳᓯᓇᐦᐊ ${name}`,
    zoneTag: index => `ᐊᔅᑭᕀ ${index}`,
    mergeZones: count => `ᒫᒪᐏᓇ ${count} ᐊᔅᑭᔭ`,
    customZoneName: count => `ᑭᔭ ᑳ ᐅᔑᐦᑕᔭᐣ ${count}-ᐊᔅᑭᕀ`,
    layoutNamePlaceholder: fallback => `ᐃᔑ ᐊᔅᑌᑭ ᐃᓯᓂᑳᓱᐏᐣ (${fallback})`,
    zoneCount: count => `${count} ᐊᔅᑭᔭ`
  },
  assistant: {
    thread: {
      loadingSession: 'Kā-pēhtāk kā-āpacihtāk',
      showEarlier: 'Wāpahihtā kā-nōkōmēyāk',
      loadingResponse: 'OpenAmer kā-āpacihtāk kā-kihtwēhtamākē',
      thinking: 'Itēyihtam',
      copy: 'Kakwēcihtā',
      refresh: 'Mēskotō',
      moreActions: 'Nānitaw itōtāwin',
      branchNewChat: 'osk-ayamihtāwinihk nīkānīstam',
      dismissError: 'pōni-misiwanācihtāwin',
      readAloudFailed: 'ayamihāwin misiwanācihtāw',
      preparingAudio: 'kīkī-isihtāw pēhtākwan...',
      stopReading: 'pōni-ayamihā',
      readAloud: 'ayamihā',
      editMessage: 'itwēwin kīkī-masinahikē',
      expandMessage: 'itwēwin kīkī-pēhtākwan',
      scrollToBottom: 'tāpitaw isi',
      stop: 'pōni',
      restorePrevious: 'kīhtwām kīkī-nākatohkēwin',
      restoreCheckpoint: 'kīhtwām nākatohkēwin',
      restoreFromHere: 'kīhtwām nākatohkēwin — kīhtwām māci ōhi itwēwinihk',
      restoreTitle: 'kīhtwām nākatohkēwin ōma?',
      restoreBody: 'kakina kōta itwēwinihk isi kīkī-asihtāw ayamihtāwinihk, ēkwa itwēwin kīhtwām māci ōta.',
      restoreConfirm: 'kīhtwām nākatohkē & kīhtwām māci',
      restoreNext: 'kīhtwām nākatohkēwin nīkān',
      goForward: 'nīkān isi',
      sendEdited: 'itwēwin kīkī-nākatohkē',
      attachingFile: 'kīkī-nākatohkē...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ᐊᓄᐦᐨ, ${time}`,
      yesterday: time => `ᐅᑖᑯᓯᕁ, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer iskwāhtēm namōya kīhci-payiw',
      sendFailed: 'namōya kīhci-pēhtācikē itēyihtamowin',
      run: 'pimipayē',
      command: 'itwēwin',
      moreOptions: 'nahiyāw itēyihtamowin kēkēc',
      allowSession: 'kīhci-itēyihtam ōma pīhcimowin',
      alwaysAllowMenu: 'kākikē itēyihtam…',
      jumpToApproval: 'itēyihtamowin kīhci-pēhtākwan',
      reject: 'kīhci-nakastam',
      alwaysTitle: 'kākikē itēyihtam ōma itwēwin?',
      alwaysAllow: 'kākikē itēyihtam',
      alwaysDescription: pattern =>
        `ᐅᒪ ᐊᒋᔅᑕᐦᑖᐤ “${pattern}” ᐃᓯᓇᑯᓯᐏᐣ ᑭᑳᑭᑫ ᐸᑭᑎᓇᒧᐏᓂ ᒪᓯᓇᐦᐃᑲᓂᕁ (~/.openamer/config.yaml). OpenAmer ᓇᒪᐏᔭ ᒦᓇ ᑭᑲᑲᑵᒋᒥᐠ ᐅᐦᐃ ᐁ ᐃᑕᓯᐣ ᐃᑕᔓᐏᓇ — ᐊᓄᐦᐨ ᐁ ᐋᐸᒋᐦᑖᔭᐣ ᒫᑲ ᑖᓂᔅᐲ ᒦᓇ ᐁ ᐋᐸᒋᐦᑖᔭᐣ.`
    },
    clarify: {
      notReady: 'nōhtē-itwēwin namōya kīhci-kī-isihtāw',
      gatewayDisconnected: 'OpenAmer iskwāhtēm namōya kīhci-payiw',
      sendFailed: 'namōya kīhci-pēhtācikē nōhtē-itwēwin nakiskāwin',
      loadingQuestion: 'kīhci-pēhtākwan kiskēyihtamowin…',
      other: 'kōtik (masinahā kī-nakiskāwin)',
      placeholder: 'masinahā kī-nakiskāwin…',
      skip: 'nakatē',
      skipped: 'kīhci-nakatē',
      continueLabel: 'kīhci-itohtē',
      lateAnswerTip: 'masinaham ôma naskomowin kîhtwâm acimowin',
      lateAnswerHint: 'ôma kakêskihkêmowin nama kîhtwâm pêhon. kîkwây ohci masinaham kîhtwâm acimowin.',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`
    },
    tool: {
      code: 'masinahikan',
      copyCode: 'kîhtwâm masinaham masinahikan',
      renderingImage: 'mâmitonêyihtamâkêwin',
      copyOutput: 'kîhtwâm masinaham ohci kîkway',
      copyCommand: 'kîhtwâm masinaham itôtamowin',
      copyContent: 'kîhtwâm masinaham kîkway',
      copyUrl: 'kîhtwâm masinaham URL',
      copyResults: 'kîhtwâm masinaham kîkway ohci',
      copyQuery: 'kîhtwâm masinaham nâtamowin',
      copyFile: 'kîhtwâm masinaham masinahikan',
      copyPath: 'kîhtwâm masinaham meskanaw',
      outputAlt: 'itôtamowin ohci kîkway',
      rawResponse: 'pâhpi naskomowin',
      copyActivity: 'kîhtwâm masinaham itôtamowin',
      recoveredOne: 'kî-âhkami-isiw pêyak wanitamowin',
      failedOne: 'pêyak itôtamowin wanitam',
      statusRunning: 'itôtam',
      statusError: 'wanitamowin',
      statusRecovered: 'Kī-kīkīsihtā',
      statusDone: 'Kīsihtā',
      actions: {
        read: 'Kī-ayamihtā',
        reading: 'Ayamihtāwin',
        opened: 'Kī-yōhtēh',
        opening: 'Yōhtēwin',
        failedToOpen: 'Namōya kī-yōhtēh',
        searched: 'Kī-nānātam',
        searching: 'Nānātamowin',
        ran: 'Kī-pimipahtā',
        running: 'Pimipahtāwin',
        ranCode: 'Kī-pimipahtā kōt',
        runningCode: 'Masinahikēwin'
      },
      prefixes: {
        browser: 'Wēp-kipahāmakēsikē',
        web: 'Wēp'
      },
      titles: {
        browser_click: {
          done: 'Kī-tahkāpēh masinahikan pīces',
          pending: 'Tahkāpēh masinahikan pīces',
          pendingAction: 'Tahkāpēh'
        },
        browser_fill: {
          done: 'Kī-mōskīhtā masinahikan pīces',
          pending: 'Mōskīhtā masinahikan pīces',
          pendingAction: 'Kīkīwin'
        },
        browser_navigate: {
          done: 'Kī-yōhtēhahk masinahikan',
          pending: 'Yōhtēhahk masinahikan',
          pendingAction: 'Yōhtēwin'
        },
        browser_snapshot: {
          done: 'Kī-masināhtikēhk masinahikan',
          pending: 'Masināhtikēhk masinahikan',
          pendingAction: 'Masināhtikēwin'
        },
        browser_take_screenshot: {
          done: 'Kī-masināhtikēhk',
          pending: 'Masināhtikēhk',
          pendingAction: 'Masināhtikēwin'
        },
        browser_type: {
          done: 'Kī-masinahikēhk masinahikan',
          pending: 'Masinahikēhk masinahikan',
          pendingAction: 'Masinahikēwin'
        },
        clarify: {
          done: 'Kī-kakwēcimikēhk',
          pending: 'Kakwēcimikēhk',
          pendingAction: 'Kakwēcimikēwin'
        },
        cronjob: {
          done: 'Cron atoskēwin',
          pending: 'Cron atoskēwin kīsikāwipayihkēhk',
          pendingAction: 'Kīsikāwipayihkēwin'
        },
        edit_file: {
          done: 'Kī-masinahahk masinahikan',
          pending: 'Ē-masinahikātēk masinahikan',
          pendingAction: 'Ē-masinahikātēk'
        },
        execute_code: {
          done: 'Kī-pimipayin masinahikewin',
          pending: 'Ē-masinahikēhk',
          pendingAction: 'Ē-masinahikēhk'
        },
        image_generate: {
          done: 'Kī-isihtāw māmasinahikan',
          pending: 'Ē-isihtāhk māmasinahikan',
          pendingAction: 'Ē-isihtāhk'
        },
        list_files: {
          done: 'Kī-itasihtāw masinahikana',
          pending: 'Ē-itasihtāhk masinahikana',
          pendingAction: 'Ē-itasihtāhk'
        },
        patch: {
          done: 'Kī-masihtotāw masinahikan',
          pending: 'Ē-masihtotāhk masinahikan',
          pendingAction: 'Ē-masihtotāhk'
        },
        read_file: {
          done: 'Kī-ayamihtāw masinahikan',
          pending: 'Ē-ayamihtāhk masinahikan',
          pendingAction: 'Ē-ayamihtāhk'
        },
        search_files: {
          done: 'Kī-nānatohtāw masinahikana',
          pending: 'Ē-nānatohtāhk masinahikana',
          pendingAction: 'Ē-nānatohtāhk'
        },
        session_search_recall: {
          done: 'Kī-nānātōtam mācihowin kiskēyihtamowin',
          pending: 'Nānātōtam mācihowin kiskēyihtamowin',
          pendingAction: 'Nānātōtam'
        },
        terminal: {
          done: 'Kī-pimōhtahkē itōhtahkēwin',
          pending: 'Pimōhtahkē itōhtahkēwin',
          pendingAction: 'Pimōhtahkē'
        },
        todo: {
          done: 'Kī-ākwanētam atoskēwina',
          pending: 'Ākwanētam atoskēwina',
          pendingAction: 'Ākwanētam'
        },
        vision_analyze: {
          done: 'Kī-nātamōtam mēmēcimowin',
          pending: 'Nātamōtam mēmēcimowin',
          pendingAction: 'Nātamōtam'
        },
        web_extract: {
          done: 'Kī-ayamihtā wēp-masinahikan',
          pending: 'Ayamihtā wēp-masinahikan',
          pendingAction: 'Ayamihtā'
        },
        web_search: {
          done: 'Kī-nānātōtam wēp',
          pending: 'Nānātōtam wēp',
          pendingAction: 'Nānātōtam'
        },
        write_file: {
          done: 'Kī-masinahikē masinahikan',
          pending: 'Masinahikē masinahikan',
          pendingAction: 'Ayamihtāwin'
        }
      },
      recoveredMany: count => `Oporavljeno nakon ${count} neuspješnih koraka`,
      failedMany: count => `${count} koraka neuspješno`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Pokreće se ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Pokreće se ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'Namôya kî-kaskihtâw YOLO kî-âskawê',
    unknownProfile: 'Namôya kiskêyihtahk kiskêyihcikêwin',
    setProfileFailed: 'Namôya kî-kaskihtâw kiskêyihcikêwin kî-astâ',
    sttDisabled: 'Namôya kîkway itwêwin-masinahikêwin kâ-âpacihtâk ôta kâ-nahîhtâkwan.',
    stopFailed: 'Namôya kî-kaskihtâw kî-nakin',
    regenerateFailed: 'Namôya kî-kaskihtâw kî-mîna-masinahikê',
    editFailed: 'Namôya kî-kaskihtâw kî-masinahikê',
    resumeFailed: 'Namôya kî-kaskihtâw kî-kîhtwâm',
    resumeStrandedTitle: 'Namôya kî-kaskihtâw ôma kâ-pimipayik kî-pîhtokwê',
    resumeStrandedBody:
      'Kî-pakastimow kâ-kî-itôtamâkêhk ôma kâ-pimipayik; kâ-kîhtwâm-kaskihtâwin kî-nakasint. Nâkatêyihtâ kâ-pimipayik kâ-pîhtokwêhkamik, mîna kîhtwâm kaskihtâ.',
    resumeRetry: 'Kîhtwâm kaskihtâ',
    nothingToBranch: 'Namôya kîkway kâ-oskaskihkê',
    branchNeedsChat: 'Mamâhtâw êkwa mîna kîhtwâm kâ-itwêhk kî-... ôma oskaskihkêwin.',
    sessionBusy: 'Kâ-pimipayik kâ-âpacihtâk',
    branchStopCurrent: 'Nakin ôma kâ-pimipayik kî-... ôma kâ-itwêhk oskaskihkê.',
    branchNoText: 'Namôya masinahikan ôma itwêwin kâ-oskaskihkê.',
    branchFailed: 'Namôya kî-kaskihtâw oskaskihkêwin',
    deleteFailed: 'Namôya kî-kaskihtâw kî-naskâcikê',
    archived: 'Kî-masinahikâtê',
    archiveFailed: 'Namôya kî-kaskihtâw kî-masinahikê',
    cwdChangeFailed: 'Atoskêwin-masinahikan nâkatohkêwin namôya kaskitêw',
    cwdStagedTitle: 'Atoskêwin-masinahikan kî-astêw',
    cwdStagedMessage: 'Kîhtwâm mâcîhtâ desktop backend, cwd nâkatohkêwin ôma atoskêwinihk âpacihtâ.',
    modelSwitchFailed: 'Namôya kaskitêw model kâ-nâkatohkêhk',
    sessionExported: 'Atoskêwin kî-masinahahk',
    sessionExportFailed: 'Namôya kaskitêw atoskêwin kâ-masinahahk',
    imageSaved: 'Nâkwêwin kî-kisîhtâw',
    downloadStarted: 'Kî-mâcîhtâw otîhtâwin',
    restartToUseSaveImage: 'Kîhtwâm mâcîhtâ OpenAmer Desktop kîkway kâ-âpacihtâyan Kisîhtâ Nâkwêwin.',
    restartToSaveImages: 'Kîhtwâm mâcîhtâ OpenAmer Desktop kîkway kâ-kisîhtâyan nâkwêwina',
    imageDownloadFailed: 'Namôya kaskitêw nâkwêwin otîhtâwin',
    openImage: 'Yôhtê nâkwêwin',
    downloadImage: 'Otîhtâ nâkwêwin',
    savingImage: 'Kisîhtâ nâkwêwin',
    imagePreviewFailed: 'Namôya kaskitêw nâkwêwin nâkacihtâwin',
    imageAttach: 'Asihtâ nâkwêwin',
    imageWriteFailed: 'Namôya kaskitêw nâkwêwin kâ-masinahahk diskihk.',
    imageAttachFailed: 'Namôya kaskitêw nâkwêwin kâ-asihtâhk',
    attachImages: 'Asihtâ nâkwêwina',
    clipboard: 'Masinahikan',
    noClipboardImage: 'Namôya mâmiskôtamowin miskihcikâtêw clipboardihk.',
    clipboardPasteFailed: 'Namôya kî-ispayin clipboard ohci asihkêwin.',
    dropFiles: 'Pônihtâ masinahikanak.',
    handoff: {
      pickPlatform: 'Naskotam ita kâ-itohtêyan.',
      timedOut: 'Kî-kîsitêpayiw kâ-pêhôyan iskoyihkêwin. `openamer gateway` kâ-pimipayik?',
      success: platform => `Predano ${platform}. Nastavite ovdje kada god.`,
      systemNote: platform => `↻ Predano ${platform} — nastavite ovdje kada god.`,
      failed: error => `Predaja neuspješna: ${error}`
    },
    audioReadFailed: 'Namōya kī-tāhtopēhtam kā-masinahikātēk pēhtamowin',
    sessionUnavailable: 'Pīhtokēwin namōya kīhcitāw',
    createSessionFailed: 'Namōya kī-oskinīhtam oskayi pīhtokēwin',
    promptFailed: 'Kakwēcimowin namōya kī-itōtam',
    providerCredentialRequired: 'Asōtē kā-mīyēt kā-kīskēyihtamowin sōhkē ē-nipāhtamāk kī-pēhtamowin.',
    emptySlashCommand: 'Namōya kīkway slash itōtamowin',
    desktopCommands: 'Pīhtokwēwin itōtamowina',
    yoloArmed: 'YOLO kī-āpacihēw ōma kīkēhtowin',
    yoloOff: 'YOLO kīsi',
    yoloTitle: 'Kîkâ pêyakohk kipimâtisin',
    skillCommandsAvailable: count => `Dostupno ${count} naredbi vještine.`,
    warningLine: message => `upozorenje: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} za ovu sesiju`,
    profileStatus: current =>
      `Profil: ${current}. Koristite /profil <naziv> ili odabir "Nova sesija" za početak čavrljanja u drugom profilu.`,
    noProfileNamed: (target, available) => `Nema profila s nazivom "${target}". Dostupni: ${available}`,
    newChatsProfile: name => `Novi ćavrljanja će koristiti profil ${name}.`,
    branchTitle: n => `Nacrt: Grana #${n}`
  },
  errors: {
    genericFailure: 'Kî-mâci-ispayin.',
    boundaryTitle: 'Kî-kwâskwêpayin interfaceihk.',
    boundaryDesc:
      'Kî-mâci-ispayin namôya kâ-kî-itêyihtêk wâpahtamowinihk. Kâ-âcimoyan êkwa kâ-isihtâyan kî-nakatohkâwâw.',
    reloadWindow: 'Mîna-kâhcitin pâhpikwan.',
    openLogs: 'Kîskik masinahikanisak.'
  },
  ui: {
    search: {
      clear: 'Pônihtâ nanâtawihiwêwin.'
    },
    pagination: {
      label: 'Pâsikêwin',
      previous: 'Otâpân',
      previousAria: 'Itohtê kâ-otâpân masinahikanihk.',
      next: 'Nîkân',
      nextAria: 'Itohtê nîkân masinahikanihk.'
    },
    sidebar: {
      title: 'Pâskîhk mitâhtik',
      description: 'Wâpahtam pimipayihk pâskîhk mitâhtik.',
      toggle: 'Kîskik/pônihtâ pâskîhk mitâhtik.'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer iskwēhtēwin namōya kīskwēhtēw',
    sudoSendFailed: 'Namōya kī-nipāhtam sudo kākīsimowin',
    secretSendFailed: 'Namōya kī-nipāhtam kīsimowin',
    sudoTitle: 'Kā-nākatohkēt kākīsimowin',
    sudoDesc:
      'OpenAmer māmitonēyihtam kī-kākīsimowin ē-itōtam kā-kīkwayēyihtahk itōtamowin. Kī-nipāhtam āhkami ōta kā-nākatohkēt.',
    sudoPlaceholder: 'sudo kākīsimowin',
    secretTitle: 'Kīsimowin kīkway',
    secretDesc: 'OpenAmer māmitonēyihtam kā-kīskēyihtamowin ē-isi-pēhtamok.',
    secretPlaceholder: 'kā-kīsimōt kīkway'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko renderiranje aktivno — otkriven je udaljeni prikaz (${reason}). GPU ubrzanje je onemogućeno kako bi se spriječilo treperenje.`
  },
  intro: {
    personas: {
      none: {
        headlines: ['OpenAmer Agent kīcisow.', 'āniy kīcisowin?', 'kīcisow.', 'kīcisowin, kīcisow.', 'kīcisow.'],
        bodies: [
          'kīcisow, kīcisow, nīcis repo. kīcisow, kīcisow, kīcisow.',
          'kīcisow. kīcisow, kīcisow, kīcisow.',
          'kīcisow, kīcisow, kīcisow. kīcisow, kīcisow, kīcisow.',
          'kīcisow, kīcisow, kīcisow. kīcisow kīcisow.',
          'kīcisow, kīcisow, kīcisow. kīcisow, kīcisow, kīcisow.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ āniy kīcisowin?',
          '*stretches* kīcisow, nya',
          'mrrp! kīcisowin',
          'ᐣᐣᐣ ᐣᐣᐣ, ᐣᐣᐣ ᐣᐣᐣ',
          'nyaaa~ OpenAmer kīcisow'
        ],
        bodies: [
          'kīcisow, kīcisow, nīcis repo. kīcisow, kīcisow, nyan~',
          'kīcisow. kīcisow, kīcisow, kīcisow. kīcisow!',
          'kīcisow kīcisow. kīcisow, kīcisow, kīcisow.',
          'kīcisow kīcisow. kīcisow, kīcisow, kīcisow.',
          'kīcisow kīcisow, kīcisow, kīcisow.'
        ]
      },
      concise: {
        headlines: ['kīcisow.', 'kīcisowin', 'kīcisow.', 'kīcisow', 'kīcisow'],
        bodies: [
          'kīcisow. kīcisow.',
          'kīcisow, kīcisow, kīcisow. kīcisow, kīcisow.',
          'kīcisow. kīcisow, kīcisow, kīcisow. kīcisow.',
          'kīcisow. kīcisow.',
          'kīcisow, kīcisow, kīcisow. kīcisow.'
        ]
      },
      creative: {
        headlines: ['āniy repo, kīcisow', 'kīcisow, kīcisow', 'kīcisow', 'kīcisow, kīcisow', 'kīcisow'],
        bodies: [
          'āniy kīcisow? kīcisow, kīcisow, kīcisow. kīcisow.',
          'kīcisow - kīcisow, kīcisow, kīcisow - kīcisow.',
          'kīcisow. kīcisow, kīcisow, kīcisow.',
          'kīcisow, āniy spec. kīcisow, kīcisow, kīcisow.',
          'kīcisow. kīcisow, kīcisow, kīcisow.'
        ]
      },
      helpful: {
        headlines: ['kīcisow', 'ᐄᐄᐄ ᐄᐄᐄ ᐄᐄᐄ?', 'ᒫᑲᐣ ᐣᐣᐣ', 'ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ', 'ᐣᐣᐣ, OpenAmer ᐣᐣᐣ'],
        bodies: ['ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ, ᐣᐣᐣ ᐣᐣᐣ, ᐣᐣᐣ ᐣᐣᐣ, ᐣᐣᐣ ᐣᐣᐣ. ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ ᐣᐣᐣ.', '??', '??', '??', '??']
      },
      hype: {
        headlines: ['??', '??', '??', '??', 'ᒫᓂᐑ. ᒫᓂᐑ ᒫᓂᐑ. ᒫᓂᐑ ᒫᓂᐑ.'],
        bodies: [
          'ᐐᐦᐦᐦ ᒫᓂᐑ ᐦᐦᐦ ᐦᐦᐦ - ᓂᐑᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ. ᒫᓂᐑ.',
          'ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ - ᐦᐦᐦ ᐦᐦᐦ, ᐦᐦᐦ.',
          'ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ. ᒫᓂᐑ.',
          'ᐦᐦᐦ ᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ. ᒫᓂᐑ ᒫᓂᐑ ᒫᓂᐑ.',
          'ᐦᐦᐦ ᐦᐦᐦ - ᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ.'
        ]
      },
      kawaii: {
        headlines: ['ᑕᐑᐑᐑ! ᒫᓂᐑ ᐦᐦᐦ! (^_^)', 'OpenAmer-chan ᒫᓂᐑ! <3', 'ᐦᐦᐦ ᐦᐦᐦ!! :3', 'ᐦᐦᐦ ᐦᐦᐦ~', 'ᒫᓂᐑ ᐦᐦᐦ! (>.<)'],
        bodies: ['ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ. ᐦᐦᐦ ᐦᐦᐦ ᐦᐦᐦ! *sparkle*', '??', '??', '??', '??']
      },
      noir: {
        headlines: [
          'ᐊᐦᑖ ᐱᐦᑕ, ᐊᐦᑖ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'OpenAmer. ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ'
        ],
        bodies: [
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ'
        ]
      },
      philosopher: {
        headlines: [
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ ᐊᐦᑕ',
          'ᐊᑕᒫᐑᐢᑕ ᒫᑲᐑᐢᑕ ᒫᒫᐑᐢᑕ',
          'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ',
          'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ'
        ],
        bodies: ['ᑕᓂᐑᐢᑕ ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ', 'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ', 'ᑕᓂᐑᐢᑕ ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ', 'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ', 'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ']
      },
      pirate: {
        headlines: ['ᐊᐑᐑ! ᐑᐑᐑ ᐑᐑᐑ', 'OpenAmer ᐑᐑᐑ ᐑᐑᐑ', 'ᑕᓂᐑᐢᑕ ᐑᐑᐑ ᐑᐑᐑ', 'ᐑᐑᐑ ᐑᐑᐑ ᐑᐑᐑ', 'ᐊᐧᐊ ᐊᐧᐊ! ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ'],
        bodies: [
          'ᓂᐦᑕ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ'
        ]
      },
      shakespeare: {
        headlines: [
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ'
        ],
        bodies: [
          'ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ ᐊᐧᐊ',
          'Wāpamāw kīkāw kīkāw kīkāw. Niwāpamāw, niwāpamāw, nīcisāw.',
          'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw, nīcisāw.',
          'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw, nīcisāw.',
          'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw, nīcisāw.'
        ]
      },
      surfer: {
        headlines: [
          'ᐠᐄ, ᐄᐣᐄᐣ ᒫᐣᐄᐣᐄᐣ?',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ'
        ],
        bodies: [
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ - ᐄᐣᐄᐣ ᐄᐣᐄᐣ. ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ.',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ. ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ. ᐄᐣᐄᐣ.',
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ: ᐄᐣᐄᐣ, ᐄᐣᐄᐣ, ᐄᐣᐄᐣ. ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ.',
          'ᒫᓂ ᒫᓂ ᐄᐄ? ᒫᓂ ᒫᓂ ᐄᐄ? ᒫᓂ ᒫᓂ ᐄᐄ? ᒫᓂ ᒫᓂ ᐄᐄ. ᓂᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ; ᑭᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.',
          'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ. ᓂᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ, ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.'
        ]
      },
      teacher: {
        headlines: ['ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ', 'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ?', 'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ', 'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ', 'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ'],
        bodies: [
          'ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ, ᐣᐄᐣ. ᓂᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ.',
          'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ. ᓂᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.',
          'ᐣᐄᐣ ᐣᐄᐣ. ᓂᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.',
          'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.',
          'ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ. ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ, ᐣᐄᐣ ᐣᐄᐣ ᐣᐄᐣ.'
        ]
      },
      technical: {
        headlines: [
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ'
        ],
        bodies: [
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ',
          'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ'
        ]
      },
      uwu: {
        headlines: ['ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ', 'ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ ᐊᐧᑕᐦᑕ', '*ᐄᐣᐄᐣ ᐄᐣᐄᐣ*', 'ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ!', 'ᐄᐣᐄᐣ ᐄᐣᐄᐣ!'],
        bodies: [
          'ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ~ ᐄᐣᐄᐣ, ᐄᐣᐄᐣ, ᐄᐣᐄᐣ, ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ ᐄᐣᐄᐣ',
          'wāpamāw kīkāw kīkāw~ niwāpamāw, niwāpamāw, nyuu~',
          'wāpamāw kīkāw kīkāw! niwāpamāw, niwāpamāw, owo',
          'wāpamāw kīkāw kīkāw uwu. niwāpamāw, niwāpamāw~',
          'niwāpamāw, niwāpamāw, niwāpamāw. wāpamāw, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tānē āniwāpamāw?',
        'Tānē āniwāpamāw?',
        'Tānē āniwāpamāw OpenAmer?',
        'Tānē āniwāpamāw?',
        'Tānē āniwāpamāw?'
      ],
      bodies: [
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ᐃᓯᐱᐦᑕᒧᐃᐧᐣ ᐃᐢᑯᐦᑕᐧᐤ᙮ ᑕᐣᑎ ᑭᑭᐢᑭᐦᑕᒧᓇᓂᐠ?',
        'Tānē āniwāpamāw ${label} OpenAmer?',
        '${label} ᐃᓯᐱᐦᑕᒧᐃᐧᐣ ᑭᓯᐦᑕᐧᐤ᙮',
        'Tānē āniwāpamāw ${label} OpenAmer?',
        'Tānē āniwāpamāw?'
      ],
      bodies: [
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw. Niwāpamāw, niwāpamāw.',
        'Wāpamāw kīkāw kīkāw ${label}.'
      ]
    }
  },
  menu: {
    file: 'Masinahikan',
    view: 'Wâpahta',
    agent: 'ᐊᔨᒥᐦᐃᐧᐃᐣ',
    help: 'Wîcihitowin',
    newSession: 'Oski mâmawinitowin',
    settings: 'Kâ-astêki',
    sidebar: 'Pâsikâc',
    fileBrowser: 'Masinahikan nâtamâwasowin',
    layoutEditor: 'Kâ-itâsihk masinahikêw',
    skills: 'ᑭᒋᑭᔭᐸᒋᑲᓂᐃᐧᐣ',
    cron: 'Kâ-astêki atoskêwina',
    profiles: 'ᑭᑭᓄᐦᐃᐧᐣ',
    agents: 'ᐊᓂᔥᓇᐯᔨᐑᐑ',
    artifacts: 'ᐋᐑᑎᐑᐑ',
    keybinds: 'Masinahikan kâ-kinwêsihtahk',
    about: 'Kiskêyihtamowin ôma OpenAmer',
    search: 'ᐑᐑᐑᐑᐑ',
    language: 'Pîkiskwewin',
    theme: 'Itâsihk',
    themeLight: 'Wâpâw',
    themeDark: 'Kaskitêw',
    themeSystem: 'ᐑᐑᐑᐑᐑ'
  }
})
