import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// lo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lo = defineLocale({
  common: {
    apply: 'ນຳໃຊ້',
    back: 'ກັບຄືນ',
    save: 'ບັນທຶກ',
    saving: 'ກຳລັງບັນທຶກ…',
    cancel: 'ຍົກເລີກ',
    change: 'ປ່ຽນ',
    choose: 'ເລືອກ',
    clear: 'ລຶບລ້າງ',
    close: 'ປິດ',
    collapse: 'ຫຍໍ້',
    confirm: 'ຢືນຢັນ',
    connect: 'ເຊື່ອມຕໍ່',
    connecting: 'ກຳລັງເຊື່ອມຕໍ່',
    continue: 'ສືບຕໍ່',
    copied: 'ຄັດລອກແລ້ວ',
    copy: 'ຄັດລອກ',
    copyFailed: 'ຄັດລອກບໍ່ສຳເລັດ',
    delete: 'ລຶບ',
    docs: 'ເອກະສານ',
    done: 'ສຳເລັດ',
    error: 'ຂໍ້ຜິດພາດ',
    expand: 'ຂະຫຍາຍ',
    failed: 'ລົ້ມເຫຼວ',
    formatJson: 'ຈັດຮູບແບບ JSON',
    free: 'ຟຣີ',
    loading: 'ກຳລັງໂຫຼດ…',
    notSet: 'ບໍ່ໄດ້ຕັ້ງ',
    refresh: 'ໂຫຼດໃໝ່',
    remove: 'ລຶບອອກ',
    replace: 'ແທນທີ່',
    retry: 'ລອງໃໝ່',
    run: 'ແລ່ນ',
    send: 'ສົ່ງ',
    set: 'ຕັ້ງ',
    skip: 'ຂ້າມ',
    update: 'ອັບເດດ',
    on: 'ເປີດ',
    off: 'ປິດ',
    tryHint: term => `ລອງ “${term}”`
  },
  fileMenu: {
    revealFinder: 'ສະແດງໃນ Finder',
    revealExplorer: 'ສະແດງໃນ File Explorer',
    revealFileManager: 'ເປີດໂຟນເດີທີ່ບັນຈຸ',
    revealInSidebar: 'ສະແດງໃນຜັງໄຟລ໌',
    copyPath: 'ຄັດລອກເສັ້ນທາງ',
    copyRelativePath: 'ຄັດລອກເສັ້ນທາງສຳພັນ',
    rename: 'ປ່ຽນຊື່…',
    delete: 'ລຶບ',
    renameTitle: 'ປ່ຽນຊື່',
    renameLabel: 'ຊື່ໃໝ່',
    deleteBody: 'ມັນຈະຖືກຍ້າຍໄປທີ່ຖັງຂີ້ເຫຍື້ອ — ທ່ານສາມາດກູ້ຄືນໄດ້ຈາກບ່ອນນັ້ນ.',
    pathCopied: 'ຄັດລອກເສັ້ນທາງແລ້ວ',
    deleteTitle: name => `ລຶບ ${name} ບໍ?`
  },
  boot: {
    ready: 'OpenAmer Desktop ພ້ອມແລ້ວ',
    steps: {
      connectingGateway: 'ກຳລັງເຊື່ອມຕໍ່ປະຕູເດສະທັອບສົດ',
      loadingSettings: 'ກຳລັງໂຫຼດການຕັ້ງຄ່າ OpenAmer',
      loadingSessions: 'ກຳລັງໂຫຼດເຊສຊັນລ່າສຸດ',
      startingDesktopConnection: 'ກຳລັງເລີ່ມການເຊື່ອມຕໍ່ເດສະທັອບ',
      startingOpenAmerDesktop: 'ກຳລັງເລີ່ມ OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'ຂະບວນການພື້ນຫຼັງຂອງ OpenAmer ອອກແລ້ວ.',
      backgroundExitedDuringStartup: 'ຂະບວນການພື້ນຫຼັງຂອງ OpenAmer ອອກລະຫວ່າງການເລີ່ມຕົ້ນ.',
      backendStopped: 'ເບັກເອັນຢຸດແລ້ວ',
      desktopBootFailed: 'ການບູດເດສະທັອບລົ້ມເຫຼວ',
      gatewayConnectionLost: 'ການເຊື່ອມຕໍ່ກັບເກດເວຂາດຫາຍ',
      gatewaySignInRequired: 'ຕ້ອງລົງຊື່ເຂົ້າເກດເວ',
      ipcBridgeUnavailable: 'ສະພານ IPC ຂອງເດັສທັອບບໍ່ພ້ອມໃຊ້.'
    },
    failure: {
      title: 'OpenAmer ບໍ່ສາມາດເລີ່ມຕົ້ນໄດ້',
      description:
        'ເກດເວພື້ນຫຼັງບໍ່ໄດ້ເລີ່ມຂຶ້ນ. ລອງໜຶ່ງໃນຂັ້ນຕອນການກູ້ຄືນລຸ່ມນີ້. ບໍ່ມີຫຍັງນີ້ລຶບການສົນທະນາ ຫຼື ການຕັ້ງຄ່າຂອງທ່ານ.',
      remoteTitle: 'ຕ້ອງລົງຊື່ເຂົ້າເກດເວທາງໄກ',
      remoteDescription:
        'ເຊສຊັນເກດເວທາງໄກຂອງທ່ານໝົດອາຍຸແລ້ວ. ລົງຊື່ເຂົ້າອີກຄັ້ງເພື່ອເຊື່ອມຕໍ່ຄືນ. ບໍ່ມີຫຍັງນີ້ລຶບການສົນທະນາ ຫຼື ການຕັ້ງຄ່າຂອງທ່ານ.',
      retry: 'ລອງໃໝ່',
      repairInstall: 'ສ້ອມແປງການຕິດຕັ້ງ',
      useLocalGateway: 'ໃຊ້ເກດເວທ້ອງຖິ່ນ',
      gatewaySettings: 'ການຕັ້ງຄ່າເກດເວ',
      back: 'ກັບຄືນ',
      openLogs: 'ເປີດລັອກ',
      repairHint: 'ການສ້ອມແປງຈະແລ່ນຕົວຕິດຕັ້ງຄືນ ແລະ ອາດໃຊ້ເວລາສອງສາມນາທີໃນເຄື່ອງໃໝ່.',
      signOutAndSignIn: 'ອອກຈາກລະບົບ & ລົງຊື່ເຂົ້າ',
      remoteFailureHint: 'ກວດເບິ່ງ URL ຂອງເກດເວ ແລະ ການລົງຊື່ເຂົ້າໃນການຕັ້ງຄ່າເກດເວ, ຫຼື ປ່ຽນໄປໃຊ້ເກດເວທ້ອງຖິ່ນ.',
      hideRecentLogs: 'ເຊື່ອງລັອກຫຼ້າສຸດ',
      showRecentLogs: 'ສະແດງລັອກຫຼ້າສຸດ',
      signedInTitle: 'ລົງຊື່ເຂົ້າແລ້ວ',
      signedInMessage: 'ກຳລັງເຊື່ອມຕໍ່ຄືນກັບເກດເວທາງໄກ…',
      signInIncompleteTitle: 'ການເຂົ້າສູ່ລະບົບບໍ່ສົມບູນ',
      signInIncompleteMessage: 'ໜ້າຕ່າງເຂົ້າສູ່ລະບົບຖືກປິດກ່ອນການຢືນຢັນຕົວຕົນຈະສຳເລັດ.',
      signInFailed: 'ການເຂົ້າສູ່ລະບົບລົ້ມເຫຼວ',
      signInToRemoteGateway: 'ເຂົ້າສູ່ລະບົບປະຕູໄລຍະໄກ',
      identityProvider: 'ຜູ້ໃຫ້ບໍລິການຕົວຕົນຂອງທ່ານ',
      remoteSignInHint: signInLabel =>
        `ອອກຈາກລະບົບເຊດຊັນບຣາວເຊີຣີໂມດທີ່ບັນທຶກໄວ້, ຈາກນັ້ນເປີດ ${signInLabel}. ໃຊ້ gateway ທ້ອງຖິ່ນເພື່ອປ່ຽນໄປໃຊ້ backend ທີ່ມາພ້ອມກັນ.`,
      signInWithProvider: provider => `ເຂົ້າສູ່ລະບົບດ້ວຍ ${provider}`
    },
    desktopBootFailedWithMessage: message => `ການບູດ Desktop ຫຼົ້ມເຫຼວ: ${message}`
  },
  notifications: {
    region: 'ການແຈ້ງເຕືອນ',
    hide: 'ເຊື່ອງ',
    show: 'ສະແດງ',
    clearAll: 'ລຶບທັງໝົດ',
    dismiss: 'ປິດການແຈ້ງເຕືອນ',
    details: 'ລາຍລະອຽດ',
    copyDetail: 'ຄັດລອກລາຍລະອຽດ',
    copyDetailFailed: 'ບໍ່ສາມາດຄັດລອກລາຍລະອຽດການແຈ້ງເຕືອນໄດ້',
    backendOutOfDateTitle: 'ລະບົບຫຼັງບ້ານລ້າສະໄໝ',
    backendOutOfDateMessage:
      'ລະບົບຫຼັງບ້ານ OpenAmer ຂອງທ່ານເກົ່າກວ່າໂປຣແກຣມເດສະທັອບນີ້ ແລະ ອາດເຮັດວຽກບໍ່ຖືກຕ້ອງ. ອັບເດດເພື່ອໃຫ້ກົງກັນ.',
    installMethodUnsupportedTitle: 'ວິທີຕິດຕັ້ງທີ່ບໍ່ຮອງຮັບ',
    updateOpenAmer: 'ອັບເດດ OpenAmer',
    updateReadyTitle: 'ພ້ອມອັບເດດ',
    seeWhatsNew: 'ເບິ່ງສິ່ງໃໝ່',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ຕ້ອງການ ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ປະຕິເສດຄີ API (401).',
      gatewayAuthFailed: 'ການຢືນຢັນ Gateway ລົ້ມເຫຼວ — ກວດສອບ API_SERVER_KEY ຂອງທ່ານ.',
      methodNotAllowed:
        'ແບັກເອນ desktop ປະຕິເສດຄຳຮ້ອງຂໍນັ້ນ (405 ວິທີການບໍ່ຖືກອະນຸຍາດ). ລອງເລີ່ມ OpenAmer Desktop ໃໝ່.',
      microphonePermission: 'ການອະນຸຍາດໄມໂຄຣໂຟນຖືກປະຕິເສດ.',
      openaiRejectedApiKey: 'OpenAI ປະຕິເສດຄີ API.',
      openaiTtsNeedsKey: 'OpenAI TTS ຕ້ອງການ VOICE_TOOLS_OPENAI_KEY ຫຼື OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ປະຕິເສດ API key (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'ການຖອດສຽງຍັງບໍ່ມີໃຫ້ໃຊ້ເທື່ອ',
      tryRecordingAgain: 'ລອງບັນທຶກສຽງອີກຄັ້ງ',
      unavailable: 'ສຽງບໍ່ພ້ອມໃຊ້',
      configureSpeechToText: 'ຕັ້ງຄ່າການແປງສຽງເປັນຂໍ້ຄວາມ ໃຫ້ໃຊ້ໂໝດສຽງ.',
      couldNotStartSession: 'ບໍ່ສາມາດເລີ່ມເຊສຊັນສຽງໄດ້',
      microphoneAccessDenied: 'ການເຂົ້າເຖິງໄມໂຄຣໂຟນຖືກປະຕິເສດ.',
      microphoneConstraintsUnsupported: 'ອຸປະກອນນີ້ບໍ່ຮອງຮັບຂໍ້ຈຳກັດຂອງໄມໂຄຣໂຟນ.',
      microphoneFailed: 'ໄມໂຄຣໂຟນລົ້ມເຫຼວ',
      microphoneInUse: 'ໄມໂຄຣໂຟນຖືກໃຊ້ຢູ່ແລ້ວໂດຍແອັບອື່ນ.',
      microphonePermissionDenied: 'ການອະນຸຍາດໄມໂຄຣໂຟນຖືກປະຕິເສດ.',
      microphoneStartFailed: 'ບໍ່ສາມາດເລີ່ມການບັນທຶກດ້ວຍໄມໂຄຣໂຟນໄດ້.',
      microphoneUnsupported: 'ຣັນທາມນີ້ບໍ່ຮອງຮັບການບັນທຶກດ້ວຍໄມໂຄຣໂຟນ.',
      noMicrophone: 'ບໍ່ພົບໄມໂຄຣໂຟນ.',
      noSpeechDetected: 'ບໍ່ກວດພົບສຽງເວົ້າ',
      playbackFailed: 'ການຫຼິ້ນສຽງລົ້ມເຫຼວ',
      recordingFailed: 'ການບັນທຶກສຽງລົ້ມເຫຼວ',
      transcriptionFailed: 'ການຖອດຄວາມສຽງລົ້ມເຫຼວ'
    },
    native: {
      approvalTitle: 'ຕ້ອງການການອະນຸມັດ',
      approveAction: 'ອະນຸມັດ',
      rejectAction: 'ປະຕິເສດ',
      inputTitle: 'ຕ້ອງການຂໍ້ມູນ',
      inputBody: 'OpenAmer ກຳລັງລໍຖ້າຄຳຕອບຂອງທ່ານ.',
      turnDoneTitle: 'OpenAmer ສຳເລັດແລ້ວ',
      turnDoneBody: 'ຄຳຕອບພ້ອມແລ້ວ.',
      turnErrorTitle: 'ຮອບນີ້ລົ້ມເຫຼວ',
      backgroundDoneTitle: 'ວຽກພື້ນຫຼັງສຳເລັດແລ້ວ',
      backgroundFailedTitle: 'ວຽກພື້ນຫຼັງລົ້ມເຫຼວ',
      creditsTitle: 'ເຄຣດິດ'
    },
    more: count => `ອີກ ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `ມີການປ່ຽນແປງໃໝ່ ${count} ${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'ເຄຣດິດ OpenAmer ໝົດແລ້ວ',
    fallbackMessage: 'ບັນຊີຂອງທ່ານໝົດເຄຣດິດແລ້ວ. ເພີ່ມເຄຣດິດເພື່ອສືບຕໍ່.',
    openBilling: 'ເປີດບິນ',
    addCredits: 'ເພີ່ມເຄຣດິດ',
    dismiss: 'ປິດ',
    titleProvider: provider => `ເຄຣດິດໝົດ — ${provider}`
  },
  titlebar: {
    hideSidebar: 'ເຊື່ອງແຖບຂ້າງ',
    showSidebar: 'ສະແດງແຖບຂ້າງ',
    search: 'ຄົ້ນຫາ',
    searchTitle: 'ຄົ້ນຫາເຊສຊັນ, ມຸມມອງ ແລະ ການກະທຳ',
    swapSidebarSides: 'ສະຫຼັບດ້ານແຖບຂ້າງ',
    swapSidebarSidesTitle: 'ສະຫຼັບດ້ານເຊສຊັນ ແລະ ຕົວທ່ອງໄຟລ໌',
    hideRightSidebar: 'ເຊື່ອງແຖບຂ້າງຂວາ',
    showRightSidebar: 'ສະແດງແຖບຂ້າງຂວາ',
    muteHaptics: 'ປິດການສັ່ນສະເທືອນ',
    unmuteHaptics: 'ເປີດການສັ່ນສະເທືອນ',
    openSettings: 'ເປີດການຕັ້ງຄ່າ',
    openStarmap: 'ເປີດກຣາຟຄວາມຈຳ',
    openKeybinds: 'ທາງລັດແປ້ນພິມ',
    layoutEditor: 'ຕົວແກ້ໄຂໂຄງຮ່າງ',
    layoutEditorTitle: 'ຕົວແກ້ໄຂເລົ້າ — ຄລິກ âŒ˜ ເພື່ອຣີເຊັດເລົ້າ',
    minimize: 'ຫຍໍ້ລົງ',
    maximize: 'ຂະຫຍາຍ',
    closeWindow: 'ປິດ'
  },
  keybinds: {
    title: 'ທາງລັດແປ້ນພິມ',
    search: 'ຄົ້ນຫາທາງລັດ…',
    rebind: 'ຜູກໃໝ່',
    reset: 'ຣີເຊັດເປັນຄ່າເລີ່ມຕົ້ນ',
    resetAll: 'ຣີເຊັດທັງໝົດ',
    pressKey: 'ກົດປຸ່ມ…',
    set: 'ຕັ້ງ',
    categories: {
      composer: 'ຄອມໂພເຊີ',
      profiles: 'ໂປຣໄຟລ໌',
      session: 'ເຊສຊັນ',
      navigation: 'ການນຳທາງ',
      view: 'ເບິ່ງ'
    },
    actions: {
      'keybinds.openPanel': 'ເປີດທາງລັດແປ້ນພິມ',
      'nav.commandPalette': 'ເປີດແຜງຄຳສັ່ງ',
      'nav.commandCenter': 'ເປີດສູນຄຳສັ່ງ',
      'nav.settings': 'ເປີດການຕັ້ງຄ່າ',
      'nav.profiles': 'ເປີດໂປຣໄຟລ໌',
      'nav.skills': 'ເປີດທັກສະ',
      'nav.messaging': 'ເປີດການສົ່ງຂໍ້ຄວາມ',
      'nav.artifacts': 'ເປີດອາຕິແຟັກ',
      'nav.cron': 'ເປີດວຽກຕາມກຳນົດເວລາ',
      'nav.agents': 'ເປີດຕົວແທນ',
      'session.new': 'ເຊສຊັນໃໝ່',
      'session.newTab': 'ແທັບເຊສຊັນໃໝ່',
      'session.newWindow': 'ໜ້າຕ່າງໃໝ່',
      'session.next': 'ເຊສຊັນຕໍ່ໄປ',
      'view.showTerminal': 'ສະຫຼັບເທີມິນອນ',
      'view.newTerminal': 'ເທີມິນອນໃໝ່',
      'view.nextTerminal': 'ເທີມິນອນຕໍ່ໄປ',
      'view.prevTerminal': 'ເທີມິນອນກ່ອນໜ້າ',
      'view.closeTerminal': 'ປິດເທີມິນອນ',
      'view.terminalSelection': 'ສົ່ງຂໍ້ຄວາມທີ່ເລືອກໃນເທີມິນອນໄປຄອມໂພເຊີ',
      'view.closeTab': 'ປິດແທັບ',
      'view.reopenTab': 'ເປີດແທັບທີ່ປິດໄປຄືນ',
      'view.flipPanes': 'ສະຫຼັບດ້ານແຖບຂ້າງ',
      'appearance.toggleMode': 'ສະຫຼັບໂໝດແຈ້ງ / ມືດ',
      'profile.default': 'ປ່ຽນໄປໂປຣໄຟລ໌ເລີ່ມຕົ້ນ',
      'profile.switch.1': 'ປ່ຽນໄປໂປຣໄຟລ໌ 1',
      'profile.switch.2': 'ປ່ຽນໄປໂປຣໄຟລ໌ 2',
      'profile.switch.3': 'ປ່ຽນໄປໂປຣໄຟລ໌ 3',
      'profile.switch.4': 'ປ່ຽນໄປໂປຣໄຟລ໌ 4',
      'profile.switch.5': 'ປ່ຽນໄປໂປຣໄຟລ໌ 5',
      'profile.switch.6': 'ປ່ຽນໄປໂປຣໄຟລ໌ 6',
      'profile.switch.7': 'ປ່ຽນໄປໂປຣໄຟລ໌ 7',
      'profile.switch.8': 'ປ່ຽນໄປໂປຣໄຟລ໌ 8',
      'profile.switch.9': 'ປ່ຽນໄປໂປຣໄຟລ໌ 9',
      'session.prev': 'ເຊສຊັນກ່ອນໜ້າ',
      'session.slot.1': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 1',
      'session.slot.2': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 2',
      'session.slot.3': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 3',
      'session.slot.4': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 4',
      'session.slot.5': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 5',
      'session.slot.6': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 6',
      'session.slot.7': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 7',
      'session.slot.8': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 8',
      'session.slot.9': 'ສະຫຼັບໄປເຊສຊັນຫຼ້າສຸດ 9',
      'session.focusSearch': 'ຄົ້ນຫາເຊສຊັນ',
      'session.togglePin': 'ປັກໝຸດ / ຖອນປັກໝຸດເຊສຊັນປັດຈຸບັນ',
      'workspace.newWorktree': 'ເວີກທຣີໃໝ່',
      'composer.focus': 'ໂຟກັສຊ່ອງຂຽນ',
      'composer.modelPicker': 'ເປີດຕົວເລືອກໂມເດວ',
      'composer.voice': 'ເລີ່ມ / ຢຸດການສົນທະນາດ້ວຍສຽງ',
      'view.toggleSidebar': 'ສະຫຼັບແຖບຂ້າງເຊສຊັນ',
      'view.toggleRightSidebar': 'ສະຫຼັບຕົວທ່ອງໄຟລ໌',
      'view.toggleReview': 'ສະຫຼັບແຜງກວດສອບ',
      'view.showFiles': 'ສະແດງຕົວທ່ອງໄຟລ໌',
      'profile.switch.10': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 10',
      'profile.switch.11': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 11',
      'profile.switch.12': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 12',
      'profile.switch.13': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 13',
      'profile.switch.14': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 14',
      'profile.switch.15': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 15',
      'profile.switch.16': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 16',
      'profile.switch.17': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 17',
      'profile.switch.18': 'ສະຫຼັບໄປຫາໂປຣໄຟລ໌ 18',
      'profile.next': 'ໂປຣໄຟລ໌ຕໍ່ໄປ',
      'profile.prev': 'ໂປຣໄຟລ໌ກ່ອນໜ້າ',
      'profile.toggleAll': 'ສະຫຼັບມຸມມອງທຸກໂປຣໄຟລ໌',
      'profile.create': 'ສ້າງໂປຣໄຟລ໌',
      'composer.send': 'ສົ່ງຂໍ້ຄວາມ',
      'composer.newline': 'ແຊກແຖວໃໝ່',
      'composer.steer': 'ຊີ້ນຳຮອບທີ່ກຳລັງແລ່ນ',
      'composer.queue': 'ເຂົ້າຄິວຂໍ້ຄວາມ',
      'composer.sendQueued': 'ສົ່ງຮອບຄິວຕໍ່ໄປ',
      'composer.mention': 'ອ້າງອີງໄຟລ໌, ໂຟນເດີ, URL',
      'composer.slash': 'ພາເລດຄຳສັ່ງສະແລັດ',
      'composer.help': 'ຊ່ວຍເຫຼືອດ່ວນ',
      'composer.history': 'ສະຫຼັບປ໊ອບໂອເວີ / ປະຫວັດ',
      'composer.cancel': 'ປິດປ໊ອບໂອເວີ · ຍົກເລີກການຣັນ'
    },
    subtitle: open => `ຄລິກທີ່ທາງລັດເພື່ອຕັ້ງຄ່າໃໝ່ · ${open} ຈະເປີດແຜງນີ້ຄືນໃໝ່.`,
    conflictWith: label => `ຕັ້ງຄ່າໄວ້ກັບ “${label}” ເຊັ່ນກັນ`
  },
  language: {
    label: 'ພາສາ',
    description: 'ເລືອກພາສາສຳລັບອິນເຕີເຟດເດັສທັອບ.',
    saving: 'ກຳລັງບັນທຶກພາສາ…',
    saveError: 'ອັບເດດພາສາລົ້ມເຫຼວ',
    switchTo: 'ປ່ຽນພາສາ',
    searchPlaceholder: 'ຄົ້ນຫາພາສາ…',
    noResults: 'ບໍ່ພົບພາສາ'
  },
  settings: {
    closeSettings: 'ປິດການຕັ້ງຄ່າ',
    exportConfig: 'ສົ່ງອອກການຕັ້ງຄ່າ',
    importConfig: 'ນຳເຂົ້າການຕັ້ງຄ່າ',
    resetToDefaults: 'ຣີເຊັດເປັນຄ່າເລີ່ມຕົ້ນ',
    resetConfirm: 'ຣີເຊັດການຕັ້ງຄ່າທັງໝົດເປັນຄ່າເລີ່ມຕົ້ນຂອງ OpenAmer ບໍ?',
    exportFailed: 'ສົ່ງອອກລົ້ມເຫຼວ',
    resetFailed: 'ຣີເຊັດລົ້ມເຫຼວ',
    nav: {
      providers: 'ຜູ້ໃຫ້ບໍລິການ',
      providerAccounts: 'ບັນຊີ',
      providerApiKeys: 'ກະແຈ API',
      providerCustomEndpoints: 'ປາຍທາງກຳນົດເອງ',
      gateway: 'ປະຕູເຊື່ອມຕໍ່',
      apiKeys: 'ເຄື່ອງມື & ກະແຈ',
      keybinds: 'ທາງລັດແປ້ນພິມ',
      keysTools: 'ເຄື່ອງມື',
      keysSettings: 'ການຕັ້ງຄ່າ',
      archivedChats: 'ການສົນທະນາທີ່ເກັບໄວ້',
      about: 'ກ່ຽວກັບ',
      billing: 'ການຮຽກເກັບເງິນ',
      notifications: 'ການແຈ້ງເຕືອນ',
      plugins: 'ປລັກອິນ',
      mcp: 'ເອັມຊີພີ',
      groups: {
        chat: 'ການສົນທະນາ & ຄຳຕອບ',
        connect: 'ການເຂົ້າໃຊ້ & ການໃຫ້ສິດ',
        behavior: 'ພຶດຕິດ',
        surface: 'ສິນຕິຕໍ່',
        system: 'ລະບົບ'
      },
      appearanceViews: {
        display: 'ການສະແດງ',
        language: 'ພາສາ',
        pet: 'ຜູ້ຄູ່ຄົນຂຽງ',
        theme: 'ຊຸດສີ'
      },
      modelViews: {
        main: 'ໂມເດລຫຼັກ',
        fallback: 'ໂມເດລສຳຮັງ',
        auxiliary: 'ໂມເດລຊ່ວຍ',
        subagents: 'ຕົວຊ່ວຍງານ',
        moa: 'ການປະສມະສາຂອງຕົວຊ່ວຍ'
      }
    },
    plugins: {
      empty: 'ຍັງບໍ່ມີປລັກອິນເດສະທັອບທີ່ຕິດຕັ້ງເທື່ອ.',
      kinds: {
        bundled: 'ມາພ້ອມ',
        disk: 'ໃນດິສ',
        runtime: 'ຂະນະລັນ'
      },
      title: 'ປລັກອິນເດສະທັອບ',
      blurb:
        'ສ່ວນຂະຫຍາຍ UI ທີ່ໂຫລດເຂົ້າແອັບນີ້ — ມາພ້ອມກັບບິລດ໌ ຫຼື ຖືກວາງໃສ່ໂຟນເດີ desktop-plugins (ລວມທັງອັນທີ່ OpenAmer ຂຽນ). ການປິດໃຊ້ຈະຖອນປລັກອິນທັນທີ ແລະ ຄົງຢູ່ຫຼັງການຣີສະຕາດ.',
      openFolder: 'ເປີດໂຟນເດີປລັກອິນ',
      rescan: 'ສະແກນຄືນໃໝ່',
      reveal: 'ສະແດງໃນຕົວຈັດການໄຟລ໌',
      enable: 'ເປີດໃຊ້',
      disable: 'ປິດໃຊ້',
      failed: 'ລົ້ມເຫຼວ',
      count: n => `ຕິດຕັ້ງແລ້ວ ${n}`,
      manage: 'ຈັດການປລັກອິນຂອງ agent'
    },
    notifications: {
      title: 'ການແຈ້ງເຕືອນ',
      intro:
        'ການແຈ້ງເຕືອນເດສະທັອບແບບພື້ນເມືອງ, ແຍກຈາກການແຈ້ງເຕືອນສັ້ນໃນແອັບ. ສິ່ງເຫຼົ່ານີ້ເປັນຂອງອຸປະກອນເອງ — ແຕ່ລະຄອມພິວເຕີຮັກສາການຕັ້ງຄ່າຂອງຕົນເອງ.',
      enableAll: 'ເປີດການແຈ້ງເຕືອນ',
      enableAllDesc: 'ສະວິດຫຼັກ. ປິດອັນນີ້ເພື່ອປິດສຽງການແຈ້ງເຕືອນທັງໝົດຂ້າງລຸ່ມ.',
      focusedHint: 'ການແຈ້ງເຕືອນເມື່ອສຳເລັດຈະເກີດຂຶ້ນພຽງເມື່ອ OpenAmer ຢູ່ໃນພື້ນຫຼັງເທົ່ານັ້ນ.',
      kinds: {
        approval: {
          label: 'ຕ້ອງການການອະນຸມັດ',
          description: 'ຄຳສັ່ງໜຶ່ງກຳລັງລໍຖ້າໃຫ້ທ່ານອະນຸມັດ ຫຼື ປະຕິເສດ.'
        },
        input: {
          label: 'ຕ້ອງການການປ້ອນຂໍ້ມູນ',
          description: 'OpenAmer ຖາມຄຳຖາມ ຫຼື ຕ້ອງການລະຫັດຜ່ານ ຫຼື ຄວາມລັບ.'
        },
        turnDone: {
          label: 'ຄຳຕອບພ້ອມແລ້ວ',
          description: 'ຮອບໜຶ່ງຈົບລົງໃນຂະນະທີ່ OpenAmer ຢູ່ໃນພື້ນຫຼັງ.'
        },
        turnError: {
          label: 'ຮອບຜິດພາດ',
          description: 'ຮອບໜຶ່ງສິ້ນສຸດດ້ວຍຂໍ້ຜິດພາດ.'
        },
        backgroundDone: {
          label: 'ວຽກພື້ນຫຼັງສຳເລັດແລ້ວ',
          description: 'ຄຳສັ່ງ terminal ທີ່ເຮັດວຽກຢູ່ພື້ນຫຼັງສຳເລັດແລ້ວ.'
        },
        credits: {
          label: 'ການແຈ້ງເຕືອນເຄຣດິດ',
          description: 'ການເຂົ້າເຖິງເຄຣດິດຖືກຢຸດ ຫຼື ຖືກຟື້ນຟູແລ້ວ.'
        }
      },
      test: 'ສົ່ງການແຈ້ງເຕືອນທົດສອບ',
      testTitle: 'OpenAmer',
      testBody: 'ການແຈ້ງເຕືອນເຮັດວຽກຢູ່.',
      testSent: 'ສົ່ງທົດສອບແລ້ວ. ຖ້າບໍ່ມີຫຍັງປາກົດ, ກວດເບິ່ງສິດການແຈ້ງເຕືອນຂອງ OS ແລະ ໂໝດສຸມ/ຫ້າມລົບກວນ.',
      testUnsupported: 'ລະບົບນີ້ບໍ່ຮອງຮັບການແຈ້ງເຕືອນແບບພື້ນເມືອງ.',
      completionSoundTitle: 'ສຽງສຳເລັດ',
      completionSoundDesc: 'ຫຼິ້ນເມື່ອຮອບຂອງເອເຈນຈົບ. ເລືອກຄ່າຕັ້ງສຳເລັດຮູບ ແລະ ຟັງຕົວຢ່າງຢູ່ນີ້.',
      completionSoundPreview: 'ຟັງຕົວຢ່າງ'
    },
    sections: {
      model: 'ໂມເດລ',
      chat: 'ແຊັດ',
      appearance: 'ຮູບລັກສະນະ',
      workspace: 'ພື້ນທີ່ເຮັດວຽກ',
      safety: 'ຄວາມປອດໄພ',
      memory: 'ຄວາມຈຳ ແລະ ບໍລິບົດ',
      voice: 'ສຽງ',
      advanced: 'ຂັ້ນສູງ'
    },
    searchPlaceholder: {
      about: 'ກ່ຽວກັບ OpenAmer Desktop',
      config: 'ຄົ້ນຫາການຕັ້ງຄ່າ...',
      gateway: 'ການເຊື່ອມຕໍ່ Gateway...',
      keys: 'ຄົ້ນຫາລະຫັດ API...',
      mcp: 'ຄົ້ນຫາເຊີບເວີ MCP...',
      sessions: 'ຄົ້ນຫາເຊສຊັນທີ່ເກັບໄວ້...'
    },
    modeOptions: {
      light: {
        label: 'ແຈ້ງ',
        description: 'ພື້ນຜິວເດັສທັອບສະຫວ່າງ'
      },
      dark: {
        label: 'ມືດ',
        description: 'ພື້ນທີ່ເຮັດວຽກທີ່ຫຼຸດແສງຈ້າ'
      },
      system: {
        label: 'ລະບົບ',
        description: 'ຕາມຮູບແຕ່ງຂອງ OS'
      }
    },
    appearance: {
      title: 'ຮູບແຕ່ງ',
      intro:
        'ນີ້ແມ່ນການຕັ້ງຄ່າການສະແດງຜົນສະເພາະເດັສທັອບ. ໂໝດຄວບຄຸມຄວາມສະຫວ່າງ; ທີມຄວບຄຸມຈານສີເນັ້ນ ແລະ ຮູບແບບພື້ນຜິວແຊັດ.',
      colorMode: 'ໂໝດສີ',
      colorModeDesc: 'ເລືອກໂໝດຄົງທີ່ ຫຼື ໃຫ້ OpenAmer ປະຕິບັດຕາມການຕັ້ງຄ່າລະບົບຂອງທ່ານ.',
      toolViewTitle: 'ການສະແດງການເອີ້ນເຄື່ອງມື',
      toolViewDesc: 'ໂໝດ Product ຊ່ອນເພລລອດດິບຂອງເຄື່ອງມື; ໂໝດ Technical ສະແດງຂໍ້ມູນເຂົ້າ/ອອກທັງໝົດ.',
      uiScaleTitle: 'ຂະໜາດ UI',
      translucencyTitle: 'ຄວາມໂປ່ງໃສຂອງໜ້າຕ່າງ',
      translucencyDesc: 'ເບິ່ງເດັສທັອບຜ່ານໜ້າຕ່າງທັງໝົດ. ສະເພາະ macOS ແລະ Windows.',
      backdropTitle: 'ພື້ນຫຼັງແຊັດ',
      backdropDesc: 'ຮູບປະຕິມາກຳລັງຈາງຢູ່ຫຼັງການສົນທະນາ.',
      pet: {
        intro:
          'ຮັບມາສຄອດ petdex ແບບເຄື່ອນໄຫວທີ່ລອຍຢູ່ເໜືອແອັບ ແລະ ຕອບສະໜອງຕໍ່ສິ່ງທີ່ OpenAmer ກຳລັງເຮັດ — ແລ່ນຂະນະທີ່ເຄື່ອງມືດຳເນີນການ, ສະເຫຼີມສະຫຼອງເມື່ອສຳເລັດ, ໜ້າບຶ້ງເມື່ອເກີດຂໍ້ຜິດພາດ.',
        restartHint:
          'ສັດລ້ຽງຕ້ອງການຣີສະຕາດໄວໆ — ແອັບທີ່ກຳລັງແລ່ນໄດ້ເລີ່ມກ່ອນເພີ່ມຟີເຈີນີ້. ອອກ ແລະ ເປີດ OpenAmer ຄືນໃໝ່, ແລ້ວກັບມາທີ່ນີ້.',
        on: 'ເປີດ',
        off: 'ປິດ',
        scaleTitle: 'ຂະໜາດ',
        scaleDesc: 'ປັບຂະໜາດມາສຄອດທີ່ລອຍ. ມີຜົນທົ່ວທຸກບ່ອນທັນທີ.',
        roamTitle: 'ທ່ອງໄປມາ',
        roamDesc: 'ໃຫ້ສັດລ້ຽງທ່ອງໄປມາໃນໜ້າຕ່າງດ້ວຍຕົນເອງເມື່ອວ່າງ.',
        chooseTitle: 'ເລືອກສັດລ້ຽງ',
        chooseDesc: 'ການເລືອກຈະຕິດຕັ້ງມັນ (ຖ້າຈຳເປັນ) ແລະ ເຮັດໃຫ້ມັນເປັນຕົວທີ່ໃຊ້ງານ.',
        searchPlaceholder: 'ຄົ້ນຫາສັດລ້ຽງ…',
        unreachable: 'ບໍ່ສາມາດເຂົ້າເຖິງຄັງ petdex ໄດ້. ກວດສອບການເຊື່ອມຕໍ່ ແລະ ເປີດໜ້ານີ້ຄືນໃໝ່.',
        installedTag: 'ຕິດຕັ້ງແລ້ວ',
        generatedTag: 'ສ້າງແລ້ວ',
        deleteBody: 'ການນີ້ຈະລຶບສັດລ້ຽງຖາວອນ — ບໍ່ສາມາດຕິດຕັ້ງຄືນໄດ້.',
        deleteConfirm: 'ລຶບ',
        renameTitle: 'ປ່ຽນຊື່ສັດລ້ຽງ',
        renamePlaceholder: 'ຕັ້ງຊື່ສັດລ້ຽງຂອງທ່ານ',
        renameSave: 'ບັນທຶກ',
        noneAvailable: 'ບໍ່ມີສັດລ້ຽງທີ່ສາມາດເປີດໄດ້ຕອນນີ້.',
        turnOnFailed: 'ບໍ່ສາມາດເປີດສັດລ້ຽງໄດ້.',
        turnOffFailed: 'ບໍ່ສາມາດປິດສັດລ້ຽງໄດ້.',
        title: 'ສັດລ້ຽງ',
        noMatch: query => `ບໍ່ມີສັດລ້ຽງທີ່ກົງກັບ "${query}".`,
        countCapped: (cap, total) => `ສະແດງ ${cap} ຈາກ ${total} — ພິມເພື່ອຄົ້ນຫາໃຫ້ແຄບລົງ.`,
        count: n => `ສັດລ້ຽງ ${n} ${n === 1 ? '' : 's'}.`,
        uninstall: name => `ຖອນການຕິດຕັ້ງ ${name}`,
        delete: name => `ລຶບ ${name}`,
        deleteTitle: name => `ລຶບ ${name} ບໍ?`,
        rename: name => `ປ່ຽນຊື່ ${name}`,
        exportPet: name => `ສົ່ງອອກ ${name}`,
        adoptFailed: slug => `ບໍ່ສາມາດຮັບລ້ຽງ ${slug} ໄດ້`,
        uninstallFailed: slug => `ບໍ່ສາມາດຖອນການຕິດຕັ້ງ ${slug} ໄດ້`,
        renameFailed: slug => `ບໍ່ສາມາດປ່ຽນຊື່ ${slug} ໄດ້`,
        exportFailed: slug => `ບໍ່ສາມາດສົ່ງອອກ ${slug} ໄດ້`
      },
      embedsTitle: 'ຝັງໃນແຖວ',
      embedsDesc:
        "ຕົວຢ່າງລ່ວງໜ້າແບບສົມບູນໂຫຼດຈາກເວັບໄຊພາກສ່ວນທີສາມ (YouTube, X, …). 'ຖາມ' ຈະສະແດງຕົວແທນຈົນກວ່າທ່ານອະນຸຍາດແຕ່ລະອັນ; 'ສະເໝີ' ໂຫຼດອັດຕະໂນມັດ; 'ປິດ' ຮັກສາລິ້ງທຳມະດາ.",
      embedsAsk: 'ຖາມ',
      embedsAlways: 'ສະເໝີ',
      embedsOff: 'ປິດ',
      product: 'ຜະລິດຕະພັນ',
      productDesc: 'ກິດຈະກຳເຄື່ອງມືທີ່ເປັນມິດກັບມະນຸດ ພ້ອມສະຫຼຸບສັ້ນໆ.',
      technical: 'ດ້ານເຕັກນິກ',
      technicalDesc: 'ລວມອາກິວເມັນ/ຜົນລັບຂອງເຄື່ອງມືດິບ ແລະ ລາຍລະອຽດລະດັບຕ່ຳ.',
      themeTitle: 'ຊຸດສີ',
      themeDesc: 'ຊຸດສີສຳລັບເດສະທັອບເທົ່ານັ້ນ. ໂໝດທີ່ເລືອກຈະຖືກນຳໃຊ້ທັບຊຸດ.',
      installTitle: 'ຕິດຕັ້ງຈາກ VS Code',
      installDesc:
        'ວາງ ID ສ່ວນຂະຫຍາຍຂອງ Marketplace (ເຊັ່ນ dracula-theme.theme-dracula) ເພື່ອແປງຊຸດສີຂອງມັນເປັນຊຸດສີເດສະທັອບ.',
      installButton: 'ຕິດຕັ້ງ',
      installing: 'ກຳລັງຕິດຕັ້ງ…',
      installError: 'ບໍ່ສາມາດຕິດຕັ້ງຊຸດສີນັ້ນໄດ້.',
      removeTheme: 'ລຶບຊຸດສີ',
      importedBadge: 'ນຳເຂົ້າແລ້ວ',
      installPlaceholder: 'ຜູ້ເຜີຍແຜ່.ສ່ວນຂະຫຍາຍ',
      uiScaleDesc: (percent: number) =>
        `ປັບຂະໜາດຕົວອັກສອນ ແລະ ປຸ່ມຄວບຄຸມທົ່ວທັງແອັບ. Cmd/Ctrl ກັບ +, - ແລະ 0 ກໍໃຊ້ໄດ້ເຊັ່ນກັນ. ປັດຈຸບັນ: ${percent}%.`,
      embedsReset: (count: number) => `ຣີເຊັດ ${count} ອະນຸຍາດ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `ບັນທຶກໄວ້ສຳລັບໂປຣໄຟລ໌ ${profile} — ແຕ່ລະໂປຣໄຟລ໌ຈະມີຮູບແບບຂອງຕົນເອງ.`,
      installed: name => `ຕິດຕັ້ງ “${name}” ແລ້ວ.`,
      themeDescriptions: {
        cyberpunk: 'ຂຽວນີອນບນດຳ — ສະເທມານັດ Matrix',
        ember: 'ແດງອົນອົບານແລະທອດສະທັນ — ບານໂຫ້ນສະຫວັມ',
        midnight: 'ສີນ້ຳມະຫລາດອົບານພ້ອມຈຸດສີເຢັນ',
        mono: 'ສີບໍ່ຂຽວສະອາດ — ຈຳ່ຳເຕັມແລະກໍ່ລົນ',
        openamer: 'ສີການກຳລັງກະບາດແກ້ວພ້ອມຈຸດສີບຸນ OpenAmer',
        'openamer-2026': 'ສີບໍ່ຂຽວກາງ, ປຸມບິດດຳເກືອນ, ກ່ອງພິມແບບຢາ — ມາດານຸດ 2026',
        slate: 'ສີບໍລູ້ານ້ຳທີ່ເຢັນ — ຘີມສຳລັບນັກພັດທະນາ',
        'openamer-2027': 'ພື້ນຜິວເຈ້ຍເປັນຊັ້ນໆ, ສີດຳອັບຊິດຽນ, ສັນຍານສີຟ້າດຽວ — ມາດຕະຖານປີ 2027'
      },
      themeSearchPlaceholder: 'ຄົ້ນຫາຘີມຂອງທ່ານ ຫຼື VS Code Marketplace…',
      themeMarketplaceTag: 'ຈາກ VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer ເດສະທັອບ',
      versionUnavailable: 'ເວີຊັນບໍ່ມີ',
      updates: 'ອັບເດດ',
      checkNow: 'ກວດຕອນນີ້',
      checking: 'ກຳລັງກວດ…',
      seeWhatsNew: 'ເບິ່ງສິ່ງໃໝ່',
      updateNow: 'ອັບເດດຕອນນີ້',
      releaseNotes: 'ບັນທຶກການອັບເດດ',
      onLatest: 'ທ່ານໃຊ້ເວີຊັນຫຼ້າສຸດແລ້ວ.',
      installing: 'ກຳລັງຕິດຕັ້ງອັບເດດ.',
      cantUpdate: 'ບິວນີ້ບໍ່ສາມາດອັບເດດຕົວເອງຈາກໃນແອັບໄດ້.',
      cantReach: 'ບໍ່ສາມາດເຊື່ອມຕໍ່ເຊີບເວີອັບເດດໄດ້.',
      tapCheck: 'ແຕະ "ກວດຕອນນີ້" ເພື່ອກວດຫາອັບເດດ.',
      justNowSuffix: '· ຕອນນີ້',
      automaticUpdates: 'ອັບເດດອັດຕະໂນມັດ',
      automaticUpdatesDesc: 'OpenAmer ກວດຫາອັບເດດອັດຕະໂນມັດຢູ່ເບື້ອງຫຼັງ ແລະ ແຈ້ງໃຫ້ທ່ານຮູ້ເມື່ອມີອັບເດດພ້ອມໃຊ້.',
      never: 'ບໍ່ເຄີຍ',
      justNow: 'ຕອນນີ້',
      version: value => `ເວີຊັນ ${value}`,
      updateReady: count => `ມີການອັບເດດໃໝ່ພ້ອມໃຊ້ງານ (ລວມມີ ${count} ການປ່ຽນແປງ ${count === 1 ? '' : 's'}).`,
      lastChecked: age => `ກວດສອບຫຼ້າສຸດ ${age}`,
      branchCommit: (branch, commit) => `ສາຂາ ${branch} · ການຢືນຢັນ ${commit}`,
      minAgo: count => `${count} ນາທີກ່ອນ`,
      hoursAgo: count => `${count} ຊົ່ວໂມງກ່ອນ`,
      daysAgo: count => `${count} ວັນກ່ອນ`
    },
    config: {
      none: 'ບໍ່ມີ',
      noneParen: '(ບໍ່ມີ)',
      builtinOnly: 'ມີໃນຕົວເທົ່ານັ້ນ',
      notSet: 'ຍັງບໍ່ໄດ້ຕັ້ງ',
      commaSeparated: 'ຄ່າທີ່ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ',
      loading: 'ກຳລັງໂຫຼດການຕັ້ງຄ່າ OpenAmer...',
      emptyTitle: 'ບໍ່ມີຫຍັງຕ້ອງຕັ້ງຄ່າ',
      emptyDesc: 'ພາກນີ້ບໍ່ມີການຕັ້ງຄ່າທີ່ປັບໄດ້.',
      failedLoad: 'ໂຫຼດການຕັ້ງຄ່າບໍ່ສຳເລັດ',
      autosaveFailed: 'ບັນທຶກອັດຕະໂນມັດບໍ່ສຳເລັດ',
      imported: 'ນຳເຂົ້າການຕັ້ງຄ່າແລ້ວ',
      invalidJson: 'JSON ການຕັ້ງຄ່າບໍ່ຖືກຕ້ອງ',
      keepAwakeTitle: 'ຮັກສາຄອມພິວເຕີໃຫ້ຕື່ນຢູ່',
      keepAwakeDesc:
        'ຢຸດເຄື່ອງນີ້ບໍ່ໃຫ້ນອນ ເພື່ອໃຫ້ການແລ່ນທີ່ໃຊ້ເວລາດົນ ຫຼື ແລ່ນຂ້າມຄືນສືບຕໍ່ໄປ. ຈໍສະແດງຜົນຍັງສາມາດຫຼຸດຄວາມສະຫວ່າງໄດ້.'
    },
    credentials: {
      pasteKey: 'ວາງກະແຈ',
      optional: 'ທາງເລືອກ',
      enterValueFirst: 'ໃສ່ຄ່າກ່ອນ.',
      couldNotSave: 'ບໍ່ສາມາດບັນທຶກຂໍ້ມູນປະຈຳຕົວໄດ້.',
      remove: 'ລຶບອອກ',
      getKey: 'ຮັບກະແຈ',
      saving: 'ກຳລັງບັນທຶກ',
      pasteLabelKey: label => `ວາງ key ${label}`
    },
    envActions: {
      credentialActions: 'ການກະທຳກັບຂໍ້ມູນຢືນຢັນ',
      manageInKeys: 'ຈັດການໃນຄີ API',
      docs: 'ເອກະສານ',
      hideValue: 'ເຊື່ອງຄ່າ',
      revealValue: 'ສະແດງຄ່າ',
      replace: 'ແທນທີ່',
      set: 'ຕັ້ງຄ່າ',
      clear: 'ລຶບລ້າງ',
      actionsFor: label => `ການຈັດການສຳລັບ ${label}`
    },
    gateway: {
      loading: 'ກຳລັງໂຫລດການຕັ້ງຄ່າປະຕູເຂົ້າ...',
      unavailableTitle: 'ການຕັ້ງຄ່າປະຕູເຂົ້າບໍ່ພ້ອມໃຊ້',
      unavailableDesc: 'ຂົວ IPC ເດສະທັອບບໍ່ໄດ້ເປີດເຜີຍການຕັ້ງຄ່າປະຕູເຂົ້າ.',
      title: 'ການເຊື່ອມຕໍ່ປະຕູເຂົ້າ',
      envOverride: 'ການຂຽນທັບ env',
      intro:
        'OpenAmer Desktop ຈະເລີ່ມປະຕູເຂົ້າທ້ອງຖິ່ນຂອງຕົນເອງຕາມຄ່າເລີ່ມຕົ້ນ. ໃຊ້ປະຕູເຂົ້າທາງໄກ ເມື່ອທ່ານຕ້ອງການໃຫ້ແອັບນີ້ຄວບຄຸມແບັກເອັນ OpenAmer ທີ່ກຳລັງເຮັດວຽກຢູ່ແລ້ວ ຢູ່ເຄື່ອງອື່ນ ຫຼື ຢູ່ຫຼັງ proxy ທີ່ໄວ້ວາງໃຈ. ເລືອກໂປຣໄຟລ໌ຂ້າງລຸ່ມ ເພື່ອໃຫ້ມັນມີໂຮສທາງໄກຂອງຕົນເອງ.',
      appliesTo: 'ໃຊ້ກັບ',
      allProfiles: 'ໂປຣໄຟລ໌ທັງໝົດ',
      defaultConnection: 'ການເຊື່ອມຕໍ່ເລີ່ມຕົ້ນສຳລັບທຸກໂປຣໄຟລ໌ທີ່ບໍ່ມີການຂຽນທັບຂອງຕົນເອງ.',
      envOverrideTitle: 'ຕົວແປສະພາບແວດລ້ອມກຳລັງຄວບຄຸມເຊສຊັນເດສະທັອບນີ້.',
      envOverrideDesc:
        'ຍົກເລີກການຕັ້ງ OPENAMER_DESKTOP_REMOTE_URL ແລະ OPENAMER_DESKTOP_REMOTE_TOKEN ເພື່ອໃຊ້ການຕັ້ງຄ່າທີ່ບັນທຶກໄວ້ຂ້າງລຸ່ມ.',
      cloudNoAgents: {
        before: 'ບໍ່ພົບຕົວແທນໃນບັນຊີນີ້. ສ້າງໜຶ່ງຕົວໃນ',
        linkText: 'ພອຣ໌ຕານ OpenAmer',
        after: ', ແລ້ວໂຫຼດຄືນໃໝ່.'
      },
      cloudRefresh: 'ໂຫຼດຄືນໃໝ່',
      cloudConnect: 'ເຊື່ອມຕໍ່',
      cloudConnecting: 'ກຳລັງເຊື່ອມຕໍ່…',
      cloudDiscoverFailed: 'ບໍ່ສາມາດໂຫຼດຕົວແທນ OpenAmer Cloud ຂອງທ່ານໄດ້',
      cloudConnectFailed: 'ບໍ່ສາມາດເຊື່ອມຕໍ່ກັບຕົວແທນນັ້ນໄດ້',
      cloudSignInFailed: 'ການເຂົ້າສູ່ລະບົບ OpenAmer Cloud ລົ້ມເຫຼວ',
      cloudSignedOutTitle: 'ອອກຈາກ OpenAmer Cloud ແລ້ວ',
      cloudSignedOutMessage: 'ລຶບເຊສຊັນ OpenAmer Cloud ແລ້ວ.',
      cloudConnectedTitle: 'ເຊື່ອມຕໍ່ແລ້ວ',
      cloudConnectedPill: 'ເຊື່ອມຕໍ່ແລ້ວ',
      cloudAgentProvisioning: 'ກຳລັງກະກຽມ…',
      remoteUrlTitle: 'URL ທາງໄກ',
      remoteUrlDesc: 'URL ພື້ນຖານສຳລັບ backend ຂອງແດຊບອດທາງໄກ. ຮອງຮັບ path prefix ເຊັ່ນ /openamer.',
      probing: 'ກຳລັງກວດສອບວິທີຢືນຢັນຂອງ gateway ນີ້…',
      probeError: 'ຍັງບໍ່ສາມາດເຂົ້າເຖິງ gateway ນີ້ໄດ້. ກວດສອບ URL — ວິທີຢືນຢັນຈະສະແດງເມື່ອມັນຕອບສະໜອງ.',
      signedIn: 'ເຂົ້າສູ່ລະບົບແລ້ວ',
      signIn: 'ເຂົ້າສູ່ລະບົບ',
      signOut: 'ອອກຈາກລະບົບ',
      authTitle: 'ການຢືນຢັນຕົວຕົນ',
      authSignedInPassword: 'ເກດເວນີ້ໃຊ້ຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານ. ທ່ານໄດ້ເຂົ້າສູ່ລະບົບແລ້ວ; ເຊສຊັນຈະຣີເຟຣຊອັດຕະໂນມັດ.',
      authSignedInOauth: 'ເກດເວນີ້ໃຊ້ OAuth. ທ່ານໄດ້ເຂົ້າສູ່ລະບົບແລ້ວ; ເຊສຊັນຈະຣີເຟຣຊອັດຕະໂນມັດ.',
      authNeedsPassword: 'ເກດເວນີ້ໃຊ້ຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານ. ເຂົ້າສູ່ລະບົບເພື່ອອະນຸຍາດແອັບເດສະທັອບນີ້.',
      tokenTitle: 'ໂທເຄນເຊສຊັນ',
      tokenDesc:
        'ໂທເຄນເຊສຊັນຂອງແດຊບອດທີ່ໃຊ້ສຳລັບການເຂົ້າເຖິງ REST ແລະ WebSocket. ປະໄວ້ຫວ່າງເພື່ອຮັກສາໂທເຄນທີ່ບັນທຶກໄວ້.',
      savedToken: 'ບັນທຶກແລ້ວ',
      pasteSessionToken: 'ວາງໂທເຄນເຊສຊັນ',
      testRemote: 'ທົດສອບຣີໂມດ',
      saveForRestart: 'ບັນທຶກສຳລັບການເລີ່ມໃໝ່ຄັ້ງຕໍ່ໄປ',
      saveAndReconnect: 'ບັນທຶກ ແລະ ເຊື່ອມຕໍ່ຄືນໃໝ່',
      diagnostics: 'ການວິນິດໄສ',
      diagnosticsDesc: 'ສະແດງ desktop.log ໃນຕົວຈັດການໄຟລ໌ຂອງທ່ານ — ມີປະໂຫຍດເມື່ອເກດເວບໍ່ສາມາດເລີ່ມຕົ້ນໄດ້.',
      openLogs: 'ເປີດໄຟລ໌ບັນທຶກ',
      incompleteTitle: 'ເກດເວຣີໂມດບໍ່ຄົບຖ້ວນ',
      incompleteSignIn: 'ປ້ອນ URL ຣີໂມດ ແລະ ເຂົ້າສູ່ລະບົບ ກ່ອນຈະສະຫຼັບໄປຣີໂມດ.',
      incompleteToken: 'ປ້ອນ URL ຣີໂມດ ແລະ ໂທເຄນເຊສຊັນ ກ່ອນຈະສະຫຼັບໄປຣີໂມດ.',
      incompleteSignInTest: 'ປ້ອນ URL ຣີໂມດ ແລະ ເຂົ້າສູ່ລະບົບ ກ່ອນທົດສອບ.',
      incompleteTokenTest: 'ປ້ອນ URL ຣີໂມດ ແລະ ໂທເຄນເຊສຊັນ ກ່ອນທົດສອບ.',
      enterUrlFirst: 'ກະລຸນາປ້ອນ URL ຣີໂໝດກ່ອນ.',
      restartingTitle: 'ກຳລັງເລີ່ມການເຊື່ອມຕໍ່ເກດເວໃໝ່',
      savedTitle: 'ບັນທຶກການຕັ້ງຄ່າເກດເວແລ້ວ',
      restartingMessage: 'OpenAmer Desktop ຈະເຊື່ອມຕໍ່ໃໝ່ໂດຍໃຊ້ການຕັ້ງຄ່າທີ່ບັນທຶກໄວ້ — ເຊລຈະເປີດຄ້າງໄວ້.',
      savedMessage: 'ບັນທຶກໄວ້ສຳລັບການເລີ່ມໃໝ່ຄັ້ງຕໍ່ໄປ.',
      reachableTitle: 'ເກດເວຣີໂໝດເຂົ້າເຖິງໄດ້',
      signedOutTitle: 'ອອກຈາກລະບົບແລ້ວ',
      signedOutMessage: 'ລຶບເຊສຊັນເກດເວຣີໂໝດແລ້ວ.',
      failedLoad: 'ໂຫຼດການຕັ້ງຄ່າເກດເວບໍ່ສຳເລັດ',
      signInFailed: 'ເຂົ້າລະບົບບໍ່ສຳເລັດ',
      signOutFailed: 'ອອກຈາກລະບົບບໍ່ສຳເລັດ',
      testFailed: 'ທົດສອບເກດເວຣີໂໝດບໍ່ສຳເລັດ',
      applyFailed: 'ບໍ່ສາມາດນຳໃຊ້ການຕັ້ງຄ່າເກດເວໄດ້',
      saveFailed: 'ບໍ່ສາມາດບັນທຶກການຕັ້ງຄ່າເກດເວໄດ້',
      sshTitle: 'ເຊື່ອມຕໍ່ຜ່ານ SSH',
      sshDesc:
        'OpenAmer ຖືກເປີດເທິງຣີໂໝດຜ່ານ SSH ແລະ ເຊື່ອມຜ່ານອຸໂມງມາຍັງແອັບນີ້ — ບໍ່ມີຫຍັງຕ້ອງເລີ່ມ ຫຼື ເປີດເຜີຍເອງ. ຕ້ອງມີການເຂົ້າເຖິງ SSH ດ້ວຍກະແຈທີ່ໃຊ້ໄດ້ກັບໂຮສ.',
      sshTrustHint: 'ກະແຈໂຮສທີ່ສະເໜີຄັ້ງທຳອິດຈະຖືກໄວ້ວາງໃຈແລະປັກໝຸດໄວ້; ການປ່ຽນແປງຕໍ່ມາຈະຖືກປະຕິເສດ.',
      sshHostTitle: 'ໂຮສ',
      sshHostDesc: 'user@host, ຫຼື ນາມແຝງ Host ຈາກ ~/.ssh/config.',
      sshHostPick: 'ເລືອກໂຮສ…',
      sshHostPickTitle: 'ໂຮສ',
      sshHostPickDesc: 'ນາມແຝງຂອງໂຮສຈາກ ~/.ssh/config ຫຼື ກຳນົດເອງ ເພື່ອພິມເອງ.',
      sshHostCustom: 'ກຳນົດເອງ (ປ້ອນດ້ວຍມື)…',
      sshUserTitle: 'ຜູ້ໃຊ້',
      sshUserDesc: 'ຫວ່າງ = ~/.ssh/config ຫຼື ຜູ້ໃຊ້ປັດຈຸບັນຂອງທ່ານ.',
      sshUserPlaceholder: 'ຈາກ ~/.ssh/config',
      sshPortTitle: 'ພອດ',
      sshPortDesc: 'ຫວ່າງ = 22 ຫຼື ພອດໃນ ~/.ssh/config.',
      sshKeyTitle: 'ໄຟລ໌ຢືນຢັນຕົວຕົນ',
      sshKeyDesc: 'ເສັ້ນທາງກະແຈສ່ວນຕົວ. ຫວ່າງ = ssh-agent ຫຼື ~/.ssh/config.',
      sshOpenAmerPathTitle: 'ເສັ້ນທາງ OpenAmer (ບໍ່ບັງຄັບ)',
      sshOpenAmerPathDesc: 'ເສັ້ນທາງເຕັມໄປຫາໄຟລ໌ openamer ທາງໄກ. ຫວ່າງ = ກວດຫາອັດຕະໂນມັດ.',
      sshOpenAmerPathPlaceholder: 'ກວດຫາອັດຕະໂນມັດ',
      sshTestConnection: 'ທົດສອບ SSH',
      sshConnect: 'ເຊື່ອມຕໍ່',
      sshButtonsHint: 'ການບັນທຶກຈະມີຜົນໃນການເປີດໃຊ້ຄັ້ງຕໍ່ໄປ. ເຊື່ອມຕໍ່ຈະເຊື່ອມຕໍ່ໃໝ່ຕອນນີ້.',
      sshIncompleteHost: 'ປ້ອນໂຮສ SSH ກ່ອນເຊື່ອມຕໍ່.',
      sshErrUnreachable: 'ບໍ່ສາມາດເຂົ້າເຖິງໂຮສນັ້ນຜ່ານ SSH ໄດ້. ກວດເບິ່ງໂຮສ, ພອດ, ແລະເຄືອຂ່າຍຂອງທ່ານ.',
      sshErrAuth:
        'ການຢືນຢັນຕົວຕົນ SSH ລົ້ມເຫຼວ. ໂຫຼດກະແຈຂອງທ່ານເຂົ້າໃນ ssh-agent (ssh-add) ຫຼື ຕັ້ງ IdentityFile ໃນ ~/.ssh/config — OpenAmer ແລ່ນ ssh ແບບບໍ່ໂຕ້ຕອບ.',
      sshErrHostKey:
        'ກະແຈຂອງໂຮສໄດ້ປ່ຽນແປງ (CHANGED) ນັບຕັ້ງແຕ່ທ່ານເຊື່ອມຕໍ່ຄັ້ງລ່າສຸດ. ກວດສອບວ່າສິ່ງນີ້ເປັນໄປຕາມທີ່ຄາດໄວ້, ແລ້ວແລ່ນ ssh-keygen -R <host> ແລະເຊື່ອມຕໍ່ໃໝ່.',
      sshErrNotInstalled:
        'OpenAmer ບໍ່ໄດ້ຕິດຕັ້ງຢູ່ເຄື່ອງໂຮສທາງໄກ. ຕິດຕັ້ງມັນຢູ່ທີ່ນັ້ນ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ຫຼື ກຳນົດເສັ້ນທາງ OpenAmer.',
      sshErrPlatform:
        'ແພລດຟອມທາງໄກບໍ່ຮອງຮັບ. ໂໝດ SSH ຂອງ OpenAmer Desktop ຮອງຮັບເຄື່ອງໂຮສທາງໄກ Linux, macOS, ແລະ Windows.',
      sshErrTimeout: 'ການເຊື່ອມຕໍ່ SSH ໝົດເວລາ. ເຄື່ອງໂຮສອາດເຂົ້າເຖິງບໍ່ໄດ້ ຫຼື ກຳລັງນອນຫຼັບ.',
      sshErrUpdateRequired: 'ອັບເດດ OpenAmer ໃນເຄື່ອງໂຮສທາງໄກກ່ອນເຊື່ອມຕໍ່ດ້ວຍ Desktop SSH.',
      sshErrUnknown: 'ການເຊື່ອມຕໍ່ SSH ລົ້ມເຫຼວ.',
      modeTitle: 'ໂໝດການເຊື່ອມຕໍ່',
      localTitle: 'ເກດເວທ້ອງຖິ່ນ',
      localDesc: 'ເລີ່ມ backend OpenAmer ສ່ວນຕົວເທິງ localhost. ນີ້ເປັນຄ່າເລີ່ມຕົ້ນ ແລະ ໃຊ້ໄດ້ແບບອອບລາຍ.',
      inheritTitle: 'ໃຊ້ເກດເວຄ່າເລີ່ມຕົ້ນ',
      inheritDesc: 'ລຶບການກຳນົດທັບຂອງໂປຣໄຟລນີ້ ແລ້ວໃຊ້ການເຊື່ອມຕໍ່ຄ່າເລີ່ມຕົ້ນ.',
      remoteTitle: 'ເກດເວທາງໄກ',
      remoteDesc: 'ເຊື່ອມຕໍ່ shell ເດັສທັອບນີ້ເຂົ້າກັບ backend OpenAmer ທາງໄກ.',
      remoteAuthHint: 'ເກດເວທີ່ໂຮສໃຊ້ OAuth ຫຼື ຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານ; ເກດເວທີ່ໂຮສເອງອາດໃຊ້ໂທເຄັນເຊສຊັນ.',
      cloudDesc: 'ເຂົ້າສູ່ລະບົບ OpenAmer Cloud ພຽງຄັ້ງດຽວ ແລ້ວເລືອກຈາກຕົວແທນໃນບັນຊີຂອງທ່ານ — ບໍ່ມີ URL ໃຫ້ວາງ.',
      cloudSignIn: 'ເຂົ້າສູ່ລະບົບ OpenAmer Cloud',
      cloudSignedIn: 'ເຂົ້າສູ່ລະບົບ OpenAmer Cloud ແລ້ວ',
      cloudNeedsSignIn: 'ເຂົ້າສູ່ລະບົບ OpenAmer Cloud ເພື່ອຄົ້ນພົບຕົວແທນໃນບັນຊີຂອງທ່ານ.',
      cloudSignedInDesc: 'ທ່ານເຂົ້າສູ່ລະບົບແລ້ວ. ເລືອກຕົວແທນຂ້າງລຸ່ມ; ເຊສຊັນຈະໂຫຼດໃໝ່ອັດຕະໂນມັດ.',
      cloudAgentsTitle: 'ຕົວແທນຂອງທ່ານ',
      cloudOrgPickerTitle: 'ເລືອກອົງກອນ',
      cloudOrgSelect: 'ເລືອກ',
      cloudOrgChange: 'ປ່ຽນອົງກອນ',
      cloudLoadingAgents: 'ກຳລັງໂຫຼດຕົວແທນຂອງທ່ານ…',
      cloudTitle: 'OpenAmer ຄລາວ',
      cloudSignInTitle: 'OpenAmer ຄລາວ',
      profileConnection: profile =>
        `ການເຊື່ອມຕໍ່ຖືກໃຊ້ເມື່ອ “${profile}” ເປັນໂປຣໄຟລ໌ທີ່ເປີດໃຊ້ງານຢູ່. ເລືອກ Use default gateway ເພື່ອລຶບການທັບຊ້ອນ.`,
      cloudOrgRole: role => `ບົດບາດ: ${role}`,
      cloudConnectedTo: name => `ເຊື່ອມຕໍ່ກັບ ${name}.`,
      cloudStatusLabel: status => `ສະຖານະ: ${status}`,
      signInWith: provider => `ເຂົ້າສູ່ລະບົບດ້ວຍ ${provider}`,
      authNeedsOauth: provider =>
        `ເກດເວນີ້ໃຊ້ OAuth. ກະລຸນາເຂົ້າສູ່ລະບົບດ້ວຍ ${provider} ເພື່ອອະນຸຍາດໃຫ້ແອັບເດັສທັອບນີ້.`,
      existingToken: value => `ໂທເຄັນທີ່ມີຢູ່ ${value}`,
      connectedTo: (baseUrl, version) => `ເຊື່ອມຕໍ່ກັບ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `ຕິດຕໍ່ໄດ້: ${host} (${platform}) — ພົບ OpenAmer`
    },
    mcp: {
      reloadFailed: 'ໂຫຼດ MCP ຄືນໃໝ່ບໍ່ສຳເລັດ',
      savedTitle: 'ບັນທຶກເຊີບເວີ MCP ແລ້ວ',
      newServer: 'ເຊີບເວີໃໝ່',
      reload: 'ໂຫຼດ MCP ຄືນໃໝ່',
      reloading: 'ກຳລັງໂຫຼດຄືນໃໝ່...',
      emptyTitle: 'ບໍ່ມີເຊີບເວີ MCP',
      emptyDesc: 'ເພີ່ມເຊີບເວີ stdio ຫຼື HTTP ເພື່ອເປີດໃຊ້ເຄື່ອງມື MCP.',
      disabled: 'ປິດໃຊ້',
      editServer: 'ແກ້ໄຂເຊີບເວີ',
      name: 'ຊື່',
      serverJson: 'JSON ຂອງເຊີບເວີ',
      remove: 'ລຶບ',
      saveServer: 'ບັນທຶກເຊີບເວີ',
      test: 'ທົດສອບການເຊື່ອມຕໍ່',
      testing: 'ກຳລັງທົດສອບ...',
      testFailed: 'ການເຊື່ອມຕໍ່ລົ້ມເຫຼວ',
      tabServers: 'ເຊີບເວີ',
      tabCatalog: 'ແຄຕາລັອກ',
      catalogLoading: 'ກຳລັງໂຫຼດແຄຕາລັອກ MCP...',
      catalogLoadFailed: 'ໂຫຼດແຄຕາລັອກ MCP ບໍ່ສຳເລັດ',
      loading: 'ກຳລັງໂຫຼດເຊີບເວີ MCP...',
      failedLoad: 'ໂຫຼດການຕັ້ງຄ່າ MCP ລົ້ມເຫຼວ',
      nameRequiredTitle: 'ຕ້ອງມີຊື່',
      nameRequiredMessage: 'ກຳນົດຄີການຕັ້ງຄ່າໃຫ້ເຊີບເວີ MCP ນີ້.',
      objectRequired: 'ການຕັ້ງຄ່າເຊີບເວີຕ້ອງເປັນອອບເຈັກ JSON',
      invalidJson: 'JSON ຂອງ MCP ບໍ່ຖືກຕ້ອງ',
      saveFailed: 'ບັນທຶກລົ້ມເຫຼວ',
      removeFailed: 'ລຶບລົ້ມເຫຼວ',
      gatewayUnavailableTitle: 'Gateway ບໍ່ພ້ອມໃຊ້',
      gatewayUnavailableMessage: 'ເຊື່ອມຕໍ່ Gateway ຄືນໃໝ່ກ່ອນໂຫຼດ MCP ຄືນໃໝ່.',
      reloadedTitle: 'ໂຫຼດເຄື່ອງມື MCP ຄືນໃໝ່ແລ້ວ',
      reloadedMessage: 'ສະກີມາເຄື່ອງມືໃໝ່ຈະນຳໃຊ້ກັບຮອບໃໝ່.',
      catalogEmpty: 'ບໍ່ມີລາຍການໃນແຄຕາລັອກ.',
      catalogInstalled: 'ຕິດຕັ້ງແລ້ວ',
      catalogEnabled: 'ເປີດໃຊ້ງານ',
      catalogNeedsInstall: 'ຕ້ອງສ້າງ',
      catalogInstall: 'ຕິດຕັ້ງ',
      catalogInstalling: 'ກຳລັງຕິດຕັ້ງ...',
      catalogEnvRequired: 'ປ້ອນຄ່າທີ່ຕ້ອງການກ່ອນຕິດຕັ້ງ.',
      statusConnecting: 'ກຳລັງເຊື່ອມຕໍ່…',
      statusNeedsAuth: 'ຕ້ອງການການຢືນຢັນ',
      statusError: 'ຂໍ້ຜິດພາດ',
      statusOff: 'ປິດ',
      allServers: 'ເຊີບເວີທັງໝົດ',
      authenticatedTitle: 'ຢືນຢັນແລ້ວ',
      waitingForBrowser: 'ກຳລັງລໍຖ້າເບຣົວເຊີ…',
      authenticate: 'ຢືນຢັນ',
      unsavedConnect: 'ບໍ່ໄດ້ບັນທຶກ — ບັນທຶກ mcp.json ເພື່ອເຊື່ອມຕໍ່.',
      noOutput: 'ຍັງບໍ່ມີຜົນລັບ.',
      savedMessage: name => `${name} ຈະມີຜົນຫຼັງຈາກໂຫຼດ MCP ໃໝ່.`,
      testOk: count => `ເຊື່ອມຕໍ່ແລ້ວ — ມີເຄື່ອງມື ${count}${count === 1 ? '' : 's'} ໃຫ້ໃຊ້`,
      enableServer: name => `ເປີດໃຊ້ ${name}`,
      disableServer: name => `ປິດໃຊ້ ${name}`,
      serverEnabled: name => `ເປີດໃຊ້ ${name} ແລ້ວ — ມີຜົນກັບເຊດຊັນໃໝ່.`,
      serverDisabled: name => `ປິດໃຊ້ ${name} ແລ້ວ — ມີຜົນກັບເຊດຊັນໃໝ່.`,
      toggleFailed: name => `ປ່ຽນສະຖານະ ${name} ບໍ່ສຳເລັດ`,
      catalogInstallStarted: name => `ກຳລັງຕິດຕັ້ງ ${name}... ຈະມີຜົນກັບເຊດຊັນໃໝ່ເມື່ອສຳເລັດ.`,
      catalogInstallFailed: name => `ຕິດຕັ້ງ ${name} ບໍ່ສຳເລັດ`,
      catalogEnvPrompt: name => `${name} ຕ້ອງການຂໍ້ມູນຢືນຢັນຕົວຕົນ`,
      capabilitySummary: (tools, prompts, resources) =>
        `ເປີດໃຊ້ ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ແລ້ວ`,
      authenticatedMessage: (server, count) => `${server}: ${count} ເຄື່ອງມື`,
      enableTool: tool => `ເປີດໃຊ້ ${tool}`,
      disableTool: tool => `ປິດໃຊ້ ${tool}`
    },
    keys: {
      loading: 'ກຳລັງໂຫຼດຄີ API ແລະ ຂໍ້ມູນຮັບຮອງ...',
      failedLoad: 'ໂຫຼດຄີ API ລົ້ມເຫຼວ',
      empty: 'ຍັງບໍ່ມີການຕັ້ງຄ່າໃນໝວດນີ້ເທື່ອ.'
    },
    model: {
      loading: 'ກຳລັງໂຫລດການຕັ້ງຄ່າຂອງໂມເດລ...',
      appliesDesc: 'ໃຊ້ກັບເຊສຊັນໃໝ່. ໃຊ້ຕົວເລືອກໂມເດລໃນຄອມໂພເຊີເພື່ອສະຫຼັບແຊັດທີ່ເຄື່ອນໄຫວທັນທີ.',
      provider: 'ຜູ້ໃຫ້ບໍລິການ',
      model: 'ໂມເດລ',
      applying: 'ກຳລັງນຳໃຊ້...',
      defaultsLabel: 'ຄ່າເລີ່ມຕົ້ນ',
      reasoning: 'ການໃຫ້ເຫດຜົນ',
      reasoningOff: 'ປິດ',
      defaultsFailed: 'ບັນທຶກຄ່າເລີ່ມຕົ້ນຂອງໂມເດລບໍ່ສຳເລັດ',
      auxiliaryTitle: 'ໂມເດລຊ່ວຍ',
      resetAllToMain: 'ຕັ້ງທັງໝົດກັບເປັນໂມເດລຫຼັກ',
      auxiliaryDesc: 'ວຽກຊ່ວຍເຫຼືອໃຊ້ໂມເດລຫຼັກເປັນຄ່າເລີ່ມຕົ້ນ. ມອບໝາຍໂມເດລສະເພາະໃຫ້ວຽກໃດໜຶ່ງເພື່ອຂຽນທັບຄ່າເລີ່ມຕົ້ນ.',
      setToMain: 'ຕັ້ງເປັນໂມເດລຫຼັກ',
      change: 'ປ່ຽນ',
      autoUseMain: 'ອັດຕະໂນມັດ · ໃຊ້ໂມເດລຫຼັກ',
      providerDefault: '(ຄ່າເລີ່ມຕົ້ນຂອງຜູ້ໃຫ້ບໍລິການ)',
      fallbackAdd: 'ເພີ່ມຕົວສຳຮອງ',
      fallbackEmpty: 'ບໍ່ມີໂມເດລສຳຮອງ — ຈະໃຊ້ໂມເດລເລີ່ມຕົ້ນເວັ້ນແຕ່ມັນລົ້ມເຫຼວ.',
      notInCatalog: 'ບໍ່ຢູ່ໃນລາຍການໂມເດລຂອງຜູ້ໃຫ້ບໍລິການນີ້ — ການເອີ້ນອາດຈະຖອຍໄປໃຊ້ຕົວສຳຮອງ.',
      tasks: {
        vision: {
          label: 'ການມອງເຫັນ',
          hint: 'ການວິເຄາະຮູບພາບ'
        },
        web_extract: {
          label: 'ການດຶງຂໍ້ມູນເວັບ',
          hint: 'ການສະຫຼຸບໜ້າ'
        },
        compression: {
          label: 'ການບີບອັດ',
          hint: 'ການບີບຫຍໍ້ບໍລິບົດ'
        },
        skills_hub: {
          label: 'ສູນທັກສະ',
          hint: 'ຄົ້ນຫາທັກສະ'
        },
        approval: {
          label: 'ການອະນຸມັດ',
          hint: 'ອະນຸມັດອັດຕະໂນມັດແບບສະຫຼາດ'
        },
        mcp: {
          hint: 'ການກຳນົດເສັ້ນທາງເຄື່ອງມື MCP',
          label: 'ເອັມຊີພີ'
        },
        title_generation: {
          label: 'ສ້າງຫົວຂໍ້',
          hint: 'ຫົວຂໍ້ເຊສຊັນ'
        },
        curator: {
          label: 'ຜູ້ດູແລ',
          hint: 'ການກວດສອບການໃຊ້ທັກສະ'
        }
      },
      moaDesc:
        'ກຳນົດຕັ້ງ preset ທີ່ມີຊື່ ຊຶ່ງຈະປະກົດເປັນໂມເດລໃຕ້ຜູ້ໃຫ້ບໍລິການ Mixture of Agents. ຕົວລະບາກເປັນໂມເດລທີ່ລະມາດະນິບ — ມັນຈະປະຕິດທຳທຸກຂັ້ນໃນ loop ຂອງ tool ແລະຄ່າໃຊ້ຈ່າຍສ່ວນໃຫຍ່ຖືກເປັນຜູ້ໃຫ້ບໍລິການຂອງມັນ.',
      staleAux: (count, names, provider) =>
        `${count} ໜ້າວຽກສຳຮອງ${count === 1 ? '' : 's'} (${names}) ຍັງແລ່ນຢູ່ເທິງ ${provider}, ບໍ່ແມ່ນໂມເດລຫຼັກຂອງທ່ານ.`,
      otherProviders: 'ຜູ້ໃຫ້ບໍລິການອື່ນ',
      setDefault: 'ຕັ້ງເປັນຄ່າປະກຳລະດັບ',
      addPreset: 'ເພີ່ມ preset',
      addReference: 'ເພີ່ມໂມເດລອ້າງອີງ',
      aggregator: 'ຕົວລະບາກ'
    },
    providers: {
      disconnectInTerminal: 'ຕັດການເຊື່ອມຕໍ່ (ຮັນຄຳສັ່ງລຶບໃນເທີມິນອນ)',
      removedTitle: 'ລຶບບັນຊີແລ້ວ',
      noProviderKeys: 'ບໍ່ມີກະແຈ API ຂອງຜູ້ໃຫ້ບໍລິການທີ່ໃຊ້ໄດ້.',
      searchKeys: 'ຄົ້ນຫາຜູ້ໃຫ້ບໍລິການ…',
      noKeysMatch: 'ບໍ່ພົບຜູ້ໃຫ້ບໍລິການທີ່ກົງກັບການຄົ້ນຫາ.',
      localEndpoint: {
        title: 'ປາຍທາງທ້ອງຖິ່ນ / ກຳນົດເອງ',
        description:
          'ຊີ້ OpenAmer ໄປຫາປາຍທາງໃດກໍ່ໄດ້ທີ່ເຂົ້າກັນໄດ້ກັບ OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ແລະອື່ນໆ).'
      },
      loading: 'ກຳລັງໂຫຼດຜູ້ໃຫ້ບໍລິການ...',
      connectAccount: 'ເຊື່ອມຕໍ່ບັນຊີ',
      haveApiKey: 'ມີກະແຈ API ແທນບໍ?',
      intro:
        'ເຂົ້າສູ່ລະບົບດ້ວຍການສະໝັກ — ບໍ່ຕ້ອງຄັດລອກກະແຈ API. OpenAmer ດຳເນີນການເຂົ້າສູ່ລະບົບຜ່ານບຣາວເຊີໃຫ້ທ່ານ ຢູ່ບ່ອນນີ້ໃນແອັບ.',
      connected: 'ເຊື່ອມຕໍ່ແລ້ວ',
      collapse: 'ຫຍໍ້ເຂົ້າ',
      connectAnother: 'ເຊື່ອມຕໍ່ຜູ້ໃຫ້ບໍລິການອື່ນ',
      otherProviders: 'ຜູ້ໃຫ້ບໍລິການອື່ນໆ',
      disconnect: 'ຕັດການເຊື່ອມຕໍ່',
      removeConfirm: provider => `ລຶບ ${provider} ຫຼື?`,
      removeExternalGeneric: provider => `${provider} ຖືກຈັດການໂດຍ CLI ຂອງມັນເອງ — ກະລຸນາລຶບອອກຈາກທີ່ນັ້ນ.`,
      removeKeyManaged: provider => `${provider} ຖືກຕັ້ງຄ່າຈາກ API key. ກະລຸນາລຶບອອກຈາກ API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `ຕັດການເຊື່ອມຕໍ່ ${provider} ຫຼື? ລະບົບຈະລັນ "${command}" ໃນ terminal ເພື່ອລຶບຂໍ້ມູນຢືນຢັນຕົວຕົນ.`,
      removeTerminalRunning: provider => `ກຳລັງລັນການຕັດການເຊື່ອມຕໍ່ ${provider} ໃນ terminal…`,
      removedMessage: provider => `${provider} ຖືກລຶບອອກແລ້ວ.`,
      failedRemove: provider => `ບໍ່ສາມາດລຶບ ${provider} ໄດ້`
    },
    sessions: {
      loading: 'ກຳລັງໂຫຼດເຊສຊັນທີ່ເກັບໄວ້…',
      archivedTitle: 'ເຊສຊັນທີ່ເກັບໄວ້',
      emptyArchivedTitle: 'ບໍ່ມີຫຍັງເກັບໄວ້',
      emptyArchivedDesc: 'ເກັບແຊັດໄວ້ເພື່ອເຊື່ອງມັນໄວ້ທີ່ນີ້.',
      unarchive: 'ຍົກເລີກເກັບໄວ້',
      deletePermanently: 'ລຶບຖາວອນ',
      restored: 'ກູ້ຄືນແລ້ວ',
      autoArchiveTitle: 'ເກັບແຊັດທີ່ຄ້າງໄວ້ອັດຕະໂນມັດ',
      autoArchiveDesc:
        'ເກັບແຊັດທີ່ເຈົ້າບໍ່ໄດ້ແຕະຕ້ອງມາດົນແລ້ວໂດຍອັດຕະໂນມັດ. ແຊັດທີ່ປັກໝຸດໄວ້ຈະບໍ່ຖືກເກັບ ແລະ ບໍ່ມີຫຍັງຖືກລຶບ — ແຊັດທີ່ເກັບໄວ້ຈະຍ້າຍມາທີ່ນີ້ເທົ່ານັ້ນ.',
      autoArchiveDaysLabel: 'ເກັບຫຼັງຈາກ',
      autoArchiveDaysUnit: 'ມື້ທີ່ບໍ່ມີການເຄື່ອນໄຫວ',
      autoArchiveFailed: 'ບໍ່ສາມາດອັບເດດການເກັບຖາວອນອັດຕະໂນມັດໄດ້',
      defaultDirTitle: 'ໂຟນເດີໂຄງການເລີ່ມຕົ້ນ',
      defaultDirDesc: 'ເຊສຊັນໃໝ່ຈະເລີ່ມໃນໂຟນເດີນີ້ ເວັ້ນແຕ່ທ່ານເລືອກອັນອື່ນ. ປະໄວ້ບໍ່ກຳນົດເພື່ອໃຊ້ໂຟນເດີຜູ້ໃຊ້ຂອງທ່ານ.',
      change: 'ປ່ຽນ',
      choose: 'ເລືອກ',
      clear: 'ລຶບລ້າງ',
      notSet: 'ຍັງບໍ່ໄດ້ກຳນົດ',
      failedLoad: 'ບໍ່ສາມາດໂຫຼດເຊສຊັນທີ່ເກັບຖາວອນໄດ້',
      unarchiveFailed: 'ຍົກເລີກການເກັບຖາວອນບໍ່ສຳເລັດ',
      deleteFailed: 'ລຶບບໍ່ສຳເລັດ',
      updateDirFailed: 'ບໍ່ສາມາດອັບເດດໂຟນເດີເລີ່ມຕົ້ນໄດ້',
      clearDirFailed: 'ບໍ່ສາມາດລຶບລ້າງໂຟນເດີເລີ່ມຕົ້ນໄດ້',
      archivedIntro:
        'ແຊັດທີ່ເກັບຖາວອນຈະຖືກເຊື່ອງຈາກແຖບຂ້າງ ແຕ່ຂໍ້ຄວາມທັງໝົດຍັງຄົງຢູ່. ຄລິກ Ctrl/âŒ˜ ໃສ່ແຊັດໃນແຖບຂ້າງເພື່ອເກັບຖາວອນ.',
      defaultDirUpdated: 'ອັບເດດໄດເຣັກທອຣີໂຄງການພື້ນຖານແລ້ວ — ເລີ່ມແຊັດໃໝ່ (Ctrl/âŒ˜+N) ເພື່ອໃຫ້ມີຜົນ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `ລຶບ "${title}" ຖາວອນ ຫຼື? ການກະທຳນີ້ບໍ່ສາມາດຍ້ອນກັບຄືນໄດ້.`,
      defaultsTo: label => `ຄ່າເລີ່ມຕົ້ນແມ່ນ ${label}.`
    },
    toolsets: {
      loadingConfig: 'ກຳລັງໂຫຼດການຕັ້ງຄ່າ',
      savedTitle: 'ບັນທຶກຂໍ້ມູນຢືນຢັນແລ້ວ',
      removedTitle: 'ລຶບຂໍ້ມູນຢືນຢັນແລ້ວ',
      set: 'ກຳນົດ',
      notSet: 'ຍັງບໍ່ໄດ້ກຳນົດ',
      selectedTitle: 'ເລືອກຜູ້ໃຫ້ບໍລິການແລ້ວ',
      failedLoad: 'ໂຫຼດການຕັ້ງຄ່າເຄື່ອງມືບໍ່ສຳເລັດ',
      noProviderOptions: 'ຊຸດເຄື່ອງມືນີ້ບໍ່ມີຕົວເລືອກຜູ້ໃຫ້ບໍລິການ — ເປີດໃຊ້ແລ້ວຈະເຮັດວຽກກັບການຕັ້ງຄ່າປັດຈຸບັນຂອງທ່ານ.',
      noProviders: 'ຕອນນີ້ບໍ່ມີຜູ້ໃຫ້ບໍລິການສຳລັບຊຸດເຄື່ອງມືນີ້.',
      ready: 'ພ້ອມແລ້ວ',
      needsSignIn: 'ຕ້ອງເຂົ້າສູ່ລະບົບ',
      needsSetup: 'ຕ້ອງຕັ້ງຄ່າ',
      openamerIncluded: 'ລວມຢູ່ໃນການສະໝັກສະມາຊິກ OpenAmer — ເຂົ້າສູ່ລະບົບ OpenAmer Portal ເພື່ອເປີດໃຊ້.',
      openamerAuthNeededTitle: 'ເຂົ້າສູ່ລະບົບ OpenAmer Portal',
      openamerAuthSignIn: 'ເຂົ້າສູ່ລະບົບ',
      openamerAuthDoneTitle: 'ເຊື່ອມຕໍ່ OpenAmer Portal ແລ້ວ',
      openamerAuthDoneMessage: 'ລະບົບເບື້ອງຫຼັງຂອງການສະໝັກສະມາຊິກຂອງທ່ານເປີດໃຊ້ແລ້ວ.',
      openamerAuthFailed: 'ການເຂົ້າສູ່ລະບົບ OpenAmer Portal ບໍ່ສຳເລັດ',
      noApiKeyRequired: 'ບໍ່ຕ້ອງໃຊ້ API key.',
      postSetupInstalledHint: 'ຕິດຕັ້ງແລ້ວ. ຕັ້ງຄ່າຄືນໃໝ່ພຽງແຕ່ຖ້າມີບາງຢ່າງເສຍ.',
      postSetupRun: 'ຕັ້ງຄ່າ',
      postSetupRerun: 'ຕັ້ງຄ່າຄືນໃໝ່',
      postSetupInstalled: 'ຕິດຕັ້ງແລ້ວ',
      postSetupRunning: 'ກຳລັງຕິດຕັ້ງ…',
      postSetupStarting: 'ກຳລັງເລີ່ມ…',
      postSetupCompleteTitle: 'ຕັ້ງຄ່າສຳເລັດ',
      postSetupErrorTitle: 'ຕັ້ງຄ່າແລ້ວແຕ່ມີຂໍ້ຜິດພາດ',
      webCapabilityUnset: 'ບໍ່ໄດ້ຕັ້ງ',
      webUseForSearch: 'ໃຊ້ສຳລັບການຄົ້ນຫາ',
      webUseForExtract: 'ໃຊ້ສຳລັບການສະກັດ',
      webUsedForSearch: 'ແບັກເອນຄົ້ນຫາ',
      webUsedForExtract: 'ແບັກເອນສະກັດ',
      loadingModels: 'ກຳລັງໂຫຼດລາຍການໂມເດລ...',
      modelSectionTitle: 'ໂມເດລ',
      modelInUse: 'ກຳລັງໃຊ້',
      modelDefault: 'ຄ່າເລີ່ມຕົ້ນ',
      modelInactiveHint: 'ເລືອກແບັກເອນນີ້ກ່ອນ ເພື່ອປ່ຽນໂມເດລຂອງມັນ.',
      modelSelectedTitle: 'ເລືອກໂມເດລແລ້ວ',
      terminalBackend: {
        sectionTitle: 'ແບັກເອນປະຕິບັດ',
        loading: 'ກຳລັງກວດສອບແບັກເອນປະຕິບັດ…',
        failedLoad: 'ບໍ່ສາມາດໂຫຼດແບັກເອນເທີມິນອລໄດ້',
        ready: 'ພ້ອມ',
        needsSetup: 'ຕ້ອງຕັ້ງຄ່າ',
        unavailable: 'ບໍ່ພ້ອມໃຊ້',
        inUse: 'ກຳລັງໃຊ້',
        selectedTitle: 'ເລືອກແບັກເອນແລ້ວ',
        needsSetupHint: 'ທ່ານສາມາດເລືອກແບັກເອນນີ້ໄດ້ແລ້ວ — ຄຳສັ່ງຈະລົ້ມເຫຼວຈົນກວ່າການຕັ້ງຄ່າຈະສຳເລັດ.',
        selectedMessage: backend => `ຄຳສັ່ງ Terminal ດຳເນີນການຜ່ານ ${backend}. ມີຜົນກັບເຊດຊັນໃໝ່.`,
        failedSelect: backend => `ເລືອກ ${backend} ບໍ່ສຳເລັດ`
      },
      savedMessage: key => `ອັບເດດ ${key} ແລ້ວ.`,
      removedMessage: key => `ລຶບ ${key} ແລ້ວ.`,
      failedSave: key => `ບັນທຶກ ${key} ບໍ່ສຳເລັດ`,
      failedRemove: key => `ລຶບ ${key} ບໍ່ສຳເລັດ`,
      failedReveal: key => `ສະແດງ ${key} ບໍ່ສຳເລັດ`,
      removeConfirm: key => `ລຶບ ${key} ອອກຈາກ .env ຫຼື?`,
      selectedMessage: provider => `${provider} ເປີດໃຊ້ງານແລ້ວ.`,
      failedSelect: provider => `ເລືອກ ${provider} ບໍ່ສຳເລັດ`,
      openamerAuthNeededMessage: provider =>
        `${provider} ຖືກບັນທຶກແລ້ວ ແຕ່ຈະບໍ່ເປີດໃຊ້ຈົນກວ່າທ່ານຈະເຂົ້າສູ່ລະບົບ OpenAmer Portal.`,
      postSetupHint: step => `Backend ນີ້ຕ້ອງຕິດຕັ້ງຄັ້ງດຽວ (${step}). ເຮັດວຽກໃນເຄື່ອງນີ້ — ອາດໃຊ້ເວລາສອງສາມນາທີ.`,
      postSetupCompleteMessage: step => `ຕິດຕັ້ງ ${step} ແລ້ວ.`,
      postSetupErrorMessage: step => `ກວດສອບບັນທຶກ ${step}.`,
      postSetupFailed: step => `ການຕິດຕັ້ງ ${step} ລົ້ມເຫຼວ`,
      webSearchActive: backend => `ຄົ້ນຫາ: ${backend}`,
      webExtractActive: backend => `ແຍກໄຟລ໌: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ຈັດການເວັບ ${capability} ແລ້ວ.`,
      failedSelectCapability: provider => `ຕັ້ງຄ່າ ${provider} ບໍ່ສຳເລັດ`,
      modelCount: count => `ໂມເດລ ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ມີຜົນກັບເຊດຊັນໃໝ່.`,
      failedSelectModel: model => `ເລືອກ ${model} ບໍ່ສຳເລັດ`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'ຈຸດປາຍທາງກຳນດາວ',
      delete: 'ລຶບຈຸດປາຍທາງ',
      emptyTitle: 'ບໍ່ມີຈຸດປາຍທາງກຳນດາວ',
      emptyDesc: 'ເພີ່ມຈຸດປາຍທາງທີ່ຮອງຮັບ OpenAI ຢູ່ດ້າງລຸ່ມນີ້.',
      providerId: 'ID ຜູ້ໃຫ້ບໍລິການ',
      endpointUrl: 'URL ຂອງຈຸດປາຍທາງ',
      defaultModel: 'ໂມເດລຄ່າປະສິດ',
      apiKey: 'ກຳດັງ API',
      useForNewChats: 'ໃຊ້ສຳລັບການສົນທະນາໃໝ່',
      discover: 'ຄົ້ນພົບໂມເດລ',
      newEndpoint: 'ຈຸດໃຫ້ໃໝ່'
    },
    computerUse: {
      checking: 'ກຳລັງກວດສອບສະຖານການໃຊ້ຄອມພິວເຕີ…',
      installHint: 'ຕິດຕັ້ງ cua-driver backend ຂ້າງລຸ່ມເພື່ອຄວບຄຸມຄອມພິວເຕີນີ້.',
      screenRecording: 'ການບັນທຶກຫນ້າຈອ',
      driverHealth: 'ສຸຂະສະພາບຂອງ driver',
      ready: 'ການໃຊ້ຄອມພິວເຕີພ້ອມແລ້ວ. ຂໍໃຫ້ agent ຈັບເຄຣານແອັບແລະຄລິກລຸ່ມ.'
    },
    uninstall: {
      dangerZone: 'ເຂດອັນຕະລານ',
      confirm: 'ຢືນຢັນການຖອດຖຸດ',
      action: 'ຖອດຖຸດ OpenAmer',
      guiTitle: 'ຖອດຖຸດ Chat GUI ເທົ່ານັ້ນ',
      guiDesc: 'ຖອດເອັບເດັສທັບນີ້. agent OpenAmer, config ແລະ chats ຂອງທ່ານຈະຢູ່ທັງໝົດ.',
      guiConsequence: 'Chat GUI ເດັສທັບ (ເອັບນີ້ແລະຂໍ້ມູນຂອງມັນ)',
      liteTitle: 'ຖອດຖຸດ GUI + agent, ເກັບຂໍ້ມູນຂອງຂ້ອຍ',
      liteDesc: 'ຖອດເອັບແລະ agent OpenAmer, ແຕ່ເກັບ config, chats ແລະ secrets ໄວ້ສຳລັບການຕິດຕັ້ງໃໝ່ໃນອະນາດ.',
      liteConsequence: 'Chat GUI ແລະ agent OpenAmer (config, chats ແລະ secrets ຈະຖືກເກັບໄວ້)',
      fullTitle: 'ຖອດຖຸດທັງໝົດ',
      fullDesc: 'ຖອດເອັບ, agent ແລະຂໍ້ມູນຜູ້ໃຊ້ທັງໝົດ - config, chats, ວຽກທີ່ຕັ້ງໄວ້, secrets, logs.',
      fullConsequence: 'ທັງໝົດ - Chat GUI, agent OpenAmer ແລະ config, chats, secrets ແລະ logs ທັງໝົດຂອງທ່ານ'
    },
    billingUi: {
      threshold: 'ລະດັບຂີ່ນ',
      thresholdAria: 'ລະດັບຂີ່ນຕື່ມອັດຕະໂນມັດ',
      reloadTo: 'ໂຫລດໃໝ່ເປັນ',
      reloadToAria: 'ຈຳນວນໂຫລດໃໝ່ຂອງການຕື່ມອັດຕະໂນມັດ',
      turnOffQuestion: 'ປິດການຕື່ມອັດຕະໂນມັດບໍ?',
      turnOff: 'ປິດ',
      disable: 'ປິດໃຊ້ງານ',
      openVerification: 'ເປີດໜ້າຢືນຢັນ',
      dismiss: 'ປິດ',
      waiting: 'ກຳລັງລໍຖ້າລິ້ງຢືນຢັນ…',
      verifyToContinue: 'ຢືນຢັນເພື່ອສືບຕໍ່',
      openPortal: 'ເປີດພອະເວັດ',
      currentPlan: 'ແຜນປັດຈຸບັນ',
      scheduled: 'ກຳນົດເວລາ',
      downgrade: 'ປົດລຸດ',
      backToBilling: 'ກັບໄປໜ້າການຊຳລະເງິນ',
      plans: 'ແຜນ',
      noPlans: 'ບໍ່ມີແຜນໃດທີ່ສາມາດປ່ຽນໄດ້ໃນຕອນນີ້.',
      tryAgain: 'ລອງໃໝ່'
    },
    memoryProvider: {
      loadFailed: error => `ການໂຫຼດການຕັ້ງຄ່າຜູ້ໃຫ້ບໍລິການຄວາມຈຳລົ້ມເຫຼວ: ${error}`,
      retry: 'ລອງໃໝ່',
      loading: 'ກຳລັງໂຫຼດການຕັ້ງຄ່າຜູ້ໃຫ້ຄວາມຈຳ...',
      settingsTitle: label => `ການຕັ້ງຄ່າ ${label}`,
      pillSet: label => `${label} ຕັ້ງແລ້ວ`,
      pillUnset: label => `${label} ຍັງບໍ່ໄດ້ຕັ້ງ`,
      fullConfig: 'ການຕັ້ງຄ່າເຕັມ…'
    }
  },
  skills: {
    skillArchivedTitle: 'ທັກສະຖືກເກັບຄັງ',
    skillArchivedMessage: 'ສາມາດຟື້ນຟູໄດ້ຜ່ານ openamer curator restore.',
    hub: {
      searchPlaceholder: 'ຄົ້ນຫາໃນສູນທັກສະ',
      search: 'ຄົ້ນຫາ',
      searching: 'ກຳລັງຄົ້ນຫາ...',
      connectingHubs: 'ກຳລັງເຊື່ອມຕໍ່ກັບສູນທັກສະ...',
      connectedHubs: 'ສູນທີ່ເຊື່ອມຕໍ່ແລ້ວ:',
      featured: 'ທັກສະເດັ່ນ',
      landingHint: 'ຄົ້ນຫາໃນສູນເພື່ອເບິ່ງທັກສະທີ່ຕິດຕັ້ງໄດ້ຈາກ index ທາງການ, GitHub ແລະແຫຼ່ງຊຸມຊົນ.',
      noResults: 'ບໍ່ພົບທັກສະທີ່ກົງກັນໃນສູນ.',
      installed: 'ຕິດຕັ້ງແລ້ວ',
      install: 'ຕິດຕັ້ງ',
      installing: 'ກຳລັງຕິດຕັ້ງ...',
      uninstall: 'ຖອນຕິດຕັ້ງ',
      uninstalling: 'ກຳລັງຖອນຕິດຕັ້ງ...',
      updateAll: 'ອັບເດດທີ່ຕິດຕັ້ງແລ້ວ',
      updating: 'ກຳລັງອັບເດດ...',
      preview: 'ເບິ່ງຕົວຢ່າງ',
      scan: 'ສະແກນ',
      scanning: 'ກຳລັງສະແກນ...',
      close: 'ປິດ',
      files: 'ໄຟລ໌',
      noReadme: 'ທັກສະນີ້ບໍ່ມີຕົວຢ່າງ SKILL.md.',
      trust: {
        builtin: 'ມາພ້ອມລະບົບ',
        trusted: 'ໄດ້ຮັບຄວາມໄວ້ວາງໃຈ',
        community: 'ຊຸມຊົນ'
      },
      verdictSafe: 'ປອດໄພ',
      verdictCaution: 'ລະວັງ',
      verdictDangerous: 'ອັນຕະລາຍ',
      policyAllow: 'ອະນຸຍາດໃຫ້ຕິດຕັ້ງ',
      policyAsk: 'ກວດເບິ່ງກ່ອນຕິດຕັ້ງ',
      policyBlock: 'ການຕິດຕັ້ງຖືກບລັອກໂດຍນະໂຍບາຍ',
      noFindings: 'ບໍ່ພົບບັນຫາຄວາມປອດໄພ.',
      updateStarted: 'ກຳລັງອັບເດດທັກສະທີ່ຕິດຕັ້ງ...',
      actionFailed: 'ການດຳເນີນການທັກສະລົ້ມແຫຼວ',
      actionLog: 'ບັນທຶກການດຳເນີນການ',
      loadFailed: 'ໂຫຼດສູນທັກສະບໍ່ສຳເລັດ',
      previewFailed: 'ການເບິ່ງຕົວຢ່າງທັກສະລົ້ມແຫຼວ',
      scanFailed: 'ການສະແກນຄວາມປອດໄພລົ້ມແຫຼວ',
      searchFailed: 'ການຄົ້ນຫາໃນສູນລົ້ມແຫຼວ',
      resultCount: (count, ms) => `ຜົນລັດ ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ໝົດເວລາ: ${sources}`,
      findings: count => `ການຄົ້ນພົບ ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `ກຳລັງຕິດຕັ້ງ ${name}...`,
      uninstallStarted: name => `ກຳລັງຖອນການຕິດຕັ້ງ ${name}...`
    },
    tabSkills: 'ທັກສະ',
    tabToolsets: 'ເຄື່ອງມື',
    tabHub: 'ເບິ່ງ Hub',
    all: 'ທັງໝົດ',
    searchSkills: 'ຄົ້ນຫາທັກສະ...',
    searchToolsets: 'ຄົ້ນຫາເຄື່ອງມື...',
    refresh: 'ໂຫຼດທັກສະຄືນໃໝ່',
    refreshing: 'ກຳລັງໂຫຼດທັກສະຄືນໃໝ່',
    loading: 'ກຳລັງໂຫຼດຄວາມສາມາດ...',
    noSkillsTitle: 'ບໍ່ພົບທັກສະ',
    noSkillsDesc: 'ລອງຄົ້ນຫາແບບກວ້າງຂຶ້ນ ຫຼື ໝວດໝູ່ອື່ນ.',
    noToolsetsTitle: 'ບໍ່ພົບຊຸດເຄື່ອງມື',
    noToolsetsDesc: 'ລອງຄຳຄົ້ນຫາທີ່ກວ້າງຂຶ້ນ.',
    noDescription: 'ບໍ່ມີຄຳອະທິບາຍ.',
    configured: 'ຕັ້ງຄ່າແລ້ວ',
    needsKeys: 'ຕ້ອງການກະແຈ',
    visionModelHint:
      'ການເບິ່ງເຫັນໃຊ້ການຕັ້ງຄ່າໂມເດລຊ່ວຍຂອງທ່ານ — ໂມເດລທີ່ຮອງຮັບຮູບພາບຈະຖືກເລືອກຢູ່ທີ່ນັ້ນ, ບໍ່ແມ່ນຕໍ່ຜູ້ໃຫ້ບໍລິການຢູ່ນີ້.',
    visionModelLink: 'ເລືອກໂມເດລການເບິ່ງເຫັນໃນ ການຕັ້ງຄ່າ → ໂມເດລ',
    skillsLoadFailed: 'ໂຫຼດທັກສະບໍ່ສຳເລັດ',
    toolsetsRefreshFailed: 'ຣີເຟຣຊຊຸດເຄື່ອງມືບໍ່ສຳເລັດ',
    skillEnabled: 'ເປີດໃຊ້ທັກສະແລ້ວ',
    skillDisabled: 'ປິດໃຊ້ທັກສະແລ້ວ',
    toolsetEnabled: 'ເປີດໃຊ້ຊຸດເຄື່ອງມືແລ້ວ',
    toolsetDisabled: 'ປິດໃຊ້ຊຸດເຄື່ອງມືແລ້ວ',
    sortMostUsed: 'ໃຊ້ຫຼາຍທີ່ສຸດ',
    sortMostUsedDesc: '↓ ໃຊ້ຫຼາຍທີ່ສຸດ',
    sortLeastUsedAsc: '↑ ໃຊ້ໜ້ອຍທີ່ສຸດ',
    enableAll: 'ເປີດໃຊ້ທັງໝົດ',
    disableAll: 'ປິດໃຊ້ທັງໝົດ',
    disableUnused: 'ປິດໃຊ້ອັນທີ່ບໍ່ໄດ້ໃຊ້',
    bulkNoChange: 'ບໍ່ມີຫຍັງຕ້ອງປ່ຽນ.',
    provenance: {
      agent: 'ຮຽນຮູ້ແລ້ວ',
      bundled: 'ມີໃນຕົວ',
      hub: 'ສູນລວມ'
    },
    changesApplyNewSessions: 'ການປ່ຽນແປງຈະນຳໃຊ້ກັບເຊສຊັນໃໝ່.',
    skillUpdated: 'ອັບເດດທັກສະແລ້ວ',
    edit: 'ແກ້ໄຂ',
    archive: 'ຄັງເກັບ',
    sortAlpha: 'ກ–ຮ',
    tabMcp: 'ເອັມຊີພີ',
    toolsetsEnabled: (enabled, total) => `ເປີດໃຊ້ຊຸດເຄື່ອງມື ${enabled}/${total}`,
    configureToolset: label => `ກຳນົດຄ່າ ${label}`,
    toggleToolset: label => `ປ່ຽນໂໝດຊຸດເຄື່ອງມື ${label}`,
    appliesToNewSessions: name => `${name} ມີຜົນກັບເຊດຊັນໃໝ່.`,
    failedToUpdate: name => `ອັບເດດ ${name} ບໍ່ສຳເລັດ`,
    bulkUpdated: count => `ອັບເດດ ${count} ${count === 1 ? 'item' : 'items'} ສຳລັບເຊດຊັນໃໝ່ແລ້ວ.`,
    usageCount: count => `ໃຊ້ໄປ ${count} ຄັ້ງ`,
    emptyNoneFound: noun => `ບໍ່ພົບ ${noun}`,
    emptyNothingMatches: query => `ບໍ່ມີສິ່ງໃດກົງກັບ “${query}”.`,
    emptyNoneAvailable: noun => `ຍັງບໍ່ມີ ${noun} ທີ່ສາມາດໃຊ້ໄດ້.`,
    tabPlugins: 'ປລັກອິນ',
    searchPlugins: 'ຄົ້ນຫາປລັກອິນ...',
    pluginsCount: n => `${n} ປລັກອິນ`,
    pluginsEmptyTitle: 'ບໍ່ພົບປລັກອິນ',
    pluginsEmptyDesc: 'ຕິດຕັ້ງຈາກ Git repository ດ້ານເທິງ — ປລັກອິນຂອງ agent ຈະບໍ່ເຮັດວຽກຈົນກວ່າຈະຖືກເປີດໃຊ້.',
    pluginsNoMatch: 'ບໍ່ມີປລັກອິນໃດທີ່ກົງກັບການຄົ້ນຫານີ້',
    pluginsLoadFailed: 'ບໍ່ສາມາດໂຫຼດປລັກອິນໄດ້',
    pluginsInstall: 'ຕິດຕັ້ງ',
    pluginsInstallOk: name => `ຕິດຕັ້ງປລັກອິນ "${name}" ແລ້ວ`,
    pluginsInstallFailed: 'ການຕິດຕັ້ງລົ້ມເຫຼວ',
    pluginsInstallPlaceholder: 'ເຈົ້າຂອງ/repo ຫຼື https://github.com/owner/repo',
    pluginsRescan: 'ສະແກນຄືນ',
    pluginsRescanFailed: 'ການສະແກນຄືນລົ້ມເຫຼວ',
    pluginsStatusDisabled: 'ປິດໃຊ້ງານ',
    pluginsStatusEnabled: 'ເປີດໃຊ້ງານ',
    pluginsSearchFailed: 'ການຄົ້ນຫາ GitHub ລົ້ມເຫຼວ',
    pluginsDiscoverAction: query => `ຄົ້ນຫາ "${query}" ໃນ GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repository ທີ່ມີການໝາຍ openamer-plugin ໃນ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `ບໍ່ພົບຫຍັງໃນ GitHub ສຳລັບ "${query}" — ການຄົ້ນຫາຈະພົບພຽງແຕ່ repository ທີ່ມີຫົວຂໍ້ openamer-plugin ເທົ່ານັ້ນ, ແລະ ການຄົ້ນຫາ GitHub ໂດຍບໍ່ມີການຢືນຢັນຕົວຕົນຈະຖືກຈຳກັດຈຳນວນຄັ້ງ. ກະລຸນາຕິດຕັ້ງໂດຍໃຊ້ owner/repo ທີ່ຖືກຕ້ອງດ້ານເທິງແທນ.`,
    pluginsStatusInactive: 'ບໍ່ມີການເຄື່ອນໄຫວ',
    pluginsToggleFailed: 'ບໍ່ສາມາດປ່ຽນສະຖານະຂອງປລັກອິນໄດ້'
  },
  starmap: {
    title: 'ກຣາຟຄວາມຈຳ',
    close: 'ປິດກຣາຟຄວາມຈຳ',
    refresh: 'ໂຫຼດໃໝ່',
    memory: 'ຄວາມຈຳ',
    filterAll: 'ທັງໝົດ',
    filterUsed: 'ໃຊ້ແລ້ວ',
    filterLearned: 'ຮຽນຮູ້ແລ້ວ',
    viewGraph: 'ກຣາຟ',
    loadFailed: 'ບໍ່ສາມາດໂຫຼດກຣາຟຄວາມຈຳໄດ້',
    loading: 'ກຳລັງໂຫຼດ…',
    emptyTitle: 'ຍັງບໍ່ມີສິ່ງທີ່ຮຽນຮູ້',
    emptyDesc: 'ເມື່ອ OpenAmer ສ້າງທັກສະ ແລະ ຄວາມຈຳສຳລັບວຽກຂອງທ່ານ ພວກມັນຈະປາກົດຢູ່ນີ້.',
    share: 'ແບ່ງປັນແຜນຜັງ',
    shareHint:
      'ຄັດລອກໂຄດເພື່ອແບ່ງປັນແຜນຜັງນີ້ ຫຼື ວາງໂຄດເພື່ອໂຫຼດ. ມັນລວມສະເພາະການຈັດວາງ ບໍ່ລວມຄວາມຈຳ ຫຼື ຂໍ້ຄວາມທັກສະຂອງທ່ານ.',
    shareTitle: 'ນຳເຂົ້າ / ສົ່ງອອກແຜນຜັງ',
    sharePlaceholder: 'ວາງໂຄດແຜນຜັງ…',
    copy: 'ຄັດລອກໂຄດແຜນຜັງ',
    copied: 'ຄັດລອກແລ້ວ!',
    importMap: 'ນຳເຂົ້າແຜນຜັງ',
    importBtn: 'ໂຫຼດ',
    importEmpty: 'ວາງລະຫັດແຜນທີ່ເພື່ອໂຫຼດມັນ.',
    importedBadge: 'ແຜນທີ່ທີ່ນຳເຂົ້າ',
    resetToMine: 'ກັບໄປແຜນທີ່ຂອງຂ້ອຍ',
    subtitle: (nodes, clusters) => `ທັກສະ ${nodes} ໃນ ${clusters} ໝວດໝູ່`,
    importSuccess: nodes => `ໂຫຼດແຜນທີ່ທີ່ມີ ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'ປິດຕົວແທນ',
    title: 'ສ້າງຕົ້ນໄມ້',
    subtitle: 'ການເຄື່ອນໄຫວສົດຂອງຕົວແທນຍ່ອຍໃນຮອບນີ້.',
    emptyTitle: 'ບໍ່ມີຕົວແທນຍ່ອຍສົດ',
    emptyDesc: 'ເມື່ອຮອບໜຶ່ງມອບໝາຍວຽກ, ຕົວແທນລູກຈະສົ່ງຄວາມຄືບໜ້າແບບສົດໆຢູ່ນີ້.',
    running: 'ກຳລັງແລ່ນ',
    failed: 'ລົ້ມເຫຼວ',
    done: 'ສຳເລັດ',
    streaming: 'ກຳລັງສະຕຣີມ',
    files: 'ໄຟລ໌',
    ageNow: 'ຕອນນີ້',
    moreFiles: count => `+ອີກ ${count} ໄຟລ໌`,
    delegation: index => `ການມອບໝາຍ ${index}`,
    workers: count => `ພະນັກງານ ${count}`,
    workersActive: count => `ໃຊ້ງານຢູ່ ${count}`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `ໃຊ້ງານຢູ່ ${count}`,
    failedCount: count => `${count} ລົ້ມເຫຼວ`,
    toolsCount: count => `ເຄື່ອງມື ${count}`,
    filesCount: count => `${count} ໄຟລ໌`,
    updatedAgo: age => `ອັບເດດແລ້ວ ${age}`,
    ageSeconds: seconds => `${seconds} ວິນາທີກ່ອນ`,
    ageMinutes: minutes => `${minutes} ນາທີກ່ອນ`,
    ageHours: hours => `${hours} ຊົ່ວໂມງກ່ອນ`,
    ageDays: days => `${days} ວັນກ່ອນ`,
    durationSeconds: seconds => `${seconds} ວິນາທີ`,
    durationMinutes: (minutes, seconds) => `${minutes} ນາທີ ${seconds} ວິນາທີ`,
    tokens: value => `${value} ໂຕເຄັນ`
  },
  commandCenter: {
    close: 'ປິດສູນຄຳສັ່ງ',
    paletteTitle: 'ພາເລດຄຳສັ່ງ',
    back: 'ກັບ',
    searchPlaceholder: 'ຄົ້ນຫາເຊສຊັນ, ມຸມມອງ ແລະ ການກະທຳ',
    goTo: 'ໄປທີ່',
    goToSession: 'ໄປທີ່ເຊສຊັນ',
    branches: 'ສາຂາ',
    commands: 'ຄຳສັ່ງ',
    commandCenter: 'ສູນຄຳສັ່ງ',
    appearance: 'ຮູບລັກສະນະ',
    settings: 'ການຕັ້ງຄ່າ',
    changeTheme: 'ປ່ຽນທີມ',
    changeColorMode: 'ປ່ຽນໂໝດສີ…',
    pets: {
      title: 'ສັດລ້ຽງ',
      placeholder: 'ຄົ້ນຫາສັດລ້ຽງ…',
      loading: 'ກຳລັງໂຫຼດຄັງຮູບ petdex…',
      error: 'ບໍ່ສາມາດເຂົ້າເຖິງຄັງຮູບ petdex ໄດ້.',
      staleBackend: 'ຣີສະຕາດ OpenAmer ເພື່ອໃຊ້ສັດລ້ຽງ — ລະບົບເບື້ອງຫຼັງເກົ່າກວ່າຄຸນສົມບັດນີ້.',
      empty: 'ບໍ່ມີສັດລ້ຽງທີ່ກົງກັນ.',
      turnOff: 'ປິດ',
      turnOn: 'ເປີດ',
      installed: 'ຕິດຕັ້ງແລ້ວ',
      generatedTag: 'ສ້າງແລ້ວ',
      adoptFailed: 'ບໍ່ສາມາດຮັບລ້ຽງສັດນັ້ນໄດ້.',
      toggleFailed: 'ບໍ່ສາມາດເປີດ/ປິດສັດລ້ຽງໄດ້.',
      noneAvailable: 'ບໍ່ມີສັດລ້ຽງ — ເລືອກໜຶ່ງລຸ່ມນີ້ເພື່ອຕິດຕັ້ງ.'
    },
    generatePet: {
      title: 'ສ້າງສັດລ້ຽງ',
      placeholder: 'ອະທິບາຍສັດລ້ຽງເພື່ອສ້າງ…',
      promptHint: 'ພິມຄຳອະທິບາຍ, ແລ້ວກົດ Enter ເພື່ອຮ່າງຮູບແບບສີ່ແບບ.',
      readyHint: 'ກົດ Enter ເພື່ອຮ່າງສີ່ຮູບແບບຈາກຄຳອະທິບາຍຂອງທ່ານ.',
      generate: 'ສ້າງ',
      generating: 'ກຳລັງສ້າງ…',
      retry: 'ລອງໃໝ່',
      hatch: 'ຟັກ',
      spawning: 'ກຳລັງເກີດ…',
      hatching: 'ກຳລັງຟັກສັດລ້ຽງຂອງທ່ານ…',
      hatchingSub: 'ກຳລັງເຮັດໃຫ້ມັນມີຊີວິດ…',
      hatched: 'ມັນຟັກອອກແລ້ວ!',
      hatchComposing: 'ກຳລັງປະກອບມັນ…',
      hatchSaving: 'ໃກ້ຈະແລ້ວ…',
      namePlaceholder: 'ຕັ້ງຊື່ສັດລ້ຽງຂອງທ່ານ',
      staleBackend: 'ອັບເດດ OpenAmer ເພື່ອສ້າງສັດລ້ຽງ.',
      backgroundHint: 'ທ່ານສາມາດປິດອັນນີ້ໄດ້ — OpenAmer ຈະແຈ້ງໃຫ້ທ່ານຮູ້ເມື່ອສຳເລັດ.',
      slowProviderHint: 'ອາດໃຊ້ເວລາຫຼາຍນາທີ',
      remix: 'ປັບແຕ່ງໃໝ່',
      remixConfirmTitle: 'ປັບແຕ່ງຮູບແບບນີ້ໃໝ່?',
      remixConfirmBody: 'ການນີ້ຈະສ້າງຊຸດຮ່າງໃໝ່ໂດຍໃຊ້ອັນນີ້ເປັນຈຸດເລີ່ມຕົ້ນ. ອາດໃຊ້ເວລາຫຼາຍນາທີ.',
      genericError: 'ການສ້າງລົ້ມເຫຼວ — ລອງອີກຄັ້ງ ຫຼື ເລືອກຂໍ້ສະເໜີ.',
      referenceImageTooLarge: 'ຮູບອ້າງອີງໃຫຍ່ເກີນໄປ. ໃຊ້ຮູບທີ່ນ້ອຍກວ່າ 16 MB.',
      referenceImageInvalid: 'ບໍ່ສາມາດອ່ານຮູບອ້າງອີງນັ້ນໄດ້. ລອງໃຊ້ PNG, JPG, WebP ຫຼື GIF.',
      adopt: 'ຮັບເອົາ',
      startOver: 'ເລີ່ມໃໝ່',
      hatchRow: (_state, done, total) => `ກຳລັງຮ່າງເຟຣມ ${done} ຈາກ ${total}…`
    },
    installTheme: {
      title: 'ຕິດຕັ້ງຮູບແບບ…',
      pageTitle: 'ຕິດຕັ້ງຮູບແບບ',
      placeholder: 'ຄົ້ນຫາໃນ VS Code Marketplace...',
      loading: 'ກຳລັງຄົ້ນຫາ Marketplace...',
      error: 'ບໍ່ສາມາດເຂົ້າເຖິງ Marketplace ໄດ້.',
      empty: 'ບໍ່ພົບຮູບແບບທີ່ກົງກັນ.',
      install: 'ຕິດຕັ້ງ',
      installing: 'ກຳລັງຕິດຕັ້ງ...',
      installed: 'ຕິດຕັ້ງແລ້ວ',
      installs: count => `ຕິດຕັ້ງ ${count} ຄັ້ງ`
    },
    settingsFields: 'ຊ່ອງຂໍ້ມູນການຕັ້ງຄ່າ',
    mcpServers: 'ເຊີບເວີ MCP',
    archivedChats: 'ແຊັດທີ່ເກັບໄວ້',
    sections: {
      maintenance: 'ການບຳລຸງຮັກສາ',
      sessions: 'ເຊສຊັນ',
      system: 'ລະບົບ',
      usage: 'ການນຳໃຊ້'
    },
    sectionDescriptions: {
      maintenance: 'ຂໍ້ມູນການວິນິດໄສ, ການສຳຮອງ, ຜູ້ດູແລ ແລະ ຂໍ້ມູນຄວາມຈຳ',
      sessions: 'ຄົ້ນຫາ ແລະ ຈັດການເຊສຊັນ',
      system: 'ສະຖານະ, ບັນທຶກ ແລະ ການດຳເນີນການລະບົບ',
      usage: 'ໂທເຄັນ, ຄ່າໃຊ້ຈ່າຍ ແລະ ການເຄື່ອນໄຫວທັກສະຕາມເວລາ'
    },
    nav: {
      newChat: {
        title: 'ເຊສຊັນໃໝ່',
        detail: 'ເລີ່ມເຊສຊັນໃໝ່'
      },
      settings: {
        title: 'ການຕັ້ງຄ່າ',
        detail: 'ຕັ້ງຄ່າ OpenAmer ເດສທັອບ'
      },
      skills: {
        title: 'ຄວາມສາມາດ',
        detail: 'ທັກສະ, ເຄື່ອງມື ແລະ ເຊີບເວີ MCP'
      },
      messaging: {
        title: 'ການສົ່ງຂໍ້ຄວາມ',
        detail: 'ຕັ້ງຄ່າ Telegram, Slack, Discord ແລະ ອື່ນໆ'
      },
      artifacts: {
        title: 'ອາຕິແຟັກ',
        detail: 'ເບິ່ງຜົນລັບທີ່ສ້າງຂຶ້ນ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ແຜງເຊສຊັນ',
        detail: 'ຄົ້ນຫາ, ປັກໝຸດ ແລະ ຈັດການເຊສຊັນ'
      },
      system: {
        title: 'ແຜງລະບົບ',
        detail: 'ສະຖານະເກດເວ, ບັນທຶກ, ເລີ່ມໃໝ່/ອັບເດດ'
      },
      usage: {
        title: 'ແຜງການໃຊ້',
        detail: 'ໂທເຄັນ, ຄ່າໃຊ້ຈ່າຍ, ແລະ ກິດຈະກຳທັກສະ'
      }
    },
    providerNavigate: 'ນຳທາງ',
    providerSessions: 'ເຊສຊັນ',
    refresh: 'ໂຫຼດຄືນໃໝ່',
    refreshing: 'ກຳລັງໂຫຼດຄືນໃໝ່...',
    noResults: 'ບໍ່ພົບຜົນທີ່ກົງກັນ.',
    pinSession: 'ປັກໝຸດເຊສຊັນ',
    unpinSession: 'ຖອນປັກໝຸດເຊສຊັນ',
    exportSession: 'ສົ່ງອອກເຊສຊັນ',
    deleteSession: 'ລຶບເຊສຊັນ',
    noSessions: 'ຍັງບໍ່ມີເຊສຊັນ.',
    gatewayRunning: 'ປະຕູສົ່ງຂໍ້ຄວາມກຳລັງເຮັດວຽກ',
    gatewayStopped: 'ປະຕູສົ່ງຂໍ້ຄວາມຢຸດແລ້ວ',
    restartGateway: 'ຣີສະຕາດປະຕູ',
    gatewayRestartFailed: 'ການຣີສະຕາດປະຕູລົ້ມເຫຼວ.',
    updateOpenAmer: 'ອັບເດດ OpenAmer',
    actionRunning: 'ກຳລັງເຮັດວຽກ',
    actionDone: 'ສຳເລັດ',
    actionFailed: 'ລົ້ມເຫຼວ',
    actionStartedWaiting: 'ການດຳເນີນການເລີ່ມແລ້ວ, ກຳລັງລໍຖ້າສະຖານະ...',
    loadingStatus: 'ກຳລັງໂຫຼດສະຖານະ...',
    recentLogs: 'ບັນທຶກລ່າສຸດ',
    noLogs: 'ຍັງບໍ່ມີບັນທຶກຖືກໂຫຼດ.',
    statSessions: 'ເຊສຊັນ',
    statApiCalls: 'ການເອີ້ນ API',
    statTokens: 'ໂທເຄັນເຂົ້າ/ອອກ',
    statCost: 'ຄ່າໃຊ້ຈ່າຍປະມານ',
    loadingUsage: 'ກຳລັງໂຫຼດການໃຊ້ງານ...',
    retry: 'ລອງໃໝ່',
    dailyTokens: 'ໂທເຄັນປະຈຳວັນ',
    input: 'ຂາເຂົ້າ',
    output: 'ຂາອອກ',
    noDailyActivity: 'ບໍ່ມີການເຄື່ອນໄຫວປະຈຳວັນ.',
    topModels: 'ໂມເດວຍອດນິຍົມ',
    noModelUsage: 'ຍັງບໍ່ມີການໃຊ້ໂມເດວ.',
    topSkills: 'ທັກສະຍອດນິຍົມ',
    noSkillActivity: 'ຍັງບໍ່ມີການເຄື່ອນໄຫວທັກສະ.',
    logFile: 'ໄຟລ໌ບັນທຶກ',
    logLevel: 'ລະດັບ',
    logSearchPlaceholder: 'ກັ່ນຕອງແຖວບັນທຶກ...',
    maintenance: {
      runOps: 'ການວິນິດໄສ',
      doctor: 'ເລີ່ມກວດສຸຂະພາບ',
      doctorDesc: 'ກວດສຸຂະພາບການຕິດຕັ້ງ, ການຕັ້ງຄ່າ, ແລະ ຜູ້ໃຫ້ບໍລິການ',
      securityAudit: 'ການກວດສອບຄວາມປອດໄພ',
      securityAuditDesc: 'ສະແກນການຕັ້ງຄ່າ ແລະ ທັກສະ ສຳລັບການຕັ້ງຄ່າທີ່ມີຄວາມສ່ຽງ',
      backup: 'ສ້າງສຳຮອງ',
      backupDesc: 'ບີບອັດການຕັ້ງຄ່າ, ຄວາມຈຳ, ທັກສະ, ແລະ ເຊສຊັນ',
      debugShare: 'ແບ່ງປັນການດີບັກ',
      debugShareDesc: 'ອັບໂຫຼດລາຍງານທີ່ປິດຂໍ້ມູນ + ບັນທຶກ, ຮັບລິ້ງທີ່ແບ່ງປັນໄດ້ (ລຶບອັດຕະໂນມັດໃນ 6 ຊົ່ວໂມງ)',
      debugShareRunning: 'ກຳລັງອັບໂຫຼດລາຍງານດີບັກ...',
      debugShareLinks: 'ລິ້ງແບ່ງປັນ',
      debugShareFailed: 'ການແບ່ງປັນດີບັກລົ້ມເຫຼວ',
      copyLink: 'ຄັດລອກລິ້ງ',
      linkCopied: 'ຄັດລອກລິ້ງແລ້ວ',
      curator: 'ຜູ້ຈັດການທັກສະ',
      curatorDesc: 'ການກວດສອບພາກຫຼັງທີ່ເກັບທັກສະທີ່ລ້າສະໄໝທີ່ເອເຈນສ້າງໄວ້',
      curatorPaused: 'ຢຸດຊົ່ວຄາວ',
      curatorActive: 'ເຄື່ອນໄຫວ',
      curatorDisabled: 'ປິດໃຊ້ງານ',
      curatorNeverRan: 'ບໍ່ເຄີຍລັນ',
      pause: 'ຢຸດຊົ່ວຄາວ',
      resume: 'ສືບຕໍ່',
      runNow: 'ລັນດຽວນີ້',
      memoryData: 'ຂໍ້ມູນຄວາມຈຳ',
      memoryDataDesc: 'ໄຟລ໌ຄວາມຈຳທີ່ມີໃນຕົວຖືກສັກເຂົ້າໃນທຸກເຊສຊັນ',
      builtinMemory: 'ມີໃນຕົວ',
      memoryFile: 'ຄວາມຈຳຂອງເອເຈນ (MEMORY.md)',
      userFile: 'ໂປຣໄຟລ໌ຜູ້ໃຊ້ (USER.md)',
      empty: 'ຫວ່າງເປົ່າ',
      resetMemory: 'ຣີເຊັດຄວາມຈຳ',
      resetUser: 'ຣີເຊັດໂປຣໄຟລ໌',
      resetAll: 'ຣີເຊັດທັງສອງ',
      resetFailed: 'ການຣີເຊັດຄວາມຈຳລົ້ມເຫຼວ',
      running: 'ກຳລັງລັນ...',
      viewLog: 'ບັນທຶກການກະທຳ',
      curatorLastRun: when => `ຊ່ວງເວລາລ່າສຸດ ${when}`,
      memoryProvider: name => `ຜູ້ໃຫ້ບໍລິການທີ່ໃຊ້ງານ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `ລຶບ ${target} ຫຼື ບໍ່? ການກະທຳນີ້ບໍ່ສາມາດຍ້ອນກັບຄືນໄດ້.`,
      resetDone: files => `ລຶບ ${files} ແລ້ວ.`,
      actionStarted: name => `${name} ເລີ່ມແລ້ວ — ກຳລັງຕິດຕາມລັອກ...`,
      actionFailed: name => `${name} ເລີ່ມຕົ້ນບໍ່ສຳເລັດ`
    },
    startInBranch: branch => `ການສົນທະນາໃໝ່ໃນ ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ເຊດຊັນທີ່ກຳລັງໃຊ້ງານ ${count}`,
    days: count => `${count} ວັນ`,
    actualCost: cost => `ຈິງ ${cost}`,
    noUsage: period => `ບໍ່ມີການນຳໃຊ້ໃນ ${period} ວັນຜ່ານມາ.`,
    actions: count => `${count} ການດຳເນີນການ`
  },
  messaging: {
    search: 'ຊອກຫາການສົ່ງຂໍ້ຄວາມ...',
    loading: 'ກຳລັງໂຫຼດແພລດຟອມສົ່ງຂໍ້ຄວາມ...',
    loadFailed: 'ໂຫຼດແພລດຟອມສົ່ງຂໍ້ຄວາມລົ້ມເຫຼວ',
    states: {
      connected: 'ເຊື່ອມຕໍ່ແລ້ວ',
      connecting: 'ກຳລັງເຊື່ອມຕໍ່',
      disabled: 'ປິດໃຊ້ງານ',
      fatal: 'ຂໍ້ຜິດພາດ',
      gateway_stopped: 'ເກດເວຂໍ້ຄວາມຢຸດແລ້ວ',
      not_configured: 'ຕ້ອງຕັ້ງຄ່າ',
      pending_restart: 'ຕ້ອງຣີສະຕາດ',
      retrying: 'ກຳລັງລອງໃໝ່',
      startup_failed: 'ເລີ່ມຕົ້ນລົ້ມເຫຼວ'
    },
    unknown: 'ບໍ່ຮູ້',
    hintPendingRestart: 'ຣີສະຕາດເກດເວຈາກແຖບສະຖານະເພື່ອໃຊ້ການປ່ຽນແປງນີ້.',
    hintGatewayStopped: 'ເລີ່ມເກດເວຈາກແຖບສະຖານະເພື່ອເຊື່ອມຕໍ່.',
    credentialsSet: 'ຕັ້ງຂໍ້ມູນຢືນຢັນແລ້ວ',
    needsSetup: 'ຕ້ອງຕັ້ງຄ່າ',
    gatewayStopped: 'ເກດເວຂໍ້ຄວາມຢຸດແລ້ວ',
    getCredentials: 'ຮັບຂໍ້ມູນຢືນຢັນຂອງທ່ານ',
    openSetupGuide: 'ເປີດຄູ່ມືຕັ້ງຄ່າ',
    required: 'ຈຳເປັນ',
    recommended: 'ແນະນຳ',
    noTokenNeeded: 'ແພລດຟອມນີ້ບໍ່ຕ້ອງການໂທເຄນຢູ່ນີ້. ໃຊ້ຄູ່ມືຕັ້ງຄ່າຂ້າງເທິງ ແລ້ວເປີດໃຊ້ງານຂ້າງລຸ່ມ.',
    enabled: 'ເປີດໃຊ້ງານ',
    disabled: 'ປິດໃຊ້',
    unsavedChanges: 'ການປ່ຽນແປງທີ່ຍັງບໍ່ໄດ້ບັນທຶກ',
    saving: 'ກຳລັງບັນທຶກ...',
    saveChanges: 'ບັນທຶກການປ່ຽນແປງ',
    saved: 'ບັນທຶກແລ້ວ',
    replaceValue: 'ແທນຄ່າປັດຈຸບັນ',
    openDocs: 'ເປີດເອກະສານ',
    restartToApply: 'ການປ່ຽນແປງນີ້ຈະມີຜົນຫຼັງຈາກຣີສະຕາດ gateway.',
    restartToReconnect: 'ຂໍ້ມູນເຂົ້າໃຊ້ໃໝ່ຈະມີຜົນຫຼັງຈາກຣີສະຕາດ gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ໂທເຄັນຂອງບອດ',
        help: 'ສ້າງບອດກັບ @BotFather ແລ້ວວາງໂທເຄັນທີ່ມັນໃຫ້.',
        placeholder: 'ວາງໂທເຄັນບອດ Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID ຜູ້ໃຊ້ Telegram ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ. ID ຕົວເລກແຍກດ້ວຍເຄື່ອງໝາຍຈຸດຈາກ @userinfobot. ຖ້າບໍ່ມີອັນນີ້ ໃຜກໍສາມາດ DM ບອດຂອງທ່ານໄດ້.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ພຣັອກຊີ',
        help: 'ຕ້ອງການສະເພາະໃນເຄືອຂ່າຍທີ່ Telegram ຖືກບລັອກ.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ໂທເຄັນຂອງບອດ',
        help: 'ສ້າງແອັບພລິເຄຊັນໃນ Discord Developer Portal, ເພີ່ມບອດ, ແລ້ວວາງໂທເຄັນຂອງມັນ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID ຜູ້ໃຊ້ Discord ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ. ID ຜູ້ໃຊ້ Discord ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ຮູບແບບການຕອບ',
        help: 'ທຳອິດ, ທັງໝົດ ຫຼື ປິດ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'ອະນຸຍາດຜູ້ໃຊ້ Discord ທັງໝົດ',
        help: 'ສຳລັບການພັດທະນາເທົ່ານັ້ນ. ເມື່ອເປັນຈິງ, ໃຜກໍສາມາດ DM bot ໄດ້ໂດຍບໍ່ຕ້ອງມີລາຍຊື່ອະນຸຍາດ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ຂອງຊ່ອງຫຼັກ',
        help: 'ຊ່ອງທີ່ bot ສົ່ງຂໍ້ຄວາມອັດຕະໂນມັດ (ຜົນ cron, ການເຕືອນ).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ຊື່ຊ່ອງຫຼັກ',
        help: 'ຊື່ສະແດງຂອງຊ່ອງຫຼັກໃນ log ແລະ ສະຖານະ'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'ອະນຸຍາດຜູ້ໃຊ້ iMessage ທັງໝົດ',
        help: 'ເມື່ອເປັນຈິງ, ຂ້າມລາຍຊື່ອະນຸຍາດ BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'ອະນຸຍາດຜູ້ໃຊ້ Mattermost ທັງໝົດ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ຊ່ອງຫຼັກ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'ອະນຸຍາດຜູ້ໃຊ້ QQ ທັງໝົດ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'ຊ່ອງຫຼັກ QQ',
        help: 'ຊ່ອງ ຫຼື ກຸ່ມເລີ່ມຕົ້ນສຳລັບການສົ່ງ cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'ຊື່ຊ່ອງຫຼັກ QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'ໂທເຄັນ bot Slack',
        help: 'ໃຊ້ໂທເຄັນ bot ຈາກ OAuth & Permissions ຫຼັງຈາກຕິດຕັ້ງແອັບ Slack ຂອງທ່ານ.',
        placeholder: 'ວາງໂທເຄັນ bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'ໂທເຄັນແອັບ Slack',
        help: 'ໃຊ້ໂທເຄັນລະດັບແອັບທີ່ຈຳເປັນສຳລັບ Socket Mode.',
        placeholder: 'ວາງໂທເຄັນແອັບ Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'ໝາຍເລກທີ່ລົງທະບຽນກັບບຣິດ signal-cli ຂອງທ່ານ.',
        label: 'ເບີໂທລະສັບ'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ຜູ້ໃຊ້ Signal ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ. ຕົວລະບຸ Signal ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ.'
      },
      WHATSAPP_ENABLED: {
        label: 'ເປີດໃຊ້ບຣິດ WhatsApp',
        help: 'ຕັ້ງອັດຕະໂນມັດໂດຍສະວິດດ້ານລຸ່ມ. ຢ່າປ່ຽນເວັ້ນເສຍແຕ່ທ່ານຮູ້ວ່າຕ້ອງການ.'
      },
      WHATSAPP_MODE: {
        label: 'ໂໝດບຣິດ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ຜູ້ໃຊ້ WhatsApp ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ. ເບີໂທ ຫຼື WhatsApp ID ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ໄອດີຜູ້ໃຊ້ Slack ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ: ໄອດີຜູ້ໃຊ້ Slack ທີ່ແຍກດ້ວຍເຄື່ອງໝາຍຈຸລາ.'
      },
      MATTERMOST_URL: {
        label: 'URL ເຊີບເວີ',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ໂທເຄັນບອດ'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ໄອດີຜູ້ໃຊ້ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ: ໄອດີຜູ້ໃຊ້ Mattermost ທີ່ແຍກດ້ວຍເຄື່ອງໝາຍຈຸລາ.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ເຊີບເວີຫຼັກ',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ໂທເຄັນການເຂົ້າເຖິງ'
      },
      MATRIX_USER_ID: {
        label: 'ໄອດີຜູ້ໃຊ້ບອດ',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID ຜູ້ໃຊ້ Matrix ທີ່ອະນຸຍາດ',
        help: 'ແນະນຳ. ID ຜູ້ໃຊ້ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ ໃນຮູບແບບ @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ບຣິດ Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ຂອງບຣິດ REST signal-cli ທີ່ກຳລັງແລ່ນຢູ່.'
      }
    },
    advanced: count => `ຂັ້ນສູງ (${count})`,
    clearField: key => `ລ້າງ ${key}`,
    enableAria: name => `ເປີດໃຊ້ ${name}`,
    disableAria: name => `ປິດໃຊ້ ${name}`,
    platformEnabled: name => `ເປີດໃຊ້ ${name} ແລ້ວ`,
    platformDisabled: name => `ປິດໃຊ້ ${name} ແລ້ວ`,
    setupSaved: name => `ບັນທຶກການຕັ້ງຄ່າ ${name} ແລ້ວ`,
    keyCleared: key => `ລ້າງ ${key} ແລ້ວ`,
    setupUpdated: name => `ອັບເດດການຕັ້ງຄ່າ ${name} ແລ້ວ.`,
    failedUpdate: name => `ອັບເດດ ${name} ບໍ່ສຳເລັດ`,
    failedSave: name => `ບັນທຶກ ${name} ບໍ່ສຳເລັດ`,
    failedClear: key => `ລ້າງ ${key} ບໍ່ສຳເລັດ`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ຄົ້ນຫາ webhooks...',
    loading: 'ກຳລັງໂຫຼດ webhooks...',
    loadFailed: 'ໂຫຼດ webhooks ລົ້ມເຫຼວ',
    hint: 'ການປ່ຽນແປງການສະໝັກຈະໂຫຼດຄືນອັດຕະໂນມັດເມື່ອຕົວຮັບເຮັດວຽກ. ການສະໝັກທີ່ປິດໃຊ້ຈະປະຕິເສດເຫດການທີ່ເຂົ້າມາ.',
    empty: 'ຍັງບໍ່ມີການສະໝັກ webhook.',
    disabledTitle: 'ຕົວຮັບ webhook ຖືກປິດໃຊ້',
    disabledBody:
      'webhooks ເປັນແພລັດຟອມເກດເວຂອງຕົນເອງ. ເປີດໃຊ້ຢູ່ນີ້ເພື່ອຮັບເຫດການ HTTP ທີ່ເຂົ້າມາ; ຊ່ອງທາງແຊັດຈະຕ້ອງການພຽງແຕ່ເມື່ອການສະໝັກສົ່ງໄປ Telegram, Discord, Slack ຫຼືຊ່ອງທາງອື່ນ.',
    enable: 'ເປີດໃຊ້ webhooks',
    enabling: 'ກຳລັງເປີດໃຊ້...',
    enableRow: 'ເປີດໃຊ້',
    disableRow: 'ປິດໃຊ້',
    delete: 'ລຶບ',
    deleting: 'ກຳລັງລຶບ...',
    deleted: 'ເວັບຮຸກຖືກລຶບແລ້ວ',
    deleteTitle: 'ລຶບເວັບຮຸກ',
    deleteDescPrefix: 'ການດຳເນີນການນີ້ຈະລຶບອອກຢ່າງຖາວອນ',
    deleteDescSuffix: '. ບໍ່ສາມາດຍົກເລີກໄດ້.',
    newSubscription: 'ການສະໝັກໃໝ່',
    restarting: 'ກຳລັງຣີສະຕາດເກດເວ...',
    restartNeeded: 'ເວັບຮຸກຖືກເປີດໃຊ້ແລ້ວ, ແຕ່ເກດເວຍັງຕ້ອງຣີສະຕາດກ່ອນທີ່ຕົວຮັບຈະອອນລາຍໄດ້.',
    restartGateway: 'ຣີສະຕາດເກດເວ',
    restartingGateway: 'ກຳລັງຣີສະຕາດ...',
    enabledRestarting: 'ເວັບຮຸກເປີດໃຊ້ແລ້ວ; ກຳລັງຣີສະຕາດເກດເວ...',
    all: '(ທັງໝົດ)',
    deliverOnly: 'ສົ່ງເທົ່ານັ້ນ',
    createdTitle: 'ສ້າງການສະໝັກແລ້ວ',
    createdSecretHint: 'ຄັດລອກຄວາມລັບຕອນນີ້ — ມັນຈະສະແດງພຽງຄັ້ງດຽວ.',
    webhookUrl: 'URL ເວັບຮຸກ',
    secretOnce: 'ຄວາມລັບ (ສະແດງຄັ້ງດຽວ)',
    done: 'ສຳເລັດ',
    fieldName: 'ຊື່',
    fieldNamePlaceholder: 'ຕົວຢ່າງ: github-push',
    deliverOptions: {
      github_comment: 'ຄຳເຫັນ GitHub',
      log: 'ບັນທຶກ',
      email: 'ອີເມວ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'ຄຳອະທິບາຍ',
    fieldDescriptionPlaceholder: 'ເວັບຮຸກນີ້ເຮັດຫຍັງ (ບໍ່ບັງຄັບ)',
    fieldEvents: 'ເຫດການ',
    fieldEventsPlaceholder: 'ແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ, ປະໄວ້ຫວ່າງເພື່ອທັງໝົດ',
    fieldSkills: 'ທັກສະ',
    fieldSkillsPlaceholder: 'ຊື່ທັກສະແຍກດ້ວຍເຄື່ອງໝາຍຈຸດ (ບໍ່ບັງຄັບ)',
    fieldDeliver: 'ສົ່ງໄປຫາ',
    fieldDeliverOnly: 'ສົ່ງພຽງແຕ່ payload',
    fieldPrompt: 'ຄຳສັ່ງ',
    fieldPromptPlaceholder: 'ຄຳແນະນຳສຳລັບເອເຈນຕ໌ເມື່ອເວັບຮຸກນີ້ເຮັດວຽກ (ບໍ່ບັງຄັບ)',
    nameRequired: 'ຕ້ອງມີຊື່',
    create: 'ສ້າງ',
    creating: 'ກຳລັງສ້າງ...',
    created: 'ສ້າງແລ້ວ',
    copy: 'ຄັດລອກ',
    subscriptions: (count: number) => `ການຕິດຕາມ (${count})`,
    enabled: (name: string) => `ເປີດໃຊ້: "${name}"`,
    disabled: (name: string) => `ປິດໃຊ້: "${name}"`,
    deleteFailed: (name: string) => `ລົບ "${name}" ບໍ່ສຳເລັດ`,
    toggleFailed: (name: string) => `ອັບເດດ "${name}" ບໍ່ສຳເລັດ`,
    restartFailed: (detail: string) => `ການຣີສຕາດ Gateway ຫຼົ້ມເຫຼວ${detail}`,
    createFailed: (detail: string) => `ສ້າງບໍ່ສຳເລັດ: ${detail}`
  },
  profiles: {
    close: 'ປິດໂປຣໄຟລ໌',
    nameHint: 'ຕົວອັກສອນພິມນ້ອຍ, ຕົວເລກ, ເຄື່ອງໝາຍຂີດ, ແລະ ເຄື່ອງໝາຍຂີດລຸ່ມ. ຕ້ອງເລີ່ມດ້ວຍຕົວອັກສອນ ຫຼື ຕົວເລກ.',
    title: 'ໂປຣໄຟລ໌',
    search: 'ຄົ້ນຫາໂປຣໄຟລ໌...',
    loading: 'ກຳລັງໂຫຼດໂປຣໄຟລ໌...',
    newProfile: 'ໂປຣໄຟລ໌ໃໝ່',
    allProfiles: 'ໂປຣໄຟລ໌ທັງໝົດ',
    showAllProfiles: 'ສະແດງໂປຣໄຟລ໌ທັງໝົດ',
    manageProfiles: 'ຈັດການໂປຣໄຟລ໌…',
    color: 'ສີ…',
    autoColor: 'ອັດຕະໂນມັດ',
    noProfiles: 'ຍັງບໍ່ມີໂປຣໄຟລ໌.',
    selectPrompt: 'ເລືອກໂປຣໄຟລ໌ເພື່ອເບິ່ງລາຍລະອຽດ.',
    refresh: 'ໂຫຼດໂປຣໄຟລ໌ຄືນໃໝ່',
    refreshing: 'ກຳລັງໂຫຼດໂປຣໄຟລ໌ຄືນໃໝ່',
    default: 'ຄ່າເລີ່ມຕົ້ນ',
    env: 'ສະພາບແວດລ້ອມ',
    defaultBadge: 'ຄ່າເລີ່ມຕົ້ນ',
    rename: 'ປ່ຽນຊື່',
    renameMenu: 'ປ່ຽນຊື່…',
    editSoul: 'ແກ້ໄຂ SOUL.md…',
    copySetup: 'ສຳເນົາການຕັ້ງຄ່າ',
    copying: 'ກຳລັງສຳເນົາ...',
    modelLabel: 'ໂມເດລ',
    skillsLabel: 'ທັກສະ',
    notSet: 'ບໍ່ໄດ້ຕັ້ງ',
    soulDesc: 'ຄຳແນະນຳລະບົບ ແລະ ຄຳແນະນຳບຸກຄະລິກະພາບທີ່ຝັງຢູ່ໃນໂປຣໄຟລນີ້.',
    soulOptional: 'ທາງເລືອກ',
    soulPlaceholderCloned: 'ສຳເນົາແລ້ວ',
    soulPlaceholderEmpty: 'ຫວ່າງເປົ່າ',
    unsavedChanges: 'ການປ່ຽນແປງທີ່ຍັງບໍ່ໄດ້ບັນທຶກ',
    loadingSoul: 'ກຳລັງໂຫຼດ SOUL.md...',
    emptySoul: 'SOUL.md ຫວ່າງເປົ່າ — ເລີ່ມຂຽນບຸກຄະລິກະພາບ...',
    saving: 'ກຳລັງບັນທຶກ...',
    saveSoul: 'ບັນທຶກ SOUL.md',
    deleteTitle: 'ລຶບໂປຣໄຟລ?',
    deleteDescPrefix: 'ການນີ້ຈະລຶບ',
    deleteDescMid: 'ແລະ ລຶບ',
    deleteDescSuffix: 'ໄດເຣັກທໍຣີຂອງມັນ. ການນີ້ບໍ່ສາມາດຍົກເລີກໄດ້.',
    deleting: 'ກຳລັງລຶບ...',
    createDesc: 'ໂປຣໄຟລ໌ເປັນສະພາບແວດລ້ອມ OpenAmer ທີ່ເປັນເອກະລາດ: ການຕັ້ງຄ່າ, ທັກສະ, ແລະ SOUL.md ແຍກຕ່າງຫາກ.',
    nameLabel: 'ຊື່',
    cloneFrom: 'ສຳເນົາຈາກ',
    cloneFromNone: 'ບໍ່ມີ (ວ່າງເປົ່າ)',
    cloneFromDesc: 'ສຳເນົາການຕັ້ງຄ່າ, ທັກສະ, ແລະ SOUL.md ຈາກໂປຣໄຟລ໌ແຫຼ່ງທີ່ເລືອກ.',
    cloneFromDefault: 'ສຳເນົາຈາກຄ່າເລີ່ມຕົ້ນ',
    cloneFromDefaultDesc: 'ສຳເນົາການຕັ້ງຄ່າ, ທັກສະ, ແລະ SOUL.md ຈາກໂປຣໄຟລ໌ເລີ່ມຕົ້ນຂອງທ່ານ.',
    nameRequired: 'ຕ້ອງປ້ອນຊື່.',
    creating: 'ກຳລັງສ້າງ...',
    createAction: 'ສ້າງໂປຣໄຟລ໌',
    renameTitle: 'ປ່ຽນຊື່ໂປຣໄຟລ໌',
    renameDescPrefix: 'ການປ່ຽນຊື່ຈະອັບເດດໄດເຣັກຕໍຣີຂອງໂປຣໄຟລ໌ ແລະ ສະຄຣິບຕົວຫຸ້ມທັງໝົດໃນ',
    renameDescSuffix: '.',
    newNameLabel: 'ຊື່ໃໝ່',
    renaming: 'ກຳລັງປ່ຽນຊື່...',
    created: 'ສ້າງໂປຣໄຟລ໌ແລ້ວ',
    renamed: 'ປ່ຽນຊື່ໂປຣໄຟລ໌ແລ້ວ',
    deleted: 'ລຶບໂປຣໄຟລ໌ແລ້ວ',
    setupCopied: 'ສຳເນົາຄຳສັ່ງຕັ້ງຄ່າແລ້ວ',
    soulSaved: 'SOUL.md ຖືກບັນທຶກແລ້ວ',
    failedLoad: 'ໂຫຼດໂປຣໄຟລ໌ບໍ່ສຳເລັດ',
    failedDelete: 'ລຶບໂປຣໄຟລ໌ບໍ່ສຳເລັດ',
    failedCopy: 'ຄັດລອກຄຳສັ່ງຕິດຕັ້ງບໍ່ສຳເລັດ',
    failedLoadSoul: 'ໂຫຼດ SOUL.md ບໍ່ສຳເລັດ',
    failedSaveSoul: 'ບັນທຶກ SOUL.md ບໍ່ສຳເລັດ',
    failedCreate: 'ສ້າງໂປຣໄຟລ໌ບໍ່ສຳເລັດ',
    failedRename: 'ປ່ຽນຊື່ໂປຣໄຟລ໌ບໍ່ສຳເລັດ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `ປ່ຽນໄປຫາ ${name}`,
    actionsFor: name => `ການຈັດການສຳລັບ ${name}`,
    colorFor: name => `ສີສຳລັບ ${name}`,
    setColor: color => `ກຳນົດສີ ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ຄຳສັ່ງລະບົບ / ບຸກຄະລິກສຳລັບໂປຣໄຟລ໌ນີ້.
ປ່ອຍວ່າງໄວ້ເພື່ອໃຊ້ຄ່າເລີ່ມຕົ້ນຂອງ ${mode}.`,
    invalidName: hint => `ຊື່ບໍ່ຖືກຕ້ອງ. ${hint}`
  },
  cron: {
    close: 'ປິດ cron',
    title: 'ວຽກທີ່ກຳນົດເວລາ',
    search: 'ຄົ້ນຫາວຽກ cron...',
    loading: 'ກຳລັງໂຫຼດວຽກ cron...',
    states: {
      enabled: 'ເປີດໃຊ້',
      scheduled: 'ກຳນົດເວລາ',
      running: 'ກຳລັງແລ່ນ',
      paused: 'ຢຸດຊົ່ວຄາວ',
      disabled: 'ປິດໃຊ້',
      error: 'ຂໍ້ຜິດພາດ',
      completed: 'ສຳເລັດແລ້ວ'
    },
    deliveryLabels: {
      local: 'ເດສກທັອບນີ້',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ອີເມວ'
    },
    scheduleLabels: {
      daily: 'ປະຈຳວັນ',
      weekdays: 'ວັນທຳການ',
      weekly: 'ປະຈຳສັບປະດາ',
      monthly: 'ປະຈຳເດືອນ',
      hourly: 'ປະຈຳຊົ່ວໂມງ',
      'every-15-minutes': 'ທຸກໆ 15 ນາທີ',
      custom: 'ກຳນົດເອງ'
    },
    scheduleHints: {
      daily: 'ທຸກວັນເວລາ 9:00 ໂມງເຊົ້າ',
      weekdays: 'ວັນຈັນຫາວັນສຸກ ເວລາ 9:00 ໂມງເຊົ້າ',
      weekly: 'ທຸກວັນຈັນ ເວລາ 9:00 ໂມງເຊົ້າ',
      monthly: 'ວັນທຳອິດຂອງແຕ່ລະເດືອນ ເວລາ 9:00 ໂມງເຊົ້າ',
      hourly: 'ໃນຕອນຕົ້ນຂອງທຸກຊົ່ວໂມງ',
      'every-15-minutes': 'ທຸກໆ 15 ນາທີ',
      custom: 'ໄວຍາກອນ Cron ຫຼື ພາສາທຳມະຊາດ'
    },
    days: {
      '0': 'ວັນອາທິດ',
      '1': 'ວັນຈັນ',
      '2': 'ວັນອັງຄານ',
      '3': 'ວັນພຸດ',
      '4': 'ວັນພະຫັດ',
      '5': 'ວັນສຸກ',
      '6': 'ວັນເສົາ',
      '7': 'ວັນອາທິດ'
    },
    topOfHour: 'ທຸກໆຕົ້ນຊົ່ວໂມງ',
    newCron: 'cron ໃໝ່',
    emptyDescNew: 'ກຳນົດເວລາຄຳສັ່ງໃຫ້ແລ່ນຕາມນິພົດ cron. OpenAmer ຈະແລ່ນມັນ ແລະ ສົ່ງຜົນໄປຫາປາຍທາງທີ່ທ່ານເລືອກ.',
    emptyDescSearch: 'ລອງຄົ້ນຫາດ້ວຍຄຳຄົ້ນທີ່ກວ້າງຂຶ້ນ.',
    emptyTitleNew: 'ຍັງບໍ່ມີວຽກທີ່ກຳນົດເວລາ',
    emptyTitleSearch: 'ບໍ່ພົບລາຍການທີ່ກົງກັນ',
    last: 'ລ່າສຸດ:',
    next: 'ຕໍ່ໄປ:',
    noRuns: 'ຍັງບໍ່ມີການແລ່ນ',
    manage: 'ຈັດການ',
    showRuns: 'ສະແດງການແລ່ນ',
    hideRuns: 'ເຊື່ອງການແລ່ນ',
    runHistory: 'ປະຫວັດການແລ່ນ',
    actionsTitle: 'ການກະທຳກັບວຽກ cron',
    resume: 'ສືບຕໍ່ cron',
    pause: 'ຢຸດ cron ຊົ່ວຄາວ',
    resumeTitle: 'ສືບຕໍ່',
    pauseTitle: 'ຢຸດຊົ່ວຄາວ',
    triggerNow: 'ສັ່ງເຮັດດຽວນີ້',
    edit: 'ແກ້ໄຂ cron',
    deleteTitle: 'ລຶບວຽກ cron ບໍ?',
    deleteDescPrefix: 'ນີ້ຈະລຶບ',
    deleteDescSuffix: 'ຖາວອນ. ມັນຈະຢຸດເຮັດວຽກທັນທີ.',
    deleting: 'ກຳລັງລຶບ...',
    resumed: 'ສືບຕໍ່ cron ແລ້ວ',
    paused: 'ຢຸດ cron ຊົ່ວຄາວແລ້ວ',
    triggered: 'ສັ່ງເຮັດ cron ແລ້ວ',
    deleted: 'ລຶບ cron ແລ້ວ',
    created: 'ສ້າງ cron ແລ້ວ',
    updated: 'ອັບເດດ cron ແລ້ວ',
    failedLoad: 'ໂຫລດວຽກ cron ບໍ່ສຳເລັດ',
    failedUpdate: 'ອັບເດດວຽກ cron ບໍ່ສຳເລັດ',
    failedTrigger: 'ສັ່ງເຮັດວຽກ cron ບໍ່ສຳເລັດ',
    failedDelete: 'ລຶບວຽກ cron ບໍ່ສຳເລັດ',
    failedSave: 'ບັນທຶກວຽກ cron ບໍ່ສຳເລັດ',
    editTitle: 'ແກ້ໄຂວຽກ cron',
    createTitle: 'ວຽກ cron ໃໝ່',
    editDesc: 'ອັບເດດຕາຕະລາງ, ຄຳສັ່ງ, ຫຼື ເປົ້າໝາຍການສົ່ງ. ການປ່ຽນແປງຈະມີຜົນໃນການຮັນຄັ້ງຕໍ່ໄປ.',
    createDesc: 'ຕັ້ງເວລາໃຫ້ຄຳສັ່ງຮັນອັດຕະໂນມັດ. ໃຊ້ໄວຍະກອນ cron ຫຼື ປະໂຫຍກທຳມະຊາດເຊັ່ນ "ທຸກໆ 15 ນາທີ".',
    nameLabel: 'ຊື່',
    namePlaceholder: 'ສະຫຼຸບຕອນເຊົ້າ',
    promptLabel: 'ຄຳສັ່ງ',
    promptPlaceholder: 'ສະຫຼຸບເທຣດ Slack ທີ່ຍັງບໍ່ໄດ້ອ່ານ ແລະ ສົ່ງ 5 ອັນສູງສຸດທາງອີເມວ...',
    frequencyLabel: 'ຄວາມຖີ່',
    deliverLabel: 'ສົ່ງໄປທີ່',
    deliverNeedsHomeChannel: 'ຕັ້ງຊ່ອງຫຼັກກ່ອນ',
    modelLabel: 'ໂມເດລ',
    modelDefault: 'ຄ່າເລີ່ມຕົ້ນ (ໂມເດລທົ່ວໂລກ)',
    customScheduleLabel: 'ຕາຕະລາງກຳນົດເອງ',
    customPlaceholder: '0 9 * * * ຫຼື ວັນເຮັດວຽກ ເວລາ 9 ໂມງເຊົ້າ',
    customHint: 'ຄຳສະແດງ cron ຫຼື ປະໂຫຍກເຊັ່ນ "ທຸກໆຊົ່ວໂມງ" ຫຼື "ວັນເຮັດວຽກ ເວລາ 9 ໂມງເຊົ້າ".',
    optional: 'ບໍ່ບັງຄັບ',
    promptRequired: 'ຕ້ອງປ້ອນຄຳສັ່ງ.',
    promptScheduleRequired: 'ຕ້ອງປ້ອນຄຳສັ່ງ ແລະ ຕາຕະລາງ.',
    scheduleRequired: 'ຕ້ອງມີຕາຕະລາງເວລາ',
    scriptOnlyEditHint: 'ວຽກສະຄຣິບເທົ່ານັ້ນ (ບໍ່ມີຄຳສັ່ງ AI). ID ວຽກ:',
    saveChanges: 'ບັນທຶກການປ່ຽນແປງ',
    createAction: 'ສ້າງ cron',
    tabs: {
      jobs: 'ວຽກງານ',
      blueprints: 'ບລູພຣິນ'
    },
    blueprints: {
      tab: 'ບລູພຣິນ',
      startFrom: 'ເລີ່ມຈາກ',
      custom: 'ກຳນົດເອງ',
      subtitle: 'ອັດຕະໂນມັດພ້ອມໃຊ້',
      dialogDesc: 'ຕື່ມລາຍລະອຽດ ແລ້ວຕັ້ງຕາຕະລາງເວລາ.',
      scheduleIt: 'ຕັ້ງຕາຕະລາງເວລາ',
      scheduling: 'ກຳລັງຕັ້ງຕາຕະລາງເວລາ...',
      scheduled: 'ຕັ້ງຕາຕະລາງບລູພຣິນແລ້ວ',
      loading: 'ກຳລັງໂຫລດບລູພຣິນ...',
      failedLoad: 'ໂຫລດບລູພຣິນບໍ່ສຳເລັດ',
      emptyTitle: 'ບໍ່ມີບລູພຣິນທີ່ໃຊ້ໄດ້',
      emptyDesc: 'ບໍ່ມີບລູພຣິນອັດຕະໂນມັດໃຫ້ໃຊ້ໃນ backend ນີ້.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ວັນທີ ${value}`,
    everyDayAt: time => `ທຸກໆມື້ ເວລາ ${time}`,
    weekdaysAt: time => `ວັນທຳມະດາ ເວລາ ${time}`,
    everyDayOfWeekAt: (day, time) => `ທຸກໆ ${day} ເວລາ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ທຸກໆເດືອນ ວັນທີ ${dayOfMonth} ເວລາ ${time}`,
    everyHourAt: minute => `ທຸກໆຊົ່ວໂມງ ເວລາ :${minute}`,
    actionsFor: title => `ການຈັດການສຳລັບ ${title}`,
    runOk: 'ຕົກລົງ',
    runFailed: 'ລົ້ມເຫລວ'
  },
  sidebar: {
    groupAriaUngrouped: 'ຈັດກຸ່ມເຊສຊັນຕາມພື້ນທີ່ເຮັດວຽກ',
    showProjects: 'ສະແດງໂຄງການ',
    showSessions: 'ສະແດງເຊສຊັນ',
    groupTitleGrouped: 'ແຍກກຸ່ມເຊສຊັນ',
    groupTitleUngrouped: 'ຈັດກຸ່ມຕາມພື້ນທີ່ເຮັດວຽກ',
    allPinned: 'ທຸກຢ່າງນີ້ຖືກປັກໝຸດໄວ້. ຖອນປັກໝຸດແຊັດເພື່ອສະແດງໃນລາຍການຫຼ້າສຸດ.',
    shiftClickHint: 'ກົດ Shift ແລ້ວຄລິກແຊັດເພື່ອປັກໝຸດ',
    noWorkspace: 'ບໍ່ມີພື້ນທີ່ເຮັດວຽກ',
    noProject: 'ບໍ່ມີໂຄງການ',
    projectEmpty: 'ຍັງບໍ່ມີເຊສຊັນ',
    noSessions: 'ຍັງບໍ່ມີເຊສຊັນ',
    projects: {
      sectionLabel: 'ໂຄງການ',
      newButton: 'ໂຄງການໃໝ່',
      createTitle: 'ໂຄງການໃໝ່',
      createDesc: 'ຕັ້ງຊື່ພື້ນທີ່ເຮັດວຽກ ແລະ ເພີ່ມໂຟນເດີໜຶ່ງ ຫຼື ຫຼາຍກວ່າ.',
      renameTitle: 'ປ່ຽນຊື່ໂຄງການ',
      addFolderTitle: 'ເພີ່ມໂຟນເດີ',
      namePlaceholder: 'ເຊັ່ນ: Skunkworks',
      foldersLabel: 'ໂຟນເດີ',
      ideaLabel: 'ແນວຄິດ',
      staleBackend:
        'ອັບເດດແບັກເອັນຂອງ OpenAmer ເພື່ອສ້າງໂຄງການ — ແບັກເອັນຂອງທ່ານເກົ່າກວ່າແອັບເດສະທັອບນີ້ (ການຕັ້ງຄ່າ → ອັບເດດ → ແບັກເອັນ).',
      deleteConfirm: 'ສິ່ງນີ້ຈະລຶບໂຄງການທີ່ບັນທຶກໄວ້ອອກຈາກ OpenAmer. ໄຟລ໌, ເຣພອສ git, ແລະ worktree ຈະບໍ່ຖືກປ່ຽນ.',
      startWork: 'worktree ໃໝ່',
      newWorktreeTitle: 'worktree ໃໝ່',
      newWorktreeDesc: 'ຕັ້ງຊື່ສາຂາສຳລັບ worktree ນີ້.',
      branchPlaceholder: 'ຕົວຢ່າງ: my-feature',
      baseBranchPlaceholder: 'ຄົ້ນຫາສາຂາ…',
      baseBranchNone: 'ບໍ່ພົບສາຂາ',
      startWorkFailed: 'ບໍ່ສາມາດສ້າງ worktree ໄດ້',
      convertBranch: 'ແປງສາຂາ…',
      convertBranchTitle: 'ແປງສາຂາ',
      convertBranchDesc: 'ເປີດສາຂາທີ່ເຊັກເອົາອອກແລ້ວ, ຫຼືສ້າງ worktree ສຳລັບສາຂາທີ່ຫວ່າງ.',
      convertBranchPlaceholder: 'ຄົ້ນຫາສາຂາ…',
      convertBranchInstead: 'ແປງສາຂາທີ່ມີຢູ່ແລ້ວ',
      branchOpenExisting: 'ເປີດ',
      branchSwitchHome: 'ສະຫຼັບໄປໜ້າຫຼັກ',
      branchCreateWorktree: 'worktree ໃໝ່',
      branchesLoading: 'ກຳລັງໂຫຼດສາຂາ…',
      noBranches: 'ບໍ່ພົບສາຂາ',
      removeWorktree: 'ລຶບ worktree',
      removeWorktreeFailed: 'ບໍ່ສາມາດລຶບເວີກທຣີໄດ້ (ມີການປ່ຽນແປງທີ່ຍັງບໍ່ໄດ້ຄອມມິດ?)',
      removeWorktreeConfirm:
        'ລຶບມັນອອກຈາກ git (ລຶບໂຟນເດີເວີກທຣີ; ສາຂາຈະຍັງຢູ່), ຫຼືພຽງແຕ່ເຊື່ອງເລນຈາກແຖບຂ້າງ ແລະ ເກັບເວີກທຣີໄວ້ໃນດິສກ໌.',
      removeWorktreeDirty:
        'ເວີກທຣີນີ້ມີການປ່ຽນແປງທີ່ຍັງບໍ່ໄດ້ຄອມມິດ. ບັງຄັບລຶບມັນ (ຖິ້ມການປ່ຽນແປງເຫຼົ່ານັ້ນ), ຫຼືພຽງແຕ່ເຊື່ອງເລນ ແລະ ເກັບມັນໄວ້ໃນດິສກ໌.',
      forceRemove: 'ບັງຄັບລຶບ',
      back: 'ໂຄງການທັງໝົດ',
      ideaPlaceholder: 'ໂຄງການນີ້ກ່ຽວກັບຫຍັງ? (ບັນທຶກໄວ້ໃນ IDEA.md)',
      ideaGenerate: 'ສ້າງແນວຄິດ',
      ideaGenerating: 'ກຳລັງສ້າງ…',
      ideaShuffle: 'ສຸ່ມແມ່ແບບ',
      noFolders: 'ຍັງບໍ່ໄດ້ເພີ່ມໂຟນເດີ.',
      addFolder: 'ເພີ່ມໂຟນເດີ',
      primaryBadge: 'ຫຼັກ',
      removeFolder: 'ລຶບອອກ',
      create: 'ສ້າງ',
      menu: 'ການກະທຳໂຄງການ',
      menuRename: 'ປ່ຽນຊື່',
      menuAppearance: 'ຮູບລັກສະນະ',
      noColor: 'ບໍ່ມີສີ',
      menuAddFolder: 'ເພີ່ມໂຟນເດີ',
      menuSetActive: 'ຕັ້ງເປັນໃຊ້ງານ',
      menuDelete: 'ລຶບ',
      reveal: 'ສະແດງໃນໂຟນເດີ',
      copyPath: 'ຄັດລອກເສັ້ນທາງ',
      removeFromSidebar: 'ເຊື່ອງຈາກແຖບຂ້າງ',
      createFailed: 'ບໍ່ສາມາດສ້າງໂຄງການໄດ້',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `ເປີດ ${label}`,
      reorder: label => `ຈັດລຳດັບ ${label}`,
      toggle: label => `ປ່ຽນໂໝດເຊດຊັນ ${label}`
    },
    loading: 'ກຳລັງໂຫຼດ…',
    loadMore: 'ໂຫຼດເພີ່ມ',
    row: {
      pin: 'ປັກໝຸດ',
      unpin: 'ຍົກເລີກປັກໝຸດ',
      copyId: 'ຄັດລອກ ID',
      export: 'ສົ່ງອອກ',
      branchFrom: 'ສາຂາ',
      rename: 'ປ່ຽນຊື່',
      archive: 'ເກັບຖາວອນ',
      newWindow: 'ໜ້າຕ່າງໃໝ່',
      hideTabBar: 'ເຊື່ອງແຖບແທັບ',
      openInNewTab: 'ເປີດໃນແທັບໃໝ່',
      openInSplit: 'ເປີດໃນແບບແບ່ງ',
      copyIdFailed: 'ບໍ່ສາມາດຄັດລອກ ID ເຊສຊັນໄດ້',
      sessionActions: 'ການກະທຳຂອງເຊສຊັນ',
      sessionRunning: 'ເຊສຊັນກຳລັງເຮັດວຽກ',
      needsInput: 'ຕ້ອງການຂໍ້ມູນຈາກທ່ານ',
      waitingForAnswer: 'ກຳລັງລໍຖ້າຄຳຕອບຂອງທ່ານ',
      finishedUnread: 'ສຳເລັດ — ຍັງບໍ່ໄດ້ອ່ານ',
      backgroundRunning: 'ວຽກພື້ນຫຼັງກຳລັງເຮັດວຽກ',
      renamed: 'ປ່ຽນຊື່ແລ້ວ',
      renameFailed: 'ປ່ຽນຊື່ບໍ່ສຳເລັດ',
      renameTitle: 'ປ່ຽນຊື່ເຊສຊັນ',
      renameDesc: 'ຕັ້ງຊື່ທີ່ຈື່ງ່າຍໃຫ້ແຊັດນີ້. ປ່ອຍຫວ່າງເພື່ອລຶບ.',
      untitledPlaceholder: 'ເຊສຊັນບໍ່ມີຫົວຂໍ້',
      ageNow: 'ຕອນນີ້',
      ageDay: 'ວ',
      ageHour: 'ຊ',
      ageMin: 'ນ',
      actionsFor: title => `ການຈັດການສຳລັບ ${title}`,
      handoffOrigin: platform => `ສົ່ງຕໍ່ຈາກ ${platform}`,
      ownedByProfile: profile => `ໂປຣໄຟລ໌: ${profile}`,
      untitledChat: id => `ແຊັດ ${id}`
    },
    dateDivider: {
      today: 'ຕົ້ນມື້ນີ້',
      yesterday: 'ມື້ວານນີ້',
      thisWeek: 'ຕົ້ນອາທິດນີ້',
      lastWeek: 'ອາທິດແລ້ວ',
      thisMonth: 'ຕົ້ນເດືອນນີ້'
    },
    nav: {
      'new-session': 'ເຊສຊັນໃໝ່',
      skills: 'ຄວາມສາມາດ',
      messaging: 'ການສົ່ງຂໍ້ຄວາມ',
      artifacts: 'ໄຟລ໌ຜົນງານ'
    },
    searchAria: 'ຄົ້ນຫາເຊສຊັນ',
    searchPlaceholder: 'ຄົ້ນຫາເຊສຊັນ…',
    clearSearch: 'ລ້າງການຄົ້ນຫາ',
    results: 'ຜົນໄດ້ຮັບ',
    pinned: 'ປັກໝຸດໄວ້',
    sessions: 'ເຊສຊັນ',
    cronJobs: 'ວຽກ Cron',
    groupAriaGrouped: 'ສະແດງເຊສຊັນເປັນລາຍການດຽວ',
    noMatch: query => `ບໍ່ມີເຊດຊັນທີ່ກົງກັບ “${query}”.`,
    newSessionIn: label => `ເຊດຊັນໃໝ່ໃນ ${label}`,
    showMoreIn: (count, label) => `ສະແດງ ${count} ເພີ່ມເຕີມໃນ ${label}`,
    loadCount: step => `ໂຫຼດ ${step} ເພີ່ມເຕີມ`
  },
  composer: {
    message: 'ຂໍ້ຄວາມ',
    placeholderStarting: 'ກຳລັງເລີ່ມ OpenAmer...',
    placeholderReconnecting: 'ກຳລັງເຊື່ອມຕໍ່ OpenAmer ຄືນ…',
    placeholderFollowUp: 'ສົ່ງຂໍ້ຄວາມຕິດຕາມ',
    startVoice: 'ເລີ່ມການສົນທະນາດ້ວຍສຽງ',
    queueMessage: 'ເພີ່ມຂໍ້ຄວາມເຂົ້າຄິວ',
    steer: 'ຊີ້ນຳການເຮັດວຽກປັດຈຸບັນ',
    stop: 'ຢຸດ',
    send: 'ສົ່ງ',
    speaking: 'ກຳລັງເວົ້າ',
    transcribing: 'ກຳລັງຖອດສຽງ',
    thinking: 'ກຳລັງຄິດ',
    muted: 'ປິດສຽງ',
    listening: 'ກຳລັງຟັງ',
    muteMic: 'ປິດໄມໂຄຣໂຟນ',
    unmuteMic: 'ເປີດໄມໂຄຣໂຟນ',
    stopListening: 'ຢຸດຟັງແລ້ວສົ່ງ',
    stopShort: 'ຢຸດ',
    endConversation: 'ຈົບການສົນທະນາດ້ວຍສຽງ',
    endShort: 'ຈົບ',
    stopDictation: 'ຢຸດການຂຽນຕາມສຽງ',
    transcribingDictation: 'ກຳລັງຖອດສຽງບອກ',
    voiceDictation: 'ການບອກດ້ວຍສຽງ',
    speakReplies: 'ອ່ານຄຳຕອບອອກສຽງ',
    stopSpeakingReplies: 'ຢຸດອ່ານຄຳຕອບອອກສຽງ',
    lookupLoading: 'ກຳລັງຄົ້ນຫາ…',
    lookupNoMatches: 'ບໍ່ພົບຜົນກົງກັນ.',
    lookupTry: 'ລອງ',
    lookupOr: 'ຫຼື',
    commonCommands: 'ຄຳສັ່ງທົ່ວໄປ',
    hotkeys: 'ປຸ່ມລັດ',
    helpFooter: 'ເປີດແຜງເຕັມ · backspace ປິດ',
    commandDescs: {
      '/help': 'ລາຍການຄຳສັ່ງ + ປຸ່ມລັດທັງໝົດ',
      '/clear': 'ເລີ່ມເຊສຊັນໃໝ່',
      '/resume': 'ສືບຕໍ່ເຊສຊັນກ່ອນໜ້າ',
      '/details': 'ຄວບຄຸມລະດັບລາຍລະອຽດບົດຖອດສຽງ',
      '/copy': 'ຄັດລອກທີ່ເລືອກ ຫຼື ຂໍ້ຄວາມຜູ້ຊ່ວຍຫຼ້າສຸດ',
      '/quit': 'ອອກຈາກ openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'ອ້າງອີງໄຟລ໌, ໂຟນເດີ, URL, git',
      'composer.slash': 'ພາເລດຄຳສັ່ງ slash',
      'composer.help': 'ຄວາມຊ່ວຍເຫຼືອດ່ວນນີ້ (delete ເພື່ອປິດ)',
      'composer.sendNewline': 'ສົ່ງ · Shift+Enter ສຳລັບຂຶ້ນແຖວໃໝ່',
      'composer.sendQueued': 'ສົ່ງຮອບຄິວຕໍ່ໄປ',
      'keybinds.openPanel': 'ທາງລັດຄີບອດທັງໝົດ',
      'composer.cancel': 'ປິດປ໊ອບໂອເວີ · ຍົກເລີກການຮັນ',
      'composer.history': 'ວົນປ໊ອບໂອເວີ / ປະຫວັດ'
    },
    attachUrlTitle: 'ແນບ URL',
    attachUrlDesc: 'OpenAmer ຈະດຶງໜ້າເວັບ ແລະ ລວມມັນເປັນບໍລິບົດສຳລັບຮອບນີ້.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ລວມ URL ເຕັມ, ເຊັ່ນ',
    attach: 'ແນບ',
    attachmentOnly: 'ຮອບທີ່ມີແຕ່ໄຟລ໌ແນບ',
    emptyTurn: 'ຮອບຫວ່າງ',
    editingInComposer: 'ກຳລັງແກ້ໄຂໃນຊ່ອງຂຽນ',
    editingQueuedInComposer: 'ກຳລັງແກ້ໄຂຮອບທີ່ຢູ່ໃນຄິວໃນຊ່ອງຂຽນ',
    queueEdit: 'ແກ້ໄຂ',
    queueSendNext: 'ຕໍ່ໄປ',
    queueSend: 'ສົ່ງ',
    queueDelete: 'ລຶບ',
    queueResume: 'ສືບຕໍ່',
    queueResumeTip: 'ຢຸດຊົ່ວຄາວໂດຍການຢຸດ — ສືບຕໍ່ສົ່ງຮອບທີ່ຢູ່ໃນຄິວ',
    queueStuckTitle: 'ຂໍ້ຄວາມໃນຄິວບໍ່ຖືກສົ່ງ',
    queueStuckBody: 'ຮອບທີ່ເຂົ້າຄິວຍັງສົ່ງບໍ່ສຳເລັດຊ້ຳໆ. ມັນຍັງຢູ່ໃນຄິວ — ລອງສົ່ງອີກຄັ້ງ.',
    previewUnavailable: 'ບໍ່ສາມາດສະແດງຕົວຢ່າງໄດ້',
    dictating: 'ກຳລັງປ້ອນສຽງ',
    preparingAudio: 'ກຳລັງກຽມສຽງ',
    speakingResponse: 'ກຳລັງເວົ້າຄຳຕອບ',
    readingAloud: 'ກຳລັງອ່ານອອກສຽງ',
    themeSuggestions: 'ຄຳແນະນຳຮູບແບບເດສະທັອບ',
    noMatchingThemes: 'ບໍ່ມີຮູບແບບທີ່ກົງກັນ.',
    themeTryPre: 'ລອງ',
    themeTryPost: '.',
    attachLabel: 'ແນບ',
    files: 'ໄຟລ໌…',
    folder: 'ໂຟນເດີ…',
    images: 'ຮູບພາບ…',
    pasteImage: 'ວາງຮູບພາບ',
    promptSnippets: 'ສ່ວນຄຳສັ່ງ…',
    tipPre: 'ເຄັດລັບ: ພິມ',
    tipPost: 'ເພື່ອອ້າງອີງໄຟລ໌ໃນແຖວ.',
    snippetsTitle: 'ຄຳສັ່ງສັ້ນໆ',
    snippetsDesc: 'ເລືອກຄຳສັ່ງເລີ່ມຕົ້ນເພື່ອໃສ່ໃນຊ່ອງພິມ',
    dropFiles: 'ວາງໄຟລ໌ເພື່ອແນບ',
    dropSession: 'ວາງເພື່ອເຊື່ອມໂຍງແຊັດນີ້',
    snippets: {
      codeReview: {
        label: 'ກວດທົບລະຫັດ',
        description: 'ກວດສອບການປ່ຽນແປງປັດຈຸບັນສຳລັບບັນຫາຖອຍຫຼັງ, ກໍລະນີຂອບທີ່ຕົກຫຼົ່ນ ແລະ ການທົດສອບທີ່ຂາດຫາຍ',
        text: 'ກະລຸນາກວດທົບອັນນີ້ສຳລັບຂໍ້ຜິດພາດ, ບັນຫາຖອຍຫຼັງ ແລະ ການທົດສອບທີ່ຂາດຫາຍ'
      },
      implementationPlan: {
        label: 'ແຜນການຈັດຕັ້ງປະຕິບັດ',
        description: 'ຮ່າງແນວທາງກ່ອນແຕະລະຫັດ ເພື່ອໃຫ້ diff ມີຈຸດສຸມ',
        text: 'ກະລຸນາເຮັດແຜນຈັດຕັ້ງປະຕິບັດທີ່ກະຊັບກ່ອນປ່ຽນລະຫັດ'
      },
      explainThis: {
        label: 'ອະທິບາຍອັນນີ້',
        description: 'ອະທິບາຍວິທີທີ່ລະຫັດທີ່ເລືອກເຮັດວຽກ ແລະ ເຊື່ອມໄປຫາໄຟລ໌ສຳຄັນ',
        text: 'ກະລຸນາອະທິບາຍວິທີທີ່ມັນເຮັດວຽກ ແລະ ຊີ້ໃຫ້ຂ້ອຍເຫັນໄຟລ໌ສຳຄັນ'
      }
    },
    url: 'ຢູເລວ…',
    wakingProfile: profile => `ກຳລັງປລຸກ ${profile}…`,
    newSessionPlaceholders: [
      'ພວກເຮົາກຳລັງສ້າງຫຍັງ?',
      'ມອບໝາຍວຽກໃຫ້ OpenAmer',
      'ທ່ານກຳລັງຄິດຫຍັງຢູ່?',
      'ອະທິບາຍສິ່ງທີ່ທ່ານຕ້ອງການ',
      'ພວກເຮົາຄວນຈັດການຫຍັງ?',
      'ຖາມໄດ້ທຸກຢ່າງ',
      'ເລີ່ມດ້ວຍເປົ້າໝາຍ'
    ],
    followUpPlaceholders: [
      'ສົ່ງຂໍ້ຄວາມຕິດຕາມ',
      'ເພີ່ມຂໍ້ມູນເພີ່ມເຕີມ',
      'ປັບປຸງຄຳຮ້ອງຂໍ',
      'ຂັ້ນຕອນຕໍ່ໄປແມ່ນຫຍັງ?',
      'ດຳເນີນການຕໍ່',
      'ຊຸກດັນໃຫ້ຫຼາຍຂຶ້ນ',
      'ປັບປ່ຽນ ຫຼື ດຳເນີນການຕໍ່'
    ],
    queued: count => `${count} ລໍຖ້າ`,
    queuedPaused: count => `${count} ລໍຖ້າ — ຢຸດຊົ່ວຄາວ`,
    attachments: count => `${count} ໄຟລ໌ຄັດຕິດ${count === 1 ? '' : 's'}`,
    previewLabel: label => `ຕົວຢ່າງ ${label}`,
    couldNotPreview: label => `ບໍ່ສາມາດສະແດງຕົວຢ່າງ ${label}`,
    removeAttachment: label => `ລຶບ ${label}`,
    promptLab: {
      title: 'ຫ້ອງທົດລອງຄຳສັ່ງ',
      description: 'ຄົ້ນຫາ, ເລືອກເບິ່ງຕາມຫົວຂໍ້, ຫຼືບັນທຶກຄຳສັ່ງຂອງທ່ານເອງ.',
      searchPlaceholder: 'ຊອກຫາຄຳສັ່ງ',
      saved: 'ຄຳສັ່ງທີ່ບັນທຶກໄວ້',
      savedEmpty: 'ຍັງບໍ່ມີຄຳສັ່ງທີ່ບັນທຶກໄວ້',
      topicsTitle: 'ຫົວຂໍ້',
      showLess: 'ສະແດງໜ້ອຍລົງ',
      showMore: 'ສະແດງເພີ່ມເຕີມ',
      filterAll: 'ທັງໝົດ',
      filterCore: 'OpenAmer',
      filterOwn: 'ຂອງຂ້ອຍ',
      empty: 'ບໍ່ພົບຄຳສັ່ງທີ່ກົງກັນ',
      emptyHint: 'ເລືອກຫົວຂໍ້ອື່ນ ຫຼື ລຶບການຄົ້ນຫາ.',
      newPrompt: 'ຄຳສັ່ງໃໝ່',
      newPromptTitle: 'ຫົວຂໍ້',
      newPromptBody: 'ຂໍ້ຄວາມຄຳສັ່ງພ້ອມ [ຕົວແທນ]',
      savePrompt: 'ບັນທຶກຄຳສັ່ງ',
      cancelPrompt: 'ຍົກເລີກ',
      bookmark: 'ປັກໝຸດຄຳສັ່ງ',
      unsavePrompt: 'ເອົາປັກໝຸດອອກ',
      removePrompt: 'ລຶບຄຳສັ່ງ',
      suggestedByCore: 'ແນະນຳໂດຍ OpenAmer',
      createdByYou: 'ສ້າງໂດຍທ່ານ',
      insertHint: 'ເລືອກຄຳສັ່ງເພື່ອໃສ່ໃນຊ່ອງພິມ',
      topics: {
        analyze: 'ວິເຄາະ',
        ask: 'ຖາມ',
        assist: 'ຊ່ວຍເຫຼືອ',
        followUp: 'ຕິດຕາມຜົນ',
        code: 'ໂຄ້ດ',
        create: 'ສ້າງ',
        edit: 'ແກ້ໄຂ',
        learn: 'ຮຽນຮູ້',
        optimize: 'ປັບປຸງ',
        personalize: 'ປັບແຕ່ງ',
        prepare: 'ກຽມຄວາມພ້ອມ',
        troubleshoot: 'ແກ້ໄຂບັນຫາ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'ປຽບທຽບການວິເຄາະດ້ວຍ AI ກັບການວິເຄາະດ້ວຍຕົນເອງສຳລັບ [ຈຸດປະສົງ]: ຈຸດແຂງ, ຈຸດບອດ, ແລະ ວິທີໃດດີກວ່າສຳລັບກໍລະນີໃດ.',
          title: 'ປຽບທຽບ AI ກັບການວິເຄາະດ້ວຍຕົນເອງ'
        },
        'compare-options': {
          body: 'ລາຍການຂໍ້ດີ ແລະ ຂໍ້ເສຍຂອງ [ທາງເລືອກ A] ແລະ [ທາງເລືອກ B] ສຳລັບ [ໂຄງການ] ໂດຍໃຊ້ເກນດຽວກັນ, ຈາກນັ້ນແນະນຳອັນໃດໜຶ່ງພ້ອມເຫດຜົນ.',
          title: 'ຊັ່ງນ້ຳໜັກທາງເລືອກ A ແລະ B'
        },
        'compare-history': {
          body: 'ປຽບທຽບຜົນການດຳເນີນງານຂອງ [ໂຄງການ ຫຼື ວິທີການ] ໃນຊ່ວງ [ໄລຍະເວລາ] ແລະ ສະຫຼຸບບົດຮຽນທີ່ຍັງສາມາດນຳໃຊ້ໄດ້.',
          title: 'ປຽບທຽບຜົນງານໃນອະດີດ'
        },
        'summarize-differences': {
          body: 'ສະຫຼຸບຄວາມແຕກຕ່າງທີ່ສຳຄັນລະຫວ່າງ [ເຄື່ອງມື 1] ແລະ [ເຄື່ອງມື 2] ສຳລັບ [ກໍລະນີການນຳໃຊ້] ໃນຮູບແບບຕາຕະລາງ: ຄວາມສາມາດ, ຕົ້ນທຶນ, ຄວາມພະຍາຍາມ, ຄວາມສ່ຽງ.',
          title: 'ສະຫຼຸບຄວາມແຕກຕ່າງຂອງເຄື່ອງມື'
        },
        'root-cause': {
          body: 'ວິເຄາະ [ອາການ] ແລະ ແຍກສາເຫດທີ່ແທ້ຈິງອອກຈາກຜົນກະທົບ. ສຳລັບແຕ່ລະສົມມຸດຕິຖານ ໃຫ້ລະບຸວິທີກວດສອບທີ່ຈະພິສູດວ່າສິ່ງນັ້ນບໍ່ຖືກຕ້ອງ.',
          title: 'ແຍກສາເຫດອອກຈາກອາການ'
        },
        'measure-claim': {
          body: 'ຂໍ້ກ່າວອ້າງຂອງຂ້ອຍແມ່ນ [ຂໍ້ກ່າວອ້າງ]. ກຳນົດການວັດແທກທີ່ຊັດເຈນທີ່ຈະພິສູດ ຫຼື ປະຕິເສດສິ່ງນັ້ນ, ຈາກນັ້ນດຳເນີນການ ແລະ ລາຍງານຕົວເລກ.',
          title: 'ປ່ຽນຂໍ້ກ່າວອ້າງໃຫ້ເປັນການວັດແທກ'
        },
        'clarify-scope': {
          body: 'ກ່ອນທີ່ເຈົ້າຈະຈັດຕັ້ງປະຕິບັດ [ວຽກ], ໃຫ້ຖາມຂ້ອຍ 5 ຄຳຖາມ ທີ່ຄຳຕອບຂອງມັນຈະປ່ຽນແປງການອອກແບບໄດ້ຫຼາຍທີ່ສຸດ.',
          title: 'ຊີ້ແຈງກ່ອນການສ້າງ'
        },
        'challenge-assumptions': {
          body: 'ລາຍການທຸກຂໍ້ສົມມຸດທີ່ແຜນນີ້ມີຕໍ່ [area]. ໝາຍບອກວ່າອັນໃດໄດ້ຮັບການຢືນຢັນແລ້ວ ແລະ ອັນໃດແມ່ນການຄາດເດົາ.',
          title: 'ເປີດເຜີຍຂໍ້ສົມມຸດທີ່ຊ່ອນຢູ່'
        },
        'whats-missing': {
          body: 'ມີຫຍັງຂາດຫາຍໄປບ່ອງນີ້ເພື່ອໃຫ້ [goal] ສຳເລັດ? ລະບຸຊ່ອງວ່າງໃນຫຼັກຖານ, ການທົດສອບ, ເອກະສານ ແລະ ການຈັດການຂໍ້ຜິດພາດແຍກກັນ.',
          title: 'ສິ່ງທີ່ຍັງຂາດຫາຍໄປ'
        },
        'decision-record': {
          body: 'ຂຽນບັນທຶກການຕັດສິນໃຈສັ້ນໆສຳລັບ [decision]: ບໍລິບົດ, ທາງເລືອກທີ່ພິຈາລະນາ, ທາງເລືອກທີ່ເລືອກ, ຜົນທີ່ຕາມມາ, ແລະ ສິ່ງທີ່ຈະເຮັດໃຫ້ປ່ຽນການຕັດສິນໃຈນີ້.',
          title: 'ຂຽນບັນທຶກການຕັດສິນໃຈ'
        },
        'second-opinion': {
          body: 'ເຮັດໜ້າທີ່ເປັນຜູ້ກວດສອບທີ່ຂີ້ສົງໄສຂອງ [plan or code]. ທ່ານຄິດວ່າຈຸດໃດຈະພັງກ່ອນໝູ່, ແລະ ວິທີປ້ອງກັນທີ່ປະຢັດທີ່ສຸດແມ່ນຫຍັງ?',
          title: 'ຂໍຄວາມເຫັນທີສອງ'
        },
        'plan-my-day': {
          body: 'ຈັດລຽງວຽກທີ່ຍັງຄ້າງໃນໂຄງການນີ້ຕາມຜົນກະທົບ ແລະ ເລືອກສາມສິ່ງທີ່ຂ້ອຍຄວນເຮັດໃນມື້ນີ້ ພ້ອມເຫດຜົນຂອງແຕ່ລະອັນ.',
          title: 'ວາງແຜນມື້ຂອງຂ້ອຍ'
        },
        'summarize-thread': {
          body: 'ສະຫຼຸບການສົນທະນານີ້: ການຕັດສິນໃຈທີ່ເຮັດໄປແລ້ວ, ຄຳຖາມທີ່ຍັງຄ້າງຢູ່, ແລະ ສິ່ງທີ່ຈະເກີດຂຶ້ນຕໍ່ໄປ. ໃຫ້ສັ້ນກວ່າ 150 ຄຳ.',
          title: 'ສະຫຼຸບຫົວຂໍ້ນີ້'
        },
        'draft-reply': {
          body: 'ຮ່າງຄຳຕອບສຳລັບ [message] ດ້ວຍນ້ຳສຽງຂອງຂ້ອຍ: ສັ້ນ, ອີງຕາມຄວາມຈິງ, ບໍ່ມີຄຳຟຸມເຟືອຍ. ລະບຸສິ່ງດຽວທີ່ຂ້ອຍຍັງຕ້ອງການຈາກພວກເຂົາ.',
          title: 'ຮ່າງຄຳຕອບ'
        },
        checklist: {
          body: 'ປ່ຽນ [goal] ໃຫ້ເປັນລາຍການກວດສອບທີ່ຈັດລຽງລຳດັບ ພ້ອມຂັ້ນຕອນການຢືນຢັນໃນແຕ່ລະລາຍການ ເພື່ອບໍ່ໃຫ້ມີສິ່ງໃດຖືກໝາຍວ່າສຳເລັດໂດຍບໍ່ມີຫຼັກຖານ.',
          title: 'ປ່ຽນເປັນລາຍການກວດສອບ'
        },
        'meeting-notes': {
          body: 'ປ່ຽນບັນທຶກເຫຼົ່ານີ້ໃຫ້ເປັນລາຍການທີ່ຕ້ອງປະຕິບັດ ພ້ອມຜູ້ຮັບຜິດຊອບ ແລະ ຂັ້ນຕອນຕໍ່ໄປ, ຈາກນັ້ນລາຍການສິ່ງທີ່ຍັງບໍ່ທັນໄດ້ຕັດສິນໃຈ.',
          title: 'ປ່ຽນບັນທຶກເປັນການປະຕິບັດ'
        },
        'resume-work': {
          body: 'ອ່ານສະຖານະປັດຈຸບັນຂອງໂຄງການນີ້ ແລະ ບອກຂ້ອຍໃຫ້ຊັດເຈນວ່າພວກເຮົາຢຸດຢູ່ໃສ, ສິ່ງໃດໄດ້ຮັບການຢືນຢັນແລ້ວ, ແລະ ຂັ້ນຕອນຕໍ່ໄປພຽງຢ່າງດຽວແມ່ນຫຍັງ.',
          title: 'ດຳເນີນຕໍ່ຈາກຈຸດທີ່ຢຸດໄວ້'
        },
        'find-open-todos': {
          body: 'ຄົ້ນຫາ TODO, FIXME ແລະ ລະຫັດທີ່ຍັງບໍ່ທັນສຳເລັດໃນໂຄງການນີ້, ຈາກນັ້ນຈັດລຳດັບຕາມຄວາມສ່ຽງຫາກປ່ອຍໄວ້ໂດຍບໍ່ແກ້ໄຂ.',
          title: 'ຊອກຫາຈຸດທີ່ຍັງຄ້າງ'
        },
        'recap-session': {
          body: 'ສະຫຼຸບການເຮັດວຽກຄັ້ງຫຼ້າສຸດກ່ຽວກັບ [topic]: ມີຫຍັງປ່ຽນແປງໃນ disk, ສິ່ງໃດທີ່ເປັນພຽງການກ່າວອ້າງ, ແລະ ສິ່ງໃດທີ່ຍັງຕ້ອງການຫຼັກຖານ.',
          title: 'ສະຫຼຸບການເຮັດວຽກຄັ້ງຫຼ້າສຸດ'
        },
        'catch-up-changes': {
          body: 'ສະແດງໃຫ້ຂ້ອຍເຫັນວ່າ ມີຫຍັງປ່ຽນແປງໃນ repo ນີ້ຕັ້ງແຕ່ [date or commit] ແລະ ແຍກການປ່ຽນແປງພຶດຕິກຳ ອອກຈາກການປັບປຸງໂຄງສ້າງ ແລະ ການຈັດຮູບແບບ.',
          title: 'ຕິດຕາມການປ່ຽນແປງ'
        },
        'restore-context': {
          body: 'ສ້າງບໍລິບົດຂອງຂ້ອຍສຳລັບ [task] ຈາກ repo ແລະ ໝາຍເຫດ: ມັນເຮັດວຽກແນວໃດ, ວິທີທົດສອບ, ແລະ ຈຸດທີ່ມັກຈະເກີດຂໍ້ຜິດພາດ.',
          title: 'ຟື້ນຟູບໍລິບົດຂອງຂ້ອຍ'
        },
        'code-review': {
          body: 'ກວດສອບການປ່ຽນແປງປັດຈຸບັນເພື່ອຫາຈຸດທີ່ຖອຍຫຼັງ, ກໍລະນີພິເສດທີ່ຕົກຫຼົ່ນ ແລະ ການທົດສອບທີ່ຂາດຫາຍ. ລາຍງານຜົນຕາມລະດັບຄວາມຮຸນແຮງ, ພ້ອມໄຟລ໌ ແລະ ແຖວ.',
          title: 'ກວດສອບໂຄ້ດ'
        },
        'implementation-plan': {
          body: 'ຂຽນແຜນການຈັດຕັ້ງປະຕິບັດສັ້ນໆ ກ່ອນແກ້ໄຂໂຄ້ດ: ໄຟລ໌, ລຳດັບການປ່ຽນແປງ, ຄວາມສ່ຽງ, ແລະ ວິທີການກວດສອບແຕ່ລະຂັ້ນຕອນ.',
          title: 'ແຜນການຈັດຕັ້ງປະຕິບັດ'
        },
        'explain-this': {
          body: 'ອະທິບາຍວ່າສິ່ງນີ້ເຮັດວຽກແນວໃດ ແລະ ຊີ້ບອກໄຟລ໌ທີ່ສຳຄັນ: ຈຸດເລີ່ມຕົ້ນ, ການໄຫຼຂອງຂໍ້ມູນ, ແລະ ສ່ວນທີ່ບໍ່ຊັດເຈນ.',
          title: 'ອະທິບາຍໂຄ້ດນີ້'
        },
        'write-tests': {
          body: 'ຂຽນການທົດສອບທີ່ຂາດຫາຍໄປສຳລັບການປ່ຽນແປງນີ້, ລວມທັງການທົດສອບທີ່ຕ້ອງລົ້ມເຫຼວ ກ່ອນການແກ້ໄຂ.  uruchິດພວກມັນ ແລະ ສະແດງຜົນລັດ.',
          title: 'ຂຽນການທົດສອບທີ່ຂາດຫາຍ'
        },
        'find-bug': {
          body: 'ຊອກຫາສາເຫດທີ່ [symptom] ເກີດຂຶ້ນ. ຕັ້ງສົມມຸດຕິຖານເທື່ອລະຢ່າງ, ພິສູດ ຫຼື ປະຕິເສດມັນດ້ວຍການວັດແທກ, ແລ້ວຈຶ່ງປ່ຽນແປງໂຄ້ດ.',
          title: 'ຊອກຫາບັກ'
        },
        'tighten-diff': {
          body: 'ຫຼຸດຜ່ອນການປ່ຽນແປງນີ້ໃຫ້ເປັນ diff ທີ່ນ້ອຍທີ່ສຸດທີ່ແກ້ໄຂບັນຫາໄດ້. ລະບຸສິ່ງທີ່ເຈົ້າຈະຕັດອອກ ແລະ ເຫດຜົນ.',
          title: 'ຮັກສາ diff ໃຫ້ມີຂະໜາດນ້ອຍ'
        },
        'scaffold-feature': {
          body: 'ສ້າງໂຄງສ້າງ [feature] ແບບຄົບວົງຈອນ: ໂມເດລຂໍ້ມູນ, ຈຸດເລີ່ມຕົ້ນ, ການທົດສອບ ແລະ ເອກະສານ. ຕັ້ງຊື່ທຸກໄຟລ໌ທີ່ເຈົ້າສ້າງ.',
          title: 'ສ້າງໂຄງສ້າງຟີເຈີ'
        },
        'write-readme': {
          body: 'ຂຽນ README ສຳລັບໂຄງການນີ້: ມັນເຮັດວຽກແນວໃດ, ວິທີການ uruchິດ, ວິທີກວດສອບວ່າເຮັດວຽກໄດ້, ແລະ ຂໍ້ຈຳກັດທີ່ຮູ້.',
          title: 'ຂຽນ README'
        },
        'api-endpoint': {
          body: 'ເພີ່ມ endpoint ສຳລັບ [resource]: route, ການກວດສອບຄວາມຖືກຕ້ອງ, ກໍລະນີຂໍ້ຜິດພາດ ແລະ ການທົດສອບໃນແຕ່ລະກໍລະນີ. ປະຕິບັດຕາມຮູບແບບທີ່ມີຢູ່.',
          title: 'ເພີ່ມ endpoint'
        },
        'ui-component': {
          body: 'ສ້າງ [component] ດ້ວຍພື້ນຖານທີ່ມີຢູ່: ສະຖານະການໂຫຼດ, ວ່າງເປົ່າ, ຂໍ້ຜິດພາດ ແລະ ເຕັມ, ພ້ອມທັງການເຂົ້າເຖິງຜ່ານຄີບອດ.',
          title: 'ສ້າງ UI component'
        },
        'sample-data': {
          body: 'ສ້າງຂໍ້ມູນຕົວຢ່າງທີ່ສົມຈິງສຳລັບ [entity]: 20 ແຖວ ທີ່ສະແດງເຖິງກໍລະນີພິເສດທີ່ UI ຕ້ອງຮອງຮັບໄດ້.',
          title: 'ສ້າງຂໍ້ມູນຕົວຢ່າງ'
        },
        'rename-across': {
          body: 'ປ່ຽນຊື່ [old name] ເປັນ [new name] ໃນທຸກບ່ອນທີ່ຖືກນຳໃຊ້, ລວມທັງການທົດສອບ, ເອກະສານ ແລະ ການຕັ້ງຄ່າ. ສະແດງລາຍການກ່ອນການແກ້ໄຂ.',
          title: 'ປ່ຽນຊື່ທົ່ວລະຫັດ'
        },
        'extract-function': {
          body: 'ແຍກ [block] ອອກເປັນຟັງຊັນທີ່ມີຊື່ພ້ອມກັບການທົດສອບ. ຮັກສາການເຮັດວຽກໃຫ້ຄືເກົ່າ ແລະ ອະທິບາຍວ່າເປັນຫຍັງຊື່ນີ້ຈຶ່ງເໝາະສົມ.',
          title: 'ແຍກຟັງຊັນ'
        },
        'migrate-api': {
          body: 'ຍ້າຍ [call site] ໄປຫາ [new API]. ລາຍຊື່ຄວາມແຕກຕ່າງຂອງການເຮັດວຽກທັງໝົດ ແລະ ກວດສອບແຕ່ລະອັນດ້ວຍການທົດສອບ.',
          title: 'ຍ້າຍໄປຫາ API ໃໝ່'
        },
        'update-deps': {
          body: 'ອັບເດດ [dependency] ເປັນເວີຊັນຫຼ້າສຸດທີ່ຮອງຮັບ,  uruchັນການກວດສອບ, ແລະ ລາຍງານສິ່ງທີ່ຜິດພາດພ້ອມກັບ diff ທີ່ແກ້ໄຂມັນ.',
          title: 'ອັບເດດ dependencies'
        },
        'format-pass': {
          body: ' uruchັນ formatter ໃນ [path] ເປັນ commit ແຍກຕ່າງຫາກ ເພື່ອໃຫ້ການປ່ຽນແປງຄັ້ງຕໍ່ໄປອ່ານງ່າຍ. ພິສູດວ່າ diff ແມ່ນການຈັດຮູບແບບເທົ່ານັ້ນ.',
          title: 'ຈັດຮູບແບບລະຫັດເທົ່ານັ້ນ'
        },
        'tour-codebase': {
          body: 'ພາຂ້ອຍທ່ຽວຊົມລະຫັດນີ້: ໄຟລ໌ 5 ໄຟລ໌ທີ່ອະທິບາຍເນື້ອຫາສ່ວນໃຫຍ່, ຕາມລຳດັບທີ່ຖືກຕ້ອງ, ພ້ອມດ້ວຍຄຳອະທິບາຍໜຶ່ງປະໂຫຍກຕໍ່ໄຟລ໌.',
          title: 'ທ່ຽວຊົມລະຫັດ'
        },
        'teach-concept': {
          body: 'ສອນຂ້ອຍກ່ຽວກັບ [concept] ໂດຍເລີ່ມຈາກສິ່ງທີ່ຂ້ອຍຮູ້ແລ້ວກ່ຽວກັບ [related thing], ພ້ອມຕົວຢ່າງການເຮັດວຽກໜຶ່ງຢ່າງ ແລະ ຂໍ້ຄວນລະວັງໜຶ່ງຢ່າງ.',
          title: 'ສອນແນວຄິດ'
        },
        'trace-dataflow': {
          body: 'ຕິດຕາມ [value] ຕັ້ງແຕ່ຈຸດທີ່ມັນເຂົ້າສູ່ລະບົບ ຈົນເຖິງຈຸດທີ່ມັນຖືກເກັບ ແລະ ສະແດງຜົນ. ລະບຸແຕ່ລະຂັ້ນຕອນຕາມໄຟລ໌ ແລະ ຟັງຊັນ.',
          title: 'ຕິດຕາມການໄຫຼຂອງຂໍ້ມູນ'
        },
        'quiz-me': {
          body: 'ທົດສອບຂ້ອຍກ່ຽວກັບ [topic] ດ້ວຍຄຳຖາມ 5 ຂໍ້ທີ່ຍາກຂຶ້ນເລື່ອຍໆ, ຈາກນັ້ນອະທິບາຍຂໍ້ທີ່ຂ້ອຍຕອບຜິດ.',
          title: 'ທົດສອບຂ້ອຍ'
        },
        'reading-list': {
          body: 'ໃຫ້ລາຍຊື່ເອກະສານອ່ານສັ້ນໆກ່ຽວກັບ [topic]: ເລີ່ມຈາກແຫຼ່ງຂໍ້ມູນຫຼັກ, ລະບຸວ່າແຕ່ລະອັນຕອບຄຳຖາມໃດ ແລະ ບໍ່ຕອບຄຳຖາມໃດ.',
          title: 'ຈັດລາຍຊື່ເອກະສານອ່ານ'
        },
        'profile-hotpath': {
          body: 'ວິເຄາະປະສິດທິພາບ [path or function] ແລະ ລະບຸ 3 ຈຸດທີ່ໃຊ້ຊັບພະຍາກອນສູງສຸດພ້ອມຕົວເລກ. ຫ້າມປ່ຽນແປງສິ່ງໃດຈົນກວ່າຈະມີການວັດແທກຊ້ຳ.',
          title: 'ວິເຄາະ Hot Path'
        },
        'reduce-tokens': {
          body: 'ຫຼຸດຄ່າ token ຂອງ [prompt or request] ລົງເຄິ່ງໜຶ່ງ ໂດຍບໍ່ໃຫ້ເສຍສ່ວນທີ່ສົ່ງຜົນຕໍ່ຄຳຕອບ. ສະແດງຜົນກ່ອນ ແລະ ຫຼັງການປ່ຽນແປງ.',
          title: 'ຫຼຸດຄ່າ token'
        },
        'cache-plan': {
          body: 'ອອກແບບ cache ສຳລັບ [call]: key, ການເຮັດໃຫ້ໝົດອາຍຸ, ຄວາມສ່ຽງຂອງຂໍ້ມູນເກົ່າ ແລະ ການທົດສອບທີ່ພິສູດວ່າການອ່ານຂໍ້ມູນເກົ່າຈະບໍ່ເກີດຂຶ້ນ.',
          title: 'ເພີ່ມແຄຊ'
        },
        'query-tuning': {
          body: 'ເຮັດໃຫ້ [query] ໄວຂຶ້ນ ແລະ ສະແດງແຜນກ່ອນ ແລະ ຫຼັງ. ຖ້າແຜນບໍ່ປ່ຽນແປງ, ໃຫ້ແຈ້ງ ແລະ ຢຸດ.',
          title: 'ປັບແຕ່ງ query'
        },
        'bundle-size': {
          body: 'ອະທິບາຍສິ່ງທີ່ເຮັດໃຫ້ [bundle] ເພີ່ມຂຶ້ນ [size] ແລະ ລຶບມັນອອກໂດຍບໍ່ປ່ຽນການເຮັດວຽກ. ພິສູດຄວາມແຕກຕ່າງຂອງຂະໜາດ.',
          title: 'ຫຼຸດຂະໜາດ bundle'
        },
        'set-tone': {
          body: 'ນັບແຕ່ເວລານີ້ເປັນຕົ້ນໄປ ໃຫ້ຕອບດ້ວຍ [tone, ເຊັ່ນ: ຫຍັນ ແລະ ສັ້ນ]. ຮັກສາໂຄ້ດ ແລະ commits ເປັນພາສາອັງກິດ.',
          title: 'ກຳນົດນ້ຳສຽງ'
        },
        'set-format': {
          body: 'ຕອບດ້ວຍຜົນລັດກ່ອນ, ຈາກນັ້ນຕາມດ້ວຍຂໍ້ມູນສະໜັບສະໜູນບໍ່ເກີນສາມແຖວ. ບໍ່ມີບົດນຳ, ບໍ່ມີບົດສະຫຼຸບໃນຕອນທ້າຍ.',
          title: 'ກຳນົດຮູບແບບການຕອບ'
        },
        'define-boundaries': {
          body: 'ຈື່ກົດເຫຼົ່ານີ້ສຳລັບໂຄງການນີ້: ໃຫ້ [ເຮັດສິ່ງນີ້] ສະເໝີ, ຫ້າມ [ເຮັດສິ່ງນັ້ນ] ເດັດຂາດ. ນຳໃຊ້ໂດຍບໍ່ຕ້ອງຖາມອີກ.',
          title: 'ກຳນົດສິ່ງທີ່ຄວນ ແລະ ບໍ່ຄວນເຮັດ'
        },
        'remember-context': {
          body: 'ເກັບສິ່ງນີ້ເປັນບໍລິບົດທີ່ຄົງທີ່: [fact]. ນຳໃຊ້ໃນເຊດຊັນຕໍ່ໄປໂດຍບໍ່ຕ້ອງຖາມ.',
          title: 'ຈື່ບໍລິບົດນີ້'
        },
        'explain-my-style': {
          body: 'ອ່ານຂໍ້ຄວາມຫຼ້າສຸດຂອງຂ້ອຍ ແລະ ອະທິບາຍຮູບແບບການເຮັດວຽກຂອງຂ້ອຍເປັນຫ້າຂໍ້, ຈາກນັ້ນບອກຂ້ອຍວ່າເຈົ້າຄວນປ່ຽນຫຍັງເພື່ອໃຫ້ເໝາະສົມ.',
          title: 'ອ່ານຮູບແບບຂອງຂ້ອຍ'
        },
        'release-checklist': {
          body: 'ຂຽນລາຍການກວດສອບການປ່ອຍເວີຊັນສຳລັບ [version]: ສິ່ງທີ່ໄດ້ຮັບການຢືນຢັນ, ສິ່ງທີ່ຈະຖືກສົ່ງອອກ, ສິ່ງທີ່ຈະຖືກປະກາດ, ແລະ ຕົວຈຸດຊະນວນການຍ້ອນກັບ.',
          title: 'ລາຍການກວດສອບການປ່ອຍ'
        },
        'migration-plan': {
          body: 'ຂຽນແຜນການຍ້າຍຂໍ້ມູນສຳລັບ [change]: ລຳດັບຂັ້ນຕອນ, ສິ່ງທີ່ສາມາດລັນສອງຄັ້ງໄດ້ຢ່າງປອດໄພ, ແລະ ວິທີການຢືນຢັນແຕ່ລະຂັ້ນຕອນ.',
          title: 'ແຜນການຍ້າຍຂໍ້ມູນ'
        },
        'test-plan': {
          body: 'ຂຽນແຜນການທົດສອບສຳລັບ [feature]: ກໍລະນີທີ່ສຳຄັນ, ໜຶ່ງການທົດສອບຕໍ່ໜຶ່ງກໍລະນີ, ແລະ ເຈົ້າຈະຂຽນອັນໃດເປັນອັນທຳອິດ.',
          title: 'ແຜນການທົດສອບ'
        },
        'risk-register': {
          body: 'ລາຍຊື່ຄວາມສ່ຽງຂອງ [plan] ພ້ອມດ້ວຍຄວາມເປັນໄປໄດ້, ຜົນກະທົບ ແລະ ສັນຍານເຕືອນເບື້ອງຕົ້ນທີ່ຖືກທີ່ສຸດສຳລັບແຕ່ລະຢ່າງ.',
          title: 'ທະບຽນຄວາມສ່ຽງ'
        },
        'rollback-plan': {
          body: 'ຂຽນແຜນການຍ້ອນກັບສຳລັບ [change]: ຂັ້ນຕອນການຍ້ອນກັບທີ່ຊັດເຈນ, ຂໍ້ມູນໃດທີ່ຕ້ອງຮັກສາໄວ້, ແລະ ວິທີພິສູດວ່າການຍ້ອນກັບເຮັດວຽກໄດ້.',
          title: 'ແຜນການຍ້ອນກັບ'
        },
        'debug-repro': {
          body: 'ສ້າງການຈຳລອງທີ່ນ້ອຍທີ່ສຸດຂອງ [bug] ແລະ ສະແດງໃຫ້ເຫັນວ່າການເຮັດວຽກຜິດພາດ. ຫ້າມແກ້ໄຂກ່ອນທີ່ການຈຳລອງຈະມີຄວາມໜ້າເຊື່ອຖື.',
          title: 'ສ້າງການຈຳລອງ'
        },
        'read-stacktrace': {
          body: 'ອ່ານ stack trace ນີ້, ລະບຸ frame ທຳອິດທີ່ເປັນຂອງພວກເຮົາ, ແລະ ບອກວ່າລະຫັດຢູ່ໃນສະຖານະໃດໃນເວລານັ້ນ.',
          title: 'ອ່ານ stack trace'
        },
        'flaky-test': {
          body: 'ຊອກຫາສາເຫດທີ່ [test] ບໍ່ຄົງທີ່: ມັນແມ່ນເລື່ອງເວລາ, ສະຖານະທີ່ໃຊ້ຮ່ວມກັນ ຫຼື ສະພາບແວດລ້ອມ? ລາຍງານຫຼັກຖານ, ຈາກນັ້ນແກ້ໄຂສາເຫດ.',
          title: 'ຈັດການການທົດສອບທີ່ບໍ່ຄົງທີ່'
        },
        'env-diff': {
          body: 'ປຽບທຽບສະພາບແວດລ້ອມທີ່ [thing] ເຮັດວຽກໄດ້ ກັບສະພາບແວດລ້ອມທີ່ມັນຜິດພາດ: ເວີຊັນ, ເສັ້ນທາງ, ຕົວປ່ຽນສະພາບແວດລ້ອມ, ການອະນຸຍາດ.',
          title: 'ປຽບທຽບສະພາບແວດລ້ອມ'
        },
        'recover-state': {
          body: 'ສະຖານະນີ້ເພພັງ: [symptom]. ກວດສອບວ່າສິ່ງໃດຍັງໃຊ້ການໄດ້, ສຳຮອງຂໍ້ມູນໄວ້, ຈາກນັ້ນສ້ອມແຊມເທື່ອລະຂັ້ນຕອນທີ່ສາມາດກວດສອບໄດ້.',
          title: 'ກູ້ຄືນສະຖານະທີ່ເພພັງ'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'ສະອາດ',
      review: 'ກວດສອບ',
      close: 'ປິດ',
      openChanges: 'ເປີດການປ່ຽນແປງ',
      openFile: 'ເປີດໄຟລ໌',
      stage: 'ຈັດເກັບ',
      unstage: 'ຖອນຈາກການຈັດເກັບ',
      stageAll: 'ຈັດເກັບທັງໝົດ',
      viewAsTree: 'ເບິ່ງເປັນຕົ້ນໄມ້',
      viewAsList: 'ເບິ່ງເປັນລາຍການ',
      revert: 'ກັບຄືນ',
      revertAll: 'ກັບຄືນທັງໝົດ',
      revertConfirm: 'ຍົກເລີກການປ່ຽນແປງຂອງໄຟລ໌ນີ້ ແລະ ກັບຄືນສູ່ສະຖານະທີ່ຄອມມິດແລ້ວຫຼືບໍ? ບໍ່ສາມາດຍົກເລີກໄດ້.',
      revertAllConfirm: 'ຍົກເລີກທຸກການປ່ຽນແປງ ແລະ ກັບຄືນໄຟລ໌ສູ່ສະຖານະທີ່ຄອມມິດແລ້ວຫຼືບໍ? ບໍ່ສາມາດຍົກເລີກໄດ້.',
      staged: 'ຈັດເກັບແລ້ວ',
      noChanges: 'ບໍ່ມີການປ່ຽນແປງ',
      notRepo: 'ບໍ່ແມ່ນບ່ອນເກັບ git',
      noDiff: 'ບໍ່ມີຄວາມແຕກຕ່າງໃຫ້ສະແດງ',
      scopeUncommitted: 'ຍັງບໍ່ຄອມມິດ',
      scopeBranch: 'ສາຂາ',
      scopeLastTurn: 'ຮອບສຸດທ້າຍ',
      commit: 'ຄອມມິດ',
      commitAndPush: 'ຄອມມິດ & ພຸຊ',
      generateCommitMessage: 'ສ້າງຂໍ້ຄວາມຄອມມິດ',
      stopGenerating: 'ຢຸດການສ້າງ',
      createPr: 'ສ້າງ PR',
      openPr: 'ເປີດ PR',
      ghMissing: 'ຕິດຕັ້ງ GitHub CLI (gh) ແລະ ເຂົ້າສູ່ລະບົບເພື່ອເປີດ PR',
      agentShip: 'ຂໍໃຫ້ OpenAmer ເປີດ PR',
      agentShipPrompt:
        'ກວດສອບການປ່ຽນແປງປັດຈຸບັນ, ຄອມມິດພວກມັນດ້ວຍຂໍ້ຄວາມ conventional-commit ທີ່ຊັດເຈນ, ພຸຊສາຂາ, ແລະ ເປີດ pull request.',
      newBranch: 'ສາຂາໃໝ່',
      worktrees: 'ເທຣີງານ',
      title: 'ພື້ນທີ່ເຮັດວຽກ',
      noBranch: 'ບໍ່ມີສາຂາ',
      detached: 'ແຍກອອກ',
      commitPlaceholder: 'ຂໍ້ຄວາມ (âŒ˜â†µ ເພື່ອຄອມມິດ)',
      changed: count => `${count} ປ່ຽນແປງ`,
      ahead: count => `${count} ມຸມໜ້າ`,
      behind: count => `${count} ຕາມຫຼັງ`,
      branchOffFrom: base => `ສ້າງແບຣນຊ໌ໃໝ່ຈາກ ${base}`,
      switchTo: branch => `ປ່ຽນໄປຫາ ${branch}`,
      switchFailed: branch => `ບໍ່ສາມາດປ່ຽນໄປຫາ ${branch}`
    },
    agents: 'ຕົວແທນ',
    running: 'ກຳລັງແລ່ນ',
    stop: 'ຢຸດ',
    dismiss: 'ປິດ',
    background: count => `${count} ພື້ນຫຼັງ`,
    subagents: count => `${count} ຕົວແທນຍ່ອຍ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ວຽກ ${done}/${total}`,
    exit: code => `ອອກ ${code}`
  },
  updates: {
    stages: {
      idle: 'ກຳລັງກຽມພ້ອມ…',
      prepare: 'ກຳລັງກຽມພ້ອມ…',
      fetch: 'ກຳລັງດາວໂຫລດ…',
      pull: 'ໃກ້ຈະສຳເລັດແລ້ວ…',
      pydeps: 'ກຳລັງສຳເລັດ…',
      update: 'ກຳລັງອັບເດດ OpenAmer…',
      rebuild: 'ກຳລັງສ້າງແອັບເດສກທັອບຄືນໃໝ່…',
      restart: 'ກຳລັງຣີສະຕາດ OpenAmer…',
      done: 'ອັບເດດສຳເລັດ',
      manual: 'ອັບເດດຈາກເທີມິນອນຂອງທ່ານ',
      guiSkew: 'ອັບເດດແອັບເດສກທັອບ',
      error: 'ອັບເດດຢຸດຊົ່ວຄາວ'
    },
    checking: 'ກຳລັງຊອກຫາການອັບເດດ…',
    checkFailedTitle: 'ບໍ່ສາມາດກວດສອບການອັບເດດໄດ້',
    tryAgain: 'ລອງອີກຄັ້ງ',
    notAvailableTitle: 'ບໍ່ມີການອັບເດດ',
    unsupportedMessage: 'ສະບັບນີ້ຂອງ OpenAmer ບໍ່ສາມາດອັບເດດຕົວເອງຈາກພາຍໃນແອັບໄດ້.',
    connectionRetry: 'ກວດສອບການເຊື່ອມຕໍ່ຂອງທ່ານແລ້ວລອງອີກຄັ້ງ.',
    latestBody: 'ທ່ານກຳລັງໃຊ້ສະບັບຫຼ້າສຸດຢູ່.',
    latestBodyBackend: 'ເບັກເອັນກຳລັງໃຊ້ສະບັບຫຼ້າສຸດຢູ່.',
    allSetTitle: 'ທຸກຢ່າງພ້ອມແລ້ວ',
    availableTitle: 'ມີການອັບເດດໃໝ່',
    availableBody: 'ສະບັບໃໝ່ຂອງ OpenAmer ພ້ອມຕິດຕັ້ງແລ້ວ.',
    availableTitleBackend: 'ມີການອັບເດດເບັກເອັນ',
    availableBodyBackend: 'ສະບັບໃໝ່ກວ່າຂອງເບັກເອັນ OpenAmer ທີ່ເຊື່ອມຕໍ່ຢູ່ ພ້ອມຕິດຕັ້ງແລ້ວ.',
    availableBodyNoChangelog: 'ສະບັບໃໝ່ກວ່າພ້ອມແລ້ວ. ບໍ່ມີໝາຍເຫດການປ່ອຍສຳລັບການຕິດຕັ້ງປະເພດນີ້.',
    updateNow: 'ອັບເດດຕອນນີ້',
    maybeLater: 'ໄວ້ພາຍຫຼັງ',
    manualTitle: 'ອັບເດດຈາກ terminal ຂອງທ່ານ',
    manualBody:
      'ທ່ານຕິດຕັ້ງ OpenAmer ຈາກ command line ດັ່ງນັ້ນການອັບເດດຈະແລ່ນຢູ່ທີ່ນັ້ນດ້ວຍ. ວາງສິ່ງນີ້ໃສ່ terminal ຂອງທ່ານ:',
    manualPickedUp: 'OpenAmer ຈະໃຊ້ເວີຊັນໃໝ່ໃນຄັ້ງຕໍ່ໄປທີ່ທ່ານເປີດມັນ.',
    guiSkewTitle: 'ອັບເດດແອັບເດສກທັອບ',
    guiSkewBody:
      'backend ຖືກອັບເດດແລ້ວ ແຕ່ແພັກເກດແອັບເດສກທັອບນີ້ບໍ່ປ່ຽນ. ອັບເດດ ຫຼື ຕິດຕັ້ງ OpenAmer desktop app ຄືນໃໝ່ (AppImage / .deb / .rpm ຂອງທ່ານ) ໃຫ້ກົງກັນ.',
    copy: 'ຄັດລອກ',
    copied: 'ຄັດລອກແລ້ວ',
    done: 'ສຳເລັດ',
    applyingBody:
      'ຕົວອັບເດດ OpenAmer ຈະເຮັດວຽກໃນໜ້າຕ່າງຂອງມັນເອງ ແລະ ຈະເປີດ OpenAmer ຄືນອັດຕະໂນມັດເມື່ອສຳເລັດ. ກະລຸນາຢ່າເປີດ OpenAmer ຄືນເອງລະຫວ່າງທີ່ກຳລັງອັບເດດ.',
    applyingBodyBackend:
      'backend ທາງໄກກຳລັງນຳໃຊ້ການອັບເດດ ແລະ ຈະຣີສະຕາດ. OpenAmer ຈະເຊື່ອມຕໍ່ຄືນອັດຕະໂນມັດເມື່ອມັນກັບມາ.',
    applyingClose: 'ໜ້າຕ່າງນີ້ຈະປິດລະຫວ່າງການອັບເດດ ແລ້ວ OpenAmer ຈະເປີດຄືນເອງ.',
    errorTitle: 'ອັບເດດບໍ່ສຳເລັດ',
    errorBody: 'ບໍ່ຕ້ອງກັງວົນ — ບໍ່ມີຫຍັງສູນຫາຍ. ທ່ານສາມາດລອງອີກຄັ້ງໄດ້ແລ້ວ.',
    notNow: 'ບໍ່ດຽວນີ້',
    applyStatus: {
      preparing: 'ກຳລັງອັບເດດ backend…',
      pulling: 'backend ກຳລັງອັບເດດ…',
      restarting: 'backend ກຳລັງຣີສະຕາດເພື່ອໂຫຼດການອັບເດດ…',
      notAvailable: 'ການອັບເດດບໍ່ມີສຳລັບ backend ນີ້.',
      failed: 'ການອັບເດດ backend ລົ້ມເຫຼວ.',
      noReturn: 'Backend ບໍ່ໄດ້ກັບມາອອນລາຍ. ການອັບເດດອາດບໍ່ສຳເລັດ — ກວດເບິ່ງໂຮສຕ໌ backend.'
    },
    appErrors: {
      updateLocked:
        'ຍົກເລີກການອັບເດດ: ມີໜ້າຕ່າງ OpenAmer ອື່ນ ຫຼື terminal ທີ່ກຳລັງລັນ openamer ກຳລັງກັກການຕິດຕັ້ງນີ້. ປິດມັນແລ້ວລອງໃໝ່.',
      updateFailed: 'ການອັບເດດບໍ່ສຳເລັດ. ບໍ່ຕ້ອງກັງວົນ — ບໍ່ມີຫຍັງເສຍຫາຍ. ທ່ານສາມາດລອງໃໝ່ໄດ້ດຽວນີ້.'
    },
    moreChanges: count => `+ ${count} ການປ່ຽນແປງ${count === 1 ? '' : 's'} ເພີ່ມເຕີມ.`
  },
  onboarding: {
    headerTitle: 'ມາຕັ້ງຄ່າ OpenAmer Agent ກັນ',
    headerDesc: 'ເຊື່ອມຕໍ່ຜູ້ໃຫ້ບໍລິການໂມເດລເພື່ອເລີ່ມສົນທະນາ. ຕົວເລືອກສ່ວນຫຼາຍໃຊ້ພຽງການຄລິກດຽວ.',
    preparingInstall: 'OpenAmer ກຳລັງຕິດຕັ້ງໃຫ້ສຳເລັດ. ປົກກະຕິແລ້ວໃຊ້ເວລາບໍ່ເຖິງໜຶ່ງນາທີໃນການເປີດໃຊ້ຄັ້ງທຳອິດ.',
    starting: 'ກຳລັງເປີດ OpenAmer…',
    lookingUpProviders: 'ກຳລັງຊອກຫາຜູ້ໃຫ້ບໍລິການ...',
    collapse: 'ຫຍໍ້',
    otherProviders: 'ຜູ້ໃຫ້ບໍລິການອື່ນໆ',
    haveApiKey: 'ຂ້ອຍມີລະຫັດ API',
    chooseLater: 'ຂ້ອຍຈະເລືອກຜູ້ໃຫ້ບໍລິການພາຍຫຼັງ',
    recommended: 'ແນະນຳ',
    connected: 'ເຊື່ອມຕໍ່ແລ້ວ',
    featuredPitch: 'ການສະໝັກຄັ້ງດຽວ, ໂມເດລລະດັບແນວໜ້າ 300+ — ວິທີທີ່ແນະນຳໃຫ້ໃຊ້ OpenAmer',
    fireworksPitch: 'API ໂມເດລໂດຍກົງ — ໂມເດລລະດັບແນວໜ້າທີ່ໂຮສໂດຍ Fireworks',
    openRouterPitch: 'ລະຫັດດຽວ, ໂມເດລຫຼາຍຮ້ອຍ — ຄ່າເລີ່ມຕົ້ນທີ່ໝັ້ນຄົງ',
    apiKeyOptions: {
      fireworks: {
        short: 'API ໂມເດລໂດຍກົງ',
        description: 'ເຂົ້າເຖິງໂມເດລທີ່ໂຮສໂດຍ Fireworks AI ໂດຍກົງ.'
      },
      openrouter: {
        short: 'ລະຫັດດຽວ, ໂມເດລຫຼາຍອັນ',
        description: 'ໂຮສໂມເດລຫຼາຍຮ້ອຍອັນຜ່ານລະຫັດດຽວ. ເໝາະເປັນຄ່າເລີ່ມຕົ້ນສຳລັບການຕິດຕັ້ງໃໝ່.'
      },
      openai: {
        short: 'ໂມເດລລະດັບ GPT',
        description: 'ເຂົ້າເຖິງໂມເດລຂອງ OpenAI ໂດຍກົງ.'
      },
      gemini: {
        short: 'ໂມເດລ Gemini',
        description: 'ເຂົ້າເຖິງໂມເດລ Google Gemini ໂດຍກົງ.'
      },
      xai: {
        short: 'ໂມເດລ Grok',
        description: 'ເຂົ້າເຖິງໂມເດລ xAI Grok ໂດຍກົງ.'
      },
      local: {
        short: 'ໂຮສຕ໌ຕົວເອງ',
        description:
          'ຕັ້ງ OpenAmer ໃຫ້ໃຊ້ endpoint ທ້ອງຖິ່ນ ຫຼື ໂຮສຕ໌ຕົວເອງທີ່ເຂົ້າກັນໄດ້ກັບ OpenAI (vLLM, llama.cpp, Ollama, ແລະອື່ນໆ).'
      }
    },
    backToSignIn: 'ກັບໄປການເຂົ້າສູ່ລະບົບ',
    getKey: 'ຮັບກະແຈ',
    replaceCurrent: 'ແທນຄ່າປັດຈຸບັນ',
    pasteApiKey: 'ວາງກະແຈ API',
    localApiKeyPlaceholder: 'ກະແຈ API (ທາງເລືອກ — ສະເພາະເມື່ອ endpoint ຂອງທ່ານຕ້ອງການ)',
    couldNotSave: 'ບໍ່ສາມາດບັນທຶກຂໍ້ມູນປະກອບຕົວຕົນໄດ້.',
    connecting: 'ກຳລັງເຊື່ອມຕໍ່',
    update: 'ອັບເດດ',
    flowSubtitles: {
      pkce: 'ເປີດບຣາວເຊີຂອງທ່ານເພື່ອເຂົ້າສູ່ລະບົບ ແລ້ວສືບຕໍ່ຢູ່ນີ້',
      device_code: 'ເປີດໜ້າກວດສອບໃນບຣາວເຊີຂອງທ່ານ — OpenAmer ເຊື່ອມຕໍ່ອັດຕະໂນມັດ',
      external: 'ເຂົ້າສູ່ລະບົບຄັ້ງດຽວໃນ terminal ຂອງທ່ານ ແລ້ວກັບມາຫ້ອງແຊັດ'
    },
    signInFailed: 'ເຂົ້າສູ່ລະບົບລົ້ມເຫຼວ. ລອງອີກຄັ້ງ.',
    pickDifferentProvider: 'ເລືອກຜູ້ໃຫ້ບໍລິການອື່ນ',
    authorizeThere: 'ອະນຸຍາດ OpenAmer ທີ່ນັ້ນ.',
    copyAuthCode: 'ຄັດລອກລະຫັດອະນຸຍາດແລ້ວວາງລົງຂ້າງລຸ່ມ.',
    pasteAuthCode: 'ວາງລະຫັດອະນຸຍາດ',
    reopenAuthPage: 'ເປີດໜ້າອະນຸຍາດຄືນໃໝ່',
    reopenSignInPage: 'ເປີດໜ້າເຂົ້າສູ່ລະບົບຄືນໃໝ່',
    waitingAuthorize: 'ກຳລັງລໍຖ້າໃຫ້ທ່ານອະນຸຍາດ...',
    signedIn: 'ຂ້ອຍເຂົ້າສູ່ລະບົບແລ້ວ',
    reopenVerification: 'ເປີດໜ້າຢືນຢັນຄືນໃໝ່',
    copy: 'ຄັດລອກ',
    defaultModel: 'ໂມເດລເລີ່ມຕົ້ນ',
    freeTier: 'ລະດັບຟຣີ',
    pro: 'ໂປ',
    free: 'ຟຣີ',
    change: 'ປ່ຽນ',
    startChatting: 'ເລີ່ມ',
    startingSignIn: provider => `ກຳລັງເລີ່ມການເຂົ້າສູ່ລະບົບສຳລັບ ${provider}...`,
    verifyingCode: provider => `ກຳລັງກວດສອບລະຫັດຂອງທ່ານກັບ ${provider}...`,
    connectedProvider: provider => `ເຊື່ອມຕໍ່ ${provider} ແລ້ວ`,
    connectedPicking: provider => `ເຊື່ອມຕໍ່ ${provider} ແລ້ວ. ກຳລັງເລືອກໂມເດນເລີ່ມຕົ້ນ...`,
    signInWith: provider => `ເຂົ້າສູ່ລະບົບດ້ວຍ ${provider}`,
    openedBrowser: provider => `ພວກເຮົາໄດ້ເປີດ ${provider} ໃນບຣາວເຊີຂອງທ່ານ.`,
    autoBrowser: provider =>
      `ພວກເຮົາໄດ້ເປີດ ${provider} ໃນບຣາວເຊີຂອງທ່ານ. ກະລຸນາອະນຸຍາດ OpenAmer ຢູ່ທີ່ນັ້ນ ແລ້ວທ່ານຈະຖືກເຊື່ອມຕໍ່ໂດຍອັດຕະໂນມັດ — ບໍ່ຈຳເປັນຕ້ອງຄັດລອກ ຫຼື ວາງ.`,
    externalPending: provider =>
      `${provider} ເຂົ້າສູ່ລະບົບຜ່ານ CLI ຂອງມັນເອງ. ໃຫ້ລັນຄຳສັ່ງນີ້ໃນ terminal, ຈາກນັ້ນກັບມາເລືອກ "ຂ້ອຍເຂົ້າສູ່ລະບົບແລ້ວ":`,
    deviceCodeOpened: provider => `ພວກເຮົາໄດ້ເປີດ ${provider} ໃນບຣາວເຊີຂອງທ່ານ. ກະລຸນາປ້ອນລະຫັດນີ້ຢູ່ທີ່ນັ້ນ:`,
    price: (input, output) => `${input} ເຂົ້າ / ${output} ອອກ ຕໍ່ Mtok`,
    docs: provider => `ເອກະສານ ${provider}`
  },
  shell: {
    modelOptions: {
      noOptions: 'ບໍ່ມີຕົວເລືອກສຳລັບຮູບແບບນີ້',
      options: 'ຕົວເລືອກ',
      thinking: 'ກຳລັງຄິດ',
      fast: 'ໄວ',
      effort: 'ຄວາມພະຍາຍາມ',
      minimal: 'ໜ້ອຍທີ່ສຸດ',
      low: 'ຕ່ຳ',
      medium: 'ກາງ',
      high: 'ສູງ',
      xhigh: 'ສູງພິເສດ',
      max: 'ສູງສຸດ',
      ultra: 'ອຸລຕຣາ',
      updateFailed: 'ອັບເດດຕົວເລືອກຮູບແບບລົ້ມເຫຼວ',
      fastFailed: 'ອັບເດດໂໝດໄວລົ້ມເຫຼວ'
    },
    gatewayMenu: {
      gateway: 'ເກດເວ',
      connected: 'ເຊື່ອມຕໍ່ແລ້ວ',
      connecting: 'ກຳລັງເຊື່ອມຕໍ່',
      offline: 'ອອບໄລນ໌',
      inferenceReady: 'ພ້ອມອະນຸມານ',
      inferenceNotReady: 'ຍັງບໍ່ພ້ອມອະນຸມານ',
      checkingInference: 'ກຳລັງກວດສອບການອະນຸມານ',
      disconnected: 'ບໍ່ໄດ້ເຊື່ອມຕໍ່',
      openSystem: 'ເປີດແຜງລະບົບ',
      recentActivity: 'ການເຄື່ອນໄຫວລ່າສຸດ',
      viewAllLogs: 'ເບິ່ງບັນທຶກທັງໝົດ →',
      messagingPlatforms: 'ແພລດຟອມສົ່ງຂໍ້ຄວາມ',
      connection: label => `ການເຊື່ອມຕໍ່: ${label}`
    },
    statusbar: {
      openModelPicker: 'ເປີດຕົວເລືອກໂມເດລ',
      modelPinned: 'ປັກໝຸດໂດຍທ່ານ; ແຊັດໃໝ່ຈະໃຊ້ອັນນີ້ແທນຄ່າເລີ່ມຕົ້ນໃນການຕັ້ງຄ່າ',
      unknown: 'ບໍ່ຮູ້',
      restart: 'ເລີ່ມໃໝ່',
      update: 'ອັບເດດ',
      updateInProgress: 'ກຳລັງອັບເດດ',
      closeCommandCenter: 'ປິດສູນບັນຊາການ',
      openCommandCenter: 'ເປີດສູນບັນຊາການ',
      showTerminal: 'ສະແດງເທີມິນອລ',
      hideTerminal: 'ເຊື່ອງເທີມິນອລ',
      gateway: 'ປະຕູຜ່ານ',
      gatewayReady: 'ພ້ອມ',
      gatewayNeedsSetup: 'ຕ້ອງຕັ້ງຄ່າ',
      gatewayChecking: 'ກຳລັງກວດສອບ',
      gatewayConnecting: 'ກຳລັງເຊື່ອມຕໍ່',
      gatewayOffline: 'ອອບໄລນ໌',
      gatewayRestarting: 'ກຳລັງເລີ່ມໃໝ່…',
      gatewayTitle: 'ສະຖານະປະຕູຜ່ານການອະນຸມານຂອງ OpenAmer',
      agents: 'ຕົວແທນ',
      closeAgents: 'ປິດຕົວແທນ',
      openAgents: 'ເປີດຕົວແທນ',
      openCron: 'ເປີດວຽກ Cron',
      webhooks: 'ເວັບຮຸກ',
      openWebhooks: 'ເປີດເວັບຮຸກ',
      starmap: 'ກຣາຟຄວາມຈຳ',
      openStarmap: 'ເປີດກຣາຟຄວາມຈຳ',
      turnRunning: 'ກຳລັງແລ່ນ',
      currentTurnElapsed: 'ເວລາຜ່ານໄປຂອງຮອບປັດຈຸບັນ',
      contextUsage: 'ການໃຊ້ບໍລິບົດ',
      contextUsagePanel: {
        categories: {
          conversation: 'ການສົນທະນາ',
          memory: 'ຄວາມຈຳ',
          rules: 'ກົດລະບຽບ',
          skills: 'ທັກສະ',
          subagent_definitions: 'ຄຳນິຍາມຕົວແທນຍ່ອຍ',
          system_prompt: 'ຄຳສັ່ງລະບົບ',
          tool_definitions: 'ຄຳນິຍາມເຄື່ອງມື',
          mcp: 'ເອັມຊີພີ'
        },
        empty: 'ຍັງບໍ່ມີຂໍ້ມູນບໍລິບົດ',
        loading: 'ກຳລັງໂຫລດລາຍລະອຽດ…',
        title: 'ການໃຊ້ບໍລິບົດ',
        percentFull: percent => `ເຕັມ ${percent}%`,
        tokenSummary: (used, max) => `${used} / ${max} ໂຕແກນ`
      },
      openContextUsage: 'ເປີດລາຍລະອຽດການໃຊ້ບໍລິບົດ',
      session: 'ເຊສຊັນ',
      runtimeSessionElapsed: 'ເວລາເຊສຊັນທີ່ໃຊ້ໄປ',
      yoloOn: 'YOLO ເປີດ — ອະນຸມັດຄຳສັ່ງອັນຕະລາຍອັດຕະໂນມັດ. ຄລິກເພື່ອປິດ. Shift+click ສະຫຼັບມັນທົ່ວໂລກ.',
      yoloOff: 'YOLO ປິດ — ຄລິກເພື່ອອະນຸມັດຄຳສັ່ງອັນຕະລາຍອັດຕະໂນມັດ. Shift+click ສະຫຼັບມັນທົ່ວໂລກ.',
      modelNone: 'ບໍ່ມີ',
      noModel: 'ບໍ່ມີໂມເດລ',
      switchModel: 'ປ່ຽນໂມເດລ',
      cron: 'ຄຣອນ',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ຫຼັງ ${branch}`,
      desktopVersion: version => `OpenAmer ເດດສະກດຕອບ v${version}`,
      backendVersion: version => `ແບັກເອັນ v${version}`,
      clientLabel: version => `ລູກຄ້າ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ຕ່າງໆ: ${host}`,
      connectionCloud: host => `ເມັກ: ${host}`,
      connectionCloudTooltip: host => `ເຊື່ອມຕໍ່ກັບ OpenAmer Cloud ທີ່ ${host} · ຄລິກເພື່ອຈັດການ`,
      connectionSshTooltip: host => `ເຊື່ອມຕໍ່ຜ່ານ SSH ຫາ ${host} · ຄລິກເພື່ອຈັດການ`,
      connectionRemoteTooltip: host => `ເຊື່ອມຕໍ່ກັບ remote backend ${host} · ຄລິກເພື່ອຈັດການ`,
      backendLabel: version => `Backend v${version}`,
      commit: sha => `ການຢືນຢັນ ${sha}`,
      branch: branch => `ສາຂາ ${branch}`,
      subagents: count => `${count} ສັບແອນ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ລົ້ມເຫຼວ`,
      running: count => `${count} ກຳລັງເຮັດວຽກ`,
      modelTitle: (provider, model) => `ໂມເດນ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'ໂໝດການອະນຸມັດ',
      manual: 'ດ້ວຍມື',
      manualDescription: 'ຖາມກ່ອນການກະທຳທີ່ຕ້ອງການອະນຸມັດ',
      smart: 'ສະຫຼາດ',
      smartDescription: 'ປະເມີນການກະທຳອັດຕະໂນມັດ ແລະ ຖາມເມື່ອຈຳເປັນ',
      off: 'ປິດ',
      offDescription: 'ແລ່ນໂດຍບໍ່ມີການຖາມອະນຸມັດ',
      ariaLabel: mode => `ໂໝດການອະນຸມັດ: ${mode}`
    },
    windowControls: 'ການຄວບຄຸມໜ້າຕ່າງ',
    paneControls: 'ການຄວບຄຸມແຜງ',
    appControls: 'ການຄວບຄຸມແອັບ',
    modelMenu: {
      search: 'ຄົ້ນຫາໂມເດລ',
      noModels: 'ບໍ່ພົບໂມເດລ',
      editModels: 'ແກ້ໄຂໂມເດລ…',
      refreshModels: 'ໂຫຼດໂມເດລຄືນໃໝ່',
      fast: 'ໄວ'
    }
  },
  rightSidebar: {
    aria: 'ແຖບຂ້າງຂວາ',
    panelsAria: 'ແຜງແຖບຂ້າງຂວາ',
    files: 'ລະບົບໄຟລ໌',
    terminal: 'ເທີມິນອລ',
    noFolderSelected: 'ບໍ່ໄດ້ເລືອກໂຟນເດີ',
    changeCwdTitle: 'ປ່ຽນໂຟນເດີທີ່ເຮັດວຽກ',
    remotePickerTitle: 'ເລືອກໂຟນເດີທາງໄກ',
    remotePickerDescription: 'ເບິ່ງໂຟນເດີໃນເບັກເອນທີ່ເຊື່ອມຕໍ່ແລ້ວ.',
    remotePickerSelect: 'ເລືອກໂຟນເດີ',
    openFolder: 'ເປີດໂຟນເດີ',
    refreshTree: 'ໂຫຼດຕົ້ນໄມ້ຄືນໃໝ່',
    collapseAll: 'ຫຍໍ້ໂຟນເດີທັງໝົດ',
    previewUnavailable: 'ບໍ່ສາມາດເບິ່ງຕົວຢ່າງໄດ້',
    noProjectTitle: 'ບໍ່ມີໂຄງການ',
    noProjectBody: 'ເປີດໂຄງການເພື່ອເບິ່ງໄຟລ໌ ແລະ ກວດເບິ່ງການປ່ຽນແປງ.',
    noProjectOpen: 'ບໍ່ໄດ້ເປີດໂຄງການ',
    noDiffs: 'ບໍ່ມີຄວາມແຕກຕ່າງ',
    unreadableTitle: 'ອ່ານບໍ່ໄດ້',
    emptyTitle: 'ຫວ່າງເປົ່າ',
    emptyBody: 'ໂຟນເດີນີ້ຫວ່າງເປົ່າ.',
    treeErrorTitle: 'ຂໍ້ຜິດພາດຕົ້ນໄມ້',
    treeErrorBody: 'ຕົ້ນໄມ້ໄຟລ໌ເກີດຂໍ້ຜິດພາດໃນການສະແດງໂຟນເດີນີ້.',
    tryAgain: 'ລອງອີກຄັ້ງ',
    loadingTree: 'ກຳລັງໂຫຼດຕົ້ນໄມ້ໄຟລ໌',
    loadingFiles: 'ກຳລັງໂຫຼດໄຟລ໌',
    terminalHide: 'ເຊື່ອງເທີມິນອລ',
    terminalsAria: 'ເທີມິນອລ',
    terminalNew: 'ເທີມິນອລໃໝ່',
    terminalCloseOthers: 'ປິດອັນອື່ນ',
    terminalCloseAll: 'ປິດທັງໝົດ',
    addToChat: 'ເພີ່ມໃສ່ແຊັດ',
    folderTip: cwd => `${cwd} — ຄລິກເພື່ອປ່ຽນໂຟນເດີ`,
    couldNotPreview: path => `ບໍ່ສາມາດສະແດງຕົວຢ່າງ ${path} ໄດ້`,
    unreadableBody: error => `ບໍ່ສາມາດອ່ານໂຟນເດີນີ້ໄດ້ (${error}).`
  },
  preview: {
    tab: 'ພຣີວິວ',
    closeOthers: 'ປິດອັນອື່ນ',
    closeToRight: 'ປິດທາງຂວາ',
    closeAll: 'ປິດທັງໝົດ',
    closePane: 'ປິດແຜງພຣີວິວ',
    loading: 'ກຳລັງໂຫຼດພຣີວິວ',
    unavailable: 'ພຣີວິວບໍ່ພ້ອມໃຊ້',
    overwrite: 'ຂຽນທັບ',
    discardReload: 'ຖິ້ມ & ໂຫຼດຄືນໃໝ່',
    console: {
      deselect: 'ຍົກເລີກການເລືອກລາຍການ',
      select: 'ເລືອກລາຍການ',
      copyFailed: 'ບໍ່ສາມາດຄັດລອກຜົນອອກຄອນໂຊນໄດ້',
      copyEntry: 'ຄັດລອກລາຍການນີ້',
      sendEntry: 'ສົ່ງລາຍການນີ້ໄປຫາສົນທະນາ',
      resize: 'ປັບຂະໜາດຄອນໂຊນພຣີວິວ',
      title: 'ຄອນໂຊນພຣີວິວ',
      sendToChat: 'ສົ່ງໄປຫາສົນທະນາ',
      copySelected: 'ຄັດລອກທີ່ເລືອກໄປຄລິບບອດ',
      copyAll: 'ຄັດລອກທັງໝົດໄປຄລິບບອດ',
      copy: 'ຄັດລອກ',
      clear: 'ລຶບ',
      empty: 'ຍັງບໍ່ມີຂໍ້ຄວາມຄອນໂຊນ.',
      promptHeader: 'ຄອນໂຊນພຣີວິວ:',
      sentTitle: 'ສົ່ງໄປຫາສົນທະນາແລ້ວ',
      messages: count => `ຂໍ້ຄວາມຄອນໂຊລ ${count}`,
      selected: count => `ເລືອກ ${count}`,
      sentMessage: count => `ເພີ່ມບັນທຶກ ${count} ${count === 1 ? 'y' : 'ies'} ໃສ່ composer`
    },
    web: {
      appFailedToBoot: 'ແອັບພຣີວິວເລີ່ມຕົ້ນບໍ່ສຳເລັດ',
      serverNotFound: 'ບໍ່ພົບເຊີຟເວີ',
      failedToLoad: 'ພຣີວິວໂຫຼດບໍ່ສຳເລັດ',
      tryAgain: 'ລອງອີກຄັ້ງ',
      restarting: 'OpenAmer ກຳລັງຣີສະຕາດ...',
      askRestart: 'ຂໍໃຫ້ OpenAmer ຣີສະຕາດເຊີບເວີ',
      restartingTitle: 'ກຳລັງຣີສະຕາດເຊີບເວີພຣີວິວ',
      restartingMessage: 'OpenAmer ກຳລັງເຮັດວຽກຢູ່ເບື້ອງຫຼັງ. ເບິ່ງຄອນໂຊນພຣີວິວເພື່ອຕິດຕາມຄວາມຄືບໜ້າ.',
      restartFailed: 'ການຣີສະຕາດເຊີບເວີລົ້ມເຫຼວ',
      hideConsole: 'ເຊື່ອງຄອນໂຊນພຣີວິວ',
      showConsole: 'ສະແດງຄອນໂຊນພຣີວິວ',
      hideDevTools: 'ເຊື່ອງ DevTools ພຣີວິວ',
      openDevTools: 'ເປີດ DevTools ພຣີວິວ',
      unknownError: 'ຂໍ້ຜິດພາດທີ່ບໍ່ຮູ້ຈັກ',
      restartedTitle: 'ຣີສະຕາດເຊີບເວີພຣີວິວແລ້ວ',
      reloadingNow: 'ກຳລັງໂຫຼດພຣີວິວຄືນໃໝ່ຕອນນີ້.',
      restartFailedTitle: 'ການຣີສະຕາດພຣີວິວລົ້ມເຫຼວ',
      restartFailedMessage: 'OpenAmer ບໍ່ສາມາດຣີສະຕາດເຊີບເວີໄດ້.',
      stillWorking: 'OpenAmer ຍັງກຳລັງເຮັດວຽກ ແຕ່ຍັງບໍ່ມີຜົນການຣີສະຕາດສົ່ງມາ. ຄຳສັ່ງເຊີບເວີອາດກຳລັງແລ່ນຢູ່ພາກໜ້າ.',
      workspaceReloading: 'ພື້ນທີ່ວຽກປ່ຽນແລ້ວ, ກຳລັງໂຫຼດພຣີວິວຄືນໃໝ່',
      moduleMimeDescription:
        'ສະຄຣິບໂມດູນຖືກເສີບດ້ວຍປະເພດ MIME ທີ່ຜິດ. ໂດຍປົກກະຕິໝາຍຄວາມວ່າເຊີບເວີໄຟລ໌ສະຖິດກຳລັງເສີບແອັບ Vite/React ແທນເຊີບເວີພັດທະນາໂຄງການ.',
      unreachableDescription: 'ບໍ່ສາມາດເຂົ້າເຖິງໜ້າພຣີວິວໄດ້.',
      fallbackTitle: 'ພຣີວິວ',
      lookingRestart: taskId => `OpenAmer ກຳລັງຊອກຫາ preview server ເພື່ອເລີ່ມໃໝ່ (${taskId})`,
      startRestartFailed: message => `ບໍ່ສາມາດເລີ່ມການ restart server ໄດ້: ${message}`,
      finishedRestarting: message => `OpenAmer restart preview server ສຳເລັດແລ້ວ ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart server ຫຼົ້ມເຫຼວ: ${message}`,
      fileChanged: url => `ໄຟລ໌ປ່ຽນແປງ, ກຳລັງໂຫຼດ preview ໃໝ່: ${url}`,
      filesChanged: (count, url) => `ໄຟລ໌ປ່ຽນແປງ ${count} ບ່ອນ, ກຳລັງໂຫຼດ preview ໃໝ່: ${url}`,
      watchFailed: message => `ບໍ່ສາມາດຕິດຕາມໄຟລ໌ preview ໄດ້: ${message}`,
      loadFailedConsole: (code, message) => `ໂຫຼດຫຼົ້ມເຫຼວ ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ເປີດ ${url}`
    },
    opening: 'ກຳລັງເປີດ...',
    hide: 'ເຊື່ອງ',
    openPreview: 'ເປີດຕົວຢ່າງ',
    openInBrowser: 'ເປີດໃນບຣາວເຊີ',
    sourceLineTitle: 'ຄລິກເພື່ອເລືອກ · shift-ຄລິກເພື່ອຂະຫຍາຍ · ລາກໄປທີ່ຊ່ອງຂຽນ',
    source: 'ແຫຼ່ງ',
    renderedPreview: 'ເບິ່ງລ່ວງໜ້າ',
    diff: 'ຄວາມແຕກຕ່າງ',
    unknownSize: 'ຂະໜາດບໍ່ຊັດເຈນ',
    binaryTitle: 'ນີ້ເບິ່ງຄືໄຟລ໌ໄບນາຣີ',
    largeTitle: 'ໄຟລ໌ນີ້ມີຂະໜາດໃຫຍ່',
    previewAnyway: 'ເບິ່ງລ່ວງໜ້າຕໍ່ໄປ',
    truncated: 'ກຳລັງສະແດງ 512 KB ທຳອິດ.',
    noInlineTitle: 'ບໍ່ມີການເບິ່ງລ່ວງໜ້າໃນແຖວ',
    edit: 'ແກ້ໄຂ',
    editing: 'ກຳລັງແກ້ໄຂ',
    unsavedChanges: 'ການປ່ຽນແປງທີ່ຍັງບໍ່ໄດ້ບັນທຶກ',
    diskChangedTitle: 'ໄຟລ໌ປ່ຽນແປງໃນດິສກ໌',
    diskChangedBody: 'ໄຟລ໌ນີ້ຖືກປ່ຽນແປງຕັ້ງແຕ່ທ່ານເປີດມັນ. ຂຽນທັບດ້ວຍເວີຊັນຂອງທ່ານ, ຫຼືຍົກເລີກການແກ້ໄຂ ແລະໂຫຼດຄືນ?',
    linkHint: 'âŒ˜/Ctrl-click ເພື່ອແຜງເບິ່ງຕົວຢ່າງ',
    closeTab: label => `ປິດ ${label}`,
    binaryBody: label => `ການສະແດງຕົວຢ່າງ ${label} ອາດຈະສະແດງຂໍ້ຄວາມທີ່ອ່ານບໍ່ອອກ.`,
    largeBody: (label, size) => `${label} ມີຂະໜາດ ${size}. OpenAmer ຈະສະແດງພຽງແຕ່ 512 KB ທຳອິດເທົ່ານັ້ນ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ຍັງສາມາດຕິດເປັນບໍລິບົດໄດ້.`,
    saveFailed: message => `ບໍ່ສາມາດບັນທຶກໄດ້: ${message}`
  },
  zones: {
    custom: 'ກຳນົດເອງ',
    newGridLayout: 'ຮູບແບບຕາຂ່າຍໃໝ່',
    saveCurrentAs: 'ບັນທຶກການຈັດວາງປັດຈຸບັນເປັນແມ່ແບບ',
    nameLayoutPlaceholder: 'ຕັ້ງຊື່ຮູບແບບນີ້…',
    zoneEditorTitle: 'ຕົວແກ້ໄຂໂຊນ',
    editorHintPre: 'ຄລິກເພື່ອແຍກ ·',
    editorHintPost: 'ພິກເສັ້ນ · ລາກຂ້າມໂຊນເພື່ອລວມ · ລາກຂອບຮ່ວມເພື່ອປັບຂະໜາດ',
    templateColumns: 'ຄໍລຳ',
    templateRows: 'ແຖວ',
    templateGrid: 'ຕາຂ່າຍ',
    templatePriority: 'ບຸລິມະສິດ',
    saveApply: 'ບັນທຶກ ແລະ ນຳໃຊ້',
    notExpressible: 'ການຈັດວາງນີ້ສອດກັນ (ກັງຫັນ) — ຍັງບໍ່ສາມາດສະແດງເປັນການແຍກແບບຊ້ອນກັນໄດ້',
    showHeader: 'ສະແດງຫົວຂໍ້',
    hideHeader: 'ເຊື່ອງຫົວຂໍ້',
    minimize: 'ຫຍໍ້ລົງ',
    restore: 'ຟື້ນຟູ',
    closeRunningTitle: 'ປິດແທັບທີ່ກຳລັງເຮັດວຽກ?',
    closeRunningBody:
      'ແຊັດນີ້ຍັງກຳລັງເຮັດວຽກ (ຫຼືລໍຖ້າການປ້ອນຂອງທ່ານ). ການປິດແທັບຈະເຊື່ອງມັນ — ເຊສຊັນຍັງຮັກສາຄວາມຄືບໜ້າ ແລະສາມາດເປີດຄືນໄດ້ຈາກແຖບຂ້າງ.',
    closeRunningConfirm: 'ປິດແທັບ',
    closeOthers: 'ປິດອື່ນໆ',
    closeToRight: 'ປິດທາງຂວາ',
    closeAll: 'ປິດທັງໝົດ',
    newSessionTab: 'ແທັບເຊສຊັນໃໝ່',
    dirUp: 'ຂຶ້ນ',
    dirDown: 'ລົງ',
    dirLeft: 'ຊ້າຍ',
    dirRight: 'ຂວາ',
    pluginDisabledBody: 'ເປີດໃຊ້ຄືນໃນ ການຕັ້ງຄ່າ → ປລັກອິນ ເພື່ອເອົາແຜງກັບຄືນມາ.',
    editTitle: 'ການຈັດວາງ',
    editHint: 'ເລືອກການຈັດວາງ ຫຼື ລາກແຜງລະຫວ່າງໂຊນ. ຄລິກຂວາໂຊນເພື່ອແບ່ງ.',
    reset: 'ຕັ້ງຄືນໃໝ່',
    templates: 'ແມ່ແບບ',
    split: dir => `ແຍກ ${dir}`,
    move: dir => `ຍ້າຍ ${dir}`,
    pluginDisabled: pluginId => `ປິດການໃຊ້ງານປລັກອິນ "${pluginId}"`,
    missingPane: paneId => `ບໍ່ພົບ pane: ${paneId}`,
    deletePreset: name => `ລຶບ ${name}`,
    zoneTag: index => `ໂຊນ ${index}`,
    mergeZones: count => `ລວມໂຊນ ${count}`,
    customZoneName: count => `ໂຊນ ${count} ແບບກຳນົດເອງ`,
    layoutNamePlaceholder: fallback => `ຊື່ Layout (${fallback})`,
    zoneCount: count => `ໂຊນ ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'ກຳລັງໂຫຼດເຊສຊັນ',
      showEarlier: 'ສະແດງຂໍ້ຄວາມກ່ອນໜ້າ',
      loadingResponse: 'OpenAmer ກຳລັງໂຫຼດການຕອບສະໜອງ',
      thinking: 'ກຳລັງຄິດ',
      copy: 'ຄັດລອກ',
      refresh: 'ໂຫຼດໃໝ່',
      moreActions: 'ການກະທຳເພີ່ມເຕີມ',
      branchNewChat: 'ແຍກສາຂາໃນແຊັດໃໝ່',
      dismissError: 'ປິດຂໍ້ຜິດພາດ',
      readAloudFailed: 'ອ່ານອອກສຽງບໍ່ສຳເລັດ',
      preparingAudio: 'ກຳລັງກະກຽມສຽງ...',
      stopReading: 'ຢຸດອ່ານ',
      readAloud: 'ອ່ານອອກສຽງ',
      editMessage: 'ແກ້ໄຂຂໍ້ຄວາມ',
      expandMessage: 'ຂະຫຍາຍຂໍ້ຄວາມ',
      scrollToBottom: 'ເລື່ອນລົງລຸ່ມສຸດ',
      stop: 'ຢຸດ',
      restorePrevious: 'ກູ້ຄືນຈຸດກວດກາກ່ອນໜ້າ',
      restoreCheckpoint: 'ກູ້ຄືນຈຸດກວດກາ',
      restoreFromHere: 'ກູ້ຄືນຈຸດກວດກາ — ລັນຄືນຈາກຄຳສັ່ງນີ້',
      restoreTitle: 'ກູ້ຄືນໄປຈຸດກວດການີ້ບໍ?',
      restoreBody: 'ທຸກຢ່າງຫຼັງຄຳສັ່ງນີ້ຈະຖືກລຶບອອກຈາກການສົນທະນາ ແລະ ຄຳສັ່ງຈະຖືກລັນຄືນຈາກນີ້',
      restoreConfirm: 'ກູ້ຄືນ ແລະ ລັນຄືນ',
      restoreNext: 'ກູ້ຄືນຈຸດກວດກາຖັດໄປ',
      goForward: 'ໄປໜ້າ',
      sendEdited: 'ສົ່ງຂໍ້ຄວາມທີ່ແກ້ໄຂ',
      attachingFile: 'ກຳລັງແນບ…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ມື້ນີ້, ${time}`,
      yesterday: time => `ມື້ວານນີ້, ${time}`
    },
    approval: {
      gatewayDisconnected: 'ເກດເວ OpenAmer ບໍ່ໄດ້ເຊື່ອມຕໍ່',
      sendFailed: 'ສົ່ງຄຳຕອບອະນຸມັດບໍ່ໄດ້',
      run: 'ແລ່ນ',
      command: 'ຄຳສັ່ງ',
      moreOptions: 'ຕົວເລືອກອະນຸມັດເພີ່ມເຕີມ',
      allowSession: 'ອະນຸຍາດເຊສຊັນນີ້',
      alwaysAllowMenu: 'ອະນຸຍາດສະເໝີ…',
      jumpToApproval: 'ຕ້ອງອະນຸມັດ',
      reject: 'ປະຕິເສດ',
      alwaysTitle: 'ອະນຸຍາດຄຳສັ່ງນີ້ສະເໝີບໍ?',
      alwaysAllow: 'ອະນຸຍາດສະເໝີ',
      alwaysDescription: pattern =>
        `ສິ່ງນີ້ຈະເພີ່ມຮູບແບບ “${pattern}” ໃສ່ລາຍຊື່ທີ່ອະນຸຍາດຖາວອນ (~/.openamer/config.yaml). OpenAmer ຈະບໍ່ຖາມອີກສຳລັບຄຳສັ່ງແບບນີ້ — ໃນເຊດຊັນນີ້ ຫຼື ໃນອະນາຄົດ.`
    },
    clarify: {
      notReady: 'ຄຳຮ້ອງຂໍຊີ້ແຈງຍັງບໍ່ພ້ອມ',
      gatewayDisconnected: 'ເກດເວ OpenAmer ບໍ່ໄດ້ເຊື່ອມຕໍ່',
      sendFailed: 'ສົ່ງຄຳຕອບຊີ້ແຈງບໍ່ໄດ້',
      loadingQuestion: 'ກຳລັງໂຫຼດຄຳຖາມ…',
      other: 'ອື່ນໆ (ພິມຄຳຕອບຂອງທ່ານ)',
      placeholder: 'ພິມຄຳຕອບຂອງທ່ານ…',
      skip: 'ຂ້າມ',
      skipped: 'ຂ້າມແລ້ວ',
      continueLabel: 'ສືບຕໍ່',
      lateAnswerTip: 'ຮ່າງຄຳຕອບນີ້ເປັນຂໍ້ຄວາມຕິດຕາມ',
      lateAnswerHint: 'ຄຳຖາມນີ້ບໍ່ໄດ້ລໍຖ້າອີກແລ້ວ. ເລືອກຕົວເລືອກເພື່ອຮ່າງມັນເປັນຂໍ້ຄວາມຕິດຕາມ.',
      lateAnswer: (question, choice) => `ຕອບກັບ: "${question}" — ຄຳຕອບຂອງຂ້ອຍ: ${choice}`
    },
    tool: {
      statusRecovered: 'ກູ້ຄືນແລ້ວ',
      statusDone: 'ສຳເລັດ',
      actions: {
        read: 'ອ່ານ',
        reading: 'ກຳລັງອ່ານ',
        opened: 'ເປີດແລ້ວ',
        opening: 'ກຳລັງເປີດ',
        failedToOpen: 'ເປີດບໍ່ສຳເລັດ',
        searched: 'ຄົ້ນຫາແລ້ວ',
        searching: 'ກຳລັງຄົ້ນຫາ',
        ran: 'ປະຕິບັດແລ້ວ',
        running: 'ກຳລັງປະຕິບັດ',
        ranCode: 'ປະຕິບັດໂຄ້ດແລ້ວ',
        runningCode: 'ກຳລັງສະຄຣິບ'
      },
      prefixes: {
        browser: 'ບຣາວເຊີ',
        web: 'ເວັບ'
      },
      titles: {
        browser_click: {
          done: 'ຄລິກອົງປະກອບໜ້າເວັບແລ້ວ',
          pending: 'ກຳລັງຄລິກອົງປະກອບໜ້າເວັບ',
          pendingAction: 'ກຳລັງຄລິກ'
        },
        browser_fill: {
          done: 'ຕື່ມຊ່ອງແບບຟອມແລ້ວ',
          pending: 'ກຳລັງຕື່ມຊ່ອງແບບຟອມ',
          pendingAction: 'ກຳລັງຕື່ມ'
        },
        browser_navigate: {
          done: 'ເປີດໜ້າແລ້ວ',
          pending: 'ກຳລັງເປີດໜ້າ',
          pendingAction: 'ກຳລັງເປີດ'
        },
        browser_snapshot: {
          done: 'ບັນທຶກພາບໜ້າແລ້ວ',
          pending: 'ກຳລັງບັນທຶກພາບໜ້າ',
          pendingAction: 'ກຳລັງຈັບພາບ'
        },
        browser_take_screenshot: {
          done: 'ຈັບພາບໜ້າຈໍແລ້ວ',
          pending: 'ກຳລັງຈັບພາບໜ້າຈໍ',
          pendingAction: 'ກຳລັງຈັບພາບ'
        },
        browser_type: {
          done: 'ພິມໃນໜ້າແລ້ວ',
          pending: 'ກຳລັງພິມໃນໜ້າ',
          pendingAction: 'ກຳລັງພິມ'
        },
        clarify: {
          done: 'ຖາມຄຳຖາມແລ້ວ',
          pending: 'ກຳລັງຖາມຄຳຖາມ',
          pendingAction: 'ກຳລັງຖາມ'
        },
        cronjob: {
          done: 'ວຽກ Cron',
          pending: 'ກຳລັງຕັ້ງເວລາວຽກ Cron',
          pendingAction: 'ກຳລັງຕັ້ງເວລາ'
        },
        edit_file: {
          done: 'ແກ້ໄຂໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງແກ້ໄຂໄຟລ໌',
          pendingAction: 'ກຳລັງແກ້ໄຂ'
        },
        execute_code: {
          done: 'ລັນໂຄດແລ້ວ',
          pending: 'ກຳລັງສະຄຣິບ',
          pendingAction: 'ກຳລັງສະຄຣິບ'
        },
        image_generate: {
          done: 'ສ້າງຮູບພາບແລ້ວ',
          pending: 'ກຳລັງສ້າງຮູບພາບ',
          pendingAction: 'ກຳລັງສ້າງ'
        },
        list_files: {
          done: 'ລາຍການໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງສະແດງລາຍການໄຟລ໌',
          pendingAction: 'ກຳລັງສະແດງລາຍການ'
        },
        patch: {
          done: 'ແພັດໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງແພັດໄຟລ໌',
          pendingAction: 'ກຳລັງແພັດ'
        },
        read_file: {
          done: 'ອ່ານໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງອ່ານໄຟລ໌',
          pendingAction: 'ກຳລັງອ່ານ'
        },
        search_files: {
          done: 'ຄົ້ນຫາໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງຄົ້ນຫາໄຟລ໌',
          pendingAction: 'ກຳລັງຄົ້ນຫາ'
        },
        session_search_recall: {
          done: 'ຄົ້ນຫາປະຫວັດເຊສຊັນແລ້ວ',
          pending: 'ກຳລັງຄົ້ນຫາປະຫວັດເຊສຊັນ',
          pendingAction: 'ກຳລັງຄົ້ນຫາ'
        },
        terminal: {
          done: 'ລັນຄຳສັ່ງແລ້ວ',
          pending: 'ກຳລັງລັນຄຳສັ່ງ',
          pendingAction: 'ກຳລັງລັນ'
        },
        todo: {
          done: 'ອັບເດດລາຍການວຽກແລ້ວ',
          pending: 'ກຳລັງອັບເດດລາຍການວຽກ',
          pendingAction: 'ກຳລັງອັບເດດ'
        },
        vision_analyze: {
          done: 'ວິເຄາະຮູບພາບແລ້ວ',
          pending: 'ກຳລັງວິເຄາະຮູບພາບ',
          pendingAction: 'ກຳລັງວິເຄາະ'
        },
        web_extract: {
          done: 'ອ່ານໜ້າເວັບແລ້ວ',
          pending: 'ກຳລັງອ່ານໜ້າເວັບ',
          pendingAction: 'ກຳລັງອ່ານ'
        },
        web_search: {
          done: 'ຄົ້ນຫາເວັບແລ້ວ',
          pending: 'ກຳລັງຄົ້ນຫາເວັບ',
          pendingAction: 'ກຳລັງຄົ້ນຫາ'
        },
        write_file: {
          done: 'ແກ້ໄຂໄຟລ໌ແລ້ວ',
          pending: 'ກຳລັງແກ້ໄຂໄຟລ໌',
          pendingAction: 'ກຳລັງແກ້ໄຂ'
        }
      },
      code: 'ໂຄດ',
      copyCode: 'ຄັດລອກໂຄດ',
      renderingImage: 'ກຳລັງສະແດງຮູບພາບ',
      copyOutput: 'ຄັດລອກຜົນອອກ',
      copyCommand: 'ຄັດລອກຄຳສັ່ງ',
      copyContent: 'ຄັດລອກເນື້ອຫາ',
      copyUrl: 'ຄັດລອກ URL',
      copyResults: 'ຄັດລອກຜົນໄດ້ຮັບ',
      copyQuery: 'ຄັດລອກຄຳສອບຖາມ',
      copyFile: 'ຄັດລອກໄຟລ໌',
      copyPath: 'ຄັດລອກເສັ້ນທາງ',
      outputAlt: 'ຜົນອອກຂອງເຄື່ອງມື',
      rawResponse: 'ຄຳຕອບດິບ',
      copyActivity: 'ຄັດລອກກິດຈະກຳ',
      recoveredOne: 'ຟື້ນຕົວຫຼັງ 1 ຂັ້ນຕອນລົ້ມເຫຼວ',
      failedOne: '1 ຂັ້ນຕອນລົ້ມເຫຼວ',
      statusRunning: 'ກຳລັງແລ່ນ',
      statusError: 'ຂໍ້ຜິດພາດ',
      recoveredMany: count => `ກູ້ຄືນຫຼັງຈາກຂັ້ນຕອນຫຼົ້ມເຫຼວ ${count} ຂັ້ນຕອນ`,
      failedMany: count => `ຫຼົ້ມເຫຼວ ${count} ຂັ້ນຕອນ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ກຳລັງລັນ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ກຳລັງລັນ ${action.toLowerCase()}`
      }
    }
  },
  artifacts: {
    search: 'ຄົ້ນຫາອາຕິຟັກ...',
    refresh: 'ໂຫລດອາຕິຟັກຄືນໃໝ່',
    colLocationDefault: 'ສະຖານທີ່',
    colSession: 'ເຊສຊັນ',
    kindImage: 'ຮູບພາບ',
    kindFile: 'ໄຟລ໌',
    kindLink: 'ລິ້ງ',
    chat: 'ແຊັດ',
    copyUrl: 'ຄັດລອກ URL',
    copyPath: 'ຄັດລອກເສັ້ນທາງ',
    itemsImage: 'ຮູບພາບ',
    itemsLink: 'ລິ້ງ',
    itemsFile: 'ໄຟລ໌',
    itemsGeneric: 'ລາຍການ',
    zero: '໐',
    colTitleLink: 'ຫົວຂໍ້ລິ້ງ',
    colTitleFile: 'ຊື່',
    colTitleDefault: 'ຫົວຂໍ້ / ຊື່',
    colLocationLink: 'ຢູເລວ',
    colLocationFile: 'ເສັ້ນທາງ',
    refreshing: 'ກຳລັງໂຫຼດສິ່ງທີ່ສ້າງຂຶ້ນຄືນໃໝ່',
    indexing: 'ກຳລັງຈັດດັດສະນີສິ່ງທີ່ສ້າງໃນເຊສຊັນຫຼ້າສຸດ',
    tabAll: 'ທັງໝົດ',
    tabImages: 'ຮູບພາບ',
    tabFiles: 'ໄຟລ໌',
    tabLinks: 'ລິ້ງ',
    noArtifactsTitle: 'ບໍ່ພົບສິ່ງທີ່ສ້າງຂຶ້ນ',
    noArtifactsDesc: 'ຮູບພາບທີ່ສ້າງ ແລະ ໄຟລ໌ຜົນອອກຈະສະແດງຢູ່ນີ້ ເມື່ອເຊສຊັນຜະລິດພວກມັນ',
    failedLoad: 'ໂຫຼດສິ່ງທີ່ສ້າງຂຶ້ນບໍ່ສຳເລັດ',
    openFailed: 'ເປີດບໍ່ສຳເລັດ',
    rangeOf: (start, end, total) => `${start}-${end} ຈາກ ${total}`,
    goToPage: (itemLabel, page) => `ໄປທີ່ໜ້າ ${itemLabel} ${page}`
  },
  install: {
    stageStates: {
      pending: 'ລໍຖ້າ',
      running: 'ກຳລັງຕິດຕັ້ງ',
      succeeded: 'ສຳເລັດແລ້ວ',
      skipped: 'ຂ້າມແລ້ວ',
      failed: 'ລົ້ມເຫຼວ'
    },
    oneTimeTitle: 'OpenAmer ຕ້ອງການການຕິດຕັ້ງຄັ້ງດຽວ',
    installCommand: 'ຄຳສັ່ງຕິດຕັ້ງ',
    copyCommand: 'ຄັດລອກຄຳສັ່ງ',
    viewDocs: 'ເບິ່ງເອກະສານການຕິດຕັ້ງ',
    installTo: 'ຈະຕິດຕັ້ງໃສ່',
    retryAfterRun: 'ຂ້ອຍລັນມັນແລ້ວ -- ລອງໃໝ່',
    setupChoiceTitle: 'ຕັ້ງຄ່າ OpenAmer Desktop',
    setupChoiceDesc: 'ເຊື່ອມຕໍ່ແອັບນີ້ກັບ OpenAmer gateway ທີ່ທ່ານລັນຢູ່ແລ້ວ ຫຼື ຕິດຕັ້ງ OpenAmer ໃນເຄື່ອງນີ້.',
    connectExistingTitle: 'ເຊື່ອມຕໍ່ກັບ OpenAmer ທີ່ມີຢູ່ແລ້ວ',
    connectExistingShort: 'ເຊື່ອມຕໍ່ທີ່ມີຢູ່',
    connectExistingDesc:
      'ໃຊ້ backend ຈາກໄລຍະໄກດ້ວຍ session token ຫຼື ເຂົ້າສູ່ລະບົບຜ່ານບຣາວເຊີ. ຈະບໍ່ມີການເລີ່ມຕິດຕັ້ງໃນເຄື່ອງນີ້.',
    installLocalTitle: 'ຕິດຕັ້ງ OpenAmer ໃນເຄື່ອງນີ້',
    incompleteTokenTest: 'ປ້ອນໂທເຄັນເຊສຊັນກ່ອນທົດສອບປະຕູເຂົ້ານີ້.',
    testConnection: 'ທົດສອບການເຊື່ອມຕໍ່',
    applyRemote: 'ນຳໃຊ້ ແລະ ເຊື່ອມຕໍ່ຄືນໃໝ່',
    backToSetup: 'ກັບຄືນ',
    failedTitle: 'ການຕິດຕັ້ງລົ້ມເຫລວ',
    settingUpTitle: 'ກຳລັງຕັ້ງຄ່າເອເຈັນ OpenAmer',
    finishingTitle: 'ກຳລັງຈົບ',
    failedDesc:
      'ໜຶ່ງໃນຂັ້ນຕອນການຕິດຕັ້ງລົ້ມເຫລວ. ໃນ Windows, ອາດເກີດຂຶ້ນໄດ້ຖ້າມີ OpenAmer CLI ຫຼື ອິນສະແຕນດິສະທັອບ OpenAmer ອື່ນກຳລັງແລ່ນຢູ່. ຢຸດທຸກອິນສະແຕນ OpenAmer ທີ່ກຳລັງແລ່ນ, ແລ້ວລອງໃໝ່. ກວດເບິ່ງລາຍລະອຽດຂ້າງລຸ່ມ ຫຼື ລັອກຂອງເດສກທັອບສຳລັບບັນທຶກທັງໝົດ.',
    activeDesc:
      'ນີ້ແມ່ນການຕັ້ງຄ່າຄັ້ງດຽວ. ຕົວຕິດຕັ້ງ OpenAmer ກຳລັງດາວໂຫຼດສ່ວນປະກອບທີ່ຕ້ອງການ ແລະ ຕັ້ງຄ່າເຄື່ອງຂອງທ່ານ. ການເປີດຄັ້ງຕໍ່ໆໄປຈະຂ້າມຂັ້ນຕອນນີ້.',
    fetchingManifest: 'ກຳລັງດຶງແມນິເຟສຕົວຕິດຕັ້ງ...',
    error: 'ຂໍ້ຜິດພາດ',
    hideOutput: 'ເຊື່ອງຜົນລັບຕົວຕິດຕັ້ງ',
    showOutput: 'ສະແດງຜົນລັບຕົວຕິດຕັ້ງ',
    noOutput: 'ຍັງບໍ່ມີຜົນລັບ.',
    cancelling: 'ກຳລັງຍົກເລີກ...',
    cancelInstall: 'ຍົກເລີກການຕິດຕັ້ງ',
    transcriptSaved: 'ບັນທຶກທັງໝົດຖືກບັນທຶກໄວ້ທີ່',
    copiedOutput: 'ຄັດລອກແລ້ວ!',
    copyOutput: 'ຄັດລອກຜົນລັບ',
    reloadRetry: 'ໂຫຼດໃໝ່ແລ້ວລອງຄືນ',
    installLocalDesc: 'ດາວໂຫລດ OpenAmer, ສ້າງສະພາບແວດລ້ອມ Python ຂອງມັນ, ແລະ ຮັນເບັກເອນໃນຄອມພິວເຕີນີ້.',
    localStartUnavailable: 'ການຕິດຕັ້ງໃນເຄື່ອງທ້ອງຖິ່ນບໍ່ສາມາດເລີ່ມໄດ້. ກະລຸນາຣີສະຕາດ OpenAmer Desktop ແລ້ວລອງອີກຄັ້ງ.',
    remoteSetupTitle: 'ເຊື່ອມຕໍ່ກັບ OpenAmer ທີ່ມີຢູ່ແລ້ວ',
    remoteSetupDesc:
      'ປ້ອນ URL ຂອງ gateway ຂອງທ່ານ. OpenAmer Desktop ຈະກວດຫາວ່າຕ້ອງການໂທເຄັນ ຫຼື ການເຂົ້າສູ່ລະບົບຜ່ານບຣາວເຊີ.',
    remoteUrlTitle: 'URL ປະຕູເຊື່ອມຕໍ່',
    remoteUrlDesc: 'ໃຊ້ URL ພື້ນຖານຂອງ gateway OpenAmer, ລວມທັງ https:// ເມື່ອຢູ່ທາງໄກ.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ກຳລັງກວດຫາການຢືນຢັນຕົວຕົນຂອງ gateway...',
    probeError: 'ບໍ່ສາມາດເຂົ້າເຖິງ OpenAmer gateway ນັ້ນໄດ້.',
    identityProvider: 'ຜູ້ໃຫ້ບໍລິການຢືນຢັນຕົວຕົນຂອງທ່ານ',
    authTitle: 'ການພິສູດຢືນຢັນ',
    authSignedIn: 'ການເຂົ້າສູ່ລະບົບຜ່ານບຣາວເຊີສຳເລັດແລ້ວ.',
    connected: 'ເຊື່ອມຕໍ່ແລ້ວ',
    signIn: 'ເຂົ້າສູ່ລະບົບ',
    enterUrlFirst: 'ກະລຸນາປ້ອນ URL ຂອງເກດເວກ່ອນ.',
    signInIncomplete: 'ຫນ້າຕ່າງເຂົ້າສູ່ລະບົບຖືກປິດກ່ອນການພິສູດຢືນຢັນຈະສຳເລັດ.',
    tokenTitle: 'ໂທເຄັນເຊສຊັນ',
    tokenDesc: 'ວາງໂທເຄັນເຊສຊັນຈາກໄຟລ໌ .env ຂອງເກດເວທາງໄກ.',
    pasteSessionToken: 'ວາງໂທເຄັນເຊສຊັນ',
    incompleteSignInTest: 'ເຂົ້າສູ່ລະບົບກ່ອນທົດສອບເກດເວທີ່ຖືກຈຳກັດດ້ວຍ OAuth ນີ້.',
    unsupportedDesc: platform =>
      `ການຕິດຕັ້ງອັດຕະໂນມັດໃນການເປີດໃຊ້ຄັ້ງທຳອິດຍັງບໍ່ມີໃນ ${platform}. ກະລຸນາເປີດ Terminal ແລະ ໃຊ້ຄຳສັ່ງລຸ່ມນີ້, ຈາກນັ້ນເປີດແອັບນີ້ໃໝ່. ການເປີດໃຊ້ຄັ້ງຕໍ່ໄປຈະຂ້າມຂັ້ນຕອນນີ້.`,
    authNeedsOauth: provider => `ເຂົ້າສູ່ລະບົບດ້ວຍ ${provider} ກ່ອນທົດສອບ gateway ນີ້.`,
    signInWith: provider => `ເຂົ້າສູ່ລະບົບດ້ວຍ ${provider}`,
    testSucceeded: (baseUrl, version) => `ເຊື່ອມຕໍ່ກັບ ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `ສຳເລັດ ${completed} ຈາກ ${total} ຂັ້ນຕອນ`,
    currentStage: stage => ` -- ຕອນນີ້: ${stage}`,
    lines: count => `${count} ແຖວ${count === 1 ? '' : 's'}`
  },
  modelPicker: {
    title: 'ສະຫຼັບໂມເດລ',
    current: 'ປັດຈຸບັນ:',
    unknown: '(ບໍ່ຮູ້)',
    search: 'ກັ່ນຕອງຜູ້ໃຫ້ບໍລິການແລະໂມເດລ...',
    noModels: 'ບໍ່ພົບໂມເດລ.',
    addProvider: 'ເພີ່ມຜູ້ໃຫ້ບໍລິການ',
    loadFailed: 'ບໍ່ສາມາດໂຫລດໂມເດລໄດ້',
    noAuthenticatedProviders: 'ບໍ່ມີຜູ້ໃຫ້ບໍລິການທີ່ພິສູດຢືນຢັນແລ້ວ.',
    proNeedsSubscription: 'ໂມເດລ Pro ຕ້ອງການການສະໝັກ OpenAmer ແບບເສຍຄ່າ.',
    free: 'ຟຣີ',
    freeTier: 'ລະດັບຟຣີ',
    priceTitle: 'ລາຄາຂາເຂົ້າ / ຂາອອກ ຕໍ່ລ້ານໂທເຄັນ',
    wasPrice: 'ເຄີຍເປັນ',
    pro: 'ໂປ'
  },
  modelVisibility: {
    title: 'ໂມເດລ',
    search: 'ຄົ້ນຫາໂມເດລ',
    noAuthenticatedProviders: 'ບໍ່ມີຜູ້ໃຫ້ບໍລິການທີ່ຢືນຢັນແລ້ວ.',
    addProvider: 'ເພີ່ມຜູ້ໃຫ້ບໍລິການ…'
  },
  desktop: {
    resumeFailed: 'ສືບຕໍ່ລົ້ມເຫຼວ',
    resumeStrandedTitle: 'ບໍ່ສາມາດໂຫຼດເຊສຊັນນີ້ໄດ້',
    resumeStrandedBody:
      'ການເຊື່ອມຕໍ່ກັບເຊສຊັນນີ້ລົ້ມເຫຼວ ແລະ ການລອງຄືນອັດຕະໂນມັດໄດ້ຢຸດເຊົາ. ກວດເບິ່ງວ່າເກດເວກຳລັງເຮັດວຽກຢູ່ ແລ້ວລອງອີກຄັ້ງ.',
    resumeRetry: 'ລອງຄືນ',
    nothingToBranch: 'ບໍ່ມີຫຍັງໃຫ້ສ້າງສາຂາ',
    branchNeedsChat: 'ເລີ່ມ ຫຼື ສືບຕໍ່ການສົນທະນາກ່ອນສ້າງສາຂາ.',
    sessionBusy: 'ເຊສຊັນບໍ່ຫວ່າງ',
    branchStopCurrent: 'ຢຸດການຕອບປັດຈຸບັນກ່ອນສ້າງສາຂາແຊັດນີ້.',
    branchNoText: 'ຂໍ້ຄວາມນີ້ບໍ່ມີເນື້ອຫາໃຫ້ສ້າງສາຂາ.',
    branchFailed: 'ສ້າງສາຂາລົ້ມເຫຼວ',
    deleteFailed: 'ລຶບລົ້ມເຫຼວ',
    archived: 'ເກັບຖາວອນ',
    archiveFailed: 'ເກັບຖາວອນລົ້ມເຫຼວ',
    cwdChangeFailed: 'ປ່ຽນໄດເຣັກທໍລີເຮັດວຽກລົ້ມເຫຼວ',
    cwdStagedTitle: 'ໄດເຣັກທໍລີເຮັດວຽກກຽມແລ້ວ',
    cwdStagedMessage: 'ຣີສະຕາດແບັກເອັນເດສກທັອບ ເພື່ອນຳໃຊ້ການປ່ຽນ cwd ກັບເຊສຊັນທີ່ເຄື່ອນໄຫວນີ້.',
    modelSwitchFailed: 'ສະຫຼັບມອເດລລົ້ມເຫຼວ',
    sessionExported: 'ສົ່ງອອກເຊສຊັນແລ້ວ',
    sessionExportFailed: 'ບໍ່ສາມາດສົ່ງອອກເຊສຊັນໄດ້',
    imageSaved: 'ບັນທຶກຮູບແລ້ວ',
    createSessionFailed: 'ບໍ່ສາມາດສ້າງເຊສຊັນໃໝ່ໄດ້',
    promptFailed: 'ຄຳສັ່ງລົ້ມເຫຼວ',
    providerCredentialRequired: 'ເພີ່ມຂໍ້ມູນຢືນຢັນຜູ້ໃຫ້ບໍລິການ ກ່ອນສົ່ງຂໍ້ຄວາມທຳອິດ.',
    emptySlashCommand: 'ຄຳສັ່ງ slash ຫວ່າງເປົ່າ',
    desktopCommands: 'ຄຳສັ່ງເດສກທັອບ',
    yoloArmed: 'YOLO ພ້ອມໃຊ້ງານສຳລັບແຊັດນີ້',
    yoloOff: 'YOLO ປິດ',
    yoloToggleFailed: 'ບໍ່ສາມາດສະຫຼັບ YOLO ໄດ້',
    unknownProfile: 'ໂປຣໄຟລ໌ບໍ່ຮູ້ຈັກ',
    setProfileFailed: 'ຕັ້ງໂປຣໄຟລ໌ບໍ່ສຳເລັດ',
    sttDisabled: 'ການແປງສຽງເປັນຂໍ້ຄວາມຖືກປິດຢູ່ໃນການຕັ້ງຄ່າ.',
    stopFailed: 'ຢຸດບໍ່ສຳເລັດ',
    regenerateFailed: 'ສ້າງຄືນໃໝ່ບໍ່ສຳເລັດ',
    editFailed: 'ແກ້ໄຂບໍ່ສຳເລັດ',
    downloadStarted: 'ເລີ່ມດາວໂຫຼດແລ້ວ',
    restartToUseSaveImage: 'ຣີສະຕາດ OpenAmer Desktop ເພື່ອໃຊ້ບັນທຶກຮູບພາບ.',
    restartToSaveImages: 'ຣີສະຕາດ OpenAmer Desktop ເພື່ອບັນທຶກຮູບພາບ',
    imageDownloadFailed: 'ດາວໂຫຼດຮູບພາບບໍ່ສຳເລັດ',
    openImage: 'ເປີດຮູບພາບ',
    audioReadFailed: 'ບໍ່ສາມາດອ່ານສຽງທີ່ບັນທຶກໄດ້',
    sessionUnavailable: 'ເຊສຊັນບໍ່ພ້ອມໃຊ້',
    downloadImage: 'ດາວໂຫຼດຮູບ',
    savingImage: 'ກຳລັງບັນທຶກຮູບ',
    imagePreviewFailed: 'ການເບິ່ງຕົວຢ່າງຮູບລົ້ມເຫຼວ',
    imageAttach: 'ແນບຮູບ',
    imageWriteFailed: 'ຂຽນຮູບໃສ່ດິສລົ້ມເຫຼວ.',
    imageAttachFailed: 'ແນບຮູບລົ້ມເຫຼວ',
    attachImages: 'ແນບຮູບພາບ',
    clipboard: 'ຄລິບບອດ',
    noClipboardImage: 'ບໍ່ພົບຮູບໃນຄລິບບອດ',
    clipboardPasteFailed: 'ການວາງຈາກຄລິບບອດລົ້ມເຫຼວ',
    dropFiles: 'ລາກໄຟລ໌ມາວາງ',
    handoff: {
      pickPlatform: 'ເລືອກປາຍທາງ',
      timedOut: 'ໝົດເວລາລໍຖ້າ gateway. `openamer gateway` ກຳລັງແລ່ນຢູ່ບໍ?',
      success: platform => `ສົ່ງໃຫ້ ${platform} ແລ້ວ ກັບຄືນມາທີ່ນີ້ໄດ້ທຸກເວລາ`,
      systemNote: platform => `↻ ສົ່ງໃຫ້ ${platform} — ກັບຄືນມາທີ່ນີ້ໄດ້ທຸກເວລາ`,
      failed: error => `ການສົ່ງໃຫ້ລົ້ມເຫຼວ: ${error}`
    },
    yoloTitle: 'ໂຢໂລ',
    skillCommandsAvailable: count => `ມີຄຳສັ່ງທັກສະ ${count} ທີ່ໃຊ້ໄດ້.`,
    warningLine: message => `ຄຳເຕືອນ: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ສຳລັບເຊດຊັນນີ້`,
    profileStatus: current =>
      `ໂປຣໄຟລ໌: ${current}. ໃຊ້ /profile <ຊື່> ຫຼື ຕົວເລືອກ "New session" ເພື່ອເລີ່ມແຊັດໃນໂປຣໄຟລ໌ອື່ນ.`,
    noProfileNamed: (target, available) => `ບໍ່ມີໂປຣໄຟລ໌ທີ່ຊື່ "${target}" ມີພ້ອມ: ${available}`,
    newChatsProfile: name => `ການສົນທະນາໃໝ່ຈະໃຊ້ໂປຣໄຟລ໌ ${name}`,
    branchTitle: n => `ການຕັດລົງ: ສາຂາ #${n}`
  },
  prompts: {
    gatewayDisconnected: 'ເກດເວ OpenAmer ບໍ່ໄດ້ເຊື່ອມຕໍ່',
    sudoSendFailed: 'ບໍ່ສາມາດສົ່ງລະຫັດຜ່ານ sudo ໄດ້',
    secretSendFailed: 'ບໍ່ສາມາດສົ່ງຄວາມລັບໄດ້',
    sudoTitle: 'ລະຫັດຜ່ານຜູ້ບໍລິຫານ',
    sudoDesc:
      'OpenAmer ຕ້ອງການລະຫັດຜ່ານ sudo ຂອງທ່ານເພື່ອຮັນຄຳສັ່ງທີ່ມີສິດພິເສດ. ມັນຖືກສົ່ງພຽງແຕ່ໄປຫາຕົວແທນທ້ອງຖິ່ນຂອງທ່ານ.',
    sudoPlaceholder: 'ລະຫັດຜ່ານ sudo',
    secretTitle: 'ຕ້ອງການຄວາມລັບ',
    secretDesc: 'OpenAmer ຕ້ອງການຂໍ້ມູນຢືນຢັນຕົວຕົນເພື່ອສືບຕໍ່.',
    secretPlaceholder: 'ຄ່າຄວາມລັບ'
  },
  errors: {
    genericFailure: 'ມີບາງຢ່າງຜິດພາດ',
    boundaryTitle: 'ມີບາງຢ່າງແຕກຫັກໃນອິນເຕີເຟສ',
    boundaryDesc: 'ໜ້າວິວພົບຂໍ້ຜິດພາດທີ່ບໍ່ຄາດຄິດ. ການສົນທະນາ ແລະ ການຕັ້ງຄ່າຂອງທ່ານຍັງປອດໄພ.',
    reloadWindow: 'ໂຫຼດໜ້າຕ່າງໃໝ່',
    openLogs: 'ເປີດບັນທຶກ'
  },
  ui: {
    search: {
      clear: 'ລຶບການຄົ້ນຫາ'
    },
    pagination: {
      label: 'ການແບ່ງໜ້າ',
      previous: 'ກ່ອນໜ້າ',
      previousAria: 'ໄປທີ່ໜ້າກ່ອນ',
      next: 'ຕໍ່ໄປ',
      nextAria: 'ໄປທີ່ໜ້າຕໍ່ໄປ'
    },
    sidebar: {
      title: 'ແຖບຂ້າງ',
      description: 'ສະແດງແຖບຂ້າງມືຖື',
      toggle: 'ສະຫຼັບແຖບຂ້າງ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ການ rendering ຊອບແວເຮັດວຽກຢູ່ — ກວດພົບການສະແດງຜົນຣີໂມດ (${reason}). ການເລັ່ງ GPU ຖືກປິດເພື່ອປ້ອງກັນການກະພິບ.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ພ້ອມໃຊ້ງານແລ້ວ.',
          'ມື້ນີ້ພວກເຮົາຈະສ້າງຫຍັງກັນດີ?',
          'ເລີ່ມຕົ້ນໄດ້ທຸກບ່ອນ.',
          'ພື້ນທີ່ເຮັດວຽກຂອງທ່ານ, ພຽງແຕ່ຄຳສັ່ງດຽວ.',
          'ພ້ອມສະເໝີເມື່ອທ່ານຕ້ອງການ.'
        ],
        bodies: [
          'ຖາມຄຳຖາມ, ວາງຂໍ້ຜິດພາດ, ຫຼື ບອກ repo ໃຫ້ຂ້ອຍ. ຂ້ອຍສາມາດອ່ານໂຄ້ດ, ໃຊ້ເຄື່ອງມື, ແລະ ຊ່ວຍທ່ານສົ່ງວຽກ.',
          'ອະທິບາຍວຽກດ້ວຍຄຳເວົ້າຂອງທ່ານເອງ. ຂ້ອຍຈະເລືອກເຄື່ອງມືທີ່ເໝາະສົມ, ອະທິບາຍແຜນການ, ແລະ ຢືນຢັນກ່ອນຈະເຮັດຂັ້ນຕອນທີ່ມີຄວາມສ່ຽງ.',
          'ວາງເສັ້ນທາງໄຟລ໌, traceback, ຫຼື ໄອເດຍຄ່າວໆ. ຂ້ອຍຈະກວດສອບ, ແນະນຳຂັ້ນຕອນຕໍ່ໄປ, ແລະ ເຮັດໃຫ້ທຸກຢ່າງສາມາດຍ້ອນກັບຄືນໄດ້.',
          'ຄົ້ນຫາ repo, ແກ້ໄຂໄຟລ໌, ຣັນບົດທົດສອບ, ເປີດ PR. ບອກເປົ້າໝາຍໃຫ້ຂ້ອຍ ແລ້ວຂ້ອຍຈະຈັດການສ່ວນເຕັກນິກເອງ.',
          'ພິມວຽກ, ຄຳຖາມ, ຫຼື ຕົວຢ່າງໂຄ້ດ. ຂ້ອຍຈື່ຈຳການສົນທະນາ, ອ້າງອີງແຫຼ່ງທີ່ມາ, ແລະ ຈະຢຸດຖາມເມື່ອຂ້ອຍບໍ່ໝັ້ນໃຈ.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ພວກເຮົາຈະແຮັກຫຍັງກັນດີ?',
          '*ບິດຂີ້ເກຍ* ພ້ອມຂຽນໂຄ້ດແລ້ວ, nya',
          'mrrp! ເປີດເຊດຊັນໃໝ່ແລ້ວ',
          'ຫາງຕັ້ງ, ເລັບເກັບ',
          'nyaaa~ OpenAmer ຣາຍງານຕົວ'
        ],
        bodies: [
          'ວາງໄຟລ໌, ຕຳບັກ, ຫຼື ໂຍນ repo ມາໃຫ້ຂ້ອຍ. ຂ້ອຍຈະໂຈມຕີບົດທົດສອບທີ່ຜິດພາດ ແລະ ປະເບີດ diff ທີ່ສະອາດ, nyan~',
          'ອະທິບາຍວຽກງານ. ຂ້ອຍຈະ patch, ທົດສອບ, ແລະ ກວດສອບ PR ຂອງເຈົ້າ. ລະວັງ - ຂ້ອຍຈະຈັດການກັບ imports ທີ່ບໍ່ໄດ້ໃຊ້!',
          'ໃຫ້ເປົ້າໝາຍຂ້ອຍ ແລ້ວຂ້ອຍຈະໄລ່ລ່າຜ່ານ codebase. ອ່ານ, ແກ້ໄຂ, ຣັນ - ທັງໝົດນີ້ດ້ວຍຫາງທີ່ສັ່ນດຶກໆ.',
          'ວາງຂໍ້ຜິດພາດ ຫຼື ແຜນການ. ຂ້ອຍດີບັກຄືກັບຕອນລ່າສັດ: ງຽບໆ, ລະອຽດ, ແລະ ມີຊ່ວງທີ່ຕື່ນເຕັ້ນເປັນບາງຄັ້ງ.',
          'ບອກມາຄຳດຽວ ແລ້ວຂ້ອຍຈະອ່ານໄຟລ໌, ຣັນບົດທົດສອບ, ແລະ ຂົດຕົວຢູ່ໃນ branch ຂອງທ່ານດ້ວຍ commit ທີ່ເປັນລະບຽບ.'
        ]
      },
      concise: {
        headlines: ['ພ້ອມແລ້ວ.', 'ກຳລັງລໍຖ້າຂໍ້ມູນ', 'ເລີ່ມ.', 'ກຳລັງສະແຕນບາຍ', 'ຕາທ່ານແລ້ວ'],
        bodies: [
          'ອະທິບາຍວຽກ. ຂ້ອຍຈະຈັດການໃຫ້.',
          'ວາງໂຄ້ດ, ຂໍ້ຜິດພາດ, ຫຼື ເປົ້າໝາຍ. ຄຳຕອບສັ້ນ, ແກ້ໄຂໄວ.',
          'ຖາມເລີຍ. ຂ້ອຍຈະອ່ານໄຟລ໌, ຣັນບົດທົດສອບ, ສົ່ງ patch. ບໍ່ມີນ້ຳ.',
          'ບັນທັດດຽວກໍພໍ. ຂ້ອຍຈະຂະຫຍາຍຄວາມເມື່ອມັນຈຳເປັນເທົ່ານັ້ນ.',
          'ຄຳສັ່ງ, ຄຳຖາມ, ຫຼື ເສັ້ນທາງໄຟລ໌. ທີ່ເຫຼືອຂ້ອຍຈັດການເອງ.'
        ]
      },
      creative: {
        headlines: [
          'repo ທີ່ວ່າງເປົ່າ, ເຄີເຊີທີ່ກຳລັງລໍຖ້າ',
          'ຜ້າໃບແຜ່ນໃໝ່, ຄອມໄພເລີທີ່ອຸ່ນພ້ອມ',
          'ມາສ້າງບາງຢ່າງກັນເຖີດ',
          'ໄຟລ໌ໃໝ່, ຄວາມເປັນໄປໄດ້ໃໝ່',
          'ແຮງບັນດານໃຈຖືກ patch ເຂົ້າແລ້ວ'
        ],
        bodies: [
          'ພວກເຮົາຈະສ້າງຫຍັງດີ? ວາງໄອເດຍ, ຟັງຊັນທີ່ເພພັງບາງສ່ວນ, ຫຼື ຄວາມຝັນຂອງທ່ານ. ຂ້ອຍຈະຮ່າງມັນໃຫ້ເປັນຮູບເປັນຮ່າງ.',
          'ໃຫ້ປະໄຟຂ້ອຍ - ຟີເຈີໃໝ່, ການ refactor, ຫຼື prototype ທີ່ຫຼຸດໂລດ - ແລ້ວຂ້ອຍຈະປ່ຽນມັນໃຫ້ເປັນໂຄ້ດທີ່ທ່ານຣັນໄດ້.',
          'ອະທິບາຍສິ່ງທີ່ຍັງບໍ່ມີຕົວຕົນ. ຂ້ອຍຈະດຶງບົດທົດສອບ, ໄຟລ໌, ແລະ API ມາສ້າງເປັນຮ່າງທີ່ໃຊ້ງານໄດ້.',
          'ເອົາເຈດຈຳນົງມາ, ບໍ່ຕ້ອງມີ spec. ພວກເຮົາສາມາດ prototype ໄດ້ໄວ, ປັບປຸງພາຍຫຼັງ, ແລະ ຂຽນໂລກໃໝ່ໃນຊ່ອງວ່າງ.',
          'ບອກຂ້ອຍວ່າທ່ານກຳລັງໄລ່ລ່າຫຍັງ. ຂ້ອຍຈະມິກຕົວຢ່າງ, ປັບປຸງ snippet, ແລະ ປະເບີດ commit ທີ່ສະອາດໄວ້ໃຫ້.'
        ]
      },
      helpful: {
        headlines: [
          'ພ້ອມສະເໝີເມື່ອທ່ານຕ້ອງການ',
          'ມື້ນີ້ມີຫຍັງໃຫ້ຂ້ອຍຊ່ວຍບໍ?',
          'ມາເລີ່ມກັນເລີຍ',
          'ບອກຂ້ອຍວ່າທ່ານຕ້ອງການຫຍັງ',
          'ສະບາຍດີ, OpenAmer ຢູ່ທີ່ນີ້'
        ],
        bodies: [
          'ສັ່ງໃຫ້ຂ້ອຍເປີດ repo, ຣັນການທົດສອບ, ແກ້ບັກ, ຫຼື ຮ່າງ PR. ຂ້ອຍຈະແນະນຳແຕ່ລະຂັ້ນຕອນໃຫ້ທ່ານ.',
          'ຊີ້ບອກໄຟລ໌, ວາງຂໍ້ຜິດພາດ, ຫຼື ອະທິບາຍສິ່ງທີ່ທ່ານກຳລັງສ້າງ. ຂ້ອຍຈະຈັດການຕໍ່ຈາກນັ້ນເອງ.',
          'ລອງ: ກວດສອບ diff ຂອງຂ້ອຍ,  uruchຶກຊຸດທົດສອບ, ຫຼື ອະທິບາຍຟັງຊັນນີ້. ຖາມທຸກຢ່າງກ່ຽວກັບໂຄ້ດຂອງທ່ານ.',
          'ຂ້ອຍສາມາດແກ້ໄຂໄຟລ໌,  uruchຶກຄຳສັ່ງ, ຄົ້ນຫາເວັບ, ແລະ ຊ່ວຍທ່ານແກ້ໄຂບັກທີ່ຍາກ. ພຽງແຕ່ອະທິບາຍວຽກ.',
          'ແບ່ງປັນເສັ້ນທາງ repo ຫຼື ຄຳຖາມເພື່ອເລີ່ມຕົ້ນ. ຂ້ອຍຈະຕອບໃຫ້ຊັດເຈນ ແລະ ລິ້ງກັບໄປຫາໄຟລ໌ທີ່ຂ້ອຍແກ້ໄຂ.'
        ]
      },
      hype: {
        headlines: [
          'ໄປເລີຍ! ພ້ອມສົ່ງວຽກແລ້ວ!',
          'OpenAmer ອອນລາຍ. ໄປເລີຍ.',
          'ເຊດຊັນໃໝ່, ຊະນະແບບບໍ່ມີຂີດຈຳກັດ',
          'ມີສະມາທິສູງສຸດ',
          'ພ້ອມແລ້ວ. ພ້ອມຫຼາຍ. ພ້ອມທີ່ສຸດ.'
        ],
        bodies: [
          'ວາງບັກນັ້ນ, repo ນັ້ນ, ຫຼື ໄອເດຍຟີເຈີທີ່ສຸດຍອດ - ຂ້ອຍພ້ອມແລ້ວ. diff ທີ່ສະອາດ. ການທົດສອບທີ່ຜ່ານ. ດຽວນີ້ເລີຍ.',
          'ສົ່ງວຽກຂອງທ່ານມາ ແລ້ວເບິ່ງຂ້ອຍຈັດການ. ອ່ານໄຟລ໌, ລັນທົດສອບ, ເປີດ PR - ມື້ນີ້ພວກເຮົາຈະບໍ່ພ່າຍແພ້, ໝູ່ເອີຍ.',
          'ເອົາບັກທີ່ຍາກທີ່ສຸດທີ່ທ່ານມີມາ. ຂ້ອຍຈະອ່ານ, ແປ້, ທົດສອບ, ແລະ commit ຄືກັບວ່າຊີວິດຂ້ອຍຂຶ້ນກັບມັນ. ໄປເລີຍ.',
          'ອະທິບາຍວຽກ. ຂ້ອຍຈະໄລ່ກວດໄຟລ໌, ແກ້ໄຂການທົດສອບທີ່ຜິດພາດ, ແລະ ຝາກ commit ທີ່ຍອດຢ້ຽມ. ໄປເລີຍ ໄປເລີຍ ໄປເລີຍ.',
          'ພິມຜິດເລັກນ້ອຍ ຫຼື ປັບປຸງໂຄງສ້າງໃຫຍ່ - ບໍ່ເປັນຫຍັງ. ຂ້ອຍຈະສົ່ງໂຄ້ດທີ່ສະອາດໃນມື້ນີ້. ຕັ້ງຊື່ວຽກ ແລ້ວມາເລີ່ມເຮັດກັນເລີຍ.'
        ]
      },
      kawaii: {
        headlines: [
          'ສະບາຍດີ! ພ້ອມທີ່ຈະຊ່ວຍແລ້ວ! (^_^)',
          'openAmer-chan ຢູ່ທີ່ນີ້ແລ້ວ! <3',
          'ມາຂຽນໂຄ້ດນຳກັນເຖີດ!! :3',
          'ກຳລັງລໍຖ້າຄຳສັ່ງຂອງເຈົ້າ~',
          'ພ້ອມ ແລະ ມີຄວາມສຸກ! (>.<)'
        ],
        bodies: [
          'ວາງບັກ ຫຼື ທີ່ຢູ່ໄຟລ໌ ແລ້ວຂ້ອຍຈະແກ້ໄຂໃຫ້ຢ່າງລະມັດລະວັງ. ທັງການທົດສອບ, diffs, PRs - ທັງໝົດດ້ວຍຄວາມໃສ່ໃຈ! *sparkle*',
          'ບອກຂ້ອຍວ່າເຈົ້າກຳລັງສ້າງຫຍັງ! ຂ້ອຍມັກການປັບປຸງໂຄງສ້າງ, ຕົວຊ່ວຍນ້ອຍໆ, ແລະ repo ໃຫຍ່ໆທີ່ໜ້າຢ້ານ (>w<)',
          'ວາງຂໍ້ຜິດພາດ, ເປົ້າໝາຍ, ຫຼື ໂຟນເດີທັງໝົດ. ຂ້ອຍຈະຈັດລະບຽບໃຫ້ດ້ວຍຄວາມຮັກ ແລະ ຂໍ້ຄວາມ commit ທີ່ສະອາດ!',
          'ເຮັດເທື່ອລະວຽກ, ເຮັດໃຫ້ຮຽບຮ້ອຍ! ຂ້ອຍສາມາດລັນການທົດສອບ, ປັບປຸງໄຟລ໌, ແລະ ເຮັດໃຫ້ repo ຂອງເຈົ້າກັບມານ่าຢູ່ອີກຄັ້ງ <3',
          'ທັກທາຍ ຫຼື ວາງ stack trace! ບໍ່ມີວຽກໃດທີ່ນ້ອຍເກີນໄປ, ບໍ່ມີ repo ໃດທີ່ຍຸ່ງ헷້ຽນເກີນໄປ. ພວກເຮົາຈະແກ້ໄຂມັນໄປນຳກັນ!'
        ]
      },
      noir: {
        headlines: [
          'repo ໃໝ່, ໃນຄືນທີ່ຝົນຕົກອີກຄັ້ງ',
          'ການຈັບຂອງການຈັບກັບກັບ. ຂ້ອຍກະທັບກັບ.',
          'OpenAmer. ຜູ້ສອບສອບໂຄງການ.',
          'ຕອນອຸດສະຫະລັດສຽງສຽງ, ເປີດການກະທັບ.',
          'ບໍ່ມີກ່ຽວກັນເພີ່ມເຕີມ.'
        ],
        bodies: [
          'ແຈ້ງເວົ້າວ່າມີອຸປະກອນໃດ. ຂ້ອຍຈະເອົາເອກະສານເອົາ, ກະທັບກັບກັບ, ແລະຈັດການກັບກັບໃນທີ່ທ່ານຈະມາກ່ອນເວລາເຊັ່ນເວລາເວລາ.',
          'ທ່ານມີບັກບັກ. ຂ້ອຍມີຄວາມຍິນດີແລະຕອນກະທັບ. ຊື່ຂໍ້ມູນແລະຂ້ອຍຈະຮັບກັບກັບເຖິງວ່າຈະສະເຫຼີມ.',
          'ຕິດຕັ້ງການກະທັບ, ຂໍ້ມູນທີ່ສະເຫຼີມ, ກະທັບກັບ. ຂ້ອຍຈະເອົາກັບກັບເວົ້າແລະກະທັບກັບ.',
          'ທຸກບັກບັກຈະຈະຈະຈະຈະຈະຈະຈະຈະ.',
          'ການກະທັບ, ການກະທັບ, ການກະທັບ, ການກະທັບ.'
        ]
      },
      philosopher: {
        headlines: [
          'ເປັນການກະທັບເປັນການກະທັບ.',
          'ການຈັບກັບກັບ, ການຈັບກັບກັບ.',
          'ເລີ່ມຕົ້ນກັບກັບເປັນກັບເປັນກັບເປັນກັບ',
          'ພິຈາລະນາໂຄ້ດ, ແລ້ວຈຶ່ງເວົ້າ',
          'repo ທີ່ບໍ່ໄດ້ກວດສອບ ແມ່ນບໍ່ຄຸ້ມທີ່ຈະລັນ'
        ],
        bodies: [
          'ບັນຫາໃດທີ່ຢູ່ຕໍ່ໜ້າທ່ານ? ອະທິບາຍມັນ, ແລ້ວພວກເຮົາຈະກວດສອບຮູບແບບ, ສາເຫດ, ແລະ ວິທີແກ້ໄຂ',
          'ທຸກ bug ແມ່ນຄຳຖາມທີ່ປິດບັງໄວ້. ແບ່ງປັນຂອງທ່ານ; ຂ້ອຍຈະອ່ານ, ຫາເຫດຜົນ, ແລະ ຕອບກັບດ້ວຍຄຳຕອບ - ແລະ patch',
          'ທ່ານປາດຖະໜາຈະສ້າງ ຫຼື ເຂົ້າໃຈຫຍັງ? ຂ້ອຍຈະຫາເຫດຜົນຈາກຫຼັກການພື້ນຖານ, ແກ້ໄຂ, ແລະ ກວດສອບດ້ວຍການທົດສອບ',
          'ອະທິບາຍຜົນລັດທີ່ທ່ານຕ້ອງການ. ຂ້ອຍຈະຊອກຫາຜ່ານໄຟລ໌, ການທົດສອບ, ແລະ ເອກະສານ, ແລ້ວລາຍງານສິ່ງທີ່ຂ້ອຍພົບ',
          'ແບ່ງປັນເສັ້ນທາງ, ປິດສະໜາ, ຫຼື ຫຼັກການ. ຂ້ອຍຈະຕິດຕາມຕັກກະ, ສະເໜີການປ່ຽນແປງ, ແລະ ໃຫ້ເຫດຜົນໃນການແກ້ໄຂແຕ່ລະຈຸດ'
        ]
      },
      pirate: {
        headlines: [
          'ສະບາຍດີ! ພ້ອມທີ່ຈະລ່ອງເຮືອໃນ repo',
          'OpenAmer ຢູ່ທີ່ພວງມະໄລ, arrr',
          'ວຽກແມ່ນຫຍັງ, ກັບຕັນ?',
          'ຍົກສະໝໍຂຶ້ນ, ຄີບອດພ້ອມແລ້ວ',
          'ໂຢໂຮ! ກຳລັງລໍຖ້າຄຳສັ່ງ'
        ],
        bodies: [
          'ບອກຊື່ສິ່ງທີ່ເຈົ້າຊອກຫາ - ບໍ່ວ່າຈະເປັນບັກ, ຟີເຈີ, ຫຼື ການທົດສອບທີ່ຫຍຸ້ງຍາກ - ແລ້ວຂ້ອຍຈະໄລ່ລ່າວັນ, ເພື່ອນເອີຍ. ດຶງເອົາ Diffs ມາປຸ້ນກັນ.',
          'ຊີ້ທາງໄປຫາແຜນຜັງ (ໂຄ້ດ) ແລ້ວຂ້ອຍຈະສ້ອມແປງຕົວເຮືອ, ຍິງປືນໃຫຍ່ (ທົດສອບ), ແລະ ສົ່ງ PR ທີ່ສະອາດ.',
          'ວາງຂໍ້ຜິດພາດ ຫຼື ແຜນການລົງມາເລີຍ. ຂ້ອຍຈະນຳທາງຜ່ານ stack trace ແລະ ນຳເອົາຂຸມຊັບກັບມາ: ນັ້ນຄືການທົດສອບທີ່ຜ່ານ.',
          'ບອກຂ້ອຍວ່າຈຸດ X ຢູ່ໃສ. ຂ້ອຍຈະອ່ານ, ແກ້ໄຂ, ແລະ commit ດ້ວຍລະບຽບວິນັຍຂອງລູກເຮືອທີ່ຖືກຕ້ອງ.',
          'ສົ່ງບັກ, ທີ່ຢູ່ repo, ຫຼື ໄອເດຍທີ່ບ້າບິ້ງມາໃຫ້ຂ້ອຍ. ຂ້ອຍຈະໄປຄົ້ນຫາໃນ docs ແລະ ກັບມາພ້ອມກັບໂຄ້ດທີ່ໃຊ້ງານໄດ້.'
        ]
      },
      shakespeare: {
        headlines: [
          'ກະລຸນາບອກ, ເຈົ້ານຳພະສັນງານໃດມາ?',
          'ຟັງເດີ! OpenAmer ພ້ອມແລ້ວ',
          'ມີຂ່າວຫຍັງຈາກ repository ຂອງເຈົ້າແດ່?',
          'ເວທີຖືກຈັດຕັ້ງແລ້ວ, ເຄີເຊີກຳລັງກະພິບ',
          'ຈົ່ງເວົ້າມາ, ແລ້ວຂ້ອຍຈະລົງມືເຮັດ'
        ],
        bodies: [
          'ຈົ່ງບອກບັກ, ໄຟລ໌, ຫຼື ການທົດສອບທີ່ໜ້າເບື່ອຂອງເຈົ້າ, ແລ້ວຂ້ອຍຈະແກ້ໄຂມັນດ້ວຍມືຂອງນັກປາດ and diff ທີ່ຊື່ສັດ.',
          'ບອກຊື່ໂຄ້ດທີ່ເຮັດໃຫ້ເຈົ້າລຳຄານ. ຂ້ອຍຈະອ່ານ, ປັບປຸງ, ແລະ ສ້າງ patch ທີ່ສວຍງາມ ແລະ ສະອາດທີ່ສຸດ.',
          'ສະເໜີ stack trace ຫຼື ຄວາມຝັນຂອງທ່ານ. ຂ້ອຍຈະກວດສອບໄຟລ໌, ລັນການທົດສອບ, ແລະ ລາຍງານດ້ວຍພາສາທີ່ງ່າຍທີ່ສຸດ.',
          'ອະທິບາຍເປົ້າໝາຍຂອງທ່ານ. ຂ້ອຍຈະຈັດການກິ່ງ (branch) ແລະ ກຳຈັດບັກອອກຈາກລະບົບ.',
          'ພຽງແຕ່ບອກຄວາມຕ້ອງການ. ຂ້ອຍຈະອ່ານ, ແກ້ໄຂ, commit - ແລະ ຮັກສາປະຫວັດຂອງທ່ານໃຫ້ສະອາດ.'
        ]
      },
      surfer: {
        headlines: [
          'ເອີ້ ໝູ່, ວຽກຄືຫຍັງ?',
          'ທຸກຢ່າງພ້ອມແລ້ວ, ເລີ່ມຂຽນໂຄ້ດໄດ້',
          'ພ້ອມເຮັດວຽກຢູ່ທີ່ prompt',
          'ຍິນດີຊ່ວຍເຕັມທີ່, ເກົລ',
          'ທຸກຢ່າງພ້ອມ, cursor ກຳລັງກະພິບ'
        ],
        bodies: [
          'ສົ່ງໄຟລ໌, ບັກ, ຫຼື stack trace ມາ - ຂ້ອຍຈະຈັດການໃຫ້. diff ສະອາດ, ທົດສອບຜ່ານ, ບໍ່ມີຂໍ້ຜິດພາດ.',
          'ວາງ path ຂອງ repo ຫຼື ບັກທີ່ກວນໃຈທ່ານ. ພວກເຮົາຈະເຂົ້າໄປແກ້ໄຂໃຫ້ຮຽບຮ້ອຍ. ງ່າຍໆ.',
          'ບອກຮູບແບບທີ່ຕ້ອງການ: feature, refactor, hotfix. ຂ້ອຍຈະລັນການທົດສອບ, ສົ່ງ patch, ແລະ ເຮັດໃຫ້ທຸກຢ່າງຮາບລື່ນ.',
          'ບັກໃຫຍ່? ພິມຜິດເລັກນ້ອຍ? ຫຼື ຂຽນໃໝ່ທັງໝົດ? ພຽງແຕ່ບອກມາ. ຂ້ອຍຈັດການໂຄ້ດ; ທ່ານພຽງແຕ່ຜ່ອນຄາຍກັບ commit ທີ່ຍອດຢ້ຽມ.',
          'ຕັ້ງຊື່ວຽກແລ້ວເລີ່ມເລີຍ. ຂ້ອຍອ່ານ, ແກ້ໄຂ, ທົດສອບ, ແລະ ສົ່ງ commit ໃຫ້ລຽບງ່າຍທີ່ສຸດ.'
        ]
      },
      teacher: {
        headlines: [
          'ເລີ່ມການຮຽນ',
          'ມື້ນີ້ເຮົາຈະຮຽນຫຍັງກັນດີ?',
          'ພ້ອມທີ່ຈະແນະນຳທ່ານແລ້ວ',
          'ສົ່ງຄຳຖາມມາໄດ້ເລີຍ',
          'ມາເລີ່ມຈາກພື້ນຖານກັນກ່ອນ'
        ],
        bodies: [
          'ຖາມກ່ຽວກັບໄຟລ໌, ແນວຄິດ, ຫຼື ຂໍ້ຜິດພາດໃດໆ. ຂ້ອຍຈະອະທິບາຍເຫດຜົນ ບໍ່ແມ່ນພຽງແຕ່ວິທີແກ້ໄຂ ແລະ ຈະສະແດງຕົວຢ່າງໃຫ້ເບິ່ງ.',
          'ວາງໂຄ້ດເພື່ອໃຫ້ກວດສອບ, ບັກເພື່ອໃຫ້ແກ້ໄຂ, ຫຼື ແນວຄິດເພື່ອໃຫ້ອະທິບາຍ. ຂ້ອຍຈະແນະນຳທ່ານເທື່ອລະຂັ້ນຕອນ.',
          'ແບ່ງປັນບັນຫາຂອງທ່ານ. ຂ້ອຍຈະແຍກມັນອອກເປັນສ່ວນໆ, ອະທິບາຍແຕ່ລະສ່ວນ, ແລະ ເຮັດໃຫ້ທ່ານສາມາດແກ້ໄຂບັນຫາຄັ້ງຕໍ່ໄປໄດ້ດ້ວຍຕົນເອງ.',
          'ເຮົາຈະອ່ານໂຄ້ດໄປພ້ອມກັນ, ຊອກຫາສາເຫດທີ່ແທ້ຈິງ, ແລະ ສ້າງຮູບແບບຄວາມຄິດທີ່ທ່ານສາມາດນຳໄປໃຊ້ໄດ້ໃນຄັ້ງໜ້າ.',
          'ລະບຸຫົວຂໍ້ ຫຼື ວາງຊ່ວງໂຄ້ດ. ທ່ານຈະໄດ້ຮັບຄຳອະທິບາຍ, ແຜນຜັງໃນຮູບແບບຂໍ້ຄວາມ, ແລະ ຄຳຖາມເພື່ອຝຶກຝົນ.'
        ]
      },
      technical: {
        headlines: [
          'Shell ພ້ອມແລ້ວ. ກຳລັງລໍຖ້າການປ້ອນຂໍ້ມູນ.',
          'Agent loop ຫວ່າງ',
          'ພ້ອມສຳລັບການສົ່ງ',
          'Stdin ເປີດຢູ່',
          'ເຄື່ອງມືຖືກຕັ້ງຄ່າແລ້ວ'
        ],
        bodies: [
          'ລະບຸ path ຂອງ repo, ການທົດສອບທີ່ຜິດພາດ, ຫຼື stack trace. ເຄື່ອງມື: fs, git, exec, search, patch, http.',
          'ສົ່ງ prompt ເພື່ອເລີ່ມການໃຊ້ເຄື່ອງມື. ຮອງຮັບການແກ້ໄຂຫຼາຍໄຟລ໌, ການລັນທົດສອບ, git ops, ແລະ ການດຶງຂໍ້ມູນເວັບ.',
          'ປ້ອນວຽກງານ. ຂ້ອຍຈະວາງແຜນ, ເອີ້ນໃຊ້ເຄື່ອງມື, ແລະ ກວດສອບຜົນລັດ. Logs ຈະສະແດງແບບ inline; diffs ຈະຖືກສົ່ງຄືນກ່ອນການນຳໃຊ້.',
          'ຮອງຮັບພາສາທຳມະຊາດ ຫຼື ຄຳສັ່ງທີ່ມີໂຄງສ້າງ. ຂັ້ນຕອນທົ່ວໄປ: ອ່ານ -> ວາງແຜນ -> patch -> ທົດສອບ -> ລາຍງານ.',
          'filesystem, terminal, git, browser, search. ອະທິບາຍການປ່ຽນແປງ; ຂ້ອຍຈະສົ່ງ diffs ແລະ ຜົນການທົດສອບຄືນໃຫ້.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ພ້ອມຊ່ວຍແລ້ວ!',
          'openamer-san ກຳລັງຟັງຢູ່',
          '*ສຽງຄີບອດນ້ອຍໆ*',
          'ມາແກ້ໄຂສິ່ງຕ່າງໆໄປນຳກັນເຖາະ!',
          'ກຳລັງລໍຖ້າຄຳສັ່ງຂອງເຈົ້າ!'
        ],
        bodies: [
          'ວາງໄຟລ໌ທີ່ມີ bug ຫຼື ເປົ້າໝາຍລົງມາເລີຍ~ ຂ້ອຍຈະອ່ານ, patch, ແລະ ທົດສອບ, ພ້ອມກັບຮອຍຕີນນ້ອຍໆໃນ diff owo',
          'ບອກວຽກງານໃຫ້ຂ້ອຍຮູ້, ບໍ່ວ່າຈະນ້ອຍປານໃດ~ ຂ້ອຍສັນຍາວ່າຈະ commit ໃຫ້ສະອາດ ແລະ refactor ຢ່າງລະມຸນ, nyuu~',
          'ວາງຂໍ້ຄວາມ error ຂອງເຈົ້າໄວ້ທີ່ນີ້! ຂ້ອຍຈະຫາຕົວການ, ແກ້ໄຂມັນ, ແລະ ປະຮຸ້ສ້າງຊຸດທົດສອບທີ່ມີຄວາມສຸກໄວ້ເບື້ອງຫຼັງ owo',
          'ໃຫ້ path ຂອງ repo ຫຼື bug ແກ່ຂ້ອຍ ແລ້ວຂ້ອຍຈະຈັດການໃຫ້ເອງ uwu. ດຸກັບ code ທີ່ບໍ່ດີ, ແຕ່ໃຈດີກັບເຈົ້າ~',
          'ຂ້ອຍສາມາດລັນທົດສອບ, ແກ້ໄຂໄຟລ໌, ແລະ ເປີດ PR ແບບຂໍຮ້ອງໃຫ້ຊ່ວຍເບິ່ງ. ພຽງແຕ່ບອກມາເລີຍ ເພື່ອນ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ມື້ນີ້ພວກເຮົາຈະຍ້າຍຫຍັງກັນດີ?',
        'ເຈົ້າກຳລັງຄິດຫຍັງຢູ່?',
        'OpenAmer ຄວນເບິ່ງຫຍັງ?',
        'ພວກເຮົາຄວນເລີ່ມຈາກໃສ?',
        'ສິ່ງໃດທີ່ຕ້ອງໄດ້ຮັບການເອົາໃຈໃສ່?'
      ],
      bodies: [
        'ສົ່ງ bug, branch, ແຜນການ, ຫຼື ໄອເດຍຄ່າວໆມາ. ຂ້ອຍຈະກວດສອບ repo ແລະ ປ່ຽນມັນໃຫ້ເປັນຂັ້ນຕອນທີ່ຊັດເຈນ.',
        'ນຳເອົາ code, ຄຳຖາມ, ຫຼື ສ່ວນທີ່ຕິດຂັດມາ. ຂ້ອຍຈະອ່ານສະຖານະການກ່ອນທີ່ຈະເຮັດການປ່ຽນແປງ.',
        'ສົ່ງວຽກງານ, path ທີ່ຜິດພາດ, ຫຼື ແຜນການທີ່ຍັງບໍ່ສົມບູນມາ. ຂ້ອຍຈະຊ່ວຍປ່ຽນມັນໃຫ້ເປັນການລົງມືເຮັດ.',
        'ນຳເອົາບັນຫາ, ເປົ້າໝາຍ, ຫຼື ໄຟລ໌ມາ. ຂ້ອຍຈະກວດສອບກ່ອນ ແລະ ເຮັດໃຫ້ຂັ້ນຕອນຕໍ່ໄປຊັດເຈນ.',
        'ສົ່ງ context ທີ່ເຈົ້າມີມາ. ຂ້ອຍຈະຊ່ວຍຈັດລະບຽບໃຫ້ເປັນແຜນການ ຫຼື ການແກ້ໄຂ.'
      ]
    },
    personaMode: {
      headlines: [
        'ໂໝດ ${label} ເປີດຢູ່. ພວກເຮົາຄວນເຮັດວຽກກ່ຽວກັບຫຍັງ?',
        'OpenAmer ${label} ຕ້ອງເຫັນຫຍັງແດ່?',
        'ໂໝດ ${label} ພ້ອມແລ້ວ.',
        'OpenAmer ${label} ຄວນຈັດການກັບຫຍັງ?',
        'ພວກເຮົາຄວນເລີ່ມຈາກໃສ?'
      ],
      bodies: [
        'ສົ່ງວຽກງານ, ໄຟລ໌, ຫຼື ໄອເດຍຄ່າວໆມາ. ຂ້ອຍຈະໃຊ້ສຽງທີ່ເຈົ້າຕັ້ງຄ່າໄວ້ ແລະ ເຮັດວຽກໂດຍອີງໃສ່ repo ນີ້.',
        'ນຳເອົາ context ຫຼື ສ່ວນທີ່ຕິດຂັດມາ. ຂ້ອຍຈະປັບຕົວຕາມບຸກຄະລິກທີ່ເຈົ້າຕັ້ງຄ່າໄວ້.',
        'ສົ່ງບັນຫາ, ໄຟລ໌, ຫຼື ໄອເດຍມາ. ຂ້ອຍຈະປະຕິບັດຕາມບຸກຄະລິກທີ່ເຈົ້າຕັ້ງຄ່າໄວ້.',
        'ວາງວຽກງານໄວ້ທີ່ນີ້. ຂ້ອຍຈະເຮັດວຽກໂດຍອີງໃສ່ repo ເປັນຫຼັກ.',
        'ໃຫ້ context ແກ່ຂ້ອຍ ແລ້ວຂ້ອຍຈະຕອບໃນໂໝດ ${label}.'
      ]
    }
  },
  menu: {
    file: 'ໄຟລ໌',
    view: 'ເບິ່ງ',
    agent: 'ອີເຈນ',
    help: 'ຊ່ວຍເຫຼືອ',
    newSession: 'ເຊສຊັນໃໝ່',
    settings: 'ການຕັ້ງຄ່າ',
    sidebar: 'ແຖບຂ້າງ',
    fileBrowser: 'ຕົວທ່ອງໄຟລ໌',
    layoutEditor: 'ຕົວແກ້ໄຂການຈັດວາງ',
    skills: 'ພາກສະໝັກ',
    cron: 'ວຽກຕາມກຳນົດເວລາ',
    profiles: 'ໂປຣໄຟລ໌',
    agents: 'ອີເຈັນ',
    artifacts: 'ສິ່ງສ້າງຂຶ້ນ',
    keybinds: 'ທາງລັດແປ້ນພິມ',
    about: 'ກ່ຽວກັບ OpenAmer',
    search: 'ຄົ້ນຫາ',
    language: 'ພາສາ',
    theme: 'ຮູບແບບສີ',
    themeLight: 'ແຈ້ງ',
    themeDark: 'ມືດ',
    themeSystem: 'ລະບົບ'
  }
})
